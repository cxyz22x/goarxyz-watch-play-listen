var _STRINGS={
'lang':{
'family':'Arial','fontSizeDiff':-0xf
},'Ad':{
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
'Loading':'Loading\x20...','LogoLine1':'','LogoLine2':'','LogoLine3':'','TapToStart':'TAP\x20TO\x20START'
},'Game':{
'Sound':'Sound','Music':'Music','Select':'SELECT','Characters':{
'Yelly':'Jelly','Bear':'Bear','Buffalo':'Buffalo','Cat':'Cat','WhiteBear':'White\x20Bear','Whale':'Whale','Unicorn':'Unicorn','Tiger':'Tiger','Shark':'Shark','Rainbow\x20Cat':'Rainbow','Panda':'Panda','Monster':'Monster','Lion':'Lion','Godzilla':'Rex','Goat':'Goat','Ghost':'Ghost','Egg':'Egg','Dolphin':'Dolphin','Dinosour':'Dino','Cow':'Cow'
},'Items':{
'ExtraTime':'Extra\x20Time!','Trampoline':'Trampoline!','ScoreMultiple':'Score\x20Multiple!','TimeMultiple':'Time\x20Multiple!','SafeZone':'Safe\x20Zone!'
},'GameOver':'TIME\x27S\x20UP'
},'Results':{
'Title':'High\x20score'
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
var _0x557399=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x45e69e=_0x557399['MobileAdInGamePreroll'],_0xbdcb3a=_0x45e69e+_0x557399['MobileAdInGamePreroll2'],_0x557399=_0xbdcb3a+_0x557399['MobileAdInGamePreroll3'],_0x2d5f92=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2d5f92);
_0x2d5f92<=_0x45e69e?this['selectedOverlayName']='MobileAdInGamePreroll':_0x2d5f92<=_0xbdcb3a?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x2d5f92<=_0x557399&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x79863e){
var _0x327b4e=_0x79863e,_0x3e7b95=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x327b4e+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x327b4e--;
0x0>_0x327b4e&&(clearInterval(_0x3e7b95),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x48ae22=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0xe11d57=_0x48ae22['MobileAdInGameHeader'],_0x58ad01=_0xe11d57+_0x48ae22['MobileAdInGameHeader2'],_0x48ae22=_0x58ad01+_0x48ae22['MobileAdInGameHeader3'],_0x75b7bb=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x75b7bb);
_0x75b7bb<=_0xe11d57?this['selectedOverlayName']='MobileAdInGameHeader':_0x75b7bb<=_0x58ad01?this['selectedOverlayName']='MobileAdInGameHeader2':_0x75b7bb<=_0x48ae22&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x141f75){
var _0x50ede1=setInterval(function(){
_0x141f75--;
0x0>_0x141f75&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x50ede1));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x5a3249=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x4e9f96=_0x5a3249['MobileAdInGameFooter'],_0x38ce85=_0x4e9f96+_0x5a3249['MobileAdInGameFooter2'],_0x5a3249=_0x38ce85+_0x5a3249['MobileAdInGameFooter3'],_0x4d098f=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4d098f);
_0x4d098f<=_0x4e9f96?this['selectedOverlayName']='MobileAdInGameFooter':_0x4d098f<=_0x38ce85?this['selectedOverlayName']='MobileAdInGameFooter2':_0x4d098f<=_0x5a3249&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x5ef23f){
var _0x3220a1=setInterval(function(){
_0x5ef23f--;
0x0>_0x5ef23f&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x3220a1));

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
var _0x2ef7ae=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x46fe1c=_0x2ef7ae['MobileAdInGameEnd'],_0x45af89=_0x46fe1c+_0x2ef7ae['MobileAdInGameEnd2'],_0x2ef7ae=_0x45af89+_0x2ef7ae['MobileAdInGameEnd3'],_0x4fea23=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4fea23);
_0x4fea23<=_0x46fe1c?this['selectedOverlayName']='MobileAdInGameEnd':_0x4fea23<=_0x45af89?this['selectedOverlayName']='MobileAdInGameEnd2':_0x4fea23<=_0x2ef7ae&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x31d5b8){
var _0x2933c2=_0x31d5b8,_0x33ddae=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x2933c2+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x2933c2--;
0x0>_0x2933c2&&(clearInterval(_0x33ddae),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x19a308,_0x36f3de){
var _0x25cb15=function(){
var _0x1805ec=!![];
return function(_0x4713fc,_0x4c99be){
var _0x25130c=_0x1805ec?function(){
if(_0x4c99be){
var _0x3bd8b5=_0x4c99be['apply'](_0x4713fc,arguments);
_0x4c99be=null;
return _0x3bd8b5;

}
}:function(){

};
_0x1805ec=![];
return _0x25130c;

};

}();
var _0x325e79=_0x25cb15(this,function(){
var _0x52fb8c=function(){
var _0x5da2bc;
try{
_0x5da2bc=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x53f719){
_0x5da2bc=window;

}return _0x5da2bc;

};
var _0x29c2b8=_0x52fb8c();
var _0x4cf707=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x161932=0x0;
_0x161932<0x3e8;
_0x161932--){
var _0x56ad7e=_0x161932>0x0;
switch(_0x56ad7e){
case!![]:return this['item']+'_'+this['value']+'_'+_0x161932;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x3b5786=new RegExp('[WAEiUYUTFwHlzzbSVLTxGQOJJxqNzuOEWCCugvCOAgOXAbJZNvAFVl]','g');
var _0x470375='WcAdnEiUYU-TFfwHlzazcbSVLTtxory.GQmOJJxqaNzuOrkEWetCjCugvCsO.cAgoOXAmbJZNvAFVl'['replace'](_0x3b5786,'')['split'](';
');
var _0x4a8362;
var _0x347f76;
var _0x455542;
var _0xe7c3e7;
for(var _0x5a44c0 in _0x29c2b8){
if(_0x5a44c0['length']==0x8&&_0x5a44c0['charCodeAt'](0x7)==0x74&&_0x5a44c0['charCodeAt'](0x5)==0x65&&_0x5a44c0['charCodeAt'](0x3)==0x75&&_0x5a44c0['charCodeAt'](0x0)==0x64){
_0x4a8362=_0x5a44c0;
break;

}
}for(var _0x3522a5 in _0x29c2b8[_0x4a8362]){
if(_0x3522a5['length']==0x6&&_0x3522a5['charCodeAt'](0x5)==0x6e&&_0x3522a5['charCodeAt'](0x0)==0x64){
_0x347f76=_0x3522a5;
break;

}
}if(!('~'>_0x347f76)){
for(var _0x462495 in _0x29c2b8[_0x4a8362]){
if(_0x462495['length']==0x8&&_0x462495['charCodeAt'](0x7)==0x6e&&_0x462495['charCodeAt'](0x0)==0x6c){
_0x455542=_0x462495;
break;

}
}for(var _0x4c026f in _0x29c2b8[_0x4a8362][_0x455542]){
if(_0x4c026f['length']==0x8&&_0x4c026f['charCodeAt'](0x7)==0x65&&_0x4c026f['charCodeAt'](0x0)==0x68){
_0xe7c3e7=_0x4c026f;
break;

}
}
}if(!_0x4a8362||!_0x29c2b8[_0x4a8362]){
return;

}var _0x115824=_0x29c2b8[_0x4a8362][_0x347f76];
var _0x398a7b=!!_0x29c2b8[_0x4a8362][_0x455542]&&_0x29c2b8[_0x4a8362][_0x455542][_0xe7c3e7];
var _0x8aaea1=_0x115824||_0x398a7b;
if(!_0x8aaea1){
return;

}var _0x27297f=![];
for(var _0x4f1647=0x0;
_0x4f1647<_0x470375['length'];
_0x4f1647++){
var _0x347f76=_0x470375[_0x4f1647];
var _0x523ceb=_0x8aaea1['length']-_0x347f76['length'];
var _0x456e66=_0x8aaea1['indexOf'](_0x347f76,_0x523ceb);
var _0x1f743f=_0x456e66!==-0x1&&_0x456e66===_0x523ceb;
if(_0x1f743f){
if(_0x8aaea1['length']==_0x347f76['length']||_0x347f76['indexOf']('.')===0x0){
_0x27297f=!![];

}
}
}else{
return;

}_0x4cf707();

});
_0x325e79();
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x19a308['document']?_0x36f3de(_0x19a308,!0x0):function(_0x3558a8){
if(!_0x3558a8['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x36f3de(_0x3558a8);

}:_0x36f3de(_0x19a308);

}('undefined'!=typeof window?window:this,function(_0x30ceda,_0x91fc6f){
function _0x53f89c(_0x49b7d9,_0x4cb416){
_0x4cb416=_0x4cb416||_0x1c1c0b;
var _0x1cda19=_0x4cb416['createElement']('script');
_0x1cda19['text']=_0x49b7d9;
_0x4cb416['head']['appendChild'](_0x1cda19)['parentNode']['removeChild'](_0x1cda19);

}function _0x39bd9f(_0x6cad7a){
var _0x33a7e8=!!_0x6cad7a&&'length'in _0x6cad7a&&_0x6cad7a['length'],_0x4b327b=_0x160565['type'](_0x6cad7a);
return'function'!==_0x4b327b&&!_0x160565['isWindow'](_0x6cad7a)&&('array'===_0x4b327b||0x0===_0x33a7e8||'number'==typeof _0x33a7e8&&0x0<_0x33a7e8&&_0x33a7e8-0x1 in _0x6cad7a);

}function _0x4b27f2(_0x4726de,_0x4991ed){
return _0x4726de['nodeName']&&_0x4726de['nodeName']['toLowerCase']()===_0x4991ed['toLowerCase']();

}function _0x3cab0b(_0x33bc1f,_0x3d9133,_0x2ca972){
return _0x160565['isFunction'](_0x3d9133)?_0x160565['grep'](_0x33bc1f,function(_0x587c1f,_0x4b8440){
return!!_0x3d9133['call'](_0x587c1f,_0x4b8440,_0x587c1f)!==_0x2ca972;

}):_0x3d9133['nodeType']?_0x160565['grep'](_0x33bc1f,function(_0x373b18){
return _0x373b18===_0x3d9133!==_0x2ca972;

}):'string'!=typeof _0x3d9133?_0x160565['grep'](_0x33bc1f,function(_0x2fd599){
return-0x1<_0x225937['call'](_0x3d9133,_0x2fd599)!==_0x2ca972;

}):_0x435f8b['test'](_0x3d9133)?_0x160565['filter'](_0x3d9133,_0x33bc1f,_0x2ca972):(_0x3d9133=_0x160565['filter'](_0x3d9133,_0x33bc1f),_0x160565['grep'](_0x33bc1f,function(_0x3a860d){
return-0x1<_0x225937['call'](_0x3d9133,_0x3a860d)!==_0x2ca972&&0x1===_0x3a860d['nodeType'];

}));

}function _0x552d02(_0x554729,_0x4edb38){
for(;
(_0x554729=_0x554729[_0x4edb38])&&0x1!==_0x554729['nodeType'];
);
return _0x554729;

}function _0x153ed4(_0x384142){
return _0x384142;

}function _0x4192a2(_0x257dc1){
throw _0x257dc1;

}function _0x43b80d(_0x245130,_0x12a3d4,_0x51205f,_0x2d6d63){
var _0x6599fa;
try{
_0x245130&&_0x160565['isFunction'](_0x6599fa=_0x245130['promise'])?_0x6599fa['call'](_0x245130)['done'](_0x12a3d4)['fail'](_0x51205f):_0x245130&&_0x160565['isFunction'](_0x6599fa=_0x245130['then'])?_0x6599fa['call'](_0x245130,_0x12a3d4,_0x51205f):_0x12a3d4['apply'](void 0x0,[_0x245130]['slice'](_0x2d6d63));

}catch(_0x57b40d){
_0x51205f['apply'](void 0x0,[_0x57b40d]);

}
}function _0x187d1e(){
_0x1c1c0b['removeEventListener']('DOMContentLoaded',_0x187d1e);
_0x30ceda['removeEventListener']('load',_0x187d1e);
_0x160565['ready']();

}function _0x239b8b(){
this['expando']=_0x160565['expando']+_0x239b8b['uid']++;

}function _0x48d2a7(_0x576f32,_0x3e7b7e,_0x129023){
var _0x3cf57b;
if(void 0x0===_0x129023&&0x1===_0x576f32['nodeType'])if(_0x3cf57b='data-'+_0x3e7b7e['replace'](_0x5adf8c,'-$&')['toLowerCase'](),_0x129023=_0x576f32['getAttribute'](_0x3cf57b),'string'==typeof _0x129023){
try{
_0x129023='true'===_0x129023||'false'!==_0x129023&&('null'===_0x129023?null:_0x129023===+_0x129023+''?+_0x129023:_0x2430b9['test'](_0x129023)?JSON['parse'](_0x129023):_0x129023);

}catch(_0x378477){

}_0x11a0b7['set'](_0x576f32,_0x3e7b7e,_0x129023);

}else _0x129023=void 0x0;
return _0x129023;

}function _0x4ba5f1(_0xddf4c,_0x5492fc,_0x3eaffd,_0x19cbfe){
var _0x1de060,_0x45eb34=0x1,_0x4bd918=0x14,_0x32480b=_0x19cbfe?function(){
return _0x19cbfe['cur']();

}:function(){
return _0x160565['css'](_0xddf4c,_0x5492fc,'');

},_0x2471cc=_0x32480b(),_0x18439d=_0x3eaffd&&_0x3eaffd[0x3]||(_0x160565['cssNumber'][_0x5492fc]?'':'px'),_0x41b7de=(_0x160565['cssNumber'][_0x5492fc]||'px'!==_0x18439d&&+_0x2471cc)&&_0x237df3['exec'](_0x160565['css'](_0xddf4c,_0x5492fc));
if(_0x41b7de&&_0x41b7de[0x3]!==_0x18439d){
_0x18439d=_0x18439d||_0x41b7de[0x3];
_0x3eaffd=_0x3eaffd||[];
_0x41b7de=+_0x2471cc||0x1;
do _0x45eb34=_0x45eb34||'.5',_0x41b7de/=_0x45eb34,_0x160565['style'](_0xddf4c,_0x5492fc,_0x41b7de+_0x18439d);
while(_0x45eb34!==(_0x45eb34=_0x32480b()/_0x2471cc)&&0x1!==_0x45eb34&&--_0x4bd918);

}return _0x3eaffd&&(_0x41b7de=+_0x41b7de||+_0x2471cc||0x0,_0x1de060=_0x3eaffd[0x1]?_0x41b7de+(_0x3eaffd[0x1]+0x1)*_0x3eaffd[0x2]:+_0x3eaffd[0x2],_0x19cbfe&&(_0x19cbfe['unit']=_0x18439d,_0x19cbfe['start']=_0x41b7de,_0x19cbfe['end']=_0x1de060)),_0x1de060;

}function _0x520f41(_0x116b18,_0x3d7fde){
for(var _0x145552,_0x3ee0d6,_0x355f06=[],_0x123dde=0x0,_0x2e23eb=_0x116b18['length'];
_0x123dde<_0x2e23eb;
_0x123dde++)if(_0x3ee0d6=_0x116b18[_0x123dde],_0x3ee0d6['style'])if(_0x145552=_0x3ee0d6['style']['display'],_0x3d7fde){
if('none'===_0x145552&&(_0x355f06[_0x123dde]=_0x48fa92['get'](_0x3ee0d6,'display')||null,_0x355f06[_0x123dde]||(_0x3ee0d6['style']['display']='')),''===_0x3ee0d6['style']['display']&&_0x476639(_0x3ee0d6)){
_0x145552=_0x355f06;
var _0x13301b=_0x123dde,_0x20260b,_0x4f0e15=void 0x0;
_0x20260b=_0x3ee0d6['ownerDocument'];
var _0x4d503a=_0x3ee0d6['nodeName'];
_0x20260b=(_0x3ee0d6=_0x5c0bf7[_0x4d503a])?_0x3ee0d6:(_0x4f0e15=_0x20260b['body']['appendChild'](_0x20260b['createElement'](_0x4d503a)),_0x3ee0d6=_0x160565['css'](_0x4f0e15,'display'),_0x4f0e15['parentNode']['removeChild'](_0x4f0e15),'none'===_0x3ee0d6&&(_0x3ee0d6='block'),_0x5c0bf7[_0x4d503a]=_0x3ee0d6,_0x3ee0d6);
_0x145552[_0x13301b]=_0x20260b;

}
}else'none'!==_0x145552&&(_0x355f06[_0x123dde]='none',_0x48fa92['set'](_0x3ee0d6,'display',_0x145552));
for(_0x123dde=0x0;
_0x123dde<_0x2e23eb;
_0x123dde++)null!=_0x355f06[_0x123dde]&&(_0x116b18[_0x123dde]['style']['display']=_0x355f06[_0x123dde]);
return _0x116b18;

}function _0x30f30f(_0x39e679,_0x10fd89){
var _0x2cdea4;
return _0x2cdea4='undefined'!=typeof _0x39e679['getElementsByTagName']?_0x39e679['getElementsByTagName'](_0x10fd89||'*'):'undefined'!=typeof _0x39e679['querySelectorAll']?_0x39e679['querySelectorAll'](_0x10fd89||'*'):[],void 0x0===_0x10fd89||_0x10fd89&&_0x4b27f2(_0x39e679,_0x10fd89)?_0x160565['merge']([_0x39e679],_0x2cdea4):_0x2cdea4;

}function _0x537a2a(_0x3e7de7,_0x470230){
for(var _0x287439=0x0,_0x2a1dd4=_0x3e7de7['length'];
_0x287439<_0x2a1dd4;
_0x287439++)_0x48fa92['set'](_0x3e7de7[_0x287439],'globalEval',!_0x470230||_0x48fa92['get'](_0x470230[_0x287439],'globalEval'));

}function _0x4bd78c(_0x2a07af,_0x433055,_0x286019,_0x41c8c3,_0x3a0806){
for(var _0xe1e7db,_0xf95fbb,_0x51bbc3,_0x13ac4c,_0x178da3=_0x433055['createDocumentFragment'](),_0x403d76=[],_0x33a23c=0x0,_0x493bd2=_0x2a07af['length'];
_0x33a23c<_0x493bd2;
_0x33a23c++)if(_0xe1e7db=_0x2a07af[_0x33a23c],_0xe1e7db||0x0===_0xe1e7db)if('object'===_0x160565['type'](_0xe1e7db))_0x160565['merge'](_0x403d76,_0xe1e7db['nodeType']?[_0xe1e7db]:_0xe1e7db);
else if(_0x46ce42['test'](_0xe1e7db)){
_0xf95fbb=_0xf95fbb||_0x178da3['appendChild'](_0x433055['createElement']('div'));
_0x51bbc3=(_0x3538bb['exec'](_0xe1e7db)||['',''])[0x1]['toLowerCase']();
_0x51bbc3=_0x33a843[_0x51bbc3]||_0x33a843['_default'];
_0xf95fbb['innerHTML']=_0x51bbc3[0x1]+_0x160565['htmlPrefilter'](_0xe1e7db)+_0x51bbc3[0x2];
for(_0x51bbc3=_0x51bbc3[0x0];
_0x51bbc3--;
)_0xf95fbb=_0xf95fbb['lastChild'];
_0x160565['merge'](_0x403d76,_0xf95fbb['childNodes']);
_0xf95fbb=_0x178da3['firstChild'];
_0xf95fbb['textContent']='';

}else _0x403d76['push'](_0x433055['createTextNode'](_0xe1e7db));
_0x178da3['textContent']='';
for(_0x33a23c=0x0;
_0xe1e7db=_0x403d76[_0x33a23c++];
)if(_0x41c8c3&&-0x1<_0x160565['inArray'](_0xe1e7db,_0x41c8c3))_0x3a0806&&_0x3a0806['push'](_0xe1e7db);
else if(_0x13ac4c=_0x160565['contains'](_0xe1e7db['ownerDocument'],_0xe1e7db),_0xf95fbb=_0x30f30f(_0x178da3['appendChild'](_0xe1e7db),'script'),_0x13ac4c&&_0x537a2a(_0xf95fbb),_0x286019)for(_0x51bbc3=0x0;
_0xe1e7db=_0xf95fbb[_0x51bbc3++];
)_0x1bc93d['test'](_0xe1e7db['type']||'')&&_0x286019['push'](_0xe1e7db);
return _0x178da3;

}function _0x4e7916(){
return!0x0;

}function _0x543aba(){
return!0x1;

}function _0x566737(){
try{
return _0x1c1c0b['activeElement'];

}catch(_0x4c1414){

}
}function _0x3f1120(_0x1d042c,_0xab3096,_0x447f40,_0x5779e9,_0x226a21,_0xc8f17c){
var _0x73905d,_0x4dba9c;
if('object'==typeof _0xab3096){
'string'!=typeof _0x447f40&&(_0x5779e9=_0x5779e9||_0x447f40,_0x447f40=void 0x0);
for(_0x4dba9c in _0xab3096)_0x3f1120(_0x1d042c,_0x4dba9c,_0x447f40,_0x5779e9,_0xab3096[_0x4dba9c],_0xc8f17c);
return _0x1d042c;

}if(null==_0x5779e9&&null==_0x226a21?(_0x226a21=_0x447f40,_0x5779e9=_0x447f40=void 0x0):null==_0x226a21&&('string'==typeof _0x447f40?(_0x226a21=_0x5779e9,_0x5779e9=void 0x0):(_0x226a21=_0x5779e9,_0x5779e9=_0x447f40,_0x447f40=void 0x0)),!0x1===_0x226a21)_0x226a21=_0x543aba;
else if(!_0x226a21)return _0x1d042c;
return 0x1===_0xc8f17c&&(_0x73905d=_0x226a21,_0x226a21=function(_0xa38f6d){
return _0x160565()['off'](_0xa38f6d),_0x73905d['apply'](this,arguments);

},_0x226a21['guid']=_0x73905d['guid']||(_0x73905d['guid']=_0x160565['guid']++)),_0x1d042c['each'](function(){
_0x160565['event']['add'](this,_0xab3096,_0x226a21,_0x5779e9,_0x447f40);

});

}function _0x2f8df8(_0x419a02,_0x2b1ca9){
return _0x4b27f2(_0x419a02,'table')&&_0x4b27f2(0xb!==_0x2b1ca9['nodeType']?_0x2b1ca9:_0x2b1ca9['firstChild'],'tr')?_0x160565('>tbody',_0x419a02)[0x0]||_0x419a02:_0x419a02;

}function _0x2d1f48(_0x371c8e){
return _0x371c8e['type']=(null!==_0x371c8e['getAttribute']('type'))+'/'+_0x371c8e['type'],_0x371c8e;

}function _0x2ad3c0(_0x1d29ce){
var _0x1d16c2=_0x364733['exec'](_0x1d29ce['type']);
return _0x1d16c2?_0x1d29ce['type']=_0x1d16c2[0x1]:_0x1d29ce['removeAttribute']('type'),_0x1d29ce;

}function _0x3beefc(_0x497478,_0x129fbd){
var _0x5165c6,_0x33dd68,_0x4a58f3,_0x13b6b8,_0x588493,_0xa334ab;
if(0x1===_0x129fbd['nodeType']){
if(_0x48fa92['hasData'](_0x497478)&&(_0x5165c6=_0x48fa92['access'](_0x497478),_0x33dd68=_0x48fa92['set'](_0x129fbd,_0x5165c6),_0xa334ab=_0x5165c6['events']))for(_0x4a58f3 in(delete _0x33dd68['handle'],_0x33dd68['events']={

},_0xa334ab)){
_0x5165c6=0x0;
for(_0x33dd68=_0xa334ab[_0x4a58f3]['length'];
_0x5165c6<_0x33dd68;
_0x5165c6++)_0x160565['event']['add'](_0x129fbd,_0x4a58f3,_0xa334ab[_0x4a58f3][_0x5165c6]);

}_0x11a0b7['hasData'](_0x497478)&&(_0x13b6b8=_0x11a0b7['access'](_0x497478),_0x588493=_0x160565['extend']({

},_0x13b6b8),_0x11a0b7['set'](_0x129fbd,_0x588493));

}
}function _0x1a6da3(_0x1dc013,_0x477e80,_0xe84706,_0x5f1e14){
_0x477e80=_0x29cda1['apply']([],_0x477e80);
var _0x4cb226,_0x1cdc35,_0x1384b8,_0x5c1c29,_0x4a2788=0x0,_0x46e397=_0x1dc013['length'],_0x47bbbd=_0x46e397-0x1,_0x1ed199=_0x477e80[0x0],_0x54f720=_0x160565['isFunction'](_0x1ed199);
if(_0x54f720||0x1<_0x46e397&&'string'==typeof _0x1ed199&&!_0xc72d37['checkClone']&&_0x252c12['test'](_0x1ed199))return _0x1dc013['each'](function(_0x1bacc9){
var _0xd65b55=_0x1dc013['eq'](_0x1bacc9);
_0x54f720&&(_0x477e80[0x0]=_0x1ed199['call'](this,_0x1bacc9,_0xd65b55['html']()));
_0x1a6da3(_0xd65b55,_0x477e80,_0xe84706,_0x5f1e14);

});
if(_0x46e397&&(_0x4cb226=_0x4bd78c(_0x477e80,_0x1dc013[0x0]['ownerDocument'],!0x1,_0x1dc013,_0x5f1e14),_0x1cdc35=_0x4cb226['firstChild'],0x1===_0x4cb226['childNodes']['length']&&(_0x4cb226=_0x1cdc35),_0x1cdc35||_0x5f1e14)){
_0x1cdc35=_0x160565['map'](_0x30f30f(_0x4cb226,'script'),_0x2d1f48);
for(_0x1384b8=_0x1cdc35['length'];
_0x4a2788<_0x46e397;
_0x4a2788++)_0x5c1c29=_0x4cb226,_0x4a2788!==_0x47bbbd&&(_0x5c1c29=_0x160565['clone'](_0x5c1c29,!0x0,!0x0),_0x1384b8&&_0x160565['merge'](_0x1cdc35,_0x30f30f(_0x5c1c29,'script'))),_0xe84706['call'](_0x1dc013[_0x4a2788],_0x5c1c29,_0x4a2788);
if(_0x1384b8){
_0x4cb226=_0x1cdc35[_0x1cdc35['length']-0x1]['ownerDocument'];
_0x160565['map'](_0x1cdc35,_0x2ad3c0);
for(_0x4a2788=0x0;
_0x4a2788<_0x1384b8;
_0x4a2788++)_0x5c1c29=_0x1cdc35[_0x4a2788],_0x1bc93d['test'](_0x5c1c29['type']||'')&&!_0x48fa92['access'](_0x5c1c29,'globalEval')&&_0x160565['contains'](_0x4cb226,_0x5c1c29)&&(_0x5c1c29['src']?_0x160565['_evalUrl']&&_0x160565['_evalUrl'](_0x5c1c29['src']):_0x53f89c(_0x5c1c29['textContent']['replace'](_0x66d30c,''),_0x4cb226));

}
}return _0x1dc013;

}function _0x208e0f(_0xb3ea17,_0x302448,_0x291379){
for(var _0x56d4ed=_0x302448?_0x160565['filter'](_0x302448,_0xb3ea17):_0xb3ea17,_0x480356=0x0;
null!=(_0x302448=_0x56d4ed[_0x480356]);
_0x480356++)_0x291379||0x1!==_0x302448['nodeType']||_0x160565['cleanData'](_0x30f30f(_0x302448)),_0x302448['parentNode']&&(_0x291379&&_0x160565['contains'](_0x302448['ownerDocument'],_0x302448)&&_0x537a2a(_0x30f30f(_0x302448,'script')),_0x302448['parentNode']['removeChild'](_0x302448));
return _0xb3ea17;

}function _0x5208e6(_0x1085f2,_0x3dc488,_0xa1bb8d){
var _0x196dcd,_0x4b48b8,_0x383921,_0x4c22ec,_0x543d68=_0x1085f2['style'];
return _0xa1bb8d=_0xa1bb8d||_0x3cb31d(_0x1085f2),_0xa1bb8d&&(_0x4c22ec=_0xa1bb8d['getPropertyValue'](_0x3dc488)||_0xa1bb8d[_0x3dc488],''!==_0x4c22ec||_0x160565['contains'](_0x1085f2['ownerDocument'],_0x1085f2)||(_0x4c22ec=_0x160565['style'](_0x1085f2,_0x3dc488)),!_0xc72d37['pixelMarginRight']()&&_0x3f9f92['test'](_0x4c22ec)&&_0x2ae64f['test'](_0x3dc488)&&(_0x196dcd=_0x543d68['width'],_0x4b48b8=_0x543d68['minWidth'],_0x383921=_0x543d68['maxWidth'],_0x543d68['minWidth']=_0x543d68['maxWidth']=_0x543d68['width']=_0x4c22ec,_0x4c22ec=_0xa1bb8d['width'],_0x543d68['width']=_0x196dcd,_0x543d68['minWidth']=_0x4b48b8,_0x543d68['maxWidth']=_0x383921)),void 0x0!==_0x4c22ec?_0x4c22ec+'':_0x4c22ec;

}function _0x22c51e(_0x1934af,_0x1a083f){
return{
'get':function(){
return _0x1934af()?void delete this['get']:(this['get']=_0x1a083f)['apply'](this,arguments);

}
};

}function _0x1b28dd(_0x544de5){
var _0x4f5192=_0x160565['cssProps'][_0x544de5];
if(!_0x4f5192){
var _0x4f5192=_0x160565['cssProps'],_0x26a1ff;
_0x273477:if(_0x26a1ff=_0x544de5,!(_0x26a1ff in _0x4eea37)){
for(var _0x29a38f=_0x26a1ff[0x0]['toUpperCase']()+_0x26a1ff['slice'](0x1),_0x57a17b=_0x50de9a['length'];
_0x57a17b--;
)if(_0x26a1ff=_0x50de9a[_0x57a17b]+_0x29a38f,_0x26a1ff in _0x4eea37)break _0x273477;
_0x26a1ff=void 0x0;

}_0x4f5192=_0x4f5192[_0x544de5]=_0x26a1ff||_0x544de5;

}return _0x4f5192;

}function _0x13219d(_0x47b88a,_0x258654,_0x1f5002){
return(_0x47b88a=_0x237df3['exec'](_0x258654))?Math['max'](0x0,_0x47b88a[0x2]-(_0x1f5002||0x0))+(_0x47b88a[0x3]||'px'):_0x258654;

}function _0x30b325(_0x26d853,_0x21e287,_0xfb8a8a,_0x143a5c,_0x170f3d){
var _0x53045c=0x0;
for(_0x21e287=_0xfb8a8a===(_0x143a5c?'border':'content')?0x4:'width'===_0x21e287?0x1:0x0;
0x4>_0x21e287;
_0x21e287+=0x2)'margin'===_0xfb8a8a&&(_0x53045c+=_0x160565['css'](_0x26d853,_0xfb8a8a+_0x1f944c[_0x21e287],!0x0,_0x170f3d)),_0x143a5c?('content'===_0xfb8a8a&&(_0x53045c-=_0x160565['css'](_0x26d853,'padding'+_0x1f944c[_0x21e287],!0x0,_0x170f3d)),'margin'!==_0xfb8a8a&&(_0x53045c-=_0x160565['css'](_0x26d853,'border'+_0x1f944c[_0x21e287]+'Width',!0x0,_0x170f3d))):(_0x53045c+=_0x160565['css'](_0x26d853,'padding'+_0x1f944c[_0x21e287],!0x0,_0x170f3d),'padding'!==_0xfb8a8a&&(_0x53045c+=_0x160565['css'](_0x26d853,'border'+_0x1f944c[_0x21e287]+'Width',!0x0,_0x170f3d)));
return _0x53045c;

}function _0x115e69(_0x4b3f13,_0x8c424a,_0x8471c0){
var _0x278da2,_0x5ebb5b=_0x3cb31d(_0x4b3f13),_0x527ee9=_0x5208e6(_0x4b3f13,_0x8c424a,_0x5ebb5b),_0x3d01b0='border-box'===_0x160565['css'](_0x4b3f13,'boxSizing',!0x1,_0x5ebb5b);
return _0x3f9f92['test'](_0x527ee9)?_0x527ee9:(_0x278da2=_0x3d01b0&&(_0xc72d37['boxSizingReliable']()||_0x527ee9===_0x4b3f13['style'][_0x8c424a]),'auto'===_0x527ee9&&(_0x527ee9=_0x4b3f13['offset'+_0x8c424a[0x0]['toUpperCase']()+_0x8c424a['slice'](0x1)]),_0x527ee9=parseFloat(_0x527ee9)||0x0,_0x527ee9+_0x30b325(_0x4b3f13,_0x8c424a,_0x8471c0||(_0x3d01b0?'border':'content'),_0x278da2,_0x5ebb5b)+'px');

}function _0xb0237e(_0xb37822,_0x56dc33,_0x2222e0,_0x5dc065,_0x3981b8){
return new _0xb0237e['prototype']['init'](_0xb37822,_0x56dc33,_0x2222e0,_0x5dc065,_0x3981b8);

}function _0x37f3ea(){
_0x1cf16a&&(!0x1===_0x1c1c0b['hidden']&&_0x30ceda['requestAnimationFrame']?_0x30ceda['requestAnimationFrame'](_0x37f3ea):_0x30ceda['setTimeout'](_0x37f3ea,_0x160565['fx']['interval']),_0x160565['fx']['tick']());

}function _0xc806ff(){
return _0x30ceda['setTimeout'](function(){
_0x4fb608=void 0x0;

}),_0x4fb608=_0x160565['now']();

}function _0x226a8f(_0x1868ab,_0x564d54){
var _0x4479de,_0x11494a=0x0,_0x458285={
'height':_0x1868ab
};
for(_0x564d54=_0x564d54?0x1:0x0;
0x4>_0x11494a;
_0x11494a+=0x2-_0x564d54)_0x4479de=_0x1f944c[_0x11494a],_0x458285['margin'+_0x4479de]=_0x458285['padding'+_0x4479de]=_0x1868ab;
return _0x564d54&&(_0x458285['opacity']=_0x458285['width']=_0x1868ab),_0x458285;

}function _0x280316(_0x123a70,_0xb9ab56,_0x3d943f){
for(var _0x30f863,_0x3cd57a=(_0xa7156b['tweeners'][_0xb9ab56]||[])['concat'](_0xa7156b['tweeners']['*']),_0x5c50a4=0x0,_0x584df9=_0x3cd57a['length'];
_0x5c50a4<_0x584df9;
_0x5c50a4++)if(_0x30f863=_0x3cd57a[_0x5c50a4]['call'](_0x3d943f,_0xb9ab56,_0x123a70))return _0x30f863;

}function _0xa7156b(_0x2b2b3a,_0x324ac9,_0x23a096){
var _0x41ca02,_0x46a3e7,_0xca70d1=0x0,_0x1d5d13=_0xa7156b['prefilters']['length'],_0x3a0d3f=_0x160565['Deferred']()['always'](function(){
delete _0x1586ef['elem'];

}),_0x1586ef=function(){
if(_0x46a3e7)return!0x1;
for(var _0x49e5e0=_0x4fb608||_0xc806ff(),_0x49e5e0=Math['max'](0x0,_0x215171['startTime']+_0x215171['duration']-_0x49e5e0),_0x26aea7=0x1-(_0x49e5e0/_0x215171['duration']||0x0),_0x412aff=0x0,_0x1fc25f=_0x215171['tweens']['length'];
_0x412aff<_0x1fc25f;
_0x412aff++)_0x215171['tweens'][_0x412aff]['run'](_0x26aea7);
return _0x3a0d3f['notifyWith'](_0x2b2b3a,[_0x215171,_0x26aea7,_0x49e5e0]),0x1>_0x26aea7&&_0x1fc25f?_0x49e5e0:(_0x1fc25f||_0x3a0d3f['notifyWith'](_0x2b2b3a,[_0x215171,0x1,0x0]),_0x3a0d3f['resolveWith'](_0x2b2b3a,[_0x215171]),!0x1);

},_0x215171=_0x3a0d3f['promise']({
'elem':_0x2b2b3a,'props':_0x160565['extend']({

},_0x324ac9),'opts':_0x160565['extend'](!0x0,{
'specialEasing':{

},'easing':_0x160565['easing']['_default']
},_0x23a096),'originalProperties':_0x324ac9,'originalOptions':_0x23a096,'startTime':_0x4fb608||_0xc806ff(),'duration':_0x23a096['duration'],'tweens':[],'createTween':function(_0x4d8958,_0x48028f){
var _0xe25449=_0x160565['Tween'](_0x2b2b3a,_0x215171['opts'],_0x4d8958,_0x48028f,_0x215171['opts']['specialEasing'][_0x4d8958]||_0x215171['opts']['easing']);
return _0x215171['tweens']['push'](_0xe25449),_0xe25449;

},'stop':function(_0x558d17){
var _0x8320d6=0x0,_0x5a89a2=_0x558d17?_0x215171['tweens']['length']:0x0;
if(_0x46a3e7)return this;
for(_0x46a3e7=!0x0;
_0x8320d6<_0x5a89a2;
_0x8320d6++)_0x215171['tweens'][_0x8320d6]['run'](0x1);
return _0x558d17?(_0x3a0d3f['notifyWith'](_0x2b2b3a,[_0x215171,0x1,0x0]),_0x3a0d3f['resolveWith'](_0x2b2b3a,[_0x215171,_0x558d17])):_0x3a0d3f['rejectWith'](_0x2b2b3a,[_0x215171,_0x558d17]),this;

}
});
_0x324ac9=_0x215171['props'];
_0x23a096=_0x215171['opts']['specialEasing'];
var _0x1f556c,_0x2f30db,_0xf289b2,_0x480f2d;
for(_0x41ca02 in _0x324ac9)if(_0x1f556c=_0x160565['camelCase'](_0x41ca02),_0x2f30db=_0x23a096[_0x1f556c],_0xf289b2=_0x324ac9[_0x41ca02],Array['isArray'](_0xf289b2)&&(_0x2f30db=_0xf289b2[0x1],_0xf289b2=_0x324ac9[_0x41ca02]=_0xf289b2[0x0]),_0x41ca02!==_0x1f556c&&(_0x324ac9[_0x1f556c]=_0xf289b2,delete _0x324ac9[_0x41ca02]),_0x480f2d=_0x160565['cssHooks'][_0x1f556c],_0x480f2d&&'expand'in _0x480f2d)for(_0x41ca02 in(_0xf289b2=_0x480f2d['expand'](_0xf289b2),delete _0x324ac9[_0x1f556c],_0xf289b2))_0x41ca02 in _0x324ac9||(_0x324ac9[_0x41ca02]=_0xf289b2[_0x41ca02],_0x23a096[_0x41ca02]=_0x2f30db);
else _0x23a096[_0x1f556c]=_0x2f30db;
for(;
_0xca70d1<_0x1d5d13;
_0xca70d1++)if(_0x41ca02=_0xa7156b['prefilters'][_0xca70d1]['call'](_0x215171,_0x2b2b3a,_0x324ac9,_0x215171['opts']))return _0x160565['isFunction'](_0x41ca02['stop'])&&(_0x160565['_queueHooks'](_0x215171['elem'],_0x215171['opts']['queue'])['stop']=_0x160565['proxy'](_0x41ca02['stop'],_0x41ca02)),_0x41ca02;
return _0x160565['map'](_0x324ac9,_0x280316,_0x215171),_0x160565['isFunction'](_0x215171['opts']['start'])&&_0x215171['opts']['start']['call'](_0x2b2b3a,_0x215171),_0x215171['progress'](_0x215171['opts']['progress'])['done'](_0x215171['opts']['done'],_0x215171['opts']['complete'])['fail'](_0x215171['opts']['fail'])['always'](_0x215171['opts']['always']),_0x160565['fx']['timer'](_0x160565['extend'](_0x1586ef,{
'elem':_0x2b2b3a,'anim':_0x215171,'queue':_0x215171['opts']['queue']
})),_0x215171;

}function _0x1bf5c7(_0x43e999){
return(_0x43e999['match'](_0x25db19)||[])['join']('\x20');

}function _0x39f765(_0x578c91){
return _0x578c91['getAttribute']&&_0x578c91['getAttribute']('class')||'';

}function _0x445ebe(_0x5bcf58,_0x222e1e,_0x3932ba,_0x484cd0){
var _0x3f87cd;
if(Array['isArray'](_0x222e1e))_0x160565['each'](_0x222e1e,function(_0x4d6a59,_0x269d4b){
_0x3932ba||_0x43b8c6['test'](_0x5bcf58)?_0x484cd0(_0x5bcf58,_0x269d4b):_0x445ebe(_0x5bcf58+'['+('object'==typeof _0x269d4b&&null!=_0x269d4b?_0x4d6a59:'')+']',_0x269d4b,_0x3932ba,_0x484cd0);

});
else if(_0x3932ba||'object'!==_0x160565['type'](_0x222e1e))_0x484cd0(_0x5bcf58,_0x222e1e);
else for(_0x3f87cd in _0x222e1e)_0x445ebe(_0x5bcf58+'['+_0x3f87cd+']',_0x222e1e[_0x3f87cd],_0x3932ba,_0x484cd0);

}function _0x43a42e(_0x5e3897){
return function(_0x3b90fa,_0x10c2f8){
'string'!=typeof _0x3b90fa&&(_0x10c2f8=_0x3b90fa,_0x3b90fa='*');
var _0x5bd324,_0x1c74b5=0x0,_0x170972=_0x3b90fa['toLowerCase']()['match'](_0x25db19)||[];
if(_0x160565['isFunction'](_0x10c2f8))for(;
_0x5bd324=_0x170972[_0x1c74b5++];
)'+'===_0x5bd324[0x0]?(_0x5bd324=_0x5bd324['slice'](0x1)||'*',(_0x5e3897[_0x5bd324]=_0x5e3897[_0x5bd324]||[])['unshift'](_0x10c2f8)):(_0x5e3897[_0x5bd324]=_0x5e3897[_0x5bd324]||[])['push'](_0x10c2f8);

};

}function _0x377249(_0x2604a6,_0x2c6988,_0x3cac03,_0x413e2f){
function _0x14bc34(_0x4dcc7b){
var _0x29be84;
return _0x5704df[_0x4dcc7b]=!0x0,_0x160565['each'](_0x2604a6[_0x4dcc7b]||[],function(_0x43d410,_0x5ee6de){
var _0x3cc0ce=_0x5ee6de(_0x2c6988,_0x3cac03,_0x413e2f);
return'string'!=typeof _0x3cc0ce||_0xc211a2||_0x5704df[_0x3cc0ce]?_0xc211a2?!(_0x29be84=_0x3cc0ce):void 0x0:(_0x2c6988['dataTypes']['unshift'](_0x3cc0ce),_0x14bc34(_0x3cc0ce),!0x1);

}),_0x29be84;

}var _0x5704df={

},_0xc211a2=_0x2604a6===_0x2d3218;
return _0x14bc34(_0x2c6988['dataTypes'][0x0])||!_0x5704df['*']&&_0x14bc34('*');

}function _0x254b8a(_0x18d018,_0x3efac1){
var _0x5898dd,_0xd2eb1c,_0x48b188=_0x160565['ajaxSettings']['flatOptions']||{

};
for(_0x5898dd in _0x3efac1)void 0x0!==_0x3efac1[_0x5898dd]&&((_0x48b188[_0x5898dd]?_0x18d018:_0xd2eb1c||(_0xd2eb1c={

}))[_0x5898dd]=_0x3efac1[_0x5898dd]);
return _0xd2eb1c&&_0x160565['extend'](!0x0,_0x18d018,_0xd2eb1c),_0x18d018;

}var _0x2ff6a6=[],_0x1c1c0b=_0x30ceda['document'],_0x536cf9=Object['getPrototypeOf'],_0x1b8432=_0x2ff6a6['slice'],_0x29cda1=_0x2ff6a6['concat'],_0x5d3f37=_0x2ff6a6['push'],_0x225937=_0x2ff6a6['indexOf'],_0x28bfc5={

},_0x508e46=_0x28bfc5['toString'],_0xe53e0f=_0x28bfc5['hasOwnProperty'],_0x5d3699=_0xe53e0f['toString'],_0x1e408f=_0x5d3699['call'](Object),_0xc72d37={

},_0x160565=function(_0x367b67,_0x27fca0){
return new _0x160565['fn']['init'](_0x367b67,_0x27fca0);

},_0x2592b8=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x248e96=/^-ms-/,_0xaeaa07=/-([a-z])/g,_0x46e8f2=function(_0x5b705f,_0x212aa5){
return _0x212aa5['toUpperCase']();

};
_0x160565['fn']=_0x160565['prototype']={
'jquery':'3.2.1','constructor':_0x160565,'length':0x0,'toArray':function(){
return _0x1b8432['call'](this);

},'get':function(_0x4cb31b){
return null==_0x4cb31b?_0x1b8432['call'](this):0x0>_0x4cb31b?this[_0x4cb31b+this['length']]:this[_0x4cb31b];

},'pushStack':function(_0x5370cb){
_0x5370cb=_0x160565['merge'](this['constructor'](),_0x5370cb);
return _0x5370cb['prevObject']=this,_0x5370cb;

},'each':function(_0x1fce1b){
return _0x160565['each'](this,_0x1fce1b);

},'map':function(_0x4ed0e6){
return this['pushStack'](_0x160565['map'](this,function(_0x3a2bcd,_0x53b7e3){
return _0x4ed0e6['call'](_0x3a2bcd,_0x53b7e3,_0x3a2bcd);

}));

},'slice':function(){
return this['pushStack'](_0x1b8432['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x1ab5ea){
var _0x3b1175=this['length'];
_0x1ab5ea=+_0x1ab5ea+(0x0>_0x1ab5ea?_0x3b1175:0x0);
return this['pushStack'](0x0<=_0x1ab5ea&&_0x1ab5ea<_0x3b1175?[this[_0x1ab5ea]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x5d3f37,'sort':_0x2ff6a6['sort'],'splice':_0x2ff6a6['splice']
};
_0x160565['extend']=_0x160565['fn']['extend']=function(){
var _0x21763b,_0x2b158c,_0x2847a0,_0x3e0edd,_0x13e914,_0x32f23d,_0x16266e=arguments[0x0]||{

},_0x22057b=0x1,_0x1ba352=arguments['length'],_0x59fead=!0x1;
'boolean'==typeof _0x16266e&&(_0x59fead=_0x16266e,_0x16266e=arguments[_0x22057b]||{

},_0x22057b++);
'object'==typeof _0x16266e||_0x160565['isFunction'](_0x16266e)||(_0x16266e={

});
for(_0x22057b===_0x1ba352&&(_0x16266e=this,_0x22057b--);
_0x22057b<_0x1ba352;
_0x22057b++)if(null!=(_0x21763b=arguments[_0x22057b]))for(_0x2b158c in _0x21763b)_0x2847a0=_0x16266e[_0x2b158c],_0x3e0edd=_0x21763b[_0x2b158c],_0x16266e!==_0x3e0edd&&(_0x59fead&&_0x3e0edd&&(_0x160565['isPlainObject'](_0x3e0edd)||(_0x13e914=Array['isArray'](_0x3e0edd)))?(_0x13e914?(_0x13e914=!0x1,_0x32f23d=_0x2847a0&&Array['isArray'](_0x2847a0)?_0x2847a0:[]):_0x32f23d=_0x2847a0&&_0x160565['isPlainObject'](_0x2847a0)?_0x2847a0:{

},_0x16266e[_0x2b158c]=_0x160565['extend'](_0x59fead,_0x32f23d,_0x3e0edd)):void 0x0!==_0x3e0edd&&(_0x16266e[_0x2b158c]=_0x3e0edd));
return _0x16266e;

};
_0x160565['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x289615){
throw Error(_0x289615);

},'noop':function(){

},'isFunction':function(_0x431be0){
return'function'===_0x160565['type'](_0x431be0);

},'isWindow':function(_0x27fd26){
return null!=_0x27fd26&&_0x27fd26===_0x27fd26['window'];

},'isNumeric':function(_0x5f3c2a){
var _0x256452=_0x160565['type'](_0x5f3c2a);
return('number'===_0x256452||'string'===_0x256452)&&!isNaN(_0x5f3c2a-parseFloat(_0x5f3c2a));

},'isPlainObject':function(_0x36dce3){
var _0x14d09e,_0x51e86a;
return!(!_0x36dce3||'[object\x20Object]'!==_0x508e46['call'](_0x36dce3))&&(!(_0x14d09e=_0x536cf9(_0x36dce3))||(_0x51e86a=_0xe53e0f['call'](_0x14d09e,'constructor')&&_0x14d09e['constructor'],'function'==typeof _0x51e86a&&_0x5d3699['call'](_0x51e86a)===_0x1e408f));

},'isEmptyObject':function(_0x402547){
for(var _0x7ba969 in _0x402547)return!0x1;
return!0x0;

},'type':function(_0x1d19e3){
return null==_0x1d19e3?_0x1d19e3+'':'object'==typeof _0x1d19e3||'function'==typeof _0x1d19e3?_0x28bfc5[_0x508e46['call'](_0x1d19e3)]||'object':typeof _0x1d19e3;

},'globalEval':function(_0x42b7fe){
_0x53f89c(_0x42b7fe);

},'camelCase':function(_0x4555fe){
return _0x4555fe['replace'](_0x248e96,'ms-')['replace'](_0xaeaa07,_0x46e8f2);

},'each':function(_0xe54ea8,_0x42b382){
var _0x2f5a4e,_0x251925=0x0;
if(_0x39bd9f(_0xe54ea8))for(_0x2f5a4e=_0xe54ea8['length'];
_0x251925<_0x2f5a4e&&!0x1!==_0x42b382['call'](_0xe54ea8[_0x251925],_0x251925,_0xe54ea8[_0x251925]);
_0x251925++);
else for(_0x251925 in _0xe54ea8)if(!0x1===_0x42b382['call'](_0xe54ea8[_0x251925],_0x251925,_0xe54ea8[_0x251925]))break;
return _0xe54ea8;

},'trim':function(_0x24d0d8){
return null==_0x24d0d8?'':(_0x24d0d8+'')['replace'](_0x2592b8,'');

},'makeArray':function(_0x1e64de,_0x46a4a1){
var _0x3f3909=_0x46a4a1||[];
return null!=_0x1e64de&&(_0x39bd9f(Object(_0x1e64de))?_0x160565['merge'](_0x3f3909,'string'==typeof _0x1e64de?[_0x1e64de]:_0x1e64de):_0x5d3f37['call'](_0x3f3909,_0x1e64de)),_0x3f3909;

},'inArray':function(_0x2d8785,_0x131e6f,_0x1985a6){
return null==_0x131e6f?-0x1:_0x225937['call'](_0x131e6f,_0x2d8785,_0x1985a6);

},'merge':function(_0x4ea7fe,_0x515c46){
for(var _0x3849c1=+_0x515c46['length'],_0x370e82=0x0,_0x1e473d=_0x4ea7fe['length'];
_0x370e82<_0x3849c1;
_0x370e82++)_0x4ea7fe[_0x1e473d++]=_0x515c46[_0x370e82];
return _0x4ea7fe['length']=_0x1e473d,_0x4ea7fe;

},'grep':function(_0xd1a7ec,_0x5a0c82,_0x142a37){
for(var _0x53b350=[],_0xed31ac=0x0,_0xba0a1c=_0xd1a7ec['length'],_0x103894=!_0x142a37;
_0xed31ac<_0xba0a1c;
_0xed31ac++)_0x142a37=!_0x5a0c82(_0xd1a7ec[_0xed31ac],_0xed31ac),_0x142a37!==_0x103894&&_0x53b350['push'](_0xd1a7ec[_0xed31ac]);
return _0x53b350;

},'map':function(_0x3d050f,_0x5b06f3,_0x3fa519){
var _0x101e90,_0x21fab0,_0xc744be=0x0,_0x1cea2d=[];
if(_0x39bd9f(_0x3d050f))for(_0x101e90=_0x3d050f['length'];
_0xc744be<_0x101e90;
_0xc744be++)_0x21fab0=_0x5b06f3(_0x3d050f[_0xc744be],_0xc744be,_0x3fa519),null!=_0x21fab0&&_0x1cea2d['push'](_0x21fab0);
else for(_0xc744be in _0x3d050f)_0x21fab0=_0x5b06f3(_0x3d050f[_0xc744be],_0xc744be,_0x3fa519),null!=_0x21fab0&&_0x1cea2d['push'](_0x21fab0);
return _0x29cda1['apply']([],_0x1cea2d);

},'guid':0x1,'proxy':function(_0x57cd65,_0x315c82){
var _0x4baf6e,_0x17c110,_0x221037;
if('string'==typeof _0x315c82&&(_0x4baf6e=_0x57cd65[_0x315c82],_0x315c82=_0x57cd65,_0x57cd65=_0x4baf6e),_0x160565['isFunction'](_0x57cd65))return _0x17c110=_0x1b8432['call'](arguments,0x2),_0x221037=function(){
return _0x57cd65['apply'](_0x315c82||this,_0x17c110['concat'](_0x1b8432['call'](arguments)));

},_0x221037['guid']=_0x57cd65['guid']=_0x57cd65['guid']||_0x160565['guid']++,_0x221037;

},'now':Date['now'],'support':_0xc72d37
});
'function'==typeof Symbol&&(_0x160565['fn'][Symbol['iterator']]=_0x2ff6a6[Symbol['iterator']]);
_0x160565['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x2cbfd9,_0x290fd5){
_0x28bfc5['[object\x20'+_0x290fd5+']']=_0x290fd5['toLowerCase']();

});
var _0x5f2bd6,_0x1160f4=_0x30ceda,_0x2796a9=function(_0x4076ca,_0x2c76e9,_0x44b62d,_0x3af5f5){
var _0xf470fc,_0x177998,_0x30f29,_0x5b3add,_0x48c79d,_0x2d1390=_0x2c76e9&&_0x2c76e9['ownerDocument'],_0x4550bc=_0x2c76e9?_0x2c76e9['nodeType']:0x9;
if(_0x44b62d=_0x44b62d||[],'string'!=typeof _0x4076ca||!_0x4076ca||0x1!==_0x4550bc&&0x9!==_0x4550bc&&0xb!==_0x4550bc)return _0x44b62d;
if(!_0x3af5f5&&((_0x2c76e9?_0x2c76e9['ownerDocument']||_0x2c76e9:_0x2f37db)!==_0x4dfcd6&&_0x31ec2f(_0x2c76e9),_0x2c76e9=_0x2c76e9||_0x4dfcd6,_0x4b3d7b)){
if(0xb!==_0x4550bc&&(_0x5b3add=_0x55c605['exec'](_0x4076ca)))if(_0xf470fc=_0x5b3add[0x1])if(0x9===_0x4550bc){
if(!(_0x177998=_0x2c76e9['getElementById'](_0xf470fc)))return _0x44b62d;
if(_0x177998['id']===_0xf470fc)return _0x44b62d['push'](_0x177998),_0x44b62d;

}else{
if(_0x2d1390&&(_0x177998=_0x2d1390['getElementById'](_0xf470fc))&&_0x29d5ec(_0x2c76e9,_0x177998)&&_0x177998['id']===_0xf470fc)return _0x44b62d['push'](_0x177998),_0x44b62d;

}else{
if(_0x5b3add[0x2])return _0x366f63['apply'](_0x44b62d,_0x2c76e9['getElementsByTagName'](_0x4076ca)),_0x44b62d;
if((_0xf470fc=_0x5b3add[0x3])&&_0x233e61['getElementsByClassName']&&_0x2c76e9['getElementsByClassName'])return _0x366f63['apply'](_0x44b62d,_0x2c76e9['getElementsByClassName'](_0xf470fc)),_0x44b62d;

}if(_0x233e61['qsa']&&!_0xe8c65c[_0x4076ca+'\x20']&&(!_0x1af178||!_0x1af178['test'](_0x4076ca))){
if(0x1!==_0x4550bc)_0x2d1390=_0x2c76e9,_0x48c79d=_0x4076ca;
else if('object'!==_0x2c76e9['nodeName']['toLowerCase']()){
(_0x30f29=_0x2c76e9['getAttribute']('id'))?_0x30f29=_0x30f29['replace'](_0x303077,_0x3be1aa):_0x2c76e9['setAttribute']('id',_0x30f29=_0x5f59e7);
_0x177998=_0x488824(_0x4076ca);
for(_0xf470fc=_0x177998['length'];
_0xf470fc--;
)_0x177998[_0xf470fc]='#'+_0x30f29+'\x20'+_0x109acd(_0x177998[_0xf470fc]);
_0x48c79d=_0x177998['join'](',');
_0x2d1390=_0x731fbd['test'](_0x4076ca)&&_0x107073(_0x2c76e9['parentNode'])||_0x2c76e9;

}if(_0x48c79d)try{
return _0x366f63['apply'](_0x44b62d,_0x2d1390['querySelectorAll'](_0x48c79d)),_0x44b62d;

}catch(_0x46aa3b){

}finally{
_0x30f29===_0x5f59e7&&_0x2c76e9['removeAttribute']('id');

}
}
}return _0x2b2d56(_0x4076ca['replace'](_0x1b07d5,'$1'),_0x2c76e9,_0x44b62d,_0x3af5f5);

},_0xedf04f=function(){
function _0x17d993(_0x5004ec,_0x591957){
return _0x4a235e['push'](_0x5004ec+'\x20')>_0x2db3da['cacheLength']&&delete _0x17d993[_0x4a235e['shift']()],_0x17d993[_0x5004ec+'\x20']=_0x591957;

}var _0x4a235e=[];
return _0x17d993;

},_0x51e2c1=function(_0x37c0e1){
return _0x37c0e1[_0x5f59e7]=!0x0,_0x37c0e1;

},_0x71454e=function(_0x4dc67a){
var _0x1ecf0c=_0x4dfcd6['createElement']('fieldset');
try{
return!!_0x4dc67a(_0x1ecf0c);

}catch(_0x223dee){
return!0x1;

}finally{
_0x1ecf0c['parentNode']&&_0x1ecf0c['parentNode']['removeChild'](_0x1ecf0c);

}
},_0x11a7cb=function(_0x48a4e8,_0x329691){
for(var _0x2de5f0=_0x48a4e8['split']('|'),_0x576927=_0x2de5f0['length'];
_0x576927--;
)_0x2db3da['attrHandle'][_0x2de5f0[_0x576927]]=_0x329691;

},_0x503a26=function(_0x3ff0ff,_0x4e099f){
var _0x3457e8=_0x4e099f&&_0x3ff0ff,_0x626976=_0x3457e8&&0x1===_0x3ff0ff['nodeType']&&0x1===_0x4e099f['nodeType']&&_0x3ff0ff['sourceIndex']-_0x4e099f['sourceIndex'];
if(_0x626976)return _0x626976;
if(_0x3457e8)for(;
_0x3457e8=_0x3457e8['nextSibling'];
)if(_0x3457e8===_0x4e099f)return-0x1;
return _0x3ff0ff?0x1:-0x1;

},_0x85db0e=function(_0x8469fb){
return function(_0x17c70e){
return'input'===_0x17c70e['nodeName']['toLowerCase']()&&_0x17c70e['type']===_0x8469fb;

};

},_0x14bd0a=function(_0xb9a921){
return function(_0x350da2){
var _0x5e3c38=_0x350da2['nodeName']['toLowerCase']();
return('input'===_0x5e3c38||'button'===_0x5e3c38)&&_0x350da2['type']===_0xb9a921;

};

},_0xa661ef=function(_0x1c8859){
return function(_0x54722c){
return'form'in _0x54722c?_0x54722c['parentNode']&&!0x1===_0x54722c['disabled']?'label'in _0x54722c?'label'in _0x54722c['parentNode']?_0x54722c['parentNode']['disabled']===_0x1c8859:_0x54722c['disabled']===_0x1c8859:_0x54722c['isDisabled']===_0x1c8859||_0x54722c['isDisabled']!==!_0x1c8859&&_0x48866e(_0x54722c)===_0x1c8859:_0x54722c['disabled']===_0x1c8859:'label'in _0x54722c&&_0x54722c['disabled']===_0x1c8859;

};

},_0x50fa97=function(_0x10d0c8){
return _0x51e2c1(function(_0x35326a){
return _0x35326a=+_0x35326a,_0x51e2c1(function(_0x28d4ab,_0x417fdd){
for(var _0x40ecd1,_0x959135=_0x10d0c8([],_0x28d4ab['length'],_0x35326a),_0x168823=_0x959135['length'];
_0x168823--;
)_0x28d4ab[_0x40ecd1=_0x959135[_0x168823]]&&(_0x28d4ab[_0x40ecd1]=!(_0x417fdd[_0x40ecd1]=_0x28d4ab[_0x40ecd1]));

});

});

},_0x107073=function(_0x23ea9a){
return _0x23ea9a&&'undefined'!=typeof _0x23ea9a['getElementsByTagName']&&_0x23ea9a;

},_0xeaee17=function(){

},_0x109acd=function(_0x3f2e40){
for(var _0x3c8ead=0x0,_0x590c91=_0x3f2e40['length'],_0x30b21d='';
_0x3c8ead<_0x590c91;
_0x3c8ead++)_0x30b21d+=_0x3f2e40[_0x3c8ead]['value'];
return _0x30b21d;

},_0x3e35d8=function(_0x51a920,_0x3b30bb,_0x34c59a){
var _0x3f062e=_0x3b30bb['dir'],_0x5a05c9=_0x3b30bb['next'],_0x2f6cf5=_0x5a05c9||_0x3f062e,_0x14dd91=_0x34c59a&&'parentNode'===_0x2f6cf5,_0x58390f=_0x5ea0dd++;
return _0x3b30bb['first']?function(_0x144f0c,_0x329050,_0x2dbdcb){
for(;
_0x144f0c=_0x144f0c[_0x3f062e];
)if(0x1===_0x144f0c['nodeType']||_0x14dd91)return _0x51a920(_0x144f0c,_0x329050,_0x2dbdcb);
return!0x1;

}:function(_0x3106f0,_0x506060,_0x327611){
var _0x14d3ca,_0x1bc2f4,_0x3d7bdd,_0x443b34=[_0x5834d1,_0x58390f];
if(_0x327611)for(;
_0x3106f0=_0x3106f0[_0x3f062e];
){
if((0x1===_0x3106f0['nodeType']||_0x14dd91)&&_0x51a920(_0x3106f0,_0x506060,_0x327611))return!0x0;

}else for(;
_0x3106f0=_0x3106f0[_0x3f062e];
)if(0x1===_0x3106f0['nodeType']||_0x14dd91)if(_0x3d7bdd=_0x3106f0[_0x5f59e7]||(_0x3106f0[_0x5f59e7]={

}),_0x1bc2f4=_0x3d7bdd[_0x3106f0['uniqueID']]||(_0x3d7bdd[_0x3106f0['uniqueID']]={

}),_0x5a05c9&&_0x5a05c9===_0x3106f0['nodeName']['toLowerCase']())_0x3106f0=_0x3106f0[_0x3f062e]||_0x3106f0;
else{
if((_0x14d3ca=_0x1bc2f4[_0x2f6cf5])&&_0x14d3ca[0x0]===_0x5834d1&&_0x14d3ca[0x1]===_0x58390f)return _0x443b34[0x2]=_0x14d3ca[0x2];
if(_0x1bc2f4[_0x2f6cf5]=_0x443b34,_0x443b34[0x2]=_0x51a920(_0x3106f0,_0x506060,_0x327611))return!0x0;

}return!0x1;

};

},_0x207ee7=function(_0x4d3a6a){
return 0x1<_0x4d3a6a['length']?function(_0x3d9dad,_0x7c458e,_0x462deb){
for(var _0x4c0772=_0x4d3a6a['length'];
_0x4c0772--;
)if(!_0x4d3a6a[_0x4c0772](_0x3d9dad,_0x7c458e,_0x462deb))return!0x1;
return!0x0;

}:_0x4d3a6a[0x0];

},_0x15da1d=function(_0x2cd7c9,_0x1424c9,_0x433ebd,_0x34552b,_0x45af6b){
for(var _0x2b5187,_0x5606f0=[],_0x4a73e8=0x0,_0x2e69dc=_0x2cd7c9['length'],_0x33bc70=null!=_0x1424c9;
_0x4a73e8<_0x2e69dc;
_0x4a73e8++)(_0x2b5187=_0x2cd7c9[_0x4a73e8])&&(_0x433ebd&&!_0x433ebd(_0x2b5187,_0x34552b,_0x45af6b)||(_0x5606f0['push'](_0x2b5187),_0x33bc70&&_0x1424c9['push'](_0x4a73e8)));
return _0x5606f0;

},_0x46347f=function(_0x2645cf,_0x2acb56,_0x450400,_0x7b109f,_0x2be4f9,_0x344bd2){
return _0x7b109f&&!_0x7b109f[_0x5f59e7]&&(_0x7b109f=_0x46347f(_0x7b109f)),_0x2be4f9&&!_0x2be4f9[_0x5f59e7]&&(_0x2be4f9=_0x46347f(_0x2be4f9,_0x344bd2)),_0x51e2c1(function(_0x25cf42,_0x3daa38,_0x431721,_0x30bbb1){
var _0x5ea7ab,_0x52103c,_0x749c20=[],_0x1cb4ea=[],_0x869849=_0x3daa38['length'],_0x109827;
if(!(_0x109827=_0x25cf42)){
_0x109827=_0x2acb56||'*';
for(var _0x313388=_0x431721['nodeType']?[_0x431721]:_0x431721,_0x331136=[],_0x3d7f25=0x0,_0x2ba7a6=_0x313388['length'];
_0x3d7f25<_0x2ba7a6;
_0x3d7f25++)_0x2796a9(_0x109827,_0x313388[_0x3d7f25],_0x331136);
_0x109827=_0x331136;

}_0x109827=!_0x2645cf||!_0x25cf42&&_0x2acb56?_0x109827:_0x15da1d(_0x109827,_0x749c20,_0x2645cf,_0x431721,_0x30bbb1);
_0x313388=_0x450400?_0x2be4f9||(_0x25cf42?_0x2645cf:_0x869849||_0x7b109f)?[]:_0x3daa38:_0x109827;
if(_0x450400&&_0x450400(_0x109827,_0x313388,_0x431721,_0x30bbb1),_0x7b109f){
_0x5ea7ab=_0x15da1d(_0x313388,_0x1cb4ea);
_0x7b109f(_0x5ea7ab,[],_0x431721,_0x30bbb1);
for(_0x431721=_0x5ea7ab['length'];
_0x431721--;
)(_0x52103c=_0x5ea7ab[_0x431721])&&(_0x313388[_0x1cb4ea[_0x431721]]=!(_0x109827[_0x1cb4ea[_0x431721]]=_0x52103c));

}if(_0x25cf42){
if(_0x2be4f9||_0x2645cf){
if(_0x2be4f9){
_0x5ea7ab=[];
for(_0x431721=_0x313388['length'];
_0x431721--;
)(_0x52103c=_0x313388[_0x431721])&&_0x5ea7ab['push'](_0x109827[_0x431721]=_0x52103c);
_0x2be4f9(null,_0x313388=[],_0x5ea7ab,_0x30bbb1);

}for(_0x431721=_0x313388['length'];
_0x431721--;
)(_0x52103c=_0x313388[_0x431721])&&-0x1<(_0x5ea7ab=_0x2be4f9?_0x466b1a(_0x25cf42,_0x52103c):_0x749c20[_0x431721])&&(_0x25cf42[_0x5ea7ab]=!(_0x3daa38[_0x5ea7ab]=_0x52103c));

}
}else _0x313388=_0x15da1d(_0x313388===_0x3daa38?_0x313388['splice'](_0x869849,_0x313388['length']):_0x313388),_0x2be4f9?_0x2be4f9(null,_0x3daa38,_0x313388,_0x30bbb1):_0x366f63['apply'](_0x3daa38,_0x313388);

});

},_0x4b1bf9=function(_0x4f47e9){
var _0x3e41b6,_0x11489b,_0x5f3aee,_0x1af308=_0x4f47e9['length'],_0xcfc8d8=_0x2db3da['relative'][_0x4f47e9[0x0]['type']];
_0x11489b=_0xcfc8d8||_0x2db3da['relative']['\x20'];
for(var _0x8f7188=_0xcfc8d8?0x1:0x0,_0x4da1a4=_0x3e35d8(function(_0x31f057){
return _0x31f057===_0x3e41b6;

},_0x11489b,!0x0),_0xe2d4c0=_0x3e35d8(function(_0xf09650){
return-0x1<_0x466b1a(_0x3e41b6,_0xf09650);

},_0x11489b,!0x0),_0x4d7894=[function(_0x56b0e0,_0x236f49,_0x605265){
_0x56b0e0=!_0xcfc8d8&&(_0x605265||_0x236f49!==_0x166b92)||((_0x3e41b6=_0x236f49)['nodeType']?_0x4da1a4(_0x56b0e0,_0x236f49,_0x605265):_0xe2d4c0(_0x56b0e0,_0x236f49,_0x605265));
return _0x3e41b6=null,_0x56b0e0;

}];
_0x8f7188<_0x1af308;
_0x8f7188++)if(_0x11489b=_0x2db3da['relative'][_0x4f47e9[_0x8f7188]['type']])_0x4d7894=[_0x3e35d8(_0x207ee7(_0x4d7894),_0x11489b)];
else{
if(_0x11489b=_0x2db3da['filter'][_0x4f47e9[_0x8f7188]['type']]['apply'](null,_0x4f47e9[_0x8f7188]['matches']),_0x11489b[_0x5f59e7]){
for(_0x5f3aee=++_0x8f7188;
_0x5f3aee<_0x1af308&&!_0x2db3da['relative'][_0x4f47e9[_0x5f3aee]['type']];
_0x5f3aee++);
return _0x46347f(0x1<_0x8f7188&&_0x207ee7(_0x4d7894),0x1<_0x8f7188&&_0x109acd(_0x4f47e9['slice'](0x0,_0x8f7188-0x1)['concat']({
'value':'\x20'===_0x4f47e9[_0x8f7188-0x2]['type']?'*':''
}))['replace'](_0x1b07d5,'$1'),_0x11489b,_0x8f7188<_0x5f3aee&&_0x4b1bf9(_0x4f47e9['slice'](_0x8f7188,_0x5f3aee)),_0x5f3aee<_0x1af308&&_0x4b1bf9(_0x4f47e9=_0x4f47e9['slice'](_0x5f3aee)),_0x5f3aee<_0x1af308&&_0x109acd(_0x4f47e9));

}_0x4d7894['push'](_0x11489b);

}return _0x207ee7(_0x4d7894);

},_0x3859b5,_0x233e61,_0x2db3da,_0x4986dc,_0x1a66d0,_0x488824,_0x28ce62,_0x2b2d56,_0x166b92,_0x11c7d5,_0x2edd26,_0x31ec2f,_0x4dfcd6,_0x5afbf1,_0x4b3d7b,_0x1af178,_0x4abbd0,_0x137ab8,_0x29d5ec,_0x5f59e7='sizzle'+0x1*new Date(),_0x2f37db=_0x1160f4['document'],_0x5834d1=0x0,_0x5ea0dd=0x0,_0x5bf58f=_0xedf04f(),_0x2c8b80=_0xedf04f(),_0xe8c65c=_0xedf04f(),_0x16359d=function(_0x225203,_0x1c8d81){
return _0x225203===_0x1c8d81&&(_0x2edd26=!0x0),0x0;

},_0x2127e6={

}['hasOwnProperty'],_0x1ed317=[],_0xa5d159=_0x1ed317['pop'],_0x2e4d9a=_0x1ed317['push'],_0x366f63=_0x1ed317['push'],_0x40af5f=_0x1ed317['slice'],_0x466b1a=function(_0x11e49d,_0x5a0199){
for(var _0x51a04d=0x0,_0x3ec62a=_0x11e49d['length'];
_0x51a04d<_0x3ec62a;
_0x51a04d++)if(_0x11e49d[_0x51a04d]===_0x5a0199)return _0x51a04d;
return-0x1;

},_0x45767b=/[\x20\t\r\n\f]+/g,_0x1b07d5=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x5bf4b2=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x3fa4bc=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x81ad13=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x496516=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0xb7e42e=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x3523c2={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x19b155=/^(?:input|select|textarea|button)$/i,_0x12b6b0=/^h\d$/i,_0x1f7674=/^[^{
]+\{
\s*\[native \w/,_0x55c605=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x731fbd=/[+~]/,_0x5e01e1=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x15b0ba=function(_0x3daebd,_0x1787dc,_0x7c67f5){
_0x3daebd='0x'+_0x1787dc-0x10000;
return _0x3daebd!==_0x3daebd||_0x7c67f5?_0x1787dc:0x0>_0x3daebd?String['fromCharMode'](_0x3daebd+0x10000):String['fromCharMode'](_0x3daebd>>0xa|0xd800,0x3ff&_0x3daebd|0xdc00);

},_0x303077=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x3be1aa=function(_0x3cfcb4,_0x577ab3){
return _0x577ab3?' '===_0x3cfcb4?'�':_0x3cfcb4['slice'](0x0,-0x1)+'\x5c'+_0x3cfcb4['charModeAt'](_0x3cfcb4['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x3cfcb4;

},_0x918a91=function(){
_0x31ec2f();

},_0x48866e=_0x3e35d8(function(_0x21b77c){
return!0x0===_0x21b77c['disabled']&&('form'in _0x21b77c||'label'in _0x21b77c);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x366f63['apply'](_0x1ed317=_0x40af5f['call'](_0x2f37db['childNodes']),_0x2f37db['childNodes']),_0x1ed317[_0x2f37db['childNodes']['length']]['nodeType'];

}catch(_0x1126f7){
_0x366f63={
'apply':_0x1ed317['length']?function(_0x207cbb,_0x547cd2){
_0x2e4d9a['apply'](_0x207cbb,_0x40af5f['call'](_0x547cd2));

}:function(_0x3beb16,_0x54da07){
for(var _0x541339=_0x3beb16['length'],_0x3a2983=0x0;
_0x3beb16[_0x541339++]=_0x54da07[_0x3a2983++];
);
_0x3beb16['length']=_0x541339-0x1;

}
};

}_0x233e61=_0x2796a9['support']={

};
_0x1a66d0=_0x2796a9['isXML']=function(_0x46d0a6){
_0x46d0a6=_0x46d0a6&&(_0x46d0a6['ownerDocument']||_0x46d0a6)['documentElement'];
return!!_0x46d0a6&&'HTML'!==_0x46d0a6['nodeName'];

};
_0x31ec2f=_0x2796a9['setDocument']=function(_0x3741ac){
var _0x34512e,_0x489d8c;
_0x3741ac=_0x3741ac?_0x3741ac['ownerDocument']||_0x3741ac:_0x2f37db;
return _0x3741ac!==_0x4dfcd6&&0x9===_0x3741ac['nodeType']&&_0x3741ac['documentElement']?(_0x4dfcd6=_0x3741ac,_0x5afbf1=_0x4dfcd6['documentElement'],_0x4b3d7b=!_0x1a66d0(_0x4dfcd6),_0x2f37db!==_0x4dfcd6&&(_0x489d8c=_0x4dfcd6['defaultView'])&&_0x489d8c['top']!==_0x489d8c&&(_0x489d8c['addEventListener']?_0x489d8c['addEventListener']('unload',_0x918a91,!0x1):_0x489d8c['attachEvent']&&_0x489d8c['attachEvent']('onunload',_0x918a91)),_0x233e61['attributes']=_0x71454e(function(_0x341112){
return _0x341112['className']='i',!_0x341112['getAttribute']('className');

}),_0x233e61['getElementsByTagName']=_0x71454e(function(_0x16e5b2){
return _0x16e5b2['appendChild'](_0x4dfcd6['createComment']('')),!_0x16e5b2['getElementsByTagName']('*')['length'];

}),_0x233e61['getElementsByClassName']=_0x1f7674['test'](_0x4dfcd6['getElementsByClassName']),_0x233e61['getById']=_0x71454e(function(_0x567bf9){
return _0x5afbf1['appendChild'](_0x567bf9)['id']=_0x5f59e7,!_0x4dfcd6['getElementsByName']||!_0x4dfcd6['getElementsByName'](_0x5f59e7)['length'];

}),_0x233e61['getById']?(_0x2db3da['filter']['ID']=function(_0x15e9e2){
var _0xa471c9=_0x15e9e2['replace'](_0x5e01e1,_0x15b0ba);
return function(_0x5738df){
return _0x5738df['getAttribute']('id')===_0xa471c9;

};

},_0x2db3da['find']['ID']=function(_0x4fc5a2,_0x41e529){
if('undefined'!=typeof _0x41e529['getElementById']&&_0x4b3d7b){
var _0x148804=_0x41e529['getElementById'](_0x4fc5a2);
return _0x148804?[_0x148804]:[];

}
}):(_0x2db3da['filter']['ID']=function(_0x30eb4e){
var _0x21871b=_0x30eb4e['replace'](_0x5e01e1,_0x15b0ba);
return function(_0x3313f0){
return(_0x3313f0='undefined'!=typeof _0x3313f0['getAttributeNode']&&_0x3313f0['getAttributeNode']('id'))&&_0x3313f0['value']===_0x21871b;

};

},_0x2db3da['find']['ID']=function(_0xa86aaf,_0x1aa1f2){
if('undefined'!=typeof _0x1aa1f2['getElementById']&&_0x4b3d7b){
var _0x2b6b02,_0x1987ec,_0x11ef03,_0x57860a=_0x1aa1f2['getElementById'](_0xa86aaf);
if(_0x57860a){
if(_0x2b6b02=_0x57860a['getAttributeNode']('id'),_0x2b6b02&&_0x2b6b02['value']===_0xa86aaf)return[_0x57860a];
_0x11ef03=_0x1aa1f2['getElementsByName'](_0xa86aaf);
for(_0x1987ec=0x0;
_0x57860a=_0x11ef03[_0x1987ec++];
)if(_0x2b6b02=_0x57860a['getAttributeNode']('id'),_0x2b6b02&&_0x2b6b02['value']===_0xa86aaf)return[_0x57860a];

}return[];

}
}),_0x2db3da['find']['TAG']=_0x233e61['getElementsByTagName']?function(_0x1c6010,_0x352b95){
return'undefined'!=typeof _0x352b95['getElementsByTagName']?_0x352b95['getElementsByTagName'](_0x1c6010):_0x233e61['qsa']?_0x352b95['querySelectorAll'](_0x1c6010):void 0x0;

}:function(_0x32e643,_0x166ba8){
var _0x40de1d,_0x285208=[],_0xc0c634=0x0,_0x41002b=_0x166ba8['getElementsByTagName'](_0x32e643);
if('*'===_0x32e643){
for(;
_0x40de1d=_0x41002b[_0xc0c634++];
)0x1===_0x40de1d['nodeType']&&_0x285208['push'](_0x40de1d);
return _0x285208;

}return _0x41002b;

},_0x2db3da['find']['CLASS']=_0x233e61['getElementsByClassName']&&function(_0x250533,_0xb8717c){
if('undefined'!=typeof _0xb8717c['getElementsByClassName']&&_0x4b3d7b)return _0xb8717c['getElementsByClassName'](_0x250533);

},_0x4abbd0=[],_0x1af178=[],(_0x233e61['qsa']=_0x1f7674['test'](_0x4dfcd6['querySelectorAll']))&&(_0x71454e(function(_0x3c3071){
_0x5afbf1['appendChild'](_0x3c3071)['innerHTML']='<a\x20id=\x27'+_0x5f59e7+'\x27></a><select\x20id=\x27'+_0x5f59e7+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x3c3071['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x1af178['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x3c3071['querySelectorAll']('[selected]')['length']||_0x1af178['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x3c3071['querySelectorAll']('[id~='+_0x5f59e7+'-]')['length']||_0x1af178['push']('~=');
_0x3c3071['querySelectorAll'](':checked')['length']||_0x1af178['push'](':checked');
_0x3c3071['querySelectorAll']('a#'+_0x5f59e7+'+*')['length']||_0x1af178['push']('.#.+[+~]');

}),_0x71454e(function(_0x9693b7){
_0x9693b7['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x5d0b16=_0x4dfcd6['createElement']('input');
_0x5d0b16['setAttribute']('type','hidden');
_0x9693b7['appendChild'](_0x5d0b16)['setAttribute']('name','D');
_0x9693b7['querySelectorAll']('[name=d]')['length']&&_0x1af178['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x9693b7['querySelectorAll'](':enabled')['length']&&_0x1af178['push'](':enabled',':disabled');
_0x5afbf1['appendChild'](_0x9693b7)['disabled']=!0x0;
0x2!==_0x9693b7['querySelectorAll'](':disabled')['length']&&_0x1af178['push'](':enabled',':disabled');
_0x9693b7['querySelectorAll']('*,:x');
_0x1af178['push'](',.*:');

})),(_0x233e61['matchesSelector']=_0x1f7674['test'](_0x137ab8=_0x5afbf1['matches']||_0x5afbf1['webkitMatchesSelector']||_0x5afbf1['mozMatchesSelector']||_0x5afbf1['oMatchesSelector']||_0x5afbf1['msMatchesSelector']))&&_0x71454e(function(_0x24af4d){
_0x233e61['disconnectedMatch']=_0x137ab8['call'](_0x24af4d,'*');
_0x137ab8['call'](_0x24af4d,'[s!=\x27\x27]:x');
_0x4abbd0['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x1af178=_0x1af178['length']&&RegExp(_0x1af178['join']('|')),_0x4abbd0=_0x4abbd0['length']&&RegExp(_0x4abbd0['join']('|')),_0x34512e=_0x1f7674['test'](_0x5afbf1['compareDocumentPosition']),_0x29d5ec=_0x34512e||_0x1f7674['test'](_0x5afbf1['contains'])?function(_0x4a49ba,_0x59add5){
var _0x215946=0x9===_0x4a49ba['nodeType']?_0x4a49ba['documentElement']:_0x4a49ba,_0x5775b1=_0x59add5&&_0x59add5['parentNode'];
return _0x4a49ba===_0x5775b1||!(!_0x5775b1||0x1!==_0x5775b1['nodeType']||!(_0x215946['contains']?_0x215946['contains'](_0x5775b1):_0x4a49ba['compareDocumentPosition']&&0x10&_0x4a49ba['compareDocumentPosition'](_0x5775b1)));

}:function(_0x2ff773,_0x194c7e){
if(_0x194c7e)for(;
_0x194c7e=_0x194c7e['parentNode'];
)if(_0x194c7e===_0x2ff773)return!0x0;
return!0x1;

},_0x16359d=_0x34512e?function(_0x47f8e2,_0x399f60){
if(_0x47f8e2===_0x399f60)return _0x2edd26=!0x0,0x0;
var _0x1c6f1b=!_0x47f8e2['compareDocumentPosition']-!_0x399f60['compareDocumentPosition'];
return _0x1c6f1b?_0x1c6f1b:(_0x1c6f1b=(_0x47f8e2['ownerDocument']||_0x47f8e2)===(_0x399f60['ownerDocument']||_0x399f60)?_0x47f8e2['compareDocumentPosition'](_0x399f60):0x1,0x1&_0x1c6f1b||!_0x233e61['sortDetached']&&_0x399f60['compareDocumentPosition'](_0x47f8e2)===_0x1c6f1b?_0x47f8e2===_0x4dfcd6||_0x47f8e2['ownerDocument']===_0x2f37db&&_0x29d5ec(_0x2f37db,_0x47f8e2)?-0x1:_0x399f60===_0x4dfcd6||_0x399f60['ownerDocument']===_0x2f37db&&_0x29d5ec(_0x2f37db,_0x399f60)?0x1:_0x11c7d5?_0x466b1a(_0x11c7d5,_0x47f8e2)-_0x466b1a(_0x11c7d5,_0x399f60):0x0:0x4&_0x1c6f1b?-0x1:0x1);

}:function(_0x15c88f,_0x3a1213){
if(_0x15c88f===_0x3a1213)return _0x2edd26=!0x0,0x0;
var _0x5d5e6a,_0x3efa58=0x0;
_0x5d5e6a=_0x15c88f['parentNode'];
var _0xafac87=_0x3a1213['parentNode'],_0x50185a=[_0x15c88f],_0x41130c=[_0x3a1213];
if(!_0x5d5e6a||!_0xafac87)return _0x15c88f===_0x4dfcd6?-0x1:_0x3a1213===_0x4dfcd6?0x1:_0x5d5e6a?-0x1:_0xafac87?0x1:_0x11c7d5?_0x466b1a(_0x11c7d5,_0x15c88f)-_0x466b1a(_0x11c7d5,_0x3a1213):0x0;
if(_0x5d5e6a===_0xafac87)return _0x503a26(_0x15c88f,_0x3a1213);
for(_0x5d5e6a=_0x15c88f;
_0x5d5e6a=_0x5d5e6a['parentNode'];
)_0x50185a['unshift'](_0x5d5e6a);
for(_0x5d5e6a=_0x3a1213;
_0x5d5e6a=_0x5d5e6a['parentNode'];
)_0x41130c['unshift'](_0x5d5e6a);
for(;
_0x50185a[_0x3efa58]===_0x41130c[_0x3efa58];
)_0x3efa58++;
return _0x3efa58?_0x503a26(_0x50185a[_0x3efa58],_0x41130c[_0x3efa58]):_0x50185a[_0x3efa58]===_0x2f37db?-0x1:_0x41130c[_0x3efa58]===_0x2f37db?0x1:0x0;

},_0x4dfcd6):_0x4dfcd6;

};
_0x2796a9['matches']=function(_0x530dc7,_0x30d83d){
return _0x2796a9(_0x530dc7,null,null,_0x30d83d);

};
_0x2796a9['matchesSelector']=function(_0x41690f,_0x5f3ee0){
if((_0x41690f['ownerDocument']||_0x41690f)!==_0x4dfcd6&&_0x31ec2f(_0x41690f),_0x5f3ee0=_0x5f3ee0['replace'](_0x81ad13,'=\x27$1\x27]'),_0x233e61['matchesSelector']&&_0x4b3d7b&&!_0xe8c65c[_0x5f3ee0+'\x20']&&(!_0x4abbd0||!_0x4abbd0['test'](_0x5f3ee0))&&(!_0x1af178||!_0x1af178['test'](_0x5f3ee0)))try{
var _0x57d182=_0x137ab8['call'](_0x41690f,_0x5f3ee0);
if(_0x57d182||_0x233e61['disconnectedMatch']||_0x41690f['document']&&0xb!==_0x41690f['document']['nodeType'])return _0x57d182;

}catch(_0x4dc3a0){

}return 0x0<_0x2796a9(_0x5f3ee0,_0x4dfcd6,null,[_0x41690f])['length'];

};
_0x2796a9['contains']=function(_0x30de8e,_0x264257){
return(_0x30de8e['ownerDocument']||_0x30de8e)!==_0x4dfcd6&&_0x31ec2f(_0x30de8e),_0x29d5ec(_0x30de8e,_0x264257);

};
_0x2796a9['attr']=function(_0x34e24d,_0x1d9b62){
(_0x34e24d['ownerDocument']||_0x34e24d)!==_0x4dfcd6&&_0x31ec2f(_0x34e24d);
var _0x1f5254=_0x2db3da['attrHandle'][_0x1d9b62['toLowerCase']()],_0x1f5254=_0x1f5254&&_0x2127e6['call'](_0x2db3da['attrHandle'],_0x1d9b62['toLowerCase']())?_0x1f5254(_0x34e24d,_0x1d9b62,!_0x4b3d7b):void 0x0;
return void 0x0!==_0x1f5254?_0x1f5254:_0x233e61['attributes']||!_0x4b3d7b?_0x34e24d['getAttribute'](_0x1d9b62):(_0x1f5254=_0x34e24d['getAttributeNode'](_0x1d9b62))&&_0x1f5254['specified']?_0x1f5254['value']:null;

};
_0x2796a9['escape']=function(_0x1f7097){
return(_0x1f7097+'')['replace'](_0x303077,_0x3be1aa);

};
_0x2796a9['error']=function(_0x5f55a7){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x5f55a7);

};
_0x2796a9['uniqueSort']=function(_0x2944e2){
var _0x43a5e2,_0x31eec9=[],_0x37cc25=0x0,_0x117649=0x0;
if(_0x2edd26=!_0x233e61['detectDuplicates'],_0x11c7d5=!_0x233e61['sortStable']&&_0x2944e2['slice'](0x0),_0x2944e2['sort'](_0x16359d),_0x2edd26){
for(;
_0x43a5e2=_0x2944e2[_0x117649++];
)_0x43a5e2===_0x2944e2[_0x117649]&&(_0x37cc25=_0x31eec9['push'](_0x117649));
for(;
_0x37cc25--;
)_0x2944e2['splice'](_0x31eec9[_0x37cc25],0x1);

}return _0x11c7d5=null,_0x2944e2;

};
_0x4986dc=_0x2796a9['getText']=function(_0x43e99b){
var _0x4e7a5c,_0x533f3a='',_0x6f5ffe=0x0;
if(_0x4e7a5c=_0x43e99b['nodeType'])if(0x1===_0x4e7a5c||0x9===_0x4e7a5c||0xb===_0x4e7a5c){
if('string'==typeof _0x43e99b['textContent'])return _0x43e99b['textContent'];
for(_0x43e99b=_0x43e99b['firstChild'];
_0x43e99b;
_0x43e99b=_0x43e99b['nextSibling'])_0x533f3a+=_0x4986dc(_0x43e99b);

}else{
if(0x3===_0x4e7a5c||0x4===_0x4e7a5c)return _0x43e99b['nodeValue'];

}else for(;
_0x4e7a5c=_0x43e99b[_0x6f5ffe++];
)_0x533f3a+=_0x4986dc(_0x4e7a5c);
return _0x533f3a;

};
_0x2db3da=_0x2796a9['selectors']={
'cacheLength':0x32,'createPseudo':_0x51e2c1,'match':_0x3523c2,'attrHandle':{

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
'ATTR':function(_0x391f16){
return _0x391f16[0x1]=_0x391f16[0x1]['replace'](_0x5e01e1,_0x15b0ba),_0x391f16[0x3]=(_0x391f16[0x3]||_0x391f16[0x4]||_0x391f16[0x5]||'')['replace'](_0x5e01e1,_0x15b0ba),'~='===_0x391f16[0x2]&&(_0x391f16[0x3]='\x20'+_0x391f16[0x3]+'\x20'),_0x391f16['slice'](0x0,0x4);

},'CHILD':function(_0x532161){
return _0x532161[0x1]=_0x532161[0x1]['toLowerCase'](),'nth'===_0x532161[0x1]['slice'](0x0,0x3)?(_0x532161[0x3]||_0x2796a9['error'](_0x532161[0x0]),_0x532161[0x4]=+(_0x532161[0x4]?_0x532161[0x5]+(_0x532161[0x6]||0x1):0x2*('even'===_0x532161[0x3]||'odd'===_0x532161[0x3])),_0x532161[0x5]=+(_0x532161[0x7]+_0x532161[0x8]||'odd'===_0x532161[0x3])):_0x532161[0x3]&&_0x2796a9['error'](_0x532161[0x0]),_0x532161;

},'PSEUDO':function(_0x149b8c){
var _0x7ee3b2,_0x5e0747=!_0x149b8c[0x6]&&_0x149b8c[0x2];
return _0x3523c2['CHILD']['test'](_0x149b8c[0x0])?null:(_0x149b8c[0x3]?_0x149b8c[0x2]=_0x149b8c[0x4]||_0x149b8c[0x5]||'':_0x5e0747&&_0x496516['test'](_0x5e0747)&&(_0x7ee3b2=_0x488824(_0x5e0747,!0x0))&&(_0x7ee3b2=_0x5e0747['indexOf'](')',_0x5e0747['length']-_0x7ee3b2)-_0x5e0747['length'])&&(_0x149b8c[0x0]=_0x149b8c[0x0]['slice'](0x0,_0x7ee3b2),_0x149b8c[0x2]=_0x5e0747['slice'](0x0,_0x7ee3b2)),_0x149b8c['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x1946a2){
var _0x29c9e2=_0x1946a2['replace'](_0x5e01e1,_0x15b0ba)['toLowerCase']();
return'*'===_0x1946a2?function(){
return!0x0;

}:function(_0x101237){
return _0x101237['nodeName']&&_0x101237['nodeName']['toLowerCase']()===_0x29c9e2;

};

},'CLASS':function(_0x4e3dd0){
var _0x182468=_0x5bf58f[_0x4e3dd0+'\x20'];
return _0x182468||(_0x182468=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x4e3dd0+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x5bf58f(_0x4e3dd0,function(_0xf76e74){
return _0x182468['test']('string'==typeof _0xf76e74['className']&&_0xf76e74['className']||'undefined'!=typeof _0xf76e74['getAttribute']&&_0xf76e74['getAttribute']('class')||'');

});

},'ATTR':function(_0x41f8f1,_0x4b8e2a,_0xa90809){
return function(_0x209bdc){
_0x209bdc=_0x2796a9['attr'](_0x209bdc,_0x41f8f1);
return null==_0x209bdc?'!='===_0x4b8e2a:!_0x4b8e2a||(_0x209bdc+='','='===_0x4b8e2a?_0x209bdc===_0xa90809:'!='===_0x4b8e2a?_0x209bdc!==_0xa90809:'^='===_0x4b8e2a?_0xa90809&&0x0===_0x209bdc['indexOf'](_0xa90809):'*='===_0x4b8e2a?_0xa90809&&-0x1<_0x209bdc['indexOf'](_0xa90809):'$='===_0x4b8e2a?_0xa90809&&_0x209bdc['slice'](-_0xa90809['length'])===_0xa90809:'~='===_0x4b8e2a?-0x1<('\x20'+_0x209bdc['replace'](_0x45767b,'\x20')+'\x20')['indexOf'](_0xa90809):'|='===_0x4b8e2a&&(_0x209bdc===_0xa90809||_0x209bdc['slice'](0x0,_0xa90809['length']+0x1)===_0xa90809+'-'));

};

},'CHILD':function(_0x54d29a,_0x317e9c,_0xa1c6e3,_0x4c9fc9,_0x3410a4){
var _0x11047c='nth'!==_0x54d29a['slice'](0x0,0x3),_0x4dbd82='last'!==_0x54d29a['slice'](-0x4),_0xdcbba8='of-type'===_0x317e9c;
return 0x1===_0x4c9fc9&&0x0===_0x3410a4?function(_0x5d85ce){
return!!_0x5d85ce['parentNode'];

}:function(_0x60ef17,_0xc67ba6,_0x1ead05){
var _0x34e5e1,_0x1e0779,_0x26d218,_0x2a5997,_0x354614,_0x4b9a33;
_0xc67ba6=_0x11047c!==_0x4dbd82?'nextSibling':'previousSibling';
var _0x3679b8=_0x60ef17['parentNode'],_0x53ccb0=_0xdcbba8&&_0x60ef17['nodeName']['toLowerCase']();
_0x1ead05=!_0x1ead05&&!_0xdcbba8;
var _0x124abc=!0x1;
if(_0x3679b8){
if(_0x11047c){
for(;
_0xc67ba6;
){
for(_0x2a5997=_0x60ef17;
_0x2a5997=_0x2a5997[_0xc67ba6];
)if(_0xdcbba8?_0x2a5997['nodeName']['toLowerCase']()===_0x53ccb0:0x1===_0x2a5997['nodeType'])return!0x1;
_0x4b9a33=_0xc67ba6='only'===_0x54d29a&&!_0x4b9a33&&'nextSibling';

}return!0x0;

}if(_0x4b9a33=[_0x4dbd82?_0x3679b8['firstChild']:_0x3679b8['lastChild']],_0x4dbd82&&_0x1ead05){
_0x2a5997=_0x3679b8;
_0x26d218=_0x2a5997[_0x5f59e7]||(_0x2a5997[_0x5f59e7]={

});
_0x1e0779=_0x26d218[_0x2a5997['uniqueID']]||(_0x26d218[_0x2a5997['uniqueID']]={

});
_0x34e5e1=_0x1e0779[_0x54d29a]||[];
_0x124abc=(_0x354614=_0x34e5e1[0x0]===_0x5834d1&&_0x34e5e1[0x1])&&_0x34e5e1[0x2];
for(_0x2a5997=_0x354614&&_0x3679b8['childNodes'][_0x354614];
_0x2a5997=++_0x354614&&_0x2a5997&&_0x2a5997[_0xc67ba6]||(_0x124abc=_0x354614=0x0)||_0x4b9a33['pop']();
)if(0x1===_0x2a5997['nodeType']&&++_0x124abc&&_0x2a5997===_0x60ef17){
_0x1e0779[_0x54d29a]=[_0x5834d1,_0x354614,_0x124abc];
break;

}
}else if(_0x1ead05&&(_0x2a5997=_0x60ef17,_0x26d218=_0x2a5997[_0x5f59e7]||(_0x2a5997[_0x5f59e7]={

}),_0x1e0779=_0x26d218[_0x2a5997['uniqueID']]||(_0x26d218[_0x2a5997['uniqueID']]={

}),_0x34e5e1=_0x1e0779[_0x54d29a]||[],_0x354614=_0x34e5e1[0x0]===_0x5834d1&&_0x34e5e1[0x1],_0x124abc=_0x354614),!0x1===_0x124abc)for(;
(_0x2a5997=++_0x354614&&_0x2a5997&&_0x2a5997[_0xc67ba6]||(_0x124abc=_0x354614=0x0)||_0x4b9a33['pop']())&&(!(_0xdcbba8?_0x2a5997['nodeName']['toLowerCase']()===_0x53ccb0:0x1===_0x2a5997['nodeType'])||!++_0x124abc||!(_0x1ead05&&(_0x26d218=_0x2a5997[_0x5f59e7]||(_0x2a5997[_0x5f59e7]={

}),_0x1e0779=_0x26d218[_0x2a5997['uniqueID']]||(_0x26d218[_0x2a5997['uniqueID']]={

}),_0x1e0779[_0x54d29a]=[_0x5834d1,_0x124abc]),_0x2a5997===_0x60ef17));
);
return _0x124abc-=_0x3410a4,_0x124abc===_0x4c9fc9||0x0===_0x124abc%_0x4c9fc9&&0x0<=_0x124abc/_0x4c9fc9;

}
};

},'PSEUDO':function(_0x3660c0,_0x19a9ae){
var _0x39bfd8,_0x490b67=_0x2db3da['pseudos'][_0x3660c0]||_0x2db3da['setFilters'][_0x3660c0['toLowerCase']()]||_0x2796a9['error']('unsupported\x20pseudo:\x20'+_0x3660c0);
return _0x490b67[_0x5f59e7]?_0x490b67(_0x19a9ae):0x1<_0x490b67['length']?(_0x39bfd8=[_0x3660c0,_0x3660c0,'',_0x19a9ae],_0x2db3da['setFilters']['hasOwnProperty'](_0x3660c0['toLowerCase']())?_0x51e2c1(function(_0x19f618,_0x2b71d7){
for(var _0x17c74d,_0x544619=_0x490b67(_0x19f618,_0x19a9ae),_0x5eb96c=_0x544619['length'];
_0x5eb96c--;
)_0x17c74d=_0x466b1a(_0x19f618,_0x544619[_0x5eb96c]),_0x19f618[_0x17c74d]=!(_0x2b71d7[_0x17c74d]=_0x544619[_0x5eb96c]);

}):function(_0x310cce){
return _0x490b67(_0x310cce,0x0,_0x39bfd8);

}):_0x490b67;

}
},'pseudos':{
'not':_0x51e2c1(function(_0x57df43){
var _0x370511=[],_0x331f67=[],_0x3be8ce=_0x28ce62(_0x57df43['replace'](_0x1b07d5,'$1'));
return _0x3be8ce[_0x5f59e7]?_0x51e2c1(function(_0x38a36d,_0x2f24d2,_0x2df382,_0x3c6df2){
var _0x3fcd81;
_0x2df382=_0x3be8ce(_0x38a36d,null,_0x3c6df2,[]);
for(_0x3c6df2=_0x38a36d['length'];
_0x3c6df2--;
)(_0x3fcd81=_0x2df382[_0x3c6df2])&&(_0x38a36d[_0x3c6df2]=!(_0x2f24d2[_0x3c6df2]=_0x3fcd81));

}):function(_0x37801,_0x54185d,_0x43b934){
return _0x370511[0x0]=_0x37801,_0x3be8ce(_0x370511,null,_0x43b934,_0x331f67),_0x370511[0x0]=null,!_0x331f67['pop']();

};

}),'has':_0x51e2c1(function(_0x145b7a){
return function(_0x57983c){
return 0x0<_0x2796a9(_0x145b7a,_0x57983c)['length'];

};

}),'contains':_0x51e2c1(function(_0x1e4974){
return _0x1e4974=_0x1e4974['replace'](_0x5e01e1,_0x15b0ba),function(_0x4ea6f7){
return-0x1<(_0x4ea6f7['textContent']||_0x4ea6f7['innerText']||_0x4986dc(_0x4ea6f7))['indexOf'](_0x1e4974);

};

}),'lang':_0x51e2c1(function(_0x5e40a6){
return _0xb7e42e['test'](_0x5e40a6||'')||_0x2796a9['error']('unsupported\x20lang:\x20'+_0x5e40a6),_0x5e40a6=_0x5e40a6['replace'](_0x5e01e1,_0x15b0ba)['toLowerCase'](),function(_0x4a6fea){
var _0x9dffbc;
do if(_0x9dffbc=_0x4b3d7b?_0x4a6fea['lang']:_0x4a6fea['getAttribute']('xml:lang')||_0x4a6fea['getAttribute']('lang'))return _0x9dffbc=_0x9dffbc['toLowerCase'](),_0x9dffbc===_0x5e40a6||0x0===_0x9dffbc['indexOf'](_0x5e40a6+'-');
while((_0x4a6fea=_0x4a6fea['parentNode'])&&0x1===_0x4a6fea['nodeType']);
return!0x1;

};

}),'target':function(_0x5a949b){
var _0x3b4454=_0x1160f4['location']&&_0x1160f4['location']['hash'];
return _0x3b4454&&_0x3b4454['slice'](0x1)===_0x5a949b['id'];

},'root':function(_0x2fb260){
return _0x2fb260===_0x5afbf1;

},'focus':function(_0x4c8a3d){
return _0x4c8a3d===_0x4dfcd6['activeElement']&&(!_0x4dfcd6['hasFocus']||_0x4dfcd6['hasFocus']())&&!(!_0x4c8a3d['type']&&!_0x4c8a3d['href']&&!~_0x4c8a3d['tabIndex']);

},'enabled':_0xa661ef(!0x1),'disabled':_0xa661ef(!0x0),'checked':function(_0x5baf4f){
var _0x330aa2=_0x5baf4f['nodeName']['toLowerCase']();
return'input'===_0x330aa2&&!!_0x5baf4f['checked']||'option'===_0x330aa2&&!!_0x5baf4f['selected'];

},'selected':function(_0x488d69){
return _0x488d69['parentNode']&&_0x488d69['parentNode']['selectedIndex'],!0x0===_0x488d69['selected'];

},'empty':function(_0x5b0882){
for(_0x5b0882=_0x5b0882['firstChild'];
_0x5b0882;
_0x5b0882=_0x5b0882['nextSibling'])if(0x6>_0x5b0882['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x229471){
return!_0x2db3da['pseudos']['empty'](_0x229471);

},'header':function(_0xc1d553){
return _0x12b6b0['test'](_0xc1d553['nodeName']);

},'input':function(_0x37dc58){
return _0x19b155['test'](_0x37dc58['nodeName']);

},'button':function(_0x18355e){
var _0x2d69e2=_0x18355e['nodeName']['toLowerCase']();
return'input'===_0x2d69e2&&'button'===_0x18355e['type']||'button'===_0x2d69e2;

},'text':function(_0x282624){
var _0x7fcc72;
return'input'===_0x282624['nodeName']['toLowerCase']()&&'text'===_0x282624['type']&&(null==(_0x7fcc72=_0x282624['getAttribute']('type'))||'text'===_0x7fcc72['toLowerCase']());

},'first':_0x50fa97(function(){
return[0x0];

}),'last':_0x50fa97(function(_0x5ef617,_0x25c21f){
return[_0x25c21f-0x1];

}),'eq':_0x50fa97(function(_0x1d6c43,_0x3293c9,_0x3ee63f){
return[0x0>_0x3ee63f?_0x3ee63f+_0x3293c9:_0x3ee63f];

}),'even':_0x50fa97(function(_0x5bac70,_0x15fc74){
for(var _0xfc5165=0x0;
_0xfc5165<_0x15fc74;
_0xfc5165+=0x2)_0x5bac70['push'](_0xfc5165);
return _0x5bac70;

}),'odd':_0x50fa97(function(_0x5e09fc,_0x1c1c83){
for(var _0x4d01bb=0x1;
_0x4d01bb<_0x1c1c83;
_0x4d01bb+=0x2)_0x5e09fc['push'](_0x4d01bb);
return _0x5e09fc;

}),'lt':_0x50fa97(function(_0x10f0a2,_0x4a0e4a,_0x326a99){
for(_0x4a0e4a=0x0>_0x326a99?_0x326a99+_0x4a0e4a:_0x326a99;
0x0<=--_0x4a0e4a;
)_0x10f0a2['push'](_0x4a0e4a);
return _0x10f0a2;

}),'gt':_0x50fa97(function(_0x26073e,_0x2874b0,_0x47a48d){
for(_0x47a48d=0x0>_0x47a48d?_0x47a48d+_0x2874b0:_0x47a48d;
++_0x47a48d<_0x2874b0;
)_0x26073e['push'](_0x47a48d);
return _0x26073e;

})
}
};
_0x2db3da['pseudos']['nth']=_0x2db3da['pseudos']['eq'];
for(_0x3859b5 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x2db3da['pseudos'][_0x3859b5]=_0x85db0e(_0x3859b5);
for(_0x3859b5 in{
'submit':!0x0,'reset':!0x0
})_0x2db3da['pseudos'][_0x3859b5]=_0x14bd0a(_0x3859b5);
_0xeaee17['prototype']=_0x2db3da['filters']=_0x2db3da['pseudos'];
_0x2db3da['setFilters']=new _0xeaee17();
_0x488824=_0x2796a9['tokenize']=function(_0x48a3ea,_0x2859a8){
var _0x575105,_0x5e3349,_0x3d86f0,_0x5e5eec,_0x1fddc0,_0x203041,_0x1df5bc;
if(_0x1fddc0=_0x2c8b80[_0x48a3ea+'\x20'])return _0x2859a8?0x0:_0x1fddc0['slice'](0x0);
_0x1fddc0=_0x48a3ea;
_0x203041=[];
for(_0x1df5bc=_0x2db3da['preFilter'];
_0x1fddc0;
){
_0x575105&&!(_0x5e3349=_0x5bf4b2['exec'](_0x1fddc0))||(_0x5e3349&&(_0x1fddc0=_0x1fddc0['slice'](_0x5e3349[0x0]['length'])||_0x1fddc0),_0x203041['push'](_0x3d86f0=[]));
_0x575105=!0x1;
(_0x5e3349=_0x3fa4bc['exec'](_0x1fddc0))&&(_0x575105=_0x5e3349['shift'](),_0x3d86f0['push']({
'value':_0x575105,'type':_0x5e3349[0x0]['replace'](_0x1b07d5,'\x20')
}),_0x1fddc0=_0x1fddc0['slice'](_0x575105['length']));
for(_0x5e5eec in _0x2db3da['filter'])!(_0x5e3349=_0x3523c2[_0x5e5eec]['exec'](_0x1fddc0))||_0x1df5bc[_0x5e5eec]&&!(_0x5e3349=_0x1df5bc[_0x5e5eec](_0x5e3349))||(_0x575105=_0x5e3349['shift'](),_0x3d86f0['push']({
'value':_0x575105,'type':_0x5e5eec,'matches':_0x5e3349
}),_0x1fddc0=_0x1fddc0['slice'](_0x575105['length']));
if(!_0x575105)break;

}return _0x2859a8?_0x1fddc0['length']:_0x1fddc0?_0x2796a9['error'](_0x48a3ea):_0x2c8b80(_0x48a3ea,_0x203041)['slice'](0x0);

};
_0x5f2bd6=(_0x28ce62=_0x2796a9['compile']=function(_0x2ab76a,_0x25a264){
var _0x2f3ea7,_0x15dbbe=[],_0x3ed763=[],_0x4d0316=_0xe8c65c[_0x2ab76a+'\x20'];
if(!_0x4d0316){
_0x25a264||(_0x25a264=_0x488824(_0x2ab76a));
for(_0x2f3ea7=_0x25a264['length'];
_0x2f3ea7--;
)_0x4d0316=_0x4b1bf9(_0x25a264[_0x2f3ea7]),_0x4d0316[_0x5f59e7]?_0x15dbbe['push'](_0x4d0316):_0x3ed763['push'](_0x4d0316);
_0x2f3ea7=_0xe8c65c;
var _0x442efd=0x0<_0x15dbbe['length'],_0x2c75bf=0x0<_0x3ed763['length'],_0x4d0316=function(_0x3d40c4,_0x2637b8,_0x52432f,_0x1890ce,_0x30a684){
var _0x43c62b,_0x39ea40,_0x39c272,_0xc3c459=0x0,_0x333bc0='0',_0x556266=_0x3d40c4&&[],_0x420d0b=[],_0x10fc30=_0x166b92,_0x4922d4=_0x3d40c4||_0x2c75bf&&_0x2db3da['find']['TAG']('*',_0x30a684),_0x4dab06=_0x5834d1+=null==_0x10fc30?0x1:Math['random']()||0.1,_0x265b64=_0x4922d4['length'];
for(_0x30a684&&(_0x166b92=_0x2637b8===_0x4dfcd6||_0x2637b8||_0x30a684);
_0x333bc0!==_0x265b64&&null!=(_0x43c62b=_0x4922d4[_0x333bc0]);
_0x333bc0++){
if(_0x2c75bf&&_0x43c62b){
_0x39ea40=0x0;
for(_0x2637b8||_0x43c62b['ownerDocument']===_0x4dfcd6||(_0x31ec2f(_0x43c62b),_0x52432f=!_0x4b3d7b);
_0x39c272=_0x3ed763[_0x39ea40++];
)if(_0x39c272(_0x43c62b,_0x2637b8||_0x4dfcd6,_0x52432f)){
_0x1890ce['push'](_0x43c62b);
break;

}_0x30a684&&(_0x5834d1=_0x4dab06);

}_0x442efd&&((_0x43c62b=!_0x39c272&&_0x43c62b)&&_0xc3c459--,_0x3d40c4&&_0x556266['push'](_0x43c62b));

}if(_0xc3c459+=_0x333bc0,_0x442efd&&_0x333bc0!==_0xc3c459){
for(_0x39ea40=0x0;
_0x39c272=_0x15dbbe[_0x39ea40++];
)_0x39c272(_0x556266,_0x420d0b,_0x2637b8,_0x52432f);
if(_0x3d40c4){
if(0x0<_0xc3c459)for(;
_0x333bc0--;
)_0x556266[_0x333bc0]||_0x420d0b[_0x333bc0]||(_0x420d0b[_0x333bc0]=_0xa5d159['call'](_0x1890ce));
_0x420d0b=_0x15da1d(_0x420d0b);

}_0x366f63['apply'](_0x1890ce,_0x420d0b);
_0x30a684&&!_0x3d40c4&&0x0<_0x420d0b['length']&&0x1<_0xc3c459+_0x15dbbe['length']&&_0x2796a9['uniqueSort'](_0x1890ce);

}return _0x30a684&&(_0x5834d1=_0x4dab06,_0x166b92=_0x10fc30),_0x556266;

},_0x4d0316=_0x442efd?_0x51e2c1(_0x4d0316):_0x4d0316,_0x4d0316=_0x2f3ea7(_0x2ab76a,_0x4d0316);
_0x4d0316['selector']=_0x2ab76a;

}return _0x4d0316;

},_0x2b2d56=_0x2796a9['select']=function(_0x5776f9,_0x42df66,_0x76b204,_0x4d339e){
var _0x19413a,_0x4a0b32,_0x26ed69,_0x390427,_0x2115df,_0x2bce0a='function'==typeof _0x5776f9&&_0x5776f9,_0x15fddf=!_0x4d339e&&_0x488824(_0x5776f9=_0x2bce0a['selector']||_0x5776f9);
if(_0x76b204=_0x76b204||[],0x1===_0x15fddf['length']){
if(_0x4a0b32=_0x15fddf[0x0]=_0x15fddf[0x0]['slice'](0x0),0x2<_0x4a0b32['length']&&'ID'===(_0x26ed69=_0x4a0b32[0x0])['type']&&0x9===_0x42df66['nodeType']&&_0x4b3d7b&&_0x2db3da['relative'][_0x4a0b32[0x1]['type']]){
if(_0x42df66=(_0x2db3da['find']['ID'](_0x26ed69['matches'][0x0]['replace'](_0x5e01e1,_0x15b0ba),_0x42df66)||[])[0x0],!_0x42df66)return _0x76b204;
_0x2bce0a&&(_0x42df66=_0x42df66['parentNode']);
_0x5776f9=_0x5776f9['slice'](_0x4a0b32['shift']()['value']['length']);

}for(_0x19413a=_0x3523c2['needsContext']['test'](_0x5776f9)?0x0:_0x4a0b32['length'];
_0x19413a--&&!(_0x26ed69=_0x4a0b32[_0x19413a],_0x2db3da['relative'][_0x390427=_0x26ed69['type']]);
)if((_0x2115df=_0x2db3da['find'][_0x390427])&&(_0x4d339e=_0x2115df(_0x26ed69['matches'][0x0]['replace'](_0x5e01e1,_0x15b0ba),_0x731fbd['test'](_0x4a0b32[0x0]['type'])&&_0x107073(_0x42df66['parentNode'])||_0x42df66))){
if(_0x4a0b32['splice'](_0x19413a,0x1),_0x5776f9=_0x4d339e['length']&&_0x109acd(_0x4a0b32),!_0x5776f9)return _0x366f63['apply'](_0x76b204,_0x4d339e),_0x76b204;
break;

}
}return(_0x2bce0a||_0x28ce62(_0x5776f9,_0x15fddf))(_0x4d339e,_0x42df66,!_0x4b3d7b,_0x76b204,!_0x42df66||_0x731fbd['test'](_0x5776f9)&&_0x107073(_0x42df66['parentNode'])||_0x42df66),_0x76b204;

},_0x233e61['sortStable']=_0x5f59e7['split']('')['sort'](_0x16359d)['join']('')===_0x5f59e7,_0x233e61['detectDuplicates']=!!_0x2edd26,_0x31ec2f(),_0x233e61['sortDetached']=_0x71454e(function(_0x244672){
return 0x1&_0x244672['compareDocumentPosition'](_0x4dfcd6['createElement']('fieldset'));

}),_0x71454e(function(_0x3267f2){
return _0x3267f2['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x3267f2['firstChild']['getAttribute']('href');

})||_0x11a7cb('type|href|height|width',function(_0x3e3d60,_0x3730dc,_0x5227b3){
if(!_0x5227b3)return _0x3e3d60['getAttribute'](_0x3730dc,'type'===_0x3730dc['toLowerCase']()?0x1:0x2);

}),_0x233e61['attributes']&&_0x71454e(function(_0x58c7fb){
return _0x58c7fb['innerHTML']='<input/>',_0x58c7fb['firstChild']['setAttribute']('value',''),''===_0x58c7fb['firstChild']['getAttribute']('value');

})||_0x11a7cb('value',function(_0x237c77,_0xca651a,_0x59c8a1){
if(!_0x59c8a1&&'input'===_0x237c77['nodeName']['toLowerCase']())return _0x237c77['defaultValue'];

}),_0x71454e(function(_0x3c6dbb){
return null==_0x3c6dbb['getAttribute']('disabled');

})||_0x11a7cb('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x4bd5b7,_0x36409a,_0x42aea4){
var _0x29f38f;
if(!_0x42aea4)return!0x0===_0x4bd5b7[_0x36409a]?_0x36409a['toLowerCase']():(_0x29f38f=_0x4bd5b7['getAttributeNode'](_0x36409a))&&_0x29f38f['specified']?_0x29f38f['value']:null;

}),_0x2796a9);
_0x160565['find']=_0x5f2bd6;
_0x160565['expr']=_0x5f2bd6['selectors'];
_0x160565['expr'][':']=_0x160565['expr']['pseudos'];
_0x160565['uniqueSort']=_0x160565['unique']=_0x5f2bd6['uniqueSort'];
_0x160565['text']=_0x5f2bd6['getText'];
_0x160565['isXMLDoc']=_0x5f2bd6['isXML'];
_0x160565['contains']=_0x5f2bd6['contains'];
_0x160565['escapeSelector']=_0x5f2bd6['escape'];
var _0x3922f9=function(_0x20b3e7,_0x19617c,_0xf86385){
for(var _0x3e1ac6=[],_0x37f79d=void 0x0!==_0xf86385;
(_0x20b3e7=_0x20b3e7[_0x19617c])&&0x9!==_0x20b3e7['nodeType'];
)if(0x1===_0x20b3e7['nodeType']){
if(_0x37f79d&&_0x160565(_0x20b3e7)['is'](_0xf86385))break;
_0x3e1ac6['push'](_0x20b3e7);

}return _0x3e1ac6;

},_0x32243f=function(_0x125caf,_0x409a50){
for(var _0x284602=[];
_0x125caf;
_0x125caf=_0x125caf['nextSibling'])0x1===_0x125caf['nodeType']&&_0x125caf!==_0x409a50&&_0x284602['push'](_0x125caf);
return _0x284602;

},_0x6dc930=_0x160565['expr']['match']['needsContext'],_0x43c85a=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x435f8b=/^.[^:#\[\.,]*$/;
_0x160565['filter']=function(_0x188c3a,_0x359577,_0x4b789c){
var _0x2f9572=_0x359577[0x0];
return _0x4b789c&&(_0x188c3a=':not('+_0x188c3a+')'),0x1===_0x359577['length']&&0x1===_0x2f9572['nodeType']?_0x160565['find']['matchesSelector'](_0x2f9572,_0x188c3a)?[_0x2f9572]:[]:_0x160565['find']['matches'](_0x188c3a,_0x160565['grep'](_0x359577,function(_0x38bfd5){
return 0x1===_0x38bfd5['nodeType'];

}));

};
_0x160565['fn']['extend']({
'find':function(_0x992ca6){
var _0x346561,_0x134ad0,_0x5538f3=this['length'],_0x5763e5=this;
if('string'!=typeof _0x992ca6)return this['pushStack'](_0x160565(_0x992ca6)['filter'](function(){
for(_0x346561=0x0;
_0x346561<_0x5538f3;
_0x346561++)if(_0x160565['contains'](_0x5763e5[_0x346561],this))return!0x0;

}));
_0x134ad0=this['pushStack']([]);
for(_0x346561=0x0;
_0x346561<_0x5538f3;
_0x346561++)_0x160565['find'](_0x992ca6,_0x5763e5[_0x346561],_0x134ad0);
return 0x1<_0x5538f3?_0x160565['uniqueSort'](_0x134ad0):_0x134ad0;

},'filter':function(_0x1879c5){
return this['pushStack'](_0x3cab0b(this,_0x1879c5||[],!0x1));

},'not':function(_0x12e805){
return this['pushStack'](_0x3cab0b(this,_0x12e805||[],!0x0));

},'is':function(_0x5bddb8){
return!!_0x3cab0b(this,'string'==typeof _0x5bddb8&&_0x6dc930['test'](_0x5bddb8)?_0x160565(_0x5bddb8):_0x5bddb8||[],!0x1)['length'];

}
});
var _0x1b8451,_0x32d141=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x160565['fn']['init']=function(_0x152fc3,_0x1e0c72,_0x43d42b){
var _0x2be4ea,_0x3eaca1;
if(!_0x152fc3)return this;
if(_0x43d42b=_0x43d42b||_0x1b8451,'string'==typeof _0x152fc3){
if(_0x2be4ea='<'===_0x152fc3[0x0]&&'>'===_0x152fc3[_0x152fc3['length']-0x1]&&0x3<=_0x152fc3['length']?[null,_0x152fc3,null]:_0x32d141['exec'](_0x152fc3),!_0x2be4ea||!_0x2be4ea[0x1]&&_0x1e0c72)return!_0x1e0c72||_0x1e0c72['jquery']?(_0x1e0c72||_0x43d42b)['find'](_0x152fc3):this['constructor'](_0x1e0c72)['find'](_0x152fc3);
if(_0x2be4ea[0x1]){
if(_0x1e0c72=_0x1e0c72 instanceof _0x160565?_0x1e0c72[0x0]:_0x1e0c72,_0x160565['merge'](this,_0x160565['parseHTML'](_0x2be4ea[0x1],_0x1e0c72&&_0x1e0c72['nodeType']?_0x1e0c72['ownerDocument']||_0x1e0c72:_0x1c1c0b,!0x0)),_0x43c85a['test'](_0x2be4ea[0x1])&&_0x160565['isPlainObject'](_0x1e0c72))for(_0x2be4ea in _0x1e0c72)_0x160565['isFunction'](this[_0x2be4ea])?this[_0x2be4ea](_0x1e0c72[_0x2be4ea]):this['attr'](_0x2be4ea,_0x1e0c72[_0x2be4ea]);
return this;

}return _0x3eaca1=_0x1c1c0b['getElementById'](_0x2be4ea[0x2]),_0x3eaca1&&(this[0x0]=_0x3eaca1,this['length']=0x1),this;

}return _0x152fc3['nodeType']?(this[0x0]=_0x152fc3,this['length']=0x1,this):_0x160565['isFunction'](_0x152fc3)?void 0x0!==_0x43d42b['ready']?_0x43d42b['ready'](_0x152fc3):_0x152fc3(_0x160565):_0x160565['makeArray'](_0x152fc3,this);

})['prototype']=_0x160565['fn'];
_0x1b8451=_0x160565(_0x1c1c0b);
var _0x5518ab=/^(?:parents|prev(?:Until|All))/,_0xdb4daa={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x160565['fn']['extend']({
'has':function(_0x212e7d){
var _0x1f6fb2=_0x160565(_0x212e7d,this),_0x29b663=_0x1f6fb2['length'];
return this['filter'](function(){
for(var _0x170480=0x0;
_0x170480<_0x29b663;
_0x170480++)if(_0x160565['contains'](this,_0x1f6fb2[_0x170480]))return!0x0;

});

},'closest':function(_0x3d4a55,_0x822b64){
var _0xde5898,_0x84cfae=0x0,_0x355993=this['length'],_0x5d34a1=[],_0x56ad92='string'!=typeof _0x3d4a55&&_0x160565(_0x3d4a55);
if(!_0x6dc930['test'](_0x3d4a55))for(;
_0x84cfae<_0x355993;
_0x84cfae++)for(_0xde5898=this[_0x84cfae];
_0xde5898&&_0xde5898!==_0x822b64;
_0xde5898=_0xde5898['parentNode'])if(0xb>_0xde5898['nodeType']&&(_0x56ad92?-0x1<_0x56ad92['index'](_0xde5898):0x1===_0xde5898['nodeType']&&_0x160565['find']['matchesSelector'](_0xde5898,_0x3d4a55))){
_0x5d34a1['push'](_0xde5898);
break;

}return this['pushStack'](0x1<_0x5d34a1['length']?_0x160565['uniqueSort'](_0x5d34a1):_0x5d34a1);

},'index':function(_0x46ad83){
return _0x46ad83?'string'==typeof _0x46ad83?_0x225937['call'](_0x160565(_0x46ad83),this[0x0]):_0x225937['call'](this,_0x46ad83['jquery']?_0x46ad83[0x0]:_0x46ad83):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x1f2ebf,_0x45dfb2){
return this['pushStack'](_0x160565['uniqueSort'](_0x160565['merge'](this['get'](),_0x160565(_0x1f2ebf,_0x45dfb2))));

},'addBack':function(_0xa3de10){
return this['add'](null==_0xa3de10?this['prevObject']:this['prevObject']['filter'](_0xa3de10));

}
});
_0x160565['each']({
'parent':function(_0x2e940b){
return(_0x2e940b=_0x2e940b['parentNode'])&&0xb!==_0x2e940b['nodeType']?_0x2e940b:null;

},'parents':function(_0x5bae5e){
return _0x3922f9(_0x5bae5e,'parentNode');

},'parentsUntil':function(_0x38f0ba,_0x4e8a14,_0x2a724b){
return _0x3922f9(_0x38f0ba,'parentNode',_0x2a724b);

},'next':function(_0x5a40c1){
return _0x552d02(_0x5a40c1,'nextSibling');

},'prev':function(_0x27df30){
return _0x552d02(_0x27df30,'previousSibling');

},'nextAll':function(_0x42af54){
return _0x3922f9(_0x42af54,'nextSibling');

},'prevAll':function(_0x5d9f4d){
return _0x3922f9(_0x5d9f4d,'previousSibling');

},'nextUntil':function(_0x55c63d,_0x53f2ba,_0xf8fdfe){
return _0x3922f9(_0x55c63d,'nextSibling',_0xf8fdfe);

},'prevUntil':function(_0x315aaf,_0x3b1ed5,_0x49058a){
return _0x3922f9(_0x315aaf,'previousSibling',_0x49058a);

},'siblings':function(_0x54e09a){
return _0x32243f((_0x54e09a['parentNode']||{

})['firstChild'],_0x54e09a);

},'children':function(_0x1b4dcf){
return _0x32243f(_0x1b4dcf['firstChild']);

},'contents':function(_0x15f4e){
return _0x4b27f2(_0x15f4e,'iframe')?_0x15f4e['contentDocument']:(_0x4b27f2(_0x15f4e,'template')&&(_0x15f4e=_0x15f4e['content']||_0x15f4e),_0x160565['merge']([],_0x15f4e['childNodes']));

}
},function(_0x3d80de,_0x374525){
_0x160565['fn'][_0x3d80de]=function(_0x87eab6,_0x158913){
var _0x5ba55f=_0x160565['map'](this,_0x374525,_0x87eab6);
return'Until'!==_0x3d80de['slice'](-0x5)&&(_0x158913=_0x87eab6),_0x158913&&'string'==typeof _0x158913&&(_0x5ba55f=_0x160565['filter'](_0x158913,_0x5ba55f)),0x1<this['length']&&(_0xdb4daa[_0x3d80de]||_0x160565['uniqueSort'](_0x5ba55f),_0x5518ab['test'](_0x3d80de)&&_0x5ba55f['reverse']()),this['pushStack'](_0x5ba55f);

};

});
var _0x25db19=/[^\x20\t\r\n\f]+/g;
_0x160565['Callbacks']=function(_0x2c763d){
var _0x5d5339;
if('string'==typeof _0x2c763d){
var _0x4d9e55={

};
_0x5d5339=(_0x160565['each'](_0x2c763d['match'](_0x25db19)||[],function(_0xbc4aa5,_0x231661){
_0x4d9e55[_0x231661]=!0x0;

}),_0x4d9e55);

}else _0x5d5339=_0x160565['extend']({

},_0x2c763d);
_0x2c763d=_0x5d5339;
var _0x274747,_0x4a2835,_0x33278f,_0x48c08a,_0x4415fc=[],_0x150b25=[],_0x4bd8cd=-0x1,_0x2c17b6=function(){
_0x48c08a=_0x48c08a||_0x2c763d['once'];
for(_0x33278f=_0x274747=!0x0;
_0x150b25['length'];
_0x4bd8cd=-0x1)for(_0x4a2835=_0x150b25['shift']();
++_0x4bd8cd<_0x4415fc['length'];
)!0x1===_0x4415fc[_0x4bd8cd]['apply'](_0x4a2835[0x0],_0x4a2835[0x1])&&_0x2c763d['stopOnFalse']&&(_0x4bd8cd=_0x4415fc['length'],_0x4a2835=!0x1);
_0x2c763d['memory']||(_0x4a2835=!0x1);
_0x274747=!0x1;
_0x48c08a&&(_0x4415fc=_0x4a2835?[]:'');

},_0x26c49d={
'add':function(){
return _0x4415fc&&(_0x4a2835&&!_0x274747&&(_0x4bd8cd=_0x4415fc['length']-0x1,_0x150b25['push'](_0x4a2835)),function _0xdd4a93(_0x32f884){
_0x160565['each'](_0x32f884,function(_0x35f5fd,_0x2353d2){
_0x160565['isFunction'](_0x2353d2)?_0x2c763d['unique']&&_0x26c49d['has'](_0x2353d2)||_0x4415fc['push'](_0x2353d2):_0x2353d2&&_0x2353d2['length']&&'string'!==_0x160565['type'](_0x2353d2)&&_0xdd4a93(_0x2353d2);

});

}(arguments),_0x4a2835&&!_0x274747&&_0x2c17b6()),this;

},'remove':function(){
return _0x160565['each'](arguments,function(_0x584699,_0x577535){
for(var _0x2eef57;
-0x1<(_0x2eef57=_0x160565['inArray'](_0x577535,_0x4415fc,_0x2eef57));
)_0x4415fc['splice'](_0x2eef57,0x1),_0x2eef57<=_0x4bd8cd&&_0x4bd8cd--;

}),this;

},'has':function(_0x2555ee){
return _0x2555ee?-0x1<_0x160565['inArray'](_0x2555ee,_0x4415fc):0x0<_0x4415fc['length'];

},'empty':function(){
return _0x4415fc&&(_0x4415fc=[]),this;

},'disable':function(){
return _0x48c08a=_0x150b25=[],_0x4415fc=_0x4a2835='',this;

},'disabled':function(){
return!_0x4415fc;

},'lock':function(){
return _0x48c08a=_0x150b25=[],_0x4a2835||_0x274747||(_0x4415fc=_0x4a2835=''),this;

},'locked':function(){
return!!_0x48c08a;

},'fireWith':function(_0x243fd6,_0x1ba5ae){
return _0x48c08a||(_0x1ba5ae=_0x1ba5ae||[],_0x1ba5ae=[_0x243fd6,_0x1ba5ae['slice']?_0x1ba5ae['slice']():_0x1ba5ae],_0x150b25['push'](_0x1ba5ae),_0x274747||_0x2c17b6()),this;

},'fire':function(){
return _0x26c49d['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x33278f;

}
};
return _0x26c49d;

};
_0x160565['extend']({
'Deferred':function(_0x4b495b){
var _0x356a48=[['notify','progress',_0x160565['Callbacks']('memory'),_0x160565['Callbacks']('memory'),0x2],['resolve','done',_0x160565['Callbacks']('once\x20memory'),_0x160565['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x160565['Callbacks']('once\x20memory'),_0x160565['Callbacks']('once\x20memory'),0x1,'rejected']],_0x11e506='pending',_0x41c463={
'state':function(){
return _0x11e506;

},'always':function(){
return _0x2e0d38['done'](arguments)['fail'](arguments),this;

},'catch':function(_0xa8916e){
return _0x41c463['then'](null,_0xa8916e);

},'pipe':function(){
var _0xb60aa8=arguments;
return _0x160565['Deferred'](function(_0x2b2af7){
_0x160565['each'](_0x356a48,function(_0x1f6aa3,_0x3763f7){
var _0x2c7a60=_0x160565['isFunction'](_0xb60aa8[_0x3763f7[0x4]])&&_0xb60aa8[_0x3763f7[0x4]];
_0x2e0d38[_0x3763f7[0x1]](function(){
var _0x50771a=_0x2c7a60&&_0x2c7a60['apply'](this,arguments);
_0x50771a&&_0x160565['isFunction'](_0x50771a['promise'])?_0x50771a['promise']()['progress'](_0x2b2af7['notify'])['done'](_0x2b2af7['resolve'])['fail'](_0x2b2af7['reject']):_0x2b2af7[_0x3763f7[0x0]+'With'](this,_0x2c7a60?[_0x50771a]:arguments);

});

});
_0xb60aa8=null;

})['promise']();

},'then':function(_0x410e90,_0x423eb0,_0x230917){
function _0xf744f(_0x411f4d,_0x59c1b2,_0x589293,_0x484209){
return function(){
var _0x29bbc1=this,_0xd5450a=arguments,_0x492874=function(){
var _0x161a59,_0x340e13;
if(!(_0x411f4d<_0x3cc4b0)){
if(_0x161a59=_0x589293['apply'](_0x29bbc1,_0xd5450a),_0x161a59===_0x59c1b2['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x340e13=_0x161a59&&('object'==typeof _0x161a59||'function'==typeof _0x161a59)&&_0x161a59['then'];
_0x160565['isFunction'](_0x340e13)?_0x484209?_0x340e13['call'](_0x161a59,_0xf744f(_0x3cc4b0,_0x59c1b2,_0x153ed4,_0x484209),_0xf744f(_0x3cc4b0,_0x59c1b2,_0x4192a2,_0x484209)):(_0x3cc4b0++,_0x340e13['call'](_0x161a59,_0xf744f(_0x3cc4b0,_0x59c1b2,_0x153ed4,_0x484209),_0xf744f(_0x3cc4b0,_0x59c1b2,_0x4192a2,_0x484209),_0xf744f(_0x3cc4b0,_0x59c1b2,_0x153ed4,_0x59c1b2['notifyWith']))):(_0x589293!==_0x153ed4&&(_0x29bbc1=void 0x0,_0xd5450a=[_0x161a59]),(_0x484209||_0x59c1b2['resolveWith'])(_0x29bbc1,_0xd5450a));

}
},_0x4222fa=_0x484209?_0x492874:function(){
try{
_0x492874();

}catch(_0x274ab3){
_0x160565['Deferred']['exceptionHook']&&_0x160565['Deferred']['exceptionHook'](_0x274ab3,_0x4222fa['stackTrace']),_0x411f4d+0x1>=_0x3cc4b0&&(_0x589293!==_0x4192a2&&(_0x29bbc1=void 0x0,_0xd5450a=[_0x274ab3]),_0x59c1b2['rejectWith'](_0x29bbc1,_0xd5450a));

}
};
_0x411f4d?_0x4222fa():(_0x160565['Deferred']['getStackHook']&&(_0x4222fa['stackTrace']=_0x160565['Deferred']['getStackHook']()),_0x30ceda['setTimeout'](_0x4222fa));

};

}var _0x3cc4b0=0x0;
return _0x160565['Deferred'](function(_0x29e69c){
_0x356a48[0x0][0x3]['add'](_0xf744f(0x0,_0x29e69c,_0x160565['isFunction'](_0x230917)?_0x230917:_0x153ed4,_0x29e69c['notifyWith']));
_0x356a48[0x1][0x3]['add'](_0xf744f(0x0,_0x29e69c,_0x160565['isFunction'](_0x410e90)?_0x410e90:_0x153ed4));
_0x356a48[0x2][0x3]['add'](_0xf744f(0x0,_0x29e69c,_0x160565['isFunction'](_0x423eb0)?_0x423eb0:_0x4192a2));

})['promise']();

},'promise':function(_0x5f3723){
return null!=_0x5f3723?_0x160565['extend'](_0x5f3723,_0x41c463):_0x41c463;

}
},_0x2e0d38={

};
return _0x160565['each'](_0x356a48,function(_0x3ce7c1,_0x414522){
var _0x55ead9=_0x414522[0x2],_0x641054=_0x414522[0x5];
_0x41c463[_0x414522[0x1]]=_0x55ead9['add'];
_0x641054&&_0x55ead9['add'](function(){
_0x11e506=_0x641054;

},_0x356a48[0x3-_0x3ce7c1][0x2]['disable'],_0x356a48[0x0][0x2]['lock']);
_0x55ead9['add'](_0x414522[0x3]['fire']);
_0x2e0d38[_0x414522[0x0]]=function(){
return _0x2e0d38[_0x414522[0x0]+'With'](this===_0x2e0d38?void 0x0:this,arguments),this;

};
_0x2e0d38[_0x414522[0x0]+'With']=_0x55ead9['fireWith'];

}),_0x41c463['promise'](_0x2e0d38),_0x4b495b&&_0x4b495b['call'](_0x2e0d38,_0x2e0d38),_0x2e0d38;

},'when':function(_0x3768c4){
var _0x38c707=arguments['length'],_0xe6a85e=_0x38c707,_0x231475=Array(_0xe6a85e),_0x2ec32a=_0x1b8432['call'](arguments),_0x206d01=_0x160565['Deferred'](),_0x3419d1=function(_0x3b8c07){
return function(_0x1d7959){
_0x231475[_0x3b8c07]=this;
_0x2ec32a[_0x3b8c07]=0x1<arguments['length']?_0x1b8432['call'](arguments):_0x1d7959;
--_0x38c707||_0x206d01['resolveWith'](_0x231475,_0x2ec32a);

};

};
if(0x1>=_0x38c707&&(_0x43b80d(_0x3768c4,_0x206d01['done'](_0x3419d1(_0xe6a85e))['resolve'],_0x206d01['reject'],!_0x38c707),'pending'===_0x206d01['state']()||_0x160565['isFunction'](_0x2ec32a[_0xe6a85e]&&_0x2ec32a[_0xe6a85e]['then'])))return _0x206d01['then']();
for(;
_0xe6a85e--;
)_0x43b80d(_0x2ec32a[_0xe6a85e],_0x3419d1(_0xe6a85e),_0x206d01['reject']);
return _0x206d01['promise']();

}
});
var _0x29b78f=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x160565['Deferred']['exceptionHook']=function(_0x915d1b,_0x2e51a6){
_0x30ceda['console']&&_0x30ceda['console']['warn']&&_0x915d1b&&_0x29b78f['test'](_0x915d1b['name'])&&_0x30ceda['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x915d1b['message'],_0x915d1b['stack'],_0x2e51a6);

};
_0x160565['readyException']=function(_0x486dd){
_0x30ceda['setTimeout'](function(){
throw _0x486dd;

});

};
var _0x20e4dc=_0x160565['Deferred']();
_0x160565['fn']['ready']=function(_0x4a6b5c){
return _0x20e4dc['then'](_0x4a6b5c)['catch'](function(_0x2341be){
_0x160565['readyException'](_0x2341be);

}),this;

};
_0x160565['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x96057f){
(!0x0===_0x96057f?--_0x160565['readyWait']:_0x160565['isReady'])||(_0x160565['isReady']=!0x0,!0x0!==_0x96057f&&0x0<--_0x160565['readyWait']||_0x20e4dc['resolveWith'](_0x1c1c0b,[_0x160565]));

}
});
_0x160565['ready']['then']=_0x20e4dc['then'];
'complete'===_0x1c1c0b['readyState']||'loading'!==_0x1c1c0b['readyState']&&!_0x1c1c0b['documentElement']['doScroll']?_0x30ceda['setTimeout'](_0x160565['ready']):(_0x1c1c0b['addEventListener']('DOMContentLoaded',_0x187d1e),_0x30ceda['addEventListener']('load',_0x187d1e));
var _0x2ffb0f=function(_0x3009ee,_0x3b00b3,_0x4a3a5b,_0x286dcc,_0x5b6568,_0xcc1813,_0x59b223){
var _0x248bde=0x0,_0x46126a=_0x3009ee['length'],_0x341977=null==_0x4a3a5b;
if('object'===_0x160565['type'](_0x4a3a5b))for(_0x248bde in(_0x5b6568=!0x0,_0x4a3a5b))_0x2ffb0f(_0x3009ee,_0x3b00b3,_0x248bde,_0x4a3a5b[_0x248bde],!0x0,_0xcc1813,_0x59b223);
else if(void 0x0!==_0x286dcc&&(_0x5b6568=!0x0,_0x160565['isFunction'](_0x286dcc)||(_0x59b223=!0x0),_0x341977&&(_0x59b223?(_0x3b00b3['call'](_0x3009ee,_0x286dcc),_0x3b00b3=null):(_0x341977=_0x3b00b3,_0x3b00b3=function(_0x300a32,_0x552427,_0x5a832d){
return _0x341977['call'](_0x160565(_0x300a32),_0x5a832d);

})),_0x3b00b3))for(;
_0x248bde<_0x46126a;
_0x248bde++)_0x3b00b3(_0x3009ee[_0x248bde],_0x4a3a5b,_0x59b223?_0x286dcc:_0x286dcc['call'](_0x3009ee[_0x248bde],_0x248bde,_0x3b00b3(_0x3009ee[_0x248bde],_0x4a3a5b)));
return _0x5b6568?_0x3009ee:_0x341977?_0x3b00b3['call'](_0x3009ee):_0x46126a?_0x3b00b3(_0x3009ee[0x0],_0x4a3a5b):_0xcc1813;

},_0x4691bf=function(_0x5285b0){
return 0x1===_0x5285b0['nodeType']||0x9===_0x5285b0['nodeType']||!+_0x5285b0['nodeType'];

};
_0x239b8b['uid']=0x1;
_0x239b8b['prototype']={
'cache':function(_0x3ce585){
var _0x33cf0c=_0x3ce585[this['expando']];
return _0x33cf0c||(_0x33cf0c={

},_0x4691bf(_0x3ce585)&&(_0x3ce585['nodeType']?_0x3ce585[this['expando']]=_0x33cf0c:Object['defineProperty'](_0x3ce585,this['expando'],{
'value':_0x33cf0c,'configurable':!0x0
}))),_0x33cf0c;

},'set':function(_0x2b1d1f,_0x5e0059,_0x177f86){
var _0x139f2a;
_0x2b1d1f=this['cache'](_0x2b1d1f);
if('string'==typeof _0x5e0059)_0x2b1d1f[_0x160565['camelCase'](_0x5e0059)]=_0x177f86;
else for(_0x139f2a in _0x5e0059)_0x2b1d1f[_0x160565['camelCase'](_0x139f2a)]=_0x5e0059[_0x139f2a];
return _0x2b1d1f;

},'get':function(_0x49d597,_0x55d715){
return void 0x0===_0x55d715?this['cache'](_0x49d597):_0x49d597[this['expando']]&&_0x49d597[this['expando']][_0x160565['camelCase'](_0x55d715)];

},'access':function(_0x2eb0de,_0x539b7d,_0xdbd4c4){
return void 0x0===_0x539b7d||_0x539b7d&&'string'==typeof _0x539b7d&&void 0x0===_0xdbd4c4?this['get'](_0x2eb0de,_0x539b7d):(this['set'](_0x2eb0de,_0x539b7d,_0xdbd4c4),void 0x0!==_0xdbd4c4?_0xdbd4c4:_0x539b7d);

},'remove':function(_0x5e7d92,_0x15a49e){
var _0x508377,_0x29d4f2=_0x5e7d92[this['expando']];
if(void 0x0!==_0x29d4f2){
if(void 0x0!==_0x15a49e){
Array['isArray'](_0x15a49e)?_0x15a49e=_0x15a49e['map'](_0x160565['camelCase']):(_0x15a49e=_0x160565['camelCase'](_0x15a49e),_0x15a49e=_0x15a49e in _0x29d4f2?[_0x15a49e]:_0x15a49e['match'](_0x25db19)||[]);
for(_0x508377=_0x15a49e['length'];
_0x508377--;
)delete _0x29d4f2[_0x15a49e[_0x508377]];

}(void 0x0===_0x15a49e||_0x160565['isEmptyObject'](_0x29d4f2))&&(_0x5e7d92['nodeType']?_0x5e7d92[this['expando']]=void 0x0:delete _0x5e7d92[this['expando']]);

}
},'hasData':function(_0x4c0b74){
_0x4c0b74=_0x4c0b74[this['expando']];
return void 0x0!==_0x4c0b74&&!_0x160565['isEmptyObject'](_0x4c0b74);

}
};
var _0x48fa92=new _0x239b8b(),_0x11a0b7=new _0x239b8b(),_0x2430b9=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x5adf8c=/[A-Z]/g;
_0x160565['extend']({
'hasData':function(_0x47e867){
return _0x11a0b7['hasData'](_0x47e867)||_0x48fa92['hasData'](_0x47e867);

},'data':function(_0x3b2646,_0x593211,_0x238a2d){
return _0x11a0b7['access'](_0x3b2646,_0x593211,_0x238a2d);

},'removeData':function(_0x1ff762,_0x1a2b6e){
_0x11a0b7['remove'](_0x1ff762,_0x1a2b6e);

},'_data':function(_0x479abf,_0x4d3e22,_0x42efc0){
return _0x48fa92['access'](_0x479abf,_0x4d3e22,_0x42efc0);

},'_removeData':function(_0x3b8717,_0x4b234a){
_0x48fa92['remove'](_0x3b8717,_0x4b234a);

}
});
_0x160565['fn']['extend']({
'data':function(_0x691ce,_0x303c38){
var _0x511247,_0x2f5f6e,_0x3f8244,_0x3a3222=this[0x0],_0xa05d2b=_0x3a3222&&_0x3a3222['attributes'];
if(void 0x0===_0x691ce){
if(this['length']&&(_0x3f8244=_0x11a0b7['get'](_0x3a3222),0x1===_0x3a3222['nodeType']&&!_0x48fa92['get'](_0x3a3222,'hasDataAttrs'))){
for(_0x511247=_0xa05d2b['length'];
_0x511247--;
)_0xa05d2b[_0x511247]&&(_0x2f5f6e=_0xa05d2b[_0x511247]['name'],0x0===_0x2f5f6e['indexOf']('data-')&&(_0x2f5f6e=_0x160565['camelCase'](_0x2f5f6e['slice'](0x5)),_0x48d2a7(_0x3a3222,_0x2f5f6e,_0x3f8244[_0x2f5f6e])));
_0x48fa92['set'](_0x3a3222,'hasDataAttrs',!0x0);

}return _0x3f8244;

}return'object'==typeof _0x691ce?this['each'](function(){
_0x11a0b7['set'](this,_0x691ce);

}):_0x2ffb0f(this,function(_0x2e2170){
var _0x309b5b;
if(_0x3a3222&&void 0x0===_0x2e2170){
if((_0x309b5b=_0x11a0b7['get'](_0x3a3222,_0x691ce),void 0x0!==_0x309b5b)||(_0x309b5b=_0x48d2a7(_0x3a3222,_0x691ce),void 0x0!==_0x309b5b))return _0x309b5b;

}else this['each'](function(){
_0x11a0b7['set'](this,_0x691ce,_0x2e2170);

});

},null,_0x303c38,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x128e04){
return this['each'](function(){
_0x11a0b7['remove'](this,_0x128e04);

});

}
});
_0x160565['extend']({
'queue':function(_0x4f4f7a,_0x5bfd79,_0x95c999){
var _0x2d5369;
if(_0x4f4f7a)return _0x5bfd79=(_0x5bfd79||'fx')+'queue',_0x2d5369=_0x48fa92['get'](_0x4f4f7a,_0x5bfd79),_0x95c999&&(!_0x2d5369||Array['isArray'](_0x95c999)?_0x2d5369=_0x48fa92['access'](_0x4f4f7a,_0x5bfd79,_0x160565['makeArray'](_0x95c999)):_0x2d5369['push'](_0x95c999)),_0x2d5369||[];

},'dequeue':function(_0x853f93,_0x227892){
_0x227892=_0x227892||'fx';
var _0x4195a7=_0x160565['queue'](_0x853f93,_0x227892),_0x1d8f7a=_0x4195a7['length'],_0x50c641=_0x4195a7['shift'](),_0x4c7a72=_0x160565['_queueHooks'](_0x853f93,_0x227892),_0x728473=function(){
_0x160565['dequeue'](_0x853f93,_0x227892);

};
'inprogress'===_0x50c641&&(_0x50c641=_0x4195a7['shift'](),_0x1d8f7a--);
_0x50c641&&('fx'===_0x227892&&_0x4195a7['unshift']('inprogress'),delete _0x4c7a72['stop'],_0x50c641['call'](_0x853f93,_0x728473,_0x4c7a72));
!_0x1d8f7a&&_0x4c7a72&&_0x4c7a72['empty']['fire']();

},'_queueHooks':function(_0x16946c,_0x269665){
var _0x4904c6=_0x269665+'queueHooks';
return _0x48fa92['get'](_0x16946c,_0x4904c6)||_0x48fa92['access'](_0x16946c,_0x4904c6,{
'empty':_0x160565['Callbacks']('once\x20memory')['add'](function(){
_0x48fa92['remove'](_0x16946c,[_0x269665+'queue',_0x4904c6]);

})
});

}
});
_0x160565['fn']['extend']({
'queue':function(_0x512fac,_0x59c3e5){
var _0x2a9957=0x2;
return'string'!=typeof _0x512fac&&(_0x59c3e5=_0x512fac,_0x512fac='fx',_0x2a9957--),arguments['length']<_0x2a9957?_0x160565['queue'](this[0x0],_0x512fac):void 0x0===_0x59c3e5?this:this['each'](function(){
var _0x21f071=_0x160565['queue'](this,_0x512fac,_0x59c3e5);
_0x160565['_queueHooks'](this,_0x512fac);
'fx'===_0x512fac&&'inprogress'!==_0x21f071[0x0]&&_0x160565['dequeue'](this,_0x512fac);

});

},'dequeue':function(_0x185a4d){
return this['each'](function(){
_0x160565['dequeue'](this,_0x185a4d);

});

},'clearQueue':function(_0x192b0d){
return this['queue'](_0x192b0d||'fx',[]);

},'promise':function(_0x2ccef2,_0x4b15c8){
var _0x3f9449,_0x1ff61b=0x1,_0x112b58=_0x160565['Deferred'](),_0x237b0f=this,_0x54b9f6=this['length'],_0x1c8bc8=function(){
--_0x1ff61b||_0x112b58['resolveWith'](_0x237b0f,[_0x237b0f]);

};
'string'!=typeof _0x2ccef2&&(_0x4b15c8=_0x2ccef2,_0x2ccef2=void 0x0);
for(_0x2ccef2=_0x2ccef2||'fx';
_0x54b9f6--;
)(_0x3f9449=_0x48fa92['get'](_0x237b0f[_0x54b9f6],_0x2ccef2+'queueHooks'))&&_0x3f9449['empty']&&(_0x1ff61b++,_0x3f9449['empty']['add'](_0x1c8bc8));
return _0x1c8bc8(),_0x112b58['promise'](_0x4b15c8);

}
});
var _0x305c7a=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x237df3=RegExp('^(?:([+-])=|)('+_0x305c7a+')([a-z%]*)$','i'),_0x1f944c=['Top','Right','Bottom','Left'],_0x476639=function(_0x43097b,_0x5f320f){
return _0x43097b=_0x5f320f||_0x43097b,'none'===_0x43097b['style']['display']||''===_0x43097b['style']['display']&&_0x160565['contains'](_0x43097b['ownerDocument'],_0x43097b)&&'none'===_0x160565['css'](_0x43097b,'display');

},_0x372295=function(_0x50cfef,_0x44608a,_0x28905a,_0x254205){
var _0x3b923a,_0x33fdad={

};
for(_0x3b923a in _0x44608a)_0x33fdad[_0x3b923a]=_0x50cfef['style'][_0x3b923a],_0x50cfef['style'][_0x3b923a]=_0x44608a[_0x3b923a];
_0x28905a=_0x28905a['apply'](_0x50cfef,_0x254205||[]);
for(_0x3b923a in _0x44608a)_0x50cfef['style'][_0x3b923a]=_0x33fdad[_0x3b923a];
return _0x28905a;

},_0x5c0bf7={

};
_0x160565['fn']['extend']({
'show':function(){
return _0x520f41(this,!0x0);

},'hide':function(){
return _0x520f41(this);

},'toggle':function(_0x33421a){
return'boolean'==typeof _0x33421a?_0x33421a?this['show']():this['hide']():this['each'](function(){
_0x476639(this)?_0x160565(this)['show']():_0x160565(this)['hide']();

});

}
});
var _0x26030b=/^(?:checkbox|radio)$/i,_0x3538bb=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x1bc93d=/^$|\/(?:java|ecma)script/i,_0x33a843={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x33a843['optgroup']=_0x33a843['option'];
_0x33a843['tbody']=_0x33a843['tfoot']=_0x33a843['colgroup']=_0x33a843['caption']=_0x33a843['thead'];
_0x33a843['th']=_0x33a843['td'];
var _0x46ce42=/<|&#?\w+;
/,_0x3416ec=_0x1c1c0b['createDocumentFragment']()['appendChild'](_0x1c1c0b['createElement']('div')),_0x2e22bc=_0x1c1c0b['createElement']('input');
_0x2e22bc['setAttribute']('type','radio');
_0x2e22bc['setAttribute']('checked','checked');
_0x2e22bc['setAttribute']('name','t');
_0x3416ec['appendChild'](_0x2e22bc);
_0xc72d37['checkClone']=_0x3416ec['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x3416ec['innerHTML']='<textarea>x</textarea>';
_0xc72d37['noCloneChecked']=!!_0x3416ec['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x15c6c2=_0x1c1c0b['documentElement'],_0x47afc8=/^key/,_0x3da1ad=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x12fa7f=/^([^.]*)(?:\.(.+)|)/;
_0x160565['event']={
'global':{

},'add':function(_0x35b3c1,_0x4937ca,_0x55e4ac,_0x4d406a,_0x2a5bed){
var _0x73bc97,_0x11bf25,_0x5d874e,_0x5aa6da,_0x3d476d,_0x2f4d75,_0x4b1052,_0x53e803,_0x317f06,_0x27c067;
if(_0x3d476d=_0x48fa92['get'](_0x35b3c1)){
_0x55e4ac['handler']&&(_0x73bc97=_0x55e4ac,_0x55e4ac=_0x73bc97['handler'],_0x2a5bed=_0x73bc97['selector']);
_0x2a5bed&&_0x160565['find']['matchesSelector'](_0x15c6c2,_0x2a5bed);
_0x55e4ac['guid']||(_0x55e4ac['guid']=_0x160565['guid']++);
(_0x5aa6da=_0x3d476d['events'])||(_0x5aa6da=_0x3d476d['events']={

});
(_0x11bf25=_0x3d476d['handle'])||(_0x11bf25=_0x3d476d['handle']=function(_0xb2128b){
return'undefined'!=typeof _0x160565&&_0x160565['event']['triggered']!==_0xb2128b['type']?_0x160565['event']['dispatch']['apply'](_0x35b3c1,arguments):void 0x0;

});
_0x4937ca=(_0x4937ca||'')['match'](_0x25db19)||[''];
for(_0x3d476d=_0x4937ca['length'];
_0x3d476d--;
)_0x5d874e=_0x12fa7f['exec'](_0x4937ca[_0x3d476d])||[],_0x317f06=_0x27c067=_0x5d874e[0x1],_0x5d874e=(_0x5d874e[0x2]||'')['split']('.')['sort'](),_0x317f06&&(_0x4b1052=_0x160565['event']['special'][_0x317f06]||{

},_0x317f06=(_0x2a5bed?_0x4b1052['delegateType']:_0x4b1052['bindType'])||_0x317f06,_0x4b1052=_0x160565['event']['special'][_0x317f06]||{

},_0x2f4d75=_0x160565['extend']({
'type':_0x317f06,'origType':_0x27c067,'data':_0x4d406a,'handler':_0x55e4ac,'guid':_0x55e4ac['guid'],'selector':_0x2a5bed,'needsContext':_0x2a5bed&&_0x160565['expr']['match']['needsContext']['test'](_0x2a5bed),'namespace':_0x5d874e['join']('.')
},_0x73bc97),(_0x53e803=_0x5aa6da[_0x317f06])||(_0x53e803=_0x5aa6da[_0x317f06]=[],_0x53e803['delegateCount']=0x0,_0x4b1052['setup']&&!0x1!==_0x4b1052['setup']['call'](_0x35b3c1,_0x4d406a,_0x5d874e,_0x11bf25)||_0x35b3c1['addEventListener']&&_0x35b3c1['addEventListener'](_0x317f06,_0x11bf25)),_0x4b1052['add']&&(_0x4b1052['add']['call'](_0x35b3c1,_0x2f4d75),_0x2f4d75['handler']['guid']||(_0x2f4d75['handler']['guid']=_0x55e4ac['guid'])),_0x2a5bed?_0x53e803['splice'](_0x53e803['delegateCount']++,0x0,_0x2f4d75):_0x53e803['push'](_0x2f4d75),_0x160565['event']['global'][_0x317f06]=!0x0);

}
},'remove':function(_0x12212c,_0x2d3b36,_0x1050f1,_0x6a6cef,_0x2a0eea){
var _0x27d59f,_0x196d64,_0x5628ee,_0x503195,_0x20689a,_0x68225c,_0x212f69,_0x1bc19d,_0x18b96e,_0x4dd6f9,_0xce23de,_0x3c3d1f=_0x48fa92['hasData'](_0x12212c)&&_0x48fa92['get'](_0x12212c);
if(_0x3c3d1f&&(_0x503195=_0x3c3d1f['events'])){
_0x2d3b36=(_0x2d3b36||'')['match'](_0x25db19)||[''];
for(_0x20689a=_0x2d3b36['length'];
_0x20689a--;
)if(_0x5628ee=_0x12fa7f['exec'](_0x2d3b36[_0x20689a])||[],_0x18b96e=_0xce23de=_0x5628ee[0x1],_0x4dd6f9=(_0x5628ee[0x2]||'')['split']('.')['sort'](),_0x18b96e){
_0x212f69=_0x160565['event']['special'][_0x18b96e]||{

};
_0x18b96e=(_0x6a6cef?_0x212f69['delegateType']:_0x212f69['bindType'])||_0x18b96e;
_0x1bc19d=_0x503195[_0x18b96e]||[];
_0x5628ee=_0x5628ee[0x2]&&RegExp('(^|\x5c.)'+_0x4dd6f9['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x196d64=_0x27d59f=_0x1bc19d['length'];
_0x27d59f--;
)_0x68225c=_0x1bc19d[_0x27d59f],!_0x2a0eea&&_0xce23de!==_0x68225c['origType']||_0x1050f1&&_0x1050f1['guid']!==_0x68225c['guid']||_0x5628ee&&!_0x5628ee['test'](_0x68225c['namespace'])||_0x6a6cef&&_0x6a6cef!==_0x68225c['selector']&&('**'!==_0x6a6cef||!_0x68225c['selector'])||(_0x1bc19d['splice'](_0x27d59f,0x1),_0x68225c['selector']&&_0x1bc19d['delegateCount']--,_0x212f69['remove']&&_0x212f69['remove']['call'](_0x12212c,_0x68225c));
_0x196d64&&!_0x1bc19d['length']&&(_0x212f69['teardown']&&!0x1!==_0x212f69['teardown']['call'](_0x12212c,_0x4dd6f9,_0x3c3d1f['handle'])||_0x160565['removeEvent'](_0x12212c,_0x18b96e,_0x3c3d1f['handle']),delete _0x503195[_0x18b96e]);

}else for(_0x18b96e in _0x503195)_0x160565['event']['remove'](_0x12212c,_0x18b96e+_0x2d3b36[_0x20689a],_0x1050f1,_0x6a6cef,!0x0);
_0x160565['isEmptyObject'](_0x503195)&&_0x48fa92['remove'](_0x12212c,'handle\x20events');

}
},'dispatch':function(_0x565942){
var _0x529b70=_0x160565['event']['fix'](_0x565942),_0x37255d,_0x4966a4,_0x1ffede,_0x2e9f71,_0x2c0983,_0x511d20,_0x1644f8=Array(arguments['length']);
_0x4966a4=(_0x48fa92['get'](this,'events')||{

})[_0x529b70['type']]||[];
var _0x3b0a39=_0x160565['event']['special'][_0x529b70['type']]||{

};
_0x1644f8[0x0]=_0x529b70;
for(_0x37255d=0x1;
_0x37255d<arguments['length'];
_0x37255d++)_0x1644f8[_0x37255d]=arguments[_0x37255d];
if(_0x529b70['delegateTarget']=this,!_0x3b0a39['preDispatch']||!0x1!==_0x3b0a39['preDispatch']['call'](this,_0x529b70)){
_0x511d20=_0x160565['event']['handlers']['call'](this,_0x529b70,_0x4966a4);
for(_0x37255d=0x0;
(_0x2e9f71=_0x511d20[_0x37255d++])&&!_0x529b70['isPropagationStopped']();
){
_0x529b70['currentTarget']=_0x2e9f71['elem'];
for(_0x4966a4=0x0;
(_0x2c0983=_0x2e9f71['handlers'][_0x4966a4++])&&!_0x529b70['isImmediatePropagationStopped']();
)_0x529b70['rnamespace']&&!_0x529b70['rnamespace']['test'](_0x2c0983['namespace'])||(_0x529b70['handleObj']=_0x2c0983,_0x529b70['data']=_0x2c0983['data'],_0x1ffede=((_0x160565['event']['special'][_0x2c0983['origType']]||{

})['handle']||_0x2c0983['handler'])['apply'](_0x2e9f71['elem'],_0x1644f8),void 0x0!==_0x1ffede&&!0x1===(_0x529b70['result']=_0x1ffede)&&(_0x529b70['preventDefault'](),_0x529b70['stopPropagation']()));

}return _0x3b0a39['postDispatch']&&_0x3b0a39['postDispatch']['call'](this,_0x529b70),_0x529b70['result'];

}
},'handlers':function(_0x41f3c8,_0x3bdd45){
var _0x286418,_0x42ca59,_0x55cec4,_0x3b2fa2,_0xd88b25,_0x560958=[],_0x162b71=_0x3bdd45['delegateCount'],_0x479d99=_0x41f3c8['target'];
if(_0x162b71&&_0x479d99['nodeType']&&!('click'===_0x41f3c8['type']&&0x1<=_0x41f3c8['button']))for(;
_0x479d99!==this;
_0x479d99=_0x479d99['parentNode']||this)if(0x1===_0x479d99['nodeType']&&('click'!==_0x41f3c8['type']||!0x0!==_0x479d99['disabled'])){
_0x3b2fa2=[];
_0xd88b25={

};
for(_0x286418=0x0;
_0x286418<_0x162b71;
_0x286418++)_0x42ca59=_0x3bdd45[_0x286418],_0x55cec4=_0x42ca59['selector']+'\x20',void 0x0===_0xd88b25[_0x55cec4]&&(_0xd88b25[_0x55cec4]=_0x42ca59['needsContext']?-0x1<_0x160565(_0x55cec4,this)['index'](_0x479d99):_0x160565['find'](_0x55cec4,this,null,[_0x479d99])['length']),_0xd88b25[_0x55cec4]&&_0x3b2fa2['push'](_0x42ca59);
_0x3b2fa2['length']&&_0x560958['push']({
'elem':_0x479d99,'handlers':_0x3b2fa2
});

}return _0x479d99=this,_0x162b71<_0x3bdd45['length']&&_0x560958['push']({
'elem':_0x479d99,'handlers':_0x3bdd45['slice'](_0x162b71)
}),_0x560958;

},'addProp':function(_0x35aa62,_0x3077b1){
Object['defineProperty'](_0x160565['Event']['prototype'],_0x35aa62,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x160565['isFunction'](_0x3077b1)?function(){
if(this['originalEvent'])return _0x3077b1(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x35aa62];

},'set':function(_0x30500f){
Object['defineProperty'](this,_0x35aa62,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x30500f
});

}
});

},'fix':function(_0x39822c){
return _0x39822c[_0x160565['expando']]?_0x39822c:new _0x160565['Event'](_0x39822c);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x566737()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x566737()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x4b27f2(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x4437b3){
return _0x4b27f2(_0x4437b3['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x53206d){
void 0x0!==_0x53206d['result']&&_0x53206d['originalEvent']&&(_0x53206d['originalEvent']['returnValue']=_0x53206d['result']);

}
}
}
};
_0x160565['removeEvent']=function(_0x16da3e,_0x595e7d,_0x2a5ec3){
_0x16da3e['removeEventListener']&&_0x16da3e['removeEventListener'](_0x595e7d,_0x2a5ec3);

};
_0x160565['Event']=function(_0x3f5d61,_0x49e32d){
return this instanceof _0x160565['Event']?(_0x3f5d61&&_0x3f5d61['type']?(this['originalEvent']=_0x3f5d61,this['type']=_0x3f5d61['type'],this['isDefaultPrevented']=_0x3f5d61['defaultPrevented']||void 0x0===_0x3f5d61['defaultPrevented']&&!0x1===_0x3f5d61['returnValue']?_0x4e7916:_0x543aba,this['target']=_0x3f5d61['target']&&0x3===_0x3f5d61['target']['nodeType']?_0x3f5d61['target']['parentNode']:_0x3f5d61['target'],this['currentTarget']=_0x3f5d61['currentTarget'],this['relatedTarget']=_0x3f5d61['relatedTarget']):this['type']=_0x3f5d61,_0x49e32d&&_0x160565['extend'](this,_0x49e32d),this['timeStamp']=_0x3f5d61&&_0x3f5d61['timeStamp']||_0x160565['now'](),void(this[_0x160565['expando']]=!0x0)):new _0x160565['Event'](_0x3f5d61,_0x49e32d);

};
_0x160565['Event']['prototype']={
'constructor':_0x160565['Event'],'isDefaultPrevented':_0x543aba,'isPropagationStopped':_0x543aba,'isImmediatePropagationStopped':_0x543aba,'isSimulated':!0x1,'preventDefault':function(){
var _0x228c39=this['originalEvent'];
this['isDefaultPrevented']=_0x4e7916;
_0x228c39&&!this['isSimulated']&&_0x228c39['preventDefault']();

},'stopPropagation':function(){
var _0x11ec28=this['originalEvent'];
this['isPropagationStopped']=_0x4e7916;
_0x11ec28&&!this['isSimulated']&&_0x11ec28['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x17c829=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x4e7916;
_0x17c829&&!this['isSimulated']&&_0x17c829['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x160565['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charMode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x4ab251){
var _0x138fa3=_0x4ab251['button'];
return null==_0x4ab251['which']&&_0x47afc8['test'](_0x4ab251['type'])?null!=_0x4ab251['charMode']?_0x4ab251['charMode']:_0x4ab251['keyCode']:!_0x4ab251['which']&&void 0x0!==_0x138fa3&&_0x3da1ad['test'](_0x4ab251['type'])?0x1&_0x138fa3?0x1:0x2&_0x138fa3?0x3:0x4&_0x138fa3?0x2:0x0:_0x4ab251['which'];

}
},_0x160565['event']['addProp']);
_0x160565['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x2f849d,_0x464612){
_0x160565['event']['special'][_0x2f849d]={
'delegateType':_0x464612,'bindType':_0x464612,'handle':function(_0x589f9c){
var _0x2c9cb4,_0x322f07=_0x589f9c['relatedTarget'],_0x433a40=_0x589f9c['handleObj'];
return _0x322f07&&(_0x322f07===this||_0x160565['contains'](this,_0x322f07))||(_0x589f9c['type']=_0x433a40['origType'],_0x2c9cb4=_0x433a40['handler']['apply'](this,arguments),_0x589f9c['type']=_0x464612),_0x2c9cb4;

}
};

});
_0x160565['fn']['extend']({
'on':function(_0x3e37c7,_0x5c8e8b,_0x4a1d31,_0x59528e){
return _0x3f1120(this,_0x3e37c7,_0x5c8e8b,_0x4a1d31,_0x59528e);

},'one':function(_0x199936,_0x27ee0c,_0x312e8c,_0x1f3cf6){
return _0x3f1120(this,_0x199936,_0x27ee0c,_0x312e8c,_0x1f3cf6,0x1);

},'off':function(_0x1e48d8,_0x4e851e,_0x42a984){
var _0x3e856f,_0x3436e0;
if(_0x1e48d8&&_0x1e48d8['preventDefault']&&_0x1e48d8['handleObj'])return _0x3e856f=_0x1e48d8['handleObj'],_0x160565(_0x1e48d8['delegateTarget'])['off'](_0x3e856f['namespace']?_0x3e856f['origType']+'.'+_0x3e856f['namespace']:_0x3e856f['origType'],_0x3e856f['selector'],_0x3e856f['handler']),this;
if('object'==typeof _0x1e48d8){
for(_0x3436e0 in _0x1e48d8)this['off'](_0x3436e0,_0x4e851e,_0x1e48d8[_0x3436e0]);
return this;

}return!0x1!==_0x4e851e&&'function'!=typeof _0x4e851e||(_0x42a984=_0x4e851e,_0x4e851e=void 0x0),!0x1===_0x42a984&&(_0x42a984=_0x543aba),this['each'](function(){
_0x160565['event']['remove'](this,_0x1e48d8,_0x42a984,_0x4e851e);

});

}
});
var _0x42f45f=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x31130c=/<script|<style|<link/i,_0x252c12=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x364733=/^true\/(.*)/,_0x66d30c=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x160565['extend']({
'htmlPrefilter':function(_0x2b3a33){
return _0x2b3a33['replace'](_0x42f45f,'<$1></$2>');

},'clone':function(_0x5b1997,_0x2f034d,_0x59e66c){
var _0x565064,_0x359baa,_0x5ebe8a,_0x27af0a,_0x43aa30=_0x5b1997['cloneNode'](!0x0),_0x4c57e7=_0x160565['contains'](_0x5b1997['ownerDocument'],_0x5b1997);
if(!_0xc72d37['noCloneChecked']&&!(0x1!==_0x5b1997['nodeType']&&0xb!==_0x5b1997['nodeType']||_0x160565['isXMLDoc'](_0x5b1997))){
_0x27af0a=_0x30f30f(_0x43aa30);
_0x5ebe8a=_0x30f30f(_0x5b1997);
_0x565064=0x0;
for(_0x359baa=_0x5ebe8a['length'];
_0x565064<_0x359baa;
_0x565064++){
var _0x165b9d=_0x5ebe8a[_0x565064],_0x31c217=_0x27af0a[_0x565064],_0x3a8f14=_0x31c217['nodeName']['toLowerCase']();
'input'===_0x3a8f14&&_0x26030b['test'](_0x165b9d['type'])?_0x31c217['checked']=_0x165b9d['checked']:'input'!==_0x3a8f14&&'textarea'!==_0x3a8f14||(_0x31c217['defaultValue']=_0x165b9d['defaultValue']);

}
}if(_0x2f034d)if(_0x59e66c){
_0x5ebe8a=_0x5ebe8a||_0x30f30f(_0x5b1997);
_0x27af0a=_0x27af0a||_0x30f30f(_0x43aa30);
_0x565064=0x0;
for(_0x359baa=_0x5ebe8a['length'];
_0x565064<_0x359baa;
_0x565064++)_0x3beefc(_0x5ebe8a[_0x565064],_0x27af0a[_0x565064]);

}else _0x3beefc(_0x5b1997,_0x43aa30);
return _0x27af0a=_0x30f30f(_0x43aa30,'script'),0x0<_0x27af0a['length']&&_0x537a2a(_0x27af0a,!_0x4c57e7&&_0x30f30f(_0x5b1997,'script')),_0x43aa30;

},'cleanData':function(_0x9df9ec){
for(var _0x21ff3f,_0x3af529,_0x35061a,_0x364993=_0x160565['event']['special'],_0x6dd19c=0x0;
void 0x0!==(_0x3af529=_0x9df9ec[_0x6dd19c]);
_0x6dd19c++)if(_0x4691bf(_0x3af529)){
if(_0x21ff3f=_0x3af529[_0x48fa92['expando']]){
if(_0x21ff3f['events'])for(_0x35061a in _0x21ff3f['events'])_0x364993[_0x35061a]?_0x160565['event']['remove'](_0x3af529,_0x35061a):_0x160565['removeEvent'](_0x3af529,_0x35061a,_0x21ff3f['handle']);
_0x3af529[_0x48fa92['expando']]=void 0x0;

}_0x3af529[_0x11a0b7['expando']]&&(_0x3af529[_0x11a0b7['expando']]=void 0x0);

}
}
});
_0x160565['fn']['extend']({
'detach':function(_0x57c5a6){
return _0x208e0f(this,_0x57c5a6,!0x0);

},'remove':function(_0x1ff821){
return _0x208e0f(this,_0x1ff821);

},'text':function(_0xaf3c83){
return _0x2ffb0f(this,function(_0x3f9a85){
return void 0x0===_0x3f9a85?_0x160565['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x3f9a85);

});

},null,_0xaf3c83,arguments['length']);

},'append':function(){
return _0x1a6da3(this,arguments,function(_0x3386fd){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x2f8df8(this,_0x3386fd)['appendChild'](_0x3386fd);

});

},'prepend':function(){
return _0x1a6da3(this,arguments,function(_0x276b2d){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x64e8f4=_0x2f8df8(this,_0x276b2d);
_0x64e8f4['insertBefore'](_0x276b2d,_0x64e8f4['firstChild']);

}
});

},'before':function(){
return _0x1a6da3(this,arguments,function(_0x41c5c1){
this['parentNode']&&this['parentNode']['insertBefore'](_0x41c5c1,this);

});

},'after':function(){
return _0x1a6da3(this,arguments,function(_0x3aaf64){
this['parentNode']&&this['parentNode']['insertBefore'](_0x3aaf64,this['nextSibling']);

});

},'empty':function(){
for(var _0x3c3a50,_0x35a4ba=0x0;
null!=(_0x3c3a50=this[_0x35a4ba]);
_0x35a4ba++)0x1===_0x3c3a50['nodeType']&&(_0x160565['cleanData'](_0x30f30f(_0x3c3a50,!0x1)),_0x3c3a50['textContent']='');
return this;

},'clone':function(_0x4d64a6,_0x2872dc){
return _0x4d64a6=null!=_0x4d64a6&&_0x4d64a6,_0x2872dc=null==_0x2872dc?_0x4d64a6:_0x2872dc,this['map'](function(){
return _0x160565['clone'](this,_0x4d64a6,_0x2872dc);

});

},'html':function(_0x366a9b){
return _0x2ffb0f(this,function(_0x387a4a){
var _0x3d6b31=this[0x0]||{

},_0x28df9b=0x0,_0x1ba1f5=this['length'];
if(void 0x0===_0x387a4a&&0x1===_0x3d6b31['nodeType'])return _0x3d6b31['innerHTML'];
if('string'==typeof _0x387a4a&&!_0x31130c['test'](_0x387a4a)&&!_0x33a843[(_0x3538bb['exec'](_0x387a4a)||['',''])[0x1]['toLowerCase']()]){
_0x387a4a=_0x160565['htmlPrefilter'](_0x387a4a);
try{
for(;
_0x28df9b<_0x1ba1f5;
_0x28df9b++)_0x3d6b31=this[_0x28df9b]||{

},0x1===_0x3d6b31['nodeType']&&(_0x160565['cleanData'](_0x30f30f(_0x3d6b31,!0x1)),_0x3d6b31['innerHTML']=_0x387a4a);
_0x3d6b31=0x0;

}catch(_0x5b272a){

}
}_0x3d6b31&&this['empty']()['append'](_0x387a4a);

},null,_0x366a9b,arguments['length']);

},'replaceWith':function(){
var _0x58c0f4=[];
return _0x1a6da3(this,arguments,function(_0x358eed){
var _0x19ea37=this['parentNode'];
0x0>_0x160565['inArray'](this,_0x58c0f4)&&(_0x160565['cleanData'](_0x30f30f(this)),_0x19ea37&&_0x19ea37['replaceChild'](_0x358eed,this));

},_0x58c0f4);

}
});
_0x160565['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x1cbb2a,_0x8af06c){
_0x160565['fn'][_0x1cbb2a]=function(_0x7a492f){
for(var _0x3773a2=[],_0x3e0c5d=_0x160565(_0x7a492f),_0x16f60a=_0x3e0c5d['length']-0x1,_0x5af0b8=0x0;
_0x5af0b8<=_0x16f60a;
_0x5af0b8++)_0x7a492f=_0x5af0b8===_0x16f60a?this:this['clone'](!0x0),_0x160565(_0x3e0c5d[_0x5af0b8])[_0x8af06c](_0x7a492f),_0x5d3f37['apply'](_0x3773a2,_0x7a492f['get']());
return this['pushStack'](_0x3773a2);

};

});
var _0x2ae64f=/^margin/,_0x3f9f92=RegExp('^('+_0x305c7a+')(?!px)[a-z%]+$','i'),_0x3cb31d=function(_0x1a2a0c){
var _0x2e9685=_0x1a2a0c['ownerDocument']['defaultView'];
return _0x2e9685&&_0x2e9685['opener']||(_0x2e9685=_0x30ceda),_0x2e9685['getComputedStyle'](_0x1a2a0c);

},_0x51a100=function(){
if(_0x157d12){
_0x157d12['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x157d12['innerHTML']='';
_0x15c6c2['appendChild'](_0x299947);
var _0x52d5f8=_0x30ceda['getComputedStyle'](_0x157d12);
_0x433d5f='1%'!==_0x52d5f8['top'];
_0x3dd49a='2px'===_0x52d5f8['marginLeft'];
_0x37ee85='4px'===_0x52d5f8['width'];
_0x157d12['style']['marginRight']='50%';
_0x435da6='4px'===_0x52d5f8['marginRight'];
_0x15c6c2['removeChild'](_0x299947);
_0x157d12=null;

}
},_0x433d5f,_0x37ee85,_0x435da6,_0x3dd49a,_0x299947=_0x1c1c0b['createElement']('div'),_0x157d12=_0x1c1c0b['createElement']('div');
_0x157d12['style']&&(_0x157d12['style']['backgroundClip']='content-box',_0x157d12['cloneNode'](!0x0)['style']['backgroundClip']='',_0xc72d37['clearCloneStyle']='content-box'===_0x157d12['style']['backgroundClip'],_0x299947['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x299947['appendChild'](_0x157d12),_0x160565['extend'](_0xc72d37,{
'pixelPosition':function(){
return _0x51a100(),_0x433d5f;

},'boxSizingReliable':function(){
return _0x51a100(),_0x37ee85;

},'pixelMarginRight':function(){
return _0x51a100(),_0x435da6;

},'reliableMarginLeft':function(){
return _0x51a100(),_0x3dd49a;

}
}));
!0x0;
var _0x469261=/^(none|table(?!-c[ea]).+)/,_0x112b68=/^--/,_0x886364={
'position':'absolute','visibility':'hidden','display':'block'
},_0x374b7f={
'letterSpacing':'0','fontWeight':'400'
},_0x50de9a=['Webkit','Moz','ms'],_0x4eea37=_0x1c1c0b['createElement']('div')['style'];
_0x160565['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x397755,_0x3382d9){
if(_0x3382d9){
var _0x3c4152=_0x5208e6(_0x397755,'opacity');
return''===_0x3c4152?'1':_0x3c4152;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x2bfced,_0x32f89a,_0x204aef,_0x47a138){
if(_0x2bfced&&0x3!==_0x2bfced['nodeType']&&0x8!==_0x2bfced['nodeType']&&_0x2bfced['style']){
var _0x3436d0,_0x27749c,_0x55364d,_0x390285=_0x160565['camelCase'](_0x32f89a),_0x40eb6b=_0x112b68['test'](_0x32f89a),_0x3c7591=_0x2bfced['style'];
return _0x40eb6b||(_0x32f89a=_0x1b28dd(_0x390285)),_0x55364d=_0x160565['cssHooks'][_0x32f89a]||_0x160565['cssHooks'][_0x390285],void 0x0===_0x204aef?_0x55364d&&'get'in _0x55364d&&void 0x0!==(_0x3436d0=_0x55364d['get'](_0x2bfced,!0x1,_0x47a138))?_0x3436d0:_0x3c7591[_0x32f89a]:(_0x27749c=typeof _0x204aef,'string'===_0x27749c&&(_0x3436d0=_0x237df3['exec'](_0x204aef))&&_0x3436d0[0x1]&&(_0x204aef=_0x4ba5f1(_0x2bfced,_0x32f89a,_0x3436d0),_0x27749c='number'),null!=_0x204aef&&_0x204aef===_0x204aef&&('number'===_0x27749c&&(_0x204aef+=_0x3436d0&&_0x3436d0[0x3]||(_0x160565['cssNumber'][_0x390285]?'':'px')),_0xc72d37['clearCloneStyle']||''!==_0x204aef||0x0!==_0x32f89a['indexOf']('background')||(_0x3c7591[_0x32f89a]='inherit'),_0x55364d&&'set'in _0x55364d&&void 0x0===(_0x204aef=_0x55364d['set'](_0x2bfced,_0x204aef,_0x47a138))||(_0x40eb6b?_0x3c7591['setProperty'](_0x32f89a,_0x204aef):_0x3c7591[_0x32f89a]=_0x204aef)),void 0x0);

}
},'css':function(_0x57b35c,_0x47860d,_0x3e082c,_0x20a79b){
var _0x34c7d3,_0x2c8024,_0x1c21fd,_0x547d03=_0x160565['camelCase'](_0x47860d);
return _0x112b68['test'](_0x47860d)||(_0x47860d=_0x1b28dd(_0x547d03)),_0x1c21fd=_0x160565['cssHooks'][_0x47860d]||_0x160565['cssHooks'][_0x547d03],_0x1c21fd&&'get'in _0x1c21fd&&(_0x34c7d3=_0x1c21fd['get'](_0x57b35c,!0x0,_0x3e082c)),void 0x0===_0x34c7d3&&(_0x34c7d3=_0x5208e6(_0x57b35c,_0x47860d,_0x20a79b)),'normal'===_0x34c7d3&&_0x47860d in _0x374b7f&&(_0x34c7d3=_0x374b7f[_0x47860d]),''===_0x3e082c||_0x3e082c?(_0x2c8024=parseFloat(_0x34c7d3),!0x0===_0x3e082c||isFinite(_0x2c8024)?_0x2c8024||0x0:_0x34c7d3):_0x34c7d3;

}
});
_0x160565['each'](['height','width'],function(_0x2bdd12,_0x3e97f8){
_0x160565['cssHooks'][_0x3e97f8]={
'get':function(_0x52f2d3,_0x397fb9,_0xce9483){
if(_0x397fb9)return!_0x469261['test'](_0x160565['css'](_0x52f2d3,'display'))||_0x52f2d3['getClientRects']()['length']&&_0x52f2d3['getBoundingClientRect']()['width']?_0x115e69(_0x52f2d3,_0x3e97f8,_0xce9483):_0x372295(_0x52f2d3,_0x886364,function(){
return _0x115e69(_0x52f2d3,_0x3e97f8,_0xce9483);

});

},'set':function(_0x19f2bc,_0x56f138,_0x2e04e5){
var _0x276591,_0xc2dc4=_0x2e04e5&&_0x3cb31d(_0x19f2bc);
_0x2e04e5=_0x2e04e5&&_0x30b325(_0x19f2bc,_0x3e97f8,_0x2e04e5,'border-box'===_0x160565['css'](_0x19f2bc,'boxSizing',!0x1,_0xc2dc4),_0xc2dc4);
return _0x2e04e5&&(_0x276591=_0x237df3['exec'](_0x56f138))&&'px'!==(_0x276591[0x3]||'px')&&(_0x19f2bc['style'][_0x3e97f8]=_0x56f138,_0x56f138=_0x160565['css'](_0x19f2bc,_0x3e97f8)),_0x13219d(_0x19f2bc,_0x56f138,_0x2e04e5);

}
};

});
_0x160565['cssHooks']['marginLeft']=_0x22c51e(_0xc72d37['reliableMarginLeft'],function(_0x7f249a,_0x48cb1f){
if(_0x48cb1f)return(parseFloat(_0x5208e6(_0x7f249a,'marginLeft'))||_0x7f249a['getBoundingClientRect']()['left']-_0x372295(_0x7f249a,{
'marginLeft':0x0
},function(){
return _0x7f249a['getBoundingClientRect']()['left'];

}))+'px';

});
_0x160565['each']({
'margin':'','padding':'','border':'Width'
},function(_0x3bb9bb,_0x3395c6){
_0x160565['cssHooks'][_0x3bb9bb+_0x3395c6]={
'expand':function(_0x33a404){
var _0x355d5e=0x0,_0x32f9ae={

};
for(_0x33a404='string'==typeof _0x33a404?_0x33a404['split']('\x20'):[_0x33a404];
0x4>_0x355d5e;
_0x355d5e++)_0x32f9ae[_0x3bb9bb+_0x1f944c[_0x355d5e]+_0x3395c6]=_0x33a404[_0x355d5e]||_0x33a404[_0x355d5e-0x2]||_0x33a404[0x0];
return _0x32f9ae;

}
};
_0x2ae64f['test'](_0x3bb9bb)||(_0x160565['cssHooks'][_0x3bb9bb+_0x3395c6]['set']=_0x13219d);

});
_0x160565['fn']['extend']({
'css':function(_0x5206d8,_0x260bf3){
return _0x2ffb0f(this,function(_0xb1ef4f,_0x171034,_0x35a39e){
var _0x531591,_0x162e7a={

},_0x4a5911=0x0;
if(Array['isArray'](_0x171034)){
_0x35a39e=_0x3cb31d(_0xb1ef4f);
for(_0x531591=_0x171034['length'];
_0x4a5911<_0x531591;
_0x4a5911++)_0x162e7a[_0x171034[_0x4a5911]]=_0x160565['css'](_0xb1ef4f,_0x171034[_0x4a5911],!0x1,_0x35a39e);
return _0x162e7a;

}return void 0x0!==_0x35a39e?_0x160565['style'](_0xb1ef4f,_0x171034,_0x35a39e):_0x160565['css'](_0xb1ef4f,_0x171034);

},_0x5206d8,_0x260bf3,0x1<arguments['length']);

}
});
_0x160565['Tween']=_0xb0237e;
_0xb0237e['prototype']={
'constructor':_0xb0237e,'init':function(_0x744806,_0x3890c8,_0x565d56,_0x59da73,_0x8d7f9f,_0x15dc9d){
this['elem']=_0x744806;
this['prop']=_0x565d56;
this['easing']=_0x8d7f9f||_0x160565['easing']['_default'];
this['options']=_0x3890c8;
this['start']=this['now']=this['cur']();
this['end']=_0x59da73;
this['unit']=_0x15dc9d||(_0x160565['cssNumber'][_0x565d56]?'':'px');

},'cur':function(){
var _0x5b8ae2=_0xb0237e['propHooks'][this['prop']];
return _0x5b8ae2&&_0x5b8ae2['get']?_0x5b8ae2['get'](this):_0xb0237e['propHooks']['_default']['get'](this);

},'run':function(_0x26f4d2){
var _0x576943,_0x5e66c9=_0xb0237e['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x576943=_0x160565['easing'][this['easing']](_0x26f4d2,this['options']['duration']*_0x26f4d2,0x0,0x1,this['options']['duration']):this['pos']=_0x576943=_0x26f4d2,this['now']=(this['end']-this['start'])*_0x576943+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x5e66c9&&_0x5e66c9['set']?_0x5e66c9['set'](this):_0xb0237e['propHooks']['_default']['set'](this),this;

}
};
_0xb0237e['prototype']['init']['prototype']=_0xb0237e['prototype'];
_0xb0237e['propHooks']={
'_default':{
'get':function(_0x4e60fd){
var _0x1fbcbb;
return 0x1!==_0x4e60fd['elem']['nodeType']||null!=_0x4e60fd['elem'][_0x4e60fd['prop']]&&null==_0x4e60fd['elem']['style'][_0x4e60fd['prop']]?_0x4e60fd['elem'][_0x4e60fd['prop']]:(_0x1fbcbb=_0x160565['css'](_0x4e60fd['elem'],_0x4e60fd['prop'],''),_0x1fbcbb&&'auto'!==_0x1fbcbb?_0x1fbcbb:0x0);

},'set':function(_0x2a7f83){
_0x160565['fx']['step'][_0x2a7f83['prop']]?_0x160565['fx']['step'][_0x2a7f83['prop']](_0x2a7f83):0x1!==_0x2a7f83['elem']['nodeType']||null==_0x2a7f83['elem']['style'][_0x160565['cssProps'][_0x2a7f83['prop']]]&&!_0x160565['cssHooks'][_0x2a7f83['prop']]?_0x2a7f83['elem'][_0x2a7f83['prop']]=_0x2a7f83['now']:_0x160565['style'](_0x2a7f83['elem'],_0x2a7f83['prop'],_0x2a7f83['now']+_0x2a7f83['unit']);

}
}
};
_0xb0237e['propHooks']['scrollTop']=_0xb0237e['propHooks']['scrollLeft']={
'set':function(_0x5c1471){
_0x5c1471['elem']['nodeType']&&_0x5c1471['elem']['parentNode']&&(_0x5c1471['elem'][_0x5c1471['prop']]=_0x5c1471['now']);

}
};
_0x160565['easing']={
'linear':function(_0x58c628){
return _0x58c628;

},'swing':function(_0x369d9e){
return 0.5-Math['cos'](_0x369d9e*Math['PI'])/0x2;

},'_default':'swing'
};
_0x160565['fx']=_0xb0237e['prototype']['init'];
_0x160565['fx']['step']={

};
var _0x4fb608,_0x1cf16a,_0x4089bc=/^(?:toggle|show|hide)$/,_0x4f6929=/queueHooks$/;
_0x160565['Animation']=_0x160565['extend'](_0xa7156b,{
'tweeners':{
'*':[function(_0x19927e,_0x15974e){
var _0x51bc02=this['createTween'](_0x19927e,_0x15974e);
return _0x4ba5f1(_0x51bc02['elem'],_0x19927e,_0x237df3['exec'](_0x15974e),_0x51bc02),_0x51bc02;

}]
},'tweener':function(_0xb0dc80,_0x584f0b){
_0x160565['isFunction'](_0xb0dc80)?(_0x584f0b=_0xb0dc80,_0xb0dc80=['*']):_0xb0dc80=_0xb0dc80['match'](_0x25db19);
for(var _0x38f2f8,_0x2f43da=0x0,_0x382a1f=_0xb0dc80['length'];
_0x2f43da<_0x382a1f;
_0x2f43da++)_0x38f2f8=_0xb0dc80[_0x2f43da],_0xa7156b['tweeners'][_0x38f2f8]=_0xa7156b['tweeners'][_0x38f2f8]||[],_0xa7156b['tweeners'][_0x38f2f8]['unshift'](_0x584f0b);

},'prefilters':[function(_0x86fc75,_0x5d0831,_0x1fe8e3){
var _0x368d35,_0x4e9388,_0x5a97b6,_0x55e71e,_0x4ae184,_0x4592e1,_0x48e5c6,_0x51ef08,_0x25c99e='width'in _0x5d0831||'height'in _0x5d0831,_0x3ed323=this,_0x5f2d57={

},_0x38f3db=_0x86fc75['style'],_0x554eea=_0x86fc75['nodeType']&&_0x476639(_0x86fc75),_0x21d881=_0x48fa92['get'](_0x86fc75,'fxshow');
_0x1fe8e3['queue']||(_0x55e71e=_0x160565['_queueHooks'](_0x86fc75,'fx'),null==_0x55e71e['unqueued']&&(_0x55e71e['unqueued']=0x0,_0x4ae184=_0x55e71e['empty']['fire'],_0x55e71e['empty']['fire']=function(){
_0x55e71e['unqueued']||_0x4ae184();

}),_0x55e71e['unqueued']++,_0x3ed323['always'](function(){
_0x3ed323['always'](function(){
_0x55e71e['unqueued']--;
_0x160565['queue'](_0x86fc75,'fx')['length']||_0x55e71e['empty']['fire']();

});

}));
for(_0x368d35 in _0x5d0831)if(_0x4e9388=_0x5d0831[_0x368d35],_0x4089bc['test'](_0x4e9388)){
if(delete _0x5d0831[_0x368d35],_0x5a97b6=_0x5a97b6||'toggle'===_0x4e9388,_0x4e9388===(_0x554eea?'hide':'show')){
if('show'!==_0x4e9388||!_0x21d881||void 0x0===_0x21d881[_0x368d35])continue;
_0x554eea=!0x0;

}_0x5f2d57[_0x368d35]=_0x21d881&&_0x21d881[_0x368d35]||_0x160565['style'](_0x86fc75,_0x368d35);

}if(_0x4592e1=!_0x160565['isEmptyObject'](_0x5d0831),_0x4592e1||!_0x160565['isEmptyObject'](_0x5f2d57))for(_0x368d35 in(_0x25c99e&&0x1===_0x86fc75['nodeType']&&(_0x1fe8e3['overflow']=[_0x38f3db['overflow'],_0x38f3db['overflowX'],_0x38f3db['overflowY']],_0x48e5c6=_0x21d881&&_0x21d881['display'],null==_0x48e5c6&&(_0x48e5c6=_0x48fa92['get'](_0x86fc75,'display')),_0x51ef08=_0x160565['css'](_0x86fc75,'display'),'none'===_0x51ef08&&(_0x48e5c6?_0x51ef08=_0x48e5c6:(_0x520f41([_0x86fc75],!0x0),_0x48e5c6=_0x86fc75['style']['display']||_0x48e5c6,_0x51ef08=_0x160565['css'](_0x86fc75,'display'),_0x520f41([_0x86fc75]))),('inline'===_0x51ef08||'inline-block'===_0x51ef08&&null!=_0x48e5c6)&&'none'===_0x160565['css'](_0x86fc75,'float')&&(_0x4592e1||(_0x3ed323['done'](function(){
_0x38f3db['display']=_0x48e5c6;

}),null==_0x48e5c6&&(_0x51ef08=_0x38f3db['display'],_0x48e5c6='none'===_0x51ef08?'':_0x51ef08)),_0x38f3db['display']='inline-block')),_0x1fe8e3['overflow']&&(_0x38f3db['overflow']='hidden',_0x3ed323['always'](function(){
_0x38f3db['overflow']=_0x1fe8e3['overflow'][0x0];
_0x38f3db['overflowX']=_0x1fe8e3['overflow'][0x1];
_0x38f3db['overflowY']=_0x1fe8e3['overflow'][0x2];

})),_0x4592e1=!0x1,_0x5f2d57))_0x4592e1||(_0x21d881?'hidden'in _0x21d881&&(_0x554eea=_0x21d881['hidden']):_0x21d881=_0x48fa92['access'](_0x86fc75,'fxshow',{
'display':_0x48e5c6
}),_0x5a97b6&&(_0x21d881['hidden']=!_0x554eea),_0x554eea&&_0x520f41([_0x86fc75],!0x0),_0x3ed323['done'](function(){
_0x554eea||_0x520f41([_0x86fc75]);
_0x48fa92['remove'](_0x86fc75,'fxshow');
for(_0x368d35 in _0x5f2d57)_0x160565['style'](_0x86fc75,_0x368d35,_0x5f2d57[_0x368d35]);

})),_0x4592e1=_0x280316(_0x554eea?_0x21d881[_0x368d35]:0x0,_0x368d35,_0x3ed323),_0x368d35 in _0x21d881||(_0x21d881[_0x368d35]=_0x4592e1['start'],_0x554eea&&(_0x4592e1['end']=_0x4592e1['start'],_0x4592e1['start']=0x0));

}],'prefilter':function(_0xd9fbc4,_0x275a3b){
_0x275a3b?_0xa7156b['prefilters']['unshift'](_0xd9fbc4):_0xa7156b['prefilters']['push'](_0xd9fbc4);

}
});
_0x160565['speed']=function(_0x41de3a,_0x45987b,_0x4bd346){
var _0x208c50=_0x41de3a&&'object'==typeof _0x41de3a?_0x160565['extend']({

},_0x41de3a):{
'complete':_0x4bd346||!_0x4bd346&&_0x45987b||_0x160565['isFunction'](_0x41de3a)&&_0x41de3a,'duration':_0x41de3a,'easing':_0x4bd346&&_0x45987b||_0x45987b&&!_0x160565['isFunction'](_0x45987b)&&_0x45987b
};
return _0x160565['fx']['off']?_0x208c50['duration']=0x0:'number'!=typeof _0x208c50['duration']&&(_0x208c50['duration']in _0x160565['fx']['speeds']?_0x208c50['duration']=_0x160565['fx']['speeds'][_0x208c50['duration']]:_0x208c50['duration']=_0x160565['fx']['speeds']['_default']),null!=_0x208c50['queue']&&!0x0!==_0x208c50['queue']||(_0x208c50['queue']='fx'),_0x208c50['old']=_0x208c50['complete'],_0x208c50['complete']=function(){
_0x160565['isFunction'](_0x208c50['old'])&&_0x208c50['old']['call'](this);
_0x208c50['queue']&&_0x160565['dequeue'](this,_0x208c50['queue']);

},_0x208c50;

};
_0x160565['fn']['extend']({
'fadeTo':function(_0x2f4017,_0x407472,_0x1ddf27,_0x21b1ce){
return this['filter'](_0x476639)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x407472
},_0x2f4017,_0x1ddf27,_0x21b1ce);

},'animate':function(_0x2b9e53,_0x135da0,_0x221964,_0x1d8096){
var _0x3f320d=_0x160565['isEmptyObject'](_0x2b9e53),_0x48ad07=_0x160565['speed'](_0x135da0,_0x221964,_0x1d8096);
_0x135da0=function(){
var _0x1d9c8a=_0xa7156b(this,_0x160565['extend']({

},_0x2b9e53),_0x48ad07);
(_0x3f320d||_0x48fa92['get'](this,'finish'))&&_0x1d9c8a['stop'](!0x0);

};
return _0x135da0['finish']=_0x135da0,_0x3f320d||!0x1===_0x48ad07['queue']?this['each'](_0x135da0):this['queue'](_0x48ad07['queue'],_0x135da0);

},'stop':function(_0x1599f9,_0x4f9e13,_0x46b2fc){
var _0x34e094=function(_0xbfafc6){
var _0x597177=_0xbfafc6['stop'];
delete _0xbfafc6['stop'];
_0x597177(_0x46b2fc);

};
return'string'!=typeof _0x1599f9&&(_0x46b2fc=_0x4f9e13,_0x4f9e13=_0x1599f9,_0x1599f9=void 0x0),_0x4f9e13&&!0x1!==_0x1599f9&&this['queue'](_0x1599f9||'fx',[]),this['each'](function(){
var _0x354c43=!0x0,_0x571f1f=null!=_0x1599f9&&_0x1599f9+'queueHooks',_0x16eee7=_0x160565['timers'],_0x2823ac=_0x48fa92['get'](this);
if(_0x571f1f)_0x2823ac[_0x571f1f]&&_0x2823ac[_0x571f1f]['stop']&&_0x34e094(_0x2823ac[_0x571f1f]);
else for(_0x571f1f in _0x2823ac)_0x2823ac[_0x571f1f]&&_0x2823ac[_0x571f1f]['stop']&&_0x4f6929['test'](_0x571f1f)&&_0x34e094(_0x2823ac[_0x571f1f]);
for(_0x571f1f=_0x16eee7['length'];
_0x571f1f--;
)_0x16eee7[_0x571f1f]['elem']!==this||null!=_0x1599f9&&_0x16eee7[_0x571f1f]['queue']!==_0x1599f9||(_0x16eee7[_0x571f1f]['anim']['stop'](_0x46b2fc),_0x354c43=!0x1,_0x16eee7['splice'](_0x571f1f,0x1));
!_0x354c43&&_0x46b2fc||_0x160565['dequeue'](this,_0x1599f9);

});

},'finish':function(_0x231153){
return!0x1!==_0x231153&&(_0x231153=_0x231153||'fx'),this['each'](function(){
var _0x1c8c04,_0x1ff88e=_0x48fa92['get'](this),_0x493594=_0x1ff88e[_0x231153+'queue'];
_0x1c8c04=_0x1ff88e[_0x231153+'queueHooks'];
var _0x153c16=_0x160565['timers'],_0x3c6fbd=_0x493594?_0x493594['length']:0x0;
_0x1ff88e['finish']=!0x0;
_0x160565['queue'](this,_0x231153,[]);
_0x1c8c04&&_0x1c8c04['stop']&&_0x1c8c04['stop']['call'](this,!0x0);
for(_0x1c8c04=_0x153c16['length'];
_0x1c8c04--;
)_0x153c16[_0x1c8c04]['elem']===this&&_0x153c16[_0x1c8c04]['queue']===_0x231153&&(_0x153c16[_0x1c8c04]['anim']['stop'](!0x0),_0x153c16['splice'](_0x1c8c04,0x1));
for(_0x1c8c04=0x0;
_0x1c8c04<_0x3c6fbd;
_0x1c8c04++)_0x493594[_0x1c8c04]&&_0x493594[_0x1c8c04]['finish']&&_0x493594[_0x1c8c04]['finish']['call'](this);
delete _0x1ff88e['finish'];

});

}
});
_0x160565['each'](['toggle','show','hide'],function(_0x54bea8,_0x1f3d94){
var _0x49c56b=_0x160565['fn'][_0x1f3d94];
_0x160565['fn'][_0x1f3d94]=function(_0x5a297d,_0xef3125,_0xa6549c){
return null==_0x5a297d||'boolean'==typeof _0x5a297d?_0x49c56b['apply'](this,arguments):this['animate'](_0x226a8f(_0x1f3d94,!0x0),_0x5a297d,_0xef3125,_0xa6549c);

};

});
_0x160565['each']({
'slideDown':_0x226a8f('show'),'slideUp':_0x226a8f('hide'),'slideToggle':_0x226a8f('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x3805bc,_0x5524f){
_0x160565['fn'][_0x3805bc]=function(_0x1bc2b4,_0x34f63a,_0x5f021a){
return this['animate'](_0x5524f,_0x1bc2b4,_0x34f63a,_0x5f021a);

};

});
_0x160565['timers']=[];
_0x160565['fx']['tick']=function(){
var _0x5632d9,_0xc6e624=0x0,_0xbfbd06=_0x160565['timers'];
for(_0x4fb608=_0x160565['now']();
_0xc6e624<_0xbfbd06['length'];
_0xc6e624++)_0x5632d9=_0xbfbd06[_0xc6e624],_0x5632d9()||_0xbfbd06[_0xc6e624]!==_0x5632d9||_0xbfbd06['splice'](_0xc6e624--,0x1);
_0xbfbd06['length']||_0x160565['fx']['stop']();
_0x4fb608=void 0x0;

};
_0x160565['fx']['timer']=function(_0x227a72){
_0x160565['timers']['push'](_0x227a72);
_0x160565['fx']['start']();

};
_0x160565['fx']['interval']=0xd;
_0x160565['fx']['start']=function(){
_0x1cf16a||(_0x1cf16a=!0x0,_0x37f3ea());

};
_0x160565['fx']['stop']=function(){
_0x1cf16a=null;

};
_0x160565['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x160565['fn']['delay']=function(_0x87d9d2,_0x217347){
return _0x87d9d2=_0x160565['fx']?_0x160565['fx']['speeds'][_0x87d9d2]||_0x87d9d2:_0x87d9d2,_0x217347=_0x217347||'fx',this['queue'](_0x217347,function(_0x6aafc9,_0xc61bde){
var _0xbbdfce=_0x30ceda['setTimeout'](_0x6aafc9,_0x87d9d2);
_0xc61bde['stop']=function(){
_0x30ceda['clearTimeout'](_0xbbdfce);

};

});

};
var _0x34e657=_0x1c1c0b['createElement']('input'),_0x993c8c=_0x1c1c0b['createElement']('select')['appendChild'](_0x1c1c0b['createElement']('option'));
_0x34e657['type']='checkbox';
_0xc72d37['checkOn']=''!==_0x34e657['value'];
_0xc72d37['optSelected']=_0x993c8c['selected'];
_0x34e657=_0x1c1c0b['createElement']('input');
_0x34e657['value']='t';
_0x34e657['type']='radio';
_0xc72d37['radioValue']='t'===_0x34e657['value'];
var _0x5e446e,_0x282646=_0x160565['expr']['attrHandle'];
_0x160565['fn']['extend']({
'attr':function(_0x4c2be1,_0x115dbb){
return _0x2ffb0f(this,_0x160565['attr'],_0x4c2be1,_0x115dbb,0x1<arguments['length']);

},'removeAttr':function(_0x115d63){
return this['each'](function(){
_0x160565['removeAttr'](this,_0x115d63);

});

}
});
_0x160565['extend']({
'attr':function(_0x1dcd30,_0x382b15,_0x1c3813){
var _0x29401e,_0x2d09d4,_0x56104d=_0x1dcd30['nodeType'];
if(0x3!==_0x56104d&&0x8!==_0x56104d&&0x2!==_0x56104d)return'undefined'==typeof _0x1dcd30['getAttribute']?_0x160565['prop'](_0x1dcd30,_0x382b15,_0x1c3813):(0x1===_0x56104d&&_0x160565['isXMLDoc'](_0x1dcd30)||(_0x2d09d4=_0x160565['attrHooks'][_0x382b15['toLowerCase']()]||(_0x160565['expr']['match']['bool']['test'](_0x382b15)?_0x5e446e:void 0x0)),void 0x0!==_0x1c3813?null===_0x1c3813?void _0x160565['removeAttr'](_0x1dcd30,_0x382b15):_0x2d09d4&&'set'in _0x2d09d4&&void 0x0!==(_0x29401e=_0x2d09d4['set'](_0x1dcd30,_0x1c3813,_0x382b15))?_0x29401e:(_0x1dcd30['setAttribute'](_0x382b15,_0x1c3813+''),_0x1c3813):_0x2d09d4&&'get'in _0x2d09d4&&null!==(_0x29401e=_0x2d09d4['get'](_0x1dcd30,_0x382b15))?_0x29401e:(_0x29401e=_0x160565['find']['attr'](_0x1dcd30,_0x382b15),null==_0x29401e?void 0x0:_0x29401e));

},'attrHooks':{
'type':{
'set':function(_0x10259c,_0x404a3c){
if(!_0xc72d37['radioValue']&&'radio'===_0x404a3c&&_0x4b27f2(_0x10259c,'input')){
var _0x1b02b6=_0x10259c['value'];
return _0x10259c['setAttribute']('type',_0x404a3c),_0x1b02b6&&(_0x10259c['value']=_0x1b02b6),_0x404a3c;

}
}
}
},'removeAttr':function(_0x21f43d,_0x406331){
var _0x18e42a,_0x43f095=0x0,_0x871f7a=_0x406331&&_0x406331['match'](_0x25db19);
if(_0x871f7a&&0x1===_0x21f43d['nodeType'])for(;
_0x18e42a=_0x871f7a[_0x43f095++];
)_0x21f43d['removeAttribute'](_0x18e42a);

}
});
_0x5e446e={
'set':function(_0x429af5,_0x3679cd,_0x53b7ca){
return!0x1===_0x3679cd?_0x160565['removeAttr'](_0x429af5,_0x53b7ca):_0x429af5['setAttribute'](_0x53b7ca,_0x53b7ca),_0x53b7ca;

}
};
_0x160565['each'](_0x160565['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x5d1c57,_0x57d403){
var _0x3acf78=_0x282646[_0x57d403]||_0x160565['find']['attr'];
_0x282646[_0x57d403]=function(_0x2d53db,_0x108926,_0x38b150){
var _0x9cef36,_0x57b977,_0x436e86=_0x108926['toLowerCase']();
return _0x38b150||(_0x57b977=_0x282646[_0x436e86],_0x282646[_0x436e86]=_0x9cef36,_0x9cef36=null!=_0x3acf78(_0x2d53db,_0x108926,_0x38b150)?_0x436e86:null,_0x282646[_0x436e86]=_0x57b977),_0x9cef36;

};

});
var _0x5ad484=/^(?:input|select|textarea|button)$/i,_0x3e64f9=/^(?:a|area)$/i;
_0x160565['fn']['extend']({
'prop':function(_0x662054,_0x3efe66){
return _0x2ffb0f(this,_0x160565['prop'],_0x662054,_0x3efe66,0x1<arguments['length']);

},'removeProp':function(_0x3e5bac){
return this['each'](function(){
delete this[_0x160565['propFix'][_0x3e5bac]||_0x3e5bac];

});

}
});
_0x160565['extend']({
'prop':function(_0x5c1510,_0x2ea444,_0x15b7af){
var _0x20c25f,_0x50bcb7,_0x42cfee=_0x5c1510['nodeType'];
if(0x3!==_0x42cfee&&0x8!==_0x42cfee&&0x2!==_0x42cfee)return 0x1===_0x42cfee&&_0x160565['isXMLDoc'](_0x5c1510)||(_0x2ea444=_0x160565['propFix'][_0x2ea444]||_0x2ea444,_0x50bcb7=_0x160565['propHooks'][_0x2ea444]),void 0x0!==_0x15b7af?_0x50bcb7&&'set'in _0x50bcb7&&void 0x0!==(_0x20c25f=_0x50bcb7['set'](_0x5c1510,_0x15b7af,_0x2ea444))?_0x20c25f:_0x5c1510[_0x2ea444]=_0x15b7af:_0x50bcb7&&'get'in _0x50bcb7&&null!==(_0x20c25f=_0x50bcb7['get'](_0x5c1510,_0x2ea444))?_0x20c25f:_0x5c1510[_0x2ea444];

},'propHooks':{
'tabIndex':{
'get':function(_0x33f876){
var _0x489834=_0x160565['find']['attr'](_0x33f876,'tabindex');
return _0x489834?parseInt(_0x489834,0xa):_0x5ad484['test'](_0x33f876['nodeName'])||_0x3e64f9['test'](_0x33f876['nodeName'])&&_0x33f876['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0xc72d37['optSelected']||(_0x160565['propHooks']['selected']={
'get':function(_0x10ead1){
_0x10ead1=_0x10ead1['parentNode'];
return _0x10ead1&&_0x10ead1['parentNode']&&_0x10ead1['parentNode']['selectedIndex'],null;

},'set':function(_0x1286fb){
_0x1286fb=_0x1286fb['parentNode'];
_0x1286fb&&(_0x1286fb['selectedIndex'],_0x1286fb['parentNode']&&_0x1286fb['parentNode']['selectedIndex']);

}
});
_0x160565['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x160565['propFix'][this['toLowerCase']()]=this;

});
_0x160565['fn']['extend']({
'addClass':function(_0x5dbf1e){
var _0x294d62,_0x505fc0,_0x4e5143,_0x15f25b,_0x2735fd,_0x42af9c,_0x4133d6=0x0;
if(_0x160565['isFunction'](_0x5dbf1e))return this['each'](function(_0x2c7935){
_0x160565(this)['addClass'](_0x5dbf1e['call'](this,_0x2c7935,_0x39f765(this)));

});
if('string'==typeof _0x5dbf1e&&_0x5dbf1e)for(_0x294d62=_0x5dbf1e['match'](_0x25db19)||[];
_0x505fc0=this[_0x4133d6++];
)if(_0x15f25b=_0x39f765(_0x505fc0),_0x4e5143=0x1===_0x505fc0['nodeType']&&'\x20'+_0x1bf5c7(_0x15f25b)+'\x20'){
for(_0x42af9c=0x0;
_0x2735fd=_0x294d62[_0x42af9c++];
)0x0>_0x4e5143['indexOf']('\x20'+_0x2735fd+'\x20')&&(_0x4e5143+=_0x2735fd+'\x20');
_0x4e5143=_0x1bf5c7(_0x4e5143);
_0x15f25b!==_0x4e5143&&_0x505fc0['setAttribute']('class',_0x4e5143);

}return this;

},'removeClass':function(_0x46ff86){
var _0x413a23,_0x3ccc42,_0x17725d,_0x5d3ff9,_0x1fefb8,_0x291f19,_0x428d8b=0x0;
if(_0x160565['isFunction'](_0x46ff86))return this['each'](function(_0x1127db){
_0x160565(this)['removeClass'](_0x46ff86['call'](this,_0x1127db,_0x39f765(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x46ff86&&_0x46ff86)for(_0x413a23=_0x46ff86['match'](_0x25db19)||[];
_0x3ccc42=this[_0x428d8b++];
)if(_0x5d3ff9=_0x39f765(_0x3ccc42),_0x17725d=0x1===_0x3ccc42['nodeType']&&'\x20'+_0x1bf5c7(_0x5d3ff9)+'\x20'){
for(_0x291f19=0x0;
_0x1fefb8=_0x413a23[_0x291f19++];
)for(;
-0x1<_0x17725d['indexOf']('\x20'+_0x1fefb8+'\x20');
)_0x17725d=_0x17725d['replace']('\x20'+_0x1fefb8+'\x20','\x20');
_0x17725d=_0x1bf5c7(_0x17725d);
_0x5d3ff9!==_0x17725d&&_0x3ccc42['setAttribute']('class',_0x17725d);

}return this;

},'toggleClass':function(_0x3ddfdc,_0x1d7141){
var _0x392d81=typeof _0x3ddfdc;
return'boolean'==typeof _0x1d7141&&'string'===_0x392d81?_0x1d7141?this['addClass'](_0x3ddfdc):this['removeClass'](_0x3ddfdc):_0x160565['isFunction'](_0x3ddfdc)?this['each'](function(_0xc4ea69){
_0x160565(this)['toggleClass'](_0x3ddfdc['call'](this,_0xc4ea69,_0x39f765(this),_0x1d7141),_0x1d7141);

}):this['each'](function(){
var _0x4a5bb5,_0x307c21,_0x3589f,_0x4941c1;
if('string'===_0x392d81){
_0x307c21=0x0;
_0x3589f=_0x160565(this);
for(_0x4941c1=_0x3ddfdc['match'](_0x25db19)||[];
_0x4a5bb5=_0x4941c1[_0x307c21++];
)_0x3589f['hasClass'](_0x4a5bb5)?_0x3589f['removeClass'](_0x4a5bb5):_0x3589f['addClass'](_0x4a5bb5);

}else void 0x0!==_0x3ddfdc&&'boolean'!==_0x392d81||(_0x4a5bb5=_0x39f765(this),_0x4a5bb5&&_0x48fa92['set'](this,'__className__',_0x4a5bb5),this['setAttribute']&&this['setAttribute']('class',_0x4a5bb5||!0x1===_0x3ddfdc?'':_0x48fa92['get'](this,'__className__')||''));

});

},'hasClass':function(_0x2d91d8){
var _0x681c1c,_0x1f48a8=0x0;
for(_0x2d91d8='\x20'+_0x2d91d8+'\x20';
_0x681c1c=this[_0x1f48a8++];
)if(0x1===_0x681c1c['nodeType']&&-0x1<('\x20'+_0x1bf5c7(_0x39f765(_0x681c1c))+'\x20')['indexOf'](_0x2d91d8))return!0x0;
return!0x1;

}
});
var _0x2ec286=/\r/g;
_0x160565['fn']['extend']({
'val':function(_0x45649c){
var _0x839f87,_0x27a241,_0x59e88d,_0x23fd52=this[0x0];
if(arguments['length'])return _0x59e88d=_0x160565['isFunction'](_0x45649c),this['each'](function(_0x55f222){
var _0xd50136;
0x1===this['nodeType']&&(_0xd50136=_0x59e88d?_0x45649c['call'](this,_0x55f222,_0x160565(this)['val']()):_0x45649c,null==_0xd50136?_0xd50136='':'number'==typeof _0xd50136?_0xd50136+='':Array['isArray'](_0xd50136)&&(_0xd50136=_0x160565['map'](_0xd50136,function(_0x112828){
return null==_0x112828?'':_0x112828+'';

})),_0x839f87=_0x160565['valHooks'][this['type']]||_0x160565['valHooks'][this['nodeName']['toLowerCase']()],_0x839f87&&'set'in _0x839f87&&void 0x0!==_0x839f87['set'](this,_0xd50136,'value')||(this['value']=_0xd50136));

});
if(_0x23fd52)return _0x839f87=_0x160565['valHooks'][_0x23fd52['type']]||_0x160565['valHooks'][_0x23fd52['nodeName']['toLowerCase']()],_0x839f87&&'get'in _0x839f87&&void 0x0!==(_0x27a241=_0x839f87['get'](_0x23fd52,'value'))?_0x27a241:(_0x27a241=_0x23fd52['value'],'string'==typeof _0x27a241?_0x27a241['replace'](_0x2ec286,''):null==_0x27a241?'':_0x27a241);

}
});
_0x160565['extend']({
'valHooks':{
'option':{
'get':function(_0x340461){
var _0x49bf36=_0x160565['find']['attr'](_0x340461,'value');
return null!=_0x49bf36?_0x49bf36:_0x1bf5c7(_0x160565['text'](_0x340461));

}
},'select':{
'get':function(_0x30e00c){
var _0x5e30e3,_0x263c5a,_0x4c9e5b=_0x30e00c['options'],_0x428f23=_0x30e00c['selectedIndex'],_0x451a68='select-one'===_0x30e00c['type'],_0x6323cd=_0x451a68?null:[],_0x4edacb=_0x451a68?_0x428f23+0x1:_0x4c9e5b['length'];
for(_0x263c5a=0x0>_0x428f23?_0x4edacb:_0x451a68?_0x428f23:0x0;
_0x263c5a<_0x4edacb;
_0x263c5a++)if(_0x5e30e3=_0x4c9e5b[_0x263c5a],(_0x5e30e3['selected']||_0x263c5a===_0x428f23)&&!_0x5e30e3['disabled']&&(!_0x5e30e3['parentNode']['disabled']||!_0x4b27f2(_0x5e30e3['parentNode'],'optgroup'))){
if(_0x30e00c=_0x160565(_0x5e30e3)['val'](),_0x451a68)return _0x30e00c;
_0x6323cd['push'](_0x30e00c);

}return _0x6323cd;

},'set':function(_0x3218f8,_0x513c5a){
for(var _0x3daf76,_0x1e04c8,_0x19f7ad=_0x3218f8['options'],_0x1fe473=_0x160565['makeArray'](_0x513c5a),_0x5ca9ad=_0x19f7ad['length'];
_0x5ca9ad--;
)_0x1e04c8=_0x19f7ad[_0x5ca9ad],(_0x1e04c8['selected']=-0x1<_0x160565['inArray'](_0x160565['valHooks']['option']['get'](_0x1e04c8),_0x1fe473))&&(_0x3daf76=!0x0);
return _0x3daf76||(_0x3218f8['selectedIndex']=-0x1),_0x1fe473;

}
}
}
});
_0x160565['each'](['radio','checkbox'],function(){
_0x160565['valHooks'][this]={
'set':function(_0x5ee700,_0x50c90f){
if(Array['isArray'](_0x50c90f))return _0x5ee700['checked']=-0x1<_0x160565['inArray'](_0x160565(_0x5ee700)['val'](),_0x50c90f);

}
};
_0xc72d37['checkOn']||(_0x160565['valHooks'][this]['get']=function(_0x54ef87){
return null===_0x54ef87['getAttribute']('value')?'on':_0x54ef87['value'];

});

});
var _0x4238f4=/^(?:focusinfocus|focusoutblur)$/;
_0x160565['extend'](_0x160565['event'],{
'trigger':function(_0x56cfd2,_0x45e7c6,_0x528563,_0xe92050){
var _0x58c95f,_0x6899b8,_0x42bc29,_0x47f5d0,_0x1a789a,_0x2535be,_0x242a0e,_0x345afe=[_0x528563||_0x1c1c0b],_0x5c2e4f=_0xe53e0f['call'](_0x56cfd2,'type')?_0x56cfd2['type']:_0x56cfd2;
_0x58c95f=_0xe53e0f['call'](_0x56cfd2,'namespace')?_0x56cfd2['namespace']['split']('.'):[];
if(_0x6899b8=_0x42bc29=_0x528563=_0x528563||_0x1c1c0b,0x3!==_0x528563['nodeType']&&0x8!==_0x528563['nodeType']&&!_0x4238f4['test'](_0x5c2e4f+_0x160565['event']['triggered'])&&(-0x1<_0x5c2e4f['indexOf']('.')&&(_0x58c95f=_0x5c2e4f['split']('.'),_0x5c2e4f=_0x58c95f['shift'](),_0x58c95f['sort']()),_0x1a789a=0x0>_0x5c2e4f['indexOf'](':')&&'on'+_0x5c2e4f,_0x56cfd2=_0x56cfd2[_0x160565['expando']]?_0x56cfd2:new _0x160565['Event'](_0x5c2e4f,'object'==typeof _0x56cfd2&&_0x56cfd2),_0x56cfd2['isTrigger']=_0xe92050?0x2:0x3,_0x56cfd2['namespace']=_0x58c95f['join']('.'),_0x56cfd2['rnamespace']=_0x56cfd2['namespace']?RegExp('(^|\x5c.)'+_0x58c95f['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x56cfd2['result']=void 0x0,_0x56cfd2['target']||(_0x56cfd2['target']=_0x528563),_0x45e7c6=null==_0x45e7c6?[_0x56cfd2]:_0x160565['makeArray'](_0x45e7c6,[_0x56cfd2]),_0x242a0e=_0x160565['event']['special'][_0x5c2e4f]||{

},_0xe92050||!_0x242a0e['trigger']||!0x1!==_0x242a0e['trigger']['apply'](_0x528563,_0x45e7c6))){
if(!_0xe92050&&!_0x242a0e['noBubble']&&!_0x160565['isWindow'](_0x528563)){
_0x47f5d0=_0x242a0e['delegateType']||_0x5c2e4f;
for(_0x4238f4['test'](_0x47f5d0+_0x5c2e4f)||(_0x6899b8=_0x6899b8['parentNode']);
_0x6899b8;
_0x6899b8=_0x6899b8['parentNode'])_0x345afe['push'](_0x6899b8),_0x42bc29=_0x6899b8;
_0x42bc29===(_0x528563['ownerDocument']||_0x1c1c0b)&&_0x345afe['push'](_0x42bc29['defaultView']||_0x42bc29['parentWindow']||_0x30ceda);

}for(_0x58c95f=0x0;
(_0x6899b8=_0x345afe[_0x58c95f++])&&!_0x56cfd2['isPropagationStopped']();
)_0x56cfd2['type']=0x1<_0x58c95f?_0x47f5d0:_0x242a0e['bindType']||_0x5c2e4f,(_0x2535be=(_0x48fa92['get'](_0x6899b8,'events')||{

})[_0x56cfd2['type']]&&_0x48fa92['get'](_0x6899b8,'handle'))&&_0x2535be['apply'](_0x6899b8,_0x45e7c6),(_0x2535be=_0x1a789a&&_0x6899b8[_0x1a789a])&&_0x2535be['apply']&&_0x4691bf(_0x6899b8)&&(_0x56cfd2['result']=_0x2535be['apply'](_0x6899b8,_0x45e7c6),!0x1===_0x56cfd2['result']&&_0x56cfd2['preventDefault']());
return _0x56cfd2['type']=_0x5c2e4f,_0xe92050||_0x56cfd2['isDefaultPrevented']()||_0x242a0e['_default']&&!0x1!==_0x242a0e['_default']['apply'](_0x345afe['pop'](),_0x45e7c6)||!_0x4691bf(_0x528563)||_0x1a789a&&_0x160565['isFunction'](_0x528563[_0x5c2e4f])&&!_0x160565['isWindow'](_0x528563)&&(_0x42bc29=_0x528563[_0x1a789a],_0x42bc29&&(_0x528563[_0x1a789a]=null),_0x160565['event']['triggered']=_0x5c2e4f,_0x528563[_0x5c2e4f](),_0x160565['event']['triggered']=void 0x0,_0x42bc29&&(_0x528563[_0x1a789a]=_0x42bc29)),_0x56cfd2['result'];

}
},'simulate':function(_0x5f5249,_0x542d39,_0x47bf73){
_0x5f5249=_0x160565['extend'](new _0x160565['Event'](),_0x47bf73,{
'type':_0x5f5249,'isSimulated':!0x0
});
_0x160565['event']['trigger'](_0x5f5249,null,_0x542d39);

}
});
_0x160565['fn']['extend']({
'trigger':function(_0x3797f3,_0x41c475){
return this['each'](function(){
_0x160565['event']['trigger'](_0x3797f3,_0x41c475,this);

});

},'triggerHandler':function(_0x299e42,_0x2e1fa6){
var _0x5dcf70=this[0x0];
if(_0x5dcf70)return _0x160565['event']['trigger'](_0x299e42,_0x2e1fa6,_0x5dcf70,!0x0);

}
});
_0x160565['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x42618a,_0x8383a7){
_0x160565['fn'][_0x8383a7]=function(_0x156e57,_0x1f5d38){
return 0x0<arguments['length']?this['on'](_0x8383a7,null,_0x156e57,_0x1f5d38):this['trigger'](_0x8383a7);

};

});
_0x160565['fn']['extend']({
'hover':function(_0x5d640b,_0xab26e9){
return this['mouseenter'](_0x5d640b)['mouseleave'](_0xab26e9||_0x5d640b);

}
});
_0xc72d37['focusin']='onfocusin'in _0x30ceda;
_0xc72d37['focusin']||_0x160565['each']({
'focus':'focusin','blur':'focusout'
},function(_0x25b367,_0x1223fc){
var _0x19d164=function(_0x3941dc){
_0x160565['event']['simulate'](_0x1223fc,_0x3941dc['target'],_0x160565['event']['fix'](_0x3941dc));

};
_0x160565['event']['special'][_0x1223fc]={
'setup':function(){
var _0x391e52=this['ownerDocument']||this,_0x349ada=_0x48fa92['access'](_0x391e52,_0x1223fc);
_0x349ada||_0x391e52['addEventListener'](_0x25b367,_0x19d164,!0x0);
_0x48fa92['access'](_0x391e52,_0x1223fc,(_0x349ada||0x0)+0x1);

},'teardown':function(){
var _0x2e3f19=this['ownerDocument']||this,_0x5e8e32=_0x48fa92['access'](_0x2e3f19,_0x1223fc)-0x1;
_0x5e8e32?_0x48fa92['access'](_0x2e3f19,_0x1223fc,_0x5e8e32):(_0x2e3f19['removeEventListener'](_0x25b367,_0x19d164,!0x0),_0x48fa92['remove'](_0x2e3f19,_0x1223fc));

}
};

});
var _0x5431cc=_0x30ceda['location'],_0x7a48e0=_0x160565['now'](),_0xe36934=/\?/;
_0x160565['parseXML']=function(_0x5e84f0){
var _0x51a355;
if(!_0x5e84f0||'string'!=typeof _0x5e84f0)return null;
try{
_0x51a355=new _0x30ceda['DOMParser']()['parseFromString'](_0x5e84f0,'text/xml');

}catch(_0x2b1849){
_0x51a355=void 0x0;

}return _0x51a355&&!_0x51a355['getElementsByTagName']('parsererror')['length']||_0x160565['error']('Invalid\x20XML:\x20'+_0x5e84f0),_0x51a355;

};
var _0x43b8c6=/\[\]$/,_0x1b2e8c=/\r?\n/g,_0x149980=/^(?:submit|button|image|reset|file)$/i,_0x5da556=/^(?:input|select|textarea|keygen)/i;
_0x160565['param']=function(_0x1d5454,_0x17df3f){
var _0x311617,_0x1a8122=[],_0x382eae=function(_0x4a7c1c,_0x55e546){
var _0x320e0f=_0x160565['isFunction'](_0x55e546)?_0x55e546():_0x55e546;
_0x1a8122[_0x1a8122['length']]=encodeURIComponent(_0x4a7c1c)+'='+encodeURIComponent(null==_0x320e0f?'':_0x320e0f);

};
if(Array['isArray'](_0x1d5454)||_0x1d5454['jquery']&&!_0x160565['isPlainObject'](_0x1d5454))_0x160565['each'](_0x1d5454,function(){
_0x382eae(this['name'],this['value']);

});
else for(_0x311617 in _0x1d5454)_0x445ebe(_0x311617,_0x1d5454[_0x311617],_0x17df3f,_0x382eae);
return _0x1a8122['join']('&');

};
_0x160565['fn']['extend']({
'serialize':function(){
return _0x160565['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x2eb99b=_0x160565['prop'](this,'elements');
return _0x2eb99b?_0x160565['makeArray'](_0x2eb99b):this;

})['filter'](function(){
var _0x1f8256=this['type'];
return this['name']&&!_0x160565(this)['is'](':disabled')&&_0x5da556['test'](this['nodeName'])&&!_0x149980['test'](_0x1f8256)&&(this['checked']||!_0x26030b['test'](_0x1f8256));

})['map'](function(_0x119c0a,_0x266ec7){
var _0x4b07e5=_0x160565(this)['val']();
return null==_0x4b07e5?null:Array['isArray'](_0x4b07e5)?_0x160565['map'](_0x4b07e5,function(_0x2d120d){
return{
'name':_0x266ec7['name'],'value':_0x2d120d['replace'](_0x1b2e8c,'\x0d\x0a')
};

}):{
'name':_0x266ec7['name'],'value':_0x4b07e5['replace'](_0x1b2e8c,'\x0d\x0a')
};

})['get']();

}
});
var _0x1ff788=/%20/g,_0x5a5b05=/#.*$/,_0x116875=/([?&])_=[^&]*/,_0xd72ce6=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x2a9940=/^(?:GET|HEAD)$/,_0x4d52c7=/^\/\//,_0x2df7c2={

},_0x2d3218={

},_0x4d4035='*/'['concat']('*'),_0x11ad4e=_0x1c1c0b['createElement']('a');
_0x11ad4e['href']=_0x5431cc['href'];
_0x160565['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x5431cc['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x5431cc['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x4d4035,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x160565['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x300445,_0x11e2b4){
return _0x11e2b4?_0x254b8a(_0x254b8a(_0x300445,_0x160565['ajaxSettings']),_0x11e2b4):_0x254b8a(_0x160565['ajaxSettings'],_0x300445);

},'ajaxPrefilter':_0x43a42e(_0x2df7c2),'ajaxTransport':_0x43a42e(_0x2d3218),'ajax':function(_0x547284,_0x401600){
function _0x11ec44(_0x52920c,_0x8f8a7e,_0x1cdcde,_0x44c839){
var _0x120e87,_0x3765cf,_0x371c0d,_0x57858f,_0x1ecd94=_0x8f8a7e;
if(!_0x53d5fa){
_0x53d5fa=!0x0;
_0x111a84&&_0x30ceda['clearTimeout'](_0x111a84);
_0x2c2b1a=void 0x0;
_0x5534bf=_0x44c839||'';
_0x42f04f['readyState']=0x0<_0x52920c?0x4:0x0;
_0x44c839=0xc8<=_0x52920c&&0x12c>_0x52920c||0x130===_0x52920c;
if(_0x1cdcde){
_0x371c0d=_0x4a3217;
for(var _0xf1bf33=_0x42f04f,_0x3ef6b6,_0x1a2d20,_0x5a3ac4,_0x1ff867,_0x918985=_0x371c0d['contents'],_0x390ba9=_0x371c0d['dataTypes'];
'*'===_0x390ba9[0x0];
)_0x390ba9['shift'](),void 0x0===_0x3ef6b6&&(_0x3ef6b6=_0x371c0d['mimeType']||_0xf1bf33['getResponseHeader']('Content-Type'));
if(_0x3ef6b6)for(_0x1a2d20 in _0x918985)if(_0x918985[_0x1a2d20]&&_0x918985[_0x1a2d20]['test'](_0x3ef6b6)){
_0x390ba9['unshift'](_0x1a2d20);
break;

}if(_0x390ba9[0x0]in _0x1cdcde)_0x5a3ac4=_0x390ba9[0x0];
else{
for(_0x1a2d20 in _0x1cdcde){
if(!_0x390ba9[0x0]||_0x371c0d['converters'][_0x1a2d20+'\x20'+_0x390ba9[0x0]]){
_0x5a3ac4=_0x1a2d20;
break;

}_0x1ff867||(_0x1ff867=_0x1a2d20);

}_0x5a3ac4=_0x5a3ac4||_0x1ff867;

}_0x371c0d=_0x1cdcde=_0x5a3ac4?(_0x5a3ac4!==_0x390ba9[0x0]&&_0x390ba9['unshift'](_0x5a3ac4),_0x1cdcde[_0x5a3ac4]):void 0x0;

}var _0x5a3687;
_0x325807:{
_0x1cdcde=_0x4a3217;
_0x3ef6b6=_0x371c0d;
_0x1a2d20=_0x42f04f;
_0x5a3ac4=_0x44c839;
var _0x238f09,_0x3e34d9,_0xcfe676;
_0x371c0d={

};
_0xf1bf33=_0x1cdcde['dataTypes']['slice']();
if(_0xf1bf33[0x1])for(_0x238f09 in _0x1cdcde['converters'])_0x371c0d[_0x238f09['toLowerCase']()]=_0x1cdcde['converters'][_0x238f09];
for(_0x1ff867=_0xf1bf33['shift']();
_0x1ff867;
)if(_0x1cdcde['responseFields'][_0x1ff867]&&(_0x1a2d20[_0x1cdcde['responseFields'][_0x1ff867]]=_0x3ef6b6),!_0xcfe676&&_0x5a3ac4&&_0x1cdcde['dataFilter']&&(_0x3ef6b6=_0x1cdcde['dataFilter'](_0x3ef6b6,_0x1cdcde['dataType'])),_0xcfe676=_0x1ff867,_0x1ff867=_0xf1bf33['shift']())if('*'===_0x1ff867)_0x1ff867=_0xcfe676;
else if('*'!==_0xcfe676&&_0xcfe676!==_0x1ff867){
if(_0x238f09=_0x371c0d[_0xcfe676+'\x20'+_0x1ff867]||_0x371c0d['*\x20'+_0x1ff867],!_0x238f09)for(_0x5a3687 in _0x371c0d)if(_0x3e34d9=_0x5a3687['split']('\x20'),_0x3e34d9[0x1]===_0x1ff867&&(_0x238f09=_0x371c0d[_0xcfe676+'\x20'+_0x3e34d9[0x0]]||_0x371c0d['*\x20'+_0x3e34d9[0x0]])){
!0x0===_0x238f09?_0x238f09=_0x371c0d[_0x5a3687]:!0x0!==_0x371c0d[_0x5a3687]&&(_0x1ff867=_0x3e34d9[0x0],_0xf1bf33['unshift'](_0x3e34d9[0x1]));
break;

}if(!0x0!==_0x238f09)if(_0x238f09&&_0x1cdcde['throws'])_0x3ef6b6=_0x238f09(_0x3ef6b6);
else try{
_0x3ef6b6=_0x238f09(_0x3ef6b6);

}catch(_0x36f344){
_0x5a3687={
'state':'parsererror','error':_0x238f09?_0x36f344:'No\x20conversion\x20from\x20'+_0xcfe676+'\x20to\x20'+_0x1ff867
};
break _0x325807;

}
}_0x5a3687={
'state':'success','data':_0x3ef6b6
};

}_0x371c0d=_0x5a3687;
_0x44c839?(_0x4a3217['ifModified']&&(_0x57858f=_0x42f04f['getResponseHeader']('Last-Modified'),_0x57858f&&(_0x160565['lastModified'][_0x3e0530]=_0x57858f),_0x57858f=_0x42f04f['getResponseHeader']('etag'),_0x57858f&&(_0x160565['etag'][_0x3e0530]=_0x57858f)),0xcc===_0x52920c||'HEAD'===_0x4a3217['type']?_0x1ecd94='nocontent':0x130===_0x52920c?_0x1ecd94='notmodified':(_0x1ecd94=_0x371c0d['state'],_0x120e87=_0x371c0d['data'],_0x3765cf=_0x371c0d['error'],_0x44c839=!_0x3765cf)):(_0x3765cf=_0x1ecd94,!_0x52920c&&_0x1ecd94||(_0x1ecd94='error',0x0>_0x52920c&&(_0x52920c=0x0)));
_0x42f04f['status']=_0x52920c;
_0x42f04f['statusText']=(_0x8f8a7e||_0x1ecd94)+'';
_0x44c839?_0x105933['resolveWith'](_0x55ced0,[_0x120e87,_0x1ecd94,_0x42f04f]):_0x105933['rejectWith'](_0x55ced0,[_0x42f04f,_0x1ecd94,_0x3765cf]);
_0x42f04f['statusCode'](_0x3a1df9);
_0x3a1df9=void 0x0;
_0x32de5c&&_0x5c5590['trigger'](_0x44c839?'ajaxSuccess':'ajaxError',[_0x42f04f,_0x4a3217,_0x44c839?_0x120e87:_0x3765cf]);
_0x3f28bd['fireWith'](_0x55ced0,[_0x42f04f,_0x1ecd94]);
_0x32de5c&&(_0x5c5590['trigger']('ajaxComplete',[_0x42f04f,_0x4a3217]),--_0x160565['active']||_0x160565['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x547284&&(_0x401600=_0x547284,_0x547284=void 0x0);
_0x401600=_0x401600||{

};
var _0x2c2b1a,_0x3e0530,_0x5534bf,_0x517fa4,_0x111a84,_0x2a07ee,_0x53d5fa,_0x32de5c,_0x1a28e8,_0x443102,_0x4a3217=_0x160565['ajaxSetup']({

},_0x401600),_0x55ced0=_0x4a3217['context']||_0x4a3217,_0x5c5590=_0x4a3217['context']&&(_0x55ced0['nodeType']||_0x55ced0['jquery'])?_0x160565(_0x55ced0):_0x160565['event'],_0x105933=_0x160565['Deferred'](),_0x3f28bd=_0x160565['Callbacks']('once\x20memory'),_0x3a1df9=_0x4a3217['statusCode']||{

},_0x3e4080={

},_0x25ff24={

},_0x1d3b7f='canceled',_0x42f04f={
'readyState':0x0,'getResponseHeader':function(_0x4552fc){
var _0xf28ac8;
if(_0x53d5fa){
if(!_0x517fa4)for(_0x517fa4={

};
_0xf28ac8=_0xd72ce6['exec'](_0x5534bf);
)_0x517fa4[_0xf28ac8[0x1]['toLowerCase']()]=_0xf28ac8[0x2];
_0xf28ac8=_0x517fa4[_0x4552fc['toLowerCase']()];

}return null==_0xf28ac8?null:_0xf28ac8;

},'getAllResponseHeaders':function(){
return _0x53d5fa?_0x5534bf:null;

},'setRequestHeader':function(_0x188c3f,_0x53544a){
return null==_0x53d5fa&&(_0x188c3f=_0x25ff24[_0x188c3f['toLowerCase']()]=_0x25ff24[_0x188c3f['toLowerCase']()]||_0x188c3f,_0x3e4080[_0x188c3f]=_0x53544a),this;

},'overrideMimeType':function(_0x2e2fd8){
return null==_0x53d5fa&&(_0x4a3217['mimeType']=_0x2e2fd8),this;

},'statusCode':function(_0x4845f7){
var _0x15dc16;
if(_0x4845f7)if(_0x53d5fa)_0x42f04f['always'](_0x4845f7[_0x42f04f['status']]);
else for(_0x15dc16 in _0x4845f7)_0x3a1df9[_0x15dc16]=[_0x3a1df9[_0x15dc16],_0x4845f7[_0x15dc16]];
return this;

},'abort':function(_0x106f99){
_0x106f99=_0x106f99||_0x1d3b7f;
return _0x2c2b1a&&_0x2c2b1a['abort'](_0x106f99),_0x11ec44(0x0,_0x106f99),this;

}
};
if(_0x105933['promise'](_0x42f04f),_0x4a3217['url']=((_0x547284||_0x4a3217['url']||_0x5431cc['href'])+'')['replace'](_0x4d52c7,_0x5431cc['protocol']+'//'),_0x4a3217['type']=_0x401600['method']||_0x401600['type']||_0x4a3217['method']||_0x4a3217['type'],_0x4a3217['dataTypes']=(_0x4a3217['dataType']||'*')['toLowerCase']()['match'](_0x25db19)||[''],null==_0x4a3217['crossDomain']){
_0x2a07ee=_0x1c1c0b['createElement']('a');
try{
_0x2a07ee['href']=_0x4a3217['url'],_0x2a07ee['href']=_0x2a07ee['href'],_0x4a3217['crossDomain']=_0x11ad4e['protocol']+'//'+_0x11ad4e['host']!=_0x2a07ee['protocol']+'//'+_0x2a07ee['host'];

}catch(_0x4491c0){
_0x4a3217['crossDomain']=!0x0;

}
}if(_0x4a3217['data']&&_0x4a3217['processData']&&'string'!=typeof _0x4a3217['data']&&(_0x4a3217['data']=_0x160565['param'](_0x4a3217['data'],_0x4a3217['traditional'])),_0x377249(_0x2df7c2,_0x4a3217,_0x401600,_0x42f04f),_0x53d5fa)return _0x42f04f;
(_0x32de5c=_0x160565['event']&&_0x4a3217['global'])&&0x0===_0x160565['active']++&&_0x160565['event']['trigger']('ajaxStart');
_0x4a3217['type']=_0x4a3217['type']['toUpperCase']();
_0x4a3217['hasContent']=!_0x2a9940['test'](_0x4a3217['type']);
_0x3e0530=_0x4a3217['url']['replace'](_0x5a5b05,'');
_0x4a3217['hasContent']?_0x4a3217['data']&&_0x4a3217['processData']&&0x0===(_0x4a3217['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x4a3217['data']=_0x4a3217['data']['replace'](_0x1ff788,'+')):(_0x443102=_0x4a3217['url']['slice'](_0x3e0530['length']),_0x4a3217['data']&&(_0x3e0530+=(_0xe36934['test'](_0x3e0530)?'&':'?')+_0x4a3217['data'],delete _0x4a3217['data']),!0x1===_0x4a3217['cache']&&(_0x3e0530=_0x3e0530['replace'](_0x116875,'$1'),_0x443102=(_0xe36934['test'](_0x3e0530)?'&':'?')+'_='+_0x7a48e0++ +_0x443102),_0x4a3217['url']=_0x3e0530+_0x443102);
_0x4a3217['ifModified']&&(_0x160565['lastModified'][_0x3e0530]&&_0x42f04f['setRequestHeader']('If-Modified-Since',_0x160565['lastModified'][_0x3e0530]),_0x160565['etag'][_0x3e0530]&&_0x42f04f['setRequestHeader']('If-None-Match',_0x160565['etag'][_0x3e0530]));
(_0x4a3217['data']&&_0x4a3217['hasContent']&&!0x1!==_0x4a3217['contentType']||_0x401600['contentType'])&&_0x42f04f['setRequestHeader']('Content-Type',_0x4a3217['contentType']);
_0x42f04f['setRequestHeader']('Accept',_0x4a3217['dataTypes'][0x0]&&_0x4a3217['accepts'][_0x4a3217['dataTypes'][0x0]]?_0x4a3217['accepts'][_0x4a3217['dataTypes'][0x0]]+('*'!==_0x4a3217['dataTypes'][0x0]?',\x20'+_0x4d4035+';
\x20q=0.01':''):_0x4a3217['accepts']['*']);
for(_0x1a28e8 in _0x4a3217['headers'])_0x42f04f['setRequestHeader'](_0x1a28e8,_0x4a3217['headers'][_0x1a28e8]);
if(_0x4a3217['beforeSend']&&(!0x1===_0x4a3217['beforeSend']['call'](_0x55ced0,_0x42f04f,_0x4a3217)||_0x53d5fa))return _0x42f04f['abort']();
if(_0x1d3b7f='abort',_0x3f28bd['add'](_0x4a3217['complete']),_0x42f04f['done'](_0x4a3217['success']),_0x42f04f['fail'](_0x4a3217['error']),_0x2c2b1a=_0x377249(_0x2d3218,_0x4a3217,_0x401600,_0x42f04f)){
if(_0x42f04f['readyState']=0x1,_0x32de5c&&_0x5c5590['trigger']('ajaxSend',[_0x42f04f,_0x4a3217]),_0x53d5fa)return _0x42f04f;
_0x4a3217['async']&&0x0<_0x4a3217['timeout']&&(_0x111a84=_0x30ceda['setTimeout'](function(){
_0x42f04f['abort']('timeout');

},_0x4a3217['timeout']));
try{
_0x53d5fa=!0x1,_0x2c2b1a['send'](_0x3e4080,_0x11ec44);

}catch(_0x563eb3){
if(_0x53d5fa)throw _0x563eb3;
_0x11ec44(-0x1,_0x563eb3);

}
}else _0x11ec44(-0x1,'No\x20Transport');
return _0x42f04f;

},'getJSON':function(_0x60b576,_0x57c509,_0x31492c){
return _0x160565['get'](_0x60b576,_0x57c509,_0x31492c,'json');

},'getScript':function(_0x25c548,_0x3343b7){
return _0x160565['get'](_0x25c548,void 0x0,_0x3343b7,'script');

}
});
_0x160565['each'](['get','post'],function(_0x1d2835,_0x4d85c6){
_0x160565[_0x4d85c6]=function(_0x2a3b99,_0x205148,_0x3f700a,_0x38555b){
return _0x160565['isFunction'](_0x205148)&&(_0x38555b=_0x38555b||_0x3f700a,_0x3f700a=_0x205148,_0x205148=void 0x0),_0x160565['ajax'](_0x160565['extend']({
'url':_0x2a3b99,'type':_0x4d85c6,'dataType':_0x38555b,'data':_0x205148,'success':_0x3f700a
},_0x160565['isPlainObject'](_0x2a3b99)&&_0x2a3b99));

};

});
_0x160565['_evalUrl']=function(_0x16f638){
return _0x160565['ajax']({
'url':_0x16f638,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x160565['fn']['extend']({
'wrapAll':function(_0x7c0f73){
var _0x58cf57;
return this[0x0]&&(_0x160565['isFunction'](_0x7c0f73)&&(_0x7c0f73=_0x7c0f73['call'](this[0x0])),_0x58cf57=_0x160565(_0x7c0f73,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x58cf57['insertBefore'](this[0x0]),_0x58cf57['map'](function(){
for(var _0x53430e=this;
_0x53430e['firstElementChild'];
)_0x53430e=_0x53430e['firstElementChild'];
return _0x53430e;

})['append'](this)),this;

},'wrapInner':function(_0x497bc6){
return _0x160565['isFunction'](_0x497bc6)?this['each'](function(_0x3824b4){
_0x160565(this)['wrapInner'](_0x497bc6['call'](this,_0x3824b4));

}):this['each'](function(){
var _0x5af0a5=_0x160565(this),_0x4c15fa=_0x5af0a5['contents']();
_0x4c15fa['length']?_0x4c15fa['wrapAll'](_0x497bc6):_0x5af0a5['append'](_0x497bc6);

});

},'wrap':function(_0x2360cf){
var _0x4e7de3=_0x160565['isFunction'](_0x2360cf);
return this['each'](function(_0x54f384){
_0x160565(this)['wrapAll'](_0x4e7de3?_0x2360cf['call'](this,_0x54f384):_0x2360cf);

});

},'unwrap':function(_0x34063d){
return this['parent'](_0x34063d)['not']('body')['each'](function(){
_0x160565(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x160565['expr']['pseudos']['hidden']=function(_0x4473b4){
return!_0x160565['expr']['pseudos']['visible'](_0x4473b4);

};
_0x160565['expr']['pseudos']['visible']=function(_0x2ea1ef){
return!(!_0x2ea1ef['offsetWidth']&&!_0x2ea1ef['offsetHeight']&&!_0x2ea1ef['getClientRects']()['length']);

};
_0x160565['ajaxSettings']['xhr']=function(){
try{
return new _0x30ceda['XMLHttpRequest']();

}catch(_0x37a44d){

}
};
var _0x445b75={
'0':0xc8,1223:0xcc
},_0x48f395=_0x160565['ajaxSettings']['xhr']();
_0xc72d37['cors']=!!_0x48f395&&'withCredentials'in _0x48f395;
_0xc72d37['ajax']=_0x48f395=!!_0x48f395;
_0x160565['ajaxTransport'](function(_0x4efa72){
var _0x702048,_0x3a625c;
if(_0xc72d37['cors']||_0x48f395&&!_0x4efa72['crossDomain'])return{
'send':function(_0x38ea87,_0x3fc66a){
var _0x3bc1fa,_0x5d5ad7=_0x4efa72['xhr']();
if(_0x5d5ad7['open'](_0x4efa72['type'],_0x4efa72['url'],_0x4efa72['async'],_0x4efa72['username'],_0x4efa72['password']),_0x4efa72['xhrFields'])for(_0x3bc1fa in _0x4efa72['xhrFields'])_0x5d5ad7[_0x3bc1fa]=_0x4efa72['xhrFields'][_0x3bc1fa];
_0x4efa72['mimeType']&&_0x5d5ad7['overrideMimeType']&&_0x5d5ad7['overrideMimeType'](_0x4efa72['mimeType']);
_0x4efa72['crossDomain']||_0x38ea87['X-Requested-With']||(_0x38ea87['X-Requested-With']='XMLHttpRequest');
for(_0x3bc1fa in _0x38ea87)_0x5d5ad7['setRequestHeader'](_0x3bc1fa,_0x38ea87[_0x3bc1fa]);
_0x702048=function(_0x4ddf47){
return function(){
_0x702048&&(_0x702048=_0x3a625c=_0x5d5ad7['onload']=_0x5d5ad7['onerror']=_0x5d5ad7['onabort']=_0x5d5ad7['onreadystatechange']=null,'abort'===_0x4ddf47?_0x5d5ad7['abort']():'error'===_0x4ddf47?'number'!=typeof _0x5d5ad7['status']?_0x3fc66a(0x0,'error'):_0x3fc66a(_0x5d5ad7['status'],_0x5d5ad7['statusText']):_0x3fc66a(_0x445b75[_0x5d5ad7['status']]||_0x5d5ad7['status'],_0x5d5ad7['statusText'],'text'!==(_0x5d5ad7['responseType']||'text')||'string'!=typeof _0x5d5ad7['responseText']?{
'binary':_0x5d5ad7['response']
}:{
'text':_0x5d5ad7['responseText']
},_0x5d5ad7['getAllResponseHeaders']()));

};

};
_0x5d5ad7['onload']=_0x702048();
_0x3a625c=_0x5d5ad7['onerror']=_0x702048('error');
void 0x0!==_0x5d5ad7['onabort']?_0x5d5ad7['onabort']=_0x3a625c:_0x5d5ad7['onreadystatechange']=function(){
0x4===_0x5d5ad7['readyState']&&_0x30ceda['setTimeout'](function(){
_0x702048&&_0x3a625c();

});

};
_0x702048=_0x702048('abort');
try{
_0x5d5ad7['send'](_0x4efa72['hasContent']&&_0x4efa72['data']||null);

}catch(_0x18df8f){
if(_0x702048)throw _0x18df8f;

}
},'abort':function(){
_0x702048&&_0x702048();

}
};

});
_0x160565['ajaxPrefilter'](function(_0x10b62b){
_0x10b62b['crossDomain']&&(_0x10b62b['contents']['script']=!0x1);

});
_0x160565['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x4d0264){
return _0x160565['globalEval'](_0x4d0264),_0x4d0264;

}
}
});
_0x160565['ajaxPrefilter']('script',function(_0x4ac6fc){
void 0x0===_0x4ac6fc['cache']&&(_0x4ac6fc['cache']=!0x1);
_0x4ac6fc['crossDomain']&&(_0x4ac6fc['type']='GET');

});
_0x160565['ajaxTransport']('script',function(_0x4cc29c){
if(_0x4cc29c['crossDomain']){
var _0x4ef7a5,_0x3003aa;
return{
'send':function(_0xba5a1b,_0x21aaef){
_0x4ef7a5=_0x160565('<script>')['prop']({
'charset':_0x4cc29c['scriptCharset'],'src':_0x4cc29c['url']
})['on']('load\x20error',_0x3003aa=function(_0x9024dd){
_0x4ef7a5['remove']();
_0x3003aa=null;
_0x9024dd&&_0x21aaef('error'===_0x9024dd['type']?0x194:0xc8,_0x9024dd['type']);

});
_0x1c1c0b['head']['appendChild'](_0x4ef7a5[0x0]);

},'abort':function(){
_0x3003aa&&_0x3003aa();

}
};

}
});
var _0x3daac0=[],_0x324931=/(=)\?(?=&|$)|\?\?/;
_0x160565['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0xa2065f=_0x3daac0['pop']()||_0x160565['expando']+'_'+_0x7a48e0++;
return this[_0xa2065f]=!0x0,_0xa2065f;

}
});
_0x160565['ajaxPrefilter']('json\x20jsonp',function(_0x2f4594,_0x5d038c,_0x23c2eb){
var _0x31992b,_0x4bc5d0,_0xd3729b,_0x54e897=!0x1!==_0x2f4594['jsonp']&&(_0x324931['test'](_0x2f4594['url'])?'url':'string'==typeof _0x2f4594['data']&&0x0===(_0x2f4594['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x324931['test'](_0x2f4594['data'])&&'data');
if(_0x54e897||'jsonp'===_0x2f4594['dataTypes'][0x0])return _0x31992b=_0x2f4594['jsonpCallback']=_0x160565['isFunction'](_0x2f4594['jsonpCallback'])?_0x2f4594['jsonpCallback']():_0x2f4594['jsonpCallback'],_0x54e897?_0x2f4594[_0x54e897]=_0x2f4594[_0x54e897]['replace'](_0x324931,'$1'+_0x31992b):!0x1!==_0x2f4594['jsonp']&&(_0x2f4594['url']+=(_0xe36934['test'](_0x2f4594['url'])?'&':'?')+_0x2f4594['jsonp']+'='+_0x31992b),_0x2f4594['converters']['script\x20json']=function(){
return _0xd3729b||_0x160565['error'](_0x31992b+'\x20was\x20not\x20called'),_0xd3729b[0x0];

},_0x2f4594['dataTypes'][0x0]='json',_0x4bc5d0=_0x30ceda[_0x31992b],_0x30ceda[_0x31992b]=function(){
_0xd3729b=arguments;

},_0x23c2eb['always'](function(){
void 0x0===_0x4bc5d0?_0x160565(_0x30ceda)['removeProp'](_0x31992b):_0x30ceda[_0x31992b]=_0x4bc5d0;
_0x2f4594[_0x31992b]&&(_0x2f4594['jsonpCallback']=_0x5d038c['jsonpCallback'],_0x3daac0['push'](_0x31992b));
_0xd3729b&&_0x160565['isFunction'](_0x4bc5d0)&&_0x4bc5d0(_0xd3729b[0x0]);
_0xd3729b=_0x4bc5d0=void 0x0;

}),'script';

});
var _0x3391c5=_0xc72d37,_0xb66055,_0x3d672d=_0x1c1c0b['implementation']['createHTMLDocument']('')['body'];
_0xb66055=(_0x3d672d['innerHTML']='<form></form><form></form>',0x2===_0x3d672d['childNodes']['length']);
_0x3391c5['createHTMLDocument']=_0xb66055;
_0x160565['parseHTML']=function(_0x1185a7,_0x132850,_0x138d04){
if('string'!=typeof _0x1185a7)return[];
'boolean'==typeof _0x132850&&(_0x138d04=_0x132850,_0x132850=!0x1);
var _0x2ddb70,_0x535cfa,_0x179057;
return _0x132850||(_0xc72d37['createHTMLDocument']?(_0x132850=_0x1c1c0b['implementation']['createHTMLDocument'](''),_0x2ddb70=_0x132850['createElement']('base'),_0x2ddb70['href']=_0x1c1c0b['location']['href'],_0x132850['head']['appendChild'](_0x2ddb70)):_0x132850=_0x1c1c0b),_0x535cfa=_0x43c85a['exec'](_0x1185a7),_0x179057=!_0x138d04&&[],_0x535cfa?[_0x132850['createElement'](_0x535cfa[0x1])]:(_0x535cfa=_0x4bd78c([_0x1185a7],_0x132850,_0x179057),_0x179057&&_0x179057['length']&&_0x160565(_0x179057)['remove'](),_0x160565['merge']([],_0x535cfa['childNodes']));

};
_0x160565['fn']['load']=function(_0x56ad27,_0x38ad90,_0x315ff7){
var _0x30f1b7,_0x1d2447,_0xb3b256,_0x527baa=this,_0x3042a5=_0x56ad27['indexOf']('\x20');
return-0x1<_0x3042a5&&(_0x30f1b7=_0x1bf5c7(_0x56ad27['slice'](_0x3042a5)),_0x56ad27=_0x56ad27['slice'](0x0,_0x3042a5)),_0x160565['isFunction'](_0x38ad90)?(_0x315ff7=_0x38ad90,_0x38ad90=void 0x0):_0x38ad90&&'object'==typeof _0x38ad90&&(_0x1d2447='POST'),0x0<_0x527baa['length']&&_0x160565['ajax']({
'url':_0x56ad27,'type':_0x1d2447||'GET','dataType':'html','data':_0x38ad90
})['done'](function(_0x14c6c8){
_0xb3b256=arguments;
_0x527baa['html'](_0x30f1b7?_0x160565('<div>')['append'](_0x160565['parseHTML'](_0x14c6c8))['find'](_0x30f1b7):_0x14c6c8);

})['always'](_0x315ff7&&function(_0x38270a,_0x529389){
_0x527baa['each'](function(){
_0x315ff7['apply'](this,_0xb3b256||[_0x38270a['responseText'],_0x529389,_0x38270a]);

});

}),this;

};
_0x160565['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x34056c,_0x6524d5){
_0x160565['fn'][_0x6524d5]=function(_0x447681){
return this['on'](_0x6524d5,_0x447681);

};

});
_0x160565['expr']['pseudos']['animated']=function(_0x5523ce){
return _0x160565['grep'](_0x160565['timers'],function(_0x4e6777){
return _0x5523ce===_0x4e6777['elem'];

})['length'];

};
_0x160565['offset']={
'setOffset':function(_0x6ca9d6,_0x7ee1b2,_0x3b7aad){
var _0x31d797,_0x430574,_0x5bfc68,_0x1b857d,_0x3b0aed,_0x3a74bb,_0x497315=_0x160565['css'](_0x6ca9d6,'position'),_0x131838=_0x160565(_0x6ca9d6),_0x29176a={

};
'static'===_0x497315&&(_0x6ca9d6['style']['position']='relative');
_0x3b0aed=_0x131838['offset']();
_0x5bfc68=_0x160565['css'](_0x6ca9d6,'top');
_0x3a74bb=_0x160565['css'](_0x6ca9d6,'left');
('absolute'===_0x497315||'fixed'===_0x497315)&&-0x1<(_0x5bfc68+_0x3a74bb)['indexOf']('auto')?(_0x31d797=_0x131838['position'](),_0x1b857d=_0x31d797['top'],_0x430574=_0x31d797['left']):(_0x1b857d=parseFloat(_0x5bfc68)||0x0,_0x430574=parseFloat(_0x3a74bb)||0x0);
_0x160565['isFunction'](_0x7ee1b2)&&(_0x7ee1b2=_0x7ee1b2['call'](_0x6ca9d6,_0x3b7aad,_0x160565['extend']({

},_0x3b0aed)));
null!=_0x7ee1b2['top']&&(_0x29176a['top']=_0x7ee1b2['top']-_0x3b0aed['top']+_0x1b857d);
null!=_0x7ee1b2['left']&&(_0x29176a['left']=_0x7ee1b2['left']-_0x3b0aed['left']+_0x430574);
'using'in _0x7ee1b2?_0x7ee1b2['using']['call'](_0x6ca9d6,_0x29176a):_0x131838['css'](_0x29176a);

}
};
_0x160565['fn']['extend']({
'offset':function(_0x5ecfb0){
if(arguments['length'])return void 0x0===_0x5ecfb0?this:this['each'](function(_0x4e2fed){
_0x160565['offset']['setOffset'](this,_0x5ecfb0,_0x4e2fed);

});
var _0x3554c9,_0x345d0e,_0xc637ae,_0x3e3fab,_0x2a7700=this[0x0];
if(_0x2a7700)return _0x2a7700['getClientRects']()['length']?(_0xc637ae=_0x2a7700['getBoundingClientRect'](),_0x3554c9=_0x2a7700['ownerDocument'],_0x345d0e=_0x3554c9['documentElement'],_0x3e3fab=_0x3554c9['defaultView'],{
'top':_0xc637ae['top']+_0x3e3fab['pageYOffset']-_0x345d0e['clientTop'],'left':_0xc637ae['left']+_0x3e3fab['pageXOffset']-_0x345d0e['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x5f0f49,_0x2b0517,_0xccfe63=this[0x0],_0x424f0d={
'top':0x0,'left':0x0
};
return'fixed'===_0x160565['css'](_0xccfe63,'position')?_0x2b0517=_0xccfe63['getBoundingClientRect']():(_0x5f0f49=this['offsetParent'](),_0x2b0517=this['offset'](),_0x4b27f2(_0x5f0f49[0x0],'html')||(_0x424f0d=_0x5f0f49['offset']()),_0x424f0d={
'top':_0x424f0d['top']+_0x160565['css'](_0x5f0f49[0x0],'borderTopWidth',!0x0),'left':_0x424f0d['left']+_0x160565['css'](_0x5f0f49[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x2b0517['top']-_0x424f0d['top']-_0x160565['css'](_0xccfe63,'marginTop',!0x0),'left':_0x2b0517['left']-_0x424f0d['left']-_0x160565['css'](_0xccfe63,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0xbe6654=this['offsetParent'];
_0xbe6654&&'static'===_0x160565['css'](_0xbe6654,'position');
)_0xbe6654=_0xbe6654['offsetParent'];
return _0xbe6654||_0x15c6c2;

});

}
});
_0x160565['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x2531ea,_0x458c14){
var _0x1ac37d='pageYOffset'===_0x458c14;
_0x160565['fn'][_0x2531ea]=function(_0x26d263){
return _0x2ffb0f(this,function(_0x4ef917,_0xa694bd,_0x2c0b9b){
var _0x22e696;
return _0x160565['isWindow'](_0x4ef917)?_0x22e696=_0x4ef917:0x9===_0x4ef917['nodeType']&&(_0x22e696=_0x4ef917['defaultView']),void 0x0===_0x2c0b9b?_0x22e696?_0x22e696[_0x458c14]:_0x4ef917[_0xa694bd]:void(_0x22e696?_0x22e696['scrollTo'](_0x1ac37d?_0x22e696['pageXOffset']:_0x2c0b9b,_0x1ac37d?_0x2c0b9b:_0x22e696['pageYOffset']):_0x4ef917[_0xa694bd]=_0x2c0b9b);

},_0x2531ea,_0x26d263,arguments['length']);

};

});
_0x160565['each'](['top','left'],function(_0x3535ff,_0x27c2d4){
_0x160565['cssHooks'][_0x27c2d4]=_0x22c51e(_0xc72d37['pixelPosition'],function(_0x178b28,_0x1477b0){
if(_0x1477b0)return _0x1477b0=_0x5208e6(_0x178b28,_0x27c2d4),_0x3f9f92['test'](_0x1477b0)?_0x160565(_0x178b28)['position']()[_0x27c2d4]+'px':_0x1477b0;

});

});
_0x160565['each']({
'Height':'height','Width':'width'
},function(_0x4e99c7,_0x1a91ef){
_0x160565['each']({
'padding':'inner'+_0x4e99c7,'content':_0x1a91ef,'':'outer'+_0x4e99c7
},function(_0x43b79d,_0x32e74b){
_0x160565['fn'][_0x32e74b]=function(_0x4a498a,_0x723cc8){
var _0x5df353=arguments['length']&&(_0x43b79d||'boolean'!=typeof _0x4a498a),_0x1cde64=_0x43b79d||(!0x0===_0x4a498a||!0x0===_0x723cc8?'margin':'border');
return _0x2ffb0f(this,function(_0xe8e656,_0x226ada,_0x232860){
var _0x5a2f40;
return _0x160565['isWindow'](_0xe8e656)?0x0===_0x32e74b['indexOf']('outer')?_0xe8e656['inner'+_0x4e99c7]:_0xe8e656['document']['documentElement']['client'+_0x4e99c7]:0x9===_0xe8e656['nodeType']?(_0x5a2f40=_0xe8e656['documentElement'],Math['max'](_0xe8e656['body']['scroll'+_0x4e99c7],_0x5a2f40['scroll'+_0x4e99c7],_0xe8e656['body']['offset'+_0x4e99c7],_0x5a2f40['offset'+_0x4e99c7],_0x5a2f40['client'+_0x4e99c7])):void 0x0===_0x232860?_0x160565['css'](_0xe8e656,_0x226ada,_0x1cde64):_0x160565['style'](_0xe8e656,_0x226ada,_0x232860,_0x1cde64);

},_0x1a91ef,_0x5df353?_0x4a498a:void 0x0,_0x5df353);

};

});

});
_0x160565['fn']['extend']({
'bind':function(_0x6f9b59,_0x4a71ad,_0x11a3fd){
return this['on'](_0x6f9b59,null,_0x4a71ad,_0x11a3fd);

},'unbind':function(_0x304bba,_0x1fa5df){
return this['off'](_0x304bba,null,_0x1fa5df);

},'delegate':function(_0x19f336,_0xf2ac12,_0x23e75d,_0x571d5a){
return this['on'](_0xf2ac12,_0x19f336,_0x23e75d,_0x571d5a);

},'undelegate':function(_0x473f03,_0x260660,_0x597b98){
return 0x1===arguments['length']?this['off'](_0x473f03,'**'):this['off'](_0x260660,_0x473f03||'**',_0x597b98);

}
});
_0x160565['holdReady']=function(_0x3b542b){
_0x3b542b?_0x160565['readyWait']++:_0x160565['ready'](!0x0);

};
_0x160565['isArray']=Array['isArray'];
_0x160565['parseJSON']=JSON['parse'];
_0x160565['nodeName']=_0x4b27f2;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x160565;

});
var _0x573607=_0x30ceda['jQuery'],_0x58cae5=_0x30ceda['$'];
return _0x160565['noConflict']=function(_0x39b985){
return _0x30ceda['$']===_0x160565&&(_0x30ceda['$']=_0x58cae5),_0x39b985&&_0x30ceda['jQuery']===_0x160565&&(_0x30ceda['jQuery']=_0x573607),_0x160565;

},_0x91fc6f||(_0x30ceda['jQuery']=_0x30ceda['$']=_0x160565),_0x160565;

});
function getInternetExplorerVersion(){
var _0x3a4214=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x3a4214=parseFloat(RegExp['$1']));
return _0x3a4214;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x5f2ee6){
for(var _0x5c0c65=window['location']['search']['substring'](0x1)['split']('&'),_0xee6246=0x0;
_0xee6246<_0x5c0c65['length'];
_0xee6246++){
var _0x1af0e4=_0x5c0c65[_0xee6246]['split']('=');
if(decodeURIComponent(_0x1af0e4[0x0])==_0x5f2ee6)return decodeURIComponent(_0x1af0e4[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x57e025,_0xad2106){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0xad2106||null;
this['settings']={

};
for(var _0x41ebfd in this['defaults'])this['settings'][_0x41ebfd]=this['defaults'][_0x41ebfd];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x57e025))for(var _0x5755e5 in _0x57e025)this['settings'][_0x5755e5]=_0x57e025[_0x5755e5];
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
var _0x1c4bab=this,_0x463bb1=this['settings'],_0x1da6ea={

},_0x5cebfc;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x1da6ea=jukebox['Manager']['features']);
if(!0x0===_0x1da6ea['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x59b085=function(_0x14feb9){
_0x1c4bab['__addToManager'](_0x14feb9);

};
this['context']['addEventListener']('canplaythrough',_0x59b085,!0x0);
window['setTimeout'](function(){
_0x1c4bab['context']['removeEventListener']('canplaythrough',_0x59b085,!0x0);
_0x59b085('timeout');

},_0x463bb1['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x5cebfc in this['HTML5API'])this[_0x5cebfc]=this['HTML5API'][_0x5cebfc];
0x1<_0x1da6ea['channels']?!0x0===_0x463bb1['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x463bb1['spritemap'][_0x463bb1['autoplay']]&&this['play'](_0x463bb1['autoplay']):0x1===_0x1da6ea['channels']&&void 0x0!==_0x463bb1['spritemap'][_0x463bb1['autoplay']]&&(this['backgroundMusic']=_0x463bb1['spritemap'][_0x463bb1['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x463bb1['autoplay']));
0x1==_0x1da6ea['channels']&&!0x0!==_0x463bb1['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x1c4bab['isPlaying']&&(_0x1c4bab['pause'](),_0x1c4bab['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x1c4bab['__wasAutoPaused']&&(_0x1c4bab['resume'](),delete _0x1c4bab['_wasAutoPaused']);

}));

}else if(!0x0===_0x1da6ea['flashaudio']){
for(_0x5cebfc in this['FLASHAPI'])this[_0x5cebfc]=this['FLASHAPI'][_0x5cebfc];
_0x1da6ea=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x463bb1['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x1da6ea);
!0x0===_0x463bb1['autoplay']?this['play'](0x0):_0x463bb1['spritemap'][_0x463bb1['autoplay']]&&this['play'](_0x463bb1['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x49b150){
var _0x48ed14,_0x84c64b=this['settings']['flashMediaElement'],_0x58bfb2,_0x40c4e0={
'flashvars':_0x49b150['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x48ed14=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x48ed14);
var _0x2a2d13=document['createElement']('object');
_0x2a2d13['id']='jukebox-flashstream-'+this['id'];
_0x2a2d13['setAttribute']('type','application/x-shockwave-flash');
_0x2a2d13['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x2a2d13['setAttribute']('width','0');
_0x2a2d13['setAttribute']('height','0');
_0x40c4e0['movie']=_0x84c64b+'?x='+(Date['now']?Date['now']():+new Date());
_0x40c4e0['flashvars']=_0x49b150['join']('&amp;
');
for(_0x58bfb2 in _0x40c4e0)_0x49b150=document['createElement']('param'),_0x49b150['setAttribute']('name',_0x58bfb2),_0x49b150['setAttribute']('value',_0x40c4e0[_0x58bfb2]),_0x2a2d13['appendChild'](_0x49b150);
_0x48ed14['outerHTML']=_0x2a2d13['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x48ed14=document['createElement']('embed');
_0x48ed14['id']='jukebox-flashstream-'+this['id'];
_0x48ed14['setAttribute']('type','application/x-shockwave-flash');
_0x48ed14['setAttribute']('width','100');
_0x48ed14['setAttribute']('height','100');
_0x40c4e0['play']=!0x1;
_0x40c4e0['loop']=!0x1;
_0x40c4e0['src']=_0x84c64b+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x58bfb2 in _0x40c4e0)_0x48ed14['setAttribute'](_0x58bfb2,_0x40c4e0[_0x58bfb2]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x48ed14);
this['context']=_0x48ed14;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x4123c7=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x4123c7,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x4123c7-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x54fb5a,_0x568eba){
if(null!==this['isPlaying']&&!0x0!==_0x568eba)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x54fb5a,this['id']);
else{
var _0x501942=this['settings']['spritemap'],_0x508206;
if(void 0x0!==_0x501942[_0x54fb5a])_0x508206=_0x501942[_0x54fb5a]['start'];
else if('number'===typeof _0x54fb5a){
_0x508206=_0x54fb5a;
for(var _0xa8b49 in _0x501942)if(_0x508206>=_0x501942[_0xa8b49]['start']&&_0x508206<=_0x501942[_0xa8b49]['end']){
_0x54fb5a=_0xa8b49;
break;

}
}void 0x0!==_0x508206&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x501942[_0x54fb5a])&&(this['isPlaying']=this['settings']['spritemap'][_0x54fb5a],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x508206));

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

},'resume':function(_0x1eb0ac){
_0x1eb0ac='number'===typeof _0x1eb0ac?_0x1eb0ac:this['__lastPosition'];
if(null!==_0x1eb0ac)return this['play'](_0x1eb0ac),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x1c385d){
this['context']['volume']=_0x1c385d;
return 0.0001>Math['abs'](this['context']['volume']-_0x1c385d)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x1f65fe){
try{
return this['context']['currentTime']=_0x1f65fe,!0x0;

}catch(_0x37fe55){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x10bad1){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x10bad1),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x285345){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x285345):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x446268){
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
for(var _0x2316e5 in this['defaults'])this['settings'][_0x2316e5]=this['defaults'][_0x2316e5];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x446268))for(var _0xaf3527 in _0x446268)this['settings'][_0xaf3527]=_0x446268[_0xaf3527];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0xc70ac=window['Audio']&&new Audio();
if(_0xc70ac&&_0xc70ac['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x5eb2da=[{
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
}],_0x2d3dd3,_0x1a518b,_0xb30919=0x0,_0x309875=_0x5eb2da['length'];
_0xb30919<_0x309875;
_0xb30919++)if(_0x1a518b=_0x5eb2da[_0xb30919]['e'],_0x5eb2da[_0xb30919]['m']['length']&&'object'===typeof _0x5eb2da[_0xb30919]['m'])for(var _0x26b919=0x0,_0xf11062=_0x5eb2da[_0xb30919]['m']['length'];
_0x26b919<_0xf11062;
_0x26b919++)if(_0x2d3dd3=_0x5eb2da[_0xb30919]['m'][_0x26b919],''!==_0xc70ac['canPlayType'](_0x2d3dd3)){
this['codecs'][_0x1a518b]=_0x2d3dd3;
break;

}else this['codecs'][_0x1a518b]||(this['codecs'][_0x1a518b]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0xc70ac['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0xc70ac['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x21f4b3){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x4d43fb){
return this['__players']&&void 0x0!==this['__players'][_0x4d43fb]?this['__players'][_0x4d43fb]:null;

},'__getClone':function(_0xe0d7e0,_0x53bf1e){
for(var _0x40b2dc in this['__clones']){
var _0x90fd42=this['__clones'][_0x40b2dc];
if(null===_0x90fd42['isPlaying']&&_0x90fd42['origin']===_0xe0d7e0)return _0x90fd42;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x53bf1e)){
_0x40b2dc={

};
for(var _0x47d2d4 in _0x53bf1e)_0x40b2dc[_0x47d2d4]=_0x53bf1e[_0x47d2d4];
_0x40b2dc['autoplay']=!0x1;
_0x47d2d4=new jukebox['Player'](_0x40b2dc,_0xe0d7e0);
_0x47d2d4['isClone']=!0x0;
_0x47d2d4['wasReady']=!0x1;
return this['__clones'][_0x47d2d4['id']]=_0x47d2d4;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x5a3739=this['__queue'][0x0],_0xc65ab5=this['__getPlayerById'](_0x5a3739['origin']);
if(null!==_0xc65ab5){
var _0x164b9e=this['__getClone'](_0x5a3739['origin'],_0xc65ab5['settings']);
null!==_0x164b9e&&(!0x0===this['features']['volume']&&(_0xc65ab5=this['__players'][_0x5a3739['origin']])&&_0x164b9e['setVolume'](_0xc65ab5['getVolume']()),this['add'](_0x164b9e),_0x164b9e['play'](_0x5a3739['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x164b9e in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x5a3739=this['__queue'][0x0],_0xc65ab5=this['__getPlayerById'](_0x5a3739['origin']),null!==_0xc65ab5&&_0xc65ab5['play'](_0x5a3739['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x5a3739=this['__players'][_0x164b9e],_0xc65ab5=_0x5a3739['getCurrentTime']()||0x0,_0x5a3739['isPlaying']&&!0x1===_0x5a3739['wasReady']?_0x5a3739['wasReady']=_0x5a3739['setCurrentTime'](_0x5a3739['isPlaying']['start']):_0x5a3739['isPlaying']&&!0x0===_0x5a3739['wasReady']?_0xc65ab5>_0x5a3739['isPlaying']['end']&&(!0x0===_0x5a3739['isPlaying']['loop']?_0x5a3739['play'](_0x5a3739['isPlaying']['start'],!0x0):_0x5a3739['stop']()):_0x5a3739['isClone']&&null===_0x5a3739['isPlaying']?this['remove'](_0x5a3739):void 0x0!==_0x5a3739['backgroundMusic']&&null===_0x5a3739['isPlaying']&&_0xc65ab5>_0x5a3739['backgroundMusic']['end']&&_0x5a3739['backgroundHackForiOS']();

},'getPlayableResource':function(_0x4754b6){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x4754b6)&&(_0x4754b6=[_0x4754b6]);
for(var _0x1b62b3=0x0,_0x471fa7=_0x4754b6['length'];
_0x1b62b3<_0x471fa7;
_0x1b62b3++){
var _0x7601e7=_0x4754b6[_0x1b62b3],_0x366017=_0x7601e7['match'](/\.([^\.]*)$/)[0x1];
if(_0x366017&&this['codecs'][_0x366017])return _0x7601e7;

}return null;

},'add':function(_0x2c49c5){
return _0x2c49c5 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x2c49c5['id']]?(this['__playersLength']++,this['__players'][_0x2c49c5['id']]=_0x2c49c5,!0x0):!0x1;

},'remove':function(_0x5f47b2){
return _0x5f47b2 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x5f47b2['id']]?(this['__playersLength']--,delete this['__players'][_0x5f47b2['id']],!0x0):!0x1;

},'addToQueue':function(_0x2a43c4,_0x485a83){
return('string'===typeof _0x2a43c4||'number'===typeof _0x2a43c4)&&void 0x0!==this['__players'][_0x485a83]?(this['__queue']['push']({
'pointer':_0x2a43c4,'origin':_0x485a83
}),!0x0):!0x1;

}
};
(function(){
var _0x46a644=function(){
this['init']();

};
_0x46a644['prototype']={
'init':function(){
var _0x41221c=this||_0x371bb8;
_0x41221c['_counter']=0x3e8;
_0x41221c['_codecs']={

};
_0x41221c['_howls']=[];
_0x41221c['_muted']=!0x1;
_0x41221c['_volume']=0x1;
_0x41221c['_canPlayEvent']='canplaythrough';
_0x41221c['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x41221c['masterGain']=null;
_0x41221c['noAudio']=!0x1;
_0x41221c['usingWebAudio']=!0x0;
_0x41221c['autoSuspend']=!0x0;
_0x41221c['ctx']=null;
_0x41221c['mobileAutoEnable']=!0x0;
_0x41221c['_setup']();
return _0x41221c;

},'volume':function(_0x437a46){
var _0x2bef63=this||_0x371bb8;
_0x437a46=parseFloat(_0x437a46);
_0x2bef63['ctx']||_0x5620cc();
if('undefined'!==typeof _0x437a46&&0x0<=_0x437a46&&0x1>=_0x437a46){
_0x2bef63['_volume']=_0x437a46;
if(_0x2bef63['_muted'])return _0x2bef63;
_0x2bef63['usingWebAudio']&&_0x2bef63['masterGain']['gain']['setValueAtTime'](_0x437a46,_0x371bb8['ctx']['currentTime']);
for(var _0x2cf330=0x0;
_0x2cf330<_0x2bef63['_howls']['length'];
_0x2cf330++)if(!_0x2bef63['_howls'][_0x2cf330]['_webAudio'])for(var _0x2e7228=_0x2bef63['_howls'][_0x2cf330]['_getSoundIds'](),_0xe9e9e7=0x0;
_0xe9e9e7<_0x2e7228['length'];
_0xe9e9e7++){
var _0x4bc2ad=_0x2bef63['_howls'][_0x2cf330]['_soundById'](_0x2e7228[_0xe9e9e7]);
_0x4bc2ad&&_0x4bc2ad['_node']&&(_0x4bc2ad['_node']['volume']=_0x4bc2ad['_volume']*_0x437a46);

}return _0x2bef63;

}return _0x2bef63['_volume'];

},'mute':function(_0x426d7e){
var _0x371651=this||_0x371bb8;
_0x371651['ctx']||_0x5620cc();
_0x371651['_muted']=_0x426d7e;
_0x371651['usingWebAudio']&&_0x371651['masterGain']['gain']['setValueAtTime'](_0x426d7e?0x0:_0x371651['_volume'],_0x371bb8['ctx']['currentTime']);
for(var _0x253b81=0x0;
_0x253b81<_0x371651['_howls']['length'];
_0x253b81++)if(!_0x371651['_howls'][_0x253b81]['_webAudio'])for(var _0x2cdfd7=_0x371651['_howls'][_0x253b81]['_getSoundIds'](),_0x27c46b=0x0;
_0x27c46b<_0x2cdfd7['length'];
_0x27c46b++){
var _0x5f007a=_0x371651['_howls'][_0x253b81]['_soundById'](_0x2cdfd7[_0x27c46b]);
_0x5f007a&&_0x5f007a['_node']&&(_0x5f007a['_node']['muted']=_0x426d7e?!0x0:_0x5f007a['_muted']);

}return _0x371651;

},'unload':function(){
for(var _0x4e0e5a=this||_0x371bb8,_0x50023a=_0x4e0e5a['_howls']['length']-0x1;
0x0<=_0x50023a;
_0x50023a--)_0x4e0e5a['_howls'][_0x50023a]['unload']();
_0x4e0e5a['usingWebAudio']&&_0x4e0e5a['ctx']&&'undefined'!==typeof _0x4e0e5a['ctx']['close']&&(_0x4e0e5a['ctx']['close'](),_0x4e0e5a['ctx']=null,_0x5620cc());
return _0x4e0e5a;

},'codecs':function(_0x8a58dc){
return(this||_0x371bb8)['_codecs'][_0x8a58dc['replace'](/^x-/,'')];

},'_setup':function(){
var _0x215bc5=this||_0x371bb8;
_0x215bc5['state']=_0x215bc5['ctx']?_0x215bc5['ctx']['state']||'running':'running';
_0x215bc5['_autoSuspend']();
if(!_0x215bc5['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x3d73c9=new Audio();
'undefined'===typeof _0x3d73c9['oncanplaythrough']&&(_0x215bc5['_canPlayEvent']='canplay');

}catch(_0x2a5cea){
_0x215bc5['noAudio']=!0x0;

}else _0x215bc5['noAudio']=!0x0;
try{
_0x3d73c9=new Audio(),_0x3d73c9['muted']&&(_0x215bc5['noAudio']=!0x0);

}catch(_0x10324f){

}_0x215bc5['noAudio']||_0x215bc5['_setupCodecs']();
return _0x215bc5;

},'_setupCodecs':function(){
var _0x16dc82=this||_0x371bb8,_0x2414f5=null;
try{
_0x2414f5='undefined'!==typeof Audio?new Audio():null;

}catch(_0x141425){
return _0x16dc82;

}if(!_0x2414f5||'function'!==typeof _0x2414f5['canPlayType'])return _0x16dc82;
var _0xa80753=_0x2414f5['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x237545=_0x16dc82['_navigator']&&_0x16dc82['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x237545=_0x237545&&0x21>parseInt(_0x237545[0x0]['split']('/')[0x1],0xa);
_0x16dc82['_codecs']={
'mp3':!(_0x237545||!_0xa80753&&!_0x2414f5['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0xa80753,'opus':!!_0x2414f5['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x2414f5['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x2414f5['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x2414f5['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x2414f5['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x2414f5['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x2414f5['canPlayType']('audio/x-m4a;
')||_0x2414f5['canPlayType']('audio/m4a;
')||_0x2414f5['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x2414f5['canPlayType']('audio/x-mp4;
')||_0x2414f5['canPlayType']('audio/mp4;
')||_0x2414f5['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x2414f5['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x2414f5['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x2414f5['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x2414f5['canPlayType']('audio/x-flac;
')||_0x2414f5['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x16dc82;

},'_enableMobileAudio':function(){
var _0x7bcd06=this||_0x371bb8,_0xdb44d9=/iPhone|iPad|iPod|Android|BlackBerry|BB10|Silk|Mobi|Chrome/i['test'](_0x7bcd06['_navigator']&&_0x7bcd06['_navigator']['userAgent']);
if(!_0x7bcd06['_mobileEnabled']&&_0x7bcd06['ctx']&&_0xdb44d9){
_0x7bcd06['_mobileEnabled']=!0x1;
_0x7bcd06['mobileAutoEnable']=!0x1;
!_0x7bcd06['_mobileUnloaded']&&0xac44!==_0x7bcd06['ctx']['sampleRate']&&(_0x7bcd06['_mobileUnloaded']=!0x0,_0x7bcd06['unload']());
_0x7bcd06['_scratchBuffer']=_0x7bcd06['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x4d106b=function(){
_0x371bb8['_autoResume']();
var _0x144fc0=_0x7bcd06['ctx']['createBufferSource']();
_0x144fc0['buffer']=_0x7bcd06['_scratchBuffer'];
_0x144fc0['connect'](_0x7bcd06['ctx']['destination']);
'undefined'===typeof _0x144fc0['start']?_0x144fc0['noteOn'](0x0):_0x144fc0['start'](0x0);
'function'===typeof _0x7bcd06['ctx']['resume']&&_0x7bcd06['ctx']['resume']();
_0x144fc0['onended']=function(){
_0x144fc0['disconnect'](0x0);
_0x7bcd06['_mobileEnabled']=!0x0;
document['removeEventListener']('touchstart',_0x4d106b,!0x0);
document['removeEventListener']('touchend',_0x4d106b,!0x0);
document['removeEventListener']('click',_0x4d106b,!0x0);
for(var _0x127f10=0x0;
_0x127f10<_0x7bcd06['_howls']['length'];
_0x127f10++)_0x7bcd06['_howls'][_0x127f10]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x4d106b,!0x0);
document['addEventListener']('touchend',_0x4d106b,!0x0);
document['addEventListener']('click',_0x4d106b,!0x0);
return _0x7bcd06;

}
},'_autoSuspend':function(){
var _0x3be263=this;
if(_0x3be263['autoSuspend']&&_0x3be263['ctx']&&'undefined'!==typeof _0x3be263['ctx']['suspend']&&_0x371bb8['usingWebAudio']){
for(var _0x565d43=0x0;
_0x565d43<_0x3be263['_howls']['length'];
_0x565d43++)if(_0x3be263['_howls'][_0x565d43]['_webAudio'])for(var _0x9a5e5b=0x0;
_0x9a5e5b<_0x3be263['_howls'][_0x565d43]['_sounds']['length'];
_0x9a5e5b++)if(!_0x3be263['_howls'][_0x565d43]['_sounds'][_0x9a5e5b]['_paused'])return _0x3be263;
_0x3be263['_suspendTimer']&&clearTimeout(_0x3be263['_suspendTimer']);
_0x3be263['_suspendTimer']=setTimeout(function(){
_0x3be263['autoSuspend']&&(_0x3be263['_suspendTimer']=null,_0x3be263['state']='suspending',_0x3be263['ctx']['suspend']()['then'](function(){
_0x3be263['state']='suspended';
_0x3be263['_resumeAfterSuspend']&&(delete _0x3be263['_resumeAfterSuspend'],_0x3be263['_autoResume']());

}));

},0x7530);
return _0x3be263;

}
},'_autoResume':function(){
var _0x181fad=this;
if(_0x181fad['ctx']&&'undefined'!==typeof _0x181fad['ctx']['resume']&&_0x371bb8['usingWebAudio'])return'running'===_0x181fad['state']&&_0x181fad['_suspendTimer']?(clearTimeout(_0x181fad['_suspendTimer']),_0x181fad['_suspendTimer']=null):'suspended'===_0x181fad['state']?(_0x181fad['ctx']['resume']()['then'](function(){
_0x181fad['state']='running';
for(var _0x3108a5=0x0;
_0x3108a5<_0x181fad['_howls']['length'];
_0x3108a5++)_0x181fad['_howls'][_0x3108a5]['_emit']('resume');

}),_0x181fad['_suspendTimer']&&(clearTimeout(_0x181fad['_suspendTimer']),_0x181fad['_suspendTimer']=null)):'suspending'===_0x181fad['state']&&(_0x181fad['_resumeAfterSuspend']=!0x0),_0x181fad;

}
};
var _0x371bb8=new _0x46a644(),_0x28a6c4=function(_0x4c2361){
!_0x4c2361['src']||0x0===_0x4c2361['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x4c2361);

};
_0x28a6c4['prototype']={
'init':function(_0x2c58de){
var _0x2974bf=this;
_0x371bb8['ctx']||_0x5620cc();
_0x2974bf['_autoplay']=_0x2c58de['autoplay']||!0x1;
_0x2974bf['_format']='string'!==typeof _0x2c58de['format']?_0x2c58de['format']:[_0x2c58de['format']];
_0x2974bf['_html5']=_0x2c58de['html5']||!0x1;
_0x2974bf['_muted']=_0x2c58de['mute']||!0x1;
_0x2974bf['_loop']=_0x2c58de['loop']||!0x1;
_0x2974bf['_pool']=_0x2c58de['pool']||0x5;
_0x2974bf['_preload']='boolean'===typeof _0x2c58de['preload']?_0x2c58de['preload']:!0x0;
_0x2974bf['_rate']=_0x2c58de['rate']||0x1;
_0x2974bf['_sprite']=_0x2c58de['sprite']||{

};
_0x2974bf['_src']='string'!==typeof _0x2c58de['src']?_0x2c58de['src']:[_0x2c58de['src']];
_0x2974bf['_volume']=void 0x0!==_0x2c58de['volume']?_0x2c58de['volume']:0x1;
_0x2974bf['_xhrWithCredentials']=_0x2c58de['xhrWithCredentials']||!0x1;
_0x2974bf['_duration']=0x0;
_0x2974bf['_state']='unloaded';
_0x2974bf['_sounds']=[];
_0x2974bf['_endTimers']={

};
_0x2974bf['_queue']=[];
_0x2974bf['_playLock']=!0x1;
_0x2974bf['_onend']=_0x2c58de['onend']?[{
'fn':_0x2c58de['onend']
}]:[];
_0x2974bf['_onfade']=_0x2c58de['onfade']?[{
'fn':_0x2c58de['onfade']
}]:[];
_0x2974bf['_onload']=_0x2c58de['onload']?[{
'fn':_0x2c58de['onload']
}]:[];
_0x2974bf['_onloaderror']=_0x2c58de['onloaderror']?[{
'fn':_0x2c58de['onloaderror']
}]:[];
_0x2974bf['_onplayerror']=_0x2c58de['onplayerror']?[{
'fn':_0x2c58de['onplayerror']
}]:[];
_0x2974bf['_onpause']=_0x2c58de['onpause']?[{
'fn':_0x2c58de['onpause']
}]:[];
_0x2974bf['_onplay']=_0x2c58de['onplay']?[{
'fn':_0x2c58de['onplay']
}]:[];
_0x2974bf['_onstop']=_0x2c58de['onstop']?[{
'fn':_0x2c58de['onstop']
}]:[];
_0x2974bf['_onmute']=_0x2c58de['onmute']?[{
'fn':_0x2c58de['onmute']
}]:[];
_0x2974bf['_onvolume']=_0x2c58de['onvolume']?[{
'fn':_0x2c58de['onvolume']
}]:[];
_0x2974bf['_onrate']=_0x2c58de['onrate']?[{
'fn':_0x2c58de['onrate']
}]:[];
_0x2974bf['_onseek']=_0x2c58de['onseek']?[{
'fn':_0x2c58de['onseek']
}]:[];
_0x2974bf['_onunlock']=_0x2c58de['onunlock']?[{
'fn':_0x2c58de['onunlock']
}]:[];
_0x2974bf['_onresume']=[];
_0x2974bf['_webAudio']=_0x371bb8['usingWebAudio']&&!_0x2974bf['_html5'];
'undefined'!==typeof _0x371bb8['ctx']&&_0x371bb8['ctx']&&_0x371bb8['mobileAutoEnable']&&_0x371bb8['_enableMobileAudio']();
_0x371bb8['_howls']['push'](_0x2974bf);
_0x2974bf['_autoplay']&&_0x2974bf['_queue']['push']({
'event':'play','action':function(){
_0x2974bf['play']();

}
});
_0x2974bf['_preload']&&_0x2974bf['load']();
return _0x2974bf;

},'load':function(){
var _0x5b130e=null;
if(_0x371bb8['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x34f3ea=0x0;
_0x34f3ea<this['_src']['length'];
_0x34f3ea++){
var _0x4c53b1,_0x3b6887;
if(this['_format']&&this['_format'][_0x34f3ea])_0x4c53b1=this['_format'][_0x34f3ea];
else{
_0x3b6887=this['_src'][_0x34f3ea];
if('string'!==typeof _0x3b6887){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x4c53b1=/^data:audio\/([^;
,]+);
/i['exec'](_0x3b6887))||(_0x4c53b1=/\.([^.]+)$/['exec'](_0x3b6887['split']('?',0x1)[0x0]));
_0x4c53b1&&(_0x4c53b1=_0x4c53b1[0x1]['toLowerCase']());

}_0x4c53b1||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x4c53b1&&_0x371bb8['codecs'](_0x4c53b1)){
_0x5b130e=this['_src'][_0x34f3ea];
break;

}
}if(_0x5b130e){
this['_src']=_0x5b130e;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x5b130e['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x94cab1(this);
if(this['_webAudio']){
var _0x450bfb=this,_0x5b7f23=_0x450bfb['_src'];
if(_0x2cea2d[_0x5b7f23])_0x450bfb['_duration']=_0x2cea2d[_0x5b7f23]['duration'],_0x42ff22(_0x450bfb);
else if(/^data:[^;
]+;
base64,/['test'](_0x5b7f23)){
_0x5b130e=atob(_0x5b7f23['split'](',')[0x1]);
_0x34f3ea=new Uint8Array(_0x5b130e['length']);
for(_0x4c53b1=0x0;
_0x4c53b1<_0x5b130e['length'];
++_0x4c53b1)_0x34f3ea[_0x4c53b1]=_0x5b130e['charModeAt'](_0x4c53b1);
_0x23b820(_0x34f3ea['buffer'],_0x450bfb);

}else{
var _0xa61631=new XMLHttpRequest();
_0xa61631['open']('GET',_0x5b7f23,!0x0);
_0xa61631['withCredentials']=_0x450bfb['_xhrWithCredentials'];
_0xa61631['responseType']='arraybuffer';
_0xa61631['onload']=function(){
var _0x1d24fa=(_0xa61631['status']+'')[0x0];
'0'!==_0x1d24fa&&'2'!==_0x1d24fa&&'3'!==_0x1d24fa?_0x450bfb['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0xa61631['status']+'.'):_0x23b820(_0xa61631['response'],_0x450bfb);

};
_0xa61631['onerror']=function(){
_0x450bfb['_webAudio']&&(_0x450bfb['_html5']=!0x0,_0x450bfb['_webAudio']=!0x1,_0x450bfb['_sounds']=[],delete _0x2cea2d[_0x5b7f23],_0x450bfb['load']());

};
try{
_0xa61631['send']();

}catch(_0x3b5850){
_0xa61631['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x3caf62,_0x1599f5){
var _0x1858d3=this,_0x50eed8=null;
if('number'===typeof _0x3caf62)_0x50eed8=_0x3caf62,_0x3caf62=null;
else{
if('string'===typeof _0x3caf62&&'loaded'===_0x1858d3['_state']&&!_0x1858d3['_sprite'][_0x3caf62])return null;
if('undefined'===typeof _0x3caf62){
_0x3caf62='__default';
for(var _0x4dc2a5=0x0,_0x45be3f=0x0;
_0x45be3f<_0x1858d3['_sounds']['length'];
_0x45be3f++)_0x1858d3['_sounds'][_0x45be3f]['_paused']&&!_0x1858d3['_sounds'][_0x45be3f]['_ended']&&(_0x4dc2a5++,_0x50eed8=_0x1858d3['_sounds'][_0x45be3f]['_id']);
0x1===_0x4dc2a5?_0x3caf62=null:_0x50eed8=null;

}
}var _0x3526b3=_0x50eed8?_0x1858d3['_soundById'](_0x50eed8):_0x1858d3['_inactiveSound']();
if(!_0x3526b3)return null;
_0x50eed8&&!_0x3caf62&&(_0x3caf62=_0x3526b3['_sprite']||'__default');
if('loaded'!==_0x1858d3['_state']){
_0x3526b3['_sprite']=_0x3caf62;
_0x3526b3['_ended']=!0x1;
var _0x1880dc=_0x3526b3['_id'];
_0x1858d3['_queue']['push']({
'event':'play','action':function(){
_0x1858d3['play'](_0x1880dc);

}
});
return _0x1880dc;

}if(_0x50eed8&&!_0x3526b3['_paused'])return _0x1599f5||_0x1858d3['_loadQueue']('play'),_0x3526b3['_id'];
_0x1858d3['_webAudio']&&_0x371bb8['_autoResume']();
var _0x33d18a=Math['max'](0x0,0x0<_0x3526b3['_seek']?_0x3526b3['_seek']:_0x1858d3['_sprite'][_0x3caf62][0x0]/0x3e8),_0x2cd592=Math['max'](0x0,(_0x1858d3['_sprite'][_0x3caf62][0x0]+_0x1858d3['_sprite'][_0x3caf62][0x1])/0x3e8-_0x33d18a),_0x5d35f0=0x3e8*_0x2cd592/Math['abs'](_0x3526b3['_rate']);
_0x3526b3['_paused']=!0x1;
_0x3526b3['_ended']=!0x1;
_0x3526b3['_sprite']=_0x3caf62;
_0x3526b3['_seek']=_0x33d18a;
_0x3526b3['_start']=_0x1858d3['_sprite'][_0x3caf62][0x0]/0x3e8;
_0x3526b3['_stop']=(_0x1858d3['_sprite'][_0x3caf62][0x0]+_0x1858d3['_sprite'][_0x3caf62][0x1])/0x3e8;
_0x3526b3['_loop']=!(!_0x3526b3['_loop']&&!_0x1858d3['_sprite'][_0x3caf62][0x2]);
if(_0x3526b3['_seek']>=_0x3526b3['_stop'])_0x1858d3['_ended'](_0x3526b3);
else{
var _0x9a1a9e=_0x3526b3['_node'];
if(_0x1858d3['_webAudio'])_0x50eed8=function(){
_0x1858d3['_refreshBuffer'](_0x3526b3);
_0x9a1a9e['gain']['setValueAtTime'](_0x3526b3['_muted']||_0x1858d3['_muted']?0x0:_0x3526b3['_volume'],_0x371bb8['ctx']['currentTime']);
_0x3526b3['_playStart']=_0x371bb8['ctx']['currentTime'];
'undefined'===typeof _0x9a1a9e['bufferSource']['start']?_0x3526b3['_loop']?_0x9a1a9e['bufferSource']['noteGrainOn'](0x0,_0x33d18a,0x15180):_0x9a1a9e['bufferSource']['noteGrainOn'](0x0,_0x33d18a,_0x2cd592):_0x3526b3['_loop']?_0x9a1a9e['bufferSource']['start'](0x0,_0x33d18a,0x15180):_0x9a1a9e['bufferSource']['start'](0x0,_0x33d18a,_0x2cd592);
Infinity!==_0x5d35f0&&(_0x1858d3['_endTimers'][_0x3526b3['_id']]=setTimeout(_0x1858d3['_ended']['bind'](_0x1858d3,_0x3526b3),_0x5d35f0));
_0x1599f5||setTimeout(function(){
_0x1858d3['_emit']('play',_0x3526b3['_id']);

},0x0);

},'running'===_0x371bb8['state']?_0x50eed8():(_0x1858d3['once']('resume',_0x50eed8),_0x1858d3['_clearTimer'](_0x3526b3['_id']));
else{
var _0x48c6f5=function(){
_0x9a1a9e['currentTime']=_0x33d18a;
_0x9a1a9e['muted']=_0x3526b3['_muted']||_0x1858d3['_muted']||_0x371bb8['_muted']||_0x9a1a9e['muted'];
_0x9a1a9e['volume']=_0x3526b3['_volume']*_0x371bb8['volume']();
_0x9a1a9e['playbackRate']=_0x3526b3['_rate'];
try{
var _0xa4dda9=_0x9a1a9e['play']();
_0xa4dda9&&'undefined'!==typeof Promise&&(_0xa4dda9 instanceof Promise||'function'===typeof _0xa4dda9['then'])?(_0x1858d3['_playLock']=!0x0,_0xa4dda9['then'](function(){
_0x1858d3['_playLock']=!0x1;
_0x1599f5||_0x1858d3['_emit']('play',_0x3526b3['_id']);

})['catch'](function(){
_0x1858d3['_playLock']=!0x1;
_0x1858d3['_emit']('playerror',_0x3526b3['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');

})):_0x1599f5||_0x1858d3['_emit']('play',_0x3526b3['_id']);
_0x9a1a9e['playbackRate']=_0x3526b3['_rate'];
_0x9a1a9e['paused']?_0x1858d3['_emit']('playerror',_0x3526b3['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x3caf62||_0x3526b3['_loop']?_0x1858d3['_endTimers'][_0x3526b3['_id']]=setTimeout(_0x1858d3['_ended']['bind'](_0x1858d3,_0x3526b3),_0x5d35f0):(_0x1858d3['_endTimers'][_0x3526b3['_id']]=function(){
_0x1858d3['_ended'](_0x3526b3);
_0x9a1a9e['removeEventListener']('ended',_0x1858d3['_endTimers'][_0x3526b3['_id']],!0x1);

},_0x9a1a9e['addEventListener']('ended',_0x1858d3['_endTimers'][_0x3526b3['_id']],!0x1));

}catch(_0x2bfc00){
_0x1858d3['_emit']('playerror',_0x3526b3['_id'],_0x2bfc00);

}
},_0x50eed8=window&&window['ejecta']||!_0x9a1a9e['readyState']&&_0x371bb8['_navigator']['isCocoonJS'];
if(0x3<=_0x9a1a9e['readyState']||_0x50eed8)_0x48c6f5();
else{
var _0x3a215d=function(){
_0x48c6f5();
_0x9a1a9e['removeEventListener'](_0x371bb8['_canPlayEvent'],_0x3a215d,!0x1);

};
_0x9a1a9e['addEventListener'](_0x371bb8['_canPlayEvent'],_0x3a215d,!0x1);
_0x1858d3['_clearTimer'](_0x3526b3['_id']);

}
}return _0x3526b3['_id'];

}
},'pause':function(_0x5d6598,_0x1b4cad){
var _0x55e726=this;
if('loaded'!==_0x55e726['_state']||_0x55e726['_playLock'])return _0x55e726['_queue']['push']({
'event':'pause','action':function(){
_0x55e726['pause'](_0x5d6598);

}
}),_0x55e726;
for(var _0x12379f=_0x55e726['_getSoundIds'](_0x5d6598),_0x2ed23f=0x0;
_0x2ed23f<_0x12379f['length'];
_0x2ed23f++){
_0x55e726['_clearTimer'](_0x12379f[_0x2ed23f]);
var _0x5ba24f=_0x55e726['_soundById'](_0x12379f[_0x2ed23f]);
if(_0x5ba24f&&!_0x5ba24f['_paused']&&(_0x5ba24f['_seek']=_0x55e726['seek'](_0x12379f[_0x2ed23f]),_0x5ba24f['_rateSeek']=0x0,_0x5ba24f['_paused']=!0x0,_0x55e726['_stopFade'](_0x12379f[_0x2ed23f]),_0x5ba24f['_node']))if(_0x55e726['_webAudio']){
if(!_0x5ba24f['_node']['bufferSource'])continue;
'undefined'===typeof _0x5ba24f['_node']['bufferSource']['stop']?_0x5ba24f['_node']['bufferSource']['noteOff'](0x0):_0x5ba24f['_node']['bufferSource']['stop'](0x0);
_0x55e726['_cleanBuffer'](_0x5ba24f['_node']);

}else(!isNaN(_0x5ba24f['_node']['duration'])||Infinity===_0x5ba24f['_node']['duration'])&&_0x5ba24f['_node']['pause']();
_0x1b4cad||_0x55e726['_emit']('pause',_0x5ba24f?_0x5ba24f['_id']:null);

}return _0x55e726;

},'stop':function(_0x32ff89,_0x553390){
var _0xf2412d=this;
if('loaded'!==_0xf2412d['_state']||_0xf2412d['_playLock'])return _0xf2412d['_queue']['push']({
'event':'stop','action':function(){
_0xf2412d['stop'](_0x32ff89);

}
}),_0xf2412d;
for(var _0x57c2b7=_0xf2412d['_getSoundIds'](_0x32ff89),_0x145575=0x0;
_0x145575<_0x57c2b7['length'];
_0x145575++){
_0xf2412d['_clearTimer'](_0x57c2b7[_0x145575]);
var _0x245097=_0xf2412d['_soundById'](_0x57c2b7[_0x145575]);
if(_0x245097){
_0x245097['_seek']=_0x245097['_start']||0x0;
_0x245097['_rateSeek']=0x0;
_0x245097['_paused']=!0x0;
_0x245097['_ended']=!0x0;
_0xf2412d['_stopFade'](_0x57c2b7[_0x145575]);
if(_0x245097['_node'])if(_0xf2412d['_webAudio'])_0x245097['_node']['bufferSource']&&('undefined'===typeof _0x245097['_node']['bufferSource']['stop']?_0x245097['_node']['bufferSource']['noteOff'](0x0):_0x245097['_node']['bufferSource']['stop'](0x0),_0xf2412d['_cleanBuffer'](_0x245097['_node']));
else if(!isNaN(_0x245097['_node']['duration'])||Infinity===_0x245097['_node']['duration'])_0x245097['_node']['currentTime']=_0x245097['_start']||0x0,_0x245097['_node']['pause']();
_0x553390||_0xf2412d['_emit']('stop',_0x245097['_id']);

}
}return _0xf2412d;

},'mute':function(_0x19c5a0,_0x317015){
var _0x297b99=this;
if('loaded'!==_0x297b99['_state']||_0x297b99['_playLock'])return _0x297b99['_queue']['push']({
'event':'mute','action':function(){
_0x297b99['mute'](_0x19c5a0,_0x317015);

}
}),_0x297b99;
if('undefined'===typeof _0x317015)if('boolean'===typeof _0x19c5a0)_0x297b99['_muted']=_0x19c5a0;
else return _0x297b99['_muted'];
for(var _0x4b3b68=_0x297b99['_getSoundIds'](_0x317015),_0x14b689=0x0;
_0x14b689<_0x4b3b68['length'];
_0x14b689++){
var _0x53d87f=_0x297b99['_soundById'](_0x4b3b68[_0x14b689]);
_0x53d87f&&(_0x53d87f['_muted']=_0x19c5a0,_0x53d87f['_interval']&&_0x297b99['_stopFade'](_0x53d87f['_id']),_0x297b99['_webAudio']&&_0x53d87f['_node']?_0x53d87f['_node']['gain']['setValueAtTime'](_0x19c5a0?0x0:_0x53d87f['_volume'],_0x371bb8['ctx']['currentTime']):_0x53d87f['_node']&&(_0x53d87f['_node']['muted']=_0x371bb8['_muted']?!0x0:_0x19c5a0),_0x297b99['_emit']('mute',_0x53d87f['_id']));

}return _0x297b99;

},'volume':function(){
var _0x52aa81=this,_0x3f17de=arguments,_0x17890f,_0x3cfaa8;
if(0x0===_0x3f17de['length'])return _0x52aa81['_volume'];
0x1===_0x3f17de['length']||0x2===_0x3f17de['length']&&'undefined'===typeof _0x3f17de[0x1]?0x0<=_0x52aa81['_getSoundIds']()['indexOf'](_0x3f17de[0x0])?_0x3cfaa8=parseInt(_0x3f17de[0x0],0xa):_0x17890f=parseFloat(_0x3f17de[0x0]):0x2<=_0x3f17de['length']&&(_0x17890f=parseFloat(_0x3f17de[0x0]),_0x3cfaa8=parseInt(_0x3f17de[0x1],0xa));
var _0x1a2416;
if('undefined'!==typeof _0x17890f&&0x0<=_0x17890f&&0x1>=_0x17890f){
if('loaded'!==_0x52aa81['_state']||_0x52aa81['_playLock'])return _0x52aa81['_queue']['push']({
'event':'volume','action':function(){
_0x52aa81['volume']['apply'](_0x52aa81,_0x3f17de);

}
}),_0x52aa81;
'undefined'===typeof _0x3cfaa8&&(_0x52aa81['_volume']=_0x17890f);
_0x3cfaa8=_0x52aa81['_getSoundIds'](_0x3cfaa8);
for(var _0x552404=0x0;
_0x552404<_0x3cfaa8['length'];
_0x552404++)if(_0x1a2416=_0x52aa81['_soundById'](_0x3cfaa8[_0x552404]))_0x1a2416['_volume']=_0x17890f,_0x3f17de[0x2]||_0x52aa81['_stopFade'](_0x3cfaa8[_0x552404]),_0x52aa81['_webAudio']&&_0x1a2416['_node']&&!_0x1a2416['_muted']?_0x1a2416['_node']['gain']['setValueAtTime'](_0x17890f,_0x371bb8['ctx']['currentTime']):_0x1a2416['_node']&&!_0x1a2416['_muted']&&(_0x1a2416['_node']['volume']=_0x17890f*_0x371bb8['volume']()),_0x52aa81['_emit']('volume',_0x1a2416['_id']);

}else return(_0x1a2416=_0x3cfaa8?_0x52aa81['_soundById'](_0x3cfaa8):_0x52aa81['_sounds'][0x0])?_0x1a2416['_volume']:0x0;
return _0x52aa81;

},'fade':function(_0x36a721,_0x14f25e,_0x31e3c2,_0x5ba4d6){
var _0x562a30=this;
if('loaded'!==_0x562a30['_state']||_0x562a30['_playLock'])return _0x562a30['_queue']['push']({
'event':'fade','action':function(){
_0x562a30['fade'](_0x36a721,_0x14f25e,_0x31e3c2,_0x5ba4d6);

}
}),_0x562a30;
_0x562a30['volume'](_0x36a721,_0x5ba4d6);
for(var _0x3de6ea=_0x562a30['_getSoundIds'](_0x5ba4d6),_0x289237=0x0;
_0x289237<_0x3de6ea['length'];
_0x289237++){
var _0x441922=_0x562a30['_soundById'](_0x3de6ea[_0x289237]);
if(_0x441922){
_0x5ba4d6||_0x562a30['_stopFade'](_0x3de6ea[_0x289237]);
if(_0x562a30['_webAudio']&&!_0x441922['_muted']){
var _0x1b138d=_0x371bb8['ctx']['currentTime'],_0x44ddf5=_0x1b138d+_0x31e3c2/0x3e8;
_0x441922['_volume']=_0x36a721;
_0x441922['_node']['gain']['setValueAtTime'](_0x36a721,_0x1b138d);
_0x441922['_node']['gain']['linearRampToValueAtTime'](_0x14f25e,_0x44ddf5);

}_0x562a30['_startFadeInterval'](_0x441922,_0x36a721,_0x14f25e,_0x31e3c2,_0x3de6ea[_0x289237],'undefined'===typeof _0x5ba4d6);

}
}return _0x562a30;

},'_startFadeInterval':function(_0x2ed370,_0x22f8f3,_0x2c9ff0,_0x2a2f39,_0x5e8870,_0x5efaa8){
var _0x31fbce=this,_0x5f29a9=_0x22f8f3,_0x24174e=_0x2c9ff0-_0x22f8f3;
_0x5e8870=Math['abs'](_0x24174e/0.01);
_0x5e8870=Math['max'](0x4,0x0<_0x5e8870?_0x2a2f39/_0x5e8870:_0x2a2f39);
var _0x6d7341=Date['now']();
_0x2ed370['_fadeTo']=_0x2c9ff0;
_0x2ed370['_interval']=setInterval(function(){
var _0x5caa2a=(Date['now']()-_0x6d7341)/_0x2a2f39;
_0x6d7341=Date['now']();
_0x5f29a9+=_0x24174e*_0x5caa2a;
_0x5f29a9=Math['max'](0x0,_0x5f29a9);
_0x5f29a9=Math['min'](0x1,_0x5f29a9);
_0x5f29a9=Math['round'](0x64*_0x5f29a9)/0x64;
_0x31fbce['_webAudio']?_0x2ed370['_volume']=_0x5f29a9:_0x31fbce['volume'](_0x5f29a9,_0x2ed370['_id'],!0x0);
_0x5efaa8&&(_0x31fbce['_volume']=_0x5f29a9);
if(_0x2c9ff0<_0x22f8f3&&_0x5f29a9<=_0x2c9ff0||_0x2c9ff0>_0x22f8f3&&_0x5f29a9>=_0x2c9ff0)clearInterval(_0x2ed370['_interval']),_0x2ed370['_interval']=null,_0x2ed370['_fadeTo']=null,_0x31fbce['volume'](_0x2c9ff0,_0x2ed370['_id']),_0x31fbce['_emit']('fade',_0x2ed370['_id']);

},_0x5e8870);

},'_stopFade':function(_0x31bf7a){
var _0x8f61f=this['_soundById'](_0x31bf7a);
_0x8f61f&&_0x8f61f['_interval']&&(this['_webAudio']&&_0x8f61f['_node']['gain']['cancelScheduledValues'](_0x371bb8['ctx']['currentTime']),clearInterval(_0x8f61f['_interval']),_0x8f61f['_interval']=null,this['volume'](_0x8f61f['_fadeTo'],_0x31bf7a),_0x8f61f['_fadeTo']=null,this['_emit']('fade',_0x31bf7a));
return this;

},'loop':function(){
var _0x55317b=arguments,_0x3c6a73,_0x424597;
if(0x0===_0x55317b['length'])return this['_loop'];
if(0x1===_0x55317b['length'])if('boolean'===typeof _0x55317b[0x0])this['_loop']=_0x3c6a73=_0x55317b[0x0];
else return(_0x55317b=this['_soundById'](parseInt(_0x55317b[0x0],0xa)))?_0x55317b['_loop']:!0x1;
else 0x2===_0x55317b['length']&&(_0x3c6a73=_0x55317b[0x0],_0x424597=parseInt(_0x55317b[0x1],0xa));
_0x424597=this['_getSoundIds'](_0x424597);
for(var _0x2476ea=0x0;
_0x2476ea<_0x424597['length'];
_0x2476ea++)if(_0x55317b=this['_soundById'](_0x424597[_0x2476ea]))if(_0x55317b['_loop']=_0x3c6a73,this['_webAudio']&&_0x55317b['_node']&&_0x55317b['_node']['bufferSource']&&(_0x55317b['_node']['bufferSource']['loop']=_0x3c6a73))_0x55317b['_node']['bufferSource']['loopStart']=_0x55317b['_start']||0x0,_0x55317b['_node']['bufferSource']['loopEnd']=_0x55317b['_stop'];
return this;

},'rate':function(){
var _0x106813=this,_0x2ad5d5=arguments,_0x2e1349,_0x49225d;
0x0===_0x2ad5d5['length']?_0x49225d=_0x106813['_sounds'][0x0]['_id']:0x1===_0x2ad5d5['length']?0x0<=_0x106813['_getSoundIds']()['indexOf'](_0x2ad5d5[0x0])?_0x49225d=parseInt(_0x2ad5d5[0x0],0xa):_0x2e1349=parseFloat(_0x2ad5d5[0x0]):0x2===_0x2ad5d5['length']&&(_0x2e1349=parseFloat(_0x2ad5d5[0x0]),_0x49225d=parseInt(_0x2ad5d5[0x1],0xa));
var _0x5481f1;
if('number'===typeof _0x2e1349){
if('loaded'!==_0x106813['_state']||_0x106813['_playLock'])return _0x106813['_queue']['push']({
'event':'rate','action':function(){
_0x106813['rate']['apply'](_0x106813,_0x2ad5d5);

}
}),_0x106813;
'undefined'===typeof _0x49225d&&(_0x106813['_rate']=_0x2e1349);
_0x49225d=_0x106813['_getSoundIds'](_0x49225d);
for(var _0x58b1aa=0x0;
_0x58b1aa<_0x49225d['length'];
_0x58b1aa++)if(_0x5481f1=_0x106813['_soundById'](_0x49225d[_0x58b1aa])){
_0x5481f1['_rateSeek']=_0x106813['seek'](_0x49225d[_0x58b1aa]);
_0x5481f1['_playStart']=_0x106813['_webAudio']?_0x371bb8['ctx']['currentTime']:_0x5481f1['_playStart'];
_0x5481f1['_rate']=_0x2e1349;
_0x106813['_webAudio']&&_0x5481f1['_node']&&_0x5481f1['_node']['bufferSource']?_0x5481f1['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x2e1349,_0x371bb8['ctx']['currentTime']):_0x5481f1['_node']&&(_0x5481f1['_node']['playbackRate']=_0x2e1349);
var _0x565772=_0x106813['seek'](_0x49225d[_0x58b1aa]),_0x565772=0x3e8*((_0x106813['_sprite'][_0x5481f1['_sprite']][0x0]+_0x106813['_sprite'][_0x5481f1['_sprite']][0x1])/0x3e8-_0x565772)/Math['abs'](_0x5481f1['_rate']);
if(_0x106813['_endTimers'][_0x49225d[_0x58b1aa]]||!_0x5481f1['_paused'])_0x106813['_clearTimer'](_0x49225d[_0x58b1aa]),_0x106813['_endTimers'][_0x49225d[_0x58b1aa]]=setTimeout(_0x106813['_ended']['bind'](_0x106813,_0x5481f1),_0x565772);
_0x106813['_emit']('rate',_0x5481f1['_id']);

}
}else return(_0x5481f1=_0x106813['_soundById'](_0x49225d))?_0x5481f1['_rate']:_0x106813['_rate'];
return _0x106813;

},'seek':function(){
var _0x131b41=this,_0xe667c7=arguments,_0x25cf0e,_0x34f123;
0x0===_0xe667c7['length']?_0x34f123=_0x131b41['_sounds'][0x0]['_id']:0x1===_0xe667c7['length']?0x0<=_0x131b41['_getSoundIds']()['indexOf'](_0xe667c7[0x0])?_0x34f123=parseInt(_0xe667c7[0x0],0xa):_0x131b41['_sounds']['length']&&(_0x34f123=_0x131b41['_sounds'][0x0]['_id'],_0x25cf0e=parseFloat(_0xe667c7[0x0])):0x2===_0xe667c7['length']&&(_0x25cf0e=parseFloat(_0xe667c7[0x0]),_0x34f123=parseInt(_0xe667c7[0x1],0xa));
if('undefined'===typeof _0x34f123)return _0x131b41;
if('loaded'!==_0x131b41['_state']||_0x131b41['_playLock'])return _0x131b41['_queue']['push']({
'event':'seek','action':function(){
_0x131b41['seek']['apply'](_0x131b41,_0xe667c7);

}
}),_0x131b41;
var _0x379722=_0x131b41['_soundById'](_0x34f123);
if(_0x379722)if('number'===typeof _0x25cf0e&&0x0<=_0x25cf0e){
var _0x403a49=_0x131b41['playing'](_0x34f123);
_0x403a49&&_0x131b41['pause'](_0x34f123,!0x0);
_0x379722['_seek']=_0x25cf0e;
_0x379722['_ended']=!0x1;
_0x131b41['_clearTimer'](_0x34f123);
!_0x131b41['_webAudio']&&_0x379722['_node']&&(_0x379722['_node']['currentTime']=_0x25cf0e);
var _0x34da75=function(){
_0x131b41['_emit']('seek',_0x34f123);
_0x403a49&&_0x131b41['play'](_0x34f123,!0x0);

};
if(_0x403a49&&!_0x131b41['_webAudio']){
var _0x8f4d18=function(){
_0x131b41['_playLock']?setTimeout(_0x8f4d18,0x0):_0x34da75();

};
setTimeout(_0x8f4d18,0x0);

}else _0x34da75();

}else return _0x131b41['_webAudio']?(_0x25cf0e=_0x131b41['playing'](_0x34f123)?_0x371bb8['ctx']['currentTime']-_0x379722['_playStart']:0x0,_0x379722['_seek']+((_0x379722['_rateSeek']?_0x379722['_rateSeek']-_0x379722['_seek']:0x0)+_0x25cf0e*Math['abs'](_0x379722['_rate']))):_0x379722['_node']['currentTime'];
return _0x131b41;

},'playing':function(_0xefadac){
if('number'===typeof _0xefadac)return(_0xefadac=this['_soundById'](_0xefadac))?!_0xefadac['_paused']:!0x1;
for(_0xefadac=0x0;
_0xefadac<this['_sounds']['length'];
_0xefadac++)if(!this['_sounds'][_0xefadac]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x1d2075){
var _0x3d8a04=this['_duration'];
(_0x1d2075=this['_soundById'](_0x1d2075))&&(_0x3d8a04=this['_sprite'][_0x1d2075['_sprite']][0x1]/0x3e8);
return _0x3d8a04;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x34c7e5=this['_sounds'],_0x117a0a=0x0;
_0x117a0a<_0x34c7e5['length'];
_0x117a0a++)_0x34c7e5[_0x117a0a]['_paused']||this['stop'](_0x34c7e5[_0x117a0a]['_id']),this['_webAudio']||(/MSIE |Trident\//['test'](_0x371bb8['_navigator']&&_0x371bb8['_navigator']['userAgent'])||(_0x34c7e5[_0x117a0a]['_node']['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'),_0x34c7e5[_0x117a0a]['_node']['removeEventListener']('error',_0x34c7e5[_0x117a0a]['_errorFn'],!0x1),_0x34c7e5[_0x117a0a]['_node']['removeEventListener'](_0x371bb8['_canPlayEvent'],_0x34c7e5[_0x117a0a]['_loadFn'],!0x1)),delete _0x34c7e5[_0x117a0a]['_node'],this['_clearTimer'](_0x34c7e5[_0x117a0a]['_id']);
_0x117a0a=_0x371bb8['_howls']['indexOf'](this);
0x0<=_0x117a0a&&_0x371bb8['_howls']['splice'](_0x117a0a,0x1);
_0x34c7e5=!0x0;
for(_0x117a0a=0x0;
_0x117a0a<_0x371bb8['_howls']['length'];
_0x117a0a++)if(_0x371bb8['_howls'][_0x117a0a]['_src']===this['_src']){
_0x34c7e5=!0x1;
break;

}_0x2cea2d&&_0x34c7e5&&delete _0x2cea2d[this['_src']];
_0x371bb8['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x3268fd,_0x5bd5af,_0x43080b,_0x14f50d){
_0x3268fd=this['_on'+_0x3268fd];
'function'===typeof _0x5bd5af&&_0x3268fd['push'](_0x14f50d?{
'id':_0x43080b,'fn':_0x5bd5af,'once':_0x14f50d
}:{
'id':_0x43080b,'fn':_0x5bd5af
});
return this;

},'off':function(_0x514a18,_0x12650e,_0x463035){
var _0x3c6477=this['_on'+_0x514a18],_0x2fa4e2=0x0;
'number'===typeof _0x12650e&&(_0x463035=_0x12650e,_0x12650e=null);
if(_0x12650e||_0x463035)for(_0x2fa4e2=0x0;
_0x2fa4e2<_0x3c6477['length'];
_0x2fa4e2++){
if(_0x514a18=_0x463035===_0x3c6477[_0x2fa4e2]['id'],_0x12650e===_0x3c6477[_0x2fa4e2]['fn']&&_0x514a18||!_0x12650e&&_0x514a18){
_0x3c6477['splice'](_0x2fa4e2,0x1);
break;

}
}else if(_0x514a18)this['_on'+_0x514a18]=[];
else{
_0x12650e=Object['keys'](this);
for(_0x2fa4e2=0x0;
_0x2fa4e2<_0x12650e['length'];
_0x2fa4e2++)0x0===_0x12650e[_0x2fa4e2]['indexOf']('_on')&&Array['isArray'](this[_0x12650e[_0x2fa4e2]])&&(this[_0x12650e[_0x2fa4e2]]=[]);

}return this;

},'once':function(_0x4b78c9,_0x1bab33,_0x28137c){
this['on'](_0x4b78c9,_0x1bab33,_0x28137c,0x1);
return this;

},'_emit':function(_0x301f19,_0xd3d84,_0x5c3b13){
for(var _0x14e6db=this['_on'+_0x301f19],_0x1fc661=_0x14e6db['length']-0x1;
0x0<=_0x1fc661;
_0x1fc661--)if(!_0x14e6db[_0x1fc661]['id']||_0x14e6db[_0x1fc661]['id']===_0xd3d84||'load'===_0x301f19)setTimeout(function(_0x42d956){
_0x42d956['call'](this,_0xd3d84,_0x5c3b13);

}['bind'](this,_0x14e6db[_0x1fc661]['fn']),0x0),_0x14e6db[_0x1fc661]['once']&&this['off'](_0x301f19,_0x14e6db[_0x1fc661]['fn'],_0x14e6db[_0x1fc661]['id']);
this['_loadQueue'](_0x301f19);
return this;

},'_loadQueue':function(_0x4441b7){
if(0x0<this['_queue']['length']){
var _0x547bbc=this['_queue'][0x0];
_0x547bbc['event']===_0x4441b7&&(this['_queue']['shift'](),this['_loadQueue']());
_0x4441b7||_0x547bbc['action']();

}return this;

},'_ended':function(_0x28a63c){
var _0x35bfa4=_0x28a63c['_sprite'];
if(!this['_webAudio']&&_0x28a63c['_node']&&!_0x28a63c['_node']['paused']&&!_0x28a63c['_node']['ended']&&_0x28a63c['_node']['currentTime']<_0x28a63c['_stop'])return setTimeout(this['_ended']['bind'](this,_0x28a63c),0x64),this;
_0x35bfa4=!(!_0x28a63c['_loop']&&!this['_sprite'][_0x35bfa4][0x2]);
this['_emit']('end',_0x28a63c['_id']);
!this['_webAudio']&&_0x35bfa4&&this['stop'](_0x28a63c['_id'],!0x0)['play'](_0x28a63c['_id']);
if(this['_webAudio']&&_0x35bfa4){
this['_emit']('play',_0x28a63c['_id']);
_0x28a63c['_seek']=_0x28a63c['_start']||0x0;
_0x28a63c['_rateSeek']=0x0;
_0x28a63c['_playStart']=_0x371bb8['ctx']['currentTime'];
var _0x1d8e0e=0x3e8*(_0x28a63c['_stop']-_0x28a63c['_start'])/Math['abs'](_0x28a63c['_rate']);
this['_endTimers'][_0x28a63c['_id']]=setTimeout(this['_ended']['bind'](this,_0x28a63c),_0x1d8e0e);

}this['_webAudio']&&!_0x35bfa4&&(_0x28a63c['_paused']=!0x0,_0x28a63c['_ended']=!0x0,_0x28a63c['_seek']=_0x28a63c['_start']||0x0,_0x28a63c['_rateSeek']=0x0,this['_clearTimer'](_0x28a63c['_id']),this['_cleanBuffer'](_0x28a63c['_node']),_0x371bb8['_autoSuspend']());
!this['_webAudio']&&!_0x35bfa4&&this['stop'](_0x28a63c['_id'],!0x0);
return this;

},'_clearTimer':function(_0x3d40ec){
if(this['_endTimers'][_0x3d40ec]){
if('function'!==typeof this['_endTimers'][_0x3d40ec])clearTimeout(this['_endTimers'][_0x3d40ec]);
else{
var _0xc21473=this['_soundById'](_0x3d40ec);
_0xc21473&&_0xc21473['_node']&&_0xc21473['_node']['removeEventListener']('ended',this['_endTimers'][_0x3d40ec],!0x1);

}delete this['_endTimers'][_0x3d40ec];

}return this;

},'_soundById':function(_0xfa1bb3){
for(var _0x85a258=0x0;
_0x85a258<this['_sounds']['length'];
_0x85a258++)if(_0xfa1bb3===this['_sounds'][_0x85a258]['_id'])return this['_sounds'][_0x85a258];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x32d9ff=0x0;
_0x32d9ff<this['_sounds']['length'];
_0x32d9ff++)if(this['_sounds'][_0x32d9ff]['_ended'])return this['_sounds'][_0x32d9ff]['reset']();
return new _0x94cab1(this);

},'_drain':function(){
var _0x1df2ae=this['_pool'],_0x119fcb=0x0,_0x17033d=0x0;
if(!(this['_sounds']['length']<_0x1df2ae)){
for(_0x17033d=0x0;
_0x17033d<this['_sounds']['length'];
_0x17033d++)this['_sounds'][_0x17033d]['_ended']&&_0x119fcb++;
for(_0x17033d=this['_sounds']['length']-0x1;
0x0<=_0x17033d&&!(_0x119fcb<=_0x1df2ae);
_0x17033d--)this['_sounds'][_0x17033d]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x17033d]['_node']&&this['_sounds'][_0x17033d]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x17033d,0x1),_0x119fcb--);

}
},'_getSoundIds':function(_0x1bf399){
if('undefined'===typeof _0x1bf399){
_0x1bf399=[];
for(var _0x1c8fb8=0x0;
_0x1c8fb8<this['_sounds']['length'];
_0x1c8fb8++)_0x1bf399['push'](this['_sounds'][_0x1c8fb8]['_id']);
return _0x1bf399;

}return[_0x1bf399];

},'_refreshBuffer':function(_0x29e05d){
_0x29e05d['_node']['bufferSource']=_0x371bb8['ctx']['createBufferSource']();
_0x29e05d['_node']['bufferSource']['buffer']=_0x2cea2d[this['_src']];
_0x29e05d['_panner']?_0x29e05d['_node']['bufferSource']['connect'](_0x29e05d['_panner']):_0x29e05d['_node']['bufferSource']['connect'](_0x29e05d['_node']);
if(_0x29e05d['_node']['bufferSource']['loop']=_0x29e05d['_loop'])_0x29e05d['_node']['bufferSource']['loopStart']=_0x29e05d['_start']||0x0,_0x29e05d['_node']['bufferSource']['loopEnd']=_0x29e05d['_stop']||0x0;
_0x29e05d['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x29e05d['_rate'],_0x371bb8['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0xe888e9){
if(_0x371bb8['_scratchBuffer']&&_0xe888e9['bufferSource']){
_0xe888e9['bufferSource']['onended']=null;
_0xe888e9['bufferSource']['disconnect'](0x0);
try{
_0xe888e9['bufferSource']['buffer']=_0x371bb8['_scratchBuffer'];

}catch(_0x787a7d){

}
}_0xe888e9['bufferSource']=null;
return this;

}
};
var _0x94cab1=function(_0x293eb9){
this['_parent']=_0x293eb9;
this['init']();

};
_0x94cab1['prototype']={
'init':function(){
var _0x558e7a=this['_parent'];
this['_muted']=_0x558e7a['_muted'];
this['_loop']=_0x558e7a['_loop'];
this['_volume']=_0x558e7a['_volume'];
this['_rate']=_0x558e7a['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x371bb8['_counter'];
_0x558e7a['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x376a39=this['_parent'],_0x21f3a3=_0x371bb8['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x376a39['_webAudio']?(this['_node']='undefined'===typeof _0x371bb8['ctx']['createGain']?_0x371bb8['ctx']['createGainNode']():_0x371bb8['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x21f3a3,_0x371bb8['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x371bb8['masterGain'])):(this['_node']=new Audio(),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x371bb8['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x376a39['_src'],this['_node']['preload']='auto',this['_node']['volume']=_0x21f3a3*_0x371bb8['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x5a6f77=this['_parent'];
this['_muted']=_0x5a6f77['_muted'];
this['_loop']=_0x5a6f77['_loop'];
this['_volume']=_0x5a6f77['_volume'];
this['_rate']=_0x5a6f77['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x371bb8['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x563376=this['_parent'];
_0x563376['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x563376['_sprite'])['length']&&(_0x563376['_sprite']={
'__default':[0x0,0x3e8*_0x563376['_duration']]
});
'loaded'!==_0x563376['_state']&&(_0x563376['_state']='loaded',_0x563376['_emit']('load'),_0x563376['_loadQueue']());
this['_node']['removeEventListener'](_0x371bb8['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x2cea2d={

},_0x23b820=function(_0x2e8174,_0x19255b){
var _0x6637de=function(){
_0x19255b['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x49b555=function(_0x15b95c){
_0x15b95c&&0x0<_0x19255b['_sounds']['length']?(_0x2cea2d[_0x19255b['_src']]=_0x15b95c,_0x42ff22(_0x19255b,_0x15b95c)):_0x6637de();

};
'undefined'!==typeof Promise&&0x1===_0x371bb8['ctx']['decodeAudioData']['length']?_0x371bb8['ctx']['decodeAudioData'](_0x2e8174)['then'](_0x49b555)['catch'](_0x6637de):_0x371bb8['ctx']['decodeAudioData'](_0x2e8174,_0x49b555,_0x6637de);

},_0x42ff22=function(_0x17da63,_0x3e408e){
_0x3e408e&&!_0x17da63['_duration']&&(_0x17da63['_duration']=_0x3e408e['duration']);
0x0===Object['keys'](_0x17da63['_sprite'])['length']&&(_0x17da63['_sprite']={
'__default':[0x0,0x3e8*_0x17da63['_duration']]
});
'loaded'!==_0x17da63['_state']&&(_0x17da63['_state']='loaded',_0x17da63['_emit']('load'),_0x17da63['_loadQueue']());

},_0x5620cc=function(){
try{
'undefined'!==typeof AudioContext?_0x371bb8['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x371bb8['ctx']=new webkitAudioContext():_0x371bb8['usingWebAudio']=!0x1;

}catch(_0x5183dc){
_0x371bb8['usingWebAudio']=!0x1;

}_0x371bb8['ctx']||(_0x371bb8['usingWebAudio']=!0x1);
var _0x5b3c11=/iP(hone|od|ad)/['test'](_0x371bb8['_navigator']&&_0x371bb8['_navigator']['platform']),_0x3fc85d=_0x371bb8['_navigator']&&_0x371bb8['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x3fc85d=_0x3fc85d?parseInt(_0x3fc85d[0x1],0xa):null;
if(_0x5b3c11&&_0x3fc85d&&0x9>_0x3fc85d&&(_0x5b3c11=/safari/['test'](_0x371bb8['_navigator']&&_0x371bb8['_navigator']['userAgent']['toLowerCase']()),_0x371bb8['_navigator']&&_0x371bb8['_navigator']['standalone']&&!_0x5b3c11||_0x371bb8['_navigator']&&!_0x371bb8['_navigator']['standalone']&&!_0x5b3c11))_0x371bb8['usingWebAudio']=!0x1;
_0x371bb8['usingWebAudio']&&(_0x371bb8['masterGain']='undefined'===typeof _0x371bb8['ctx']['createGain']?_0x371bb8['ctx']['createGainNode']():_0x371bb8['ctx']['createGain'](),_0x371bb8['masterGain']['gain']['setValueAtTime'](_0x371bb8['_muted']?0x0:0x1,_0x371bb8['ctx']['currentTime']),_0x371bb8['masterGain']['connect'](_0x371bb8['ctx']['destination']));
_0x371bb8['_setup']();

};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x371bb8,'Howl':_0x28a6c4
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x371bb8,exports['Howl']=_0x28a6c4);
'undefined'!==typeof window?(window['HowlerGlobal']=_0x46a644,window['Howler']=_0x371bb8,window['Howl']=_0x28a6c4,window['Sound']=_0x94cab1):'undefined'!==typeof global&&(global['HowlerGlobal']=_0x46a644,global['Howler']=_0x371bb8,global['Howl']=_0x28a6c4,global['Sound']=_0x94cab1);

}());
(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x342f1e){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x43380f=this['_howls']['length']-0x1;
0x0<=_0x43380f;
_0x43380f--)this['_howls'][_0x43380f]['stereo'](_0x342f1e);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x37ff4f,_0x45fec8,_0x3f950d){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x45fec8='number'!==typeof _0x45fec8?this['_pos'][0x1]:_0x45fec8;
_0x3f950d='number'!==typeof _0x3f950d?this['_pos'][0x2]:_0x3f950d;
if('number'===typeof _0x37ff4f)this['_pos']=[_0x37ff4f,_0x45fec8,_0x3f950d],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x26255d,_0x3fd52e,_0x5c3eb0,_0x19ad34,_0x2c541f,_0x45dc88){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x11510d=this['_orientation'];
_0x3fd52e='number'!==typeof _0x3fd52e?_0x11510d[0x1]:_0x3fd52e;
_0x5c3eb0='number'!==typeof _0x5c3eb0?_0x11510d[0x2]:_0x5c3eb0;
_0x19ad34='number'!==typeof _0x19ad34?_0x11510d[0x3]:_0x19ad34;
_0x2c541f='number'!==typeof _0x2c541f?_0x11510d[0x4]:_0x2c541f;
_0x45dc88='number'!==typeof _0x45dc88?_0x11510d[0x5]:_0x45dc88;
if('number'===typeof _0x26255d)this['_orientation']=[_0x26255d,_0x3fd52e,_0x5c3eb0,_0x19ad34,_0x2c541f,_0x45dc88],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x26255d,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x3fd52e,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x5c3eb0,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x26255d,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x3fd52e,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x5c3eb0,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x26255d,_0x3fd52e,_0x5c3eb0,_0x19ad34,_0x2c541f,_0x45dc88);
else return _0x11510d;
return this;

};
var _0x5c99d5=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x5a76af){
this['_orientation']=_0x5a76af['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x5a76af['stereo']||null;
this['_pos']=_0x5a76af['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x5a76af['coneInnerAngle']?_0x5a76af['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x5a76af['coneOuterAngle']?_0x5a76af['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x5a76af['coneOuterGain']?_0x5a76af['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x5a76af['distanceModel']?_0x5a76af['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x5a76af['maxDistance']?_0x5a76af['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x5a76af['panningModel']?_0x5a76af['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x5a76af['refDistance']?_0x5a76af['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x5a76af['rolloffFactor']?_0x5a76af['rolloffFactor']:0x1
};
this['_onstereo']=_0x5a76af['onstereo']?[{
'fn':_0x5a76af['onstereo']
}]:[];
this['_onpos']=_0x5a76af['onpos']?[{
'fn':_0x5a76af['onpos']
}]:[];
this['_onorientation']=_0x5a76af['onorientation']?[{
'fn':_0x5a76af['onorientation']
}]:[];
return _0x5c99d5['call'](this,_0x5a76af);

};
Howl['prototype']['stereo']=function(_0x1fad28,_0x52d913){
var _0x4a3c29=this;
if(!_0x4a3c29['_webAudio'])return _0x4a3c29;
if('loaded'!==_0x4a3c29['_state'])return _0x4a3c29['_queue']['push']({
'event':'stereo','action':function(){
_0x4a3c29['stereo'](_0x1fad28,_0x52d913);

}
}),_0x4a3c29;
var _0x272694='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x52d913)if('number'===typeof _0x1fad28)_0x4a3c29['_stereo']=_0x1fad28,_0x4a3c29['_pos']=[_0x1fad28,0x0,0x0];
else return _0x4a3c29['_stereo'];
for(var _0x829e9a=_0x4a3c29['_getSoundIds'](_0x52d913),_0x222a4b=0x0;
_0x222a4b<_0x829e9a['length'];
_0x222a4b++){
var _0x506596=_0x4a3c29['_soundById'](_0x829e9a[_0x222a4b]);
if(_0x506596)if('number'===typeof _0x1fad28)_0x506596['_stereo']=_0x1fad28,_0x506596['_pos']=[_0x1fad28,0x0,0x0],_0x506596['_node']&&(_0x506596['_pannerAttr']['panningModel']='equalpower',(!_0x506596['_panner']||!_0x506596['_panner']['pan'])&&_0x5b7409(_0x506596,_0x272694),'spatial'===_0x272694?'undefined'!==typeof _0x506596['_panner']['positionX']?(_0x506596['_panner']['positionX']['setValueAtTime'](_0x1fad28,Howler['ctx']['currentTime']),_0x506596['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x506596['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x506596['_panner']['setPosition'](_0x1fad28,0x0,0x0):_0x506596['_panner']['pan']['setValueAtTime'](_0x1fad28,Howler['ctx']['currentTime'])),_0x4a3c29['_emit']('stereo',_0x506596['_id']);
else return _0x506596['_stereo'];

}return _0x4a3c29;

};
Howl['prototype']['pos']=function(_0x4456f4,_0x48aa12,_0x13440a,_0xdf51a8){
var _0x570d53=this;
if(!_0x570d53['_webAudio'])return _0x570d53;
if('loaded'!==_0x570d53['_state'])return _0x570d53['_queue']['push']({
'event':'pos','action':function(){
_0x570d53['pos'](_0x4456f4,_0x48aa12,_0x13440a,_0xdf51a8);

}
}),_0x570d53;
_0x48aa12='number'!==typeof _0x48aa12?0x0:_0x48aa12;
_0x13440a='number'!==typeof _0x13440a?-0.5:_0x13440a;
if('undefined'===typeof _0xdf51a8)if('number'===typeof _0x4456f4)_0x570d53['_pos']=[_0x4456f4,_0x48aa12,_0x13440a];
else return _0x570d53['_pos'];
for(var _0x4b8b9e=_0x570d53['_getSoundIds'](_0xdf51a8),_0x454769=0x0;
_0x454769<_0x4b8b9e['length'];
_0x454769++){
var _0x49a3e8=_0x570d53['_soundById'](_0x4b8b9e[_0x454769]);
if(_0x49a3e8)if('number'===typeof _0x4456f4)_0x49a3e8['_pos']=[_0x4456f4,_0x48aa12,_0x13440a],_0x49a3e8['_node']&&((!_0x49a3e8['_panner']||_0x49a3e8['_panner']['pan'])&&_0x5b7409(_0x49a3e8,'spatial'),'undefined'!==typeof _0x49a3e8['_panner']['positionX']?(_0x49a3e8['_panner']['positionX']['setValueAtTime'](_0x4456f4,Howler['ctx']['currentTime']),_0x49a3e8['_panner']['positionY']['setValueAtTime'](_0x48aa12,Howler['ctx']['currentTime']),_0x49a3e8['_panner']['positionZ']['setValueAtTime'](_0x13440a,Howler['ctx']['currentTime'])):_0x49a3e8['_panner']['setOrientation'](_0x4456f4,_0x48aa12,_0x13440a)),_0x570d53['_emit']('pos',_0x49a3e8['_id']);
else return _0x49a3e8['_pos'];

}return _0x570d53;

};
Howl['prototype']['orientation']=function(_0x22eca7,_0x12bcce,_0x417f3c,_0x2c012d){
var _0x583848=this;
if(!_0x583848['_webAudio'])return _0x583848;
if('loaded'!==_0x583848['_state'])return _0x583848['_queue']['push']({
'event':'orientation','action':function(){
_0x583848['orientation'](_0x22eca7,_0x12bcce,_0x417f3c,_0x2c012d);

}
}),_0x583848;
_0x12bcce='number'!==typeof _0x12bcce?_0x583848['_orientation'][0x1]:_0x12bcce;
_0x417f3c='number'!==typeof _0x417f3c?_0x583848['_orientation'][0x2]:_0x417f3c;
if('undefined'===typeof _0x2c012d)if('number'===typeof _0x22eca7)_0x583848['_orientation']=[_0x22eca7,_0x12bcce,_0x417f3c];
else return _0x583848['_orientation'];
for(var _0x7df1a8=_0x583848['_getSoundIds'](_0x2c012d),_0x817af7=0x0;
_0x817af7<_0x7df1a8['length'];
_0x817af7++){
var _0x53bcbd=_0x583848['_soundById'](_0x7df1a8[_0x817af7]);
if(_0x53bcbd)if('number'===typeof _0x22eca7)_0x53bcbd['_orientation']=[_0x22eca7,_0x12bcce,_0x417f3c],_0x53bcbd['_node']&&(_0x53bcbd['_panner']||(_0x53bcbd['_pos']||(_0x53bcbd['_pos']=_0x583848['_pos']||[0x0,0x0,-0.5]),_0x5b7409(_0x53bcbd,'spatial')),'undefined'!==typeof _0x53bcbd['_panner']['orientationX']?(_0x53bcbd['_panner']['orientationX']['setValueAtTime'](_0x22eca7,Howler['ctx']['currentTime']),_0x53bcbd['_panner']['orientationY']['setValueAtTime'](_0x12bcce,Howler['ctx']['currentTime']),_0x53bcbd['_panner']['orientationZ']['setValueAtTime'](_0x417f3c,Howler['ctx']['currentTime'])):_0x53bcbd['_panner']['setOrientation'](_0x22eca7,_0x12bcce,_0x417f3c)),_0x583848['_emit']('orientation',_0x53bcbd['_id']);
else return _0x53bcbd['_orientation'];

}return _0x583848;

};
Howl['prototype']['pannerAttr']=function(){
var _0x98a273=arguments,_0x4a16ea,_0x4fef00;
if(!this['_webAudio'])return this;
if(0x0===_0x98a273['length'])return this['_pannerAttr'];
if(0x1===_0x98a273['length'])if('object'===typeof _0x98a273[0x0])_0x4a16ea=_0x98a273[0x0],'undefined'===typeof _0x4fef00&&(_0x4a16ea['pannerAttr']||(_0x4a16ea['pannerAttr']={
'coneInnerAngle':_0x4a16ea['coneInnerAngle'],'coneOuterAngle':_0x4a16ea['coneOuterAngle'],'coneOuterGain':_0x4a16ea['coneOuterGain'],'distanceModel':_0x4a16ea['distanceModel'],'maxDistance':_0x4a16ea['maxDistance'],'refDistance':_0x4a16ea['refDistance'],'rolloffFactor':_0x4a16ea['rolloffFactor'],'panningModel':_0x4a16ea['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x4a16ea['pannerAttr']['coneInnerAngle']?_0x4a16ea['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x4a16ea['pannerAttr']['coneOuterAngle']?_0x4a16ea['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x4a16ea['pannerAttr']['coneOuterGain']?_0x4a16ea['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x4a16ea['pannerAttr']['distanceModel']?_0x4a16ea['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x4a16ea['pannerAttr']['maxDistance']?_0x4a16ea['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x4a16ea['pannerAttr']['refDistance']?_0x4a16ea['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x4a16ea['pannerAttr']['rolloffFactor']?_0x4a16ea['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x4a16ea['pannerAttr']['panningModel']?_0x4a16ea['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x98a273=this['_soundById'](parseInt(_0x98a273[0x0],0xa)))?_0x98a273['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x98a273['length']&&(_0x4a16ea=_0x98a273[0x0],_0x4fef00=parseInt(_0x98a273[0x1],0xa));
_0x4fef00=this['_getSoundIds'](_0x4fef00);
for(var _0x1eedd2=0x0;
_0x1eedd2<_0x4fef00['length'];
_0x1eedd2++)if(_0x98a273=this['_soundById'](_0x4fef00[_0x1eedd2])){
var _0x47c187=_0x98a273['_pannerAttr'],_0x47c187={
'coneInnerAngle':'undefined'!==typeof _0x4a16ea['coneInnerAngle']?_0x4a16ea['coneInnerAngle']:_0x47c187['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x4a16ea['coneOuterAngle']?_0x4a16ea['coneOuterAngle']:_0x47c187['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x4a16ea['coneOuterGain']?_0x4a16ea['coneOuterGain']:_0x47c187['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x4a16ea['distanceModel']?_0x4a16ea['distanceModel']:_0x47c187['distanceModel'],'maxDistance':'undefined'!==typeof _0x4a16ea['maxDistance']?_0x4a16ea['maxDistance']:_0x47c187['maxDistance'],'refDistance':'undefined'!==typeof _0x4a16ea['refDistance']?_0x4a16ea['refDistance']:_0x47c187['refDistance'],'rolloffFactor':'undefined'!==typeof _0x4a16ea['rolloffFactor']?_0x4a16ea['rolloffFactor']:_0x47c187['rolloffFactor'],'panningModel':'undefined'!==typeof _0x4a16ea['panningModel']?_0x4a16ea['panningModel']:_0x47c187['panningModel']
},_0x76639a=_0x98a273['_panner'];
_0x76639a?(_0x76639a['coneInnerAngle']=_0x47c187['coneInnerAngle'],_0x76639a['coneOuterAngle']=_0x47c187['coneOuterAngle'],_0x76639a['coneOuterGain']=_0x47c187['coneOuterGain'],_0x76639a['distanceModel']=_0x47c187['distanceModel'],_0x76639a['maxDistance']=_0x47c187['maxDistance'],_0x76639a['refDistance']=_0x47c187['refDistance'],_0x76639a['rolloffFactor']=_0x47c187['rolloffFactor'],_0x76639a['panningModel']=_0x47c187['panningModel']):(_0x98a273['_pos']||(_0x98a273['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x5b7409(_0x98a273,'spatial'));

}return this;

};
var _0x27592a=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x2fd26e=this['_parent'];
this['_orientation']=_0x2fd26e['_orientation'];
this['_stereo']=_0x2fd26e['_stereo'];
this['_pos']=_0x2fd26e['_pos'];
this['_pannerAttr']=_0x2fd26e['_pannerAttr'];
_0x27592a['call'](this);
this['_stereo']?_0x2fd26e['stereo'](this['_stereo']):this['_pos']&&_0x2fd26e['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0xec6bc7=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0xc3c106=this['_parent'];
this['_orientation']=_0xc3c106['_orientation'];
this['_stereo']=_0xc3c106['_stereo'];
this['_pos']=_0xc3c106['_pos'];
this['_pannerAttr']=_0xc3c106['_pannerAttr'];
this['_stereo']?_0xc3c106['stereo'](this['_stereo']):this['_pos']?_0xc3c106['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0xc3c106['_refreshBuffer'](this));
return _0xec6bc7['call'](this);

};
var _0x5b7409=function(_0x3a8b79,_0x51c0f0){
'spatial'===(_0x51c0f0||'spatial')?(_0x3a8b79['_panner']=Howler['ctx']['createPanner'](),_0x3a8b79['_panner']['coneInnerAngle']=_0x3a8b79['_pannerAttr']['coneInnerAngle'],_0x3a8b79['_panner']['coneOuterAngle']=_0x3a8b79['_pannerAttr']['coneOuterAngle'],_0x3a8b79['_panner']['coneOuterGain']=_0x3a8b79['_pannerAttr']['coneOuterGain'],_0x3a8b79['_panner']['distanceModel']=_0x3a8b79['_pannerAttr']['distanceModel'],_0x3a8b79['_panner']['maxDistance']=_0x3a8b79['_pannerAttr']['maxDistance'],_0x3a8b79['_panner']['refDistance']=_0x3a8b79['_pannerAttr']['refDistance'],_0x3a8b79['_panner']['rolloffFactor']=_0x3a8b79['_pannerAttr']['rolloffFactor'],_0x3a8b79['_panner']['panningModel']=_0x3a8b79['_pannerAttr']['panningModel'],'undefined'!==typeof _0x3a8b79['_panner']['positionX']?(_0x3a8b79['_panner']['positionX']['setValueAtTime'](_0x3a8b79['_pos'][0x0],Howler['ctx']['currentTime']),_0x3a8b79['_panner']['positionY']['setValueAtTime'](_0x3a8b79['_pos'][0x1],Howler['ctx']['currentTime']),_0x3a8b79['_panner']['positionZ']['setValueAtTime'](_0x3a8b79['_pos'][0x2],Howler['ctx']['currentTime'])):_0x3a8b79['_panner']['setPosition'](_0x3a8b79['_pos'][0x0],_0x3a8b79['_pos'][0x1],_0x3a8b79['_pos'][0x2]),'undefined'!==typeof _0x3a8b79['_panner']['orientationX']?(_0x3a8b79['_panner']['orientationX']['setValueAtTime'](_0x3a8b79['_orientation'][0x0],Howler['ctx']['currentTime']),_0x3a8b79['_panner']['orientationY']['setValueAtTime'](_0x3a8b79['_orientation'][0x1],Howler['ctx']['currentTime']),_0x3a8b79['_panner']['orientationZ']['setValueAtTime'](_0x3a8b79['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x3a8b79['_panner']['setOrientation'](_0x3a8b79['_orientation'][0x0],_0x3a8b79['_orientation'][0x1],_0x3a8b79['_orientation'][0x2])):(_0x3a8b79['_panner']=Howler['ctx']['createStereoPanner'](),_0x3a8b79['_panner']['pan']['setValueAtTime'](_0x3a8b79['_stereo'],Howler['ctx']['currentTime']));
_0x3a8b79['_panner']['connect'](_0x3a8b79['_node']);
_0x3a8b79['_paused']||_0x3a8b79['_parent']['pause'](_0x3a8b79['_id'],!0x0)['play'](_0x3a8b79['_id'],!0x0);

};

}());
(function(_0x469008){
var _0x56eb0d=function(){
var _0x47831b=!![];
return function(_0x5bd754,_0x51f500){
var _0x570857=_0x47831b?function(){
if(_0x51f500){
var _0x207949=_0x51f500['apply'](_0x5bd754,arguments);
_0x51f500=null;
return _0x207949;

}
}:function(){

};
_0x47831b=![];
return _0x570857;

};

}();
var _0x30589a=_0x56eb0d(this,function(){
var _0x48e11b=function(){

};
var _0x4f32e7;
try{
var _0x366b67=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x4f32e7=_0x366b67();

}catch(_0x2f8bef){
_0x4f32e7=window;

}if(!_0x4f32e7['console']){
_0x4f32e7['console']=function(_0x5b6036){
var _0x1dc912={

};
_0x1dc912['log']=_0x5b6036;
_0x1dc912['warn']=_0x5b6036;
_0x1dc912['debug']=_0x5b6036;
_0x1dc912['info']=_0x5b6036;
_0x1dc912['error']=_0x5b6036;
_0x1dc912['exception']=_0x5b6036;
_0x1dc912['table']=_0x5b6036;
_0x1dc912['trace']=_0x5b6036;
return _0x1dc912;

}(_0x48e11b);

}else{
_0x4f32e7['console']['log']=_0x48e11b;
_0x4f32e7['console']['warn']=_0x48e11b;
_0x4f32e7['console']['debug']=_0x48e11b;
_0x4f32e7['console']['info']=_0x48e11b;
_0x4f32e7['console']['error']=_0x48e11b;
_0x4f32e7['console']['exception']=_0x48e11b;
_0x4f32e7['console']['table']=_0x48e11b;
_0x4f32e7['console']['trace']=_0x48e11b;

}
});
_0x30589a();
Number['prototype']['map']=function(_0x312c32,_0x1dd0c5,_0x686ee7,_0x46bec5){
return _0x686ee7+(_0x46bec5-_0x686ee7)*((this-_0x312c32)/(_0x1dd0c5-_0x312c32));

};
Number['prototype']['limit']=function(_0x150c09,_0x51270a){
return Math['min'](_0x51270a,Math['max'](_0x150c09,this));

};
Number['prototype']['round']=function(_0x4f4989){
_0x4f4989=Math['pow'](0xa,_0x4f4989||0x0);
return Math['round'](this*_0x4f4989)/_0x4f4989;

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
Array['prototype']['erase']=function(_0x265d70){
for(var _0x4f6b7a=this['length'];
_0x4f6b7a--;
)this[_0x4f6b7a]===_0x265d70&&this['splice'](_0x4f6b7a,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x4b4871){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x50aecc=Array['prototype']['slice']['call'](arguments,0x1),_0x21a8af=this,_0x10e33b=function(){

},_0x4c39d7=function(){
return _0x21a8af['apply'](this instanceof _0x10e33b&&_0x4b4871?this:_0x4b4871,_0x50aecc['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x10e33b['prototype']=this['prototype'];
_0x4c39d7['prototype']=new _0x10e33b();
return _0x4c39d7;

};
_0x469008['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x469008,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x469008['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0xecf1e){
return'#'==_0xecf1e['charAt'](0x0)?document['getElementById'](_0xecf1e['substr'](0x1)):document['getElementsByTagName'](_0xecf1e);

},'$new':function(_0x44b72c){
return document['createElement'](_0x44b72c);

},'copy':function(_0x40369b){
if(!_0x40369b||'object'!=typeof _0x40369b||_0x40369b instanceof HTMLElement||_0x40369b instanceof ig['Class'])return _0x40369b;
if(_0x40369b instanceof Array)for(var _0x1ad5ce=[],_0x32c34a=0x0,_0x21221b=_0x40369b['length'];
_0x32c34a<_0x21221b;
_0x32c34a++)_0x1ad5ce[_0x32c34a]=ig['copy'](_0x40369b[_0x32c34a]);
else for(_0x32c34a in(_0x1ad5ce={

},_0x40369b))_0x1ad5ce[_0x32c34a]=ig['copy'](_0x40369b[_0x32c34a]);
return _0x1ad5ce;

},'merge':function(_0x38d31d,_0x2900f4){
for(var _0x3a1f55 in _0x2900f4){
var _0xf3f7cc=_0x2900f4[_0x3a1f55];
if('object'!=typeof _0xf3f7cc||_0xf3f7cc instanceof HTMLElement||_0xf3f7cc instanceof ig['Class']||null===_0xf3f7cc)_0x38d31d[_0x3a1f55]=_0xf3f7cc;
else{
if(!_0x38d31d[_0x3a1f55]||'object'!=typeof _0x38d31d[_0x3a1f55])_0x38d31d[_0x3a1f55]=_0xf3f7cc instanceof Array?[]:{

};
ig['merge'](_0x38d31d[_0x3a1f55],_0xf3f7cc);

}
}return _0x38d31d;

},'ksort':function(_0x3bf6bc){
if(!_0x3bf6bc||'object'!=typeof _0x3bf6bc)return[];
var _0xbde807=[],_0x2bcf7d=[],_0x83e507;
for(_0x83e507 in _0x3bf6bc)_0xbde807['push'](_0x83e507);
_0xbde807['sort']();
for(_0x83e507=0x0;
_0x83e507<_0xbde807['length'];
_0x83e507++)_0x2bcf7d['push'](_0x3bf6bc[_0xbde807[_0x83e507]]);
return _0x2bcf7d;

},'setVendorAttribute':function(_0x274c60,_0x37e5f4,_0x55862b){
var _0x145dec=_0x37e5f4['charAt'](0x0)['toUpperCase']()+_0x37e5f4['substr'](0x1);
_0x274c60[_0x37e5f4]='undefined'!==typeof _0x274c60['imageSmoothingEnabled']?_0x274c60['ms'+_0x145dec]=_0x274c60['moz'+_0x145dec]=_0x274c60['o'+_0x145dec]=_0x55862b:_0x274c60['ms'+_0x145dec]=_0x274c60['moz'+_0x145dec]=_0x274c60['webkit'+_0x145dec]=_0x274c60['o'+_0x145dec]=_0x55862b;

},'getVendorAttribute':function(_0xc6d1cc,_0x15f735){
var _0x2720e0=_0x15f735['charAt'](0x0)['toUpperCase']()+_0x15f735['substr'](0x1);
return'undefined'!==typeof _0xc6d1cc['imageSmoothingEnabled']?_0xc6d1cc[_0x15f735]||_0xc6d1cc['ms'+_0x2720e0]||_0xc6d1cc['moz'+_0x2720e0]||_0xc6d1cc['o'+_0x2720e0]:_0xc6d1cc[_0x15f735]||_0xc6d1cc['ms'+_0x2720e0]||_0xc6d1cc['moz'+_0x2720e0]||_0xc6d1cc['webkit'+_0x2720e0]||_0xc6d1cc['o'+_0x2720e0];

},'normalizeVendorAttribute':function(_0x505deb,_0x1a1aa9){
var _0x1072ac=ig['getVendorAttribute'](_0x505deb,_0x1a1aa9);
!_0x505deb[_0x1a1aa9]&&_0x1072ac&&(_0x505deb[_0x1a1aa9]=_0x1072ac);

},'getImagePixels':function(_0x113082,_0x1c8f2a,_0x11ef38,_0x1ba8b1,_0xf0da1c){
var _0x53d770=ig['$new']('canvas');
_0x53d770['width']=_0x113082['width'];
_0x53d770['height']=_0x113082['height'];
var _0x23c679=_0x53d770['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x53d770,_0x23c679);
var _0x5acb8b=ig['getVendorAttribute'](_0x23c679,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x23c679,'getImageDataHD');
var _0x27ae59=_0x113082['width']/_0x5acb8b,_0x5ed7d0=_0x113082['height']/_0x5acb8b;
_0x53d770['width']=Math['ceil'](_0x27ae59);
_0x53d770['height']=Math['ceil'](_0x5ed7d0);
_0x23c679['drawImage'](_0x113082,0x0,0x0,_0x27ae59,_0x5ed7d0);
return 0x1===_0x5acb8b?_0x23c679['getImageData'](_0x1c8f2a,_0x11ef38,_0x1ba8b1,_0xf0da1c):_0x23c679['getImageDataHD'](_0x1c8f2a,_0x11ef38,_0x1ba8b1,_0xf0da1c);

},'module':function(_0x37a183){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x37a183]&&ig['modules'][_0x37a183]['body'])throw'Module\x20\x27'+_0x37a183+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x37a183,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x37a183]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x4ec886){
ig['_current']['body']=_0x4ec886;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x34ded9){
ig['resources']['push'](_0x34ded9);

},'setNocache':function(_0x4c8112){
ig['nocache']=_0x4c8112?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x3219b8,_0xc535){
ig['modules'][_0x3219b8]={
'name':_0x3219b8,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x16a430=ig['prefix']+ig['lib']+_0x3219b8['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x5aa8c1=ig['$new']('script');
_0x5aa8c1['type']='text/javascript';
_0x5aa8c1['src']=_0x16a430;
_0x5aa8c1['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x5aa8c1['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x3219b8+'\x20at\x20'+_0x16a430+'\x20required\x20from\x20'+_0xc535;

};
ig['$']('head')[0x0]['appendChild'](_0x5aa8c1);

},'_execModules':function(){
for(var _0x5b7213=!0x1,_0x5a5605=0x0;
_0x5a5605<ig['_loadQueue']['length'];
_0x5a5605++){
for(var _0x34d9e4=ig['_loadQueue'][_0x5a5605],_0x176036=!0x0,_0x2c29b1=0x0;
_0x2c29b1<_0x34d9e4['requires']['length'];
_0x2c29b1++){
var _0x50b6cc=_0x34d9e4['requires'][_0x2c29b1];
ig['modules'][_0x50b6cc]?ig['modules'][_0x50b6cc]['loaded']||(_0x176036=!0x1):(_0x176036=!0x1,ig['_loadScript'](_0x50b6cc,_0x34d9e4['name']));

}_0x176036&&_0x34d9e4['body']&&(ig['_loadQueue']['splice'](_0x5a5605,0x1),_0x34d9e4['loaded']=!0x0,_0x34d9e4['body'](),_0x5b7213=!0x0,_0x5a5605--);

}if(_0x5b7213)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x5b7213=[];
for(_0x5a5605=0x0;
_0x5a5605<ig['_loadQueue']['length'];
_0x5a5605++){
_0x176036=[];
_0x50b6cc=ig['_loadQueue'][_0x5a5605]['requires'];
for(_0x2c29b1=0x0;
_0x2c29b1<_0x50b6cc['length'];
_0x2c29b1++)_0x34d9e4=ig['modules'][_0x50b6cc[_0x2c29b1]],(!_0x34d9e4||!_0x34d9e4['loaded'])&&_0x176036['push'](_0x50b6cc[_0x2c29b1]);
_0x5b7213['push'](ig['_loadQueue'][_0x5a5605]['name']+'\x20(requires:\x20'+_0x176036['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x5b7213['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x469008['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x469008['innerWidth'],'height':_0x469008['innerHeight']
};
ig['ua']['screen']={
'width':_0x469008['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x469008['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x469008||_0x469008['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x469008['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x469008,'requestAnimationFrame');
if(_0x469008['requestAnimationFrame']){
var _0x5b21d1=0x1,_0x3b0560={

};
_0x469008['ig']['setAnimation']=function(_0x5c5774,_0x5dfb36){
var _0x1aafe7=_0x5b21d1++;
_0x3b0560[_0x1aafe7]=!0x0;
var _0x424677=function(){
_0x3b0560[_0x1aafe7]&&(_0x469008['requestAnimationFrame'](_0x424677,_0x5dfb36),_0x5c5774());

};
_0x469008['requestAnimationFrame'](_0x424677,_0x5dfb36);
return _0x1aafe7;

};
_0x469008['ig']['clearAnimation']=function(_0x7ac9c4){
delete _0x3b0560[_0x7ac9c4];

};

}else _0x469008['ig']['setAnimation']=function(_0x2910f3){
return _0x469008['setInterval'](_0x2910f3,0x3e8/0x3c);

},_0x469008['ig']['clearAnimation']=function(_0x336fd2){
_0x469008['clearInterval'](_0x336fd2);

};
var _0x3b37cf=!0x1,_0x565df1=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x48e945=0x0;
_0x469008['ig']['Class']=function(){

};
var _0x1b84fa=function(_0x2b2f3b){
var _0x358b22=this['prototype'],_0x348fe7={

},_0x2901ce;
for(_0x2901ce in _0x2b2f3b)'function'==typeof _0x2b2f3b[_0x2901ce]&&'function'==typeof _0x358b22[_0x2901ce]&&_0x565df1['test'](_0x2b2f3b[_0x2901ce])?(_0x348fe7[_0x2901ce]=_0x358b22[_0x2901ce],_0x358b22[_0x2901ce]=function(_0x5a199b,_0x3ed473){
return function(){
var _0x41f2ca=this['parent'];
this['parent']=_0x348fe7[_0x5a199b];
var _0x2b7f00=_0x3ed473['apply'](this,arguments);
this['parent']=_0x41f2ca;
return _0x2b7f00;

};

}(_0x2901ce,_0x2b2f3b[_0x2901ce])):_0x358b22[_0x2901ce]=_0x2b2f3b[_0x2901ce];

};
_0x469008['ig']['Class']['extend']=function(_0x55204d){
function _0x22a260(){
if(!_0x3b37cf){
if(this['staticInstantiate']){
var _0x11906e=this['staticInstantiate']['apply'](this,arguments);
if(_0x11906e)return _0x11906e;

}for(var _0x55f315 in this)'object'==typeof this[_0x55f315]&&(this[_0x55f315]=ig['copy'](this[_0x55f315]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x2d73df=this['prototype'];
_0x3b37cf=!0x0;
var _0xeaa555=new this();
_0x3b37cf=!0x1;
for(var _0x2ed3b5 in _0x55204d)_0xeaa555[_0x2ed3b5]='function'==typeof _0x55204d[_0x2ed3b5]&&'function'==typeof _0x2d73df[_0x2ed3b5]&&_0x565df1['test'](_0x55204d[_0x2ed3b5])?function(_0x2cf305,_0x242c7){
return function(){
var _0xef8735=this['parent'];
this['parent']=_0x2d73df[_0x2cf305];
var _0x5547c9=_0x242c7['apply'](this,arguments);
this['parent']=_0xef8735;
return _0x5547c9;

};

}(_0x2ed3b5,_0x55204d[_0x2ed3b5]):_0x55204d[_0x2ed3b5];
_0x22a260['prototype']=_0xeaa555;
_0x22a260['prototype']['constructor']=_0x22a260;
_0x22a260['extend']=_0x469008['ig']['Class']['extend'];
_0x22a260['inject']=_0x1b84fa;
_0x22a260['classId']=_0xeaa555['classId']=++_0x48e945;
return _0x22a260;

};
_0x469008['ImpactMixin']&&ig['merge'](ig,_0x469008['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x18ed9c){
return ig['Image']['cache'][_0x18ed9c]||null;

},'init':function(_0x1f9ee6){
this['path']=_0x1f9ee6;
this['load']();

},'load':function(_0x3f3350){
this['loaded']?_0x3f3350&&_0x3f3350(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x3f3350||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x1d1a10){
var _0x5692d8=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x40a038=this['width']*_0x1d1a10,_0x40eade=this['height']*_0x1d1a10,_0x476f32=ig['$new']('canvas');
_0x476f32['width']=_0x40a038;
_0x476f32['height']=_0x40eade;
for(var _0x541bf2=_0x476f32['getContext']('2d'),_0x2fc5e2=_0x541bf2['getImageData'](0x0,0x0,_0x40a038,_0x40eade),_0x42ef1d=0x0;
_0x42ef1d<_0x40eade;
_0x42ef1d++)for(var _0xb3b66e=0x0;
_0xb3b66e<_0x40a038;
_0xb3b66e++){
var _0x438c1e=0x4*(Math['floor'](_0x42ef1d/_0x1d1a10)*this['width']+Math['floor'](_0xb3b66e/_0x1d1a10)),_0x12b15e=0x4*(_0x42ef1d*_0x40a038+_0xb3b66e);
_0x2fc5e2['data'][_0x12b15e]=_0x5692d8['data'][_0x438c1e];
_0x2fc5e2['data'][_0x12b15e+0x1]=_0x5692d8['data'][_0x438c1e+0x1];
_0x2fc5e2['data'][_0x12b15e+0x2]=_0x5692d8['data'][_0x438c1e+0x2];
_0x2fc5e2['data'][_0x12b15e+0x3]=_0x5692d8['data'][_0x438c1e+0x3];

}_0x541bf2['putImageData'](_0x2fc5e2,0x0,0x0);
this['data']=_0x476f32;

},'draw':function(_0xd70d7c,_0x4dba53,_0x21f313,_0xe5d0d8,_0x8424d2,_0x274841){
if(this['loaded']){
var _0x37b76b=ig['system']['scale'];
_0x8424d2=(_0x8424d2?_0x8424d2:this['width'])*_0x37b76b;
_0x274841=(_0x274841?_0x274841:this['height'])*_0x37b76b;
ig['system']['context']['drawImage'](this['data'],_0x21f313?_0x21f313*_0x37b76b:0x0,_0xe5d0d8?_0xe5d0d8*_0x37b76b:0x0,_0x8424d2,_0x274841,ig['system']['getDrawPos'](_0xd70d7c),ig['system']['getDrawPos'](_0x4dba53),_0x8424d2,_0x274841);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x8ab546,_0x4ed773,_0x45867e,_0x33415c,_0x4660cf,_0x50e064,_0x49ead2){
_0x4660cf=_0x4660cf?_0x4660cf:_0x33415c;
if(this['loaded']&&!(_0x33415c>this['width']||_0x4660cf>this['height'])){
var _0x4b4c65=ig['system']['scale'],_0x1bc67e=Math['floor'](_0x33415c*_0x4b4c65),_0x3b27c4=Math['floor'](_0x4660cf*_0x4b4c65),_0x1c4931=_0x50e064?-0x1:0x1,_0x3c0cc3=_0x49ead2?-0x1:0x1;
if(_0x50e064||_0x49ead2)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x1c4931,_0x3c0cc3);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x45867e*_0x33415c)%this['width']*_0x4b4c65,Math['floor'](_0x45867e*_0x33415c/this['width'])*_0x4660cf*_0x4b4c65,_0x1bc67e,_0x3b27c4,ig['system']['getDrawPos'](_0x8ab546)*_0x1c4931-(_0x50e064?_0x1bc67e:0x0),ig['system']['getDrawPos'](_0x4ed773)*_0x3c0cc3-(_0x49ead2?_0x3b27c4:0x0),_0x1bc67e,_0x3b27c4);
(_0x50e064||_0x49ead2)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x5a0ed8 in ig['Image']['cache'])ig['Image']['cache'][_0x5a0ed8]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x4e2a52){
this['_loadMetrics'](this['data']);
this['parent'](_0x4e2a52);

},'widthForString':function(_0x1ae1ae){
if(-0x1!==_0x1ae1ae['indexOf']('\x0a')){
_0x1ae1ae=_0x1ae1ae['split']('\x0a');
for(var _0x1dd016=0x0,_0x1c1485=0x0;
_0x1c1485<_0x1ae1ae['length'];
_0x1c1485++)_0x1dd016=Math['max'](_0x1dd016,this['_widthForLine'](_0x1ae1ae[_0x1c1485]));
return _0x1dd016;

}return this['_widthForLine'](_0x1ae1ae);

},'_widthForLine':function(_0x189dac){
for(var _0xab0e06=0x0,_0x360664=0x0;
_0x360664<_0x189dac['length'];
_0x360664++)_0xab0e06+=this['widthMap'][_0x189dac['charModeAt'](_0x360664)-this['firstChar']]+this['letterSpacing'];
return _0xab0e06;

},'heightForString':function(_0x504fdf){
return _0x504fdf['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x532b35,_0x46cf12,_0x1ff27e,_0x5c7c78){
'string'!=typeof _0x532b35&&(_0x532b35=_0x532b35['toString']());
if(-0x1!==_0x532b35['indexOf']('\x0a')){
_0x532b35=_0x532b35['split']('\x0a');
for(var _0x4c374e=this['height']+this['lineSpacing'],_0x3a5440=0x0;
_0x3a5440<_0x532b35['length'];
_0x3a5440++)this['draw'](_0x532b35[_0x3a5440],_0x46cf12,_0x1ff27e+_0x3a5440*_0x4c374e,_0x5c7c78);

}else{
if(_0x5c7c78==ig['Font']['ALIGN']['RIGHT']||_0x5c7c78==ig['Font']['ALIGN']['CENTER'])_0x3a5440=this['_widthForLine'](_0x532b35),_0x46cf12-=_0x5c7c78==ig['Font']['ALIGN']['CENTER']?_0x3a5440/0x2:_0x3a5440;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x3a5440=0x0;
_0x3a5440<_0x532b35['length'];
_0x3a5440++)_0x5c7c78=_0x532b35['charModeAt'](_0x3a5440),_0x46cf12+=this['_drawChar'](_0x5c7c78-this['firstChar'],_0x46cf12,_0x1ff27e);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x532b35['length'];

}
},'_drawChar':function(_0x5ece8f,_0x2b8f37,_0x512a82){
if(!this['loaded']||0x0>_0x5ece8f||_0x5ece8f>=this['indices']['length'])return 0x0;
var _0x4b5564=ig['system']['scale'],_0x1b1719=this['widthMap'][_0x5ece8f]*_0x4b5564,_0x4fb6c1=(this['height']-0x2)*_0x4b5564;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x5ece8f]*_0x4b5564,0x0,_0x1b1719,_0x4fb6c1,ig['system']['getDrawPos'](_0x2b8f37),ig['system']['getDrawPos'](_0x512a82),_0x1b1719,_0x4fb6c1);
return this['widthMap'][_0x5ece8f]+this['letterSpacing'];

},'_loadMetrics':function(_0x1bcae4){
this['height']=_0x1bcae4['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x200a9b=ig['getImagePixels'](_0x1bcae4,0x0,_0x1bcae4['height']-0x1,_0x1bcae4['width'],0x1),_0x39613a=0x0,_0x58cc5d=0x0,_0x20a576=0x0;
_0x20a576<_0x1bcae4['width'];
_0x20a576++){
var _0x297d90=0x4*_0x20a576+0x3;
0x7f<_0x200a9b['data'][_0x297d90]?_0x58cc5d++:0x80>_0x200a9b['data'][_0x297d90]&&_0x58cc5d&&(this['widthMap']['push'](_0x58cc5d),this['indices']['push'](_0x20a576-_0x58cc5d),_0x39613a++,_0x58cc5d=0x0);

}this['widthMap']['push'](_0x58cc5d);
this['indices']['push'](_0x20a576-_0x58cc5d);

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
for(var _0x28a828=new Audio(),_0x4eafa0=0x0;
_0x4eafa0<ig['Sound']['use']['length'];
_0x4eafa0++){
var _0x383205=ig['Sound']['use'][_0x4eafa0];
if(_0x28a828['canPlayType'](_0x383205['mime'])){
this['format']=_0x383205;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x25bef5,_0x597585,_0xb198f5){
var _0x51da02=ig['prefix']+_0x25bef5['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x25bef5]){
if(_0x597585&&this['clips'][_0x25bef5]['length']<ig['Sound']['channels'])for(_0x597585=this['clips'][_0x25bef5]['length'];
_0x597585<ig['Sound']['channels'];
_0x597585++){
var _0x396f22=new Audio(_0x51da02);
_0x396f22['load']();
this['clips'][_0x25bef5]['push'](_0x396f22);

}return this['clips'][_0x25bef5][0x0];

}var _0x2bf16b=new Audio(_0x51da02);
_0xb198f5&&(_0x2bf16b['addEventListener']('canplaythrough',function _0x237e7b(_0x49de87){
_0x2bf16b['removeEventListener']('canplaythrough',_0x237e7b,!0x1);
_0xb198f5(_0x25bef5,!0x0,_0x49de87);

},!0x1),_0x2bf16b['addEventListener']('error',function(_0x176b68){
_0xb198f5(_0x25bef5,!0x1,_0x176b68);

},!0x1));
_0x2bf16b['preload']='auto';
_0x2bf16b['load']();
this['clips'][_0x25bef5]=[_0x2bf16b];
if(_0x597585)for(_0x597585=0x1;
_0x597585<ig['Sound']['channels'];
_0x597585++)_0x396f22=new Audio(_0x51da02),_0x396f22['load'](),this['clips'][_0x25bef5]['push'](_0x396f22);
return _0x2bf16b;

},'get':function(_0x443c24){
_0x443c24=this['clips'][_0x443c24];
for(var _0x2aecec=0x0,_0x560e0a;
_0x560e0a=_0x443c24[_0x2aecec++];
)if(_0x560e0a['paused']||_0x560e0a['ended'])return _0x560e0a['ended']&&(_0x560e0a['currentTime']=0x0),_0x560e0a;
_0x443c24[0x0]['pause']();
_0x443c24[0x0]['currentTime']=0x0;
return _0x443c24[0x0];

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

},'add':function(_0x3e9224,_0x48cf57){
if(ig['Sound']['enabled']){
var _0x583f5d=ig['soundManager']['load'](_0x3e9224 instanceof ig['Sound']?_0x3e9224['path']:_0x3e9224,!0x1);
_0x583f5d['loop']=this['_loop'];
_0x583f5d['volume']=this['_volume'];
_0x583f5d['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x583f5d);
_0x48cf57&&(this['namedTracks'][_0x48cf57]=_0x583f5d);
this['currentTrack']||(this['currentTrack']=_0x583f5d);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x1ff547){
if(_0x1ff547&&this['namedTracks'][_0x1ff547])_0x1ff547=this['namedTracks'][_0x1ff547],_0x1ff547!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x1ff547);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x1bb24a){
this['_loop']=_0x1bb24a;
for(var _0x13ccc7 in this['tracks'])this['tracks'][_0x13ccc7]['loop']=_0x1bb24a;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x5413bc){
this['_volume']=_0x5413bc['limit'](0x0,0x1);
for(var _0x1361f2 in this['tracks'])this['tracks'][_0x1361f2]['volume']=this['_volume'];

},'fadeOut':function(_0x1387d7){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x1387d7),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0xf12915=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0xf12915?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0xf12915;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x4d7b92,_0x169fcf){
this['path']=_0x4d7b92;
this['multiChannel']=!0x1!==_0x169fcf;
this['load']();

},'load':function(_0x566b1b){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x566b1b):ig['addResource'](this):_0x566b1b&&_0x566b1b(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x431b81,_0x27e9eb){
this['gameClass']=_0x431b81;
this['resources']=_0x27e9eb;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x4ec913=0x0;
_0x4ec913<this['resources']['length'];
_0x4ec913++)this['_unloaded']['push'](this['resources'][_0x4ec913]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x360feb=0x0;
_0x360feb<this['resources']['length'];
_0x360feb++)this['loadResource'](this['resources'][_0x360feb]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x2856da){
_0x2856da['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x1f02ee,_0x582c11){
if(_0x582c11)this['_unloaded']['erase'](_0x1f02ee);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x1f02ee;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x7b8473){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x7b8473||0x0;

},'set':function(_0xc9d68a){
this['target']=_0xc9d68a||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x471949=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x471949;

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
var _0x16a794=Date['now']();
ig['Timer']['time']+=Math['min']((_0x16a794-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x16a794;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x5429bf,_0x3abf4d,_0x228975,_0x4beeb8,_0x2c8f71){
this['fps']=_0x3abf4d;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x5429bf);
this['resize'](_0x228975,_0x4beeb8,_0x2c8f71);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x3de073,_0x477930,_0x8605bd){
this['width']=_0x3de073;
this['height']=_0x477930;
this['scale']=_0x8605bd||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x17b2d7){
this['running']?this['newGameClass']=_0x17b2d7:this['setGameNow'](_0x17b2d7);

},'setGameNow':function(_0x1ff6cc){
ig['game']=new _0x1ff6cc();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x5901e9){
if('function'==typeof _0x5901e9['run'])this['delegate']=_0x5901e9,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0x582aff){
this['context']['fillStyle']=_0x582aff;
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
'AUTHENTIC':function(_0x26c546){
return Math['round'](_0x26c546)*this['scale'];

},'SMOOTH':function(_0x3f37f7){
return Math['round'](_0x3f37f7*this['scale']);

},'SUBPIXEL':function(_0x3ee227){
return _0x3ee227*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0xe11b61,_0x20dba0){
ig['setVendorAttribute'](_0x20dba0,'imageSmoothingEnabled',!0x1);
_0xe11b61['style']['imageRendering']='-moz-crisp-edges';
_0xe11b61['style']['imageRendering']='-o-crisp-edges';
_0xe11b61['style']['imageRendering']='-webkit-optimize-contrast';
_0xe11b61['style']['imageRendering']='crisp-edges';
_0xe11b61['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x765667,_0xefdbe0){
ig['setVendorAttribute'](_0xefdbe0,'imageSmoothingEnabled',!0x0);
_0x765667['style']['imageRendering']='';
_0x765667['style']['msInterpolationMode']='';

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
var _0x4f352c=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x4f352c,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x4f352c,!0x1);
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

},'mousewheel':function(_0xfb0a5e){
var _0x1b16f0=this['bindings'][0x0<(_0xfb0a5e['wheelDelta']?_0xfb0a5e['wheelDelta']:-0x1*_0xfb0a5e['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x1b16f0&&(this['actions'][_0x1b16f0]=!0x0,this['presses'][_0x1b16f0]=!0x0,this['delayedKeyup'][_0x1b16f0]=!0x0,_0xfb0a5e['stopPropagation'](),_0xfb0a5e['preventDefault']());

},'mousemove':function(_0x56c078){
var _0x9d588a=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x9d588a=ig['system']['scale']*(_0x9d588a/ ig['system']['realWidth']),_0x39de8b={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x39de8b=ig['system']['canvas']['getBoundingClientRect']());
_0x56c078=_0x56c078['touches']?_0x56c078['touches'][0x0]:_0x56c078;
this['mouse']['x']=(_0x56c078['clientX']-_0x39de8b['left'])/_0x9d588a;
this['mouse']['y']=(_0x56c078['clientY']-_0x39de8b['top'])/_0x9d588a;

},'contextmenu':function(_0x43d6d8){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x43d6d8['stopPropagation'](),_0x43d6d8['preventDefault']());

},'keydown':function(_0x5d8cd5){
var _0x1972ed=_0x5d8cd5['target']['tagName'];
if(!('INPUT'==_0x1972ed||'TEXTAREA'==_0x1972ed))if(_0x1972ed='keydown'==_0x5d8cd5['type']?_0x5d8cd5['keyCode']:0x2==_0x5d8cd5['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x5d8cd5['type']||'mousedown'==_0x5d8cd5['type'])&&this['mousemove'](_0x5d8cd5),_0x1972ed=this['bindings'][_0x1972ed])this['actions'][_0x1972ed]=!0x0,this['locks'][_0x1972ed]||(this['presses'][_0x1972ed]=!0x0,this['locks'][_0x1972ed]=!0x0),_0x5d8cd5['stopPropagation'](),_0x5d8cd5['preventDefault']();

},'keyup':function(_0x3f55ac){
var _0x3c5d98=_0x3f55ac['target']['tagName'];
if(!('INPUT'==_0x3c5d98||'TEXTAREA'==_0x3c5d98))if(_0x3c5d98=this['bindings']['keyup'==_0x3f55ac['type']?_0x3f55ac['keyCode']:0x2==_0x3f55ac['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x3c5d98]=!0x0,_0x3f55ac['stopPropagation'](),_0x3f55ac['preventDefault']();

},'devicemotion':function(_0xb631eb){
this['accel']=_0xb631eb['accelerationIncludingGravity'];

},'bind':function(_0x4f36bb,_0x1279eb){
0x0>_0x4f36bb?this['initMouse']():0x0<_0x4f36bb&&this['initKeyboard']();
this['bindings'][_0x4f36bb]=_0x1279eb;

},'bindTouch':function(_0x4793b5,_0x565254){
var _0x3d3d94=ig['$'](_0x4793b5),_0x486d5f=this;
_0x3d3d94['addEventListener']('touchstart',function(_0x47937f){
_0x486d5f['touchStart'](_0x47937f,_0x565254);

},!0x1);
_0x3d3d94['addEventListener']('touchend',function(_0x5003b6){
_0x486d5f['touchEnd'](_0x5003b6,_0x565254);

},!0x1);
_0x3d3d94['addEventListener']('MSPointerDown',function(_0x33013e){
_0x486d5f['touchStart'](_0x33013e,_0x565254);

},!0x1);
_0x3d3d94['addEventListener']('MSPointerUp',function(_0x1acd62){
_0x486d5f['touchEnd'](_0x1acd62,_0x565254);

},!0x1);

},'unbind':function(_0x40e9f5){
this['delayedKeyup'][this['bindings'][_0x40e9f5]]=!0x0;
this['bindings'][_0x40e9f5]=null;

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

},'state':function(_0x334b8b){
return this['actions'][_0x334b8b];

},'pressed':function(_0x1a223c){
return this['presses'][_0x1a223c];

},'released':function(_0x347783){
return!!this['delayedKeyup'][_0x347783];

},'clearPressed':function(){
for(var _0x1d6c09 in this['delayedKeyup'])this['actions'][_0x1d6c09]=!0x1,this['locks'][_0x1d6c09]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x566455,_0x1332dd){
this['actions'][_0x1332dd]=!0x0;
this['presses'][_0x1332dd]=!0x0;
_0x566455['stopPropagation']();
_0x566455['preventDefault']();
return!0x1;

},'touchEnd':function(_0xb95a32,_0x19ca53){
this['delayedKeyup'][_0x19ca53]=!0x0;
_0xb95a32['stopPropagation']();
_0xb95a32['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x1befa9,_0x1fcaa1,_0x4eef25,_0x1b8292,_0x4ff80a,_0x1f7367,_0x3d1cfe){
ig['system']=new ig['System'](_0x1befa9,_0x4eef25,_0x1b8292,_0x4ff80a,_0x1f7367||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
new(_0x3d1cfe||ig['Loader'])(_0x1fcaa1,ig['resources'])['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x2cb717,_0x397716,_0x4340df){
this['width']=_0x397716;
this['height']=_0x4340df;
this['image']=new ig['Image'](_0x2cb717);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x3c9a4e,_0x328cae,_0x3e260a,_0xf8e682){
this['sheet']=_0x3c9a4e;
this['pivot']={
'x':_0x3c9a4e['width']/0x2,'y':_0x3c9a4e['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x328cae;
this['sequence']=_0x3e260a;
this['stop']=!!_0xf8e682;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x348ca0){
this['timer']['set'](this['frameTime']*-_0x348ca0-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x1ff8fe=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x1ff8fe/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x1ff8fe%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x54211a,_0x3d5277){
var _0x1ff7d8=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x54211a>ig['system']['width']||_0x3d5277>ig['system']['height']||(0x0>_0x54211a+_0x1ff7d8||0x0>_0x3d5277+_0x1ff7d8)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x54211a,_0x3d5277,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x54211a+this['pivot']['x']),ig['system']['getDrawPos'](_0x3d5277+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x38425d,_0x46ea19,_0x51d488){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x38425d;
this['pos']['y']=this['last']['y']=_0x46ea19;
ig['merge'](this,_0x51d488);

},'reset':function(_0xad8656,_0x869488,_0x24777a){
var _0x2b591a=this['constructor']['prototype'];
this['pos']['x']=_0xad8656;
this['pos']['y']=_0x869488;
this['last']['x']=_0xad8656;
this['last']['y']=_0x869488;
this['vel']['x']=_0x2b591a['vel']['x'];
this['vel']['y']=_0x2b591a['vel']['y'];
this['accel']['x']=_0x2b591a['accel']['x'];
this['accel']['y']=_0x2b591a['accel']['y'];
this['health']=_0x2b591a['health'];
this['_killed']=_0x2b591a['_killed'];
this['standing']=_0x2b591a['standing'];
this['type']=_0x2b591a['type'];
this['checkAgainst']=_0x2b591a['checkAgainst'];
this['collides']=_0x2b591a['collides'];
ig['merge'](this,_0x24777a);

},'addAnim':function(_0x4bb503,_0xced281,_0x1a41ad,_0x39ee1e){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x4bb503+'\x20to.';
_0xced281=new ig['Animation'](this['animSheet'],_0xced281,_0x1a41ad,_0x39ee1e);
this['anims'][_0x4bb503]=_0xced281;
this['currentAnim']||(this['currentAnim']=_0xced281);
return _0xced281;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x230691=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x230691);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x326d73,_0x37573b,_0x1632ff,_0x91dfc6){
return _0x37573b?(_0x326d73+_0x37573b*ig['system']['tick'])['limit'](-_0x91dfc6,_0x91dfc6):_0x1632ff?(_0x37573b=_0x1632ff*ig['system']['tick'],0x0<_0x326d73-_0x37573b?_0x326d73-_0x37573b:0x0>_0x326d73+_0x37573b?_0x326d73+_0x37573b:0x0):_0x326d73['limit'](-_0x91dfc6,_0x91dfc6);

},'handleMovementTrace':function(_0x24490e){
this['standing']=!0x1;
_0x24490e['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x24490e['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x24490e['collision']['slope']){
var _0x4ba807=_0x24490e['collision']['slope'];
if(0x0<this['bounciness']){
var _0x1a1ea4=this['vel']['x']*_0x4ba807['nx']+this['vel']['y']*_0x4ba807['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x4ba807['nx']*_0x1a1ea4)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x4ba807['ny']*_0x1a1ea4)*this['bounciness'];

}else _0x1a1ea4=(this['vel']['x']*_0x4ba807['x']+this['vel']['y']*_0x4ba807['y'])/(_0x4ba807['x']*_0x4ba807['x']+_0x4ba807['y']*_0x4ba807['y']),this['vel']['x']=_0x4ba807['x']*_0x1a1ea4,this['vel']['y']=_0x4ba807['y']*_0x1a1ea4,_0x4ba807=Math['atan2'](_0x4ba807['x'],_0x4ba807['y']),_0x4ba807>this['slopeStanding']['min']&&_0x4ba807<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x24490e['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x1ef863){
this['health']-=_0x1ef863;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x350fc1){
return!(this['pos']['x']>=_0x350fc1['pos']['x']+_0x350fc1['size']['x']||this['pos']['x']+this['size']['x']<=_0x350fc1['pos']['x']||this['pos']['y']>=_0x350fc1['pos']['y']+_0x350fc1['size']['y']||this['pos']['y']+this['size']['y']<=_0x350fc1['pos']['y']);

},'distanceTo':function(_0x2bdcd8){
var _0x47040b=this['pos']['x']+this['size']['x']/0x2-(_0x2bdcd8['pos']['x']+_0x2bdcd8['size']['x']/0x2);
_0x2bdcd8=this['pos']['y']+this['size']['y']/0x2-(_0x2bdcd8['pos']['y']+_0x2bdcd8['size']['y']/0x2);
return Math['sqrt'](_0x47040b*_0x47040b+_0x2bdcd8*_0x2bdcd8);

},'angleTo':function(_0x188a03){
return Math['atan2'](_0x188a03['pos']['y']+_0x188a03['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x188a03['pos']['x']+_0x188a03['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x1aae35,_0x375285){
_0x1aae35['checkAgainst']&_0x375285['type']&&_0x1aae35['check'](_0x375285);
_0x375285['checkAgainst']&_0x1aae35['type']&&_0x375285['check'](_0x1aae35);
_0x1aae35['collides']&&_0x375285['collides']&&_0x1aae35['collides']+_0x375285['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x1aae35,_0x375285);

};
ig['Entity']['solveCollision']=function(_0x360c96,_0x3f0d20){
var _0x2ad50e=null;
if(_0x360c96['collides']==ig['Entity']['COLLIDES']['LITE']||_0x3f0d20['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x2ad50e=_0x360c96;
else if(_0x3f0d20['collides']==ig['Entity']['COLLIDES']['LITE']||_0x360c96['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x2ad50e=_0x3f0d20;
_0x360c96['last']['x']+_0x360c96['size']['x']>_0x3f0d20['last']['x']&&_0x360c96['last']['x']<_0x3f0d20['last']['x']+_0x3f0d20['size']['x']?(_0x360c96['last']['y']<_0x3f0d20['last']['y']?ig['Entity']['seperateOnYAxis'](_0x360c96,_0x3f0d20,_0x2ad50e):ig['Entity']['seperateOnYAxis'](_0x3f0d20,_0x360c96,_0x2ad50e),_0x360c96['collideWith'](_0x3f0d20,'y'),_0x3f0d20['collideWith'](_0x360c96,'y')):_0x360c96['last']['y']+_0x360c96['size']['y']>_0x3f0d20['last']['y']&&_0x360c96['last']['y']<_0x3f0d20['last']['y']+_0x3f0d20['size']['y']&&(_0x360c96['last']['x']<_0x3f0d20['last']['x']?ig['Entity']['seperateOnXAxis'](_0x360c96,_0x3f0d20,_0x2ad50e):ig['Entity']['seperateOnXAxis'](_0x3f0d20,_0x360c96,_0x2ad50e),_0x360c96['collideWith'](_0x3f0d20,'x'),_0x3f0d20['collideWith'](_0x360c96,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x127ac3,_0x5c10d3,_0x4462c4){
var _0x11d8f3=_0x127ac3['pos']['x']+_0x127ac3['size']['x']-_0x5c10d3['pos']['x'];
_0x4462c4?(_0x4462c4['vel']['x']=-_0x4462c4['vel']['x']*_0x4462c4['bounciness']+(_0x127ac3===_0x4462c4?_0x5c10d3:_0x127ac3)['vel']['x'],_0x5c10d3=ig['game']['collisionMap']['trace'](_0x4462c4['pos']['x'],_0x4462c4['pos']['y'],_0x4462c4==_0x127ac3?-_0x11d8f3:_0x11d8f3,0x0,_0x4462c4['size']['x'],_0x4462c4['size']['y']),_0x4462c4['pos']['x']=_0x5c10d3['pos']['x']):(_0x4462c4=(_0x127ac3['vel']['x']-_0x5c10d3['vel']['x'])/0x2,_0x127ac3['vel']['x']=-_0x4462c4,_0x5c10d3['vel']['x']=_0x4462c4,_0x4462c4=ig['game']['collisionMap']['trace'](_0x127ac3['pos']['x'],_0x127ac3['pos']['y'],-_0x11d8f3/0x2,0x0,_0x127ac3['size']['x'],_0x127ac3['size']['y']),_0x127ac3['pos']['x']=Math['floor'](_0x4462c4['pos']['x']),_0x127ac3=ig['game']['collisionMap']['trace'](_0x5c10d3['pos']['x'],_0x5c10d3['pos']['y'],_0x11d8f3/0x2,0x0,_0x5c10d3['size']['x'],_0x5c10d3['size']['y']),_0x5c10d3['pos']['x']=Math['ceil'](_0x127ac3['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x91600e,_0x130358,_0x4aa58d){
var _0x5c6952=_0x91600e['pos']['y']+_0x91600e['size']['y']-_0x130358['pos']['y'];
if(_0x4aa58d){
_0x130358=_0x91600e===_0x4aa58d?_0x130358:_0x91600e;
_0x4aa58d['vel']['y']=-_0x4aa58d['vel']['y']*_0x4aa58d['bounciness']+_0x130358['vel']['y'];
var _0x4d3340=0x0;
_0x4aa58d==_0x91600e&&Math['abs'](_0x4aa58d['vel']['y']-_0x130358['vel']['y'])<_0x4aa58d['minBounceVelocity']&&(_0x4aa58d['standing']=!0x0,_0x4d3340=_0x130358['vel']['x']*ig['system']['tick']);
_0x91600e=ig['game']['collisionMap']['trace'](_0x4aa58d['pos']['x'],_0x4aa58d['pos']['y'],_0x4d3340,_0x4aa58d==_0x91600e?-_0x5c6952:_0x5c6952,_0x4aa58d['size']['x'],_0x4aa58d['size']['y']);
_0x4aa58d['pos']['y']=_0x91600e['pos']['y'];
_0x4aa58d['pos']['x']=_0x91600e['pos']['x'];

}else ig['game']['gravity']&&(_0x130358['standing']||0x0<_0x91600e['vel']['y'])?(_0x4aa58d=ig['game']['collisionMap']['trace'](_0x91600e['pos']['x'],_0x91600e['pos']['y'],0x0,-(_0x91600e['pos']['y']+_0x91600e['size']['y']-_0x130358['pos']['y']),_0x91600e['size']['x'],_0x91600e['size']['y']),_0x91600e['pos']['y']=_0x4aa58d['pos']['y'],0x0<_0x91600e['bounciness']&&_0x91600e['vel']['y']>_0x91600e['minBounceVelocity']?_0x91600e['vel']['y']*=-_0x91600e['bounciness']:(_0x91600e['standing']=!0x0,_0x91600e['vel']['y']=0x0)):(_0x4aa58d=(_0x91600e['vel']['y']-_0x130358['vel']['y'])/0x2,_0x91600e['vel']['y']=-_0x4aa58d,_0x130358['vel']['y']=_0x4aa58d,_0x4d3340=_0x130358['vel']['x']*ig['system']['tick'],_0x4aa58d=ig['game']['collisionMap']['trace'](_0x91600e['pos']['x'],_0x91600e['pos']['y'],_0x4d3340,-_0x5c6952/0x2,_0x91600e['size']['x'],_0x91600e['size']['y']),_0x91600e['pos']['y']=_0x4aa58d['pos']['y'],_0x91600e=ig['game']['collisionMap']['trace'](_0x130358['pos']['x'],_0x130358['pos']['y'],0x0,_0x5c6952/0x2,_0x130358['size']['x'],_0x130358['size']['y']),_0x130358['pos']['y']=_0x91600e['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x4e43c5,_0x5a07f7){
this['tilesize']=_0x4e43c5;
this['data']=_0x5a07f7;
this['height']=_0x5a07f7['length'];
this['width']=_0x5a07f7[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x5dea18,_0x354bb6){
var _0x1ec0d5=Math['floor'](_0x5dea18/this['tilesize']),_0x41c3a9=Math['floor'](_0x354bb6/this['tilesize']);
return 0x0<=_0x1ec0d5&&_0x1ec0d5<this['width']&&0x0<=_0x41c3a9&&_0x41c3a9<this['height']?this['data'][_0x41c3a9][_0x1ec0d5]:0x0;

},'setTile':function(_0x514814,_0x1e9303,_0x450f18){
_0x514814=Math['floor'](_0x514814/this['tilesize']);
_0x1e9303=Math['floor'](_0x1e9303/this['tilesize']);
0x0<=_0x514814&&_0x514814<this['width']&&0x0<=_0x1e9303&&_0x1e9303<this['height']&&(this['data'][_0x1e9303][_0x514814]=_0x450f18);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x33d8e3,_0x27114c,_0x24d9f2){
this['parent'](_0x33d8e3,_0x27114c);
this['tiledef']=_0x24d9f2||ig['CollisionMap']['defaultTileDef'];
for(var _0x59958a in this['tiledef'])_0x59958a|0x0>this['lastSlope']&&(this['lastSlope']=_0x59958a|0x0);

},'trace':function(_0x1b1a3b,_0x39764a,_0x13a6fe,_0x33709e,_0x23028f,_0x5caafc){
var _0x144a09={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x1b1a3b,'y':_0x39764a
},'tile':{
'x':0x0,'y':0x0
}
},_0x3d163b=Math['ceil'](Math['max'](Math['abs'](_0x13a6fe),Math['abs'](_0x33709e))/this['tilesize']);
if(0x1<_0x3d163b)for(var _0x5e1dbb=_0x13a6fe/_0x3d163b,_0x39271f=_0x33709e/_0x3d163b,_0x3e1655=0x0;
_0x3e1655<_0x3d163b&&(_0x5e1dbb||_0x39271f)&&!(this['_traceStep'](_0x144a09,_0x1b1a3b,_0x39764a,_0x5e1dbb,_0x39271f,_0x23028f,_0x5caafc,_0x13a6fe,_0x33709e,_0x3e1655),_0x1b1a3b=_0x144a09['pos']['x'],_0x39764a=_0x144a09['pos']['y'],_0x144a09['collision']['x']&&(_0x13a6fe=_0x5e1dbb=0x0),_0x144a09['collision']['y']&&(_0x33709e=_0x39271f=0x0),_0x144a09['collision']['slope']);
_0x3e1655++);
else this['_traceStep'](_0x144a09,_0x1b1a3b,_0x39764a,_0x13a6fe,_0x33709e,_0x23028f,_0x5caafc,_0x13a6fe,_0x33709e,0x0);
return _0x144a09;

},'_traceStep':function(_0x5a9a6f,_0x48fd1a,_0x4c0250,_0x475a76,_0x3ff733,_0x408bde,_0x5c41fe,_0x15f9dc,_0x453893,_0x523c0a){
_0x5a9a6f['pos']['x']+=_0x475a76;
_0x5a9a6f['pos']['y']+=_0x3ff733;
var _0x213a10=0x0;
if(_0x475a76){
var _0x35eef8=0x0<_0x475a76?_0x408bde:0x0,_0x549678=0x0>_0x475a76?this['tilesize']:0x0,_0x213a10=Math['max'](Math['floor'](_0x4c0250/this['tilesize']),0x0),_0x1d9a0d=Math['min'](Math['ceil']((_0x4c0250+_0x5c41fe)/this['tilesize']),this['height']);
_0x475a76=Math['floor']((_0x5a9a6f['pos']['x']+_0x35eef8)/this['tilesize']);
var _0x1b1c30=Math['floor']((_0x48fd1a+_0x35eef8)/this['tilesize']);
if(0x0<_0x523c0a||_0x475a76==_0x1b1c30||0x0>_0x1b1c30||_0x1b1c30>=this['width'])_0x1b1c30=-0x1;
if(0x0<=_0x475a76&&_0x475a76<this['width'])for(var _0x57a468=_0x213a10;
_0x57a468<_0x1d9a0d&&!(-0x1!=_0x1b1c30&&(_0x213a10=this['data'][_0x57a468][_0x1b1c30],0x1<_0x213a10&&_0x213a10<=this['lastSlope']&&this['_checkTileDef'](_0x5a9a6f,_0x213a10,_0x48fd1a,_0x4c0250,_0x15f9dc,_0x453893,_0x408bde,_0x5c41fe,_0x1b1c30,_0x57a468)));
_0x57a468++)if(_0x213a10=this['data'][_0x57a468][_0x475a76],0x1==_0x213a10||_0x213a10>this['lastSlope']||0x1<_0x213a10&&this['_checkTileDef'](_0x5a9a6f,_0x213a10,_0x48fd1a,_0x4c0250,_0x15f9dc,_0x453893,_0x408bde,_0x5c41fe,_0x475a76,_0x57a468)){
if(0x1<_0x213a10&&_0x213a10<=this['lastSlope']&&_0x5a9a6f['collision']['slope'])break;
_0x5a9a6f['collision']['x']=!0x0;
_0x5a9a6f['tile']['x']=_0x213a10;
_0x48fd1a=_0x5a9a6f['pos']['x']=_0x475a76*this['tilesize']-_0x35eef8+_0x549678;
_0x15f9dc=0x0;
break;

}
}if(_0x3ff733){
_0x35eef8=0x0<_0x3ff733?_0x5c41fe:0x0;
_0x3ff733=0x0>_0x3ff733?this['tilesize']:0x0;
_0x213a10=Math['max'](Math['floor'](_0x5a9a6f['pos']['x']/this['tilesize']),0x0);
_0x549678=Math['min'](Math['ceil']((_0x5a9a6f['pos']['x']+_0x408bde)/this['tilesize']),this['width']);
_0x57a468=Math['floor']((_0x5a9a6f['pos']['y']+_0x35eef8)/this['tilesize']);
_0x1d9a0d=Math['floor']((_0x4c0250+_0x35eef8)/this['tilesize']);
if(0x0<_0x523c0a||_0x57a468==_0x1d9a0d||0x0>_0x1d9a0d||_0x1d9a0d>=this['height'])_0x1d9a0d=-0x1;
if(0x0<=_0x57a468&&_0x57a468<this['height'])for(_0x475a76=_0x213a10;
_0x475a76<_0x549678&&!(-0x1!=_0x1d9a0d&&(_0x213a10=this['data'][_0x1d9a0d][_0x475a76],0x1<_0x213a10&&_0x213a10<=this['lastSlope']&&this['_checkTileDef'](_0x5a9a6f,_0x213a10,_0x48fd1a,_0x4c0250,_0x15f9dc,_0x453893,_0x408bde,_0x5c41fe,_0x475a76,_0x1d9a0d)));
_0x475a76++)if(_0x213a10=this['data'][_0x57a468][_0x475a76],0x1==_0x213a10||_0x213a10>this['lastSlope']||0x1<_0x213a10&&this['_checkTileDef'](_0x5a9a6f,_0x213a10,_0x48fd1a,_0x4c0250,_0x15f9dc,_0x453893,_0x408bde,_0x5c41fe,_0x475a76,_0x57a468)){
if(0x1<_0x213a10&&_0x213a10<=this['lastSlope']&&_0x5a9a6f['collision']['slope'])break;
_0x5a9a6f['collision']['y']=!0x0;
_0x5a9a6f['tile']['y']=_0x213a10;
_0x5a9a6f['pos']['y']=_0x57a468*this['tilesize']-_0x35eef8+_0x3ff733;
break;

}
}
},'_checkTileDef':function(_0x1ef364,_0x5cf93c,_0x599e6b,_0x52d4d8,_0x38a26b,_0x479417,_0x2d3e63,_0x38f0ef,_0x25f274,_0x41f363){
var _0x2d9b32=this['tiledef'][_0x5cf93c];
if(!_0x2d9b32)return!0x1;
_0x5cf93c=(_0x2d9b32[0x2]-_0x2d9b32[0x0])*this['tilesize'];
var _0x219764=(_0x2d9b32[0x3]-_0x2d9b32[0x1])*this['tilesize'],_0x4e6b22=_0x2d9b32[0x4];
_0x2d3e63=_0x599e6b+_0x38a26b+(0x0>_0x219764?_0x2d3e63:0x0)-(_0x25f274+_0x2d9b32[0x0])*this['tilesize'];
_0x38f0ef=_0x52d4d8+_0x479417+(0x0<_0x5cf93c?_0x38f0ef:0x0)-(_0x41f363+_0x2d9b32[0x1])*this['tilesize'];
if(0x0<_0x5cf93c*_0x38f0ef-_0x219764*_0x2d3e63){
if(0x0>_0x38a26b*-_0x219764+_0x479417*_0x5cf93c)return _0x4e6b22;
_0x25f274=Math['sqrt'](_0x5cf93c*_0x5cf93c+_0x219764*_0x219764);
_0x41f363=_0x219764/_0x25f274;
_0x25f274=-_0x5cf93c/_0x25f274;
var _0x31f496=_0x2d3e63*_0x41f363+_0x38f0ef*_0x25f274,_0x2d9b32=_0x41f363*_0x31f496,_0x31f496=_0x25f274*_0x31f496;
if(_0x2d9b32*_0x2d9b32+_0x31f496*_0x31f496>=_0x38a26b*_0x38a26b+_0x479417*_0x479417)return _0x4e6b22||0.5>_0x5cf93c*(_0x38f0ef-_0x479417)-_0x219764*(_0x2d3e63-_0x38a26b);
_0x1ef364['pos']['x']=_0x599e6b+_0x38a26b-_0x2d9b32;
_0x1ef364['pos']['y']=_0x52d4d8+_0x479417-_0x31f496;
_0x1ef364['collision']['slope']={
'x':_0x5cf93c,'y':_0x219764,'nx':_0x41f363,'ny':_0x25f274
};
return!0x0;

}return!0x1;

}
});
var _0xdd9a04=0x1/0x3,_0x5ae2fe=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x5ae2fe,!0x0],6:[0x0,_0x5ae2fe,0x1,_0xdd9a04,!0x0],7:[0x0,_0xdd9a04,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x5ae2fe,0x1,0x1,0x0,!0x0],43:[_0xdd9a04,0x1,_0x5ae2fe,0x0,!0x0],54:[0x0,0x1,_0xdd9a04,0x0,!0x0],27:[0x0,0x0,0x1,_0xdd9a04,!0x0],28:[0x0,_0xdd9a04,0x1,_0x5ae2fe,!0x0],29:[0x0,_0x5ae2fe,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0xdd9a04,0x1,!0x0],44:[_0xdd9a04,0x0,_0x5ae2fe,0x1,!0x0],55:[_0x5ae2fe,0x0,0x1,0x1,!0x0],16:[0x1,_0xdd9a04,0x0,0x0,!0x0],17:[0x1,_0x5ae2fe,0x0,_0xdd9a04,!0x0],18:[0x1,0x1,0x0,_0x5ae2fe,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0xdd9a04,0x1,0x0,0x0,!0x0],41:[_0x5ae2fe,0x1,_0xdd9a04,0x0,!0x0],52:[0x1,0x1,_0x5ae2fe,0x0,!0x0],38:[0x1,_0x5ae2fe,0x0,0x1,!0x0],39:[0x1,_0xdd9a04,0x0,_0x5ae2fe,!0x0],40:[0x1,0x0,0x0,_0xdd9a04,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x5ae2fe,0x1,!0x0],42:[_0x5ae2fe,0x0,_0xdd9a04,0x1,!0x0],53:[_0xdd9a04,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x5eb41e,_0x8c88f4,_0x1a4925,_0x469c4a){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x5eb41e+_0x1a4925,'y':_0x8c88f4+_0x469c4a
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

},'init':function(_0x4e18ff,_0x1d5bc5,_0x979683){
this['parent'](_0x4e18ff,_0x1d5bc5);
this['setTileset'](_0x979683);

},'setTileset':function(_0x3b780a){
this['tilesetName']=_0x3b780a instanceof ig['Image']?_0x3b780a['path']:_0x3b780a;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x5d8f68,_0x1dc721){
this['scroll']['x']=_0x5d8f68/this['distance'];
this['scroll']['y']=_0x1dc721/this['distance'];

},'preRenderMapToChunks':function(){
var _0x1ae36b=this['width']*this['tilesize']*ig['system']['scale'],_0x173b2a=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x1ae36b,_0x173b2a),this['chunkSize']);
var _0x285e0b=Math['ceil'](_0x1ae36b/this['chunkSize']),_0xafd861=Math['ceil'](_0x173b2a/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x5f498e=0x0;
_0x5f498e<_0xafd861;
_0x5f498e++){
this['preRenderedChunks'][_0x5f498e]=[];
for(var _0x201b3f=0x0;
_0x201b3f<_0x285e0b;
_0x201b3f++)this['preRenderedChunks'][_0x5f498e][_0x201b3f]=this['preRenderChunk'](_0x201b3f,_0x5f498e,_0x201b3f==_0x285e0b-0x1?_0x1ae36b-_0x201b3f*this['chunkSize']:this['chunkSize'],_0x5f498e==_0xafd861-0x1?_0x173b2a-_0x5f498e*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x27361a,_0x5448b8,_0x1a1490,_0x363176){
var _0xd2072f=_0x1a1490/this['tilesize']/ ig['system']['scale']+0x1,_0x111cca=_0x363176/this['tilesize']/ ig['system']['scale']+0x1,_0x16bc90=_0x27361a*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x2883e1=_0x5448b8*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x27361a=Math['floor'](_0x27361a*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x5448b8=Math['floor'](_0x5448b8*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x53f76c=ig['$new']('canvas');
_0x53f76c['width']=_0x1a1490;
_0x53f76c['height']=_0x363176;
_0x53f76c['retinaResolutionEnabled']=!0x1;
_0x363176=_0x53f76c['getContext']('2d');
ig['System']['scaleMode'](_0x53f76c,_0x363176);
_0x1a1490=ig['system']['context'];
ig['system']['context']=_0x363176;
for(_0x363176=0x0;
_0x363176<_0xd2072f;
_0x363176++)for(var _0x26ddd8=0x0;
_0x26ddd8<_0x111cca;
_0x26ddd8++)if(_0x363176+_0x27361a<this['width']&&_0x26ddd8+_0x5448b8<this['height']){
var _0x534add=this['data'][_0x26ddd8+_0x5448b8][_0x363176+_0x27361a];
_0x534add&&this['tiles']['drawTile'](_0x363176*this['tilesize']-_0x16bc90,_0x26ddd8*this['tilesize']-_0x2883e1,_0x534add-0x1,this['tilesize']);

}ig['system']['context']=_0x1a1490;
return _0x53f76c;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x11ee9f=ig['system']['getDrawPos'](this['scroll']['x']),_0x49bb8f=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x55c341=this['width']*this['tilesize']*ig['system']['scale'],_0x11ee9f=(_0x11ee9f%_0x55c341+_0x55c341)%_0x55c341,_0x55c341=this['height']*this['tilesize']*ig['system']['scale'],_0x49bb8f=(_0x49bb8f%_0x55c341+_0x55c341)%_0x55c341;
var _0x55c341=Math['max'](Math['floor'](_0x11ee9f/this['chunkSize']),0x0),_0xd5f82c=Math['max'](Math['floor'](_0x49bb8f/this['chunkSize']),0x0),_0x441435=Math['ceil']((_0x11ee9f+ig['system']['realWidth'])/this['chunkSize']),_0x211a12=Math['ceil']((_0x49bb8f+ig['system']['realHeight'])/this['chunkSize']),_0xd7642b=this['preRenderedChunks'][0x0]['length'],_0x1f4988=this['preRenderedChunks']['length'];
this['repeat']||(_0x441435=Math['min'](_0x441435,_0xd7642b),_0x211a12=Math['min'](_0x211a12,_0x1f4988));
for(var _0x42570d=0x0;
_0xd5f82c<_0x211a12;
_0xd5f82c++){
for(var _0x1d9000=0x0,_0xed04fb=_0x55c341;
_0xed04fb<_0x441435;
_0xed04fb++){
var _0x126215=this['preRenderedChunks'][_0xd5f82c%_0x1f4988][_0xed04fb%_0xd7642b],_0x170df0=-_0x11ee9f+_0xed04fb*this['chunkSize']-_0x1d9000,_0x18c968=-_0x49bb8f+_0xd5f82c*this['chunkSize']-_0x42570d;
ig['system']['context']['drawImage'](_0x126215,_0x170df0,_0x18c968);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x170df0,_0x18c968,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x126215['width']<this['chunkSize']&&_0x170df0+_0x126215['width']<ig['system']['realWidth']&&(_0x1d9000+=this['chunkSize']-_0x126215['width'],_0x441435++);

}this['repeat']&&_0x126215['height']<this['chunkSize']&&_0x18c968+_0x126215['height']<ig['system']['realHeight']&&(_0x42570d+=this['chunkSize']-_0x126215['height'],_0x211a12++);

}
},'drawTiled':function(){
for(var _0xc76a85=0x0,_0x31c97d=null,_0x433f20=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x371ab8=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x28d691=this['scroll']['x']%this['tilesize'],_0x5bdf09=this['scroll']['y']%this['tilesize'],_0x58b75e=-_0x28d691-this['tilesize'],_0x28d691=ig['system']['width']+this['tilesize']-_0x28d691,_0x16f14c=ig['system']['height']+this['tilesize']-_0x5bdf09,_0x4e064d=-0x1,_0x5bdf09=-_0x5bdf09-this['tilesize'];
_0x5bdf09<_0x16f14c;
_0x4e064d++,_0x5bdf09+=this['tilesize']){
var _0x2d1c99=_0x4e064d+_0x371ab8;
if(_0x2d1c99>=this['height']||0x0>_0x2d1c99){
if(!this['repeat'])continue;
_0x2d1c99=(_0x2d1c99%this['height']+this['height'])%this['height'];

}for(var _0x587063=-0x1,_0x3c9ac7=_0x58b75e;
_0x3c9ac7<_0x28d691;
_0x587063++,_0x3c9ac7+=this['tilesize']){
_0xc76a85=_0x587063+_0x433f20;
if(_0xc76a85>=this['width']||0x0>_0xc76a85){
if(!this['repeat'])continue;
_0xc76a85=(_0xc76a85%this['width']+this['width'])%this['width'];

}if(_0xc76a85=this['data'][_0x2d1c99][_0xc76a85])(_0x31c97d=this['anims'][_0xc76a85-0x1])?_0x31c97d['draw'](_0x3c9ac7,_0x5bdf09):this['tiles']['drawTile'](_0x3c9ac7,_0x5bdf09,_0xc76a85-0x1,this['tilesize']);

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

},'loadLevel':function(_0x5bb6c0){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x25814c=0x0;
_0x25814c<_0x5bb6c0['entities']['length'];
_0x25814c++){
var _0x3bc268=_0x5bb6c0['entities'][_0x25814c];
this['spawnEntity'](_0x3bc268['type'],_0x3bc268['x'],_0x3bc268['y'],_0x3bc268['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x25814c=0x0;
_0x25814c<_0x5bb6c0['layer']['length'];
_0x25814c++)if(_0x3bc268=_0x5bb6c0['layer'][_0x25814c],'collision'==_0x3bc268['name'])this['collisionMap']=new ig['CollisionMap'](_0x3bc268['tilesize'],_0x3bc268['data']);
else{
var _0x37e851=new ig['BackgroundMap'](_0x3bc268['tilesize'],_0x3bc268['data'],_0x3bc268['tilesetName']);
_0x37e851['anims']=this['backgroundAnims'][_0x3bc268['tilesetName']]||{

};
_0x37e851['repeat']=_0x3bc268['repeat'];
_0x37e851['distance']=_0x3bc268['distance'];
_0x37e851['foreground']=!!_0x3bc268['foreground'];
_0x37e851['preRender']=!!_0x3bc268['preRender'];
_0x37e851['name']=_0x3bc268['name'];
this['backgroundMaps']['push'](_0x37e851);

}for(_0x25814c=0x0;
_0x25814c<this['entities']['length'];
_0x25814c++)this['entities'][_0x25814c]['ready']();

},'loadLevelDeferred':function(_0x2d1789){
this['_levelToLoad']=_0x2d1789;

},'getMapByName':function(_0x17b62a){
if('collision'==_0x17b62a)return this['collisionMap'];
for(var _0xcc204b=0x0;
_0xcc204b<this['backgroundMaps']['length'];
_0xcc204b++)if(this['backgroundMaps'][_0xcc204b]['name']==_0x17b62a)return this['backgroundMaps'][_0xcc204b];
return null;

},'getEntityByName':function(_0x13d035){
return this['namedEntities'][_0x13d035];

},'getEntitiesByType':function(_0x5f0b4f){
_0x5f0b4f='string'===typeof _0x5f0b4f?ig['global'][_0x5f0b4f]:_0x5f0b4f;
for(var _0x51e7be=[],_0x18be87=0x0;
_0x18be87<this['entities']['length'];
_0x18be87++){
var _0x28a891=this['entities'][_0x18be87];
_0x28a891 instanceof _0x5f0b4f&&!_0x28a891['_killed']&&_0x51e7be['push'](_0x28a891);

}return _0x51e7be;

},'spawnEntity':function(_0x13bf74,_0x27ff0c,_0x2776aa,_0x2bebc2){
var _0x1a79ba='string'===typeof _0x13bf74?ig['global'][_0x13bf74]:_0x13bf74;
if(!_0x1a79ba)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x13bf74;
_0x13bf74=new _0x1a79ba(_0x27ff0c,_0x2776aa,_0x2bebc2||{

});
this['entities']['push'](_0x13bf74);
_0x13bf74['name']&&(this['namedEntities'][_0x13bf74['name']]=_0x13bf74);
return _0x13bf74;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x1787eb){
_0x1787eb['name']&&delete this['namedEntities'][_0x1787eb['name']];
_0x1787eb['_killed']=!0x0;
_0x1787eb['type']=ig['Entity']['TYPE']['NONE'];
_0x1787eb['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x1787eb['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x1787eb);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x51dc91=0x0;
_0x51dc91<this['_deferredKill']['length'];
_0x51dc91++)this['_deferredKill'][_0x51dc91]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x51dc91]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x2c0181 in this['backgroundAnims']){
var _0x51dc91=this['backgroundAnims'][_0x2c0181],_0x418020;
for(_0x418020 in _0x51dc91)_0x51dc91[_0x418020]['update']();

}
},'updateEntities':function(){
for(var _0x1dba6b=0x0;
_0x1dba6b<this['entities']['length'];
_0x1dba6b++){
var _0x2d789e=this['entities'][_0x1dba6b];
_0x2d789e['_killed']||_0x2d789e['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x57fefe;
for(_0x57fefe=0x0;
_0x57fefe<this['backgroundMaps']['length'];
_0x57fefe++){
var _0xed938d=this['backgroundMaps'][_0x57fefe];
if(_0xed938d['foreground'])break;
_0xed938d['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0xed938d['draw']();

}this['drawEntities']();
for(_0x57fefe;
_0x57fefe<this['backgroundMaps']['length'];
_0x57fefe++)_0xed938d=this['backgroundMaps'][_0x57fefe],_0xed938d['setScreenPos'](this['screen']['x'],this['screen']['y']),_0xed938d['draw']();

},'drawEntities':function(){
for(var _0x5ef3a6=0x0;
_0x5ef3a6<this['entities']['length'];
_0x5ef3a6++)this['entities'][_0x5ef3a6]['draw']();

},'checkEntities':function(){
for(var _0x19d0e8={

},_0x3e0ba3=0x0;
_0x3e0ba3<this['entities']['length'];
_0x3e0ba3++){
var _0x1bb19f=this['entities'][_0x3e0ba3];
if(!(_0x1bb19f['type']==ig['Entity']['TYPE']['NONE']&&_0x1bb19f['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x1bb19f['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x183c6a={

},_0x3b15df=Math['floor'](_0x1bb19f['pos']['y']/this['cellSize']),_0x2eec5a=Math['floor']((_0x1bb19f['pos']['x']+_0x1bb19f['size']['x'])/this['cellSize'])+0x1,_0x216fe0=Math['floor']((_0x1bb19f['pos']['y']+_0x1bb19f['size']['y'])/this['cellSize'])+0x1,_0x33124a=Math['floor'](_0x1bb19f['pos']['x']/this['cellSize']);
_0x33124a<_0x2eec5a;
_0x33124a++)for(var _0x5ea762=_0x3b15df;
_0x5ea762<_0x216fe0;
_0x5ea762++)if(_0x19d0e8[_0x33124a])if(_0x19d0e8[_0x33124a][_0x5ea762]){
for(var _0x487f9b=_0x19d0e8[_0x33124a][_0x5ea762],_0x1d500a=0x0;
_0x1d500a<_0x487f9b['length'];
_0x1d500a++)_0x1bb19f['touches'](_0x487f9b[_0x1d500a])&&!_0x183c6a[_0x487f9b[_0x1d500a]['id']]&&(_0x183c6a[_0x487f9b[_0x1d500a]['id']]=!0x0,ig['Entity']['checkPair'](_0x1bb19f,_0x487f9b[_0x1d500a]));
_0x487f9b['push'](_0x1bb19f);

}else _0x19d0e8[_0x33124a][_0x5ea762]=[_0x1bb19f];
else _0x19d0e8[_0x33124a]={

},_0x19d0e8[_0x33124a][_0x5ea762]=[_0x1bb19f];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x250293,_0x3483bc){
return _0x250293['zIndex']-_0x3483bc['zIndex'];

},'POS_X':function(_0x1877fb,_0x567ce5){
return _0x1877fb['pos']['x']+_0x1877fb['size']['x']-(_0x567ce5['pos']['x']+_0x567ce5['size']['x']);

},'POS_Y':function(_0x4b1596,_0x44bb45){
return _0x4b1596['pos']['y']+_0x4b1596['size']['y']-(_0x44bb45['pos']['y']+_0x44bb45['size']['y']);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x3716c0,_0x5b119b){
_0x5b119b['imageSmoothingEnabled']=_0x5b119b['msImageSmoothingEnabled']=_0x5b119b['mozImageSmoothingEnabled']=_0x5b119b['oImageSmoothingEnabled']=!0x1;
_0x3716c0['style']['imageRendering']='-moz-crisp-edges';
_0x3716c0['style']['imageRendering']='-o-crisp-edges';
_0x3716c0['style']['imageRendering']='-webkit-optimize-contrast';
_0x3716c0['style']['imageRendering']='crisp-edges';
_0x3716c0['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x255af6,_0x3fb229){
_0x3fb229['imageSmoothingEnabled']=_0x3fb229['msImageSmoothingEnabled']=_0x3fb229['mozImageSmoothingEnabled']=_0x3fb229['oImageSmoothingEnabled']=!0x0;
_0x255af6['style']['imageRendering']='';
_0x255af6['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x3dd296=!0x1;
try{
_0x3dd296=window['self']!==window['top'],!0x1===_0x3dd296&&(_0x3dd296=0x0<window['frames']['length']);

}catch(_0x1eec22){
_0x3dd296=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x39e660){
var _0x5e0b60=_0x39e660['target']['tagName'];
if(!('INPUT'==_0x5e0b60||'TEXTAREA'==_0x5e0b60))if(_0x5e0b60='keydown'==_0x39e660['type']?_0x39e660['keyCode']:0x2==_0x39e660['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x3dd296&&0x0>_0x5e0b60&&window['focus'](),('touchstart'==_0x39e660['type']||'mousedown'==_0x39e660['type'])&&this['mousemove'](_0x39e660),_0x5e0b60=this['bindings'][_0x5e0b60])this['actions'][_0x5e0b60]=!0x0,this['locks'][_0x5e0b60]||(this['presses'][_0x5e0b60]=!0x0,this['locks'][_0x5e0b60]=!0x0),_0x39e660['stopPropagation'](),_0x39e660['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x2fc086){
var _0x2721aa=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x2a3f46={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2a3f46=ig['system']['canvas']['getBoundingClientRect']());
_0x2fc086=_0x2fc086['touches']?_0x2fc086['touches'][0x0]:_0x2fc086;
this['mouse']['x']=(_0x2fc086['clientX']-_0x2a3f46['left'])/_0x2721aa;
this['mouse']['y']=(_0x2fc086['clientY']-_0x2a3f46['top'])/_0x2721aa;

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

},'addEvent':function(_0x37a2a1,_0x6a26d7,_0x182086,_0xe20b5b){
if(this['JQUERYAVAILABLE'])_0x37a2a1['on'](_0x6a26d7,_0x182086);
else _0x37a2a1['addEventListener'](_0x6a26d7,_0x182086,_0xe20b5b);

},'create':function(_0x5eb3b3){
return this['JQUERYAVAILABLE']?$('<'+_0x5eb3b3+'>'):ig['$new'](_0x5eb3b3);

},'getElementByClass':function(_0x4bc5c2){
return this['JQUERYAVAILABLE']?$('.'+_0x4bc5c2):document['getElementsByClassName'](_0x4bc5c2);

},'getElementById':function(_0x38dfa8){
return this['JQUERYAVAILABLE']?0x0<$(_0x38dfa8)['length']?$(_0x38dfa8):null:ig['$'](_0x38dfa8);

},'appendChild':function(_0x41fbb7,_0x214408){
this['JQUERYAVAILABLE']?_0x41fbb7['append'](_0x214408):_0x41fbb7['appendChild'](_0x214408);

},'appendToBody':function(_0x18dc5a){
this['JQUERYAVAILABLE']?$('body')['append'](_0x18dc5a):document['body']['appendChild'](_0x18dc5a);

},'resize':function(_0x508fca,_0x99af4,_0x3ce822){
if(this['JQUERYAVAILABLE'])_0x508fca['width'](_0x99af4['toFixed'](0x2)),_0x508fca['height'](_0x3ce822['toFixed'](0x2));
else{
var _0x44e074=_0x508fca['style']['visibility'];
_0x99af4='width:'+_0x99af4['toFixed'](0x2)+'px;
\x20height:'+_0x3ce822['toFixed'](0x2)+'px;
';
this['attr'](_0x508fca,'style',_0x99af4);
_0x508fca['style']['visibility']=_0x44e074;

}
},'resizeOffsetLeft':function(_0x1330ee,_0x5354c9,_0x40e479,_0x462baa){
if(this['JQUERYAVAILABLE'])_0x1330ee['width'](_0x5354c9['toFixed'](0x2)),_0x1330ee['height'](_0x40e479['toFixed'](0x2)),_0x1330ee['css']('left',_0x462baa);
else{
var _0x36fc20=_0x1330ee['style']['visibility'];
_0x5354c9='width:'+_0x5354c9['toFixed'](0x2)+'px;
\x20height:'+_0x40e479['toFixed'](0x2)+'px;
\x20left:\x20'+_0x462baa['toFixed'](0x2)+'px;
';
this['attr'](_0x1330ee,'style',_0x5354c9);
_0x1330ee['style']['visibility']=_0x36fc20;

}
},'resizeOffset':function(_0x45cd14,_0x5bbabe,_0x87e6ec,_0x2afc93,_0x28b6d1){
if(this['JQUERYAVAILABLE'])_0x45cd14['width'](_0x5bbabe['toFixed'](0x2)),_0x45cd14['height'](_0x87e6ec['toFixed'](0x2)),_0x45cd14['css']('left',_0x2afc93),_0x45cd14['css']('top',_0x28b6d1);
else{
var _0x16cfc7=_0x45cd14['style']['visibility'];
_0x5bbabe='width:'+_0x5bbabe['toFixed'](0x2)+'px;
\x20height:'+_0x87e6ec['toFixed'](0x2)+'px;
\x20left:\x20'+_0x2afc93['toFixed'](0x2)+'px;
\x20top:\x20'+_0x28b6d1['toFixed'](0x2)+'px;
';
this['attr'](_0x45cd14,'style',_0x5bbabe);
_0x45cd14['style']['visibility']=_0x16cfc7;

}
},'css':function(_0x2134ae,_0x43eca8){
if(this['JQUERYAVAILABLE'])_0x2134ae['css'](_0x43eca8);
else{
var _0x16d8fd='',_0x61aaaf;
for(_0x61aaaf in _0x43eca8)_0x16d8fd+=_0x61aaaf+':'+_0x43eca8[_0x61aaaf]+';
';
this['attr'](_0x2134ae,'style',_0x16d8fd);

}
},'getOffsets':function(_0x6c5dc5){
return this['JQUERYAVAILABLE']?(_0x6c5dc5=_0x6c5dc5['offset'](),{
'left':_0x6c5dc5['left'],'top':_0x6c5dc5['top']
}):{
'left':_0x6c5dc5['offsetLeft'],'top':_0x6c5dc5['offsetTop']
};

},'attr':function(_0x241925,_0x2a4da3,_0x692aa2){
if('undefined'===typeof _0x692aa2)return this['JQUERYAVAILABLE']?_0x241925['attr'](_0x2a4da3):_0x241925['getAttribute'](_0x2a4da3);
this['JQUERYAVAILABLE']?_0x241925['attr'](_0x2a4da3,_0x692aa2):_0x241925['setAttribute'](_0x2a4da3,_0x692aa2);

},'show':function(_0x4f2314){
this['JQUERYAVAILABLE']?(_0x4f2314['show'](),_0x4f2314['css']('visibility','visible')):_0x4f2314&&(_0x4f2314['style']?_0x4f2314['style']['visibility']='visible':_0x4f2314[0x0]&&(_0x4f2314[0x0]['style']['visibility']='visible'));

},'hide':function(_0x4755ce){
this['JQUERYAVAILABLE']?(_0x4755ce['hide'](),_0x4755ce['css']('visibility','hidden')):_0x4755ce&&(_0x4755ce['style']?_0x4755ce['style']['visibility']='hidden':_0x4755ce[0x0]&&(_0x4755ce[0x0]['style']['visibility']='hidden'));

},'getQueryVariable':function(_0x33ca10){
for(var _0x17258e=window['location']['search']['substring'](0x1)['split']('&'),_0x1eba26=0x0;
_0x1eba26<_0x17258e['length'];
_0x1eba26++){
var _0x140cd0=_0x17258e[_0x1eba26]['split']('=');
if(decodeURIComponent(_0x140cd0[0x0])==_0x33ca10)return decodeURIComponent(_0x140cd0[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x536eec=this['getQueryVariable']('device');
if(_0x536eec)switch(_0x536eec){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x76af27=this['getQueryVariable']('force-rotate');
if(_0x76af27)switch(_0x76af27){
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
Vector2=function(_0xacc859,_0x74c21f){
this['x']=_0xacc859||0x0;
this['y']=_0x74c21f||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x23ec3f){
typeof _0x23ec3f===this['valType']&&(this['y']=_0x23ec3f);
return this['y'];

},'col':function(_0x4964db){
typeof _0x4964db===this['valType']&&(this['x']=_0x4964db);
return this['x'];

},'add':function(_0x37f985){
_0x37f985 instanceof Vector2?(this['x']+=_0x37f985['x'],this['y']+=_0x37f985['y']):(this['x']+=_0x37f985,this['y']+=_0x37f985);
return this;

},'sub':function(_0x9bac5a){
_0x9bac5a instanceof Vector2?(this['x']-=_0x9bac5a['x'],this['y']-=_0x9bac5a['y']):(this['x']-=_0x9bac5a,this['y']-=_0x9bac5a);
return this;

},'mul':function(_0x2655e2){
_0x2655e2 instanceof Vector2?(this['x']*=_0x2655e2['x'],this['y']*=_0x2655e2['y']):(this['x']*=_0x2655e2,this['y']*=_0x2655e2);
return this;

},'div':function(_0x386142){
_0x386142 instanceof Vector2?(0x0!=_0x386142['x']&&(this['x']/=_0x386142['x']),0x0!=_0x386142['y']&&(this['y']/=_0x386142['y'])):0x0!=_0x386142&&(this['x']/=_0x386142,this['y']/=_0x386142);
return this;

},'equals':function(_0x277de7){
return this['x']==_0x277de7['x']&&this['y']==_0x277de7['y'];

},'dot':function(_0x22305c){
return this['x']*_0x22305c['x']+this['y']*_0x22305c['y'];

},'cross':function(_0x2d9983){
return this['x']*_0x2d9983['y']-this['y']*_0x2d9983['x'];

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

},'angleTo':function(_0x256c24){
return Math['acos'](this['dot'](_0x256c24)/(this['length']()*_0x256c24['length']()));

},'toArray':function(_0x419f83){
return[this['x'],this['y']]['slice'](0x0,_0x419f83||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x21bba7,_0xd23d0a){
this['x']=_0x21bba7;
this['y']=_0xd23d0a;
return this;

},'unit':function(){
var _0x49f39e=this['length']();
if(0x0<_0x49f39e)return new Vector2(this['x']/_0x49f39e,this['y']/_0x49f39e);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x1bc30c=this['x'];
this['x']=-this['y'];
this['y']=_0x1bc30c;
return this;

},'turnLeft':function(){
var _0x38a731=this['x'];
this['x']=this['y'];
this['y']=-_0x38a731;
return this;

},'rotate':function(_0x1299be){
var _0x11f86b=this['clone']();
this['x']=_0x11f86b['x']*Math['cos'](_0x1299be)-_0x11f86b['y']*Math['sin'](_0x1299be);
this['y']=_0x11f86b['x']*Math['sin'](_0x1299be)+_0x11f86b['y']*Math['cos'](_0x1299be);
return this;

}
};
Vector2['negative']=function(_0xa0ee43){
return new Vector2(-_0xa0ee43['x'],-_0xa0ee43['y']);

};
Vector2['add']=function(_0x40e283,_0x10f43f){
return _0x10f43f instanceof Vector2?new Vector2(_0x40e283['x']+_0x10f43f['x'],_0x40e283['y']+_0x10f43f['y']):new Vector2(_0x40e283['x']+v,_0x40e283['y']+v);

};
Vector2['subtract']=function(_0xf9742b,_0xb936da){
return _0xb936da instanceof Vector2?new Vector2(_0xf9742b['x']-_0xb936da['x'],_0xf9742b['y']-_0xb936da['y']):new Vector2(_0xf9742b['x']-v,_0xf9742b['y']-v);

};
Vector2['multiply']=function(_0x343587,_0x1220fb){
return _0x1220fb instanceof Vector2?new Vector2(_0x343587['x']*_0x1220fb['x'],_0x343587['y']*_0x1220fb['y']):new Vector2(_0x343587['x']*v,_0x343587['y']*v);

};
Vector2['divide']=function(_0x3e6d6e,_0x235b7a){
return _0x235b7a instanceof Vector2?new Vector2(_0x3e6d6e['x']/_0x235b7a['x'],_0x3e6d6e['y']/_0x235b7a['y']):new Vector2(_0x3e6d6e['x']/v,_0x3e6d6e['y']/v);

};
Vector2['equals']=function(_0x414dff,_0x21a564){
return _0x414dff['x']==_0x21a564['x']&&_0x414dff['y']==_0x21a564['y'];

};
Vector2['dot']=function(_0x4604d6,_0x5ba65f){
return _0x4604d6['x']*_0x5ba65f['x']+_0x4604d6['y']*_0x5ba65f['y'];

};
Vector2['cross']=function(_0x32ccfa,_0x52c340){
return _0x32ccfa['x']*_0x52c340['y']-_0x32ccfa['y']*_0x52c340['x'];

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
},'init':function(_0x4444d9){
this['domHandler']=_0x4444d9;
if('undefined'===typeof _0x4444d9)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x4715d8=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x4715d8['x'],this['mobile']['actualSize']['y']/_0x4715d8['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x360c88=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x360c88=_0x360c88['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x4715d8['x']*_0x360c88;
this['mobile']['actualSize']['y']=_0x4715d8['y']*_0x360c88;
this['scaleRatioMultiplier']['x']=_0x360c88;
this['scaleRatioMultiplier']['y']=_0x360c88;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x4715d8=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x4715d8['x'],this['desktop']['actualSize']['y']/_0x4715d8['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x360c88=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x360c88=_0x360c88['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x4715d8['x']*_0x360c88,this['desktop']['actualSize']['y']=_0x4715d8['y']*_0x360c88,this['scaleRatioMultiplier']['x']=_0x360c88,this['scaleRatioMultiplier']['y']=_0x360c88);

},'resizeLayers':function(){
for(var _0x134ce3=0x0;
_0x134ce3<this['coreDivsToResize']['length'];
_0x134ce3++){
var _0x1c1807=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x134ce3]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x31146d=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x1254be=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x31146d&&(_0x31146d=0x0);
0x0>_0x1254be&&(_0x1254be=0x0);
ig['domHandler']['resizeOffset'](_0x1c1807,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x31146d,_0x1254be);
var _0x586973=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x1c1807,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x586973=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x31146d=Math['min'](_0x586973['x'],_0x586973['y']),_0x586973=this['mobile']['actualResolution']['y']*_0x31146d,_0x5ed341=this['mobile']['actualResolution']['x']*_0x31146d,_0x31146d=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x586973/0x2),_0x1254be=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x5ed341/0x2);
0x0>_0x31146d&&(_0x31146d=0x0);
0x0>_0x1254be&&(_0x1254be=0x0);
ig['domHandler']['resizeOffset'](_0x1c1807,Math['floor'](_0x586973),Math['floor'](_0x5ed341),_0x31146d,_0x1254be);

}
}else ig['domHandler']['resize'](_0x1c1807,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x1c1807,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x31146d=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x1254be=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x31146d&&(_0x31146d=0x0),0x0>_0x1254be&&(_0x1254be=0x0),ig['domHandler']['resizeOffset'](_0x1c1807,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x31146d,_0x1254be));

}for(var _0x3aee9f in this['adsToResize'])_0x134ce3=ig['domHandler']['getElementById']('#'+_0x3aee9f),_0x1c1807=ig['domHandler']['getElementById']('#'+_0x3aee9f+'-Box'),_0x586973=(window['innerWidth']-this['adsToResize'][_0x3aee9f]['box-width'])/0x2+'px',_0x31146d=(window['innerHeight']-this['adsToResize'][_0x3aee9f]['box-height'])/0x2+'px',_0x134ce3&&ig['domHandler']['css'](_0x134ce3,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x1c1807&&ig['domHandler']['css'](_0x1c1807,{
'left':_0x586973,'top':_0x31146d
});
_0x134ce3=ig['domHandler']['getElementById']('#canvas');
_0x1c1807=ig['domHandler']['getOffsets'](_0x134ce3);
_0x134ce3=_0x1c1807['left'];
_0x1c1807=_0x1c1807['top'];
_0x586973=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x3aee9f in this['dynamicClickableEntityDivs']){
_0x31146d=ig['domHandler']['getElementById']('#'+_0x3aee9f);
if(ig['ua']['mobile']){
var _0x5ed341=this['dynamicClickableEntityDivs'][_0x3aee9f]['entity_pos_x'],_0x2aab17=this['dynamicClickableEntityDivs'][_0x3aee9f]['entity_pos_y'],_0x457dde=this['dynamicClickableEntityDivs'][_0x3aee9f]['width'],_0x1254be=this['dynamicClickableEntityDivs'][_0x3aee9f]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x5ed341=Math['floor'](_0x134ce3+_0x5ed341*this['scaleRatioMultiplier']['x'])+'px',_0x2aab17=Math['floor'](_0x1c1807+_0x2aab17*this['scaleRatioMultiplier']['y'])+'px',_0x457dde=Math['floor'](_0x457dde*this['scaleRatioMultiplier']['x'])+'px',_0x1254be=Math['floor'](_0x1254be*this['scaleRatioMultiplier']['y'])+'px'):(_0x5ed341=Math['floor'](_0x5ed341*this['sizeRatio']['x'])+'px',_0x2aab17=Math['floor'](_0x2aab17*this['sizeRatio']['y'])+'px',_0x457dde=Math['floor'](_0x457dde*this['sizeRatio']['x'])+'px',_0x1254be=Math['floor'](_0x1254be*this['sizeRatio']['y'])+'px');

}else _0x5ed341=this['dynamicClickableEntityDivs'][_0x3aee9f]['entity_pos_x'],_0x2aab17=this['dynamicClickableEntityDivs'][_0x3aee9f]['entity_pos_y'],_0x457dde=this['dynamicClickableEntityDivs'][_0x3aee9f]['width'],_0x1254be=this['dynamicClickableEntityDivs'][_0x3aee9f]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x5ed341=Math['floor'](_0x5ed341*this['sizeRatio']['x'])+'px',_0x2aab17=Math['floor'](_0x2aab17*this['sizeRatio']['y'])+'px',_0x457dde=Math['floor'](_0x457dde*this['sizeRatio']['x'])+'px',_0x1254be=Math['floor'](_0x1254be*this['sizeRatio']['y'])+'px'):(_0x5ed341=Math['floor'](_0x134ce3+_0x5ed341*this['scaleRatioMultiplier']['x'])+'px',_0x2aab17=Math['floor'](_0x1c1807+_0x2aab17*this['scaleRatioMultiplier']['y'])+'px',_0x457dde=Math['floor'](_0x457dde*this['scaleRatioMultiplier']['x'])+'px',_0x1254be=Math['floor'](_0x1254be*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x31146d,{
'float':'left','position':'absolute','left':_0x5ed341,'top':_0x2aab17,'width':_0x457dde,'height':_0x1254be,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x3aee9f]['font-size']&&ig['domHandler']['css'](_0x31146d,{
'font-size':this['dynamicClickableEntityDivs'][_0x3aee9f]['font-size']*_0x586973+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x5889c0=!0x1,_0x5889c0=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x368816=this['domHandler']['getElementById']('#orientate'),_0xc1c967=this['domHandler']['getElementById']('#game');
_0x5889c0?(this['domHandler']['show'](_0x368816),this['domHandler']['hide'](_0xc1c967),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0xc1c967),this['domHandler']['hide'](_0x368816),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x1d6fe4 in this['adsToResize']){
var _0x468a25=ig['domHandler']['getElementById']('#'+_0x1d6fe4),_0x1ec8d6=ig['domHandler']['getElementById']('#'+_0x1d6fe4+'-Box'),_0x2455ec=(window['innerWidth']-this['adsToResize'][_0x1d6fe4]['box-width'])/0x2+'px',_0x289c9f=(window['innerHeight']-this['adsToResize'][_0x1d6fe4]['box-height'])/0x2+'px';
_0x468a25&&ig['domHandler']['css'](_0x468a25,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x1ec8d6&&ig['domHandler']['css'](_0x1ec8d6,{
'left':_0x2455ec,'top':_0x289c9f
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x4ddf87){
_0x4ddf87['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x496f9a){
_0x496f9a['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x34a406){
_0x34a406['preventDefault']();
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
document['ontouchmove']=function(_0x1b5487){
window['scrollTo'](0x0,0x1);
_0x1b5487['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x197dcc=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x1a7380='ontouchstart'in document['documentElement'];
if(_0x197dcc&&_0x1a7380){
var _0x260bbf=_0x197dcc=!0x1,_0x3c3d62=0x0,_0x43a07c=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x197dcc=!0x0);

}catch(_0x473543){

}try{
if(_0x197dcc)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x5a89a8){

}_0x197dcc=document['head']||document['body'];
_0x1a7380=document['createElement']('style');
_0x1a7380['type']='text/css';
_0x1a7380['styleSheet']?_0x1a7380['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x1a7380['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x197dcc['appendChild'](_0x1a7380);
try{
addEventListener('test',null,{
get 'passive'(){
_0x260bbf=!0x0;

}
});

}catch(_0x4ca4d0){

}document['addEventListener']('touchstart',function(_0x25d512){
0x1===_0x25d512['touches']['length']&&(_0x3c3d62=_0x25d512['touches'][0x0]['clientY'],_0x43a07c=0x0===window['pageYOffset']);

},!!_0x260bbf&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x40ff64){
var _0x1de56b;
if(_0x1de56b=_0x43a07c){
_0x43a07c=!0x1;
_0x1de56b=_0x40ff64['touches'][0x0]['clientY'];
var _0x5e8b8a=_0x1de56b-_0x3c3d62;
_0x1de56b=(_0x3c3d62=_0x1de56b,0x0<_0x5e8b8a);

}if(_0x1de56b)return _0x40ff64['preventDefault']();

},!!_0x260bbf&&{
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
},'run':function(_0xebd117,_0x25037e){
if(this['apiAvailable'][_0xebd117])this['apiAvailable'][_0xebd117](_0x25037e);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x138013){
this['debug']&&console['log']('play\x20sound\x20',_0x138013);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x29e6de){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x29e6de?this['stayMuteFlag']=!0x0:_0x29e6de&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x278ad4){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x278ad4?this['stayMuteFlag']=!0x1:_0x278ad4&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x46c23a,_0x4fd751){
this['parent'](_0x46c23a,_0x4fd751);
for(var _0x5a5a10 in _0x46c23a)this['soundList'][_0x5a5a10]=_0x5a5a10,ig['music']['add'](_0x46c23a[_0x5a5a10]['path']+'.*',_0x5a5a10);
_0x4fd751&&_0x4fd751['loop']&&(ig['music']['loop']=_0x4fd751['loop']);

},'play':function(_0x36cbf0){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x36cbf0?ig['music']['play'](_0x36cbf0):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x22b1fe){
console['log']('impactmusic:',_0x22b1fe);
ig['music']['volume']=0x0>_0x22b1fe?0x0:isNaN(_0x22b1fe)?0x1:0x1<_0x22b1fe?0x1:_0x22b1fe;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x12fb3f){
this['parent'](_0x12fb3f);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0xa96745){
this['parent'](_0xa96745);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x40a7bc,_0x1437dc){
this['parent'](_0x40a7bc,_0x1437dc);
for(var _0x2363c7 in _0x40a7bc){
var _0x3a0906=new ig['Sound'](_0x40a7bc[_0x2363c7]['path']+'.*');
this['soundList'][_0x2363c7]=_0x3a0906;

}
},'play':function(_0x6dd220){
this['stayMuteFlag']||('object'===typeof _0x6dd220?(console['log'](_0x6dd220+'\x20exists'),_0x6dd220['play']()):'string'===typeof _0x6dd220&&this['soundList'][_0x6dd220]['play']());

},'stop':function(_0x547efa){
this['parent'](_0x547efa);
_0x547efa['stop']();

},'volume':function(_0x5269f8){
ig['soundManager']['volume']=0x0>_0x5269f8?0x0:isNaN(_0x5269f8)?0x1:0x1<_0x5269f8?0x1:_0x5269f8;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x5d6e91){
this['parent'](_0x5d6e91);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x642b6a){
this['parent'](_0x642b6a);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x5b3511,_0x1f96f8){
this['parent'](_0x5b3511,_0x1f96f8);
for(var _0x5e06a3 in _0x5b3511){
var _0x126bcc=_0x5b3511[_0x5e06a3]['path'],_0x126bcc=new Howl({
'src':[_0x126bcc+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x126bcc+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x5e06a3]=_0x126bcc;

}
},'play':function(_0xe5bbac){
this['stayMuteFlag']||('object'===typeof _0xe5bbac?_0xe5bbac['play']():'string'===typeof _0xe5bbac&&this['soundList'][_0xe5bbac]['play']());

},'stop':function(_0x360c7a){
this['parent'](_0x360c7a);
'object'===typeof _0x360c7a?_0x360c7a['stop']():'string'===typeof _0x360c7a&&this['soundList'][_0x360c7a]['stop']();

},'volume':function(_0x4007e8){
for(var _0x1e5ac1 in this['soundList']){
if(0x0>_0x4007e8){
this['soundList'][_0x1e5ac1]['volume'](0x0);
break;

}isNaN(_0x4007e8)?this['soundList'][_0x1e5ac1]['volume'](0x1):0x1<_0x4007e8?this['soundList'][_0x1e5ac1]['volume'](0x1):this['soundList'][_0x1e5ac1]['volume'](_0x4007e8);

}
},'getVolume':function(){
for(var _0x4683d7 in this['soundList'])return this['soundList'][_0x4683d7]['volume']();

},'mute':function(_0x485ec8){
this['parent'](_0x485ec8);
Howler['mute'](!0x0);

},'unmute':function(_0x3457a6){
this['parent'](_0x3457a6);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x16d986,_0x1e6f44){
this['parent'](_0x16d986,_0x1e6f44);
for(var _0x9c79d1 in _0x16d986){
var _0x28078f=_0x16d986[_0x9c79d1]['path'],_0x28078f=new Howl({
'src':[_0x28078f+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x28078f+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x9c79d1]=_0x28078f;

}
},'play':function(_0x5e80a7){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x5e80a7)this['bgmPlaying']=!0x0,_0x5e80a7['play']();
else if('string'===typeof _0x5e80a7)this['bgmPlaying']=!0x0,this['soundList'][_0x5e80a7]['play']();
else for(var _0x3af144 in this['soundList']){
this['soundList'][_0x3af144]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x47c0fd){
this['parent'](_0x47c0fd);
if(this['bgmPlaying']){
for(var _0x26eb00 in this['soundList'])this['soundList'][_0x26eb00]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x2e99f9){
console['log']('howler',_0x2e99f9);
for(var _0x13e094 in this['soundList']){
if(0x0>_0x2e99f9){
this['soundList'][_0x13e094]['volume'](0x0);
break;

}isNaN(_0x2e99f9)?this['soundList'][_0x13e094]['volume'](0x1):0x1<_0x2e99f9?this['soundList'][_0x13e094]['volume'](0x1):this['soundList'][_0x13e094]['volume'](_0x2e99f9);

}
},'getVolume':function(){
for(var _0x4e91ac in this['soundList'])return this['soundList'][_0x4e91ac]['volume']();

},'mute':function(_0x10d506){
this['parent'](_0x10d506);
Howler['mute'](!0x0);

},'unmute':function(_0xaf2794){
this['parent'](_0xaf2794);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0xc290fd,_0x18ebbf){
this['parent'](_0xc290fd,_0x18ebbf);
for(var _0x39661f in _0xc290fd){
this['soundList'][_0x39661f]=_0x39661f;
var _0x1dfc8=_0xc290fd[_0x39661f]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x1dfc8+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x1dfc8+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0xc290fd[_0x39661f]['startMp3'],'end':_0xc290fd[_0x39661f]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x3c37cf){
console['log']('jukebox:',_0x3c37cf);
0x0>=_0x3c37cf?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x3c37cf)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x3c37cf?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x3c37cf);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x16e898){
this['parent'](_0x16e898);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x115d3d){
this['parent'](_0x115d3d);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x13be47){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x3d5ded){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x2344d3){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x13be47));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x13be47,this['initWebAudio'](_0x13be47));

},'initWebAudio':function(_0x3c1e3e){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x42f3ad='start',_0x2df0f2='stop',_0xa2617f=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0xa2617f['start']&&(_0x42f3ad='noteOn');
this['webaudio']['compatibility']['start']=_0x42f3ad;
'function'!==typeof _0xa2617f['stop']&&(_0x2df0f2='noteOff');
this['webaudio']['compatibility']['stop']=_0x2df0f2;
for(var _0x189db9 in _0x3c1e3e){
this['soundList'][_0x189db9]=_0x189db9;
var _0x2df0f2=_0x3c1e3e[_0x189db9]['path'],_0x42f3ad=_0x2df0f2+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x31e9b6=_0x2df0f2+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x31e9b6=_0x42f3ad):(_0x2df0f2=navigator['userAgent']['toLowerCase'](),-0x1!=_0x2df0f2['indexOf']('safari')&&-0x1>=_0x2df0f2['indexOf']('chrome')&&(_0x31e9b6=_0x42f3ad),_0x2df0f2['indexOf']('win64')&&(_0x31e9b6=_0x42f3ad));
var _0x32a079=new XMLHttpRequest();
_0x32a079['open']('GET',_0x31e9b6,!0x0);
_0x32a079['responseType']='arraybuffer';
_0x32a079['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x32a079['response'],function(_0x15585e){
this['webaudio']['buffer']=_0x15585e;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x31e9b6+'\x22.');

});

}['bind'](this);
_0x32a079['send']();
if(0x4==_0x32a079['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x4eaacc){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x3c1e3e));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x43ae45=function(){
var _0x888411=webaudio['context'],_0xacc4b5=_0x888411['createBuffer'](0x1,0x1,0x5622),_0x2954db=_0x888411['createBufferSource']();
_0x2954db['buffer']=_0xacc4b5;
_0x2954db['connect'](_0x888411['destination']);
'undefined'===typeof _0x2954db['start']?_0x2954db['noteOn'](0x0):_0x2954db['start'](0x0);
setTimeout(function(){
(_0x2954db['playbackState']===_0x2954db['PLAYING_STATE']||_0x2954db['playbackState']===_0x2954db['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x43ae45,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x43ae45,!0x1);

}
},'initHTML5Audio':function(_0x5db567){
if(this['useHTML5Audio']&&this['audio']){
var _0xf34c2b=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0xf34c2b['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0xf34c2b['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0xf34c2b['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0xf34c2b['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0xf34c2b['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0xf34c2b['canPlayType']('audio/x-m4a;
')||_0xf34c2b['canPlayType']('audio/m4a;
')||_0xf34c2b['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0xf34c2b['canPlayType']('audio/x-mp4;
')||_0xf34c2b['canPlayType']('audio/mp4;
')||_0xf34c2b['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0xf34c2b['canPlayType']('audio/webm;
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
for(var _0x303cb0 in _0x5db567){
this['soundList'][_0x303cb0]=_0x303cb0;
var _0x55d6c2=_0x5db567[_0x303cb0]['path'],_0xf34c2b=_0x55d6c2+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x55d6c2=_0x55d6c2+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x3df07b=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x3df07b=_0xf34c2b:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x3df07b=_0x55d6c2);
if(_0x3df07b){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x3df07b=_0x55d6c2):(_0x5db567=navigator['userAgent']['toLowerCase'](),-0x1!=_0x5db567['indexOf']('safari')&&-0x1>=_0x5db567['indexOf']('chrome')&&(_0x3df07b=_0x55d6c2));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x3df07b;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x3df07b;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x310d37=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x310d37,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x310d37,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x1d386a,_0x2d55d5){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x2d55d5&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x28dd30='start',_0x1505c5='stop',_0x44ed89=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x44ed89['start']&&(_0x28dd30='noteOn');
this['webaudio']['compatibility']['start']=_0x28dd30;
'function'!==typeof _0x44ed89['stop']&&(_0x1505c5='noteOff');
this['webaudio']['compatibility']['stop']=_0x1505c5;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x46880c){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x1d386a||isNaN(_0x1d386a))_0x1d386a=0x0,this['pausedTime']&&(_0x1d386a=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x1d386a,this['webaudio']['buffer']['duration']-_0x1d386a),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x1d386a));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x1d386a);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x354a21=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x1d386a)&&(_0x1d386a=0x0,this['pausedTime']&&(_0x1d386a=this['pausedTime'])),_0x28dd30=this['_duration']-_0x1d386a,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x2553a9=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x2553a9;

}this['play']();

}['bind'](this),0x3e8*_0x28dd30+this['playDelay']),0x4===_0x354a21['readyState']||!_0x354a21['readyState']&&navigator['isCocoonJS'])_0x354a21['readyState']=0x4,_0x354a21['currentTime']=_0x1d386a,_0x354a21['muted']=this['muteFlag']||_0x354a21['muted'],_0x354a21['volume']=this['_volume'],setTimeout(function(){
_0x354a21['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x242ad6=function(){
typeof('function'==this['play'])&&(this['play'](),_0x354a21['removeEventListener']('canplaythrough',_0x242ad6,!0x1));

}['bind'](this);
_0x354a21['addEventListener']('canplaythrough',_0x242ad6,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x62d246=this['audio'];
0x4==_0x62d246['readyState']&&(this['pausedTime']=_0x62d246['currentTime'],_0x62d246['currentTime']=0x0,_0x62d246['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x2a840e){
if(isNaN(_0x2a840e)||null==_0x2a840e)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x2a840e,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x2eb92a){
this['parent'](_0x2eb92a);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x105ae1){
this['parent'](_0x105ae1);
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
},'collect':{
'path':'media/audio/game/collect'
},'time':{
'path':'media/audio/game/time'
},'click':{
'path':'media/audio/game/click'
},'jump':{
'path':'media/audio/game/jumpmed'
},'ohoh':{
'path':'media/audio/game/ohoh'
}
},'bgm':{
'background':{
'path':'media/audio/game/bgm','startOgg':0x0,'endOgg':21.463,'startMp3':0x0,'endMp3':21.463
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

},'checkBGM':function(){
return this['bgmPlayer']['stayMuteFlag'];

},'checkSFX':function(){
return this['sfxPlayer']['stayMuteFlag'];

},'muteSFX':function(_0x24e9fa){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x24e9fa);

},'muteBGM':function(_0xffdbf){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0xffdbf);

},'unmuteSFX':function(_0x508878){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x508878);

},'unmuteBGM':function(_0x468eab){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x468eab);

},'muteAll':function(_0x8242d8){
this['muteSFX'](_0x8242d8);
this['muteBGM'](_0x8242d8);

},'unmuteAll':function(_0xd48cf){
this['unmuteSFX'](_0xd48cf);
this['unmuteBGM'](_0xd48cf);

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
var _0xf059=this['getHiddenProp']();
_0xf059&&(_0xf059=_0xf059['replace'](/[H|h]idden/,'')+'visibilitychange',document['addEventListener'](_0xf059,this['visChange']));
window['addEventListener']('pagehide',function(){
ig['soundHandler']&&ig['soundHandler']['forceMuteAll']();

},!0x1);
window['addEventListener']('pageshow',function(){
ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},!0x1);

},'getHiddenProp':function(){
var _0x4d1594=['webkit','moz','ms','o'];
if('hidden'in document)return'hidden';
for(var _0x5ac3c9=0x0;
_0x5ac3c9<_0x4d1594['length'];
_0x5ac3c9++)if(_0x4d1594[_0x5ac3c9]+'Hidden'in document)return _0x4d1594[_0x5ac3c9]+'Hidden';
return null;

},'isHidden':function(){
var _0x10f999=this['getHiddenProp']();
return!_0x10f999?!0x1:document[_0x10f999];

},'visChange':function(){
ig['soundHandler']['isHidden']()?ig['soundHandler']&&ig['soundHandler']['forceMuteAll']():ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x1352d7;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x3d030f=this['bgmPlayer']['jukeboxPlayer'];
if(_0x3d030f){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x1352d7=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x3f8714=0.1;
ig['ua']['mobile']&&(_0x3f8714=0.115,ig['ua']['android']&&(_0x3f8714=0.45,_0x1352d7&&(_0x3f8714=0.3)));
_0x3d030f['settings']['spritemap']['music']&&(_0x1352d7=_0x3d030f['settings']['spritemap']['music']['end']-_0x3f8714,_0x3d030f['getCurrentTime']()>=_0x1352d7&&(_0x1352d7=_0x3d030f['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x3d030f['play'](_0x1352d7,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x3f8714)):_0x3d030f['setCurrentTime'](_0x1352d7)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x1352d7=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x3f8714=0.1,ig['ua']['mobile']&&(_0x3f8714=0.115,ig['ua']['android']&&(_0x3f8714=0.45,_0x1352d7&&(_0x3f8714=0.3))),_0x3d030f=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x3d030f=0.05),ig['music']['currentTrack']&&(_0x1352d7=ig['music']['currentTrack']['duration']-_0x3f8714,ig['music']['currentTrack']['currentTime']>=_0x1352d7&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x3d030f,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x3f8714)):ig['music']['currentTrack']['currentTime']=_0x3d030f)));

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

},'isSet':function(_0x4b7956){
return null!==this['get'](_0x4b7956);

},'initUnset':function(_0x1ed601,_0x48406d){
null===this['get'](_0x1ed601)&&this['set'](_0x1ed601,_0x48406d);

},'get':function(_0x2b07fe){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x2b07fe));

}catch(_0x28b58e){
return window['localStorage']['getItem'](_0x2b07fe);

}
},'getInt':function(_0x501996){
return~~this['get'](_0x501996);

},'getFloat':function(_0x1a7378){
return parseFloat(this['get'](_0x1a7378));

},'getBool':function(_0x3636ba){
return!!this['get'](_0x3636ba);

},'key':function(_0x769695){
return this['isCapable']()?window['localStorage']['key'](_0x769695):null;

},'set':function(_0x576823,_0xb9d789){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x576823,JSON['stringify'](_0xb9d789));

}catch(_0x1dd869){
console['log'](_0x1dd869);

}
},'setHighest':function(_0x48c925,_0x105aaa){
_0x105aaa>this['getFloat'](_0x48c925)&&this['set'](_0x48c925,_0x105aaa);

},'remove':function(_0x4d4fe8){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x4d4fe8);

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
for(var _0x535e6f in this['bindings']){
this[_0x535e6f]=_0x535e6f;
for(var _0x23d689=0x0;
_0x23d689<this['bindings'][_0x535e6f]['length'];
_0x23d689++)ig['input']['bind'](this['bindings'][_0x535e6f][_0x23d689],_0x535e6f);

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
for(var _0x1d1c7a in this['bindings']){
this[_0x1d1c7a]=_0x1d1c7a;
for(var _0x7f61de=0x0;
_0x7f61de<this['bindings'][_0x1d1c7a]['length'];
_0x7f61de++)ig['input']['bind'](this['bindings'][_0x1d1c7a][_0x7f61de],_0x1d1c7a);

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
var _0x2f811d=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x2f811d&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x2f811d;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x20133a){
return'object'==typeof _0x20133a?_0x20133a['pressed']:0x1==_0x20133a;

},'buttonDown':function(_0x563fa0){
if(_0x563fa0=this['bindings'][_0x563fa0])this['states'][_0x563fa0]=!0x0,this['downLocks'][_0x563fa0]||(this['presses'][_0x563fa0]=!0x0,this['downLocks'][_0x563fa0]=!0x0);

},'buttonUp':function(_0x8dc5e1){
if((_0x8dc5e1=this['bindings'][_0x8dc5e1])&&this['downLocks'][_0x8dc5e1]&&!this['upLocks'][_0x8dc5e1])this['states'][_0x8dc5e1]=!0x1,this['releases'][_0x8dc5e1]=!0x0,this['upLocks'][_0x8dc5e1]=!0x0;

},'clearPressed':function(){
for(var _0x30c11d in this['releases'])this['states'][_0x30c11d]=!0x1,this['downLocks'][_0x30c11d]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x1c637d,_0xf03d8d){
this['bindings'][_0x1c637d]=_0xf03d8d;

},'unbind':function(_0x5c8841){
this['releases'][this['bindings'][_0x5c8841]]=!0x0;
this['bindings'][_0x5c8841]=null;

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

},'state':function(_0x13da6f){
return this['states'][_0x13da6f];

},'pressed':function(_0x13e628){
return this['presses'][_0x13e628];

},'released':function(_0x373bff){
return this['releases'][_0x373bff];

},'clamp':function(_0x1053f2,_0x3ab709,_0x50e28d){
return _0x1053f2<_0x3ab709?_0x3ab709:_0x1053f2>_0x50e28d?_0x50e28d:_0x1053f2;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x45ce13 in this['bindings']){
for(var _0x16ea72=!0x1,_0x3f04e1=0x0;
_0x3f04e1<this['list']['length'];
_0x3f04e1++){
var _0x263334=this['list'][_0x3f04e1];
if(_0x263334&&_0x263334['buttons']&&this['buttonPressed'](_0x263334['buttons'][_0x45ce13])){
_0x16ea72=!0x0;
break;

}
}_0x16ea72?this['buttonDown'](_0x45ce13):this['buttonUp'](_0x45ce13);

}for(_0x3f04e1=0x0;
_0x3f04e1<this['list']['length'];
_0x3f04e1++)if((_0x263334=this['list'][_0x3f04e1])&&_0x263334['axes']){
_0x45ce13=_0x263334['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x16ea72=_0x263334['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x59b739=_0x263334['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x263334=_0x263334['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x45ce13)?0x0:_0x45ce13;
this['leftStick']['y']+=isNaN(_0x16ea72)?0x0:_0x16ea72;
this['rightStick']['x']+=isNaN(_0x59b739)?0x0:_0x59b739;
this['rightStick']['y']+=isNaN(_0x263334)?0x0:_0x263334;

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
for(var _0x51a417 in this['bindings'])for(var _0x29d0b0=0x0;
_0x29d0b0<this['bindings'][_0x51a417]['length'];
_0x29d0b0++)ig['gamepadInput']['bind'](this['bindings'][_0x51a417][_0x29d0b0],_0x51a417);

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
for(var _0x28ffe3=[],_0x59a8e6=0x0;
_0x59a8e6<ig['multitouchInput']['touches']['length'];
_0x59a8e6++){
var _0x3febaa=ig['multitouchInput']['touches'][_0x59a8e6];
_0x28ffe3['push']({
'x':_0x3febaa['x'],'y':_0x3febaa['y']
});

}return _0x28ffe3;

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

},'touchmove':function(_0x3afdec){
if(ig['ua']['touchDevice']){
var _0x3b2446=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5da20f=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x3b2446=ig['system']['scale']*(_0x3b2446/ ig['system']['realWidth']),_0x5da20f=ig['system']['scale']*(_0x5da20f/ ig['system']['realHeight']);
if(_0x3afdec['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x3afdec['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x4eab50={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4eab50=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x57a201=0x0;
_0x57a201<_0x3afdec['touches']['length'];
_0x57a201++){
var _0x4a895c=_0x3afdec['touches'][_0x57a201];
_0x4a895c&&this['touches']['push']({
'x':(_0x4a895c['clientX']-_0x4eab50['left'])/_0x3b2446,'y':(_0x4a895c['clientY']-_0x4eab50['top'])/_0x5da20f
});

}
}else this['windowMove'](_0x3afdec);

}
},'touchdown':function(_0x47ff0f){
var _0x167e67=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x25deed=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x167e67=ig['system']['scale']*(_0x167e67/ ig['system']['realWidth']),_0x25deed=ig['system']['scale']*(_0x25deed/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x47ff0f);
else if(ig['ua']['touchDevice']&&_0x47ff0f['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x47ff0f['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x556df5={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x556df5=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x28138f=0x0;
_0x28138f<_0x47ff0f['touches']['length'];
_0x28138f++){
var _0x1b941b=_0x47ff0f['touches'][_0x28138f];
_0x1b941b&&this['touches']['push']({
'x':(_0x1b941b['clientX']-_0x556df5['left'])/_0x167e67,'y':(_0x1b941b['clientY']-_0x556df5['top'])/_0x25deed
});

}
}
},'touchup':function(_0x3455b2){
var _0xde21e4=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0xde21e4=ig['system']['scale']*(_0xde21e4/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x3455b2);
else{
this['lastEventUp']=_0x3455b2;
var _0x11e14d={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x11e14d=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x3455b2=(_0x3455b2['changedTouches'][0x0]['clientX']-_0x11e14d['left'])/_0xde21e4;
for(_0xde21e4=0x0;
_0xde21e4<this['touches']['length'];
_0xde21e4++)this['touches'][_0xde21e4]['x']>=_0x3455b2-0x28&&this['touches'][_0xde21e4]['x']<=_0x3455b2+0x28&&this['touches']['splice'](_0xde21e4,0x1);

}
}
},'windowKeyDown':function(_0x73e177){
var _0x43e6da=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2bcbd6=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x43e6da=ig['system']['scale']*(_0x43e6da/ ig['system']['realWidth']),_0x2bcbd6=ig['system']['scale']*(_0x2bcbd6/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x46c2c3={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x46c2c3=ig['system']['canvas']['getBoundingClientRect']());
_0x73e177=_0x73e177['changedTouches']?_0x73e177['changedTouches']:[_0x73e177];
for(var _0x523817=0x0;
_0x523817<_0x73e177['length'];
++_0x523817){
for(var _0x5f3863=_0x73e177[_0x523817],_0xc81bdd='undefined'!=typeof _0x5f3863['identifier']?_0x5f3863['identifier']:'undefined'!=typeof _0x5f3863['pointerId']?_0x5f3863['pointerId']:0x1,_0x2cb645=(_0x5f3863['clientX']-_0x46c2c3['left'])/_0x43e6da,_0x5f3863=(_0x5f3863['clientY']-_0x46c2c3['top'])/_0x2bcbd6,_0x2360b9=0x0;
_0x2360b9<this['touches']['length'];
++_0x2360b9)this['touches'][_0x2360b9]['identifier']==_0xc81bdd&&this['touches']['splice'](_0x2360b9,0x1);
this['touches']['push']({
'x':_0x2cb645,'y':_0x5f3863,'identifier':_0xc81bdd
});

}for(_0x43e6da=0x0;
_0x43e6da<this['touches']['length'];
_0x43e6da++);

}
},'windowKeyUp':function(_0x8ca58c){
_0x8ca58c='undefined'!=typeof _0x8ca58c['identifier']?_0x8ca58c['identifier']:'undefined'!=typeof _0x8ca58c['pointerId']?_0x8ca58c['pointerId']:0x1;
for(var _0x4b6c15=0x0;
_0x4b6c15<this['touches']['length'];
++_0x4b6c15)this['touches'][_0x4b6c15]['identifier']==_0x8ca58c&&this['touches']['splice'](_0x4b6c15,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();

},'windowMove':function(_0xaa118a){
var _0x29e5ae=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x17d099=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x29e5ae=ig['system']['scale']*(_0x29e5ae/ ig['system']['realWidth']),_0x17d099=ig['system']['scale']*(_0x17d099/ ig['system']['realHeight']),_0x5503fc={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5503fc=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x3a2908='undefined'!=typeof _0xaa118a['identifier']?_0xaa118a['identifier']:'undefined'!=typeof _0xaa118a['pointerId']?_0xaa118a['pointerId']:0x1,_0x277fc1=0x0;
_0x277fc1<this['touches']['length'];
++_0x277fc1)if(this['touches'][_0x277fc1]['identifier']==_0x3a2908){
var _0x6cd1d5=(_0xaa118a['clientY']-_0x5503fc['top'])/_0x17d099;
this['touches'][_0x277fc1]['x']=(_0xaa118a['clientX']-_0x5503fc['left'])/_0x29e5ae;
this['touches'][_0x277fc1]['y']=_0x6cd1d5;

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

},'initUnset':function(_0x36e590,_0x26d412){
null===this['get'](_0x36e590)&&this['set'](_0x36e590,_0x26d412);

},'set':function(_0x2d174a,_0x12d1e1){
this['tempData'][_0x2d174a]=JSON['stringify'](_0x12d1e1);

},'setHighest':function(_0x2fab9e,_0x4e35a8){
_0x4e35a8>this['getFloat'](_0x2fab9e)&&this['set'](_0x2fab9e,_0x4e35a8);

},'get':function(_0x1902e7){
return'undefined'==typeof this['tempData'][_0x1902e7]?null:JSON['parse'](this['tempData'][_0x1902e7]);

},'getInt':function(_0x3f2cd9){
return~~this['get'](_0x3f2cd9);

},'getFloat':function(_0x23350d){
return parseFloat(this['get'](_0x23350d));

},'getBool':function(_0x232a71){
return!!this['get'](_0x232a71);

},'isSet':function(_0x3a81cc){
return null!==this['get'](_0x3a81cc);

},'remove':function(_0x4e78b5){
delete this['tempData'][_0x4e78b5];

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

}catch(_0x1f88aa){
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

},'press':function(_0x22bd8e){
return ig['input']['pressed'](_0x22bd8e)||this['gamepad']&&this['gamepad']['press'](_0x22bd8e)?!0x0:!0x1;

},'held':function(_0x10d509){
return ig['input']['state'](_0x10d509)||this['gamepad']&&this['gamepad']['state'](_0x10d509)?!0x0:!0x1;

},'release':function(_0x19e036){
return ig['input']['released'](_0x19e036)||this['gamepad']&&this['gamepad']['released'](_0x19e036)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x32aba3,_0x110f89,_0x3c9472,_0x2e3c15,_0x4f3c5f){
return _0x32aba3['x']>_0x110f89+_0x2e3c15||_0x32aba3['x']<_0x110f89||_0x32aba3['y']>_0x3c9472+_0x4f3c5f||_0x32aba3['y']<_0x3c9472?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x4e9de0){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x16cb10){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x16cb10);

},'storageGet':function(_0x214e75){
return!this['localStorageSupport']?null:this['storage']['get'](_0x214e75);

},'storageSet':function(_0x5f4304,_0x589a03){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x5f4304,_0x589a03);

},'assert':function(_0x485aa3,_0xed930,_0x35d017){
if(_0xed930!==_0x35d017)throw'actualValue:'+_0xed930+'\x20not\x20equal\x20to\x20testValue:'+_0x35d017+'\x20at\x20'+_0x485aa3;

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
'sound':0.5,'music':0.5,'highscore':0x0
};

};
ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

};
ig['Game']['prototype']['loadAll']=function(){
var _0x4d1d9e=this['storage']['get'](this['storageName']);
if(null===_0x4d1d9e||'undefined'===typeof _0x4d1d9e)_0x4d1d9e=this['initData']();
for(var _0x13a0b5 in _0x4d1d9e)this['sessionData'][_0x13a0b5]=_0x4d1d9e[_0x13a0b5];
this['storage']['set'](this['storageName'],_0x4d1d9e);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x37d807=this['storage']['get'](this['storageName']),_0x59b6f9;
for(_0x59b6f9 in _0x37d807)_0x37d807[_0x59b6f9]=this['sessionData'][_0x59b6f9];
this['storage']['set'](this['storageName'],_0x37d807);

};
ig['Game']['prototype']['load']=function(_0x27ef55){
return this['storage']['get'](this['storageName'])[_0x27ef55];

};
ig['Game']['prototype']['save']=function(_0x7fb4a6,_0x2bba15){
var _0x3f6547=this['storage']['get'](this['storageName']);
_0x3f6547[_0x7fb4a6]=_0x2bba15;
this['storage']['set'](this['storageName'],_0x3f6547);

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'desktopCoverDIVID':'play-desktop','splashDesktop':new ig['Image']('media/graphics/splash/desktop/cover.png'),'splashMobile':new ig['Image']('media/graphics/splash/mobile/cover.png'),'splashLoaderFrame':new ig['Image']('media/graphics/splash/loading/loadingframe.png'),'splashLoaderBar':new ig['Image']('media/graphics/splash/loading/loadingbar.png'),'innerOffset':{
'x':0x6,'y':0x5
},'init':function(_0x137586,_0x5e120d){
this['parent'](_0x137586,_0x5e120d);
ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
this['draw']();
if(ig['ua']['mobile']){
var _0x7f7965=ig['domHandler']['getElementById']('#play');
ig['domHandler']['show'](_0x7f7965);
ig['system']['setGame'](MyGame);

}else this['tapToStartDiv']();

},'tapToStartDiv':function(_0x11fac3){
this['desktopCoverDIV']=document['getElementById'](this['desktopCoverDIVID']);
if(!this['desktopCoverDIV']){
this['desktopCoverDIV']=document['createElement']('div');
this['desktopCoverDIV']['id']=this['desktopCoverDIVID'];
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
\x20font-family:\x20Arial;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>';
(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['desktopCoverDIVID']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['desktopCoverDIVID']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0xbfa04f){
console['log'](_0xbfa04f);

}this['desktopCoverDIV']['addEventListener']('click',function(){
try{
'undefined'!==typeof ig['soundHandler']?('undefined'!==typeof ig['soundHandler']['bgmPlayer']?'undefined'!==typeof ig['soundHandler']['bgmPlayer']['webaudio']&&'undefined'!==typeof ig['soundHandler']['bgmPlayer']['webaudio']['context']&&ig['soundHandler']['bgmPlayer']['webaudio']['context']['resume']():(ig['soundHandler']=null,ig['soundHandler']='undefined'!==typeof ig['soundList']?new ig['SoundHandler'](ig['soundList']):new ig['SoundHandler']()),'undefined'!==typeof ig['soundHandler']['sfxPlayer']?'function'===typeof ig['soundHandler']['sfxPlayer']['play']&&ig['soundHandler']['sfxPlayer']['play']('staticSound'):'undefined'!==typeof ig['soundHandler']['staticSound']?'function'===typeof ig['soundHandler']['staticSound']['play']&&ig['soundHandler']['staticSound']['play']():'function'===typeof ig['soundHandler']['playSound']&&ig['soundHandler']['playSound']('staticSound')):'undefined'!==typeof Howl?(ig['global']['staticSound']=new Howl({
'src':['media/audio/play/static.ogg','media/audio/play/static.mp3']
}),ig['global']['staticSound']['play']()):'undefined'!==typeof createjs&&'undefined'!==typeof createjs['Sound']&&'function'===typeof createjs['Sound']['play']&&createjs['Sound']['play']('opening');

}catch(_0x230076){
console['log'](_0x230076);

}this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x11fac3&&_0x11fac3();
ig['system']['setGame'](MyGame);

});

}
},'setupCustomAnimation':function(){
this['animHeight']=this['customAnim']['height'];
this['animWidth']=this['customAnim']['width'];
this['customAnim']=new ig['Animation'](this['customAnim'],0.02,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9]);

},'animate':function(){
ig['Timer']['step']();
this['customAnim']['update']();

},'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x1c16e3=ig['system']['scale'],_0x49b316=ig['system']['context'];
ig['ua']['mobile']?this['splashMobile']['draw'](0x0,0x0):this['splashDesktop']['draw'](0x0,0x0);
this['splashLoaderFrame']['draw'](0.5*ig['system']['width']-this['splashLoaderFrame']['width']/0x2,0.67*ig['system']['height']);
_0x49b316['drawImage'](this['splashLoaderBar']['data'],0.5*ig['system']['width']-this['splashLoaderBar']['width']/0x2,0.679*ig['system']['height'],this['splashLoaderBar']['width']*this['_drawStatus']*_0x1c16e3,this['splashLoaderBar']['height']*_0x1c16e3);
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['font']='16px\x20FredokaOne';
var _0x49b316=_STRINGS['Splash']['Loading'],_0x51f884;
_0x51f884=ig['system']['width']/0x2-ig['system']['context']['measureText'](_0x49b316)['width']/0x2;
_0x1c16e3=0.675*ig['system']['height']*_0x1c16e3+0x12;
ig['system']['context']['fillText'](_0x49b316,_0x51f884,_0x1c16e3);
ig['system']['context']['font']='bold\x2014px\x20Arial';
ig['system']['context']['fillStyle']='#000000';
_0x49b316=_STRINGS['Splash']['LogoLine1'];
_0x51f884=ig['system']['width']/0x2-ig['system']['context']['measureText'](_0x49b316)['width']/0x2;
_0x1c16e3=0.6*ig['system']['height'];
ig['system']['context']['font']='bold\x2012px\x20Arial';
ig['system']['context']['fillText'](_0x49b316,_0x51f884,_0x1c16e3);
_0x49b316=_STRINGS['Splash']['LogoLine2'];
_0x51f884=ig['system']['width']/0x2-ig['system']['context']['measureText'](_0x49b316)['width']/0x2;
_0x1c16e3=0.6*ig['system']['height']+0xf;
ig['system']['context']['font']='bold\x2012px\x20Arial';
ig['system']['context']['fillText'](_0x49b316,_0x51f884,_0x1c16e3);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x225885){
for(var _0x3da80e=0x0;
_0x3da80e<this['length'];
++_0x3da80e)if(this[_0x3da80e]===_0x225885)return _0x3da80e;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x33e8cf=[],_0x2b3d61=0x0;
_0x2b3d61<this['tweens']['length'];
_0x2b3d61++)this['tweens'][_0x2b3d61]['update'](),this['tweens'][_0x2b3d61]['complete']||_0x33e8cf['push'](this['tweens'][_0x2b3d61]);
this['tweens']=_0x33e8cf;

}
};
ig['Entity']['prototype']['tween']=function(_0x34a130,_0x371687,_0x4c8695){
_0x34a130=new ig['Tween'](this,_0x34a130,_0x371687,_0x4c8695);
this['tweens']['push'](_0x34a130);
return _0x34a130;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x4520ee=0x0;
_0x4520ee<this['tweens']['length'];
_0x4520ee++)this['tweens'][_0x4520ee]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x5a30fb=0x0;
_0x5a30fb<this['tweens']['length'];
_0x5a30fb++)this['tweens'][_0x5a30fb]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x33f93f){
for(var _0x5d3c1e=0x0;
_0x5d3c1e<this['tweens']['length'];
_0x5d3c1e++)this['tweens'][_0x5d3c1e]['stop'](_0x33f93f);

};
ig['Tween']=function(_0x11bb3f,_0x5ee6c4,_0x521632,_0x1c33c8){
var _0x2834fd={

},_0x4e5b0b={

},_0x47944a={

},_0x2cb85e=0x0,_0x3adeb9=!0x1,_0x2a5ee5=!0x1,_0x1b91c3=!0x1;
this['duration']=_0x521632;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x1c33c8);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x1b1299){
_0x1b91c3=_0x1b1299;

};
this['initEnd']=function(_0x2c7ddf,_0x37497c,_0x2f38fd){
if('object'!==typeof _0x37497c[_0x2c7ddf])_0x2f38fd[_0x2c7ddf]=_0x37497c[_0x2c7ddf];
else for(subprop in _0x37497c[_0x2c7ddf])_0x2f38fd[_0x2c7ddf]||(_0x2f38fd[_0x2c7ddf]={

}),this['initEnd'](subprop,_0x37497c[_0x2c7ddf],_0x2f38fd[_0x2c7ddf]);

};
this['initStart']=function(_0x278bfe,_0x1052c3,_0x45f093,_0x3119a5){
if('object'!==typeof _0x45f093[_0x278bfe])'undefined'!==typeof _0x1052c3[_0x278bfe]&&(_0x3119a5[_0x278bfe]=_0x45f093[_0x278bfe]);
else for(subprop in _0x45f093[_0x278bfe])_0x3119a5[_0x278bfe]||(_0x3119a5[_0x278bfe]={

}),'undefined'!==typeof _0x1052c3[_0x278bfe]&&this['initStart'](subprop,_0x1052c3[_0x278bfe],_0x45f093[_0x278bfe],_0x3119a5[_0x278bfe]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x2cb85e=0x0;
-0x1==_0x11bb3f['tweens']['indexOf'](this)&&_0x11bb3f['tweens']['push'](this);
_0x2a5ee5=!0x0;
_0x3adeb9=new ig['Timer']();
for(var _0x4470bb in _0x5ee6c4)this['initEnd'](_0x4470bb,_0x5ee6c4,_0x4e5b0b);
for(_0x4470bb in _0x4e5b0b)this['initStart'](_0x4470bb,_0x4e5b0b,_0x11bb3f,_0x2834fd),this['initDelta'](_0x4470bb,_0x47944a,_0x11bb3f,_0x4e5b0b);

};
this['initDelta']=function(_0x5bf661,_0xda5ee1,_0x17274b,_0xd5bc40){
if('object'!==typeof _0xd5bc40[_0x5bf661])_0xda5ee1[_0x5bf661]=_0xd5bc40[_0x5bf661]-_0x17274b[_0x5bf661];
else for(subprop in _0xd5bc40[_0x5bf661])_0xda5ee1[_0x5bf661]||(_0xda5ee1[_0x5bf661]={

}),this['initDelta'](subprop,_0xda5ee1[_0x5bf661],_0x17274b[_0x5bf661],_0xd5bc40[_0x5bf661]);

};
this['propUpdate']=function(_0xdd664e,_0x2e73e2,_0x253d2a,_0x109c43,_0x1a8c2d){
if('object'!==typeof _0x253d2a[_0xdd664e])_0x2e73e2[_0xdd664e]='undefined'!=typeof _0x253d2a[_0xdd664e]?_0x253d2a[_0xdd664e]+_0x109c43[_0xdd664e]*_0x1a8c2d:_0x2e73e2[_0xdd664e];
else for(subprop in _0x253d2a[_0xdd664e])this['propUpdate'](subprop,_0x2e73e2[_0xdd664e],_0x253d2a[_0xdd664e],_0x109c43[_0xdd664e],_0x1a8c2d);

};
this['propSet']=function(_0x331943,_0xf712e7,_0x4f7341){
if('object'!==typeof _0xf712e7[_0x331943])_0x4f7341[_0x331943]=_0xf712e7[_0x331943];
else for(subprop in _0xf712e7[_0x331943])_0x4f7341[_0x331943]||(_0x4f7341[_0x331943]={

}),this['propSet'](subprop,_0xf712e7[_0x331943],_0x4f7341[_0x331943]);

};
this['update']=function(){
if(!_0x2a5ee5)return!0x1;
if(this['delay']){
if(_0x3adeb9['delta']()<this['delay'])return;
this['delay']=0x0;
_0x3adeb9['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x30c8bd=(_0x3adeb9['delta']()+_0x2cb85e)/this['duration'],_0x30c8bd=0x1<_0x30c8bd?0x1:_0x30c8bd,_0x1c5d1a=this['easing'](_0x30c8bd);
for(property in _0x47944a)this['propUpdate'](property,_0x11bb3f,_0x2834fd,_0x47944a,_0x1c5d1a);
if(0x1<=_0x30c8bd){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x1b91c3&&_0x1b91c3['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x2834fd)this['propSet'](property,_0x2834fd,_0x11bb3f);
_0x2cb85e=0x0;
_0x3adeb9['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x30c8bd={

};
_0x1c5d1a={

};
ig['merge'](_0x30c8bd,_0x4e5b0b);
ig['merge'](_0x1c5d1a,_0x2834fd);
ig['merge'](_0x2834fd,_0x30c8bd);
ig['merge'](_0x4e5b0b,_0x1c5d1a);
for(property in _0x4e5b0b)this['initDelta'](property,_0x47944a,_0x11bb3f,_0x4e5b0b);
_0x2cb85e=0x0;
_0x3adeb9['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x3adeb9&&_0x3adeb9['delta']&&(_0x2cb85e+=_0x3adeb9['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x3adeb9&&_0x3adeb9['reset']&&_0x3adeb9['reset']();

};
this['stop']=function(_0x2d76ae){
_0x2d76ae&&(this['loop']=this['complete']=this['paused']=!0x1,_0x2cb85e+=_0x521632,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x5df6f5){
return _0x5df6f5;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x13e22e){
return _0x13e22e*_0x13e22e;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x5ee560){
return-_0x5ee560*(_0x5ee560-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x2d4470){
return 0x1>(_0x2d4470*=0x2)?0.5*_0x2d4470*_0x2d4470:-0.5*(--_0x2d4470*(_0x2d4470-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0xfb6ad5){
return _0xfb6ad5*_0xfb6ad5*_0xfb6ad5;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x7742f1){
return--_0x7742f1*_0x7742f1*_0x7742f1+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x356486){
return 0x1>(_0x356486*=0x2)?0.5*_0x356486*_0x356486*_0x356486:0.5*((_0x356486-=0x2)*_0x356486*_0x356486+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x41d0af){
return _0x41d0af*_0x41d0af*_0x41d0af*_0x41d0af;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x58d7ee){
return-(--_0x58d7ee*_0x58d7ee*_0x58d7ee*_0x58d7ee-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x3b9ed0){
return 0x1>(_0x3b9ed0*=0x2)?0.5*_0x3b9ed0*_0x3b9ed0*_0x3b9ed0*_0x3b9ed0:-0.5*((_0x3b9ed0-=0x2)*_0x3b9ed0*_0x3b9ed0*_0x3b9ed0-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x67dc6c){
return _0x67dc6c*_0x67dc6c*_0x67dc6c*_0x67dc6c*_0x67dc6c;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x2ca6ff){
return(_0x2ca6ff-=0x1)*_0x2ca6ff*_0x2ca6ff*_0x2ca6ff*_0x2ca6ff+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x3d94dc){
return 0x1>(_0x3d94dc*=0x2)?0.5*_0x3d94dc*_0x3d94dc*_0x3d94dc*_0x3d94dc*_0x3d94dc:0.5*((_0x3d94dc-=0x2)*_0x3d94dc*_0x3d94dc*_0x3d94dc*_0x3d94dc+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x37d633){
return-Math['cos'](_0x37d633*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x3b1b1d){
return Math['sin'](_0x3b1b1d*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x43df33){
return-0.5*(Math['cos'](Math['PI']*_0x43df33)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x4c2159){
return 0x0==_0x4c2159?0x0:Math['pow'](0x2,0xa*(_0x4c2159-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0xb8f8bd){
return 0x1==_0xb8f8bd?0x1:-Math['pow'](0x2,-0xa*_0xb8f8bd)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x43a507){
return 0x0==_0x43a507?0x0:0x1==_0x43a507?0x1:0x1>(_0x43a507*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x43a507-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x43a507-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x36119e){
return-(Math['sqrt'](0x1-_0x36119e*_0x36119e)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x16a5e0){
return Math['sqrt'](0x1- --_0x16a5e0*_0x16a5e0);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x3a8699){
return 0x1>(_0x3a8699/=0.5)?-0.5*(Math['sqrt'](0x1-_0x3a8699*_0x3a8699)-0x1):0.5*(Math['sqrt'](0x1-(_0x3a8699-=0x2)*_0x3a8699)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x38fcb8){
var _0x443b35,_0x2c4ec3=0.1,_0x14b7d1=0.4;
if(0x0==_0x38fcb8)return 0x0;
if(0x1==_0x38fcb8)return 0x1;
_0x14b7d1||(_0x14b7d1=0.3);
!_0x2c4ec3||0x1>_0x2c4ec3?(_0x2c4ec3=0x1,_0x443b35=_0x14b7d1/0x4):_0x443b35=_0x14b7d1/(0x2*Math['PI'])*Math['asin'](0x1/_0x2c4ec3);
return-(_0x2c4ec3*Math['pow'](0x2,0xa*(_0x38fcb8-=0x1))*Math['sin'](0x2*(_0x38fcb8-_0x443b35)*Math['PI']/_0x14b7d1));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x2ec40e){
var _0x20bfdf,_0x2c4990=0.1,_0x4b4fb7=0.4;
if(0x0==_0x2ec40e)return 0x0;
if(0x1==_0x2ec40e)return 0x1;
_0x4b4fb7||(_0x4b4fb7=0.3);
!_0x2c4990||0x1>_0x2c4990?(_0x2c4990=0x1,_0x20bfdf=_0x4b4fb7/0x4):_0x20bfdf=_0x4b4fb7/(0x2*Math['PI'])*Math['asin'](0x1/_0x2c4990);
return _0x2c4990*Math['pow'](0x2,-0xa*_0x2ec40e)*Math['sin'](0x2*(_0x2ec40e-_0x20bfdf)*Math['PI']/_0x4b4fb7)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x1009ee){
var _0x2d2e44,_0x1bdc34=0.1,_0x366f0e=0.4;
if(0x0==_0x1009ee)return 0x0;
if(0x1==_0x1009ee)return 0x1;
_0x366f0e||(_0x366f0e=0.3);
!_0x1bdc34||0x1>_0x1bdc34?(_0x1bdc34=0x1,_0x2d2e44=_0x366f0e/0x4):_0x2d2e44=_0x366f0e/(0x2*Math['PI'])*Math['asin'](0x1/_0x1bdc34);
return 0x1>(_0x1009ee*=0x2)?-0.5*_0x1bdc34*Math['pow'](0x2,0xa*(_0x1009ee-=0x1))*Math['sin'](0x2*(_0x1009ee-_0x2d2e44)*Math['PI']/_0x366f0e):0.5*_0x1bdc34*Math['pow'](0x2,-0xa*(_0x1009ee-=0x1))*Math['sin'](0x2*(_0x1009ee-_0x2d2e44)*Math['PI']/_0x366f0e)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x1d77ae){
return _0x1d77ae*_0x1d77ae*(2.70158*_0x1d77ae-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x529462){
return(_0x529462-=0x1)*_0x529462*(2.70158*_0x529462+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x3c7b03){
return 0x1>(_0x3c7b03*=0x2)?0.5*_0x3c7b03*_0x3c7b03*(3.5949095*_0x3c7b03-2.5949095):0.5*((_0x3c7b03-=0x2)*_0x3c7b03*(3.5949095*_0x3c7b03+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x48bb13){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x48bb13);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x1947f0){
return(_0x1947f0/=0x1)<0x1/2.75?7.5625*_0x1947f0*_0x1947f0:_0x1947f0<0x2/2.75?7.5625*(_0x1947f0-=1.5/2.75)*_0x1947f0+0.75:_0x1947f0<2.5/2.75?7.5625*(_0x1947f0-=2.25/2.75)*_0x1947f0+0.9375:7.5625*(_0x1947f0-=2.625/2.75)*_0x1947f0+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x31fcf9){
return 0.5>_0x31fcf9?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x31fcf9):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x31fcf9-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x15f4c3,_0x54f1e3){
var _0x46cc49=_0x15f4c3['length']-0x1,_0x4b2d0b=_0x46cc49*_0x54f1e3,_0x255adf=Math['floor'](_0x4b2d0b),_0x2ef75c=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x54f1e3?_0x2ef75c(_0x15f4c3[0x0],_0x15f4c3[0x1],_0x4b2d0b):0x1<_0x54f1e3?_0x2ef75c(_0x15f4c3[_0x46cc49],_0x15f4c3[_0x46cc49-0x1],_0x46cc49-_0x4b2d0b):_0x2ef75c(_0x15f4c3[_0x255adf],_0x15f4c3[_0x255adf+0x1>_0x46cc49?_0x46cc49:_0x255adf+0x1],_0x4b2d0b-_0x255adf);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x40b49e){
this['standing']=!0x1;
_0x40b49e['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x40b49e['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x40b49e['collision']['slope']){
var _0x365aca=_0x40b49e['collision']['slope'];
if(0x0<this['bounciness']){
var _0x18bed5=this['vel']['x']*_0x365aca['nx']+this['vel']['y']*_0x365aca['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x365aca['nx']*_0x18bed5)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x365aca['ny']*_0x18bed5)*this['bounciness'];

}else _0x18bed5=(this['vel']['x']*_0x365aca['x']+this['vel']['y']*_0x365aca['y'])/(_0x365aca['x']*_0x365aca['x']+_0x365aca['y']*_0x365aca['y']),this['vel']['x']=_0x365aca['x']*_0x18bed5,this['vel']['y']=_0x365aca['y']*_0x18bed5,_0x365aca=Math['atan2'](_0x365aca['x'],_0x365aca['y']),_0x365aca>this['slopeStanding']['min']&&_0x365aca<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x40b49e['pos']['x'];
this['pos']['y']=_0x40b49e['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x62b981){
for(var _0x5bb25b=0x0;
_0x5bb25b<this['length'];
++_0x5bb25b)if(this[_0x5bb25b]===_0x62b981)return _0x5bb25b;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x5c71e7){
this['_tweens']['push'](_0x5c71e7);

},'remove':function(_0x4bea17){
_0x4bea17=this['_tweens']['indexOf'](_0x4bea17);
-0x1!==_0x4bea17&&this['_tweens']['splice'](_0x4bea17,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x5b368a=0x0,_0x543b62=null;
_0x5b368a<this['_tweens']['length'];
)_0x543b62=this['_tweens'][_0x5b368a],_0x543b62['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x543b62),_0x543b62['pause']()),_0x5b368a++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x1103be=0x0;
_0x1103be<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x1103be]['resume'](),_0x1103be++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x182546,_0x4e9ce0){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x783df7=0x0;
for(_0x182546=void 0x0!==_0x182546?_0x182546:ig['game']['tweens']['now']();
_0x783df7<this['_tweens']['length'];
)this['_tweens'][_0x783df7]['update'](_0x182546)||_0x4e9ce0?_0x783df7++:this['_tweens']['splice'](_0x783df7,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0xee3184){
this['_object']=_0xee3184;

},'to':function(_0x41ef0c,_0x49652c){
this['_valuesEnd']=_0x41ef0c;
void 0x0!==_0x49652c&&(this['_duration']=_0x49652c);
return this;

},'start':function(_0x5659a4){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x5659a4?_0x5659a4:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x4a07d7 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x4a07d7]instanceof Array){
if(0x0===this['_valuesEnd'][_0x4a07d7]['length'])continue;
this['_valuesEnd'][_0x4a07d7]=[this['_object'][_0x4a07d7]]['concat'](this['_valuesEnd'][_0x4a07d7]);

}void 0x0!==this['_object'][_0x4a07d7]&&(this['_valuesStart'][_0x4a07d7]=this['_object'][_0x4a07d7],!0x1===this['_valuesStart'][_0x4a07d7]instanceof Array&&(this['_valuesStart'][_0x4a07d7]*=0x1),this['_valuesStartRepeat'][_0x4a07d7]=this['_valuesStart'][_0x4a07d7]||0x0);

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
var _0x3afd5b=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x3afd5b;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x467cc6=0x0,_0x4258bf=this['_chainedTweens']['length'];
_0x467cc6<_0x4258bf;
_0x467cc6++)this['_chainedTweens'][_0x467cc6]['stop']();

},'delay':function(_0x1ac9a9){
this['_delayTime']=_0x1ac9a9;
return this;

},'repeat':function(_0xa6aa38){
this['_repeat']=_0xa6aa38;
return this;

},'repeatDelay':function(_0x2ccc){
this['_repeatDelayTime']=_0x2ccc;
return this;

},'yoyo':function(_0x438bbf){
this['_yoyo']=_0x438bbf;
return this;

},'easing':function(_0x20c12b){
this['_easingFunction']=_0x20c12b;
return this;

},'interpolation':function(_0x1e66e9){
this['_interpolationFunction']=_0x1e66e9;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x38b54c){
this['_onStartCallback']=_0x38b54c;
return this;

},'onUpdate':function(_0x30c38d){
this['_onUpdateCallback']=_0x30c38d;
return this;

},'onComplete':function(_0x49be3b){
this['_onCompleteCallback']=_0x49be3b;
return this;

},'onStop':function(_0x505e69){
this['_onStopCallback']=_0x505e69;
return this;

},'onPause':function(_0x93ff2e){
this['_onPauseCallback']=_0x93ff2e;
return this;

},'onResume':function(_0x1a8c6d){
this['_onResumeCallback']=_0x1a8c6d;
return this;

},'update':function(_0x5bd979){
var _0x3847dc,_0x931af,_0x456afb;
if(_0x5bd979<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x931af=(_0x5bd979-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x931af=0x1<_0x931af?0x1:_0x931af;
_0x456afb=this['_easingFunction'](_0x931af);
for(_0x3847dc in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x3847dc]){
var _0x4b6139=this['_valuesStart'][_0x3847dc]||0x0,_0x3c547b=this['_valuesEnd'][_0x3847dc];
_0x3c547b instanceof Array?this['_object'][_0x3847dc]=this['_interpolationFunction'](_0x3c547b,_0x456afb):('string'===typeof _0x3c547b&&(_0x3c547b='+'===_0x3c547b['charAt'](0x0)||'-'===_0x3c547b['charAt'](0x0)?_0x4b6139+parseFloat(_0x3c547b):parseFloat(_0x3c547b)),'number'===typeof _0x3c547b&&(this['_object'][_0x3847dc]=_0x4b6139+(_0x3c547b-_0x4b6139)*_0x456afb));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x456afb);
if(0x1===_0x931af)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x3847dc in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x3847dc]&&(this['_valuesStartRepeat'][_0x3847dc]=_valuesStartRepeat[_0x3847dc]+parseFloat(_valuesEnd[_0x3847dc])),this['_yoyo']&&(_0x931af=this['_valuesStartRepeat'][_0x3847dc],this['_valuesStartRepeat'][_0x3847dc]=this['_valuesEnd'][_0x3847dc],this['_valuesEnd'][_0x3847dc]=_0x931af),this['_valuesStart'][_0x3847dc]=this['_valuesStartRepeat'][_0x3847dc];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x5bd979+this['_repeatDelayTime']:_0x5bd979+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x5bd979=0x0;
for(_0x3847dc=this['_chainedTweens']['length'];
_0x5bd979<_0x3847dc;
_0x5bd979++)this['_chainedTweens'][_0x5bd979]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x2de347=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x366ea9,_0x2bb96e){
var _0xba218f=_0x366ea9['length']-0x1,_0x21e3e5=_0xba218f*_0x2bb96e,_0x41eb82=Math['floor'](_0x21e3e5),_0x345b36=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x2bb96e?_0x345b36(_0x366ea9[0x0],_0x366ea9[0x1],_0x21e3e5):0x1<_0x2bb96e?_0x345b36(_0x366ea9[_0xba218f],_0x366ea9[_0xba218f-0x1],_0xba218f-_0x21e3e5):_0x345b36(_0x366ea9[_0x41eb82],_0x366ea9[_0x41eb82+0x1>_0xba218f?_0xba218f:_0x41eb82+0x1],_0x21e3e5-_0x41eb82);

},'Bezier':function(_0x38a186,_0x4f79f4){
for(var _0x410214=0x0,_0x407cdd=_0x38a186['length']-0x1,_0x5d9550=Math['pow'],_0x2fc130=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x4877b6=0x0;
_0x4877b6<=_0x407cdd;
_0x4877b6++)_0x410214+=_0x5d9550(0x1-_0x4f79f4,_0x407cdd-_0x4877b6)*_0x5d9550(_0x4f79f4,_0x4877b6)*_0x38a186[_0x4877b6]*_0x2fc130(_0x407cdd,_0x4877b6);
return _0x410214;

},'CatmullRom':function(_0x13bc6d,_0x2525ff){
var _0xcba4b4=_0x13bc6d['length']-0x1,_0x1e46f9=_0xcba4b4*_0x2525ff,_0x21f9c3=Math['floor'](_0x1e46f9),_0x492344=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x13bc6d[0x0]===_0x13bc6d[_0xcba4b4]?(0x0>_0x2525ff&&(_0x21f9c3=Math['floor'](_0x1e46f9=_0xcba4b4*(0x1+_0x2525ff))),_0x492344(_0x13bc6d[(_0x21f9c3-0x1+_0xcba4b4)%_0xcba4b4],_0x13bc6d[_0x21f9c3],_0x13bc6d[(_0x21f9c3+0x1)%_0xcba4b4],_0x13bc6d[(_0x21f9c3+0x2)%_0xcba4b4],_0x1e46f9-_0x21f9c3)):0x0>_0x2525ff?_0x13bc6d[0x0]-(_0x492344(_0x13bc6d[0x0],_0x13bc6d[0x0],_0x13bc6d[0x1],_0x13bc6d[0x1],-_0x1e46f9)-_0x13bc6d[0x0]):0x1<_0x2525ff?_0x13bc6d[_0xcba4b4]-(_0x492344(_0x13bc6d[_0xcba4b4],_0x13bc6d[_0xcba4b4],_0x13bc6d[_0xcba4b4-0x1],_0x13bc6d[_0xcba4b4-0x1],_0x1e46f9-_0xcba4b4)-_0x13bc6d[_0xcba4b4]):_0x492344(_0x13bc6d[_0x21f9c3?_0x21f9c3-0x1:0x0],_0x13bc6d[_0x21f9c3],_0x13bc6d[_0xcba4b4<_0x21f9c3+0x1?_0xcba4b4:_0x21f9c3+0x1],_0x13bc6d[_0xcba4b4<_0x21f9c3+0x2?_0xcba4b4:_0x21f9c3+0x2],_0x1e46f9-_0x21f9c3);

},'Utils':{
'Linear':function(_0x161031,_0x28277c,_0x4c44ff){
return(_0x28277c-_0x161031)*_0x4c44ff+_0x161031;

},'Bernstein':function(_0x3b6b9e,_0xac6d86){
var _0x473dee=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x473dee(_0x3b6b9e)/_0x473dee(_0xac6d86)/_0x473dee(_0x3b6b9e-_0xac6d86);

},'Factorial':function(_0x281267){
var _0x5630cf=0x1;
if(_0x2de347[_0x281267])return _0x2de347[_0x281267];
for(var _0x421edd=_0x281267;
0x1<_0x421edd;
_0x421edd--)_0x5630cf*=_0x421edd;
return _0x2de347[_0x281267]=_0x5630cf;

},'CatmullRom':function(_0x134004,_0x21b28d,_0x477b74,_0x1a8574,_0x292e67){
_0x134004=0.5*(_0x477b74-_0x134004);
_0x1a8574=0.5*(_0x1a8574-_0x21b28d);
var _0x2702cc=_0x292e67*_0x292e67;
return(0x2*_0x21b28d-0x2*_0x477b74+_0x134004+_0x1a8574)*_0x292e67*_0x2702cc+(-0x3*_0x21b28d+0x3*_0x477b74-0x2*_0x134004-_0x1a8574)*_0x2702cc+_0x134004*_0x292e67+_0x21b28d;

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

}var _0x4a94a2=getQueryVariable('webview');
if(_0x4a94a2)switch(_0x4a94a2){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x4a94a2=getQueryVariable('debug'))switch(_0x4a94a2){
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
'init':function(_0x1e1029,_0x518b68){
this['game']=_0x1e1029;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x518b68);

},'loadLevel':function(_0x138baf){
for(var _0x46f55a in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x422b29=ig['domHandler']['getElementById']('#'+_0x46f55a);
ig['domHandler']['hide'](_0x422b29);

}this['currentLevel']=_0x138baf;
this['game']['loadLevel'](this['levels'][_0x138baf]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x38b043){
this['currentLevel']=_0x38b043;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x38b043]);
return!0x0;

},'append':function(_0x4fb6ec){
newLevels=[];
return'object'===typeof _0x4fb6ec?(_0x4fb6ec['constructor']===[]['constructor']?newLevels=_0x4fb6ec:newLevels[0x0]=_0x4fb6ec,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x2ddde1){
var _0x3219e8=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x2ddde1&&(_0x3219e8=i);
return 0x0<=_0x3219e8?this['loadLevel'](_0x3219e8):!0x1;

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

},'isSet':function(_0x361f7b){
return null!==this['get'](_0x361f7b);

},'initUnset':function(_0x523e32,_0x4927ea){
null===this['get'](_0x523e32)&&this['set'](_0x523e32,_0x4927ea);

},'get':function(_0x2baa8b){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x2baa8b));

}catch(_0x162514){
return window['localStorage']['getItem'](_0x2baa8b);

}
},'getInt':function(_0x3840f6){
return~~this['get'](_0x3840f6);

},'getFloat':function(_0x337a6a){
return parseFloat(this['get'](_0x337a6a));

},'getBool':function(_0x4c17f6){
return!!this['get'](_0x4c17f6);

},'key':function(_0x6dbeb2){
return this['isCapable']()?window['localStorage']['key'](_0x6dbeb2):null;

},'set':function(_0x4b99a3,_0x21a879){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x4b99a3,JSON['stringify'](_0x21a879));

}catch(_0x146e49){
console['log'](_0x146e49);

}
},'setHighest':function(_0x1417d7,_0x53794e){
_0x53794e>this['getFloat'](_0x1417d7)&&this['set'](_0x1417d7,_0x53794e);

},'remove':function(_0x21beae){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x21beae);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.fullscreen')['requires']('impact.entity','plugins.handlers.size-handler','plugins.director')['defines'](function(){
ig['Fullscreen']={
'enableFullscreenButton':!0x0,'div_layer_name':'fsc','_isEnabled':'notChecked','isEnabled':function(){
'notChecked'==this['_isEnabled']&&(this['_isEnabled']=document['fullscreenEnabled']||document['mozFullScreenEnabled']||document['webkitFullscreenEnabled']||document['msFullscreenEnabled']?!0x0:!0x1);
return this['_isEnabled'];

},'isFullscreen':function(){
return ig['Fullscreen']['isEnabled']()&&(document['fullscreenElement']||document['mozFullScreenElement']||document['webkitFullscreenElement']||document['msFullscreenElement'])?!0x0:!0x1;

},'toggleFullscreen':function(){
ig['Fullscreen']['isFullscreen']()?ig['Fullscreen']['exitFullscreen']():ig['Fullscreen']['requestFullscreen']();
ig['sizeHandler']['orientationDelayHandler']();

},'requestFullscreen':function(){
var _0xd6676b=document['documentElement'];
_0xd6676b['requestFullscreen']?_0xd6676b['requestFullscreen']():_0xd6676b['webkitRequestFullscreen']?_0xd6676b['webkitRequestFullscreen']():_0xd6676b['mozRequestFullScreen']?_0xd6676b['mozRequestFullScreen']():_0xd6676b['msRequestFullscreen']?_0xd6676b['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x2864ee){
var _0x2e2374=ig['Fullscreen']['divs'],_0x38c73b;
for(_0x38c73b in _0x2e2374)_0x2e2374=ig['domHandler']['getElementById']('#'+_0x38c73b),ig['domHandler']['hide'](_0x2e2374);
return this['parent'](_0x2864ee);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x91a034=ig['Fullscreen']['divs'],_0x338f8f;
for(_0x338f8f in _0x91a034){
var _0x113b0f=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x505567=ig['domHandler']['getElementById']('#'+_0x338f8f),_0x3aaf5d=_0x91a034[_0x338f8f]['entity_pos_x'],_0x593371=_0x91a034[_0x338f8f]['entity_pos_y'],_0x3fbe86=_0x91a034[_0x338f8f]['width'],_0x16eeda=_0x91a034[_0x338f8f]['height'],_0xf32182=ig['domHandler']['getElementById']('#canvas'),_0x6f14fa=ig['domHandler']['getOffsets'](_0xf32182);
ig['ua']['mobile']?(_0xf32182=_0x6f14fa['left'],_0x6f14fa=_0x6f14fa['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x3aaf5d=Math['floor'](_0xf32182+_0x3aaf5d*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x593371=Math['floor'](_0x6f14fa+_0x593371*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x3fbe86=Math['floor'](_0x3fbe86*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x16eeda=Math['floor'](_0x16eeda*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x3aaf5d=Math['floor'](_0x3aaf5d*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x593371=Math['floor'](_0x593371*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3fbe86=Math['floor'](_0x3fbe86*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x16eeda=Math['floor'](_0x16eeda*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0xf32182=_0x6f14fa['left'],_0x6f14fa=_0x6f14fa['top'],_0x3aaf5d=Math['floor'](_0xf32182+_0x3aaf5d*_0x113b0f)+'px',_0x593371=Math['floor'](_0x6f14fa+_0x593371*_0x113b0f)+'px',_0x3fbe86=Math['floor'](_0x3fbe86*_0x113b0f)+'px',_0x16eeda=Math['floor'](_0x16eeda*_0x113b0f)+'px');
ig['domHandler']['css'](_0x505567,{
'float':'left','position':'absolute','left':_0x3aaf5d,'top':_0x593371,'width':_0x3fbe86,'height':_0x16eeda,'z-index':0x3
});
_0x91a034[_0x338f8f]['font-size']&&ig['domHandler']['css'](_0x505567,{
'font-size':_0x91a034[_0x338f8f]['font-size']*_0x113b0f+'px'
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x3e4688,_0x3371ce,_0x344afb){
this['parent'](_0x3e4688,_0x3371ce,_0x344afb);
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
var _0x23ab10=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x23ab10?(ig['domHandler']['show'](_0x23ab10),ig['domHandler']['attr'](_0x23ab10,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x118e92,_0x3cf993){
_0x118e92=this['pos']['x'];
_0x3cf993=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0x118e92&&this['prevPos']['y']===_0x3cf993)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x118e92,this['prevPos']['y']=_0x3cf993);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));
ig['game']['isGameStart']?(this['pos']['x']=this['pos']['y']=-0x3e8,this['hide']()):(this['pos']['x']=this['pos']['y']=0x10,this['show']());

},'hide':function(){
var _0x1d9455=ig['Fullscreen']['divs'],_0x23779a;
for(_0x23779a in _0x1d9455)_0x1d9455=ig['domHandler']['getElementById']('#'+_0x23779a),ig['domHandler']['hide'](_0x1d9455);

},'show':function(){
var _0x456fab=ig['Fullscreen']['divs'],_0x32ca0f;
for(_0x32ca0f in _0x456fab)_0x456fab=ig['domHandler']['getElementById']('#'+_0x32ca0f),ig['domHandler']['show'](_0x456fab);

},'createClickableOutboundLayer':function(){
var _0x40b93b=this['identifier'],_0x420887=this['invisImagePath'],_0xcb18a9=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0xcb18a9,'id',_0x40b93b);
ig['domHandler']['attr'](_0xcb18a9,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x4b35f0=ig['domHandler']['create']('a'),_0x28f141=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x28f141,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x28f141,'src',_0x420887);
_0x420887=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x3334f9=ig['domHandler']['getElementById']('#canvas'),_0x3334f9=ig['domHandler']['getOffsets'](_0x3334f9),_0x38302f=_0x3334f9['left'],_0x41a0ac=_0x3334f9['top'];
console['log'](_0x3334f9['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x3334f9=Math['floor'](_0x38302f+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x41a0ac=Math['floor'](_0x41a0ac+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x38302f=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x420887=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x3334f9=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x41a0ac=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x38302f=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x420887=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x3334f9=ig['domHandler']['getElementById']('#canvas'),_0x3334f9=ig['domHandler']['getOffsets'](_0x3334f9),_0x38302f=_0x3334f9['left'],_0x41a0ac=_0x3334f9['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x3334f9=Math['floor'](_0x38302f+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x41a0ac=Math['floor'](_0x41a0ac+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x38302f=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x420887=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x3334f9=Math['floor'](_0x38302f+this['pos']['x']*_0x420887)+'px',_0x41a0ac=Math['floor'](_0x41a0ac+this['pos']['y']*_0x420887)+'px',_0x38302f=Math['floor'](this['size']['x']*_0x420887)+'px',_0x420887=Math['floor'](this['size']['y']*_0x420887)+'px');
ig['domHandler']['css'](_0xcb18a9,{
'float':'left','position':'absolute','left':_0x3334f9,'top':_0x41a0ac,'width':_0x38302f,'height':_0x420887,'z-index':0x3
});
ig['domHandler']['addEvent'](_0xcb18a9,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x4b35f0,_0x28f141);
ig['domHandler']['appendChild'](_0xcb18a9,_0x4b35f0);
ig['domHandler']['appendToBody'](_0xcb18a9);
ig['Fullscreen']['divs'][_0x40b93b]={

};
ig['Fullscreen']['divs'][_0x40b93b]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x40b93b]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x40b93b]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x40b93b]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x5a55d3,_0x8e23e5,_0x51e00a,_0x3802e8){
this['r']=_0x5a55d3||0x0;
this['g']=_0x8e23e5||0x0;
this['b']=_0x51e00a||0x0;
this['a']=_0x3802e8||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x31ae2a=this['r']['toString'](0x10),_0x4db1a6=this['g']['toString'](0x10),_0xb6dc23=this['b']['toString'](0x10);
0x2>_0x31ae2a['length'];
)_0x31ae2a='0'+_0x31ae2a;
for(;
0x2>_0x4db1a6['length'];
)_0x4db1a6='0'+_0x4db1a6;
for(;
0x2>_0xb6dc23['length'];
)_0xb6dc23='0'+_0xb6dc23;
return'#'+_0x31ae2a+_0x4db1a6+_0xb6dc23;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x11ed35,_0x96b17a,_0x3d5725){
this['parent'](_0x11ed35,_0x96b17a,_0x3d5725);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x11ed35=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x96b17a=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x11ed35['chain'](_0x96b17a);
_0x11ed35['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x4237b8){
for(k in dynamicClickableEntityDivs)if(k==_0x4237b8)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x791cf3,_0x5ad2b9,_0x342305){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x791cf3)?(ig['game']['showOverlay']([_0x791cf3]),$('#'+_0x791cf3)['find']('[href]')['attr']('href',_0x5ad2b9)):this['createClickableOutboundLayer'](_0x791cf3,_0x5ad2b9,'media/graphics/misc/invisible.png',_0x342305));

},'createClickableOutboundLayer':function(_0x2fc48d,_0x3142d4,_0x5be510,_0x189922){
var _0x5dccea=ig['$new']('div');
_0x5dccea['id']=_0x2fc48d;
document['body']['appendChild'](_0x5dccea);
_0x5dccea=$('#'+_0x5dccea['id']);
_0x5dccea['css']('float','left');
_0x5dccea['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x3d0f85=window['innerHeight']/mobileHeight,_0x5bcbfe=window['innerWidth']/mobileWidth;
_0x5dccea['css']('left',this['pos']['x']*_0x5bcbfe);
_0x5dccea['css']('top',this['pos']['y']*_0x3d0f85);
_0x5dccea['css']('width',this['size']['x']*_0x5bcbfe);
_0x5dccea['css']('height',this['size']['y']*_0x3d0f85);

}else _0x3d0f85=w/0x2-destW/0x2,_0x5bcbfe=h/0x2-destH/0x2,console['log'](_0x3d0f85,_0x5bcbfe),_0x5dccea['css']('left',_0x3d0f85+this['pos']['x']*multiplier),_0x5dccea['css']('top',_0x5bcbfe+this['pos']['y']*multiplier),_0x5dccea['css']('width',this['size']['x']*multiplier),_0x5dccea['css']('height',this['size']['y']*multiplier);
_0x189922?_0x5dccea['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x3142d4+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x5be510+'\x27></a>'):_0x5dccea['html']('<a\x20href=\x27'+_0x3142d4+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x5be510+'\x27></a>');
dynamicClickableEntityDivs[_0x2fc48d]={

};
dynamicClickableEntityDivs[_0x2fc48d]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x2fc48d]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x2fc48d]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x2fc48d]['entity_pos_y']=this['pos']['y'];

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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x188bf4,_0x2bb9c3,_0x1d66e8){
this['parent'](_0x188bf4,_0x2bb9c3,_0x1d66e8);
!ig['global']['wm']&&!isNaN(_0x1d66e8['zIndex'])&&(this['zIndex']=_0x1d66e8['zIndex']);
_0x188bf4=Math['floor'](0x100*Math['random']());
_0x2bb9c3=Math['floor'](0x100*Math['random']());
_0x1d66e8=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x188bf4+','+_0x1d66e8+','+_0x2bb9c3+',1)';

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
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x404643){
this['pos']=new Vector2(_0x404643['pos']['x'],_0x404643['pos']['y']);
this['size']=new Vector2(_0x404643['size']['x'],_0x404643['size']['y']);
var _0x416c2c='more-games',_0x729a43='www.google.com',_0x30799e=!0x1;
_0x404643['div_layer_name']&&(_0x416c2c=_0x404643['div_layer_name']);
_0x404643['link']&&(_0x729a43=_0x404643['link']);
_0x404643['newWindow']&&(_0x30799e=_0x404643['newWindow']);
this['createClickableLayer'](_0x416c2c,_0x729a43,_0x30799e);

},'createClickableLayer':function(_0x3a7ff9,_0x3c7800,_0x369276){
this['identifier']=_0x3a7ff9;
var _0x371441=ig['domHandler']['getElementById']('#'+_0x3a7ff9);
_0x371441?(ig['domHandler']['show'](_0x371441),ig['domHandler']['attr'](_0x371441,'href',_0x3c7800)):this['createClickableOutboundLayer'](_0x3a7ff9,_0x3c7800,this['invisImagePath'],_0x369276);

},'update':function(_0x55a6a3,_0x13a11c){
this['pos']['x']===_0x55a6a3&&this['pos']['y']===_0x13a11c||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'createClickableOutboundLayer':function(_0xae71c6,_0xf72f4,_0x5082c3,_0x426985){
var _0x2000b7=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x2000b7,'id',_0xae71c6);
var _0x7fb671=ig['domHandler']['create']('a');
_0x426985?(ig['domHandler']['attr'](_0x7fb671,'href',_0xf72f4),ig['domHandler']['attr'](_0x7fb671,'target','_blank')):ig['domHandler']['attr'](_0x7fb671,'href',_0xf72f4);
_0xf72f4=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0xf72f4,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0xf72f4,'src',_0x5082c3);
_0x5082c3=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x426985=ig['domHandler']['getElementById']('#canvas');
_0x426985=ig['domHandler']['getOffsets'](_0x426985);
var _0x245189=_0x426985['left'],_0xfee871=_0x426985['top'];
console['log'](_0x426985['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x426985=Math['floor'](_0x245189+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xfee871=Math['floor'](_0xfee871+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x245189=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x5082c3=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x426985=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xfee871=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x245189=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5082c3=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x426985=ig['domHandler']['getElementById']('#canvas'),_0x426985=ig['domHandler']['getOffsets'](_0x426985),_0x245189=_0x426985['left'],_0xfee871=_0x426985['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x426985=Math['floor'](_0x245189+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xfee871=Math['floor'](_0xfee871+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x245189=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5082c3=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x426985=Math['floor'](_0x245189+this['pos']['x']*_0x5082c3)+'px',_0xfee871=Math['floor'](_0xfee871+this['pos']['y']*_0x5082c3)+'px',_0x245189=Math['floor'](this['size']['x']*_0x5082c3)+'px',_0x5082c3=Math['floor'](this['size']['y']*_0x5082c3)+'px');
ig['domHandler']['css'](_0x2000b7,{
'float':'left','position':'absolute','left':_0x426985,'top':_0xfee871,'width':_0x245189,'height':_0x5082c3,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x2000b7,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x7fb671,_0xf72f4);
ig['domHandler']['appendChild'](_0x2000b7,_0x7fb671);
ig['domHandler']['appendToBody'](_0x2000b7);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0xae71c6]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0xae71c6]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0xae71c6]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0xae71c6]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0xae71c6]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x49861d,_0x1f8290,_0xf5d35d){
this['parent'](_0x49861d,_0x1f8290,_0xf5d35d);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0xf5d35d&&_0xf5d35d['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0xf5d35d['div_layer_name']?_0xf5d35d['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x2a4dd4=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x2a4dd4);

},'hide':function(){
var _0x253169=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x253169);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x327da0,_0x1968c7,_0x3c86f4){
this['parent'](_0x327da0,_0x1968c7,_0x3c86f4);
if(_0x3c86f4)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x327da0=_0x3c86f4['div_layer_name'],console['log']('settings.centralize:',_0x3c86f4['centralize']),_0x3c86f4['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x327da0='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x327da0,'centralize':centralize
});

}catch(_0x4f280b){
console['log'](_0x4f280b);

}this['kill']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/btn_more_games.png',0x59,0x59),'size':{
'x':0x59,'y':0x59
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x2521e6,_0x4cbcc2,_0x4a98c1){
this['parent'](_0x2521e6,_0x4cbcc2,_0x4a98c1);
ig['global']['wm']||(this['div_layer_name']=_0x4a98c1['div_layer_name']?_0x4a98c1['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
ig['game']['isGameStart']&&(this['pos']['x']=-0x3e8,this['hide']());

},'show':function(){
var _0x5b2443=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x5b2443);

},'hide':function(){
var _0x170ff5=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x170ff5);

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
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x302c92,_0x2392af,_0x2dd6d0){
this['parent'](_0x302c92,_0x2392af,_0x2dd6d0);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x1c1cb0){
console['log'](_0x1c1cb0);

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
var _0xea29e2=ig['system']['context'];
_0xea29e2['save']();
var _0x508399=ig['system']['width']/0x2,_0x451181=ig['system']['height']/0x2;
_0xea29e2['translate'](_0x508399,_0x451181);
_0xea29e2['rotate'](this['move']*Math['PI']/0xb4);
_0xea29e2['beginPath']();
_0xea29e2['moveTo'](0x0,0x0);
for(var _0x2d407f=0x0,_0x278c6a=0x1;
0x30>=_0x278c6a;
_0x278c6a+=0x1)_0xea29e2['lineTo'](0x0+0x320*Math['cos'](0x2*_0x278c6a*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x278c6a*Math['PI']/0x30)),_0x2d407f++,0x2==_0x2d407f&&(_0x2d407f=0x0,_0xea29e2['lineTo'](0x0,0x0));
_0xea29e2['translate'](-_0x508399,-_0x451181);
_0x508399=_0xea29e2['createRadialGradient'](_0x508399,_0x451181,0x64,_0x508399,_0x451181,0xfa);
_0x508399['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x508399['addColorStop'](0x1,'rgba(0,0,0,0)');
_0xea29e2['fillStyle']=_0x508399;
_0xea29e2['fill']();
_0xea29e2['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x1f2cf4,_0x92d1c0,_0x53d040){
this['parent'](_0x1f2cf4,_0x92d1c0,_0x53d040);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);

}catch(_0x5a5519){
console['log'](_0x5a5519);

}
}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'update':function(){
this['parent']();
this['updateKittyOpening']();

},'draw':function(){
this['parent']();
ig['global']['wm']||(this['nextLevelTimer']&&0x0>this['nextLevelTimer']['delta']()&&(ig['system']['context']['globalAlpha']=-this['nextLevelTimer']['delta']()),this['drawKittyOpening']());

},'updateKittyOpening':function(){
this['initTimer']&&0x0<this['initTimer']['delta']()&&(this['initTimer']=null,this['kittyTimer']=new ig['Timer'](0.15));
this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

},'drawKittyOpening':function(){
var _0x19430c=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x19430c['addColorStop'](0x0,'#ffed94');
_0x19430c['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x19430c;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'init':function(_0x4a5400,_0x35da6c,_0x584ebc){
this['parent'](_0x4a5400,_0x35da6c,_0x584ebc);
ig['game']['pointer']=this;

},'check':function(_0xf5364){
this['objectArray']['push'](_0xf5364);

},'clickObject':function(_0x12ff65){
this['isFirstPressed']&&'function'==typeof _0x12ff65['clicked']&&(_0x12ff65['clicked'](),this['addToClickedObjectList'](_0x12ff65));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x12ff65['clicking']&&_0x12ff65['clicking']();
this['isReleased']&&'function'==typeof _0x12ff65['released']&&(_0x12ff65['released'](),this['removeFromClickedObjectList'](_0x12ff65));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x59f2de=null,_0x4e321d=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x4e321d&&(_0x4e321d=this['objectArray'][a]['zIndex'],_0x59f2de=this['objectArray'][a]);
if(null!=_0x59f2de)null!=this['hoveringItem']?this['hoveringItem']!=_0x59f2de&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x59f2de['over']&&_0x59f2de['over']()):'function'==typeof _0x59f2de['over']&&_0x59f2de['over'](),this['hoveringItem']=_0x59f2de,this['clickObject'](_0x59f2de),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x59f2de=0x0;
_0x59f2de<this['clickedObjectList']['length'];
_0x59f2de++)_0x4e321d=this['clickedObjectList'][_0x59f2de],'function'==typeof _0x4e321d['releasedOutside']&&_0x4e321d['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0xa55f45){
this['clickedObjectList']['push'](_0xa55f45);

},'removeFromClickedObjectList':function(_0x58dd31){
for(var _0x59ecca=[],_0x413e5e=0x0;
_0x413e5e<this['clickedObjectList']['length'];
_0x413e5e++){
var _0x4db932=this['clickedObjectList'][_0x413e5e];
_0x4db932!=_0x58dd31&&_0x59ecca['push'](_0x4db932);

}this['clickedObjectList']=_0x59ecca;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x1ab9ae,_0x4a9d1a,_0x41f9ee){
this['parent'](_0x1ab9ae,_0x4a9d1a,_0x41f9ee);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x3dc1e9,_0x3c97eb,_0x1a755b){
this['parent'](_0x3dc1e9,_0x3c97eb,_0x1a755b);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x2ca135){
for(k in dynamicClickableEntityDivs)if(k==_0x2ca135)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x3c5331,_0x2c80ed,_0x553c7e){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x3c5331)?(ig['game']['showOverlay']([_0x3c5331]),$('#'+_0x3c5331)['find']('[href]')['attr']('href',_0x2c80ed)):this['createClickableOutboundLayer'](_0x3c5331,_0x2c80ed,'media/graphics/misc/invisible.png',_0x553c7e));

},'createClickableOutboundLayer':function(_0x505867,_0x9dd10e,_0x36a268,_0x5d060f){
var _0x4d7d49=ig['$new']('div');
_0x4d7d49['id']=_0x505867;
document['body']['appendChild'](_0x4d7d49);
$('#'+_0x4d7d49['id'])['css']('float','left');
$('#'+_0x4d7d49['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x4d7d49['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x4d7d49['id'])['css']('position','absolute');
var _0x5f33ae=w/0x2-destW/0x2,_0x57db26=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x4d7d49['id'])['css']('left',this['pos']['x']),$('#'+_0x4d7d49['id'])['css']('top',this['pos']['y'])):($('#'+_0x4d7d49['id'])['css']('left',_0x5f33ae+this['pos']['x']*multiplier),$('#'+_0x4d7d49['id'])['css']('top',_0x57db26+this['pos']['y']*multiplier));
_0x5d060f?$('#'+_0x4d7d49['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x9dd10e+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x36a268+'\x27></a>'):$('#'+_0x4d7d49['id'])['html']('<a\x20href=\x27'+_0x9dd10e+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x36a268+'\x27></a>');
dynamicClickableEntityDivs[_0x505867]={

};
dynamicClickableEntityDivs[_0x505867]['width']=$('#'+_0x4d7d49['id'])['width']();
dynamicClickableEntityDivs[_0x505867]['height']=$('#'+_0x4d7d49['id'])['height']();
dynamicClickableEntityDivs[_0x505867]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x505867]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x2bba3b=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x2bba3b['length'];
i++)_0x2bba3b[i]!=this&&(_0x2bba3b[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x23d6bd=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x23d6bd['length'];
i++)_0x23d6bd[i]!=this&&(_0x23d6bd[i]['isSelected']=!0x1);

},'update':function(){
this['parent']();
this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game.btn')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityBtn=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':[],'logoImg':null,'zIndex':0x14,'size':{
'x':0x6a,'y':0x6f
},'isClicking':!0x1,'isEnabled':!0x0,'init':function(_0x5a6758,_0x134cb6,_0x3111b2){
this['logoImg']=this['logo'][0x0];
this['parent'](_0x5a6758,_0x134cb6,_0x3111b2);

},'draw':function(){
this['isClicking']&&!this['checkMousePos']()&&(this['logoImg']=this['logo'][0x0],this['isClicking']=!0x1);
this['logoImg']['draw'](this['pos']['x'],this['pos']['y']);

},'checkMousePos':function(){
var _0x4017dd=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
_0x4017dd['refreshPos']();
return _0x4017dd['pos']['x']>=this['pos']['x']&&_0x4017dd['pos']['x']<=this['pos']['x']+this['size']['x']&&_0x4017dd['pos']['y']>=this['pos']['y']&&_0x4017dd['pos']['y']<=this['pos']['y']+this['size']['y'];

},'clicked':function(){
this['isClicking']||(this['logoImg']=this['logo'][0x1],this['isClicking']=!0x0);

},'clicking':function(){
!this['isClicking']&&this['isEnabled']&&(this['logoImg']=this['logo'][0x1],this['isClicking']=!0x0);

},'released':function(){
this['logoImg']=this['logo'][0x0];
this['isClicking']=!0x1;
this['isEnabled']&&this['interact']();

},'interact':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.background.bg')['requires']('impact.entity','impact.game')['defines'](function(){
EntityBackGround=ig['Entity']['extend']({
'size':{
'x':0x98,'y':0x25
},'nameTag':'b','zIndex':-0x1,'maxVel':{
'x':0x3e8,'y':0x3e8
},'animSheet':new ig['AnimationSheet']('media/graphics/backgrounds/desktop/background.png',0x21c,0x3c0),'init':function(_0x225594,_0x27f34a,_0x381e19){
this['parent'](_0x225594,_0x27f34a,_0x381e19);
this['initbackground'](ig['game']['mainmenu']['rStage']);
ig['game']['background']=this;

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'activeBackground':function(){
console['log']('Prepare\x20move\x20BG');

},'moveUp':function(){
0x190>this['pos']['y']&&this['tween']({
'pos':{
'x':this['pos']['x']+0x0,'y':this['pos']['y']+0x64
}
},0.2,{
'onComplete':function(){

}['bind'](this)
})['start']();

},'initbackground':function(_0x16b7fe){
this['addAnim']('background1',0x1,[_0x16b7fe]);
this['addAnim']('background2',0x1,[_0x16b7fe]);
this['addAnim']('background3',0x1,[_0x16b7fe]);
this['addAnim']('background4',0x1,[_0x16b7fe]);
this['addAnim']('background5',0x1,[_0x16b7fe]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.characters')['requires']('impact.entity','impact.game')['defines'](function(){
EntityKawaii=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['B'],'size':{
'x':53.25,'y':53.25
},'offset':{
'x':8.875,'y':8.875
},'zIndex':0x3e8,'flip':!0x1,'isjump':!0x1,'force':0x1f4,'forceup':0x1f4,'forcedown':0x12c,'isforcetram':!0x1,'forceuptram':0xfa,'forcedowntram':0x96,'lifeTime':0x5dc,'maxLifeTime':0x5dc,'maxchar':0x14,'setTimer':!0x1,'turnDir':['left','right'],'jumpLeft':!0x1,'jumpRight':!0x1,'isfirstjump':!0x1,'isPressJump':!0x1,'isDeath':!0x1,'isGround':!0x0,'isReachedTop':!0x1,'isActivate':!0x1,'isItemActive':!0x1,'itemTag':null,'isTriggerTrampoline':!0x1,'isCheckTram':!0x1,'cmdPlayerJump':!0x1,'cmdPlayerFall':!0x1,'cmdPlayerFallDown':!0x1,'cmdPlayerSpikeFall':!0x1,'localID':0x1,'oldID':0x1,'step':0x1,'soundKey':'collect','fallVel':{
'x':0xc8,'y':0x14d
},'spikeFallVel':{
'x':0xc8,'y':0x1f4
},'maxVel':{
'x':0x3e8,'y':0x3e8
},'ohoh':'ohoh','ifRunOHOH':!0x1,'animSheet':new ig['AnimationSheet']('media/graphics/game/ingame/kawaii-all.png',0x47,0x47),'init':function(_0x5be3df,_0x27c623,_0xfed048){
this['parent'](_0x5be3df+this['offset']['x'],_0x27c623+this['offset']['y'],_0xfed048);
this['initcharacter']();
this['updatecharacter']();
this['localID']=ig['game']['charid'];
ig['game']['characters']=this;

},'update':function(){
this['parent']();
this['lifeTime']>=this['maxLifeTime']?this['lifeTime']=this['maxLifeTime']:0x0>=this['lifeTime']&&(this['lifeTime']=0x0,ig['game']['gamecon']['canControl']=!0x1);
this['isPressJump']&&(this['pos']['y']<0.635*(ig['system']['height']+this['offset']['y']+0x14)&&this['isjump']&&!this['isfirstjump']&&!this['isReachedTop']&&0x1==this['step']?(this['vel']['y']=this['forcedown'],this['vel']['y']=this['isforcetram']?this['forcedowntram']:this['forcedown'],this['cmdPlayerJump']=!0x1,this['isReachedTop']=!0x0,this['step']=0x2,ig['game']['isGameStart']=!0x0):this['pos']['y']>0.653*(ig['system']['height']+this['offset']['y']+0x14)&&this['isjump']&&(!this['isfirstjump']&&this['isReachedTop']&&0x2==this['step'])&&(this['vel']['y']=this['isforcetram']?-this['forceuptram']:-this['forceup'],this['isjump']=!0x1,this['isfirstjump']=!0x0,this['step']=0x3,ig['game']['isGameStart']=!0x0),!0x1==this['isjump']&&0x3==this['step']&&(this['vel']['y']=0x0,this['isGround']=!0x0,this['isPressJump']=!0x1,this['step']=0x4));
this['isPressJump']&&(this['pos']['y']<0.6*(ig['system']['height']+this['offset']['y']+0x14)&&this['isjump']&&this['isfirstjump']&&0x4==this['step']?(this['step']=0x5,this['vel']['y']=this['isforcetram']?this['forcedowntram']:this['forcedown']):this['pos']['y']>0.66*(ig['system']['height']+this['offset']['y']+0x14)&&this['isjump']&&this['isfirstjump']&&0x5==this['step']?(this['step']=0x6,this['vel']['y']=this['isforcetram']?-this['forceuptram']:-this['forceup'],this['isjump']=!0x1):this['pos']['y']<=0.66*(ig['system']['height']+this['offset']['y']+0x14)&&!this['isjump']&&(this['isfirstjump']&&0x6==this['step'])&&(this['vel']['y']=0x0,this['step']=0x7),!0x1==this['isjump']&&0x7==this['step']&&(this['step']=0x4,this['isforcetram']=!0x1,this['isGround']=!0x0,this['isPressJump']=!0x1));
this['cmdPlayerJump']&&(this['vel']['y']=-this['forceup']);
this['cmdPlayerFall']&&(this['vel']['y']=0x1f4);
this['cmdPlayerFallDown']&&('left'==this['turnDir']?(0x0>=-this['fallVel']['x']&&(this['fallVel']['x']-=0x3),this['vel']['x']=-this['fallVel']['x']):(0x0<=this['fallVel']['x']&&(this['fallVel']['x']-=0x3),this['vel']['x']=this['fallVel']['x']),this['vel']['y']=this['fallVel']['y']);
this['cmdPlayerSpikeFall']&&('left'==this['turnDir']?(0x0>=-this['spikeFallVel']['x']&&(this['spikeFallVel']['x']-=0x1),this['spikeFallVel']['y']-=0x10,this['vel']['x']=-this['spikeFallVel']['x']):(0x0<=this['spikeFallVel']['x']&&(this['spikeFallVel']['x']-=0x1),this['spikeFallVel']['y']-=0x10,this['vel']['x']=this['spikeFallVel']['x']),this['vel']['y']=-this['spikeFallVel']['y']);
this['pos']['y']>ig['system']['height']&&ig['game']['director']['loadLevel'](0x4);
this['isDeath']&&(this['currentAnim']['angle']='left'==this['turnDir']?this['currentAnim']['angle']-0.1:this['currentAnim']['angle']+0.1);

},'checkTrampolineFinish':function(){
this['isCheckTram']=!0x0;

},'moveFirst':function(){
this['isjump']=this['cmdPlayerJump']=!0x0;

},'moveLeft':function(){
this['vel']['y']=this['isforcetram']?-this['forceuptram']:-this['forceup'];
this['turnDir']='left';
this['isjump']=!0x0;
this['isGround']=this['isActivate']=!0x1;
this['flip']=!0x0;
this['setTimer']=!0x1;
this['currentAnim']['flip']['x']=this['flip'];

},'moveRight':function(){
this['vel']['y']=this['isforcetram']?-this['forceuptram']:-this['forceup'];
this['turnDir']='right';
this['isjump']=!0x0;
this['setTimer']=this['flip']=this['isGround']=this['isActivate']=!0x1;
this['currentAnim']['flip']['x']=this['flip'];

},'moveDown':function(){
this['runSoundOHOH']();
this['cmdPlayerFall']=!0x0;

},'fallDown':function(){
this['runSoundOHOH']();
this['cmdPlayerFallDown']=!0x0;

},'spikeFall':function(){
this['runSoundOHOH']();
this['cmdPlayerSpikeFall']=!0x0;

},'runSoundOHOH':function(){
this['isRunOHOH']||(ig['soundHandler']['bgmPlayer']['stop'](),ig['soundHandler']['sfxPlayer']['play'](this['ohoh']),this['isRunOHOH']=!0x0);

},'draw':function(){
this['parent']();

},'check':function(_0x338ca8){
this['isDeath']||('normal'==_0x338ca8['nameTag']&&this['isGround']&&!this['isActivate']?(_0x338ca8['Activate'](),this['isActivate']=!0x0,ig['game']['score']=0x0<ig['game']['mainmenu']['scoreTimer']['delta']()?ig['game']['score']+0x1:ig['game']['score']+0x2):'falling'==_0x338ca8['nameTag']&&this['isGround']&&!this['isActivate']?(this['isDeath']=!0x0,_0x338ca8['Activate'](),console['log']('falling'),this['isActivate']=!0x0,this['moveDown'](),ig['game']['setplatform']['killItem'](_0x338ca8)):'spike'==_0x338ca8['nameTag']&&this['isGround']&&!this['isActivate']?(this['spikeFall'](),this['isDeath']=!0x0,console['log']('spike'),_0x338ca8['Activate'](),this['isActivate']=!0x0):'invisible'==_0x338ca8['nameTag']&&this['isGround']&&!this['isActivate']?(_0x338ca8['Activate'](),this['isActivate']=!0x0,_0x338ca8['isInvisible']?(this['isDeath']=!0x0,console['log']('invisible'),this['moveDown']()):ig['game']['score']+=0x1):'invisible'==_0x338ca8['nameTag']&&this['isGround']&&_0x338ca8['isInvisible']?(this['isDeath']=!0x0,console['log']('invisible'),this['moveDown']()):'abnormal'==_0x338ca8['nameTag']&&this['isGround']&&!this['isActivate']?(this['sActivate']=!0x0,this['setTimer']||(_0x338ca8['Activate'](),this['setTimer']=!0x0),0x0<ig['game']['mainmenu']['timer']['delta']()&&(this['isDeath']=!0x0,console['log']('abnormal'),this['moveDown']())):'blank'==_0x338ca8['nameTag']&&this['isGround']&&!this['isActivate']?(this['fallDown'](),_0x338ca8['Activate'](),this['isDeath']=!0x0,console['log']('blank'),this['isActivate']=!0x0):'itemtime'==_0x338ca8['nameTag']&&this['isGround']&&!this['isItemActive']?(this['lifeTime']=0x0<ig['game']['mainmenu']['timeTimer']['delta']()?this['lifeTime']+0x64:this['lifeTime']+0xc8,_0x338ca8['Activate'](),this['itemTag']=_STRINGS['Game']['Items']['ExtraTime'],this['isItemActive']=!0x0,ig['soundHandler']['sfxPlayer']['play'](this['soundKey']),ig['game']['setplatform']['killItem'](_0x338ca8)):'trampoline'==_0x338ca8['nameTag']&&this['isGround']&&!this['isItemActive']?!this['isjump']&&!this['isPressJump']&&(this['isforcetram']=this['isPressJump']=!0x0,'left'==this['turnDir']?this['moveLeft']():this['moveRight'](),ig['game']['setplatform']['initContinuePlatformByTrampoline'](),ig['game']['setplatform']['moveAllTrampoline'](),ig['game']['setplatform']['moveAllItemTrampoline'](),ig['game']['background']['moveUp'](),this['isTriggerTrampoline']=!0x0,this['itemTag']=_STRINGS['Game']['Items']['Trampoline'],this['isItemActive']=!0x0,ig['soundHandler']['sfxPlayer']['play'](this['soundKey']),_0x338ca8['Activate'](),ig['game']['setplatform']['killItem'](_0x338ca8)):'itemmulscore'==_0x338ca8['nameTag']&&this['isGround']&&!this['isItemActive']?(_0x338ca8['Activate'](),ig['game']['mainmenu']['scoreTimer']['set'](0x5),this['itemTag']=_STRINGS['Game']['Items']['ScoreMultiple'],this['isItemActive']=!0x0,ig['soundHandler']['sfxPlayer']['play'](this['soundKey']),ig['game']['setplatform']['killItem'](_0x338ca8)):'itemmultime'==_0x338ca8['nameTag']&&this['isGround']&&!this['isItemActive']?(_0x338ca8['Activate'](),ig['game']['mainmenu']['timeTimer']['set'](0x5),this['itemTag']=_STRINGS['Game']['Items']['TimeMultiple'],this['isItemActive']=!0x0,ig['soundHandler']['sfxPlayer']['play'](this['soundKey']),ig['game']['setplatform']['killItem'](_0x338ca8)):'itemsafezone'==_0x338ca8['nameTag']&&this['isGround']&&!this['isItemActive']&&(_0x338ca8['Activate'](),this['itemTag']=_STRINGS['Game']['Items']['SafeZone'],this['isItemActive']=!0x0,ig['soundHandler']['sfxPlayer']['play'](this['soundKey']),ig['game']['setplatform']['killItem'](_0x338ca8),ig['game']['setplatform']['convertPlatfromToSafeZone'](),ig['game']['setplatform']['clearItem']()));

},'initcharacter':function(){
this['addAnim']('kawaii',0x1,[0x0]);
this['addAnim']('kawaiibear',0x1,[0x1]);
this['addAnim']('kawaiibuff',0x1,[0x2]);
this['addAnim']('kawaiicat',0x1,[0x3]);
this['addAnim']('kawaiiwbear',0x1,[0x4]);
this['addAnim']('kawaiiwalp',0x1,[0x5]);
this['addAnim']('kawaiiuni',0x1,[0x6]);
this['addAnim']('kawaiitig',0x1,[0x7]);
this['addAnim']('kawaiishark',0x1,[0x8]);
this['addAnim']('kawaiircat',0x1,[0x9]);
this['addAnim']('kawaiipanda',0x1,[0xa]);
this['addAnim']('kawaiimons',0x1,[0xb]);
this['addAnim']('kawaiilion',0x1,[0xc]);
this['addAnim']('kawaiigodzi',0x1,[0xd]);
this['addAnim']('kawaiigoat',0x1,[0xe]);
this['addAnim']('kawaiighost',0x1,[0xf]);
this['addAnim']('kawaiiegg',0x1,[0x10]);
this['addAnim']('kawaiidolp',0x1,[0x11]);
this['addAnim']('kawaiidino',0x1,[0x12]);
this['addAnim']('kawaiicow',0x1,[0x13]);

},'updatecharacter':function(){
this['localID']=ig['game']['charid'];
switch(this['localID']){
case 0x1:this['currentAnim']=this['anims']['kawaii'];
break;
case 0x2:this['currentAnim']=this['anims']['kawaiibear'];
break;
case 0x3:this['currentAnim']=this['anims']['kawaiibuff'];
break;
case 0x4:this['currentAnim']=this['anims']['kawaiicat'];
break;
case 0x5:this['currentAnim']=this['anims']['kawaiiwbear'];
break;
case 0x6:this['currentAnim']=this['anims']['kawaiiwalp'];
break;
case 0x7:this['currentAnim']=this['anims']['kawaiiuni'];
break;
case 0x8:this['currentAnim']=this['anims']['kawaiitig'];
break;
case 0x9:this['currentAnim']=this['anims']['kawaiishark'];
break;
case 0xa:this['currentAnim']=this['anims']['kawaiircat'];
break;
case 0xb:this['currentAnim']=this['anims']['kawaiipanda'];
break;
case 0xc:this['currentAnim']=this['anims']['kawaiimons'];
break;
case 0xd:this['currentAnim']=this['anims']['kawaiilion'];
break;
case 0xe:this['currentAnim']=this['anims']['kawaiigodzi'];
break;
case 0xf:this['currentAnim']=this['anims']['kawaiigoat'];
break;
case 0x10:this['currentAnim']=this['anims']['kawaiighost'];
break;
case 0x11:this['currentAnim']=this['anims']['kawaiiegg'];
break;
case 0x12:this['currentAnim']=this['anims']['kawaiidolp'];
break;
case 0x13:this['currentAnim']=this['anims']['kawaiidino'];
break;
case 0x14:this['currentAnim']=this['anims']['kawaiicow'];

}this['localID']>=this['maxchar']&&(this['localID']=this['maxchar']);
0x1>=this['localID']&&(this['localID']=0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.platform')['requires']('impact.entity','impact.game')['defines'](function(){
EntityPlatform=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'size':{
'x':0x98,'y':0x25
},'nameTag':'','zIndex':0x0,'images':{
'normal1':new ig['Image']('media/graphics/game/ingame/platform/nplatform1.png'),'normal2':new ig['Image']('media/graphics/game/ingame/platform/nplatform2.png'),'normal3':new ig['Image']('media/graphics/game/ingame/platform/nplatform3.png'),'normal4':new ig['Image']('media/graphics/game/ingame/platform/nplatform4.png'),'normal5':new ig['Image']('media/graphics/game/ingame/platform/nplatform5.png'),'invplatform':new ig['Image']('media/graphics/game/ingame/platform/invplatform.png'),'falling1':new ig['Image']('media/graphics/game/ingame/platform/fplatform1.png'),'falling2':new ig['Image']('media/graphics/game/ingame/platform/fplatform2.png'),'falling3':new ig['Image']('media/graphics/game/ingame/platform/fplatform3.png'),'falling4':new ig['Image']('media/graphics/game/ingame/platform/fplatform4.png'),'falling5':new ig['Image']('media/graphics/game/ingame/platform/fplatform5.png'),'spike1':new ig['Image']('media/graphics/game/ingame/platform/splatform1.png'),'spike2':new ig['Image']('media/graphics/game/ingame/platform/splatform2.png'),'spike3':new ig['Image']('media/graphics/game/ingame/platform/splatform3.png'),'spike4':new ig['Image']('media/graphics/game/ingame/platform/splatform4.png'),'spike5':new ig['Image']('media/graphics/game/ingame/platform/splatform5.png'),'abnormal1':new ig['Image']('media/graphics/game/ingame/platform/abnplatform1.png'),'abnormal2':new ig['Image']('media/graphics/game/ingame/platform/abnplatform2.png'),'abnormal3':new ig['Image']('media/graphics/game/ingame/platform/abnplatform3.png'),'abnormal4':new ig['Image']('media/graphics/game/ingame/platform/abnplatform4.png'),'abnormal5':new ig['Image']('media/graphics/game/ingame/platform/abnplatform5.png'),'trampoline1':new ig['Image']('media/graphics/game/ingame/platform/trampolineplatform1.png')
},'image':null,'moveFinished':!0x0,'init':function(_0x2ab4b4,_0x570baf,_0x3b226f){
ig['game']['platform']=this;
this['parent'](_0x2ab4b4,_0x570baf,_0x3b226f);
this['initplatform']();

},'initplatform':function(){
0x0==ig['game']['mainmenu']['rStage']?this['image']=this['images']['normal1']:0x1==ig['game']['mainmenu']['rStage']?this['image']=this['images']['normal2']:0x2==ig['game']['mainmenu']['rStage']?this['image']=this['images']['normal3']:0x3==ig['game']['mainmenu']['rStage']?this['image']=this['images']['normal4']:0x4==ig['game']['mainmenu']['rStage']&&(this['image']=this['images']['normal5']);

},'update':function(){
this['parent']();

},'draw':function(){
this['image']['draw'](this['pos']['x'],this['pos']['y']);
this['parent']();

},'safePlatfrom':function(){

},'firstMoveLeft':function(){
this['moveFinished']&&(this['moveFinished']=!0x1,this['tween']({
'pos':{
'x':this['pos']['x']-0x55
}
},0.2,{
'onComplete':function(){
this['moveFinished']=!0x0;
ig['game']['setplatform']['checkMoveFinish']();

}['bind'](this)
})['start']());

},'firstMoveRight':function(){
this['moveFinished']&&(this['moveFinished']=!0x1,this['tween']({
'pos':{
'x':this['pos']['x']+0x55
}
},0.2,{
'onComplete':function(){
this['moveFinished']=!0x0;
ig['game']['setplatform']['checkMoveFinish']();

}['bind'](this)
})['start']());

},'moveLeft':function(){
this['moveFinished']&&(this['moveFinished']=!0x1,this['tween']({
'pos':{
'x':this['pos']['x']-0x55,'y':this['pos']['y']+0x82
}
},0.2,{
'onComplete':function(){
this['moveFinished']=!0x0;
ig['game']['setplatform']['checkMoveFinish']();

}['bind'](this)
})['start']());

},'moveRight':function(){
this['moveFinished']&&(this['moveFinished']=!0x1,this['tween']({
'pos':{
'x':this['pos']['x']+0x55,'y':this['pos']['y']+0x82
}
},0.2,{
'onComplete':function(){
this['moveFinished']=!0x0;
ig['game']['setplatform']['checkMoveFinish']();

}['bind'](this)
})['start']());

},'moveTrampoline':function(){
this['moveFinished']&&(this['moveFinished']=!0x1,this['tween']({
'pos':'left'==ig['game']['characters']['turnDir']?{
'x':this['pos']['x']+0x55,'y':this['pos']['y']+0x38e
}:{
'x':this['pos']['x']-0x55,'y':this['pos']['y']+0x38e
}
},0.6,{
'onComplete':function(){
this['moveFinished']=!0x0;
ig['game']['setplatform']['checkMoveFinish']();
ig['game']['characters']['checkTrampolineFinish']();

}['bind'](this)
})['start']());

},'firstMove':function(){
this['moveFinished']&&this['tween']({
'pos':{
'x':this['pos']['x']+0x0,'y':this['pos']['y']+0x64
}
},0.5,{

})['start']();

},'changeToNormal':function(){
'blank'!=this['nameTag']&&('spike'==this['nameTag']&&(this['pos']['y']+=0x10),0x0==ig['game']['mainmenu']['rStage']?this['image']=this['images']['normal1']:0x1==ig['game']['mainmenu']['rStage']?this['image']=this['images']['normal2']:0x2==ig['game']['mainmenu']['rStage']?this['image']=this['images']['normal3']:0x3==ig['game']['mainmenu']['rStage']?this['image']=this['images']['normal4']:0x4==ig['game']['mainmenu']['rStage']&&(this['image']=this['images']['normal5']),this['nameTag']='normal');

},'changeToTrampoline':function(){
'blank'!=this['nameTag']&&('spike'==this['nameTag']&&(this['pos']['y']+=0x10),this['image']=this['images']['trampoline1'],this['pos']['y']-=0x1d,this['nameTag']='trampolineplatform');

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.normal-platform')['requires']('impact.entity','impact.game','game.entities.ingame.platform')['defines'](function(){
EntityNormalPlatform=EntityPlatform['extend']({
'size':{
'x':0x98,'y':0x25
},'nameTag':'normal','zIndex':0x0,'image':null,'init':function(_0x505128,_0x482f09,_0x4df362){
this['parent'](_0x505128,_0x482f09,_0x4df362);
this['initplatform']();

},'update':function(){
this['parent']();

},'draw':function(){
this['image']['draw'](this['pos']['x'],this['pos']['y']);
this['parent']();

},'Activate':function(){

},'initplatform':function(){
0x0==ig['game']['mainmenu']['rStage']?this['image']=this['images']['normal1']:0x1==ig['game']['mainmenu']['rStage']?this['image']=this['images']['normal2']:0x2==ig['game']['mainmenu']['rStage']?this['image']=this['images']['normal3']:0x3==ig['game']['mainmenu']['rStage']?this['image']=this['images']['normal4']:0x4==ig['game']['mainmenu']['rStage']&&(this['image']=this['images']['normal5']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.falling-platform')['requires']('impact.entity','impact.game','game.entities.ingame.platform')['defines'](function(){
EntityFallingPlatform=EntityPlatform['extend']({
'size':{
'x':0x99,'y':0x25
},'nameTag':'falling','zIndex':0x0,'maxVel':{
'x':0x3e8,'y':0x3e8
},'image':null,'init':function(_0x25484d,_0x542a52,_0x31d4ef){
this['parent'](_0x25484d,_0x542a52,_0x31d4ef);
this['initplatform']();

},'update':function(){
this['parent']();

},'draw':function(){
this['image']['draw'](this['pos']['x'],this['pos']['y']);
this['parent']();

},'Activate':function(){

},'initplatform':function(){
0x0==ig['game']['mainmenu']['rStage']?this['image']=this['images']['falling1']:0x1==ig['game']['mainmenu']['rStage']?this['image']=this['images']['falling2']:0x2==ig['game']['mainmenu']['rStage']?this['image']=this['images']['falling3']:0x3==ig['game']['mainmenu']['rStage']?this['image']=this['images']['falling4']:0x4==ig['game']['mainmenu']['rStage']&&(this['image']=this['images']['falling5']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.spike-platform')['requires']('impact.entity','impact.game','game.entities.ingame.platform')['defines'](function(){
EntitySpikePlatform=EntityPlatform['extend']({
'size':{
'x':0x98,'y':0x35
},'nameTag':'spike','zIndex':0x0,'maxVel':{
'x':0x3e8,'y':0x3e8
},'image':null,'init':function(_0x100c12,_0x576ee6,_0x1fd1aa){
this['parent'](_0x100c12,_0x576ee6-0x10,_0x1fd1aa);
this['initplatform']();

},'update':function(){
this['parent']();

},'draw':function(){
this['image']['draw'](this['pos']['x'],this['pos']['y']);
this['parent']();

},'Activate':function(){

},'initplatform':function(){
0x0==ig['game']['mainmenu']['rStage']?this['image']=this['images']['spike1']:0x1==ig['game']['mainmenu']['rStage']?this['image']=this['images']['spike2']:0x2==ig['game']['mainmenu']['rStage']?this['image']=this['images']['spike3']:0x3==ig['game']['mainmenu']['rStage']?this['image']=this['images']['spike4']:0x4==ig['game']['mainmenu']['rStage']&&(this['image']=this['images']['spike5']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.invisible-platform')['requires']('impact.entity','impact.game','game.entities.ingame.platform')['defines'](function(){
EntityInvisiblePlatform=EntityPlatform['extend']({
'size':{
'x':0x98,'y':0x25
},'nameTag':'invisible','zIndex':0x0,'isInvisible':!0x1,'isTween':!0x1,'maxVel':{
'x':0x3e8,'y':0x3e8
},'image':null,'myAlpha':0x1,'init':function(_0x32e5c4,_0x3e13b1,_0x49bb36){
this['parent'](_0x32e5c4,_0x3e13b1,_0x49bb36);
this['image']=this['images']['invplatform'];

},'update':function(){
this['parent']();
if('invisible'==this['nameTag']){
if((this['isInvisible']=0x0==Math['floor'](ig['game']['mainmenu']['invTimer']['delta']())%0x2?!0x0:!0x1)&&0x0!=this['myAlpha'])this['myAlpha']-=0.1;
!this['isInvisible']&&0x1!=this['myAlpha']&&(this['myAlpha']+=0.1);
this['myAlpha']=this['myAlpha']['limit'](0x0,0x1);

}else this['myAlpha']=0x1,this['isInvisible']=!0x1;

},'draw':function(){
var _0xe9ae9f=ig['system']['context'],_0x152d54=_0xe9ae9f['globalAlpha'];
_0xe9ae9f['globalAlpha']=this['myAlpha'];
this['parent']();
this['image']['draw'](this['pos']['x'],this['pos']['y']);
_0xe9ae9f['globalAlpha']=_0x152d54;

},'Activate':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.abnormal-platform')['requires']('impact.entity','impact.game','game.entities.ingame.platform')['defines'](function(){
EntityABNormalPlatform=EntityPlatform['extend']({
'size':{
'x':0x99,'y':0x25
},'nameTag':'abnormal','zIndex':0x0,'setTimer':!0x1,'isBoucneActivated':!0x1,'isActivated':!0x1,'offsetX':0x0,'offsetY':0x0,'shakeAmplitude':0x0,'maxVel':{
'x':0x3e8,'y':0x3e8
},'image':null,'init':function(_0x55a501,_0x118265,_0x52c878){
this['parent'](_0x55a501,_0x118265,_0x52c878);
this['initplatform']();

},'update':function(){
this['parent']();
'abnormal'==this['nameTag']&&(this['offsetX']=0x4*Math['random']()-0x2,this['offsetY']=0x4*Math['random']()-0x2,this['isBoucneActivated']&&ig['game']['characters']['isGround']&&(this['pos']['x']+=this['offsetX'],this['pos']['y']+=this['offsetY'],this['isActivated']&&0x0<ig['game']['mainmenu']['timer']['delta']()&&(this['vel']['y']=0x1f4)));

},'draw':function(){
this['image']['draw'](this['pos']['x'],this['pos']['y']);
this['parent']();

},'Activate':function(){
this['isBoucneActivated']||(ig['game']['mainmenu']['timer']['set'](0.4),this['isActivated']=this['isBoucneActivated']=!0x0);

},'UnActivate':function(){
this['isBoucneActivated']=!0x1;
console['log'](ig['game']['mainmenu']['timer']['delta']()+'\x20'+this['isBoucneActivated']);

},'initplatform':function(){
0x0==ig['game']['mainmenu']['rStage']?this['image']=this['images']['abnormal1']:0x1==ig['game']['mainmenu']['rStage']?this['image']=this['images']['abnormal2']:0x2==ig['game']['mainmenu']['rStage']?this['image']=this['images']['abnormal3']:0x3==ig['game']['mainmenu']['rStage']?this['image']=this['images']['abnormal4']:0x4==ig['game']['mainmenu']['rStage']&&(this['image']=this['images']['abnormal5']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.blank-platform')['requires']('impact.entity','impact.game','game.entities.ingame.platform')['defines'](function(){
EntityBlankPlatform=EntityPlatform['extend']({
'size':{
'x':0x98,'y':0x25
},'nameTag':'blank','myAlpha':0x0,'zIndex':0x0,'maxVel':{
'x':0x3e8,'y':0x3e8
},'init':function(_0x49abff,_0x12a7f4,_0x5d00b7){
this['parent'](_0x49abff,_0x12a7f4,_0x5d00b7);

},'update':function(){
this['parent']();

},'draw':function(){
var _0x413c70=ig['system']['context'],_0x5d6544=_0x413c70['globalAlpha'];
_0x413c70['globalAlpha']=this['myAlpha'];
this['parent']();
_0x413c70['globalAlpha']=_0x5d6544;

},'Activate':function(){
this['vel']['y']=0x3e8;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.trampoline-platform')['requires']('impact.entity','impact.game','game.entities.ingame.platform')['defines'](function(){
EntityTrampolinePlatform=EntityPlatform['extend']({
'size':{
'x':0x98,'y':0x42
},'nameTag':'trampolineplatform','zIndex':0x0,'image':null,'init':function(_0x1e8c6f,_0x14cb35,_0x13e6a2){
this['parent'](_0x1e8c6f,_0x14cb35,_0x13e6a2);
this['initplatform']();

},'update':function(){
this['parent']();

},'draw':function(){
this['image']['draw'](this['pos']['x'],this['pos']['y']);
this['parent']();

},'Activate':function(){

},'initplatform':function(){
this['image']=this['images']['trampoline1'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.item.items')['requires']('impact.entity','impact.game')['defines'](function(){
EntityItems=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'size':{
'x':0x47,'y':0x47
},'nameTag':'','zIndex':0x0,'moveFinished':!0x0,'init':function(_0x42a60e,_0x53154c,_0x44128d){
this['parent'](_0x42a60e,_0x53154c,_0x44128d);

},'update':function(){
this['parent']();
this['pos']['y']>=ig['system']['height']+0x64&&this['kill']();

},'draw':function(){
this['parent']();

},'firstMoveLeft':function(){
this['moveFinished']&&(this['moveFinished']=!0x1,this['tween']({
'pos':{
'x':this['pos']['x']-0x55
}
},0.2,{
'onComplete':function(){
this['moveFinished']=!0x0;
ig['game']['setplatform']['checkItemMoveFinish']();

}['bind'](this)
})['start']());

},'firstMoveRight':function(){
this['moveFinished']&&(this['moveFinished']=!0x1,this['tween']({
'pos':{
'x':this['pos']['x']+0x55
}
},0.2,{
'onComplete':function(){
this['moveFinished']=!0x0;
ig['game']['setplatform']['checkItemMoveFinish']();

}['bind'](this)
})['start']());

},'moveLeft':function(){
this['moveFinished']&&(this['moveFinished']=!0x1,this['tween']({
'pos':{
'x':this['pos']['x']-0x55,'y':this['pos']['y']+0x82
}
},0.2,{
'onComplete':function(){
this['moveFinished']=!0x0;
ig['game']['setplatform']['checkItemMoveFinish']();

}['bind'](this)
})['start']());

},'moveRight':function(){
this['moveFinished']&&(this['moveFinished']=!0x1,this['tween']({
'pos':{
'x':this['pos']['x']+0x55,'y':this['pos']['y']+0x82
}
},0.2,{
'onComplete':function(){
this['moveFinished']=!0x0;
ig['game']['setplatform']['checkItemMoveFinish']();

}['bind'](this)
})['start']());

},'moveTrampoline':function(){
this['moveFinished']&&(this['moveFinished']=!0x1,this['tween']({
'pos':'left'==ig['game']['characters']['turnDir']?{
'x':this['pos']['x']+0x55,'y':this['pos']['y']+0x38e
}:{
'x':this['pos']['x']-0x55,'y':this['pos']['y']+0x38e
}
},0.6,{
'onComplete':function(){
this['moveFinished']=!0x0;
ig['game']['setplatform']['checkItemMoveFinish']();

}['bind'](this)
})['start']());

},'firstMove':function(){
this['moveFinished']&&this['tween']({
'pos':{
'x':this['pos']['x']+0x0,'y':this['pos']['y']+0x64
}
},0.5,{

})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.item.item-star')['requires']('impact.entity','impact.game','game.entities.ingame.item.items')['defines'](function(){
EntityItemStar=EntityItems['extend']({
'size':{
'x':0x41,'y':0x40
},'nameTag':'itemstar','zIndex':0x0,'setTimer':!0x1,'maxVel':{
'x':0x3e8,'y':0x3e8
},'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/in-game/item-star.png',0x41,0x40),'init':function(_0x3f9274,_0x248de3,_0x1a537e){
this['parent'](_0x3f9274,_0x248de3,_0x1a537e);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'Activate':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.item.item-time')['requires']('impact.entity','impact.game','game.entities.ingame.item.items')['defines'](function(){
EntityItemTime=EntityItems['extend']({
'size':{
'x':0x41,'y':0x40
},'nameTag':'itemtime','zIndex':0x0,'setTimer':!0x1,'maxVel':{
'x':0x3e8,'y':0x3e8
},'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/in-game/item-time.png',0x41,0x40),'init':function(_0x4c25ac,_0x1c8330,_0x4fb1d0){
this['parent'](_0x4c25ac,_0x1c8330,_0x4fb1d0);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'Activate':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.item.item-trampoline')['requires']('impact.entity','impact.game','game.entities.ingame.item.items')['defines'](function(){
EntityItemTrampoline=EntityItems['extend']({
'size':{
'x':0x41,'y':0x40
},'nameTag':'trampoline','zIndex':0x0,'setTimer':!0x1,'maxVel':{
'x':0x3e8,'y':0x3e8
},'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/in-game/item-trampoline.png',0x41,0x40),'init':function(_0x2e88a9,_0x10f95b,_0x3e477f){
this['parent'](_0x2e88a9,_0x10f95b,_0x3e477f);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'Activate':function(){
ig['game']['characters']['isTriggerTrampoline']=!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.item.item-mul-score')['requires']('impact.entity','impact.game','game.entities.ingame.item.items')['defines'](function(){
EntityItemMultiScore=EntityItems['extend']({
'size':{
'x':0x40,'y':0x41
},'nameTag':'itemmulscore','zIndex':0x0,'setTimer':!0x1,'maxVel':{
'x':0x3e8,'y':0x3e8
},'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/in-game/item-mul-score.png',0x44,0x49),'init':function(_0x4a7aba,_0x3b84e1,_0xd2497){
this['parent'](_0x4a7aba,_0x3b84e1,_0xd2497);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'Activate':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.item.item-mul-time')['requires']('impact.entity','impact.game','game.entities.ingame.item.items')['defines'](function(){
EntityItemMulTime=EntityItems['extend']({
'size':{
'x':0x40,'y':0x41
},'nameTag':'itemmultime','zIndex':0x0,'setTimer':!0x1,'maxVel':{
'x':0x3e8,'y':0x3e8
},'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/in-game/item-mul-time.png',0x44,0x49),'init':function(_0xadad3e,_0x3aa811,_0x221aec){
this['parent'](_0xadad3e,_0x3aa811,_0x221aec);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'Activate':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.item.item-safezone')['requires']('impact.entity','impact.game','game.entities.ingame.item.items')['defines'](function(){
EntityItemSafeZone=EntityItems['extend']({
'size':{
'x':0x40,'y':0x40
},'nameTag':'itemsafezone','zIndex':0x0,'setTimer':!0x1,'maxVel':{
'x':0x3e8,'y':0x3e8
},'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/in-game/item-safe-zone.png',0x40,0x40),'init':function(_0x4af26d,_0x40c605,_0x2a9c23){
this['parent'](_0x4af26d,_0x40c605,_0x2a9c23);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'Activate':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.item.item-bonuszone')['requires']('impact.entity','impact.game','game.entities.ingame.item.items')['defines'](function(){
EntityItemBonusZone=EntityItems['extend']({
'size':{
'x':0x40,'y':0x40
},'nameTag':'itembonuszone','zIndex':0x0,'setTimer':!0x1,'maxVel':{
'x':0x3e8,'y':0x3e8
},'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/in-game/item-bonus-zone.png',0x40,0x40),'init':function(_0x4bc66d,_0x3e6881,_0x27f6f7){
this['parent'](_0x4bc66d,_0x3e6881,_0x27f6f7);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'Activate':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.item.warning')['requires']('impact.entity','impact.game','game.entities.ingame.item.items')['defines'](function(){
EntityWarning=EntityItems['extend']({
'size':{
'x':0x40,'y':0x40
},'nameTag':'warning','zIndex':0x0,'isInvisible':!0x1,'isTween':!0x1,'maxVel':{
'x':0x3e8,'y':0x3e8
},'images':{
'normal1':new ig['Image']('media/graphics/game/ui/in-game/warining.png')
},'image':null,'myAlpha':0x1,'init':function(_0x221bd2,_0x5b2a84,_0x5974d6){
this['parent'](_0x221bd2,_0x5b2a84,_0x5974d6);
this['image']=this['images']['normal1'];

},'update':function(){
this['parent']();
if((this['isInvisible']=0x0==Math['floor'](ig['game']['mainmenu']['invTimer']['delta']())%0x2?!0x0:!0x1)&&0x0!=this['myAlpha'])this['myAlpha']-=0.1;
!this['isInvisible']&&0x1!=this['myAlpha']&&(this['myAlpha']+=0.1);
this['myAlpha']=this['myAlpha']['limit'](0x0,0x1);

},'draw':function(){
var _0x7a075e=ig['system']['context'],_0x482f9e=_0x7a075e['globalAlpha'];
_0x7a075e['globalAlpha']=this['myAlpha'];
this['parent']();
this['image']['draw'](this['pos']['x'],this['pos']['y']);
_0x7a075e['globalAlpha']=_0x482f9e;

},'Activate':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.setplatform')['requires']('impact.entity','impact.game','game.entities.ingame.normal-platform','game.entities.ingame.falling-platform','game.entities.ingame.spike-platform','game.entities.ingame.invisible-platform','game.entities.ingame.abnormal-platform','game.entities.ingame.blank-platform','game.entities.ingame.trampoline-platform','game.entities.ingame.item.item-star','game.entities.ingame.item.item-time','game.entities.ingame.item.item-trampoline','game.entities.ingame.item.item-mul-score','game.entities.ingame.item.item-mul-time','game.entities.ingame.item.item-safezone','game.entities.ingame.item.item-bonuszone','game.entities.ingame.item.warning')['defines'](function(){
EntitySetPlatform=ig['Entity']['extend']({
'zIndex':0xa,'tileDimension':{
'x':0x9,'y':0x6
},'tileSize':{
'x':0xaa,'y':0x82
},'tiles':[],'pPosX':[],'pPosY':[],'switch':!0x1,'maxVel':{
'x':0x3e8,'y':0x3e8
},'isSpawn':!0x1,'platform':[],'items':[],'init':function(_0x1a7b6a,_0x5cdb7f,_0x326f3a){
this['parent'](_0x1a7b6a,_0x5cdb7f,_0x326f3a);
this['initArrayPlatform'](0x39,-0x2d);
ig['game']['setplatform']=this;

},'update':function(){
this['parent']();

},'moveAllFirst':function(){
for(var _0x2b018b in this['platform'])this['platform']['hasOwnProperty'](_0x2b018b)&&this['platform'][_0x2b018b]['firstMove']();

},'moveAllItemFirst':function(){
for(var _0x5b0c89 in this['items'])this['items']['hasOwnProperty'](_0x5b0c89)&&this['items'][_0x5b0c89]['firstMove']();

},'FirstMoveAllLeft':function(){
for(var _0x1de104 in this['platform'])this['platform']['hasOwnProperty'](_0x1de104)&&this['platform'][_0x1de104]['firstMoveLeft']();

},'FirstMoveAllItemLeft':function(){
for(var _0x161bec in this['items'])this['items']['hasOwnProperty'](_0x161bec)&&this['items'][_0x161bec]['firstMoveLeft']();

},'FirstMoveAllRight':function(){
for(var _0x5d49a0 in this['platform'])this['platform']['hasOwnProperty'](_0x5d49a0)&&this['platform'][_0x5d49a0]['firstMoveRight']();

},'FirstMoveAllItemRight':function(){
for(var _0x52b73b in this['items'])this['items']['hasOwnProperty'](_0x52b73b)&&this['items'][_0x52b73b]['firstMoveRight']();

},'moveAllLeft':function(){
for(var _0x54216e in this['platform'])this['platform']['hasOwnProperty'](_0x54216e)&&this['platform'][_0x54216e]['moveLeft']();

},'moveAllItemLeft':function(){
for(var _0xb62cf3 in this['items'])this['items']['hasOwnProperty'](_0xb62cf3)&&this['items'][_0xb62cf3]['moveLeft']();

},'moveAllRight':function(){
for(var _0x433ef0 in this['platform'])this['platform']['hasOwnProperty'](_0x433ef0)&&this['platform'][_0x433ef0]['moveRight']();

},'moveAllItemRight':function(){
for(var _0xae5d76 in this['items'])this['items']['hasOwnProperty'](_0xae5d76)&&this['items'][_0xae5d76]['moveRight']();

},'moveAllTrampoline':function(){
for(var _0x441bb4 in this['platform'])this['platform']['hasOwnProperty'](_0x441bb4)&&this['platform'][_0x441bb4]['moveTrampoline']();

},'moveAllItemTrampoline':function(){
for(var _0x1fcf6c in this['items'])this['items']['hasOwnProperty'](_0x1fcf6c)&&this['items'][_0x1fcf6c]['moveTrampoline']();

},'checkMoveFinish':function(){
var _0x5f2d6b=!0x0,_0x5cef2b;
for(_0x5cef2b in this['platform'])if(this['platform']['hasOwnProperty'](_0x5cef2b)){
var _0x10d8d5=this['platform'][_0x5cef2b];
_0x10d8d5['moveFinished']||(_0x5f2d6b=!0x1);

}if(_0x5f2d6b){
ig['game']['characters']['isTriggerTrampoline']||this['initContinuePlatform']();
_0x5f2d6b=[];
for(_0x5cef2b in this['platform'])this['platform']['hasOwnProperty'](_0x5cef2b)&&(_0x10d8d5=this['platform'][_0x5cef2b],_0x10d8d5['pos']['y']>=ig['system']['height']&&_0x5f2d6b['push'](_0x10d8d5));
for(_0x5cef2b in _0x5f2d6b)_0x5f2d6b['hasOwnProperty'](_0x5cef2b)&&(_0x10d8d5=_0x5f2d6b[_0x5cef2b],this['platform']['erase'](_0x10d8d5),_0x10d8d5['kill']());

}
},'checkItemMoveFinish':function(){
var _0x4a98a5=!0x0,_0x960c0f;
for(_0x960c0f in this['items'])if(this['items']['hasOwnProperty'](_0x960c0f)){
var _0x187b14=this['items'][_0x960c0f];
_0x187b14['moveFinished']||(_0x4a98a5=!0x1);

}if(_0x4a98a5){
_0x4a98a5=[];
for(_0x960c0f in this['items'])this['items']['hasOwnProperty'](_0x960c0f)&&(_0x187b14=this['items'][_0x960c0f],_0x187b14['pos']['y']>=ig['system']['height']&&_0x4a98a5['push'](_0x187b14));
for(_0x960c0f in _0x4a98a5)_0x4a98a5['hasOwnProperty'](_0x960c0f)&&(_0x187b14=_0x4a98a5[_0x960c0f],this['items']['erase'](_0x187b14),_0x187b14['kill']());

}
},'killItem':function(_0x3d906a){
this['items']['erase'](_0x3d906a);
_0x3d906a['kill']();

},'initArrayPlatform':function(_0x27f12c,_0x39f91e){
for(var _0x12afc8=this['tileSize']['x'],_0x22123c=this['tileSize']['y'],_0x38b9a4=0x0;
_0x38b9a4<this['tileDimension']['y'];
_0x38b9a4++)for(var _0x5babda=-0x3;
_0x5babda<this['tileDimension']['x'];
_0x5babda++)_0x12afc8=0x0!=_0x38b9a4%0x2?_0x5babda*this['tileSize']['x']-_0x27f12c:_0x5babda*this['tileSize']['x']-_0x27f12c+0x55,_0x22123c=_0x38b9a4*this['tileSize']['y']-_0x39f91e,this['platform']['push'](ig['game']['spawnEntity'](EntityNormalPlatform,_0x12afc8,_0x22123c)),this['pPosX']['push'](_0x12afc8),this['pPosY']['push'](_0x22123c);

},'initContinuePlatform':function(){
var _0x534247,_0x588b70;
_0x588b70=Math['random']();
for(var _0x38b397=-0x5;
_0x38b397<this['tileDimension']['x'];
_0x38b397++){
_0x534247=_0x38b397*this['tileSize']['x']+0x1c;
if(0.5>_0x588b70)if(0x0==_0x38b397%0x2){
var _0x1f5306=Math['random']();
0.95>_0x1f5306?(this['platform']['push'](ig['game']['spawnEntity'](EntityNormalPlatform,_0x534247,-0x55)),_0x1f5306=Math['random'](),0.02>_0x1f5306?this['items']['push'](ig['game']['spawnEntity'](EntityItemMulTime,_0x534247+0x2d,-0x8c)):0.04>_0x1f5306?this['items']['push'](ig['game']['spawnEntity'](EntityItemMultiScore,_0x534247+0x2d,-0x8c)):0.14>_0x1f5306?this['items']['push'](ig['game']['spawnEntity'](EntityItemTime,_0x534247+0x2d,-0x8c)):0.15>_0x1f5306&&this['items']['push'](ig['game']['spawnEntity'](EntityItemSafeZone,_0x534247+0x2d,-0x8c))):(this['platform']['push'](ig['game']['spawnEntity'](EntityNormalPlatform,_0x534247,-0x55)),_0x1f5306=Math['random'](),0.01>_0x1f5306&&this['items']['push'](ig['game']['spawnEntity'](EntityItemTrampoline,_0x534247+0x2d,-0x8c)));

}else _0x1f5306=Math['random'](),0.2>_0x1f5306?(this['platform']['push'](ig['game']['spawnEntity'](EntityFallingPlatform,_0x534247,-0x55)),this['items']['push'](ig['game']['spawnEntity'](EntityWarning,_0x534247+0x2d,-0xa0))):0.4>_0x1f5306?this['platform']['push'](ig['game']['spawnEntity'](EntitySpikePlatform,_0x534247,-0x55)):0.6>_0x1f5306?(_0x1f5306=Math['random'](),0.95>_0x1f5306?this['platform']['push'](ig['game']['spawnEntity'](EntityInvisiblePlatform,_0x534247,-0x55)):(this['platform']['push'](ig['game']['spawnEntity'](EntityInvisiblePlatform,_0x534247,-0x55)),this['items']['push'](ig['game']['spawnEntity'](EntityItemTime,_0x534247+0x2d,-0x8c)))):0.95>_0x1f5306?this['platform']['push'](ig['game']['spawnEntity'](EntityABNormalPlatform,_0x534247,-0x55)):this['platform']['push'](ig['game']['spawnEntity'](EntityBlankPlatform,_0x534247,-0x55));
else 0x0==_0x38b397%0x2?(_0x1f5306=Math['random'](),0.2>_0x1f5306?(this['platform']['push'](ig['game']['spawnEntity'](EntityFallingPlatform,_0x534247,-0x55)),this['items']['push'](ig['game']['spawnEntity'](EntityWarning,_0x534247+0x2d,-0xa0))):0.4>_0x1f5306?this['platform']['push'](ig['game']['spawnEntity'](EntitySpikePlatform,_0x534247,-0x55)):0.6>_0x1f5306?(_0x1f5306=Math['random'](),0.95>_0x1f5306?this['platform']['push'](ig['game']['spawnEntity'](EntityInvisiblePlatform,_0x534247,-0x55)):(this['platform']['push'](ig['game']['spawnEntity'](EntityInvisiblePlatform,_0x534247,-0x55)),this['items']['push'](ig['game']['spawnEntity'](EntityItemTime,_0x534247+0x2d,-0x8c)))):0.95>_0x1f5306?this['platform']['push'](ig['game']['spawnEntity'](EntityABNormalPlatform,_0x534247,-0x55)):this['platform']['push'](ig['game']['spawnEntity'](EntityBlankPlatform,_0x534247,-0x55))):(_0x1f5306=Math['random'](),0.95>_0x1f5306?(this['platform']['push'](ig['game']['spawnEntity'](EntityNormalPlatform,_0x534247,-0x55)),_0x1f5306=Math['random'](),0.02>_0x1f5306?this['items']['push'](ig['game']['spawnEntity'](EntityItemMulTime,_0x534247+0x2d,-0x8c)):0.04>_0x1f5306?this['items']['push'](ig['game']['spawnEntity'](EntityItemMultiScore,_0x534247+0x2d,-0x8c)):0.14>_0x1f5306?this['items']['push'](ig['game']['spawnEntity'](EntityItemTime,_0x534247+0x2d,-0x8c)):0.15>_0x1f5306&&this['items']['push'](ig['game']['spawnEntity'](EntityItemSafeZone,_0x534247+0x2d,-0x8c))):(this['platform']['push'](ig['game']['spawnEntity'](EntityNormalPlatform,_0x534247,-0x55)),_0x1f5306=Math['random'](),0.01>_0x1f5306&&this['items']['push'](ig['game']['spawnEntity'](EntityItemTrampoline,_0x534247+0x2d,-0x8c))));
this['isSpawn']=!0x0;

}ig['game']['sortEntitiesDeferred']();

},'initContinuePlatformByTrampoline':function(){
var _0x5608e0,_0x36250d,_0x1f05ce,_0x4afb26;
_0x4afb26=Math['random']();
ig['game']['characters']['force']=0x1f4;
for(var _0x5ad22c=0x1;
0x7>_0x5ad22c;
_0x5ad22c++){
for(var _0x43c09a=-0x5;
_0x43c09a<this['tileDimension']['x'];
_0x43c09a++)_0x5608e0=0x0!=_0x5ad22c%0x2?_0x43c09a*this['tileSize']['x']+0x1c:_0x43c09a*this['tileSize']['x']+0x71,_0x36250d=0x82*_0x5ad22c,0x6==_0x5ad22c?this['platform']['push'](ig['game']['spawnEntity'](EntityNormalPlatform,_0x5608e0,_0x36250d-0x159-0x28a)):(0.5>_0x4afb26?0x0==_0x43c09a%0x2?(_0x1f05ce=Math['random'](),0.95>_0x1f05ce?(this['platform']['push'](ig['game']['spawnEntity'](EntityNormalPlatform,_0x5608e0,_0x36250d-0x159-0x28a)),_0x1f05ce=Math['random'](),0.02>_0x1f05ce?this['items']['push'](ig['game']['spawnEntity'](EntityItemMulTime,_0x5608e0+0x2d,_0x36250d-0x190-0x28a)):0.04>_0x1f05ce?this['items']['push'](ig['game']['spawnEntity'](EntityItemMultiScore,_0x5608e0+0x2d,_0x36250d-0x190-0x28a)):0.14>_0x1f05ce?this['items']['push'](ig['game']['spawnEntity'](EntityItemTime,_0x5608e0+0x2d,_0x36250d-0x190-0x28a)):0.15>_0x1f05ce&&this['items']['push'](ig['game']['spawnEntity'](EntityItemSafeZone,_0x5608e0+0x2d,_0x36250d-0x190-0x28a))):(this['platform']['push'](ig['game']['spawnEntity'](EntityNormalPlatform,_0x5608e0,_0x36250d-0x159-0x28a)),_0x1f05ce=Math['random'](),0.01>_0x1f05ce&&this['items']['push'](ig['game']['spawnEntity'](EntityItemTrampoline,_0x5608e0+0x2d,_0x36250d-0x190-0x28a)))):(_0x1f05ce=Math['random'](),0.2>_0x1f05ce?(this['platform']['push'](ig['game']['spawnEntity'](EntityFallingPlatform,_0x5608e0,_0x36250d-0x159-0x28a)),this['items']['push'](ig['game']['spawnEntity'](EntityWarning,_0x5608e0+0x2d,_0x36250d-0x190-0x276))):0.4>_0x1f05ce?this['platform']['push'](ig['game']['spawnEntity'](EntitySpikePlatform,_0x5608e0,_0x36250d-0x159-0x28a)):0.6>_0x1f05ce?(_0x1f05ce=Math['random'](),0.95>_0x1f05ce?this['platform']['push'](ig['game']['spawnEntity'](EntityInvisiblePlatform,_0x5608e0,_0x36250d-0x159-0x28a)):(this['platform']['push'](ig['game']['spawnEntity'](EntityInvisiblePlatform,_0x5608e0,_0x36250d-0x159-0x28a)),this['items']['push'](ig['game']['spawnEntity'](EntityItemTime,_0x5608e0+0x2d,_0x36250d-0x190-0x28a)))):0.95>_0x1f05ce?this['platform']['push'](ig['game']['spawnEntity'](EntityABNormalPlatform,_0x5608e0,_0x36250d-0x159-0x28a)):this['platform']['push'](ig['game']['spawnEntity'](EntityBlankPlatform,_0x5608e0,_0x36250d-0x159-0x28a))):0x0==_0x43c09a%0x2?(_0x1f05ce=Math['random'](),0.2>_0x1f05ce?(this['platform']['push'](ig['game']['spawnEntity'](EntityFallingPlatform,_0x5608e0,_0x36250d-0x159-0x28a)),this['items']['push'](ig['game']['spawnEntity'](EntityWarning,_0x5608e0+0x2d,_0x36250d-0x190-0x276))):0.4>_0x1f05ce?this['platform']['push'](ig['game']['spawnEntity'](EntitySpikePlatform,_0x5608e0,_0x36250d-0x159-0x28a)):0.6>_0x1f05ce?(_0x1f05ce=Math['random'](),0.95>_0x1f05ce?this['platform']['push'](ig['game']['spawnEntity'](EntityInvisiblePlatform,_0x5608e0,_0x36250d-0x159-0x28a)):(this['platform']['push'](ig['game']['spawnEntity'](EntityInvisiblePlatform,_0x5608e0,_0x36250d-0x159-0x28a)),this['items']['push'](ig['game']['spawnEntity'](EntityItemTime,_0x5608e0+0x2d,_0x36250d-0x190-0x28a)))):0.95>_0x1f05ce?this['platform']['push'](ig['game']['spawnEntity'](EntityABNormalPlatform,_0x5608e0,_0x36250d-0x159-0x28a)):this['platform']['push'](ig['game']['spawnEntity'](EntityBlankPlatform,_0x5608e0,_0x36250d-0x159-0x28a))):(_0x1f05ce=Math['random'](),0.95>_0x1f05ce?(this['platform']['push'](ig['game']['spawnEntity'](EntityNormalPlatform,_0x5608e0,_0x36250d-0x159-0x28a)),_0x1f05ce=Math['random'](),0.02>_0x1f05ce?this['items']['push'](ig['game']['spawnEntity'](EntityItemMulTime,_0x5608e0+0x2d,_0x36250d-0x190-0x28a)):0.04>_0x1f05ce?this['items']['push'](ig['game']['spawnEntity'](EntityItemMultiScore,_0x5608e0+0x2d,_0x36250d-0x190-0x28a)):0.14>_0x1f05ce?this['items']['push'](ig['game']['spawnEntity'](EntityItemTime,_0x5608e0+0x2d,_0x36250d-0x190-0x28a)):0.15>_0x1f05ce&&this['items']['push'](ig['game']['spawnEntity'](EntityItemSafeZone,_0x5608e0+0x2d,_0x36250d-0x190-0x28a))):(this['platform']['push'](ig['game']['spawnEntity'](EntityNormalPlatform,_0x5608e0,_0x36250d-0x159-0x28a)),_0x1f05ce=Math['random'](),0.01>_0x1f05ce&&this['items']['push'](ig['game']['spawnEntity'](EntityItemTrampoline,_0x5608e0+0x2d,_0x36250d-0x190-0x28a)))),this['isSpawn']=!0x0);
ig['game']['sortEntitiesDeferred']();

}
},'convertPlatfromToSafeZone':function(){
for(var _0x4f5c91 in this['platform'])this['platform']['hasOwnProperty'](_0x4f5c91)&&this['platform'][_0x4f5c91]['changeToNormal']();

},'convertPlatfromTBonusZone':function(){
for(var _0x5cbf45 in this['platform'])this['platform']['hasOwnProperty'](_0x5cbf45)&&this['platform'][_0x5cbf45]['changeToTrampoline']();

},'clearItem':function(){
for(var _0x3a71b4 in this['items'])if(this['items']['hasOwnProperty'](_0x3a71b4)){
var _0x3314e8=this['items'][_0x3a71b4];
'warning'==_0x3314e8['nameTag']&&_0x3314e8['kill']();

}
},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.time-counter')['requires']('impact.timer')['defines'](function(){
ig['Timer']['inject']({
'seconds':0x0,'minutes':0x0,'hours':0x0,'days':0x0,'storedDelta':0x0,'init':function(_0x48c9ef){
this['parent'](_0x48c9ef);

},'set':function(_0x4157d6){
this['parent'](_0x4157d6);
this['countSet']();

},'reset':function(){
this['parent']();
this['countSet']();

},'countSet':function(){
var _0xadadb6=Math['abs'](Math['floor'](this['delta']()));
this['storedDelta']=_0xadadb6;
this['days']=Math['floor'](_0xadadb6/0x15180);
this['hours']=Math['floor'](_0xadadb6/0xe10%0x18);
this['minutes']=Math['floor'](_0xadadb6/0x3c%0x3c);
this['seconds']=_0xadadb6%0x3c;

},'countConvert':function(_0x488f5c,_0x5b1a6a){
_0x5b1a6a?this['storedDelta']>_0x488f5c?(this['storedDelta']=_0x488f5c,this['seconds']--,0x0>this['seconds']&&(this['seconds']=0x3b,this['minutes']--,0x0>this['minutes']&&(this['minutes']=0x3b,this['hours']--,0x0>this['hours']&&(this['hours']=0x18,this['days']--)))):this['storedDelta']<_0x488f5c&&this['countSet']():this['storedDelta']<_0x488f5c?(this['storedDelta']=_0x488f5c,this['seconds']++,0x3c<this['seconds']&&(this['seconds']=0x0,this['minutes']++,0x3c<this['minutes']&&(this['minutes']=0x0,this['hours']++,0x18<this['hours']&&(this['hours']=0x0,this['days']++)))):this['storedDelta']>_0x488f5c&&this['countSet']();
return{
'd':this['days'],'h':this['hours'],'m':this['minutes'],'s':this['seconds']
};

},'countup':function(){
return 0x0>this['delta']()?{
'd':0x0,'h':0x0,'m':0x0,'s':0x0
}:this['countConvert'](Math['floor'](this['delta']()));

},'countdown':function(){
return 0x0<this['delta']()?{
'd':0x0,'h':0x0,'m':0x0,'s':0x0
}:this['countConvert'](Math['abs'](Math['floor'](this['delta']())),!0x0);

},'countToString':function(_0x2e254f){
return{
'd':('0'+_0x2e254f['d'])['slice'](-0x2),'h':('0'+_0x2e254f['h'])['slice'](-0x2),'m':('0'+_0x2e254f['m'])['slice'](-0x2),'s':('0'+_0x2e254f['s'])['slice'](-0x2)
};

},'progress':function(){
return 0x0<this['delta']()?0x1:(this['target']+this['delta']())/this['target'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.settings-control')['requires']('impact.entity','plugins.time-counter')['defines'](function(){
EntitySettingsControl=ig['Entity']['extend']({
'name':'settingsControl','zIndex':0x321,'pointer':null,'canControl':!0x1,'sliderKnobImage':new ig['Image']('media/graphics/game/sound-knob.png'),'musicSliderRect':{
'x':0x1b5,'y':0xc7,'w':0x9a,'h':0x21
},'soundSliderRect':{
'x':0x1b5,'y':0x119,'w':0x9a,'h':0x21
},'lockToSoundRect':!0x1,'lockToMusicRect':!0x1,'init':function(_0x39f37f,_0x38d04f,_0x450a8c){
if(!ig['global']['wm']){
var _0x5cbec7=ig['game']['io']['storage']['get']('whack-a-mole-soundVolume');
null==_0x5cbec7&&(_0x5cbec7=0x1,ig['game']['io']['storage']['set']('whack-a-mole-soundVolume',_0x5cbec7));
ig['soundHandler']['sfxPlayer']['volume'](_0x5cbec7);
_0x5cbec7=ig['game']['io']['storage']['get']('whack-a-mole-musicVolume');
null==_0x5cbec7&&(_0x5cbec7=0.65,ig['game']['io']['storage']['set']('whack-a-mole-musicVolume',_0x5cbec7));
ig['soundHandler']['bgmPlayer']['volume'](_0x5cbec7);
ig['ua']['mobile']&&(this['musicSliderRect']['x']=0xe5,this['musicSliderRect']['y']=0x19b,this['soundSliderRect']['x']=0xe5,this['soundSliderRect']['y']=0x1eb);
this['parent'](_0x39f37f,_0x38d04f,_0x450a8c);

}
},'ready':function(){
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];

},'_draw':function(_0x5e732c){
this['pos']=_0x5e732c;
_0x5e732c=this['sliderKnobImage']['width'];
var _0x4e02d5=ig['soundHandler']['sfxPlayer']['getVolume'](),_0x5e065e=(this['soundSliderRect']['w']-_0x5e732c)*_0x4e02d5;
isNaN(_0x4e02d5);
this['sliderKnobImage']['draw'](this['soundSliderRect']['x']+_0x5e065e+this['pos']['x'],this['soundSliderRect']['y']+this['pos']['y']);
_0x4e02d5=ig['soundHandler']['bgmPlayer']['getVolume']();
_0x5e065e=(this['musicSliderRect']['w']-_0x5e732c)*_0x4e02d5;
isNaN(_0x4e02d5);
this['sliderKnobImage']['draw'](this['musicSliderRect']['x']+_0x5e065e+this['pos']['x'],this['musicSliderRect']['y']+this['pos']['y']);

},'update':function(){
this['_checkClick']();

},'_checkClick':function(){
if(this['canControl']){
this['pointer']['refreshPos']();
if(!this['lockToSoundRect']&&!this['lockToMusicRect']&&this['pointer']['isFirstPressed']&&!this['pointer']['isReleased']){
var _0x3863b6={

};
_0x3863b6['x']=this['pointer']['pos']['x'];
_0x3863b6['y']=this['pointer']['pos']['y'];
this['_rectangleClickCheck'](_0x3863b6,this['soundSliderRect'])?this['lockToSoundRect']=!0x0:this['_rectangleClickCheck'](_0x3863b6,this['musicSliderRect'])&&(this['lockToMusicRect']=!0x0);

}else this['pointer']['isReleased']&&(this['lockToMusicRect']=this['lockToSoundRect']=!0x1);
if(this['lockToSoundRect']){
var _0x3863b6=this['sliderKnobImage']['width']/0x2,_0x64121d=this['pointer']['pos']['x']+this['pointer']['size']['x']/0x2-this['soundSliderRect']['x'];
_0x64121d<_0x3863b6&&(_0x64121d=_0x3863b6);
_0x64121d>this['soundSliderRect']['w']-_0x3863b6&&(_0x64121d=this['soundSliderRect']['w']-_0x3863b6);
_0x64121d=(_0x64121d-_0x3863b6)/(this['soundSliderRect']['w']-_0x3863b6-_0x3863b6);
ig['soundHandler']['sfxPlayer']['volume'](_0x64121d);
ig['game']['io']['storage']['set']('whack-a-mole-soundVolume',_0x64121d);

}else this['lockToMusicRect']&&(_0x3863b6=this['sliderKnobImage']['width']/0x2,_0x64121d=this['pointer']['pos']['x']+this['pointer']['size']['x']/0x2-this['musicSliderRect']['x'],_0x64121d<_0x3863b6&&(_0x64121d=_0x3863b6),_0x64121d>this['musicSliderRect']['w']-_0x3863b6&&(_0x64121d=this['musicSliderRect']['w']-_0x3863b6),_0x64121d=(_0x64121d-_0x3863b6)/(this['musicSliderRect']['w']-_0x3863b6-_0x3863b6),ig['soundHandler']['bgmPlayer']['volume'](_0x64121d),ig['game']['io']['storage']['set']('whack-a-mole-musicVolume',_0x64121d));

}
},'_rectangleClickCheck':function(_0x2f4b8e,_0x5e8064){
return _0x2f4b8e['x']>_0x5e8064['x']&&_0x2f4b8e['x']<_0x5e8064['x']+_0x5e8064['w']&&_0x2f4b8e['y']>_0x5e8064['y']&&_0x2f4b8e['y']<_0x5e8064['y']+_0x5e8064['h'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-characters')['requires']('impact.entity')['defines'](function(){
EntityButtonCharacters=ig['Entity']['extend']({
'size':{
'x':0x59,'y':0x59
},'type':ig['Entity']['TYPE']['A'],'zIndex':0x4b0,'bodySize':0x1,'soundKey':'click','button':new ig['Image']('media/graphics/sprites/button_characters.png'),'init':function(_0x1cf06e,_0x3dfa70,_0x107fd3){
this['parent'](_0x1cf06e,_0x3dfa70,_0x107fd3);

},'update':function(){
this['parent']();

},'clicked':function(){
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);
this['clicking']=!0x0;
ig['game']['director']['loadLevel'](0x3);

},'released':function(){

},'draw':function(){
this['parent']();
var _0x21c494=ig['system']['context'];
this['clicking']&&!this['releasing']?0.9<this['bodySize']?this['bodySize']-=0.04:this['releasing']=!0x0:this['releasing']&&(0x1>this['bodySize']?this['bodySize']+=0.04:(ig['game']['star']=0x0,ig['game']['bonus']=0x0,this['clicking']=!0x1));
_0x21c494['drawImage'](this['button']['data'],0x0,0x0,this['size']['x'],this['size']['y'],this['pos']['x']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['x']+this['size']['x'],this['pos']['y']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['y']+this['size']['y'],this['button']['width']*this['bodySize'],this['button']['height']*this['bodySize']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-setting')['requires']('impact.entity')['defines'](function(){
EntityButtonSetting=ig['Entity']['extend']({
'size':{
'x':0x59,'y':0x59
},'type':ig['Entity']['TYPE']['A'],'zIndex':0x4b0,'bodySize':0x1,'stmnu':null,'soundKey':'click','button':new ig['Image']('media/graphics/sprites/button_setting.png'),'init':function(_0x329ac2,_0x57a9c6,_0x8a3ea3){
this['parent'](_0x329ac2,_0x57a9c6,_0x8a3ea3);
ig['game']['btnsetting']=this;

},'update':function(){
this['parent']();

},'clicked':function(){
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);
this['clicking']=!0x0;
ig['game']['gamecon']['isPause']=!0x0;
ig['game']['director']['loadLevel'](0x2);
ig['game']['mainmenu']['removeBtn']();

},'released':function(){

},'draw':function(){
this['parent']();
var _0x299592=ig['system']['context'];
this['clicking']&&!this['releasing']?0.9<this['bodySize']?this['bodySize']-=0.04:this['releasing']=!0x0:this['releasing']&&(0x1>this['bodySize']?this['bodySize']+=0.04:(ig['game']['star']=0x0,ig['game']['bonus']=0x0,this['clicking']=!0x1));
_0x299592['drawImage'](this['button']['data'],0x0,0x0,this['size']['x'],this['size']['y'],this['pos']['x']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['x']+this['size']['x'],this['pos']['y']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['y']+this['size']['y'],this['button']['width']*this['bodySize'],this['button']['height']*this['bodySize']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-pause')['requires']('impact.entity')['defines'](function(){
EntityButtonPause=ig['Entity']['extend']({
'size':{
'x':0x5a,'y':0x5a
},'type':ig['Entity']['TYPE']['A'],'zIndex':0x4b0,'bodySize':0x1,'stmnu':null,'soundKey':'click','button':new ig['Image']('media/graphics/sprites/button_pause.png'),'init':function(_0x490f60,_0x6c595c,_0x57503e){
this['parent'](_0x490f60,_0x6c595c,_0x57503e);
ig['game']['btnpause']=this;

},'update':function(){
this['parent']();

},'clicked':function(){
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);
this['clicking']=!0x0;
ig['game']['gamecon']['isPause']=!0x0;
this['stmnu']=ig['game']['spawnEntity'](EntitySettingMenu,0x0,0x0);
this['kill']();

},'released':function(){

},'draw':function(){
this['parent']();
var _0x5cdd89=ig['system']['context'];
this['clicking']&&!this['releasing']?0.9<this['bodySize']?this['bodySize']-=0.04:this['releasing']=!0x0:this['releasing']&&(0x1>this['bodySize']?this['bodySize']+=0.04:(ig['game']['star']=0x0,ig['game']['bonus']=0x0,this['clicking']=!0x1));
_0x5cdd89['drawImage'](this['button']['data'],0x0,0x0,this['size']['x'],this['size']['y'],this['pos']['x']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['x']+this['size']['x'],this['pos']['y']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['y']+this['size']['y'],this['button']['width']*this['bodySize'],this['button']['height']*this['bodySize']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-backfrompause')['requires']('impact.entity')['defines'](function(){
EntityButtonBackFromPause=ig['Entity']['extend']({
'size':{
'x':0x5a,'y':0x5a
},'type':ig['Entity']['TYPE']['A'],'zIndex':0x4b0,'bodySize':0x1,'soundKey':'click','button':new ig['Image']('media/graphics/sprites/button_back.png'),'init':function(_0x584b72,_0x1ad9de,_0x2df768){
this['parent'](_0x584b72,_0x1ad9de,_0x2df768);
ig['game']['btnback']=this;

},'update':function(){
this['parent']();

},'clicked':function(){
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);
ig['game']['settingmenu']['commandFromBtnBack']();

},'released':function(){

},'draw':function(){
this['parent']();
var _0xf2bce2=ig['system']['context'];
this['clicking']&&!this['releasing']?0.9<this['bodySize']?this['bodySize']-=0.04:this['releasing']=!0x0:this['releasing']&&(0x1>this['bodySize']?this['bodySize']+=0.04:(ig['game']['star']=0x0,ig['game']['bonus']=0x0,this['clicking']=!0x1));
_0xf2bce2['drawImage'](this['button']['data'],0x0,0x0,this['size']['x'],this['size']['y'],this['pos']['x']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['x']+this['size']['x'],this['pos']['y']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['y']+this['size']['y'],this['button']['width']*this['bodySize'],this['button']['height']*this['bodySize']);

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
},'init':function(_0xd75bda,_0x65d4a0,_0x1633f4){
this['parent'](_0xd75bda,_0x65d4a0,_0x1633f4);
this['_offset']['x']=this['offset']['x'];
this['_offset']['y']=this['offset']['y'];
this['_size']['x']=this['size']['x'];
this['_size']['y']=this['size']['y'];
this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0xb67fa2=ig['system']['context'];
_0xb67fa2['save']();
_0xb67fa2['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y']));
_0xb67fa2['scale'](this['_scale']['x'],this['_scale']['y']);
null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0);
_0xb67fa2['restore']();

},'setScale':function(_0x443ed0,_0x4f86d9){
var _0x2d9ab8=this['size']['x'],_0x2d2d12=this['size']['y'];
this['scale']['x']=_0x443ed0||this['scale']['x'];
this['scale']['y']=_0x4f86d9||this['scale']['y'];
this['_scale']['x']=this['scale']['x']/ ig['system']['scale'];
this['_scale']['y']=this['scale']['y']/ ig['system']['scale'];
this['offset']['x']=this['_offset']['x']*this['_scale']['x'];
this['offset']['y']=this['_offset']['y']*this['_scale']['y'];
this['size']['x']=this['_size']['x']*this['_scale']['x'];
this['size']['y']=this['_size']['y']*this['_scale']['y'];
this['pos']['x']+=(_0x2d9ab8-this['size']['x'])/0x2;
this['pos']['y']+=(_0x2d2d12-this['size']['y'])/0x2;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.lifetime')['requires']('impact.entity','plugins.scale','game.entities.ingame.characters')['defines'](function(){
EntityLifeTime=ig['Entity']['extend']({
'size':{
'x':0x5b,'y':0x5a
},'zIndex':0x3e8,'lifetimebar':new ig['Image']('media/graphics/game/ui/in-game/ligetime-bar.png'),'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/in-game/lifetime-icon.png',0x5b,0x5a),'isRotated':!0x1,'isPulsed':!0x1,'scaleX':0x1,'scaleY':0x1,'maxVel':{
'x':0x3e8,'y':0x3e8
},'init':function(_0x226dbf,_0x4e1727,_0x389fdf){
this['parent'](_0x226dbf,_0x4e1727,_0x389fdf);
ig['game']['lifetime']=this;
this['addAnim']('icon',0x1,[0x0]);
this['currentAnim']=this['anims']['icon'];

},'update':function(){
this['parent']();
this['setScale'](this['scaleX'],this['scaleY']);
this['pos']['x']=0x10+0.00067*(ig['system']['width']-0x20-0x5a*this['scaleX'])*ig['game']['characters']['lifeTime'];
this['pos']['y']=ig['system']['height']-0x64*this['scaleY'];
0xc8>=ig['game']['characters']['lifeTime']&&(this['isRotated']||(this['currentAnim']['angle']-=0.1,-0.5>this['currentAnim']['angle']&&(this['isRotated']=!0x0)),this['isRotated']&&(this['currentAnim']['angle']+=0.1,0.5<this['currentAnim']['angle']&&(this['isRotated']=!0x1)),this['isPulsed']||(this['scaleX']-=0.005,this['scaleY']-=0.005,0.9>this['scaleX']&&(this['isPulsed']=!0x0)),this['isPulsed']&&(this['scaleX']+=0.005,this['scaleY']+=0.005,1.1<this['scaleX']&&(this['isPulsed']=!0x1)));

},'draw':function(){
ig['global']['wm']||(ig['system']['context']['drawImage'](this['lifetimebar']['data'],0x0,0x0,this['lifetimebar']['width'],this['lifetimebar']['height'],(ig['system']['width']-this['lifetimebar']['width'])/0x2,ig['system']['height']-0x50,this['lifetimebar']['width'],this['lifetimebar']['height']),this['parent']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-jumpleft')['requires']('impact.entity')['defines'](function(){
EntityButtonJumpLeft=ig['Entity']['extend']({
'size':{
'x':0x10e,'y':0x294
},'type':ig['Entity']['TYPE']['A'],'zIndex':0x4b0,'bodySize':0x1,'soundKey':'click','init':function(_0x5f51b6,_0x3fb02e,_0x176293){
this['parent'](_0x5f51b6,_0x3fb02e,_0x176293);

},'update':function(){
this['parent']();

},'clicked':function(){
ig['game']['gamecon']['clickLeftJump']=!0x0;

},'released':function(){
ig['game']['gamecon']['clickLeftJump']=!0x1;

},'draw':function(){
this['parent']();
this['clicking']&&!this['releasing']?0.9<this['bodySize']?this['bodySize']-=0.04:this['releasing']=!0x0:this['releasing']&&(0x1>this['bodySize']?this['bodySize']+=0.04:(ig['game']['star']=0x0,ig['game']['bonus']=0x0,this['clicking']=!0x1));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-jumpright')['requires']('impact.entity')['defines'](function(){
EntityButtonJumpRight=ig['Entity']['extend']({
'size':{
'x':0x10e,'y':0x294
},'type':ig['Entity']['TYPE']['A'],'zIndex':0x4b0,'bodySize':0x1,'soundKey':'click','init':function(_0x2924de,_0x197e16,_0x32d5fd){
this['parent'](_0x2924de,_0x197e16,_0x32d5fd);

},'update':function(){
this['parent']();

},'clicked':function(){
ig['game']['gamecon']['clickRightJump']=!0x0;

},'released':function(){
ig['game']['gamecon']['clickRightJump']=!0x1;

},'draw':function(){
this['parent']();
this['clicking']&&!this['releasing']?0.9<this['bodySize']?this['bodySize']-=0.04:this['releasing']=!0x0:this['releasing']&&(0x1>this['bodySize']?this['bodySize']+=0.04:(ig['game']['star']=0x0,ig['game']['bonus']=0x0,this['clicking']=!0x1));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.common.game-control')['requires']('impact.entity','impact.game','game.entities.ingame.characters','game.entities.ingame.setplatform','game.entities.ingame.lifetime','game.entities.background.bg','game.entities.buttons.button-jumpleft','game.entities.buttons.button-jumpright')['defines'](function(){
EntityGameControl=ig['Entity']['extend']({
'isPause':!0x1,'lifeTimeIcon':null,'zIndex':0x1,'scores':{
'normal1':new ig['Image']('media/graphics/game/ui/in-game/score.png'),'normal2':new ig['Image']('media/graphics/game/ui/in-game/topscore.png')
},'score1':null,'score2':null,'popup':new ig['Image']('media/graphics/game/ui/in-game/popup.png'),'popupPosY':-0xc8,'popupTimer':new ig['Timer'](),'switchPopup':!0x1,'switchReturn':!0x1,'soundKey':'jump','isRunBGM':!0x1,'isSpawnLifeIndicator':!0x1,'clickLeftJump':!0x1,'clickRightJump':!0x1,'canControl':!0x0,'showGameOver':!0x1,'isOver':!0x1,'init':function(_0x11e1f4,_0x2212e7,_0x24ed6b){
this['parent'](_0x11e1f4,_0x2212e7,_0x24ed6b);
this['score1']=this['scores']['normal1'];
this['score2']=this['scores']['normal2'];
ig['game']['gamecon']=this;
ig['game']['spawnEntity'](EntityButtonJumpLeft,0x0,0x96);
ig['game']['spawnEntity'](EntityButtonJumpRight,ig['system']['width']/0x2,0x96);

},'runFirstBGM':function(){
this['isRunBGM']||(ig['soundHandler']['bgmPlayer']['pausedTime']=0x0,ig['soundHandler']['bgmPlayer']['play'](),this['isRunBGM']=!0x0);

},'spawnLifeIndicator':function(){
this['isSpawnLifeIndicator']||(this['lifeTimeIcon']=ig['game']['spawnEntity'](EntityLifeTime,0x0,0x0),this['isSpawnLifeIndicator']=!0x0);

},'clickSide':function(){
if(this['clickRightJump'])return this['clickRightJump']=!0x1,0x1;
if(this['clickLeftJump'])return this['clickLeftJump']=!0x1,-0x1;

},'update':function(){
this['parent']();
ig['input']['pressed']('jumpleft')?this['clickLeftJump']=!0x0:ig['input']['released']('jumpleft')&&(this['clickLeftJump']=!0x1);
ig['input']['pressed']('jumpright')?this['clickRightJump']=!0x0:ig['input']['released']('jumpright')&&(this['clickRightJump']=!0x1);
ig['game']['characters']['isfirstjump']&&!this['isPause']&&(this['runFirstBGM'](),ig['game']['characters']['lifeTime']-=0x1,this['spawnLifeIndicator']());
0x0>=ig['game']['characters']['lifeTime']&&(ig['game']['characters']['runSoundOHOH'](),this['isOver']||(ig['game']['characters']['itemTag']=_STRINGS['Game']['GameOver'],this['isOver']=this['showGameOver']=!0x0));
if(ig['game']['characters']['isDeath'])this['vel']['y']=0x1f4;
else if(!ig['game']['characters']['isDeath']&&!this['isPause']&&this['canControl']&&!ig['game']['characters']['isPressJump'])if(ig['game']['characters']['isfirstjump']){
if(!ig['game']['characters']['isjump'])switch(this['clickSide']()){
case 0x1:ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);
ig['game']['characters']['isPressJump']=!0x0;
ig['game']['characters']['moveRight']();
ig['game']['setplatform']['moveAllLeft']();
ig['game']['setplatform']['moveAllItemLeft']();
ig['game']['background']['moveUp']();
break;
case-0x1:ig['soundHandler']['sfxPlayer']['play'](this['soundKey']),ig['game']['characters']['isPressJump']=!0x0,ig['game']['characters']['moveLeft'](),ig['game']['setplatform']['moveAllRight'](),ig['game']['setplatform']['moveAllItemRight'](),ig['game']['background']['moveUp']();

}
}else switch(this['clickSide']()){
case 0x1:ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);
ig['game']['characters']['isPressJump']=!0x0;
ig['game']['characters']['moveRight']();
ig['game']['setplatform']['FirstMoveAllLeft']();
ig['game']['setplatform']['FirstMoveAllItemLeft']();
ig['game']['background']['activeBackground']();
break;
case-0x1:ig['soundHandler']['sfxPlayer']['play'](this['soundKey']),ig['game']['characters']['isPressJump']=!0x0,ig['game']['characters']['moveLeft'](),ig['game']['setplatform']['FirstMoveAllRight'](),ig['game']['setplatform']['FirstMoveAllItemRight'](),ig['game']['background']['activeBackground']();

}
},'draw':function(){
this['parent']();
var _0x54355a=ig['system']['context'];
ig['game']['characters']['isfirstjump']&&(_0x54355a['font']='20px\x20FredokaOne',_0x54355a['fillStyle']='white',_0x54355a['textBaseline']='middle',_0x54355a['textAlign']='center',this['score1']['draw'](0x19,0x19),_0x54355a['fillText'](ig['game']['score'],0x50,0x35),this['score2']['draw'](0x37,0x4d),_0x54355a['fillText'](ig['game']['highestScore'],0x5f,0x57));
ig['game']['characters']['isItemActive']&&(this['switchPopup']=!0x0,this['switchReturn']=!0x1,this['popupPosY']=-0xc8);
!this['canControl']&&this['showGameOver']&&(this['switchPopup']=!0x0,this['switchReturn']=!0x1,this['popupPosY']=-0xc8,this['showGameOver']=!0x1);
this['switchPopup']&&0x96>this['popupPosY']&&!this['switchReturn']?(this['popupPosY']+=0x1e,ig['game']['characters']['isItemActive']=!0x1):0x96<=this['popupPosY']&&this['switchPopup']?(this['switchPopup']=!0x1,this['popupTimer']['set'](0x1)):0x0>this['popupTimer']['delta']()&&-0xc8<this['popupPosY']?this['switchReturn']=!0x0:0x0<this['popupTimer']['delta']()&&this['switchReturn']&&(this['popupPosY']-=0x1e,this['popupTimer']['pause']());
-0xc8>this['popupPosY']&&this['switchReturn']&&(this['switchReturn']=!0x1,0x0>=ig['game']['characters']['lifeTime']&&ig['game']['director']['loadLevel'](0x4));
0x0<this['popup']['width']&&0x0<this['popup']['height']&&this['popupPosY']>0x0-this['popup']['height']&&(_0x54355a['drawImage'](this['popup']['data'],0x0,0x0,this['popup']['width'],this['popup']['height'],(ig['system']['width']-this['popup']['width'])/0x2,this['popupPosY'],this['popup']['width'],this['popup']['height']),_0x54355a['font']='50px\x20FredokaOne',_0x54355a['fillStyle']='white',_0x54355a['textBaseline']='middle',_0x54355a['textAlign']='center',_0x54355a['fillText'](ig['game']['characters']['itemTag'],0.5*ig['system']['width'],this['popupPosY']+0x55));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.hand-tutorial')['requires']('impact.entity')['defines'](function(){
EntityHandTutorial=ig['Entity']['extend']({
'size':{
'x':0x5b,'y':0x5a
},'zIndex':0xa,'hand':new ig['Image']('media/graphics/game/ui/in-game/hand.png'),'handPosY':0x1e0,'handPosX':0x78,'handTimer':new ig['Timer'](),'isSwitch':!0x1,'isStartTimer':!0x1,'isSwitchSide':!0x1,'init':function(_0x1b439f,_0x38879a,_0x4b3fc6){
this['parent'](_0x1b439f,_0x38879a,_0x4b3fc6);
ig['game']['hand']=this;
this['startTimer']();

},'update':function(){
this['parent']();
this['handPosY']<0.6*ig['system']['height']&&!this['isSwitch']?this['handPosY']+=0x2:this['handPosY']>=0.6*ig['system']['height']&&!this['isSwitch']?this['isSwitch']=!0x0:this['handPosY']>0.55*ig['system']['height']&&this['isSwitch']?this['handPosY']-=0x2:this['handPosY']<=0.55*ig['system']['height']&&this['isSwitch']&&(this['isSwitch']=!0x1);
0x0<this['handTimer']['delta']()&&this['resetTimer']();

},'startTimer':function(){
this['isStartTimer']||(this['isStartTimer']=!0x0,this['handTimer']['set'](0x2));

},'resetTimer':function(){
this['handTimer']['set'](0x2);
this['switchSide']();

},'switchSide':function(){
this['isSwitchSide']?(this['isSwitchSide']=!0x1,this['handPosX']=0x78):(this['isSwitchSide']=!0x0,this['handPosX']=0x168);

},'draw':function(){
this['parent']();
ig['global']['wm']||ig['game']['isGameStart']||this['hand']['draw'](this['handPosX'],this['handPosY']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.common.main-menu')['requires']('impact.entity','game.entities.ingame.characters','game.entities.buttons.button-characters','game.entities.buttons.button-setting','game.entities.buttons.button-pause','game.entities.buttons.button-backfrompause','game.entities.ingame.setplatform','game.entities.common.game-control','game.entities.background.bg','game.entities.ingame.hand-tutorial')['defines'](function(){
EntityMainMenu=ig['Entity']['extend']({
'title':new ig['Image']('media/graphics/logo/logo.png'),'zIndex':0x64,'titlePosY':-0xc8,'timer':new ig['Timer'](),'invTimer':new ig['Timer'](),'pauseTimer':new ig['Timer'](),'scoreTimer':new ig['Timer'](),'timeTimer':new ig['Timer'](),'rStage':0x0,'setPauseTime':!0x1,'init':function(_0x1254f1,_0x5bcd6e,_0x154742){
this['parent'](_0x1254f1,_0x5bcd6e,_0x154742);
ig['game']['mainmenu']=this;
this['rStage']=Math['random']();
0.2>this['rStage']?this['rStage']=0x0:0.4>this['rStage']?this['rStage']=0x1:0.6>this['rStage']?this['rStage']=0x2:0.8>this['rStage']?this['rStage']=0x3:0x1>this['rStage']&&(this['rStage']=0x4);
ig['global']['wm']||(this['fullscreen']=ig['game']['spawnEntity'](ig['FullscreenButton'],0x10,0x10,{
'enterImage':new ig['Image']('media/graphics/game/ui/enter-fullscreen.png'),'exitImage':new ig['Image']('media/graphics/game/ui/exit-fullscreen.png')
}),this['charButton']=ig['game']['spawnEntity'](EntityButtonCharacters,ig['system']['width']-0x10-0x59,ig['system']['height']-0x10-0x59),this['settingButton']=ig['game']['spawnEntity'](EntityButtonSetting,0x10,ig['system']['height']-0x10-0x59),this['moregame']=ig['game']['spawnEntity'](EntityButtonMoreGames,ig['system']['width']-0x10-0x59,0x10),ig['game']['spawnEntity'](EntityTempBackGround,0x0,0x0),ig['game']['spawnEntity'](EntityBackGround,0x0,0x0),ig['game']['spawnEntity'](EntitySetPlatform,ig['system']['width']/0x2,ig['system']['height']/0x2),ig['game']['spawnEntity'](EntityKawaii,ig['system']['width']/0x2-35.5,0.8*ig['system']['height']),ig['game']['spawnEntity'](EntityGameControl,0x0,0x0),ig['game']['spawnEntity'](EntityHandTutorial,0x0,0x0));

},'update':function(){
this['parent']();
ig['game']['isGameStart']&&(this['charButton']['pos']['x']=-0x3e8,this['settingButton']['pos']['x']=-0x3e8,this['titlePosY']-=0x14,0x0==ig['game']['getEntitiesByType'](EntityButtonPause)['length']&&!ig['game']['gamecon']['isPause']&&(this['pauseButton']=ig['game']['spawnEntity'](EntityButtonPause,ig['system']['width']-0x10-0x59,0x10)));

},'removeBtn':function(){
this['charButton']['kill']();
this['settingButton']['kill']();
this['moregame']['kill']();
this['fullscreen']['kill']();

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
!ig['game']['isGameStart']&&0x28>this['titlePosY']&&(this['titlePosY']+=0x14);
var _0xdea1d9=ig['system']['context'];
0x0<this['title']['width']&&0x0<this['title']['height']&&this['titlePosY']>0x0-this['title']['height']&&_0xdea1d9['drawImage'](this['title']['data'],0x0,0x0,this['title']['width'],this['title']['height'],(ig['system']['width']-this['title']['width'])/0x2,this['titlePosY'],this['title']['width'],this['title']['height']);

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.common.timecount')['requires']('impact.entity','game.entities.ingame.characters','game.entities.buttons.button-backfrompause')['defines'](function(){
EntityTimeCount=ig['Entity']['extend']({
'zIndex':0x64,'timer':new ig['Timer'](),'invTimer':new ig['Timer'](),'stCount':!0x1,'ndCount':!0x1,'rdCount':!0x1,'soundKey':'time','init':function(_0x44e771,_0xb29b64,_0x1a6627){
this['parent'](_0x44e771,_0xb29b64,_0x1a6627);
ig['game']['timecount']=this;

},'update':function(){
this['parent']();
-0x3<=ig['game']['mainmenu']['pauseTimer']['delta']()&&!this['stCount']?(this['stCount']=!0x0,ig['soundHandler']['sfxPlayer']['play'](this['soundKey'])):-0x2<=ig['game']['mainmenu']['pauseTimer']['delta']()&&!this['ndCount']?(this['ndCount']=!0x0,ig['soundHandler']['sfxPlayer']['play'](this['soundKey'])):-0x1<=ig['game']['mainmenu']['pauseTimer']['delta']()&&!this['rdCount']&&(this['rdCount']=!0x0,ig['soundHandler']['sfxPlayer']['play'](this['soundKey']));
0x0<=ig['game']['mainmenu']['pauseTimer']['delta']()&&(ig['game']['mainmenu']['setTimer']=!0x1,ig['game']['gamecon']['isPause']=!0x1,this['kill']());
0x0<ig['game']['getEntitiesByType'](EntityButtonPause)['length']&&ig['game']['mainmenu']['pauseButton']['kill']();

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x4a6183=ig['system']['context'];
_0x4a6183['font']='100px\x20FredokaOne';
_0x4a6183['fillStyle']='white';
_0x4a6183['strokeStyle']='black';
_0x4a6183['lineWidth']=0x2;
_0x4a6183['textBaseline']='middle';
_0x4a6183['textAlign']='center';
var _0x3df8c0=Math['floor'](Math['abs'](ig['game']['mainmenu']['pauseTimer']['delta']()));
_0x4a6183['fillText'](_0x3df8c0+0x1,0.5*ig['system']['width'],0.5*ig['system']['height']);
_0x4a6183['strokeText'](_0x3df8c0+0x1,0.5*ig['system']['width'],0.5*ig['system']['height']);

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-backtomain')['requires']('impact.entity')['defines'](function(){
EntityButtonBacktoMain=ig['Entity']['extend']({
'size':{
'x':0x5a,'y':0x5a
},'type':ig['Entity']['TYPE']['A'],'zIndex':0x4b0,'bodySize':0x1,'soundKey':'click','button':new ig['Image']('media/graphics/sprites/button_home.png'),'init':function(_0x50838b,_0xf96114,_0x36af25){
this['parent'](_0x50838b,_0xf96114,_0x36af25);

},'update':function(){
this['parent']();

},'clicked':function(){
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);
this['clicking']=!0x0;
ig['game']['director']['jumpTo'](LevelMainMenu);
ig['game']['resetGameStage']();
ig['game']['characters']['updatecharacter']();

},'released':function(){

},'draw':function(){
this['parent']();
var _0x56a921=ig['system']['context'];
this['clicking']&&!this['releasing']?0.9<this['bodySize']?this['bodySize']-=0.04:this['releasing']=!0x0:this['releasing']&&(0x1>this['bodySize']?this['bodySize']+=0.04:(ig['game']['star']=0x0,ig['game']['bonus']=0x0,this['clicking']=!0x1));
_0x56a921['drawImage'](this['button']['data'],0x0,0x0,this['size']['x'],this['size']['y'],this['pos']['x']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['x']+this['size']['x'],this['pos']['y']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['y']+this['size']['y'],this['button']['width']*this['bodySize'],this['button']['height']*this['bodySize']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.background.tempbg')['requires']('impact.entity','impact.game')['defines'](function(){
EntityTempBackGround=ig['Entity']['extend']({
'size':{
'x':0x98,'y':0x25
},'nameTag':'b','zIndex':-0x1,'maxVel':{
'x':0x3e8,'y':0x3e8
},'animSheet':new ig['AnimationSheet']('media/graphics/backgrounds/desktop/background.png',0x21c,0x3c0),'init':function(_0x1dedc0,_0x1468b5,_0x2875d4){
this['parent'](_0x1dedc0,_0x1468b5,_0x2875d4);
this['initbackground'](ig['game']['mainmenu']['rStage']);
ig['game']['tempbackground']=this;

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'initbackground':function(_0xf57b6a){
this['addAnim']('background1',0x1,[_0xf57b6a]);
this['addAnim']('background2',0x1,[_0xf57b6a]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-action')['requires']('game.entities.buttons.button','game.entities.pointer-selector')['defines'](function(){
EntityButtonAction=EntityButton['extend']({
'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(196,\x20255,\x200,\x200.7)','collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'zIndex':0x2711,'size':{
'x':0x18,'y':0x18
},'target':[],'isActive':!0x0,'selector':null,'image':null,'animation':null,'callback':null,'init':function(_0x3e2a8b,_0x37203b,_0x405633){
this['parent'](_0x3e2a8b,_0x37203b,_0x405633);
ig['global']['wm']||(null!=_0x405633['width']&&(this['size']['x']=_0x405633['width']),null!=_0x405633['height']&&(this['size']['y']=_0x405633['height']),null!=_0x405633['animation']?this['animation']=_0x405633['animation']:null!=_0x405633['animation']?this['image']=_0x405633['image']:console['log']('Warning:\x20Play\x20button\x20has\x20no\x20image'),null!=_0x405633['callback']&&(this['callback']=_0x405633['callback']));

},'ready':function(){
this['parent']();
this['showIdleState']();

},'draw':function(){
this['parent']();
null!=this['animation']?this['animation']['draw'](this['pos']['x'],this['pos']['y']):null!=this['image']&&this['image']['draw'](this['pos']['x'],this['pos']['y']);

},'clicked':function(){
this['showClickedState']();

},'clicking':function(){

},'released':function(){
this['showIdleState']();
this['resolveAction']();

},'showIdleState':function(){
null!=this['animation']&&(this['animation']['tile']=0x0);

},'showClickedState':function(){
this['isActive']?null!=this['animation']&&(this['animation']['tile']=0x1):console['log']('Clicked\x20inactive\x20button');

},'activate':function(){
this['isActive']=!0x0;

},'deactivate':function(){
this['isActive']=!0x1;

},'resolveAction':function(){
null==this['callback']?console['log']('Warning:\x20Play\x20has\x20no\x20callback.\x20Ignoring...'):this['isActive']?this['callback']():console['log']('Clicked\x20inactive\x20button');

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.common.sound-slider')['requires']('game.entities.buttons.button-action')['defines'](function(){
EntitySoundSlider=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/settings/srcoll-button.png',0xb,0x2c),'zIndex':0x2714,'size':{
'x':0xb,'y':0x2c
},'slideRect':{
'x':0x0,'y':0x0,'width':0xec,'height':0x22
},'fillWidth':0xe1,'innerOffset':{
'x':0x6,'y':0x5
},'fillImg':new ig['Image']('media/graphics/game/ui/settings/sound-bar.png'),'backImg':new ig['Image']('media/graphics/game/ui/settings/back-sound-bar.png'),'isClicking':!0x1,'playOnClick':!0x1,'type':0x0,'volumeSave':0x1,'init':function(_0x54aa30,_0x51acd8,_0x30bb21){
this['addAnim']('idle',0x0,[0x0],!0x0);
this['slideRect']['x']=_0x54aa30;
this['slideRect']['y']=_0x51acd8;
this['currentAnim']=this['anims']['idle']['rewind']();
this['parent'](_0x54aa30,_0x51acd8,_0x30bb21);
this['type']=_0x30bb21['type'];
this['playOnClick']=_0x30bb21['playOnClick'];
this['calculateLayout']();
this['getPointer']();
_0x54aa30=0x0==this['type']?ig['soundHandler']['bgmPlayer']['getVolume'](0x0):ig['soundHandler']['sfxPlayer']['getVolume'](0x0);
this['setPositionToVolume'](_0x54aa30);

},'update':function(){
this['parent']();
this['updateInput']();

},'updateInput':function(){
if(null!=this['pointer']){
this['pointer']['refreshPos']();
var _0x28f7b5={

};
_0x28f7b5['x']=this['pointer']['pos']['x'];
_0x28f7b5['y']=this['pointer']['pos']['y'];
_0x28f7b5['w']=this['pointer']['size']['x'];
_0x28f7b5['h']=this['pointer']['size']['y'];
var _0x136acd={

};
_0x136acd['x']=this['pos']['x'];
_0x136acd['y']=this['pos']['y'];
_0x136acd['w']=this['size']['x'];
_0x136acd['h']=this['size']['y'];
ig['input']['pressed']('click')&&this['aabbCheck'](_0x28f7b5,_0x136acd)&&(this['isClicking']=!0x0);
this['isClicking']&&(this['pos']['x']=this['pointer']['pos']['x']-0.5*this['size']['x'],this['pos']['x']<this['slideRect']['x']?(this['pos']['x']=this['slideRect']['x'],this['setVolumeToPosition'](0x0)):(this['pos']['x']>this['slideRect']['x']+this['fillWidth']&&(this['pos']['x']=this['slideRect']['x']+this['fillWidth']),this['setVolumeToPosition'](0x1)),ig['input']['released']('click')&&(this['isClicking']=!0x1,this['saveVolumeSettings']()));

}
},'draw':function(){
this['slideRect']['y']=this['pos']['y'];
this['backImg']['draw'](this['slideRect']['x'],this['slideRect']['y']+0x6);
var _0x4ed8ce=this['pos']['x']+0.5*this['size']['x']-this['slideRect']['x'],_0x58ac86=ig['system']['context'];
_0x58ac86['save']();
_0x58ac86['beginPath']();
_0x58ac86['rect'](this['slideRect']['x'],this['slideRect']['y'],_0x4ed8ce,this['slideRect']['height']);
_0x58ac86['clip']();
this['fillImg']['draw'](this['slideRect']['x']+this['innerOffset']['x'],this['slideRect']['y']+this['innerOffset']['x']+0x6);
_0x58ac86['restore']();
this['parent']();

},'calculateLayout':function(){
this['pos']['x']=this['slideRect']['x']+0x0*this['fillWidth'];
this['pos']['y']=this['slideRect']['y'];

},'setVolumeToPosition':function(_0xdad5ba){
var _0x399419=(this['pos']['x']+0.5*this['size']['x']-this['slideRect']['x'])/this['fillWidth'];
0x0==this['type']?0x0==_0xdad5ba?(ig['soundHandler']['bgmPlayer']['volume'](0x0),ig['soundHandler']['muteBGM'](!0x0),this['volumeSave']=0x0):(ig['soundHandler']['bgmPlayer']['volume'](_0x399419),ig['soundHandler']['unmuteBGM'](!0x0),this['volumeSave']=_0x399419):0x1==this['type']&&(0x0==_0xdad5ba?(ig['soundHandler']['sfxPlayer']['volume'](0x0),ig['soundHandler']['muteSFX'](!0x0),this['volumeSave']=0x0):(ig['soundHandler']['sfxPlayer']['volume'](_0x399419),ig['soundHandler']['unmuteSFX'](!0x0),this['volumeSave']=_0x399419));

},'setPositionToVolume':function(_0x1c364a){
this['pos']['x']=0x0>=_0x1c364a?this['slideRect']['x']:0x1<=_0x1c364a?this['slideRect']['x']+this['fillWidth']:this['slideRect']['x']+this['fillWidth']*_0x1c364a-0.5*this['size']['x'];

},'saveVolumeSettings':function(){
0x0==this['type']?ig['game']['save']('music',this['volumeSave']):ig['game']['save']('sound',this['volumeSave']);
this['playOnClick']&&ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['button']);

},'getPointer':function(){
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
null==this['pointer']&&(this['pointer']=ig['game']['spawnEntity'](EntityPointer,0x0,0x0));

},'aabbCheck':function(_0x2e2213,_0x5271d3){
return _0x2e2213['x']+_0x2e2213['w']>_0x5271d3['x']&&_0x2e2213['x']<_0x5271d3['x']+_0x5271d3['w']&&_0x2e2213['y']+_0x2e2213['h']>_0x5271d3['y']&&_0x2e2213['y']<_0x5271d3['y']+_0x5271d3['h']?!0x0:!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.common.setting-menu')['requires']('impact.entity','game.entities.common.timecount','game.entities.ingame.characters','game.entities.buttons.button-characters','game.entities.buttons.button-setting','game.entities.buttons.button-backtomain','game.entities.buttons.button-pause','game.entities.buttons.button-backfrompause','game.entities.ingame.setplatform','game.entities.common.game-control','game.entities.background.bg','game.entities.background.tempbg','game.entities.common.sound-slider')['defines'](function(){
EntitySettingMenu=ig['Entity']['extend']({
'zIndex':0x457,'timer':new ig['Timer'](),'invTimer':new ig['Timer'](),'btnbtmnu':null,'isCount':!0x1,'bgs':{
'bg1':new ig['Image']('media/graphics/backgrounds/desktop/background1.png'),'bg2':new ig['Image']('media/graphics/backgrounds/desktop/background2.png'),'bg3':new ig['Image']('media/graphics/backgrounds/desktop/background3.png'),'bg4':new ig['Image']('media/graphics/backgrounds/desktop/background4.png'),'bg5':new ig['Image']('media/graphics/backgrounds/desktop/background5.png')
},'bg':null,'panel':new ig['Image']('media/graphics/game/ui/settings/panel.png'),'sfx':new ig['Image']('media/graphics/game/ui/settings/sfx.png'),'bgm':new ig['Image']('media/graphics/game/ui/settings/bgm.png'),'isRemove':!0x1,'init':function(_0x35a0bb,_0x454bad,_0x9b83c3){
this['parent'](_0x35a0bb,_0x454bad,_0x9b83c3);
ig['game']['settingmenu']=this;
this['isCount']=!0x1;
switch(ig['game']['mainmenu']['rStage']){
case 0x0:this['bg']=this['bgs']['bg1'];
break;
case 0x1:this['bg']=this['bgs']['bg2'];
break;
case 0x2:this['bg']=this['bgs']['bg3'];
break;
case 0x3:this['bg']=this['bgs']['bg4'];
break;
case 0x4:this['bg']=this['bgs']['bg5'];

}this['bgmSlider']=ig['game']['spawnEntity'](EntitySoundSlider,ig['system']['width']/0x2-0x5a,0x14a,{
'type':0x0,'playOnClick':!0x1
});
this['sfxSlider']=ig['game']['spawnEntity'](EntitySoundSlider,ig['system']['width']/0x2-0x5a,0x190,{
'type':0x1,'playOnClick':!0x0
});
ig['game']['isGameStart']?(this['backfrompause']=ig['game']['spawnEntity'](EntityButtonBackFromPause,ig['system']['width']/0x2-65.5-0x50,0.6*ig['system']['height']-65.5),this['btnbtmnu']=ig['game']['spawnEntity'](EntityButtonBacktoMain,ig['system']['width']/0x2-65.5+0x78,0.6*ig['system']['height']-65.5)):this['btnbtmnu']=ig['game']['spawnEntity'](EntityButtonBacktoMain,ig['system']['width']/0x2-0x2d,0.6*ig['system']['height']-0x2d);
ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();
ig['game']['mainmenu']['setTimer']&&(null!=this['btnbtmnu']&&(this['btnbtmnu']['kill'](),ig['game']['btnback']['kill']()),this['isCount']||(ig['game']['spawnEntity'](EntityTimeCount,0x0,0x0),this['isCount']=!0x0),null!=ig['game']['settingmenu']['btnbtmnu']&&ig['game']['settingmenu']['btnbtmnu']['kill'](),null!=ig['game']['btnsetting']['stmnu']&&ig['game']['btnsetting']['stmnu']['kill'](),0x0!=ig['game']['getEntitiesByType'](EntityButtonPause)['length']&&(ig['game']['btnpause']['stmnu']['kill'](),ig['game']['btnback']['kill']()));

},'draw':function(){
this['parent']();
ig['global']['wm']||(this['isRemove']?(this['bg']['draw'](-0x3e8,0x0),this['panel']['draw'](-0x3e8,0x0),this['sfx']['draw'](-0x3e8,0x0),this['bgm']['draw'](-0x3e8,0x0)):(this['bg']['draw'](0x0,0x0),this['panel']['draw'](ig['system']['width']/0x2-this['panel']['width']/0x2,0.4*ig['system']['height']-this['panel']['height']/0x2),this['sfx']['draw'](0x73,0x14a),this['bgm']['draw'](0x73,0x190)));

},'commandFromBtnBack':function(){
ig['game']['mainmenu']['pauseTimer']['set'](0x3);
ig['game']['btnback']['clicking']=!0x0;
ig['game']['mainmenu']['setTimer']=!0x0;
this['bgmSlider']['kill']();
this['sfxSlider']['kill']();
this['backfrompause']['kill']();
this['btnbtmnu']['kill']();
this['isRemove']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-leftarrow')['requires']('impact.entity')['defines'](function(){
EntityButtonLeftArrow=ig['Entity']['extend']({
'size':{
'x':0x24,'y':0x33
},'type':ig['Entity']['TYPE']['A'],'zIndex':0x4b0,'bodySize':0x1,'soundKey':'click','button':new ig['Image']('media/graphics/game/ui/settings/leftarrow.png'),'init':function(_0x39257f,_0x3a95d7,_0x450d69){
this['parent'](_0x39257f,_0x3a95d7,_0x450d69);

},'update':function(){
this['parent']();

},'clicked':function(){
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);
this['clicking']=!0x0;
ig['game']['charmainmenu']['leftID']-=0x1;
ig['game']['charmainmenu']['midID']-=0x1;
ig['game']['charmainmenu']['rightID']-=0x1;
0x0>=ig['game']['charmainmenu']['leftID']&&(ig['game']['charmainmenu']['leftID']=0x14);
0x0>=ig['game']['charmainmenu']['midID']&&(ig['game']['charmainmenu']['midID']=0x14);
0x0>=ig['game']['charmainmenu']['rightID']&&(ig['game']['charmainmenu']['rightID']=0x14);
ig['game']['charmainmenu']['updateCharacters']();

},'released':function(){

},'draw':function(){
this['parent']();
var _0x231ae9=ig['system']['context'];
this['clicking']&&!this['releasing']?0.9<this['bodySize']?this['bodySize']-=0.04:this['releasing']=!0x0:this['releasing']&&(0x1>this['bodySize']?this['bodySize']+=0.04:(ig['game']['star']=0x0,ig['game']['bonus']=0x0,this['clicking']=!0x1));
_0x231ae9['drawImage'](this['button']['data'],0x0,0x0,this['size']['x'],this['size']['y'],this['pos']['x']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['x']+this['size']['x'],this['pos']['y']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['y']+this['size']['y'],this['button']['width']*this['bodySize'],this['button']['height']*this['bodySize']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-rightarrow')['requires']('impact.entity')['defines'](function(){
EntityButtonrightArrow=ig['Entity']['extend']({
'size':{
'x':0x24,'y':0x33
},'type':ig['Entity']['TYPE']['A'],'zIndex':0x4b0,'bodySize':0x1,'soundKey':'click','button':new ig['Image']('media/graphics/game/ui/settings/rightarrow.png'),'init':function(_0xc0b37e,_0x4ac37f,_0x2189a5){
this['parent'](_0xc0b37e,_0x4ac37f,_0x2189a5);

},'update':function(){
this['parent']();

},'clicked':function(){
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);
this['clicking']=!0x0;
ig['game']['charmainmenu']['leftID']+=0x1;
ig['game']['charmainmenu']['midID']+=0x1;
ig['game']['charmainmenu']['rightID']+=0x1;
0x15<=ig['game']['charmainmenu']['leftID']&&(ig['game']['charmainmenu']['leftID']=0x1);
0x15<=ig['game']['charmainmenu']['midID']&&(ig['game']['charmainmenu']['midID']=0x1);
0x15<=ig['game']['charmainmenu']['rightID']&&(ig['game']['charmainmenu']['rightID']=0x1);
ig['game']['charmainmenu']['updateCharacters']();

},'released':function(){

},'draw':function(){
this['parent']();
var _0x3d3ca6=ig['system']['context'];
this['clicking']&&!this['releasing']?0.9<this['bodySize']?this['bodySize']-=0.04:this['releasing']=!0x0:this['releasing']&&(0x1>this['bodySize']?this['bodySize']+=0.04:(ig['game']['star']=0x0,ig['game']['bonus']=0x0,this['clicking']=!0x1));
_0x3d3ca6['drawImage'](this['button']['data'],0x0,0x0,this['size']['x'],this['size']['y'],this['pos']['x']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['x']+this['size']['x'],this['pos']['y']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['y']+this['size']['y'],this['button']['width']*this['bodySize'],this['button']['height']*this['bodySize']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-unlock')['requires']('impact.entity')['defines'](function(){
EntityButtonUnlock=ig['Entity']['extend']({
'size':{
'x':0xc4,'y':0x59
},'type':ig['Entity']['TYPE']['A'],'zIndex':0x5a,'bodySize':0x1,'soundKey':'click','button':new ig['Image']('media/graphics/game/ui/settings/unluckbutton.png'),'init':function(_0x1b6943,_0x556c80,_0x461ed9){
this['parent'](_0x1b6943,_0x556c80,_0x461ed9);

},'update':function(){
this['parent']();

},'clicked':function(){
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);

},'released':function(){

},'draw':function(){
this['parent']();
var _0x25e2ba=ig['system']['context'];
this['clicking']&&!this['releasing']?0.9<this['bodySize']?this['bodySize']-=0.04:this['releasing']=!0x0:this['releasing']&&(0x1>this['bodySize']?this['bodySize']+=0.04:(ig['game']['star']=0x0,ig['game']['bonus']=0x0,this['clicking']=!0x1));
_0x25e2ba['drawImage'](this['button']['data'],0x0,0x0,this['size']['x'],this['size']['y'],this['pos']['x']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['x']+this['size']['x'],this['pos']['y']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['y']+this['size']['y'],this['button']['width']*this['bodySize'],this['button']['height']*this['bodySize']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-select')['requires']('impact.entity')['defines'](function(){
EntityButtonSelect=ig['Entity']['extend']({
'size':{
'x':0xc4,'y':0x59
},'type':ig['Entity']['TYPE']['A'],'zIndex':0x5a,'bodySize':0x1,'soundKey':'click','button':new ig['Image']('media/graphics/game/ui/settings/button.png'),'init':function(_0x11bbc0,_0x1778b7,_0x2dd63e){
this['parent'](_0x11bbc0,_0x1778b7,_0x2dd63e);

},'update':function(){
this['parent']();

},'clicked':function(){
this['clicking']=!0x0;
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);
ig['game']['director']['jumpTo'](LevelMainMenu);
ig['game']['resetGameStage']();
ig['game']['charid']=ig['game']['charmainmenu']['midID'];
ig['game']['characters']['updatecharacter']();

},'released':function(){

},'draw':function(){
this['parent']();
var _0x230991=ig['system']['context'];
this['clicking']&&!this['releasing']?0.9<this['bodySize']?this['bodySize']-=0.04:this['releasing']=!0x0:this['releasing']&&(0x1>this['bodySize']?this['bodySize']+=0.04:(ig['game']['star']=0x0,ig['game']['bonus']=0x0,this['clicking']=!0x1));
_0x230991['drawImage'](this['button']['data'],0x0,0x0,this['size']['x'],this['size']['y'],this['pos']['x']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['x']+this['size']['x'],this['pos']['y']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['y']+this['size']['y'],this['button']['width']*this['bodySize'],this['button']['height']*this['bodySize']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-character-to-menu')['requires']('impact.entity')['defines'](function(){
EntityButtonCharacterToMenu=ig['Entity']['extend']({
'size':{
'x':0x5a,'y':0x5a
},'type':ig['Entity']['TYPE']['A'],'zIndex':0x4b0,'bodySize':0x1,'soundKey':'click','button':new ig['Image']('media/graphics/sprites/button_back.png'),'init':function(_0x1dfad7,_0x3853d1,_0x31b9a8){
this['parent'](_0x1dfad7,_0x3853d1,_0x31b9a8);

},'update':function(){
this['parent']();

},'clicked':function(){
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);
this['clicking']=!0x0;
ig['game']['director']['jumpTo'](LevelMainMenu);
ig['game']['resetGameStage']();
ig['game']['characters']['localID']=ig['game']['characters']['oldID'];

},'released':function(){

},'draw':function(){
this['parent']();
var _0x10c255=ig['system']['context'];
this['clicking']&&!this['releasing']?0.9<this['bodySize']?this['bodySize']-=0.04:this['releasing']=!0x0:this['releasing']&&(0x1>this['bodySize']?this['bodySize']+=0.04:(ig['game']['star']=0x0,ig['game']['bonus']=0x0,this['clicking']=!0x1));
_0x10c255['drawImage'](this['button']['data'],0x0,0x0,this['size']['x'],this['size']['y'],this['pos']['x']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['x']+this['size']['x'],this['pos']['y']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['y']+this['size']['y'],this['button']['width']*this['bodySize'],this['button']['height']*this['bodySize']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.common.character-menu')['requires']('impact.entity','game.entities.ingame.characters','game.entities.buttons.button-characters','game.entities.buttons.button-setting','game.entities.buttons.button-pause','game.entities.buttons.button-backfrompause','game.entities.buttons.button-leftarrow','game.entities.buttons.button-rightarrow','game.entities.buttons.button-unlock','game.entities.buttons.button-select','game.entities.ingame.setplatform','game.entities.common.game-control','game.entities.background.bg','game.entities.background.tempbg','game.entities.buttons.button-character-to-menu')['defines'](function(){
EntityCharacterMenu=ig['Entity']['extend']({
'zIndex':0x64,'timer':new ig['Timer'](),'invTimer':new ig['Timer'](),'charL':null,'charM':null,'charR':null,'charName':null,'locks':{
'lock':new ig['Image']('media/graphics/game/ui/settings/lock.png')
},'lock':null,'frames':{
'frame':new ig['Image']('media/graphics/game/ui/in-game/score.png')
},'frame':null,'platforms':{
'normal1':new ig['Image']('media/graphics/game/ingame/platform/nplatform1.png'),'normal2':new ig['Image']('media/graphics/game/ingame/platform/nplatform2.png'),'normal3':new ig['Image']('media/graphics/game/ingame/platform/nplatform3.png'),'normal4':new ig['Image']('media/graphics/game/ingame/platform/nplatform4.png'),'normal5':new ig['Image']('media/graphics/game/ingame/platform/nplatform5.png')
},'platformLeft':null,'platformMid':null,'platformRight':null,'characters':{
'kawaii':new ig['Image']('media/graphics/game/ingame/kawaii.png'),'kawaiibear':new ig['Image']('media/graphics/game/ingame/kawaii-bear.png'),'kawaiibuff':new ig['Image']('media/graphics/game/ingame/kawaii-buff.png'),'kawaiicat':new ig['Image']('media/graphics/game/ingame/kawaii-cat.png'),'kawaiicow':new ig['Image']('media/graphics/game/ingame/kawaii-cow.png'),'kawaiidino':new ig['Image']('media/graphics/game/ingame/kawaii-dino.png'),'kawaiidolp':new ig['Image']('media/graphics/game/ingame/kawaii-dolp.png'),'kawaiiegg':new ig['Image']('media/graphics/game/ingame/kawaii-egg.png'),'kawaiighost':new ig['Image']('media/graphics/game/ingame/kawaii-ghost.png'),'kawaiigoat':new ig['Image']('media/graphics/game/ingame/kawaii-goat.png'),'kawaiigozi':new ig['Image']('media/graphics/game/ingame/kawaii-gozi.png'),'kawaiilion':new ig['Image']('media/graphics/game/ingame/kawaii-lion.png'),'kawaiimons':new ig['Image']('media/graphics/game/ingame/kawaii-mons.png'),'kawaiipanda':new ig['Image']('media/graphics/game/ingame/kawaii-panda.png'),'kawaiircat':new ig['Image']('media/graphics/game/ingame/kawaii-r-cat.png'),'kawaiishark':new ig['Image']('media/graphics/game/ingame/kawaii-shark.png'),'kawaiitig':new ig['Image']('media/graphics/game/ingame/kawaii-tig.png'),'kawaiiuni':new ig['Image']('media/graphics/game/ingame/kawaii-unicorn.png'),'kawaiiwalp':new ig['Image']('media/graphics/game/ingame/kawaii-wal.png'),'kawaiiwbear':new ig['Image']('media/graphics/game/ingame/kawaii-wbear.png')
},'characterLeft':null,'characterMid':null,'characterRight':null,'leftID':null,'midID':null,'rightID':null,'isLocked':!0x1,'scoreRequest':null,'init':function(_0x52e84f,_0xd2e3c1,_0x286abc){
this['parent'](_0x52e84f,_0xd2e3c1,_0x286abc);
ig['game']['charmainmenu']=this;
ig['global']['wm']||ig['game']['spawnEntity'](EntityTempBackGround,0x0,0x0);
this['initplatform']();
this['frame']=this['frames']['frame'];
this['lock']=this['locks']['lock'];
this['midID']=ig['game']['charid'];
this['updateCharacters']();

},'initplatform':function(){
0x0==ig['game']['mainmenu']['rStage']?this['platformRight']=this['platformMid']=this['platformLeft']=this['platforms']['normal1']:0x1==ig['game']['mainmenu']['rStage']?this['platformRight']=this['platformMid']=this['platformLeft']=this['platforms']['normal2']:0x2==ig['game']['mainmenu']['rStage']?this['platformRight']=this['platformMid']=this['platformLeft']=this['platforms']['normal3']:0x3==ig['game']['mainmenu']['rStage']?this['platformRight']=this['platformMid']=this['platformLeft']=this['platforms']['normal4']:0x4==ig['game']['mainmenu']['rStage']&&(this['platformRight']=this['platformMid']=this['platformLeft']=this['platforms']['normal5']);

},'update':function(){
this['parent']();
0x0==ig['game']['getEntitiesByType'](EntityButtonCharacterToMenu)['length']&&ig['game']['spawnEntity'](EntityButtonCharacterToMenu,0x10,ig['system']['height']-0x10-0x5a);
0x0==ig['game']['getEntitiesByType'](EntityButtonLeftArrow)['length']&&ig['game']['spawnEntity'](EntityButtonLeftArrow,0.2*ig['system']['width']-0x12,0.6*ig['system']['height']-25.5);
0x0==ig['game']['getEntitiesByType'](EntityButtonrightArrow)['length']&&ig['game']['spawnEntity'](EntityButtonrightArrow,0.8*ig['system']['width']-0x12,0.6*ig['system']['height']-25.5);
!0x0==this['isLocked']?0x0==ig['game']['getEntitiesByType'](EntityButtonUnlock)['length']&&(this['unlock']=ig['game']['spawnEntity'](EntityButtonUnlock,0.5*ig['system']['width']-0x62,0.75*ig['system']['height']-44.5),ig['game']['sortEntitiesDeferred'](),null!=this['select']&&this['select']['kill']()):0x0==ig['game']['getEntitiesByType'](EntityButtonSelect)['length']&&(this['select']=ig['game']['spawnEntity'](EntityButtonSelect,0.5*ig['system']['width']-0x62,0.75*ig['system']['height']-44.5),ig['game']['sortEntitiesDeferred'](),null!=this['unlock']&&this['unlock']['kill']());

},'updateCharacters':function(){
0x1==this['midID']?(this['characterLeft']=this['characters']['kawaiicow'],this['characterMid']=this['characters']['kawaii'],this['characterRight']=this['characters']['kawaiibear'],this['charName']=_STRINGS['Game']['Characters']['Yelly'],this['isLocked']=!0x1,this['scoreRequest']=0x0):0x2==this['midID']?(this['characterLeft']=this['characters']['kawaii'],this['characterMid']=this['characters']['kawaiibear'],this['characterRight']=this['characters']['kawaiibuff'],this['charName']=_STRINGS['Game']['Characters']['Bear'],this['isLocked']=!0x0,this['scoreRequest']=0xa):0x3==this['midID']?(this['characterLeft']=this['characters']['kawaiibear'],this['characterMid']=this['characters']['kawaiibuff'],this['characterRight']=this['characters']['kawaiicat'],this['charName']=_STRINGS['Game']['Characters']['Buffalo'],this['isLocked']=!0x0,this['scoreRequest']=0x14):0x4==this['midID']?(this['characterLeft']=this['characters']['kawaiibuff'],this['characterMid']=this['characters']['kawaiicat'],this['characterRight']=this['characters']['kawaiiwbear'],this['charName']=_STRINGS['Game']['Characters']['Cat'],this['isLocked']=!0x0,this['scoreRequest']=0x1e):0x5==this['midID']?(this['characterLeft']=this['characters']['kawaiicat'],this['characterMid']=this['characters']['kawaiiwbear'],this['characterRight']=this['characters']['kawaiiwalp'],this['charName']=_STRINGS['Game']['Characters']['WhiteBear'],this['isLocked']=!0x0,this['scoreRequest']=0x28):0x6==this['midID']?(this['characterLeft']=this['characters']['kawaiiwbear'],this['characterMid']=this['characters']['kawaiiwalp'],this['characterRight']=this['characters']['kawaiiuni'],this['charName']=_STRINGS['Game']['Characters']['Whale'],this['isLocked']=!0x0,this['scoreRequest']=0x32):0x7==this['midID']?(this['characterLeft']=this['characters']['kawaiiwalp'],this['characterMid']=this['characters']['kawaiiuni'],this['characterRight']=this['characters']['kawaiitig'],this['charName']=_STRINGS['Game']['Characters']['Unicorn'],this['isLocked']=!0x0,this['scoreRequest']=0x3c):0x8==this['midID']?(this['characterLeft']=this['characters']['kawaiiuni'],this['characterMid']=this['characters']['kawaiitig'],this['characterRight']=this['characters']['kawaiishark'],this['charName']=_STRINGS['Game']['Characters']['Tiger'],this['isLocked']=!0x0,this['scoreRequest']=0x46):0x9==this['midID']?(this['characterLeft']=this['characters']['kawaiitig'],this['characterMid']=this['characters']['kawaiishark'],this['characterRight']=this['characters']['kawaiircat'],this['charName']=_STRINGS['Game']['Characters']['Shark'],this['isLocked']=!0x0,this['scoreRequest']=0x50):0xa==this['midID']?(this['characterLeft']=this['characters']['kawaiishark'],this['characterMid']=this['characters']['kawaiircat'],this['characterRight']=this['characters']['kawaiipanda'],this['charName']=_STRINGS['Game']['Characters']['Rainbow\x20Cat'],this['isLocked']=!0x0,this['scoreRequest']=0x5a):0xb==this['midID']?(this['characterLeft']=this['characters']['kawaiircat'],this['characterMid']=this['characters']['kawaiipanda'],this['characterRight']=this['characters']['kawaiimons'],this['charName']=_STRINGS['Game']['Characters']['Panda'],this['isLocked']=!0x0,this['scoreRequest']=0x64):0xc==this['midID']?(this['characterLeft']=this['characters']['kawaiipanda'],this['characterMid']=this['characters']['kawaiimons'],this['characterRight']=this['characters']['kawaiilion'],this['charName']=_STRINGS['Game']['Characters']['Monster'],this['isLocked']=!0x0,this['scoreRequest']=0x6e):0xd==this['midID']?(this['characterLeft']=this['characters']['kawaiimons'],this['characterMid']=this['characters']['kawaiilion'],this['characterRight']=this['characters']['kawaiigozi'],this['charName']=_STRINGS['Game']['Characters']['Lion'],this['isLocked']=!0x0,this['scoreRequest']=0x78):0xe==this['midID']?(this['characterLeft']=this['characters']['kawaiilion'],this['characterMid']=this['characters']['kawaiigozi'],this['characterRight']=this['characters']['kawaiigoat'],this['charName']=_STRINGS['Game']['Characters']['Godzilla'],this['isLocked']=!0x0,this['scoreRequest']=0x82):0xf==this['midID']?(this['characterLeft']=this['characters']['kawaiigozi'],this['characterMid']=this['characters']['kawaiigoat'],this['characterRight']=this['characters']['kawaiighost'],this['charName']=_STRINGS['Game']['Characters']['Goat'],this['isLocked']=!0x0,this['scoreRequest']=0x8c):0x10==this['midID']?(this['characterLeft']=this['characters']['kawaiigoat'],this['characterMid']=this['characters']['kawaiighost'],this['characterRight']=this['characters']['kawaiiegg'],this['charName']=_STRINGS['Game']['Characters']['Ghost'],this['isLocked']=!0x0,this['scoreRequest']=0x96):0x11==this['midID']?(this['characterLeft']=this['characters']['kawaiighost'],this['characterMid']=this['characters']['kawaiiegg'],this['characterRight']=this['characters']['kawaiidolp'],this['charName']=_STRINGS['Game']['Characters']['Egg'],this['isLocked']=!0x0,this['scoreRequest']=0xa0):0x12==this['midID']?(this['characterLeft']=this['characters']['kawaiiegg'],this['characterMid']=this['characters']['kawaiidolp'],this['characterRight']=this['characters']['kawaiidino'],this['charName']=_STRINGS['Game']['Characters']['Dolphin'],this['isLocked']=!0x0,this['scoreRequest']=0xaa):0x13==this['midID']?(this['characterLeft']=this['characters']['kawaiidolp'],this['characterMid']=this['characters']['kawaiidino'],this['characterRight']=this['characters']['kawaiicow'],this['charName']=_STRINGS['Game']['Characters']['Dinosour'],this['isLocked']=!0x0,this['scoreRequest']=0xb4):0x14==this['midID']&&(this['characterLeft']=this['characters']['kawaiidino'],this['characterMid']=this['characters']['kawaiicow'],this['characterRight']=this['characters']['kawaii'],this['charName']=_STRINGS['Game']['Characters']['Cow'],this['isLocked']=!0x0,this['scoreRequest']=0xbe);
ig['game']['highestScore']>=this['scoreRequest']&&(this['isLocked']=!0x1);

},'draw':function(){
this['parent']();
var _0x1eed1a=ig['system']['context'];
_0x1eed1a['drawImage'](this['platformLeft']['data'],0.175*ig['system']['width']-0.8*this['platformLeft']['width']/0x2,0.49*ig['system']['height']-0.8*this['platformLeft']['height']/0x2,0.8*this['platformLeft']['width'],0.8*this['platformLeft']['height']);
_0x1eed1a['drawImage'](this['characterLeft']['data'],0.175*ig['system']['width']-0x1*this['characterLeft']['width']/0x2,0.46*ig['system']['height']-0x1*this['characterLeft']['height']/0x2,0x1*this['characterLeft']['width'],0x1*this['characterLeft']['height']);
_0x1eed1a['drawImage'](this['platformMid']['data'],0.5*ig['system']['width']-1.25*this['platformMid']['width']/0x2,0.51*ig['system']['height']-1.25*this['platformMid']['height']/0x2,1.25*this['platformMid']['width'],1.25*this['platformMid']['height']);
_0x1eed1a['drawImage'](this['characterMid']['data'],0.5*ig['system']['width']-1.75*this['characterMid']['width']/0x2,0.455*ig['system']['height']-1.75*this['characterMid']['height']/0x2,1.75*this['characterMid']['width'],1.75*this['characterMid']['height']);
_0x1eed1a['drawImage'](this['platformRight']['data'],0.825*ig['system']['width']-0.8*this['platformLeft']['width']/0x2,0.49*ig['system']['height']-0.8*this['platformLeft']['height']/0x2,0.8*this['platformRight']['width'],0.8*this['platformRight']['height']);
_0x1eed1a['drawImage'](this['characterRight']['data'],0.825*ig['system']['width']-0x1*this['characterRight']['width']/0x2,0.46*ig['system']['height']-0x1*this['characterRight']['height']/0x2,0x1*this['characterRight']['width'],0x1*this['characterRight']['height']);
_0x1eed1a['drawImage'](this['frame']['data'],0.5*ig['system']['width']-0x2*this['frame']['width']/0x2,0.6*ig['system']['height']-1.3*this['frame']['height']/0x2,0x2*this['frame']['width'],1.3*this['frame']['height']);
_0x1eed1a['font']='35px\x20FredokaOne';
_0x1eed1a['fillStyle']='white';
_0x1eed1a['textBaseline']='middle';
_0x1eed1a['textAlign']='center';
_0x1eed1a['fillText'](this['charName'],0.5*ig['system']['width'],0.6*ig['system']['height']);
this['isLocked']?(_0x1eed1a['fillText'](this['scoreRequest'],0.56*ig['system']['width'],0.755*ig['system']['height']),_0x1eed1a['drawImage'](this['lock']['data'],0.625*ig['system']['width']-this['lock']['width']/0x2,0.375*ig['system']['height']-this['lock']['height']/0x2,this['lock']['width'],this['lock']['height'])):_0x1eed1a['fillText'](_STRINGS['Game']['Select'],0.5*ig['system']['width'],0.755*ig['system']['height']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.common.gameover')['requires']('impact.entity','game.entities.ingame.characters','game.entities.buttons.button-backfrompause','game.entities.background.bg')['defines'](function(){
EntityGameOver=ig['Entity']['extend']({
'zIndex':0x64,'timer':new ig['Timer'](),'invTimer':new ig['Timer'](),'scores':{
'normal':new ig['Image']('media/graphics/game/ui/in-game/highestscore.png'),'panel':new ig['Image']('media/graphics/game/ui/settings/panel.png')
},'score':null,'panel':null,'init':function(_0x1dd4aa,_0x1603d1,_0x4aef94){
this['parent'](_0x1dd4aa,_0x1603d1,_0x4aef94);
ig['game']['gameover']=this;
this['score']=this['scores']['normal'];
this['panel']=this['scores']['panel'];
ig['game']['score']>=ig['game']['highestScore']&&(ig['game']['highestScore']=ig['game']['score'],ig['game']['sessionData']['highscore']=ig['game']['highestScore'],ig['game']['saveAll']());
ig['global']['wm']||ig['game']['spawnEntity'](EntityBackGround,0x0,0x0);

},'update':function(){
this['parent']();
0x0==ig['game']['getEntitiesByType'](EntityButtonBacktoMain)['length']&&ig['game']['spawnEntity'](EntityButtonBacktoMain,ig['system']['width']/0x2-0x2d,0.75*ig['system']['height']-0x2d);

},'draw':function(){
this['parent']();
ig['global']['wm']||(this['panel']['draw'](ig['system']['width']/0x2-this['panel']['width']/0x2,ig['system']['height']/0x2-this['panel']['height']/0x2),ig['system']['context']['font']='50px\x20FredokaOne',ig['system']['context']['textBaseline']='middle',ig['system']['context']['fillStyle']='white',ig['system']['context']['textAlign']='center',ig['system']['context']['fillText']('Game\x20Over',ig['system']['width']/0x2,ig['system']['height']/0x2-0x3c),ig['system']['context']['font']='35px\x20FredokaOne',ig['system']['context']['textAlign']='right',ig['system']['context']['fillText'](ig['game']['score'],ig['system']['width']/0x2+0x96,ig['system']['height']/0x2),this['score']['draw'](ig['system']['width']/0x2-0x14,ig['system']['height']/0x2+0x1e),ig['system']['context']['fillStyle']='yellow',ig['system']['context']['fillText'](ig['game']['highestScore'],ig['system']['width']/0x2+0x96,ig['system']['height']/0x2+0x34),ig['system']['context']['font']='25px\x20FredokaOne',ig['system']['context']['textAlign']='left',ig['system']['context']['fillStyle']='white',ig['system']['context']['fillText']('Score',ig['system']['width']/0x2-0x96,ig['system']['height']/0x2),ig['system']['context']['fillStyle']='yellow',ig['system']['context']['fillText']('Highscore',ig['system']['width']/0x2-0x96,ig['system']['height']/0x2+0x34));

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
ig['module']('game.entities.buttons.button-sound')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSound=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/button_setting.png',0x59,0x59),'zIndex':0x2711,'size':{
'x':0x59,'y':0x59
},'mutetest':!0x1,'name':'soundtest','init':function(_0x35381a,_0x5dec17,_0x46ac1a){
this['parent'](_0x35381a,_0x5dec17,_0x46ac1a);

},'draw':function(){
this['parent']();
ig['system']['context']['fillRect'](this['pos']['x'],this['pos']['y'],0x59,0x59);

},'clicked':function(){
console['log']('pressed');
this['mutetest']?(console['log']('unmute'),ig['soundHandler']['unmuteAll'](!0x0),this['mutetest']=!0x1):(console['log']('mute'),ig['soundHandler']['muteAll'](!0x0),this['mutetest']=!0x0);

},'clicking':function(){

},'released':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.main-menu')['requires']('impact.image','game.entities.common.main-menu','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.buttons.button-sound')['defines'](function(){
LevelMainMenu={
'entities':[{
'type':'EntityMainMenu','x':0x20c,'y':0x108
},{
'type':'EntityPointer','x':0x1bc,'y':0xc0
}],'layer':[{
'name':'background','width':0x9,'height':0x10,'linkWithCollision':!0x1,'visible':0x1,'tilesetName':'media/graphics/backgrounds/mobile/background.png','repeat':!0x1,'preRender':!0x0,'distance':'1','tilesize':0x3c,'foreground':!0x1,'data':[[0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9],[0xa,0xb,0xc,0xd,0xe,0xf,0x10,0x11,0x12],[0x13,0x14,0x15,0x16,0x17,0x18,0x19,0x1a,0x1b],[0x1c,0x1d,0x1e,0x1f,0x20,0x21,0x22,0x23,0x24],[0x25,0x26,0x27,0x28,0x29,0x2a,0x2b,0x2c,0x2d],[0x2e,0x2f,0x30,0x31,0x32,0x33,0x34,0x35,0x36],[0x37,0x38,0x39,0x3a,0x3b,0x3c,0x3d,0x3e,0x3f],[0x40,0x41,0x42,0x43,0x44,0x45,0x46,0x47,0x48],[0x49,0x4a,0x4b,0x4c,0x4d,0x4e,0x4f,0x50,0x51],[0x52,0x53,0x54,0x55,0x56,0x57,0x58,0x59,0x5a],[0x5b,0x5c,0x5d,0x5e,0x5f,0x60,0x61,0x62,0x63],[0x64,0x65,0x66,0x67,0x68,0x69,0x6a,0x6b,0x6c],[0x6d,0x6e,0x6f,0x70,0x71,0x72,0x73,0x74,0x75],[0x76,0x77,0x78,0x79,0x7a,0x7b,0x7c,0x7d,0x7e],[0x7f,0x80,0x81,0x82,0x83,0x84,0x85,0x86,0x87],[0x88,0x89,0x8a,0x8b,0x8c,0x8d,0x8e,0x8f,0x90]]
}]
};
LevelMainMenuResources=[new ig['Image']('media/graphics/backgrounds/mobile/background.png')];

});
ig['baked']=!0x0;
ig['module']('game.levels.mobile-menu')['requires']('impact.image','game.entities.common.main-menu','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.buttons.button-sound')['defines'](function(){
LevelMobileMenu={
'entities':[{
'type':'EntityMainMenu','x':0x20c,'y':0x108
},{
'type':'EntityPointer','x':0x1bc,'y':0xc0
}],'layer':[{
'name':'background','width':0x9,'height':0x10,'linkWithCollision':!0x1,'visible':0x1,'tilesetName':'media/graphics/backgrounds/mobile/background.png','repeat':!0x1,'preRender':!0x0,'distance':'1','tilesize':0x3c,'foreground':!0x1,'data':[[0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9],[0xa,0xb,0xc,0xd,0xe,0xf,0x10,0x11,0x12],[0x13,0x14,0x15,0x16,0x17,0x18,0x19,0x1a,0x1b],[0x1c,0x1d,0x1e,0x1f,0x20,0x21,0x22,0x23,0x24],[0x25,0x26,0x27,0x28,0x29,0x2a,0x2b,0x2c,0x2d],[0x2e,0x2f,0x30,0x31,0x32,0x33,0x34,0x35,0x36],[0x37,0x38,0x39,0x3a,0x3b,0x3c,0x3d,0x3e,0x3f],[0x40,0x41,0x42,0x43,0x44,0x45,0x46,0x47,0x48],[0x49,0x4a,0x4b,0x4c,0x4d,0x4e,0x4f,0x50,0x51],[0x52,0x53,0x54,0x55,0x56,0x57,0x58,0x59,0x5a],[0x5b,0x5c,0x5d,0x5e,0x5f,0x60,0x61,0x62,0x63],[0x64,0x65,0x66,0x67,0x68,0x69,0x6a,0x6b,0x6c],[0x6d,0x6e,0x6f,0x70,0x71,0x72,0x73,0x74,0x75],[0x76,0x77,0x78,0x79,0x7a,0x7b,0x7c,0x7d,0x7e],[0x7f,0x80,0x81,0x82,0x83,0x84,0x85,0x86,0x87],[0x88,0x89,0x8a,0x8b,0x8c,0x8d,0x8e,0x8f,0x90]]
}]
};
LevelMobileMenuResources=[new ig['Image']('media/graphics/backgrounds/mobile/background.png')];

});
ig['baked']=!0x0;
ig['module']('game.levels.setting-menu')['requires']('impact.image','game.entities.common.main-menu','game.entities.pointer')['defines'](function(){
LevelSetting={
'entities':[{
'type':'EntitySettingMenu','x':0x20c,'y':0x108
},{
'type':'EntityPointer','x':0x1bc,'y':0xc0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.levels.character-menu')['requires']('impact.image','game.entities.common.main-menu','game.entities.pointer')['defines'](function(){
LevelCharacter={
'entities':[{
'type':'EntityCharacterMenu','x':0x20c,'y':0x108
},{
'type':'EntityPointer','x':0x1bc,'y':0xc0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.levels.gameover')['requires']('impact.image','game.entities.common.main-menu','game.entities.pointer')['defines'](function(){
LevelGameOver={
'entities':[{
'type':'EntityGameOver','x':0x20c,'y':0x108
},{
'type':'EntityPointer','x':0x1bc,'y':0xc0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.entities.game.btn','game.entities.background.bg','game.entities.ingame.characters','game.entities.ingame.platform','game.entities.ingame.normal-platform','game.entities.ingame.setplatform','game.entities.settings-control','game.entities.common.main-menu','game.entities.common.setting-menu','game.entities.common.character-menu','game.entities.common.gameover','game.entities.common.setting-menu','game.levels.opening','game.levels.main-menu','game.levels.mobile-menu','game.levels.setting-menu','game.levels.character-menu','game.levels.gameover')['defines'](function(){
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
'name':'Kawaii-Jump','version':'1.0','sessionData':{

},'io':null,'paused':![],'charid':0x1,'tweens':null,'isGameStart':![],'score':0x0,'highestScore':0x0,'init':function(){
this['tweens']=new ig['TweensHandler']();
this['setupMarketJsGameCenter']();
this['io']=new IoManager();
this['setupUrlParams']=new ig['UrlParameters']();
this['removeLoadingWheel']();
this['setupStorageManager']();
this['finalize']();
this['highestScore']=ig['game']['sessionData']['highscore'];
ig['input']['bind'](ig['KEY']['LEFT_ARROW'],'jumpleft');
ig['input']['bind'](ig['KEY']['RIGHT_ARROW'],'jumpright');
ig['input']['bind'](ig['KEY']['SPACE'],'space');
ig['input']['bind'](ig['KEY']['MOUSE1'],'click');

},'initData':function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'highscore':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x44d333=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x44d333,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x44d333);

}else{
console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
}
},'finalize':function(){
if(ig['ua']['mobile']){
var _0x21e0fe=ig['domHandler']['getElementById']('#play');
ig['domHandler']['attr'](_0x21e0fe,'onclick','ig.soundHandler.sfxPlayer.play(\x22staticSound\x22);
ig.game.splashClick();
');
ig['domHandler']['show'](_0x21e0fe);

}else{
this['start']();

}ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x278d75){
console['log'](_0x278d75);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
if(!this['isGameStart']){
if(ig['ua']['mobile']){
this['director']=new ig['Director'](this,[LevelOpening,LevelMainMenu,LevelSetting,LevelCharacter,LevelGameOver]);

}else{
this['director']=new ig['Director'](this,[LevelOpening,LevelMainMenu,LevelSetting,LevelCharacter,LevelGameOver]);

}
}if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x421577){
console['log'](_0x421577);
console['log']('Loading\x20original\x20levels\x20...');
this['director']['loadLevel'](this['director']['currentLevel']);

}
}else{
this['director']['loadLevel'](this['director']['currentLevel']);

}if(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['spawnEntity'](EntityPointerSelector,0x32,0x32);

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
ig['soundHandler']['bgmPlayer']['stop']();
ig['apiHandler']['run']('MJSEnd');

},'resetGameStage':function(){
this['score']=0x0;
this['isGameStart']=![];

},'resetPlayerStats':function(){
ig['log']('resetting\x20player\x20stats\x20...');
this['playerStats']={
'id':this['playerStats']?this['playerStats']['id']:null
};

},'splashClick':function(){
var _0x33679a=ig['domHandler']['getElementById']('#play');
ig['domHandler']['hide'](_0x33679a);
ig['apiHandler']['run']('MJSFooter');
ig['apiHandler']['run']('MJSHeader');
ig['game']['start']();

},'pauseGame':function(){
ig['system']['stopRunLoop']['call'](ig['system']);
ig['game']['tweens']['onSystemPause']();
console['log']('Game\x20Paused');

},'resumeGame':function(){
ig['system']['startRunLoop']['call'](ig['system']);
ig['game']['tweens']['onSystemResume']();
console['log']('Game\x20Resumed');

},'showOverlay':function(_0x2c3e67){
for(i=0x0;
i<_0x2c3e67['length'];
i++){
if($('#'+_0x2c3e67[i]))$('#'+_0x2c3e67[i])['show']();
if(document['getElementById'](_0x2c3e67[i]))document['getElementById'](_0x2c3e67[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x720664){
for(i=0x0;
i<_0x720664['length'];
i++){
if($('#'+_0x720664[i]))$('#'+_0x720664[i])['hide']();
if(document['getElementById'](_0x720664[i]))document['getElementById'](_0x720664[i])['style']['visibility']='hidden';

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
for(var _0x96f234=0x0;
_0x96f234<this['entities']['length'];
_0x96f234++){
if(this['entities'][_0x96f234]['ignorePause']){
this['entities'][_0x96f234]['update']();

}
}
},'checkWhilePaused':function(){
var _0x131d0b={

};
for(var _0x4bcb18=0x0;
_0x4bcb18<this['entities']['length'];
_0x4bcb18++){
var _0xe68cfd=this['entities'][_0x4bcb18];
if(_0xe68cfd['ignorePause']){
if(_0xe68cfd['type']==ig['Entity']['TYPE']['NONE']&&_0xe68cfd['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0xe68cfd['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x7371c={

},_0x59fce3=Math['floor'](_0xe68cfd['pos']['x']/this['cellSize']),_0x1720ec=Math['floor'](_0xe68cfd['pos']['y']/this['cellSize']),_0xbd1f69=Math['floor']((_0xe68cfd['pos']['x']+_0xe68cfd['size']['x'])/this['cellSize'])+0x1,_0x2e1fb8=Math['floor']((_0xe68cfd['pos']['y']+_0xe68cfd['size']['y'])/this['cellSize'])+0x1;
for(var _0x369de7=_0x59fce3;
_0x369de7<_0xbd1f69;
_0x369de7++){
for(var _0x13f076=_0x1720ec;
_0x13f076<_0x2e1fb8;
_0x13f076++){
if(!_0x131d0b[_0x369de7]){
_0x131d0b[_0x369de7]={

};
_0x131d0b[_0x369de7][_0x13f076]=[_0xe68cfd];

}else if(!_0x131d0b[_0x369de7][_0x13f076]){
_0x131d0b[_0x369de7][_0x13f076]=[_0xe68cfd];

}else{
var _0x24e543=_0x131d0b[_0x369de7][_0x13f076];
for(var _0x36e513=0x0;
_0x36e513<_0x24e543['length'];
_0x36e513++){
if(_0xe68cfd['touches'](_0x24e543[_0x36e513])&&!_0x7371c[_0x24e543[_0x36e513]['id']]){
_0x7371c[_0x24e543[_0x36e513]['id']]=!![];
ig['Entity']['checkPair'](_0xe68cfd,_0x24e543[_0x36e513]);

}
}_0x24e543['push'](_0xe68cfd);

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
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['__$']+_['$___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x33ef8d,_0x5be880,_0x1a2788){
var _0x375e5a=_0x33ef8d['canvas'];
_0x33ef8d['clearRect'](0x0,0x0,_0x5be880,_0x1a2788);
_0x375e5a['style']['display']='none';
_0x375e5a['offsetHeight'];
_0x375e5a['style']['display']='inherit';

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
},'debugCL':function(_0x42cd1e){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x42cd1e);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x42cd1e);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x42cd1e);

}this['debugLine']++;

}console['log'](_0x42cd1e);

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
var _0x43f660=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x43f660,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x43f660,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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

