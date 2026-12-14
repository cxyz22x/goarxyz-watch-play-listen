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
'SelectPlayer':'Select\x20Player','Win':'You\x20win!','Lose':'You\x20lose!','Score':'Score','Time':'Time'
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
},'TapToStartAudioUnlock':{
'Enabled':!0x0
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
var _0x5a7788=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x5d6f61=_0x5a7788['MobileAdInGamePreroll'],_0x1d928e=_0x5d6f61+_0x5a7788['MobileAdInGamePreroll2'],_0x5a7788=_0x1d928e+_0x5a7788['MobileAdInGamePreroll3'],_0x4920fa=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4920fa);
_0x4920fa<=_0x5d6f61?this['selectedOverlayName']='MobileAdInGamePreroll':_0x4920fa<=_0x1d928e?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x4920fa<=_0x5a7788&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x25335d){
var _0x1ec961=_0x25335d,_0x6153a=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x1ec961+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x1ec961--;
0x0>_0x1ec961&&(clearInterval(_0x6153a),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x504298=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x1219ea=_0x504298['MobileAdInGameHeader'],_0x444b4f=_0x1219ea+_0x504298['MobileAdInGameHeader2'],_0x504298=_0x444b4f+_0x504298['MobileAdInGameHeader3'],_0x35a037=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x35a037);
_0x35a037<=_0x1219ea?this['selectedOverlayName']='MobileAdInGameHeader':_0x35a037<=_0x444b4f?this['selectedOverlayName']='MobileAdInGameHeader2':_0x35a037<=_0x504298&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x3be656){
var _0x119e32=setInterval(function(){
_0x3be656--;
0x0>_0x3be656&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x119e32));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x1ee516=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x2eb97c=_0x1ee516['MobileAdInGameFooter'],_0x12aaa6=_0x2eb97c+_0x1ee516['MobileAdInGameFooter2'],_0x1ee516=_0x12aaa6+_0x1ee516['MobileAdInGameFooter3'],_0x5d6959=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x5d6959);
_0x5d6959<=_0x2eb97c?this['selectedOverlayName']='MobileAdInGameFooter':_0x5d6959<=_0x12aaa6?this['selectedOverlayName']='MobileAdInGameFooter2':_0x5d6959<=_0x1ee516&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x19a878){
var _0x2e6401=setInterval(function(){
_0x19a878--;
0x0>_0x19a878&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x2e6401));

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
var _0x5c1ebf=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x232bab=_0x5c1ebf['MobileAdInGameEnd'],_0x1ca7c8=_0x232bab+_0x5c1ebf['MobileAdInGameEnd2'],_0x5c1ebf=_0x1ca7c8+_0x5c1ebf['MobileAdInGameEnd3'],_0x234544=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x234544);
_0x234544<=_0x232bab?this['selectedOverlayName']='MobileAdInGameEnd':_0x234544<=_0x1ca7c8?this['selectedOverlayName']='MobileAdInGameEnd2':_0x234544<=_0x5c1ebf&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x3644fd){
var _0x10fbac=_0x3644fd,_0x29febd=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x10fbac+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x10fbac--;
0x0>_0x10fbac&&(clearInterval(_0x29febd),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x580310,_0x418468){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x580310['document']?_0x418468(_0x580310,!0x0):function(_0x36d3de){
if(!_0x36d3de['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x418468(_0x36d3de);

}:_0x418468(_0x580310);

}('undefined'!=typeof window?window:this,function(_0x7624b7,_0x3f128f){
function _0x44bc59(_0x3b49f6,_0x213430){
_0x213430=_0x213430||_0x1b5403;
var _0x4a3bd2=_0x213430['createElement']('script');
_0x4a3bd2['text']=_0x3b49f6;
_0x213430['head']['appendChild'](_0x4a3bd2)['parentNode']['removeChild'](_0x4a3bd2);

}function _0x512634(_0xdfaec7){
var _0xca5cc9=!!_0xdfaec7&&'length'in _0xdfaec7&&_0xdfaec7['length'],_0xe4bb04=_0xea5de1['type'](_0xdfaec7);
return'function'!==_0xe4bb04&&!_0xea5de1['isWindow'](_0xdfaec7)&&('array'===_0xe4bb04||0x0===_0xca5cc9||'number'==typeof _0xca5cc9&&0x0<_0xca5cc9&&_0xca5cc9-0x1 in _0xdfaec7);

}function _0x2d40a3(_0x122d63,_0x2dc2d9){
return _0x122d63['nodeName']&&_0x122d63['nodeName']['toLowerCase']()===_0x2dc2d9['toLowerCase']();

}function _0x4eb025(_0x4af856,_0x546f1b,_0x467435){
return _0xea5de1['isFunction'](_0x546f1b)?_0xea5de1['grep'](_0x4af856,function(_0x1df1bf,_0xb51105){
return!!_0x546f1b['call'](_0x1df1bf,_0xb51105,_0x1df1bf)!==_0x467435;

}):_0x546f1b['nodeType']?_0xea5de1['grep'](_0x4af856,function(_0x498d1c){
return _0x498d1c===_0x546f1b!==_0x467435;

}):'string'!=typeof _0x546f1b?_0xea5de1['grep'](_0x4af856,function(_0x25f8d1){
return-0x1<_0x41b7cf['call'](_0x546f1b,_0x25f8d1)!==_0x467435;

}):_0x42049d['test'](_0x546f1b)?_0xea5de1['filter'](_0x546f1b,_0x4af856,_0x467435):(_0x546f1b=_0xea5de1['filter'](_0x546f1b,_0x4af856),_0xea5de1['grep'](_0x4af856,function(_0x1a37a6){
return-0x1<_0x41b7cf['call'](_0x546f1b,_0x1a37a6)!==_0x467435&&0x1===_0x1a37a6['nodeType'];

}));

}function _0x213c8d(_0x270d67,_0x524d17){
for(;
(_0x270d67=_0x270d67[_0x524d17])&&0x1!==_0x270d67['nodeType'];
);
return _0x270d67;

}function _0x16ada3(_0x20e9bd){
return _0x20e9bd;

}function _0x5bd2a8(_0x2aee3a){
throw _0x2aee3a;

}function _0xc4ec79(_0x238122,_0x6cc33e,_0x26dd06,_0x49bd14){
var _0x5ad8c1;
try{
_0x238122&&_0xea5de1['isFunction'](_0x5ad8c1=_0x238122['promise'])?_0x5ad8c1['call'](_0x238122)['done'](_0x6cc33e)['fail'](_0x26dd06):_0x238122&&_0xea5de1['isFunction'](_0x5ad8c1=_0x238122['then'])?_0x5ad8c1['call'](_0x238122,_0x6cc33e,_0x26dd06):_0x6cc33e['apply'](void 0x0,[_0x238122]['slice'](_0x49bd14));

}catch(_0xe326c0){
_0x26dd06['apply'](void 0x0,[_0xe326c0]);

}
}function _0x20a4d2(){
_0x1b5403['removeEventListener']('DOMContentLoaded',_0x20a4d2);
_0x7624b7['removeEventListener']('load',_0x20a4d2);
_0xea5de1['ready']();

}function _0x3cf5d6(){
this['expando']=_0xea5de1['expando']+_0x3cf5d6['uid']++;

}function _0x2a3805(_0x188451,_0x3fc61c,_0x3377f9){
var _0x3a0930;
if(void 0x0===_0x3377f9&&0x1===_0x188451['nodeType'])if(_0x3a0930='data-'+_0x3fc61c['replace'](_0x3424b2,'-$&')['toLowerCase'](),_0x3377f9=_0x188451['getAttribute'](_0x3a0930),'string'==typeof _0x3377f9){
try{
_0x3377f9='true'===_0x3377f9||'false'!==_0x3377f9&&('null'===_0x3377f9?null:_0x3377f9===+_0x3377f9+''?+_0x3377f9:_0x26ab2b['test'](_0x3377f9)?JSON['parse'](_0x3377f9):_0x3377f9);

}catch(_0x3e5c4b){

}_0x3fdc47['set'](_0x188451,_0x3fc61c,_0x3377f9);

}else _0x3377f9=void 0x0;
return _0x3377f9;

}function _0x5cbb29(_0x29e58e,_0x5351f2,_0x5d147f,_0x3e9141){
var _0x1174cb,_0x3c8121=0x1,_0x4aa6b5=0x14,_0x27feb0=_0x3e9141?function(){
return _0x3e9141['cur']();

}:function(){
return _0xea5de1['css'](_0x29e58e,_0x5351f2,'');

},_0x114be2=_0x27feb0(),_0x497a0e=_0x5d147f&&_0x5d147f[0x3]||(_0xea5de1['cssNumber'][_0x5351f2]?'':'px'),_0x5e4e75=(_0xea5de1['cssNumber'][_0x5351f2]||'px'!==_0x497a0e&&+_0x114be2)&&_0x519cc4['exec'](_0xea5de1['css'](_0x29e58e,_0x5351f2));
if(_0x5e4e75&&_0x5e4e75[0x3]!==_0x497a0e){
_0x497a0e=_0x497a0e||_0x5e4e75[0x3];
_0x5d147f=_0x5d147f||[];
_0x5e4e75=+_0x114be2||0x1;
do _0x3c8121=_0x3c8121||'.5',_0x5e4e75/=_0x3c8121,_0xea5de1['style'](_0x29e58e,_0x5351f2,_0x5e4e75+_0x497a0e);
while(_0x3c8121!==(_0x3c8121=_0x27feb0()/_0x114be2)&&0x1!==_0x3c8121&&--_0x4aa6b5);

}return _0x5d147f&&(_0x5e4e75=+_0x5e4e75||+_0x114be2||0x0,_0x1174cb=_0x5d147f[0x1]?_0x5e4e75+(_0x5d147f[0x1]+0x1)*_0x5d147f[0x2]:+_0x5d147f[0x2],_0x3e9141&&(_0x3e9141['unit']=_0x497a0e,_0x3e9141['start']=_0x5e4e75,_0x3e9141['end']=_0x1174cb)),_0x1174cb;

}function _0x2daa48(_0x5496d8,_0x159c51){
for(var _0x8f1436,_0x5e45ec,_0xff9687=[],_0x1d2cf3=0x0,_0x26c198=_0x5496d8['length'];
_0x1d2cf3<_0x26c198;
_0x1d2cf3++)if(_0x5e45ec=_0x5496d8[_0x1d2cf3],_0x5e45ec['style'])if(_0x8f1436=_0x5e45ec['style']['display'],_0x159c51){
if('none'===_0x8f1436&&(_0xff9687[_0x1d2cf3]=_0x389f31['get'](_0x5e45ec,'display')||null,_0xff9687[_0x1d2cf3]||(_0x5e45ec['style']['display']='')),''===_0x5e45ec['style']['display']&&_0x539642(_0x5e45ec)){
_0x8f1436=_0xff9687;
var _0x4e136c=_0x1d2cf3,_0x4261d2,_0x328815=void 0x0;
_0x4261d2=_0x5e45ec['ownerDocument'];
var _0x249303=_0x5e45ec['nodeName'];
_0x4261d2=(_0x5e45ec=_0x37e5dc[_0x249303])?_0x5e45ec:(_0x328815=_0x4261d2['body']['appendChild'](_0x4261d2['createElement'](_0x249303)),_0x5e45ec=_0xea5de1['css'](_0x328815,'display'),_0x328815['parentNode']['removeChild'](_0x328815),'none'===_0x5e45ec&&(_0x5e45ec='block'),_0x37e5dc[_0x249303]=_0x5e45ec,_0x5e45ec);
_0x8f1436[_0x4e136c]=_0x4261d2;

}
}else'none'!==_0x8f1436&&(_0xff9687[_0x1d2cf3]='none',_0x389f31['set'](_0x5e45ec,'display',_0x8f1436));
for(_0x1d2cf3=0x0;
_0x1d2cf3<_0x26c198;
_0x1d2cf3++)null!=_0xff9687[_0x1d2cf3]&&(_0x5496d8[_0x1d2cf3]['style']['display']=_0xff9687[_0x1d2cf3]);
return _0x5496d8;

}function _0x2c70f7(_0x1ca523,_0x81c963){
var _0x3828e;
return _0x3828e='undefined'!=typeof _0x1ca523['getElementsByTagName']?_0x1ca523['getElementsByTagName'](_0x81c963||'*'):'undefined'!=typeof _0x1ca523['querySelectorAll']?_0x1ca523['querySelectorAll'](_0x81c963||'*'):[],void 0x0===_0x81c963||_0x81c963&&_0x2d40a3(_0x1ca523,_0x81c963)?_0xea5de1['merge']([_0x1ca523],_0x3828e):_0x3828e;

}function _0x2252ef(_0x12949c,_0x5b6d4b){
for(var _0x495468=0x0,_0x2dfc34=_0x12949c['length'];
_0x495468<_0x2dfc34;
_0x495468++)_0x389f31['set'](_0x12949c[_0x495468],'globalEval',!_0x5b6d4b||_0x389f31['get'](_0x5b6d4b[_0x495468],'globalEval'));

}function _0x4b86b9(_0x384a56,_0x34e6dc,_0x5cfaf9,_0x4e958d,_0x292e5f){
for(var _0x45aa5a,_0x468a1f,_0x33e4ad,_0x4daec7,_0x4be20f=_0x34e6dc['createDocumentFragment'](),_0x574289=[],_0xbca723=0x0,_0x1d1831=_0x384a56['length'];
_0xbca723<_0x1d1831;
_0xbca723++)if(_0x45aa5a=_0x384a56[_0xbca723],_0x45aa5a||0x0===_0x45aa5a)if('object'===_0xea5de1['type'](_0x45aa5a))_0xea5de1['merge'](_0x574289,_0x45aa5a['nodeType']?[_0x45aa5a]:_0x45aa5a);
else if(_0x812b4e['test'](_0x45aa5a)){
_0x468a1f=_0x468a1f||_0x4be20f['appendChild'](_0x34e6dc['createElement']('div'));
_0x33e4ad=(_0x2b9158['exec'](_0x45aa5a)||['',''])[0x1]['toLowerCase']();
_0x33e4ad=_0x142f5d[_0x33e4ad]||_0x142f5d['_default'];
_0x468a1f['innerHTML']=_0x33e4ad[0x1]+_0xea5de1['htmlPrefilter'](_0x45aa5a)+_0x33e4ad[0x2];
for(_0x33e4ad=_0x33e4ad[0x0];
_0x33e4ad--;
)_0x468a1f=_0x468a1f['lastChild'];
_0xea5de1['merge'](_0x574289,_0x468a1f['childNodes']);
_0x468a1f=_0x4be20f['firstChild'];
_0x468a1f['textContent']='';

}else _0x574289['push'](_0x34e6dc['createTextNode'](_0x45aa5a));
_0x4be20f['textContent']='';
for(_0xbca723=0x0;
_0x45aa5a=_0x574289[_0xbca723++];
)if(_0x4e958d&&-0x1<_0xea5de1['inArray'](_0x45aa5a,_0x4e958d))_0x292e5f&&_0x292e5f['push'](_0x45aa5a);
else if(_0x4daec7=_0xea5de1['contains'](_0x45aa5a['ownerDocument'],_0x45aa5a),_0x468a1f=_0x2c70f7(_0x4be20f['appendChild'](_0x45aa5a),'script'),_0x4daec7&&_0x2252ef(_0x468a1f),_0x5cfaf9)for(_0x33e4ad=0x0;
_0x45aa5a=_0x468a1f[_0x33e4ad++];
)_0xac7780['test'](_0x45aa5a['type']||'')&&_0x5cfaf9['push'](_0x45aa5a);
return _0x4be20f;

}function _0x1383d8(){
return!0x0;

}function _0x343c8d(){
return!0x1;

}function _0x317efc(){
try{
return _0x1b5403['activeElement'];

}catch(_0x1dbcc6){

}
}function _0x184476(_0xa9b4be,_0x488c30,_0x5bb208,_0x2a55fe,_0x1c8b7f,_0x3c1410){
var _0x495196,_0x148bc1;
if('object'==typeof _0x488c30){
'string'!=typeof _0x5bb208&&(_0x2a55fe=_0x2a55fe||_0x5bb208,_0x5bb208=void 0x0);
for(_0x148bc1 in _0x488c30)_0x184476(_0xa9b4be,_0x148bc1,_0x5bb208,_0x2a55fe,_0x488c30[_0x148bc1],_0x3c1410);
return _0xa9b4be;

}if(null==_0x2a55fe&&null==_0x1c8b7f?(_0x1c8b7f=_0x5bb208,_0x2a55fe=_0x5bb208=void 0x0):null==_0x1c8b7f&&('string'==typeof _0x5bb208?(_0x1c8b7f=_0x2a55fe,_0x2a55fe=void 0x0):(_0x1c8b7f=_0x2a55fe,_0x2a55fe=_0x5bb208,_0x5bb208=void 0x0)),!0x1===_0x1c8b7f)_0x1c8b7f=_0x343c8d;
else if(!_0x1c8b7f)return _0xa9b4be;
return 0x1===_0x3c1410&&(_0x495196=_0x1c8b7f,_0x1c8b7f=function(_0x3d82bb){
return _0xea5de1()['off'](_0x3d82bb),_0x495196['apply'](this,arguments);

},_0x1c8b7f['guid']=_0x495196['guid']||(_0x495196['guid']=_0xea5de1['guid']++)),_0xa9b4be['each'](function(){
_0xea5de1['event']['add'](this,_0x488c30,_0x1c8b7f,_0x2a55fe,_0x5bb208);

});

}function _0x5c9074(_0x576fa1,_0x107832){
return _0x2d40a3(_0x576fa1,'table')&&_0x2d40a3(0xb!==_0x107832['nodeType']?_0x107832:_0x107832['firstChild'],'tr')?_0xea5de1('>tbody',_0x576fa1)[0x0]||_0x576fa1:_0x576fa1;

}function _0xd047a(_0x465827){
return _0x465827['type']=(null!==_0x465827['getAttribute']('type'))+'/'+_0x465827['type'],_0x465827;

}function _0x5bfb80(_0x28700d){
var _0x4b719c=_0x80348a['exec'](_0x28700d['type']);
return _0x4b719c?_0x28700d['type']=_0x4b719c[0x1]:_0x28700d['removeAttribute']('type'),_0x28700d;

}function _0x207c8b(_0x3c3eea,_0x368646){
var _0x2d04ba,_0x4020ff,_0x2ee814,_0x3713c0,_0x404444,_0x3bf4dc;
if(0x1===_0x368646['nodeType']){
if(_0x389f31['hasData'](_0x3c3eea)&&(_0x2d04ba=_0x389f31['access'](_0x3c3eea),_0x4020ff=_0x389f31['set'](_0x368646,_0x2d04ba),_0x3bf4dc=_0x2d04ba['events']))for(_0x2ee814 in(delete _0x4020ff['handle'],_0x4020ff['events']={

},_0x3bf4dc)){
_0x2d04ba=0x0;
for(_0x4020ff=_0x3bf4dc[_0x2ee814]['length'];
_0x2d04ba<_0x4020ff;
_0x2d04ba++)_0xea5de1['event']['add'](_0x368646,_0x2ee814,_0x3bf4dc[_0x2ee814][_0x2d04ba]);

}_0x3fdc47['hasData'](_0x3c3eea)&&(_0x3713c0=_0x3fdc47['access'](_0x3c3eea),_0x404444=_0xea5de1['extend']({

},_0x3713c0),_0x3fdc47['set'](_0x368646,_0x404444));

}
}function _0x4c0a81(_0x25d940,_0x2fd6d5,_0x14f6bd,_0xd295df){
_0x2fd6d5=_0x45066b['apply']([],_0x2fd6d5);
var _0x51dabd,_0x47afdc,_0x35e2aa,_0x2d682d,_0x273042=0x0,_0x434c7d=_0x25d940['length'],_0x49735d=_0x434c7d-0x1,_0x37a8fb=_0x2fd6d5[0x0],_0x5067e1=_0xea5de1['isFunction'](_0x37a8fb);
if(_0x5067e1||0x1<_0x434c7d&&'string'==typeof _0x37a8fb&&!_0x518cf9['checkClone']&&_0x2a08f4['test'](_0x37a8fb))return _0x25d940['each'](function(_0x20172c){
var _0x2f9b7b=_0x25d940['eq'](_0x20172c);
_0x5067e1&&(_0x2fd6d5[0x0]=_0x37a8fb['call'](this,_0x20172c,_0x2f9b7b['html']()));
_0x4c0a81(_0x2f9b7b,_0x2fd6d5,_0x14f6bd,_0xd295df);

});
if(_0x434c7d&&(_0x51dabd=_0x4b86b9(_0x2fd6d5,_0x25d940[0x0]['ownerDocument'],!0x1,_0x25d940,_0xd295df),_0x47afdc=_0x51dabd['firstChild'],0x1===_0x51dabd['childNodes']['length']&&(_0x51dabd=_0x47afdc),_0x47afdc||_0xd295df)){
_0x47afdc=_0xea5de1['map'](_0x2c70f7(_0x51dabd,'script'),_0xd047a);
for(_0x35e2aa=_0x47afdc['length'];
_0x273042<_0x434c7d;
_0x273042++)_0x2d682d=_0x51dabd,_0x273042!==_0x49735d&&(_0x2d682d=_0xea5de1['clone'](_0x2d682d,!0x0,!0x0),_0x35e2aa&&_0xea5de1['merge'](_0x47afdc,_0x2c70f7(_0x2d682d,'script'))),_0x14f6bd['call'](_0x25d940[_0x273042],_0x2d682d,_0x273042);
if(_0x35e2aa){
_0x51dabd=_0x47afdc[_0x47afdc['length']-0x1]['ownerDocument'];
_0xea5de1['map'](_0x47afdc,_0x5bfb80);
for(_0x273042=0x0;
_0x273042<_0x35e2aa;
_0x273042++)_0x2d682d=_0x47afdc[_0x273042],_0xac7780['test'](_0x2d682d['type']||'')&&!_0x389f31['access'](_0x2d682d,'globalEval')&&_0xea5de1['contains'](_0x51dabd,_0x2d682d)&&(_0x2d682d['src']?_0xea5de1['_evalUrl']&&_0xea5de1['_evalUrl'](_0x2d682d['src']):_0x44bc59(_0x2d682d['textContent']['replace'](_0x3d3296,''),_0x51dabd));

}
}return _0x25d940;

}function _0x4562db(_0x21d474,_0x2b371f,_0x385e4b){
for(var _0x523e76=_0x2b371f?_0xea5de1['filter'](_0x2b371f,_0x21d474):_0x21d474,_0x1676e3=0x0;
null!=(_0x2b371f=_0x523e76[_0x1676e3]);
_0x1676e3++)_0x385e4b||0x1!==_0x2b371f['nodeType']||_0xea5de1['cleanData'](_0x2c70f7(_0x2b371f)),_0x2b371f['parentNode']&&(_0x385e4b&&_0xea5de1['contains'](_0x2b371f['ownerDocument'],_0x2b371f)&&_0x2252ef(_0x2c70f7(_0x2b371f,'script')),_0x2b371f['parentNode']['removeChild'](_0x2b371f));
return _0x21d474;

}function _0x1a0b21(_0x421370,_0x52f41d,_0x22e3f9){
var _0x2817d4,_0x58e24c,_0x280772,_0x3c176b,_0x24288d=_0x421370['style'];
return _0x22e3f9=_0x22e3f9||_0x4a642f(_0x421370),_0x22e3f9&&(_0x3c176b=_0x22e3f9['getPropertyValue'](_0x52f41d)||_0x22e3f9[_0x52f41d],''!==_0x3c176b||_0xea5de1['contains'](_0x421370['ownerDocument'],_0x421370)||(_0x3c176b=_0xea5de1['style'](_0x421370,_0x52f41d)),!_0x518cf9['pixelMarginRight']()&&_0x464640['test'](_0x3c176b)&&_0x9ac043['test'](_0x52f41d)&&(_0x2817d4=_0x24288d['width'],_0x58e24c=_0x24288d['minWidth'],_0x280772=_0x24288d['maxWidth'],_0x24288d['minWidth']=_0x24288d['maxWidth']=_0x24288d['width']=_0x3c176b,_0x3c176b=_0x22e3f9['width'],_0x24288d['width']=_0x2817d4,_0x24288d['minWidth']=_0x58e24c,_0x24288d['maxWidth']=_0x280772)),void 0x0!==_0x3c176b?_0x3c176b+'':_0x3c176b;

}function _0x29f082(_0x32170f,_0x54075a){
return{
'get':function(){
return _0x32170f()?void delete this['get']:(this['get']=_0x54075a)['apply'](this,arguments);

}
};

}function _0xe05ff7(_0x561117){
var _0x2b5dbd=_0xea5de1['cssProps'][_0x561117];
if(!_0x2b5dbd){
var _0x2b5dbd=_0xea5de1['cssProps'],_0x329661;
_0x2edd0b:if(_0x329661=_0x561117,!(_0x329661 in _0x1c0e2e)){
for(var _0x193fb4=_0x329661[0x0]['toUpperCase']()+_0x329661['slice'](0x1),_0xf33f0f=_0x5262ce['length'];
_0xf33f0f--;
)if(_0x329661=_0x5262ce[_0xf33f0f]+_0x193fb4,_0x329661 in _0x1c0e2e)break _0x2edd0b;
_0x329661=void 0x0;

}_0x2b5dbd=_0x2b5dbd[_0x561117]=_0x329661||_0x561117;

}return _0x2b5dbd;

}function _0x167a06(_0x131995,_0x258425,_0xe2110){
return(_0x131995=_0x519cc4['exec'](_0x258425))?Math['max'](0x0,_0x131995[0x2]-(_0xe2110||0x0))+(_0x131995[0x3]||'px'):_0x258425;

}function _0x320b37(_0x51120c,_0xc4c62b,_0x448b3a,_0xe46968,_0x3cb973){
var _0x356976=0x0;
for(_0xc4c62b=_0x448b3a===(_0xe46968?'border':'content')?0x4:'width'===_0xc4c62b?0x1:0x0;
0x4>_0xc4c62b;
_0xc4c62b+=0x2)'margin'===_0x448b3a&&(_0x356976+=_0xea5de1['css'](_0x51120c,_0x448b3a+_0x337bc5[_0xc4c62b],!0x0,_0x3cb973)),_0xe46968?('content'===_0x448b3a&&(_0x356976-=_0xea5de1['css'](_0x51120c,'padding'+_0x337bc5[_0xc4c62b],!0x0,_0x3cb973)),'margin'!==_0x448b3a&&(_0x356976-=_0xea5de1['css'](_0x51120c,'border'+_0x337bc5[_0xc4c62b]+'Width',!0x0,_0x3cb973))):(_0x356976+=_0xea5de1['css'](_0x51120c,'padding'+_0x337bc5[_0xc4c62b],!0x0,_0x3cb973),'padding'!==_0x448b3a&&(_0x356976+=_0xea5de1['css'](_0x51120c,'border'+_0x337bc5[_0xc4c62b]+'Width',!0x0,_0x3cb973)));
return _0x356976;

}function _0x1c5c35(_0x3db2e4,_0xc775b,_0x4f0236){
var _0x320e5e,_0x396d43=_0x4a642f(_0x3db2e4),_0x135250=_0x1a0b21(_0x3db2e4,_0xc775b,_0x396d43),_0x27347e='border-box'===_0xea5de1['css'](_0x3db2e4,'boxSizing',!0x1,_0x396d43);
return _0x464640['test'](_0x135250)?_0x135250:(_0x320e5e=_0x27347e&&(_0x518cf9['boxSizingReliable']()||_0x135250===_0x3db2e4['style'][_0xc775b]),'auto'===_0x135250&&(_0x135250=_0x3db2e4['offset'+_0xc775b[0x0]['toUpperCase']()+_0xc775b['slice'](0x1)]),_0x135250=parseFloat(_0x135250)||0x0,_0x135250+_0x320b37(_0x3db2e4,_0xc775b,_0x4f0236||(_0x27347e?'border':'content'),_0x320e5e,_0x396d43)+'px');

}function _0x30af2(_0x4277d4,_0x112664,_0x3dc124,_0x29d376,_0x3c1acc){
return new _0x30af2['prototype']['init'](_0x4277d4,_0x112664,_0x3dc124,_0x29d376,_0x3c1acc);

}function _0x47f65c(){
_0xae5479&&(!0x1===_0x1b5403['hidden']&&_0x7624b7['requestAnimationFrame']?_0x7624b7['requestAnimationFrame'](_0x47f65c):_0x7624b7['setTimeout'](_0x47f65c,_0xea5de1['fx']['interval']),_0xea5de1['fx']['tick']());

}function _0x11c427(){
return _0x7624b7['setTimeout'](function(){
_0x340b41=void 0x0;

}),_0x340b41=_0xea5de1['now']();

}function _0x133d73(_0x3e4e9,_0x4d3c4c){
var _0x1d359b,_0x174d35=0x0,_0x4fb25f={
'height':_0x3e4e9
};
for(_0x4d3c4c=_0x4d3c4c?0x1:0x0;
0x4>_0x174d35;
_0x174d35+=0x2-_0x4d3c4c)_0x1d359b=_0x337bc5[_0x174d35],_0x4fb25f['margin'+_0x1d359b]=_0x4fb25f['padding'+_0x1d359b]=_0x3e4e9;
return _0x4d3c4c&&(_0x4fb25f['opacity']=_0x4fb25f['width']=_0x3e4e9),_0x4fb25f;

}function _0x19a6e9(_0x5979e0,_0x46cfd3,_0x2c12ff){
for(var _0xf1df6e,_0x4669e2=(_0x54bf0f['tweeners'][_0x46cfd3]||[])['concat'](_0x54bf0f['tweeners']['*']),_0x47eee0=0x0,_0x6fc564=_0x4669e2['length'];
_0x47eee0<_0x6fc564;
_0x47eee0++)if(_0xf1df6e=_0x4669e2[_0x47eee0]['call'](_0x2c12ff,_0x46cfd3,_0x5979e0))return _0xf1df6e;

}function _0x54bf0f(_0x2bd090,_0x2f7a56,_0x8d3ebc){
var _0x240f60,_0x5a0c83,_0x326ab6=0x0,_0x5f5bad=_0x54bf0f['prefilters']['length'],_0x33a968=_0xea5de1['Deferred']()['always'](function(){
delete _0xd058e1['elem'];

}),_0xd058e1=function(){
if(_0x5a0c83)return!0x1;
for(var _0x5702f6=_0x340b41||_0x11c427(),_0x5702f6=Math['max'](0x0,_0x488b79['startTime']+_0x488b79['duration']-_0x5702f6),_0x30da42=0x1-(_0x5702f6/_0x488b79['duration']||0x0),_0x5eb4ac=0x0,_0x4d7484=_0x488b79['tweens']['length'];
_0x5eb4ac<_0x4d7484;
_0x5eb4ac++)_0x488b79['tweens'][_0x5eb4ac]['run'](_0x30da42);
return _0x33a968['notifyWith'](_0x2bd090,[_0x488b79,_0x30da42,_0x5702f6]),0x1>_0x30da42&&_0x4d7484?_0x5702f6:(_0x4d7484||_0x33a968['notifyWith'](_0x2bd090,[_0x488b79,0x1,0x0]),_0x33a968['resolveWith'](_0x2bd090,[_0x488b79]),!0x1);

},_0x488b79=_0x33a968['promise']({
'elem':_0x2bd090,'props':_0xea5de1['extend']({

},_0x2f7a56),'opts':_0xea5de1['extend'](!0x0,{
'specialEasing':{

},'easing':_0xea5de1['easing']['_default']
},_0x8d3ebc),'originalProperties':_0x2f7a56,'originalOptions':_0x8d3ebc,'startTime':_0x340b41||_0x11c427(),'duration':_0x8d3ebc['duration'],'tweens':[],'createTween':function(_0xdb1afd,_0x433b07){
var _0x260efc=_0xea5de1['Tween'](_0x2bd090,_0x488b79['opts'],_0xdb1afd,_0x433b07,_0x488b79['opts']['specialEasing'][_0xdb1afd]||_0x488b79['opts']['easing']);
return _0x488b79['tweens']['push'](_0x260efc),_0x260efc;

},'stop':function(_0x5addb3){
var _0x45d006=0x0,_0x43d410=_0x5addb3?_0x488b79['tweens']['length']:0x0;
if(_0x5a0c83)return this;
for(_0x5a0c83=!0x0;
_0x45d006<_0x43d410;
_0x45d006++)_0x488b79['tweens'][_0x45d006]['run'](0x1);
return _0x5addb3?(_0x33a968['notifyWith'](_0x2bd090,[_0x488b79,0x1,0x0]),_0x33a968['resolveWith'](_0x2bd090,[_0x488b79,_0x5addb3])):_0x33a968['rejectWith'](_0x2bd090,[_0x488b79,_0x5addb3]),this;

}
});
_0x2f7a56=_0x488b79['props'];
_0x8d3ebc=_0x488b79['opts']['specialEasing'];
var _0x2b62f7,_0x1c8521,_0x5aeefb,_0x5802da;
for(_0x240f60 in _0x2f7a56)if(_0x2b62f7=_0xea5de1['camelCase'](_0x240f60),_0x1c8521=_0x8d3ebc[_0x2b62f7],_0x5aeefb=_0x2f7a56[_0x240f60],Array['isArray'](_0x5aeefb)&&(_0x1c8521=_0x5aeefb[0x1],_0x5aeefb=_0x2f7a56[_0x240f60]=_0x5aeefb[0x0]),_0x240f60!==_0x2b62f7&&(_0x2f7a56[_0x2b62f7]=_0x5aeefb,delete _0x2f7a56[_0x240f60]),_0x5802da=_0xea5de1['cssHooks'][_0x2b62f7],_0x5802da&&'expand'in _0x5802da)for(_0x240f60 in(_0x5aeefb=_0x5802da['expand'](_0x5aeefb),delete _0x2f7a56[_0x2b62f7],_0x5aeefb))_0x240f60 in _0x2f7a56||(_0x2f7a56[_0x240f60]=_0x5aeefb[_0x240f60],_0x8d3ebc[_0x240f60]=_0x1c8521);
else _0x8d3ebc[_0x2b62f7]=_0x1c8521;
for(;
_0x326ab6<_0x5f5bad;
_0x326ab6++)if(_0x240f60=_0x54bf0f['prefilters'][_0x326ab6]['call'](_0x488b79,_0x2bd090,_0x2f7a56,_0x488b79['opts']))return _0xea5de1['isFunction'](_0x240f60['stop'])&&(_0xea5de1['_queueHooks'](_0x488b79['elem'],_0x488b79['opts']['queue'])['stop']=_0xea5de1['proxy'](_0x240f60['stop'],_0x240f60)),_0x240f60;
return _0xea5de1['map'](_0x2f7a56,_0x19a6e9,_0x488b79),_0xea5de1['isFunction'](_0x488b79['opts']['start'])&&_0x488b79['opts']['start']['call'](_0x2bd090,_0x488b79),_0x488b79['progress'](_0x488b79['opts']['progress'])['done'](_0x488b79['opts']['done'],_0x488b79['opts']['complete'])['fail'](_0x488b79['opts']['fail'])['always'](_0x488b79['opts']['always']),_0xea5de1['fx']['timer'](_0xea5de1['extend'](_0xd058e1,{
'elem':_0x2bd090,'anim':_0x488b79,'queue':_0x488b79['opts']['queue']
})),_0x488b79;

}function _0xdf47a1(_0x1180d3){
return(_0x1180d3['match'](_0x42a239)||[])['join']('\x20');

}function _0xbfb084(_0x142d85){
return _0x142d85['getAttribute']&&_0x142d85['getAttribute']('class')||'';

}function _0x9421ee(_0x2aae10,_0x18db7e,_0x4c1f6f,_0x46dbab){
var _0x3cf8c4;
if(Array['isArray'](_0x18db7e))_0xea5de1['each'](_0x18db7e,function(_0x43485e,_0x1030cd){
_0x4c1f6f||_0x408f80['test'](_0x2aae10)?_0x46dbab(_0x2aae10,_0x1030cd):_0x9421ee(_0x2aae10+'['+('object'==typeof _0x1030cd&&null!=_0x1030cd?_0x43485e:'')+']',_0x1030cd,_0x4c1f6f,_0x46dbab);

});
else if(_0x4c1f6f||'object'!==_0xea5de1['type'](_0x18db7e))_0x46dbab(_0x2aae10,_0x18db7e);
else for(_0x3cf8c4 in _0x18db7e)_0x9421ee(_0x2aae10+'['+_0x3cf8c4+']',_0x18db7e[_0x3cf8c4],_0x4c1f6f,_0x46dbab);

}function _0x971aa1(_0x19c960){
return function(_0xe6e394,_0x229e4e){
'string'!=typeof _0xe6e394&&(_0x229e4e=_0xe6e394,_0xe6e394='*');
var _0x593eee,_0x4598c7=0x0,_0x58bc8e=_0xe6e394['toLowerCase']()['match'](_0x42a239)||[];
if(_0xea5de1['isFunction'](_0x229e4e))for(;
_0x593eee=_0x58bc8e[_0x4598c7++];
)'+'===_0x593eee[0x0]?(_0x593eee=_0x593eee['slice'](0x1)||'*',(_0x19c960[_0x593eee]=_0x19c960[_0x593eee]||[])['unshift'](_0x229e4e)):(_0x19c960[_0x593eee]=_0x19c960[_0x593eee]||[])['push'](_0x229e4e);

};

}function _0x57f5f2(_0xe9b86c,_0x2d2a70,_0x1271b1,_0x16866d){
function _0x86ddd1(_0x35f95d){
var _0x29af1b;
return _0x53005c[_0x35f95d]=!0x0,_0xea5de1['each'](_0xe9b86c[_0x35f95d]||[],function(_0x1ee540,_0x3554cc){
var _0x17eaf2=_0x3554cc(_0x2d2a70,_0x1271b1,_0x16866d);
return'string'!=typeof _0x17eaf2||_0x6806cf||_0x53005c[_0x17eaf2]?_0x6806cf?!(_0x29af1b=_0x17eaf2):void 0x0:(_0x2d2a70['dataTypes']['unshift'](_0x17eaf2),_0x86ddd1(_0x17eaf2),!0x1);

}),_0x29af1b;

}var _0x53005c={

},_0x6806cf=_0xe9b86c===_0xc8e831;
return _0x86ddd1(_0x2d2a70['dataTypes'][0x0])||!_0x53005c['*']&&_0x86ddd1('*');

}function _0x2d1390(_0xbd66ae,_0x285fdb){
var _0x72cb6f,_0xa0a8d6,_0x39c697=_0xea5de1['ajaxSettings']['flatOptions']||{

};
for(_0x72cb6f in _0x285fdb)void 0x0!==_0x285fdb[_0x72cb6f]&&((_0x39c697[_0x72cb6f]?_0xbd66ae:_0xa0a8d6||(_0xa0a8d6={

}))[_0x72cb6f]=_0x285fdb[_0x72cb6f]);
return _0xa0a8d6&&_0xea5de1['extend'](!0x0,_0xbd66ae,_0xa0a8d6),_0xbd66ae;

}var _0x1d7904=[],_0x1b5403=_0x7624b7['document'],_0x2a4629=Object['getPrototypeOf'],_0x41f2c8=_0x1d7904['slice'],_0x45066b=_0x1d7904['concat'],_0x5bd74a=_0x1d7904['push'],_0x41b7cf=_0x1d7904['indexOf'],_0x4909f5={

},_0x3cd1bf=_0x4909f5['toString'],_0x1a8c9f=_0x4909f5['hasOwnProperty'],_0x891dac=_0x1a8c9f['toString'],_0x2c3217=_0x891dac['call'](Object),_0x518cf9={

},_0xea5de1=function(_0x34d253,_0x45a347){
return new _0xea5de1['fn']['init'](_0x34d253,_0x45a347);

},_0x322411=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x4767ab=/^-ms-/,_0x489954=/-([a-z])/g,_0x154780=function(_0x28ccd8,_0x2dbc2f){
return _0x2dbc2f['toUpperCase']();

};
_0xea5de1['fn']=_0xea5de1['prototype']={
'jquery':'3.2.1','constructor':_0xea5de1,'length':0x0,'toArray':function(){
return _0x41f2c8['call'](this);

},'get':function(_0x1ba7ec){
return null==_0x1ba7ec?_0x41f2c8['call'](this):0x0>_0x1ba7ec?this[_0x1ba7ec+this['length']]:this[_0x1ba7ec];

},'pushStack':function(_0x442a84){
_0x442a84=_0xea5de1['merge'](this['constructor'](),_0x442a84);
return _0x442a84['prevObject']=this,_0x442a84;

},'each':function(_0x74fb79){
return _0xea5de1['each'](this,_0x74fb79);

},'map':function(_0x360f98){
return this['pushStack'](_0xea5de1['map'](this,function(_0x4ac81f,_0x524ce4){
return _0x360f98['call'](_0x4ac81f,_0x524ce4,_0x4ac81f);

}));

},'slice':function(){
return this['pushStack'](_0x41f2c8['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x4843c0){
var _0x3a0ce0=this['length'];
_0x4843c0=+_0x4843c0+(0x0>_0x4843c0?_0x3a0ce0:0x0);
return this['pushStack'](0x0<=_0x4843c0&&_0x4843c0<_0x3a0ce0?[this[_0x4843c0]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x5bd74a,'sort':_0x1d7904['sort'],'splice':_0x1d7904['splice']
};
_0xea5de1['extend']=_0xea5de1['fn']['extend']=function(){
var _0x3b4fc4,_0x3873e4,_0x1c5ca2,_0x35d474,_0x3415b7,_0x5c9aea,_0x305908=arguments[0x0]||{

},_0x4a1b5d=0x1,_0x4d8b0e=arguments['length'],_0x5c4a7a=!0x1;
'boolean'==typeof _0x305908&&(_0x5c4a7a=_0x305908,_0x305908=arguments[_0x4a1b5d]||{

},_0x4a1b5d++);
'object'==typeof _0x305908||_0xea5de1['isFunction'](_0x305908)||(_0x305908={

});
for(_0x4a1b5d===_0x4d8b0e&&(_0x305908=this,_0x4a1b5d--);
_0x4a1b5d<_0x4d8b0e;
_0x4a1b5d++)if(null!=(_0x3b4fc4=arguments[_0x4a1b5d]))for(_0x3873e4 in _0x3b4fc4)_0x1c5ca2=_0x305908[_0x3873e4],_0x35d474=_0x3b4fc4[_0x3873e4],_0x305908!==_0x35d474&&(_0x5c4a7a&&_0x35d474&&(_0xea5de1['isPlainObject'](_0x35d474)||(_0x3415b7=Array['isArray'](_0x35d474)))?(_0x3415b7?(_0x3415b7=!0x1,_0x5c9aea=_0x1c5ca2&&Array['isArray'](_0x1c5ca2)?_0x1c5ca2:[]):_0x5c9aea=_0x1c5ca2&&_0xea5de1['isPlainObject'](_0x1c5ca2)?_0x1c5ca2:{

},_0x305908[_0x3873e4]=_0xea5de1['extend'](_0x5c4a7a,_0x5c9aea,_0x35d474)):void 0x0!==_0x35d474&&(_0x305908[_0x3873e4]=_0x35d474));
return _0x305908;

};
_0xea5de1['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x10c535){
throw Error(_0x10c535);

},'noop':function(){

},'isFunction':function(_0x553dab){
return'function'===_0xea5de1['type'](_0x553dab);

},'isWindow':function(_0x54967e){
return null!=_0x54967e&&_0x54967e===_0x54967e['window'];

},'isNumeric':function(_0x2339f6){
var _0x36b503=_0xea5de1['type'](_0x2339f6);
return('number'===_0x36b503||'string'===_0x36b503)&&!isNaN(_0x2339f6-parseFloat(_0x2339f6));

},'isPlainObject':function(_0x1fb07f){
var _0x3757d9,_0x557706;
return!(!_0x1fb07f||'[object\x20Object]'!==_0x3cd1bf['call'](_0x1fb07f))&&(!(_0x3757d9=_0x2a4629(_0x1fb07f))||(_0x557706=_0x1a8c9f['call'](_0x3757d9,'constructor')&&_0x3757d9['constructor'],'function'==typeof _0x557706&&_0x891dac['call'](_0x557706)===_0x2c3217));

},'isEmptyObject':function(_0x66ddf0){
for(var _0x573663 in _0x66ddf0)return!0x1;
return!0x0;

},'type':function(_0x282ccf){
return null==_0x282ccf?_0x282ccf+'':'object'==typeof _0x282ccf||'function'==typeof _0x282ccf?_0x4909f5[_0x3cd1bf['call'](_0x282ccf)]||'object':typeof _0x282ccf;

},'globalEval':function(_0x4708b9){
_0x44bc59(_0x4708b9);

},'camelCase':function(_0x4ceb55){
return _0x4ceb55['replace'](_0x4767ab,'ms-')['replace'](_0x489954,_0x154780);

},'each':function(_0x6cb95,_0x1e2ac7){
var _0x2db233,_0x43216d=0x0;
if(_0x512634(_0x6cb95))for(_0x2db233=_0x6cb95['length'];
_0x43216d<_0x2db233&&!0x1!==_0x1e2ac7['call'](_0x6cb95[_0x43216d],_0x43216d,_0x6cb95[_0x43216d]);
_0x43216d++);
else for(_0x43216d in _0x6cb95)if(!0x1===_0x1e2ac7['call'](_0x6cb95[_0x43216d],_0x43216d,_0x6cb95[_0x43216d]))break;
return _0x6cb95;

},'trim':function(_0x4d6227){
return null==_0x4d6227?'':(_0x4d6227+'')['replace'](_0x322411,'');

},'makeArray':function(_0x267a42,_0x5bc222){
var _0x2441e2=_0x5bc222||[];
return null!=_0x267a42&&(_0x512634(Object(_0x267a42))?_0xea5de1['merge'](_0x2441e2,'string'==typeof _0x267a42?[_0x267a42]:_0x267a42):_0x5bd74a['call'](_0x2441e2,_0x267a42)),_0x2441e2;

},'inArray':function(_0x3cc68a,_0x2f8fd0,_0x58f135){
return null==_0x2f8fd0?-0x1:_0x41b7cf['call'](_0x2f8fd0,_0x3cc68a,_0x58f135);

},'merge':function(_0x22ad67,_0x4ccacb){
for(var _0x10bdbb=+_0x4ccacb['length'],_0x290c0f=0x0,_0x49a112=_0x22ad67['length'];
_0x290c0f<_0x10bdbb;
_0x290c0f++)_0x22ad67[_0x49a112++]=_0x4ccacb[_0x290c0f];
return _0x22ad67['length']=_0x49a112,_0x22ad67;

},'grep':function(_0x41d18b,_0x1c9749,_0x1e3a97){
for(var _0xd15730=[],_0x3d2fe5=0x0,_0x17b2a8=_0x41d18b['length'],_0x1c7462=!_0x1e3a97;
_0x3d2fe5<_0x17b2a8;
_0x3d2fe5++)_0x1e3a97=!_0x1c9749(_0x41d18b[_0x3d2fe5],_0x3d2fe5),_0x1e3a97!==_0x1c7462&&_0xd15730['push'](_0x41d18b[_0x3d2fe5]);
return _0xd15730;

},'map':function(_0x2d212e,_0x4ea1b9,_0x4fb5df){
var _0x440c03,_0x108dcd,_0x3ffe23=0x0,_0x1f2485=[];
if(_0x512634(_0x2d212e))for(_0x440c03=_0x2d212e['length'];
_0x3ffe23<_0x440c03;
_0x3ffe23++)_0x108dcd=_0x4ea1b9(_0x2d212e[_0x3ffe23],_0x3ffe23,_0x4fb5df),null!=_0x108dcd&&_0x1f2485['push'](_0x108dcd);
else for(_0x3ffe23 in _0x2d212e)_0x108dcd=_0x4ea1b9(_0x2d212e[_0x3ffe23],_0x3ffe23,_0x4fb5df),null!=_0x108dcd&&_0x1f2485['push'](_0x108dcd);
return _0x45066b['apply']([],_0x1f2485);

},'guid':0x1,'proxy':function(_0x525418,_0x19d5c9){
var _0xeb69b1,_0x245dd3,_0x2024d2;
if('string'==typeof _0x19d5c9&&(_0xeb69b1=_0x525418[_0x19d5c9],_0x19d5c9=_0x525418,_0x525418=_0xeb69b1),_0xea5de1['isFunction'](_0x525418))return _0x245dd3=_0x41f2c8['call'](arguments,0x2),_0x2024d2=function(){
return _0x525418['apply'](_0x19d5c9||this,_0x245dd3['concat'](_0x41f2c8['call'](arguments)));

},_0x2024d2['guid']=_0x525418['guid']=_0x525418['guid']||_0xea5de1['guid']++,_0x2024d2;

},'now':Date['now'],'support':_0x518cf9
});
'function'==typeof Symbol&&(_0xea5de1['fn'][Symbol['iterator']]=_0x1d7904[Symbol['iterator']]);
_0xea5de1['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x3c3f80,_0x37101a){
_0x4909f5['[object\x20'+_0x37101a+']']=_0x37101a['toLowerCase']();

});
var _0xcf2085,_0x3bc7c4=_0x7624b7,_0x283ca0=function(_0x290021,_0x17a055,_0x251a66,_0x1d1f5e){
var _0x37a142,_0xbff2fb,_0x229d06,_0x212245,_0x1fbeee,_0x4a622b=_0x17a055&&_0x17a055['ownerDocument'],_0xf478a3=_0x17a055?_0x17a055['nodeType']:0x9;
if(_0x251a66=_0x251a66||[],'string'!=typeof _0x290021||!_0x290021||0x1!==_0xf478a3&&0x9!==_0xf478a3&&0xb!==_0xf478a3)return _0x251a66;
if(!_0x1d1f5e&&((_0x17a055?_0x17a055['ownerDocument']||_0x17a055:_0x5695a2)!==_0x5a8c4b&&_0x1d7a68(_0x17a055),_0x17a055=_0x17a055||_0x5a8c4b,_0x2d8f0c)){
if(0xb!==_0xf478a3&&(_0x212245=_0xcfdf2e['exec'](_0x290021)))if(_0x37a142=_0x212245[0x1])if(0x9===_0xf478a3){
if(!(_0xbff2fb=_0x17a055['getElementById'](_0x37a142)))return _0x251a66;
if(_0xbff2fb['id']===_0x37a142)return _0x251a66['push'](_0xbff2fb),_0x251a66;

}else{
if(_0x4a622b&&(_0xbff2fb=_0x4a622b['getElementById'](_0x37a142))&&_0x634a2e(_0x17a055,_0xbff2fb)&&_0xbff2fb['id']===_0x37a142)return _0x251a66['push'](_0xbff2fb),_0x251a66;

}else{
if(_0x212245[0x2])return _0x38d2b2['apply'](_0x251a66,_0x17a055['getElementsByTagName'](_0x290021)),_0x251a66;
if((_0x37a142=_0x212245[0x3])&&_0x1de38b['getElementsByClassName']&&_0x17a055['getElementsByClassName'])return _0x38d2b2['apply'](_0x251a66,_0x17a055['getElementsByClassName'](_0x37a142)),_0x251a66;

}if(_0x1de38b['qsa']&&!_0xdb473b[_0x290021+'\x20']&&(!_0x22b8a0||!_0x22b8a0['test'](_0x290021))){
if(0x1!==_0xf478a3)_0x4a622b=_0x17a055,_0x1fbeee=_0x290021;
else if('object'!==_0x17a055['nodeName']['toLowerCase']()){
(_0x229d06=_0x17a055['getAttribute']('id'))?_0x229d06=_0x229d06['replace'](_0x9d3214,_0x195b89):_0x17a055['setAttribute']('id',_0x229d06=_0x3a8e32);
_0xbff2fb=_0x4c6815(_0x290021);
for(_0x37a142=_0xbff2fb['length'];
_0x37a142--;
)_0xbff2fb[_0x37a142]='#'+_0x229d06+'\x20'+_0x130625(_0xbff2fb[_0x37a142]);
_0x1fbeee=_0xbff2fb['join'](',');
_0x4a622b=_0xfa87fd['test'](_0x290021)&&_0x454a39(_0x17a055['parentNode'])||_0x17a055;

}if(_0x1fbeee)try{
return _0x38d2b2['apply'](_0x251a66,_0x4a622b['querySelectorAll'](_0x1fbeee)),_0x251a66;

}catch(_0x13ec98){

}finally{
_0x229d06===_0x3a8e32&&_0x17a055['removeAttribute']('id');

}
}
}return _0x100de4(_0x290021['replace'](_0x127d29,'$1'),_0x17a055,_0x251a66,_0x1d1f5e);

},_0x43214a=function(){
function _0x432c9a(_0x3e5f8e,_0x24c5cc){
return _0x445d89['push'](_0x3e5f8e+'\x20')>_0x32e781['cacheLength']&&delete _0x432c9a[_0x445d89['shift']()],_0x432c9a[_0x3e5f8e+'\x20']=_0x24c5cc;

}var _0x445d89=[];
return _0x432c9a;

},_0x3383a7=function(_0x2549e5){
return _0x2549e5[_0x3a8e32]=!0x0,_0x2549e5;

},_0x22c117=function(_0x5c93a8){
var _0x478146=_0x5a8c4b['createElement']('fieldset');
try{
return!!_0x5c93a8(_0x478146);

}catch(_0x58fcf1){
return!0x1;

}finally{
_0x478146['parentNode']&&_0x478146['parentNode']['removeChild'](_0x478146);

}
},_0x592e4a=function(_0x5224c9,_0x492dfa){
for(var _0x43777c=_0x5224c9['split']('|'),_0x3c8222=_0x43777c['length'];
_0x3c8222--;
)_0x32e781['attrHandle'][_0x43777c[_0x3c8222]]=_0x492dfa;

},_0x14c29c=function(_0x51a200,_0x1eeace){
var _0x3621df=_0x1eeace&&_0x51a200,_0x2635ff=_0x3621df&&0x1===_0x51a200['nodeType']&&0x1===_0x1eeace['nodeType']&&_0x51a200['sourceIndex']-_0x1eeace['sourceIndex'];
if(_0x2635ff)return _0x2635ff;
if(_0x3621df)for(;
_0x3621df=_0x3621df['nextSibling'];
)if(_0x3621df===_0x1eeace)return-0x1;
return _0x51a200?0x1:-0x1;

},_0x15d964=function(_0x1ee71f){
return function(_0x1c9eab){
return'input'===_0x1c9eab['nodeName']['toLowerCase']()&&_0x1c9eab['type']===_0x1ee71f;

};

},_0x16f760=function(_0xaf5a51){
return function(_0x3308d8){
var _0x30bfdd=_0x3308d8['nodeName']['toLowerCase']();
return('input'===_0x30bfdd||'button'===_0x30bfdd)&&_0x3308d8['type']===_0xaf5a51;

};

},_0x5776b9=function(_0x12be6e){
return function(_0x3604d3){
return'form'in _0x3604d3?_0x3604d3['parentNode']&&!0x1===_0x3604d3['disabled']?'label'in _0x3604d3?'label'in _0x3604d3['parentNode']?_0x3604d3['parentNode']['disabled']===_0x12be6e:_0x3604d3['disabled']===_0x12be6e:_0x3604d3['isDisabled']===_0x12be6e||_0x3604d3['isDisabled']!==!_0x12be6e&&_0x1bd5ea(_0x3604d3)===_0x12be6e:_0x3604d3['disabled']===_0x12be6e:'label'in _0x3604d3&&_0x3604d3['disabled']===_0x12be6e;

};

},_0x4cfaad=function(_0x85a4e5){
return _0x3383a7(function(_0x4c6f0b){
return _0x4c6f0b=+_0x4c6f0b,_0x3383a7(function(_0x271ca3,_0xd2ea6f){
for(var _0x1fa49d,_0x28d388=_0x85a4e5([],_0x271ca3['length'],_0x4c6f0b),_0x4791b9=_0x28d388['length'];
_0x4791b9--;
)_0x271ca3[_0x1fa49d=_0x28d388[_0x4791b9]]&&(_0x271ca3[_0x1fa49d]=!(_0xd2ea6f[_0x1fa49d]=_0x271ca3[_0x1fa49d]));

});

});

},_0x454a39=function(_0x505a79){
return _0x505a79&&'undefined'!=typeof _0x505a79['getElementsByTagName']&&_0x505a79;

},_0xe4972a=function(){

},_0x130625=function(_0x9da3da){
for(var _0x5586ec=0x0,_0x4e85b0=_0x9da3da['length'],_0x2f3574='';
_0x5586ec<_0x4e85b0;
_0x5586ec++)_0x2f3574+=_0x9da3da[_0x5586ec]['value'];
return _0x2f3574;

},_0x4720b1=function(_0x3bc394,_0x38867c,_0x2ceceb){
var _0x42a583=_0x38867c['dir'],_0x2ed454=_0x38867c['next'],_0x412009=_0x2ed454||_0x42a583,_0x18ef22=_0x2ceceb&&'parentNode'===_0x412009,_0x73fb56=_0x3dd799++;
return _0x38867c['first']?function(_0x364e8d,_0x2cf3cd,_0x3c6105){
for(;
_0x364e8d=_0x364e8d[_0x42a583];
)if(0x1===_0x364e8d['nodeType']||_0x18ef22)return _0x3bc394(_0x364e8d,_0x2cf3cd,_0x3c6105);
return!0x1;

}:function(_0x46dd2f,_0xb289f6,_0x42305e){
var _0x505e95,_0x37fdb4,_0x11bb11,_0x5b507b=[_0x21aad1,_0x73fb56];
if(_0x42305e)for(;
_0x46dd2f=_0x46dd2f[_0x42a583];
){
if((0x1===_0x46dd2f['nodeType']||_0x18ef22)&&_0x3bc394(_0x46dd2f,_0xb289f6,_0x42305e))return!0x0;

}else for(;
_0x46dd2f=_0x46dd2f[_0x42a583];
)if(0x1===_0x46dd2f['nodeType']||_0x18ef22)if(_0x11bb11=_0x46dd2f[_0x3a8e32]||(_0x46dd2f[_0x3a8e32]={

}),_0x37fdb4=_0x11bb11[_0x46dd2f['uniqueID']]||(_0x11bb11[_0x46dd2f['uniqueID']]={

}),_0x2ed454&&_0x2ed454===_0x46dd2f['nodeName']['toLowerCase']())_0x46dd2f=_0x46dd2f[_0x42a583]||_0x46dd2f;
else{
if((_0x505e95=_0x37fdb4[_0x412009])&&_0x505e95[0x0]===_0x21aad1&&_0x505e95[0x1]===_0x73fb56)return _0x5b507b[0x2]=_0x505e95[0x2];
if(_0x37fdb4[_0x412009]=_0x5b507b,_0x5b507b[0x2]=_0x3bc394(_0x46dd2f,_0xb289f6,_0x42305e))return!0x0;

}return!0x1;

};

},_0x32b640=function(_0x51c4b6){
return 0x1<_0x51c4b6['length']?function(_0x25f195,_0x2320f9,_0x17cffb){
for(var _0x470c02=_0x51c4b6['length'];
_0x470c02--;
)if(!_0x51c4b6[_0x470c02](_0x25f195,_0x2320f9,_0x17cffb))return!0x1;
return!0x0;

}:_0x51c4b6[0x0];

},_0xc81393=function(_0x272233,_0x285dc5,_0x59dc02,_0x1fdd8e,_0x41cfa5){
for(var _0x3ece14,_0x3be527=[],_0x4b60ea=0x0,_0x32dfe7=_0x272233['length'],_0x250b51=null!=_0x285dc5;
_0x4b60ea<_0x32dfe7;
_0x4b60ea++)(_0x3ece14=_0x272233[_0x4b60ea])&&(_0x59dc02&&!_0x59dc02(_0x3ece14,_0x1fdd8e,_0x41cfa5)||(_0x3be527['push'](_0x3ece14),_0x250b51&&_0x285dc5['push'](_0x4b60ea)));
return _0x3be527;

},_0x4aabf6=function(_0x20b9e3,_0x4fe2b2,_0x4b1a25,_0x92da6,_0x23b5fb,_0x562154){
return _0x92da6&&!_0x92da6[_0x3a8e32]&&(_0x92da6=_0x4aabf6(_0x92da6)),_0x23b5fb&&!_0x23b5fb[_0x3a8e32]&&(_0x23b5fb=_0x4aabf6(_0x23b5fb,_0x562154)),_0x3383a7(function(_0x4b9b21,_0x4be57e,_0x4b1e28,_0x170da3){
var _0x288abe,_0x55d24f,_0x2039cc=[],_0x4a6cac=[],_0x56ecfa=_0x4be57e['length'],_0x5ef431;
if(!(_0x5ef431=_0x4b9b21)){
_0x5ef431=_0x4fe2b2||'*';
for(var _0x323d28=_0x4b1e28['nodeType']?[_0x4b1e28]:_0x4b1e28,_0x1221e7=[],_0x7b77a8=0x0,_0x54c618=_0x323d28['length'];
_0x7b77a8<_0x54c618;
_0x7b77a8++)_0x283ca0(_0x5ef431,_0x323d28[_0x7b77a8],_0x1221e7);
_0x5ef431=_0x1221e7;

}_0x5ef431=!_0x20b9e3||!_0x4b9b21&&_0x4fe2b2?_0x5ef431:_0xc81393(_0x5ef431,_0x2039cc,_0x20b9e3,_0x4b1e28,_0x170da3);
_0x323d28=_0x4b1a25?_0x23b5fb||(_0x4b9b21?_0x20b9e3:_0x56ecfa||_0x92da6)?[]:_0x4be57e:_0x5ef431;
if(_0x4b1a25&&_0x4b1a25(_0x5ef431,_0x323d28,_0x4b1e28,_0x170da3),_0x92da6){
_0x288abe=_0xc81393(_0x323d28,_0x4a6cac);
_0x92da6(_0x288abe,[],_0x4b1e28,_0x170da3);
for(_0x4b1e28=_0x288abe['length'];
_0x4b1e28--;
)(_0x55d24f=_0x288abe[_0x4b1e28])&&(_0x323d28[_0x4a6cac[_0x4b1e28]]=!(_0x5ef431[_0x4a6cac[_0x4b1e28]]=_0x55d24f));

}if(_0x4b9b21){
if(_0x23b5fb||_0x20b9e3){
if(_0x23b5fb){
_0x288abe=[];
for(_0x4b1e28=_0x323d28['length'];
_0x4b1e28--;
)(_0x55d24f=_0x323d28[_0x4b1e28])&&_0x288abe['push'](_0x5ef431[_0x4b1e28]=_0x55d24f);
_0x23b5fb(null,_0x323d28=[],_0x288abe,_0x170da3);

}for(_0x4b1e28=_0x323d28['length'];
_0x4b1e28--;
)(_0x55d24f=_0x323d28[_0x4b1e28])&&-0x1<(_0x288abe=_0x23b5fb?_0x14b8e2(_0x4b9b21,_0x55d24f):_0x2039cc[_0x4b1e28])&&(_0x4b9b21[_0x288abe]=!(_0x4be57e[_0x288abe]=_0x55d24f));

}
}else _0x323d28=_0xc81393(_0x323d28===_0x4be57e?_0x323d28['splice'](_0x56ecfa,_0x323d28['length']):_0x323d28),_0x23b5fb?_0x23b5fb(null,_0x4be57e,_0x323d28,_0x170da3):_0x38d2b2['apply'](_0x4be57e,_0x323d28);

});

},_0x37b5ef=function(_0x339b3f){
var _0x1567fd,_0x3b418d,_0x4bbe49,_0x1b5325=_0x339b3f['length'],_0xd3783c=_0x32e781['relative'][_0x339b3f[0x0]['type']];
_0x3b418d=_0xd3783c||_0x32e781['relative']['\x20'];
for(var _0x1d6346=_0xd3783c?0x1:0x0,_0xd5301e=_0x4720b1(function(_0x47ba5a){
return _0x47ba5a===_0x1567fd;

},_0x3b418d,!0x0),_0x1f9d67=_0x4720b1(function(_0x5173fd){
return-0x1<_0x14b8e2(_0x1567fd,_0x5173fd);

},_0x3b418d,!0x0),_0x43e68a=[function(_0x72231b,_0x193f6c,_0x26d75b){
_0x72231b=!_0xd3783c&&(_0x26d75b||_0x193f6c!==_0x13202c)||((_0x1567fd=_0x193f6c)['nodeType']?_0xd5301e(_0x72231b,_0x193f6c,_0x26d75b):_0x1f9d67(_0x72231b,_0x193f6c,_0x26d75b));
return _0x1567fd=null,_0x72231b;

}];
_0x1d6346<_0x1b5325;
_0x1d6346++)if(_0x3b418d=_0x32e781['relative'][_0x339b3f[_0x1d6346]['type']])_0x43e68a=[_0x4720b1(_0x32b640(_0x43e68a),_0x3b418d)];
else{
if(_0x3b418d=_0x32e781['filter'][_0x339b3f[_0x1d6346]['type']]['apply'](null,_0x339b3f[_0x1d6346]['matches']),_0x3b418d[_0x3a8e32]){
for(_0x4bbe49=++_0x1d6346;
_0x4bbe49<_0x1b5325&&!_0x32e781['relative'][_0x339b3f[_0x4bbe49]['type']];
_0x4bbe49++);
return _0x4aabf6(0x1<_0x1d6346&&_0x32b640(_0x43e68a),0x1<_0x1d6346&&_0x130625(_0x339b3f['slice'](0x0,_0x1d6346-0x1)['concat']({
'value':'\x20'===_0x339b3f[_0x1d6346-0x2]['type']?'*':''
}))['replace'](_0x127d29,'$1'),_0x3b418d,_0x1d6346<_0x4bbe49&&_0x37b5ef(_0x339b3f['slice'](_0x1d6346,_0x4bbe49)),_0x4bbe49<_0x1b5325&&_0x37b5ef(_0x339b3f=_0x339b3f['slice'](_0x4bbe49)),_0x4bbe49<_0x1b5325&&_0x130625(_0x339b3f));

}_0x43e68a['push'](_0x3b418d);

}return _0x32b640(_0x43e68a);

},_0x9e0614,_0x1de38b,_0x32e781,_0x5897f4,_0x5ac367,_0x4c6815,_0x574731,_0x100de4,_0x13202c,_0x2593a8,_0x5dff12,_0x1d7a68,_0x5a8c4b,_0x222462,_0x2d8f0c,_0x22b8a0,_0x4cf1ff,_0x3f5d75,_0x634a2e,_0x3a8e32='sizzle'+0x1*new Date(),_0x5695a2=_0x3bc7c4['document'],_0x21aad1=0x0,_0x3dd799=0x0,_0x50e548=_0x43214a(),_0x478086=_0x43214a(),_0xdb473b=_0x43214a(),_0x3ef34a=function(_0x557de,_0x57fe6b){
return _0x557de===_0x57fe6b&&(_0x5dff12=!0x0),0x0;

},_0xe3772a={

}['hasOwnProperty'],_0xdfb25b=[],_0x4f7974=_0xdfb25b['pop'],_0x26ed4d=_0xdfb25b['push'],_0x38d2b2=_0xdfb25b['push'],_0x182412=_0xdfb25b['slice'],_0x14b8e2=function(_0x2c82d1,_0x49b015){
for(var _0x29bcf1=0x0,_0x1f2ffd=_0x2c82d1['length'];
_0x29bcf1<_0x1f2ffd;
_0x29bcf1++)if(_0x2c82d1[_0x29bcf1]===_0x49b015)return _0x29bcf1;
return-0x1;

},_0x40c958=/[\x20\t\r\n\f]+/g,_0x127d29=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x273f01=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x46e7d0=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x40c022=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x5f08fe=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x4eb982=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x1ecd58={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x1bf7ed=/^(?:input|select|textarea|button)$/i,_0x239cf2=/^h\d$/i,_0x5c3df5=/^[^{
]+\{
\s*\[native \w/,_0xcfdf2e=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0xfa87fd=/[+~]/,_0x226781=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x4caae9=function(_0x411cd9,_0x3f7fce,_0x4ee665){
_0x411cd9='0x'+_0x3f7fce-0x10000;
return _0x411cd9!==_0x411cd9||_0x4ee665?_0x3f7fce:0x0>_0x411cd9?String['fromCharCode'](_0x411cd9+0x10000):String['fromCharCode'](_0x411cd9>>0xa|0xd800,0x3ff&_0x411cd9|0xdc00);

},_0x9d3214=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x195b89=function(_0x1131d6,_0x2aa641){
return _0x2aa641?' '===_0x1131d6?'�':_0x1131d6['slice'](0x0,-0x1)+'\x5c'+_0x1131d6['charCodeAt'](_0x1131d6['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x1131d6;

},_0x1d2748=function(){
_0x1d7a68();

},_0x1bd5ea=_0x4720b1(function(_0x42ae15){
return!0x0===_0x42ae15['disabled']&&('form'in _0x42ae15||'label'in _0x42ae15);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x38d2b2['apply'](_0xdfb25b=_0x182412['call'](_0x5695a2['childNodes']),_0x5695a2['childNodes']),_0xdfb25b[_0x5695a2['childNodes']['length']]['nodeType'];

}catch(_0x1c17e8){
_0x38d2b2={
'apply':_0xdfb25b['length']?function(_0x4028b7,_0xf743d8){
_0x26ed4d['apply'](_0x4028b7,_0x182412['call'](_0xf743d8));

}:function(_0x3b88bc,_0x14c5c9){
for(var _0x3a294b=_0x3b88bc['length'],_0x231fbf=0x0;
_0x3b88bc[_0x3a294b++]=_0x14c5c9[_0x231fbf++];
);
_0x3b88bc['length']=_0x3a294b-0x1;

}
};

}_0x1de38b=_0x283ca0['support']={

};
_0x5ac367=_0x283ca0['isXML']=function(_0x2bd157){
_0x2bd157=_0x2bd157&&(_0x2bd157['ownerDocument']||_0x2bd157)['documentElement'];
return!!_0x2bd157&&'HTML'!==_0x2bd157['nodeName'];

};
_0x1d7a68=_0x283ca0['setDocument']=function(_0x161088){
var _0x1894ef,_0x28b918;
_0x161088=_0x161088?_0x161088['ownerDocument']||_0x161088:_0x5695a2;
return _0x161088!==_0x5a8c4b&&0x9===_0x161088['nodeType']&&_0x161088['documentElement']?(_0x5a8c4b=_0x161088,_0x222462=_0x5a8c4b['documentElement'],_0x2d8f0c=!_0x5ac367(_0x5a8c4b),_0x5695a2!==_0x5a8c4b&&(_0x28b918=_0x5a8c4b['defaultView'])&&_0x28b918['top']!==_0x28b918&&(_0x28b918['addEventListener']?_0x28b918['addEventListener']('unload',_0x1d2748,!0x1):_0x28b918['attachEvent']&&_0x28b918['attachEvent']('onunload',_0x1d2748)),_0x1de38b['attributes']=_0x22c117(function(_0x37e3f8){
return _0x37e3f8['className']='i',!_0x37e3f8['getAttribute']('className');

}),_0x1de38b['getElementsByTagName']=_0x22c117(function(_0x554e01){
return _0x554e01['appendChild'](_0x5a8c4b['createComment']('')),!_0x554e01['getElementsByTagName']('*')['length'];

}),_0x1de38b['getElementsByClassName']=_0x5c3df5['test'](_0x5a8c4b['getElementsByClassName']),_0x1de38b['getById']=_0x22c117(function(_0x284baa){
return _0x222462['appendChild'](_0x284baa)['id']=_0x3a8e32,!_0x5a8c4b['getElementsByName']||!_0x5a8c4b['getElementsByName'](_0x3a8e32)['length'];

}),_0x1de38b['getById']?(_0x32e781['filter']['ID']=function(_0x3d3ccf){
var _0x3244e9=_0x3d3ccf['replace'](_0x226781,_0x4caae9);
return function(_0x4983ba){
return _0x4983ba['getAttribute']('id')===_0x3244e9;

};

},_0x32e781['find']['ID']=function(_0x280c5b,_0x302135){
if('undefined'!=typeof _0x302135['getElementById']&&_0x2d8f0c){
var _0x870b2a=_0x302135['getElementById'](_0x280c5b);
return _0x870b2a?[_0x870b2a]:[];

}
}):(_0x32e781['filter']['ID']=function(_0x438336){
var _0x37d266=_0x438336['replace'](_0x226781,_0x4caae9);
return function(_0x3ef6bb){
return(_0x3ef6bb='undefined'!=typeof _0x3ef6bb['getAttributeNode']&&_0x3ef6bb['getAttributeNode']('id'))&&_0x3ef6bb['value']===_0x37d266;

};

},_0x32e781['find']['ID']=function(_0x5abe20,_0x42c5eb){
if('undefined'!=typeof _0x42c5eb['getElementById']&&_0x2d8f0c){
var _0x272d58,_0x23a5bb,_0x1e8e06,_0x36186c=_0x42c5eb['getElementById'](_0x5abe20);
if(_0x36186c){
if(_0x272d58=_0x36186c['getAttributeNode']('id'),_0x272d58&&_0x272d58['value']===_0x5abe20)return[_0x36186c];
_0x1e8e06=_0x42c5eb['getElementsByName'](_0x5abe20);
for(_0x23a5bb=0x0;
_0x36186c=_0x1e8e06[_0x23a5bb++];
)if(_0x272d58=_0x36186c['getAttributeNode']('id'),_0x272d58&&_0x272d58['value']===_0x5abe20)return[_0x36186c];

}return[];

}
}),_0x32e781['find']['TAG']=_0x1de38b['getElementsByTagName']?function(_0x33c489,_0x5d15fb){
return'undefined'!=typeof _0x5d15fb['getElementsByTagName']?_0x5d15fb['getElementsByTagName'](_0x33c489):_0x1de38b['qsa']?_0x5d15fb['querySelectorAll'](_0x33c489):void 0x0;

}:function(_0x597c57,_0x399412){
var _0x1caa3c,_0x102add=[],_0x5ed6db=0x0,_0x1816b7=_0x399412['getElementsByTagName'](_0x597c57);
if('*'===_0x597c57){
for(;
_0x1caa3c=_0x1816b7[_0x5ed6db++];
)0x1===_0x1caa3c['nodeType']&&_0x102add['push'](_0x1caa3c);
return _0x102add;

}return _0x1816b7;

},_0x32e781['find']['CLASS']=_0x1de38b['getElementsByClassName']&&function(_0x4ef0f9,_0xa9df8a){
if('undefined'!=typeof _0xa9df8a['getElementsByClassName']&&_0x2d8f0c)return _0xa9df8a['getElementsByClassName'](_0x4ef0f9);

},_0x4cf1ff=[],_0x22b8a0=[],(_0x1de38b['qsa']=_0x5c3df5['test'](_0x5a8c4b['querySelectorAll']))&&(_0x22c117(function(_0x38931d){
_0x222462['appendChild'](_0x38931d)['innerHTML']='<a\x20id=\x27'+_0x3a8e32+'\x27></a><select\x20id=\x27'+_0x3a8e32+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x38931d['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x22b8a0['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x38931d['querySelectorAll']('[selected]')['length']||_0x22b8a0['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x38931d['querySelectorAll']('[id~='+_0x3a8e32+'-]')['length']||_0x22b8a0['push']('~=');
_0x38931d['querySelectorAll'](':checked')['length']||_0x22b8a0['push'](':checked');
_0x38931d['querySelectorAll']('a#'+_0x3a8e32+'+*')['length']||_0x22b8a0['push']('.#.+[+~]');

}),_0x22c117(function(_0x5ac3b4){
_0x5ac3b4['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x181733=_0x5a8c4b['createElement']('input');
_0x181733['setAttribute']('type','hidden');
_0x5ac3b4['appendChild'](_0x181733)['setAttribute']('name','D');
_0x5ac3b4['querySelectorAll']('[name=d]')['length']&&_0x22b8a0['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x5ac3b4['querySelectorAll'](':enabled')['length']&&_0x22b8a0['push'](':enabled',':disabled');
_0x222462['appendChild'](_0x5ac3b4)['disabled']=!0x0;
0x2!==_0x5ac3b4['querySelectorAll'](':disabled')['length']&&_0x22b8a0['push'](':enabled',':disabled');
_0x5ac3b4['querySelectorAll']('*,:x');
_0x22b8a0['push'](',.*:');

})),(_0x1de38b['matchesSelector']=_0x5c3df5['test'](_0x3f5d75=_0x222462['matches']||_0x222462['webkitMatchesSelector']||_0x222462['mozMatchesSelector']||_0x222462['oMatchesSelector']||_0x222462['msMatchesSelector']))&&_0x22c117(function(_0x33beb9){
_0x1de38b['disconnectedMatch']=_0x3f5d75['call'](_0x33beb9,'*');
_0x3f5d75['call'](_0x33beb9,'[s!=\x27\x27]:x');
_0x4cf1ff['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x22b8a0=_0x22b8a0['length']&&RegExp(_0x22b8a0['join']('|')),_0x4cf1ff=_0x4cf1ff['length']&&RegExp(_0x4cf1ff['join']('|')),_0x1894ef=_0x5c3df5['test'](_0x222462['compareDocumentPosition']),_0x634a2e=_0x1894ef||_0x5c3df5['test'](_0x222462['contains'])?function(_0x3537d2,_0x3eebfd){
var _0x5e670f=0x9===_0x3537d2['nodeType']?_0x3537d2['documentElement']:_0x3537d2,_0x41847f=_0x3eebfd&&_0x3eebfd['parentNode'];
return _0x3537d2===_0x41847f||!(!_0x41847f||0x1!==_0x41847f['nodeType']||!(_0x5e670f['contains']?_0x5e670f['contains'](_0x41847f):_0x3537d2['compareDocumentPosition']&&0x10&_0x3537d2['compareDocumentPosition'](_0x41847f)));

}:function(_0x4455c1,_0x1c05b7){
if(_0x1c05b7)for(;
_0x1c05b7=_0x1c05b7['parentNode'];
)if(_0x1c05b7===_0x4455c1)return!0x0;
return!0x1;

},_0x3ef34a=_0x1894ef?function(_0x239602,_0x56cad6){
if(_0x239602===_0x56cad6)return _0x5dff12=!0x0,0x0;
var _0x37a540=!_0x239602['compareDocumentPosition']-!_0x56cad6['compareDocumentPosition'];
return _0x37a540?_0x37a540:(_0x37a540=(_0x239602['ownerDocument']||_0x239602)===(_0x56cad6['ownerDocument']||_0x56cad6)?_0x239602['compareDocumentPosition'](_0x56cad6):0x1,0x1&_0x37a540||!_0x1de38b['sortDetached']&&_0x56cad6['compareDocumentPosition'](_0x239602)===_0x37a540?_0x239602===_0x5a8c4b||_0x239602['ownerDocument']===_0x5695a2&&_0x634a2e(_0x5695a2,_0x239602)?-0x1:_0x56cad6===_0x5a8c4b||_0x56cad6['ownerDocument']===_0x5695a2&&_0x634a2e(_0x5695a2,_0x56cad6)?0x1:_0x2593a8?_0x14b8e2(_0x2593a8,_0x239602)-_0x14b8e2(_0x2593a8,_0x56cad6):0x0:0x4&_0x37a540?-0x1:0x1);

}:function(_0x5415b5,_0x5a4bd2){
if(_0x5415b5===_0x5a4bd2)return _0x5dff12=!0x0,0x0;
var _0x2281c3,_0x49a45b=0x0;
_0x2281c3=_0x5415b5['parentNode'];
var _0x4a09d9=_0x5a4bd2['parentNode'],_0x5c84d2=[_0x5415b5],_0x22d231=[_0x5a4bd2];
if(!_0x2281c3||!_0x4a09d9)return _0x5415b5===_0x5a8c4b?-0x1:_0x5a4bd2===_0x5a8c4b?0x1:_0x2281c3?-0x1:_0x4a09d9?0x1:_0x2593a8?_0x14b8e2(_0x2593a8,_0x5415b5)-_0x14b8e2(_0x2593a8,_0x5a4bd2):0x0;
if(_0x2281c3===_0x4a09d9)return _0x14c29c(_0x5415b5,_0x5a4bd2);
for(_0x2281c3=_0x5415b5;
_0x2281c3=_0x2281c3['parentNode'];
)_0x5c84d2['unshift'](_0x2281c3);
for(_0x2281c3=_0x5a4bd2;
_0x2281c3=_0x2281c3['parentNode'];
)_0x22d231['unshift'](_0x2281c3);
for(;
_0x5c84d2[_0x49a45b]===_0x22d231[_0x49a45b];
)_0x49a45b++;
return _0x49a45b?_0x14c29c(_0x5c84d2[_0x49a45b],_0x22d231[_0x49a45b]):_0x5c84d2[_0x49a45b]===_0x5695a2?-0x1:_0x22d231[_0x49a45b]===_0x5695a2?0x1:0x0;

},_0x5a8c4b):_0x5a8c4b;

};
_0x283ca0['matches']=function(_0x3e55e7,_0x538759){
return _0x283ca0(_0x3e55e7,null,null,_0x538759);

};
_0x283ca0['matchesSelector']=function(_0x1727ed,_0x1e59c1){
if((_0x1727ed['ownerDocument']||_0x1727ed)!==_0x5a8c4b&&_0x1d7a68(_0x1727ed),_0x1e59c1=_0x1e59c1['replace'](_0x40c022,'=\x27$1\x27]'),_0x1de38b['matchesSelector']&&_0x2d8f0c&&!_0xdb473b[_0x1e59c1+'\x20']&&(!_0x4cf1ff||!_0x4cf1ff['test'](_0x1e59c1))&&(!_0x22b8a0||!_0x22b8a0['test'](_0x1e59c1)))try{
var _0x2d3f66=_0x3f5d75['call'](_0x1727ed,_0x1e59c1);
if(_0x2d3f66||_0x1de38b['disconnectedMatch']||_0x1727ed['document']&&0xb!==_0x1727ed['document']['nodeType'])return _0x2d3f66;

}catch(_0x4472e3){

}return 0x0<_0x283ca0(_0x1e59c1,_0x5a8c4b,null,[_0x1727ed])['length'];

};
_0x283ca0['contains']=function(_0x206058,_0x13abe1){
return(_0x206058['ownerDocument']||_0x206058)!==_0x5a8c4b&&_0x1d7a68(_0x206058),_0x634a2e(_0x206058,_0x13abe1);

};
_0x283ca0['attr']=function(_0x4cbe56,_0x36555f){
(_0x4cbe56['ownerDocument']||_0x4cbe56)!==_0x5a8c4b&&_0x1d7a68(_0x4cbe56);
var _0x26b9c9=_0x32e781['attrHandle'][_0x36555f['toLowerCase']()],_0x26b9c9=_0x26b9c9&&_0xe3772a['call'](_0x32e781['attrHandle'],_0x36555f['toLowerCase']())?_0x26b9c9(_0x4cbe56,_0x36555f,!_0x2d8f0c):void 0x0;
return void 0x0!==_0x26b9c9?_0x26b9c9:_0x1de38b['attributes']||!_0x2d8f0c?_0x4cbe56['getAttribute'](_0x36555f):(_0x26b9c9=_0x4cbe56['getAttributeNode'](_0x36555f))&&_0x26b9c9['specified']?_0x26b9c9['value']:null;

};
_0x283ca0['escape']=function(_0x308460){
return(_0x308460+'')['replace'](_0x9d3214,_0x195b89);

};
_0x283ca0['error']=function(_0x5708d7){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x5708d7);

};
_0x283ca0['uniqueSort']=function(_0x56cea7){
var _0x5e0dcc,_0x206fe8=[],_0x3a2729=0x0,_0x21b589=0x0;
if(_0x5dff12=!_0x1de38b['detectDuplicates'],_0x2593a8=!_0x1de38b['sortStable']&&_0x56cea7['slice'](0x0),_0x56cea7['sort'](_0x3ef34a),_0x5dff12){
for(;
_0x5e0dcc=_0x56cea7[_0x21b589++];
)_0x5e0dcc===_0x56cea7[_0x21b589]&&(_0x3a2729=_0x206fe8['push'](_0x21b589));
for(;
_0x3a2729--;
)_0x56cea7['splice'](_0x206fe8[_0x3a2729],0x1);

}return _0x2593a8=null,_0x56cea7;

};
_0x5897f4=_0x283ca0['getText']=function(_0x20fa03){
var _0x2aca41,_0x2f9369='',_0x2d35dc=0x0;
if(_0x2aca41=_0x20fa03['nodeType'])if(0x1===_0x2aca41||0x9===_0x2aca41||0xb===_0x2aca41){
if('string'==typeof _0x20fa03['textContent'])return _0x20fa03['textContent'];
for(_0x20fa03=_0x20fa03['firstChild'];
_0x20fa03;
_0x20fa03=_0x20fa03['nextSibling'])_0x2f9369+=_0x5897f4(_0x20fa03);

}else{
if(0x3===_0x2aca41||0x4===_0x2aca41)return _0x20fa03['nodeValue'];

}else for(;
_0x2aca41=_0x20fa03[_0x2d35dc++];
)_0x2f9369+=_0x5897f4(_0x2aca41);
return _0x2f9369;

};
_0x32e781=_0x283ca0['selectors']={
'cacheLength':0x32,'createPseudo':_0x3383a7,'match':_0x1ecd58,'attrHandle':{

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
'ATTR':function(_0x59f013){
return _0x59f013[0x1]=_0x59f013[0x1]['replace'](_0x226781,_0x4caae9),_0x59f013[0x3]=(_0x59f013[0x3]||_0x59f013[0x4]||_0x59f013[0x5]||'')['replace'](_0x226781,_0x4caae9),'~='===_0x59f013[0x2]&&(_0x59f013[0x3]='\x20'+_0x59f013[0x3]+'\x20'),_0x59f013['slice'](0x0,0x4);

},'CHILD':function(_0x3f3716){
return _0x3f3716[0x1]=_0x3f3716[0x1]['toLowerCase'](),'nth'===_0x3f3716[0x1]['slice'](0x0,0x3)?(_0x3f3716[0x3]||_0x283ca0['error'](_0x3f3716[0x0]),_0x3f3716[0x4]=+(_0x3f3716[0x4]?_0x3f3716[0x5]+(_0x3f3716[0x6]||0x1):0x2*('even'===_0x3f3716[0x3]||'odd'===_0x3f3716[0x3])),_0x3f3716[0x5]=+(_0x3f3716[0x7]+_0x3f3716[0x8]||'odd'===_0x3f3716[0x3])):_0x3f3716[0x3]&&_0x283ca0['error'](_0x3f3716[0x0]),_0x3f3716;

},'PSEUDO':function(_0x2c8481){
var _0x251cde,_0x1e192b=!_0x2c8481[0x6]&&_0x2c8481[0x2];
return _0x1ecd58['CHILD']['test'](_0x2c8481[0x0])?null:(_0x2c8481[0x3]?_0x2c8481[0x2]=_0x2c8481[0x4]||_0x2c8481[0x5]||'':_0x1e192b&&_0x5f08fe['test'](_0x1e192b)&&(_0x251cde=_0x4c6815(_0x1e192b,!0x0))&&(_0x251cde=_0x1e192b['indexOf'](')',_0x1e192b['length']-_0x251cde)-_0x1e192b['length'])&&(_0x2c8481[0x0]=_0x2c8481[0x0]['slice'](0x0,_0x251cde),_0x2c8481[0x2]=_0x1e192b['slice'](0x0,_0x251cde)),_0x2c8481['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0xd01aab){
var _0x3a1da8=_0xd01aab['replace'](_0x226781,_0x4caae9)['toLowerCase']();
return'*'===_0xd01aab?function(){
return!0x0;

}:function(_0x4a23f1){
return _0x4a23f1['nodeName']&&_0x4a23f1['nodeName']['toLowerCase']()===_0x3a1da8;

};

},'CLASS':function(_0x3bf0c3){
var _0x2bc142=_0x50e548[_0x3bf0c3+'\x20'];
return _0x2bc142||(_0x2bc142=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x3bf0c3+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x50e548(_0x3bf0c3,function(_0x132620){
return _0x2bc142['test']('string'==typeof _0x132620['className']&&_0x132620['className']||'undefined'!=typeof _0x132620['getAttribute']&&_0x132620['getAttribute']('class')||'');

});

},'ATTR':function(_0x3c3214,_0x26aadf,_0x27faf8){
return function(_0x2f5794){
_0x2f5794=_0x283ca0['attr'](_0x2f5794,_0x3c3214);
return null==_0x2f5794?'!='===_0x26aadf:!_0x26aadf||(_0x2f5794+='','='===_0x26aadf?_0x2f5794===_0x27faf8:'!='===_0x26aadf?_0x2f5794!==_0x27faf8:'^='===_0x26aadf?_0x27faf8&&0x0===_0x2f5794['indexOf'](_0x27faf8):'*='===_0x26aadf?_0x27faf8&&-0x1<_0x2f5794['indexOf'](_0x27faf8):'$='===_0x26aadf?_0x27faf8&&_0x2f5794['slice'](-_0x27faf8['length'])===_0x27faf8:'~='===_0x26aadf?-0x1<('\x20'+_0x2f5794['replace'](_0x40c958,'\x20')+'\x20')['indexOf'](_0x27faf8):'|='===_0x26aadf&&(_0x2f5794===_0x27faf8||_0x2f5794['slice'](0x0,_0x27faf8['length']+0x1)===_0x27faf8+'-'));

};

},'CHILD':function(_0x2535fe,_0x469305,_0x379a61,_0x3f7d13,_0x1f61e2){
var _0x42355f='nth'!==_0x2535fe['slice'](0x0,0x3),_0x5ac46b='last'!==_0x2535fe['slice'](-0x4),_0x2c2ba='of-type'===_0x469305;
return 0x1===_0x3f7d13&&0x0===_0x1f61e2?function(_0x5dfea2){
return!!_0x5dfea2['parentNode'];

}:function(_0x4bbb86,_0x20b161,_0x368379){
var _0x4a4e99,_0x5e56d3,_0x1c890e,_0x143298,_0x39c8f0,_0x12e7fa;
_0x20b161=_0x42355f!==_0x5ac46b?'nextSibling':'previousSibling';
var _0x1f3489=_0x4bbb86['parentNode'],_0x33f13f=_0x2c2ba&&_0x4bbb86['nodeName']['toLowerCase']();
_0x368379=!_0x368379&&!_0x2c2ba;
var _0x32d052=!0x1;
if(_0x1f3489){
if(_0x42355f){
for(;
_0x20b161;
){
for(_0x143298=_0x4bbb86;
_0x143298=_0x143298[_0x20b161];
)if(_0x2c2ba?_0x143298['nodeName']['toLowerCase']()===_0x33f13f:0x1===_0x143298['nodeType'])return!0x1;
_0x12e7fa=_0x20b161='only'===_0x2535fe&&!_0x12e7fa&&'nextSibling';

}return!0x0;

}if(_0x12e7fa=[_0x5ac46b?_0x1f3489['firstChild']:_0x1f3489['lastChild']],_0x5ac46b&&_0x368379){
_0x143298=_0x1f3489;
_0x1c890e=_0x143298[_0x3a8e32]||(_0x143298[_0x3a8e32]={

});
_0x5e56d3=_0x1c890e[_0x143298['uniqueID']]||(_0x1c890e[_0x143298['uniqueID']]={

});
_0x4a4e99=_0x5e56d3[_0x2535fe]||[];
_0x32d052=(_0x39c8f0=_0x4a4e99[0x0]===_0x21aad1&&_0x4a4e99[0x1])&&_0x4a4e99[0x2];
for(_0x143298=_0x39c8f0&&_0x1f3489['childNodes'][_0x39c8f0];
_0x143298=++_0x39c8f0&&_0x143298&&_0x143298[_0x20b161]||(_0x32d052=_0x39c8f0=0x0)||_0x12e7fa['pop']();
)if(0x1===_0x143298['nodeType']&&++_0x32d052&&_0x143298===_0x4bbb86){
_0x5e56d3[_0x2535fe]=[_0x21aad1,_0x39c8f0,_0x32d052];
break;

}
}else if(_0x368379&&(_0x143298=_0x4bbb86,_0x1c890e=_0x143298[_0x3a8e32]||(_0x143298[_0x3a8e32]={

}),_0x5e56d3=_0x1c890e[_0x143298['uniqueID']]||(_0x1c890e[_0x143298['uniqueID']]={

}),_0x4a4e99=_0x5e56d3[_0x2535fe]||[],_0x39c8f0=_0x4a4e99[0x0]===_0x21aad1&&_0x4a4e99[0x1],_0x32d052=_0x39c8f0),!0x1===_0x32d052)for(;
(_0x143298=++_0x39c8f0&&_0x143298&&_0x143298[_0x20b161]||(_0x32d052=_0x39c8f0=0x0)||_0x12e7fa['pop']())&&(!(_0x2c2ba?_0x143298['nodeName']['toLowerCase']()===_0x33f13f:0x1===_0x143298['nodeType'])||!++_0x32d052||!(_0x368379&&(_0x1c890e=_0x143298[_0x3a8e32]||(_0x143298[_0x3a8e32]={

}),_0x5e56d3=_0x1c890e[_0x143298['uniqueID']]||(_0x1c890e[_0x143298['uniqueID']]={

}),_0x5e56d3[_0x2535fe]=[_0x21aad1,_0x32d052]),_0x143298===_0x4bbb86));
);
return _0x32d052-=_0x1f61e2,_0x32d052===_0x3f7d13||0x0===_0x32d052%_0x3f7d13&&0x0<=_0x32d052/_0x3f7d13;

}
};

},'PSEUDO':function(_0x287d6b,_0x402a01){
var _0x313669,_0x1bbadd=_0x32e781['pseudos'][_0x287d6b]||_0x32e781['setFilters'][_0x287d6b['toLowerCase']()]||_0x283ca0['error']('unsupported\x20pseudo:\x20'+_0x287d6b);
return _0x1bbadd[_0x3a8e32]?_0x1bbadd(_0x402a01):0x1<_0x1bbadd['length']?(_0x313669=[_0x287d6b,_0x287d6b,'',_0x402a01],_0x32e781['setFilters']['hasOwnProperty'](_0x287d6b['toLowerCase']())?_0x3383a7(function(_0x274879,_0x33502e){
for(var _0x3034f6,_0xcbc5ed=_0x1bbadd(_0x274879,_0x402a01),_0x4d7f8c=_0xcbc5ed['length'];
_0x4d7f8c--;
)_0x3034f6=_0x14b8e2(_0x274879,_0xcbc5ed[_0x4d7f8c]),_0x274879[_0x3034f6]=!(_0x33502e[_0x3034f6]=_0xcbc5ed[_0x4d7f8c]);

}):function(_0x309cba){
return _0x1bbadd(_0x309cba,0x0,_0x313669);

}):_0x1bbadd;

}
},'pseudos':{
'not':_0x3383a7(function(_0x3e08f2){
var _0x16df76=[],_0x564bba=[],_0x404199=_0x574731(_0x3e08f2['replace'](_0x127d29,'$1'));
return _0x404199[_0x3a8e32]?_0x3383a7(function(_0x4172b2,_0x5a72c2,_0x497b07,_0x2a4340){
var _0x2f1b6e;
_0x497b07=_0x404199(_0x4172b2,null,_0x2a4340,[]);
for(_0x2a4340=_0x4172b2['length'];
_0x2a4340--;
)(_0x2f1b6e=_0x497b07[_0x2a4340])&&(_0x4172b2[_0x2a4340]=!(_0x5a72c2[_0x2a4340]=_0x2f1b6e));

}):function(_0x573b64,_0x27f018,_0x325fe4){
return _0x16df76[0x0]=_0x573b64,_0x404199(_0x16df76,null,_0x325fe4,_0x564bba),_0x16df76[0x0]=null,!_0x564bba['pop']();

};

}),'has':_0x3383a7(function(_0x15525b){
return function(_0x230e9a){
return 0x0<_0x283ca0(_0x15525b,_0x230e9a)['length'];

};

}),'contains':_0x3383a7(function(_0x382269){
return _0x382269=_0x382269['replace'](_0x226781,_0x4caae9),function(_0x51d60a){
return-0x1<(_0x51d60a['textContent']||_0x51d60a['innerText']||_0x5897f4(_0x51d60a))['indexOf'](_0x382269);

};

}),'lang':_0x3383a7(function(_0x4e6b83){
return _0x4eb982['test'](_0x4e6b83||'')||_0x283ca0['error']('unsupported\x20lang:\x20'+_0x4e6b83),_0x4e6b83=_0x4e6b83['replace'](_0x226781,_0x4caae9)['toLowerCase'](),function(_0x3f8d63){
var _0x1c8d4d;
do if(_0x1c8d4d=_0x2d8f0c?_0x3f8d63['lang']:_0x3f8d63['getAttribute']('xml:lang')||_0x3f8d63['getAttribute']('lang'))return _0x1c8d4d=_0x1c8d4d['toLowerCase'](),_0x1c8d4d===_0x4e6b83||0x0===_0x1c8d4d['indexOf'](_0x4e6b83+'-');
while((_0x3f8d63=_0x3f8d63['parentNode'])&&0x1===_0x3f8d63['nodeType']);
return!0x1;

};

}),'target':function(_0x40b12f){
var _0x20a704=_0x3bc7c4['location']&&_0x3bc7c4['location']['hash'];
return _0x20a704&&_0x20a704['slice'](0x1)===_0x40b12f['id'];

},'root':function(_0x450612){
return _0x450612===_0x222462;

},'focus':function(_0x7e3800){
return _0x7e3800===_0x5a8c4b['activeElement']&&(!_0x5a8c4b['hasFocus']||_0x5a8c4b['hasFocus']())&&!(!_0x7e3800['type']&&!_0x7e3800['href']&&!~_0x7e3800['tabIndex']);

},'enabled':_0x5776b9(!0x1),'disabled':_0x5776b9(!0x0),'checked':function(_0x4191){
var _0x4bd461=_0x4191['nodeName']['toLowerCase']();
return'input'===_0x4bd461&&!!_0x4191['checked']||'option'===_0x4bd461&&!!_0x4191['selected'];

},'selected':function(_0x225dac){
return _0x225dac['parentNode']&&_0x225dac['parentNode']['selectedIndex'],!0x0===_0x225dac['selected'];

},'empty':function(_0x18e9da){
for(_0x18e9da=_0x18e9da['firstChild'];
_0x18e9da;
_0x18e9da=_0x18e9da['nextSibling'])if(0x6>_0x18e9da['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x1da9c8){
return!_0x32e781['pseudos']['empty'](_0x1da9c8);

},'header':function(_0x5257cf){
return _0x239cf2['test'](_0x5257cf['nodeName']);

},'input':function(_0x2c71a2){
return _0x1bf7ed['test'](_0x2c71a2['nodeName']);

},'button':function(_0x151341){
var _0x59876a=_0x151341['nodeName']['toLowerCase']();
return'input'===_0x59876a&&'button'===_0x151341['type']||'button'===_0x59876a;

},'text':function(_0x2cad15){
var _0x2e2673;
return'input'===_0x2cad15['nodeName']['toLowerCase']()&&'text'===_0x2cad15['type']&&(null==(_0x2e2673=_0x2cad15['getAttribute']('type'))||'text'===_0x2e2673['toLowerCase']());

},'first':_0x4cfaad(function(){
return[0x0];

}),'last':_0x4cfaad(function(_0x13d017,_0x27487b){
return[_0x27487b-0x1];

}),'eq':_0x4cfaad(function(_0xbdf483,_0x5b0516,_0x22d5e9){
return[0x0>_0x22d5e9?_0x22d5e9+_0x5b0516:_0x22d5e9];

}),'even':_0x4cfaad(function(_0x5e238b,_0x5ca892){
for(var _0x31f97b=0x0;
_0x31f97b<_0x5ca892;
_0x31f97b+=0x2)_0x5e238b['push'](_0x31f97b);
return _0x5e238b;

}),'odd':_0x4cfaad(function(_0x4745b3,_0x34cf5b){
for(var _0x2f71a0=0x1;
_0x2f71a0<_0x34cf5b;
_0x2f71a0+=0x2)_0x4745b3['push'](_0x2f71a0);
return _0x4745b3;

}),'lt':_0x4cfaad(function(_0x367428,_0x55b53f,_0x52cb7a){
for(_0x55b53f=0x0>_0x52cb7a?_0x52cb7a+_0x55b53f:_0x52cb7a;
0x0<=--_0x55b53f;
)_0x367428['push'](_0x55b53f);
return _0x367428;

}),'gt':_0x4cfaad(function(_0xfd8ede,_0x479465,_0x49dcb7){
for(_0x49dcb7=0x0>_0x49dcb7?_0x49dcb7+_0x479465:_0x49dcb7;
++_0x49dcb7<_0x479465;
)_0xfd8ede['push'](_0x49dcb7);
return _0xfd8ede;

})
}
};
_0x32e781['pseudos']['nth']=_0x32e781['pseudos']['eq'];
for(_0x9e0614 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x32e781['pseudos'][_0x9e0614]=_0x15d964(_0x9e0614);
for(_0x9e0614 in{
'submit':!0x0,'reset':!0x0
})_0x32e781['pseudos'][_0x9e0614]=_0x16f760(_0x9e0614);
_0xe4972a['prototype']=_0x32e781['filters']=_0x32e781['pseudos'];
_0x32e781['setFilters']=new _0xe4972a();
_0x4c6815=_0x283ca0['tokenize']=function(_0x4ec8dc,_0x181626){
var _0x1e6eaa,_0x1e4535,_0x44ffdf,_0x42c40e,_0x18dc55,_0x436378,_0x36ca51;
if(_0x18dc55=_0x478086[_0x4ec8dc+'\x20'])return _0x181626?0x0:_0x18dc55['slice'](0x0);
_0x18dc55=_0x4ec8dc;
_0x436378=[];
for(_0x36ca51=_0x32e781['preFilter'];
_0x18dc55;
){
_0x1e6eaa&&!(_0x1e4535=_0x273f01['exec'](_0x18dc55))||(_0x1e4535&&(_0x18dc55=_0x18dc55['slice'](_0x1e4535[0x0]['length'])||_0x18dc55),_0x436378['push'](_0x44ffdf=[]));
_0x1e6eaa=!0x1;
(_0x1e4535=_0x46e7d0['exec'](_0x18dc55))&&(_0x1e6eaa=_0x1e4535['shift'](),_0x44ffdf['push']({
'value':_0x1e6eaa,'type':_0x1e4535[0x0]['replace'](_0x127d29,'\x20')
}),_0x18dc55=_0x18dc55['slice'](_0x1e6eaa['length']));
for(_0x42c40e in _0x32e781['filter'])!(_0x1e4535=_0x1ecd58[_0x42c40e]['exec'](_0x18dc55))||_0x36ca51[_0x42c40e]&&!(_0x1e4535=_0x36ca51[_0x42c40e](_0x1e4535))||(_0x1e6eaa=_0x1e4535['shift'](),_0x44ffdf['push']({
'value':_0x1e6eaa,'type':_0x42c40e,'matches':_0x1e4535
}),_0x18dc55=_0x18dc55['slice'](_0x1e6eaa['length']));
if(!_0x1e6eaa)break;

}return _0x181626?_0x18dc55['length']:_0x18dc55?_0x283ca0['error'](_0x4ec8dc):_0x478086(_0x4ec8dc,_0x436378)['slice'](0x0);

};
_0xcf2085=(_0x574731=_0x283ca0['compile']=function(_0x3eb2be,_0x25c5c9){
var _0x1eca58,_0x373d33=[],_0x4e7d9a=[],_0x4230c4=_0xdb473b[_0x3eb2be+'\x20'];
if(!_0x4230c4){
_0x25c5c9||(_0x25c5c9=_0x4c6815(_0x3eb2be));
for(_0x1eca58=_0x25c5c9['length'];
_0x1eca58--;
)_0x4230c4=_0x37b5ef(_0x25c5c9[_0x1eca58]),_0x4230c4[_0x3a8e32]?_0x373d33['push'](_0x4230c4):_0x4e7d9a['push'](_0x4230c4);
_0x1eca58=_0xdb473b;
var _0x39e59e=0x0<_0x373d33['length'],_0x3cb3d8=0x0<_0x4e7d9a['length'],_0x4230c4=function(_0x2af02f,_0x32a697,_0x145004,_0x26b662,_0x5d3527){
var _0x50f13f,_0x109931,_0x26ecb3,_0x1ea598=0x0,_0x5b9077='0',_0x482cce=_0x2af02f&&[],_0x4221dc=[],_0x14785a=_0x13202c,_0x536b5d=_0x2af02f||_0x3cb3d8&&_0x32e781['find']['TAG']('*',_0x5d3527),_0x2496bf=_0x21aad1+=null==_0x14785a?0x1:Math['random']()||0.1,_0x81c624=_0x536b5d['length'];
for(_0x5d3527&&(_0x13202c=_0x32a697===_0x5a8c4b||_0x32a697||_0x5d3527);
_0x5b9077!==_0x81c624&&null!=(_0x50f13f=_0x536b5d[_0x5b9077]);
_0x5b9077++){
if(_0x3cb3d8&&_0x50f13f){
_0x109931=0x0;
for(_0x32a697||_0x50f13f['ownerDocument']===_0x5a8c4b||(_0x1d7a68(_0x50f13f),_0x145004=!_0x2d8f0c);
_0x26ecb3=_0x4e7d9a[_0x109931++];
)if(_0x26ecb3(_0x50f13f,_0x32a697||_0x5a8c4b,_0x145004)){
_0x26b662['push'](_0x50f13f);
break;

}_0x5d3527&&(_0x21aad1=_0x2496bf);

}_0x39e59e&&((_0x50f13f=!_0x26ecb3&&_0x50f13f)&&_0x1ea598--,_0x2af02f&&_0x482cce['push'](_0x50f13f));

}if(_0x1ea598+=_0x5b9077,_0x39e59e&&_0x5b9077!==_0x1ea598){
for(_0x109931=0x0;
_0x26ecb3=_0x373d33[_0x109931++];
)_0x26ecb3(_0x482cce,_0x4221dc,_0x32a697,_0x145004);
if(_0x2af02f){
if(0x0<_0x1ea598)for(;
_0x5b9077--;
)_0x482cce[_0x5b9077]||_0x4221dc[_0x5b9077]||(_0x4221dc[_0x5b9077]=_0x4f7974['call'](_0x26b662));
_0x4221dc=_0xc81393(_0x4221dc);

}_0x38d2b2['apply'](_0x26b662,_0x4221dc);
_0x5d3527&&!_0x2af02f&&0x0<_0x4221dc['length']&&0x1<_0x1ea598+_0x373d33['length']&&_0x283ca0['uniqueSort'](_0x26b662);

}return _0x5d3527&&(_0x21aad1=_0x2496bf,_0x13202c=_0x14785a),_0x482cce;

},_0x4230c4=_0x39e59e?_0x3383a7(_0x4230c4):_0x4230c4,_0x4230c4=_0x1eca58(_0x3eb2be,_0x4230c4);
_0x4230c4['selector']=_0x3eb2be;

}return _0x4230c4;

},_0x100de4=_0x283ca0['select']=function(_0x322e6b,_0x2b7881,_0xff574b,_0x59e129){
var _0x2e437d,_0x9dcaa0,_0x5a8e08,_0x58e36f,_0x39b461,_0x2b1ebb='function'==typeof _0x322e6b&&_0x322e6b,_0x1ed5f1=!_0x59e129&&_0x4c6815(_0x322e6b=_0x2b1ebb['selector']||_0x322e6b);
if(_0xff574b=_0xff574b||[],0x1===_0x1ed5f1['length']){
if(_0x9dcaa0=_0x1ed5f1[0x0]=_0x1ed5f1[0x0]['slice'](0x0),0x2<_0x9dcaa0['length']&&'ID'===(_0x5a8e08=_0x9dcaa0[0x0])['type']&&0x9===_0x2b7881['nodeType']&&_0x2d8f0c&&_0x32e781['relative'][_0x9dcaa0[0x1]['type']]){
if(_0x2b7881=(_0x32e781['find']['ID'](_0x5a8e08['matches'][0x0]['replace'](_0x226781,_0x4caae9),_0x2b7881)||[])[0x0],!_0x2b7881)return _0xff574b;
_0x2b1ebb&&(_0x2b7881=_0x2b7881['parentNode']);
_0x322e6b=_0x322e6b['slice'](_0x9dcaa0['shift']()['value']['length']);

}for(_0x2e437d=_0x1ecd58['needsContext']['test'](_0x322e6b)?0x0:_0x9dcaa0['length'];
_0x2e437d--&&!(_0x5a8e08=_0x9dcaa0[_0x2e437d],_0x32e781['relative'][_0x58e36f=_0x5a8e08['type']]);
)if((_0x39b461=_0x32e781['find'][_0x58e36f])&&(_0x59e129=_0x39b461(_0x5a8e08['matches'][0x0]['replace'](_0x226781,_0x4caae9),_0xfa87fd['test'](_0x9dcaa0[0x0]['type'])&&_0x454a39(_0x2b7881['parentNode'])||_0x2b7881))){
if(_0x9dcaa0['splice'](_0x2e437d,0x1),_0x322e6b=_0x59e129['length']&&_0x130625(_0x9dcaa0),!_0x322e6b)return _0x38d2b2['apply'](_0xff574b,_0x59e129),_0xff574b;
break;

}
}return(_0x2b1ebb||_0x574731(_0x322e6b,_0x1ed5f1))(_0x59e129,_0x2b7881,!_0x2d8f0c,_0xff574b,!_0x2b7881||_0xfa87fd['test'](_0x322e6b)&&_0x454a39(_0x2b7881['parentNode'])||_0x2b7881),_0xff574b;

},_0x1de38b['sortStable']=_0x3a8e32['split']('')['sort'](_0x3ef34a)['join']('')===_0x3a8e32,_0x1de38b['detectDuplicates']=!!_0x5dff12,_0x1d7a68(),_0x1de38b['sortDetached']=_0x22c117(function(_0x3ba1c2){
return 0x1&_0x3ba1c2['compareDocumentPosition'](_0x5a8c4b['createElement']('fieldset'));

}),_0x22c117(function(_0x1f051d){
return _0x1f051d['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x1f051d['firstChild']['getAttribute']('href');

})||_0x592e4a('type|href|height|width',function(_0x2f52c8,_0x35d742,_0x36b557){
if(!_0x36b557)return _0x2f52c8['getAttribute'](_0x35d742,'type'===_0x35d742['toLowerCase']()?0x1:0x2);

}),_0x1de38b['attributes']&&_0x22c117(function(_0xf94aad){
return _0xf94aad['innerHTML']='<input/>',_0xf94aad['firstChild']['setAttribute']('value',''),''===_0xf94aad['firstChild']['getAttribute']('value');

})||_0x592e4a('value',function(_0x391056,_0x253058,_0x11d351){
if(!_0x11d351&&'input'===_0x391056['nodeName']['toLowerCase']())return _0x391056['defaultValue'];

}),_0x22c117(function(_0x4708fc){
return null==_0x4708fc['getAttribute']('disabled');

})||_0x592e4a('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x41552e,_0x51fa13,_0x1cd3b1){
var _0x3d5f7d;
if(!_0x1cd3b1)return!0x0===_0x41552e[_0x51fa13]?_0x51fa13['toLowerCase']():(_0x3d5f7d=_0x41552e['getAttributeNode'](_0x51fa13))&&_0x3d5f7d['specified']?_0x3d5f7d['value']:null;

}),_0x283ca0);
_0xea5de1['find']=_0xcf2085;
_0xea5de1['expr']=_0xcf2085['selectors'];
_0xea5de1['expr'][':']=_0xea5de1['expr']['pseudos'];
_0xea5de1['uniqueSort']=_0xea5de1['unique']=_0xcf2085['uniqueSort'];
_0xea5de1['text']=_0xcf2085['getText'];
_0xea5de1['isXMLDoc']=_0xcf2085['isXML'];
_0xea5de1['contains']=_0xcf2085['contains'];
_0xea5de1['escapeSelector']=_0xcf2085['escape'];
var _0x49ceb2=function(_0x1777db,_0x14d709,_0x293860){
for(var _0x516255=[],_0x36dec6=void 0x0!==_0x293860;
(_0x1777db=_0x1777db[_0x14d709])&&0x9!==_0x1777db['nodeType'];
)if(0x1===_0x1777db['nodeType']){
if(_0x36dec6&&_0xea5de1(_0x1777db)['is'](_0x293860))break;
_0x516255['push'](_0x1777db);

}return _0x516255;

},_0x4e0a52=function(_0xec5b31,_0x4fa88e){
for(var _0x5501da=[];
_0xec5b31;
_0xec5b31=_0xec5b31['nextSibling'])0x1===_0xec5b31['nodeType']&&_0xec5b31!==_0x4fa88e&&_0x5501da['push'](_0xec5b31);
return _0x5501da;

},_0x3a6439=_0xea5de1['expr']['match']['needsContext'],_0x491f84=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x42049d=/^.[^:#\[\.,]*$/;
_0xea5de1['filter']=function(_0x520b55,_0xb9b14d,_0x556e37){
var _0xa65b1e=_0xb9b14d[0x0];
return _0x556e37&&(_0x520b55=':not('+_0x520b55+')'),0x1===_0xb9b14d['length']&&0x1===_0xa65b1e['nodeType']?_0xea5de1['find']['matchesSelector'](_0xa65b1e,_0x520b55)?[_0xa65b1e]:[]:_0xea5de1['find']['matches'](_0x520b55,_0xea5de1['grep'](_0xb9b14d,function(_0x4a5697){
return 0x1===_0x4a5697['nodeType'];

}));

};
_0xea5de1['fn']['extend']({
'find':function(_0xb3ac24){
var _0x4f8ae1,_0x3c0a41,_0x257d6c=this['length'],_0x198ac0=this;
if('string'!=typeof _0xb3ac24)return this['pushStack'](_0xea5de1(_0xb3ac24)['filter'](function(){
for(_0x4f8ae1=0x0;
_0x4f8ae1<_0x257d6c;
_0x4f8ae1++)if(_0xea5de1['contains'](_0x198ac0[_0x4f8ae1],this))return!0x0;

}));
_0x3c0a41=this['pushStack']([]);
for(_0x4f8ae1=0x0;
_0x4f8ae1<_0x257d6c;
_0x4f8ae1++)_0xea5de1['find'](_0xb3ac24,_0x198ac0[_0x4f8ae1],_0x3c0a41);
return 0x1<_0x257d6c?_0xea5de1['uniqueSort'](_0x3c0a41):_0x3c0a41;

},'filter':function(_0x30c296){
return this['pushStack'](_0x4eb025(this,_0x30c296||[],!0x1));

},'not':function(_0x2c62fd){
return this['pushStack'](_0x4eb025(this,_0x2c62fd||[],!0x0));

},'is':function(_0x5146a8){
return!!_0x4eb025(this,'string'==typeof _0x5146a8&&_0x3a6439['test'](_0x5146a8)?_0xea5de1(_0x5146a8):_0x5146a8||[],!0x1)['length'];

}
});
var _0x5afd73,_0x162860=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0xea5de1['fn']['init']=function(_0x1044ca,_0x11a2a6,_0x55c202){
var _0x3355d6,_0x65e49b;
if(!_0x1044ca)return this;
if(_0x55c202=_0x55c202||_0x5afd73,'string'==typeof _0x1044ca){
if(_0x3355d6='<'===_0x1044ca[0x0]&&'>'===_0x1044ca[_0x1044ca['length']-0x1]&&0x3<=_0x1044ca['length']?[null,_0x1044ca,null]:_0x162860['exec'](_0x1044ca),!_0x3355d6||!_0x3355d6[0x1]&&_0x11a2a6)return!_0x11a2a6||_0x11a2a6['jquery']?(_0x11a2a6||_0x55c202)['find'](_0x1044ca):this['constructor'](_0x11a2a6)['find'](_0x1044ca);
if(_0x3355d6[0x1]){
if(_0x11a2a6=_0x11a2a6 instanceof _0xea5de1?_0x11a2a6[0x0]:_0x11a2a6,_0xea5de1['merge'](this,_0xea5de1['parseHTML'](_0x3355d6[0x1],_0x11a2a6&&_0x11a2a6['nodeType']?_0x11a2a6['ownerDocument']||_0x11a2a6:_0x1b5403,!0x0)),_0x491f84['test'](_0x3355d6[0x1])&&_0xea5de1['isPlainObject'](_0x11a2a6))for(_0x3355d6 in _0x11a2a6)_0xea5de1['isFunction'](this[_0x3355d6])?this[_0x3355d6](_0x11a2a6[_0x3355d6]):this['attr'](_0x3355d6,_0x11a2a6[_0x3355d6]);
return this;

}return _0x65e49b=_0x1b5403['getElementById'](_0x3355d6[0x2]),_0x65e49b&&(this[0x0]=_0x65e49b,this['length']=0x1),this;

}return _0x1044ca['nodeType']?(this[0x0]=_0x1044ca,this['length']=0x1,this):_0xea5de1['isFunction'](_0x1044ca)?void 0x0!==_0x55c202['ready']?_0x55c202['ready'](_0x1044ca):_0x1044ca(_0xea5de1):_0xea5de1['makeArray'](_0x1044ca,this);

})['prototype']=_0xea5de1['fn'];
_0x5afd73=_0xea5de1(_0x1b5403);
var _0x4ac7f6=/^(?:parents|prev(?:Until|All))/,_0x390469={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0xea5de1['fn']['extend']({
'has':function(_0x7523ef){
var _0x6e12c4=_0xea5de1(_0x7523ef,this),_0x34d05c=_0x6e12c4['length'];
return this['filter'](function(){
for(var _0x284588=0x0;
_0x284588<_0x34d05c;
_0x284588++)if(_0xea5de1['contains'](this,_0x6e12c4[_0x284588]))return!0x0;

});

},'closest':function(_0x12058b,_0xa5c413){
var _0x2b5e95,_0x2a56c7=0x0,_0x19ad42=this['length'],_0x32cd67=[],_0x4328d1='string'!=typeof _0x12058b&&_0xea5de1(_0x12058b);
if(!_0x3a6439['test'](_0x12058b))for(;
_0x2a56c7<_0x19ad42;
_0x2a56c7++)for(_0x2b5e95=this[_0x2a56c7];
_0x2b5e95&&_0x2b5e95!==_0xa5c413;
_0x2b5e95=_0x2b5e95['parentNode'])if(0xb>_0x2b5e95['nodeType']&&(_0x4328d1?-0x1<_0x4328d1['index'](_0x2b5e95):0x1===_0x2b5e95['nodeType']&&_0xea5de1['find']['matchesSelector'](_0x2b5e95,_0x12058b))){
_0x32cd67['push'](_0x2b5e95);
break;

}return this['pushStack'](0x1<_0x32cd67['length']?_0xea5de1['uniqueSort'](_0x32cd67):_0x32cd67);

},'index':function(_0x5da14c){
return _0x5da14c?'string'==typeof _0x5da14c?_0x41b7cf['call'](_0xea5de1(_0x5da14c),this[0x0]):_0x41b7cf['call'](this,_0x5da14c['jquery']?_0x5da14c[0x0]:_0x5da14c):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x4f7543,_0x2885cb){
return this['pushStack'](_0xea5de1['uniqueSort'](_0xea5de1['merge'](this['get'](),_0xea5de1(_0x4f7543,_0x2885cb))));

},'addBack':function(_0x145459){
return this['add'](null==_0x145459?this['prevObject']:this['prevObject']['filter'](_0x145459));

}
});
_0xea5de1['each']({
'parent':function(_0x2ed4fe){
return(_0x2ed4fe=_0x2ed4fe['parentNode'])&&0xb!==_0x2ed4fe['nodeType']?_0x2ed4fe:null;

},'parents':function(_0x308359){
return _0x49ceb2(_0x308359,'parentNode');

},'parentsUntil':function(_0x70338a,_0x3fa221,_0x3186f6){
return _0x49ceb2(_0x70338a,'parentNode',_0x3186f6);

},'next':function(_0x29727d){
return _0x213c8d(_0x29727d,'nextSibling');

},'prev':function(_0x2a17f8){
return _0x213c8d(_0x2a17f8,'previousSibling');

},'nextAll':function(_0x408557){
return _0x49ceb2(_0x408557,'nextSibling');

},'prevAll':function(_0x511354){
return _0x49ceb2(_0x511354,'previousSibling');

},'nextUntil':function(_0x454e3f,_0x37687d,_0x81ad60){
return _0x49ceb2(_0x454e3f,'nextSibling',_0x81ad60);

},'prevUntil':function(_0x18bd5d,_0x25d819,_0x4ece34){
return _0x49ceb2(_0x18bd5d,'previousSibling',_0x4ece34);

},'siblings':function(_0x475fd9){
return _0x4e0a52((_0x475fd9['parentNode']||{

})['firstChild'],_0x475fd9);

},'children':function(_0x3d2718){
return _0x4e0a52(_0x3d2718['firstChild']);

},'contents':function(_0x421cac){
return _0x2d40a3(_0x421cac,'iframe')?_0x421cac['contentDocument']:(_0x2d40a3(_0x421cac,'template')&&(_0x421cac=_0x421cac['content']||_0x421cac),_0xea5de1['merge']([],_0x421cac['childNodes']));

}
},function(_0x33c395,_0x1f3fbe){
_0xea5de1['fn'][_0x33c395]=function(_0x7efaad,_0x3a18d7){
var _0x54a62f=_0xea5de1['map'](this,_0x1f3fbe,_0x7efaad);
return'Until'!==_0x33c395['slice'](-0x5)&&(_0x3a18d7=_0x7efaad),_0x3a18d7&&'string'==typeof _0x3a18d7&&(_0x54a62f=_0xea5de1['filter'](_0x3a18d7,_0x54a62f)),0x1<this['length']&&(_0x390469[_0x33c395]||_0xea5de1['uniqueSort'](_0x54a62f),_0x4ac7f6['test'](_0x33c395)&&_0x54a62f['reverse']()),this['pushStack'](_0x54a62f);

};

});
var _0x42a239=/[^\x20\t\r\n\f]+/g;
_0xea5de1['Callbacks']=function(_0x2be8bb){
var _0x473f7b;
if('string'==typeof _0x2be8bb){
var _0x16e9d1={

};
_0x473f7b=(_0xea5de1['each'](_0x2be8bb['match'](_0x42a239)||[],function(_0x1adc09,_0x62f38d){
_0x16e9d1[_0x62f38d]=!0x0;

}),_0x16e9d1);

}else _0x473f7b=_0xea5de1['extend']({

},_0x2be8bb);
_0x2be8bb=_0x473f7b;
var _0x256bd5,_0x17d8cd,_0x35422e,_0x4df3a7,_0x148138=[],_0x14ad9d=[],_0x3d5562=-0x1,_0x307fb1=function(){
_0x4df3a7=_0x4df3a7||_0x2be8bb['once'];
for(_0x35422e=_0x256bd5=!0x0;
_0x14ad9d['length'];
_0x3d5562=-0x1)for(_0x17d8cd=_0x14ad9d['shift']();
++_0x3d5562<_0x148138['length'];
)!0x1===_0x148138[_0x3d5562]['apply'](_0x17d8cd[0x0],_0x17d8cd[0x1])&&_0x2be8bb['stopOnFalse']&&(_0x3d5562=_0x148138['length'],_0x17d8cd=!0x1);
_0x2be8bb['memory']||(_0x17d8cd=!0x1);
_0x256bd5=!0x1;
_0x4df3a7&&(_0x148138=_0x17d8cd?[]:'');

},_0x154209={
'add':function(){
return _0x148138&&(_0x17d8cd&&!_0x256bd5&&(_0x3d5562=_0x148138['length']-0x1,_0x14ad9d['push'](_0x17d8cd)),function _0xfd988a(_0xa2f37){
_0xea5de1['each'](_0xa2f37,function(_0x297e1a,_0x539e71){
_0xea5de1['isFunction'](_0x539e71)?_0x2be8bb['unique']&&_0x154209['has'](_0x539e71)||_0x148138['push'](_0x539e71):_0x539e71&&_0x539e71['length']&&'string'!==_0xea5de1['type'](_0x539e71)&&_0xfd988a(_0x539e71);

});

}(arguments),_0x17d8cd&&!_0x256bd5&&_0x307fb1()),this;

},'remove':function(){
return _0xea5de1['each'](arguments,function(_0x51e2f5,_0x2ed42f){
for(var _0x41355b;
-0x1<(_0x41355b=_0xea5de1['inArray'](_0x2ed42f,_0x148138,_0x41355b));
)_0x148138['splice'](_0x41355b,0x1),_0x41355b<=_0x3d5562&&_0x3d5562--;

}),this;

},'has':function(_0xf66216){
return _0xf66216?-0x1<_0xea5de1['inArray'](_0xf66216,_0x148138):0x0<_0x148138['length'];

},'empty':function(){
return _0x148138&&(_0x148138=[]),this;

},'disable':function(){
return _0x4df3a7=_0x14ad9d=[],_0x148138=_0x17d8cd='',this;

},'disabled':function(){
return!_0x148138;

},'lock':function(){
return _0x4df3a7=_0x14ad9d=[],_0x17d8cd||_0x256bd5||(_0x148138=_0x17d8cd=''),this;

},'locked':function(){
return!!_0x4df3a7;

},'fireWith':function(_0x3d37d1,_0xd6e4a5){
return _0x4df3a7||(_0xd6e4a5=_0xd6e4a5||[],_0xd6e4a5=[_0x3d37d1,_0xd6e4a5['slice']?_0xd6e4a5['slice']():_0xd6e4a5],_0x14ad9d['push'](_0xd6e4a5),_0x256bd5||_0x307fb1()),this;

},'fire':function(){
return _0x154209['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x35422e;

}
};
return _0x154209;

};
_0xea5de1['extend']({
'Deferred':function(_0x326ae){
var _0x42c4f1=[['notify','progress',_0xea5de1['Callbacks']('memory'),_0xea5de1['Callbacks']('memory'),0x2],['resolve','done',_0xea5de1['Callbacks']('once\x20memory'),_0xea5de1['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0xea5de1['Callbacks']('once\x20memory'),_0xea5de1['Callbacks']('once\x20memory'),0x1,'rejected']],_0x239fca='pending',_0x6ececf={
'state':function(){
return _0x239fca;

},'always':function(){
return _0x1ea69b['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x5a16fa){
return _0x6ececf['then'](null,_0x5a16fa);

},'pipe':function(){
var _0xe39eb1=arguments;
return _0xea5de1['Deferred'](function(_0x818b61){
_0xea5de1['each'](_0x42c4f1,function(_0x3db5f9,_0x594941){
var _0x43d765=_0xea5de1['isFunction'](_0xe39eb1[_0x594941[0x4]])&&_0xe39eb1[_0x594941[0x4]];
_0x1ea69b[_0x594941[0x1]](function(){
var _0x182ed0=_0x43d765&&_0x43d765['apply'](this,arguments);
_0x182ed0&&_0xea5de1['isFunction'](_0x182ed0['promise'])?_0x182ed0['promise']()['progress'](_0x818b61['notify'])['done'](_0x818b61['resolve'])['fail'](_0x818b61['reject']):_0x818b61[_0x594941[0x0]+'With'](this,_0x43d765?[_0x182ed0]:arguments);

});

});
_0xe39eb1=null;

})['promise']();

},'then':function(_0x2f2dd9,_0xae0e0,_0xfb0f70){
function _0x313d8b(_0xa18f1e,_0x76c78d,_0x29bb0c,_0x4ecb96){
return function(){
var _0x2b0783=this,_0x2434f5=arguments,_0x5a2338=function(){
var _0x2302c4,_0x45f387;
if(!(_0xa18f1e<_0x4fc0a2)){
if(_0x2302c4=_0x29bb0c['apply'](_0x2b0783,_0x2434f5),_0x2302c4===_0x76c78d['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x45f387=_0x2302c4&&('object'==typeof _0x2302c4||'function'==typeof _0x2302c4)&&_0x2302c4['then'];
_0xea5de1['isFunction'](_0x45f387)?_0x4ecb96?_0x45f387['call'](_0x2302c4,_0x313d8b(_0x4fc0a2,_0x76c78d,_0x16ada3,_0x4ecb96),_0x313d8b(_0x4fc0a2,_0x76c78d,_0x5bd2a8,_0x4ecb96)):(_0x4fc0a2++,_0x45f387['call'](_0x2302c4,_0x313d8b(_0x4fc0a2,_0x76c78d,_0x16ada3,_0x4ecb96),_0x313d8b(_0x4fc0a2,_0x76c78d,_0x5bd2a8,_0x4ecb96),_0x313d8b(_0x4fc0a2,_0x76c78d,_0x16ada3,_0x76c78d['notifyWith']))):(_0x29bb0c!==_0x16ada3&&(_0x2b0783=void 0x0,_0x2434f5=[_0x2302c4]),(_0x4ecb96||_0x76c78d['resolveWith'])(_0x2b0783,_0x2434f5));

}
},_0x51642a=_0x4ecb96?_0x5a2338:function(){
try{
_0x5a2338();

}catch(_0x13bced){
_0xea5de1['Deferred']['exceptionHook']&&_0xea5de1['Deferred']['exceptionHook'](_0x13bced,_0x51642a['stackTrace']),_0xa18f1e+0x1>=_0x4fc0a2&&(_0x29bb0c!==_0x5bd2a8&&(_0x2b0783=void 0x0,_0x2434f5=[_0x13bced]),_0x76c78d['rejectWith'](_0x2b0783,_0x2434f5));

}
};
_0xa18f1e?_0x51642a():(_0xea5de1['Deferred']['getStackHook']&&(_0x51642a['stackTrace']=_0xea5de1['Deferred']['getStackHook']()),_0x7624b7['setTimeout'](_0x51642a));

};

}var _0x4fc0a2=0x0;
return _0xea5de1['Deferred'](function(_0x5eb5a0){
_0x42c4f1[0x0][0x3]['add'](_0x313d8b(0x0,_0x5eb5a0,_0xea5de1['isFunction'](_0xfb0f70)?_0xfb0f70:_0x16ada3,_0x5eb5a0['notifyWith']));
_0x42c4f1[0x1][0x3]['add'](_0x313d8b(0x0,_0x5eb5a0,_0xea5de1['isFunction'](_0x2f2dd9)?_0x2f2dd9:_0x16ada3));
_0x42c4f1[0x2][0x3]['add'](_0x313d8b(0x0,_0x5eb5a0,_0xea5de1['isFunction'](_0xae0e0)?_0xae0e0:_0x5bd2a8));

})['promise']();

},'promise':function(_0x595417){
return null!=_0x595417?_0xea5de1['extend'](_0x595417,_0x6ececf):_0x6ececf;

}
},_0x1ea69b={

};
return _0xea5de1['each'](_0x42c4f1,function(_0x53fb13,_0x54e297){
var _0x530b81=_0x54e297[0x2],_0x2faf6c=_0x54e297[0x5];
_0x6ececf[_0x54e297[0x1]]=_0x530b81['add'];
_0x2faf6c&&_0x530b81['add'](function(){
_0x239fca=_0x2faf6c;

},_0x42c4f1[0x3-_0x53fb13][0x2]['disable'],_0x42c4f1[0x0][0x2]['lock']);
_0x530b81['add'](_0x54e297[0x3]['fire']);
_0x1ea69b[_0x54e297[0x0]]=function(){
return _0x1ea69b[_0x54e297[0x0]+'With'](this===_0x1ea69b?void 0x0:this,arguments),this;

};
_0x1ea69b[_0x54e297[0x0]+'With']=_0x530b81['fireWith'];

}),_0x6ececf['promise'](_0x1ea69b),_0x326ae&&_0x326ae['call'](_0x1ea69b,_0x1ea69b),_0x1ea69b;

},'when':function(_0x4c8105){
var _0x1145ea=arguments['length'],_0x2e4497=_0x1145ea,_0x2d053d=Array(_0x2e4497),_0x21ee0d=_0x41f2c8['call'](arguments),_0x1a4a02=_0xea5de1['Deferred'](),_0x1957f3=function(_0x123f76){
return function(_0x3dd488){
_0x2d053d[_0x123f76]=this;
_0x21ee0d[_0x123f76]=0x1<arguments['length']?_0x41f2c8['call'](arguments):_0x3dd488;
--_0x1145ea||_0x1a4a02['resolveWith'](_0x2d053d,_0x21ee0d);

};

};
if(0x1>=_0x1145ea&&(_0xc4ec79(_0x4c8105,_0x1a4a02['done'](_0x1957f3(_0x2e4497))['resolve'],_0x1a4a02['reject'],!_0x1145ea),'pending'===_0x1a4a02['state']()||_0xea5de1['isFunction'](_0x21ee0d[_0x2e4497]&&_0x21ee0d[_0x2e4497]['then'])))return _0x1a4a02['then']();
for(;
_0x2e4497--;
)_0xc4ec79(_0x21ee0d[_0x2e4497],_0x1957f3(_0x2e4497),_0x1a4a02['reject']);
return _0x1a4a02['promise']();

}
});
var _0x3a80be=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0xea5de1['Deferred']['exceptionHook']=function(_0xf88a0b,_0x2083e3){
_0x7624b7['console']&&_0x7624b7['console']['warn']&&_0xf88a0b&&_0x3a80be['test'](_0xf88a0b['name'])&&_0x7624b7['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0xf88a0b['message'],_0xf88a0b['stack'],_0x2083e3);

};
_0xea5de1['readyException']=function(_0x202df4){
_0x7624b7['setTimeout'](function(){
throw _0x202df4;

});

};
var _0x1dd9d7=_0xea5de1['Deferred']();
_0xea5de1['fn']['ready']=function(_0x185e18){
return _0x1dd9d7['then'](_0x185e18)['catch'](function(_0x23a65f){
_0xea5de1['readyException'](_0x23a65f);

}),this;

};
_0xea5de1['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x20b676){
(!0x0===_0x20b676?--_0xea5de1['readyWait']:_0xea5de1['isReady'])||(_0xea5de1['isReady']=!0x0,!0x0!==_0x20b676&&0x0<--_0xea5de1['readyWait']||_0x1dd9d7['resolveWith'](_0x1b5403,[_0xea5de1]));

}
});
_0xea5de1['ready']['then']=_0x1dd9d7['then'];
'complete'===_0x1b5403['readyState']||'loading'!==_0x1b5403['readyState']&&!_0x1b5403['documentElement']['doScroll']?_0x7624b7['setTimeout'](_0xea5de1['ready']):(_0x1b5403['addEventListener']('DOMContentLoaded',_0x20a4d2),_0x7624b7['addEventListener']('load',_0x20a4d2));
var _0x3c2791=function(_0x2b3b19,_0x3c20d0,_0x559d7c,_0x26c483,_0x4ddafb,_0x4962a9,_0x561504){
var _0x48d26b=0x0,_0x38ebbe=_0x2b3b19['length'],_0x2fcb3c=null==_0x559d7c;
if('object'===_0xea5de1['type'](_0x559d7c))for(_0x48d26b in(_0x4ddafb=!0x0,_0x559d7c))_0x3c2791(_0x2b3b19,_0x3c20d0,_0x48d26b,_0x559d7c[_0x48d26b],!0x0,_0x4962a9,_0x561504);
else if(void 0x0!==_0x26c483&&(_0x4ddafb=!0x0,_0xea5de1['isFunction'](_0x26c483)||(_0x561504=!0x0),_0x2fcb3c&&(_0x561504?(_0x3c20d0['call'](_0x2b3b19,_0x26c483),_0x3c20d0=null):(_0x2fcb3c=_0x3c20d0,_0x3c20d0=function(_0x4bf1bb,_0x969a34,_0x16a70e){
return _0x2fcb3c['call'](_0xea5de1(_0x4bf1bb),_0x16a70e);

})),_0x3c20d0))for(;
_0x48d26b<_0x38ebbe;
_0x48d26b++)_0x3c20d0(_0x2b3b19[_0x48d26b],_0x559d7c,_0x561504?_0x26c483:_0x26c483['call'](_0x2b3b19[_0x48d26b],_0x48d26b,_0x3c20d0(_0x2b3b19[_0x48d26b],_0x559d7c)));
return _0x4ddafb?_0x2b3b19:_0x2fcb3c?_0x3c20d0['call'](_0x2b3b19):_0x38ebbe?_0x3c20d0(_0x2b3b19[0x0],_0x559d7c):_0x4962a9;

},_0x31d6be=function(_0x18201f){
return 0x1===_0x18201f['nodeType']||0x9===_0x18201f['nodeType']||!+_0x18201f['nodeType'];

};
_0x3cf5d6['uid']=0x1;
_0x3cf5d6['prototype']={
'cache':function(_0x703200){
var _0x33a96e=_0x703200[this['expando']];
return _0x33a96e||(_0x33a96e={

},_0x31d6be(_0x703200)&&(_0x703200['nodeType']?_0x703200[this['expando']]=_0x33a96e:Object['defineProperty'](_0x703200,this['expando'],{
'value':_0x33a96e,'configurable':!0x0
}))),_0x33a96e;

},'set':function(_0x2f13fa,_0x5320a3,_0xcd9e01){
var _0x5bc404;
_0x2f13fa=this['cache'](_0x2f13fa);
if('string'==typeof _0x5320a3)_0x2f13fa[_0xea5de1['camelCase'](_0x5320a3)]=_0xcd9e01;
else for(_0x5bc404 in _0x5320a3)_0x2f13fa[_0xea5de1['camelCase'](_0x5bc404)]=_0x5320a3[_0x5bc404];
return _0x2f13fa;

},'get':function(_0x52f8b3,_0x4bd01f){
return void 0x0===_0x4bd01f?this['cache'](_0x52f8b3):_0x52f8b3[this['expando']]&&_0x52f8b3[this['expando']][_0xea5de1['camelCase'](_0x4bd01f)];

},'access':function(_0x1ff24f,_0x2c9f4c,_0x58abdc){
return void 0x0===_0x2c9f4c||_0x2c9f4c&&'string'==typeof _0x2c9f4c&&void 0x0===_0x58abdc?this['get'](_0x1ff24f,_0x2c9f4c):(this['set'](_0x1ff24f,_0x2c9f4c,_0x58abdc),void 0x0!==_0x58abdc?_0x58abdc:_0x2c9f4c);

},'remove':function(_0x2a4b04,_0x3bc095){
var _0x48da21,_0x3ef9b2=_0x2a4b04[this['expando']];
if(void 0x0!==_0x3ef9b2){
if(void 0x0!==_0x3bc095){
Array['isArray'](_0x3bc095)?_0x3bc095=_0x3bc095['map'](_0xea5de1['camelCase']):(_0x3bc095=_0xea5de1['camelCase'](_0x3bc095),_0x3bc095=_0x3bc095 in _0x3ef9b2?[_0x3bc095]:_0x3bc095['match'](_0x42a239)||[]);
for(_0x48da21=_0x3bc095['length'];
_0x48da21--;
)delete _0x3ef9b2[_0x3bc095[_0x48da21]];

}(void 0x0===_0x3bc095||_0xea5de1['isEmptyObject'](_0x3ef9b2))&&(_0x2a4b04['nodeType']?_0x2a4b04[this['expando']]=void 0x0:delete _0x2a4b04[this['expando']]);

}
},'hasData':function(_0x4b2374){
_0x4b2374=_0x4b2374[this['expando']];
return void 0x0!==_0x4b2374&&!_0xea5de1['isEmptyObject'](_0x4b2374);

}
};
var _0x389f31=new _0x3cf5d6(),_0x3fdc47=new _0x3cf5d6(),_0x26ab2b=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x3424b2=/[A-Z]/g;
_0xea5de1['extend']({
'hasData':function(_0x472105){
return _0x3fdc47['hasData'](_0x472105)||_0x389f31['hasData'](_0x472105);

},'data':function(_0x28c9f8,_0x45abf6,_0x25901b){
return _0x3fdc47['access'](_0x28c9f8,_0x45abf6,_0x25901b);

},'removeData':function(_0x26243e,_0x356dce){
_0x3fdc47['remove'](_0x26243e,_0x356dce);

},'_data':function(_0x29b040,_0x5a7792,_0xed25ff){
return _0x389f31['access'](_0x29b040,_0x5a7792,_0xed25ff);

},'_removeData':function(_0x7828a4,_0x370e98){
_0x389f31['remove'](_0x7828a4,_0x370e98);

}
});
_0xea5de1['fn']['extend']({
'data':function(_0x4670d2,_0x312484){
var _0x45a93f,_0x29d263,_0x554713,_0x5682e8=this[0x0],_0x150ed0=_0x5682e8&&_0x5682e8['attributes'];
if(void 0x0===_0x4670d2){
if(this['length']&&(_0x554713=_0x3fdc47['get'](_0x5682e8),0x1===_0x5682e8['nodeType']&&!_0x389f31['get'](_0x5682e8,'hasDataAttrs'))){
for(_0x45a93f=_0x150ed0['length'];
_0x45a93f--;
)_0x150ed0[_0x45a93f]&&(_0x29d263=_0x150ed0[_0x45a93f]['name'],0x0===_0x29d263['indexOf']('data-')&&(_0x29d263=_0xea5de1['camelCase'](_0x29d263['slice'](0x5)),_0x2a3805(_0x5682e8,_0x29d263,_0x554713[_0x29d263])));
_0x389f31['set'](_0x5682e8,'hasDataAttrs',!0x0);

}return _0x554713;

}return'object'==typeof _0x4670d2?this['each'](function(){
_0x3fdc47['set'](this,_0x4670d2);

}):_0x3c2791(this,function(_0x7afaae){
var _0x4b5a6e;
if(_0x5682e8&&void 0x0===_0x7afaae){
if((_0x4b5a6e=_0x3fdc47['get'](_0x5682e8,_0x4670d2),void 0x0!==_0x4b5a6e)||(_0x4b5a6e=_0x2a3805(_0x5682e8,_0x4670d2),void 0x0!==_0x4b5a6e))return _0x4b5a6e;

}else this['each'](function(){
_0x3fdc47['set'](this,_0x4670d2,_0x7afaae);

});

},null,_0x312484,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x1726e5){
return this['each'](function(){
_0x3fdc47['remove'](this,_0x1726e5);

});

}
});
_0xea5de1['extend']({
'queue':function(_0x5aca88,_0x382fc3,_0x5db9c0){
var _0x324503;
if(_0x5aca88)return _0x382fc3=(_0x382fc3||'fx')+'queue',_0x324503=_0x389f31['get'](_0x5aca88,_0x382fc3),_0x5db9c0&&(!_0x324503||Array['isArray'](_0x5db9c0)?_0x324503=_0x389f31['access'](_0x5aca88,_0x382fc3,_0xea5de1['makeArray'](_0x5db9c0)):_0x324503['push'](_0x5db9c0)),_0x324503||[];

},'dequeue':function(_0x26b3ab,_0x5c1b3b){
_0x5c1b3b=_0x5c1b3b||'fx';
var _0x3c3041=_0xea5de1['queue'](_0x26b3ab,_0x5c1b3b),_0x5cd86c=_0x3c3041['length'],_0x425977=_0x3c3041['shift'](),_0x477e80=_0xea5de1['_queueHooks'](_0x26b3ab,_0x5c1b3b),_0x1af3b2=function(){
_0xea5de1['dequeue'](_0x26b3ab,_0x5c1b3b);

};
'inprogress'===_0x425977&&(_0x425977=_0x3c3041['shift'](),_0x5cd86c--);
_0x425977&&('fx'===_0x5c1b3b&&_0x3c3041['unshift']('inprogress'),delete _0x477e80['stop'],_0x425977['call'](_0x26b3ab,_0x1af3b2,_0x477e80));
!_0x5cd86c&&_0x477e80&&_0x477e80['empty']['fire']();

},'_queueHooks':function(_0x29b98a,_0x5cf687){
var _0x23b661=_0x5cf687+'queueHooks';
return _0x389f31['get'](_0x29b98a,_0x23b661)||_0x389f31['access'](_0x29b98a,_0x23b661,{
'empty':_0xea5de1['Callbacks']('once\x20memory')['add'](function(){
_0x389f31['remove'](_0x29b98a,[_0x5cf687+'queue',_0x23b661]);

})
});

}
});
_0xea5de1['fn']['extend']({
'queue':function(_0xf07235,_0x524c01){
var _0x34b14c=0x2;
return'string'!=typeof _0xf07235&&(_0x524c01=_0xf07235,_0xf07235='fx',_0x34b14c--),arguments['length']<_0x34b14c?_0xea5de1['queue'](this[0x0],_0xf07235):void 0x0===_0x524c01?this:this['each'](function(){
var _0x1eda0b=_0xea5de1['queue'](this,_0xf07235,_0x524c01);
_0xea5de1['_queueHooks'](this,_0xf07235);
'fx'===_0xf07235&&'inprogress'!==_0x1eda0b[0x0]&&_0xea5de1['dequeue'](this,_0xf07235);

});

},'dequeue':function(_0x367096){
return this['each'](function(){
_0xea5de1['dequeue'](this,_0x367096);

});

},'clearQueue':function(_0x25dcd4){
return this['queue'](_0x25dcd4||'fx',[]);

},'promise':function(_0xf4f493,_0x15a2fa){
var _0x275548,_0x2e512b=0x1,_0x427d4a=_0xea5de1['Deferred'](),_0x5d30db=this,_0x117522=this['length'],_0xa6c953=function(){
--_0x2e512b||_0x427d4a['resolveWith'](_0x5d30db,[_0x5d30db]);

};
'string'!=typeof _0xf4f493&&(_0x15a2fa=_0xf4f493,_0xf4f493=void 0x0);
for(_0xf4f493=_0xf4f493||'fx';
_0x117522--;
)(_0x275548=_0x389f31['get'](_0x5d30db[_0x117522],_0xf4f493+'queueHooks'))&&_0x275548['empty']&&(_0x2e512b++,_0x275548['empty']['add'](_0xa6c953));
return _0xa6c953(),_0x427d4a['promise'](_0x15a2fa);

}
});
var _0x299d09=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x519cc4=RegExp('^(?:([+-])=|)('+_0x299d09+')([a-z%]*)$','i'),_0x337bc5=['Top','Right','Bottom','Left'],_0x539642=function(_0xb008d6,_0x4e04ce){
return _0xb008d6=_0x4e04ce||_0xb008d6,'none'===_0xb008d6['style']['display']||''===_0xb008d6['style']['display']&&_0xea5de1['contains'](_0xb008d6['ownerDocument'],_0xb008d6)&&'none'===_0xea5de1['css'](_0xb008d6,'display');

},_0x27c1bc=function(_0x25f859,_0x2afb3c,_0x3bcf5e,_0x49ba98){
var _0x22a13a,_0x763e9={

};
for(_0x22a13a in _0x2afb3c)_0x763e9[_0x22a13a]=_0x25f859['style'][_0x22a13a],_0x25f859['style'][_0x22a13a]=_0x2afb3c[_0x22a13a];
_0x3bcf5e=_0x3bcf5e['apply'](_0x25f859,_0x49ba98||[]);
for(_0x22a13a in _0x2afb3c)_0x25f859['style'][_0x22a13a]=_0x763e9[_0x22a13a];
return _0x3bcf5e;

},_0x37e5dc={

};
_0xea5de1['fn']['extend']({
'show':function(){
return _0x2daa48(this,!0x0);

},'hide':function(){
return _0x2daa48(this);

},'toggle':function(_0x1cf184){
return'boolean'==typeof _0x1cf184?_0x1cf184?this['show']():this['hide']():this['each'](function(){
_0x539642(this)?_0xea5de1(this)['show']():_0xea5de1(this)['hide']();

});

}
});
var _0x257ff9=/^(?:checkbox|radio)$/i,_0x2b9158=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0xac7780=/^$|\/(?:java|ecma)script/i,_0x142f5d={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x142f5d['optgroup']=_0x142f5d['option'];
_0x142f5d['tbody']=_0x142f5d['tfoot']=_0x142f5d['colgroup']=_0x142f5d['caption']=_0x142f5d['thead'];
_0x142f5d['th']=_0x142f5d['td'];
var _0x812b4e=/<|&#?\w+;
/,_0x139e4e=_0x1b5403['createDocumentFragment']()['appendChild'](_0x1b5403['createElement']('div')),_0x2afead=_0x1b5403['createElement']('input');
_0x2afead['setAttribute']('type','radio');
_0x2afead['setAttribute']('checked','checked');
_0x2afead['setAttribute']('name','t');
_0x139e4e['appendChild'](_0x2afead);
_0x518cf9['checkClone']=_0x139e4e['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x139e4e['innerHTML']='<textarea>x</textarea>';
_0x518cf9['noCloneChecked']=!!_0x139e4e['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x501a3a=_0x1b5403['documentElement'],_0x264906=/^key/,_0x372f13=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x5e31a6=/^([^.]*)(?:\.(.+)|)/;
_0xea5de1['event']={
'global':{

},'add':function(_0x6a8886,_0x4ea4f2,_0x53243c,_0x489fce,_0x182454){
var _0x2975de,_0x3cc636,_0x5c6e63,_0xd428e7,_0x1111e6,_0x4b7bd0,_0x486eae,_0xe7a758,_0x4776ea,_0x564b2d;
if(_0x1111e6=_0x389f31['get'](_0x6a8886)){
_0x53243c['handler']&&(_0x2975de=_0x53243c,_0x53243c=_0x2975de['handler'],_0x182454=_0x2975de['selector']);
_0x182454&&_0xea5de1['find']['matchesSelector'](_0x501a3a,_0x182454);
_0x53243c['guid']||(_0x53243c['guid']=_0xea5de1['guid']++);
(_0xd428e7=_0x1111e6['events'])||(_0xd428e7=_0x1111e6['events']={

});
(_0x3cc636=_0x1111e6['handle'])||(_0x3cc636=_0x1111e6['handle']=function(_0x5bbf95){
return'undefined'!=typeof _0xea5de1&&_0xea5de1['event']['triggered']!==_0x5bbf95['type']?_0xea5de1['event']['dispatch']['apply'](_0x6a8886,arguments):void 0x0;

});
_0x4ea4f2=(_0x4ea4f2||'')['match'](_0x42a239)||[''];
for(_0x1111e6=_0x4ea4f2['length'];
_0x1111e6--;
)_0x5c6e63=_0x5e31a6['exec'](_0x4ea4f2[_0x1111e6])||[],_0x4776ea=_0x564b2d=_0x5c6e63[0x1],_0x5c6e63=(_0x5c6e63[0x2]||'')['split']('.')['sort'](),_0x4776ea&&(_0x486eae=_0xea5de1['event']['special'][_0x4776ea]||{

},_0x4776ea=(_0x182454?_0x486eae['delegateType']:_0x486eae['bindType'])||_0x4776ea,_0x486eae=_0xea5de1['event']['special'][_0x4776ea]||{

},_0x4b7bd0=_0xea5de1['extend']({
'type':_0x4776ea,'origType':_0x564b2d,'data':_0x489fce,'handler':_0x53243c,'guid':_0x53243c['guid'],'selector':_0x182454,'needsContext':_0x182454&&_0xea5de1['expr']['match']['needsContext']['test'](_0x182454),'namespace':_0x5c6e63['join']('.')
},_0x2975de),(_0xe7a758=_0xd428e7[_0x4776ea])||(_0xe7a758=_0xd428e7[_0x4776ea]=[],_0xe7a758['delegateCount']=0x0,_0x486eae['setup']&&!0x1!==_0x486eae['setup']['call'](_0x6a8886,_0x489fce,_0x5c6e63,_0x3cc636)||_0x6a8886['addEventListener']&&_0x6a8886['addEventListener'](_0x4776ea,_0x3cc636)),_0x486eae['add']&&(_0x486eae['add']['call'](_0x6a8886,_0x4b7bd0),_0x4b7bd0['handler']['guid']||(_0x4b7bd0['handler']['guid']=_0x53243c['guid'])),_0x182454?_0xe7a758['splice'](_0xe7a758['delegateCount']++,0x0,_0x4b7bd0):_0xe7a758['push'](_0x4b7bd0),_0xea5de1['event']['global'][_0x4776ea]=!0x0);

}
},'remove':function(_0x4b69e8,_0xd67834,_0x2340ed,_0x369668,_0x40a97f){
var _0x1ffa39,_0x5b3ee1,_0x51fb7f,_0x5a6761,_0x1b4c18,_0x40a933,_0x27fb78,_0x1f6050,_0x22c463,_0x48e403,_0x25d73d,_0x96c3d=_0x389f31['hasData'](_0x4b69e8)&&_0x389f31['get'](_0x4b69e8);
if(_0x96c3d&&(_0x5a6761=_0x96c3d['events'])){
_0xd67834=(_0xd67834||'')['match'](_0x42a239)||[''];
for(_0x1b4c18=_0xd67834['length'];
_0x1b4c18--;
)if(_0x51fb7f=_0x5e31a6['exec'](_0xd67834[_0x1b4c18])||[],_0x22c463=_0x25d73d=_0x51fb7f[0x1],_0x48e403=(_0x51fb7f[0x2]||'')['split']('.')['sort'](),_0x22c463){
_0x27fb78=_0xea5de1['event']['special'][_0x22c463]||{

};
_0x22c463=(_0x369668?_0x27fb78['delegateType']:_0x27fb78['bindType'])||_0x22c463;
_0x1f6050=_0x5a6761[_0x22c463]||[];
_0x51fb7f=_0x51fb7f[0x2]&&RegExp('(^|\x5c.)'+_0x48e403['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x5b3ee1=_0x1ffa39=_0x1f6050['length'];
_0x1ffa39--;
)_0x40a933=_0x1f6050[_0x1ffa39],!_0x40a97f&&_0x25d73d!==_0x40a933['origType']||_0x2340ed&&_0x2340ed['guid']!==_0x40a933['guid']||_0x51fb7f&&!_0x51fb7f['test'](_0x40a933['namespace'])||_0x369668&&_0x369668!==_0x40a933['selector']&&('**'!==_0x369668||!_0x40a933['selector'])||(_0x1f6050['splice'](_0x1ffa39,0x1),_0x40a933['selector']&&_0x1f6050['delegateCount']--,_0x27fb78['remove']&&_0x27fb78['remove']['call'](_0x4b69e8,_0x40a933));
_0x5b3ee1&&!_0x1f6050['length']&&(_0x27fb78['teardown']&&!0x1!==_0x27fb78['teardown']['call'](_0x4b69e8,_0x48e403,_0x96c3d['handle'])||_0xea5de1['removeEvent'](_0x4b69e8,_0x22c463,_0x96c3d['handle']),delete _0x5a6761[_0x22c463]);

}else for(_0x22c463 in _0x5a6761)_0xea5de1['event']['remove'](_0x4b69e8,_0x22c463+_0xd67834[_0x1b4c18],_0x2340ed,_0x369668,!0x0);
_0xea5de1['isEmptyObject'](_0x5a6761)&&_0x389f31['remove'](_0x4b69e8,'handle\x20events');

}
},'dispatch':function(_0x31c207){
var _0x1558df=_0xea5de1['event']['fix'](_0x31c207),_0x18efb1,_0x3aa7b2,_0x4d69e1,_0x398987,_0x2dc78a,_0x5a2677,_0x42557e=Array(arguments['length']);
_0x3aa7b2=(_0x389f31['get'](this,'events')||{

})[_0x1558df['type']]||[];
var _0x363d0d=_0xea5de1['event']['special'][_0x1558df['type']]||{

};
_0x42557e[0x0]=_0x1558df;
for(_0x18efb1=0x1;
_0x18efb1<arguments['length'];
_0x18efb1++)_0x42557e[_0x18efb1]=arguments[_0x18efb1];
if(_0x1558df['delegateTarget']=this,!_0x363d0d['preDispatch']||!0x1!==_0x363d0d['preDispatch']['call'](this,_0x1558df)){
_0x5a2677=_0xea5de1['event']['handlers']['call'](this,_0x1558df,_0x3aa7b2);
for(_0x18efb1=0x0;
(_0x398987=_0x5a2677[_0x18efb1++])&&!_0x1558df['isPropagationStopped']();
){
_0x1558df['currentTarget']=_0x398987['elem'];
for(_0x3aa7b2=0x0;
(_0x2dc78a=_0x398987['handlers'][_0x3aa7b2++])&&!_0x1558df['isImmediatePropagationStopped']();
)_0x1558df['rnamespace']&&!_0x1558df['rnamespace']['test'](_0x2dc78a['namespace'])||(_0x1558df['handleObj']=_0x2dc78a,_0x1558df['data']=_0x2dc78a['data'],_0x4d69e1=((_0xea5de1['event']['special'][_0x2dc78a['origType']]||{

})['handle']||_0x2dc78a['handler'])['apply'](_0x398987['elem'],_0x42557e),void 0x0!==_0x4d69e1&&!0x1===(_0x1558df['result']=_0x4d69e1)&&(_0x1558df['preventDefault'](),_0x1558df['stopPropagation']()));

}return _0x363d0d['postDispatch']&&_0x363d0d['postDispatch']['call'](this,_0x1558df),_0x1558df['result'];

}
},'handlers':function(_0x1934ff,_0x34e418){
var _0x584abb,_0x15fb82,_0x36905c,_0x2fcc52,_0x289104,_0x1c83d0=[],_0x429752=_0x34e418['delegateCount'],_0x268d10=_0x1934ff['target'];
if(_0x429752&&_0x268d10['nodeType']&&!('click'===_0x1934ff['type']&&0x1<=_0x1934ff['button']))for(;
_0x268d10!==this;
_0x268d10=_0x268d10['parentNode']||this)if(0x1===_0x268d10['nodeType']&&('click'!==_0x1934ff['type']||!0x0!==_0x268d10['disabled'])){
_0x2fcc52=[];
_0x289104={

};
for(_0x584abb=0x0;
_0x584abb<_0x429752;
_0x584abb++)_0x15fb82=_0x34e418[_0x584abb],_0x36905c=_0x15fb82['selector']+'\x20',void 0x0===_0x289104[_0x36905c]&&(_0x289104[_0x36905c]=_0x15fb82['needsContext']?-0x1<_0xea5de1(_0x36905c,this)['index'](_0x268d10):_0xea5de1['find'](_0x36905c,this,null,[_0x268d10])['length']),_0x289104[_0x36905c]&&_0x2fcc52['push'](_0x15fb82);
_0x2fcc52['length']&&_0x1c83d0['push']({
'elem':_0x268d10,'handlers':_0x2fcc52
});

}return _0x268d10=this,_0x429752<_0x34e418['length']&&_0x1c83d0['push']({
'elem':_0x268d10,'handlers':_0x34e418['slice'](_0x429752)
}),_0x1c83d0;

},'addProp':function(_0x1b7ae2,_0x465722){
Object['defineProperty'](_0xea5de1['Event']['prototype'],_0x1b7ae2,{
'enumerable':!0x0,'configurable':!0x0,'get':_0xea5de1['isFunction'](_0x465722)?function(){
if(this['originalEvent'])return _0x465722(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x1b7ae2];

},'set':function(_0x3e7d75){
Object['defineProperty'](this,_0x1b7ae2,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x3e7d75
});

}
});

},'fix':function(_0x3e85a6){
return _0x3e85a6[_0xea5de1['expando']]?_0x3e85a6:new _0xea5de1['Event'](_0x3e85a6);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x317efc()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x317efc()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x2d40a3(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x345006){
return _0x2d40a3(_0x345006['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x2ce6e8){
void 0x0!==_0x2ce6e8['result']&&_0x2ce6e8['originalEvent']&&(_0x2ce6e8['originalEvent']['returnValue']=_0x2ce6e8['result']);

}
}
}
};
_0xea5de1['removeEvent']=function(_0x7aade7,_0x51265d,_0xdf1035){
_0x7aade7['removeEventListener']&&_0x7aade7['removeEventListener'](_0x51265d,_0xdf1035);

};
_0xea5de1['Event']=function(_0x30c3e8,_0x362f14){
return this instanceof _0xea5de1['Event']?(_0x30c3e8&&_0x30c3e8['type']?(this['originalEvent']=_0x30c3e8,this['type']=_0x30c3e8['type'],this['isDefaultPrevented']=_0x30c3e8['defaultPrevented']||void 0x0===_0x30c3e8['defaultPrevented']&&!0x1===_0x30c3e8['returnValue']?_0x1383d8:_0x343c8d,this['target']=_0x30c3e8['target']&&0x3===_0x30c3e8['target']['nodeType']?_0x30c3e8['target']['parentNode']:_0x30c3e8['target'],this['currentTarget']=_0x30c3e8['currentTarget'],this['relatedTarget']=_0x30c3e8['relatedTarget']):this['type']=_0x30c3e8,_0x362f14&&_0xea5de1['extend'](this,_0x362f14),this['timeStamp']=_0x30c3e8&&_0x30c3e8['timeStamp']||_0xea5de1['now'](),void(this[_0xea5de1['expando']]=!0x0)):new _0xea5de1['Event'](_0x30c3e8,_0x362f14);

};
_0xea5de1['Event']['prototype']={
'constructor':_0xea5de1['Event'],'isDefaultPrevented':_0x343c8d,'isPropagationStopped':_0x343c8d,'isImmediatePropagationStopped':_0x343c8d,'isSimulated':!0x1,'preventDefault':function(){
var _0x5dc0b5=this['originalEvent'];
this['isDefaultPrevented']=_0x1383d8;
_0x5dc0b5&&!this['isSimulated']&&_0x5dc0b5['preventDefault']();

},'stopPropagation':function(){
var _0x1102f8=this['originalEvent'];
this['isPropagationStopped']=_0x1383d8;
_0x1102f8&&!this['isSimulated']&&_0x1102f8['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x58cd32=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x1383d8;
_0x58cd32&&!this['isSimulated']&&_0x58cd32['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0xea5de1['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x1aeb3d){
var _0x37d453=_0x1aeb3d['button'];
return null==_0x1aeb3d['which']&&_0x264906['test'](_0x1aeb3d['type'])?null!=_0x1aeb3d['charCode']?_0x1aeb3d['charCode']:_0x1aeb3d['keyCode']:!_0x1aeb3d['which']&&void 0x0!==_0x37d453&&_0x372f13['test'](_0x1aeb3d['type'])?0x1&_0x37d453?0x1:0x2&_0x37d453?0x3:0x4&_0x37d453?0x2:0x0:_0x1aeb3d['which'];

}
},_0xea5de1['event']['addProp']);
_0xea5de1['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x26d0e4,_0xb3bcca){
_0xea5de1['event']['special'][_0x26d0e4]={
'delegateType':_0xb3bcca,'bindType':_0xb3bcca,'handle':function(_0x56c910){
var _0x392684,_0x55b669=_0x56c910['relatedTarget'],_0x59bcde=_0x56c910['handleObj'];
return _0x55b669&&(_0x55b669===this||_0xea5de1['contains'](this,_0x55b669))||(_0x56c910['type']=_0x59bcde['origType'],_0x392684=_0x59bcde['handler']['apply'](this,arguments),_0x56c910['type']=_0xb3bcca),_0x392684;

}
};

});
_0xea5de1['fn']['extend']({
'on':function(_0x96fe21,_0x53938e,_0x2d36b5,_0x4b56d5){
return _0x184476(this,_0x96fe21,_0x53938e,_0x2d36b5,_0x4b56d5);

},'one':function(_0x22bb97,_0x5264ed,_0x558828,_0xf5399b){
return _0x184476(this,_0x22bb97,_0x5264ed,_0x558828,_0xf5399b,0x1);

},'off':function(_0xf2b83e,_0x2cb1e3,_0x5996b9){
var _0x88c2ed,_0x3eab5c;
if(_0xf2b83e&&_0xf2b83e['preventDefault']&&_0xf2b83e['handleObj'])return _0x88c2ed=_0xf2b83e['handleObj'],_0xea5de1(_0xf2b83e['delegateTarget'])['off'](_0x88c2ed['namespace']?_0x88c2ed['origType']+'.'+_0x88c2ed['namespace']:_0x88c2ed['origType'],_0x88c2ed['selector'],_0x88c2ed['handler']),this;
if('object'==typeof _0xf2b83e){
for(_0x3eab5c in _0xf2b83e)this['off'](_0x3eab5c,_0x2cb1e3,_0xf2b83e[_0x3eab5c]);
return this;

}return!0x1!==_0x2cb1e3&&'function'!=typeof _0x2cb1e3||(_0x5996b9=_0x2cb1e3,_0x2cb1e3=void 0x0),!0x1===_0x5996b9&&(_0x5996b9=_0x343c8d),this['each'](function(){
_0xea5de1['event']['remove'](this,_0xf2b83e,_0x5996b9,_0x2cb1e3);

});

}
});
var _0x13782c=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x5b2f8b=/<script|<style|<link/i,_0x2a08f4=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x80348a=/^true\/(.*)/,_0x3d3296=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0xea5de1['extend']({
'htmlPrefilter':function(_0x1fe007){
return _0x1fe007['replace'](_0x13782c,'<$1></$2>');

},'clone':function(_0x286bcc,_0x3703c7,_0x902796){
var _0x745d6b,_0x256c99,_0xef37aa,_0x4fe634,_0x4914ad=_0x286bcc['cloneNode'](!0x0),_0x4f280b=_0xea5de1['contains'](_0x286bcc['ownerDocument'],_0x286bcc);
if(!_0x518cf9['noCloneChecked']&&!(0x1!==_0x286bcc['nodeType']&&0xb!==_0x286bcc['nodeType']||_0xea5de1['isXMLDoc'](_0x286bcc))){
_0x4fe634=_0x2c70f7(_0x4914ad);
_0xef37aa=_0x2c70f7(_0x286bcc);
_0x745d6b=0x0;
for(_0x256c99=_0xef37aa['length'];
_0x745d6b<_0x256c99;
_0x745d6b++){
var _0x56825a=_0xef37aa[_0x745d6b],_0x2c918b=_0x4fe634[_0x745d6b],_0x5b56d0=_0x2c918b['nodeName']['toLowerCase']();
'input'===_0x5b56d0&&_0x257ff9['test'](_0x56825a['type'])?_0x2c918b['checked']=_0x56825a['checked']:'input'!==_0x5b56d0&&'textarea'!==_0x5b56d0||(_0x2c918b['defaultValue']=_0x56825a['defaultValue']);

}
}if(_0x3703c7)if(_0x902796){
_0xef37aa=_0xef37aa||_0x2c70f7(_0x286bcc);
_0x4fe634=_0x4fe634||_0x2c70f7(_0x4914ad);
_0x745d6b=0x0;
for(_0x256c99=_0xef37aa['length'];
_0x745d6b<_0x256c99;
_0x745d6b++)_0x207c8b(_0xef37aa[_0x745d6b],_0x4fe634[_0x745d6b]);

}else _0x207c8b(_0x286bcc,_0x4914ad);
return _0x4fe634=_0x2c70f7(_0x4914ad,'script'),0x0<_0x4fe634['length']&&_0x2252ef(_0x4fe634,!_0x4f280b&&_0x2c70f7(_0x286bcc,'script')),_0x4914ad;

},'cleanData':function(_0x2f92d5){
for(var _0x485b96,_0x4888dd,_0x3bf4e5,_0x168029=_0xea5de1['event']['special'],_0x497ee8=0x0;
void 0x0!==(_0x4888dd=_0x2f92d5[_0x497ee8]);
_0x497ee8++)if(_0x31d6be(_0x4888dd)){
if(_0x485b96=_0x4888dd[_0x389f31['expando']]){
if(_0x485b96['events'])for(_0x3bf4e5 in _0x485b96['events'])_0x168029[_0x3bf4e5]?_0xea5de1['event']['remove'](_0x4888dd,_0x3bf4e5):_0xea5de1['removeEvent'](_0x4888dd,_0x3bf4e5,_0x485b96['handle']);
_0x4888dd[_0x389f31['expando']]=void 0x0;

}_0x4888dd[_0x3fdc47['expando']]&&(_0x4888dd[_0x3fdc47['expando']]=void 0x0);

}
}
});
_0xea5de1['fn']['extend']({
'detach':function(_0x5917a6){
return _0x4562db(this,_0x5917a6,!0x0);

},'remove':function(_0xa2e6b2){
return _0x4562db(this,_0xa2e6b2);

},'text':function(_0x1e8572){
return _0x3c2791(this,function(_0x4e97a8){
return void 0x0===_0x4e97a8?_0xea5de1['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x4e97a8);

});

},null,_0x1e8572,arguments['length']);

},'append':function(){
return _0x4c0a81(this,arguments,function(_0x36d2a6){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x5c9074(this,_0x36d2a6)['appendChild'](_0x36d2a6);

});

},'prepend':function(){
return _0x4c0a81(this,arguments,function(_0x330c08){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x116935=_0x5c9074(this,_0x330c08);
_0x116935['insertBefore'](_0x330c08,_0x116935['firstChild']);

}
});

},'before':function(){
return _0x4c0a81(this,arguments,function(_0x1480c9){
this['parentNode']&&this['parentNode']['insertBefore'](_0x1480c9,this);

});

},'after':function(){
return _0x4c0a81(this,arguments,function(_0xdf07bd){
this['parentNode']&&this['parentNode']['insertBefore'](_0xdf07bd,this['nextSibling']);

});

},'empty':function(){
for(var _0x331b15,_0xbcf0cc=0x0;
null!=(_0x331b15=this[_0xbcf0cc]);
_0xbcf0cc++)0x1===_0x331b15['nodeType']&&(_0xea5de1['cleanData'](_0x2c70f7(_0x331b15,!0x1)),_0x331b15['textContent']='');
return this;

},'clone':function(_0xa55ef5,_0x478b82){
return _0xa55ef5=null!=_0xa55ef5&&_0xa55ef5,_0x478b82=null==_0x478b82?_0xa55ef5:_0x478b82,this['map'](function(){
return _0xea5de1['clone'](this,_0xa55ef5,_0x478b82);

});

},'html':function(_0x4d4df8){
return _0x3c2791(this,function(_0x84ddbd){
var _0x561159=this[0x0]||{

},_0xd6a9ca=0x0,_0x20b23a=this['length'];
if(void 0x0===_0x84ddbd&&0x1===_0x561159['nodeType'])return _0x561159['innerHTML'];
if('string'==typeof _0x84ddbd&&!_0x5b2f8b['test'](_0x84ddbd)&&!_0x142f5d[(_0x2b9158['exec'](_0x84ddbd)||['',''])[0x1]['toLowerCase']()]){
_0x84ddbd=_0xea5de1['htmlPrefilter'](_0x84ddbd);
try{
for(;
_0xd6a9ca<_0x20b23a;
_0xd6a9ca++)_0x561159=this[_0xd6a9ca]||{

},0x1===_0x561159['nodeType']&&(_0xea5de1['cleanData'](_0x2c70f7(_0x561159,!0x1)),_0x561159['innerHTML']=_0x84ddbd);
_0x561159=0x0;

}catch(_0x13ac09){

}
}_0x561159&&this['empty']()['append'](_0x84ddbd);

},null,_0x4d4df8,arguments['length']);

},'replaceWith':function(){
var _0xeb37ca=[];
return _0x4c0a81(this,arguments,function(_0x3369f8){
var _0x2b4811=this['parentNode'];
0x0>_0xea5de1['inArray'](this,_0xeb37ca)&&(_0xea5de1['cleanData'](_0x2c70f7(this)),_0x2b4811&&_0x2b4811['replaceChild'](_0x3369f8,this));

},_0xeb37ca);

}
});
_0xea5de1['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x8e8766,_0x268311){
_0xea5de1['fn'][_0x8e8766]=function(_0x239ba9){
for(var _0x2fbc23=[],_0x155061=_0xea5de1(_0x239ba9),_0x59e360=_0x155061['length']-0x1,_0x1f74cc=0x0;
_0x1f74cc<=_0x59e360;
_0x1f74cc++)_0x239ba9=_0x1f74cc===_0x59e360?this:this['clone'](!0x0),_0xea5de1(_0x155061[_0x1f74cc])[_0x268311](_0x239ba9),_0x5bd74a['apply'](_0x2fbc23,_0x239ba9['get']());
return this['pushStack'](_0x2fbc23);

};

});
var _0x9ac043=/^margin/,_0x464640=RegExp('^('+_0x299d09+')(?!px)[a-z%]+$','i'),_0x4a642f=function(_0x2b5a43){
var _0xec99d3=_0x2b5a43['ownerDocument']['defaultView'];
return _0xec99d3&&_0xec99d3['opener']||(_0xec99d3=_0x7624b7),_0xec99d3['getComputedStyle'](_0x2b5a43);

},_0x19c9d4=function(){
if(_0x340f87){
_0x340f87['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x340f87['innerHTML']='';
_0x501a3a['appendChild'](_0x3feed2);
var _0x44267b=_0x7624b7['getComputedStyle'](_0x340f87);
_0x2a86b0='1%'!==_0x44267b['top'];
_0x4cf002='2px'===_0x44267b['marginLeft'];
_0x5bbdaa='4px'===_0x44267b['width'];
_0x340f87['style']['marginRight']='50%';
_0x9552fd='4px'===_0x44267b['marginRight'];
_0x501a3a['removeChild'](_0x3feed2);
_0x340f87=null;

}
},_0x2a86b0,_0x5bbdaa,_0x9552fd,_0x4cf002,_0x3feed2=_0x1b5403['createElement']('div'),_0x340f87=_0x1b5403['createElement']('div');
_0x340f87['style']&&(_0x340f87['style']['backgroundClip']='content-box',_0x340f87['cloneNode'](!0x0)['style']['backgroundClip']='',_0x518cf9['clearCloneStyle']='content-box'===_0x340f87['style']['backgroundClip'],_0x3feed2['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x3feed2['appendChild'](_0x340f87),_0xea5de1['extend'](_0x518cf9,{
'pixelPosition':function(){
return _0x19c9d4(),_0x2a86b0;

},'boxSizingReliable':function(){
return _0x19c9d4(),_0x5bbdaa;

},'pixelMarginRight':function(){
return _0x19c9d4(),_0x9552fd;

},'reliableMarginLeft':function(){
return _0x19c9d4(),_0x4cf002;

}
}));
!0x0;
var _0xb77283=/^(none|table(?!-c[ea]).+)/,_0x52e4c2=/^--/,_0xa0bfa7={
'position':'absolute','visibility':'hidden','display':'block'
},_0x3e8517={
'letterSpacing':'0','fontWeight':'400'
},_0x5262ce=['Webkit','Moz','ms'],_0x1c0e2e=_0x1b5403['createElement']('div')['style'];
_0xea5de1['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x417005,_0x58fadd){
if(_0x58fadd){
var _0x1cde60=_0x1a0b21(_0x417005,'opacity');
return''===_0x1cde60?'1':_0x1cde60;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x26382a,_0x3f7d56,_0x1f0454,_0x27aecc){
if(_0x26382a&&0x3!==_0x26382a['nodeType']&&0x8!==_0x26382a['nodeType']&&_0x26382a['style']){
var _0x2728f2,_0x37e820,_0x334cf8,_0x5ed160=_0xea5de1['camelCase'](_0x3f7d56),_0xc9cc27=_0x52e4c2['test'](_0x3f7d56),_0x1952f5=_0x26382a['style'];
return _0xc9cc27||(_0x3f7d56=_0xe05ff7(_0x5ed160)),_0x334cf8=_0xea5de1['cssHooks'][_0x3f7d56]||_0xea5de1['cssHooks'][_0x5ed160],void 0x0===_0x1f0454?_0x334cf8&&'get'in _0x334cf8&&void 0x0!==(_0x2728f2=_0x334cf8['get'](_0x26382a,!0x1,_0x27aecc))?_0x2728f2:_0x1952f5[_0x3f7d56]:(_0x37e820=typeof _0x1f0454,'string'===_0x37e820&&(_0x2728f2=_0x519cc4['exec'](_0x1f0454))&&_0x2728f2[0x1]&&(_0x1f0454=_0x5cbb29(_0x26382a,_0x3f7d56,_0x2728f2),_0x37e820='number'),null!=_0x1f0454&&_0x1f0454===_0x1f0454&&('number'===_0x37e820&&(_0x1f0454+=_0x2728f2&&_0x2728f2[0x3]||(_0xea5de1['cssNumber'][_0x5ed160]?'':'px')),_0x518cf9['clearCloneStyle']||''!==_0x1f0454||0x0!==_0x3f7d56['indexOf']('background')||(_0x1952f5[_0x3f7d56]='inherit'),_0x334cf8&&'set'in _0x334cf8&&void 0x0===(_0x1f0454=_0x334cf8['set'](_0x26382a,_0x1f0454,_0x27aecc))||(_0xc9cc27?_0x1952f5['setProperty'](_0x3f7d56,_0x1f0454):_0x1952f5[_0x3f7d56]=_0x1f0454)),void 0x0);

}
},'css':function(_0x3c7dd3,_0x5a4bc5,_0x1d473f,_0x1f282f){
var _0x15891c,_0x170015,_0x1d691f,_0x345f89=_0xea5de1['camelCase'](_0x5a4bc5);
return _0x52e4c2['test'](_0x5a4bc5)||(_0x5a4bc5=_0xe05ff7(_0x345f89)),_0x1d691f=_0xea5de1['cssHooks'][_0x5a4bc5]||_0xea5de1['cssHooks'][_0x345f89],_0x1d691f&&'get'in _0x1d691f&&(_0x15891c=_0x1d691f['get'](_0x3c7dd3,!0x0,_0x1d473f)),void 0x0===_0x15891c&&(_0x15891c=_0x1a0b21(_0x3c7dd3,_0x5a4bc5,_0x1f282f)),'normal'===_0x15891c&&_0x5a4bc5 in _0x3e8517&&(_0x15891c=_0x3e8517[_0x5a4bc5]),''===_0x1d473f||_0x1d473f?(_0x170015=parseFloat(_0x15891c),!0x0===_0x1d473f||isFinite(_0x170015)?_0x170015||0x0:_0x15891c):_0x15891c;

}
});
_0xea5de1['each'](['height','width'],function(_0x265ae8,_0x550e8d){
_0xea5de1['cssHooks'][_0x550e8d]={
'get':function(_0x693c07,_0x1927ff,_0x543b1c){
if(_0x1927ff)return!_0xb77283['test'](_0xea5de1['css'](_0x693c07,'display'))||_0x693c07['getClientRects']()['length']&&_0x693c07['getBoundingClientRect']()['width']?_0x1c5c35(_0x693c07,_0x550e8d,_0x543b1c):_0x27c1bc(_0x693c07,_0xa0bfa7,function(){
return _0x1c5c35(_0x693c07,_0x550e8d,_0x543b1c);

});

},'set':function(_0x5b3559,_0x3ed6ad,_0x4ff865){
var _0x646e57,_0x2d4c5a=_0x4ff865&&_0x4a642f(_0x5b3559);
_0x4ff865=_0x4ff865&&_0x320b37(_0x5b3559,_0x550e8d,_0x4ff865,'border-box'===_0xea5de1['css'](_0x5b3559,'boxSizing',!0x1,_0x2d4c5a),_0x2d4c5a);
return _0x4ff865&&(_0x646e57=_0x519cc4['exec'](_0x3ed6ad))&&'px'!==(_0x646e57[0x3]||'px')&&(_0x5b3559['style'][_0x550e8d]=_0x3ed6ad,_0x3ed6ad=_0xea5de1['css'](_0x5b3559,_0x550e8d)),_0x167a06(_0x5b3559,_0x3ed6ad,_0x4ff865);

}
};

});
_0xea5de1['cssHooks']['marginLeft']=_0x29f082(_0x518cf9['reliableMarginLeft'],function(_0x2503d6,_0x45266){
if(_0x45266)return(parseFloat(_0x1a0b21(_0x2503d6,'marginLeft'))||_0x2503d6['getBoundingClientRect']()['left']-_0x27c1bc(_0x2503d6,{
'marginLeft':0x0
},function(){
return _0x2503d6['getBoundingClientRect']()['left'];

}))+'px';

});
_0xea5de1['each']({
'margin':'','padding':'','border':'Width'
},function(_0x2b7600,_0x400dc0){
_0xea5de1['cssHooks'][_0x2b7600+_0x400dc0]={
'expand':function(_0x42fbe2){
var _0x19f235=0x0,_0x259328={

};
for(_0x42fbe2='string'==typeof _0x42fbe2?_0x42fbe2['split']('\x20'):[_0x42fbe2];
0x4>_0x19f235;
_0x19f235++)_0x259328[_0x2b7600+_0x337bc5[_0x19f235]+_0x400dc0]=_0x42fbe2[_0x19f235]||_0x42fbe2[_0x19f235-0x2]||_0x42fbe2[0x0];
return _0x259328;

}
};
_0x9ac043['test'](_0x2b7600)||(_0xea5de1['cssHooks'][_0x2b7600+_0x400dc0]['set']=_0x167a06);

});
_0xea5de1['fn']['extend']({
'css':function(_0x8860d5,_0x347df6){
return _0x3c2791(this,function(_0x47c648,_0x245ae2,_0x555d33){
var _0x1fda49,_0x57693e={

},_0x239761=0x0;
if(Array['isArray'](_0x245ae2)){
_0x555d33=_0x4a642f(_0x47c648);
for(_0x1fda49=_0x245ae2['length'];
_0x239761<_0x1fda49;
_0x239761++)_0x57693e[_0x245ae2[_0x239761]]=_0xea5de1['css'](_0x47c648,_0x245ae2[_0x239761],!0x1,_0x555d33);
return _0x57693e;

}return void 0x0!==_0x555d33?_0xea5de1['style'](_0x47c648,_0x245ae2,_0x555d33):_0xea5de1['css'](_0x47c648,_0x245ae2);

},_0x8860d5,_0x347df6,0x1<arguments['length']);

}
});
_0xea5de1['Tween']=_0x30af2;
_0x30af2['prototype']={
'constructor':_0x30af2,'init':function(_0x4678ee,_0x336464,_0xf41c2c,_0x2092d1,_0x4cf1fe,_0x57b65b){
this['elem']=_0x4678ee;
this['prop']=_0xf41c2c;
this['easing']=_0x4cf1fe||_0xea5de1['easing']['_default'];
this['options']=_0x336464;
this['start']=this['now']=this['cur']();
this['end']=_0x2092d1;
this['unit']=_0x57b65b||(_0xea5de1['cssNumber'][_0xf41c2c]?'':'px');

},'cur':function(){
var _0x386d41=_0x30af2['propHooks'][this['prop']];
return _0x386d41&&_0x386d41['get']?_0x386d41['get'](this):_0x30af2['propHooks']['_default']['get'](this);

},'run':function(_0x2047b1){
var _0x138743,_0xeb684b=_0x30af2['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x138743=_0xea5de1['easing'][this['easing']](_0x2047b1,this['options']['duration']*_0x2047b1,0x0,0x1,this['options']['duration']):this['pos']=_0x138743=_0x2047b1,this['now']=(this['end']-this['start'])*_0x138743+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0xeb684b&&_0xeb684b['set']?_0xeb684b['set'](this):_0x30af2['propHooks']['_default']['set'](this),this;

}
};
_0x30af2['prototype']['init']['prototype']=_0x30af2['prototype'];
_0x30af2['propHooks']={
'_default':{
'get':function(_0xbb258f){
var _0x471000;
return 0x1!==_0xbb258f['elem']['nodeType']||null!=_0xbb258f['elem'][_0xbb258f['prop']]&&null==_0xbb258f['elem']['style'][_0xbb258f['prop']]?_0xbb258f['elem'][_0xbb258f['prop']]:(_0x471000=_0xea5de1['css'](_0xbb258f['elem'],_0xbb258f['prop'],''),_0x471000&&'auto'!==_0x471000?_0x471000:0x0);

},'set':function(_0x4060b6){
_0xea5de1['fx']['step'][_0x4060b6['prop']]?_0xea5de1['fx']['step'][_0x4060b6['prop']](_0x4060b6):0x1!==_0x4060b6['elem']['nodeType']||null==_0x4060b6['elem']['style'][_0xea5de1['cssProps'][_0x4060b6['prop']]]&&!_0xea5de1['cssHooks'][_0x4060b6['prop']]?_0x4060b6['elem'][_0x4060b6['prop']]=_0x4060b6['now']:_0xea5de1['style'](_0x4060b6['elem'],_0x4060b6['prop'],_0x4060b6['now']+_0x4060b6['unit']);

}
}
};
_0x30af2['propHooks']['scrollTop']=_0x30af2['propHooks']['scrollLeft']={
'set':function(_0x5929d5){
_0x5929d5['elem']['nodeType']&&_0x5929d5['elem']['parentNode']&&(_0x5929d5['elem'][_0x5929d5['prop']]=_0x5929d5['now']);

}
};
_0xea5de1['easing']={
'linear':function(_0x1bc448){
return _0x1bc448;

},'swing':function(_0x3bda6c){
return 0.5-Math['cos'](_0x3bda6c*Math['PI'])/0x2;

},'_default':'swing'
};
_0xea5de1['fx']=_0x30af2['prototype']['init'];
_0xea5de1['fx']['step']={

};
var _0x340b41,_0xae5479,_0x395b14=/^(?:toggle|show|hide)$/,_0x4efbc5=/queueHooks$/;
_0xea5de1['Animation']=_0xea5de1['extend'](_0x54bf0f,{
'tweeners':{
'*':[function(_0x74923f,_0x26c038){
var _0x2a825a=this['createTween'](_0x74923f,_0x26c038);
return _0x5cbb29(_0x2a825a['elem'],_0x74923f,_0x519cc4['exec'](_0x26c038),_0x2a825a),_0x2a825a;

}]
},'tweener':function(_0x188219,_0xb3d85b){
_0xea5de1['isFunction'](_0x188219)?(_0xb3d85b=_0x188219,_0x188219=['*']):_0x188219=_0x188219['match'](_0x42a239);
for(var _0xb48607,_0x4b3832=0x0,_0x45fc66=_0x188219['length'];
_0x4b3832<_0x45fc66;
_0x4b3832++)_0xb48607=_0x188219[_0x4b3832],_0x54bf0f['tweeners'][_0xb48607]=_0x54bf0f['tweeners'][_0xb48607]||[],_0x54bf0f['tweeners'][_0xb48607]['unshift'](_0xb3d85b);

},'prefilters':[function(_0x387487,_0xab4c6f,_0x48a256){
var _0x1219a8,_0x31b2f4,_0x3446de,_0x568176,_0x19dcc6,_0x58656a,_0x16d5ab,_0x159299,_0x7f7a1b='width'in _0xab4c6f||'height'in _0xab4c6f,_0x250c28=this,_0x445896={

},_0x2adcb4=_0x387487['style'],_0x29ebd7=_0x387487['nodeType']&&_0x539642(_0x387487),_0x15de63=_0x389f31['get'](_0x387487,'fxshow');
_0x48a256['queue']||(_0x568176=_0xea5de1['_queueHooks'](_0x387487,'fx'),null==_0x568176['unqueued']&&(_0x568176['unqueued']=0x0,_0x19dcc6=_0x568176['empty']['fire'],_0x568176['empty']['fire']=function(){
_0x568176['unqueued']||_0x19dcc6();

}),_0x568176['unqueued']++,_0x250c28['always'](function(){
_0x250c28['always'](function(){
_0x568176['unqueued']--;
_0xea5de1['queue'](_0x387487,'fx')['length']||_0x568176['empty']['fire']();

});

}));
for(_0x1219a8 in _0xab4c6f)if(_0x31b2f4=_0xab4c6f[_0x1219a8],_0x395b14['test'](_0x31b2f4)){
if(delete _0xab4c6f[_0x1219a8],_0x3446de=_0x3446de||'toggle'===_0x31b2f4,_0x31b2f4===(_0x29ebd7?'hide':'show')){
if('show'!==_0x31b2f4||!_0x15de63||void 0x0===_0x15de63[_0x1219a8])continue;
_0x29ebd7=!0x0;

}_0x445896[_0x1219a8]=_0x15de63&&_0x15de63[_0x1219a8]||_0xea5de1['style'](_0x387487,_0x1219a8);

}if(_0x58656a=!_0xea5de1['isEmptyObject'](_0xab4c6f),_0x58656a||!_0xea5de1['isEmptyObject'](_0x445896))for(_0x1219a8 in(_0x7f7a1b&&0x1===_0x387487['nodeType']&&(_0x48a256['overflow']=[_0x2adcb4['overflow'],_0x2adcb4['overflowX'],_0x2adcb4['overflowY']],_0x16d5ab=_0x15de63&&_0x15de63['display'],null==_0x16d5ab&&(_0x16d5ab=_0x389f31['get'](_0x387487,'display')),_0x159299=_0xea5de1['css'](_0x387487,'display'),'none'===_0x159299&&(_0x16d5ab?_0x159299=_0x16d5ab:(_0x2daa48([_0x387487],!0x0),_0x16d5ab=_0x387487['style']['display']||_0x16d5ab,_0x159299=_0xea5de1['css'](_0x387487,'display'),_0x2daa48([_0x387487]))),('inline'===_0x159299||'inline-block'===_0x159299&&null!=_0x16d5ab)&&'none'===_0xea5de1['css'](_0x387487,'float')&&(_0x58656a||(_0x250c28['done'](function(){
_0x2adcb4['display']=_0x16d5ab;

}),null==_0x16d5ab&&(_0x159299=_0x2adcb4['display'],_0x16d5ab='none'===_0x159299?'':_0x159299)),_0x2adcb4['display']='inline-block')),_0x48a256['overflow']&&(_0x2adcb4['overflow']='hidden',_0x250c28['always'](function(){
_0x2adcb4['overflow']=_0x48a256['overflow'][0x0];
_0x2adcb4['overflowX']=_0x48a256['overflow'][0x1];
_0x2adcb4['overflowY']=_0x48a256['overflow'][0x2];

})),_0x58656a=!0x1,_0x445896))_0x58656a||(_0x15de63?'hidden'in _0x15de63&&(_0x29ebd7=_0x15de63['hidden']):_0x15de63=_0x389f31['access'](_0x387487,'fxshow',{
'display':_0x16d5ab
}),_0x3446de&&(_0x15de63['hidden']=!_0x29ebd7),_0x29ebd7&&_0x2daa48([_0x387487],!0x0),_0x250c28['done'](function(){
_0x29ebd7||_0x2daa48([_0x387487]);
_0x389f31['remove'](_0x387487,'fxshow');
for(_0x1219a8 in _0x445896)_0xea5de1['style'](_0x387487,_0x1219a8,_0x445896[_0x1219a8]);

})),_0x58656a=_0x19a6e9(_0x29ebd7?_0x15de63[_0x1219a8]:0x0,_0x1219a8,_0x250c28),_0x1219a8 in _0x15de63||(_0x15de63[_0x1219a8]=_0x58656a['start'],_0x29ebd7&&(_0x58656a['end']=_0x58656a['start'],_0x58656a['start']=0x0));

}],'prefilter':function(_0x301e3f,_0x3706e1){
_0x3706e1?_0x54bf0f['prefilters']['unshift'](_0x301e3f):_0x54bf0f['prefilters']['push'](_0x301e3f);

}
});
_0xea5de1['speed']=function(_0x209e0a,_0x1719f0,_0x2e7bf8){
var _0x45e76a=_0x209e0a&&'object'==typeof _0x209e0a?_0xea5de1['extend']({

},_0x209e0a):{
'complete':_0x2e7bf8||!_0x2e7bf8&&_0x1719f0||_0xea5de1['isFunction'](_0x209e0a)&&_0x209e0a,'duration':_0x209e0a,'easing':_0x2e7bf8&&_0x1719f0||_0x1719f0&&!_0xea5de1['isFunction'](_0x1719f0)&&_0x1719f0
};
return _0xea5de1['fx']['off']?_0x45e76a['duration']=0x0:'number'!=typeof _0x45e76a['duration']&&(_0x45e76a['duration']in _0xea5de1['fx']['speeds']?_0x45e76a['duration']=_0xea5de1['fx']['speeds'][_0x45e76a['duration']]:_0x45e76a['duration']=_0xea5de1['fx']['speeds']['_default']),null!=_0x45e76a['queue']&&!0x0!==_0x45e76a['queue']||(_0x45e76a['queue']='fx'),_0x45e76a['old']=_0x45e76a['complete'],_0x45e76a['complete']=function(){
_0xea5de1['isFunction'](_0x45e76a['old'])&&_0x45e76a['old']['call'](this);
_0x45e76a['queue']&&_0xea5de1['dequeue'](this,_0x45e76a['queue']);

},_0x45e76a;

};
_0xea5de1['fn']['extend']({
'fadeTo':function(_0x53e73c,_0x38fdf3,_0x5747b5,_0x2eb169){
return this['filter'](_0x539642)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x38fdf3
},_0x53e73c,_0x5747b5,_0x2eb169);

},'animate':function(_0x5061ae,_0x32b1f0,_0x4570fd,_0x31c569){
var _0x2f7052=_0xea5de1['isEmptyObject'](_0x5061ae),_0x3ddd98=_0xea5de1['speed'](_0x32b1f0,_0x4570fd,_0x31c569);
_0x32b1f0=function(){
var _0x265159=_0x54bf0f(this,_0xea5de1['extend']({

},_0x5061ae),_0x3ddd98);
(_0x2f7052||_0x389f31['get'](this,'finish'))&&_0x265159['stop'](!0x0);

};
return _0x32b1f0['finish']=_0x32b1f0,_0x2f7052||!0x1===_0x3ddd98['queue']?this['each'](_0x32b1f0):this['queue'](_0x3ddd98['queue'],_0x32b1f0);

},'stop':function(_0x23a7bb,_0x29d85b,_0x3bf63c){
var _0x3c7cc6=function(_0x249fee){
var _0x2f6129=_0x249fee['stop'];
delete _0x249fee['stop'];
_0x2f6129(_0x3bf63c);

};
return'string'!=typeof _0x23a7bb&&(_0x3bf63c=_0x29d85b,_0x29d85b=_0x23a7bb,_0x23a7bb=void 0x0),_0x29d85b&&!0x1!==_0x23a7bb&&this['queue'](_0x23a7bb||'fx',[]),this['each'](function(){
var _0x1d67b0=!0x0,_0x1fe39b=null!=_0x23a7bb&&_0x23a7bb+'queueHooks',_0x257db0=_0xea5de1['timers'],_0x30a0cb=_0x389f31['get'](this);
if(_0x1fe39b)_0x30a0cb[_0x1fe39b]&&_0x30a0cb[_0x1fe39b]['stop']&&_0x3c7cc6(_0x30a0cb[_0x1fe39b]);
else for(_0x1fe39b in _0x30a0cb)_0x30a0cb[_0x1fe39b]&&_0x30a0cb[_0x1fe39b]['stop']&&_0x4efbc5['test'](_0x1fe39b)&&_0x3c7cc6(_0x30a0cb[_0x1fe39b]);
for(_0x1fe39b=_0x257db0['length'];
_0x1fe39b--;
)_0x257db0[_0x1fe39b]['elem']!==this||null!=_0x23a7bb&&_0x257db0[_0x1fe39b]['queue']!==_0x23a7bb||(_0x257db0[_0x1fe39b]['anim']['stop'](_0x3bf63c),_0x1d67b0=!0x1,_0x257db0['splice'](_0x1fe39b,0x1));
!_0x1d67b0&&_0x3bf63c||_0xea5de1['dequeue'](this,_0x23a7bb);

});

},'finish':function(_0x4df5fd){
return!0x1!==_0x4df5fd&&(_0x4df5fd=_0x4df5fd||'fx'),this['each'](function(){
var _0x56b009,_0x2e0803=_0x389f31['get'](this),_0xaeffa=_0x2e0803[_0x4df5fd+'queue'];
_0x56b009=_0x2e0803[_0x4df5fd+'queueHooks'];
var _0x1349e2=_0xea5de1['timers'],_0x5737df=_0xaeffa?_0xaeffa['length']:0x0;
_0x2e0803['finish']=!0x0;
_0xea5de1['queue'](this,_0x4df5fd,[]);
_0x56b009&&_0x56b009['stop']&&_0x56b009['stop']['call'](this,!0x0);
for(_0x56b009=_0x1349e2['length'];
_0x56b009--;
)_0x1349e2[_0x56b009]['elem']===this&&_0x1349e2[_0x56b009]['queue']===_0x4df5fd&&(_0x1349e2[_0x56b009]['anim']['stop'](!0x0),_0x1349e2['splice'](_0x56b009,0x1));
for(_0x56b009=0x0;
_0x56b009<_0x5737df;
_0x56b009++)_0xaeffa[_0x56b009]&&_0xaeffa[_0x56b009]['finish']&&_0xaeffa[_0x56b009]['finish']['call'](this);
delete _0x2e0803['finish'];

});

}
});
_0xea5de1['each'](['toggle','show','hide'],function(_0x55b818,_0x9fe03d){
var _0x3119c4=_0xea5de1['fn'][_0x9fe03d];
_0xea5de1['fn'][_0x9fe03d]=function(_0x4cf340,_0x5b6fc7,_0x33f182){
return null==_0x4cf340||'boolean'==typeof _0x4cf340?_0x3119c4['apply'](this,arguments):this['animate'](_0x133d73(_0x9fe03d,!0x0),_0x4cf340,_0x5b6fc7,_0x33f182);

};

});
_0xea5de1['each']({
'slideDown':_0x133d73('show'),'slideUp':_0x133d73('hide'),'slideToggle':_0x133d73('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x57112a,_0x41c6ac){
_0xea5de1['fn'][_0x57112a]=function(_0x828cfc,_0x59af62,_0x49dbdd){
return this['animate'](_0x41c6ac,_0x828cfc,_0x59af62,_0x49dbdd);

};

});
_0xea5de1['timers']=[];
_0xea5de1['fx']['tick']=function(){
var _0x27d0ca,_0x3caab6=0x0,_0x2de68f=_0xea5de1['timers'];
for(_0x340b41=_0xea5de1['now']();
_0x3caab6<_0x2de68f['length'];
_0x3caab6++)_0x27d0ca=_0x2de68f[_0x3caab6],_0x27d0ca()||_0x2de68f[_0x3caab6]!==_0x27d0ca||_0x2de68f['splice'](_0x3caab6--,0x1);
_0x2de68f['length']||_0xea5de1['fx']['stop']();
_0x340b41=void 0x0;

};
_0xea5de1['fx']['timer']=function(_0xbc3fe8){
_0xea5de1['timers']['push'](_0xbc3fe8);
_0xea5de1['fx']['start']();

};
_0xea5de1['fx']['interval']=0xd;
_0xea5de1['fx']['start']=function(){
_0xae5479||(_0xae5479=!0x0,_0x47f65c());

};
_0xea5de1['fx']['stop']=function(){
_0xae5479=null;

};
_0xea5de1['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0xea5de1['fn']['delay']=function(_0x398c0f,_0x1a374b){
return _0x398c0f=_0xea5de1['fx']?_0xea5de1['fx']['speeds'][_0x398c0f]||_0x398c0f:_0x398c0f,_0x1a374b=_0x1a374b||'fx',this['queue'](_0x1a374b,function(_0x48ee6e,_0x41a631){
var _0x43f85e=_0x7624b7['setTimeout'](_0x48ee6e,_0x398c0f);
_0x41a631['stop']=function(){
_0x7624b7['clearTimeout'](_0x43f85e);

};

});

};
var _0x3d2753=_0x1b5403['createElement']('input'),_0x28a143=_0x1b5403['createElement']('select')['appendChild'](_0x1b5403['createElement']('option'));
_0x3d2753['type']='checkbox';
_0x518cf9['checkOn']=''!==_0x3d2753['value'];
_0x518cf9['optSelected']=_0x28a143['selected'];
_0x3d2753=_0x1b5403['createElement']('input');
_0x3d2753['value']='t';
_0x3d2753['type']='radio';
_0x518cf9['radioValue']='t'===_0x3d2753['value'];
var _0x4dfdf0,_0x1521c7=_0xea5de1['expr']['attrHandle'];
_0xea5de1['fn']['extend']({
'attr':function(_0x262f27,_0x4a8b50){
return _0x3c2791(this,_0xea5de1['attr'],_0x262f27,_0x4a8b50,0x1<arguments['length']);

},'removeAttr':function(_0x4bf545){
return this['each'](function(){
_0xea5de1['removeAttr'](this,_0x4bf545);

});

}
});
_0xea5de1['extend']({
'attr':function(_0x547e06,_0x3de7d9,_0x113b49){
var _0x37708f,_0x1da46f,_0x2fadf4=_0x547e06['nodeType'];
if(0x3!==_0x2fadf4&&0x8!==_0x2fadf4&&0x2!==_0x2fadf4)return'undefined'==typeof _0x547e06['getAttribute']?_0xea5de1['prop'](_0x547e06,_0x3de7d9,_0x113b49):(0x1===_0x2fadf4&&_0xea5de1['isXMLDoc'](_0x547e06)||(_0x1da46f=_0xea5de1['attrHooks'][_0x3de7d9['toLowerCase']()]||(_0xea5de1['expr']['match']['bool']['test'](_0x3de7d9)?_0x4dfdf0:void 0x0)),void 0x0!==_0x113b49?null===_0x113b49?void _0xea5de1['removeAttr'](_0x547e06,_0x3de7d9):_0x1da46f&&'set'in _0x1da46f&&void 0x0!==(_0x37708f=_0x1da46f['set'](_0x547e06,_0x113b49,_0x3de7d9))?_0x37708f:(_0x547e06['setAttribute'](_0x3de7d9,_0x113b49+''),_0x113b49):_0x1da46f&&'get'in _0x1da46f&&null!==(_0x37708f=_0x1da46f['get'](_0x547e06,_0x3de7d9))?_0x37708f:(_0x37708f=_0xea5de1['find']['attr'](_0x547e06,_0x3de7d9),null==_0x37708f?void 0x0:_0x37708f));

},'attrHooks':{
'type':{
'set':function(_0x301074,_0x42c499){
if(!_0x518cf9['radioValue']&&'radio'===_0x42c499&&_0x2d40a3(_0x301074,'input')){
var _0x3b2c9b=_0x301074['value'];
return _0x301074['setAttribute']('type',_0x42c499),_0x3b2c9b&&(_0x301074['value']=_0x3b2c9b),_0x42c499;

}
}
}
},'removeAttr':function(_0xc654b3,_0x491cd3){
var _0x1c7df0,_0x246586=0x0,_0x257a96=_0x491cd3&&_0x491cd3['match'](_0x42a239);
if(_0x257a96&&0x1===_0xc654b3['nodeType'])for(;
_0x1c7df0=_0x257a96[_0x246586++];
)_0xc654b3['removeAttribute'](_0x1c7df0);

}
});
_0x4dfdf0={
'set':function(_0x2d4948,_0x2e185a,_0x4f0178){
return!0x1===_0x2e185a?_0xea5de1['removeAttr'](_0x2d4948,_0x4f0178):_0x2d4948['setAttribute'](_0x4f0178,_0x4f0178),_0x4f0178;

}
};
_0xea5de1['each'](_0xea5de1['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x2fa9a9,_0x317020){
var _0x484916=_0x1521c7[_0x317020]||_0xea5de1['find']['attr'];
_0x1521c7[_0x317020]=function(_0x134e91,_0x4cf003,_0x4b67bf){
var _0x7ec320,_0x33ba16,_0x41c5c6=_0x4cf003['toLowerCase']();
return _0x4b67bf||(_0x33ba16=_0x1521c7[_0x41c5c6],_0x1521c7[_0x41c5c6]=_0x7ec320,_0x7ec320=null!=_0x484916(_0x134e91,_0x4cf003,_0x4b67bf)?_0x41c5c6:null,_0x1521c7[_0x41c5c6]=_0x33ba16),_0x7ec320;

};

});
var _0x49b012=/^(?:input|select|textarea|button)$/i,_0x158104=/^(?:a|area)$/i;
_0xea5de1['fn']['extend']({
'prop':function(_0x371f1a,_0x2304b7){
return _0x3c2791(this,_0xea5de1['prop'],_0x371f1a,_0x2304b7,0x1<arguments['length']);

},'removeProp':function(_0x2d7cfc){
return this['each'](function(){
delete this[_0xea5de1['propFix'][_0x2d7cfc]||_0x2d7cfc];

});

}
});
_0xea5de1['extend']({
'prop':function(_0x2ba253,_0x47b9ed,_0x512a9b){
var _0x3fbf5b,_0x52e24c,_0xa722a0=_0x2ba253['nodeType'];
if(0x3!==_0xa722a0&&0x8!==_0xa722a0&&0x2!==_0xa722a0)return 0x1===_0xa722a0&&_0xea5de1['isXMLDoc'](_0x2ba253)||(_0x47b9ed=_0xea5de1['propFix'][_0x47b9ed]||_0x47b9ed,_0x52e24c=_0xea5de1['propHooks'][_0x47b9ed]),void 0x0!==_0x512a9b?_0x52e24c&&'set'in _0x52e24c&&void 0x0!==(_0x3fbf5b=_0x52e24c['set'](_0x2ba253,_0x512a9b,_0x47b9ed))?_0x3fbf5b:_0x2ba253[_0x47b9ed]=_0x512a9b:_0x52e24c&&'get'in _0x52e24c&&null!==(_0x3fbf5b=_0x52e24c['get'](_0x2ba253,_0x47b9ed))?_0x3fbf5b:_0x2ba253[_0x47b9ed];

},'propHooks':{
'tabIndex':{
'get':function(_0x188ed0){
var _0x5d24f6=_0xea5de1['find']['attr'](_0x188ed0,'tabindex');
return _0x5d24f6?parseInt(_0x5d24f6,0xa):_0x49b012['test'](_0x188ed0['nodeName'])||_0x158104['test'](_0x188ed0['nodeName'])&&_0x188ed0['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x518cf9['optSelected']||(_0xea5de1['propHooks']['selected']={
'get':function(_0x312a8c){
_0x312a8c=_0x312a8c['parentNode'];
return _0x312a8c&&_0x312a8c['parentNode']&&_0x312a8c['parentNode']['selectedIndex'],null;

},'set':function(_0x2cdc80){
_0x2cdc80=_0x2cdc80['parentNode'];
_0x2cdc80&&(_0x2cdc80['selectedIndex'],_0x2cdc80['parentNode']&&_0x2cdc80['parentNode']['selectedIndex']);

}
});
_0xea5de1['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0xea5de1['propFix'][this['toLowerCase']()]=this;

});
_0xea5de1['fn']['extend']({
'addClass':function(_0x2b77c9){
var _0x303a8e,_0x467ed4,_0x18f8f7,_0x57135e,_0x426261,_0x315a17,_0x2e2571=0x0;
if(_0xea5de1['isFunction'](_0x2b77c9))return this['each'](function(_0x1a88b3){
_0xea5de1(this)['addClass'](_0x2b77c9['call'](this,_0x1a88b3,_0xbfb084(this)));

});
if('string'==typeof _0x2b77c9&&_0x2b77c9)for(_0x303a8e=_0x2b77c9['match'](_0x42a239)||[];
_0x467ed4=this[_0x2e2571++];
)if(_0x57135e=_0xbfb084(_0x467ed4),_0x18f8f7=0x1===_0x467ed4['nodeType']&&'\x20'+_0xdf47a1(_0x57135e)+'\x20'){
for(_0x315a17=0x0;
_0x426261=_0x303a8e[_0x315a17++];
)0x0>_0x18f8f7['indexOf']('\x20'+_0x426261+'\x20')&&(_0x18f8f7+=_0x426261+'\x20');
_0x18f8f7=_0xdf47a1(_0x18f8f7);
_0x57135e!==_0x18f8f7&&_0x467ed4['setAttribute']('class',_0x18f8f7);

}return this;

},'removeClass':function(_0x3d409f){
var _0x2b5947,_0x4be057,_0x1e8914,_0x7c8159,_0x1b0c0b,_0x2264f8,_0x1ea17d=0x0;
if(_0xea5de1['isFunction'](_0x3d409f))return this['each'](function(_0x5da650){
_0xea5de1(this)['removeClass'](_0x3d409f['call'](this,_0x5da650,_0xbfb084(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x3d409f&&_0x3d409f)for(_0x2b5947=_0x3d409f['match'](_0x42a239)||[];
_0x4be057=this[_0x1ea17d++];
)if(_0x7c8159=_0xbfb084(_0x4be057),_0x1e8914=0x1===_0x4be057['nodeType']&&'\x20'+_0xdf47a1(_0x7c8159)+'\x20'){
for(_0x2264f8=0x0;
_0x1b0c0b=_0x2b5947[_0x2264f8++];
)for(;
-0x1<_0x1e8914['indexOf']('\x20'+_0x1b0c0b+'\x20');
)_0x1e8914=_0x1e8914['replace']('\x20'+_0x1b0c0b+'\x20','\x20');
_0x1e8914=_0xdf47a1(_0x1e8914);
_0x7c8159!==_0x1e8914&&_0x4be057['setAttribute']('class',_0x1e8914);

}return this;

},'toggleClass':function(_0x37d898,_0x3a91ae){
var _0x2e1af9=typeof _0x37d898;
return'boolean'==typeof _0x3a91ae&&'string'===_0x2e1af9?_0x3a91ae?this['addClass'](_0x37d898):this['removeClass'](_0x37d898):_0xea5de1['isFunction'](_0x37d898)?this['each'](function(_0x161625){
_0xea5de1(this)['toggleClass'](_0x37d898['call'](this,_0x161625,_0xbfb084(this),_0x3a91ae),_0x3a91ae);

}):this['each'](function(){
var _0x19568f,_0x16d478,_0x437bd3,_0x93daf6;
if('string'===_0x2e1af9){
_0x16d478=0x0;
_0x437bd3=_0xea5de1(this);
for(_0x93daf6=_0x37d898['match'](_0x42a239)||[];
_0x19568f=_0x93daf6[_0x16d478++];
)_0x437bd3['hasClass'](_0x19568f)?_0x437bd3['removeClass'](_0x19568f):_0x437bd3['addClass'](_0x19568f);

}else void 0x0!==_0x37d898&&'boolean'!==_0x2e1af9||(_0x19568f=_0xbfb084(this),_0x19568f&&_0x389f31['set'](this,'__className__',_0x19568f),this['setAttribute']&&this['setAttribute']('class',_0x19568f||!0x1===_0x37d898?'':_0x389f31['get'](this,'__className__')||''));

});

},'hasClass':function(_0x2df200){
var _0x5a5ec6,_0x356ded=0x0;
for(_0x2df200='\x20'+_0x2df200+'\x20';
_0x5a5ec6=this[_0x356ded++];
)if(0x1===_0x5a5ec6['nodeType']&&-0x1<('\x20'+_0xdf47a1(_0xbfb084(_0x5a5ec6))+'\x20')['indexOf'](_0x2df200))return!0x0;
return!0x1;

}
});
var _0x298c25=/\r/g;
_0xea5de1['fn']['extend']({
'val':function(_0x132fde){
var _0x47a579,_0x4557c8,_0x37fbf1,_0x4784b1=this[0x0];
if(arguments['length'])return _0x37fbf1=_0xea5de1['isFunction'](_0x132fde),this['each'](function(_0x566d20){
var _0xb68102;
0x1===this['nodeType']&&(_0xb68102=_0x37fbf1?_0x132fde['call'](this,_0x566d20,_0xea5de1(this)['val']()):_0x132fde,null==_0xb68102?_0xb68102='':'number'==typeof _0xb68102?_0xb68102+='':Array['isArray'](_0xb68102)&&(_0xb68102=_0xea5de1['map'](_0xb68102,function(_0x2eb686){
return null==_0x2eb686?'':_0x2eb686+'';

})),_0x47a579=_0xea5de1['valHooks'][this['type']]||_0xea5de1['valHooks'][this['nodeName']['toLowerCase']()],_0x47a579&&'set'in _0x47a579&&void 0x0!==_0x47a579['set'](this,_0xb68102,'value')||(this['value']=_0xb68102));

});
if(_0x4784b1)return _0x47a579=_0xea5de1['valHooks'][_0x4784b1['type']]||_0xea5de1['valHooks'][_0x4784b1['nodeName']['toLowerCase']()],_0x47a579&&'get'in _0x47a579&&void 0x0!==(_0x4557c8=_0x47a579['get'](_0x4784b1,'value'))?_0x4557c8:(_0x4557c8=_0x4784b1['value'],'string'==typeof _0x4557c8?_0x4557c8['replace'](_0x298c25,''):null==_0x4557c8?'':_0x4557c8);

}
});
_0xea5de1['extend']({
'valHooks':{
'option':{
'get':function(_0x54309e){
var _0x2a476c=_0xea5de1['find']['attr'](_0x54309e,'value');
return null!=_0x2a476c?_0x2a476c:_0xdf47a1(_0xea5de1['text'](_0x54309e));

}
},'select':{
'get':function(_0x47f413){
var _0x11c49f,_0x2a0778,_0x46d47a=_0x47f413['options'],_0x32029d=_0x47f413['selectedIndex'],_0x100de9='select-one'===_0x47f413['type'],_0x5d4cf5=_0x100de9?null:[],_0x24b423=_0x100de9?_0x32029d+0x1:_0x46d47a['length'];
for(_0x2a0778=0x0>_0x32029d?_0x24b423:_0x100de9?_0x32029d:0x0;
_0x2a0778<_0x24b423;
_0x2a0778++)if(_0x11c49f=_0x46d47a[_0x2a0778],(_0x11c49f['selected']||_0x2a0778===_0x32029d)&&!_0x11c49f['disabled']&&(!_0x11c49f['parentNode']['disabled']||!_0x2d40a3(_0x11c49f['parentNode'],'optgroup'))){
if(_0x47f413=_0xea5de1(_0x11c49f)['val'](),_0x100de9)return _0x47f413;
_0x5d4cf5['push'](_0x47f413);

}return _0x5d4cf5;

},'set':function(_0x3b9b2b,_0x5729ee){
for(var _0x452e2e,_0x515504,_0x161627=_0x3b9b2b['options'],_0x9c6bd7=_0xea5de1['makeArray'](_0x5729ee),_0x15493e=_0x161627['length'];
_0x15493e--;
)_0x515504=_0x161627[_0x15493e],(_0x515504['selected']=-0x1<_0xea5de1['inArray'](_0xea5de1['valHooks']['option']['get'](_0x515504),_0x9c6bd7))&&(_0x452e2e=!0x0);
return _0x452e2e||(_0x3b9b2b['selectedIndex']=-0x1),_0x9c6bd7;

}
}
}
});
_0xea5de1['each'](['radio','checkbox'],function(){
_0xea5de1['valHooks'][this]={
'set':function(_0x1f82f0,_0x47b969){
if(Array['isArray'](_0x47b969))return _0x1f82f0['checked']=-0x1<_0xea5de1['inArray'](_0xea5de1(_0x1f82f0)['val'](),_0x47b969);

}
};
_0x518cf9['checkOn']||(_0xea5de1['valHooks'][this]['get']=function(_0x1a78cb){
return null===_0x1a78cb['getAttribute']('value')?'on':_0x1a78cb['value'];

});

});
var _0x692b90=/^(?:focusinfocus|focusoutblur)$/;
_0xea5de1['extend'](_0xea5de1['event'],{
'trigger':function(_0x59e604,_0x2000ce,_0x28e175,_0x2eb28b){
var _0x217053,_0x4198f9,_0x5d87a9,_0x181d54,_0x2e92f8,_0x1dffd2,_0x3a75fa,_0x3f5551=[_0x28e175||_0x1b5403],_0xb420d4=_0x1a8c9f['call'](_0x59e604,'type')?_0x59e604['type']:_0x59e604;
_0x217053=_0x1a8c9f['call'](_0x59e604,'namespace')?_0x59e604['namespace']['split']('.'):[];
if(_0x4198f9=_0x5d87a9=_0x28e175=_0x28e175||_0x1b5403,0x3!==_0x28e175['nodeType']&&0x8!==_0x28e175['nodeType']&&!_0x692b90['test'](_0xb420d4+_0xea5de1['event']['triggered'])&&(-0x1<_0xb420d4['indexOf']('.')&&(_0x217053=_0xb420d4['split']('.'),_0xb420d4=_0x217053['shift'](),_0x217053['sort']()),_0x2e92f8=0x0>_0xb420d4['indexOf'](':')&&'on'+_0xb420d4,_0x59e604=_0x59e604[_0xea5de1['expando']]?_0x59e604:new _0xea5de1['Event'](_0xb420d4,'object'==typeof _0x59e604&&_0x59e604),_0x59e604['isTrigger']=_0x2eb28b?0x2:0x3,_0x59e604['namespace']=_0x217053['join']('.'),_0x59e604['rnamespace']=_0x59e604['namespace']?RegExp('(^|\x5c.)'+_0x217053['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x59e604['result']=void 0x0,_0x59e604['target']||(_0x59e604['target']=_0x28e175),_0x2000ce=null==_0x2000ce?[_0x59e604]:_0xea5de1['makeArray'](_0x2000ce,[_0x59e604]),_0x3a75fa=_0xea5de1['event']['special'][_0xb420d4]||{

},_0x2eb28b||!_0x3a75fa['trigger']||!0x1!==_0x3a75fa['trigger']['apply'](_0x28e175,_0x2000ce))){
if(!_0x2eb28b&&!_0x3a75fa['noBubble']&&!_0xea5de1['isWindow'](_0x28e175)){
_0x181d54=_0x3a75fa['delegateType']||_0xb420d4;
for(_0x692b90['test'](_0x181d54+_0xb420d4)||(_0x4198f9=_0x4198f9['parentNode']);
_0x4198f9;
_0x4198f9=_0x4198f9['parentNode'])_0x3f5551['push'](_0x4198f9),_0x5d87a9=_0x4198f9;
_0x5d87a9===(_0x28e175['ownerDocument']||_0x1b5403)&&_0x3f5551['push'](_0x5d87a9['defaultView']||_0x5d87a9['parentWindow']||_0x7624b7);

}for(_0x217053=0x0;
(_0x4198f9=_0x3f5551[_0x217053++])&&!_0x59e604['isPropagationStopped']();
)_0x59e604['type']=0x1<_0x217053?_0x181d54:_0x3a75fa['bindType']||_0xb420d4,(_0x1dffd2=(_0x389f31['get'](_0x4198f9,'events')||{

})[_0x59e604['type']]&&_0x389f31['get'](_0x4198f9,'handle'))&&_0x1dffd2['apply'](_0x4198f9,_0x2000ce),(_0x1dffd2=_0x2e92f8&&_0x4198f9[_0x2e92f8])&&_0x1dffd2['apply']&&_0x31d6be(_0x4198f9)&&(_0x59e604['result']=_0x1dffd2['apply'](_0x4198f9,_0x2000ce),!0x1===_0x59e604['result']&&_0x59e604['preventDefault']());
return _0x59e604['type']=_0xb420d4,_0x2eb28b||_0x59e604['isDefaultPrevented']()||_0x3a75fa['_default']&&!0x1!==_0x3a75fa['_default']['apply'](_0x3f5551['pop'](),_0x2000ce)||!_0x31d6be(_0x28e175)||_0x2e92f8&&_0xea5de1['isFunction'](_0x28e175[_0xb420d4])&&!_0xea5de1['isWindow'](_0x28e175)&&(_0x5d87a9=_0x28e175[_0x2e92f8],_0x5d87a9&&(_0x28e175[_0x2e92f8]=null),_0xea5de1['event']['triggered']=_0xb420d4,_0x28e175[_0xb420d4](),_0xea5de1['event']['triggered']=void 0x0,_0x5d87a9&&(_0x28e175[_0x2e92f8]=_0x5d87a9)),_0x59e604['result'];

}
},'simulate':function(_0x83de72,_0x511f2c,_0x2d2769){
_0x83de72=_0xea5de1['extend'](new _0xea5de1['Event'](),_0x2d2769,{
'type':_0x83de72,'isSimulated':!0x0
});
_0xea5de1['event']['trigger'](_0x83de72,null,_0x511f2c);

}
});
_0xea5de1['fn']['extend']({
'trigger':function(_0x423696,_0x18a234){
return this['each'](function(){
_0xea5de1['event']['trigger'](_0x423696,_0x18a234,this);

});

},'triggerHandler':function(_0x3f15da,_0x31b441){
var _0x4d5485=this[0x0];
if(_0x4d5485)return _0xea5de1['event']['trigger'](_0x3f15da,_0x31b441,_0x4d5485,!0x0);

}
});
_0xea5de1['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x1daa01,_0x462cd4){
_0xea5de1['fn'][_0x462cd4]=function(_0x50c7c6,_0xc77e25){
return 0x0<arguments['length']?this['on'](_0x462cd4,null,_0x50c7c6,_0xc77e25):this['trigger'](_0x462cd4);

};

});
_0xea5de1['fn']['extend']({
'hover':function(_0x4efd45,_0x49e5bb){
return this['mouseenter'](_0x4efd45)['mouseleave'](_0x49e5bb||_0x4efd45);

}
});
_0x518cf9['focusin']='onfocusin'in _0x7624b7;
_0x518cf9['focusin']||_0xea5de1['each']({
'focus':'focusin','blur':'focusout'
},function(_0x338b44,_0x68f1cf){
var _0x256c59=function(_0x3b0ec){
_0xea5de1['event']['simulate'](_0x68f1cf,_0x3b0ec['target'],_0xea5de1['event']['fix'](_0x3b0ec));

};
_0xea5de1['event']['special'][_0x68f1cf]={
'setup':function(){
var _0x5808d8=this['ownerDocument']||this,_0x22ab27=_0x389f31['access'](_0x5808d8,_0x68f1cf);
_0x22ab27||_0x5808d8['addEventListener'](_0x338b44,_0x256c59,!0x0);
_0x389f31['access'](_0x5808d8,_0x68f1cf,(_0x22ab27||0x0)+0x1);

},'teardown':function(){
var _0x1773d3=this['ownerDocument']||this,_0x5cc288=_0x389f31['access'](_0x1773d3,_0x68f1cf)-0x1;
_0x5cc288?_0x389f31['access'](_0x1773d3,_0x68f1cf,_0x5cc288):(_0x1773d3['removeEventListener'](_0x338b44,_0x256c59,!0x0),_0x389f31['remove'](_0x1773d3,_0x68f1cf));

}
};

});
var _0x19d2ed=_0x7624b7['location'],_0x2b2f63=_0xea5de1['now'](),_0x1f9e13=/\?/;
_0xea5de1['parseXML']=function(_0x10d020){
var _0x37c859;
if(!_0x10d020||'string'!=typeof _0x10d020)return null;
try{
_0x37c859=new _0x7624b7['DOMParser']()['parseFromString'](_0x10d020,'text/xml');

}catch(_0x5d3457){
_0x37c859=void 0x0;

}return _0x37c859&&!_0x37c859['getElementsByTagName']('parsererror')['length']||_0xea5de1['error']('Invalid\x20XML:\x20'+_0x10d020),_0x37c859;

};
var _0x408f80=/\[\]$/,_0x6e906b=/\r?\n/g,_0x16ad0b=/^(?:submit|button|image|reset|file)$/i,_0x1ec60e=/^(?:input|select|textarea|keygen)/i;
_0xea5de1['param']=function(_0x5da67d,_0x4c22b1){
var _0x297633,_0x343f96=[],_0x3d0354=function(_0x37abe3,_0x7b526b){
var _0x47c753=_0xea5de1['isFunction'](_0x7b526b)?_0x7b526b():_0x7b526b;
_0x343f96[_0x343f96['length']]=encodeURIComponent(_0x37abe3)+'='+encodeURIComponent(null==_0x47c753?'':_0x47c753);

};
if(Array['isArray'](_0x5da67d)||_0x5da67d['jquery']&&!_0xea5de1['isPlainObject'](_0x5da67d))_0xea5de1['each'](_0x5da67d,function(){
_0x3d0354(this['name'],this['value']);

});
else for(_0x297633 in _0x5da67d)_0x9421ee(_0x297633,_0x5da67d[_0x297633],_0x4c22b1,_0x3d0354);
return _0x343f96['join']('&');

};
_0xea5de1['fn']['extend']({
'serialize':function(){
return _0xea5de1['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x557057=_0xea5de1['prop'](this,'elements');
return _0x557057?_0xea5de1['makeArray'](_0x557057):this;

})['filter'](function(){
var _0xdd97e5=this['type'];
return this['name']&&!_0xea5de1(this)['is'](':disabled')&&_0x1ec60e['test'](this['nodeName'])&&!_0x16ad0b['test'](_0xdd97e5)&&(this['checked']||!_0x257ff9['test'](_0xdd97e5));

})['map'](function(_0x18a0b0,_0xc5eefe){
var _0x2f37a9=_0xea5de1(this)['val']();
return null==_0x2f37a9?null:Array['isArray'](_0x2f37a9)?_0xea5de1['map'](_0x2f37a9,function(_0x409242){
return{
'name':_0xc5eefe['name'],'value':_0x409242['replace'](_0x6e906b,'\x0d\x0a')
};

}):{
'name':_0xc5eefe['name'],'value':_0x2f37a9['replace'](_0x6e906b,'\x0d\x0a')
};

})['get']();

}
});
var _0x465020=/%20/g,_0x34f177=/#.*$/,_0x8a169f=/([?&])_=[^&]*/,_0x48f055=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x4fedb6=/^(?:GET|HEAD)$/,_0xc94ffa=/^\/\//,_0x2873cb={

},_0xc8e831={

},_0x93d3b5='*/'['concat']('*'),_0x2ad497=_0x1b5403['createElement']('a');
_0x2ad497['href']=_0x19d2ed['href'];
_0xea5de1['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x19d2ed['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x19d2ed['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x93d3b5,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0xea5de1['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x58e9ff,_0x3a5c0f){
return _0x3a5c0f?_0x2d1390(_0x2d1390(_0x58e9ff,_0xea5de1['ajaxSettings']),_0x3a5c0f):_0x2d1390(_0xea5de1['ajaxSettings'],_0x58e9ff);

},'ajaxPrefilter':_0x971aa1(_0x2873cb),'ajaxTransport':_0x971aa1(_0xc8e831),'ajax':function(_0x47ecd1,_0x4e7014){
function _0x5dafd6(_0x64164a,_0x474b2e,_0x34089d,_0x4756ed){
var _0x18517d,_0x53ad54,_0x2d8164,_0x372013,_0x3192d1=_0x474b2e;
if(!_0x9668a6){
_0x9668a6=!0x0;
_0x3bb94e&&_0x7624b7['clearTimeout'](_0x3bb94e);
_0x15785e=void 0x0;
_0x206ef9=_0x4756ed||'';
_0x17711b['readyState']=0x0<_0x64164a?0x4:0x0;
_0x4756ed=0xc8<=_0x64164a&&0x12c>_0x64164a||0x130===_0x64164a;
if(_0x34089d){
_0x2d8164=_0xc1c43a;
for(var _0x2e3420=_0x17711b,_0x70b821,_0x5385ed,_0x4efc3a,_0x4a7dbf,_0x509f5d=_0x2d8164['contents'],_0x5c28ab=_0x2d8164['dataTypes'];
'*'===_0x5c28ab[0x0];
)_0x5c28ab['shift'](),void 0x0===_0x70b821&&(_0x70b821=_0x2d8164['mimeType']||_0x2e3420['getResponseHeader']('Content-Type'));
if(_0x70b821)for(_0x5385ed in _0x509f5d)if(_0x509f5d[_0x5385ed]&&_0x509f5d[_0x5385ed]['test'](_0x70b821)){
_0x5c28ab['unshift'](_0x5385ed);
break;

}if(_0x5c28ab[0x0]in _0x34089d)_0x4efc3a=_0x5c28ab[0x0];
else{
for(_0x5385ed in _0x34089d){
if(!_0x5c28ab[0x0]||_0x2d8164['converters'][_0x5385ed+'\x20'+_0x5c28ab[0x0]]){
_0x4efc3a=_0x5385ed;
break;

}_0x4a7dbf||(_0x4a7dbf=_0x5385ed);

}_0x4efc3a=_0x4efc3a||_0x4a7dbf;

}_0x2d8164=_0x34089d=_0x4efc3a?(_0x4efc3a!==_0x5c28ab[0x0]&&_0x5c28ab['unshift'](_0x4efc3a),_0x34089d[_0x4efc3a]):void 0x0;

}var _0x403b1a;
_0xbfe0ce:{
_0x34089d=_0xc1c43a;
_0x70b821=_0x2d8164;
_0x5385ed=_0x17711b;
_0x4efc3a=_0x4756ed;
var _0x58a72c,_0x51c27b,_0x295314;
_0x2d8164={

};
_0x2e3420=_0x34089d['dataTypes']['slice']();
if(_0x2e3420[0x1])for(_0x58a72c in _0x34089d['converters'])_0x2d8164[_0x58a72c['toLowerCase']()]=_0x34089d['converters'][_0x58a72c];
for(_0x4a7dbf=_0x2e3420['shift']();
_0x4a7dbf;
)if(_0x34089d['responseFields'][_0x4a7dbf]&&(_0x5385ed[_0x34089d['responseFields'][_0x4a7dbf]]=_0x70b821),!_0x295314&&_0x4efc3a&&_0x34089d['dataFilter']&&(_0x70b821=_0x34089d['dataFilter'](_0x70b821,_0x34089d['dataType'])),_0x295314=_0x4a7dbf,_0x4a7dbf=_0x2e3420['shift']())if('*'===_0x4a7dbf)_0x4a7dbf=_0x295314;
else if('*'!==_0x295314&&_0x295314!==_0x4a7dbf){
if(_0x58a72c=_0x2d8164[_0x295314+'\x20'+_0x4a7dbf]||_0x2d8164['*\x20'+_0x4a7dbf],!_0x58a72c)for(_0x403b1a in _0x2d8164)if(_0x51c27b=_0x403b1a['split']('\x20'),_0x51c27b[0x1]===_0x4a7dbf&&(_0x58a72c=_0x2d8164[_0x295314+'\x20'+_0x51c27b[0x0]]||_0x2d8164['*\x20'+_0x51c27b[0x0]])){
!0x0===_0x58a72c?_0x58a72c=_0x2d8164[_0x403b1a]:!0x0!==_0x2d8164[_0x403b1a]&&(_0x4a7dbf=_0x51c27b[0x0],_0x2e3420['unshift'](_0x51c27b[0x1]));
break;

}if(!0x0!==_0x58a72c)if(_0x58a72c&&_0x34089d['throws'])_0x70b821=_0x58a72c(_0x70b821);
else try{
_0x70b821=_0x58a72c(_0x70b821);

}catch(_0x486f18){
_0x403b1a={
'state':'parsererror','error':_0x58a72c?_0x486f18:'No\x20conversion\x20from\x20'+_0x295314+'\x20to\x20'+_0x4a7dbf
};
break _0xbfe0ce;

}
}_0x403b1a={
'state':'success','data':_0x70b821
};

}_0x2d8164=_0x403b1a;
_0x4756ed?(_0xc1c43a['ifModified']&&(_0x372013=_0x17711b['getResponseHeader']('Last-Modified'),_0x372013&&(_0xea5de1['lastModified'][_0x129742]=_0x372013),_0x372013=_0x17711b['getResponseHeader']('etag'),_0x372013&&(_0xea5de1['etag'][_0x129742]=_0x372013)),0xcc===_0x64164a||'HEAD'===_0xc1c43a['type']?_0x3192d1='nocontent':0x130===_0x64164a?_0x3192d1='notmodified':(_0x3192d1=_0x2d8164['state'],_0x18517d=_0x2d8164['data'],_0x53ad54=_0x2d8164['error'],_0x4756ed=!_0x53ad54)):(_0x53ad54=_0x3192d1,!_0x64164a&&_0x3192d1||(_0x3192d1='error',0x0>_0x64164a&&(_0x64164a=0x0)));
_0x17711b['status']=_0x64164a;
_0x17711b['statusText']=(_0x474b2e||_0x3192d1)+'';
_0x4756ed?_0x2986a4['resolveWith'](_0x238aac,[_0x18517d,_0x3192d1,_0x17711b]):_0x2986a4['rejectWith'](_0x238aac,[_0x17711b,_0x3192d1,_0x53ad54]);
_0x17711b['statusCode'](_0x1d648a);
_0x1d648a=void 0x0;
_0x297907&&_0x3cf074['trigger'](_0x4756ed?'ajaxSuccess':'ajaxError',[_0x17711b,_0xc1c43a,_0x4756ed?_0x18517d:_0x53ad54]);
_0x204f23['fireWith'](_0x238aac,[_0x17711b,_0x3192d1]);
_0x297907&&(_0x3cf074['trigger']('ajaxComplete',[_0x17711b,_0xc1c43a]),--_0xea5de1['active']||_0xea5de1['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x47ecd1&&(_0x4e7014=_0x47ecd1,_0x47ecd1=void 0x0);
_0x4e7014=_0x4e7014||{

};
var _0x15785e,_0x129742,_0x206ef9,_0xc612dd,_0x3bb94e,_0x482e4f,_0x9668a6,_0x297907,_0x38e522,_0x1f0474,_0xc1c43a=_0xea5de1['ajaxSetup']({

},_0x4e7014),_0x238aac=_0xc1c43a['context']||_0xc1c43a,_0x3cf074=_0xc1c43a['context']&&(_0x238aac['nodeType']||_0x238aac['jquery'])?_0xea5de1(_0x238aac):_0xea5de1['event'],_0x2986a4=_0xea5de1['Deferred'](),_0x204f23=_0xea5de1['Callbacks']('once\x20memory'),_0x1d648a=_0xc1c43a['statusCode']||{

},_0x570b1b={

},_0x39c1b7={

},_0x424533='canceled',_0x17711b={
'readyState':0x0,'getResponseHeader':function(_0x5b9aac){
var _0x32e87b;
if(_0x9668a6){
if(!_0xc612dd)for(_0xc612dd={

};
_0x32e87b=_0x48f055['exec'](_0x206ef9);
)_0xc612dd[_0x32e87b[0x1]['toLowerCase']()]=_0x32e87b[0x2];
_0x32e87b=_0xc612dd[_0x5b9aac['toLowerCase']()];

}return null==_0x32e87b?null:_0x32e87b;

},'getAllResponseHeaders':function(){
return _0x9668a6?_0x206ef9:null;

},'setRequestHeader':function(_0x15a7ab,_0x212b7e){
return null==_0x9668a6&&(_0x15a7ab=_0x39c1b7[_0x15a7ab['toLowerCase']()]=_0x39c1b7[_0x15a7ab['toLowerCase']()]||_0x15a7ab,_0x570b1b[_0x15a7ab]=_0x212b7e),this;

},'overrideMimeType':function(_0x4dbe8b){
return null==_0x9668a6&&(_0xc1c43a['mimeType']=_0x4dbe8b),this;

},'statusCode':function(_0x55988c){
var _0x1b1011;
if(_0x55988c)if(_0x9668a6)_0x17711b['always'](_0x55988c[_0x17711b['status']]);
else for(_0x1b1011 in _0x55988c)_0x1d648a[_0x1b1011]=[_0x1d648a[_0x1b1011],_0x55988c[_0x1b1011]];
return this;

},'abort':function(_0x163053){
_0x163053=_0x163053||_0x424533;
return _0x15785e&&_0x15785e['abort'](_0x163053),_0x5dafd6(0x0,_0x163053),this;

}
};
if(_0x2986a4['promise'](_0x17711b),_0xc1c43a['url']=((_0x47ecd1||_0xc1c43a['url']||_0x19d2ed['href'])+'')['replace'](_0xc94ffa,_0x19d2ed['protocol']+'//'),_0xc1c43a['type']=_0x4e7014['method']||_0x4e7014['type']||_0xc1c43a['method']||_0xc1c43a['type'],_0xc1c43a['dataTypes']=(_0xc1c43a['dataType']||'*')['toLowerCase']()['match'](_0x42a239)||[''],null==_0xc1c43a['crossDomain']){
_0x482e4f=_0x1b5403['createElement']('a');
try{
_0x482e4f['href']=_0xc1c43a['url'],_0x482e4f['href']=_0x482e4f['href'],_0xc1c43a['crossDomain']=_0x2ad497['protocol']+'//'+_0x2ad497['host']!=_0x482e4f['protocol']+'//'+_0x482e4f['host'];

}catch(_0x460a77){
_0xc1c43a['crossDomain']=!0x0;

}
}if(_0xc1c43a['data']&&_0xc1c43a['processData']&&'string'!=typeof _0xc1c43a['data']&&(_0xc1c43a['data']=_0xea5de1['param'](_0xc1c43a['data'],_0xc1c43a['traditional'])),_0x57f5f2(_0x2873cb,_0xc1c43a,_0x4e7014,_0x17711b),_0x9668a6)return _0x17711b;
(_0x297907=_0xea5de1['event']&&_0xc1c43a['global'])&&0x0===_0xea5de1['active']++&&_0xea5de1['event']['trigger']('ajaxStart');
_0xc1c43a['type']=_0xc1c43a['type']['toUpperCase']();
_0xc1c43a['hasContent']=!_0x4fedb6['test'](_0xc1c43a['type']);
_0x129742=_0xc1c43a['url']['replace'](_0x34f177,'');
_0xc1c43a['hasContent']?_0xc1c43a['data']&&_0xc1c43a['processData']&&0x0===(_0xc1c43a['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0xc1c43a['data']=_0xc1c43a['data']['replace'](_0x465020,'+')):(_0x1f0474=_0xc1c43a['url']['slice'](_0x129742['length']),_0xc1c43a['data']&&(_0x129742+=(_0x1f9e13['test'](_0x129742)?'&':'?')+_0xc1c43a['data'],delete _0xc1c43a['data']),!0x1===_0xc1c43a['cache']&&(_0x129742=_0x129742['replace'](_0x8a169f,'$1'),_0x1f0474=(_0x1f9e13['test'](_0x129742)?'&':'?')+'_='+_0x2b2f63++ +_0x1f0474),_0xc1c43a['url']=_0x129742+_0x1f0474);
_0xc1c43a['ifModified']&&(_0xea5de1['lastModified'][_0x129742]&&_0x17711b['setRequestHeader']('If-Modified-Since',_0xea5de1['lastModified'][_0x129742]),_0xea5de1['etag'][_0x129742]&&_0x17711b['setRequestHeader']('If-None-Match',_0xea5de1['etag'][_0x129742]));
(_0xc1c43a['data']&&_0xc1c43a['hasContent']&&!0x1!==_0xc1c43a['contentType']||_0x4e7014['contentType'])&&_0x17711b['setRequestHeader']('Content-Type',_0xc1c43a['contentType']);
_0x17711b['setRequestHeader']('Accept',_0xc1c43a['dataTypes'][0x0]&&_0xc1c43a['accepts'][_0xc1c43a['dataTypes'][0x0]]?_0xc1c43a['accepts'][_0xc1c43a['dataTypes'][0x0]]+('*'!==_0xc1c43a['dataTypes'][0x0]?',\x20'+_0x93d3b5+';
\x20q=0.01':''):_0xc1c43a['accepts']['*']);
for(_0x38e522 in _0xc1c43a['headers'])_0x17711b['setRequestHeader'](_0x38e522,_0xc1c43a['headers'][_0x38e522]);
if(_0xc1c43a['beforeSend']&&(!0x1===_0xc1c43a['beforeSend']['call'](_0x238aac,_0x17711b,_0xc1c43a)||_0x9668a6))return _0x17711b['abort']();
if(_0x424533='abort',_0x204f23['add'](_0xc1c43a['complete']),_0x17711b['done'](_0xc1c43a['success']),_0x17711b['fail'](_0xc1c43a['error']),_0x15785e=_0x57f5f2(_0xc8e831,_0xc1c43a,_0x4e7014,_0x17711b)){
if(_0x17711b['readyState']=0x1,_0x297907&&_0x3cf074['trigger']('ajaxSend',[_0x17711b,_0xc1c43a]),_0x9668a6)return _0x17711b;
_0xc1c43a['async']&&0x0<_0xc1c43a['timeout']&&(_0x3bb94e=_0x7624b7['setTimeout'](function(){
_0x17711b['abort']('timeout');

},_0xc1c43a['timeout']));
try{
_0x9668a6=!0x1,_0x15785e['send'](_0x570b1b,_0x5dafd6);

}catch(_0x1cb778){
if(_0x9668a6)throw _0x1cb778;
_0x5dafd6(-0x1,_0x1cb778);

}
}else _0x5dafd6(-0x1,'No\x20Transport');
return _0x17711b;

},'getJSON':function(_0x318a4d,_0x44875c,_0x25add9){
return _0xea5de1['get'](_0x318a4d,_0x44875c,_0x25add9,'json');

},'getScript':function(_0x129bcd,_0x1048a8){
return _0xea5de1['get'](_0x129bcd,void 0x0,_0x1048a8,'script');

}
});
_0xea5de1['each'](['get','post'],function(_0x425250,_0x5e5d81){
_0xea5de1[_0x5e5d81]=function(_0x8af0b4,_0x43d7fd,_0xa1f30e,_0x1597dc){
return _0xea5de1['isFunction'](_0x43d7fd)&&(_0x1597dc=_0x1597dc||_0xa1f30e,_0xa1f30e=_0x43d7fd,_0x43d7fd=void 0x0),_0xea5de1['ajax'](_0xea5de1['extend']({
'url':_0x8af0b4,'type':_0x5e5d81,'dataType':_0x1597dc,'data':_0x43d7fd,'success':_0xa1f30e
},_0xea5de1['isPlainObject'](_0x8af0b4)&&_0x8af0b4));

};

});
_0xea5de1['_evalUrl']=function(_0x58e645){
return _0xea5de1['ajax']({
'url':_0x58e645,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0xea5de1['fn']['extend']({
'wrapAll':function(_0x221690){
var _0xabca2f;
return this[0x0]&&(_0xea5de1['isFunction'](_0x221690)&&(_0x221690=_0x221690['call'](this[0x0])),_0xabca2f=_0xea5de1(_0x221690,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0xabca2f['insertBefore'](this[0x0]),_0xabca2f['map'](function(){
for(var _0x4f6c29=this;
_0x4f6c29['firstElementChild'];
)_0x4f6c29=_0x4f6c29['firstElementChild'];
return _0x4f6c29;

})['append'](this)),this;

},'wrapInner':function(_0x1b38a8){
return _0xea5de1['isFunction'](_0x1b38a8)?this['each'](function(_0x3e61f0){
_0xea5de1(this)['wrapInner'](_0x1b38a8['call'](this,_0x3e61f0));

}):this['each'](function(){
var _0xbb84c8=_0xea5de1(this),_0x2a73df=_0xbb84c8['contents']();
_0x2a73df['length']?_0x2a73df['wrapAll'](_0x1b38a8):_0xbb84c8['append'](_0x1b38a8);

});

},'wrap':function(_0x2dff18){
var _0x2f2b14=_0xea5de1['isFunction'](_0x2dff18);
return this['each'](function(_0x441e3d){
_0xea5de1(this)['wrapAll'](_0x2f2b14?_0x2dff18['call'](this,_0x441e3d):_0x2dff18);

});

},'unwrap':function(_0xe34914){
return this['parent'](_0xe34914)['not']('body')['each'](function(){
_0xea5de1(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0xea5de1['expr']['pseudos']['hidden']=function(_0x5659ac){
return!_0xea5de1['expr']['pseudos']['visible'](_0x5659ac);

};
_0xea5de1['expr']['pseudos']['visible']=function(_0x12e232){
return!(!_0x12e232['offsetWidth']&&!_0x12e232['offsetHeight']&&!_0x12e232['getClientRects']()['length']);

};
_0xea5de1['ajaxSettings']['xhr']=function(){
try{
return new _0x7624b7['XMLHttpRequest']();

}catch(_0x37bfb7){

}
};
var _0x1f70ab={
'0':0xc8,1223:0xcc
},_0x579889=_0xea5de1['ajaxSettings']['xhr']();
_0x518cf9['cors']=!!_0x579889&&'withCredentials'in _0x579889;
_0x518cf9['ajax']=_0x579889=!!_0x579889;
_0xea5de1['ajaxTransport'](function(_0x3c9fba){
var _0x5e7d5f,_0x28ab00;
if(_0x518cf9['cors']||_0x579889&&!_0x3c9fba['crossDomain'])return{
'send':function(_0x17c1ae,_0x2dee93){
var _0x1cd61a,_0x1cf159=_0x3c9fba['xhr']();
if(_0x1cf159['open'](_0x3c9fba['type'],_0x3c9fba['url'],_0x3c9fba['async'],_0x3c9fba['username'],_0x3c9fba['password']),_0x3c9fba['xhrFields'])for(_0x1cd61a in _0x3c9fba['xhrFields'])_0x1cf159[_0x1cd61a]=_0x3c9fba['xhrFields'][_0x1cd61a];
_0x3c9fba['mimeType']&&_0x1cf159['overrideMimeType']&&_0x1cf159['overrideMimeType'](_0x3c9fba['mimeType']);
_0x3c9fba['crossDomain']||_0x17c1ae['X-Requested-With']||(_0x17c1ae['X-Requested-With']='XMLHttpRequest');
for(_0x1cd61a in _0x17c1ae)_0x1cf159['setRequestHeader'](_0x1cd61a,_0x17c1ae[_0x1cd61a]);
_0x5e7d5f=function(_0x40fb64){
return function(){
_0x5e7d5f&&(_0x5e7d5f=_0x28ab00=_0x1cf159['onload']=_0x1cf159['onerror']=_0x1cf159['onabort']=_0x1cf159['onreadystatechange']=null,'abort'===_0x40fb64?_0x1cf159['abort']():'error'===_0x40fb64?'number'!=typeof _0x1cf159['status']?_0x2dee93(0x0,'error'):_0x2dee93(_0x1cf159['status'],_0x1cf159['statusText']):_0x2dee93(_0x1f70ab[_0x1cf159['status']]||_0x1cf159['status'],_0x1cf159['statusText'],'text'!==(_0x1cf159['responseType']||'text')||'string'!=typeof _0x1cf159['responseText']?{
'binary':_0x1cf159['response']
}:{
'text':_0x1cf159['responseText']
},_0x1cf159['getAllResponseHeaders']()));

};

};
_0x1cf159['onload']=_0x5e7d5f();
_0x28ab00=_0x1cf159['onerror']=_0x5e7d5f('error');
void 0x0!==_0x1cf159['onabort']?_0x1cf159['onabort']=_0x28ab00:_0x1cf159['onreadystatechange']=function(){
0x4===_0x1cf159['readyState']&&_0x7624b7['setTimeout'](function(){
_0x5e7d5f&&_0x28ab00();

});

};
_0x5e7d5f=_0x5e7d5f('abort');
try{
_0x1cf159['send'](_0x3c9fba['hasContent']&&_0x3c9fba['data']||null);

}catch(_0x32ed96){
if(_0x5e7d5f)throw _0x32ed96;

}
},'abort':function(){
_0x5e7d5f&&_0x5e7d5f();

}
};

});
_0xea5de1['ajaxPrefilter'](function(_0x354533){
_0x354533['crossDomain']&&(_0x354533['contents']['script']=!0x1);

});
_0xea5de1['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x1eca00){
return _0xea5de1['globalEval'](_0x1eca00),_0x1eca00;

}
}
});
_0xea5de1['ajaxPrefilter']('script',function(_0x2b6933){
void 0x0===_0x2b6933['cache']&&(_0x2b6933['cache']=!0x1);
_0x2b6933['crossDomain']&&(_0x2b6933['type']='GET');

});
_0xea5de1['ajaxTransport']('script',function(_0x892ce0){
if(_0x892ce0['crossDomain']){
var _0x4dacb1,_0x517545;
return{
'send':function(_0x16dc28,_0x191332){
_0x4dacb1=_0xea5de1('<script>')['prop']({
'charset':_0x892ce0['scriptCharset'],'src':_0x892ce0['url']
})['on']('load\x20error',_0x517545=function(_0x385ac4){
_0x4dacb1['remove']();
_0x517545=null;
_0x385ac4&&_0x191332('error'===_0x385ac4['type']?0x194:0xc8,_0x385ac4['type']);

});
_0x1b5403['head']['appendChild'](_0x4dacb1[0x0]);

},'abort':function(){
_0x517545&&_0x517545();

}
};

}
});
var _0x2d1027=[],_0x1f9520=/(=)\?(?=&|$)|\?\?/;
_0xea5de1['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x25f8a5=_0x2d1027['pop']()||_0xea5de1['expando']+'_'+_0x2b2f63++;
return this[_0x25f8a5]=!0x0,_0x25f8a5;

}
});
_0xea5de1['ajaxPrefilter']('json\x20jsonp',function(_0x58e8ad,_0x12f2f9,_0xf199c2){
var _0x2ab563,_0x5acfca,_0x1470ba,_0x3319c0=!0x1!==_0x58e8ad['jsonp']&&(_0x1f9520['test'](_0x58e8ad['url'])?'url':'string'==typeof _0x58e8ad['data']&&0x0===(_0x58e8ad['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x1f9520['test'](_0x58e8ad['data'])&&'data');
if(_0x3319c0||'jsonp'===_0x58e8ad['dataTypes'][0x0])return _0x2ab563=_0x58e8ad['jsonpCallback']=_0xea5de1['isFunction'](_0x58e8ad['jsonpCallback'])?_0x58e8ad['jsonpCallback']():_0x58e8ad['jsonpCallback'],_0x3319c0?_0x58e8ad[_0x3319c0]=_0x58e8ad[_0x3319c0]['replace'](_0x1f9520,'$1'+_0x2ab563):!0x1!==_0x58e8ad['jsonp']&&(_0x58e8ad['url']+=(_0x1f9e13['test'](_0x58e8ad['url'])?'&':'?')+_0x58e8ad['jsonp']+'='+_0x2ab563),_0x58e8ad['converters']['script\x20json']=function(){
return _0x1470ba||_0xea5de1['error'](_0x2ab563+'\x20was\x20not\x20called'),_0x1470ba[0x0];

},_0x58e8ad['dataTypes'][0x0]='json',_0x5acfca=_0x7624b7[_0x2ab563],_0x7624b7[_0x2ab563]=function(){
_0x1470ba=arguments;

},_0xf199c2['always'](function(){
void 0x0===_0x5acfca?_0xea5de1(_0x7624b7)['removeProp'](_0x2ab563):_0x7624b7[_0x2ab563]=_0x5acfca;
_0x58e8ad[_0x2ab563]&&(_0x58e8ad['jsonpCallback']=_0x12f2f9['jsonpCallback'],_0x2d1027['push'](_0x2ab563));
_0x1470ba&&_0xea5de1['isFunction'](_0x5acfca)&&_0x5acfca(_0x1470ba[0x0]);
_0x1470ba=_0x5acfca=void 0x0;

}),'script';

});
var _0x2d1974=_0x518cf9,_0x14b154,_0x463815=_0x1b5403['implementation']['createHTMLDocument']('')['body'];
_0x14b154=(_0x463815['innerHTML']='<form></form><form></form>',0x2===_0x463815['childNodes']['length']);
_0x2d1974['createHTMLDocument']=_0x14b154;
_0xea5de1['parseHTML']=function(_0x1b9078,_0x38cee0,_0x11e516){
if('string'!=typeof _0x1b9078)return[];
'boolean'==typeof _0x38cee0&&(_0x11e516=_0x38cee0,_0x38cee0=!0x1);
var _0x249a55,_0x57dbfc,_0x2b3048;
return _0x38cee0||(_0x518cf9['createHTMLDocument']?(_0x38cee0=_0x1b5403['implementation']['createHTMLDocument'](''),_0x249a55=_0x38cee0['createElement']('base'),_0x249a55['href']=_0x1b5403['location']['href'],_0x38cee0['head']['appendChild'](_0x249a55)):_0x38cee0=_0x1b5403),_0x57dbfc=_0x491f84['exec'](_0x1b9078),_0x2b3048=!_0x11e516&&[],_0x57dbfc?[_0x38cee0['createElement'](_0x57dbfc[0x1])]:(_0x57dbfc=_0x4b86b9([_0x1b9078],_0x38cee0,_0x2b3048),_0x2b3048&&_0x2b3048['length']&&_0xea5de1(_0x2b3048)['remove'](),_0xea5de1['merge']([],_0x57dbfc['childNodes']));

};
_0xea5de1['fn']['load']=function(_0x8e72a0,_0x536a9e,_0x1088dd){
var _0x183732,_0x19ee0c,_0xd2b1cb,_0x3a7145=this,_0x51de49=_0x8e72a0['indexOf']('\x20');
return-0x1<_0x51de49&&(_0x183732=_0xdf47a1(_0x8e72a0['slice'](_0x51de49)),_0x8e72a0=_0x8e72a0['slice'](0x0,_0x51de49)),_0xea5de1['isFunction'](_0x536a9e)?(_0x1088dd=_0x536a9e,_0x536a9e=void 0x0):_0x536a9e&&'object'==typeof _0x536a9e&&(_0x19ee0c='POST'),0x0<_0x3a7145['length']&&_0xea5de1['ajax']({
'url':_0x8e72a0,'type':_0x19ee0c||'GET','dataType':'html','data':_0x536a9e
})['done'](function(_0x42e3e1){
_0xd2b1cb=arguments;
_0x3a7145['html'](_0x183732?_0xea5de1('<div>')['append'](_0xea5de1['parseHTML'](_0x42e3e1))['find'](_0x183732):_0x42e3e1);

})['always'](_0x1088dd&&function(_0x49fda3,_0x2819c8){
_0x3a7145['each'](function(){
_0x1088dd['apply'](this,_0xd2b1cb||[_0x49fda3['responseText'],_0x2819c8,_0x49fda3]);

});

}),this;

};
_0xea5de1['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x3df5e0,_0x1d4d4c){
_0xea5de1['fn'][_0x1d4d4c]=function(_0x5b3655){
return this['on'](_0x1d4d4c,_0x5b3655);

};

});
_0xea5de1['expr']['pseudos']['animated']=function(_0x2d681d){
return _0xea5de1['grep'](_0xea5de1['timers'],function(_0x454f5e){
return _0x2d681d===_0x454f5e['elem'];

})['length'];

};
_0xea5de1['offset']={
'setOffset':function(_0x47ff65,_0x3c2968,_0x4a2d3d){
var _0x1627bb,_0x3e86ee,_0x296590,_0x4a31bd,_0x7e9c0d,_0xd815d1,_0x3ad437=_0xea5de1['css'](_0x47ff65,'position'),_0x346e20=_0xea5de1(_0x47ff65),_0x173d91={

};
'static'===_0x3ad437&&(_0x47ff65['style']['position']='relative');
_0x7e9c0d=_0x346e20['offset']();
_0x296590=_0xea5de1['css'](_0x47ff65,'top');
_0xd815d1=_0xea5de1['css'](_0x47ff65,'left');
('absolute'===_0x3ad437||'fixed'===_0x3ad437)&&-0x1<(_0x296590+_0xd815d1)['indexOf']('auto')?(_0x1627bb=_0x346e20['position'](),_0x4a31bd=_0x1627bb['top'],_0x3e86ee=_0x1627bb['left']):(_0x4a31bd=parseFloat(_0x296590)||0x0,_0x3e86ee=parseFloat(_0xd815d1)||0x0);
_0xea5de1['isFunction'](_0x3c2968)&&(_0x3c2968=_0x3c2968['call'](_0x47ff65,_0x4a2d3d,_0xea5de1['extend']({

},_0x7e9c0d)));
null!=_0x3c2968['top']&&(_0x173d91['top']=_0x3c2968['top']-_0x7e9c0d['top']+_0x4a31bd);
null!=_0x3c2968['left']&&(_0x173d91['left']=_0x3c2968['left']-_0x7e9c0d['left']+_0x3e86ee);
'using'in _0x3c2968?_0x3c2968['using']['call'](_0x47ff65,_0x173d91):_0x346e20['css'](_0x173d91);

}
};
_0xea5de1['fn']['extend']({
'offset':function(_0x43721f){
if(arguments['length'])return void 0x0===_0x43721f?this:this['each'](function(_0xfbbfc5){
_0xea5de1['offset']['setOffset'](this,_0x43721f,_0xfbbfc5);

});
var _0x3c9406,_0x48edfb,_0x4081f7,_0x51b10d,_0x24344d=this[0x0];
if(_0x24344d)return _0x24344d['getClientRects']()['length']?(_0x4081f7=_0x24344d['getBoundingClientRect'](),_0x3c9406=_0x24344d['ownerDocument'],_0x48edfb=_0x3c9406['documentElement'],_0x51b10d=_0x3c9406['defaultView'],{
'top':_0x4081f7['top']+_0x51b10d['pageYOffset']-_0x48edfb['clientTop'],'left':_0x4081f7['left']+_0x51b10d['pageXOffset']-_0x48edfb['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x1ae364,_0x5ba9ce,_0x40f580=this[0x0],_0x6f80da={
'top':0x0,'left':0x0
};
return'fixed'===_0xea5de1['css'](_0x40f580,'position')?_0x5ba9ce=_0x40f580['getBoundingClientRect']():(_0x1ae364=this['offsetParent'](),_0x5ba9ce=this['offset'](),_0x2d40a3(_0x1ae364[0x0],'html')||(_0x6f80da=_0x1ae364['offset']()),_0x6f80da={
'top':_0x6f80da['top']+_0xea5de1['css'](_0x1ae364[0x0],'borderTopWidth',!0x0),'left':_0x6f80da['left']+_0xea5de1['css'](_0x1ae364[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x5ba9ce['top']-_0x6f80da['top']-_0xea5de1['css'](_0x40f580,'marginTop',!0x0),'left':_0x5ba9ce['left']-_0x6f80da['left']-_0xea5de1['css'](_0x40f580,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x1f18b1=this['offsetParent'];
_0x1f18b1&&'static'===_0xea5de1['css'](_0x1f18b1,'position');
)_0x1f18b1=_0x1f18b1['offsetParent'];
return _0x1f18b1||_0x501a3a;

});

}
});
_0xea5de1['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0xfbcaa1,_0x1fa333){
var _0x5c185a='pageYOffset'===_0x1fa333;
_0xea5de1['fn'][_0xfbcaa1]=function(_0xffc291){
return _0x3c2791(this,function(_0x58549b,_0x38f8d3,_0x3fd318){
var _0x19dcee;
return _0xea5de1['isWindow'](_0x58549b)?_0x19dcee=_0x58549b:0x9===_0x58549b['nodeType']&&(_0x19dcee=_0x58549b['defaultView']),void 0x0===_0x3fd318?_0x19dcee?_0x19dcee[_0x1fa333]:_0x58549b[_0x38f8d3]:void(_0x19dcee?_0x19dcee['scrollTo'](_0x5c185a?_0x19dcee['pageXOffset']:_0x3fd318,_0x5c185a?_0x3fd318:_0x19dcee['pageYOffset']):_0x58549b[_0x38f8d3]=_0x3fd318);

},_0xfbcaa1,_0xffc291,arguments['length']);

};

});
_0xea5de1['each'](['top','left'],function(_0x547580,_0x5b5675){
_0xea5de1['cssHooks'][_0x5b5675]=_0x29f082(_0x518cf9['pixelPosition'],function(_0x286706,_0x55d9b2){
if(_0x55d9b2)return _0x55d9b2=_0x1a0b21(_0x286706,_0x5b5675),_0x464640['test'](_0x55d9b2)?_0xea5de1(_0x286706)['position']()[_0x5b5675]+'px':_0x55d9b2;

});

});
_0xea5de1['each']({
'Height':'height','Width':'width'
},function(_0x4d373d,_0x1770d2){
_0xea5de1['each']({
'padding':'inner'+_0x4d373d,'content':_0x1770d2,'':'outer'+_0x4d373d
},function(_0x245f1f,_0x6a3264){
_0xea5de1['fn'][_0x6a3264]=function(_0x2dca85,_0x199d00){
var _0x1741d0=arguments['length']&&(_0x245f1f||'boolean'!=typeof _0x2dca85),_0x4af09a=_0x245f1f||(!0x0===_0x2dca85||!0x0===_0x199d00?'margin':'border');
return _0x3c2791(this,function(_0x3d75ee,_0x4faff9,_0x11a9c0){
var _0x13143a;
return _0xea5de1['isWindow'](_0x3d75ee)?0x0===_0x6a3264['indexOf']('outer')?_0x3d75ee['inner'+_0x4d373d]:_0x3d75ee['document']['documentElement']['client'+_0x4d373d]:0x9===_0x3d75ee['nodeType']?(_0x13143a=_0x3d75ee['documentElement'],Math['max'](_0x3d75ee['body']['scroll'+_0x4d373d],_0x13143a['scroll'+_0x4d373d],_0x3d75ee['body']['offset'+_0x4d373d],_0x13143a['offset'+_0x4d373d],_0x13143a['client'+_0x4d373d])):void 0x0===_0x11a9c0?_0xea5de1['css'](_0x3d75ee,_0x4faff9,_0x4af09a):_0xea5de1['style'](_0x3d75ee,_0x4faff9,_0x11a9c0,_0x4af09a);

},_0x1770d2,_0x1741d0?_0x2dca85:void 0x0,_0x1741d0);

};

});

});
_0xea5de1['fn']['extend']({
'bind':function(_0x178384,_0x34a0dc,_0x1fbca5){
return this['on'](_0x178384,null,_0x34a0dc,_0x1fbca5);

},'unbind':function(_0x51eb60,_0x2a7a83){
return this['off'](_0x51eb60,null,_0x2a7a83);

},'delegate':function(_0x399633,_0x3c9ed0,_0x3dd543,_0x296552){
return this['on'](_0x3c9ed0,_0x399633,_0x3dd543,_0x296552);

},'undelegate':function(_0x55a6ce,_0x8c31a6,_0x33c2e4){
return 0x1===arguments['length']?this['off'](_0x55a6ce,'**'):this['off'](_0x8c31a6,_0x55a6ce||'**',_0x33c2e4);

}
});
_0xea5de1['holdReady']=function(_0x32e43d){
_0x32e43d?_0xea5de1['readyWait']++:_0xea5de1['ready'](!0x0);

};
_0xea5de1['isArray']=Array['isArray'];
_0xea5de1['parseJSON']=JSON['parse'];
_0xea5de1['nodeName']=_0x2d40a3;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0xea5de1;

});
var _0x54feb1=_0x7624b7['jQuery'],_0x19bb64=_0x7624b7['$'];
return _0xea5de1['noConflict']=function(_0xc3725e){
return _0x7624b7['$']===_0xea5de1&&(_0x7624b7['$']=_0x19bb64),_0xc3725e&&_0x7624b7['jQuery']===_0xea5de1&&(_0x7624b7['jQuery']=_0x54feb1),_0xea5de1;

},_0x3f128f||(_0x7624b7['jQuery']=_0x7624b7['$']=_0xea5de1),_0xea5de1;

});
function getInternetExplorerVersion(){
var _0x4bdf8b=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x4bdf8b=parseFloat(RegExp['$1']));
return _0x4bdf8b;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x4351c4){
for(var _0x15a40c=window['location']['search']['substring'](0x1)['split']('&'),_0x3d96c9=0x0;
_0x3d96c9<_0x15a40c['length'];
_0x3d96c9++){
var _0x3204ce=_0x15a40c[_0x3d96c9]['split']('=');
if(decodeURIComponent(_0x3204ce[0x0])==_0x4351c4)return decodeURIComponent(_0x3204ce[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x50e418,_0x59d77b){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x59d77b||null;
this['settings']={

};
for(var _0x5462dc in this['defaults'])this['settings'][_0x5462dc]=this['defaults'][_0x5462dc];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x50e418))for(var _0x1fd5f8 in _0x50e418)this['settings'][_0x1fd5f8]=_0x50e418[_0x1fd5f8];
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
var _0x4f6bf9=this,_0x4f4325=this['settings'],_0xc1d08={

},_0x4f9578;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0xc1d08=jukebox['Manager']['features']);
if(!0x0===_0xc1d08['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x812226=function(_0x221865){
_0x4f6bf9['__addToManager'](_0x221865);

};
this['context']['addEventListener']('canplaythrough',_0x812226,!0x0);
window['setTimeout'](function(){
_0x4f6bf9['context']['removeEventListener']('canplaythrough',_0x812226,!0x0);
_0x812226('timeout');

},_0x4f4325['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x4f9578 in this['HTML5API'])this[_0x4f9578]=this['HTML5API'][_0x4f9578];
0x1<_0xc1d08['channels']?!0x0===_0x4f4325['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x4f4325['spritemap'][_0x4f4325['autoplay']]&&this['play'](_0x4f4325['autoplay']):0x1===_0xc1d08['channels']&&void 0x0!==_0x4f4325['spritemap'][_0x4f4325['autoplay']]&&(this['backgroundMusic']=_0x4f4325['spritemap'][_0x4f4325['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x4f4325['autoplay']));
0x1==_0xc1d08['channels']&&!0x0!==_0x4f4325['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x4f6bf9['isPlaying']&&(_0x4f6bf9['pause'](),_0x4f6bf9['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x4f6bf9['__wasAutoPaused']&&(_0x4f6bf9['resume'](),delete _0x4f6bf9['_wasAutoPaused']);

}));

}else if(!0x0===_0xc1d08['flashaudio']){
for(_0x4f9578 in this['FLASHAPI'])this[_0x4f9578]=this['FLASHAPI'][_0x4f9578];
_0xc1d08=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x4f4325['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0xc1d08);
!0x0===_0x4f4325['autoplay']?this['play'](0x0):_0x4f4325['spritemap'][_0x4f4325['autoplay']]&&this['play'](_0x4f4325['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x24a646){
var _0x2f1126,_0x4ff378=this['settings']['flashMediaElement'],_0x34012a,_0x500f86={
'flashvars':_0x24a646['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x2f1126=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x2f1126);
var _0x343b10=document['createElement']('object');
_0x343b10['id']='jukebox-flashstream-'+this['id'];
_0x343b10['setAttribute']('type','application/x-shockwave-flash');
_0x343b10['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x343b10['setAttribute']('width','0');
_0x343b10['setAttribute']('height','0');
_0x500f86['movie']=_0x4ff378+'?x='+(Date['now']?Date['now']():+new Date());
_0x500f86['flashvars']=_0x24a646['join']('&amp;
');
for(_0x34012a in _0x500f86)_0x24a646=document['createElement']('param'),_0x24a646['setAttribute']('name',_0x34012a),_0x24a646['setAttribute']('value',_0x500f86[_0x34012a]),_0x343b10['appendChild'](_0x24a646);
_0x2f1126['outerHTML']=_0x343b10['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x2f1126=document['createElement']('embed');
_0x2f1126['id']='jukebox-flashstream-'+this['id'];
_0x2f1126['setAttribute']('type','application/x-shockwave-flash');
_0x2f1126['setAttribute']('width','100');
_0x2f1126['setAttribute']('height','100');
_0x500f86['play']=!0x1;
_0x500f86['loop']=!0x1;
_0x500f86['src']=_0x4ff378+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x34012a in _0x500f86)_0x2f1126['setAttribute'](_0x34012a,_0x500f86[_0x34012a]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x2f1126);
this['context']=_0x2f1126;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x3c0a32=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x3c0a32,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x3c0a32-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x2d2275,_0xfd7f49){
if(null!==this['isPlaying']&&!0x0!==_0xfd7f49)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x2d2275,this['id']);
else{
var _0x36c882=this['settings']['spritemap'],_0x2995e2;
if(void 0x0!==_0x36c882[_0x2d2275])_0x2995e2=_0x36c882[_0x2d2275]['start'];
else if('number'===typeof _0x2d2275){
_0x2995e2=_0x2d2275;
for(var _0x118a0d in _0x36c882)if(_0x2995e2>=_0x36c882[_0x118a0d]['start']&&_0x2995e2<=_0x36c882[_0x118a0d]['end']){
_0x2d2275=_0x118a0d;
break;

}
}void 0x0!==_0x2995e2&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x36c882[_0x2d2275])&&(this['isPlaying']=this['settings']['spritemap'][_0x2d2275],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x2995e2));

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

},'resume':function(_0x370657){
_0x370657='number'===typeof _0x370657?_0x370657:this['__lastPosition'];
if(null!==_0x370657)return this['play'](_0x370657),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x4fcb38){
this['context']['volume']=_0x4fcb38;
return 0.0001>Math['abs'](this['context']['volume']-_0x4fcb38)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0xcef3a9){
try{
return this['context']['currentTime']=_0xcef3a9,!0x0;

}catch(_0x2e245a){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x5ba934){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x5ba934),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x27bfde){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x27bfde):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x5c7ccf){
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
for(var _0x168231 in this['defaults'])this['settings'][_0x168231]=this['defaults'][_0x168231];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x5c7ccf))for(var _0x252624 in _0x5c7ccf)this['settings'][_0x252624]=_0x5c7ccf[_0x252624];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x21a851=window['Audio']&&new Audio();
if(_0x21a851&&_0x21a851['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x5a5438=[{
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
}],_0x5366f2,_0x4e8c9b,_0x439ec9=0x0,_0xa00f96=_0x5a5438['length'];
_0x439ec9<_0xa00f96;
_0x439ec9++)if(_0x4e8c9b=_0x5a5438[_0x439ec9]['e'],_0x5a5438[_0x439ec9]['m']['length']&&'object'===typeof _0x5a5438[_0x439ec9]['m'])for(var _0x437915=0x0,_0x22743f=_0x5a5438[_0x439ec9]['m']['length'];
_0x437915<_0x22743f;
_0x437915++)if(_0x5366f2=_0x5a5438[_0x439ec9]['m'][_0x437915],''!==_0x21a851['canPlayType'](_0x5366f2)){
this['codecs'][_0x4e8c9b]=_0x5366f2;
break;

}else this['codecs'][_0x4e8c9b]||(this['codecs'][_0x4e8c9b]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x21a851['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x21a851['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x5c9819){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0xd98d36){
return this['__players']&&void 0x0!==this['__players'][_0xd98d36]?this['__players'][_0xd98d36]:null;

},'__getClone':function(_0x456667,_0x345e19){
for(var _0x12ca1b in this['__clones']){
var _0x53df92=this['__clones'][_0x12ca1b];
if(null===_0x53df92['isPlaying']&&_0x53df92['origin']===_0x456667)return _0x53df92;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x345e19)){
_0x12ca1b={

};
for(var _0x174b1a in _0x345e19)_0x12ca1b[_0x174b1a]=_0x345e19[_0x174b1a];
_0x12ca1b['autoplay']=!0x1;
_0x174b1a=new jukebox['Player'](_0x12ca1b,_0x456667);
_0x174b1a['isClone']=!0x0;
_0x174b1a['wasReady']=!0x1;
return this['__clones'][_0x174b1a['id']]=_0x174b1a;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x376b44=this['__queue'][0x0],_0x1a4d2f=this['__getPlayerById'](_0x376b44['origin']);
if(null!==_0x1a4d2f){
var _0x16ad1d=this['__getClone'](_0x376b44['origin'],_0x1a4d2f['settings']);
null!==_0x16ad1d&&(!0x0===this['features']['volume']&&(_0x1a4d2f=this['__players'][_0x376b44['origin']])&&_0x16ad1d['setVolume'](_0x1a4d2f['getVolume']()),this['add'](_0x16ad1d),_0x16ad1d['play'](_0x376b44['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x16ad1d in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x376b44=this['__queue'][0x0],_0x1a4d2f=this['__getPlayerById'](_0x376b44['origin']),null!==_0x1a4d2f&&_0x1a4d2f['play'](_0x376b44['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x376b44=this['__players'][_0x16ad1d],_0x1a4d2f=_0x376b44['getCurrentTime']()||0x0,_0x376b44['isPlaying']&&!0x1===_0x376b44['wasReady']?_0x376b44['wasReady']=_0x376b44['setCurrentTime'](_0x376b44['isPlaying']['start']):_0x376b44['isPlaying']&&!0x0===_0x376b44['wasReady']?_0x1a4d2f>_0x376b44['isPlaying']['end']&&(!0x0===_0x376b44['isPlaying']['loop']?_0x376b44['play'](_0x376b44['isPlaying']['start'],!0x0):_0x376b44['stop']()):_0x376b44['isClone']&&null===_0x376b44['isPlaying']?this['remove'](_0x376b44):void 0x0!==_0x376b44['backgroundMusic']&&null===_0x376b44['isPlaying']&&_0x1a4d2f>_0x376b44['backgroundMusic']['end']&&_0x376b44['backgroundHackForiOS']();

},'getPlayableResource':function(_0x508f29){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x508f29)&&(_0x508f29=[_0x508f29]);
for(var _0x3baa5c=0x0,_0x5458a2=_0x508f29['length'];
_0x3baa5c<_0x5458a2;
_0x3baa5c++){
var _0x5ca0d6=_0x508f29[_0x3baa5c],_0x3ac9bd=_0x5ca0d6['match'](/\.([^\.]*)$/)[0x1];
if(_0x3ac9bd&&this['codecs'][_0x3ac9bd])return _0x5ca0d6;

}return null;

},'add':function(_0x4196ca){
return _0x4196ca instanceof jukebox['Player']&&void 0x0===this['__players'][_0x4196ca['id']]?(this['__playersLength']++,this['__players'][_0x4196ca['id']]=_0x4196ca,!0x0):!0x1;

},'remove':function(_0x55c89e){
return _0x55c89e instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x55c89e['id']]?(this['__playersLength']--,delete this['__players'][_0x55c89e['id']],!0x0):!0x1;

},'addToQueue':function(_0x5c3e91,_0xf048e2){
return('string'===typeof _0x5c3e91||'number'===typeof _0x5c3e91)&&void 0x0!==this['__players'][_0xf048e2]?(this['__queue']['push']({
'pointer':_0x5c3e91,'origin':_0xf048e2
}),!0x0):!0x1;

}
};
(function(){
var _0x28644c=function(){
this['init']();

};
_0x28644c['prototype']={
'init':function(){
var _0x43467e=this||_0x2ef0be;
_0x43467e['_counter']=0x3e8;
_0x43467e['_html5AudioPool']=[];
_0x43467e['html5PoolSize']=0xa;
_0x43467e['_codecs']={

};
_0x43467e['_howls']=[];
_0x43467e['_muted']=!0x1;
_0x43467e['_volume']=0x1;
_0x43467e['_canPlayEvent']='canplaythrough';
_0x43467e['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x43467e['masterGain']=null;
_0x43467e['noAudio']=!0x1;
_0x43467e['usingWebAudio']=!0x0;
_0x43467e['autoSuspend']=!0x1;
_0x43467e['ctx']=null;
_0x43467e['autoUnlock']=!0x0;
_0x43467e['_setup']();
return _0x43467e;

},'volume':function(_0x54ed53){
var _0x58ab28=this||_0x2ef0be;
_0x54ed53=parseFloat(_0x54ed53);
_0x58ab28['ctx']||_0x19716f();
if('undefined'!==typeof _0x54ed53&&0x0<=_0x54ed53&&0x1>=_0x54ed53){
_0x58ab28['_volume']=_0x54ed53;
if(_0x58ab28['_muted'])return _0x58ab28;
_0x58ab28['usingWebAudio']&&_0x58ab28['masterGain']['gain']['setValueAtTime'](_0x54ed53,_0x2ef0be['ctx']['currentTime']);
for(var _0x80657a=0x0;
_0x80657a<_0x58ab28['_howls']['length'];
_0x80657a++)if(!_0x58ab28['_howls'][_0x80657a]['_webAudio'])for(var _0x4565fa=_0x58ab28['_howls'][_0x80657a]['_getSoundIds'](),_0x2e2043=0x0;
_0x2e2043<_0x4565fa['length'];
_0x2e2043++){
var _0x476716=_0x58ab28['_howls'][_0x80657a]['_soundById'](_0x4565fa[_0x2e2043]);
_0x476716&&_0x476716['_node']&&(_0x476716['_node']['volume']=_0x476716['_volume']*_0x54ed53);

}return _0x58ab28;

}return _0x58ab28['_volume'];

},'mute':function(_0x13ae53){
var _0x32b5ad=this||_0x2ef0be;
_0x32b5ad['ctx']||_0x19716f();
_0x32b5ad['_muted']=_0x13ae53;
_0x32b5ad['usingWebAudio']&&_0x32b5ad['masterGain']['gain']['setValueAtTime'](_0x13ae53?0x0:_0x32b5ad['_volume'],_0x2ef0be['ctx']['currentTime']);
for(var _0x1a1f74=0x0;
_0x1a1f74<_0x32b5ad['_howls']['length'];
_0x1a1f74++)if(!_0x32b5ad['_howls'][_0x1a1f74]['_webAudio'])for(var _0x184a76=_0x32b5ad['_howls'][_0x1a1f74]['_getSoundIds'](),_0x528149=0x0;
_0x528149<_0x184a76['length'];
_0x528149++){
var _0x5e8522=_0x32b5ad['_howls'][_0x1a1f74]['_soundById'](_0x184a76[_0x528149]);
_0x5e8522&&_0x5e8522['_node']&&(_0x5e8522['_node']['muted']=_0x13ae53?!0x0:_0x5e8522['_muted']);

}return _0x32b5ad;

},'unload':function(){
for(var _0x7dba23=this||_0x2ef0be,_0x5de454=_0x7dba23['_howls']['length']-0x1;
0x0<=_0x5de454;
_0x5de454--)_0x7dba23['_howls'][_0x5de454]['unload']();
_0x7dba23['usingWebAudio']&&_0x7dba23['ctx']&&'undefined'!==typeof _0x7dba23['ctx']['close']&&(_0x7dba23['ctx']['close'](),_0x7dba23['ctx']=null,_0x19716f());
return _0x7dba23;

},'codecs':function(_0x43d38d){
return(this||_0x2ef0be)['_codecs'][_0x43d38d['replace'](/^x-/,'')];

},'_setup':function(){
var _0x2fbbe5=this||_0x2ef0be;
_0x2fbbe5['state']=_0x2fbbe5['ctx']?_0x2fbbe5['ctx']['state']||'suspended':'suspended';
_0x2fbbe5['_autoSuspend']();
if(!_0x2fbbe5['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x536289=new Audio();
'undefined'===typeof _0x536289['oncanplaythrough']&&(_0x2fbbe5['_canPlayEvent']='canplay');

}catch(_0x2ebf9d){
_0x2fbbe5['noAudio']=!0x0;

}else _0x2fbbe5['noAudio']=!0x0;
try{
_0x536289=new Audio(),_0x536289['muted']&&(_0x2fbbe5['noAudio']=!0x0);

}catch(_0x1b1451){

}_0x2fbbe5['noAudio']||_0x2fbbe5['_setupCodecs']();
return _0x2fbbe5;

},'_setupCodecs':function(){
var _0x363d4b=this||_0x2ef0be,_0x2b1abe=null;
try{
_0x2b1abe='undefined'!==typeof Audio?new Audio():null;

}catch(_0x156804){
return _0x363d4b;

}if(!_0x2b1abe||'function'!==typeof _0x2b1abe['canPlayType'])return _0x363d4b;
var _0xebd800=_0x2b1abe['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x32bbe6=_0x363d4b['_navigator']&&_0x363d4b['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x32bbe6=_0x32bbe6&&0x21>parseInt(_0x32bbe6[0x0]['split']('/')[0x1],0xa);
_0x363d4b['_codecs']={
'mp3':!(_0x32bbe6||!_0xebd800&&!_0x2b1abe['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0xebd800,'opus':!!_0x2b1abe['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x2b1abe['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x2b1abe['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x2b1abe['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x2b1abe['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x2b1abe['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x2b1abe['canPlayType']('audio/x-m4a;
')||_0x2b1abe['canPlayType']('audio/m4a;
')||_0x2b1abe['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x2b1abe['canPlayType']('audio/x-mp4;
')||_0x2b1abe['canPlayType']('audio/mp4;
')||_0x2b1abe['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x2b1abe['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x2b1abe['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x2b1abe['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x2b1abe['canPlayType']('audio/x-flac;
')||_0x2b1abe['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x363d4b;

},'_unlockAudio':function(){
var _0x51ce53=this||_0x2ef0be;
if(!_0x51ce53['_audioUnlocked']&&_0x51ce53['ctx']){
_0x51ce53['_audioUnlocked']=!0x1;
_0x51ce53['autoUnlock']=!0x1;
!_0x51ce53['_mobileUnloaded']&&0xac44!==_0x51ce53['ctx']['sampleRate']&&(_0x51ce53['_mobileUnloaded']=!0x0,_0x51ce53['unload']());
_0x51ce53['ctx']||_0x19716f();
_0x51ce53['ctx']&&(_0x51ce53['_scratchBuffer']=_0x51ce53['ctx']['createBuffer'](0x1,0x1,0x5622));
var _0x4bc0d9=function(){
for(var _0x5ce8d0=0x0;
_0x5ce8d0<_0x51ce53['html5PoolSize'];
_0x5ce8d0++)try{
var _0x2a7943=new Audio();
_0x2a7943['_unlocked']=!0x0;
_0x51ce53['_releaseHtml5Audio'](_0x2a7943);

}catch(_0x1e375b){
_0x51ce53['noAudio']=!0x0;

}for(_0x5ce8d0=0x0;
_0x5ce8d0<_0x51ce53['_howls']['length'];
_0x5ce8d0++)if(!_0x51ce53['_howls'][_0x5ce8d0]['_webAudio'])for(var _0x2a7943=_0x51ce53['_howls'][_0x5ce8d0]['_getSoundIds'](),_0x2268c6=0x0;
_0x2268c6<_0x2a7943['length'];
_0x2268c6++){
var _0xa7dfff=_0x51ce53['_howls'][_0x5ce8d0]['_soundById'](_0x2a7943[_0x2268c6]);
_0xa7dfff&&_0xa7dfff['_node']&&!_0xa7dfff['_node']['_unlocked']&&(_0xa7dfff['_node']['_unlocked']=!0x0,_0xa7dfff['_node']['load']());

}_0x51ce53['_autoResume']();
_0x51ce53['ctx']||_0x19716f();
var _0x3b0d9c=_0x51ce53['ctx']['createBufferSource']();
_0x3b0d9c['buffer']=_0x51ce53['_scratchBuffer'];
_0x3b0d9c['connect'](_0x51ce53['ctx']['destination']);
'undefined'===typeof _0x3b0d9c['start']?_0x3b0d9c['noteOn'](0x0):_0x3b0d9c['start'](0x0);
'function'===typeof _0x51ce53['ctx']['resume']&&_0x51ce53['ctx']['resume']();
_0x3b0d9c['onended']=function(){
_0x3b0d9c['disconnect'](0x0);
_0x51ce53['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x4bc0d9,!0x0);
document['removeEventListener']('touchend',_0x4bc0d9,!0x0);
document['removeEventListener']('click',_0x4bc0d9,!0x0);
for(var _0x39c63d=0x0;
_0x39c63d<_0x51ce53['_howls']['length'];
_0x39c63d++)_0x51ce53['_howls'][_0x39c63d]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x4bc0d9,!0x0);
document['addEventListener']('touchend',_0x4bc0d9,!0x0);
document['addEventListener']('click',_0x4bc0d9,!0x0);
return _0x51ce53;

}
},'_obtainHtml5Audio':function(){
var _0x2b05d3=this||_0x2ef0be;
if(_0x2b05d3['_html5AudioPool']['length'])return _0x2b05d3['_html5AudioPool']['pop']();
(_0x2b05d3=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x2b05d3 instanceof Promise||'function'===typeof _0x2b05d3['then'])&&_0x2b05d3['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x4568ec){
var _0x40739e=this||_0x2ef0be;
_0x4568ec['_unlocked']&&_0x40739e['_html5AudioPool']['push'](_0x4568ec);
return _0x40739e;

},'_autoSuspend':function(){
var _0x1b33fc=this;
if(_0x1b33fc['autoSuspend']&&_0x1b33fc['ctx']&&'undefined'!==typeof _0x1b33fc['ctx']['suspend']&&_0x2ef0be['usingWebAudio']){
for(var _0x441ae6=0x0;
_0x441ae6<_0x1b33fc['_howls']['length'];
_0x441ae6++)if(_0x1b33fc['_howls'][_0x441ae6]['_webAudio'])for(var _0x370345=0x0;
_0x370345<_0x1b33fc['_howls'][_0x441ae6]['_sounds']['length'];
_0x370345++)if(!_0x1b33fc['_howls'][_0x441ae6]['_sounds'][_0x370345]['_paused'])return _0x1b33fc;
_0x1b33fc['_suspendTimer']&&clearTimeout(_0x1b33fc['_suspendTimer']);
_0x1b33fc['_suspendTimer']=setTimeout(function(){
_0x1b33fc['autoSuspend']&&(_0x1b33fc['_suspendTimer']=null,_0x1b33fc['state']='suspending',_0x1b33fc['ctx']['suspend']()['then'](function(){
_0x1b33fc['state']='suspended';
_0x1b33fc['_resumeAfterSuspend']&&(delete _0x1b33fc['_resumeAfterSuspend'],_0x1b33fc['_autoResume']());

}));

},0x7530);
return _0x1b33fc;

}
},'_autoResume':function(){
var _0x354acb=this;
if(_0x354acb['ctx']&&'undefined'!==typeof _0x354acb['ctx']['resume']&&_0x2ef0be['usingWebAudio'])return'running'===_0x354acb['state']&&_0x354acb['_suspendTimer']?(clearTimeout(_0x354acb['_suspendTimer']),_0x354acb['_suspendTimer']=null):'suspended'===_0x354acb['state']?(_0x354acb['ctx']['resume']()['then'](function(){
_0x354acb['state']='running';
for(var _0x4c0cd3=0x0;
_0x4c0cd3<_0x354acb['_howls']['length'];
_0x4c0cd3++)_0x354acb['_howls'][_0x4c0cd3]['_emit']('resume');

}),_0x354acb['_suspendTimer']&&(clearTimeout(_0x354acb['_suspendTimer']),_0x354acb['_suspendTimer']=null)):'suspending'===_0x354acb['state']&&(_0x354acb['_resumeAfterSuspend']=!0x0),_0x354acb;

}
};
var _0x2ef0be=new _0x28644c(),_0x2598ae=function(_0x1b8682){
!_0x1b8682['src']||0x0===_0x1b8682['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x1b8682);

};
_0x2598ae['prototype']={
'init':function(_0x46ed9e){
var _0x28fa13=this;
_0x2ef0be['ctx']||_0x19716f();
_0x28fa13['_autoplay']=_0x46ed9e['autoplay']||!0x1;
_0x28fa13['_format']='string'!==typeof _0x46ed9e['format']?_0x46ed9e['format']:[_0x46ed9e['format']];
_0x28fa13['_html5']=_0x46ed9e['html5']||!0x1;
_0x28fa13['_muted']=_0x46ed9e['mute']||!0x1;
_0x28fa13['_loop']=_0x46ed9e['loop']||!0x1;
_0x28fa13['_pool']=_0x46ed9e['pool']||0x5;
_0x28fa13['_preload']='boolean'===typeof _0x46ed9e['preload']?_0x46ed9e['preload']:!0x0;
_0x28fa13['_rate']=_0x46ed9e['rate']||0x1;
_0x28fa13['_sprite']=_0x46ed9e['sprite']||{

};
_0x28fa13['_src']='string'!==typeof _0x46ed9e['src']?_0x46ed9e['src']:[_0x46ed9e['src']];
_0x28fa13['_volume']=void 0x0!==_0x46ed9e['volume']?_0x46ed9e['volume']:0x1;
_0x28fa13['_xhrWithCredentials']=_0x46ed9e['xhrWithCredentials']||!0x1;
_0x28fa13['_duration']=0x0;
_0x28fa13['_state']='unloaded';
_0x28fa13['_sounds']=[];
_0x28fa13['_endTimers']={

};
_0x28fa13['_queue']=[];
_0x28fa13['_playLock']=!0x1;
_0x28fa13['_onend']=_0x46ed9e['onend']?[{
'fn':_0x46ed9e['onend']
}]:[];
_0x28fa13['_onfade']=_0x46ed9e['onfade']?[{
'fn':_0x46ed9e['onfade']
}]:[];
_0x28fa13['_onload']=_0x46ed9e['onload']?[{
'fn':_0x46ed9e['onload']
}]:[];
_0x28fa13['_onloaderror']=_0x46ed9e['onloaderror']?[{
'fn':_0x46ed9e['onloaderror']
}]:[];
_0x28fa13['_onplayerror']=_0x46ed9e['onplayerror']?[{
'fn':_0x46ed9e['onplayerror']
}]:[];
_0x28fa13['_onpause']=_0x46ed9e['onpause']?[{
'fn':_0x46ed9e['onpause']
}]:[];
_0x28fa13['_onplay']=_0x46ed9e['onplay']?[{
'fn':_0x46ed9e['onplay']
}]:[];
_0x28fa13['_onstop']=_0x46ed9e['onstop']?[{
'fn':_0x46ed9e['onstop']
}]:[];
_0x28fa13['_onmute']=_0x46ed9e['onmute']?[{
'fn':_0x46ed9e['onmute']
}]:[];
_0x28fa13['_onvolume']=_0x46ed9e['onvolume']?[{
'fn':_0x46ed9e['onvolume']
}]:[];
_0x28fa13['_onrate']=_0x46ed9e['onrate']?[{
'fn':_0x46ed9e['onrate']
}]:[];
_0x28fa13['_onseek']=_0x46ed9e['onseek']?[{
'fn':_0x46ed9e['onseek']
}]:[];
_0x28fa13['_onunlock']=_0x46ed9e['onunlock']?[{
'fn':_0x46ed9e['onunlock']
}]:[];
_0x28fa13['_onresume']=[];
_0x28fa13['_webAudio']=_0x2ef0be['usingWebAudio']&&!_0x28fa13['_html5'];
'undefined'!==typeof _0x2ef0be['ctx']&&_0x2ef0be['ctx']&&_0x2ef0be['autoUnlock']&&_0x2ef0be['_unlockAudio']();
_0x2ef0be['_howls']['push'](_0x28fa13);
_0x28fa13['_autoplay']&&_0x28fa13['_queue']['push']({
'event':'play','action':function(){
_0x28fa13['play']();

}
});
_0x28fa13['_preload']&&_0x28fa13['load']();
return _0x28fa13;

},'load':function(){
var _0x1153b2=null;
if(_0x2ef0be['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0xb6efdb=0x0;
_0xb6efdb<this['_src']['length'];
_0xb6efdb++){
var _0x3f14a8,_0x3a1d78;
if(this['_format']&&this['_format'][_0xb6efdb])_0x3f14a8=this['_format'][_0xb6efdb];
else{
_0x3a1d78=this['_src'][_0xb6efdb];
if('string'!==typeof _0x3a1d78){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x3f14a8=/^data:audio\/([^;
,]+);
/i['exec'](_0x3a1d78))||(_0x3f14a8=/\.([^.]+)$/['exec'](_0x3a1d78['split']('?',0x1)[0x0]));
_0x3f14a8&&(_0x3f14a8=_0x3f14a8[0x1]['toLowerCase']());

}_0x3f14a8||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x3f14a8&&_0x2ef0be['codecs'](_0x3f14a8)){
_0x1153b2=this['_src'][_0xb6efdb];
break;

}
}if(_0x1153b2){
this['_src']=_0x1153b2;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x1153b2['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x475d9b(this);
if(this['_webAudio']){
var _0x10e39b=this,_0x2ea68e=_0x10e39b['_src'];
if(_0x9fda09[_0x2ea68e])_0x10e39b['_duration']=_0x9fda09[_0x2ea68e]['duration'],_0x48b088(_0x10e39b);
else if(/^data:[^;
]+;
base64,/['test'](_0x2ea68e)){
_0x1153b2=atob(_0x2ea68e['split'](',')[0x1]);
_0xb6efdb=new Uint8Array(_0x1153b2['length']);
for(_0x3f14a8=0x0;
_0x3f14a8<_0x1153b2['length'];
++_0x3f14a8)_0xb6efdb[_0x3f14a8]=_0x1153b2['charCodeAt'](_0x3f14a8);
_0x5d59db(_0xb6efdb['buffer'],_0x10e39b);

}else{
var _0x3cb370=new XMLHttpRequest();
_0x3cb370['open']('GET',_0x2ea68e,!0x0);
_0x3cb370['withCredentials']=_0x10e39b['_xhrWithCredentials'];
_0x3cb370['responseType']='arraybuffer';
_0x3cb370['onload']=function(){
var _0xaf0072=(_0x3cb370['status']+'')[0x0];
'0'!==_0xaf0072&&'2'!==_0xaf0072&&'3'!==_0xaf0072?_0x10e39b['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x3cb370['status']+'.'):_0x5d59db(_0x3cb370['response'],_0x10e39b);

};
_0x3cb370['onerror']=function(){
_0x10e39b['_webAudio']&&(_0x10e39b['_html5']=!0x0,_0x10e39b['_webAudio']=!0x1,_0x10e39b['_sounds']=[],delete _0x9fda09[_0x2ea68e],_0x10e39b['load']());

};
try{
_0x3cb370['send']();

}catch(_0x123f6c){
_0x3cb370['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x1ebb02,_0x1fa88d){
var _0x9c287c=this,_0x58e0ec=null;
if('number'===typeof _0x1ebb02)_0x58e0ec=_0x1ebb02,_0x1ebb02=null;
else{
if('string'===typeof _0x1ebb02&&'loaded'===_0x9c287c['_state']&&!_0x9c287c['_sprite'][_0x1ebb02])return null;
if('undefined'===typeof _0x1ebb02&&(_0x1ebb02='__default',!_0x9c287c['_playLock'])){
for(var _0x299d20=0x0,_0x5e9a9c=0x0;
_0x5e9a9c<_0x9c287c['_sounds']['length'];
_0x5e9a9c++)_0x9c287c['_sounds'][_0x5e9a9c]['_paused']&&!_0x9c287c['_sounds'][_0x5e9a9c]['_ended']&&(_0x299d20++,_0x58e0ec=_0x9c287c['_sounds'][_0x5e9a9c]['_id']);
0x1===_0x299d20?_0x1ebb02=null:_0x58e0ec=null;

}
}var _0xbf9a18=_0x58e0ec?_0x9c287c['_soundById'](_0x58e0ec):_0x9c287c['_inactiveSound']();
if(!_0xbf9a18)return null;
_0x58e0ec&&!_0x1ebb02&&(_0x1ebb02=_0xbf9a18['_sprite']||'__default');
if('loaded'!==_0x9c287c['_state']){
_0xbf9a18['_sprite']=_0x1ebb02;
_0xbf9a18['_ended']=!0x1;
var _0x3e1d07=_0xbf9a18['_id'];
_0x9c287c['_queue']['push']({
'event':'play','action':function(){
_0x9c287c['play'](_0x3e1d07);

}
});
return _0x3e1d07;

}if(_0x58e0ec&&!_0xbf9a18['_paused'])return _0x1fa88d||_0x9c287c['_loadQueue']('play'),_0xbf9a18['_id'];
_0x9c287c['_webAudio']&&_0x2ef0be['_autoResume']();
var _0x40ceae=Math['max'](0x0,0x0<_0xbf9a18['_seek']?_0xbf9a18['_seek']:_0x9c287c['_sprite'][_0x1ebb02][0x0]/0x3e8),_0x16c66b=Math['max'](0x0,(_0x9c287c['_sprite'][_0x1ebb02][0x0]+_0x9c287c['_sprite'][_0x1ebb02][0x1])/0x3e8-_0x40ceae),_0x4ff1d9=0x3e8*_0x16c66b/Math['abs'](_0xbf9a18['_rate']),_0x280996=_0x9c287c['_sprite'][_0x1ebb02][0x0]/0x3e8,_0x4d81be=(_0x9c287c['_sprite'][_0x1ebb02][0x0]+_0x9c287c['_sprite'][_0x1ebb02][0x1])/0x3e8,_0x4a5f3b=!(!_0xbf9a18['_loop']&&!_0x9c287c['_sprite'][_0x1ebb02][0x2]);
_0xbf9a18['_sprite']=_0x1ebb02;
_0xbf9a18['_ended']=!0x1;
var _0x38a408=function(){
_0xbf9a18['_paused']=!0x1;
_0xbf9a18['_seek']=_0x40ceae;
_0xbf9a18['_start']=_0x280996;
_0xbf9a18['_stop']=_0x4d81be;
_0xbf9a18['_loop']=_0x4a5f3b;

};
if(_0x40ceae>=_0x4d81be)_0x9c287c['_ended'](_0xbf9a18);
else{
var _0x11b941=_0xbf9a18['_node'];
if(_0x9c287c['_webAudio'])_0x58e0ec=function(){
_0x9c287c['_playLock']=!0x1;
_0x38a408();
_0x9c287c['_refreshBuffer'](_0xbf9a18);
_0x11b941['gain']['setValueAtTime'](_0xbf9a18['_muted']||_0x9c287c['_muted']?0x0:_0xbf9a18['_volume'],_0x2ef0be['ctx']['currentTime']);
_0xbf9a18['_playStart']=_0x2ef0be['ctx']['currentTime'];
'undefined'===typeof _0x11b941['bufferSource']['start']?_0xbf9a18['_loop']?_0x11b941['bufferSource']['noteGrainOn'](0x0,_0x40ceae,0x15180):_0x11b941['bufferSource']['noteGrainOn'](0x0,_0x40ceae,_0x16c66b):_0xbf9a18['_loop']?_0x11b941['bufferSource']['start'](0x0,_0x40ceae,0x15180):_0x11b941['bufferSource']['start'](0x0,_0x40ceae,_0x16c66b);
Infinity!==_0x4ff1d9&&(_0x9c287c['_endTimers'][_0xbf9a18['_id']]=setTimeout(_0x9c287c['_ended']['bind'](_0x9c287c,_0xbf9a18),_0x4ff1d9));
_0x1fa88d||setTimeout(function(){
_0x9c287c['_emit']('play',_0xbf9a18['_id']);
_0x9c287c['_loadQueue']();

},0x0);

},'running'===_0x2ef0be['state']?_0x58e0ec():(_0x9c287c['_playLock']=!0x0,_0x9c287c['once']('resume',_0x58e0ec),_0x9c287c['_clearTimer'](_0xbf9a18['_id']));
else{
var _0x139df4=function(){
_0x11b941['currentTime']=_0x40ceae;
_0x11b941['muted']=_0xbf9a18['_muted']||_0x9c287c['_muted']||_0x2ef0be['_muted']||_0x11b941['muted'];
_0x11b941['volume']=_0xbf9a18['_volume']*_0x2ef0be['volume']();
_0x11b941['playbackRate']=_0xbf9a18['_rate'];
try{
var _0xf96823=_0x11b941['play']();
_0xf96823&&'undefined'!==typeof Promise&&(_0xf96823 instanceof Promise||'function'===typeof _0xf96823['then'])?(_0x9c287c['_playLock']=!0x0,_0x38a408(),_0xf96823['then'](function(){
_0x9c287c['_playLock']=!0x1;
_0x11b941['_unlocked']=!0x0;
_0x1fa88d||(_0x9c287c['_emit']('play',_0xbf9a18['_id']),_0x9c287c['_loadQueue']());

})['catch'](function(){
_0x9c287c['_playLock']=!0x1;
_0x9c287c['_emit']('playerror',_0xbf9a18['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0xbf9a18['_ended']=!0x0;
_0xbf9a18['_paused']=!0x0;

})):_0x1fa88d||(_0x9c287c['_playLock']=!0x1,_0x38a408(),_0x9c287c['_emit']('play',_0xbf9a18['_id']),_0x9c287c['_loadQueue']());
_0x11b941['playbackRate']=_0xbf9a18['_rate'];
_0x11b941['paused']?_0x9c287c['_emit']('playerror',_0xbf9a18['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x1ebb02||_0xbf9a18['_loop']?_0x9c287c['_endTimers'][_0xbf9a18['_id']]=setTimeout(_0x9c287c['_ended']['bind'](_0x9c287c,_0xbf9a18),_0x4ff1d9):(_0x9c287c['_endTimers'][_0xbf9a18['_id']]=function(){
_0x9c287c['_ended'](_0xbf9a18);
_0x11b941['removeEventListener']('ended',_0x9c287c['_endTimers'][_0xbf9a18['_id']],!0x1);

},_0x11b941['addEventListener']('ended',_0x9c287c['_endTimers'][_0xbf9a18['_id']],!0x1));

}catch(_0x1bb6a0){
_0x9c287c['_emit']('playerror',_0xbf9a18['_id'],_0x1bb6a0);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x11b941['src']&&(_0x11b941['src']=_0x9c287c['_src'],_0x11b941['load']());
_0x58e0ec=window&&window['ejecta']||!_0x11b941['readyState']&&_0x2ef0be['_navigator']['isCocoonJS'];
if(0x3<=_0x11b941['readyState']||_0x58e0ec)_0x139df4();
else{
_0x9c287c['_playLock']=!0x0;
var _0xde4d77=function(){
_0x139df4();
_0x11b941['removeEventListener'](_0x2ef0be['_canPlayEvent'],_0xde4d77,!0x1);

};
_0x11b941['addEventListener'](_0x2ef0be['_canPlayEvent'],_0xde4d77,!0x1);
_0x9c287c['_clearTimer'](_0xbf9a18['_id']);

}
}return _0xbf9a18['_id'];

}
},'pause':function(_0x4366b7,_0x25cab7){
var _0xa719c4=this;
if('loaded'!==_0xa719c4['_state']||_0xa719c4['_playLock'])return _0xa719c4['_queue']['push']({
'event':'pause','action':function(){
_0xa719c4['pause'](_0x4366b7);

}
}),_0xa719c4;
for(var _0x510f7b=_0xa719c4['_getSoundIds'](_0x4366b7),_0x33c386=0x0;
_0x33c386<_0x510f7b['length'];
_0x33c386++){
_0xa719c4['_clearTimer'](_0x510f7b[_0x33c386]);
var _0x60fa83=_0xa719c4['_soundById'](_0x510f7b[_0x33c386]);
if(_0x60fa83&&!_0x60fa83['_paused']&&(_0x60fa83['_seek']=_0xa719c4['seek'](_0x510f7b[_0x33c386]),_0x60fa83['_rateSeek']=0x0,_0x60fa83['_paused']=!0x0,_0xa719c4['_stopFade'](_0x510f7b[_0x33c386]),_0x60fa83['_node']))if(_0xa719c4['_webAudio']){
if(!_0x60fa83['_node']['bufferSource'])continue;
'undefined'===typeof _0x60fa83['_node']['bufferSource']['stop']?_0x60fa83['_node']['bufferSource']['noteOff'](0x0):_0x60fa83['_node']['bufferSource']['stop'](0x0);
_0xa719c4['_cleanBuffer'](_0x60fa83['_node']);

}else(!isNaN(_0x60fa83['_node']['duration'])||Infinity===_0x60fa83['_node']['duration'])&&_0x60fa83['_node']['pause']();
_0x25cab7||_0xa719c4['_emit']('pause',_0x60fa83?_0x60fa83['_id']:null);

}return _0xa719c4;

},'stop':function(_0x43f219,_0x2cc32e){
var _0x3ec6bd=this;
if('loaded'!==_0x3ec6bd['_state']||_0x3ec6bd['_playLock'])return _0x3ec6bd['_queue']['push']({
'event':'stop','action':function(){
_0x3ec6bd['stop'](_0x43f219);

}
}),_0x3ec6bd;
for(var _0x430023=_0x3ec6bd['_getSoundIds'](_0x43f219),_0x282c53=0x0;
_0x282c53<_0x430023['length'];
_0x282c53++){
_0x3ec6bd['_clearTimer'](_0x430023[_0x282c53]);
var _0x27c640=_0x3ec6bd['_soundById'](_0x430023[_0x282c53]);
if(_0x27c640){
_0x27c640['_seek']=_0x27c640['_start']||0x0;
_0x27c640['_rateSeek']=0x0;
_0x27c640['_paused']=!0x0;
_0x27c640['_ended']=!0x0;
_0x3ec6bd['_stopFade'](_0x430023[_0x282c53]);
if(_0x27c640['_node'])if(_0x3ec6bd['_webAudio'])_0x27c640['_node']['bufferSource']&&('undefined'===typeof _0x27c640['_node']['bufferSource']['stop']?_0x27c640['_node']['bufferSource']['noteOff'](0x0):_0x27c640['_node']['bufferSource']['stop'](0x0),_0x3ec6bd['_cleanBuffer'](_0x27c640['_node']));
else if(!isNaN(_0x27c640['_node']['duration'])||Infinity===_0x27c640['_node']['duration'])_0x27c640['_node']['currentTime']=_0x27c640['_start']||0x0,_0x27c640['_node']['pause'](),Infinity===_0x27c640['_node']['duration']&&_0x3ec6bd['_clearSound'](_0x27c640['_node']);
_0x2cc32e||_0x3ec6bd['_emit']('stop',_0x27c640['_id']);

}
}return _0x3ec6bd;

},'mute':function(_0x21e747,_0xe02fce){
var _0x4d3a0e=this;
if('loaded'!==_0x4d3a0e['_state']||_0x4d3a0e['_playLock'])return _0x4d3a0e['_queue']['push']({
'event':'mute','action':function(){
_0x4d3a0e['mute'](_0x21e747,_0xe02fce);

}
}),_0x4d3a0e;
if('undefined'===typeof _0xe02fce)if('boolean'===typeof _0x21e747)_0x4d3a0e['_muted']=_0x21e747;
else return _0x4d3a0e['_muted'];
for(var _0x6db90d=_0x4d3a0e['_getSoundIds'](_0xe02fce),_0x58107a=0x0;
_0x58107a<_0x6db90d['length'];
_0x58107a++){
var _0x3dd4e2=_0x4d3a0e['_soundById'](_0x6db90d[_0x58107a]);
_0x3dd4e2&&(_0x3dd4e2['_muted']=_0x21e747,_0x3dd4e2['_interval']&&_0x4d3a0e['_stopFade'](_0x3dd4e2['_id']),_0x4d3a0e['_webAudio']&&_0x3dd4e2['_node']?_0x3dd4e2['_node']['gain']['setValueAtTime'](_0x21e747?0x0:_0x3dd4e2['_volume'],_0x2ef0be['ctx']['currentTime']):_0x3dd4e2['_node']&&(_0x3dd4e2['_node']['muted']=_0x2ef0be['_muted']?!0x0:_0x21e747),_0x4d3a0e['_emit']('mute',_0x3dd4e2['_id']));

}return _0x4d3a0e;

},'volume':function(){
var _0x756c45=this,_0x504a30=arguments,_0x4135d3,_0x3a47b1;
if(0x0===_0x504a30['length'])return _0x756c45['_volume'];
0x1===_0x504a30['length']||0x2===_0x504a30['length']&&'undefined'===typeof _0x504a30[0x1]?0x0<=_0x756c45['_getSoundIds']()['indexOf'](_0x504a30[0x0])?_0x3a47b1=parseInt(_0x504a30[0x0],0xa):_0x4135d3=parseFloat(_0x504a30[0x0]):0x2<=_0x504a30['length']&&(_0x4135d3=parseFloat(_0x504a30[0x0]),_0x3a47b1=parseInt(_0x504a30[0x1],0xa));
var _0x4fd897;
if('undefined'!==typeof _0x4135d3&&0x0<=_0x4135d3&&0x1>=_0x4135d3){
if('loaded'!==_0x756c45['_state']||_0x756c45['_playLock'])return _0x756c45['_queue']['push']({
'event':'volume','action':function(){
_0x756c45['volume']['apply'](_0x756c45,_0x504a30);

}
}),_0x756c45;
'undefined'===typeof _0x3a47b1&&(_0x756c45['_volume']=_0x4135d3);
_0x3a47b1=_0x756c45['_getSoundIds'](_0x3a47b1);
for(var _0x51c8e9=0x0;
_0x51c8e9<_0x3a47b1['length'];
_0x51c8e9++)if(_0x4fd897=_0x756c45['_soundById'](_0x3a47b1[_0x51c8e9]))_0x4fd897['_volume']=_0x4135d3,_0x504a30[0x2]||_0x756c45['_stopFade'](_0x3a47b1[_0x51c8e9]),_0x756c45['_webAudio']&&_0x4fd897['_node']&&!_0x4fd897['_muted']?_0x4fd897['_node']['gain']['setValueAtTime'](_0x4135d3,_0x2ef0be['ctx']['currentTime']):_0x4fd897['_node']&&!_0x4fd897['_muted']&&(_0x4fd897['_node']['volume']=_0x4135d3*_0x2ef0be['volume']()),_0x756c45['_emit']('volume',_0x4fd897['_id']);

}else return(_0x4fd897=_0x3a47b1?_0x756c45['_soundById'](_0x3a47b1):_0x756c45['_sounds'][0x0])?_0x4fd897['_volume']:0x0;
return _0x756c45;

},'fade':function(_0x2bc7e3,_0x193302,_0x15b1b1,_0x29c087){
var _0x254b66=this;
if('loaded'!==_0x254b66['_state']||_0x254b66['_playLock'])return _0x254b66['_queue']['push']({
'event':'fade','action':function(){
_0x254b66['fade'](_0x2bc7e3,_0x193302,_0x15b1b1,_0x29c087);

}
}),_0x254b66;
_0x2bc7e3=parseFloat(_0x2bc7e3);
_0x193302=parseFloat(_0x193302);
_0x15b1b1=parseFloat(_0x15b1b1);
_0x254b66['volume'](_0x2bc7e3,_0x29c087);
for(var _0x27a492=_0x254b66['_getSoundIds'](_0x29c087),_0x1c02b2=0x0;
_0x1c02b2<_0x27a492['length'];
_0x1c02b2++){
var _0x10c551=_0x254b66['_soundById'](_0x27a492[_0x1c02b2]);
if(_0x10c551){
_0x29c087||_0x254b66['_stopFade'](_0x27a492[_0x1c02b2]);
if(_0x254b66['_webAudio']&&!_0x10c551['_muted']){
var _0x23f3dc=_0x2ef0be['ctx']['currentTime'],_0x46b7b6=_0x23f3dc+_0x15b1b1/0x3e8;
_0x10c551['_volume']=_0x2bc7e3;
_0x10c551['_node']['gain']['setValueAtTime'](_0x2bc7e3,_0x23f3dc);
_0x10c551['_node']['gain']['linearRampToValueAtTime'](_0x193302,_0x46b7b6);

}_0x254b66['_startFadeInterval'](_0x10c551,_0x2bc7e3,_0x193302,_0x15b1b1,_0x27a492[_0x1c02b2],'undefined'===typeof _0x29c087);

}
}return _0x254b66;

},'_startFadeInterval':function(_0x5cfbdd,_0x1eaf05,_0x4e9a81,_0x3d2982,_0x325fa7,_0x4795ec){
var _0x739c97=this,_0x3132ed=_0x1eaf05,_0x10f9d7=_0x4e9a81-_0x1eaf05;
_0x325fa7=Math['abs'](_0x10f9d7/0.01);
_0x325fa7=Math['max'](0x4,0x0<_0x325fa7?_0x3d2982/_0x325fa7:_0x3d2982);
var _0x372ddb=Date['now']();
_0x5cfbdd['_fadeTo']=_0x4e9a81;
_0x5cfbdd['_interval']=setInterval(function(){
var _0x5b597d=(Date['now']()-_0x372ddb)/_0x3d2982;
_0x372ddb=Date['now']();
_0x3132ed+=_0x10f9d7*_0x5b597d;
_0x3132ed=Math['max'](0x0,_0x3132ed);
_0x3132ed=Math['min'](0x1,_0x3132ed);
_0x3132ed=Math['round'](0x64*_0x3132ed)/0x64;
_0x739c97['_webAudio']?_0x5cfbdd['_volume']=_0x3132ed:_0x739c97['volume'](_0x3132ed,_0x5cfbdd['_id'],!0x0);
_0x4795ec&&(_0x739c97['_volume']=_0x3132ed);
if(_0x4e9a81<_0x1eaf05&&_0x3132ed<=_0x4e9a81||_0x4e9a81>_0x1eaf05&&_0x3132ed>=_0x4e9a81)clearInterval(_0x5cfbdd['_interval']),_0x5cfbdd['_interval']=null,_0x5cfbdd['_fadeTo']=null,_0x739c97['volume'](_0x4e9a81,_0x5cfbdd['_id']),_0x739c97['_emit']('fade',_0x5cfbdd['_id']);

},_0x325fa7);

},'_stopFade':function(_0x3c64a1){
var _0x46f4df=this['_soundById'](_0x3c64a1);
_0x46f4df&&_0x46f4df['_interval']&&(this['_webAudio']&&_0x46f4df['_node']['gain']['cancelScheduledValues'](_0x2ef0be['ctx']['currentTime']),clearInterval(_0x46f4df['_interval']),_0x46f4df['_interval']=null,this['volume'](_0x46f4df['_fadeTo'],_0x3c64a1),_0x46f4df['_fadeTo']=null,this['_emit']('fade',_0x3c64a1));
return this;

},'loop':function(){
var _0x34cef8=arguments,_0x2cf201,_0x425c08;
if(0x0===_0x34cef8['length'])return this['_loop'];
if(0x1===_0x34cef8['length'])if('boolean'===typeof _0x34cef8[0x0])this['_loop']=_0x2cf201=_0x34cef8[0x0];
else return(_0x34cef8=this['_soundById'](parseInt(_0x34cef8[0x0],0xa)))?_0x34cef8['_loop']:!0x1;
else 0x2===_0x34cef8['length']&&(_0x2cf201=_0x34cef8[0x0],_0x425c08=parseInt(_0x34cef8[0x1],0xa));
_0x425c08=this['_getSoundIds'](_0x425c08);
for(var _0x2b3997=0x0;
_0x2b3997<_0x425c08['length'];
_0x2b3997++)if(_0x34cef8=this['_soundById'](_0x425c08[_0x2b3997]))if(_0x34cef8['_loop']=_0x2cf201,this['_webAudio']&&_0x34cef8['_node']&&_0x34cef8['_node']['bufferSource']&&(_0x34cef8['_node']['bufferSource']['loop']=_0x2cf201))_0x34cef8['_node']['bufferSource']['loopStart']=_0x34cef8['_start']||0x0,_0x34cef8['_node']['bufferSource']['loopEnd']=_0x34cef8['_stop'];
return this;

},'rate':function(){
var _0x2accaa=this,_0x230a9f=arguments,_0x300446,_0x3370dc;
0x0===_0x230a9f['length']?_0x3370dc=_0x2accaa['_sounds'][0x0]['_id']:0x1===_0x230a9f['length']?0x0<=_0x2accaa['_getSoundIds']()['indexOf'](_0x230a9f[0x0])?_0x3370dc=parseInt(_0x230a9f[0x0],0xa):_0x300446=parseFloat(_0x230a9f[0x0]):0x2===_0x230a9f['length']&&(_0x300446=parseFloat(_0x230a9f[0x0]),_0x3370dc=parseInt(_0x230a9f[0x1],0xa));
var _0x8fa1e0;
if('number'===typeof _0x300446){
if('loaded'!==_0x2accaa['_state']||_0x2accaa['_playLock'])return _0x2accaa['_queue']['push']({
'event':'rate','action':function(){
_0x2accaa['rate']['apply'](_0x2accaa,_0x230a9f);

}
}),_0x2accaa;
'undefined'===typeof _0x3370dc&&(_0x2accaa['_rate']=_0x300446);
_0x3370dc=_0x2accaa['_getSoundIds'](_0x3370dc);
for(var _0x2c26ca=0x0;
_0x2c26ca<_0x3370dc['length'];
_0x2c26ca++)if(_0x8fa1e0=_0x2accaa['_soundById'](_0x3370dc[_0x2c26ca])){
_0x2accaa['playing'](_0x3370dc[_0x2c26ca])&&(_0x8fa1e0['_rateSeek']=_0x2accaa['seek'](_0x3370dc[_0x2c26ca]),_0x8fa1e0['_playStart']=_0x2accaa['_webAudio']?_0x2ef0be['ctx']['currentTime']:_0x8fa1e0['_playStart']);
_0x8fa1e0['_rate']=_0x300446;
_0x2accaa['_webAudio']&&_0x8fa1e0['_node']&&_0x8fa1e0['_node']['bufferSource']?_0x8fa1e0['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x300446,_0x2ef0be['ctx']['currentTime']):_0x8fa1e0['_node']&&(_0x8fa1e0['_node']['playbackRate']=_0x300446);
var _0x249861=_0x2accaa['seek'](_0x3370dc[_0x2c26ca]),_0x249861=0x3e8*((_0x2accaa['_sprite'][_0x8fa1e0['_sprite']][0x0]+_0x2accaa['_sprite'][_0x8fa1e0['_sprite']][0x1])/0x3e8-_0x249861)/Math['abs'](_0x8fa1e0['_rate']);
if(_0x2accaa['_endTimers'][_0x3370dc[_0x2c26ca]]||!_0x8fa1e0['_paused'])_0x2accaa['_clearTimer'](_0x3370dc[_0x2c26ca]),_0x2accaa['_endTimers'][_0x3370dc[_0x2c26ca]]=setTimeout(_0x2accaa['_ended']['bind'](_0x2accaa,_0x8fa1e0),_0x249861);
_0x2accaa['_emit']('rate',_0x8fa1e0['_id']);

}
}else return(_0x8fa1e0=_0x2accaa['_soundById'](_0x3370dc))?_0x8fa1e0['_rate']:_0x2accaa['_rate'];
return _0x2accaa;

},'seek':function(){
var _0x3d8fcb=this,_0x3040e2=arguments,_0x5e3f4e,_0xe89d28;
0x0===_0x3040e2['length']?_0xe89d28=_0x3d8fcb['_sounds'][0x0]['_id']:0x1===_0x3040e2['length']?0x0<=_0x3d8fcb['_getSoundIds']()['indexOf'](_0x3040e2[0x0])?_0xe89d28=parseInt(_0x3040e2[0x0],0xa):_0x3d8fcb['_sounds']['length']&&(_0xe89d28=_0x3d8fcb['_sounds'][0x0]['_id'],_0x5e3f4e=parseFloat(_0x3040e2[0x0])):0x2===_0x3040e2['length']&&(_0x5e3f4e=parseFloat(_0x3040e2[0x0]),_0xe89d28=parseInt(_0x3040e2[0x1],0xa));
if('undefined'===typeof _0xe89d28)return _0x3d8fcb;
if('loaded'!==_0x3d8fcb['_state']||_0x3d8fcb['_playLock'])return _0x3d8fcb['_queue']['push']({
'event':'seek','action':function(){
_0x3d8fcb['seek']['apply'](_0x3d8fcb,_0x3040e2);

}
}),_0x3d8fcb;
var _0x3557c8=_0x3d8fcb['_soundById'](_0xe89d28);
if(_0x3557c8)if('number'===typeof _0x5e3f4e&&0x0<=_0x5e3f4e){
var _0x1285d9=_0x3d8fcb['playing'](_0xe89d28);
_0x1285d9&&_0x3d8fcb['pause'](_0xe89d28,!0x0);
_0x3557c8['_seek']=_0x5e3f4e;
_0x3557c8['_ended']=!0x1;
_0x3d8fcb['_clearTimer'](_0xe89d28);
!_0x3d8fcb['_webAudio']&&_0x3557c8['_node']&&!isNaN(_0x3557c8['_node']['duration'])&&(_0x3557c8['_node']['currentTime']=_0x5e3f4e);
var _0x47ba52=function(){
_0x3d8fcb['_emit']('seek',_0xe89d28);
_0x1285d9&&_0x3d8fcb['play'](_0xe89d28,!0x0);

};
if(_0x1285d9&&!_0x3d8fcb['_webAudio']){
var _0x4e7893=function(){
_0x3d8fcb['_playLock']?setTimeout(_0x4e7893,0x0):_0x47ba52();

};
setTimeout(_0x4e7893,0x0);

}else _0x47ba52();

}else return _0x3d8fcb['_webAudio']?(_0x5e3f4e=_0x3d8fcb['playing'](_0xe89d28)?_0x2ef0be['ctx']['currentTime']-_0x3557c8['_playStart']:0x0,_0x3557c8['_seek']+((_0x3557c8['_rateSeek']?_0x3557c8['_rateSeek']-_0x3557c8['_seek']:0x0)+_0x5e3f4e*Math['abs'](_0x3557c8['_rate']))):_0x3557c8['_node']['currentTime'];
return _0x3d8fcb;

},'playing':function(_0x2757c2){
if('number'===typeof _0x2757c2)return(_0x2757c2=this['_soundById'](_0x2757c2))?!_0x2757c2['_paused']:!0x1;
for(_0x2757c2=0x0;
_0x2757c2<this['_sounds']['length'];
_0x2757c2++)if(!this['_sounds'][_0x2757c2]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x1432f6){
var _0x435c1f=this['_duration'];
(_0x1432f6=this['_soundById'](_0x1432f6))&&(_0x435c1f=this['_sprite'][_0x1432f6['_sprite']][0x1]/0x3e8);
return _0x435c1f;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0xdb3193=this['_sounds'],_0x3d72ab=0x0;
_0x3d72ab<_0xdb3193['length'];
_0x3d72ab++)_0xdb3193[_0x3d72ab]['_paused']||this['stop'](_0xdb3193[_0x3d72ab]['_id']),this['_webAudio']||(this['_clearSound'](_0xdb3193[_0x3d72ab]['_node']),_0xdb3193[_0x3d72ab]['_node']['removeEventListener']('error',_0xdb3193[_0x3d72ab]['_errorFn'],!0x1),_0xdb3193[_0x3d72ab]['_node']['removeEventListener'](_0x2ef0be['_canPlayEvent'],_0xdb3193[_0x3d72ab]['_loadFn'],!0x1),_0x2ef0be['_releaseHtml5Audio'](_0xdb3193[_0x3d72ab]['_node'])),delete _0xdb3193[_0x3d72ab]['_node'],this['_clearTimer'](_0xdb3193[_0x3d72ab]['_id']);
_0x3d72ab=_0x2ef0be['_howls']['indexOf'](this);
0x0<=_0x3d72ab&&_0x2ef0be['_howls']['splice'](_0x3d72ab,0x1);
_0xdb3193=!0x0;
for(_0x3d72ab=0x0;
_0x3d72ab<_0x2ef0be['_howls']['length'];
_0x3d72ab++)if(_0x2ef0be['_howls'][_0x3d72ab]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x2ef0be['_howls'][_0x3d72ab]['_src'])){
_0xdb3193=!0x1;
break;

}_0x9fda09&&_0xdb3193&&delete _0x9fda09[this['_src']];
_0x2ef0be['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0xbf7f07,_0x440fac,_0x293683,_0x4903ec){
_0xbf7f07=this['_on'+_0xbf7f07];
'function'===typeof _0x440fac&&_0xbf7f07['push'](_0x4903ec?{
'id':_0x293683,'fn':_0x440fac,'once':_0x4903ec
}:{
'id':_0x293683,'fn':_0x440fac
});
return this;

},'off':function(_0x5edfd0,_0x54bb44,_0x4c7d83){
var _0x6bb97a=this['_on'+_0x5edfd0],_0x42bd8c=0x0;
'number'===typeof _0x54bb44&&(_0x4c7d83=_0x54bb44,_0x54bb44=null);
if(_0x54bb44||_0x4c7d83)for(_0x42bd8c=0x0;
_0x42bd8c<_0x6bb97a['length'];
_0x42bd8c++){
if(_0x5edfd0=_0x4c7d83===_0x6bb97a[_0x42bd8c]['id'],_0x54bb44===_0x6bb97a[_0x42bd8c]['fn']&&_0x5edfd0||!_0x54bb44&&_0x5edfd0){
_0x6bb97a['splice'](_0x42bd8c,0x1);
break;

}
}else if(_0x5edfd0)this['_on'+_0x5edfd0]=[];
else{
_0x54bb44=Object['keys'](this);
for(_0x42bd8c=0x0;
_0x42bd8c<_0x54bb44['length'];
_0x42bd8c++)0x0===_0x54bb44[_0x42bd8c]['indexOf']('_on')&&Array['isArray'](this[_0x54bb44[_0x42bd8c]])&&(this[_0x54bb44[_0x42bd8c]]=[]);

}return this;

},'once':function(_0x23aae4,_0x27a196,_0x4ad149){
this['on'](_0x23aae4,_0x27a196,_0x4ad149,0x1);
return this;

},'_emit':function(_0x4beb32,_0x382e5e,_0x2408e3){
for(var _0x1fef31=this['_on'+_0x4beb32],_0x4adc35=_0x1fef31['length']-0x1;
0x0<=_0x4adc35;
_0x4adc35--)if(!_0x1fef31[_0x4adc35]['id']||_0x1fef31[_0x4adc35]['id']===_0x382e5e||'load'===_0x4beb32)setTimeout(function(_0x11c941){
_0x11c941['call'](this,_0x382e5e,_0x2408e3);

}['bind'](this,_0x1fef31[_0x4adc35]['fn']),0x0),_0x1fef31[_0x4adc35]['once']&&this['off'](_0x4beb32,_0x1fef31[_0x4adc35]['fn'],_0x1fef31[_0x4adc35]['id']);
this['_loadQueue'](_0x4beb32);
return this;

},'_loadQueue':function(_0xf312ff){
if(0x0<this['_queue']['length']){
var _0x46cf21=this['_queue'][0x0];
_0x46cf21['event']===_0xf312ff&&(this['_queue']['shift'](),this['_loadQueue']());
_0xf312ff||_0x46cf21['action']();

}return this;

},'_ended':function(_0x5d282b){
var _0x207ee2=_0x5d282b['_sprite'];
if(!this['_webAudio']&&_0x5d282b['_node']&&!_0x5d282b['_node']['paused']&&!_0x5d282b['_node']['ended']&&_0x5d282b['_node']['currentTime']<_0x5d282b['_stop'])return setTimeout(this['_ended']['bind'](this,_0x5d282b),0x64),this;
_0x207ee2=!(!_0x5d282b['_loop']&&!this['_sprite'][_0x207ee2][0x2]);
this['_emit']('end',_0x5d282b['_id']);
!this['_webAudio']&&_0x207ee2&&this['stop'](_0x5d282b['_id'],!0x0)['play'](_0x5d282b['_id']);
if(this['_webAudio']&&_0x207ee2){
this['_emit']('play',_0x5d282b['_id']);
_0x5d282b['_seek']=_0x5d282b['_start']||0x0;
_0x5d282b['_rateSeek']=0x0;
_0x5d282b['_playStart']=_0x2ef0be['ctx']['currentTime'];
var _0x2745ed=0x3e8*(_0x5d282b['_stop']-_0x5d282b['_start'])/Math['abs'](_0x5d282b['_rate']);
this['_endTimers'][_0x5d282b['_id']]=setTimeout(this['_ended']['bind'](this,_0x5d282b),_0x2745ed);

}this['_webAudio']&&!_0x207ee2&&(_0x5d282b['_paused']=!0x0,_0x5d282b['_ended']=!0x0,_0x5d282b['_seek']=_0x5d282b['_start']||0x0,_0x5d282b['_rateSeek']=0x0,this['_clearTimer'](_0x5d282b['_id']),this['_cleanBuffer'](_0x5d282b['_node']),_0x2ef0be['_autoSuspend']());
!this['_webAudio']&&!_0x207ee2&&this['stop'](_0x5d282b['_id'],!0x0);
return this;

},'_clearTimer':function(_0x244d3e){
if(this['_endTimers'][_0x244d3e]){
if('function'!==typeof this['_endTimers'][_0x244d3e])clearTimeout(this['_endTimers'][_0x244d3e]);
else{
var _0xeca077=this['_soundById'](_0x244d3e);
_0xeca077&&_0xeca077['_node']&&_0xeca077['_node']['removeEventListener']('ended',this['_endTimers'][_0x244d3e],!0x1);

}delete this['_endTimers'][_0x244d3e];

}return this;

},'_soundById':function(_0x2df55c){
for(var _0x3f748c=0x0;
_0x3f748c<this['_sounds']['length'];
_0x3f748c++)if(_0x2df55c===this['_sounds'][_0x3f748c]['_id'])return this['_sounds'][_0x3f748c];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x1fe1cf=0x0;
_0x1fe1cf<this['_sounds']['length'];
_0x1fe1cf++)if(this['_sounds'][_0x1fe1cf]['_ended'])return this['_sounds'][_0x1fe1cf]['reset']();
return new _0x475d9b(this);

},'_drain':function(){
var _0x505c70=this['_pool'],_0x58d8d5=0x0,_0xeced67=0x0;
if(!(this['_sounds']['length']<_0x505c70)){
for(_0xeced67=0x0;
_0xeced67<this['_sounds']['length'];
_0xeced67++)this['_sounds'][_0xeced67]['_ended']&&_0x58d8d5++;
for(_0xeced67=this['_sounds']['length']-0x1;
0x0<=_0xeced67&&!(_0x58d8d5<=_0x505c70);
_0xeced67--)this['_sounds'][_0xeced67]['_ended']&&(this['_webAudio']&&this['_sounds'][_0xeced67]['_node']&&this['_sounds'][_0xeced67]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0xeced67,0x1),_0x58d8d5--);

}
},'_getSoundIds':function(_0x4ffdb4){
if('undefined'===typeof _0x4ffdb4){
_0x4ffdb4=[];
for(var _0x487e66=0x0;
_0x487e66<this['_sounds']['length'];
_0x487e66++)_0x4ffdb4['push'](this['_sounds'][_0x487e66]['_id']);
return _0x4ffdb4;

}return[_0x4ffdb4];

},'_refreshBuffer':function(_0x141113){
_0x2ef0be['ctx']||_0x19716f();
_0x141113['_node']['bufferSource']=_0x2ef0be['ctx']['createBufferSource']();
_0x141113['_node']['bufferSource']['buffer']=_0x9fda09[this['_src']];
_0x141113['_panner']?_0x141113['_node']['bufferSource']['connect'](_0x141113['_panner']):_0x141113['_node']['bufferSource']['connect'](_0x141113['_node']);
if(_0x141113['_node']['bufferSource']['loop']=_0x141113['_loop'])_0x141113['_node']['bufferSource']['loopStart']=_0x141113['_start']||0x0,_0x141113['_node']['bufferSource']['loopEnd']=_0x141113['_stop']||0x0;
_0x141113['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x141113['_rate'],_0x2ef0be['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x308004){
var _0x4c9a76=_0x2ef0be['_navigator']&&0x0<=_0x2ef0be['_navigator']['vendor']['indexOf']('Apple');
if(_0x2ef0be['_scratchBuffer']&&_0x308004['bufferSource']&&(_0x308004['bufferSource']['onended']=null,_0x308004['bufferSource']['disconnect'](0x0),_0x4c9a76))try{
_0x308004['bufferSource']['buffer']=_0x2ef0be['_scratchBuffer'];

}catch(_0x5e41c7){

}_0x308004['bufferSource']=null;
return this;

},'_clearSound':function(_0x3552c4){
/MSIE |Trident\//['test'](_0x2ef0be['_navigator']&&_0x2ef0be['_navigator']['userAgent'])||(_0x3552c4['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x475d9b=function(_0x49a904){
this['_parent']=_0x49a904;
this['init']();

};
_0x475d9b['prototype']={
'init':function(){
var _0x31c8b9=this['_parent'];
this['_muted']=_0x31c8b9['_muted'];
this['_loop']=_0x31c8b9['_loop'];
this['_volume']=_0x31c8b9['_volume'];
this['_rate']=_0x31c8b9['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x2ef0be['_counter'];
_0x31c8b9['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x258fce=this['_parent'],_0x3912a6=_0x2ef0be['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x258fce['_webAudio']?(_0x2ef0be['ctx']||_0x19716f(),this['_node']='undefined'===typeof _0x2ef0be['ctx']['createGain']?_0x2ef0be['ctx']['createGainNode']():_0x2ef0be['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x3912a6,_0x2ef0be['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x2ef0be['masterGain'])):(this['_node']=_0x2ef0be['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x2ef0be['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x258fce['_src'],this['_node']['preload']='auto',this['_node']['volume']=_0x3912a6*_0x2ef0be['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x2bce3b=this['_parent'];
this['_muted']=_0x2bce3b['_muted'];
this['_loop']=_0x2bce3b['_loop'];
this['_volume']=_0x2bce3b['_volume'];
this['_rate']=_0x2bce3b['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x2ef0be['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x16fa65=this['_parent'];
_0x16fa65['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x16fa65['_sprite'])['length']&&(_0x16fa65['_sprite']={
'__default':[0x0,0x3e8*_0x16fa65['_duration']]
});
'loaded'!==_0x16fa65['_state']&&(_0x16fa65['_state']='loaded',_0x16fa65['_emit']('load'),_0x16fa65['_loadQueue']());
this['_node']['removeEventListener'](_0x2ef0be['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x9fda09={

},_0x5d59db=function(_0x4f99e6,_0x4aea30){
var _0x5075e8=function(){
_0x4aea30['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x4740eb=function(_0x371961){
_0x371961&&0x0<_0x4aea30['_sounds']['length']?(_0x9fda09[_0x4aea30['_src']]=_0x371961,_0x48b088(_0x4aea30,_0x371961)):_0x5075e8();

};
'undefined'!==typeof Promise&&0x1===_0x2ef0be['ctx']['decodeAudioData']['length']?_0x2ef0be['ctx']['decodeAudioData'](_0x4f99e6)['then'](_0x4740eb)['catch'](_0x5075e8):_0x2ef0be['ctx']['decodeAudioData'](_0x4f99e6,_0x4740eb,_0x5075e8);

},_0x48b088=function(_0x520107,_0x347c97){
_0x347c97&&!_0x520107['_duration']&&(_0x520107['_duration']=_0x347c97['duration']);
0x0===Object['keys'](_0x520107['_sprite'])['length']&&(_0x520107['_sprite']={
'__default':[0x0,0x3e8*_0x520107['_duration']]
});
'loaded'!==_0x520107['_state']&&(_0x520107['_state']='loaded',_0x520107['_emit']('load'),_0x520107['_loadQueue']());

},_0x19716f=function(){
if(_0x2ef0be['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x2ef0be['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x2ef0be['ctx']=new webkitAudioContext():_0x2ef0be['usingWebAudio']=!0x1;

}catch(_0x3d2e3d){
_0x2ef0be['usingWebAudio']=!0x1;

}_0x2ef0be['ctx']||(_0x2ef0be['usingWebAudio']=!0x1);
var _0x325f64=/iP(hone|od|ad)/['test'](_0x2ef0be['_navigator']&&_0x2ef0be['_navigator']['platform']),_0x3645dd=_0x2ef0be['_navigator']&&_0x2ef0be['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x3645dd=_0x3645dd?parseInt(_0x3645dd[0x1],0xa):null;
if(_0x325f64&&_0x3645dd&&0x9>_0x3645dd&&(_0x325f64=/safari/['test'](_0x2ef0be['_navigator']&&_0x2ef0be['_navigator']['userAgent']['toLowerCase']()),_0x2ef0be['_navigator']&&_0x2ef0be['_navigator']['standalone']&&!_0x325f64||_0x2ef0be['_navigator']&&!_0x2ef0be['_navigator']['standalone']&&!_0x325f64))_0x2ef0be['usingWebAudio']=!0x1;
_0x2ef0be['usingWebAudio']&&(_0x2ef0be['masterGain']='undefined'===typeof _0x2ef0be['ctx']['createGain']?_0x2ef0be['ctx']['createGainNode']():_0x2ef0be['ctx']['createGain'](),_0x2ef0be['masterGain']['gain']['setValueAtTime'](_0x2ef0be['_muted']?0x0:0x1,_0x2ef0be['ctx']['currentTime']),_0x2ef0be['masterGain']['connect'](_0x2ef0be['ctx']['destination']));
_0x2ef0be['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x2ef0be,'Howl':_0x2598ae
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x2ef0be,exports['Howl']=_0x2598ae);
'undefined'!==typeof window?(window['HowlerGlobal']=_0x28644c,window['Howler']=_0x2ef0be,window['Howl']=_0x2598ae,window['Sound']=_0x475d9b):'undefined'!==typeof global&&(global['HowlerGlobal']=_0x28644c,global['Howler']=_0x2ef0be,global['Howl']=_0x2598ae,global['Sound']=_0x475d9b);

}());
(function(){
var _0x133ef3=function(){
var _0x147d1b=!![];
return function(_0x5c02b8,_0x48644b){
var _0x5a50d7=_0x147d1b?function(){
if(_0x48644b){
var _0x761507=_0x48644b['apply'](_0x5c02b8,arguments);
_0x48644b=null;
return _0x761507;

}
}:function(){

};
_0x147d1b=![];
return _0x5a50d7;

};

}();
var _0x31a0a8=_0x133ef3(this,function(){
var _0x5d8da3=function(){
var _0x2aa57c=_0x5d8da3['constructor']('return\x20/\x22\x20+\x20this\x20+\x20\x22/')()['compile']('^([^\x20]+(\x20+[^\x20]+)+)+[^\x20]
}');
return!_0x2aa57c['test'](_0x31a0a8);

};
return _0x5d8da3();

});
_0x31a0a8();
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x288d89){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x14081d=this['_howls']['length']-0x1;
0x0<=_0x14081d;
_0x14081d--)this['_howls'][_0x14081d]['stereo'](_0x288d89);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x2d8e14,_0x7358c4,_0x8421be){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x7358c4='number'!==typeof _0x7358c4?this['_pos'][0x1]:_0x7358c4;
_0x8421be='number'!==typeof _0x8421be?this['_pos'][0x2]:_0x8421be;
if('number'===typeof _0x2d8e14)this['_pos']=[_0x2d8e14,_0x7358c4,_0x8421be],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0xd6cbba,_0x29a2fa,_0x2eb924,_0x4e01db,_0x28f92c,_0xbaf64d){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x566ec9=this['_orientation'];
_0x29a2fa='number'!==typeof _0x29a2fa?_0x566ec9[0x1]:_0x29a2fa;
_0x2eb924='number'!==typeof _0x2eb924?_0x566ec9[0x2]:_0x2eb924;
_0x4e01db='number'!==typeof _0x4e01db?_0x566ec9[0x3]:_0x4e01db;
_0x28f92c='number'!==typeof _0x28f92c?_0x566ec9[0x4]:_0x28f92c;
_0xbaf64d='number'!==typeof _0xbaf64d?_0x566ec9[0x5]:_0xbaf64d;
if('number'===typeof _0xd6cbba)this['_orientation']=[_0xd6cbba,_0x29a2fa,_0x2eb924,_0x4e01db,_0x28f92c,_0xbaf64d],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0xd6cbba,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x29a2fa,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x2eb924,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0xd6cbba,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x29a2fa,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x2eb924,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0xd6cbba,_0x29a2fa,_0x2eb924,_0x4e01db,_0x28f92c,_0xbaf64d);
else return _0x566ec9;
return this;

};
var _0xd2327=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x1afb93){
this['_orientation']=_0x1afb93['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x1afb93['stereo']||null;
this['_pos']=_0x1afb93['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x1afb93['coneInnerAngle']?_0x1afb93['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x1afb93['coneOuterAngle']?_0x1afb93['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x1afb93['coneOuterGain']?_0x1afb93['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x1afb93['distanceModel']?_0x1afb93['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x1afb93['maxDistance']?_0x1afb93['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x1afb93['panningModel']?_0x1afb93['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x1afb93['refDistance']?_0x1afb93['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x1afb93['rolloffFactor']?_0x1afb93['rolloffFactor']:0x1
};
this['_onstereo']=_0x1afb93['onstereo']?[{
'fn':_0x1afb93['onstereo']
}]:[];
this['_onpos']=_0x1afb93['onpos']?[{
'fn':_0x1afb93['onpos']
}]:[];
this['_onorientation']=_0x1afb93['onorientation']?[{
'fn':_0x1afb93['onorientation']
}]:[];
return _0xd2327['call'](this,_0x1afb93);

};
Howl['prototype']['stereo']=function(_0x17a48c,_0x3abcc2){
var _0x758a89=this;
if(!_0x758a89['_webAudio'])return _0x758a89;
if('loaded'!==_0x758a89['_state'])return _0x758a89['_queue']['push']({
'event':'stereo','action':function(){
_0x758a89['stereo'](_0x17a48c,_0x3abcc2);

}
}),_0x758a89;
var _0x19b7ae='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x3abcc2)if('number'===typeof _0x17a48c)_0x758a89['_stereo']=_0x17a48c,_0x758a89['_pos']=[_0x17a48c,0x0,0x0];
else return _0x758a89['_stereo'];
for(var _0x2c2e9a=_0x758a89['_getSoundIds'](_0x3abcc2),_0x4aee15=0x0;
_0x4aee15<_0x2c2e9a['length'];
_0x4aee15++){
var _0xddd167=_0x758a89['_soundById'](_0x2c2e9a[_0x4aee15]);
if(_0xddd167)if('number'===typeof _0x17a48c)_0xddd167['_stereo']=_0x17a48c,_0xddd167['_pos']=[_0x17a48c,0x0,0x0],_0xddd167['_node']&&(_0xddd167['_pannerAttr']['panningModel']='equalpower',(!_0xddd167['_panner']||!_0xddd167['_panner']['pan'])&&_0xbc4b6b(_0xddd167,_0x19b7ae),'spatial'===_0x19b7ae?'undefined'!==typeof _0xddd167['_panner']['positionX']?(_0xddd167['_panner']['positionX']['setValueAtTime'](_0x17a48c,Howler['ctx']['currentTime']),_0xddd167['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0xddd167['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0xddd167['_panner']['setPosition'](_0x17a48c,0x0,0x0):_0xddd167['_panner']['pan']['setValueAtTime'](_0x17a48c,Howler['ctx']['currentTime'])),_0x758a89['_emit']('stereo',_0xddd167['_id']);
else return _0xddd167['_stereo'];

}return _0x758a89;

};
Howl['prototype']['pos']=function(_0x5d348e,_0x176984,_0x4e184b,_0x1e6885){
var _0x435972=this;
if(!_0x435972['_webAudio'])return _0x435972;
if('loaded'!==_0x435972['_state'])return _0x435972['_queue']['push']({
'event':'pos','action':function(){
_0x435972['pos'](_0x5d348e,_0x176984,_0x4e184b,_0x1e6885);

}
}),_0x435972;
_0x176984='number'!==typeof _0x176984?0x0:_0x176984;
_0x4e184b='number'!==typeof _0x4e184b?-0.5:_0x4e184b;
if('undefined'===typeof _0x1e6885)if('number'===typeof _0x5d348e)_0x435972['_pos']=[_0x5d348e,_0x176984,_0x4e184b];
else return _0x435972['_pos'];
for(var _0x38c0f7=_0x435972['_getSoundIds'](_0x1e6885),_0x253b88=0x0;
_0x253b88<_0x38c0f7['length'];
_0x253b88++){
var _0x426d78=_0x435972['_soundById'](_0x38c0f7[_0x253b88]);
if(_0x426d78)if('number'===typeof _0x5d348e)_0x426d78['_pos']=[_0x5d348e,_0x176984,_0x4e184b],_0x426d78['_node']&&((!_0x426d78['_panner']||_0x426d78['_panner']['pan'])&&_0xbc4b6b(_0x426d78,'spatial'),'undefined'!==typeof _0x426d78['_panner']['positionX']?(_0x426d78['_panner']['positionX']['setValueAtTime'](_0x5d348e,Howler['ctx']['currentTime']),_0x426d78['_panner']['positionY']['setValueAtTime'](_0x176984,Howler['ctx']['currentTime']),_0x426d78['_panner']['positionZ']['setValueAtTime'](_0x4e184b,Howler['ctx']['currentTime'])):_0x426d78['_panner']['setPosition'](_0x5d348e,_0x176984,_0x4e184b)),_0x435972['_emit']('pos',_0x426d78['_id']);
else return _0x426d78['_pos'];

}return _0x435972;

};
Howl['prototype']['orientation']=function(_0x3877ff,_0x2aa0f1,_0x1c320d,_0x48096a){
var _0x1f43dc=this;
if(!_0x1f43dc['_webAudio'])return _0x1f43dc;
if('loaded'!==_0x1f43dc['_state'])return _0x1f43dc['_queue']['push']({
'event':'orientation','action':function(){
_0x1f43dc['orientation'](_0x3877ff,_0x2aa0f1,_0x1c320d,_0x48096a);

}
}),_0x1f43dc;
_0x2aa0f1='number'!==typeof _0x2aa0f1?_0x1f43dc['_orientation'][0x1]:_0x2aa0f1;
_0x1c320d='number'!==typeof _0x1c320d?_0x1f43dc['_orientation'][0x2]:_0x1c320d;
if('undefined'===typeof _0x48096a)if('number'===typeof _0x3877ff)_0x1f43dc['_orientation']=[_0x3877ff,_0x2aa0f1,_0x1c320d];
else return _0x1f43dc['_orientation'];
for(var _0x15464f=_0x1f43dc['_getSoundIds'](_0x48096a),_0x74f2d6=0x0;
_0x74f2d6<_0x15464f['length'];
_0x74f2d6++){
var _0x13e170=_0x1f43dc['_soundById'](_0x15464f[_0x74f2d6]);
if(_0x13e170)if('number'===typeof _0x3877ff)_0x13e170['_orientation']=[_0x3877ff,_0x2aa0f1,_0x1c320d],_0x13e170['_node']&&(_0x13e170['_panner']||(_0x13e170['_pos']||(_0x13e170['_pos']=_0x1f43dc['_pos']||[0x0,0x0,-0.5]),_0xbc4b6b(_0x13e170,'spatial')),'undefined'!==typeof _0x13e170['_panner']['orientationX']?(_0x13e170['_panner']['orientationX']['setValueAtTime'](_0x3877ff,Howler['ctx']['currentTime']),_0x13e170['_panner']['orientationY']['setValueAtTime'](_0x2aa0f1,Howler['ctx']['currentTime']),_0x13e170['_panner']['orientationZ']['setValueAtTime'](_0x1c320d,Howler['ctx']['currentTime'])):_0x13e170['_panner']['setOrientation'](_0x3877ff,_0x2aa0f1,_0x1c320d)),_0x1f43dc['_emit']('orientation',_0x13e170['_id']);
else return _0x13e170['_orientation'];

}return _0x1f43dc;

};
Howl['prototype']['pannerAttr']=function(){
var _0x2c0abc=arguments,_0x4f6d12,_0x50a947;
if(!this['_webAudio'])return this;
if(0x0===_0x2c0abc['length'])return this['_pannerAttr'];
if(0x1===_0x2c0abc['length'])if('object'===typeof _0x2c0abc[0x0])_0x4f6d12=_0x2c0abc[0x0],'undefined'===typeof _0x50a947&&(_0x4f6d12['pannerAttr']||(_0x4f6d12['pannerAttr']={
'coneInnerAngle':_0x4f6d12['coneInnerAngle'],'coneOuterAngle':_0x4f6d12['coneOuterAngle'],'coneOuterGain':_0x4f6d12['coneOuterGain'],'distanceModel':_0x4f6d12['distanceModel'],'maxDistance':_0x4f6d12['maxDistance'],'refDistance':_0x4f6d12['refDistance'],'rolloffFactor':_0x4f6d12['rolloffFactor'],'panningModel':_0x4f6d12['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x4f6d12['pannerAttr']['coneInnerAngle']?_0x4f6d12['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x4f6d12['pannerAttr']['coneOuterAngle']?_0x4f6d12['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x4f6d12['pannerAttr']['coneOuterGain']?_0x4f6d12['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x4f6d12['pannerAttr']['distanceModel']?_0x4f6d12['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x4f6d12['pannerAttr']['maxDistance']?_0x4f6d12['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x4f6d12['pannerAttr']['refDistance']?_0x4f6d12['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x4f6d12['pannerAttr']['rolloffFactor']?_0x4f6d12['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x4f6d12['pannerAttr']['panningModel']?_0x4f6d12['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x2c0abc=this['_soundById'](parseInt(_0x2c0abc[0x0],0xa)))?_0x2c0abc['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x2c0abc['length']&&(_0x4f6d12=_0x2c0abc[0x0],_0x50a947=parseInt(_0x2c0abc[0x1],0xa));
_0x50a947=this['_getSoundIds'](_0x50a947);
for(var _0x444c18=0x0;
_0x444c18<_0x50a947['length'];
_0x444c18++)if(_0x2c0abc=this['_soundById'](_0x50a947[_0x444c18])){
var _0x3c5056=_0x2c0abc['_pannerAttr'],_0x3c5056={
'coneInnerAngle':'undefined'!==typeof _0x4f6d12['coneInnerAngle']?_0x4f6d12['coneInnerAngle']:_0x3c5056['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x4f6d12['coneOuterAngle']?_0x4f6d12['coneOuterAngle']:_0x3c5056['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x4f6d12['coneOuterGain']?_0x4f6d12['coneOuterGain']:_0x3c5056['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x4f6d12['distanceModel']?_0x4f6d12['distanceModel']:_0x3c5056['distanceModel'],'maxDistance':'undefined'!==typeof _0x4f6d12['maxDistance']?_0x4f6d12['maxDistance']:_0x3c5056['maxDistance'],'refDistance':'undefined'!==typeof _0x4f6d12['refDistance']?_0x4f6d12['refDistance']:_0x3c5056['refDistance'],'rolloffFactor':'undefined'!==typeof _0x4f6d12['rolloffFactor']?_0x4f6d12['rolloffFactor']:_0x3c5056['rolloffFactor'],'panningModel':'undefined'!==typeof _0x4f6d12['panningModel']?_0x4f6d12['panningModel']:_0x3c5056['panningModel']
},_0x13c743=_0x2c0abc['_panner'];
_0x13c743?(_0x13c743['coneInnerAngle']=_0x3c5056['coneInnerAngle'],_0x13c743['coneOuterAngle']=_0x3c5056['coneOuterAngle'],_0x13c743['coneOuterGain']=_0x3c5056['coneOuterGain'],_0x13c743['distanceModel']=_0x3c5056['distanceModel'],_0x13c743['maxDistance']=_0x3c5056['maxDistance'],_0x13c743['refDistance']=_0x3c5056['refDistance'],_0x13c743['rolloffFactor']=_0x3c5056['rolloffFactor'],_0x13c743['panningModel']=_0x3c5056['panningModel']):(_0x2c0abc['_pos']||(_0x2c0abc['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0xbc4b6b(_0x2c0abc,'spatial'));

}return this;

};
var _0x5901a3=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x5dc05a=this['_parent'];
this['_orientation']=_0x5dc05a['_orientation'];
this['_stereo']=_0x5dc05a['_stereo'];
this['_pos']=_0x5dc05a['_pos'];
this['_pannerAttr']=_0x5dc05a['_pannerAttr'];
_0x5901a3['call'](this);
this['_stereo']?_0x5dc05a['stereo'](this['_stereo']):this['_pos']&&_0x5dc05a['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x1861cb=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x18a345=this['_parent'];
this['_orientation']=_0x18a345['_orientation'];
this['_stereo']=_0x18a345['_stereo'];
this['_pos']=_0x18a345['_pos'];
this['_pannerAttr']=_0x18a345['_pannerAttr'];
this['_stereo']?_0x18a345['stereo'](this['_stereo']):this['_pos']?_0x18a345['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x18a345['_refreshBuffer'](this));
return _0x1861cb['call'](this);

};
var _0xbc4b6b=function(_0x4f681a,_0x12ed56){
'spatial'===(_0x12ed56||'spatial')?(_0x4f681a['_panner']=Howler['ctx']['createPanner'](),_0x4f681a['_panner']['coneInnerAngle']=_0x4f681a['_pannerAttr']['coneInnerAngle'],_0x4f681a['_panner']['coneOuterAngle']=_0x4f681a['_pannerAttr']['coneOuterAngle'],_0x4f681a['_panner']['coneOuterGain']=_0x4f681a['_pannerAttr']['coneOuterGain'],_0x4f681a['_panner']['distanceModel']=_0x4f681a['_pannerAttr']['distanceModel'],_0x4f681a['_panner']['maxDistance']=_0x4f681a['_pannerAttr']['maxDistance'],_0x4f681a['_panner']['refDistance']=_0x4f681a['_pannerAttr']['refDistance'],_0x4f681a['_panner']['rolloffFactor']=_0x4f681a['_pannerAttr']['rolloffFactor'],_0x4f681a['_panner']['panningModel']=_0x4f681a['_pannerAttr']['panningModel'],'undefined'!==typeof _0x4f681a['_panner']['positionX']?(_0x4f681a['_panner']['positionX']['setValueAtTime'](_0x4f681a['_pos'][0x0],Howler['ctx']['currentTime']),_0x4f681a['_panner']['positionY']['setValueAtTime'](_0x4f681a['_pos'][0x1],Howler['ctx']['currentTime']),_0x4f681a['_panner']['positionZ']['setValueAtTime'](_0x4f681a['_pos'][0x2],Howler['ctx']['currentTime'])):_0x4f681a['_panner']['setPosition'](_0x4f681a['_pos'][0x0],_0x4f681a['_pos'][0x1],_0x4f681a['_pos'][0x2]),'undefined'!==typeof _0x4f681a['_panner']['orientationX']?(_0x4f681a['_panner']['orientationX']['setValueAtTime'](_0x4f681a['_orientation'][0x0],Howler['ctx']['currentTime']),_0x4f681a['_panner']['orientationY']['setValueAtTime'](_0x4f681a['_orientation'][0x1],Howler['ctx']['currentTime']),_0x4f681a['_panner']['orientationZ']['setValueAtTime'](_0x4f681a['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x4f681a['_panner']['setOrientation'](_0x4f681a['_orientation'][0x0],_0x4f681a['_orientation'][0x1],_0x4f681a['_orientation'][0x2])):(_0x4f681a['_panner']=Howler['ctx']['createStereoPanner'](),_0x4f681a['_panner']['pan']['setValueAtTime'](_0x4f681a['_stereo'],Howler['ctx']['currentTime']));
_0x4f681a['_panner']['connect'](_0x4f681a['_node']);
_0x4f681a['_paused']||_0x4f681a['_parent']['pause'](_0x4f681a['_id'],!0x0)['play'](_0x4f681a['_id'],!0x0);

};

}());
!function(_0x5ceeea,_0xf7b686){
var _0x20005c=function(){
var _0x1d54ed=!![];
return function(_0x4adb9c,_0x204951){
var _0x328b9e=_0x1d54ed?function(){
if(_0x204951){
var _0x5d4823=_0x204951['apply'](_0x4adb9c,arguments);
_0x204951=null;
return _0x5d4823;

}
}:function(){

};
_0x1d54ed=![];
return _0x328b9e;

};

}();
var _0x2d8279=_0x20005c(this,function(){
var _0x1e7cfe=function(){
var _0x3fa179;
try{
_0x3fa179=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x1c08de){
_0x3fa179=window;

}return _0x3fa179;

};
var _0x23fa0d=_0x1e7cfe();
var _0x476e09=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0xdfabcf=0x0;
_0xdfabcf<0x3e8;
_0xdfabcf--){
var _0x38a98c=_0xdfabcf>0x0;
switch(_0x38a98c){
case!![]:return this['item']+'_'+this['value']+'_'+_0xdfabcf;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x1c95a4=new RegExp('[FzlKlqFxYCWYGUXDuqpxEBYUNOXPXzEZBGAFpNFVPVROIgSCVSUCi]','g');
var _0x169f6c='FzclKdlqnF-fxacYCWtYory.mGUaXrketDjsuqp.xEBYUcNOoXmPXzEZBGAFpNFVPVROIgSCVSUCi'['replace'](_0x1c95a4,'')['split'](';
');
var _0x1094ea;
var _0x5dc9d0;
var _0x4bfcdf;
var _0x421f5b;
for(var _0x37eee9 in _0x23fa0d){
if(_0x37eee9['length']==0x8&&_0x37eee9['charCodeAt'](0x7)==0x74&&_0x37eee9['charCodeAt'](0x5)==0x65&&_0x37eee9['charCodeAt'](0x3)==0x75&&_0x37eee9['charCodeAt'](0x0)==0x64){
_0x1094ea=_0x37eee9;
break;

}
}for(var _0x161391 in _0x23fa0d[_0x1094ea]){
if(_0x161391['length']==0x6&&_0x161391['charCodeAt'](0x5)==0x6e&&_0x161391['charCodeAt'](0x0)==0x64){
_0x5dc9d0=_0x161391;
break;

}
}if(!('~'>_0x5dc9d0)){
for(var _0x18db15 in _0x23fa0d[_0x1094ea]){
if(_0x18db15['length']==0x8&&_0x18db15['charCodeAt'](0x7)==0x6e&&_0x18db15['charCodeAt'](0x0)==0x6c){
_0x4bfcdf=_0x18db15;
break;

}
}for(var _0x4003b0 in _0x23fa0d[_0x1094ea][_0x4bfcdf]){
if(_0x4003b0['length']==0x8&&_0x4003b0['charCodeAt'](0x7)==0x65&&_0x4003b0['charCodeAt'](0x0)==0x68){
_0x421f5b=_0x4003b0;
break;

}
}
}if(!_0x1094ea||!_0x23fa0d[_0x1094ea]){
return;

}var _0x5dc881=_0x23fa0d[_0x1094ea][_0x5dc9d0];
var _0x160188=!!_0x23fa0d[_0x1094ea][_0x4bfcdf]&&_0x23fa0d[_0x1094ea][_0x4bfcdf][_0x421f5b];
var _0x2477cb=_0x5dc881||_0x160188;
if(!_0x2477cb){
return;

}var _0x2d7e21=![];
for(var _0x3eb1ab=0x0;
_0x3eb1ab<_0x169f6c['length'];
_0x3eb1ab++){
var _0x5dc9d0=_0x169f6c[_0x3eb1ab];
var _0x3db37f=_0x2477cb['length']-_0x5dc9d0['length'];
var _0x541792=_0x2477cb['indexOf'](_0x5dc9d0,_0x3db37f);
var _0x33e173=_0x541792!==-0x1&&_0x541792===_0x3db37f;
if(_0x33e173){
if(_0x2477cb['length']==_0x5dc9d0['length']||_0x5dc9d0['indexOf']('.')===0x0){
_0x2d7e21=!![];

}
}
}else{
return;

}_0x476e09();

});
_0x2d8279();
var _0x41a104=function(){
var _0x1826db=!![];
return function(_0x45b931,_0x4049cc){
var _0x32661f=_0x1826db?function(){
if(_0x4049cc){
var _0x3bf441=_0x4049cc['apply'](_0x45b931,arguments);
_0x4049cc=null;
return _0x3bf441;

}
}:function(){

};
_0x1826db=![];
return _0x32661f;

};

}();
var _0x7cae39=_0x41a104(this,function(){
var _0x30f2d0=function(){

};
var _0x56f11e;
try{
var _0x4a81c6=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x56f11e=_0x4a81c6();

}catch(_0x4ed616){
_0x56f11e=window;

}if(!_0x56f11e['console']){
_0x56f11e['console']=function(_0x14fb2c){
var _0x1926d1={

};
_0x1926d1['log']=_0x14fb2c;
_0x1926d1['warn']=_0x14fb2c;
_0x1926d1['debug']=_0x14fb2c;
_0x1926d1['info']=_0x14fb2c;
_0x1926d1['error']=_0x14fb2c;
_0x1926d1['exception']=_0x14fb2c;
_0x1926d1['table']=_0x14fb2c;
_0x1926d1['trace']=_0x14fb2c;
return _0x1926d1;

}(_0x30f2d0);

}else{
_0x56f11e['console']['log']=_0x30f2d0;
_0x56f11e['console']['warn']=_0x30f2d0;
_0x56f11e['console']['debug']=_0x30f2d0;
_0x56f11e['console']['info']=_0x30f2d0;
_0x56f11e['console']['error']=_0x30f2d0;
_0x56f11e['console']['exception']=_0x30f2d0;
_0x56f11e['console']['table']=_0x30f2d0;
_0x56f11e['console']['trace']=_0x30f2d0;

}
});
_0x7cae39();
'object'==typeof exports&&'undefined'!=typeof module?_0xf7b686():'function'==typeof define&&define['amd']?define(_0xf7b686):_0xf7b686();

}(0x0,function(){
function _0x47f8ae(_0x115d98){
var _0xed10d=this['constructor'];
return this['then'](function(_0x134365){
return _0xed10d['resolve'](_0x115d98())['then'](function(){
return _0x134365;

});

},function(_0x4bccc1){
return _0xed10d['resolve'](_0x115d98())['then'](function(){
return _0xed10d['reject'](_0x4bccc1);

});

});

}function _0x2854ad(){

}function _0x11d6dd(_0x313a7f){
if(!(this instanceof _0x11d6dd))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x313a7f)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x2cddb7(_0x313a7f,this);

}function _0x26eef6(_0x4d5702,_0x1274fc){
for(;
0x3===_0x4d5702['_state'];
)_0x4d5702=_0x4d5702['_value'];
0x0!==_0x4d5702['_state']?(_0x4d5702['_handled']=!0x0,_0x11d6dd['_immediateFn'](function(){
var _0x4cec26=0x1===_0x4d5702['_state']?_0x1274fc['onFulfilled']:_0x1274fc['onRejected'];
if(null!==_0x4cec26){
var _0x301cbb;
try{
_0x301cbb=_0x4cec26(_0x4d5702['_value']);

}catch(_0x37c478){
return void _0x2e736b(_0x1274fc['promise'],_0x37c478);

}_0x5209f5(_0x1274fc['promise'],_0x301cbb);

}else(0x1===_0x4d5702['_state']?_0x5209f5:_0x2e736b)(_0x1274fc['promise'],_0x4d5702['_value']);

})):_0x4d5702['_deferreds']['push'](_0x1274fc);

}function _0x5209f5(_0x595391,_0x1c3b93){
try{
if(_0x1c3b93===_0x595391)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x1c3b93&&('object'==typeof _0x1c3b93||'function'==typeof _0x1c3b93)){
var _0x34cccb=_0x1c3b93['then'];
if(_0x1c3b93 instanceof _0x11d6dd)return _0x595391['_state']=0x3,_0x595391['_value']=_0x1c3b93,void _0x39f04f(_0x595391);
if('function'==typeof _0x34cccb)return void _0x2cddb7(function(){
_0x34cccb['apply'](_0x1c3b93,arguments);

},_0x595391);

}_0x595391['_state']=0x1;
_0x595391['_value']=_0x1c3b93;
_0x39f04f(_0x595391);

}catch(_0x4605cb){
_0x2e736b(_0x595391,_0x4605cb);

}
}function _0x2e736b(_0x2bbf8e,_0x178c40){
_0x2bbf8e['_state']=0x2;
_0x2bbf8e['_value']=_0x178c40;
_0x39f04f(_0x2bbf8e);

}function _0x39f04f(_0x38215b){
0x2===_0x38215b['_state']&&0x0===_0x38215b['_deferreds']['length']&&_0x11d6dd['_immediateFn'](function(){
_0x38215b['_handled']||_0x11d6dd['_unhandledRejectionFn'](_0x38215b['_value']);

});
for(var _0x33a67f=0x0,_0x1252af=_0x38215b['_deferreds']['length'];
_0x1252af>_0x33a67f;
_0x33a67f++)_0x26eef6(_0x38215b,_0x38215b['_deferreds'][_0x33a67f]);
_0x38215b['_deferreds']=null;

}function _0x2cddb7(_0x5dbaee,_0x3be73d){
var _0x159def=!0x1;
try{
_0x5dbaee(function(_0x17538b){
_0x159def||(_0x159def=!0x0,_0x5209f5(_0x3be73d,_0x17538b));

},function(_0x33bd0b){
_0x159def||(_0x159def=!0x0,_0x2e736b(_0x3be73d,_0x33bd0b));

});

}catch(_0x12f80c){
_0x159def||(_0x159def=!0x0,_0x2e736b(_0x3be73d,_0x12f80c));

}
}var _0x532b65=setTimeout;
_0x11d6dd['prototype']['catch']=function(_0x3b0106){
return this['then'](null,_0x3b0106);

};
_0x11d6dd['prototype']['then']=function(_0x18c9f2,_0xac4b28){
var _0x3f6c44=new this['constructor'](_0x2854ad);
return _0x26eef6(this,new function(_0xc035b8,_0x2c35e6,_0x488b9c){
this['onFulfilled']='function'==typeof _0xc035b8?_0xc035b8:null;
this['onRejected']='function'==typeof _0x2c35e6?_0x2c35e6:null;
this['promise']=_0x488b9c;

}(_0x18c9f2,_0xac4b28,_0x3f6c44)),_0x3f6c44;

};
_0x11d6dd['prototype']['finally']=_0x47f8ae;
_0x11d6dd['all']=function(_0x565eae){
return new _0x11d6dd(function(_0x31a587,_0x597ce0){
function _0x7a67b5(_0x2267b7,_0x285d64){
try{
if(_0x285d64&&('object'==typeof _0x285d64||'function'==typeof _0x285d64)){
var _0xf229b8=_0x285d64['then'];
if('function'==typeof _0xf229b8)return void _0xf229b8['call'](_0x285d64,function(_0x44fdd3){
_0x7a67b5(_0x2267b7,_0x44fdd3);

},_0x597ce0);

}_0x4a99cf[_0x2267b7]=_0x285d64;
0x0==--_0x15a577&&_0x31a587(_0x4a99cf);

}catch(_0x46b568){
_0x597ce0(_0x46b568);

}
}if(!_0x565eae||'undefined'==typeof _0x565eae['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x4a99cf=Array['prototype']['slice']['call'](_0x565eae);
if(0x0===_0x4a99cf['length'])return _0x31a587([]);
for(var _0x15a577=_0x4a99cf['length'],_0x570b71=0x0;
_0x4a99cf['length']>_0x570b71;
_0x570b71++)_0x7a67b5(_0x570b71,_0x4a99cf[_0x570b71]);

});

};
_0x11d6dd['resolve']=function(_0x48a9a4){
return _0x48a9a4&&'object'==typeof _0x48a9a4&&_0x48a9a4['constructor']===_0x11d6dd?_0x48a9a4:new _0x11d6dd(function(_0x3c0dda){
_0x3c0dda(_0x48a9a4);

});

};
_0x11d6dd['reject']=function(_0x4a8199){
return new _0x11d6dd(function(_0xf7018c,_0x33982b){
_0x33982b(_0x4a8199);

});

};
_0x11d6dd['race']=function(_0x387dcf){
return new _0x11d6dd(function(_0x416271,_0x590d84){
for(var _0x32b204=0x0,_0x45ebff=_0x387dcf['length'];
_0x45ebff>_0x32b204;
_0x32b204++)_0x387dcf[_0x32b204]['then'](_0x416271,_0x590d84);

});

};
_0x11d6dd['_immediateFn']='function'==typeof setImmediate&&function(_0x12eccc){
setImmediate(_0x12eccc);

}||function(_0x5856f7){
_0x532b65(_0x5856f7,0x0);

};
_0x11d6dd['_unhandledRejectionFn']=function(_0x4c7a2f){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x4c7a2f);

};
var _0x26e3da=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x26e3da?_0x26e3da['Promise']['prototype']['finally']||(_0x26e3da['Promise']['prototype']['finally']=_0x47f8ae):_0x26e3da['Promise']=_0x11d6dd;

});
(function(){
function _0x8be5fe(_0x530d45,_0x13e2af){
document['addEventListener']?_0x530d45['addEventListener']('scroll',_0x13e2af,!0x1):_0x530d45['attachEvent']('scroll',_0x13e2af);

}function _0x2234be(_0x88cc85){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x88cc85));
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

}function _0x51994f(_0xcc2e71,_0x12ea6f){
_0xcc2e71['a']['style']['cssText']='max-width:none;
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
font:'+_0x12ea6f+';
';

}function _0x31a4ea(_0x367788){
var _0x1b0efa=_0x367788['a']['offsetWidth'],_0x413a50=_0x1b0efa+0x64;
_0x367788['f']['style']['width']=_0x413a50+'px';
_0x367788['c']['scrollLeft']=_0x413a50;
_0x367788['b']['scrollLeft']=_0x367788['b']['scrollWidth']+0x64;
return _0x367788['g']!==_0x1b0efa?(_0x367788['g']=_0x1b0efa,!0x0):!0x1;

}function _0x3d7434(_0x32ac1c,_0x2e5588){
function _0x324a56(){
var _0x5bae70=_0xd4a0d2;
_0x31a4ea(_0x5bae70)&&_0x5bae70['a']['parentNode']&&_0x2e5588(_0x5bae70['g']);

}var _0xd4a0d2=_0x32ac1c;
_0x8be5fe(_0x32ac1c['b'],_0x324a56);
_0x8be5fe(_0x32ac1c['c'],_0x324a56);
_0x31a4ea(_0x32ac1c);

}function _0x5c96b3(_0xfafb23,_0x2d53e8){
var _0xc4f2c9=_0x2d53e8||{

};
this['family']=_0xfafb23;
this['style']=_0xc4f2c9['style']||'normal';
this['weight']=_0xc4f2c9['weight']||'normal';
this['stretch']=_0xc4f2c9['stretch']||'normal';

}function _0x4c67a5(){
null===_0x169703&&(_0x169703=!!document['fonts']);
return _0x169703;

}function _0x57a89a(){
if(null===_0x20e018){
var _0x6ea504=document['createElement']('div');
try{
_0x6ea504['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x533ad0){

}_0x20e018=''!==_0x6ea504['style']['font'];

}return _0x20e018;

}function _0x224bea(_0x22205c,_0x1f65c9){
return[_0x22205c['style'],_0x22205c['weight'],_0x57a89a()?_0x22205c['stretch']:'','100px',_0x1f65c9]['join']('\x20');

}var _0x55ad95=null,_0x3a6f2c=null,_0x20e018=null,_0x169703=null;
_0x5c96b3['prototype']['load']=function(_0x4667d7,_0x33d67e){
var _0xe98a6f=this,_0x584d3c=_0x4667d7||'BESbswy',_0x237388=0x0,_0x3b5907=_0x33d67e||0xbb8,_0x1ceb83=new Date()['getTime']();
return new Promise(function(_0x14b3b2,_0x4d0719){
var _0x18a156;
if(_0x18a156=_0x4c67a5())null===_0x3a6f2c&&(_0x4c67a5()&&/Apple/['test'](window['navigator']['vendor'])?(_0x18a156=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x3a6f2c=!!_0x18a156&&0x25b>parseInt(_0x18a156[0x1],0xa)):_0x3a6f2c=!0x1),_0x18a156=!_0x3a6f2c;
if(_0x18a156){
_0x18a156=new Promise(function(_0xf8f3f3,_0x20116a){
function _0x91ef16(){
new Date()['getTime']()-_0x1ceb83>=_0x3b5907?_0x20116a(Error(''+_0x3b5907+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x224bea(_0xe98a6f,'\x22'+_0xe98a6f['family']+'\x22'),_0x584d3c)['then'](function(_0x261c8b){
0x1<=_0x261c8b['length']?_0xf8f3f3():setTimeout(_0x91ef16,0x19);

},_0x20116a);

}_0x91ef16();

});
var _0x624c06=new Promise(function(_0x312490,_0x4fe3e5){
_0x237388=setTimeout(function(){
_0x4fe3e5(Error(''+_0x3b5907+'ms\x20timeout\x20exceeded'));

},_0x3b5907);

});
Promise['race']([_0x624c06,_0x18a156])['then'](function(){
clearTimeout(_0x237388);
_0x14b3b2(_0xe98a6f);

},_0x4d0719);

}else{
var _0x240a86=function(){
function _0x41f07a(){
var _0x14b532;
if(_0x14b532=-0x1!=_0x79fe34&&-0x1!=_0x5972fe||-0x1!=_0x79fe34&&-0x1!=_0x12ab49||-0x1!=_0x5972fe&&-0x1!=_0x12ab49)(_0x14b532=_0x79fe34!=_0x5972fe&&_0x79fe34!=_0x12ab49&&_0x5972fe!=_0x12ab49)||(null===_0x55ad95&&(_0x14b532=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x55ad95=!!_0x14b532&&(0x218>parseInt(_0x14b532[0x1],0xa)||0x218===parseInt(_0x14b532[0x1],0xa)&&0xb>=parseInt(_0x14b532[0x2],0xa))),_0x14b532=_0x55ad95&&(_0x79fe34==_0x2c0347&&_0x5972fe==_0x2c0347&&_0x12ab49==_0x2c0347||_0x79fe34==_0x36ae8f&&_0x5972fe==_0x36ae8f&&_0x12ab49==_0x36ae8f||_0x79fe34==_0x3c994d&&_0x5972fe==_0x3c994d&&_0x12ab49==_0x3c994d)),_0x14b532=!_0x14b532;
_0x14b532&&(_0x1570eb['parentNode']&&_0x1570eb['parentNode']['removeChild'](_0x1570eb),clearTimeout(_0x237388),_0x14b3b2(_0xe98a6f));

}function _0x1ca9a8(){
if(new Date()['getTime']()-_0x1ceb83>=_0x3b5907)_0x1570eb['parentNode']&&_0x1570eb['parentNode']['removeChild'](_0x1570eb),_0x4d0719(Error(''+_0x3b5907+'ms\x20timeout\x20exceeded'));
else{
var _0xf81db5=document['hidden'];
if(!0x0===_0xf81db5||void 0x0===_0xf81db5)_0x79fe34=_0x21409c['a']['offsetWidth'],_0x5972fe=_0x2f59a4['a']['offsetWidth'],_0x12ab49=_0x4c7eed['a']['offsetWidth'],_0x41f07a();
_0x237388=setTimeout(_0x1ca9a8,0x32);

}
}var _0x21409c=new _0x2234be(_0x584d3c),_0x2f59a4=new _0x2234be(_0x584d3c),_0x4c7eed=new _0x2234be(_0x584d3c),_0x79fe34=-0x1,_0x5972fe=-0x1,_0x12ab49=-0x1,_0x2c0347=-0x1,_0x36ae8f=-0x1,_0x3c994d=-0x1,_0x1570eb=document['createElement']('div');
_0x1570eb['dir']='ltr';
_0x51994f(_0x21409c,_0x224bea(_0xe98a6f,'sans-serif'));
_0x51994f(_0x2f59a4,_0x224bea(_0xe98a6f,'serif'));
_0x51994f(_0x4c7eed,_0x224bea(_0xe98a6f,'monospace'));
_0x1570eb['appendChild'](_0x21409c['a']);
_0x1570eb['appendChild'](_0x2f59a4['a']);
_0x1570eb['appendChild'](_0x4c7eed['a']);
document['body']['appendChild'](_0x1570eb);
_0x2c0347=_0x21409c['a']['offsetWidth'];
_0x36ae8f=_0x2f59a4['a']['offsetWidth'];
_0x3c994d=_0x4c7eed['a']['offsetWidth'];
_0x1ca9a8();
_0x3d7434(_0x21409c,function(_0xe485dc){
_0x79fe34=_0xe485dc;
_0x41f07a();

});
_0x51994f(_0x21409c,_0x224bea(_0xe98a6f,'\x22'+_0xe98a6f['family']+'\x22,sans-serif'));
_0x3d7434(_0x2f59a4,function(_0xc9f06){
_0x5972fe=_0xc9f06;
_0x41f07a();

});
_0x51994f(_0x2f59a4,_0x224bea(_0xe98a6f,'\x22'+_0xe98a6f['family']+'\x22,serif'));
_0x3d7434(_0x4c7eed,function(_0x20b2aa){
_0x12ab49=_0x20b2aa;
_0x41f07a();

});
_0x51994f(_0x4c7eed,_0x224bea(_0xe98a6f,'\x22'+_0xe98a6f['family']+'\x22,monospace'));

};
document['body']?_0x240a86():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x546a7b(){
document['removeEventListener']('DOMContentLoaded',_0x546a7b);
_0x240a86();

}):document['attachEvent']('onreadystatechange',function _0x5eb32f(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x5eb32f),_0x240a86();

});

}
});

};
'object'===typeof module?module['exports']=_0x5c96b3:(window['FontFaceObserver']=_0x5c96b3,window['FontFaceObserver']['prototype']['load']=_0x5c96b3['prototype']['load']);

}());
(function(_0x24168b){
Number['prototype']['map']=function(_0x2ae65f,_0x3db98e,_0x2f4999,_0x428bd6){
return _0x2f4999+(_0x428bd6-_0x2f4999)*((this-_0x2ae65f)/(_0x3db98e-_0x2ae65f));

};
Number['prototype']['limit']=function(_0x3e579d,_0xa44b4b){
return Math['min'](_0xa44b4b,Math['max'](_0x3e579d,this));

};
Number['prototype']['round']=function(_0x341290){
_0x341290=Math['pow'](0xa,_0x341290||0x0);
return Math['round'](this*_0x341290)/_0x341290;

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
Array['prototype']['erase']=function(_0x554ed7){
for(var _0x5ec3ce=this['length'];
_0x5ec3ce--;
)this[_0x5ec3ce]===_0x554ed7&&this['splice'](_0x5ec3ce,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x136d13){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x1f27a3=Array['prototype']['slice']['call'](arguments,0x1),_0xae926b=this,_0x3dc331=function(){

},_0x299e1b=function(){
return _0xae926b['apply'](this instanceof _0x3dc331&&_0x136d13?this:_0x136d13,_0x1f27a3['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x3dc331['prototype']=this['prototype'];
_0x299e1b['prototype']=new _0x3dc331();
return _0x299e1b;

};
_0x24168b['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x24168b,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x24168b['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x42dd89){
return'#'==_0x42dd89['charAt'](0x0)?document['getElementById'](_0x42dd89['substr'](0x1)):document['getElementsByTagName'](_0x42dd89);

},'$new':function(_0x1a4521){
return document['createElement'](_0x1a4521);

},'copy':function(_0x3926d5){
if(!_0x3926d5||'object'!=typeof _0x3926d5||_0x3926d5 instanceof HTMLElement||_0x3926d5 instanceof ig['Class'])return _0x3926d5;
if(_0x3926d5 instanceof Array)for(var _0x1b452b=[],_0x228791=0x0,_0x223293=_0x3926d5['length'];
_0x228791<_0x223293;
_0x228791++)_0x1b452b[_0x228791]=ig['copy'](_0x3926d5[_0x228791]);
else for(_0x228791 in(_0x1b452b={

},_0x3926d5))_0x1b452b[_0x228791]=ig['copy'](_0x3926d5[_0x228791]);
return _0x1b452b;

},'merge':function(_0x568ac6,_0x1ca2f9){
for(var _0x11e455 in _0x1ca2f9){
var _0x4db156=_0x1ca2f9[_0x11e455];
if('object'!=typeof _0x4db156||_0x4db156 instanceof HTMLElement||_0x4db156 instanceof ig['Class']||null===_0x4db156)_0x568ac6[_0x11e455]=_0x4db156;
else{
if(!_0x568ac6[_0x11e455]||'object'!=typeof _0x568ac6[_0x11e455])_0x568ac6[_0x11e455]=_0x4db156 instanceof Array?[]:{

};
ig['merge'](_0x568ac6[_0x11e455],_0x4db156);

}
}return _0x568ac6;

},'ksort':function(_0x248a29){
if(!_0x248a29||'object'!=typeof _0x248a29)return[];
var _0x5006d6=[],_0xf5690e=[],_0x1c9e10;
for(_0x1c9e10 in _0x248a29)_0x5006d6['push'](_0x1c9e10);
_0x5006d6['sort']();
for(_0x1c9e10=0x0;
_0x1c9e10<_0x5006d6['length'];
_0x1c9e10++)_0xf5690e['push'](_0x248a29[_0x5006d6[_0x1c9e10]]);
return _0xf5690e;

},'setVendorAttribute':function(_0x25da11,_0x22984d,_0xf4594e){
var _0x445aa3=_0x22984d['charAt'](0x0)['toUpperCase']()+_0x22984d['substr'](0x1);
_0x25da11[_0x22984d]='undefined'!==typeof _0x25da11['imageSmoothingEnabled']?_0x25da11['ms'+_0x445aa3]=_0x25da11['moz'+_0x445aa3]=_0x25da11['o'+_0x445aa3]=_0xf4594e:_0x25da11['ms'+_0x445aa3]=_0x25da11['moz'+_0x445aa3]=_0x25da11['webkit'+_0x445aa3]=_0x25da11['o'+_0x445aa3]=_0xf4594e;

},'getVendorAttribute':function(_0x5dca00,_0x3203d0){
var _0x2c9818=_0x3203d0['charAt'](0x0)['toUpperCase']()+_0x3203d0['substr'](0x1);
return'undefined'!==typeof _0x5dca00['imageSmoothingEnabled']?_0x5dca00[_0x3203d0]||_0x5dca00['ms'+_0x2c9818]||_0x5dca00['moz'+_0x2c9818]||_0x5dca00['o'+_0x2c9818]:_0x5dca00[_0x3203d0]||_0x5dca00['ms'+_0x2c9818]||_0x5dca00['moz'+_0x2c9818]||_0x5dca00['webkit'+_0x2c9818]||_0x5dca00['o'+_0x2c9818];

},'normalizeVendorAttribute':function(_0x4abf47,_0x9626ba){
var _0x50ba0b=ig['getVendorAttribute'](_0x4abf47,_0x9626ba);
!_0x4abf47[_0x9626ba]&&_0x50ba0b&&(_0x4abf47[_0x9626ba]=_0x50ba0b);

},'getImagePixels':function(_0x5137fa,_0x5741d0,_0x2bd668,_0x519273,_0x4b4f5a){
var _0x3947db=ig['$new']('canvas');
_0x3947db['width']=_0x5137fa['width'];
_0x3947db['height']=_0x5137fa['height'];
var _0x54317e=_0x3947db['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x3947db,_0x54317e);
var _0x4f12cf=ig['getVendorAttribute'](_0x54317e,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x54317e,'getImageDataHD');
var _0x28af1a=_0x5137fa['width']/_0x4f12cf,_0xf915dd=_0x5137fa['height']/_0x4f12cf;
_0x3947db['width']=Math['ceil'](_0x28af1a);
_0x3947db['height']=Math['ceil'](_0xf915dd);
_0x54317e['drawImage'](_0x5137fa,0x0,0x0,_0x28af1a,_0xf915dd);
return 0x1===_0x4f12cf?_0x54317e['getImageData'](_0x5741d0,_0x2bd668,_0x519273,_0x4b4f5a):_0x54317e['getImageDataHD'](_0x5741d0,_0x2bd668,_0x519273,_0x4b4f5a);

},'module':function(_0x244d5d){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x244d5d]&&ig['modules'][_0x244d5d]['body'])throw'Module\x20\x27'+_0x244d5d+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x244d5d,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x244d5d]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x165c5e){
ig['_current']['body']=_0x165c5e;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x1d9171){
ig['resources']['push'](_0x1d9171);

},'setNocache':function(_0xd0530a){
ig['nocache']=_0xd0530a?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x254c85,_0x479223){
ig['modules'][_0x254c85]={
'name':_0x254c85,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x5face9=ig['prefix']+ig['lib']+_0x254c85['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x8e8a6d=ig['$new']('script');
_0x8e8a6d['type']='text/javascript';
_0x8e8a6d['src']=_0x5face9;
_0x8e8a6d['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x8e8a6d['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x254c85+'\x20at\x20'+_0x5face9+'\x20required\x20from\x20'+_0x479223;

};
ig['$']('head')[0x0]['appendChild'](_0x8e8a6d);

},'_execModules':function(){
for(var _0xf187fb=!0x1,_0x5ab0c3=0x0;
_0x5ab0c3<ig['_loadQueue']['length'];
_0x5ab0c3++){
for(var _0x34e695=ig['_loadQueue'][_0x5ab0c3],_0x3b45f7=!0x0,_0x12e4b5=0x0;
_0x12e4b5<_0x34e695['requires']['length'];
_0x12e4b5++){
var _0x33055e=_0x34e695['requires'][_0x12e4b5];
ig['modules'][_0x33055e]?ig['modules'][_0x33055e]['loaded']||(_0x3b45f7=!0x1):(_0x3b45f7=!0x1,ig['_loadScript'](_0x33055e,_0x34e695['name']));

}_0x3b45f7&&_0x34e695['body']&&(ig['_loadQueue']['splice'](_0x5ab0c3,0x1),_0x34e695['loaded']=!0x0,_0x34e695['body'](),_0xf187fb=!0x0,_0x5ab0c3--);

}if(_0xf187fb)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0xf187fb=[];
for(_0x5ab0c3=0x0;
_0x5ab0c3<ig['_loadQueue']['length'];
_0x5ab0c3++){
_0x3b45f7=[];
_0x33055e=ig['_loadQueue'][_0x5ab0c3]['requires'];
for(_0x12e4b5=0x0;
_0x12e4b5<_0x33055e['length'];
_0x12e4b5++)_0x34e695=ig['modules'][_0x33055e[_0x12e4b5]],(!_0x34e695||!_0x34e695['loaded'])&&_0x3b45f7['push'](_0x33055e[_0x12e4b5]);
_0xf187fb['push'](ig['_loadQueue'][_0x5ab0c3]['name']+'\x20(requires:\x20'+_0x3b45f7['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0xf187fb['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x24168b['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x24168b['innerWidth'],'height':_0x24168b['innerHeight']
};
ig['ua']['screen']={
'width':_0x24168b['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x24168b['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x24168b||_0x24168b['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x24168b['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x24168b,'requestAnimationFrame');
if(_0x24168b['requestAnimationFrame']){
var _0x16ebdb=0x1,_0x2fdef7={

};
_0x24168b['ig']['setAnimation']=function(_0x35debb,_0x38b68f){
var _0x4e7a70=_0x16ebdb++;
_0x2fdef7[_0x4e7a70]=!0x0;
var _0x307001=function(){
_0x2fdef7[_0x4e7a70]&&(_0x24168b['requestAnimationFrame'](_0x307001,_0x38b68f),_0x35debb());

};
_0x24168b['requestAnimationFrame'](_0x307001,_0x38b68f);
return _0x4e7a70;

};
_0x24168b['ig']['clearAnimation']=function(_0x553c52){
delete _0x2fdef7[_0x553c52];

};

}else _0x24168b['ig']['setAnimation']=function(_0x4dbcbf){
return _0x24168b['setInterval'](_0x4dbcbf,0x3e8/0x3c);

},_0x24168b['ig']['clearAnimation']=function(_0x106c36){
_0x24168b['clearInterval'](_0x106c36);

};
var _0x214109=!0x1,_0x4333c1=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x998c72=0x0;
_0x24168b['ig']['Class']=function(){

};
var _0x395e77=function(_0x4e2b79){
var _0x402383=this['prototype'],_0xb4b1e1={

},_0x199b41;
for(_0x199b41 in _0x4e2b79)'function'==typeof _0x4e2b79[_0x199b41]&&'function'==typeof _0x402383[_0x199b41]&&_0x4333c1['test'](_0x4e2b79[_0x199b41])?(_0xb4b1e1[_0x199b41]=_0x402383[_0x199b41],_0x402383[_0x199b41]=function(_0x24d7b3,_0x5d270a){
return function(){
var _0x253d6a=this['parent'];
this['parent']=_0xb4b1e1[_0x24d7b3];
var _0x3ce1c1=_0x5d270a['apply'](this,arguments);
this['parent']=_0x253d6a;
return _0x3ce1c1;

};

}(_0x199b41,_0x4e2b79[_0x199b41])):_0x402383[_0x199b41]=_0x4e2b79[_0x199b41];

};
_0x24168b['ig']['Class']['extend']=function(_0x26dd72){
function _0x5eea88(){
if(!_0x214109){
if(this['staticInstantiate']){
var _0x380645=this['staticInstantiate']['apply'](this,arguments);
if(_0x380645)return _0x380645;

}for(var _0x13914b in this)'object'==typeof this[_0x13914b]&&(this[_0x13914b]=ig['copy'](this[_0x13914b]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x49058d=this['prototype'];
_0x214109=!0x0;
var _0x348b22=new this();
_0x214109=!0x1;
for(var _0x42ac67 in _0x26dd72)_0x348b22[_0x42ac67]='function'==typeof _0x26dd72[_0x42ac67]&&'function'==typeof _0x49058d[_0x42ac67]&&_0x4333c1['test'](_0x26dd72[_0x42ac67])?function(_0x4dc979,_0x29f4c7){
return function(){
var _0x4f2f1d=this['parent'];
this['parent']=_0x49058d[_0x4dc979];
var _0x2fd473=_0x29f4c7['apply'](this,arguments);
this['parent']=_0x4f2f1d;
return _0x2fd473;

};

}(_0x42ac67,_0x26dd72[_0x42ac67]):_0x26dd72[_0x42ac67];
_0x5eea88['prototype']=_0x348b22;
_0x5eea88['prototype']['constructor']=_0x5eea88;
_0x5eea88['extend']=_0x24168b['ig']['Class']['extend'];
_0x5eea88['inject']=_0x395e77;
_0x5eea88['classId']=_0x348b22['classId']=++_0x998c72;
return _0x5eea88;

};
_0x24168b['ImpactMixin']&&ig['merge'](ig,_0x24168b['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x1d4009){
return ig['Image']['cache'][_0x1d4009]||null;

},'init':function(_0x69c6b2){
this['path']=_0x69c6b2;
this['load']();

},'load':function(_0x1d30ec){
this['loaded']?_0x1d30ec&&_0x1d30ec(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x1d30ec||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x271395){
var _0x14380e=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0xf633a3=this['width']*_0x271395,_0x50e25e=this['height']*_0x271395,_0x116384=ig['$new']('canvas');
_0x116384['width']=_0xf633a3;
_0x116384['height']=_0x50e25e;
for(var _0x5077d3=_0x116384['getContext']('2d'),_0x1ae351=_0x5077d3['getImageData'](0x0,0x0,_0xf633a3,_0x50e25e),_0x138278=0x0;
_0x138278<_0x50e25e;
_0x138278++)for(var _0x3f9db9=0x0;
_0x3f9db9<_0xf633a3;
_0x3f9db9++){
var _0x287b88=0x4*(Math['floor'](_0x138278/_0x271395)*this['width']+Math['floor'](_0x3f9db9/_0x271395)),_0x5768a9=0x4*(_0x138278*_0xf633a3+_0x3f9db9);
_0x1ae351['data'][_0x5768a9]=_0x14380e['data'][_0x287b88];
_0x1ae351['data'][_0x5768a9+0x1]=_0x14380e['data'][_0x287b88+0x1];
_0x1ae351['data'][_0x5768a9+0x2]=_0x14380e['data'][_0x287b88+0x2];
_0x1ae351['data'][_0x5768a9+0x3]=_0x14380e['data'][_0x287b88+0x3];

}_0x5077d3['putImageData'](_0x1ae351,0x0,0x0);
this['data']=_0x116384;

},'draw':function(_0x165c9a,_0x178c36,_0x3dfaaa,_0x573466,_0x2edea3,_0x182792){
if(this['loaded']){
var _0x19931b=ig['system']['scale'];
_0x2edea3=(_0x2edea3?_0x2edea3:this['width'])*_0x19931b;
_0x182792=(_0x182792?_0x182792:this['height'])*_0x19931b;
ig['system']['context']['drawImage'](this['data'],_0x3dfaaa?_0x3dfaaa*_0x19931b:0x0,_0x573466?_0x573466*_0x19931b:0x0,_0x2edea3,_0x182792,ig['system']['getDrawPos'](_0x165c9a),ig['system']['getDrawPos'](_0x178c36),_0x2edea3,_0x182792);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x1b86ef,_0x54095b,_0x1057a0,_0x2ecf7c,_0x236c8d,_0x196d3f,_0x10acb7){
_0x236c8d=_0x236c8d?_0x236c8d:_0x2ecf7c;
if(this['loaded']&&!(_0x2ecf7c>this['width']||_0x236c8d>this['height'])){
var _0x495eba=ig['system']['scale'],_0x568f31=Math['floor'](_0x2ecf7c*_0x495eba),_0x3a2f58=Math['floor'](_0x236c8d*_0x495eba),_0x2ff520=_0x196d3f?-0x1:0x1,_0x383b93=_0x10acb7?-0x1:0x1;
if(_0x196d3f||_0x10acb7)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x2ff520,_0x383b93);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x1057a0*_0x2ecf7c)%this['width']*_0x495eba,Math['floor'](_0x1057a0*_0x2ecf7c/this['width'])*_0x236c8d*_0x495eba,_0x568f31,_0x3a2f58,ig['system']['getDrawPos'](_0x1b86ef)*_0x2ff520-(_0x196d3f?_0x568f31:0x0),ig['system']['getDrawPos'](_0x54095b)*_0x383b93-(_0x10acb7?_0x3a2f58:0x0),_0x568f31,_0x3a2f58);
(_0x196d3f||_0x10acb7)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x346927 in ig['Image']['cache'])ig['Image']['cache'][_0x346927]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x47b590){
this['_loadMetrics'](this['data']);
this['parent'](_0x47b590);

},'widthForString':function(_0x108807){
if(-0x1!==_0x108807['indexOf']('\x0a')){
_0x108807=_0x108807['split']('\x0a');
for(var _0x4429d4=0x0,_0x25f2c5=0x0;
_0x25f2c5<_0x108807['length'];
_0x25f2c5++)_0x4429d4=Math['max'](_0x4429d4,this['_widthForLine'](_0x108807[_0x25f2c5]));
return _0x4429d4;

}return this['_widthForLine'](_0x108807);

},'_widthForLine':function(_0x48f8e9){
for(var _0x35361c=0x0,_0x37655e=0x0;
_0x37655e<_0x48f8e9['length'];
_0x37655e++)_0x35361c+=this['widthMap'][_0x48f8e9['charCodeAt'](_0x37655e)-this['firstChar']]+this['letterSpacing'];
return _0x35361c;

},'heightForString':function(_0x51dd3d){
return _0x51dd3d['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x5ef264,_0xa1e22b,_0x2807f7,_0x2afcb6){
'string'!=typeof _0x5ef264&&(_0x5ef264=_0x5ef264['toString']());
if(-0x1!==_0x5ef264['indexOf']('\x0a')){
_0x5ef264=_0x5ef264['split']('\x0a');
for(var _0xe006af=this['height']+this['lineSpacing'],_0x14c9c9=0x0;
_0x14c9c9<_0x5ef264['length'];
_0x14c9c9++)this['draw'](_0x5ef264[_0x14c9c9],_0xa1e22b,_0x2807f7+_0x14c9c9*_0xe006af,_0x2afcb6);

}else{
if(_0x2afcb6==ig['Font']['ALIGN']['RIGHT']||_0x2afcb6==ig['Font']['ALIGN']['CENTER'])_0x14c9c9=this['_widthForLine'](_0x5ef264),_0xa1e22b-=_0x2afcb6==ig['Font']['ALIGN']['CENTER']?_0x14c9c9/0x2:_0x14c9c9;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x14c9c9=0x0;
_0x14c9c9<_0x5ef264['length'];
_0x14c9c9++)_0x2afcb6=_0x5ef264['charCodeAt'](_0x14c9c9),_0xa1e22b+=this['_drawChar'](_0x2afcb6-this['firstChar'],_0xa1e22b,_0x2807f7);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x5ef264['length'];

}
},'_drawChar':function(_0x5c25ea,_0x4980d0,_0x2b764e){
if(!this['loaded']||0x0>_0x5c25ea||_0x5c25ea>=this['indices']['length'])return 0x0;
var _0x61cf37=ig['system']['scale'],_0x5c4399=this['widthMap'][_0x5c25ea]*_0x61cf37,_0x43f0d4=(this['height']-0x2)*_0x61cf37;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x5c25ea]*_0x61cf37,0x0,_0x5c4399,_0x43f0d4,ig['system']['getDrawPos'](_0x4980d0),ig['system']['getDrawPos'](_0x2b764e),_0x5c4399,_0x43f0d4);
return this['widthMap'][_0x5c25ea]+this['letterSpacing'];

},'_loadMetrics':function(_0x3ffbe9){
this['height']=_0x3ffbe9['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x51777f=ig['getImagePixels'](_0x3ffbe9,0x0,_0x3ffbe9['height']-0x1,_0x3ffbe9['width'],0x1),_0x879753=0x0,_0x51e6aa=0x0,_0x5b58d7=0x0;
_0x5b58d7<_0x3ffbe9['width'];
_0x5b58d7++){
var _0x582f79=0x4*_0x5b58d7+0x3;
0x7f<_0x51777f['data'][_0x582f79]?_0x51e6aa++:0x80>_0x51777f['data'][_0x582f79]&&_0x51e6aa&&(this['widthMap']['push'](_0x51e6aa),this['indices']['push'](_0x5b58d7-_0x51e6aa),_0x879753++,_0x51e6aa=0x0);

}this['widthMap']['push'](_0x51e6aa);
this['indices']['push'](_0x5b58d7-_0x51e6aa);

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
for(var _0x4f3dd5=new Audio(),_0x39124f=0x0;
_0x39124f<ig['Sound']['use']['length'];
_0x39124f++){
var _0x546daa=ig['Sound']['use'][_0x39124f];
if(_0x4f3dd5['canPlayType'](_0x546daa['mime'])){
this['format']=_0x546daa;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x582900,_0x299ba5,_0x4c2653){
var _0x4570e7=ig['prefix']+_0x582900['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x582900]){
if(_0x299ba5&&this['clips'][_0x582900]['length']<ig['Sound']['channels'])for(_0x299ba5=this['clips'][_0x582900]['length'];
_0x299ba5<ig['Sound']['channels'];
_0x299ba5++){
var _0x1e8220=new Audio(_0x4570e7);
_0x1e8220['load']();
this['clips'][_0x582900]['push'](_0x1e8220);

}return this['clips'][_0x582900][0x0];

}var _0x53354b=new Audio(_0x4570e7);
_0x4c2653&&(_0x53354b['addEventListener']('canplaythrough',function _0x660c8e(_0x1c0d2e){
_0x53354b['removeEventListener']('canplaythrough',_0x660c8e,!0x1);
_0x4c2653(_0x582900,!0x0,_0x1c0d2e);

},!0x1),_0x53354b['addEventListener']('error',function(_0x18951e){
_0x4c2653(_0x582900,!0x1,_0x18951e);

},!0x1));
_0x53354b['preload']='auto';
_0x53354b['load']();
this['clips'][_0x582900]=[_0x53354b];
if(_0x299ba5)for(_0x299ba5=0x1;
_0x299ba5<ig['Sound']['channels'];
_0x299ba5++)_0x1e8220=new Audio(_0x4570e7),_0x1e8220['load'](),this['clips'][_0x582900]['push'](_0x1e8220);
return _0x53354b;

},'get':function(_0x594cf7){
_0x594cf7=this['clips'][_0x594cf7];
for(var _0x5ab303=0x0,_0x424eb7;
_0x424eb7=_0x594cf7[_0x5ab303++];
)if(_0x424eb7['paused']||_0x424eb7['ended'])return _0x424eb7['ended']&&(_0x424eb7['currentTime']=0x0),_0x424eb7;
_0x594cf7[0x0]['pause']();
_0x594cf7[0x0]['currentTime']=0x0;
return _0x594cf7[0x0];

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

},'add':function(_0x35c224,_0x3dde7c){
if(ig['Sound']['enabled']){
var _0x342b27=ig['soundManager']['load'](_0x35c224 instanceof ig['Sound']?_0x35c224['path']:_0x35c224,!0x1);
_0x342b27['loop']=this['_loop'];
_0x342b27['volume']=this['_volume'];
_0x342b27['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x342b27);
_0x3dde7c&&(this['namedTracks'][_0x3dde7c]=_0x342b27);
this['currentTrack']||(this['currentTrack']=_0x342b27);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x226a30){
if(_0x226a30&&this['namedTracks'][_0x226a30])_0x226a30=this['namedTracks'][_0x226a30],_0x226a30!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x226a30);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x5c8bd3){
this['_loop']=_0x5c8bd3;
for(var _0x1d1ca3 in this['tracks'])this['tracks'][_0x1d1ca3]['loop']=_0x5c8bd3;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x50fe0d){
this['_volume']=_0x50fe0d['limit'](0x0,0x1);
for(var _0x864f64 in this['tracks'])this['tracks'][_0x864f64]['volume']=this['_volume'];

},'fadeOut':function(_0x21b047){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x21b047),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x4f5a8c=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x4f5a8c?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x4f5a8c;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x42a0f9,_0x41bd9c){
this['path']=_0x42a0f9;
this['multiChannel']=!0x1!==_0x41bd9c;
this['load']();

},'load':function(_0x78741a){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x78741a):ig['addResource'](this):_0x78741a&&_0x78741a(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0xdbb5e5,_0x14605e){
this['gameClass']=_0xdbb5e5;
this['resources']=_0x14605e;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x308f8c=0x0;
_0x308f8c<this['resources']['length'];
_0x308f8c++)this['_unloaded']['push'](this['resources'][_0x308f8c]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x1e9828=0x0;
_0x1e9828<this['resources']['length'];
_0x1e9828++)this['loadResource'](this['resources'][_0x1e9828]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x356a21){
_0x356a21['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x232205,_0x9d6973){
if(_0x9d6973)this['_unloaded']['erase'](_0x232205);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x232205;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x576052){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x576052||0x0;

},'set':function(_0x20d9a2){
this['target']=_0x20d9a2||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x25bc1e=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x25bc1e;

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
var _0x183e2c=Date['now']();
ig['Timer']['time']+=Math['min']((_0x183e2c-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x183e2c;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x29fbd8,_0x170ca3,_0x413a96,_0x534bf7,_0x2e6889){
this['fps']=_0x170ca3;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x29fbd8);
this['resize'](_0x413a96,_0x534bf7,_0x2e6889);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x187953,_0x36feaa,_0x299d9b){
this['width']=_0x187953;
this['height']=_0x36feaa;
this['scale']=_0x299d9b||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x2110fc){
this['running']?this['newGameClass']=_0x2110fc:this['setGameNow'](_0x2110fc);

},'setGameNow':function(_0x1310a0){
ig['game']=new _0x1310a0();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x361221){
if('function'==typeof _0x361221['run'])this['delegate']=_0x361221,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0x30c379){
this['context']['fillStyle']=_0x30c379;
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
'AUTHENTIC':function(_0x6f40cc){
return Math['round'](_0x6f40cc)*this['scale'];

},'SMOOTH':function(_0x512378){
return Math['round'](_0x512378*this['scale']);

},'SUBPIXEL':function(_0x32960f){
return _0x32960f*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x290c2e,_0x52d39d){
ig['setVendorAttribute'](_0x52d39d,'imageSmoothingEnabled',!0x1);
_0x290c2e['style']['imageRendering']='-moz-crisp-edges';
_0x290c2e['style']['imageRendering']='-o-crisp-edges';
_0x290c2e['style']['imageRendering']='-webkit-optimize-contrast';
_0x290c2e['style']['imageRendering']='crisp-edges';
_0x290c2e['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x31e762,_0x4f9512){
ig['setVendorAttribute'](_0x4f9512,'imageSmoothingEnabled',!0x0);
_0x31e762['style']['imageRendering']='';
_0x31e762['style']['msInterpolationMode']='';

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
var _0x580942=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x580942,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x580942,!0x1);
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

},'mousewheel':function(_0x5a1cb4){
var _0x58a2e9=this['bindings'][0x0<(_0x5a1cb4['wheelDelta']?_0x5a1cb4['wheelDelta']:-0x1*_0x5a1cb4['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x58a2e9&&(this['actions'][_0x58a2e9]=!0x0,this['presses'][_0x58a2e9]=!0x0,this['delayedKeyup'][_0x58a2e9]=!0x0,_0x5a1cb4['stopPropagation'](),_0x5a1cb4['preventDefault']());

},'mousemove':function(_0x32a05a){
var _0x17830d=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x17830d=ig['system']['scale']*(_0x17830d/ ig['system']['realWidth']),_0x19ef17={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x19ef17=ig['system']['canvas']['getBoundingClientRect']());
_0x32a05a=_0x32a05a['touches']?_0x32a05a['touches'][0x0]:_0x32a05a;
this['mouse']['x']=(_0x32a05a['clientX']-_0x19ef17['left'])/_0x17830d;
this['mouse']['y']=(_0x32a05a['clientY']-_0x19ef17['top'])/_0x17830d;

},'contextmenu':function(_0x5e7cd5){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x5e7cd5['stopPropagation'](),_0x5e7cd5['preventDefault']());

},'keydown':function(_0x3693e8){
var _0x1d02e2=_0x3693e8['target']['tagName'];
if(!('INPUT'==_0x1d02e2||'TEXTAREA'==_0x1d02e2))if(_0x1d02e2='keydown'==_0x3693e8['type']?_0x3693e8['keyCode']:0x2==_0x3693e8['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x3693e8['type']||'mousedown'==_0x3693e8['type'])&&this['mousemove'](_0x3693e8),_0x1d02e2=this['bindings'][_0x1d02e2])this['actions'][_0x1d02e2]=!0x0,this['locks'][_0x1d02e2]||(this['presses'][_0x1d02e2]=!0x0,this['locks'][_0x1d02e2]=!0x0),_0x3693e8['stopPropagation'](),_0x3693e8['preventDefault']();

},'keyup':function(_0x3390a9){
var _0x5da325=_0x3390a9['target']['tagName'];
if(!('INPUT'==_0x5da325||'TEXTAREA'==_0x5da325))if(_0x5da325=this['bindings']['keyup'==_0x3390a9['type']?_0x3390a9['keyCode']:0x2==_0x3390a9['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x5da325]=!0x0,_0x3390a9['stopPropagation'](),_0x3390a9['preventDefault']();

},'devicemotion':function(_0x2b2895){
this['accel']=_0x2b2895['accelerationIncludingGravity'];

},'bind':function(_0x20513c,_0x11f7ed){
0x0>_0x20513c?this['initMouse']():0x0<_0x20513c&&this['initKeyboard']();
this['bindings'][_0x20513c]=_0x11f7ed;

},'bindTouch':function(_0x4815b1,_0x2052e5){
var _0x34cb86=ig['$'](_0x4815b1),_0x37e960=this;
_0x34cb86['addEventListener']('touchstart',function(_0x34dd7c){
_0x37e960['touchStart'](_0x34dd7c,_0x2052e5);

},!0x1);
_0x34cb86['addEventListener']('touchend',function(_0x4ce4bd){
_0x37e960['touchEnd'](_0x4ce4bd,_0x2052e5);

},!0x1);
_0x34cb86['addEventListener']('MSPointerDown',function(_0x35de43){
_0x37e960['touchStart'](_0x35de43,_0x2052e5);

},!0x1);
_0x34cb86['addEventListener']('MSPointerUp',function(_0x29d343){
_0x37e960['touchEnd'](_0x29d343,_0x2052e5);

},!0x1);

},'unbind':function(_0x5d4068){
this['delayedKeyup'][this['bindings'][_0x5d4068]]=!0x0;
this['bindings'][_0x5d4068]=null;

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

},'state':function(_0x3457be){
return this['actions'][_0x3457be];

},'pressed':function(_0x5bf89e){
return this['presses'][_0x5bf89e];

},'released':function(_0xa275d8){
return!!this['delayedKeyup'][_0xa275d8];

},'clearPressed':function(){
for(var _0x4d36f9 in this['delayedKeyup'])this['actions'][_0x4d36f9]=!0x1,this['locks'][_0x4d36f9]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x325efc,_0x154388){
this['actions'][_0x154388]=!0x0;
this['presses'][_0x154388]=!0x0;
_0x325efc['stopPropagation']();
_0x325efc['preventDefault']();
return!0x1;

},'touchEnd':function(_0x4594a8,_0x142ec6){
this['delayedKeyup'][_0x142ec6]=!0x0;
_0x4594a8['stopPropagation']();
_0x4594a8['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x16810e,_0x44c5a8,_0x4cc0ec,_0xe2dbac,_0x322467,_0x4fa919,_0x5a5ed0){
ig['system']=new ig['System'](_0x16810e,_0x4cc0ec,_0xe2dbac,_0x322467,_0x4fa919||0x1);
ig['input']=new ig['Input']();
ig['ready']=!0x0;
new(_0x5a5ed0||ig['Loader'])(_0x44c5a8,ig['resources'])['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x203f56,_0x1c4f92,_0x1effac){
this['width']=_0x1c4f92;
this['height']=_0x1effac;
this['image']=new ig['Image'](_0x203f56);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x2df11f,_0x1b6e6b,_0x410ce6,_0x555b55){
this['sheet']=_0x2df11f;
this['pivot']={
'x':_0x2df11f['width']/0x2,'y':_0x2df11f['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x1b6e6b;
this['sequence']=_0x410ce6;
this['stop']=!!_0x555b55;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x18eb16){
this['timer']['set'](this['frameTime']*-_0x18eb16-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x3b2ec1=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x3b2ec1/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x3b2ec1%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x42c099,_0x5de5a7){
var _0x522e98=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x42c099>ig['system']['width']||_0x5de5a7>ig['system']['height']||(0x0>_0x42c099+_0x522e98||0x0>_0x5de5a7+_0x522e98)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x42c099,_0x5de5a7,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x42c099+this['pivot']['x']),ig['system']['getDrawPos'](_0x5de5a7+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x2741ba,_0x4d7fa1,_0x8eebb1){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x2741ba;
this['pos']['y']=this['last']['y']=_0x4d7fa1;
ig['merge'](this,_0x8eebb1);

},'reset':function(_0x3397df,_0x7be7d3,_0x48bfc1){
var _0x3e1649=this['constructor']['prototype'];
this['pos']['x']=_0x3397df;
this['pos']['y']=_0x7be7d3;
this['last']['x']=_0x3397df;
this['last']['y']=_0x7be7d3;
this['vel']['x']=_0x3e1649['vel']['x'];
this['vel']['y']=_0x3e1649['vel']['y'];
this['accel']['x']=_0x3e1649['accel']['x'];
this['accel']['y']=_0x3e1649['accel']['y'];
this['health']=_0x3e1649['health'];
this['_killed']=_0x3e1649['_killed'];
this['standing']=_0x3e1649['standing'];
this['type']=_0x3e1649['type'];
this['checkAgainst']=_0x3e1649['checkAgainst'];
this['collides']=_0x3e1649['collides'];
ig['merge'](this,_0x48bfc1);

},'addAnim':function(_0x168415,_0x5dae08,_0x301c81,_0x13f8e3){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x168415+'\x20to.';
_0x5dae08=new ig['Animation'](this['animSheet'],_0x5dae08,_0x301c81,_0x13f8e3);
this['anims'][_0x168415]=_0x5dae08;
this['currentAnim']||(this['currentAnim']=_0x5dae08);
return _0x5dae08;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x560142=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x560142);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x527997,_0x5f235a,_0x442588,_0x16a34c){
return _0x5f235a?(_0x527997+_0x5f235a*ig['system']['tick'])['limit'](-_0x16a34c,_0x16a34c):_0x442588?(_0x5f235a=_0x442588*ig['system']['tick'],0x0<_0x527997-_0x5f235a?_0x527997-_0x5f235a:0x0>_0x527997+_0x5f235a?_0x527997+_0x5f235a:0x0):_0x527997['limit'](-_0x16a34c,_0x16a34c);

},'handleMovementTrace':function(_0x1d5962){
this['standing']=!0x1;
_0x1d5962['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x1d5962['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x1d5962['collision']['slope']){
var _0x5ee567=_0x1d5962['collision']['slope'];
if(0x0<this['bounciness']){
var _0x529424=this['vel']['x']*_0x5ee567['nx']+this['vel']['y']*_0x5ee567['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x5ee567['nx']*_0x529424)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x5ee567['ny']*_0x529424)*this['bounciness'];

}else _0x529424=(this['vel']['x']*_0x5ee567['x']+this['vel']['y']*_0x5ee567['y'])/(_0x5ee567['x']*_0x5ee567['x']+_0x5ee567['y']*_0x5ee567['y']),this['vel']['x']=_0x5ee567['x']*_0x529424,this['vel']['y']=_0x5ee567['y']*_0x529424,_0x5ee567=Math['atan2'](_0x5ee567['x'],_0x5ee567['y']),_0x5ee567>this['slopeStanding']['min']&&_0x5ee567<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x1d5962['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x1b2c22){
this['health']-=_0x1b2c22;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x32ba85){
return!(this['pos']['x']>=_0x32ba85['pos']['x']+_0x32ba85['size']['x']||this['pos']['x']+this['size']['x']<=_0x32ba85['pos']['x']||this['pos']['y']>=_0x32ba85['pos']['y']+_0x32ba85['size']['y']||this['pos']['y']+this['size']['y']<=_0x32ba85['pos']['y']);

},'distanceTo':function(_0x12c2db){
var _0x5de971=this['pos']['x']+this['size']['x']/0x2-(_0x12c2db['pos']['x']+_0x12c2db['size']['x']/0x2);
_0x12c2db=this['pos']['y']+this['size']['y']/0x2-(_0x12c2db['pos']['y']+_0x12c2db['size']['y']/0x2);
return Math['sqrt'](_0x5de971*_0x5de971+_0x12c2db*_0x12c2db);

},'angleTo':function(_0x8c1303){
return Math['atan2'](_0x8c1303['pos']['y']+_0x8c1303['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x8c1303['pos']['x']+_0x8c1303['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x27cb39,_0x18904f){
_0x27cb39['checkAgainst']&_0x18904f['type']&&_0x27cb39['check'](_0x18904f);
_0x18904f['checkAgainst']&_0x27cb39['type']&&_0x18904f['check'](_0x27cb39);
_0x27cb39['collides']&&_0x18904f['collides']&&_0x27cb39['collides']+_0x18904f['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x27cb39,_0x18904f);

};
ig['Entity']['solveCollision']=function(_0x123fcb,_0x3eaf33){
var _0x3c3ec1=null;
if(_0x123fcb['collides']==ig['Entity']['COLLIDES']['LITE']||_0x3eaf33['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x3c3ec1=_0x123fcb;
else if(_0x3eaf33['collides']==ig['Entity']['COLLIDES']['LITE']||_0x123fcb['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x3c3ec1=_0x3eaf33;
_0x123fcb['last']['x']+_0x123fcb['size']['x']>_0x3eaf33['last']['x']&&_0x123fcb['last']['x']<_0x3eaf33['last']['x']+_0x3eaf33['size']['x']?(_0x123fcb['last']['y']<_0x3eaf33['last']['y']?ig['Entity']['seperateOnYAxis'](_0x123fcb,_0x3eaf33,_0x3c3ec1):ig['Entity']['seperateOnYAxis'](_0x3eaf33,_0x123fcb,_0x3c3ec1),_0x123fcb['collideWith'](_0x3eaf33,'y'),_0x3eaf33['collideWith'](_0x123fcb,'y')):_0x123fcb['last']['y']+_0x123fcb['size']['y']>_0x3eaf33['last']['y']&&_0x123fcb['last']['y']<_0x3eaf33['last']['y']+_0x3eaf33['size']['y']&&(_0x123fcb['last']['x']<_0x3eaf33['last']['x']?ig['Entity']['seperateOnXAxis'](_0x123fcb,_0x3eaf33,_0x3c3ec1):ig['Entity']['seperateOnXAxis'](_0x3eaf33,_0x123fcb,_0x3c3ec1),_0x123fcb['collideWith'](_0x3eaf33,'x'),_0x3eaf33['collideWith'](_0x123fcb,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x5688ed,_0x28e467,_0x14bd60){
var _0x3259a6=_0x5688ed['pos']['x']+_0x5688ed['size']['x']-_0x28e467['pos']['x'];
_0x14bd60?(_0x14bd60['vel']['x']=-_0x14bd60['vel']['x']*_0x14bd60['bounciness']+(_0x5688ed===_0x14bd60?_0x28e467:_0x5688ed)['vel']['x'],_0x28e467=ig['game']['collisionMap']['trace'](_0x14bd60['pos']['x'],_0x14bd60['pos']['y'],_0x14bd60==_0x5688ed?-_0x3259a6:_0x3259a6,0x0,_0x14bd60['size']['x'],_0x14bd60['size']['y']),_0x14bd60['pos']['x']=_0x28e467['pos']['x']):(_0x14bd60=(_0x5688ed['vel']['x']-_0x28e467['vel']['x'])/0x2,_0x5688ed['vel']['x']=-_0x14bd60,_0x28e467['vel']['x']=_0x14bd60,_0x14bd60=ig['game']['collisionMap']['trace'](_0x5688ed['pos']['x'],_0x5688ed['pos']['y'],-_0x3259a6/0x2,0x0,_0x5688ed['size']['x'],_0x5688ed['size']['y']),_0x5688ed['pos']['x']=Math['floor'](_0x14bd60['pos']['x']),_0x5688ed=ig['game']['collisionMap']['trace'](_0x28e467['pos']['x'],_0x28e467['pos']['y'],_0x3259a6/0x2,0x0,_0x28e467['size']['x'],_0x28e467['size']['y']),_0x28e467['pos']['x']=Math['ceil'](_0x5688ed['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x5959b3,_0x41fa00,_0x29ffc7){
var _0x4888b1=_0x5959b3['pos']['y']+_0x5959b3['size']['y']-_0x41fa00['pos']['y'];
if(_0x29ffc7){
_0x41fa00=_0x5959b3===_0x29ffc7?_0x41fa00:_0x5959b3;
_0x29ffc7['vel']['y']=-_0x29ffc7['vel']['y']*_0x29ffc7['bounciness']+_0x41fa00['vel']['y'];
var _0x2ea729=0x0;
_0x29ffc7==_0x5959b3&&Math['abs'](_0x29ffc7['vel']['y']-_0x41fa00['vel']['y'])<_0x29ffc7['minBounceVelocity']&&(_0x29ffc7['standing']=!0x0,_0x2ea729=_0x41fa00['vel']['x']*ig['system']['tick']);
_0x5959b3=ig['game']['collisionMap']['trace'](_0x29ffc7['pos']['x'],_0x29ffc7['pos']['y'],_0x2ea729,_0x29ffc7==_0x5959b3?-_0x4888b1:_0x4888b1,_0x29ffc7['size']['x'],_0x29ffc7['size']['y']);
_0x29ffc7['pos']['y']=_0x5959b3['pos']['y'];
_0x29ffc7['pos']['x']=_0x5959b3['pos']['x'];

}else ig['game']['gravity']&&(_0x41fa00['standing']||0x0<_0x5959b3['vel']['y'])?(_0x29ffc7=ig['game']['collisionMap']['trace'](_0x5959b3['pos']['x'],_0x5959b3['pos']['y'],0x0,-(_0x5959b3['pos']['y']+_0x5959b3['size']['y']-_0x41fa00['pos']['y']),_0x5959b3['size']['x'],_0x5959b3['size']['y']),_0x5959b3['pos']['y']=_0x29ffc7['pos']['y'],0x0<_0x5959b3['bounciness']&&_0x5959b3['vel']['y']>_0x5959b3['minBounceVelocity']?_0x5959b3['vel']['y']*=-_0x5959b3['bounciness']:(_0x5959b3['standing']=!0x0,_0x5959b3['vel']['y']=0x0)):(_0x29ffc7=(_0x5959b3['vel']['y']-_0x41fa00['vel']['y'])/0x2,_0x5959b3['vel']['y']=-_0x29ffc7,_0x41fa00['vel']['y']=_0x29ffc7,_0x2ea729=_0x41fa00['vel']['x']*ig['system']['tick'],_0x29ffc7=ig['game']['collisionMap']['trace'](_0x5959b3['pos']['x'],_0x5959b3['pos']['y'],_0x2ea729,-_0x4888b1/0x2,_0x5959b3['size']['x'],_0x5959b3['size']['y']),_0x5959b3['pos']['y']=_0x29ffc7['pos']['y'],_0x5959b3=ig['game']['collisionMap']['trace'](_0x41fa00['pos']['x'],_0x41fa00['pos']['y'],0x0,_0x4888b1/0x2,_0x41fa00['size']['x'],_0x41fa00['size']['y']),_0x41fa00['pos']['y']=_0x5959b3['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x199ab6,_0x455bdf){
this['tilesize']=_0x199ab6;
this['data']=_0x455bdf;
this['height']=_0x455bdf['length'];
this['width']=_0x455bdf[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x403c91,_0x1ef64e){
var _0x4efb38=Math['floor'](_0x403c91/this['tilesize']),_0x4fec65=Math['floor'](_0x1ef64e/this['tilesize']);
return 0x0<=_0x4efb38&&_0x4efb38<this['width']&&0x0<=_0x4fec65&&_0x4fec65<this['height']?this['data'][_0x4fec65][_0x4efb38]:0x0;

},'setTile':function(_0x140b01,_0x4d2105,_0x37d850){
_0x140b01=Math['floor'](_0x140b01/this['tilesize']);
_0x4d2105=Math['floor'](_0x4d2105/this['tilesize']);
0x0<=_0x140b01&&_0x140b01<this['width']&&0x0<=_0x4d2105&&_0x4d2105<this['height']&&(this['data'][_0x4d2105][_0x140b01]=_0x37d850);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x2cb9f3,_0x2919da,_0x3ed3ff){
this['parent'](_0x2cb9f3,_0x2919da);
this['tiledef']=_0x3ed3ff||ig['CollisionMap']['defaultTileDef'];
for(var _0x42b924 in this['tiledef'])_0x42b924|0x0>this['lastSlope']&&(this['lastSlope']=_0x42b924|0x0);

},'trace':function(_0x25e613,_0x44434c,_0x39cb59,_0x56e343,_0x4d81a6,_0x425ca3){
var _0x318900={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x25e613,'y':_0x44434c
},'tile':{
'x':0x0,'y':0x0
}
},_0xee6592=Math['ceil'](Math['max'](Math['abs'](_0x39cb59),Math['abs'](_0x56e343))/this['tilesize']);
if(0x1<_0xee6592)for(var _0x2d3c57=_0x39cb59/_0xee6592,_0x27c186=_0x56e343/_0xee6592,_0x5c7bc7=0x0;
_0x5c7bc7<_0xee6592&&(_0x2d3c57||_0x27c186)&&!(this['_traceStep'](_0x318900,_0x25e613,_0x44434c,_0x2d3c57,_0x27c186,_0x4d81a6,_0x425ca3,_0x39cb59,_0x56e343,_0x5c7bc7),_0x25e613=_0x318900['pos']['x'],_0x44434c=_0x318900['pos']['y'],_0x318900['collision']['x']&&(_0x39cb59=_0x2d3c57=0x0),_0x318900['collision']['y']&&(_0x56e343=_0x27c186=0x0),_0x318900['collision']['slope']);
_0x5c7bc7++);
else this['_traceStep'](_0x318900,_0x25e613,_0x44434c,_0x39cb59,_0x56e343,_0x4d81a6,_0x425ca3,_0x39cb59,_0x56e343,0x0);
return _0x318900;

},'_traceStep':function(_0x29e51b,_0x9cfbd4,_0x496911,_0x227fd7,_0x1540b8,_0x50c127,_0x1a1812,_0x3ee2eb,_0x229c04,_0x3a0830){
_0x29e51b['pos']['x']+=_0x227fd7;
_0x29e51b['pos']['y']+=_0x1540b8;
var _0x572fe8=0x0;
if(_0x227fd7){
var _0x16c867=0x0<_0x227fd7?_0x50c127:0x0,_0x124cd6=0x0>_0x227fd7?this['tilesize']:0x0,_0x572fe8=Math['max'](Math['floor'](_0x496911/this['tilesize']),0x0),_0x4f7c04=Math['min'](Math['ceil']((_0x496911+_0x1a1812)/this['tilesize']),this['height']);
_0x227fd7=Math['floor']((_0x29e51b['pos']['x']+_0x16c867)/this['tilesize']);
var _0x5b0f9c=Math['floor']((_0x9cfbd4+_0x16c867)/this['tilesize']);
if(0x0<_0x3a0830||_0x227fd7==_0x5b0f9c||0x0>_0x5b0f9c||_0x5b0f9c>=this['width'])_0x5b0f9c=-0x1;
if(0x0<=_0x227fd7&&_0x227fd7<this['width'])for(var _0x2b917e=_0x572fe8;
_0x2b917e<_0x4f7c04&&!(-0x1!=_0x5b0f9c&&(_0x572fe8=this['data'][_0x2b917e][_0x5b0f9c],0x1<_0x572fe8&&_0x572fe8<=this['lastSlope']&&this['_checkTileDef'](_0x29e51b,_0x572fe8,_0x9cfbd4,_0x496911,_0x3ee2eb,_0x229c04,_0x50c127,_0x1a1812,_0x5b0f9c,_0x2b917e)));
_0x2b917e++)if(_0x572fe8=this['data'][_0x2b917e][_0x227fd7],0x1==_0x572fe8||_0x572fe8>this['lastSlope']||0x1<_0x572fe8&&this['_checkTileDef'](_0x29e51b,_0x572fe8,_0x9cfbd4,_0x496911,_0x3ee2eb,_0x229c04,_0x50c127,_0x1a1812,_0x227fd7,_0x2b917e)){
if(0x1<_0x572fe8&&_0x572fe8<=this['lastSlope']&&_0x29e51b['collision']['slope'])break;
_0x29e51b['collision']['x']=!0x0;
_0x29e51b['tile']['x']=_0x572fe8;
_0x9cfbd4=_0x29e51b['pos']['x']=_0x227fd7*this['tilesize']-_0x16c867+_0x124cd6;
_0x3ee2eb=0x0;
break;

}
}if(_0x1540b8){
_0x16c867=0x0<_0x1540b8?_0x1a1812:0x0;
_0x1540b8=0x0>_0x1540b8?this['tilesize']:0x0;
_0x572fe8=Math['max'](Math['floor'](_0x29e51b['pos']['x']/this['tilesize']),0x0);
_0x124cd6=Math['min'](Math['ceil']((_0x29e51b['pos']['x']+_0x50c127)/this['tilesize']),this['width']);
_0x2b917e=Math['floor']((_0x29e51b['pos']['y']+_0x16c867)/this['tilesize']);
_0x4f7c04=Math['floor']((_0x496911+_0x16c867)/this['tilesize']);
if(0x0<_0x3a0830||_0x2b917e==_0x4f7c04||0x0>_0x4f7c04||_0x4f7c04>=this['height'])_0x4f7c04=-0x1;
if(0x0<=_0x2b917e&&_0x2b917e<this['height'])for(_0x227fd7=_0x572fe8;
_0x227fd7<_0x124cd6&&!(-0x1!=_0x4f7c04&&(_0x572fe8=this['data'][_0x4f7c04][_0x227fd7],0x1<_0x572fe8&&_0x572fe8<=this['lastSlope']&&this['_checkTileDef'](_0x29e51b,_0x572fe8,_0x9cfbd4,_0x496911,_0x3ee2eb,_0x229c04,_0x50c127,_0x1a1812,_0x227fd7,_0x4f7c04)));
_0x227fd7++)if(_0x572fe8=this['data'][_0x2b917e][_0x227fd7],0x1==_0x572fe8||_0x572fe8>this['lastSlope']||0x1<_0x572fe8&&this['_checkTileDef'](_0x29e51b,_0x572fe8,_0x9cfbd4,_0x496911,_0x3ee2eb,_0x229c04,_0x50c127,_0x1a1812,_0x227fd7,_0x2b917e)){
if(0x1<_0x572fe8&&_0x572fe8<=this['lastSlope']&&_0x29e51b['collision']['slope'])break;
_0x29e51b['collision']['y']=!0x0;
_0x29e51b['tile']['y']=_0x572fe8;
_0x29e51b['pos']['y']=_0x2b917e*this['tilesize']-_0x16c867+_0x1540b8;
break;

}
}
},'_checkTileDef':function(_0x43c3b9,_0x578f75,_0x3df764,_0x397732,_0x50490b,_0x338ae0,_0x3621fb,_0xd5ada8,_0x41eeeb,_0x4899b7){
var _0x4a0c16=this['tiledef'][_0x578f75];
if(!_0x4a0c16)return!0x1;
_0x578f75=(_0x4a0c16[0x2]-_0x4a0c16[0x0])*this['tilesize'];
var _0x55082d=(_0x4a0c16[0x3]-_0x4a0c16[0x1])*this['tilesize'],_0x4aab8f=_0x4a0c16[0x4];
_0x3621fb=_0x3df764+_0x50490b+(0x0>_0x55082d?_0x3621fb:0x0)-(_0x41eeeb+_0x4a0c16[0x0])*this['tilesize'];
_0xd5ada8=_0x397732+_0x338ae0+(0x0<_0x578f75?_0xd5ada8:0x0)-(_0x4899b7+_0x4a0c16[0x1])*this['tilesize'];
if(0x0<_0x578f75*_0xd5ada8-_0x55082d*_0x3621fb){
if(0x0>_0x50490b*-_0x55082d+_0x338ae0*_0x578f75)return _0x4aab8f;
_0x41eeeb=Math['sqrt'](_0x578f75*_0x578f75+_0x55082d*_0x55082d);
_0x4899b7=_0x55082d/_0x41eeeb;
_0x41eeeb=-_0x578f75/_0x41eeeb;
var _0x45b58a=_0x3621fb*_0x4899b7+_0xd5ada8*_0x41eeeb,_0x4a0c16=_0x4899b7*_0x45b58a,_0x45b58a=_0x41eeeb*_0x45b58a;
if(_0x4a0c16*_0x4a0c16+_0x45b58a*_0x45b58a>=_0x50490b*_0x50490b+_0x338ae0*_0x338ae0)return _0x4aab8f||0.5>_0x578f75*(_0xd5ada8-_0x338ae0)-_0x55082d*(_0x3621fb-_0x50490b);
_0x43c3b9['pos']['x']=_0x3df764+_0x50490b-_0x4a0c16;
_0x43c3b9['pos']['y']=_0x397732+_0x338ae0-_0x45b58a;
_0x43c3b9['collision']['slope']={
'x':_0x578f75,'y':_0x55082d,'nx':_0x4899b7,'ny':_0x41eeeb
};
return!0x0;

}return!0x1;

}
});
var _0x220bc9=0x1/0x3,_0x25ae53=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x25ae53,!0x0],6:[0x0,_0x25ae53,0x1,_0x220bc9,!0x0],7:[0x0,_0x220bc9,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x25ae53,0x1,0x1,0x0,!0x0],43:[_0x220bc9,0x1,_0x25ae53,0x0,!0x0],54:[0x0,0x1,_0x220bc9,0x0,!0x0],27:[0x0,0x0,0x1,_0x220bc9,!0x0],28:[0x0,_0x220bc9,0x1,_0x25ae53,!0x0],29:[0x0,_0x25ae53,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x220bc9,0x1,!0x0],44:[_0x220bc9,0x0,_0x25ae53,0x1,!0x0],55:[_0x25ae53,0x0,0x1,0x1,!0x0],16:[0x1,_0x220bc9,0x0,0x0,!0x0],17:[0x1,_0x25ae53,0x0,_0x220bc9,!0x0],18:[0x1,0x1,0x0,_0x25ae53,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x220bc9,0x1,0x0,0x0,!0x0],41:[_0x25ae53,0x1,_0x220bc9,0x0,!0x0],52:[0x1,0x1,_0x25ae53,0x0,!0x0],38:[0x1,_0x25ae53,0x0,0x1,!0x0],39:[0x1,_0x220bc9,0x0,_0x25ae53,!0x0],40:[0x1,0x0,0x0,_0x220bc9,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x25ae53,0x1,!0x0],42:[_0x25ae53,0x0,_0x220bc9,0x1,!0x0],53:[_0x220bc9,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x5e6134,_0xd0f5df,_0xabdba5,_0x20b35d){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x5e6134+_0xabdba5,'y':_0xd0f5df+_0x20b35d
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

},'init':function(_0x1ebf7d,_0x84e697,_0x45b0e5){
this['parent'](_0x1ebf7d,_0x84e697);
this['setTileset'](_0x45b0e5);

},'setTileset':function(_0x58ab92){
this['tilesetName']=_0x58ab92 instanceof ig['Image']?_0x58ab92['path']:_0x58ab92;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x6d11c6,_0x19e619){
this['scroll']['x']=_0x6d11c6/this['distance'];
this['scroll']['y']=_0x19e619/this['distance'];

},'preRenderMapToChunks':function(){
var _0x3523c2=this['width']*this['tilesize']*ig['system']['scale'],_0x15b8c6=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x3523c2,_0x15b8c6),this['chunkSize']);
var _0x5921b0=Math['ceil'](_0x3523c2/this['chunkSize']),_0x397b0b=Math['ceil'](_0x15b8c6/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x3d86e3=0x0;
_0x3d86e3<_0x397b0b;
_0x3d86e3++){
this['preRenderedChunks'][_0x3d86e3]=[];
for(var _0x573b1c=0x0;
_0x573b1c<_0x5921b0;
_0x573b1c++)this['preRenderedChunks'][_0x3d86e3][_0x573b1c]=this['preRenderChunk'](_0x573b1c,_0x3d86e3,_0x573b1c==_0x5921b0-0x1?_0x3523c2-_0x573b1c*this['chunkSize']:this['chunkSize'],_0x3d86e3==_0x397b0b-0x1?_0x15b8c6-_0x3d86e3*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x25dde0,_0x39f162,_0x27f68a,_0x35b0e4){
var _0x1a9f47=_0x27f68a/this['tilesize']/ ig['system']['scale']+0x1,_0x1d2e96=_0x35b0e4/this['tilesize']/ ig['system']['scale']+0x1,_0x4863ab=_0x25dde0*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x2d50a1=_0x39f162*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x25dde0=Math['floor'](_0x25dde0*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x39f162=Math['floor'](_0x39f162*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x43fbf2=ig['$new']('canvas');
_0x43fbf2['width']=_0x27f68a;
_0x43fbf2['height']=_0x35b0e4;
_0x43fbf2['retinaResolutionEnabled']=!0x1;
_0x35b0e4=_0x43fbf2['getContext']('2d');
ig['System']['scaleMode'](_0x43fbf2,_0x35b0e4);
_0x27f68a=ig['system']['context'];
ig['system']['context']=_0x35b0e4;
for(_0x35b0e4=0x0;
_0x35b0e4<_0x1a9f47;
_0x35b0e4++)for(var _0x2905ac=0x0;
_0x2905ac<_0x1d2e96;
_0x2905ac++)if(_0x35b0e4+_0x25dde0<this['width']&&_0x2905ac+_0x39f162<this['height']){
var _0x44514a=this['data'][_0x2905ac+_0x39f162][_0x35b0e4+_0x25dde0];
_0x44514a&&this['tiles']['drawTile'](_0x35b0e4*this['tilesize']-_0x4863ab,_0x2905ac*this['tilesize']-_0x2d50a1,_0x44514a-0x1,this['tilesize']);

}ig['system']['context']=_0x27f68a;
return _0x43fbf2;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x183f4c=ig['system']['getDrawPos'](this['scroll']['x']),_0x4a2c76=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x4fdb00=this['width']*this['tilesize']*ig['system']['scale'],_0x183f4c=(_0x183f4c%_0x4fdb00+_0x4fdb00)%_0x4fdb00,_0x4fdb00=this['height']*this['tilesize']*ig['system']['scale'],_0x4a2c76=(_0x4a2c76%_0x4fdb00+_0x4fdb00)%_0x4fdb00;
var _0x4fdb00=Math['max'](Math['floor'](_0x183f4c/this['chunkSize']),0x0),_0x1ec834=Math['max'](Math['floor'](_0x4a2c76/this['chunkSize']),0x0),_0x42ebab=Math['ceil']((_0x183f4c+ig['system']['realWidth'])/this['chunkSize']),_0x25ba9c=Math['ceil']((_0x4a2c76+ig['system']['realHeight'])/this['chunkSize']),_0x5eab03=this['preRenderedChunks'][0x0]['length'],_0x2fdc12=this['preRenderedChunks']['length'];
this['repeat']||(_0x42ebab=Math['min'](_0x42ebab,_0x5eab03),_0x25ba9c=Math['min'](_0x25ba9c,_0x2fdc12));
for(var _0x329f3e=0x0;
_0x1ec834<_0x25ba9c;
_0x1ec834++){
for(var _0x3cb040=0x0,_0x310425=_0x4fdb00;
_0x310425<_0x42ebab;
_0x310425++){
var _0x55cb74=this['preRenderedChunks'][_0x1ec834%_0x2fdc12][_0x310425%_0x5eab03],_0x4aa2fb=-_0x183f4c+_0x310425*this['chunkSize']-_0x3cb040,_0x382147=-_0x4a2c76+_0x1ec834*this['chunkSize']-_0x329f3e;
ig['system']['context']['drawImage'](_0x55cb74,_0x4aa2fb,_0x382147);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x4aa2fb,_0x382147,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x55cb74['width']<this['chunkSize']&&_0x4aa2fb+_0x55cb74['width']<ig['system']['realWidth']&&(_0x3cb040+=this['chunkSize']-_0x55cb74['width'],_0x42ebab++);

}this['repeat']&&_0x55cb74['height']<this['chunkSize']&&_0x382147+_0x55cb74['height']<ig['system']['realHeight']&&(_0x329f3e+=this['chunkSize']-_0x55cb74['height'],_0x25ba9c++);

}
},'drawTiled':function(){
for(var _0x36d7bf=0x0,_0x2f5ce2=null,_0x686cb5=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x344d5c=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x8d7762=this['scroll']['x']%this['tilesize'],_0x334534=this['scroll']['y']%this['tilesize'],_0x12c528=-_0x8d7762-this['tilesize'],_0x8d7762=ig['system']['width']+this['tilesize']-_0x8d7762,_0x41257b=ig['system']['height']+this['tilesize']-_0x334534,_0x365cd0=-0x1,_0x334534=-_0x334534-this['tilesize'];
_0x334534<_0x41257b;
_0x365cd0++,_0x334534+=this['tilesize']){
var _0xd035be=_0x365cd0+_0x344d5c;
if(_0xd035be>=this['height']||0x0>_0xd035be){
if(!this['repeat'])continue;
_0xd035be=(_0xd035be%this['height']+this['height'])%this['height'];

}for(var _0x42c965=-0x1,_0x20867e=_0x12c528;
_0x20867e<_0x8d7762;
_0x42c965++,_0x20867e+=this['tilesize']){
_0x36d7bf=_0x42c965+_0x686cb5;
if(_0x36d7bf>=this['width']||0x0>_0x36d7bf){
if(!this['repeat'])continue;
_0x36d7bf=(_0x36d7bf%this['width']+this['width'])%this['width'];

}if(_0x36d7bf=this['data'][_0xd035be][_0x36d7bf])(_0x2f5ce2=this['anims'][_0x36d7bf-0x1])?_0x2f5ce2['draw'](_0x20867e,_0x334534):this['tiles']['drawTile'](_0x20867e,_0x334534,_0x36d7bf-0x1,this['tilesize']);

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

},'loadLevel':function(_0x2ab4ac){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x212cfa=0x0;
_0x212cfa<_0x2ab4ac['entities']['length'];
_0x212cfa++){
var _0x435639=_0x2ab4ac['entities'][_0x212cfa];
this['spawnEntity'](_0x435639['type'],_0x435639['x'],_0x435639['y'],_0x435639['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x212cfa=0x0;
_0x212cfa<_0x2ab4ac['layer']['length'];
_0x212cfa++)if(_0x435639=_0x2ab4ac['layer'][_0x212cfa],'collision'==_0x435639['name'])this['collisionMap']=new ig['CollisionMap'](_0x435639['tilesize'],_0x435639['data']);
else{
var _0xd7c44f=new ig['BackgroundMap'](_0x435639['tilesize'],_0x435639['data'],_0x435639['tilesetName']);
_0xd7c44f['anims']=this['backgroundAnims'][_0x435639['tilesetName']]||{

};
_0xd7c44f['repeat']=_0x435639['repeat'];
_0xd7c44f['distance']=_0x435639['distance'];
_0xd7c44f['foreground']=!!_0x435639['foreground'];
_0xd7c44f['preRender']=!!_0x435639['preRender'];
_0xd7c44f['name']=_0x435639['name'];
this['backgroundMaps']['push'](_0xd7c44f);

}for(_0x212cfa=0x0;
_0x212cfa<this['entities']['length'];
_0x212cfa++)this['entities'][_0x212cfa]['ready']();

},'loadLevelDeferred':function(_0x32c82c){
this['_levelToLoad']=_0x32c82c;

},'getMapByName':function(_0x53c936){
if('collision'==_0x53c936)return this['collisionMap'];
for(var _0x221f77=0x0;
_0x221f77<this['backgroundMaps']['length'];
_0x221f77++)if(this['backgroundMaps'][_0x221f77]['name']==_0x53c936)return this['backgroundMaps'][_0x221f77];
return null;

},'getEntityByName':function(_0x3113cc){
return this['namedEntities'][_0x3113cc];

},'getEntitiesByType':function(_0x5f00ef){
_0x5f00ef='string'===typeof _0x5f00ef?ig['global'][_0x5f00ef]:_0x5f00ef;
for(var _0x915028=[],_0x33356f=0x0;
_0x33356f<this['entities']['length'];
_0x33356f++){
var _0x5c124b=this['entities'][_0x33356f];
_0x5c124b instanceof _0x5f00ef&&!_0x5c124b['_killed']&&_0x915028['push'](_0x5c124b);

}return _0x915028;

},'spawnEntity':function(_0x460ccc,_0xd49422,_0x1c6ddf,_0x5b7064){
var _0x55359c='string'===typeof _0x460ccc?ig['global'][_0x460ccc]:_0x460ccc;
if(!_0x55359c)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x460ccc;
_0x460ccc=new _0x55359c(_0xd49422,_0x1c6ddf,_0x5b7064||{

});
this['entities']['push'](_0x460ccc);
_0x460ccc['name']&&(this['namedEntities'][_0x460ccc['name']]=_0x460ccc);
return _0x460ccc;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x4ea68a){
_0x4ea68a['name']&&delete this['namedEntities'][_0x4ea68a['name']];
_0x4ea68a['_killed']=!0x0;
_0x4ea68a['type']=ig['Entity']['TYPE']['NONE'];
_0x4ea68a['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x4ea68a['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x4ea68a);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x32daa0=0x0;
_0x32daa0<this['_deferredKill']['length'];
_0x32daa0++)this['_deferredKill'][_0x32daa0]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x32daa0]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x40708c in this['backgroundAnims']){
var _0x32daa0=this['backgroundAnims'][_0x40708c],_0x1b244e;
for(_0x1b244e in _0x32daa0)_0x32daa0[_0x1b244e]['update']();

}
},'updateEntities':function(){
for(var _0x32add8=0x0;
_0x32add8<this['entities']['length'];
_0x32add8++){
var _0x43daf6=this['entities'][_0x32add8];
_0x43daf6['_killed']||_0x43daf6['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x208e1d;
for(_0x208e1d=0x0;
_0x208e1d<this['backgroundMaps']['length'];
_0x208e1d++){
var _0x28f0cf=this['backgroundMaps'][_0x208e1d];
if(_0x28f0cf['foreground'])break;
_0x28f0cf['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x28f0cf['draw']();

}this['drawEntities']();
for(_0x208e1d;
_0x208e1d<this['backgroundMaps']['length'];
_0x208e1d++)_0x28f0cf=this['backgroundMaps'][_0x208e1d],_0x28f0cf['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x28f0cf['draw']();

},'drawEntities':function(){
for(var _0x31eaf3=0x0;
_0x31eaf3<this['entities']['length'];
_0x31eaf3++)this['entities'][_0x31eaf3]['draw']();

},'checkEntities':function(){
for(var _0x57a9c0={

},_0x5e8ef2=0x0;
_0x5e8ef2<this['entities']['length'];
_0x5e8ef2++){
var _0xc94935=this['entities'][_0x5e8ef2];
if(!(_0xc94935['type']==ig['Entity']['TYPE']['NONE']&&_0xc94935['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0xc94935['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x8ec8d6={

},_0x2c70da=Math['floor'](_0xc94935['pos']['y']/this['cellSize']),_0x2286db=Math['floor']((_0xc94935['pos']['x']+_0xc94935['size']['x'])/this['cellSize'])+0x1,_0x576139=Math['floor']((_0xc94935['pos']['y']+_0xc94935['size']['y'])/this['cellSize'])+0x1,_0x1f4332=Math['floor'](_0xc94935['pos']['x']/this['cellSize']);
_0x1f4332<_0x2286db;
_0x1f4332++)for(var _0x4c8ba4=_0x2c70da;
_0x4c8ba4<_0x576139;
_0x4c8ba4++)if(_0x57a9c0[_0x1f4332])if(_0x57a9c0[_0x1f4332][_0x4c8ba4]){
for(var _0x6d0fe7=_0x57a9c0[_0x1f4332][_0x4c8ba4],_0x2715d8=0x0;
_0x2715d8<_0x6d0fe7['length'];
_0x2715d8++)_0xc94935['touches'](_0x6d0fe7[_0x2715d8])&&!_0x8ec8d6[_0x6d0fe7[_0x2715d8]['id']]&&(_0x8ec8d6[_0x6d0fe7[_0x2715d8]['id']]=!0x0,ig['Entity']['checkPair'](_0xc94935,_0x6d0fe7[_0x2715d8]));
_0x6d0fe7['push'](_0xc94935);

}else _0x57a9c0[_0x1f4332][_0x4c8ba4]=[_0xc94935];
else _0x57a9c0[_0x1f4332]={

},_0x57a9c0[_0x1f4332][_0x4c8ba4]=[_0xc94935];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x3300af,_0x2443a7){
return _0x3300af['zIndex']-_0x2443a7['zIndex'];

},'POS_X':function(_0x2cfdd4,_0xfd0127){
return _0x2cfdd4['pos']['x']+_0x2cfdd4['size']['x']-(_0xfd0127['pos']['x']+_0xfd0127['size']['x']);

},'POS_Y':function(_0x57e19a,_0x39f493){
return _0x57e19a['pos']['y']+_0x57e19a['size']['y']-(_0x39f493['pos']['y']+_0x39f493['size']['y']);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x1cf403,_0x5d547d){
_0x5d547d['imageSmoothingEnabled']=_0x5d547d['msImageSmoothingEnabled']=_0x5d547d['mozImageSmoothingEnabled']=_0x5d547d['oImageSmoothingEnabled']=!0x1;
_0x1cf403['style']['imageRendering']='-moz-crisp-edges';
_0x1cf403['style']['imageRendering']='-o-crisp-edges';
_0x1cf403['style']['imageRendering']='-webkit-optimize-contrast';
_0x1cf403['style']['imageRendering']='crisp-edges';
_0x1cf403['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x2bcbab,_0x5771f7){
_0x5771f7['imageSmoothingEnabled']=_0x5771f7['msImageSmoothingEnabled']=_0x5771f7['mozImageSmoothingEnabled']=_0x5771f7['oImageSmoothingEnabled']=!0x0;
_0x2bcbab['style']['imageRendering']='';
_0x2bcbab['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x590db9=!0x1;
try{
_0x590db9=window['self']!==window['top'],!0x1===_0x590db9&&(_0x590db9=0x0<window['frames']['length']);

}catch(_0x2c2ec3){
_0x590db9=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x3836f4){
var _0x4d02c4=_0x3836f4['target']['tagName'];
if(!('INPUT'==_0x4d02c4||'TEXTAREA'==_0x4d02c4))if(_0x4d02c4='keydown'==_0x3836f4['type']?_0x3836f4['keyCode']:0x2==_0x3836f4['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x590db9&&0x0>_0x4d02c4&&window['focus'](),('touchstart'==_0x3836f4['type']||'mousedown'==_0x3836f4['type'])&&this['mousemove'](_0x3836f4),_0x4d02c4=this['bindings'][_0x4d02c4])this['actions'][_0x4d02c4]=!0x0,this['locks'][_0x4d02c4]||(this['presses'][_0x4d02c4]=!0x0,this['locks'][_0x4d02c4]=!0x0),_0x3836f4['stopPropagation'](),_0x3836f4['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x530372){
var _0x2c16ce=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x356a92={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x356a92=ig['system']['canvas']['getBoundingClientRect']());
_0x530372=_0x530372['touches']?_0x530372['touches'][0x0]:_0x530372;
this['mouse']['x']=(_0x530372['clientX']-_0x356a92['left'])/_0x2c16ce;
this['mouse']['y']=(_0x530372['clientY']-_0x356a92['top'])/_0x2c16ce;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x18b88b){

}
},'keyup':function(_0xfbb381){
var _0x37b080=_0xfbb381['target']['tagName'];
if(!('INPUT'==_0x37b080||'TEXTAREA'==_0x37b080))if(_0x37b080=this['bindings']['keyup'==_0xfbb381['type']?_0xfbb381['keyCode']:0x2==_0xfbb381['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x37b080]=!0x0;
_0xfbb381['stopPropagation']();
_0xfbb381['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x35f03d){

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'libelsuit','source':'media/fonts/libel-suit-rg'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x5b9938=document['createElement']('style');
_0x5b9938['type']='text/css';
for(var _0x4f7271='',_0x40a278=0x0;
_0x40a278<this['fonts']['length'];
_0x40a278++)var _0x1db212=this['fonts'][_0x40a278],_0x4f7271=_0x4f7271+('@font-face\x20{
font-family:\x20\x27'+_0x1db212['name']+'\x27;
src:\x20url(\x27'+_0x1db212['source']+'.eot\x27);
src:\x20url(\x27'+_0x1db212['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x1db212['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x1db212['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x1db212['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x1db212['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x5b9938['appendChild'](document['createTextNode'](_0x4f7271));
document['head']['appendChild'](_0x5b9938);

}
},'isValid':function(){
for(var _0x128b05=0x0;
_0x128b05<this['fonts']['length'];
_0x128b05++)if(!this['_isValidName'](this['fonts'][_0x128b05]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x14ccd9){
return-0x1==_0x14ccd9['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x239d59,_0x501a75){
this['onload']=_0x239d59;
this['onerror']=_0x501a75;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x472f4f=[],_0x2be3ef=0x0;
_0x2be3ef<this['fontInfo']['fonts']['length'];
_0x2be3ef++){
var _0x3679f5=new FontFaceObserver(this['fontInfo']['fonts'][_0x2be3ef]['name']);
_0x472f4f['push'](_0x3679f5['load']());

}Promise['all'](_0x472f4f)['then'](this['onload'])['catch'](this['onerror']);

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
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x118f93){
this['debug']&&console['log']('play\x20sound\x20',_0x118f93);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x131ad6){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x131ad6?this['stayMuteFlag']=!0x0:_0x131ad6&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x1ff16f){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x1ff16f?this['stayMuteFlag']=!0x1:_0x1ff16f&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x1106e3,_0xec6910){
this['parent'](_0x1106e3,_0xec6910);
for(var _0x2951df in _0x1106e3)this['soundList'][_0x2951df]=_0x2951df,ig['music']['add'](_0x1106e3[_0x2951df]['path']+'.*',_0x2951df);
_0xec6910&&_0xec6910['loop']&&(ig['music']['loop']=_0xec6910['loop']);

},'play':function(_0x5cc34c){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x5cc34c?ig['music']['play'](_0x5cc34c):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x3beace){
console['log']('impactmusic:',_0x3beace);
ig['music']['volume']=0x0>_0x3beace?0x0:isNaN(_0x3beace)?0x1:0x1<_0x3beace?0x1:_0x3beace;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x536905){
this['parent'](_0x536905);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x3419f1){
this['parent'](_0x3419f1);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x52e95a,_0x3905f2){
this['parent'](_0x52e95a,_0x3905f2);
for(var _0x353471 in _0x52e95a){
var _0x41644f=new ig['Sound'](_0x52e95a[_0x353471]['path']+'.*');
this['soundList'][_0x353471]=_0x41644f;

}
},'play':function(_0x1c9f49){
this['stayMuteFlag']||('object'===typeof _0x1c9f49?(console['log'](_0x1c9f49+'\x20exists'),_0x1c9f49['play']()):'string'===typeof _0x1c9f49&&this['soundList'][_0x1c9f49]['play']());

},'stop':function(_0x4a475d){
this['parent'](_0x4a475d);
_0x4a475d['stop']();

},'volume':function(_0x337ba6){
ig['soundManager']['volume']=0x0>_0x337ba6?0x0:isNaN(_0x337ba6)?0x1:0x1<_0x337ba6?0x1:_0x337ba6;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0xacc00c){
this['parent'](_0xacc00c);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x1da5b8){
this['parent'](_0x1da5b8);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x23084f,_0x1c1c74){
this['parent'](_0x23084f,_0x1c1c74);
for(var _0x330983 in _0x23084f){
var _0x55b485=_0x23084f[_0x330983]['path'],_0x55b485=new Howl({
'src':[_0x55b485+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x55b485+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x330983]=_0x55b485;

}
},'play':function(_0x582dd7){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x582dd7?_0x582dd7['play']():'string'===typeof _0x582dd7&&this['soundList'][_0x582dd7]['play']());

},'stop':function(_0x22f53f){
this['parent'](_0x22f53f);
'object'===typeof _0x22f53f?_0x22f53f['stop']():'string'===typeof _0x22f53f&&this['soundList'][_0x22f53f]['stop']();

},'volume':function(_0x420d20){
for(var _0x16da08 in this['soundList']){
if(0x0>_0x420d20){
this['soundList'][_0x16da08]['volume'](0x0);
break;

}isNaN(_0x420d20)?this['soundList'][_0x16da08]['volume'](0x1):0x1<_0x420d20?this['soundList'][_0x16da08]['volume'](0x1):this['soundList'][_0x16da08]['volume'](_0x420d20);

}
},'getVolume':function(){
for(var _0x63f3cf in this['soundList'])return this['soundList'][_0x63f3cf]['volume']();

},'mute':function(_0x2ec867){
this['parent'](_0x2ec867);
Howler['mute'](!0x0);

},'unmute':function(_0x6f2342){
this['parent'](_0x6f2342);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x3dfdcc,_0x5c0420){
this['parent'](_0x3dfdcc,_0x5c0420);
for(var _0x404a4a in _0x3dfdcc){
var _0x4a8006=_0x3dfdcc[_0x404a4a]['path'],_0x4a8006=new Howl({
'src':[_0x4a8006+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x4a8006+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x404a4a]=_0x4a8006;

}
},'play':function(_0x45c393){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x45c393)this['bgmPlaying']=!0x0,_0x45c393['play']();
else if('string'===typeof _0x45c393)this['bgmPlaying']=!0x0,this['soundList'][_0x45c393]['play']();
else for(var _0x2e0aa8 in this['soundList']){
this['soundList'][_0x2e0aa8]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x4c8a3e){
this['parent'](_0x4c8a3e);
if(this['bgmPlaying']){
for(var _0x447daa in this['soundList'])this['soundList'][_0x447daa]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x32bf72){
console['log']('howler',_0x32bf72);
for(var _0x200d7a in this['soundList']){
if(0x0>_0x32bf72){
this['soundList'][_0x200d7a]['volume'](0x0);
break;

}isNaN(_0x32bf72)?this['soundList'][_0x200d7a]['volume'](0x1):0x1<_0x32bf72?this['soundList'][_0x200d7a]['volume'](0x1):this['soundList'][_0x200d7a]['volume'](_0x32bf72);

}
},'getVolume':function(){
for(var _0x4b3796 in this['soundList'])return this['soundList'][_0x4b3796]['volume']();

},'mute':function(_0xc5a544){
this['parent'](_0xc5a544);
Howler['mute'](!0x0);

},'unmute':function(_0x16e617){
this['parent'](_0x16e617);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x4b2a2c,_0x57ace7){
this['parent'](_0x4b2a2c,_0x57ace7);
for(var _0x27b511 in _0x4b2a2c){
this['soundList'][_0x27b511]=_0x27b511;
var _0x16d70b=_0x4b2a2c[_0x27b511]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x16d70b+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x16d70b+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x4b2a2c[_0x27b511]['startMp3'],'end':_0x4b2a2c[_0x27b511]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x45df89){
console['log']('jukebox:',_0x45df89);
0x0>=_0x45df89?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x45df89)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x45df89?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x45df89);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x21a872){
this['parent'](_0x21a872);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x5b4eec){
this['parent'](_0x5b4eec);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x453597){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x426bf7){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x3f0e1c){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x453597));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x453597,this['initWebAudio'](_0x453597));

},'initWebAudio':function(_0x50e788){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x25fd42='start',_0x57cbda='stop',_0x12e034=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x12e034['start']&&(_0x25fd42='noteOn');
this['webaudio']['compatibility']['start']=_0x25fd42;
'function'!==typeof _0x12e034['stop']&&(_0x57cbda='noteOff');
this['webaudio']['compatibility']['stop']=_0x57cbda;
for(var _0x21aff3 in _0x50e788){
this['soundList'][_0x21aff3]=_0x21aff3;
var _0x57cbda=_0x50e788[_0x21aff3]['path'],_0x25fd42=_0x57cbda+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x7bc40a=_0x57cbda+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x7bc40a=_0x25fd42):(_0x57cbda=navigator['userAgent']['toLowerCase'](),-0x1!=_0x57cbda['indexOf']('safari')&&-0x1>=_0x57cbda['indexOf']('chrome')&&(_0x7bc40a=_0x25fd42),_0x57cbda['indexOf']('win64')&&(_0x7bc40a=_0x25fd42));
var _0x1cfca7=new XMLHttpRequest();
_0x1cfca7['open']('GET',_0x7bc40a,!0x0);
_0x1cfca7['responseType']='arraybuffer';
_0x1cfca7['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x1cfca7['response'],function(_0x2bfa56){
this['webaudio']['buffer']=_0x2bfa56;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x7bc40a+'\x22.');

});

}['bind'](this);
_0x1cfca7['send']();
if(0x4==_0x1cfca7['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x3c54b2){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x50e788));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x59d9ac=function(){
var _0x12e7ca=webaudio['context'],_0x160f80=_0x12e7ca['createBuffer'](0x1,0x1,0x5622),_0x40bf9a=_0x12e7ca['createBufferSource']();
_0x40bf9a['buffer']=_0x160f80;
_0x40bf9a['connect'](_0x12e7ca['destination']);
'undefined'===typeof _0x40bf9a['start']?_0x40bf9a['noteOn'](0x0):_0x40bf9a['start'](0x0);
setTimeout(function(){
(_0x40bf9a['playbackState']===_0x40bf9a['PLAYING_STATE']||_0x40bf9a['playbackState']===_0x40bf9a['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x59d9ac,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x59d9ac,!0x1);

}
},'initHTML5Audio':function(_0x2a11ae){
if(this['useHTML5Audio']&&this['audio']){
var _0x9ca570=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x9ca570['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x9ca570['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x9ca570['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x9ca570['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x9ca570['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x9ca570['canPlayType']('audio/x-m4a;
')||_0x9ca570['canPlayType']('audio/m4a;
')||_0x9ca570['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x9ca570['canPlayType']('audio/x-mp4;
')||_0x9ca570['canPlayType']('audio/mp4;
')||_0x9ca570['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x9ca570['canPlayType']('audio/webm;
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
for(var _0x21fa3e in _0x2a11ae){
this['soundList'][_0x21fa3e]=_0x21fa3e;
var _0x3d5da6=_0x2a11ae[_0x21fa3e]['path'],_0x9ca570=_0x3d5da6+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3d5da6=_0x3d5da6+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x2a7b7d=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x2a7b7d=_0x9ca570:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x2a7b7d=_0x3d5da6);
if(_0x2a7b7d){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x2a7b7d=_0x3d5da6):(_0x2a11ae=navigator['userAgent']['toLowerCase'](),-0x1!=_0x2a11ae['indexOf']('safari')&&-0x1>=_0x2a11ae['indexOf']('chrome')&&(_0x2a7b7d=_0x3d5da6));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x2a7b7d;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x2a7b7d;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x3f4dcc=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x3f4dcc,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x3f4dcc,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x1b0bac,_0x32a256){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x32a256&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x29e187='start',_0x1021b5='stop',_0x505c5c=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x505c5c['start']&&(_0x29e187='noteOn');
this['webaudio']['compatibility']['start']=_0x29e187;
'function'!==typeof _0x505c5c['stop']&&(_0x1021b5='noteOff');
this['webaudio']['compatibility']['stop']=_0x1021b5;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x1ff51b){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x1b0bac||isNaN(_0x1b0bac))_0x1b0bac=0x0,this['pausedTime']&&(_0x1b0bac=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x1b0bac,this['webaudio']['buffer']['duration']-_0x1b0bac),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x1b0bac));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x1b0bac);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x26e68c=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x1b0bac)&&(_0x1b0bac=0x0,this['pausedTime']&&(_0x1b0bac=this['pausedTime'])),_0x29e187=this['_duration']-_0x1b0bac,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x5a2e3a=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x5a2e3a;

}this['play']();

}['bind'](this),0x3e8*_0x29e187+this['playDelay']),0x4===_0x26e68c['readyState']||!_0x26e68c['readyState']&&navigator['isCocoonJS'])_0x26e68c['readyState']=0x4,_0x26e68c['currentTime']=_0x1b0bac,_0x26e68c['muted']=this['muteFlag']||_0x26e68c['muted'],_0x26e68c['volume']=this['_volume'],setTimeout(function(){
_0x26e68c['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x5b1739=function(){
typeof('function'==this['play'])&&(this['play'](),_0x26e68c['removeEventListener']('canplaythrough',_0x5b1739,!0x1));

}['bind'](this);
_0x26e68c['addEventListener']('canplaythrough',_0x5b1739,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x22fa92=this['audio'];
0x4==_0x22fa92['readyState']&&(this['pausedTime']=_0x22fa92['currentTime'],_0x22fa92['currentTime']=0x0,_0x22fa92['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x7b2a10){
if(isNaN(_0x7b2a10)||null==_0x7b2a10)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x7b2a10,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x244e46){
this['parent'](_0x244e46);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x124216){
this['parent'](_0x124216);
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
},'fall':{
'path':'media/audio/play/fall'
},'jump':{
'path':'media/audio/play/jump'
},'click':{
'path':'media/audio/click'
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-handler')['requires']('plugins.audio.impact-music-player','plugins.audio.impact-sound-player','plugins.audio.howler-player','plugins.audio.howler-music-player','plugins.audio.jukebox-player','plugins.audio.webaudio-music-player','plugins.audio.sound-info')['defines'](function(){
ig['SoundHandler']=ig['Class']['extend']({
'bgmPlayer':null,'sfxPlayer':null,'focusBlurMute':!0x1,'soundInfo':new SoundInfo(),'init':function(){
console['log']('Initiating\x20sound\x20handler');
ig['ua']['mobile']?(this['bgmPlayer']=new WebaudioMusicPlayer(this['soundInfo']['bgm'],{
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
Howler&&(Howler['ctx']&&'running'!==Howler['ctx']['state']&&Howler['ctx']['resume'](),Howler['_audioUnlocked']||'function'===typeof Howler['_unlockAudio']&&Howler['_unlockAudio']());
ig&&ig['webaudio_ctx']&&ig['webaudio_ctx']['state']&&'running'!==ig['webaudio_ctx']['state']&&ig['webaudio_ctx']['resume']();
this['bgmPlayer']['webaudio']&&this['bgmPlayer']['webaudio']['context']&&this['bgmPlayer']['webaudio']['context']['state']&&'running'!==this['bgmPlayer']['webaudio']['context']['state']&&this['bgmPlayer']['webaudio']['context']['resume']();

},'checkBGM':function(){
return this['bgmPlayer']['stayMuteFlag'];

},'checkSFX':function(){
return this['sfxPlayer']['stayMuteFlag'];

},'muteSFX':function(_0x49e1c7){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x49e1c7);

},'muteBGM':function(_0x177b00){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x177b00);

},'unmuteSFX':function(_0x1ad4f7){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x1ad4f7);

},'unmuteBGM':function(_0x2697e9){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x2697e9);

},'muteAll':function(_0x294cb7){
this['muteSFX'](_0x294cb7);
this['muteBGM'](_0x294cb7);

},'unmuteAll':function(_0x464d98){
this['unlockWebAudio']();
this['unmuteSFX'](_0x464d98);
this['unmuteBGM'](_0x464d98);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x3e041b;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x57d303=this['bgmPlayer']['jukeboxPlayer'];
if(_0x57d303){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x3e041b=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x966c4d=0.1;
ig['ua']['mobile']&&(_0x966c4d=0.115,ig['ua']['android']&&(_0x966c4d=0.45,_0x3e041b&&(_0x966c4d=0.3)));
_0x57d303['settings']['spritemap']['music']&&(_0x3e041b=_0x57d303['settings']['spritemap']['music']['end']-_0x966c4d,_0x57d303['getCurrentTime']()>=_0x3e041b&&(_0x3e041b=_0x57d303['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x57d303['play'](_0x3e041b,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x966c4d)):_0x57d303['setCurrentTime'](_0x3e041b)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x3e041b=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x966c4d=0.1,ig['ua']['mobile']&&(_0x966c4d=0.115,ig['ua']['android']&&(_0x966c4d=0.45,_0x3e041b&&(_0x966c4d=0.3))),_0x57d303=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x57d303=0.05),ig['music']['currentTrack']&&(_0x3e041b=ig['music']['currentTrack']['duration']-_0x966c4d,ig['music']['currentTrack']['currentTime']>=_0x3e041b&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x57d303,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x966c4d)):ig['music']['currentTrack']['currentTime']=_0x57d303)));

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
var _0x3d6c67=null;
this['browserPrefixes']['forEach'](function(_0x9e03fa){
if(this['getHiddenPropertyName'](_0x9e03fa)in document)return _0x3d6c67=_0x9e03fa;

}['bind'](this));
return _0x3d6c67;

},'getHiddenPropertyName':function(_0x22f9c5){
return _0x22f9c5?_0x22f9c5+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x28a95c){
return(_0x28a95c?_0x28a95c:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x235e47){
return _0x235e47?_0x235e47+'VisibilityState':'visibilityState';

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

},'focus':function(_0x4b01a5){
window['focus']&&_0x4b01a5&&window['focus']();

},'handleDelayedEvent':function(_0x1f9fd4){
if(!this['hasView']()||'pause'===_0x1f9fd4['type']||'pageHide'===_0x1f9fd4['type']||'blur'===_0x1f9fd4['type']||'focusout'===_0x1f9fd4['type']){
if('blur'===_0x1f9fd4['type']||'focusout'===_0x1f9fd4['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x1f9fd4);

}if('focus'===_0x1f9fd4['type']||'focusin'===_0x1f9fd4['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x1f9fd4);

},'startDelayedEventHandler':function(_0x4eabab){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x369824){
this['handleDelayedEvent'](_0x369824);

}['bind'](this,_0x4eabab),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x4eabab):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x8bc374){
this['handleDelayedEvent'](_0x8bc374);

}['bind'](this,_0x4eabab),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x4eabab):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0xce4e2a){
this['handleDelayedEvent'](_0xce4e2a);

}['bind'](this,_0x4eabab),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x4eabab);

},'onChange':function(_0x437d42){
this['startDelayedEventHandler'](_0x437d42);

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

},'addEvent':function(_0x116fa6,_0x2d98bb,_0x20255d,_0x3129d8){
if(this['JQUERYAVAILABLE'])_0x116fa6['on'](_0x2d98bb,_0x20255d);
else _0x116fa6['addEventListener'](_0x2d98bb,_0x20255d,_0x3129d8);

},'create':function(_0x258805){
return this['JQUERYAVAILABLE']?$('<'+_0x258805+'>'):ig['$new'](_0x258805);

},'getElementByClass':function(_0x289c1a){
return this['JQUERYAVAILABLE']?$('.'+_0x289c1a):document['getElementsByClassName'](_0x289c1a);

},'getElementById':function(_0x35af71){
return this['JQUERYAVAILABLE']?0x0<$(_0x35af71)['length']?$(_0x35af71):null:ig['$'](_0x35af71);

},'appendChild':function(_0x521cb5,_0x208a0a){
this['JQUERYAVAILABLE']?_0x521cb5['append'](_0x208a0a):_0x521cb5['appendChild'](_0x208a0a);

},'appendToBody':function(_0xcfb400){
this['JQUERYAVAILABLE']?$('body')['append'](_0xcfb400):document['body']['appendChild'](_0xcfb400);

},'resize':function(_0x35ecc0,_0x25dd6b,_0x271ea4){
if(this['JQUERYAVAILABLE'])_0x35ecc0['width'](_0x25dd6b['toFixed'](0x2)),_0x35ecc0['height'](_0x271ea4['toFixed'](0x2));
else{
var _0x708e1e=_0x35ecc0['style']['visibility'];
_0x25dd6b='width:'+_0x25dd6b['toFixed'](0x2)+'px;
\x20height:'+_0x271ea4['toFixed'](0x2)+'px;
';
this['attr'](_0x35ecc0,'style',_0x25dd6b);
_0x35ecc0['style']['visibility']=_0x708e1e;

}
},'resizeOffsetLeft':function(_0x4ba335,_0x2e0613,_0x1be8d5,_0x5520cf){
if(this['JQUERYAVAILABLE'])_0x4ba335['width'](_0x2e0613['toFixed'](0x2)),_0x4ba335['height'](_0x1be8d5['toFixed'](0x2)),_0x4ba335['css']('left',_0x5520cf);
else{
var _0x5927a6=_0x4ba335['style']['visibility'];
_0x2e0613='width:'+_0x2e0613['toFixed'](0x2)+'px;
\x20height:'+_0x1be8d5['toFixed'](0x2)+'px;
\x20left:\x20'+_0x5520cf['toFixed'](0x2)+'px;
';
this['attr'](_0x4ba335,'style',_0x2e0613);
_0x4ba335['style']['visibility']=_0x5927a6;

}
},'resizeOffset':function(_0xacf324,_0x275ac8,_0x175b12,_0x530e8b,_0x4c7cca){
if(this['JQUERYAVAILABLE'])_0xacf324['width'](_0x275ac8['toFixed'](0x2)),_0xacf324['height'](_0x175b12['toFixed'](0x2)),_0xacf324['css']('left',_0x530e8b),_0xacf324['css']('top',_0x4c7cca);
else{
var _0x31076c=_0xacf324['style']['visibility'];
_0x275ac8='width:'+_0x275ac8['toFixed'](0x2)+'px;
\x20height:'+_0x175b12['toFixed'](0x2)+'px;
\x20left:\x20'+_0x530e8b['toFixed'](0x2)+'px;
\x20top:\x20'+_0x4c7cca['toFixed'](0x2)+'px;
';
this['attr'](_0xacf324,'style',_0x275ac8);
_0xacf324['style']['visibility']=_0x31076c;

}
},'css':function(_0x2c367f,_0x3cabca){
if(this['JQUERYAVAILABLE'])_0x2c367f['css'](_0x3cabca);
else{
var _0x42c96f='',_0x5cddbb;
for(_0x5cddbb in _0x3cabca)_0x42c96f+=_0x5cddbb+':'+_0x3cabca[_0x5cddbb]+';
';
this['attr'](_0x2c367f,'style',_0x42c96f);

}
},'getOffsets':function(_0x5405bc){
return this['JQUERYAVAILABLE']?(_0x5405bc=_0x5405bc['offset'](),{
'left':_0x5405bc['left'],'top':_0x5405bc['top']
}):{
'left':_0x5405bc['offsetLeft'],'top':_0x5405bc['offsetTop']
};

},'attr':function(_0x55dfcb,_0x59acd6,_0x22cc30){
if('undefined'===typeof _0x22cc30)return this['JQUERYAVAILABLE']?_0x55dfcb['attr'](_0x59acd6):_0x55dfcb['getAttribute'](_0x59acd6);
this['JQUERYAVAILABLE']?_0x55dfcb['attr'](_0x59acd6,_0x22cc30):_0x55dfcb['setAttribute'](_0x59acd6,_0x22cc30);

},'show':function(_0x5f42cb){
_0x5f42cb&&'undefined'!==typeof _0x5f42cb&&(this['JQUERYAVAILABLE']?(_0x5f42cb['show'](),_0x5f42cb['css']('visibility','visible')):_0x5f42cb&&(_0x5f42cb['style']?_0x5f42cb['style']['visibility']='visible':_0x5f42cb[0x0]&&(_0x5f42cb[0x0]['style']['visibility']='visible')));

},'hide':function(_0x1ab398){
_0x1ab398&&'undefined'!==typeof _0x1ab398&&(this['JQUERYAVAILABLE']?(_0x1ab398['hide'](),_0x1ab398['css']('visibility','hidden')):_0x1ab398&&(_0x1ab398['style']?_0x1ab398['style']['visibility']='hidden':_0x1ab398[0x0]&&(_0x1ab398[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x3f5fa3){
for(var _0x321982=window['location']['search']['substring'](0x1)['split']('&'),_0x367723=0x0;
_0x367723<_0x321982['length'];
_0x367723++){
var _0xc59abd=_0x321982[_0x367723]['split']('=');
if(decodeURIComponent(_0xc59abd[0x0])==_0x3f5fa3)return decodeURIComponent(_0xc59abd[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x377eef=this['getQueryVariable']('device');
if(_0x377eef)switch(_0x377eef){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x575a66=this['getQueryVariable']('force-rotate');
if(_0x575a66)switch(_0x575a66){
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
Vector2=function(_0x5f9f65,_0x55acf6){
this['x']=_0x5f9f65||0x0;
this['y']=_0x55acf6||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x275e49){
typeof _0x275e49===this['valType']&&(this['y']=_0x275e49);
return this['y'];

},'col':function(_0x53daa0){
typeof _0x53daa0===this['valType']&&(this['x']=_0x53daa0);
return this['x'];

},'add':function(_0x35154e){
_0x35154e instanceof Vector2?(this['x']+=_0x35154e['x'],this['y']+=_0x35154e['y']):(this['x']+=_0x35154e,this['y']+=_0x35154e);
return this;

},'sub':function(_0x424777){
_0x424777 instanceof Vector2?(this['x']-=_0x424777['x'],this['y']-=_0x424777['y']):(this['x']-=_0x424777,this['y']-=_0x424777);
return this;

},'mul':function(_0x33d60d){
_0x33d60d instanceof Vector2?(this['x']*=_0x33d60d['x'],this['y']*=_0x33d60d['y']):(this['x']*=_0x33d60d,this['y']*=_0x33d60d);
return this;

},'div':function(_0xf5ca13){
_0xf5ca13 instanceof Vector2?(0x0!=_0xf5ca13['x']&&(this['x']/=_0xf5ca13['x']),0x0!=_0xf5ca13['y']&&(this['y']/=_0xf5ca13['y'])):0x0!=_0xf5ca13&&(this['x']/=_0xf5ca13,this['y']/=_0xf5ca13);
return this;

},'equals':function(_0x3de434){
return this['x']==_0x3de434['x']&&this['y']==_0x3de434['y'];

},'dot':function(_0x3eeae6){
return this['x']*_0x3eeae6['x']+this['y']*_0x3eeae6['y'];

},'cross':function(_0x27c5c7){
return this['x']*_0x27c5c7['y']-this['y']*_0x27c5c7['x'];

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

},'angleTo':function(_0x42042f){
return Math['acos'](this['dot'](_0x42042f)/(this['length']()*_0x42042f['length']()));

},'toArray':function(_0x174c6a){
return[this['x'],this['y']]['slice'](0x0,_0x174c6a||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x53feb3,_0x5c972a){
this['x']=_0x53feb3;
this['y']=_0x5c972a;
return this;

},'unit':function(){
var _0x53c518=this['length']();
if(0x0<_0x53c518)return new Vector2(this['x']/_0x53c518,this['y']/_0x53c518);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x14e663=this['x'];
this['x']=-this['y'];
this['y']=_0x14e663;
return this;

},'turnLeft':function(){
var _0x451777=this['x'];
this['x']=this['y'];
this['y']=-_0x451777;
return this;

},'rotate':function(_0x486223){
var _0x31bb8b=this['clone']();
this['x']=_0x31bb8b['x']*Math['cos'](_0x486223)-_0x31bb8b['y']*Math['sin'](_0x486223);
this['y']=_0x31bb8b['x']*Math['sin'](_0x486223)+_0x31bb8b['y']*Math['cos'](_0x486223);
return this;

}
};
Vector2['negative']=function(_0x1f3d64){
return new Vector2(-_0x1f3d64['x'],-_0x1f3d64['y']);

};
Vector2['add']=function(_0xee6aac,_0x58f789){
return _0x58f789 instanceof Vector2?new Vector2(_0xee6aac['x']+_0x58f789['x'],_0xee6aac['y']+_0x58f789['y']):new Vector2(_0xee6aac['x']+v,_0xee6aac['y']+v);

};
Vector2['subtract']=function(_0x4f2fb5,_0x5959db){
return _0x5959db instanceof Vector2?new Vector2(_0x4f2fb5['x']-_0x5959db['x'],_0x4f2fb5['y']-_0x5959db['y']):new Vector2(_0x4f2fb5['x']-v,_0x4f2fb5['y']-v);

};
Vector2['multiply']=function(_0x582c92,_0x11ab5c){
return _0x11ab5c instanceof Vector2?new Vector2(_0x582c92['x']*_0x11ab5c['x'],_0x582c92['y']*_0x11ab5c['y']):new Vector2(_0x582c92['x']*v,_0x582c92['y']*v);

};
Vector2['divide']=function(_0x2480ac,_0x54426a){
return _0x54426a instanceof Vector2?new Vector2(_0x2480ac['x']/_0x54426a['x'],_0x2480ac['y']/_0x54426a['y']):new Vector2(_0x2480ac['x']/v,_0x2480ac['y']/v);

};
Vector2['equals']=function(_0x2b8bf7,_0x285109){
return _0x2b8bf7['x']==_0x285109['x']&&_0x2b8bf7['y']==_0x285109['y'];

};
Vector2['dot']=function(_0x54e3a6,_0x15c7df){
return _0x54e3a6['x']*_0x15c7df['x']+_0x54e3a6['y']*_0x15c7df['y'];

};
Vector2['cross']=function(_0x416048,_0x17ac4b){
return _0x416048['x']*_0x17ac4b['y']-_0x416048['y']*_0x17ac4b['x'];

};

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x3c0,0x21c)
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
},'init':function(_0x386fa1){
this['domHandler']=_0x386fa1;
if('undefined'===typeof _0x386fa1)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x53d733=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x53d733['x'],this['mobile']['actualSize']['y']/_0x53d733['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x503611=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x503611=_0x503611['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x53d733['x']*_0x503611;
this['mobile']['actualSize']['y']=_0x53d733['y']*_0x503611;
this['scaleRatioMultiplier']['x']=_0x503611;
this['scaleRatioMultiplier']['y']=_0x503611;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x53d733=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x53d733['x'],this['desktop']['actualSize']['y']/_0x53d733['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x503611=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x503611=_0x503611['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x53d733['x']*_0x503611,this['desktop']['actualSize']['y']=_0x53d733['y']*_0x503611,this['scaleRatioMultiplier']['x']=_0x503611,this['scaleRatioMultiplier']['y']=_0x503611);

},'resizeLayers':function(){
for(var _0x432a70=0x0;
_0x432a70<this['coreDivsToResize']['length'];
_0x432a70++){
var _0x4aad2e=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x432a70]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x387e95=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x3dddbf=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x387e95&&(_0x387e95=0x0);
0x0>_0x3dddbf&&(_0x3dddbf=0x0);
ig['domHandler']['resizeOffset'](_0x4aad2e,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x387e95,_0x3dddbf);
var _0x5695ad=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x4aad2e,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x5695ad=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x387e95=Math['min'](_0x5695ad['x'],_0x5695ad['y']),_0x5695ad=this['mobile']['actualResolution']['y']*_0x387e95,_0x10fd53=this['mobile']['actualResolution']['x']*_0x387e95,_0x387e95=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x5695ad/0x2),_0x3dddbf=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x10fd53/0x2);
0x0>_0x387e95&&(_0x387e95=0x0);
0x0>_0x3dddbf&&(_0x3dddbf=0x0);
ig['domHandler']['resizeOffset'](_0x4aad2e,Math['floor'](_0x5695ad),Math['floor'](_0x10fd53),_0x387e95,_0x3dddbf);

}
}else ig['domHandler']['resize'](_0x4aad2e,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x4aad2e,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x387e95=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x3dddbf=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x387e95&&(_0x387e95=0x0),0x0>_0x3dddbf&&(_0x3dddbf=0x0),ig['domHandler']['resizeOffset'](_0x4aad2e,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x387e95,_0x3dddbf));

}for(var _0x1e421a in this['adsToResize'])_0x432a70=ig['domHandler']['getElementById']('#'+_0x1e421a),_0x4aad2e=ig['domHandler']['getElementById']('#'+_0x1e421a+'-Box'),_0x5695ad=(window['innerWidth']-this['adsToResize'][_0x1e421a]['box-width'])/0x2+'px',_0x387e95=(window['innerHeight']-this['adsToResize'][_0x1e421a]['box-height'])/0x2+'px',_0x432a70&&ig['domHandler']['css'](_0x432a70,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x4aad2e&&ig['domHandler']['css'](_0x4aad2e,{
'left':_0x5695ad,'top':_0x387e95
});
_0x432a70=ig['domHandler']['getElementById']('#canvas');
_0x4aad2e=ig['domHandler']['getOffsets'](_0x432a70);
_0x432a70=_0x4aad2e['left'];
_0x4aad2e=_0x4aad2e['top'];
_0x5695ad=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x1e421a in this['dynamicClickableEntityDivs']){
_0x387e95=ig['domHandler']['getElementById']('#'+_0x1e421a);
if(ig['ua']['mobile']){
var _0x10fd53=this['dynamicClickableEntityDivs'][_0x1e421a]['entity_pos_x'],_0x26b494=this['dynamicClickableEntityDivs'][_0x1e421a]['entity_pos_y'],_0x59fa30=this['dynamicClickableEntityDivs'][_0x1e421a]['width'],_0x3dddbf=this['dynamicClickableEntityDivs'][_0x1e421a]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x10fd53=Math['floor'](_0x432a70+_0x10fd53*this['scaleRatioMultiplier']['x'])+'px',_0x26b494=Math['floor'](_0x4aad2e+_0x26b494*this['scaleRatioMultiplier']['y'])+'px',_0x59fa30=Math['floor'](_0x59fa30*this['scaleRatioMultiplier']['x'])+'px',_0x3dddbf=Math['floor'](_0x3dddbf*this['scaleRatioMultiplier']['y'])+'px'):(_0x10fd53=Math['floor'](_0x10fd53*this['sizeRatio']['x'])+'px',_0x26b494=Math['floor'](_0x26b494*this['sizeRatio']['y'])+'px',_0x59fa30=Math['floor'](_0x59fa30*this['sizeRatio']['x'])+'px',_0x3dddbf=Math['floor'](_0x3dddbf*this['sizeRatio']['y'])+'px');

}else _0x10fd53=this['dynamicClickableEntityDivs'][_0x1e421a]['entity_pos_x'],_0x26b494=this['dynamicClickableEntityDivs'][_0x1e421a]['entity_pos_y'],_0x59fa30=this['dynamicClickableEntityDivs'][_0x1e421a]['width'],_0x3dddbf=this['dynamicClickableEntityDivs'][_0x1e421a]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x10fd53=Math['floor'](_0x10fd53*this['sizeRatio']['x'])+'px',_0x26b494=Math['floor'](_0x26b494*this['sizeRatio']['y'])+'px',_0x59fa30=Math['floor'](_0x59fa30*this['sizeRatio']['x'])+'px',_0x3dddbf=Math['floor'](_0x3dddbf*this['sizeRatio']['y'])+'px'):(_0x10fd53=Math['floor'](_0x432a70+_0x10fd53*this['scaleRatioMultiplier']['x'])+'px',_0x26b494=Math['floor'](_0x4aad2e+_0x26b494*this['scaleRatioMultiplier']['y'])+'px',_0x59fa30=Math['floor'](_0x59fa30*this['scaleRatioMultiplier']['x'])+'px',_0x3dddbf=Math['floor'](_0x3dddbf*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x387e95,{
'float':'left','position':'absolute','left':_0x10fd53,'top':_0x26b494,'width':_0x59fa30,'height':_0x3dddbf,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x1e421a]['font-size']&&ig['domHandler']['css'](_0x387e95,{
'font-size':this['dynamicClickableEntityDivs'][_0x1e421a]['font-size']*_0x5695ad+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x4a407e=!0x1,_0x4a407e=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x22dc48=this['domHandler']['getElementById']('#orientate'),_0x13764d=this['domHandler']['getElementById']('#game');
_0x4a407e?(this['domHandler']['show'](_0x22dc48),this['domHandler']['hide'](_0x13764d),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x13764d),this['domHandler']['hide'](_0x22dc48),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x3d8740 in this['adsToResize']){
var _0x12c8b9=ig['domHandler']['getElementById']('#'+_0x3d8740),_0x1f632d=ig['domHandler']['getElementById']('#'+_0x3d8740+'-Box'),_0x400745=(window['innerWidth']-this['adsToResize'][_0x3d8740]['box-width'])/0x2+'px',_0x4e5bcb=(window['innerHeight']-this['adsToResize'][_0x3d8740]['box-height'])/0x2+'px';
_0x12c8b9&&ig['domHandler']['css'](_0x12c8b9,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x1f632d&&ig['domHandler']['css'](_0x1f632d,{
'left':_0x400745,'top':_0x4e5bcb
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x16fa42){
_0x16fa42['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x1e8c99){
_0x1e8c99['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x46cae7){
_0x46cae7['preventDefault']();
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
document['ontouchmove']=function(_0xe3b0e0){
window['scrollTo'](0x0,0x1);
_0xe3b0e0['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x2c9824=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x50262b='ontouchstart'in document['documentElement'];
if(_0x2c9824&&_0x50262b){
var _0x567c78=_0x2c9824=!0x1,_0x229102=0x0,_0x5e73f8=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x2c9824=!0x0);

}catch(_0x2c278f){

}try{
if(_0x2c9824)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0xeccecd){

}_0x2c9824=document['head']||document['body'];
_0x50262b=document['createElement']('style');
_0x50262b['type']='text/css';
_0x50262b['styleSheet']?_0x50262b['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x50262b['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x2c9824['appendChild'](_0x50262b);
try{
addEventListener('test',null,{
get 'passive'(){
_0x567c78=!0x0;

}
});

}catch(_0x4f70ef){

}document['addEventListener']('touchstart',function(_0x4cdb64){
0x1===_0x4cdb64['touches']['length']&&(_0x229102=_0x4cdb64['touches'][0x0]['clientY'],_0x5e73f8=0x0===window['pageYOffset']);

},!!_0x567c78&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x244e19){
var _0x2ae75d;
if(_0x2ae75d=_0x5e73f8){
_0x5e73f8=!0x1;
_0x2ae75d=_0x244e19['touches'][0x0]['clientY'];
var _0x535d4a=_0x2ae75d-_0x229102;
_0x2ae75d=(_0x229102=_0x2ae75d,0x0<_0x535d4a);

}if(_0x2ae75d)return _0x244e19['preventDefault']();

},!!_0x567c78&&{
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
},'run':function(_0x3da42b,_0x13d9ce){
if(this['apiAvailable'][_0x3da42b])this['apiAvailable'][_0x3da42b](_0x13d9ce);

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

},'isSet':function(_0x59b61b){
return null!==this['get'](_0x59b61b);

},'initUnset':function(_0x22369e,_0x159167){
null===this['get'](_0x22369e)&&this['set'](_0x22369e,_0x159167);

},'get':function(_0xb9b139){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0xb9b139));

}catch(_0x122017){
return window['localStorage']['getItem'](_0xb9b139);

}
},'getInt':function(_0x3702c5){
return~~this['get'](_0x3702c5);

},'getFloat':function(_0x5776c6){
return parseFloat(this['get'](_0x5776c6));

},'getBool':function(_0x306cc7){
return!!this['get'](_0x306cc7);

},'key':function(_0x3d0862){
return this['isCapable']()?window['localStorage']['key'](_0x3d0862):null;

},'set':function(_0x4cc8df,_0x33cec8){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x4cc8df,JSON['stringify'](_0x33cec8));

}catch(_0x58ca35){
console['log'](_0x58ca35);

}
},'setHighest':function(_0x33fa0b,_0x149dc6){
_0x149dc6>this['getFloat'](_0x33fa0b)&&this['set'](_0x33fa0b,_0x149dc6);

},'remove':function(_0x2e32e1){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x2e32e1);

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
for(var _0x3bdac0 in this['bindings']){
this[_0x3bdac0]=_0x3bdac0;
for(var _0x44afda=0x0;
_0x44afda<this['bindings'][_0x3bdac0]['length'];
_0x44afda++)ig['input']['bind'](this['bindings'][_0x3bdac0][_0x44afda],_0x3bdac0);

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
for(var _0x44f243 in this['bindings']){
this[_0x44f243]=_0x44f243;
for(var _0x4f62f3=0x0;
_0x4f62f3<this['bindings'][_0x44f243]['length'];
_0x4f62f3++)ig['input']['bind'](this['bindings'][_0x44f243][_0x4f62f3],_0x44f243);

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
var _0x5805a4=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x5805a4&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x5805a4;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x490789){
return'object'==typeof _0x490789?_0x490789['pressed']:0x1==_0x490789;

},'buttonDown':function(_0x2af237){
if(_0x2af237=this['bindings'][_0x2af237])this['states'][_0x2af237]=!0x0,this['downLocks'][_0x2af237]||(this['presses'][_0x2af237]=!0x0,this['downLocks'][_0x2af237]=!0x0);

},'buttonUp':function(_0x26eeac){
if((_0x26eeac=this['bindings'][_0x26eeac])&&this['downLocks'][_0x26eeac]&&!this['upLocks'][_0x26eeac])this['states'][_0x26eeac]=!0x1,this['releases'][_0x26eeac]=!0x0,this['upLocks'][_0x26eeac]=!0x0;

},'clearPressed':function(){
for(var _0x1fbb49 in this['releases'])this['states'][_0x1fbb49]=!0x1,this['downLocks'][_0x1fbb49]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x3768bb,_0x26c450){
this['bindings'][_0x3768bb]=_0x26c450;

},'unbind':function(_0x3b3982){
this['releases'][this['bindings'][_0x3b3982]]=!0x0;
this['bindings'][_0x3b3982]=null;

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

},'state':function(_0x7a0fe8){
return this['states'][_0x7a0fe8];

},'pressed':function(_0x5ce39a){
return this['presses'][_0x5ce39a];

},'released':function(_0x35f23e){
return this['releases'][_0x35f23e];

},'clamp':function(_0x184d7a,_0x16d386,_0x18fce1){
return _0x184d7a<_0x16d386?_0x16d386:_0x184d7a>_0x18fce1?_0x18fce1:_0x184d7a;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x577ffa in this['bindings']){
for(var _0xe00731=!0x1,_0x1b4fcf=0x0;
_0x1b4fcf<this['list']['length'];
_0x1b4fcf++){
var _0x51e73a=this['list'][_0x1b4fcf];
if(_0x51e73a&&_0x51e73a['buttons']&&this['buttonPressed'](_0x51e73a['buttons'][_0x577ffa])){
_0xe00731=!0x0;
break;

}
}_0xe00731?this['buttonDown'](_0x577ffa):this['buttonUp'](_0x577ffa);

}for(_0x1b4fcf=0x0;
_0x1b4fcf<this['list']['length'];
_0x1b4fcf++)if((_0x51e73a=this['list'][_0x1b4fcf])&&_0x51e73a['axes']){
_0x577ffa=_0x51e73a['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0xe00731=_0x51e73a['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x5f393c=_0x51e73a['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x51e73a=_0x51e73a['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x577ffa)?0x0:_0x577ffa;
this['leftStick']['y']+=isNaN(_0xe00731)?0x0:_0xe00731;
this['rightStick']['x']+=isNaN(_0x5f393c)?0x0:_0x5f393c;
this['rightStick']['y']+=isNaN(_0x51e73a)?0x0:_0x51e73a;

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
for(var _0x280d80 in this['bindings'])for(var _0x366d19=0x0;
_0x366d19<this['bindings'][_0x280d80]['length'];
_0x366d19++)ig['gamepadInput']['bind'](this['bindings'][_0x280d80][_0x366d19],_0x280d80);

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
for(var _0xa946b9=[],_0x1145b4=0x0;
_0x1145b4<ig['multitouchInput']['touches']['length'];
_0x1145b4++){
var _0x25a84e=ig['multitouchInput']['touches'][_0x1145b4];
_0xa946b9['push']({
'x':_0x25a84e['x'],'y':_0x25a84e['y']
});

}return _0xa946b9;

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

},'touchmove':function(_0x532760){
if(ig['ua']['touchDevice']){
var _0x4edff2=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x446351=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4edff2=ig['system']['scale']*(_0x4edff2/ ig['system']['realWidth']),_0x446351=ig['system']['scale']*(_0x446351/ ig['system']['realHeight']);
if(_0x532760['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x532760['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x4e224c={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4e224c=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x2d8427=0x0;
_0x2d8427<_0x532760['touches']['length'];
_0x2d8427++){
var _0x2b4ee0=_0x532760['touches'][_0x2d8427];
_0x2b4ee0&&this['touches']['push']({
'x':(_0x2b4ee0['clientX']-_0x4e224c['left'])/_0x4edff2,'y':(_0x2b4ee0['clientY']-_0x4e224c['top'])/_0x446351
});

}
}else this['windowMove'](_0x532760);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5cb204){

}
},'touchdown':function(_0x45c58f){
var _0x3b8da8=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x202751=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x3b8da8=ig['system']['scale']*(_0x3b8da8/ ig['system']['realWidth']),_0x202751=ig['system']['scale']*(_0x202751/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x45c58f);
else if(ig['ua']['touchDevice']&&_0x45c58f['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x45c58f['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x11a130={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x11a130=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x2edd31=0x0;
_0x2edd31<_0x45c58f['touches']['length'];
_0x2edd31++){
var _0x5c56da=_0x45c58f['touches'][_0x2edd31];
_0x5c56da&&this['touches']['push']({
'x':(_0x5c56da['clientX']-_0x11a130['left'])/_0x3b8da8,'y':(_0x5c56da['clientY']-_0x11a130['top'])/_0x202751
});

}
}
},'touchup':function(_0x2632c6){
var _0x2054be=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x2054be=ig['system']['scale']*(_0x2054be/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x2632c6);
else{
this['lastEventUp']=_0x2632c6;
var _0x171c1a={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x171c1a=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x2632c6=(_0x2632c6['changedTouches'][0x0]['clientX']-_0x171c1a['left'])/_0x2054be;
for(_0x2054be=0x0;
_0x2054be<this['touches']['length'];
_0x2054be++)this['touches'][_0x2054be]['x']>=_0x2632c6-0x28&&this['touches'][_0x2054be]['x']<=_0x2632c6+0x28&&this['touches']['splice'](_0x2054be,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x106157){

}
},'windowKeyDown':function(_0x4be8be){
var _0x544ec3=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x40f21a=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x544ec3=ig['system']['scale']*(_0x544ec3/ ig['system']['realWidth']),_0x40f21a=ig['system']['scale']*(_0x40f21a/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x47195f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x47195f=ig['system']['canvas']['getBoundingClientRect']());
_0x4be8be=_0x4be8be['changedTouches']?_0x4be8be['changedTouches']:[_0x4be8be];
for(var _0x59dac8=0x0;
_0x59dac8<_0x4be8be['length'];
++_0x59dac8){
for(var _0x4bab7a=_0x4be8be[_0x59dac8],_0x35e114='undefined'!=typeof _0x4bab7a['identifier']?_0x4bab7a['identifier']:'undefined'!=typeof _0x4bab7a['pointerId']?_0x4bab7a['pointerId']:0x1,_0x498c50=(_0x4bab7a['clientX']-_0x47195f['left'])/_0x544ec3,_0x4bab7a=(_0x4bab7a['clientY']-_0x47195f['top'])/_0x40f21a,_0x5b5601=0x0;
_0x5b5601<this['touches']['length'];
++_0x5b5601)this['touches'][_0x5b5601]['identifier']==_0x35e114&&this['touches']['splice'](_0x5b5601,0x1);
this['touches']['push']({
'x':_0x498c50,'y':_0x4bab7a,'identifier':_0x35e114
});

}for(_0x544ec3=0x0;
_0x544ec3<this['touches']['length'];
_0x544ec3++);

}
},'windowKeyUp':function(_0x45658b){
_0x45658b='undefined'!=typeof _0x45658b['identifier']?_0x45658b['identifier']:'undefined'!=typeof _0x45658b['pointerId']?_0x45658b['pointerId']:0x1;
for(var _0x3a2046=0x0;
_0x3a2046<this['touches']['length'];
++_0x3a2046)this['touches'][_0x3a2046]['identifier']==_0x45658b&&this['touches']['splice'](_0x3a2046,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x254eea){

}
},'windowMove':function(_0x3d8e79){
var _0x2b59a1=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x4ee113=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x2b59a1=ig['system']['scale']*(_0x2b59a1/ ig['system']['realWidth']),_0x4ee113=ig['system']['scale']*(_0x4ee113/ ig['system']['realHeight']),_0x1cc6fa={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1cc6fa=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x49fd52='undefined'!=typeof _0x3d8e79['identifier']?_0x3d8e79['identifier']:'undefined'!=typeof _0x3d8e79['pointerId']?_0x3d8e79['pointerId']:0x1,_0x8256f9=0x0;
_0x8256f9<this['touches']['length'];
++_0x8256f9)if(this['touches'][_0x8256f9]['identifier']==_0x49fd52){
var _0x3c07d1=(_0x3d8e79['clientY']-_0x1cc6fa['top'])/_0x4ee113;
this['touches'][_0x8256f9]['x']=(_0x3d8e79['clientX']-_0x1cc6fa['left'])/_0x2b59a1;
this['touches'][_0x8256f9]['y']=_0x3c07d1;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4644b9){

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

},'initUnset':function(_0x592330,_0x276e1e){
null===this['get'](_0x592330)&&this['set'](_0x592330,_0x276e1e);

},'set':function(_0x5032bf,_0x34ba3a){
this['tempData'][_0x5032bf]=JSON['stringify'](_0x34ba3a);

},'setHighest':function(_0x5a10eb,_0x55a816){
_0x55a816>this['getFloat'](_0x5a10eb)&&this['set'](_0x5a10eb,_0x55a816);

},'get':function(_0x28ff75){
return'undefined'==typeof this['tempData'][_0x28ff75]?null:JSON['parse'](this['tempData'][_0x28ff75]);

},'getInt':function(_0x2d629a){
return~~this['get'](_0x2d629a);

},'getFloat':function(_0xbf1a09){
return parseFloat(this['get'](_0xbf1a09));

},'getBool':function(_0x11e29c){
return!!this['get'](_0x11e29c);

},'isSet':function(_0x249d93){
return null!==this['get'](_0x249d93);

},'remove':function(_0x3c5f43){
delete this['tempData'][_0x3c5f43];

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

}catch(_0x326d71){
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

},'press':function(_0x36a51e){
return ig['input']['pressed'](_0x36a51e)||this['gamepad']&&this['gamepad']['press'](_0x36a51e)?!0x0:!0x1;

},'held':function(_0x19b707){
return ig['input']['state'](_0x19b707)||this['gamepad']&&this['gamepad']['state'](_0x19b707)?!0x0:!0x1;

},'release':function(_0x58a0e6){
return ig['input']['released'](_0x58a0e6)||this['gamepad']&&this['gamepad']['released'](_0x58a0e6)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x45ddfa,_0x267b3c,_0x463d03,_0x5ab7de,_0x2afd35){
return _0x45ddfa['x']>_0x267b3c+_0x5ab7de||_0x45ddfa['x']<_0x267b3c||_0x45ddfa['y']>_0x463d03+_0x2afd35||_0x45ddfa['y']<_0x463d03?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x2fe58f){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x407494){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x407494);

},'storageGet':function(_0x5903c1){
return!this['localStorageSupport']?null:this['storage']['get'](_0x5903c1);

},'storageSet':function(_0x3bf3c7,_0x12ecf4){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x3bf3c7,_0x12ecf4);

},'assert':function(_0x3b2d77,_0x99d6c9,_0x1819c3){
if(_0x99d6c9!==_0x1819c3)throw'actualValue:'+_0x99d6c9+'\x20not\x20equal\x20to\x20testValue:'+_0x1819c3+'\x20at\x20'+_0x3b2d77;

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
'sound':0.5,'music':0.5,'level':0x1,'score':0x0
};

};
ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

};
ig['Game']['prototype']['loadAll']=function(){
var _0x542ed5=this['storage']['get'](this['storageName']);
if(null===_0x542ed5||'undefined'===typeof _0x542ed5)_0x542ed5=this['initData']();
for(var _0x959c6d in _0x542ed5)this['sessionData'][_0x959c6d]=_0x542ed5[_0x959c6d];
this['storage']['set'](this['storageName'],_0x542ed5);

};
ig['Game']['prototype']['saveAll']=function(){
var _0xbf983b=this['storage']['get'](this['storageName']),_0x4c363d;
for(_0x4c363d in _0xbf983b)_0xbf983b[_0x4c363d]=this['sessionData'][_0x4c363d];
this['storage']['set'](this['storageName'],_0xbf983b);

};
ig['Game']['prototype']['load']=function(_0x122fc4){
return this['storage']['get'](this['storageName'])[_0x122fc4];

};
ig['Game']['prototype']['save']=function(_0x237547,_0x1d2ff2){
var _0x5a08e6=this['storage']['get'](this['storageName']);
_0x5a08e6[_0x237547]=_0x1d2ff2;
this['storage']['set'](this['storageName'],_0x5a08e6);

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','splashDesktop':new ig['Image']('media/graphics/pixel/bg-0.png'),'splashMobile':new ig['Image']('media/graphics/pixel/bg-0.png'),'frameBG':new ig['Image']('media/graphics/pixel/frame-bg.png'),'frameFill':new ig['Image']('media/graphics/pixel/frame-fill.png'),'title':new ig['Image']('media/graphics/pixel/title.png'),'imageSky':new ig['Image']('media/graphics/pixel/bg-0.png'),'init':function(_0x2c4e49,_0x33bb75){
this['parent'](_0x2c4e49,_0x33bb75);
ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
this['draw']();
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}['bind'](this)):ig['system']['setGame'](MyGame);

},'tapToStartDiv':function(_0x26853c){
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
\x20font-family:\x20arial;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>';
(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x24f9aa){
console['log'](_0x24f9aa);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['desktopCoverDIV']['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x26853c&&_0x26853c();

}['bind'](this));

}
},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
var _0x4a6f13=ig['system']['context'];
_0x4a6f13['save']();
this['drawBG']();
_0x4a6f13['drawImage'](this['frameBG']['data'],0.5*(ig['system']['width']-this['frameBG']['width']),ig['system']['height']-0x4b,this['frameBG']['width'],this['frameBG']['height']);
0x0>=this['_drawStatus']?this['_drawStatus']:0x1<this['_drawStatus']&&(this['_drawStatus']=0x1);
var _0x2ec6d7=this['_drawStatus']*this['frameFill']['width'],_0x2eb4f1=this['frameFill']['height'];
!(0x0>=_0x2ec6d7)&&!(0x0>=_0x2eb4f1)&&(_0x4a6f13['drawImage'](this['frameFill']['data'],0x0,0x0,_0x2ec6d7,_0x2eb4f1,0.5*(ig['system']['width']-this['frameFill']['width']),ig['system']['height']-0x4b,_0x2ec6d7,_0x2eb4f1),_0x4a6f13['restore'](),this['drawTitle']());

},'drawTitle':function(){
var _0x459853=ig['system']['context'];
_0x459853['save']();
_0x459853['translate'](0.5*ig['system']['width']-0x14,0xfa);
ig['ua']['mobile']&&_0x459853['scale'](0.75,0.75);
this['title']['draw'](-0.5*this['title']['width'],-0.5*this['title']['height']);
_0x459853['restore']();

},'drawBG':function(){
var _0x302de6=ig['system']['context'];
_0x302de6['save']();
this['imageSky']['draw'](0x0,ig['system']['height']-this['imageSky']['height']);
_0x302de6['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x566a6b){
for(var _0x87e2ba=0x0;
_0x87e2ba<this['length'];
++_0x87e2ba)if(this[_0x87e2ba]===_0x566a6b)return _0x87e2ba;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x3d0455=[],_0x2bb25c=0x0;
_0x2bb25c<this['tweens']['length'];
_0x2bb25c++)this['tweens'][_0x2bb25c]['update'](),this['tweens'][_0x2bb25c]['complete']||_0x3d0455['push'](this['tweens'][_0x2bb25c]);
this['tweens']=_0x3d0455;

}
};
ig['Entity']['prototype']['tween']=function(_0xeb4029,_0x1dbadf,_0x2ae66c){
_0xeb4029=new ig['Tween'](this,_0xeb4029,_0x1dbadf,_0x2ae66c);
this['tweens']['push'](_0xeb4029);
return _0xeb4029;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x5e4002=0x0;
_0x5e4002<this['tweens']['length'];
_0x5e4002++)this['tweens'][_0x5e4002]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x5ba6da=0x0;
_0x5ba6da<this['tweens']['length'];
_0x5ba6da++)this['tweens'][_0x5ba6da]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x1b50d6){
for(var _0x1540cc=0x0;
_0x1540cc<this['tweens']['length'];
_0x1540cc++)this['tweens'][_0x1540cc]['stop'](_0x1b50d6);

};
ig['Tween']=function(_0x58187d,_0x94bf89,_0x3cef29,_0x29713a){
var _0x11efb3={

},_0x324ab3={

},_0x69c153={

},_0x106057=0x0,_0x12ee4e=!0x1,_0x50ee44=!0x1,_0x474aa1=!0x1;
this['duration']=_0x3cef29;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x29713a);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x41128c){
_0x474aa1=_0x41128c;

};
this['initEnd']=function(_0x9a075f,_0x8762db,_0x213b94){
if('object'!==typeof _0x8762db[_0x9a075f])_0x213b94[_0x9a075f]=_0x8762db[_0x9a075f];
else for(subprop in _0x8762db[_0x9a075f])_0x213b94[_0x9a075f]||(_0x213b94[_0x9a075f]={

}),this['initEnd'](subprop,_0x8762db[_0x9a075f],_0x213b94[_0x9a075f]);

};
this['initStart']=function(_0x4c1aca,_0x1984ae,_0x5053ce,_0x19c6b7){
if('object'!==typeof _0x5053ce[_0x4c1aca])'undefined'!==typeof _0x1984ae[_0x4c1aca]&&(_0x19c6b7[_0x4c1aca]=_0x5053ce[_0x4c1aca]);
else for(subprop in _0x5053ce[_0x4c1aca])_0x19c6b7[_0x4c1aca]||(_0x19c6b7[_0x4c1aca]={

}),'undefined'!==typeof _0x1984ae[_0x4c1aca]&&this['initStart'](subprop,_0x1984ae[_0x4c1aca],_0x5053ce[_0x4c1aca],_0x19c6b7[_0x4c1aca]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x106057=0x0;
-0x1==_0x58187d['tweens']['indexOf'](this)&&_0x58187d['tweens']['push'](this);
_0x50ee44=!0x0;
_0x12ee4e=new ig['Timer']();
for(var _0x3efd87 in _0x94bf89)this['initEnd'](_0x3efd87,_0x94bf89,_0x324ab3);
for(_0x3efd87 in _0x324ab3)this['initStart'](_0x3efd87,_0x324ab3,_0x58187d,_0x11efb3),this['initDelta'](_0x3efd87,_0x69c153,_0x58187d,_0x324ab3);

};
this['initDelta']=function(_0x471cd3,_0x4f0dd7,_0x4804d4,_0x3d4973){
if('object'!==typeof _0x3d4973[_0x471cd3])_0x4f0dd7[_0x471cd3]=_0x3d4973[_0x471cd3]-_0x4804d4[_0x471cd3];
else for(subprop in _0x3d4973[_0x471cd3])_0x4f0dd7[_0x471cd3]||(_0x4f0dd7[_0x471cd3]={

}),this['initDelta'](subprop,_0x4f0dd7[_0x471cd3],_0x4804d4[_0x471cd3],_0x3d4973[_0x471cd3]);

};
this['propUpdate']=function(_0x3e9e39,_0x165f39,_0x45b0d0,_0x25ef90,_0x2623dd){
if('object'!==typeof _0x45b0d0[_0x3e9e39])_0x165f39[_0x3e9e39]='undefined'!=typeof _0x45b0d0[_0x3e9e39]?_0x45b0d0[_0x3e9e39]+_0x25ef90[_0x3e9e39]*_0x2623dd:_0x165f39[_0x3e9e39];
else for(subprop in _0x45b0d0[_0x3e9e39])this['propUpdate'](subprop,_0x165f39[_0x3e9e39],_0x45b0d0[_0x3e9e39],_0x25ef90[_0x3e9e39],_0x2623dd);

};
this['propSet']=function(_0x4848c1,_0x5d1fe9,_0x389c46){
if('object'!==typeof _0x5d1fe9[_0x4848c1])_0x389c46[_0x4848c1]=_0x5d1fe9[_0x4848c1];
else for(subprop in _0x5d1fe9[_0x4848c1])_0x389c46[_0x4848c1]||(_0x389c46[_0x4848c1]={

}),this['propSet'](subprop,_0x5d1fe9[_0x4848c1],_0x389c46[_0x4848c1]);

};
this['update']=function(){
if(!_0x50ee44)return!0x1;
if(this['delay']){
if(_0x12ee4e['delta']()<this['delay'])return;
this['delay']=0x0;
_0x12ee4e['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x16caf0=(_0x12ee4e['delta']()+_0x106057)/this['duration'],_0x16caf0=0x1<_0x16caf0?0x1:_0x16caf0,_0xba9d20=this['easing'](_0x16caf0);
for(property in _0x69c153)this['propUpdate'](property,_0x58187d,_0x11efb3,_0x69c153,_0xba9d20);
if(0x1<=_0x16caf0){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x474aa1&&_0x474aa1['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x11efb3)this['propSet'](property,_0x11efb3,_0x58187d);
_0x106057=0x0;
_0x12ee4e['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x16caf0={

};
_0xba9d20={

};
ig['merge'](_0x16caf0,_0x324ab3);
ig['merge'](_0xba9d20,_0x11efb3);
ig['merge'](_0x11efb3,_0x16caf0);
ig['merge'](_0x324ab3,_0xba9d20);
for(property in _0x324ab3)this['initDelta'](property,_0x69c153,_0x58187d,_0x324ab3);
_0x106057=0x0;
_0x12ee4e['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x12ee4e&&_0x12ee4e['delta']&&(_0x106057+=_0x12ee4e['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x12ee4e&&_0x12ee4e['reset']&&_0x12ee4e['reset']();

};
this['stop']=function(_0x3a2560){
_0x3a2560&&(this['loop']=this['complete']=this['paused']=!0x1,_0x106057+=_0x3cef29,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x52884b){
return _0x52884b;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x263b23){
return _0x263b23*_0x263b23;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x377078){
return-_0x377078*(_0x377078-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x563cf6){
return 0x1>(_0x563cf6*=0x2)?0.5*_0x563cf6*_0x563cf6:-0.5*(--_0x563cf6*(_0x563cf6-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x220e9f){
return _0x220e9f*_0x220e9f*_0x220e9f;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0xe6aee9){
return--_0xe6aee9*_0xe6aee9*_0xe6aee9+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x410089){
return 0x1>(_0x410089*=0x2)?0.5*_0x410089*_0x410089*_0x410089:0.5*((_0x410089-=0x2)*_0x410089*_0x410089+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x38c3b5){
return _0x38c3b5*_0x38c3b5*_0x38c3b5*_0x38c3b5;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x580968){
return-(--_0x580968*_0x580968*_0x580968*_0x580968-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x3f7090){
return 0x1>(_0x3f7090*=0x2)?0.5*_0x3f7090*_0x3f7090*_0x3f7090*_0x3f7090:-0.5*((_0x3f7090-=0x2)*_0x3f7090*_0x3f7090*_0x3f7090-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0xfc435){
return _0xfc435*_0xfc435*_0xfc435*_0xfc435*_0xfc435;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x2db6e){
return(_0x2db6e-=0x1)*_0x2db6e*_0x2db6e*_0x2db6e*_0x2db6e+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0xdfbfc7){
return 0x1>(_0xdfbfc7*=0x2)?0.5*_0xdfbfc7*_0xdfbfc7*_0xdfbfc7*_0xdfbfc7*_0xdfbfc7:0.5*((_0xdfbfc7-=0x2)*_0xdfbfc7*_0xdfbfc7*_0xdfbfc7*_0xdfbfc7+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x1c18df){
return-Math['cos'](_0x1c18df*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x33390a){
return Math['sin'](_0x33390a*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x3f2711){
return-0.5*(Math['cos'](Math['PI']*_0x3f2711)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x5793aa){
return 0x0==_0x5793aa?0x0:Math['pow'](0x2,0xa*(_0x5793aa-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x145187){
return 0x1==_0x145187?0x1:-Math['pow'](0x2,-0xa*_0x145187)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x18f333){
return 0x0==_0x18f333?0x0:0x1==_0x18f333?0x1:0x1>(_0x18f333*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x18f333-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x18f333-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x1eee42){
return-(Math['sqrt'](0x1-_0x1eee42*_0x1eee42)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x27e9f3){
return Math['sqrt'](0x1- --_0x27e9f3*_0x27e9f3);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x39cdae){
return 0x1>(_0x39cdae/=0.5)?-0.5*(Math['sqrt'](0x1-_0x39cdae*_0x39cdae)-0x1):0.5*(Math['sqrt'](0x1-(_0x39cdae-=0x2)*_0x39cdae)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x1f0961){
var _0x34a33b,_0x243f9e=0.1,_0x4fc3b2=0.4;
if(0x0==_0x1f0961)return 0x0;
if(0x1==_0x1f0961)return 0x1;
_0x4fc3b2||(_0x4fc3b2=0.3);
!_0x243f9e||0x1>_0x243f9e?(_0x243f9e=0x1,_0x34a33b=_0x4fc3b2/0x4):_0x34a33b=_0x4fc3b2/(0x2*Math['PI'])*Math['asin'](0x1/_0x243f9e);
return-(_0x243f9e*Math['pow'](0x2,0xa*(_0x1f0961-=0x1))*Math['sin'](0x2*(_0x1f0961-_0x34a33b)*Math['PI']/_0x4fc3b2));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x299f7e){
var _0x581401,_0x687662=0.1,_0x2b94ae=0.4;
if(0x0==_0x299f7e)return 0x0;
if(0x1==_0x299f7e)return 0x1;
_0x2b94ae||(_0x2b94ae=0.3);
!_0x687662||0x1>_0x687662?(_0x687662=0x1,_0x581401=_0x2b94ae/0x4):_0x581401=_0x2b94ae/(0x2*Math['PI'])*Math['asin'](0x1/_0x687662);
return _0x687662*Math['pow'](0x2,-0xa*_0x299f7e)*Math['sin'](0x2*(_0x299f7e-_0x581401)*Math['PI']/_0x2b94ae)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x32f341){
var _0x37c590,_0x2e42c3=0.1,_0x43961b=0.4;
if(0x0==_0x32f341)return 0x0;
if(0x1==_0x32f341)return 0x1;
_0x43961b||(_0x43961b=0.3);
!_0x2e42c3||0x1>_0x2e42c3?(_0x2e42c3=0x1,_0x37c590=_0x43961b/0x4):_0x37c590=_0x43961b/(0x2*Math['PI'])*Math['asin'](0x1/_0x2e42c3);
return 0x1>(_0x32f341*=0x2)?-0.5*_0x2e42c3*Math['pow'](0x2,0xa*(_0x32f341-=0x1))*Math['sin'](0x2*(_0x32f341-_0x37c590)*Math['PI']/_0x43961b):0.5*_0x2e42c3*Math['pow'](0x2,-0xa*(_0x32f341-=0x1))*Math['sin'](0x2*(_0x32f341-_0x37c590)*Math['PI']/_0x43961b)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x3068a6){
return _0x3068a6*_0x3068a6*(2.70158*_0x3068a6-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x3fb9d7){
return(_0x3fb9d7-=0x1)*_0x3fb9d7*(2.70158*_0x3fb9d7+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x53cf9b){
return 0x1>(_0x53cf9b*=0x2)?0.5*_0x53cf9b*_0x53cf9b*(3.5949095*_0x53cf9b-2.5949095):0.5*((_0x53cf9b-=0x2)*_0x53cf9b*(3.5949095*_0x53cf9b+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x4bf4c9){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x4bf4c9);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x519380){
return(_0x519380/=0x1)<0x1/2.75?7.5625*_0x519380*_0x519380:_0x519380<0x2/2.75?7.5625*(_0x519380-=1.5/2.75)*_0x519380+0.75:_0x519380<2.5/2.75?7.5625*(_0x519380-=2.25/2.75)*_0x519380+0.9375:7.5625*(_0x519380-=2.625/2.75)*_0x519380+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x1fd3c0){
return 0.5>_0x1fd3c0?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x1fd3c0):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x1fd3c0-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x672b7b,_0x3493c5){
var _0x195b72=_0x672b7b['length']-0x1,_0x369b5c=_0x195b72*_0x3493c5,_0x272430=Math['floor'](_0x369b5c),_0x55599f=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x3493c5?_0x55599f(_0x672b7b[0x0],_0x672b7b[0x1],_0x369b5c):0x1<_0x3493c5?_0x55599f(_0x672b7b[_0x195b72],_0x672b7b[_0x195b72-0x1],_0x195b72-_0x369b5c):_0x55599f(_0x672b7b[_0x272430],_0x672b7b[_0x272430+0x1>_0x195b72?_0x195b72:_0x272430+0x1],_0x369b5c-_0x272430);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x47fb29){
this['standing']=!0x1;
_0x47fb29['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x47fb29['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x47fb29['collision']['slope']){
var _0xfff2f4=_0x47fb29['collision']['slope'];
if(0x0<this['bounciness']){
var _0x1bcc07=this['vel']['x']*_0xfff2f4['nx']+this['vel']['y']*_0xfff2f4['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0xfff2f4['nx']*_0x1bcc07)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0xfff2f4['ny']*_0x1bcc07)*this['bounciness'];

}else _0x1bcc07=(this['vel']['x']*_0xfff2f4['x']+this['vel']['y']*_0xfff2f4['y'])/(_0xfff2f4['x']*_0xfff2f4['x']+_0xfff2f4['y']*_0xfff2f4['y']),this['vel']['x']=_0xfff2f4['x']*_0x1bcc07,this['vel']['y']=_0xfff2f4['y']*_0x1bcc07,_0xfff2f4=Math['atan2'](_0xfff2f4['x'],_0xfff2f4['y']),_0xfff2f4>this['slopeStanding']['min']&&_0xfff2f4<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x47fb29['pos']['x'];
this['pos']['y']=_0x47fb29['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x508cb9){
for(var _0x15e88d=0x0;
_0x15e88d<this['length'];
++_0x15e88d)if(this[_0x15e88d]===_0x508cb9)return _0x15e88d;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x430e4a){
this['_tweens']['push'](_0x430e4a);

},'remove':function(_0x1fb204){
_0x1fb204=this['_tweens']['indexOf'](_0x1fb204);
-0x1!==_0x1fb204&&this['_tweens']['splice'](_0x1fb204,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x38e4c8=0x0,_0x4d42f5=null;
_0x38e4c8<this['_tweens']['length'];
)_0x4d42f5=this['_tweens'][_0x38e4c8],_0x4d42f5['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x4d42f5),_0x4d42f5['pause']()),_0x38e4c8++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x4a8aad=0x0;
_0x4a8aad<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x4a8aad]['resume'](),_0x4a8aad++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x3fead2,_0x131528){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x5e02dc=0x0;
for(_0x3fead2=void 0x0!==_0x3fead2?_0x3fead2:ig['game']['tweens']['now']();
_0x5e02dc<this['_tweens']['length'];
)this['_tweens'][_0x5e02dc]['update'](_0x3fead2)||_0x131528?_0x5e02dc++:this['_tweens']['splice'](_0x5e02dc,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x26eb30){
this['_object']=_0x26eb30;

},'to':function(_0x1fb683,_0x2a334c){
this['_valuesEnd']=_0x1fb683;
void 0x0!==_0x2a334c&&(this['_duration']=_0x2a334c);
return this;

},'start':function(_0x3e7c47){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x3e7c47?_0x3e7c47:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x2f66e1 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x2f66e1]instanceof Array){
if(0x0===this['_valuesEnd'][_0x2f66e1]['length'])continue;
this['_valuesEnd'][_0x2f66e1]=[this['_object'][_0x2f66e1]]['concat'](this['_valuesEnd'][_0x2f66e1]);

}void 0x0!==this['_object'][_0x2f66e1]&&(this['_valuesStart'][_0x2f66e1]=this['_object'][_0x2f66e1],!0x1===this['_valuesStart'][_0x2f66e1]instanceof Array&&(this['_valuesStart'][_0x2f66e1]*=0x1),this['_valuesStartRepeat'][_0x2f66e1]=this['_valuesStart'][_0x2f66e1]||0x0);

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
var _0x1d9324=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x1d9324;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x3f80e1=0x0,_0x5ddf35=this['_chainedTweens']['length'];
_0x3f80e1<_0x5ddf35;
_0x3f80e1++)this['_chainedTweens'][_0x3f80e1]['stop']();

},'delay':function(_0x3a0d38){
this['_delayTime']=_0x3a0d38;
return this;

},'repeat':function(_0xca008e){
this['_repeat']=_0xca008e;
return this;

},'repeatDelay':function(_0x2b5d80){
this['_repeatDelayTime']=_0x2b5d80;
return this;

},'yoyo':function(_0x2d146d){
this['_yoyo']=_0x2d146d;
return this;

},'easing':function(_0x424eea){
this['_easingFunction']=_0x424eea;
return this;

},'interpolation':function(_0x49286b){
this['_interpolationFunction']=_0x49286b;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x2ebfc8){
this['_onStartCallback']=_0x2ebfc8;
return this;

},'onUpdate':function(_0x2b2ec9){
this['_onUpdateCallback']=_0x2b2ec9;
return this;

},'onComplete':function(_0x4f03ff){
this['_onCompleteCallback']=_0x4f03ff;
return this;

},'onStop':function(_0x44ef7b){
this['_onStopCallback']=_0x44ef7b;
return this;

},'onPause':function(_0x1f2cf5){
this['_onPauseCallback']=_0x1f2cf5;
return this;

},'onResume':function(_0x682d40){
this['_onResumeCallback']=_0x682d40;
return this;

},'update':function(_0x2df320){
var _0x1c6d0e,_0x10805a,_0x25cf2b;
if(_0x2df320<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x10805a=(_0x2df320-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x10805a=0x1<_0x10805a?0x1:_0x10805a;
_0x25cf2b=this['_easingFunction'](_0x10805a);
for(_0x1c6d0e in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x1c6d0e]){
var _0x40dc4b=this['_valuesStart'][_0x1c6d0e]||0x0,_0x2904d4=this['_valuesEnd'][_0x1c6d0e];
_0x2904d4 instanceof Array?this['_object'][_0x1c6d0e]=this['_interpolationFunction'](_0x2904d4,_0x25cf2b):('string'===typeof _0x2904d4&&(_0x2904d4='+'===_0x2904d4['charAt'](0x0)||'-'===_0x2904d4['charAt'](0x0)?_0x40dc4b+parseFloat(_0x2904d4):parseFloat(_0x2904d4)),'number'===typeof _0x2904d4&&(this['_object'][_0x1c6d0e]=_0x40dc4b+(_0x2904d4-_0x40dc4b)*_0x25cf2b));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x25cf2b);
if(0x1===_0x10805a)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x1c6d0e in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x1c6d0e]&&(this['_valuesStartRepeat'][_0x1c6d0e]=_valuesStartRepeat[_0x1c6d0e]+parseFloat(_valuesEnd[_0x1c6d0e])),this['_yoyo']&&(_0x10805a=this['_valuesStartRepeat'][_0x1c6d0e],this['_valuesStartRepeat'][_0x1c6d0e]=this['_valuesEnd'][_0x1c6d0e],this['_valuesEnd'][_0x1c6d0e]=_0x10805a),this['_valuesStart'][_0x1c6d0e]=this['_valuesStartRepeat'][_0x1c6d0e];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x2df320+this['_repeatDelayTime']:_0x2df320+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x2df320=0x0;
for(_0x1c6d0e=this['_chainedTweens']['length'];
_0x2df320<_0x1c6d0e;
_0x2df320++)this['_chainedTweens'][_0x2df320]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x4a3049=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x470ef6,_0x4bfd50){
var _0x30d5b2=_0x470ef6['length']-0x1,_0x3fabfe=_0x30d5b2*_0x4bfd50,_0x1dca30=Math['floor'](_0x3fabfe),_0x3dba5e=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x4bfd50?_0x3dba5e(_0x470ef6[0x0],_0x470ef6[0x1],_0x3fabfe):0x1<_0x4bfd50?_0x3dba5e(_0x470ef6[_0x30d5b2],_0x470ef6[_0x30d5b2-0x1],_0x30d5b2-_0x3fabfe):_0x3dba5e(_0x470ef6[_0x1dca30],_0x470ef6[_0x1dca30+0x1>_0x30d5b2?_0x30d5b2:_0x1dca30+0x1],_0x3fabfe-_0x1dca30);

},'Bezier':function(_0x561b41,_0x21b43f){
for(var _0x268480=0x0,_0x8986e8=_0x561b41['length']-0x1,_0x183070=Math['pow'],_0x3cb9e8=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0xecfbc7=0x0;
_0xecfbc7<=_0x8986e8;
_0xecfbc7++)_0x268480+=_0x183070(0x1-_0x21b43f,_0x8986e8-_0xecfbc7)*_0x183070(_0x21b43f,_0xecfbc7)*_0x561b41[_0xecfbc7]*_0x3cb9e8(_0x8986e8,_0xecfbc7);
return _0x268480;

},'CatmullRom':function(_0xc07e66,_0x21a296){
var _0x45d7d2=_0xc07e66['length']-0x1,_0x21ee9c=_0x45d7d2*_0x21a296,_0x41297b=Math['floor'](_0x21ee9c),_0x8858e2=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0xc07e66[0x0]===_0xc07e66[_0x45d7d2]?(0x0>_0x21a296&&(_0x41297b=Math['floor'](_0x21ee9c=_0x45d7d2*(0x1+_0x21a296))),_0x8858e2(_0xc07e66[(_0x41297b-0x1+_0x45d7d2)%_0x45d7d2],_0xc07e66[_0x41297b],_0xc07e66[(_0x41297b+0x1)%_0x45d7d2],_0xc07e66[(_0x41297b+0x2)%_0x45d7d2],_0x21ee9c-_0x41297b)):0x0>_0x21a296?_0xc07e66[0x0]-(_0x8858e2(_0xc07e66[0x0],_0xc07e66[0x0],_0xc07e66[0x1],_0xc07e66[0x1],-_0x21ee9c)-_0xc07e66[0x0]):0x1<_0x21a296?_0xc07e66[_0x45d7d2]-(_0x8858e2(_0xc07e66[_0x45d7d2],_0xc07e66[_0x45d7d2],_0xc07e66[_0x45d7d2-0x1],_0xc07e66[_0x45d7d2-0x1],_0x21ee9c-_0x45d7d2)-_0xc07e66[_0x45d7d2]):_0x8858e2(_0xc07e66[_0x41297b?_0x41297b-0x1:0x0],_0xc07e66[_0x41297b],_0xc07e66[_0x45d7d2<_0x41297b+0x1?_0x45d7d2:_0x41297b+0x1],_0xc07e66[_0x45d7d2<_0x41297b+0x2?_0x45d7d2:_0x41297b+0x2],_0x21ee9c-_0x41297b);

},'Utils':{
'Linear':function(_0x46e2bd,_0xefe2ea,_0x39255c){
return(_0xefe2ea-_0x46e2bd)*_0x39255c+_0x46e2bd;

},'Bernstein':function(_0x17cb51,_0x4428ce){
var _0x1acdc5=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x1acdc5(_0x17cb51)/_0x1acdc5(_0x4428ce)/_0x1acdc5(_0x17cb51-_0x4428ce);

},'Factorial':function(_0x4ce089){
var _0x3ea547=0x1;
if(_0x4a3049[_0x4ce089])return _0x4a3049[_0x4ce089];
for(var _0x41c33a=_0x4ce089;
0x1<_0x41c33a;
_0x41c33a--)_0x3ea547*=_0x41c33a;
return _0x4a3049[_0x4ce089]=_0x3ea547;

},'CatmullRom':function(_0x274eae,_0x3c1923,_0x4b2e8e,_0xb193bb,_0x2defe3){
_0x274eae=0.5*(_0x4b2e8e-_0x274eae);
_0xb193bb=0.5*(_0xb193bb-_0x3c1923);
var _0x849718=_0x2defe3*_0x2defe3;
return(0x2*_0x3c1923-0x2*_0x4b2e8e+_0x274eae+_0xb193bb)*_0x2defe3*_0x849718+(-0x3*_0x3c1923+0x3*_0x4b2e8e-0x2*_0x274eae-_0xb193bb)*_0x849718+_0x274eae*_0x2defe3+_0x3c1923;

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

}var _0x477a67=getQueryVariable('webview');
if(_0x477a67)switch(_0x477a67){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x477a67=getQueryVariable('debug'))switch(_0x477a67){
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
'init':function(_0x3b492e,_0x3a793c){
this['game']=_0x3b492e;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x3a793c);

},'loadLevel':function(_0x2e20cf){
for(var _0x12db49 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x266d0f=ig['domHandler']['getElementById']('#'+_0x12db49);
ig['domHandler']['hide'](_0x266d0f);

}this['currentLevel']=_0x2e20cf;
this['game']['loadLevel'](this['levels'][_0x2e20cf]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x55c91b){
this['currentLevel']=_0x55c91b;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x55c91b]);
return!0x0;

},'append':function(_0x176427){
newLevels=[];
return'object'===typeof _0x176427?(_0x176427['constructor']===[]['constructor']?newLevels=_0x176427:newLevels[0x0]=_0x176427,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x274226){
var _0x2dbe63=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x274226&&(_0x2dbe63=i);
return 0x0<=_0x2dbe63?this['loadLevel'](_0x2dbe63):!0x1;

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

},'isSet':function(_0x38fff3){
return null!==this['get'](_0x38fff3);

},'initUnset':function(_0x3e77de,_0xdc3995){
null===this['get'](_0x3e77de)&&this['set'](_0x3e77de,_0xdc3995);

},'get':function(_0x75abf3){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x75abf3));

}catch(_0x547c72){
return window['localStorage']['getItem'](_0x75abf3);

}
},'getInt':function(_0xef3cbc){
return~~this['get'](_0xef3cbc);

},'getFloat':function(_0x5ccb69){
return parseFloat(this['get'](_0x5ccb69));

},'getBool':function(_0xd522a3){
return!!this['get'](_0xd522a3);

},'key':function(_0x1b18ed){
return this['isCapable']()?window['localStorage']['key'](_0x1b18ed):null;

},'set':function(_0x3b7756,_0x173739){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x3b7756,JSON['stringify'](_0x173739));

}catch(_0x2070b9){
console['log'](_0x2070b9);

}
},'setHighest':function(_0x256f98,_0x64e38f){
_0x64e38f>this['getFloat'](_0x256f98)&&this['set'](_0x256f98,_0x64e38f);

},'remove':function(_0x35add4){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x35add4);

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

}catch(_0xa6d026){

}ig['soundHandler']['sfxPlayer']['play']('click');

},'requestFullscreen':function(){
var _0x3f0e40=document['documentElement'];
_0x3f0e40['requestFullscreen']?_0x3f0e40['requestFullscreen']():_0x3f0e40['webkitRequestFullscreen']?_0x3f0e40['webkitRequestFullscreen']():_0x3f0e40['mozRequestFullScreen']?_0x3f0e40['mozRequestFullScreen']():_0x3f0e40['msRequestFullscreen']?_0x3f0e40['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x264c4a){
var _0xc49e0c=ig['Fullscreen']['divs'],_0x3fc5c0;
for(_0x3fc5c0 in _0xc49e0c)_0xc49e0c=ig['domHandler']['getElementById']('#'+_0x3fc5c0),ig['domHandler']['hide'](_0xc49e0c);
return this['parent'](_0x264c4a);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x3dc317=ig['Fullscreen']['divs'],_0x2f0044;
for(_0x2f0044 in _0x3dc317){
var _0x86a49c=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x53fc0e=ig['domHandler']['getElementById']('#'+_0x2f0044),_0x43563f=_0x3dc317[_0x2f0044]['entity_pos_x'],_0x57d968=_0x3dc317[_0x2f0044]['entity_pos_y'],_0x54a0df=_0x3dc317[_0x2f0044]['width'],_0x4e83df=_0x3dc317[_0x2f0044]['height'],_0x4f2c36=ig['domHandler']['getElementById']('#canvas'),_0x217f25=ig['domHandler']['getOffsets'](_0x4f2c36);
ig['ua']['mobile']?(_0x4f2c36=_0x217f25['left'],_0x217f25=_0x217f25['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x43563f=Math['floor'](_0x4f2c36+_0x43563f*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x57d968=Math['floor'](_0x217f25+_0x57d968*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x54a0df=Math['floor'](_0x54a0df*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4e83df=Math['floor'](_0x4e83df*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x43563f=Math['floor'](_0x43563f*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x57d968=Math['floor'](_0x57d968*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x54a0df=Math['floor'](_0x54a0df*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4e83df=Math['floor'](_0x4e83df*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x4f2c36=_0x217f25['left'],_0x217f25=_0x217f25['top'],_0x43563f=Math['floor'](_0x4f2c36+_0x43563f*_0x86a49c)+'px',_0x57d968=Math['floor'](_0x217f25+_0x57d968*_0x86a49c)+'px',_0x54a0df=Math['floor'](_0x54a0df*_0x86a49c)+'px',_0x4e83df=Math['floor'](_0x4e83df*_0x86a49c)+'px');
ig['domHandler']['css'](_0x53fc0e,{
'float':'left','position':'absolute','left':_0x43563f,'top':_0x57d968,'width':_0x54a0df,'height':_0x4e83df,'z-index':0x3
});
_0x3dc317[_0x2f0044]['font-size']&&ig['domHandler']['css'](_0x53fc0e,{
'font-size':_0x3dc317[_0x2f0044]['font-size']*_0x86a49c+'px'
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x397c97,_0x24a898,_0x5a35b4){
this['parent'](_0x397c97,_0x24a898,_0x5a35b4);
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
var _0x22a358=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x22a358?(ig['domHandler']['show'](_0x22a358),ig['domHandler']['attr'](_0x22a358,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x188b90,_0x88ebd4){
_0x188b90=this['pos']['x'];
_0x88ebd4=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0x188b90&&this['prevPos']['y']===_0x88ebd4)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x188b90,this['prevPos']['y']=_0x88ebd4);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x42ccc9=this['identifier'],_0x147f1c=this['invisImagePath'],_0x485be8=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x485be8,'id',_0x42ccc9);
ig['domHandler']['attr'](_0x485be8,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0xeb76c7=ig['domHandler']['create']('a'),_0x25de5e=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x25de5e,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x25de5e,'src',_0x147f1c);
_0x147f1c=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x363765=ig['domHandler']['getElementById']('#canvas'),_0x363765=ig['domHandler']['getOffsets'](_0x363765),_0x35c8f9=_0x363765['left'],_0x57abeb=_0x363765['top'];
console['log'](_0x363765['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x363765=Math['floor'](_0x35c8f9+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x57abeb=Math['floor'](_0x57abeb+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x35c8f9=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x147f1c=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x363765=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x57abeb=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x35c8f9=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x147f1c=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x363765=ig['domHandler']['getElementById']('#canvas'),_0x363765=ig['domHandler']['getOffsets'](_0x363765),_0x35c8f9=_0x363765['left'],_0x57abeb=_0x363765['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x363765=Math['floor'](_0x35c8f9+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x57abeb=Math['floor'](_0x57abeb+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x35c8f9=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x147f1c=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x363765=Math['floor'](_0x35c8f9+this['pos']['x']*_0x147f1c)+'px',_0x57abeb=Math['floor'](_0x57abeb+this['pos']['y']*_0x147f1c)+'px',_0x35c8f9=Math['floor'](this['size']['x']*_0x147f1c)+'px',_0x147f1c=Math['floor'](this['size']['y']*_0x147f1c)+'px');
ig['domHandler']['css'](_0x485be8,{
'float':'left','position':'absolute','left':_0x363765,'top':_0x57abeb,'width':_0x35c8f9,'height':_0x147f1c,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x485be8,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0xeb76c7,_0x25de5e);
ig['domHandler']['appendChild'](_0x485be8,_0xeb76c7);
ig['domHandler']['appendToBody'](_0x485be8);
ig['Fullscreen']['divs'][_0x42ccc9]={

};
ig['Fullscreen']['divs'][_0x42ccc9]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x42ccc9]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x42ccc9]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x42ccc9]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x53e145,_0x348a07,_0x8864f1,_0x2b1405){
this['r']=_0x53e145||0x0;
this['g']=_0x348a07||0x0;
this['b']=_0x8864f1||0x0;
this['a']=_0x2b1405||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x150c89=this['r']['toString'](0x10),_0x40f5ac=this['g']['toString'](0x10),_0x580675=this['b']['toString'](0x10);
0x2>_0x150c89['length'];
)_0x150c89='0'+_0x150c89;
for(;
0x2>_0x40f5ac['length'];
)_0x40f5ac='0'+_0x40f5ac;
for(;
0x2>_0x580675['length'];
)_0x580675='0'+_0x580675;
return'#'+_0x150c89+_0x40f5ac+_0x580675;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x3543e0,_0x1249a6,_0x539f25){
this['parent'](_0x3543e0,_0x1249a6,_0x539f25);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x3543e0=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x1249a6=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x3543e0['chain'](_0x1249a6);
_0x3543e0['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x250986){
for(k in dynamicClickableEntityDivs)if(k==_0x250986)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x43dfaf,_0x250de2,_0x5c6623){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x43dfaf)?(ig['game']['showOverlay']([_0x43dfaf]),$('#'+_0x43dfaf)['find']('[href]')['attr']('href',_0x250de2)):this['createClickableOutboundLayer'](_0x43dfaf,_0x250de2,'media/graphics/misc/invisible.png',_0x5c6623));

},'createClickableOutboundLayer':function(_0x46a739,_0x1507cd,_0x32ae7b,_0x1f3e14){
var _0x33a29b=ig['$new']('div');
_0x33a29b['id']=_0x46a739;
document['body']['appendChild'](_0x33a29b);
_0x33a29b=$('#'+_0x33a29b['id']);
_0x33a29b['css']('float','left');
_0x33a29b['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x29d6d4=window['innerHeight']/mobileHeight,_0x425cd8=window['innerWidth']/mobileWidth;
_0x33a29b['css']('left',this['pos']['x']*_0x425cd8);
_0x33a29b['css']('top',this['pos']['y']*_0x29d6d4);
_0x33a29b['css']('width',this['size']['x']*_0x425cd8);
_0x33a29b['css']('height',this['size']['y']*_0x29d6d4);

}else _0x29d6d4=w/0x2-destW/0x2,_0x425cd8=h/0x2-destH/0x2,console['log'](_0x29d6d4,_0x425cd8),_0x33a29b['css']('left',_0x29d6d4+this['pos']['x']*multiplier),_0x33a29b['css']('top',_0x425cd8+this['pos']['y']*multiplier),_0x33a29b['css']('width',this['size']['x']*multiplier),_0x33a29b['css']('height',this['size']['y']*multiplier);
_0x1f3e14?_0x33a29b['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x1507cd+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x32ae7b+'\x27></a>'):_0x33a29b['html']('<a\x20href=\x27'+_0x1507cd+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x32ae7b+'\x27></a>');
dynamicClickableEntityDivs[_0x46a739]={

};
dynamicClickableEntityDivs[_0x46a739]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x46a739]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x46a739]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x46a739]['entity_pos_y']=this['pos']['y'];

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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'control':null,'init':function(_0xb2a6ca,_0x4a9ba3,_0xb36a46){
this['parent'](_0xb2a6ca,_0x4a9ba3,_0xb36a46);
!ig['global']['wm']&&!isNaN(_0xb36a46['zIndex'])&&(this['zIndex']=_0xb36a46['zIndex']);
_0xb2a6ca=Math['floor'](0x100*Math['random']());
_0x4a9ba3=Math['floor'](0x100*Math['random']());
_0xb36a46=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0xb2a6ca+','+_0xb36a46+','+_0x4a9ba3+',1)';

},'isAnimating':!0x1,'moveY':function(_0x2a4b83){
this['isAnimating']=!0x0;
this['tween']({
'pos':{
'y':_0x2a4b83
}
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
this['isAnimating']=!0x1;

}['bind'](this)
})['start']();

},'clicked':function(){
throw'no\x20implementation\x20on\x20clicked()';

},'clicking':function(){
throw'no\x20implementation\x20on\x20clicking()';

},'released':function(){
throw'no\x20implementation\x20on\x20released()';

}
});
ButtonStart=EntityButton['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'image':new ig['Image']('media/graphics/pixel/gameover-start.png'),'init':function(_0x38be5c,_0x5a4888,_0x1dac31){
this['parent'](_0x38be5c,_0x5a4888,_0x1dac31);
this['size']['x']=this['image']['width'];
this['size']['y']=this['image']['height'];

},'clicked':function(){
ig['soundHandler']['sfxPlayer']['play']('click');

},'clicking':function(){

},'released':function(){
this['isAnimating']||(this['moveY'](ig['system']['height']+0x64),this['control']['startGame']());

},'draw':function(){
this['parent']();
var _0x495b72=ig['system']['context'];
_0x495b72['save']();
_0x495b72['translate'](this['pos']['x'],this['pos']['y']);
this['image']['draw'](0x0,0x0);
_0x495b72['restore']();

}
});
ButtonRestart=EntityButton['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'image':new ig['Image']('media/graphics/pixel/button-restart.png'),'init':function(_0x3a954b,_0x494f85,_0x5834f2){
this['parent'](_0x3a954b,_0x494f85,_0x5834f2);
this['size']['x']=this['image']['width'];
this['size']['y']=this['image']['height'];

},'clicked':function(){
ig['soundHandler']['sfxPlayer']['play']('click');

},'clicking':function(){

},'released':function(){
this['isAnimating']||(this['moveY'](ig['system']['height']+0x64),this['control']['restartGame']());

},'draw':function(){
this['parent']();
var _0x4dcdfd=ig['system']['context'];
_0x4dcdfd['save']();
_0x4dcdfd['translate'](this['pos']['x'],this['pos']['y']);
this['image']['draw'](0x0,0x0);
_0x4dcdfd['restore']();

}
});
ButtonHome=EntityButton['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'image':new ig['Image']('media/graphics/pixel/button-home.png'),'init':function(_0x371a47,_0x1c9111,_0x34276b){
this['parent'](_0x371a47,_0x1c9111,_0x34276b);
this['size']['x']=this['image']['width'];
this['size']['y']=this['image']['height'];

},'clicked':function(){
ig['soundHandler']['sfxPlayer']['play']('click');

},'clicking':function(){

},'released':function(){
this['isAnimating']||(this['moveY'](ig['system']['height']+0x64),ig['game']['firstStart']=!0x0,ig['game']['director']['reloadLevel']());

},'draw':function(){
this['parent']();
var _0x50a243=ig['system']['context'];
_0x50a243['save']();
_0x50a243['translate'](this['pos']['x'],this['pos']['y']);
this['image']['draw'](0x0,0x0);
_0x50a243['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x51b3b5){
this['pos']=new Vector2(_0x51b3b5['pos']['x'],_0x51b3b5['pos']['y']);
this['size']=new Vector2(_0x51b3b5['size']['x'],_0x51b3b5['size']['y']);
var _0x6ddfe2='more-games',_0x43ae5b='www.google.com',_0xe7d6e8=!0x1;
_0x51b3b5['div_layer_name']&&(_0x6ddfe2=_0x51b3b5['div_layer_name']);
_0x51b3b5['link']&&(_0x43ae5b=_0x51b3b5['link']);
_0x51b3b5['newWindow']&&(_0xe7d6e8=_0x51b3b5['newWindow']);
this['createClickableLayer'](_0x6ddfe2,_0x43ae5b,_0xe7d6e8);

},'createClickableLayer':function(_0x5e1873,_0x51ee8f,_0x512293){
this['identifier']=_0x5e1873;
var _0x39b2d8=ig['domHandler']['getElementById']('#'+_0x5e1873);
_0x39b2d8?(ig['domHandler']['show'](_0x39b2d8),ig['domHandler']['attr'](_0x39b2d8,'href',_0x51ee8f)):this['createClickableOutboundLayer'](_0x5e1873,_0x51ee8f,this['invisImagePath'],_0x512293);

},'update':function(_0x52f050,_0xf0b464){
this['pos']['x']===_0x52f050&&this['pos']['y']===_0xf0b464||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'createClickableOutboundLayer':function(_0x3a6299,_0x4ab37e,_0x31d60a,_0x3f0658){
var _0x373acf=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x373acf,'id',_0x3a6299);
var _0x57fe4f=ig['domHandler']['create']('a');
_0x3f0658?(ig['domHandler']['attr'](_0x57fe4f,'href',_0x4ab37e),ig['domHandler']['attr'](_0x57fe4f,'target','_blank')):ig['domHandler']['attr'](_0x57fe4f,'href',_0x4ab37e);
_0x4ab37e=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x4ab37e,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x4ab37e,'src',_0x31d60a);
_0x31d60a=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x3f0658=ig['domHandler']['getElementById']('#canvas');
_0x3f0658=ig['domHandler']['getOffsets'](_0x3f0658);
var _0x23407c=_0x3f0658['left'],_0x241279=_0x3f0658['top'];
console['log'](_0x3f0658['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x3f0658=Math['floor'](_0x23407c+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x241279=Math['floor'](_0x241279+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x23407c=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x31d60a=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x3f0658=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x241279=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x23407c=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x31d60a=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x3f0658=ig['domHandler']['getElementById']('#canvas'),_0x3f0658=ig['domHandler']['getOffsets'](_0x3f0658),_0x23407c=_0x3f0658['left'],_0x241279=_0x3f0658['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x3f0658=Math['floor'](_0x23407c+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x241279=Math['floor'](_0x241279+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x23407c=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x31d60a=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x3f0658=Math['floor'](_0x23407c+this['pos']['x']*_0x31d60a)+'px',_0x241279=Math['floor'](_0x241279+this['pos']['y']*_0x31d60a)+'px',_0x23407c=Math['floor'](this['size']['x']*_0x31d60a)+'px',_0x31d60a=Math['floor'](this['size']['y']*_0x31d60a)+'px');
ig['domHandler']['css'](_0x373acf,{
'float':'left','position':'absolute','left':_0x3f0658,'top':_0x241279,'width':_0x23407c,'height':_0x31d60a,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x373acf,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x57fe4f,_0x4ab37e);
ig['domHandler']['appendChild'](_0x373acf,_0x57fe4f);
ig['domHandler']['appendToBody'](_0x373acf);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3a6299]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3a6299]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3a6299]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3a6299]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3a6299]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x4dd575,_0x228744,_0x5e0746){
this['parent'](_0x4dd575,_0x228744,_0x5e0746);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x5e0746&&_0x5e0746['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x5e0746['div_layer_name']?_0x5e0746['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x2fcc42=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x2fcc42);

},'hide':function(){
var _0x2f902a=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x2f902a);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x2d0f1c,_0x5bbaa1,_0x47eb70){
this['parent'](_0x2d0f1c,_0x5bbaa1,_0x47eb70);
if(_0x47eb70)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x2d0f1c=_0x47eb70['div_layer_name'],console['log']('settings.centralize:',_0x47eb70['centralize']),_0x47eb70['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x2d0f1c='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x2d0f1c,'centralize':centralize
});

}catch(_0x1ece1a){
console['log'](_0x1ece1a);

}this['kill']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/pixel/more-games.png',0x51,0x31),'size':{
'x':0x40,'y':0x42
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x4d4802,_0x4dcba5,_0x1cb03b){
this['parent'](_0x4d4802,_0x4dcba5,_0x1cb03b);
this['size']['x']=this['logo']['width'];
this['size']['y']=this['logo']['height'];
ig['global']['wm']||(this['div_layer_name']=_0x1cb03b['div_layer_name']?_0x1cb03b['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'show':function(){
var _0x3bd6d7=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x3bd6d7&&ig['domHandler']['show'](_0x3bd6d7);

},'hide':function(){
var _0x5a7457=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x5a7457&&ig['domHandler']['hide'](_0x5a7457);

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
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x5a05b3,_0x2a5e63,_0x4e98a5){
this['parent'](_0x5a05b3,_0x2a5e63,_0x4e98a5);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x3b0703){
console['log'](_0x3b0703);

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
var _0x34c63c=ig['system']['context'];
_0x34c63c['save']();
var _0x496086=ig['system']['width']/0x2,_0x8bd101=ig['system']['height']/0x2;
_0x34c63c['translate'](_0x496086,_0x8bd101);
_0x34c63c['rotate'](this['move']*Math['PI']/0xb4);
_0x34c63c['beginPath']();
_0x34c63c['moveTo'](0x0,0x0);
for(var _0x4d2132=0x0,_0x3e5a20=0x1;
0x30>=_0x3e5a20;
_0x3e5a20+=0x1)_0x34c63c['lineTo'](0x0+0x320*Math['cos'](0x2*_0x3e5a20*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x3e5a20*Math['PI']/0x30)),_0x4d2132++,0x2==_0x4d2132&&(_0x4d2132=0x0,_0x34c63c['lineTo'](0x0,0x0));
_0x34c63c['translate'](-_0x496086,-_0x8bd101);
_0x496086=_0x34c63c['createRadialGradient'](_0x496086,_0x8bd101,0x64,_0x496086,_0x8bd101,0xfa);
_0x496086['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x496086['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x34c63c['fillStyle']=_0x496086;
_0x34c63c['fill']();
_0x34c63c['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x5d36e6,_0x1465fd,_0x2426eb){
this['parent'](_0x5d36e6,_0x1465fd,_0x2426eb);

},'ready':function(){
!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&(this['initTimer']=new ig['Timer'](0.1));

},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'draw':function(){
this['parent']();
ig['global']['wm']||(this['nextLevelTimer']&&0x0>this['nextLevelTimer']['delta']()&&(ig['system']['context']['globalAlpha']=-this['nextLevelTimer']['delta']()),this['drawKittyOpening']());

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x51e202){

}
},'updateKittyOpening':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
if(this['initTimer']&&0x0<this['initTimer']['delta']()){
this['initTimer']=null;
try{
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);

}catch(_0x78c63){
console['log'](_0x78c63);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'drawKittyOpening':function(){
var _0x452d1a=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x452d1a['addColorStop'](0x0,'#ffed94');
_0x452d1a['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x452d1a;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x88cbb8){
this['objectArray']['push'](_0x88cbb8);

},'clickObject':function(_0x4c15b4){
this['isFirstPressed']&&'function'==typeof _0x4c15b4['clicked']&&(_0x4c15b4['clicked'](),this['addToClickedObjectList'](_0x4c15b4));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x4c15b4['clicking']&&_0x4c15b4['clicking']();
this['isReleased']&&'function'==typeof _0x4c15b4['released']&&(_0x4c15b4['released'](),this['removeFromClickedObjectList'](_0x4c15b4));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x104d11=null,_0x38a818=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x38a818&&(_0x38a818=this['objectArray'][a]['zIndex'],_0x104d11=this['objectArray'][a]);
if(null!=_0x104d11)null!=this['hoveringItem']?this['hoveringItem']!=_0x104d11&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x104d11['over']&&_0x104d11['over']()):'function'==typeof _0x104d11['over']&&_0x104d11['over'](),this['hoveringItem']=_0x104d11,this['clickObject'](_0x104d11),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x104d11=0x0;
_0x104d11<this['clickedObjectList']['length'];
_0x104d11++)_0x38a818=this['clickedObjectList'][_0x104d11],'function'==typeof _0x38a818['releasedOutside']&&_0x38a818['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x5922d0){
this['clickedObjectList']['push'](_0x5922d0);

},'removeFromClickedObjectList':function(_0x39a248){
for(var _0x151f4f=[],_0x10d5e5=0x0;
_0x10d5e5<this['clickedObjectList']['length'];
_0x10d5e5++){
var _0x4f0676=this['clickedObjectList'][_0x10d5e5];
_0x4f0676!=_0x39a248&&_0x151f4f['push'](_0x4f0676);

}this['clickedObjectList']=_0x151f4f;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x2c3bb7,_0x5bfc48,_0x104282){
this['parent'](_0x2c3bb7,_0x5bfc48,_0x104282);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x5d80b4,_0x656c24,_0x446905){
this['parent'](_0x5d80b4,_0x656c24,_0x446905);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x38f2af){
for(k in dynamicClickableEntityDivs)if(k==_0x38f2af)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x4fc334,_0x16a90c,_0x6ad728){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x4fc334)?(ig['game']['showOverlay']([_0x4fc334]),$('#'+_0x4fc334)['find']('[href]')['attr']('href',_0x16a90c)):this['createClickableOutboundLayer'](_0x4fc334,_0x16a90c,'media/graphics/misc/invisible.png',_0x6ad728));

},'createClickableOutboundLayer':function(_0x1214c0,_0x294fa3,_0x5db65b,_0x49f8c0){
var _0x15f77a=ig['$new']('div');
_0x15f77a['id']=_0x1214c0;
document['body']['appendChild'](_0x15f77a);
$('#'+_0x15f77a['id'])['css']('float','left');
$('#'+_0x15f77a['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x15f77a['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x15f77a['id'])['css']('position','absolute');
var _0x158e77=w/0x2-destW/0x2,_0x59a33c=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x15f77a['id'])['css']('left',this['pos']['x']),$('#'+_0x15f77a['id'])['css']('top',this['pos']['y'])):($('#'+_0x15f77a['id'])['css']('left',_0x158e77+this['pos']['x']*multiplier),$('#'+_0x15f77a['id'])['css']('top',_0x59a33c+this['pos']['y']*multiplier));
_0x49f8c0?$('#'+_0x15f77a['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x294fa3+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x5db65b+'\x27></a>'):$('#'+_0x15f77a['id'])['html']('<a\x20href=\x27'+_0x294fa3+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x5db65b+'\x27></a>');
dynamicClickableEntityDivs[_0x1214c0]={

};
dynamicClickableEntityDivs[_0x1214c0]['width']=$('#'+_0x15f77a['id'])['width']();
dynamicClickableEntityDivs[_0x1214c0]['height']=$('#'+_0x15f77a['id'])['height']();
dynamicClickableEntityDivs[_0x1214c0]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x1214c0]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x2a4585=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x2a4585['length'];
i++)_0x2a4585[i]!=this&&(_0x2a4585[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x9d3745=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x9d3745['length'];
i++)_0x9d3745[i]!=this&&(_0x9d3745[i]['isSelected']=!0x1);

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
ig['module']('game.entities.bg.bg-city')['requires']('impact.entity')['defines'](function(){
BGCity=ig['Entity']['extend']({
'speed':0x5,'latestX':0x0,'leftLimit':0x0,'control':null,'zIndex':0x1,'arrayMovingBG':[{
'image':new ig['Image']('media/graphics/pixel/bg-1.png')
},{
'image':new ig['Image']('media/graphics/pixel/bg-2.png')
},{
'image':new ig['Image']('media/graphics/pixel/bg-3.png')
}],'init':function(_0x4e9571,_0x4305e2,_0x5ecc89){
this['parent'](_0x4e9571,_0x4305e2,_0x5ecc89);
this['control']=_0x5ecc89['control'];
this['arrayCloud']=[];
for(_0x4e9571=0x0;
_0x4e9571<this['arrayMovingBG']['length'];
_0x4e9571++)_0x4305e2=this['arrayMovingBG'][_0x4e9571],_0x4305e2['x']=_0x4e9571*_0x4305e2['image']['width'],_0x4305e2['y']=ig['system']['height']-_0x4305e2['image']['height'];

},'draw':function(){
this['parent']();
this['drawMovingBG']();

},'drawMovingBG':function(){
for(var _0x2dd5b4=0x0;
_0x2dd5b4<this['arrayMovingBG']['length'];
_0x2dd5b4++){
var _0x4bff69=this['arrayMovingBG'][_0x2dd5b4];
this['control']['status']!=STATUS_END&&(_0x4bff69['x']-=0.5*this['control']['speed']);
_0x4bff69['image']['draw'](_0x4bff69['x'],_0x4bff69['y']);

}for(_0x2dd5b4=0x0;
_0x2dd5b4<this['arrayMovingBG']['length'];
_0x2dd5b4++)if(_0x4bff69=this['arrayMovingBG'][_0x2dd5b4],0x0>_0x4bff69['x']+_0x4bff69['image']['width']){
var _0x3da5d3=this['findLatestX'](this['arrayMovingBG']);
_0x4bff69['x']=this['arrayMovingBG'][_0x3da5d3]['x']+this['arrayMovingBG'][0x0]['image']['width'];

}
},'findLatestX':function(_0x4b886b){
for(var _0x1d6feb=0x0,_0x156f40=0x0;
_0x156f40<_0x4b886b['length'];
_0x156f40++)_0x4b886b[_0x156f40]['x']>_0x4b886b[_0x1d6feb]['x']&&(_0x1d6feb=_0x156f40);
return _0x1d6feb;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.bg.platform')['requires']('impact.entity')['defines'](function(){
Platform=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/pixel/bg-0.png'),'control':null,'zIndex':0x1,'init':function(_0x3f21be,_0xc559dd,_0x214a76){
this['parent'](_0x3f21be,_0xc559dd,_0x214a76);
_0x214a76['control']&&(this['control']=_0x214a76['control']);
_0x214a76['image']&&(this['image']=_0x214a76['image']);

},'draw':function(){
this['parent']();
this['image']['draw'](this['pos']['x'],this['pos']['y']-0xd);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.obstacles.obstacle')['requires']('impact.entity')['defines'](function(){
Obstacle=ig['Entity']['extend']({
'zIndex':ZINDEX_OBSTACLE,'hitBox':null,'init':function(_0x4ac2c7,_0x5045c8,_0x1b07f4){
this['parent'](_0x4ac2c7,_0x5045c8,_0x1b07f4);
this['hitBox']=_0x1b07f4['hitBox'];

},'draw':function(){
this['parent']();
this['drawHitBox']();

},'drawHitBox':function(){
if(this['hitBox']&&0x0!=ig['game']['hitBoxAlpha']){
var _0x4a7a0a=ig['system']['context'];
_0x4a7a0a['save']();
_0x4a7a0a['fillStyle']='#666666';
_0x4a7a0a['globalAlpha']=ig['game']['hitBoxAlpha'];
for(var _0xfa9c39=0x0;
_0xfa9c39<this['hitBox']['length'];
_0xfa9c39++){
var _0x298cb8=this['hitBox'][_0xfa9c39];
_0x4a7a0a['fillRect'](this['pos']['x']+_0x298cb8['x'],this['pos']['y']+_0x298cb8['y'],_0x298cb8['width'],_0x298cb8['height']);

}_0x4a7a0a['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.obstacles.cactus-tall')['requires']('impact.entity','game.entities.obstacles.obstacle')['defines'](function(){
CactusTall=Obstacle['extend']({
'zIndex':0xc8,'image':new ig['Image']('media/graphics/pixel/cactus1.png'),'init':function(_0x2a1cd5,_0xab6f78,_0x400c93){
this['parent'](_0x2a1cd5,_0xab6f78,_0x400c93);
this['hitBox']=[{
'x':-0.5*this['image']['width']+0x12,'y':-this['image']['height']-0x4,'width':this['image']['width']-0x26,'height':0x12
},{
'x':-0.5*this['image']['width'],'y':-this['image']['height']+0xd,'width':this['image']['width'],'height':this['image']['height']-0x12
}];

},'draw':function(){
this['parent']();
var _0x16a95b=ig['system']['context'];
_0x16a95b['save']();
_0x16a95b['translate'](this['pos']['x'],this['pos']['y']);
this['image']['draw'](-0.5*this['image']['width'],-this['image']['height']-0x5);
_0x16a95b['restore']();
this['drawHitBox']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.obstacles.cactus-spike')['requires']('impact.entity','game.entities.obstacles.obstacle')['defines'](function(){
CactusSpike=Obstacle['extend']({
'zIndex':0xc8,'image':new ig['Image']('media/graphics/pixel/cactus3.png'),'init':function(_0x25c552,_0x9e93af,_0xef6151){
this['parent'](_0x25c552,_0x9e93af,_0xef6151);
this['hitBox']=[{
'x':-0.5*this['image']['width']+0x12,'y':-0x92,'width':this['image']['width']-0x28,'height':0x17
},{
'x':-0.5*this['image']['width'],'y':-0x7b,'width':this['image']['width']-0x3,'height':0x1*this['image']['height']-0x19
}];

},'draw':function(){
this['parent']();
var _0x32c089=ig['system']['context'];
_0x32c089['save']();
_0x32c089['translate'](this['pos']['x'],this['pos']['y']);
this['image']['draw'](-0.5*this['image']['width'],-this['image']['height']);
_0x32c089['restore']();
this['drawHitBox']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.obstacles.cactus-round')['requires']('impact.entity','game.entities.obstacles.obstacle')['defines'](function(){
CactusRound=Obstacle['extend']({
'zIndex':0xc8,'image':new ig['Image']('media/graphics/pixel/cactus2.png'),'init':function(_0x4e9e04,_0x51f855,_0x400a7b){
this['parent'](_0x4e9e04,_0x51f855,_0x400a7b);
this['hitBox']=[{
'x':-0.5*this['image']['width']+0xb,'y':-this['image']['height'],'width':this['image']['width']-0x19,'height':0x12
},{
'x':-0.5*this['image']['width'],'y':-this['image']['height']+0x12,'width':this['image']['width'],'height':this['image']['height']-0x12
}];

},'draw':function(){
this['parent']();
var _0x2a2c14=ig['system']['context'];
_0x2a2c14['save']();
_0x2a2c14['translate'](this['pos']['x'],this['pos']['y']);
this['image']['draw'](-0.5*this['image']['width'],-this['image']['height']);
_0x2a2c14['restore']();
this['drawHitBox']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-sound')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSound=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'zIndex':0x2711,'size':{
'x':0x32,'y':0x32
},'imageOn':new ig['Image']('media/graphics/pixel/sound-on.png'),'imageOff':new ig['Image']('media/graphics/pixel/sound-off.png'),'image':null,'name':'soundtest','init':function(_0xb3c0ca,_0x5b51e7,_0x1dc288){
this['parent'](_0xb3c0ca,_0x5b51e7,_0x1dc288);
ig['global']['wm']||(console['log'](ig['game']['load']('isMuted')),ig['game']['load']('isMuted')?(this['image']=this['imageOff'],ig['soundHandler']['muteAll'](!0x0),ig['game']['isMuted']=!0x0):(this['image']=this['imageOn'],ig['soundHandler']['unmuteAll'](!0x0),ig['game']['isMuted']=!0x1));

},'draw':function(){
this['parent']();
var _0x19f85e=ig['system']['context'];
_0x19f85e['save']();
_0x19f85e['translate'](this['pos']['x'],this['pos']['y']);
this['image']=ig['game']['isMuted']?this['imageOff']:this['imageOn'];
this['image']['draw'](0x0,0x0);
_0x19f85e['restore']();

},'clicked':function(){
console['log']('pressed');
ig['game']['isMuted']?(console['log']('unmute'),ig['soundHandler']['unmuteAll'](!0x0),ig['game']['isMuted']=!0x1,ig['game']['save']('isMuted',!0x1),ig['soundHandler']['sfxPlayer']['play']('click')):(console['log']('mute'),ig['soundHandler']['muteAll'](!0x0),ig['game']['isMuted']=!0x0,ig['game']['save']('isMuted',!0x0));

},'clicking':function(){

},'released':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controls.run-control')['requires']('impact.entity','game.entities.bg.bg-city','game.entities.bg.platform','game.entities.obstacles.cactus-tall','game.entities.obstacles.cactus-spike','game.entities.obstacles.cactus-round','game.entities.buttons.button-more-games','game.entities.buttons.button-sound','game.entities.buttons.button')['defines'](function(){
RunControl=ig['Entity']['extend']({
'imageStandBy':new ig['AnimationSheet']('media/graphics/pixel/jump.png',0xa0,0x84),'imageFall':new ig['AnimationSheet']('media/graphics/pixel/fall.png',0xe5,0x8c),'imageRun':new ig['AnimationSheet']('media/graphics/pixel/run.png',0xa4,0x96),'imageGround':new ig['Image']('media/graphics/pixel/ground.png'),'title':new ig['Image']('media/graphics/pixel/title.png'),'subtitle':new ig['Image']('media/graphics/pixel/gameover-start.png'),'distance':new ig['Image']('media/graphics/pixel/distance.png'),'trophy':new ig['Image']('media/graphics/pixel/trophy.png'),'imagePanel':new ig['Image']('media/graphics/pixel/panel.png'),'gameOver':new ig['Image']('media/graphics/pixel/game-over.png'),'imageAccelerating':new ig['Image']('media/graphics/pixel/accelerating.png'),'imageSlowingDown':new ig['Image']('media/graphics/pixel/slowing-down.png'),'bgCity':null,'latestX':0x0,'latestY':0x0,'arrayPlatform':[],'arrayPlatformDesign':[],'arrayObstacle':[],'jumpCounter':0x0,'isJumping':!0x1,'isJumpingSecond':!0x1,'jumpForceUp':0x0,'jumpForceUpDefault':0x16,'jumpForceUpFactor':0x1,'status':STATUS_STANDBY,'speed':0x8,'speedAccel':0x0,'speedSlowest':0x8,'speedFastest':0x14,'speedFactor':0.001,'speedFactorCounter':0.001,'animationRun':null,'animationRunFast':null,'animationJump':null,'animationFall':null,'zIndex':0x64,'posPanel':null,'posHighScore':null,'posCurrentScore':null,'posTitle':null,'posSubtitle':null,'posGameOver':null,'posButtonMoreGame':null,'buttonSound':null,'buttonFS':null,'buttonMoreGames':null,'alphaCounter':0.2,'isAccelerating':!0x1,'isSlowingDown':!0x1,'init':function(_0x2ad790,_0x4f387e,_0x5a65f4){
this['parent'](_0x2ad790,_0x4f387e,_0x5a65f4);
this['buttonMoreGames']=ig['game']['spawnEntity'](EntityButtonMoreGames,0.5*(ig['system']['width']-0x50),0x5);
this['initButton']();
this['initVar']();
this['initBG']();
this['initPlatform']();
this['initHero']();
this['initButtonSound']();
this['initButtonFS']();
ig['ua']['mobile']&&(this['speedFastest']=0xf);
ig['game']['sortEntitiesDeferred']();
ig['input']['bind'](ig['KEY']['SPACE'],'jump');
this['tween']({
'alphaCounter':0x1
},0.5,{
'loop':ig['Tween']['Loop']['Reverse']
})['start']();

},'initButton':function(){
this['buttonHome']=ig['game']['spawnEntity'](ButtonHome,0x0,0x0,{
'control':this
});
this['buttonHome']['pos']['x']=0.5*(ig['system']['width']-this['buttonHome']['image']['width'])-0x23;
this['buttonHome']['pos']['y']=ig['system']['height']+0x64;
this['buttonRestart']=ig['game']['spawnEntity'](ButtonRestart,0x0,0x0,{
'control':this
});
this['buttonRestart']['pos']['x']=0.5*(ig['system']['width']-this['buttonRestart']['image']['width'])+0x23;
this['buttonRestart']['pos']['y']=ig['system']['height']+0x64;
this['buttonStart']=ig['game']['spawnEntity'](ButtonStart,0x0,0x0,{
'control':this
});
this['buttonStart']['pos']['x']=0.5*(ig['system']['width']-this['buttonStart']['image']['width']);
this['buttonStart']['pos']['y']=ig['system']['height']+0x64;

},'initButtonFS':function(){
this['buttonFS']=ig['game']['spawnEntity'](ig['FullscreenButton'],0x5,0x5,{
'enterImage':new ig['Image']('media/graphics/pixel/enter-fs-large.png'),'exitImage':new ig['Image']('media/graphics/pixel/exit-fs-large.png')
});

},'initButtonSound':function(){
this['buttonSound']=ig['game']['spawnEntity'](EntityButtonSound,0x0,0x0);
this['buttonSound']['pos']['x']=ig['system']['width']-this['buttonSound']['image']['width']-0x5;
this['buttonSound']['pos']['y']=0x5;

},'initHero':function(){
var _0x4a57ab=0x32;
ig['ua']['mobile']&&(_0x4a57ab=0x19);
this['animationRun']=new ig['Animation'](this['imageRun'],0.15,[0x0,0x1,0x2,0x3,0x4,0x5,0x6]);
this['animationJump']=new ig['Animation'](this['imageStandBy'],0x1,[0x0],!0x0);
this['animationFall']=new ig['Animation'](this['imageFall'],0.15,[0x0,0x1],!0x0);
this['animationRunFast']=new ig['Animation'](this['imageRun'],0.1,[0x0,0x1,0x2,0x3,0x4,0x5,0x6]);
this['animationRun']['pos']={
'x':_0x4a57ab,'y':this['latestY']
};
this['animationJump']['pos']={
'x':_0x4a57ab,'y':this['latestY']
};
this['animationFall']['pos']={
'x':_0x4a57ab,'y':this['latestY']
};
this['animationRunFast']['pos']={
'x':_0x4a57ab,'y':this['latestY']
};
this['animationRun']['hitBox']=[{
'x':0x0,'y':-0x6e,'width':0x96,'height':0x1e
},{
'x':0x0,'y':-0x50,'width':0xa5,'height':0x1e
},{
'x':0xa,'y':-0x32,'width':0x8c,'height':0x2d
}];

},'getSpeed':function(){
var _0x5386c3=this['speed']+this['speedAccel'];
_0x5386c3>this['speedFastest']&&(_0x5386c3=this['speedFastest']);
return this['status']==STATUS_END?0x0:_0x5386c3;

},'isAnimationFast':!0x1,'initVar':function(){
this['arrayPlatformDesign']=this['arrayPlatformDesign']['concat'](this['getFlat']());
this['latestY']=0x4*ig['system']['height']/0x5;
var _0x173640=ig['game']['load']('highScore');
ig['game']['highScore']=_0x173640?_0x173640:0x0;
ig['game']['distanceCounter']=0x0;
ig['game']['firstStart']?(ig['game']['firstStart']=!0x1,this['posCurrentScore']={
'x':0.5*ig['system']['width'],'y':-0x64
},this['posPanel']={
'x':0.5*(ig['system']['width']-this['imagePanel']['width']),'y':-0x1f4
},this['posHighScore']={
'x':0.5*ig['system']['width'],'y':0.5*ig['system']['height']+0x32
},this['posTitle']={
'x':0.5*ig['system']['width']-0x14,'y':0xfa
},this['posSubtitle']={
'x':0.5*ig['system']['width'],'y':ig['system']['height']-0x32
},this['posGameOver']={
'x':0.5*ig['system']['width'],'y':-0x64
},this['pointer']=ig['game']['spawnEntity'](EntityPointerSelector,0x32,0x32),this['buttonStart']['pos']['y']=ig['system']['height']-0x69):(this['posPanel']={
'x':0.5*(ig['system']['width']-this['imagePanel']['width']),'y':-0x1f4
},this['posCurrentScore']={
'x':0.5*ig['system']['width'],'y':-0x64
},this['posHighScore']={
'x':0.5*ig['system']['width'],'y':ig['system']['height']+0xa
},this['posTitle']={
'x':0.5*ig['system']['width'],'y':-0x12c
},this['posSubtitle']={
'x':0.5*ig['system']['width'],'y':-0x64
},this['posGameOver']={
'x':0.5*ig['system']['width'],'y':-0x64
},this['showScore'](),this['hideButtonGame']());

},'initBG':function(){
this['bgCity']=ig['game']['spawnEntity'](BGCity,0x0,0x0,{
'control':this
});

},'initPlatform':function(){
for(this['latestX']=this['getPlatformLatestX']();
this['latestX']<ig['system']['width']+0x64&&this['arrayPlatformDesign']['length'];
){
var _0xdacf1c=null;
switch(this['arrayPlatformDesign']['shift']()['platform']){
case PLATFORM_BLOCK:this['latestY']-=0x2*this['factorSlope'];
_0xdacf1c=this['spawnPlatformBG'](this['imageGround'],PLATFORM_BLOCK);
break;
case PLATFORM_UNBLOCK:this['latestY']+=0x2*this['factorSlope'];
_0xdacf1c=this['spawnPlatformBG'](this['imageGround'],PLATFORM_FLAT);
break;
case PLATFORM_SLOPE:_0xdacf1c=this['spawnPlatformBG'](this['imageSlope6x4'],PLATFORM_SLOPE);
this['latestY']+=this['factorHeight'];
break;
case PLATFORM_HILL:this['latestY']-=this['factorHeight'];
_0xdacf1c=this['spawnPlatformBG'](this['imageHill6x4'],PLATFORM_HILL);
break;
case PLATFORM_FLAT:this['latestY']+=0x0,_0xdacf1c=this['spawnPlatformBG'](this['imageGround'],PLATFORM_FLAT);

}this['arrayPlatform']['push'](_0xdacf1c);
this['latestX']=this['getPlatformLatestX']();

}
},'isPressed':!0x1,'update':function(){
this['parent']();
this['updateDistance']();
this['updateAnimation']();
this['updateAnimationMaxY']();
this['updatePositionYHero']();
this['updateJump']();
this['initPlatform']();
this['movePlatform']();
this['moveObstacle']();
this['detectKeyboard']();
this['spawnObject']();
this['updateAcceleration']();

},'speedAccelFactor':0.05,'updateAcceleration':function(){
this['isAccelerating']&&(this['speed']+this['speedAccel']<=this['speedFastest']?this['speedAccel']+=this['speedAccelFactor']:this['isAccelerating']=!0x1);
this['isSlowingDown']&&(this['speedAccel']-=this['speedAccelFactor'],this['speed']+this['speedAccel']<this['speed']&&(this['speedAccel']=0x0,this['isSlowingDown']=!0x1));

},'detectKeyboard':function(){
ig['input']['pressed']('jump')&&(this['isPressed']=!0x0);
ig['input']['released']('jump')&&(this['isPressed']=!0x1);
this['isPressed']&&this['checkJump']();

},'distanceDelay':0x1,'distanceTrigger':0xa,'updateDistance':function(){
this['status']==STATUS_RUN&&(this['distanceDelay']-=ig['system']['tick'],0x0>=this['distanceDelay']&&(this['distanceDelay']=0x1,ig['game']['distanceCounter']++,0x0==ig['game']['distanceCounter']%this['distanceTrigger']&&this['speed']<this['speedFastest']&&(0x0<this['speedAccel']&&!this['isAccelerating']&&(this['isSlowingDown']=!0x0,this['isAnimationFast']=!0x1),0x0==this['speedAccel']&&!this['isSlowingDown']&&(this['isAnimationFast']=this['isAccelerating']=!0x0)),this['speed']<this['speedFastest']&&(this['speed']+=this['speedFactor'])));

},'objectDistance':0x320,'objectIndex':0x1,'spawnObject':function(){
if(this['status']==STATUS_RUN&&(this['objectDistance']-=this['getSpeed'](),!(0x0<this['objectDistance']))){
var _0x43d810=null,_0x172c33=this['objectIndex'];
if(0.8>Math['random']()){
!this['isAccelerating']&&this['objectIndex']==CACTUS_SPIKE&&(this['objectIndex']=CACTUS_TALL,0.5>Math['random']()&&(this['objectIndex']=CACTUS_ROUND));
switch(this['objectIndex']){
case CACTUS_ROUND:_0x43d810=ig['game']['spawnEntity'](CactusRound,ig['system']['width']+0x32,this['latestY']+0x5);
switch(Math['floor'](0x3*Math['random']())){
case 0x0:this['objectIndex']=CACTUS_ROUND;
break;
case 0x1:this['objectIndex']=CACTUS_TALL;
break;
case 0x2:this['objectIndex']=CACTUS_SPIKE;

}break;
case CACTUS_TALL:_0x43d810=ig['game']['spawnEntity'](CactusTall,ig['system']['width']+0x32,this['latestY']+0x5);
switch(Math['floor'](0x3*Math['random']())){
case 0x0:this['objectIndex']=CACTUS_ROUND;
break;
case 0x1:this['objectIndex']=CACTUS_TALL;
break;
case 0x2:this['objectIndex']=CACTUS_SPIKE;

}break;
case CACTUS_SPIKE:switch(_0x43d810=ig['game']['spawnEntity'](CactusSpike,ig['system']['width']+0x32,this['latestY']+0x5),Math['floor'](0x3*Math['random']())){
case 0x0:this['objectIndex']=CACTUS_ROUND;
break;
case 0x1:this['objectIndex']=CACTUS_TALL;
break;
case 0x2:this['objectIndex']=CACTUS_SPIKE;

}
}this['arrayObstacle']['push'](_0x43d810);

}var _0x3e448a=this['getSpeed']()-this['speedSlowest'];
this['getSpeed']();
var _0x2e1973=this['speedFastest']-this['speedSlowest'],_0x1b4c06=0x190;
ig['ua']['mobile']&&(_0x1b4c06=0x64);
_0x1b4c06=0x320+_0x1b4c06*_0x3e448a/_0x2e1973;
this['isSlowingDown']&&(_0x1b4c06=0x320);
this['objectDistance']=Math['floor'](0x190*Math['random']()-0xc8)+_0x1b4c06;
_0x1b4c06=0xc8;
ig['ua']['mobile']&&(_0x1b4c06=0x32);
_0x3e448a=0x14+_0x1b4c06*_0x3e448a/_0x2e1973;
this['isSlowingDown']&&(_0x3e448a=0x14);
if(0x32<_0x3e448a&&0x96>_0x3e448a&&0.5>Math['random']()){
switch(_0x172c33){
case CACTUS_ROUND:_0x43d810=ig['game']['spawnEntity'](CactusRound,ig['system']['width']+0x32+_0x3e448a,this['latestY']+0x5);
break;
case CACTUS_TALL:_0x43d810=ig['game']['spawnEntity'](CactusTall,ig['system']['width']+0x32+_0x3e448a,this['latestY']+0x5);
break;
case CACTUS_SPIKE:_0x43d810=ig['game']['spawnEntity'](CactusSpike,ig['system']['width']+0x32+_0x3e448a,this['latestY']+0x5);

}this['arrayObstacle']['push'](_0x43d810);

}if(0x96<_0x3e448a&&0.5>Math['random']()){
switch(_0x172c33){
case CACTUS_ROUND:_0x43d810=ig['game']['spawnEntity'](CactusRound,ig['system']['width']+0x32+0.5*_0x3e448a,this['latestY']+0x5);
break;
case CACTUS_TALL:_0x43d810=ig['game']['spawnEntity'](CactusTall,ig['system']['width']+0x32+0.5*_0x3e448a,this['latestY']+0x5);
break;
case CACTUS_SPIKE:_0x43d810=ig['game']['spawnEntity'](CactusSpike,ig['system']['width']+0x32+0.5*_0x3e448a,this['latestY']+0x5);

}this['arrayObstacle']['push'](_0x43d810);

}ig['game']['sortEntitiesDeferred']();

}
},'moveObstacle':function(){
for(var _0x1dceaf=[],_0x528a17=this['arrayObstacle'],_0x268e40=0x0;
_0x268e40<_0x528a17['length'];
_0x268e40++){
var _0x154c5b=_0x528a17[_0x268e40];
_0x154c5b['pos']['x']-=this['getSpeed']();
_0x154c5b['pos']['x']+_0x154c5b['hitBox']['x']+_0x154c5b['hitBox']['width']<this['leftLimit']?_0x1dceaf['push'](_0x154c5b):this['collisionDetection'](_0x154c5b,this['animationRun'])&&(this['endGame'](),_0x1dceaf['push'](_0x154c5b));

}this['removeArrayKill'](_0x1dceaf,this['arrayObstacle']);

},'movePlatform':function(){
for(var _0x15e4e0=[],_0x375a22=this['arrayPlatform'],_0x473610=0x0;
_0x473610<_0x375a22['length'];
_0x473610++){
var _0x194f11=_0x375a22[_0x473610],_0x5bec56=this['getSpeed']();
_0x194f11['pos']['x']-=_0x5bec56;
0x0>_0x194f11['pos']['x']+_0x194f11['image']['width']&&_0x15e4e0['push'](_0x194f11);

}this['removeArrayKill'](_0x15e4e0,this['arrayPlatform']);
0x2>this['arrayPlatformDesign']['length']&&(this['arrayPlatformDesign']=this['arrayPlatformDesign']['concat'](this['getFlat']()));

},'removeArrayKill':function(_0x43bfde,_0x26680b){
if(_0x43bfde)for(var _0x2429eb=0x0;
_0x2429eb<_0x43bfde['length'];
_0x2429eb++){
var _0x48b618=_0x43bfde[_0x2429eb];
_0x48b618&&(_0x2429eb=_0x26680b['indexOf'](_0x48b618),_0x48b618['kill'](),_0x26680b['splice'](_0x2429eb,0x1));

}
},'updateAnimation':function(){
this['animationJump']['pos']=this['animationRun']['pos'];
this['animationFall']['pos']=this['animationRun']['pos'];
this['animationRunFast']['pos']=this['animationRun']['pos'];
this['animationRun']['update']();
this['animationJump']['update']();
this['animationFall']['update']();
this['animationRunFast']['update']();

},'draw':function(){
this['parent']();
this['drawAnimation']();
this['drawPanel']();
this['drawCurrentScore']();
this['drawHighScore']();
this['drawTitle']();
this['drawGameOver']();
this['drawHitBoxSprite']();
this['drawAccelerating']();
this['drawSlowingDown']();
this['drawLogoEnd']();

},'counterRotateTitle':0.5,'rotateTitle':0x2,'drawLogoEnd':function(){
if(this['status']==STATUS_END){
var _0x251a15=ig['system']['context'];
_0x251a15['save']();
this['counterRotateTitle']-=ig['system']['tick'];
0x0>=this['counterRotateTitle']&&(this['rotateTitle']=0x2==this['rotateTitle']?-0x2:0x2,this['counterRotateTitle']=0.5);
ig['system']['width']>ig['system']['height']?_0x251a15['translate'](0x320,0x96):_0x251a15['translate'](0.5*ig['system']['width'],0x104);
_0x251a15['scale'](0.5,0.5);
_0x251a15['rotate'](this['rotateTitle']*Math['PI']/0xb4);
this['title']['draw'](-0.5*this['title']['width'],-0.5*this['title']['height']);
_0x251a15['restore']();

}
},'drawAccelerating':function(){
if(this['status']!=STATUS_END&&this['isAccelerating']){
var _0x568b33=ig['system']['context'];
_0x568b33['save']();
_0x568b33['translate'](0.5*ig['system']['width'],0x64);
_0x568b33['globalAlpha']=this['alphaCounter'];
this['imageAccelerating']['draw'](-0.5*this['imageAccelerating']['width'],0x50);
_0x568b33['restore']();

}
},'drawSlowingDown':function(){
if(this['status']!=STATUS_END&&this['isSlowingDown']){
var _0x3e51e5=ig['system']['context'];
_0x3e51e5['save']();
_0x3e51e5['translate'](0.5*ig['system']['width'],0x64);
_0x3e51e5['globalAlpha']=this['alphaCounter'];
this['imageSlowingDown']['draw'](-0.5*this['imageSlowingDown']['width'],0x50);
_0x3e51e5['restore']();

}
},'drawHitBoxSprite':function(){
if(0x0!=ig['game']['hitBoxAlpha']){
var _0x261791=this['animationRun'],_0x813c99=ig['system']['context'],_0x548f6f=_0x261791['hitBox']['length'];
_0x813c99['save']();
_0x813c99['fillStyle']='#FF0000';
_0x813c99['globalAlpha']=ig['game']['hitBoxAlpha'];
for(var _0x142614=0x0;
_0x142614<_0x548f6f;
_0x142614++){
var _0x1f9e63=_0x261791['hitBox'][_0x142614];
_0x813c99['fillRect'](_0x261791['pos']['x']+_0x1f9e63['x'],_0x261791['pos']['y']+_0x1f9e63['y'],_0x1f9e63['width'],_0x1f9e63['height']);

}_0x813c99['restore']();

}
},'drawTitle':function(){
var _0x2796f7=ig['system']['context'];
_0x2796f7['save']();
_0x2796f7['translate'](this['posTitle']['x'],this['posTitle']['y']);
ig['ua']['mobile']&&_0x2796f7['scale'](0.75,0.75);
this['title']['draw'](-0.5*this['title']['width'],-0.5*this['title']['height']);
_0x2796f7['restore']();

},'drawGameOver':function(){
var _0x1ec767=ig['system']['context'];
_0x1ec767['save']();
_0x1ec767['translate'](this['posGameOver']['x'],this['posGameOver']['y']);
this['gameOver']['draw'](-0.5*this['gameOver']['width'],-0.5*this['gameOver']['height']);
_0x1ec767['restore']();

},'drawSubtitle':function(){
var _0x3c1e29=ig['system']['context'];
_0x3c1e29['save']();
_0x3c1e29['translate'](this['posSubtitle']['x'],this['posSubtitle']['y']);
this['subtitle']['draw'](-0.5*this['subtitle']['width'],-0.5*this['subtitle']['height']);
_0x3c1e29['restore']();

},'drawAnimation':function(){
var _0x4b3f25=ig['system']['context'];
this['isAnimationFast']?(_0x4b3f25['save'](),_0x4b3f25['translate'](this['animationRunFast']['pos']['x'],this['animationRunFast']['pos']['y']-this['imageRun']['height']),this['status']!=STATUS_END&&!this['isJumping']&&this['animationRunFast']['draw'](0x0,0x0)):(_0x4b3f25['save'](),_0x4b3f25['translate'](this['animationRun']['pos']['x'],this['animationRun']['pos']['y']-this['imageRun']['height']),this['status']!=STATUS_END&&!this['isJumping']&&this['animationRun']['draw'](0x0,0x0));
_0x4b3f25['restore']();
_0x4b3f25['save']();
_0x4b3f25['translate'](this['animationJump']['pos']['x'],this['animationJump']['pos']['y']-this['imageRun']['height']);
this['status']!=STATUS_END&&this['isJumping']&&this['animationJump']['draw'](0x0,0x0);
_0x4b3f25['restore']();
_0x4b3f25['save']();
_0x4b3f25['translate'](this['animationFall']['pos']['x'],this['animationFall']['pos']['y']-this['imageRun']['height']+0x5);
this['status']==STATUS_END&&this['animationFall']['draw'](0x0,0x0);
_0x4b3f25['restore']();

},'drawPanel':function(){
var _0x1251cb=ig['system']['context'];
_0x1251cb['save']();
_0x1251cb['translate'](this['posPanel']['x'],this['posPanel']['y']);
this['imagePanel']['draw'](0x0,0x0);
_0x1251cb['restore']();

},'drawCurrentScore':function(){
var _0x4b2de6=ig['system']['context'],_0x2c1d14=0x0;
_0x4b2de6['save']();
_0x4b2de6['fillStyle']='#FFFFFF';
_0x4b2de6['font']='60px\x20libelsuit';
_0x4b2de6['textAlign']='left';
_0x2c1d14=_0x4b2de6['measureText'](ig['game']['distanceCounter']+'')['width'];
_0x4b2de6['restore']();
_0x2c1d14=0.5*(ig['system']['width']-(this['distance']['width']+0xa+_0x2c1d14));
_0x4b2de6['save']();
_0x4b2de6['translate'](_0x2c1d14,this['posCurrentScore']['y']);
this['distance']['draw'](0x0,0x0);
_0x4b2de6['restore']();
_0x4b2de6['save']();
_0x4b2de6['translate'](0x0,0x0);
_0x4b2de6['fillStyle']='#FFFFFF';
_0x4b2de6['font']='60px\x20libelsuit';
_0x4b2de6['textAlign']='left';
_0x4b2de6['fillText'](ig['game']['distanceCounter']+'',_0x2c1d14+this['distance']['width']+0xa,this['posCurrentScore']['y']+0x29);
_0x4b2de6['restore']();

},'drawHighScore':function(){
if(!(this['status']!=STATUS_END&&(this['status']==STATUS_STANDBY||0x0>=ig['game']['distanceCounter']))){
var _0x2685df=ig['system']['context'];
_0x2685df['save']();
_0x2685df['fillStyle']='#FFFFFF';
_0x2685df['font']='36px\x20libelsuit';
_0x2685df['textAlign']='left';
textWidth=_0x2685df['measureText'](ig['game']['highScore']+'')['width'];
_0x2685df['restore']();
var _0x48ed09=0.5*(ig['system']['width']-(this['trophy']['width']+0xa+textWidth));
_0x2685df['save']();
_0x2685df['translate'](_0x48ed09,this['posHighScore']['y']);
this['trophy']['draw'](0x0,0x0);
_0x2685df['restore']();
_0x2685df['save']();
_0x2685df['translate'](0x0,0x0);
_0x2685df['fillStyle']='#FFFFFF';
_0x2685df['font']='36px\x20libelsuit';
_0x2685df['textAlign']='left';
_0x2685df['fillText'](ig['game']['highScore']+'',_0x48ed09+this['trophy']['width']+0xa,this['posHighScore']['y']+32.5);
_0x2685df['restore']();

}
},'tweenRate':0.5,'updateJump':function(){
this['pointer']&&this['status']==STATUS_RUN&&(0x0<this['jumpCounter']&&this['jumpCounter']--,this['isJump']()&&this['checkJump']());

},'checkJump':function(){
0x0==this['jumpCounter']&&!this['isJumping']&&this['doJump']();

},'isJump':function(){
if(!this['pointer']['isPressed'])return!0x1;
var _0x383d13={
'x':this['buttonSound']['pos']['x'],'y':this['buttonSound']['pos']['y'],'width':this['buttonSound']['image']['width'],'height':this['buttonSound']['image']['height']
},_0x14a425={
'x':this['pointer']['pos']['x'],'y':this['pointer']['pos']['y'],'width':this['pointer']['size']['x'],'height':this['pointer']['size']['y']
};
return this['aabb']({
'x':this['buttonFS']['pos']['x'],'y':this['buttonFS']['pos']['y'],'width':this['buttonFS']['enterImage']['width'],'height':this['buttonFS']['enterImage']['height']
},_0x14a425)||this['aabb'](_0x383d13,_0x14a425)?!0x1:!0x0;

},'hideButtonGame':function(){
this['buttonMoreGames']['hide']();
this['tween']({
'buttonMoreGames':{
'pos':{
'y':-0x64
}
}
},this['tweenRate'],{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){

}['bind'](this)
})['start']();

},'showButtonGame':function(){
this['buttonMoreGames']['show']();
this['tween']({
'buttonMoreGames':{
'pos':{
'y':0x5
}
}
},this['tweenRate'],{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start']();

},'startGame':function(){
this['status']!=STATUS_END&&this['status']!=STATUS_RUN&&this['status']!=STATUS_ANIMATING&&(this['status']=STATUS_ANIMATING,this['hideButtonGame'](),this['tween']({
'posHighScore':{
'y':-0x12c
}
},this['tweenRate'],{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){

}['bind'](this)
})['start'](),this['tween']({
'posTitle':{
'y':-0x12c
}
},this['tweenRate'],{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){

}['bind'](this)
})['start'](),this['tween']({
'posSubtitle':{
'y':ig['system']['height']+0xc8
}
},this['tweenRate'],{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':this['showScore']['bind'](this)
})['start']());

},'showScore':function(){
console['log']('showScore');
this['tween']({
'posCurrentScore':{
'y':0xa
}
},this['tweenRate'],{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'delay':0.5,'onComplete':function(){
this['status']=STATUS_RUN;
this['pointer']||(this['pointer']=ig['game']['spawnEntity'](EntityPointerSelector,0x32,0x32));

}['bind'](this)
})['start']();

},'restartGame':function(){
this['buttonMoreGames']&&this['buttonMoreGames']['kill']();
this['readyToRestart']&&ig['game']['director']['reloadLevel']();

},'endGame':function(){
this['speed']=0x0;
this['status']=STATUS_END;
this['animationFall']['rewind']();
this['showButtonGame']();
ig['soundHandler']['sfxPlayer']['play']('fall');
ig['game']['distanceCounter']>ig['game']['highScore']&&(ig['game']['highScore']=ig['game']['distanceCounter'],ig['game']['save']('highScore',ig['game']['highScore']));
var _0x3318fc=0.5*(ig['system']['height']+this['imagePanel']['height'])-this['buttonRestart']['image']['height']-0x1e,_0x2ed9f0=_0x3318fc-0xa-this['trophy']['height'],_0x237f44=_0x2ed9f0-0x1e-this['distance']['height'];
this['buttonRestart']['moveY'](_0x3318fc);
this['buttonHome']['moveY'](_0x3318fc);
this['tween']({
'posTitle':{
'y':-0x12c
}
},this['tweenRate'],{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){

}['bind'](this)
})['start']();
this['tween']({
'posPanel':{
'y':0.5*(ig['system']['height']-this['imagePanel']['height'])
}
},this['tweenRate'],{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start']();
this['tween']({
'posHighScore':{
'y':_0x2ed9f0
}
},this['tweenRate'],{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start']();
this['tween']({
'posCurrentScore':{
'y':_0x237f44
}
},this['tweenRate'],{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start']();
_0x3318fc=0.2*ig['system']['height'];
ig['system']['height']>ig['system']['width']&&(_0x3318fc=0x78);
this['tween']({
'posGameOver':{
'y':_0x3318fc
}
},this['tweenRate'],{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start']();
this['posSubtitle']['y']=ig['system']['height']+0x64;
this['tween']({
'posSubtitle':{
'y':ig['system']['height']-0x32
}
},this['tweenRate'],{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
this['readyToRestart']=!0x0;

}['bind'](this)
})['start']();

},'readyToRestart':!0x1,'doJump':function(){
this['isJumping']&&(this['isJumpingSecond']=!0x0);
this['jumpForceUp']=this['jumpForceUpDefault'];
this['jumpCounter']=0x14;
this['isJumping']=!0x0;
ig['soundHandler']['sfxPlayer']['play']('jump');

},'updateAnimationMaxY':function(){
if(this['animationRun']){
var _0x18dd69=this['updateMaxYHero'](this['animationRun']);
this['animationRun']['maxY']=_0x18dd69;

}
},'updateMaxYHero':function(_0x58d426){
_0x58d426=this['detectCurrentPlatform'](_0x58d426);
if(null!=_0x58d426)return _0x58d426['pos']['y'];

},'updatePositionYHero':function(){
this['animationRun']&&(this['isJumping']?(this['animationRun']['pos']['y']-=this['jumpForceUp'],this['jumpForceUp']-=this['jumpForceUpFactor'],this['animationRun']['pos']['y']>=this['animationRun']['maxY']&&(this['animationRun']['pos']['y']=this['animationRun']['maxY']+0x5,this['isJumpingSecond']=this['isJumping']=!0x1)):this['animationRun']['pos']['y']=this['animationRun']['maxY']+0x5);

},'detectCurrentPlatform':function(_0x309d98){
_0x309d98=_0x309d98['pos']['x'];
for(var _0x29776a=this['arrayPlatform'],_0x47468a=0x0;
_0x47468a<_0x29776a['length'];
_0x47468a++){
var _0x24ac84=_0x29776a[_0x47468a];
if(_0x309d98>=_0x24ac84['pos']['x']&&_0x309d98<_0x24ac84['pos']['x']+_0x24ac84['image']['width'])return _0x24ac84;

}
},'spawnPlatformBG':function(_0x189579){
this['currentPlatform']=_0x189579;
_0x189579=ig['game']['spawnEntity'](Platform,this['latestX']-0x1,this['latestY'],{
'image':this['imageGround'],'control':this
});
ig['game']['sortEntitiesDeferred']();
this['platformCounter']++;
return _0x189579;

},'getPlatformLatestX':function(){
if(0x1>this['arrayPlatform']['length'])return 0x0;
var _0x40d23b=this['arrayPlatform'][this['arrayPlatform']['length']-0x1];
return _0x40d23b['pos']['x']+_0x40d23b['image']['width'];

},'getFlat':function(){
return[{
'platform':PLATFORM_FLAT
},{
'platform':PLATFORM_FLAT
},{
'platform':PLATFORM_FLAT
},{
'platform':PLATFORM_FLAT
},{
'platform':PLATFORM_FLAT
},{
'platform':PLATFORM_FLAT
},{
'platform':PLATFORM_FLAT
},{
'platform':PLATFORM_FLAT
},{
'platform':PLATFORM_FLAT
},{
'platform':PLATFORM_FLAT
}];

},'collisionDetection':function(_0x1655e0,_0xa38bd9,_0x232c0b,_0x33ea8a){
if(!_0x1655e0||!_0xa38bd9)return!0x1;
for(var _0x245bc7=0x0;
_0x245bc7<_0x1655e0['hitBox']['length'];
_0x245bc7++)for(var _0x55852b=_0x1655e0['hitBox'][_0x245bc7],_0x5d5125=0x0;
_0x5d5125<_0xa38bd9['hitBox']['length'];
_0x5d5125++){
var _0x278187=_0xa38bd9['hitBox'][_0x5d5125],_0x328ef8={
'x':_0x1655e0['pos']['x']+_0x55852b['x'],'y':_0x1655e0['pos']['y']+_0x55852b['y'],'width':_0x55852b['width'],'height':_0x55852b['height']
},_0x278187={
'x':_0xa38bd9['pos']['x']+_0x278187['x'],'y':_0xa38bd9['pos']['y']+_0x278187['y'],'width':_0x278187['width'],'height':_0x278187['height']
};
_0x232c0b&&(_0x328ef8['x']+=_0x232c0b['x'],_0x328ef8['y']+=_0x232c0b['y'],_0x328ef8['width']+=_0x232c0b['width'],_0x328ef8['height']+=_0x232c0b['height']);
_0x33ea8a&&(_0x278187['x']+=_0x33ea8a['x'],_0x278187['y']+=_0x33ea8a['y'],_0x278187['width']+=_0x33ea8a['width'],_0x278187['height']+=_0x33ea8a['height']);
if(this['aabb'](_0x328ef8,_0x278187))return!0x0;

}return!0x1;

},'aabb':function(_0x313c84,_0x10d3ef){
return _0x313c84['x']<_0x10d3ef['x']+_0x10d3ef['width']&&_0x313c84['x']+_0x313c84['width']>_0x10d3ef['x']&&_0x313c84['y']<_0x10d3ef['y']+_0x10d3ef['height']&&_0x313c84['y']+_0x313c84['height']>_0x10d3ef['y']?!0x0:!0x1;

}
});

});
var PLATFORM_SLOPE='slope4x6',PLATFORM_HILL='hill4x6',PLATFORM_FLAT='flat3x4',PLATFORM_BLOCK='block',PLATFORM_UNBLOCK='unblock',STATUS_STANDBY='standby',STATUS_RUN='run',STATUS_END='stop',STATUS_ANIMATING='animating',ZINDEX_OBSTACLE=0xc8,ANIMATION_RUN='run',ANIMATION_JUMP='jump',ANIMATION_DEAD='fall',CACTUS_ROUND=0x0,CACTUS_TALL=0x1,CACTUS_SPIKE=0x2;
ig['baked']=!0x0;
ig['module']('game.levels.run')['requires']('impact.image','game.entities.controls.run-control')['defines'](function(){
LevelRun={
'entities':[{
'type':'RunControl','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.visibility-handler','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.run')['defines'](function(){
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
'name':'MJS-Beer-Slide','version':'1.0','frameworkVersion':'1.0.0','sessionData':{

},'io':null,'paused':![],'tweens':null,'distanceCounter':0x0,'hitBoxAlpha':0x0,'highScore':0x0,'isMuted':![],'firstStart':!![],'init':function(){
this['tweens']=new ig['TweensHandler']();
this['setupMarketJsGameCenter']();
this['io']=new IoManager();
this['setupUrlParams']=new ig['UrlParameters']();
this['removeLoadingWheel']();
this['setupStorageManager']();
this['finalize']();

},'initData':function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'level':0x1,'score':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0xc42b47=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0xc42b47,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0xc42b47);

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

}catch(_0x2f40e9){
console['log'](_0x2f40e9);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
if(ig['ua']['mobile']){
this['director']=new ig['Director'](this,[LevelOpening,LevelRun]);

}else{
this['director']=new ig['Director'](this,[LevelOpening,LevelRun]);

}if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0xc2c3c2){
console['log'](_0xc2c3c2);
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

},'showOverlay':function(_0x581ffb){
for(i=0x0;
i<_0x581ffb['length'];
i++){
if($('#'+_0x581ffb[i]))$('#'+_0x581ffb[i])['show']();
if(document['getElementById'](_0x581ffb[i]))document['getElementById'](_0x581ffb[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x325c29){
for(i=0x0;
i<_0x325c29['length'];
i++){
if($('#'+_0x325c29[i]))$('#'+_0x325c29[i])['hide']();
if(document['getElementById'](_0x325c29[i]))document['getElementById'](_0x325c29[i])['style']['visibility']='hidden';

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
for(var _0x48fcbb=0x0;
_0x48fcbb<this['entities']['length'];
_0x48fcbb++){
if(this['entities'][_0x48fcbb]['ignorePause']){
this['entities'][_0x48fcbb]['update']();

}
}
},'checkWhilePaused':function(){
var _0x20afbe={

};
for(var _0x2f5d91=0x0;
_0x2f5d91<this['entities']['length'];
_0x2f5d91++){
var _0x30ed64=this['entities'][_0x2f5d91];
if(_0x30ed64['ignorePause']){
if(_0x30ed64['type']==ig['Entity']['TYPE']['NONE']&&_0x30ed64['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x30ed64['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x542be0={

},_0x141611=Math['floor'](_0x30ed64['pos']['x']/this['cellSize']),_0x456dcb=Math['floor'](_0x30ed64['pos']['y']/this['cellSize']),_0x2356bb=Math['floor']((_0x30ed64['pos']['x']+_0x30ed64['size']['x'])/this['cellSize'])+0x1,_0x9520f=Math['floor']((_0x30ed64['pos']['y']+_0x30ed64['size']['y'])/this['cellSize'])+0x1;
for(var _0x3b5efd=_0x141611;
_0x3b5efd<_0x2356bb;
_0x3b5efd++){
for(var _0x2ca32d=_0x456dcb;
_0x2ca32d<_0x9520f;
_0x2ca32d++){
if(!_0x20afbe[_0x3b5efd]){
_0x20afbe[_0x3b5efd]={

};
_0x20afbe[_0x3b5efd][_0x2ca32d]=[_0x30ed64];

}else if(!_0x20afbe[_0x3b5efd][_0x2ca32d]){
_0x20afbe[_0x3b5efd][_0x2ca32d]=[_0x30ed64];

}else{
var _0x10a7d0=_0x20afbe[_0x3b5efd][_0x2ca32d];
for(var _0x2882e3=0x0;
_0x2882e3<_0x10a7d0['length'];
_0x2882e3++){
if(_0x30ed64['touches'](_0x10a7d0[_0x2882e3])&&!_0x542be0[_0x10a7d0[_0x2882e3]['id']]){
_0x542be0[_0x10a7d0[_0x2882e3]['id']]=!![];
ig['Entity']['checkPair'](_0x30ed64,_0x10a7d0[_0x2882e3]);

}
}_0x10a7d0['push'](_0x30ed64);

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
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['__']+_['$$$_']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x561d8a,_0x5a2752,_0x85ec79){
var _0x31866d=_0x561d8a['canvas'];
_0x561d8a['clearRect'](0x0,0x0,_0x5a2752,_0x85ec79);
_0x31866d['style']['display']='none';
_0x31866d['offsetHeight'];
_0x31866d['style']['display']='inherit';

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
ig['system']['context']['font']='10px\x20libelsuit';
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['fillText'](this['debugLine']-this['debug']['length']+i+':\x20'+this['debug'][i],0xa,0x32+0xa*i);

}
}
}
}
},'debugCL':function(_0x77b639){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x77b639);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x77b639);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x77b639);

}this['debugLine']++;

}console['log'](_0x77b639);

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
ig['visibilityHandler']=new ig['VisibilityHandler']();
ig['domHandler']=null;
ig['domHandler']=new ig['DomHandler']();
ig['domHandler']['forcedDeviceDetection']();
ig['domHandler']['forcedDeviceRotation']();
ig['soundHandler']=null;
ig['soundHandler']=new ig['SoundHandler']();
ig['apiHandler']=new ig['ApiHandler']();
ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x32a636=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x32a636,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x32a636,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

}ig['sizeHandler']['reorient']();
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
var _STARTDIRECTLY=!0x1;

