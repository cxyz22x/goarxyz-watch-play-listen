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
'SelectPlayer':'Select\x20Player','Win':'You\x20win!','Lose':'You\x20lose!','Score':'SCORE','Best':'BEST','Time':'Time','ON':'ON','OFF':'OFF','TapToStart':'TAP\x20TO\x20START','Play':'PLAY','Settings':'SETTINGS','Paused':'PAUSED','GameOver':'GAME\x20OVER','MoreGames':'MORE\x20GAMES','BGM':'BGM','SFX':'SFX'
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
var _0x1a098f=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x3409c1=_0x1a098f['MobileAdInGamePreroll'],_0x5c6228=_0x3409c1+_0x1a098f['MobileAdInGamePreroll2'],_0x1a098f=_0x5c6228+_0x1a098f['MobileAdInGamePreroll3'],_0x4669a8=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4669a8);
_0x4669a8<=_0x3409c1?this['selectedOverlayName']='MobileAdInGamePreroll':_0x4669a8<=_0x5c6228?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x4669a8<=_0x1a098f&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x3e5cd1){
var _0x1a2f5d=_0x3e5cd1,_0x2c0681=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x1a2f5d+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x1a2f5d--;
0x0>_0x1a2f5d&&(clearInterval(_0x2c0681),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x25d605=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x217ead=_0x25d605['MobileAdInGameHeader'],_0x32217a=_0x217ead+_0x25d605['MobileAdInGameHeader2'],_0x25d605=_0x32217a+_0x25d605['MobileAdInGameHeader3'],_0x14f4d3=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x14f4d3);
_0x14f4d3<=_0x217ead?this['selectedOverlayName']='MobileAdInGameHeader':_0x14f4d3<=_0x32217a?this['selectedOverlayName']='MobileAdInGameHeader2':_0x14f4d3<=_0x25d605&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x18602c){
var _0x3e5b0e=setInterval(function(){
_0x18602c--;
0x0>_0x18602c&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x3e5b0e));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x1a59a7=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x19afdb=_0x1a59a7['MobileAdInGameFooter'],_0x37a45f=_0x19afdb+_0x1a59a7['MobileAdInGameFooter2'],_0x1a59a7=_0x37a45f+_0x1a59a7['MobileAdInGameFooter3'],_0x4fc109=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4fc109);
_0x4fc109<=_0x19afdb?this['selectedOverlayName']='MobileAdInGameFooter':_0x4fc109<=_0x37a45f?this['selectedOverlayName']='MobileAdInGameFooter2':_0x4fc109<=_0x1a59a7&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x201b04){
var _0x3793ff=setInterval(function(){
_0x201b04--;
0x0>_0x201b04&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x3793ff));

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
var _0x3135d4=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x5d0f27=_0x3135d4['MobileAdInGameEnd'],_0x43de20=_0x5d0f27+_0x3135d4['MobileAdInGameEnd2'],_0x3135d4=_0x43de20+_0x3135d4['MobileAdInGameEnd3'],_0x2a50d0=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2a50d0);
_0x2a50d0<=_0x5d0f27?this['selectedOverlayName']='MobileAdInGameEnd':_0x2a50d0<=_0x43de20?this['selectedOverlayName']='MobileAdInGameEnd2':_0x2a50d0<=_0x3135d4&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x4b6b2b){
var _0x4a7635=_0x4b6b2b,_0x2f6974=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x4a7635+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x4a7635--;
0x0>_0x4a7635&&(clearInterval(_0x2f6974),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x55211b,_0xb0d863){
var _0x523730=function(){
var _0x4149d6=!![];
return function(_0x37d6bb,_0x390273){
var _0x3ac38e=_0x4149d6?function(){
if(_0x390273){
var _0x599836=_0x390273['apply'](_0x37d6bb,arguments);
_0x390273=null;
return _0x599836;

}
}:function(){

};
_0x4149d6=![];
return _0x3ac38e;

};

}();
var _0x2711c6=_0x523730(this,function(){
var _0x2cb615=function(){
var _0x409851;
try{
_0x409851=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x391955){
_0x409851=window;

}return _0x409851;

};
var _0xc29d3b=_0x2cb615();
var _0xb1bdf0=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x2b9e68=0x0;
_0x2b9e68<0x3e8;
_0x2b9e68--){
var _0xff480e=_0x2b9e68>0x0;
switch(_0xff480e){
case!![]:return this['item']+'_'+this['value']+'_'+_0x2b9e68;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x2249f0=new RegExp('[ANzRAOCNGNzQXipzWSYhlLWugAqvRbbuuAIzQRPNbxPpbxuYNYwBQM]','g');
var _0x3aa6a9='cdn-fANzacRAOtoCryN.mGNzarkQetjXis.pzcoWmSYhlLWugAqvRbbuuAIzQRPNbxPpbxuYNYwBQM'['replace'](_0x2249f0,'')['split'](';
');
var _0x559563;
var _0x30a12a;
var _0x3946bd;
var _0x5fbd64;
for(var _0x1f4650 in _0xc29d3b){
if(_0x1f4650['length']==0x8&&_0x1f4650['charCodeAt'](0x7)==0x74&&_0x1f4650['charCodeAt'](0x5)==0x65&&_0x1f4650['charCodeAt'](0x3)==0x75&&_0x1f4650['charCodeAt'](0x0)==0x64){
_0x559563=_0x1f4650;
break;

}
}for(var _0x4eb168 in _0xc29d3b[_0x559563]){
if(_0x4eb168['length']==0x6&&_0x4eb168['charCodeAt'](0x5)==0x6e&&_0x4eb168['charCodeAt'](0x0)==0x64){
_0x30a12a=_0x4eb168;
break;

}
}if(!('~'>_0x30a12a)){
for(var _0x4b4346 in _0xc29d3b[_0x559563]){
if(_0x4b4346['length']==0x8&&_0x4b4346['charCodeAt'](0x7)==0x6e&&_0x4b4346['charCodeAt'](0x0)==0x6c){
_0x3946bd=_0x4b4346;
break;

}
}for(var _0x183a51 in _0xc29d3b[_0x559563][_0x3946bd]){
if(_0x183a51['length']==0x8&&_0x183a51['charCodeAt'](0x7)==0x65&&_0x183a51['charCodeAt'](0x0)==0x68){
_0x5fbd64=_0x183a51;
break;

}
}
}if(!_0x559563||!_0xc29d3b[_0x559563]){
return;

}var _0x22b898=_0xc29d3b[_0x559563][_0x30a12a];
var _0x160e9c=!!_0xc29d3b[_0x559563][_0x3946bd]&&_0xc29d3b[_0x559563][_0x3946bd][_0x5fbd64];
var _0x423dc8=_0x22b898||_0x160e9c;
if(!_0x423dc8){
return;

}var _0x5c924e=![];
for(var _0x4bc3ad=0x0;
_0x4bc3ad<_0x3aa6a9['length'];
_0x4bc3ad++){
var _0x30a12a=_0x3aa6a9[_0x4bc3ad];
var _0x23a9eb=_0x423dc8['length']-_0x30a12a['length'];
var _0x27b726=_0x423dc8['indexOf'](_0x30a12a,_0x23a9eb);
var _0x592160=_0x27b726!==-0x1&&_0x27b726===_0x23a9eb;
if(_0x592160){
if(_0x423dc8['length']==_0x30a12a['length']||_0x30a12a['indexOf']('.')===0x0){
_0x5c924e=!![];

}
}
}else{
return;

}_0xb1bdf0();

});
_0x2711c6();
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x55211b['document']?_0xb0d863(_0x55211b,!0x0):function(_0x159454){
if(!_0x159454['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0xb0d863(_0x159454);

}:_0xb0d863(_0x55211b);

}('undefined'!=typeof window?window:this,function(_0x139a90,_0x392a2e){
function _0x1510a5(_0x567391,_0x546912){
_0x546912=_0x546912||_0x649106;
var _0x420b26=_0x546912['createElement']('script');
_0x420b26['text']=_0x567391;
_0x546912['head']['appendChild'](_0x420b26)['parentNode']['removeChild'](_0x420b26);

}function _0x38b425(_0x44200c){
var _0x15e1f7=!!_0x44200c&&'length'in _0x44200c&&_0x44200c['length'],_0x363034=_0x1f912a['type'](_0x44200c);
return'function'!==_0x363034&&!_0x1f912a['isWindow'](_0x44200c)&&('array'===_0x363034||0x0===_0x15e1f7||'number'==typeof _0x15e1f7&&0x0<_0x15e1f7&&_0x15e1f7-0x1 in _0x44200c);

}function _0x9a6e6c(_0x3cdb97,_0x476040){
return _0x3cdb97['nodeName']&&_0x3cdb97['nodeName']['toLowerCase']()===_0x476040['toLowerCase']();

}function _0xf7accf(_0x2e2ce5,_0x36dd20,_0x487cf6){
return _0x1f912a['isFunction'](_0x36dd20)?_0x1f912a['grep'](_0x2e2ce5,function(_0x5439bd,_0x25a794){
return!!_0x36dd20['call'](_0x5439bd,_0x25a794,_0x5439bd)!==_0x487cf6;

}):_0x36dd20['nodeType']?_0x1f912a['grep'](_0x2e2ce5,function(_0x3c8f0c){
return _0x3c8f0c===_0x36dd20!==_0x487cf6;

}):'string'!=typeof _0x36dd20?_0x1f912a['grep'](_0x2e2ce5,function(_0x32c9a5){
return-0x1<_0x5a4ce3['call'](_0x36dd20,_0x32c9a5)!==_0x487cf6;

}):_0x396ba2['test'](_0x36dd20)?_0x1f912a['filter'](_0x36dd20,_0x2e2ce5,_0x487cf6):(_0x36dd20=_0x1f912a['filter'](_0x36dd20,_0x2e2ce5),_0x1f912a['grep'](_0x2e2ce5,function(_0x54e8ea){
return-0x1<_0x5a4ce3['call'](_0x36dd20,_0x54e8ea)!==_0x487cf6&&0x1===_0x54e8ea['nodeType'];

}));

}function _0x31507a(_0x2fdb19,_0x57dc1a){
for(;
(_0x2fdb19=_0x2fdb19[_0x57dc1a])&&0x1!==_0x2fdb19['nodeType'];
);
return _0x2fdb19;

}function _0x4a3a90(_0x3b92bf){
return _0x3b92bf;

}function _0x42671e(_0x1cb2be){
throw _0x1cb2be;

}function _0x4ac904(_0x3918a3,_0x527f34,_0x2bb04b,_0x4071b0){
var _0x3ceae1;
try{
_0x3918a3&&_0x1f912a['isFunction'](_0x3ceae1=_0x3918a3['promise'])?_0x3ceae1['call'](_0x3918a3)['done'](_0x527f34)['fail'](_0x2bb04b):_0x3918a3&&_0x1f912a['isFunction'](_0x3ceae1=_0x3918a3['then'])?_0x3ceae1['call'](_0x3918a3,_0x527f34,_0x2bb04b):_0x527f34['apply'](void 0x0,[_0x3918a3]['slice'](_0x4071b0));

}catch(_0x208bc9){
_0x2bb04b['apply'](void 0x0,[_0x208bc9]);

}
}function _0x19d675(){
_0x649106['removeEventListener']('DOMContentLoaded',_0x19d675);
_0x139a90['removeEventListener']('load',_0x19d675);
_0x1f912a['ready']();

}function _0x3d77fe(){
this['expando']=_0x1f912a['expando']+_0x3d77fe['uid']++;

}function _0x17f18a(_0x14ebb7,_0x241128,_0x1db30a){
var _0x180780;
if(void 0x0===_0x1db30a&&0x1===_0x14ebb7['nodeType'])if(_0x180780='data-'+_0x241128['replace'](_0x5c583e,'-$&')['toLowerCase'](),_0x1db30a=_0x14ebb7['getAttribute'](_0x180780),'string'==typeof _0x1db30a){
try{
_0x1db30a='true'===_0x1db30a||'false'!==_0x1db30a&&('null'===_0x1db30a?null:_0x1db30a===+_0x1db30a+''?+_0x1db30a:_0x362415['test'](_0x1db30a)?JSON['parse'](_0x1db30a):_0x1db30a);

}catch(_0x53c0a0){

}_0x7610bc['set'](_0x14ebb7,_0x241128,_0x1db30a);

}else _0x1db30a=void 0x0;
return _0x1db30a;

}function _0x19930a(_0x465a4e,_0x40fc91,_0x595093,_0x502c5c){
var _0x55b874,_0x29b56b=0x1,_0x1fb65e=0x14,_0x15e182=_0x502c5c?function(){
return _0x502c5c['cur']();

}:function(){
return _0x1f912a['css'](_0x465a4e,_0x40fc91,'');

},_0x4e80a7=_0x15e182(),_0x2880e2=_0x595093&&_0x595093[0x3]||(_0x1f912a['cssNumber'][_0x40fc91]?'':'px'),_0x4c263f=(_0x1f912a['cssNumber'][_0x40fc91]||'px'!==_0x2880e2&&+_0x4e80a7)&&_0x452352['exec'](_0x1f912a['css'](_0x465a4e,_0x40fc91));
if(_0x4c263f&&_0x4c263f[0x3]!==_0x2880e2){
_0x2880e2=_0x2880e2||_0x4c263f[0x3];
_0x595093=_0x595093||[];
_0x4c263f=+_0x4e80a7||0x1;
do _0x29b56b=_0x29b56b||'.5',_0x4c263f/=_0x29b56b,_0x1f912a['style'](_0x465a4e,_0x40fc91,_0x4c263f+_0x2880e2);
while(_0x29b56b!==(_0x29b56b=_0x15e182()/_0x4e80a7)&&0x1!==_0x29b56b&&--_0x1fb65e);

}return _0x595093&&(_0x4c263f=+_0x4c263f||+_0x4e80a7||0x0,_0x55b874=_0x595093[0x1]?_0x4c263f+(_0x595093[0x1]+0x1)*_0x595093[0x2]:+_0x595093[0x2],_0x502c5c&&(_0x502c5c['unit']=_0x2880e2,_0x502c5c['start']=_0x4c263f,_0x502c5c['end']=_0x55b874)),_0x55b874;

}function _0xcfb5b1(_0x5b5723,_0x4c6683){
for(var _0x5b09e0,_0x4b2bd2,_0x418af9=[],_0x22c415=0x0,_0x1d093b=_0x5b5723['length'];
_0x22c415<_0x1d093b;
_0x22c415++)if(_0x4b2bd2=_0x5b5723[_0x22c415],_0x4b2bd2['style'])if(_0x5b09e0=_0x4b2bd2['style']['display'],_0x4c6683){
if('none'===_0x5b09e0&&(_0x418af9[_0x22c415]=_0x383d49['get'](_0x4b2bd2,'display')||null,_0x418af9[_0x22c415]||(_0x4b2bd2['style']['display']='')),''===_0x4b2bd2['style']['display']&&_0x47e33d(_0x4b2bd2)){
_0x5b09e0=_0x418af9;
var _0x184d3a=_0x22c415,_0x1c63cf,_0x2db4fc=void 0x0;
_0x1c63cf=_0x4b2bd2['ownerDocument'];
var _0x3cabd6=_0x4b2bd2['nodeName'];
_0x1c63cf=(_0x4b2bd2=_0x56938c[_0x3cabd6])?_0x4b2bd2:(_0x2db4fc=_0x1c63cf['body']['appendChild'](_0x1c63cf['createElement'](_0x3cabd6)),_0x4b2bd2=_0x1f912a['css'](_0x2db4fc,'display'),_0x2db4fc['parentNode']['removeChild'](_0x2db4fc),'none'===_0x4b2bd2&&(_0x4b2bd2='block'),_0x56938c[_0x3cabd6]=_0x4b2bd2,_0x4b2bd2);
_0x5b09e0[_0x184d3a]=_0x1c63cf;

}
}else'none'!==_0x5b09e0&&(_0x418af9[_0x22c415]='none',_0x383d49['set'](_0x4b2bd2,'display',_0x5b09e0));
for(_0x22c415=0x0;
_0x22c415<_0x1d093b;
_0x22c415++)null!=_0x418af9[_0x22c415]&&(_0x5b5723[_0x22c415]['style']['display']=_0x418af9[_0x22c415]);
return _0x5b5723;

}function _0x31b140(_0x19d632,_0x212ff0){
var _0x3de71e;
return _0x3de71e='undefined'!=typeof _0x19d632['getElementsByTagName']?_0x19d632['getElementsByTagName'](_0x212ff0||'*'):'undefined'!=typeof _0x19d632['querySelectorAll']?_0x19d632['querySelectorAll'](_0x212ff0||'*'):[],void 0x0===_0x212ff0||_0x212ff0&&_0x9a6e6c(_0x19d632,_0x212ff0)?_0x1f912a['merge']([_0x19d632],_0x3de71e):_0x3de71e;

}function _0x57d31a(_0x3bb742,_0x14eef5){
for(var _0x8ecbf=0x0,_0x301dac=_0x3bb742['length'];
_0x8ecbf<_0x301dac;
_0x8ecbf++)_0x383d49['set'](_0x3bb742[_0x8ecbf],'globalEval',!_0x14eef5||_0x383d49['get'](_0x14eef5[_0x8ecbf],'globalEval'));

}function _0x3e222d(_0x48426,_0x2c4c97,_0x10ae3a,_0x4fe077,_0x32d9b8){
for(var _0x3fd669,_0x33fb50,_0x4bbd55,_0x62f313,_0x126f51=_0x2c4c97['createDocumentFragment'](),_0x274324=[],_0x21e216=0x0,_0x5bbe03=_0x48426['length'];
_0x21e216<_0x5bbe03;
_0x21e216++)if(_0x3fd669=_0x48426[_0x21e216],_0x3fd669||0x0===_0x3fd669)if('object'===_0x1f912a['type'](_0x3fd669))_0x1f912a['merge'](_0x274324,_0x3fd669['nodeType']?[_0x3fd669]:_0x3fd669);
else if(_0x33b1a9['test'](_0x3fd669)){
_0x33fb50=_0x33fb50||_0x126f51['appendChild'](_0x2c4c97['createElement']('div'));
_0x4bbd55=(_0x5aaee8['exec'](_0x3fd669)||['',''])[0x1]['toLowerCase']();
_0x4bbd55=_0x14eb9c[_0x4bbd55]||_0x14eb9c['_default'];
_0x33fb50['innerHTML']=_0x4bbd55[0x1]+_0x1f912a['htmlPrefilter'](_0x3fd669)+_0x4bbd55[0x2];
for(_0x4bbd55=_0x4bbd55[0x0];
_0x4bbd55--;
)_0x33fb50=_0x33fb50['lastChild'];
_0x1f912a['merge'](_0x274324,_0x33fb50['childNodes']);
_0x33fb50=_0x126f51['firstChild'];
_0x33fb50['textContent']='';

}else _0x274324['push'](_0x2c4c97['createTextNode'](_0x3fd669));
_0x126f51['textContent']='';
for(_0x21e216=0x0;
_0x3fd669=_0x274324[_0x21e216++];
)if(_0x4fe077&&-0x1<_0x1f912a['inArray'](_0x3fd669,_0x4fe077))_0x32d9b8&&_0x32d9b8['push'](_0x3fd669);
else if(_0x62f313=_0x1f912a['contains'](_0x3fd669['ownerDocument'],_0x3fd669),_0x33fb50=_0x31b140(_0x126f51['appendChild'](_0x3fd669),'script'),_0x62f313&&_0x57d31a(_0x33fb50),_0x10ae3a)for(_0x4bbd55=0x0;
_0x3fd669=_0x33fb50[_0x4bbd55++];
)_0x53b692['test'](_0x3fd669['type']||'')&&_0x10ae3a['push'](_0x3fd669);
return _0x126f51;

}function _0x395042(){
return!0x0;

}function _0x1967cc(){
return!0x1;

}function _0x5d3c0e(){
try{
return _0x649106['activeElement'];

}catch(_0x3f6d5c){

}
}function _0x1a2206(_0x3cc59e,_0x24f240,_0x4f000d,_0x5a78d5,_0x44a317,_0x7c5d0){
var _0x3ec6a0,_0x3fb9c9;
if('object'==typeof _0x24f240){
'string'!=typeof _0x4f000d&&(_0x5a78d5=_0x5a78d5||_0x4f000d,_0x4f000d=void 0x0);
for(_0x3fb9c9 in _0x24f240)_0x1a2206(_0x3cc59e,_0x3fb9c9,_0x4f000d,_0x5a78d5,_0x24f240[_0x3fb9c9],_0x7c5d0);
return _0x3cc59e;

}if(null==_0x5a78d5&&null==_0x44a317?(_0x44a317=_0x4f000d,_0x5a78d5=_0x4f000d=void 0x0):null==_0x44a317&&('string'==typeof _0x4f000d?(_0x44a317=_0x5a78d5,_0x5a78d5=void 0x0):(_0x44a317=_0x5a78d5,_0x5a78d5=_0x4f000d,_0x4f000d=void 0x0)),!0x1===_0x44a317)_0x44a317=_0x1967cc;
else if(!_0x44a317)return _0x3cc59e;
return 0x1===_0x7c5d0&&(_0x3ec6a0=_0x44a317,_0x44a317=function(_0x1ed6c4){
return _0x1f912a()['off'](_0x1ed6c4),_0x3ec6a0['apply'](this,arguments);

},_0x44a317['guid']=_0x3ec6a0['guid']||(_0x3ec6a0['guid']=_0x1f912a['guid']++)),_0x3cc59e['each'](function(){
_0x1f912a['event']['add'](this,_0x24f240,_0x44a317,_0x5a78d5,_0x4f000d);

});

}function _0x2d092c(_0x3979d9,_0x2223b7){
return _0x9a6e6c(_0x3979d9,'table')&&_0x9a6e6c(0xb!==_0x2223b7['nodeType']?_0x2223b7:_0x2223b7['firstChild'],'tr')?_0x1f912a('>tbody',_0x3979d9)[0x0]||_0x3979d9:_0x3979d9;

}function _0x150c9b(_0x32038c){
return _0x32038c['type']=(null!==_0x32038c['getAttribute']('type'))+'/'+_0x32038c['type'],_0x32038c;

}function _0x43b1af(_0x2c49db){
var _0x5d919d=_0x27753d['exec'](_0x2c49db['type']);
return _0x5d919d?_0x2c49db['type']=_0x5d919d[0x1]:_0x2c49db['removeAttribute']('type'),_0x2c49db;

}function _0x485659(_0x123ca,_0x3c2b86){
var _0xd5d19d,_0x261254,_0x405143,_0x4249d0,_0x2e1184,_0x2fc7d5;
if(0x1===_0x3c2b86['nodeType']){
if(_0x383d49['hasData'](_0x123ca)&&(_0xd5d19d=_0x383d49['access'](_0x123ca),_0x261254=_0x383d49['set'](_0x3c2b86,_0xd5d19d),_0x2fc7d5=_0xd5d19d['events']))for(_0x405143 in(delete _0x261254['handle'],_0x261254['events']={

},_0x2fc7d5)){
_0xd5d19d=0x0;
for(_0x261254=_0x2fc7d5[_0x405143]['length'];
_0xd5d19d<_0x261254;
_0xd5d19d++)_0x1f912a['event']['add'](_0x3c2b86,_0x405143,_0x2fc7d5[_0x405143][_0xd5d19d]);

}_0x7610bc['hasData'](_0x123ca)&&(_0x4249d0=_0x7610bc['access'](_0x123ca),_0x2e1184=_0x1f912a['extend']({

},_0x4249d0),_0x7610bc['set'](_0x3c2b86,_0x2e1184));

}
}function _0x5140f6(_0x2ddcd3,_0x4f7e84,_0x2f3bbf,_0x36add9){
_0x4f7e84=_0x3ca2ab['apply']([],_0x4f7e84);
var _0x542114,_0x46841b,_0x5b3617,_0x559ede,_0x2edc11=0x0,_0x75acb9=_0x2ddcd3['length'],_0x5886d8=_0x75acb9-0x1,_0x4e2f51=_0x4f7e84[0x0],_0x391202=_0x1f912a['isFunction'](_0x4e2f51);
if(_0x391202||0x1<_0x75acb9&&'string'==typeof _0x4e2f51&&!_0x5b7f00['checkClone']&&_0x268218['test'](_0x4e2f51))return _0x2ddcd3['each'](function(_0x55c0cf){
var _0x88751b=_0x2ddcd3['eq'](_0x55c0cf);
_0x391202&&(_0x4f7e84[0x0]=_0x4e2f51['call'](this,_0x55c0cf,_0x88751b['html']()));
_0x5140f6(_0x88751b,_0x4f7e84,_0x2f3bbf,_0x36add9);

});
if(_0x75acb9&&(_0x542114=_0x3e222d(_0x4f7e84,_0x2ddcd3[0x0]['ownerDocument'],!0x1,_0x2ddcd3,_0x36add9),_0x46841b=_0x542114['firstChild'],0x1===_0x542114['childNodes']['length']&&(_0x542114=_0x46841b),_0x46841b||_0x36add9)){
_0x46841b=_0x1f912a['map'](_0x31b140(_0x542114,'script'),_0x150c9b);
for(_0x5b3617=_0x46841b['length'];
_0x2edc11<_0x75acb9;
_0x2edc11++)_0x559ede=_0x542114,_0x2edc11!==_0x5886d8&&(_0x559ede=_0x1f912a['clone'](_0x559ede,!0x0,!0x0),_0x5b3617&&_0x1f912a['merge'](_0x46841b,_0x31b140(_0x559ede,'script'))),_0x2f3bbf['call'](_0x2ddcd3[_0x2edc11],_0x559ede,_0x2edc11);
if(_0x5b3617){
_0x542114=_0x46841b[_0x46841b['length']-0x1]['ownerDocument'];
_0x1f912a['map'](_0x46841b,_0x43b1af);
for(_0x2edc11=0x0;
_0x2edc11<_0x5b3617;
_0x2edc11++)_0x559ede=_0x46841b[_0x2edc11],_0x53b692['test'](_0x559ede['type']||'')&&!_0x383d49['access'](_0x559ede,'globalEval')&&_0x1f912a['contains'](_0x542114,_0x559ede)&&(_0x559ede['src']?_0x1f912a['_evalUrl']&&_0x1f912a['_evalUrl'](_0x559ede['src']):_0x1510a5(_0x559ede['textContent']['replace'](_0x30516c,''),_0x542114));

}
}return _0x2ddcd3;

}function _0x5c007a(_0x574e43,_0x2f4606,_0x551a57){
for(var _0x3cf7f5=_0x2f4606?_0x1f912a['filter'](_0x2f4606,_0x574e43):_0x574e43,_0x296bfc=0x0;
null!=(_0x2f4606=_0x3cf7f5[_0x296bfc]);
_0x296bfc++)_0x551a57||0x1!==_0x2f4606['nodeType']||_0x1f912a['cleanData'](_0x31b140(_0x2f4606)),_0x2f4606['parentNode']&&(_0x551a57&&_0x1f912a['contains'](_0x2f4606['ownerDocument'],_0x2f4606)&&_0x57d31a(_0x31b140(_0x2f4606,'script')),_0x2f4606['parentNode']['removeChild'](_0x2f4606));
return _0x574e43;

}function _0x157a0b(_0x3a5e31,_0x59e4cd,_0x5e8536){
var _0x3bd8e0,_0x141ff3,_0xdad14e,_0x1751d6,_0x348dbd=_0x3a5e31['style'];
return _0x5e8536=_0x5e8536||_0x1721f1(_0x3a5e31),_0x5e8536&&(_0x1751d6=_0x5e8536['getPropertyValue'](_0x59e4cd)||_0x5e8536[_0x59e4cd],''!==_0x1751d6||_0x1f912a['contains'](_0x3a5e31['ownerDocument'],_0x3a5e31)||(_0x1751d6=_0x1f912a['style'](_0x3a5e31,_0x59e4cd)),!_0x5b7f00['pixelMarginRight']()&&_0xbef7e7['test'](_0x1751d6)&&_0x73f27b['test'](_0x59e4cd)&&(_0x3bd8e0=_0x348dbd['width'],_0x141ff3=_0x348dbd['minWidth'],_0xdad14e=_0x348dbd['maxWidth'],_0x348dbd['minWidth']=_0x348dbd['maxWidth']=_0x348dbd['width']=_0x1751d6,_0x1751d6=_0x5e8536['width'],_0x348dbd['width']=_0x3bd8e0,_0x348dbd['minWidth']=_0x141ff3,_0x348dbd['maxWidth']=_0xdad14e)),void 0x0!==_0x1751d6?_0x1751d6+'':_0x1751d6;

}function _0x426236(_0x312477,_0xd6495b){
return{
'get':function(){
return _0x312477()?void delete this['get']:(this['get']=_0xd6495b)['apply'](this,arguments);

}
};

}function _0x30e155(_0x47b13a){
var _0x5da572=_0x1f912a['cssProps'][_0x47b13a];
if(!_0x5da572){
var _0x5da572=_0x1f912a['cssProps'],_0x4ba03a;
_0x2e140f:if(_0x4ba03a=_0x47b13a,!(_0x4ba03a in _0x3fbe92)){
for(var _0x13b7bc=_0x4ba03a[0x0]['toUpperCase']()+_0x4ba03a['slice'](0x1),_0x27a2b0=_0x14fe58['length'];
_0x27a2b0--;
)if(_0x4ba03a=_0x14fe58[_0x27a2b0]+_0x13b7bc,_0x4ba03a in _0x3fbe92)break _0x2e140f;
_0x4ba03a=void 0x0;

}_0x5da572=_0x5da572[_0x47b13a]=_0x4ba03a||_0x47b13a;

}return _0x5da572;

}function _0xb70366(_0x3b0b89,_0x5a915e,_0x40f939){
return(_0x3b0b89=_0x452352['exec'](_0x5a915e))?Math['max'](0x0,_0x3b0b89[0x2]-(_0x40f939||0x0))+(_0x3b0b89[0x3]||'px'):_0x5a915e;

}function _0x24ca90(_0x5e2fb6,_0x424ec7,_0x33c8ae,_0x522f06,_0x1b1d0e){
var _0x5433a1=0x0;
for(_0x424ec7=_0x33c8ae===(_0x522f06?'border':'content')?0x4:'width'===_0x424ec7?0x1:0x0;
0x4>_0x424ec7;
_0x424ec7+=0x2)'margin'===_0x33c8ae&&(_0x5433a1+=_0x1f912a['css'](_0x5e2fb6,_0x33c8ae+_0x55cde9[_0x424ec7],!0x0,_0x1b1d0e)),_0x522f06?('content'===_0x33c8ae&&(_0x5433a1-=_0x1f912a['css'](_0x5e2fb6,'padding'+_0x55cde9[_0x424ec7],!0x0,_0x1b1d0e)),'margin'!==_0x33c8ae&&(_0x5433a1-=_0x1f912a['css'](_0x5e2fb6,'border'+_0x55cde9[_0x424ec7]+'Width',!0x0,_0x1b1d0e))):(_0x5433a1+=_0x1f912a['css'](_0x5e2fb6,'padding'+_0x55cde9[_0x424ec7],!0x0,_0x1b1d0e),'padding'!==_0x33c8ae&&(_0x5433a1+=_0x1f912a['css'](_0x5e2fb6,'border'+_0x55cde9[_0x424ec7]+'Width',!0x0,_0x1b1d0e)));
return _0x5433a1;

}function _0x4faa56(_0x422e85,_0x3cb8f0,_0x1076da){
var _0x57553e,_0x583e3d=_0x1721f1(_0x422e85),_0x2bd951=_0x157a0b(_0x422e85,_0x3cb8f0,_0x583e3d),_0x1b16b3='border-box'===_0x1f912a['css'](_0x422e85,'boxSizing',!0x1,_0x583e3d);
return _0xbef7e7['test'](_0x2bd951)?_0x2bd951:(_0x57553e=_0x1b16b3&&(_0x5b7f00['boxSizingReliable']()||_0x2bd951===_0x422e85['style'][_0x3cb8f0]),'auto'===_0x2bd951&&(_0x2bd951=_0x422e85['offset'+_0x3cb8f0[0x0]['toUpperCase']()+_0x3cb8f0['slice'](0x1)]),_0x2bd951=parseFloat(_0x2bd951)||0x0,_0x2bd951+_0x24ca90(_0x422e85,_0x3cb8f0,_0x1076da||(_0x1b16b3?'border':'content'),_0x57553e,_0x583e3d)+'px');

}function _0x49e983(_0x1a18ef,_0x408282,_0x5a67c0,_0x5e40c8,_0x57daeb){
return new _0x49e983['prototype']['init'](_0x1a18ef,_0x408282,_0x5a67c0,_0x5e40c8,_0x57daeb);

}function _0x1be0dd(){
_0x2ced77&&(!0x1===_0x649106['hidden']&&_0x139a90['requestAnimationFrame']?_0x139a90['requestAnimationFrame'](_0x1be0dd):_0x139a90['setTimeout'](_0x1be0dd,_0x1f912a['fx']['interval']),_0x1f912a['fx']['tick']());

}function _0x193726(){
return _0x139a90['setTimeout'](function(){
_0xda1443=void 0x0;

}),_0xda1443=_0x1f912a['now']();

}function _0x119763(_0x2d384f,_0x42047b){
var _0x556bbb,_0x434702=0x0,_0x3d0aa7={
'height':_0x2d384f
};
for(_0x42047b=_0x42047b?0x1:0x0;
0x4>_0x434702;
_0x434702+=0x2-_0x42047b)_0x556bbb=_0x55cde9[_0x434702],_0x3d0aa7['margin'+_0x556bbb]=_0x3d0aa7['padding'+_0x556bbb]=_0x2d384f;
return _0x42047b&&(_0x3d0aa7['opacity']=_0x3d0aa7['width']=_0x2d384f),_0x3d0aa7;

}function _0x1904cf(_0x8c143b,_0x3542b4,_0x4fa116){
for(var _0x2fdf69,_0x4979b9=(_0x356590['tweeners'][_0x3542b4]||[])['concat'](_0x356590['tweeners']['*']),_0xda80b8=0x0,_0x507a40=_0x4979b9['length'];
_0xda80b8<_0x507a40;
_0xda80b8++)if(_0x2fdf69=_0x4979b9[_0xda80b8]['call'](_0x4fa116,_0x3542b4,_0x8c143b))return _0x2fdf69;

}function _0x356590(_0x13d78c,_0xd33aa,_0x3c3482){
var _0x8596c6,_0x17b555,_0x4e2615=0x0,_0xfdc6e=_0x356590['prefilters']['length'],_0x1ed848=_0x1f912a['Deferred']()['always'](function(){
delete _0x58981e['elem'];

}),_0x58981e=function(){
if(_0x17b555)return!0x1;
for(var _0xb41fb2=_0xda1443||_0x193726(),_0xb41fb2=Math['max'](0x0,_0xc8a61c['startTime']+_0xc8a61c['duration']-_0xb41fb2),_0x15a68c=0x1-(_0xb41fb2/_0xc8a61c['duration']||0x0),_0x2f91ba=0x0,_0x181513=_0xc8a61c['tweens']['length'];
_0x2f91ba<_0x181513;
_0x2f91ba++)_0xc8a61c['tweens'][_0x2f91ba]['run'](_0x15a68c);
return _0x1ed848['notifyWith'](_0x13d78c,[_0xc8a61c,_0x15a68c,_0xb41fb2]),0x1>_0x15a68c&&_0x181513?_0xb41fb2:(_0x181513||_0x1ed848['notifyWith'](_0x13d78c,[_0xc8a61c,0x1,0x0]),_0x1ed848['resolveWith'](_0x13d78c,[_0xc8a61c]),!0x1);

},_0xc8a61c=_0x1ed848['promise']({
'elem':_0x13d78c,'props':_0x1f912a['extend']({

},_0xd33aa),'opts':_0x1f912a['extend'](!0x0,{
'specialEasing':{

},'easing':_0x1f912a['easing']['_default']
},_0x3c3482),'originalProperties':_0xd33aa,'originalOptions':_0x3c3482,'startTime':_0xda1443||_0x193726(),'duration':_0x3c3482['duration'],'tweens':[],'createTween':function(_0x48a5d0,_0x1ce5a2){
var _0x133f6e=_0x1f912a['Tween'](_0x13d78c,_0xc8a61c['opts'],_0x48a5d0,_0x1ce5a2,_0xc8a61c['opts']['specialEasing'][_0x48a5d0]||_0xc8a61c['opts']['easing']);
return _0xc8a61c['tweens']['push'](_0x133f6e),_0x133f6e;

},'stop':function(_0x5d3a86){
var _0x5a32fc=0x0,_0x4d8567=_0x5d3a86?_0xc8a61c['tweens']['length']:0x0;
if(_0x17b555)return this;
for(_0x17b555=!0x0;
_0x5a32fc<_0x4d8567;
_0x5a32fc++)_0xc8a61c['tweens'][_0x5a32fc]['run'](0x1);
return _0x5d3a86?(_0x1ed848['notifyWith'](_0x13d78c,[_0xc8a61c,0x1,0x0]),_0x1ed848['resolveWith'](_0x13d78c,[_0xc8a61c,_0x5d3a86])):_0x1ed848['rejectWith'](_0x13d78c,[_0xc8a61c,_0x5d3a86]),this;

}
});
_0xd33aa=_0xc8a61c['props'];
_0x3c3482=_0xc8a61c['opts']['specialEasing'];
var _0x7d3962,_0x255ce0,_0x167e6d,_0x309b8a;
for(_0x8596c6 in _0xd33aa)if(_0x7d3962=_0x1f912a['camelCase'](_0x8596c6),_0x255ce0=_0x3c3482[_0x7d3962],_0x167e6d=_0xd33aa[_0x8596c6],Array['isArray'](_0x167e6d)&&(_0x255ce0=_0x167e6d[0x1],_0x167e6d=_0xd33aa[_0x8596c6]=_0x167e6d[0x0]),_0x8596c6!==_0x7d3962&&(_0xd33aa[_0x7d3962]=_0x167e6d,delete _0xd33aa[_0x8596c6]),_0x309b8a=_0x1f912a['cssHooks'][_0x7d3962],_0x309b8a&&'expand'in _0x309b8a)for(_0x8596c6 in(_0x167e6d=_0x309b8a['expand'](_0x167e6d),delete _0xd33aa[_0x7d3962],_0x167e6d))_0x8596c6 in _0xd33aa||(_0xd33aa[_0x8596c6]=_0x167e6d[_0x8596c6],_0x3c3482[_0x8596c6]=_0x255ce0);
else _0x3c3482[_0x7d3962]=_0x255ce0;
for(;
_0x4e2615<_0xfdc6e;
_0x4e2615++)if(_0x8596c6=_0x356590['prefilters'][_0x4e2615]['call'](_0xc8a61c,_0x13d78c,_0xd33aa,_0xc8a61c['opts']))return _0x1f912a['isFunction'](_0x8596c6['stop'])&&(_0x1f912a['_queueHooks'](_0xc8a61c['elem'],_0xc8a61c['opts']['queue'])['stop']=_0x1f912a['proxy'](_0x8596c6['stop'],_0x8596c6)),_0x8596c6;
return _0x1f912a['map'](_0xd33aa,_0x1904cf,_0xc8a61c),_0x1f912a['isFunction'](_0xc8a61c['opts']['start'])&&_0xc8a61c['opts']['start']['call'](_0x13d78c,_0xc8a61c),_0xc8a61c['progress'](_0xc8a61c['opts']['progress'])['done'](_0xc8a61c['opts']['done'],_0xc8a61c['opts']['complete'])['fail'](_0xc8a61c['opts']['fail'])['always'](_0xc8a61c['opts']['always']),_0x1f912a['fx']['timer'](_0x1f912a['extend'](_0x58981e,{
'elem':_0x13d78c,'anim':_0xc8a61c,'queue':_0xc8a61c['opts']['queue']
})),_0xc8a61c;

}function _0xbb561a(_0x288833){
return(_0x288833['match'](_0x501625)||[])['join']('\x20');

}function _0x4980f8(_0x44a454){
return _0x44a454['getAttribute']&&_0x44a454['getAttribute']('class')||'';

}function _0xd62ae3(_0x3f4cee,_0x50028d,_0x265f3c,_0x3e3d97){
var _0x410f95;
if(Array['isArray'](_0x50028d))_0x1f912a['each'](_0x50028d,function(_0x4e84b6,_0x57eb04){
_0x265f3c||_0x187df8['test'](_0x3f4cee)?_0x3e3d97(_0x3f4cee,_0x57eb04):_0xd62ae3(_0x3f4cee+'['+('object'==typeof _0x57eb04&&null!=_0x57eb04?_0x4e84b6:'')+']',_0x57eb04,_0x265f3c,_0x3e3d97);

});
else if(_0x265f3c||'object'!==_0x1f912a['type'](_0x50028d))_0x3e3d97(_0x3f4cee,_0x50028d);
else for(_0x410f95 in _0x50028d)_0xd62ae3(_0x3f4cee+'['+_0x410f95+']',_0x50028d[_0x410f95],_0x265f3c,_0x3e3d97);

}function _0xc99992(_0x2da07e){
return function(_0x18eb13,_0x1d191d){
'string'!=typeof _0x18eb13&&(_0x1d191d=_0x18eb13,_0x18eb13='*');
var _0x289ed3,_0x4a5405=0x0,_0x37383b=_0x18eb13['toLowerCase']()['match'](_0x501625)||[];
if(_0x1f912a['isFunction'](_0x1d191d))for(;
_0x289ed3=_0x37383b[_0x4a5405++];
)'+'===_0x289ed3[0x0]?(_0x289ed3=_0x289ed3['slice'](0x1)||'*',(_0x2da07e[_0x289ed3]=_0x2da07e[_0x289ed3]||[])['unshift'](_0x1d191d)):(_0x2da07e[_0x289ed3]=_0x2da07e[_0x289ed3]||[])['push'](_0x1d191d);

};

}function _0x123bde(_0x1180a7,_0x1f9f01,_0x1fed91,_0x1207c3){
function _0x4125e3(_0x3d8d36){
var _0x1331ec;
return _0x36dc61[_0x3d8d36]=!0x0,_0x1f912a['each'](_0x1180a7[_0x3d8d36]||[],function(_0x2e7294,_0xdecabb){
var _0x2657ac=_0xdecabb(_0x1f9f01,_0x1fed91,_0x1207c3);
return'string'!=typeof _0x2657ac||_0x25a0e5||_0x36dc61[_0x2657ac]?_0x25a0e5?!(_0x1331ec=_0x2657ac):void 0x0:(_0x1f9f01['dataTypes']['unshift'](_0x2657ac),_0x4125e3(_0x2657ac),!0x1);

}),_0x1331ec;

}var _0x36dc61={

},_0x25a0e5=_0x1180a7===_0x55983d;
return _0x4125e3(_0x1f9f01['dataTypes'][0x0])||!_0x36dc61['*']&&_0x4125e3('*');

}function _0xc11ee(_0x1e16f9,_0x170af4){
var _0x4fc7ed,_0x46473e,_0x248466=_0x1f912a['ajaxSettings']['flatOptions']||{

};
for(_0x4fc7ed in _0x170af4)void 0x0!==_0x170af4[_0x4fc7ed]&&((_0x248466[_0x4fc7ed]?_0x1e16f9:_0x46473e||(_0x46473e={

}))[_0x4fc7ed]=_0x170af4[_0x4fc7ed]);
return _0x46473e&&_0x1f912a['extend'](!0x0,_0x1e16f9,_0x46473e),_0x1e16f9;

}var _0xd72f94=[],_0x649106=_0x139a90['document'],_0x466aa9=Object['getPrototypeOf'],_0x65a093=_0xd72f94['slice'],_0x3ca2ab=_0xd72f94['concat'],_0x46bf17=_0xd72f94['push'],_0x5a4ce3=_0xd72f94['indexOf'],_0x2fdad7={

},_0x55b5a2=_0x2fdad7['toString'],_0x457ad3=_0x2fdad7['hasOwnProperty'],_0xacc2a4=_0x457ad3['toString'],_0x417055=_0xacc2a4['call'](Object),_0x5b7f00={

},_0x1f912a=function(_0x12cd85,_0x44434f){
return new _0x1f912a['fn']['init'](_0x12cd85,_0x44434f);

},_0x218f0a=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0xded6e9=/^-ms-/,_0x57599d=/-([a-z])/g,_0x14c9a4=function(_0x1ae5e3,_0x51b4fb){
return _0x51b4fb['toUpperCase']();

};
_0x1f912a['fn']=_0x1f912a['prototype']={
'jquery':'3.2.1','constructor':_0x1f912a,'length':0x0,'toArray':function(){
return _0x65a093['call'](this);

},'get':function(_0x4e6c4a){
return null==_0x4e6c4a?_0x65a093['call'](this):0x0>_0x4e6c4a?this[_0x4e6c4a+this['length']]:this[_0x4e6c4a];

},'pushStack':function(_0x36d4da){
_0x36d4da=_0x1f912a['merge'](this['constructor'](),_0x36d4da);
return _0x36d4da['prevObject']=this,_0x36d4da;

},'each':function(_0x536440){
return _0x1f912a['each'](this,_0x536440);

},'map':function(_0x2d28da){
return this['pushStack'](_0x1f912a['map'](this,function(_0x4a346e,_0x41726c){
return _0x2d28da['call'](_0x4a346e,_0x41726c,_0x4a346e);

}));

},'slice':function(){
return this['pushStack'](_0x65a093['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x44d249){
var _0xc86121=this['length'];
_0x44d249=+_0x44d249+(0x0>_0x44d249?_0xc86121:0x0);
return this['pushStack'](0x0<=_0x44d249&&_0x44d249<_0xc86121?[this[_0x44d249]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x46bf17,'sort':_0xd72f94['sort'],'splice':_0xd72f94['splice']
};
_0x1f912a['extend']=_0x1f912a['fn']['extend']=function(){
var _0x38fb5f,_0x33e68b,_0x40443e,_0x326a82,_0x34ddbf,_0x25c8e9,_0xee75a0=arguments[0x0]||{

},_0x4dda15=0x1,_0x378612=arguments['length'],_0xce1fd4=!0x1;
'boolean'==typeof _0xee75a0&&(_0xce1fd4=_0xee75a0,_0xee75a0=arguments[_0x4dda15]||{

},_0x4dda15++);
'object'==typeof _0xee75a0||_0x1f912a['isFunction'](_0xee75a0)||(_0xee75a0={

});
for(_0x4dda15===_0x378612&&(_0xee75a0=this,_0x4dda15--);
_0x4dda15<_0x378612;
_0x4dda15++)if(null!=(_0x38fb5f=arguments[_0x4dda15]))for(_0x33e68b in _0x38fb5f)_0x40443e=_0xee75a0[_0x33e68b],_0x326a82=_0x38fb5f[_0x33e68b],_0xee75a0!==_0x326a82&&(_0xce1fd4&&_0x326a82&&(_0x1f912a['isPlainObject'](_0x326a82)||(_0x34ddbf=Array['isArray'](_0x326a82)))?(_0x34ddbf?(_0x34ddbf=!0x1,_0x25c8e9=_0x40443e&&Array['isArray'](_0x40443e)?_0x40443e:[]):_0x25c8e9=_0x40443e&&_0x1f912a['isPlainObject'](_0x40443e)?_0x40443e:{

},_0xee75a0[_0x33e68b]=_0x1f912a['extend'](_0xce1fd4,_0x25c8e9,_0x326a82)):void 0x0!==_0x326a82&&(_0xee75a0[_0x33e68b]=_0x326a82));
return _0xee75a0;

};
_0x1f912a['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x3b100f){
throw Error(_0x3b100f);

},'noop':function(){

},'isFunction':function(_0x4c559d){
return'function'===_0x1f912a['type'](_0x4c559d);

},'isWindow':function(_0x3533a9){
return null!=_0x3533a9&&_0x3533a9===_0x3533a9['window'];

},'isNumeric':function(_0x259f3e){
var _0x3cf54f=_0x1f912a['type'](_0x259f3e);
return('number'===_0x3cf54f||'string'===_0x3cf54f)&&!isNaN(_0x259f3e-parseFloat(_0x259f3e));

},'isPlainObject':function(_0x8fa61c){
var _0x45e115,_0x4203fd;
return!(!_0x8fa61c||'[object\x20Object]'!==_0x55b5a2['call'](_0x8fa61c))&&(!(_0x45e115=_0x466aa9(_0x8fa61c))||(_0x4203fd=_0x457ad3['call'](_0x45e115,'constructor')&&_0x45e115['constructor'],'function'==typeof _0x4203fd&&_0xacc2a4['call'](_0x4203fd)===_0x417055));

},'isEmptyObject':function(_0x103e21){
for(var _0x372a96 in _0x103e21)return!0x1;
return!0x0;

},'type':function(_0x2a6e93){
return null==_0x2a6e93?_0x2a6e93+'':'object'==typeof _0x2a6e93||'function'==typeof _0x2a6e93?_0x2fdad7[_0x55b5a2['call'](_0x2a6e93)]||'object':typeof _0x2a6e93;

},'globalEval':function(_0x1d4de9){
_0x1510a5(_0x1d4de9);

},'camelCase':function(_0x33aa55){
return _0x33aa55['replace'](_0xded6e9,'ms-')['replace'](_0x57599d,_0x14c9a4);

},'each':function(_0x5ba3ab,_0x3db937){
var _0x42a08f,_0x19f7ef=0x0;
if(_0x38b425(_0x5ba3ab))for(_0x42a08f=_0x5ba3ab['length'];
_0x19f7ef<_0x42a08f&&!0x1!==_0x3db937['call'](_0x5ba3ab[_0x19f7ef],_0x19f7ef,_0x5ba3ab[_0x19f7ef]);
_0x19f7ef++);
else for(_0x19f7ef in _0x5ba3ab)if(!0x1===_0x3db937['call'](_0x5ba3ab[_0x19f7ef],_0x19f7ef,_0x5ba3ab[_0x19f7ef]))break;
return _0x5ba3ab;

},'trim':function(_0x2bfa54){
return null==_0x2bfa54?'':(_0x2bfa54+'')['replace'](_0x218f0a,'');

},'makeArray':function(_0x28951c,_0x207ade){
var _0x598c15=_0x207ade||[];
return null!=_0x28951c&&(_0x38b425(Object(_0x28951c))?_0x1f912a['merge'](_0x598c15,'string'==typeof _0x28951c?[_0x28951c]:_0x28951c):_0x46bf17['call'](_0x598c15,_0x28951c)),_0x598c15;

},'inArray':function(_0x53dcc1,_0x18e797,_0x253aa1){
return null==_0x18e797?-0x1:_0x5a4ce3['call'](_0x18e797,_0x53dcc1,_0x253aa1);

},'merge':function(_0x2d10c5,_0x3eb98f){
for(var _0x2a36bb=+_0x3eb98f['length'],_0x1aa0c7=0x0,_0x1d2af6=_0x2d10c5['length'];
_0x1aa0c7<_0x2a36bb;
_0x1aa0c7++)_0x2d10c5[_0x1d2af6++]=_0x3eb98f[_0x1aa0c7];
return _0x2d10c5['length']=_0x1d2af6,_0x2d10c5;

},'grep':function(_0x3c1e6c,_0x9d3731,_0x2e79d8){
for(var _0x1cdc64=[],_0x547540=0x0,_0xea9522=_0x3c1e6c['length'],_0xebfe9b=!_0x2e79d8;
_0x547540<_0xea9522;
_0x547540++)_0x2e79d8=!_0x9d3731(_0x3c1e6c[_0x547540],_0x547540),_0x2e79d8!==_0xebfe9b&&_0x1cdc64['push'](_0x3c1e6c[_0x547540]);
return _0x1cdc64;

},'map':function(_0x428635,_0x4571f5,_0x5c8a0f){
var _0x1cb829,_0x49aadf,_0x4b56ed=0x0,_0x126202=[];
if(_0x38b425(_0x428635))for(_0x1cb829=_0x428635['length'];
_0x4b56ed<_0x1cb829;
_0x4b56ed++)_0x49aadf=_0x4571f5(_0x428635[_0x4b56ed],_0x4b56ed,_0x5c8a0f),null!=_0x49aadf&&_0x126202['push'](_0x49aadf);
else for(_0x4b56ed in _0x428635)_0x49aadf=_0x4571f5(_0x428635[_0x4b56ed],_0x4b56ed,_0x5c8a0f),null!=_0x49aadf&&_0x126202['push'](_0x49aadf);
return _0x3ca2ab['apply']([],_0x126202);

},'guid':0x1,'proxy':function(_0x2b759d,_0x108a52){
var _0x55e296,_0x28acb3,_0x26baef;
if('string'==typeof _0x108a52&&(_0x55e296=_0x2b759d[_0x108a52],_0x108a52=_0x2b759d,_0x2b759d=_0x55e296),_0x1f912a['isFunction'](_0x2b759d))return _0x28acb3=_0x65a093['call'](arguments,0x2),_0x26baef=function(){
return _0x2b759d['apply'](_0x108a52||this,_0x28acb3['concat'](_0x65a093['call'](arguments)));

},_0x26baef['guid']=_0x2b759d['guid']=_0x2b759d['guid']||_0x1f912a['guid']++,_0x26baef;

},'now':Date['now'],'support':_0x5b7f00
});
'function'==typeof Symbol&&(_0x1f912a['fn'][Symbol['iterator']]=_0xd72f94[Symbol['iterator']]);
_0x1f912a['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x2a69eb,_0x236c40){
_0x2fdad7['[object\x20'+_0x236c40+']']=_0x236c40['toLowerCase']();

});
var _0x189751,_0x1d7526=_0x139a90,_0x39e4be=function(_0x990cab,_0x493c49,_0x402958,_0x24e45f){
var _0x3490ce,_0x136bc8,_0x1d3481,_0x4be210,_0x228e42,_0x55ca8f=_0x493c49&&_0x493c49['ownerDocument'],_0x9b4eb=_0x493c49?_0x493c49['nodeType']:0x9;
if(_0x402958=_0x402958||[],'string'!=typeof _0x990cab||!_0x990cab||0x1!==_0x9b4eb&&0x9!==_0x9b4eb&&0xb!==_0x9b4eb)return _0x402958;
if(!_0x24e45f&&((_0x493c49?_0x493c49['ownerDocument']||_0x493c49:_0x354f6d)!==_0x466854&&_0x4871b9(_0x493c49),_0x493c49=_0x493c49||_0x466854,_0x1c7ff4)){
if(0xb!==_0x9b4eb&&(_0x4be210=_0xa6d470['exec'](_0x990cab)))if(_0x3490ce=_0x4be210[0x1])if(0x9===_0x9b4eb){
if(!(_0x136bc8=_0x493c49['getElementById'](_0x3490ce)))return _0x402958;
if(_0x136bc8['id']===_0x3490ce)return _0x402958['push'](_0x136bc8),_0x402958;

}else{
if(_0x55ca8f&&(_0x136bc8=_0x55ca8f['getElementById'](_0x3490ce))&&_0x324768(_0x493c49,_0x136bc8)&&_0x136bc8['id']===_0x3490ce)return _0x402958['push'](_0x136bc8),_0x402958;

}else{
if(_0x4be210[0x2])return _0x221ea5['apply'](_0x402958,_0x493c49['getElementsByTagName'](_0x990cab)),_0x402958;
if((_0x3490ce=_0x4be210[0x3])&&_0x453edb['getElementsByClassName']&&_0x493c49['getElementsByClassName'])return _0x221ea5['apply'](_0x402958,_0x493c49['getElementsByClassName'](_0x3490ce)),_0x402958;

}if(_0x453edb['qsa']&&!_0x2d40c0[_0x990cab+'\x20']&&(!_0xea02fc||!_0xea02fc['test'](_0x990cab))){
if(0x1!==_0x9b4eb)_0x55ca8f=_0x493c49,_0x228e42=_0x990cab;
else if('object'!==_0x493c49['nodeName']['toLowerCase']()){
(_0x1d3481=_0x493c49['getAttribute']('id'))?_0x1d3481=_0x1d3481['replace'](_0x2d70db,_0x5c3785):_0x493c49['setAttribute']('id',_0x1d3481=_0x195fed);
_0x136bc8=_0x59d1c5(_0x990cab);
for(_0x3490ce=_0x136bc8['length'];
_0x3490ce--;
)_0x136bc8[_0x3490ce]='#'+_0x1d3481+'\x20'+_0x133708(_0x136bc8[_0x3490ce]);
_0x228e42=_0x136bc8['join'](',');
_0x55ca8f=_0x1ab29e['test'](_0x990cab)&&_0x840e12(_0x493c49['parentNode'])||_0x493c49;

}if(_0x228e42)try{
return _0x221ea5['apply'](_0x402958,_0x55ca8f['querySelectorAll'](_0x228e42)),_0x402958;

}catch(_0x44c901){

}finally{
_0x1d3481===_0x195fed&&_0x493c49['removeAttribute']('id');

}
}
}return _0x2f69ea(_0x990cab['replace'](_0x350899,'$1'),_0x493c49,_0x402958,_0x24e45f);

},_0x273bd9=function(){
function _0xdc3d21(_0xbb44c6,_0x2aee97){
return _0x3e39cf['push'](_0xbb44c6+'\x20')>_0x258b3c['cacheLength']&&delete _0xdc3d21[_0x3e39cf['shift']()],_0xdc3d21[_0xbb44c6+'\x20']=_0x2aee97;

}var _0x3e39cf=[];
return _0xdc3d21;

},_0x4242e2=function(_0x5cac3d){
return _0x5cac3d[_0x195fed]=!0x0,_0x5cac3d;

},_0x809eba=function(_0x489ecb){
var _0x27ba5e=_0x466854['createElement']('fieldset');
try{
return!!_0x489ecb(_0x27ba5e);

}catch(_0x5e52fd){
return!0x1;

}finally{
_0x27ba5e['parentNode']&&_0x27ba5e['parentNode']['removeChild'](_0x27ba5e);

}
},_0x167844=function(_0x166e8d,_0x331575){
for(var _0x1a754f=_0x166e8d['split']('|'),_0x187adc=_0x1a754f['length'];
_0x187adc--;
)_0x258b3c['attrHandle'][_0x1a754f[_0x187adc]]=_0x331575;

},_0x4b8887=function(_0x51caff,_0x49b936){
var _0x21ce09=_0x49b936&&_0x51caff,_0x3c0cef=_0x21ce09&&0x1===_0x51caff['nodeType']&&0x1===_0x49b936['nodeType']&&_0x51caff['sourceIndex']-_0x49b936['sourceIndex'];
if(_0x3c0cef)return _0x3c0cef;
if(_0x21ce09)for(;
_0x21ce09=_0x21ce09['nextSibling'];
)if(_0x21ce09===_0x49b936)return-0x1;
return _0x51caff?0x1:-0x1;

},_0x457d22=function(_0xa60edf){
return function(_0x15d1cd){
return'input'===_0x15d1cd['nodeName']['toLowerCase']()&&_0x15d1cd['type']===_0xa60edf;

};

},_0x1ac58a=function(_0x27d819){
return function(_0xe96687){
var _0x31566b=_0xe96687['nodeName']['toLowerCase']();
return('input'===_0x31566b||'button'===_0x31566b)&&_0xe96687['type']===_0x27d819;

};

},_0xe25e23=function(_0x25c649){
return function(_0x4b2c27){
return'form'in _0x4b2c27?_0x4b2c27['parentNode']&&!0x1===_0x4b2c27['disabled']?'label'in _0x4b2c27?'label'in _0x4b2c27['parentNode']?_0x4b2c27['parentNode']['disabled']===_0x25c649:_0x4b2c27['disabled']===_0x25c649:_0x4b2c27['isDisabled']===_0x25c649||_0x4b2c27['isDisabled']!==!_0x25c649&&_0x31ef46(_0x4b2c27)===_0x25c649:_0x4b2c27['disabled']===_0x25c649:'label'in _0x4b2c27&&_0x4b2c27['disabled']===_0x25c649;

};

},_0x53bf50=function(_0xfd4868){
return _0x4242e2(function(_0x4bc96f){
return _0x4bc96f=+_0x4bc96f,_0x4242e2(function(_0x232515,_0x4aa9ea){
for(var _0x2582f5,_0x5d88a4=_0xfd4868([],_0x232515['length'],_0x4bc96f),_0x34ab5b=_0x5d88a4['length'];
_0x34ab5b--;
)_0x232515[_0x2582f5=_0x5d88a4[_0x34ab5b]]&&(_0x232515[_0x2582f5]=!(_0x4aa9ea[_0x2582f5]=_0x232515[_0x2582f5]));

});

});

},_0x840e12=function(_0x47d947){
return _0x47d947&&'undefined'!=typeof _0x47d947['getElementsByTagName']&&_0x47d947;

},_0x11717d=function(){

},_0x133708=function(_0xfc3edf){
for(var _0x20dcd9=0x0,_0x2289c6=_0xfc3edf['length'],_0xf4778f='';
_0x20dcd9<_0x2289c6;
_0x20dcd9++)_0xf4778f+=_0xfc3edf[_0x20dcd9]['value'];
return _0xf4778f;

},_0x518599=function(_0x1d7b5d,_0x17d51e,_0x17a8f5){
var _0x40de55=_0x17d51e['dir'],_0x4566ed=_0x17d51e['next'],_0x277b10=_0x4566ed||_0x40de55,_0xee7890=_0x17a8f5&&'parentNode'===_0x277b10,_0x3466ed=_0x106946++;
return _0x17d51e['first']?function(_0x9d938e,_0x13f4ba,_0x3aff89){
for(;
_0x9d938e=_0x9d938e[_0x40de55];
)if(0x1===_0x9d938e['nodeType']||_0xee7890)return _0x1d7b5d(_0x9d938e,_0x13f4ba,_0x3aff89);
return!0x1;

}:function(_0x19b433,_0x871e70,_0x28b479){
var _0xec143a,_0x1e539a,_0x11f2de,_0x486b3f=[_0x2f1f4d,_0x3466ed];
if(_0x28b479)for(;
_0x19b433=_0x19b433[_0x40de55];
){
if((0x1===_0x19b433['nodeType']||_0xee7890)&&_0x1d7b5d(_0x19b433,_0x871e70,_0x28b479))return!0x0;

}else for(;
_0x19b433=_0x19b433[_0x40de55];
)if(0x1===_0x19b433['nodeType']||_0xee7890)if(_0x11f2de=_0x19b433[_0x195fed]||(_0x19b433[_0x195fed]={

}),_0x1e539a=_0x11f2de[_0x19b433['uniqueID']]||(_0x11f2de[_0x19b433['uniqueID']]={

}),_0x4566ed&&_0x4566ed===_0x19b433['nodeName']['toLowerCase']())_0x19b433=_0x19b433[_0x40de55]||_0x19b433;
else{
if((_0xec143a=_0x1e539a[_0x277b10])&&_0xec143a[0x0]===_0x2f1f4d&&_0xec143a[0x1]===_0x3466ed)return _0x486b3f[0x2]=_0xec143a[0x2];
if(_0x1e539a[_0x277b10]=_0x486b3f,_0x486b3f[0x2]=_0x1d7b5d(_0x19b433,_0x871e70,_0x28b479))return!0x0;

}return!0x1;

};

},_0x435299=function(_0x5b0a6e){
return 0x1<_0x5b0a6e['length']?function(_0x56ab7b,_0x19fe94,_0x51d81a){
for(var _0x5b4f94=_0x5b0a6e['length'];
_0x5b4f94--;
)if(!_0x5b0a6e[_0x5b4f94](_0x56ab7b,_0x19fe94,_0x51d81a))return!0x1;
return!0x0;

}:_0x5b0a6e[0x0];

},_0xda8021=function(_0x29fc41,_0x4cd670,_0x476e2b,_0x573ef6,_0x5643d1){
for(var _0x29e644,_0x5f095f=[],_0x5ddd14=0x0,_0x358f41=_0x29fc41['length'],_0x2aaacd=null!=_0x4cd670;
_0x5ddd14<_0x358f41;
_0x5ddd14++)(_0x29e644=_0x29fc41[_0x5ddd14])&&(_0x476e2b&&!_0x476e2b(_0x29e644,_0x573ef6,_0x5643d1)||(_0x5f095f['push'](_0x29e644),_0x2aaacd&&_0x4cd670['push'](_0x5ddd14)));
return _0x5f095f;

},_0xdf5a79=function(_0x172c43,_0x5b554c,_0x3cbc9c,_0x2ee4d4,_0x1a22c5,_0x2a7f1a){
return _0x2ee4d4&&!_0x2ee4d4[_0x195fed]&&(_0x2ee4d4=_0xdf5a79(_0x2ee4d4)),_0x1a22c5&&!_0x1a22c5[_0x195fed]&&(_0x1a22c5=_0xdf5a79(_0x1a22c5,_0x2a7f1a)),_0x4242e2(function(_0x34979c,_0x3e5de0,_0x2f097d,_0x346588){
var _0x11d538,_0x2baeda,_0x10860c=[],_0x13b29d=[],_0x377308=_0x3e5de0['length'],_0x535993;
if(!(_0x535993=_0x34979c)){
_0x535993=_0x5b554c||'*';
for(var _0x2d20f1=_0x2f097d['nodeType']?[_0x2f097d]:_0x2f097d,_0x5bf900=[],_0x8ec442=0x0,_0x341e4c=_0x2d20f1['length'];
_0x8ec442<_0x341e4c;
_0x8ec442++)_0x39e4be(_0x535993,_0x2d20f1[_0x8ec442],_0x5bf900);
_0x535993=_0x5bf900;

}_0x535993=!_0x172c43||!_0x34979c&&_0x5b554c?_0x535993:_0xda8021(_0x535993,_0x10860c,_0x172c43,_0x2f097d,_0x346588);
_0x2d20f1=_0x3cbc9c?_0x1a22c5||(_0x34979c?_0x172c43:_0x377308||_0x2ee4d4)?[]:_0x3e5de0:_0x535993;
if(_0x3cbc9c&&_0x3cbc9c(_0x535993,_0x2d20f1,_0x2f097d,_0x346588),_0x2ee4d4){
_0x11d538=_0xda8021(_0x2d20f1,_0x13b29d);
_0x2ee4d4(_0x11d538,[],_0x2f097d,_0x346588);
for(_0x2f097d=_0x11d538['length'];
_0x2f097d--;
)(_0x2baeda=_0x11d538[_0x2f097d])&&(_0x2d20f1[_0x13b29d[_0x2f097d]]=!(_0x535993[_0x13b29d[_0x2f097d]]=_0x2baeda));

}if(_0x34979c){
if(_0x1a22c5||_0x172c43){
if(_0x1a22c5){
_0x11d538=[];
for(_0x2f097d=_0x2d20f1['length'];
_0x2f097d--;
)(_0x2baeda=_0x2d20f1[_0x2f097d])&&_0x11d538['push'](_0x535993[_0x2f097d]=_0x2baeda);
_0x1a22c5(null,_0x2d20f1=[],_0x11d538,_0x346588);

}for(_0x2f097d=_0x2d20f1['length'];
_0x2f097d--;
)(_0x2baeda=_0x2d20f1[_0x2f097d])&&-0x1<(_0x11d538=_0x1a22c5?_0x3ae18b(_0x34979c,_0x2baeda):_0x10860c[_0x2f097d])&&(_0x34979c[_0x11d538]=!(_0x3e5de0[_0x11d538]=_0x2baeda));

}
}else _0x2d20f1=_0xda8021(_0x2d20f1===_0x3e5de0?_0x2d20f1['splice'](_0x377308,_0x2d20f1['length']):_0x2d20f1),_0x1a22c5?_0x1a22c5(null,_0x3e5de0,_0x2d20f1,_0x346588):_0x221ea5['apply'](_0x3e5de0,_0x2d20f1);

});

},_0x173782=function(_0x23cde5){
var _0x389e1c,_0x45e996,_0x57b936,_0x1e666b=_0x23cde5['length'],_0x40701a=_0x258b3c['relative'][_0x23cde5[0x0]['type']];
_0x45e996=_0x40701a||_0x258b3c['relative']['\x20'];
for(var _0x3f0982=_0x40701a?0x1:0x0,_0x47a73a=_0x518599(function(_0xc5ef0){
return _0xc5ef0===_0x389e1c;

},_0x45e996,!0x0),_0x4b28c2=_0x518599(function(_0x46dace){
return-0x1<_0x3ae18b(_0x389e1c,_0x46dace);

},_0x45e996,!0x0),_0x40fcd2=[function(_0x12fede,_0x3e3c3f,_0x1f2148){
_0x12fede=!_0x40701a&&(_0x1f2148||_0x3e3c3f!==_0x44fdf8)||((_0x389e1c=_0x3e3c3f)['nodeType']?_0x47a73a(_0x12fede,_0x3e3c3f,_0x1f2148):_0x4b28c2(_0x12fede,_0x3e3c3f,_0x1f2148));
return _0x389e1c=null,_0x12fede;

}];
_0x3f0982<_0x1e666b;
_0x3f0982++)if(_0x45e996=_0x258b3c['relative'][_0x23cde5[_0x3f0982]['type']])_0x40fcd2=[_0x518599(_0x435299(_0x40fcd2),_0x45e996)];
else{
if(_0x45e996=_0x258b3c['filter'][_0x23cde5[_0x3f0982]['type']]['apply'](null,_0x23cde5[_0x3f0982]['matches']),_0x45e996[_0x195fed]){
for(_0x57b936=++_0x3f0982;
_0x57b936<_0x1e666b&&!_0x258b3c['relative'][_0x23cde5[_0x57b936]['type']];
_0x57b936++);
return _0xdf5a79(0x1<_0x3f0982&&_0x435299(_0x40fcd2),0x1<_0x3f0982&&_0x133708(_0x23cde5['slice'](0x0,_0x3f0982-0x1)['concat']({
'value':'\x20'===_0x23cde5[_0x3f0982-0x2]['type']?'*':''
}))['replace'](_0x350899,'$1'),_0x45e996,_0x3f0982<_0x57b936&&_0x173782(_0x23cde5['slice'](_0x3f0982,_0x57b936)),_0x57b936<_0x1e666b&&_0x173782(_0x23cde5=_0x23cde5['slice'](_0x57b936)),_0x57b936<_0x1e666b&&_0x133708(_0x23cde5));

}_0x40fcd2['push'](_0x45e996);

}return _0x435299(_0x40fcd2);

},_0x46faca,_0x453edb,_0x258b3c,_0x24abf9,_0x56fd06,_0x59d1c5,_0x1d5e30,_0x2f69ea,_0x44fdf8,_0x38db73,_0x35f78a,_0x4871b9,_0x466854,_0x404d7c,_0x1c7ff4,_0xea02fc,_0x3d7ffc,_0x21d11a,_0x324768,_0x195fed='sizzle'+0x1*new Date(),_0x354f6d=_0x1d7526['document'],_0x2f1f4d=0x0,_0x106946=0x0,_0x2888bd=_0x273bd9(),_0x24ac90=_0x273bd9(),_0x2d40c0=_0x273bd9(),_0x2bca7f=function(_0x44f887,_0x5a5dcd){
return _0x44f887===_0x5a5dcd&&(_0x35f78a=!0x0),0x0;

},_0x4d43ae={

}['hasOwnProperty'],_0x404712=[],_0x51cf10=_0x404712['pop'],_0xcd295b=_0x404712['push'],_0x221ea5=_0x404712['push'],_0xf9c95f=_0x404712['slice'],_0x3ae18b=function(_0x8d9708,_0x27cc66){
for(var _0x5abe48=0x0,_0x3a6046=_0x8d9708['length'];
_0x5abe48<_0x3a6046;
_0x5abe48++)if(_0x8d9708[_0x5abe48]===_0x27cc66)return _0x5abe48;
return-0x1;

},_0x27015a=/[\x20\t\r\n\f]+/g,_0x350899=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x2bd21d=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x55ca50=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x5d0ced=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x1acf31=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x58fde5=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x5d8586={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x4c57a1=/^(?:input|select|textarea|button)$/i,_0x1a7c5b=/^h\d$/i,_0x16ad55=/^[^{
]+\{
\s*\[native \w/,_0xa6d470=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x1ab29e=/[+~]/,_0x54ebcc=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x4fddc8=function(_0x2a0fc7,_0x374b33,_0x399e55){
_0x2a0fc7='0x'+_0x374b33-0x10000;
return _0x2a0fc7!==_0x2a0fc7||_0x399e55?_0x374b33:0x0>_0x2a0fc7?String['fromCharCode'](_0x2a0fc7+0x10000):String['fromCharCode'](_0x2a0fc7>>0xa|0xd800,0x3ff&_0x2a0fc7|0xdc00);

},_0x2d70db=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x5c3785=function(_0x49546f,_0x3c5054){
return _0x3c5054?' '===_0x49546f?'�':_0x49546f['slice'](0x0,-0x1)+'\x5c'+_0x49546f['charCodeAt'](_0x49546f['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x49546f;

},_0x41795c=function(){
_0x4871b9();

},_0x31ef46=_0x518599(function(_0xb81927){
return!0x0===_0xb81927['disabled']&&('form'in _0xb81927||'label'in _0xb81927);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x221ea5['apply'](_0x404712=_0xf9c95f['call'](_0x354f6d['childNodes']),_0x354f6d['childNodes']),_0x404712[_0x354f6d['childNodes']['length']]['nodeType'];

}catch(_0x3d34b7){
_0x221ea5={
'apply':_0x404712['length']?function(_0x343a7b,_0x287bba){
_0xcd295b['apply'](_0x343a7b,_0xf9c95f['call'](_0x287bba));

}:function(_0x412c50,_0x9c8634){
for(var _0x3702be=_0x412c50['length'],_0x25032d=0x0;
_0x412c50[_0x3702be++]=_0x9c8634[_0x25032d++];
);
_0x412c50['length']=_0x3702be-0x1;

}
};

}_0x453edb=_0x39e4be['support']={

};
_0x56fd06=_0x39e4be['isXML']=function(_0x21fc25){
_0x21fc25=_0x21fc25&&(_0x21fc25['ownerDocument']||_0x21fc25)['documentElement'];
return!!_0x21fc25&&'HTML'!==_0x21fc25['nodeName'];

};
_0x4871b9=_0x39e4be['setDocument']=function(_0x2fb3e2){
var _0x4343a6,_0x2d4c71;
_0x2fb3e2=_0x2fb3e2?_0x2fb3e2['ownerDocument']||_0x2fb3e2:_0x354f6d;
return _0x2fb3e2!==_0x466854&&0x9===_0x2fb3e2['nodeType']&&_0x2fb3e2['documentElement']?(_0x466854=_0x2fb3e2,_0x404d7c=_0x466854['documentElement'],_0x1c7ff4=!_0x56fd06(_0x466854),_0x354f6d!==_0x466854&&(_0x2d4c71=_0x466854['defaultView'])&&_0x2d4c71['top']!==_0x2d4c71&&(_0x2d4c71['addEventListener']?_0x2d4c71['addEventListener']('unload',_0x41795c,!0x1):_0x2d4c71['attachEvent']&&_0x2d4c71['attachEvent']('onunload',_0x41795c)),_0x453edb['attributes']=_0x809eba(function(_0x3254c7){
return _0x3254c7['className']='i',!_0x3254c7['getAttribute']('className');

}),_0x453edb['getElementsByTagName']=_0x809eba(function(_0x21faac){
return _0x21faac['appendChild'](_0x466854['createComment']('')),!_0x21faac['getElementsByTagName']('*')['length'];

}),_0x453edb['getElementsByClassName']=_0x16ad55['test'](_0x466854['getElementsByClassName']),_0x453edb['getById']=_0x809eba(function(_0x2f03ba){
return _0x404d7c['appendChild'](_0x2f03ba)['id']=_0x195fed,!_0x466854['getElementsByName']||!_0x466854['getElementsByName'](_0x195fed)['length'];

}),_0x453edb['getById']?(_0x258b3c['filter']['ID']=function(_0x4c1714){
var _0x1b7d45=_0x4c1714['replace'](_0x54ebcc,_0x4fddc8);
return function(_0x4a732d){
return _0x4a732d['getAttribute']('id')===_0x1b7d45;

};

},_0x258b3c['find']['ID']=function(_0x5d8258,_0x19a413){
if('undefined'!=typeof _0x19a413['getElementById']&&_0x1c7ff4){
var _0x5da845=_0x19a413['getElementById'](_0x5d8258);
return _0x5da845?[_0x5da845]:[];

}
}):(_0x258b3c['filter']['ID']=function(_0x333eeb){
var _0x3edb83=_0x333eeb['replace'](_0x54ebcc,_0x4fddc8);
return function(_0x18d281){
return(_0x18d281='undefined'!=typeof _0x18d281['getAttributeNode']&&_0x18d281['getAttributeNode']('id'))&&_0x18d281['value']===_0x3edb83;

};

},_0x258b3c['find']['ID']=function(_0x5e3afd,_0x1a5047){
if('undefined'!=typeof _0x1a5047['getElementById']&&_0x1c7ff4){
var _0x14f5f7,_0x462c0c,_0x446bed,_0x4b5b6b=_0x1a5047['getElementById'](_0x5e3afd);
if(_0x4b5b6b){
if(_0x14f5f7=_0x4b5b6b['getAttributeNode']('id'),_0x14f5f7&&_0x14f5f7['value']===_0x5e3afd)return[_0x4b5b6b];
_0x446bed=_0x1a5047['getElementsByName'](_0x5e3afd);
for(_0x462c0c=0x0;
_0x4b5b6b=_0x446bed[_0x462c0c++];
)if(_0x14f5f7=_0x4b5b6b['getAttributeNode']('id'),_0x14f5f7&&_0x14f5f7['value']===_0x5e3afd)return[_0x4b5b6b];

}return[];

}
}),_0x258b3c['find']['TAG']=_0x453edb['getElementsByTagName']?function(_0x1a3dab,_0x4fa5c6){
return'undefined'!=typeof _0x4fa5c6['getElementsByTagName']?_0x4fa5c6['getElementsByTagName'](_0x1a3dab):_0x453edb['qsa']?_0x4fa5c6['querySelectorAll'](_0x1a3dab):void 0x0;

}:function(_0x345568,_0xe804a){
var _0x158afc,_0x5095d5=[],_0x46070c=0x0,_0x49f18d=_0xe804a['getElementsByTagName'](_0x345568);
if('*'===_0x345568){
for(;
_0x158afc=_0x49f18d[_0x46070c++];
)0x1===_0x158afc['nodeType']&&_0x5095d5['push'](_0x158afc);
return _0x5095d5;

}return _0x49f18d;

},_0x258b3c['find']['CLASS']=_0x453edb['getElementsByClassName']&&function(_0x15c166,_0x5a61e1){
if('undefined'!=typeof _0x5a61e1['getElementsByClassName']&&_0x1c7ff4)return _0x5a61e1['getElementsByClassName'](_0x15c166);

},_0x3d7ffc=[],_0xea02fc=[],(_0x453edb['qsa']=_0x16ad55['test'](_0x466854['querySelectorAll']))&&(_0x809eba(function(_0x21f8af){
_0x404d7c['appendChild'](_0x21f8af)['innerHTML']='<a\x20id=\x27'+_0x195fed+'\x27></a><select\x20id=\x27'+_0x195fed+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x21f8af['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0xea02fc['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x21f8af['querySelectorAll']('[selected]')['length']||_0xea02fc['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x21f8af['querySelectorAll']('[id~='+_0x195fed+'-]')['length']||_0xea02fc['push']('~=');
_0x21f8af['querySelectorAll'](':checked')['length']||_0xea02fc['push'](':checked');
_0x21f8af['querySelectorAll']('a#'+_0x195fed+'+*')['length']||_0xea02fc['push']('.#.+[+~]');

}),_0x809eba(function(_0x3f5abd){
_0x3f5abd['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x4dd765=_0x466854['createElement']('input');
_0x4dd765['setAttribute']('type','hidden');
_0x3f5abd['appendChild'](_0x4dd765)['setAttribute']('name','D');
_0x3f5abd['querySelectorAll']('[name=d]')['length']&&_0xea02fc['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x3f5abd['querySelectorAll'](':enabled')['length']&&_0xea02fc['push'](':enabled',':disabled');
_0x404d7c['appendChild'](_0x3f5abd)['disabled']=!0x0;
0x2!==_0x3f5abd['querySelectorAll'](':disabled')['length']&&_0xea02fc['push'](':enabled',':disabled');
_0x3f5abd['querySelectorAll']('*,:x');
_0xea02fc['push'](',.*:');

})),(_0x453edb['matchesSelector']=_0x16ad55['test'](_0x21d11a=_0x404d7c['matches']||_0x404d7c['webkitMatchesSelector']||_0x404d7c['mozMatchesSelector']||_0x404d7c['oMatchesSelector']||_0x404d7c['msMatchesSelector']))&&_0x809eba(function(_0x332212){
_0x453edb['disconnectedMatch']=_0x21d11a['call'](_0x332212,'*');
_0x21d11a['call'](_0x332212,'[s!=\x27\x27]:x');
_0x3d7ffc['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0xea02fc=_0xea02fc['length']&&RegExp(_0xea02fc['join']('|')),_0x3d7ffc=_0x3d7ffc['length']&&RegExp(_0x3d7ffc['join']('|')),_0x4343a6=_0x16ad55['test'](_0x404d7c['compareDocumentPosition']),_0x324768=_0x4343a6||_0x16ad55['test'](_0x404d7c['contains'])?function(_0x51f56a,_0x530ad3){
var _0x2d0519=0x9===_0x51f56a['nodeType']?_0x51f56a['documentElement']:_0x51f56a,_0x3ff349=_0x530ad3&&_0x530ad3['parentNode'];
return _0x51f56a===_0x3ff349||!(!_0x3ff349||0x1!==_0x3ff349['nodeType']||!(_0x2d0519['contains']?_0x2d0519['contains'](_0x3ff349):_0x51f56a['compareDocumentPosition']&&0x10&_0x51f56a['compareDocumentPosition'](_0x3ff349)));

}:function(_0x5d2bfc,_0x2d60f7){
if(_0x2d60f7)for(;
_0x2d60f7=_0x2d60f7['parentNode'];
)if(_0x2d60f7===_0x5d2bfc)return!0x0;
return!0x1;

},_0x2bca7f=_0x4343a6?function(_0x1cca17,_0x41154a){
if(_0x1cca17===_0x41154a)return _0x35f78a=!0x0,0x0;
var _0x23f194=!_0x1cca17['compareDocumentPosition']-!_0x41154a['compareDocumentPosition'];
return _0x23f194?_0x23f194:(_0x23f194=(_0x1cca17['ownerDocument']||_0x1cca17)===(_0x41154a['ownerDocument']||_0x41154a)?_0x1cca17['compareDocumentPosition'](_0x41154a):0x1,0x1&_0x23f194||!_0x453edb['sortDetached']&&_0x41154a['compareDocumentPosition'](_0x1cca17)===_0x23f194?_0x1cca17===_0x466854||_0x1cca17['ownerDocument']===_0x354f6d&&_0x324768(_0x354f6d,_0x1cca17)?-0x1:_0x41154a===_0x466854||_0x41154a['ownerDocument']===_0x354f6d&&_0x324768(_0x354f6d,_0x41154a)?0x1:_0x38db73?_0x3ae18b(_0x38db73,_0x1cca17)-_0x3ae18b(_0x38db73,_0x41154a):0x0:0x4&_0x23f194?-0x1:0x1);

}:function(_0x3e18b1,_0x198eab){
if(_0x3e18b1===_0x198eab)return _0x35f78a=!0x0,0x0;
var _0x28eb7d,_0x6386f7=0x0;
_0x28eb7d=_0x3e18b1['parentNode'];
var _0x20964=_0x198eab['parentNode'],_0x4b2311=[_0x3e18b1],_0x42cf3c=[_0x198eab];
if(!_0x28eb7d||!_0x20964)return _0x3e18b1===_0x466854?-0x1:_0x198eab===_0x466854?0x1:_0x28eb7d?-0x1:_0x20964?0x1:_0x38db73?_0x3ae18b(_0x38db73,_0x3e18b1)-_0x3ae18b(_0x38db73,_0x198eab):0x0;
if(_0x28eb7d===_0x20964)return _0x4b8887(_0x3e18b1,_0x198eab);
for(_0x28eb7d=_0x3e18b1;
_0x28eb7d=_0x28eb7d['parentNode'];
)_0x4b2311['unshift'](_0x28eb7d);
for(_0x28eb7d=_0x198eab;
_0x28eb7d=_0x28eb7d['parentNode'];
)_0x42cf3c['unshift'](_0x28eb7d);
for(;
_0x4b2311[_0x6386f7]===_0x42cf3c[_0x6386f7];
)_0x6386f7++;
return _0x6386f7?_0x4b8887(_0x4b2311[_0x6386f7],_0x42cf3c[_0x6386f7]):_0x4b2311[_0x6386f7]===_0x354f6d?-0x1:_0x42cf3c[_0x6386f7]===_0x354f6d?0x1:0x0;

},_0x466854):_0x466854;

};
_0x39e4be['matches']=function(_0x3ef23d,_0x575ef2){
return _0x39e4be(_0x3ef23d,null,null,_0x575ef2);

};
_0x39e4be['matchesSelector']=function(_0x3f8681,_0xeb947a){
if((_0x3f8681['ownerDocument']||_0x3f8681)!==_0x466854&&_0x4871b9(_0x3f8681),_0xeb947a=_0xeb947a['replace'](_0x5d0ced,'=\x27$1\x27]'),_0x453edb['matchesSelector']&&_0x1c7ff4&&!_0x2d40c0[_0xeb947a+'\x20']&&(!_0x3d7ffc||!_0x3d7ffc['test'](_0xeb947a))&&(!_0xea02fc||!_0xea02fc['test'](_0xeb947a)))try{
var _0x56bd1c=_0x21d11a['call'](_0x3f8681,_0xeb947a);
if(_0x56bd1c||_0x453edb['disconnectedMatch']||_0x3f8681['document']&&0xb!==_0x3f8681['document']['nodeType'])return _0x56bd1c;

}catch(_0x574084){

}return 0x0<_0x39e4be(_0xeb947a,_0x466854,null,[_0x3f8681])['length'];

};
_0x39e4be['contains']=function(_0x11851c,_0x33bbce){
return(_0x11851c['ownerDocument']||_0x11851c)!==_0x466854&&_0x4871b9(_0x11851c),_0x324768(_0x11851c,_0x33bbce);

};
_0x39e4be['attr']=function(_0x4a27fa,_0x124227){
(_0x4a27fa['ownerDocument']||_0x4a27fa)!==_0x466854&&_0x4871b9(_0x4a27fa);
var _0x40c52c=_0x258b3c['attrHandle'][_0x124227['toLowerCase']()],_0x40c52c=_0x40c52c&&_0x4d43ae['call'](_0x258b3c['attrHandle'],_0x124227['toLowerCase']())?_0x40c52c(_0x4a27fa,_0x124227,!_0x1c7ff4):void 0x0;
return void 0x0!==_0x40c52c?_0x40c52c:_0x453edb['attributes']||!_0x1c7ff4?_0x4a27fa['getAttribute'](_0x124227):(_0x40c52c=_0x4a27fa['getAttributeNode'](_0x124227))&&_0x40c52c['specified']?_0x40c52c['value']:null;

};
_0x39e4be['escape']=function(_0x4e895b){
return(_0x4e895b+'')['replace'](_0x2d70db,_0x5c3785);

};
_0x39e4be['error']=function(_0x3b22c9){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x3b22c9);

};
_0x39e4be['uniqueSort']=function(_0x171d54){
var _0x42e04f,_0x148125=[],_0xff4008=0x0,_0x1dae1e=0x0;
if(_0x35f78a=!_0x453edb['detectDuplicates'],_0x38db73=!_0x453edb['sortStable']&&_0x171d54['slice'](0x0),_0x171d54['sort'](_0x2bca7f),_0x35f78a){
for(;
_0x42e04f=_0x171d54[_0x1dae1e++];
)_0x42e04f===_0x171d54[_0x1dae1e]&&(_0xff4008=_0x148125['push'](_0x1dae1e));
for(;
_0xff4008--;
)_0x171d54['splice'](_0x148125[_0xff4008],0x1);

}return _0x38db73=null,_0x171d54;

};
_0x24abf9=_0x39e4be['getText']=function(_0x3b145b){
var _0x4b28a7,_0x57843f='',_0x21e5a2=0x0;
if(_0x4b28a7=_0x3b145b['nodeType'])if(0x1===_0x4b28a7||0x9===_0x4b28a7||0xb===_0x4b28a7){
if('string'==typeof _0x3b145b['textContent'])return _0x3b145b['textContent'];
for(_0x3b145b=_0x3b145b['firstChild'];
_0x3b145b;
_0x3b145b=_0x3b145b['nextSibling'])_0x57843f+=_0x24abf9(_0x3b145b);

}else{
if(0x3===_0x4b28a7||0x4===_0x4b28a7)return _0x3b145b['nodeValue'];

}else for(;
_0x4b28a7=_0x3b145b[_0x21e5a2++];
)_0x57843f+=_0x24abf9(_0x4b28a7);
return _0x57843f;

};
_0x258b3c=_0x39e4be['selectors']={
'cacheLength':0x32,'createPseudo':_0x4242e2,'match':_0x5d8586,'attrHandle':{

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
'ATTR':function(_0x46e699){
return _0x46e699[0x1]=_0x46e699[0x1]['replace'](_0x54ebcc,_0x4fddc8),_0x46e699[0x3]=(_0x46e699[0x3]||_0x46e699[0x4]||_0x46e699[0x5]||'')['replace'](_0x54ebcc,_0x4fddc8),'~='===_0x46e699[0x2]&&(_0x46e699[0x3]='\x20'+_0x46e699[0x3]+'\x20'),_0x46e699['slice'](0x0,0x4);

},'CHILD':function(_0x26b6aa){
return _0x26b6aa[0x1]=_0x26b6aa[0x1]['toLowerCase'](),'nth'===_0x26b6aa[0x1]['slice'](0x0,0x3)?(_0x26b6aa[0x3]||_0x39e4be['error'](_0x26b6aa[0x0]),_0x26b6aa[0x4]=+(_0x26b6aa[0x4]?_0x26b6aa[0x5]+(_0x26b6aa[0x6]||0x1):0x2*('even'===_0x26b6aa[0x3]||'odd'===_0x26b6aa[0x3])),_0x26b6aa[0x5]=+(_0x26b6aa[0x7]+_0x26b6aa[0x8]||'odd'===_0x26b6aa[0x3])):_0x26b6aa[0x3]&&_0x39e4be['error'](_0x26b6aa[0x0]),_0x26b6aa;

},'PSEUDO':function(_0x58d1bf){
var _0x5c7df5,_0x5a9863=!_0x58d1bf[0x6]&&_0x58d1bf[0x2];
return _0x5d8586['CHILD']['test'](_0x58d1bf[0x0])?null:(_0x58d1bf[0x3]?_0x58d1bf[0x2]=_0x58d1bf[0x4]||_0x58d1bf[0x5]||'':_0x5a9863&&_0x1acf31['test'](_0x5a9863)&&(_0x5c7df5=_0x59d1c5(_0x5a9863,!0x0))&&(_0x5c7df5=_0x5a9863['indexOf'](')',_0x5a9863['length']-_0x5c7df5)-_0x5a9863['length'])&&(_0x58d1bf[0x0]=_0x58d1bf[0x0]['slice'](0x0,_0x5c7df5),_0x58d1bf[0x2]=_0x5a9863['slice'](0x0,_0x5c7df5)),_0x58d1bf['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x490897){
var _0x569641=_0x490897['replace'](_0x54ebcc,_0x4fddc8)['toLowerCase']();
return'*'===_0x490897?function(){
return!0x0;

}:function(_0x3a256f){
return _0x3a256f['nodeName']&&_0x3a256f['nodeName']['toLowerCase']()===_0x569641;

};

},'CLASS':function(_0x262f23){
var _0x586257=_0x2888bd[_0x262f23+'\x20'];
return _0x586257||(_0x586257=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x262f23+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x2888bd(_0x262f23,function(_0x4e45fd){
return _0x586257['test']('string'==typeof _0x4e45fd['className']&&_0x4e45fd['className']||'undefined'!=typeof _0x4e45fd['getAttribute']&&_0x4e45fd['getAttribute']('class')||'');

});

},'ATTR':function(_0x2a0640,_0x42ae9f,_0x36ea08){
return function(_0x1501e6){
_0x1501e6=_0x39e4be['attr'](_0x1501e6,_0x2a0640);
return null==_0x1501e6?'!='===_0x42ae9f:!_0x42ae9f||(_0x1501e6+='','='===_0x42ae9f?_0x1501e6===_0x36ea08:'!='===_0x42ae9f?_0x1501e6!==_0x36ea08:'^='===_0x42ae9f?_0x36ea08&&0x0===_0x1501e6['indexOf'](_0x36ea08):'*='===_0x42ae9f?_0x36ea08&&-0x1<_0x1501e6['indexOf'](_0x36ea08):'$='===_0x42ae9f?_0x36ea08&&_0x1501e6['slice'](-_0x36ea08['length'])===_0x36ea08:'~='===_0x42ae9f?-0x1<('\x20'+_0x1501e6['replace'](_0x27015a,'\x20')+'\x20')['indexOf'](_0x36ea08):'|='===_0x42ae9f&&(_0x1501e6===_0x36ea08||_0x1501e6['slice'](0x0,_0x36ea08['length']+0x1)===_0x36ea08+'-'));

};

},'CHILD':function(_0x42c1f2,_0x3196d9,_0xc45211,_0x34a402,_0x53aef9){
var _0x1d9312='nth'!==_0x42c1f2['slice'](0x0,0x3),_0x35d796='last'!==_0x42c1f2['slice'](-0x4),_0x456465='of-type'===_0x3196d9;
return 0x1===_0x34a402&&0x0===_0x53aef9?function(_0x4820e9){
return!!_0x4820e9['parentNode'];

}:function(_0x5eb7af,_0xf1e070,_0xd09850){
var _0x13e22e,_0xdca1f2,_0x1d9c5d,_0x1d86c9,_0x321392,_0x458acd;
_0xf1e070=_0x1d9312!==_0x35d796?'nextSibling':'previousSibling';
var _0x42077f=_0x5eb7af['parentNode'],_0x2d3593=_0x456465&&_0x5eb7af['nodeName']['toLowerCase']();
_0xd09850=!_0xd09850&&!_0x456465;
var _0x54b7d2=!0x1;
if(_0x42077f){
if(_0x1d9312){
for(;
_0xf1e070;
){
for(_0x1d86c9=_0x5eb7af;
_0x1d86c9=_0x1d86c9[_0xf1e070];
)if(_0x456465?_0x1d86c9['nodeName']['toLowerCase']()===_0x2d3593:0x1===_0x1d86c9['nodeType'])return!0x1;
_0x458acd=_0xf1e070='only'===_0x42c1f2&&!_0x458acd&&'nextSibling';

}return!0x0;

}if(_0x458acd=[_0x35d796?_0x42077f['firstChild']:_0x42077f['lastChild']],_0x35d796&&_0xd09850){
_0x1d86c9=_0x42077f;
_0x1d9c5d=_0x1d86c9[_0x195fed]||(_0x1d86c9[_0x195fed]={

});
_0xdca1f2=_0x1d9c5d[_0x1d86c9['uniqueID']]||(_0x1d9c5d[_0x1d86c9['uniqueID']]={

});
_0x13e22e=_0xdca1f2[_0x42c1f2]||[];
_0x54b7d2=(_0x321392=_0x13e22e[0x0]===_0x2f1f4d&&_0x13e22e[0x1])&&_0x13e22e[0x2];
for(_0x1d86c9=_0x321392&&_0x42077f['childNodes'][_0x321392];
_0x1d86c9=++_0x321392&&_0x1d86c9&&_0x1d86c9[_0xf1e070]||(_0x54b7d2=_0x321392=0x0)||_0x458acd['pop']();
)if(0x1===_0x1d86c9['nodeType']&&++_0x54b7d2&&_0x1d86c9===_0x5eb7af){
_0xdca1f2[_0x42c1f2]=[_0x2f1f4d,_0x321392,_0x54b7d2];
break;

}
}else if(_0xd09850&&(_0x1d86c9=_0x5eb7af,_0x1d9c5d=_0x1d86c9[_0x195fed]||(_0x1d86c9[_0x195fed]={

}),_0xdca1f2=_0x1d9c5d[_0x1d86c9['uniqueID']]||(_0x1d9c5d[_0x1d86c9['uniqueID']]={

}),_0x13e22e=_0xdca1f2[_0x42c1f2]||[],_0x321392=_0x13e22e[0x0]===_0x2f1f4d&&_0x13e22e[0x1],_0x54b7d2=_0x321392),!0x1===_0x54b7d2)for(;
(_0x1d86c9=++_0x321392&&_0x1d86c9&&_0x1d86c9[_0xf1e070]||(_0x54b7d2=_0x321392=0x0)||_0x458acd['pop']())&&(!(_0x456465?_0x1d86c9['nodeName']['toLowerCase']()===_0x2d3593:0x1===_0x1d86c9['nodeType'])||!++_0x54b7d2||!(_0xd09850&&(_0x1d9c5d=_0x1d86c9[_0x195fed]||(_0x1d86c9[_0x195fed]={

}),_0xdca1f2=_0x1d9c5d[_0x1d86c9['uniqueID']]||(_0x1d9c5d[_0x1d86c9['uniqueID']]={

}),_0xdca1f2[_0x42c1f2]=[_0x2f1f4d,_0x54b7d2]),_0x1d86c9===_0x5eb7af));
);
return _0x54b7d2-=_0x53aef9,_0x54b7d2===_0x34a402||0x0===_0x54b7d2%_0x34a402&&0x0<=_0x54b7d2/_0x34a402;

}
};

},'PSEUDO':function(_0x361054,_0x1e5ad3){
var _0x1c3e26,_0x3b5ad0=_0x258b3c['pseudos'][_0x361054]||_0x258b3c['setFilters'][_0x361054['toLowerCase']()]||_0x39e4be['error']('unsupported\x20pseudo:\x20'+_0x361054);
return _0x3b5ad0[_0x195fed]?_0x3b5ad0(_0x1e5ad3):0x1<_0x3b5ad0['length']?(_0x1c3e26=[_0x361054,_0x361054,'',_0x1e5ad3],_0x258b3c['setFilters']['hasOwnProperty'](_0x361054['toLowerCase']())?_0x4242e2(function(_0x2f162e,_0x2f8fa4){
for(var _0x5ca88d,_0x317f1e=_0x3b5ad0(_0x2f162e,_0x1e5ad3),_0xc9608a=_0x317f1e['length'];
_0xc9608a--;
)_0x5ca88d=_0x3ae18b(_0x2f162e,_0x317f1e[_0xc9608a]),_0x2f162e[_0x5ca88d]=!(_0x2f8fa4[_0x5ca88d]=_0x317f1e[_0xc9608a]);

}):function(_0x39410d){
return _0x3b5ad0(_0x39410d,0x0,_0x1c3e26);

}):_0x3b5ad0;

}
},'pseudos':{
'not':_0x4242e2(function(_0x53a128){
var _0x89cb2d=[],_0x2e870a=[],_0x1fb471=_0x1d5e30(_0x53a128['replace'](_0x350899,'$1'));
return _0x1fb471[_0x195fed]?_0x4242e2(function(_0xcc8cd3,_0x58b7f7,_0x53e221,_0x979379){
var _0x1755c8;
_0x53e221=_0x1fb471(_0xcc8cd3,null,_0x979379,[]);
for(_0x979379=_0xcc8cd3['length'];
_0x979379--;
)(_0x1755c8=_0x53e221[_0x979379])&&(_0xcc8cd3[_0x979379]=!(_0x58b7f7[_0x979379]=_0x1755c8));

}):function(_0x1f9e48,_0x346960,_0x5e80b3){
return _0x89cb2d[0x0]=_0x1f9e48,_0x1fb471(_0x89cb2d,null,_0x5e80b3,_0x2e870a),_0x89cb2d[0x0]=null,!_0x2e870a['pop']();

};

}),'has':_0x4242e2(function(_0x5c2f40){
return function(_0x4d67fe){
return 0x0<_0x39e4be(_0x5c2f40,_0x4d67fe)['length'];

};

}),'contains':_0x4242e2(function(_0x25cfa8){
return _0x25cfa8=_0x25cfa8['replace'](_0x54ebcc,_0x4fddc8),function(_0x5b2ac5){
return-0x1<(_0x5b2ac5['textContent']||_0x5b2ac5['innerText']||_0x24abf9(_0x5b2ac5))['indexOf'](_0x25cfa8);

};

}),'lang':_0x4242e2(function(_0xc41f94){
return _0x58fde5['test'](_0xc41f94||'')||_0x39e4be['error']('unsupported\x20lang:\x20'+_0xc41f94),_0xc41f94=_0xc41f94['replace'](_0x54ebcc,_0x4fddc8)['toLowerCase'](),function(_0x41e393){
var _0x58087a;
do if(_0x58087a=_0x1c7ff4?_0x41e393['lang']:_0x41e393['getAttribute']('xml:lang')||_0x41e393['getAttribute']('lang'))return _0x58087a=_0x58087a['toLowerCase'](),_0x58087a===_0xc41f94||0x0===_0x58087a['indexOf'](_0xc41f94+'-');
while((_0x41e393=_0x41e393['parentNode'])&&0x1===_0x41e393['nodeType']);
return!0x1;

};

}),'target':function(_0x53f6d9){
var _0x5349ec=_0x1d7526['location']&&_0x1d7526['location']['hash'];
return _0x5349ec&&_0x5349ec['slice'](0x1)===_0x53f6d9['id'];

},'root':function(_0x20c051){
return _0x20c051===_0x404d7c;

},'focus':function(_0x178d4b){
return _0x178d4b===_0x466854['activeElement']&&(!_0x466854['hasFocus']||_0x466854['hasFocus']())&&!(!_0x178d4b['type']&&!_0x178d4b['href']&&!~_0x178d4b['tabIndex']);

},'enabled':_0xe25e23(!0x1),'disabled':_0xe25e23(!0x0),'checked':function(_0x43c204){
var _0x430e34=_0x43c204['nodeName']['toLowerCase']();
return'input'===_0x430e34&&!!_0x43c204['checked']||'option'===_0x430e34&&!!_0x43c204['selected'];

},'selected':function(_0x575fbb){
return _0x575fbb['parentNode']&&_0x575fbb['parentNode']['selectedIndex'],!0x0===_0x575fbb['selected'];

},'empty':function(_0xf8b9b0){
for(_0xf8b9b0=_0xf8b9b0['firstChild'];
_0xf8b9b0;
_0xf8b9b0=_0xf8b9b0['nextSibling'])if(0x6>_0xf8b9b0['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x455777){
return!_0x258b3c['pseudos']['empty'](_0x455777);

},'header':function(_0x35c6f9){
return _0x1a7c5b['test'](_0x35c6f9['nodeName']);

},'input':function(_0x4eb627){
return _0x4c57a1['test'](_0x4eb627['nodeName']);

},'button':function(_0x5a705c){
var _0x45ca24=_0x5a705c['nodeName']['toLowerCase']();
return'input'===_0x45ca24&&'button'===_0x5a705c['type']||'button'===_0x45ca24;

},'text':function(_0x76100b){
var _0x1f5f1b;
return'input'===_0x76100b['nodeName']['toLowerCase']()&&'text'===_0x76100b['type']&&(null==(_0x1f5f1b=_0x76100b['getAttribute']('type'))||'text'===_0x1f5f1b['toLowerCase']());

},'first':_0x53bf50(function(){
return[0x0];

}),'last':_0x53bf50(function(_0xcc2584,_0xfcb936){
return[_0xfcb936-0x1];

}),'eq':_0x53bf50(function(_0x54908e,_0x4b1601,_0x4b3580){
return[0x0>_0x4b3580?_0x4b3580+_0x4b1601:_0x4b3580];

}),'even':_0x53bf50(function(_0x2fc2dc,_0x620903){
for(var _0xae70a=0x0;
_0xae70a<_0x620903;
_0xae70a+=0x2)_0x2fc2dc['push'](_0xae70a);
return _0x2fc2dc;

}),'odd':_0x53bf50(function(_0x414c08,_0xa0f28d){
for(var _0x56b958=0x1;
_0x56b958<_0xa0f28d;
_0x56b958+=0x2)_0x414c08['push'](_0x56b958);
return _0x414c08;

}),'lt':_0x53bf50(function(_0x563f48,_0x422066,_0x32b84e){
for(_0x422066=0x0>_0x32b84e?_0x32b84e+_0x422066:_0x32b84e;
0x0<=--_0x422066;
)_0x563f48['push'](_0x422066);
return _0x563f48;

}),'gt':_0x53bf50(function(_0x1e310e,_0xfa6fb0,_0x2dae58){
for(_0x2dae58=0x0>_0x2dae58?_0x2dae58+_0xfa6fb0:_0x2dae58;
++_0x2dae58<_0xfa6fb0;
)_0x1e310e['push'](_0x2dae58);
return _0x1e310e;

})
}
};
_0x258b3c['pseudos']['nth']=_0x258b3c['pseudos']['eq'];
for(_0x46faca in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x258b3c['pseudos'][_0x46faca]=_0x457d22(_0x46faca);
for(_0x46faca in{
'submit':!0x0,'reset':!0x0
})_0x258b3c['pseudos'][_0x46faca]=_0x1ac58a(_0x46faca);
_0x11717d['prototype']=_0x258b3c['filters']=_0x258b3c['pseudos'];
_0x258b3c['setFilters']=new _0x11717d();
_0x59d1c5=_0x39e4be['tokenize']=function(_0x3d3a36,_0x144104){
var _0x20ce41,_0x5f3c4b,_0x2ffa06,_0x24bc25,_0x5203b1,_0x30ac6b,_0x2e67e4;
if(_0x5203b1=_0x24ac90[_0x3d3a36+'\x20'])return _0x144104?0x0:_0x5203b1['slice'](0x0);
_0x5203b1=_0x3d3a36;
_0x30ac6b=[];
for(_0x2e67e4=_0x258b3c['preFilter'];
_0x5203b1;
){
_0x20ce41&&!(_0x5f3c4b=_0x2bd21d['exec'](_0x5203b1))||(_0x5f3c4b&&(_0x5203b1=_0x5203b1['slice'](_0x5f3c4b[0x0]['length'])||_0x5203b1),_0x30ac6b['push'](_0x2ffa06=[]));
_0x20ce41=!0x1;
(_0x5f3c4b=_0x55ca50['exec'](_0x5203b1))&&(_0x20ce41=_0x5f3c4b['shift'](),_0x2ffa06['push']({
'value':_0x20ce41,'type':_0x5f3c4b[0x0]['replace'](_0x350899,'\x20')
}),_0x5203b1=_0x5203b1['slice'](_0x20ce41['length']));
for(_0x24bc25 in _0x258b3c['filter'])!(_0x5f3c4b=_0x5d8586[_0x24bc25]['exec'](_0x5203b1))||_0x2e67e4[_0x24bc25]&&!(_0x5f3c4b=_0x2e67e4[_0x24bc25](_0x5f3c4b))||(_0x20ce41=_0x5f3c4b['shift'](),_0x2ffa06['push']({
'value':_0x20ce41,'type':_0x24bc25,'matches':_0x5f3c4b
}),_0x5203b1=_0x5203b1['slice'](_0x20ce41['length']));
if(!_0x20ce41)break;

}return _0x144104?_0x5203b1['length']:_0x5203b1?_0x39e4be['error'](_0x3d3a36):_0x24ac90(_0x3d3a36,_0x30ac6b)['slice'](0x0);

};
_0x189751=(_0x1d5e30=_0x39e4be['compile']=function(_0x723a98,_0x4efc7c){
var _0x2ecac4,_0x457a90=[],_0x24ffd0=[],_0x35f370=_0x2d40c0[_0x723a98+'\x20'];
if(!_0x35f370){
_0x4efc7c||(_0x4efc7c=_0x59d1c5(_0x723a98));
for(_0x2ecac4=_0x4efc7c['length'];
_0x2ecac4--;
)_0x35f370=_0x173782(_0x4efc7c[_0x2ecac4]),_0x35f370[_0x195fed]?_0x457a90['push'](_0x35f370):_0x24ffd0['push'](_0x35f370);
_0x2ecac4=_0x2d40c0;
var _0x5ef74a=0x0<_0x457a90['length'],_0x1e71b1=0x0<_0x24ffd0['length'],_0x35f370=function(_0x14e4e7,_0x40333a,_0xc3785c,_0xc87daa,_0x11b514){
var _0x18a3ec,_0x7cd4e1,_0x3e7c1e,_0x3cbb1b=0x0,_0x50d5f3='0',_0xceac44=_0x14e4e7&&[],_0x53c862=[],_0x3ff233=_0x44fdf8,_0x16e270=_0x14e4e7||_0x1e71b1&&_0x258b3c['find']['TAG']('*',_0x11b514),_0x444e57=_0x2f1f4d+=null==_0x3ff233?0x1:Math['random']()||0.1,_0x2fd024=_0x16e270['length'];
for(_0x11b514&&(_0x44fdf8=_0x40333a===_0x466854||_0x40333a||_0x11b514);
_0x50d5f3!==_0x2fd024&&null!=(_0x18a3ec=_0x16e270[_0x50d5f3]);
_0x50d5f3++){
if(_0x1e71b1&&_0x18a3ec){
_0x7cd4e1=0x0;
for(_0x40333a||_0x18a3ec['ownerDocument']===_0x466854||(_0x4871b9(_0x18a3ec),_0xc3785c=!_0x1c7ff4);
_0x3e7c1e=_0x24ffd0[_0x7cd4e1++];
)if(_0x3e7c1e(_0x18a3ec,_0x40333a||_0x466854,_0xc3785c)){
_0xc87daa['push'](_0x18a3ec);
break;

}_0x11b514&&(_0x2f1f4d=_0x444e57);

}_0x5ef74a&&((_0x18a3ec=!_0x3e7c1e&&_0x18a3ec)&&_0x3cbb1b--,_0x14e4e7&&_0xceac44['push'](_0x18a3ec));

}if(_0x3cbb1b+=_0x50d5f3,_0x5ef74a&&_0x50d5f3!==_0x3cbb1b){
for(_0x7cd4e1=0x0;
_0x3e7c1e=_0x457a90[_0x7cd4e1++];
)_0x3e7c1e(_0xceac44,_0x53c862,_0x40333a,_0xc3785c);
if(_0x14e4e7){
if(0x0<_0x3cbb1b)for(;
_0x50d5f3--;
)_0xceac44[_0x50d5f3]||_0x53c862[_0x50d5f3]||(_0x53c862[_0x50d5f3]=_0x51cf10['call'](_0xc87daa));
_0x53c862=_0xda8021(_0x53c862);

}_0x221ea5['apply'](_0xc87daa,_0x53c862);
_0x11b514&&!_0x14e4e7&&0x0<_0x53c862['length']&&0x1<_0x3cbb1b+_0x457a90['length']&&_0x39e4be['uniqueSort'](_0xc87daa);

}return _0x11b514&&(_0x2f1f4d=_0x444e57,_0x44fdf8=_0x3ff233),_0xceac44;

},_0x35f370=_0x5ef74a?_0x4242e2(_0x35f370):_0x35f370,_0x35f370=_0x2ecac4(_0x723a98,_0x35f370);
_0x35f370['selector']=_0x723a98;

}return _0x35f370;

},_0x2f69ea=_0x39e4be['select']=function(_0x3eb556,_0x192438,_0x521081,_0x3cebe5){
var _0x278b10,_0x1b5b01,_0x18604f,_0x29dc11,_0x58aca4,_0x51e4ca='function'==typeof _0x3eb556&&_0x3eb556,_0x7ad46a=!_0x3cebe5&&_0x59d1c5(_0x3eb556=_0x51e4ca['selector']||_0x3eb556);
if(_0x521081=_0x521081||[],0x1===_0x7ad46a['length']){
if(_0x1b5b01=_0x7ad46a[0x0]=_0x7ad46a[0x0]['slice'](0x0),0x2<_0x1b5b01['length']&&'ID'===(_0x18604f=_0x1b5b01[0x0])['type']&&0x9===_0x192438['nodeType']&&_0x1c7ff4&&_0x258b3c['relative'][_0x1b5b01[0x1]['type']]){
if(_0x192438=(_0x258b3c['find']['ID'](_0x18604f['matches'][0x0]['replace'](_0x54ebcc,_0x4fddc8),_0x192438)||[])[0x0],!_0x192438)return _0x521081;
_0x51e4ca&&(_0x192438=_0x192438['parentNode']);
_0x3eb556=_0x3eb556['slice'](_0x1b5b01['shift']()['value']['length']);

}for(_0x278b10=_0x5d8586['needsContext']['test'](_0x3eb556)?0x0:_0x1b5b01['length'];
_0x278b10--&&!(_0x18604f=_0x1b5b01[_0x278b10],_0x258b3c['relative'][_0x29dc11=_0x18604f['type']]);
)if((_0x58aca4=_0x258b3c['find'][_0x29dc11])&&(_0x3cebe5=_0x58aca4(_0x18604f['matches'][0x0]['replace'](_0x54ebcc,_0x4fddc8),_0x1ab29e['test'](_0x1b5b01[0x0]['type'])&&_0x840e12(_0x192438['parentNode'])||_0x192438))){
if(_0x1b5b01['splice'](_0x278b10,0x1),_0x3eb556=_0x3cebe5['length']&&_0x133708(_0x1b5b01),!_0x3eb556)return _0x221ea5['apply'](_0x521081,_0x3cebe5),_0x521081;
break;

}
}return(_0x51e4ca||_0x1d5e30(_0x3eb556,_0x7ad46a))(_0x3cebe5,_0x192438,!_0x1c7ff4,_0x521081,!_0x192438||_0x1ab29e['test'](_0x3eb556)&&_0x840e12(_0x192438['parentNode'])||_0x192438),_0x521081;

},_0x453edb['sortStable']=_0x195fed['split']('')['sort'](_0x2bca7f)['join']('')===_0x195fed,_0x453edb['detectDuplicates']=!!_0x35f78a,_0x4871b9(),_0x453edb['sortDetached']=_0x809eba(function(_0x1f1b6d){
return 0x1&_0x1f1b6d['compareDocumentPosition'](_0x466854['createElement']('fieldset'));

}),_0x809eba(function(_0x234b73){
return _0x234b73['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x234b73['firstChild']['getAttribute']('href');

})||_0x167844('type|href|height|width',function(_0x1d8539,_0x107897,_0x5dfdb9){
if(!_0x5dfdb9)return _0x1d8539['getAttribute'](_0x107897,'type'===_0x107897['toLowerCase']()?0x1:0x2);

}),_0x453edb['attributes']&&_0x809eba(function(_0x274c90){
return _0x274c90['innerHTML']='<input/>',_0x274c90['firstChild']['setAttribute']('value',''),''===_0x274c90['firstChild']['getAttribute']('value');

})||_0x167844('value',function(_0x455e40,_0x4a1485,_0x304574){
if(!_0x304574&&'input'===_0x455e40['nodeName']['toLowerCase']())return _0x455e40['defaultValue'];

}),_0x809eba(function(_0x5f59a0){
return null==_0x5f59a0['getAttribute']('disabled');

})||_0x167844('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x298db0,_0x2d1048,_0x43590b){
var _0x3a93f4;
if(!_0x43590b)return!0x0===_0x298db0[_0x2d1048]?_0x2d1048['toLowerCase']():(_0x3a93f4=_0x298db0['getAttributeNode'](_0x2d1048))&&_0x3a93f4['specified']?_0x3a93f4['value']:null;

}),_0x39e4be);
_0x1f912a['find']=_0x189751;
_0x1f912a['expr']=_0x189751['selectors'];
_0x1f912a['expr'][':']=_0x1f912a['expr']['pseudos'];
_0x1f912a['uniqueSort']=_0x1f912a['unique']=_0x189751['uniqueSort'];
_0x1f912a['text']=_0x189751['getText'];
_0x1f912a['isXMLDoc']=_0x189751['isXML'];
_0x1f912a['contains']=_0x189751['contains'];
_0x1f912a['escapeSelector']=_0x189751['escape'];
var _0x1fa741=function(_0x4df076,_0xb5bba0,_0x4a8c25){
for(var _0x567821=[],_0x4b4d77=void 0x0!==_0x4a8c25;
(_0x4df076=_0x4df076[_0xb5bba0])&&0x9!==_0x4df076['nodeType'];
)if(0x1===_0x4df076['nodeType']){
if(_0x4b4d77&&_0x1f912a(_0x4df076)['is'](_0x4a8c25))break;
_0x567821['push'](_0x4df076);

}return _0x567821;

},_0x2a7784=function(_0xc55cf0,_0x399641){
for(var _0x54159e=[];
_0xc55cf0;
_0xc55cf0=_0xc55cf0['nextSibling'])0x1===_0xc55cf0['nodeType']&&_0xc55cf0!==_0x399641&&_0x54159e['push'](_0xc55cf0);
return _0x54159e;

},_0x76f1d2=_0x1f912a['expr']['match']['needsContext'],_0x24d2c7=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x396ba2=/^.[^:#\[\.,]*$/;
_0x1f912a['filter']=function(_0x4f6600,_0x888dd9,_0xbfe778){
var _0x31dbc5=_0x888dd9[0x0];
return _0xbfe778&&(_0x4f6600=':not('+_0x4f6600+')'),0x1===_0x888dd9['length']&&0x1===_0x31dbc5['nodeType']?_0x1f912a['find']['matchesSelector'](_0x31dbc5,_0x4f6600)?[_0x31dbc5]:[]:_0x1f912a['find']['matches'](_0x4f6600,_0x1f912a['grep'](_0x888dd9,function(_0x1c85f8){
return 0x1===_0x1c85f8['nodeType'];

}));

};
_0x1f912a['fn']['extend']({
'find':function(_0x51da2b){
var _0x4a35ae,_0x471d90,_0x24bc1a=this['length'],_0x4dc0bd=this;
if('string'!=typeof _0x51da2b)return this['pushStack'](_0x1f912a(_0x51da2b)['filter'](function(){
for(_0x4a35ae=0x0;
_0x4a35ae<_0x24bc1a;
_0x4a35ae++)if(_0x1f912a['contains'](_0x4dc0bd[_0x4a35ae],this))return!0x0;

}));
_0x471d90=this['pushStack']([]);
for(_0x4a35ae=0x0;
_0x4a35ae<_0x24bc1a;
_0x4a35ae++)_0x1f912a['find'](_0x51da2b,_0x4dc0bd[_0x4a35ae],_0x471d90);
return 0x1<_0x24bc1a?_0x1f912a['uniqueSort'](_0x471d90):_0x471d90;

},'filter':function(_0x108cca){
return this['pushStack'](_0xf7accf(this,_0x108cca||[],!0x1));

},'not':function(_0x4f85bb){
return this['pushStack'](_0xf7accf(this,_0x4f85bb||[],!0x0));

},'is':function(_0x1140a4){
return!!_0xf7accf(this,'string'==typeof _0x1140a4&&_0x76f1d2['test'](_0x1140a4)?_0x1f912a(_0x1140a4):_0x1140a4||[],!0x1)['length'];

}
});
var _0x44a56e,_0x153f6c=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x1f912a['fn']['init']=function(_0x302da3,_0xd24f1b,_0x5ed201){
var _0x4aed50,_0x5b6a34;
if(!_0x302da3)return this;
if(_0x5ed201=_0x5ed201||_0x44a56e,'string'==typeof _0x302da3){
if(_0x4aed50='<'===_0x302da3[0x0]&&'>'===_0x302da3[_0x302da3['length']-0x1]&&0x3<=_0x302da3['length']?[null,_0x302da3,null]:_0x153f6c['exec'](_0x302da3),!_0x4aed50||!_0x4aed50[0x1]&&_0xd24f1b)return!_0xd24f1b||_0xd24f1b['jquery']?(_0xd24f1b||_0x5ed201)['find'](_0x302da3):this['constructor'](_0xd24f1b)['find'](_0x302da3);
if(_0x4aed50[0x1]){
if(_0xd24f1b=_0xd24f1b instanceof _0x1f912a?_0xd24f1b[0x0]:_0xd24f1b,_0x1f912a['merge'](this,_0x1f912a['parseHTML'](_0x4aed50[0x1],_0xd24f1b&&_0xd24f1b['nodeType']?_0xd24f1b['ownerDocument']||_0xd24f1b:_0x649106,!0x0)),_0x24d2c7['test'](_0x4aed50[0x1])&&_0x1f912a['isPlainObject'](_0xd24f1b))for(_0x4aed50 in _0xd24f1b)_0x1f912a['isFunction'](this[_0x4aed50])?this[_0x4aed50](_0xd24f1b[_0x4aed50]):this['attr'](_0x4aed50,_0xd24f1b[_0x4aed50]);
return this;

}return _0x5b6a34=_0x649106['getElementById'](_0x4aed50[0x2]),_0x5b6a34&&(this[0x0]=_0x5b6a34,this['length']=0x1),this;

}return _0x302da3['nodeType']?(this[0x0]=_0x302da3,this['length']=0x1,this):_0x1f912a['isFunction'](_0x302da3)?void 0x0!==_0x5ed201['ready']?_0x5ed201['ready'](_0x302da3):_0x302da3(_0x1f912a):_0x1f912a['makeArray'](_0x302da3,this);

})['prototype']=_0x1f912a['fn'];
_0x44a56e=_0x1f912a(_0x649106);
var _0xd48c47=/^(?:parents|prev(?:Until|All))/,_0x2b5c39={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x1f912a['fn']['extend']({
'has':function(_0x400fe8){
var _0x461d29=_0x1f912a(_0x400fe8,this),_0x5dcf31=_0x461d29['length'];
return this['filter'](function(){
for(var _0x19af7b=0x0;
_0x19af7b<_0x5dcf31;
_0x19af7b++)if(_0x1f912a['contains'](this,_0x461d29[_0x19af7b]))return!0x0;

});

},'closest':function(_0x429ddf,_0x205842){
var _0x11b4b8,_0x313be8=0x0,_0x54f469=this['length'],_0x29b4ba=[],_0x39a1c7='string'!=typeof _0x429ddf&&_0x1f912a(_0x429ddf);
if(!_0x76f1d2['test'](_0x429ddf))for(;
_0x313be8<_0x54f469;
_0x313be8++)for(_0x11b4b8=this[_0x313be8];
_0x11b4b8&&_0x11b4b8!==_0x205842;
_0x11b4b8=_0x11b4b8['parentNode'])if(0xb>_0x11b4b8['nodeType']&&(_0x39a1c7?-0x1<_0x39a1c7['index'](_0x11b4b8):0x1===_0x11b4b8['nodeType']&&_0x1f912a['find']['matchesSelector'](_0x11b4b8,_0x429ddf))){
_0x29b4ba['push'](_0x11b4b8);
break;

}return this['pushStack'](0x1<_0x29b4ba['length']?_0x1f912a['uniqueSort'](_0x29b4ba):_0x29b4ba);

},'index':function(_0x5c681b){
return _0x5c681b?'string'==typeof _0x5c681b?_0x5a4ce3['call'](_0x1f912a(_0x5c681b),this[0x0]):_0x5a4ce3['call'](this,_0x5c681b['jquery']?_0x5c681b[0x0]:_0x5c681b):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x171c57,_0x50cb0c){
return this['pushStack'](_0x1f912a['uniqueSort'](_0x1f912a['merge'](this['get'](),_0x1f912a(_0x171c57,_0x50cb0c))));

},'addBack':function(_0xe34e79){
return this['add'](null==_0xe34e79?this['prevObject']:this['prevObject']['filter'](_0xe34e79));

}
});
_0x1f912a['each']({
'parent':function(_0x19f7ec){
return(_0x19f7ec=_0x19f7ec['parentNode'])&&0xb!==_0x19f7ec['nodeType']?_0x19f7ec:null;

},'parents':function(_0x267c8f){
return _0x1fa741(_0x267c8f,'parentNode');

},'parentsUntil':function(_0x3724ce,_0x2abb41,_0x308b9c){
return _0x1fa741(_0x3724ce,'parentNode',_0x308b9c);

},'next':function(_0x1972e7){
return _0x31507a(_0x1972e7,'nextSibling');

},'prev':function(_0xcfd45a){
return _0x31507a(_0xcfd45a,'previousSibling');

},'nextAll':function(_0x275423){
return _0x1fa741(_0x275423,'nextSibling');

},'prevAll':function(_0x555bbd){
return _0x1fa741(_0x555bbd,'previousSibling');

},'nextUntil':function(_0x65ad3a,_0x182bf,_0x38648f){
return _0x1fa741(_0x65ad3a,'nextSibling',_0x38648f);

},'prevUntil':function(_0x1d9303,_0x200511,_0x4946d5){
return _0x1fa741(_0x1d9303,'previousSibling',_0x4946d5);

},'siblings':function(_0x178b0a){
return _0x2a7784((_0x178b0a['parentNode']||{

})['firstChild'],_0x178b0a);

},'children':function(_0x4db40d){
return _0x2a7784(_0x4db40d['firstChild']);

},'contents':function(_0x2a4e00){
return _0x9a6e6c(_0x2a4e00,'iframe')?_0x2a4e00['contentDocument']:(_0x9a6e6c(_0x2a4e00,'template')&&(_0x2a4e00=_0x2a4e00['content']||_0x2a4e00),_0x1f912a['merge']([],_0x2a4e00['childNodes']));

}
},function(_0x52fbcd,_0x3fa7cd){
_0x1f912a['fn'][_0x52fbcd]=function(_0x596b39,_0xc19af2){
var _0x28ce5b=_0x1f912a['map'](this,_0x3fa7cd,_0x596b39);
return'Until'!==_0x52fbcd['slice'](-0x5)&&(_0xc19af2=_0x596b39),_0xc19af2&&'string'==typeof _0xc19af2&&(_0x28ce5b=_0x1f912a['filter'](_0xc19af2,_0x28ce5b)),0x1<this['length']&&(_0x2b5c39[_0x52fbcd]||_0x1f912a['uniqueSort'](_0x28ce5b),_0xd48c47['test'](_0x52fbcd)&&_0x28ce5b['reverse']()),this['pushStack'](_0x28ce5b);

};

});
var _0x501625=/[^\x20\t\r\n\f]+/g;
_0x1f912a['Callbacks']=function(_0x139917){
var _0x613c6f;
if('string'==typeof _0x139917){
var _0x3e8a06={

};
_0x613c6f=(_0x1f912a['each'](_0x139917['match'](_0x501625)||[],function(_0x2a1a58,_0x195ab3){
_0x3e8a06[_0x195ab3]=!0x0;

}),_0x3e8a06);

}else _0x613c6f=_0x1f912a['extend']({

},_0x139917);
_0x139917=_0x613c6f;
var _0x503576,_0xaecd9d,_0x40bd0f,_0x25d227,_0x504e64=[],_0xb2cf2=[],_0x555d16=-0x1,_0x1a6f7e=function(){
_0x25d227=_0x25d227||_0x139917['once'];
for(_0x40bd0f=_0x503576=!0x0;
_0xb2cf2['length'];
_0x555d16=-0x1)for(_0xaecd9d=_0xb2cf2['shift']();
++_0x555d16<_0x504e64['length'];
)!0x1===_0x504e64[_0x555d16]['apply'](_0xaecd9d[0x0],_0xaecd9d[0x1])&&_0x139917['stopOnFalse']&&(_0x555d16=_0x504e64['length'],_0xaecd9d=!0x1);
_0x139917['memory']||(_0xaecd9d=!0x1);
_0x503576=!0x1;
_0x25d227&&(_0x504e64=_0xaecd9d?[]:'');

},_0x6fdfca={
'add':function(){
return _0x504e64&&(_0xaecd9d&&!_0x503576&&(_0x555d16=_0x504e64['length']-0x1,_0xb2cf2['push'](_0xaecd9d)),function _0x22b4d9(_0x4072e3){
_0x1f912a['each'](_0x4072e3,function(_0x49ef3e,_0x2e64ee){
_0x1f912a['isFunction'](_0x2e64ee)?_0x139917['unique']&&_0x6fdfca['has'](_0x2e64ee)||_0x504e64['push'](_0x2e64ee):_0x2e64ee&&_0x2e64ee['length']&&'string'!==_0x1f912a['type'](_0x2e64ee)&&_0x22b4d9(_0x2e64ee);

});

}(arguments),_0xaecd9d&&!_0x503576&&_0x1a6f7e()),this;

},'remove':function(){
return _0x1f912a['each'](arguments,function(_0x35dfce,_0x2521d7){
for(var _0x4b1bc3;
-0x1<(_0x4b1bc3=_0x1f912a['inArray'](_0x2521d7,_0x504e64,_0x4b1bc3));
)_0x504e64['splice'](_0x4b1bc3,0x1),_0x4b1bc3<=_0x555d16&&_0x555d16--;

}),this;

},'has':function(_0x5bfd45){
return _0x5bfd45?-0x1<_0x1f912a['inArray'](_0x5bfd45,_0x504e64):0x0<_0x504e64['length'];

},'empty':function(){
return _0x504e64&&(_0x504e64=[]),this;

},'disable':function(){
return _0x25d227=_0xb2cf2=[],_0x504e64=_0xaecd9d='',this;

},'disabled':function(){
return!_0x504e64;

},'lock':function(){
return _0x25d227=_0xb2cf2=[],_0xaecd9d||_0x503576||(_0x504e64=_0xaecd9d=''),this;

},'locked':function(){
return!!_0x25d227;

},'fireWith':function(_0x2e3401,_0x6ecd0){
return _0x25d227||(_0x6ecd0=_0x6ecd0||[],_0x6ecd0=[_0x2e3401,_0x6ecd0['slice']?_0x6ecd0['slice']():_0x6ecd0],_0xb2cf2['push'](_0x6ecd0),_0x503576||_0x1a6f7e()),this;

},'fire':function(){
return _0x6fdfca['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x40bd0f;

}
};
return _0x6fdfca;

};
_0x1f912a['extend']({
'Deferred':function(_0xf623ae){
var _0xd5fe7e=[['notify','progress',_0x1f912a['Callbacks']('memory'),_0x1f912a['Callbacks']('memory'),0x2],['resolve','done',_0x1f912a['Callbacks']('once\x20memory'),_0x1f912a['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x1f912a['Callbacks']('once\x20memory'),_0x1f912a['Callbacks']('once\x20memory'),0x1,'rejected']],_0x449482='pending',_0x4e7fa5={
'state':function(){
return _0x449482;

},'always':function(){
return _0x93010b['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x4750a1){
return _0x4e7fa5['then'](null,_0x4750a1);

},'pipe':function(){
var _0x3a7a33=arguments;
return _0x1f912a['Deferred'](function(_0x5e82f3){
_0x1f912a['each'](_0xd5fe7e,function(_0x587c34,_0x89f78b){
var _0x3146cc=_0x1f912a['isFunction'](_0x3a7a33[_0x89f78b[0x4]])&&_0x3a7a33[_0x89f78b[0x4]];
_0x93010b[_0x89f78b[0x1]](function(){
var _0x114960=_0x3146cc&&_0x3146cc['apply'](this,arguments);
_0x114960&&_0x1f912a['isFunction'](_0x114960['promise'])?_0x114960['promise']()['progress'](_0x5e82f3['notify'])['done'](_0x5e82f3['resolve'])['fail'](_0x5e82f3['reject']):_0x5e82f3[_0x89f78b[0x0]+'With'](this,_0x3146cc?[_0x114960]:arguments);

});

});
_0x3a7a33=null;

})['promise']();

},'then':function(_0x2baf5e,_0x52caf9,_0x415fd6){
function _0x374d07(_0x22f985,_0x4b5259,_0x29a91e,_0x42e46e){
return function(){
var _0x1de497=this,_0x59f53a=arguments,_0x2cacc7=function(){
var _0x561f82,_0x258ed7;
if(!(_0x22f985<_0x57f9e2)){
if(_0x561f82=_0x29a91e['apply'](_0x1de497,_0x59f53a),_0x561f82===_0x4b5259['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x258ed7=_0x561f82&&('object'==typeof _0x561f82||'function'==typeof _0x561f82)&&_0x561f82['then'];
_0x1f912a['isFunction'](_0x258ed7)?_0x42e46e?_0x258ed7['call'](_0x561f82,_0x374d07(_0x57f9e2,_0x4b5259,_0x4a3a90,_0x42e46e),_0x374d07(_0x57f9e2,_0x4b5259,_0x42671e,_0x42e46e)):(_0x57f9e2++,_0x258ed7['call'](_0x561f82,_0x374d07(_0x57f9e2,_0x4b5259,_0x4a3a90,_0x42e46e),_0x374d07(_0x57f9e2,_0x4b5259,_0x42671e,_0x42e46e),_0x374d07(_0x57f9e2,_0x4b5259,_0x4a3a90,_0x4b5259['notifyWith']))):(_0x29a91e!==_0x4a3a90&&(_0x1de497=void 0x0,_0x59f53a=[_0x561f82]),(_0x42e46e||_0x4b5259['resolveWith'])(_0x1de497,_0x59f53a));

}
},_0x57b80d=_0x42e46e?_0x2cacc7:function(){
try{
_0x2cacc7();

}catch(_0x28e5dc){
_0x1f912a['Deferred']['exceptionHook']&&_0x1f912a['Deferred']['exceptionHook'](_0x28e5dc,_0x57b80d['stackTrace']),_0x22f985+0x1>=_0x57f9e2&&(_0x29a91e!==_0x42671e&&(_0x1de497=void 0x0,_0x59f53a=[_0x28e5dc]),_0x4b5259['rejectWith'](_0x1de497,_0x59f53a));

}
};
_0x22f985?_0x57b80d():(_0x1f912a['Deferred']['getStackHook']&&(_0x57b80d['stackTrace']=_0x1f912a['Deferred']['getStackHook']()),_0x139a90['setTimeout'](_0x57b80d));

};

}var _0x57f9e2=0x0;
return _0x1f912a['Deferred'](function(_0x49af3f){
_0xd5fe7e[0x0][0x3]['add'](_0x374d07(0x0,_0x49af3f,_0x1f912a['isFunction'](_0x415fd6)?_0x415fd6:_0x4a3a90,_0x49af3f['notifyWith']));
_0xd5fe7e[0x1][0x3]['add'](_0x374d07(0x0,_0x49af3f,_0x1f912a['isFunction'](_0x2baf5e)?_0x2baf5e:_0x4a3a90));
_0xd5fe7e[0x2][0x3]['add'](_0x374d07(0x0,_0x49af3f,_0x1f912a['isFunction'](_0x52caf9)?_0x52caf9:_0x42671e));

})['promise']();

},'promise':function(_0x124681){
return null!=_0x124681?_0x1f912a['extend'](_0x124681,_0x4e7fa5):_0x4e7fa5;

}
},_0x93010b={

};
return _0x1f912a['each'](_0xd5fe7e,function(_0x2a8a9d,_0x1ca0fb){
var _0x5598c4=_0x1ca0fb[0x2],_0x2618a4=_0x1ca0fb[0x5];
_0x4e7fa5[_0x1ca0fb[0x1]]=_0x5598c4['add'];
_0x2618a4&&_0x5598c4['add'](function(){
_0x449482=_0x2618a4;

},_0xd5fe7e[0x3-_0x2a8a9d][0x2]['disable'],_0xd5fe7e[0x0][0x2]['lock']);
_0x5598c4['add'](_0x1ca0fb[0x3]['fire']);
_0x93010b[_0x1ca0fb[0x0]]=function(){
return _0x93010b[_0x1ca0fb[0x0]+'With'](this===_0x93010b?void 0x0:this,arguments),this;

};
_0x93010b[_0x1ca0fb[0x0]+'With']=_0x5598c4['fireWith'];

}),_0x4e7fa5['promise'](_0x93010b),_0xf623ae&&_0xf623ae['call'](_0x93010b,_0x93010b),_0x93010b;

},'when':function(_0x262424){
var _0x2c1e41=arguments['length'],_0x307ba9=_0x2c1e41,_0x1c7d4e=Array(_0x307ba9),_0x252302=_0x65a093['call'](arguments),_0x5b044d=_0x1f912a['Deferred'](),_0x277ba0=function(_0xf4958a){
return function(_0x17e22a){
_0x1c7d4e[_0xf4958a]=this;
_0x252302[_0xf4958a]=0x1<arguments['length']?_0x65a093['call'](arguments):_0x17e22a;
--_0x2c1e41||_0x5b044d['resolveWith'](_0x1c7d4e,_0x252302);

};

};
if(0x1>=_0x2c1e41&&(_0x4ac904(_0x262424,_0x5b044d['done'](_0x277ba0(_0x307ba9))['resolve'],_0x5b044d['reject'],!_0x2c1e41),'pending'===_0x5b044d['state']()||_0x1f912a['isFunction'](_0x252302[_0x307ba9]&&_0x252302[_0x307ba9]['then'])))return _0x5b044d['then']();
for(;
_0x307ba9--;
)_0x4ac904(_0x252302[_0x307ba9],_0x277ba0(_0x307ba9),_0x5b044d['reject']);
return _0x5b044d['promise']();

}
});
var _0x32bc05=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x1f912a['Deferred']['exceptionHook']=function(_0x4e1f6e,_0x4c28ad){
_0x139a90['console']&&_0x139a90['console']['warn']&&_0x4e1f6e&&_0x32bc05['test'](_0x4e1f6e['name'])&&_0x139a90['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x4e1f6e['message'],_0x4e1f6e['stack'],_0x4c28ad);

};
_0x1f912a['readyException']=function(_0x4e4a56){
_0x139a90['setTimeout'](function(){
throw _0x4e4a56;

});

};
var _0x1fa8f3=_0x1f912a['Deferred']();
_0x1f912a['fn']['ready']=function(_0x793291){
return _0x1fa8f3['then'](_0x793291)['catch'](function(_0x1c91ed){
_0x1f912a['readyException'](_0x1c91ed);

}),this;

};
_0x1f912a['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x3067eb){
(!0x0===_0x3067eb?--_0x1f912a['readyWait']:_0x1f912a['isReady'])||(_0x1f912a['isReady']=!0x0,!0x0!==_0x3067eb&&0x0<--_0x1f912a['readyWait']||_0x1fa8f3['resolveWith'](_0x649106,[_0x1f912a]));

}
});
_0x1f912a['ready']['then']=_0x1fa8f3['then'];
'complete'===_0x649106['readyState']||'loading'!==_0x649106['readyState']&&!_0x649106['documentElement']['doScroll']?_0x139a90['setTimeout'](_0x1f912a['ready']):(_0x649106['addEventListener']('DOMContentLoaded',_0x19d675),_0x139a90['addEventListener']('load',_0x19d675));
var _0x51334d=function(_0x122100,_0x4629ba,_0x2a9b2b,_0x530304,_0x3da530,_0xe8bfeb,_0x467cc4){
var _0x1ad1af=0x0,_0x1b7a44=_0x122100['length'],_0x4869b5=null==_0x2a9b2b;
if('object'===_0x1f912a['type'](_0x2a9b2b))for(_0x1ad1af in(_0x3da530=!0x0,_0x2a9b2b))_0x51334d(_0x122100,_0x4629ba,_0x1ad1af,_0x2a9b2b[_0x1ad1af],!0x0,_0xe8bfeb,_0x467cc4);
else if(void 0x0!==_0x530304&&(_0x3da530=!0x0,_0x1f912a['isFunction'](_0x530304)||(_0x467cc4=!0x0),_0x4869b5&&(_0x467cc4?(_0x4629ba['call'](_0x122100,_0x530304),_0x4629ba=null):(_0x4869b5=_0x4629ba,_0x4629ba=function(_0x52c1e1,_0x395c82,_0x289ec3){
return _0x4869b5['call'](_0x1f912a(_0x52c1e1),_0x289ec3);

})),_0x4629ba))for(;
_0x1ad1af<_0x1b7a44;
_0x1ad1af++)_0x4629ba(_0x122100[_0x1ad1af],_0x2a9b2b,_0x467cc4?_0x530304:_0x530304['call'](_0x122100[_0x1ad1af],_0x1ad1af,_0x4629ba(_0x122100[_0x1ad1af],_0x2a9b2b)));
return _0x3da530?_0x122100:_0x4869b5?_0x4629ba['call'](_0x122100):_0x1b7a44?_0x4629ba(_0x122100[0x0],_0x2a9b2b):_0xe8bfeb;

},_0x220ed2=function(_0x48856d){
return 0x1===_0x48856d['nodeType']||0x9===_0x48856d['nodeType']||!+_0x48856d['nodeType'];

};
_0x3d77fe['uid']=0x1;
_0x3d77fe['prototype']={
'cache':function(_0xbe0928){
var _0x4c5fa9=_0xbe0928[this['expando']];
return _0x4c5fa9||(_0x4c5fa9={

},_0x220ed2(_0xbe0928)&&(_0xbe0928['nodeType']?_0xbe0928[this['expando']]=_0x4c5fa9:Object['defineProperty'](_0xbe0928,this['expando'],{
'value':_0x4c5fa9,'configurable':!0x0
}))),_0x4c5fa9;

},'set':function(_0x26331f,_0x7ee5b2,_0x1b33bb){
var _0x3b6250;
_0x26331f=this['cache'](_0x26331f);
if('string'==typeof _0x7ee5b2)_0x26331f[_0x1f912a['camelCase'](_0x7ee5b2)]=_0x1b33bb;
else for(_0x3b6250 in _0x7ee5b2)_0x26331f[_0x1f912a['camelCase'](_0x3b6250)]=_0x7ee5b2[_0x3b6250];
return _0x26331f;

},'get':function(_0x19beb,_0x46eada){
return void 0x0===_0x46eada?this['cache'](_0x19beb):_0x19beb[this['expando']]&&_0x19beb[this['expando']][_0x1f912a['camelCase'](_0x46eada)];

},'access':function(_0x4716cb,_0x57b9e4,_0x51732b){
return void 0x0===_0x57b9e4||_0x57b9e4&&'string'==typeof _0x57b9e4&&void 0x0===_0x51732b?this['get'](_0x4716cb,_0x57b9e4):(this['set'](_0x4716cb,_0x57b9e4,_0x51732b),void 0x0!==_0x51732b?_0x51732b:_0x57b9e4);

},'remove':function(_0x3875fc,_0x5c8edd){
var _0x12503b,_0x2cf1b1=_0x3875fc[this['expando']];
if(void 0x0!==_0x2cf1b1){
if(void 0x0!==_0x5c8edd){
Array['isArray'](_0x5c8edd)?_0x5c8edd=_0x5c8edd['map'](_0x1f912a['camelCase']):(_0x5c8edd=_0x1f912a['camelCase'](_0x5c8edd),_0x5c8edd=_0x5c8edd in _0x2cf1b1?[_0x5c8edd]:_0x5c8edd['match'](_0x501625)||[]);
for(_0x12503b=_0x5c8edd['length'];
_0x12503b--;
)delete _0x2cf1b1[_0x5c8edd[_0x12503b]];

}(void 0x0===_0x5c8edd||_0x1f912a['isEmptyObject'](_0x2cf1b1))&&(_0x3875fc['nodeType']?_0x3875fc[this['expando']]=void 0x0:delete _0x3875fc[this['expando']]);

}
},'hasData':function(_0x51ce17){
_0x51ce17=_0x51ce17[this['expando']];
return void 0x0!==_0x51ce17&&!_0x1f912a['isEmptyObject'](_0x51ce17);

}
};
var _0x383d49=new _0x3d77fe(),_0x7610bc=new _0x3d77fe(),_0x362415=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x5c583e=/[A-Z]/g;
_0x1f912a['extend']({
'hasData':function(_0x42dac0){
return _0x7610bc['hasData'](_0x42dac0)||_0x383d49['hasData'](_0x42dac0);

},'data':function(_0x408b49,_0x55b9bb,_0x4286c1){
return _0x7610bc['access'](_0x408b49,_0x55b9bb,_0x4286c1);

},'removeData':function(_0x56ee7e,_0x9a5624){
_0x7610bc['remove'](_0x56ee7e,_0x9a5624);

},'_data':function(_0x21818e,_0x14ed75,_0x2123e4){
return _0x383d49['access'](_0x21818e,_0x14ed75,_0x2123e4);

},'_removeData':function(_0x5d7614,_0x4262ce){
_0x383d49['remove'](_0x5d7614,_0x4262ce);

}
});
_0x1f912a['fn']['extend']({
'data':function(_0x51643c,_0x259e9e){
var _0x134e48,_0x39bfc1,_0x3ec945,_0x8a56e7=this[0x0],_0x10ebe9=_0x8a56e7&&_0x8a56e7['attributes'];
if(void 0x0===_0x51643c){
if(this['length']&&(_0x3ec945=_0x7610bc['get'](_0x8a56e7),0x1===_0x8a56e7['nodeType']&&!_0x383d49['get'](_0x8a56e7,'hasDataAttrs'))){
for(_0x134e48=_0x10ebe9['length'];
_0x134e48--;
)_0x10ebe9[_0x134e48]&&(_0x39bfc1=_0x10ebe9[_0x134e48]['name'],0x0===_0x39bfc1['indexOf']('data-')&&(_0x39bfc1=_0x1f912a['camelCase'](_0x39bfc1['slice'](0x5)),_0x17f18a(_0x8a56e7,_0x39bfc1,_0x3ec945[_0x39bfc1])));
_0x383d49['set'](_0x8a56e7,'hasDataAttrs',!0x0);

}return _0x3ec945;

}return'object'==typeof _0x51643c?this['each'](function(){
_0x7610bc['set'](this,_0x51643c);

}):_0x51334d(this,function(_0x2b5dae){
var _0x78b260;
if(_0x8a56e7&&void 0x0===_0x2b5dae){
if((_0x78b260=_0x7610bc['get'](_0x8a56e7,_0x51643c),void 0x0!==_0x78b260)||(_0x78b260=_0x17f18a(_0x8a56e7,_0x51643c),void 0x0!==_0x78b260))return _0x78b260;

}else this['each'](function(){
_0x7610bc['set'](this,_0x51643c,_0x2b5dae);

});

},null,_0x259e9e,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x28519a){
return this['each'](function(){
_0x7610bc['remove'](this,_0x28519a);

});

}
});
_0x1f912a['extend']({
'queue':function(_0x1cfda0,_0x3453c8,_0x5d76a8){
var _0x4c9581;
if(_0x1cfda0)return _0x3453c8=(_0x3453c8||'fx')+'queue',_0x4c9581=_0x383d49['get'](_0x1cfda0,_0x3453c8),_0x5d76a8&&(!_0x4c9581||Array['isArray'](_0x5d76a8)?_0x4c9581=_0x383d49['access'](_0x1cfda0,_0x3453c8,_0x1f912a['makeArray'](_0x5d76a8)):_0x4c9581['push'](_0x5d76a8)),_0x4c9581||[];

},'dequeue':function(_0x4d55ad,_0x6773d8){
_0x6773d8=_0x6773d8||'fx';
var _0x2ed92d=_0x1f912a['queue'](_0x4d55ad,_0x6773d8),_0x14d2e8=_0x2ed92d['length'],_0xc8482c=_0x2ed92d['shift'](),_0x240986=_0x1f912a['_queueHooks'](_0x4d55ad,_0x6773d8),_0x5dbbcf=function(){
_0x1f912a['dequeue'](_0x4d55ad,_0x6773d8);

};
'inprogress'===_0xc8482c&&(_0xc8482c=_0x2ed92d['shift'](),_0x14d2e8--);
_0xc8482c&&('fx'===_0x6773d8&&_0x2ed92d['unshift']('inprogress'),delete _0x240986['stop'],_0xc8482c['call'](_0x4d55ad,_0x5dbbcf,_0x240986));
!_0x14d2e8&&_0x240986&&_0x240986['empty']['fire']();

},'_queueHooks':function(_0x4209ba,_0x22581c){
var _0x429bcc=_0x22581c+'queueHooks';
return _0x383d49['get'](_0x4209ba,_0x429bcc)||_0x383d49['access'](_0x4209ba,_0x429bcc,{
'empty':_0x1f912a['Callbacks']('once\x20memory')['add'](function(){
_0x383d49['remove'](_0x4209ba,[_0x22581c+'queue',_0x429bcc]);

})
});

}
});
_0x1f912a['fn']['extend']({
'queue':function(_0x54892f,_0x52a18b){
var _0x4f4b1b=0x2;
return'string'!=typeof _0x54892f&&(_0x52a18b=_0x54892f,_0x54892f='fx',_0x4f4b1b--),arguments['length']<_0x4f4b1b?_0x1f912a['queue'](this[0x0],_0x54892f):void 0x0===_0x52a18b?this:this['each'](function(){
var _0x11a3fe=_0x1f912a['queue'](this,_0x54892f,_0x52a18b);
_0x1f912a['_queueHooks'](this,_0x54892f);
'fx'===_0x54892f&&'inprogress'!==_0x11a3fe[0x0]&&_0x1f912a['dequeue'](this,_0x54892f);

});

},'dequeue':function(_0xbe4010){
return this['each'](function(){
_0x1f912a['dequeue'](this,_0xbe4010);

});

},'clearQueue':function(_0x453382){
return this['queue'](_0x453382||'fx',[]);

},'promise':function(_0x273af1,_0x55520f){
var _0x6aa018,_0x17057d=0x1,_0x5e6ae8=_0x1f912a['Deferred'](),_0x144975=this,_0x223c2e=this['length'],_0x4bd522=function(){
--_0x17057d||_0x5e6ae8['resolveWith'](_0x144975,[_0x144975]);

};
'string'!=typeof _0x273af1&&(_0x55520f=_0x273af1,_0x273af1=void 0x0);
for(_0x273af1=_0x273af1||'fx';
_0x223c2e--;
)(_0x6aa018=_0x383d49['get'](_0x144975[_0x223c2e],_0x273af1+'queueHooks'))&&_0x6aa018['empty']&&(_0x17057d++,_0x6aa018['empty']['add'](_0x4bd522));
return _0x4bd522(),_0x5e6ae8['promise'](_0x55520f);

}
});
var _0x34d541=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x452352=RegExp('^(?:([+-])=|)('+_0x34d541+')([a-z%]*)$','i'),_0x55cde9=['Top','Right','Bottom','Left'],_0x47e33d=function(_0x14b9cf,_0x47b4d3){
return _0x14b9cf=_0x47b4d3||_0x14b9cf,'none'===_0x14b9cf['style']['display']||''===_0x14b9cf['style']['display']&&_0x1f912a['contains'](_0x14b9cf['ownerDocument'],_0x14b9cf)&&'none'===_0x1f912a['css'](_0x14b9cf,'display');

},_0x2e9503=function(_0x5b11aa,_0x1802a4,_0x22831c,_0x4f7a05){
var _0x284fcc,_0x43d341={

};
for(_0x284fcc in _0x1802a4)_0x43d341[_0x284fcc]=_0x5b11aa['style'][_0x284fcc],_0x5b11aa['style'][_0x284fcc]=_0x1802a4[_0x284fcc];
_0x22831c=_0x22831c['apply'](_0x5b11aa,_0x4f7a05||[]);
for(_0x284fcc in _0x1802a4)_0x5b11aa['style'][_0x284fcc]=_0x43d341[_0x284fcc];
return _0x22831c;

},_0x56938c={

};
_0x1f912a['fn']['extend']({
'show':function(){
return _0xcfb5b1(this,!0x0);

},'hide':function(){
return _0xcfb5b1(this);

},'toggle':function(_0x2c5954){
return'boolean'==typeof _0x2c5954?_0x2c5954?this['show']():this['hide']():this['each'](function(){
_0x47e33d(this)?_0x1f912a(this)['show']():_0x1f912a(this)['hide']();

});

}
});
var _0x14e2f7=/^(?:checkbox|radio)$/i,_0x5aaee8=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x53b692=/^$|\/(?:java|ecma)script/i,_0x14eb9c={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x14eb9c['optgroup']=_0x14eb9c['option'];
_0x14eb9c['tbody']=_0x14eb9c['tfoot']=_0x14eb9c['colgroup']=_0x14eb9c['caption']=_0x14eb9c['thead'];
_0x14eb9c['th']=_0x14eb9c['td'];
var _0x33b1a9=/<|&#?\w+;
/,_0x56e4b5=_0x649106['createDocumentFragment']()['appendChild'](_0x649106['createElement']('div')),_0x199d2e=_0x649106['createElement']('input');
_0x199d2e['setAttribute']('type','radio');
_0x199d2e['setAttribute']('checked','checked');
_0x199d2e['setAttribute']('name','t');
_0x56e4b5['appendChild'](_0x199d2e);
_0x5b7f00['checkClone']=_0x56e4b5['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x56e4b5['innerHTML']='<textarea>x</textarea>';
_0x5b7f00['noCloneChecked']=!!_0x56e4b5['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x266c1e=_0x649106['documentElement'],_0x243b34=/^key/,_0x10e405=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x541267=/^([^.]*)(?:\.(.+)|)/;
_0x1f912a['event']={
'global':{

},'add':function(_0x20a4b5,_0x125257,_0xa53e7b,_0x195a71,_0x48d3b5){
var _0x4b48e6,_0x48590a,_0xd8f946,_0x1fe25f,_0x1d92ff,_0x2b96a8,_0x127956,_0x3cf79b,_0x5f1aff,_0x52e8cf;
if(_0x1d92ff=_0x383d49['get'](_0x20a4b5)){
_0xa53e7b['handler']&&(_0x4b48e6=_0xa53e7b,_0xa53e7b=_0x4b48e6['handler'],_0x48d3b5=_0x4b48e6['selector']);
_0x48d3b5&&_0x1f912a['find']['matchesSelector'](_0x266c1e,_0x48d3b5);
_0xa53e7b['guid']||(_0xa53e7b['guid']=_0x1f912a['guid']++);
(_0x1fe25f=_0x1d92ff['events'])||(_0x1fe25f=_0x1d92ff['events']={

});
(_0x48590a=_0x1d92ff['handle'])||(_0x48590a=_0x1d92ff['handle']=function(_0x893d17){
return'undefined'!=typeof _0x1f912a&&_0x1f912a['event']['triggered']!==_0x893d17['type']?_0x1f912a['event']['dispatch']['apply'](_0x20a4b5,arguments):void 0x0;

});
_0x125257=(_0x125257||'')['match'](_0x501625)||[''];
for(_0x1d92ff=_0x125257['length'];
_0x1d92ff--;
)_0xd8f946=_0x541267['exec'](_0x125257[_0x1d92ff])||[],_0x5f1aff=_0x52e8cf=_0xd8f946[0x1],_0xd8f946=(_0xd8f946[0x2]||'')['split']('.')['sort'](),_0x5f1aff&&(_0x127956=_0x1f912a['event']['special'][_0x5f1aff]||{

},_0x5f1aff=(_0x48d3b5?_0x127956['delegateType']:_0x127956['bindType'])||_0x5f1aff,_0x127956=_0x1f912a['event']['special'][_0x5f1aff]||{

},_0x2b96a8=_0x1f912a['extend']({
'type':_0x5f1aff,'origType':_0x52e8cf,'data':_0x195a71,'handler':_0xa53e7b,'guid':_0xa53e7b['guid'],'selector':_0x48d3b5,'needsContext':_0x48d3b5&&_0x1f912a['expr']['match']['needsContext']['test'](_0x48d3b5),'namespace':_0xd8f946['join']('.')
},_0x4b48e6),(_0x3cf79b=_0x1fe25f[_0x5f1aff])||(_0x3cf79b=_0x1fe25f[_0x5f1aff]=[],_0x3cf79b['delegateCount']=0x0,_0x127956['setup']&&!0x1!==_0x127956['setup']['call'](_0x20a4b5,_0x195a71,_0xd8f946,_0x48590a)||_0x20a4b5['addEventListener']&&_0x20a4b5['addEventListener'](_0x5f1aff,_0x48590a)),_0x127956['add']&&(_0x127956['add']['call'](_0x20a4b5,_0x2b96a8),_0x2b96a8['handler']['guid']||(_0x2b96a8['handler']['guid']=_0xa53e7b['guid'])),_0x48d3b5?_0x3cf79b['splice'](_0x3cf79b['delegateCount']++,0x0,_0x2b96a8):_0x3cf79b['push'](_0x2b96a8),_0x1f912a['event']['global'][_0x5f1aff]=!0x0);

}
},'remove':function(_0x461e48,_0x2b979c,_0x24ca5a,_0x13d7bc,_0x40ca12){
var _0xebe5a0,_0x1a790e,_0x4db423,_0x386e63,_0x5efe99,_0x2e9bf6,_0x5559e7,_0x47a7b2,_0x153f2a,_0x553007,_0x2cc23d,_0x1e0967=_0x383d49['hasData'](_0x461e48)&&_0x383d49['get'](_0x461e48);
if(_0x1e0967&&(_0x386e63=_0x1e0967['events'])){
_0x2b979c=(_0x2b979c||'')['match'](_0x501625)||[''];
for(_0x5efe99=_0x2b979c['length'];
_0x5efe99--;
)if(_0x4db423=_0x541267['exec'](_0x2b979c[_0x5efe99])||[],_0x153f2a=_0x2cc23d=_0x4db423[0x1],_0x553007=(_0x4db423[0x2]||'')['split']('.')['sort'](),_0x153f2a){
_0x5559e7=_0x1f912a['event']['special'][_0x153f2a]||{

};
_0x153f2a=(_0x13d7bc?_0x5559e7['delegateType']:_0x5559e7['bindType'])||_0x153f2a;
_0x47a7b2=_0x386e63[_0x153f2a]||[];
_0x4db423=_0x4db423[0x2]&&RegExp('(^|\x5c.)'+_0x553007['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x1a790e=_0xebe5a0=_0x47a7b2['length'];
_0xebe5a0--;
)_0x2e9bf6=_0x47a7b2[_0xebe5a0],!_0x40ca12&&_0x2cc23d!==_0x2e9bf6['origType']||_0x24ca5a&&_0x24ca5a['guid']!==_0x2e9bf6['guid']||_0x4db423&&!_0x4db423['test'](_0x2e9bf6['namespace'])||_0x13d7bc&&_0x13d7bc!==_0x2e9bf6['selector']&&('**'!==_0x13d7bc||!_0x2e9bf6['selector'])||(_0x47a7b2['splice'](_0xebe5a0,0x1),_0x2e9bf6['selector']&&_0x47a7b2['delegateCount']--,_0x5559e7['remove']&&_0x5559e7['remove']['call'](_0x461e48,_0x2e9bf6));
_0x1a790e&&!_0x47a7b2['length']&&(_0x5559e7['teardown']&&!0x1!==_0x5559e7['teardown']['call'](_0x461e48,_0x553007,_0x1e0967['handle'])||_0x1f912a['removeEvent'](_0x461e48,_0x153f2a,_0x1e0967['handle']),delete _0x386e63[_0x153f2a]);

}else for(_0x153f2a in _0x386e63)_0x1f912a['event']['remove'](_0x461e48,_0x153f2a+_0x2b979c[_0x5efe99],_0x24ca5a,_0x13d7bc,!0x0);
_0x1f912a['isEmptyObject'](_0x386e63)&&_0x383d49['remove'](_0x461e48,'handle\x20events');

}
},'dispatch':function(_0x4f5dde){
var _0x363bc0=_0x1f912a['event']['fix'](_0x4f5dde),_0x4f324c,_0x256fbf,_0xc0ff25,_0x469681,_0x8303cc,_0x12f16f,_0x33ae54=Array(arguments['length']);
_0x256fbf=(_0x383d49['get'](this,'events')||{

})[_0x363bc0['type']]||[];
var _0x2a8259=_0x1f912a['event']['special'][_0x363bc0['type']]||{

};
_0x33ae54[0x0]=_0x363bc0;
for(_0x4f324c=0x1;
_0x4f324c<arguments['length'];
_0x4f324c++)_0x33ae54[_0x4f324c]=arguments[_0x4f324c];
if(_0x363bc0['delegateTarget']=this,!_0x2a8259['preDispatch']||!0x1!==_0x2a8259['preDispatch']['call'](this,_0x363bc0)){
_0x12f16f=_0x1f912a['event']['handlers']['call'](this,_0x363bc0,_0x256fbf);
for(_0x4f324c=0x0;
(_0x469681=_0x12f16f[_0x4f324c++])&&!_0x363bc0['isPropagationStopped']();
){
_0x363bc0['currentTarget']=_0x469681['elem'];
for(_0x256fbf=0x0;
(_0x8303cc=_0x469681['handlers'][_0x256fbf++])&&!_0x363bc0['isImmediatePropagationStopped']();
)_0x363bc0['rnamespace']&&!_0x363bc0['rnamespace']['test'](_0x8303cc['namespace'])||(_0x363bc0['handleObj']=_0x8303cc,_0x363bc0['data']=_0x8303cc['data'],_0xc0ff25=((_0x1f912a['event']['special'][_0x8303cc['origType']]||{

})['handle']||_0x8303cc['handler'])['apply'](_0x469681['elem'],_0x33ae54),void 0x0!==_0xc0ff25&&!0x1===(_0x363bc0['result']=_0xc0ff25)&&(_0x363bc0['preventDefault'](),_0x363bc0['stopPropagation']()));

}return _0x2a8259['postDispatch']&&_0x2a8259['postDispatch']['call'](this,_0x363bc0),_0x363bc0['result'];

}
},'handlers':function(_0x6f8c80,_0x140121){
var _0x279d4a,_0x14e7e4,_0x4b4b3b,_0xb73140,_0x32d31e,_0x508bae=[],_0x503e19=_0x140121['delegateCount'],_0x95e144=_0x6f8c80['target'];
if(_0x503e19&&_0x95e144['nodeType']&&!('click'===_0x6f8c80['type']&&0x1<=_0x6f8c80['button']))for(;
_0x95e144!==this;
_0x95e144=_0x95e144['parentNode']||this)if(0x1===_0x95e144['nodeType']&&('click'!==_0x6f8c80['type']||!0x0!==_0x95e144['disabled'])){
_0xb73140=[];
_0x32d31e={

};
for(_0x279d4a=0x0;
_0x279d4a<_0x503e19;
_0x279d4a++)_0x14e7e4=_0x140121[_0x279d4a],_0x4b4b3b=_0x14e7e4['selector']+'\x20',void 0x0===_0x32d31e[_0x4b4b3b]&&(_0x32d31e[_0x4b4b3b]=_0x14e7e4['needsContext']?-0x1<_0x1f912a(_0x4b4b3b,this)['index'](_0x95e144):_0x1f912a['find'](_0x4b4b3b,this,null,[_0x95e144])['length']),_0x32d31e[_0x4b4b3b]&&_0xb73140['push'](_0x14e7e4);
_0xb73140['length']&&_0x508bae['push']({
'elem':_0x95e144,'handlers':_0xb73140
});

}return _0x95e144=this,_0x503e19<_0x140121['length']&&_0x508bae['push']({
'elem':_0x95e144,'handlers':_0x140121['slice'](_0x503e19)
}),_0x508bae;

},'addProp':function(_0x27d4f8,_0x248e21){
Object['defineProperty'](_0x1f912a['Event']['prototype'],_0x27d4f8,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x1f912a['isFunction'](_0x248e21)?function(){
if(this['originalEvent'])return _0x248e21(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x27d4f8];

},'set':function(_0x5c2c14){
Object['defineProperty'](this,_0x27d4f8,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x5c2c14
});

}
});

},'fix':function(_0x441bb2){
return _0x441bb2[_0x1f912a['expando']]?_0x441bb2:new _0x1f912a['Event'](_0x441bb2);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x5d3c0e()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x5d3c0e()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x9a6e6c(this,'input'))return this['click'](),!0x1;

},'_default':function(_0xb49a8b){
return _0x9a6e6c(_0xb49a8b['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x1f12f7){
void 0x0!==_0x1f12f7['result']&&_0x1f12f7['originalEvent']&&(_0x1f12f7['originalEvent']['returnValue']=_0x1f12f7['result']);

}
}
}
};
_0x1f912a['removeEvent']=function(_0x761e6e,_0x3881bf,_0x2f8c36){
_0x761e6e['removeEventListener']&&_0x761e6e['removeEventListener'](_0x3881bf,_0x2f8c36);

};
_0x1f912a['Event']=function(_0x1f3cdd,_0x11f864){
return this instanceof _0x1f912a['Event']?(_0x1f3cdd&&_0x1f3cdd['type']?(this['originalEvent']=_0x1f3cdd,this['type']=_0x1f3cdd['type'],this['isDefaultPrevented']=_0x1f3cdd['defaultPrevented']||void 0x0===_0x1f3cdd['defaultPrevented']&&!0x1===_0x1f3cdd['returnValue']?_0x395042:_0x1967cc,this['target']=_0x1f3cdd['target']&&0x3===_0x1f3cdd['target']['nodeType']?_0x1f3cdd['target']['parentNode']:_0x1f3cdd['target'],this['currentTarget']=_0x1f3cdd['currentTarget'],this['relatedTarget']=_0x1f3cdd['relatedTarget']):this['type']=_0x1f3cdd,_0x11f864&&_0x1f912a['extend'](this,_0x11f864),this['timeStamp']=_0x1f3cdd&&_0x1f3cdd['timeStamp']||_0x1f912a['now'](),void(this[_0x1f912a['expando']]=!0x0)):new _0x1f912a['Event'](_0x1f3cdd,_0x11f864);

};
_0x1f912a['Event']['prototype']={
'constructor':_0x1f912a['Event'],'isDefaultPrevented':_0x1967cc,'isPropagationStopped':_0x1967cc,'isImmediatePropagationStopped':_0x1967cc,'isSimulated':!0x1,'preventDefault':function(){
var _0x5ab26a=this['originalEvent'];
this['isDefaultPrevented']=_0x395042;
_0x5ab26a&&!this['isSimulated']&&_0x5ab26a['preventDefault']();

},'stopPropagation':function(){
var _0x52c819=this['originalEvent'];
this['isPropagationStopped']=_0x395042;
_0x52c819&&!this['isSimulated']&&_0x52c819['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x5cf499=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x395042;
_0x5cf499&&!this['isSimulated']&&_0x5cf499['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x1f912a['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x4950ff){
var _0x359255=_0x4950ff['button'];
return null==_0x4950ff['which']&&_0x243b34['test'](_0x4950ff['type'])?null!=_0x4950ff['charCode']?_0x4950ff['charCode']:_0x4950ff['keyCode']:!_0x4950ff['which']&&void 0x0!==_0x359255&&_0x10e405['test'](_0x4950ff['type'])?0x1&_0x359255?0x1:0x2&_0x359255?0x3:0x4&_0x359255?0x2:0x0:_0x4950ff['which'];

}
},_0x1f912a['event']['addProp']);
_0x1f912a['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x2b18d1,_0x142e3e){
_0x1f912a['event']['special'][_0x2b18d1]={
'delegateType':_0x142e3e,'bindType':_0x142e3e,'handle':function(_0x552071){
var _0x5b0a20,_0x752766=_0x552071['relatedTarget'],_0x24dbac=_0x552071['handleObj'];
return _0x752766&&(_0x752766===this||_0x1f912a['contains'](this,_0x752766))||(_0x552071['type']=_0x24dbac['origType'],_0x5b0a20=_0x24dbac['handler']['apply'](this,arguments),_0x552071['type']=_0x142e3e),_0x5b0a20;

}
};

});
_0x1f912a['fn']['extend']({
'on':function(_0x50042c,_0x20bf6a,_0x25f793,_0x2903d5){
return _0x1a2206(this,_0x50042c,_0x20bf6a,_0x25f793,_0x2903d5);

},'one':function(_0x43ab38,_0xa6111d,_0x41fb09,_0x34dd76){
return _0x1a2206(this,_0x43ab38,_0xa6111d,_0x41fb09,_0x34dd76,0x1);

},'off':function(_0x18acc1,_0x389cc0,_0x423289){
var _0x3e81c1,_0x4f0b95;
if(_0x18acc1&&_0x18acc1['preventDefault']&&_0x18acc1['handleObj'])return _0x3e81c1=_0x18acc1['handleObj'],_0x1f912a(_0x18acc1['delegateTarget'])['off'](_0x3e81c1['namespace']?_0x3e81c1['origType']+'.'+_0x3e81c1['namespace']:_0x3e81c1['origType'],_0x3e81c1['selector'],_0x3e81c1['handler']),this;
if('object'==typeof _0x18acc1){
for(_0x4f0b95 in _0x18acc1)this['off'](_0x4f0b95,_0x389cc0,_0x18acc1[_0x4f0b95]);
return this;

}return!0x1!==_0x389cc0&&'function'!=typeof _0x389cc0||(_0x423289=_0x389cc0,_0x389cc0=void 0x0),!0x1===_0x423289&&(_0x423289=_0x1967cc),this['each'](function(){
_0x1f912a['event']['remove'](this,_0x18acc1,_0x423289,_0x389cc0);

});

}
});
var _0x5517ae=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x3dd7d7=/<script|<style|<link/i,_0x268218=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x27753d=/^true\/(.*)/,_0x30516c=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x1f912a['extend']({
'htmlPrefilter':function(_0x310a62){
return _0x310a62['replace'](_0x5517ae,'<$1></$2>');

},'clone':function(_0x3c34cd,_0x5d4957,_0x56582d){
var _0x8db02c,_0x38f3f9,_0xa7d696,_0x5f1770,_0x4eb634=_0x3c34cd['cloneNode'](!0x0),_0x5acb1a=_0x1f912a['contains'](_0x3c34cd['ownerDocument'],_0x3c34cd);
if(!_0x5b7f00['noCloneChecked']&&!(0x1!==_0x3c34cd['nodeType']&&0xb!==_0x3c34cd['nodeType']||_0x1f912a['isXMLDoc'](_0x3c34cd))){
_0x5f1770=_0x31b140(_0x4eb634);
_0xa7d696=_0x31b140(_0x3c34cd);
_0x8db02c=0x0;
for(_0x38f3f9=_0xa7d696['length'];
_0x8db02c<_0x38f3f9;
_0x8db02c++){
var _0x252795=_0xa7d696[_0x8db02c],_0x12097f=_0x5f1770[_0x8db02c],_0x34c331=_0x12097f['nodeName']['toLowerCase']();
'input'===_0x34c331&&_0x14e2f7['test'](_0x252795['type'])?_0x12097f['checked']=_0x252795['checked']:'input'!==_0x34c331&&'textarea'!==_0x34c331||(_0x12097f['defaultValue']=_0x252795['defaultValue']);

}
}if(_0x5d4957)if(_0x56582d){
_0xa7d696=_0xa7d696||_0x31b140(_0x3c34cd);
_0x5f1770=_0x5f1770||_0x31b140(_0x4eb634);
_0x8db02c=0x0;
for(_0x38f3f9=_0xa7d696['length'];
_0x8db02c<_0x38f3f9;
_0x8db02c++)_0x485659(_0xa7d696[_0x8db02c],_0x5f1770[_0x8db02c]);

}else _0x485659(_0x3c34cd,_0x4eb634);
return _0x5f1770=_0x31b140(_0x4eb634,'script'),0x0<_0x5f1770['length']&&_0x57d31a(_0x5f1770,!_0x5acb1a&&_0x31b140(_0x3c34cd,'script')),_0x4eb634;

},'cleanData':function(_0x4b81eb){
for(var _0x4d9198,_0x3863b8,_0x5e5d38,_0x908318=_0x1f912a['event']['special'],_0x5dbedb=0x0;
void 0x0!==(_0x3863b8=_0x4b81eb[_0x5dbedb]);
_0x5dbedb++)if(_0x220ed2(_0x3863b8)){
if(_0x4d9198=_0x3863b8[_0x383d49['expando']]){
if(_0x4d9198['events'])for(_0x5e5d38 in _0x4d9198['events'])_0x908318[_0x5e5d38]?_0x1f912a['event']['remove'](_0x3863b8,_0x5e5d38):_0x1f912a['removeEvent'](_0x3863b8,_0x5e5d38,_0x4d9198['handle']);
_0x3863b8[_0x383d49['expando']]=void 0x0;

}_0x3863b8[_0x7610bc['expando']]&&(_0x3863b8[_0x7610bc['expando']]=void 0x0);

}
}
});
_0x1f912a['fn']['extend']({
'detach':function(_0xbf8dde){
return _0x5c007a(this,_0xbf8dde,!0x0);

},'remove':function(_0x420719){
return _0x5c007a(this,_0x420719);

},'text':function(_0xc197d1){
return _0x51334d(this,function(_0x3b5205){
return void 0x0===_0x3b5205?_0x1f912a['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x3b5205);

});

},null,_0xc197d1,arguments['length']);

},'append':function(){
return _0x5140f6(this,arguments,function(_0x4d684d){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x2d092c(this,_0x4d684d)['appendChild'](_0x4d684d);

});

},'prepend':function(){
return _0x5140f6(this,arguments,function(_0x59bafd){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0xfb96af=_0x2d092c(this,_0x59bafd);
_0xfb96af['insertBefore'](_0x59bafd,_0xfb96af['firstChild']);

}
});

},'before':function(){
return _0x5140f6(this,arguments,function(_0x38d758){
this['parentNode']&&this['parentNode']['insertBefore'](_0x38d758,this);

});

},'after':function(){
return _0x5140f6(this,arguments,function(_0x2ab41e){
this['parentNode']&&this['parentNode']['insertBefore'](_0x2ab41e,this['nextSibling']);

});

},'empty':function(){
for(var _0x563f78,_0x3ee401=0x0;
null!=(_0x563f78=this[_0x3ee401]);
_0x3ee401++)0x1===_0x563f78['nodeType']&&(_0x1f912a['cleanData'](_0x31b140(_0x563f78,!0x1)),_0x563f78['textContent']='');
return this;

},'clone':function(_0x445530,_0x36636c){
return _0x445530=null!=_0x445530&&_0x445530,_0x36636c=null==_0x36636c?_0x445530:_0x36636c,this['map'](function(){
return _0x1f912a['clone'](this,_0x445530,_0x36636c);

});

},'html':function(_0x2f5532){
return _0x51334d(this,function(_0x5aec1b){
var _0x60dbef=this[0x0]||{

},_0x398331=0x0,_0x1f9a4c=this['length'];
if(void 0x0===_0x5aec1b&&0x1===_0x60dbef['nodeType'])return _0x60dbef['innerHTML'];
if('string'==typeof _0x5aec1b&&!_0x3dd7d7['test'](_0x5aec1b)&&!_0x14eb9c[(_0x5aaee8['exec'](_0x5aec1b)||['',''])[0x1]['toLowerCase']()]){
_0x5aec1b=_0x1f912a['htmlPrefilter'](_0x5aec1b);
try{
for(;
_0x398331<_0x1f9a4c;
_0x398331++)_0x60dbef=this[_0x398331]||{

},0x1===_0x60dbef['nodeType']&&(_0x1f912a['cleanData'](_0x31b140(_0x60dbef,!0x1)),_0x60dbef['innerHTML']=_0x5aec1b);
_0x60dbef=0x0;

}catch(_0x5bbc6f){

}
}_0x60dbef&&this['empty']()['append'](_0x5aec1b);

},null,_0x2f5532,arguments['length']);

},'replaceWith':function(){
var _0x306504=[];
return _0x5140f6(this,arguments,function(_0x5c62df){
var _0x496e84=this['parentNode'];
0x0>_0x1f912a['inArray'](this,_0x306504)&&(_0x1f912a['cleanData'](_0x31b140(this)),_0x496e84&&_0x496e84['replaceChild'](_0x5c62df,this));

},_0x306504);

}
});
_0x1f912a['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x22af6b,_0x28a82d){
_0x1f912a['fn'][_0x22af6b]=function(_0x4e3674){
for(var _0x91cec0=[],_0x316b29=_0x1f912a(_0x4e3674),_0x1ef029=_0x316b29['length']-0x1,_0x9094f9=0x0;
_0x9094f9<=_0x1ef029;
_0x9094f9++)_0x4e3674=_0x9094f9===_0x1ef029?this:this['clone'](!0x0),_0x1f912a(_0x316b29[_0x9094f9])[_0x28a82d](_0x4e3674),_0x46bf17['apply'](_0x91cec0,_0x4e3674['get']());
return this['pushStack'](_0x91cec0);

};

});
var _0x73f27b=/^margin/,_0xbef7e7=RegExp('^('+_0x34d541+')(?!px)[a-z%]+$','i'),_0x1721f1=function(_0x410a61){
var _0x1a5db1=_0x410a61['ownerDocument']['defaultView'];
return _0x1a5db1&&_0x1a5db1['opener']||(_0x1a5db1=_0x139a90),_0x1a5db1['getComputedStyle'](_0x410a61);

},_0x3e82fa=function(){
if(_0x1084f3){
_0x1084f3['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x1084f3['innerHTML']='';
_0x266c1e['appendChild'](_0xe647cc);
var _0x16ca26=_0x139a90['getComputedStyle'](_0x1084f3);
_0xeecc44='1%'!==_0x16ca26['top'];
_0x184465='2px'===_0x16ca26['marginLeft'];
_0x6c2bc6='4px'===_0x16ca26['width'];
_0x1084f3['style']['marginRight']='50%';
_0x592588='4px'===_0x16ca26['marginRight'];
_0x266c1e['removeChild'](_0xe647cc);
_0x1084f3=null;

}
},_0xeecc44,_0x6c2bc6,_0x592588,_0x184465,_0xe647cc=_0x649106['createElement']('div'),_0x1084f3=_0x649106['createElement']('div');
_0x1084f3['style']&&(_0x1084f3['style']['backgroundClip']='content-box',_0x1084f3['cloneNode'](!0x0)['style']['backgroundClip']='',_0x5b7f00['clearCloneStyle']='content-box'===_0x1084f3['style']['backgroundClip'],_0xe647cc['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0xe647cc['appendChild'](_0x1084f3),_0x1f912a['extend'](_0x5b7f00,{
'pixelPosition':function(){
return _0x3e82fa(),_0xeecc44;

},'boxSizingReliable':function(){
return _0x3e82fa(),_0x6c2bc6;

},'pixelMarginRight':function(){
return _0x3e82fa(),_0x592588;

},'reliableMarginLeft':function(){
return _0x3e82fa(),_0x184465;

}
}));
!0x0;
var _0x510e5a=/^(none|table(?!-c[ea]).+)/,_0x5bd191=/^--/,_0x3cadad={
'position':'absolute','visibility':'hidden','display':'block'
},_0x1cafeb={
'letterSpacing':'0','fontWeight':'400'
},_0x14fe58=['Webkit','Moz','ms'],_0x3fbe92=_0x649106['createElement']('div')['style'];
_0x1f912a['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x13f4c9,_0xe0255e){
if(_0xe0255e){
var _0x511e2a=_0x157a0b(_0x13f4c9,'opacity');
return''===_0x511e2a?'1':_0x511e2a;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x101dac,_0x10a5d9,_0x2c7096,_0x5347e2){
if(_0x101dac&&0x3!==_0x101dac['nodeType']&&0x8!==_0x101dac['nodeType']&&_0x101dac['style']){
var _0x2acb78,_0x22d041,_0xd7567b,_0x312d29=_0x1f912a['camelCase'](_0x10a5d9),_0x107dcf=_0x5bd191['test'](_0x10a5d9),_0x5a9a01=_0x101dac['style'];
return _0x107dcf||(_0x10a5d9=_0x30e155(_0x312d29)),_0xd7567b=_0x1f912a['cssHooks'][_0x10a5d9]||_0x1f912a['cssHooks'][_0x312d29],void 0x0===_0x2c7096?_0xd7567b&&'get'in _0xd7567b&&void 0x0!==(_0x2acb78=_0xd7567b['get'](_0x101dac,!0x1,_0x5347e2))?_0x2acb78:_0x5a9a01[_0x10a5d9]:(_0x22d041=typeof _0x2c7096,'string'===_0x22d041&&(_0x2acb78=_0x452352['exec'](_0x2c7096))&&_0x2acb78[0x1]&&(_0x2c7096=_0x19930a(_0x101dac,_0x10a5d9,_0x2acb78),_0x22d041='number'),null!=_0x2c7096&&_0x2c7096===_0x2c7096&&('number'===_0x22d041&&(_0x2c7096+=_0x2acb78&&_0x2acb78[0x3]||(_0x1f912a['cssNumber'][_0x312d29]?'':'px')),_0x5b7f00['clearCloneStyle']||''!==_0x2c7096||0x0!==_0x10a5d9['indexOf']('background')||(_0x5a9a01[_0x10a5d9]='inherit'),_0xd7567b&&'set'in _0xd7567b&&void 0x0===(_0x2c7096=_0xd7567b['set'](_0x101dac,_0x2c7096,_0x5347e2))||(_0x107dcf?_0x5a9a01['setProperty'](_0x10a5d9,_0x2c7096):_0x5a9a01[_0x10a5d9]=_0x2c7096)),void 0x0);

}
},'css':function(_0xdba64b,_0x2774e7,_0x501420,_0x2e7595){
var _0x22f41a,_0x46124a,_0x279563,_0x41a951=_0x1f912a['camelCase'](_0x2774e7);
return _0x5bd191['test'](_0x2774e7)||(_0x2774e7=_0x30e155(_0x41a951)),_0x279563=_0x1f912a['cssHooks'][_0x2774e7]||_0x1f912a['cssHooks'][_0x41a951],_0x279563&&'get'in _0x279563&&(_0x22f41a=_0x279563['get'](_0xdba64b,!0x0,_0x501420)),void 0x0===_0x22f41a&&(_0x22f41a=_0x157a0b(_0xdba64b,_0x2774e7,_0x2e7595)),'normal'===_0x22f41a&&_0x2774e7 in _0x1cafeb&&(_0x22f41a=_0x1cafeb[_0x2774e7]),''===_0x501420||_0x501420?(_0x46124a=parseFloat(_0x22f41a),!0x0===_0x501420||isFinite(_0x46124a)?_0x46124a||0x0:_0x22f41a):_0x22f41a;

}
});
_0x1f912a['each'](['height','width'],function(_0x1dd143,_0x21b67a){
_0x1f912a['cssHooks'][_0x21b67a]={
'get':function(_0x186b72,_0x1dee83,_0x2fe5bc){
if(_0x1dee83)return!_0x510e5a['test'](_0x1f912a['css'](_0x186b72,'display'))||_0x186b72['getClientRects']()['length']&&_0x186b72['getBoundingClientRect']()['width']?_0x4faa56(_0x186b72,_0x21b67a,_0x2fe5bc):_0x2e9503(_0x186b72,_0x3cadad,function(){
return _0x4faa56(_0x186b72,_0x21b67a,_0x2fe5bc);

});

},'set':function(_0x50cab5,_0x144ae6,_0x397eab){
var _0x2b816f,_0x32b480=_0x397eab&&_0x1721f1(_0x50cab5);
_0x397eab=_0x397eab&&_0x24ca90(_0x50cab5,_0x21b67a,_0x397eab,'border-box'===_0x1f912a['css'](_0x50cab5,'boxSizing',!0x1,_0x32b480),_0x32b480);
return _0x397eab&&(_0x2b816f=_0x452352['exec'](_0x144ae6))&&'px'!==(_0x2b816f[0x3]||'px')&&(_0x50cab5['style'][_0x21b67a]=_0x144ae6,_0x144ae6=_0x1f912a['css'](_0x50cab5,_0x21b67a)),_0xb70366(_0x50cab5,_0x144ae6,_0x397eab);

}
};

});
_0x1f912a['cssHooks']['marginLeft']=_0x426236(_0x5b7f00['reliableMarginLeft'],function(_0x50a623,_0x36184f){
if(_0x36184f)return(parseFloat(_0x157a0b(_0x50a623,'marginLeft'))||_0x50a623['getBoundingClientRect']()['left']-_0x2e9503(_0x50a623,{
'marginLeft':0x0
},function(){
return _0x50a623['getBoundingClientRect']()['left'];

}))+'px';

});
_0x1f912a['each']({
'margin':'','padding':'','border':'Width'
},function(_0x384260,_0x38466a){
_0x1f912a['cssHooks'][_0x384260+_0x38466a]={
'expand':function(_0x20a4f2){
var _0x3b7734=0x0,_0x542d29={

};
for(_0x20a4f2='string'==typeof _0x20a4f2?_0x20a4f2['split']('\x20'):[_0x20a4f2];
0x4>_0x3b7734;
_0x3b7734++)_0x542d29[_0x384260+_0x55cde9[_0x3b7734]+_0x38466a]=_0x20a4f2[_0x3b7734]||_0x20a4f2[_0x3b7734-0x2]||_0x20a4f2[0x0];
return _0x542d29;

}
};
_0x73f27b['test'](_0x384260)||(_0x1f912a['cssHooks'][_0x384260+_0x38466a]['set']=_0xb70366);

});
_0x1f912a['fn']['extend']({
'css':function(_0x4adb2a,_0x3cf400){
return _0x51334d(this,function(_0x9f639a,_0x59afe5,_0x22052d){
var _0x2b2fe7,_0x16cbde={

},_0x464f18=0x0;
if(Array['isArray'](_0x59afe5)){
_0x22052d=_0x1721f1(_0x9f639a);
for(_0x2b2fe7=_0x59afe5['length'];
_0x464f18<_0x2b2fe7;
_0x464f18++)_0x16cbde[_0x59afe5[_0x464f18]]=_0x1f912a['css'](_0x9f639a,_0x59afe5[_0x464f18],!0x1,_0x22052d);
return _0x16cbde;

}return void 0x0!==_0x22052d?_0x1f912a['style'](_0x9f639a,_0x59afe5,_0x22052d):_0x1f912a['css'](_0x9f639a,_0x59afe5);

},_0x4adb2a,_0x3cf400,0x1<arguments['length']);

}
});
_0x1f912a['Tween']=_0x49e983;
_0x49e983['prototype']={
'constructor':_0x49e983,'init':function(_0x87af92,_0x273163,_0x5a1d58,_0x3ee949,_0x296789,_0xd5b4ae){
this['elem']=_0x87af92;
this['prop']=_0x5a1d58;
this['easing']=_0x296789||_0x1f912a['easing']['_default'];
this['options']=_0x273163;
this['start']=this['now']=this['cur']();
this['end']=_0x3ee949;
this['unit']=_0xd5b4ae||(_0x1f912a['cssNumber'][_0x5a1d58]?'':'px');

},'cur':function(){
var _0x1e7ebf=_0x49e983['propHooks'][this['prop']];
return _0x1e7ebf&&_0x1e7ebf['get']?_0x1e7ebf['get'](this):_0x49e983['propHooks']['_default']['get'](this);

},'run':function(_0x334c23){
var _0x352987,_0x55464e=_0x49e983['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x352987=_0x1f912a['easing'][this['easing']](_0x334c23,this['options']['duration']*_0x334c23,0x0,0x1,this['options']['duration']):this['pos']=_0x352987=_0x334c23,this['now']=(this['end']-this['start'])*_0x352987+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x55464e&&_0x55464e['set']?_0x55464e['set'](this):_0x49e983['propHooks']['_default']['set'](this),this;

}
};
_0x49e983['prototype']['init']['prototype']=_0x49e983['prototype'];
_0x49e983['propHooks']={
'_default':{
'get':function(_0x27decc){
var _0xd803bb;
return 0x1!==_0x27decc['elem']['nodeType']||null!=_0x27decc['elem'][_0x27decc['prop']]&&null==_0x27decc['elem']['style'][_0x27decc['prop']]?_0x27decc['elem'][_0x27decc['prop']]:(_0xd803bb=_0x1f912a['css'](_0x27decc['elem'],_0x27decc['prop'],''),_0xd803bb&&'auto'!==_0xd803bb?_0xd803bb:0x0);

},'set':function(_0x28ec93){
_0x1f912a['fx']['step'][_0x28ec93['prop']]?_0x1f912a['fx']['step'][_0x28ec93['prop']](_0x28ec93):0x1!==_0x28ec93['elem']['nodeType']||null==_0x28ec93['elem']['style'][_0x1f912a['cssProps'][_0x28ec93['prop']]]&&!_0x1f912a['cssHooks'][_0x28ec93['prop']]?_0x28ec93['elem'][_0x28ec93['prop']]=_0x28ec93['now']:_0x1f912a['style'](_0x28ec93['elem'],_0x28ec93['prop'],_0x28ec93['now']+_0x28ec93['unit']);

}
}
};
_0x49e983['propHooks']['scrollTop']=_0x49e983['propHooks']['scrollLeft']={
'set':function(_0x3ef2a9){
_0x3ef2a9['elem']['nodeType']&&_0x3ef2a9['elem']['parentNode']&&(_0x3ef2a9['elem'][_0x3ef2a9['prop']]=_0x3ef2a9['now']);

}
};
_0x1f912a['easing']={
'linear':function(_0x94e753){
return _0x94e753;

},'swing':function(_0x5dfb87){
return 0.5-Math['cos'](_0x5dfb87*Math['PI'])/0x2;

},'_default':'swing'
};
_0x1f912a['fx']=_0x49e983['prototype']['init'];
_0x1f912a['fx']['step']={

};
var _0xda1443,_0x2ced77,_0x1650da=/^(?:toggle|show|hide)$/,_0x4d4610=/queueHooks$/;
_0x1f912a['Animation']=_0x1f912a['extend'](_0x356590,{
'tweeners':{
'*':[function(_0x58e583,_0x17d825){
var _0x870ffe=this['createTween'](_0x58e583,_0x17d825);
return _0x19930a(_0x870ffe['elem'],_0x58e583,_0x452352['exec'](_0x17d825),_0x870ffe),_0x870ffe;

}]
},'tweener':function(_0x4d544a,_0x2caa87){
_0x1f912a['isFunction'](_0x4d544a)?(_0x2caa87=_0x4d544a,_0x4d544a=['*']):_0x4d544a=_0x4d544a['match'](_0x501625);
for(var _0x56ffa3,_0x204ec1=0x0,_0x3c9585=_0x4d544a['length'];
_0x204ec1<_0x3c9585;
_0x204ec1++)_0x56ffa3=_0x4d544a[_0x204ec1],_0x356590['tweeners'][_0x56ffa3]=_0x356590['tweeners'][_0x56ffa3]||[],_0x356590['tweeners'][_0x56ffa3]['unshift'](_0x2caa87);

},'prefilters':[function(_0x2033f0,_0x53ffe6,_0x4e5c91){
var _0x4dd331,_0x4f6106,_0x24e10e,_0x3342b4,_0x4fa738,_0x215cc6,_0x2f0089,_0x2c9245,_0x24a46d='width'in _0x53ffe6||'height'in _0x53ffe6,_0x25b02c=this,_0x184747={

},_0x4ecc9e=_0x2033f0['style'],_0x389434=_0x2033f0['nodeType']&&_0x47e33d(_0x2033f0),_0x1b9517=_0x383d49['get'](_0x2033f0,'fxshow');
_0x4e5c91['queue']||(_0x3342b4=_0x1f912a['_queueHooks'](_0x2033f0,'fx'),null==_0x3342b4['unqueued']&&(_0x3342b4['unqueued']=0x0,_0x4fa738=_0x3342b4['empty']['fire'],_0x3342b4['empty']['fire']=function(){
_0x3342b4['unqueued']||_0x4fa738();

}),_0x3342b4['unqueued']++,_0x25b02c['always'](function(){
_0x25b02c['always'](function(){
_0x3342b4['unqueued']--;
_0x1f912a['queue'](_0x2033f0,'fx')['length']||_0x3342b4['empty']['fire']();

});

}));
for(_0x4dd331 in _0x53ffe6)if(_0x4f6106=_0x53ffe6[_0x4dd331],_0x1650da['test'](_0x4f6106)){
if(delete _0x53ffe6[_0x4dd331],_0x24e10e=_0x24e10e||'toggle'===_0x4f6106,_0x4f6106===(_0x389434?'hide':'show')){
if('show'!==_0x4f6106||!_0x1b9517||void 0x0===_0x1b9517[_0x4dd331])continue;
_0x389434=!0x0;

}_0x184747[_0x4dd331]=_0x1b9517&&_0x1b9517[_0x4dd331]||_0x1f912a['style'](_0x2033f0,_0x4dd331);

}if(_0x215cc6=!_0x1f912a['isEmptyObject'](_0x53ffe6),_0x215cc6||!_0x1f912a['isEmptyObject'](_0x184747))for(_0x4dd331 in(_0x24a46d&&0x1===_0x2033f0['nodeType']&&(_0x4e5c91['overflow']=[_0x4ecc9e['overflow'],_0x4ecc9e['overflowX'],_0x4ecc9e['overflowY']],_0x2f0089=_0x1b9517&&_0x1b9517['display'],null==_0x2f0089&&(_0x2f0089=_0x383d49['get'](_0x2033f0,'display')),_0x2c9245=_0x1f912a['css'](_0x2033f0,'display'),'none'===_0x2c9245&&(_0x2f0089?_0x2c9245=_0x2f0089:(_0xcfb5b1([_0x2033f0],!0x0),_0x2f0089=_0x2033f0['style']['display']||_0x2f0089,_0x2c9245=_0x1f912a['css'](_0x2033f0,'display'),_0xcfb5b1([_0x2033f0]))),('inline'===_0x2c9245||'inline-block'===_0x2c9245&&null!=_0x2f0089)&&'none'===_0x1f912a['css'](_0x2033f0,'float')&&(_0x215cc6||(_0x25b02c['done'](function(){
_0x4ecc9e['display']=_0x2f0089;

}),null==_0x2f0089&&(_0x2c9245=_0x4ecc9e['display'],_0x2f0089='none'===_0x2c9245?'':_0x2c9245)),_0x4ecc9e['display']='inline-block')),_0x4e5c91['overflow']&&(_0x4ecc9e['overflow']='hidden',_0x25b02c['always'](function(){
_0x4ecc9e['overflow']=_0x4e5c91['overflow'][0x0];
_0x4ecc9e['overflowX']=_0x4e5c91['overflow'][0x1];
_0x4ecc9e['overflowY']=_0x4e5c91['overflow'][0x2];

})),_0x215cc6=!0x1,_0x184747))_0x215cc6||(_0x1b9517?'hidden'in _0x1b9517&&(_0x389434=_0x1b9517['hidden']):_0x1b9517=_0x383d49['access'](_0x2033f0,'fxshow',{
'display':_0x2f0089
}),_0x24e10e&&(_0x1b9517['hidden']=!_0x389434),_0x389434&&_0xcfb5b1([_0x2033f0],!0x0),_0x25b02c['done'](function(){
_0x389434||_0xcfb5b1([_0x2033f0]);
_0x383d49['remove'](_0x2033f0,'fxshow');
for(_0x4dd331 in _0x184747)_0x1f912a['style'](_0x2033f0,_0x4dd331,_0x184747[_0x4dd331]);

})),_0x215cc6=_0x1904cf(_0x389434?_0x1b9517[_0x4dd331]:0x0,_0x4dd331,_0x25b02c),_0x4dd331 in _0x1b9517||(_0x1b9517[_0x4dd331]=_0x215cc6['start'],_0x389434&&(_0x215cc6['end']=_0x215cc6['start'],_0x215cc6['start']=0x0));

}],'prefilter':function(_0x52791b,_0x3aa25e){
_0x3aa25e?_0x356590['prefilters']['unshift'](_0x52791b):_0x356590['prefilters']['push'](_0x52791b);

}
});
_0x1f912a['speed']=function(_0x5d98d4,_0x474e2a,_0x5ee196){
var _0x196b09=_0x5d98d4&&'object'==typeof _0x5d98d4?_0x1f912a['extend']({

},_0x5d98d4):{
'complete':_0x5ee196||!_0x5ee196&&_0x474e2a||_0x1f912a['isFunction'](_0x5d98d4)&&_0x5d98d4,'duration':_0x5d98d4,'easing':_0x5ee196&&_0x474e2a||_0x474e2a&&!_0x1f912a['isFunction'](_0x474e2a)&&_0x474e2a
};
return _0x1f912a['fx']['off']?_0x196b09['duration']=0x0:'number'!=typeof _0x196b09['duration']&&(_0x196b09['duration']in _0x1f912a['fx']['speeds']?_0x196b09['duration']=_0x1f912a['fx']['speeds'][_0x196b09['duration']]:_0x196b09['duration']=_0x1f912a['fx']['speeds']['_default']),null!=_0x196b09['queue']&&!0x0!==_0x196b09['queue']||(_0x196b09['queue']='fx'),_0x196b09['old']=_0x196b09['complete'],_0x196b09['complete']=function(){
_0x1f912a['isFunction'](_0x196b09['old'])&&_0x196b09['old']['call'](this);
_0x196b09['queue']&&_0x1f912a['dequeue'](this,_0x196b09['queue']);

},_0x196b09;

};
_0x1f912a['fn']['extend']({
'fadeTo':function(_0x483419,_0x5a31ea,_0x3d92ac,_0x110f29){
return this['filter'](_0x47e33d)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x5a31ea
},_0x483419,_0x3d92ac,_0x110f29);

},'animate':function(_0x5e7eb8,_0x2a7e29,_0x177723,_0x3da987){
var _0x5e6c62=_0x1f912a['isEmptyObject'](_0x5e7eb8),_0x23405c=_0x1f912a['speed'](_0x2a7e29,_0x177723,_0x3da987);
_0x2a7e29=function(){
var _0x5865b7=_0x356590(this,_0x1f912a['extend']({

},_0x5e7eb8),_0x23405c);
(_0x5e6c62||_0x383d49['get'](this,'finish'))&&_0x5865b7['stop'](!0x0);

};
return _0x2a7e29['finish']=_0x2a7e29,_0x5e6c62||!0x1===_0x23405c['queue']?this['each'](_0x2a7e29):this['queue'](_0x23405c['queue'],_0x2a7e29);

},'stop':function(_0x557644,_0x3307b2,_0x23ac06){
var _0x34a375=function(_0x4f1f3c){
var _0x12d145=_0x4f1f3c['stop'];
delete _0x4f1f3c['stop'];
_0x12d145(_0x23ac06);

};
return'string'!=typeof _0x557644&&(_0x23ac06=_0x3307b2,_0x3307b2=_0x557644,_0x557644=void 0x0),_0x3307b2&&!0x1!==_0x557644&&this['queue'](_0x557644||'fx',[]),this['each'](function(){
var _0x21fbf8=!0x0,_0x5bf17c=null!=_0x557644&&_0x557644+'queueHooks',_0x20e693=_0x1f912a['timers'],_0x2a2dd0=_0x383d49['get'](this);
if(_0x5bf17c)_0x2a2dd0[_0x5bf17c]&&_0x2a2dd0[_0x5bf17c]['stop']&&_0x34a375(_0x2a2dd0[_0x5bf17c]);
else for(_0x5bf17c in _0x2a2dd0)_0x2a2dd0[_0x5bf17c]&&_0x2a2dd0[_0x5bf17c]['stop']&&_0x4d4610['test'](_0x5bf17c)&&_0x34a375(_0x2a2dd0[_0x5bf17c]);
for(_0x5bf17c=_0x20e693['length'];
_0x5bf17c--;
)_0x20e693[_0x5bf17c]['elem']!==this||null!=_0x557644&&_0x20e693[_0x5bf17c]['queue']!==_0x557644||(_0x20e693[_0x5bf17c]['anim']['stop'](_0x23ac06),_0x21fbf8=!0x1,_0x20e693['splice'](_0x5bf17c,0x1));
!_0x21fbf8&&_0x23ac06||_0x1f912a['dequeue'](this,_0x557644);

});

},'finish':function(_0x1935e0){
return!0x1!==_0x1935e0&&(_0x1935e0=_0x1935e0||'fx'),this['each'](function(){
var _0x45c960,_0x215bfa=_0x383d49['get'](this),_0x3e430e=_0x215bfa[_0x1935e0+'queue'];
_0x45c960=_0x215bfa[_0x1935e0+'queueHooks'];
var _0x44d48e=_0x1f912a['timers'],_0x2bd61e=_0x3e430e?_0x3e430e['length']:0x0;
_0x215bfa['finish']=!0x0;
_0x1f912a['queue'](this,_0x1935e0,[]);
_0x45c960&&_0x45c960['stop']&&_0x45c960['stop']['call'](this,!0x0);
for(_0x45c960=_0x44d48e['length'];
_0x45c960--;
)_0x44d48e[_0x45c960]['elem']===this&&_0x44d48e[_0x45c960]['queue']===_0x1935e0&&(_0x44d48e[_0x45c960]['anim']['stop'](!0x0),_0x44d48e['splice'](_0x45c960,0x1));
for(_0x45c960=0x0;
_0x45c960<_0x2bd61e;
_0x45c960++)_0x3e430e[_0x45c960]&&_0x3e430e[_0x45c960]['finish']&&_0x3e430e[_0x45c960]['finish']['call'](this);
delete _0x215bfa['finish'];

});

}
});
_0x1f912a['each'](['toggle','show','hide'],function(_0x119a2e,_0x1dd90b){
var _0x55a263=_0x1f912a['fn'][_0x1dd90b];
_0x1f912a['fn'][_0x1dd90b]=function(_0x546d9f,_0x15f2c5,_0x4fed30){
return null==_0x546d9f||'boolean'==typeof _0x546d9f?_0x55a263['apply'](this,arguments):this['animate'](_0x119763(_0x1dd90b,!0x0),_0x546d9f,_0x15f2c5,_0x4fed30);

};

});
_0x1f912a['each']({
'slideDown':_0x119763('show'),'slideUp':_0x119763('hide'),'slideToggle':_0x119763('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x4050bc,_0x3d1ed3){
_0x1f912a['fn'][_0x4050bc]=function(_0x10bf7c,_0x2c8fcb,_0x5bfab7){
return this['animate'](_0x3d1ed3,_0x10bf7c,_0x2c8fcb,_0x5bfab7);

};

});
_0x1f912a['timers']=[];
_0x1f912a['fx']['tick']=function(){
var _0x18cb49,_0x4cba12=0x0,_0xf457a0=_0x1f912a['timers'];
for(_0xda1443=_0x1f912a['now']();
_0x4cba12<_0xf457a0['length'];
_0x4cba12++)_0x18cb49=_0xf457a0[_0x4cba12],_0x18cb49()||_0xf457a0[_0x4cba12]!==_0x18cb49||_0xf457a0['splice'](_0x4cba12--,0x1);
_0xf457a0['length']||_0x1f912a['fx']['stop']();
_0xda1443=void 0x0;

};
_0x1f912a['fx']['timer']=function(_0x405b6e){
_0x1f912a['timers']['push'](_0x405b6e);
_0x1f912a['fx']['start']();

};
_0x1f912a['fx']['interval']=0xd;
_0x1f912a['fx']['start']=function(){
_0x2ced77||(_0x2ced77=!0x0,_0x1be0dd());

};
_0x1f912a['fx']['stop']=function(){
_0x2ced77=null;

};
_0x1f912a['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x1f912a['fn']['delay']=function(_0x43437b,_0x221a13){
return _0x43437b=_0x1f912a['fx']?_0x1f912a['fx']['speeds'][_0x43437b]||_0x43437b:_0x43437b,_0x221a13=_0x221a13||'fx',this['queue'](_0x221a13,function(_0x557b49,_0x17a88d){
var _0x55f5c9=_0x139a90['setTimeout'](_0x557b49,_0x43437b);
_0x17a88d['stop']=function(){
_0x139a90['clearTimeout'](_0x55f5c9);

};

});

};
var _0x45af2a=_0x649106['createElement']('input'),_0x52172a=_0x649106['createElement']('select')['appendChild'](_0x649106['createElement']('option'));
_0x45af2a['type']='checkbox';
_0x5b7f00['checkOn']=''!==_0x45af2a['value'];
_0x5b7f00['optSelected']=_0x52172a['selected'];
_0x45af2a=_0x649106['createElement']('input');
_0x45af2a['value']='t';
_0x45af2a['type']='radio';
_0x5b7f00['radioValue']='t'===_0x45af2a['value'];
var _0x443cc1,_0x20f744=_0x1f912a['expr']['attrHandle'];
_0x1f912a['fn']['extend']({
'attr':function(_0x2b9e82,_0x1adf80){
return _0x51334d(this,_0x1f912a['attr'],_0x2b9e82,_0x1adf80,0x1<arguments['length']);

},'removeAttr':function(_0xcda61a){
return this['each'](function(){
_0x1f912a['removeAttr'](this,_0xcda61a);

});

}
});
_0x1f912a['extend']({
'attr':function(_0x1bcafe,_0x46ff20,_0x1c48bc){
var _0x902111,_0x9bf443,_0x7d9194=_0x1bcafe['nodeType'];
if(0x3!==_0x7d9194&&0x8!==_0x7d9194&&0x2!==_0x7d9194)return'undefined'==typeof _0x1bcafe['getAttribute']?_0x1f912a['prop'](_0x1bcafe,_0x46ff20,_0x1c48bc):(0x1===_0x7d9194&&_0x1f912a['isXMLDoc'](_0x1bcafe)||(_0x9bf443=_0x1f912a['attrHooks'][_0x46ff20['toLowerCase']()]||(_0x1f912a['expr']['match']['bool']['test'](_0x46ff20)?_0x443cc1:void 0x0)),void 0x0!==_0x1c48bc?null===_0x1c48bc?void _0x1f912a['removeAttr'](_0x1bcafe,_0x46ff20):_0x9bf443&&'set'in _0x9bf443&&void 0x0!==(_0x902111=_0x9bf443['set'](_0x1bcafe,_0x1c48bc,_0x46ff20))?_0x902111:(_0x1bcafe['setAttribute'](_0x46ff20,_0x1c48bc+''),_0x1c48bc):_0x9bf443&&'get'in _0x9bf443&&null!==(_0x902111=_0x9bf443['get'](_0x1bcafe,_0x46ff20))?_0x902111:(_0x902111=_0x1f912a['find']['attr'](_0x1bcafe,_0x46ff20),null==_0x902111?void 0x0:_0x902111));

},'attrHooks':{
'type':{
'set':function(_0x17fc2f,_0x37a253){
if(!_0x5b7f00['radioValue']&&'radio'===_0x37a253&&_0x9a6e6c(_0x17fc2f,'input')){
var _0x7ef6fd=_0x17fc2f['value'];
return _0x17fc2f['setAttribute']('type',_0x37a253),_0x7ef6fd&&(_0x17fc2f['value']=_0x7ef6fd),_0x37a253;

}
}
}
},'removeAttr':function(_0x534091,_0x48fdaf){
var _0x2f1962,_0x1cd538=0x0,_0x59722b=_0x48fdaf&&_0x48fdaf['match'](_0x501625);
if(_0x59722b&&0x1===_0x534091['nodeType'])for(;
_0x2f1962=_0x59722b[_0x1cd538++];
)_0x534091['removeAttribute'](_0x2f1962);

}
});
_0x443cc1={
'set':function(_0x314e18,_0x16140c,_0xc214a4){
return!0x1===_0x16140c?_0x1f912a['removeAttr'](_0x314e18,_0xc214a4):_0x314e18['setAttribute'](_0xc214a4,_0xc214a4),_0xc214a4;

}
};
_0x1f912a['each'](_0x1f912a['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x2a1dae,_0xe3267b){
var _0x5b9a77=_0x20f744[_0xe3267b]||_0x1f912a['find']['attr'];
_0x20f744[_0xe3267b]=function(_0x3edcba,_0x5c160c,_0x4ab8f5){
var _0x49a802,_0x2e8745,_0x4e924f=_0x5c160c['toLowerCase']();
return _0x4ab8f5||(_0x2e8745=_0x20f744[_0x4e924f],_0x20f744[_0x4e924f]=_0x49a802,_0x49a802=null!=_0x5b9a77(_0x3edcba,_0x5c160c,_0x4ab8f5)?_0x4e924f:null,_0x20f744[_0x4e924f]=_0x2e8745),_0x49a802;

};

});
var _0x56f561=/^(?:input|select|textarea|button)$/i,_0x49dfd4=/^(?:a|area)$/i;
_0x1f912a['fn']['extend']({
'prop':function(_0x533885,_0x3a110f){
return _0x51334d(this,_0x1f912a['prop'],_0x533885,_0x3a110f,0x1<arguments['length']);

},'removeProp':function(_0x84eace){
return this['each'](function(){
delete this[_0x1f912a['propFix'][_0x84eace]||_0x84eace];

});

}
});
_0x1f912a['extend']({
'prop':function(_0x1c2efa,_0x4e49ac,_0x9aab4d){
var _0x46ce66,_0xb683cd,_0x525750=_0x1c2efa['nodeType'];
if(0x3!==_0x525750&&0x8!==_0x525750&&0x2!==_0x525750)return 0x1===_0x525750&&_0x1f912a['isXMLDoc'](_0x1c2efa)||(_0x4e49ac=_0x1f912a['propFix'][_0x4e49ac]||_0x4e49ac,_0xb683cd=_0x1f912a['propHooks'][_0x4e49ac]),void 0x0!==_0x9aab4d?_0xb683cd&&'set'in _0xb683cd&&void 0x0!==(_0x46ce66=_0xb683cd['set'](_0x1c2efa,_0x9aab4d,_0x4e49ac))?_0x46ce66:_0x1c2efa[_0x4e49ac]=_0x9aab4d:_0xb683cd&&'get'in _0xb683cd&&null!==(_0x46ce66=_0xb683cd['get'](_0x1c2efa,_0x4e49ac))?_0x46ce66:_0x1c2efa[_0x4e49ac];

},'propHooks':{
'tabIndex':{
'get':function(_0x35e8c5){
var _0x3d75b9=_0x1f912a['find']['attr'](_0x35e8c5,'tabindex');
return _0x3d75b9?parseInt(_0x3d75b9,0xa):_0x56f561['test'](_0x35e8c5['nodeName'])||_0x49dfd4['test'](_0x35e8c5['nodeName'])&&_0x35e8c5['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x5b7f00['optSelected']||(_0x1f912a['propHooks']['selected']={
'get':function(_0x3b68ac){
_0x3b68ac=_0x3b68ac['parentNode'];
return _0x3b68ac&&_0x3b68ac['parentNode']&&_0x3b68ac['parentNode']['selectedIndex'],null;

},'set':function(_0x2d73e1){
_0x2d73e1=_0x2d73e1['parentNode'];
_0x2d73e1&&(_0x2d73e1['selectedIndex'],_0x2d73e1['parentNode']&&_0x2d73e1['parentNode']['selectedIndex']);

}
});
_0x1f912a['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x1f912a['propFix'][this['toLowerCase']()]=this;

});
_0x1f912a['fn']['extend']({
'addClass':function(_0x4b9f8b){
var _0x22bf91,_0x44153a,_0x459412,_0x442893,_0x4052b3,_0x29b3a0,_0x5bb593=0x0;
if(_0x1f912a['isFunction'](_0x4b9f8b))return this['each'](function(_0xa8d660){
_0x1f912a(this)['addClass'](_0x4b9f8b['call'](this,_0xa8d660,_0x4980f8(this)));

});
if('string'==typeof _0x4b9f8b&&_0x4b9f8b)for(_0x22bf91=_0x4b9f8b['match'](_0x501625)||[];
_0x44153a=this[_0x5bb593++];
)if(_0x442893=_0x4980f8(_0x44153a),_0x459412=0x1===_0x44153a['nodeType']&&'\x20'+_0xbb561a(_0x442893)+'\x20'){
for(_0x29b3a0=0x0;
_0x4052b3=_0x22bf91[_0x29b3a0++];
)0x0>_0x459412['indexOf']('\x20'+_0x4052b3+'\x20')&&(_0x459412+=_0x4052b3+'\x20');
_0x459412=_0xbb561a(_0x459412);
_0x442893!==_0x459412&&_0x44153a['setAttribute']('class',_0x459412);

}return this;

},'removeClass':function(_0x3890e0){
var _0x53ec33,_0x3900f3,_0x168d32,_0x90ceba,_0x42a9d2,_0x2f0ccb,_0x14b1d3=0x0;
if(_0x1f912a['isFunction'](_0x3890e0))return this['each'](function(_0x3036bd){
_0x1f912a(this)['removeClass'](_0x3890e0['call'](this,_0x3036bd,_0x4980f8(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x3890e0&&_0x3890e0)for(_0x53ec33=_0x3890e0['match'](_0x501625)||[];
_0x3900f3=this[_0x14b1d3++];
)if(_0x90ceba=_0x4980f8(_0x3900f3),_0x168d32=0x1===_0x3900f3['nodeType']&&'\x20'+_0xbb561a(_0x90ceba)+'\x20'){
for(_0x2f0ccb=0x0;
_0x42a9d2=_0x53ec33[_0x2f0ccb++];
)for(;
-0x1<_0x168d32['indexOf']('\x20'+_0x42a9d2+'\x20');
)_0x168d32=_0x168d32['replace']('\x20'+_0x42a9d2+'\x20','\x20');
_0x168d32=_0xbb561a(_0x168d32);
_0x90ceba!==_0x168d32&&_0x3900f3['setAttribute']('class',_0x168d32);

}return this;

},'toggleClass':function(_0x382260,_0x3291af){
var _0x3cd268=typeof _0x382260;
return'boolean'==typeof _0x3291af&&'string'===_0x3cd268?_0x3291af?this['addClass'](_0x382260):this['removeClass'](_0x382260):_0x1f912a['isFunction'](_0x382260)?this['each'](function(_0x4b5a59){
_0x1f912a(this)['toggleClass'](_0x382260['call'](this,_0x4b5a59,_0x4980f8(this),_0x3291af),_0x3291af);

}):this['each'](function(){
var _0x56c983,_0x5757b6,_0x1dd398,_0xeaf62f;
if('string'===_0x3cd268){
_0x5757b6=0x0;
_0x1dd398=_0x1f912a(this);
for(_0xeaf62f=_0x382260['match'](_0x501625)||[];
_0x56c983=_0xeaf62f[_0x5757b6++];
)_0x1dd398['hasClass'](_0x56c983)?_0x1dd398['removeClass'](_0x56c983):_0x1dd398['addClass'](_0x56c983);

}else void 0x0!==_0x382260&&'boolean'!==_0x3cd268||(_0x56c983=_0x4980f8(this),_0x56c983&&_0x383d49['set'](this,'__className__',_0x56c983),this['setAttribute']&&this['setAttribute']('class',_0x56c983||!0x1===_0x382260?'':_0x383d49['get'](this,'__className__')||''));

});

},'hasClass':function(_0x27aa9e){
var _0x5d8d79,_0x446cdc=0x0;
for(_0x27aa9e='\x20'+_0x27aa9e+'\x20';
_0x5d8d79=this[_0x446cdc++];
)if(0x1===_0x5d8d79['nodeType']&&-0x1<('\x20'+_0xbb561a(_0x4980f8(_0x5d8d79))+'\x20')['indexOf'](_0x27aa9e))return!0x0;
return!0x1;

}
});
var _0x2a25bc=/\r/g;
_0x1f912a['fn']['extend']({
'val':function(_0x4f5a13){
var _0x3f3e35,_0x406b6d,_0x36528,_0x8a79f4=this[0x0];
if(arguments['length'])return _0x36528=_0x1f912a['isFunction'](_0x4f5a13),this['each'](function(_0x1c2cf5){
var _0x15b909;
0x1===this['nodeType']&&(_0x15b909=_0x36528?_0x4f5a13['call'](this,_0x1c2cf5,_0x1f912a(this)['val']()):_0x4f5a13,null==_0x15b909?_0x15b909='':'number'==typeof _0x15b909?_0x15b909+='':Array['isArray'](_0x15b909)&&(_0x15b909=_0x1f912a['map'](_0x15b909,function(_0x58e3df){
return null==_0x58e3df?'':_0x58e3df+'';

})),_0x3f3e35=_0x1f912a['valHooks'][this['type']]||_0x1f912a['valHooks'][this['nodeName']['toLowerCase']()],_0x3f3e35&&'set'in _0x3f3e35&&void 0x0!==_0x3f3e35['set'](this,_0x15b909,'value')||(this['value']=_0x15b909));

});
if(_0x8a79f4)return _0x3f3e35=_0x1f912a['valHooks'][_0x8a79f4['type']]||_0x1f912a['valHooks'][_0x8a79f4['nodeName']['toLowerCase']()],_0x3f3e35&&'get'in _0x3f3e35&&void 0x0!==(_0x406b6d=_0x3f3e35['get'](_0x8a79f4,'value'))?_0x406b6d:(_0x406b6d=_0x8a79f4['value'],'string'==typeof _0x406b6d?_0x406b6d['replace'](_0x2a25bc,''):null==_0x406b6d?'':_0x406b6d);

}
});
_0x1f912a['extend']({
'valHooks':{
'option':{
'get':function(_0x1feb53){
var _0x79a4c0=_0x1f912a['find']['attr'](_0x1feb53,'value');
return null!=_0x79a4c0?_0x79a4c0:_0xbb561a(_0x1f912a['text'](_0x1feb53));

}
},'select':{
'get':function(_0x292460){
var _0x3732ee,_0x38440b,_0x1096c4=_0x292460['options'],_0x2a56ba=_0x292460['selectedIndex'],_0x550fc4='select-one'===_0x292460['type'],_0x156876=_0x550fc4?null:[],_0x2af78b=_0x550fc4?_0x2a56ba+0x1:_0x1096c4['length'];
for(_0x38440b=0x0>_0x2a56ba?_0x2af78b:_0x550fc4?_0x2a56ba:0x0;
_0x38440b<_0x2af78b;
_0x38440b++)if(_0x3732ee=_0x1096c4[_0x38440b],(_0x3732ee['selected']||_0x38440b===_0x2a56ba)&&!_0x3732ee['disabled']&&(!_0x3732ee['parentNode']['disabled']||!_0x9a6e6c(_0x3732ee['parentNode'],'optgroup'))){
if(_0x292460=_0x1f912a(_0x3732ee)['val'](),_0x550fc4)return _0x292460;
_0x156876['push'](_0x292460);

}return _0x156876;

},'set':function(_0x2d655a,_0x4c4022){
for(var _0x162671,_0x572909,_0x5bc1b3=_0x2d655a['options'],_0x37799e=_0x1f912a['makeArray'](_0x4c4022),_0x19d601=_0x5bc1b3['length'];
_0x19d601--;
)_0x572909=_0x5bc1b3[_0x19d601],(_0x572909['selected']=-0x1<_0x1f912a['inArray'](_0x1f912a['valHooks']['option']['get'](_0x572909),_0x37799e))&&(_0x162671=!0x0);
return _0x162671||(_0x2d655a['selectedIndex']=-0x1),_0x37799e;

}
}
}
});
_0x1f912a['each'](['radio','checkbox'],function(){
_0x1f912a['valHooks'][this]={
'set':function(_0x4ed8db,_0x548e47){
if(Array['isArray'](_0x548e47))return _0x4ed8db['checked']=-0x1<_0x1f912a['inArray'](_0x1f912a(_0x4ed8db)['val'](),_0x548e47);

}
};
_0x5b7f00['checkOn']||(_0x1f912a['valHooks'][this]['get']=function(_0x51b0fd){
return null===_0x51b0fd['getAttribute']('value')?'on':_0x51b0fd['value'];

});

});
var _0x41cdf2=/^(?:focusinfocus|focusoutblur)$/;
_0x1f912a['extend'](_0x1f912a['event'],{
'trigger':function(_0x56f60a,_0x359eb1,_0x4ca1ed,_0x34a697){
var _0x5afaee,_0x5d7b0a,_0x529f05,_0x35de2b,_0x56fd75,_0x500d82,_0xdd0bb,_0x1cd9ef=[_0x4ca1ed||_0x649106],_0x1b9c48=_0x457ad3['call'](_0x56f60a,'type')?_0x56f60a['type']:_0x56f60a;
_0x5afaee=_0x457ad3['call'](_0x56f60a,'namespace')?_0x56f60a['namespace']['split']('.'):[];
if(_0x5d7b0a=_0x529f05=_0x4ca1ed=_0x4ca1ed||_0x649106,0x3!==_0x4ca1ed['nodeType']&&0x8!==_0x4ca1ed['nodeType']&&!_0x41cdf2['test'](_0x1b9c48+_0x1f912a['event']['triggered'])&&(-0x1<_0x1b9c48['indexOf']('.')&&(_0x5afaee=_0x1b9c48['split']('.'),_0x1b9c48=_0x5afaee['shift'](),_0x5afaee['sort']()),_0x56fd75=0x0>_0x1b9c48['indexOf'](':')&&'on'+_0x1b9c48,_0x56f60a=_0x56f60a[_0x1f912a['expando']]?_0x56f60a:new _0x1f912a['Event'](_0x1b9c48,'object'==typeof _0x56f60a&&_0x56f60a),_0x56f60a['isTrigger']=_0x34a697?0x2:0x3,_0x56f60a['namespace']=_0x5afaee['join']('.'),_0x56f60a['rnamespace']=_0x56f60a['namespace']?RegExp('(^|\x5c.)'+_0x5afaee['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x56f60a['result']=void 0x0,_0x56f60a['target']||(_0x56f60a['target']=_0x4ca1ed),_0x359eb1=null==_0x359eb1?[_0x56f60a]:_0x1f912a['makeArray'](_0x359eb1,[_0x56f60a]),_0xdd0bb=_0x1f912a['event']['special'][_0x1b9c48]||{

},_0x34a697||!_0xdd0bb['trigger']||!0x1!==_0xdd0bb['trigger']['apply'](_0x4ca1ed,_0x359eb1))){
if(!_0x34a697&&!_0xdd0bb['noBubble']&&!_0x1f912a['isWindow'](_0x4ca1ed)){
_0x35de2b=_0xdd0bb['delegateType']||_0x1b9c48;
for(_0x41cdf2['test'](_0x35de2b+_0x1b9c48)||(_0x5d7b0a=_0x5d7b0a['parentNode']);
_0x5d7b0a;
_0x5d7b0a=_0x5d7b0a['parentNode'])_0x1cd9ef['push'](_0x5d7b0a),_0x529f05=_0x5d7b0a;
_0x529f05===(_0x4ca1ed['ownerDocument']||_0x649106)&&_0x1cd9ef['push'](_0x529f05['defaultView']||_0x529f05['parentWindow']||_0x139a90);

}for(_0x5afaee=0x0;
(_0x5d7b0a=_0x1cd9ef[_0x5afaee++])&&!_0x56f60a['isPropagationStopped']();
)_0x56f60a['type']=0x1<_0x5afaee?_0x35de2b:_0xdd0bb['bindType']||_0x1b9c48,(_0x500d82=(_0x383d49['get'](_0x5d7b0a,'events')||{

})[_0x56f60a['type']]&&_0x383d49['get'](_0x5d7b0a,'handle'))&&_0x500d82['apply'](_0x5d7b0a,_0x359eb1),(_0x500d82=_0x56fd75&&_0x5d7b0a[_0x56fd75])&&_0x500d82['apply']&&_0x220ed2(_0x5d7b0a)&&(_0x56f60a['result']=_0x500d82['apply'](_0x5d7b0a,_0x359eb1),!0x1===_0x56f60a['result']&&_0x56f60a['preventDefault']());
return _0x56f60a['type']=_0x1b9c48,_0x34a697||_0x56f60a['isDefaultPrevented']()||_0xdd0bb['_default']&&!0x1!==_0xdd0bb['_default']['apply'](_0x1cd9ef['pop'](),_0x359eb1)||!_0x220ed2(_0x4ca1ed)||_0x56fd75&&_0x1f912a['isFunction'](_0x4ca1ed[_0x1b9c48])&&!_0x1f912a['isWindow'](_0x4ca1ed)&&(_0x529f05=_0x4ca1ed[_0x56fd75],_0x529f05&&(_0x4ca1ed[_0x56fd75]=null),_0x1f912a['event']['triggered']=_0x1b9c48,_0x4ca1ed[_0x1b9c48](),_0x1f912a['event']['triggered']=void 0x0,_0x529f05&&(_0x4ca1ed[_0x56fd75]=_0x529f05)),_0x56f60a['result'];

}
},'simulate':function(_0x19508b,_0x2e5854,_0x53c982){
_0x19508b=_0x1f912a['extend'](new _0x1f912a['Event'](),_0x53c982,{
'type':_0x19508b,'isSimulated':!0x0
});
_0x1f912a['event']['trigger'](_0x19508b,null,_0x2e5854);

}
});
_0x1f912a['fn']['extend']({
'trigger':function(_0x2cb81e,_0x3ecdc4){
return this['each'](function(){
_0x1f912a['event']['trigger'](_0x2cb81e,_0x3ecdc4,this);

});

},'triggerHandler':function(_0x540e99,_0x3e8f61){
var _0xd30c13=this[0x0];
if(_0xd30c13)return _0x1f912a['event']['trigger'](_0x540e99,_0x3e8f61,_0xd30c13,!0x0);

}
});
_0x1f912a['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x449fdc,_0x524450){
_0x1f912a['fn'][_0x524450]=function(_0x314d08,_0xb174f4){
return 0x0<arguments['length']?this['on'](_0x524450,null,_0x314d08,_0xb174f4):this['trigger'](_0x524450);

};

});
_0x1f912a['fn']['extend']({
'hover':function(_0x1ae225,_0x33d704){
return this['mouseenter'](_0x1ae225)['mouseleave'](_0x33d704||_0x1ae225);

}
});
_0x5b7f00['focusin']='onfocusin'in _0x139a90;
_0x5b7f00['focusin']||_0x1f912a['each']({
'focus':'focusin','blur':'focusout'
},function(_0x51bae7,_0x29b89b){
var _0x659cad=function(_0x27ee8d){
_0x1f912a['event']['simulate'](_0x29b89b,_0x27ee8d['target'],_0x1f912a['event']['fix'](_0x27ee8d));

};
_0x1f912a['event']['special'][_0x29b89b]={
'setup':function(){
var _0x4753d9=this['ownerDocument']||this,_0x131b58=_0x383d49['access'](_0x4753d9,_0x29b89b);
_0x131b58||_0x4753d9['addEventListener'](_0x51bae7,_0x659cad,!0x0);
_0x383d49['access'](_0x4753d9,_0x29b89b,(_0x131b58||0x0)+0x1);

},'teardown':function(){
var _0x474f01=this['ownerDocument']||this,_0x4237a7=_0x383d49['access'](_0x474f01,_0x29b89b)-0x1;
_0x4237a7?_0x383d49['access'](_0x474f01,_0x29b89b,_0x4237a7):(_0x474f01['removeEventListener'](_0x51bae7,_0x659cad,!0x0),_0x383d49['remove'](_0x474f01,_0x29b89b));

}
};

});
var _0x101ba7=_0x139a90['location'],_0x6f8030=_0x1f912a['now'](),_0x2b2dc0=/\?/;
_0x1f912a['parseXML']=function(_0x5bfa55){
var _0x18affc;
if(!_0x5bfa55||'string'!=typeof _0x5bfa55)return null;
try{
_0x18affc=new _0x139a90['DOMParser']()['parseFromString'](_0x5bfa55,'text/xml');

}catch(_0x3d3b35){
_0x18affc=void 0x0;

}return _0x18affc&&!_0x18affc['getElementsByTagName']('parsererror')['length']||_0x1f912a['error']('Invalid\x20XML:\x20'+_0x5bfa55),_0x18affc;

};
var _0x187df8=/\[\]$/,_0x9e032e=/\r?\n/g,_0x4ff0fc=/^(?:submit|button|image|reset|file)$/i,_0x1d5a7b=/^(?:input|select|textarea|keygen)/i;
_0x1f912a['param']=function(_0x52eb3e,_0x4b4c01){
var _0x2d560c,_0x1e9812=[],_0x30e032=function(_0x4e66f7,_0x2ade31){
var _0x433164=_0x1f912a['isFunction'](_0x2ade31)?_0x2ade31():_0x2ade31;
_0x1e9812[_0x1e9812['length']]=encodeURIComponent(_0x4e66f7)+'='+encodeURIComponent(null==_0x433164?'':_0x433164);

};
if(Array['isArray'](_0x52eb3e)||_0x52eb3e['jquery']&&!_0x1f912a['isPlainObject'](_0x52eb3e))_0x1f912a['each'](_0x52eb3e,function(){
_0x30e032(this['name'],this['value']);

});
else for(_0x2d560c in _0x52eb3e)_0xd62ae3(_0x2d560c,_0x52eb3e[_0x2d560c],_0x4b4c01,_0x30e032);
return _0x1e9812['join']('&');

};
_0x1f912a['fn']['extend']({
'serialize':function(){
return _0x1f912a['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x3ce304=_0x1f912a['prop'](this,'elements');
return _0x3ce304?_0x1f912a['makeArray'](_0x3ce304):this;

})['filter'](function(){
var _0x3269d7=this['type'];
return this['name']&&!_0x1f912a(this)['is'](':disabled')&&_0x1d5a7b['test'](this['nodeName'])&&!_0x4ff0fc['test'](_0x3269d7)&&(this['checked']||!_0x14e2f7['test'](_0x3269d7));

})['map'](function(_0x4625a6,_0x36d219){
var _0x54eecb=_0x1f912a(this)['val']();
return null==_0x54eecb?null:Array['isArray'](_0x54eecb)?_0x1f912a['map'](_0x54eecb,function(_0xc515){
return{
'name':_0x36d219['name'],'value':_0xc515['replace'](_0x9e032e,'\x0d\x0a')
};

}):{
'name':_0x36d219['name'],'value':_0x54eecb['replace'](_0x9e032e,'\x0d\x0a')
};

})['get']();

}
});
var _0x2038f5=/%20/g,_0x3c3354=/#.*$/,_0x18ca4d=/([?&])_=[^&]*/,_0xd12486=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x4038a7=/^(?:GET|HEAD)$/,_0x2b5282=/^\/\//,_0x4a21e6={

},_0x55983d={

},_0x2edbf0='*/'['concat']('*'),_0x3ac5ae=_0x649106['createElement']('a');
_0x3ac5ae['href']=_0x101ba7['href'];
_0x1f912a['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x101ba7['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x101ba7['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x2edbf0,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x1f912a['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x140dc5,_0x7458c7){
return _0x7458c7?_0xc11ee(_0xc11ee(_0x140dc5,_0x1f912a['ajaxSettings']),_0x7458c7):_0xc11ee(_0x1f912a['ajaxSettings'],_0x140dc5);

},'ajaxPrefilter':_0xc99992(_0x4a21e6),'ajaxTransport':_0xc99992(_0x55983d),'ajax':function(_0x529f3a,_0x326e2a){
function _0x4ca104(_0x4afbd8,_0x4435a2,_0x2d47b3,_0x4ad137){
var _0x6fdc59,_0x533207,_0x9a1f06,_0x1f1db1,_0x1a90cf=_0x4435a2;
if(!_0x408e88){
_0x408e88=!0x0;
_0x135954&&_0x139a90['clearTimeout'](_0x135954);
_0x1086ed=void 0x0;
_0x4af110=_0x4ad137||'';
_0x6a8d62['readyState']=0x0<_0x4afbd8?0x4:0x0;
_0x4ad137=0xc8<=_0x4afbd8&&0x12c>_0x4afbd8||0x130===_0x4afbd8;
if(_0x2d47b3){
_0x9a1f06=_0x1f3baf;
for(var _0xfa598e=_0x6a8d62,_0x30f91d,_0x48ebdd,_0xa28a1f,_0x5d3601,_0x4b5197=_0x9a1f06['contents'],_0x2d7e1f=_0x9a1f06['dataTypes'];
'*'===_0x2d7e1f[0x0];
)_0x2d7e1f['shift'](),void 0x0===_0x30f91d&&(_0x30f91d=_0x9a1f06['mimeType']||_0xfa598e['getResponseHeader']('Content-Type'));
if(_0x30f91d)for(_0x48ebdd in _0x4b5197)if(_0x4b5197[_0x48ebdd]&&_0x4b5197[_0x48ebdd]['test'](_0x30f91d)){
_0x2d7e1f['unshift'](_0x48ebdd);
break;

}if(_0x2d7e1f[0x0]in _0x2d47b3)_0xa28a1f=_0x2d7e1f[0x0];
else{
for(_0x48ebdd in _0x2d47b3){
if(!_0x2d7e1f[0x0]||_0x9a1f06['converters'][_0x48ebdd+'\x20'+_0x2d7e1f[0x0]]){
_0xa28a1f=_0x48ebdd;
break;

}_0x5d3601||(_0x5d3601=_0x48ebdd);

}_0xa28a1f=_0xa28a1f||_0x5d3601;

}_0x9a1f06=_0x2d47b3=_0xa28a1f?(_0xa28a1f!==_0x2d7e1f[0x0]&&_0x2d7e1f['unshift'](_0xa28a1f),_0x2d47b3[_0xa28a1f]):void 0x0;

}var _0x263f42;
_0x529150:{
_0x2d47b3=_0x1f3baf;
_0x30f91d=_0x9a1f06;
_0x48ebdd=_0x6a8d62;
_0xa28a1f=_0x4ad137;
var _0x6587d2,_0x58b913,_0x4eb713;
_0x9a1f06={

};
_0xfa598e=_0x2d47b3['dataTypes']['slice']();
if(_0xfa598e[0x1])for(_0x6587d2 in _0x2d47b3['converters'])_0x9a1f06[_0x6587d2['toLowerCase']()]=_0x2d47b3['converters'][_0x6587d2];
for(_0x5d3601=_0xfa598e['shift']();
_0x5d3601;
)if(_0x2d47b3['responseFields'][_0x5d3601]&&(_0x48ebdd[_0x2d47b3['responseFields'][_0x5d3601]]=_0x30f91d),!_0x4eb713&&_0xa28a1f&&_0x2d47b3['dataFilter']&&(_0x30f91d=_0x2d47b3['dataFilter'](_0x30f91d,_0x2d47b3['dataType'])),_0x4eb713=_0x5d3601,_0x5d3601=_0xfa598e['shift']())if('*'===_0x5d3601)_0x5d3601=_0x4eb713;
else if('*'!==_0x4eb713&&_0x4eb713!==_0x5d3601){
if(_0x6587d2=_0x9a1f06[_0x4eb713+'\x20'+_0x5d3601]||_0x9a1f06['*\x20'+_0x5d3601],!_0x6587d2)for(_0x263f42 in _0x9a1f06)if(_0x58b913=_0x263f42['split']('\x20'),_0x58b913[0x1]===_0x5d3601&&(_0x6587d2=_0x9a1f06[_0x4eb713+'\x20'+_0x58b913[0x0]]||_0x9a1f06['*\x20'+_0x58b913[0x0]])){
!0x0===_0x6587d2?_0x6587d2=_0x9a1f06[_0x263f42]:!0x0!==_0x9a1f06[_0x263f42]&&(_0x5d3601=_0x58b913[0x0],_0xfa598e['unshift'](_0x58b913[0x1]));
break;

}if(!0x0!==_0x6587d2)if(_0x6587d2&&_0x2d47b3['throws'])_0x30f91d=_0x6587d2(_0x30f91d);
else try{
_0x30f91d=_0x6587d2(_0x30f91d);

}catch(_0x405002){
_0x263f42={
'state':'parsererror','error':_0x6587d2?_0x405002:'No\x20conversion\x20from\x20'+_0x4eb713+'\x20to\x20'+_0x5d3601
};
break _0x529150;

}
}_0x263f42={
'state':'success','data':_0x30f91d
};

}_0x9a1f06=_0x263f42;
_0x4ad137?(_0x1f3baf['ifModified']&&(_0x1f1db1=_0x6a8d62['getResponseHeader']('Last-Modified'),_0x1f1db1&&(_0x1f912a['lastModified'][_0x3989a7]=_0x1f1db1),_0x1f1db1=_0x6a8d62['getResponseHeader']('etag'),_0x1f1db1&&(_0x1f912a['etag'][_0x3989a7]=_0x1f1db1)),0xcc===_0x4afbd8||'HEAD'===_0x1f3baf['type']?_0x1a90cf='nocontent':0x130===_0x4afbd8?_0x1a90cf='notmodified':(_0x1a90cf=_0x9a1f06['state'],_0x6fdc59=_0x9a1f06['data'],_0x533207=_0x9a1f06['error'],_0x4ad137=!_0x533207)):(_0x533207=_0x1a90cf,!_0x4afbd8&&_0x1a90cf||(_0x1a90cf='error',0x0>_0x4afbd8&&(_0x4afbd8=0x0)));
_0x6a8d62['status']=_0x4afbd8;
_0x6a8d62['statusText']=(_0x4435a2||_0x1a90cf)+'';
_0x4ad137?_0x2a1eb1['resolveWith'](_0x3d023d,[_0x6fdc59,_0x1a90cf,_0x6a8d62]):_0x2a1eb1['rejectWith'](_0x3d023d,[_0x6a8d62,_0x1a90cf,_0x533207]);
_0x6a8d62['statusCode'](_0x40b250);
_0x40b250=void 0x0;
_0x1e2dac&&_0xa8275d['trigger'](_0x4ad137?'ajaxSuccess':'ajaxError',[_0x6a8d62,_0x1f3baf,_0x4ad137?_0x6fdc59:_0x533207]);
_0xead722['fireWith'](_0x3d023d,[_0x6a8d62,_0x1a90cf]);
_0x1e2dac&&(_0xa8275d['trigger']('ajaxComplete',[_0x6a8d62,_0x1f3baf]),--_0x1f912a['active']||_0x1f912a['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x529f3a&&(_0x326e2a=_0x529f3a,_0x529f3a=void 0x0);
_0x326e2a=_0x326e2a||{

};
var _0x1086ed,_0x3989a7,_0x4af110,_0x496b07,_0x135954,_0x4635d7,_0x408e88,_0x1e2dac,_0x346f77,_0x3b68ec,_0x1f3baf=_0x1f912a['ajaxSetup']({

},_0x326e2a),_0x3d023d=_0x1f3baf['context']||_0x1f3baf,_0xa8275d=_0x1f3baf['context']&&(_0x3d023d['nodeType']||_0x3d023d['jquery'])?_0x1f912a(_0x3d023d):_0x1f912a['event'],_0x2a1eb1=_0x1f912a['Deferred'](),_0xead722=_0x1f912a['Callbacks']('once\x20memory'),_0x40b250=_0x1f3baf['statusCode']||{

},_0x5f394e={

},_0x3859b2={

},_0x3dbae9='canceled',_0x6a8d62={
'readyState':0x0,'getResponseHeader':function(_0x3845c6){
var _0x19af4c;
if(_0x408e88){
if(!_0x496b07)for(_0x496b07={

};
_0x19af4c=_0xd12486['exec'](_0x4af110);
)_0x496b07[_0x19af4c[0x1]['toLowerCase']()]=_0x19af4c[0x2];
_0x19af4c=_0x496b07[_0x3845c6['toLowerCase']()];

}return null==_0x19af4c?null:_0x19af4c;

},'getAllResponseHeaders':function(){
return _0x408e88?_0x4af110:null;

},'setRequestHeader':function(_0x410a7e,_0xac79d4){
return null==_0x408e88&&(_0x410a7e=_0x3859b2[_0x410a7e['toLowerCase']()]=_0x3859b2[_0x410a7e['toLowerCase']()]||_0x410a7e,_0x5f394e[_0x410a7e]=_0xac79d4),this;

},'overrideMimeType':function(_0x2cb3e4){
return null==_0x408e88&&(_0x1f3baf['mimeType']=_0x2cb3e4),this;

},'statusCode':function(_0x444834){
var _0x2643e9;
if(_0x444834)if(_0x408e88)_0x6a8d62['always'](_0x444834[_0x6a8d62['status']]);
else for(_0x2643e9 in _0x444834)_0x40b250[_0x2643e9]=[_0x40b250[_0x2643e9],_0x444834[_0x2643e9]];
return this;

},'abort':function(_0x11e7be){
_0x11e7be=_0x11e7be||_0x3dbae9;
return _0x1086ed&&_0x1086ed['abort'](_0x11e7be),_0x4ca104(0x0,_0x11e7be),this;

}
};
if(_0x2a1eb1['promise'](_0x6a8d62),_0x1f3baf['url']=((_0x529f3a||_0x1f3baf['url']||_0x101ba7['href'])+'')['replace'](_0x2b5282,_0x101ba7['protocol']+'//'),_0x1f3baf['type']=_0x326e2a['method']||_0x326e2a['type']||_0x1f3baf['method']||_0x1f3baf['type'],_0x1f3baf['dataTypes']=(_0x1f3baf['dataType']||'*')['toLowerCase']()['match'](_0x501625)||[''],null==_0x1f3baf['crossDomain']){
_0x4635d7=_0x649106['createElement']('a');
try{
_0x4635d7['href']=_0x1f3baf['url'],_0x4635d7['href']=_0x4635d7['href'],_0x1f3baf['crossDomain']=_0x3ac5ae['protocol']+'//'+_0x3ac5ae['host']!=_0x4635d7['protocol']+'//'+_0x4635d7['host'];

}catch(_0x3657a5){
_0x1f3baf['crossDomain']=!0x0;

}
}if(_0x1f3baf['data']&&_0x1f3baf['processData']&&'string'!=typeof _0x1f3baf['data']&&(_0x1f3baf['data']=_0x1f912a['param'](_0x1f3baf['data'],_0x1f3baf['traditional'])),_0x123bde(_0x4a21e6,_0x1f3baf,_0x326e2a,_0x6a8d62),_0x408e88)return _0x6a8d62;
(_0x1e2dac=_0x1f912a['event']&&_0x1f3baf['global'])&&0x0===_0x1f912a['active']++&&_0x1f912a['event']['trigger']('ajaxStart');
_0x1f3baf['type']=_0x1f3baf['type']['toUpperCase']();
_0x1f3baf['hasContent']=!_0x4038a7['test'](_0x1f3baf['type']);
_0x3989a7=_0x1f3baf['url']['replace'](_0x3c3354,'');
_0x1f3baf['hasContent']?_0x1f3baf['data']&&_0x1f3baf['processData']&&0x0===(_0x1f3baf['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x1f3baf['data']=_0x1f3baf['data']['replace'](_0x2038f5,'+')):(_0x3b68ec=_0x1f3baf['url']['slice'](_0x3989a7['length']),_0x1f3baf['data']&&(_0x3989a7+=(_0x2b2dc0['test'](_0x3989a7)?'&':'?')+_0x1f3baf['data'],delete _0x1f3baf['data']),!0x1===_0x1f3baf['cache']&&(_0x3989a7=_0x3989a7['replace'](_0x18ca4d,'$1'),_0x3b68ec=(_0x2b2dc0['test'](_0x3989a7)?'&':'?')+'_='+_0x6f8030++ +_0x3b68ec),_0x1f3baf['url']=_0x3989a7+_0x3b68ec);
_0x1f3baf['ifModified']&&(_0x1f912a['lastModified'][_0x3989a7]&&_0x6a8d62['setRequestHeader']('If-Modified-Since',_0x1f912a['lastModified'][_0x3989a7]),_0x1f912a['etag'][_0x3989a7]&&_0x6a8d62['setRequestHeader']('If-None-Match',_0x1f912a['etag'][_0x3989a7]));
(_0x1f3baf['data']&&_0x1f3baf['hasContent']&&!0x1!==_0x1f3baf['contentType']||_0x326e2a['contentType'])&&_0x6a8d62['setRequestHeader']('Content-Type',_0x1f3baf['contentType']);
_0x6a8d62['setRequestHeader']('Accept',_0x1f3baf['dataTypes'][0x0]&&_0x1f3baf['accepts'][_0x1f3baf['dataTypes'][0x0]]?_0x1f3baf['accepts'][_0x1f3baf['dataTypes'][0x0]]+('*'!==_0x1f3baf['dataTypes'][0x0]?',\x20'+_0x2edbf0+';
\x20q=0.01':''):_0x1f3baf['accepts']['*']);
for(_0x346f77 in _0x1f3baf['headers'])_0x6a8d62['setRequestHeader'](_0x346f77,_0x1f3baf['headers'][_0x346f77]);
if(_0x1f3baf['beforeSend']&&(!0x1===_0x1f3baf['beforeSend']['call'](_0x3d023d,_0x6a8d62,_0x1f3baf)||_0x408e88))return _0x6a8d62['abort']();
if(_0x3dbae9='abort',_0xead722['add'](_0x1f3baf['complete']),_0x6a8d62['done'](_0x1f3baf['success']),_0x6a8d62['fail'](_0x1f3baf['error']),_0x1086ed=_0x123bde(_0x55983d,_0x1f3baf,_0x326e2a,_0x6a8d62)){
if(_0x6a8d62['readyState']=0x1,_0x1e2dac&&_0xa8275d['trigger']('ajaxSend',[_0x6a8d62,_0x1f3baf]),_0x408e88)return _0x6a8d62;
_0x1f3baf['async']&&0x0<_0x1f3baf['timeout']&&(_0x135954=_0x139a90['setTimeout'](function(){
_0x6a8d62['abort']('timeout');

},_0x1f3baf['timeout']));
try{
_0x408e88=!0x1,_0x1086ed['send'](_0x5f394e,_0x4ca104);

}catch(_0x4f4df6){
if(_0x408e88)throw _0x4f4df6;
_0x4ca104(-0x1,_0x4f4df6);

}
}else _0x4ca104(-0x1,'No\x20Transport');
return _0x6a8d62;

},'getJSON':function(_0xadc042,_0x860954,_0x5ce0a3){
return _0x1f912a['get'](_0xadc042,_0x860954,_0x5ce0a3,'json');

},'getScript':function(_0x5f471c,_0x2c80a3){
return _0x1f912a['get'](_0x5f471c,void 0x0,_0x2c80a3,'script');

}
});
_0x1f912a['each'](['get','post'],function(_0xe9abac,_0x1e52bc){
_0x1f912a[_0x1e52bc]=function(_0x288b71,_0x366431,_0x204c4a,_0x1d2755){
return _0x1f912a['isFunction'](_0x366431)&&(_0x1d2755=_0x1d2755||_0x204c4a,_0x204c4a=_0x366431,_0x366431=void 0x0),_0x1f912a['ajax'](_0x1f912a['extend']({
'url':_0x288b71,'type':_0x1e52bc,'dataType':_0x1d2755,'data':_0x366431,'success':_0x204c4a
},_0x1f912a['isPlainObject'](_0x288b71)&&_0x288b71));

};

});
_0x1f912a['_evalUrl']=function(_0xd0608b){
return _0x1f912a['ajax']({
'url':_0xd0608b,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x1f912a['fn']['extend']({
'wrapAll':function(_0x135ec1){
var _0x1e5bc5;
return this[0x0]&&(_0x1f912a['isFunction'](_0x135ec1)&&(_0x135ec1=_0x135ec1['call'](this[0x0])),_0x1e5bc5=_0x1f912a(_0x135ec1,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x1e5bc5['insertBefore'](this[0x0]),_0x1e5bc5['map'](function(){
for(var _0x27a22d=this;
_0x27a22d['firstElementChild'];
)_0x27a22d=_0x27a22d['firstElementChild'];
return _0x27a22d;

})['append'](this)),this;

},'wrapInner':function(_0x1833f8){
return _0x1f912a['isFunction'](_0x1833f8)?this['each'](function(_0x1d00c6){
_0x1f912a(this)['wrapInner'](_0x1833f8['call'](this,_0x1d00c6));

}):this['each'](function(){
var _0x300d2e=_0x1f912a(this),_0x1a09c6=_0x300d2e['contents']();
_0x1a09c6['length']?_0x1a09c6['wrapAll'](_0x1833f8):_0x300d2e['append'](_0x1833f8);

});

},'wrap':function(_0x1cfe4f){
var _0x4c9c88=_0x1f912a['isFunction'](_0x1cfe4f);
return this['each'](function(_0x1b2f3b){
_0x1f912a(this)['wrapAll'](_0x4c9c88?_0x1cfe4f['call'](this,_0x1b2f3b):_0x1cfe4f);

});

},'unwrap':function(_0xde974d){
return this['parent'](_0xde974d)['not']('body')['each'](function(){
_0x1f912a(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x1f912a['expr']['pseudos']['hidden']=function(_0x17eed3){
return!_0x1f912a['expr']['pseudos']['visible'](_0x17eed3);

};
_0x1f912a['expr']['pseudos']['visible']=function(_0x312f29){
return!(!_0x312f29['offsetWidth']&&!_0x312f29['offsetHeight']&&!_0x312f29['getClientRects']()['length']);

};
_0x1f912a['ajaxSettings']['xhr']=function(){
try{
return new _0x139a90['XMLHttpRequest']();

}catch(_0x3aeff4){

}
};
var _0x506fba={
'0':0xc8,1223:0xcc
},_0x5e8af3=_0x1f912a['ajaxSettings']['xhr']();
_0x5b7f00['cors']=!!_0x5e8af3&&'withCredentials'in _0x5e8af3;
_0x5b7f00['ajax']=_0x5e8af3=!!_0x5e8af3;
_0x1f912a['ajaxTransport'](function(_0x5df6ce){
var _0x30acaf,_0x138225;
if(_0x5b7f00['cors']||_0x5e8af3&&!_0x5df6ce['crossDomain'])return{
'send':function(_0x28e59d,_0x14f439){
var _0x34d5fe,_0x2ae5c5=_0x5df6ce['xhr']();
if(_0x2ae5c5['open'](_0x5df6ce['type'],_0x5df6ce['url'],_0x5df6ce['async'],_0x5df6ce['username'],_0x5df6ce['password']),_0x5df6ce['xhrFields'])for(_0x34d5fe in _0x5df6ce['xhrFields'])_0x2ae5c5[_0x34d5fe]=_0x5df6ce['xhrFields'][_0x34d5fe];
_0x5df6ce['mimeType']&&_0x2ae5c5['overrideMimeType']&&_0x2ae5c5['overrideMimeType'](_0x5df6ce['mimeType']);
_0x5df6ce['crossDomain']||_0x28e59d['X-Requested-With']||(_0x28e59d['X-Requested-With']='XMLHttpRequest');
for(_0x34d5fe in _0x28e59d)_0x2ae5c5['setRequestHeader'](_0x34d5fe,_0x28e59d[_0x34d5fe]);
_0x30acaf=function(_0x2592c4){
return function(){
_0x30acaf&&(_0x30acaf=_0x138225=_0x2ae5c5['onload']=_0x2ae5c5['onerror']=_0x2ae5c5['onabort']=_0x2ae5c5['onreadystatechange']=null,'abort'===_0x2592c4?_0x2ae5c5['abort']():'error'===_0x2592c4?'number'!=typeof _0x2ae5c5['status']?_0x14f439(0x0,'error'):_0x14f439(_0x2ae5c5['status'],_0x2ae5c5['statusText']):_0x14f439(_0x506fba[_0x2ae5c5['status']]||_0x2ae5c5['status'],_0x2ae5c5['statusText'],'text'!==(_0x2ae5c5['responseType']||'text')||'string'!=typeof _0x2ae5c5['responseText']?{
'binary':_0x2ae5c5['response']
}:{
'text':_0x2ae5c5['responseText']
},_0x2ae5c5['getAllResponseHeaders']()));

};

};
_0x2ae5c5['onload']=_0x30acaf();
_0x138225=_0x2ae5c5['onerror']=_0x30acaf('error');
void 0x0!==_0x2ae5c5['onabort']?_0x2ae5c5['onabort']=_0x138225:_0x2ae5c5['onreadystatechange']=function(){
0x4===_0x2ae5c5['readyState']&&_0x139a90['setTimeout'](function(){
_0x30acaf&&_0x138225();

});

};
_0x30acaf=_0x30acaf('abort');
try{
_0x2ae5c5['send'](_0x5df6ce['hasContent']&&_0x5df6ce['data']||null);

}catch(_0x1ae3f8){
if(_0x30acaf)throw _0x1ae3f8;

}
},'abort':function(){
_0x30acaf&&_0x30acaf();

}
};

});
_0x1f912a['ajaxPrefilter'](function(_0x3bf2ef){
_0x3bf2ef['crossDomain']&&(_0x3bf2ef['contents']['script']=!0x1);

});
_0x1f912a['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x35c9f6){
return _0x1f912a['globalEval'](_0x35c9f6),_0x35c9f6;

}
}
});
_0x1f912a['ajaxPrefilter']('script',function(_0x1f5c82){
void 0x0===_0x1f5c82['cache']&&(_0x1f5c82['cache']=!0x1);
_0x1f5c82['crossDomain']&&(_0x1f5c82['type']='GET');

});
_0x1f912a['ajaxTransport']('script',function(_0x357f83){
if(_0x357f83['crossDomain']){
var _0x59b1d8,_0x4dc6cd;
return{
'send':function(_0x6fedaf,_0x35e0be){
_0x59b1d8=_0x1f912a('<script>')['prop']({
'charset':_0x357f83['scriptCharset'],'src':_0x357f83['url']
})['on']('load\x20error',_0x4dc6cd=function(_0x58eec2){
_0x59b1d8['remove']();
_0x4dc6cd=null;
_0x58eec2&&_0x35e0be('error'===_0x58eec2['type']?0x194:0xc8,_0x58eec2['type']);

});
_0x649106['head']['appendChild'](_0x59b1d8[0x0]);

},'abort':function(){
_0x4dc6cd&&_0x4dc6cd();

}
};

}
});
var _0x5b4e75=[],_0x94b3f=/(=)\?(?=&|$)|\?\?/;
_0x1f912a['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0xffb35a=_0x5b4e75['pop']()||_0x1f912a['expando']+'_'+_0x6f8030++;
return this[_0xffb35a]=!0x0,_0xffb35a;

}
});
_0x1f912a['ajaxPrefilter']('json\x20jsonp',function(_0x2ffd74,_0x38eb96,_0x455f30){
var _0x57cc37,_0x292bc4,_0x18a07d,_0x2622a7=!0x1!==_0x2ffd74['jsonp']&&(_0x94b3f['test'](_0x2ffd74['url'])?'url':'string'==typeof _0x2ffd74['data']&&0x0===(_0x2ffd74['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x94b3f['test'](_0x2ffd74['data'])&&'data');
if(_0x2622a7||'jsonp'===_0x2ffd74['dataTypes'][0x0])return _0x57cc37=_0x2ffd74['jsonpCallback']=_0x1f912a['isFunction'](_0x2ffd74['jsonpCallback'])?_0x2ffd74['jsonpCallback']():_0x2ffd74['jsonpCallback'],_0x2622a7?_0x2ffd74[_0x2622a7]=_0x2ffd74[_0x2622a7]['replace'](_0x94b3f,'$1'+_0x57cc37):!0x1!==_0x2ffd74['jsonp']&&(_0x2ffd74['url']+=(_0x2b2dc0['test'](_0x2ffd74['url'])?'&':'?')+_0x2ffd74['jsonp']+'='+_0x57cc37),_0x2ffd74['converters']['script\x20json']=function(){
return _0x18a07d||_0x1f912a['error'](_0x57cc37+'\x20was\x20not\x20called'),_0x18a07d[0x0];

},_0x2ffd74['dataTypes'][0x0]='json',_0x292bc4=_0x139a90[_0x57cc37],_0x139a90[_0x57cc37]=function(){
_0x18a07d=arguments;

},_0x455f30['always'](function(){
void 0x0===_0x292bc4?_0x1f912a(_0x139a90)['removeProp'](_0x57cc37):_0x139a90[_0x57cc37]=_0x292bc4;
_0x2ffd74[_0x57cc37]&&(_0x2ffd74['jsonpCallback']=_0x38eb96['jsonpCallback'],_0x5b4e75['push'](_0x57cc37));
_0x18a07d&&_0x1f912a['isFunction'](_0x292bc4)&&_0x292bc4(_0x18a07d[0x0]);
_0x18a07d=_0x292bc4=void 0x0;

}),'script';

});
var _0x457479=_0x5b7f00,_0x39551e,_0x120e67=_0x649106['implementation']['createHTMLDocument']('')['body'];
_0x39551e=(_0x120e67['innerHTML']='<form></form><form></form>',0x2===_0x120e67['childNodes']['length']);
_0x457479['createHTMLDocument']=_0x39551e;
_0x1f912a['parseHTML']=function(_0x409f0f,_0x48b1ad,_0x865f7c){
if('string'!=typeof _0x409f0f)return[];
'boolean'==typeof _0x48b1ad&&(_0x865f7c=_0x48b1ad,_0x48b1ad=!0x1);
var _0x1c61cb,_0x2249f4,_0x4f310a;
return _0x48b1ad||(_0x5b7f00['createHTMLDocument']?(_0x48b1ad=_0x649106['implementation']['createHTMLDocument'](''),_0x1c61cb=_0x48b1ad['createElement']('base'),_0x1c61cb['href']=_0x649106['location']['href'],_0x48b1ad['head']['appendChild'](_0x1c61cb)):_0x48b1ad=_0x649106),_0x2249f4=_0x24d2c7['exec'](_0x409f0f),_0x4f310a=!_0x865f7c&&[],_0x2249f4?[_0x48b1ad['createElement'](_0x2249f4[0x1])]:(_0x2249f4=_0x3e222d([_0x409f0f],_0x48b1ad,_0x4f310a),_0x4f310a&&_0x4f310a['length']&&_0x1f912a(_0x4f310a)['remove'](),_0x1f912a['merge']([],_0x2249f4['childNodes']));

};
_0x1f912a['fn']['load']=function(_0x54bb17,_0x3e64d9,_0x1e5f5a){
var _0x1451af,_0x44b17d,_0x3b03cd,_0x5dbf24=this,_0x5762d5=_0x54bb17['indexOf']('\x20');
return-0x1<_0x5762d5&&(_0x1451af=_0xbb561a(_0x54bb17['slice'](_0x5762d5)),_0x54bb17=_0x54bb17['slice'](0x0,_0x5762d5)),_0x1f912a['isFunction'](_0x3e64d9)?(_0x1e5f5a=_0x3e64d9,_0x3e64d9=void 0x0):_0x3e64d9&&'object'==typeof _0x3e64d9&&(_0x44b17d='POST'),0x0<_0x5dbf24['length']&&_0x1f912a['ajax']({
'url':_0x54bb17,'type':_0x44b17d||'GET','dataType':'html','data':_0x3e64d9
})['done'](function(_0x5e69d3){
_0x3b03cd=arguments;
_0x5dbf24['html'](_0x1451af?_0x1f912a('<div>')['append'](_0x1f912a['parseHTML'](_0x5e69d3))['find'](_0x1451af):_0x5e69d3);

})['always'](_0x1e5f5a&&function(_0x5a3be2,_0x15de15){
_0x5dbf24['each'](function(){
_0x1e5f5a['apply'](this,_0x3b03cd||[_0x5a3be2['responseText'],_0x15de15,_0x5a3be2]);

});

}),this;

};
_0x1f912a['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x174ad4,_0x5f214e){
_0x1f912a['fn'][_0x5f214e]=function(_0x120f4c){
return this['on'](_0x5f214e,_0x120f4c);

};

});
_0x1f912a['expr']['pseudos']['animated']=function(_0x5d048f){
return _0x1f912a['grep'](_0x1f912a['timers'],function(_0x30f019){
return _0x5d048f===_0x30f019['elem'];

})['length'];

};
_0x1f912a['offset']={
'setOffset':function(_0x39df71,_0x289d3f,_0x21ee87){
var _0x38f174,_0x37342c,_0x34a09d,_0x572027,_0x583224,_0x30f253,_0x1ff5a7=_0x1f912a['css'](_0x39df71,'position'),_0x2605c4=_0x1f912a(_0x39df71),_0x3cf01f={

};
'static'===_0x1ff5a7&&(_0x39df71['style']['position']='relative');
_0x583224=_0x2605c4['offset']();
_0x34a09d=_0x1f912a['css'](_0x39df71,'top');
_0x30f253=_0x1f912a['css'](_0x39df71,'left');
('absolute'===_0x1ff5a7||'fixed'===_0x1ff5a7)&&-0x1<(_0x34a09d+_0x30f253)['indexOf']('auto')?(_0x38f174=_0x2605c4['position'](),_0x572027=_0x38f174['top'],_0x37342c=_0x38f174['left']):(_0x572027=parseFloat(_0x34a09d)||0x0,_0x37342c=parseFloat(_0x30f253)||0x0);
_0x1f912a['isFunction'](_0x289d3f)&&(_0x289d3f=_0x289d3f['call'](_0x39df71,_0x21ee87,_0x1f912a['extend']({

},_0x583224)));
null!=_0x289d3f['top']&&(_0x3cf01f['top']=_0x289d3f['top']-_0x583224['top']+_0x572027);
null!=_0x289d3f['left']&&(_0x3cf01f['left']=_0x289d3f['left']-_0x583224['left']+_0x37342c);
'using'in _0x289d3f?_0x289d3f['using']['call'](_0x39df71,_0x3cf01f):_0x2605c4['css'](_0x3cf01f);

}
};
_0x1f912a['fn']['extend']({
'offset':function(_0x394c67){
if(arguments['length'])return void 0x0===_0x394c67?this:this['each'](function(_0x5eccc0){
_0x1f912a['offset']['setOffset'](this,_0x394c67,_0x5eccc0);

});
var _0x4a00b4,_0x4bae65,_0x3e3935,_0x5cb29b,_0x23dc2b=this[0x0];
if(_0x23dc2b)return _0x23dc2b['getClientRects']()['length']?(_0x3e3935=_0x23dc2b['getBoundingClientRect'](),_0x4a00b4=_0x23dc2b['ownerDocument'],_0x4bae65=_0x4a00b4['documentElement'],_0x5cb29b=_0x4a00b4['defaultView'],{
'top':_0x3e3935['top']+_0x5cb29b['pageYOffset']-_0x4bae65['clientTop'],'left':_0x3e3935['left']+_0x5cb29b['pageXOffset']-_0x4bae65['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x1a080f,_0x4113fd,_0x188737=this[0x0],_0x2fc892={
'top':0x0,'left':0x0
};
return'fixed'===_0x1f912a['css'](_0x188737,'position')?_0x4113fd=_0x188737['getBoundingClientRect']():(_0x1a080f=this['offsetParent'](),_0x4113fd=this['offset'](),_0x9a6e6c(_0x1a080f[0x0],'html')||(_0x2fc892=_0x1a080f['offset']()),_0x2fc892={
'top':_0x2fc892['top']+_0x1f912a['css'](_0x1a080f[0x0],'borderTopWidth',!0x0),'left':_0x2fc892['left']+_0x1f912a['css'](_0x1a080f[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x4113fd['top']-_0x2fc892['top']-_0x1f912a['css'](_0x188737,'marginTop',!0x0),'left':_0x4113fd['left']-_0x2fc892['left']-_0x1f912a['css'](_0x188737,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x35fcfc=this['offsetParent'];
_0x35fcfc&&'static'===_0x1f912a['css'](_0x35fcfc,'position');
)_0x35fcfc=_0x35fcfc['offsetParent'];
return _0x35fcfc||_0x266c1e;

});

}
});
_0x1f912a['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x573a02,_0x15bd2e){
var _0x41bdbb='pageYOffset'===_0x15bd2e;
_0x1f912a['fn'][_0x573a02]=function(_0x1c82db){
return _0x51334d(this,function(_0x4c3545,_0x4d324f,_0x3b5e11){
var _0x5184c5;
return _0x1f912a['isWindow'](_0x4c3545)?_0x5184c5=_0x4c3545:0x9===_0x4c3545['nodeType']&&(_0x5184c5=_0x4c3545['defaultView']),void 0x0===_0x3b5e11?_0x5184c5?_0x5184c5[_0x15bd2e]:_0x4c3545[_0x4d324f]:void(_0x5184c5?_0x5184c5['scrollTo'](_0x41bdbb?_0x5184c5['pageXOffset']:_0x3b5e11,_0x41bdbb?_0x3b5e11:_0x5184c5['pageYOffset']):_0x4c3545[_0x4d324f]=_0x3b5e11);

},_0x573a02,_0x1c82db,arguments['length']);

};

});
_0x1f912a['each'](['top','left'],function(_0x11c4f9,_0xf8962c){
_0x1f912a['cssHooks'][_0xf8962c]=_0x426236(_0x5b7f00['pixelPosition'],function(_0x414aea,_0x41e1ab){
if(_0x41e1ab)return _0x41e1ab=_0x157a0b(_0x414aea,_0xf8962c),_0xbef7e7['test'](_0x41e1ab)?_0x1f912a(_0x414aea)['position']()[_0xf8962c]+'px':_0x41e1ab;

});

});
_0x1f912a['each']({
'Height':'height','Width':'width'
},function(_0x5a3bed,_0x718f89){
_0x1f912a['each']({
'padding':'inner'+_0x5a3bed,'content':_0x718f89,'':'outer'+_0x5a3bed
},function(_0x576fe2,_0x223d29){
_0x1f912a['fn'][_0x223d29]=function(_0x4b1786,_0x47f8aa){
var _0x2ed375=arguments['length']&&(_0x576fe2||'boolean'!=typeof _0x4b1786),_0x1b92e0=_0x576fe2||(!0x0===_0x4b1786||!0x0===_0x47f8aa?'margin':'border');
return _0x51334d(this,function(_0x190a0a,_0x1676e4,_0x3767b0){
var _0x5560f5;
return _0x1f912a['isWindow'](_0x190a0a)?0x0===_0x223d29['indexOf']('outer')?_0x190a0a['inner'+_0x5a3bed]:_0x190a0a['document']['documentElement']['client'+_0x5a3bed]:0x9===_0x190a0a['nodeType']?(_0x5560f5=_0x190a0a['documentElement'],Math['max'](_0x190a0a['body']['scroll'+_0x5a3bed],_0x5560f5['scroll'+_0x5a3bed],_0x190a0a['body']['offset'+_0x5a3bed],_0x5560f5['offset'+_0x5a3bed],_0x5560f5['client'+_0x5a3bed])):void 0x0===_0x3767b0?_0x1f912a['css'](_0x190a0a,_0x1676e4,_0x1b92e0):_0x1f912a['style'](_0x190a0a,_0x1676e4,_0x3767b0,_0x1b92e0);

},_0x718f89,_0x2ed375?_0x4b1786:void 0x0,_0x2ed375);

};

});

});
_0x1f912a['fn']['extend']({
'bind':function(_0x475b6c,_0x3288f1,_0x29859f){
return this['on'](_0x475b6c,null,_0x3288f1,_0x29859f);

},'unbind':function(_0x4dccd1,_0x10a786){
return this['off'](_0x4dccd1,null,_0x10a786);

},'delegate':function(_0x178ea7,_0x28f0ec,_0x4385b8,_0x2a8ee7){
return this['on'](_0x28f0ec,_0x178ea7,_0x4385b8,_0x2a8ee7);

},'undelegate':function(_0x3c04c4,_0x449ccb,_0x5ecacb){
return 0x1===arguments['length']?this['off'](_0x3c04c4,'**'):this['off'](_0x449ccb,_0x3c04c4||'**',_0x5ecacb);

}
});
_0x1f912a['holdReady']=function(_0x117b0d){
_0x117b0d?_0x1f912a['readyWait']++:_0x1f912a['ready'](!0x0);

};
_0x1f912a['isArray']=Array['isArray'];
_0x1f912a['parseJSON']=JSON['parse'];
_0x1f912a['nodeName']=_0x9a6e6c;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x1f912a;

});
var _0x5b5d74=_0x139a90['jQuery'],_0x25f12e=_0x139a90['$'];
return _0x1f912a['noConflict']=function(_0x2e6eb4){
return _0x139a90['$']===_0x1f912a&&(_0x139a90['$']=_0x25f12e),_0x2e6eb4&&_0x139a90['jQuery']===_0x1f912a&&(_0x139a90['jQuery']=_0x5b5d74),_0x1f912a;

},_0x392a2e||(_0x139a90['jQuery']=_0x139a90['$']=_0x1f912a),_0x1f912a;

});
function getInternetExplorerVersion(){
var _0x5cc710=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x5cc710=parseFloat(RegExp['$1']));
return _0x5cc710;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x41efad){
for(var _0x4c67e9=window['location']['search']['substring'](0x1)['split']('&'),_0x35cefd=0x0;
_0x35cefd<_0x4c67e9['length'];
_0x35cefd++){
var _0x3add9a=_0x4c67e9[_0x35cefd]['split']('=');
if(decodeURIComponent(_0x3add9a[0x0])==_0x41efad)return decodeURIComponent(_0x3add9a[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x393c68,_0x2f1e86){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x2f1e86||null;
this['settings']={

};
for(var _0x280a31 in this['defaults'])this['settings'][_0x280a31]=this['defaults'][_0x280a31];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x393c68))for(var _0x4490a8 in _0x393c68)this['settings'][_0x4490a8]=_0x393c68[_0x4490a8];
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
var _0x4ae7e0=this,_0x2c70d3=this['settings'],_0x1dfda2={

},_0x2bf634;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x1dfda2=jukebox['Manager']['features']);
if(!0x0===_0x1dfda2['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x46e3c4=function(_0x49503a){
_0x4ae7e0['__addToManager'](_0x49503a);

};
this['context']['addEventListener']('canplaythrough',_0x46e3c4,!0x0);
window['setTimeout'](function(){
_0x4ae7e0['context']['removeEventListener']('canplaythrough',_0x46e3c4,!0x0);
_0x46e3c4('timeout');

},_0x2c70d3['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x2bf634 in this['HTML5API'])this[_0x2bf634]=this['HTML5API'][_0x2bf634];
0x1<_0x1dfda2['channels']?!0x0===_0x2c70d3['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x2c70d3['spritemap'][_0x2c70d3['autoplay']]&&this['play'](_0x2c70d3['autoplay']):0x1===_0x1dfda2['channels']&&void 0x0!==_0x2c70d3['spritemap'][_0x2c70d3['autoplay']]&&(this['backgroundMusic']=_0x2c70d3['spritemap'][_0x2c70d3['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x2c70d3['autoplay']));
0x1==_0x1dfda2['channels']&&!0x0!==_0x2c70d3['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x4ae7e0['isPlaying']&&(_0x4ae7e0['pause'](),_0x4ae7e0['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x4ae7e0['__wasAutoPaused']&&(_0x4ae7e0['resume'](),delete _0x4ae7e0['_wasAutoPaused']);

}));

}else if(!0x0===_0x1dfda2['flashaudio']){
for(_0x2bf634 in this['FLASHAPI'])this[_0x2bf634]=this['FLASHAPI'][_0x2bf634];
_0x1dfda2=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x2c70d3['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x1dfda2);
!0x0===_0x2c70d3['autoplay']?this['play'](0x0):_0x2c70d3['spritemap'][_0x2c70d3['autoplay']]&&this['play'](_0x2c70d3['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x4da59a){
var _0x100576,_0x46e384=this['settings']['flashMediaElement'],_0x5f1ddd,_0x38902f={
'flashvars':_0x4da59a['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x100576=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x100576);
var _0x27ddc2=document['createElement']('object');
_0x27ddc2['id']='jukebox-flashstream-'+this['id'];
_0x27ddc2['setAttribute']('type','application/x-shockwave-flash');
_0x27ddc2['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x27ddc2['setAttribute']('width','0');
_0x27ddc2['setAttribute']('height','0');
_0x38902f['movie']=_0x46e384+'?x='+(Date['now']?Date['now']():+new Date());
_0x38902f['flashvars']=_0x4da59a['join']('&amp;
');
for(_0x5f1ddd in _0x38902f)_0x4da59a=document['createElement']('param'),_0x4da59a['setAttribute']('name',_0x5f1ddd),_0x4da59a['setAttribute']('value',_0x38902f[_0x5f1ddd]),_0x27ddc2['appendChild'](_0x4da59a);
_0x100576['outerHTML']=_0x27ddc2['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x100576=document['createElement']('embed');
_0x100576['id']='jukebox-flashstream-'+this['id'];
_0x100576['setAttribute']('type','application/x-shockwave-flash');
_0x100576['setAttribute']('width','100');
_0x100576['setAttribute']('height','100');
_0x38902f['play']=!0x1;
_0x38902f['loop']=!0x1;
_0x38902f['src']=_0x46e384+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x5f1ddd in _0x38902f)_0x100576['setAttribute'](_0x5f1ddd,_0x38902f[_0x5f1ddd]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x100576);
this['context']=_0x100576;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x16ff0a=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x16ff0a,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x16ff0a-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x415f2e,_0x4fc7ae){
if(null!==this['isPlaying']&&!0x0!==_0x4fc7ae)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x415f2e,this['id']);
else{
var _0x287e4e=this['settings']['spritemap'],_0x4b1bbc;
if(void 0x0!==_0x287e4e[_0x415f2e])_0x4b1bbc=_0x287e4e[_0x415f2e]['start'];
else if('number'===typeof _0x415f2e){
_0x4b1bbc=_0x415f2e;
for(var _0xbff15d in _0x287e4e)if(_0x4b1bbc>=_0x287e4e[_0xbff15d]['start']&&_0x4b1bbc<=_0x287e4e[_0xbff15d]['end']){
_0x415f2e=_0xbff15d;
break;

}
}void 0x0!==_0x4b1bbc&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x287e4e[_0x415f2e])&&(this['isPlaying']=this['settings']['spritemap'][_0x415f2e],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x4b1bbc));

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

},'resume':function(_0x52f4e7){
_0x52f4e7='number'===typeof _0x52f4e7?_0x52f4e7:this['__lastPosition'];
if(null!==_0x52f4e7)return this['play'](_0x52f4e7),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0xebaed1){
this['context']['volume']=_0xebaed1;
return 0.0001>Math['abs'](this['context']['volume']-_0xebaed1)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x241686){
try{
return this['context']['currentTime']=_0x241686,!0x0;

}catch(_0x3485ec){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0xbccd32){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0xbccd32),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x1e6ede){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x1e6ede):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x119737){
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
for(var _0x4a0df5 in this['defaults'])this['settings'][_0x4a0df5]=this['defaults'][_0x4a0df5];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x119737))for(var _0x26b991 in _0x119737)this['settings'][_0x26b991]=_0x119737[_0x26b991];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x217aa0=window['Audio']&&new Audio();
if(_0x217aa0&&_0x217aa0['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0xfb3486=[{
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
}],_0x46c43b,_0x4be4fa,_0x28e837=0x0,_0x138ba9=_0xfb3486['length'];
_0x28e837<_0x138ba9;
_0x28e837++)if(_0x4be4fa=_0xfb3486[_0x28e837]['e'],_0xfb3486[_0x28e837]['m']['length']&&'object'===typeof _0xfb3486[_0x28e837]['m'])for(var _0x29e8ad=0x0,_0x386cca=_0xfb3486[_0x28e837]['m']['length'];
_0x29e8ad<_0x386cca;
_0x29e8ad++)if(_0x46c43b=_0xfb3486[_0x28e837]['m'][_0x29e8ad],''!==_0x217aa0['canPlayType'](_0x46c43b)){
this['codecs'][_0x4be4fa]=_0x46c43b;
break;

}else this['codecs'][_0x4be4fa]||(this['codecs'][_0x4be4fa]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x217aa0['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x217aa0['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x10dd40){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x5bb53f){
return this['__players']&&void 0x0!==this['__players'][_0x5bb53f]?this['__players'][_0x5bb53f]:null;

},'__getClone':function(_0x51bd4e,_0x50e89e){
for(var _0x4fa4ee in this['__clones']){
var _0x68c9e3=this['__clones'][_0x4fa4ee];
if(null===_0x68c9e3['isPlaying']&&_0x68c9e3['origin']===_0x51bd4e)return _0x68c9e3;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x50e89e)){
_0x4fa4ee={

};
for(var _0x3b4da4 in _0x50e89e)_0x4fa4ee[_0x3b4da4]=_0x50e89e[_0x3b4da4];
_0x4fa4ee['autoplay']=!0x1;
_0x3b4da4=new jukebox['Player'](_0x4fa4ee,_0x51bd4e);
_0x3b4da4['isClone']=!0x0;
_0x3b4da4['wasReady']=!0x1;
return this['__clones'][_0x3b4da4['id']]=_0x3b4da4;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x121c51=this['__queue'][0x0],_0x1f42a6=this['__getPlayerById'](_0x121c51['origin']);
if(null!==_0x1f42a6){
var _0x52e9b8=this['__getClone'](_0x121c51['origin'],_0x1f42a6['settings']);
null!==_0x52e9b8&&(!0x0===this['features']['volume']&&(_0x1f42a6=this['__players'][_0x121c51['origin']])&&_0x52e9b8['setVolume'](_0x1f42a6['getVolume']()),this['add'](_0x52e9b8),_0x52e9b8['play'](_0x121c51['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x52e9b8 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x121c51=this['__queue'][0x0],_0x1f42a6=this['__getPlayerById'](_0x121c51['origin']),null!==_0x1f42a6&&_0x1f42a6['play'](_0x121c51['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x121c51=this['__players'][_0x52e9b8],_0x1f42a6=_0x121c51['getCurrentTime']()||0x0,_0x121c51['isPlaying']&&!0x1===_0x121c51['wasReady']?_0x121c51['wasReady']=_0x121c51['setCurrentTime'](_0x121c51['isPlaying']['start']):_0x121c51['isPlaying']&&!0x0===_0x121c51['wasReady']?_0x1f42a6>_0x121c51['isPlaying']['end']&&(!0x0===_0x121c51['isPlaying']['loop']?_0x121c51['play'](_0x121c51['isPlaying']['start'],!0x0):_0x121c51['stop']()):_0x121c51['isClone']&&null===_0x121c51['isPlaying']?this['remove'](_0x121c51):void 0x0!==_0x121c51['backgroundMusic']&&null===_0x121c51['isPlaying']&&_0x1f42a6>_0x121c51['backgroundMusic']['end']&&_0x121c51['backgroundHackForiOS']();

},'getPlayableResource':function(_0x3b79fa){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x3b79fa)&&(_0x3b79fa=[_0x3b79fa]);
for(var _0x51c49b=0x0,_0x203283=_0x3b79fa['length'];
_0x51c49b<_0x203283;
_0x51c49b++){
var _0x128937=_0x3b79fa[_0x51c49b],_0x11907a=_0x128937['match'](/\.([^\.]*)$/)[0x1];
if(_0x11907a&&this['codecs'][_0x11907a])return _0x128937;

}return null;

},'add':function(_0x1b7253){
return _0x1b7253 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x1b7253['id']]?(this['__playersLength']++,this['__players'][_0x1b7253['id']]=_0x1b7253,!0x0):!0x1;

},'remove':function(_0x1fb9e4){
return _0x1fb9e4 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x1fb9e4['id']]?(this['__playersLength']--,delete this['__players'][_0x1fb9e4['id']],!0x0):!0x1;

},'addToQueue':function(_0x4212ea,_0x4b928b){
return('string'===typeof _0x4212ea||'number'===typeof _0x4212ea)&&void 0x0!==this['__players'][_0x4b928b]?(this['__queue']['push']({
'pointer':_0x4212ea,'origin':_0x4b928b
}),!0x0):!0x1;

}
};
(function(){
var _0x476973=function(){
this['init']();

};
_0x476973['prototype']={
'init':function(){
var _0x43fb38=this||_0x5e7c15;
_0x43fb38['_counter']=0x3e8;
_0x43fb38['_html5AudioPool']=[];
_0x43fb38['html5PoolSize']=0xa;
_0x43fb38['_codecs']={

};
_0x43fb38['_howls']=[];
_0x43fb38['_muted']=!0x1;
_0x43fb38['_volume']=0x1;
_0x43fb38['_canPlayEvent']='canplaythrough';
_0x43fb38['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x43fb38['masterGain']=null;
_0x43fb38['noAudio']=!0x1;
_0x43fb38['usingWebAudio']=!0x0;
_0x43fb38['autoSuspend']=!0x1;
_0x43fb38['ctx']=null;
_0x43fb38['autoUnlock']=!0x0;
_0x43fb38['_setup']();
return _0x43fb38;

},'volume':function(_0x44f65f){
var _0x1b5647=this||_0x5e7c15;
_0x44f65f=parseFloat(_0x44f65f);
_0x1b5647['ctx']||_0x3873f7();
if('undefined'!==typeof _0x44f65f&&0x0<=_0x44f65f&&0x1>=_0x44f65f){
_0x1b5647['_volume']=_0x44f65f;
if(_0x1b5647['_muted'])return _0x1b5647;
_0x1b5647['usingWebAudio']&&_0x1b5647['masterGain']['gain']['setValueAtTime'](_0x44f65f,_0x5e7c15['ctx']['currentTime']);
for(var _0x581d8d=0x0;
_0x581d8d<_0x1b5647['_howls']['length'];
_0x581d8d++)if(!_0x1b5647['_howls'][_0x581d8d]['_webAudio'])for(var _0x32038b=_0x1b5647['_howls'][_0x581d8d]['_getSoundIds'](),_0x11d08e=0x0;
_0x11d08e<_0x32038b['length'];
_0x11d08e++){
var _0x57c1da=_0x1b5647['_howls'][_0x581d8d]['_soundById'](_0x32038b[_0x11d08e]);
_0x57c1da&&_0x57c1da['_node']&&(_0x57c1da['_node']['volume']=_0x57c1da['_volume']*_0x44f65f);

}return _0x1b5647;

}return _0x1b5647['_volume'];

},'mute':function(_0x5780b8){
var _0x1bdbb4=this||_0x5e7c15;
_0x1bdbb4['ctx']||_0x3873f7();
_0x1bdbb4['_muted']=_0x5780b8;
_0x1bdbb4['usingWebAudio']&&_0x1bdbb4['masterGain']['gain']['setValueAtTime'](_0x5780b8?0x0:_0x1bdbb4['_volume'],_0x5e7c15['ctx']['currentTime']);
for(var _0x4ffd66=0x0;
_0x4ffd66<_0x1bdbb4['_howls']['length'];
_0x4ffd66++)if(!_0x1bdbb4['_howls'][_0x4ffd66]['_webAudio'])for(var _0x295816=_0x1bdbb4['_howls'][_0x4ffd66]['_getSoundIds'](),_0x239f45=0x0;
_0x239f45<_0x295816['length'];
_0x239f45++){
var _0x83f8d6=_0x1bdbb4['_howls'][_0x4ffd66]['_soundById'](_0x295816[_0x239f45]);
_0x83f8d6&&_0x83f8d6['_node']&&(_0x83f8d6['_node']['muted']=_0x5780b8?!0x0:_0x83f8d6['_muted']);

}return _0x1bdbb4;

},'stop':function(){
for(var _0x12df4d=this||_0x5e7c15,_0x4a2102=0x0;
_0x4a2102<_0x12df4d['_howls']['length'];
_0x4a2102++)_0x12df4d['_howls'][_0x4a2102]['stop']();
return _0x12df4d;

},'unload':function(){
for(var _0x7adee1=this||_0x5e7c15,_0x1db692=_0x7adee1['_howls']['length']-0x1;
0x0<=_0x1db692;
_0x1db692--)_0x7adee1['_howls'][_0x1db692]['unload']();
_0x7adee1['usingWebAudio']&&_0x7adee1['ctx']&&'undefined'!==typeof _0x7adee1['ctx']['close']&&(_0x7adee1['ctx']['close'](),_0x7adee1['ctx']=null,_0x3873f7());
return _0x7adee1;

},'codecs':function(_0x51b6cd){
return(this||_0x5e7c15)['_codecs'][_0x51b6cd['replace'](/^x-/,'')];

},'_setup':function(){
var _0x1662ac=this||_0x5e7c15;
_0x1662ac['state']=_0x1662ac['ctx']?_0x1662ac['ctx']['state']||'suspended':'suspended';
_0x1662ac['_autoSuspend']();
if(!_0x1662ac['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x3b2cc8=new Audio();
'undefined'===typeof _0x3b2cc8['oncanplaythrough']&&(_0x1662ac['_canPlayEvent']='canplay');

}catch(_0x2eb024){
_0x1662ac['noAudio']=!0x0;

}else _0x1662ac['noAudio']=!0x0;
try{
_0x3b2cc8=new Audio(),_0x3b2cc8['muted']&&(_0x1662ac['noAudio']=!0x0);

}catch(_0x698167){

}_0x1662ac['noAudio']||_0x1662ac['_setupCodecs']();
return _0x1662ac;

},'_setupCodecs':function(){
var _0x35840b=this||_0x5e7c15,_0x4f4dc1=null;
try{
_0x4f4dc1='undefined'!==typeof Audio?new Audio():null;

}catch(_0x5ec2de){
return _0x35840b;

}if(!_0x4f4dc1||'function'!==typeof _0x4f4dc1['canPlayType'])return _0x35840b;
var _0x497625=_0x4f4dc1['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x9eee33=_0x35840b['_navigator']&&_0x35840b['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x9eee33=_0x9eee33&&0x21>parseInt(_0x9eee33[0x0]['split']('/')[0x1],0xa);
_0x35840b['_codecs']={
'mp3':!(_0x9eee33||!_0x497625&&!_0x4f4dc1['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x497625,'opus':!!_0x4f4dc1['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x4f4dc1['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x4f4dc1['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x4f4dc1['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x4f4dc1['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x4f4dc1['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x4f4dc1['canPlayType']('audio/x-m4a;
')||_0x4f4dc1['canPlayType']('audio/m4a;
')||_0x4f4dc1['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x4f4dc1['canPlayType']('audio/x-m4b;
')||_0x4f4dc1['canPlayType']('audio/m4b;
')||_0x4f4dc1['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x4f4dc1['canPlayType']('audio/x-mp4;
')||_0x4f4dc1['canPlayType']('audio/mp4;
')||_0x4f4dc1['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x4f4dc1['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x4f4dc1['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x4f4dc1['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x4f4dc1['canPlayType']('audio/x-flac;
')||_0x4f4dc1['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x35840b;

},'_unlockAudio':function(){
var _0x50ae1b=this||_0x5e7c15;
if(!_0x50ae1b['_audioUnlocked']&&_0x50ae1b['ctx']){
_0x50ae1b['_audioUnlocked']=!0x1;
_0x50ae1b['autoUnlock']=!0x1;
!_0x50ae1b['_mobileUnloaded']&&0xac44!==_0x50ae1b['ctx']['sampleRate']&&(_0x50ae1b['_mobileUnloaded']=!0x0,_0x50ae1b['unload']());
_0x50ae1b['_scratchBuffer']=_0x50ae1b['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x1386dd=function(){
for(;
_0x50ae1b['_html5AudioPool']['length']<_0x50ae1b['html5PoolSize'];
)try{
var _0x4bd04a=new Audio();
_0x4bd04a['_unlocked']=!0x0;
_0x50ae1b['_releaseHtml5Audio'](_0x4bd04a);

}catch(_0x2e2920){
_0x50ae1b['noAudio']=!0x0;
break;

}for(_0x4bd04a=0x0;
_0x4bd04a<_0x50ae1b['_howls']['length'];
_0x4bd04a++)if(!_0x50ae1b['_howls'][_0x4bd04a]['_webAudio'])for(var _0x5152d2=_0x50ae1b['_howls'][_0x4bd04a]['_getSoundIds'](),_0x3f1a1e=0x0;
_0x3f1a1e<_0x5152d2['length'];
_0x3f1a1e++){
var _0x53316f=_0x50ae1b['_howls'][_0x4bd04a]['_soundById'](_0x5152d2[_0x3f1a1e]);
_0x53316f&&_0x53316f['_node']&&!_0x53316f['_node']['_unlocked']&&(_0x53316f['_node']['_unlocked']=!0x0,_0x53316f['_node']['load']());

}_0x50ae1b['_autoResume']();
var _0x54917c=_0x50ae1b['ctx']['createBufferSource']();
_0x54917c['buffer']=_0x50ae1b['_scratchBuffer'];
_0x54917c['connect'](_0x50ae1b['ctx']['destination']);
'undefined'===typeof _0x54917c['start']?_0x54917c['noteOn'](0x0):_0x54917c['start'](0x0);
'function'===typeof _0x50ae1b['ctx']['resume']&&_0x50ae1b['ctx']['resume']();
_0x54917c['onended']=function(){
_0x54917c['disconnect'](0x0);
_0x50ae1b['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x1386dd,!0x0);
document['removeEventListener']('touchend',_0x1386dd,!0x0);
document['removeEventListener']('click',_0x1386dd,!0x0);
for(var _0x6a74ba=0x0;
_0x6a74ba<_0x50ae1b['_howls']['length'];
_0x6a74ba++)_0x50ae1b['_howls'][_0x6a74ba]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x1386dd,!0x0);
document['addEventListener']('touchend',_0x1386dd,!0x0);
document['addEventListener']('click',_0x1386dd,!0x0);
return _0x50ae1b;

}
},'_obtainHtml5Audio':function(){
var _0x375f37=this||_0x5e7c15;
if(_0x375f37['_html5AudioPool']['length'])return _0x375f37['_html5AudioPool']['pop']();
(_0x375f37=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x375f37 instanceof Promise||'function'===typeof _0x375f37['then'])&&_0x375f37['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x400fc5){
var _0x88e8fc=this||_0x5e7c15;
_0x400fc5['_unlocked']&&_0x88e8fc['_html5AudioPool']['push'](_0x400fc5);
return _0x88e8fc;

},'_autoSuspend':function(){
var _0x35cc38=this;
if(_0x35cc38['autoSuspend']&&_0x35cc38['ctx']&&'undefined'!==typeof _0x35cc38['ctx']['suspend']&&_0x5e7c15['usingWebAudio']){
for(var _0x32f1ca=0x0;
_0x32f1ca<_0x35cc38['_howls']['length'];
_0x32f1ca++)if(_0x35cc38['_howls'][_0x32f1ca]['_webAudio'])for(var _0x59aad5=0x0;
_0x59aad5<_0x35cc38['_howls'][_0x32f1ca]['_sounds']['length'];
_0x59aad5++)if(!_0x35cc38['_howls'][_0x32f1ca]['_sounds'][_0x59aad5]['_paused'])return _0x35cc38;
_0x35cc38['_suspendTimer']&&clearTimeout(_0x35cc38['_suspendTimer']);
_0x35cc38['_suspendTimer']=setTimeout(function(){
if(_0x35cc38['autoSuspend']){
_0x35cc38['_suspendTimer']=null;
_0x35cc38['state']='suspending';
var _0x563484=function(){
_0x35cc38['state']='suspended';
_0x35cc38['_resumeAfterSuspend']&&(delete _0x35cc38['_resumeAfterSuspend'],_0x35cc38['_autoResume']());

};
_0x35cc38['ctx']['suspend']()['then'](_0x563484,_0x563484);

}
},0x7530);
return _0x35cc38;

}
},'_autoResume':function(){
var _0x7fc57d=this;
if(_0x7fc57d['ctx']&&'undefined'!==typeof _0x7fc57d['ctx']['resume']&&_0x5e7c15['usingWebAudio'])return'running'===_0x7fc57d['state']&&'interrupted'!==_0x7fc57d['ctx']['state']&&_0x7fc57d['_suspendTimer']?(clearTimeout(_0x7fc57d['_suspendTimer']),_0x7fc57d['_suspendTimer']=null):'suspended'===_0x7fc57d['state']||'running'===_0x7fc57d['state']&&'interrupted'===_0x7fc57d['ctx']['state']?(_0x7fc57d['ctx']['resume']()['then'](function(){
_0x7fc57d['state']='running';
for(var _0x4e2dc5=0x0;
_0x4e2dc5<_0x7fc57d['_howls']['length'];
_0x4e2dc5++)_0x7fc57d['_howls'][_0x4e2dc5]['_emit']('resume');

}),_0x7fc57d['_suspendTimer']&&(clearTimeout(_0x7fc57d['_suspendTimer']),_0x7fc57d['_suspendTimer']=null)):'suspending'===_0x7fc57d['state']&&(_0x7fc57d['_resumeAfterSuspend']=!0x0),_0x7fc57d;

}
};
var _0x5e7c15=new _0x476973(),_0x2ca08d=function(_0x38db97){
!_0x38db97['src']||0x0===_0x38db97['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x38db97);

};
_0x2ca08d['prototype']={
'init':function(_0x4f368e){
var _0x114441=this;
_0x5e7c15['ctx']||_0x3873f7();
_0x114441['_autoplay']=_0x4f368e['autoplay']||!0x1;
_0x114441['_format']='string'!==typeof _0x4f368e['format']?_0x4f368e['format']:[_0x4f368e['format']];
_0x114441['_html5']=_0x4f368e['html5']||!0x1;
_0x114441['_muted']=_0x4f368e['mute']||!0x1;
_0x114441['_loop']=_0x4f368e['loop']||!0x1;
_0x114441['_pool']=_0x4f368e['pool']||0x5;
_0x114441['_preload']='boolean'===typeof _0x4f368e['preload']||'metadata'===_0x4f368e['preload']?_0x4f368e['preload']:!0x0;
_0x114441['_rate']=_0x4f368e['rate']||0x1;
_0x114441['_sprite']=_0x4f368e['sprite']||{

};
_0x114441['_src']='string'!==typeof _0x4f368e['src']?_0x4f368e['src']:[_0x4f368e['src']];
_0x114441['_volume']=void 0x0!==_0x4f368e['volume']?_0x4f368e['volume']:0x1;
_0x114441['_xhr']={
'method':_0x4f368e['xhr']&&_0x4f368e['xhr']['method']?_0x4f368e['xhr']['method']:'GET','headers':_0x4f368e['xhr']&&_0x4f368e['xhr']['headers']?_0x4f368e['xhr']['headers']:null,'withCredentials':_0x4f368e['xhr']&&_0x4f368e['xhr']['withCredentials']?_0x4f368e['xhr']['withCredentials']:!0x1
};
_0x114441['_duration']=0x0;
_0x114441['_state']='unloaded';
_0x114441['_sounds']=[];
_0x114441['_endTimers']={

};
_0x114441['_queue']=[];
_0x114441['_playLock']=!0x1;
_0x114441['_onend']=_0x4f368e['onend']?[{
'fn':_0x4f368e['onend']
}]:[];
_0x114441['_onfade']=_0x4f368e['onfade']?[{
'fn':_0x4f368e['onfade']
}]:[];
_0x114441['_onload']=_0x4f368e['onload']?[{
'fn':_0x4f368e['onload']
}]:[];
_0x114441['_onloaderror']=_0x4f368e['onloaderror']?[{
'fn':_0x4f368e['onloaderror']
}]:[];
_0x114441['_onplayerror']=_0x4f368e['onplayerror']?[{
'fn':_0x4f368e['onplayerror']
}]:[];
_0x114441['_onpause']=_0x4f368e['onpause']?[{
'fn':_0x4f368e['onpause']
}]:[];
_0x114441['_onplay']=_0x4f368e['onplay']?[{
'fn':_0x4f368e['onplay']
}]:[];
_0x114441['_onstop']=_0x4f368e['onstop']?[{
'fn':_0x4f368e['onstop']
}]:[];
_0x114441['_onmute']=_0x4f368e['onmute']?[{
'fn':_0x4f368e['onmute']
}]:[];
_0x114441['_onvolume']=_0x4f368e['onvolume']?[{
'fn':_0x4f368e['onvolume']
}]:[];
_0x114441['_onrate']=_0x4f368e['onrate']?[{
'fn':_0x4f368e['onrate']
}]:[];
_0x114441['_onseek']=_0x4f368e['onseek']?[{
'fn':_0x4f368e['onseek']
}]:[];
_0x114441['_onunlock']=_0x4f368e['onunlock']?[{
'fn':_0x4f368e['onunlock']
}]:[];
_0x114441['_onresume']=[];
_0x114441['_webAudio']=_0x5e7c15['usingWebAudio']&&!_0x114441['_html5'];
'undefined'!==typeof _0x5e7c15['ctx']&&_0x5e7c15['ctx']&&_0x5e7c15['autoUnlock']&&_0x5e7c15['_unlockAudio']();
_0x5e7c15['_howls']['push'](_0x114441);
_0x114441['_autoplay']&&_0x114441['_queue']['push']({
'event':'play','action':function(){
_0x114441['play']();

}
});
_0x114441['_preload']&&'none'!==_0x114441['_preload']&&_0x114441['load']();
return _0x114441;

},'load':function(){
var _0x3a999a=null;
if(_0x5e7c15['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x470912=0x0;
_0x470912<this['_src']['length'];
_0x470912++){
var _0x22dcd2,_0x12c7c7;
if(this['_format']&&this['_format'][_0x470912])_0x22dcd2=this['_format'][_0x470912];
else{
_0x12c7c7=this['_src'][_0x470912];
if('string'!==typeof _0x12c7c7){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x22dcd2=/^data:audio\/([^;
,]+);
/i['exec'](_0x12c7c7))||(_0x22dcd2=/\.([^.]+)$/['exec'](_0x12c7c7['split']('?',0x1)[0x0]));
_0x22dcd2&&(_0x22dcd2=_0x22dcd2[0x1]['toLowerCase']());

}_0x22dcd2||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x22dcd2&&_0x5e7c15['codecs'](_0x22dcd2)){
_0x3a999a=this['_src'][_0x470912];
break;

}
}if(_0x3a999a){
this['_src']=_0x3a999a;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x3a999a['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x134883(this);
if(this['_webAudio']){
var _0x566cbc=this,_0x653d56=_0x566cbc['_src'];
if(_0x1cc388[_0x653d56])_0x566cbc['_duration']=_0x1cc388[_0x653d56]['duration'],_0x3d4331(_0x566cbc);
else if(/^data:[^;
]+;
base64,/['test'](_0x653d56)){
_0x3a999a=atob(_0x653d56['split'](',')[0x1]);
_0x470912=new Uint8Array(_0x3a999a['length']);
for(_0x22dcd2=0x0;
_0x22dcd2<_0x3a999a['length'];
++_0x22dcd2)_0x470912[_0x22dcd2]=_0x3a999a['charCodeAt'](_0x22dcd2);
_0x20fa7f(_0x470912['buffer'],_0x566cbc);

}else{
var _0x4954a7=new XMLHttpRequest();
_0x4954a7['open'](_0x566cbc['_xhr']['method'],_0x653d56,!0x0);
_0x4954a7['withCredentials']=_0x566cbc['_xhr']['withCredentials'];
_0x4954a7['responseType']='arraybuffer';
_0x566cbc['_xhr']['headers']&&Object['keys'](_0x566cbc['_xhr']['headers'])['forEach'](function(_0x7226b2){
_0x4954a7['setRequestHeader'](_0x7226b2,_0x566cbc['_xhr']['headers'][_0x7226b2]);

});
_0x4954a7['onload']=function(){
var _0x68a97b=(_0x4954a7['status']+'')[0x0];
'0'!==_0x68a97b&&'2'!==_0x68a97b&&'3'!==_0x68a97b?_0x566cbc['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x4954a7['status']+'.'):_0x20fa7f(_0x4954a7['response'],_0x566cbc);

};
_0x4954a7['onerror']=function(){
_0x566cbc['_webAudio']&&(_0x566cbc['_html5']=!0x0,_0x566cbc['_webAudio']=!0x1,_0x566cbc['_sounds']=[],delete _0x1cc388[_0x653d56],_0x566cbc['load']());

};
try{
_0x4954a7['send']();

}catch(_0x11d680){
_0x4954a7['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x420991,_0x9f7552){
var _0x27e669=this,_0x3697df=null;
if('number'===typeof _0x420991)_0x3697df=_0x420991,_0x420991=null;
else{
if('string'===typeof _0x420991&&'loaded'===_0x27e669['_state']&&!_0x27e669['_sprite'][_0x420991])return null;
if('undefined'===typeof _0x420991&&(_0x420991='__default',!_0x27e669['_playLock'])){
for(var _0x290b7f=0x0,_0xfe9089=0x0;
_0xfe9089<_0x27e669['_sounds']['length'];
_0xfe9089++)_0x27e669['_sounds'][_0xfe9089]['_paused']&&!_0x27e669['_sounds'][_0xfe9089]['_ended']&&(_0x290b7f++,_0x3697df=_0x27e669['_sounds'][_0xfe9089]['_id']);
0x1===_0x290b7f?_0x420991=null:_0x3697df=null;

}
}var _0x1a6318=_0x3697df?_0x27e669['_soundById'](_0x3697df):_0x27e669['_inactiveSound']();
if(!_0x1a6318)return null;
_0x3697df&&!_0x420991&&(_0x420991=_0x1a6318['_sprite']||'__default');
if('loaded'!==_0x27e669['_state']){
_0x1a6318['_sprite']=_0x420991;
_0x1a6318['_ended']=!0x1;
var _0x520692=_0x1a6318['_id'];
_0x27e669['_queue']['push']({
'event':'play','action':function(){
_0x27e669['play'](_0x520692);

}
});
return _0x520692;

}if(_0x3697df&&!_0x1a6318['_paused'])return _0x9f7552||_0x27e669['_loadQueue']('play'),_0x1a6318['_id'];
_0x27e669['_webAudio']&&_0x5e7c15['_autoResume']();
var _0x51bde8=Math['max'](0x0,0x0<_0x1a6318['_seek']?_0x1a6318['_seek']:_0x27e669['_sprite'][_0x420991][0x0]/0x3e8),_0x5e1036=Math['max'](0x0,(_0x27e669['_sprite'][_0x420991][0x0]+_0x27e669['_sprite'][_0x420991][0x1])/0x3e8-_0x51bde8),_0x5e7fd4=0x3e8*_0x5e1036/Math['abs'](_0x1a6318['_rate']),_0x2de371=_0x27e669['_sprite'][_0x420991][0x0]/0x3e8,_0x4dd885=(_0x27e669['_sprite'][_0x420991][0x0]+_0x27e669['_sprite'][_0x420991][0x1])/0x3e8;
_0x1a6318['_sprite']=_0x420991;
_0x1a6318['_ended']=!0x1;
var _0x59b738=function(){
_0x1a6318['_paused']=!0x1;
_0x1a6318['_seek']=_0x51bde8;
_0x1a6318['_start']=_0x2de371;
_0x1a6318['_stop']=_0x4dd885;
_0x1a6318['_loop']=!(!_0x1a6318['_loop']&&!_0x27e669['_sprite'][_0x420991][0x2]);

};
if(_0x51bde8>=_0x4dd885)_0x27e669['_ended'](_0x1a6318);
else{
var _0x4bf3bd=_0x1a6318['_node'];
if(_0x27e669['_webAudio'])_0x3697df=function(){
_0x27e669['_playLock']=!0x1;
_0x59b738();
_0x27e669['_refreshBuffer'](_0x1a6318);
_0x4bf3bd['gain']['setValueAtTime'](_0x1a6318['_muted']||_0x27e669['_muted']?0x0:_0x1a6318['_volume'],_0x5e7c15['ctx']['currentTime']);
_0x1a6318['_playStart']=_0x5e7c15['ctx']['currentTime'];
'undefined'===typeof _0x4bf3bd['bufferSource']['start']?_0x1a6318['_loop']?_0x4bf3bd['bufferSource']['noteGrainOn'](0x0,_0x51bde8,0x15180):_0x4bf3bd['bufferSource']['noteGrainOn'](0x0,_0x51bde8,_0x5e1036):_0x1a6318['_loop']?_0x4bf3bd['bufferSource']['start'](0x0,_0x51bde8,0x15180):_0x4bf3bd['bufferSource']['start'](0x0,_0x51bde8,_0x5e1036);
Infinity!==_0x5e7fd4&&(_0x27e669['_endTimers'][_0x1a6318['_id']]=setTimeout(_0x27e669['_ended']['bind'](_0x27e669,_0x1a6318),_0x5e7fd4));
_0x9f7552||setTimeout(function(){
_0x27e669['_emit']('play',_0x1a6318['_id']);
_0x27e669['_loadQueue']();

},0x0);

},'running'===_0x5e7c15['state']&&'interrupted'!==_0x5e7c15['ctx']['state']?_0x3697df():(_0x27e669['_playLock']=!0x0,_0x27e669['once']('resume',_0x3697df),_0x27e669['_clearTimer'](_0x1a6318['_id']));
else{
var _0x33ddc4=function(){
_0x4bf3bd['currentTime']=_0x51bde8;
_0x4bf3bd['muted']=_0x1a6318['_muted']||_0x27e669['_muted']||_0x5e7c15['_muted']||_0x4bf3bd['muted'];
_0x4bf3bd['volume']=_0x1a6318['_volume']*_0x5e7c15['volume']();
_0x4bf3bd['playbackRate']=_0x1a6318['_rate'];
try{
var _0x4d44a8=_0x4bf3bd['play']();
_0x4d44a8&&'undefined'!==typeof Promise&&(_0x4d44a8 instanceof Promise||'function'===typeof _0x4d44a8['then'])?(_0x27e669['_playLock']=!0x0,_0x59b738(),_0x4d44a8['then'](function(){
_0x27e669['_playLock']=!0x1;
_0x4bf3bd['_unlocked']=!0x0;
_0x9f7552||(_0x27e669['_emit']('play',_0x1a6318['_id']),_0x27e669['_loadQueue']());

})['catch'](function(){
_0x27e669['_playLock']=!0x1;
_0x27e669['_emit']('playerror',_0x1a6318['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0x1a6318['_ended']=!0x0;
_0x1a6318['_paused']=!0x0;

})):_0x9f7552||(_0x27e669['_playLock']=!0x1,_0x59b738(),_0x27e669['_emit']('play',_0x1a6318['_id']),_0x27e669['_loadQueue']());
_0x4bf3bd['playbackRate']=_0x1a6318['_rate'];
_0x4bf3bd['paused']?_0x27e669['_emit']('playerror',_0x1a6318['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x420991||_0x1a6318['_loop']?_0x27e669['_endTimers'][_0x1a6318['_id']]=setTimeout(_0x27e669['_ended']['bind'](_0x27e669,_0x1a6318),_0x5e7fd4):(_0x27e669['_endTimers'][_0x1a6318['_id']]=function(){
_0x27e669['_ended'](_0x1a6318);
_0x4bf3bd['removeEventListener']('ended',_0x27e669['_endTimers'][_0x1a6318['_id']],!0x1);

},_0x4bf3bd['addEventListener']('ended',_0x27e669['_endTimers'][_0x1a6318['_id']],!0x1));

}catch(_0x1f9e9e){
_0x27e669['_emit']('playerror',_0x1a6318['_id'],_0x1f9e9e);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x4bf3bd['src']&&(_0x4bf3bd['src']=_0x27e669['_src'],_0x4bf3bd['load']());
_0x3697df=window&&window['ejecta']||!_0x4bf3bd['readyState']&&_0x5e7c15['_navigator']['isCocoonJS'];
if(0x3<=_0x4bf3bd['readyState']||_0x3697df)_0x33ddc4();
else{
_0x27e669['_playLock']=!0x0;
var _0x41c532=function(){
_0x33ddc4();
_0x4bf3bd['removeEventListener'](_0x5e7c15['_canPlayEvent'],_0x41c532,!0x1);

};
_0x4bf3bd['addEventListener'](_0x5e7c15['_canPlayEvent'],_0x41c532,!0x1);
_0x27e669['_clearTimer'](_0x1a6318['_id']);

}
}return _0x1a6318['_id'];

}
},'pause':function(_0x3eabcb,_0x314fec){
var _0x453534=this;
if('loaded'!==_0x453534['_state']||_0x453534['_playLock'])return _0x453534['_queue']['push']({
'event':'pause','action':function(){
_0x453534['pause'](_0x3eabcb);

}
}),_0x453534;
for(var _0x275152=_0x453534['_getSoundIds'](_0x3eabcb),_0x30f894=0x0;
_0x30f894<_0x275152['length'];
_0x30f894++){
_0x453534['_clearTimer'](_0x275152[_0x30f894]);
var _0x5f376f=_0x453534['_soundById'](_0x275152[_0x30f894]);
if(_0x5f376f&&!_0x5f376f['_paused']&&(_0x5f376f['_seek']=_0x453534['seek'](_0x275152[_0x30f894]),_0x5f376f['_rateSeek']=0x0,_0x5f376f['_paused']=!0x0,_0x453534['_stopFade'](_0x275152[_0x30f894]),_0x5f376f['_node']))if(_0x453534['_webAudio']){
if(!_0x5f376f['_node']['bufferSource'])continue;
'undefined'===typeof _0x5f376f['_node']['bufferSource']['stop']?_0x5f376f['_node']['bufferSource']['noteOff'](0x0):_0x5f376f['_node']['bufferSource']['stop'](0x0);
_0x453534['_cleanBuffer'](_0x5f376f['_node']);

}else(!isNaN(_0x5f376f['_node']['duration'])||Infinity===_0x5f376f['_node']['duration'])&&_0x5f376f['_node']['pause']();
_0x314fec||_0x453534['_emit']('pause',_0x5f376f?_0x5f376f['_id']:null);

}return _0x453534;

},'stop':function(_0x2b8152,_0x37bb1e){
var _0x224881=this;
if('loaded'!==_0x224881['_state']||_0x224881['_playLock'])return _0x224881['_queue']['push']({
'event':'stop','action':function(){
_0x224881['stop'](_0x2b8152);

}
}),_0x224881;
for(var _0x93857c=_0x224881['_getSoundIds'](_0x2b8152),_0x1187e6=0x0;
_0x1187e6<_0x93857c['length'];
_0x1187e6++){
_0x224881['_clearTimer'](_0x93857c[_0x1187e6]);
var _0x35d335=_0x224881['_soundById'](_0x93857c[_0x1187e6]);
if(_0x35d335){
_0x35d335['_seek']=_0x35d335['_start']||0x0;
_0x35d335['_rateSeek']=0x0;
_0x35d335['_paused']=!0x0;
_0x35d335['_ended']=!0x0;
_0x224881['_stopFade'](_0x93857c[_0x1187e6]);
if(_0x35d335['_node'])if(_0x224881['_webAudio'])_0x35d335['_node']['bufferSource']&&('undefined'===typeof _0x35d335['_node']['bufferSource']['stop']?_0x35d335['_node']['bufferSource']['noteOff'](0x0):_0x35d335['_node']['bufferSource']['stop'](0x0),_0x224881['_cleanBuffer'](_0x35d335['_node']));
else if(!isNaN(_0x35d335['_node']['duration'])||Infinity===_0x35d335['_node']['duration'])_0x35d335['_node']['currentTime']=_0x35d335['_start']||0x0,_0x35d335['_node']['pause'](),Infinity===_0x35d335['_node']['duration']&&_0x224881['_clearSound'](_0x35d335['_node']);
_0x37bb1e||_0x224881['_emit']('stop',_0x35d335['_id']);

}
}return _0x224881;

},'mute':function(_0x43d27a,_0x4a0e6a){
var _0x2a9c47=this;
if('loaded'!==_0x2a9c47['_state']||_0x2a9c47['_playLock'])return _0x2a9c47['_queue']['push']({
'event':'mute','action':function(){
_0x2a9c47['mute'](_0x43d27a,_0x4a0e6a);

}
}),_0x2a9c47;
if('undefined'===typeof _0x4a0e6a)if('boolean'===typeof _0x43d27a)_0x2a9c47['_muted']=_0x43d27a;
else return _0x2a9c47['_muted'];
for(var _0x590240=_0x2a9c47['_getSoundIds'](_0x4a0e6a),_0x9d339=0x0;
_0x9d339<_0x590240['length'];
_0x9d339++){
var _0x5c8361=_0x2a9c47['_soundById'](_0x590240[_0x9d339]);
_0x5c8361&&(_0x5c8361['_muted']=_0x43d27a,_0x5c8361['_interval']&&_0x2a9c47['_stopFade'](_0x5c8361['_id']),_0x2a9c47['_webAudio']&&_0x5c8361['_node']?_0x5c8361['_node']['gain']['setValueAtTime'](_0x43d27a?0x0:_0x5c8361['_volume'],_0x5e7c15['ctx']['currentTime']):_0x5c8361['_node']&&(_0x5c8361['_node']['muted']=_0x5e7c15['_muted']?!0x0:_0x43d27a),_0x2a9c47['_emit']('mute',_0x5c8361['_id']));

}return _0x2a9c47;

},'volume':function(){
var _0x1fe145=this,_0x1c18a1=arguments,_0x3ef69c,_0x424383;
if(0x0===_0x1c18a1['length'])return _0x1fe145['_volume'];
0x1===_0x1c18a1['length']||0x2===_0x1c18a1['length']&&'undefined'===typeof _0x1c18a1[0x1]?0x0<=_0x1fe145['_getSoundIds']()['indexOf'](_0x1c18a1[0x0])?_0x424383=parseInt(_0x1c18a1[0x0],0xa):_0x3ef69c=parseFloat(_0x1c18a1[0x0]):0x2<=_0x1c18a1['length']&&(_0x3ef69c=parseFloat(_0x1c18a1[0x0]),_0x424383=parseInt(_0x1c18a1[0x1],0xa));
var _0x3c7fcb;
if('undefined'!==typeof _0x3ef69c&&0x0<=_0x3ef69c&&0x1>=_0x3ef69c){
if('loaded'!==_0x1fe145['_state']||_0x1fe145['_playLock'])return _0x1fe145['_queue']['push']({
'event':'volume','action':function(){
_0x1fe145['volume']['apply'](_0x1fe145,_0x1c18a1);

}
}),_0x1fe145;
'undefined'===typeof _0x424383&&(_0x1fe145['_volume']=_0x3ef69c);
_0x424383=_0x1fe145['_getSoundIds'](_0x424383);
for(var _0x12b329=0x0;
_0x12b329<_0x424383['length'];
_0x12b329++)if(_0x3c7fcb=_0x1fe145['_soundById'](_0x424383[_0x12b329]))_0x3c7fcb['_volume']=_0x3ef69c,_0x1c18a1[0x2]||_0x1fe145['_stopFade'](_0x424383[_0x12b329]),_0x1fe145['_webAudio']&&_0x3c7fcb['_node']&&!_0x3c7fcb['_muted']?_0x3c7fcb['_node']['gain']['setValueAtTime'](_0x3ef69c,_0x5e7c15['ctx']['currentTime']):_0x3c7fcb['_node']&&!_0x3c7fcb['_muted']&&(_0x3c7fcb['_node']['volume']=_0x3ef69c*_0x5e7c15['volume']()),_0x1fe145['_emit']('volume',_0x3c7fcb['_id']);

}else return(_0x3c7fcb=_0x424383?_0x1fe145['_soundById'](_0x424383):_0x1fe145['_sounds'][0x0])?_0x3c7fcb['_volume']:0x0;
return _0x1fe145;

},'fade':function(_0x51892b,_0x44655d,_0x5386f1,_0x5bd70f){
var _0x1a656a=this;
if('loaded'!==_0x1a656a['_state']||_0x1a656a['_playLock'])return _0x1a656a['_queue']['push']({
'event':'fade','action':function(){
_0x1a656a['fade'](_0x51892b,_0x44655d,_0x5386f1,_0x5bd70f);

}
}),_0x1a656a;
_0x51892b=Math['min'](Math['max'](0x0,parseFloat(_0x51892b)),0x1);
_0x44655d=Math['min'](Math['max'](0x0,parseFloat(_0x44655d)),0x1);
_0x5386f1=parseFloat(_0x5386f1);
_0x1a656a['volume'](_0x51892b,_0x5bd70f);
for(var _0x80a467=_0x1a656a['_getSoundIds'](_0x5bd70f),_0x464135=0x0;
_0x464135<_0x80a467['length'];
_0x464135++){
var _0x3dfb5f=_0x1a656a['_soundById'](_0x80a467[_0x464135]);
if(_0x3dfb5f){
_0x5bd70f||_0x1a656a['_stopFade'](_0x80a467[_0x464135]);
if(_0x1a656a['_webAudio']&&!_0x3dfb5f['_muted']){
var _0x146127=_0x5e7c15['ctx']['currentTime'],_0x549e11=_0x146127+_0x5386f1/0x3e8;
_0x3dfb5f['_volume']=_0x51892b;
_0x3dfb5f['_node']['gain']['setValueAtTime'](_0x51892b,_0x146127);
_0x3dfb5f['_node']['gain']['linearRampToValueAtTime'](_0x44655d,_0x549e11);

}_0x1a656a['_startFadeInterval'](_0x3dfb5f,_0x51892b,_0x44655d,_0x5386f1,_0x80a467[_0x464135],'undefined'===typeof _0x5bd70f);

}
}return _0x1a656a;

},'_startFadeInterval':function(_0x51b1d5,_0xca6afd,_0x703fe7,_0x5cfbc3,_0x844332,_0x3bc4ca){
var _0x52eb0f=this,_0x592f9c=_0xca6afd,_0x49f1db=_0x703fe7-_0xca6afd;
_0x844332=Math['abs'](_0x49f1db/0.01);
_0x844332=Math['max'](0x4,0x0<_0x844332?_0x5cfbc3/_0x844332:_0x5cfbc3);
var _0x1f80a6=Date['now']();
_0x51b1d5['_fadeTo']=_0x703fe7;
_0x51b1d5['_interval']=setInterval(function(){
var _0x219853=(Date['now']()-_0x1f80a6)/_0x5cfbc3;
_0x1f80a6=Date['now']();
_0x592f9c+=_0x49f1db*_0x219853;
_0x592f9c=0x0>_0x49f1db?Math['max'](_0x703fe7,_0x592f9c):Math['min'](_0x703fe7,_0x592f9c);
_0x592f9c=Math['round'](0x64*_0x592f9c)/0x64;
_0x52eb0f['_webAudio']?_0x51b1d5['_volume']=_0x592f9c:_0x52eb0f['volume'](_0x592f9c,_0x51b1d5['_id'],!0x0);
_0x3bc4ca&&(_0x52eb0f['_volume']=_0x592f9c);
if(_0x703fe7<_0xca6afd&&_0x592f9c<=_0x703fe7||_0x703fe7>_0xca6afd&&_0x592f9c>=_0x703fe7)clearInterval(_0x51b1d5['_interval']),_0x51b1d5['_interval']=null,_0x51b1d5['_fadeTo']=null,_0x52eb0f['volume'](_0x703fe7,_0x51b1d5['_id']),_0x52eb0f['_emit']('fade',_0x51b1d5['_id']);

},_0x844332);

},'_stopFade':function(_0x28d531){
var _0x39df65=this['_soundById'](_0x28d531);
_0x39df65&&_0x39df65['_interval']&&(this['_webAudio']&&_0x39df65['_node']['gain']['cancelScheduledValues'](_0x5e7c15['ctx']['currentTime']),clearInterval(_0x39df65['_interval']),_0x39df65['_interval']=null,this['volume'](_0x39df65['_fadeTo'],_0x28d531),_0x39df65['_fadeTo']=null,this['_emit']('fade',_0x28d531));
return this;

},'loop':function(){
var _0x342237=arguments,_0x472a02,_0x1cd6c3;
if(0x0===_0x342237['length'])return this['_loop'];
if(0x1===_0x342237['length'])if('boolean'===typeof _0x342237[0x0])this['_loop']=_0x472a02=_0x342237[0x0];
else return(_0x342237=this['_soundById'](parseInt(_0x342237[0x0],0xa)))?_0x342237['_loop']:!0x1;
else 0x2===_0x342237['length']&&(_0x472a02=_0x342237[0x0],_0x1cd6c3=parseInt(_0x342237[0x1],0xa));
_0x1cd6c3=this['_getSoundIds'](_0x1cd6c3);
for(var _0x3dc651=0x0;
_0x3dc651<_0x1cd6c3['length'];
_0x3dc651++)if(_0x342237=this['_soundById'](_0x1cd6c3[_0x3dc651]))if(_0x342237['_loop']=_0x472a02,this['_webAudio']&&_0x342237['_node']&&_0x342237['_node']['bufferSource']&&(_0x342237['_node']['bufferSource']['loop']=_0x472a02))_0x342237['_node']['bufferSource']['loopStart']=_0x342237['_start']||0x0,_0x342237['_node']['bufferSource']['loopEnd']=_0x342237['_stop'];
return this;

},'rate':function(){
var _0x454b16=this,_0x51f770=arguments,_0x398120,_0x43ff61;
0x0===_0x51f770['length']?_0x43ff61=_0x454b16['_sounds'][0x0]['_id']:0x1===_0x51f770['length']?0x0<=_0x454b16['_getSoundIds']()['indexOf'](_0x51f770[0x0])?_0x43ff61=parseInt(_0x51f770[0x0],0xa):_0x398120=parseFloat(_0x51f770[0x0]):0x2===_0x51f770['length']&&(_0x398120=parseFloat(_0x51f770[0x0]),_0x43ff61=parseInt(_0x51f770[0x1],0xa));
var _0x37732c;
if('number'===typeof _0x398120){
if('loaded'!==_0x454b16['_state']||_0x454b16['_playLock'])return _0x454b16['_queue']['push']({
'event':'rate','action':function(){
_0x454b16['rate']['apply'](_0x454b16,_0x51f770);

}
}),_0x454b16;
'undefined'===typeof _0x43ff61&&(_0x454b16['_rate']=_0x398120);
_0x43ff61=_0x454b16['_getSoundIds'](_0x43ff61);
for(var _0x1d538b=0x0;
_0x1d538b<_0x43ff61['length'];
_0x1d538b++)if(_0x37732c=_0x454b16['_soundById'](_0x43ff61[_0x1d538b])){
_0x454b16['playing'](_0x43ff61[_0x1d538b])&&(_0x37732c['_rateSeek']=_0x454b16['seek'](_0x43ff61[_0x1d538b]),_0x37732c['_playStart']=_0x454b16['_webAudio']?_0x5e7c15['ctx']['currentTime']:_0x37732c['_playStart']);
_0x37732c['_rate']=_0x398120;
_0x454b16['_webAudio']&&_0x37732c['_node']&&_0x37732c['_node']['bufferSource']?_0x37732c['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x398120,_0x5e7c15['ctx']['currentTime']):_0x37732c['_node']&&(_0x37732c['_node']['playbackRate']=_0x398120);
var _0x1cc527=_0x454b16['seek'](_0x43ff61[_0x1d538b]),_0x1cc527=0x3e8*((_0x454b16['_sprite'][_0x37732c['_sprite']][0x0]+_0x454b16['_sprite'][_0x37732c['_sprite']][0x1])/0x3e8-_0x1cc527)/Math['abs'](_0x37732c['_rate']);
if(_0x454b16['_endTimers'][_0x43ff61[_0x1d538b]]||!_0x37732c['_paused'])_0x454b16['_clearTimer'](_0x43ff61[_0x1d538b]),_0x454b16['_endTimers'][_0x43ff61[_0x1d538b]]=setTimeout(_0x454b16['_ended']['bind'](_0x454b16,_0x37732c),_0x1cc527);
_0x454b16['_emit']('rate',_0x37732c['_id']);

}
}else return(_0x37732c=_0x454b16['_soundById'](_0x43ff61))?_0x37732c['_rate']:_0x454b16['_rate'];
return _0x454b16;

},'seek':function(){
var _0x46b2ef=this,_0x2ba7ba=arguments,_0x7ce424,_0x580db2;
0x0===_0x2ba7ba['length']?_0x580db2=_0x46b2ef['_sounds'][0x0]['_id']:0x1===_0x2ba7ba['length']?0x0<=_0x46b2ef['_getSoundIds']()['indexOf'](_0x2ba7ba[0x0])?_0x580db2=parseInt(_0x2ba7ba[0x0],0xa):_0x46b2ef['_sounds']['length']&&(_0x580db2=_0x46b2ef['_sounds'][0x0]['_id'],_0x7ce424=parseFloat(_0x2ba7ba[0x0])):0x2===_0x2ba7ba['length']&&(_0x7ce424=parseFloat(_0x2ba7ba[0x0]),_0x580db2=parseInt(_0x2ba7ba[0x1],0xa));
if('undefined'===typeof _0x580db2)return _0x46b2ef;
if('loaded'!==_0x46b2ef['_state']||_0x46b2ef['_playLock'])return _0x46b2ef['_queue']['push']({
'event':'seek','action':function(){
_0x46b2ef['seek']['apply'](_0x46b2ef,_0x2ba7ba);

}
}),_0x46b2ef;
var _0x22ddf3=_0x46b2ef['_soundById'](_0x580db2);
if(_0x22ddf3)if('number'===typeof _0x7ce424&&0x0<=_0x7ce424){
var _0x566fcd=_0x46b2ef['playing'](_0x580db2);
_0x566fcd&&_0x46b2ef['pause'](_0x580db2,!0x0);
_0x22ddf3['_seek']=_0x7ce424;
_0x22ddf3['_ended']=!0x1;
_0x46b2ef['_clearTimer'](_0x580db2);
!_0x46b2ef['_webAudio']&&_0x22ddf3['_node']&&!isNaN(_0x22ddf3['_node']['duration'])&&(_0x22ddf3['_node']['currentTime']=_0x7ce424);
var _0x5dbc01=function(){
_0x46b2ef['_emit']('seek',_0x580db2);
_0x566fcd&&_0x46b2ef['play'](_0x580db2,!0x0);

};
if(_0x566fcd&&!_0x46b2ef['_webAudio']){
var _0x578390=function(){
_0x46b2ef['_playLock']?setTimeout(_0x578390,0x0):_0x5dbc01();

};
setTimeout(_0x578390,0x0);

}else _0x5dbc01();

}else return _0x46b2ef['_webAudio']?(_0x7ce424=_0x46b2ef['playing'](_0x580db2)?_0x5e7c15['ctx']['currentTime']-_0x22ddf3['_playStart']:0x0,_0x22ddf3['_seek']+((_0x22ddf3['_rateSeek']?_0x22ddf3['_rateSeek']-_0x22ddf3['_seek']:0x0)+_0x7ce424*Math['abs'](_0x22ddf3['_rate']))):_0x22ddf3['_node']['currentTime'];
return _0x46b2ef;

},'playing':function(_0x19cb25){
if('number'===typeof _0x19cb25)return(_0x19cb25=this['_soundById'](_0x19cb25))?!_0x19cb25['_paused']:!0x1;
for(_0x19cb25=0x0;
_0x19cb25<this['_sounds']['length'];
_0x19cb25++)if(!this['_sounds'][_0x19cb25]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0xcca38b){
var _0x4abe51=this['_duration'];
(_0xcca38b=this['_soundById'](_0xcca38b))&&(_0x4abe51=this['_sprite'][_0xcca38b['_sprite']][0x1]/0x3e8);
return _0x4abe51;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x2b39e4=this['_sounds'],_0x3c3ce5=0x0;
_0x3c3ce5<_0x2b39e4['length'];
_0x3c3ce5++)_0x2b39e4[_0x3c3ce5]['_paused']||this['stop'](_0x2b39e4[_0x3c3ce5]['_id']),this['_webAudio']||(this['_clearSound'](_0x2b39e4[_0x3c3ce5]['_node']),_0x2b39e4[_0x3c3ce5]['_node']['removeEventListener']('error',_0x2b39e4[_0x3c3ce5]['_errorFn'],!0x1),_0x2b39e4[_0x3c3ce5]['_node']['removeEventListener'](_0x5e7c15['_canPlayEvent'],_0x2b39e4[_0x3c3ce5]['_loadFn'],!0x1),_0x5e7c15['_releaseHtml5Audio'](_0x2b39e4[_0x3c3ce5]['_node'])),delete _0x2b39e4[_0x3c3ce5]['_node'],this['_clearTimer'](_0x2b39e4[_0x3c3ce5]['_id']);
_0x3c3ce5=_0x5e7c15['_howls']['indexOf'](this);
0x0<=_0x3c3ce5&&_0x5e7c15['_howls']['splice'](_0x3c3ce5,0x1);
_0x2b39e4=!0x0;
for(_0x3c3ce5=0x0;
_0x3c3ce5<_0x5e7c15['_howls']['length'];
_0x3c3ce5++)if(_0x5e7c15['_howls'][_0x3c3ce5]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x5e7c15['_howls'][_0x3c3ce5]['_src'])){
_0x2b39e4=!0x1;
break;

}_0x1cc388&&_0x2b39e4&&delete _0x1cc388[this['_src']];
_0x5e7c15['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x299d51,_0x3c8198,_0x30ecea,_0x990353){
_0x299d51=this['_on'+_0x299d51];
'function'===typeof _0x3c8198&&_0x299d51['push'](_0x990353?{
'id':_0x30ecea,'fn':_0x3c8198,'once':_0x990353
}:{
'id':_0x30ecea,'fn':_0x3c8198
});
return this;

},'off':function(_0x2f74e0,_0x1ec13e,_0x4034c1){
var _0x28757f=this['_on'+_0x2f74e0],_0x372e9a=0x0;
'number'===typeof _0x1ec13e&&(_0x4034c1=_0x1ec13e,_0x1ec13e=null);
if(_0x1ec13e||_0x4034c1)for(_0x372e9a=0x0;
_0x372e9a<_0x28757f['length'];
_0x372e9a++){
if(_0x2f74e0=_0x4034c1===_0x28757f[_0x372e9a]['id'],_0x1ec13e===_0x28757f[_0x372e9a]['fn']&&_0x2f74e0||!_0x1ec13e&&_0x2f74e0){
_0x28757f['splice'](_0x372e9a,0x1);
break;

}
}else if(_0x2f74e0)this['_on'+_0x2f74e0]=[];
else{
_0x1ec13e=Object['keys'](this);
for(_0x372e9a=0x0;
_0x372e9a<_0x1ec13e['length'];
_0x372e9a++)0x0===_0x1ec13e[_0x372e9a]['indexOf']('_on')&&Array['isArray'](this[_0x1ec13e[_0x372e9a]])&&(this[_0x1ec13e[_0x372e9a]]=[]);

}return this;

},'once':function(_0x386f23,_0x503195,_0x38fbb9){
this['on'](_0x386f23,_0x503195,_0x38fbb9,0x1);
return this;

},'_emit':function(_0x47aa41,_0x2146b5,_0x51c865){
for(var _0x4585e6=this['_on'+_0x47aa41],_0x5d4522=_0x4585e6['length']-0x1;
0x0<=_0x5d4522;
_0x5d4522--)if(!_0x4585e6[_0x5d4522]['id']||_0x4585e6[_0x5d4522]['id']===_0x2146b5||'load'===_0x47aa41)setTimeout(function(_0x5c6ee2){
_0x5c6ee2['call'](this,_0x2146b5,_0x51c865);

}['bind'](this,_0x4585e6[_0x5d4522]['fn']),0x0),_0x4585e6[_0x5d4522]['once']&&this['off'](_0x47aa41,_0x4585e6[_0x5d4522]['fn'],_0x4585e6[_0x5d4522]['id']);
this['_loadQueue'](_0x47aa41);
return this;

},'_loadQueue':function(_0x437a8d){
if(0x0<this['_queue']['length']){
var _0x32ba11=this['_queue'][0x0];
_0x32ba11['event']===_0x437a8d&&(this['_queue']['shift'](),this['_loadQueue']());
_0x437a8d||_0x32ba11['action']();

}return this;

},'_ended':function(_0x145ddf){
var _0x6635f2=_0x145ddf['_sprite'];
if(!this['_webAudio']&&_0x145ddf['_node']&&!_0x145ddf['_node']['paused']&&!_0x145ddf['_node']['ended']&&_0x145ddf['_node']['currentTime']<_0x145ddf['_stop'])return setTimeout(this['_ended']['bind'](this,_0x145ddf),0x64),this;
_0x6635f2=!(!_0x145ddf['_loop']&&!this['_sprite'][_0x6635f2][0x2]);
this['_emit']('end',_0x145ddf['_id']);
!this['_webAudio']&&_0x6635f2&&this['stop'](_0x145ddf['_id'],!0x0)['play'](_0x145ddf['_id']);
if(this['_webAudio']&&_0x6635f2){
this['_emit']('play',_0x145ddf['_id']);
_0x145ddf['_seek']=_0x145ddf['_start']||0x0;
_0x145ddf['_rateSeek']=0x0;
_0x145ddf['_playStart']=_0x5e7c15['ctx']['currentTime'];
var _0x22e24f=0x3e8*(_0x145ddf['_stop']-_0x145ddf['_start'])/Math['abs'](_0x145ddf['_rate']);
this['_endTimers'][_0x145ddf['_id']]=setTimeout(this['_ended']['bind'](this,_0x145ddf),_0x22e24f);

}this['_webAudio']&&!_0x6635f2&&(_0x145ddf['_paused']=!0x0,_0x145ddf['_ended']=!0x0,_0x145ddf['_seek']=_0x145ddf['_start']||0x0,_0x145ddf['_rateSeek']=0x0,this['_clearTimer'](_0x145ddf['_id']),this['_cleanBuffer'](_0x145ddf['_node']),_0x5e7c15['_autoSuspend']());
!this['_webAudio']&&!_0x6635f2&&this['stop'](_0x145ddf['_id'],!0x0);
return this;

},'_clearTimer':function(_0x5bc7a8){
if(this['_endTimers'][_0x5bc7a8]){
if('function'!==typeof this['_endTimers'][_0x5bc7a8])clearTimeout(this['_endTimers'][_0x5bc7a8]);
else{
var _0x1a29d1=this['_soundById'](_0x5bc7a8);
_0x1a29d1&&_0x1a29d1['_node']&&_0x1a29d1['_node']['removeEventListener']('ended',this['_endTimers'][_0x5bc7a8],!0x1);

}delete this['_endTimers'][_0x5bc7a8];

}return this;

},'_soundById':function(_0x162a8d){
for(var _0x3e14a9=0x0;
_0x3e14a9<this['_sounds']['length'];
_0x3e14a9++)if(_0x162a8d===this['_sounds'][_0x3e14a9]['_id'])return this['_sounds'][_0x3e14a9];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x3f910b=0x0;
_0x3f910b<this['_sounds']['length'];
_0x3f910b++)if(this['_sounds'][_0x3f910b]['_ended'])return this['_sounds'][_0x3f910b]['reset']();
return new _0x134883(this);

},'_drain':function(){
var _0xa5529b=this['_pool'],_0x2cc27e=0x0,_0x1266c=0x0;
if(!(this['_sounds']['length']<_0xa5529b)){
for(_0x1266c=0x0;
_0x1266c<this['_sounds']['length'];
_0x1266c++)this['_sounds'][_0x1266c]['_ended']&&_0x2cc27e++;
for(_0x1266c=this['_sounds']['length']-0x1;
0x0<=_0x1266c&&!(_0x2cc27e<=_0xa5529b);
_0x1266c--)this['_sounds'][_0x1266c]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x1266c]['_node']&&this['_sounds'][_0x1266c]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x1266c,0x1),_0x2cc27e--);

}
},'_getSoundIds':function(_0x2de7fe){
if('undefined'===typeof _0x2de7fe){
_0x2de7fe=[];
for(var _0xa6c0b=0x0;
_0xa6c0b<this['_sounds']['length'];
_0xa6c0b++)_0x2de7fe['push'](this['_sounds'][_0xa6c0b]['_id']);
return _0x2de7fe;

}return[_0x2de7fe];

},'_refreshBuffer':function(_0x3bd44f){
_0x3bd44f['_node']['bufferSource']=_0x5e7c15['ctx']['createBufferSource']();
_0x3bd44f['_node']['bufferSource']['buffer']=_0x1cc388[this['_src']];
_0x3bd44f['_panner']?_0x3bd44f['_node']['bufferSource']['connect'](_0x3bd44f['_panner']):_0x3bd44f['_node']['bufferSource']['connect'](_0x3bd44f['_node']);
if(_0x3bd44f['_node']['bufferSource']['loop']=_0x3bd44f['_loop'])_0x3bd44f['_node']['bufferSource']['loopStart']=_0x3bd44f['_start']||0x0,_0x3bd44f['_node']['bufferSource']['loopEnd']=_0x3bd44f['_stop']||0x0;
_0x3bd44f['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x3bd44f['_rate'],_0x5e7c15['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x242611){
var _0x13e8f7=_0x5e7c15['_navigator']&&0x0<=_0x5e7c15['_navigator']['vendor']['indexOf']('Apple');
if(_0x5e7c15['_scratchBuffer']&&_0x242611['bufferSource']&&(_0x242611['bufferSource']['onended']=null,_0x242611['bufferSource']['disconnect'](0x0),_0x13e8f7))try{
_0x242611['bufferSource']['buffer']=_0x5e7c15['_scratchBuffer'];

}catch(_0x5caa80){

}_0x242611['bufferSource']=null;
return this;

},'_clearSound':function(_0x361ce5){
/MSIE |Trident\//['test'](_0x5e7c15['_navigator']&&_0x5e7c15['_navigator']['userAgent'])||(_0x361ce5['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x134883=function(_0x58b68a){
this['_parent']=_0x58b68a;
this['init']();

};
_0x134883['prototype']={
'init':function(){
var _0x42d4d3=this['_parent'];
this['_muted']=_0x42d4d3['_muted'];
this['_loop']=_0x42d4d3['_loop'];
this['_volume']=_0x42d4d3['_volume'];
this['_rate']=_0x42d4d3['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x5e7c15['_counter'];
_0x42d4d3['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x25bffe=this['_parent'],_0x19199a=_0x5e7c15['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x25bffe['_webAudio']?(this['_node']='undefined'===typeof _0x5e7c15['ctx']['createGain']?_0x5e7c15['ctx']['createGainNode']():_0x5e7c15['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x19199a,_0x5e7c15['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x5e7c15['masterGain'])):_0x5e7c15['noAudio']||(this['_node']=_0x5e7c15['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x5e7c15['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x25bffe['_src'],this['_node']['preload']=!0x0===_0x25bffe['_preload']?'auto':_0x25bffe['_preload'],this['_node']['volume']=_0x19199a*_0x5e7c15['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x1d0cbb=this['_parent'];
this['_muted']=_0x1d0cbb['_muted'];
this['_loop']=_0x1d0cbb['_loop'];
this['_volume']=_0x1d0cbb['_volume'];
this['_rate']=_0x1d0cbb['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x5e7c15['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x24b54f=this['_parent'];
_0x24b54f['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x24b54f['_sprite'])['length']&&(_0x24b54f['_sprite']={
'__default':[0x0,0x3e8*_0x24b54f['_duration']]
});
'loaded'!==_0x24b54f['_state']&&(_0x24b54f['_state']='loaded',_0x24b54f['_emit']('load'),_0x24b54f['_loadQueue']());
this['_node']['removeEventListener'](_0x5e7c15['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x1cc388={

},_0x20fa7f=function(_0x55deaf,_0x5b1121){
var _0x441219=function(){
_0x5b1121['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x41e283=function(_0x3c3a2b){
_0x3c3a2b&&0x0<_0x5b1121['_sounds']['length']?(_0x1cc388[_0x5b1121['_src']]=_0x3c3a2b,_0x3d4331(_0x5b1121,_0x3c3a2b)):_0x441219();

};
'undefined'!==typeof Promise&&0x1===_0x5e7c15['ctx']['decodeAudioData']['length']?_0x5e7c15['ctx']['decodeAudioData'](_0x55deaf)['then'](_0x41e283)['catch'](_0x441219):_0x5e7c15['ctx']['decodeAudioData'](_0x55deaf,_0x41e283,_0x441219);

},_0x3d4331=function(_0x325edd,_0xdfeb4a){
_0xdfeb4a&&!_0x325edd['_duration']&&(_0x325edd['_duration']=_0xdfeb4a['duration']);
0x0===Object['keys'](_0x325edd['_sprite'])['length']&&(_0x325edd['_sprite']={
'__default':[0x0,0x3e8*_0x325edd['_duration']]
});
'loaded'!==_0x325edd['_state']&&(_0x325edd['_state']='loaded',_0x325edd['_emit']('load'),_0x325edd['_loadQueue']());

},_0x3873f7=function(){
if(_0x5e7c15['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x5e7c15['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x5e7c15['ctx']=new webkitAudioContext():_0x5e7c15['usingWebAudio']=!0x1;

}catch(_0x22a03f){
_0x5e7c15['usingWebAudio']=!0x1;

}_0x5e7c15['ctx']||(_0x5e7c15['usingWebAudio']=!0x1);
var _0x56570b=/iP(hone|od|ad)/['test'](_0x5e7c15['_navigator']&&_0x5e7c15['_navigator']['platform']),_0x2b049c=_0x5e7c15['_navigator']&&_0x5e7c15['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x2b049c=_0x2b049c?parseInt(_0x2b049c[0x1],0xa):null;
_0x56570b&&_0x2b049c&&0x9>_0x2b049c&&(_0x56570b=/safari/['test'](_0x5e7c15['_navigator']&&_0x5e7c15['_navigator']['userAgent']['toLowerCase']()),_0x5e7c15['_navigator']&&!_0x56570b&&(_0x5e7c15['usingWebAudio']=!0x1));
_0x5e7c15['usingWebAudio']&&(_0x5e7c15['masterGain']='undefined'===typeof _0x5e7c15['ctx']['createGain']?_0x5e7c15['ctx']['createGainNode']():_0x5e7c15['ctx']['createGain'](),_0x5e7c15['masterGain']['gain']['setValueAtTime'](_0x5e7c15['_muted']?0x0:_0x5e7c15['_volume'],_0x5e7c15['ctx']['currentTime']),_0x5e7c15['masterGain']['connect'](_0x5e7c15['ctx']['destination']));
_0x5e7c15['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x5e7c15,'Howl':_0x2ca08d
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x5e7c15,exports['Howl']=_0x2ca08d);
'undefined'!==typeof global?(global['HowlerGlobal']=_0x476973,global['Howler']=_0x5e7c15,global['Howl']=_0x2ca08d,global['Sound']=_0x134883):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x476973,window['Howler']=_0x5e7c15,window['Howl']=_0x2ca08d,window['Sound']=_0x134883);

}());
(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x304db9){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x290089=this['_howls']['length']-0x1;
0x0<=_0x290089;
_0x290089--)this['_howls'][_0x290089]['stereo'](_0x304db9);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x5db23d,_0x4bc318,_0x37e22f){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x4bc318='number'!==typeof _0x4bc318?this['_pos'][0x1]:_0x4bc318;
_0x37e22f='number'!==typeof _0x37e22f?this['_pos'][0x2]:_0x37e22f;
if('number'===typeof _0x5db23d)this['_pos']=[_0x5db23d,_0x4bc318,_0x37e22f],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x129349,_0x3bb6c5,_0x532fc7,_0x3edcb1,_0x22ae75,_0x7bb418){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x5463d4=this['_orientation'];
_0x3bb6c5='number'!==typeof _0x3bb6c5?_0x5463d4[0x1]:_0x3bb6c5;
_0x532fc7='number'!==typeof _0x532fc7?_0x5463d4[0x2]:_0x532fc7;
_0x3edcb1='number'!==typeof _0x3edcb1?_0x5463d4[0x3]:_0x3edcb1;
_0x22ae75='number'!==typeof _0x22ae75?_0x5463d4[0x4]:_0x22ae75;
_0x7bb418='number'!==typeof _0x7bb418?_0x5463d4[0x5]:_0x7bb418;
if('number'===typeof _0x129349)this['_orientation']=[_0x129349,_0x3bb6c5,_0x532fc7,_0x3edcb1,_0x22ae75,_0x7bb418],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x129349,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x3bb6c5,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x532fc7,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x3edcb1,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x22ae75,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x7bb418,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x129349,_0x3bb6c5,_0x532fc7,_0x3edcb1,_0x22ae75,_0x7bb418);
else return _0x5463d4;
return this;

};
var _0x83e85b=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x279c2c){
this['_orientation']=_0x279c2c['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x279c2c['stereo']||null;
this['_pos']=_0x279c2c['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x279c2c['coneInnerAngle']?_0x279c2c['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x279c2c['coneOuterAngle']?_0x279c2c['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x279c2c['coneOuterGain']?_0x279c2c['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x279c2c['distanceModel']?_0x279c2c['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x279c2c['maxDistance']?_0x279c2c['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x279c2c['panningModel']?_0x279c2c['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x279c2c['refDistance']?_0x279c2c['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x279c2c['rolloffFactor']?_0x279c2c['rolloffFactor']:0x1
};
this['_onstereo']=_0x279c2c['onstereo']?[{
'fn':_0x279c2c['onstereo']
}]:[];
this['_onpos']=_0x279c2c['onpos']?[{
'fn':_0x279c2c['onpos']
}]:[];
this['_onorientation']=_0x279c2c['onorientation']?[{
'fn':_0x279c2c['onorientation']
}]:[];
return _0x83e85b['call'](this,_0x279c2c);

};
Howl['prototype']['stereo']=function(_0x1c0434,_0x10f94d){
var _0x49a776=this;
if(!_0x49a776['_webAudio'])return _0x49a776;
if('loaded'!==_0x49a776['_state'])return _0x49a776['_queue']['push']({
'event':'stereo','action':function(){
_0x49a776['stereo'](_0x1c0434,_0x10f94d);

}
}),_0x49a776;
var _0x2b548c='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x10f94d)if('number'===typeof _0x1c0434)_0x49a776['_stereo']=_0x1c0434,_0x49a776['_pos']=[_0x1c0434,0x0,0x0];
else return _0x49a776['_stereo'];
for(var _0x45503b=_0x49a776['_getSoundIds'](_0x10f94d),_0x20ad51=0x0;
_0x20ad51<_0x45503b['length'];
_0x20ad51++){
var _0x314e94=_0x49a776['_soundById'](_0x45503b[_0x20ad51]);
if(_0x314e94)if('number'===typeof _0x1c0434)_0x314e94['_stereo']=_0x1c0434,_0x314e94['_pos']=[_0x1c0434,0x0,0x0],_0x314e94['_node']&&(_0x314e94['_pannerAttr']['panningModel']='equalpower',(!_0x314e94['_panner']||!_0x314e94['_panner']['pan'])&&_0x2d0b47(_0x314e94,_0x2b548c),'spatial'===_0x2b548c?'undefined'!==typeof _0x314e94['_panner']['positionX']?(_0x314e94['_panner']['positionX']['setValueAtTime'](_0x1c0434,Howler['ctx']['currentTime']),_0x314e94['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x314e94['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x314e94['_panner']['setPosition'](_0x1c0434,0x0,0x0):_0x314e94['_panner']['pan']['setValueAtTime'](_0x1c0434,Howler['ctx']['currentTime'])),_0x49a776['_emit']('stereo',_0x314e94['_id']);
else return _0x314e94['_stereo'];

}return _0x49a776;

};
Howl['prototype']['pos']=function(_0x18e68d,_0x1b84c4,_0x53d206,_0x5982d5){
var _0x1e3fc2=this;
if(!_0x1e3fc2['_webAudio'])return _0x1e3fc2;
if('loaded'!==_0x1e3fc2['_state'])return _0x1e3fc2['_queue']['push']({
'event':'pos','action':function(){
_0x1e3fc2['pos'](_0x18e68d,_0x1b84c4,_0x53d206,_0x5982d5);

}
}),_0x1e3fc2;
_0x1b84c4='number'!==typeof _0x1b84c4?0x0:_0x1b84c4;
_0x53d206='number'!==typeof _0x53d206?-0.5:_0x53d206;
if('undefined'===typeof _0x5982d5)if('number'===typeof _0x18e68d)_0x1e3fc2['_pos']=[_0x18e68d,_0x1b84c4,_0x53d206];
else return _0x1e3fc2['_pos'];
for(var _0x39a347=_0x1e3fc2['_getSoundIds'](_0x5982d5),_0x1e1025=0x0;
_0x1e1025<_0x39a347['length'];
_0x1e1025++){
var _0x373e16=_0x1e3fc2['_soundById'](_0x39a347[_0x1e1025]);
if(_0x373e16)if('number'===typeof _0x18e68d)_0x373e16['_pos']=[_0x18e68d,_0x1b84c4,_0x53d206],_0x373e16['_node']&&((!_0x373e16['_panner']||_0x373e16['_panner']['pan'])&&_0x2d0b47(_0x373e16,'spatial'),'undefined'!==typeof _0x373e16['_panner']['positionX']?(_0x373e16['_panner']['positionX']['setValueAtTime'](_0x18e68d,Howler['ctx']['currentTime']),_0x373e16['_panner']['positionY']['setValueAtTime'](_0x1b84c4,Howler['ctx']['currentTime']),_0x373e16['_panner']['positionZ']['setValueAtTime'](_0x53d206,Howler['ctx']['currentTime'])):_0x373e16['_panner']['setPosition'](_0x18e68d,_0x1b84c4,_0x53d206)),_0x1e3fc2['_emit']('pos',_0x373e16['_id']);
else return _0x373e16['_pos'];

}return _0x1e3fc2;

};
Howl['prototype']['orientation']=function(_0x36ecd3,_0x17868a,_0x5b9265,_0x516b78){
var _0x4661f6=this;
if(!_0x4661f6['_webAudio'])return _0x4661f6;
if('loaded'!==_0x4661f6['_state'])return _0x4661f6['_queue']['push']({
'event':'orientation','action':function(){
_0x4661f6['orientation'](_0x36ecd3,_0x17868a,_0x5b9265,_0x516b78);

}
}),_0x4661f6;
_0x17868a='number'!==typeof _0x17868a?_0x4661f6['_orientation'][0x1]:_0x17868a;
_0x5b9265='number'!==typeof _0x5b9265?_0x4661f6['_orientation'][0x2]:_0x5b9265;
if('undefined'===typeof _0x516b78)if('number'===typeof _0x36ecd3)_0x4661f6['_orientation']=[_0x36ecd3,_0x17868a,_0x5b9265];
else return _0x4661f6['_orientation'];
for(var _0x65901e=_0x4661f6['_getSoundIds'](_0x516b78),_0x39e4ba=0x0;
_0x39e4ba<_0x65901e['length'];
_0x39e4ba++){
var _0x2ee116=_0x4661f6['_soundById'](_0x65901e[_0x39e4ba]);
if(_0x2ee116)if('number'===typeof _0x36ecd3)_0x2ee116['_orientation']=[_0x36ecd3,_0x17868a,_0x5b9265],_0x2ee116['_node']&&(_0x2ee116['_panner']||(_0x2ee116['_pos']||(_0x2ee116['_pos']=_0x4661f6['_pos']||[0x0,0x0,-0.5]),_0x2d0b47(_0x2ee116,'spatial')),'undefined'!==typeof _0x2ee116['_panner']['orientationX']?(_0x2ee116['_panner']['orientationX']['setValueAtTime'](_0x36ecd3,Howler['ctx']['currentTime']),_0x2ee116['_panner']['orientationY']['setValueAtTime'](_0x17868a,Howler['ctx']['currentTime']),_0x2ee116['_panner']['orientationZ']['setValueAtTime'](_0x5b9265,Howler['ctx']['currentTime'])):_0x2ee116['_panner']['setOrientation'](_0x36ecd3,_0x17868a,_0x5b9265)),_0x4661f6['_emit']('orientation',_0x2ee116['_id']);
else return _0x2ee116['_orientation'];

}return _0x4661f6;

};
Howl['prototype']['pannerAttr']=function(){
var _0xd31e1=arguments,_0x3ea38b,_0x217f16;
if(!this['_webAudio'])return this;
if(0x0===_0xd31e1['length'])return this['_pannerAttr'];
if(0x1===_0xd31e1['length'])if('object'===typeof _0xd31e1[0x0])_0x3ea38b=_0xd31e1[0x0],'undefined'===typeof _0x217f16&&(_0x3ea38b['pannerAttr']||(_0x3ea38b['pannerAttr']={
'coneInnerAngle':_0x3ea38b['coneInnerAngle'],'coneOuterAngle':_0x3ea38b['coneOuterAngle'],'coneOuterGain':_0x3ea38b['coneOuterGain'],'distanceModel':_0x3ea38b['distanceModel'],'maxDistance':_0x3ea38b['maxDistance'],'refDistance':_0x3ea38b['refDistance'],'rolloffFactor':_0x3ea38b['rolloffFactor'],'panningModel':_0x3ea38b['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x3ea38b['pannerAttr']['coneInnerAngle']?_0x3ea38b['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x3ea38b['pannerAttr']['coneOuterAngle']?_0x3ea38b['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x3ea38b['pannerAttr']['coneOuterGain']?_0x3ea38b['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x3ea38b['pannerAttr']['distanceModel']?_0x3ea38b['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x3ea38b['pannerAttr']['maxDistance']?_0x3ea38b['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x3ea38b['pannerAttr']['refDistance']?_0x3ea38b['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x3ea38b['pannerAttr']['rolloffFactor']?_0x3ea38b['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x3ea38b['pannerAttr']['panningModel']?_0x3ea38b['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0xd31e1=this['_soundById'](parseInt(_0xd31e1[0x0],0xa)))?_0xd31e1['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0xd31e1['length']&&(_0x3ea38b=_0xd31e1[0x0],_0x217f16=parseInt(_0xd31e1[0x1],0xa));
_0x217f16=this['_getSoundIds'](_0x217f16);
for(var _0x4ddf94=0x0;
_0x4ddf94<_0x217f16['length'];
_0x4ddf94++)if(_0xd31e1=this['_soundById'](_0x217f16[_0x4ddf94])){
var _0x3b9193=_0xd31e1['_pannerAttr'],_0x3b9193={
'coneInnerAngle':'undefined'!==typeof _0x3ea38b['coneInnerAngle']?_0x3ea38b['coneInnerAngle']:_0x3b9193['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x3ea38b['coneOuterAngle']?_0x3ea38b['coneOuterAngle']:_0x3b9193['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x3ea38b['coneOuterGain']?_0x3ea38b['coneOuterGain']:_0x3b9193['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x3ea38b['distanceModel']?_0x3ea38b['distanceModel']:_0x3b9193['distanceModel'],'maxDistance':'undefined'!==typeof _0x3ea38b['maxDistance']?_0x3ea38b['maxDistance']:_0x3b9193['maxDistance'],'refDistance':'undefined'!==typeof _0x3ea38b['refDistance']?_0x3ea38b['refDistance']:_0x3b9193['refDistance'],'rolloffFactor':'undefined'!==typeof _0x3ea38b['rolloffFactor']?_0x3ea38b['rolloffFactor']:_0x3b9193['rolloffFactor'],'panningModel':'undefined'!==typeof _0x3ea38b['panningModel']?_0x3ea38b['panningModel']:_0x3b9193['panningModel']
},_0x165f05=_0xd31e1['_panner'];
_0x165f05?(_0x165f05['coneInnerAngle']=_0x3b9193['coneInnerAngle'],_0x165f05['coneOuterAngle']=_0x3b9193['coneOuterAngle'],_0x165f05['coneOuterGain']=_0x3b9193['coneOuterGain'],_0x165f05['distanceModel']=_0x3b9193['distanceModel'],_0x165f05['maxDistance']=_0x3b9193['maxDistance'],_0x165f05['refDistance']=_0x3b9193['refDistance'],_0x165f05['rolloffFactor']=_0x3b9193['rolloffFactor'],_0x165f05['panningModel']=_0x3b9193['panningModel']):(_0xd31e1['_pos']||(_0xd31e1['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x2d0b47(_0xd31e1,'spatial'));

}return this;

};
var _0x3dec91=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x435454=this['_parent'];
this['_orientation']=_0x435454['_orientation'];
this['_stereo']=_0x435454['_stereo'];
this['_pos']=_0x435454['_pos'];
this['_pannerAttr']=_0x435454['_pannerAttr'];
_0x3dec91['call'](this);
this['_stereo']?_0x435454['stereo'](this['_stereo']):this['_pos']&&_0x435454['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x3688e2=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x34a316=this['_parent'];
this['_orientation']=_0x34a316['_orientation'];
this['_stereo']=_0x34a316['_stereo'];
this['_pos']=_0x34a316['_pos'];
this['_pannerAttr']=_0x34a316['_pannerAttr'];
this['_stereo']?_0x34a316['stereo'](this['_stereo']):this['_pos']?_0x34a316['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x34a316['_refreshBuffer'](this));
return _0x3688e2['call'](this);

};
var _0x2d0b47=function(_0x499875,_0x558a87){
'spatial'===(_0x558a87||'spatial')?(_0x499875['_panner']=Howler['ctx']['createPanner'](),_0x499875['_panner']['coneInnerAngle']=_0x499875['_pannerAttr']['coneInnerAngle'],_0x499875['_panner']['coneOuterAngle']=_0x499875['_pannerAttr']['coneOuterAngle'],_0x499875['_panner']['coneOuterGain']=_0x499875['_pannerAttr']['coneOuterGain'],_0x499875['_panner']['distanceModel']=_0x499875['_pannerAttr']['distanceModel'],_0x499875['_panner']['maxDistance']=_0x499875['_pannerAttr']['maxDistance'],_0x499875['_panner']['refDistance']=_0x499875['_pannerAttr']['refDistance'],_0x499875['_panner']['rolloffFactor']=_0x499875['_pannerAttr']['rolloffFactor'],_0x499875['_panner']['panningModel']=_0x499875['_pannerAttr']['panningModel'],'undefined'!==typeof _0x499875['_panner']['positionX']?(_0x499875['_panner']['positionX']['setValueAtTime'](_0x499875['_pos'][0x0],Howler['ctx']['currentTime']),_0x499875['_panner']['positionY']['setValueAtTime'](_0x499875['_pos'][0x1],Howler['ctx']['currentTime']),_0x499875['_panner']['positionZ']['setValueAtTime'](_0x499875['_pos'][0x2],Howler['ctx']['currentTime'])):_0x499875['_panner']['setPosition'](_0x499875['_pos'][0x0],_0x499875['_pos'][0x1],_0x499875['_pos'][0x2]),'undefined'!==typeof _0x499875['_panner']['orientationX']?(_0x499875['_panner']['orientationX']['setValueAtTime'](_0x499875['_orientation'][0x0],Howler['ctx']['currentTime']),_0x499875['_panner']['orientationY']['setValueAtTime'](_0x499875['_orientation'][0x1],Howler['ctx']['currentTime']),_0x499875['_panner']['orientationZ']['setValueAtTime'](_0x499875['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x499875['_panner']['setOrientation'](_0x499875['_orientation'][0x0],_0x499875['_orientation'][0x1],_0x499875['_orientation'][0x2])):(_0x499875['_panner']=Howler['ctx']['createStereoPanner'](),_0x499875['_panner']['pan']['setValueAtTime'](_0x499875['_stereo'],Howler['ctx']['currentTime']));
_0x499875['_panner']['connect'](_0x499875['_node']);
_0x499875['_paused']||_0x499875['_parent']['pause'](_0x499875['_id'],!0x0)['play'](_0x499875['_id'],!0x0);

};

}());
!function(_0x401c84,_0x1f57c1){
'object'==typeof exports&&'undefined'!=typeof module?_0x1f57c1():'function'==typeof define&&define['amd']?define(_0x1f57c1):_0x1f57c1();

}(0x0,function(){
function _0x5aa7f2(_0x1fe84c){
var _0x323f23=this['constructor'];
return this['then'](function(_0x12fef0){
return _0x323f23['resolve'](_0x1fe84c())['then'](function(){
return _0x12fef0;

});

},function(_0x31ae19){
return _0x323f23['resolve'](_0x1fe84c())['then'](function(){
return _0x323f23['reject'](_0x31ae19);

});

});

}function _0x5e8eff(){

}function _0x15a54c(_0x119da5){
if(!(this instanceof _0x15a54c))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x119da5)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x14bd3a(_0x119da5,this);

}function _0x271a00(_0x7a09c4,_0x37fe3e){
for(;
0x3===_0x7a09c4['_state'];
)_0x7a09c4=_0x7a09c4['_value'];
0x0!==_0x7a09c4['_state']?(_0x7a09c4['_handled']=!0x0,_0x15a54c['_immediateFn'](function(){
var _0x58dd45=0x1===_0x7a09c4['_state']?_0x37fe3e['onFulfilled']:_0x37fe3e['onRejected'];
if(null!==_0x58dd45){
var _0x10104f;
try{
_0x10104f=_0x58dd45(_0x7a09c4['_value']);

}catch(_0xb8f728){
return void _0x612cc(_0x37fe3e['promise'],_0xb8f728);

}_0x18da88(_0x37fe3e['promise'],_0x10104f);

}else(0x1===_0x7a09c4['_state']?_0x18da88:_0x612cc)(_0x37fe3e['promise'],_0x7a09c4['_value']);

})):_0x7a09c4['_deferreds']['push'](_0x37fe3e);

}function _0x18da88(_0x51abc9,_0x1f419e){
try{
if(_0x1f419e===_0x51abc9)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x1f419e&&('object'==typeof _0x1f419e||'function'==typeof _0x1f419e)){
var _0x2afc23=_0x1f419e['then'];
if(_0x1f419e instanceof _0x15a54c)return _0x51abc9['_state']=0x3,_0x51abc9['_value']=_0x1f419e,void _0x3e4e5a(_0x51abc9);
if('function'==typeof _0x2afc23)return void _0x14bd3a(function(){
_0x2afc23['apply'](_0x1f419e,arguments);

},_0x51abc9);

}_0x51abc9['_state']=0x1;
_0x51abc9['_value']=_0x1f419e;
_0x3e4e5a(_0x51abc9);

}catch(_0x2d64d3){
_0x612cc(_0x51abc9,_0x2d64d3);

}
}function _0x612cc(_0x127b13,_0x30e813){
_0x127b13['_state']=0x2;
_0x127b13['_value']=_0x30e813;
_0x3e4e5a(_0x127b13);

}function _0x3e4e5a(_0xccfd32){
0x2===_0xccfd32['_state']&&0x0===_0xccfd32['_deferreds']['length']&&_0x15a54c['_immediateFn'](function(){
_0xccfd32['_handled']||_0x15a54c['_unhandledRejectionFn'](_0xccfd32['_value']);

});
for(var _0xee24a2=0x0,_0x48f53a=_0xccfd32['_deferreds']['length'];
_0x48f53a>_0xee24a2;
_0xee24a2++)_0x271a00(_0xccfd32,_0xccfd32['_deferreds'][_0xee24a2]);
_0xccfd32['_deferreds']=null;

}function _0x14bd3a(_0x18dbe0,_0x40aa04){
var _0x161739=!0x1;
try{
_0x18dbe0(function(_0xe1fb5d){
_0x161739||(_0x161739=!0x0,_0x18da88(_0x40aa04,_0xe1fb5d));

},function(_0x42662f){
_0x161739||(_0x161739=!0x0,_0x612cc(_0x40aa04,_0x42662f));

});

}catch(_0x2b3751){
_0x161739||(_0x161739=!0x0,_0x612cc(_0x40aa04,_0x2b3751));

}
}var _0x2bea2b=setTimeout;
_0x15a54c['prototype']['catch']=function(_0x596a8e){
return this['then'](null,_0x596a8e);

};
_0x15a54c['prototype']['then']=function(_0x5d8479,_0x5cec73){
var _0xaabd27=new this['constructor'](_0x5e8eff);
return _0x271a00(this,new function(_0x251e03,_0x1f776c,_0x4c7f01){
this['onFulfilled']='function'==typeof _0x251e03?_0x251e03:null;
this['onRejected']='function'==typeof _0x1f776c?_0x1f776c:null;
this['promise']=_0x4c7f01;

}(_0x5d8479,_0x5cec73,_0xaabd27)),_0xaabd27;

};
_0x15a54c['prototype']['finally']=_0x5aa7f2;
_0x15a54c['all']=function(_0x14cd1a){
return new _0x15a54c(function(_0xae7098,_0x4eefa3){
function _0x4a5971(_0x259909,_0x4fb501){
try{
if(_0x4fb501&&('object'==typeof _0x4fb501||'function'==typeof _0x4fb501)){
var _0x12adc8=_0x4fb501['then'];
if('function'==typeof _0x12adc8)return void _0x12adc8['call'](_0x4fb501,function(_0x1445de){
_0x4a5971(_0x259909,_0x1445de);

},_0x4eefa3);

}_0x50c5a2[_0x259909]=_0x4fb501;
0x0==--_0x3eeb97&&_0xae7098(_0x50c5a2);

}catch(_0x1c6db5){
_0x4eefa3(_0x1c6db5);

}
}if(!_0x14cd1a||'undefined'==typeof _0x14cd1a['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x50c5a2=Array['prototype']['slice']['call'](_0x14cd1a);
if(0x0===_0x50c5a2['length'])return _0xae7098([]);
for(var _0x3eeb97=_0x50c5a2['length'],_0x427fab=0x0;
_0x50c5a2['length']>_0x427fab;
_0x427fab++)_0x4a5971(_0x427fab,_0x50c5a2[_0x427fab]);

});

};
_0x15a54c['resolve']=function(_0xd55fc3){
return _0xd55fc3&&'object'==typeof _0xd55fc3&&_0xd55fc3['constructor']===_0x15a54c?_0xd55fc3:new _0x15a54c(function(_0x45b908){
_0x45b908(_0xd55fc3);

});

};
_0x15a54c['reject']=function(_0x2988ce){
return new _0x15a54c(function(_0x3ed058,_0x177695){
_0x177695(_0x2988ce);

});

};
_0x15a54c['race']=function(_0x4c2149){
return new _0x15a54c(function(_0x306fc5,_0x2a987f){
for(var _0x47f598=0x0,_0x1042ec=_0x4c2149['length'];
_0x1042ec>_0x47f598;
_0x47f598++)_0x4c2149[_0x47f598]['then'](_0x306fc5,_0x2a987f);

});

};
_0x15a54c['_immediateFn']='function'==typeof setImmediate&&function(_0x2428aa){
setImmediate(_0x2428aa);

}||function(_0x130a64){
_0x2bea2b(_0x130a64,0x0);

};
_0x15a54c['_unhandledRejectionFn']=function(_0x5e269c){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x5e269c);

};
var _0x4e50d0=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x4e50d0?_0x4e50d0['Promise']['prototype']['finally']||(_0x4e50d0['Promise']['prototype']['finally']=_0x5aa7f2):_0x4e50d0['Promise']=_0x15a54c;

});
(function(){
var _0x4e279b=function(){
var _0x968e86=!![];
return function(_0x3d61e0,_0x5968c3){
var _0x2ccb2d=_0x968e86?function(){
if(_0x5968c3){
var _0x3b86c0=_0x5968c3['apply'](_0x3d61e0,arguments);
_0x5968c3=null;
return _0x3b86c0;

}
}:function(){

};
_0x968e86=![];
return _0x2ccb2d;

};

}();
var _0x24458a=_0x4e279b(this,function(){
var _0x372c23=function(){

};
var _0x2ad4f9;
try{
var _0x2ae35a=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x2ad4f9=_0x2ae35a();

}catch(_0x25fadd){
_0x2ad4f9=window;

}if(!_0x2ad4f9['console']){
_0x2ad4f9['console']=function(_0x50fd07){
var _0x3bfb6f={

};
_0x3bfb6f['log']=_0x50fd07;
_0x3bfb6f['warn']=_0x50fd07;
_0x3bfb6f['debug']=_0x50fd07;
_0x3bfb6f['info']=_0x50fd07;
_0x3bfb6f['error']=_0x50fd07;
_0x3bfb6f['exception']=_0x50fd07;
_0x3bfb6f['table']=_0x50fd07;
_0x3bfb6f['trace']=_0x50fd07;
return _0x3bfb6f;

}(_0x372c23);

}else{
_0x2ad4f9['console']['log']=_0x372c23;
_0x2ad4f9['console']['warn']=_0x372c23;
_0x2ad4f9['console']['debug']=_0x372c23;
_0x2ad4f9['console']['info']=_0x372c23;
_0x2ad4f9['console']['error']=_0x372c23;
_0x2ad4f9['console']['exception']=_0x372c23;
_0x2ad4f9['console']['table']=_0x372c23;
_0x2ad4f9['console']['trace']=_0x372c23;

}
});
_0x24458a();
function _0x3f950b(_0x1316d8,_0x4d8df5){
document['addEventListener']?_0x1316d8['addEventListener']('scroll',_0x4d8df5,!0x1):_0x1316d8['attachEvent']('scroll',_0x4d8df5);

}function _0x575c47(_0x2c5a20){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x2c5a20));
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

}function _0x26e411(_0x3455d3,_0x345982){
_0x3455d3['a']['style']['cssText']='max-width:none;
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
font:'+_0x345982+';
';

}function _0x589106(_0x53965e){
var _0x5ade45=_0x53965e['a']['offsetWidth'],_0xd190fe=_0x5ade45+0x64;
_0x53965e['f']['style']['width']=_0xd190fe+'px';
_0x53965e['c']['scrollLeft']=_0xd190fe;
_0x53965e['b']['scrollLeft']=_0x53965e['b']['scrollWidth']+0x64;
return _0x53965e['g']!==_0x5ade45?(_0x53965e['g']=_0x5ade45,!0x0):!0x1;

}function _0x33fedb(_0x4e6e56,_0x29459f){
function _0x1c3ea1(){
var _0x239bc7=_0x59af7e;
_0x589106(_0x239bc7)&&_0x239bc7['a']['parentNode']&&_0x29459f(_0x239bc7['g']);

}var _0x59af7e=_0x4e6e56;
_0x3f950b(_0x4e6e56['b'],_0x1c3ea1);
_0x3f950b(_0x4e6e56['c'],_0x1c3ea1);
_0x589106(_0x4e6e56);

}function _0x39bdfa(_0x4a78f6,_0xb97c06){
var _0x2d4c98=_0xb97c06||{

};
this['family']=_0x4a78f6;
this['style']=_0x2d4c98['style']||'normal';
this['weight']=_0x2d4c98['weight']||'normal';
this['stretch']=_0x2d4c98['stretch']||'normal';

}function _0x95d704(){
null===_0x13a220&&(_0x13a220=!!document['fonts']);
return _0x13a220;

}function _0x9a3fc9(){
if(null===_0x3f8f00){
var _0x37cfa5=document['createElement']('div');
try{
_0x37cfa5['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x200bdf){

}_0x3f8f00=''!==_0x37cfa5['style']['font'];

}return _0x3f8f00;

}function _0x3a8cf7(_0xe8115d,_0x4cdd40){
return[_0xe8115d['style'],_0xe8115d['weight'],_0x9a3fc9()?_0xe8115d['stretch']:'','100px',_0x4cdd40]['join']('\x20');

}var _0x46bdba=null,_0x33f313=null,_0x3f8f00=null,_0x13a220=null;
_0x39bdfa['prototype']['load']=function(_0x2c9a00,_0x12920f){
var _0x57e0ea=this,_0x2b70fd=_0x2c9a00||'BESbswy',_0x4ed29c=0x0,_0x1613d0=_0x12920f||0xbb8,_0x2cf39d=new Date()['getTime']();
return new Promise(function(_0x64d190,_0x265745){
var _0x15e1ad;
if(_0x15e1ad=_0x95d704())null===_0x33f313&&(_0x95d704()&&/Apple/['test'](window['navigator']['vendor'])?(_0x15e1ad=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x33f313=!!_0x15e1ad&&0x25b>parseInt(_0x15e1ad[0x1],0xa)):_0x33f313=!0x1),_0x15e1ad=!_0x33f313;
if(_0x15e1ad){
_0x15e1ad=new Promise(function(_0x471458,_0x1e44e1){
function _0x1a410a(){
new Date()['getTime']()-_0x2cf39d>=_0x1613d0?_0x1e44e1(Error(''+_0x1613d0+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x3a8cf7(_0x57e0ea,'\x22'+_0x57e0ea['family']+'\x22'),_0x2b70fd)['then'](function(_0x1ccd26){
0x1<=_0x1ccd26['length']?_0x471458():setTimeout(_0x1a410a,0x19);

},_0x1e44e1);

}_0x1a410a();

});
var _0x1114e1=new Promise(function(_0x4fc02e,_0x372702){
_0x4ed29c=setTimeout(function(){
_0x372702(Error(''+_0x1613d0+'ms\x20timeout\x20exceeded'));

},_0x1613d0);

});
Promise['race']([_0x1114e1,_0x15e1ad])['then'](function(){
clearTimeout(_0x4ed29c);
_0x64d190(_0x57e0ea);

},_0x265745);

}else{
var _0x3e0471=function(){
function _0x4a3275(){
var _0x328e35;
if(_0x328e35=-0x1!=_0x36a6be&&-0x1!=_0x65b821||-0x1!=_0x36a6be&&-0x1!=_0x1ccb8b||-0x1!=_0x65b821&&-0x1!=_0x1ccb8b)(_0x328e35=_0x36a6be!=_0x65b821&&_0x36a6be!=_0x1ccb8b&&_0x65b821!=_0x1ccb8b)||(null===_0x46bdba&&(_0x328e35=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x46bdba=!!_0x328e35&&(0x218>parseInt(_0x328e35[0x1],0xa)||0x218===parseInt(_0x328e35[0x1],0xa)&&0xb>=parseInt(_0x328e35[0x2],0xa))),_0x328e35=_0x46bdba&&(_0x36a6be==_0x11f39d&&_0x65b821==_0x11f39d&&_0x1ccb8b==_0x11f39d||_0x36a6be==_0x5f2f04&&_0x65b821==_0x5f2f04&&_0x1ccb8b==_0x5f2f04||_0x36a6be==_0x10181f&&_0x65b821==_0x10181f&&_0x1ccb8b==_0x10181f)),_0x328e35=!_0x328e35;
_0x328e35&&(_0x1b6357['parentNode']&&_0x1b6357['parentNode']['removeChild'](_0x1b6357),clearTimeout(_0x4ed29c),_0x64d190(_0x57e0ea));

}function _0x2d308a(){
if(new Date()['getTime']()-_0x2cf39d>=_0x1613d0)_0x1b6357['parentNode']&&_0x1b6357['parentNode']['removeChild'](_0x1b6357),_0x265745(Error(''+_0x1613d0+'ms\x20timeout\x20exceeded'));
else{
var _0x17c38c=document['hidden'];
if(!0x0===_0x17c38c||void 0x0===_0x17c38c)_0x36a6be=_0x3ffe00['a']['offsetWidth'],_0x65b821=_0x25961c['a']['offsetWidth'],_0x1ccb8b=_0x42da2d['a']['offsetWidth'],_0x4a3275();
_0x4ed29c=setTimeout(_0x2d308a,0x32);

}
}var _0x3ffe00=new _0x575c47(_0x2b70fd),_0x25961c=new _0x575c47(_0x2b70fd),_0x42da2d=new _0x575c47(_0x2b70fd),_0x36a6be=-0x1,_0x65b821=-0x1,_0x1ccb8b=-0x1,_0x11f39d=-0x1,_0x5f2f04=-0x1,_0x10181f=-0x1,_0x1b6357=document['createElement']('div');
_0x1b6357['dir']='ltr';
_0x26e411(_0x3ffe00,_0x3a8cf7(_0x57e0ea,'sans-serif'));
_0x26e411(_0x25961c,_0x3a8cf7(_0x57e0ea,'serif'));
_0x26e411(_0x42da2d,_0x3a8cf7(_0x57e0ea,'monospace'));
_0x1b6357['appendChild'](_0x3ffe00['a']);
_0x1b6357['appendChild'](_0x25961c['a']);
_0x1b6357['appendChild'](_0x42da2d['a']);
document['body']['appendChild'](_0x1b6357);
_0x11f39d=_0x3ffe00['a']['offsetWidth'];
_0x5f2f04=_0x25961c['a']['offsetWidth'];
_0x10181f=_0x42da2d['a']['offsetWidth'];
_0x2d308a();
_0x33fedb(_0x3ffe00,function(_0x1adab0){
_0x36a6be=_0x1adab0;
_0x4a3275();

});
_0x26e411(_0x3ffe00,_0x3a8cf7(_0x57e0ea,'\x22'+_0x57e0ea['family']+'\x22,sans-serif'));
_0x33fedb(_0x25961c,function(_0x57b16b){
_0x65b821=_0x57b16b;
_0x4a3275();

});
_0x26e411(_0x25961c,_0x3a8cf7(_0x57e0ea,'\x22'+_0x57e0ea['family']+'\x22,serif'));
_0x33fedb(_0x42da2d,function(_0x400168){
_0x1ccb8b=_0x400168;
_0x4a3275();

});
_0x26e411(_0x42da2d,_0x3a8cf7(_0x57e0ea,'\x22'+_0x57e0ea['family']+'\x22,monospace'));

};
document['body']?_0x3e0471():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x26efb9(){
document['removeEventListener']('DOMContentLoaded',_0x26efb9);
_0x3e0471();

}):document['attachEvent']('onreadystatechange',function _0x2a7f7a(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x2a7f7a),_0x3e0471();

});

}
});

};
'object'===typeof module?module['exports']=_0x39bdfa:(window['FontFaceObserver']=_0x39bdfa,window['FontFaceObserver']['prototype']['load']=_0x39bdfa['prototype']['load']);

}());
(function(_0x22c7b9){
Number['prototype']['map']=function(_0x7d0304,_0xa37394,_0x540189,_0x125e7f){
return _0x540189+(_0x125e7f-_0x540189)*((this-_0x7d0304)/(_0xa37394-_0x7d0304));

};
Number['prototype']['limit']=function(_0x3921b5,_0x37d1ef){
return Math['min'](_0x37d1ef,Math['max'](_0x3921b5,this));

};
Number['prototype']['round']=function(_0x2b18a1){
_0x2b18a1=Math['pow'](0xa,_0x2b18a1||0x0);
return Math['round'](this*_0x2b18a1)/_0x2b18a1;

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
Array['prototype']['erase']=function(_0x2b9170){
for(var _0x11bcdf=this['length'];
_0x11bcdf--;
)this[_0x11bcdf]===_0x2b9170&&this['splice'](_0x11bcdf,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x2fa1e9){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x8dace6=Array['prototype']['slice']['call'](arguments,0x1),_0x2bdfed=this,_0x46c2be=function(){

},_0x480214=function(){
return _0x2bdfed['apply'](this instanceof _0x46c2be&&_0x2fa1e9?this:_0x2fa1e9,_0x8dace6['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x46c2be['prototype']=this['prototype'];
_0x480214['prototype']=new _0x46c2be();
return _0x480214;

};
_0x22c7b9['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x22c7b9,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x22c7b9['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x1cda49){
return'#'==_0x1cda49['charAt'](0x0)?document['getElementById'](_0x1cda49['substr'](0x1)):document['getElementsByTagName'](_0x1cda49);

},'$new':function(_0x509c19){
return document['createElement'](_0x509c19);

},'copy':function(_0xac54d5){
if(!_0xac54d5||'object'!=typeof _0xac54d5||_0xac54d5 instanceof HTMLElement||_0xac54d5 instanceof ig['Class'])return _0xac54d5;
if(_0xac54d5 instanceof Array)for(var _0xac84f8=[],_0x16bf01=0x0,_0x210fca=_0xac54d5['length'];
_0x16bf01<_0x210fca;
_0x16bf01++)_0xac84f8[_0x16bf01]=ig['copy'](_0xac54d5[_0x16bf01]);
else for(_0x16bf01 in(_0xac84f8={

},_0xac54d5))_0xac84f8[_0x16bf01]=ig['copy'](_0xac54d5[_0x16bf01]);
return _0xac84f8;

},'merge':function(_0x3d3463,_0x2f9203){
for(var _0x33b5ff in _0x2f9203){
var _0x3cb81e=_0x2f9203[_0x33b5ff];
if('object'!=typeof _0x3cb81e||_0x3cb81e instanceof HTMLElement||_0x3cb81e instanceof ig['Class']||null===_0x3cb81e)_0x3d3463[_0x33b5ff]=_0x3cb81e;
else{
if(!_0x3d3463[_0x33b5ff]||'object'!=typeof _0x3d3463[_0x33b5ff])_0x3d3463[_0x33b5ff]=_0x3cb81e instanceof Array?[]:{

};
ig['merge'](_0x3d3463[_0x33b5ff],_0x3cb81e);

}
}return _0x3d3463;

},'ksort':function(_0x2e892f){
if(!_0x2e892f||'object'!=typeof _0x2e892f)return[];
var _0x3d72b3=[],_0x5202b2=[],_0x1513b4;
for(_0x1513b4 in _0x2e892f)_0x3d72b3['push'](_0x1513b4);
_0x3d72b3['sort']();
for(_0x1513b4=0x0;
_0x1513b4<_0x3d72b3['length'];
_0x1513b4++)_0x5202b2['push'](_0x2e892f[_0x3d72b3[_0x1513b4]]);
return _0x5202b2;

},'setVendorAttribute':function(_0x477cff,_0x2a0225,_0x7ee132){
var _0x2f35e8=_0x2a0225['charAt'](0x0)['toUpperCase']()+_0x2a0225['substr'](0x1);
_0x477cff[_0x2a0225]='undefined'!==typeof _0x477cff['imageSmoothingEnabled']?_0x477cff['ms'+_0x2f35e8]=_0x477cff['moz'+_0x2f35e8]=_0x477cff['o'+_0x2f35e8]=_0x7ee132:_0x477cff['ms'+_0x2f35e8]=_0x477cff['moz'+_0x2f35e8]=_0x477cff['webkit'+_0x2f35e8]=_0x477cff['o'+_0x2f35e8]=_0x7ee132;

},'getVendorAttribute':function(_0x40d3dd,_0x3f9664){
var _0x3a6606=_0x3f9664['charAt'](0x0)['toUpperCase']()+_0x3f9664['substr'](0x1);
return'undefined'!==typeof _0x40d3dd['imageSmoothingEnabled']?_0x40d3dd[_0x3f9664]||_0x40d3dd['ms'+_0x3a6606]||_0x40d3dd['moz'+_0x3a6606]||_0x40d3dd['o'+_0x3a6606]:_0x40d3dd[_0x3f9664]||_0x40d3dd['ms'+_0x3a6606]||_0x40d3dd['moz'+_0x3a6606]||_0x40d3dd['webkit'+_0x3a6606]||_0x40d3dd['o'+_0x3a6606];

},'normalizeVendorAttribute':function(_0x32922b,_0x51d699){
var _0x6c9ee6=ig['getVendorAttribute'](_0x32922b,_0x51d699);
!_0x32922b[_0x51d699]&&_0x6c9ee6&&(_0x32922b[_0x51d699]=_0x6c9ee6);

},'getImagePixels':function(_0x4e87b2,_0x5117fd,_0x46e781,_0x3ee16f,_0x4775bf){
var _0x159e99=ig['$new']('canvas');
_0x159e99['width']=_0x4e87b2['width'];
_0x159e99['height']=_0x4e87b2['height'];
var _0x1bf33a=_0x159e99['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x159e99,_0x1bf33a);
var _0x5cffca=ig['getVendorAttribute'](_0x1bf33a,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x1bf33a,'getImageDataHD');
var _0x2160fc=_0x4e87b2['width']/_0x5cffca,_0x1b804f=_0x4e87b2['height']/_0x5cffca;
_0x159e99['width']=Math['ceil'](_0x2160fc);
_0x159e99['height']=Math['ceil'](_0x1b804f);
_0x1bf33a['drawImage'](_0x4e87b2,0x0,0x0,_0x2160fc,_0x1b804f);
return 0x1===_0x5cffca?_0x1bf33a['getImageData'](_0x5117fd,_0x46e781,_0x3ee16f,_0x4775bf):_0x1bf33a['getImageDataHD'](_0x5117fd,_0x46e781,_0x3ee16f,_0x4775bf);

},'module':function(_0x143f5b){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x143f5b]&&ig['modules'][_0x143f5b]['body'])throw'Module\x20\x27'+_0x143f5b+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x143f5b,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x143f5b]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x4be3ae){
ig['_current']['body']=_0x4be3ae;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x3aa657){
ig['resources']['push'](_0x3aa657);

},'setNocache':function(_0x28c5c7){
ig['nocache']=_0x28c5c7?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x2c69e1,_0x4ad4dc){
ig['modules'][_0x2c69e1]={
'name':_0x2c69e1,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x26f2ad=ig['prefix']+ig['lib']+_0x2c69e1['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x3a7813=ig['$new']('script');
_0x3a7813['type']='text/javascript';
_0x3a7813['src']=_0x26f2ad;
_0x3a7813['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x3a7813['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x2c69e1+'\x20at\x20'+_0x26f2ad+'\x20required\x20from\x20'+_0x4ad4dc;

};
ig['$']('head')[0x0]['appendChild'](_0x3a7813);

},'_execModules':function(){
for(var _0x30f65b=!0x1,_0x6c1057=0x0;
_0x6c1057<ig['_loadQueue']['length'];
_0x6c1057++){
for(var _0x3fddf3=ig['_loadQueue'][_0x6c1057],_0x406b21=!0x0,_0x1909e0=0x0;
_0x1909e0<_0x3fddf3['requires']['length'];
_0x1909e0++){
var _0x4174f3=_0x3fddf3['requires'][_0x1909e0];
ig['modules'][_0x4174f3]?ig['modules'][_0x4174f3]['loaded']||(_0x406b21=!0x1):(_0x406b21=!0x1,ig['_loadScript'](_0x4174f3,_0x3fddf3['name']));

}_0x406b21&&_0x3fddf3['body']&&(ig['_loadQueue']['splice'](_0x6c1057,0x1),_0x3fddf3['loaded']=!0x0,_0x3fddf3['body'](),_0x30f65b=!0x0,_0x6c1057--);

}if(_0x30f65b)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x30f65b=[];
for(_0x6c1057=0x0;
_0x6c1057<ig['_loadQueue']['length'];
_0x6c1057++){
_0x406b21=[];
_0x4174f3=ig['_loadQueue'][_0x6c1057]['requires'];
for(_0x1909e0=0x0;
_0x1909e0<_0x4174f3['length'];
_0x1909e0++)_0x3fddf3=ig['modules'][_0x4174f3[_0x1909e0]],(!_0x3fddf3||!_0x3fddf3['loaded'])&&_0x406b21['push'](_0x4174f3[_0x1909e0]);
_0x30f65b['push'](ig['_loadQueue'][_0x6c1057]['name']+'\x20(requires:\x20'+_0x406b21['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x30f65b['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x22c7b9['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x22c7b9['innerWidth'],'height':_0x22c7b9['innerHeight']
};
ig['ua']['screen']={
'width':_0x22c7b9['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x22c7b9['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x22c7b9||_0x22c7b9['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x22c7b9['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x22c7b9,'requestAnimationFrame');
if(_0x22c7b9['requestAnimationFrame']){
var _0x1c5877=0x1,_0x3397e8={

};
_0x22c7b9['ig']['setAnimation']=function(_0x4fe2af,_0x22ca2a){
var _0xbffad7=_0x1c5877++;
_0x3397e8[_0xbffad7]=!0x0;
var _0x3158ec=function(){
_0x3397e8[_0xbffad7]&&(_0x22c7b9['requestAnimationFrame'](_0x3158ec,_0x22ca2a),_0x4fe2af());

};
_0x22c7b9['requestAnimationFrame'](_0x3158ec,_0x22ca2a);
return _0xbffad7;

};
_0x22c7b9['ig']['clearAnimation']=function(_0x208d8f){
delete _0x3397e8[_0x208d8f];

};

}else _0x22c7b9['ig']['setAnimation']=function(_0x46852b){
return _0x22c7b9['setInterval'](_0x46852b,0x3e8/0x3c);

},_0x22c7b9['ig']['clearAnimation']=function(_0x7064d8){
_0x22c7b9['clearInterval'](_0x7064d8);

};
var _0x56c07a=!0x1,_0x4c2c17=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x47bb5d=0x0;
_0x22c7b9['ig']['Class']=function(){

};
var _0x142a5f=function(_0x136d0b){
var _0x4c00e3=this['prototype'],_0x34fecd={

},_0x77c988;
for(_0x77c988 in _0x136d0b)'function'==typeof _0x136d0b[_0x77c988]&&'function'==typeof _0x4c00e3[_0x77c988]&&_0x4c2c17['test'](_0x136d0b[_0x77c988])?(_0x34fecd[_0x77c988]=_0x4c00e3[_0x77c988],_0x4c00e3[_0x77c988]=function(_0x37adec,_0x1558a6){
return function(){
var _0x5e4e26=this['parent'];
this['parent']=_0x34fecd[_0x37adec];
var _0x5d20e1=_0x1558a6['apply'](this,arguments);
this['parent']=_0x5e4e26;
return _0x5d20e1;

};

}(_0x77c988,_0x136d0b[_0x77c988])):_0x4c00e3[_0x77c988]=_0x136d0b[_0x77c988];

};
_0x22c7b9['ig']['Class']['extend']=function(_0xc963c7){
function _0x4dfe7a(){
if(!_0x56c07a){
if(this['staticInstantiate']){
var _0x4abea9=this['staticInstantiate']['apply'](this,arguments);
if(_0x4abea9)return _0x4abea9;

}for(var _0x13cea8 in this)'object'==typeof this[_0x13cea8]&&(this[_0x13cea8]=ig['copy'](this[_0x13cea8]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x67b088=this['prototype'];
_0x56c07a=!0x0;
var _0x5bdd8c=new this();
_0x56c07a=!0x1;
for(var _0x4b6fe0 in _0xc963c7)_0x5bdd8c[_0x4b6fe0]='function'==typeof _0xc963c7[_0x4b6fe0]&&'function'==typeof _0x67b088[_0x4b6fe0]&&_0x4c2c17['test'](_0xc963c7[_0x4b6fe0])?function(_0x331e7e,_0xd8a814){
return function(){
var _0x432d86=this['parent'];
this['parent']=_0x67b088[_0x331e7e];
var _0xe15a73=_0xd8a814['apply'](this,arguments);
this['parent']=_0x432d86;
return _0xe15a73;

};

}(_0x4b6fe0,_0xc963c7[_0x4b6fe0]):_0xc963c7[_0x4b6fe0];
_0x4dfe7a['prototype']=_0x5bdd8c;
_0x4dfe7a['prototype']['constructor']=_0x4dfe7a;
_0x4dfe7a['extend']=_0x22c7b9['ig']['Class']['extend'];
_0x4dfe7a['inject']=_0x142a5f;
_0x4dfe7a['classId']=_0x5bdd8c['classId']=++_0x47bb5d;
return _0x4dfe7a;

};
_0x22c7b9['ImpactMixin']&&ig['merge'](ig,_0x22c7b9['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x542cb9){
return ig['Image']['cache'][_0x542cb9]||null;

},'init':function(_0x4967cb){
this['path']=_0x4967cb;
this['load']();

},'load':function(_0x57100e){
this['loaded']?_0x57100e&&_0x57100e(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x57100e||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0xa91829){
var _0x4f57a5=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x212521=this['width']*_0xa91829,_0x3b7c63=this['height']*_0xa91829,_0x3e899d=ig['$new']('canvas');
_0x3e899d['width']=_0x212521;
_0x3e899d['height']=_0x3b7c63;
for(var _0x20bfea=_0x3e899d['getContext']('2d'),_0x131f65=_0x20bfea['getImageData'](0x0,0x0,_0x212521,_0x3b7c63),_0x442fc2=0x0;
_0x442fc2<_0x3b7c63;
_0x442fc2++)for(var _0x272252=0x0;
_0x272252<_0x212521;
_0x272252++){
var _0x1d3a3b=0x4*(Math['floor'](_0x442fc2/_0xa91829)*this['width']+Math['floor'](_0x272252/_0xa91829)),_0x5abe8a=0x4*(_0x442fc2*_0x212521+_0x272252);
_0x131f65['data'][_0x5abe8a]=_0x4f57a5['data'][_0x1d3a3b];
_0x131f65['data'][_0x5abe8a+0x1]=_0x4f57a5['data'][_0x1d3a3b+0x1];
_0x131f65['data'][_0x5abe8a+0x2]=_0x4f57a5['data'][_0x1d3a3b+0x2];
_0x131f65['data'][_0x5abe8a+0x3]=_0x4f57a5['data'][_0x1d3a3b+0x3];

}_0x20bfea['putImageData'](_0x131f65,0x0,0x0);
this['data']=_0x3e899d;

},'draw':function(_0x39dc7b,_0x8e9c8f,_0xe881dd,_0x53ff0f,_0x251307,_0x3cebe6){
if(this['loaded']){
var _0x44fa93=ig['system']['scale'];
_0x251307=(_0x251307?_0x251307:this['width'])*_0x44fa93;
_0x3cebe6=(_0x3cebe6?_0x3cebe6:this['height'])*_0x44fa93;
ig['system']['context']['drawImage'](this['data'],_0xe881dd?_0xe881dd*_0x44fa93:0x0,_0x53ff0f?_0x53ff0f*_0x44fa93:0x0,_0x251307,_0x3cebe6,ig['system']['getDrawPos'](_0x39dc7b),ig['system']['getDrawPos'](_0x8e9c8f),_0x251307,_0x3cebe6);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0xeeda0c,_0x404034,_0x3da1f2,_0x3c2ed6,_0xa009e6,_0x5bd672,_0xedf84c){
_0xa009e6=_0xa009e6?_0xa009e6:_0x3c2ed6;
if(this['loaded']&&!(_0x3c2ed6>this['width']||_0xa009e6>this['height'])){
var _0x8f31d9=ig['system']['scale'],_0x3fef32=Math['floor'](_0x3c2ed6*_0x8f31d9),_0x12309a=Math['floor'](_0xa009e6*_0x8f31d9),_0x85a87b=_0x5bd672?-0x1:0x1,_0x42e14d=_0xedf84c?-0x1:0x1;
if(_0x5bd672||_0xedf84c)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x85a87b,_0x42e14d);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x3da1f2*_0x3c2ed6)%this['width']*_0x8f31d9,Math['floor'](_0x3da1f2*_0x3c2ed6/this['width'])*_0xa009e6*_0x8f31d9,_0x3fef32,_0x12309a,ig['system']['getDrawPos'](_0xeeda0c)*_0x85a87b-(_0x5bd672?_0x3fef32:0x0),ig['system']['getDrawPos'](_0x404034)*_0x42e14d-(_0xedf84c?_0x12309a:0x0),_0x3fef32,_0x12309a);
(_0x5bd672||_0xedf84c)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x2c1443 in ig['Image']['cache'])ig['Image']['cache'][_0x2c1443]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x37b3ff){
this['_loadMetrics'](this['data']);
this['parent'](_0x37b3ff);

},'widthForString':function(_0x1a4bca){
if(-0x1!==_0x1a4bca['indexOf']('\x0a')){
_0x1a4bca=_0x1a4bca['split']('\x0a');
for(var _0x3e0b73=0x0,_0x6ca4b0=0x0;
_0x6ca4b0<_0x1a4bca['length'];
_0x6ca4b0++)_0x3e0b73=Math['max'](_0x3e0b73,this['_widthForLine'](_0x1a4bca[_0x6ca4b0]));
return _0x3e0b73;

}return this['_widthForLine'](_0x1a4bca);

},'_widthForLine':function(_0x41bd7f){
for(var _0x403bc4=0x0,_0x2755df=0x0;
_0x2755df<_0x41bd7f['length'];
_0x2755df++)_0x403bc4+=this['widthMap'][_0x41bd7f['charCodeAt'](_0x2755df)-this['firstChar']]+this['letterSpacing'];
return _0x403bc4;

},'heightForString':function(_0xbf8a51){
return _0xbf8a51['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x3629b2,_0xd2fb95,_0x3c8ea7,_0x5d6038){
'string'!=typeof _0x3629b2&&(_0x3629b2=_0x3629b2['toString']());
if(-0x1!==_0x3629b2['indexOf']('\x0a')){
_0x3629b2=_0x3629b2['split']('\x0a');
for(var _0x3ae11d=this['height']+this['lineSpacing'],_0x1b0cf8=0x0;
_0x1b0cf8<_0x3629b2['length'];
_0x1b0cf8++)this['draw'](_0x3629b2[_0x1b0cf8],_0xd2fb95,_0x3c8ea7+_0x1b0cf8*_0x3ae11d,_0x5d6038);

}else{
if(_0x5d6038==ig['Font']['ALIGN']['RIGHT']||_0x5d6038==ig['Font']['ALIGN']['CENTER'])_0x1b0cf8=this['_widthForLine'](_0x3629b2),_0xd2fb95-=_0x5d6038==ig['Font']['ALIGN']['CENTER']?_0x1b0cf8/0x2:_0x1b0cf8;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x1b0cf8=0x0;
_0x1b0cf8<_0x3629b2['length'];
_0x1b0cf8++)_0x5d6038=_0x3629b2['charCodeAt'](_0x1b0cf8),_0xd2fb95+=this['_drawChar'](_0x5d6038-this['firstChar'],_0xd2fb95,_0x3c8ea7);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x3629b2['length'];

}
},'_drawChar':function(_0x144cf5,_0x7fb523,_0x4f1e6b){
if(!this['loaded']||0x0>_0x144cf5||_0x144cf5>=this['indices']['length'])return 0x0;
var _0x53e3ab=ig['system']['scale'],_0x2898c7=this['widthMap'][_0x144cf5]*_0x53e3ab,_0xddb2be=(this['height']-0x2)*_0x53e3ab;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x144cf5]*_0x53e3ab,0x0,_0x2898c7,_0xddb2be,ig['system']['getDrawPos'](_0x7fb523),ig['system']['getDrawPos'](_0x4f1e6b),_0x2898c7,_0xddb2be);
return this['widthMap'][_0x144cf5]+this['letterSpacing'];

},'_loadMetrics':function(_0x498a86){
this['height']=_0x498a86['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x55dc9a=ig['getImagePixels'](_0x498a86,0x0,_0x498a86['height']-0x1,_0x498a86['width'],0x1),_0xc8a3b1=0x0,_0x244b0f=0x0,_0x1baec4=0x0;
_0x1baec4<_0x498a86['width'];
_0x1baec4++){
var _0x5055bd=0x4*_0x1baec4+0x3;
0x7f<_0x55dc9a['data'][_0x5055bd]?_0x244b0f++:0x80>_0x55dc9a['data'][_0x5055bd]&&_0x244b0f&&(this['widthMap']['push'](_0x244b0f),this['indices']['push'](_0x1baec4-_0x244b0f),_0xc8a3b1++,_0x244b0f=0x0);

}this['widthMap']['push'](_0x244b0f);
this['indices']['push'](_0x1baec4-_0x244b0f);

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
for(var _0x1faaf8=new Audio(),_0x51c674=0x0;
_0x51c674<ig['Sound']['use']['length'];
_0x51c674++){
var _0x30b6d3=ig['Sound']['use'][_0x51c674];
if(_0x1faaf8['canPlayType'](_0x30b6d3['mime'])){
this['format']=_0x30b6d3;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x5a39a9,_0x54988e,_0x5cdd4f){
var _0x48766e=ig['prefix']+_0x5a39a9['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x5a39a9]){
if(_0x54988e&&this['clips'][_0x5a39a9]['length']<ig['Sound']['channels'])for(_0x54988e=this['clips'][_0x5a39a9]['length'];
_0x54988e<ig['Sound']['channels'];
_0x54988e++){
var _0x19a39a=new Audio(_0x48766e);
_0x19a39a['load']();
this['clips'][_0x5a39a9]['push'](_0x19a39a);

}return this['clips'][_0x5a39a9][0x0];

}var _0x343b6f=new Audio(_0x48766e);
_0x5cdd4f&&(_0x343b6f['addEventListener']('canplaythrough',function _0x2e9950(_0x4258ec){
_0x343b6f['removeEventListener']('canplaythrough',_0x2e9950,!0x1);
_0x5cdd4f(_0x5a39a9,!0x0,_0x4258ec);

},!0x1),_0x343b6f['addEventListener']('error',function(_0x30fd5a){
_0x5cdd4f(_0x5a39a9,!0x1,_0x30fd5a);

},!0x1));
_0x343b6f['preload']='auto';
_0x343b6f['load']();
this['clips'][_0x5a39a9]=[_0x343b6f];
if(_0x54988e)for(_0x54988e=0x1;
_0x54988e<ig['Sound']['channels'];
_0x54988e++)_0x19a39a=new Audio(_0x48766e),_0x19a39a['load'](),this['clips'][_0x5a39a9]['push'](_0x19a39a);
return _0x343b6f;

},'get':function(_0x39d97a){
_0x39d97a=this['clips'][_0x39d97a];
for(var _0x4a79a4=0x0,_0x340896;
_0x340896=_0x39d97a[_0x4a79a4++];
)if(_0x340896['paused']||_0x340896['ended'])return _0x340896['ended']&&(_0x340896['currentTime']=0x0),_0x340896;
_0x39d97a[0x0]['pause']();
_0x39d97a[0x0]['currentTime']=0x0;
return _0x39d97a[0x0];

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

},'add':function(_0x127c20,_0x2dbfd6){
if(ig['Sound']['enabled']){
var _0x36a192=ig['soundManager']['load'](_0x127c20 instanceof ig['Sound']?_0x127c20['path']:_0x127c20,!0x1);
_0x36a192['loop']=this['_loop'];
_0x36a192['volume']=this['_volume'];
_0x36a192['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x36a192);
_0x2dbfd6&&(this['namedTracks'][_0x2dbfd6]=_0x36a192);
this['currentTrack']||(this['currentTrack']=_0x36a192);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x34d7f1){
if(_0x34d7f1&&this['namedTracks'][_0x34d7f1])_0x34d7f1=this['namedTracks'][_0x34d7f1],_0x34d7f1!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x34d7f1);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x5a1ce1){
this['_loop']=_0x5a1ce1;
for(var _0x242753 in this['tracks'])this['tracks'][_0x242753]['loop']=_0x5a1ce1;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x153570){
this['_volume']=_0x153570['limit'](0x0,0x1);
for(var _0x7aceee in this['tracks'])this['tracks'][_0x7aceee]['volume']=this['_volume'];

},'fadeOut':function(_0x5787a7){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x5787a7),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x49aceb=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x49aceb?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x49aceb;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x29ccad,_0x19ac23){
this['path']=_0x29ccad;
this['multiChannel']=!0x1!==_0x19ac23;
this['load']();

},'load':function(_0x5cf6c2){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x5cf6c2):ig['addResource'](this):_0x5cf6c2&&_0x5cf6c2(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x3da6fe,_0x3867d4){
this['gameClass']=_0x3da6fe;
this['resources']=_0x3867d4;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x18cc32=0x0;
_0x18cc32<this['resources']['length'];
_0x18cc32++)this['_unloaded']['push'](this['resources'][_0x18cc32]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x249ab9=0x0;
_0x249ab9<this['resources']['length'];
_0x249ab9++)this['loadResource'](this['resources'][_0x249ab9]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x1e1f6d){
_0x1e1f6d['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0xb6894d,_0x13224f){
if(_0x13224f)this['_unloaded']['erase'](_0xb6894d);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0xb6894d;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x1c8a3f){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x1c8a3f||0x0;

},'set':function(_0x1566ea){
this['target']=_0x1566ea||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x356128=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x356128;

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
var _0x3fca68=Date['now']();
ig['Timer']['time']+=Math['min']((_0x3fca68-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x3fca68;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0xd8ba81,_0x4fec93,_0xce187,_0x3c7c37,_0x19e977){
this['fps']=_0x4fec93;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0xd8ba81);
this['resize'](_0xce187,_0x3c7c37,_0x19e977);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x19aad7,_0x4506f1,_0x1acfe9){
this['width']=_0x19aad7;
this['height']=_0x4506f1;
this['scale']=_0x1acfe9||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x496583){
this['running']?this['newGameClass']=_0x496583:this['setGameNow'](_0x496583);

},'setGameNow':function(_0x2609e1){
ig['game']=new _0x2609e1();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x3e3f8e){
if('function'==typeof _0x3e3f8e['run'])this['delegate']=_0x3e3f8e,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0x164330){
this['context']['fillStyle']=_0x164330;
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
'AUTHENTIC':function(_0x5c468b){
return Math['round'](_0x5c468b)*this['scale'];

},'SMOOTH':function(_0x1345ae){
return Math['round'](_0x1345ae*this['scale']);

},'SUBPIXEL':function(_0x596bc6){
return _0x596bc6*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x57a1a0,_0xe50813){
ig['setVendorAttribute'](_0xe50813,'imageSmoothingEnabled',!0x1);
_0x57a1a0['style']['imageRendering']='-moz-crisp-edges';
_0x57a1a0['style']['imageRendering']='-o-crisp-edges';
_0x57a1a0['style']['imageRendering']='-webkit-optimize-contrast';
_0x57a1a0['style']['imageRendering']='crisp-edges';
_0x57a1a0['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x144c87,_0x4e58ec){
ig['setVendorAttribute'](_0x4e58ec,'imageSmoothingEnabled',!0x0);
_0x144c87['style']['imageRendering']='';
_0x144c87['style']['msInterpolationMode']='';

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
var _0x1df22d=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x1df22d,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x1df22d,!0x1);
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

},'mousewheel':function(_0x4e52c6){
var _0x1fea6f=this['bindings'][0x0<(_0x4e52c6['wheelDelta']?_0x4e52c6['wheelDelta']:-0x1*_0x4e52c6['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x1fea6f&&(this['actions'][_0x1fea6f]=!0x0,this['presses'][_0x1fea6f]=!0x0,this['delayedKeyup'][_0x1fea6f]=!0x0,_0x4e52c6['stopPropagation'](),_0x4e52c6['preventDefault']());

},'mousemove':function(_0x599045){
var _0x1e2d22=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1e2d22=ig['system']['scale']*(_0x1e2d22/ ig['system']['realWidth']),_0x520164={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x520164=ig['system']['canvas']['getBoundingClientRect']());
_0x599045=_0x599045['touches']?_0x599045['touches'][0x0]:_0x599045;
this['mouse']['x']=(_0x599045['clientX']-_0x520164['left'])/_0x1e2d22;
this['mouse']['y']=(_0x599045['clientY']-_0x520164['top'])/_0x1e2d22;

},'contextmenu':function(_0x5b695a){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x5b695a['stopPropagation'](),_0x5b695a['preventDefault']());

},'keydown':function(_0xd8ed73){
var _0xc72bea=_0xd8ed73['target']['tagName'];
if(!('INPUT'==_0xc72bea||'TEXTAREA'==_0xc72bea))if(_0xc72bea='keydown'==_0xd8ed73['type']?_0xd8ed73['keyCode']:0x2==_0xd8ed73['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0xd8ed73['type']||'mousedown'==_0xd8ed73['type'])&&this['mousemove'](_0xd8ed73),_0xc72bea=this['bindings'][_0xc72bea])this['actions'][_0xc72bea]=!0x0,this['locks'][_0xc72bea]||(this['presses'][_0xc72bea]=!0x0,this['locks'][_0xc72bea]=!0x0),_0xd8ed73['stopPropagation'](),_0xd8ed73['preventDefault']();

},'keyup':function(_0x5bf706){
var _0x4a6553=_0x5bf706['target']['tagName'];
if(!('INPUT'==_0x4a6553||'TEXTAREA'==_0x4a6553))if(_0x4a6553=this['bindings']['keyup'==_0x5bf706['type']?_0x5bf706['keyCode']:0x2==_0x5bf706['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x4a6553]=!0x0,_0x5bf706['stopPropagation'](),_0x5bf706['preventDefault']();

},'devicemotion':function(_0x20ecf7){
this['accel']=_0x20ecf7['accelerationIncludingGravity'];

},'bind':function(_0x2676e9,_0x4dbf8d){
0x0>_0x2676e9?this['initMouse']():0x0<_0x2676e9&&this['initKeyboard']();
this['bindings'][_0x2676e9]=_0x4dbf8d;

},'bindTouch':function(_0x46af29,_0x4f4d51){
var _0x37cad9=ig['$'](_0x46af29),_0x7bd4a=this;
_0x37cad9['addEventListener']('touchstart',function(_0x51a534){
_0x7bd4a['touchStart'](_0x51a534,_0x4f4d51);

},!0x1);
_0x37cad9['addEventListener']('touchend',function(_0x222dc8){
_0x7bd4a['touchEnd'](_0x222dc8,_0x4f4d51);

},!0x1);
_0x37cad9['addEventListener']('MSPointerDown',function(_0x546563){
_0x7bd4a['touchStart'](_0x546563,_0x4f4d51);

},!0x1);
_0x37cad9['addEventListener']('MSPointerUp',function(_0x4238c7){
_0x7bd4a['touchEnd'](_0x4238c7,_0x4f4d51);

},!0x1);

},'unbind':function(_0x845e41){
this['delayedKeyup'][this['bindings'][_0x845e41]]=!0x0;
this['bindings'][_0x845e41]=null;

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

},'state':function(_0x436a62){
return this['actions'][_0x436a62];

},'pressed':function(_0xf214a2){
return this['presses'][_0xf214a2];

},'released':function(_0x1f1e47){
return!!this['delayedKeyup'][_0x1f1e47];

},'clearPressed':function(){
for(var _0x4422e9 in this['delayedKeyup'])this['actions'][_0x4422e9]=!0x1,this['locks'][_0x4422e9]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x44e12b,_0x2f7cf3){
this['actions'][_0x2f7cf3]=!0x0;
this['presses'][_0x2f7cf3]=!0x0;
_0x44e12b['stopPropagation']();
_0x44e12b['preventDefault']();
return!0x1;

},'touchEnd':function(_0xbd59bc,_0x359023){
this['delayedKeyup'][_0x359023]=!0x0;
_0xbd59bc['stopPropagation']();
_0xbd59bc['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x30f7d0,_0x50b46d,_0x552976,_0x34316b,_0x309ad3,_0x47772e,_0x44cb1f){
ig['system']=new ig['System'](_0x30f7d0,_0x552976,_0x34316b,_0x309ad3,_0x47772e||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
ig['loader']=new(_0x44cb1f||ig['Loader'])(_0x50b46d,ig['resources']);
ig['loader']['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x5ee7ed,_0x29f5ae,_0x4e3518){
this['width']=_0x29f5ae;
this['height']=_0x4e3518;
this['image']=new ig['Image'](_0x5ee7ed);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x5209cc,_0x311a1b,_0x3069f3,_0x32a0d9){
this['sheet']=_0x5209cc;
this['pivot']={
'x':_0x5209cc['width']/0x2,'y':_0x5209cc['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x311a1b;
this['sequence']=_0x3069f3;
this['stop']=!!_0x32a0d9;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x3f2580){
this['timer']['set'](this['frameTime']*-_0x3f2580-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x4f5e31=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x4f5e31/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x4f5e31%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x1a9953,_0x49755e){
var _0x1eae36=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x1a9953>ig['system']['width']||_0x49755e>ig['system']['height']||(0x0>_0x1a9953+_0x1eae36||0x0>_0x49755e+_0x1eae36)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x1a9953,_0x49755e,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x1a9953+this['pivot']['x']),ig['system']['getDrawPos'](_0x49755e+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x4df22b,_0xc4a6fb,_0x3dfe69){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x4df22b;
this['pos']['y']=this['last']['y']=_0xc4a6fb;
ig['merge'](this,_0x3dfe69);

},'reset':function(_0x1dc1a0,_0x3fc2c4,_0x22fd86){
var _0x357961=this['constructor']['prototype'];
this['pos']['x']=_0x1dc1a0;
this['pos']['y']=_0x3fc2c4;
this['last']['x']=_0x1dc1a0;
this['last']['y']=_0x3fc2c4;
this['vel']['x']=_0x357961['vel']['x'];
this['vel']['y']=_0x357961['vel']['y'];
this['accel']['x']=_0x357961['accel']['x'];
this['accel']['y']=_0x357961['accel']['y'];
this['health']=_0x357961['health'];
this['_killed']=_0x357961['_killed'];
this['standing']=_0x357961['standing'];
this['type']=_0x357961['type'];
this['checkAgainst']=_0x357961['checkAgainst'];
this['collides']=_0x357961['collides'];
ig['merge'](this,_0x22fd86);

},'addAnim':function(_0x21cf48,_0x57d4cd,_0x3d6259,_0x26c02a){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x21cf48+'\x20to.';
_0x57d4cd=new ig['Animation'](this['animSheet'],_0x57d4cd,_0x3d6259,_0x26c02a);
this['anims'][_0x21cf48]=_0x57d4cd;
this['currentAnim']||(this['currentAnim']=_0x57d4cd);
return _0x57d4cd;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x4915ac=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x4915ac);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x24a530,_0x4f8dbf,_0x5403e9,_0x46aae4){
return _0x4f8dbf?(_0x24a530+_0x4f8dbf*ig['system']['tick'])['limit'](-_0x46aae4,_0x46aae4):_0x5403e9?(_0x4f8dbf=_0x5403e9*ig['system']['tick'],0x0<_0x24a530-_0x4f8dbf?_0x24a530-_0x4f8dbf:0x0>_0x24a530+_0x4f8dbf?_0x24a530+_0x4f8dbf:0x0):_0x24a530['limit'](-_0x46aae4,_0x46aae4);

},'handleMovementTrace':function(_0x18c1e8){
this['standing']=!0x1;
_0x18c1e8['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x18c1e8['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x18c1e8['collision']['slope']){
var _0xd33c57=_0x18c1e8['collision']['slope'];
if(0x0<this['bounciness']){
var _0x40c5e3=this['vel']['x']*_0xd33c57['nx']+this['vel']['y']*_0xd33c57['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0xd33c57['nx']*_0x40c5e3)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0xd33c57['ny']*_0x40c5e3)*this['bounciness'];

}else _0x40c5e3=(this['vel']['x']*_0xd33c57['x']+this['vel']['y']*_0xd33c57['y'])/(_0xd33c57['x']*_0xd33c57['x']+_0xd33c57['y']*_0xd33c57['y']),this['vel']['x']=_0xd33c57['x']*_0x40c5e3,this['vel']['y']=_0xd33c57['y']*_0x40c5e3,_0xd33c57=Math['atan2'](_0xd33c57['x'],_0xd33c57['y']),_0xd33c57>this['slopeStanding']['min']&&_0xd33c57<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x18c1e8['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0xbbca0e){
this['health']-=_0xbbca0e;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x44f484){
return!(this['pos']['x']>=_0x44f484['pos']['x']+_0x44f484['size']['x']||this['pos']['x']+this['size']['x']<=_0x44f484['pos']['x']||this['pos']['y']>=_0x44f484['pos']['y']+_0x44f484['size']['y']||this['pos']['y']+this['size']['y']<=_0x44f484['pos']['y']);

},'distanceTo':function(_0x5e1b80){
var _0x5ecaaa=this['pos']['x']+this['size']['x']/0x2-(_0x5e1b80['pos']['x']+_0x5e1b80['size']['x']/0x2);
_0x5e1b80=this['pos']['y']+this['size']['y']/0x2-(_0x5e1b80['pos']['y']+_0x5e1b80['size']['y']/0x2);
return Math['sqrt'](_0x5ecaaa*_0x5ecaaa+_0x5e1b80*_0x5e1b80);

},'angleTo':function(_0x50ba40){
return Math['atan2'](_0x50ba40['pos']['y']+_0x50ba40['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x50ba40['pos']['x']+_0x50ba40['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x889d48,_0x5cd791){
_0x889d48['checkAgainst']&_0x5cd791['type']&&_0x889d48['check'](_0x5cd791);
_0x5cd791['checkAgainst']&_0x889d48['type']&&_0x5cd791['check'](_0x889d48);
_0x889d48['collides']&&_0x5cd791['collides']&&_0x889d48['collides']+_0x5cd791['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x889d48,_0x5cd791);

};
ig['Entity']['solveCollision']=function(_0x50c0c3,_0x18c5a0){
var _0xba7aea=null;
if(_0x50c0c3['collides']==ig['Entity']['COLLIDES']['LITE']||_0x18c5a0['collides']==ig['Entity']['COLLIDES']['FIXED'])_0xba7aea=_0x50c0c3;
else if(_0x18c5a0['collides']==ig['Entity']['COLLIDES']['LITE']||_0x50c0c3['collides']==ig['Entity']['COLLIDES']['FIXED'])_0xba7aea=_0x18c5a0;
_0x50c0c3['last']['x']+_0x50c0c3['size']['x']>_0x18c5a0['last']['x']&&_0x50c0c3['last']['x']<_0x18c5a0['last']['x']+_0x18c5a0['size']['x']?(_0x50c0c3['last']['y']<_0x18c5a0['last']['y']?ig['Entity']['seperateOnYAxis'](_0x50c0c3,_0x18c5a0,_0xba7aea):ig['Entity']['seperateOnYAxis'](_0x18c5a0,_0x50c0c3,_0xba7aea),_0x50c0c3['collideWith'](_0x18c5a0,'y'),_0x18c5a0['collideWith'](_0x50c0c3,'y')):_0x50c0c3['last']['y']+_0x50c0c3['size']['y']>_0x18c5a0['last']['y']&&_0x50c0c3['last']['y']<_0x18c5a0['last']['y']+_0x18c5a0['size']['y']&&(_0x50c0c3['last']['x']<_0x18c5a0['last']['x']?ig['Entity']['seperateOnXAxis'](_0x50c0c3,_0x18c5a0,_0xba7aea):ig['Entity']['seperateOnXAxis'](_0x18c5a0,_0x50c0c3,_0xba7aea),_0x50c0c3['collideWith'](_0x18c5a0,'x'),_0x18c5a0['collideWith'](_0x50c0c3,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x4babff,_0x58b2c1,_0x2e044d){
var _0x30a4d0=_0x4babff['pos']['x']+_0x4babff['size']['x']-_0x58b2c1['pos']['x'];
_0x2e044d?(_0x2e044d['vel']['x']=-_0x2e044d['vel']['x']*_0x2e044d['bounciness']+(_0x4babff===_0x2e044d?_0x58b2c1:_0x4babff)['vel']['x'],_0x58b2c1=ig['game']['collisionMap']['trace'](_0x2e044d['pos']['x'],_0x2e044d['pos']['y'],_0x2e044d==_0x4babff?-_0x30a4d0:_0x30a4d0,0x0,_0x2e044d['size']['x'],_0x2e044d['size']['y']),_0x2e044d['pos']['x']=_0x58b2c1['pos']['x']):(_0x2e044d=(_0x4babff['vel']['x']-_0x58b2c1['vel']['x'])/0x2,_0x4babff['vel']['x']=-_0x2e044d,_0x58b2c1['vel']['x']=_0x2e044d,_0x2e044d=ig['game']['collisionMap']['trace'](_0x4babff['pos']['x'],_0x4babff['pos']['y'],-_0x30a4d0/0x2,0x0,_0x4babff['size']['x'],_0x4babff['size']['y']),_0x4babff['pos']['x']=Math['floor'](_0x2e044d['pos']['x']),_0x4babff=ig['game']['collisionMap']['trace'](_0x58b2c1['pos']['x'],_0x58b2c1['pos']['y'],_0x30a4d0/0x2,0x0,_0x58b2c1['size']['x'],_0x58b2c1['size']['y']),_0x58b2c1['pos']['x']=Math['ceil'](_0x4babff['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x4161e0,_0x10fe06,_0x3de0fe){
var _0x39b1a8=_0x4161e0['pos']['y']+_0x4161e0['size']['y']-_0x10fe06['pos']['y'];
if(_0x3de0fe){
_0x10fe06=_0x4161e0===_0x3de0fe?_0x10fe06:_0x4161e0;
_0x3de0fe['vel']['y']=-_0x3de0fe['vel']['y']*_0x3de0fe['bounciness']+_0x10fe06['vel']['y'];
var _0x1bc5bf=0x0;
_0x3de0fe==_0x4161e0&&Math['abs'](_0x3de0fe['vel']['y']-_0x10fe06['vel']['y'])<_0x3de0fe['minBounceVelocity']&&(_0x3de0fe['standing']=!0x0,_0x1bc5bf=_0x10fe06['vel']['x']*ig['system']['tick']);
_0x4161e0=ig['game']['collisionMap']['trace'](_0x3de0fe['pos']['x'],_0x3de0fe['pos']['y'],_0x1bc5bf,_0x3de0fe==_0x4161e0?-_0x39b1a8:_0x39b1a8,_0x3de0fe['size']['x'],_0x3de0fe['size']['y']);
_0x3de0fe['pos']['y']=_0x4161e0['pos']['y'];
_0x3de0fe['pos']['x']=_0x4161e0['pos']['x'];

}else ig['game']['gravity']&&(_0x10fe06['standing']||0x0<_0x4161e0['vel']['y'])?(_0x3de0fe=ig['game']['collisionMap']['trace'](_0x4161e0['pos']['x'],_0x4161e0['pos']['y'],0x0,-(_0x4161e0['pos']['y']+_0x4161e0['size']['y']-_0x10fe06['pos']['y']),_0x4161e0['size']['x'],_0x4161e0['size']['y']),_0x4161e0['pos']['y']=_0x3de0fe['pos']['y'],0x0<_0x4161e0['bounciness']&&_0x4161e0['vel']['y']>_0x4161e0['minBounceVelocity']?_0x4161e0['vel']['y']*=-_0x4161e0['bounciness']:(_0x4161e0['standing']=!0x0,_0x4161e0['vel']['y']=0x0)):(_0x3de0fe=(_0x4161e0['vel']['y']-_0x10fe06['vel']['y'])/0x2,_0x4161e0['vel']['y']=-_0x3de0fe,_0x10fe06['vel']['y']=_0x3de0fe,_0x1bc5bf=_0x10fe06['vel']['x']*ig['system']['tick'],_0x3de0fe=ig['game']['collisionMap']['trace'](_0x4161e0['pos']['x'],_0x4161e0['pos']['y'],_0x1bc5bf,-_0x39b1a8/0x2,_0x4161e0['size']['x'],_0x4161e0['size']['y']),_0x4161e0['pos']['y']=_0x3de0fe['pos']['y'],_0x4161e0=ig['game']['collisionMap']['trace'](_0x10fe06['pos']['x'],_0x10fe06['pos']['y'],0x0,_0x39b1a8/0x2,_0x10fe06['size']['x'],_0x10fe06['size']['y']),_0x10fe06['pos']['y']=_0x4161e0['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x20f8cc,_0x48c461){
this['tilesize']=_0x20f8cc;
this['data']=_0x48c461;
this['height']=_0x48c461['length'];
this['width']=_0x48c461[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x3e624a,_0x9b8b94){
var _0x5c35e8=Math['floor'](_0x3e624a/this['tilesize']),_0x435569=Math['floor'](_0x9b8b94/this['tilesize']);
return 0x0<=_0x5c35e8&&_0x5c35e8<this['width']&&0x0<=_0x435569&&_0x435569<this['height']?this['data'][_0x435569][_0x5c35e8]:0x0;

},'setTile':function(_0x3c9162,_0x5e7ac6,_0x192d98){
_0x3c9162=Math['floor'](_0x3c9162/this['tilesize']);
_0x5e7ac6=Math['floor'](_0x5e7ac6/this['tilesize']);
0x0<=_0x3c9162&&_0x3c9162<this['width']&&0x0<=_0x5e7ac6&&_0x5e7ac6<this['height']&&(this['data'][_0x5e7ac6][_0x3c9162]=_0x192d98);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x547375,_0x5dc9a4,_0x131e7e){
this['parent'](_0x547375,_0x5dc9a4);
this['tiledef']=_0x131e7e||ig['CollisionMap']['defaultTileDef'];
for(var _0x440a73 in this['tiledef'])_0x440a73|0x0>this['lastSlope']&&(this['lastSlope']=_0x440a73|0x0);

},'trace':function(_0xb3cac0,_0x1dd2ce,_0x48978b,_0x5e2e36,_0x578ace,_0xd60df){
var _0x2126d3={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0xb3cac0,'y':_0x1dd2ce
},'tile':{
'x':0x0,'y':0x0
}
},_0x690d59=Math['ceil'](Math['max'](Math['abs'](_0x48978b),Math['abs'](_0x5e2e36))/this['tilesize']);
if(0x1<_0x690d59)for(var _0x456005=_0x48978b/_0x690d59,_0x20d1e9=_0x5e2e36/_0x690d59,_0x2c4a03=0x0;
_0x2c4a03<_0x690d59&&(_0x456005||_0x20d1e9)&&!(this['_traceStep'](_0x2126d3,_0xb3cac0,_0x1dd2ce,_0x456005,_0x20d1e9,_0x578ace,_0xd60df,_0x48978b,_0x5e2e36,_0x2c4a03),_0xb3cac0=_0x2126d3['pos']['x'],_0x1dd2ce=_0x2126d3['pos']['y'],_0x2126d3['collision']['x']&&(_0x48978b=_0x456005=0x0),_0x2126d3['collision']['y']&&(_0x5e2e36=_0x20d1e9=0x0),_0x2126d3['collision']['slope']);
_0x2c4a03++);
else this['_traceStep'](_0x2126d3,_0xb3cac0,_0x1dd2ce,_0x48978b,_0x5e2e36,_0x578ace,_0xd60df,_0x48978b,_0x5e2e36,0x0);
return _0x2126d3;

},'_traceStep':function(_0x3d7752,_0x1e6691,_0x308f8a,_0x320110,_0xfcea32,_0x52eb8c,_0x22ad3e,_0x3da9cd,_0x539881,_0x16b899){
_0x3d7752['pos']['x']+=_0x320110;
_0x3d7752['pos']['y']+=_0xfcea32;
var _0x20f1a4=0x0;
if(_0x320110){
var _0x1146d6=0x0<_0x320110?_0x52eb8c:0x0,_0x37be48=0x0>_0x320110?this['tilesize']:0x0,_0x20f1a4=Math['max'](Math['floor'](_0x308f8a/this['tilesize']),0x0),_0x6e3b29=Math['min'](Math['ceil']((_0x308f8a+_0x22ad3e)/this['tilesize']),this['height']);
_0x320110=Math['floor']((_0x3d7752['pos']['x']+_0x1146d6)/this['tilesize']);
var _0x221734=Math['floor']((_0x1e6691+_0x1146d6)/this['tilesize']);
if(0x0<_0x16b899||_0x320110==_0x221734||0x0>_0x221734||_0x221734>=this['width'])_0x221734=-0x1;
if(0x0<=_0x320110&&_0x320110<this['width'])for(var _0x3ab361=_0x20f1a4;
_0x3ab361<_0x6e3b29&&!(-0x1!=_0x221734&&(_0x20f1a4=this['data'][_0x3ab361][_0x221734],0x1<_0x20f1a4&&_0x20f1a4<=this['lastSlope']&&this['_checkTileDef'](_0x3d7752,_0x20f1a4,_0x1e6691,_0x308f8a,_0x3da9cd,_0x539881,_0x52eb8c,_0x22ad3e,_0x221734,_0x3ab361)));
_0x3ab361++)if(_0x20f1a4=this['data'][_0x3ab361][_0x320110],0x1==_0x20f1a4||_0x20f1a4>this['lastSlope']||0x1<_0x20f1a4&&this['_checkTileDef'](_0x3d7752,_0x20f1a4,_0x1e6691,_0x308f8a,_0x3da9cd,_0x539881,_0x52eb8c,_0x22ad3e,_0x320110,_0x3ab361)){
if(0x1<_0x20f1a4&&_0x20f1a4<=this['lastSlope']&&_0x3d7752['collision']['slope'])break;
_0x3d7752['collision']['x']=!0x0;
_0x3d7752['tile']['x']=_0x20f1a4;
_0x1e6691=_0x3d7752['pos']['x']=_0x320110*this['tilesize']-_0x1146d6+_0x37be48;
_0x3da9cd=0x0;
break;

}
}if(_0xfcea32){
_0x1146d6=0x0<_0xfcea32?_0x22ad3e:0x0;
_0xfcea32=0x0>_0xfcea32?this['tilesize']:0x0;
_0x20f1a4=Math['max'](Math['floor'](_0x3d7752['pos']['x']/this['tilesize']),0x0);
_0x37be48=Math['min'](Math['ceil']((_0x3d7752['pos']['x']+_0x52eb8c)/this['tilesize']),this['width']);
_0x3ab361=Math['floor']((_0x3d7752['pos']['y']+_0x1146d6)/this['tilesize']);
_0x6e3b29=Math['floor']((_0x308f8a+_0x1146d6)/this['tilesize']);
if(0x0<_0x16b899||_0x3ab361==_0x6e3b29||0x0>_0x6e3b29||_0x6e3b29>=this['height'])_0x6e3b29=-0x1;
if(0x0<=_0x3ab361&&_0x3ab361<this['height'])for(_0x320110=_0x20f1a4;
_0x320110<_0x37be48&&!(-0x1!=_0x6e3b29&&(_0x20f1a4=this['data'][_0x6e3b29][_0x320110],0x1<_0x20f1a4&&_0x20f1a4<=this['lastSlope']&&this['_checkTileDef'](_0x3d7752,_0x20f1a4,_0x1e6691,_0x308f8a,_0x3da9cd,_0x539881,_0x52eb8c,_0x22ad3e,_0x320110,_0x6e3b29)));
_0x320110++)if(_0x20f1a4=this['data'][_0x3ab361][_0x320110],0x1==_0x20f1a4||_0x20f1a4>this['lastSlope']||0x1<_0x20f1a4&&this['_checkTileDef'](_0x3d7752,_0x20f1a4,_0x1e6691,_0x308f8a,_0x3da9cd,_0x539881,_0x52eb8c,_0x22ad3e,_0x320110,_0x3ab361)){
if(0x1<_0x20f1a4&&_0x20f1a4<=this['lastSlope']&&_0x3d7752['collision']['slope'])break;
_0x3d7752['collision']['y']=!0x0;
_0x3d7752['tile']['y']=_0x20f1a4;
_0x3d7752['pos']['y']=_0x3ab361*this['tilesize']-_0x1146d6+_0xfcea32;
break;

}
}
},'_checkTileDef':function(_0x59eccc,_0x2c422f,_0x3e6219,_0x3ce362,_0x59a7a0,_0x155a70,_0x437315,_0x3c29e3,_0xc13706,_0x5953cd){
var _0x12e9e6=this['tiledef'][_0x2c422f];
if(!_0x12e9e6)return!0x1;
_0x2c422f=(_0x12e9e6[0x2]-_0x12e9e6[0x0])*this['tilesize'];
var _0x54c0a5=(_0x12e9e6[0x3]-_0x12e9e6[0x1])*this['tilesize'],_0x4e9d1a=_0x12e9e6[0x4];
_0x437315=_0x3e6219+_0x59a7a0+(0x0>_0x54c0a5?_0x437315:0x0)-(_0xc13706+_0x12e9e6[0x0])*this['tilesize'];
_0x3c29e3=_0x3ce362+_0x155a70+(0x0<_0x2c422f?_0x3c29e3:0x0)-(_0x5953cd+_0x12e9e6[0x1])*this['tilesize'];
if(0x0<_0x2c422f*_0x3c29e3-_0x54c0a5*_0x437315){
if(0x0>_0x59a7a0*-_0x54c0a5+_0x155a70*_0x2c422f)return _0x4e9d1a;
_0xc13706=Math['sqrt'](_0x2c422f*_0x2c422f+_0x54c0a5*_0x54c0a5);
_0x5953cd=_0x54c0a5/_0xc13706;
_0xc13706=-_0x2c422f/_0xc13706;
var _0x481ae6=_0x437315*_0x5953cd+_0x3c29e3*_0xc13706,_0x12e9e6=_0x5953cd*_0x481ae6,_0x481ae6=_0xc13706*_0x481ae6;
if(_0x12e9e6*_0x12e9e6+_0x481ae6*_0x481ae6>=_0x59a7a0*_0x59a7a0+_0x155a70*_0x155a70)return _0x4e9d1a||0.5>_0x2c422f*(_0x3c29e3-_0x155a70)-_0x54c0a5*(_0x437315-_0x59a7a0);
_0x59eccc['pos']['x']=_0x3e6219+_0x59a7a0-_0x12e9e6;
_0x59eccc['pos']['y']=_0x3ce362+_0x155a70-_0x481ae6;
_0x59eccc['collision']['slope']={
'x':_0x2c422f,'y':_0x54c0a5,'nx':_0x5953cd,'ny':_0xc13706
};
return!0x0;

}return!0x1;

}
});
var _0x3b33aa=0x1/0x3,_0x209194=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x209194,!0x0],6:[0x0,_0x209194,0x1,_0x3b33aa,!0x0],7:[0x0,_0x3b33aa,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x209194,0x1,0x1,0x0,!0x0],43:[_0x3b33aa,0x1,_0x209194,0x0,!0x0],54:[0x0,0x1,_0x3b33aa,0x0,!0x0],27:[0x0,0x0,0x1,_0x3b33aa,!0x0],28:[0x0,_0x3b33aa,0x1,_0x209194,!0x0],29:[0x0,_0x209194,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x3b33aa,0x1,!0x0],44:[_0x3b33aa,0x0,_0x209194,0x1,!0x0],55:[_0x209194,0x0,0x1,0x1,!0x0],16:[0x1,_0x3b33aa,0x0,0x0,!0x0],17:[0x1,_0x209194,0x0,_0x3b33aa,!0x0],18:[0x1,0x1,0x0,_0x209194,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x3b33aa,0x1,0x0,0x0,!0x0],41:[_0x209194,0x1,_0x3b33aa,0x0,!0x0],52:[0x1,0x1,_0x209194,0x0,!0x0],38:[0x1,_0x209194,0x0,0x1,!0x0],39:[0x1,_0x3b33aa,0x0,_0x209194,!0x0],40:[0x1,0x0,0x0,_0x3b33aa,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x209194,0x1,!0x0],42:[_0x209194,0x0,_0x3b33aa,0x1,!0x0],53:[_0x3b33aa,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x1a6188,_0x16b7b5,_0xc59889,_0x34b080){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x1a6188+_0xc59889,'y':_0x16b7b5+_0x34b080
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

},'init':function(_0x5c7957,_0x1f8e0d,_0x11ece9){
this['parent'](_0x5c7957,_0x1f8e0d);
this['setTileset'](_0x11ece9);

},'setTileset':function(_0x1933ff){
this['tilesetName']=_0x1933ff instanceof ig['Image']?_0x1933ff['path']:_0x1933ff;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x587c01,_0x22bd1e){
this['scroll']['x']=_0x587c01/this['distance'];
this['scroll']['y']=_0x22bd1e/this['distance'];

},'preRenderMapToChunks':function(){
var _0xc66de1=this['width']*this['tilesize']*ig['system']['scale'],_0x27133e=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0xc66de1,_0x27133e),this['chunkSize']);
var _0x9bc7d3=Math['ceil'](_0xc66de1/this['chunkSize']),_0x57dcf1=Math['ceil'](_0x27133e/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x4313b8=0x0;
_0x4313b8<_0x57dcf1;
_0x4313b8++){
this['preRenderedChunks'][_0x4313b8]=[];
for(var _0x26f29c=0x0;
_0x26f29c<_0x9bc7d3;
_0x26f29c++)this['preRenderedChunks'][_0x4313b8][_0x26f29c]=this['preRenderChunk'](_0x26f29c,_0x4313b8,_0x26f29c==_0x9bc7d3-0x1?_0xc66de1-_0x26f29c*this['chunkSize']:this['chunkSize'],_0x4313b8==_0x57dcf1-0x1?_0x27133e-_0x4313b8*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x300363,_0x5e5ca4,_0x3c4198,_0x36f43d){
var _0x522679=_0x3c4198/this['tilesize']/ ig['system']['scale']+0x1,_0x229da6=_0x36f43d/this['tilesize']/ ig['system']['scale']+0x1,_0x54bedc=_0x300363*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x502502=_0x5e5ca4*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x300363=Math['floor'](_0x300363*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x5e5ca4=Math['floor'](_0x5e5ca4*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x2a83f8=ig['$new']('canvas');
_0x2a83f8['width']=_0x3c4198;
_0x2a83f8['height']=_0x36f43d;
_0x2a83f8['retinaResolutionEnabled']=!0x1;
_0x36f43d=_0x2a83f8['getContext']('2d');
ig['System']['scaleMode'](_0x2a83f8,_0x36f43d);
_0x3c4198=ig['system']['context'];
ig['system']['context']=_0x36f43d;
for(_0x36f43d=0x0;
_0x36f43d<_0x522679;
_0x36f43d++)for(var _0x4b53a3=0x0;
_0x4b53a3<_0x229da6;
_0x4b53a3++)if(_0x36f43d+_0x300363<this['width']&&_0x4b53a3+_0x5e5ca4<this['height']){
var _0x14ee99=this['data'][_0x4b53a3+_0x5e5ca4][_0x36f43d+_0x300363];
_0x14ee99&&this['tiles']['drawTile'](_0x36f43d*this['tilesize']-_0x54bedc,_0x4b53a3*this['tilesize']-_0x502502,_0x14ee99-0x1,this['tilesize']);

}ig['system']['context']=_0x3c4198;
return _0x2a83f8;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x2aa732=ig['system']['getDrawPos'](this['scroll']['x']),_0x3360fd=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x340752=this['width']*this['tilesize']*ig['system']['scale'],_0x2aa732=(_0x2aa732%_0x340752+_0x340752)%_0x340752,_0x340752=this['height']*this['tilesize']*ig['system']['scale'],_0x3360fd=(_0x3360fd%_0x340752+_0x340752)%_0x340752;
var _0x340752=Math['max'](Math['floor'](_0x2aa732/this['chunkSize']),0x0),_0x1a73bb=Math['max'](Math['floor'](_0x3360fd/this['chunkSize']),0x0),_0x176f84=Math['ceil']((_0x2aa732+ig['system']['realWidth'])/this['chunkSize']),_0x5b3fde=Math['ceil']((_0x3360fd+ig['system']['realHeight'])/this['chunkSize']),_0x207ed8=this['preRenderedChunks'][0x0]['length'],_0x4422e3=this['preRenderedChunks']['length'];
this['repeat']||(_0x176f84=Math['min'](_0x176f84,_0x207ed8),_0x5b3fde=Math['min'](_0x5b3fde,_0x4422e3));
for(var _0x323743=0x0;
_0x1a73bb<_0x5b3fde;
_0x1a73bb++){
for(var _0x5df0c6=0x0,_0x456885=_0x340752;
_0x456885<_0x176f84;
_0x456885++){
var _0x53890c=this['preRenderedChunks'][_0x1a73bb%_0x4422e3][_0x456885%_0x207ed8],_0x1f8425=-_0x2aa732+_0x456885*this['chunkSize']-_0x5df0c6,_0x34f91a=-_0x3360fd+_0x1a73bb*this['chunkSize']-_0x323743;
ig['system']['context']['drawImage'](_0x53890c,_0x1f8425,_0x34f91a);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x1f8425,_0x34f91a,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x53890c['width']<this['chunkSize']&&_0x1f8425+_0x53890c['width']<ig['system']['realWidth']&&(_0x5df0c6+=this['chunkSize']-_0x53890c['width'],_0x176f84++);

}this['repeat']&&_0x53890c['height']<this['chunkSize']&&_0x34f91a+_0x53890c['height']<ig['system']['realHeight']&&(_0x323743+=this['chunkSize']-_0x53890c['height'],_0x5b3fde++);

}
},'drawTiled':function(){
for(var _0x1ace00=0x0,_0x192d4a=null,_0x3a28be=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x558fc7=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x376f25=this['scroll']['x']%this['tilesize'],_0x34d7a2=this['scroll']['y']%this['tilesize'],_0x4956a8=-_0x376f25-this['tilesize'],_0x376f25=ig['system']['width']+this['tilesize']-_0x376f25,_0x4c15c6=ig['system']['height']+this['tilesize']-_0x34d7a2,_0x4042d5=-0x1,_0x34d7a2=-_0x34d7a2-this['tilesize'];
_0x34d7a2<_0x4c15c6;
_0x4042d5++,_0x34d7a2+=this['tilesize']){
var _0x1a181c=_0x4042d5+_0x558fc7;
if(_0x1a181c>=this['height']||0x0>_0x1a181c){
if(!this['repeat'])continue;
_0x1a181c=(_0x1a181c%this['height']+this['height'])%this['height'];

}for(var _0x470b4b=-0x1,_0x1493c9=_0x4956a8;
_0x1493c9<_0x376f25;
_0x470b4b++,_0x1493c9+=this['tilesize']){
_0x1ace00=_0x470b4b+_0x3a28be;
if(_0x1ace00>=this['width']||0x0>_0x1ace00){
if(!this['repeat'])continue;
_0x1ace00=(_0x1ace00%this['width']+this['width'])%this['width'];

}if(_0x1ace00=this['data'][_0x1a181c][_0x1ace00])(_0x192d4a=this['anims'][_0x1ace00-0x1])?_0x192d4a['draw'](_0x1493c9,_0x34d7a2):this['tiles']['drawTile'](_0x1493c9,_0x34d7a2,_0x1ace00-0x1,this['tilesize']);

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

},'loadLevel':function(_0x59b585){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x132356=0x0;
_0x132356<_0x59b585['entities']['length'];
_0x132356++){
var _0x4997b9=_0x59b585['entities'][_0x132356];
this['spawnEntity'](_0x4997b9['type'],_0x4997b9['x'],_0x4997b9['y'],_0x4997b9['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x132356=0x0;
_0x132356<_0x59b585['layer']['length'];
_0x132356++)if(_0x4997b9=_0x59b585['layer'][_0x132356],'collision'==_0x4997b9['name'])this['collisionMap']=new ig['CollisionMap'](_0x4997b9['tilesize'],_0x4997b9['data']);
else{
var _0x54495c=new ig['BackgroundMap'](_0x4997b9['tilesize'],_0x4997b9['data'],_0x4997b9['tilesetName']);
_0x54495c['anims']=this['backgroundAnims'][_0x4997b9['tilesetName']]||{

};
_0x54495c['repeat']=_0x4997b9['repeat'];
_0x54495c['distance']=_0x4997b9['distance'];
_0x54495c['foreground']=!!_0x4997b9['foreground'];
_0x54495c['preRender']=!!_0x4997b9['preRender'];
_0x54495c['name']=_0x4997b9['name'];
this['backgroundMaps']['push'](_0x54495c);

}for(_0x132356=0x0;
_0x132356<this['entities']['length'];
_0x132356++)this['entities'][_0x132356]['ready']();

},'loadLevelDeferred':function(_0x3687e5){
this['_levelToLoad']=_0x3687e5;

},'getMapByName':function(_0x4c3df1){
if('collision'==_0x4c3df1)return this['collisionMap'];
for(var _0xa1c1b0=0x0;
_0xa1c1b0<this['backgroundMaps']['length'];
_0xa1c1b0++)if(this['backgroundMaps'][_0xa1c1b0]['name']==_0x4c3df1)return this['backgroundMaps'][_0xa1c1b0];
return null;

},'getEntityByName':function(_0x1245e8){
return this['namedEntities'][_0x1245e8];

},'getEntitiesByType':function(_0x5de287){
_0x5de287='string'===typeof _0x5de287?ig['global'][_0x5de287]:_0x5de287;
for(var _0x1da028=[],_0x241c7d=0x0;
_0x241c7d<this['entities']['length'];
_0x241c7d++){
var _0x216596=this['entities'][_0x241c7d];
_0x216596 instanceof _0x5de287&&!_0x216596['_killed']&&_0x1da028['push'](_0x216596);

}return _0x1da028;

},'spawnEntity':function(_0x5252e9,_0xc21ddf,_0x41429b,_0x1b504a){
var _0x2d0c2e='string'===typeof _0x5252e9?ig['global'][_0x5252e9]:_0x5252e9;
if(!_0x2d0c2e)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x5252e9;
_0x5252e9=new _0x2d0c2e(_0xc21ddf,_0x41429b,_0x1b504a||{

});
this['entities']['push'](_0x5252e9);
_0x5252e9['name']&&(this['namedEntities'][_0x5252e9['name']]=_0x5252e9);
return _0x5252e9;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x46668e){
_0x46668e['name']&&delete this['namedEntities'][_0x46668e['name']];
_0x46668e['_killed']=!0x0;
_0x46668e['type']=ig['Entity']['TYPE']['NONE'];
_0x46668e['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x46668e['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x46668e);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x4262e4=0x0;
_0x4262e4<this['_deferredKill']['length'];
_0x4262e4++)this['_deferredKill'][_0x4262e4]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x4262e4]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x3fa2fe in this['backgroundAnims']){
var _0x4262e4=this['backgroundAnims'][_0x3fa2fe],_0x2ce5a5;
for(_0x2ce5a5 in _0x4262e4)_0x4262e4[_0x2ce5a5]['update']();

}
},'updateEntities':function(){
for(var _0x6111eb=0x0;
_0x6111eb<this['entities']['length'];
_0x6111eb++){
var _0x1015f3=this['entities'][_0x6111eb];
_0x1015f3['_killed']||_0x1015f3['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x62c107;
for(_0x62c107=0x0;
_0x62c107<this['backgroundMaps']['length'];
_0x62c107++){
var _0x4b8720=this['backgroundMaps'][_0x62c107];
if(_0x4b8720['foreground'])break;
_0x4b8720['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x4b8720['draw']();

}this['drawEntities']();
for(_0x62c107;
_0x62c107<this['backgroundMaps']['length'];
_0x62c107++)_0x4b8720=this['backgroundMaps'][_0x62c107],_0x4b8720['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x4b8720['draw']();

},'drawEntities':function(){
for(var _0x33b5e0=0x0;
_0x33b5e0<this['entities']['length'];
_0x33b5e0++)this['entities'][_0x33b5e0]['draw']();

},'checkEntities':function(){
for(var _0x3fdc41={

},_0x35806e=0x0;
_0x35806e<this['entities']['length'];
_0x35806e++){
var _0x58cffe=this['entities'][_0x35806e];
if(!(_0x58cffe['type']==ig['Entity']['TYPE']['NONE']&&_0x58cffe['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x58cffe['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x4a5d81={

},_0x42a7d2=Math['floor'](_0x58cffe['pos']['y']/this['cellSize']),_0x4abb23=Math['floor']((_0x58cffe['pos']['x']+_0x58cffe['size']['x'])/this['cellSize'])+0x1,_0x4f6aa4=Math['floor']((_0x58cffe['pos']['y']+_0x58cffe['size']['y'])/this['cellSize'])+0x1,_0x1694d5=Math['floor'](_0x58cffe['pos']['x']/this['cellSize']);
_0x1694d5<_0x4abb23;
_0x1694d5++)for(var _0x1a93f1=_0x42a7d2;
_0x1a93f1<_0x4f6aa4;
_0x1a93f1++)if(_0x3fdc41[_0x1694d5])if(_0x3fdc41[_0x1694d5][_0x1a93f1]){
for(var _0x26f6bb=_0x3fdc41[_0x1694d5][_0x1a93f1],_0x15534f=0x0;
_0x15534f<_0x26f6bb['length'];
_0x15534f++)_0x58cffe['touches'](_0x26f6bb[_0x15534f])&&!_0x4a5d81[_0x26f6bb[_0x15534f]['id']]&&(_0x4a5d81[_0x26f6bb[_0x15534f]['id']]=!0x0,ig['Entity']['checkPair'](_0x58cffe,_0x26f6bb[_0x15534f]));
_0x26f6bb['push'](_0x58cffe);

}else _0x3fdc41[_0x1694d5][_0x1a93f1]=[_0x58cffe];
else _0x3fdc41[_0x1694d5]={

},_0x3fdc41[_0x1694d5][_0x1a93f1]=[_0x58cffe];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x3e07a7,_0x3b92af){
return _0x3e07a7['zIndex']-_0x3b92af['zIndex'];

},'POS_X':function(_0x429d6b,_0x598137){
return _0x429d6b['pos']['x']+_0x429d6b['size']['x']-(_0x598137['pos']['x']+_0x598137['size']['x']);

},'POS_Y':function(_0x4d0f09,_0x1cfb1c){
return _0x4d0f09['pos']['y']+_0x4d0f09['size']['y']-(_0x1cfb1c['pos']['y']+_0x1cfb1c['size']['y']);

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
'CRISP':function(_0x52c836,_0x52610a){
_0x52610a['imageSmoothingEnabled']=_0x52610a['msImageSmoothingEnabled']=_0x52610a['mozImageSmoothingEnabled']=_0x52610a['oImageSmoothingEnabled']=!0x1;
_0x52c836['style']['imageRendering']='-moz-crisp-edges';
_0x52c836['style']['imageRendering']='-o-crisp-edges';
_0x52c836['style']['imageRendering']='-webkit-optimize-contrast';
_0x52c836['style']['imageRendering']='crisp-edges';
_0x52c836['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x29cb87,_0x55a444){
_0x55a444['imageSmoothingEnabled']=_0x55a444['msImageSmoothingEnabled']=_0x55a444['mozImageSmoothingEnabled']=_0x55a444['oImageSmoothingEnabled']=!0x0;
_0x29cb87['style']['imageRendering']='';
_0x29cb87['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x59b2fc=!0x1;
try{
_0x59b2fc=window['self']!==window['top'],!0x1===_0x59b2fc&&(_0x59b2fc=0x0<window['frames']['length']);

}catch(_0x550535){
_0x59b2fc=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x232a66){
var _0x2f8e74=_0x232a66['target']['tagName'];
if(!('INPUT'==_0x2f8e74||'TEXTAREA'==_0x2f8e74))if(_0x2f8e74='keydown'==_0x232a66['type']?_0x232a66['keyCode']:0x2==_0x232a66['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x59b2fc&&0x0>_0x2f8e74&&window['focus'](),('touchstart'==_0x232a66['type']||'mousedown'==_0x232a66['type'])&&this['mousemove'](_0x232a66),_0x2f8e74=this['bindings'][_0x2f8e74])this['actions'][_0x2f8e74]=!0x0,this['locks'][_0x2f8e74]||(this['presses'][_0x2f8e74]=!0x0,this['locks'][_0x2f8e74]=!0x0),_0x232a66['stopPropagation'](),_0x232a66['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x24ecc7){
var _0xc0ab8b=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x67f9eb={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x67f9eb=ig['system']['canvas']['getBoundingClientRect']());
_0x24ecc7=_0x24ecc7['touches']?_0x24ecc7['touches'][0x0]:_0x24ecc7;
this['mouse']['x']=(_0x24ecc7['clientX']-_0x67f9eb['left'])/_0xc0ab8b;
this['mouse']['y']=(_0x24ecc7['clientY']-_0x67f9eb['top'])/_0xc0ab8b;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x142548){

}
},'keyup':function(_0x4b2e97){
var _0x46f0a5=_0x4b2e97['target']['tagName'];
if(!('INPUT'==_0x46f0a5||'TEXTAREA'==_0x46f0a5))if(_0x46f0a5=this['bindings']['keyup'==_0x4b2e97['type']?_0x4b2e97['keyCode']:0x2==_0x4b2e97['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x46f0a5]=!0x0;
_0x4b2e97['stopPropagation']();
_0x4b2e97['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x286fd1){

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
'name':'nexabold','source':'media/fonts/noirpro-sb'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x3dd3c7=document['createElement']('style');
_0x3dd3c7['type']='text/css';
for(var _0x141507='',_0xd9aed1=0x0;
_0xd9aed1<this['fonts']['length'];
_0xd9aed1++)var _0x2cead1=this['fonts'][_0xd9aed1],_0x141507=_0x141507+('@font-face\x20{
font-family:\x20\x27'+_0x2cead1['name']+'\x27;
src:\x20url(\x27'+_0x2cead1['source']+'.eot\x27);
src:\x20url(\x27'+_0x2cead1['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x2cead1['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x2cead1['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x2cead1['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x2cead1['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x3dd3c7['appendChild'](document['createTextNode'](_0x141507));
document['head']['appendChild'](_0x3dd3c7);

}
},'isValid':function(){
for(var _0x3a8b4d=0x0;
_0x3a8b4d<this['fonts']['length'];
_0x3a8b4d++)if(!this['_isValidName'](this['fonts'][_0x3a8b4d]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x38b07d){
return-0x1==_0x38b07d['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x26eefc,_0x19c4d8){
this['onload']=_0x26eefc;
this['onerror']=_0x19c4d8;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x37e5b3=[],_0x555726=0x0;
_0x555726<this['fontInfo']['fonts']['length'];
_0x555726++){
var _0x5c234b=new FontFaceObserver(this['fontInfo']['fonts'][_0x555726]['name']);
_0x37e5b3['push'](_0x5c234b['load']());

}Promise['all'](_0x37e5b3)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x2b408f,_0x27053c,_0x5bc10e,_0x31b02f){
if(this['JQUERYAVAILABLE'])_0x2b408f['on'](_0x27053c,_0x5bc10e);
else _0x2b408f['addEventListener'](_0x27053c,_0x5bc10e,_0x31b02f);

},'create':function(_0x2af0d3){
return this['JQUERYAVAILABLE']?$('<'+_0x2af0d3+'>'):ig['$new'](_0x2af0d3);

},'getElementByClass':function(_0x3aba3e){
return this['JQUERYAVAILABLE']?$('.'+_0x3aba3e):document['getElementsByClassName'](_0x3aba3e);

},'getElementById':function(_0x49885b){
return this['JQUERYAVAILABLE']?0x0<$(_0x49885b)['length']?$(_0x49885b):null:ig['$'](_0x49885b);

},'appendChild':function(_0x35320a,_0xad26d3){
this['JQUERYAVAILABLE']?_0x35320a['append'](_0xad26d3):_0x35320a['appendChild'](_0xad26d3);

},'appendToBody':function(_0x16fa38){
this['JQUERYAVAILABLE']?$('body')['append'](_0x16fa38):document['body']['appendChild'](_0x16fa38);

},'resize':function(_0x25cb5a,_0x33b8dd,_0x8ca61a){
if(this['JQUERYAVAILABLE'])_0x25cb5a['width'](_0x33b8dd['toFixed'](0x2)),_0x25cb5a['height'](_0x8ca61a['toFixed'](0x2));
else{
var _0x3bb277=_0x25cb5a['style']['visibility'];
_0x33b8dd='width:'+_0x33b8dd['toFixed'](0x2)+'px;
\x20height:'+_0x8ca61a['toFixed'](0x2)+'px;
';
this['attr'](_0x25cb5a,'style',_0x33b8dd);
_0x25cb5a['style']['visibility']=_0x3bb277;

}
},'resizeOffsetLeft':function(_0x2b2995,_0x1e0d94,_0x4fdf05,_0x2208ee){
if(this['JQUERYAVAILABLE'])_0x2b2995['width'](_0x1e0d94['toFixed'](0x2)),_0x2b2995['height'](_0x4fdf05['toFixed'](0x2)),_0x2b2995['css']('left',_0x2208ee);
else{
var _0x5d5ca6=_0x2b2995['style']['visibility'];
_0x1e0d94='width:'+_0x1e0d94['toFixed'](0x2)+'px;
\x20height:'+_0x4fdf05['toFixed'](0x2)+'px;
\x20left:\x20'+_0x2208ee['toFixed'](0x2)+'px;
';
this['attr'](_0x2b2995,'style',_0x1e0d94);
_0x2b2995['style']['visibility']=_0x5d5ca6;

}
},'resizeOffset':function(_0x5da71c,_0x5f2d56,_0x4bc7de,_0x23ffa9,_0x1fb82a){
if(this['JQUERYAVAILABLE'])_0x5da71c['width'](_0x5f2d56['toFixed'](0x2)),_0x5da71c['height'](_0x4bc7de['toFixed'](0x2)),_0x5da71c['css']('left',_0x23ffa9),_0x5da71c['css']('top',_0x1fb82a);
else{
var _0x210984=_0x5da71c['style']['visibility'];
_0x5f2d56='width:'+_0x5f2d56['toFixed'](0x2)+'px;
\x20height:'+_0x4bc7de['toFixed'](0x2)+'px;
\x20left:\x20'+_0x23ffa9['toFixed'](0x2)+'px;
\x20top:\x20'+_0x1fb82a['toFixed'](0x2)+'px;
';
this['attr'](_0x5da71c,'style',_0x5f2d56);
_0x5da71c['style']['visibility']=_0x210984;

}
},'css':function(_0x16d0bd,_0x5a663d){
if(this['JQUERYAVAILABLE'])_0x16d0bd['css'](_0x5a663d);
else{
var _0x5741ac='',_0x2b0e4b;
for(_0x2b0e4b in _0x5a663d)_0x5741ac+=_0x2b0e4b+':'+_0x5a663d[_0x2b0e4b]+';
';
this['attr'](_0x16d0bd,'style',_0x5741ac);

}
},'getOffsets':function(_0x2e8db3){
return this['JQUERYAVAILABLE']?(_0x2e8db3=_0x2e8db3['offset'](),{
'left':_0x2e8db3['left'],'top':_0x2e8db3['top']
}):{
'left':_0x2e8db3['offsetLeft'],'top':_0x2e8db3['offsetTop']
};

},'attr':function(_0x49a09c,_0x18f30b,_0x591c74){
if('undefined'===typeof _0x591c74)return this['JQUERYAVAILABLE']?_0x49a09c['attr'](_0x18f30b):_0x49a09c['getAttribute'](_0x18f30b);
this['JQUERYAVAILABLE']?_0x49a09c['attr'](_0x18f30b,_0x591c74):_0x49a09c['setAttribute'](_0x18f30b,_0x591c74);

},'show':function(_0xdc2b70){
_0xdc2b70&&'undefined'!==typeof _0xdc2b70&&(this['JQUERYAVAILABLE']?(_0xdc2b70['show'](),_0xdc2b70['css']('visibility','visible')):_0xdc2b70&&(_0xdc2b70['style']?_0xdc2b70['style']['visibility']='visible':_0xdc2b70[0x0]&&(_0xdc2b70[0x0]['style']['visibility']='visible')));

},'hide':function(_0x1f6237){
_0x1f6237&&'undefined'!==typeof _0x1f6237&&(this['JQUERYAVAILABLE']?(_0x1f6237['hide'](),_0x1f6237['css']('visibility','hidden')):_0x1f6237&&(_0x1f6237['style']?_0x1f6237['style']['visibility']='hidden':_0x1f6237[0x0]&&(_0x1f6237[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0xce05ef){
for(var _0x1eef3e=window['location']['search']['substring'](0x1)['split']('&'),_0x32ad96=0x0;
_0x32ad96<_0x1eef3e['length'];
_0x32ad96++){
var _0x1bbc05=_0x1eef3e[_0x32ad96]['split']('=');
if(decodeURIComponent(_0x1bbc05[0x0])==_0xce05ef)return decodeURIComponent(_0x1bbc05[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x1fd8f8=this['getQueryVariable']('device');
if(_0x1fd8f8)switch(_0x1fd8f8){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x5349bf=this['getQueryVariable']('force-rotate');
if(_0x5349bf)switch(_0x5349bf){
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
Vector2=function(_0x1d232c,_0x1b52d3){
this['x']=_0x1d232c||0x0;
this['y']=_0x1b52d3||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x3205b6){
typeof _0x3205b6===this['valType']&&(this['y']=_0x3205b6);
return this['y'];

},'col':function(_0x1dca4f){
typeof _0x1dca4f===this['valType']&&(this['x']=_0x1dca4f);
return this['x'];

},'add':function(_0x532cc0){
_0x532cc0 instanceof Vector2?(this['x']+=_0x532cc0['x'],this['y']+=_0x532cc0['y']):(this['x']+=_0x532cc0,this['y']+=_0x532cc0);
return this;

},'sub':function(_0x58e9df){
_0x58e9df instanceof Vector2?(this['x']-=_0x58e9df['x'],this['y']-=_0x58e9df['y']):(this['x']-=_0x58e9df,this['y']-=_0x58e9df);
return this;

},'mul':function(_0x4eb426){
_0x4eb426 instanceof Vector2?(this['x']*=_0x4eb426['x'],this['y']*=_0x4eb426['y']):(this['x']*=_0x4eb426,this['y']*=_0x4eb426);
return this;

},'div':function(_0x11ddb2){
_0x11ddb2 instanceof Vector2?(0x0!=_0x11ddb2['x']&&(this['x']/=_0x11ddb2['x']),0x0!=_0x11ddb2['y']&&(this['y']/=_0x11ddb2['y'])):0x0!=_0x11ddb2&&(this['x']/=_0x11ddb2,this['y']/=_0x11ddb2);
return this;

},'equals':function(_0x3fb674){
return this['x']==_0x3fb674['x']&&this['y']==_0x3fb674['y'];

},'dot':function(_0x46e970){
return this['x']*_0x46e970['x']+this['y']*_0x46e970['y'];

},'cross':function(_0x4d50dd){
return this['x']*_0x4d50dd['y']-this['y']*_0x4d50dd['x'];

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

},'angleTo':function(_0x16bc1c){
return Math['acos'](this['dot'](_0x16bc1c)/(this['length']()*_0x16bc1c['length']()));

},'toArray':function(_0x13f89e){
return[this['x'],this['y']]['slice'](0x0,_0x13f89e||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x14da3b,_0x3cb0e9){
this['x']=_0x14da3b;
this['y']=_0x3cb0e9;
return this;

},'unit':function(){
var _0x5e13b6=this['length']();
if(0x0<_0x5e13b6)return new Vector2(this['x']/_0x5e13b6,this['y']/_0x5e13b6);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x5da002=this['x'];
this['x']=-this['y'];
this['y']=_0x5da002;
return this;

},'turnLeft':function(){
var _0x407a95=this['x'];
this['x']=this['y'];
this['y']=-_0x407a95;
return this;

},'rotate':function(_0x132fe5){
var _0x23679e=this['clone']();
this['x']=_0x23679e['x']*Math['cos'](_0x132fe5)-_0x23679e['y']*Math['sin'](_0x132fe5);
this['y']=_0x23679e['x']*Math['sin'](_0x132fe5)+_0x23679e['y']*Math['cos'](_0x132fe5);
return this;

}
};
Vector2['negative']=function(_0x5eda23){
return new Vector2(-_0x5eda23['x'],-_0x5eda23['y']);

};
Vector2['add']=function(_0x4b1768,_0xcbd9d8){
return _0xcbd9d8 instanceof Vector2?new Vector2(_0x4b1768['x']+_0xcbd9d8['x'],_0x4b1768['y']+_0xcbd9d8['y']):new Vector2(_0x4b1768['x']+v,_0x4b1768['y']+v);

};
Vector2['subtract']=function(_0x3f9ed3,_0x1a8880){
return _0x1a8880 instanceof Vector2?new Vector2(_0x3f9ed3['x']-_0x1a8880['x'],_0x3f9ed3['y']-_0x1a8880['y']):new Vector2(_0x3f9ed3['x']-v,_0x3f9ed3['y']-v);

};
Vector2['multiply']=function(_0x267a99,_0x583cbe){
return _0x583cbe instanceof Vector2?new Vector2(_0x267a99['x']*_0x583cbe['x'],_0x267a99['y']*_0x583cbe['y']):new Vector2(_0x267a99['x']*v,_0x267a99['y']*v);

};
Vector2['divide']=function(_0x41923d,_0x54c756){
return _0x54c756 instanceof Vector2?new Vector2(_0x41923d['x']/_0x54c756['x'],_0x41923d['y']/_0x54c756['y']):new Vector2(_0x41923d['x']/v,_0x41923d['y']/v);

};
Vector2['equals']=function(_0x101989,_0x2e397d){
return _0x101989['x']==_0x2e397d['x']&&_0x101989['y']==_0x2e397d['y'];

};
Vector2['dot']=function(_0x192847,_0x2a7240){
return _0x192847['x']*_0x2a7240['x']+_0x192847['y']*_0x2a7240['y'];

};
Vector2['cross']=function(_0x1d6036,_0x163614){
return _0x1d6036['x']*_0x163614['y']-_0x1d6036['y']*_0x163614['x'];

};

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x280,0x2d0)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x280,0x2d0)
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
},'init':function(_0x2f5387){
this['domHandler']=_0x2f5387;
if('undefined'===typeof _0x2f5387)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x168c77=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x168c77['x'],this['mobile']['actualSize']['y']/_0x168c77['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x290087=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x290087=_0x290087['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x168c77['x']*_0x290087;
this['mobile']['actualSize']['y']=_0x168c77['y']*_0x290087;
this['scaleRatioMultiplier']['x']=_0x290087;
this['scaleRatioMultiplier']['y']=_0x290087;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x168c77=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x168c77['x'],this['desktop']['actualSize']['y']/_0x168c77['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x290087=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x290087=_0x290087['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x168c77['x']*_0x290087,this['desktop']['actualSize']['y']=_0x168c77['y']*_0x290087,this['scaleRatioMultiplier']['x']=_0x290087,this['scaleRatioMultiplier']['y']=_0x290087);

},'resizeLayers':function(){
for(var _0x2ca904=0x0;
_0x2ca904<this['coreDivsToResize']['length'];
_0x2ca904++){
var _0x1b2513=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x2ca904]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x579217=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x5aa447=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x579217&&(_0x579217=0x0);
0x0>_0x5aa447&&(_0x5aa447=0x0);
ig['domHandler']['resizeOffset'](_0x1b2513,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x579217,_0x5aa447);
var _0x13baa8=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x1b2513,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x13baa8=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x579217=Math['min'](_0x13baa8['x'],_0x13baa8['y']),_0x13baa8=this['mobile']['actualResolution']['y']*_0x579217,_0x2fc723=this['mobile']['actualResolution']['x']*_0x579217,_0x579217=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x13baa8/0x2),_0x5aa447=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x2fc723/0x2);
0x0>_0x579217&&(_0x579217=0x0);
0x0>_0x5aa447&&(_0x5aa447=0x0);
ig['domHandler']['resizeOffset'](_0x1b2513,Math['floor'](_0x13baa8),Math['floor'](_0x2fc723),_0x579217,_0x5aa447);

}
}else ig['domHandler']['resize'](_0x1b2513,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x1b2513,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x579217=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x5aa447=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x579217&&(_0x579217=0x0),0x0>_0x5aa447&&(_0x5aa447=0x0),ig['domHandler']['resizeOffset'](_0x1b2513,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x579217,_0x5aa447));

}for(var _0x30b328 in this['adsToResize'])_0x2ca904=ig['domHandler']['getElementById']('#'+_0x30b328),_0x1b2513=ig['domHandler']['getElementById']('#'+_0x30b328+'-Box'),_0x13baa8=(window['innerWidth']-this['adsToResize'][_0x30b328]['box-width'])/0x2+'px',_0x579217=(window['innerHeight']-this['adsToResize'][_0x30b328]['box-height'])/0x2+'px',_0x2ca904&&ig['domHandler']['css'](_0x2ca904,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x1b2513&&ig['domHandler']['css'](_0x1b2513,{
'left':_0x13baa8,'top':_0x579217
});
_0x2ca904=ig['domHandler']['getElementById']('#canvas');
_0x1b2513=ig['domHandler']['getOffsets'](_0x2ca904);
_0x2ca904=_0x1b2513['left'];
_0x1b2513=_0x1b2513['top'];
_0x13baa8=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x30b328 in this['dynamicClickableEntityDivs']){
_0x579217=ig['domHandler']['getElementById']('#'+_0x30b328);
if(ig['ua']['mobile']){
var _0x2fc723=this['dynamicClickableEntityDivs'][_0x30b328]['entity_pos_x'],_0x18de29=this['dynamicClickableEntityDivs'][_0x30b328]['entity_pos_y'],_0x193c12=this['dynamicClickableEntityDivs'][_0x30b328]['width'],_0x5aa447=this['dynamicClickableEntityDivs'][_0x30b328]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x2fc723=Math['floor'](_0x2ca904+_0x2fc723*this['scaleRatioMultiplier']['x'])+'px',_0x18de29=Math['floor'](_0x1b2513+_0x18de29*this['scaleRatioMultiplier']['y'])+'px',_0x193c12=Math['floor'](_0x193c12*this['scaleRatioMultiplier']['x'])+'px',_0x5aa447=Math['floor'](_0x5aa447*this['scaleRatioMultiplier']['y'])+'px'):(_0x2fc723=Math['floor'](_0x2fc723*this['sizeRatio']['x'])+'px',_0x18de29=Math['floor'](_0x18de29*this['sizeRatio']['y'])+'px',_0x193c12=Math['floor'](_0x193c12*this['sizeRatio']['x'])+'px',_0x5aa447=Math['floor'](_0x5aa447*this['sizeRatio']['y'])+'px');

}else _0x2fc723=this['dynamicClickableEntityDivs'][_0x30b328]['entity_pos_x'],_0x18de29=this['dynamicClickableEntityDivs'][_0x30b328]['entity_pos_y'],_0x193c12=this['dynamicClickableEntityDivs'][_0x30b328]['width'],_0x5aa447=this['dynamicClickableEntityDivs'][_0x30b328]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x2fc723=Math['floor'](_0x2fc723*this['sizeRatio']['x'])+'px',_0x18de29=Math['floor'](_0x18de29*this['sizeRatio']['y'])+'px',_0x193c12=Math['floor'](_0x193c12*this['sizeRatio']['x'])+'px',_0x5aa447=Math['floor'](_0x5aa447*this['sizeRatio']['y'])+'px'):(_0x2fc723=Math['floor'](_0x2ca904+_0x2fc723*this['scaleRatioMultiplier']['x'])+'px',_0x18de29=Math['floor'](_0x1b2513+_0x18de29*this['scaleRatioMultiplier']['y'])+'px',_0x193c12=Math['floor'](_0x193c12*this['scaleRatioMultiplier']['x'])+'px',_0x5aa447=Math['floor'](_0x5aa447*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x579217,{
'float':'left','position':'absolute','left':_0x2fc723,'top':_0x18de29,'width':_0x193c12,'height':_0x5aa447,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x30b328]['font-size']&&ig['domHandler']['css'](_0x579217,{
'font-size':this['dynamicClickableEntityDivs'][_0x30b328]['font-size']*_0x13baa8+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x812793=!0x1,_0x812793=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x6780ea=this['domHandler']['getElementById']('#orientate'),_0x48ec8e=this['domHandler']['getElementById']('#game');
_0x812793?(this['domHandler']['show'](_0x6780ea),this['domHandler']['hide'](_0x48ec8e),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x48ec8e),this['domHandler']['hide'](_0x6780ea),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x38ca7f in this['adsToResize']){
var _0x20598d=ig['domHandler']['getElementById']('#'+_0x38ca7f),_0x47dde7=ig['domHandler']['getElementById']('#'+_0x38ca7f+'-Box'),_0x5a068d=(window['innerWidth']-this['adsToResize'][_0x38ca7f]['box-width'])/0x2+'px',_0x59aaac=(window['innerHeight']-this['adsToResize'][_0x38ca7f]['box-height'])/0x2+'px';
_0x20598d&&ig['domHandler']['css'](_0x20598d,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x47dde7&&ig['domHandler']['css'](_0x47dde7,{
'left':_0x5a068d,'top':_0x59aaac
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x195a12){
_0x195a12['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x311b1b){
_0x311b1b['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x2da35c){
_0x2da35c['preventDefault']();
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
document['ontouchmove']=function(_0x7c3769){
window['scrollTo'](0x0,0x1);
_0x7c3769['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x92c3d4=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x355acf='ontouchstart'in document['documentElement'];
if(_0x92c3d4&&_0x355acf){
var _0x5bb33b=_0x92c3d4=!0x1,_0x3ffa6a=0x0,_0x18cb6b=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x92c3d4=!0x0);

}catch(_0x3f2212){

}try{
if(_0x92c3d4)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x11ebc1){

}_0x92c3d4=document['head']||document['body'];
_0x355acf=document['createElement']('style');
_0x355acf['type']='text/css';
_0x355acf['styleSheet']?_0x355acf['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x355acf['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x92c3d4['appendChild'](_0x355acf);
try{
addEventListener('test',null,{
get 'passive'(){
_0x5bb33b=!0x0;

}
});

}catch(_0x2c8255){

}document['addEventListener']('touchstart',function(_0x412e2a){
0x1===_0x412e2a['touches']['length']&&(_0x3ffa6a=_0x412e2a['touches'][0x0]['clientY'],_0x18cb6b=0x0===window['pageYOffset']);

},!!_0x5bb33b&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0xa9766a){
var _0x2e90c0;
if(_0x2e90c0=_0x18cb6b){
_0x18cb6b=!0x1;
_0x2e90c0=_0xa9766a['touches'][0x0]['clientY'];
var _0x2e5e22=_0x2e90c0-_0x3ffa6a;
_0x2e90c0=(_0x3ffa6a=_0x2e90c0,0x0<_0x2e5e22);

}if(_0x2e90c0)return _0xa9766a['preventDefault']();

},!!_0x5bb33b&&{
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
},'run':function(_0x25cdb2,_0x40f2e0){
if(this['apiAvailable'][_0x25cdb2])this['apiAvailable'][_0x25cdb2](_0x40f2e0);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x102c63){
this['debug']&&console['log']('play\x20sound\x20',_0x102c63);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x106458){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x106458?this['stayMuteFlag']=!0x0:_0x106458&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x3eabed){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x3eabed?this['stayMuteFlag']=!0x1:_0x3eabed&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x5a9335,_0x130022){
this['parent'](_0x5a9335,_0x130022);
for(var _0x4fb726 in _0x5a9335)this['soundList'][_0x4fb726]=_0x4fb726,ig['music']['add'](_0x5a9335[_0x4fb726]['path']+'.*',_0x4fb726);
_0x130022&&_0x130022['loop']&&(ig['music']['loop']=_0x130022['loop']);

},'play':function(_0x128a4a){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x128a4a?ig['music']['play'](_0x128a4a):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x44a14a){
console['log']('impactmusic:',_0x44a14a);
ig['music']['volume']=0x0>_0x44a14a?0x0:isNaN(_0x44a14a)?0x1:0x1<_0x44a14a?0x1:_0x44a14a;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x31c3f1){
this['parent'](_0x31c3f1);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x4568f1){
this['parent'](_0x4568f1);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x325653,_0x5444c9){
this['parent'](_0x325653,_0x5444c9);
for(var _0x3414be in _0x325653){
var _0x3b1995=new ig['Sound'](_0x325653[_0x3414be]['path']+'.*');
this['soundList'][_0x3414be]=_0x3b1995;

}
},'play':function(_0x268982){
this['stayMuteFlag']||('object'===typeof _0x268982?(console['log'](_0x268982+'\x20exists'),_0x268982['play']()):'string'===typeof _0x268982&&this['soundList'][_0x268982]['play']());

},'stop':function(_0x3750db){
this['parent'](_0x3750db);
_0x3750db['stop']();

},'volume':function(_0x4fe495){
ig['soundManager']['volume']=0x0>_0x4fe495?0x0:isNaN(_0x4fe495)?0x1:0x1<_0x4fe495?0x1:_0x4fe495;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0xab63a9){
this['parent'](_0xab63a9);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x296500){
this['parent'](_0x296500);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x5738e2,_0x42e79e){
this['parent'](_0x5738e2,_0x42e79e);
for(var _0x1c6672 in _0x5738e2){
var _0x406e11=_0x5738e2[_0x1c6672]['path'],_0x406e11=new Howl({
'src':[_0x406e11+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x406e11+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x1c6672]=_0x406e11;

}
},'play':function(_0x8910a1){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x8910a1?_0x8910a1['play']():'string'===typeof _0x8910a1&&this['soundList'][_0x8910a1]['play']());

},'stop':function(_0x33296e){
this['parent'](_0x33296e);
'object'===typeof _0x33296e?_0x33296e['stop']():'string'===typeof _0x33296e&&this['soundList'][_0x33296e]['stop']();

},'volume':function(_0x45336c){
for(var _0x48d701 in this['soundList']){
if(0x0>_0x45336c){
this['soundList'][_0x48d701]['volume'](0x0);
break;

}isNaN(_0x45336c)?this['soundList'][_0x48d701]['volume'](0x1):0x1<_0x45336c?this['soundList'][_0x48d701]['volume'](0x1):this['soundList'][_0x48d701]['volume'](_0x45336c);

}
},'getVolume':function(){
for(var _0x5b9681 in this['soundList'])return this['soundList'][_0x5b9681]['volume']();

},'mute':function(_0x2590b0){
this['parent'](_0x2590b0);
Howler['mute'](!0x0);

},'unmute':function(_0x283d7c){
this['parent'](_0x283d7c);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x5c6972,_0x1ef806){
this['parent'](_0x5c6972,_0x1ef806);
for(var _0x392e23 in _0x5c6972){
var _0x2d9917=_0x5c6972[_0x392e23]['path'],_0x2d9917=new Howl({
'src':[_0x2d9917+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x2d9917+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x392e23]=_0x2d9917;

}
},'play':function(_0x11e55a){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x11e55a)this['bgmPlaying']=!0x0,_0x11e55a['play']();
else if('string'===typeof _0x11e55a)this['bgmPlaying']=!0x0,this['soundList'][_0x11e55a]['play']();
else for(var _0x283189 in this['soundList']){
this['soundList'][_0x283189]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x411e0f){
this['parent'](_0x411e0f);
if(this['bgmPlaying']){
for(var _0xd610ef in this['soundList'])this['soundList'][_0xd610ef]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x4adc3e){
console['log']('howler',_0x4adc3e);
for(var _0x506ece in this['soundList']){
if(0x0>_0x4adc3e){
this['soundList'][_0x506ece]['volume'](0x0);
break;

}isNaN(_0x4adc3e)?this['soundList'][_0x506ece]['volume'](0x1):0x1<_0x4adc3e?this['soundList'][_0x506ece]['volume'](0x1):this['soundList'][_0x506ece]['volume'](_0x4adc3e);

}
},'getVolume':function(){
for(var _0x5abe0d in this['soundList'])return this['soundList'][_0x5abe0d]['volume']();

},'mute':function(_0x18321e){
this['parent'](_0x18321e);
Howler['mute'](!0x0);

},'unmute':function(_0x2d3b4c){
this['parent'](_0x2d3b4c);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x2ccfef,_0x1f4c52){
this['parent'](_0x2ccfef,_0x1f4c52);
for(var _0x11f7e5 in _0x2ccfef){
this['soundList'][_0x11f7e5]=_0x11f7e5;
var _0x1a49e2=_0x2ccfef[_0x11f7e5]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x1a49e2+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x1a49e2+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x2ccfef[_0x11f7e5]['startMp3'],'end':_0x2ccfef[_0x11f7e5]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x52d080){
console['log']('jukebox:',_0x52d080);
0x0>=_0x52d080?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x52d080)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x52d080?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x52d080);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x4c790c){
this['parent'](_0x4c790c);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x35d191){
this['parent'](_0x35d191);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x54ba5e){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x10dead){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x1d18ef){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x54ba5e));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x54ba5e,this['initWebAudio'](_0x54ba5e));

},'initWebAudio':function(_0x4a692d){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x25ce49='start',_0x3024a1='stop',_0xfd8eb=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0xfd8eb['start']&&(_0x25ce49='noteOn');
this['webaudio']['compatibility']['start']=_0x25ce49;
'function'!==typeof _0xfd8eb['stop']&&(_0x3024a1='noteOff');
this['webaudio']['compatibility']['stop']=_0x3024a1;
for(var _0x1f2432 in _0x4a692d){
this['soundList'][_0x1f2432]=_0x1f2432;
var _0x3024a1=_0x4a692d[_0x1f2432]['path'],_0x25ce49=_0x3024a1+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x2f29b9=_0x3024a1+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x2f29b9=_0x25ce49):(_0x3024a1=navigator['userAgent']['toLowerCase'](),-0x1!=_0x3024a1['indexOf']('safari')&&-0x1>=_0x3024a1['indexOf']('chrome')&&(_0x2f29b9=_0x25ce49),_0x3024a1['indexOf']('win64')&&(_0x2f29b9=_0x25ce49));
var _0xd94b24=new XMLHttpRequest();
_0xd94b24['open']('GET',_0x2f29b9,!0x0);
_0xd94b24['responseType']='arraybuffer';
_0xd94b24['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0xd94b24['response'],function(_0x491c64){
this['webaudio']['buffer']=_0x491c64;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x2f29b9+'\x22.');

});

}['bind'](this);
_0xd94b24['send']();
if(0x4==_0xd94b24['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x2533d3){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x4a692d));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x49f3b4=function(){
var _0x439e0f=webaudio['context'],_0x2f555b=_0x439e0f['createBuffer'](0x1,0x1,0x5622),_0x87ca9c=_0x439e0f['createBufferSource']();
_0x87ca9c['buffer']=_0x2f555b;
_0x87ca9c['connect'](_0x439e0f['destination']);
'undefined'===typeof _0x87ca9c['start']?_0x87ca9c['noteOn'](0x0):_0x87ca9c['start'](0x0);
setTimeout(function(){
(_0x87ca9c['playbackState']===_0x87ca9c['PLAYING_STATE']||_0x87ca9c['playbackState']===_0x87ca9c['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x49f3b4,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x49f3b4,!0x1);

}
},'initHTML5Audio':function(_0x5c536a){
if(this['useHTML5Audio']&&this['audio']){
var _0x283af2=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x283af2['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x283af2['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x283af2['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x283af2['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x283af2['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x283af2['canPlayType']('audio/x-m4a;
')||_0x283af2['canPlayType']('audio/m4a;
')||_0x283af2['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x283af2['canPlayType']('audio/x-mp4;
')||_0x283af2['canPlayType']('audio/mp4;
')||_0x283af2['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x283af2['canPlayType']('audio/webm;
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
for(var _0x29c919 in _0x5c536a){
this['soundList'][_0x29c919]=_0x29c919;
var _0x359afc=_0x5c536a[_0x29c919]['path'],_0x283af2=_0x359afc+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x359afc=_0x359afc+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x35f059=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x35f059=_0x283af2:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x35f059=_0x359afc);
if(_0x35f059){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x35f059=_0x359afc):(_0x5c536a=navigator['userAgent']['toLowerCase'](),-0x1!=_0x5c536a['indexOf']('safari')&&-0x1>=_0x5c536a['indexOf']('chrome')&&(_0x35f059=_0x359afc));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x35f059;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x35f059;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x3d55f7=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x3d55f7,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x3d55f7,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x5e33ec,_0x2c89af){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x2c89af&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x207e4f='start',_0x1f8acb='stop',_0x5a2202=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x5a2202['start']&&(_0x207e4f='noteOn');
this['webaudio']['compatibility']['start']=_0x207e4f;
'function'!==typeof _0x5a2202['stop']&&(_0x1f8acb='noteOff');
this['webaudio']['compatibility']['stop']=_0x1f8acb;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0xf5d5f2){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x5e33ec||isNaN(_0x5e33ec))_0x5e33ec=0x0,this['pausedTime']&&(_0x5e33ec=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x5e33ec,this['webaudio']['buffer']['duration']-_0x5e33ec),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x5e33ec));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x5e33ec);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x43eda8=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x5e33ec)&&(_0x5e33ec=0x0,this['pausedTime']&&(_0x5e33ec=this['pausedTime'])),_0x207e4f=this['_duration']-_0x5e33ec,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x1eab22=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x1eab22;

}this['play']();

}['bind'](this),0x3e8*_0x207e4f+this['playDelay']),0x4===_0x43eda8['readyState']||!_0x43eda8['readyState']&&navigator['isCocoonJS'])_0x43eda8['readyState']=0x4,_0x43eda8['currentTime']=_0x5e33ec,_0x43eda8['muted']=this['muteFlag']||_0x43eda8['muted'],_0x43eda8['volume']=this['_volume'],setTimeout(function(){
_0x43eda8['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x471c7d=function(){
typeof('function'==this['play'])&&(this['play'](),_0x43eda8['removeEventListener']('canplaythrough',_0x471c7d,!0x1));

}['bind'](this);
_0x43eda8['addEventListener']('canplaythrough',_0x471c7d,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x5e53bb=this['audio'];
0x4==_0x5e53bb['readyState']&&(this['pausedTime']=_0x5e53bb['currentTime'],_0x5e53bb['currentTime']=0x0,_0x5e53bb['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x46cd4e){
if(isNaN(_0x46cd4e)||null==_0x46cd4e)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x46cd4e,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x183641){
this['parent'](_0x183641);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x3f6f32){
this['parent'](_0x3f6f32);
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
},'click':{
'path':'media/audio/click'
},'tick':{
'path':'media/audio/tick'
},'bubble':{
'path':'media/audio/shield'
},'jump':{
'path':'media/audio/jump'
},'jetpack':{
'path':'media/audio/boost'
},'hit':{
'path':'media/audio/hit'
},'popup':{
'path':'media/audio/popup'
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

},'muteSFX':function(_0x15481b){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x15481b);

},'muteBGM':function(_0x4d2d53){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x4d2d53);

},'unmuteSFX':function(_0x1b82f7){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x1b82f7);

},'unmuteBGM':function(_0x4d96e5){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x4d96e5);

},'muteAll':function(_0x22564c){
this['muteSFX'](_0x22564c);
this['muteBGM'](_0x22564c);

},'unmuteAll':function(_0x4a2435){
this['unlockWebAudio']();
this['unmuteSFX'](_0x4a2435);
this['unmuteBGM'](_0x4a2435);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x23000d;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x457ec8=this['bgmPlayer']['jukeboxPlayer'];
if(_0x457ec8){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x23000d=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0xa2ce8a=0.1;
ig['ua']['mobile']&&(_0xa2ce8a=0.115,ig['ua']['android']&&(_0xa2ce8a=0.45,_0x23000d&&(_0xa2ce8a=0.3)));
_0x457ec8['settings']['spritemap']['music']&&(_0x23000d=_0x457ec8['settings']['spritemap']['music']['end']-_0xa2ce8a,_0x457ec8['getCurrentTime']()>=_0x23000d&&(_0x23000d=_0x457ec8['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x457ec8['play'](_0x23000d,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0xa2ce8a)):_0x457ec8['setCurrentTime'](_0x23000d)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x23000d=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0xa2ce8a=0.1,ig['ua']['mobile']&&(_0xa2ce8a=0.115,ig['ua']['android']&&(_0xa2ce8a=0.45,_0x23000d&&(_0xa2ce8a=0.3))),_0x457ec8=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x457ec8=0.05),ig['music']['currentTrack']&&(_0x23000d=ig['music']['currentTrack']['duration']-_0xa2ce8a,ig['music']['currentTrack']['currentTime']>=_0x23000d&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x457ec8,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0xa2ce8a)):ig['music']['currentTrack']['currentTime']=_0x457ec8)));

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
var _0x4e04d4=null;
this['browserPrefixes']['forEach'](function(_0x5adf03){
if(this['getHiddenPropertyName'](_0x5adf03)in document)return _0x4e04d4=_0x5adf03;

}['bind'](this));
return _0x4e04d4;

},'getHiddenPropertyName':function(_0x28da91){
return _0x28da91?_0x28da91+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x4bbf1c){
return(_0x4bbf1c?_0x4bbf1c:'')+'visibilitychange';

},'getVisibilityStateName':function(_0xabf6f6){
return _0xabf6f6?_0xabf6f6+'VisibilityState':'visibilityState';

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

},'focus':function(_0x5422c1){
window['focus']&&_0x5422c1&&window['focus']();

},'handleDelayedEvent':function(_0xa6af81){
if(!this['hasView']()||'pause'===_0xa6af81['type']||'pageHide'===_0xa6af81['type']||'blur'===_0xa6af81['type']||'focusout'===_0xa6af81['type']){
if('blur'===_0xa6af81['type']||'focusout'===_0xa6af81['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0xa6af81);

}if('focus'===_0xa6af81['type']||'focusin'===_0xa6af81['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0xa6af81);

},'startDelayedEventHandler':function(_0x273f61){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0xa8b998){
this['handleDelayedEvent'](_0xa8b998);

}['bind'](this,_0x273f61),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x273f61):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x2e7972){
this['handleDelayedEvent'](_0x2e7972);

}['bind'](this,_0x273f61),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x273f61):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x558088){
this['handleDelayedEvent'](_0x558088);

}['bind'](this,_0x273f61),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x273f61);

},'onChange':function(_0x1881bc){
this['startDelayedEventHandler'](_0x1881bc);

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

},'isSet':function(_0xd92c84){
return null!==this['get'](_0xd92c84);

},'initUnset':function(_0x4a5a5e,_0x49008a){
null===this['get'](_0x4a5a5e)&&this['set'](_0x4a5a5e,_0x49008a);

},'get':function(_0x1d425a){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x1d425a));

}catch(_0x584c7f){
return window['localStorage']['getItem'](_0x1d425a);

}
},'getInt':function(_0x5d299d){
return~~this['get'](_0x5d299d);

},'getFloat':function(_0x351188){
return parseFloat(this['get'](_0x351188));

},'getBool':function(_0x59baca){
return!!this['get'](_0x59baca);

},'key':function(_0x189c5b){
return this['isCapable']()?window['localStorage']['key'](_0x189c5b):null;

},'set':function(_0x1df3b0,_0x205fd9){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x1df3b0,JSON['stringify'](_0x205fd9));

}catch(_0x585e9a){
console['log'](_0x585e9a);

}
},'setHighest':function(_0x5a4eb1,_0x582157){
_0x582157>this['getFloat'](_0x5a4eb1)&&this['set'](_0x5a4eb1,_0x582157);

},'remove':function(_0x18d445){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x18d445);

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
for(var _0x38c718 in this['bindings']){
this[_0x38c718]=_0x38c718;
for(var _0x3373c2=0x0;
_0x3373c2<this['bindings'][_0x38c718]['length'];
_0x3373c2++)ig['input']['bind'](this['bindings'][_0x38c718][_0x3373c2],_0x38c718);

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
for(var _0x526572 in this['bindings']){
this[_0x526572]=_0x526572;
for(var _0x4aef2f=0x0;
_0x4aef2f<this['bindings'][_0x526572]['length'];
_0x4aef2f++)ig['input']['bind'](this['bindings'][_0x526572][_0x4aef2f],_0x526572);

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
var _0x3d64b0=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x3d64b0&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x3d64b0;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x3ca040){
return'object'==typeof _0x3ca040?_0x3ca040['pressed']:0x1==_0x3ca040;

},'buttonDown':function(_0x2c7887){
if(_0x2c7887=this['bindings'][_0x2c7887])this['states'][_0x2c7887]=!0x0,this['downLocks'][_0x2c7887]||(this['presses'][_0x2c7887]=!0x0,this['downLocks'][_0x2c7887]=!0x0);

},'buttonUp':function(_0x269727){
if((_0x269727=this['bindings'][_0x269727])&&this['downLocks'][_0x269727]&&!this['upLocks'][_0x269727])this['states'][_0x269727]=!0x1,this['releases'][_0x269727]=!0x0,this['upLocks'][_0x269727]=!0x0;

},'clearPressed':function(){
for(var _0x5a19a9 in this['releases'])this['states'][_0x5a19a9]=!0x1,this['downLocks'][_0x5a19a9]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0xb6e256,_0x762e50){
this['bindings'][_0xb6e256]=_0x762e50;

},'unbind':function(_0x36bae7){
this['releases'][this['bindings'][_0x36bae7]]=!0x0;
this['bindings'][_0x36bae7]=null;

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

},'state':function(_0xd8798f){
return this['states'][_0xd8798f];

},'pressed':function(_0x1d2482){
return this['presses'][_0x1d2482];

},'released':function(_0x31b625){
return this['releases'][_0x31b625];

},'clamp':function(_0x2cad05,_0x5c5976,_0x9139b3){
return _0x2cad05<_0x5c5976?_0x5c5976:_0x2cad05>_0x9139b3?_0x9139b3:_0x2cad05;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0xf95fde in this['bindings']){
for(var _0x1f0d71=!0x1,_0xccc960=0x0;
_0xccc960<this['list']['length'];
_0xccc960++){
var _0x3a31bf=this['list'][_0xccc960];
if(_0x3a31bf&&_0x3a31bf['buttons']&&this['buttonPressed'](_0x3a31bf['buttons'][_0xf95fde])){
_0x1f0d71=!0x0;
break;

}
}_0x1f0d71?this['buttonDown'](_0xf95fde):this['buttonUp'](_0xf95fde);

}for(_0xccc960=0x0;
_0xccc960<this['list']['length'];
_0xccc960++)if((_0x3a31bf=this['list'][_0xccc960])&&_0x3a31bf['axes']){
_0xf95fde=_0x3a31bf['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x1f0d71=_0x3a31bf['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x30ae04=_0x3a31bf['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x3a31bf=_0x3a31bf['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0xf95fde)?0x0:_0xf95fde;
this['leftStick']['y']+=isNaN(_0x1f0d71)?0x0:_0x1f0d71;
this['rightStick']['x']+=isNaN(_0x30ae04)?0x0:_0x30ae04;
this['rightStick']['y']+=isNaN(_0x3a31bf)?0x0:_0x3a31bf;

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
for(var _0x33f8b8 in this['bindings'])for(var _0x1eb69b=0x0;
_0x1eb69b<this['bindings'][_0x33f8b8]['length'];
_0x1eb69b++)ig['gamepadInput']['bind'](this['bindings'][_0x33f8b8][_0x1eb69b],_0x33f8b8);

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
for(var _0x8af20b=[],_0x465262=0x0;
_0x465262<ig['multitouchInput']['touches']['length'];
_0x465262++){
var _0x54785a=ig['multitouchInput']['touches'][_0x465262];
_0x8af20b['push']({
'x':_0x54785a['x'],'y':_0x54785a['y']
});

}return _0x8af20b;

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

},'touchmove':function(_0x367d3f){
if(ig['ua']['touchDevice']){
var _0x59f47e=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x56eba2=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x59f47e=ig['system']['scale']*(_0x59f47e/ ig['system']['realWidth']),_0x56eba2=ig['system']['scale']*(_0x56eba2/ ig['system']['realHeight']);
if(_0x367d3f['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x367d3f['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x246481={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x246481=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x31af8e=0x0;
_0x31af8e<_0x367d3f['touches']['length'];
_0x31af8e++){
var _0x3ab211=_0x367d3f['touches'][_0x31af8e];
_0x3ab211&&this['touches']['push']({
'x':(_0x3ab211['clientX']-_0x246481['left'])/_0x59f47e,'y':(_0x3ab211['clientY']-_0x246481['top'])/_0x56eba2
});

}
}else this['windowMove'](_0x367d3f);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2668a9){

}
},'touchdown':function(_0x1f6266){
var _0x3497e8=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2be475=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x3497e8=ig['system']['scale']*(_0x3497e8/ ig['system']['realWidth']),_0x2be475=ig['system']['scale']*(_0x2be475/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x1f6266);
else if(ig['ua']['touchDevice']&&_0x1f6266['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x1f6266['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x47015c={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x47015c=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x17b2d7=0x0;
_0x17b2d7<_0x1f6266['touches']['length'];
_0x17b2d7++){
var _0x33d071=_0x1f6266['touches'][_0x17b2d7];
_0x33d071&&this['touches']['push']({
'x':(_0x33d071['clientX']-_0x47015c['left'])/_0x3497e8,'y':(_0x33d071['clientY']-_0x47015c['top'])/_0x2be475
});

}
}
},'touchup':function(_0x5718a8){
var _0x5e5e43=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x5e5e43=ig['system']['scale']*(_0x5e5e43/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x5718a8);
else{
this['lastEventUp']=_0x5718a8;
var _0x428e78={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x428e78=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x5718a8=(_0x5718a8['changedTouches'][0x0]['clientX']-_0x428e78['left'])/_0x5e5e43;
for(_0x5e5e43=0x0;
_0x5e5e43<this['touches']['length'];
_0x5e5e43++)this['touches'][_0x5e5e43]['x']>=_0x5718a8-0x28&&this['touches'][_0x5e5e43]['x']<=_0x5718a8+0x28&&this['touches']['splice'](_0x5e5e43,0x1);

}
}ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x10cbee){

}
},'windowKeyDown':function(_0x91b6a5){
var _0x4ae96b=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x155a64=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4ae96b=ig['system']['scale']*(_0x4ae96b/ ig['system']['realWidth']),_0x155a64=ig['system']['scale']*(_0x155a64/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x2df1f5={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2df1f5=ig['system']['canvas']['getBoundingClientRect']());
_0x91b6a5=_0x91b6a5['changedTouches']?_0x91b6a5['changedTouches']:[_0x91b6a5];
for(var _0x3dbfb4=0x0;
_0x3dbfb4<_0x91b6a5['length'];
++_0x3dbfb4){
for(var _0x4e6ea0=_0x91b6a5[_0x3dbfb4],_0x22d307='undefined'!=typeof _0x4e6ea0['identifier']?_0x4e6ea0['identifier']:'undefined'!=typeof _0x4e6ea0['pointerId']?_0x4e6ea0['pointerId']:0x1,_0x5aa010=(_0x4e6ea0['clientX']-_0x2df1f5['left'])/_0x4ae96b,_0x4e6ea0=(_0x4e6ea0['clientY']-_0x2df1f5['top'])/_0x155a64,_0x254cd5=0x0;
_0x254cd5<this['touches']['length'];
++_0x254cd5)this['touches'][_0x254cd5]['identifier']==_0x22d307&&this['touches']['splice'](_0x254cd5,0x1);
this['touches']['push']({
'x':_0x5aa010,'y':_0x4e6ea0,'identifier':_0x22d307
});

}for(_0x4ae96b=0x0;
_0x4ae96b<this['touches']['length'];
_0x4ae96b++);

}
},'windowKeyUp':function(_0x5a6bf4){
_0x5a6bf4='undefined'!=typeof _0x5a6bf4['identifier']?_0x5a6bf4['identifier']:'undefined'!=typeof _0x5a6bf4['pointerId']?_0x5a6bf4['pointerId']:0x1;
for(var _0x1152d8=0x0;
_0x1152d8<this['touches']['length'];
++_0x1152d8)this['touches'][_0x1152d8]['identifier']==_0x5a6bf4&&this['touches']['splice'](_0x1152d8,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5afca4){

}
},'windowMove':function(_0xafee77){
var _0x3714f2=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x577b48=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x3714f2=ig['system']['scale']*(_0x3714f2/ ig['system']['realWidth']),_0x577b48=ig['system']['scale']*(_0x577b48/ ig['system']['realHeight']),_0x55cf31={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x55cf31=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x56c740='undefined'!=typeof _0xafee77['identifier']?_0xafee77['identifier']:'undefined'!=typeof _0xafee77['pointerId']?_0xafee77['pointerId']:0x1,_0x1fa1f4=0x0;
_0x1fa1f4<this['touches']['length'];
++_0x1fa1f4)if(this['touches'][_0x1fa1f4]['identifier']==_0x56c740){
var _0x394d8d=(_0xafee77['clientY']-_0x55cf31['top'])/_0x577b48;
this['touches'][_0x1fa1f4]['x']=(_0xafee77['clientX']-_0x55cf31['left'])/_0x3714f2;
this['touches'][_0x1fa1f4]['y']=_0x394d8d;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x550b39){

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

},'initUnset':function(_0x33ded3,_0x2160fd){
null===this['get'](_0x33ded3)&&this['set'](_0x33ded3,_0x2160fd);

},'set':function(_0x3168fa,_0x29651a){
this['tempData'][_0x3168fa]=JSON['stringify'](_0x29651a);

},'setHighest':function(_0x2c1eef,_0x46be55){
_0x46be55>this['getFloat'](_0x2c1eef)&&this['set'](_0x2c1eef,_0x46be55);

},'get':function(_0x25c56b){
return'undefined'==typeof this['tempData'][_0x25c56b]?null:JSON['parse'](this['tempData'][_0x25c56b]);

},'getInt':function(_0x42270d){
return~~this['get'](_0x42270d);

},'getFloat':function(_0x4bea1e){
return parseFloat(this['get'](_0x4bea1e));

},'getBool':function(_0x3f2b07){
return!!this['get'](_0x3f2b07);

},'isSet':function(_0x295a78){
return null!==this['get'](_0x295a78);

},'remove':function(_0x29e5d7){
delete this['tempData'][_0x29e5d7];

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

}catch(_0x1586a4){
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

},'press':function(_0x1e6adc){
return ig['input']['pressed'](_0x1e6adc)||this['gamepad']&&this['gamepad']['press'](_0x1e6adc)?!0x0:!0x1;

},'held':function(_0x3f9ed7){
return ig['input']['state'](_0x3f9ed7)||this['gamepad']&&this['gamepad']['state'](_0x3f9ed7)?!0x0:!0x1;

},'release':function(_0x267344){
return ig['input']['released'](_0x267344)||this['gamepad']&&this['gamepad']['released'](_0x267344)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x25d190,_0x357696,_0x1d18e5,_0x374989,_0x73b03){
return _0x25d190['x']>_0x357696+_0x374989||_0x25d190['x']<_0x357696||_0x25d190['y']>_0x1d18e5+_0x73b03||_0x25d190['y']<_0x1d18e5?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x424676){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x3d89a2){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x3d89a2):null;

},'storageGet':function(_0x5dad1d){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x5dad1d):null;

},'storageSet':function(_0x2d7a81,_0x49c84f){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x2d7a81,_0x49c84f):null;

},'assert':function(_0x26d492,_0x7ab2b7,_0x330c0c){
if(_0x7ab2b7!==_0x330c0c)throw'actualValue:'+_0x7ab2b7+'\x20not\x20equal\x20to\x20testValue:'+_0x330c0c+'\x20at\x20'+_0x26d492;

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
var _0xfef4f7=this['storage']['get'](this['storageName']);
if(null===_0xfef4f7||'undefined'===typeof _0xfef4f7)_0xfef4f7=this['initData']();
for(var _0x273e4f in _0xfef4f7)this['sessionData'][_0x273e4f]=_0xfef4f7[_0x273e4f];
this['storage']['set'](this['storageName'],_0xfef4f7);

};
ig['Game']['prototype']['saveAll']=function(){
var _0xc11269=this['storage']['get'](this['storageName']),_0x56b963;
for(_0x56b963 in _0xc11269)_0xc11269[_0x56b963]=this['sessionData'][_0x56b963];
this['storage']['set'](this['storageName'],_0xc11269);

};
ig['Game']['prototype']['load']=function(_0x3bdeea){
var _0x22e0e8=this['storage']['get'](this['storageName']);
this['sessionData'][_0x3bdeea]=_0x22e0e8[_0x3bdeea];
return _0x22e0e8[_0x3bdeea];

};
ig['Game']['prototype']['save']=function(_0x259d2c,_0x46f153){
var _0x443717=this['storage']['get'](this['storageName']);
_0x443717[_0x259d2c]=_0x46f153;
this['storage']['set'](this['storageName'],_0x443717);
this['sessionData'][_0x259d2c]=_0x46f153;

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'loaderStatus':0x0,'tapToStartDivId':'tap-to-start','bgImg':new ig['Image']('media/graphics/games/bg-menu-01.png'),'title':new ig['Image']('media/graphics/games/title.png'),'frameFill':new ig['Image']('media/graphics/games/loading-bar.png'),'frameBG':new ig['Image']('media/graphics/games/loading-bar-bg.png'),'tmpScale':0x1,'init':function(_0x5acfcf,_0x3202af){
this['parent'](_0x5acfcf,_0x3202af);
this['ctx']=ig['system']['context'];
ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent']();
this['loaderStatus']=this['_drawStatus']=0x1;
this['draw']();
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
this['loaderStatus']=0x2;
ig['system']['setGame'](MyGame);

}['bind'](this)):(this['loaderStatus']=0x2,ig['system']['setGame'](MyGame));

},'tapToStartDiv':function(_0x191d07){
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

}catch(_0x1be18d){
console['log'](_0x1be18d);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x191d07&&_0x191d07();

});

}
},'drawCheck':0x0,'draw':function(){
this['getScale']();
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
this['drawBg']();
this['ctx']['save']();
var _0x24a993=ig['responsive']['toAnchor'](0x0,0xc8,'center')['y'];
this['ctx']['drawImage'](this['frameBG']['data'],0.5*(ig['system']['width']-this['frameBG']['width']),_0x24a993,this['frameBG']['width'],this['frameBG']['height']);
0x0>=this['_drawStatus']?this['_drawStatus']:0x1<this['_drawStatus']&&(this['_drawStatus']=0x1);
var _0x5024ae=this['_drawStatus']*this['frameFill']['width'],_0x5df7f5=this['frameFill']['height'];
!(0x0>=_0x5024ae)&&!(0x0>=_0x5df7f5)&&(this['ctx']['drawImage'](this['frameFill']['data'],0x0,0x0,_0x5024ae,_0x5df7f5,0.5*(ig['system']['width']-this['frameFill']['width']),_0x24a993+(this['frameBG']['height']-this['frameFill']['height'])/0x2,_0x5024ae,_0x5df7f5),this['ctx']['restore'](),ig['system']['context']['save'](),ig['system']['context']['font']='27px\x20nexabold',ig['system']['context']['fillText']('preload\x20nexabold',-0x64,-0x64),ig['system']['context']['restore']());

},'drawBg':function(){
var _0x270685=this['bgImg']['width'],_0x415759=this['bgImg']['height'];
this['bgImg']['width']<ig['responsive']['width']&&(_0x270685=ig['responsive']['width'],_0x415759=ig['responsive']['width']/this['bgImg']['width']*this['bgImg']['height']);
_0x415759<ig['responsive']['height']&&(_0x270685*=ig['responsive']['height']/_0x415759,_0x415759=ig['responsive']['height']);
this['ctx']['save']();
this['ctx']['drawImage'](this['bgImg']['data'],(ig['responsive']['width']-_0x270685)/0x2,(ig['responsive']['height']-_0x415759)/0x2,_0x270685,_0x415759);
this['ctx']['restore']();
this['ctx']['save']();
this['ctx']['scale'](this['tmpScale'],this['tmpScale']);
_0x270685=ig['responsive']['toAnchor'](0x0,0x0,'center');
this['title']['draw']((_0x270685['x']-this['title']['width']*this['tmpScale']/0x2)/this['tmpScale'],(_0x270685['y']-0x5*this['title']['height']*this['tmpScale'])/this['tmpScale']);
this['ctx']['restore']();

},'getScale':function(){
this['tmpScale']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x5e3797){
for(var _0x251509=0x0;
_0x251509<this['length'];
++_0x251509)if(this[_0x251509]===_0x5e3797)return _0x251509;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x3388cc=[],_0x2ed939=0x0;
_0x2ed939<this['tweens']['length'];
_0x2ed939++)this['tweens'][_0x2ed939]['update'](),this['tweens'][_0x2ed939]['complete']||_0x3388cc['push'](this['tweens'][_0x2ed939]);
this['tweens']=_0x3388cc;

}
};
ig['Entity']['prototype']['tween']=function(_0x34c6d7,_0x252f3c,_0x20fe6d){
_0x34c6d7=new ig['Tween'](this,_0x34c6d7,_0x252f3c,_0x20fe6d);
this['tweens']['push'](_0x34c6d7);
return _0x34c6d7;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x336ce1=0x0;
_0x336ce1<this['tweens']['length'];
_0x336ce1++)this['tweens'][_0x336ce1]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x240d43=0x0;
_0x240d43<this['tweens']['length'];
_0x240d43++)this['tweens'][_0x240d43]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x3d8f1a){
for(var _0x139548=0x0;
_0x139548<this['tweens']['length'];
_0x139548++)this['tweens'][_0x139548]['stop'](_0x3d8f1a);

};
ig['Tween']=function(_0x3abbd4,_0x594825,_0x51e3aa,_0x2f25e8){
var _0x337425={

},_0xa908c1={

},_0x4558be={

},_0x1db2c6=0x0,_0x2ba45c=!0x1,_0x41b86b=!0x1,_0xf75baf=!0x1;
this['duration']=_0x51e3aa;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x2f25e8);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x312f74){
_0xf75baf=_0x312f74;

};
this['initEnd']=function(_0x22195c,_0xf4699a,_0x3be55c){
if('object'!==typeof _0xf4699a[_0x22195c])_0x3be55c[_0x22195c]=_0xf4699a[_0x22195c];
else for(subprop in _0xf4699a[_0x22195c])_0x3be55c[_0x22195c]||(_0x3be55c[_0x22195c]={

}),this['initEnd'](subprop,_0xf4699a[_0x22195c],_0x3be55c[_0x22195c]);

};
this['initStart']=function(_0x3f226c,_0x375cc3,_0x4cd96f,_0x1f95b2){
if('object'!==typeof _0x4cd96f[_0x3f226c])'undefined'!==typeof _0x375cc3[_0x3f226c]&&(_0x1f95b2[_0x3f226c]=_0x4cd96f[_0x3f226c]);
else for(subprop in _0x4cd96f[_0x3f226c])_0x1f95b2[_0x3f226c]||(_0x1f95b2[_0x3f226c]={

}),'undefined'!==typeof _0x375cc3[_0x3f226c]&&this['initStart'](subprop,_0x375cc3[_0x3f226c],_0x4cd96f[_0x3f226c],_0x1f95b2[_0x3f226c]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x1db2c6=0x0;
-0x1==_0x3abbd4['tweens']['indexOf'](this)&&_0x3abbd4['tweens']['push'](this);
_0x41b86b=!0x0;
_0x2ba45c=new ig['Timer']();
for(var _0x427bb1 in _0x594825)this['initEnd'](_0x427bb1,_0x594825,_0xa908c1);
for(_0x427bb1 in _0xa908c1)this['initStart'](_0x427bb1,_0xa908c1,_0x3abbd4,_0x337425),this['initDelta'](_0x427bb1,_0x4558be,_0x3abbd4,_0xa908c1);

};
this['initDelta']=function(_0x19401b,_0x136b7d,_0x458ac5,_0x1a90d0){
if('object'!==typeof _0x1a90d0[_0x19401b])_0x136b7d[_0x19401b]=_0x1a90d0[_0x19401b]-_0x458ac5[_0x19401b];
else for(subprop in _0x1a90d0[_0x19401b])_0x136b7d[_0x19401b]||(_0x136b7d[_0x19401b]={

}),this['initDelta'](subprop,_0x136b7d[_0x19401b],_0x458ac5[_0x19401b],_0x1a90d0[_0x19401b]);

};
this['propUpdate']=function(_0xec1df8,_0x5f2a56,_0x329afc,_0x38fa38,_0x3489cf){
if('object'!==typeof _0x329afc[_0xec1df8])_0x5f2a56[_0xec1df8]='undefined'!=typeof _0x329afc[_0xec1df8]?_0x329afc[_0xec1df8]+_0x38fa38[_0xec1df8]*_0x3489cf:_0x5f2a56[_0xec1df8];
else for(subprop in _0x329afc[_0xec1df8])this['propUpdate'](subprop,_0x5f2a56[_0xec1df8],_0x329afc[_0xec1df8],_0x38fa38[_0xec1df8],_0x3489cf);

};
this['propSet']=function(_0xafe965,_0x3e370e,_0x5a53b8){
if('object'!==typeof _0x3e370e[_0xafe965])_0x5a53b8[_0xafe965]=_0x3e370e[_0xafe965];
else for(subprop in _0x3e370e[_0xafe965])_0x5a53b8[_0xafe965]||(_0x5a53b8[_0xafe965]={

}),this['propSet'](subprop,_0x3e370e[_0xafe965],_0x5a53b8[_0xafe965]);

};
this['update']=function(){
if(!_0x41b86b)return!0x1;
if(this['delay']){
if(_0x2ba45c['delta']()<this['delay'])return;
this['delay']=0x0;
_0x2ba45c['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x4a10c3=(_0x2ba45c['delta']()+_0x1db2c6)/this['duration'],_0x4a10c3=0x1<_0x4a10c3?0x1:_0x4a10c3,_0x2d2a64=this['easing'](_0x4a10c3);
for(property in _0x4558be)this['propUpdate'](property,_0x3abbd4,_0x337425,_0x4558be,_0x2d2a64);
if(0x1<=_0x4a10c3){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0xf75baf&&_0xf75baf['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x337425)this['propSet'](property,_0x337425,_0x3abbd4);
_0x1db2c6=0x0;
_0x2ba45c['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x4a10c3={

};
_0x2d2a64={

};
ig['merge'](_0x4a10c3,_0xa908c1);
ig['merge'](_0x2d2a64,_0x337425);
ig['merge'](_0x337425,_0x4a10c3);
ig['merge'](_0xa908c1,_0x2d2a64);
for(property in _0xa908c1)this['initDelta'](property,_0x4558be,_0x3abbd4,_0xa908c1);
_0x1db2c6=0x0;
_0x2ba45c['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x2ba45c&&_0x2ba45c['delta']&&(_0x1db2c6+=_0x2ba45c['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x2ba45c&&_0x2ba45c['reset']&&_0x2ba45c['reset']();

};
this['stop']=function(_0x2220da){
_0x2220da&&(this['loop']=this['complete']=this['paused']=!0x1,_0x1db2c6+=_0x51e3aa,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x1ebdcf){
return _0x1ebdcf;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x24c902){
return _0x24c902*_0x24c902;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x3a7e63){
return-_0x3a7e63*(_0x3a7e63-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x41c270){
return 0x1>(_0x41c270*=0x2)?0.5*_0x41c270*_0x41c270:-0.5*(--_0x41c270*(_0x41c270-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x4ca20a){
return _0x4ca20a*_0x4ca20a*_0x4ca20a;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x154708){
return--_0x154708*_0x154708*_0x154708+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x43e693){
return 0x1>(_0x43e693*=0x2)?0.5*_0x43e693*_0x43e693*_0x43e693:0.5*((_0x43e693-=0x2)*_0x43e693*_0x43e693+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x31c7af){
return _0x31c7af*_0x31c7af*_0x31c7af*_0x31c7af;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x30b81){
return-(--_0x30b81*_0x30b81*_0x30b81*_0x30b81-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x4b9ad1){
return 0x1>(_0x4b9ad1*=0x2)?0.5*_0x4b9ad1*_0x4b9ad1*_0x4b9ad1*_0x4b9ad1:-0.5*((_0x4b9ad1-=0x2)*_0x4b9ad1*_0x4b9ad1*_0x4b9ad1-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x247c47){
return _0x247c47*_0x247c47*_0x247c47*_0x247c47*_0x247c47;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x140a53){
return(_0x140a53-=0x1)*_0x140a53*_0x140a53*_0x140a53*_0x140a53+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x5e110f){
return 0x1>(_0x5e110f*=0x2)?0.5*_0x5e110f*_0x5e110f*_0x5e110f*_0x5e110f*_0x5e110f:0.5*((_0x5e110f-=0x2)*_0x5e110f*_0x5e110f*_0x5e110f*_0x5e110f+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x403348){
return-Math['cos'](_0x403348*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x41e4b8){
return Math['sin'](_0x41e4b8*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x5011cc){
return-0.5*(Math['cos'](Math['PI']*_0x5011cc)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x528464){
return 0x0==_0x528464?0x0:Math['pow'](0x2,0xa*(_0x528464-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x232e99){
return 0x1==_0x232e99?0x1:-Math['pow'](0x2,-0xa*_0x232e99)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x2fd5f5){
return 0x0==_0x2fd5f5?0x0:0x1==_0x2fd5f5?0x1:0x1>(_0x2fd5f5*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x2fd5f5-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x2fd5f5-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x3917bd){
return-(Math['sqrt'](0x1-_0x3917bd*_0x3917bd)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x1776ab){
return Math['sqrt'](0x1- --_0x1776ab*_0x1776ab);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x1d2469){
return 0x1>(_0x1d2469/=0.5)?-0.5*(Math['sqrt'](0x1-_0x1d2469*_0x1d2469)-0x1):0.5*(Math['sqrt'](0x1-(_0x1d2469-=0x2)*_0x1d2469)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x47df1b){
var _0x530fda,_0x553a86=0.1,_0x134b35=0.4;
if(0x0==_0x47df1b)return 0x0;
if(0x1==_0x47df1b)return 0x1;
_0x134b35||(_0x134b35=0.3);
!_0x553a86||0x1>_0x553a86?(_0x553a86=0x1,_0x530fda=_0x134b35/0x4):_0x530fda=_0x134b35/(0x2*Math['PI'])*Math['asin'](0x1/_0x553a86);
return-(_0x553a86*Math['pow'](0x2,0xa*(_0x47df1b-=0x1))*Math['sin'](0x2*(_0x47df1b-_0x530fda)*Math['PI']/_0x134b35));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x56407b){
var _0x584db7,_0x2706ba=0.1,_0x5a2169=0.4;
if(0x0==_0x56407b)return 0x0;
if(0x1==_0x56407b)return 0x1;
_0x5a2169||(_0x5a2169=0.3);
!_0x2706ba||0x1>_0x2706ba?(_0x2706ba=0x1,_0x584db7=_0x5a2169/0x4):_0x584db7=_0x5a2169/(0x2*Math['PI'])*Math['asin'](0x1/_0x2706ba);
return _0x2706ba*Math['pow'](0x2,-0xa*_0x56407b)*Math['sin'](0x2*(_0x56407b-_0x584db7)*Math['PI']/_0x5a2169)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x2a750a){
var _0x546c54,_0x5b4bf0=0.1,_0x2bbe9c=0.4;
if(0x0==_0x2a750a)return 0x0;
if(0x1==_0x2a750a)return 0x1;
_0x2bbe9c||(_0x2bbe9c=0.3);
!_0x5b4bf0||0x1>_0x5b4bf0?(_0x5b4bf0=0x1,_0x546c54=_0x2bbe9c/0x4):_0x546c54=_0x2bbe9c/(0x2*Math['PI'])*Math['asin'](0x1/_0x5b4bf0);
return 0x1>(_0x2a750a*=0x2)?-0.5*_0x5b4bf0*Math['pow'](0x2,0xa*(_0x2a750a-=0x1))*Math['sin'](0x2*(_0x2a750a-_0x546c54)*Math['PI']/_0x2bbe9c):0.5*_0x5b4bf0*Math['pow'](0x2,-0xa*(_0x2a750a-=0x1))*Math['sin'](0x2*(_0x2a750a-_0x546c54)*Math['PI']/_0x2bbe9c)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x1d9fcc){
return _0x1d9fcc*_0x1d9fcc*(2.70158*_0x1d9fcc-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x25ca05){
return(_0x25ca05-=0x1)*_0x25ca05*(2.70158*_0x25ca05+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x1a6165){
return 0x1>(_0x1a6165*=0x2)?0.5*_0x1a6165*_0x1a6165*(3.5949095*_0x1a6165-2.5949095):0.5*((_0x1a6165-=0x2)*_0x1a6165*(3.5949095*_0x1a6165+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x20cb06){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x20cb06);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x41ca7f){
return(_0x41ca7f/=0x1)<0x1/2.75?7.5625*_0x41ca7f*_0x41ca7f:_0x41ca7f<0x2/2.75?7.5625*(_0x41ca7f-=1.5/2.75)*_0x41ca7f+0.75:_0x41ca7f<2.5/2.75?7.5625*(_0x41ca7f-=2.25/2.75)*_0x41ca7f+0.9375:7.5625*(_0x41ca7f-=2.625/2.75)*_0x41ca7f+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x8affe5){
return 0.5>_0x8affe5?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x8affe5):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x8affe5-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x3447d5,_0x1c1c21){
var _0x1976fc=_0x3447d5['length']-0x1,_0x27a841=_0x1976fc*_0x1c1c21,_0x23d157=Math['floor'](_0x27a841),_0x3dac8c=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x1c1c21?_0x3dac8c(_0x3447d5[0x0],_0x3447d5[0x1],_0x27a841):0x1<_0x1c1c21?_0x3dac8c(_0x3447d5[_0x1976fc],_0x3447d5[_0x1976fc-0x1],_0x1976fc-_0x27a841):_0x3dac8c(_0x3447d5[_0x23d157],_0x3447d5[_0x23d157+0x1>_0x1976fc?_0x1976fc:_0x23d157+0x1],_0x27a841-_0x23d157);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x41ed01){
this['standing']=!0x1;
_0x41ed01['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x41ed01['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x41ed01['collision']['slope']){
var _0x3d6c47=_0x41ed01['collision']['slope'];
if(0x0<this['bounciness']){
var _0x5d2097=this['vel']['x']*_0x3d6c47['nx']+this['vel']['y']*_0x3d6c47['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x3d6c47['nx']*_0x5d2097)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x3d6c47['ny']*_0x5d2097)*this['bounciness'];

}else _0x5d2097=(this['vel']['x']*_0x3d6c47['x']+this['vel']['y']*_0x3d6c47['y'])/(_0x3d6c47['x']*_0x3d6c47['x']+_0x3d6c47['y']*_0x3d6c47['y']),this['vel']['x']=_0x3d6c47['x']*_0x5d2097,this['vel']['y']=_0x3d6c47['y']*_0x5d2097,_0x3d6c47=Math['atan2'](_0x3d6c47['x'],_0x3d6c47['y']),_0x3d6c47>this['slopeStanding']['min']&&_0x3d6c47<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x41ed01['pos']['x'];
this['pos']['y']=_0x41ed01['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0xe1127){
for(var _0x3d5048=0x0;
_0x3d5048<this['length'];
++_0x3d5048)if(this[_0x3d5048]===_0xe1127)return _0x3d5048;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x4f0ded){
this['_tweens']['push'](_0x4f0ded);

},'remove':function(_0x41f724){
_0x41f724=this['_tweens']['indexOf'](_0x41f724);
-0x1!==_0x41f724&&this['_tweens']['splice'](_0x41f724,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x377f68=0x0,_0x1d9817=null;
_0x377f68<this['_tweens']['length'];
)_0x1d9817=this['_tweens'][_0x377f68],_0x1d9817['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x1d9817),_0x1d9817['pause']()),_0x377f68++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x527de4=0x0;
_0x527de4<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x527de4]['resume'](),_0x527de4++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x137275,_0x4cfb32){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x46e4ba=0x0;
for(_0x137275=void 0x0!==_0x137275?_0x137275:ig['game']['tweens']['now']();
_0x46e4ba<this['_tweens']['length'];
)this['_tweens'][_0x46e4ba]['update'](_0x137275)||_0x4cfb32?_0x46e4ba++:this['_tweens']['splice'](_0x46e4ba,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x5e7a13){
this['_object']=_0x5e7a13;

},'to':function(_0x5d70d1,_0x28bb7e){
this['_valuesEnd']=_0x5d70d1;
void 0x0!==_0x28bb7e&&(this['_duration']=_0x28bb7e);
return this;

},'start':function(_0x295d80){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x295d80?_0x295d80:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x3d5dcc in this['_valuesEnd']){
if(this['_valuesEnd'][_0x3d5dcc]instanceof Array){
if(0x0===this['_valuesEnd'][_0x3d5dcc]['length'])continue;
this['_valuesEnd'][_0x3d5dcc]=[this['_object'][_0x3d5dcc]]['concat'](this['_valuesEnd'][_0x3d5dcc]);

}void 0x0!==this['_object'][_0x3d5dcc]&&(this['_valuesStart'][_0x3d5dcc]=this['_object'][_0x3d5dcc],!0x1===this['_valuesStart'][_0x3d5dcc]instanceof Array&&(this['_valuesStart'][_0x3d5dcc]*=0x1),this['_valuesStartRepeat'][_0x3d5dcc]=this['_valuesStart'][_0x3d5dcc]||0x0);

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
var _0x568bda=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x568bda;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x5d31a9=0x0,_0x4a65eb=this['_chainedTweens']['length'];
_0x5d31a9<_0x4a65eb;
_0x5d31a9++)this['_chainedTweens'][_0x5d31a9]['stop']();

},'delay':function(_0x19cf9b){
this['_delayTime']=_0x19cf9b;
return this;

},'repeat':function(_0x4d3c5f){
this['_repeat']=_0x4d3c5f;
return this;

},'repeatDelay':function(_0x178774){
this['_repeatDelayTime']=_0x178774;
return this;

},'yoyo':function(_0x12ebea){
this['_yoyo']=_0x12ebea;
return this;

},'easing':function(_0x2cfcf4){
this['_easingFunction']=_0x2cfcf4;
return this;

},'interpolation':function(_0x427746){
this['_interpolationFunction']=_0x427746;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x3fb000){
this['_onStartCallback']=_0x3fb000;
return this;

},'onUpdate':function(_0x5b664f){
this['_onUpdateCallback']=_0x5b664f;
return this;

},'onComplete':function(_0x347eb4){
this['_onCompleteCallback']=_0x347eb4;
return this;

},'onStop':function(_0x36598c){
this['_onStopCallback']=_0x36598c;
return this;

},'onPause':function(_0x16914f){
this['_onPauseCallback']=_0x16914f;
return this;

},'onResume':function(_0x117d14){
this['_onResumeCallback']=_0x117d14;
return this;

},'update':function(_0x2e8fa4){
var _0x49fcee,_0x4f49c8,_0x3043af;
if(_0x2e8fa4<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x4f49c8=(_0x2e8fa4-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x4f49c8=0x1<_0x4f49c8?0x1:_0x4f49c8;
_0x3043af=this['_easingFunction'](_0x4f49c8);
for(_0x49fcee in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x49fcee]){
var _0x2902c7=this['_valuesStart'][_0x49fcee]||0x0,_0x46c476=this['_valuesEnd'][_0x49fcee];
_0x46c476 instanceof Array?this['_object'][_0x49fcee]=this['_interpolationFunction'](_0x46c476,_0x3043af):('string'===typeof _0x46c476&&(_0x46c476='+'===_0x46c476['charAt'](0x0)||'-'===_0x46c476['charAt'](0x0)?_0x2902c7+parseFloat(_0x46c476):parseFloat(_0x46c476)),'number'===typeof _0x46c476&&(this['_object'][_0x49fcee]=_0x2902c7+(_0x46c476-_0x2902c7)*_0x3043af));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x3043af);
if(0x1===_0x4f49c8)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x49fcee in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x49fcee]&&(this['_valuesStartRepeat'][_0x49fcee]=_valuesStartRepeat[_0x49fcee]+parseFloat(_valuesEnd[_0x49fcee])),this['_yoyo']&&(_0x4f49c8=this['_valuesStartRepeat'][_0x49fcee],this['_valuesStartRepeat'][_0x49fcee]=this['_valuesEnd'][_0x49fcee],this['_valuesEnd'][_0x49fcee]=_0x4f49c8),this['_valuesStart'][_0x49fcee]=this['_valuesStartRepeat'][_0x49fcee];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x2e8fa4+this['_repeatDelayTime']:_0x2e8fa4+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x2e8fa4=0x0;
for(_0x49fcee=this['_chainedTweens']['length'];
_0x2e8fa4<_0x49fcee;
_0x2e8fa4++)this['_chainedTweens'][_0x2e8fa4]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x4182da=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x45fc3b,_0x429617){
var _0x5031f2=_0x45fc3b['length']-0x1,_0x20febd=_0x5031f2*_0x429617,_0x22eb99=Math['floor'](_0x20febd),_0x28629e=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x429617?_0x28629e(_0x45fc3b[0x0],_0x45fc3b[0x1],_0x20febd):0x1<_0x429617?_0x28629e(_0x45fc3b[_0x5031f2],_0x45fc3b[_0x5031f2-0x1],_0x5031f2-_0x20febd):_0x28629e(_0x45fc3b[_0x22eb99],_0x45fc3b[_0x22eb99+0x1>_0x5031f2?_0x5031f2:_0x22eb99+0x1],_0x20febd-_0x22eb99);

},'Bezier':function(_0x4f10a3,_0x37a80e){
for(var _0x4c9f03=0x0,_0x3e073b=_0x4f10a3['length']-0x1,_0x4b896c=Math['pow'],_0x160a66=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x2b9e88=0x0;
_0x2b9e88<=_0x3e073b;
_0x2b9e88++)_0x4c9f03+=_0x4b896c(0x1-_0x37a80e,_0x3e073b-_0x2b9e88)*_0x4b896c(_0x37a80e,_0x2b9e88)*_0x4f10a3[_0x2b9e88]*_0x160a66(_0x3e073b,_0x2b9e88);
return _0x4c9f03;

},'CatmullRom':function(_0xee32d5,_0x396bb7){
var _0x1abcec=_0xee32d5['length']-0x1,_0x219e92=_0x1abcec*_0x396bb7,_0x5404f2=Math['floor'](_0x219e92),_0x4e16ad=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0xee32d5[0x0]===_0xee32d5[_0x1abcec]?(0x0>_0x396bb7&&(_0x5404f2=Math['floor'](_0x219e92=_0x1abcec*(0x1+_0x396bb7))),_0x4e16ad(_0xee32d5[(_0x5404f2-0x1+_0x1abcec)%_0x1abcec],_0xee32d5[_0x5404f2],_0xee32d5[(_0x5404f2+0x1)%_0x1abcec],_0xee32d5[(_0x5404f2+0x2)%_0x1abcec],_0x219e92-_0x5404f2)):0x0>_0x396bb7?_0xee32d5[0x0]-(_0x4e16ad(_0xee32d5[0x0],_0xee32d5[0x0],_0xee32d5[0x1],_0xee32d5[0x1],-_0x219e92)-_0xee32d5[0x0]):0x1<_0x396bb7?_0xee32d5[_0x1abcec]-(_0x4e16ad(_0xee32d5[_0x1abcec],_0xee32d5[_0x1abcec],_0xee32d5[_0x1abcec-0x1],_0xee32d5[_0x1abcec-0x1],_0x219e92-_0x1abcec)-_0xee32d5[_0x1abcec]):_0x4e16ad(_0xee32d5[_0x5404f2?_0x5404f2-0x1:0x0],_0xee32d5[_0x5404f2],_0xee32d5[_0x1abcec<_0x5404f2+0x1?_0x1abcec:_0x5404f2+0x1],_0xee32d5[_0x1abcec<_0x5404f2+0x2?_0x1abcec:_0x5404f2+0x2],_0x219e92-_0x5404f2);

},'Utils':{
'Linear':function(_0x2e0101,_0x247dc5,_0x194d60){
return(_0x247dc5-_0x2e0101)*_0x194d60+_0x2e0101;

},'Bernstein':function(_0x303fd2,_0x54b230){
var _0x4d5f08=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x4d5f08(_0x303fd2)/_0x4d5f08(_0x54b230)/_0x4d5f08(_0x303fd2-_0x54b230);

},'Factorial':function(_0x4ae18f){
var _0x1a200f=0x1;
if(_0x4182da[_0x4ae18f])return _0x4182da[_0x4ae18f];
for(var _0x3a0596=_0x4ae18f;
0x1<_0x3a0596;
_0x3a0596--)_0x1a200f*=_0x3a0596;
return _0x4182da[_0x4ae18f]=_0x1a200f;

},'CatmullRom':function(_0x5b9f85,_0x57599c,_0x520536,_0x43aa68,_0x196290){
_0x5b9f85=0.5*(_0x520536-_0x5b9f85);
_0x43aa68=0.5*(_0x43aa68-_0x57599c);
var _0x2328bf=_0x196290*_0x196290;
return(0x2*_0x57599c-0x2*_0x520536+_0x5b9f85+_0x43aa68)*_0x196290*_0x2328bf+(-0x3*_0x57599c+0x3*_0x520536-0x2*_0x5b9f85-_0x43aa68)*_0x2328bf+_0x5b9f85*_0x196290+_0x57599c;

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

}var _0x439b82=getQueryVariable('webview');
if(_0x439b82)switch(_0x439b82){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x439b82=getQueryVariable('debug'))switch(_0x439b82){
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
'init':function(_0x2fb580,_0x28af9a){
this['game']=_0x2fb580;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x28af9a);

},'loadLevel':function(_0xb60f20){
for(var _0x4436f2 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x83bce6=ig['domHandler']['getElementById']('#'+_0x4436f2);
ig['domHandler']['hide'](_0x83bce6);

}this['currentLevel']=_0xb60f20;
this['game']['loadLevel'](this['levels'][_0xb60f20]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x554e23){
this['currentLevel']=_0x554e23;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x554e23]);
return!0x0;

},'append':function(_0x2cad42){
newLevels=[];
return'object'===typeof _0x2cad42?(_0x2cad42['constructor']===[]['constructor']?newLevels=_0x2cad42:newLevels[0x0]=_0x2cad42,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x2e317c){
var _0x1883b5=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x2e317c&&(_0x1883b5=i);
return 0x0<=_0x1883b5?this['loadLevel'](_0x1883b5):!0x1;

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

},'isSet':function(_0x5b2cec){
return null!==this['get'](_0x5b2cec);

},'initUnset':function(_0x33652a,_0x46f158){
null===this['get'](_0x33652a)&&this['set'](_0x33652a,_0x46f158);

},'get':function(_0x221726){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x221726));

}catch(_0x5bfc7f){
return window['localStorage']['getItem'](_0x221726);

}
},'getInt':function(_0x293cc5){
return~~this['get'](_0x293cc5);

},'getFloat':function(_0x412db4){
return parseFloat(this['get'](_0x412db4));

},'getBool':function(_0x16a97a){
return!!this['get'](_0x16a97a);

},'key':function(_0x2218b6){
return this['isCapable']()?window['localStorage']['key'](_0x2218b6):null;

},'set':function(_0xbc1f63,_0x1b03b7){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0xbc1f63,JSON['stringify'](_0x1b03b7));

}catch(_0x539a49){
console['log'](_0x539a49);

}
},'setHighest':function(_0x38e30d,_0x13cd2e){
_0x13cd2e>this['getFloat'](_0x38e30d)&&this['set'](_0x38e30d,_0x13cd2e);

},'remove':function(_0x318263){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x318263);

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

}catch(_0x4ce2d8){

}
},'requestFullscreen':function(){
var _0x1c1cee=document['documentElement'];
_0x1c1cee['requestFullscreen']?_0x1c1cee['requestFullscreen']():_0x1c1cee['webkitRequestFullscreen']?_0x1c1cee['webkitRequestFullscreen']():_0x1c1cee['mozRequestFullScreen']?_0x1c1cee['mozRequestFullScreen']():_0x1c1cee['msRequestFullscreen']?_0x1c1cee['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0xc9f981){
var _0x5d2c35=ig['Fullscreen']['divs'],_0x445413;
for(_0x445413 in _0x5d2c35)_0x5d2c35=ig['domHandler']['getElementById']('#'+_0x445413),ig['domHandler']['hide'](_0x5d2c35);
return this['parent'](_0xc9f981);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x38c470=ig['Fullscreen']['divs'],_0x1cff23;
for(_0x1cff23 in _0x38c470){
var _0x35f182=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x4b6d84=ig['domHandler']['getElementById']('#'+_0x1cff23),_0x4e3815=_0x38c470[_0x1cff23]['entity_pos_x'],_0x33becc=_0x38c470[_0x1cff23]['entity_pos_y'],_0x590512=_0x38c470[_0x1cff23]['width'],_0x307911=_0x38c470[_0x1cff23]['height'],_0x9e8c72=ig['domHandler']['getElementById']('#canvas'),_0x55d6ae=ig['domHandler']['getOffsets'](_0x9e8c72);
ig['ua']['mobile']?(_0x9e8c72=_0x55d6ae['left'],_0x55d6ae=_0x55d6ae['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x4e3815=Math['floor'](_0x9e8c72+_0x4e3815*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x33becc=Math['floor'](_0x55d6ae+_0x33becc*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x590512=Math['floor'](_0x590512*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x307911=Math['floor'](_0x307911*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x4e3815=Math['floor'](_0x4e3815*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x33becc=Math['floor'](_0x33becc*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x590512=Math['floor'](_0x590512*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x307911=Math['floor'](_0x307911*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x9e8c72=_0x55d6ae['left'],_0x55d6ae=_0x55d6ae['top'],_0x4e3815=Math['floor'](_0x9e8c72+_0x4e3815*_0x35f182)+'px',_0x33becc=Math['floor'](_0x55d6ae+_0x33becc*_0x35f182)+'px',_0x590512=Math['floor'](_0x590512*_0x35f182)+'px',_0x307911=Math['floor'](_0x307911*_0x35f182)+'px');
ig['domHandler']['css'](_0x4b6d84,{
'float':'left','position':'absolute','left':_0x4e3815,'top':_0x33becc,'width':_0x590512,'height':_0x307911,'z-index':0x3
});
_0x38c470[_0x1cff23]['font-size']&&ig['domHandler']['css'](_0x4b6d84,{
'font-size':_0x38c470[_0x1cff23]['font-size']*_0x35f182+'px'
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x3f43ca,_0x1d74a0,_0x47e545){
this['parent'](_0x3f43ca,_0x1d74a0,_0x47e545);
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
var _0x4ad409=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x4ad409?(ig['domHandler']['show'](_0x4ad409),ig['domHandler']['attr'](_0x4ad409,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x76955e,_0x20f005){
_0x76955e=this['pos']['x'];
_0x20f005=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0x76955e&&this['prevPos']['y']===_0x20f005)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x76955e,this['prevPos']['y']=_0x20f005);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x280064=this['identifier'],_0x23e045=this['invisImagePath'],_0xc3ad53=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0xc3ad53,'id',_0x280064);
ig['domHandler']['attr'](_0xc3ad53,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x13a889=ig['domHandler']['create']('a'),_0x5b351e=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x5b351e,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x5b351e,'src',_0x23e045);
_0x23e045=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x4460e6=ig['domHandler']['getElementById']('#canvas'),_0x4460e6=ig['domHandler']['getOffsets'](_0x4460e6),_0x4bd7be=_0x4460e6['left'],_0x124da6=_0x4460e6['top'];
console['log'](_0x4460e6['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x4460e6=Math['floor'](_0x4bd7be+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x124da6=Math['floor'](_0x124da6+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x4bd7be=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x23e045=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x4460e6=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x124da6=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4bd7be=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x23e045=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x4460e6=ig['domHandler']['getElementById']('#canvas'),_0x4460e6=ig['domHandler']['getOffsets'](_0x4460e6),_0x4bd7be=_0x4460e6['left'],_0x124da6=_0x4460e6['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x4460e6=Math['floor'](_0x4bd7be+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x124da6=Math['floor'](_0x124da6+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4bd7be=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x23e045=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x4460e6=Math['floor'](_0x4bd7be+this['pos']['x']*_0x23e045)+'px',_0x124da6=Math['floor'](_0x124da6+this['pos']['y']*_0x23e045)+'px',_0x4bd7be=Math['floor'](this['size']['x']*_0x23e045)+'px',_0x23e045=Math['floor'](this['size']['y']*_0x23e045)+'px');
ig['domHandler']['css'](_0xc3ad53,{
'float':'left','position':'absolute','left':_0x4460e6,'top':_0x124da6,'width':_0x4bd7be,'height':_0x23e045,'z-index':0x3
});
ig['domHandler']['addEvent'](_0xc3ad53,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x13a889,_0x5b351e);
ig['domHandler']['appendChild'](_0xc3ad53,_0x13a889);
ig['domHandler']['appendToBody'](_0xc3ad53);
ig['Fullscreen']['divs'][_0x280064]={

};
ig['Fullscreen']['divs'][_0x280064]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x280064]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x280064]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x280064]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x2ab19d,_0x654cbd,_0xb798a2){
switch(_0xb798a2){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x2ab19d,_0x654cbd);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x2ab19d,_0x654cbd);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x2ab19d,_0x654cbd);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x2ab19d,_0x654cbd);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x2ab19d,_0x654cbd);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x2ab19d,_0x654cbd);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x2ab19d,_0x654cbd);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x2ab19d,_0x654cbd);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x2ab19d,_0x654cbd);
default:return this['toAnchorDefault'](_0x2ab19d,_0x654cbd);

}
},'toAnchorDefault':function(_0x1381b6,_0x5943b8){
return{
'x':_0x1381b6+(this['width']-this['originalWidth'])/0x2,'y':_0x5943b8+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x4b8b35,_0x497eff){
return{
'x':_0x4b8b35+this['halfWidth'],'y':_0x497eff+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x37d84e,_0x178c2e){
return{
'x':_0x37d84e,'y':_0x178c2e+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x1b0374,_0x2b53ec){
return{
'x':_0x1b0374+this['halfWidth'],'y':_0x2b53ec
};

},'toAnchorRightMiddle':function(_0x30d9f8,_0x14d3a1){
return{
'x':_0x30d9f8+this['width'],'y':_0x14d3a1+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x28a688,_0x5deebf){
return{
'x':_0x28a688+this['halfWidth'],'y':_0x5deebf+this['height']
};

},'toAnchorTopLeft':function(_0x2e1a39,_0x326f76){
return{
'x':_0x2e1a39,'y':_0x326f76
};

},'toAnchorBottomLeft':function(_0x4bcb7f,_0x4322f0){
return{
'x':_0x4bcb7f,'y':_0x4322f0+this['height']
};

},'toAnchorTopRight':function(_0x50644f,_0x1283c4){
return{
'x':_0x50644f+this['width'],'y':_0x1283c4
};

},'toAnchorBottomRight':function(_0x1616f6,_0x4096b0){
return{
'x':_0x1616f6+this['width'],'y':_0x4096b0+this['height']
};

},'drawScaledImage':function(_0x48ad90,_0x209137,_0x401dc1,_0x87bcd1,_0x3792e7,_0x1e369f,_0x5c736a){
_0x1e369f||(_0x1e369f=0x0);
_0x5c736a||(_0x5c736a=0x0);
var _0x5b8f18=ig['system']['context'];
_0x5b8f18['save']();
_0x5b8f18['translate'](_0x209137,_0x401dc1);
(0x1!=_0x87bcd1||0x1!=_0x3792e7)&&_0x5b8f18['scale'](_0x87bcd1,_0x3792e7);
_0x48ad90['draw'](-_0x48ad90['width']*_0x1e369f,-_0x48ad90['height']*_0x5c736a);
_0x5b8f18['restore']();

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
var _0x16c99c=window['innerWidth'],_0x3ab9bd=window['innerHeight'],_0x358d7a=_0x16c99c/_0x3ab9bd,_0x5b11da=this['originalResolution']['x']/this['originalResolution']['y'],_0x3ae3c1=0x0,_0x55bc25=0x0;
this['windowSize']=new Vector2(_0x16c99c,_0x3ab9bd);
_0x358d7a<_0x5b11da?(_0x3ae3c1=this['originalResolution']['x'],_0x55bc25=_0x3ae3c1/_0x358d7a,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x55bc25/this['originalResolution']['y']):(_0x55bc25=this['originalResolution']['y'],_0x3ae3c1=_0x55bc25*_0x358d7a,ig['responsive']['scaleX']=_0x3ae3c1/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1);
this['scaleRatioMultiplier']=new Vector2(_0x16c99c/_0x3ae3c1,_0x3ab9bd/_0x55bc25);
this['desktop']['actualResolution']=new Vector2(_0x3ae3c1,_0x55bc25);
this['mobile']['actualResolution']=new Vector2(_0x3ae3c1,_0x55bc25);
this['desktop']['actualSize']=new Vector2(_0x16c99c,_0x3ab9bd);
this['mobile']['actualSize']=new Vector2(_0x16c99c,_0x3ab9bd);
ig['responsive']['width']=_0x3ae3c1;
ig['responsive']['height']=_0x55bc25;
ig['responsive']['halfWidth']=_0x3ae3c1/0x2;
ig['responsive']['halfHeight']=_0x55bc25/0x2;
ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x4bafbf=0x0;
_0x4bafbf<this['coreDivsToResize']['length'];
_0x4bafbf++){
var _0x224c0e=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x4bafbf]),_0x90ea69=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x148b86=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x90ea69&&(_0x90ea69=0x0);
0x0>_0x148b86&&(_0x148b86=0x0);
ig['domHandler']['resizeOffset'](_0x224c0e,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x90ea69,_0x148b86);

}for(var _0x20a4d5 in this['adsToResize'])_0x4bafbf=ig['domHandler']['getElementById']('#'+_0x20a4d5),_0x224c0e=ig['domHandler']['getElementById']('#'+_0x20a4d5+'-Box'),_0x90ea69=(window['innerWidth']-this['adsToResize'][_0x20a4d5]['box-width'])/0x2+'px',_0x148b86=(window['innerHeight']-this['adsToResize'][_0x20a4d5]['box-height'])/0x2+'px',_0x4bafbf&&ig['domHandler']['css'](_0x4bafbf,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x224c0e&&ig['domHandler']['css'](_0x224c0e,{
'left':_0x90ea69,'top':_0x148b86
});
_0x4bafbf=ig['domHandler']['getElementById']('#canvas');
_0x224c0e=ig['domHandler']['getOffsets'](_0x4bafbf);
_0x4bafbf=_0x224c0e['left'];
_0x224c0e=_0x224c0e['top'];
_0x90ea69=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x20a4d5 in this['dynamicClickableEntityDivs'])_0x148b86=ig['domHandler']['getElementById']('#'+_0x20a4d5),ig['domHandler']['css'](_0x148b86,{
'float':'left','position':'absolute','left':Math['floor'](_0x4bafbf+this['dynamicClickableEntityDivs'][_0x20a4d5]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x224c0e+this['dynamicClickableEntityDivs'][_0x20a4d5]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x20a4d5]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x20a4d5]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x20a4d5]['font-size']&&ig['domHandler']['css'](_0x148b86,{
'font-size':this['dynamicClickableEntityDivs'][_0x20a4d5]['font-size']*_0x90ea69+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();
0x1==ig['loader']['loaderStatus']&&(console['log']('redraw\x20loader'),ig['loader']['draw']());
'undefined'!=typeof BABYLON&&this['resizeBabylon']();
ig['game']&&(ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x32c62b=window['innerWidth'],_0x267de4=window['innerHeight'],_0x4324de=_0x32c62b/_0x267de4,_0x49b695=ig['responsive']['originalWidth'],_0x6746c3=ig['responsive']['originalHeight'],_0x1106c0=_0x49b695/_0x6746c3,_0x1e3598=Math['max'](_0x49b695,_0x6746c3);
ig['ua']['mobile']&&(_0x1e3598=0x280);
minSize=Math['min'](_0x49b695,_0x6746c3);
_0x4324de>_0x1106c0?(_0x267de4>_0x6746c3&&(_0x267de4=_0x6746c3),_0x32c62b=Math['floor'](window['innerWidth']/window['innerHeight']*_0x267de4),_0x32c62b>_0x1e3598&&(_0x32c62b=_0x1e3598),_0x267de4=Math['floor'](window['innerHeight']/window['innerWidth']*_0x32c62b)):(_0x32c62b>_0x49b695&&(_0x32c62b=_0x49b695),_0x267de4=Math['floor'](window['innerHeight']/window['innerWidth']*_0x32c62b),_0x267de4>_0x1e3598&&(_0x267de4=_0x1e3598),_0x32c62b=Math['floor'](window['innerWidth']/window['innerHeight']*_0x267de4));
_0x49b695=_0x4324de=0x1;
window['innerWidth']>_0x1e3598&&(_0x4324de=window['innerWidth']/_0x1e3598);
window['innerHeight']>_0x1e3598&&(_0x49b695=window['innerHeight']/_0x1e3598);
wgl['system']['engine']['setSize'](_0x32c62b,_0x267de4);
wgl['system']['engine']['resize']();
wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x4324de,_0x49b695));
ig['gameScene']['zoomFactor']=0x1;
ig['ua']['mobile']&&minSize<_0x1e3598&&(ig['gameScene']['zoomFactor']=_0x1e3598/minSize);
ig['wglW']=_0x32c62b;
ig['wglH']=_0x267de4;
ig['wglInnerW']=window['innerWidth'];
ig['wglInnerH']=window['innerHeight'];
console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
});
ig['Entity']['inject']({
'init':function(_0x5b798d,_0x1bf157,_0x32a561){
this['parent'](_0x5b798d,_0x1bf157,_0x32a561);
this['anchorType']='none';
this['anchoredPositionX']=_0x5b798d;
this['anchoredPositionY']=_0x1bf157;

},'setAnchoredPosition':function(_0x14173b,_0x5312f2,_0x1008f5){
_0x1008f5||(_0x1008f5='default');
this['anchorType']=_0x1008f5;
this['anchoredPositionX']=_0x14173b;
this['anchoredPositionY']=_0x5312f2;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x3c3b82=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x3c3b82['x'];
this['pos']['y']=_0x3c3b82['y'];

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.animation')['requires']('impact.impact')['defines'](function(){
SpriterAnimationLooping={
'NO_LOOPING':0x0,'LOOPING':0x1
};
SpriterAnimation=ig['Class']['extend']({
'id':0x0,'name':null,'length':0x0,'loopType':0x0,'mainLineKeys':[],'timelines':null,'init':function(_0x5a3612,_0x469c51,_0x149d8c,_0x1c71d0){
this['id']=_0x5a3612;
this['name']=_0x469c51;
this['length']=_0x149d8c;
this['loopType']=_0x1c71d0;
this['timelines']=new SpriterIdNameMap();

},'addMainLineKey':function(_0x4e1a86){
this['mainLineKeys']['push'](_0x4e1a86);

},'addTimeline':function(_0x5b692f){
this['timelines']['add'](_0x5b692f,_0x5b692f['id'],_0x5b692f['name']);

},'getTimelineById':function(_0x39795c){
return this['timelines']['getById'](_0x39795c);

},'getTimelineByName':function(_0x39f355){
return this['timelines']['getByName'](_0x39f355);

},'updateCurve':function(){
for(var _0x1dde43=0x0;
_0x1dde43<this['mainLineKeys']['length'];
_0x1dde43++){
var _0x44d41d=this['mainLineKeys'][_0x1dde43];
if(_0x44d41d['curveType']!=ig['SpriterCurveType']['LINEAR']){
for(var _0x433a23=0x0;
_0x433a23<_0x44d41d['boneRefs']['length'];
_0x433a23++){
var _0x1b3ca4=_0x44d41d['boneRefs'][_0x433a23];
this['timelines']['getById'](_0x1b3ca4['timeline'])['keys'][_0x1b3ca4['key']]['setCurve'](_0x44d41d['curveType'],_0x44d41d['c1'],_0x44d41d['c2'],_0x44d41d['c3'],_0x44d41d['c4']);

}for(_0x433a23=0x0;
_0x433a23<_0x44d41d['objectRefs']['length'];
_0x433a23++)_0x1b3ca4=_0x44d41d['objectRefs'][_0x433a23],this['timelines']['getById'](_0x1b3ca4['timeline'])['keys'][_0x1b3ca4['key']]['setCurve'](_0x44d41d['curveType'],_0x44d41d['c1'],_0x44d41d['c2'],_0x44d41d['c3'],_0x44d41d['c4']);

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.timeline-key')['requires']('impact.impact')['defines'](function(){
SpriterTimelineKey=ig['Class']['extend']({
'id':0x0,'time':0x0,'spin':0x0,'curveType':0x0,'c1':0x0,'c2':0x0,'c3':0x0,'c4':0x0,'init':function(_0x375f63,_0x530ec4,_0xb4804c){
this['id']=_0x375f63;
this['time']=_0x530ec4;
this['spin']=_0xb4804c;
this['setCurve'](ig['SpriterCurveType']['LINEAR']);

},'setCurve':function(_0x52a41f,_0x3cfd00,_0x1aa132,_0x16fd18,_0x3981ba){
void 0x0===_0x52a41f&&(_0x52a41f=ig['SpriterCurveType']['LINEAR']);
void 0x0===_0x3cfd00&&(_0x3cfd00=0x0);
void 0x0===_0x1aa132&&(_0x1aa132=0x0);
void 0x0===_0x16fd18&&(_0x16fd18=0x0);
void 0x0===_0x3981ba&&(_0x3981ba=0x0);
this['curveType']=_0x52a41f;
this['c1']=_0x3cfd00;
this['c2']=_0x1aa132;
this['c3']=_0x16fd18;
this['c4']=_0x3981ba;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.spatial-timeline-key')['requires']('plugins.spriter.structure.timeline-key')['defines'](function(){
SpriterSpatialTimelineKey=SpriterTimelineKey['extend']({
'info':null,'init':function(_0xaea456,_0x3b3221,_0x3d99b0){
this['parent'](_0xaea456,_0x3b3221,_0x3d99b0);
this['info']=new SpriterSpatialInfo();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.bone-timeline-key')['requires']('plugins.spriter.structure.spatial-timeline-key')['defines'](function(){
SpriterBoneTimelineKey=SpriterSpatialTimelineKey['extend']({
'init':function(_0x5cf8b4,_0x18f363,_0x2bf206){
this['parent'](_0x5cf8b4,_0x18f363,_0x2bf206);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.curve-type')['requires']('impact.impact')['defines'](function(){
ig['SpriterCurveType']={
'LINEAR':0x0,'INSTANT':0x1,'QUADRATIC':0x2,'CUBIC':0x3
};
ig['SpriterCurveType']['getCurveTypeForName']=function(_0x3c876d){
if('linear'===_0x3c876d)return ig['SpriterCurveType']['LINEAR'];
if('instant'===_0x3c876d)return ig['SpriterCurveType']['INSTANT'];
if('quadratic'===_0x3c876d)return ig['SpriterCurveType']['QUADRATIC'];
if('cubic'===_0x3c876d)return ig['SpriterCurveType']['CUBIC'];
console['warn']('Unknown\x20curve\x20type:\x20'+_0x3c876d);
return ig['SpriterCurveType']['LINEAR'];

};

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.entity')['requires']('impact.impact')['defines'](function(){
SpriterEntity=ig['Class']['extend']({
'id':0x0,'name':'','objectInfos':null,'animations':null,'init':function(_0x183958,_0x37c44b){
this['id']=_0x183958;
this['name']=_0x37c44b;
this['objectInfos']=new SpriterIdNameMap();
this['animations']=new SpriterIdNameMap();

},'addObjectInfo':function(_0x206a9a){
this['objectInfos']['add'](_0x206a9a,_0x206a9a['id'],_0x206a9a['name']);

},'getObjectInfoById':function(_0x12d844){
return this['objectInfos']['getById'](_0x12d844);

},'getObjectInfoByName':function(_0x5ac034){
return this['objectInfos']['getByName'](_0x5ac034);

},'addAnimation':function(_0x11285b){
this['animations']['add'](_0x11285b,_0x11285b['id'],_0x11285b['name']);

},'getAnimationById':function(_0x4ec420){
return this['animations']['getById'](_0x4ec420);

},'getAnimationByName':function(_0x37e8ea){
return this['animations']['getByName'](_0x37e8ea);

},'getAnimationsCount':function(){
return this['animations']['getLength']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.file')['requires']('impact.impact')['defines'](function(){
SpriterFile=ig['Class']['extend']({
'id':0x0,'name':'','anchorX':0x0,'anchorY':0x0,'init':function(_0x237999,_0x358f82,_0x1ad350,_0x1624c4){
this['id']=_0x237999;
this['name']=_0x358f82;
this['anchorX']=_0x1ad350;
this['anchorY']=_0x1624c4;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.folder')['requires']('impact.impact')['defines'](function(){
SpriterFolder=ig['Class']['extend']({
'id':0x0,'name':'','files':null,'init':function(_0x2712a9,_0x42db7f){
this['id']=_0x2712a9;
this['name']=_0x42db7f;
this['files']=new SpriterIdNameMap();

},'addFile':function(_0x3a79d2){
this['files']['add'](_0x3a79d2,_0x3a79d2['id'],_0x3a79d2['name']);

},'getFileById':function(_0x30e5fe){
return this['files']['getById'](_0x30e5fe);

},'getFileByName':function(_0x4776a4){
return this['files']['getByName'](_0x4776a4);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.main-line-key')['requires']('impact.impact')['defines'](function(){
SpriterMainLineKey=ig['Class']['extend']({
'time':0x0,'curveType':0x0,'c1':0x0,'c2':0x0,'c3':0x0,'c4':0x0,'boneRefs':[],'objectRefs':[],'init':function(_0x2246e4){
this['time']=_0x2246e4;
this['setCurve'](ig['SpriterCurveType']['LINEAR']);

},'addBoneRef':function(_0x1f0d4f){
this['boneRefs']['push'](_0x1f0d4f);

},'addObjectRef':function(_0x56af35){
this['objectRefs']['push'](_0x56af35);

},'setCurve':function(_0x5a7d02,_0x251cbe,_0x38845f,_0x53ad10,_0x5db434){
void 0x0===_0x5a7d02&&(_0x5a7d02=ig['SpriterCurveType']['LINEAR']);
void 0x0===_0x251cbe&&(_0x251cbe=0x0);
void 0x0===_0x38845f&&(_0x38845f=0x0);
void 0x0===_0x53ad10&&(_0x53ad10=0x0);
void 0x0===_0x5db434&&(_0x5db434=0x0);
this['curveType']=_0x5a7d02;
this['c1']=_0x251cbe;
this['c2']=_0x38845f;
this['c3']=_0x53ad10;
this['c4']=_0x5db434;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.object-info')['requires']('impact.impact')['defines'](function(){
SpriterObjectInfo=ig['Class']['extend']({
'id':0x0,'type':0x0,'name':'','width':0x0,'height':0x0,'init':function(_0x21c4ee,_0x16385a,_0x3b5d37,_0x5a0af2,_0xdc60ed){
this['id']=_0x21c4ee;
this['type']=_0x3b5d37;
this['name']=_0x16385a;
this['width']=_0x5a0af2;
this['height']=_0xdc60ed;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.object-timeline-key')['requires']('plugins.spriter.structure.spatial-timeline-key')['defines'](function(){
SpriterObjectTimelineKey=SpriterSpatialTimelineKey['extend']({
'folder':0x0,'file':0x0,'init':function(_0x4b6424,_0x211c54,_0x3d14c4){
this['parent'](_0x4b6424,_0x211c54,_0x3d14c4);

},'setFolderAndFile':function(_0x2ffaa5,_0x77699){
this['folder']=_0x2ffaa5;
this['file']=_0x77699;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.object-type')['requires']('impact.impact')['defines'](function(){
SpriterObjectType={
'SPRITE':0x0,'BONE':0x1,'getObjectTypeForName':function(_0x2ef538){
if('sprite'===_0x2ef538)return SpriterObjectType['SPRITE'];
if('bone'===_0x2ef538)return SpriterObjectType['BONE'];

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.ref')['requires']('impact.impact')['defines'](function(){
SpriterRef=ig['Class']['extend']({
'id':0x0,'parentId':0x0,'timeline':0x0,'key':0x0,'z':0x0,'init':function(_0x20d8c1,_0x49c115,_0x4d4f9a,_0x547474,_0x202506){
this['id']=_0x20d8c1;
this['parentId']=_0x49c115;
this['timeline']=_0x4d4f9a;
this['key']=_0x547474;
this['z']=_0x202506;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.spatial-info')['requires']('impact.impact')['defines'](function(){
SpriterSpatialInfo=ig['Class']['extend']({
'x':0x0,'y':0x0,'scaleX':0x1,'scaleY':0x1,'pivotX':0x0,'pivotY':0x0,'alpha':0x1,'angle':0x0
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.timeline')['requires']('impact.impact')['defines'](function(){
SpriterTimeline=ig['Class']['extend']({
'id':0x0,'name':'','type':0x0,'objectRef':0x0,'keys':[],'init':function(_0x4c5838,_0x174dbe,_0x3d6137,_0x2bd452){
this['id']=_0x4c5838;
this['name']=_0x174dbe;
this['type']=_0x3d6137;
this['objectRef']=_0x2bd452;

},'addKey':function(_0x2f524e){
this['keys']['push'](_0x2f524e);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.id-name-map')['requires']('impact.impact')['defines'](function(){
SpriterIdNameMap=ig['Class']['extend']({
'items':[],'itemNames':[],'add':function(_0x273e72,_0xed1e29,_0x3d3c22){
void 0x0===_0xed1e29&&(_0xed1e29=this['items']['length']);
if(void 0x0===_0x3d3c22||null===_0x3d3c22)_0x3d3c22='item_'+_0xed1e29;
this['items'][_0xed1e29]=_0x273e72;
this['itemNames'][_0x3d3c22]=_0xed1e29;

},'getById':function(_0x7d0883){
return this['items'][_0x7d0883];

},'getByName':function(_0x42e85d){
return this['getById'](this['itemNames'][_0x42e85d]);

},'getLength':function(){
return this['items']['length'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.loader')['requires']('impact.impact')['defines'](function(){
SpriterLoader=ig['Class']['extend']({
'spriter':null,'getFileNameWithoutExtension':function(_0x4e8241){
return _0x4e8241['split']('\x5c')['pop']()['split']('/')['pop']()['split']('.')[0x0];

},'getDirectoryPath':function(_0x358075){
_0x358075=_0x358075['split']('\x5c')['pop']()['split']('/');
_0x358075['pop']();
return _0x358075['join']('/')+'/';

},'parseInt':function(_0x30bb57,_0x1827c5,_0x5d9aaf){
void 0x0===_0x5d9aaf&&(_0x5d9aaf=0x0);
_0x30bb57=_0x30bb57['getAttribute'](_0x1827c5);
return null!==_0x30bb57?parseInt(_0x30bb57):_0x5d9aaf;

},'parseFloat':function(_0x44dfa0,_0x577f12,_0x2f9be1){
void 0x0===_0x2f9be1&&(_0x2f9be1=0x0);
_0x44dfa0=_0x44dfa0['getAttribute'](_0x577f12);
return null!==_0x44dfa0?parseFloat(_0x44dfa0):_0x2f9be1;

},'parseString':function(_0x20b43b,_0x1e6b8e,_0x31f48e){
void 0x0===_0x31f48e&&(_0x31f48e='');
_0x20b43b=_0x20b43b['getAttribute'](_0x1e6b8e);
return null!==_0x20b43b?_0x20b43b:_0x31f48e;

},'load':function(_0x103391){
ig['spriterHasPrint']||(ig['spriterHasPrint']=!0x0,console['log']('Spriter\x20plugin\x20version\x201.0.2'));
var _0x4b909c=$['parseXML'](_0x103391['data']);
this['spriter']=new Spriter();
this['spriter']['path']=this['getDirectoryPath'](_0x103391['path']);
_0x103391=_0x4b909c['getElementsByTagName']('folder');
this['loadFolders'](this['spriter'],_0x103391);
_0x4b909c=_0x4b909c['getElementsByTagName']('entity');
this['loadEntities'](this['spriter'],_0x4b909c);
return this['spriter'];

},'loadFolders':function(_0x3e07e3,_0x7ef3b3){
for(var _0x1f2d3b=0x0;
_0x1f2d3b<_0x7ef3b3['length'];
_0x1f2d3b++){
var _0x3908c2=_0x7ef3b3['item'](_0x1f2d3b),_0x1a8826=new SpriterFolder(this['parseInt'](_0x3908c2,'id'),_0x3908c2['getAttribute']('name')),_0x3908c2=_0x3908c2['getElementsByTagName']('file');
this['loadFiles'](_0x1a8826,_0x3908c2);
_0x3e07e3['addFolder'](_0x1a8826);

}
},'loadFiles':function(_0x3aaaa5,_0x38f7f6){
for(var _0x54474e=0x0;
_0x54474e<_0x38f7f6['length'];
_0x54474e++){
var _0x2fbad4=_0x38f7f6[_0x54474e],_0x2fbad4=new SpriterFile(this['parseInt'](_0x2fbad4,'id'),this['getFileNameWithoutExtension'](_0x2fbad4['getAttribute']('name')),this['parseFloat'](_0x2fbad4,'pivot_x'),0x1-this['parseFloat'](_0x2fbad4,'pivot_y'));
_0x3aaaa5['addFile'](_0x2fbad4);
new ig['Image'](this['spriter']['path']+_0x3aaaa5['name']+'/'+_0x2fbad4['name']+'.png');

}
},'loadEntities':function(_0x473635,_0x209057){
for(var _0x3c29e0=0x0;
_0x3c29e0<_0x209057['length'];
_0x3c29e0++){
var _0x390deb=_0x209057['item'](_0x3c29e0),_0xd12266=new SpriterEntity(this['parseInt'](_0x390deb,'id'),_0x390deb['getAttribute']('name')),_0x219117=_0x390deb['getElementsByTagName']('obj_info');
this['loadBones'](_0xd12266,_0x219117);
_0x390deb=_0x390deb['getElementsByTagName']('animation');
this['loadAnimations'](_0xd12266,_0x390deb);
_0x473635['addEntity'](_0xd12266);

}
},'loadBones':function(_0x4e1b27,_0x132342){
for(var _0x1a5ad7=0x0;
_0x1a5ad7<_0x132342['length'];
_0x1a5ad7++){
var _0x22c067=_0x132342['item'](_0x1a5ad7),_0x22c067=new SpriterObjectInfo(_0x1a5ad7,_0x22c067['getAttribute']('name'),SpriterObjectType['getObjectTypeForName'](_0x22c067['getAttribute']('type')),this['parseFloat'](_0x22c067,'w'),this['parseFloat'](_0x22c067,'h'));
_0x4e1b27['addObjectInfo'](_0x22c067);

}
},'loadAnimations':function(_0xf47fad,_0x35a71e){
for(var _0x5dd51f=0x0;
_0x5dd51f<_0x35a71e['length'];
_0x5dd51f++){
var _0x57d32a=_0x35a71e['item'](_0x5dd51f),_0x94bbbd=new SpriterAnimation(this['parseInt'](_0x57d32a,'id'),_0x57d32a['getAttribute']('name'),this['parseFloat'](_0x57d32a,'length'),'true'===this['parseString'](_0x57d32a,'looping','true')?SpriterAnimationLooping['LOOPING']:SpriterAnimationLooping['NO_LOOPING']),_0x198e85=_0x57d32a['getElementsByTagName']('mainline')[0x0]['getElementsByTagName']('key');
this['loadMainLineKeys'](_0x94bbbd,_0x198e85);
_0x57d32a=_0x57d32a['getElementsByTagName']('timeline');
this['loadTimelines'](_0x94bbbd,_0x57d32a);
_0x94bbbd['updateCurve']();
_0xf47fad['addAnimation'](_0x94bbbd);

}
},'loadMainLineKeys':function(_0x3d88d8,_0xdf848){
for(var _0x211221=0x0;
_0x211221<_0xdf848['length'];
_0x211221++){
var _0x3fa07f=_0xdf848['item'](_0x211221),_0x1258f1=new SpriterMainLineKey(this['parseFloat'](_0x3fa07f,'time')),_0x46adbd=this['parseString'](_0x3fa07f,'curve_type','linear');
'linear'!==_0x46adbd&&_0x1258f1['setCurve'](ig['SpriterCurveType']['getCurveTypeForName'](_0x46adbd),this['parseFloat'](_0x3fa07f,'c1',0x0),this['parseFloat'](_0x3fa07f,'c2',0x0),this['parseFloat'](_0x3fa07f,'c3',0x0),this['parseFloat'](_0x3fa07f,'c4',0x0));
for(var _0x46adbd=_0x3fa07f['getElementsByTagName']('bone_ref'),_0x2da800=0x0;
_0x2da800<_0x46adbd['length'];
_0x2da800++)_0x1258f1['addBoneRef'](this['loadRef'](_0x46adbd['item'](_0x2da800)));
_0x3fa07f=_0x3fa07f['getElementsByTagName']('object_ref');
for(_0x46adbd=0x0;
_0x46adbd<_0x3fa07f['length'];
_0x46adbd++)_0x1258f1['addObjectRef'](this['loadRef'](_0x3fa07f['item'](_0x46adbd)));
_0x3d88d8['addMainLineKey'](_0x1258f1);

}
},'loadRef':function(_0x51aa7c){
return new SpriterRef(this['parseInt'](_0x51aa7c,'id'),this['parseInt'](_0x51aa7c,'parent',-0x1),this['parseInt'](_0x51aa7c,'timeline'),this['parseInt'](_0x51aa7c,'key'),this['parseInt'](_0x51aa7c,'z_index'));

},'loadTimelines':function(_0x350f5c,_0x2d30e3){
for(var _0x28af8a=0x0;
_0x28af8a<_0x2d30e3['length'];
_0x28af8a++){
var _0x31c6fa=_0x2d30e3['item'](_0x28af8a),_0x1f60f1=new SpriterTimeline(this['parseInt'](_0x31c6fa,'id'),_0x31c6fa['getAttribute']('name'),'bone'===_0x31c6fa['getAttribute']('object_type')?SpriterObjectType['BONE']:SpriterObjectType['SPRITE'],this['parseInt'](_0x31c6fa,'obj',-0x1)),_0x31c6fa=_0x31c6fa['getElementsByTagName']('key');
this['loadTimelineKeys'](_0x1f60f1,_0x31c6fa);
_0x350f5c['addTimeline'](_0x1f60f1);

}
},'loadTimelineKeys':function(_0x3410f6,_0x5e7931){
for(var _0x5b68d5=0x0;
_0x5b68d5<_0x5e7931['length'];
_0x5b68d5++){
var _0x27ba07=_0x5e7931['item'](_0x5b68d5),_0x32877b=null,_0x4632fc=_0x27ba07['firstElementChild'],_0x3fef74=this['parseInt'](_0x27ba07,'time'),_0x4d8769=this['parseInt'](_0x27ba07,'spin',0x1),_0x18d186=!0x1;
'bone'===_0x4632fc['tagName']?_0x32877b=new SpriterBoneTimelineKey(_0x5b68d5,_0x3fef74,_0x4d8769):'object'===_0x4632fc['tagName']?(_0x32877b=new SpriterObjectTimelineKey(_0x5b68d5,_0x3fef74,_0x4d8769),_0x18d186=!0x0):console['warn']('Unknown\x20key\x20type:\x20'+_0x4632fc['tagName']);
_0x3fef74=this['parseString'](_0x27ba07,'curve_type','linear');
'linear'!==_0x3fef74&&_0x32877b['setCurve'](ig['SpriterCurveType']['getCurveTypeForName'](_0x3fef74),this['parseFloat'](_0x27ba07,'c1',0x0),this['parseFloat'](_0x27ba07,'c2',0x0),this['parseFloat'](_0x27ba07,'c3',0x0),this['parseFloat'](_0x27ba07,'c4',0x0));
_0x27ba07=_0x32877b['info'];
_0x27ba07['x']=this['parseFloat'](_0x4632fc,'x');
_0x27ba07['y']=-this['parseFloat'](_0x4632fc,'y');
_0x27ba07['scaleX']=this['parseFloat'](_0x4632fc,'scale_x',0x1);
_0x27ba07['scaleY']=this['parseFloat'](_0x4632fc,'scale_y',0x1);
_0x27ba07['angle']=0x168-this['parseFloat'](_0x4632fc,'angle');
_0x27ba07['alpha']=this['parseFloat'](_0x4632fc,'a',0x1);
_0x18d186&&(_0x18d186=this['parseInt'](_0x4632fc,'folder'),_0x3fef74=this['parseInt'](_0x4632fc,'file'),_0x32877b['setFolderAndFile'](_0x18d186,_0x3fef74),_0x18d186=this['spriter']['getFolderById'](_0x18d186)['getFileById'](_0x3fef74),_0x27ba07['pivotX']=this['parseFloat'](_0x4632fc,'pivot_x',_0x18d186['anchorX']),_0x27ba07['pivotY']=this['parseFloat'](_0x4632fc,'pivot_y',_0x18d186['anchorY']));
_0x3410f6['addKey'](_0x32877b);

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.scml')['requires']('impact.impact')['defines'](function(){
SpriterScml=ig['Class']['extend']({
'data':null,'spriter':null,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x46482d){
return SpriterScml['cache'][_0x46482d]||null;

},'init':function(_0x193553){
this['path']=_0x193553;
this['load']();

},'load':function(_0x3d9131){
this['loaded']?_0x3d9131&&_0x3d9131(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x3d9131||null,$['ajax'](ig['prefix']+this['path']+ig['nocache'],{
'dataType':'text','success':function(_0xbc0d6c){
this['loaded']=!0x0;
this['data']=_0xbc0d6c;
this['spriter']=new SpriterLoader()['load'](this);
this['loadCallback']&&_0x3d9131(this['path'],!0x0);

}['bind'](this),'error':function(){
this['failed']=!0x0;
this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

}['bind'](this)
})):ig['addResource'](this),SpriterScml['cache'][this['path']]=this);

}
});
SpriterScml['cache']={

};

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.spriter-bone')['requires']('impact.impact')['defines'](function(){
SpriterBone=ig['Class']['extend']({
'UPDATE_X':0x1,'UPDATE_Y':0x2,'UPDATE_SCALE_X':0x4,'UPDATE_SCALE_Y':0x8,'UPDATE_PIVOT_X':0x10,'UPDATE_PIVOT_Y':0x20,'UPDATE_ANGLE':0x40,'UPDATE_ALPHA':0x80,'on':!0x1,'parentId':0x0,'timelineKey':-0x1,'key':null,'timeFrom':0x0,'timeTo':0x0,'from':null,'to':null,'transformed':null,'updateMask':0x0,'init':function(){
this['transformed']=new SpriterSpatialInfo();

},'setOn':function(_0x244056){
this['on']=_0x244056;

},'setKey':function(_0x29f39d,_0x172e9d,_0x4eb29d){
this['timelineKey']=_0x4eb29d;
var _0x3ac1f8=_0x29f39d['getTimelineById'](_0x172e9d)['keys'];
_0x172e9d=_0x3ac1f8[_0x4eb29d];
var _0x3bf4bb=(_0x4eb29d+0x1)%_0x3ac1f8['length'];
0x0===_0x3bf4bb&&_0x29f39d['loopType']===SpriterAnimationLooping['NO_LOOPING']&&(_0x3bf4bb=_0x4eb29d);
_0x4eb29d=_0x3ac1f8[_0x3bf4bb];
this['key']=_0x172e9d;
this['timeFrom']=_0x172e9d['time'];
this['timeTo']=_0x4eb29d['time'];
this['timeTo']<this['timeFrom']&&(this['timeTo']=_0x29f39d['length']);
this['from']=_0x172e9d['info'];
this['to']=_0x4eb29d['info'];
this['updateMask']=0x0;
0.000001<Math['abs'](this['from']['x']-this['to']['x'])&&(this['updateMask']+=this['UPDATE_X']);
0.000001<Math['abs'](this['from']['y']-this['to']['y'])&&(this['updateMask']+=this['UPDATE_Y']);
0.000001<Math['abs'](this['from']['scaleX']-this['to']['scaleX'])&&(this['updateMask']+=this['UPDATE_SCALE_X']);
0.000001<Math['abs'](this['from']['scaleY']-this['to']['scaleY'])&&(this['updateMask']+=this['UPDATE_SCALE_Y']);
0.000001<Math['abs'](this['from']['pivotX']-this['to']['pivotX'])&&(this['updateMask']+=this['UPDATE_PIVOT_X']);
0.000001<Math['abs'](this['from']['pivotY']-this['to']['pivotY'])&&(this['updateMask']+=this['UPDATE_PIVOT_Y']);
0.000001<Math['abs'](this['from']['alpha']-this['to']['alpha'])&&(this['updateMask']+=this['UPDATE_ALPHA']);
0.000001<Math['abs'](this['from']['angle']-this['to']['angle'])&&(this['updateMask']+=this['UPDATE_ANGLE']);
this['transformed']['x']=this['from']['x'];
this['transformed']['y']=this['from']['y'];
this['transformed']['scaleX']=this['from']['scaleX'];
this['transformed']['scaleY']=this['from']['scaleY'];
this['transformed']['pivotX']=this['from']['pivotX'];
this['transformed']['pivotY']=this['from']['pivotY'];
this['transformed']['angle']=this['from']['angle'];
this['transformed']['alpha']=this['from']['alpha'];

},'tween':function(_0x3767d9){
_0x3767d9=0x0<this['updateMask']?this['getTweenTime'](_0x3767d9):0x0;
this['transformed']['x']=0x0<(this['updateMask']&this['UPDATE_X'])?this['linear'](this['from']['x'],this['to']['x'],_0x3767d9):this['from']['x'];
this['transformed']['y']=0x0<(this['updateMask']&this['UPDATE_Y'])?this['linear'](this['from']['y'],this['to']['y'],_0x3767d9):this['from']['y'];
this['transformed']['scaleX']=0x0<(this['updateMask']&this['UPDATE_SCALE_X'])?this['linear'](this['from']['scaleX'],this['to']['scaleX'],_0x3767d9):this['from']['scaleX'];
this['transformed']['scaleY']=0x0<(this['updateMask']&this['UPDATE_SCALE_Y'])?this['linear'](this['from']['scaleY'],this['to']['scaleY'],_0x3767d9):this['from']['scaleY'];
this['transformed']['pivotX']=0x0<(this['updateMask']&this['UPDATE_PIVOT_X'])?this['linear'](this['from']['pivotX'],this['to']['pivotX'],_0x3767d9):this['from']['pivotX'];
this['transformed']['pivotY']=0x0<(this['updateMask']&this['UPDATE_PIVOT_Y'])?this['linear'](this['from']['pivotY'],this['to']['pivotY'],_0x3767d9):this['from']['pivotY'];
this['transformed']['alpha']=0x0<(this['updateMask']&this['UPDATE_ALPHA'])?this['linear'](this['from']['alpha'],this['to']['alpha'],_0x3767d9):this['from']['alpha'];
this['transformed']['angle']=0x0<(this['updateMask']&this['UPDATE_ANGLE'])?this['angleLinear'](this['from']['angle'],this['to']['angle'],this['key']['spin'],_0x3767d9):this['from']['angle'];

},'update':function(_0x3c0551){
this['transformed']['angle']*=this['sign'](_0x3c0551['scaleX'])*this['sign'](_0x3c0551['scaleY']);
this['transformed']['angle']+=_0x3c0551['angle'];
this['transformed']['scaleX']*=_0x3c0551['scaleX'];
this['transformed']['scaleY']*=_0x3c0551['scaleY'];
this['scalePosition'](_0x3c0551['scaleX'],_0x3c0551['scaleY']);
this['rotatePosition'](_0x3c0551['angle']);
this['translatePosition'](_0x3c0551['x'],_0x3c0551['y']);
this['transformed']['alpha']*=_0x3c0551['alpha'];

},'scalePosition':function(_0x880026,_0xbda2f0){
this['transformed']['x']*=_0x880026;
this['transformed']['y']*=_0xbda2f0;

},'rotatePosition':function(_0x5265a4){
var _0x5aef6d=this['transformed']['x'],_0x29326d=this['transformed']['y'];
if(0x0!==_0x5aef6d||0x0!==_0x29326d){
var _0x564a89=_0x5265a4*(Math['PI']/0xb4);
_0x5265a4=Math['cos'](_0x564a89);
_0x564a89=Math['sin'](_0x564a89);
this['transformed']['x']=_0x5aef6d*_0x5265a4-_0x29326d*_0x564a89;
this['transformed']['y']=_0x5aef6d*_0x564a89+_0x29326d*_0x5265a4;

}
},'translatePosition':function(_0x2c50fe,_0x1a96b3){
this['transformed']['x']+=_0x2c50fe;
this['transformed']['y']+=_0x1a96b3;

},'getTweenTime':function(_0x275235){
if(this['key']['curveType']===ig['SpriterCurveType']['INSTANT'])return 0x0;
_0x275235=this['clamp']((_0x275235-this['timeFrom'])/(this['timeTo']-this['timeFrom']),0x0,0x1);
switch(this['key']['curveType']){
case ig['SpriterCurveType']['LINEAR']:return _0x275235;
case ig['SpriterCurveType']['QUADRATIC']:return this['quadratic'](0x0,this['key']['c1'],0x1,_0x275235);
case ig['SpriterCurveType']['CUBIC']:return this['cubic'](0x0,this['key']['c1'],this['key']['c2'],0x1,_0x275235);

}return 0x0;

},'linear':function(_0x351668,_0xa1fb96,_0x5ccf2e){
return(_0xa1fb96-_0x351668)*_0x5ccf2e+_0x351668;

},'quadratic':function(_0x13fe79,_0x44fa1a,_0x262b7c,_0x14e744){
return this['linear'](this['linear'](_0x13fe79,_0x44fa1a,_0x14e744),this['linear'](_0x44fa1a,_0x262b7c,_0x14e744),_0x14e744);

},'cubic':function(_0x43bfad,_0x110678,_0x1ca11f,_0x3d25dd,_0x122e5d){
return this['linear'](this['quadratic'](_0x43bfad,_0x110678,_0x1ca11f,_0x122e5d),this['quadratic'](_0x110678,_0x1ca11f,_0x3d25dd,_0x122e5d),_0x122e5d);

},'angleLinear':function(_0x5b7e16,_0x357e8b,_0x50661c,_0x51a390){
if(0x0===_0x50661c)return _0x5b7e16;
0x0<_0x50661c?_0x357e8b>_0x5b7e16&&(_0x357e8b-=0x168):_0x357e8b<_0x5b7e16&&(_0x357e8b+=0x168);
return this['linear'](_0x5b7e16,_0x357e8b,_0x51a390);

},'sign':function(_0x13d219){
return 0x0>_0x13d219?-0x1:0x0<_0x13d219?0x1:0x0;

},'clamp':function(_0x52aec7,_0xbeb7c8,_0xbc7960){
return _0x52aec7<_0xbeb7c8?_0xbeb7c8:_0xbc7960<_0x52aec7?_0xbc7960:_0x52aec7;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.spriter-display')['requires']('impact.entity')['defines'](function(){
SpriterDisplay=ig['Entity']['extend']({
'scml':null,'spriter':null,'entityName':'','currentAnimationName':'','animation':null,'animationSpeed':0x0,'bones':[],'objects':[],'time':0x0,'nextTime':0x0,'keyIndex':0x0,'root':null,'pause':!0x1,'finished':!0x1,'init':function(_0x51913d,_0x406e9a,_0x17dd88){
this['parent'](_0x51913d,_0x406e9a,_0x17dd88);
null==this['scml']?console['error']('scml\x20is\x20null,\x20please\x20provide\x20one'):(this['spriter']=this['scml']['spriter'],this['entityName']=this['spriter']['getEntityById'](0x0)['name'],this['root']=new SpriterSpatialInfo(),this['setAnimationSpeedPercent'](0x64),this['setAnimationById'](0x0));

},'getAnimationCount':function(){
return this['spriter']['getEntityByName'](this['entityName'])['getAnimationsCount']();

},'setAnimationSpeedPercent':function(_0x56c976){
void 0x0===_0x56c976&&(_0x56c976=0x64);
this['animationSpeed']=_0x56c976/0x64;

},'setAnimationById':function(_0x4008bc,_0x45ff2e){
var _0x350f03=this['spriter']['getEntityByName'](this['entityName'])['getAnimationById'](_0x4008bc);
void 0x0===_0x350f03||null===_0x350f03?console['warn']('Animation\x20'+_0x4008bc+'\x20for\x20entity\x20'+this['entityName']+'\x20does\x20not\x20exist!'):this['setAnimation'](_0x350f03,_0x45ff2e);

},'setAnimationByName':function(_0x15e379,_0x1a6f05){
var _0x1490c1=this['spriter']['getEntityByName'](this['entityName'])['getAnimationByName'](_0x15e379);
void 0x0===_0x1490c1||null===_0x1490c1?console['warn']('Animation\x20'+_0x15e379+'\x20for\x20entity\x20'+this['entityName']+'\x20does\x20not\x20exist!'):this['setAnimation'](_0x1490c1,_0x1a6f05);

},'setAnimation':function(_0x4a4ef6,_0x132ad5){
void 0x0===_0x132ad5&&(_0x132ad5=!0x0);
this['animation']=_0x4a4ef6;
this['finished']=!0x1;
if(_0x132ad5||this['currentAnimationName']!=_0x4a4ef6['name'])this['clearTime'](),this['currentAnimationName']=_0x4a4ef6['name'],this['loadKeys'](0x0,!0x0);

},'clearTime':function(){
this['time']=0x0;
this['keyIndex']=-0x1;

},'getNextMainLineKeyTime':function(){
var _0x14da32=this['animation']['mainLineKeys'],_0x4604c5=(this['keyIndex']+0x1)%_0x14da32['length'];
this['nextTime']=0x0!==_0x4604c5?_0x14da32[_0x4604c5]['time']:this['animation']['length'];

},'setBones':function(_0x78d4eb,_0xc976b9){
void 0x0===_0xc976b9&&(_0xc976b9=!0x1);
for(var _0x726fce=0x0;
_0x726fce<this['bones']['length'];
_0x726fce++)void 0x0!==this['bones'][_0x726fce]&&this['bones'][_0x726fce]['setOn'](!0x1);
for(_0x726fce=0x0;
_0x726fce<_0x78d4eb['length'];
_0x726fce++){
var _0x1d1dc1=_0x78d4eb[_0x726fce];
void 0x0===this['bones'][_0x1d1dc1['id']]&&(this['bones'][_0x1d1dc1['id']]=new SpriterBone());
var _0x5f4e2f=this['bones'][_0x1d1dc1['id']];
_0x5f4e2f['setOn'](!0x0);
_0x5f4e2f['parentId']=_0x1d1dc1['parentId'];
(_0x5f4e2f['timelineKey']!=_0x1d1dc1['key']||_0xc976b9)&&_0x5f4e2f['setKey'](this['animation'],_0x1d1dc1['timeline'],_0x1d1dc1['key']);

}
},'setObjects':function(_0x449c3d,_0x331ddc){
void 0x0===_0x331ddc&&(_0x331ddc=!0x1);
for(var _0x357509=0x0;
_0x357509<this['objects']['length'];
_0x357509++)void 0x0!==this['objects'][_0x357509]&&this['objects'][_0x357509]['setOn'](!0x1);
for(_0x357509=0x0;
_0x357509<_0x449c3d['length'];
_0x357509++){
var _0x43ae9f=_0x449c3d[_0x357509],_0x2d84d9=null;
void 0x0===this['objects'][_0x43ae9f['id']]?(_0x2d84d9=new SpriterObject(this['spriter']),this['objects'][_0x43ae9f['id']]=_0x2d84d9):_0x2d84d9=this['objects'][_0x43ae9f['id']];
_0x2d84d9['setOn'](!0x0);
_0x2d84d9['parentId']=_0x43ae9f['parentId'];
(_0x2d84d9['timelineKey']!=_0x43ae9f['key']||_0x331ddc)&&_0x2d84d9['setKey'](this['animation'],_0x43ae9f['timeline'],_0x43ae9f['key']);

}
},'loadKeys':function(_0x574286,_0x3f895f){
void 0x0===_0x3f895f&&(_0x3f895f=!0x0);
this['setBones'](this['animation']['mainLineKeys'][_0x574286]['boneRefs'],_0x3f895f);
this['setObjects'](this['animation']['mainLineKeys'][_0x574286]['objectRefs'],_0x3f895f);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0xc9d03a=ig['system'],_0x1cc1b0=_0xc9d03a['context'];
_0x1cc1b0['save']();
_0x1cc1b0['translate'](_0xc9d03a['getDrawPos'](this['pos']['x']),_0xc9d03a['getDrawPos'](this['pos']['y']));
this['scale']?(0x1!=this['scale']['x']||0x1!=this['scale']['y'])&&_0x1cc1b0['scale'](this['scale']['x'],this['scale']['y']):(this['scale']={

},this['scale']['x']=0x1,this['scale']['y']=0x1);
this['updateAnimation']();
_0x1cc1b0['restore']();

},'updateAnimation':function(){
if(this['nextTime']<this['animation']['length']||this['animation']['loopType']===SpriterAnimationLooping['LOOPING']){
if(-0x1===this['keyIndex']||this['time']>this['nextTime']){
this['keyIndex']=(this['keyIndex']+0x1)%this['animation']['mainLineKeys']['length'];
if(this['time']>this['animation']['length']){
if(this['animation']['loopType']===SpriterAnimationLooping['NO_LOOPING']){
for(;
0x0!==this['keyIndex'];
)this['getNextMainLineKeyTime'](this['time']),this['loadKeys'](this['keyIndex']),this['updateCharacter'](),this['keyIndex']=(this['keyIndex']+0x1)%this['animation']['mainLineKeys']['length'];
this['finished']=!0x0;
return;

}this['keyIndex']=this['time']=0x0;

}this['getNextMainLineKeyTime'](this['time']);
this['loadKeys'](this['keyIndex']);

}this['updateCharacter']();
!this['pause']&&!this['finished']&&(this['time']+=0x3e8*ig['system']['tick']*this['animationSpeed']);

}else this['time']=this['animation']['length'],this['finished']=!0x0,this['updateCharacter']();

},'updateCharacter':function(){
for(var _0x1c38cd=0x0;
_0x1c38cd<this['bones']['length'];
_0x1c38cd++){
var _0x6461c7=this['bones'][_0x1c38cd];
if(_0x6461c7['on']){
var _0xf96d0=-0x1===_0x6461c7['parentId']?this['root']:this['bones'][_0x6461c7['parentId']]['transformed'];
_0x6461c7['tween'](this['time']);
_0x6461c7['update'](_0xf96d0);

}
}for(_0x1c38cd=0x0;
_0x1c38cd<this['objects']['length'];
_0x1c38cd++)_0x6461c7=this['objects'][_0x1c38cd],_0x6461c7['on']&&(_0xf96d0=-0x1===_0x6461c7['parentId']?this['root']:this['bones'][_0x6461c7['parentId']]['transformed'],_0x6461c7['tween'](this['time']),_0x6461c7['update'](_0xf96d0));

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.spriter-object')['requires']('plugins.spriter.spriter-bone')['defines'](function(){
SpriterObject=SpriterBone['extend']({
'spriter':null,'sprite':null,'image':null,'degToRad':Math['PI']/0xb4,'init':function(_0x438450){
this['parent']();
this['spriter']=_0x438450;

},'setOn':function(_0x44829e){
this['parent'](_0x44829e);

},'setKey':function(_0x126758,_0x2c0906,_0xdc928d){
this['parent'](_0x126758,_0x2c0906,_0xdc928d);
_0x2c0906=this['key'];
_0x126758=this['spriter']['getFolderById'](_0x2c0906['folder']);
_0x2c0906=_0x126758['getFileById'](_0x2c0906['file']);
_0x126758=this['spriter']['path']+_0x126758['name']+'/'+_0x2c0906['name']+'.png';
if(null==this['image']||this['image']['path']!=_0x126758)this['image']=new ig['Image'](_0x126758);

},'update':function(_0x59de17){
this['parent'](_0x59de17);
this['updateSprite']();

},'updateSprite':function(){
var _0x2204c7=this['transformed'],_0x2e8e6a=this['image'];
if(this['on']&&_0x2e8e6a){
var _0x147665=ig['system'],_0x19bc14=_0x147665['context'],_0x1e963d=_0x2e8e6a['width'],_0x437ee3=_0x2e8e6a['height'];
_0x19bc14['save']();
0x1>_0x2204c7['alpha']&&(_0x19bc14['globalAlpha']=_0x2204c7['alpha']);
_0x19bc14['translate'](_0x147665['getDrawPos'](_0x2204c7['x']),_0x147665['getDrawPos'](_0x2204c7['y']));
_0x19bc14['rotate'](_0x2204c7['angle']*this['degToRad']);
_0x19bc14['scale'](_0x2204c7['scaleX'],_0x2204c7['scaleY']);
_0x19bc14['drawImage'](_0x2e8e6a['data'],0x0,0x0,_0x1e963d,_0x437ee3,-_0x1e963d*_0x2204c7['pivotX'],-_0x437ee3*_0x2204c7['pivotY'],_0x1e963d,_0x437ee3);
_0x19bc14['restore']();
0x1>_0x2204c7['alpha']&&(_0x19bc14['globalAlpha']=0x1);

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.spriter')['requires']('impact.impact','plugins.spriter.structure.animation','plugins.spriter.structure.bone-timeline-key','plugins.spriter.structure.curve-type','plugins.spriter.structure.entity','plugins.spriter.structure.file','plugins.spriter.structure.folder','plugins.spriter.structure.main-line-key','plugins.spriter.structure.object-info','plugins.spriter.structure.object-timeline-key','plugins.spriter.structure.object-type','plugins.spriter.structure.ref','plugins.spriter.structure.spatial-info','plugins.spriter.structure.spatial-timeline-key','plugins.spriter.structure.timeline-key','plugins.spriter.structure.timeline','plugins.spriter.id-name-map','plugins.spriter.loader','plugins.spriter.scml','plugins.spriter.spriter-bone','plugins.spriter.spriter-display','plugins.spriter.spriter-object')['defines'](function(){
Spriter=ig['Class']['extend']({
'folders':null,'entities':null,'path':'','init':function(){
this['folders']=new SpriterIdNameMap();
this['entities']=new SpriterIdNameMap();

},'addFolder':function(_0xf21a17){
this['folders']['add'](_0xf21a17,_0xf21a17['id'],_0xf21a17['name']);

},'getFolderById':function(_0x14f1ff){
return this['folders']['getById'](_0x14f1ff);

},'getFolderByName':function(_0x100b88){
return this['folders']['getByName'](_0x100b88);

},'addEntity':function(_0x8db515){
this['entities']['add'](_0x8db515,_0x8db515['id'],_0x8db515['name']);

},'getEntityById':function(_0x8972c8){
return this['entities']['getById'](_0x8972c8);

},'getEntityByName':function(_0x3b2805){
return this['entities']['getByName'](_0x3b2805);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0xbf0f67,_0xaef89e,_0x1e7103,_0x31bb0d){
this['r']=_0xbf0f67||0x0;
this['g']=_0xaef89e||0x0;
this['b']=_0x1e7103||0x0;
this['a']=_0x31bb0d||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x1f10a8=this['r']['toString'](0x10),_0x59e8c3=this['g']['toString'](0x10),_0x179d5a=this['b']['toString'](0x10);
0x2>_0x1f10a8['length'];
)_0x1f10a8='0'+_0x1f10a8;
for(;
0x2>_0x59e8c3['length'];
)_0x59e8c3='0'+_0x59e8c3;
for(;
0x2>_0x179d5a['length'];
)_0x179d5a='0'+_0x179d5a;
return'#'+_0x1f10a8+_0x59e8c3+_0x179d5a;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x52dc2c,_0x4f68db,_0x5b7079){
this['parent'](_0x52dc2c,_0x4f68db,_0x5b7079);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x52dc2c=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x4f68db=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x52dc2c['chain'](_0x4f68db);
_0x52dc2c['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x1e2670){
for(k in dynamicClickableEntityDivs)if(k==_0x1e2670)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x50bb14,_0xa045e2,_0x8a9b27){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x50bb14)?(ig['game']['showOverlay']([_0x50bb14]),$('#'+_0x50bb14)['find']('[href]')['attr']('href',_0xa045e2)):this['createClickableOutboundLayer'](_0x50bb14,_0xa045e2,'media/graphics/misc/invisible.png',_0x8a9b27));

},'createClickableOutboundLayer':function(_0x155ca7,_0x5629b4,_0x34527a,_0x4cd96e){
var _0x241240=ig['$new']('div');
_0x241240['id']=_0x155ca7;
document['body']['appendChild'](_0x241240);
_0x241240=$('#'+_0x241240['id']);
_0x241240['css']('float','left');
_0x241240['css']('position','absolute');
if(ig['ua']['mobile']){
var _0xce57cf=window['innerHeight']/mobileHeight,_0xfe3e82=window['innerWidth']/mobileWidth;
_0x241240['css']('left',this['pos']['x']*_0xfe3e82);
_0x241240['css']('top',this['pos']['y']*_0xce57cf);
_0x241240['css']('width',this['size']['x']*_0xfe3e82);
_0x241240['css']('height',this['size']['y']*_0xce57cf);

}else _0xce57cf=w/0x2-destW/0x2,_0xfe3e82=h/0x2-destH/0x2,console['log'](_0xce57cf,_0xfe3e82),_0x241240['css']('left',_0xce57cf+this['pos']['x']*multiplier),_0x241240['css']('top',_0xfe3e82+this['pos']['y']*multiplier),_0x241240['css']('width',this['size']['x']*multiplier),_0x241240['css']('height',this['size']['y']*multiplier);
_0x4cd96e?_0x241240['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x5629b4+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x34527a+'\x27></a>'):_0x241240['html']('<a\x20href=\x27'+_0x5629b4+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x34527a+'\x27></a>');
dynamicClickableEntityDivs[_0x155ca7]={

};
dynamicClickableEntityDivs[_0x155ca7]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x155ca7]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x155ca7]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x155ca7]['entity_pos_y']=this['pos']['y'];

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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x55e5b8,_0x166529,_0x482ea4){
this['parent'](_0x55e5b8,_0x166529,_0x482ea4);
!ig['global']['wm']&&!isNaN(_0x482ea4['zIndex'])&&(this['zIndex']=_0x482ea4['zIndex']);
_0x55e5b8=Math['floor'](0x100*Math['random']());
_0x166529=Math['floor'](0x100*Math['random']());
_0x482ea4=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x55e5b8+','+_0x482ea4+','+_0x166529+',1)';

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
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x4c29b3){
this['pos']=new Vector2(_0x4c29b3['pos']['x'],_0x4c29b3['pos']['y']);
this['size']=new Vector2(_0x4c29b3['size']['x'],_0x4c29b3['size']['y']);
var _0x87a0f6='more-games',_0x2267fc='www.google.com',_0x4e6b5e=!0x1;
_0x4c29b3['div_layer_name']&&(_0x87a0f6=_0x4c29b3['div_layer_name']);
_0x4c29b3['link']&&(_0x2267fc=_0x4c29b3['link']);
_0x4c29b3['newWindow']&&(_0x4e6b5e=_0x4c29b3['newWindow']);
this['createClickableLayer'](_0x87a0f6,_0x2267fc,_0x4e6b5e);

},'createClickableLayer':function(_0xaa7751,_0x5dc4ca,_0x59f267){
this['identifier']=_0xaa7751;
var _0x5173f8=ig['domHandler']['getElementById']('#'+_0xaa7751);
_0x5173f8?(ig['domHandler']['show'](_0x5173f8),ig['domHandler']['attr'](_0x5173f8,'href',_0x5dc4ca)):this['createClickableOutboundLayer'](_0xaa7751,_0x5dc4ca,this['invisImagePath'],_0x59f267);

},'update':function(_0x4df04a,_0x487afe){
this['pos']['x']===_0x4df04a&&this['pos']['y']===_0x487afe||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'update2':function(_0xcd2f6f,_0x412513,_0x31376a,_0x491e25){
this['pos']['x']==_0xcd2f6f&&this['pos']['y']==_0x412513||(this['pos']['x']=_0xcd2f6f,this['pos']['y']=_0x412513,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=_0x31376a,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=_0x491e25,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=_0xcd2f6f,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=_0x412513,ig['sizeHandler']['resize']());

},'createClickableOutboundLayer':function(_0x2164f7,_0x527e87,_0x1ad6a7,_0xeaed9d){
var _0x38f524=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x38f524,'id',_0x2164f7);
var _0x4c392b=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x38f524,'mousedown',function(_0xeef50f){
_0xeef50f['preventDefault']();

});
_0xeaed9d?(ig['domHandler']['attr'](_0x4c392b,'href',_0x527e87),ig['domHandler']['attr'](_0x4c392b,'target','_blank')):ig['domHandler']['attr'](_0x4c392b,'href',_0x527e87);
_0x527e87=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x527e87,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x527e87,'src',_0x1ad6a7);
_0x1ad6a7=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0xeaed9d=ig['domHandler']['getElementById']('#canvas');
_0xeaed9d=ig['domHandler']['getOffsets'](_0xeaed9d);
var _0xf57f3=_0xeaed9d['left'],_0x368277=_0xeaed9d['top'];
console['log'](_0xeaed9d['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0xeaed9d=Math['floor'](_0xf57f3+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x368277=Math['floor'](_0x368277+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0xf57f3=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1ad6a7=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0xeaed9d=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x368277=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0xf57f3=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1ad6a7=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0xeaed9d=ig['domHandler']['getElementById']('#canvas'),_0xeaed9d=ig['domHandler']['getOffsets'](_0xeaed9d),_0xf57f3=_0xeaed9d['left'],_0x368277=_0xeaed9d['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0xeaed9d=Math['floor'](_0xf57f3+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x368277=Math['floor'](_0x368277+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0xf57f3=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1ad6a7=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0xeaed9d=Math['floor'](_0xf57f3+this['pos']['x']*_0x1ad6a7)+'px',_0x368277=Math['floor'](_0x368277+this['pos']['y']*_0x1ad6a7)+'px',_0xf57f3=Math['floor'](this['size']['x']*_0x1ad6a7)+'px',_0x1ad6a7=Math['floor'](this['size']['y']*_0x1ad6a7)+'px');
ig['domHandler']['css'](_0x38f524,{
'float':'left','position':'absolute','left':_0xeaed9d,'top':_0x368277,'width':_0xf57f3,'height':_0x1ad6a7,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x38f524,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x4c392b,_0x527e87);
ig['domHandler']['appendChild'](_0x38f524,_0x4c392b);
ig['domHandler']['appendToBody'](_0x38f524);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x2164f7]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x2164f7]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x2164f7]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x2164f7]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x2164f7]['entity_pos_y']=this['pos']['y'];
console['log'](ig['sizeHandler']['dynamicClickableEntityDivs'][_0x2164f7]);

},'show':function(){
document['getElementById']('more-games')['style']['visibility']='visible';

},'hide':function(){
document['getElementById']('more-games')['style']['visibility']='hidden';

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x1a1753,_0x22e926,_0x134b48){
this['parent'](_0x1a1753,_0x22e926,_0x134b48);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x134b48&&_0x134b48['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x134b48['div_layer_name']?_0x134b48['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x41487f=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x41487f);

},'hide':function(){
var _0x464e85=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x464e85);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x5262d8,_0x37c8aa,_0x3f6005){
this['parent'](_0x5262d8,_0x37c8aa,_0x3f6005);
if(_0x3f6005)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x5262d8=_0x3f6005['div_layer_name'],console['log']('settings.centralize:',_0x3f6005['centralize']),_0x3f6005['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x5262d8='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x5262d8,'centralize':centralize
});

}catch(_0xb5cbe2){
console['log'](_0xb5cbe2);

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
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x538ed0,_0x2b19f2,_0x34a4d7){
this['parent'](_0x538ed0,_0x2b19f2,_0x34a4d7);
ig['global']['wm']||(this['div_layer_name']=_0x34a4d7['div_layer_name']?_0x34a4d7['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'show':function(){
var _0x2cf53d=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x2cf53d&&ig['domHandler']['show'](_0x2cf53d);

},'hide':function(){
var _0x444b8b=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x444b8b&&ig['domHandler']['hide'](_0x444b8b);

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
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x179e67,_0x2048db,_0x5e6c52){
this['parent'](_0x179e67,_0x2048db,_0x5e6c52);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x5c9bdf){
console['log'](_0x5c9bdf);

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
var _0x41d7df=ig['system']['context'];
_0x41d7df['save']();
var _0x5d690d=ig['system']['width']/0x2,_0x5b159b=ig['system']['height']/0x2;
_0x41d7df['translate'](_0x5d690d,_0x5b159b);
_0x41d7df['rotate'](this['move']*Math['PI']/0xb4);
_0x41d7df['beginPath']();
_0x41d7df['moveTo'](0x0,0x0);
for(var _0x25b517=0x0,_0x3f7845=0x1;
0x30>=_0x3f7845;
_0x3f7845+=0x1)_0x41d7df['lineTo'](0x0+0x320*Math['cos'](0x2*_0x3f7845*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x3f7845*Math['PI']/0x30)),_0x25b517++,0x2==_0x25b517&&(_0x25b517=0x0,_0x41d7df['lineTo'](0x0,0x0));
_0x41d7df['translate'](-_0x5d690d,-_0x5b159b);
_0x5d690d=_0x41d7df['createRadialGradient'](_0x5d690d,_0x5b159b,0x64,_0x5d690d,_0x5b159b,0xfa);
_0x5d690d['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x5d690d['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x41d7df['fillStyle']=_0x5d690d;
_0x41d7df['fill']();
_0x41d7df['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x2ddf9d,_0x51ba94,_0x44f075){
this['parent'](_0x2ddf9d,_0x51ba94,_0x44f075);

},'ready':function(){
!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&(this['initTimer']=new ig['Timer'](0.1));

},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1a9bb5){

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

}catch(_0xcb91f0){
console['log'](_0xcb91f0);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'drawKittyOpening':function(){
var _0x23049e=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x23049e['addColorStop'](0x0,'#ffed94');
_0x23049e['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x23049e;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.games.obstacle')['requires']('impact.entity')['defines'](function(){
EntityObstacle=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'manager':null,'ctx':null,'state':0x0,'image':null,'offX':0x0,'offset':{
'x':0xa,'y':0xa
},'init':function(_0x244d4a,_0x5d27c3,_0x16ccb2){
this['parent'](_0x244d4a,_0x5d27c3,_0x16ccb2);
this['size']['x']=this['image']['width']-0x2*this['offset']['x'];
this['size']['y']=this['image']['height']-0x2*this['offset']['y'];
this['ctx']=ig['system']['context'];
this['zIndex']=this['manager']['zIndex']+0x1;
ig['game']['sortEntitiesDeferred']();
this['maxVel']['y']=this['manager']['targetSpeed'];
this['vel']['y']=this['manager']['speed'];

},'draw':function(){
this['parent']();
this['ctx']['save']();
var _0x1506f7=0x0;
0x1==this['state']?(this['ctx']['translate'](this['size']['x'],0x0),this['ctx']['scale'](-0x1,0x1),this['image']['draw'](-this['pos']['x'],this['pos']['y']-this['offset']['y']),_0x1506f7=this['manager']['rightWall']['getPosX']()-this['size']['x']+-0x1*this['offX']):(this['image']['draw'](this['pos']['x'],this['pos']['y']-this['offset']['y']),_0x1506f7=this['manager']['leftWall']['getPosX']()+this['offX']);
this['pos']['x']=_0x1506f7;
this['ctx']['restore']();
this['pos']['y']>0x3*ig['system']['height']&&(this['manager']['obstacles']['shift'](),this['kill']());

},'setPosition':function(_0x19f904,_0x13fc5f){
this['pos']['x']=_0x19f904+this['offX']*(0x1==this['state']?-0x1:0x1);
this['pos']['y']=_0x13fc5f;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.games.pwr-bubble')['requires']('impact.entity')['defines'](function(){
EntityPwrBubble=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'manager':null,'ctx':null,'image':new ig['Image']('media/graphics/games/bubble.png'),'init':function(_0x22597c,_0x58b6d6,_0x2ecbe4){
this['parent'](_0x22597c,_0x58b6d6,_0x2ecbe4);
this['size']['x']=this['image']['width'];
this['size']['y']=this['image']['height'];
this['ctx']=ig['system']['context'];
this['zIndex']=this['manager']['zIndex']+0x1;
ig['game']['sortEntitiesDeferred']();
this['maxVel']['y']=this['manager']['targetSpeed'];
this['vel']['y']=this['manager']['speed'];

},'draw':function(){
this['parent']();
this['ctx']['save']();
0x1==this['state']?(this['ctx']['translate'](this['size']['x'],0x0),this['ctx']['scale'](-0x1,0x1),this['image']['draw'](-this['pos']['x'],this['pos']['y']),this['pos']['x']=this['manager']['rightWall']['getPosX']()-this['size']['x']):(this['image']['draw'](this['pos']['x'],this['pos']['y']),this['pos']['x']=this['manager']['leftWall']['getPosX']());
this['ctx']['restore']();
this['pos']['y']>ig['system']['height']&&(this['manager']['powerUps']['shift'](),this['kill']());

},'setPosition':function(_0x4e878a,_0x1d93e8){
this['pos']['x']=_0x4e878a;
this['pos']['y']=_0x1d93e8;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.games.pwr-jetpack')['requires']('impact.entity')['defines'](function(){
EntityPwrJetpack=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'manager':null,'ctx':null,'image':new ig['Image']('media/graphics/games/jetpack.png'),'init':function(_0x36ca4d,_0x151ea0,_0x10bbc8){
this['parent'](_0x36ca4d,_0x151ea0,_0x10bbc8);
this['size']['x']=this['image']['width'];
this['size']['y']=this['image']['height'];
this['ctx']=ig['system']['context'];
this['zIndex']=this['manager']['zIndex']+0x1;
ig['game']['sortEntitiesDeferred']();
this['maxVel']['y']=this['manager']['targetSpeed'];
this['vel']['y']=this['manager']['speed'];

},'draw':function(){
this['parent']();
this['ctx']['save']();
0x1==this['state']?(this['ctx']['translate'](this['size']['x'],0x0),this['ctx']['scale'](-0x1,0x1),this['image']['draw'](-this['pos']['x'],this['pos']['y']),this['pos']['x']=this['manager']['rightWall']['getPosX']()-this['size']['x']):(this['image']['draw'](this['pos']['x'],this['pos']['y']),this['pos']['x']=this['manager']['leftWall']['getPosX']());
this['ctx']['restore']();
this['pos']['y']>ig['system']['height']&&(this['manager']['powerUps']['shift'](),this['kill']());

},'setPosition':function(_0x4a3c3e,_0x454e24){
this['pos']['x']=_0x4a3c3e;
this['pos']['y']=_0x454e24;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.entity-pool')['requires']('impact.game')['defines'](function(){
ig['EntityPool']={
'pools':{

},'mixin':{
'staticInstantiate':function(_0x5b7bcb,_0x478d16,_0x36f054){
return ig['EntityPool']['getFromPool'](this['classId'],_0x5b7bcb,_0x478d16,_0x36f054);

},'erase':function(){
ig['EntityPool']['putInPool'](this);

}
},'enableFor':function(_0x2c32b6){
_0x2c32b6['inject'](this['mixin']);

},'getFromPool':function(_0x3cd427,_0xfff2b9,_0x57583f,_0x3923d8){
_0x3cd427=this['pools'][_0x3cd427];
if(!_0x3cd427||!_0x3cd427['length'])return null;
_0x3cd427=_0x3cd427['pop']();
_0x3cd427['reset'](_0xfff2b9,_0x57583f,_0x3923d8);
return _0x3cd427;

},'putInPool':function(_0x491a7b){
this['pools'][_0x491a7b['classId']]?this['pools'][_0x491a7b['classId']]['push'](_0x491a7b):this['pools'][_0x491a7b['classId']]=[_0x491a7b];

},'drainPool':function(_0x2fa11f){
delete this['pools'][_0x2fa11f];

},'drainAllPools':function(){
this['pools']={

};

}
};
ig['Game']['inject']({
'loadLevel':function(_0x3a9775){
ig['EntityPool']['drainAllPools']();
this['parent'](_0x3a9775);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.games.particle')['requires']('impact.entity','impact.entity-pool')['defines'](function(){
EntityParticle=ig['Entity']['extend']({
'controller':null,'angle':0x0,'speed':0x0,'lifeTime':0x0,'radius':0x0,'timer':null,'image':null,'init':function(_0x5efa95,_0x2b7f49,_0x18acb0){
this['parent'](_0x5efa95,_0x2b7f49,_0x18acb0);
this['setup']();

},'reset':function(_0x4f925d,_0x290cc9,_0x3cb0c3){
this['parent'](_0x4f925d,_0x290cc9,_0x3cb0c3);
this['setup']();

},'setup':function(){
this['timer']=new ig['Timer'](this['lifeTime']);
this['vel']['x']=this['speed']*Math['cos'](this['angle']*Math['PI']/0xb4)*ig['game']['tmpScale'];
this['vel']['y']=this['speed']*Math['sin'](this['angle']*Math['PI']/0xb4)*ig['game']['tmpScale'];
this['maxVel']['x']=this['vel']['x'];
this['maxVel']['y']=this['vel']['y'];
this['zIndex']=this['controller']['zIndex'];
ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();
0x0<=this['timer']['delta']()&&this['kill']();

},'draw':function(){
this['parent']();
var _0x189543=ig['system']['context'];
_0x189543['save']();
_0x189543['scale'](ig['game']['tmpScale'],ig['game']['tmpScale']);
_0x189543['drawImage'](this['image']['data'],(this['pos']['x']-this['radius'])/ ig['game']['tmpScale'],(this['pos']['y']-this['radius'])/ ig['game']['tmpScale'],0x2*this['radius'],0x2*this['radius']);
_0x189543['restore']();

},'kill':function(){
this['parent']();
this['controller']['particleDead']();

}
});
ig['EntityPool']['enableFor'](EntityParticle);

});
ig['baked']=!0x0;
ig['module']('game.entities.games.particle-effect')['requires']('impact.entity','game.entities.games.particle')['defines'](function(){
EntityParticleEffect=ig['Entity']['extend']({
'minAngle':0x0,'maxAngle':0x0,'minSpeed':0x0,'maxSpeed':0x0,'minLifeTime':0x0,'maxLifeTime':0x0,'duration':0x0,'minCount':0x0,'maxCount':0x0,'emission':0x0,'minRadius':0x0,'maxRadius':0x0,'colors':[],'loop':!0x1,'timer':null,'particles':0x0,'elapsedTime':0x0,'emissionCount':0x0,'particle':null,'paused':!0x1,'init':function(_0x20accc,_0x3871f2,_0x22dced){
this['parent'](_0x20accc,_0x3871f2,_0x22dced);
this['loop']||(this['timer']=new ig['Timer'](this['duration']));
this['emissionCount']=this['emission']/0x28;
0x1>this['emissionCount']&&(this['emissionCount']=0x1);

},'update':function(){
if(!this['paused']){
this['parent']();
this['elapsedTime']+=ig['system']['tick'];
for(var _0x2c6654=0x0;
_0x2c6654<this['emissionCount'];
_0x2c6654++)if(this['particles']+0x1<=this['maxCount'])this['particles']++,this['createParticle']();
else break;
for(_0x2c6654=0x0;
_0x2c6654<this['minCount']-this['particles'];
_0x2c6654++)this['particles']++,this['createParticle']();
!this['loop']&&0x0<=this['timer']['delta']()&&this['kill']();

}
},'createParticle':function(){
var _0x55d978={

};
_0x55d978['angle']=this['randomIntFromInterval'](this['minAngle'],this['maxAngle']);
_0x55d978['speed']=this['randomIntFromInterval'](this['minSpeed'],this['maxSpeed']);
_0x55d978['lifeTime']=this['randomIntFromInterval'](this['minLifeTime'],this['maxLifeTime']);
_0x55d978['radius']=this['randomIntFromInterval'](this['minRadius'],this['maxRadius']);
_0x55d978['controller']=this;
_0x55d978['image']=this['colors'][Math['floor'](Math['random']()*this['colors']['length'])];
ig['game']['spawnEntity'](EntityParticle,this['pos']['x'],this['pos']['y'],_0x55d978);

},'particleDead':function(){
this['particles']--;

},'randomIntFromInterval':function(_0x363dc3,_0x2c9ae7){
return parseFloat((Math['random']()*(_0x2c9ae7-_0x363dc3)+_0x363dc3)['toFixed'](0x4));

},'pause':function(){
this['paused']=!0x0;
this['timer']['pause']();

},'resume':function(){
this['paused']=!0x1;
this['timer']['unpause']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.games.jetpack')['requires']('impact.entity','game.entities.games.particle-effect')['defines'](function(){
EntityJetpack=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/games/jetpack2.png'),'manager':null,'alpha':0x1,'ctx':null,'blinking':!0x1,'state':0x0,'dust':new ig['Image']('media/graphics/games/dust.png'),'dust1':new ig['Image']('media/graphics/games/dust1.png'),'init':function(_0x576f55,_0x1e396f,_0x279c2d){
this['parent'](_0x576f55,_0x1e396f,_0x279c2d);
this['size']['x']=this['image']['width'];
this['size']['y']=this['image']['height'];
this['zIndex']=this['manager']['zIndex']-0x1;
ig['game']['sortEntitiesDeferred']();
this['ctx']=ig['system']['context'];
this['pos']['x']=-0x1==this['manager']['oldState']?this['manager']['pos']['x']+(this['manager']['size']['x']-this['size']['x'])/0x2-0x7:this['manager']['pos']['x']+(this['manager']['size']['x']-this['size']['x'])/0x2+0x4;
this['pos']['y']=this['manager']['pos']['y']-0xf;
this['createDust']();

},'draw':function(){
this['parent']();
this['falling']||(this['pos']['x']=-0x1==this['manager']['oldState']?this['manager']['pos']['x']+(this['manager']['size']['x']-this['size']['x'])/0x2-0x7:this['manager']['pos']['x']+(this['manager']['size']['x']-this['size']['x'])/0x2+0x4,this['pos']['y']=this['manager']['pos']['y']-0xf);
this['ctx']['save']();
this['ctx']['globalAlpha']=this['alpha'];
this['image']['draw'](this['pos']['x'],this['pos']['y']);
this['ctx']['restore']();
null!=this['particleDust']&&(this['particleDust']['pos']['x']=this['pos']['x']+0xa,this['particleDust']['pos']['y']=this['pos']['y']+this['size']['y']+0xa);
null!=this['particleDust2']&&(this['particleDust2']['pos']['x']=this['pos']['x']+this['size']['x']-0xa,this['particleDust2']['pos']['y']=this['pos']['y']+this['size']['y']+0xa);
this['falling']&&(this['pos']['y']-=this['jumpSpeed']*ig['system']['tick'],this['jumpSpeed']-=this['gravity']*ig['system']['tick']);
this['pos']['y']>ig['system']['height']&&this['kill']();

},'blink':function(){
this['blinking']||(this['blinking']=!0x0,this['tween']({
'alpha':0x0
},0.1,{
'loop':ig['Tween']['Loop']['Reverse']
})['start']());

},'pause':function(){
this['pauseTweens']();

},'resume':function(){
this['resumeTweens']();

},'createDust':function(){
var _0xa2f1db={
'minAngle':0x46,'maxAngle':0x6e,'minSpeed':0x12c,'maxSpeed':0x1f4,'minLifeTime':0x1,'maxLifeTime':0x2,'loop':!0x0,'minCount':0xa,'maxCount':0x3c,'emission':0xa,'minRadius':0x10,'maxRadius':0x20
};
_0xa2f1db['colors']=[this['dust'],this['dust1']];
this['particleDust']=ig['game']['spawnEntity'](EntityParticleEffect,this['pos']['x']+0xa,this['pos']['y']+this['size']['y']+0xa,_0xa2f1db);
this['particleDust']['zIndex']=this['zIndex']+0x1;
this['particleDust2']=ig['game']['spawnEntity'](EntityParticleEffect,this['pos']['x']+this['size']['x']-0xa,this['pos']['y']+this['size']['y']+0xa,_0xa2f1db);
this['particleDust2']['zIndex']=this['zIndex']+0x1;
ig['game']['sortEntitiesDeferred']();

},'gravity':0x3e8,'jumpSpeed':0x0,'falling':!0x1,'fall':function(){
null!=this['particleDust']&&this['particleDust']['kill']();
null!=this['particleDust2']&&this['particleDust2']['kill']();
this['falling']=!0x0;
this['stopTweens']();
this['alpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.games.bubble')['requires']('impact.entity')['defines'](function(){
EntityBubble=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/games/bubble2.png'),'manager':null,'alpha':0x1,'ctx':null,'blinking':!0x1,'state':0x0,'init':function(_0x46c778,_0x183d4d,_0x4cfad3){
this['parent'](_0x46c778,_0x183d4d,_0x4cfad3);
this['size']['x']=this['image']['width'];
this['size']['y']=this['image']['height'];
this['zIndex']=this['manager']['zIndex']-0x1;
ig['game']['sortEntitiesDeferred']();
this['ctx']=ig['system']['context'];

},'draw':function(){
this['parent']();
this['pos']['x']=this['manager']['pos']['x']+(this['manager']['size']['x']-this['size']['x'])/0x2;
this['pos']['y']=this['manager']['pos']['y']+(this['manager']['size']['y']-this['size']['y'])/0x2;
this['manager']['jumping']&&0x1<this['manager']['charaJumpState']&&(this['pos']['x']=-0x1==this['manager']['oldState']?this['manager']['pos']['x']+(this['manager']['size']['x']-this['size']['x'])/0x2+0x64:this['manager']['pos']['x']+(this['manager']['size']['x']-this['size']['x'])/0x2-0x64);
this['ctx']['save']();
this['ctx']['globalAlpha']=this['alpha'];
this['image']['draw'](this['pos']['x'],this['pos']['y']);
this['ctx']['restore']();

},'blink':function(){
this['blinking']||(this['blinking']=!0x0,this['tween']({
'alpha':0x0
},0.1,{
'loop':ig['Tween']['Loop']['Reverse']
})['start']());

},'stopBlink':function(){
this['blinking']&&(this['stopTweens'](),this['blinking']=!0x1,this['alpha']=0x1);

},'pause':function(){
this['pauseTweens']();

},'resume':function(){
this['resumeTweens']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.games.player')['requires']('impact.entity','game.entities.games.jetpack','game.entities.games.bubble','plugins.spriter.spriter-display','plugins.spriter.scml')['defines'](function(){
EntityPlayer=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['B'],'manager':null,'ctx':null,'state':-0x1,'anchor':'center','jumping':!0x1,'jumpLength':0.5,'oldState':0x0,'jumpSpeed':0x0,'mGravity':0x0,'maintainHeightTween':null,'started':!0x1,'jumpSpeedX':0x0,'mGravityX':0x0,'jumpingX':!0x1,'obs':null,'goingToUseJetpack':!0x1,'flying':!0x1,'flyingTime':0x5,'flyingTimer':null,'jetpack':null,'isUseBubble':!0x1,'bubble':null,'bubbleTime':0x5,'bubbleTimer':null,'alpha':0x1,'initPosX':0x0,'isPaused':!0x1,'isPauseFall':!0x1,'pauseFallAtY':0x0,'pauseFallDuration':0x1,'offset':{
'x':0x0,'y':0x19
},'scml':new SpriterScml('media/graphics/animation/chara.scml'),'charaOffsetInLeft':{
'x':0x55,'y':0x1e
},'charaOffsetInRight':{
'x':-0x14,'y':0x1e
},'charaJumpTime':0x0,'charaJumpState':0x0,'charaTotalJumpDuration':0x0,'falling':!0x1,'init':function(_0x575515,_0x17134a,_0x5e2632){
this['parent'](_0x575515,_0x17134a,_0x5e2632);
this['zIndex']=this['manager']['zIndex']+0x3;
this['size']['x']=0x41;
this['size']['y']=0x9a-0x2*this['offset']['y'];
this['pos']['x']=0x0;
this['pos']['y']=ig['system']['height']+this['size']['y'];
this['ctx']=ig['system']['context'];
this['actionClimb']={
'name':'1-climb','duration':0x3e8,'speed':0xc8
};
this['actionJump1']={
'name':'2-begin','duration':0x1f4,'speed':0x64,'percentage':0.3
};
this['actionJump2']={
'name':'3-turn','duration':0x190,'speed':0x64,'percentage':0.5
};
this['actionJump3']={
'name':'4-jump\x20raw','duration':0x1f4,'speed':0x64,'percentage':0x1
};
this['actionFall']={
'name':'fall','duration':0x1f4,'speed':0x64
};
this['actionFly']={
'name':'fly','duration':0x190,'speed':0x64
};
this['chara']=ig['game']['spawnEntity'](SpriterDisplay,0x0,0x0,{
'scml':this['scml']
});
this['chara']['entityName']='entity_000';
this['chara']['setAnimationSpeedPercent'](this['actionClimb']['speed']);
this['chara']['setAnimationByName'](this['actionClimb']['name']);
this['chara']['zIndex']=this['zIndex'];
this['chara']['scale']={
'x':0x1,'y':0x1
};
ig['game']['sortEntitiesDeferred']();
this['start']();
this['test']=!0x1;
ig['input']['bind'](ig['KEY']['T'],'test');

},'start':function(){
this['manager']['speed']=1.5*this['manager']['initSpeed'];
this['manager']['targetSpeed']=1.5*this['manager']['initSpeed'];
this['manager']['leftWall']['speed']=this['manager']['speed'];
this['manager']['rightWall']['speed']=this['manager']['speed'];
this['manager']['resumeItemMovement']();
this['manager']['increasingSpeed']=!0x0;
this['tween']({

},0.5,{
'onComplete':function(){
this['pos']['x']=this['manager']['leftWall']['getPosX']();
this['tween']({
'pos':{
'y':ig['system']['height']/0x2+this['size']['y']/0x2
}
},0x2,{
'onComplete':function(){
this['manager']['speed']=this['manager']['initSpeed'];
this['manager']['targetSpeed']=this['manager']['initSpeed'];
this['manager']['leftWall']['speed']=this['manager']['speed'];
this['manager']['rightWall']['speed']=this['manager']['speed'];
this['manager']['resumeItemMovement']();
this['manager']['increasingSpeed']=!0x1;
this['manager']['tutorial']['show']();
this['started']=!0x0;

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

},'draw':function(){
this['parent']();

},'update':function(){
if(!this['isPaused']){
this['parent']();
if(this['jumping']){
if(this['pos']['y']-=this['jumpSpeed']*ig['system']['tick'],this['jumpSpeed']-=this['mGravity']*ig['system']['tick'],!this['falling']){
this['charaJumpTime']+=ig['system']['tick'];
var _0x2e989f='',_0xa97ee1=0x0;
0x0==this['charaJumpState']&&(this['charaJumpState']=0x1,_0x2e989f=this['actionJump1']['name'],_0xa97ee1=this['actionJump1']['duration']*this['actionJump1']['speed']/(0x3e8*this['actionJump1']['percentage']*this['charaTotalJumpDuration']),this['chara']['setAnimationByName'](_0x2e989f),this['chara']['setAnimationSpeedPercent'](_0xa97ee1),this['chara']['scale']=-0x1==this['oldState']?{
'x':0x1,'y':0x1
}:{
'x':-0x1,'y':0x1
});
0x1==this['charaJumpState']&&this['charaJumpTime']>this['actionJump1']['percentage']*this['charaTotalJumpDuration']&&(this['charaJumpState']=0x2,_0x2e989f=this['actionJump2']['name'],_0xa97ee1=this['actionJump2']['duration']*this['actionJump2']['speed']/(0x3e8*(this['actionJump2']['percentage']-this['actionJump1']['percentage'])*this['charaTotalJumpDuration']),this['chara']['setAnimationByName'](_0x2e989f),this['chara']['setAnimationSpeedPercent'](_0xa97ee1),this['chara']['scale']=-0x1==this['oldState']?{
'x':0x1,'y':0x1
}:{
'x':-0x1,'y':0x1
});
0x2==this['charaJumpState']&&this['charaJumpTime']>this['actionJump2']['percentage']*this['charaTotalJumpDuration']&&(this['charaJumpState']=0x3,_0x2e989f=this['actionJump3']['name'],_0xa97ee1=this['actionJump3']['duration']*this['actionJump3']['speed']/(0x3e8*(this['actionJump3']['percentage']-this['actionJump2']['percentage'])*this['charaTotalJumpDuration']),this['chara']['setAnimationByName'](_0x2e989f),this['chara']['setAnimationSpeedPercent'](_0xa97ee1),this['chara']['scale']=-0x1==this['oldState']?{
'x':0x1,'y':0x1
}:{
'x':-0x1,'y':0x1
});

}
}else this['chara']['scale']=-0x1==this['state']?{
'x':0x1,'y':0x1
}:{
'x':-0x1,'y':0x1
},this['chara']['setAnimationByName'](this['actionClimb']['name'],!0x1),this['chara']['setAnimationSpeedPercent'](this['manager']['speed']/this['manager']['initSpeed']*this['actionClimb']['speed']);
if(this['jumpingX']&&(this['pos']['x']-=this['jumpSpeedX']*ig['system']['tick'],this['jumpSpeedX']-=this['mGravityX']*ig['system']['tick'],-0x1==this['obs']['state']&&0x0<=this['jumpSpeedX']||0x1==this['obs']['state']&&0x0>=this['jumpSpeedX']))this['jumpSpeedX']=0x0;
if(this['goingToUseJetpack']&&(-0x1==this['oldState']&&this['pos']['x']+this['size']['x']/0x2>ig['system']['width']/0x2-0x64||0x1==this['oldState']&&this['pos']['x']+this['size']['x']/0x2<ig['system']['width']/0x2+0x64))-0x1==this['oldState']&&(this['pos']['x']+=0x64),0x1==this['oldState']&&(this['pos']['x']-=0x64),this['useJetpack']();
this['manager']['gameOver']&&this['pos']['y']>ig['system']['height']+0x64&&this['kill']();
null!=this['flyingTimer']&&(-0x2<this['flyingTimer']['delta']()&&this['jetpack']['blink'](),0x0<=this['flyingTimer']['delta']()&&(this['flyingTimer']=null,this['landing']()));
!0x0==this['test']&&ig['input']['pressed']('test')&&(this['flyingTimer']=null,this['landing']());
null!=this['bubbleTimer']&&(-0x2<this['bubbleTimer']['delta']()&&this['bubble']['blink'](),0x0<=this['bubbleTimer']['delta']()&&(this['bubbleTimer']=null,this['bubbleExplode']()));
!this['flying']&&!this['jumping']&&!this['manager']['gameOver']&&(-0x1==this['state']?this['pos']['x']=this['manager']['leftWall']['getPosX']():0x1==this['state']&&(this['pos']['x']=this['manager']['rightWall']['getPosX']()-this['size']['x']));
this['manager']['gameOver']&&!this['isPauseFall']&&this['pos']['y']>this['pauseFallAtY']&&this['pauseFall']();
if(this['falling'])if(this['chara']['setAnimationByName'](this['actionFall']['name'],!0x1),this['chara']['setAnimationSpeedPercent'](this['actionFall']['speed']),-0x1==this['state']&&0x0==this['oldState']||0x1==this['oldState'])this['chara']['scale']['x']=0x1,this['chara']['pos']['x']=this['pos']['x']+this['charaOffsetInLeft']['x'];
else{
if(0x1==this['state']&&0x0==this['oldState']||-0x1==this['oldState'])this['chara']['scale']['x']=-0x1,this['chara']['pos']['x']=this['pos']['x']+this['charaOffsetInRight']['x'];

}else this['flying']?(this['chara']['setAnimationByName'](this['actionFly']['name'],!0x1),this['chara']['setAnimationSpeedPercent'](this['actionFly']['speed']),-0x1==this['oldState']?this['chara']['scale']['x']=0x1:0x1==this['oldState']&&(this['chara']['scale']['x']=-0x1),this['chara']['pos']['x']=0x1==this['chara']['scale']['x']?this['pos']['x']+0x14:this['pos']['x']+0x28):this['chara']['pos']['x']=0x1==this['chara']['scale']['x']?this['pos']['x']+this['charaOffsetInLeft']['x']:this['pos']['x']+this['charaOffsetInRight']['x'];
this['chara']['pos']['y']=this['pos']['y']+this['charaOffsetInLeft']['y'];

}
},'jump':function(_0x554367,_0x3179d9,_0x4fad9f){
if(this['started']&&!this['jumping']&&!this['flying'])return ig['game']['playSfx']('jump'),this['jumping']=!0x0,this['charaJumpState']=this['charaJumpTime']=0x0,null!=this['maintainHeightTween']&&this['maintainHeightTween']['stop'](),this['jumpSpeed']=this['pos']['y']<ig['system']['height']/0x2+this['size']['y']/0x2?0x4e2:0x4b0,this['mGravity']=0x1388*(this['manager']['speed']/this['manager']['initSpeed']),this['charaTotalJumpDuration']=this['jumpLength']/(this['manager']['speed']/this['manager']['initSpeed']),_0x554367&&(this['jetpackLanding']=!0x0,this['jumpSpeed']/=0x2,this['charaJumpState']=0x2,this['charaJumpTime']=this['actionJump2']['percentage']*this['charaTotalJumpDuration']),console['log']('jump\x20jetpackLanding\x20=\x20'+this['jetpackLanding']),-0x1==this['state']?(this['oldState']=-0x1,this['state']=0x0,_0x554367=this['manager']['rightWall']['getPosX']()-this['size']['x']-0x64,!0x0==_0x4fad9f&&(_0x554367=ig['system']['width']/0x2),this['tween']({
'pos':{
'x':_0x554367
}
},this['jumpLength']/(this['manager']['speed']/this['manager']['initSpeed']),{
'onComplete':function(){
this['state']=0x1;
this['oldState']=0x0;
this['jetpackLanding']=this['jumping']=!0x1;
console['log']('jump\x20stop\x20jetpackLanding\x20=\x20'+this['jetpackLanding']);
this['pos']['x']=this['manager']['rightWall']['getPosX']()-this['size']['x'];
this['mantainHeight']();
null!=_0x3179d9&&_0x3179d9();

}['bind'](this)
})['start'](),!0x0):0x1==this['state']?(this['oldState']=0x1,this['state']=0x0,_0x554367=this['manager']['leftWall']['getPosX']()+0x64,!0x0==_0x4fad9f&&(_0x554367=ig['system']['width']/0x2),this['tween']({
'pos':{
'x':_0x554367
}
},this['jumpLength']/(this['manager']['speed']/this['manager']['initSpeed']),{
'onComplete':function(){
this['state']=-0x1;
this['oldState']=0x0;
this['jetpackLanding']=this['jumping']=!0x1;
console['log']('jump\x20stop\x20jetpackLanding\x20=\x20'+this['jetpackLanding']);
this['pos']['x']=this['manager']['leftWall']['getPosX']();
this['mantainHeight']();
null!=_0x3179d9&&_0x3179d9();

}['bind'](this)
})['start'](),!0x0):!0x1;

},'mantainHeight':function(){
var _0x5412ab=null,_0x2f6fd0=ig['system']['height']/0x2+this['size']['y']/0x2,_0x5412ab=this['pos']['y']<_0x2f6fd0?ig['Tween']['Easing']['Exponential']['EaseIn']:ig['Tween']['Easing']['Exponential']['EaseOut'];
this['maintainHeightTween']=this['tween']({
'pos':{
'y':_0x2f6fd0
}
},0.2,{
'easing':_0x5412ab
});
this['maintainHeightTween']['start']();

},'fall':function(){
this['stopTweens']();
this['jumpingX']=this['jumping']=!0x0;
this['jumpSpeed']=0x2bc;
this['mGravity']=0x1388;
-0x1==this['obs']['state']?(this['jumpSpeedX']=-0x258,this['mGravityX']=-0x3e8):0x1==this['obs']['state']&&(this['jumpSpeedX']=0x258,this['mGravityX']=0x3e8);
this['pauseFallAtY']=this['pos']['y']+this['size']['y'];
this['isPauseFall']=!0x1;
this['falling']=!0x0;

},'pauseFall':function(){
this['jumpingX']=this['jumping']=!0x1;
this['isPauseFall']=!0x0;
this['manager']['playerFall']();
this['tween']({

},this['pauseFallDuration'],{
'onComplete':function(){
this['jumpingX']=this['jumping']=!0x0;
this['manager']['doGameOver']();

}['bind'](this)
})['start']();

},'check':function(_0x1c45b8){
this['flying']||(_0x1c45b8 instanceof EntityObstacle?(_0x1c45b8['type']=ig['Entity']['TYPE']['NONE'],this['goingToUseJetpack']||(this['isUseBubble']?this['bubbleUsed']():(console['log']('jetpackLanding\x20=\x20'+this['jetpackLanding']),!0x0==this['jetpackLanding']?this['jetpackLanding']=!0x1:(this['obs']=_0x1c45b8,this['fall'](),this['manager']['doGameOver'](),ig['game']['playSfx']('hit'))))):_0x1c45b8 instanceof EntityPwrJetpack?this['jump'](!0x1,null,!0x0)&&(_0x1c45b8['kill'](),this['goingToUseJetpack']=!0x0):_0x1c45b8 instanceof EntityPwrBubble&&(_0x1c45b8['kill'](),this['useBubble']()));

},'kill':function(){
this['parent']();
this['manager']['showGameOver']();

},'useJetpack':function(){
this['goingToUseJetpack']=!0x1;
this['stopTweens']();
this['jumping']=!0x1;
this['jetpack']=ig['game']['spawnEntity'](EntityJetpack,0x0,0x0,{
'manager':this
});
this['flying']=!0x0;
this['flyingTimer']=new ig['Timer'](this['flyingTime']);
this['initPosX']=this['pos']['x'];
this['jetpackFlying']();
this['manager']['speedUpJetpack']();
ig['game']['playSfx']('jetpack');
ig['game']['shake'](0x3,this['flyingTime']);

},'jetpackFlying':function(){
var _0x5bed32=ig['random']['float'](-0x14,0x14);
this['tween']({
'pos':{
'x':this['initPosX']+_0x5bed32
}
},0.3,{
'onComplete':function(){
this['jetpackFlying']();

}['bind'](this)
})['start']();

},'landing':function(){
this['flying']=!0x1;
this['jetpack']['fall']();
this['stopTweens']();
this['state']=this['findLandingSide']();
0x0==this['state']&&(this['state']=this['oldState']);
this['jump'](!0x0);

},'findLandingSide':function(){
for(var _0x36f9b0=this['manager']['obstacles'],_0xe1d67d=this['manager']['powerUps'],_0x2a55ad=0x0,_0x2b0195=null,_0x15d17d=_0x36f9b0['length']-0x1;
0x0<=_0x15d17d;
_0x15d17d--){
var _0x5a1a7e=_0x36f9b0[_0x15d17d]['pos']['y'],_0x3e3708=_0x36f9b0[_0x15d17d]['size']['y'],_0x3e3708=_0x5a1a7e+_0x3e3708;
if(_0x5a1a7e<=this['pos']['y']&&_0x3e3708>=this['pos']['y']||_0x5a1a7e>=this['pos']['y']&&_0x5a1a7e<=this['pos']['y']+this['size']['y']){
_0x2a55ad=_0x36f9b0[_0x15d17d]['state'];
_0x2b0195=_0x36f9b0[_0x15d17d];
break;

}
}if(0x0==_0x2a55ad)for(_0x15d17d=_0x36f9b0['length']-0x1;
0x0<=_0x15d17d;
_0x15d17d--){
if(_0x5a1a7e=_0x36f9b0[_0x15d17d]['pos']['y'],_0x3e3708=_0x36f9b0[_0x15d17d]['size']['y'],_0x3e3708=_0x5a1a7e+_0x3e3708,_0x5a1a7e<this['pos']['y']&&this['pos']['y']-_0x3e3708<=0x2*this['size']['y']*(this['manager']['speed']/this['manager']['initSpeed'])){
_0x2a55ad=_0x36f9b0[_0x15d17d]['state'];
break;

}
}else{
for(var _0x16ee15=0x0,_0x15d17d=_0x36f9b0['length']-0x1;
0x0<=_0x15d17d;
_0x15d17d--)if(_0x5a1a7e=_0x36f9b0[_0x15d17d]['pos']['y'],_0x3e3708=_0x36f9b0[_0x15d17d]['size']['y'],_0x3e3708=_0x5a1a7e+_0x3e3708,_0x5a1a7e<this['pos']['y']&&this['pos']['y']-_0x3e3708<=0x2*this['size']['y']*(this['manager']['speed']/this['manager']['initSpeed'])){
_0x16ee15=_0x36f9b0[_0x15d17d]['state'];
break;

}0x0!=_0x16ee15&&_0x16ee15!=_0x2a55ad&&_0x2b0195['pos']['y']>this['pos']['y']+this['size']['y']/0x2&&(_0x2a55ad=_0x16ee15,console['log']('use\x20new'));

}if(0x0==_0x2a55ad)for(_0x15d17d=0x0;
_0x15d17d<_0xe1d67d['length'];
_0x15d17d++)if(_0x5a1a7e=_0xe1d67d[_0x15d17d]['pos']['y'],_0x3e3708=_0xe1d67d[_0x15d17d]['size']['y'],_0x3e3708=_0x5a1a7e+_0x3e3708,_0x5a1a7e>=this['pos']['y']&&_0x5a1a7e<=this['pos']['y']+this['size']['y']||_0x5a1a7e<=this['pos']['y']&&_0x3e3708>=this['pos']['y'])_0x2a55ad=_0xe1d67d[_0x15d17d]['state'];
return _0x2a55ad;

},'useBubble':function(){
this['isUseBubble']?(this['bubble']['stopBlink'](),null!=this['bubbleTimer']&&this['bubbleTimer']['reset']()):(this['isUseBubble']=!0x0,this['bubbleTimer']=new ig['Timer'](this['bubbleTime']),this['bubble']=ig['game']['spawnEntity'](EntityBubble,0x0,0x0,{
'manager':this
}),ig['game']['playSfx']('bubble'));

},'bubbleExplode':function(){
this['bubble']['kill']();
this['isUseBubble']=!0x1;

},'bubbleUsed':function(){
this['bubbleTimer']=null;
this['bubble']['kill']();
this['isUseBubble']=!0x1;
this['blink']();

},'blink':function(){
this['tween']({
'chara':{
'root':{
'alpha':0x0
}
}
},0.1,{
'loop':ig['Tween']['Loop']['Reverse'],'loopCount':0x5
})['start']();

},'pause':function(){
this['isPaused']=!0x0;
this['chara']['pause']=!0x0;
this['pauseTweens']();
null!=this['flyingTimer']&&this['flyingTimer']['pause']();
null!=this['bubbleTimer']&&this['bubbleTimer']['pause']();

},'resume':function(){
this['isPaused']=!0x1;
this['chara']['pause']=!0x1;
this['resumeTweens']();
null!=this['flyingTimer']&&this['flyingTimer']['unpause']();
null!=this['bubbleTimer']&&this['bubbleTimer']['unpause']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity','game.entities.games.obstacle','game.entities.games.pwr-bubble','game.entities.games.pwr-jetpack','game.entities.games.player')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x54e98a){
_0x54e98a instanceof EntityObstacle||_0x54e98a instanceof EntityPwrBubble||(_0x54e98a instanceof EntityPlayer||_0x54e98a instanceof EntityPwrJetpack)||this['objectArray']['push'](_0x54e98a);

},'clickObject':function(_0x337edf){
this['isFirstPressed']&&'function'==typeof _0x337edf['clicked']&&(_0x337edf['clicked'](),this['addToClickedObjectList'](_0x337edf));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x337edf['clicking']&&_0x337edf['clicking']();
this['isReleased']&&'function'==typeof _0x337edf['released']&&(_0x337edf['released'](),this['removeFromClickedObjectList'](_0x337edf));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x4a616f=null,_0x5c1f49=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x5c1f49&&(_0x5c1f49=this['objectArray'][a]['zIndex'],_0x4a616f=this['objectArray'][a]);
if(null!=_0x4a616f)null!=this['hoveringItem']?this['hoveringItem']!=_0x4a616f&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x4a616f['over']&&_0x4a616f['over']()):'function'==typeof _0x4a616f['over']&&_0x4a616f['over'](),this['hoveringItem']=_0x4a616f,this['clickObject'](_0x4a616f),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x4a616f=0x0;
_0x4a616f<this['clickedObjectList']['length'];
_0x4a616f++)_0x5c1f49=this['clickedObjectList'][_0x4a616f],'function'==typeof _0x5c1f49['releasedOutside']&&_0x5c1f49['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x1678cb){
this['clickedObjectList']['push'](_0x1678cb);

},'removeFromClickedObjectList':function(_0x2438e0){
for(var _0x55f4a3=[],_0x36412c=0x0;
_0x36412c<this['clickedObjectList']['length'];
_0x36412c++){
var _0x27b301=this['clickedObjectList'][_0x36412c];
_0x27b301!=_0x2438e0&&_0x55f4a3['push'](_0x27b301);

}this['clickedObjectList']=_0x55f4a3;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x1db9da,_0x179f0b,_0xfce178){
this['parent'](_0x1db9da,_0x179f0b,_0xfce178);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x2cc415,_0x3e9589,_0x477512){
this['parent'](_0x2cc415,_0x3e9589,_0x477512);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x4202c0){
for(k in dynamicClickableEntityDivs)if(k==_0x4202c0)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x3025de,_0x3f8be6,_0x5c06ca){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x3025de)?(ig['game']['showOverlay']([_0x3025de]),$('#'+_0x3025de)['find']('[href]')['attr']('href',_0x3f8be6)):this['createClickableOutboundLayer'](_0x3025de,_0x3f8be6,'media/graphics/misc/invisible.png',_0x5c06ca));

},'createClickableOutboundLayer':function(_0x49a029,_0x1b5d0c,_0x16ab73,_0x4e7caa){
var _0x170f7a=ig['$new']('div');
_0x170f7a['id']=_0x49a029;
document['body']['appendChild'](_0x170f7a);
$('#'+_0x170f7a['id'])['css']('float','left');
$('#'+_0x170f7a['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x170f7a['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x170f7a['id'])['css']('position','absolute');
var _0x58ed5c=w/0x2-destW/0x2,_0x5558a5=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x170f7a['id'])['css']('left',this['pos']['x']),$('#'+_0x170f7a['id'])['css']('top',this['pos']['y'])):($('#'+_0x170f7a['id'])['css']('left',_0x58ed5c+this['pos']['x']*multiplier),$('#'+_0x170f7a['id'])['css']('top',_0x5558a5+this['pos']['y']*multiplier));
_0x4e7caa?$('#'+_0x170f7a['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x1b5d0c+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x16ab73+'\x27></a>'):$('#'+_0x170f7a['id'])['html']('<a\x20href=\x27'+_0x1b5d0c+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x16ab73+'\x27></a>');
dynamicClickableEntityDivs[_0x49a029]={

};
dynamicClickableEntityDivs[_0x49a029]['width']=$('#'+_0x170f7a['id'])['width']();
dynamicClickableEntityDivs[_0x49a029]['height']=$('#'+_0x170f7a['id'])['height']();
dynamicClickableEntityDivs[_0x49a029]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x49a029]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x2675bf=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x2675bf['length'];
i++)_0x2675bf[i]!=this&&(_0x2675bf[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x40012b=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x40012b['length'];
i++)_0x40012b[i]!=this&&(_0x40012b[i]['isSelected']=!0x1);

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
ig['module']('game.entities.games.wall')['requires']('impact.entity')['defines'](function(){
EntityWall=ig['Entity']['extend']({
'manager':null,'image':new ig['Image']('media/graphics/games/wall.png'),'anchor':'center','position':-0x1,'initPos':{

},'ctx':null,'imgY':0x0,'speed':0x96,'init':function(_0x407436,_0xa3f9b7,_0x46bb30){
this['parent'](_0x407436,_0xa3f9b7,_0x46bb30);
this['zIndex']=this['manager']['zIndex']+0x1;
ig['game']['sortEntitiesDeferred']();
this['initPos']['x']=-0x1==this['position']?-0xf0:0xf0;
this['ctx']=ig['system']['context'];

},'draw':function(){
this['parent']();
var _0x5d466d=ig['responsive']['toAnchor'](this['initPos']['x'],0x0,this['anchor']);
-0x1==this['position']?(this['pos']['x']=0x0,this['pos']['y']=0x0,this['size']['x']=_0x5d466d['x']-this['pos']['x']):(this['pos']['x']=_0x5d466d['x'],this['pos']['y']=0x0,this['size']['x']=ig['responsive']['width']-_0x5d466d['x']);
this['size']['y']=ig['responsive']['height'];
this['imgY']+=ig['system']['tick']*this['speed'];
this['drawImage'](this['imgY']);
for(_0x5d466d=this['imgY']+this['image']['height'];
_0x5d466d<ig['responsive']['height'];
)this['drawImage'](_0x5d466d-0x1),_0x5d466d+=this['image']['height'];
for(_0x5d466d=this['imgY'];
0x0<_0x5d466d;
)_0x5d466d-=this['image']['height'],this['drawImage'](_0x5d466d+0x1);
this['imgY']>ig['responsive']['height']&&(this['imgY']=_0x5d466d);

},'drawImage':function(_0x3a654f){
-0x1==this['position']?(this['ctx']['save'](),this['ctx']['drawImage'](this['image']['data'],0x0,0x0,this['image']['width'],this['image']['height'],this['pos']['x']+this['size']['x']-this['image']['width'],_0x3a654f,this['image']['width'],this['image']['height'])):(this['ctx']['save'](),this['ctx']['translate'](this['image']['width'],0x0),this['ctx']['scale'](-0x1,0x1),this['ctx']['drawImage'](this['image']['data'],0x0,0x0,this['image']['width'],this['image']['height'],-this['pos']['x'],_0x3a654f,this['image']['width'],this['image']['height']));
this['ctx']['restore']();

},'getPosX':function(){
if(-0x1==this['position'])return this['size']['x'];
if(0x1==this['position'])return this['pos']['x'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-hover-clicked')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityButtonHoverClicked=EntityButton['extend']({
'btnId':'','manager':null,'image':null,'disabledImage':null,'context':null,'align':'CENTER','visible':!0x1,'scale':0x0,'autoShow':!0x0,'autoShowCountDown':0x0,'autoShowDoCount':!0x1,'centerDst':{
'x':0x0,'y':0x0
},'isPopUp':!0x1,'oldZIndex':-0x1,'pressed':!0x1,'disabled':!0x1,'forceDisabled':!0x1,'parentOffset':{
'x':0x0,'y':0x0
},'targetScale':0x1,'tweening':!0x1,'anchor':'top-left','initSize':{

},'initPos':{

},'setAnchor':!0x0,'clickable':!0x0,'isClicking':!0x1,'tweenIn':null,'alpha':0x1,'init':function(_0x5a9388,_0x458fbc,_0x4caba2){
this['parent'](_0x5a9388,_0x458fbc,_0x4caba2);
this['btnId']=_0x4caba2['btnId'];
this['manager']=_0x4caba2['manager'];
this['size']['x']=this['image']['width'];
this['size']['y']=this['image']['height'];
this['initSize']['x']=this['size']['x'];
this['initSize']['y']=this['size']['y'];
this['initPos']['x']=this['pos']['x'];
this['initPos']['y']=this['pos']['y'];
this['setAlign']();
this['parentOffset']['x']=this['manager']['pos']['x']-this['pos']['x'];
this['parentOffset']['y']=this['manager']['pos']['y']-this['pos']['y'];
this['context']=ig['system']['context'];
this['oldZIndex']=this['zIndex']=this['manager']['zIndex']+0x1;
this['autoShow']?this['autoShowDoCount']=!0x0:this['zIndex']=-0x1;
ig['game']['sortEntitiesDeferred']();
this['targetScale']=ig['game']['tmpScale'];

},'setAlign':function(){
switch(this['align']){
case'CENTER':this['pos']['x']-=this['getWidth']()/0x2;
this['pos']['y']-=this['getHeight']()/0x2;
break;
case'TOP_RIGHT':this['pos']['x']-=this['getWidth']();
break;
case'TOP_MIDDLE':this['pos']['x']-=this['getWidth']()/0x2;
break;
case'CENTER_RIGHT':this['pos']['x']-=this['getWidth']();
this['pos']['y']-=this['getHeight']()/0x2;
break;
case'CENTER_LEFT':this['pos']['y']-=this['getHeight']()/0x2;

}'function'==typeof this['manager']['getCenter']&&(this['centerDst']['x']=this['pos']['x']+this['size']['x']/0x2-this['manager']['getCenter']()['x'],this['centerDst']['y']=this['pos']['y']+this['size']['y']/0x2-this['manager']['getCenter']()['y'],this['isPopUp']=!0x0);

},'checkRelease':function(){
ig['input']['released']('click')&&(this['targetScale']=ig['game']['tmpScale']);

},'clicked':function(){
this['clickable']&&!this['disabled']&&(this['targetScale']=0.85*ig['game']['tmpScale'],!this['pressed']&&this['visible']&&(this['pressed']=!0x0));

},'clicking':function(){
this['isClicking']=!0x0;

},'released':function(){
if(this['pressed']&&(this['pressed']=this['isClicking']=!0x1,this['targetScale']=ig['game']['tmpScale'],this['visible']&&'function'===typeof this['manager']['onButtonReleased']))this['manager']['onButtonReleased'](this['btnId']);

},'over':function(){

},'leave':function(){

},'draw':function(){
this['visible']||(this['autoShowDoCount']&&this['autoShowCountDown']++,this['autoShow']&&0x5<this['autoShowCountDown']&&(this['show'](),this['autoShowCountDown']=0x0,this['autoShowDoCount']=!0x1),this['doShow']&&(this['doShow']=!0x1,this['showing']()));
if(this['visible']){
this['parent']();
this['size']['x']=this['initSize']['x']*ig['game']['tmpScale'];
this['size']['y']=this['initSize']['y']*ig['game']['tmpScale'];
if(this['setAnchor']){
var _0x5662ba=ig['responsive']['toAnchor'](this['initPos']['x']*ig['game']['tmpScale'],this['initPos']['y']*ig['game']['tmpScale'],this['anchor']);
this['pos']['x']=_0x5662ba['x'];
this['pos']['y']=_0x5662ba['y'];

}else this['pos']['x']=this['initPos']['x'],this['pos']['y']=this['initPos']['y'];
this['setAlign']();
this['context']['save']();
this['context']['globalAlpha']=this['alpha'];
this['context']['scale'](this['scale'],this['scale']);
_0x5662ba=this['image'];
this['disabled']&&null!=this['disabledImage']&&(_0x5662ba=this['disabledImage']);
if(this['isPopUp']){
var _0x1a1ebe=(this['pos']['x']+0.5*_0x5662ba['width']*(ig['game']['tmpScale']-this['scale']))/this['scale'],_0x33e70f=(this['pos']['y']+0.5*_0x5662ba['height']*(ig['game']['tmpScale']-this['scale']))/this['scale'],_0x1a1ebe=_0x1a1ebe-this['centerDst']['x']*(ig['game']['tmpScale']-this['manager']['scale'])/this['scale'],_0x33e70f=_0x33e70f-this['centerDst']['y']*(ig['game']['tmpScale']-this['manager']['scale'])/this['scale'];
this['context']['drawImage'](_0x5662ba['data'],0x0,0x0,_0x5662ba['width'],_0x5662ba['height'],_0x1a1ebe,_0x33e70f,_0x5662ba['width'],_0x5662ba['height']);

}else this['context']['drawImage'](_0x5662ba['data'],0x0,0x0,_0x5662ba['width'],_0x5662ba['height'],(this['pos']['x']+0.5*_0x5662ba['width']*(ig['game']['tmpScale']-this['scale']))/this['scale'],(this['pos']['y']+0.5*_0x5662ba['height']*(ig['game']['tmpScale']-this['scale']))/this['scale'],_0x5662ba['width'],_0x5662ba['height']);
this['context']['restore']();
this['checkRelease']();
this['tweening']||(this['scale']+=(this['targetScale']-this['scale'])/0x5);
this['isClicking']||(this['targetScale']=ig['game']['tmpScale']);

}
},'setImage':function(_0x1584a3){
this['image']=_0x1584a3;

},'hide':function(_0x1866e7){
this['visible']&&(this['disabled']=this['tweening']=!0x0,this['tween']({
'scale':0x0
},0.5,{
'easing':ig['Tween']['Easing']['Exponential']['EaseIn'],'onComplete':function(){
this['tweening']=this['visible']=!0x1;
this['zIndex']=-0x1;
_0x1866e7&&_0x1866e7();
ig['game']['sortEntitiesDeferred']();

}['bind'](this)
})['start']());

},'show':function(_0x30c737){
this['visible']||(this['doShow']=!0x0,this['showCallback']=_0x30c737);

},'showing':function(){
this['scale']=0.01;
this['targetScale']=ig['game']['tmpScale'];
this['zIndex']=this['oldZIndex'];
this['tweening']=this['visible']=!0x0;
var _0x2fd0d3=this['showCallback'];
ig['game']['sortEntitiesDeferred']();
this['tweenIn']=this['tween']({
'scale':ig['game']['tmpScale']
},0.5,{
'easing':ig['Tween']['Easing']['Exponential']['EaseOut'],'onComplete':function(){
this['tweening']=!0x1;
_0x2fd0d3&&_0x2fd0d3();

}['bind'](this)
});
this['tweenIn']['start']();

},'updatePosition':function(){
this['initPos']['x']=this['manager']['pos']['x']-this['parentOffset']['x'];
this['initPos']['y']=this['manager']['pos']['y']-this['parentOffset']['y'];

},'getWidth':function(){
return this['image']['width']*ig['game']['tmpScale'];

},'getHeight':function(){
return this['image']['height']*ig['game']['tmpScale'];

},'fastShow':function(){
this['zIndex']=this['oldZIndex'];
ig['game']['sortEntitiesDeferred']();
this['visible']=!0x0;

},'fastHide':function(){
this['zIndex']=-0x1;
ig['game']['sortEntitiesDeferred']();
this['visible']=!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-hover-clicked-text')['requires']('game.entities.buttons.button-hover-clicked')['defines'](function(){
EntityButtonHoverClickedText=EntityButtonHoverClicked['extend']({
'imageEnabled':null,'imageDisabled':null,'text':'','font':0x25,'alternativeFontSize':[],'textColor':'#fff7be','textColorEnabled':'#fff7be','textColorDisabled':'#fff7be','padding':0x0,'init':function(_0x495cde,_0x2e6b60,_0x3bbf00){
null==_0x3bbf00['image']&&(_0x3bbf00['image']=_0x3bbf00['imageEnabled']);
this['parent'](_0x495cde,_0x2e6b60,_0x3bbf00);
null==this['imageEnabled']&&(this['imageEnabled']=this['image']);
null==this['imageDisabled']&&(this['imageDisabled']=this['image']);
this['textColor']=this['textColorEnabled'];
this['setText'](this['text']);

},'draw':function(){
this['disabled']?(null!=this['imageDisabled']&&(this['image']=this['imageDisabled']),this['textColor']=this['textColorDisabled']):(this['image']=this['imageEnabled'],this['textColor']=this['textColorEnabled']);
this['parent']();
this['ctx']['save']();
this['ctx']['globalAlpha']=this['alpha'];
this['ctx']['scale'](this['scale'],this['scale']);
this['ctx']['font']=this['font']+'px\x20nexabold,sans-serif';
this['ctx']['fillStyle']=this['textColor'];
this['ctx']['textAlign']='center';
this['ctx']['textBaseline']='middle';
if(0x0<this['text']['indexOf']('\x0a'))for(var _0x15a9d0=this['text']['split']('\x0a'),_0x4a5bcb=(this['size']['y']-_0x15a9d0['length']*this['font'])/(_0x15a9d0['length']+0x1),_0x2f1493=0x0;
_0x2f1493<_0x15a9d0['length'];
_0x2f1493++)this['ctx']['fillText'](_0x15a9d0[_0x2f1493],(this['pos']['x']+this['size']['x']/0x2)/this['scale'],(this['pos']['y']+(_0x2f1493*this['font']+_0x4a5bcb*(_0x2f1493+0x1)+this['font']/0x2)+0x2)/this['scale']);
else this['ctx']['fillText'](this['text'],(this['pos']['x']+this['size']['x']/0x2)/this['scale'],(this['pos']['y']+this['size']['y']/0x2+0x2)/this['scale']);
this['ctx']['restore']();

},'setText':function(_0x5170db){
this['text']=_0x5170db;
_0x5170db=[];
for(var _0x56c4ab=0x0;
_0x56c4ab<this['text']['length'];
_0x56c4ab++)'\x20'==this['text'][_0x56c4ab]&&_0x5170db['push'](_0x56c4ab);
this['ctx']=ig['system']['context'];
_0x56c4ab=this['size']['x'];
0x0!=this['padding']&&(_0x56c4ab-=0x2*this['padding']);
this['ctx']['font']=this['font']+'px\x20nexabold,sans-serif';
var _0xdfde8e=ig['game']['measureText'](this['ctx'],this['text'],this['font']);
if(_0xdfde8e['x']>_0x56c4ab)for(0x0<_0x5170db['length']&&(_0x5170db=_0x5170db[parseInt(_0x5170db['length']/0x2)],this['text']=ig['game']['replaceStringAt'](this['text'],_0x5170db,'\x0a'),_0xdfde8e=ig['game']['measureText'](this['ctx'],this['text'],this['font']));
_0xdfde8e['x']>_0x56c4ab&&0x0<this['alternativeFontSize']['length'];
)this['font']=this['alternativeFontSize']['shift'](),this['ctx']['font']=this['font']+'px\x20nexabold,sans-serif',_0xdfde8e=ig['game']['measureText'](this['ctx'],this['text'],this['font']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.games.popup-paused-settings')['requires']('impact.entity','game.entities.buttons.button-hover-clicked-text')['defines'](function(){
EntityPopupPausedSettings=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'bgPopup':new ig['Image']('media/graphics/games/bg-popup.png'),'imageBtnOn':new ig['Image']('media/graphics/games/btn-on.png'),'imageBtnOff':new ig['Image']('media/graphics/games/btn-off.png'),'imageButtonHome':new ig['Image']('media/graphics/games/button-home.png'),'imageButtonPlay':new ig['Image']('media/graphics/games/button-continue.png'),'imageButtonRestart':new ig['Image']('media/graphics/games/button-restart.png'),'ctx':null,'manager':null,'alpha':0x0,'visible':!0x1,'isSettings':!0x0,'offsetX':0x0,'init':function(_0x32b588,_0x386622,_0x35bb8d){
this['parent'](_0x32b588,_0x386622,_0x35bb8d);
this['ctx']=ig['system']['context'];
this['pos']['x']=0x0;
this['pos']['y']=0x0;
this['zIndex']=-0x1;
ig['game']['sortEntitiesDeferred']();
_0x32b588=_STRINGS['Game']['OFF'];
_0x386622=this['imageBtnOff'];
0x0!=ig['game']['sessionData']['music']&&(_0x32b588=_STRINGS['Game']['ON'],_0x386622=this['imageBtnOn']);
_0x35bb8d=_STRINGS['Game']['OFF'];
var _0x1b98c3=this['imageBtnOff'];
0x0!=ig['game']['sessionData']['sound']&&(_0x35bb8d=_STRINGS['Game']['ON'],_0x1b98c3=this['imageBtnOn']);
this['btnBGM']=ig['game']['spawnEntity'](EntityButtonHoverClickedText,0x0,0x0,{
'manager':this,'image':_0x386622,'btnId':'bgm','align':'TOP_LEFT','setAnchor':!0x1,'anchor':'center','font':0x1c,'text':_0x32b588,'textColorEnabled':'#fff7be','textColorDisabled':'#fff7be'
});
this['btnSFX']=ig['game']['spawnEntity'](EntityButtonHoverClickedText,0x0,0x0,{
'manager':this,'image':_0x1b98c3,'btnId':'sfx','align':'TOP_LEFT','setAnchor':!0x1,'anchor':'center','font':0x1c,'text':_0x35bb8d,'textColorEnabled':'#fff7be','textColorDisabled':'#fff7be'
});
this['btnHome']=ig['game']['spawnEntity'](EntityButtonHoverClicked,0x0,0x0,{
'manager':this,'image':this['imageButtonHome'],'btnId':'home','align':'TOP_LEFT','anchor':'center','setAnchor':!0x1
});
this['isSettings']||(this['btnPlay']=ig['game']['spawnEntity'](EntityButtonHoverClicked,0x0,0x0,{
'manager':this,'image':this['imageButtonPlay'],'btnId':'resume','align':'TOP_LEFT','anchor':'center','setAnchor':!0x1
}),this['btnRestart']=ig['game']['spawnEntity'](EntityButtonHoverClicked,0x0,0x0,{
'manager':this,'image':this['imageButtonRestart'],'btnId':'restart','align':'TOP_LEFT','anchor':'center','setAnchor':!0x1
}));
this['btnBGM']['alpha']=this['alpha'];
this['btnSFX']['alpha']=this['alpha'];
this['btnHome']['alpha']=this['alpha'];
this['isSettings']||(this['btnPlay']['alpha']=this['alpha'],this['btnRestart']['alpha']=this['alpha']);

},'draw':function(){
if(this['visible']){
this['parent']();
this['btnBGM']['alpha']=this['alpha'];
this['btnSFX']['alpha']=this['alpha'];
this['btnHome']['alpha']=this['alpha'];
this['isSettings']||(this['btnPlay']['alpha']=this['alpha'],this['btnRestart']['alpha']=this['alpha']);
this['ctx']['save']();
this['ctx']['globalAlpha']=this['alpha'];
this['ctx']['fillStyle']='rgba(0,0,0,0.65)';
this['ctx']['scale'](ig['game']['tmpScale'],ig['game']['tmpScale']);
var _0x113238=ig['responsive']['toAnchor'](-this['bgPopup']['width']/0x2*ig['game']['tmpScale'],-this['bgPopup']['height']/0x2*ig['game']['tmpScale'],'center');
this['bgPopup']['draw'](_0x113238['x']/ ig['game']['tmpScale']-this['offsetX'],_0x113238['y']/ ig['game']['tmpScale']);
var _0x4a087c='',_0x4a087c=this['isSettings']?_STRINGS['Game']['Settings']:_STRINGS['Game']['Paused'];
this['ctx']['font']='40px\x20nexabold,sans-serif';
this['ctx']['fillStyle']='#fff7be';
this['ctx']['textAlign']='center';
this['ctx']['textBaseline']='top';
var _0x1c3549=_0x113238['x']+this['bgPopup']['width']/0x2*ig['game']['tmpScale'],_0x33606f=_0x113238['y']+0x32*ig['game']['tmpScale'];
this['ctx']['fillText'](_0x4a087c,_0x1c3549/ ig['game']['tmpScale']-this['offsetX'],_0x33606f/ ig['game']['tmpScale']);
this['ctx']['textAlign']='left';
this['ctx']['font']='28px\x20nexabold,sans-serif';
this['ctx']['fillStyle']='#fff7be';
this['ctx']['textBaseline']='middle';
_0x4a087c=this['ctx']['measureText'](_STRINGS['Game']['BGM'])['width'];
_0x1c3549=_0x113238['x']+this['bgPopup']['width']/0x2*ig['game']['tmpScale']-(_0x4a087c+0x1e+this['imageBtnOn']['width'])*ig['game']['tmpScale']/0x2;
_0x33606f=_0x113238['y']+0x76*ig['game']['tmpScale'];
this['ctx']['fillText'](_STRINGS['Game']['BGM'],_0x1c3549/ ig['game']['tmpScale']-this['offsetX'],_0x33606f/ ig['game']['tmpScale']+this['btnBGM']['size']['y']/0x2);
this['btnBGM']['initPos']['x']=_0x1c3549+(_0x4a087c+0x1e)*ig['game']['tmpScale']-this['offsetX'];
this['btnBGM']['initPos']['y']=_0x33606f;
_0x33606f+=(this['btnBGM']['size']['y']+0x14)*ig['game']['tmpScale'];
this['ctx']['fillText'](_STRINGS['Game']['SFX'],_0x1c3549/ ig['game']['tmpScale']-this['offsetX'],_0x33606f/ ig['game']['tmpScale']+this['btnSFX']['size']['y']/0x2);
this['btnSFX']['initPos']['x']=_0x1c3549+(_0x4a087c+0x1e)*ig['game']['tmpScale']-this['offsetX'];
this['btnSFX']['initPos']['y']=_0x33606f;
this['isSettings']?(_0x1c3549=_0x113238['x']+(this['bgPopup']['width']/0x2-this['imageButtonHome']['width']/0x2)*ig['game']['tmpScale'],_0x33606f=_0x113238['y']+(this['bgPopup']['height']-0x23-this['imageButtonHome']['height'])*ig['game']['tmpScale'],this['btnHome']['initPos']['x']=_0x1c3549-this['offsetX'],this['btnHome']['initPos']['y']=_0x33606f):(_0x1c3549=_0x113238['x']+(this['bgPopup']['width']/0x2-this['imageButtonPlay']['width']/0x2-this['imageButtonHome']['width']-0x14)*ig['game']['tmpScale'],_0x33606f=_0x113238['y']+(this['bgPopup']['height']-0x23-this['imageButtonHome']['height'])*ig['game']['tmpScale'],this['btnHome']['initPos']['x']=_0x1c3549-this['offsetX'],this['btnHome']['initPos']['y']=_0x33606f,_0x1c3549=_0x113238['x']+(this['bgPopup']['width']/0x2-this['imageButtonPlay']['width']/0x2)*ig['game']['tmpScale'],this['btnPlay']['initPos']['x']=_0x1c3549-this['offsetX'],this['btnPlay']['initPos']['y']=_0x33606f,_0x1c3549=_0x113238['x']+(this['bgPopup']['width']/0x2+this['imageButtonPlay']['width']/0x2+0x14)*ig['game']['tmpScale'],this['btnRestart']['initPos']['x']=_0x1c3549-this['offsetX'],this['btnRestart']['initPos']['y']=_0x33606f);
this['ctx']['restore']();

}
},'update':function(){
this['parent']();
this['size']['x']=ig['responsive']['width'];
this['size']['y']=ig['responsive']['height'];

},'show':function(){
this['visible']=!0x0;
this['zIndex']=this['manager']['zIndex']+0x5;
this['btnBGM']['zIndex']=this['zIndex']+0x1;
this['btnBGM']['oldZIndex']=this['zIndex']+0x1;
this['btnBGM']['fastShow']();
this['btnSFX']['zIndex']=this['zIndex']+0x1;
this['btnSFX']['oldZIndex']=this['zIndex']+0x1;
this['btnSFX']['fastShow']();
this['btnHome']['zIndex']=this['zIndex']+0x1;
this['btnHome']['oldZIndex']=this['zIndex']+0x1;
this['btnHome']['fastShow']();
this['isSettings']||(this['btnPlay']['zIndex']=this['zIndex']+0x1,this['btnPlay']['oldZIndex']=this['zIndex']+0x1,this['btnPlay']['fastShow'](),this['btnRestart']['zIndex']=this['zIndex']+0x1,this['btnRestart']['oldZIndex']=this['zIndex']+0x1,this['btnRestart']['fastShow']());
ig['game']['sortEntitiesDeferred']();
this['offsetX']=ig['system']['width']/0x2+this['bgPopup']['width']/0x2;
this['tween']({
'alpha':0x1,'offsetX':0x0
},0.3,{
'easing':ig['Tween']['Easing']['Cubic']['EaseIn']
})['start']();

},'hide':function(_0xf66992){
this['tween']({
'alpha':0x0,'offsetX':-ig['system']['width']/0x2-this['bgPopup']['width']/0x2
},0.3,{
'easing':ig['Tween']['Easing']['Cubic']['EaseIn'],'onComplete':function(){
this['zIndex']=-0x1;
ig['game']['sortEntitiesDeferred']();
this['visible']=!0x1;
this['btnBGM']['fastHide']();
this['btnSFX']['fastHide']();
this['btnHome']['fastHide']();
this['isSettings']||(this['btnPlay']['fastHide'](),this['btnRestart']['fastHide']());
_0xf66992&&_0xf66992();

}['bind'](this)
})['start']();

},'onButtonReleased':function(_0x17c7fd){
switch(_0x17c7fd){
case'home':this['isSettings']?(this['hide'](),this['manager']['clickableLayer']&&this['manager']['clickableLayer']['show']()):this['hide'](function(){
ig['game']['stopShake']();
ig['game']['director']['jumpTo'](LevelHome);

}['bind'](this));
ig['game']['playSfx']('popup');
break;
case'resume':this['hide']();
ig['game']['playSfx']('popup');
this['manager']['onButtonReleased'](_0x17c7fd);
break;
case'restart':this['hide'](function(){
ig['game']['stopShake']();
ig['game']['director']['reloadLevel']();

}['bind'](this));
ig['game']['playSfx']('popup');
break;
case'bgm':0x0==ig['game']['sessionData']['music']?(ig['soundHandler']['bgmPlayer']['volume'](ig['game']['musicOn']),ig['game']['save']('music',ig['game']['musicOn'])):(ig['soundHandler']['bgmPlayer']['volume'](0x0),ig['game']['save']('music',0x0));
_0x17c7fd=_STRINGS['Game']['OFF'];
var _0x47e141=this['imageBtnOff'];
0x0!=ig['game']['sessionData']['music']&&(_0x17c7fd=_STRINGS['Game']['ON'],_0x47e141=this['imageBtnOn']);
this['btnBGM']['setText'](_0x17c7fd);
this['btnBGM']['imageEnabled']=_0x47e141;
ig['game']['playSfx']('click');
break;
case'sfx':0x0==ig['game']['sessionData']['sound']?(ig['game']['playSfx']('click'),ig['soundHandler']['sfxPlayer']['volume'](ig['game']['soundOn']),ig['game']['save']('sound',ig['game']['soundOn'])):(ig['soundHandler']['sfxPlayer']['volume'](0x0),ig['game']['save']('sound',0x0)),_0x17c7fd=_STRINGS['Game']['OFF'],_0x47e141=this['imageBtnOff'],0x0!=ig['game']['sessionData']['sound']&&(_0x17c7fd=_STRINGS['Game']['ON'],_0x47e141=this['imageBtnOn']),this['btnSFX']['setText'](_0x17c7fd),this['btnSFX']['imageEnabled']=_0x47e141;

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.games.count-down')['requires']('impact.entity')['defines'](function(){
EntityCountDown=ig['Entity']['extend']({
'manager':null,'alpha':0x0,'count':0x3,'init':function(_0x563513,_0x73ce27,_0x310e95){
this['parent'](_0x563513,_0x73ce27,_0x310e95);
this['zIndex']=this['manager']['zIndex']+0x2;
ig['game']['sortEntitiesDeferred']();
this['ctx']=ig['system']['context'];

},'draw':function(){
this['parent']();
this['ctx']['save']();
this['ctx']['globalAlpha']=this['alpha'];
this['ctx']['scale'](ig['game']['tmpScale'],ig['game']['tmpScale']);
this['ctx']['font']='144px\x20nexabold,sans-serif';
this['ctx']['fillStyle']='#fffcdb';
this['ctx']['textAlign']='center';
this['ctx']['textBaseline']='bottom';
var _0x552242=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],'bottom');
this['ctx']['fillText'](this['count']+'',_0x552242['x']/ ig['game']['tmpScale'],_0x552242['y']/ ig['game']['tmpScale']);
this['ctx']['restore']();

},'start':function(_0x403484){
if(0x0==this['count'])null!=_0x403484&&_0x403484(),this['count']=0x3;
else{
this['alpha']=0x0;
this['pos']['x']=0x0;
this['pos']['y']=-ig['system']['height']/0x2;
var _0xc0534f=this['tween']({
'pos':{
'y':this['pos']['y']-0x64
},'alpha':0x1
},0.3,{
'onComplete':function(){
ig['game']['playSfx']('tick');

}['bind'](this)
}),_0x5c3d04=this['tween']({
'alpha':0x0
},0.2,{
'delay':0.5,'onComplete':function(){
this['count']--;
this['start'](_0x403484);

}['bind'](this)
});
_0xc0534f['chain'](_0x5c3d04);
_0xc0534f['start']();

}
},'stop':function(){
this['stopTweens']();
this['alpha']=0x0;
this['count']=0x3;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.games.popup-game-over')['requires']('impact.entity','game.entities.buttons.button-hover-clicked-text')['defines'](function(){
EntityPopupGameOver=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'bgPopup':new ig['Image']('media/graphics/games/bg-popup.png'),'imageButtonHome':new ig['Image']('media/graphics/games/button-home.png'),'imageButtonRestart':new ig['Image']('media/graphics/games/button-restart.png'),'ctx':null,'manager':null,'alpha':0x0,'visible':!0x1,'offsetX':0x0,'init':function(_0x28a192,_0x4581b5,_0x2fb9ad){
this['parent'](_0x28a192,_0x4581b5,_0x2fb9ad);
this['ctx']=ig['system']['context'];
this['pos']['x']=0x0;
this['pos']['y']=0x0;
this['zIndex']=-0x1;
ig['game']['sortEntitiesDeferred']();
this['btnHome']=ig['game']['spawnEntity'](EntityButtonHoverClicked,0x0,0x0,{
'manager':this,'image':this['imageButtonHome'],'btnId':'home','align':'TOP_LEFT','anchor':'center','setAnchor':!0x1
});
this['btnRestart']=ig['game']['spawnEntity'](EntityButtonHoverClicked,0x0,0x0,{
'manager':this,'image':this['imageButtonRestart'],'btnId':'restart','align':'TOP_LEFT','anchor':'center','setAnchor':!0x1
});
this['btnHome']['alpha']=this['alpha'];
this['btnRestart']['alpha']=this['alpha'];

},'draw':function(){
if(this['visible']){
this['parent']();
this['btnHome']['alpha']=this['alpha'];
this['btnRestart']['alpha']=this['alpha'];
this['ctx']['save']();
this['ctx']['globalAlpha']=this['alpha'];
this['ctx']['fillStyle']='rgba(0,0,0,0.5)';
this['ctx']['fillRect'](0x0,0x0,this['size']['x'],this['size']['y']);
this['ctx']['scale'](ig['game']['tmpScale'],ig['game']['tmpScale']);
var _0x1a7581=ig['responsive']['toAnchor'](-this['bgPopup']['width']/0x2*ig['game']['tmpScale'],-this['bgPopup']['height']/0x2*ig['game']['tmpScale'],'center');
this['bgPopup']['draw'](_0x1a7581['x']/ ig['game']['tmpScale']-this['offsetX'],_0x1a7581['y']/ ig['game']['tmpScale']);
var _0x2cdf8c=_STRINGS['Game']['GameOver'];
this['ctx']['font']='40px\x20nexabold,sans-serif';
this['ctx']['fillStyle']='#fff7be';
this['ctx']['textAlign']='center';
this['ctx']['textBaseline']='top';
var _0x59f5fa=_0x1a7581['x']+this['bgPopup']['width']/0x2*ig['game']['tmpScale'],_0x587625=_0x1a7581['y']+0x32*ig['game']['tmpScale'];
this['ctx']['fillText'](_0x2cdf8c,_0x59f5fa/ ig['game']['tmpScale']-this['offsetX'],_0x587625/ ig['game']['tmpScale']);
_0x587625=_0x1a7581['y']+0x65*ig['game']['tmpScale'];
this['ctx']['fillStyle']='#02d7fe';
this['ctx']['font']='28px\x20nexabold,arial';
this['ctx']['textAlign']='center';
this['ctx']['textBaseline']='top';
this['ctx']['fillText'](_STRINGS['Game']['Score'],_0x59f5fa/ ig['game']['tmpScale']-this['offsetX'],_0x587625/ ig['game']['tmpScale']);
_0x587625=_0x1a7581['y']+0x87*ig['game']['tmpScale'];
this['ctx']['fillStyle']='#fff7be';
this['ctx']['font']='48px\x20nexabold,arial';
this['ctx']['fillText'](this['manager']['score'],_0x59f5fa/ ig['game']['tmpScale']-this['offsetX'],_0x587625/ ig['game']['tmpScale']);
_0x587625=_0x1a7581['y']+0xc6*ig['game']['tmpScale'];
this['ctx']['fillStyle']='#02d7fe';
this['ctx']['font']='28px\x20nexabold,arial';
this['ctx']['fillText'](_STRINGS['Game']['Best'],_0x59f5fa/ ig['game']['tmpScale']-this['offsetX'],_0x587625/ ig['game']['tmpScale']);
_0x587625=_0x1a7581['y']+0xe8*ig['game']['tmpScale'];
this['ctx']['fillStyle']='#fff7be';
this['ctx']['font']='28px\x20nexabold,arial';
this['ctx']['fillText'](ig['game']['sessionData']['bestScore'],_0x59f5fa/ ig['game']['tmpScale']-this['offsetX'],_0x587625/ ig['game']['tmpScale']);
_0x59f5fa=_0x1a7581['x']+0x56*ig['game']['tmpScale'];
_0x587625=_0x1a7581['y']+0x10c*ig['game']['tmpScale'];
this['btnHome']['initPos']['x']=_0x59f5fa-this['offsetX'];
this['btnHome']['initPos']['y']=_0x587625;
_0x59f5fa=_0x1a7581['x']+0xd8*ig['game']['tmpScale'];
this['btnRestart']['initPos']['x']=_0x59f5fa-this['offsetX'];
this['btnRestart']['initPos']['y']=_0x587625;
this['ctx']['restore']();

}
},'update':function(){
this['parent']();
this['size']['x']=ig['responsive']['width'];
this['size']['y']=ig['responsive']['height'];

},'show':function(){
this['visible']=!0x0;
this['zIndex']=this['manager']['zIndex']+0x4;
this['btnHome']['zIndex']=this['zIndex']+0x1;
this['btnHome']['oldZIndex']=this['zIndex']+0x1;
this['btnHome']['fastShow']();
this['btnRestart']['zIndex']=this['zIndex']+0x1;
this['btnRestart']['oldZIndex']=this['zIndex']+0x1;
this['btnRestart']['fastShow']();
ig['game']['sortEntitiesDeferred']();
this['offsetX']=ig['system']['width']/0x2+this['bgPopup']['width']/0x2;
this['tween']({
'alpha':0x1,'offsetX':0x0
},0.3,{
'easing':ig['Tween']['Easing']['Cubic']['EaseIn']
})['start']();

},'hide':function(_0x1db81e){
this['tween']({
'alpha':0x0,'offsetX':-ig['system']['width']/0x2-this['bgPopup']['width']/0x2
},0.3,{
'easing':ig['Tween']['Easing']['Cubic']['EaseIn'],'onComplete':function(){
this['zIndex']=-0x1;
ig['game']['sortEntitiesDeferred']();
this['visible']=!0x1;
this['btnHome']['fastHide']();
this['btnRestart']['fastHide']();
_0x1db81e&&_0x1db81e();

}['bind'](this)
})['start']();

},'onButtonReleased':function(_0x5d1ada){
switch(_0x5d1ada){
case'home':this['hide'](function(){
ig['game']['director']['jumpTo'](LevelHome);

}['bind'](this));
ig['game']['playSfx']('popup');
break;
case'restart':this['hide'](function(){
ig['game']['director']['reloadLevel']();

}['bind'](this)),ig['game']['playSfx']('popup');

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.games.tutorial')['requires']('impact.entity')['defines'](function(){
EntityTutorial=ig['Entity']['extend']({
'manager':null,'ctx':null,'alpha':0x0,'shown':!0x1,'init':function(_0x6c9c29,_0x2522f5,_0xbdf1ff){
this['parent'](_0x6c9c29,_0x2522f5,_0xbdf1ff);
this['zIndex']=this['manager']['zIndex']+0x4;
ig['game']['sortEntitiesDeferred']();
this['ctx']=ig['system']['context'];

},'draw':function(){
if(this['shown']){
this['parent']();
this['ctx']['save']();
this['ctx']['globalAlpha']=this['alpha'];
this['ctx']['scale'](ig['game']['tmpScale'],ig['game']['tmpScale']);
var _0x296706=ig['responsive']['toAnchor'](0x0,-0x96*ig['game']['tmpScale'],'bottom');
this['ctx']['fillStyle']='#fffcdb';
this['ctx']['font']='56px\x20nexabold,arial';
this['ctx']['textAlign']='center';
this['ctx']['fillText'](_STRINGS['Game']['TapToStart'],_0x296706['x']/ ig['game']['tmpScale'],_0x296706['y']/ ig['game']['tmpScale']);
this['ctx']['restore']();

}
},'show':function(){
this['shown']=!0x0;
this['alpha']=0x0;
this['tween']({
'alpha':0x1
},0.2,{
'loop':ig['Tween']['Loop']['Reverse']
})['start']();

},'hide':function(){
this['shown']=!0x1;
this['stopTweens']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.games.ornament')['requires']('impact.entity')['defines'](function(){
EntityOrnament=ig['Entity']['extend']({
'manager':null,'ctx':null,'state':0x0,'image':null,'images':[new ig['Image']('media/graphics/games/orn/orn1.png'),new ig['Image']('media/graphics/games/orn/orn2.png'),new ig['Image']('media/graphics/games/orn/orn3.png'),new ig['Image']('media/graphics/games/orn/orn4.png'),new ig['Image']('media/graphics/games/orn/orn5.png'),new ig['Image']('media/graphics/games/orn/orn6.png')],'wallOffset':0x0,'init':function(_0x4b52be,_0x2f6b72,_0x11a943){
this['parent'](_0x4b52be,_0x2f6b72,_0x11a943);
this['image']=this['images'][Math['floor'](Math['random']()*this['images']['length'])];
this['size']['x']=this['image']['width'];
this['size']['y']=this['image']['height'];
this['ctx']=ig['system']['context'];
this['zIndex']=this['manager']['zIndex']+0x1;
ig['game']['sortEntitiesDeferred']();
this['maxVel']['y']=this['manager']['targetSpeed'];
this['vel']['y']=this['manager']['speed'];

},'draw':function(){
this['parent']();
ig['system']['width']<=ig['system']['height']||(this['ctx']['save'](),0x1==this['state']?(this['pos']['x']=this['manager']['rightWall']['getPosX']()+this['wallOffset'],this['ctx']['translate'](this['size']['x'],0x0),this['ctx']['scale'](-0x1,0x1),this['image']['draw'](-this['pos']['x'],this['pos']['y'])):(this['pos']['x']=this['manager']['leftWall']['getPosX']()+this['wallOffset'],this['image']['draw'](this['pos']['x'],this['pos']['y'])),this['ctx']['restore'](),this['pos']['y']>0x3*ig['system']['height']&&(this['manager']['ornaments']['shift'](),this['kill']()));

},'setPosition':function(_0x3689ca,_0x143ed9){
this['pos']['y']=_0x143ed9;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.game-controller')['requires']('impact.entity','game.entities.games.wall','game.entities.games.player','game.entities.games.obstacle','game.entities.games.pwr-jetpack','game.entities.games.pwr-bubble','game.entities.games.popup-paused-settings','game.entities.games.count-down','game.entities.games.popup-game-over','game.entities.games.tutorial','game.entities.games.ornament')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'bgImg':new ig['Image']('media/graphics/games/bg.png'),'leftWall':null,'rightWall':null,'player':null,'skipSpace':0x122,'obsSpace':[0xfa,0x15e],'obsIntensity':0.5,'obsIntensityMax':0x1,'obsIntensityIncrement':0.1,'obsIntensityIncInterval':0x19,'obsIntensityIncIntervalInc':0x32,'score':0x0,'scoreIncrementInterval':0x64,'distance':0x0,'maxSpeed':0x3b6,'initSpeed':0x190,'speed':0x190,'targetSpeed':0x190,'ctx':null,'lastItem':null,'obstacles':[],'obstacleMetas':[{
'img':new ig['Image']('media/graphics/games/obs/ac.png'),'offX':0x0,'obsOffset':{
'x':0xa,'y':0x14
}
},{
'img':new ig['Image']('media/graphics/games/obs/balcony1.png'),'offX':0x0,'obsOffset':{
'x':0x14,'y':0x28
}
},{
'img':new ig['Image']('media/graphics/games/obs/balcony2.png'),'offX':0x0,'obsOffset':{
'x':0x14,'y':0x32
}
},{
'img':new ig['Image']('media/graphics/games/obs/balcony-cat.png'),'offX':0x0,'obsOffset':{
'x':0x14,'y':0x28
}
},{
'img':new ig['Image']('media/graphics/games/obs/balcony-stairs.png'),'offX':0x0,'obsOffset':{
'x':0x1e,'y':0x28
}
},{
'img':new ig['Image']('media/graphics/games/obs/billboard.png'),'offX':0x0,'obsOffset':{
'x':0x14,'y':0x32
}
},{
'img':new ig['Image']('media/graphics/games/obs/cleaner.png'),'offX':0x0,'obsOffset':{
'x':0x1e,'y':0x28
}
},{
'img':new ig['Image']('media/graphics/games/obs/pipe.png'),'offX':0x0,'obsOffset':{
'x':0xa,'y':0x14
}
},{
'img':new ig['Image']('media/graphics/games/obs/plant.png'),'offX':0x0,'obsOffset':{
'x':0xa,'y':0xa
}
},{
'img':new ig['Image']('media/graphics/games/obs/scaffolding.png'),'offX':0x0,'obsOffset':{
'x':0x1e,'y':0x28
}
}],'lastSide':-0x1,'similarSideCount':0x0,'obsChances':0.85,'pwrUpChances':0.15,'powerUps':[],'pwrUpType':['jetpack','bubble'],'incrementSpeed':0x64,'incrementSpeedInterval':0x19,'incrementSpeedIntervalInc':0x32,'incrementSpeedTime':0x3,'increasingSpeed':!0x1,'increasingSpeedTween':null,'tmpScoreSpeed':0x0,'gameStarted':!0x1,'gamePaused':!0x1,'gameOver':!0x1,'imageBtnPause':new ig['Image']('media/graphics/games/button-pause.png'),'popupSettings':null,'countDown':null,'popupGameover':null,'tutorial':null,'ornaments':[],'lastOrnament':null,'tmpSpeed4SpeedUpJetpack':0x0,'tmpTargetSpeed4SpeedUpJetpack':0x0,'speedUpJetpackTween':null,'scoreOffsetY':0x96,'scoreTween':null,'init':function(_0x8c5ca,_0x1089c0,_0x2aa0d0){
this['parent'](_0x8c5ca,_0x1089c0,_0x2aa0d0);
ig['global']['wm']||(this['ctx']=ig['system']['context'],this['btnPaused']=ig['game']['spawnEntity'](EntityButtonHoverClicked,-0xd,0xd,{
'manager':this,'image':this['imageBtnPause'],'btnId':'pause','align':'TOP_RIGHT','anchor':'top-right'
}),this['btnPaused']['zIndex']=this['zIndex']+0x2,this['btnPaused']['oldZIndex']=this['btnPaused']['zIndex'],this['leftWall']=ig['game']['spawnEntity'](EntityWall,0x0,0x0,{
'manager':this,'position':-0x1,'speed':this['speed']
}),this['rightWall']=ig['game']['spawnEntity'](EntityWall,0x0,0x0,{
'manager':this,'position':0x1,'speed':this['speed']
}),this['player']=ig['game']['spawnEntity'](EntityPlayer,0x0,0x0,{
'manager':this
}),ig['input']['bind'](ig['KEY']['SPACE'],'jump'),this['tutorial']=ig['game']['spawnEntity'](EntityTutorial,0x0,0x0,{
'manager':this
}),this['popupSettings']=ig['game']['spawnEntity'](EntityPopupPausedSettings,0x0,0x0,{
'manager':this,'isSettings':!0x1
}),this['popupGameover']=ig['game']['spawnEntity'](EntityPopupGameOver,0x0,0x0,{
'manager':this
}),this['countDown']=ig['game']['spawnEntity'](EntityCountDown,0x0,0x0,{
'manager':this
}),ig['game']['sortEntitiesDeferred']());

},'draw':function(){
if(!ig['global']['wm']){
this['parent']();
this['size']['x']=ig['system']['width'];
this['size']['y']=ig['system']['height'];
this['pos']['x']=0x0;
this['pos']['y']=0x0;
var _0x1fed02=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x5a13f3=ig['responsive']['fillScale'];
ig['responsive']['drawScaledImage'](this['bgImg'],_0x1fed02['x'],_0x1fed02['y'],_0x5a13f3,_0x5a13f3,0.5,0.5);
_0x1fed02=ig['responsive']['toAnchor'](0x0,0x25,'top');
this['ctx']['save']();
this['ctx']['fillStyle']='#fffcdb';
this['ctx']['font']='96px\x20nexabold,arial';
this['ctx']['textAlign']='center';
this['ctx']['textBaseline']='top';
this['ctx']['fillText'](this['score'],_0x1fed02['x'],_0x1fed02['y']-this['scoreOffsetY']);
this['ctx']['restore']();

}
},'update':function(){
this['parent']();
if(!ig['global']['wm']&&!this['gamePaused']&&!this['gameOver']&&(ig['input']['pressed']('jump')&&this['doPlayerJump'](),this['distance']+=this['speed']*ig['system']['tick'],this['distance']>=this['scoreIncrementInterval']&&(this['distance']-=this['scoreIncrementInterval'],ig['system']['width']>ig['system']['height']&&this['generateOrnament'](),this['gameStarted']&&(this['score']++,this['tmpScoreSpeed']++,this['score']>this['obsIntensityIncInterval']&&(this['obsIntensity']+=this['obsIntensityIncrement'],this['obsIntensity']>this['obsIntensityMax']&&(this['obsIntensity']=this['obsIntensityMax']),this['obsIntensityIncInterval']+=this['obsIntensityIncIntervalInc']),this['generateObstacle'](),this['tmpScoreSpeed']>this['incrementSpeedInterval']&&!this['player']['flying']&&(this['tmpScoreSpeed']=0x0,this['incrementSpeedInterval']+=this['incrementSpeedIntervalInc'],this['increaseTheSpeed']()))),this['increasingSpeed'])){
this['leftWall']['speed']=this['speed'];
this['rightWall']['speed']=this['speed'];
for(var _0x5712f1=0x0;
_0x5712f1<this['obstacles']['length'];
_0x5712f1++)this['obstacles'][_0x5712f1]['maxVel']['y']=this['targetSpeed'],this['obstacles'][_0x5712f1]['vel']['y']=this['speed'];
for(_0x5712f1=0x0;
_0x5712f1<this['powerUps']['length'];
_0x5712f1++)this['powerUps'][_0x5712f1]['maxVel']['y']=this['targetSpeed'],this['powerUps'][_0x5712f1]['vel']['y']=this['speed'];
for(_0x5712f1=0x0;
_0x5712f1<this['ornaments']['length'];
_0x5712f1++)this['ornaments'][_0x5712f1]['maxVel']['y']=this['targetSpeed'],this['ornaments'][_0x5712f1]['vel']['y']=this['speed'];

}
},'clicked':function(){
this['doPlayerJump']();

},'doPlayerJump':function(){
!this['gamePaused']&&!this['gameOver']&&(this['player']['jump'](),this['player']['started']&&!this['gameStarted']&&(this['generateObstacle'](),this['gameStarted']=!0x0,this['showScore']()),this['tutorial']['shown']&&this['tutorial']['hide']());

},'generateOrnament':function(){
if(!(null!=this['lastOrnament']&&-0x5dc>this['lastOrnament']['pos']['y']))for(var _0x46b581=0x0,_0xee7e8a=0x0;
0x5>_0xee7e8a;
_0xee7e8a++){
var _0x5bc27e=!0x1;
0.4>=Math['random']()&&(_0x5bc27e=!0x0);
if(_0x5bc27e){
_0x5bc27e=ig['game']['spawnEntity'](EntityOrnament,0x0,0x0,{
'manager':this
});
this['ornaments']['push'](_0x5bc27e);
var _0x27aec5=0x0,_0x1f840e=0x0,_0x27aec5=Math['round'](Math['random']()),_0x1f840e=[0x64,0xc8,0x12c],_0x1f840e=_0x1f840e[Math['floor'](Math['random']()*_0x1f840e['length'])];
0x0==_0x27aec5?(_0x27aec5=this['leftWall']['getPosX']()-_0x1f840e-_0x5bc27e['size']['x'],_0x5bc27e['state']=-0x1,_0x5bc27e['wallOffset']=-_0x1f840e-_0x5bc27e['size']['x']):(_0x27aec5=this['rightWall']['getPosX']()+_0x1f840e,_0x5bc27e['state']=0x1,_0x5bc27e['wallOffset']=_0x1f840e);
_0x1f840e=null==this['lastOrnament']?-0xe1-_0x5bc27e['size']['y']:this['lastOrnament']['pos']['y']-_0x46b581-_0x5bc27e['size']['y']-0x177;
_0x5bc27e['setPosition'](_0x27aec5,_0x1f840e);
this['lastOrnament']=_0x5bc27e;
_0x46b581=0x0;

}else _0x46b581+=0xfa;

}
},'generateObstacle':function(){
if(!(null!=this['lastItem']&&-0x5dc>this['lastItem']['pos']['y']))for(var _0xfa280f=!0x1,_0x4d27ec=0x0;
0x5>_0x4d27ec;
_0x4d27ec++){
var _0x1b0c34=!0x1;
Math['random']()<=this['obsIntensity']&&(_0x1b0c34=!0x0);
if(_0x1b0c34){
var _0x384a78,_0x1b0c34=!0x1;
if(Math['random']()<=this['obsChances']||_0xfa280f)_0x384a78=this['obstacleMetas'][Math['floor'](Math['random']()*this['obstacleMetas']['length'])],_0x384a78=ig['game']['spawnEntity'](EntityObstacle,0x0,0x0,{
'manager':this,'image':_0x384a78['img'],'offX':_0x384a78['offX'],'offset':_0x384a78['obsOffset']
}),this['obstacles']['push'](_0x384a78);
else{
var _0x1b0c34=_0xfa280f=!0x0,_0x13e123=this['pwrUpType'][Math['floor'](Math['random']()*this['pwrUpType']['length'])];
'jetpack'==_0x13e123?(_0x384a78=ig['game']['spawnEntity'](EntityPwrJetpack,0x0,0x0,{
'manager':this
}),this['powerUps']['push'](_0x384a78)):'bubble'==_0x13e123&&(_0x384a78=ig['game']['spawnEntity'](EntityPwrBubble,0x0,0x0,{
'manager':this
}),this['powerUps']['push'](_0x384a78));

}var _0x10a461=0x0,_0x13e123=Math['round'](Math['random']());
_0x1b0c34||(this['lastSide']==_0x13e123?this['similarSideCount']++:this['similarSideCount']=0x1,0x3==this['similarSideCount']&&(_0x13e123=0x0==_0x13e123?0x1:0x0,this['similarSideCount']=0x1),this['lastSide']=_0x13e123);
0x0==_0x13e123?(_0x13e123=this['leftWall']['getPosX'](),_0x384a78['state']=-0x1):(_0x13e123=this['rightWall']['getPosX']()-_0x384a78['size']['x'],_0x384a78['state']=0x1);
null==this['lastItem']?_0x10a461=-0x64-_0x384a78['size']['y']:(_0x1b0c34=this['obsSpace'][Math['floor'](Math['random']()*this['obsSpace']['length'])],this['player']['flying']&&(_0x1b0c34*=1.5),_0x10a461=this['lastItem']['pos']['y']-_0x1b0c34-_0x384a78['size']['y']-this['skipSpace']);
_0x384a78['setPosition'](_0x13e123,_0x10a461);
this['lastItem']=_0x384a78;
this['skipSpace']=0x0;

}else this['skipSpace']+=0x122;

}
},'increaseTheSpeed':function(){
this['targetSpeed']=this['speed']+this['incrementSpeed'];
this['targetSpeed']>this['maxSpeed']&&(this['targetSpeed']=this['maxSpeed']);
this['increasingSpeed']=!0x0;
null!=this['increasingSpeedTween']&&this['increasingSpeedTween']['stop']();
this['increasingSpeedTween']=this['tween']({
'speed':this['targetSpeed']
},this['incrementSpeedTime'],{
'onComplete':function(){
this['increasingSpeed']=!0x1;
this['increasingSpeedTween']=null;

}['bind'](this)
});
this['increasingSpeedTween']['start']();
console['log']('increase\x20speed');

},'pauseItemMovement':function(){
for(var _0x36f7b0=0x0;
_0x36f7b0<this['obstacles']['length'];
_0x36f7b0++)this['obstacles'][_0x36f7b0]['vel']['y']=0x0;
for(_0x36f7b0=0x0;
_0x36f7b0<this['powerUps']['length'];
_0x36f7b0++)this['powerUps'][_0x36f7b0]['vel']['y']=0x0;
for(_0x36f7b0=0x0;
_0x36f7b0<this['ornaments']['length'];
_0x36f7b0++)this['ornaments'][_0x36f7b0]['vel']['y']=0x0;

},'resumeItemMovement':function(){
for(var _0x1387c8=0x0;
_0x1387c8<this['obstacles']['length'];
_0x1387c8++)this['obstacles'][_0x1387c8]['vel']['y']=this['speed'];
for(_0x1387c8=0x0;
_0x1387c8<this['powerUps']['length'];
_0x1387c8++)this['powerUps'][_0x1387c8]['vel']['y']=this['speed'];
for(_0x1387c8=0x0;
_0x1387c8<this['ornaments']['length'];
_0x1387c8++)this['ornaments'][_0x1387c8]['vel']['y']=this['speed'];

},'doGameOver':function(){
this['btnPaused']['hide']();
this['gameOver']=!0x0;
this['stopTweens']();
this['speed']=0x0;
this['leftWall']['speed']=this['speed'];
this['rightWall']['speed']=this['speed'];
for(var _0x333b70=0x0;
_0x333b70<this['obstacles']['length'];
_0x333b70++)this['obstacles'][_0x333b70]['maxVel']['y']=this['speed'],this['obstacles'][_0x333b70]['vel']['y']=this['speed'];
for(_0x333b70=0x0;
_0x333b70<this['powerUps']['length'];
_0x333b70++)this['powerUps'][_0x333b70]['maxVel']['y']=this['speed'],this['powerUps'][_0x333b70]['vel']['y']=this['speed'];
for(_0x333b70=0x0;
_0x333b70<this['ornaments']['length'];
_0x333b70++)this['ornaments'][_0x333b70]['maxVel']['y']=this['speed'],this['ornaments'][_0x333b70]['vel']['y']=this['speed'];
this['scoreShown']&&this['hideScore']();

},'playerFall':function(){
this['leftWall']['speed']=-0x44c;
this['rightWall']['speed']=-0x44c;
for(var _0x24f966=0x0;
_0x24f966<this['obstacles']['length'];
_0x24f966++)this['obstacles'][_0x24f966]['maxVel']['y']=-0x44c,this['obstacles'][_0x24f966]['vel']['y']=-0x44c;
for(_0x24f966=0x0;
_0x24f966<this['powerUps']['length'];
_0x24f966++)this['powerUps'][_0x24f966]['maxVel']['y']=-0x44c,this['powerUps'][_0x24f966]['vel']['y']=-0x44c;
for(_0x24f966=0x0;
_0x24f966<this['ornaments']['length'];
_0x24f966++)this['ornaments'][_0x24f966]['maxVel']['y']=-0x44c,this['ornaments'][_0x24f966]['vel']['y']=-0x44c;

},'showGameOver':function(){
this['score']>ig['game']['sessionData']['bestScore']&&ig['game']['save']('bestScore',this['score']);
ig['game']['save']('score',this['score']);
this['popupGameover']['show']();
ig['game']['playSfx']('popup');

},'pause':function(){
this['gamePaused']=!0x0;
this['pauseItemMovement']();
this['leftWall']['speed']=0x0;
this['rightWall']['speed']=0x0;
this['player']['pause']();
null!=this['increasingSpeedTween']&&this['increasingSpeedTween']['pause']();
null!=this['speedUpJetpackTween']&&this['speedUpJetpackTween']['pause']();
this['gameStarted']?this['scoreShown']&&this['hideScore']():this['tutorial']['hide']();

},'resume':function(){
this['gamePaused']=!0x1;
this['resumeItemMovement']();
this['leftWall']['speed']=this['speed'];
this['rightWall']['speed']=this['speed'];
this['player']['resume']();
null!=this['speedUpJetpackTween']&&this['speedUpJetpackTween']['resume']();
null!=this['increasingSpeedTween']&&null==this['speedUpJetpackTween']&&this['increasingSpeedTween']['resume']();
this['gameStarted']?this['showScore']():this['tutorial']['show']();

},'onButtonReleased':function(_0x223680){
switch(_0x223680){
case'pause':this['countDown']['stop']();
this['pause']();
ig['game']['pauseShake']();
this['popupSettings']['show']();
ig['game']['playSfx']('popup');
break;
case'resume':this['countDown']['start'](function(){
this['resume']();
ig['game']['resumeShake']();

}['bind'](this));

}
},'speedUpJetpack':function(){
null!=this['increasingSpeedTween']&&this['increasingSpeedTween']['pause']();
this['tmpSpeed4SpeedUpJetpack']=this['speed'];
this['tmpTargetSpeed4SpeedUpJetpack']=this['targetSpeed'];
this['increasingSpeed']=!0x0;
this['targetSpeed']=0x4*this['initSpeed'];
this['speed']=0x4*this['initSpeed'];
this['speedUpJetpackTween']=this['tween']({

},this['player']['flyingTime'],{
'onComplete':function(){
this['speed']=this['tmpSpeed4SpeedUpJetpack'];
this['targetSpeed']=this['tmpTargetSpeed4SpeedUpJetpack'];
this['resumeItemMovement']();
this['leftWall']['speed']=this['speed'];
this['rightWall']['speed']=this['speed'];
null!=this['increasingSpeedTween']?this['increasingSpeedTween']['resume']():increasingSpeed=!0x1;
this['speedUpJetpackTween']=null;

}['bind'](this)
});
this['speedUpJetpackTween']['start']();

},'showScore':function(){
null!=this['scoreTween']&&this['scoreTween']['stop']();
this['scoreOffsetY']=0x96;
this['scoreTween']=this['tween']({
'scoreOffsetY':0x0
},0.3,{
'easing':ig['Tween']['Easing']['Cubic']['EaseIn'],'onComplete':function(){
this['scoreShown']=!0x0;

}['bind'](this)
});
this['scoreTween']['start']();

},'hideScore':function(){
null!=this['scoreTween']&&this['scoreTween']['stop']();
this['scoreOffsetY']=0x0;
this['scoreTween']=this['tween']({
'scoreOffsetY':0x96
},0.3,{
'easing':ig['Tween']['Easing']['Cubic']['EaseIn'],'onComplete':function(){
this['scoreShown']=!0x1;

}['bind'](this)
});
this['scoreTween']['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.game')['requires']('impact.image','game.entities.controllers.game-controller','game.entities.pointer')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGameController','x':0x214,'y':0x90
},{
'type':'EntityPointer','x':0x24c,'y':0x128
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.home-controller')['requires']('impact.entity','game.entities.buttons.button-hover-clicked','game.entities.buttons.button-hover-clicked','game.entities.games.popup-paused-settings')['defines'](function(){
EntityHomeController=ig['Entity']['extend']({
'bgImg':new ig['Image']('media/graphics/games/bg-menu-01.png'),'title':new ig['Image']('media/graphics/games/title.png'),'imageButtonExpand':new ig['Image']('media/graphics/games/button-maximize.png'),'imageButtonShrink':new ig['Image']('media/graphics/games/button-minimize.png'),'imageBtnText':new ig['Image']('media/graphics/games/btn-txt.png'),'buttons':{

},'popupSettings':null,'init':function(_0x5d89cd,_0x29c13a,_0x5cb934){
this['parent'](_0x5d89cd,_0x29c13a,_0x5cb934);
this['ctx']=ig['system']['context'];
_0x5d89cd=this['imageButtonExpand'];
ig['Fullscreen']['isFullscreen']()&&(_0x5d89cd=this['imageButtonShrink']);
ig['Fullscreen']['enableFullscreenButton']&&(this['buttons']['fullScreen']=ig['game']['spawnEntity'](EntityButtonHoverClicked,0xd,0xd,{
'manager':this,'image':_0x5d89cd,'btnId':'fullscreen','align':'TOP_LEFT','setAnchor':!0x0
}));
this['buttons']['play']=ig['game']['spawnEntity'](EntityButtonHoverClickedText,0x0,0x38,{
'manager':this,'image':this['imageBtnText'],'text':_STRINGS['Game']['Play'],'btnId':'start','align':'TOP_MIDDLE','anchor':'center','setAnchor':!0x0,'font':0x1c
});
this['buttons']['settings']=ig['game']['spawnEntity'](EntityButtonHoverClickedText,0x0,0x83,{
'manager':this,'image':this['imageBtnText'],'text':_STRINGS['Game']['Settings'],'btnId':'settings','align':'TOP_MIDDLE','anchor':'center','setAnchor':!0x0,'font':0x1c
});
this['buttons']['moreGames']=ig['game']['spawnEntity'](EntityButtonHoverClickedText,0x0,0xd2,{
'manager':this,'image':this['imageBtnText'],'text':_STRINGS['Game']['MoreGames'],'btnId':'moreGames','align':'TOP_MIDDLE','anchor':'center','setAnchor':!0x0,'font':0x1c
});
_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['buttons']['moreGames']['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['buttons']['moreGames']['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this['buttons']['moreGames'])):this['buttons']['moreGames']['kill']();
this['popupSettings']=ig['game']['spawnEntity'](EntityPopupPausedSettings,0x0,0x0,{
'manager':this
});

},'draw':function(){
this['parent']();
this['drawBg']();

},'update':function(){
this['parent']();
this['clickableLayer']&&this['clickableLayer']['update2'](this['buttons']['moreGames']['pos']['x'],this['buttons']['moreGames']['pos']['y'],this['buttons']['moreGames']['size']['x'],this['buttons']['moreGames']['size']['y']);

},'drawBg':function(){
var _0x233cb9=this['bgImg']['width'],_0x36e89e=this['bgImg']['height'];
this['bgImg']['width']<ig['responsive']['width']&&(_0x233cb9=ig['responsive']['width'],_0x36e89e=ig['responsive']['width']/this['bgImg']['width']*this['bgImg']['height']);
_0x36e89e<ig['responsive']['height']&&(_0x233cb9*=ig['responsive']['height']/_0x36e89e,_0x36e89e=ig['responsive']['height']);
this['ctx']['save']();
this['ctx']['drawImage'](this['bgImg']['data'],(ig['responsive']['width']-_0x233cb9)/0x2,(ig['responsive']['height']-_0x36e89e)/0x2,_0x233cb9,_0x36e89e);
this['ctx']['restore']();
this['ctx']['save']();
this['ctx']['scale'](ig['game']['tmpScale'],ig['game']['tmpScale']);
_0x233cb9=ig['responsive']['toAnchor'](0x0,0x0,'center');
this['title']['draw']((_0x233cb9['x']-this['title']['width']*ig['game']['tmpScale']/0x2)/ ig['game']['tmpScale'],(_0x233cb9['y']-0x5*this['title']['height']*ig['game']['tmpScale'])/ ig['game']['tmpScale']);
this['ctx']['restore']();

},'onButtonReleased':function(_0x3b3882){
switch(_0x3b3882){
case'start':ig['game']['director']['jumpTo'](LevelGame);
ig['game']['playSfx']('click');
break;
case'fullscreen':this['toggleFullscreen']();
ig['game']['playSfx']('click');
break;
case'settings':this['popupSettings']['show'](),ig['game']['playSfx']('popup'),this['clickableLayer']&&this['clickableLayer']['hide']();

}
},'toggleFullscreen':function(){
var _0x9d5f09=this['imageButtonExpand'];
ig['Fullscreen']['isFullscreen']()||(_0x9d5f09=this['imageButtonShrink']);
this['buttons']['fullScreen']['setImage'](_0x9d5f09);
ig['Fullscreen']['toggleFullscreen']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.home')['requires']('impact.image','game.entities.controllers.home-controller','game.entities.pointer')['defines'](function(){
LevelHome={
'entities':[{
'type':'EntityHomeController','x':0x214,'y':0x90
},{
'type':'EntityPointer','x':0x24c,'y':0x128
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.utils.random')['defines'](function(){
ig['random']={
'chance':function(_0x131d85){
return Math['random']()<_0x131d85;

},'bool':function(){
return 0.5>Math['random']();

},'int':function(_0x5d31c9,_0x2239a2){
return _0x5d31c9+Math['floor']((_0x2239a2-_0x5d31c9+0x1)*Math['random']());

},'float':function(_0x6d7744,_0x840ec9){
return _0x6d7744+(_0x840ec9-_0x6d7744)*Math['random']();

},'string':function(_0x4ee198,_0x410d6d){
void 0x0===_0x410d6d&&(_0x410d6d='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789');
for(var _0x4ff310='',_0x147bee=0x0;
_0x147bee<_0x4ee198;
_0x147bee++)_0x4ff310+=_0x410d6d['charAt'](Random['int'](0x0,_0x410d6d['length']-0x1));
return _0x4ff310;

},'fromArray':function(_0x48e6d3){
return null!=_0x48e6d3&&0x0<_0x48e6d3['length']?_0x48e6d3[this['int'](0x0,_0x48e6d3['length']-0x1)]:null;

},'shuffle':function(_0xa19402){
if(null!=_0xa19402)for(var _0x1fc295=0x0;
_0x1fc295<_0xa19402['length'];
_0x1fc295++){
var _0x36eb8b=this['int'](0x0,_0xa19402['length']-0x1),_0x50236f=_0xa19402[_0x1fc295];
_0xa19402[_0x1fc295]=_0xa19402[_0x36eb8b];
_0xa19402[_0x36eb8b]=_0x50236f;

}return _0xa19402;

}
};

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.spriter.spriter','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.game','game.levels.home','game.entities.utils.random','plugins.spriter.spriter')['defines'](function(){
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
'name':'MJS-Parkour-Climb','version':'1.0.0','frameworkVersion':'1.0.0','sessionData':{

},'io':null,'paused':![],'tweens':null,'soundOn':0.75,'musicOn':0.15,'init':function(){
this['tweens']=new ig['TweensHandler']();
this['setupMarketJsGameCenter']();
this['io']=new IoManager();
this['setupUrlParams']=new ig['UrlParameters']();
this['removeLoadingWheel']();
this['setupStorageManager']();
ig['soundHandler']['sfxPlayer']['volume'](ig['game']['sessionData']['sound']);
ig['soundHandler']['bgmPlayer']['volume'](ig['game']['sessionData']['music']);
this['finalize']();

},'initData':function(){
return this['sessionData']={
'sound':0.75,'music':0.15,'level':0x1,'score':0x0,'bestScore':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x351a26=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x351a26,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x351a26);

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

}catch(_0xb37129){
console['log'](_0xb37129);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
if(ig['ua']['mobile']){
this['director']=new ig['Director'](this,[LevelOpening,LevelHome,LevelGame]);

}else{
this['director']=new ig['Director'](this,[LevelOpening,LevelHome,LevelGame]);

}if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x34413c){
console['log'](_0x34413c);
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

},'showOverlay':function(_0x4f90d7){
for(i=0x0;
i<_0x4f90d7['length'];
i++){
if($('#'+_0x4f90d7[i]))$('#'+_0x4f90d7[i])['show']();
if(document['getElementById'](_0x4f90d7[i]))document['getElementById'](_0x4f90d7[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x31fef9){
for(i=0x0;
i<_0x31fef9['length'];
i++){
if($('#'+_0x31fef9[i]))$('#'+_0x31fef9[i])['hide']();
if(document['getElementById'](_0x31fef9[i]))document['getElementById'](_0x31fef9[i])['style']['visibility']='hidden';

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
for(var _0x21109b=0x0;
_0x21109b<this['entities']['length'];
_0x21109b++){
if(this['entities'][_0x21109b]['ignorePause']){
this['entities'][_0x21109b]['update']();

}
}
},'checkWhilePaused':function(){
var _0xfc1d23={

};
for(var _0x2a7c42=0x0;
_0x2a7c42<this['entities']['length'];
_0x2a7c42++){
var _0x3ac803=this['entities'][_0x2a7c42];
if(_0x3ac803['ignorePause']){
if(_0x3ac803['type']==ig['Entity']['TYPE']['NONE']&&_0x3ac803['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x3ac803['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x152711={

},_0x280d61=Math['floor'](_0x3ac803['pos']['x']/this['cellSize']),_0x3d4758=Math['floor'](_0x3ac803['pos']['y']/this['cellSize']),_0x107038=Math['floor']((_0x3ac803['pos']['x']+_0x3ac803['size']['x'])/this['cellSize'])+0x1,_0x2c4345=Math['floor']((_0x3ac803['pos']['y']+_0x3ac803['size']['y'])/this['cellSize'])+0x1;
for(var _0x4f8899=_0x280d61;
_0x4f8899<_0x107038;
_0x4f8899++){
for(var _0x20b9f3=_0x3d4758;
_0x20b9f3<_0x2c4345;
_0x20b9f3++){
if(!_0xfc1d23[_0x4f8899]){
_0xfc1d23[_0x4f8899]={

};
_0xfc1d23[_0x4f8899][_0x20b9f3]=[_0x3ac803];

}else if(!_0xfc1d23[_0x4f8899][_0x20b9f3]){
_0xfc1d23[_0x4f8899][_0x20b9f3]=[_0x3ac803];

}else{
var _0x25f937=_0xfc1d23[_0x4f8899][_0x20b9f3];
for(var _0x45840e=0x0;
_0x45840e<_0x25f937['length'];
_0x45840e++){
if(_0x3ac803['touches'](_0x25f937[_0x45840e])&&!_0x152711[_0x25f937[_0x45840e]['id']]){
_0x152711[_0x25f937[_0x45840e]['id']]=!![];
ig['Entity']['checkPair'](_0x3ac803,_0x25f937[_0x45840e]);

}
}_0x25f937['push'](_0x3ac803);

}
}
}
}
}
},'draw':function(){
this['getScale']();
var _0x4fdb16=ig['system']['context'];
_0x4fdb16['save']();
if(this['shakeTimer']!=null&&!this['shakePaused']){
if(this['shakeTimer']['delta']()>0x0){
this['shakeTimer']=null;

}var _0x501606=0x0;
var _0x3fca5a=0x0;
_0x501606+=ig['random']['float'](-this['shakeValue'],this['shakeValue']);
_0x3fca5a+=ig['random']['float'](-this['shakeValue'],this['shakeValue']);
_0x4fdb16['translate'](_0x501606,_0x3fca5a);

}this['parent']();
_0x4fdb16['restore']();
this['dctf']();

},'shakeValue':0x0,'shakeTimer':null,'shakePaused':![],'shake':function(_0xab1d0b,_0x308663){
this['shakeTimer']=new ig['Timer'](_0x308663);
this['shakeValue']=_0xab1d0b;
this['shakePaused']=![];

},'pauseShake':function(){
if(this['shakeTimer']!=null){
this['shakeTimer']['pause']();

}this['shakePaused']=!![];

},'resumeShake':function(){
if(this['shakeTimer']!=null&&this['shakePaused']==!![]){
this['shakeTimer']['unpause']();

}this['shakePaused']=![];

},'stopShake':function(){
this['shakeTimer']=null;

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
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#'+_['$$$$']+_['$$$$']+_['$$$$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x16a987,_0x50f23f,_0x294fc3){
var _0x4ca5c5=_0x16a987['canvas'];
_0x16a987['clearRect'](0x0,0x0,_0x50f23f,_0x294fc3);
_0x4ca5c5['style']['display']='none';
_0x4ca5c5['offsetHeight'];
_0x4ca5c5['style']['display']='inherit';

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
},'debugCL':function(_0x284f98){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x284f98);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x284f98);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x284f98);

}this['debugLine']++;

}console['log'](_0x284f98);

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
},'getHighestZ':function(){
var _0x5d4c50=0x1;
var _0x54c8bf;
for(var _0x25e6f3=0x0;
_0x25e6f3<this['entities']['length'];
_0x25e6f3++){
_0x54c8bf=this['entities'][_0x25e6f3];
if(_0x54c8bf['zIndex']>_0x5d4c50&&!(_0x54c8bf instanceof EntityPointer)){
_0x5d4c50=_0x54c8bf['zIndex'];

}
}return _0x5d4c50+0x1;

},'playSfx':function(_0x28b269){
ig['soundHandler']['sfxPlayer']['play'](_0x28b269);

},'stopSfx':function(_0x3e9aa5){
ig['soundHandler']['sfxPlayer']['stop'](_0x3e9aa5);

},'shuffleArray':function(_0x138395){
var _0xda5a9d=_0x138395['length'],_0x1695d8,_0x1b39f8;
while(0x0!==_0xda5a9d){
_0x1b39f8=Math['floor'](Math['random']()*_0xda5a9d);
_0xda5a9d-=0x1;
_0x1695d8=_0x138395[_0xda5a9d];
_0x138395[_0xda5a9d]=_0x138395[_0x1b39f8];
_0x138395[_0x1b39f8]=_0x1695d8;

}return _0x138395;

},'randomIntFromInterval':function(_0x1c5e3d,_0x1dea21){
return Math['floor'](Math['random']()*(_0x1dea21-_0x1c5e3d+0x1)+_0x1c5e3d);

},'drawTextWithBreak':function(_0x4efc3e,_0x22c44d,_0x115c44,_0x3ad580,_0x2deb28){
var _0xbb62db=0x0;
var _0x138c1a=_0x22c44d['split']('\x0a');
for(var _0x506adc=0x0;
_0x506adc<_0x138c1a['length'];
_0x506adc++){
var _0x203ce7=_0x138c1a[_0x506adc];
_0x4efc3e['fillText'](_0x203ce7,_0x115c44,_0x3ad580+_0x506adc*_0x2deb28);
_0xbb62db+=_0x2deb28;

}return _0xbb62db;

},'measureText':function(_0x14bf1e,_0x29ea18,_0x2d8460){
var _0x3a6649=0x0;
var _0x107a82=0x0;
var _0xfe741d=_0x29ea18['split']('\x0a');
for(var _0x449520=0x0;
_0x449520<_0xfe741d['length'];
_0x449520++){
var _0x540209=_0xfe741d[_0x449520];
var _0x443289=_0x14bf1e['measureText'](_0x540209);
if(_0x443289['width']>_0x107a82){
_0x107a82=_0x443289['width'];

}_0x3a6649+=_0x2d8460;

}return{
'x':_0x107a82,'y':_0x3a6649
};

},'replaceStringAt':function(_0x4ef403,_0x32dc07,_0x5b52ae){
return _0x4ef403['substr'](0x0,_0x32dc07)+_0x5b52ae+_0x4ef403['substr'](_0x32dc07+_0x5b52ae['length']);

},'getScale':function(){
this['tmpScale']=0x1;
return;
this['tmpScale']=ig['responsive']['scaleX'];
if(ig['responsive']['scaleY']>this['tmpScale']){
this['tmpScale']=ig['responsive']['scaleY'];

}var _0x1825e7=0x1;
if(ig['responsive']['originalWidth']>ig['responsive']['originalHeight']){
_0x1825e7=ig['responsive']['originalWidth']/ ig['responsive']['originalHeight'];

}else{
_0x1825e7=ig['responsive']['originalHeight']/ ig['responsive']['originalWidth'];

}if(this['tmpScale']>_0x1825e7){
if(this['tmpScale']>=2.98){
this['tmpScale']=_0x1825e7;
if(ig['ua']['mobile']){
this['tmpScale']=_0x1825e7*0.8;

}
}else if(this['tmpScale']>=2.4){
this['tmpScale']=_0x1825e7*0.8;
if(ig['ua']['mobile']){
this['tmpScale']=_0x1825e7*0.7;

}
}else if(this['tmpScale']>=2.2){
this['tmpScale']=_0x1825e7*0.7;
if(ig['ua']['mobile']){
this['tmpScale']=_0x1825e7*0.6;

}
}else{
this['tmpScale']=0x1;

}
}if(ig['responsive']['originalWidth']>ig['responsive']['originalHeight']){
if(ig['responsive']['width']>ig['responsive']['height']){
this['tmpScale']=0x1;

}
}else{
if(ig['responsive']['width']<ig['responsive']['height']){
this['tmpScale']=0x1;

}
}
},'scaledPos':function(_0x3d2d4d){
return _0x3d2d4d/ ig['game']['tmpScale'];

},'scaledPos2':function(_0x204a76,_0xb2c022){
return _0x204a76/_0xb2c022;

}
});
ig['domHandler']=null;
ig['domHandler']=new ig['DomHandler']();
ig['domHandler']['forcedDeviceDetection']();
ig['domHandler']['forcedDeviceRotation']();
ig['apiHandler']=new ig['ApiHandler']();
ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x5aab46=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x5aab46,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x5aab46,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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

