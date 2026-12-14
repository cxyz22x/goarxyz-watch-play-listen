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
'SelectPlayer':'Select\x20Player','Win':'You\x20win!','Lose':'You\x20lose!','Score':'Score','Time':'Time','Settings':'SETTINGS','BGM':'BGM','SFX':'SFX','Home':'HOME','Resume':'RESUME','Exit':'EXIT','On':'ON','Off':'OFF','YouLost':'YOU\x20LOST!','YouWon':'YOU\x20WON!','BetterLuck':'Better\x20luck','NextTime':'next\x20time.','GetPrice':'Get\x20Price!','Bless':'Happy\x20Easter.','OrganizerWillContact':'The\x20organizer\x20will\x20contact\x20you','AfterTheEvent':'after\x20the\x20event\x20is\x20over.','Header':'Roll\x20the\x20same\x20number\x20to\x20win.'
},'Results':{
'Title':'High\x20score'
},'Prizes':[{
'prizeType':'win','slicePrizeImage':'media/graphics/game/prizes/icon-plane.png','prizeDiceImage':'media/graphics/game/prizes/prize-1.png','prizeTextFull':'Trip\x20for\x202\x20to\x20Hawaii'
},{
'prizeType':'win','slicePrizeImage':'media/graphics/game/prizes/icon-credit.png','prizeDiceImage':'media/graphics/game/prizes/prize-2.png','prizeTextFull':'2x\x20your\x20credit\x20card\x20points'
},{
'prizeType':'win','slicePrizeImage':'media/graphics/game/prizes/icon-ball.png','prizeDiceImage':'media/graphics/game/prizes/prize-3.png','prizeTextFull':'Trip\x20for\x202\x20to\x20the\x20beach'
},{
'prizeType':'win','slicePrizeImage':'media/graphics/game/prizes/icon-house.png','prizeDiceImage':'media/graphics/game/prizes/prize-4.png','prizeTextFull':['20%\x20off','your\x20house\x20plan']
},{
'prizeType':'win','slicePrizeImage':'media/graphics/game/prizes/icon-car.png','prizeDiceImage':'media/graphics/game/prizes/prize-5.png','prizeTextFull':['Priority\x20test\x20drive','for\x20the\x20new\x20Tesla']
},{
'prizeType':'lose','slicePrizeImage':'media/graphics/game/prizes/icon-plant.png','prizeDiceImage':'media/graphics/game/prizes/prize-6.png','prizeTextFull':'50%\x20off\x20of\x20Garden\x20Art\x20Exhibition\x20ticket.'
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
var _0x708da=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x134827=_0x708da['MobileAdInGamePreroll'],_0x218ce4=_0x134827+_0x708da['MobileAdInGamePreroll2'],_0x708da=_0x218ce4+_0x708da['MobileAdInGamePreroll3'],_0x22e783=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x22e783);
_0x22e783<=_0x134827?this['selectedOverlayName']='MobileAdInGamePreroll':_0x22e783<=_0x218ce4?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x22e783<=_0x708da&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x29be2c){
var _0x1c2059=_0x29be2c,_0x41405a=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x1c2059+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x1c2059--;
0x0>_0x1c2059&&(clearInterval(_0x41405a),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x3ac33f=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x4f9419=_0x3ac33f['MobileAdInGameHeader'],_0xa3ecf0=_0x4f9419+_0x3ac33f['MobileAdInGameHeader2'],_0x3ac33f=_0xa3ecf0+_0x3ac33f['MobileAdInGameHeader3'],_0x3254e0=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x3254e0);
_0x3254e0<=_0x4f9419?this['selectedOverlayName']='MobileAdInGameHeader':_0x3254e0<=_0xa3ecf0?this['selectedOverlayName']='MobileAdInGameHeader2':_0x3254e0<=_0x3ac33f&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x30cbb9){
var _0x5342e1=setInterval(function(){
_0x30cbb9--;
0x0>_0x30cbb9&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x5342e1));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x5138df=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x1906d0=_0x5138df['MobileAdInGameFooter'],_0x317b84=_0x1906d0+_0x5138df['MobileAdInGameFooter2'],_0x5138df=_0x317b84+_0x5138df['MobileAdInGameFooter3'],_0x2ac149=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2ac149);
_0x2ac149<=_0x1906d0?this['selectedOverlayName']='MobileAdInGameFooter':_0x2ac149<=_0x317b84?this['selectedOverlayName']='MobileAdInGameFooter2':_0x2ac149<=_0x5138df&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x26f1b9){
var _0xaf5211=setInterval(function(){
_0x26f1b9--;
0x0>_0x26f1b9&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0xaf5211));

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
var _0x42830c=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x8b4576=_0x42830c['MobileAdInGameEnd'],_0x52c6a4=_0x8b4576+_0x42830c['MobileAdInGameEnd2'],_0x42830c=_0x52c6a4+_0x42830c['MobileAdInGameEnd3'],_0x491f58=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x491f58);
_0x491f58<=_0x8b4576?this['selectedOverlayName']='MobileAdInGameEnd':_0x491f58<=_0x52c6a4?this['selectedOverlayName']='MobileAdInGameEnd2':_0x491f58<=_0x42830c&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x436c83){
var _0x4a73b0=_0x436c83,_0x3bb421=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x4a73b0+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x4a73b0--;
0x0>_0x4a73b0&&(clearInterval(_0x3bb421),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x17aafe,_0xdcb43d){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x17aafe['document']?_0xdcb43d(_0x17aafe,!0x0):function(_0x4f5d93){
if(!_0x4f5d93['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0xdcb43d(_0x4f5d93);

}:_0xdcb43d(_0x17aafe);

}('undefined'!=typeof window?window:this,function(_0x342089,_0x102d07){
function _0x25b12e(_0x4138f0,_0x44a7d2){
_0x44a7d2=_0x44a7d2||_0x3f1ff6;
var _0x1c64e4=_0x44a7d2['createElement']('script');
_0x1c64e4['text']=_0x4138f0;
_0x44a7d2['head']['appendChild'](_0x1c64e4)['parentNode']['removeChild'](_0x1c64e4);

}function _0x5eb4af(_0x207027){
var _0x2343d7=!!_0x207027&&'length'in _0x207027&&_0x207027['length'],_0x4da499=_0xddd483['type'](_0x207027);
return'function'!==_0x4da499&&!_0xddd483['isWindow'](_0x207027)&&('array'===_0x4da499||0x0===_0x2343d7||'number'==typeof _0x2343d7&&0x0<_0x2343d7&&_0x2343d7-0x1 in _0x207027);

}function _0x423bc9(_0x50cdff,_0x4d2d71){
return _0x50cdff['nodeName']&&_0x50cdff['nodeName']['toLowerCase']()===_0x4d2d71['toLowerCase']();

}function _0x159ad6(_0x499055,_0x10ac25,_0x20af99){
return _0xddd483['isFunction'](_0x10ac25)?_0xddd483['grep'](_0x499055,function(_0x4f89e4,_0x30d815){
return!!_0x10ac25['call'](_0x4f89e4,_0x30d815,_0x4f89e4)!==_0x20af99;

}):_0x10ac25['nodeType']?_0xddd483['grep'](_0x499055,function(_0x5842af){
return _0x5842af===_0x10ac25!==_0x20af99;

}):'string'!=typeof _0x10ac25?_0xddd483['grep'](_0x499055,function(_0x305633){
return-0x1<_0xf5a221['call'](_0x10ac25,_0x305633)!==_0x20af99;

}):_0x216763['test'](_0x10ac25)?_0xddd483['filter'](_0x10ac25,_0x499055,_0x20af99):(_0x10ac25=_0xddd483['filter'](_0x10ac25,_0x499055),_0xddd483['grep'](_0x499055,function(_0x3b4231){
return-0x1<_0xf5a221['call'](_0x10ac25,_0x3b4231)!==_0x20af99&&0x1===_0x3b4231['nodeType'];

}));

}function _0x5446cc(_0x40ec4e,_0x293466){
for(;
(_0x40ec4e=_0x40ec4e[_0x293466])&&0x1!==_0x40ec4e['nodeType'];
);
return _0x40ec4e;

}function _0x2bcb25(_0xdf41d2){
return _0xdf41d2;

}function _0x4653f9(_0x2b0731){
throw _0x2b0731;

}function _0x5ac97c(_0x229163,_0x331292,_0x3879f4,_0x16b2c3){
var _0x19ae18;
try{
_0x229163&&_0xddd483['isFunction'](_0x19ae18=_0x229163['promise'])?_0x19ae18['call'](_0x229163)['done'](_0x331292)['fail'](_0x3879f4):_0x229163&&_0xddd483['isFunction'](_0x19ae18=_0x229163['then'])?_0x19ae18['call'](_0x229163,_0x331292,_0x3879f4):_0x331292['apply'](void 0x0,[_0x229163]['slice'](_0x16b2c3));

}catch(_0xb2a1d5){
_0x3879f4['apply'](void 0x0,[_0xb2a1d5]);

}
}function _0x1dc463(){
_0x3f1ff6['removeEventListener']('DOMContentLoaded',_0x1dc463);
_0x342089['removeEventListener']('load',_0x1dc463);
_0xddd483['ready']();

}function _0x32c0e2(){
this['expando']=_0xddd483['expando']+_0x32c0e2['uid']++;

}function _0x159b9e(_0x50b98a,_0x3e36a3,_0x156245){
var _0x1302fe;
if(void 0x0===_0x156245&&0x1===_0x50b98a['nodeType'])if(_0x1302fe='data-'+_0x3e36a3['replace'](_0x1c5e9a,'-$&')['toLowerCase'](),_0x156245=_0x50b98a['getAttribute'](_0x1302fe),'string'==typeof _0x156245){
try{
_0x156245='true'===_0x156245||'false'!==_0x156245&&('null'===_0x156245?null:_0x156245===+_0x156245+''?+_0x156245:_0x509391['test'](_0x156245)?JSON['parse'](_0x156245):_0x156245);

}catch(_0x18e16f){

}_0x11e98e['set'](_0x50b98a,_0x3e36a3,_0x156245);

}else _0x156245=void 0x0;
return _0x156245;

}function _0x5f22bc(_0x9c5cc5,_0x252cee,_0x18d5e7,_0x54121e){
var _0x19e510,_0x5f0ed2=0x1,_0x4833d5=0x14,_0x42a33f=_0x54121e?function(){
return _0x54121e['cur']();

}:function(){
return _0xddd483['css'](_0x9c5cc5,_0x252cee,'');

},_0x1c7468=_0x42a33f(),_0x14d305=_0x18d5e7&&_0x18d5e7[0x3]||(_0xddd483['cssNumber'][_0x252cee]?'':'px'),_0x5c9b93=(_0xddd483['cssNumber'][_0x252cee]||'px'!==_0x14d305&&+_0x1c7468)&&_0x4d0379['exec'](_0xddd483['css'](_0x9c5cc5,_0x252cee));
if(_0x5c9b93&&_0x5c9b93[0x3]!==_0x14d305){
_0x14d305=_0x14d305||_0x5c9b93[0x3];
_0x18d5e7=_0x18d5e7||[];
_0x5c9b93=+_0x1c7468||0x1;
do _0x5f0ed2=_0x5f0ed2||'.5',_0x5c9b93/=_0x5f0ed2,_0xddd483['style'](_0x9c5cc5,_0x252cee,_0x5c9b93+_0x14d305);
while(_0x5f0ed2!==(_0x5f0ed2=_0x42a33f()/_0x1c7468)&&0x1!==_0x5f0ed2&&--_0x4833d5);

}return _0x18d5e7&&(_0x5c9b93=+_0x5c9b93||+_0x1c7468||0x0,_0x19e510=_0x18d5e7[0x1]?_0x5c9b93+(_0x18d5e7[0x1]+0x1)*_0x18d5e7[0x2]:+_0x18d5e7[0x2],_0x54121e&&(_0x54121e['unit']=_0x14d305,_0x54121e['start']=_0x5c9b93,_0x54121e['end']=_0x19e510)),_0x19e510;

}function _0x41175c(_0x669059,_0x890478){
for(var _0x448f11,_0x5c8109,_0x16824f=[],_0x28a7c6=0x0,_0x1ed820=_0x669059['length'];
_0x28a7c6<_0x1ed820;
_0x28a7c6++)if(_0x5c8109=_0x669059[_0x28a7c6],_0x5c8109['style'])if(_0x448f11=_0x5c8109['style']['display'],_0x890478){
if('none'===_0x448f11&&(_0x16824f[_0x28a7c6]=_0x2f6dfa['get'](_0x5c8109,'display')||null,_0x16824f[_0x28a7c6]||(_0x5c8109['style']['display']='')),''===_0x5c8109['style']['display']&&_0x21056f(_0x5c8109)){
_0x448f11=_0x16824f;
var _0x13f18d=_0x28a7c6,_0xacd549,_0x589224=void 0x0;
_0xacd549=_0x5c8109['ownerDocument'];
var _0x21b820=_0x5c8109['nodeName'];
_0xacd549=(_0x5c8109=_0x5ac28b[_0x21b820])?_0x5c8109:(_0x589224=_0xacd549['body']['appendChild'](_0xacd549['createElement'](_0x21b820)),_0x5c8109=_0xddd483['css'](_0x589224,'display'),_0x589224['parentNode']['removeChild'](_0x589224),'none'===_0x5c8109&&(_0x5c8109='block'),_0x5ac28b[_0x21b820]=_0x5c8109,_0x5c8109);
_0x448f11[_0x13f18d]=_0xacd549;

}
}else'none'!==_0x448f11&&(_0x16824f[_0x28a7c6]='none',_0x2f6dfa['set'](_0x5c8109,'display',_0x448f11));
for(_0x28a7c6=0x0;
_0x28a7c6<_0x1ed820;
_0x28a7c6++)null!=_0x16824f[_0x28a7c6]&&(_0x669059[_0x28a7c6]['style']['display']=_0x16824f[_0x28a7c6]);
return _0x669059;

}function _0x1b850c(_0x1e2e5d,_0x2d9e5b){
var _0x475067;
return _0x475067='undefined'!=typeof _0x1e2e5d['getElementsByTagName']?_0x1e2e5d['getElementsByTagName'](_0x2d9e5b||'*'):'undefined'!=typeof _0x1e2e5d['querySelectorAll']?_0x1e2e5d['querySelectorAll'](_0x2d9e5b||'*'):[],void 0x0===_0x2d9e5b||_0x2d9e5b&&_0x423bc9(_0x1e2e5d,_0x2d9e5b)?_0xddd483['merge']([_0x1e2e5d],_0x475067):_0x475067;

}function _0xe9b62f(_0x13b62a,_0x2bb646){
for(var _0x570aad=0x0,_0x51df66=_0x13b62a['length'];
_0x570aad<_0x51df66;
_0x570aad++)_0x2f6dfa['set'](_0x13b62a[_0x570aad],'globalEval',!_0x2bb646||_0x2f6dfa['get'](_0x2bb646[_0x570aad],'globalEval'));

}function _0x1d791c(_0x1ebf2f,_0x5670bf,_0x29ffba,_0x475a0d,_0x5bb76b){
for(var _0x4d2b42,_0x4e390a,_0x4c742c,_0x5ca2fb,_0xa0acc5=_0x5670bf['createDocumentFragment'](),_0x507824=[],_0x5a9883=0x0,_0xdbd821=_0x1ebf2f['length'];
_0x5a9883<_0xdbd821;
_0x5a9883++)if(_0x4d2b42=_0x1ebf2f[_0x5a9883],_0x4d2b42||0x0===_0x4d2b42)if('object'===_0xddd483['type'](_0x4d2b42))_0xddd483['merge'](_0x507824,_0x4d2b42['nodeType']?[_0x4d2b42]:_0x4d2b42);
else if(_0xe3fe68['test'](_0x4d2b42)){
_0x4e390a=_0x4e390a||_0xa0acc5['appendChild'](_0x5670bf['createElement']('div'));
_0x4c742c=(_0x344b27['exec'](_0x4d2b42)||['',''])[0x1]['toLowerCase']();
_0x4c742c=_0x259fc6[_0x4c742c]||_0x259fc6['_default'];
_0x4e390a['innerHTML']=_0x4c742c[0x1]+_0xddd483['htmlPrefilter'](_0x4d2b42)+_0x4c742c[0x2];
for(_0x4c742c=_0x4c742c[0x0];
_0x4c742c--;
)_0x4e390a=_0x4e390a['lastChild'];
_0xddd483['merge'](_0x507824,_0x4e390a['childNodes']);
_0x4e390a=_0xa0acc5['firstChild'];
_0x4e390a['textContent']='';

}else _0x507824['push'](_0x5670bf['createTextNode'](_0x4d2b42));
_0xa0acc5['textContent']='';
for(_0x5a9883=0x0;
_0x4d2b42=_0x507824[_0x5a9883++];
)if(_0x475a0d&&-0x1<_0xddd483['inArray'](_0x4d2b42,_0x475a0d))_0x5bb76b&&_0x5bb76b['push'](_0x4d2b42);
else if(_0x5ca2fb=_0xddd483['contains'](_0x4d2b42['ownerDocument'],_0x4d2b42),_0x4e390a=_0x1b850c(_0xa0acc5['appendChild'](_0x4d2b42),'script'),_0x5ca2fb&&_0xe9b62f(_0x4e390a),_0x29ffba)for(_0x4c742c=0x0;
_0x4d2b42=_0x4e390a[_0x4c742c++];
)_0x5cbb7e['test'](_0x4d2b42['type']||'')&&_0x29ffba['push'](_0x4d2b42);
return _0xa0acc5;

}function _0x13443b(){
return!0x0;

}function _0x24392c(){
return!0x1;

}function _0x43338b(){
try{
return _0x3f1ff6['activeElement'];

}catch(_0x5dad8d){

}
}function _0x55da69(_0x6e987c,_0x4a8864,_0x4f31d4,_0x233b72,_0x4c1c0d,_0x5b2b42){
var _0x47b9c9,_0x3f4544;
if('object'==typeof _0x4a8864){
'string'!=typeof _0x4f31d4&&(_0x233b72=_0x233b72||_0x4f31d4,_0x4f31d4=void 0x0);
for(_0x3f4544 in _0x4a8864)_0x55da69(_0x6e987c,_0x3f4544,_0x4f31d4,_0x233b72,_0x4a8864[_0x3f4544],_0x5b2b42);
return _0x6e987c;

}if(null==_0x233b72&&null==_0x4c1c0d?(_0x4c1c0d=_0x4f31d4,_0x233b72=_0x4f31d4=void 0x0):null==_0x4c1c0d&&('string'==typeof _0x4f31d4?(_0x4c1c0d=_0x233b72,_0x233b72=void 0x0):(_0x4c1c0d=_0x233b72,_0x233b72=_0x4f31d4,_0x4f31d4=void 0x0)),!0x1===_0x4c1c0d)_0x4c1c0d=_0x24392c;
else if(!_0x4c1c0d)return _0x6e987c;
return 0x1===_0x5b2b42&&(_0x47b9c9=_0x4c1c0d,_0x4c1c0d=function(_0x3a5327){
return _0xddd483()['off'](_0x3a5327),_0x47b9c9['apply'](this,arguments);

},_0x4c1c0d['guid']=_0x47b9c9['guid']||(_0x47b9c9['guid']=_0xddd483['guid']++)),_0x6e987c['each'](function(){
_0xddd483['event']['add'](this,_0x4a8864,_0x4c1c0d,_0x233b72,_0x4f31d4);

});

}function _0x5f5d49(_0x55f7b7,_0x1ec2a8){
return _0x423bc9(_0x55f7b7,'table')&&_0x423bc9(0xb!==_0x1ec2a8['nodeType']?_0x1ec2a8:_0x1ec2a8['firstChild'],'tr')?_0xddd483('>tbody',_0x55f7b7)[0x0]||_0x55f7b7:_0x55f7b7;

}function _0x26fc4a(_0x32b72a){
return _0x32b72a['type']=(null!==_0x32b72a['getAttribute']('type'))+'/'+_0x32b72a['type'],_0x32b72a;

}function _0x5cdccb(_0x10e6f5){
var _0x56c8ec=_0x5754f8['exec'](_0x10e6f5['type']);
return _0x56c8ec?_0x10e6f5['type']=_0x56c8ec[0x1]:_0x10e6f5['removeAttribute']('type'),_0x10e6f5;

}function _0x5e7378(_0x163098,_0x1d33e9){
var _0x3e51bb,_0x2cf9bf,_0x240472,_0x2bfac8,_0xc0a082,_0x1540b3;
if(0x1===_0x1d33e9['nodeType']){
if(_0x2f6dfa['hasData'](_0x163098)&&(_0x3e51bb=_0x2f6dfa['access'](_0x163098),_0x2cf9bf=_0x2f6dfa['set'](_0x1d33e9,_0x3e51bb),_0x1540b3=_0x3e51bb['events']))for(_0x240472 in(delete _0x2cf9bf['handle'],_0x2cf9bf['events']={

},_0x1540b3)){
_0x3e51bb=0x0;
for(_0x2cf9bf=_0x1540b3[_0x240472]['length'];
_0x3e51bb<_0x2cf9bf;
_0x3e51bb++)_0xddd483['event']['add'](_0x1d33e9,_0x240472,_0x1540b3[_0x240472][_0x3e51bb]);

}_0x11e98e['hasData'](_0x163098)&&(_0x2bfac8=_0x11e98e['access'](_0x163098),_0xc0a082=_0xddd483['extend']({

},_0x2bfac8),_0x11e98e['set'](_0x1d33e9,_0xc0a082));

}
}function _0x3a7c4c(_0x2b95e3,_0x5a027c,_0x1ae704,_0x5bcfa1){
_0x5a027c=_0x1a94df['apply']([],_0x5a027c);
var _0x1a637,_0x1deb6d,_0x3ffc75,_0x4aa2e6,_0x1fe876=0x0,_0x74dff0=_0x2b95e3['length'],_0x2d089e=_0x74dff0-0x1,_0x1871f7=_0x5a027c[0x0],_0x37e69e=_0xddd483['isFunction'](_0x1871f7);
if(_0x37e69e||0x1<_0x74dff0&&'string'==typeof _0x1871f7&&!_0x21fa7c['checkClone']&&_0x28319e['test'](_0x1871f7))return _0x2b95e3['each'](function(_0x41e7c7){
var _0xc8583a=_0x2b95e3['eq'](_0x41e7c7);
_0x37e69e&&(_0x5a027c[0x0]=_0x1871f7['call'](this,_0x41e7c7,_0xc8583a['html']()));
_0x3a7c4c(_0xc8583a,_0x5a027c,_0x1ae704,_0x5bcfa1);

});
if(_0x74dff0&&(_0x1a637=_0x1d791c(_0x5a027c,_0x2b95e3[0x0]['ownerDocument'],!0x1,_0x2b95e3,_0x5bcfa1),_0x1deb6d=_0x1a637['firstChild'],0x1===_0x1a637['childNodes']['length']&&(_0x1a637=_0x1deb6d),_0x1deb6d||_0x5bcfa1)){
_0x1deb6d=_0xddd483['map'](_0x1b850c(_0x1a637,'script'),_0x26fc4a);
for(_0x3ffc75=_0x1deb6d['length'];
_0x1fe876<_0x74dff0;
_0x1fe876++)_0x4aa2e6=_0x1a637,_0x1fe876!==_0x2d089e&&(_0x4aa2e6=_0xddd483['clone'](_0x4aa2e6,!0x0,!0x0),_0x3ffc75&&_0xddd483['merge'](_0x1deb6d,_0x1b850c(_0x4aa2e6,'script'))),_0x1ae704['call'](_0x2b95e3[_0x1fe876],_0x4aa2e6,_0x1fe876);
if(_0x3ffc75){
_0x1a637=_0x1deb6d[_0x1deb6d['length']-0x1]['ownerDocument'];
_0xddd483['map'](_0x1deb6d,_0x5cdccb);
for(_0x1fe876=0x0;
_0x1fe876<_0x3ffc75;
_0x1fe876++)_0x4aa2e6=_0x1deb6d[_0x1fe876],_0x5cbb7e['test'](_0x4aa2e6['type']||'')&&!_0x2f6dfa['access'](_0x4aa2e6,'globalEval')&&_0xddd483['contains'](_0x1a637,_0x4aa2e6)&&(_0x4aa2e6['src']?_0xddd483['_evalUrl']&&_0xddd483['_evalUrl'](_0x4aa2e6['src']):_0x25b12e(_0x4aa2e6['textContent']['replace'](_0x2cb724,''),_0x1a637));

}
}return _0x2b95e3;

}function _0x3595d5(_0x44ec2e,_0xf0d075,_0x535e28){
for(var _0x59f483=_0xf0d075?_0xddd483['filter'](_0xf0d075,_0x44ec2e):_0x44ec2e,_0x468af4=0x0;
null!=(_0xf0d075=_0x59f483[_0x468af4]);
_0x468af4++)_0x535e28||0x1!==_0xf0d075['nodeType']||_0xddd483['cleanData'](_0x1b850c(_0xf0d075)),_0xf0d075['parentNode']&&(_0x535e28&&_0xddd483['contains'](_0xf0d075['ownerDocument'],_0xf0d075)&&_0xe9b62f(_0x1b850c(_0xf0d075,'script')),_0xf0d075['parentNode']['removeChild'](_0xf0d075));
return _0x44ec2e;

}function _0x42cf50(_0x344a14,_0x25d5c1,_0x23c2c9){
var _0x4009d,_0x32488a,_0x641253,_0x736879,_0xb55598=_0x344a14['style'];
return _0x23c2c9=_0x23c2c9||_0x5090e1(_0x344a14),_0x23c2c9&&(_0x736879=_0x23c2c9['getPropertyValue'](_0x25d5c1)||_0x23c2c9[_0x25d5c1],''!==_0x736879||_0xddd483['contains'](_0x344a14['ownerDocument'],_0x344a14)||(_0x736879=_0xddd483['style'](_0x344a14,_0x25d5c1)),!_0x21fa7c['pixelMarginRight']()&&_0x5d5c20['test'](_0x736879)&&_0x2e56d0['test'](_0x25d5c1)&&(_0x4009d=_0xb55598['width'],_0x32488a=_0xb55598['minWidth'],_0x641253=_0xb55598['maxWidth'],_0xb55598['minWidth']=_0xb55598['maxWidth']=_0xb55598['width']=_0x736879,_0x736879=_0x23c2c9['width'],_0xb55598['width']=_0x4009d,_0xb55598['minWidth']=_0x32488a,_0xb55598['maxWidth']=_0x641253)),void 0x0!==_0x736879?_0x736879+'':_0x736879;

}function _0x18d474(_0x2d80ee,_0x1ffe77){
return{
'get':function(){
return _0x2d80ee()?void delete this['get']:(this['get']=_0x1ffe77)['apply'](this,arguments);

}
};

}function _0x222946(_0x4f320a){
var _0x283607=_0xddd483['cssProps'][_0x4f320a];
if(!_0x283607){
var _0x283607=_0xddd483['cssProps'],_0x666963;
_0x465a68:if(_0x666963=_0x4f320a,!(_0x666963 in _0x3fe541)){
for(var _0x221353=_0x666963[0x0]['toUpperCase']()+_0x666963['slice'](0x1),_0x118b5c=_0xc8a2dc['length'];
_0x118b5c--;
)if(_0x666963=_0xc8a2dc[_0x118b5c]+_0x221353,_0x666963 in _0x3fe541)break _0x465a68;
_0x666963=void 0x0;

}_0x283607=_0x283607[_0x4f320a]=_0x666963||_0x4f320a;

}return _0x283607;

}function _0x1b9ec6(_0xe7f9e5,_0x2a613e,_0x82cf8b){
return(_0xe7f9e5=_0x4d0379['exec'](_0x2a613e))?Math['max'](0x0,_0xe7f9e5[0x2]-(_0x82cf8b||0x0))+(_0xe7f9e5[0x3]||'px'):_0x2a613e;

}function _0x328484(_0x2ba03c,_0x2f24b8,_0x57b7b1,_0x3cbe8c,_0x564a19){
var _0x3185b7=0x0;
for(_0x2f24b8=_0x57b7b1===(_0x3cbe8c?'border':'content')?0x4:'width'===_0x2f24b8?0x1:0x0;
0x4>_0x2f24b8;
_0x2f24b8+=0x2)'margin'===_0x57b7b1&&(_0x3185b7+=_0xddd483['css'](_0x2ba03c,_0x57b7b1+_0x210f8e[_0x2f24b8],!0x0,_0x564a19)),_0x3cbe8c?('content'===_0x57b7b1&&(_0x3185b7-=_0xddd483['css'](_0x2ba03c,'padding'+_0x210f8e[_0x2f24b8],!0x0,_0x564a19)),'margin'!==_0x57b7b1&&(_0x3185b7-=_0xddd483['css'](_0x2ba03c,'border'+_0x210f8e[_0x2f24b8]+'Width',!0x0,_0x564a19))):(_0x3185b7+=_0xddd483['css'](_0x2ba03c,'padding'+_0x210f8e[_0x2f24b8],!0x0,_0x564a19),'padding'!==_0x57b7b1&&(_0x3185b7+=_0xddd483['css'](_0x2ba03c,'border'+_0x210f8e[_0x2f24b8]+'Width',!0x0,_0x564a19)));
return _0x3185b7;

}function _0x14ea55(_0x261600,_0x4c1508,_0x3084e5){
var _0x837b61,_0x1318e2=_0x5090e1(_0x261600),_0x17a744=_0x42cf50(_0x261600,_0x4c1508,_0x1318e2),_0x56b0e7='border-box'===_0xddd483['css'](_0x261600,'boxSizing',!0x1,_0x1318e2);
return _0x5d5c20['test'](_0x17a744)?_0x17a744:(_0x837b61=_0x56b0e7&&(_0x21fa7c['boxSizingReliable']()||_0x17a744===_0x261600['style'][_0x4c1508]),'auto'===_0x17a744&&(_0x17a744=_0x261600['offset'+_0x4c1508[0x0]['toUpperCase']()+_0x4c1508['slice'](0x1)]),_0x17a744=parseFloat(_0x17a744)||0x0,_0x17a744+_0x328484(_0x261600,_0x4c1508,_0x3084e5||(_0x56b0e7?'border':'content'),_0x837b61,_0x1318e2)+'px');

}function _0x51645e(_0x45cc5a,_0x66351d,_0x55d867,_0x4dc797,_0x44d633){
return new _0x51645e['prototype']['init'](_0x45cc5a,_0x66351d,_0x55d867,_0x4dc797,_0x44d633);

}function _0x5b5955(){
_0x2c38b5&&(!0x1===_0x3f1ff6['hidden']&&_0x342089['requestAnimationFrame']?_0x342089['requestAnimationFrame'](_0x5b5955):_0x342089['setTimeout'](_0x5b5955,_0xddd483['fx']['interval']),_0xddd483['fx']['tick']());

}function _0x16d321(){
return _0x342089['setTimeout'](function(){
_0x2c9c82=void 0x0;

}),_0x2c9c82=_0xddd483['now']();

}function _0x12a1bd(_0x4635fd,_0x1b72c4){
var _0xcb0c99,_0x55e4cf=0x0,_0x27b50d={
'height':_0x4635fd
};
for(_0x1b72c4=_0x1b72c4?0x1:0x0;
0x4>_0x55e4cf;
_0x55e4cf+=0x2-_0x1b72c4)_0xcb0c99=_0x210f8e[_0x55e4cf],_0x27b50d['margin'+_0xcb0c99]=_0x27b50d['padding'+_0xcb0c99]=_0x4635fd;
return _0x1b72c4&&(_0x27b50d['opacity']=_0x27b50d['width']=_0x4635fd),_0x27b50d;

}function _0x376c43(_0x45c156,_0x1ed681,_0x240b2e){
for(var _0x5c3c83,_0x1e8076=(_0x60f769['tweeners'][_0x1ed681]||[])['concat'](_0x60f769['tweeners']['*']),_0x2edc37=0x0,_0x2ec31e=_0x1e8076['length'];
_0x2edc37<_0x2ec31e;
_0x2edc37++)if(_0x5c3c83=_0x1e8076[_0x2edc37]['call'](_0x240b2e,_0x1ed681,_0x45c156))return _0x5c3c83;

}function _0x60f769(_0x204561,_0x32f59e,_0x243c7a){
var _0x337c32,_0x34b093,_0x2f80a8=0x0,_0x5cf2b4=_0x60f769['prefilters']['length'],_0x51051e=_0xddd483['Deferred']()['always'](function(){
delete _0x50720a['elem'];

}),_0x50720a=function(){
if(_0x34b093)return!0x1;
for(var _0x45438e=_0x2c9c82||_0x16d321(),_0x45438e=Math['max'](0x0,_0x4587a7['startTime']+_0x4587a7['duration']-_0x45438e),_0x4f421a=0x1-(_0x45438e/_0x4587a7['duration']||0x0),_0x46c66c=0x0,_0x141842=_0x4587a7['tweens']['length'];
_0x46c66c<_0x141842;
_0x46c66c++)_0x4587a7['tweens'][_0x46c66c]['run'](_0x4f421a);
return _0x51051e['notifyWith'](_0x204561,[_0x4587a7,_0x4f421a,_0x45438e]),0x1>_0x4f421a&&_0x141842?_0x45438e:(_0x141842||_0x51051e['notifyWith'](_0x204561,[_0x4587a7,0x1,0x0]),_0x51051e['resolveWith'](_0x204561,[_0x4587a7]),!0x1);

},_0x4587a7=_0x51051e['promise']({
'elem':_0x204561,'props':_0xddd483['extend']({

},_0x32f59e),'opts':_0xddd483['extend'](!0x0,{
'specialEasing':{

},'easing':_0xddd483['easing']['_default']
},_0x243c7a),'originalProperties':_0x32f59e,'originalOptions':_0x243c7a,'startTime':_0x2c9c82||_0x16d321(),'duration':_0x243c7a['duration'],'tweens':[],'createTween':function(_0x57cad5,_0x5c7cea){
var _0x35e8e5=_0xddd483['Tween'](_0x204561,_0x4587a7['opts'],_0x57cad5,_0x5c7cea,_0x4587a7['opts']['specialEasing'][_0x57cad5]||_0x4587a7['opts']['easing']);
return _0x4587a7['tweens']['push'](_0x35e8e5),_0x35e8e5;

},'stop':function(_0x680bb5){
var _0xe25086=0x0,_0x391461=_0x680bb5?_0x4587a7['tweens']['length']:0x0;
if(_0x34b093)return this;
for(_0x34b093=!0x0;
_0xe25086<_0x391461;
_0xe25086++)_0x4587a7['tweens'][_0xe25086]['run'](0x1);
return _0x680bb5?(_0x51051e['notifyWith'](_0x204561,[_0x4587a7,0x1,0x0]),_0x51051e['resolveWith'](_0x204561,[_0x4587a7,_0x680bb5])):_0x51051e['rejectWith'](_0x204561,[_0x4587a7,_0x680bb5]),this;

}
});
_0x32f59e=_0x4587a7['props'];
_0x243c7a=_0x4587a7['opts']['specialEasing'];
var _0x2a219d,_0x155602,_0x3cd264,_0x2f2890;
for(_0x337c32 in _0x32f59e)if(_0x2a219d=_0xddd483['camelCase'](_0x337c32),_0x155602=_0x243c7a[_0x2a219d],_0x3cd264=_0x32f59e[_0x337c32],Array['isArray'](_0x3cd264)&&(_0x155602=_0x3cd264[0x1],_0x3cd264=_0x32f59e[_0x337c32]=_0x3cd264[0x0]),_0x337c32!==_0x2a219d&&(_0x32f59e[_0x2a219d]=_0x3cd264,delete _0x32f59e[_0x337c32]),_0x2f2890=_0xddd483['cssHooks'][_0x2a219d],_0x2f2890&&'expand'in _0x2f2890)for(_0x337c32 in(_0x3cd264=_0x2f2890['expand'](_0x3cd264),delete _0x32f59e[_0x2a219d],_0x3cd264))_0x337c32 in _0x32f59e||(_0x32f59e[_0x337c32]=_0x3cd264[_0x337c32],_0x243c7a[_0x337c32]=_0x155602);
else _0x243c7a[_0x2a219d]=_0x155602;
for(;
_0x2f80a8<_0x5cf2b4;
_0x2f80a8++)if(_0x337c32=_0x60f769['prefilters'][_0x2f80a8]['call'](_0x4587a7,_0x204561,_0x32f59e,_0x4587a7['opts']))return _0xddd483['isFunction'](_0x337c32['stop'])&&(_0xddd483['_queueHooks'](_0x4587a7['elem'],_0x4587a7['opts']['queue'])['stop']=_0xddd483['proxy'](_0x337c32['stop'],_0x337c32)),_0x337c32;
return _0xddd483['map'](_0x32f59e,_0x376c43,_0x4587a7),_0xddd483['isFunction'](_0x4587a7['opts']['start'])&&_0x4587a7['opts']['start']['call'](_0x204561,_0x4587a7),_0x4587a7['progress'](_0x4587a7['opts']['progress'])['done'](_0x4587a7['opts']['done'],_0x4587a7['opts']['complete'])['fail'](_0x4587a7['opts']['fail'])['always'](_0x4587a7['opts']['always']),_0xddd483['fx']['timer'](_0xddd483['extend'](_0x50720a,{
'elem':_0x204561,'anim':_0x4587a7,'queue':_0x4587a7['opts']['queue']
})),_0x4587a7;

}function _0x567e97(_0xb5c608){
return(_0xb5c608['match'](_0x54d429)||[])['join']('\x20');

}function _0x5e9492(_0x2ae42c){
return _0x2ae42c['getAttribute']&&_0x2ae42c['getAttribute']('class')||'';

}function _0x3f2959(_0x4a4506,_0x59ffac,_0x1bce30,_0x3447ea){
var _0xa16136;
if(Array['isArray'](_0x59ffac))_0xddd483['each'](_0x59ffac,function(_0x504adf,_0x20994b){
_0x1bce30||_0x113bfc['test'](_0x4a4506)?_0x3447ea(_0x4a4506,_0x20994b):_0x3f2959(_0x4a4506+'['+('object'==typeof _0x20994b&&null!=_0x20994b?_0x504adf:'')+']',_0x20994b,_0x1bce30,_0x3447ea);

});
else if(_0x1bce30||'object'!==_0xddd483['type'](_0x59ffac))_0x3447ea(_0x4a4506,_0x59ffac);
else for(_0xa16136 in _0x59ffac)_0x3f2959(_0x4a4506+'['+_0xa16136+']',_0x59ffac[_0xa16136],_0x1bce30,_0x3447ea);

}function _0x1e56ad(_0x399604){
return function(_0x4d9f91,_0x38a25f){
'string'!=typeof _0x4d9f91&&(_0x38a25f=_0x4d9f91,_0x4d9f91='*');
var _0x490664,_0x192cdd=0x0,_0x469927=_0x4d9f91['toLowerCase']()['match'](_0x54d429)||[];
if(_0xddd483['isFunction'](_0x38a25f))for(;
_0x490664=_0x469927[_0x192cdd++];
)'+'===_0x490664[0x0]?(_0x490664=_0x490664['slice'](0x1)||'*',(_0x399604[_0x490664]=_0x399604[_0x490664]||[])['unshift'](_0x38a25f)):(_0x399604[_0x490664]=_0x399604[_0x490664]||[])['push'](_0x38a25f);

};

}function _0x1d510c(_0xfcb10,_0x506536,_0x35ecf5,_0x31faff){
function _0x1739be(_0xd6964d){
var _0x443bfa;
return _0x4cbd00[_0xd6964d]=!0x0,_0xddd483['each'](_0xfcb10[_0xd6964d]||[],function(_0x531b36,_0x10a9e3){
var _0x16e9c9=_0x10a9e3(_0x506536,_0x35ecf5,_0x31faff);
return'string'!=typeof _0x16e9c9||_0x3d5fdf||_0x4cbd00[_0x16e9c9]?_0x3d5fdf?!(_0x443bfa=_0x16e9c9):void 0x0:(_0x506536['dataTypes']['unshift'](_0x16e9c9),_0x1739be(_0x16e9c9),!0x1);

}),_0x443bfa;

}var _0x4cbd00={

},_0x3d5fdf=_0xfcb10===_0x2190f4;
return _0x1739be(_0x506536['dataTypes'][0x0])||!_0x4cbd00['*']&&_0x1739be('*');

}function _0x453866(_0xa3df12,_0xdc6d9a){
var _0x5b66bc,_0x5908f7,_0x197031=_0xddd483['ajaxSettings']['flatOptions']||{

};
for(_0x5b66bc in _0xdc6d9a)void 0x0!==_0xdc6d9a[_0x5b66bc]&&((_0x197031[_0x5b66bc]?_0xa3df12:_0x5908f7||(_0x5908f7={

}))[_0x5b66bc]=_0xdc6d9a[_0x5b66bc]);
return _0x5908f7&&_0xddd483['extend'](!0x0,_0xa3df12,_0x5908f7),_0xa3df12;

}var _0x757bac=[],_0x3f1ff6=_0x342089['document'],_0x5184db=Object['getPrototypeOf'],_0x4854ce=_0x757bac['slice'],_0x1a94df=_0x757bac['concat'],_0x217618=_0x757bac['push'],_0xf5a221=_0x757bac['indexOf'],_0x1666fc={

},_0x4c498c=_0x1666fc['toString'],_0x330dd7=_0x1666fc['hasOwnProperty'],_0x534a7d=_0x330dd7['toString'],_0x125d94=_0x534a7d['call'](Object),_0x21fa7c={

},_0xddd483=function(_0x3362d7,_0x3bbebb){
return new _0xddd483['fn']['init'](_0x3362d7,_0x3bbebb);

},_0x2eb4d9=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x1af7d0=/^-ms-/,_0x303dd1=/-([a-z])/g,_0x53dc48=function(_0x30bac3,_0x593d9f){
return _0x593d9f['toUpperCase']();

};
_0xddd483['fn']=_0xddd483['prototype']={
'jquery':'3.2.1','constructor':_0xddd483,'length':0x0,'toArray':function(){
return _0x4854ce['call'](this);

},'get':function(_0x15b7a1){
return null==_0x15b7a1?_0x4854ce['call'](this):0x0>_0x15b7a1?this[_0x15b7a1+this['length']]:this[_0x15b7a1];

},'pushStack':function(_0x27b920){
_0x27b920=_0xddd483['merge'](this['constructor'](),_0x27b920);
return _0x27b920['prevObject']=this,_0x27b920;

},'each':function(_0x1f72e8){
return _0xddd483['each'](this,_0x1f72e8);

},'map':function(_0x1c411b){
return this['pushStack'](_0xddd483['map'](this,function(_0x2e9f3b,_0x318e53){
return _0x1c411b['call'](_0x2e9f3b,_0x318e53,_0x2e9f3b);

}));

},'slice':function(){
return this['pushStack'](_0x4854ce['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x5e37de){
var _0x174478=this['length'];
_0x5e37de=+_0x5e37de+(0x0>_0x5e37de?_0x174478:0x0);
return this['pushStack'](0x0<=_0x5e37de&&_0x5e37de<_0x174478?[this[_0x5e37de]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x217618,'sort':_0x757bac['sort'],'splice':_0x757bac['splice']
};
_0xddd483['extend']=_0xddd483['fn']['extend']=function(){
var _0x4bae65,_0x42a44f,_0x51ba7f,_0x50a53b,_0x3136ec,_0x56609f,_0x7257da=arguments[0x0]||{

},_0x2d39a9=0x1,_0x26d439=arguments['length'],_0x3087c5=!0x1;
'boolean'==typeof _0x7257da&&(_0x3087c5=_0x7257da,_0x7257da=arguments[_0x2d39a9]||{

},_0x2d39a9++);
'object'==typeof _0x7257da||_0xddd483['isFunction'](_0x7257da)||(_0x7257da={

});
for(_0x2d39a9===_0x26d439&&(_0x7257da=this,_0x2d39a9--);
_0x2d39a9<_0x26d439;
_0x2d39a9++)if(null!=(_0x4bae65=arguments[_0x2d39a9]))for(_0x42a44f in _0x4bae65)_0x51ba7f=_0x7257da[_0x42a44f],_0x50a53b=_0x4bae65[_0x42a44f],_0x7257da!==_0x50a53b&&(_0x3087c5&&_0x50a53b&&(_0xddd483['isPlainObject'](_0x50a53b)||(_0x3136ec=Array['isArray'](_0x50a53b)))?(_0x3136ec?(_0x3136ec=!0x1,_0x56609f=_0x51ba7f&&Array['isArray'](_0x51ba7f)?_0x51ba7f:[]):_0x56609f=_0x51ba7f&&_0xddd483['isPlainObject'](_0x51ba7f)?_0x51ba7f:{

},_0x7257da[_0x42a44f]=_0xddd483['extend'](_0x3087c5,_0x56609f,_0x50a53b)):void 0x0!==_0x50a53b&&(_0x7257da[_0x42a44f]=_0x50a53b));
return _0x7257da;

};
_0xddd483['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x2245aa){
throw Error(_0x2245aa);

},'noop':function(){

},'isFunction':function(_0x5759d5){
return'function'===_0xddd483['type'](_0x5759d5);

},'isWindow':function(_0x23b595){
return null!=_0x23b595&&_0x23b595===_0x23b595['window'];

},'isNumeric':function(_0x5d6ff9){
var _0x1846b5=_0xddd483['type'](_0x5d6ff9);
return('number'===_0x1846b5||'string'===_0x1846b5)&&!isNaN(_0x5d6ff9-parseFloat(_0x5d6ff9));

},'isPlainObject':function(_0x1d0f81){
var _0x2a1cf3,_0x252a9e;
return!(!_0x1d0f81||'[object\x20Object]'!==_0x4c498c['call'](_0x1d0f81))&&(!(_0x2a1cf3=_0x5184db(_0x1d0f81))||(_0x252a9e=_0x330dd7['call'](_0x2a1cf3,'constructor')&&_0x2a1cf3['constructor'],'function'==typeof _0x252a9e&&_0x534a7d['call'](_0x252a9e)===_0x125d94));

},'isEmptyObject':function(_0x147a99){
for(var _0x5287d0 in _0x147a99)return!0x1;
return!0x0;

},'type':function(_0x132b6e){
return null==_0x132b6e?_0x132b6e+'':'object'==typeof _0x132b6e||'function'==typeof _0x132b6e?_0x1666fc[_0x4c498c['call'](_0x132b6e)]||'object':typeof _0x132b6e;

},'globalEval':function(_0x100e76){
_0x25b12e(_0x100e76);

},'camelCase':function(_0x13147f){
return _0x13147f['replace'](_0x1af7d0,'ms-')['replace'](_0x303dd1,_0x53dc48);

},'each':function(_0x43220e,_0x5d8865){
var _0x299af5,_0xf954fd=0x0;
if(_0x5eb4af(_0x43220e))for(_0x299af5=_0x43220e['length'];
_0xf954fd<_0x299af5&&!0x1!==_0x5d8865['call'](_0x43220e[_0xf954fd],_0xf954fd,_0x43220e[_0xf954fd]);
_0xf954fd++);
else for(_0xf954fd in _0x43220e)if(!0x1===_0x5d8865['call'](_0x43220e[_0xf954fd],_0xf954fd,_0x43220e[_0xf954fd]))break;
return _0x43220e;

},'trim':function(_0xb92313){
return null==_0xb92313?'':(_0xb92313+'')['replace'](_0x2eb4d9,'');

},'makeArray':function(_0x51f61f,_0x4f3e02){
var _0x581b39=_0x4f3e02||[];
return null!=_0x51f61f&&(_0x5eb4af(Object(_0x51f61f))?_0xddd483['merge'](_0x581b39,'string'==typeof _0x51f61f?[_0x51f61f]:_0x51f61f):_0x217618['call'](_0x581b39,_0x51f61f)),_0x581b39;

},'inArray':function(_0x291cef,_0xb8acb,_0x465c65){
return null==_0xb8acb?-0x1:_0xf5a221['call'](_0xb8acb,_0x291cef,_0x465c65);

},'merge':function(_0x5dc6a2,_0x4495d4){
for(var _0x1bc520=+_0x4495d4['length'],_0x4d3a54=0x0,_0x3f7439=_0x5dc6a2['length'];
_0x4d3a54<_0x1bc520;
_0x4d3a54++)_0x5dc6a2[_0x3f7439++]=_0x4495d4[_0x4d3a54];
return _0x5dc6a2['length']=_0x3f7439,_0x5dc6a2;

},'grep':function(_0x25f0bf,_0x4f38ad,_0x1bf84d){
for(var _0x27d005=[],_0x466d1d=0x0,_0x3bdfe7=_0x25f0bf['length'],_0x230b97=!_0x1bf84d;
_0x466d1d<_0x3bdfe7;
_0x466d1d++)_0x1bf84d=!_0x4f38ad(_0x25f0bf[_0x466d1d],_0x466d1d),_0x1bf84d!==_0x230b97&&_0x27d005['push'](_0x25f0bf[_0x466d1d]);
return _0x27d005;

},'map':function(_0x3b4e51,_0xed13ac,_0x51ace7){
var _0xdd2c6d,_0x559d83,_0x3406af=0x0,_0x34dbeb=[];
if(_0x5eb4af(_0x3b4e51))for(_0xdd2c6d=_0x3b4e51['length'];
_0x3406af<_0xdd2c6d;
_0x3406af++)_0x559d83=_0xed13ac(_0x3b4e51[_0x3406af],_0x3406af,_0x51ace7),null!=_0x559d83&&_0x34dbeb['push'](_0x559d83);
else for(_0x3406af in _0x3b4e51)_0x559d83=_0xed13ac(_0x3b4e51[_0x3406af],_0x3406af,_0x51ace7),null!=_0x559d83&&_0x34dbeb['push'](_0x559d83);
return _0x1a94df['apply']([],_0x34dbeb);

},'guid':0x1,'proxy':function(_0x44ecbe,_0x43746e){
var _0x565bb4,_0x17ec67,_0x3fe9f5;
if('string'==typeof _0x43746e&&(_0x565bb4=_0x44ecbe[_0x43746e],_0x43746e=_0x44ecbe,_0x44ecbe=_0x565bb4),_0xddd483['isFunction'](_0x44ecbe))return _0x17ec67=_0x4854ce['call'](arguments,0x2),_0x3fe9f5=function(){
return _0x44ecbe['apply'](_0x43746e||this,_0x17ec67['concat'](_0x4854ce['call'](arguments)));

},_0x3fe9f5['guid']=_0x44ecbe['guid']=_0x44ecbe['guid']||_0xddd483['guid']++,_0x3fe9f5;

},'now':Date['now'],'support':_0x21fa7c
});
'function'==typeof Symbol&&(_0xddd483['fn'][Symbol['iterator']]=_0x757bac[Symbol['iterator']]);
_0xddd483['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x5d9571,_0x31295d){
_0x1666fc['[object\x20'+_0x31295d+']']=_0x31295d['toLowerCase']();

});
var _0x5a7c72,_0x444ed0=_0x342089,_0x46cd67=function(_0xdb911e,_0x5545c6,_0x49e340,_0x141e6b){
var _0xbcad90,_0x413bad,_0x37b169,_0x40888d,_0x148db5,_0x348df9=_0x5545c6&&_0x5545c6['ownerDocument'],_0x3ef57c=_0x5545c6?_0x5545c6['nodeType']:0x9;
if(_0x49e340=_0x49e340||[],'string'!=typeof _0xdb911e||!_0xdb911e||0x1!==_0x3ef57c&&0x9!==_0x3ef57c&&0xb!==_0x3ef57c)return _0x49e340;
if(!_0x141e6b&&((_0x5545c6?_0x5545c6['ownerDocument']||_0x5545c6:_0x126da9)!==_0x28815f&&_0x47b98a(_0x5545c6),_0x5545c6=_0x5545c6||_0x28815f,_0x4637a1)){
if(0xb!==_0x3ef57c&&(_0x40888d=_0x4e9b24['exec'](_0xdb911e)))if(_0xbcad90=_0x40888d[0x1])if(0x9===_0x3ef57c){
if(!(_0x413bad=_0x5545c6['getElementById'](_0xbcad90)))return _0x49e340;
if(_0x413bad['id']===_0xbcad90)return _0x49e340['push'](_0x413bad),_0x49e340;

}else{
if(_0x348df9&&(_0x413bad=_0x348df9['getElementById'](_0xbcad90))&&_0x1d9e1d(_0x5545c6,_0x413bad)&&_0x413bad['id']===_0xbcad90)return _0x49e340['push'](_0x413bad),_0x49e340;

}else{
if(_0x40888d[0x2])return _0x17a4f2['apply'](_0x49e340,_0x5545c6['getElementsByTagName'](_0xdb911e)),_0x49e340;
if((_0xbcad90=_0x40888d[0x3])&&_0x39e99f['getElementsByClassName']&&_0x5545c6['getElementsByClassName'])return _0x17a4f2['apply'](_0x49e340,_0x5545c6['getElementsByClassName'](_0xbcad90)),_0x49e340;

}if(_0x39e99f['qsa']&&!_0x120625[_0xdb911e+'\x20']&&(!_0x3449f4||!_0x3449f4['test'](_0xdb911e))){
if(0x1!==_0x3ef57c)_0x348df9=_0x5545c6,_0x148db5=_0xdb911e;
else if('object'!==_0x5545c6['nodeName']['toLowerCase']()){
(_0x37b169=_0x5545c6['getAttribute']('id'))?_0x37b169=_0x37b169['replace'](_0xfc40b1,_0x2ce2e9):_0x5545c6['setAttribute']('id',_0x37b169=_0x2b4758);
_0x413bad=_0x204edc(_0xdb911e);
for(_0xbcad90=_0x413bad['length'];
_0xbcad90--;
)_0x413bad[_0xbcad90]='#'+_0x37b169+'\x20'+_0x24229f(_0x413bad[_0xbcad90]);
_0x148db5=_0x413bad['join'](',');
_0x348df9=_0x6507cf['test'](_0xdb911e)&&_0x1f7ff1(_0x5545c6['parentNode'])||_0x5545c6;

}if(_0x148db5)try{
return _0x17a4f2['apply'](_0x49e340,_0x348df9['querySelectorAll'](_0x148db5)),_0x49e340;

}catch(_0x5748d0){

}finally{
_0x37b169===_0x2b4758&&_0x5545c6['removeAttribute']('id');

}
}
}return _0x3d3e3f(_0xdb911e['replace'](_0x2d3364,'$1'),_0x5545c6,_0x49e340,_0x141e6b);

},_0x2cdead=function(){
function _0x526236(_0x56d4ff,_0x38f1e5){
return _0x55a824['push'](_0x56d4ff+'\x20')>_0x5bc194['cacheLength']&&delete _0x526236[_0x55a824['shift']()],_0x526236[_0x56d4ff+'\x20']=_0x38f1e5;

}var _0x55a824=[];
return _0x526236;

},_0x4d280d=function(_0x2e87d0){
return _0x2e87d0[_0x2b4758]=!0x0,_0x2e87d0;

},_0x396c30=function(_0x4712cd){
var _0x9b243f=_0x28815f['createElement']('fieldset');
try{
return!!_0x4712cd(_0x9b243f);

}catch(_0x357732){
return!0x1;

}finally{
_0x9b243f['parentNode']&&_0x9b243f['parentNode']['removeChild'](_0x9b243f);

}
},_0x42597c=function(_0x51bd08,_0x1b1650){
for(var _0x697077=_0x51bd08['split']('|'),_0x37432e=_0x697077['length'];
_0x37432e--;
)_0x5bc194['attrHandle'][_0x697077[_0x37432e]]=_0x1b1650;

},_0x1be208=function(_0x53dbf7,_0x2d439d){
var _0x57d949=_0x2d439d&&_0x53dbf7,_0x5120fe=_0x57d949&&0x1===_0x53dbf7['nodeType']&&0x1===_0x2d439d['nodeType']&&_0x53dbf7['sourceIndex']-_0x2d439d['sourceIndex'];
if(_0x5120fe)return _0x5120fe;
if(_0x57d949)for(;
_0x57d949=_0x57d949['nextSibling'];
)if(_0x57d949===_0x2d439d)return-0x1;
return _0x53dbf7?0x1:-0x1;

},_0x5d2dc2=function(_0x200aaa){
return function(_0x28d890){
return'input'===_0x28d890['nodeName']['toLowerCase']()&&_0x28d890['type']===_0x200aaa;

};

},_0x2226d2=function(_0x62adb5){
return function(_0x34640e){
var _0x238689=_0x34640e['nodeName']['toLowerCase']();
return('input'===_0x238689||'button'===_0x238689)&&_0x34640e['type']===_0x62adb5;

};

},_0x42a277=function(_0x443dcc){
return function(_0x2d4224){
return'form'in _0x2d4224?_0x2d4224['parentNode']&&!0x1===_0x2d4224['disabled']?'label'in _0x2d4224?'label'in _0x2d4224['parentNode']?_0x2d4224['parentNode']['disabled']===_0x443dcc:_0x2d4224['disabled']===_0x443dcc:_0x2d4224['isDisabled']===_0x443dcc||_0x2d4224['isDisabled']!==!_0x443dcc&&_0x57d63d(_0x2d4224)===_0x443dcc:_0x2d4224['disabled']===_0x443dcc:'label'in _0x2d4224&&_0x2d4224['disabled']===_0x443dcc;

};

},_0x2f62d0=function(_0x3d8316){
return _0x4d280d(function(_0x1103ee){
return _0x1103ee=+_0x1103ee,_0x4d280d(function(_0x4b6e4a,_0xf20b25){
for(var _0x2506aa,_0x1456db=_0x3d8316([],_0x4b6e4a['length'],_0x1103ee),_0x3b5323=_0x1456db['length'];
_0x3b5323--;
)_0x4b6e4a[_0x2506aa=_0x1456db[_0x3b5323]]&&(_0x4b6e4a[_0x2506aa]=!(_0xf20b25[_0x2506aa]=_0x4b6e4a[_0x2506aa]));

});

});

},_0x1f7ff1=function(_0x32c744){
return _0x32c744&&'undefined'!=typeof _0x32c744['getElementsByTagName']&&_0x32c744;

},_0x1d29fd=function(){

},_0x24229f=function(_0x33e0ac){
for(var _0x4e0adb=0x0,_0x29299e=_0x33e0ac['length'],_0x29b073='';
_0x4e0adb<_0x29299e;
_0x4e0adb++)_0x29b073+=_0x33e0ac[_0x4e0adb]['value'];
return _0x29b073;

},_0x55b563=function(_0xbbee2f,_0x37201e,_0x5361bb){
var _0x510622=_0x37201e['dir'],_0x1d745b=_0x37201e['next'],_0x5148f8=_0x1d745b||_0x510622,_0x43af3c=_0x5361bb&&'parentNode'===_0x5148f8,_0x5dd5a0=_0x1e1dd9++;
return _0x37201e['first']?function(_0x2ce175,_0x514a1b,_0x4bfb19){
for(;
_0x2ce175=_0x2ce175[_0x510622];
)if(0x1===_0x2ce175['nodeType']||_0x43af3c)return _0xbbee2f(_0x2ce175,_0x514a1b,_0x4bfb19);
return!0x1;

}:function(_0x505d4a,_0x51f336,_0x45fd59){
var _0x52d9fb,_0xe15ed9,_0x2e265b,_0x8cc166=[_0xf5c18f,_0x5dd5a0];
if(_0x45fd59)for(;
_0x505d4a=_0x505d4a[_0x510622];
){
if((0x1===_0x505d4a['nodeType']||_0x43af3c)&&_0xbbee2f(_0x505d4a,_0x51f336,_0x45fd59))return!0x0;

}else for(;
_0x505d4a=_0x505d4a[_0x510622];
)if(0x1===_0x505d4a['nodeType']||_0x43af3c)if(_0x2e265b=_0x505d4a[_0x2b4758]||(_0x505d4a[_0x2b4758]={

}),_0xe15ed9=_0x2e265b[_0x505d4a['uniqueID']]||(_0x2e265b[_0x505d4a['uniqueID']]={

}),_0x1d745b&&_0x1d745b===_0x505d4a['nodeName']['toLowerCase']())_0x505d4a=_0x505d4a[_0x510622]||_0x505d4a;
else{
if((_0x52d9fb=_0xe15ed9[_0x5148f8])&&_0x52d9fb[0x0]===_0xf5c18f&&_0x52d9fb[0x1]===_0x5dd5a0)return _0x8cc166[0x2]=_0x52d9fb[0x2];
if(_0xe15ed9[_0x5148f8]=_0x8cc166,_0x8cc166[0x2]=_0xbbee2f(_0x505d4a,_0x51f336,_0x45fd59))return!0x0;

}return!0x1;

};

},_0x55a1d5=function(_0x5a3069){
return 0x1<_0x5a3069['length']?function(_0x2919ad,_0x329ef7,_0x3034b9){
for(var _0x131e17=_0x5a3069['length'];
_0x131e17--;
)if(!_0x5a3069[_0x131e17](_0x2919ad,_0x329ef7,_0x3034b9))return!0x1;
return!0x0;

}:_0x5a3069[0x0];

},_0x560b41=function(_0x3e2c31,_0x21b7f9,_0x5b97eb,_0x403287,_0x3fc6bb){
for(var _0x1a1a81,_0x55b40a=[],_0x2e35b2=0x0,_0x3e8133=_0x3e2c31['length'],_0x58e4dc=null!=_0x21b7f9;
_0x2e35b2<_0x3e8133;
_0x2e35b2++)(_0x1a1a81=_0x3e2c31[_0x2e35b2])&&(_0x5b97eb&&!_0x5b97eb(_0x1a1a81,_0x403287,_0x3fc6bb)||(_0x55b40a['push'](_0x1a1a81),_0x58e4dc&&_0x21b7f9['push'](_0x2e35b2)));
return _0x55b40a;

},_0x39e6bc=function(_0x280ca0,_0x577275,_0x5d67ff,_0x513416,_0x3e8189,_0x308bcb){
return _0x513416&&!_0x513416[_0x2b4758]&&(_0x513416=_0x39e6bc(_0x513416)),_0x3e8189&&!_0x3e8189[_0x2b4758]&&(_0x3e8189=_0x39e6bc(_0x3e8189,_0x308bcb)),_0x4d280d(function(_0x1603b1,_0x5c3cb2,_0x5e813d,_0x1a8708){
var _0x270d4e,_0x16901d,_0x3a3276=[],_0x204c0e=[],_0xfb567b=_0x5c3cb2['length'],_0x2ec482;
if(!(_0x2ec482=_0x1603b1)){
_0x2ec482=_0x577275||'*';
for(var _0x55346b=_0x5e813d['nodeType']?[_0x5e813d]:_0x5e813d,_0x332417=[],_0x3ebd5b=0x0,_0xb2088=_0x55346b['length'];
_0x3ebd5b<_0xb2088;
_0x3ebd5b++)_0x46cd67(_0x2ec482,_0x55346b[_0x3ebd5b],_0x332417);
_0x2ec482=_0x332417;

}_0x2ec482=!_0x280ca0||!_0x1603b1&&_0x577275?_0x2ec482:_0x560b41(_0x2ec482,_0x3a3276,_0x280ca0,_0x5e813d,_0x1a8708);
_0x55346b=_0x5d67ff?_0x3e8189||(_0x1603b1?_0x280ca0:_0xfb567b||_0x513416)?[]:_0x5c3cb2:_0x2ec482;
if(_0x5d67ff&&_0x5d67ff(_0x2ec482,_0x55346b,_0x5e813d,_0x1a8708),_0x513416){
_0x270d4e=_0x560b41(_0x55346b,_0x204c0e);
_0x513416(_0x270d4e,[],_0x5e813d,_0x1a8708);
for(_0x5e813d=_0x270d4e['length'];
_0x5e813d--;
)(_0x16901d=_0x270d4e[_0x5e813d])&&(_0x55346b[_0x204c0e[_0x5e813d]]=!(_0x2ec482[_0x204c0e[_0x5e813d]]=_0x16901d));

}if(_0x1603b1){
if(_0x3e8189||_0x280ca0){
if(_0x3e8189){
_0x270d4e=[];
for(_0x5e813d=_0x55346b['length'];
_0x5e813d--;
)(_0x16901d=_0x55346b[_0x5e813d])&&_0x270d4e['push'](_0x2ec482[_0x5e813d]=_0x16901d);
_0x3e8189(null,_0x55346b=[],_0x270d4e,_0x1a8708);

}for(_0x5e813d=_0x55346b['length'];
_0x5e813d--;
)(_0x16901d=_0x55346b[_0x5e813d])&&-0x1<(_0x270d4e=_0x3e8189?_0x48d253(_0x1603b1,_0x16901d):_0x3a3276[_0x5e813d])&&(_0x1603b1[_0x270d4e]=!(_0x5c3cb2[_0x270d4e]=_0x16901d));

}
}else _0x55346b=_0x560b41(_0x55346b===_0x5c3cb2?_0x55346b['splice'](_0xfb567b,_0x55346b['length']):_0x55346b),_0x3e8189?_0x3e8189(null,_0x5c3cb2,_0x55346b,_0x1a8708):_0x17a4f2['apply'](_0x5c3cb2,_0x55346b);

});

},_0x185aed=function(_0x40cba9){
var _0x2597b9,_0x58020b,_0x51997f,_0x59c87a=_0x40cba9['length'],_0x41e5a5=_0x5bc194['relative'][_0x40cba9[0x0]['type']];
_0x58020b=_0x41e5a5||_0x5bc194['relative']['\x20'];
for(var _0x8e2266=_0x41e5a5?0x1:0x0,_0xe8e6fc=_0x55b563(function(_0x1c59a4){
return _0x1c59a4===_0x2597b9;

},_0x58020b,!0x0),_0x39eded=_0x55b563(function(_0x42e182){
return-0x1<_0x48d253(_0x2597b9,_0x42e182);

},_0x58020b,!0x0),_0x1f6e26=[function(_0x58228f,_0x5d6b76,_0x4ba440){
_0x58228f=!_0x41e5a5&&(_0x4ba440||_0x5d6b76!==_0x4358ab)||((_0x2597b9=_0x5d6b76)['nodeType']?_0xe8e6fc(_0x58228f,_0x5d6b76,_0x4ba440):_0x39eded(_0x58228f,_0x5d6b76,_0x4ba440));
return _0x2597b9=null,_0x58228f;

}];
_0x8e2266<_0x59c87a;
_0x8e2266++)if(_0x58020b=_0x5bc194['relative'][_0x40cba9[_0x8e2266]['type']])_0x1f6e26=[_0x55b563(_0x55a1d5(_0x1f6e26),_0x58020b)];
else{
if(_0x58020b=_0x5bc194['filter'][_0x40cba9[_0x8e2266]['type']]['apply'](null,_0x40cba9[_0x8e2266]['matches']),_0x58020b[_0x2b4758]){
for(_0x51997f=++_0x8e2266;
_0x51997f<_0x59c87a&&!_0x5bc194['relative'][_0x40cba9[_0x51997f]['type']];
_0x51997f++);
return _0x39e6bc(0x1<_0x8e2266&&_0x55a1d5(_0x1f6e26),0x1<_0x8e2266&&_0x24229f(_0x40cba9['slice'](0x0,_0x8e2266-0x1)['concat']({
'value':'\x20'===_0x40cba9[_0x8e2266-0x2]['type']?'*':''
}))['replace'](_0x2d3364,'$1'),_0x58020b,_0x8e2266<_0x51997f&&_0x185aed(_0x40cba9['slice'](_0x8e2266,_0x51997f)),_0x51997f<_0x59c87a&&_0x185aed(_0x40cba9=_0x40cba9['slice'](_0x51997f)),_0x51997f<_0x59c87a&&_0x24229f(_0x40cba9));

}_0x1f6e26['push'](_0x58020b);

}return _0x55a1d5(_0x1f6e26);

},_0x39848e,_0x39e99f,_0x5bc194,_0x2438e6,_0x4248ab,_0x204edc,_0x12c008,_0x3d3e3f,_0x4358ab,_0x6cf5ac,_0x3f9e8e,_0x47b98a,_0x28815f,_0x48856d,_0x4637a1,_0x3449f4,_0x3c4d72,_0x230899,_0x1d9e1d,_0x2b4758='sizzle'+0x1*new Date(),_0x126da9=_0x444ed0['document'],_0xf5c18f=0x0,_0x1e1dd9=0x0,_0x3ed2c7=_0x2cdead(),_0x4d19b8=_0x2cdead(),_0x120625=_0x2cdead(),_0x23e9fb=function(_0x8d9a8c,_0x14c9c0){
return _0x8d9a8c===_0x14c9c0&&(_0x3f9e8e=!0x0),0x0;

},_0x34b89a={

}['hasOwnProperty'],_0x1b5b20=[],_0x49d3d0=_0x1b5b20['pop'],_0x325b16=_0x1b5b20['push'],_0x17a4f2=_0x1b5b20['push'],_0x9fc5b6=_0x1b5b20['slice'],_0x48d253=function(_0x5c4727,_0x2cd7ab){
for(var _0x37d1e5=0x0,_0x211147=_0x5c4727['length'];
_0x37d1e5<_0x211147;
_0x37d1e5++)if(_0x5c4727[_0x37d1e5]===_0x2cd7ab)return _0x37d1e5;
return-0x1;

},_0x31c62a=/[\x20\t\r\n\f]+/g,_0x2d3364=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x25eb93=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x43c5e3=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x6bb843=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x4ca1ba=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x427bbe=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x5243b5={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x5011e6=/^(?:input|select|textarea|button)$/i,_0xf11254=/^h\d$/i,_0x2562f9=/^[^{
]+\{
\s*\[native \w/,_0x4e9b24=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x6507cf=/[+~]/,_0x5bc9a4=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x117101=function(_0x4b9721,_0x50846f,_0x3b26ed){
_0x4b9721='0x'+_0x50846f-0x10000;
return _0x4b9721!==_0x4b9721||_0x3b26ed?_0x50846f:0x0>_0x4b9721?String['fromCharCode'](_0x4b9721+0x10000):String['fromCharCode'](_0x4b9721>>0xa|0xd800,0x3ff&_0x4b9721|0xdc00);

},_0xfc40b1=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x2ce2e9=function(_0x419a8a,_0x3a97cf){
return _0x3a97cf?' '===_0x419a8a?'�':_0x419a8a['slice'](0x0,-0x1)+'\x5c'+_0x419a8a['charCodeAt'](_0x419a8a['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x419a8a;

},_0x46aa5d=function(){
_0x47b98a();

},_0x57d63d=_0x55b563(function(_0x2d1004){
return!0x0===_0x2d1004['disabled']&&('form'in _0x2d1004||'label'in _0x2d1004);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x17a4f2['apply'](_0x1b5b20=_0x9fc5b6['call'](_0x126da9['childNodes']),_0x126da9['childNodes']),_0x1b5b20[_0x126da9['childNodes']['length']]['nodeType'];

}catch(_0x4639ea){
_0x17a4f2={
'apply':_0x1b5b20['length']?function(_0x5bfb90,_0x59801f){
_0x325b16['apply'](_0x5bfb90,_0x9fc5b6['call'](_0x59801f));

}:function(_0x4ee892,_0x220003){
for(var _0x4bddc9=_0x4ee892['length'],_0x5c58a3=0x0;
_0x4ee892[_0x4bddc9++]=_0x220003[_0x5c58a3++];
);
_0x4ee892['length']=_0x4bddc9-0x1;

}
};

}_0x39e99f=_0x46cd67['support']={

};
_0x4248ab=_0x46cd67['isXML']=function(_0x410544){
_0x410544=_0x410544&&(_0x410544['ownerDocument']||_0x410544)['documentElement'];
return!!_0x410544&&'HTML'!==_0x410544['nodeName'];

};
_0x47b98a=_0x46cd67['setDocument']=function(_0x449ed7){
var _0x2875fd,_0x154f3c;
_0x449ed7=_0x449ed7?_0x449ed7['ownerDocument']||_0x449ed7:_0x126da9;
return _0x449ed7!==_0x28815f&&0x9===_0x449ed7['nodeType']&&_0x449ed7['documentElement']?(_0x28815f=_0x449ed7,_0x48856d=_0x28815f['documentElement'],_0x4637a1=!_0x4248ab(_0x28815f),_0x126da9!==_0x28815f&&(_0x154f3c=_0x28815f['defaultView'])&&_0x154f3c['top']!==_0x154f3c&&(_0x154f3c['addEventListener']?_0x154f3c['addEventListener']('unload',_0x46aa5d,!0x1):_0x154f3c['attachEvent']&&_0x154f3c['attachEvent']('onunload',_0x46aa5d)),_0x39e99f['attributes']=_0x396c30(function(_0x31c16d){
return _0x31c16d['className']='i',!_0x31c16d['getAttribute']('className');

}),_0x39e99f['getElementsByTagName']=_0x396c30(function(_0x240511){
return _0x240511['appendChild'](_0x28815f['createComment']('')),!_0x240511['getElementsByTagName']('*')['length'];

}),_0x39e99f['getElementsByClassName']=_0x2562f9['test'](_0x28815f['getElementsByClassName']),_0x39e99f['getById']=_0x396c30(function(_0x3190a2){
return _0x48856d['appendChild'](_0x3190a2)['id']=_0x2b4758,!_0x28815f['getElementsByName']||!_0x28815f['getElementsByName'](_0x2b4758)['length'];

}),_0x39e99f['getById']?(_0x5bc194['filter']['ID']=function(_0xecf1e0){
var _0x281f5f=_0xecf1e0['replace'](_0x5bc9a4,_0x117101);
return function(_0x3f7c54){
return _0x3f7c54['getAttribute']('id')===_0x281f5f;

};

},_0x5bc194['find']['ID']=function(_0x557c18,_0x47d35f){
if('undefined'!=typeof _0x47d35f['getElementById']&&_0x4637a1){
var _0x191585=_0x47d35f['getElementById'](_0x557c18);
return _0x191585?[_0x191585]:[];

}
}):(_0x5bc194['filter']['ID']=function(_0x3f290f){
var _0x571281=_0x3f290f['replace'](_0x5bc9a4,_0x117101);
return function(_0x3014c9){
return(_0x3014c9='undefined'!=typeof _0x3014c9['getAttributeNode']&&_0x3014c9['getAttributeNode']('id'))&&_0x3014c9['value']===_0x571281;

};

},_0x5bc194['find']['ID']=function(_0x335aea,_0xfa53b0){
if('undefined'!=typeof _0xfa53b0['getElementById']&&_0x4637a1){
var _0x21db7e,_0x903bd4,_0x33a408,_0x46ab32=_0xfa53b0['getElementById'](_0x335aea);
if(_0x46ab32){
if(_0x21db7e=_0x46ab32['getAttributeNode']('id'),_0x21db7e&&_0x21db7e['value']===_0x335aea)return[_0x46ab32];
_0x33a408=_0xfa53b0['getElementsByName'](_0x335aea);
for(_0x903bd4=0x0;
_0x46ab32=_0x33a408[_0x903bd4++];
)if(_0x21db7e=_0x46ab32['getAttributeNode']('id'),_0x21db7e&&_0x21db7e['value']===_0x335aea)return[_0x46ab32];

}return[];

}
}),_0x5bc194['find']['TAG']=_0x39e99f['getElementsByTagName']?function(_0x247dee,_0x29d806){
return'undefined'!=typeof _0x29d806['getElementsByTagName']?_0x29d806['getElementsByTagName'](_0x247dee):_0x39e99f['qsa']?_0x29d806['querySelectorAll'](_0x247dee):void 0x0;

}:function(_0x5465f6,_0x3aba24){
var _0x12e967,_0xf8a0ad=[],_0x54ce40=0x0,_0x1dece9=_0x3aba24['getElementsByTagName'](_0x5465f6);
if('*'===_0x5465f6){
for(;
_0x12e967=_0x1dece9[_0x54ce40++];
)0x1===_0x12e967['nodeType']&&_0xf8a0ad['push'](_0x12e967);
return _0xf8a0ad;

}return _0x1dece9;

},_0x5bc194['find']['CLASS']=_0x39e99f['getElementsByClassName']&&function(_0x6e017e,_0x47aa71){
if('undefined'!=typeof _0x47aa71['getElementsByClassName']&&_0x4637a1)return _0x47aa71['getElementsByClassName'](_0x6e017e);

},_0x3c4d72=[],_0x3449f4=[],(_0x39e99f['qsa']=_0x2562f9['test'](_0x28815f['querySelectorAll']))&&(_0x396c30(function(_0x2f6316){
_0x48856d['appendChild'](_0x2f6316)['innerHTML']='<a\x20id=\x27'+_0x2b4758+'\x27></a><select\x20id=\x27'+_0x2b4758+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x2f6316['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x3449f4['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x2f6316['querySelectorAll']('[selected]')['length']||_0x3449f4['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x2f6316['querySelectorAll']('[id~='+_0x2b4758+'-]')['length']||_0x3449f4['push']('~=');
_0x2f6316['querySelectorAll'](':checked')['length']||_0x3449f4['push'](':checked');
_0x2f6316['querySelectorAll']('a#'+_0x2b4758+'+*')['length']||_0x3449f4['push']('.#.+[+~]');

}),_0x396c30(function(_0x59806e){
_0x59806e['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x1d3b8b=_0x28815f['createElement']('input');
_0x1d3b8b['setAttribute']('type','hidden');
_0x59806e['appendChild'](_0x1d3b8b)['setAttribute']('name','D');
_0x59806e['querySelectorAll']('[name=d]')['length']&&_0x3449f4['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x59806e['querySelectorAll'](':enabled')['length']&&_0x3449f4['push'](':enabled',':disabled');
_0x48856d['appendChild'](_0x59806e)['disabled']=!0x0;
0x2!==_0x59806e['querySelectorAll'](':disabled')['length']&&_0x3449f4['push'](':enabled',':disabled');
_0x59806e['querySelectorAll']('*,:x');
_0x3449f4['push'](',.*:');

})),(_0x39e99f['matchesSelector']=_0x2562f9['test'](_0x230899=_0x48856d['matches']||_0x48856d['webkitMatchesSelector']||_0x48856d['mozMatchesSelector']||_0x48856d['oMatchesSelector']||_0x48856d['msMatchesSelector']))&&_0x396c30(function(_0x2b486d){
_0x39e99f['disconnectedMatch']=_0x230899['call'](_0x2b486d,'*');
_0x230899['call'](_0x2b486d,'[s!=\x27\x27]:x');
_0x3c4d72['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x3449f4=_0x3449f4['length']&&RegExp(_0x3449f4['join']('|')),_0x3c4d72=_0x3c4d72['length']&&RegExp(_0x3c4d72['join']('|')),_0x2875fd=_0x2562f9['test'](_0x48856d['compareDocumentPosition']),_0x1d9e1d=_0x2875fd||_0x2562f9['test'](_0x48856d['contains'])?function(_0x595454,_0x1798e4){
var _0x20e775=0x9===_0x595454['nodeType']?_0x595454['documentElement']:_0x595454,_0x18d514=_0x1798e4&&_0x1798e4['parentNode'];
return _0x595454===_0x18d514||!(!_0x18d514||0x1!==_0x18d514['nodeType']||!(_0x20e775['contains']?_0x20e775['contains'](_0x18d514):_0x595454['compareDocumentPosition']&&0x10&_0x595454['compareDocumentPosition'](_0x18d514)));

}:function(_0x4c6e22,_0x1482c6){
if(_0x1482c6)for(;
_0x1482c6=_0x1482c6['parentNode'];
)if(_0x1482c6===_0x4c6e22)return!0x0;
return!0x1;

},_0x23e9fb=_0x2875fd?function(_0x4beebb,_0x140384){
if(_0x4beebb===_0x140384)return _0x3f9e8e=!0x0,0x0;
var _0x4487e0=!_0x4beebb['compareDocumentPosition']-!_0x140384['compareDocumentPosition'];
return _0x4487e0?_0x4487e0:(_0x4487e0=(_0x4beebb['ownerDocument']||_0x4beebb)===(_0x140384['ownerDocument']||_0x140384)?_0x4beebb['compareDocumentPosition'](_0x140384):0x1,0x1&_0x4487e0||!_0x39e99f['sortDetached']&&_0x140384['compareDocumentPosition'](_0x4beebb)===_0x4487e0?_0x4beebb===_0x28815f||_0x4beebb['ownerDocument']===_0x126da9&&_0x1d9e1d(_0x126da9,_0x4beebb)?-0x1:_0x140384===_0x28815f||_0x140384['ownerDocument']===_0x126da9&&_0x1d9e1d(_0x126da9,_0x140384)?0x1:_0x6cf5ac?_0x48d253(_0x6cf5ac,_0x4beebb)-_0x48d253(_0x6cf5ac,_0x140384):0x0:0x4&_0x4487e0?-0x1:0x1);

}:function(_0x53ab7d,_0x54e180){
if(_0x53ab7d===_0x54e180)return _0x3f9e8e=!0x0,0x0;
var _0x5350df,_0x118e87=0x0;
_0x5350df=_0x53ab7d['parentNode'];
var _0x4029df=_0x54e180['parentNode'],_0x3feb9a=[_0x53ab7d],_0x285f61=[_0x54e180];
if(!_0x5350df||!_0x4029df)return _0x53ab7d===_0x28815f?-0x1:_0x54e180===_0x28815f?0x1:_0x5350df?-0x1:_0x4029df?0x1:_0x6cf5ac?_0x48d253(_0x6cf5ac,_0x53ab7d)-_0x48d253(_0x6cf5ac,_0x54e180):0x0;
if(_0x5350df===_0x4029df)return _0x1be208(_0x53ab7d,_0x54e180);
for(_0x5350df=_0x53ab7d;
_0x5350df=_0x5350df['parentNode'];
)_0x3feb9a['unshift'](_0x5350df);
for(_0x5350df=_0x54e180;
_0x5350df=_0x5350df['parentNode'];
)_0x285f61['unshift'](_0x5350df);
for(;
_0x3feb9a[_0x118e87]===_0x285f61[_0x118e87];
)_0x118e87++;
return _0x118e87?_0x1be208(_0x3feb9a[_0x118e87],_0x285f61[_0x118e87]):_0x3feb9a[_0x118e87]===_0x126da9?-0x1:_0x285f61[_0x118e87]===_0x126da9?0x1:0x0;

},_0x28815f):_0x28815f;

};
_0x46cd67['matches']=function(_0x4a8d84,_0xde6cf8){
return _0x46cd67(_0x4a8d84,null,null,_0xde6cf8);

};
_0x46cd67['matchesSelector']=function(_0x33fa23,_0x656184){
if((_0x33fa23['ownerDocument']||_0x33fa23)!==_0x28815f&&_0x47b98a(_0x33fa23),_0x656184=_0x656184['replace'](_0x6bb843,'=\x27$1\x27]'),_0x39e99f['matchesSelector']&&_0x4637a1&&!_0x120625[_0x656184+'\x20']&&(!_0x3c4d72||!_0x3c4d72['test'](_0x656184))&&(!_0x3449f4||!_0x3449f4['test'](_0x656184)))try{
var _0x5ef650=_0x230899['call'](_0x33fa23,_0x656184);
if(_0x5ef650||_0x39e99f['disconnectedMatch']||_0x33fa23['document']&&0xb!==_0x33fa23['document']['nodeType'])return _0x5ef650;

}catch(_0x5af76b){

}return 0x0<_0x46cd67(_0x656184,_0x28815f,null,[_0x33fa23])['length'];

};
_0x46cd67['contains']=function(_0x3f0ea9,_0x58f0c0){
return(_0x3f0ea9['ownerDocument']||_0x3f0ea9)!==_0x28815f&&_0x47b98a(_0x3f0ea9),_0x1d9e1d(_0x3f0ea9,_0x58f0c0);

};
_0x46cd67['attr']=function(_0x501ba1,_0x5b0a35){
(_0x501ba1['ownerDocument']||_0x501ba1)!==_0x28815f&&_0x47b98a(_0x501ba1);
var _0x14b852=_0x5bc194['attrHandle'][_0x5b0a35['toLowerCase']()],_0x14b852=_0x14b852&&_0x34b89a['call'](_0x5bc194['attrHandle'],_0x5b0a35['toLowerCase']())?_0x14b852(_0x501ba1,_0x5b0a35,!_0x4637a1):void 0x0;
return void 0x0!==_0x14b852?_0x14b852:_0x39e99f['attributes']||!_0x4637a1?_0x501ba1['getAttribute'](_0x5b0a35):(_0x14b852=_0x501ba1['getAttributeNode'](_0x5b0a35))&&_0x14b852['specified']?_0x14b852['value']:null;

};
_0x46cd67['escape']=function(_0x13c469){
return(_0x13c469+'')['replace'](_0xfc40b1,_0x2ce2e9);

};
_0x46cd67['error']=function(_0x2d4b2f){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x2d4b2f);

};
_0x46cd67['uniqueSort']=function(_0x3f1d19){
var _0x95f1f2,_0xde2f1e=[],_0x5e22f3=0x0,_0x208596=0x0;
if(_0x3f9e8e=!_0x39e99f['detectDuplicates'],_0x6cf5ac=!_0x39e99f['sortStable']&&_0x3f1d19['slice'](0x0),_0x3f1d19['sort'](_0x23e9fb),_0x3f9e8e){
for(;
_0x95f1f2=_0x3f1d19[_0x208596++];
)_0x95f1f2===_0x3f1d19[_0x208596]&&(_0x5e22f3=_0xde2f1e['push'](_0x208596));
for(;
_0x5e22f3--;
)_0x3f1d19['splice'](_0xde2f1e[_0x5e22f3],0x1);

}return _0x6cf5ac=null,_0x3f1d19;

};
_0x2438e6=_0x46cd67['getText']=function(_0x14f14b){
var _0xab4dc0,_0x22a904='',_0x19fe44=0x0;
if(_0xab4dc0=_0x14f14b['nodeType'])if(0x1===_0xab4dc0||0x9===_0xab4dc0||0xb===_0xab4dc0){
if('string'==typeof _0x14f14b['textContent'])return _0x14f14b['textContent'];
for(_0x14f14b=_0x14f14b['firstChild'];
_0x14f14b;
_0x14f14b=_0x14f14b['nextSibling'])_0x22a904+=_0x2438e6(_0x14f14b);

}else{
if(0x3===_0xab4dc0||0x4===_0xab4dc0)return _0x14f14b['nodeValue'];

}else for(;
_0xab4dc0=_0x14f14b[_0x19fe44++];
)_0x22a904+=_0x2438e6(_0xab4dc0);
return _0x22a904;

};
_0x5bc194=_0x46cd67['selectors']={
'cacheLength':0x32,'createPseudo':_0x4d280d,'match':_0x5243b5,'attrHandle':{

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
'ATTR':function(_0xca969f){
return _0xca969f[0x1]=_0xca969f[0x1]['replace'](_0x5bc9a4,_0x117101),_0xca969f[0x3]=(_0xca969f[0x3]||_0xca969f[0x4]||_0xca969f[0x5]||'')['replace'](_0x5bc9a4,_0x117101),'~='===_0xca969f[0x2]&&(_0xca969f[0x3]='\x20'+_0xca969f[0x3]+'\x20'),_0xca969f['slice'](0x0,0x4);

},'CHILD':function(_0x49796f){
return _0x49796f[0x1]=_0x49796f[0x1]['toLowerCase'](),'nth'===_0x49796f[0x1]['slice'](0x0,0x3)?(_0x49796f[0x3]||_0x46cd67['error'](_0x49796f[0x0]),_0x49796f[0x4]=+(_0x49796f[0x4]?_0x49796f[0x5]+(_0x49796f[0x6]||0x1):0x2*('even'===_0x49796f[0x3]||'odd'===_0x49796f[0x3])),_0x49796f[0x5]=+(_0x49796f[0x7]+_0x49796f[0x8]||'odd'===_0x49796f[0x3])):_0x49796f[0x3]&&_0x46cd67['error'](_0x49796f[0x0]),_0x49796f;

},'PSEUDO':function(_0x1579f0){
var _0x4cce66,_0x229f48=!_0x1579f0[0x6]&&_0x1579f0[0x2];
return _0x5243b5['CHILD']['test'](_0x1579f0[0x0])?null:(_0x1579f0[0x3]?_0x1579f0[0x2]=_0x1579f0[0x4]||_0x1579f0[0x5]||'':_0x229f48&&_0x4ca1ba['test'](_0x229f48)&&(_0x4cce66=_0x204edc(_0x229f48,!0x0))&&(_0x4cce66=_0x229f48['indexOf'](')',_0x229f48['length']-_0x4cce66)-_0x229f48['length'])&&(_0x1579f0[0x0]=_0x1579f0[0x0]['slice'](0x0,_0x4cce66),_0x1579f0[0x2]=_0x229f48['slice'](0x0,_0x4cce66)),_0x1579f0['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0xe4efbb){
var _0x23cc5c=_0xe4efbb['replace'](_0x5bc9a4,_0x117101)['toLowerCase']();
return'*'===_0xe4efbb?function(){
return!0x0;

}:function(_0x1a11b6){
return _0x1a11b6['nodeName']&&_0x1a11b6['nodeName']['toLowerCase']()===_0x23cc5c;

};

},'CLASS':function(_0x53a2b1){
var _0x5246a3=_0x3ed2c7[_0x53a2b1+'\x20'];
return _0x5246a3||(_0x5246a3=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x53a2b1+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x3ed2c7(_0x53a2b1,function(_0x1f8111){
return _0x5246a3['test']('string'==typeof _0x1f8111['className']&&_0x1f8111['className']||'undefined'!=typeof _0x1f8111['getAttribute']&&_0x1f8111['getAttribute']('class')||'');

});

},'ATTR':function(_0x3f86c9,_0xd9e86f,_0x4935b0){
return function(_0x564f19){
_0x564f19=_0x46cd67['attr'](_0x564f19,_0x3f86c9);
return null==_0x564f19?'!='===_0xd9e86f:!_0xd9e86f||(_0x564f19+='','='===_0xd9e86f?_0x564f19===_0x4935b0:'!='===_0xd9e86f?_0x564f19!==_0x4935b0:'^='===_0xd9e86f?_0x4935b0&&0x0===_0x564f19['indexOf'](_0x4935b0):'*='===_0xd9e86f?_0x4935b0&&-0x1<_0x564f19['indexOf'](_0x4935b0):'$='===_0xd9e86f?_0x4935b0&&_0x564f19['slice'](-_0x4935b0['length'])===_0x4935b0:'~='===_0xd9e86f?-0x1<('\x20'+_0x564f19['replace'](_0x31c62a,'\x20')+'\x20')['indexOf'](_0x4935b0):'|='===_0xd9e86f&&(_0x564f19===_0x4935b0||_0x564f19['slice'](0x0,_0x4935b0['length']+0x1)===_0x4935b0+'-'));

};

},'CHILD':function(_0x43730a,_0xe2aced,_0xc83ae5,_0x2e00fc,_0x1483fd){
var _0x4984a7='nth'!==_0x43730a['slice'](0x0,0x3),_0x138eb5='last'!==_0x43730a['slice'](-0x4),_0x5dfdda='of-type'===_0xe2aced;
return 0x1===_0x2e00fc&&0x0===_0x1483fd?function(_0x51eb0a){
return!!_0x51eb0a['parentNode'];

}:function(_0x3b68de,_0x5556e7,_0x5520ba){
var _0x1dfe5a,_0x4d3143,_0x1df621,_0x35623b,_0x3e686c,_0x4f6099;
_0x5556e7=_0x4984a7!==_0x138eb5?'nextSibling':'previousSibling';
var _0x57b4e1=_0x3b68de['parentNode'],_0x5d37a7=_0x5dfdda&&_0x3b68de['nodeName']['toLowerCase']();
_0x5520ba=!_0x5520ba&&!_0x5dfdda;
var _0x355afd=!0x1;
if(_0x57b4e1){
if(_0x4984a7){
for(;
_0x5556e7;
){
for(_0x35623b=_0x3b68de;
_0x35623b=_0x35623b[_0x5556e7];
)if(_0x5dfdda?_0x35623b['nodeName']['toLowerCase']()===_0x5d37a7:0x1===_0x35623b['nodeType'])return!0x1;
_0x4f6099=_0x5556e7='only'===_0x43730a&&!_0x4f6099&&'nextSibling';

}return!0x0;

}if(_0x4f6099=[_0x138eb5?_0x57b4e1['firstChild']:_0x57b4e1['lastChild']],_0x138eb5&&_0x5520ba){
_0x35623b=_0x57b4e1;
_0x1df621=_0x35623b[_0x2b4758]||(_0x35623b[_0x2b4758]={

});
_0x4d3143=_0x1df621[_0x35623b['uniqueID']]||(_0x1df621[_0x35623b['uniqueID']]={

});
_0x1dfe5a=_0x4d3143[_0x43730a]||[];
_0x355afd=(_0x3e686c=_0x1dfe5a[0x0]===_0xf5c18f&&_0x1dfe5a[0x1])&&_0x1dfe5a[0x2];
for(_0x35623b=_0x3e686c&&_0x57b4e1['childNodes'][_0x3e686c];
_0x35623b=++_0x3e686c&&_0x35623b&&_0x35623b[_0x5556e7]||(_0x355afd=_0x3e686c=0x0)||_0x4f6099['pop']();
)if(0x1===_0x35623b['nodeType']&&++_0x355afd&&_0x35623b===_0x3b68de){
_0x4d3143[_0x43730a]=[_0xf5c18f,_0x3e686c,_0x355afd];
break;

}
}else if(_0x5520ba&&(_0x35623b=_0x3b68de,_0x1df621=_0x35623b[_0x2b4758]||(_0x35623b[_0x2b4758]={

}),_0x4d3143=_0x1df621[_0x35623b['uniqueID']]||(_0x1df621[_0x35623b['uniqueID']]={

}),_0x1dfe5a=_0x4d3143[_0x43730a]||[],_0x3e686c=_0x1dfe5a[0x0]===_0xf5c18f&&_0x1dfe5a[0x1],_0x355afd=_0x3e686c),!0x1===_0x355afd)for(;
(_0x35623b=++_0x3e686c&&_0x35623b&&_0x35623b[_0x5556e7]||(_0x355afd=_0x3e686c=0x0)||_0x4f6099['pop']())&&(!(_0x5dfdda?_0x35623b['nodeName']['toLowerCase']()===_0x5d37a7:0x1===_0x35623b['nodeType'])||!++_0x355afd||!(_0x5520ba&&(_0x1df621=_0x35623b[_0x2b4758]||(_0x35623b[_0x2b4758]={

}),_0x4d3143=_0x1df621[_0x35623b['uniqueID']]||(_0x1df621[_0x35623b['uniqueID']]={

}),_0x4d3143[_0x43730a]=[_0xf5c18f,_0x355afd]),_0x35623b===_0x3b68de));
);
return _0x355afd-=_0x1483fd,_0x355afd===_0x2e00fc||0x0===_0x355afd%_0x2e00fc&&0x0<=_0x355afd/_0x2e00fc;

}
};

},'PSEUDO':function(_0x28f179,_0x3e576a){
var _0x47b054,_0x2ef31a=_0x5bc194['pseudos'][_0x28f179]||_0x5bc194['setFilters'][_0x28f179['toLowerCase']()]||_0x46cd67['error']('unsupported\x20pseudo:\x20'+_0x28f179);
return _0x2ef31a[_0x2b4758]?_0x2ef31a(_0x3e576a):0x1<_0x2ef31a['length']?(_0x47b054=[_0x28f179,_0x28f179,'',_0x3e576a],_0x5bc194['setFilters']['hasOwnProperty'](_0x28f179['toLowerCase']())?_0x4d280d(function(_0x3a0507,_0x2986af){
for(var _0x59c632,_0x33f2e7=_0x2ef31a(_0x3a0507,_0x3e576a),_0x40cd1=_0x33f2e7['length'];
_0x40cd1--;
)_0x59c632=_0x48d253(_0x3a0507,_0x33f2e7[_0x40cd1]),_0x3a0507[_0x59c632]=!(_0x2986af[_0x59c632]=_0x33f2e7[_0x40cd1]);

}):function(_0x57fa61){
return _0x2ef31a(_0x57fa61,0x0,_0x47b054);

}):_0x2ef31a;

}
},'pseudos':{
'not':_0x4d280d(function(_0x4f3d56){
var _0x164a50=[],_0x46148e=[],_0x5cbc8f=_0x12c008(_0x4f3d56['replace'](_0x2d3364,'$1'));
return _0x5cbc8f[_0x2b4758]?_0x4d280d(function(_0x28c276,_0x359d58,_0x26b33d,_0x4faab8){
var _0xf0bcc3;
_0x26b33d=_0x5cbc8f(_0x28c276,null,_0x4faab8,[]);
for(_0x4faab8=_0x28c276['length'];
_0x4faab8--;
)(_0xf0bcc3=_0x26b33d[_0x4faab8])&&(_0x28c276[_0x4faab8]=!(_0x359d58[_0x4faab8]=_0xf0bcc3));

}):function(_0x99144d,_0x3554db,_0x55902b){
return _0x164a50[0x0]=_0x99144d,_0x5cbc8f(_0x164a50,null,_0x55902b,_0x46148e),_0x164a50[0x0]=null,!_0x46148e['pop']();

};

}),'has':_0x4d280d(function(_0x68bcb1){
return function(_0x23e8bb){
return 0x0<_0x46cd67(_0x68bcb1,_0x23e8bb)['length'];

};

}),'contains':_0x4d280d(function(_0x213749){
return _0x213749=_0x213749['replace'](_0x5bc9a4,_0x117101),function(_0x34aecc){
return-0x1<(_0x34aecc['textContent']||_0x34aecc['innerText']||_0x2438e6(_0x34aecc))['indexOf'](_0x213749);

};

}),'lang':_0x4d280d(function(_0x1b8826){
return _0x427bbe['test'](_0x1b8826||'')||_0x46cd67['error']('unsupported\x20lang:\x20'+_0x1b8826),_0x1b8826=_0x1b8826['replace'](_0x5bc9a4,_0x117101)['toLowerCase'](),function(_0x5d0f40){
var _0x15c136;
do if(_0x15c136=_0x4637a1?_0x5d0f40['lang']:_0x5d0f40['getAttribute']('xml:lang')||_0x5d0f40['getAttribute']('lang'))return _0x15c136=_0x15c136['toLowerCase'](),_0x15c136===_0x1b8826||0x0===_0x15c136['indexOf'](_0x1b8826+'-');
while((_0x5d0f40=_0x5d0f40['parentNode'])&&0x1===_0x5d0f40['nodeType']);
return!0x1;

};

}),'target':function(_0x3a9939){
var _0x59dad9=_0x444ed0['location']&&_0x444ed0['location']['hash'];
return _0x59dad9&&_0x59dad9['slice'](0x1)===_0x3a9939['id'];

},'root':function(_0x8eabf1){
return _0x8eabf1===_0x48856d;

},'focus':function(_0x3b61a7){
return _0x3b61a7===_0x28815f['activeElement']&&(!_0x28815f['hasFocus']||_0x28815f['hasFocus']())&&!(!_0x3b61a7['type']&&!_0x3b61a7['href']&&!~_0x3b61a7['tabIndex']);

},'enabled':_0x42a277(!0x1),'disabled':_0x42a277(!0x0),'checked':function(_0x2bc7f1){
var _0x2dbd07=_0x2bc7f1['nodeName']['toLowerCase']();
return'input'===_0x2dbd07&&!!_0x2bc7f1['checked']||'option'===_0x2dbd07&&!!_0x2bc7f1['selected'];

},'selected':function(_0x4c76fd){
return _0x4c76fd['parentNode']&&_0x4c76fd['parentNode']['selectedIndex'],!0x0===_0x4c76fd['selected'];

},'empty':function(_0x5692c7){
for(_0x5692c7=_0x5692c7['firstChild'];
_0x5692c7;
_0x5692c7=_0x5692c7['nextSibling'])if(0x6>_0x5692c7['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x2d9ba4){
return!_0x5bc194['pseudos']['empty'](_0x2d9ba4);

},'header':function(_0x816030){
return _0xf11254['test'](_0x816030['nodeName']);

},'input':function(_0x5da8a8){
return _0x5011e6['test'](_0x5da8a8['nodeName']);

},'button':function(_0x4f98cf){
var _0x3a6f6c=_0x4f98cf['nodeName']['toLowerCase']();
return'input'===_0x3a6f6c&&'button'===_0x4f98cf['type']||'button'===_0x3a6f6c;

},'text':function(_0x34576f){
var _0x37cf5c;
return'input'===_0x34576f['nodeName']['toLowerCase']()&&'text'===_0x34576f['type']&&(null==(_0x37cf5c=_0x34576f['getAttribute']('type'))||'text'===_0x37cf5c['toLowerCase']());

},'first':_0x2f62d0(function(){
return[0x0];

}),'last':_0x2f62d0(function(_0x4dce69,_0x12becc){
return[_0x12becc-0x1];

}),'eq':_0x2f62d0(function(_0x3da6a3,_0x6aa13f,_0x1ea848){
return[0x0>_0x1ea848?_0x1ea848+_0x6aa13f:_0x1ea848];

}),'even':_0x2f62d0(function(_0x4e06b4,_0x5bfb3f){
for(var _0x546ce6=0x0;
_0x546ce6<_0x5bfb3f;
_0x546ce6+=0x2)_0x4e06b4['push'](_0x546ce6);
return _0x4e06b4;

}),'odd':_0x2f62d0(function(_0x411af8,_0x5e7797){
for(var _0x29a2a3=0x1;
_0x29a2a3<_0x5e7797;
_0x29a2a3+=0x2)_0x411af8['push'](_0x29a2a3);
return _0x411af8;

}),'lt':_0x2f62d0(function(_0x3e40cd,_0x116988,_0x250119){
for(_0x116988=0x0>_0x250119?_0x250119+_0x116988:_0x250119;
0x0<=--_0x116988;
)_0x3e40cd['push'](_0x116988);
return _0x3e40cd;

}),'gt':_0x2f62d0(function(_0x143c94,_0x1c3fe4,_0x4052ea){
for(_0x4052ea=0x0>_0x4052ea?_0x4052ea+_0x1c3fe4:_0x4052ea;
++_0x4052ea<_0x1c3fe4;
)_0x143c94['push'](_0x4052ea);
return _0x143c94;

})
}
};
_0x5bc194['pseudos']['nth']=_0x5bc194['pseudos']['eq'];
for(_0x39848e in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x5bc194['pseudos'][_0x39848e]=_0x5d2dc2(_0x39848e);
for(_0x39848e in{
'submit':!0x0,'reset':!0x0
})_0x5bc194['pseudos'][_0x39848e]=_0x2226d2(_0x39848e);
_0x1d29fd['prototype']=_0x5bc194['filters']=_0x5bc194['pseudos'];
_0x5bc194['setFilters']=new _0x1d29fd();
_0x204edc=_0x46cd67['tokenize']=function(_0x205054,_0x3edb3a){
var _0x366212,_0x6fc3a8,_0x10c455,_0x6a134d,_0x337816,_0x3da8db,_0x1fc456;
if(_0x337816=_0x4d19b8[_0x205054+'\x20'])return _0x3edb3a?0x0:_0x337816['slice'](0x0);
_0x337816=_0x205054;
_0x3da8db=[];
for(_0x1fc456=_0x5bc194['preFilter'];
_0x337816;
){
_0x366212&&!(_0x6fc3a8=_0x25eb93['exec'](_0x337816))||(_0x6fc3a8&&(_0x337816=_0x337816['slice'](_0x6fc3a8[0x0]['length'])||_0x337816),_0x3da8db['push'](_0x10c455=[]));
_0x366212=!0x1;
(_0x6fc3a8=_0x43c5e3['exec'](_0x337816))&&(_0x366212=_0x6fc3a8['shift'](),_0x10c455['push']({
'value':_0x366212,'type':_0x6fc3a8[0x0]['replace'](_0x2d3364,'\x20')
}),_0x337816=_0x337816['slice'](_0x366212['length']));
for(_0x6a134d in _0x5bc194['filter'])!(_0x6fc3a8=_0x5243b5[_0x6a134d]['exec'](_0x337816))||_0x1fc456[_0x6a134d]&&!(_0x6fc3a8=_0x1fc456[_0x6a134d](_0x6fc3a8))||(_0x366212=_0x6fc3a8['shift'](),_0x10c455['push']({
'value':_0x366212,'type':_0x6a134d,'matches':_0x6fc3a8
}),_0x337816=_0x337816['slice'](_0x366212['length']));
if(!_0x366212)break;

}return _0x3edb3a?_0x337816['length']:_0x337816?_0x46cd67['error'](_0x205054):_0x4d19b8(_0x205054,_0x3da8db)['slice'](0x0);

};
_0x5a7c72=(_0x12c008=_0x46cd67['compile']=function(_0x28115f,_0x35ff0b){
var _0x414701,_0x2082a7=[],_0x5312fb=[],_0x4a40c0=_0x120625[_0x28115f+'\x20'];
if(!_0x4a40c0){
_0x35ff0b||(_0x35ff0b=_0x204edc(_0x28115f));
for(_0x414701=_0x35ff0b['length'];
_0x414701--;
)_0x4a40c0=_0x185aed(_0x35ff0b[_0x414701]),_0x4a40c0[_0x2b4758]?_0x2082a7['push'](_0x4a40c0):_0x5312fb['push'](_0x4a40c0);
_0x414701=_0x120625;
var _0x2ffbad=0x0<_0x2082a7['length'],_0x3cb484=0x0<_0x5312fb['length'],_0x4a40c0=function(_0x309f1e,_0x320920,_0x507d3a,_0x5de57b,_0x3e8cba){
var _0x8f5ade,_0x3f03df,_0x593e75,_0x21491a=0x0,_0x8da6ae='0',_0x1e6625=_0x309f1e&&[],_0x3364d8=[],_0x3682d0=_0x4358ab,_0x2b24ba=_0x309f1e||_0x3cb484&&_0x5bc194['find']['TAG']('*',_0x3e8cba),_0x1ba16e=_0xf5c18f+=null==_0x3682d0?0x1:Math['random']()||0.1,_0x4881c9=_0x2b24ba['length'];
for(_0x3e8cba&&(_0x4358ab=_0x320920===_0x28815f||_0x320920||_0x3e8cba);
_0x8da6ae!==_0x4881c9&&null!=(_0x8f5ade=_0x2b24ba[_0x8da6ae]);
_0x8da6ae++){
if(_0x3cb484&&_0x8f5ade){
_0x3f03df=0x0;
for(_0x320920||_0x8f5ade['ownerDocument']===_0x28815f||(_0x47b98a(_0x8f5ade),_0x507d3a=!_0x4637a1);
_0x593e75=_0x5312fb[_0x3f03df++];
)if(_0x593e75(_0x8f5ade,_0x320920||_0x28815f,_0x507d3a)){
_0x5de57b['push'](_0x8f5ade);
break;

}_0x3e8cba&&(_0xf5c18f=_0x1ba16e);

}_0x2ffbad&&((_0x8f5ade=!_0x593e75&&_0x8f5ade)&&_0x21491a--,_0x309f1e&&_0x1e6625['push'](_0x8f5ade));

}if(_0x21491a+=_0x8da6ae,_0x2ffbad&&_0x8da6ae!==_0x21491a){
for(_0x3f03df=0x0;
_0x593e75=_0x2082a7[_0x3f03df++];
)_0x593e75(_0x1e6625,_0x3364d8,_0x320920,_0x507d3a);
if(_0x309f1e){
if(0x0<_0x21491a)for(;
_0x8da6ae--;
)_0x1e6625[_0x8da6ae]||_0x3364d8[_0x8da6ae]||(_0x3364d8[_0x8da6ae]=_0x49d3d0['call'](_0x5de57b));
_0x3364d8=_0x560b41(_0x3364d8);

}_0x17a4f2['apply'](_0x5de57b,_0x3364d8);
_0x3e8cba&&!_0x309f1e&&0x0<_0x3364d8['length']&&0x1<_0x21491a+_0x2082a7['length']&&_0x46cd67['uniqueSort'](_0x5de57b);

}return _0x3e8cba&&(_0xf5c18f=_0x1ba16e,_0x4358ab=_0x3682d0),_0x1e6625;

},_0x4a40c0=_0x2ffbad?_0x4d280d(_0x4a40c0):_0x4a40c0,_0x4a40c0=_0x414701(_0x28115f,_0x4a40c0);
_0x4a40c0['selector']=_0x28115f;

}return _0x4a40c0;

},_0x3d3e3f=_0x46cd67['select']=function(_0x9eefec,_0x5a4305,_0x32ced9,_0x24a519){
var _0x3436c2,_0x27f88b,_0xf665f1,_0x21155c,_0x430a05,_0x4b5434='function'==typeof _0x9eefec&&_0x9eefec,_0x3ab66b=!_0x24a519&&_0x204edc(_0x9eefec=_0x4b5434['selector']||_0x9eefec);
if(_0x32ced9=_0x32ced9||[],0x1===_0x3ab66b['length']){
if(_0x27f88b=_0x3ab66b[0x0]=_0x3ab66b[0x0]['slice'](0x0),0x2<_0x27f88b['length']&&'ID'===(_0xf665f1=_0x27f88b[0x0])['type']&&0x9===_0x5a4305['nodeType']&&_0x4637a1&&_0x5bc194['relative'][_0x27f88b[0x1]['type']]){
if(_0x5a4305=(_0x5bc194['find']['ID'](_0xf665f1['matches'][0x0]['replace'](_0x5bc9a4,_0x117101),_0x5a4305)||[])[0x0],!_0x5a4305)return _0x32ced9;
_0x4b5434&&(_0x5a4305=_0x5a4305['parentNode']);
_0x9eefec=_0x9eefec['slice'](_0x27f88b['shift']()['value']['length']);

}for(_0x3436c2=_0x5243b5['needsContext']['test'](_0x9eefec)?0x0:_0x27f88b['length'];
_0x3436c2--&&!(_0xf665f1=_0x27f88b[_0x3436c2],_0x5bc194['relative'][_0x21155c=_0xf665f1['type']]);
)if((_0x430a05=_0x5bc194['find'][_0x21155c])&&(_0x24a519=_0x430a05(_0xf665f1['matches'][0x0]['replace'](_0x5bc9a4,_0x117101),_0x6507cf['test'](_0x27f88b[0x0]['type'])&&_0x1f7ff1(_0x5a4305['parentNode'])||_0x5a4305))){
if(_0x27f88b['splice'](_0x3436c2,0x1),_0x9eefec=_0x24a519['length']&&_0x24229f(_0x27f88b),!_0x9eefec)return _0x17a4f2['apply'](_0x32ced9,_0x24a519),_0x32ced9;
break;

}
}return(_0x4b5434||_0x12c008(_0x9eefec,_0x3ab66b))(_0x24a519,_0x5a4305,!_0x4637a1,_0x32ced9,!_0x5a4305||_0x6507cf['test'](_0x9eefec)&&_0x1f7ff1(_0x5a4305['parentNode'])||_0x5a4305),_0x32ced9;

},_0x39e99f['sortStable']=_0x2b4758['split']('')['sort'](_0x23e9fb)['join']('')===_0x2b4758,_0x39e99f['detectDuplicates']=!!_0x3f9e8e,_0x47b98a(),_0x39e99f['sortDetached']=_0x396c30(function(_0x59a4ce){
return 0x1&_0x59a4ce['compareDocumentPosition'](_0x28815f['createElement']('fieldset'));

}),_0x396c30(function(_0x2bcd18){
return _0x2bcd18['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x2bcd18['firstChild']['getAttribute']('href');

})||_0x42597c('type|href|height|width',function(_0x43526d,_0x396763,_0x1ab661){
if(!_0x1ab661)return _0x43526d['getAttribute'](_0x396763,'type'===_0x396763['toLowerCase']()?0x1:0x2);

}),_0x39e99f['attributes']&&_0x396c30(function(_0x44366e){
return _0x44366e['innerHTML']='<input/>',_0x44366e['firstChild']['setAttribute']('value',''),''===_0x44366e['firstChild']['getAttribute']('value');

})||_0x42597c('value',function(_0x1e33ed,_0xd32559,_0x1fa312){
if(!_0x1fa312&&'input'===_0x1e33ed['nodeName']['toLowerCase']())return _0x1e33ed['defaultValue'];

}),_0x396c30(function(_0x443d29){
return null==_0x443d29['getAttribute']('disabled');

})||_0x42597c('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x277de3,_0x2b7db3,_0x9722db){
var _0x9e99ba;
if(!_0x9722db)return!0x0===_0x277de3[_0x2b7db3]?_0x2b7db3['toLowerCase']():(_0x9e99ba=_0x277de3['getAttributeNode'](_0x2b7db3))&&_0x9e99ba['specified']?_0x9e99ba['value']:null;

}),_0x46cd67);
_0xddd483['find']=_0x5a7c72;
_0xddd483['expr']=_0x5a7c72['selectors'];
_0xddd483['expr'][':']=_0xddd483['expr']['pseudos'];
_0xddd483['uniqueSort']=_0xddd483['unique']=_0x5a7c72['uniqueSort'];
_0xddd483['text']=_0x5a7c72['getText'];
_0xddd483['isXMLDoc']=_0x5a7c72['isXML'];
_0xddd483['contains']=_0x5a7c72['contains'];
_0xddd483['escapeSelector']=_0x5a7c72['escape'];
var _0x4086a2=function(_0x5be25d,_0x40ea5e,_0x3aa9c3){
for(var _0x30453c=[],_0x3d39a1=void 0x0!==_0x3aa9c3;
(_0x5be25d=_0x5be25d[_0x40ea5e])&&0x9!==_0x5be25d['nodeType'];
)if(0x1===_0x5be25d['nodeType']){
if(_0x3d39a1&&_0xddd483(_0x5be25d)['is'](_0x3aa9c3))break;
_0x30453c['push'](_0x5be25d);

}return _0x30453c;

},_0x4c598a=function(_0x2369ae,_0x39cf4d){
for(var _0x1cee5e=[];
_0x2369ae;
_0x2369ae=_0x2369ae['nextSibling'])0x1===_0x2369ae['nodeType']&&_0x2369ae!==_0x39cf4d&&_0x1cee5e['push'](_0x2369ae);
return _0x1cee5e;

},_0x3dec9a=_0xddd483['expr']['match']['needsContext'],_0x3a65cf=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x216763=/^.[^:#\[\.,]*$/;
_0xddd483['filter']=function(_0x22e91b,_0x12571f,_0x4932aa){
var _0xf6b336=_0x12571f[0x0];
return _0x4932aa&&(_0x22e91b=':not('+_0x22e91b+')'),0x1===_0x12571f['length']&&0x1===_0xf6b336['nodeType']?_0xddd483['find']['matchesSelector'](_0xf6b336,_0x22e91b)?[_0xf6b336]:[]:_0xddd483['find']['matches'](_0x22e91b,_0xddd483['grep'](_0x12571f,function(_0x507666){
return 0x1===_0x507666['nodeType'];

}));

};
_0xddd483['fn']['extend']({
'find':function(_0x571b38){
var _0x3d293e,_0x2c0ad1,_0x53d592=this['length'],_0x10da8d=this;
if('string'!=typeof _0x571b38)return this['pushStack'](_0xddd483(_0x571b38)['filter'](function(){
for(_0x3d293e=0x0;
_0x3d293e<_0x53d592;
_0x3d293e++)if(_0xddd483['contains'](_0x10da8d[_0x3d293e],this))return!0x0;

}));
_0x2c0ad1=this['pushStack']([]);
for(_0x3d293e=0x0;
_0x3d293e<_0x53d592;
_0x3d293e++)_0xddd483['find'](_0x571b38,_0x10da8d[_0x3d293e],_0x2c0ad1);
return 0x1<_0x53d592?_0xddd483['uniqueSort'](_0x2c0ad1):_0x2c0ad1;

},'filter':function(_0x67195){
return this['pushStack'](_0x159ad6(this,_0x67195||[],!0x1));

},'not':function(_0x454af3){
return this['pushStack'](_0x159ad6(this,_0x454af3||[],!0x0));

},'is':function(_0x106c18){
return!!_0x159ad6(this,'string'==typeof _0x106c18&&_0x3dec9a['test'](_0x106c18)?_0xddd483(_0x106c18):_0x106c18||[],!0x1)['length'];

}
});
var _0x716c08,_0xa475ef=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0xddd483['fn']['init']=function(_0x28f620,_0x32d5bd,_0x2cd901){
var _0x49d0d2,_0x377a61;
if(!_0x28f620)return this;
if(_0x2cd901=_0x2cd901||_0x716c08,'string'==typeof _0x28f620){
if(_0x49d0d2='<'===_0x28f620[0x0]&&'>'===_0x28f620[_0x28f620['length']-0x1]&&0x3<=_0x28f620['length']?[null,_0x28f620,null]:_0xa475ef['exec'](_0x28f620),!_0x49d0d2||!_0x49d0d2[0x1]&&_0x32d5bd)return!_0x32d5bd||_0x32d5bd['jquery']?(_0x32d5bd||_0x2cd901)['find'](_0x28f620):this['constructor'](_0x32d5bd)['find'](_0x28f620);
if(_0x49d0d2[0x1]){
if(_0x32d5bd=_0x32d5bd instanceof _0xddd483?_0x32d5bd[0x0]:_0x32d5bd,_0xddd483['merge'](this,_0xddd483['parseHTML'](_0x49d0d2[0x1],_0x32d5bd&&_0x32d5bd['nodeType']?_0x32d5bd['ownerDocument']||_0x32d5bd:_0x3f1ff6,!0x0)),_0x3a65cf['test'](_0x49d0d2[0x1])&&_0xddd483['isPlainObject'](_0x32d5bd))for(_0x49d0d2 in _0x32d5bd)_0xddd483['isFunction'](this[_0x49d0d2])?this[_0x49d0d2](_0x32d5bd[_0x49d0d2]):this['attr'](_0x49d0d2,_0x32d5bd[_0x49d0d2]);
return this;

}return _0x377a61=_0x3f1ff6['getElementById'](_0x49d0d2[0x2]),_0x377a61&&(this[0x0]=_0x377a61,this['length']=0x1),this;

}return _0x28f620['nodeType']?(this[0x0]=_0x28f620,this['length']=0x1,this):_0xddd483['isFunction'](_0x28f620)?void 0x0!==_0x2cd901['ready']?_0x2cd901['ready'](_0x28f620):_0x28f620(_0xddd483):_0xddd483['makeArray'](_0x28f620,this);

})['prototype']=_0xddd483['fn'];
_0x716c08=_0xddd483(_0x3f1ff6);
var _0x520ae8=/^(?:parents|prev(?:Until|All))/,_0x293d90={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0xddd483['fn']['extend']({
'has':function(_0x1181c3){
var _0x4c2d4f=_0xddd483(_0x1181c3,this),_0x24763f=_0x4c2d4f['length'];
return this['filter'](function(){
for(var _0x579cfa=0x0;
_0x579cfa<_0x24763f;
_0x579cfa++)if(_0xddd483['contains'](this,_0x4c2d4f[_0x579cfa]))return!0x0;

});

},'closest':function(_0x2d7670,_0x5afbae){
var _0x2cba9c,_0x2531eb=0x0,_0xc51324=this['length'],_0x2982d8=[],_0xf20ec7='string'!=typeof _0x2d7670&&_0xddd483(_0x2d7670);
if(!_0x3dec9a['test'](_0x2d7670))for(;
_0x2531eb<_0xc51324;
_0x2531eb++)for(_0x2cba9c=this[_0x2531eb];
_0x2cba9c&&_0x2cba9c!==_0x5afbae;
_0x2cba9c=_0x2cba9c['parentNode'])if(0xb>_0x2cba9c['nodeType']&&(_0xf20ec7?-0x1<_0xf20ec7['index'](_0x2cba9c):0x1===_0x2cba9c['nodeType']&&_0xddd483['find']['matchesSelector'](_0x2cba9c,_0x2d7670))){
_0x2982d8['push'](_0x2cba9c);
break;

}return this['pushStack'](0x1<_0x2982d8['length']?_0xddd483['uniqueSort'](_0x2982d8):_0x2982d8);

},'index':function(_0x33b570){
return _0x33b570?'string'==typeof _0x33b570?_0xf5a221['call'](_0xddd483(_0x33b570),this[0x0]):_0xf5a221['call'](this,_0x33b570['jquery']?_0x33b570[0x0]:_0x33b570):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x1cf9cc,_0x201e46){
return this['pushStack'](_0xddd483['uniqueSort'](_0xddd483['merge'](this['get'](),_0xddd483(_0x1cf9cc,_0x201e46))));

},'addBack':function(_0x2eb4ac){
return this['add'](null==_0x2eb4ac?this['prevObject']:this['prevObject']['filter'](_0x2eb4ac));

}
});
_0xddd483['each']({
'parent':function(_0x27424d){
return(_0x27424d=_0x27424d['parentNode'])&&0xb!==_0x27424d['nodeType']?_0x27424d:null;

},'parents':function(_0x48be61){
return _0x4086a2(_0x48be61,'parentNode');

},'parentsUntil':function(_0x1e8789,_0x2b2d93,_0x1f4690){
return _0x4086a2(_0x1e8789,'parentNode',_0x1f4690);

},'next':function(_0x5a7727){
return _0x5446cc(_0x5a7727,'nextSibling');

},'prev':function(_0x1a30d6){
return _0x5446cc(_0x1a30d6,'previousSibling');

},'nextAll':function(_0x86d3f7){
return _0x4086a2(_0x86d3f7,'nextSibling');

},'prevAll':function(_0x34eff7){
return _0x4086a2(_0x34eff7,'previousSibling');

},'nextUntil':function(_0x5b8f33,_0x1f7577,_0x54690d){
return _0x4086a2(_0x5b8f33,'nextSibling',_0x54690d);

},'prevUntil':function(_0x24044e,_0x78473a,_0x1f1c44){
return _0x4086a2(_0x24044e,'previousSibling',_0x1f1c44);

},'siblings':function(_0x3b0885){
return _0x4c598a((_0x3b0885['parentNode']||{

})['firstChild'],_0x3b0885);

},'children':function(_0xa83f16){
return _0x4c598a(_0xa83f16['firstChild']);

},'contents':function(_0x185272){
return _0x423bc9(_0x185272,'iframe')?_0x185272['contentDocument']:(_0x423bc9(_0x185272,'template')&&(_0x185272=_0x185272['content']||_0x185272),_0xddd483['merge']([],_0x185272['childNodes']));

}
},function(_0x1436bf,_0x92e027){
_0xddd483['fn'][_0x1436bf]=function(_0x185e2b,_0x482fec){
var _0x471c61=_0xddd483['map'](this,_0x92e027,_0x185e2b);
return'Until'!==_0x1436bf['slice'](-0x5)&&(_0x482fec=_0x185e2b),_0x482fec&&'string'==typeof _0x482fec&&(_0x471c61=_0xddd483['filter'](_0x482fec,_0x471c61)),0x1<this['length']&&(_0x293d90[_0x1436bf]||_0xddd483['uniqueSort'](_0x471c61),_0x520ae8['test'](_0x1436bf)&&_0x471c61['reverse']()),this['pushStack'](_0x471c61);

};

});
var _0x54d429=/[^\x20\t\r\n\f]+/g;
_0xddd483['Callbacks']=function(_0x3c2357){
var _0x584c96;
if('string'==typeof _0x3c2357){
var _0x25588f={

};
_0x584c96=(_0xddd483['each'](_0x3c2357['match'](_0x54d429)||[],function(_0x55f788,_0x438e6f){
_0x25588f[_0x438e6f]=!0x0;

}),_0x25588f);

}else _0x584c96=_0xddd483['extend']({

},_0x3c2357);
_0x3c2357=_0x584c96;
var _0x2b38a7,_0x2d14db,_0x3b5871,_0x3761b8,_0x17274d=[],_0x2d875d=[],_0x567be0=-0x1,_0x57276b=function(){
_0x3761b8=_0x3761b8||_0x3c2357['once'];
for(_0x3b5871=_0x2b38a7=!0x0;
_0x2d875d['length'];
_0x567be0=-0x1)for(_0x2d14db=_0x2d875d['shift']();
++_0x567be0<_0x17274d['length'];
)!0x1===_0x17274d[_0x567be0]['apply'](_0x2d14db[0x0],_0x2d14db[0x1])&&_0x3c2357['stopOnFalse']&&(_0x567be0=_0x17274d['length'],_0x2d14db=!0x1);
_0x3c2357['memory']||(_0x2d14db=!0x1);
_0x2b38a7=!0x1;
_0x3761b8&&(_0x17274d=_0x2d14db?[]:'');

},_0x4493a6={
'add':function(){
return _0x17274d&&(_0x2d14db&&!_0x2b38a7&&(_0x567be0=_0x17274d['length']-0x1,_0x2d875d['push'](_0x2d14db)),function _0x51b67f(_0x223fdc){
_0xddd483['each'](_0x223fdc,function(_0x2f4a60,_0x5a90e6){
_0xddd483['isFunction'](_0x5a90e6)?_0x3c2357['unique']&&_0x4493a6['has'](_0x5a90e6)||_0x17274d['push'](_0x5a90e6):_0x5a90e6&&_0x5a90e6['length']&&'string'!==_0xddd483['type'](_0x5a90e6)&&_0x51b67f(_0x5a90e6);

});

}(arguments),_0x2d14db&&!_0x2b38a7&&_0x57276b()),this;

},'remove':function(){
return _0xddd483['each'](arguments,function(_0x171065,_0x379281){
for(var _0x27cd1c;
-0x1<(_0x27cd1c=_0xddd483['inArray'](_0x379281,_0x17274d,_0x27cd1c));
)_0x17274d['splice'](_0x27cd1c,0x1),_0x27cd1c<=_0x567be0&&_0x567be0--;

}),this;

},'has':function(_0x347435){
return _0x347435?-0x1<_0xddd483['inArray'](_0x347435,_0x17274d):0x0<_0x17274d['length'];

},'empty':function(){
return _0x17274d&&(_0x17274d=[]),this;

},'disable':function(){
return _0x3761b8=_0x2d875d=[],_0x17274d=_0x2d14db='',this;

},'disabled':function(){
return!_0x17274d;

},'lock':function(){
return _0x3761b8=_0x2d875d=[],_0x2d14db||_0x2b38a7||(_0x17274d=_0x2d14db=''),this;

},'locked':function(){
return!!_0x3761b8;

},'fireWith':function(_0x5025bf,_0x1d020b){
return _0x3761b8||(_0x1d020b=_0x1d020b||[],_0x1d020b=[_0x5025bf,_0x1d020b['slice']?_0x1d020b['slice']():_0x1d020b],_0x2d875d['push'](_0x1d020b),_0x2b38a7||_0x57276b()),this;

},'fire':function(){
return _0x4493a6['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x3b5871;

}
};
return _0x4493a6;

};
_0xddd483['extend']({
'Deferred':function(_0x4ba69f){
var _0x5d4a70=[['notify','progress',_0xddd483['Callbacks']('memory'),_0xddd483['Callbacks']('memory'),0x2],['resolve','done',_0xddd483['Callbacks']('once\x20memory'),_0xddd483['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0xddd483['Callbacks']('once\x20memory'),_0xddd483['Callbacks']('once\x20memory'),0x1,'rejected']],_0x3a00bc='pending',_0x2a967={
'state':function(){
return _0x3a00bc;

},'always':function(){
return _0x392281['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x4554e9){
return _0x2a967['then'](null,_0x4554e9);

},'pipe':function(){
var _0x4fe891=arguments;
return _0xddd483['Deferred'](function(_0x3ee6a6){
_0xddd483['each'](_0x5d4a70,function(_0x54e64c,_0x2281ea){
var _0x3c99cd=_0xddd483['isFunction'](_0x4fe891[_0x2281ea[0x4]])&&_0x4fe891[_0x2281ea[0x4]];
_0x392281[_0x2281ea[0x1]](function(){
var _0x3f173a=_0x3c99cd&&_0x3c99cd['apply'](this,arguments);
_0x3f173a&&_0xddd483['isFunction'](_0x3f173a['promise'])?_0x3f173a['promise']()['progress'](_0x3ee6a6['notify'])['done'](_0x3ee6a6['resolve'])['fail'](_0x3ee6a6['reject']):_0x3ee6a6[_0x2281ea[0x0]+'With'](this,_0x3c99cd?[_0x3f173a]:arguments);

});

});
_0x4fe891=null;

})['promise']();

},'then':function(_0x2c78bf,_0x69fc44,_0x38376e){
function _0x5379f(_0x540c47,_0x3ae970,_0x568a81,_0xc45342){
return function(){
var _0x396392=this,_0x343260=arguments,_0x2ed5a7=function(){
var _0x7a0b8b,_0x1516cd;
if(!(_0x540c47<_0x565aa5)){
if(_0x7a0b8b=_0x568a81['apply'](_0x396392,_0x343260),_0x7a0b8b===_0x3ae970['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x1516cd=_0x7a0b8b&&('object'==typeof _0x7a0b8b||'function'==typeof _0x7a0b8b)&&_0x7a0b8b['then'];
_0xddd483['isFunction'](_0x1516cd)?_0xc45342?_0x1516cd['call'](_0x7a0b8b,_0x5379f(_0x565aa5,_0x3ae970,_0x2bcb25,_0xc45342),_0x5379f(_0x565aa5,_0x3ae970,_0x4653f9,_0xc45342)):(_0x565aa5++,_0x1516cd['call'](_0x7a0b8b,_0x5379f(_0x565aa5,_0x3ae970,_0x2bcb25,_0xc45342),_0x5379f(_0x565aa5,_0x3ae970,_0x4653f9,_0xc45342),_0x5379f(_0x565aa5,_0x3ae970,_0x2bcb25,_0x3ae970['notifyWith']))):(_0x568a81!==_0x2bcb25&&(_0x396392=void 0x0,_0x343260=[_0x7a0b8b]),(_0xc45342||_0x3ae970['resolveWith'])(_0x396392,_0x343260));

}
},_0x5a4463=_0xc45342?_0x2ed5a7:function(){
try{
_0x2ed5a7();

}catch(_0x2421be){
_0xddd483['Deferred']['exceptionHook']&&_0xddd483['Deferred']['exceptionHook'](_0x2421be,_0x5a4463['stackTrace']),_0x540c47+0x1>=_0x565aa5&&(_0x568a81!==_0x4653f9&&(_0x396392=void 0x0,_0x343260=[_0x2421be]),_0x3ae970['rejectWith'](_0x396392,_0x343260));

}
};
_0x540c47?_0x5a4463():(_0xddd483['Deferred']['getStackHook']&&(_0x5a4463['stackTrace']=_0xddd483['Deferred']['getStackHook']()),_0x342089['setTimeout'](_0x5a4463));

};

}var _0x565aa5=0x0;
return _0xddd483['Deferred'](function(_0x2d12d4){
_0x5d4a70[0x0][0x3]['add'](_0x5379f(0x0,_0x2d12d4,_0xddd483['isFunction'](_0x38376e)?_0x38376e:_0x2bcb25,_0x2d12d4['notifyWith']));
_0x5d4a70[0x1][0x3]['add'](_0x5379f(0x0,_0x2d12d4,_0xddd483['isFunction'](_0x2c78bf)?_0x2c78bf:_0x2bcb25));
_0x5d4a70[0x2][0x3]['add'](_0x5379f(0x0,_0x2d12d4,_0xddd483['isFunction'](_0x69fc44)?_0x69fc44:_0x4653f9));

})['promise']();

},'promise':function(_0x3f0870){
return null!=_0x3f0870?_0xddd483['extend'](_0x3f0870,_0x2a967):_0x2a967;

}
},_0x392281={

};
return _0xddd483['each'](_0x5d4a70,function(_0x1a2f54,_0x9d3fa3){
var _0x4496a3=_0x9d3fa3[0x2],_0x82c4ea=_0x9d3fa3[0x5];
_0x2a967[_0x9d3fa3[0x1]]=_0x4496a3['add'];
_0x82c4ea&&_0x4496a3['add'](function(){
_0x3a00bc=_0x82c4ea;

},_0x5d4a70[0x3-_0x1a2f54][0x2]['disable'],_0x5d4a70[0x0][0x2]['lock']);
_0x4496a3['add'](_0x9d3fa3[0x3]['fire']);
_0x392281[_0x9d3fa3[0x0]]=function(){
return _0x392281[_0x9d3fa3[0x0]+'With'](this===_0x392281?void 0x0:this,arguments),this;

};
_0x392281[_0x9d3fa3[0x0]+'With']=_0x4496a3['fireWith'];

}),_0x2a967['promise'](_0x392281),_0x4ba69f&&_0x4ba69f['call'](_0x392281,_0x392281),_0x392281;

},'when':function(_0x32820e){
var _0x56e0ce=arguments['length'],_0x132588=_0x56e0ce,_0x3e2282=Array(_0x132588),_0x30dd50=_0x4854ce['call'](arguments),_0x314fb5=_0xddd483['Deferred'](),_0x50be48=function(_0x31994b){
return function(_0x3cef6d){
_0x3e2282[_0x31994b]=this;
_0x30dd50[_0x31994b]=0x1<arguments['length']?_0x4854ce['call'](arguments):_0x3cef6d;
--_0x56e0ce||_0x314fb5['resolveWith'](_0x3e2282,_0x30dd50);

};

};
if(0x1>=_0x56e0ce&&(_0x5ac97c(_0x32820e,_0x314fb5['done'](_0x50be48(_0x132588))['resolve'],_0x314fb5['reject'],!_0x56e0ce),'pending'===_0x314fb5['state']()||_0xddd483['isFunction'](_0x30dd50[_0x132588]&&_0x30dd50[_0x132588]['then'])))return _0x314fb5['then']();
for(;
_0x132588--;
)_0x5ac97c(_0x30dd50[_0x132588],_0x50be48(_0x132588),_0x314fb5['reject']);
return _0x314fb5['promise']();

}
});
var _0x5a50ab=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0xddd483['Deferred']['exceptionHook']=function(_0x5ae830,_0x3b8876){
_0x342089['console']&&_0x342089['console']['warn']&&_0x5ae830&&_0x5a50ab['test'](_0x5ae830['name'])&&_0x342089['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x5ae830['message'],_0x5ae830['stack'],_0x3b8876);

};
_0xddd483['readyException']=function(_0x2928c){
_0x342089['setTimeout'](function(){
throw _0x2928c;

});

};
var _0x1f9136=_0xddd483['Deferred']();
_0xddd483['fn']['ready']=function(_0x12bf9c){
return _0x1f9136['then'](_0x12bf9c)['catch'](function(_0xe58938){
_0xddd483['readyException'](_0xe58938);

}),this;

};
_0xddd483['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x3633ac){
(!0x0===_0x3633ac?--_0xddd483['readyWait']:_0xddd483['isReady'])||(_0xddd483['isReady']=!0x0,!0x0!==_0x3633ac&&0x0<--_0xddd483['readyWait']||_0x1f9136['resolveWith'](_0x3f1ff6,[_0xddd483]));

}
});
_0xddd483['ready']['then']=_0x1f9136['then'];
'complete'===_0x3f1ff6['readyState']||'loading'!==_0x3f1ff6['readyState']&&!_0x3f1ff6['documentElement']['doScroll']?_0x342089['setTimeout'](_0xddd483['ready']):(_0x3f1ff6['addEventListener']('DOMContentLoaded',_0x1dc463),_0x342089['addEventListener']('load',_0x1dc463));
var _0x54940b=function(_0x4afe88,_0x190c13,_0x556b33,_0x5593bf,_0x10a546,_0x5c89eb,_0x597f38){
var _0x28f19d=0x0,_0x49e915=_0x4afe88['length'],_0x1cba42=null==_0x556b33;
if('object'===_0xddd483['type'](_0x556b33))for(_0x28f19d in(_0x10a546=!0x0,_0x556b33))_0x54940b(_0x4afe88,_0x190c13,_0x28f19d,_0x556b33[_0x28f19d],!0x0,_0x5c89eb,_0x597f38);
else if(void 0x0!==_0x5593bf&&(_0x10a546=!0x0,_0xddd483['isFunction'](_0x5593bf)||(_0x597f38=!0x0),_0x1cba42&&(_0x597f38?(_0x190c13['call'](_0x4afe88,_0x5593bf),_0x190c13=null):(_0x1cba42=_0x190c13,_0x190c13=function(_0x673be1,_0x551be9,_0x525146){
return _0x1cba42['call'](_0xddd483(_0x673be1),_0x525146);

})),_0x190c13))for(;
_0x28f19d<_0x49e915;
_0x28f19d++)_0x190c13(_0x4afe88[_0x28f19d],_0x556b33,_0x597f38?_0x5593bf:_0x5593bf['call'](_0x4afe88[_0x28f19d],_0x28f19d,_0x190c13(_0x4afe88[_0x28f19d],_0x556b33)));
return _0x10a546?_0x4afe88:_0x1cba42?_0x190c13['call'](_0x4afe88):_0x49e915?_0x190c13(_0x4afe88[0x0],_0x556b33):_0x5c89eb;

},_0xf7283c=function(_0x6957bf){
return 0x1===_0x6957bf['nodeType']||0x9===_0x6957bf['nodeType']||!+_0x6957bf['nodeType'];

};
_0x32c0e2['uid']=0x1;
_0x32c0e2['prototype']={
'cache':function(_0xa57b3){
var _0x5af408=_0xa57b3[this['expando']];
return _0x5af408||(_0x5af408={

},_0xf7283c(_0xa57b3)&&(_0xa57b3['nodeType']?_0xa57b3[this['expando']]=_0x5af408:Object['defineProperty'](_0xa57b3,this['expando'],{
'value':_0x5af408,'configurable':!0x0
}))),_0x5af408;

},'set':function(_0x1af22c,_0x161eb7,_0x27c225){
var _0xc91e41;
_0x1af22c=this['cache'](_0x1af22c);
if('string'==typeof _0x161eb7)_0x1af22c[_0xddd483['camelCase'](_0x161eb7)]=_0x27c225;
else for(_0xc91e41 in _0x161eb7)_0x1af22c[_0xddd483['camelCase'](_0xc91e41)]=_0x161eb7[_0xc91e41];
return _0x1af22c;

},'get':function(_0x2d29c8,_0x356048){
return void 0x0===_0x356048?this['cache'](_0x2d29c8):_0x2d29c8[this['expando']]&&_0x2d29c8[this['expando']][_0xddd483['camelCase'](_0x356048)];

},'access':function(_0x286673,_0x34ab18,_0x482cf3){
return void 0x0===_0x34ab18||_0x34ab18&&'string'==typeof _0x34ab18&&void 0x0===_0x482cf3?this['get'](_0x286673,_0x34ab18):(this['set'](_0x286673,_0x34ab18,_0x482cf3),void 0x0!==_0x482cf3?_0x482cf3:_0x34ab18);

},'remove':function(_0x11c736,_0x1d9a9f){
var _0x2608b0,_0x479d7d=_0x11c736[this['expando']];
if(void 0x0!==_0x479d7d){
if(void 0x0!==_0x1d9a9f){
Array['isArray'](_0x1d9a9f)?_0x1d9a9f=_0x1d9a9f['map'](_0xddd483['camelCase']):(_0x1d9a9f=_0xddd483['camelCase'](_0x1d9a9f),_0x1d9a9f=_0x1d9a9f in _0x479d7d?[_0x1d9a9f]:_0x1d9a9f['match'](_0x54d429)||[]);
for(_0x2608b0=_0x1d9a9f['length'];
_0x2608b0--;
)delete _0x479d7d[_0x1d9a9f[_0x2608b0]];

}(void 0x0===_0x1d9a9f||_0xddd483['isEmptyObject'](_0x479d7d))&&(_0x11c736['nodeType']?_0x11c736[this['expando']]=void 0x0:delete _0x11c736[this['expando']]);

}
},'hasData':function(_0x1c3f89){
_0x1c3f89=_0x1c3f89[this['expando']];
return void 0x0!==_0x1c3f89&&!_0xddd483['isEmptyObject'](_0x1c3f89);

}
};
var _0x2f6dfa=new _0x32c0e2(),_0x11e98e=new _0x32c0e2(),_0x509391=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x1c5e9a=/[A-Z]/g;
_0xddd483['extend']({
'hasData':function(_0x51af1d){
return _0x11e98e['hasData'](_0x51af1d)||_0x2f6dfa['hasData'](_0x51af1d);

},'data':function(_0x2d4192,_0x3fc064,_0x3ad063){
return _0x11e98e['access'](_0x2d4192,_0x3fc064,_0x3ad063);

},'removeData':function(_0xeeca3d,_0x15fc3d){
_0x11e98e['remove'](_0xeeca3d,_0x15fc3d);

},'_data':function(_0x1acf0b,_0xb4f595,_0x363713){
return _0x2f6dfa['access'](_0x1acf0b,_0xb4f595,_0x363713);

},'_removeData':function(_0x2f26fc,_0x592a25){
_0x2f6dfa['remove'](_0x2f26fc,_0x592a25);

}
});
_0xddd483['fn']['extend']({
'data':function(_0x4fc8b9,_0x506bb9){
var _0x47d83e,_0x187b4a,_0x3a7f7f,_0x4c20b7=this[0x0],_0x262ace=_0x4c20b7&&_0x4c20b7['attributes'];
if(void 0x0===_0x4fc8b9){
if(this['length']&&(_0x3a7f7f=_0x11e98e['get'](_0x4c20b7),0x1===_0x4c20b7['nodeType']&&!_0x2f6dfa['get'](_0x4c20b7,'hasDataAttrs'))){
for(_0x47d83e=_0x262ace['length'];
_0x47d83e--;
)_0x262ace[_0x47d83e]&&(_0x187b4a=_0x262ace[_0x47d83e]['name'],0x0===_0x187b4a['indexOf']('data-')&&(_0x187b4a=_0xddd483['camelCase'](_0x187b4a['slice'](0x5)),_0x159b9e(_0x4c20b7,_0x187b4a,_0x3a7f7f[_0x187b4a])));
_0x2f6dfa['set'](_0x4c20b7,'hasDataAttrs',!0x0);

}return _0x3a7f7f;

}return'object'==typeof _0x4fc8b9?this['each'](function(){
_0x11e98e['set'](this,_0x4fc8b9);

}):_0x54940b(this,function(_0x1966f5){
var _0x581244;
if(_0x4c20b7&&void 0x0===_0x1966f5){
if((_0x581244=_0x11e98e['get'](_0x4c20b7,_0x4fc8b9),void 0x0!==_0x581244)||(_0x581244=_0x159b9e(_0x4c20b7,_0x4fc8b9),void 0x0!==_0x581244))return _0x581244;

}else this['each'](function(){
_0x11e98e['set'](this,_0x4fc8b9,_0x1966f5);

});

},null,_0x506bb9,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x301495){
return this['each'](function(){
_0x11e98e['remove'](this,_0x301495);

});

}
});
_0xddd483['extend']({
'queue':function(_0x58a7ef,_0x3ca039,_0x2dc6af){
var _0x240635;
if(_0x58a7ef)return _0x3ca039=(_0x3ca039||'fx')+'queue',_0x240635=_0x2f6dfa['get'](_0x58a7ef,_0x3ca039),_0x2dc6af&&(!_0x240635||Array['isArray'](_0x2dc6af)?_0x240635=_0x2f6dfa['access'](_0x58a7ef,_0x3ca039,_0xddd483['makeArray'](_0x2dc6af)):_0x240635['push'](_0x2dc6af)),_0x240635||[];

},'dequeue':function(_0x5756e9,_0x57c6d8){
_0x57c6d8=_0x57c6d8||'fx';
var _0x2da71f=_0xddd483['queue'](_0x5756e9,_0x57c6d8),_0x2c31f9=_0x2da71f['length'],_0x42ef80=_0x2da71f['shift'](),_0x4a30a8=_0xddd483['_queueHooks'](_0x5756e9,_0x57c6d8),_0x2cfd9c=function(){
_0xddd483['dequeue'](_0x5756e9,_0x57c6d8);

};
'inprogress'===_0x42ef80&&(_0x42ef80=_0x2da71f['shift'](),_0x2c31f9--);
_0x42ef80&&('fx'===_0x57c6d8&&_0x2da71f['unshift']('inprogress'),delete _0x4a30a8['stop'],_0x42ef80['call'](_0x5756e9,_0x2cfd9c,_0x4a30a8));
!_0x2c31f9&&_0x4a30a8&&_0x4a30a8['empty']['fire']();

},'_queueHooks':function(_0x5ad3b2,_0x3014b9){
var _0x3ad4d7=_0x3014b9+'queueHooks';
return _0x2f6dfa['get'](_0x5ad3b2,_0x3ad4d7)||_0x2f6dfa['access'](_0x5ad3b2,_0x3ad4d7,{
'empty':_0xddd483['Callbacks']('once\x20memory')['add'](function(){
_0x2f6dfa['remove'](_0x5ad3b2,[_0x3014b9+'queue',_0x3ad4d7]);

})
});

}
});
_0xddd483['fn']['extend']({
'queue':function(_0x2f869b,_0x253c6a){
var _0x15910f=0x2;
return'string'!=typeof _0x2f869b&&(_0x253c6a=_0x2f869b,_0x2f869b='fx',_0x15910f--),arguments['length']<_0x15910f?_0xddd483['queue'](this[0x0],_0x2f869b):void 0x0===_0x253c6a?this:this['each'](function(){
var _0x270e87=_0xddd483['queue'](this,_0x2f869b,_0x253c6a);
_0xddd483['_queueHooks'](this,_0x2f869b);
'fx'===_0x2f869b&&'inprogress'!==_0x270e87[0x0]&&_0xddd483['dequeue'](this,_0x2f869b);

});

},'dequeue':function(_0x3523bd){
return this['each'](function(){
_0xddd483['dequeue'](this,_0x3523bd);

});

},'clearQueue':function(_0x2e92f0){
return this['queue'](_0x2e92f0||'fx',[]);

},'promise':function(_0x2e12f5,_0x28c8a7){
var _0x2d4bef,_0x4f3379=0x1,_0xf9e21d=_0xddd483['Deferred'](),_0x5639cd=this,_0x5abec0=this['length'],_0x3a008c=function(){
--_0x4f3379||_0xf9e21d['resolveWith'](_0x5639cd,[_0x5639cd]);

};
'string'!=typeof _0x2e12f5&&(_0x28c8a7=_0x2e12f5,_0x2e12f5=void 0x0);
for(_0x2e12f5=_0x2e12f5||'fx';
_0x5abec0--;
)(_0x2d4bef=_0x2f6dfa['get'](_0x5639cd[_0x5abec0],_0x2e12f5+'queueHooks'))&&_0x2d4bef['empty']&&(_0x4f3379++,_0x2d4bef['empty']['add'](_0x3a008c));
return _0x3a008c(),_0xf9e21d['promise'](_0x28c8a7);

}
});
var _0x5d2799=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x4d0379=RegExp('^(?:([+-])=|)('+_0x5d2799+')([a-z%]*)$','i'),_0x210f8e=['Top','Right','Bottom','Left'],_0x21056f=function(_0x31c325,_0x349c59){
return _0x31c325=_0x349c59||_0x31c325,'none'===_0x31c325['style']['display']||''===_0x31c325['style']['display']&&_0xddd483['contains'](_0x31c325['ownerDocument'],_0x31c325)&&'none'===_0xddd483['css'](_0x31c325,'display');

},_0x20ac02=function(_0x252c1c,_0x18ae5a,_0x3f860e,_0x467ec1){
var _0x30c758,_0x135da8={

};
for(_0x30c758 in _0x18ae5a)_0x135da8[_0x30c758]=_0x252c1c['style'][_0x30c758],_0x252c1c['style'][_0x30c758]=_0x18ae5a[_0x30c758];
_0x3f860e=_0x3f860e['apply'](_0x252c1c,_0x467ec1||[]);
for(_0x30c758 in _0x18ae5a)_0x252c1c['style'][_0x30c758]=_0x135da8[_0x30c758];
return _0x3f860e;

},_0x5ac28b={

};
_0xddd483['fn']['extend']({
'show':function(){
return _0x41175c(this,!0x0);

},'hide':function(){
return _0x41175c(this);

},'toggle':function(_0x330754){
return'boolean'==typeof _0x330754?_0x330754?this['show']():this['hide']():this['each'](function(){
_0x21056f(this)?_0xddd483(this)['show']():_0xddd483(this)['hide']();

});

}
});
var _0x5d53b5=/^(?:checkbox|radio)$/i,_0x344b27=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x5cbb7e=/^$|\/(?:java|ecma)script/i,_0x259fc6={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x259fc6['optgroup']=_0x259fc6['option'];
_0x259fc6['tbody']=_0x259fc6['tfoot']=_0x259fc6['colgroup']=_0x259fc6['caption']=_0x259fc6['thead'];
_0x259fc6['th']=_0x259fc6['td'];
var _0xe3fe68=/<|&#?\w+;
/,_0x4ff139=_0x3f1ff6['createDocumentFragment']()['appendChild'](_0x3f1ff6['createElement']('div')),_0x1cd9e9=_0x3f1ff6['createElement']('input');
_0x1cd9e9['setAttribute']('type','radio');
_0x1cd9e9['setAttribute']('checked','checked');
_0x1cd9e9['setAttribute']('name','t');
_0x4ff139['appendChild'](_0x1cd9e9);
_0x21fa7c['checkClone']=_0x4ff139['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x4ff139['innerHTML']='<textarea>x</textarea>';
_0x21fa7c['noCloneChecked']=!!_0x4ff139['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x342457=_0x3f1ff6['documentElement'],_0x477406=/^key/,_0x582d2c=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x43cc7d=/^([^.]*)(?:\.(.+)|)/;
_0xddd483['event']={
'global':{

},'add':function(_0x2e7309,_0x1cf95b,_0x164a86,_0x1ce41e,_0x286951){
var _0x394189,_0x4dfccd,_0x1939b6,_0x2b1842,_0x1f0052,_0x1aeb0a,_0x499893,_0x2b6b64,_0x2b8910,_0x5ab030;
if(_0x1f0052=_0x2f6dfa['get'](_0x2e7309)){
_0x164a86['handler']&&(_0x394189=_0x164a86,_0x164a86=_0x394189['handler'],_0x286951=_0x394189['selector']);
_0x286951&&_0xddd483['find']['matchesSelector'](_0x342457,_0x286951);
_0x164a86['guid']||(_0x164a86['guid']=_0xddd483['guid']++);
(_0x2b1842=_0x1f0052['events'])||(_0x2b1842=_0x1f0052['events']={

});
(_0x4dfccd=_0x1f0052['handle'])||(_0x4dfccd=_0x1f0052['handle']=function(_0x2c33da){
return'undefined'!=typeof _0xddd483&&_0xddd483['event']['triggered']!==_0x2c33da['type']?_0xddd483['event']['dispatch']['apply'](_0x2e7309,arguments):void 0x0;

});
_0x1cf95b=(_0x1cf95b||'')['match'](_0x54d429)||[''];
for(_0x1f0052=_0x1cf95b['length'];
_0x1f0052--;
)_0x1939b6=_0x43cc7d['exec'](_0x1cf95b[_0x1f0052])||[],_0x2b8910=_0x5ab030=_0x1939b6[0x1],_0x1939b6=(_0x1939b6[0x2]||'')['split']('.')['sort'](),_0x2b8910&&(_0x499893=_0xddd483['event']['special'][_0x2b8910]||{

},_0x2b8910=(_0x286951?_0x499893['delegateType']:_0x499893['bindType'])||_0x2b8910,_0x499893=_0xddd483['event']['special'][_0x2b8910]||{

},_0x1aeb0a=_0xddd483['extend']({
'type':_0x2b8910,'origType':_0x5ab030,'data':_0x1ce41e,'handler':_0x164a86,'guid':_0x164a86['guid'],'selector':_0x286951,'needsContext':_0x286951&&_0xddd483['expr']['match']['needsContext']['test'](_0x286951),'namespace':_0x1939b6['join']('.')
},_0x394189),(_0x2b6b64=_0x2b1842[_0x2b8910])||(_0x2b6b64=_0x2b1842[_0x2b8910]=[],_0x2b6b64['delegateCount']=0x0,_0x499893['setup']&&!0x1!==_0x499893['setup']['call'](_0x2e7309,_0x1ce41e,_0x1939b6,_0x4dfccd)||_0x2e7309['addEventListener']&&_0x2e7309['addEventListener'](_0x2b8910,_0x4dfccd)),_0x499893['add']&&(_0x499893['add']['call'](_0x2e7309,_0x1aeb0a),_0x1aeb0a['handler']['guid']||(_0x1aeb0a['handler']['guid']=_0x164a86['guid'])),_0x286951?_0x2b6b64['splice'](_0x2b6b64['delegateCount']++,0x0,_0x1aeb0a):_0x2b6b64['push'](_0x1aeb0a),_0xddd483['event']['global'][_0x2b8910]=!0x0);

}
},'remove':function(_0x3e1987,_0x3cbbc7,_0x2c4aa8,_0x15818f,_0xebb748){
var _0x3cb92a,_0x2aed20,_0x5e5d95,_0x191667,_0x2fd274,_0x34c5b3,_0xcaf271,_0x596c52,_0x5b953c,_0x23cad0,_0x4bf529,_0x24e067=_0x2f6dfa['hasData'](_0x3e1987)&&_0x2f6dfa['get'](_0x3e1987);
if(_0x24e067&&(_0x191667=_0x24e067['events'])){
_0x3cbbc7=(_0x3cbbc7||'')['match'](_0x54d429)||[''];
for(_0x2fd274=_0x3cbbc7['length'];
_0x2fd274--;
)if(_0x5e5d95=_0x43cc7d['exec'](_0x3cbbc7[_0x2fd274])||[],_0x5b953c=_0x4bf529=_0x5e5d95[0x1],_0x23cad0=(_0x5e5d95[0x2]||'')['split']('.')['sort'](),_0x5b953c){
_0xcaf271=_0xddd483['event']['special'][_0x5b953c]||{

};
_0x5b953c=(_0x15818f?_0xcaf271['delegateType']:_0xcaf271['bindType'])||_0x5b953c;
_0x596c52=_0x191667[_0x5b953c]||[];
_0x5e5d95=_0x5e5d95[0x2]&&RegExp('(^|\x5c.)'+_0x23cad0['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x2aed20=_0x3cb92a=_0x596c52['length'];
_0x3cb92a--;
)_0x34c5b3=_0x596c52[_0x3cb92a],!_0xebb748&&_0x4bf529!==_0x34c5b3['origType']||_0x2c4aa8&&_0x2c4aa8['guid']!==_0x34c5b3['guid']||_0x5e5d95&&!_0x5e5d95['test'](_0x34c5b3['namespace'])||_0x15818f&&_0x15818f!==_0x34c5b3['selector']&&('**'!==_0x15818f||!_0x34c5b3['selector'])||(_0x596c52['splice'](_0x3cb92a,0x1),_0x34c5b3['selector']&&_0x596c52['delegateCount']--,_0xcaf271['remove']&&_0xcaf271['remove']['call'](_0x3e1987,_0x34c5b3));
_0x2aed20&&!_0x596c52['length']&&(_0xcaf271['teardown']&&!0x1!==_0xcaf271['teardown']['call'](_0x3e1987,_0x23cad0,_0x24e067['handle'])||_0xddd483['removeEvent'](_0x3e1987,_0x5b953c,_0x24e067['handle']),delete _0x191667[_0x5b953c]);

}else for(_0x5b953c in _0x191667)_0xddd483['event']['remove'](_0x3e1987,_0x5b953c+_0x3cbbc7[_0x2fd274],_0x2c4aa8,_0x15818f,!0x0);
_0xddd483['isEmptyObject'](_0x191667)&&_0x2f6dfa['remove'](_0x3e1987,'handle\x20events');

}
},'dispatch':function(_0x5c02bb){
var _0xc6020f=_0xddd483['event']['fix'](_0x5c02bb),_0x4f3fa0,_0x1b7268,_0x5d5a8e,_0x3ed9c8,_0x3a3036,_0x14c553,_0x1b5754=Array(arguments['length']);
_0x1b7268=(_0x2f6dfa['get'](this,'events')||{

})[_0xc6020f['type']]||[];
var _0x3373f=_0xddd483['event']['special'][_0xc6020f['type']]||{

};
_0x1b5754[0x0]=_0xc6020f;
for(_0x4f3fa0=0x1;
_0x4f3fa0<arguments['length'];
_0x4f3fa0++)_0x1b5754[_0x4f3fa0]=arguments[_0x4f3fa0];
if(_0xc6020f['delegateTarget']=this,!_0x3373f['preDispatch']||!0x1!==_0x3373f['preDispatch']['call'](this,_0xc6020f)){
_0x14c553=_0xddd483['event']['handlers']['call'](this,_0xc6020f,_0x1b7268);
for(_0x4f3fa0=0x0;
(_0x3ed9c8=_0x14c553[_0x4f3fa0++])&&!_0xc6020f['isPropagationStopped']();
){
_0xc6020f['currentTarget']=_0x3ed9c8['elem'];
for(_0x1b7268=0x0;
(_0x3a3036=_0x3ed9c8['handlers'][_0x1b7268++])&&!_0xc6020f['isImmediatePropagationStopped']();
)_0xc6020f['rnamespace']&&!_0xc6020f['rnamespace']['test'](_0x3a3036['namespace'])||(_0xc6020f['handleObj']=_0x3a3036,_0xc6020f['data']=_0x3a3036['data'],_0x5d5a8e=((_0xddd483['event']['special'][_0x3a3036['origType']]||{

})['handle']||_0x3a3036['handler'])['apply'](_0x3ed9c8['elem'],_0x1b5754),void 0x0!==_0x5d5a8e&&!0x1===(_0xc6020f['result']=_0x5d5a8e)&&(_0xc6020f['preventDefault'](),_0xc6020f['stopPropagation']()));

}return _0x3373f['postDispatch']&&_0x3373f['postDispatch']['call'](this,_0xc6020f),_0xc6020f['result'];

}
},'handlers':function(_0x4cd6c9,_0xdcd0a2){
var _0x19c4c8,_0x50e65e,_0x1134ad,_0x19ec2a,_0x568ea8,_0x436da0=[],_0x141c64=_0xdcd0a2['delegateCount'],_0x19a370=_0x4cd6c9['target'];
if(_0x141c64&&_0x19a370['nodeType']&&!('click'===_0x4cd6c9['type']&&0x1<=_0x4cd6c9['button']))for(;
_0x19a370!==this;
_0x19a370=_0x19a370['parentNode']||this)if(0x1===_0x19a370['nodeType']&&('click'!==_0x4cd6c9['type']||!0x0!==_0x19a370['disabled'])){
_0x19ec2a=[];
_0x568ea8={

};
for(_0x19c4c8=0x0;
_0x19c4c8<_0x141c64;
_0x19c4c8++)_0x50e65e=_0xdcd0a2[_0x19c4c8],_0x1134ad=_0x50e65e['selector']+'\x20',void 0x0===_0x568ea8[_0x1134ad]&&(_0x568ea8[_0x1134ad]=_0x50e65e['needsContext']?-0x1<_0xddd483(_0x1134ad,this)['index'](_0x19a370):_0xddd483['find'](_0x1134ad,this,null,[_0x19a370])['length']),_0x568ea8[_0x1134ad]&&_0x19ec2a['push'](_0x50e65e);
_0x19ec2a['length']&&_0x436da0['push']({
'elem':_0x19a370,'handlers':_0x19ec2a
});

}return _0x19a370=this,_0x141c64<_0xdcd0a2['length']&&_0x436da0['push']({
'elem':_0x19a370,'handlers':_0xdcd0a2['slice'](_0x141c64)
}),_0x436da0;

},'addProp':function(_0x186406,_0x2996f5){
Object['defineProperty'](_0xddd483['Event']['prototype'],_0x186406,{
'enumerable':!0x0,'configurable':!0x0,'get':_0xddd483['isFunction'](_0x2996f5)?function(){
if(this['originalEvent'])return _0x2996f5(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x186406];

},'set':function(_0x1f19cd){
Object['defineProperty'](this,_0x186406,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x1f19cd
});

}
});

},'fix':function(_0xeb10d8){
return _0xeb10d8[_0xddd483['expando']]?_0xeb10d8:new _0xddd483['Event'](_0xeb10d8);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x43338b()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x43338b()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x423bc9(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x2e4fc8){
return _0x423bc9(_0x2e4fc8['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x147f27){
void 0x0!==_0x147f27['result']&&_0x147f27['originalEvent']&&(_0x147f27['originalEvent']['returnValue']=_0x147f27['result']);

}
}
}
};
_0xddd483['removeEvent']=function(_0x3cf96d,_0x5b0c47,_0x2a14e7){
_0x3cf96d['removeEventListener']&&_0x3cf96d['removeEventListener'](_0x5b0c47,_0x2a14e7);

};
_0xddd483['Event']=function(_0x1b6413,_0x5571f8){
return this instanceof _0xddd483['Event']?(_0x1b6413&&_0x1b6413['type']?(this['originalEvent']=_0x1b6413,this['type']=_0x1b6413['type'],this['isDefaultPrevented']=_0x1b6413['defaultPrevented']||void 0x0===_0x1b6413['defaultPrevented']&&!0x1===_0x1b6413['returnValue']?_0x13443b:_0x24392c,this['target']=_0x1b6413['target']&&0x3===_0x1b6413['target']['nodeType']?_0x1b6413['target']['parentNode']:_0x1b6413['target'],this['currentTarget']=_0x1b6413['currentTarget'],this['relatedTarget']=_0x1b6413['relatedTarget']):this['type']=_0x1b6413,_0x5571f8&&_0xddd483['extend'](this,_0x5571f8),this['timeStamp']=_0x1b6413&&_0x1b6413['timeStamp']||_0xddd483['now'](),void(this[_0xddd483['expando']]=!0x0)):new _0xddd483['Event'](_0x1b6413,_0x5571f8);

};
_0xddd483['Event']['prototype']={
'constructor':_0xddd483['Event'],'isDefaultPrevented':_0x24392c,'isPropagationStopped':_0x24392c,'isImmediatePropagationStopped':_0x24392c,'isSimulated':!0x1,'preventDefault':function(){
var _0xc33ee3=this['originalEvent'];
this['isDefaultPrevented']=_0x13443b;
_0xc33ee3&&!this['isSimulated']&&_0xc33ee3['preventDefault']();

},'stopPropagation':function(){
var _0x581f8c=this['originalEvent'];
this['isPropagationStopped']=_0x13443b;
_0x581f8c&&!this['isSimulated']&&_0x581f8c['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x482d81=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x13443b;
_0x482d81&&!this['isSimulated']&&_0x482d81['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0xddd483['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x5a229b){
var _0x29b400=_0x5a229b['button'];
return null==_0x5a229b['which']&&_0x477406['test'](_0x5a229b['type'])?null!=_0x5a229b['charCode']?_0x5a229b['charCode']:_0x5a229b['keyCode']:!_0x5a229b['which']&&void 0x0!==_0x29b400&&_0x582d2c['test'](_0x5a229b['type'])?0x1&_0x29b400?0x1:0x2&_0x29b400?0x3:0x4&_0x29b400?0x2:0x0:_0x5a229b['which'];

}
},_0xddd483['event']['addProp']);
_0xddd483['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x3cef97,_0x219f92){
_0xddd483['event']['special'][_0x3cef97]={
'delegateType':_0x219f92,'bindType':_0x219f92,'handle':function(_0x2e70b0){
var _0x49d425,_0x29403a=_0x2e70b0['relatedTarget'],_0x9cdca9=_0x2e70b0['handleObj'];
return _0x29403a&&(_0x29403a===this||_0xddd483['contains'](this,_0x29403a))||(_0x2e70b0['type']=_0x9cdca9['origType'],_0x49d425=_0x9cdca9['handler']['apply'](this,arguments),_0x2e70b0['type']=_0x219f92),_0x49d425;

}
};

});
_0xddd483['fn']['extend']({
'on':function(_0x4bb1cf,_0xb135eb,_0x15428e,_0x5e5afe){
return _0x55da69(this,_0x4bb1cf,_0xb135eb,_0x15428e,_0x5e5afe);

},'one':function(_0x586d58,_0x2a9198,_0x143bfa,_0x205597){
return _0x55da69(this,_0x586d58,_0x2a9198,_0x143bfa,_0x205597,0x1);

},'off':function(_0x44ca29,_0x44fa95,_0x290dda){
var _0xc9917a,_0x5ef2c1;
if(_0x44ca29&&_0x44ca29['preventDefault']&&_0x44ca29['handleObj'])return _0xc9917a=_0x44ca29['handleObj'],_0xddd483(_0x44ca29['delegateTarget'])['off'](_0xc9917a['namespace']?_0xc9917a['origType']+'.'+_0xc9917a['namespace']:_0xc9917a['origType'],_0xc9917a['selector'],_0xc9917a['handler']),this;
if('object'==typeof _0x44ca29){
for(_0x5ef2c1 in _0x44ca29)this['off'](_0x5ef2c1,_0x44fa95,_0x44ca29[_0x5ef2c1]);
return this;

}return!0x1!==_0x44fa95&&'function'!=typeof _0x44fa95||(_0x290dda=_0x44fa95,_0x44fa95=void 0x0),!0x1===_0x290dda&&(_0x290dda=_0x24392c),this['each'](function(){
_0xddd483['event']['remove'](this,_0x44ca29,_0x290dda,_0x44fa95);

});

}
});
var _0x231571=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x43ac0f=/<script|<style|<link/i,_0x28319e=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x5754f8=/^true\/(.*)/,_0x2cb724=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0xddd483['extend']({
'htmlPrefilter':function(_0xba581e){
return _0xba581e['replace'](_0x231571,'<$1></$2>');

},'clone':function(_0x3ee85d,_0x5e5e7c,_0xe989c3){
var _0x3d3fc1,_0x23e3c4,_0x4be06d,_0x1fd08f,_0x121650=_0x3ee85d['cloneNode'](!0x0),_0x39f7cf=_0xddd483['contains'](_0x3ee85d['ownerDocument'],_0x3ee85d);
if(!_0x21fa7c['noCloneChecked']&&!(0x1!==_0x3ee85d['nodeType']&&0xb!==_0x3ee85d['nodeType']||_0xddd483['isXMLDoc'](_0x3ee85d))){
_0x1fd08f=_0x1b850c(_0x121650);
_0x4be06d=_0x1b850c(_0x3ee85d);
_0x3d3fc1=0x0;
for(_0x23e3c4=_0x4be06d['length'];
_0x3d3fc1<_0x23e3c4;
_0x3d3fc1++){
var _0x341093=_0x4be06d[_0x3d3fc1],_0x493543=_0x1fd08f[_0x3d3fc1],_0x5a098b=_0x493543['nodeName']['toLowerCase']();
'input'===_0x5a098b&&_0x5d53b5['test'](_0x341093['type'])?_0x493543['checked']=_0x341093['checked']:'input'!==_0x5a098b&&'textarea'!==_0x5a098b||(_0x493543['defaultValue']=_0x341093['defaultValue']);

}
}if(_0x5e5e7c)if(_0xe989c3){
_0x4be06d=_0x4be06d||_0x1b850c(_0x3ee85d);
_0x1fd08f=_0x1fd08f||_0x1b850c(_0x121650);
_0x3d3fc1=0x0;
for(_0x23e3c4=_0x4be06d['length'];
_0x3d3fc1<_0x23e3c4;
_0x3d3fc1++)_0x5e7378(_0x4be06d[_0x3d3fc1],_0x1fd08f[_0x3d3fc1]);

}else _0x5e7378(_0x3ee85d,_0x121650);
return _0x1fd08f=_0x1b850c(_0x121650,'script'),0x0<_0x1fd08f['length']&&_0xe9b62f(_0x1fd08f,!_0x39f7cf&&_0x1b850c(_0x3ee85d,'script')),_0x121650;

},'cleanData':function(_0x153de6){
for(var _0x2babb2,_0x387d2a,_0x59d007,_0x2c2a9d=_0xddd483['event']['special'],_0x2a5b8a=0x0;
void 0x0!==(_0x387d2a=_0x153de6[_0x2a5b8a]);
_0x2a5b8a++)if(_0xf7283c(_0x387d2a)){
if(_0x2babb2=_0x387d2a[_0x2f6dfa['expando']]){
if(_0x2babb2['events'])for(_0x59d007 in _0x2babb2['events'])_0x2c2a9d[_0x59d007]?_0xddd483['event']['remove'](_0x387d2a,_0x59d007):_0xddd483['removeEvent'](_0x387d2a,_0x59d007,_0x2babb2['handle']);
_0x387d2a[_0x2f6dfa['expando']]=void 0x0;

}_0x387d2a[_0x11e98e['expando']]&&(_0x387d2a[_0x11e98e['expando']]=void 0x0);

}
}
});
_0xddd483['fn']['extend']({
'detach':function(_0x1e0b41){
return _0x3595d5(this,_0x1e0b41,!0x0);

},'remove':function(_0x5b0863){
return _0x3595d5(this,_0x5b0863);

},'text':function(_0x13b8dd){
return _0x54940b(this,function(_0x531a70){
return void 0x0===_0x531a70?_0xddd483['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x531a70);

});

},null,_0x13b8dd,arguments['length']);

},'append':function(){
return _0x3a7c4c(this,arguments,function(_0x4d05ea){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x5f5d49(this,_0x4d05ea)['appendChild'](_0x4d05ea);

});

},'prepend':function(){
return _0x3a7c4c(this,arguments,function(_0x43ec82){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x7201e7=_0x5f5d49(this,_0x43ec82);
_0x7201e7['insertBefore'](_0x43ec82,_0x7201e7['firstChild']);

}
});

},'before':function(){
return _0x3a7c4c(this,arguments,function(_0x552196){
this['parentNode']&&this['parentNode']['insertBefore'](_0x552196,this);

});

},'after':function(){
return _0x3a7c4c(this,arguments,function(_0x1cf372){
this['parentNode']&&this['parentNode']['insertBefore'](_0x1cf372,this['nextSibling']);

});

},'empty':function(){
for(var _0xd0a1c3,_0xc62f5f=0x0;
null!=(_0xd0a1c3=this[_0xc62f5f]);
_0xc62f5f++)0x1===_0xd0a1c3['nodeType']&&(_0xddd483['cleanData'](_0x1b850c(_0xd0a1c3,!0x1)),_0xd0a1c3['textContent']='');
return this;

},'clone':function(_0x557530,_0x5c640f){
return _0x557530=null!=_0x557530&&_0x557530,_0x5c640f=null==_0x5c640f?_0x557530:_0x5c640f,this['map'](function(){
return _0xddd483['clone'](this,_0x557530,_0x5c640f);

});

},'html':function(_0x1ba4bb){
return _0x54940b(this,function(_0x39970c){
var _0x16cc93=this[0x0]||{

},_0x52a292=0x0,_0x486583=this['length'];
if(void 0x0===_0x39970c&&0x1===_0x16cc93['nodeType'])return _0x16cc93['innerHTML'];
if('string'==typeof _0x39970c&&!_0x43ac0f['test'](_0x39970c)&&!_0x259fc6[(_0x344b27['exec'](_0x39970c)||['',''])[0x1]['toLowerCase']()]){
_0x39970c=_0xddd483['htmlPrefilter'](_0x39970c);
try{
for(;
_0x52a292<_0x486583;
_0x52a292++)_0x16cc93=this[_0x52a292]||{

},0x1===_0x16cc93['nodeType']&&(_0xddd483['cleanData'](_0x1b850c(_0x16cc93,!0x1)),_0x16cc93['innerHTML']=_0x39970c);
_0x16cc93=0x0;

}catch(_0x115d2f){

}
}_0x16cc93&&this['empty']()['append'](_0x39970c);

},null,_0x1ba4bb,arguments['length']);

},'replaceWith':function(){
var _0xd52040=[];
return _0x3a7c4c(this,arguments,function(_0x434602){
var _0xeef58d=this['parentNode'];
0x0>_0xddd483['inArray'](this,_0xd52040)&&(_0xddd483['cleanData'](_0x1b850c(this)),_0xeef58d&&_0xeef58d['replaceChild'](_0x434602,this));

},_0xd52040);

}
});
_0xddd483['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x1788de,_0x29f142){
_0xddd483['fn'][_0x1788de]=function(_0x4cb3d6){
for(var _0x861d1f=[],_0x105fde=_0xddd483(_0x4cb3d6),_0x212c5e=_0x105fde['length']-0x1,_0x49ed5e=0x0;
_0x49ed5e<=_0x212c5e;
_0x49ed5e++)_0x4cb3d6=_0x49ed5e===_0x212c5e?this:this['clone'](!0x0),_0xddd483(_0x105fde[_0x49ed5e])[_0x29f142](_0x4cb3d6),_0x217618['apply'](_0x861d1f,_0x4cb3d6['get']());
return this['pushStack'](_0x861d1f);

};

});
var _0x2e56d0=/^margin/,_0x5d5c20=RegExp('^('+_0x5d2799+')(?!px)[a-z%]+$','i'),_0x5090e1=function(_0x464ed3){
var _0x70ebfb=_0x464ed3['ownerDocument']['defaultView'];
return _0x70ebfb&&_0x70ebfb['opener']||(_0x70ebfb=_0x342089),_0x70ebfb['getComputedStyle'](_0x464ed3);

},_0x358a36=function(){
if(_0x10eab3){
_0x10eab3['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x10eab3['innerHTML']='';
_0x342457['appendChild'](_0x31600c);
var _0x38aa42=_0x342089['getComputedStyle'](_0x10eab3);
_0x5ad208='1%'!==_0x38aa42['top'];
_0xb76676='2px'===_0x38aa42['marginLeft'];
_0xf3beb3='4px'===_0x38aa42['width'];
_0x10eab3['style']['marginRight']='50%';
_0x3f6a64='4px'===_0x38aa42['marginRight'];
_0x342457['removeChild'](_0x31600c);
_0x10eab3=null;

}
},_0x5ad208,_0xf3beb3,_0x3f6a64,_0xb76676,_0x31600c=_0x3f1ff6['createElement']('div'),_0x10eab3=_0x3f1ff6['createElement']('div');
_0x10eab3['style']&&(_0x10eab3['style']['backgroundClip']='content-box',_0x10eab3['cloneNode'](!0x0)['style']['backgroundClip']='',_0x21fa7c['clearCloneStyle']='content-box'===_0x10eab3['style']['backgroundClip'],_0x31600c['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x31600c['appendChild'](_0x10eab3),_0xddd483['extend'](_0x21fa7c,{
'pixelPosition':function(){
return _0x358a36(),_0x5ad208;

},'boxSizingReliable':function(){
return _0x358a36(),_0xf3beb3;

},'pixelMarginRight':function(){
return _0x358a36(),_0x3f6a64;

},'reliableMarginLeft':function(){
return _0x358a36(),_0xb76676;

}
}));
!0x0;
var _0x111b66=/^(none|table(?!-c[ea]).+)/,_0x589443=/^--/,_0x3d8c3a={
'position':'absolute','visibility':'hidden','display':'block'
},_0x3197c3={
'letterSpacing':'0','fontWeight':'400'
},_0xc8a2dc=['Webkit','Moz','ms'],_0x3fe541=_0x3f1ff6['createElement']('div')['style'];
_0xddd483['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x30985b,_0x5be492){
if(_0x5be492){
var _0x44cd9a=_0x42cf50(_0x30985b,'opacity');
return''===_0x44cd9a?'1':_0x44cd9a;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x2b8e6b,_0x45b9f9,_0x482633,_0x438e24){
if(_0x2b8e6b&&0x3!==_0x2b8e6b['nodeType']&&0x8!==_0x2b8e6b['nodeType']&&_0x2b8e6b['style']){
var _0x4aaa6e,_0x2347af,_0x45f4d9,_0x34c1e8=_0xddd483['camelCase'](_0x45b9f9),_0x56a46c=_0x589443['test'](_0x45b9f9),_0x1d87fb=_0x2b8e6b['style'];
return _0x56a46c||(_0x45b9f9=_0x222946(_0x34c1e8)),_0x45f4d9=_0xddd483['cssHooks'][_0x45b9f9]||_0xddd483['cssHooks'][_0x34c1e8],void 0x0===_0x482633?_0x45f4d9&&'get'in _0x45f4d9&&void 0x0!==(_0x4aaa6e=_0x45f4d9['get'](_0x2b8e6b,!0x1,_0x438e24))?_0x4aaa6e:_0x1d87fb[_0x45b9f9]:(_0x2347af=typeof _0x482633,'string'===_0x2347af&&(_0x4aaa6e=_0x4d0379['exec'](_0x482633))&&_0x4aaa6e[0x1]&&(_0x482633=_0x5f22bc(_0x2b8e6b,_0x45b9f9,_0x4aaa6e),_0x2347af='number'),null!=_0x482633&&_0x482633===_0x482633&&('number'===_0x2347af&&(_0x482633+=_0x4aaa6e&&_0x4aaa6e[0x3]||(_0xddd483['cssNumber'][_0x34c1e8]?'':'px')),_0x21fa7c['clearCloneStyle']||''!==_0x482633||0x0!==_0x45b9f9['indexOf']('background')||(_0x1d87fb[_0x45b9f9]='inherit'),_0x45f4d9&&'set'in _0x45f4d9&&void 0x0===(_0x482633=_0x45f4d9['set'](_0x2b8e6b,_0x482633,_0x438e24))||(_0x56a46c?_0x1d87fb['setProperty'](_0x45b9f9,_0x482633):_0x1d87fb[_0x45b9f9]=_0x482633)),void 0x0);

}
},'css':function(_0x54e5e3,_0x4bd433,_0x20f5c5,_0x45dfdd){
var _0x4c5545,_0x21cc3d,_0x22d7bd,_0x47cf86=_0xddd483['camelCase'](_0x4bd433);
return _0x589443['test'](_0x4bd433)||(_0x4bd433=_0x222946(_0x47cf86)),_0x22d7bd=_0xddd483['cssHooks'][_0x4bd433]||_0xddd483['cssHooks'][_0x47cf86],_0x22d7bd&&'get'in _0x22d7bd&&(_0x4c5545=_0x22d7bd['get'](_0x54e5e3,!0x0,_0x20f5c5)),void 0x0===_0x4c5545&&(_0x4c5545=_0x42cf50(_0x54e5e3,_0x4bd433,_0x45dfdd)),'normal'===_0x4c5545&&_0x4bd433 in _0x3197c3&&(_0x4c5545=_0x3197c3[_0x4bd433]),''===_0x20f5c5||_0x20f5c5?(_0x21cc3d=parseFloat(_0x4c5545),!0x0===_0x20f5c5||isFinite(_0x21cc3d)?_0x21cc3d||0x0:_0x4c5545):_0x4c5545;

}
});
_0xddd483['each'](['height','width'],function(_0x3827ed,_0x189368){
_0xddd483['cssHooks'][_0x189368]={
'get':function(_0x59bc1b,_0x6030de,_0x55113e){
if(_0x6030de)return!_0x111b66['test'](_0xddd483['css'](_0x59bc1b,'display'))||_0x59bc1b['getClientRects']()['length']&&_0x59bc1b['getBoundingClientRect']()['width']?_0x14ea55(_0x59bc1b,_0x189368,_0x55113e):_0x20ac02(_0x59bc1b,_0x3d8c3a,function(){
return _0x14ea55(_0x59bc1b,_0x189368,_0x55113e);

});

},'set':function(_0x591934,_0x1d6d08,_0x4c2739){
var _0x3beb44,_0x4d1d2c=_0x4c2739&&_0x5090e1(_0x591934);
_0x4c2739=_0x4c2739&&_0x328484(_0x591934,_0x189368,_0x4c2739,'border-box'===_0xddd483['css'](_0x591934,'boxSizing',!0x1,_0x4d1d2c),_0x4d1d2c);
return _0x4c2739&&(_0x3beb44=_0x4d0379['exec'](_0x1d6d08))&&'px'!==(_0x3beb44[0x3]||'px')&&(_0x591934['style'][_0x189368]=_0x1d6d08,_0x1d6d08=_0xddd483['css'](_0x591934,_0x189368)),_0x1b9ec6(_0x591934,_0x1d6d08,_0x4c2739);

}
};

});
_0xddd483['cssHooks']['marginLeft']=_0x18d474(_0x21fa7c['reliableMarginLeft'],function(_0x52f7d7,_0x1518fa){
if(_0x1518fa)return(parseFloat(_0x42cf50(_0x52f7d7,'marginLeft'))||_0x52f7d7['getBoundingClientRect']()['left']-_0x20ac02(_0x52f7d7,{
'marginLeft':0x0
},function(){
return _0x52f7d7['getBoundingClientRect']()['left'];

}))+'px';

});
_0xddd483['each']({
'margin':'','padding':'','border':'Width'
},function(_0x29f574,_0x10a357){
_0xddd483['cssHooks'][_0x29f574+_0x10a357]={
'expand':function(_0x177e4a){
var _0x30b3af=0x0,_0x295c78={

};
for(_0x177e4a='string'==typeof _0x177e4a?_0x177e4a['split']('\x20'):[_0x177e4a];
0x4>_0x30b3af;
_0x30b3af++)_0x295c78[_0x29f574+_0x210f8e[_0x30b3af]+_0x10a357]=_0x177e4a[_0x30b3af]||_0x177e4a[_0x30b3af-0x2]||_0x177e4a[0x0];
return _0x295c78;

}
};
_0x2e56d0['test'](_0x29f574)||(_0xddd483['cssHooks'][_0x29f574+_0x10a357]['set']=_0x1b9ec6);

});
_0xddd483['fn']['extend']({
'css':function(_0x5c36ea,_0x1fc648){
return _0x54940b(this,function(_0x141738,_0x4eb519,_0xdfb35f){
var _0x2b87a4,_0x1ea63f={

},_0x15531e=0x0;
if(Array['isArray'](_0x4eb519)){
_0xdfb35f=_0x5090e1(_0x141738);
for(_0x2b87a4=_0x4eb519['length'];
_0x15531e<_0x2b87a4;
_0x15531e++)_0x1ea63f[_0x4eb519[_0x15531e]]=_0xddd483['css'](_0x141738,_0x4eb519[_0x15531e],!0x1,_0xdfb35f);
return _0x1ea63f;

}return void 0x0!==_0xdfb35f?_0xddd483['style'](_0x141738,_0x4eb519,_0xdfb35f):_0xddd483['css'](_0x141738,_0x4eb519);

},_0x5c36ea,_0x1fc648,0x1<arguments['length']);

}
});
_0xddd483['Tween']=_0x51645e;
_0x51645e['prototype']={
'constructor':_0x51645e,'init':function(_0x6a5640,_0x366a73,_0x4996fc,_0x4e5b21,_0x56ec91,_0xc3e721){
this['elem']=_0x6a5640;
this['prop']=_0x4996fc;
this['easing']=_0x56ec91||_0xddd483['easing']['_default'];
this['options']=_0x366a73;
this['start']=this['now']=this['cur']();
this['end']=_0x4e5b21;
this['unit']=_0xc3e721||(_0xddd483['cssNumber'][_0x4996fc]?'':'px');

},'cur':function(){
var _0x33014b=_0x51645e['propHooks'][this['prop']];
return _0x33014b&&_0x33014b['get']?_0x33014b['get'](this):_0x51645e['propHooks']['_default']['get'](this);

},'run':function(_0x432432){
var _0x40eb40,_0x4695a2=_0x51645e['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x40eb40=_0xddd483['easing'][this['easing']](_0x432432,this['options']['duration']*_0x432432,0x0,0x1,this['options']['duration']):this['pos']=_0x40eb40=_0x432432,this['now']=(this['end']-this['start'])*_0x40eb40+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x4695a2&&_0x4695a2['set']?_0x4695a2['set'](this):_0x51645e['propHooks']['_default']['set'](this),this;

}
};
_0x51645e['prototype']['init']['prototype']=_0x51645e['prototype'];
_0x51645e['propHooks']={
'_default':{
'get':function(_0x1605ae){
var _0x4f68e8;
return 0x1!==_0x1605ae['elem']['nodeType']||null!=_0x1605ae['elem'][_0x1605ae['prop']]&&null==_0x1605ae['elem']['style'][_0x1605ae['prop']]?_0x1605ae['elem'][_0x1605ae['prop']]:(_0x4f68e8=_0xddd483['css'](_0x1605ae['elem'],_0x1605ae['prop'],''),_0x4f68e8&&'auto'!==_0x4f68e8?_0x4f68e8:0x0);

},'set':function(_0x565e53){
_0xddd483['fx']['step'][_0x565e53['prop']]?_0xddd483['fx']['step'][_0x565e53['prop']](_0x565e53):0x1!==_0x565e53['elem']['nodeType']||null==_0x565e53['elem']['style'][_0xddd483['cssProps'][_0x565e53['prop']]]&&!_0xddd483['cssHooks'][_0x565e53['prop']]?_0x565e53['elem'][_0x565e53['prop']]=_0x565e53['now']:_0xddd483['style'](_0x565e53['elem'],_0x565e53['prop'],_0x565e53['now']+_0x565e53['unit']);

}
}
};
_0x51645e['propHooks']['scrollTop']=_0x51645e['propHooks']['scrollLeft']={
'set':function(_0x4b3374){
_0x4b3374['elem']['nodeType']&&_0x4b3374['elem']['parentNode']&&(_0x4b3374['elem'][_0x4b3374['prop']]=_0x4b3374['now']);

}
};
_0xddd483['easing']={
'linear':function(_0x165bfb){
return _0x165bfb;

},'swing':function(_0x2718cb){
return 0.5-Math['cos'](_0x2718cb*Math['PI'])/0x2;

},'_default':'swing'
};
_0xddd483['fx']=_0x51645e['prototype']['init'];
_0xddd483['fx']['step']={

};
var _0x2c9c82,_0x2c38b5,_0x1204e5=/^(?:toggle|show|hide)$/,_0x2be43b=/queueHooks$/;
_0xddd483['Animation']=_0xddd483['extend'](_0x60f769,{
'tweeners':{
'*':[function(_0x16e16c,_0x33af93){
var _0x289b23=this['createTween'](_0x16e16c,_0x33af93);
return _0x5f22bc(_0x289b23['elem'],_0x16e16c,_0x4d0379['exec'](_0x33af93),_0x289b23),_0x289b23;

}]
},'tweener':function(_0x31a3d0,_0x37d060){
_0xddd483['isFunction'](_0x31a3d0)?(_0x37d060=_0x31a3d0,_0x31a3d0=['*']):_0x31a3d0=_0x31a3d0['match'](_0x54d429);
for(var _0x26e9f4,_0x3adce5=0x0,_0x3db1ed=_0x31a3d0['length'];
_0x3adce5<_0x3db1ed;
_0x3adce5++)_0x26e9f4=_0x31a3d0[_0x3adce5],_0x60f769['tweeners'][_0x26e9f4]=_0x60f769['tweeners'][_0x26e9f4]||[],_0x60f769['tweeners'][_0x26e9f4]['unshift'](_0x37d060);

},'prefilters':[function(_0x229745,_0x3a8ca4,_0x1bccda){
var _0xadffca,_0x4c02fb,_0x17483b,_0x218d62,_0x242705,_0x24508e,_0x506148,_0x4bef49,_0x381d8f='width'in _0x3a8ca4||'height'in _0x3a8ca4,_0x30c9d3=this,_0x52ab1c={

},_0x41b15a=_0x229745['style'],_0x5e55dd=_0x229745['nodeType']&&_0x21056f(_0x229745),_0x3a36d0=_0x2f6dfa['get'](_0x229745,'fxshow');
_0x1bccda['queue']||(_0x218d62=_0xddd483['_queueHooks'](_0x229745,'fx'),null==_0x218d62['unqueued']&&(_0x218d62['unqueued']=0x0,_0x242705=_0x218d62['empty']['fire'],_0x218d62['empty']['fire']=function(){
_0x218d62['unqueued']||_0x242705();

}),_0x218d62['unqueued']++,_0x30c9d3['always'](function(){
_0x30c9d3['always'](function(){
_0x218d62['unqueued']--;
_0xddd483['queue'](_0x229745,'fx')['length']||_0x218d62['empty']['fire']();

});

}));
for(_0xadffca in _0x3a8ca4)if(_0x4c02fb=_0x3a8ca4[_0xadffca],_0x1204e5['test'](_0x4c02fb)){
if(delete _0x3a8ca4[_0xadffca],_0x17483b=_0x17483b||'toggle'===_0x4c02fb,_0x4c02fb===(_0x5e55dd?'hide':'show')){
if('show'!==_0x4c02fb||!_0x3a36d0||void 0x0===_0x3a36d0[_0xadffca])continue;
_0x5e55dd=!0x0;

}_0x52ab1c[_0xadffca]=_0x3a36d0&&_0x3a36d0[_0xadffca]||_0xddd483['style'](_0x229745,_0xadffca);

}if(_0x24508e=!_0xddd483['isEmptyObject'](_0x3a8ca4),_0x24508e||!_0xddd483['isEmptyObject'](_0x52ab1c))for(_0xadffca in(_0x381d8f&&0x1===_0x229745['nodeType']&&(_0x1bccda['overflow']=[_0x41b15a['overflow'],_0x41b15a['overflowX'],_0x41b15a['overflowY']],_0x506148=_0x3a36d0&&_0x3a36d0['display'],null==_0x506148&&(_0x506148=_0x2f6dfa['get'](_0x229745,'display')),_0x4bef49=_0xddd483['css'](_0x229745,'display'),'none'===_0x4bef49&&(_0x506148?_0x4bef49=_0x506148:(_0x41175c([_0x229745],!0x0),_0x506148=_0x229745['style']['display']||_0x506148,_0x4bef49=_0xddd483['css'](_0x229745,'display'),_0x41175c([_0x229745]))),('inline'===_0x4bef49||'inline-block'===_0x4bef49&&null!=_0x506148)&&'none'===_0xddd483['css'](_0x229745,'float')&&(_0x24508e||(_0x30c9d3['done'](function(){
_0x41b15a['display']=_0x506148;

}),null==_0x506148&&(_0x4bef49=_0x41b15a['display'],_0x506148='none'===_0x4bef49?'':_0x4bef49)),_0x41b15a['display']='inline-block')),_0x1bccda['overflow']&&(_0x41b15a['overflow']='hidden',_0x30c9d3['always'](function(){
_0x41b15a['overflow']=_0x1bccda['overflow'][0x0];
_0x41b15a['overflowX']=_0x1bccda['overflow'][0x1];
_0x41b15a['overflowY']=_0x1bccda['overflow'][0x2];

})),_0x24508e=!0x1,_0x52ab1c))_0x24508e||(_0x3a36d0?'hidden'in _0x3a36d0&&(_0x5e55dd=_0x3a36d0['hidden']):_0x3a36d0=_0x2f6dfa['access'](_0x229745,'fxshow',{
'display':_0x506148
}),_0x17483b&&(_0x3a36d0['hidden']=!_0x5e55dd),_0x5e55dd&&_0x41175c([_0x229745],!0x0),_0x30c9d3['done'](function(){
_0x5e55dd||_0x41175c([_0x229745]);
_0x2f6dfa['remove'](_0x229745,'fxshow');
for(_0xadffca in _0x52ab1c)_0xddd483['style'](_0x229745,_0xadffca,_0x52ab1c[_0xadffca]);

})),_0x24508e=_0x376c43(_0x5e55dd?_0x3a36d0[_0xadffca]:0x0,_0xadffca,_0x30c9d3),_0xadffca in _0x3a36d0||(_0x3a36d0[_0xadffca]=_0x24508e['start'],_0x5e55dd&&(_0x24508e['end']=_0x24508e['start'],_0x24508e['start']=0x0));

}],'prefilter':function(_0xcddf93,_0x4fffe1){
_0x4fffe1?_0x60f769['prefilters']['unshift'](_0xcddf93):_0x60f769['prefilters']['push'](_0xcddf93);

}
});
_0xddd483['speed']=function(_0x575892,_0x37723c,_0xaf1701){
var _0x8bf724=_0x575892&&'object'==typeof _0x575892?_0xddd483['extend']({

},_0x575892):{
'complete':_0xaf1701||!_0xaf1701&&_0x37723c||_0xddd483['isFunction'](_0x575892)&&_0x575892,'duration':_0x575892,'easing':_0xaf1701&&_0x37723c||_0x37723c&&!_0xddd483['isFunction'](_0x37723c)&&_0x37723c
};
return _0xddd483['fx']['off']?_0x8bf724['duration']=0x0:'number'!=typeof _0x8bf724['duration']&&(_0x8bf724['duration']in _0xddd483['fx']['speeds']?_0x8bf724['duration']=_0xddd483['fx']['speeds'][_0x8bf724['duration']]:_0x8bf724['duration']=_0xddd483['fx']['speeds']['_default']),null!=_0x8bf724['queue']&&!0x0!==_0x8bf724['queue']||(_0x8bf724['queue']='fx'),_0x8bf724['old']=_0x8bf724['complete'],_0x8bf724['complete']=function(){
_0xddd483['isFunction'](_0x8bf724['old'])&&_0x8bf724['old']['call'](this);
_0x8bf724['queue']&&_0xddd483['dequeue'](this,_0x8bf724['queue']);

},_0x8bf724;

};
_0xddd483['fn']['extend']({
'fadeTo':function(_0x2c1358,_0x40d4b6,_0x4a2d46,_0x54c294){
return this['filter'](_0x21056f)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x40d4b6
},_0x2c1358,_0x4a2d46,_0x54c294);

},'animate':function(_0x9cb7ee,_0x13727a,_0x491369,_0x2c29d2){
var _0x313535=_0xddd483['isEmptyObject'](_0x9cb7ee),_0x3420fe=_0xddd483['speed'](_0x13727a,_0x491369,_0x2c29d2);
_0x13727a=function(){
var _0x18eb4d=_0x60f769(this,_0xddd483['extend']({

},_0x9cb7ee),_0x3420fe);
(_0x313535||_0x2f6dfa['get'](this,'finish'))&&_0x18eb4d['stop'](!0x0);

};
return _0x13727a['finish']=_0x13727a,_0x313535||!0x1===_0x3420fe['queue']?this['each'](_0x13727a):this['queue'](_0x3420fe['queue'],_0x13727a);

},'stop':function(_0x182e23,_0x209ea0,_0x30f00f){
var _0xeb2228=function(_0x1a936f){
var _0x1d7881=_0x1a936f['stop'];
delete _0x1a936f['stop'];
_0x1d7881(_0x30f00f);

};
return'string'!=typeof _0x182e23&&(_0x30f00f=_0x209ea0,_0x209ea0=_0x182e23,_0x182e23=void 0x0),_0x209ea0&&!0x1!==_0x182e23&&this['queue'](_0x182e23||'fx',[]),this['each'](function(){
var _0x40c846=!0x0,_0x34ecfc=null!=_0x182e23&&_0x182e23+'queueHooks',_0x137c1a=_0xddd483['timers'],_0x22158e=_0x2f6dfa['get'](this);
if(_0x34ecfc)_0x22158e[_0x34ecfc]&&_0x22158e[_0x34ecfc]['stop']&&_0xeb2228(_0x22158e[_0x34ecfc]);
else for(_0x34ecfc in _0x22158e)_0x22158e[_0x34ecfc]&&_0x22158e[_0x34ecfc]['stop']&&_0x2be43b['test'](_0x34ecfc)&&_0xeb2228(_0x22158e[_0x34ecfc]);
for(_0x34ecfc=_0x137c1a['length'];
_0x34ecfc--;
)_0x137c1a[_0x34ecfc]['elem']!==this||null!=_0x182e23&&_0x137c1a[_0x34ecfc]['queue']!==_0x182e23||(_0x137c1a[_0x34ecfc]['anim']['stop'](_0x30f00f),_0x40c846=!0x1,_0x137c1a['splice'](_0x34ecfc,0x1));
!_0x40c846&&_0x30f00f||_0xddd483['dequeue'](this,_0x182e23);

});

},'finish':function(_0x10c43a){
return!0x1!==_0x10c43a&&(_0x10c43a=_0x10c43a||'fx'),this['each'](function(){
var _0x40391d,_0x5dda7f=_0x2f6dfa['get'](this),_0x1df096=_0x5dda7f[_0x10c43a+'queue'];
_0x40391d=_0x5dda7f[_0x10c43a+'queueHooks'];
var _0x408baf=_0xddd483['timers'],_0x339c30=_0x1df096?_0x1df096['length']:0x0;
_0x5dda7f['finish']=!0x0;
_0xddd483['queue'](this,_0x10c43a,[]);
_0x40391d&&_0x40391d['stop']&&_0x40391d['stop']['call'](this,!0x0);
for(_0x40391d=_0x408baf['length'];
_0x40391d--;
)_0x408baf[_0x40391d]['elem']===this&&_0x408baf[_0x40391d]['queue']===_0x10c43a&&(_0x408baf[_0x40391d]['anim']['stop'](!0x0),_0x408baf['splice'](_0x40391d,0x1));
for(_0x40391d=0x0;
_0x40391d<_0x339c30;
_0x40391d++)_0x1df096[_0x40391d]&&_0x1df096[_0x40391d]['finish']&&_0x1df096[_0x40391d]['finish']['call'](this);
delete _0x5dda7f['finish'];

});

}
});
_0xddd483['each'](['toggle','show','hide'],function(_0x534003,_0x41a5d3){
var _0x541401=_0xddd483['fn'][_0x41a5d3];
_0xddd483['fn'][_0x41a5d3]=function(_0x192c00,_0x5b1203,_0x524c3b){
return null==_0x192c00||'boolean'==typeof _0x192c00?_0x541401['apply'](this,arguments):this['animate'](_0x12a1bd(_0x41a5d3,!0x0),_0x192c00,_0x5b1203,_0x524c3b);

};

});
_0xddd483['each']({
'slideDown':_0x12a1bd('show'),'slideUp':_0x12a1bd('hide'),'slideToggle':_0x12a1bd('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x2454c7,_0x410cf3){
_0xddd483['fn'][_0x2454c7]=function(_0x3f7796,_0x391f1b,_0x11cd3a){
return this['animate'](_0x410cf3,_0x3f7796,_0x391f1b,_0x11cd3a);

};

});
_0xddd483['timers']=[];
_0xddd483['fx']['tick']=function(){
var _0x17b35e,_0x156ecb=0x0,_0x5dc2b9=_0xddd483['timers'];
for(_0x2c9c82=_0xddd483['now']();
_0x156ecb<_0x5dc2b9['length'];
_0x156ecb++)_0x17b35e=_0x5dc2b9[_0x156ecb],_0x17b35e()||_0x5dc2b9[_0x156ecb]!==_0x17b35e||_0x5dc2b9['splice'](_0x156ecb--,0x1);
_0x5dc2b9['length']||_0xddd483['fx']['stop']();
_0x2c9c82=void 0x0;

};
_0xddd483['fx']['timer']=function(_0x342558){
_0xddd483['timers']['push'](_0x342558);
_0xddd483['fx']['start']();

};
_0xddd483['fx']['interval']=0xd;
_0xddd483['fx']['start']=function(){
_0x2c38b5||(_0x2c38b5=!0x0,_0x5b5955());

};
_0xddd483['fx']['stop']=function(){
_0x2c38b5=null;

};
_0xddd483['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0xddd483['fn']['delay']=function(_0x266516,_0xb9c27f){
return _0x266516=_0xddd483['fx']?_0xddd483['fx']['speeds'][_0x266516]||_0x266516:_0x266516,_0xb9c27f=_0xb9c27f||'fx',this['queue'](_0xb9c27f,function(_0x2d936d,_0x7b0049){
var _0x1b3025=_0x342089['setTimeout'](_0x2d936d,_0x266516);
_0x7b0049['stop']=function(){
_0x342089['clearTimeout'](_0x1b3025);

};

});

};
var _0x5802bb=_0x3f1ff6['createElement']('input'),_0x96264e=_0x3f1ff6['createElement']('select')['appendChild'](_0x3f1ff6['createElement']('option'));
_0x5802bb['type']='checkbox';
_0x21fa7c['checkOn']=''!==_0x5802bb['value'];
_0x21fa7c['optSelected']=_0x96264e['selected'];
_0x5802bb=_0x3f1ff6['createElement']('input');
_0x5802bb['value']='t';
_0x5802bb['type']='radio';
_0x21fa7c['radioValue']='t'===_0x5802bb['value'];
var _0x5a94c8,_0x3c4c7a=_0xddd483['expr']['attrHandle'];
_0xddd483['fn']['extend']({
'attr':function(_0x1efca7,_0x38f9d7){
return _0x54940b(this,_0xddd483['attr'],_0x1efca7,_0x38f9d7,0x1<arguments['length']);

},'removeAttr':function(_0x2a4380){
return this['each'](function(){
_0xddd483['removeAttr'](this,_0x2a4380);

});

}
});
_0xddd483['extend']({
'attr':function(_0x3a3780,_0xd61c01,_0x1246cc){
var _0x4471b5,_0x3a08d4,_0x23e2c0=_0x3a3780['nodeType'];
if(0x3!==_0x23e2c0&&0x8!==_0x23e2c0&&0x2!==_0x23e2c0)return'undefined'==typeof _0x3a3780['getAttribute']?_0xddd483['prop'](_0x3a3780,_0xd61c01,_0x1246cc):(0x1===_0x23e2c0&&_0xddd483['isXMLDoc'](_0x3a3780)||(_0x3a08d4=_0xddd483['attrHooks'][_0xd61c01['toLowerCase']()]||(_0xddd483['expr']['match']['bool']['test'](_0xd61c01)?_0x5a94c8:void 0x0)),void 0x0!==_0x1246cc?null===_0x1246cc?void _0xddd483['removeAttr'](_0x3a3780,_0xd61c01):_0x3a08d4&&'set'in _0x3a08d4&&void 0x0!==(_0x4471b5=_0x3a08d4['set'](_0x3a3780,_0x1246cc,_0xd61c01))?_0x4471b5:(_0x3a3780['setAttribute'](_0xd61c01,_0x1246cc+''),_0x1246cc):_0x3a08d4&&'get'in _0x3a08d4&&null!==(_0x4471b5=_0x3a08d4['get'](_0x3a3780,_0xd61c01))?_0x4471b5:(_0x4471b5=_0xddd483['find']['attr'](_0x3a3780,_0xd61c01),null==_0x4471b5?void 0x0:_0x4471b5));

},'attrHooks':{
'type':{
'set':function(_0x179560,_0x2d9e26){
if(!_0x21fa7c['radioValue']&&'radio'===_0x2d9e26&&_0x423bc9(_0x179560,'input')){
var _0x2f0ecf=_0x179560['value'];
return _0x179560['setAttribute']('type',_0x2d9e26),_0x2f0ecf&&(_0x179560['value']=_0x2f0ecf),_0x2d9e26;

}
}
}
},'removeAttr':function(_0x1a5ed9,_0x230944){
var _0x4b54f3,_0x22cf02=0x0,_0x2b6b82=_0x230944&&_0x230944['match'](_0x54d429);
if(_0x2b6b82&&0x1===_0x1a5ed9['nodeType'])for(;
_0x4b54f3=_0x2b6b82[_0x22cf02++];
)_0x1a5ed9['removeAttribute'](_0x4b54f3);

}
});
_0x5a94c8={
'set':function(_0x218ac2,_0xdd6646,_0x4215cc){
return!0x1===_0xdd6646?_0xddd483['removeAttr'](_0x218ac2,_0x4215cc):_0x218ac2['setAttribute'](_0x4215cc,_0x4215cc),_0x4215cc;

}
};
_0xddd483['each'](_0xddd483['expr']['match']['bool']['source']['match'](/\w+/g),function(_0xa16097,_0x4b9c81){
var _0x2a5d01=_0x3c4c7a[_0x4b9c81]||_0xddd483['find']['attr'];
_0x3c4c7a[_0x4b9c81]=function(_0x39a077,_0xcd5cff,_0x38dde4){
var _0x28617f,_0x5a93de,_0x1d26a6=_0xcd5cff['toLowerCase']();
return _0x38dde4||(_0x5a93de=_0x3c4c7a[_0x1d26a6],_0x3c4c7a[_0x1d26a6]=_0x28617f,_0x28617f=null!=_0x2a5d01(_0x39a077,_0xcd5cff,_0x38dde4)?_0x1d26a6:null,_0x3c4c7a[_0x1d26a6]=_0x5a93de),_0x28617f;

};

});
var _0x36965d=/^(?:input|select|textarea|button)$/i,_0x59ae6b=/^(?:a|area)$/i;
_0xddd483['fn']['extend']({
'prop':function(_0x119a15,_0x18d8fe){
return _0x54940b(this,_0xddd483['prop'],_0x119a15,_0x18d8fe,0x1<arguments['length']);

},'removeProp':function(_0x2d4c60){
return this['each'](function(){
delete this[_0xddd483['propFix'][_0x2d4c60]||_0x2d4c60];

});

}
});
_0xddd483['extend']({
'prop':function(_0x37faa9,_0x43b555,_0x2c3dad){
var _0x26f030,_0x3094e8,_0x9f2ef5=_0x37faa9['nodeType'];
if(0x3!==_0x9f2ef5&&0x8!==_0x9f2ef5&&0x2!==_0x9f2ef5)return 0x1===_0x9f2ef5&&_0xddd483['isXMLDoc'](_0x37faa9)||(_0x43b555=_0xddd483['propFix'][_0x43b555]||_0x43b555,_0x3094e8=_0xddd483['propHooks'][_0x43b555]),void 0x0!==_0x2c3dad?_0x3094e8&&'set'in _0x3094e8&&void 0x0!==(_0x26f030=_0x3094e8['set'](_0x37faa9,_0x2c3dad,_0x43b555))?_0x26f030:_0x37faa9[_0x43b555]=_0x2c3dad:_0x3094e8&&'get'in _0x3094e8&&null!==(_0x26f030=_0x3094e8['get'](_0x37faa9,_0x43b555))?_0x26f030:_0x37faa9[_0x43b555];

},'propHooks':{
'tabIndex':{
'get':function(_0x53d4cc){
var _0x2543aa=_0xddd483['find']['attr'](_0x53d4cc,'tabindex');
return _0x2543aa?parseInt(_0x2543aa,0xa):_0x36965d['test'](_0x53d4cc['nodeName'])||_0x59ae6b['test'](_0x53d4cc['nodeName'])&&_0x53d4cc['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x21fa7c['optSelected']||(_0xddd483['propHooks']['selected']={
'get':function(_0x21e68b){
_0x21e68b=_0x21e68b['parentNode'];
return _0x21e68b&&_0x21e68b['parentNode']&&_0x21e68b['parentNode']['selectedIndex'],null;

},'set':function(_0x2ae4d3){
_0x2ae4d3=_0x2ae4d3['parentNode'];
_0x2ae4d3&&(_0x2ae4d3['selectedIndex'],_0x2ae4d3['parentNode']&&_0x2ae4d3['parentNode']['selectedIndex']);

}
});
_0xddd483['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0xddd483['propFix'][this['toLowerCase']()]=this;

});
_0xddd483['fn']['extend']({
'addClass':function(_0x1a13be){
var _0x590c87,_0x1c6789,_0x3ba1cc,_0x1bbf33,_0x2e4bc8,_0x57e3a7,_0x39beff=0x0;
if(_0xddd483['isFunction'](_0x1a13be))return this['each'](function(_0x1fb04e){
_0xddd483(this)['addClass'](_0x1a13be['call'](this,_0x1fb04e,_0x5e9492(this)));

});
if('string'==typeof _0x1a13be&&_0x1a13be)for(_0x590c87=_0x1a13be['match'](_0x54d429)||[];
_0x1c6789=this[_0x39beff++];
)if(_0x1bbf33=_0x5e9492(_0x1c6789),_0x3ba1cc=0x1===_0x1c6789['nodeType']&&'\x20'+_0x567e97(_0x1bbf33)+'\x20'){
for(_0x57e3a7=0x0;
_0x2e4bc8=_0x590c87[_0x57e3a7++];
)0x0>_0x3ba1cc['indexOf']('\x20'+_0x2e4bc8+'\x20')&&(_0x3ba1cc+=_0x2e4bc8+'\x20');
_0x3ba1cc=_0x567e97(_0x3ba1cc);
_0x1bbf33!==_0x3ba1cc&&_0x1c6789['setAttribute']('class',_0x3ba1cc);

}return this;

},'removeClass':function(_0x8b2de4){
var _0x25ff85,_0x4e9ef8,_0x3ea117,_0x255367,_0x31927c,_0x3ee7f3,_0x4dfab4=0x0;
if(_0xddd483['isFunction'](_0x8b2de4))return this['each'](function(_0x107a7f){
_0xddd483(this)['removeClass'](_0x8b2de4['call'](this,_0x107a7f,_0x5e9492(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x8b2de4&&_0x8b2de4)for(_0x25ff85=_0x8b2de4['match'](_0x54d429)||[];
_0x4e9ef8=this[_0x4dfab4++];
)if(_0x255367=_0x5e9492(_0x4e9ef8),_0x3ea117=0x1===_0x4e9ef8['nodeType']&&'\x20'+_0x567e97(_0x255367)+'\x20'){
for(_0x3ee7f3=0x0;
_0x31927c=_0x25ff85[_0x3ee7f3++];
)for(;
-0x1<_0x3ea117['indexOf']('\x20'+_0x31927c+'\x20');
)_0x3ea117=_0x3ea117['replace']('\x20'+_0x31927c+'\x20','\x20');
_0x3ea117=_0x567e97(_0x3ea117);
_0x255367!==_0x3ea117&&_0x4e9ef8['setAttribute']('class',_0x3ea117);

}return this;

},'toggleClass':function(_0x2ee001,_0x121a54){
var _0x3624fe=typeof _0x2ee001;
return'boolean'==typeof _0x121a54&&'string'===_0x3624fe?_0x121a54?this['addClass'](_0x2ee001):this['removeClass'](_0x2ee001):_0xddd483['isFunction'](_0x2ee001)?this['each'](function(_0x17ba5b){
_0xddd483(this)['toggleClass'](_0x2ee001['call'](this,_0x17ba5b,_0x5e9492(this),_0x121a54),_0x121a54);

}):this['each'](function(){
var _0x1932ef,_0x22e9b0,_0x39772a,_0x4d0a35;
if('string'===_0x3624fe){
_0x22e9b0=0x0;
_0x39772a=_0xddd483(this);
for(_0x4d0a35=_0x2ee001['match'](_0x54d429)||[];
_0x1932ef=_0x4d0a35[_0x22e9b0++];
)_0x39772a['hasClass'](_0x1932ef)?_0x39772a['removeClass'](_0x1932ef):_0x39772a['addClass'](_0x1932ef);

}else void 0x0!==_0x2ee001&&'boolean'!==_0x3624fe||(_0x1932ef=_0x5e9492(this),_0x1932ef&&_0x2f6dfa['set'](this,'__className__',_0x1932ef),this['setAttribute']&&this['setAttribute']('class',_0x1932ef||!0x1===_0x2ee001?'':_0x2f6dfa['get'](this,'__className__')||''));

});

},'hasClass':function(_0xcf735f){
var _0x5cf4bb,_0x1a544d=0x0;
for(_0xcf735f='\x20'+_0xcf735f+'\x20';
_0x5cf4bb=this[_0x1a544d++];
)if(0x1===_0x5cf4bb['nodeType']&&-0x1<('\x20'+_0x567e97(_0x5e9492(_0x5cf4bb))+'\x20')['indexOf'](_0xcf735f))return!0x0;
return!0x1;

}
});
var _0x548ea2=/\r/g;
_0xddd483['fn']['extend']({
'val':function(_0x1557c3){
var _0x74fefc,_0x4d4228,_0x93df71,_0x8b2004=this[0x0];
if(arguments['length'])return _0x93df71=_0xddd483['isFunction'](_0x1557c3),this['each'](function(_0xf9f7e2){
var _0x440fdf;
0x1===this['nodeType']&&(_0x440fdf=_0x93df71?_0x1557c3['call'](this,_0xf9f7e2,_0xddd483(this)['val']()):_0x1557c3,null==_0x440fdf?_0x440fdf='':'number'==typeof _0x440fdf?_0x440fdf+='':Array['isArray'](_0x440fdf)&&(_0x440fdf=_0xddd483['map'](_0x440fdf,function(_0x393e7c){
return null==_0x393e7c?'':_0x393e7c+'';

})),_0x74fefc=_0xddd483['valHooks'][this['type']]||_0xddd483['valHooks'][this['nodeName']['toLowerCase']()],_0x74fefc&&'set'in _0x74fefc&&void 0x0!==_0x74fefc['set'](this,_0x440fdf,'value')||(this['value']=_0x440fdf));

});
if(_0x8b2004)return _0x74fefc=_0xddd483['valHooks'][_0x8b2004['type']]||_0xddd483['valHooks'][_0x8b2004['nodeName']['toLowerCase']()],_0x74fefc&&'get'in _0x74fefc&&void 0x0!==(_0x4d4228=_0x74fefc['get'](_0x8b2004,'value'))?_0x4d4228:(_0x4d4228=_0x8b2004['value'],'string'==typeof _0x4d4228?_0x4d4228['replace'](_0x548ea2,''):null==_0x4d4228?'':_0x4d4228);

}
});
_0xddd483['extend']({
'valHooks':{
'option':{
'get':function(_0x4cb704){
var _0x57c98e=_0xddd483['find']['attr'](_0x4cb704,'value');
return null!=_0x57c98e?_0x57c98e:_0x567e97(_0xddd483['text'](_0x4cb704));

}
},'select':{
'get':function(_0x42b899){
var _0x2c2ca2,_0x138a96,_0x36f534=_0x42b899['options'],_0x2748fd=_0x42b899['selectedIndex'],_0x378296='select-one'===_0x42b899['type'],_0x3f54c2=_0x378296?null:[],_0x3899e9=_0x378296?_0x2748fd+0x1:_0x36f534['length'];
for(_0x138a96=0x0>_0x2748fd?_0x3899e9:_0x378296?_0x2748fd:0x0;
_0x138a96<_0x3899e9;
_0x138a96++)if(_0x2c2ca2=_0x36f534[_0x138a96],(_0x2c2ca2['selected']||_0x138a96===_0x2748fd)&&!_0x2c2ca2['disabled']&&(!_0x2c2ca2['parentNode']['disabled']||!_0x423bc9(_0x2c2ca2['parentNode'],'optgroup'))){
if(_0x42b899=_0xddd483(_0x2c2ca2)['val'](),_0x378296)return _0x42b899;
_0x3f54c2['push'](_0x42b899);

}return _0x3f54c2;

},'set':function(_0x4715f4,_0x1b44f4){
for(var _0x1fef45,_0x167404,_0x3f41ea=_0x4715f4['options'],_0x42078f=_0xddd483['makeArray'](_0x1b44f4),_0x3d3cca=_0x3f41ea['length'];
_0x3d3cca--;
)_0x167404=_0x3f41ea[_0x3d3cca],(_0x167404['selected']=-0x1<_0xddd483['inArray'](_0xddd483['valHooks']['option']['get'](_0x167404),_0x42078f))&&(_0x1fef45=!0x0);
return _0x1fef45||(_0x4715f4['selectedIndex']=-0x1),_0x42078f;

}
}
}
});
_0xddd483['each'](['radio','checkbox'],function(){
_0xddd483['valHooks'][this]={
'set':function(_0x1a8c7f,_0x4a6a5b){
if(Array['isArray'](_0x4a6a5b))return _0x1a8c7f['checked']=-0x1<_0xddd483['inArray'](_0xddd483(_0x1a8c7f)['val'](),_0x4a6a5b);

}
};
_0x21fa7c['checkOn']||(_0xddd483['valHooks'][this]['get']=function(_0x1f9ea0){
return null===_0x1f9ea0['getAttribute']('value')?'on':_0x1f9ea0['value'];

});

});
var _0x4a87ff=/^(?:focusinfocus|focusoutblur)$/;
_0xddd483['extend'](_0xddd483['event'],{
'trigger':function(_0x1e2408,_0x23e30d,_0x176571,_0x4ef127){
var _0x44b490,_0x489f9e,_0x11d05f,_0x7f18e8,_0x5332b1,_0x563a12,_0x1c5365,_0x2ec476=[_0x176571||_0x3f1ff6],_0x1b2072=_0x330dd7['call'](_0x1e2408,'type')?_0x1e2408['type']:_0x1e2408;
_0x44b490=_0x330dd7['call'](_0x1e2408,'namespace')?_0x1e2408['namespace']['split']('.'):[];
if(_0x489f9e=_0x11d05f=_0x176571=_0x176571||_0x3f1ff6,0x3!==_0x176571['nodeType']&&0x8!==_0x176571['nodeType']&&!_0x4a87ff['test'](_0x1b2072+_0xddd483['event']['triggered'])&&(-0x1<_0x1b2072['indexOf']('.')&&(_0x44b490=_0x1b2072['split']('.'),_0x1b2072=_0x44b490['shift'](),_0x44b490['sort']()),_0x5332b1=0x0>_0x1b2072['indexOf'](':')&&'on'+_0x1b2072,_0x1e2408=_0x1e2408[_0xddd483['expando']]?_0x1e2408:new _0xddd483['Event'](_0x1b2072,'object'==typeof _0x1e2408&&_0x1e2408),_0x1e2408['isTrigger']=_0x4ef127?0x2:0x3,_0x1e2408['namespace']=_0x44b490['join']('.'),_0x1e2408['rnamespace']=_0x1e2408['namespace']?RegExp('(^|\x5c.)'+_0x44b490['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x1e2408['result']=void 0x0,_0x1e2408['target']||(_0x1e2408['target']=_0x176571),_0x23e30d=null==_0x23e30d?[_0x1e2408]:_0xddd483['makeArray'](_0x23e30d,[_0x1e2408]),_0x1c5365=_0xddd483['event']['special'][_0x1b2072]||{

},_0x4ef127||!_0x1c5365['trigger']||!0x1!==_0x1c5365['trigger']['apply'](_0x176571,_0x23e30d))){
if(!_0x4ef127&&!_0x1c5365['noBubble']&&!_0xddd483['isWindow'](_0x176571)){
_0x7f18e8=_0x1c5365['delegateType']||_0x1b2072;
for(_0x4a87ff['test'](_0x7f18e8+_0x1b2072)||(_0x489f9e=_0x489f9e['parentNode']);
_0x489f9e;
_0x489f9e=_0x489f9e['parentNode'])_0x2ec476['push'](_0x489f9e),_0x11d05f=_0x489f9e;
_0x11d05f===(_0x176571['ownerDocument']||_0x3f1ff6)&&_0x2ec476['push'](_0x11d05f['defaultView']||_0x11d05f['parentWindow']||_0x342089);

}for(_0x44b490=0x0;
(_0x489f9e=_0x2ec476[_0x44b490++])&&!_0x1e2408['isPropagationStopped']();
)_0x1e2408['type']=0x1<_0x44b490?_0x7f18e8:_0x1c5365['bindType']||_0x1b2072,(_0x563a12=(_0x2f6dfa['get'](_0x489f9e,'events')||{

})[_0x1e2408['type']]&&_0x2f6dfa['get'](_0x489f9e,'handle'))&&_0x563a12['apply'](_0x489f9e,_0x23e30d),(_0x563a12=_0x5332b1&&_0x489f9e[_0x5332b1])&&_0x563a12['apply']&&_0xf7283c(_0x489f9e)&&(_0x1e2408['result']=_0x563a12['apply'](_0x489f9e,_0x23e30d),!0x1===_0x1e2408['result']&&_0x1e2408['preventDefault']());
return _0x1e2408['type']=_0x1b2072,_0x4ef127||_0x1e2408['isDefaultPrevented']()||_0x1c5365['_default']&&!0x1!==_0x1c5365['_default']['apply'](_0x2ec476['pop'](),_0x23e30d)||!_0xf7283c(_0x176571)||_0x5332b1&&_0xddd483['isFunction'](_0x176571[_0x1b2072])&&!_0xddd483['isWindow'](_0x176571)&&(_0x11d05f=_0x176571[_0x5332b1],_0x11d05f&&(_0x176571[_0x5332b1]=null),_0xddd483['event']['triggered']=_0x1b2072,_0x176571[_0x1b2072](),_0xddd483['event']['triggered']=void 0x0,_0x11d05f&&(_0x176571[_0x5332b1]=_0x11d05f)),_0x1e2408['result'];

}
},'simulate':function(_0x3bcf0a,_0x283bbe,_0x4b63a6){
_0x3bcf0a=_0xddd483['extend'](new _0xddd483['Event'](),_0x4b63a6,{
'type':_0x3bcf0a,'isSimulated':!0x0
});
_0xddd483['event']['trigger'](_0x3bcf0a,null,_0x283bbe);

}
});
_0xddd483['fn']['extend']({
'trigger':function(_0x107dea,_0x325810){
return this['each'](function(){
_0xddd483['event']['trigger'](_0x107dea,_0x325810,this);

});

},'triggerHandler':function(_0x2c8191,_0x5bfb93){
var _0x3fbdb5=this[0x0];
if(_0x3fbdb5)return _0xddd483['event']['trigger'](_0x2c8191,_0x5bfb93,_0x3fbdb5,!0x0);

}
});
_0xddd483['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x44f6b9,_0x587b7b){
_0xddd483['fn'][_0x587b7b]=function(_0x5bc1ae,_0x1a1870){
return 0x0<arguments['length']?this['on'](_0x587b7b,null,_0x5bc1ae,_0x1a1870):this['trigger'](_0x587b7b);

};

});
_0xddd483['fn']['extend']({
'hover':function(_0xa19bd9,_0x183716){
return this['mouseenter'](_0xa19bd9)['mouseleave'](_0x183716||_0xa19bd9);

}
});
_0x21fa7c['focusin']='onfocusin'in _0x342089;
_0x21fa7c['focusin']||_0xddd483['each']({
'focus':'focusin','blur':'focusout'
},function(_0x5f103e,_0x54bfe7){
var _0x32e9f7=function(_0x1e1e04){
_0xddd483['event']['simulate'](_0x54bfe7,_0x1e1e04['target'],_0xddd483['event']['fix'](_0x1e1e04));

};
_0xddd483['event']['special'][_0x54bfe7]={
'setup':function(){
var _0x1f902a=this['ownerDocument']||this,_0x5652c0=_0x2f6dfa['access'](_0x1f902a,_0x54bfe7);
_0x5652c0||_0x1f902a['addEventListener'](_0x5f103e,_0x32e9f7,!0x0);
_0x2f6dfa['access'](_0x1f902a,_0x54bfe7,(_0x5652c0||0x0)+0x1);

},'teardown':function(){
var _0x35f22e=this['ownerDocument']||this,_0xb7a82d=_0x2f6dfa['access'](_0x35f22e,_0x54bfe7)-0x1;
_0xb7a82d?_0x2f6dfa['access'](_0x35f22e,_0x54bfe7,_0xb7a82d):(_0x35f22e['removeEventListener'](_0x5f103e,_0x32e9f7,!0x0),_0x2f6dfa['remove'](_0x35f22e,_0x54bfe7));

}
};

});
var _0x477a73=_0x342089['location'],_0xe8d68c=_0xddd483['now'](),_0x225d12=/\?/;
_0xddd483['parseXML']=function(_0x559827){
var _0x312413;
if(!_0x559827||'string'!=typeof _0x559827)return null;
try{
_0x312413=new _0x342089['DOMParser']()['parseFromString'](_0x559827,'text/xml');

}catch(_0xcb19d8){
_0x312413=void 0x0;

}return _0x312413&&!_0x312413['getElementsByTagName']('parsererror')['length']||_0xddd483['error']('Invalid\x20XML:\x20'+_0x559827),_0x312413;

};
var _0x113bfc=/\[\]$/,_0xca4e0f=/\r?\n/g,_0x22f68c=/^(?:submit|button|image|reset|file)$/i,_0x455b95=/^(?:input|select|textarea|keygen)/i;
_0xddd483['param']=function(_0x3d78e8,_0x39cc6f){
var _0x60eb69,_0x3a6168=[],_0x5f474f=function(_0x2ee727,_0x4cbfc1){
var _0x53df07=_0xddd483['isFunction'](_0x4cbfc1)?_0x4cbfc1():_0x4cbfc1;
_0x3a6168[_0x3a6168['length']]=encodeURIComponent(_0x2ee727)+'='+encodeURIComponent(null==_0x53df07?'':_0x53df07);

};
if(Array['isArray'](_0x3d78e8)||_0x3d78e8['jquery']&&!_0xddd483['isPlainObject'](_0x3d78e8))_0xddd483['each'](_0x3d78e8,function(){
_0x5f474f(this['name'],this['value']);

});
else for(_0x60eb69 in _0x3d78e8)_0x3f2959(_0x60eb69,_0x3d78e8[_0x60eb69],_0x39cc6f,_0x5f474f);
return _0x3a6168['join']('&');

};
_0xddd483['fn']['extend']({
'serialize':function(){
return _0xddd483['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x46495d=_0xddd483['prop'](this,'elements');
return _0x46495d?_0xddd483['makeArray'](_0x46495d):this;

})['filter'](function(){
var _0xe8ae3a=this['type'];
return this['name']&&!_0xddd483(this)['is'](':disabled')&&_0x455b95['test'](this['nodeName'])&&!_0x22f68c['test'](_0xe8ae3a)&&(this['checked']||!_0x5d53b5['test'](_0xe8ae3a));

})['map'](function(_0x5cfd34,_0x42cb6a){
var _0x52aa4d=_0xddd483(this)['val']();
return null==_0x52aa4d?null:Array['isArray'](_0x52aa4d)?_0xddd483['map'](_0x52aa4d,function(_0x5925ac){
return{
'name':_0x42cb6a['name'],'value':_0x5925ac['replace'](_0xca4e0f,'\x0d\x0a')
};

}):{
'name':_0x42cb6a['name'],'value':_0x52aa4d['replace'](_0xca4e0f,'\x0d\x0a')
};

})['get']();

}
});
var _0x230c32=/%20/g,_0x170498=/#.*$/,_0x1a4265=/([?&])_=[^&]*/,_0x2e777f=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x4d8059=/^(?:GET|HEAD)$/,_0x43e71f=/^\/\//,_0x59c692={

},_0x2190f4={

},_0x5e5244='*/'['concat']('*'),_0x1855fa=_0x3f1ff6['createElement']('a');
_0x1855fa['href']=_0x477a73['href'];
_0xddd483['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x477a73['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x477a73['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x5e5244,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0xddd483['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x269cec,_0x1f550d){
return _0x1f550d?_0x453866(_0x453866(_0x269cec,_0xddd483['ajaxSettings']),_0x1f550d):_0x453866(_0xddd483['ajaxSettings'],_0x269cec);

},'ajaxPrefilter':_0x1e56ad(_0x59c692),'ajaxTransport':_0x1e56ad(_0x2190f4),'ajax':function(_0x3f5a68,_0x31be4f){
function _0x16bb8b(_0x50fda8,_0x2b33af,_0x4b18ee,_0x4a8398){
var _0xe5abf3,_0x39c9d7,_0x2e2573,_0x546cad,_0x3efb88=_0x2b33af;
if(!_0x4f3134){
_0x4f3134=!0x0;
_0x3630ba&&_0x342089['clearTimeout'](_0x3630ba);
_0x475089=void 0x0;
_0x5d1ca0=_0x4a8398||'';
_0x44af2f['readyState']=0x0<_0x50fda8?0x4:0x0;
_0x4a8398=0xc8<=_0x50fda8&&0x12c>_0x50fda8||0x130===_0x50fda8;
if(_0x4b18ee){
_0x2e2573=_0x5b99c5;
for(var _0x41907f=_0x44af2f,_0x4ad83f,_0x15155c,_0x58130f,_0x5127c9,_0xa6d118=_0x2e2573['contents'],_0x52468d=_0x2e2573['dataTypes'];
'*'===_0x52468d[0x0];
)_0x52468d['shift'](),void 0x0===_0x4ad83f&&(_0x4ad83f=_0x2e2573['mimeType']||_0x41907f['getResponseHeader']('Content-Type'));
if(_0x4ad83f)for(_0x15155c in _0xa6d118)if(_0xa6d118[_0x15155c]&&_0xa6d118[_0x15155c]['test'](_0x4ad83f)){
_0x52468d['unshift'](_0x15155c);
break;

}if(_0x52468d[0x0]in _0x4b18ee)_0x58130f=_0x52468d[0x0];
else{
for(_0x15155c in _0x4b18ee){
if(!_0x52468d[0x0]||_0x2e2573['converters'][_0x15155c+'\x20'+_0x52468d[0x0]]){
_0x58130f=_0x15155c;
break;

}_0x5127c9||(_0x5127c9=_0x15155c);

}_0x58130f=_0x58130f||_0x5127c9;

}_0x2e2573=_0x4b18ee=_0x58130f?(_0x58130f!==_0x52468d[0x0]&&_0x52468d['unshift'](_0x58130f),_0x4b18ee[_0x58130f]):void 0x0;

}var _0x26d35c;
_0x45588f:{
_0x4b18ee=_0x5b99c5;
_0x4ad83f=_0x2e2573;
_0x15155c=_0x44af2f;
_0x58130f=_0x4a8398;
var _0x39d9d4,_0x3154e5,_0x9dfcd2;
_0x2e2573={

};
_0x41907f=_0x4b18ee['dataTypes']['slice']();
if(_0x41907f[0x1])for(_0x39d9d4 in _0x4b18ee['converters'])_0x2e2573[_0x39d9d4['toLowerCase']()]=_0x4b18ee['converters'][_0x39d9d4];
for(_0x5127c9=_0x41907f['shift']();
_0x5127c9;
)if(_0x4b18ee['responseFields'][_0x5127c9]&&(_0x15155c[_0x4b18ee['responseFields'][_0x5127c9]]=_0x4ad83f),!_0x9dfcd2&&_0x58130f&&_0x4b18ee['dataFilter']&&(_0x4ad83f=_0x4b18ee['dataFilter'](_0x4ad83f,_0x4b18ee['dataType'])),_0x9dfcd2=_0x5127c9,_0x5127c9=_0x41907f['shift']())if('*'===_0x5127c9)_0x5127c9=_0x9dfcd2;
else if('*'!==_0x9dfcd2&&_0x9dfcd2!==_0x5127c9){
if(_0x39d9d4=_0x2e2573[_0x9dfcd2+'\x20'+_0x5127c9]||_0x2e2573['*\x20'+_0x5127c9],!_0x39d9d4)for(_0x26d35c in _0x2e2573)if(_0x3154e5=_0x26d35c['split']('\x20'),_0x3154e5[0x1]===_0x5127c9&&(_0x39d9d4=_0x2e2573[_0x9dfcd2+'\x20'+_0x3154e5[0x0]]||_0x2e2573['*\x20'+_0x3154e5[0x0]])){
!0x0===_0x39d9d4?_0x39d9d4=_0x2e2573[_0x26d35c]:!0x0!==_0x2e2573[_0x26d35c]&&(_0x5127c9=_0x3154e5[0x0],_0x41907f['unshift'](_0x3154e5[0x1]));
break;

}if(!0x0!==_0x39d9d4)if(_0x39d9d4&&_0x4b18ee['throws'])_0x4ad83f=_0x39d9d4(_0x4ad83f);
else try{
_0x4ad83f=_0x39d9d4(_0x4ad83f);

}catch(_0x51a96f){
_0x26d35c={
'state':'parsererror','error':_0x39d9d4?_0x51a96f:'No\x20conversion\x20from\x20'+_0x9dfcd2+'\x20to\x20'+_0x5127c9
};
break _0x45588f;

}
}_0x26d35c={
'state':'success','data':_0x4ad83f
};

}_0x2e2573=_0x26d35c;
_0x4a8398?(_0x5b99c5['ifModified']&&(_0x546cad=_0x44af2f['getResponseHeader']('Last-Modified'),_0x546cad&&(_0xddd483['lastModified'][_0x3109b2]=_0x546cad),_0x546cad=_0x44af2f['getResponseHeader']('etag'),_0x546cad&&(_0xddd483['etag'][_0x3109b2]=_0x546cad)),0xcc===_0x50fda8||'HEAD'===_0x5b99c5['type']?_0x3efb88='nocontent':0x130===_0x50fda8?_0x3efb88='notmodified':(_0x3efb88=_0x2e2573['state'],_0xe5abf3=_0x2e2573['data'],_0x39c9d7=_0x2e2573['error'],_0x4a8398=!_0x39c9d7)):(_0x39c9d7=_0x3efb88,!_0x50fda8&&_0x3efb88||(_0x3efb88='error',0x0>_0x50fda8&&(_0x50fda8=0x0)));
_0x44af2f['status']=_0x50fda8;
_0x44af2f['statusText']=(_0x2b33af||_0x3efb88)+'';
_0x4a8398?_0x2bfd71['resolveWith'](_0xc76482,[_0xe5abf3,_0x3efb88,_0x44af2f]):_0x2bfd71['rejectWith'](_0xc76482,[_0x44af2f,_0x3efb88,_0x39c9d7]);
_0x44af2f['statusCode'](_0x17bc27);
_0x17bc27=void 0x0;
_0x16e555&&_0xe275a4['trigger'](_0x4a8398?'ajaxSuccess':'ajaxError',[_0x44af2f,_0x5b99c5,_0x4a8398?_0xe5abf3:_0x39c9d7]);
_0x487932['fireWith'](_0xc76482,[_0x44af2f,_0x3efb88]);
_0x16e555&&(_0xe275a4['trigger']('ajaxComplete',[_0x44af2f,_0x5b99c5]),--_0xddd483['active']||_0xddd483['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x3f5a68&&(_0x31be4f=_0x3f5a68,_0x3f5a68=void 0x0);
_0x31be4f=_0x31be4f||{

};
var _0x475089,_0x3109b2,_0x5d1ca0,_0x4cff6c,_0x3630ba,_0x481086,_0x4f3134,_0x16e555,_0x377d65,_0x596c2b,_0x5b99c5=_0xddd483['ajaxSetup']({

},_0x31be4f),_0xc76482=_0x5b99c5['context']||_0x5b99c5,_0xe275a4=_0x5b99c5['context']&&(_0xc76482['nodeType']||_0xc76482['jquery'])?_0xddd483(_0xc76482):_0xddd483['event'],_0x2bfd71=_0xddd483['Deferred'](),_0x487932=_0xddd483['Callbacks']('once\x20memory'),_0x17bc27=_0x5b99c5['statusCode']||{

},_0x282c4f={

},_0x4ac57f={

},_0x2e4340='canceled',_0x44af2f={
'readyState':0x0,'getResponseHeader':function(_0x3cef39){
var _0x41a0f8;
if(_0x4f3134){
if(!_0x4cff6c)for(_0x4cff6c={

};
_0x41a0f8=_0x2e777f['exec'](_0x5d1ca0);
)_0x4cff6c[_0x41a0f8[0x1]['toLowerCase']()]=_0x41a0f8[0x2];
_0x41a0f8=_0x4cff6c[_0x3cef39['toLowerCase']()];

}return null==_0x41a0f8?null:_0x41a0f8;

},'getAllResponseHeaders':function(){
return _0x4f3134?_0x5d1ca0:null;

},'setRequestHeader':function(_0x172d59,_0x3cc5a1){
return null==_0x4f3134&&(_0x172d59=_0x4ac57f[_0x172d59['toLowerCase']()]=_0x4ac57f[_0x172d59['toLowerCase']()]||_0x172d59,_0x282c4f[_0x172d59]=_0x3cc5a1),this;

},'overrideMimeType':function(_0x6394a7){
return null==_0x4f3134&&(_0x5b99c5['mimeType']=_0x6394a7),this;

},'statusCode':function(_0x51bf14){
var _0x4225a3;
if(_0x51bf14)if(_0x4f3134)_0x44af2f['always'](_0x51bf14[_0x44af2f['status']]);
else for(_0x4225a3 in _0x51bf14)_0x17bc27[_0x4225a3]=[_0x17bc27[_0x4225a3],_0x51bf14[_0x4225a3]];
return this;

},'abort':function(_0x1a7acc){
_0x1a7acc=_0x1a7acc||_0x2e4340;
return _0x475089&&_0x475089['abort'](_0x1a7acc),_0x16bb8b(0x0,_0x1a7acc),this;

}
};
if(_0x2bfd71['promise'](_0x44af2f),_0x5b99c5['url']=((_0x3f5a68||_0x5b99c5['url']||_0x477a73['href'])+'')['replace'](_0x43e71f,_0x477a73['protocol']+'//'),_0x5b99c5['type']=_0x31be4f['method']||_0x31be4f['type']||_0x5b99c5['method']||_0x5b99c5['type'],_0x5b99c5['dataTypes']=(_0x5b99c5['dataType']||'*')['toLowerCase']()['match'](_0x54d429)||[''],null==_0x5b99c5['crossDomain']){
_0x481086=_0x3f1ff6['createElement']('a');
try{
_0x481086['href']=_0x5b99c5['url'],_0x481086['href']=_0x481086['href'],_0x5b99c5['crossDomain']=_0x1855fa['protocol']+'//'+_0x1855fa['host']!=_0x481086['protocol']+'//'+_0x481086['host'];

}catch(_0x3c3d23){
_0x5b99c5['crossDomain']=!0x0;

}
}if(_0x5b99c5['data']&&_0x5b99c5['processData']&&'string'!=typeof _0x5b99c5['data']&&(_0x5b99c5['data']=_0xddd483['param'](_0x5b99c5['data'],_0x5b99c5['traditional'])),_0x1d510c(_0x59c692,_0x5b99c5,_0x31be4f,_0x44af2f),_0x4f3134)return _0x44af2f;
(_0x16e555=_0xddd483['event']&&_0x5b99c5['global'])&&0x0===_0xddd483['active']++&&_0xddd483['event']['trigger']('ajaxStart');
_0x5b99c5['type']=_0x5b99c5['type']['toUpperCase']();
_0x5b99c5['hasContent']=!_0x4d8059['test'](_0x5b99c5['type']);
_0x3109b2=_0x5b99c5['url']['replace'](_0x170498,'');
_0x5b99c5['hasContent']?_0x5b99c5['data']&&_0x5b99c5['processData']&&0x0===(_0x5b99c5['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x5b99c5['data']=_0x5b99c5['data']['replace'](_0x230c32,'+')):(_0x596c2b=_0x5b99c5['url']['slice'](_0x3109b2['length']),_0x5b99c5['data']&&(_0x3109b2+=(_0x225d12['test'](_0x3109b2)?'&':'?')+_0x5b99c5['data'],delete _0x5b99c5['data']),!0x1===_0x5b99c5['cache']&&(_0x3109b2=_0x3109b2['replace'](_0x1a4265,'$1'),_0x596c2b=(_0x225d12['test'](_0x3109b2)?'&':'?')+'_='+_0xe8d68c++ +_0x596c2b),_0x5b99c5['url']=_0x3109b2+_0x596c2b);
_0x5b99c5['ifModified']&&(_0xddd483['lastModified'][_0x3109b2]&&_0x44af2f['setRequestHeader']('If-Modified-Since',_0xddd483['lastModified'][_0x3109b2]),_0xddd483['etag'][_0x3109b2]&&_0x44af2f['setRequestHeader']('If-None-Match',_0xddd483['etag'][_0x3109b2]));
(_0x5b99c5['data']&&_0x5b99c5['hasContent']&&!0x1!==_0x5b99c5['contentType']||_0x31be4f['contentType'])&&_0x44af2f['setRequestHeader']('Content-Type',_0x5b99c5['contentType']);
_0x44af2f['setRequestHeader']('Accept',_0x5b99c5['dataTypes'][0x0]&&_0x5b99c5['accepts'][_0x5b99c5['dataTypes'][0x0]]?_0x5b99c5['accepts'][_0x5b99c5['dataTypes'][0x0]]+('*'!==_0x5b99c5['dataTypes'][0x0]?',\x20'+_0x5e5244+';
\x20q=0.01':''):_0x5b99c5['accepts']['*']);
for(_0x377d65 in _0x5b99c5['headers'])_0x44af2f['setRequestHeader'](_0x377d65,_0x5b99c5['headers'][_0x377d65]);
if(_0x5b99c5['beforeSend']&&(!0x1===_0x5b99c5['beforeSend']['call'](_0xc76482,_0x44af2f,_0x5b99c5)||_0x4f3134))return _0x44af2f['abort']();
if(_0x2e4340='abort',_0x487932['add'](_0x5b99c5['complete']),_0x44af2f['done'](_0x5b99c5['success']),_0x44af2f['fail'](_0x5b99c5['error']),_0x475089=_0x1d510c(_0x2190f4,_0x5b99c5,_0x31be4f,_0x44af2f)){
if(_0x44af2f['readyState']=0x1,_0x16e555&&_0xe275a4['trigger']('ajaxSend',[_0x44af2f,_0x5b99c5]),_0x4f3134)return _0x44af2f;
_0x5b99c5['async']&&0x0<_0x5b99c5['timeout']&&(_0x3630ba=_0x342089['setTimeout'](function(){
_0x44af2f['abort']('timeout');

},_0x5b99c5['timeout']));
try{
_0x4f3134=!0x1,_0x475089['send'](_0x282c4f,_0x16bb8b);

}catch(_0x5b89d5){
if(_0x4f3134)throw _0x5b89d5;
_0x16bb8b(-0x1,_0x5b89d5);

}
}else _0x16bb8b(-0x1,'No\x20Transport');
return _0x44af2f;

},'getJSON':function(_0x2c79a0,_0xf70f28,_0x3a0904){
return _0xddd483['get'](_0x2c79a0,_0xf70f28,_0x3a0904,'json');

},'getScript':function(_0x254cea,_0x335dc1){
return _0xddd483['get'](_0x254cea,void 0x0,_0x335dc1,'script');

}
});
_0xddd483['each'](['get','post'],function(_0xf440c3,_0x3b9a86){
_0xddd483[_0x3b9a86]=function(_0x1e8c9b,_0x3a6a31,_0x46bfd7,_0xbda59){
return _0xddd483['isFunction'](_0x3a6a31)&&(_0xbda59=_0xbda59||_0x46bfd7,_0x46bfd7=_0x3a6a31,_0x3a6a31=void 0x0),_0xddd483['ajax'](_0xddd483['extend']({
'url':_0x1e8c9b,'type':_0x3b9a86,'dataType':_0xbda59,'data':_0x3a6a31,'success':_0x46bfd7
},_0xddd483['isPlainObject'](_0x1e8c9b)&&_0x1e8c9b));

};

});
_0xddd483['_evalUrl']=function(_0x54726e){
return _0xddd483['ajax']({
'url':_0x54726e,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0xddd483['fn']['extend']({
'wrapAll':function(_0x316847){
var _0x26648a;
return this[0x0]&&(_0xddd483['isFunction'](_0x316847)&&(_0x316847=_0x316847['call'](this[0x0])),_0x26648a=_0xddd483(_0x316847,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x26648a['insertBefore'](this[0x0]),_0x26648a['map'](function(){
for(var _0x1cf640=this;
_0x1cf640['firstElementChild'];
)_0x1cf640=_0x1cf640['firstElementChild'];
return _0x1cf640;

})['append'](this)),this;

},'wrapInner':function(_0x3c50fa){
return _0xddd483['isFunction'](_0x3c50fa)?this['each'](function(_0x2935f9){
_0xddd483(this)['wrapInner'](_0x3c50fa['call'](this,_0x2935f9));

}):this['each'](function(){
var _0x68f84d=_0xddd483(this),_0x8e9d01=_0x68f84d['contents']();
_0x8e9d01['length']?_0x8e9d01['wrapAll'](_0x3c50fa):_0x68f84d['append'](_0x3c50fa);

});

},'wrap':function(_0x3abbf0){
var _0xf6c05a=_0xddd483['isFunction'](_0x3abbf0);
return this['each'](function(_0x60f821){
_0xddd483(this)['wrapAll'](_0xf6c05a?_0x3abbf0['call'](this,_0x60f821):_0x3abbf0);

});

},'unwrap':function(_0x300e14){
return this['parent'](_0x300e14)['not']('body')['each'](function(){
_0xddd483(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0xddd483['expr']['pseudos']['hidden']=function(_0x1c25dd){
return!_0xddd483['expr']['pseudos']['visible'](_0x1c25dd);

};
_0xddd483['expr']['pseudos']['visible']=function(_0x490ea7){
return!(!_0x490ea7['offsetWidth']&&!_0x490ea7['offsetHeight']&&!_0x490ea7['getClientRects']()['length']);

};
_0xddd483['ajaxSettings']['xhr']=function(){
try{
return new _0x342089['XMLHttpRequest']();

}catch(_0x28bd51){

}
};
var _0x2cec5f={
'0':0xc8,1223:0xcc
},_0x44786d=_0xddd483['ajaxSettings']['xhr']();
_0x21fa7c['cors']=!!_0x44786d&&'withCredentials'in _0x44786d;
_0x21fa7c['ajax']=_0x44786d=!!_0x44786d;
_0xddd483['ajaxTransport'](function(_0x1e5c07){
var _0x3d6fab,_0x2b60d8;
if(_0x21fa7c['cors']||_0x44786d&&!_0x1e5c07['crossDomain'])return{
'send':function(_0xad34f0,_0x21c06b){
var _0x3ba8d6,_0x38d467=_0x1e5c07['xhr']();
if(_0x38d467['open'](_0x1e5c07['type'],_0x1e5c07['url'],_0x1e5c07['async'],_0x1e5c07['username'],_0x1e5c07['password']),_0x1e5c07['xhrFields'])for(_0x3ba8d6 in _0x1e5c07['xhrFields'])_0x38d467[_0x3ba8d6]=_0x1e5c07['xhrFields'][_0x3ba8d6];
_0x1e5c07['mimeType']&&_0x38d467['overrideMimeType']&&_0x38d467['overrideMimeType'](_0x1e5c07['mimeType']);
_0x1e5c07['crossDomain']||_0xad34f0['X-Requested-With']||(_0xad34f0['X-Requested-With']='XMLHttpRequest');
for(_0x3ba8d6 in _0xad34f0)_0x38d467['setRequestHeader'](_0x3ba8d6,_0xad34f0[_0x3ba8d6]);
_0x3d6fab=function(_0x1e52a7){
return function(){
_0x3d6fab&&(_0x3d6fab=_0x2b60d8=_0x38d467['onload']=_0x38d467['onerror']=_0x38d467['onabort']=_0x38d467['onreadystatechange']=null,'abort'===_0x1e52a7?_0x38d467['abort']():'error'===_0x1e52a7?'number'!=typeof _0x38d467['status']?_0x21c06b(0x0,'error'):_0x21c06b(_0x38d467['status'],_0x38d467['statusText']):_0x21c06b(_0x2cec5f[_0x38d467['status']]||_0x38d467['status'],_0x38d467['statusText'],'text'!==(_0x38d467['responseType']||'text')||'string'!=typeof _0x38d467['responseText']?{
'binary':_0x38d467['response']
}:{
'text':_0x38d467['responseText']
},_0x38d467['getAllResponseHeaders']()));

};

};
_0x38d467['onload']=_0x3d6fab();
_0x2b60d8=_0x38d467['onerror']=_0x3d6fab('error');
void 0x0!==_0x38d467['onabort']?_0x38d467['onabort']=_0x2b60d8:_0x38d467['onreadystatechange']=function(){
0x4===_0x38d467['readyState']&&_0x342089['setTimeout'](function(){
_0x3d6fab&&_0x2b60d8();

});

};
_0x3d6fab=_0x3d6fab('abort');
try{
_0x38d467['send'](_0x1e5c07['hasContent']&&_0x1e5c07['data']||null);

}catch(_0x2a06c8){
if(_0x3d6fab)throw _0x2a06c8;

}
},'abort':function(){
_0x3d6fab&&_0x3d6fab();

}
};

});
_0xddd483['ajaxPrefilter'](function(_0x1b3e1e){
_0x1b3e1e['crossDomain']&&(_0x1b3e1e['contents']['script']=!0x1);

});
_0xddd483['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x2f97fe){
return _0xddd483['globalEval'](_0x2f97fe),_0x2f97fe;

}
}
});
_0xddd483['ajaxPrefilter']('script',function(_0x17004f){
void 0x0===_0x17004f['cache']&&(_0x17004f['cache']=!0x1);
_0x17004f['crossDomain']&&(_0x17004f['type']='GET');

});
_0xddd483['ajaxTransport']('script',function(_0x26b659){
if(_0x26b659['crossDomain']){
var _0x3c9cd1,_0x15bbd7;
return{
'send':function(_0x1eccba,_0x5d1393){
_0x3c9cd1=_0xddd483('<script>')['prop']({
'charset':_0x26b659['scriptCharset'],'src':_0x26b659['url']
})['on']('load\x20error',_0x15bbd7=function(_0x2cab8c){
_0x3c9cd1['remove']();
_0x15bbd7=null;
_0x2cab8c&&_0x5d1393('error'===_0x2cab8c['type']?0x194:0xc8,_0x2cab8c['type']);

});
_0x3f1ff6['head']['appendChild'](_0x3c9cd1[0x0]);

},'abort':function(){
_0x15bbd7&&_0x15bbd7();

}
};

}
});
var _0x27d722=[],_0x56d911=/(=)\?(?=&|$)|\?\?/;
_0xddd483['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x47e35e=_0x27d722['pop']()||_0xddd483['expando']+'_'+_0xe8d68c++;
return this[_0x47e35e]=!0x0,_0x47e35e;

}
});
_0xddd483['ajaxPrefilter']('json\x20jsonp',function(_0x271a79,_0x591d45,_0x309395){
var _0x106e52,_0xf7b241,_0x5abcf1,_0x5de487=!0x1!==_0x271a79['jsonp']&&(_0x56d911['test'](_0x271a79['url'])?'url':'string'==typeof _0x271a79['data']&&0x0===(_0x271a79['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x56d911['test'](_0x271a79['data'])&&'data');
if(_0x5de487||'jsonp'===_0x271a79['dataTypes'][0x0])return _0x106e52=_0x271a79['jsonpCallback']=_0xddd483['isFunction'](_0x271a79['jsonpCallback'])?_0x271a79['jsonpCallback']():_0x271a79['jsonpCallback'],_0x5de487?_0x271a79[_0x5de487]=_0x271a79[_0x5de487]['replace'](_0x56d911,'$1'+_0x106e52):!0x1!==_0x271a79['jsonp']&&(_0x271a79['url']+=(_0x225d12['test'](_0x271a79['url'])?'&':'?')+_0x271a79['jsonp']+'='+_0x106e52),_0x271a79['converters']['script\x20json']=function(){
return _0x5abcf1||_0xddd483['error'](_0x106e52+'\x20was\x20not\x20called'),_0x5abcf1[0x0];

},_0x271a79['dataTypes'][0x0]='json',_0xf7b241=_0x342089[_0x106e52],_0x342089[_0x106e52]=function(){
_0x5abcf1=arguments;

},_0x309395['always'](function(){
void 0x0===_0xf7b241?_0xddd483(_0x342089)['removeProp'](_0x106e52):_0x342089[_0x106e52]=_0xf7b241;
_0x271a79[_0x106e52]&&(_0x271a79['jsonpCallback']=_0x591d45['jsonpCallback'],_0x27d722['push'](_0x106e52));
_0x5abcf1&&_0xddd483['isFunction'](_0xf7b241)&&_0xf7b241(_0x5abcf1[0x0]);
_0x5abcf1=_0xf7b241=void 0x0;

}),'script';

});
var _0x4ef8b4=_0x21fa7c,_0xff57b,_0x1f4478=_0x3f1ff6['implementation']['createHTMLDocument']('')['body'];
_0xff57b=(_0x1f4478['innerHTML']='<form></form><form></form>',0x2===_0x1f4478['childNodes']['length']);
_0x4ef8b4['createHTMLDocument']=_0xff57b;
_0xddd483['parseHTML']=function(_0x4331d7,_0x192aa4,_0x2e2a28){
if('string'!=typeof _0x4331d7)return[];
'boolean'==typeof _0x192aa4&&(_0x2e2a28=_0x192aa4,_0x192aa4=!0x1);
var _0x1ace97,_0x106811,_0x5cc538;
return _0x192aa4||(_0x21fa7c['createHTMLDocument']?(_0x192aa4=_0x3f1ff6['implementation']['createHTMLDocument'](''),_0x1ace97=_0x192aa4['createElement']('base'),_0x1ace97['href']=_0x3f1ff6['location']['href'],_0x192aa4['head']['appendChild'](_0x1ace97)):_0x192aa4=_0x3f1ff6),_0x106811=_0x3a65cf['exec'](_0x4331d7),_0x5cc538=!_0x2e2a28&&[],_0x106811?[_0x192aa4['createElement'](_0x106811[0x1])]:(_0x106811=_0x1d791c([_0x4331d7],_0x192aa4,_0x5cc538),_0x5cc538&&_0x5cc538['length']&&_0xddd483(_0x5cc538)['remove'](),_0xddd483['merge']([],_0x106811['childNodes']));

};
_0xddd483['fn']['load']=function(_0x203b3d,_0xe11726,_0x3340a3){
var _0x3ecdbc,_0x5cd81f,_0x27c521,_0x1b5f53=this,_0xc3e537=_0x203b3d['indexOf']('\x20');
return-0x1<_0xc3e537&&(_0x3ecdbc=_0x567e97(_0x203b3d['slice'](_0xc3e537)),_0x203b3d=_0x203b3d['slice'](0x0,_0xc3e537)),_0xddd483['isFunction'](_0xe11726)?(_0x3340a3=_0xe11726,_0xe11726=void 0x0):_0xe11726&&'object'==typeof _0xe11726&&(_0x5cd81f='POST'),0x0<_0x1b5f53['length']&&_0xddd483['ajax']({
'url':_0x203b3d,'type':_0x5cd81f||'GET','dataType':'html','data':_0xe11726
})['done'](function(_0x324535){
_0x27c521=arguments;
_0x1b5f53['html'](_0x3ecdbc?_0xddd483('<div>')['append'](_0xddd483['parseHTML'](_0x324535))['find'](_0x3ecdbc):_0x324535);

})['always'](_0x3340a3&&function(_0x18c5df,_0x10420b){
_0x1b5f53['each'](function(){
_0x3340a3['apply'](this,_0x27c521||[_0x18c5df['responseText'],_0x10420b,_0x18c5df]);

});

}),this;

};
_0xddd483['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x3fabfc,_0x1c17db){
_0xddd483['fn'][_0x1c17db]=function(_0x5870d9){
return this['on'](_0x1c17db,_0x5870d9);

};

});
_0xddd483['expr']['pseudos']['animated']=function(_0x4d63f6){
return _0xddd483['grep'](_0xddd483['timers'],function(_0x535bae){
return _0x4d63f6===_0x535bae['elem'];

})['length'];

};
_0xddd483['offset']={
'setOffset':function(_0x3da1c0,_0x5d7c90,_0x4fe0e8){
var _0x44a25e,_0x507cb4,_0x8f8be,_0x37d069,_0x716070,_0x399a75,_0x450927=_0xddd483['css'](_0x3da1c0,'position'),_0x5b881c=_0xddd483(_0x3da1c0),_0x23c564={

};
'static'===_0x450927&&(_0x3da1c0['style']['position']='relative');
_0x716070=_0x5b881c['offset']();
_0x8f8be=_0xddd483['css'](_0x3da1c0,'top');
_0x399a75=_0xddd483['css'](_0x3da1c0,'left');
('absolute'===_0x450927||'fixed'===_0x450927)&&-0x1<(_0x8f8be+_0x399a75)['indexOf']('auto')?(_0x44a25e=_0x5b881c['position'](),_0x37d069=_0x44a25e['top'],_0x507cb4=_0x44a25e['left']):(_0x37d069=parseFloat(_0x8f8be)||0x0,_0x507cb4=parseFloat(_0x399a75)||0x0);
_0xddd483['isFunction'](_0x5d7c90)&&(_0x5d7c90=_0x5d7c90['call'](_0x3da1c0,_0x4fe0e8,_0xddd483['extend']({

},_0x716070)));
null!=_0x5d7c90['top']&&(_0x23c564['top']=_0x5d7c90['top']-_0x716070['top']+_0x37d069);
null!=_0x5d7c90['left']&&(_0x23c564['left']=_0x5d7c90['left']-_0x716070['left']+_0x507cb4);
'using'in _0x5d7c90?_0x5d7c90['using']['call'](_0x3da1c0,_0x23c564):_0x5b881c['css'](_0x23c564);

}
};
_0xddd483['fn']['extend']({
'offset':function(_0x3d9d45){
if(arguments['length'])return void 0x0===_0x3d9d45?this:this['each'](function(_0x275251){
_0xddd483['offset']['setOffset'](this,_0x3d9d45,_0x275251);

});
var _0x2c8298,_0x367938,_0x26eb1a,_0x34880c,_0xc7b435=this[0x0];
if(_0xc7b435)return _0xc7b435['getClientRects']()['length']?(_0x26eb1a=_0xc7b435['getBoundingClientRect'](),_0x2c8298=_0xc7b435['ownerDocument'],_0x367938=_0x2c8298['documentElement'],_0x34880c=_0x2c8298['defaultView'],{
'top':_0x26eb1a['top']+_0x34880c['pageYOffset']-_0x367938['clientTop'],'left':_0x26eb1a['left']+_0x34880c['pageXOffset']-_0x367938['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0xdf2840,_0x17ae4f,_0x16c9ed=this[0x0],_0x8d7c56={
'top':0x0,'left':0x0
};
return'fixed'===_0xddd483['css'](_0x16c9ed,'position')?_0x17ae4f=_0x16c9ed['getBoundingClientRect']():(_0xdf2840=this['offsetParent'](),_0x17ae4f=this['offset'](),_0x423bc9(_0xdf2840[0x0],'html')||(_0x8d7c56=_0xdf2840['offset']()),_0x8d7c56={
'top':_0x8d7c56['top']+_0xddd483['css'](_0xdf2840[0x0],'borderTopWidth',!0x0),'left':_0x8d7c56['left']+_0xddd483['css'](_0xdf2840[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x17ae4f['top']-_0x8d7c56['top']-_0xddd483['css'](_0x16c9ed,'marginTop',!0x0),'left':_0x17ae4f['left']-_0x8d7c56['left']-_0xddd483['css'](_0x16c9ed,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x4e3bb1=this['offsetParent'];
_0x4e3bb1&&'static'===_0xddd483['css'](_0x4e3bb1,'position');
)_0x4e3bb1=_0x4e3bb1['offsetParent'];
return _0x4e3bb1||_0x342457;

});

}
});
_0xddd483['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x26d96b,_0x3c79be){
var _0x4733d9='pageYOffset'===_0x3c79be;
_0xddd483['fn'][_0x26d96b]=function(_0x43450c){
return _0x54940b(this,function(_0x5d6802,_0x8f316,_0x10df5d){
var _0x4c5914;
return _0xddd483['isWindow'](_0x5d6802)?_0x4c5914=_0x5d6802:0x9===_0x5d6802['nodeType']&&(_0x4c5914=_0x5d6802['defaultView']),void 0x0===_0x10df5d?_0x4c5914?_0x4c5914[_0x3c79be]:_0x5d6802[_0x8f316]:void(_0x4c5914?_0x4c5914['scrollTo'](_0x4733d9?_0x4c5914['pageXOffset']:_0x10df5d,_0x4733d9?_0x10df5d:_0x4c5914['pageYOffset']):_0x5d6802[_0x8f316]=_0x10df5d);

},_0x26d96b,_0x43450c,arguments['length']);

};

});
_0xddd483['each'](['top','left'],function(_0x12b3f6,_0x3521f5){
_0xddd483['cssHooks'][_0x3521f5]=_0x18d474(_0x21fa7c['pixelPosition'],function(_0x1ad9c2,_0x3c042e){
if(_0x3c042e)return _0x3c042e=_0x42cf50(_0x1ad9c2,_0x3521f5),_0x5d5c20['test'](_0x3c042e)?_0xddd483(_0x1ad9c2)['position']()[_0x3521f5]+'px':_0x3c042e;

});

});
_0xddd483['each']({
'Height':'height','Width':'width'
},function(_0xf149f7,_0x4528d9){
_0xddd483['each']({
'padding':'inner'+_0xf149f7,'content':_0x4528d9,'':'outer'+_0xf149f7
},function(_0x420ceb,_0x4403ee){
_0xddd483['fn'][_0x4403ee]=function(_0x4f8ac4,_0x31b773){
var _0x1e4289=arguments['length']&&(_0x420ceb||'boolean'!=typeof _0x4f8ac4),_0x59b499=_0x420ceb||(!0x0===_0x4f8ac4||!0x0===_0x31b773?'margin':'border');
return _0x54940b(this,function(_0x1ebcc,_0x567128,_0x299c51){
var _0x47bac7;
return _0xddd483['isWindow'](_0x1ebcc)?0x0===_0x4403ee['indexOf']('outer')?_0x1ebcc['inner'+_0xf149f7]:_0x1ebcc['document']['documentElement']['client'+_0xf149f7]:0x9===_0x1ebcc['nodeType']?(_0x47bac7=_0x1ebcc['documentElement'],Math['max'](_0x1ebcc['body']['scroll'+_0xf149f7],_0x47bac7['scroll'+_0xf149f7],_0x1ebcc['body']['offset'+_0xf149f7],_0x47bac7['offset'+_0xf149f7],_0x47bac7['client'+_0xf149f7])):void 0x0===_0x299c51?_0xddd483['css'](_0x1ebcc,_0x567128,_0x59b499):_0xddd483['style'](_0x1ebcc,_0x567128,_0x299c51,_0x59b499);

},_0x4528d9,_0x1e4289?_0x4f8ac4:void 0x0,_0x1e4289);

};

});

});
_0xddd483['fn']['extend']({
'bind':function(_0x1568df,_0x9ee4b2,_0x3ffd2e){
return this['on'](_0x1568df,null,_0x9ee4b2,_0x3ffd2e);

},'unbind':function(_0x3519c2,_0x38898c){
return this['off'](_0x3519c2,null,_0x38898c);

},'delegate':function(_0xdb5aaa,_0xb5673,_0x388d71,_0x1abb76){
return this['on'](_0xb5673,_0xdb5aaa,_0x388d71,_0x1abb76);

},'undelegate':function(_0xebdf2e,_0x4eb89d,_0x45acbe){
return 0x1===arguments['length']?this['off'](_0xebdf2e,'**'):this['off'](_0x4eb89d,_0xebdf2e||'**',_0x45acbe);

}
});
_0xddd483['holdReady']=function(_0x102a83){
_0x102a83?_0xddd483['readyWait']++:_0xddd483['ready'](!0x0);

};
_0xddd483['isArray']=Array['isArray'];
_0xddd483['parseJSON']=JSON['parse'];
_0xddd483['nodeName']=_0x423bc9;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0xddd483;

});
var _0x3fbff2=_0x342089['jQuery'],_0x226ec2=_0x342089['$'];
return _0xddd483['noConflict']=function(_0x5e8636){
return _0x342089['$']===_0xddd483&&(_0x342089['$']=_0x226ec2),_0x5e8636&&_0x342089['jQuery']===_0xddd483&&(_0x342089['jQuery']=_0x3fbff2),_0xddd483;

},_0x102d07||(_0x342089['jQuery']=_0x342089['$']=_0xddd483),_0xddd483;

});
function getInternetExplorerVersion(){
var _0x167ff3=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x167ff3=parseFloat(RegExp['$1']));
return _0x167ff3;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x9c2f98){
for(var _0xc5e300=window['location']['search']['substring'](0x1)['split']('&'),_0x566dd0=0x0;
_0x566dd0<_0xc5e300['length'];
_0x566dd0++){
var _0x4c9f35=_0xc5e300[_0x566dd0]['match'](/([^=]+?)=(.+)/);
if(_0x4c9f35&&decodeURIComponent(_0x4c9f35[0x1])==_0x9c2f98)return decodeURIComponent(_0x4c9f35[0x2]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x7869a6,_0x5ca9e4){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x5ca9e4||null;
this['settings']={

};
for(var _0x1edf8e in this['defaults'])this['settings'][_0x1edf8e]=this['defaults'][_0x1edf8e];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x7869a6))for(var _0x430e74 in _0x7869a6)this['settings'][_0x430e74]=_0x7869a6[_0x430e74];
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
var _0x30be9e=this,_0x4d1e63=this['settings'],_0x19f7b0={

},_0x2ae52e;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x19f7b0=jukebox['Manager']['features']);
if(!0x0===_0x19f7b0['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x4a2f8c=function(_0x23d814){
_0x30be9e['__addToManager'](_0x23d814);

};
this['context']['addEventListener']('canplaythrough',_0x4a2f8c,!0x0);
window['setTimeout'](function(){
_0x30be9e['context']['removeEventListener']('canplaythrough',_0x4a2f8c,!0x0);
_0x4a2f8c('timeout');

},_0x4d1e63['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x2ae52e in this['HTML5API'])this[_0x2ae52e]=this['HTML5API'][_0x2ae52e];
0x1<_0x19f7b0['channels']?!0x0===_0x4d1e63['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x4d1e63['spritemap'][_0x4d1e63['autoplay']]&&this['play'](_0x4d1e63['autoplay']):0x1===_0x19f7b0['channels']&&void 0x0!==_0x4d1e63['spritemap'][_0x4d1e63['autoplay']]&&(this['backgroundMusic']=_0x4d1e63['spritemap'][_0x4d1e63['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x4d1e63['autoplay']));
0x1==_0x19f7b0['channels']&&!0x0!==_0x4d1e63['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x30be9e['isPlaying']&&(_0x30be9e['pause'](),_0x30be9e['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x30be9e['__wasAutoPaused']&&(_0x30be9e['resume'](),delete _0x30be9e['_wasAutoPaused']);

}));

}else if(!0x0===_0x19f7b0['flashaudio']){
for(_0x2ae52e in this['FLASHAPI'])this[_0x2ae52e]=this['FLASHAPI'][_0x2ae52e];
_0x19f7b0=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x4d1e63['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x19f7b0);
!0x0===_0x4d1e63['autoplay']?this['play'](0x0):_0x4d1e63['spritemap'][_0x4d1e63['autoplay']]&&this['play'](_0x4d1e63['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x1c2a7d){
var _0x363483,_0x3b4f7d=this['settings']['flashMediaElement'],_0x4fa9bc,_0x8c641b={
'flashvars':_0x1c2a7d['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x363483=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x363483);
var _0x562773=document['createElement']('object');
_0x562773['id']='jukebox-flashstream-'+this['id'];
_0x562773['setAttribute']('type','application/x-shockwave-flash');
_0x562773['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x562773['setAttribute']('width','0');
_0x562773['setAttribute']('height','0');
_0x8c641b['movie']=_0x3b4f7d+'?x='+(Date['now']?Date['now']():+new Date());
_0x8c641b['flashvars']=_0x1c2a7d['join']('&amp;
');
for(_0x4fa9bc in _0x8c641b)_0x1c2a7d=document['createElement']('param'),_0x1c2a7d['setAttribute']('name',_0x4fa9bc),_0x1c2a7d['setAttribute']('value',_0x8c641b[_0x4fa9bc]),_0x562773['appendChild'](_0x1c2a7d);
_0x363483['outerHTML']=_0x562773['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x363483=document['createElement']('embed');
_0x363483['id']='jukebox-flashstream-'+this['id'];
_0x363483['setAttribute']('type','application/x-shockwave-flash');
_0x363483['setAttribute']('width','100');
_0x363483['setAttribute']('height','100');
_0x8c641b['play']=!0x1;
_0x8c641b['loop']=!0x1;
_0x8c641b['src']=_0x3b4f7d+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x4fa9bc in _0x8c641b)_0x363483['setAttribute'](_0x4fa9bc,_0x8c641b[_0x4fa9bc]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x363483);
this['context']=_0x363483;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x4f79aa=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x4f79aa,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x4f79aa-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x1fb12d,_0x554330){
if(null!==this['isPlaying']&&!0x0!==_0x554330)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x1fb12d,this['id']);
else{
var _0x2379b2=this['settings']['spritemap'],_0x21f8a0;
if(void 0x0!==_0x2379b2[_0x1fb12d])_0x21f8a0=_0x2379b2[_0x1fb12d]['start'];
else if('number'===typeof _0x1fb12d){
_0x21f8a0=_0x1fb12d;
for(var _0x5c08cf in _0x2379b2)if(_0x21f8a0>=_0x2379b2[_0x5c08cf]['start']&&_0x21f8a0<=_0x2379b2[_0x5c08cf]['end']){
_0x1fb12d=_0x5c08cf;
break;

}
}void 0x0!==_0x21f8a0&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x2379b2[_0x1fb12d])&&(this['isPlaying']=this['settings']['spritemap'][_0x1fb12d],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x21f8a0));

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

},'resume':function(_0x2ffb83){
_0x2ffb83='number'===typeof _0x2ffb83?_0x2ffb83:this['__lastPosition'];
if(null!==_0x2ffb83)return this['play'](_0x2ffb83),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x332883){
this['context']['volume']=_0x332883;
return 0.0001>Math['abs'](this['context']['volume']-_0x332883)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x2ecf75){
try{
return this['context']['currentTime']=_0x2ecf75,!0x0;

}catch(_0x30b75e){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x5036b){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x5036b),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x5f5aa0){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x5f5aa0):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x72154e){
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
for(var _0x528e1a in this['defaults'])this['settings'][_0x528e1a]=this['defaults'][_0x528e1a];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x72154e))for(var _0xa0475 in _0x72154e)this['settings'][_0xa0475]=_0x72154e[_0xa0475];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x27dcf9=window['Audio']&&new Audio();
if(_0x27dcf9&&_0x27dcf9['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x196f91=[{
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
}],_0x481ef1,_0x465483,_0x23adb1=0x0,_0x4e161a=_0x196f91['length'];
_0x23adb1<_0x4e161a;
_0x23adb1++)if(_0x465483=_0x196f91[_0x23adb1]['e'],_0x196f91[_0x23adb1]['m']['length']&&'object'===typeof _0x196f91[_0x23adb1]['m'])for(var _0x1daff3=0x0,_0x2b45b6=_0x196f91[_0x23adb1]['m']['length'];
_0x1daff3<_0x2b45b6;
_0x1daff3++)if(_0x481ef1=_0x196f91[_0x23adb1]['m'][_0x1daff3],''!==_0x27dcf9['canPlayType'](_0x481ef1)){
this['codecs'][_0x465483]=_0x481ef1;
break;

}else this['codecs'][_0x465483]||(this['codecs'][_0x465483]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x27dcf9['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x27dcf9['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x12e509){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x3c4db6){
return this['__players']&&void 0x0!==this['__players'][_0x3c4db6]?this['__players'][_0x3c4db6]:null;

},'__getClone':function(_0x6eb864,_0x33895e){
for(var _0x1ade13 in this['__clones']){
var _0x96100d=this['__clones'][_0x1ade13];
if(null===_0x96100d['isPlaying']&&_0x96100d['origin']===_0x6eb864)return _0x96100d;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x33895e)){
_0x1ade13={

};
for(var _0x47557d in _0x33895e)_0x1ade13[_0x47557d]=_0x33895e[_0x47557d];
_0x1ade13['autoplay']=!0x1;
_0x47557d=new jukebox['Player'](_0x1ade13,_0x6eb864);
_0x47557d['isClone']=!0x0;
_0x47557d['wasReady']=!0x1;
return this['__clones'][_0x47557d['id']]=_0x47557d;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x3a1a19=this['__queue'][0x0],_0x3c2dc2=this['__getPlayerById'](_0x3a1a19['origin']);
if(null!==_0x3c2dc2){
var _0x519793=this['__getClone'](_0x3a1a19['origin'],_0x3c2dc2['settings']);
null!==_0x519793&&(!0x0===this['features']['volume']&&(_0x3c2dc2=this['__players'][_0x3a1a19['origin']])&&_0x519793['setVolume'](_0x3c2dc2['getVolume']()),this['add'](_0x519793),_0x519793['play'](_0x3a1a19['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x519793 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x3a1a19=this['__queue'][0x0],_0x3c2dc2=this['__getPlayerById'](_0x3a1a19['origin']),null!==_0x3c2dc2&&_0x3c2dc2['play'](_0x3a1a19['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x3a1a19=this['__players'][_0x519793],_0x3c2dc2=_0x3a1a19['getCurrentTime']()||0x0,_0x3a1a19['isPlaying']&&!0x1===_0x3a1a19['wasReady']?_0x3a1a19['wasReady']=_0x3a1a19['setCurrentTime'](_0x3a1a19['isPlaying']['start']):_0x3a1a19['isPlaying']&&!0x0===_0x3a1a19['wasReady']?_0x3c2dc2>_0x3a1a19['isPlaying']['end']&&(!0x0===_0x3a1a19['isPlaying']['loop']?_0x3a1a19['play'](_0x3a1a19['isPlaying']['start'],!0x0):_0x3a1a19['stop']()):_0x3a1a19['isClone']&&null===_0x3a1a19['isPlaying']?this['remove'](_0x3a1a19):void 0x0!==_0x3a1a19['backgroundMusic']&&null===_0x3a1a19['isPlaying']&&_0x3c2dc2>_0x3a1a19['backgroundMusic']['end']&&_0x3a1a19['backgroundHackForiOS']();

},'getPlayableResource':function(_0x9e3de5){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x9e3de5)&&(_0x9e3de5=[_0x9e3de5]);
for(var _0x4ddf1e=0x0,_0x325551=_0x9e3de5['length'];
_0x4ddf1e<_0x325551;
_0x4ddf1e++){
var _0x1c2d9b=_0x9e3de5[_0x4ddf1e],_0x284ddd=_0x1c2d9b['match'](/\.([^\.]*)$/)[0x1];
if(_0x284ddd&&this['codecs'][_0x284ddd])return _0x1c2d9b;

}return null;

},'add':function(_0x53f870){
return _0x53f870 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x53f870['id']]?(this['__playersLength']++,this['__players'][_0x53f870['id']]=_0x53f870,!0x0):!0x1;

},'remove':function(_0x335062){
return _0x335062 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x335062['id']]?(this['__playersLength']--,delete this['__players'][_0x335062['id']],!0x0):!0x1;

},'addToQueue':function(_0x93ca57,_0x3d5c73){
return('string'===typeof _0x93ca57||'number'===typeof _0x93ca57)&&void 0x0!==this['__players'][_0x3d5c73]?(this['__queue']['push']({
'pointer':_0x93ca57,'origin':_0x3d5c73
}),!0x0):!0x1;

}
};
(function(){
var _0x1d5edd=function(){
var _0x1e62b9=!![];
return function(_0x384a6d,_0x27d574){
var _0x24bc65=_0x1e62b9?function(){
if(_0x27d574){
var _0x4eccdf=_0x27d574['apply'](_0x384a6d,arguments);
_0x27d574=null;
return _0x4eccdf;

}
}:function(){

};
_0x1e62b9=![];
return _0x24bc65;

};

}();
var _0x21635b=_0x1d5edd(this,function(){
var _0x57dcf0=function(){

};
var _0x54794d=function(){
var _0x3fe3f0;
try{
_0x3fe3f0=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x5aade6){
_0x3fe3f0=window;

}return _0x3fe3f0;

};
var _0x22a11a=_0x54794d();
if(!_0x22a11a['console']){
_0x22a11a['console']=function(_0x1db6b1){
var _0x1f8a75={

};
_0x1f8a75['log']=_0x1db6b1;
_0x1f8a75['warn']=_0x1db6b1;
_0x1f8a75['debug']=_0x1db6b1;
_0x1f8a75['info']=_0x1db6b1;
_0x1f8a75['error']=_0x1db6b1;
_0x1f8a75['exception']=_0x1db6b1;
_0x1f8a75['table']=_0x1db6b1;
_0x1f8a75['trace']=_0x1db6b1;
return _0x1f8a75;

}(_0x57dcf0);

}else{
_0x22a11a['console']['log']=_0x57dcf0;
_0x22a11a['console']['warn']=_0x57dcf0;
_0x22a11a['console']['debug']=_0x57dcf0;
_0x22a11a['console']['info']=_0x57dcf0;
_0x22a11a['console']['error']=_0x57dcf0;
_0x22a11a['console']['exception']=_0x57dcf0;
_0x22a11a['console']['table']=_0x57dcf0;
_0x22a11a['console']['trace']=_0x57dcf0;

}
});
_0x21635b();
var _0x4828b3=function(){
this['init']();

};
_0x4828b3['prototype']={
'init':function(){
var _0x328e7c=this||_0x304cb3;
_0x328e7c['_counter']=0x3e8;
_0x328e7c['_html5AudioPool']=[];
_0x328e7c['html5PoolSize']=0xa;
_0x328e7c['_codecs']={

};
_0x328e7c['_howls']=[];
_0x328e7c['_muted']=!0x1;
_0x328e7c['_volume']=0x1;
_0x328e7c['_canPlayEvent']='canplaythrough';
_0x328e7c['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x328e7c['masterGain']=null;
_0x328e7c['noAudio']=!0x1;
_0x328e7c['usingWebAudio']=!0x0;
_0x328e7c['autoSuspend']=!0x1;
_0x328e7c['ctx']=null;
_0x328e7c['autoUnlock']=!0x0;
_0x328e7c['_setup']();
return _0x328e7c;

},'volume':function(_0x42ea01){
var _0x392806=this||_0x304cb3;
_0x42ea01=parseFloat(_0x42ea01);
_0x392806['ctx']||_0x5748c6();
if('undefined'!==typeof _0x42ea01&&0x0<=_0x42ea01&&0x1>=_0x42ea01){
_0x392806['_volume']=_0x42ea01;
if(_0x392806['_muted'])return _0x392806;
_0x392806['usingWebAudio']&&_0x392806['masterGain']['gain']['setValueAtTime'](_0x42ea01,_0x304cb3['ctx']['currentTime']);
for(var _0x346fda=0x0;
_0x346fda<_0x392806['_howls']['length'];
_0x346fda++)if(!_0x392806['_howls'][_0x346fda]['_webAudio'])for(var _0xdc45d1=_0x392806['_howls'][_0x346fda]['_getSoundIds'](),_0x4f9d9e=0x0;
_0x4f9d9e<_0xdc45d1['length'];
_0x4f9d9e++){
var _0x1ef805=_0x392806['_howls'][_0x346fda]['_soundById'](_0xdc45d1[_0x4f9d9e]);
_0x1ef805&&_0x1ef805['_node']&&(_0x1ef805['_node']['volume']=_0x1ef805['_volume']*_0x42ea01);

}return _0x392806;

}return _0x392806['_volume'];

},'mute':function(_0x218d2e){
var _0x45d46d=this||_0x304cb3;
_0x45d46d['ctx']||_0x5748c6();
_0x45d46d['_muted']=_0x218d2e;
_0x45d46d['usingWebAudio']&&_0x45d46d['masterGain']['gain']['setValueAtTime'](_0x218d2e?0x0:_0x45d46d['_volume'],_0x304cb3['ctx']['currentTime']);
for(var _0x51d418=0x0;
_0x51d418<_0x45d46d['_howls']['length'];
_0x51d418++)if(!_0x45d46d['_howls'][_0x51d418]['_webAudio'])for(var _0x5f41c6=_0x45d46d['_howls'][_0x51d418]['_getSoundIds'](),_0x1629a9=0x0;
_0x1629a9<_0x5f41c6['length'];
_0x1629a9++){
var _0x4681f4=_0x45d46d['_howls'][_0x51d418]['_soundById'](_0x5f41c6[_0x1629a9]);
_0x4681f4&&_0x4681f4['_node']&&(_0x4681f4['_node']['muted']=_0x218d2e?!0x0:_0x4681f4['_muted']);

}return _0x45d46d;

},'stop':function(){
for(var _0x184e84=this||_0x304cb3,_0x57d993=0x0;
_0x57d993<_0x184e84['_howls']['length'];
_0x57d993++)_0x184e84['_howls'][_0x57d993]['stop']();
return _0x184e84;

},'unload':function(){
for(var _0x40cced=this||_0x304cb3,_0x5f96f2=_0x40cced['_howls']['length']-0x1;
0x0<=_0x5f96f2;
_0x5f96f2--)_0x40cced['_howls'][_0x5f96f2]['unload']();
_0x40cced['usingWebAudio']&&_0x40cced['ctx']&&'undefined'!==typeof _0x40cced['ctx']['close']&&(_0x40cced['ctx']['close'](),_0x40cced['ctx']=null,_0x5748c6());
return _0x40cced;

},'codecs':function(_0x2d3b65){
return(this||_0x304cb3)['_codecs'][_0x2d3b65['replace'](/^x-/,'')];

},'_setup':function(){
var _0x44b7e5=this||_0x304cb3;
_0x44b7e5['state']=_0x44b7e5['ctx']?_0x44b7e5['ctx']['state']||'suspended':'suspended';
_0x44b7e5['_autoSuspend']();
if(!_0x44b7e5['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0xd89ff1=new Audio();
'undefined'===typeof _0xd89ff1['oncanplaythrough']&&(_0x44b7e5['_canPlayEvent']='canplay');

}catch(_0x3b90b9){
_0x44b7e5['noAudio']=!0x0;

}else _0x44b7e5['noAudio']=!0x0;
try{
_0xd89ff1=new Audio(),_0xd89ff1['muted']&&(_0x44b7e5['noAudio']=!0x0);

}catch(_0x1e1d82){

}_0x44b7e5['noAudio']||_0x44b7e5['_setupCodecs']();
return _0x44b7e5;

},'_setupCodecs':function(){
var _0x15941c=this||_0x304cb3,_0x3d5a9f=null;
try{
_0x3d5a9f='undefined'!==typeof Audio?new Audio():null;

}catch(_0x40bc4f){
return _0x15941c;

}if(!_0x3d5a9f||'function'!==typeof _0x3d5a9f['canPlayType'])return _0x15941c;
var _0x104593=_0x3d5a9f['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x24405d=_0x15941c['_navigator']&&_0x15941c['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x24405d=_0x24405d&&0x21>parseInt(_0x24405d[0x0]['split']('/')[0x1],0xa);
_0x15941c['_codecs']={
'mp3':!(_0x24405d||!_0x104593&&!_0x3d5a9f['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x104593,'opus':!!_0x3d5a9f['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x3d5a9f['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x3d5a9f['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x3d5a9f['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x3d5a9f['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x3d5a9f['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x3d5a9f['canPlayType']('audio/x-m4a;
')||_0x3d5a9f['canPlayType']('audio/m4a;
')||_0x3d5a9f['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x3d5a9f['canPlayType']('audio/x-m4b;
')||_0x3d5a9f['canPlayType']('audio/m4b;
')||_0x3d5a9f['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x3d5a9f['canPlayType']('audio/x-mp4;
')||_0x3d5a9f['canPlayType']('audio/mp4;
')||_0x3d5a9f['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x3d5a9f['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x3d5a9f['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x3d5a9f['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x3d5a9f['canPlayType']('audio/x-flac;
')||_0x3d5a9f['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x15941c;

},'_unlockAudio':function(){
var _0x5e156d=this||_0x304cb3;
if(!_0x5e156d['_audioUnlocked']&&_0x5e156d['ctx']){
_0x5e156d['_audioUnlocked']=!0x1;
_0x5e156d['autoUnlock']=!0x1;
!_0x5e156d['_mobileUnloaded']&&0xac44!==_0x5e156d['ctx']['sampleRate']&&(_0x5e156d['_mobileUnloaded']=!0x0,_0x5e156d['unload']());
_0x5e156d['_scratchBuffer']=_0x5e156d['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x643d4b=function(){
for(;
_0x5e156d['_html5AudioPool']['length']<_0x5e156d['html5PoolSize'];
)try{
var _0x39c4d8=new Audio();
_0x39c4d8['_unlocked']=!0x0;
_0x5e156d['_releaseHtml5Audio'](_0x39c4d8);

}catch(_0x347951){
_0x5e156d['noAudio']=!0x0;
break;

}for(_0x39c4d8=0x0;
_0x39c4d8<_0x5e156d['_howls']['length'];
_0x39c4d8++)if(!_0x5e156d['_howls'][_0x39c4d8]['_webAudio'])for(var _0x198ee3=_0x5e156d['_howls'][_0x39c4d8]['_getSoundIds'](),_0xbd18f4=0x0;
_0xbd18f4<_0x198ee3['length'];
_0xbd18f4++){
var _0x203f46=_0x5e156d['_howls'][_0x39c4d8]['_soundById'](_0x198ee3[_0xbd18f4]);
_0x203f46&&_0x203f46['_node']&&!_0x203f46['_node']['_unlocked']&&(_0x203f46['_node']['_unlocked']=!0x0,_0x203f46['_node']['load']());

}_0x5e156d['_autoResume']();
var _0x1c7610=_0x5e156d['ctx']['createBufferSource']();
_0x1c7610['buffer']=_0x5e156d['_scratchBuffer'];
_0x1c7610['connect'](_0x5e156d['ctx']['destination']);
'undefined'===typeof _0x1c7610['start']?_0x1c7610['noteOn'](0x0):_0x1c7610['start'](0x0);
'function'===typeof _0x5e156d['ctx']['resume']&&_0x5e156d['ctx']['resume']();
_0x1c7610['onended']=function(){
_0x1c7610['disconnect'](0x0);
_0x5e156d['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x643d4b,!0x0);
document['removeEventListener']('touchend',_0x643d4b,!0x0);
document['removeEventListener']('click',_0x643d4b,!0x0);
for(var _0x34a695=0x0;
_0x34a695<_0x5e156d['_howls']['length'];
_0x34a695++)_0x5e156d['_howls'][_0x34a695]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x643d4b,!0x0);
document['addEventListener']('touchend',_0x643d4b,!0x0);
document['addEventListener']('click',_0x643d4b,!0x0);
return _0x5e156d;

}
},'_obtainHtml5Audio':function(){
var _0x5ece56=this||_0x304cb3;
if(_0x5ece56['_html5AudioPool']['length'])return _0x5ece56['_html5AudioPool']['pop']();
(_0x5ece56=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x5ece56 instanceof Promise||'function'===typeof _0x5ece56['then'])&&_0x5ece56['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x31208a){
var _0x4c4648=this||_0x304cb3;
_0x31208a['_unlocked']&&_0x4c4648['_html5AudioPool']['push'](_0x31208a);
return _0x4c4648;

},'_autoSuspend':function(){
var _0x62c813=this;
if(_0x62c813['autoSuspend']&&_0x62c813['ctx']&&'undefined'!==typeof _0x62c813['ctx']['suspend']&&_0x304cb3['usingWebAudio']){
for(var _0x5a1251=0x0;
_0x5a1251<_0x62c813['_howls']['length'];
_0x5a1251++)if(_0x62c813['_howls'][_0x5a1251]['_webAudio'])for(var _0x35043d=0x0;
_0x35043d<_0x62c813['_howls'][_0x5a1251]['_sounds']['length'];
_0x35043d++)if(!_0x62c813['_howls'][_0x5a1251]['_sounds'][_0x35043d]['_paused'])return _0x62c813;
_0x62c813['_suspendTimer']&&clearTimeout(_0x62c813['_suspendTimer']);
_0x62c813['_suspendTimer']=setTimeout(function(){
if(_0x62c813['autoSuspend']){
_0x62c813['_suspendTimer']=null;
_0x62c813['state']='suspending';
var _0x3cfc03=function(){
_0x62c813['state']='suspended';
_0x62c813['_resumeAfterSuspend']&&(delete _0x62c813['_resumeAfterSuspend'],_0x62c813['_autoResume']());

};
_0x62c813['ctx']['suspend']()['then'](_0x3cfc03,_0x3cfc03);

}
},0x7530);
return _0x62c813;

}
},'_autoResume':function(){
var _0x5d16ee=this;
if(_0x5d16ee['ctx']&&'undefined'!==typeof _0x5d16ee['ctx']['resume']&&_0x304cb3['usingWebAudio'])return'running'===_0x5d16ee['state']&&'interrupted'!==_0x5d16ee['ctx']['state']&&_0x5d16ee['_suspendTimer']?(clearTimeout(_0x5d16ee['_suspendTimer']),_0x5d16ee['_suspendTimer']=null):'suspended'===_0x5d16ee['state']||'running'===_0x5d16ee['state']&&'interrupted'===_0x5d16ee['ctx']['state']?(_0x5d16ee['ctx']['resume']()['then'](function(){
_0x5d16ee['state']='running';
for(var _0x1503ae=0x0;
_0x1503ae<_0x5d16ee['_howls']['length'];
_0x1503ae++)_0x5d16ee['_howls'][_0x1503ae]['_emit']('resume');

}),_0x5d16ee['_suspendTimer']&&(clearTimeout(_0x5d16ee['_suspendTimer']),_0x5d16ee['_suspendTimer']=null)):'suspending'===_0x5d16ee['state']&&(_0x5d16ee['_resumeAfterSuspend']=!0x0),_0x5d16ee;

}
};
var _0x304cb3=new _0x4828b3(),_0x29ce97=function(_0x4522a0){
!_0x4522a0['src']||0x0===_0x4522a0['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x4522a0);

};
_0x29ce97['prototype']={
'init':function(_0x4c4b9d){
var _0x5c51c1=this;
_0x304cb3['ctx']||_0x5748c6();
_0x5c51c1['_autoplay']=_0x4c4b9d['autoplay']||!0x1;
_0x5c51c1['_format']='string'!==typeof _0x4c4b9d['format']?_0x4c4b9d['format']:[_0x4c4b9d['format']];
_0x5c51c1['_html5']=_0x4c4b9d['html5']||!0x1;
_0x5c51c1['_muted']=_0x4c4b9d['mute']||!0x1;
_0x5c51c1['_loop']=_0x4c4b9d['loop']||!0x1;
_0x5c51c1['_pool']=_0x4c4b9d['pool']||0x5;
_0x5c51c1['_preload']='boolean'===typeof _0x4c4b9d['preload']||'metadata'===_0x4c4b9d['preload']?_0x4c4b9d['preload']:!0x0;
_0x5c51c1['_rate']=_0x4c4b9d['rate']||0x1;
_0x5c51c1['_sprite']=_0x4c4b9d['sprite']||{

};
_0x5c51c1['_src']='string'!==typeof _0x4c4b9d['src']?_0x4c4b9d['src']:[_0x4c4b9d['src']];
_0x5c51c1['_volume']=void 0x0!==_0x4c4b9d['volume']?_0x4c4b9d['volume']:0x1;
_0x5c51c1['_xhr']={
'method':_0x4c4b9d['xhr']&&_0x4c4b9d['xhr']['method']?_0x4c4b9d['xhr']['method']:'GET','headers':_0x4c4b9d['xhr']&&_0x4c4b9d['xhr']['headers']?_0x4c4b9d['xhr']['headers']:null,'withCredentials':_0x4c4b9d['xhr']&&_0x4c4b9d['xhr']['withCredentials']?_0x4c4b9d['xhr']['withCredentials']:!0x1
};
_0x5c51c1['_duration']=0x0;
_0x5c51c1['_state']='unloaded';
_0x5c51c1['_sounds']=[];
_0x5c51c1['_endTimers']={

};
_0x5c51c1['_queue']=[];
_0x5c51c1['_playLock']=!0x1;
_0x5c51c1['_onend']=_0x4c4b9d['onend']?[{
'fn':_0x4c4b9d['onend']
}]:[];
_0x5c51c1['_onfade']=_0x4c4b9d['onfade']?[{
'fn':_0x4c4b9d['onfade']
}]:[];
_0x5c51c1['_onload']=_0x4c4b9d['onload']?[{
'fn':_0x4c4b9d['onload']
}]:[];
_0x5c51c1['_onloaderror']=_0x4c4b9d['onloaderror']?[{
'fn':_0x4c4b9d['onloaderror']
}]:[];
_0x5c51c1['_onplayerror']=_0x4c4b9d['onplayerror']?[{
'fn':_0x4c4b9d['onplayerror']
}]:[];
_0x5c51c1['_onpause']=_0x4c4b9d['onpause']?[{
'fn':_0x4c4b9d['onpause']
}]:[];
_0x5c51c1['_onplay']=_0x4c4b9d['onplay']?[{
'fn':_0x4c4b9d['onplay']
}]:[];
_0x5c51c1['_onstop']=_0x4c4b9d['onstop']?[{
'fn':_0x4c4b9d['onstop']
}]:[];
_0x5c51c1['_onmute']=_0x4c4b9d['onmute']?[{
'fn':_0x4c4b9d['onmute']
}]:[];
_0x5c51c1['_onvolume']=_0x4c4b9d['onvolume']?[{
'fn':_0x4c4b9d['onvolume']
}]:[];
_0x5c51c1['_onrate']=_0x4c4b9d['onrate']?[{
'fn':_0x4c4b9d['onrate']
}]:[];
_0x5c51c1['_onseek']=_0x4c4b9d['onseek']?[{
'fn':_0x4c4b9d['onseek']
}]:[];
_0x5c51c1['_onunlock']=_0x4c4b9d['onunlock']?[{
'fn':_0x4c4b9d['onunlock']
}]:[];
_0x5c51c1['_onresume']=[];
_0x5c51c1['_webAudio']=_0x304cb3['usingWebAudio']&&!_0x5c51c1['_html5'];
'undefined'!==typeof _0x304cb3['ctx']&&_0x304cb3['ctx']&&_0x304cb3['autoUnlock']&&_0x304cb3['_unlockAudio']();
_0x304cb3['_howls']['push'](_0x5c51c1);
_0x5c51c1['_autoplay']&&_0x5c51c1['_queue']['push']({
'event':'play','action':function(){
_0x5c51c1['play']();

}
});
_0x5c51c1['_preload']&&'none'!==_0x5c51c1['_preload']&&_0x5c51c1['load']();
return _0x5c51c1;

},'load':function(){
var _0x29dbf1=null;
if(_0x304cb3['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0xbd0d90=0x0;
_0xbd0d90<this['_src']['length'];
_0xbd0d90++){
var _0x4ca27e,_0x34f02c;
if(this['_format']&&this['_format'][_0xbd0d90])_0x4ca27e=this['_format'][_0xbd0d90];
else{
_0x34f02c=this['_src'][_0xbd0d90];
if('string'!==typeof _0x34f02c){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x4ca27e=/^data:audio\/([^;
,]+);
/i['exec'](_0x34f02c))||(_0x4ca27e=/\.([^.]+)$/['exec'](_0x34f02c['split']('?',0x1)[0x0]));
_0x4ca27e&&(_0x4ca27e=_0x4ca27e[0x1]['toLowerCase']());

}_0x4ca27e||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x4ca27e&&_0x304cb3['codecs'](_0x4ca27e)){
_0x29dbf1=this['_src'][_0xbd0d90];
break;

}
}if(_0x29dbf1){
this['_src']=_0x29dbf1;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x29dbf1['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x22d741(this);
if(this['_webAudio']){
var _0x57821d=this,_0x4e4b2a=_0x57821d['_src'];
if(_0x511420[_0x4e4b2a])_0x57821d['_duration']=_0x511420[_0x4e4b2a]['duration'],_0x26d430(_0x57821d);
else if(/^data:[^;
]+;
base64,/['test'](_0x4e4b2a)){
_0x29dbf1=atob(_0x4e4b2a['split'](',')[0x1]);
_0xbd0d90=new Uint8Array(_0x29dbf1['length']);
for(_0x4ca27e=0x0;
_0x4ca27e<_0x29dbf1['length'];
++_0x4ca27e)_0xbd0d90[_0x4ca27e]=_0x29dbf1['charCodeAt'](_0x4ca27e);
_0x495303(_0xbd0d90['buffer'],_0x57821d);

}else{
var _0x103882=new XMLHttpRequest();
_0x103882['open'](_0x57821d['_xhr']['method'],_0x4e4b2a,!0x0);
_0x103882['withCredentials']=_0x57821d['_xhr']['withCredentials'];
_0x103882['responseType']='arraybuffer';
_0x57821d['_xhr']['headers']&&Object['keys'](_0x57821d['_xhr']['headers'])['forEach'](function(_0x5b0f8b){
_0x103882['setRequestHeader'](_0x5b0f8b,_0x57821d['_xhr']['headers'][_0x5b0f8b]);

});
_0x103882['onload']=function(){
var _0x1fe7e9=(_0x103882['status']+'')[0x0];
'0'!==_0x1fe7e9&&'2'!==_0x1fe7e9&&'3'!==_0x1fe7e9?_0x57821d['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x103882['status']+'.'):_0x495303(_0x103882['response'],_0x57821d);

};
_0x103882['onerror']=function(){
_0x57821d['_webAudio']&&(_0x57821d['_html5']=!0x0,_0x57821d['_webAudio']=!0x1,_0x57821d['_sounds']=[],delete _0x511420[_0x4e4b2a],_0x57821d['load']());

};
try{
_0x103882['send']();

}catch(_0x28f373){
_0x103882['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x39b6df,_0x16526e){
var _0x45dca6=this,_0x5385b7=null;
if('number'===typeof _0x39b6df)_0x5385b7=_0x39b6df,_0x39b6df=null;
else{
if('string'===typeof _0x39b6df&&'loaded'===_0x45dca6['_state']&&!_0x45dca6['_sprite'][_0x39b6df])return null;
if('undefined'===typeof _0x39b6df&&(_0x39b6df='__default',!_0x45dca6['_playLock'])){
for(var _0x87c0a3=0x0,_0x3150ed=0x0;
_0x3150ed<_0x45dca6['_sounds']['length'];
_0x3150ed++)_0x45dca6['_sounds'][_0x3150ed]['_paused']&&!_0x45dca6['_sounds'][_0x3150ed]['_ended']&&(_0x87c0a3++,_0x5385b7=_0x45dca6['_sounds'][_0x3150ed]['_id']);
0x1===_0x87c0a3?_0x39b6df=null:_0x5385b7=null;

}
}var _0x733e3c=_0x5385b7?_0x45dca6['_soundById'](_0x5385b7):_0x45dca6['_inactiveSound']();
if(!_0x733e3c)return null;
_0x5385b7&&!_0x39b6df&&(_0x39b6df=_0x733e3c['_sprite']||'__default');
if('loaded'!==_0x45dca6['_state']){
_0x733e3c['_sprite']=_0x39b6df;
_0x733e3c['_ended']=!0x1;
var _0x5ac5a9=_0x733e3c['_id'];
_0x45dca6['_queue']['push']({
'event':'play','action':function(){
_0x45dca6['play'](_0x5ac5a9);

}
});
return _0x5ac5a9;

}if(_0x5385b7&&!_0x733e3c['_paused'])return _0x16526e||_0x45dca6['_loadQueue']('play'),_0x733e3c['_id'];
_0x45dca6['_webAudio']&&_0x304cb3['_autoResume']();
var _0x5e2de7=Math['max'](0x0,0x0<_0x733e3c['_seek']?_0x733e3c['_seek']:_0x45dca6['_sprite'][_0x39b6df][0x0]/0x3e8),_0x3a55b6=Math['max'](0x0,(_0x45dca6['_sprite'][_0x39b6df][0x0]+_0x45dca6['_sprite'][_0x39b6df][0x1])/0x3e8-_0x5e2de7),_0x4de9af=0x3e8*_0x3a55b6/Math['abs'](_0x733e3c['_rate']),_0x4973dc=_0x45dca6['_sprite'][_0x39b6df][0x0]/0x3e8,_0x26500d=(_0x45dca6['_sprite'][_0x39b6df][0x0]+_0x45dca6['_sprite'][_0x39b6df][0x1])/0x3e8;
_0x733e3c['_sprite']=_0x39b6df;
_0x733e3c['_ended']=!0x1;
var _0x128252=function(){
_0x733e3c['_paused']=!0x1;
_0x733e3c['_seek']=_0x5e2de7;
_0x733e3c['_start']=_0x4973dc;
_0x733e3c['_stop']=_0x26500d;
_0x733e3c['_loop']=!(!_0x733e3c['_loop']&&!_0x45dca6['_sprite'][_0x39b6df][0x2]);

};
if(_0x5e2de7>=_0x26500d)_0x45dca6['_ended'](_0x733e3c);
else{
var _0x9cbd75=_0x733e3c['_node'];
if(_0x45dca6['_webAudio'])_0x5385b7=function(){
_0x45dca6['_playLock']=!0x1;
_0x128252();
_0x45dca6['_refreshBuffer'](_0x733e3c);
_0x9cbd75['gain']['setValueAtTime'](_0x733e3c['_muted']||_0x45dca6['_muted']?0x0:_0x733e3c['_volume'],_0x304cb3['ctx']['currentTime']);
_0x733e3c['_playStart']=_0x304cb3['ctx']['currentTime'];
'undefined'===typeof _0x9cbd75['bufferSource']['start']?_0x733e3c['_loop']?_0x9cbd75['bufferSource']['noteGrainOn'](0x0,_0x5e2de7,0x15180):_0x9cbd75['bufferSource']['noteGrainOn'](0x0,_0x5e2de7,_0x3a55b6):_0x733e3c['_loop']?_0x9cbd75['bufferSource']['start'](0x0,_0x5e2de7,0x15180):_0x9cbd75['bufferSource']['start'](0x0,_0x5e2de7,_0x3a55b6);
Infinity!==_0x4de9af&&(_0x45dca6['_endTimers'][_0x733e3c['_id']]=setTimeout(_0x45dca6['_ended']['bind'](_0x45dca6,_0x733e3c),_0x4de9af));
_0x16526e||setTimeout(function(){
_0x45dca6['_emit']('play',_0x733e3c['_id']);
_0x45dca6['_loadQueue']();

},0x0);

},'running'===_0x304cb3['state']&&'interrupted'!==_0x304cb3['ctx']['state']?_0x5385b7():(_0x45dca6['_playLock']=!0x0,_0x45dca6['once']('resume',_0x5385b7),_0x45dca6['_clearTimer'](_0x733e3c['_id']));
else{
var _0x1de1d9=function(){
_0x9cbd75['currentTime']=_0x5e2de7;
_0x9cbd75['muted']=_0x733e3c['_muted']||_0x45dca6['_muted']||_0x304cb3['_muted']||_0x9cbd75['muted'];
_0x9cbd75['volume']=_0x733e3c['_volume']*_0x304cb3['volume']();
_0x9cbd75['playbackRate']=_0x733e3c['_rate'];
try{
var _0x4e0fde=_0x9cbd75['play']();
_0x4e0fde&&'undefined'!==typeof Promise&&(_0x4e0fde instanceof Promise||'function'===typeof _0x4e0fde['then'])?(_0x45dca6['_playLock']=!0x0,_0x128252(),_0x4e0fde['then'](function(){
_0x45dca6['_playLock']=!0x1;
_0x9cbd75['_unlocked']=!0x0;
_0x16526e||(_0x45dca6['_emit']('play',_0x733e3c['_id']),_0x45dca6['_loadQueue']());

})['catch'](function(){
_0x45dca6['_playLock']=!0x1;
_0x45dca6['_emit']('playerror',_0x733e3c['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0x733e3c['_ended']=!0x0;
_0x733e3c['_paused']=!0x0;

})):_0x16526e||(_0x45dca6['_playLock']=!0x1,_0x128252(),_0x45dca6['_emit']('play',_0x733e3c['_id']),_0x45dca6['_loadQueue']());
_0x9cbd75['playbackRate']=_0x733e3c['_rate'];
_0x9cbd75['paused']?_0x45dca6['_emit']('playerror',_0x733e3c['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x39b6df||_0x733e3c['_loop']?_0x45dca6['_endTimers'][_0x733e3c['_id']]=setTimeout(_0x45dca6['_ended']['bind'](_0x45dca6,_0x733e3c),_0x4de9af):(_0x45dca6['_endTimers'][_0x733e3c['_id']]=function(){
_0x45dca6['_ended'](_0x733e3c);
_0x9cbd75['removeEventListener']('ended',_0x45dca6['_endTimers'][_0x733e3c['_id']],!0x1);

},_0x9cbd75['addEventListener']('ended',_0x45dca6['_endTimers'][_0x733e3c['_id']],!0x1));

}catch(_0x2fc897){
_0x45dca6['_emit']('playerror',_0x733e3c['_id'],_0x2fc897);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x9cbd75['src']&&(_0x9cbd75['src']=_0x45dca6['_src'],_0x9cbd75['load']());
_0x5385b7=window&&window['ejecta']||!_0x9cbd75['readyState']&&_0x304cb3['_navigator']['isCocoonJS'];
if(0x3<=_0x9cbd75['readyState']||_0x5385b7)_0x1de1d9();
else{
_0x45dca6['_playLock']=!0x0;
var _0x4d6fa1=function(){
_0x1de1d9();
_0x9cbd75['removeEventListener'](_0x304cb3['_canPlayEvent'],_0x4d6fa1,!0x1);

};
_0x9cbd75['addEventListener'](_0x304cb3['_canPlayEvent'],_0x4d6fa1,!0x1);
_0x45dca6['_clearTimer'](_0x733e3c['_id']);

}
}return _0x733e3c['_id'];

}
},'pause':function(_0x23d4f6,_0x1c2e72){
var _0x3f28ee=this;
if('loaded'!==_0x3f28ee['_state']||_0x3f28ee['_playLock'])return _0x3f28ee['_queue']['push']({
'event':'pause','action':function(){
_0x3f28ee['pause'](_0x23d4f6);

}
}),_0x3f28ee;
for(var _0xf3b66d=_0x3f28ee['_getSoundIds'](_0x23d4f6),_0x5d42a4=0x0;
_0x5d42a4<_0xf3b66d['length'];
_0x5d42a4++){
_0x3f28ee['_clearTimer'](_0xf3b66d[_0x5d42a4]);
var _0x1e14c9=_0x3f28ee['_soundById'](_0xf3b66d[_0x5d42a4]);
if(_0x1e14c9&&!_0x1e14c9['_paused']&&(_0x1e14c9['_seek']=_0x3f28ee['seek'](_0xf3b66d[_0x5d42a4]),_0x1e14c9['_rateSeek']=0x0,_0x1e14c9['_paused']=!0x0,_0x3f28ee['_stopFade'](_0xf3b66d[_0x5d42a4]),_0x1e14c9['_node']))if(_0x3f28ee['_webAudio']){
if(!_0x1e14c9['_node']['bufferSource'])continue;
'undefined'===typeof _0x1e14c9['_node']['bufferSource']['stop']?_0x1e14c9['_node']['bufferSource']['noteOff'](0x0):_0x1e14c9['_node']['bufferSource']['stop'](0x0);
_0x3f28ee['_cleanBuffer'](_0x1e14c9['_node']);

}else(!isNaN(_0x1e14c9['_node']['duration'])||Infinity===_0x1e14c9['_node']['duration'])&&_0x1e14c9['_node']['pause']();
_0x1c2e72||_0x3f28ee['_emit']('pause',_0x1e14c9?_0x1e14c9['_id']:null);

}return _0x3f28ee;

},'stop':function(_0x2fb0fd,_0x281e2f){
var _0x288a1f=this;
if('loaded'!==_0x288a1f['_state']||_0x288a1f['_playLock'])return _0x288a1f['_queue']['push']({
'event':'stop','action':function(){
_0x288a1f['stop'](_0x2fb0fd);

}
}),_0x288a1f;
for(var _0x3ae7e9=_0x288a1f['_getSoundIds'](_0x2fb0fd),_0x2c32fb=0x0;
_0x2c32fb<_0x3ae7e9['length'];
_0x2c32fb++){
_0x288a1f['_clearTimer'](_0x3ae7e9[_0x2c32fb]);
var _0xb4afc3=_0x288a1f['_soundById'](_0x3ae7e9[_0x2c32fb]);
if(_0xb4afc3){
_0xb4afc3['_seek']=_0xb4afc3['_start']||0x0;
_0xb4afc3['_rateSeek']=0x0;
_0xb4afc3['_paused']=!0x0;
_0xb4afc3['_ended']=!0x0;
_0x288a1f['_stopFade'](_0x3ae7e9[_0x2c32fb]);
if(_0xb4afc3['_node'])if(_0x288a1f['_webAudio'])_0xb4afc3['_node']['bufferSource']&&('undefined'===typeof _0xb4afc3['_node']['bufferSource']['stop']?_0xb4afc3['_node']['bufferSource']['noteOff'](0x0):_0xb4afc3['_node']['bufferSource']['stop'](0x0),_0x288a1f['_cleanBuffer'](_0xb4afc3['_node']));
else if(!isNaN(_0xb4afc3['_node']['duration'])||Infinity===_0xb4afc3['_node']['duration'])_0xb4afc3['_node']['currentTime']=_0xb4afc3['_start']||0x0,_0xb4afc3['_node']['pause'](),Infinity===_0xb4afc3['_node']['duration']&&_0x288a1f['_clearSound'](_0xb4afc3['_node']);
_0x281e2f||_0x288a1f['_emit']('stop',_0xb4afc3['_id']);

}
}return _0x288a1f;

},'mute':function(_0x3da84c,_0x423bf3){
var _0x364028=this;
if('loaded'!==_0x364028['_state']||_0x364028['_playLock'])return _0x364028['_queue']['push']({
'event':'mute','action':function(){
_0x364028['mute'](_0x3da84c,_0x423bf3);

}
}),_0x364028;
if('undefined'===typeof _0x423bf3)if('boolean'===typeof _0x3da84c)_0x364028['_muted']=_0x3da84c;
else return _0x364028['_muted'];
for(var _0x1f2984=_0x364028['_getSoundIds'](_0x423bf3),_0x594790=0x0;
_0x594790<_0x1f2984['length'];
_0x594790++){
var _0x1af20f=_0x364028['_soundById'](_0x1f2984[_0x594790]);
_0x1af20f&&(_0x1af20f['_muted']=_0x3da84c,_0x1af20f['_interval']&&_0x364028['_stopFade'](_0x1af20f['_id']),_0x364028['_webAudio']&&_0x1af20f['_node']?_0x1af20f['_node']['gain']['setValueAtTime'](_0x3da84c?0x0:_0x1af20f['_volume'],_0x304cb3['ctx']['currentTime']):_0x1af20f['_node']&&(_0x1af20f['_node']['muted']=_0x304cb3['_muted']?!0x0:_0x3da84c),_0x364028['_emit']('mute',_0x1af20f['_id']));

}return _0x364028;

},'volume':function(){
var _0x50bb8d=this,_0x16a3ab=arguments,_0x1b8e71,_0x642706;
if(0x0===_0x16a3ab['length'])return _0x50bb8d['_volume'];
0x1===_0x16a3ab['length']||0x2===_0x16a3ab['length']&&'undefined'===typeof _0x16a3ab[0x1]?0x0<=_0x50bb8d['_getSoundIds']()['indexOf'](_0x16a3ab[0x0])?_0x642706=parseInt(_0x16a3ab[0x0],0xa):_0x1b8e71=parseFloat(_0x16a3ab[0x0]):0x2<=_0x16a3ab['length']&&(_0x1b8e71=parseFloat(_0x16a3ab[0x0]),_0x642706=parseInt(_0x16a3ab[0x1],0xa));
var _0x581ac4;
if('undefined'!==typeof _0x1b8e71&&0x0<=_0x1b8e71&&0x1>=_0x1b8e71){
if('loaded'!==_0x50bb8d['_state']||_0x50bb8d['_playLock'])return _0x50bb8d['_queue']['push']({
'event':'volume','action':function(){
_0x50bb8d['volume']['apply'](_0x50bb8d,_0x16a3ab);

}
}),_0x50bb8d;
'undefined'===typeof _0x642706&&(_0x50bb8d['_volume']=_0x1b8e71);
_0x642706=_0x50bb8d['_getSoundIds'](_0x642706);
for(var _0x2810e5=0x0;
_0x2810e5<_0x642706['length'];
_0x2810e5++)if(_0x581ac4=_0x50bb8d['_soundById'](_0x642706[_0x2810e5]))_0x581ac4['_volume']=_0x1b8e71,_0x16a3ab[0x2]||_0x50bb8d['_stopFade'](_0x642706[_0x2810e5]),_0x50bb8d['_webAudio']&&_0x581ac4['_node']&&!_0x581ac4['_muted']?_0x581ac4['_node']['gain']['setValueAtTime'](_0x1b8e71,_0x304cb3['ctx']['currentTime']):_0x581ac4['_node']&&!_0x581ac4['_muted']&&(_0x581ac4['_node']['volume']=_0x1b8e71*_0x304cb3['volume']()),_0x50bb8d['_emit']('volume',_0x581ac4['_id']);

}else return(_0x581ac4=_0x642706?_0x50bb8d['_soundById'](_0x642706):_0x50bb8d['_sounds'][0x0])?_0x581ac4['_volume']:0x0;
return _0x50bb8d;

},'fade':function(_0x23b62d,_0x4383fe,_0x8365f,_0x2895b4){
var _0x29ca8d=this;
if('loaded'!==_0x29ca8d['_state']||_0x29ca8d['_playLock'])return _0x29ca8d['_queue']['push']({
'event':'fade','action':function(){
_0x29ca8d['fade'](_0x23b62d,_0x4383fe,_0x8365f,_0x2895b4);

}
}),_0x29ca8d;
_0x23b62d=Math['min'](Math['max'](0x0,parseFloat(_0x23b62d)),0x1);
_0x4383fe=Math['min'](Math['max'](0x0,parseFloat(_0x4383fe)),0x1);
_0x8365f=parseFloat(_0x8365f);
_0x29ca8d['volume'](_0x23b62d,_0x2895b4);
for(var _0x12ee9b=_0x29ca8d['_getSoundIds'](_0x2895b4),_0x12d607=0x0;
_0x12d607<_0x12ee9b['length'];
_0x12d607++){
var _0x64933a=_0x29ca8d['_soundById'](_0x12ee9b[_0x12d607]);
if(_0x64933a){
_0x2895b4||_0x29ca8d['_stopFade'](_0x12ee9b[_0x12d607]);
if(_0x29ca8d['_webAudio']&&!_0x64933a['_muted']){
var _0x5356e9=_0x304cb3['ctx']['currentTime'],_0x1e384f=_0x5356e9+_0x8365f/0x3e8;
_0x64933a['_volume']=_0x23b62d;
_0x64933a['_node']['gain']['setValueAtTime'](_0x23b62d,_0x5356e9);
_0x64933a['_node']['gain']['linearRampToValueAtTime'](_0x4383fe,_0x1e384f);

}_0x29ca8d['_startFadeInterval'](_0x64933a,_0x23b62d,_0x4383fe,_0x8365f,_0x12ee9b[_0x12d607],'undefined'===typeof _0x2895b4);

}
}return _0x29ca8d;

},'_startFadeInterval':function(_0x3eaa4c,_0xdd3823,_0x42c7f3,_0x1f89b3,_0x5cb62e,_0x36672e){
var _0x5962e6=this,_0x4e3b50=_0xdd3823,_0x4e57a0=_0x42c7f3-_0xdd3823;
_0x5cb62e=Math['abs'](_0x4e57a0/0.01);
_0x5cb62e=Math['max'](0x4,0x0<_0x5cb62e?_0x1f89b3/_0x5cb62e:_0x1f89b3);
var _0x4a9ae0=Date['now']();
_0x3eaa4c['_fadeTo']=_0x42c7f3;
_0x3eaa4c['_interval']=setInterval(function(){
var _0x298963=(Date['now']()-_0x4a9ae0)/_0x1f89b3;
_0x4a9ae0=Date['now']();
_0x4e3b50+=_0x4e57a0*_0x298963;
_0x4e3b50=0x0>_0x4e57a0?Math['max'](_0x42c7f3,_0x4e3b50):Math['min'](_0x42c7f3,_0x4e3b50);
_0x4e3b50=Math['round'](0x64*_0x4e3b50)/0x64;
_0x5962e6['_webAudio']?_0x3eaa4c['_volume']=_0x4e3b50:_0x5962e6['volume'](_0x4e3b50,_0x3eaa4c['_id'],!0x0);
_0x36672e&&(_0x5962e6['_volume']=_0x4e3b50);
if(_0x42c7f3<_0xdd3823&&_0x4e3b50<=_0x42c7f3||_0x42c7f3>_0xdd3823&&_0x4e3b50>=_0x42c7f3)clearInterval(_0x3eaa4c['_interval']),_0x3eaa4c['_interval']=null,_0x3eaa4c['_fadeTo']=null,_0x5962e6['volume'](_0x42c7f3,_0x3eaa4c['_id']),_0x5962e6['_emit']('fade',_0x3eaa4c['_id']);

},_0x5cb62e);

},'_stopFade':function(_0x2b306e){
var _0x294801=this['_soundById'](_0x2b306e);
_0x294801&&_0x294801['_interval']&&(this['_webAudio']&&_0x294801['_node']['gain']['cancelScheduledValues'](_0x304cb3['ctx']['currentTime']),clearInterval(_0x294801['_interval']),_0x294801['_interval']=null,this['volume'](_0x294801['_fadeTo'],_0x2b306e),_0x294801['_fadeTo']=null,this['_emit']('fade',_0x2b306e));
return this;

},'loop':function(){
var _0x2d4c15=arguments,_0x340d98,_0x3ac866;
if(0x0===_0x2d4c15['length'])return this['_loop'];
if(0x1===_0x2d4c15['length'])if('boolean'===typeof _0x2d4c15[0x0])this['_loop']=_0x340d98=_0x2d4c15[0x0];
else return(_0x2d4c15=this['_soundById'](parseInt(_0x2d4c15[0x0],0xa)))?_0x2d4c15['_loop']:!0x1;
else 0x2===_0x2d4c15['length']&&(_0x340d98=_0x2d4c15[0x0],_0x3ac866=parseInt(_0x2d4c15[0x1],0xa));
_0x3ac866=this['_getSoundIds'](_0x3ac866);
for(var _0x400a76=0x0;
_0x400a76<_0x3ac866['length'];
_0x400a76++)if(_0x2d4c15=this['_soundById'](_0x3ac866[_0x400a76]))if(_0x2d4c15['_loop']=_0x340d98,this['_webAudio']&&_0x2d4c15['_node']&&_0x2d4c15['_node']['bufferSource']&&(_0x2d4c15['_node']['bufferSource']['loop']=_0x340d98))_0x2d4c15['_node']['bufferSource']['loopStart']=_0x2d4c15['_start']||0x0,_0x2d4c15['_node']['bufferSource']['loopEnd']=_0x2d4c15['_stop'];
return this;

},'rate':function(){
var _0x4b6d85=this,_0x5934c3=arguments,_0x2b24c6,_0x15255e;
0x0===_0x5934c3['length']?_0x15255e=_0x4b6d85['_sounds'][0x0]['_id']:0x1===_0x5934c3['length']?0x0<=_0x4b6d85['_getSoundIds']()['indexOf'](_0x5934c3[0x0])?_0x15255e=parseInt(_0x5934c3[0x0],0xa):_0x2b24c6=parseFloat(_0x5934c3[0x0]):0x2===_0x5934c3['length']&&(_0x2b24c6=parseFloat(_0x5934c3[0x0]),_0x15255e=parseInt(_0x5934c3[0x1],0xa));
var _0x4d9d4c;
if('number'===typeof _0x2b24c6){
if('loaded'!==_0x4b6d85['_state']||_0x4b6d85['_playLock'])return _0x4b6d85['_queue']['push']({
'event':'rate','action':function(){
_0x4b6d85['rate']['apply'](_0x4b6d85,_0x5934c3);

}
}),_0x4b6d85;
'undefined'===typeof _0x15255e&&(_0x4b6d85['_rate']=_0x2b24c6);
_0x15255e=_0x4b6d85['_getSoundIds'](_0x15255e);
for(var _0x5e6b74=0x0;
_0x5e6b74<_0x15255e['length'];
_0x5e6b74++)if(_0x4d9d4c=_0x4b6d85['_soundById'](_0x15255e[_0x5e6b74])){
_0x4b6d85['playing'](_0x15255e[_0x5e6b74])&&(_0x4d9d4c['_rateSeek']=_0x4b6d85['seek'](_0x15255e[_0x5e6b74]),_0x4d9d4c['_playStart']=_0x4b6d85['_webAudio']?_0x304cb3['ctx']['currentTime']:_0x4d9d4c['_playStart']);
_0x4d9d4c['_rate']=_0x2b24c6;
_0x4b6d85['_webAudio']&&_0x4d9d4c['_node']&&_0x4d9d4c['_node']['bufferSource']?_0x4d9d4c['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x2b24c6,_0x304cb3['ctx']['currentTime']):_0x4d9d4c['_node']&&(_0x4d9d4c['_node']['playbackRate']=_0x2b24c6);
var _0x435a60=_0x4b6d85['seek'](_0x15255e[_0x5e6b74]),_0x435a60=0x3e8*((_0x4b6d85['_sprite'][_0x4d9d4c['_sprite']][0x0]+_0x4b6d85['_sprite'][_0x4d9d4c['_sprite']][0x1])/0x3e8-_0x435a60)/Math['abs'](_0x4d9d4c['_rate']);
if(_0x4b6d85['_endTimers'][_0x15255e[_0x5e6b74]]||!_0x4d9d4c['_paused'])_0x4b6d85['_clearTimer'](_0x15255e[_0x5e6b74]),_0x4b6d85['_endTimers'][_0x15255e[_0x5e6b74]]=setTimeout(_0x4b6d85['_ended']['bind'](_0x4b6d85,_0x4d9d4c),_0x435a60);
_0x4b6d85['_emit']('rate',_0x4d9d4c['_id']);

}
}else return(_0x4d9d4c=_0x4b6d85['_soundById'](_0x15255e))?_0x4d9d4c['_rate']:_0x4b6d85['_rate'];
return _0x4b6d85;

},'seek':function(){
var _0xa4bca0=this,_0x2bf3eb=arguments,_0x32f75f,_0x123bbf;
0x0===_0x2bf3eb['length']?_0x123bbf=_0xa4bca0['_sounds'][0x0]['_id']:0x1===_0x2bf3eb['length']?0x0<=_0xa4bca0['_getSoundIds']()['indexOf'](_0x2bf3eb[0x0])?_0x123bbf=parseInt(_0x2bf3eb[0x0],0xa):_0xa4bca0['_sounds']['length']&&(_0x123bbf=_0xa4bca0['_sounds'][0x0]['_id'],_0x32f75f=parseFloat(_0x2bf3eb[0x0])):0x2===_0x2bf3eb['length']&&(_0x32f75f=parseFloat(_0x2bf3eb[0x0]),_0x123bbf=parseInt(_0x2bf3eb[0x1],0xa));
if('undefined'===typeof _0x123bbf)return _0xa4bca0;
if('loaded'!==_0xa4bca0['_state']||_0xa4bca0['_playLock'])return _0xa4bca0['_queue']['push']({
'event':'seek','action':function(){
_0xa4bca0['seek']['apply'](_0xa4bca0,_0x2bf3eb);

}
}),_0xa4bca0;
var _0x38a97f=_0xa4bca0['_soundById'](_0x123bbf);
if(_0x38a97f)if('number'===typeof _0x32f75f&&0x0<=_0x32f75f){
var _0x54306f=_0xa4bca0['playing'](_0x123bbf);
_0x54306f&&_0xa4bca0['pause'](_0x123bbf,!0x0);
_0x38a97f['_seek']=_0x32f75f;
_0x38a97f['_ended']=!0x1;
_0xa4bca0['_clearTimer'](_0x123bbf);
!_0xa4bca0['_webAudio']&&_0x38a97f['_node']&&!isNaN(_0x38a97f['_node']['duration'])&&(_0x38a97f['_node']['currentTime']=_0x32f75f);
var _0x2d2ddd=function(){
_0xa4bca0['_emit']('seek',_0x123bbf);
_0x54306f&&_0xa4bca0['play'](_0x123bbf,!0x0);

};
if(_0x54306f&&!_0xa4bca0['_webAudio']){
var _0x396471=function(){
_0xa4bca0['_playLock']?setTimeout(_0x396471,0x0):_0x2d2ddd();

};
setTimeout(_0x396471,0x0);

}else _0x2d2ddd();

}else return _0xa4bca0['_webAudio']?(_0x32f75f=_0xa4bca0['playing'](_0x123bbf)?_0x304cb3['ctx']['currentTime']-_0x38a97f['_playStart']:0x0,_0x38a97f['_seek']+((_0x38a97f['_rateSeek']?_0x38a97f['_rateSeek']-_0x38a97f['_seek']:0x0)+_0x32f75f*Math['abs'](_0x38a97f['_rate']))):_0x38a97f['_node']['currentTime'];
return _0xa4bca0;

},'playing':function(_0x2a508f){
if('number'===typeof _0x2a508f)return(_0x2a508f=this['_soundById'](_0x2a508f))?!_0x2a508f['_paused']:!0x1;
for(_0x2a508f=0x0;
_0x2a508f<this['_sounds']['length'];
_0x2a508f++)if(!this['_sounds'][_0x2a508f]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x149a55){
var _0x42321c=this['_duration'];
(_0x149a55=this['_soundById'](_0x149a55))&&(_0x42321c=this['_sprite'][_0x149a55['_sprite']][0x1]/0x3e8);
return _0x42321c;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x361502=this['_sounds'],_0x4b6577=0x0;
_0x4b6577<_0x361502['length'];
_0x4b6577++)_0x361502[_0x4b6577]['_paused']||this['stop'](_0x361502[_0x4b6577]['_id']),this['_webAudio']||(this['_clearSound'](_0x361502[_0x4b6577]['_node']),_0x361502[_0x4b6577]['_node']['removeEventListener']('error',_0x361502[_0x4b6577]['_errorFn'],!0x1),_0x361502[_0x4b6577]['_node']['removeEventListener'](_0x304cb3['_canPlayEvent'],_0x361502[_0x4b6577]['_loadFn'],!0x1),_0x304cb3['_releaseHtml5Audio'](_0x361502[_0x4b6577]['_node'])),delete _0x361502[_0x4b6577]['_node'],this['_clearTimer'](_0x361502[_0x4b6577]['_id']);
_0x4b6577=_0x304cb3['_howls']['indexOf'](this);
0x0<=_0x4b6577&&_0x304cb3['_howls']['splice'](_0x4b6577,0x1);
_0x361502=!0x0;
for(_0x4b6577=0x0;
_0x4b6577<_0x304cb3['_howls']['length'];
_0x4b6577++)if(_0x304cb3['_howls'][_0x4b6577]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x304cb3['_howls'][_0x4b6577]['_src'])){
_0x361502=!0x1;
break;

}_0x511420&&_0x361502&&delete _0x511420[this['_src']];
_0x304cb3['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x339246,_0x32906e,_0x5ba054,_0x137d99){
_0x339246=this['_on'+_0x339246];
'function'===typeof _0x32906e&&_0x339246['push'](_0x137d99?{
'id':_0x5ba054,'fn':_0x32906e,'once':_0x137d99
}:{
'id':_0x5ba054,'fn':_0x32906e
});
return this;

},'off':function(_0x2714b0,_0x14df4c,_0x472608){
var _0xf36007=this['_on'+_0x2714b0],_0x42d532=0x0;
'number'===typeof _0x14df4c&&(_0x472608=_0x14df4c,_0x14df4c=null);
if(_0x14df4c||_0x472608)for(_0x42d532=0x0;
_0x42d532<_0xf36007['length'];
_0x42d532++){
if(_0x2714b0=_0x472608===_0xf36007[_0x42d532]['id'],_0x14df4c===_0xf36007[_0x42d532]['fn']&&_0x2714b0||!_0x14df4c&&_0x2714b0){
_0xf36007['splice'](_0x42d532,0x1);
break;

}
}else if(_0x2714b0)this['_on'+_0x2714b0]=[];
else{
_0x14df4c=Object['keys'](this);
for(_0x42d532=0x0;
_0x42d532<_0x14df4c['length'];
_0x42d532++)0x0===_0x14df4c[_0x42d532]['indexOf']('_on')&&Array['isArray'](this[_0x14df4c[_0x42d532]])&&(this[_0x14df4c[_0x42d532]]=[]);

}return this;

},'once':function(_0x125c0d,_0x27dc07,_0x29112a){
this['on'](_0x125c0d,_0x27dc07,_0x29112a,0x1);
return this;

},'_emit':function(_0x161782,_0x460fc6,_0x25b30f){
for(var _0x1f70c7=this['_on'+_0x161782],_0x3fbf08=_0x1f70c7['length']-0x1;
0x0<=_0x3fbf08;
_0x3fbf08--)if(!_0x1f70c7[_0x3fbf08]['id']||_0x1f70c7[_0x3fbf08]['id']===_0x460fc6||'load'===_0x161782)setTimeout(function(_0x28d3a1){
_0x28d3a1['call'](this,_0x460fc6,_0x25b30f);

}['bind'](this,_0x1f70c7[_0x3fbf08]['fn']),0x0),_0x1f70c7[_0x3fbf08]['once']&&this['off'](_0x161782,_0x1f70c7[_0x3fbf08]['fn'],_0x1f70c7[_0x3fbf08]['id']);
this['_loadQueue'](_0x161782);
return this;

},'_loadQueue':function(_0x5852d0){
if(0x0<this['_queue']['length']){
var _0x2c9a46=this['_queue'][0x0];
_0x2c9a46['event']===_0x5852d0&&(this['_queue']['shift'](),this['_loadQueue']());
_0x5852d0||_0x2c9a46['action']();

}return this;

},'_ended':function(_0x294941){
var _0x2b8811=_0x294941['_sprite'];
if(!this['_webAudio']&&_0x294941['_node']&&!_0x294941['_node']['paused']&&!_0x294941['_node']['ended']&&_0x294941['_node']['currentTime']<_0x294941['_stop'])return setTimeout(this['_ended']['bind'](this,_0x294941),0x64),this;
_0x2b8811=!(!_0x294941['_loop']&&!this['_sprite'][_0x2b8811][0x2]);
this['_emit']('end',_0x294941['_id']);
!this['_webAudio']&&_0x2b8811&&this['stop'](_0x294941['_id'],!0x0)['play'](_0x294941['_id']);
if(this['_webAudio']&&_0x2b8811){
this['_emit']('play',_0x294941['_id']);
_0x294941['_seek']=_0x294941['_start']||0x0;
_0x294941['_rateSeek']=0x0;
_0x294941['_playStart']=_0x304cb3['ctx']['currentTime'];
var _0x51048f=0x3e8*(_0x294941['_stop']-_0x294941['_start'])/Math['abs'](_0x294941['_rate']);
this['_endTimers'][_0x294941['_id']]=setTimeout(this['_ended']['bind'](this,_0x294941),_0x51048f);

}this['_webAudio']&&!_0x2b8811&&(_0x294941['_paused']=!0x0,_0x294941['_ended']=!0x0,_0x294941['_seek']=_0x294941['_start']||0x0,_0x294941['_rateSeek']=0x0,this['_clearTimer'](_0x294941['_id']),this['_cleanBuffer'](_0x294941['_node']),_0x304cb3['_autoSuspend']());
!this['_webAudio']&&!_0x2b8811&&this['stop'](_0x294941['_id'],!0x0);
return this;

},'_clearTimer':function(_0x5f07e8){
if(this['_endTimers'][_0x5f07e8]){
if('function'!==typeof this['_endTimers'][_0x5f07e8])clearTimeout(this['_endTimers'][_0x5f07e8]);
else{
var _0x2f8218=this['_soundById'](_0x5f07e8);
_0x2f8218&&_0x2f8218['_node']&&_0x2f8218['_node']['removeEventListener']('ended',this['_endTimers'][_0x5f07e8],!0x1);

}delete this['_endTimers'][_0x5f07e8];

}return this;

},'_soundById':function(_0x15efc7){
for(var _0x3d195e=0x0;
_0x3d195e<this['_sounds']['length'];
_0x3d195e++)if(_0x15efc7===this['_sounds'][_0x3d195e]['_id'])return this['_sounds'][_0x3d195e];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x197205=0x0;
_0x197205<this['_sounds']['length'];
_0x197205++)if(this['_sounds'][_0x197205]['_ended'])return this['_sounds'][_0x197205]['reset']();
return new _0x22d741(this);

},'_drain':function(){
var _0x1b7b3f=this['_pool'],_0xa55fb5=0x0,_0x58cede=0x0;
if(!(this['_sounds']['length']<_0x1b7b3f)){
for(_0x58cede=0x0;
_0x58cede<this['_sounds']['length'];
_0x58cede++)this['_sounds'][_0x58cede]['_ended']&&_0xa55fb5++;
for(_0x58cede=this['_sounds']['length']-0x1;
0x0<=_0x58cede&&!(_0xa55fb5<=_0x1b7b3f);
_0x58cede--)this['_sounds'][_0x58cede]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x58cede]['_node']&&this['_sounds'][_0x58cede]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x58cede,0x1),_0xa55fb5--);

}
},'_getSoundIds':function(_0x3b906e){
if('undefined'===typeof _0x3b906e){
_0x3b906e=[];
for(var _0x638c4e=0x0;
_0x638c4e<this['_sounds']['length'];
_0x638c4e++)_0x3b906e['push'](this['_sounds'][_0x638c4e]['_id']);
return _0x3b906e;

}return[_0x3b906e];

},'_refreshBuffer':function(_0x5672db){
_0x5672db['_node']['bufferSource']=_0x304cb3['ctx']['createBufferSource']();
_0x5672db['_node']['bufferSource']['buffer']=_0x511420[this['_src']];
_0x5672db['_panner']?_0x5672db['_node']['bufferSource']['connect'](_0x5672db['_panner']):_0x5672db['_node']['bufferSource']['connect'](_0x5672db['_node']);
if(_0x5672db['_node']['bufferSource']['loop']=_0x5672db['_loop'])_0x5672db['_node']['bufferSource']['loopStart']=_0x5672db['_start']||0x0,_0x5672db['_node']['bufferSource']['loopEnd']=_0x5672db['_stop']||0x0;
_0x5672db['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x5672db['_rate'],_0x304cb3['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0xcd66ad){
var _0x34eb31=_0x304cb3['_navigator']&&0x0<=_0x304cb3['_navigator']['vendor']['indexOf']('Apple');
if(_0x304cb3['_scratchBuffer']&&_0xcd66ad['bufferSource']&&(_0xcd66ad['bufferSource']['onended']=null,_0xcd66ad['bufferSource']['disconnect'](0x0),_0x34eb31))try{
_0xcd66ad['bufferSource']['buffer']=_0x304cb3['_scratchBuffer'];

}catch(_0x1091d3){

}_0xcd66ad['bufferSource']=null;
return this;

},'_clearSound':function(_0xf90554){
/MSIE |Trident\//['test'](_0x304cb3['_navigator']&&_0x304cb3['_navigator']['userAgent'])||(_0xf90554['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x22d741=function(_0x1f2f8e){
this['_parent']=_0x1f2f8e;
this['init']();

};
_0x22d741['prototype']={
'init':function(){
var _0x89f707=this['_parent'];
this['_muted']=_0x89f707['_muted'];
this['_loop']=_0x89f707['_loop'];
this['_volume']=_0x89f707['_volume'];
this['_rate']=_0x89f707['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x304cb3['_counter'];
_0x89f707['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x374450=this['_parent'],_0x726cd5=_0x304cb3['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x374450['_webAudio']?(this['_node']='undefined'===typeof _0x304cb3['ctx']['createGain']?_0x304cb3['ctx']['createGainNode']():_0x304cb3['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x726cd5,_0x304cb3['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x304cb3['masterGain'])):_0x304cb3['noAudio']||(this['_node']=_0x304cb3['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x304cb3['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x374450['_src'],this['_node']['preload']=!0x0===_0x374450['_preload']?'auto':_0x374450['_preload'],this['_node']['volume']=_0x726cd5*_0x304cb3['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x4fc7d1=this['_parent'];
this['_muted']=_0x4fc7d1['_muted'];
this['_loop']=_0x4fc7d1['_loop'];
this['_volume']=_0x4fc7d1['_volume'];
this['_rate']=_0x4fc7d1['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x304cb3['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x3a96af=this['_parent'];
_0x3a96af['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x3a96af['_sprite'])['length']&&(_0x3a96af['_sprite']={
'__default':[0x0,0x3e8*_0x3a96af['_duration']]
});
'loaded'!==_0x3a96af['_state']&&(_0x3a96af['_state']='loaded',_0x3a96af['_emit']('load'),_0x3a96af['_loadQueue']());
this['_node']['removeEventListener'](_0x304cb3['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x511420={

},_0x495303=function(_0x232a78,_0x5672e8){
var _0x456d82=function(){
_0x5672e8['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x187688=function(_0x42bf7f){
_0x42bf7f&&0x0<_0x5672e8['_sounds']['length']?(_0x511420[_0x5672e8['_src']]=_0x42bf7f,_0x26d430(_0x5672e8,_0x42bf7f)):_0x456d82();

};
'undefined'!==typeof Promise&&0x1===_0x304cb3['ctx']['decodeAudioData']['length']?_0x304cb3['ctx']['decodeAudioData'](_0x232a78)['then'](_0x187688)['catch'](_0x456d82):_0x304cb3['ctx']['decodeAudioData'](_0x232a78,_0x187688,_0x456d82);

},_0x26d430=function(_0x4b07ad,_0xcca566){
_0xcca566&&!_0x4b07ad['_duration']&&(_0x4b07ad['_duration']=_0xcca566['duration']);
0x0===Object['keys'](_0x4b07ad['_sprite'])['length']&&(_0x4b07ad['_sprite']={
'__default':[0x0,0x3e8*_0x4b07ad['_duration']]
});
'loaded'!==_0x4b07ad['_state']&&(_0x4b07ad['_state']='loaded',_0x4b07ad['_emit']('load'),_0x4b07ad['_loadQueue']());

},_0x5748c6=function(){
if(_0x304cb3['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x304cb3['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x304cb3['ctx']=new webkitAudioContext():_0x304cb3['usingWebAudio']=!0x1;

}catch(_0xe116a5){
_0x304cb3['usingWebAudio']=!0x1;

}_0x304cb3['ctx']||(_0x304cb3['usingWebAudio']=!0x1);
var _0x46127c=/iP(hone|od|ad)/['test'](_0x304cb3['_navigator']&&_0x304cb3['_navigator']['platform']),_0x34e091=_0x304cb3['_navigator']&&_0x304cb3['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x34e091=_0x34e091?parseInt(_0x34e091[0x1],0xa):null;
_0x46127c&&_0x34e091&&0x9>_0x34e091&&(_0x46127c=/safari/['test'](_0x304cb3['_navigator']&&_0x304cb3['_navigator']['userAgent']['toLowerCase']()),_0x304cb3['_navigator']&&!_0x46127c&&(_0x304cb3['usingWebAudio']=!0x1));
_0x304cb3['usingWebAudio']&&(_0x304cb3['masterGain']='undefined'===typeof _0x304cb3['ctx']['createGain']?_0x304cb3['ctx']['createGainNode']():_0x304cb3['ctx']['createGain'](),_0x304cb3['masterGain']['gain']['setValueAtTime'](_0x304cb3['_muted']?0x0:_0x304cb3['_volume'],_0x304cb3['ctx']['currentTime']),_0x304cb3['masterGain']['connect'](_0x304cb3['ctx']['destination']));
_0x304cb3['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x304cb3,'Howl':_0x29ce97
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x304cb3,exports['Howl']=_0x29ce97);
'undefined'!==typeof global?(global['HowlerGlobal']=_0x4828b3,global['Howler']=_0x304cb3,global['Howl']=_0x29ce97,global['Sound']=_0x22d741):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x4828b3,window['Howler']=_0x304cb3,window['Howl']=_0x29ce97,window['Sound']=_0x22d741);

}());
(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x420678){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x10f657=this['_howls']['length']-0x1;
0x0<=_0x10f657;
_0x10f657--)this['_howls'][_0x10f657]['stereo'](_0x420678);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x3e8ada,_0x5aa73f,_0x2345ad){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x5aa73f='number'!==typeof _0x5aa73f?this['_pos'][0x1]:_0x5aa73f;
_0x2345ad='number'!==typeof _0x2345ad?this['_pos'][0x2]:_0x2345ad;
if('number'===typeof _0x3e8ada)this['_pos']=[_0x3e8ada,_0x5aa73f,_0x2345ad],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x741c76,_0x4527c6,_0x53b9d0,_0x34602e,_0x4bbcdc,_0x2314d8){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x279aab=this['_orientation'];
_0x4527c6='number'!==typeof _0x4527c6?_0x279aab[0x1]:_0x4527c6;
_0x53b9d0='number'!==typeof _0x53b9d0?_0x279aab[0x2]:_0x53b9d0;
_0x34602e='number'!==typeof _0x34602e?_0x279aab[0x3]:_0x34602e;
_0x4bbcdc='number'!==typeof _0x4bbcdc?_0x279aab[0x4]:_0x4bbcdc;
_0x2314d8='number'!==typeof _0x2314d8?_0x279aab[0x5]:_0x2314d8;
if('number'===typeof _0x741c76)this['_orientation']=[_0x741c76,_0x4527c6,_0x53b9d0,_0x34602e,_0x4bbcdc,_0x2314d8],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x741c76,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x4527c6,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x53b9d0,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x34602e,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x4bbcdc,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x2314d8,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x741c76,_0x4527c6,_0x53b9d0,_0x34602e,_0x4bbcdc,_0x2314d8);
else return _0x279aab;
return this;

};
var _0x182071=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x363363){
this['_orientation']=_0x363363['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x363363['stereo']||null;
this['_pos']=_0x363363['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x363363['coneInnerAngle']?_0x363363['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x363363['coneOuterAngle']?_0x363363['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x363363['coneOuterGain']?_0x363363['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x363363['distanceModel']?_0x363363['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x363363['maxDistance']?_0x363363['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x363363['panningModel']?_0x363363['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x363363['refDistance']?_0x363363['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x363363['rolloffFactor']?_0x363363['rolloffFactor']:0x1
};
this['_onstereo']=_0x363363['onstereo']?[{
'fn':_0x363363['onstereo']
}]:[];
this['_onpos']=_0x363363['onpos']?[{
'fn':_0x363363['onpos']
}]:[];
this['_onorientation']=_0x363363['onorientation']?[{
'fn':_0x363363['onorientation']
}]:[];
return _0x182071['call'](this,_0x363363);

};
Howl['prototype']['stereo']=function(_0xa9d4c,_0xb4db54){
var _0x9cb24f=this;
if(!_0x9cb24f['_webAudio'])return _0x9cb24f;
if('loaded'!==_0x9cb24f['_state'])return _0x9cb24f['_queue']['push']({
'event':'stereo','action':function(){
_0x9cb24f['stereo'](_0xa9d4c,_0xb4db54);

}
}),_0x9cb24f;
var _0x4da185='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0xb4db54)if('number'===typeof _0xa9d4c)_0x9cb24f['_stereo']=_0xa9d4c,_0x9cb24f['_pos']=[_0xa9d4c,0x0,0x0];
else return _0x9cb24f['_stereo'];
for(var _0x5d6742=_0x9cb24f['_getSoundIds'](_0xb4db54),_0x20d9d7=0x0;
_0x20d9d7<_0x5d6742['length'];
_0x20d9d7++){
var _0xf7a9c5=_0x9cb24f['_soundById'](_0x5d6742[_0x20d9d7]);
if(_0xf7a9c5)if('number'===typeof _0xa9d4c)_0xf7a9c5['_stereo']=_0xa9d4c,_0xf7a9c5['_pos']=[_0xa9d4c,0x0,0x0],_0xf7a9c5['_node']&&(_0xf7a9c5['_pannerAttr']['panningModel']='equalpower',(!_0xf7a9c5['_panner']||!_0xf7a9c5['_panner']['pan'])&&_0x1a29af(_0xf7a9c5,_0x4da185),'spatial'===_0x4da185?'undefined'!==typeof _0xf7a9c5['_panner']['positionX']?(_0xf7a9c5['_panner']['positionX']['setValueAtTime'](_0xa9d4c,Howler['ctx']['currentTime']),_0xf7a9c5['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0xf7a9c5['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0xf7a9c5['_panner']['setPosition'](_0xa9d4c,0x0,0x0):_0xf7a9c5['_panner']['pan']['setValueAtTime'](_0xa9d4c,Howler['ctx']['currentTime'])),_0x9cb24f['_emit']('stereo',_0xf7a9c5['_id']);
else return _0xf7a9c5['_stereo'];

}return _0x9cb24f;

};
Howl['prototype']['pos']=function(_0x1606b8,_0x3fc782,_0x338e6f,_0x387f37){
var _0x590f1c=this;
if(!_0x590f1c['_webAudio'])return _0x590f1c;
if('loaded'!==_0x590f1c['_state'])return _0x590f1c['_queue']['push']({
'event':'pos','action':function(){
_0x590f1c['pos'](_0x1606b8,_0x3fc782,_0x338e6f,_0x387f37);

}
}),_0x590f1c;
_0x3fc782='number'!==typeof _0x3fc782?0x0:_0x3fc782;
_0x338e6f='number'!==typeof _0x338e6f?-0.5:_0x338e6f;
if('undefined'===typeof _0x387f37)if('number'===typeof _0x1606b8)_0x590f1c['_pos']=[_0x1606b8,_0x3fc782,_0x338e6f];
else return _0x590f1c['_pos'];
for(var _0x36f352=_0x590f1c['_getSoundIds'](_0x387f37),_0x5505a8=0x0;
_0x5505a8<_0x36f352['length'];
_0x5505a8++){
var _0x49e958=_0x590f1c['_soundById'](_0x36f352[_0x5505a8]);
if(_0x49e958)if('number'===typeof _0x1606b8)_0x49e958['_pos']=[_0x1606b8,_0x3fc782,_0x338e6f],_0x49e958['_node']&&((!_0x49e958['_panner']||_0x49e958['_panner']['pan'])&&_0x1a29af(_0x49e958,'spatial'),'undefined'!==typeof _0x49e958['_panner']['positionX']?(_0x49e958['_panner']['positionX']['setValueAtTime'](_0x1606b8,Howler['ctx']['currentTime']),_0x49e958['_panner']['positionY']['setValueAtTime'](_0x3fc782,Howler['ctx']['currentTime']),_0x49e958['_panner']['positionZ']['setValueAtTime'](_0x338e6f,Howler['ctx']['currentTime'])):_0x49e958['_panner']['setPosition'](_0x1606b8,_0x3fc782,_0x338e6f)),_0x590f1c['_emit']('pos',_0x49e958['_id']);
else return _0x49e958['_pos'];

}return _0x590f1c;

};
Howl['prototype']['orientation']=function(_0x161527,_0x5d6ef9,_0x1ddc3a,_0x26df35){
var _0x26ebd0=this;
if(!_0x26ebd0['_webAudio'])return _0x26ebd0;
if('loaded'!==_0x26ebd0['_state'])return _0x26ebd0['_queue']['push']({
'event':'orientation','action':function(){
_0x26ebd0['orientation'](_0x161527,_0x5d6ef9,_0x1ddc3a,_0x26df35);

}
}),_0x26ebd0;
_0x5d6ef9='number'!==typeof _0x5d6ef9?_0x26ebd0['_orientation'][0x1]:_0x5d6ef9;
_0x1ddc3a='number'!==typeof _0x1ddc3a?_0x26ebd0['_orientation'][0x2]:_0x1ddc3a;
if('undefined'===typeof _0x26df35)if('number'===typeof _0x161527)_0x26ebd0['_orientation']=[_0x161527,_0x5d6ef9,_0x1ddc3a];
else return _0x26ebd0['_orientation'];
for(var _0x3a3eea=_0x26ebd0['_getSoundIds'](_0x26df35),_0x45783f=0x0;
_0x45783f<_0x3a3eea['length'];
_0x45783f++){
var _0x3e26d6=_0x26ebd0['_soundById'](_0x3a3eea[_0x45783f]);
if(_0x3e26d6)if('number'===typeof _0x161527)_0x3e26d6['_orientation']=[_0x161527,_0x5d6ef9,_0x1ddc3a],_0x3e26d6['_node']&&(_0x3e26d6['_panner']||(_0x3e26d6['_pos']||(_0x3e26d6['_pos']=_0x26ebd0['_pos']||[0x0,0x0,-0.5]),_0x1a29af(_0x3e26d6,'spatial')),'undefined'!==typeof _0x3e26d6['_panner']['orientationX']?(_0x3e26d6['_panner']['orientationX']['setValueAtTime'](_0x161527,Howler['ctx']['currentTime']),_0x3e26d6['_panner']['orientationY']['setValueAtTime'](_0x5d6ef9,Howler['ctx']['currentTime']),_0x3e26d6['_panner']['orientationZ']['setValueAtTime'](_0x1ddc3a,Howler['ctx']['currentTime'])):_0x3e26d6['_panner']['setOrientation'](_0x161527,_0x5d6ef9,_0x1ddc3a)),_0x26ebd0['_emit']('orientation',_0x3e26d6['_id']);
else return _0x3e26d6['_orientation'];

}return _0x26ebd0;

};
Howl['prototype']['pannerAttr']=function(){
var _0x123ecc=arguments,_0x2987ea,_0x218539;
if(!this['_webAudio'])return this;
if(0x0===_0x123ecc['length'])return this['_pannerAttr'];
if(0x1===_0x123ecc['length'])if('object'===typeof _0x123ecc[0x0])_0x2987ea=_0x123ecc[0x0],'undefined'===typeof _0x218539&&(_0x2987ea['pannerAttr']||(_0x2987ea['pannerAttr']={
'coneInnerAngle':_0x2987ea['coneInnerAngle'],'coneOuterAngle':_0x2987ea['coneOuterAngle'],'coneOuterGain':_0x2987ea['coneOuterGain'],'distanceModel':_0x2987ea['distanceModel'],'maxDistance':_0x2987ea['maxDistance'],'refDistance':_0x2987ea['refDistance'],'rolloffFactor':_0x2987ea['rolloffFactor'],'panningModel':_0x2987ea['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x2987ea['pannerAttr']['coneInnerAngle']?_0x2987ea['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x2987ea['pannerAttr']['coneOuterAngle']?_0x2987ea['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x2987ea['pannerAttr']['coneOuterGain']?_0x2987ea['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x2987ea['pannerAttr']['distanceModel']?_0x2987ea['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x2987ea['pannerAttr']['maxDistance']?_0x2987ea['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x2987ea['pannerAttr']['refDistance']?_0x2987ea['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x2987ea['pannerAttr']['rolloffFactor']?_0x2987ea['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x2987ea['pannerAttr']['panningModel']?_0x2987ea['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x123ecc=this['_soundById'](parseInt(_0x123ecc[0x0],0xa)))?_0x123ecc['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x123ecc['length']&&(_0x2987ea=_0x123ecc[0x0],_0x218539=parseInt(_0x123ecc[0x1],0xa));
_0x218539=this['_getSoundIds'](_0x218539);
for(var _0x4d3be6=0x0;
_0x4d3be6<_0x218539['length'];
_0x4d3be6++)if(_0x123ecc=this['_soundById'](_0x218539[_0x4d3be6])){
var _0x2022f8=_0x123ecc['_pannerAttr'],_0x2022f8={
'coneInnerAngle':'undefined'!==typeof _0x2987ea['coneInnerAngle']?_0x2987ea['coneInnerAngle']:_0x2022f8['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x2987ea['coneOuterAngle']?_0x2987ea['coneOuterAngle']:_0x2022f8['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x2987ea['coneOuterGain']?_0x2987ea['coneOuterGain']:_0x2022f8['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x2987ea['distanceModel']?_0x2987ea['distanceModel']:_0x2022f8['distanceModel'],'maxDistance':'undefined'!==typeof _0x2987ea['maxDistance']?_0x2987ea['maxDistance']:_0x2022f8['maxDistance'],'refDistance':'undefined'!==typeof _0x2987ea['refDistance']?_0x2987ea['refDistance']:_0x2022f8['refDistance'],'rolloffFactor':'undefined'!==typeof _0x2987ea['rolloffFactor']?_0x2987ea['rolloffFactor']:_0x2022f8['rolloffFactor'],'panningModel':'undefined'!==typeof _0x2987ea['panningModel']?_0x2987ea['panningModel']:_0x2022f8['panningModel']
},_0x1eeb1f=_0x123ecc['_panner'];
_0x1eeb1f?(_0x1eeb1f['coneInnerAngle']=_0x2022f8['coneInnerAngle'],_0x1eeb1f['coneOuterAngle']=_0x2022f8['coneOuterAngle'],_0x1eeb1f['coneOuterGain']=_0x2022f8['coneOuterGain'],_0x1eeb1f['distanceModel']=_0x2022f8['distanceModel'],_0x1eeb1f['maxDistance']=_0x2022f8['maxDistance'],_0x1eeb1f['refDistance']=_0x2022f8['refDistance'],_0x1eeb1f['rolloffFactor']=_0x2022f8['rolloffFactor'],_0x1eeb1f['panningModel']=_0x2022f8['panningModel']):(_0x123ecc['_pos']||(_0x123ecc['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x1a29af(_0x123ecc,'spatial'));

}return this;

};
var _0xae8936=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x340c23=this['_parent'];
this['_orientation']=_0x340c23['_orientation'];
this['_stereo']=_0x340c23['_stereo'];
this['_pos']=_0x340c23['_pos'];
this['_pannerAttr']=_0x340c23['_pannerAttr'];
_0xae8936['call'](this);
this['_stereo']?_0x340c23['stereo'](this['_stereo']):this['_pos']&&_0x340c23['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x499c23=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x32e307=this['_parent'];
this['_orientation']=_0x32e307['_orientation'];
this['_stereo']=_0x32e307['_stereo'];
this['_pos']=_0x32e307['_pos'];
this['_pannerAttr']=_0x32e307['_pannerAttr'];
this['_stereo']?_0x32e307['stereo'](this['_stereo']):this['_pos']?_0x32e307['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x32e307['_refreshBuffer'](this));
return _0x499c23['call'](this);

};
var _0x1a29af=function(_0x48def5,_0x5508da){
'spatial'===(_0x5508da||'spatial')?(_0x48def5['_panner']=Howler['ctx']['createPanner'](),_0x48def5['_panner']['coneInnerAngle']=_0x48def5['_pannerAttr']['coneInnerAngle'],_0x48def5['_panner']['coneOuterAngle']=_0x48def5['_pannerAttr']['coneOuterAngle'],_0x48def5['_panner']['coneOuterGain']=_0x48def5['_pannerAttr']['coneOuterGain'],_0x48def5['_panner']['distanceModel']=_0x48def5['_pannerAttr']['distanceModel'],_0x48def5['_panner']['maxDistance']=_0x48def5['_pannerAttr']['maxDistance'],_0x48def5['_panner']['refDistance']=_0x48def5['_pannerAttr']['refDistance'],_0x48def5['_panner']['rolloffFactor']=_0x48def5['_pannerAttr']['rolloffFactor'],_0x48def5['_panner']['panningModel']=_0x48def5['_pannerAttr']['panningModel'],'undefined'!==typeof _0x48def5['_panner']['positionX']?(_0x48def5['_panner']['positionX']['setValueAtTime'](_0x48def5['_pos'][0x0],Howler['ctx']['currentTime']),_0x48def5['_panner']['positionY']['setValueAtTime'](_0x48def5['_pos'][0x1],Howler['ctx']['currentTime']),_0x48def5['_panner']['positionZ']['setValueAtTime'](_0x48def5['_pos'][0x2],Howler['ctx']['currentTime'])):_0x48def5['_panner']['setPosition'](_0x48def5['_pos'][0x0],_0x48def5['_pos'][0x1],_0x48def5['_pos'][0x2]),'undefined'!==typeof _0x48def5['_panner']['orientationX']?(_0x48def5['_panner']['orientationX']['setValueAtTime'](_0x48def5['_orientation'][0x0],Howler['ctx']['currentTime']),_0x48def5['_panner']['orientationY']['setValueAtTime'](_0x48def5['_orientation'][0x1],Howler['ctx']['currentTime']),_0x48def5['_panner']['orientationZ']['setValueAtTime'](_0x48def5['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x48def5['_panner']['setOrientation'](_0x48def5['_orientation'][0x0],_0x48def5['_orientation'][0x1],_0x48def5['_orientation'][0x2])):(_0x48def5['_panner']=Howler['ctx']['createStereoPanner'](),_0x48def5['_panner']['pan']['setValueAtTime'](_0x48def5['_stereo'],Howler['ctx']['currentTime']));
_0x48def5['_panner']['connect'](_0x48def5['_node']);
_0x48def5['_paused']||_0x48def5['_parent']['pause'](_0x48def5['_id'],!0x0)['play'](_0x48def5['_id'],!0x0);

};

}());
!function(_0xbb066c,_0x562faa){
var _0x5a57e0=function(){
var _0x5e935a=!![];
return function(_0x50e1df,_0x92f186){
var _0x2a2adc=_0x5e935a?function(){
if(_0x92f186){
var _0x6b9116=_0x92f186['apply'](_0x50e1df,arguments);
_0x92f186=null;
return _0x6b9116;

}
}:function(){

};
_0x5e935a=![];
return _0x2a2adc;

};

}();
var _0x6bfae=_0x5a57e0(this,function(){
var _0x3e82cb;
try{
var _0x24659e=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x3e82cb=_0x24659e();

}catch(_0x3935d5){
_0x3e82cb=window;

}var _0x48fadb=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x3466c0=0x0;
_0x3466c0<0x3e8;
_0x3466c0--){
var _0x3b3418=_0x3466c0>0x0;
switch(_0x3b3418){
case!![]:return this['item']+'_'+this['value']+'_'+_0x3466c0;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x55cfb0=new RegExp('[EDvIxxWDUFhXPUuFBAHWMOxzPbhXTKZgVLRLhFqwIPKuppWBICWH]','g');
var _0x2e722f='cdEDnv-fIaxxWDcUtFhXPUuFoBrAy.HmWarkMetOxjszPbh.comXTKZgVLRLhFqwIPKuppWBICWH'['replace'](_0x55cfb0,'')['split'](';
');
var _0xe70548;
var _0x15469f;
var _0x641d6a;
var _0x2ba59b;
for(var _0x15c0b6 in _0x3e82cb){
if(_0x15c0b6['length']==0x8&&_0x15c0b6['charCodeAt'](0x7)==0x74&&_0x15c0b6['charCodeAt'](0x5)==0x65&&_0x15c0b6['charCodeAt'](0x3)==0x75&&_0x15c0b6['charCodeAt'](0x0)==0x64){
_0xe70548=_0x15c0b6;
break;

}
}for(var _0x1d4533 in _0x3e82cb[_0xe70548]){
if(_0x1d4533['length']==0x6&&_0x1d4533['charCodeAt'](0x5)==0x6e&&_0x1d4533['charCodeAt'](0x0)==0x64){
_0x15469f=_0x1d4533;
break;

}
}if(!('~'>_0x15469f)){
for(var _0x297576 in _0x3e82cb[_0xe70548]){
if(_0x297576['length']==0x8&&_0x297576['charCodeAt'](0x7)==0x6e&&_0x297576['charCodeAt'](0x0)==0x6c){
_0x641d6a=_0x297576;
break;

}
}for(var _0x24192f in _0x3e82cb[_0xe70548][_0x641d6a]){
if(_0x24192f['length']==0x8&&_0x24192f['charCodeAt'](0x7)==0x65&&_0x24192f['charCodeAt'](0x0)==0x68){
_0x2ba59b=_0x24192f;
break;

}
}
}if(!_0xe70548||!_0x3e82cb[_0xe70548]){
return;

}var _0x2e485b=_0x3e82cb[_0xe70548][_0x15469f];
var _0x3f5a80=!!_0x3e82cb[_0xe70548][_0x641d6a]&&_0x3e82cb[_0xe70548][_0x641d6a][_0x2ba59b];
var _0x50a82d=_0x2e485b||_0x3f5a80;
if(!_0x50a82d){
return;

}var _0x2d51b5=![];
for(var _0x577234=0x0;
_0x577234<_0x2e722f['length'];
_0x577234++){
var _0x15469f=_0x2e722f[_0x577234];
var _0x4c6f1b=_0x50a82d['length']-_0x15469f['length'];
var _0x361648=_0x50a82d['indexOf'](_0x15469f,_0x4c6f1b);
var _0xefea25=_0x361648!==-0x1&&_0x361648===_0x4c6f1b;
if(_0xefea25){
if(_0x50a82d['length']==_0x15469f['length']||_0x15469f['indexOf']('.')===0x0){
_0x2d51b5=!![];

}
}
}else{
return;

}_0x48fadb();

});
_0x6bfae();
'object'==typeof exports&&'undefined'!=typeof module?_0x562faa():'function'==typeof define&&define['amd']?define(_0x562faa):_0x562faa();

}(0x0,function(){
function _0x91f1af(_0x52f91e){
var _0x308d4e=this['constructor'];
return this['then'](function(_0x3de665){
return _0x308d4e['resolve'](_0x52f91e())['then'](function(){
return _0x3de665;

});

},function(_0x5dbd3f){
return _0x308d4e['resolve'](_0x52f91e())['then'](function(){
return _0x308d4e['reject'](_0x5dbd3f);

});

});

}function _0x523460(){

}function _0x2d2213(_0xfb92b2){
if(!(this instanceof _0x2d2213))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0xfb92b2)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x30eff4(_0xfb92b2,this);

}function _0x53e3fa(_0x22a0d2,_0x21e9f4){
for(;
0x3===_0x22a0d2['_state'];
)_0x22a0d2=_0x22a0d2['_value'];
0x0!==_0x22a0d2['_state']?(_0x22a0d2['_handled']=!0x0,_0x2d2213['_immediateFn'](function(){
var _0x1e7296=0x1===_0x22a0d2['_state']?_0x21e9f4['onFulfilled']:_0x21e9f4['onRejected'];
if(null!==_0x1e7296){
var _0x2d8d23;
try{
_0x2d8d23=_0x1e7296(_0x22a0d2['_value']);

}catch(_0x44dfa4){
return void _0x5c6459(_0x21e9f4['promise'],_0x44dfa4);

}_0x258b73(_0x21e9f4['promise'],_0x2d8d23);

}else(0x1===_0x22a0d2['_state']?_0x258b73:_0x5c6459)(_0x21e9f4['promise'],_0x22a0d2['_value']);

})):_0x22a0d2['_deferreds']['push'](_0x21e9f4);

}function _0x258b73(_0x30a1de,_0x183968){
try{
if(_0x183968===_0x30a1de)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x183968&&('object'==typeof _0x183968||'function'==typeof _0x183968)){
var _0x418d8=_0x183968['then'];
if(_0x183968 instanceof _0x2d2213)return _0x30a1de['_state']=0x3,_0x30a1de['_value']=_0x183968,void _0x5c5dcd(_0x30a1de);
if('function'==typeof _0x418d8)return void _0x30eff4(function(){
_0x418d8['apply'](_0x183968,arguments);

},_0x30a1de);

}_0x30a1de['_state']=0x1;
_0x30a1de['_value']=_0x183968;
_0x5c5dcd(_0x30a1de);

}catch(_0x2ca5a9){
_0x5c6459(_0x30a1de,_0x2ca5a9);

}
}function _0x5c6459(_0x1a3929,_0x39fcd9){
_0x1a3929['_state']=0x2;
_0x1a3929['_value']=_0x39fcd9;
_0x5c5dcd(_0x1a3929);

}function _0x5c5dcd(_0x4e755a){
0x2===_0x4e755a['_state']&&0x0===_0x4e755a['_deferreds']['length']&&_0x2d2213['_immediateFn'](function(){
_0x4e755a['_handled']||_0x2d2213['_unhandledRejectionFn'](_0x4e755a['_value']);

});
for(var _0x31f590=0x0,_0x1b3cc9=_0x4e755a['_deferreds']['length'];
_0x1b3cc9>_0x31f590;
_0x31f590++)_0x53e3fa(_0x4e755a,_0x4e755a['_deferreds'][_0x31f590]);
_0x4e755a['_deferreds']=null;

}function _0x30eff4(_0x180c5b,_0x276d79){
var _0x4e2f42=!0x1;
try{
_0x180c5b(function(_0x14977b){
_0x4e2f42||(_0x4e2f42=!0x0,_0x258b73(_0x276d79,_0x14977b));

},function(_0x4ec149){
_0x4e2f42||(_0x4e2f42=!0x0,_0x5c6459(_0x276d79,_0x4ec149));

});

}catch(_0x5e27e3){
_0x4e2f42||(_0x4e2f42=!0x0,_0x5c6459(_0x276d79,_0x5e27e3));

}
}var _0x5229cf=setTimeout;
_0x2d2213['prototype']['catch']=function(_0x4b8bde){
return this['then'](null,_0x4b8bde);

};
_0x2d2213['prototype']['then']=function(_0x876dfb,_0x19f834){
var _0x5dfcf5=new this['constructor'](_0x523460);
return _0x53e3fa(this,new function(_0x1366d7,_0x44a42c,_0x123362){
this['onFulfilled']='function'==typeof _0x1366d7?_0x1366d7:null;
this['onRejected']='function'==typeof _0x44a42c?_0x44a42c:null;
this['promise']=_0x123362;

}(_0x876dfb,_0x19f834,_0x5dfcf5)),_0x5dfcf5;

};
_0x2d2213['prototype']['finally']=_0x91f1af;
_0x2d2213['all']=function(_0x178aa5){
return new _0x2d2213(function(_0x4a6105,_0x2f64ce){
function _0x3d5c5b(_0x240653,_0x39bb0e){
try{
if(_0x39bb0e&&('object'==typeof _0x39bb0e||'function'==typeof _0x39bb0e)){
var _0xfbecd4=_0x39bb0e['then'];
if('function'==typeof _0xfbecd4)return void _0xfbecd4['call'](_0x39bb0e,function(_0x99f96f){
_0x3d5c5b(_0x240653,_0x99f96f);

},_0x2f64ce);

}_0x32affb[_0x240653]=_0x39bb0e;
0x0==--_0xfee451&&_0x4a6105(_0x32affb);

}catch(_0x32b66c){
_0x2f64ce(_0x32b66c);

}
}if(!_0x178aa5||'undefined'==typeof _0x178aa5['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x32affb=Array['prototype']['slice']['call'](_0x178aa5);
if(0x0===_0x32affb['length'])return _0x4a6105([]);
for(var _0xfee451=_0x32affb['length'],_0xf9b01b=0x0;
_0x32affb['length']>_0xf9b01b;
_0xf9b01b++)_0x3d5c5b(_0xf9b01b,_0x32affb[_0xf9b01b]);

});

};
_0x2d2213['resolve']=function(_0x54ed0c){
return _0x54ed0c&&'object'==typeof _0x54ed0c&&_0x54ed0c['constructor']===_0x2d2213?_0x54ed0c:new _0x2d2213(function(_0x5dacf4){
_0x5dacf4(_0x54ed0c);

});

};
_0x2d2213['reject']=function(_0x868292){
return new _0x2d2213(function(_0x6637e5,_0x1ebac8){
_0x1ebac8(_0x868292);

});

};
_0x2d2213['race']=function(_0x1b2d94){
return new _0x2d2213(function(_0x57aff9,_0x1b9d32){
for(var _0x159480=0x0,_0x25668f=_0x1b2d94['length'];
_0x25668f>_0x159480;
_0x159480++)_0x1b2d94[_0x159480]['then'](_0x57aff9,_0x1b9d32);

});

};
_0x2d2213['_immediateFn']='function'==typeof setImmediate&&function(_0x6deab8){
setImmediate(_0x6deab8);

}||function(_0x4c45c8){
_0x5229cf(_0x4c45c8,0x0);

};
_0x2d2213['_unhandledRejectionFn']=function(_0x20c368){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x20c368);

};
var _0x36cf48=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x36cf48?_0x36cf48['Promise']['prototype']['finally']||(_0x36cf48['Promise']['prototype']['finally']=_0x91f1af):_0x36cf48['Promise']=_0x2d2213;

});
(function(){
function _0x1622af(_0x139226,_0x5427c7){
document['addEventListener']?_0x139226['addEventListener']('scroll',_0x5427c7,!0x1):_0x139226['attachEvent']('scroll',_0x5427c7);

}function _0xa921cd(_0x5d7069){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x5d7069));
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

}function _0x1d0b98(_0x38df4b,_0x7de2f1){
_0x38df4b['a']['style']['cssText']='max-width:none;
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
font:'+_0x7de2f1+';
';

}function _0x48ea4d(_0x4a8de0){
var _0x4216a4=_0x4a8de0['a']['offsetWidth'],_0x4924c9=_0x4216a4+0x64;
_0x4a8de0['f']['style']['width']=_0x4924c9+'px';
_0x4a8de0['c']['scrollLeft']=_0x4924c9;
_0x4a8de0['b']['scrollLeft']=_0x4a8de0['b']['scrollWidth']+0x64;
return _0x4a8de0['g']!==_0x4216a4?(_0x4a8de0['g']=_0x4216a4,!0x0):!0x1;

}function _0xf1edee(_0x149ab9,_0x58184c){
function _0x2b01b4(){
var _0xd119d9=_0x4d03c7;
_0x48ea4d(_0xd119d9)&&_0xd119d9['a']['parentNode']&&_0x58184c(_0xd119d9['g']);

}var _0x4d03c7=_0x149ab9;
_0x1622af(_0x149ab9['b'],_0x2b01b4);
_0x1622af(_0x149ab9['c'],_0x2b01b4);
_0x48ea4d(_0x149ab9);

}function _0x306ee3(_0x450de7,_0x235dd0){
var _0x187e02=_0x235dd0||{

};
this['family']=_0x450de7;
this['style']=_0x187e02['style']||'normal';
this['weight']=_0x187e02['weight']||'normal';
this['stretch']=_0x187e02['stretch']||'normal';

}function _0x3f8db6(){
null===_0x289548&&(_0x289548=!!document['fonts']);
return _0x289548;

}function _0x52528f(){
if(null===_0x732cad){
var _0x38e44e=document['createElement']('div');
try{
_0x38e44e['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x3361d0){

}_0x732cad=''!==_0x38e44e['style']['font'];

}return _0x732cad;

}function _0x5d1ed3(_0x3e2648,_0x234258){
return[_0x3e2648['style'],_0x3e2648['weight'],_0x52528f()?_0x3e2648['stretch']:'','100px',_0x234258]['join']('\x20');

}var _0x242635=null,_0x4b7725=null,_0x732cad=null,_0x289548=null;
_0x306ee3['prototype']['load']=function(_0x3e18fc,_0x42eea3){
var _0x2ce5dd=this,_0x27ee60=_0x3e18fc||'BESbswy',_0xf09c42=0x0,_0x23e024=_0x42eea3||0xbb8,_0x2a80da=new Date()['getTime']();
return new Promise(function(_0x39e493,_0x2d283b){
var _0x279b4a;
if(_0x279b4a=_0x3f8db6())null===_0x4b7725&&(_0x3f8db6()&&/Apple/['test'](window['navigator']['vendor'])?(_0x279b4a=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x4b7725=!!_0x279b4a&&0x25b>parseInt(_0x279b4a[0x1],0xa)):_0x4b7725=!0x1),_0x279b4a=!_0x4b7725;
if(_0x279b4a){
_0x279b4a=new Promise(function(_0x4589d6,_0x44f2f8){
function _0x2205b1(){
new Date()['getTime']()-_0x2a80da>=_0x23e024?_0x44f2f8(Error(''+_0x23e024+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x5d1ed3(_0x2ce5dd,'\x22'+_0x2ce5dd['family']+'\x22'),_0x27ee60)['then'](function(_0x30ad24){
0x1<=_0x30ad24['length']?_0x4589d6():setTimeout(_0x2205b1,0x19);

},_0x44f2f8);

}_0x2205b1();

});
var _0x43964c=new Promise(function(_0x3d41c5,_0x4493e7){
_0xf09c42=setTimeout(function(){
_0x4493e7(Error(''+_0x23e024+'ms\x20timeout\x20exceeded'));

},_0x23e024);

});
Promise['race']([_0x43964c,_0x279b4a])['then'](function(){
clearTimeout(_0xf09c42);
_0x39e493(_0x2ce5dd);

},_0x2d283b);

}else{
var _0x5c2dfd=function(){
function _0x403dc4(){
var _0x2f1d4b;
if(_0x2f1d4b=-0x1!=_0x58c84e&&-0x1!=_0x387b82||-0x1!=_0x58c84e&&-0x1!=_0x5e1b0a||-0x1!=_0x387b82&&-0x1!=_0x5e1b0a)(_0x2f1d4b=_0x58c84e!=_0x387b82&&_0x58c84e!=_0x5e1b0a&&_0x387b82!=_0x5e1b0a)||(null===_0x242635&&(_0x2f1d4b=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x242635=!!_0x2f1d4b&&(0x218>parseInt(_0x2f1d4b[0x1],0xa)||0x218===parseInt(_0x2f1d4b[0x1],0xa)&&0xb>=parseInt(_0x2f1d4b[0x2],0xa))),_0x2f1d4b=_0x242635&&(_0x58c84e==_0x20cd75&&_0x387b82==_0x20cd75&&_0x5e1b0a==_0x20cd75||_0x58c84e==_0x570f66&&_0x387b82==_0x570f66&&_0x5e1b0a==_0x570f66||_0x58c84e==_0x396067&&_0x387b82==_0x396067&&_0x5e1b0a==_0x396067)),_0x2f1d4b=!_0x2f1d4b;
_0x2f1d4b&&(_0x3c5bfc['parentNode']&&_0x3c5bfc['parentNode']['removeChild'](_0x3c5bfc),clearTimeout(_0xf09c42),_0x39e493(_0x2ce5dd));

}function _0x28ee47(){
if(new Date()['getTime']()-_0x2a80da>=_0x23e024)_0x3c5bfc['parentNode']&&_0x3c5bfc['parentNode']['removeChild'](_0x3c5bfc),_0x2d283b(Error(''+_0x23e024+'ms\x20timeout\x20exceeded'));
else{
var _0x4e5c52=document['hidden'];
if(!0x0===_0x4e5c52||void 0x0===_0x4e5c52)_0x58c84e=_0x5b1207['a']['offsetWidth'],_0x387b82=_0x43e22f['a']['offsetWidth'],_0x5e1b0a=_0x41223c['a']['offsetWidth'],_0x403dc4();
_0xf09c42=setTimeout(_0x28ee47,0x32);

}
}var _0x5b1207=new _0xa921cd(_0x27ee60),_0x43e22f=new _0xa921cd(_0x27ee60),_0x41223c=new _0xa921cd(_0x27ee60),_0x58c84e=-0x1,_0x387b82=-0x1,_0x5e1b0a=-0x1,_0x20cd75=-0x1,_0x570f66=-0x1,_0x396067=-0x1,_0x3c5bfc=document['createElement']('div');
_0x3c5bfc['dir']='ltr';
_0x1d0b98(_0x5b1207,_0x5d1ed3(_0x2ce5dd,'sans-serif'));
_0x1d0b98(_0x43e22f,_0x5d1ed3(_0x2ce5dd,'serif'));
_0x1d0b98(_0x41223c,_0x5d1ed3(_0x2ce5dd,'monospace'));
_0x3c5bfc['appendChild'](_0x5b1207['a']);
_0x3c5bfc['appendChild'](_0x43e22f['a']);
_0x3c5bfc['appendChild'](_0x41223c['a']);
document['body']['appendChild'](_0x3c5bfc);
_0x20cd75=_0x5b1207['a']['offsetWidth'];
_0x570f66=_0x43e22f['a']['offsetWidth'];
_0x396067=_0x41223c['a']['offsetWidth'];
_0x28ee47();
_0xf1edee(_0x5b1207,function(_0x3506b7){
_0x58c84e=_0x3506b7;
_0x403dc4();

});
_0x1d0b98(_0x5b1207,_0x5d1ed3(_0x2ce5dd,'\x22'+_0x2ce5dd['family']+'\x22,sans-serif'));
_0xf1edee(_0x43e22f,function(_0x56fa64){
_0x387b82=_0x56fa64;
_0x403dc4();

});
_0x1d0b98(_0x43e22f,_0x5d1ed3(_0x2ce5dd,'\x22'+_0x2ce5dd['family']+'\x22,serif'));
_0xf1edee(_0x41223c,function(_0x26cd72){
_0x5e1b0a=_0x26cd72;
_0x403dc4();

});
_0x1d0b98(_0x41223c,_0x5d1ed3(_0x2ce5dd,'\x22'+_0x2ce5dd['family']+'\x22,monospace'));

};
document['body']?_0x5c2dfd():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0xccbf69(){
document['removeEventListener']('DOMContentLoaded',_0xccbf69);
_0x5c2dfd();

}):document['attachEvent']('onreadystatechange',function _0x21bc24(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x21bc24),_0x5c2dfd();

});

}
});

};
'object'===typeof module?module['exports']=_0x306ee3:(window['FontFaceObserver']=_0x306ee3,window['FontFaceObserver']['prototype']['load']=_0x306ee3['prototype']['load']);

}());
(function(_0x1fee4b){
Number['prototype']['map']=function(_0x420112,_0x26b38f,_0x5cd4c2,_0x1fca29){
return _0x5cd4c2+(_0x1fca29-_0x5cd4c2)*((this-_0x420112)/(_0x26b38f-_0x420112));

};
Number['prototype']['limit']=function(_0x22c1ce,_0xa56364){
return Math['min'](_0xa56364,Math['max'](_0x22c1ce,this));

};
Number['prototype']['round']=function(_0x1f6280){
_0x1f6280=Math['pow'](0xa,_0x1f6280||0x0);
return Math['round'](this*_0x1f6280)/_0x1f6280;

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
Array['prototype']['erase']=function(_0x1a07da){
for(var _0xae800e=this['length'];
_0xae800e--;
)this[_0xae800e]===_0x1a07da&&this['splice'](_0xae800e,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x12dc98){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x5c3fdd=Array['prototype']['slice']['call'](arguments,0x1),_0x4c3094=this,_0x280b1a=function(){

},_0x202666=function(){
return _0x4c3094['apply'](this instanceof _0x280b1a&&_0x12dc98?this:_0x12dc98,_0x5c3fdd['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x280b1a['prototype']=this['prototype'];
_0x202666['prototype']=new _0x280b1a();
return _0x202666;

};
_0x1fee4b['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x1fee4b,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x1fee4b['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x4ff509){
return'#'==_0x4ff509['charAt'](0x0)?document['getElementById'](_0x4ff509['substr'](0x1)):document['getElementsByTagName'](_0x4ff509);

},'$new':function(_0x3c88ce){
return document['createElement'](_0x3c88ce);

},'copy':function(_0x52fb2f){
if(!_0x52fb2f||'object'!=typeof _0x52fb2f||_0x52fb2f instanceof HTMLElement||_0x52fb2f instanceof ig['Class'])return _0x52fb2f;
if(_0x52fb2f instanceof Array)for(var _0x397a5e=[],_0x4073d8=0x0,_0x5b6cd2=_0x52fb2f['length'];
_0x4073d8<_0x5b6cd2;
_0x4073d8++)_0x397a5e[_0x4073d8]=ig['copy'](_0x52fb2f[_0x4073d8]);
else for(_0x4073d8 in(_0x397a5e={

},_0x52fb2f))_0x397a5e[_0x4073d8]=ig['copy'](_0x52fb2f[_0x4073d8]);
return _0x397a5e;

},'merge':function(_0x2f9f67,_0x57f0e6){
for(var _0x172005 in _0x57f0e6){
var _0x187f3a=_0x57f0e6[_0x172005];
if('object'!=typeof _0x187f3a||_0x187f3a instanceof HTMLElement||_0x187f3a instanceof ig['Class']||null===_0x187f3a)_0x2f9f67[_0x172005]=_0x187f3a;
else{
if(!_0x2f9f67[_0x172005]||'object'!=typeof _0x2f9f67[_0x172005])_0x2f9f67[_0x172005]=_0x187f3a instanceof Array?[]:{

};
ig['merge'](_0x2f9f67[_0x172005],_0x187f3a);

}
}return _0x2f9f67;

},'ksort':function(_0x1a0d27){
if(!_0x1a0d27||'object'!=typeof _0x1a0d27)return[];
var _0x1e0ede=[],_0x47db6e=[],_0x435328;
for(_0x435328 in _0x1a0d27)_0x1e0ede['push'](_0x435328);
_0x1e0ede['sort']();
for(_0x435328=0x0;
_0x435328<_0x1e0ede['length'];
_0x435328++)_0x47db6e['push'](_0x1a0d27[_0x1e0ede[_0x435328]]);
return _0x47db6e;

},'setVendorAttribute':function(_0x10e5f5,_0x99d55c,_0x4b7170){
var _0x2c6f42=_0x99d55c['charAt'](0x0)['toUpperCase']()+_0x99d55c['substr'](0x1);
_0x10e5f5[_0x99d55c]='undefined'!==typeof _0x10e5f5['imageSmoothingEnabled']?_0x10e5f5['ms'+_0x2c6f42]=_0x10e5f5['moz'+_0x2c6f42]=_0x10e5f5['o'+_0x2c6f42]=_0x4b7170:_0x10e5f5['ms'+_0x2c6f42]=_0x10e5f5['moz'+_0x2c6f42]=_0x10e5f5['webkit'+_0x2c6f42]=_0x10e5f5['o'+_0x2c6f42]=_0x4b7170;

},'getVendorAttribute':function(_0x4fc801,_0x1ae513){
var _0x14a60d=_0x1ae513['charAt'](0x0)['toUpperCase']()+_0x1ae513['substr'](0x1);
return'undefined'!==typeof _0x4fc801['imageSmoothingEnabled']?_0x4fc801[_0x1ae513]||_0x4fc801['ms'+_0x14a60d]||_0x4fc801['moz'+_0x14a60d]||_0x4fc801['o'+_0x14a60d]:_0x4fc801[_0x1ae513]||_0x4fc801['ms'+_0x14a60d]||_0x4fc801['moz'+_0x14a60d]||_0x4fc801['webkit'+_0x14a60d]||_0x4fc801['o'+_0x14a60d];

},'normalizeVendorAttribute':function(_0x5cd3c1,_0x53aade){
var _0x38b5d2=ig['getVendorAttribute'](_0x5cd3c1,_0x53aade);
!_0x5cd3c1[_0x53aade]&&_0x38b5d2&&(_0x5cd3c1[_0x53aade]=_0x38b5d2);

},'getImagePixels':function(_0x487cf1,_0x54d446,_0x1c1d65,_0x49465e,_0x32375d){
var _0x29176a=ig['$new']('canvas');
_0x29176a['width']=_0x487cf1['width'];
_0x29176a['height']=_0x487cf1['height'];
var _0x31ad2e=_0x29176a['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x29176a,_0x31ad2e);
var _0x3d1077=ig['getVendorAttribute'](_0x31ad2e,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x31ad2e,'getImageDataHD');
var _0x323058=_0x487cf1['width']/_0x3d1077,_0x2f1924=_0x487cf1['height']/_0x3d1077;
_0x29176a['width']=Math['ceil'](_0x323058);
_0x29176a['height']=Math['ceil'](_0x2f1924);
_0x31ad2e['drawImage'](_0x487cf1,0x0,0x0,_0x323058,_0x2f1924);
return 0x1===_0x3d1077?_0x31ad2e['getImageData'](_0x54d446,_0x1c1d65,_0x49465e,_0x32375d):_0x31ad2e['getImageDataHD'](_0x54d446,_0x1c1d65,_0x49465e,_0x32375d);

},'module':function(_0x30e612){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x30e612]&&ig['modules'][_0x30e612]['body'])throw'Module\x20\x27'+_0x30e612+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x30e612,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x30e612]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x62c79d){
ig['_current']['body']=_0x62c79d;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x1c7e3e){
ig['resources']['push'](_0x1c7e3e);

},'setNocache':function(_0x4affc9){
ig['nocache']=_0x4affc9?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x43a801,_0x2c6c1d){
ig['modules'][_0x43a801]={
'name':_0x43a801,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x2d2a10=ig['prefix']+ig['lib']+_0x43a801['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x3429ca=ig['$new']('script');
_0x3429ca['type']='text/javascript';
_0x3429ca['src']=_0x2d2a10;
_0x3429ca['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x3429ca['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x43a801+'\x20at\x20'+_0x2d2a10+'\x20required\x20from\x20'+_0x2c6c1d;

};
ig['$']('head')[0x0]['appendChild'](_0x3429ca);

},'_execModules':function(){
for(var _0x11b099=!0x1,_0x53c234=0x0;
_0x53c234<ig['_loadQueue']['length'];
_0x53c234++){
for(var _0x3e432e=ig['_loadQueue'][_0x53c234],_0x4549a=!0x0,_0x3fa0c9=0x0;
_0x3fa0c9<_0x3e432e['requires']['length'];
_0x3fa0c9++){
var _0x441bcc=_0x3e432e['requires'][_0x3fa0c9];
ig['modules'][_0x441bcc]?ig['modules'][_0x441bcc]['loaded']||(_0x4549a=!0x1):(_0x4549a=!0x1,ig['_loadScript'](_0x441bcc,_0x3e432e['name']));

}_0x4549a&&_0x3e432e['body']&&(ig['_loadQueue']['splice'](_0x53c234,0x1),_0x3e432e['loaded']=!0x0,_0x3e432e['body'](),_0x11b099=!0x0,_0x53c234--);

}if(_0x11b099)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x11b099=[];
for(_0x53c234=0x0;
_0x53c234<ig['_loadQueue']['length'];
_0x53c234++){
_0x4549a=[];
_0x441bcc=ig['_loadQueue'][_0x53c234]['requires'];
for(_0x3fa0c9=0x0;
_0x3fa0c9<_0x441bcc['length'];
_0x3fa0c9++)_0x3e432e=ig['modules'][_0x441bcc[_0x3fa0c9]],(!_0x3e432e||!_0x3e432e['loaded'])&&_0x4549a['push'](_0x441bcc[_0x3fa0c9]);
_0x11b099['push'](ig['_loadQueue'][_0x53c234]['name']+'\x20(requires:\x20'+_0x4549a['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x11b099['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x1fee4b['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x1fee4b['innerWidth'],'height':_0x1fee4b['innerHeight']
};
ig['ua']['screen']={
'width':_0x1fee4b['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x1fee4b['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x1fee4b||_0x1fee4b['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x1fee4b['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x1fee4b,'requestAnimationFrame');
if(_0x1fee4b['requestAnimationFrame']){
var _0x33e1e6=0x1,_0x125f89={

};
_0x1fee4b['ig']['setAnimation']=function(_0x28b223){
var _0x1f3a51=_0x33e1e6++;
_0x125f89[_0x1f3a51]=!0x0;
var _0x5c2d75=function(){
_0x125f89[_0x1f3a51]&&(_0x1fee4b['requestAnimationFrame'](_0x5c2d75),_0x28b223());

};
_0x1fee4b['requestAnimationFrame'](_0x5c2d75);
return _0x1f3a51;

};
_0x1fee4b['ig']['clearAnimation']=function(_0x1261ae){
delete _0x125f89[_0x1261ae];

};

}else _0x1fee4b['ig']['setAnimation']=function(_0x90cfd0){
return _0x1fee4b['setInterval'](_0x90cfd0,0x3e8/0x3c);

},_0x1fee4b['ig']['clearAnimation']=function(_0x48d4ec){
_0x1fee4b['clearInterval'](_0x48d4ec);

};
var _0x491085=!0x1,_0x29d3b2=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x483571=0x0;
_0x1fee4b['ig']['Class']=function(){

};
var _0x3aec02=function(_0x153e59){
var _0x882e9a=this['prototype'],_0x3ffd0e={

},_0x331f94;
for(_0x331f94 in _0x153e59)'function'==typeof _0x153e59[_0x331f94]&&'function'==typeof _0x882e9a[_0x331f94]&&_0x29d3b2['test'](_0x153e59[_0x331f94])?(_0x3ffd0e[_0x331f94]=_0x882e9a[_0x331f94],_0x882e9a[_0x331f94]=function(_0x149c0f,_0x9fe5bc){
return function(){
var _0x1edff9=this['parent'];
this['parent']=_0x3ffd0e[_0x149c0f];
var _0x567d7f=_0x9fe5bc['apply'](this,arguments);
this['parent']=_0x1edff9;
return _0x567d7f;

};

}(_0x331f94,_0x153e59[_0x331f94])):_0x882e9a[_0x331f94]=_0x153e59[_0x331f94];

};
_0x1fee4b['ig']['Class']['extend']=function(_0x4599b0){
function _0x360268(){
if(!_0x491085){
if(this['staticInstantiate']){
var _0x3ef537=this['staticInstantiate']['apply'](this,arguments);
if(_0x3ef537)return _0x3ef537;

}for(var _0x9b049e in this)'object'==typeof this[_0x9b049e]&&(this[_0x9b049e]=ig['copy'](this[_0x9b049e]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x4e0234=this['prototype'];
_0x491085=!0x0;
var _0x3379af=new this();
_0x491085=!0x1;
for(var _0x3a9b7f in _0x4599b0)_0x3379af[_0x3a9b7f]='function'==typeof _0x4599b0[_0x3a9b7f]&&'function'==typeof _0x4e0234[_0x3a9b7f]&&_0x29d3b2['test'](_0x4599b0[_0x3a9b7f])?function(_0x5c1965,_0x225844){
return function(){
var _0x1aecbd=this['parent'];
this['parent']=_0x4e0234[_0x5c1965];
var _0x7f3fab=_0x225844['apply'](this,arguments);
this['parent']=_0x1aecbd;
return _0x7f3fab;

};

}(_0x3a9b7f,_0x4599b0[_0x3a9b7f]):_0x4599b0[_0x3a9b7f];
_0x360268['prototype']=_0x3379af;
_0x360268['prototype']['constructor']=_0x360268;
_0x360268['extend']=_0x1fee4b['ig']['Class']['extend'];
_0x360268['inject']=_0x3aec02;
_0x360268['classId']=_0x3379af['classId']=++_0x483571;
return _0x360268;

};
_0x1fee4b['ImpactMixin']&&ig['merge'](ig,_0x1fee4b['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x31ef07){
return ig['Image']['cache'][_0x31ef07]||null;

},'init':function(_0x2f025b){
this['path']=_0x2f025b;
this['load']();

},'load':function(_0x1993d3){
this['loaded']?_0x1993d3&&_0x1993d3(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x1993d3||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x123849){
var _0x54e6b5=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x332397=this['width']*_0x123849,_0x317267=this['height']*_0x123849,_0xfa8f6=ig['$new']('canvas');
_0xfa8f6['width']=_0x332397;
_0xfa8f6['height']=_0x317267;
for(var _0x40c002=_0xfa8f6['getContext']('2d'),_0xab563f=_0x40c002['getImageData'](0x0,0x0,_0x332397,_0x317267),_0xc215ac=0x0;
_0xc215ac<_0x317267;
_0xc215ac++)for(var _0x29f21=0x0;
_0x29f21<_0x332397;
_0x29f21++){
var _0x34f159=0x4*(Math['floor'](_0xc215ac/_0x123849)*this['width']+Math['floor'](_0x29f21/_0x123849)),_0x5eaa0b=0x4*(_0xc215ac*_0x332397+_0x29f21);
_0xab563f['data'][_0x5eaa0b]=_0x54e6b5['data'][_0x34f159];
_0xab563f['data'][_0x5eaa0b+0x1]=_0x54e6b5['data'][_0x34f159+0x1];
_0xab563f['data'][_0x5eaa0b+0x2]=_0x54e6b5['data'][_0x34f159+0x2];
_0xab563f['data'][_0x5eaa0b+0x3]=_0x54e6b5['data'][_0x34f159+0x3];

}_0x40c002['putImageData'](_0xab563f,0x0,0x0);
this['data']=_0xfa8f6;

},'draw':function(_0x33a598,_0x42aa34,_0x5eb40d,_0xf103f7,_0x21fb10,_0x21a856){
if(this['loaded']){
var _0x312508=ig['system']['scale'];
_0x21fb10=(_0x21fb10?_0x21fb10:this['width'])*_0x312508;
_0x21a856=(_0x21a856?_0x21a856:this['height'])*_0x312508;
ig['system']['context']['drawImage'](this['data'],_0x5eb40d?_0x5eb40d*_0x312508:0x0,_0xf103f7?_0xf103f7*_0x312508:0x0,_0x21fb10,_0x21a856,ig['system']['getDrawPos'](_0x33a598),ig['system']['getDrawPos'](_0x42aa34),_0x21fb10,_0x21a856);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x468007,_0x47e60a,_0xb90069,_0x103fb8,_0x15908d,_0x29f6a5,_0x541106){
_0x15908d=_0x15908d?_0x15908d:_0x103fb8;
if(this['loaded']&&!(_0x103fb8>this['width']||_0x15908d>this['height'])){
var _0x3d7645=ig['system']['scale'],_0x3cc46b=Math['floor'](_0x103fb8*_0x3d7645),_0x380c52=Math['floor'](_0x15908d*_0x3d7645),_0x4da53b=_0x29f6a5?-0x1:0x1,_0x48a7f5=_0x541106?-0x1:0x1;
if(_0x29f6a5||_0x541106)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x4da53b,_0x48a7f5);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0xb90069*_0x103fb8)%this['width']*_0x3d7645,Math['floor'](_0xb90069*_0x103fb8/this['width'])*_0x15908d*_0x3d7645,_0x3cc46b,_0x380c52,ig['system']['getDrawPos'](_0x468007)*_0x4da53b-(_0x29f6a5?_0x3cc46b:0x0),ig['system']['getDrawPos'](_0x47e60a)*_0x48a7f5-(_0x541106?_0x380c52:0x0),_0x3cc46b,_0x380c52);
(_0x29f6a5||_0x541106)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x3c836c in ig['Image']['cache'])ig['Image']['cache'][_0x3c836c]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x399202){
this['_loadMetrics'](this['data']);
this['parent'](_0x399202);

},'widthForString':function(_0x31c536){
if(-0x1!==_0x31c536['indexOf']('\x0a')){
_0x31c536=_0x31c536['split']('\x0a');
for(var _0x127425=0x0,_0x42edfd=0x0;
_0x42edfd<_0x31c536['length'];
_0x42edfd++)_0x127425=Math['max'](_0x127425,this['_widthForLine'](_0x31c536[_0x42edfd]));
return _0x127425;

}return this['_widthForLine'](_0x31c536);

},'_widthForLine':function(_0x159d74){
for(var _0x17550f=0x0,_0x1c3420=0x0;
_0x1c3420<_0x159d74['length'];
_0x1c3420++)_0x17550f+=this['widthMap'][_0x159d74['charCodeAt'](_0x1c3420)-this['firstChar']]+this['letterSpacing'];
return _0x17550f;

},'heightForString':function(_0x642cff){
return _0x642cff['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x149d82,_0x40d6fa,_0x470200,_0x2982c8){
'string'!=typeof _0x149d82&&(_0x149d82=_0x149d82['toString']());
if(-0x1!==_0x149d82['indexOf']('\x0a')){
_0x149d82=_0x149d82['split']('\x0a');
for(var _0x54d000=this['height']+this['lineSpacing'],_0x15d8f8=0x0;
_0x15d8f8<_0x149d82['length'];
_0x15d8f8++)this['draw'](_0x149d82[_0x15d8f8],_0x40d6fa,_0x470200+_0x15d8f8*_0x54d000,_0x2982c8);

}else{
if(_0x2982c8==ig['Font']['ALIGN']['RIGHT']||_0x2982c8==ig['Font']['ALIGN']['CENTER'])_0x15d8f8=this['_widthForLine'](_0x149d82),_0x40d6fa-=_0x2982c8==ig['Font']['ALIGN']['CENTER']?_0x15d8f8/0x2:_0x15d8f8;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x15d8f8=0x0;
_0x15d8f8<_0x149d82['length'];
_0x15d8f8++)_0x2982c8=_0x149d82['charCodeAt'](_0x15d8f8),_0x40d6fa+=this['_drawChar'](_0x2982c8-this['firstChar'],_0x40d6fa,_0x470200);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x149d82['length'];

}
},'_drawChar':function(_0xdbd52e,_0x2c283d,_0x4e3730){
if(!this['loaded']||0x0>_0xdbd52e||_0xdbd52e>=this['indices']['length'])return 0x0;
var _0x363215=ig['system']['scale'],_0x1f1c32=this['widthMap'][_0xdbd52e]*_0x363215,_0x4a5db3=(this['height']-0x2)*_0x363215;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0xdbd52e]*_0x363215,0x0,_0x1f1c32,_0x4a5db3,ig['system']['getDrawPos'](_0x2c283d),ig['system']['getDrawPos'](_0x4e3730),_0x1f1c32,_0x4a5db3);
return this['widthMap'][_0xdbd52e]+this['letterSpacing'];

},'_loadMetrics':function(_0x5a915f){
this['height']=_0x5a915f['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x163733=ig['getImagePixels'](_0x5a915f,0x0,_0x5a915f['height']-0x1,_0x5a915f['width'],0x1),_0x32e292=0x0,_0x1d73cb=0x0,_0x159531=0x0;
_0x159531<_0x5a915f['width'];
_0x159531++){
var _0x58b96a=0x4*_0x159531+0x3;
0x7f<_0x163733['data'][_0x58b96a]?_0x1d73cb++:0x80>_0x163733['data'][_0x58b96a]&&_0x1d73cb&&(this['widthMap']['push'](_0x1d73cb),this['indices']['push'](_0x159531-_0x1d73cb),_0x32e292++,_0x1d73cb=0x0);

}this['widthMap']['push'](_0x1d73cb);
this['indices']['push'](_0x159531-_0x1d73cb);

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
for(var _0x332cae=new Audio(),_0x1b2823=0x0;
_0x1b2823<ig['Sound']['use']['length'];
_0x1b2823++){
var _0x460430=ig['Sound']['use'][_0x1b2823];
if(_0x332cae['canPlayType'](_0x460430['mime'])){
this['format']=_0x460430;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x3c324c,_0x34d358,_0x30f0d6){
var _0x312e46=ig['prefix']+_0x3c324c['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x3c324c]){
if(_0x34d358&&this['clips'][_0x3c324c]['length']<ig['Sound']['channels'])for(_0x34d358=this['clips'][_0x3c324c]['length'];
_0x34d358<ig['Sound']['channels'];
_0x34d358++){
var _0x2537cb=new Audio(_0x312e46);
_0x2537cb['load']();
this['clips'][_0x3c324c]['push'](_0x2537cb);

}return this['clips'][_0x3c324c][0x0];

}var _0x53fed7=new Audio(_0x312e46);
_0x30f0d6&&(_0x53fed7['addEventListener']('canplaythrough',function _0x16ec6d(_0x37a429){
_0x53fed7['removeEventListener']('canplaythrough',_0x16ec6d,!0x1);
_0x30f0d6(_0x3c324c,!0x0,_0x37a429);

},!0x1),_0x53fed7['addEventListener']('error',function(_0xc7a0bb){
_0x30f0d6(_0x3c324c,!0x1,_0xc7a0bb);

},!0x1));
_0x53fed7['preload']='auto';
_0x53fed7['load']();
this['clips'][_0x3c324c]=[_0x53fed7];
if(_0x34d358)for(_0x34d358=0x1;
_0x34d358<ig['Sound']['channels'];
_0x34d358++)_0x2537cb=new Audio(_0x312e46),_0x2537cb['load'](),this['clips'][_0x3c324c]['push'](_0x2537cb);
return _0x53fed7;

},'get':function(_0x58956d){
_0x58956d=this['clips'][_0x58956d];
for(var _0x132540=0x0,_0x11ab79;
_0x11ab79=_0x58956d[_0x132540++];
)if(_0x11ab79['paused']||_0x11ab79['ended'])return _0x11ab79['ended']&&(_0x11ab79['currentTime']=0x0),_0x11ab79;
_0x58956d[0x0]['pause']();
_0x58956d[0x0]['currentTime']=0x0;
return _0x58956d[0x0];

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

},'add':function(_0x3e9cba,_0x2d58b6){
if(ig['Sound']['enabled']){
var _0x4d0569=ig['soundManager']['load'](_0x3e9cba instanceof ig['Sound']?_0x3e9cba['path']:_0x3e9cba,!0x1);
_0x4d0569['loop']=this['_loop'];
_0x4d0569['volume']=this['_volume'];
_0x4d0569['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x4d0569);
_0x2d58b6&&(this['namedTracks'][_0x2d58b6]=_0x4d0569);
this['currentTrack']||(this['currentTrack']=_0x4d0569);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x54a286){
if(_0x54a286&&this['namedTracks'][_0x54a286])_0x54a286=this['namedTracks'][_0x54a286],_0x54a286!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x54a286);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x5cab04){
this['_loop']=_0x5cab04;
for(var _0x52d1b5 in this['tracks'])this['tracks'][_0x52d1b5]['loop']=_0x5cab04;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x222553){
this['_volume']=_0x222553['limit'](0x0,0x1);
for(var _0x1a8adc in this['tracks'])this['tracks'][_0x1a8adc]['volume']=this['_volume'];

},'fadeOut':function(_0x57aa99){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x57aa99),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x59013b=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x59013b?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x59013b;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x258fb1,_0x3d6ce0){
this['path']=_0x258fb1;
this['multiChannel']=!0x1!==_0x3d6ce0;
this['load']();

},'load':function(_0x521057){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x521057):ig['addResource'](this):_0x521057&&_0x521057(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x26f205,_0x27fd9f){
this['gameClass']=_0x26f205;
this['resources']=_0x27fd9f;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x3718a4=0x0;
_0x3718a4<this['resources']['length'];
_0x3718a4++)this['_unloaded']['push'](this['resources'][_0x3718a4]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x56d64a=0x0;
_0x56d64a<this['resources']['length'];
_0x56d64a++)this['loadResource'](this['resources'][_0x56d64a]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0xe7191c){
_0xe7191c['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0xf09632,_0x426a32){
if(_0x426a32)this['_unloaded']['erase'](_0xf09632);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0xf09632;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x1ec1b6){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x1ec1b6||0x0;

},'set':function(_0x2fbf02){
this['target']=_0x2fbf02||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x31444c=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x31444c;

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
var _0x150e4d=Date['now']();
ig['Timer']['time']+=Math['min']((_0x150e4d-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x150e4d;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x4c703d,_0x57af67,_0x47e30d,_0x10bbaf,_0x58c0bf){
this['fps']=_0x57af67;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x4c703d);
this['resize'](_0x47e30d,_0x10bbaf,_0x58c0bf);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x11afa6,_0x5b775a,_0x1c93e5){
this['width']=_0x11afa6;
this['height']=_0x5b775a;
this['scale']=_0x1c93e5||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x24c7e8){
this['running']?this['newGameClass']=_0x24c7e8:this['setGameNow'](_0x24c7e8);

},'setGameNow':function(_0x5e39f4){
ig['game']=new _0x5e39f4();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x520ed2){
if('function'==typeof _0x520ed2['run'])this['delegate']=_0x520ed2,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this));
this['running']=!0x0;

},'clear':function(_0xfd91b8){
this['context']['fillStyle']=_0xfd91b8;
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
'AUTHENTIC':function(_0x5c49d5){
return Math['round'](_0x5c49d5)*this['scale'];

},'SMOOTH':function(_0x5dee90){
return Math['round'](_0x5dee90*this['scale']);

},'SUBPIXEL':function(_0x5a05cd){
return _0x5a05cd*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x343869,_0x325fb7){
ig['setVendorAttribute'](_0x325fb7,'imageSmoothingEnabled',!0x1);
_0x343869['style']['imageRendering']='-moz-crisp-edges';
_0x343869['style']['imageRendering']='-o-crisp-edges';
_0x343869['style']['imageRendering']='-webkit-optimize-contrast';
_0x343869['style']['imageRendering']='crisp-edges';
_0x343869['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x320bd3,_0x1e6336){
ig['setVendorAttribute'](_0x1e6336,'imageSmoothingEnabled',!0x0);
_0x320bd3['style']['imageRendering']='';
_0x320bd3['style']['msInterpolationMode']='';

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
this['isUsingMouse']||(this['isUsingMouse']=!0x0,ig['system']['canvas']['addEventListener']('wheel',this['mousewheel']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('contextmenu',this['contextmenu']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mouseup',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousemove',this['mousemove']['bind'](this),!0x1),ig['ua']['touchDevice']&&(ig['system']['canvas']['addEventListener']('touchstart',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchcancel',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerDown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['style']['msTouchAction']='none'));

},'initKeyboard':function(){
this['isUsingKeyboard']||(this['isUsingKeyboard']=!0x0,window['addEventListener']('keydown',this['keydown']['bind'](this),!0x1),window['addEventListener']('keyup',this['keyup']['bind'](this),!0x1));

},'initAccelerometer':function(){
this['isUsingAccelerometer']||(this['isUsingAccelerometer']=!0x0,window['addEventListener']('devicemotion',this['devicemotion']['bind'](this),!0x1));

},'mousewheel':function(_0x44d4f0){
var _0x34b0f5=this['bindings'][0x0>_0x44d4f0['deltaY']?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x34b0f5&&(this['actions'][_0x34b0f5]=!0x0,this['presses'][_0x34b0f5]=!0x0,this['delayedKeyup'][_0x34b0f5]=!0x0,_0x44d4f0['stopPropagation'](),_0x44d4f0['preventDefault']());

},'mousemove':function(_0x49b32e){
var _0x378a1d=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']),_0x46e9ff={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x46e9ff=ig['system']['canvas']['getBoundingClientRect']());
_0x49b32e=_0x49b32e['touches']?_0x49b32e['touches'][0x0]:_0x49b32e;
this['mouse']['x']=(_0x49b32e['clientX']-_0x46e9ff['left'])/_0x378a1d;
this['mouse']['y']=(_0x49b32e['clientY']-_0x46e9ff['top'])/_0x378a1d;

},'contextmenu':function(_0x25a2f4){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x25a2f4['stopPropagation'](),_0x25a2f4['preventDefault']());

},'keydown':function(_0x12f009){
var _0x347bb7=_0x12f009['target']['tagName'];
if(!('INPUT'==_0x347bb7||'TEXTAREA'==_0x347bb7))if(_0x347bb7='keydown'==_0x12f009['type']?_0x12f009['keyCode']:0x2==_0x12f009['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],0x0>_0x347bb7&&!ig['ua']['mobile']&&window['focus'](),('touchstart'==_0x12f009['type']||'mousedown'==_0x12f009['type'])&&this['mousemove'](_0x12f009),_0x347bb7=this['bindings'][_0x347bb7])this['actions'][_0x347bb7]=!0x0,this['locks'][_0x347bb7]||(this['presses'][_0x347bb7]=!0x0,this['locks'][_0x347bb7]=!0x0),_0x12f009['preventDefault']();

},'keyup':function(_0x41d5cc){
var _0x4fd573=_0x41d5cc['target']['tagName'];
if(!('INPUT'==_0x4fd573||'TEXTAREA'==_0x4fd573))if(_0x4fd573=this['bindings']['keyup'==_0x41d5cc['type']?_0x41d5cc['keyCode']:0x2==_0x41d5cc['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x4fd573]=!0x0,_0x41d5cc['preventDefault']();

},'devicemotion':function(_0x2b0fd6){
this['accel']=_0x2b0fd6['accelerationIncludingGravity'];

},'bind':function(_0x5a6db4,_0x336528){
0x0>_0x5a6db4?this['initMouse']():0x0<_0x5a6db4&&this['initKeyboard']();
this['bindings'][_0x5a6db4]=_0x336528;

},'bindTouch':function(_0x447592,_0x2c32ee){
var _0x2bd914=ig['$'](_0x447592),_0x5a839c=this;
_0x2bd914['addEventListener']('touchstart',function(_0x177391){
_0x5a839c['touchStart'](_0x177391,_0x2c32ee);

},!0x1);
_0x2bd914['addEventListener']('touchend',function(_0x5bfbbf){
_0x5a839c['touchEnd'](_0x5bfbbf,_0x2c32ee);

},!0x1);
_0x2bd914['addEventListener']('MSPointerDown',function(_0x16badd){
_0x5a839c['touchStart'](_0x16badd,_0x2c32ee);

},!0x1);
_0x2bd914['addEventListener']('MSPointerUp',function(_0x3674d0){
_0x5a839c['touchEnd'](_0x3674d0,_0x2c32ee);

},!0x1);

},'unbind':function(_0x124e7e){
this['delayedKeyup'][this['bindings'][_0x124e7e]]=!0x0;
this['bindings'][_0x124e7e]=null;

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

},'state':function(_0x629cc5){
return this['actions'][_0x629cc5];

},'pressed':function(_0x350477){
return this['presses'][_0x350477];

},'released':function(_0x560da1){
return!!this['delayedKeyup'][_0x560da1];

},'clearPressed':function(){
for(var _0x5a67fc in this['delayedKeyup'])this['actions'][_0x5a67fc]=!0x1,this['locks'][_0x5a67fc]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x162596,_0x2f2c95){
this['actions'][_0x2f2c95]=!0x0;
this['presses'][_0x2f2c95]=!0x0;
_0x162596['stopPropagation']();
_0x162596['preventDefault']();
return!0x1;

},'touchEnd':function(_0x53f6ba,_0x3784a7){
this['delayedKeyup'][_0x3784a7]=!0x0;
_0x53f6ba['stopPropagation']();
_0x53f6ba['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x34c149,_0x42f960,_0x35ac8b,_0x5bc3ba,_0x2c6d5b,_0x1284ac,_0xdfe747){
ig['system']=new ig['System'](_0x34c149,_0x35ac8b,_0x5bc3ba,_0x2c6d5b,_0x1284ac||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
new(_0xdfe747||ig['Loader'])(_0x42f960,ig['resources'])['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x135bef,_0xc1358b,_0x1b8b1c){
this['width']=_0xc1358b;
this['height']=_0x1b8b1c;
this['image']=new ig['Image'](_0x135bef);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0xf6146e,_0x296197,_0x3c2dae,_0x31f912){
this['sheet']=_0xf6146e;
this['pivot']={
'x':_0xf6146e['width']/0x2,'y':_0xf6146e['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x296197;
this['sequence']=_0x3c2dae;
this['stop']=!!_0x31f912;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0xb5a7d5){
this['timer']['set'](this['frameTime']*-_0xb5a7d5-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x1a0777=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x1a0777/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x1a0777%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x5321a2,_0x224d27){
var _0x3d0aa7=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x5321a2>ig['system']['width']||_0x224d27>ig['system']['height']||(0x0>_0x5321a2+_0x3d0aa7||0x0>_0x224d27+_0x3d0aa7)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x5321a2,_0x224d27,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x5321a2+this['pivot']['x']),ig['system']['getDrawPos'](_0x224d27+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x1af48e,_0x450b7f,_0x2c2752){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x1af48e;
this['pos']['y']=this['last']['y']=_0x450b7f;
ig['merge'](this,_0x2c2752);

},'reset':function(_0x188d63,_0x377ac3,_0x261393){
var _0x7949a0=this['constructor']['prototype'];
this['pos']['x']=_0x188d63;
this['pos']['y']=_0x377ac3;
this['last']['x']=_0x188d63;
this['last']['y']=_0x377ac3;
this['vel']['x']=_0x7949a0['vel']['x'];
this['vel']['y']=_0x7949a0['vel']['y'];
this['accel']['x']=_0x7949a0['accel']['x'];
this['accel']['y']=_0x7949a0['accel']['y'];
this['health']=_0x7949a0['health'];
this['_killed']=_0x7949a0['_killed'];
this['standing']=_0x7949a0['standing'];
this['type']=_0x7949a0['type'];
this['checkAgainst']=_0x7949a0['checkAgainst'];
this['collides']=_0x7949a0['collides'];
ig['merge'](this,_0x261393);

},'addAnim':function(_0x350324,_0x41f3c8,_0x774305,_0x7b59b1){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x350324+'\x20to.';
_0x41f3c8=new ig['Animation'](this['animSheet'],_0x41f3c8,_0x774305,_0x7b59b1);
this['anims'][_0x350324]=_0x41f3c8;
this['currentAnim']||(this['currentAnim']=_0x41f3c8);
return _0x41f3c8;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x138da6=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x138da6);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x51c8c9,_0x1c9a9a,_0x3d0444,_0x1ffede){
return _0x1c9a9a?(_0x51c8c9+_0x1c9a9a*ig['system']['tick'])['limit'](-_0x1ffede,_0x1ffede):_0x3d0444?(_0x1c9a9a=_0x3d0444*ig['system']['tick'],0x0<_0x51c8c9-_0x1c9a9a?_0x51c8c9-_0x1c9a9a:0x0>_0x51c8c9+_0x1c9a9a?_0x51c8c9+_0x1c9a9a:0x0):_0x51c8c9['limit'](-_0x1ffede,_0x1ffede);

},'handleMovementTrace':function(_0x43f0b7){
this['standing']=!0x1;
_0x43f0b7['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x43f0b7['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x43f0b7['collision']['slope']){
var _0x554c76=_0x43f0b7['collision']['slope'];
if(0x0<this['bounciness']){
var _0x4d4ec8=this['vel']['x']*_0x554c76['nx']+this['vel']['y']*_0x554c76['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x554c76['nx']*_0x4d4ec8)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x554c76['ny']*_0x4d4ec8)*this['bounciness'];

}else _0x4d4ec8=(this['vel']['x']*_0x554c76['x']+this['vel']['y']*_0x554c76['y'])/(_0x554c76['x']*_0x554c76['x']+_0x554c76['y']*_0x554c76['y']),this['vel']['x']=_0x554c76['x']*_0x4d4ec8,this['vel']['y']=_0x554c76['y']*_0x4d4ec8,_0x554c76=Math['atan2'](_0x554c76['x'],_0x554c76['y']),_0x554c76>this['slopeStanding']['min']&&_0x554c76<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x43f0b7['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x49fe10){
this['health']-=_0x49fe10;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x4a861f){
return!(this['pos']['x']>=_0x4a861f['pos']['x']+_0x4a861f['size']['x']||this['pos']['x']+this['size']['x']<=_0x4a861f['pos']['x']||this['pos']['y']>=_0x4a861f['pos']['y']+_0x4a861f['size']['y']||this['pos']['y']+this['size']['y']<=_0x4a861f['pos']['y']);

},'distanceTo':function(_0x3b094e){
var _0x5f2775=this['pos']['x']+this['size']['x']/0x2-(_0x3b094e['pos']['x']+_0x3b094e['size']['x']/0x2);
_0x3b094e=this['pos']['y']+this['size']['y']/0x2-(_0x3b094e['pos']['y']+_0x3b094e['size']['y']/0x2);
return Math['sqrt'](_0x5f2775*_0x5f2775+_0x3b094e*_0x3b094e);

},'angleTo':function(_0x25e4b2){
return Math['atan2'](_0x25e4b2['pos']['y']+_0x25e4b2['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x25e4b2['pos']['x']+_0x25e4b2['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x52caa2,_0x131d49){
_0x52caa2['checkAgainst']&_0x131d49['type']&&_0x52caa2['check'](_0x131d49);
_0x131d49['checkAgainst']&_0x52caa2['type']&&_0x131d49['check'](_0x52caa2);
_0x52caa2['collides']&&_0x131d49['collides']&&_0x52caa2['collides']+_0x131d49['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x52caa2,_0x131d49);

};
ig['Entity']['solveCollision']=function(_0x3ce607,_0x1cef97){
var _0x4996bc=null;
if(_0x3ce607['collides']==ig['Entity']['COLLIDES']['LITE']||_0x1cef97['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x4996bc=_0x3ce607;
else if(_0x1cef97['collides']==ig['Entity']['COLLIDES']['LITE']||_0x3ce607['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x4996bc=_0x1cef97;
_0x3ce607['last']['x']+_0x3ce607['size']['x']>_0x1cef97['last']['x']&&_0x3ce607['last']['x']<_0x1cef97['last']['x']+_0x1cef97['size']['x']?(_0x3ce607['last']['y']<_0x1cef97['last']['y']?ig['Entity']['seperateOnYAxis'](_0x3ce607,_0x1cef97,_0x4996bc):ig['Entity']['seperateOnYAxis'](_0x1cef97,_0x3ce607,_0x4996bc),_0x3ce607['collideWith'](_0x1cef97,'y'),_0x1cef97['collideWith'](_0x3ce607,'y')):_0x3ce607['last']['y']+_0x3ce607['size']['y']>_0x1cef97['last']['y']&&_0x3ce607['last']['y']<_0x1cef97['last']['y']+_0x1cef97['size']['y']&&(_0x3ce607['last']['x']<_0x1cef97['last']['x']?ig['Entity']['seperateOnXAxis'](_0x3ce607,_0x1cef97,_0x4996bc):ig['Entity']['seperateOnXAxis'](_0x1cef97,_0x3ce607,_0x4996bc),_0x3ce607['collideWith'](_0x1cef97,'x'),_0x1cef97['collideWith'](_0x3ce607,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x29bebe,_0x3bf7a2,_0x4375d5){
var _0x3f0081=_0x29bebe['pos']['x']+_0x29bebe['size']['x']-_0x3bf7a2['pos']['x'];
_0x4375d5?(_0x4375d5['vel']['x']=-_0x4375d5['vel']['x']*_0x4375d5['bounciness']+(_0x29bebe===_0x4375d5?_0x3bf7a2:_0x29bebe)['vel']['x'],_0x3bf7a2=ig['game']['collisionMap']['trace'](_0x4375d5['pos']['x'],_0x4375d5['pos']['y'],_0x4375d5==_0x29bebe?-_0x3f0081:_0x3f0081,0x0,_0x4375d5['size']['x'],_0x4375d5['size']['y']),_0x4375d5['pos']['x']=_0x3bf7a2['pos']['x']):(_0x4375d5=(_0x29bebe['vel']['x']-_0x3bf7a2['vel']['x'])/0x2,_0x29bebe['vel']['x']=-_0x4375d5,_0x3bf7a2['vel']['x']=_0x4375d5,_0x4375d5=ig['game']['collisionMap']['trace'](_0x29bebe['pos']['x'],_0x29bebe['pos']['y'],-_0x3f0081/0x2,0x0,_0x29bebe['size']['x'],_0x29bebe['size']['y']),_0x29bebe['pos']['x']=Math['floor'](_0x4375d5['pos']['x']),_0x29bebe=ig['game']['collisionMap']['trace'](_0x3bf7a2['pos']['x'],_0x3bf7a2['pos']['y'],_0x3f0081/0x2,0x0,_0x3bf7a2['size']['x'],_0x3bf7a2['size']['y']),_0x3bf7a2['pos']['x']=Math['ceil'](_0x29bebe['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x545b35,_0x5c648e,_0x23c029){
var _0x178d75=_0x545b35['pos']['y']+_0x545b35['size']['y']-_0x5c648e['pos']['y'];
if(_0x23c029){
_0x5c648e=_0x545b35===_0x23c029?_0x5c648e:_0x545b35;
_0x23c029['vel']['y']=-_0x23c029['vel']['y']*_0x23c029['bounciness']+_0x5c648e['vel']['y'];
var _0x2b4839=0x0;
_0x23c029==_0x545b35&&Math['abs'](_0x23c029['vel']['y']-_0x5c648e['vel']['y'])<_0x23c029['minBounceVelocity']&&(_0x23c029['standing']=!0x0,_0x2b4839=_0x5c648e['vel']['x']*ig['system']['tick']);
_0x545b35=ig['game']['collisionMap']['trace'](_0x23c029['pos']['x'],_0x23c029['pos']['y'],_0x2b4839,_0x23c029==_0x545b35?-_0x178d75:_0x178d75,_0x23c029['size']['x'],_0x23c029['size']['y']);
_0x23c029['pos']['y']=_0x545b35['pos']['y'];
_0x23c029['pos']['x']=_0x545b35['pos']['x'];

}else ig['game']['gravity']&&(_0x5c648e['standing']||0x0<_0x545b35['vel']['y'])?(_0x23c029=ig['game']['collisionMap']['trace'](_0x545b35['pos']['x'],_0x545b35['pos']['y'],0x0,-(_0x545b35['pos']['y']+_0x545b35['size']['y']-_0x5c648e['pos']['y']),_0x545b35['size']['x'],_0x545b35['size']['y']),_0x545b35['pos']['y']=_0x23c029['pos']['y'],0x0<_0x545b35['bounciness']&&_0x545b35['vel']['y']>_0x545b35['minBounceVelocity']?_0x545b35['vel']['y']*=-_0x545b35['bounciness']:(_0x545b35['standing']=!0x0,_0x545b35['vel']['y']=0x0)):(_0x23c029=(_0x545b35['vel']['y']-_0x5c648e['vel']['y'])/0x2,_0x545b35['vel']['y']=-_0x23c029,_0x5c648e['vel']['y']=_0x23c029,_0x2b4839=_0x5c648e['vel']['x']*ig['system']['tick'],_0x23c029=ig['game']['collisionMap']['trace'](_0x545b35['pos']['x'],_0x545b35['pos']['y'],_0x2b4839,-_0x178d75/0x2,_0x545b35['size']['x'],_0x545b35['size']['y']),_0x545b35['pos']['y']=_0x23c029['pos']['y'],_0x545b35=ig['game']['collisionMap']['trace'](_0x5c648e['pos']['x'],_0x5c648e['pos']['y'],0x0,_0x178d75/0x2,_0x5c648e['size']['x'],_0x5c648e['size']['y']),_0x5c648e['pos']['y']=_0x545b35['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x296cae,_0x1c94d3){
this['tilesize']=_0x296cae;
this['data']=_0x1c94d3;
this['height']=_0x1c94d3['length'];
this['width']=_0x1c94d3[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0xf2885,_0x13e38d){
var _0x11da7b=Math['floor'](_0xf2885/this['tilesize']),_0xb3b79b=Math['floor'](_0x13e38d/this['tilesize']);
return 0x0<=_0x11da7b&&_0x11da7b<this['width']&&0x0<=_0xb3b79b&&_0xb3b79b<this['height']?this['data'][_0xb3b79b][_0x11da7b]:0x0;

},'setTile':function(_0x4d9e07,_0x13f757,_0x6e034b){
_0x4d9e07=Math['floor'](_0x4d9e07/this['tilesize']);
_0x13f757=Math['floor'](_0x13f757/this['tilesize']);
0x0<=_0x4d9e07&&_0x4d9e07<this['width']&&0x0<=_0x13f757&&_0x13f757<this['height']&&(this['data'][_0x13f757][_0x4d9e07]=_0x6e034b);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x178033,_0xe81f7a,_0x4807b0){
this['parent'](_0x178033,_0xe81f7a);
this['tiledef']=_0x4807b0||ig['CollisionMap']['defaultTileDef'];
for(var _0x46924f in this['tiledef'])_0x46924f|0x0>this['lastSlope']&&(this['lastSlope']=_0x46924f|0x0);

},'trace':function(_0x540eea,_0x608411,_0x57d88c,_0x5150dd,_0x3e9ce5,_0x4b0731){
var _0x994756={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x540eea,'y':_0x608411
},'tile':{
'x':0x0,'y':0x0
}
},_0x5e6a56=Math['ceil'](Math['max'](Math['abs'](_0x57d88c),Math['abs'](_0x5150dd))/this['tilesize']);
if(0x1<_0x5e6a56)for(var _0x3d52f6=_0x57d88c/_0x5e6a56,_0x52674b=_0x5150dd/_0x5e6a56,_0x232d3a=0x0;
_0x232d3a<_0x5e6a56&&(_0x3d52f6||_0x52674b)&&!(this['_traceStep'](_0x994756,_0x540eea,_0x608411,_0x3d52f6,_0x52674b,_0x3e9ce5,_0x4b0731,_0x57d88c,_0x5150dd,_0x232d3a),_0x540eea=_0x994756['pos']['x'],_0x608411=_0x994756['pos']['y'],_0x994756['collision']['x']&&(_0x57d88c=_0x3d52f6=0x0),_0x994756['collision']['y']&&(_0x5150dd=_0x52674b=0x0),_0x994756['collision']['slope']);
_0x232d3a++);
else this['_traceStep'](_0x994756,_0x540eea,_0x608411,_0x57d88c,_0x5150dd,_0x3e9ce5,_0x4b0731,_0x57d88c,_0x5150dd,0x0);
return _0x994756;

},'_traceStep':function(_0x368385,_0x3bda71,_0xd14c10,_0x5afe8f,_0x14a22c,_0x5b1df7,_0x58c366,_0x15ede8,_0x53abc3,_0x9c2ecf){
_0x368385['pos']['x']+=_0x5afe8f;
_0x368385['pos']['y']+=_0x14a22c;
var _0x394e7c=0x0;
if(_0x5afe8f){
var _0x1122d0=0x0<_0x5afe8f?_0x5b1df7:0x0,_0x10d881=0x0>_0x5afe8f?this['tilesize']:0x0,_0x394e7c=Math['max'](Math['floor'](_0xd14c10/this['tilesize']),0x0),_0xa0685a=Math['min'](Math['ceil']((_0xd14c10+_0x58c366)/this['tilesize']),this['height']);
_0x5afe8f=Math['floor']((_0x368385['pos']['x']+_0x1122d0)/this['tilesize']);
var _0x5c1d47=Math['floor']((_0x3bda71+_0x1122d0)/this['tilesize']);
if(0x0<_0x9c2ecf||_0x5afe8f==_0x5c1d47||0x0>_0x5c1d47||_0x5c1d47>=this['width'])_0x5c1d47=-0x1;
if(0x0<=_0x5afe8f&&_0x5afe8f<this['width'])for(var _0x248318=_0x394e7c;
_0x248318<_0xa0685a&&!(-0x1!=_0x5c1d47&&(_0x394e7c=this['data'][_0x248318][_0x5c1d47],0x1<_0x394e7c&&_0x394e7c<=this['lastSlope']&&this['_checkTileDef'](_0x368385,_0x394e7c,_0x3bda71,_0xd14c10,_0x15ede8,_0x53abc3,_0x5b1df7,_0x58c366,_0x5c1d47,_0x248318)));
_0x248318++)if(_0x394e7c=this['data'][_0x248318][_0x5afe8f],0x1==_0x394e7c||_0x394e7c>this['lastSlope']||0x1<_0x394e7c&&this['_checkTileDef'](_0x368385,_0x394e7c,_0x3bda71,_0xd14c10,_0x15ede8,_0x53abc3,_0x5b1df7,_0x58c366,_0x5afe8f,_0x248318)){
if(0x1<_0x394e7c&&_0x394e7c<=this['lastSlope']&&_0x368385['collision']['slope'])break;
_0x368385['collision']['x']=!0x0;
_0x368385['tile']['x']=_0x394e7c;
_0x3bda71=_0x368385['pos']['x']=_0x5afe8f*this['tilesize']-_0x1122d0+_0x10d881;
_0x15ede8=0x0;
break;

}
}if(_0x14a22c){
_0x1122d0=0x0<_0x14a22c?_0x58c366:0x0;
_0x14a22c=0x0>_0x14a22c?this['tilesize']:0x0;
_0x394e7c=Math['max'](Math['floor'](_0x368385['pos']['x']/this['tilesize']),0x0);
_0x10d881=Math['min'](Math['ceil']((_0x368385['pos']['x']+_0x5b1df7)/this['tilesize']),this['width']);
_0x248318=Math['floor']((_0x368385['pos']['y']+_0x1122d0)/this['tilesize']);
_0xa0685a=Math['floor']((_0xd14c10+_0x1122d0)/this['tilesize']);
if(0x0<_0x9c2ecf||_0x248318==_0xa0685a||0x0>_0xa0685a||_0xa0685a>=this['height'])_0xa0685a=-0x1;
if(0x0<=_0x248318&&_0x248318<this['height'])for(_0x5afe8f=_0x394e7c;
_0x5afe8f<_0x10d881&&!(-0x1!=_0xa0685a&&(_0x394e7c=this['data'][_0xa0685a][_0x5afe8f],0x1<_0x394e7c&&_0x394e7c<=this['lastSlope']&&this['_checkTileDef'](_0x368385,_0x394e7c,_0x3bda71,_0xd14c10,_0x15ede8,_0x53abc3,_0x5b1df7,_0x58c366,_0x5afe8f,_0xa0685a)));
_0x5afe8f++)if(_0x394e7c=this['data'][_0x248318][_0x5afe8f],0x1==_0x394e7c||_0x394e7c>this['lastSlope']||0x1<_0x394e7c&&this['_checkTileDef'](_0x368385,_0x394e7c,_0x3bda71,_0xd14c10,_0x15ede8,_0x53abc3,_0x5b1df7,_0x58c366,_0x5afe8f,_0x248318)){
if(0x1<_0x394e7c&&_0x394e7c<=this['lastSlope']&&_0x368385['collision']['slope'])break;
_0x368385['collision']['y']=!0x0;
_0x368385['tile']['y']=_0x394e7c;
_0x368385['pos']['y']=_0x248318*this['tilesize']-_0x1122d0+_0x14a22c;
break;

}
}
},'_checkTileDef':function(_0x3df542,_0x932124,_0x8d04a4,_0x21f1ac,_0xada951,_0x130e3b,_0x2f3664,_0x5c6547,_0x371120,_0x32c4fe){
var _0x1c8271=this['tiledef'][_0x932124];
if(!_0x1c8271)return!0x1;
_0x932124=(_0x1c8271[0x2]-_0x1c8271[0x0])*this['tilesize'];
var _0x300fad=(_0x1c8271[0x3]-_0x1c8271[0x1])*this['tilesize'],_0x5a790f=_0x1c8271[0x4];
_0x2f3664=_0x8d04a4+_0xada951+(0x0>_0x300fad?_0x2f3664:0x0)-(_0x371120+_0x1c8271[0x0])*this['tilesize'];
_0x5c6547=_0x21f1ac+_0x130e3b+(0x0<_0x932124?_0x5c6547:0x0)-(_0x32c4fe+_0x1c8271[0x1])*this['tilesize'];
if(0x0<_0x932124*_0x5c6547-_0x300fad*_0x2f3664){
if(0x0>_0xada951*-_0x300fad+_0x130e3b*_0x932124)return _0x5a790f;
_0x371120=Math['sqrt'](_0x932124*_0x932124+_0x300fad*_0x300fad);
_0x32c4fe=_0x300fad/_0x371120;
_0x371120=-_0x932124/_0x371120;
var _0x10c9bc=_0x2f3664*_0x32c4fe+_0x5c6547*_0x371120,_0x1c8271=_0x32c4fe*_0x10c9bc,_0x10c9bc=_0x371120*_0x10c9bc;
if(_0x1c8271*_0x1c8271+_0x10c9bc*_0x10c9bc>=_0xada951*_0xada951+_0x130e3b*_0x130e3b)return _0x5a790f||0.5>_0x932124*(_0x5c6547-_0x130e3b)-_0x300fad*(_0x2f3664-_0xada951);
_0x3df542['pos']['x']=_0x8d04a4+_0xada951-_0x1c8271;
_0x3df542['pos']['y']=_0x21f1ac+_0x130e3b-_0x10c9bc;
_0x3df542['collision']['slope']={
'x':_0x932124,'y':_0x300fad,'nx':_0x32c4fe,'ny':_0x371120
};
return!0x0;

}return!0x1;

}
});
var _0x1b5f73=0x1/0x3,_0x353804=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x353804,!0x0],6:[0x0,_0x353804,0x1,_0x1b5f73,!0x0],7:[0x0,_0x1b5f73,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x353804,0x1,0x1,0x0,!0x0],43:[_0x1b5f73,0x1,_0x353804,0x0,!0x0],54:[0x0,0x1,_0x1b5f73,0x0,!0x0],27:[0x0,0x0,0x1,_0x1b5f73,!0x0],28:[0x0,_0x1b5f73,0x1,_0x353804,!0x0],29:[0x0,_0x353804,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x1b5f73,0x1,!0x0],44:[_0x1b5f73,0x0,_0x353804,0x1,!0x0],55:[_0x353804,0x0,0x1,0x1,!0x0],16:[0x1,_0x1b5f73,0x0,0x0,!0x0],17:[0x1,_0x353804,0x0,_0x1b5f73,!0x0],18:[0x1,0x1,0x0,_0x353804,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x1b5f73,0x1,0x0,0x0,!0x0],41:[_0x353804,0x1,_0x1b5f73,0x0,!0x0],52:[0x1,0x1,_0x353804,0x0,!0x0],38:[0x1,_0x353804,0x0,0x1,!0x0],39:[0x1,_0x1b5f73,0x0,_0x353804,!0x0],40:[0x1,0x0,0x0,_0x1b5f73,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x353804,0x1,!0x0],42:[_0x353804,0x0,_0x1b5f73,0x1,!0x0],53:[_0x1b5f73,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x55158d,_0xf19034,_0xee9908,_0x52c6fb){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x55158d+_0xee9908,'y':_0xf19034+_0x52c6fb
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

},'init':function(_0x292670,_0x220905,_0x995bc9){
this['parent'](_0x292670,_0x220905);
this['setTileset'](_0x995bc9);

},'setTileset':function(_0x1e952e){
this['tilesetName']=_0x1e952e instanceof ig['Image']?_0x1e952e['path']:_0x1e952e;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x3bf08c,_0x223dd3){
this['scroll']['x']=_0x3bf08c/this['distance'];
this['scroll']['y']=_0x223dd3/this['distance'];

},'preRenderMapToChunks':function(){
var _0x441835=this['width']*this['tilesize']*ig['system']['scale'],_0x227c2b=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x441835,_0x227c2b),this['chunkSize']);
var _0x3ffb87=Math['ceil'](_0x441835/this['chunkSize']),_0x1e86bf=Math['ceil'](_0x227c2b/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x47d9e7=0x0;
_0x47d9e7<_0x1e86bf;
_0x47d9e7++){
this['preRenderedChunks'][_0x47d9e7]=[];
for(var _0x2aa971=0x0;
_0x2aa971<_0x3ffb87;
_0x2aa971++)this['preRenderedChunks'][_0x47d9e7][_0x2aa971]=this['preRenderChunk'](_0x2aa971,_0x47d9e7,_0x2aa971==_0x3ffb87-0x1?_0x441835-_0x2aa971*this['chunkSize']:this['chunkSize'],_0x47d9e7==_0x1e86bf-0x1?_0x227c2b-_0x47d9e7*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x3e8cd7,_0x5e288e,_0x50ca1a,_0x499f42){
var _0x365b2c=_0x50ca1a/this['tilesize']/ ig['system']['scale']+0x1,_0x17f330=_0x499f42/this['tilesize']/ ig['system']['scale']+0x1,_0x3731ce=_0x3e8cd7*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x5de949=_0x5e288e*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x3e8cd7=Math['floor'](_0x3e8cd7*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x5e288e=Math['floor'](_0x5e288e*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x3ecec0=ig['$new']('canvas');
_0x3ecec0['width']=_0x50ca1a;
_0x3ecec0['height']=_0x499f42;
_0x3ecec0['retinaResolutionEnabled']=!0x1;
_0x499f42=_0x3ecec0['getContext']('2d');
ig['System']['scaleMode'](_0x3ecec0,_0x499f42);
_0x50ca1a=ig['system']['context'];
ig['system']['context']=_0x499f42;
for(_0x499f42=0x0;
_0x499f42<_0x365b2c;
_0x499f42++)for(var _0x2ff356=0x0;
_0x2ff356<_0x17f330;
_0x2ff356++)if(_0x499f42+_0x3e8cd7<this['width']&&_0x2ff356+_0x5e288e<this['height']){
var _0x3b70fe=this['data'][_0x2ff356+_0x5e288e][_0x499f42+_0x3e8cd7];
_0x3b70fe&&this['tiles']['drawTile'](_0x499f42*this['tilesize']-_0x3731ce,_0x2ff356*this['tilesize']-_0x5de949,_0x3b70fe-0x1,this['tilesize']);

}ig['system']['context']=_0x50ca1a;
return _0x3ecec0;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x32dc66=ig['system']['getDrawPos'](this['scroll']['x']),_0x4c86b5=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x4908c2=this['width']*this['tilesize']*ig['system']['scale'],_0x32dc66=(_0x32dc66%_0x4908c2+_0x4908c2)%_0x4908c2,_0x4908c2=this['height']*this['tilesize']*ig['system']['scale'],_0x4c86b5=(_0x4c86b5%_0x4908c2+_0x4908c2)%_0x4908c2;
var _0x4908c2=Math['max'](Math['floor'](_0x32dc66/this['chunkSize']),0x0),_0x47fd05=Math['max'](Math['floor'](_0x4c86b5/this['chunkSize']),0x0),_0x37d94d=Math['ceil']((_0x32dc66+ig['system']['realWidth'])/this['chunkSize']),_0x2568b0=Math['ceil']((_0x4c86b5+ig['system']['realHeight'])/this['chunkSize']),_0x4e9c80=this['preRenderedChunks'][0x0]['length'],_0x2452a0=this['preRenderedChunks']['length'];
this['repeat']||(_0x37d94d=Math['min'](_0x37d94d,_0x4e9c80),_0x2568b0=Math['min'](_0x2568b0,_0x2452a0));
for(var _0x5bb677=0x0;
_0x47fd05<_0x2568b0;
_0x47fd05++){
for(var _0x48c313=0x0,_0x3e72ee=_0x4908c2;
_0x3e72ee<_0x37d94d;
_0x3e72ee++){
var _0x1e3fd7=this['preRenderedChunks'][_0x47fd05%_0x2452a0][_0x3e72ee%_0x4e9c80],_0x1eaa3a=-_0x32dc66+_0x3e72ee*this['chunkSize']-_0x48c313,_0xfeb314=-_0x4c86b5+_0x47fd05*this['chunkSize']-_0x5bb677;
ig['system']['context']['drawImage'](_0x1e3fd7,_0x1eaa3a,_0xfeb314);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x1eaa3a,_0xfeb314,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x1e3fd7['width']<this['chunkSize']&&_0x1eaa3a+_0x1e3fd7['width']<ig['system']['realWidth']&&(_0x48c313+=this['chunkSize']-_0x1e3fd7['width'],_0x37d94d++);

}this['repeat']&&_0x1e3fd7['height']<this['chunkSize']&&_0xfeb314+_0x1e3fd7['height']<ig['system']['realHeight']&&(_0x5bb677+=this['chunkSize']-_0x1e3fd7['height'],_0x2568b0++);

}
},'drawTiled':function(){
for(var _0x33a0a0=0x0,_0x14d5b5=null,_0x4e4f8f=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x207cc6=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x4965d6=this['scroll']['x']%this['tilesize'],_0x28c451=this['scroll']['y']%this['tilesize'],_0x4900e0=-_0x4965d6-this['tilesize'],_0x4965d6=ig['system']['width']+this['tilesize']-_0x4965d6,_0x1a35e6=ig['system']['height']+this['tilesize']-_0x28c451,_0x1c733d=-0x1,_0x28c451=-_0x28c451-this['tilesize'];
_0x28c451<_0x1a35e6;
_0x1c733d++,_0x28c451+=this['tilesize']){
var _0x5d6960=_0x1c733d+_0x207cc6;
if(_0x5d6960>=this['height']||0x0>_0x5d6960){
if(!this['repeat'])continue;
_0x5d6960=(_0x5d6960%this['height']+this['height'])%this['height'];

}for(var _0x7c99b4=-0x1,_0x5ab9b4=_0x4900e0;
_0x5ab9b4<_0x4965d6;
_0x7c99b4++,_0x5ab9b4+=this['tilesize']){
_0x33a0a0=_0x7c99b4+_0x4e4f8f;
if(_0x33a0a0>=this['width']||0x0>_0x33a0a0){
if(!this['repeat'])continue;
_0x33a0a0=(_0x33a0a0%this['width']+this['width'])%this['width'];

}if(_0x33a0a0=this['data'][_0x5d6960][_0x33a0a0])(_0x14d5b5=this['anims'][_0x33a0a0-0x1])?_0x14d5b5['draw'](_0x5ab9b4,_0x28c451):this['tiles']['drawTile'](_0x5ab9b4,_0x28c451,_0x33a0a0-0x1,this['tilesize']);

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

},'loadLevel':function(_0x13cd8f){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x249414=0x0;
_0x249414<_0x13cd8f['entities']['length'];
_0x249414++){
var _0x3cd91e=_0x13cd8f['entities'][_0x249414];
this['spawnEntity'](_0x3cd91e['type'],_0x3cd91e['x'],_0x3cd91e['y'],_0x3cd91e['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x249414=0x0;
_0x249414<_0x13cd8f['layer']['length'];
_0x249414++)if(_0x3cd91e=_0x13cd8f['layer'][_0x249414],'collision'==_0x3cd91e['name'])this['collisionMap']=new ig['CollisionMap'](_0x3cd91e['tilesize'],_0x3cd91e['data']);
else{
var _0x59db78=new ig['BackgroundMap'](_0x3cd91e['tilesize'],_0x3cd91e['data'],_0x3cd91e['tilesetName']);
_0x59db78['anims']=this['backgroundAnims'][_0x3cd91e['tilesetName']]||{

};
_0x59db78['repeat']=_0x3cd91e['repeat'];
_0x59db78['distance']=_0x3cd91e['distance'];
_0x59db78['foreground']=!!_0x3cd91e['foreground'];
_0x59db78['preRender']=!!_0x3cd91e['preRender'];
_0x59db78['name']=_0x3cd91e['name'];
this['backgroundMaps']['push'](_0x59db78);

}for(_0x249414=0x0;
_0x249414<this['entities']['length'];
_0x249414++)this['entities'][_0x249414]['ready']();

},'loadLevelDeferred':function(_0x408621){
this['_levelToLoad']=_0x408621;

},'getMapByName':function(_0x153989){
if('collision'==_0x153989)return this['collisionMap'];
for(var _0x1ad694=0x0;
_0x1ad694<this['backgroundMaps']['length'];
_0x1ad694++)if(this['backgroundMaps'][_0x1ad694]['name']==_0x153989)return this['backgroundMaps'][_0x1ad694];
return null;

},'getEntityByName':function(_0x342c95){
return this['namedEntities'][_0x342c95];

},'getEntitiesByType':function(_0x55a730){
_0x55a730='string'===typeof _0x55a730?ig['global'][_0x55a730]:_0x55a730;
for(var _0x3a8665=[],_0xd8aac5=0x0;
_0xd8aac5<this['entities']['length'];
_0xd8aac5++){
var _0x21760e=this['entities'][_0xd8aac5];
_0x21760e instanceof _0x55a730&&!_0x21760e['_killed']&&_0x3a8665['push'](_0x21760e);

}return _0x3a8665;

},'spawnEntity':function(_0x323788,_0x1dbcaa,_0x5cb300,_0x4095fb){
var _0x294423='string'===typeof _0x323788?ig['global'][_0x323788]:_0x323788;
if(!_0x294423)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x323788;
_0x323788=new _0x294423(_0x1dbcaa,_0x5cb300,_0x4095fb||{

});
this['entities']['push'](_0x323788);
_0x323788['name']&&(this['namedEntities'][_0x323788['name']]=_0x323788);
return _0x323788;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x447185){
_0x447185['name']&&delete this['namedEntities'][_0x447185['name']];
_0x447185['_killed']=!0x0;
_0x447185['type']=ig['Entity']['TYPE']['NONE'];
_0x447185['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x447185['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x447185);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x2335d7=0x0;
_0x2335d7<this['_deferredKill']['length'];
_0x2335d7++)this['_deferredKill'][_0x2335d7]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x2335d7]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x445b4a in this['backgroundAnims']){
var _0x2335d7=this['backgroundAnims'][_0x445b4a],_0x12d210;
for(_0x12d210 in _0x2335d7)_0x2335d7[_0x12d210]['update']();

}
},'updateEntities':function(){
for(var _0x244ba7=0x0;
_0x244ba7<this['entities']['length'];
_0x244ba7++){
var _0x12efcc=this['entities'][_0x244ba7];
_0x12efcc['_killed']||_0x12efcc['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x566a82;
for(_0x566a82=0x0;
_0x566a82<this['backgroundMaps']['length'];
_0x566a82++){
var _0x4b2967=this['backgroundMaps'][_0x566a82];
if(_0x4b2967['foreground'])break;
_0x4b2967['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x4b2967['draw']();

}this['drawEntities']();
for(_0x566a82;
_0x566a82<this['backgroundMaps']['length'];
_0x566a82++)_0x4b2967=this['backgroundMaps'][_0x566a82],_0x4b2967['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x4b2967['draw']();

},'drawEntities':function(){
for(var _0x20ac43=0x0;
_0x20ac43<this['entities']['length'];
_0x20ac43++)this['entities'][_0x20ac43]['draw']();

},'checkEntities':function(){
for(var _0x5c76a8={

},_0x41f9da=0x0;
_0x41f9da<this['entities']['length'];
_0x41f9da++){
var _0x1d23b2=this['entities'][_0x41f9da];
if(!(_0x1d23b2['type']==ig['Entity']['TYPE']['NONE']&&_0x1d23b2['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x1d23b2['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x352ce0={

},_0x238192=Math['floor'](_0x1d23b2['pos']['y']/this['cellSize']),_0x37995d=Math['floor']((_0x1d23b2['pos']['x']+_0x1d23b2['size']['x'])/this['cellSize'])+0x1,_0x1424fa=Math['floor']((_0x1d23b2['pos']['y']+_0x1d23b2['size']['y'])/this['cellSize'])+0x1,_0x1f35b0=Math['floor'](_0x1d23b2['pos']['x']/this['cellSize']);
_0x1f35b0<_0x37995d;
_0x1f35b0++)for(var _0x556735=_0x238192;
_0x556735<_0x1424fa;
_0x556735++)if(_0x5c76a8[_0x1f35b0])if(_0x5c76a8[_0x1f35b0][_0x556735]){
for(var _0x36b303=_0x5c76a8[_0x1f35b0][_0x556735],_0xe7f684=0x0;
_0xe7f684<_0x36b303['length'];
_0xe7f684++)_0x1d23b2['touches'](_0x36b303[_0xe7f684])&&!_0x352ce0[_0x36b303[_0xe7f684]['id']]&&(_0x352ce0[_0x36b303[_0xe7f684]['id']]=!0x0,ig['Entity']['checkPair'](_0x1d23b2,_0x36b303[_0xe7f684]));
_0x36b303['push'](_0x1d23b2);

}else _0x5c76a8[_0x1f35b0][_0x556735]=[_0x1d23b2];
else _0x5c76a8[_0x1f35b0]={

},_0x5c76a8[_0x1f35b0][_0x556735]=[_0x1d23b2];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x26ce21,_0x5b5a9f){
return _0x26ce21['zIndex']-_0x5b5a9f['zIndex'];

},'POS_X':function(_0x2e9c13,_0x445cbe){
return _0x2e9c13['pos']['x']+_0x2e9c13['size']['x']-(_0x445cbe['pos']['x']+_0x445cbe['size']['x']);

},'POS_Y':function(_0x292f85,_0x355b98){
return _0x292f85['pos']['y']+_0x292f85['size']['y']-(_0x355b98['pos']['y']+_0x355b98['size']['y']);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.impact')['defines'](function(){
ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x573ab7=0x1,_0x298052={

};
window['ig']['setAnimation']=function(_0x1818f6){
var _0x498a5a=_0x573ab7++;
_0x298052[_0x498a5a]=!0x0;
var _0x139291=ig['system']['fps']||0x3c;
performance['now']();
var _0x541119=function(_0x465670){
if(_0x298052[_0x498a5a]){
window['requestAnimationFrame'](_0x541119);
for(_0x1818f6();
performance['now']()-_0x465670<0x3e8/_0x139291;
);

}
};
window['requestAnimationFrame'](_0x541119);
return _0x498a5a;

};
window['ig']['clearAnimation']=function(_0x21fa81){
delete _0x298052[_0x21fa81];

};

}
});
ig['baked']=!0x0;
ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0xa15b9f=Date['now'](),_0x38d592=(_0xa15b9f-ig['Timer']['_last'])/0x3e8;
0x0>_0x38d592&&(_0x38d592=0x0);
ig['Timer']['time']+=Math['min'](_0x38d592,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0xa15b9f;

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
'CRISP':function(_0x501b55,_0x272830){
_0x272830['imageSmoothingEnabled']=_0x272830['msImageSmoothingEnabled']=_0x272830['mozImageSmoothingEnabled']=_0x272830['oImageSmoothingEnabled']=!0x1;
_0x501b55['style']['imageRendering']='-moz-crisp-edges';
_0x501b55['style']['imageRendering']='-o-crisp-edges';
_0x501b55['style']['imageRendering']='-webkit-optimize-contrast';
_0x501b55['style']['imageRendering']='crisp-edges';
_0x501b55['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x2dd7f0,_0x947613){
_0x947613['imageSmoothingEnabled']=_0x947613['msImageSmoothingEnabled']=_0x947613['mozImageSmoothingEnabled']=_0x947613['oImageSmoothingEnabled']=!0x0;
_0x2dd7f0['style']['imageRendering']='';
_0x2dd7f0['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x112b8a=!0x1;
try{
_0x112b8a=window['self']!==window['top'],!0x1===_0x112b8a&&(_0x112b8a=0x0<window['frames']['length']);

}catch(_0x4c5b48){
_0x112b8a=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x3c9246){
var _0x5dfb47=_0x3c9246['target']['tagName'];
if(!('INPUT'==_0x5dfb47||'TEXTAREA'==_0x5dfb47))if(_0x5dfb47='keydown'==_0x3c9246['type']?_0x3c9246['keyCode']:0x2==_0x3c9246['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x112b8a&&0x0>_0x5dfb47&&window['focus'](),('touchstart'==_0x3c9246['type']||'mousedown'==_0x3c9246['type'])&&this['mousemove'](_0x3c9246),_0x5dfb47=this['bindings'][_0x5dfb47])this['actions'][_0x5dfb47]=!0x0,this['locks'][_0x5dfb47]||(this['presses'][_0x5dfb47]=!0x0,this['locks'][_0x5dfb47]=!0x0),_0x3c9246['stopPropagation'](),_0x3c9246['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x4991b4){
this['parent'](_0x4991b4);
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1ae885){

}
},'keyup':function(_0x2519a0){
this['parent'](_0x2519a0);
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x360cb1){

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0xf22651,_0x58ae30){
this['x']=_0xf22651||0x0;
this['y']=_0x58ae30||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x36aac0){
typeof _0x36aac0===this['valType']&&(this['y']=_0x36aac0);
return this['y'];

},'col':function(_0xba5ba7){
typeof _0xba5ba7===this['valType']&&(this['x']=_0xba5ba7);
return this['x'];

},'add':function(_0x817ff0){
_0x817ff0 instanceof Vector2?(this['x']+=_0x817ff0['x'],this['y']+=_0x817ff0['y']):(this['x']+=_0x817ff0,this['y']+=_0x817ff0);
return this;

},'sub':function(_0x576029){
_0x576029 instanceof Vector2?(this['x']-=_0x576029['x'],this['y']-=_0x576029['y']):(this['x']-=_0x576029,this['y']-=_0x576029);
return this;

},'mul':function(_0x2be3e1){
_0x2be3e1 instanceof Vector2?(this['x']*=_0x2be3e1['x'],this['y']*=_0x2be3e1['y']):(this['x']*=_0x2be3e1,this['y']*=_0x2be3e1);
return this;

},'div':function(_0x35ca2d){
_0x35ca2d instanceof Vector2?(0x0!=_0x35ca2d['x']&&(this['x']/=_0x35ca2d['x']),0x0!=_0x35ca2d['y']&&(this['y']/=_0x35ca2d['y'])):0x0!=_0x35ca2d&&(this['x']/=_0x35ca2d,this['y']/=_0x35ca2d);
return this;

},'equals':function(_0x26b9c7){
return this['x']==_0x26b9c7['x']&&this['y']==_0x26b9c7['y'];

},'dot':function(_0x497262){
return this['x']*_0x497262['x']+this['y']*_0x497262['y'];

},'cross':function(_0x24da89){
return this['x']*_0x24da89['y']-this['y']*_0x24da89['x'];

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

},'angleTo':function(_0x35fff8){
return Math['acos'](this['dot'](_0x35fff8)/(this['length']()*_0x35fff8['length']()));

},'toArray':function(_0x4d5fa7){
return[this['x'],this['y']]['slice'](0x0,_0x4d5fa7||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x580637,_0x441b4d){
this['x']=_0x580637;
this['y']=_0x441b4d;
return this;

},'unit':function(){
var _0x4bdb8c=this['length']();
if(0x0<_0x4bdb8c)return new Vector2(this['x']/_0x4bdb8c,this['y']/_0x4bdb8c);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x5e8c91=this['x'];
this['x']=-this['y'];
this['y']=_0x5e8c91;
return this;

},'turnLeft':function(){
var _0x4f2768=this['x'];
this['x']=this['y'];
this['y']=-_0x4f2768;
return this;

},'rotate':function(_0x24af4a){
var _0x528dc3=this['clone']();
this['x']=_0x528dc3['x']*Math['cos'](_0x24af4a)-_0x528dc3['y']*Math['sin'](_0x24af4a);
this['y']=_0x528dc3['x']*Math['sin'](_0x24af4a)+_0x528dc3['y']*Math['cos'](_0x24af4a);
return this;

}
};
Vector2['negative']=function(_0x26cb80){
return new Vector2(-_0x26cb80['x'],-_0x26cb80['y']);

};
Vector2['add']=function(_0x47569a,_0x2d7531){
return _0x2d7531 instanceof Vector2?new Vector2(_0x47569a['x']+_0x2d7531['x'],_0x47569a['y']+_0x2d7531['y']):new Vector2(_0x47569a['x']+v,_0x47569a['y']+v);

};
Vector2['subtract']=function(_0x3b71c8,_0x2e706a){
return _0x2e706a instanceof Vector2?new Vector2(_0x3b71c8['x']-_0x2e706a['x'],_0x3b71c8['y']-_0x2e706a['y']):new Vector2(_0x3b71c8['x']-v,_0x3b71c8['y']-v);

};
Vector2['multiply']=function(_0x2acf9c,_0x3180d3){
return _0x3180d3 instanceof Vector2?new Vector2(_0x2acf9c['x']*_0x3180d3['x'],_0x2acf9c['y']*_0x3180d3['y']):new Vector2(_0x2acf9c['x']*v,_0x2acf9c['y']*v);

};
Vector2['divide']=function(_0xa390c6,_0x59b146){
return _0x59b146 instanceof Vector2?new Vector2(_0xa390c6['x']/_0x59b146['x'],_0xa390c6['y']/_0x59b146['y']):new Vector2(_0xa390c6['x']/v,_0xa390c6['y']/v);

};
Vector2['equals']=function(_0x462c1c,_0xf695cd){
return _0x462c1c['x']==_0xf695cd['x']&&_0x462c1c['y']==_0xf695cd['y'];

};
Vector2['dot']=function(_0x458c75,_0x5c6657){
return _0x458c75['x']*_0x5c6657['x']+_0x458c75['y']*_0x5c6657['y'];

};
Vector2['cross']=function(_0x6aa3e1,_0x4e83f0){
return _0x6aa3e1['x']*_0x4e83f0['y']-_0x6aa3e1['y']*_0x4e83f0['x'];

};

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x1d0630,_0x5d2dab,_0xcfc33,_0x5c7f17){
this['r']=_0x1d0630||0x0;
this['g']=_0x5d2dab||0x0;
this['b']=_0xcfc33||0x0;
this['a']=_0x5c7f17||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x4c2fc2=this['r']['toString'](0x10),_0x10cd2f=this['g']['toString'](0x10),_0x234841=this['b']['toString'](0x10);
0x2>_0x4c2fc2['length'];
)_0x4c2fc2='0'+_0x4c2fc2;
for(;
0x2>_0x10cd2f['length'];
)_0x10cd2f='0'+_0x10cd2f;
for(;
0x2>_0x234841['length'];
)_0x234841='0'+_0x234841;
return'#'+_0x4c2fc2+_0x10cd2f+_0x234841;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'metropolis','source':'media/fonts/metropolis-black'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x4e8c17=document['createElement']('style');
_0x4e8c17['type']='text/css';
for(var _0x531bc3='',_0xf45da7=0x0;
_0xf45da7<this['fonts']['length'];
_0xf45da7++)var _0x38c742=this['fonts'][_0xf45da7],_0x531bc3=_0x531bc3+('@font-face\x20{
font-family:\x20\x27'+_0x38c742['name']+'\x27;
src:\x20url(\x27'+_0x38c742['source']+'.eot\x27);
src:\x20url(\x27'+_0x38c742['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x38c742['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x38c742['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x38c742['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x38c742['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x4e8c17['appendChild'](document['createTextNode'](_0x531bc3));
document['head']['appendChild'](_0x4e8c17);

}
},'isValid':function(){
for(var _0x40cdb8=0x0;
_0x40cdb8<this['fonts']['length'];
_0x40cdb8++)if(!this['_isValidName'](this['fonts'][_0x40cdb8]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x836728){
return-0x1==_0x836728['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x5dc578,_0x2615cb){
this['onload']=_0x5dc578;
this['onerror']=_0x2615cb;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x55b28c=[],_0x5e7596=0x0;
_0x5e7596<this['fontInfo']['fonts']['length'];
_0x5e7596++){
var _0x10dcdb=new FontFaceObserver(this['fontInfo']['fonts'][_0x5e7596]['name']);
_0x55b28c['push'](_0x10dcdb['load']());

}Promise['all'](_0x55b28c)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x2ee95e,_0x48ac54,_0x5a9dbb,_0x56ad0d){
if(this['JQUERYAVAILABLE'])_0x2ee95e['on'](_0x48ac54,_0x5a9dbb);
else _0x2ee95e['addEventListener'](_0x48ac54,_0x5a9dbb,_0x56ad0d);

},'create':function(_0x58096b){
return this['JQUERYAVAILABLE']?$('<'+_0x58096b+'>'):ig['$new'](_0x58096b);

},'getElementByClass':function(_0xd713bd){
return this['JQUERYAVAILABLE']?$('.'+_0xd713bd):document['getElementsByClassName'](_0xd713bd);

},'getElementById':function(_0x573f3f){
return this['JQUERYAVAILABLE']?0x0<$(_0x573f3f)['length']?$(_0x573f3f):null:ig['$'](_0x573f3f);

},'appendChild':function(_0x2c4011,_0x14eb69){
this['JQUERYAVAILABLE']?_0x2c4011['append'](_0x14eb69):_0x2c4011['appendChild'](_0x14eb69);

},'appendToBody':function(_0x522e6f){
this['JQUERYAVAILABLE']?$('body')['append'](_0x522e6f):document['body']['appendChild'](_0x522e6f);

},'resize':function(_0x510f64,_0x2880b7,_0x23c94c){
if(this['JQUERYAVAILABLE'])_0x510f64['width'](_0x2880b7['toFixed'](0x2)),_0x510f64['height'](_0x23c94c['toFixed'](0x2));
else{
var _0x232007=_0x510f64['style']['visibility'];
_0x2880b7='width:'+_0x2880b7['toFixed'](0x2)+'px;
\x20height:'+_0x23c94c['toFixed'](0x2)+'px;
';
this['attr'](_0x510f64,'style',_0x2880b7);
_0x510f64['style']['visibility']=_0x232007;

}
},'resizeOffsetLeft':function(_0x43ea96,_0x3e6104,_0x2dddd,_0x561f54){
if(this['JQUERYAVAILABLE'])_0x43ea96['width'](_0x3e6104['toFixed'](0x2)),_0x43ea96['height'](_0x2dddd['toFixed'](0x2)),_0x43ea96['css']('left',_0x561f54);
else{
var _0x20d624=_0x43ea96['style']['visibility'];
_0x3e6104='width:'+_0x3e6104['toFixed'](0x2)+'px;
\x20height:'+_0x2dddd['toFixed'](0x2)+'px;
\x20left:\x20'+_0x561f54['toFixed'](0x2)+'px;
';
this['attr'](_0x43ea96,'style',_0x3e6104);
_0x43ea96['style']['visibility']=_0x20d624;

}
},'resizeOffset':function(_0x544d33,_0x218024,_0x643502,_0x2cca55,_0x5cfac3){
if(this['JQUERYAVAILABLE'])_0x544d33['width'](_0x218024['toFixed'](0x2)),_0x544d33['height'](_0x643502['toFixed'](0x2)),_0x544d33['css']('left',_0x2cca55),_0x544d33['css']('top',_0x5cfac3);
else{
var _0x26602e=_0x544d33['style']['visibility'];
_0x218024='width:'+_0x218024['toFixed'](0x2)+'px;
\x20height:'+_0x643502['toFixed'](0x2)+'px;
\x20left:\x20'+_0x2cca55['toFixed'](0x2)+'px;
\x20top:\x20'+_0x5cfac3['toFixed'](0x2)+'px;
';
this['attr'](_0x544d33,'style',_0x218024);
_0x544d33['style']['visibility']=_0x26602e;

}
},'css':function(_0xc82b7d,_0x1cd9f3){
if(this['JQUERYAVAILABLE'])_0xc82b7d['css'](_0x1cd9f3);
else{
var _0xa39b86='',_0x24baf0;
for(_0x24baf0 in _0x1cd9f3)_0xa39b86+=_0x24baf0+':'+_0x1cd9f3[_0x24baf0]+';
';
this['attr'](_0xc82b7d,'style',_0xa39b86);

}
},'getOffsets':function(_0x44cd07){
return this['JQUERYAVAILABLE']?(_0x44cd07=_0x44cd07['offset'](),{
'left':_0x44cd07['left'],'top':_0x44cd07['top']
}):{
'left':_0x44cd07['offsetLeft'],'top':_0x44cd07['offsetTop']
};

},'attr':function(_0x59c4b9,_0x5cf8ab,_0x247cec){
if('undefined'===typeof _0x247cec)return this['JQUERYAVAILABLE']?_0x59c4b9['attr'](_0x5cf8ab):_0x59c4b9['getAttribute'](_0x5cf8ab);
this['JQUERYAVAILABLE']?_0x59c4b9['attr'](_0x5cf8ab,_0x247cec):_0x59c4b9['setAttribute'](_0x5cf8ab,_0x247cec);

},'show':function(_0x3bbe0e){
_0x3bbe0e&&'undefined'!==typeof _0x3bbe0e&&(this['JQUERYAVAILABLE']?(_0x3bbe0e['show'](),_0x3bbe0e['css']('visibility','visible')):_0x3bbe0e&&(_0x3bbe0e['style']?_0x3bbe0e['style']['visibility']='visible':_0x3bbe0e[0x0]&&(_0x3bbe0e[0x0]['style']['visibility']='visible')));

},'hide':function(_0x6d69ab){
_0x6d69ab&&'undefined'!==typeof _0x6d69ab&&(this['JQUERYAVAILABLE']?(_0x6d69ab['hide'](),_0x6d69ab['css']('visibility','hidden')):_0x6d69ab&&(_0x6d69ab['style']?_0x6d69ab['style']['visibility']='hidden':_0x6d69ab[0x0]&&(_0x6d69ab[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0xc594){
for(var _0x1a3d97=window['location']['search']['substring'](0x1)['split']('&'),_0x1d9c37=0x0;
_0x1d9c37<_0x1a3d97['length'];
_0x1d9c37++){
var _0x3e6b99=_0x1a3d97[_0x1d9c37]['match'](/([^=]+?)=(.+)/);
if(_0x3e6b99&&decodeURIComponent(_0x3e6b99[0x1])==_0xc594)return decodeURIComponent(_0x3e6b99[0x2]);

}
},'forcedDeviceDetection':function(){
var _0xd4bfd8=this['getQueryVariable']('device');
if(_0xd4bfd8)switch(_0xd4bfd8){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x5540c2=this['getQueryVariable']('force-rotate');
if(_0x5540c2)switch(_0x5540c2){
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
ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x0,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x500,0x500)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x500,0x500)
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
},'init':function(_0x35b2cf){
this['domHandler']=_0x35b2cf;
if('undefined'===typeof _0x35b2cf)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0xd448af=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0xd448af['x'],this['mobile']['actualSize']['y']/_0xd448af['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x130883=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x130883=_0x130883['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0xd448af['x']*_0x130883;
this['mobile']['actualSize']['y']=_0xd448af['y']*_0x130883;
this['scaleRatioMultiplier']['x']=_0x130883;
this['scaleRatioMultiplier']['y']=_0x130883;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0xd448af=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0xd448af['x'],this['desktop']['actualSize']['y']/_0xd448af['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x130883=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x130883=_0x130883['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0xd448af['x']*_0x130883,this['desktop']['actualSize']['y']=_0xd448af['y']*_0x130883,this['scaleRatioMultiplier']['x']=_0x130883,this['scaleRatioMultiplier']['y']=_0x130883);

},'resizeLayers':function(){
for(var _0x49cabc=0x0;
_0x49cabc<this['coreDivsToResize']['length'];
_0x49cabc++){
var _0x3caf0f=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x49cabc]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x2f7af3=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x1cae35=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x2f7af3&&(_0x2f7af3=0x0);
0x0>_0x1cae35&&(_0x1cae35=0x0);
ig['domHandler']['resizeOffset'](_0x3caf0f,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x2f7af3,_0x1cae35);
var _0x2d2187=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x3caf0f,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x2d2187=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x2f7af3=Math['min'](_0x2d2187['x'],_0x2d2187['y']),_0x2d2187=this['mobile']['actualResolution']['y']*_0x2f7af3,_0x39d0e5=this['mobile']['actualResolution']['x']*_0x2f7af3,_0x2f7af3=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x2d2187/0x2),_0x1cae35=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x39d0e5/0x2);
0x0>_0x2f7af3&&(_0x2f7af3=0x0);
0x0>_0x1cae35&&(_0x1cae35=0x0);
ig['domHandler']['resizeOffset'](_0x3caf0f,Math['floor'](_0x2d2187),Math['floor'](_0x39d0e5),_0x2f7af3,_0x1cae35);

}
}else ig['domHandler']['resize'](_0x3caf0f,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x3caf0f,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x2f7af3=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x1cae35=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x2f7af3&&(_0x2f7af3=0x0),0x0>_0x1cae35&&(_0x1cae35=0x0),ig['domHandler']['resizeOffset'](_0x3caf0f,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x2f7af3,_0x1cae35));

}for(var _0x2845d6 in this['adsToResize'])_0x49cabc=ig['domHandler']['getElementById']('#'+_0x2845d6),_0x3caf0f=ig['domHandler']['getElementById']('#'+_0x2845d6+'-Box'),_0x2d2187=(window['innerWidth']-this['adsToResize'][_0x2845d6]['box-width'])/0x2+'px',_0x2f7af3=(window['innerHeight']-this['adsToResize'][_0x2845d6]['box-height'])/0x2+'px',_0x49cabc&&ig['domHandler']['css'](_0x49cabc,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x3caf0f&&ig['domHandler']['css'](_0x3caf0f,{
'left':_0x2d2187,'top':_0x2f7af3
});
_0x49cabc=ig['domHandler']['getElementById']('#canvas');
_0x3caf0f=ig['domHandler']['getOffsets'](_0x49cabc);
_0x49cabc=_0x3caf0f['left'];
_0x3caf0f=_0x3caf0f['top'];
_0x2d2187=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x2845d6 in this['dynamicClickableEntityDivs']){
_0x2f7af3=ig['domHandler']['getElementById']('#'+_0x2845d6);
if(ig['ua']['mobile']){
var _0x39d0e5=this['dynamicClickableEntityDivs'][_0x2845d6]['entity_pos_x'],_0x54c4dc=this['dynamicClickableEntityDivs'][_0x2845d6]['entity_pos_y'],_0x308c67=this['dynamicClickableEntityDivs'][_0x2845d6]['width'],_0x1cae35=this['dynamicClickableEntityDivs'][_0x2845d6]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x39d0e5=Math['floor'](_0x49cabc+_0x39d0e5*this['scaleRatioMultiplier']['x'])+'px',_0x54c4dc=Math['floor'](_0x3caf0f+_0x54c4dc*this['scaleRatioMultiplier']['y'])+'px',_0x308c67=Math['floor'](_0x308c67*this['scaleRatioMultiplier']['x'])+'px',_0x1cae35=Math['floor'](_0x1cae35*this['scaleRatioMultiplier']['y'])+'px'):(_0x39d0e5=Math['floor'](_0x39d0e5*this['sizeRatio']['x'])+'px',_0x54c4dc=Math['floor'](_0x54c4dc*this['sizeRatio']['y'])+'px',_0x308c67=Math['floor'](_0x308c67*this['sizeRatio']['x'])+'px',_0x1cae35=Math['floor'](_0x1cae35*this['sizeRatio']['y'])+'px');

}else _0x39d0e5=this['dynamicClickableEntityDivs'][_0x2845d6]['entity_pos_x'],_0x54c4dc=this['dynamicClickableEntityDivs'][_0x2845d6]['entity_pos_y'],_0x308c67=this['dynamicClickableEntityDivs'][_0x2845d6]['width'],_0x1cae35=this['dynamicClickableEntityDivs'][_0x2845d6]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x39d0e5=Math['floor'](_0x39d0e5*this['sizeRatio']['x'])+'px',_0x54c4dc=Math['floor'](_0x54c4dc*this['sizeRatio']['y'])+'px',_0x308c67=Math['floor'](_0x308c67*this['sizeRatio']['x'])+'px',_0x1cae35=Math['floor'](_0x1cae35*this['sizeRatio']['y'])+'px'):(_0x39d0e5=Math['floor'](_0x49cabc+_0x39d0e5*this['scaleRatioMultiplier']['x'])+'px',_0x54c4dc=Math['floor'](_0x3caf0f+_0x54c4dc*this['scaleRatioMultiplier']['y'])+'px',_0x308c67=Math['floor'](_0x308c67*this['scaleRatioMultiplier']['x'])+'px',_0x1cae35=Math['floor'](_0x1cae35*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x2f7af3,{
'float':'left','position':'absolute','left':_0x39d0e5,'top':_0x54c4dc,'width':_0x308c67,'height':_0x1cae35,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x2845d6]['font-size']&&ig['domHandler']['css'](_0x2f7af3,{
'font-size':this['dynamicClickableEntityDivs'][_0x2845d6]['font-size']*_0x2d2187+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x303bde=!0x1,_0x303bde=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x3f18ca=this['domHandler']['getElementById']('#orientate'),_0xc8b9=this['domHandler']['getElementById']('#game');
_0x303bde?(this['domHandler']['show'](_0x3f18ca),this['domHandler']['hide'](_0xc8b9)):(this['domHandler']['show'](_0xc8b9),this['domHandler']['hide'](_0x3f18ca));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x47932c in this['adsToResize']){
var _0x44fa9c=ig['domHandler']['getElementById']('#'+_0x47932c),_0x388197=ig['domHandler']['getElementById']('#'+_0x47932c+'-Box'),_0x12edbc=(window['innerWidth']-this['adsToResize'][_0x47932c]['box-width'])/0x2+'px',_0x5f5b8a=(window['innerHeight']-this['adsToResize'][_0x47932c]['box-height'])/0x2+'px';
_0x44fa9c&&ig['domHandler']['css'](_0x44fa9c,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x388197&&ig['domHandler']['css'](_0x388197,{
'left':_0x12edbc,'top':_0x5f5b8a
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x591005){
_0x591005['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x3c2ddf){
_0x3c2ddf['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x312574){
_0x312574['preventDefault']();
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
document['ontouchmove']=function(_0xea7a1b){
window['scrollTo'](0x0,0x1);
_0xea7a1b['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x4eb340=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x5593a6='ontouchstart'in document['documentElement'];
if(_0x4eb340&&_0x5593a6){
var _0x4b7bd4=_0x4eb340=!0x1,_0x1ef698=0x0,_0x4ea27d=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x4eb340=!0x0);

}catch(_0x31fed0){

}try{
if(_0x4eb340)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x208206){

}_0x4eb340=document['head']||document['body'];
_0x5593a6=document['createElement']('style');
_0x5593a6['type']='text/css';
_0x5593a6['styleSheet']?_0x5593a6['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x5593a6['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x4eb340['appendChild'](_0x5593a6);
try{
addEventListener('test',null,{
get 'passive'(){
_0x4b7bd4=!0x0;

}
});

}catch(_0x4206cb){

}document['addEventListener']('touchstart',function(_0x11825a){
0x1===_0x11825a['touches']['length']&&(_0x1ef698=_0x11825a['touches'][0x0]['clientY'],_0x4ea27d=0x0===window['pageYOffset']);

},!!_0x4b7bd4&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x1529e3){
var _0x297329;
if(_0x297329=_0x4ea27d){
_0x4ea27d=!0x1;
_0x297329=_0x1529e3['touches'][0x0]['clientY'];
var _0x4fc859=_0x297329-_0x1ef698;
_0x297329=(_0x1ef698=_0x297329,0x0<_0x4fc859);

}if(_0x297329)return _0x1529e3['preventDefault']();

},!!_0x4b7bd4&&{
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
},'run':function(_0x591139,_0x1b9a93){
if(this['apiAvailable'][_0x591139])this['apiAvailable'][_0x591139](_0x1b9a93);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x52c1d9){
this['debug']&&console['log']('play\x20sound\x20',_0x52c1d9);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x1721ff){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x1721ff?this['stayMuteFlag']=!0x0:_0x1721ff&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x58136e){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x58136e?this['stayMuteFlag']=!0x1:_0x58136e&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x3930f1,_0x318927){
this['parent'](_0x3930f1,_0x318927);
for(var _0x1ac2e1 in _0x3930f1)this['soundList'][_0x1ac2e1]=_0x1ac2e1,ig['music']['add'](_0x3930f1[_0x1ac2e1]['path']+'.*',_0x1ac2e1);
_0x318927&&_0x318927['loop']&&(ig['music']['loop']=_0x318927['loop']);

},'play':function(_0x34979c){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x34979c?ig['music']['play'](_0x34979c):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x348149){
console['log']('impactmusic:',_0x348149);
ig['music']['volume']=0x0>_0x348149?0x0:isNaN(_0x348149)?0x1:0x1<_0x348149?0x1:_0x348149;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x3b910f){
this['parent'](_0x3b910f);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x71c8fe){
this['parent'](_0x71c8fe);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x58f0c3,_0x5b9da3){
this['parent'](_0x58f0c3,_0x5b9da3);
for(var _0x206d43 in _0x58f0c3){
var _0x24b28f=new ig['Sound'](_0x58f0c3[_0x206d43]['path']+'.*');
this['soundList'][_0x206d43]=_0x24b28f;

}
},'play':function(_0x10745c){
this['stayMuteFlag']||('object'===typeof _0x10745c?(console['log'](_0x10745c+'\x20exists'),_0x10745c['play']()):'string'===typeof _0x10745c&&this['soundList'][_0x10745c]['play']());

},'stop':function(_0x10b271){
this['parent'](_0x10b271);
_0x10b271['stop']();

},'volume':function(_0x4e0f96){
ig['soundManager']['volume']=0x0>_0x4e0f96?0x0:isNaN(_0x4e0f96)?0x1:0x1<_0x4e0f96?0x1:_0x4e0f96;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0xf59e34){
this['parent'](_0xf59e34);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x5c10c2){
this['parent'](_0x5c10c2);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x5eca4f,_0xcd1f26){
this['parent'](_0x5eca4f,_0xcd1f26);
for(var _0x18db27 in _0x5eca4f){
var _0x4bac75=_0x5eca4f[_0x18db27]['path'],_0x4bac75=new Howl({
'src':[_0x4bac75+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x4bac75+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x18db27]=_0x4bac75;

}
},'play':function(_0x257676){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x257676?_0x257676['play']():'string'===typeof _0x257676&&this['soundList'][_0x257676]['play']());

},'stop':function(_0x3ed197){
this['parent'](_0x3ed197);
'object'===typeof _0x3ed197?_0x3ed197['stop']():'string'===typeof _0x3ed197&&this['soundList'][_0x3ed197]['stop']();

},'volume':function(_0x297e0e){
for(var _0x40922f in this['soundList']){
if(0x0>_0x297e0e){
this['soundList'][_0x40922f]['volume'](0x0);
break;

}isNaN(_0x297e0e)?this['soundList'][_0x40922f]['volume'](0x1):0x1<_0x297e0e?this['soundList'][_0x40922f]['volume'](0x1):this['soundList'][_0x40922f]['volume'](_0x297e0e);

}
},'getVolume':function(){
for(var _0x430961 in this['soundList'])return this['soundList'][_0x430961]['volume']();

},'mute':function(_0x327836){
this['parent'](_0x327836);
Howler['mute'](!0x0);

},'unmute':function(_0x4a4b2e){
this['parent'](_0x4a4b2e);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x18f281,_0x4b22ea){
this['parent'](_0x18f281,_0x4b22ea);
for(var _0x4c2ae9 in _0x18f281){
var _0x234277=_0x18f281[_0x4c2ae9]['path'],_0x234277=new Howl({
'src':[_0x234277+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x234277+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x4c2ae9]=_0x234277;

}
},'play':function(_0x2a8014){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x2a8014)this['bgmPlaying']=!0x0,_0x2a8014['play']();
else if('string'===typeof _0x2a8014)this['bgmPlaying']=!0x0,this['soundList'][_0x2a8014]['play']();
else for(var _0x2636a6 in this['soundList']){
this['soundList'][_0x2636a6]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x2eb8ed){
this['parent'](_0x2eb8ed);
if(this['bgmPlaying']){
for(var _0x5ab3bf in this['soundList'])this['soundList'][_0x5ab3bf]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x1e04a5){
console['log']('howler',_0x1e04a5);
for(var _0x14d508 in this['soundList']){
if(0x0>_0x1e04a5){
this['soundList'][_0x14d508]['volume'](0x0);
break;

}isNaN(_0x1e04a5)?this['soundList'][_0x14d508]['volume'](0x1):0x1<_0x1e04a5?this['soundList'][_0x14d508]['volume'](0x1):this['soundList'][_0x14d508]['volume'](_0x1e04a5);

}
},'getVolume':function(){
for(var _0x66ffbb in this['soundList'])return this['soundList'][_0x66ffbb]['volume']();

},'mute':function(_0x4bdc96){
this['parent'](_0x4bdc96);
Howler['mute'](!0x0);

},'unmute':function(_0x38dc6b){
this['parent'](_0x38dc6b);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x3f43cb,_0x2f3a90){
this['parent'](_0x3f43cb,_0x2f3a90);
for(var _0x2a35c7 in _0x3f43cb){
this['soundList'][_0x2a35c7]=_0x2a35c7;
var _0x17a108=_0x3f43cb[_0x2a35c7]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x17a108+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x17a108+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x3f43cb[_0x2a35c7]['startMp3'],'end':_0x3f43cb[_0x2a35c7]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x31eadb){
console['log']('jukebox:',_0x31eadb);
0x0>=_0x31eadb?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x31eadb)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x31eadb?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x31eadb);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x20fea0){
this['parent'](_0x20fea0);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x15c29a){
this['parent'](_0x15c29a);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0xbb27fe){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x412dc1){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x2f0afa){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0xbb27fe));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0xbb27fe,this['initWebAudio'](_0xbb27fe));

},'initWebAudio':function(_0x4494eb){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x59122a='start',_0x32bb45='stop',_0x49233a=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x49233a['start']&&(_0x59122a='noteOn');
this['webaudio']['compatibility']['start']=_0x59122a;
'function'!==typeof _0x49233a['stop']&&(_0x32bb45='noteOff');
this['webaudio']['compatibility']['stop']=_0x32bb45;
for(var _0xba6ec8 in _0x4494eb){
this['soundList'][_0xba6ec8]=_0xba6ec8;
var _0x32bb45=_0x4494eb[_0xba6ec8]['path'],_0x59122a=_0x32bb45+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x54f266=_0x32bb45+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x54f266=_0x59122a):(_0x32bb45=navigator['userAgent']['toLowerCase'](),-0x1!=_0x32bb45['indexOf']('safari')&&-0x1>=_0x32bb45['indexOf']('chrome')&&(_0x54f266=_0x59122a),_0x32bb45['indexOf']('win64')&&(_0x54f266=_0x59122a));
var _0x2b3b9f=new XMLHttpRequest();
_0x2b3b9f['open']('GET',_0x54f266,!0x0);
_0x2b3b9f['responseType']='arraybuffer';
_0x2b3b9f['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x2b3b9f['response'],function(_0x11f911){
this['webaudio']['buffer']=_0x11f911;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x54f266+'\x22.');

});

}['bind'](this);
_0x2b3b9f['send']();
if(0x4==_0x2b3b9f['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x5a3da0){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x4494eb));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x809e9f=function(){
var _0x1dd74d=webaudio['context'],_0x180474=_0x1dd74d['createBuffer'](0x1,0x1,0x5622),_0x2969b4=_0x1dd74d['createBufferSource']();
_0x2969b4['buffer']=_0x180474;
_0x2969b4['connect'](_0x1dd74d['destination']);
'undefined'===typeof _0x2969b4['start']?_0x2969b4['noteOn'](0x0):_0x2969b4['start'](0x0);
setTimeout(function(){
(_0x2969b4['playbackState']===_0x2969b4['PLAYING_STATE']||_0x2969b4['playbackState']===_0x2969b4['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x809e9f,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x809e9f,!0x1);

}
},'initHTML5Audio':function(_0x3e4bf0){
if(this['useHTML5Audio']&&this['audio']){
var _0x11dcdf=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x11dcdf['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x11dcdf['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x11dcdf['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x11dcdf['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x11dcdf['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x11dcdf['canPlayType']('audio/x-m4a;
')||_0x11dcdf['canPlayType']('audio/m4a;
')||_0x11dcdf['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x11dcdf['canPlayType']('audio/x-mp4;
')||_0x11dcdf['canPlayType']('audio/mp4;
')||_0x11dcdf['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x11dcdf['canPlayType']('audio/webm;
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
for(var _0x2cdcfa in _0x3e4bf0){
this['soundList'][_0x2cdcfa]=_0x2cdcfa;
var _0x34a5a1=_0x3e4bf0[_0x2cdcfa]['path'],_0x11dcdf=_0x34a5a1+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x34a5a1=_0x34a5a1+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x67536b=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x67536b=_0x11dcdf:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x67536b=_0x34a5a1);
if(_0x67536b){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x67536b=_0x34a5a1):(_0x3e4bf0=navigator['userAgent']['toLowerCase'](),-0x1!=_0x3e4bf0['indexOf']('safari')&&-0x1>=_0x3e4bf0['indexOf']('chrome')&&(_0x67536b=_0x34a5a1));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x67536b;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x67536b;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x4003b4=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x4003b4,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x4003b4,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x4bd15a,_0x17dec5){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x17dec5&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x31b98f='start',_0x34473c='stop',_0x41b42d=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x41b42d['start']&&(_0x31b98f='noteOn');
this['webaudio']['compatibility']['start']=_0x31b98f;
'function'!==typeof _0x41b42d['stop']&&(_0x34473c='noteOff');
this['webaudio']['compatibility']['stop']=_0x34473c;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x33b0e3){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x4bd15a||isNaN(_0x4bd15a))_0x4bd15a=0x0,this['pausedTime']&&(_0x4bd15a=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x4bd15a,this['webaudio']['buffer']['duration']-_0x4bd15a),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x4bd15a));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x4bd15a);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x3647b5=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x4bd15a)&&(_0x4bd15a=0x0,this['pausedTime']&&(_0x4bd15a=this['pausedTime'])),_0x31b98f=this['_duration']-_0x4bd15a,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x4d1ed6=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x4d1ed6;

}this['play']();

}['bind'](this),0x3e8*_0x31b98f+this['playDelay']),0x4===_0x3647b5['readyState']||!_0x3647b5['readyState']&&navigator['isCocoonJS'])_0x3647b5['readyState']=0x4,_0x3647b5['currentTime']=_0x4bd15a,_0x3647b5['muted']=this['muteFlag']||_0x3647b5['muted'],_0x3647b5['volume']=this['_volume'],setTimeout(function(){
_0x3647b5['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x2d98a6=function(){
typeof('function'==this['play'])&&(this['play'](),_0x3647b5['removeEventListener']('canplaythrough',_0x2d98a6,!0x1));

}['bind'](this);
_0x3647b5['addEventListener']('canplaythrough',_0x2d98a6,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x4face5=this['audio'];
0x4==_0x4face5['readyState']&&(this['pausedTime']=_0x4face5['currentTime'],_0x4face5['currentTime']=0x0,_0x4face5['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x36da9f){
if(isNaN(_0x36da9f)||null==_0x36da9f)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x36da9f,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x526d49){
this['parent'](_0x526d49);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x56b387){
this['parent'](_0x56b387);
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
},'button':{
'path':'media/audio/play/button'
},'click':{
'path':'media/audio/play/click'
},'tick':{
'path':'media/audio/play/tick'
},'win':{
'path':'media/audio/play/win'
},'lose':{
'path':'media/audio/play/lose'
},'crack':{
'path':'media/audio/play/cracking1'
},'shaking':{
'path':'media/audio/play/shaking'
},'throw':{
'path':'media/audio/play/throw'
},'wrong':{
'path':'media/audio/play/wrong'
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

},'muteSFX':function(_0x516da5){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x516da5);

},'muteBGM':function(_0x32c778){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x32c778);

},'unmuteSFX':function(_0xd59db){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0xd59db);

},'unmuteBGM':function(_0x37bb26){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x37bb26);

},'muteAll':function(_0xc25ea3){
this['muteSFX'](_0xc25ea3);
this['muteBGM'](_0xc25ea3);

},'unmuteAll':function(_0x21c460){
this['unlockWebAudio']();
this['unmuteSFX'](_0x21c460);
this['unmuteBGM'](_0x21c460);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x5557b2;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x394985=this['bgmPlayer']['jukeboxPlayer'];
if(_0x394985){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x5557b2=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x21d1ef=0.1;
ig['ua']['mobile']&&(_0x21d1ef=0.115,ig['ua']['android']&&(_0x21d1ef=0.45,_0x5557b2&&(_0x21d1ef=0.3)));
_0x394985['settings']['spritemap']['music']&&(_0x5557b2=_0x394985['settings']['spritemap']['music']['end']-_0x21d1ef,_0x394985['getCurrentTime']()>=_0x5557b2&&(_0x5557b2=_0x394985['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x394985['play'](_0x5557b2,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x21d1ef)):_0x394985['setCurrentTime'](_0x5557b2)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x5557b2=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x21d1ef=0.1,ig['ua']['mobile']&&(_0x21d1ef=0.115,ig['ua']['android']&&(_0x21d1ef=0.45,_0x5557b2&&(_0x21d1ef=0.3))),_0x394985=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x394985=0.05),ig['music']['currentTrack']&&(_0x5557b2=ig['music']['currentTrack']['duration']-_0x21d1ef,ig['music']['currentTrack']['currentTime']>=_0x5557b2&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x394985,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x21d1ef)):ig['music']['currentTrack']['currentTime']=_0x394985)));

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.visibility-handler')['requires']('plugins.audio.sound-handler')['defines'](function(){
ig['VisibilityHandler']=ig['Class']['extend']({
'version':'1.0.3','config':{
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
var _0x3ef9a4=null;
this['browserPrefixes']['forEach'](function(_0x37c091){
if(this['getHiddenPropertyName'](_0x37c091)in document)return _0x3ef9a4=_0x37c091;

}['bind'](this));
return _0x3ef9a4;

},'getHiddenPropertyName':function(_0x128b9f){
return _0x128b9f?_0x128b9f+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x52e40c){
return(_0x52e40c?_0x52e40c:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x3321d8){
return _0x3321d8?_0x3321d8+'VisibilityState':'visibilityState';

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

},'focus':function(_0x15d075){
window['focus']&&_0x15d075&&window['focus']();

},'handleDelayedEvent':function(_0x3abbad){
if(!this['hasView']()||'pause'===_0x3abbad['type']||'pageHide'===_0x3abbad['type']||'blur'===_0x3abbad['type']||'focusout'===_0x3abbad['type']){
if('blur'===_0x3abbad['type']||'focusout'===_0x3abbad['type']){
if(_0x3abbad['srcElement']&&'text'===_0x3abbad['srcElement']['type'])return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x3abbad);

}if('focus'===_0x3abbad['type']||'focusin'===_0x3abbad['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x3abbad);

},'startDelayedEventHandler':function(_0x4581ac){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x762118){
this['handleDelayedEvent'](_0x762118);

}['bind'](this,_0x4581ac),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x4581ac):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x208a85){
this['handleDelayedEvent'](_0x208a85);

}['bind'](this,_0x4581ac),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x4581ac):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x1b61c9){
this['handleDelayedEvent'](_0x1b61c9);

}['bind'](this,_0x4581ac),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x4581ac);

},'onChange':function(_0x2aacb9){
this['startDelayedEventHandler'](_0x2aacb9);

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

},'isSet':function(_0x4e3377){
return null!==this['get'](_0x4e3377);

},'initUnset':function(_0xa18014,_0x93ca4d){
null===this['get'](_0xa18014)&&this['set'](_0xa18014,_0x93ca4d);

},'get':function(_0x310112){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x310112));

}catch(_0x56dbad){
return window['localStorage']['getItem'](_0x310112);

}
},'getInt':function(_0x3e8c4d){
return~~this['get'](_0x3e8c4d);

},'getFloat':function(_0x10b51f){
return parseFloat(this['get'](_0x10b51f));

},'getBool':function(_0x24029d){
return!!this['get'](_0x24029d);

},'key':function(_0x14c68e){
return this['isCapable']()?window['localStorage']['key'](_0x14c68e):null;

},'set':function(_0x26ceeb,_0x2e7a01){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x26ceeb,JSON['stringify'](_0x2e7a01));

}catch(_0x1ec949){
console['log'](_0x1ec949);

}
},'setHighest':function(_0x1d5fce,_0x4d19b2){
_0x4d19b2>this['getFloat'](_0x1d5fce)&&this['set'](_0x1d5fce,_0x4d19b2);

},'remove':function(_0x154799){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x154799);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.mouse')['requires']('plugins.data.vector')['defines'](function(){
Mouse=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'bindings':{
'click':[ig['KEY']['MOUSE1']]
},'init':function(){
ig['input']['initMouse']();
for(var _0x408a9f in this['bindings']){
this[_0x408a9f]=_0x408a9f;
for(var _0x55f25b=0x0;
_0x55f25b<this['bindings'][_0x408a9f]['length'];
_0x55f25b++)ig['input']['bind'](this['bindings'][_0x408a9f][_0x55f25b],_0x408a9f);

}
},'getLast':function(){
return this['pos'];

},'getPos':function(){
var _0x5542ea=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']);
this['pos']['set'](ig['input']['mouse']['x']*_0x5542ea/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']*_0x5542ea/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']);
return this['pos']['clone']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'jump':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'moveright':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'moveleft':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'shoot':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x1e692d in this['bindings']){
this[_0x1e692d]=_0x1e692d;
for(var _0x120e8f=0x0;
_0x120e8f<this['bindings'][_0x1e692d]['length'];
_0x120e8f++)ig['input']['bind'](this['bindings'][_0x1e692d][_0x120e8f],_0x1e692d);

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
var _0x50fb04=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x50fb04&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x50fb04;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x580417){
return'object'==typeof _0x580417?_0x580417['pressed']:0x1==_0x580417;

},'buttonDown':function(_0x15fb93){
if(_0x15fb93=this['bindings'][_0x15fb93])this['states'][_0x15fb93]=!0x0,this['downLocks'][_0x15fb93]||(this['presses'][_0x15fb93]=!0x0,this['downLocks'][_0x15fb93]=!0x0);

},'buttonUp':function(_0xe0d515){
if((_0xe0d515=this['bindings'][_0xe0d515])&&this['downLocks'][_0xe0d515]&&!this['upLocks'][_0xe0d515])this['states'][_0xe0d515]=!0x1,this['releases'][_0xe0d515]=!0x0,this['upLocks'][_0xe0d515]=!0x0;

},'clearPressed':function(){
for(var _0x1fcffb in this['releases'])this['states'][_0x1fcffb]=!0x1,this['downLocks'][_0x1fcffb]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x4bd419,_0x4d0214){
this['bindings'][_0x4bd419]=_0x4d0214;

},'unbind':function(_0xa4853e){
this['releases'][this['bindings'][_0xa4853e]]=!0x0;
this['bindings'][_0xa4853e]=null;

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

},'state':function(_0x1ba880){
return this['states'][_0x1ba880];

},'pressed':function(_0x41bc0a){
return this['presses'][_0x41bc0a];

},'released':function(_0x342859){
return this['releases'][_0x342859];

},'clamp':function(_0x1c7a21,_0x1826aa,_0x8d6b84){
return _0x1c7a21<_0x1826aa?_0x1826aa:_0x1c7a21>_0x8d6b84?_0x8d6b84:_0x1c7a21;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x21b11a in this['bindings']){
for(var _0x7b5b8e=!0x1,_0x19cf9b=0x0;
_0x19cf9b<this['list']['length'];
_0x19cf9b++){
var _0x2901ae=this['list'][_0x19cf9b];
if(_0x2901ae&&_0x2901ae['buttons']&&this['buttonPressed'](_0x2901ae['buttons'][_0x21b11a])){
_0x7b5b8e=!0x0;
break;

}
}_0x7b5b8e?this['buttonDown'](_0x21b11a):this['buttonUp'](_0x21b11a);

}for(_0x19cf9b=0x0;
_0x19cf9b<this['list']['length'];
_0x19cf9b++)if((_0x2901ae=this['list'][_0x19cf9b])&&_0x2901ae['axes']){
_0x21b11a=_0x2901ae['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x7b5b8e=_0x2901ae['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x3b2b39=_0x2901ae['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x2901ae=_0x2901ae['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x21b11a)?0x0:_0x21b11a;
this['leftStick']['y']+=isNaN(_0x7b5b8e)?0x0:_0x7b5b8e;
this['rightStick']['x']+=isNaN(_0x3b2b39)?0x0:_0x3b2b39;
this['rightStick']['y']+=isNaN(_0x2901ae)?0x0:_0x2901ae;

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
for(var _0x443f6a in this['bindings'])for(var _0x1a3967=0x0;
_0x1a3967<this['bindings'][_0x443f6a]['length'];
_0x1a3967++)ig['gamepadInput']['bind'](this['bindings'][_0x443f6a][_0x1a3967],_0x443f6a);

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
for(var _0x42b987=[],_0x2510c6=0x0;
_0x2510c6<ig['multitouchInput']['touches']['length'];
_0x2510c6++){
var _0x3cbcf4=ig['multitouchInput']['touches'][_0x2510c6];
_0x42b987['push']({
'x':_0x3cbcf4['x'],'y':_0x3cbcf4['y']
});

}return _0x42b987;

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

},'touchmove':function(_0x56b40a){
if(ig['ua']['touchDevice']){
var _0x18ea43=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5c0e10=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x18ea43=ig['system']['scale']*(_0x18ea43/ ig['system']['realWidth']),_0x5c0e10=ig['system']['scale']*(_0x5c0e10/ ig['system']['realHeight']);
if(_0x56b40a['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x56b40a['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x5a29a4={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5a29a4=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x320e57=0x0;
_0x320e57<_0x56b40a['touches']['length'];
_0x320e57++){
var _0xb6c6be=_0x56b40a['touches'][_0x320e57];
_0xb6c6be&&this['touches']['push']({
'x':(_0xb6c6be['clientX']-_0x5a29a4['left'])/_0x18ea43,'y':(_0xb6c6be['clientY']-_0x5a29a4['top'])/_0x5c0e10
});

}
}else this['windowMove'](_0x56b40a);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x13c7ac){

}
},'touchdown':function(_0x12ebef){
var _0x360716=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x455a4d=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x360716=ig['system']['scale']*(_0x360716/ ig['system']['realWidth']),_0x455a4d=ig['system']['scale']*(_0x455a4d/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x12ebef);
else if(ig['ua']['touchDevice']&&_0x12ebef['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x12ebef['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x1a9a3c={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1a9a3c=ig['system']['canvas']['getBoundingClientRect']());
for(var _0xbc3bd7=0x0;
_0xbc3bd7<_0x12ebef['touches']['length'];
_0xbc3bd7++){
var _0x3508e3=_0x12ebef['touches'][_0xbc3bd7];
_0x3508e3&&this['touches']['push']({
'x':(_0x3508e3['clientX']-_0x1a9a3c['left'])/_0x360716,'y':(_0x3508e3['clientY']-_0x1a9a3c['top'])/_0x455a4d
});

}
}
},'touchup':function(_0x3acb9e){
var _0x25a588=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x25a588=ig['system']['scale']*(_0x25a588/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x3acb9e);
else{
this['lastEventUp']=_0x3acb9e;
var _0x1f1d79={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1f1d79=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x3acb9e=(_0x3acb9e['changedTouches'][0x0]['clientX']-_0x1f1d79['left'])/_0x25a588;
for(_0x25a588=0x0;
_0x25a588<this['touches']['length'];
_0x25a588++)this['touches'][_0x25a588]['x']>=_0x3acb9e-0x28&&this['touches'][_0x25a588]['x']<=_0x3acb9e+0x28&&this['touches']['splice'](_0x25a588,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x269baf){

}
},'windowKeyDown':function(_0x450ade){
var _0x4dd8b0=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x4d9163=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4dd8b0=ig['system']['scale']*(_0x4dd8b0/ ig['system']['realWidth']),_0x4d9163=ig['system']['scale']*(_0x4d9163/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x5377f1={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5377f1=ig['system']['canvas']['getBoundingClientRect']());
_0x450ade=_0x450ade['changedTouches']?_0x450ade['changedTouches']:[_0x450ade];
for(var _0x509464=0x0;
_0x509464<_0x450ade['length'];
++_0x509464){
for(var _0x27381d=_0x450ade[_0x509464],_0x3d3a33='undefined'!=typeof _0x27381d['identifier']?_0x27381d['identifier']:'undefined'!=typeof _0x27381d['pointerId']?_0x27381d['pointerId']:0x1,_0x13c018=(_0x27381d['clientX']-_0x5377f1['left'])/_0x4dd8b0,_0x27381d=(_0x27381d['clientY']-_0x5377f1['top'])/_0x4d9163,_0x16dcb6=0x0;
_0x16dcb6<this['touches']['length'];
++_0x16dcb6)this['touches'][_0x16dcb6]['identifier']==_0x3d3a33&&this['touches']['splice'](_0x16dcb6,0x1);
this['touches']['push']({
'x':_0x13c018,'y':_0x27381d,'identifier':_0x3d3a33
});

}for(_0x4dd8b0=0x0;
_0x4dd8b0<this['touches']['length'];
_0x4dd8b0++);

}
},'windowKeyUp':function(_0x237dde){
_0x237dde='undefined'!=typeof _0x237dde['identifier']?_0x237dde['identifier']:'undefined'!=typeof _0x237dde['pointerId']?_0x237dde['pointerId']:0x1;
for(var _0x310771=0x0;
_0x310771<this['touches']['length'];
++_0x310771)this['touches'][_0x310771]['identifier']==_0x237dde&&this['touches']['splice'](_0x310771,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5bba9b){

}
},'windowMove':function(_0x56fe4d){
var _0x446f17=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x111393=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x446f17=ig['system']['scale']*(_0x446f17/ ig['system']['realWidth']),_0x111393=ig['system']['scale']*(_0x111393/ ig['system']['realHeight']),_0x2346d6={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2346d6=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x164171='undefined'!=typeof _0x56fe4d['identifier']?_0x56fe4d['identifier']:'undefined'!=typeof _0x56fe4d['pointerId']?_0x56fe4d['pointerId']:0x1,_0x2b74d5=0x0;
_0x2b74d5<this['touches']['length'];
++_0x2b74d5)if(this['touches'][_0x2b74d5]['identifier']==_0x164171){
var _0xbe51e0=(_0x56fe4d['clientY']-_0x2346d6['top'])/_0x111393;
this['touches'][_0x2b74d5]['x']=(_0x56fe4d['clientX']-_0x2346d6['left'])/_0x446f17;
this['touches'][_0x2b74d5]['y']=_0xbe51e0;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1bc211){

}
},'clear':function(){
for(var _0x5122a3=0x0;
_0x5122a3<this['released']['length'];
++_0x5122a3)this['released'][_0x5122a3]&&(this['released']['splice'](_0x5122a3,0x1),_0x5122a3--);

},'pollMultitouch':function(_0x10944a){
!this['multitouchCapable']&&0x1<_0x10944a&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x162487,_0x4f1fd4){
for(var _0x4524ee=0x0;
_0x4524ee<_0x4f1fd4['length'];
_0x4524ee++)for(var _0x1a1350=0x0;
_0x1a1350<_0x162487['length'];
_0x1a1350++)_0x162487[_0x1a1350]['identifier']===_0x4f1fd4[_0x4524ee]['identifier']&&(_0x162487['splice'](_0x1a1350,0x1),_0x1a1350--);

},'updateSizeProperties':function(){
var _0x4f2a5b=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x18d4b8=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x4f2a5b/ ig['system']['realWidth']);
this['scaleY']=ig['system']['scale']*(_0x18d4b8/ ig['system']['realHeight']);

},'upgrade':function(_0x248092,_0x17a785,_0x2714cf){
var _0xcbc55c={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xcbc55c=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x13a6c0=(_0x2714cf['clientX']-_0xcbc55c['left'])/this['scaleX'],_0xcbc55c=(_0x2714cf['clientY']-_0xcbc55c['top'])/this['scaleY'],_0x4b4a29=0x0;
_0x4b4a29<_0x248092['length'];
_0x4b4a29++)if(void 0x0!==typeof _0x248092[_0x4b4a29]['identifier']&&void 0x0!==typeof _0x2714cf['identifier']&&_0x2714cf['identifier']===_0x248092[_0x4b4a29]['identifier']){
_0x248092['splice'](_0x4b4a29,0x1);
_0x17a785['push']({
'identifier':_0x2714cf['identifier'],'x':_0x13a6c0,'y':_0xcbc55c
});
break;

}
},'updateArray':function(_0x2b2498,_0x3e1bda){
var _0x1aeebf={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1aeebf=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x51c8d4=(_0x3e1bda['clientX']-_0x1aeebf['left'])/this['scaleX'],_0x1aeebf=(_0x3e1bda['clientY']-_0x1aeebf['top'])/this['scaleY'],_0x1b278b=0x0;
_0x1b278b<_0x2b2498['length'];
_0x1b278b++)if(void 0x0!==typeof _0x2b2498[_0x1b278b]['identifier']&&void 0x0!==typeof _0x3e1bda['identifier']&&_0x3e1bda['identifier']===_0x2b2498[_0x1b278b]['identifier']){
_0x2b2498[_0x1b278b]['x']=_0x51c8d4;
_0x2b2498[_0x1b278b]['y']=_0x1aeebf;
break;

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

},'initUnset':function(_0x168f94,_0x398bd9){
null===this['get'](_0x168f94)&&this['set'](_0x168f94,_0x398bd9);

},'set':function(_0x14c1f0,_0x5113ee){
this['tempData'][_0x14c1f0]=JSON['stringify'](_0x5113ee);

},'setHighest':function(_0x135a7c,_0x392ca9){
_0x392ca9>this['getFloat'](_0x135a7c)&&this['set'](_0x135a7c,_0x392ca9);

},'get':function(_0x12021f){
return'undefined'==typeof this['tempData'][_0x12021f]?null:JSON['parse'](this['tempData'][_0x12021f]);

},'getInt':function(_0x1601b8){
return~~this['get'](_0x1601b8);

},'getFloat':function(_0x45f5f7){
return parseFloat(this['get'](_0x45f5f7));

},'getBool':function(_0x3b4658){
return!!this['get'](_0x3b4658);

},'isSet':function(_0x312305){
return null!==this['get'](_0x312305);

},'remove':function(_0x1bbaf7){
delete this['tempData'][_0x1bbaf7];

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

}catch(_0x3494ee){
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

},'press':function(_0x10b2a1){
return ig['input']['pressed'](_0x10b2a1)||this['gamepad']&&this['gamepad']['press'](_0x10b2a1)?!0x0:!0x1;

},'held':function(_0xee00e3){
return ig['input']['state'](_0xee00e3)||this['gamepad']&&this['gamepad']['state'](_0xee00e3)?!0x0:!0x1;

},'release':function(_0x51a066){
return ig['input']['released'](_0x51a066)||this['gamepad']&&this['gamepad']['released'](_0x51a066)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x27a5d2,_0xd1f8c6,_0xfd827,_0x18920f,_0x495321){
return _0x27a5d2['x']>_0xd1f8c6+_0x18920f||_0x27a5d2['x']<_0xd1f8c6||_0x27a5d2['y']>_0xfd827+_0x495321||_0x27a5d2['y']<_0xfd827?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x100663){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x5e6649){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x5e6649):null;

},'storageGet':function(_0x2a6e35){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x2a6e35):null;

},'storageSet':function(_0x5ad360,_0x3385d5){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x5ad360,_0x3385d5):null;

},'assert':function(_0x317a54,_0x4408df,_0x2f793f){
if(_0x4408df!==_0x2f793f)throw'actualValue:'+_0x4408df+'\x20not\x20equal\x20to\x20testValue:'+_0x2f793f+'\x20at\x20'+_0x317a54;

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
var _0x5aff1c=this['storage']['get'](this['storageName']);
if(null===_0x5aff1c||'undefined'===typeof _0x5aff1c)_0x5aff1c=this['initData']();
for(var _0x24b599 in _0x5aff1c)this['sessionData'][_0x24b599]=_0x5aff1c[_0x24b599];
this['storage']['set'](this['storageName'],_0x5aff1c);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x3eebd7=this['storage']['get'](this['storageName']),_0x1870a3;
for(_0x1870a3 in _0x3eebd7)_0x3eebd7[_0x1870a3]=this['sessionData'][_0x1870a3];
this['storage']['set'](this['storageName'],_0x3eebd7);

};
ig['Game']['prototype']['load']=function(_0x427dad){
return this['storage']['get'](this['storageName'])[_0x427dad];

};
ig['Game']['prototype']['save']=function(_0x304ccf,_0x35ac48){
var _0x25fe6c=this['storage']['get'](this['storageName']);
_0x25fe6c[_0x304ccf]=_0x35ac48;
this['storage']['set'](this['storageName'],_0x25fe6c);

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','splashDesktop':new ig['Image']('media/graphics/splash/desktop/cover.jpg'),'splashMobile':new ig['Image']('media/graphics/splash/mobile/cover.jpg'),'customAnim':new ig['AnimationSheet']('media/graphics/splash/loading/anim.png',0x100,0xa0),'title':new ig['Image']('media/graphics/game/title.png'),'loadingBar':new ig['Image']('media/graphics/game/bar2.png'),'loadingFrame':new ig['Image']('media/graphics/game/bar1.png'),'dice_src':null,'init':function(_0x1440ce,_0x271d01){
try{
for(var _0x32261a=0x1;
0x6>=_0x32261a;
_0x32261a++){
this['dice_src']=new ig['Image']('media/graphics/game/dice-'+_0x32261a+'.png');
var _0xea5639=_STRINGS['Prizes'][_0x32261a-0x1],_0x1dbc18='string'==typeof _0xea5639['slicePrizeImage']?new ig['Image'](_0xea5639['slicePrizeImage']):null,_0x2a84d8='string'==typeof _0xea5639['prizeDiceImage']?new ig['Image'](_0xea5639['prizeDiceImage']):null;
_0x271d01['push'](this['dice_src']);
_0x271d01['push'](_0x1dbc18);
_0x271d01['push'](_0x2a84d8);

}_0x271d01['push'](new ig['Image']('media/graphics/game/cup.png'));
_0x271d01['push'](new ig['Image']('media/graphics/game/dice-bg.png'));
_0x271d01['push'](new ig['Image']('media/graphics/game/popup.png'));
_0x271d01['push'](new ig['Image']('media/graphics/game/resume.png'));
_0x271d01['push'](new ig['Image']('media/graphics/game/roll.png'));
_0x271d01['push'](new ig['Image']('media/graphics/game/exit.png'));
_0x271d01['push'](new ig['Image']('media/graphics/game/sparkle-left.png'));
_0x271d01['push'](new ig['Image']('media/graphics/game/sparkle-right.png'));
_0x271d01['push'](new ig['Image']('media/graphics/game/pause.png'));
_0x271d01['push'](new ig['Image']('media/graphics/game/expand.png'));
_0x271d01['push'](new ig['Image']('media/graphics/game/shrink.png'));
_0x271d01['push'](new ig['Image']('media/graphics/game/on.png'));
_0x271d01['push'](new ig['Image']('media/graphics/game/off.png'));

}catch(_0x437292){

}this['parent'](_0x1440ce,_0x271d01);
this['setupCustomAnimation']();
ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame);
this['draw']();

},'tapToStartDiv':function(_0x110e3b){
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
\x20font-family:\x20metropolis;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>';
(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x35ecb8){
console['log'](_0x35ecb8);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x110e3b&&_0x110e3b();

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
var _0x46b18e=ig['system']['context'];
_0x46b18e['save']();
_0x46b18e['fillStyle']='#f4f4f4';
_0x46b18e['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
_0x46b18e['restore']();
this['title']['draw'](0.5*(ig['system']['width']-this['title']['width'])-0xa,0.5*(ig['system']['height']-this['title']['height'])-0x136);
this['loadingFrame']['draw'](0.5*(ig['system']['width']-this['loadingFrame']['width']),0.5*(ig['system']['height']-this['loadingFrame']['height'])+0x9c);
this['loadingBar']['draw'](0.5*(ig['system']['width']-this['loadingBar']['width']),0.5*(ig['system']['height']-this['loadingBar']['height'])+0x9c,0x0,0x0,this['loadingBar']['width']*this['_drawStatus'],this['loadingBar']['height']);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x58a3fb){
for(var _0x4c634b=0x0;
_0x4c634b<this['length'];
++_0x4c634b)if(this[_0x4c634b]===_0x58a3fb)return _0x4c634b;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x4a17e4=[],_0x1adefc=0x0;
_0x1adefc<this['tweens']['length'];
_0x1adefc++)this['tweens'][_0x1adefc]['update'](),this['tweens'][_0x1adefc]['complete']||_0x4a17e4['push'](this['tweens'][_0x1adefc]);
this['tweens']=_0x4a17e4;

}
};
ig['Entity']['prototype']['tween']=function(_0x3da1aa,_0x496f98,_0x43fc71){
_0x3da1aa=new ig['Tween'](this,_0x3da1aa,_0x496f98,_0x43fc71);
this['tweens']['push'](_0x3da1aa);
return _0x3da1aa;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x28c799=0x0;
_0x28c799<this['tweens']['length'];
_0x28c799++)this['tweens'][_0x28c799]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x356e7a=0x0;
_0x356e7a<this['tweens']['length'];
_0x356e7a++)this['tweens'][_0x356e7a]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x863a4a){
for(var _0x21c3dc=0x0;
_0x21c3dc<this['tweens']['length'];
_0x21c3dc++)this['tweens'][_0x21c3dc]['stop'](_0x863a4a);

};
ig['Tween']=function(_0x45f1e5,_0x3a5e7b,_0x35211e,_0x11d066){
var _0x15e9bc={

},_0x56cc31={

},_0x146f63={

},_0x2c8b18=0x0,_0x152b0c=!0x1,_0x16db7d=!0x1,_0x55e774=!0x1;
this['duration']=_0x35211e;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x11d066);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x53e0d3){
_0x55e774=_0x53e0d3;

};
this['initEnd']=function(_0x5d85e4,_0x1f1b2d,_0x5da6d7){
if('object'!==typeof _0x1f1b2d[_0x5d85e4])_0x5da6d7[_0x5d85e4]=_0x1f1b2d[_0x5d85e4];
else for(subprop in _0x1f1b2d[_0x5d85e4])_0x5da6d7[_0x5d85e4]||(_0x5da6d7[_0x5d85e4]={

}),this['initEnd'](subprop,_0x1f1b2d[_0x5d85e4],_0x5da6d7[_0x5d85e4]);

};
this['initStart']=function(_0x396d2f,_0x7c6567,_0x14c146,_0x49cd35){
if('object'!==typeof _0x14c146[_0x396d2f])'undefined'!==typeof _0x7c6567[_0x396d2f]&&(_0x49cd35[_0x396d2f]=_0x14c146[_0x396d2f]);
else for(subprop in _0x14c146[_0x396d2f])_0x49cd35[_0x396d2f]||(_0x49cd35[_0x396d2f]={

}),'undefined'!==typeof _0x7c6567[_0x396d2f]&&this['initStart'](subprop,_0x7c6567[_0x396d2f],_0x14c146[_0x396d2f],_0x49cd35[_0x396d2f]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x2c8b18=0x0;
-0x1==_0x45f1e5['tweens']['indexOf'](this)&&_0x45f1e5['tweens']['push'](this);
_0x16db7d=!0x0;
_0x152b0c=new ig['Timer']();
for(var _0x3dfac7 in _0x3a5e7b)this['initEnd'](_0x3dfac7,_0x3a5e7b,_0x56cc31);
for(_0x3dfac7 in _0x56cc31)this['initStart'](_0x3dfac7,_0x56cc31,_0x45f1e5,_0x15e9bc),this['initDelta'](_0x3dfac7,_0x146f63,_0x45f1e5,_0x56cc31);

};
this['initDelta']=function(_0x59cc7a,_0x2b3d49,_0x14d31f,_0x60c6c7){
if('object'!==typeof _0x60c6c7[_0x59cc7a])_0x2b3d49[_0x59cc7a]=_0x60c6c7[_0x59cc7a]-_0x14d31f[_0x59cc7a];
else for(subprop in _0x60c6c7[_0x59cc7a])_0x2b3d49[_0x59cc7a]||(_0x2b3d49[_0x59cc7a]={

}),this['initDelta'](subprop,_0x2b3d49[_0x59cc7a],_0x14d31f[_0x59cc7a],_0x60c6c7[_0x59cc7a]);

};
this['propUpdate']=function(_0x3ee9de,_0x2e10a0,_0xf45bdb,_0x162f21,_0x35df41){
if('object'!==typeof _0xf45bdb[_0x3ee9de])_0x2e10a0[_0x3ee9de]='undefined'!=typeof _0xf45bdb[_0x3ee9de]?_0xf45bdb[_0x3ee9de]+_0x162f21[_0x3ee9de]*_0x35df41:_0x2e10a0[_0x3ee9de];
else for(subprop in _0xf45bdb[_0x3ee9de])this['propUpdate'](subprop,_0x2e10a0[_0x3ee9de],_0xf45bdb[_0x3ee9de],_0x162f21[_0x3ee9de],_0x35df41);

};
this['propSet']=function(_0x31b838,_0x10dde3,_0x56df11){
if('object'!==typeof _0x10dde3[_0x31b838])_0x56df11[_0x31b838]=_0x10dde3[_0x31b838];
else for(subprop in _0x10dde3[_0x31b838])_0x56df11[_0x31b838]||(_0x56df11[_0x31b838]={

}),this['propSet'](subprop,_0x10dde3[_0x31b838],_0x56df11[_0x31b838]);

};
this['update']=function(){
if(!_0x16db7d)return!0x1;
if(this['delay']){
if(_0x152b0c['delta']()<this['delay'])return;
this['delay']=0x0;
_0x152b0c['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0xab78ff=(_0x152b0c['delta']()+_0x2c8b18)/this['duration'],_0xab78ff=0x1<_0xab78ff?0x1:_0xab78ff,_0x3e9617=this['easing'](_0xab78ff);
for(property in _0x146f63)this['propUpdate'](property,_0x45f1e5,_0x15e9bc,_0x146f63,_0x3e9617);
if(0x1<=_0xab78ff){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x55e774&&_0x55e774['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x15e9bc)this['propSet'](property,_0x15e9bc,_0x45f1e5);
_0x2c8b18=0x0;
_0x152b0c['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0xab78ff={

};
_0x3e9617={

};
ig['merge'](_0xab78ff,_0x56cc31);
ig['merge'](_0x3e9617,_0x15e9bc);
ig['merge'](_0x15e9bc,_0xab78ff);
ig['merge'](_0x56cc31,_0x3e9617);
for(property in _0x56cc31)this['initDelta'](property,_0x146f63,_0x45f1e5,_0x56cc31);
_0x2c8b18=0x0;
_0x152b0c['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x152b0c&&_0x152b0c['delta']&&(_0x2c8b18+=_0x152b0c['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x152b0c&&_0x152b0c['reset']&&_0x152b0c['reset']();

};
this['stop']=function(_0x3e52e6){
_0x3e52e6&&(this['loop']=this['complete']=this['paused']=!0x1,_0x2c8b18+=_0x35211e,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x208de8){
return _0x208de8;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x58949a){
return _0x58949a*_0x58949a;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x4c4008){
return-_0x4c4008*(_0x4c4008-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x439602){
return 0x1>(_0x439602*=0x2)?0.5*_0x439602*_0x439602:-0.5*(--_0x439602*(_0x439602-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x551e7a){
return _0x551e7a*_0x551e7a*_0x551e7a;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x5ecef4){
return--_0x5ecef4*_0x5ecef4*_0x5ecef4+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x55a0e3){
return 0x1>(_0x55a0e3*=0x2)?0.5*_0x55a0e3*_0x55a0e3*_0x55a0e3:0.5*((_0x55a0e3-=0x2)*_0x55a0e3*_0x55a0e3+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x5be9df){
return _0x5be9df*_0x5be9df*_0x5be9df*_0x5be9df;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x5c9373){
return-(--_0x5c9373*_0x5c9373*_0x5c9373*_0x5c9373-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x5e62f7){
return 0x1>(_0x5e62f7*=0x2)?0.5*_0x5e62f7*_0x5e62f7*_0x5e62f7*_0x5e62f7:-0.5*((_0x5e62f7-=0x2)*_0x5e62f7*_0x5e62f7*_0x5e62f7-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x100855){
return _0x100855*_0x100855*_0x100855*_0x100855*_0x100855;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x59b10d){
return(_0x59b10d-=0x1)*_0x59b10d*_0x59b10d*_0x59b10d*_0x59b10d+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x40df6e){
return 0x1>(_0x40df6e*=0x2)?0.5*_0x40df6e*_0x40df6e*_0x40df6e*_0x40df6e*_0x40df6e:0.5*((_0x40df6e-=0x2)*_0x40df6e*_0x40df6e*_0x40df6e*_0x40df6e+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x154db4){
return-Math['cos'](_0x154db4*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x12feac){
return Math['sin'](_0x12feac*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x58639e){
return-0.5*(Math['cos'](Math['PI']*_0x58639e)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x36b9f6){
return 0x0==_0x36b9f6?0x0:Math['pow'](0x2,0xa*(_0x36b9f6-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x985103){
return 0x1==_0x985103?0x1:-Math['pow'](0x2,-0xa*_0x985103)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x7a8863){
return 0x0==_0x7a8863?0x0:0x1==_0x7a8863?0x1:0x1>(_0x7a8863*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x7a8863-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x7a8863-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x43e98d){
return-(Math['sqrt'](0x1-_0x43e98d*_0x43e98d)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x35711c){
return Math['sqrt'](0x1- --_0x35711c*_0x35711c);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x145265){
return 0x1>(_0x145265/=0.5)?-0.5*(Math['sqrt'](0x1-_0x145265*_0x145265)-0x1):0.5*(Math['sqrt'](0x1-(_0x145265-=0x2)*_0x145265)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x5ed35c){
var _0x1a6311,_0x3b7510=0.1,_0xaa8417=0.4;
if(0x0==_0x5ed35c)return 0x0;
if(0x1==_0x5ed35c)return 0x1;
_0xaa8417||(_0xaa8417=0.3);
!_0x3b7510||0x1>_0x3b7510?(_0x3b7510=0x1,_0x1a6311=_0xaa8417/0x4):_0x1a6311=_0xaa8417/(0x2*Math['PI'])*Math['asin'](0x1/_0x3b7510);
return-(_0x3b7510*Math['pow'](0x2,0xa*(_0x5ed35c-=0x1))*Math['sin'](0x2*(_0x5ed35c-_0x1a6311)*Math['PI']/_0xaa8417));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x441de3){
var _0x16b1d1,_0xe03e04=0.1,_0x39bc54=0.4;
if(0x0==_0x441de3)return 0x0;
if(0x1==_0x441de3)return 0x1;
_0x39bc54||(_0x39bc54=0.3);
!_0xe03e04||0x1>_0xe03e04?(_0xe03e04=0x1,_0x16b1d1=_0x39bc54/0x4):_0x16b1d1=_0x39bc54/(0x2*Math['PI'])*Math['asin'](0x1/_0xe03e04);
return _0xe03e04*Math['pow'](0x2,-0xa*_0x441de3)*Math['sin'](0x2*(_0x441de3-_0x16b1d1)*Math['PI']/_0x39bc54)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x3ffc70){
var _0x215fb6,_0x4dd884=0.1,_0xbe07af=0.4;
if(0x0==_0x3ffc70)return 0x0;
if(0x1==_0x3ffc70)return 0x1;
_0xbe07af||(_0xbe07af=0.3);
!_0x4dd884||0x1>_0x4dd884?(_0x4dd884=0x1,_0x215fb6=_0xbe07af/0x4):_0x215fb6=_0xbe07af/(0x2*Math['PI'])*Math['asin'](0x1/_0x4dd884);
return 0x1>(_0x3ffc70*=0x2)?-0.5*_0x4dd884*Math['pow'](0x2,0xa*(_0x3ffc70-=0x1))*Math['sin'](0x2*(_0x3ffc70-_0x215fb6)*Math['PI']/_0xbe07af):0.5*_0x4dd884*Math['pow'](0x2,-0xa*(_0x3ffc70-=0x1))*Math['sin'](0x2*(_0x3ffc70-_0x215fb6)*Math['PI']/_0xbe07af)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0xb7ad1e){
return _0xb7ad1e*_0xb7ad1e*(2.70158*_0xb7ad1e-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x3b4823){
return(_0x3b4823-=0x1)*_0x3b4823*(2.70158*_0x3b4823+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x28b063){
return 0x1>(_0x28b063*=0x2)?0.5*_0x28b063*_0x28b063*(3.5949095*_0x28b063-2.5949095):0.5*((_0x28b063-=0x2)*_0x28b063*(3.5949095*_0x28b063+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x5451fb){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x5451fb);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x501c4d){
return(_0x501c4d/=0x1)<0x1/2.75?7.5625*_0x501c4d*_0x501c4d:_0x501c4d<0x2/2.75?7.5625*(_0x501c4d-=1.5/2.75)*_0x501c4d+0.75:_0x501c4d<2.5/2.75?7.5625*(_0x501c4d-=2.25/2.75)*_0x501c4d+0.9375:7.5625*(_0x501c4d-=2.625/2.75)*_0x501c4d+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x510646){
return 0.5>_0x510646?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x510646):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x510646-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x1fb959,_0x195858){
var _0x4bb8cf=_0x1fb959['length']-0x1,_0x262cfc=_0x4bb8cf*_0x195858,_0x46fe66=Math['floor'](_0x262cfc),_0x14596c=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x195858?_0x14596c(_0x1fb959[0x0],_0x1fb959[0x1],_0x262cfc):0x1<_0x195858?_0x14596c(_0x1fb959[_0x4bb8cf],_0x1fb959[_0x4bb8cf-0x1],_0x4bb8cf-_0x262cfc):_0x14596c(_0x1fb959[_0x46fe66],_0x1fb959[_0x46fe66+0x1>_0x4bb8cf?_0x4bb8cf:_0x46fe66+0x1],_0x262cfc-_0x46fe66);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x12a50a){
this['standing']=!0x1;
_0x12a50a['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x12a50a['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x12a50a['collision']['slope']){
var _0x393e7e=_0x12a50a['collision']['slope'];
if(0x0<this['bounciness']){
var _0x1ff4e7=this['vel']['x']*_0x393e7e['nx']+this['vel']['y']*_0x393e7e['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x393e7e['nx']*_0x1ff4e7)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x393e7e['ny']*_0x1ff4e7)*this['bounciness'];

}else _0x1ff4e7=(this['vel']['x']*_0x393e7e['x']+this['vel']['y']*_0x393e7e['y'])/(_0x393e7e['x']*_0x393e7e['x']+_0x393e7e['y']*_0x393e7e['y']),this['vel']['x']=_0x393e7e['x']*_0x1ff4e7,this['vel']['y']=_0x393e7e['y']*_0x1ff4e7,_0x393e7e=Math['atan2'](_0x393e7e['x'],_0x393e7e['y']),_0x393e7e>this['slopeStanding']['min']&&_0x393e7e<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x12a50a['pos']['x'];
this['pos']['y']=_0x12a50a['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x22b092){
for(var _0x377933=0x0;
_0x377933<this['length'];
++_0x377933)if(this[_0x377933]===_0x22b092)return _0x377933;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x982341){
this['_tweens']['push'](_0x982341);

},'remove':function(_0xe1c119){
_0xe1c119=this['_tweens']['indexOf'](_0xe1c119);
-0x1!==_0xe1c119&&this['_tweens']['splice'](_0xe1c119,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x57df35=0x0,_0x1394e6=null;
_0x57df35<this['_tweens']['length'];
)_0x1394e6=this['_tweens'][_0x57df35],_0x1394e6['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x1394e6),_0x1394e6['pause']()),_0x57df35++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x473451=0x0;
_0x473451<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x473451]['resume'](),_0x473451++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x14b9de,_0x9f1513){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x475be7=0x0;
for(_0x14b9de=void 0x0!==_0x14b9de?_0x14b9de:ig['game']['tweens']['now']();
_0x475be7<this['_tweens']['length'];
)this['_tweens'][_0x475be7]['update'](_0x14b9de)||_0x9f1513?_0x475be7++:this['_tweens']['splice'](_0x475be7,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x23ad37){
this['_object']=_0x23ad37;

},'to':function(_0x121bbb,_0x4d2778){
this['_valuesEnd']=_0x121bbb;
void 0x0!==_0x4d2778&&(this['_duration']=_0x4d2778);
return this;

},'start':function(_0x1d93e0){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x1d93e0?_0x1d93e0:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x5df8fa in this['_valuesEnd']){
if(this['_valuesEnd'][_0x5df8fa]instanceof Array){
if(0x0===this['_valuesEnd'][_0x5df8fa]['length'])continue;
this['_valuesEnd'][_0x5df8fa]=[this['_object'][_0x5df8fa]]['concat'](this['_valuesEnd'][_0x5df8fa]);

}void 0x0!==this['_object'][_0x5df8fa]&&(this['_valuesStart'][_0x5df8fa]=this['_object'][_0x5df8fa],!0x1===this['_valuesStart'][_0x5df8fa]instanceof Array&&(this['_valuesStart'][_0x5df8fa]*=0x1),this['_valuesStartRepeat'][_0x5df8fa]=this['_valuesStart'][_0x5df8fa]||0x0);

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
var _0x64a43f=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x64a43f;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x4f7efb=0x0,_0x13b89a=this['_chainedTweens']['length'];
_0x4f7efb<_0x13b89a;
_0x4f7efb++)this['_chainedTweens'][_0x4f7efb]['stop']();

},'delay':function(_0x193b55){
this['_delayTime']=_0x193b55;
return this;

},'repeat':function(_0x5b33f9){
this['_repeat']=_0x5b33f9;
return this;

},'repeatDelay':function(_0x15b93b){
this['_repeatDelayTime']=_0x15b93b;
return this;

},'yoyo':function(_0x5a6ac8){
this['_yoyo']=_0x5a6ac8;
return this;

},'easing':function(_0xa908e2){
this['_easingFunction']=_0xa908e2;
return this;

},'interpolation':function(_0xed9b68){
this['_interpolationFunction']=_0xed9b68;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x500085){
this['_onStartCallback']=_0x500085;
return this;

},'onUpdate':function(_0x53872e){
this['_onUpdateCallback']=_0x53872e;
return this;

},'onComplete':function(_0x218f45){
this['_onCompleteCallback']=_0x218f45;
return this;

},'onStop':function(_0x1fad96){
this['_onStopCallback']=_0x1fad96;
return this;

},'onPause':function(_0x40877e){
this['_onPauseCallback']=_0x40877e;
return this;

},'onResume':function(_0xf3b37b){
this['_onResumeCallback']=_0xf3b37b;
return this;

},'update':function(_0xb79078){
var _0x2408be,_0x570ea9,_0x43608a;
if(_0xb79078<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x570ea9=(_0xb79078-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x570ea9=0x1<_0x570ea9?0x1:_0x570ea9;
_0x43608a=this['_easingFunction'](_0x570ea9);
for(_0x2408be in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x2408be]){
var _0x416120=this['_valuesStart'][_0x2408be]||0x0,_0x181106=this['_valuesEnd'][_0x2408be];
_0x181106 instanceof Array?this['_object'][_0x2408be]=this['_interpolationFunction'](_0x181106,_0x43608a):('string'===typeof _0x181106&&(_0x181106='+'===_0x181106['charAt'](0x0)||'-'===_0x181106['charAt'](0x0)?_0x416120+parseFloat(_0x181106):parseFloat(_0x181106)),'number'===typeof _0x181106&&(this['_object'][_0x2408be]=_0x416120+(_0x181106-_0x416120)*_0x43608a));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x43608a);
if(0x1===_0x570ea9)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x2408be in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x2408be]&&(this['_valuesStartRepeat'][_0x2408be]=_valuesStartRepeat[_0x2408be]+parseFloat(_valuesEnd[_0x2408be])),this['_yoyo']&&(_0x570ea9=this['_valuesStartRepeat'][_0x2408be],this['_valuesStartRepeat'][_0x2408be]=this['_valuesEnd'][_0x2408be],this['_valuesEnd'][_0x2408be]=_0x570ea9),this['_valuesStart'][_0x2408be]=this['_valuesStartRepeat'][_0x2408be];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0xb79078+this['_repeatDelayTime']:_0xb79078+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0xb79078=0x0;
for(_0x2408be=this['_chainedTweens']['length'];
_0xb79078<_0x2408be;
_0xb79078++)this['_chainedTweens'][_0xb79078]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x5a7c12=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x20e32a,_0x1d9682){
var _0x496ba8=_0x20e32a['length']-0x1,_0x246b12=_0x496ba8*_0x1d9682,_0x18bac2=Math['floor'](_0x246b12),_0x51592e=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x1d9682?_0x51592e(_0x20e32a[0x0],_0x20e32a[0x1],_0x246b12):0x1<_0x1d9682?_0x51592e(_0x20e32a[_0x496ba8],_0x20e32a[_0x496ba8-0x1],_0x496ba8-_0x246b12):_0x51592e(_0x20e32a[_0x18bac2],_0x20e32a[_0x18bac2+0x1>_0x496ba8?_0x496ba8:_0x18bac2+0x1],_0x246b12-_0x18bac2);

},'Bezier':function(_0x3e7321,_0x2c216a){
for(var _0x2798bf=0x0,_0x3b898e=_0x3e7321['length']-0x1,_0x460cdb=Math['pow'],_0xdd8750=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x2b6066=0x0;
_0x2b6066<=_0x3b898e;
_0x2b6066++)_0x2798bf+=_0x460cdb(0x1-_0x2c216a,_0x3b898e-_0x2b6066)*_0x460cdb(_0x2c216a,_0x2b6066)*_0x3e7321[_0x2b6066]*_0xdd8750(_0x3b898e,_0x2b6066);
return _0x2798bf;

},'CatmullRom':function(_0x4ed8f7,_0x4539d0){
var _0xcff684=_0x4ed8f7['length']-0x1,_0x4686ac=_0xcff684*_0x4539d0,_0x334dac=Math['floor'](_0x4686ac),_0xf69386=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x4ed8f7[0x0]===_0x4ed8f7[_0xcff684]?(0x0>_0x4539d0&&(_0x334dac=Math['floor'](_0x4686ac=_0xcff684*(0x1+_0x4539d0))),_0xf69386(_0x4ed8f7[(_0x334dac-0x1+_0xcff684)%_0xcff684],_0x4ed8f7[_0x334dac],_0x4ed8f7[(_0x334dac+0x1)%_0xcff684],_0x4ed8f7[(_0x334dac+0x2)%_0xcff684],_0x4686ac-_0x334dac)):0x0>_0x4539d0?_0x4ed8f7[0x0]-(_0xf69386(_0x4ed8f7[0x0],_0x4ed8f7[0x0],_0x4ed8f7[0x1],_0x4ed8f7[0x1],-_0x4686ac)-_0x4ed8f7[0x0]):0x1<_0x4539d0?_0x4ed8f7[_0xcff684]-(_0xf69386(_0x4ed8f7[_0xcff684],_0x4ed8f7[_0xcff684],_0x4ed8f7[_0xcff684-0x1],_0x4ed8f7[_0xcff684-0x1],_0x4686ac-_0xcff684)-_0x4ed8f7[_0xcff684]):_0xf69386(_0x4ed8f7[_0x334dac?_0x334dac-0x1:0x0],_0x4ed8f7[_0x334dac],_0x4ed8f7[_0xcff684<_0x334dac+0x1?_0xcff684:_0x334dac+0x1],_0x4ed8f7[_0xcff684<_0x334dac+0x2?_0xcff684:_0x334dac+0x2],_0x4686ac-_0x334dac);

},'Utils':{
'Linear':function(_0x56f217,_0x72adc3,_0x6dd3d3){
return(_0x72adc3-_0x56f217)*_0x6dd3d3+_0x56f217;

},'Bernstein':function(_0x4bb5ae,_0x4d516d){
var _0x59f214=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x59f214(_0x4bb5ae)/_0x59f214(_0x4d516d)/_0x59f214(_0x4bb5ae-_0x4d516d);

},'Factorial':function(_0x41c5ff){
var _0x287b66=0x1;
if(_0x5a7c12[_0x41c5ff])return _0x5a7c12[_0x41c5ff];
for(var _0x1e0635=_0x41c5ff;
0x1<_0x1e0635;
_0x1e0635--)_0x287b66*=_0x1e0635;
return _0x5a7c12[_0x41c5ff]=_0x287b66;

},'CatmullRom':function(_0x5b3a16,_0x20132b,_0x3b4db3,_0x3047dd,_0x1115ec){
_0x5b3a16=0.5*(_0x3b4db3-_0x5b3a16);
_0x3047dd=0.5*(_0x3047dd-_0x20132b);
var _0xc23c14=_0x1115ec*_0x1115ec;
return(0x2*_0x20132b-0x2*_0x3b4db3+_0x5b3a16+_0x3047dd)*_0x1115ec*_0xc23c14+(-0x3*_0x20132b+0x3*_0x3b4db3-0x2*_0x5b3a16-_0x3047dd)*_0xc23c14+_0x5b3a16*_0x1115ec+_0x20132b;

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

}var _0x428bf8=getQueryVariable('webview');
if(_0x428bf8)switch(_0x428bf8){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x428bf8=getQueryVariable('debug'))switch(_0x428bf8){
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
'init':function(_0x2ebcca,_0x4d33e5){
this['game']=_0x2ebcca;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x4d33e5);

},'loadLevel':function(_0x36e0c1){
for(var _0x4d20ab in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x2a71f8=ig['domHandler']['getElementById']('#'+_0x4d20ab);
ig['domHandler']['hide'](_0x2a71f8);

}this['currentLevel']=_0x36e0c1;
this['game']['loadLevel'](this['levels'][_0x36e0c1]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x3562b4){
this['currentLevel']=_0x3562b4;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x3562b4]);
return!0x0;

},'append':function(_0x372c82){
newLevels=[];
return'object'===typeof _0x372c82?(_0x372c82['constructor']===[]['constructor']?newLevels=_0x372c82:newLevels[0x0]=_0x372c82,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x306932){
var _0x51a4e4=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x306932&&(_0x51a4e4=i);
return 0x0<=_0x51a4e4?this['loadLevel'](_0x51a4e4):!0x1;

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

},'isSet':function(_0x1a5688){
return null!==this['get'](_0x1a5688);

},'initUnset':function(_0x55e0e1,_0x20f9f5){
null===this['get'](_0x55e0e1)&&this['set'](_0x55e0e1,_0x20f9f5);

},'get':function(_0x1db923){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x1db923));

}catch(_0x455f02){
return window['localStorage']['getItem'](_0x1db923);

}
},'getInt':function(_0x28455d){
return~~this['get'](_0x28455d);

},'getFloat':function(_0x4b9710){
return parseFloat(this['get'](_0x4b9710));

},'getBool':function(_0x49b232){
return!!this['get'](_0x49b232);

},'key':function(_0x575bbf){
return this['isCapable']()?window['localStorage']['key'](_0x575bbf):null;

},'set':function(_0x2cdac1,_0x27169c){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x2cdac1,JSON['stringify'](_0x27169c));

}catch(_0x4745a5){
console['log'](_0x4745a5);

}
},'setHighest':function(_0x33c364,_0x24af17){
_0x24af17>this['getFloat'](_0x33c364)&&this['set'](_0x33c364,_0x24af17);

},'remove':function(_0x23dfae){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x23dfae);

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

}catch(_0x1ff70e){

}
},'requestFullscreen':function(){
var _0x5c38f0=document['documentElement'];
_0x5c38f0['requestFullscreen']?_0x5c38f0['requestFullscreen']():_0x5c38f0['webkitRequestFullscreen']?_0x5c38f0['webkitRequestFullscreen']():_0x5c38f0['mozRequestFullScreen']?_0x5c38f0['mozRequestFullScreen']():_0x5c38f0['msRequestFullscreen']?_0x5c38f0['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x6e5cdc){
var _0x452c72=ig['Fullscreen']['divs'],_0x5c333b;
for(_0x5c333b in _0x452c72)_0x452c72=ig['domHandler']['getElementById']('#'+_0x5c333b),ig['domHandler']['hide'](_0x452c72);
return this['parent'](_0x6e5cdc);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x2494b8=ig['Fullscreen']['divs'],_0xa09563;
for(_0xa09563 in _0x2494b8){
var _0x18fd26=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x2a3a6c=ig['domHandler']['getElementById']('#'+_0xa09563),_0x4d617f=_0x2494b8[_0xa09563]['entity_pos_x'],_0x1190ab=_0x2494b8[_0xa09563]['entity_pos_y'],_0xf58efd=_0x2494b8[_0xa09563]['width'],_0x453d39=_0x2494b8[_0xa09563]['height'],_0x529dfa=ig['domHandler']['getElementById']('#canvas'),_0x414728=ig['domHandler']['getOffsets'](_0x529dfa);
ig['ua']['mobile']?(_0x529dfa=_0x414728['left'],_0x414728=_0x414728['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x4d617f=Math['floor'](_0x529dfa+_0x4d617f*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1190ab=Math['floor'](_0x414728+_0x1190ab*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0xf58efd=Math['floor'](_0xf58efd*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x453d39=Math['floor'](_0x453d39*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x4d617f=Math['floor'](_0x4d617f*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1190ab=Math['floor'](_0x1190ab*ig['sizeHandler']['sizeRatio']['y'])+'px',_0xf58efd=Math['floor'](_0xf58efd*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x453d39=Math['floor'](_0x453d39*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x529dfa=_0x414728['left'],_0x414728=_0x414728['top'],_0x4d617f=Math['floor'](_0x529dfa+_0x4d617f*_0x18fd26)+'px',_0x1190ab=Math['floor'](_0x414728+_0x1190ab*_0x18fd26)+'px',_0xf58efd=Math['floor'](_0xf58efd*_0x18fd26)+'px',_0x453d39=Math['floor'](_0x453d39*_0x18fd26)+'px');
ig['domHandler']['css'](_0x2a3a6c,{
'float':'left','position':'absolute','left':_0x4d617f,'top':_0x1190ab,'width':_0xf58efd,'height':_0x453d39,'z-index':0x3
});
_0x2494b8[_0xa09563]['font-size']&&ig['domHandler']['css'](_0x2a3a6c,{
'font-size':_0x2494b8[_0xa09563]['font-size']*_0x18fd26+'px'
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x2f2db9,_0x5b167f,_0xbd6141){
this['parent'](_0x2f2db9,_0x5b167f,_0xbd6141);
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
var _0x29395c=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x29395c?(ig['domHandler']['show'](_0x29395c),ig['domHandler']['attr'](_0x29395c,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x4dbeb6,_0x89653d){
_0x4dbeb6=this['pos']['x'];
_0x89653d=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0x4dbeb6&&this['prevPos']['y']===_0x89653d)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x4dbeb6,this['prevPos']['y']=_0x89653d);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x36d1e4=this['identifier'],_0x2b562=this['invisImagePath'],_0x5e899e=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x5e899e,'id',_0x36d1e4);
ig['domHandler']['attr'](_0x5e899e,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x51f9c1=ig['domHandler']['create']('a'),_0x4c1ddc=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x4c1ddc,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x4c1ddc,'src',_0x2b562);
_0x2b562=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x1cc4ac=ig['domHandler']['getElementById']('#canvas'),_0x1cc4ac=ig['domHandler']['getOffsets'](_0x1cc4ac),_0x2c956a=_0x1cc4ac['left'],_0xb85449=_0x1cc4ac['top'];
console['log'](_0x1cc4ac['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x1cc4ac=Math['floor'](_0x2c956a+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xb85449=Math['floor'](_0xb85449+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x2c956a=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2b562=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x1cc4ac=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xb85449=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2c956a=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2b562=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x1cc4ac=ig['domHandler']['getElementById']('#canvas'),_0x1cc4ac=ig['domHandler']['getOffsets'](_0x1cc4ac),_0x2c956a=_0x1cc4ac['left'],_0xb85449=_0x1cc4ac['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x1cc4ac=Math['floor'](_0x2c956a+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xb85449=Math['floor'](_0xb85449+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2c956a=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2b562=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x1cc4ac=Math['floor'](_0x2c956a+this['pos']['x']*_0x2b562)+'px',_0xb85449=Math['floor'](_0xb85449+this['pos']['y']*_0x2b562)+'px',_0x2c956a=Math['floor'](this['size']['x']*_0x2b562)+'px',_0x2b562=Math['floor'](this['size']['y']*_0x2b562)+'px');
ig['domHandler']['css'](_0x5e899e,{
'float':'left','position':'absolute','left':_0x1cc4ac,'top':_0xb85449,'width':_0x2c956a,'height':_0x2b562,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x5e899e,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x51f9c1,_0x4c1ddc);
ig['domHandler']['appendChild'](_0x5e899e,_0x51f9c1);
ig['domHandler']['appendToBody'](_0x5e899e);
ig['Fullscreen']['divs'][_0x36d1e4]={

};
ig['Fullscreen']['divs'][_0x36d1e4]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x36d1e4]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x36d1e4]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x36d1e4]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x33a1e8,_0x46b16b,_0x20fb26){
switch(_0x20fb26){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x33a1e8,_0x46b16b);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x33a1e8,_0x46b16b);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x33a1e8,_0x46b16b);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x33a1e8,_0x46b16b);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x33a1e8,_0x46b16b);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x33a1e8,_0x46b16b);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x33a1e8,_0x46b16b);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x33a1e8,_0x46b16b);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x33a1e8,_0x46b16b);
default:return this['toAnchorDefault'](_0x33a1e8,_0x46b16b);

}
},'toAnchorDefault':function(_0x5c7de9,_0x4c3272){
return{
'x':_0x5c7de9+(this['width']-this['originalWidth'])/0x2,'y':_0x4c3272+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x540e0c,_0x39ccb1){
return{
'x':_0x540e0c+this['halfWidth'],'y':_0x39ccb1+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0xd43fa6,_0x42ea12){
return{
'x':_0xd43fa6,'y':_0x42ea12+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x463449,_0x2fc2e6){
return{
'x':_0x463449+this['halfWidth'],'y':_0x2fc2e6
};

},'toAnchorRightMiddle':function(_0x153946,_0x5141de){
return{
'x':_0x153946+this['width'],'y':_0x5141de+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x79287c,_0x13dc4b){
return{
'x':_0x79287c+this['halfWidth'],'y':_0x13dc4b+this['height']
};

},'toAnchorTopLeft':function(_0x22b27c,_0x10ae64){
return{
'x':_0x22b27c,'y':_0x10ae64
};

},'toAnchorBottomLeft':function(_0x491359,_0x3d3d62){
return{
'x':_0x491359,'y':_0x3d3d62+this['height']
};

},'toAnchorTopRight':function(_0x22a99b,_0xbddb27){
return{
'x':_0x22a99b+this['width'],'y':_0xbddb27
};

},'toAnchorBottomRight':function(_0x4fe1da,_0xf2e489){
return{
'x':_0x4fe1da+this['width'],'y':_0xf2e489+this['height']
};

},'drawScaledImage':function(_0x4d33b1,_0x5c9e07,_0x5b7ceb,_0x3e413e,_0x4f9e11,_0x2eb71b,_0x2fd2ad){
_0x2eb71b||(_0x2eb71b=0x0);
_0x2fd2ad||(_0x2fd2ad=0x0);
var _0x77d52=ig['system']['context'];
_0x77d52['save']();
_0x77d52['translate'](_0x5c9e07,_0x5b7ceb);
(0x1!=_0x3e413e||0x1!=_0x4f9e11)&&_0x77d52['scale'](_0x3e413e,_0x4f9e11);
_0x4d33b1['draw'](-_0x4d33b1['width']*_0x2eb71b,-_0x4d33b1['height']*_0x2fd2ad);
_0x77d52['restore']();

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0x232d5b=window['innerWidth'],_0x3e34fe=window['innerHeight'],_0x58d677=_0x232d5b/_0x3e34fe,_0x2d6ac3=this['originalResolution']['x']/this['originalResolution']['y'],_0x5d16e2=0x0,_0x554556=0x0;
this['windowSize']=new Vector2(_0x232d5b,_0x3e34fe);
_0x58d677<_0x2d6ac3?(_0x5d16e2=this['originalResolution']['x'],_0x554556=_0x5d16e2/_0x58d677,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x554556/this['originalResolution']['y']):(_0x554556=this['originalResolution']['y'],_0x5d16e2=_0x554556*_0x58d677,ig['responsive']['scaleX']=_0x5d16e2/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1);
this['scaleRatioMultiplier']=new Vector2(_0x232d5b/_0x5d16e2,_0x3e34fe/_0x554556);
this['desktop']['actualResolution']=new Vector2(_0x5d16e2,_0x554556);
this['mobile']['actualResolution']=new Vector2(_0x5d16e2,_0x554556);
this['desktop']['actualSize']=new Vector2(_0x232d5b,_0x3e34fe);
this['mobile']['actualSize']=new Vector2(_0x232d5b,_0x3e34fe);
ig['responsive']['width']=_0x5d16e2;
ig['responsive']['height']=_0x554556;
ig['responsive']['halfWidth']=_0x5d16e2/0x2;
ig['responsive']['halfHeight']=_0x554556/0x2;
ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x1ffb43=0x0;
_0x1ffb43<this['coreDivsToResize']['length'];
_0x1ffb43++){
var _0x255655=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x1ffb43]),_0x3a6fd3=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x2e98c7=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x3a6fd3&&(_0x3a6fd3=0x0);
0x0>_0x2e98c7&&(_0x2e98c7=0x0);
ig['domHandler']['resizeOffset'](_0x255655,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x3a6fd3,_0x2e98c7);

}for(var _0x4b057f in this['adsToResize'])_0x1ffb43=ig['domHandler']['getElementById']('#'+_0x4b057f),_0x255655=ig['domHandler']['getElementById']('#'+_0x4b057f+'-Box'),_0x3a6fd3=(window['innerWidth']-this['adsToResize'][_0x4b057f]['box-width'])/0x2+'px',_0x2e98c7=(window['innerHeight']-this['adsToResize'][_0x4b057f]['box-height'])/0x2+'px',_0x1ffb43&&ig['domHandler']['css'](_0x1ffb43,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x255655&&ig['domHandler']['css'](_0x255655,{
'left':_0x3a6fd3,'top':_0x2e98c7
});
_0x1ffb43=ig['domHandler']['getElementById']('#canvas');
_0x255655=ig['domHandler']['getOffsets'](_0x1ffb43);
_0x1ffb43=_0x255655['left'];
_0x255655=_0x255655['top'];
_0x3a6fd3=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x4b057f in this['dynamicClickableEntityDivs'])_0x2e98c7=ig['domHandler']['getElementById']('#'+_0x4b057f),ig['domHandler']['css'](_0x2e98c7,{
'float':'left','position':'absolute','left':Math['floor'](_0x1ffb43+this['dynamicClickableEntityDivs'][_0x4b057f]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x255655+this['dynamicClickableEntityDivs'][_0x4b057f]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x4b057f]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x4b057f]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x4b057f]['font-size']&&ig['domHandler']['css'](_0x2e98c7,{
'font-size':this['dynamicClickableEntityDivs'][_0x4b057f]['font-size']*_0x3a6fd3+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();
ig['game']&&(ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x5dde20=window['innerWidth'],_0x13832f=window['innerHeight'],_0x24558f=_0x5dde20/_0x13832f,_0x2c6dda=ig['responsive']['originalWidth'],_0xf658d4=ig['responsive']['originalHeight'],_0x390dff=_0x2c6dda/_0xf658d4,_0x1d48d9=Math['max'](_0x2c6dda,_0xf658d4);
ig['ua']['mobile']&&(_0x1d48d9=0x280);
minSize=Math['min'](_0x2c6dda,_0xf658d4);
_0x24558f>_0x390dff?(_0x13832f>_0xf658d4&&(_0x13832f=_0xf658d4),_0x5dde20=Math['floor'](window['innerWidth']/window['innerHeight']*_0x13832f),_0x5dde20>_0x1d48d9&&(_0x5dde20=_0x1d48d9),_0x13832f=Math['floor'](window['innerHeight']/window['innerWidth']*_0x5dde20)):(_0x5dde20>_0x2c6dda&&(_0x5dde20=_0x2c6dda),_0x13832f=Math['floor'](window['innerHeight']/window['innerWidth']*_0x5dde20),_0x13832f>_0x1d48d9&&(_0x13832f=_0x1d48d9),_0x5dde20=Math['floor'](window['innerWidth']/window['innerHeight']*_0x13832f));
_0x2c6dda=_0x24558f=0x1;
window['innerWidth']>_0x1d48d9&&(_0x24558f=window['innerWidth']/_0x1d48d9);
window['innerHeight']>_0x1d48d9&&(_0x2c6dda=window['innerHeight']/_0x1d48d9);
wgl['system']['engine']['setSize'](_0x5dde20,_0x13832f);
wgl['system']['engine']['resize']();
wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x24558f,_0x2c6dda));
ig['gameScene']['zoomFactor']=0x1;
ig['ua']['mobile']&&minSize<_0x1d48d9&&(ig['gameScene']['zoomFactor']=_0x1d48d9/minSize);
ig['wglW']=_0x5dde20;
ig['wglH']=_0x13832f;
ig['wglInnerW']=window['innerWidth'];
ig['wglInnerH']=window['innerHeight'];
console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
});
ig['Entity']['inject']({
'init':function(_0x4d6408,_0x339f5d,_0x48aafe){
this['parent'](_0x4d6408,_0x339f5d,_0x48aafe);
_0x48aafe['anchorType']||(this['anchorType']='none');
this['anchoredPositionX']=_0x4d6408;
this['anchoredPositionY']=_0x339f5d;

},'setAnchoredPosition':function(_0x160448,_0x54672d,_0x4276e4){
_0x4276e4||(_0x4276e4='default');
this['anchorType']=_0x4276e4;
this['anchoredPositionX']=_0x160448;
this['anchoredPositionY']=_0x54672d;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x54a3df=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x54a3df['x'];
this['pos']['y']=_0x54a3df['y'];

}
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
'autoUpdateScale':!0x1,'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x4adc0b,_0x444e40,_0x5e5b31){
this['parent'](_0x4adc0b,_0x444e40,_0x5e5b31);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x4adc0b=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x444e40=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x4adc0b['chain'](_0x444e40);
_0x4adc0b['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x572fe0){
for(k in dynamicClickableEntityDivs)if(k==_0x572fe0)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x22a01e,_0x3fcda8,_0x35b20c){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x22a01e)?(ig['game']['showOverlay']([_0x22a01e]),$('#'+_0x22a01e)['find']('[href]')['attr']('href',_0x3fcda8)):this['createClickableOutboundLayer'](_0x22a01e,_0x3fcda8,'media/graphics/misc/invisible.png',_0x35b20c));

},'createClickableOutboundLayer':function(_0x5914f3,_0x330616,_0x1d0dc4,_0x391d42){
var _0x308148=ig['$new']('div');
_0x308148['id']=_0x5914f3;
document['body']['appendChild'](_0x308148);
_0x308148=$('#'+_0x308148['id']);
_0x308148['css']('float','left');
_0x308148['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x3d6fad=window['innerHeight']/mobileHeight,_0x5deb94=window['innerWidth']/mobileWidth;
_0x308148['css']('left',this['pos']['x']*_0x5deb94);
_0x308148['css']('top',this['pos']['y']*_0x3d6fad);
_0x308148['css']('width',this['size']['x']*_0x5deb94);
_0x308148['css']('height',this['size']['y']*_0x3d6fad);

}else _0x3d6fad=w/0x2-destW/0x2,_0x5deb94=h/0x2-destH/0x2,console['log'](_0x3d6fad,_0x5deb94),_0x308148['css']('left',_0x3d6fad+this['pos']['x']*multiplier),_0x308148['css']('top',_0x5deb94+this['pos']['y']*multiplier),_0x308148['css']('width',this['size']['x']*multiplier),_0x308148['css']('height',this['size']['y']*multiplier);
_0x391d42?_0x308148['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x330616+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1d0dc4+'\x27></a>'):_0x308148['html']('<a\x20href=\x27'+_0x330616+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1d0dc4+'\x27></a>');
dynamicClickableEntityDivs[_0x5914f3]={

};
dynamicClickableEntityDivs[_0x5914f3]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x5914f3]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x5914f3]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x5914f3]['entity_pos_y']=this['pos']['y'];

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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x37ca68,_0x238536,_0xc63ed2){
this['parent'](_0x37ca68,_0x238536,_0xc63ed2);
!ig['global']['wm']&&!isNaN(_0xc63ed2['zIndex'])&&(this['zIndex']=_0xc63ed2['zIndex']);
_0x37ca68=Math['floor'](0x100*Math['random']());
_0x238536=Math['floor'](0x100*Math['random']());
_0xc63ed2=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x37ca68+','+_0xc63ed2+','+_0x238536+',1)';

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
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x2ef62d){
this['pos']=new Vector2(_0x2ef62d['pos']['x'],_0x2ef62d['pos']['y']);
this['size']=new Vector2(_0x2ef62d['size']['x'],_0x2ef62d['size']['y']);
var _0x172332='more-games',_0x4f9798='www.google.com',_0x3643fc=!0x1;
_0x2ef62d['div_layer_name']&&(_0x172332=_0x2ef62d['div_layer_name']);
_0x2ef62d['link']&&(_0x4f9798=_0x2ef62d['link']);
_0x2ef62d['newWindow']&&(_0x3643fc=_0x2ef62d['newWindow']);
this['createClickableLayer'](_0x172332,_0x4f9798,_0x3643fc);

},'createClickableLayer':function(_0x174e25,_0x197f98,_0x1f2f88){
this['identifier']=_0x174e25;
var _0x1bf5a0=ig['domHandler']['getElementById']('#'+_0x174e25);
_0x1bf5a0?(ig['domHandler']['show'](_0x1bf5a0),ig['domHandler']['attr'](_0x1bf5a0,'href',_0x197f98)):this['createClickableOutboundLayer'](_0x174e25,_0x197f98,this['invisImagePath'],_0x1f2f88);

},'update':function(_0x54b704,_0x11e6b9){
this['pos']['x']===_0x54b704&&this['pos']['y']===_0x11e6b9||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'createClickableOutboundLayer':function(_0x5184af,_0x1d6c15,_0x527e25,_0x38efed){
var _0x3bc0d1=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x3bc0d1,'id',_0x5184af);
var _0x2cc9c3=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x3bc0d1,'mousedown',function(_0x7ec56c){
_0x7ec56c['preventDefault']();

});
_0x38efed?(ig['domHandler']['attr'](_0x2cc9c3,'href',_0x1d6c15),ig['domHandler']['attr'](_0x2cc9c3,'target','_blank')):ig['domHandler']['attr'](_0x2cc9c3,'href',_0x1d6c15);
_0x1d6c15=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x1d6c15,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x1d6c15,'src',_0x527e25);
_0x527e25=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x38efed=ig['domHandler']['getElementById']('#canvas');
_0x38efed=ig['domHandler']['getOffsets'](_0x38efed);
var _0x4b6571=_0x38efed['left'],_0x4772dc=_0x38efed['top'];
console['log'](_0x38efed['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x38efed=Math['floor'](_0x4b6571+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4772dc=Math['floor'](_0x4772dc+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x4b6571=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x527e25=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x38efed=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4772dc=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4b6571=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x527e25=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x38efed=ig['domHandler']['getElementById']('#canvas'),_0x38efed=ig['domHandler']['getOffsets'](_0x38efed),_0x4b6571=_0x38efed['left'],_0x4772dc=_0x38efed['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x38efed=Math['floor'](_0x4b6571+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4772dc=Math['floor'](_0x4772dc+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4b6571=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x527e25=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x38efed=Math['floor'](_0x4b6571+this['pos']['x']*_0x527e25)+'px',_0x4772dc=Math['floor'](_0x4772dc+this['pos']['y']*_0x527e25)+'px',_0x4b6571=Math['floor'](this['size']['x']*_0x527e25)+'px',_0x527e25=Math['floor'](this['size']['y']*_0x527e25)+'px');
ig['domHandler']['css'](_0x3bc0d1,{
'float':'left','position':'absolute','left':_0x38efed,'top':_0x4772dc,'width':_0x4b6571,'height':_0x527e25,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x3bc0d1,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x2cc9c3,_0x1d6c15);
ig['domHandler']['appendChild'](_0x3bc0d1,_0x2cc9c3);
ig['domHandler']['appendToBody'](_0x3bc0d1);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5184af]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5184af]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5184af]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5184af]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5184af]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x24befb,_0x269743,_0x4e935e){
this['parent'](_0x24befb,_0x269743,_0x4e935e);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x4e935e&&_0x4e935e['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x4e935e['div_layer_name']?_0x4e935e['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x46e5e0=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x46e5e0);

},'hide':function(){
var _0x37a59c=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x37a59c);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x23a613,_0x5d19a6,_0x5794f7){
this['parent'](_0x23a613,_0x5d19a6,_0x5794f7);
if(_0x5794f7)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x23a613=_0x5794f7['div_layer_name'],console['log']('settings.centralize:',_0x5794f7['centralize']),_0x5794f7['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x23a613='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x23a613,'centralize':centralize
});

}catch(_0x55c764){
console['log'](_0x55c764);

}this['kill']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/btn_more_games.png',0x40,0x42),'size':{
'x':0x40,'y':0x42
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0xb994fe,_0x3fad43,_0x4d2c6e){
this['parent'](_0xb994fe,_0x3fad43,_0x4d2c6e);
ig['global']['wm']||(this['div_layer_name']=_0x4d2c6e['div_layer_name']?_0x4d2c6e['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'show':function(){
var _0x76730b=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x76730b&&ig['domHandler']['show'](_0x76730b);

},'hide':function(){
var _0x4c3d44=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x4c3d44&&ig['domHandler']['hide'](_0x4c3d44);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.opening-kitty')['requires']('impact.entity')['defines'](function(){
EntityOpeningKitty=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x192ca4,_0xb8355,_0x36a230){
this['parent'](_0x192ca4,_0xb8355,_0x36a230);

},'ready':function(){
!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&(this['initTimer']=new ig['Timer'](0.1));

},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3d1b5e){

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

}catch(_0x384698){
console['log'](_0x384698);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'drawKittyOpening':function(){
var _0x11aa59=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x11aa59['addColorStop'](0x0,'#ffed94');
_0x11aa59['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x11aa59;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'init':function(_0x2c1be6,_0x4ce600,_0x1e5f84){
this['parent'](_0x2c1be6,_0x4ce600,_0x1e5f84);
this['offset']['x']=0x1e;
this['offset']['y']=0x64;

},'check':function(_0x5440ed){
this['objectArray']['push'](_0x5440ed);

},'clickObject':function(_0x28259f){
this['isFirstPressed']&&'function'==typeof _0x28259f['clicked']&&(_0x28259f['clicked'](),this['addToClickedObjectList'](_0x28259f));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x28259f['clicking']&&_0x28259f['clicking']();
this['isReleased']&&'function'==typeof _0x28259f['released']&&(_0x28259f['released'](),this['removeFromClickedObjectList'](_0x28259f));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x6f9fdd=null,_0xddd8ea=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0xddd8ea&&(_0xddd8ea=this['objectArray'][a]['zIndex'],_0x6f9fdd=this['objectArray'][a]);
if(null!=_0x6f9fdd)null!=this['hoveringItem']?this['hoveringItem']!=_0x6f9fdd&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x6f9fdd['over']&&_0x6f9fdd['over']()):'function'==typeof _0x6f9fdd['over']&&_0x6f9fdd['over'](),this['hoveringItem']=_0x6f9fdd,this['clickObject'](_0x6f9fdd),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x6f9fdd=0x0;
_0x6f9fdd<this['clickedObjectList']['length'];
_0x6f9fdd++)_0xddd8ea=this['clickedObjectList'][_0x6f9fdd],'function'==typeof _0xddd8ea['releasedOutside']&&_0xddd8ea['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x5e15c2){
this['clickedObjectList']['push'](_0x5e15c2);

},'removeFromClickedObjectList':function(_0x47cf62){
for(var _0x448321=[],_0x5bf030=0x0;
_0x5bf030<this['clickedObjectList']['length'];
_0x5bf030++){
var _0xecd314=this['clickedObjectList'][_0x5bf030];
_0xecd314!=_0x47cf62&&_0x448321['push'](_0xecd314);

}this['clickedObjectList']=_0x448321;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x4423d1,_0x393510,_0x37742b){
this['parent'](_0x4423d1,_0x393510,_0x37742b);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x395376,_0x5c9f9f,_0x392cad){
this['parent'](_0x395376,_0x5c9f9f,_0x392cad);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x1970e0){
for(k in dynamicClickableEntityDivs)if(k==_0x1970e0)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x380467,_0x5f125f,_0x5ee189){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x380467)?(ig['game']['showOverlay']([_0x380467]),$('#'+_0x380467)['find']('[href]')['attr']('href',_0x5f125f)):this['createClickableOutboundLayer'](_0x380467,_0x5f125f,'media/graphics/misc/invisible.png',_0x5ee189));

},'createClickableOutboundLayer':function(_0x382fda,_0x1e7b71,_0x410177,_0x6de55a){
var _0x472515=ig['$new']('div');
_0x472515['id']=_0x382fda;
document['body']['appendChild'](_0x472515);
$('#'+_0x472515['id'])['css']('float','left');
$('#'+_0x472515['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x472515['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x472515['id'])['css']('position','absolute');
var _0x5ea0b6=w/0x2-destW/0x2,_0x11e223=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x472515['id'])['css']('left',this['pos']['x']),$('#'+_0x472515['id'])['css']('top',this['pos']['y'])):($('#'+_0x472515['id'])['css']('left',_0x5ea0b6+this['pos']['x']*multiplier),$('#'+_0x472515['id'])['css']('top',_0x11e223+this['pos']['y']*multiplier));
_0x6de55a?$('#'+_0x472515['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x1e7b71+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x410177+'\x27></a>'):$('#'+_0x472515['id'])['html']('<a\x20href=\x27'+_0x1e7b71+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x410177+'\x27></a>');
dynamicClickableEntityDivs[_0x382fda]={

};
dynamicClickableEntityDivs[_0x382fda]['width']=$('#'+_0x472515['id'])['width']();
dynamicClickableEntityDivs[_0x382fda]['height']=$('#'+_0x472515['id'])['height']();
dynamicClickableEntityDivs[_0x382fda]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x382fda]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x27c699=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x27c699['length'];
i++)_0x27c699[i]!=this&&(_0x27c699[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x52026d=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x52026d['length'];
i++)_0x52026d[i]!=this&&(_0x52026d[i]['isSelected']=!0x1);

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
ig['module']('game.entities.buttons.button-hover-clicked')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityButtonHoverClicked=EntityButton['extend']({
'btnId':'','manager':null,'imageName':'','image':null,'context':null,'align':'CENTER','visible':!0x1,'scale':0x0,'autoShow':!0x0,'centerDst':{
'x':0x0,'y':0x0
},'isPopUp':!0x1,'oldZIndex':-0x1,'pressed':!0x1,'disabled':!0x1,'isLocked':!0x1,'init':function(_0x55d9f2,_0x22400b,_0x47bcb4){
this['parent'](_0x55d9f2,_0x22400b,_0x47bcb4);
this['btnId']=_0x47bcb4['btnId'];
this['manager']=_0x47bcb4['manager'];
this['imageName']=_0x47bcb4['imageName'];
this['image']=new ig['Image']('media/graphics/game/'+this['imageName']+'.png');
this['size']['x']=this['image']['width'];
this['size']['y']=this['image']['height'];
this['setAlign']();
this['context']=ig['system']['context'];
this['oldZIndex']=this['zIndex']=this['manager']['zIndex']+0x1;
this['autoShow']?this['show']():this['zIndex']=-0x1;
'function'==typeof this['manager']['getCenter']&&(this['centerDst']['x']=this['pos']['x']+this['size']['x']/0x2-this['manager']['getCenter']()['x'],this['centerDst']['y']=this['pos']['y']+this['size']['y']/0x2-this['manager']['getCenter']()['y'],this['isPopUp']=!0x0);

},'setAlign':function(){
switch(this['align']){
case'CENTER':this['pos']['x']-=this['image']['width']/0x2;
this['pos']['y']-=this['image']['height']/0x2;
break;
case'TOP_RIGHT':this['pos']['x']-=this['image']['width'];
break;
case'TOP_MIDDLE':this['pos']['x']-=this['image']['width']/0x2;
break;
case'CENTER_RIGHT':this['pos']['x']-=this['image']['width'];
this['pos']['y']-=this['image']['height']/0x2;
break;
case'CENTER_LEFT':this['pos']['y']-=this['image']['height']/0x2;

}
},'checkRelease':function(){
ig['input']['released']('click')&&this['released']();

},'clicked':function(){
!this['disabled']&&!this['pressed']&&(!this['isLocked']&&this['visible'])&&(this['pressed']=!0x0,this['scale']=0.95);

},'clicking':function(){

},'released':function(){
if(this['pressed']){
if(this['pressed'])this['onReleased']();
this['pressed']=!0x1;
this['visible']&&'function'===typeof this['manager']['onButtonReleased']&&(this['scale']=0x1,this['manager']['onButtonReleased'](this['btnId']),ig['soundHandler']['sfxPlayer']['play']('button'));

}
},'onReleased':function(){

},'over':function(){
this['isLocked']||(this['scale']=1.05);

},'leave':function(){
this['isLocked']||(this['scale']=0x1);

},'draw':function(){
if(this['visible']){
this['parent']();
this['context']['save']();
this['context']['scale'](this['scale'],this['scale']);
if(this['isPopUp']){
var _0x48e64e=(this['pos']['x']+0.5*this['image']['width']*(0x1-this['scale']))/this['scale'],_0x276681=(this['pos']['y']+0.5*this['image']['height']*(0x1-this['scale']))/this['scale'],_0x48e64e=_0x48e64e-this['centerDst']['x']*(0x1-this['manager']['scale'])/this['scale'],_0x276681=_0x276681-this['centerDst']['y']*(0x1-this['manager']['scale'])/this['scale'];
this['context']['drawImage'](this['image']['data'],0x0,0x0,this['image']['width'],this['image']['height'],_0x48e64e,_0x276681,this['image']['width'],this['image']['height']);

}else this['context']['drawImage'](this['image']['data'],0x0,0x0,this['image']['width'],this['image']['height'],(this['pos']['x']+0.5*this['image']['width']*(0x1-this['scale']))/this['scale'],(this['pos']['y']+0.5*this['image']['height']*(0x1-this['scale']))/this['scale'],this['image']['width'],this['image']['height']);
this['context']['restore']();
this['checkRelease']();

}
},'setImage':function(_0x23a565){
this['image']=new ig['Image']('media/graphics/pixel/'+_0x23a565+'.png');

},'hide':function(){
this['disabled']=!0x0;
this['tween']({
'scale':0x0
},0.1,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
this['visible']=!0x1;
this['zIndex']=-0x1;
ig['game']['sortEntitiesDeferred']();

}['bind'](this)
})['start']();

},'show':function(){
this['zIndex']=this['oldZIndex'];
this['visible']=!0x0;
ig['game']['sortEntitiesDeferred']();
this['tween']({
'scale':0x1
},0.2,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
this['disabled']=!0x1;

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-toggle')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonToggle=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'image':null,'mute':!0x1,'logo':null,'name':'soundtest','manager':null,'imageName':'','imageName2':'','logoName':'','context':null,'visible':!0x1,'scale':0.5,'autoShow':!0x0,'isMusic':!0x1,'isSfx':!0x1,'disabled':!0x1,'label':!0x1,'fontColor':'#ffffff','fontSize':0x40,'label_on':!0x1,'label_off':!0x1,'isOn':!0x1,'init':function(_0xc2d26c,_0x23b6f2,_0x2c246a){
this['parent'](_0xc2d26c,_0x23b6f2,_0x2c246a);
ig['global']['wm']||(this['manager']=_0x2c246a['manager'],this['imageName']=_0x2c246a['imageName'],this['imageName2']=_0x2c246a['imageName2'],!0x0==ig['game']['sessionData']['music']&&(this['image']=new ig['Image']('media/graphics/game/'+this['imageName']+'.png')),!0x1==ig['game']['sessionData']['music']&&(this['image']=new ig['Image']('media/graphics/game/'+this['imageName2']+'.png')),this['context']=ig['system']['context'],this['zIndex']=this['manager']['zIndex']+0x1,this['autoShow']&&this['show']());

},'update':function(){
this['parent']();
!this['isSfx']&&this['isMusic']&&(!0x0==ig['game']['sessionData']['music']&&(this['image']=new ig['Image']('media/graphics/game/'+this['imageName']+'.png'),this['isOn']=!0x0),!0x1==ig['game']['sessionData']['music']&&(this['image']=new ig['Image']('media/graphics/game/'+this['imageName2']+'.png'),this['isOn']=!0x1),this['updateLabel']());
this['isSfx']&&!this['isMusic']&&(!0x0==ig['game']['sessionData']['sound']&&(this['image']=new ig['Image']('media/graphics/game/'+this['imageName']+'.png'),this['isOn']=!0x0),!0x1==ig['game']['sessionData']['sound']&&(this['image']=new ig['Image']('media/graphics/game/'+this['imageName2']+'.png'),this['isOn']=!0x1),this['updateLabel']());

},'updateLabel':function(){
this['label']=this['isOn']?this['label_on']:this['label_off'];

},'draw':function(){
this['visible']&&(this['parent'](),this['context']['save'](),this['context']['scale'](this['scale'],this['scale']),this['context']['drawImage'](this['image']['data'],0x0,0x0,this['image']['width'],this['image']['height'],(this['pos']['x']+0.5*this['image']['width']*(0x1-this['scale']))/this['scale'],(this['pos']['y']+0.5*this['image']['height']*(0x1-this['scale']))/this['scale'],this['image']['width'],this['image']['height']),this['context']['font']=this['fontSize']+'px\x20metropolis',this['context']['fillStyle']=this['fontColor'],this['context']['textAlign']='center',this['context']['textBaseline']='middle',this['context']['fillText'](this['label'],(this['pos']['x']+0.5*this['image']['width']*(0x1-this['scale']))/this['scale']+0xa7,(this['pos']['y']+0.5*this['image']['height']*(0x1-this['scale']))/this['scale']+0x37),this['context']['restore']());

},'drawLogo':function(){
this['parent']();
this['context']['save']();
this['context']['scale'](this['scale'],this['scale']);
this['context']['drawImage'](this['logo']['data'],0x0,0x0,this['logo']['width'],this['logo']['height'],(this['pos']['x']+0.5*this['logo']['width']*(0x1-this['scale']))/this['scale']-0x96,(this['pos']['y']+0.5*this['logo']['height']*(0x1-this['scale']))/this['scale']-0xf,this['logo']['width'],this['logo']['height']);
this['context']['restore']();

},'clicked':function(){
this['disabled']||(this['isMusic']&&(this['isSfx']=!0x1,ig['game']['sessionData']['music']?(ig['soundHandler']['muteBGM'](!0x0),ig['game']['sessionData']['music']=!0x1):(ig['soundHandler']['unmuteBGM'](!0x0),ig['game']['sessionData']['music']=!0x0)),this['isSfx']&&(this['isMusic']=!0x1,ig['game']['sessionData']['sound']?(ig['soundHandler']['muteSFX'](!0x0),ig['game']['sessionData']['sound']=!0x1):(ig['soundHandler']['unmuteSFX'](!0x0),ig['game']['sessionData']['sound']=!0x0)),ig['game']['saveAll']());

},'clicking':function(){

},'released':function(){

},'hide':function(){
this['hide'](null);

},'hide':function(_0xb1eec9){
this['callback']=_0xb1eec9;
this['tween']({
'scale':0x0
},0.1,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
this['visible']=!0x1;
this['disabled']=!0x0;
this['callback']&&this['callback']();

}['bind'](this)
})['start']();

},'show':function(){
this['visible']=!0x0;
ig['game']['sortEntitiesDeferred']();
this['tween']({
'scale':0x1
},0.15,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
this['disabled']=!0x1;

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.popup-settings')['requires']('impact.entity','game.entities.buttons.button-toggle')['defines'](function(){
EntityPopupSettings=ig['Entity']['extend']({
'zIndex':0x3e8,'size':{
'x':0x352,'y':0x3e8
},'anchorPivot':{
'x':0.5,'y':0.5
},'animSheet':new ig['AnimationSheet']('media/graphics/game/popup.png',0x352,0x3e8),'settingsBG':new ig['Image']('media/graphics/game/settings-bg.png'),'settingsBGOffset':{
'x':0x32,'y':0xb9
},'btn_on_AnimSheet':new ig['AnimationSheet']('media/graphics/game/on.png',0x16e,0x78),'btn_off_AnimSheet':new ig['AnimationSheet']('media/graphics/game/off.png',0x16e,0x78),'init':function(_0x29618b,_0x3ffb45,_0x24968e){
this['parent'](_0x29618b,_0x3ffb45,_0x24968e);
this['setAnchoredPosition'](_0x29618b,_0x3ffb45,_0x24968e['anchorTo']||'center');
this['addAnim']('default',0x1,[0x0],!0x0);
this['btn_resume']=ig['game']['spawnEntity'](EntityButtonHoverClicked,0x0,0x0,{
'manager':this,'imageName':'resume','btnId':'resume','align':'CENTER','onReleased':this['onResumeButtonClick']['bind'](this),'zIndex':this['zIndex']+0x1
});
this['btn_resume']['size']['x']=0x14e;
this['btn_resume']['size']['y']=0x6d;
this['btn_music']=ig['game']['spawnEntity'](EntityButtonToggle,ig['system']['width']/0x2,ig['system']['height']/0x2,{
'manager':this,'imageName':'on','imageName2':'off','label_on':_STRINGS['Game']['On'],'label_off':_STRINGS['Game']['Off'],'autoShow':!0x0,'isMusic':!0x0,'zIndex':this['zIndex']+0x1,'isOn':ig['game']['sessionData']['music']
});
this['btn_music']['size']['x']=0x14e;
this['btn_music']['size']['y']=0x6d;
this['btn_sound']=ig['game']['spawnEntity'](EntityButtonToggle,ig['system']['width']/0x2,ig['system']['height']/0x2,{
'manager':this,'imageName':'on','imageName2':'off','label_on':_STRINGS['Game']['On'],'label_off':_STRINGS['Game']['Off'],'autoShow':!0x0,'isSfx':!0x0,'zIndex':this['zIndex']+0x1,'isOn':ig['game']['sessionData']['music']
});
this['btn_sound']['size']['x']=0x14e;
this['btn_sound']['size']['y']=0x6d;

},'update':function(){
this['parent']();
this['btn_resume']['setAnchoredPosition'](-0xa7,321.5,'center-middle');
this['btn_music']['setAnchoredPosition'](0x0,-0x10e,'center-middle');
this['btn_sound']['setAnchoredPosition'](0x0,-0x50,'center-middle');

},'draw':function(){
var _0x363d56=ig['system']['context'];
_0x363d56['save']();
_0x363d56['fillStyle']='rgba(0,0,0,'+0.5*this['currentAnim']['alpha']+')';
_0x363d56['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
this['parent']();
_0x363d56['globalAlpha']=this['currentAnim']['alpha'];
this['settingsBG']['draw'](this['pos']['x']+this['settingsBGOffset']['x'],this['pos']['y']+this['settingsBGOffset']['y']);
_0x363d56['fillStyle']='#5367ee';
_0x363d56['font']='100px\x20metropolis';
_0x363d56['textAlign']='center';
_0x363d56['textBaseline']='middle';
_0x363d56['fillText'](_STRINGS['Game']['Settings'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0x60);
_0x363d56['fillStyle']='#003499';
_0x363d56['font']='65px\x20metropolis';
_0x363d56['textAlign']='left';
_0x363d56['fillText'](_STRINGS['Game']['BGM'],this['pos']['x']+0x8a,this['pos']['y']+0x121);
_0x363d56['fillStyle']='#003499';
_0x363d56['font']='65px\x20metropolis';
_0x363d56['textAlign']='left';
_0x363d56['fillText'](_STRINGS['Game']['SFX'],this['pos']['x']+0x8a,this['pos']['y']+0x1df);
_0x363d56['restore']();

},'ToggleMusic':function(){
ig['game']['sessionData']['music']?(ig['game']['sessionData']['music']=!0x1,ig['soundHandler']['muteBGM']()):(ig['game']['sessionData']['music']=!0x0,ig['soundHandler']['unmuteBGM']());
ig['soundHandler']['sfxPlayer']['play']('button');
this['btn_music']['isOn']=ig['game']['sessionData']['music'];
ig['game']['saveAll']();

},'onResumeButtonClick':function(){
this['controller']['resume']();
ig['soundHandler']['sfxPlayer']['play']('button');

},'kill':function(){
this['parent']();
this['btn_resume']['kill']();
this['btn_music']['kill']();
this['btn_sound']['kill']();

},'moveIn':function(){
this['anchoredPositionY']+=0x1f4;
this['currentAnim']['alpha']=0x0;
this['tween']({
'anchoredPositionY':this['anchoredPositionY']-0x1f4,'currentAnim':{
'alpha':0x1
}
},0.35,{
'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'moveOut':function(_0x44262d){
this['tween']({
'anchoredPositionY':this['anchoredPositionY']+0x1f4,'currentAnim':{
'alpha':0x0
}
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':_0x44262d
})['start']();
this['btn_resume']['kill']();
this['btn_music']['kill']();
this['btn_sound']['kill']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.popup-win')['requires']('impact.entity')['defines'](function(){
EntityPopupWin=ig['Entity']['extend']({
'zIndex':0x3e8,'size':{
'x':0x352,'y':0x3e8
},'anchorPivot':{
'x':0.5,'y':0.5
},'animSheet':new ig['AnimationSheet']('media/graphics/game/popup.png',0x352,0x3e8),'settingsBG':new ig['Image']('media/graphics/game/settings-bg.png'),'header':new ig['Image']('media/graphics/game/wonBanner.png'),'headerOffset':{
'x':0x90,'y':0x82
},'settingsBGOffset':{
'x':0x32,'y':0xb9
},'sparkle_left':new ig['Image']('media/graphics/game/sparkle-left.png'),'sparkle_right':new ig['Image']('media/graphics/game/sparkle-right.png'),'prizeText':'','prizeTextSize':0x44,'prizeTextOffset':0x26c,'prizeTextMaxWidth':0x0,'prizeImage':null,'prizeImageOffset':0x1db,'prizeImage':null,'prizeImageOffset':0x203,'isExit':!0x1,'init':function(_0x3e3b94,_0xaeade4,_0x1efcf2){
this['parent'](_0x3e3b94,_0xaeade4,_0x1efcf2);
this['setAnchoredPosition'](_0x3e3b94,_0xaeade4,_0x1efcf2['anchorTo']||'center');
this['addAnim']('default',0x1,[0x0],!0x0);
this['prizeTextMaxWidth']=this['size']['x']-Math['min'](0x64,0.2*this['size']['x']);
_0x3e3b94=ig['system']['context'];
_0x3e3b94['save']();
_0x3e3b94['font']=this['prizeTextSize']+'px\x20metropolis';
if('string'==typeof this['prizeText'])_0xaeade4=_0x3e3b94['measureText'](this['prizeText'])['width'],_0xaeade4>this['prizeTextMaxWidth']&&(this['prizeTextSize']*=this['prizeTextMaxWidth']/_0xaeade4);
else if(0x0<this['prizeText']['length'])for(_0x1efcf2=0x0;
_0x1efcf2<this['prizeText']['length'];
_0x1efcf2++)_0xaeade4=_0x3e3b94['measureText'](this['prizeText'][_0x1efcf2])['width'],_0xaeade4>this['prizeTextMaxWidth']&&(this['prizeTextSize']*=this['prizeTextMaxWidth']/_0xaeade4,_0x3e3b94['font']=this['prizeTextSize']+'px\x20metropolis');
_0x3e3b94['restore']();

},'update':function(){
this['parent']();
this['isExit']||this['tween']({
'isExit':!0x0
},1.5,{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut'],'onComplete':function(){
this['btn_exit']=ig['game']['spawnEntity'](EntityButtonHoverClicked,0x0,0x0,{
'manager':this,'imageName':'exit','btnId':'exit','align':'CENTER','onReleased':this['onExitButtonClick']['bind'](this),'zIndex':this['zIndex']+0x1
});
this['btn_exit']['size']['x']=0x14e;
this['btn_exit']['size']['y']=0x6d;
this['isExit']&&this['btn_exit']['setAnchoredPosition'](-0xa7,351.5,'center-middle');

}['bind'](this)
})['start']();

},'draw':function(){
var _0x3fb154=ig['system']['context'];
_0x3fb154['save']();
_0x3fb154['fillStyle']='rgba(0,0,0,'+0.5*this['currentAnim']['alpha']+')';
_0x3fb154['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
this['parent']();
_0x3fb154['globalAlpha']=this['currentAnim']['alpha'];
this['sparkle_left']['draw'](this['pos']['x']+this['headerOffset']['x']-0.5*this['sparkle_left']['width'],this['pos']['y']+0x46);
this['sparkle_right']['draw'](this['pos']['x']+this['header']['width']+0.5*this['sparkle_right']['width']+0x14,this['pos']['y']+0x46);
this['header']['draw'](this['pos']['x']+this['headerOffset']['x'],this['pos']['y']+this['headerOffset']['y']);
_0x3fb154['fillStyle']='#5367ee';
_0x3fb154['font']=this['prizeTextSize']+'px\x20metropolis';
if('string'==typeof this['prizeText'])0x0==this['controller']['index']&&_0x3fb154['fillText'](this['prizeText'],this['pos']['x']+0.1*this['size']['x'],this['pos']['y']+this['prizeTextOffset']+0x28),0x1==this['controller']['index']&&_0x3fb154['fillText'](this['prizeText'],this['pos']['x']+0.06*this['size']['x'],this['pos']['y']+this['prizeTextOffset']+0x28),0x2==this['controller']['index']&&_0x3fb154['fillText'](this['prizeText'],this['pos']['x']+0.06*this['size']['x'],this['pos']['y']+this['prizeTextOffset']+0x28),0x5==this['controller']['index']&&_0x3fb154['fillText'](this['prizeText'],this['pos']['x']+0.06*this['size']['x'],this['pos']['y']+this['prizeTextOffset']+0x28);
else if(0x0<this['prizeText']['length'])for(var _0x1966d3=0x0;
_0x1966d3<this['prizeText']['length'];
_0x1966d3++)0x3==this['controller']['index']&&(_0x3fb154['fillText'](this['prizeText'][0x0],this['pos']['x']+0.34*this['size']['x'],this['pos']['y']+this['prizeTextOffset']+0x0*this['prizeTextSize']),_0x3fb154['fillText'](this['prizeText'][0x1],this['pos']['x']+0.175*this['size']['x'],this['pos']['y']+this['prizeTextOffset']+1.2*this['prizeTextSize'])),0x4==this['controller']['index']&&(_0x3fb154['fillText'](this['prizeText'][0x0],this['pos']['x']+0.14*this['size']['x'],this['pos']['y']+this['prizeTextOffset']+0x0*this['prizeTextSize']),_0x3fb154['fillText'](this['prizeText'][0x1],this['pos']['x']+0.145*this['size']['x'],this['pos']['y']+this['prizeTextOffset']+1.2*this['prizeTextSize']));
_0x3fb154['fillStyle']='#ffffff';
_0x3fb154['font']='84px\x20metropolis';
_0x3fb154['textAlign']='center';
_0x3fb154['textBaseline']='middle';
_0x3fb154['fillText'](_STRINGS['Game']['YouWon'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0xb9);
this['drawImagePrice']();
_0x3fb154['fillStyle']='#003499';
_0x3fb154['font']='32px\x20metropolis';
_0x3fb154['fillText'](_STRINGS['Game']['OrganizerWillContact'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0x2f1);
_0x3fb154['fillText'](_STRINGS['Game']['AfterTheEvent'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0x323);
_0x3fb154['restore']();

},'onExitButtonClick':function(){
this['controller']['toHomeScene']();
ig['soundHandler']['sfxPlayer']['play']('button');

},'kill':function(){
this['parent']();
this['btn_exit']['kill']();

},'moveIn':function(){
this['anchoredPositionY']+=0x1f4;
this['currentAnim']['alpha']=0x0;
this['tween']({
'anchoredPositionY':this['anchoredPositionY']-0x1f4,'currentAnim':{
'alpha':0x1
}
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'moveOut':function(_0x22477d){
this['tween']({
'anchoredPositionY':this['anchoredPositionY']+0x1f4,'currentAnim':{
'alpha':0x0
}
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':_0x22477d
})['start']();
this['btn_exit']['kill']();

},'drawImagePrice':function(){
var _0x2ea7e6=ig['system']['context'];
_0x2ea7e6['save']();
_0x2ea7e6['translate'](this['pos']['x']+0.5*(this['size']['x']-this['prizeImage']['width'])+0x19,this['pos']['y']+this['prizeImageOffset']-0.5*this['prizeImage']['height']+0x64);
_0x2ea7e6['scale'](1.5,1.5);
_0x2ea7e6['drawImage'](this['prizeImage']['data'],-this['prizeImage']['width']/0x4,-this['prizeImage']['height']+0x14,this['prizeImage']['width'],this['prizeImage']['height']);
_0x2ea7e6['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.popup-lose')['requires']('impact.entity')['defines'](function(){
EntityPopupLose=ig['Entity']['extend']({
'zIndex':0x3e8,'size':{
'x':0x352,'y':0x3e8
},'anchorPivot':{
'x':0.5,'y':0.5
},'animSheet':new ig['AnimationSheet']('media/graphics/game/popup.png',0x352,0x3e8),'settingsBG':new ig['Image']('media/graphics/game/settings-bg.png'),'header':new ig['Image']('media/graphics/game/wonBanner.png'),'isExit':!0x1,'init':function(_0x1c51fb,_0x33941f,_0x4469e5){
this['parent'](_0x1c51fb,_0x33941f,_0x4469e5);
this['setAnchoredPosition'](_0x1c51fb,_0x33941f,_0x4469e5['anchorTo']||'center');
this['addAnim']('default',0x1,[0x0],!0x0);

},'update':function(){
this['parent']();
this['isExit']||this['tween']({
'isExit':!0x0
},1.5,{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut'],'onComplete':function(){
this['btn_exit']=ig['game']['spawnEntity'](EntityButtonHoverClicked,0x0,0x0,{
'manager':this,'imageName':'exit','btnId':'exit','align':'CENTER','onReleased':this['onExitButtonClick']['bind'](this),'zIndex':this['zIndex']+0x1
});
this['btn_exit']['size']['x']=0x14e;
this['btn_exit']['size']['y']=0x6d;
this['isExit']&&this['btn_exit']['setAnchoredPosition'](-0xa7,351.5,'center-middle');

}['bind'](this)
})['start']();

},'draw':function(){
var _0x50cc9d=ig['system']['context'];
_0x50cc9d['save']();
_0x50cc9d['fillStyle']='rgba(0,0,0,'+0.5*this['currentAnim']['alpha']+')';
_0x50cc9d['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
this['parent']();
_0x50cc9d['globalAlpha']=this['currentAnim']['alpha'];
_0x50cc9d['fillStyle']='#003499';
_0x50cc9d['font']='84px\x20metropolis';
_0x50cc9d['textAlign']='center';
_0x50cc9d['textBaseline']='middle';
_0x50cc9d['fillText'](_STRINGS['Game']['YouLost'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0xb5);
_0x50cc9d['fillStyle']='#5367ee';
_0x50cc9d['font']='99px\x20metropolis';
_0x50cc9d['fillText'](_STRINGS['Game']['BetterLuck'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0x1ae);
_0x50cc9d['fillText'](_STRINGS['Game']['NextTime'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0x226);
_0x50cc9d['restore']();

},'onExitButtonClick':function(){
this['controller']['toHomeScene']();
ig['soundHandler']['sfxPlayer']['play']('button');

},'kill':function(){
this['parent']();
this['btn_exit']['kill']();

},'moveIn':function(){
this['anchoredPositionY']+=0x1f4;
this['currentAnim']['alpha']=0x0;
this['tween']({
'anchoredPositionY':this['anchoredPositionY']-0x1f4,'currentAnim':{
'alpha':0x1
}
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'moveOut':function(_0x81229b){
this['tween']({
'anchoredPositionY':this['anchoredPositionY']+0x1f4,'currentAnim':{
'alpha':0x0
}
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':_0x81229b
})['start']();
this['btn_exit']['kill']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.cup')['requires']('impact.entity')['defines'](function(){
EntityCup=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0xd6,0xee),'fillColor':null,'zIndex':0x17318,'cup_src':new ig['Image']('media/graphics/game/cup.png'),'cup_ang':0x0,'cup_scale':1.3,'plus':0x0,'dice_src':null,'dicePlus':0x0,'dice_ang':0x0,'dice_scale':0x0,'roll':!0x1,'endroll':!0x1,'isDrawDice':!0x1,'i':0x1,'j':0x1,'plus_angle':0x0,'lose':!0x1,'init':function(_0x27a03d,_0x2d93ce,_0x1126e2){
this['parent'](_0x27a03d,_0x2d93ce,_0x1126e2);
!ig['global']['wm']&&!isNaN(_0x1126e2['zIndex'])&&(this['zIndex']=_0x1126e2['zIndex']);
this['roll']=!0x0;

},'draw':function(){
this['parent']();
this['drawDice'](this['i']);
this['drawDice2'](this['j']);
this['drawCup']();
if(this['roll']){
var _0x107ffd=this['tween']({
'dice_ang':0x48
},0.11,{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut'],'onComplete':function(){
this['j']=this['i']=0x2;

}['bind'](this)
}),_0x3f6786=this['tween']({
'dice_ang':0x90
},0.11,{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut'],'onComplete':function(){
this['j']=this['i']=0x3;

}['bind'](this)
}),_0x15663e=this['tween']({
'dice_ang':0xd8
},0.11,{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut'],'onComplete':function(){
this['j']=this['i']=0x4;

}['bind'](this)
}),_0x34cd1e=this['tween']({
'dice_ang':0x120
},0.11,{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut'],'onComplete':function(){
this['j']=this['i']=0x5;

}['bind'](this)
}),_0x23fc87=this['tween']({
'dice_ang':0x168
},0.11,{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut'],'onComplete':function(){
this['j']=this['i']=0x6;
this['endroll']&&this['randomDice']();

}['bind'](this)
});
_0x107ffd['chain'](_0x3f6786);
_0x3f6786['chain'](_0x15663e);
_0x15663e['chain'](_0x34cd1e);
_0x34cd1e['chain'](_0x23fc87);
_0x107ffd['start']();
this['roll']=!0x1;

}
},'hit':function(){
var _0xfe6bb9=this['tween']({
'cup_ang':-0x2d,'dicePlus':0x0,'dice_scale':0x0
},0.1,{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut'],'onComplete':function(){
ig['soundHandler']['sfxPlayer']['play']('shaking');
this['endroll']=!0x1;

}['bind'](this)
}),_0x335cf3=this['tween']({
'cup_ang':0x2d
},0.1,{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut']
}),_0x4ed471=this['tween']({
'cup_ang':-0x2d
},0.1,{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut']
}),_0x3a49b5=this['tween']({
'cup_ang':0x2d
},0.1,{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut']
}),_0x5e4962=this['tween']({
'cup_ang':-0x2d
},0.1,{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut']
}),_0x581bc9=this['tween']({
'cup_ang':0x2d
},0.1,{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut']
}),_0x2742b8=this['tween']({
'cup_ang':-0x2d
},0.1,{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut']
}),_0x3c2193=this['tween']({
'cup_ang':0x2d
},0.1,{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut']
}),_0x5ce12b=this['tween']({
'cup_ang':-0x2d
},0.1,{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut'],'onComplete':function(){
this['angle']=0x0;

}['bind'](this)
}),_0x3c3a31=this['tween']({
'cup_ang':0x0,'plus':-0x32
},0.1,{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut'],'onComplete':function(){
this['dice_scale']=0.75;
this['endroll']=this['roll']=!0x0;
ig['soundHandler']['sfxPlayer']['play']('throw');
this['tween']({
'dicePlus':0x78
},0.75,{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start']();

}['bind'](this)
}),_0x89cd1=this['tween']({
'plus':0x0
},0.4,{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut'],'onComplete':function(){

}['bind'](this)
});
_0xfe6bb9['chain'](_0x335cf3);
_0x335cf3['chain'](_0x4ed471);
_0x4ed471['chain'](_0x3a49b5);
_0x3a49b5['chain'](_0x5e4962);
_0x5e4962['chain'](_0x581bc9);
_0x581bc9['chain'](_0x2742b8);
_0x2742b8['chain'](_0x3c2193);
_0x3c2193['chain'](_0x5ce12b);
_0x5ce12b['chain'](_0x3c3a31);
_0x3c3a31['chain'](_0x89cd1);
_0xfe6bb9['start']();

},'drawCup':function(){
var _0x424328=ig['system']['context'],_0x144f65=this['pos']['x'],_0x17f346=this['pos']['y'];
_0x424328['save']();
_0x424328['translate'](_0x144f65+this['plus'],_0x17f346+this['plus']);
_0x424328['scale'](this['cup_scale'],this['cup_scale']);
_0x424328['rotate'](this['cup_ang']*(Math['PI']/0xb4));
_0x424328['drawImage'](this['cup_src']['data'],-this['size']['x']/0x2,-this['size']['x']/0x2,this['size']['x'],this['size']['x']);
_0x424328['restore']();

},'drawDice':function(_0x403742){
this['dice_src']=new ig['Image']('media/graphics/game/dice-'+_0x403742+'.png');
_0x403742=ig['system']['context'];
var _0x1f61f3=this['pos']['x']-0xb4,_0x1fd073=this['pos']['y']-0x96;
_0x403742['save']();
_0x403742['translate'](_0x1f61f3-this['dicePlus'],_0x1fd073);
_0x403742['rotate'](this['dice_ang']*(Math['PI']/0xb4));
_0x403742['scale'](this['dice_scale'],this['dice_scale']);
_0x403742['drawImage'](this['dice_src']['data'],-this['size']['x']/0x2,-this['size']['x']/0x2,this['size']['x'],this['size']['x']);
_0x403742['restore']();

},'drawDice2':function(_0x540560){
this['dice_src']=new ig['Image']('media/graphics/game/dice-'+_0x540560+'.png');
_0x540560=ig['system']['context'];
var _0x337903=this['pos']['x']-0xb4,_0x4dfe08=this['pos']['y']-0x96;
_0x540560['save']();
_0x540560['translate'](_0x337903+0.75*this['dicePlus'],_0x4dfe08-1.2*this['dicePlus']);
_0x540560['rotate'](-this['dice_ang']*(Math['PI']/0x96));
_0x540560['scale'](this['dice_scale'],this['dice_scale']);
_0x540560['drawImage'](this['dice_src']['data'],-this['size']['x']/0x2,-this['size']['x']/0x2,this['size']['x'],this['size']['x']);
_0x540560['restore']();

},'randomDice':function(){
if(0x19>=Math['floor'](0x64*Math['random']())+0x1){
var _0x51fb68=Math['floor'](0x6*Math['random']())+0x1;
0x1==_0x51fb68&&(this['j']=this['i']=0x1,this['tween']({

},0.75,{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut'],'onComplete':function(){
this['controller']['win'](0x0);
ig['game']['isSkip']?MarketJSPlatformLeaderboardAPI['logPlay'](_GAME_ID):(MarketJSPlatformLeaderboardAPI['logPlay'](_GAME_ID,ig['game']['sessionId']),ig['game']['slice_number']=_0x51fb68,ig['game']['sendGameJsonInfo']());

}['bind'](this)
})['start']());
0x2==_0x51fb68&&(this['j']=this['i']=0x2,this['tween']({

},0.75,{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut'],'onComplete':function(){
this['controller']['win'](0x1);
ig['game']['isSkip']?MarketJSPlatformLeaderboardAPI['logPlay'](_GAME_ID):(MarketJSPlatformLeaderboardAPI['logPlay'](_GAME_ID,ig['game']['sessionId']),ig['game']['slice_number']=_0x51fb68,ig['game']['sendGameJsonInfo']());

}['bind'](this)
})['start']());
0x3==_0x51fb68&&(this['j']=this['i']=0x3,this['tween']({

},0.75,{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut'],'onComplete':function(){
this['controller']['win'](0x2);
ig['game']['isSkip']?MarketJSPlatformLeaderboardAPI['logPlay'](_GAME_ID):(MarketJSPlatformLeaderboardAPI['logPlay'](_GAME_ID,ig['game']['sessionId']),ig['game']['slice_number']=_0x51fb68,ig['game']['sendGameJsonInfo']());

}['bind'](this)
})['start']());
0x4==_0x51fb68&&(this['j']=this['i']=0x4,this['tween']({

},0.75,{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut'],'onComplete':function(){
this['controller']['win'](0x3);
ig['game']['isSkip']?MarketJSPlatformLeaderboardAPI['logPlay'](_GAME_ID):(MarketJSPlatformLeaderboardAPI['logPlay'](_GAME_ID,ig['game']['sessionId']),ig['game']['slice_number']=_0x51fb68,ig['game']['sendGameJsonInfo']());

}['bind'](this)
})['start']());
0x5==_0x51fb68&&(this['j']=this['i']=0x5,this['tween']({

},0.75,{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut'],'onComplete':function(){
this['controller']['win'](0x4);
ig['game']['isSkip']?MarketJSPlatformLeaderboardAPI['logPlay'](_GAME_ID):(MarketJSPlatformLeaderboardAPI['logPlay'](_GAME_ID,ig['game']['sessionId']),ig['game']['slice_number']=_0x51fb68,ig['game']['sendGameJsonInfo']());

}['bind'](this)
})['start']());
0x6==_0x51fb68&&(this['j']=this['i']=0x6,this['tween']({

},0.75,{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut'],'onComplete':function(){
this['controller']['win'](0x5);
ig['game']['isSkip']?MarketJSPlatformLeaderboardAPI['logPlay'](_GAME_ID):(MarketJSPlatformLeaderboardAPI['logPlay'](_GAME_ID,ig['game']['sessionId']),ig['game']['slice_number']=0x0,ig['game']['sendGameJsonInfo']());

}['bind'](this)
})['start']());

}else{
ig['soundHandler']['sfxPlayer']['play']('wrong');
for(var _0x4e2a07=[];
0x2>_0x4e2a07['length'];
){
var _0x45f7c7=Math['floor'](0x6*Math['random']())+0x1;
-0x1===_0x4e2a07['indexOf'](_0x45f7c7)&&_0x4e2a07['push'](_0x45f7c7);

}this['i']=_0x4e2a07[0x0];
this['j']=_0x4e2a07[0x1];
0x0>=this['controller']['try']&&(this['lose']=!0x0,this['tween']({

},0.75,{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut'],'onComplete':function(){
this['controller']['lose']();
ig['game']['isSkip']?MarketJSPlatformLeaderboardAPI['logPlay'](_GAME_ID):(MarketJSPlatformLeaderboardAPI['logPlay'](_GAME_ID,ig['game']['sessionId']),ig['game']['slice_number']=0x0,ig['game']['sendGameJsonInfo']());

}['bind'](this)
})['start']());
if(!this['lose'])this['controller']['onPauseButtonRelease']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.game-controller')['requires']('impact.entity','game.entities.buttons.button-hover-clicked','game.entities.ui.popup-settings','game.entities.ui.popup-win','game.entities.ui.popup-lose','game.entities.cup')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'isPaused':!0x1,'fullscreenEnter':new ig['Image']('media/graphics/game/expand.png'),'fullscreenExit':new ig['Image']('media/graphics/game/shrink.png'),'bg':new ig['Image']('media/graphics/game/dice-bg.png'),'btn_spin_AnimSheet':new ig['AnimationSheet']('media/graphics/game/button.png',0x16e,0x78),'buttons':{

},'countCrack':0x0,'index':0x0,'try':0x3,'isClick':!0x1,'init':function(_0x56974a,_0x330575,_0x456c2f){
this['parent'](_0x56974a,_0x330575,_0x456c2f);
ig['global']['wm']||(this['btn_fullscreen']=ig['game']['spawnEntity'](ig['FullscreenButton'],0x1d,0x1d,{
'anchorTo':'top-left','enterImage':this['fullscreenEnter'],'exitImage':this['fullscreenExit']
}),this['buttons']['pause']=ig['game']['spawnEntity'](EntityButtonHoverClicked,ig['system']['width']-0x81,0x1d,{
'manager':this,'imageName':'pause','btnId':'pause','align':'TOP_RIGHT','onReleased':this['onPauseButtonClick']['bind'](this)
}),this['buttons']['pause']['zIndex']=0xc8,this['buttons']['pause']['oldZIndex']=0xc8,this['buttons']['pause']['size']['x']=0x74,this['buttons']['pause']['size']['y']=0x74,this['btn_roll']=ig['game']['spawnEntity'](EntityButtonHoverClicked,0x0,0x0,{
'manager':this,'imageName':'roll','btnId':'roll','onReleased':this['onRollBottonClick']['bind'](this),'zIndex':this['zIndex']+0x1
}),this['btn_roll']['size']['x']=0x16e,this['btn_roll']['size']['y']=0x78,this['cup']=ig['game']['spawnEntity'](EntityCup,ig['system']['width']/1.7,ig['system']['height']/1.5,{
'controller':this
}));

},'update':function(){
this['parent']();
this['buttons']['pause']['setAnchoredPosition'](-0x91,0x1d,'top-right');
this['btn_roll']['setAnchoredPosition'](-0xb7,0x177,'center-middle');
this['cup']['setAnchoredPosition'](ig['system']['width']/0x2+0x96,ig['system']['height']/0x2+0xc8,'top-left');

},'draw':function(){
this['parent']();
var _0x5d56ce=ig['system']['context'];
_0x5d56ce['save']();
_0x5d56ce['fillStyle']='#FFFFFF';
_0x5d56ce['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
_0x5d56ce['fillStyle']='#5367ee';
_0x5d56ce['font']='60px\x20metropolis';
_0x5d56ce['textAlign']='center';
_0x5d56ce['textBaseline']='middle';
_0x5d56ce['fillText'](_STRINGS['Game']['Header'],0.5*ig['system']['width'],0.5*ig['system']['height']-0x1a8);
_0x5d56ce['fillText']('You\x20have\x20'+this['try']+'\x20'+(0x1==this['try']?'try':'tries')+'\x20left.',0.5*ig['system']['width'],0.5*ig['system']['height']-0x15e);
_0x5d56ce['drawImage'](this['bg']['data'],0x0,0x0,this['bg']['width'],this['bg']['height'],0.5*ig['system']['width']-0.5*this['bg']['width'],0.5*ig['system']['height']-0.31*this['bg']['height'],this['bg']['width'],this['bg']['height']);
this['drawPrizeExample']();
_0x5d56ce['restore']();

},'onRollBottonClick':function(){
this['cup']['hit']();
this['btn_roll']['isLocked']=!0x0;
this['try']-=0x1;
this['isPaused']=!0x0;
this['buttons']['pause']['isLocked']=!0x0;
this['btn_roll']['isLocked']=!0x0;

},'onPauseButtonClick':function(){
this['isPaused']||(this['pause'](),this['buttons']['pause']['scale']=0x1,ig['soundHandler']['sfxPlayer']['play']('button'));

},'onPauseButtonRelease':function(){
this['isPaused']=!0x1;
this['buttons']['pause']['isLocked']=!0x1;
this['btn_roll']['isLocked']=!0x1;

},'pause':function(){
this['isPaused']=!0x0;
this['buttons']['pause']['isLocked']=!0x0;
this['btn_roll']['isLocked']=!0x0;
this['popup_settings']=ig['game']['spawnEntity'](EntityPopupSettings,0x0,-0x1f4,{
'controller':this
});
this['popup_settings']['moveIn']();
this['popup_settings']['setAnchoredPosition'](-0x1a9,0x0,'center-middle');
this['cup']['zIndex']=this['zIndex'];
ig['game']['sortEntitiesDeferred']();

},'resume':function(){
this['isPaused']=!0x1;
this['buttons']['pause']['isLocked']=!0x1;
this['btn_roll']['isLocked']=!0x1;
this['popup_settings']&&this['popup_settings']['moveOut'](function(){
this['popup_settings']['kill']();

}['bind'](this));

},'win':function(_0x271956){
var _0x507dfd=_STRINGS['Prizes'][_0x271956];
this['index']=_0x271956;
this['isPaused']=!0x0;
_0x271956='string'==typeof _0x507dfd['slicePrizeImage']?new ig['Image'](_0x507dfd['slicePrizeImage']):null;
this['popup_win']=ig['game']['spawnEntity'](EntityPopupWin,0x0,-0x1f4,{
'controller':this,'prizeText':_0x507dfd['prizeTextFull'],'prizeImage':_0x271956
});
this['popup_win']['moveIn']();
this['popup_win']['setAnchoredPosition'](-0x1a9,0x0,'center-middle');
ig['soundHandler']['sfxPlayer']['play']('win');
this['cup']['zIndex']=this['zIndex'];
ig['game']['sortEntitiesDeferred']();

},'lose':function(){
this['isPaused']=!0x0;
this['popup_lose']=ig['game']['spawnEntity'](EntityPopupLose,0x0,-0x1f4,{
'controller':this
});
this['popup_lose']['moveIn']();
this['popup_lose']['setAnchoredPosition'](-0x1a9,0x0,'center-middle');
ig['soundHandler']['sfxPlayer']['play']('lose');
this['cup']['zIndex']=this['zIndex'];
ig['game']['sortEntitiesDeferred']();

},'toHomeScene':function(){
ig['game']['isSkip']=!0x1;
ig['game']['director']['jumpTo'](LevelForm);

},'drawPrizeExample':function(){
var _0x58accc=_STRINGS['Prizes'][0x0],_0x29ea3a='string'==typeof _0x58accc['slicePrizeImage']?new ig['Image'](_0x58accc['slicePrizeImage']):null,_0x58accc='string'==typeof _0x58accc['prizeDiceImage']?new ig['Image'](_0x58accc['prizeDiceImage']):null,_0x297c22=ig['system']['width']/0x2-0.5*_0x29ea3a['width']-0.75*this['bg']['width'],_0x4a0853=ig['system']['height']/0x2-0.31*this['bg']['height'];
_0x29ea3a['draw'](_0x297c22,_0x4a0853);
_0x58accc['draw'](_0x297c22+0x14,_0x4a0853+0xaa);
_0x58accc=_STRINGS['Prizes'][0x1];
_0x29ea3a='string'==typeof _0x58accc['slicePrizeImage']?new ig['Image'](_0x58accc['slicePrizeImage']):null;
_0x58accc='string'==typeof _0x58accc['prizeDiceImage']?new ig['Image'](_0x58accc['prizeDiceImage']):null;
_0x297c22=ig['system']['width']/0x2-0.5*_0x29ea3a['width']-0.75*this['bg']['width'];
_0x4a0853=ig['system']['height']/0x2-0.31*this['bg']['height']+0x122;
_0x29ea3a['draw'](_0x297c22,_0x4a0853);
_0x58accc['draw'](_0x297c22+0x14,_0x4a0853+0xaa);
_0x58accc=_STRINGS['Prizes'][0x2];
_0x29ea3a='string'==typeof _0x58accc['slicePrizeImage']?new ig['Image'](_0x58accc['slicePrizeImage']):null;
_0x58accc='string'==typeof _0x58accc['prizeDiceImage']?new ig['Image'](_0x58accc['prizeDiceImage']):null;
_0x297c22=ig['system']['width']/0x2-0.5*_0x29ea3a['width']-0.75*this['bg']['width'];
_0x4a0853=ig['system']['height']/0x2-0.31*this['bg']['height']+0x244;
_0x29ea3a['draw'](_0x297c22,_0x4a0853);
_0x58accc['draw'](_0x297c22+0x14,_0x4a0853+0xaa);
_0x58accc=_STRINGS['Prizes'][0x0];
_0x29ea3a='string'==typeof _0x58accc['slicePrizeImage']?new ig['Image'](_0x58accc['slicePrizeImage']):null;
_0x58accc='string'==typeof _0x58accc['prizeDiceImage']?new ig['Image'](_0x58accc['prizeDiceImage']):null;
_0x297c22=ig['system']['width']/0x2-0.5*_0x29ea3a['width']-0.75*this['bg']['width'];
_0x4a0853=ig['system']['height']/0x2-0.31*this['bg']['height'];
_0x29ea3a['draw'](_0x297c22,_0x4a0853);
_0x58accc['draw'](_0x297c22+0x14,_0x4a0853+0xaa);
_0x58accc=_STRINGS['Prizes'][0x1];
_0x29ea3a='string'==typeof _0x58accc['slicePrizeImage']?new ig['Image'](_0x58accc['slicePrizeImage']):null;
_0x58accc='string'==typeof _0x58accc['prizeDiceImage']?new ig['Image'](_0x58accc['prizeDiceImage']):null;
_0x297c22=ig['system']['width']/0x2-0.5*_0x29ea3a['width']-0.75*this['bg']['width'];
_0x4a0853=ig['system']['height']/0x2-0.31*this['bg']['height']+0x122;
_0x29ea3a['draw'](_0x297c22,_0x4a0853);
_0x58accc['draw'](_0x297c22+0x14,_0x4a0853+0xaa);
_0x58accc=_STRINGS['Prizes'][0x3];
_0x29ea3a='string'==typeof _0x58accc['slicePrizeImage']?new ig['Image'](_0x58accc['slicePrizeImage']):null;
_0x58accc='string'==typeof _0x58accc['prizeDiceImage']?new ig['Image'](_0x58accc['prizeDiceImage']):null;
_0x297c22=ig['system']['width']/0x2-0.5*_0x29ea3a['width']+0.75*this['bg']['width'];
_0x4a0853=ig['system']['height']/0x2-0.31*this['bg']['height'];
_0x29ea3a['draw'](_0x297c22,_0x4a0853);
_0x58accc['draw'](_0x297c22+0x14,_0x4a0853+0xaa);
_0x58accc=_STRINGS['Prizes'][0x4];
_0x29ea3a='string'==typeof _0x58accc['slicePrizeImage']?new ig['Image'](_0x58accc['slicePrizeImage']):null;
_0x58accc='string'==typeof _0x58accc['prizeDiceImage']?new ig['Image'](_0x58accc['prizeDiceImage']):null;
_0x297c22=ig['system']['width']/0x2-0.5*_0x29ea3a['width']+0.75*this['bg']['width'];
_0x4a0853=ig['system']['height']/0x2-0.31*this['bg']['height']+0x122;
_0x29ea3a['draw'](_0x297c22,_0x4a0853);
_0x58accc['draw'](_0x297c22+0x14,_0x4a0853+0xaa);
_0x58accc=_STRINGS['Prizes'][0x5];
_0x29ea3a='string'==typeof _0x58accc['slicePrizeImage']?new ig['Image'](_0x58accc['slicePrizeImage']):null;
_0x58accc='string'==typeof _0x58accc['prizeDiceImage']?new ig['Image'](_0x58accc['prizeDiceImage']):null;
_0x297c22=ig['system']['width']/0x2-0.5*_0x29ea3a['width']+0.75*this['bg']['width'];
_0x4a0853=ig['system']['height']/0x2-0.31*this['bg']['height']+0x244;
_0x29ea3a['draw'](_0x297c22,_0x4a0853);
_0x58accc['draw'](_0x297c22+0x14,_0x4a0853+0xaa);

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.game')['requires']('impact.image','game.entities.controllers.game-controller','game.entities.pointer')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGameController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.form-controller')['requires']('impact.entity')['defines'](function(){
EntityFormController=ig['Entity']['extend']({
'init':function(_0x3715b6,_0x414194,_0x4d4a1a){
this['parent'](_0x3715b6,_0x414194,_0x4d4a1a);
MarketJSPlatformLoginAPI['showRegister']();
try{
grecaptcha['reset'](),document['getElementById']('register-tos-agree-error')['style']['display']='none';

}catch(_0x58f4ae){

}try{
if(!ig['game']['prizeImagePreloaded']){
for(_0x3715b6=0x1;
0x6>=_0x3715b6;
_0x3715b6++){
this['dice_src']=new ig['Image']('media/graphics/game/dice-'+_0x3715b6+'.png');
var _0x4bfbfa=_STRINGS['Prizes'][_0x3715b6-0x1];
'string'==typeof _0x4bfbfa['slicePrizeImage']&&new ig['Image'](_0x4bfbfa['slicePrizeImage']);
'string'==typeof _0x4bfbfa['diceImage']&&new ig['Image'](_0x4bfbfa['diceImage']);

}ig['game']['prizeImagePreloaded']=!0x0;

}
}catch(_0x2a6390){

}
},'draw':function(){
var _0x167e43=ig['system']['context'];
_0x167e43['save']();
_0x167e43['fillStyle']='#f4f4f4';
_0x167e43['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
_0x167e43['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.form')['requires']('impact.image','game.entities.controllers.form-controller')['defines'](function(){
LevelForm={
'entities':[{
'type':'EntityFormController','x':-0x32,'y':-0x32
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','plugins.patches.fps-limit-patch','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.data.vector','plugins.data.color-rgb','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.game','game.levels.form')['defines'](function(){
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
'name':'MJS-roll-dice-and-win','version':'1.0.0','frameworkVersion':'1.0.17','sessionData':{

},'io':null,'paused':![],'tweens':null,'musicVolume':0.5,'soundVolume':0x1,'prizeImagePreloaded':![],'isSkip':![],'prizeImagePreloaded':![],'init':function(){
this['tweens']=new ig['TweensHandler']();
this['setupMarketJsGameCenter']();
this['io']=new IoManager();
this['setupUrlParams']=new ig['UrlParameters']();
this['removeLoadingWheel']();
this['setupStorageManager']();
this['finalize']();
this['setupVolume']();
MarketJSPlatformAPI['initialize'](ig['game']['callbackFromInitialization']);

},'initData':function(){
return this['sessionData']={
'sound':!![],'music':!![]
};

},'setupVolume':function(){
ig['soundHandler']['bgmPlayer']['volume'](this['musicVolume']);
ig['soundHandler']['sfxPlayer']['volume'](this['soundVolume']);
if(!this['sessionData']['music'])ig['soundHandler']['muteBGM']();
if(!this['sessionData']['sound'])ig['soundHandler']['muteSFX']();

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x14353e=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x14353e,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x14353e);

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

}catch(_0x20428a){
console['log'](_0x20428a);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
if(ig['ua']['mobile']){
this['director']=new ig['Director'](this,[LevelOpening,LevelForm,LevelGame]);

}else{
this['director']=new ig['Director'](this,[LevelOpening,LevelForm,LevelGame]);

}if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x44f355){
console['log'](_0x44f355);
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

},'showOverlay':function(_0x3d55e8){
for(i=0x0;
i<_0x3d55e8['length'];
i++){
if($('#'+_0x3d55e8[i]))$('#'+_0x3d55e8[i])['show']();
if(document['getElementById'](_0x3d55e8[i]))document['getElementById'](_0x3d55e8[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x29a6ab){
for(i=0x0;
i<_0x29a6ab['length'];
i++){
if($('#'+_0x29a6ab[i]))$('#'+_0x29a6ab[i])['hide']();
if(document['getElementById'](_0x29a6ab[i]))document['getElementById'](_0x29a6ab[i])['style']['visibility']='hidden';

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
for(var _0x2020e2=0x0;
_0x2020e2<this['entities']['length'];
_0x2020e2++){
if(this['entities'][_0x2020e2]['ignorePause']){
this['entities'][_0x2020e2]['update']();

}
}
},'checkWhilePaused':function(){
var _0x1a9e57={

};
for(var _0x383f75=0x0;
_0x383f75<this['entities']['length'];
_0x383f75++){
var _0x399dfe=this['entities'][_0x383f75];
if(_0x399dfe['ignorePause']){
if(_0x399dfe['type']==ig['Entity']['TYPE']['NONE']&&_0x399dfe['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x399dfe['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x364e9c={

},_0x505746=Math['floor'](_0x399dfe['pos']['x']/this['cellSize']),_0x41a00c=Math['floor'](_0x399dfe['pos']['y']/this['cellSize']),_0x5904a5=Math['floor']((_0x399dfe['pos']['x']+_0x399dfe['size']['x'])/this['cellSize'])+0x1,_0x55a060=Math['floor']((_0x399dfe['pos']['y']+_0x399dfe['size']['y'])/this['cellSize'])+0x1;
for(var _0xc972b1=_0x505746;
_0xc972b1<_0x5904a5;
_0xc972b1++){
for(var _0x271b60=_0x41a00c;
_0x271b60<_0x55a060;
_0x271b60++){
if(!_0x1a9e57[_0xc972b1]){
_0x1a9e57[_0xc972b1]={

};
_0x1a9e57[_0xc972b1][_0x271b60]=[_0x399dfe];

}else if(!_0x1a9e57[_0xc972b1][_0x271b60]){
_0x1a9e57[_0xc972b1][_0x271b60]=[_0x399dfe];

}else{
var _0x4b0255=_0x1a9e57[_0xc972b1][_0x271b60];
for(var _0x2cd9a6=0x0;
_0x2cd9a6<_0x4b0255['length'];
_0x2cd9a6++){
if(_0x399dfe['touches'](_0x4b0255[_0x2cd9a6])&&!_0x364e9c[_0x4b0255[_0x2cd9a6]['id']]){
_0x364e9c[_0x4b0255[_0x2cd9a6]['id']]=!![];
ig['Entity']['checkPair'](_0x399dfe,_0x4b0255[_0x2cd9a6]);

}
}_0x4b0255['push'](_0x399dfe);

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
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#'+_['___']+_['___']+_['___']+_['___']+_['___']+_['___']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['$__']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x510c18,_0x524683,_0x4d23ed){
var _0x2be419=_0x510c18['canvas'];
_0x510c18['clearRect'](0x0,0x0,_0x524683,_0x4d23ed);
_0x2be419['style']['display']='none';
_0x2be419['offsetHeight'];
_0x2be419['style']['display']='inherit';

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
},'debugCL':function(_0x4f5253){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x4f5253);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x4f5253);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x4f5253);

}this['debugLine']++;

}console['log'](_0x4f5253);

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
},'callbackFromLogin':function(_0x131935){
switch(_0x131935['status']['code']){
case 0xc8:break;
case 0x194:break;
default:
}
},'callbackFromInitialization':function(_0x1ab39e){
MarketJSPlatformLoginAPI['initialize'](ig['game']['callbackFromLogin']);
switch(_0x1ab39e['status']['code']){
case 0xc8:break;
case 0x194:break;
default:
}
},'sendGameJsonInfo':function(){
var _0xf5bbe5={
'name':ig['game']['playerName'],'email':ig['game']['playerEmail'],'prize_number':ig['game']['slice_number']
};
MarketJSJsonInfoAPI['setUserInfo'](_0xf5bbe5,ig['game']['sessionId']);

}
});
ig['domHandler']=null;
ig['domHandler']=new ig['DomHandler']();
ig['domHandler']['forcedDeviceDetection']();
ig['domHandler']['forcedDeviceRotation']();
ig['apiHandler']=new ig['ApiHandler']();
ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x26ca4d=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x26ca4d,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x26ca4d,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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
