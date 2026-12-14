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
'Score':'Score','HighScore':'High\x20Score','MoreGames':'More\x20Games','Play':'Play','Settings':'Settings','Select':'Select','Selected':'Selected','Paused':'Paused','GameOver':'Game\x20Over','Shop':'Shop','OK':'OK','BuyItems':'Buy\x20Items','ToUnlock':'\x20points\x20to\x20unlock','ComingSoon':'Coming\x20Soon','GameOver':'GAMEOVER','LevelCompleted':'LEVEL\x20COMPLETED','Level':'LEVEL','Completed':'COMPLETED','Score':'SCORE','Best':'BEST','ComingSoonEnd':'COMING\x20SOON'
},'Tutorial':{
'POP':'Pop\x203\x20or\x20more\x20bubbles\x0aof\x20the\x20same\x20color.','SHOTCHANCE':'Don’t\x20use\x20up\x20all\x20your\x20bubbles.','SWAP-PC':'Click\x20to\x20swap\x20bubbles.','SWAP-MOBILE':'Tap\x20to\x20swap\x20bubbles.','BOM':'Use\x20Bombs\x0ato\x20destroy\x20rock\x20bubbles.','RAINBOW':'Use\x20Rainbow\x0ato\x20pop\x20clusters\x20of\x20any\x20color.','THUNDER':'Use\x20Thunder\x20to\x20clear\x20a\x20row\x20instantly.','BOMANDTHUNDER':'Use\x20Bombs\x20or\x20Thunder\x0ato\x20remove\x20Spiked\x20bubbles.','SHOOT_CHANCE_BUBBLE':'Chance\x20bubbles\x0acan\x20add\x20or\x20remove\x20your\x20bubbles.','SHIELD':'To\x20remove\x20Shields,\x0amatch\x20their\x20color\x20or\x20use\x20Stars.','QUESTION':'Question\x20bubbles\x0achange\x20color\x20after\x20popping.','CLOCK':'Clock\x20bubbles\x0achange\x20color\x20every\x203\x20turns.','GREY':'Hit\x20Glass\x20bubbles\x0ato\x20reveal\x20their\x20colors.','BLIND':'Blinding\x20bubbles\x20turn\x0anearby\x20bubbles\x20into\x20Black\x20bubbles.','CURSE':'Use\x20bombs\x0ato\x20remove\x20Cursed\x20bubbles.','SKULL':'Avoid\x20Skull\x20bubbles\x0aor\x0ait\x27s\x20game\x20over.'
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
var _0x1f3f55=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0xdcf6c1=_0x1f3f55['MobileAdInGamePreroll'],_0x21917c=_0xdcf6c1+_0x1f3f55['MobileAdInGamePreroll2'],_0x1f3f55=_0x21917c+_0x1f3f55['MobileAdInGamePreroll3'],_0x2ee028=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2ee028);
_0x2ee028<=_0xdcf6c1?this['selectedOverlayName']='MobileAdInGamePreroll':_0x2ee028<=_0x21917c?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x2ee028<=_0x1f3f55&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x54cc5a){
var _0x163a69=_0x54cc5a,_0x5f423a=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x163a69+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x163a69--;
0x0>_0x163a69&&(clearInterval(_0x5f423a),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x807f01=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0xaca169=_0x807f01['MobileAdInGameHeader'],_0x4fd9eb=_0xaca169+_0x807f01['MobileAdInGameHeader2'],_0x807f01=_0x4fd9eb+_0x807f01['MobileAdInGameHeader3'],_0xce9cae=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0xce9cae);
_0xce9cae<=_0xaca169?this['selectedOverlayName']='MobileAdInGameHeader':_0xce9cae<=_0x4fd9eb?this['selectedOverlayName']='MobileAdInGameHeader2':_0xce9cae<=_0x807f01&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x7ba81a){
var _0x509561=setInterval(function(){
_0x7ba81a--;
0x0>_0x7ba81a&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x509561));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x5fa772=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x5a383b=_0x5fa772['MobileAdInGameFooter'],_0x54770f=_0x5a383b+_0x5fa772['MobileAdInGameFooter2'],_0x5fa772=_0x54770f+_0x5fa772['MobileAdInGameFooter3'],_0x1a0fe3=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x1a0fe3);
_0x1a0fe3<=_0x5a383b?this['selectedOverlayName']='MobileAdInGameFooter':_0x1a0fe3<=_0x54770f?this['selectedOverlayName']='MobileAdInGameFooter2':_0x1a0fe3<=_0x5fa772&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x538f14){
var _0xfa6c47=setInterval(function(){
_0x538f14--;
0x0>_0x538f14&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0xfa6c47));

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
var _0x14d99e=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x2c36df=_0x14d99e['MobileAdInGameEnd'],_0x2dfa83=_0x2c36df+_0x14d99e['MobileAdInGameEnd2'],_0x14d99e=_0x2dfa83+_0x14d99e['MobileAdInGameEnd3'],_0xa84946=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0xa84946);
_0xa84946<=_0x2c36df?this['selectedOverlayName']='MobileAdInGameEnd':_0xa84946<=_0x2dfa83?this['selectedOverlayName']='MobileAdInGameEnd2':_0xa84946<=_0x14d99e&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x153f54){
var _0x3bf1fa=_0x153f54,_0x44270d=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x3bf1fa+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x3bf1fa--;
0x0>_0x3bf1fa&&(clearInterval(_0x44270d),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x283bae,_0x1ac173){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x283bae['document']?_0x1ac173(_0x283bae,!0x0):function(_0x22cb92){
if(!_0x22cb92['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x1ac173(_0x22cb92);

}:_0x1ac173(_0x283bae);

}('undefined'!=typeof window?window:this,function(_0x4bfee2,_0x3ca8e2){
function _0x4f03f6(_0x5dcabf,_0x2bb3c3){
_0x2bb3c3=_0x2bb3c3||_0x2c5431;
var _0x28190f=_0x2bb3c3['createElement']('script');
_0x28190f['text']=_0x5dcabf;
_0x2bb3c3['head']['appendChild'](_0x28190f)['parentNode']['removeChild'](_0x28190f);

}function _0x4da647(_0x45ee86){
var _0x2e583a=!!_0x45ee86&&'length'in _0x45ee86&&_0x45ee86['length'],_0x2612e7=_0xc1013a['type'](_0x45ee86);
return'function'!==_0x2612e7&&!_0xc1013a['isWindow'](_0x45ee86)&&('array'===_0x2612e7||0x0===_0x2e583a||'number'==typeof _0x2e583a&&0x0<_0x2e583a&&_0x2e583a-0x1 in _0x45ee86);

}function _0x5d2b70(_0x49dde9,_0x30f04e){
return _0x49dde9['nodeName']&&_0x49dde9['nodeName']['toLowerCase']()===_0x30f04e['toLowerCase']();

}function _0x287d90(_0xbcfee4,_0x48f5eb,_0x2ea235){
return _0xc1013a['isFunction'](_0x48f5eb)?_0xc1013a['grep'](_0xbcfee4,function(_0xa1c83e,_0x34ce55){
return!!_0x48f5eb['call'](_0xa1c83e,_0x34ce55,_0xa1c83e)!==_0x2ea235;

}):_0x48f5eb['nodeType']?_0xc1013a['grep'](_0xbcfee4,function(_0x2bd045){
return _0x2bd045===_0x48f5eb!==_0x2ea235;

}):'string'!=typeof _0x48f5eb?_0xc1013a['grep'](_0xbcfee4,function(_0xbdd05d){
return-0x1<_0x478271['call'](_0x48f5eb,_0xbdd05d)!==_0x2ea235;

}):_0x1929a8['test'](_0x48f5eb)?_0xc1013a['filter'](_0x48f5eb,_0xbcfee4,_0x2ea235):(_0x48f5eb=_0xc1013a['filter'](_0x48f5eb,_0xbcfee4),_0xc1013a['grep'](_0xbcfee4,function(_0x245368){
return-0x1<_0x478271['call'](_0x48f5eb,_0x245368)!==_0x2ea235&&0x1===_0x245368['nodeType'];

}));

}function _0x5c5cbe(_0x514ece,_0x5d8732){
for(;
(_0x514ece=_0x514ece[_0x5d8732])&&0x1!==_0x514ece['nodeType'];
);
return _0x514ece;

}function _0x428de9(_0x524aeb){
return _0x524aeb;

}function _0x1f7cbb(_0xfef6e1){
throw _0xfef6e1;

}function _0x21cd5a(_0x3ce3a1,_0x5edebf,_0x55d9a3,_0x1fce55){
var _0x112e0f;
try{
_0x3ce3a1&&_0xc1013a['isFunction'](_0x112e0f=_0x3ce3a1['promise'])?_0x112e0f['call'](_0x3ce3a1)['done'](_0x5edebf)['fail'](_0x55d9a3):_0x3ce3a1&&_0xc1013a['isFunction'](_0x112e0f=_0x3ce3a1['then'])?_0x112e0f['call'](_0x3ce3a1,_0x5edebf,_0x55d9a3):_0x5edebf['apply'](void 0x0,[_0x3ce3a1]['slice'](_0x1fce55));

}catch(_0x303a15){
_0x55d9a3['apply'](void 0x0,[_0x303a15]);

}
}function _0x53a6b4(){
_0x2c5431['removeEventListener']('DOMContentLoaded',_0x53a6b4);
_0x4bfee2['removeEventListener']('load',_0x53a6b4);
_0xc1013a['ready']();

}function _0x3c5697(){
this['expando']=_0xc1013a['expando']+_0x3c5697['uid']++;

}function _0x2bb828(_0x15a918,_0x371f2c,_0x3d518a){
var _0x2f63e6;
if(void 0x0===_0x3d518a&&0x1===_0x15a918['nodeType'])if(_0x2f63e6='data-'+_0x371f2c['replace'](_0x34421c,'-$&')['toLowerCase'](),_0x3d518a=_0x15a918['getAttribute'](_0x2f63e6),'string'==typeof _0x3d518a){
try{
_0x3d518a='true'===_0x3d518a||'false'!==_0x3d518a&&('null'===_0x3d518a?null:_0x3d518a===+_0x3d518a+''?+_0x3d518a:_0x5c3220['test'](_0x3d518a)?JSON['parse'](_0x3d518a):_0x3d518a);

}catch(_0x34c28a){

}_0x549664['set'](_0x15a918,_0x371f2c,_0x3d518a);

}else _0x3d518a=void 0x0;
return _0x3d518a;

}function _0x4c2202(_0x3b32cf,_0x36b360,_0x1540aa,_0x664248){
var _0x1720ef,_0x141b33=0x1,_0x4d9fa5=0x14,_0x16f2b5=_0x664248?function(){
return _0x664248['cur']();

}:function(){
return _0xc1013a['css'](_0x3b32cf,_0x36b360,'');

},_0x3ee78d=_0x16f2b5(),_0x3cc94f=_0x1540aa&&_0x1540aa[0x3]||(_0xc1013a['cssNumber'][_0x36b360]?'':'px'),_0x1d4160=(_0xc1013a['cssNumber'][_0x36b360]||'px'!==_0x3cc94f&&+_0x3ee78d)&&_0x5c51f4['exec'](_0xc1013a['css'](_0x3b32cf,_0x36b360));
if(_0x1d4160&&_0x1d4160[0x3]!==_0x3cc94f){
_0x3cc94f=_0x3cc94f||_0x1d4160[0x3];
_0x1540aa=_0x1540aa||[];
_0x1d4160=+_0x3ee78d||0x1;
do _0x141b33=_0x141b33||'.5',_0x1d4160/=_0x141b33,_0xc1013a['style'](_0x3b32cf,_0x36b360,_0x1d4160+_0x3cc94f);
while(_0x141b33!==(_0x141b33=_0x16f2b5()/_0x3ee78d)&&0x1!==_0x141b33&&--_0x4d9fa5);

}return _0x1540aa&&(_0x1d4160=+_0x1d4160||+_0x3ee78d||0x0,_0x1720ef=_0x1540aa[0x1]?_0x1d4160+(_0x1540aa[0x1]+0x1)*_0x1540aa[0x2]:+_0x1540aa[0x2],_0x664248&&(_0x664248['unit']=_0x3cc94f,_0x664248['start']=_0x1d4160,_0x664248['end']=_0x1720ef)),_0x1720ef;

}function _0x1ec9b2(_0x3b7a24,_0x5f3f2d){
for(var _0x2414a9,_0x43850d,_0x45f270=[],_0x326ec2=0x0,_0x4afce7=_0x3b7a24['length'];
_0x326ec2<_0x4afce7;
_0x326ec2++)if(_0x43850d=_0x3b7a24[_0x326ec2],_0x43850d['style'])if(_0x2414a9=_0x43850d['style']['display'],_0x5f3f2d){
if('none'===_0x2414a9&&(_0x45f270[_0x326ec2]=_0x3b5cd7['get'](_0x43850d,'display')||null,_0x45f270[_0x326ec2]||(_0x43850d['style']['display']='')),''===_0x43850d['style']['display']&&_0x456e4a(_0x43850d)){
_0x2414a9=_0x45f270;
var _0x239b8a=_0x326ec2,_0x5caefb,_0x78bbe2=void 0x0;
_0x5caefb=_0x43850d['ownerDocument'];
var _0x5bb7c0=_0x43850d['nodeName'];
_0x5caefb=(_0x43850d=_0x120f8b[_0x5bb7c0])?_0x43850d:(_0x78bbe2=_0x5caefb['body']['appendChild'](_0x5caefb['createElement'](_0x5bb7c0)),_0x43850d=_0xc1013a['css'](_0x78bbe2,'display'),_0x78bbe2['parentNode']['removeChild'](_0x78bbe2),'none'===_0x43850d&&(_0x43850d='block'),_0x120f8b[_0x5bb7c0]=_0x43850d,_0x43850d);
_0x2414a9[_0x239b8a]=_0x5caefb;

}
}else'none'!==_0x2414a9&&(_0x45f270[_0x326ec2]='none',_0x3b5cd7['set'](_0x43850d,'display',_0x2414a9));
for(_0x326ec2=0x0;
_0x326ec2<_0x4afce7;
_0x326ec2++)null!=_0x45f270[_0x326ec2]&&(_0x3b7a24[_0x326ec2]['style']['display']=_0x45f270[_0x326ec2]);
return _0x3b7a24;

}function _0x1c3a5f(_0x17542d,_0x1fd7e1){
var _0x125d0f;
return _0x125d0f='undefined'!=typeof _0x17542d['getElementsByTagName']?_0x17542d['getElementsByTagName'](_0x1fd7e1||'*'):'undefined'!=typeof _0x17542d['querySelectorAll']?_0x17542d['querySelectorAll'](_0x1fd7e1||'*'):[],void 0x0===_0x1fd7e1||_0x1fd7e1&&_0x5d2b70(_0x17542d,_0x1fd7e1)?_0xc1013a['merge']([_0x17542d],_0x125d0f):_0x125d0f;

}function _0x5d6c0b(_0x165eb9,_0x540520){
for(var _0xfbf076=0x0,_0x20fb6c=_0x165eb9['length'];
_0xfbf076<_0x20fb6c;
_0xfbf076++)_0x3b5cd7['set'](_0x165eb9[_0xfbf076],'globalEval',!_0x540520||_0x3b5cd7['get'](_0x540520[_0xfbf076],'globalEval'));

}function _0x507bd4(_0x595548,_0x5e744a,_0x3bca17,_0x50cfa5,_0x37780b){
for(var _0x38f23c,_0x4ccdd8,_0x136017,_0xa6e751,_0x32f111=_0x5e744a['createDocumentFragment'](),_0x85b389=[],_0x2e9733=0x0,_0x233602=_0x595548['length'];
_0x2e9733<_0x233602;
_0x2e9733++)if(_0x38f23c=_0x595548[_0x2e9733],_0x38f23c||0x0===_0x38f23c)if('object'===_0xc1013a['type'](_0x38f23c))_0xc1013a['merge'](_0x85b389,_0x38f23c['nodeType']?[_0x38f23c]:_0x38f23c);
else if(_0x52cdad['test'](_0x38f23c)){
_0x4ccdd8=_0x4ccdd8||_0x32f111['appendChild'](_0x5e744a['createElement']('div'));
_0x136017=(_0x408af7['exec'](_0x38f23c)||['',''])[0x1]['toLowerCase']();
_0x136017=_0x4cbcfc[_0x136017]||_0x4cbcfc['_default'];
_0x4ccdd8['innerHTML']=_0x136017[0x1]+_0xc1013a['htmlPrefilter'](_0x38f23c)+_0x136017[0x2];
for(_0x136017=_0x136017[0x0];
_0x136017--;
)_0x4ccdd8=_0x4ccdd8['lastChild'];
_0xc1013a['merge'](_0x85b389,_0x4ccdd8['childNodes']);
_0x4ccdd8=_0x32f111['firstChild'];
_0x4ccdd8['textContent']='';

}else _0x85b389['push'](_0x5e744a['createTextNode'](_0x38f23c));
_0x32f111['textContent']='';
for(_0x2e9733=0x0;
_0x38f23c=_0x85b389[_0x2e9733++];
)if(_0x50cfa5&&-0x1<_0xc1013a['inArray'](_0x38f23c,_0x50cfa5))_0x37780b&&_0x37780b['push'](_0x38f23c);
else if(_0xa6e751=_0xc1013a['contains'](_0x38f23c['ownerDocument'],_0x38f23c),_0x4ccdd8=_0x1c3a5f(_0x32f111['appendChild'](_0x38f23c),'script'),_0xa6e751&&_0x5d6c0b(_0x4ccdd8),_0x3bca17)for(_0x136017=0x0;
_0x38f23c=_0x4ccdd8[_0x136017++];
)_0x353a93['test'](_0x38f23c['type']||'')&&_0x3bca17['push'](_0x38f23c);
return _0x32f111;

}function _0x3c3659(){
return!0x0;

}function _0x1324a3(){
return!0x1;

}function _0x42b5a7(){
try{
return _0x2c5431['activeElement'];

}catch(_0x24345e){

}
}function _0x3d95ff(_0x3381fd,_0x4a072b,_0x42b864,_0x45fbf0,_0x4b1308,_0x303dd6){
var _0x1ca1de,_0x1cf2a9;
if('object'==typeof _0x4a072b){
'string'!=typeof _0x42b864&&(_0x45fbf0=_0x45fbf0||_0x42b864,_0x42b864=void 0x0);
for(_0x1cf2a9 in _0x4a072b)_0x3d95ff(_0x3381fd,_0x1cf2a9,_0x42b864,_0x45fbf0,_0x4a072b[_0x1cf2a9],_0x303dd6);
return _0x3381fd;

}if(null==_0x45fbf0&&null==_0x4b1308?(_0x4b1308=_0x42b864,_0x45fbf0=_0x42b864=void 0x0):null==_0x4b1308&&('string'==typeof _0x42b864?(_0x4b1308=_0x45fbf0,_0x45fbf0=void 0x0):(_0x4b1308=_0x45fbf0,_0x45fbf0=_0x42b864,_0x42b864=void 0x0)),!0x1===_0x4b1308)_0x4b1308=_0x1324a3;
else if(!_0x4b1308)return _0x3381fd;
return 0x1===_0x303dd6&&(_0x1ca1de=_0x4b1308,_0x4b1308=function(_0x126f2b){
return _0xc1013a()['off'](_0x126f2b),_0x1ca1de['apply'](this,arguments);

},_0x4b1308['guid']=_0x1ca1de['guid']||(_0x1ca1de['guid']=_0xc1013a['guid']++)),_0x3381fd['each'](function(){
_0xc1013a['event']['add'](this,_0x4a072b,_0x4b1308,_0x45fbf0,_0x42b864);

});

}function _0x5ffdc6(_0xb846a6,_0x3c3bbe){
return _0x5d2b70(_0xb846a6,'table')&&_0x5d2b70(0xb!==_0x3c3bbe['nodeType']?_0x3c3bbe:_0x3c3bbe['firstChild'],'tr')?_0xc1013a('>tbody',_0xb846a6)[0x0]||_0xb846a6:_0xb846a6;

}function _0x3667f7(_0x3ca1d6){
return _0x3ca1d6['type']=(null!==_0x3ca1d6['getAttribute']('type'))+'/'+_0x3ca1d6['type'],_0x3ca1d6;

}function _0x170ad2(_0x52fa9d){
var _0x4e2aa5=_0x3fddc4['exec'](_0x52fa9d['type']);
return _0x4e2aa5?_0x52fa9d['type']=_0x4e2aa5[0x1]:_0x52fa9d['removeAttribute']('type'),_0x52fa9d;

}function _0x4409fe(_0x3315ca,_0xd5df60){
var _0x30ac63,_0x37111c,_0x366a01,_0x2037ee,_0x540ce0,_0x1c0624;
if(0x1===_0xd5df60['nodeType']){
if(_0x3b5cd7['hasData'](_0x3315ca)&&(_0x30ac63=_0x3b5cd7['access'](_0x3315ca),_0x37111c=_0x3b5cd7['set'](_0xd5df60,_0x30ac63),_0x1c0624=_0x30ac63['events']))for(_0x366a01 in(delete _0x37111c['handle'],_0x37111c['events']={

},_0x1c0624)){
_0x30ac63=0x0;
for(_0x37111c=_0x1c0624[_0x366a01]['length'];
_0x30ac63<_0x37111c;
_0x30ac63++)_0xc1013a['event']['add'](_0xd5df60,_0x366a01,_0x1c0624[_0x366a01][_0x30ac63]);

}_0x549664['hasData'](_0x3315ca)&&(_0x2037ee=_0x549664['access'](_0x3315ca),_0x540ce0=_0xc1013a['extend']({

},_0x2037ee),_0x549664['set'](_0xd5df60,_0x540ce0));

}
}function _0xcebe6b(_0x186c87,_0x418971,_0xec4c48,_0x28e3e5){
_0x418971=_0x3ee62c['apply']([],_0x418971);
var _0x5b9108,_0x1c7e80,_0x5a583c,_0x9bef62,_0x2a8f84=0x0,_0x4f8e26=_0x186c87['length'],_0x544314=_0x4f8e26-0x1,_0x1f6e3c=_0x418971[0x0],_0x4fc9f7=_0xc1013a['isFunction'](_0x1f6e3c);
if(_0x4fc9f7||0x1<_0x4f8e26&&'string'==typeof _0x1f6e3c&&!_0xf32ebe['checkClone']&&_0x95b074['test'](_0x1f6e3c))return _0x186c87['each'](function(_0x2ba243){
var _0xba0d62=_0x186c87['eq'](_0x2ba243);
_0x4fc9f7&&(_0x418971[0x0]=_0x1f6e3c['call'](this,_0x2ba243,_0xba0d62['html']()));
_0xcebe6b(_0xba0d62,_0x418971,_0xec4c48,_0x28e3e5);

});
if(_0x4f8e26&&(_0x5b9108=_0x507bd4(_0x418971,_0x186c87[0x0]['ownerDocument'],!0x1,_0x186c87,_0x28e3e5),_0x1c7e80=_0x5b9108['firstChild'],0x1===_0x5b9108['childNodes']['length']&&(_0x5b9108=_0x1c7e80),_0x1c7e80||_0x28e3e5)){
_0x1c7e80=_0xc1013a['map'](_0x1c3a5f(_0x5b9108,'script'),_0x3667f7);
for(_0x5a583c=_0x1c7e80['length'];
_0x2a8f84<_0x4f8e26;
_0x2a8f84++)_0x9bef62=_0x5b9108,_0x2a8f84!==_0x544314&&(_0x9bef62=_0xc1013a['clone'](_0x9bef62,!0x0,!0x0),_0x5a583c&&_0xc1013a['merge'](_0x1c7e80,_0x1c3a5f(_0x9bef62,'script'))),_0xec4c48['call'](_0x186c87[_0x2a8f84],_0x9bef62,_0x2a8f84);
if(_0x5a583c){
_0x5b9108=_0x1c7e80[_0x1c7e80['length']-0x1]['ownerDocument'];
_0xc1013a['map'](_0x1c7e80,_0x170ad2);
for(_0x2a8f84=0x0;
_0x2a8f84<_0x5a583c;
_0x2a8f84++)_0x9bef62=_0x1c7e80[_0x2a8f84],_0x353a93['test'](_0x9bef62['type']||'')&&!_0x3b5cd7['access'](_0x9bef62,'globalEval')&&_0xc1013a['contains'](_0x5b9108,_0x9bef62)&&(_0x9bef62['src']?_0xc1013a['_evalUrl']&&_0xc1013a['_evalUrl'](_0x9bef62['src']):_0x4f03f6(_0x9bef62['textContent']['replace'](_0x81913d,''),_0x5b9108));

}
}return _0x186c87;

}function _0x475acb(_0x2d7cf5,_0x1f7828,_0x31b970){
for(var _0x4c29e7=_0x1f7828?_0xc1013a['filter'](_0x1f7828,_0x2d7cf5):_0x2d7cf5,_0x47390f=0x0;
null!=(_0x1f7828=_0x4c29e7[_0x47390f]);
_0x47390f++)_0x31b970||0x1!==_0x1f7828['nodeType']||_0xc1013a['cleanData'](_0x1c3a5f(_0x1f7828)),_0x1f7828['parentNode']&&(_0x31b970&&_0xc1013a['contains'](_0x1f7828['ownerDocument'],_0x1f7828)&&_0x5d6c0b(_0x1c3a5f(_0x1f7828,'script')),_0x1f7828['parentNode']['removeChild'](_0x1f7828));
return _0x2d7cf5;

}function _0x35bcf4(_0xc9abae,_0xab3157,_0x262063){
var _0x2bd44d,_0x365f84,_0x2e4c4e,_0x274300,_0x1e9abd=_0xc9abae['style'];
return _0x262063=_0x262063||_0x2612d1(_0xc9abae),_0x262063&&(_0x274300=_0x262063['getPropertyValue'](_0xab3157)||_0x262063[_0xab3157],''!==_0x274300||_0xc1013a['contains'](_0xc9abae['ownerDocument'],_0xc9abae)||(_0x274300=_0xc1013a['style'](_0xc9abae,_0xab3157)),!_0xf32ebe['pixelMarginRight']()&&_0x324a35['test'](_0x274300)&&_0x46a432['test'](_0xab3157)&&(_0x2bd44d=_0x1e9abd['width'],_0x365f84=_0x1e9abd['minWidth'],_0x2e4c4e=_0x1e9abd['maxWidth'],_0x1e9abd['minWidth']=_0x1e9abd['maxWidth']=_0x1e9abd['width']=_0x274300,_0x274300=_0x262063['width'],_0x1e9abd['width']=_0x2bd44d,_0x1e9abd['minWidth']=_0x365f84,_0x1e9abd['maxWidth']=_0x2e4c4e)),void 0x0!==_0x274300?_0x274300+'':_0x274300;

}function _0x4905bd(_0x589a79,_0x2dfa9c){
return{
'get':function(){
return _0x589a79()?void delete this['get']:(this['get']=_0x2dfa9c)['apply'](this,arguments);

}
};

}function _0x25eded(_0x4ea7b9){
var _0x9abbfa=_0xc1013a['cssProps'][_0x4ea7b9];
if(!_0x9abbfa){
var _0x9abbfa=_0xc1013a['cssProps'],_0x50bde1;
_0x27c5bf:if(_0x50bde1=_0x4ea7b9,!(_0x50bde1 in _0x56ac6a)){
for(var _0xd718c3=_0x50bde1[0x0]['toUpperCase']()+_0x50bde1['slice'](0x1),_0x2dd418=_0x33f78a['length'];
_0x2dd418--;
)if(_0x50bde1=_0x33f78a[_0x2dd418]+_0xd718c3,_0x50bde1 in _0x56ac6a)break _0x27c5bf;
_0x50bde1=void 0x0;

}_0x9abbfa=_0x9abbfa[_0x4ea7b9]=_0x50bde1||_0x4ea7b9;

}return _0x9abbfa;

}function _0xe20b48(_0x3c6e73,_0x5518c7,_0x5f3d7d){
return(_0x3c6e73=_0x5c51f4['exec'](_0x5518c7))?Math['max'](0x0,_0x3c6e73[0x2]-(_0x5f3d7d||0x0))+(_0x3c6e73[0x3]||'px'):_0x5518c7;

}function _0x196226(_0x3979e2,_0x56fd8e,_0x38d76e,_0x44264a,_0x5b5ba7){
var _0x491155=0x0;
for(_0x56fd8e=_0x38d76e===(_0x44264a?'border':'content')?0x4:'width'===_0x56fd8e?0x1:0x0;
0x4>_0x56fd8e;
_0x56fd8e+=0x2)'margin'===_0x38d76e&&(_0x491155+=_0xc1013a['css'](_0x3979e2,_0x38d76e+_0x15b2fa[_0x56fd8e],!0x0,_0x5b5ba7)),_0x44264a?('content'===_0x38d76e&&(_0x491155-=_0xc1013a['css'](_0x3979e2,'padding'+_0x15b2fa[_0x56fd8e],!0x0,_0x5b5ba7)),'margin'!==_0x38d76e&&(_0x491155-=_0xc1013a['css'](_0x3979e2,'border'+_0x15b2fa[_0x56fd8e]+'Width',!0x0,_0x5b5ba7))):(_0x491155+=_0xc1013a['css'](_0x3979e2,'padding'+_0x15b2fa[_0x56fd8e],!0x0,_0x5b5ba7),'padding'!==_0x38d76e&&(_0x491155+=_0xc1013a['css'](_0x3979e2,'border'+_0x15b2fa[_0x56fd8e]+'Width',!0x0,_0x5b5ba7)));
return _0x491155;

}function _0xe15b60(_0x1104b6,_0x1259a0,_0x6df0f7){
var _0x5445d9,_0x16e6b1=_0x2612d1(_0x1104b6),_0x529857=_0x35bcf4(_0x1104b6,_0x1259a0,_0x16e6b1),_0x2581f9='border-box'===_0xc1013a['css'](_0x1104b6,'boxSizing',!0x1,_0x16e6b1);
return _0x324a35['test'](_0x529857)?_0x529857:(_0x5445d9=_0x2581f9&&(_0xf32ebe['boxSizingReliable']()||_0x529857===_0x1104b6['style'][_0x1259a0]),'auto'===_0x529857&&(_0x529857=_0x1104b6['offset'+_0x1259a0[0x0]['toUpperCase']()+_0x1259a0['slice'](0x1)]),_0x529857=parseFloat(_0x529857)||0x0,_0x529857+_0x196226(_0x1104b6,_0x1259a0,_0x6df0f7||(_0x2581f9?'border':'content'),_0x5445d9,_0x16e6b1)+'px');

}function _0x67b32d(_0x13df2d,_0x172156,_0xa05e97,_0x1d15a2,_0x306c93){
return new _0x67b32d['prototype']['init'](_0x13df2d,_0x172156,_0xa05e97,_0x1d15a2,_0x306c93);

}function _0x31dcc5(){
_0x4b5aed&&(!0x1===_0x2c5431['hidden']&&_0x4bfee2['requestAnimationFrame']?_0x4bfee2['requestAnimationFrame'](_0x31dcc5):_0x4bfee2['setTimeout'](_0x31dcc5,_0xc1013a['fx']['interval']),_0xc1013a['fx']['tick']());

}function _0x3e427e(){
return _0x4bfee2['setTimeout'](function(){
_0x404bc6=void 0x0;

}),_0x404bc6=_0xc1013a['now']();

}function _0x5793d8(_0x160129,_0x16120e){
var _0x3279e8,_0x4c92c8=0x0,_0x304be5={
'height':_0x160129
};
for(_0x16120e=_0x16120e?0x1:0x0;
0x4>_0x4c92c8;
_0x4c92c8+=0x2-_0x16120e)_0x3279e8=_0x15b2fa[_0x4c92c8],_0x304be5['margin'+_0x3279e8]=_0x304be5['padding'+_0x3279e8]=_0x160129;
return _0x16120e&&(_0x304be5['opacity']=_0x304be5['width']=_0x160129),_0x304be5;

}function _0x1ac9e8(_0x312eea,_0x5eb432,_0x1dcbba){
for(var _0x44786a,_0x499224=(_0xe4693b['tweeners'][_0x5eb432]||[])['concat'](_0xe4693b['tweeners']['*']),_0x19c158=0x0,_0x1c6544=_0x499224['length'];
_0x19c158<_0x1c6544;
_0x19c158++)if(_0x44786a=_0x499224[_0x19c158]['call'](_0x1dcbba,_0x5eb432,_0x312eea))return _0x44786a;

}function _0xe4693b(_0xaa72ef,_0x328567,_0x3ab600){
var _0xaad078,_0xe93653,_0x47683a=0x0,_0x449b40=_0xe4693b['prefilters']['length'],_0x1e769e=_0xc1013a['Deferred']()['always'](function(){
delete _0x4dc28f['elem'];

}),_0x4dc28f=function(){
if(_0xe93653)return!0x1;
for(var _0x1f3376=_0x404bc6||_0x3e427e(),_0x1f3376=Math['max'](0x0,_0x2704f6['startTime']+_0x2704f6['duration']-_0x1f3376),_0x3d6651=0x1-(_0x1f3376/_0x2704f6['duration']||0x0),_0x24545c=0x0,_0x38d86d=_0x2704f6['tweens']['length'];
_0x24545c<_0x38d86d;
_0x24545c++)_0x2704f6['tweens'][_0x24545c]['run'](_0x3d6651);
return _0x1e769e['notifyWith'](_0xaa72ef,[_0x2704f6,_0x3d6651,_0x1f3376]),0x1>_0x3d6651&&_0x38d86d?_0x1f3376:(_0x38d86d||_0x1e769e['notifyWith'](_0xaa72ef,[_0x2704f6,0x1,0x0]),_0x1e769e['resolveWith'](_0xaa72ef,[_0x2704f6]),!0x1);

},_0x2704f6=_0x1e769e['promise']({
'elem':_0xaa72ef,'props':_0xc1013a['extend']({

},_0x328567),'opts':_0xc1013a['extend'](!0x0,{
'specialEasing':{

},'easing':_0xc1013a['easing']['_default']
},_0x3ab600),'originalProperties':_0x328567,'originalOptions':_0x3ab600,'startTime':_0x404bc6||_0x3e427e(),'duration':_0x3ab600['duration'],'tweens':[],'createTween':function(_0x4301d4,_0x121ce3){
var _0x1d67e8=_0xc1013a['Tween'](_0xaa72ef,_0x2704f6['opts'],_0x4301d4,_0x121ce3,_0x2704f6['opts']['specialEasing'][_0x4301d4]||_0x2704f6['opts']['easing']);
return _0x2704f6['tweens']['push'](_0x1d67e8),_0x1d67e8;

},'stop':function(_0xe45bd9){
var _0x205f53=0x0,_0x3b0152=_0xe45bd9?_0x2704f6['tweens']['length']:0x0;
if(_0xe93653)return this;
for(_0xe93653=!0x0;
_0x205f53<_0x3b0152;
_0x205f53++)_0x2704f6['tweens'][_0x205f53]['run'](0x1);
return _0xe45bd9?(_0x1e769e['notifyWith'](_0xaa72ef,[_0x2704f6,0x1,0x0]),_0x1e769e['resolveWith'](_0xaa72ef,[_0x2704f6,_0xe45bd9])):_0x1e769e['rejectWith'](_0xaa72ef,[_0x2704f6,_0xe45bd9]),this;

}
});
_0x328567=_0x2704f6['props'];
_0x3ab600=_0x2704f6['opts']['specialEasing'];
var _0x278734,_0x55ef50,_0x4e0298,_0x26691c;
for(_0xaad078 in _0x328567)if(_0x278734=_0xc1013a['camelCase'](_0xaad078),_0x55ef50=_0x3ab600[_0x278734],_0x4e0298=_0x328567[_0xaad078],Array['isArray'](_0x4e0298)&&(_0x55ef50=_0x4e0298[0x1],_0x4e0298=_0x328567[_0xaad078]=_0x4e0298[0x0]),_0xaad078!==_0x278734&&(_0x328567[_0x278734]=_0x4e0298,delete _0x328567[_0xaad078]),_0x26691c=_0xc1013a['cssHooks'][_0x278734],_0x26691c&&'expand'in _0x26691c)for(_0xaad078 in(_0x4e0298=_0x26691c['expand'](_0x4e0298),delete _0x328567[_0x278734],_0x4e0298))_0xaad078 in _0x328567||(_0x328567[_0xaad078]=_0x4e0298[_0xaad078],_0x3ab600[_0xaad078]=_0x55ef50);
else _0x3ab600[_0x278734]=_0x55ef50;
for(;
_0x47683a<_0x449b40;
_0x47683a++)if(_0xaad078=_0xe4693b['prefilters'][_0x47683a]['call'](_0x2704f6,_0xaa72ef,_0x328567,_0x2704f6['opts']))return _0xc1013a['isFunction'](_0xaad078['stop'])&&(_0xc1013a['_queueHooks'](_0x2704f6['elem'],_0x2704f6['opts']['queue'])['stop']=_0xc1013a['proxy'](_0xaad078['stop'],_0xaad078)),_0xaad078;
return _0xc1013a['map'](_0x328567,_0x1ac9e8,_0x2704f6),_0xc1013a['isFunction'](_0x2704f6['opts']['start'])&&_0x2704f6['opts']['start']['call'](_0xaa72ef,_0x2704f6),_0x2704f6['progress'](_0x2704f6['opts']['progress'])['done'](_0x2704f6['opts']['done'],_0x2704f6['opts']['complete'])['fail'](_0x2704f6['opts']['fail'])['always'](_0x2704f6['opts']['always']),_0xc1013a['fx']['timer'](_0xc1013a['extend'](_0x4dc28f,{
'elem':_0xaa72ef,'anim':_0x2704f6,'queue':_0x2704f6['opts']['queue']
})),_0x2704f6;

}function _0x6a57c5(_0x1f7ad6){
return(_0x1f7ad6['match'](_0x1a74ff)||[])['join']('\x20');

}function _0x24d804(_0x46438e){
return _0x46438e['getAttribute']&&_0x46438e['getAttribute']('class')||'';

}function _0x19dd5b(_0x1f1d01,_0x14e838,_0x357ae1,_0x3e64e3){
var _0x2fe98a;
if(Array['isArray'](_0x14e838))_0xc1013a['each'](_0x14e838,function(_0x4b6711,_0x27b326){
_0x357ae1||_0x3517fc['test'](_0x1f1d01)?_0x3e64e3(_0x1f1d01,_0x27b326):_0x19dd5b(_0x1f1d01+'['+('object'==typeof _0x27b326&&null!=_0x27b326?_0x4b6711:'')+']',_0x27b326,_0x357ae1,_0x3e64e3);

});
else if(_0x357ae1||'object'!==_0xc1013a['type'](_0x14e838))_0x3e64e3(_0x1f1d01,_0x14e838);
else for(_0x2fe98a in _0x14e838)_0x19dd5b(_0x1f1d01+'['+_0x2fe98a+']',_0x14e838[_0x2fe98a],_0x357ae1,_0x3e64e3);

}function _0x34bc51(_0x5a56c0){
return function(_0x133c66,_0x54dc06){
'string'!=typeof _0x133c66&&(_0x54dc06=_0x133c66,_0x133c66='*');
var _0x3fe5c6,_0x3bdb59=0x0,_0x23baee=_0x133c66['toLowerCase']()['match'](_0x1a74ff)||[];
if(_0xc1013a['isFunction'](_0x54dc06))for(;
_0x3fe5c6=_0x23baee[_0x3bdb59++];
)'+'===_0x3fe5c6[0x0]?(_0x3fe5c6=_0x3fe5c6['slice'](0x1)||'*',(_0x5a56c0[_0x3fe5c6]=_0x5a56c0[_0x3fe5c6]||[])['unshift'](_0x54dc06)):(_0x5a56c0[_0x3fe5c6]=_0x5a56c0[_0x3fe5c6]||[])['push'](_0x54dc06);

};

}function _0x922af2(_0x48de1a,_0x21ce45,_0x566534,_0x18f2a0){
function _0x294bde(_0x1d7b6a){
var _0x61dd9d;
return _0x477c20[_0x1d7b6a]=!0x0,_0xc1013a['each'](_0x48de1a[_0x1d7b6a]||[],function(_0xa713d5,_0x5769a9){
var _0xfaa84c=_0x5769a9(_0x21ce45,_0x566534,_0x18f2a0);
return'string'!=typeof _0xfaa84c||_0x70229f||_0x477c20[_0xfaa84c]?_0x70229f?!(_0x61dd9d=_0xfaa84c):void 0x0:(_0x21ce45['dataTypes']['unshift'](_0xfaa84c),_0x294bde(_0xfaa84c),!0x1);

}),_0x61dd9d;

}var _0x477c20={

},_0x70229f=_0x48de1a===_0x391a1e;
return _0x294bde(_0x21ce45['dataTypes'][0x0])||!_0x477c20['*']&&_0x294bde('*');

}function _0x40bfa5(_0x2fb37,_0x4a9a91){
var _0x1dbf1f,_0xc1d59b,_0x439fed=_0xc1013a['ajaxSettings']['flatOptions']||{

};
for(_0x1dbf1f in _0x4a9a91)void 0x0!==_0x4a9a91[_0x1dbf1f]&&((_0x439fed[_0x1dbf1f]?_0x2fb37:_0xc1d59b||(_0xc1d59b={

}))[_0x1dbf1f]=_0x4a9a91[_0x1dbf1f]);
return _0xc1d59b&&_0xc1013a['extend'](!0x0,_0x2fb37,_0xc1d59b),_0x2fb37;

}var _0x130abf=[],_0x2c5431=_0x4bfee2['document'],_0x5d3a07=Object['getPrototypeOf'],_0x52ce2c=_0x130abf['slice'],_0x3ee62c=_0x130abf['concat'],_0x422939=_0x130abf['push'],_0x478271=_0x130abf['indexOf'],_0x1b1136={

},_0x4041ac=_0x1b1136['toString'],_0xde701f=_0x1b1136['hasOwnProperty'],_0x353c3c=_0xde701f['toString'],_0x1d31a8=_0x353c3c['call'](Object),_0xf32ebe={

},_0xc1013a=function(_0x158e42,_0x4ac048){
return new _0xc1013a['fn']['init'](_0x158e42,_0x4ac048);

},_0x18cd17=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x524a0a=/^-ms-/,_0x574269=/-([a-z])/g,_0x503440=function(_0x2f29e7,_0x4e330b){
return _0x4e330b['toUpperCase']();

};
_0xc1013a['fn']=_0xc1013a['prototype']={
'jquery':'3.2.1','constructor':_0xc1013a,'length':0x0,'toArray':function(){
return _0x52ce2c['call'](this);

},'get':function(_0x2bec1b){
return null==_0x2bec1b?_0x52ce2c['call'](this):0x0>_0x2bec1b?this[_0x2bec1b+this['length']]:this[_0x2bec1b];

},'pushStack':function(_0x2d283a){
_0x2d283a=_0xc1013a['merge'](this['constructor'](),_0x2d283a);
return _0x2d283a['prevObject']=this,_0x2d283a;

},'each':function(_0x4996f2){
return _0xc1013a['each'](this,_0x4996f2);

},'map':function(_0x12f358){
return this['pushStack'](_0xc1013a['map'](this,function(_0x258374,_0x1ca0fc){
return _0x12f358['call'](_0x258374,_0x1ca0fc,_0x258374);

}));

},'slice':function(){
return this['pushStack'](_0x52ce2c['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x47e130){
var _0x3a5406=this['length'];
_0x47e130=+_0x47e130+(0x0>_0x47e130?_0x3a5406:0x0);
return this['pushStack'](0x0<=_0x47e130&&_0x47e130<_0x3a5406?[this[_0x47e130]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x422939,'sort':_0x130abf['sort'],'splice':_0x130abf['splice']
};
_0xc1013a['extend']=_0xc1013a['fn']['extend']=function(){
var _0x5751ab,_0x22df36,_0x22938e,_0x326bce,_0x204aae,_0x815e0c,_0x46be91=arguments[0x0]||{

},_0x4f96fd=0x1,_0x486508=arguments['length'],_0x585d81=!0x1;
'boolean'==typeof _0x46be91&&(_0x585d81=_0x46be91,_0x46be91=arguments[_0x4f96fd]||{

},_0x4f96fd++);
'object'==typeof _0x46be91||_0xc1013a['isFunction'](_0x46be91)||(_0x46be91={

});
for(_0x4f96fd===_0x486508&&(_0x46be91=this,_0x4f96fd--);
_0x4f96fd<_0x486508;
_0x4f96fd++)if(null!=(_0x5751ab=arguments[_0x4f96fd]))for(_0x22df36 in _0x5751ab)_0x22938e=_0x46be91[_0x22df36],_0x326bce=_0x5751ab[_0x22df36],_0x46be91!==_0x326bce&&(_0x585d81&&_0x326bce&&(_0xc1013a['isPlainObject'](_0x326bce)||(_0x204aae=Array['isArray'](_0x326bce)))?(_0x204aae?(_0x204aae=!0x1,_0x815e0c=_0x22938e&&Array['isArray'](_0x22938e)?_0x22938e:[]):_0x815e0c=_0x22938e&&_0xc1013a['isPlainObject'](_0x22938e)?_0x22938e:{

},_0x46be91[_0x22df36]=_0xc1013a['extend'](_0x585d81,_0x815e0c,_0x326bce)):void 0x0!==_0x326bce&&(_0x46be91[_0x22df36]=_0x326bce));
return _0x46be91;

};
_0xc1013a['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x23d3f7){
throw Error(_0x23d3f7);

},'noop':function(){

},'isFunction':function(_0x7829cd){
return'function'===_0xc1013a['type'](_0x7829cd);

},'isWindow':function(_0x351a3f){
return null!=_0x351a3f&&_0x351a3f===_0x351a3f['window'];

},'isNumeric':function(_0x45f9e1){
var _0x30e682=_0xc1013a['type'](_0x45f9e1);
return('number'===_0x30e682||'string'===_0x30e682)&&!isNaN(_0x45f9e1-parseFloat(_0x45f9e1));

},'isPlainObject':function(_0x445c3f){
var _0x2c9e89,_0x595dd6;
return!(!_0x445c3f||'[object\x20Object]'!==_0x4041ac['call'](_0x445c3f))&&(!(_0x2c9e89=_0x5d3a07(_0x445c3f))||(_0x595dd6=_0xde701f['call'](_0x2c9e89,'constructor')&&_0x2c9e89['constructor'],'function'==typeof _0x595dd6&&_0x353c3c['call'](_0x595dd6)===_0x1d31a8));

},'isEmptyObject':function(_0x251d34){
for(var _0x36983e in _0x251d34)return!0x1;
return!0x0;

},'type':function(_0x39f8b9){
return null==_0x39f8b9?_0x39f8b9+'':'object'==typeof _0x39f8b9||'function'==typeof _0x39f8b9?_0x1b1136[_0x4041ac['call'](_0x39f8b9)]||'object':typeof _0x39f8b9;

},'globalEval':function(_0x44c59a){
_0x4f03f6(_0x44c59a);

},'camelCase':function(_0x52574f){
return _0x52574f['replace'](_0x524a0a,'ms-')['replace'](_0x574269,_0x503440);

},'each':function(_0x42a6f8,_0x976653){
var _0x5546f1,_0xf36f0=0x0;
if(_0x4da647(_0x42a6f8))for(_0x5546f1=_0x42a6f8['length'];
_0xf36f0<_0x5546f1&&!0x1!==_0x976653['call'](_0x42a6f8[_0xf36f0],_0xf36f0,_0x42a6f8[_0xf36f0]);
_0xf36f0++);
else for(_0xf36f0 in _0x42a6f8)if(!0x1===_0x976653['call'](_0x42a6f8[_0xf36f0],_0xf36f0,_0x42a6f8[_0xf36f0]))break;
return _0x42a6f8;

},'trim':function(_0x3d261b){
return null==_0x3d261b?'':(_0x3d261b+'')['replace'](_0x18cd17,'');

},'makeArray':function(_0x5df87f,_0x178216){
var _0x516717=_0x178216||[];
return null!=_0x5df87f&&(_0x4da647(Object(_0x5df87f))?_0xc1013a['merge'](_0x516717,'string'==typeof _0x5df87f?[_0x5df87f]:_0x5df87f):_0x422939['call'](_0x516717,_0x5df87f)),_0x516717;

},'inArray':function(_0x55a4ac,_0x5b98ab,_0x27a895){
return null==_0x5b98ab?-0x1:_0x478271['call'](_0x5b98ab,_0x55a4ac,_0x27a895);

},'merge':function(_0x36b73f,_0x1a0e3c){
for(var _0x15b51b=+_0x1a0e3c['length'],_0x185424=0x0,_0xc20654=_0x36b73f['length'];
_0x185424<_0x15b51b;
_0x185424++)_0x36b73f[_0xc20654++]=_0x1a0e3c[_0x185424];
return _0x36b73f['length']=_0xc20654,_0x36b73f;

},'grep':function(_0x33ab90,_0xe5789a,_0x55c6a9){
for(var _0xe5c965=[],_0x9df5b4=0x0,_0x58762c=_0x33ab90['length'],_0x1439d4=!_0x55c6a9;
_0x9df5b4<_0x58762c;
_0x9df5b4++)_0x55c6a9=!_0xe5789a(_0x33ab90[_0x9df5b4],_0x9df5b4),_0x55c6a9!==_0x1439d4&&_0xe5c965['push'](_0x33ab90[_0x9df5b4]);
return _0xe5c965;

},'map':function(_0x2b8bf9,_0x2ad0bd,_0x387afc){
var _0x2d7294,_0x675b64,_0x2e0a8c=0x0,_0x3a94a4=[];
if(_0x4da647(_0x2b8bf9))for(_0x2d7294=_0x2b8bf9['length'];
_0x2e0a8c<_0x2d7294;
_0x2e0a8c++)_0x675b64=_0x2ad0bd(_0x2b8bf9[_0x2e0a8c],_0x2e0a8c,_0x387afc),null!=_0x675b64&&_0x3a94a4['push'](_0x675b64);
else for(_0x2e0a8c in _0x2b8bf9)_0x675b64=_0x2ad0bd(_0x2b8bf9[_0x2e0a8c],_0x2e0a8c,_0x387afc),null!=_0x675b64&&_0x3a94a4['push'](_0x675b64);
return _0x3ee62c['apply']([],_0x3a94a4);

},'guid':0x1,'proxy':function(_0x3db6b6,_0x5b09bb){
var _0x49dbf1,_0x128c60,_0x507a70;
if('string'==typeof _0x5b09bb&&(_0x49dbf1=_0x3db6b6[_0x5b09bb],_0x5b09bb=_0x3db6b6,_0x3db6b6=_0x49dbf1),_0xc1013a['isFunction'](_0x3db6b6))return _0x128c60=_0x52ce2c['call'](arguments,0x2),_0x507a70=function(){
return _0x3db6b6['apply'](_0x5b09bb||this,_0x128c60['concat'](_0x52ce2c['call'](arguments)));

},_0x507a70['guid']=_0x3db6b6['guid']=_0x3db6b6['guid']||_0xc1013a['guid']++,_0x507a70;

},'now':Date['now'],'support':_0xf32ebe
});
'function'==typeof Symbol&&(_0xc1013a['fn'][Symbol['iterator']]=_0x130abf[Symbol['iterator']]);
_0xc1013a['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x5bc471,_0xbd59cd){
_0x1b1136['[object\x20'+_0xbd59cd+']']=_0xbd59cd['toLowerCase']();

});
var _0x48cf3f,_0x424df0=_0x4bfee2,_0x411843=function(_0x3e8368,_0x1c87f0,_0x6dddba,_0xba37a2){
var _0x21ba7e,_0xe1db4c,_0x43af0d,_0x57d8f7,_0x1490b7,_0x2a2d54=_0x1c87f0&&_0x1c87f0['ownerDocument'],_0x20ddf9=_0x1c87f0?_0x1c87f0['nodeType']:0x9;
if(_0x6dddba=_0x6dddba||[],'string'!=typeof _0x3e8368||!_0x3e8368||0x1!==_0x20ddf9&&0x9!==_0x20ddf9&&0xb!==_0x20ddf9)return _0x6dddba;
if(!_0xba37a2&&((_0x1c87f0?_0x1c87f0['ownerDocument']||_0x1c87f0:_0x5d52b3)!==_0x54eef7&&_0x5484e9(_0x1c87f0),_0x1c87f0=_0x1c87f0||_0x54eef7,_0x338839)){
if(0xb!==_0x20ddf9&&(_0x57d8f7=_0x2497e4['exec'](_0x3e8368)))if(_0x21ba7e=_0x57d8f7[0x1])if(0x9===_0x20ddf9){
if(!(_0xe1db4c=_0x1c87f0['getElementById'](_0x21ba7e)))return _0x6dddba;
if(_0xe1db4c['id']===_0x21ba7e)return _0x6dddba['push'](_0xe1db4c),_0x6dddba;

}else{
if(_0x2a2d54&&(_0xe1db4c=_0x2a2d54['getElementById'](_0x21ba7e))&&_0x1468fc(_0x1c87f0,_0xe1db4c)&&_0xe1db4c['id']===_0x21ba7e)return _0x6dddba['push'](_0xe1db4c),_0x6dddba;

}else{
if(_0x57d8f7[0x2])return _0x578d0b['apply'](_0x6dddba,_0x1c87f0['getElementsByTagName'](_0x3e8368)),_0x6dddba;
if((_0x21ba7e=_0x57d8f7[0x3])&&_0x344561['getElementsByClassName']&&_0x1c87f0['getElementsByClassName'])return _0x578d0b['apply'](_0x6dddba,_0x1c87f0['getElementsByClassName'](_0x21ba7e)),_0x6dddba;

}if(_0x344561['qsa']&&!_0x1d2734[_0x3e8368+'\x20']&&(!_0x3d630c||!_0x3d630c['test'](_0x3e8368))){
if(0x1!==_0x20ddf9)_0x2a2d54=_0x1c87f0,_0x1490b7=_0x3e8368;
else if('object'!==_0x1c87f0['nodeName']['toLowerCase']()){
(_0x43af0d=_0x1c87f0['getAttribute']('id'))?_0x43af0d=_0x43af0d['replace'](_0xe1f0ca,_0x3ff3b6):_0x1c87f0['setAttribute']('id',_0x43af0d=_0xc624a4);
_0xe1db4c=_0x459394(_0x3e8368);
for(_0x21ba7e=_0xe1db4c['length'];
_0x21ba7e--;
)_0xe1db4c[_0x21ba7e]='#'+_0x43af0d+'\x20'+_0x217c0a(_0xe1db4c[_0x21ba7e]);
_0x1490b7=_0xe1db4c['join'](',');
_0x2a2d54=_0x11423d['test'](_0x3e8368)&&_0x6d0d3b(_0x1c87f0['parentNode'])||_0x1c87f0;

}if(_0x1490b7)try{
return _0x578d0b['apply'](_0x6dddba,_0x2a2d54['querySelectorAll'](_0x1490b7)),_0x6dddba;

}catch(_0x2d80a4){

}finally{
_0x43af0d===_0xc624a4&&_0x1c87f0['removeAttribute']('id');

}
}
}return _0x19ee3c(_0x3e8368['replace'](_0x4271e5,'$1'),_0x1c87f0,_0x6dddba,_0xba37a2);

},_0x4751ca=function(){
function _0x531ad8(_0x340ca5,_0xb732a4){
return _0x795f03['push'](_0x340ca5+'\x20')>_0xdfa166['cacheLength']&&delete _0x531ad8[_0x795f03['shift']()],_0x531ad8[_0x340ca5+'\x20']=_0xb732a4;

}var _0x795f03=[];
return _0x531ad8;

},_0x586df4=function(_0x231cf3){
return _0x231cf3[_0xc624a4]=!0x0,_0x231cf3;

},_0x54a1dd=function(_0x56d346){
var _0x27f361=_0x54eef7['createElement']('fieldset');
try{
return!!_0x56d346(_0x27f361);

}catch(_0x393405){
return!0x1;

}finally{
_0x27f361['parentNode']&&_0x27f361['parentNode']['removeChild'](_0x27f361);

}
},_0x242a27=function(_0x591b0b,_0x4da407){
for(var _0x47b4a5=_0x591b0b['split']('|'),_0x110caa=_0x47b4a5['length'];
_0x110caa--;
)_0xdfa166['attrHandle'][_0x47b4a5[_0x110caa]]=_0x4da407;

},_0x3c7c2a=function(_0x1bbc83,_0x39b27e){
var _0x3c0135=_0x39b27e&&_0x1bbc83,_0x53d33b=_0x3c0135&&0x1===_0x1bbc83['nodeType']&&0x1===_0x39b27e['nodeType']&&_0x1bbc83['sourceIndex']-_0x39b27e['sourceIndex'];
if(_0x53d33b)return _0x53d33b;
if(_0x3c0135)for(;
_0x3c0135=_0x3c0135['nextSibling'];
)if(_0x3c0135===_0x39b27e)return-0x1;
return _0x1bbc83?0x1:-0x1;

},_0x202d67=function(_0x3dec00){
return function(_0x482393){
return'input'===_0x482393['nodeName']['toLowerCase']()&&_0x482393['type']===_0x3dec00;

};

},_0x3fb69b=function(_0x4ac756){
return function(_0x3fa9b5){
var _0x552065=_0x3fa9b5['nodeName']['toLowerCase']();
return('input'===_0x552065||'button'===_0x552065)&&_0x3fa9b5['type']===_0x4ac756;

};

},_0x5e9ddc=function(_0x253509){
return function(_0x133cc0){
return'form'in _0x133cc0?_0x133cc0['parentNode']&&!0x1===_0x133cc0['disabled']?'label'in _0x133cc0?'label'in _0x133cc0['parentNode']?_0x133cc0['parentNode']['disabled']===_0x253509:_0x133cc0['disabled']===_0x253509:_0x133cc0['isDisabled']===_0x253509||_0x133cc0['isDisabled']!==!_0x253509&&_0x3549a7(_0x133cc0)===_0x253509:_0x133cc0['disabled']===_0x253509:'label'in _0x133cc0&&_0x133cc0['disabled']===_0x253509;

};

},_0x336685=function(_0x1f25e0){
return _0x586df4(function(_0x26e407){
return _0x26e407=+_0x26e407,_0x586df4(function(_0x1ba1ce,_0x425bed){
for(var _0x1a619e,_0x5864e7=_0x1f25e0([],_0x1ba1ce['length'],_0x26e407),_0x37b7b2=_0x5864e7['length'];
_0x37b7b2--;
)_0x1ba1ce[_0x1a619e=_0x5864e7[_0x37b7b2]]&&(_0x1ba1ce[_0x1a619e]=!(_0x425bed[_0x1a619e]=_0x1ba1ce[_0x1a619e]));

});

});

},_0x6d0d3b=function(_0x171042){
return _0x171042&&'undefined'!=typeof _0x171042['getElementsByTagName']&&_0x171042;

},_0x2b0c46=function(){

},_0x217c0a=function(_0x445019){
for(var _0x183e33=0x0,_0x1cef53=_0x445019['length'],_0x545541='';
_0x183e33<_0x1cef53;
_0x183e33++)_0x545541+=_0x445019[_0x183e33]['value'];
return _0x545541;

},_0x38beb8=function(_0x45f566,_0x16fb69,_0x2ffb1c){
var _0x12a8c3=_0x16fb69['dir'],_0x16da29=_0x16fb69['next'],_0x32ee6c=_0x16da29||_0x12a8c3,_0x28f79d=_0x2ffb1c&&'parentNode'===_0x32ee6c,_0x51bf54=_0x244570++;
return _0x16fb69['first']?function(_0x1be589,_0x8f0a41,_0x13e3d3){
for(;
_0x1be589=_0x1be589[_0x12a8c3];
)if(0x1===_0x1be589['nodeType']||_0x28f79d)return _0x45f566(_0x1be589,_0x8f0a41,_0x13e3d3);
return!0x1;

}:function(_0x1047c4,_0x2ade07,_0x959264){
var _0x284b49,_0x3a28f,_0x43cde3,_0x57c75b=[_0x5beacc,_0x51bf54];
if(_0x959264)for(;
_0x1047c4=_0x1047c4[_0x12a8c3];
){
if((0x1===_0x1047c4['nodeType']||_0x28f79d)&&_0x45f566(_0x1047c4,_0x2ade07,_0x959264))return!0x0;

}else for(;
_0x1047c4=_0x1047c4[_0x12a8c3];
)if(0x1===_0x1047c4['nodeType']||_0x28f79d)if(_0x43cde3=_0x1047c4[_0xc624a4]||(_0x1047c4[_0xc624a4]={

}),_0x3a28f=_0x43cde3[_0x1047c4['uniqueID']]||(_0x43cde3[_0x1047c4['uniqueID']]={

}),_0x16da29&&_0x16da29===_0x1047c4['nodeName']['toLowerCase']())_0x1047c4=_0x1047c4[_0x12a8c3]||_0x1047c4;
else{
if((_0x284b49=_0x3a28f[_0x32ee6c])&&_0x284b49[0x0]===_0x5beacc&&_0x284b49[0x1]===_0x51bf54)return _0x57c75b[0x2]=_0x284b49[0x2];
if(_0x3a28f[_0x32ee6c]=_0x57c75b,_0x57c75b[0x2]=_0x45f566(_0x1047c4,_0x2ade07,_0x959264))return!0x0;

}return!0x1;

};

},_0x3426be=function(_0x11e3c3){
return 0x1<_0x11e3c3['length']?function(_0x2c2a40,_0x175da2,_0x5479d7){
for(var _0x492544=_0x11e3c3['length'];
_0x492544--;
)if(!_0x11e3c3[_0x492544](_0x2c2a40,_0x175da2,_0x5479d7))return!0x1;
return!0x0;

}:_0x11e3c3[0x0];

},_0x3db0ac=function(_0x1bb529,_0x277359,_0x37ab0c,_0x5c52c9,_0x2841a6){
for(var _0x3504ea,_0x4f50bf=[],_0x4b19ac=0x0,_0x4b4c8d=_0x1bb529['length'],_0x378722=null!=_0x277359;
_0x4b19ac<_0x4b4c8d;
_0x4b19ac++)(_0x3504ea=_0x1bb529[_0x4b19ac])&&(_0x37ab0c&&!_0x37ab0c(_0x3504ea,_0x5c52c9,_0x2841a6)||(_0x4f50bf['push'](_0x3504ea),_0x378722&&_0x277359['push'](_0x4b19ac)));
return _0x4f50bf;

},_0x431f4a=function(_0x150519,_0x2a7738,_0x37da50,_0x349bc6,_0x2d87af,_0x2fd3a0){
return _0x349bc6&&!_0x349bc6[_0xc624a4]&&(_0x349bc6=_0x431f4a(_0x349bc6)),_0x2d87af&&!_0x2d87af[_0xc624a4]&&(_0x2d87af=_0x431f4a(_0x2d87af,_0x2fd3a0)),_0x586df4(function(_0x17fa92,_0x3acd0d,_0x329239,_0x375ec7){
var _0x51c7b9,_0x7e3e86,_0x7a8c39=[],_0x11d0ee=[],_0x31b0f7=_0x3acd0d['length'],_0x5e5cc5;
if(!(_0x5e5cc5=_0x17fa92)){
_0x5e5cc5=_0x2a7738||'*';
for(var _0x5ab672=_0x329239['nodeType']?[_0x329239]:_0x329239,_0x4b5db8=[],_0x58dd30=0x0,_0x12b860=_0x5ab672['length'];
_0x58dd30<_0x12b860;
_0x58dd30++)_0x411843(_0x5e5cc5,_0x5ab672[_0x58dd30],_0x4b5db8);
_0x5e5cc5=_0x4b5db8;

}_0x5e5cc5=!_0x150519||!_0x17fa92&&_0x2a7738?_0x5e5cc5:_0x3db0ac(_0x5e5cc5,_0x7a8c39,_0x150519,_0x329239,_0x375ec7);
_0x5ab672=_0x37da50?_0x2d87af||(_0x17fa92?_0x150519:_0x31b0f7||_0x349bc6)?[]:_0x3acd0d:_0x5e5cc5;
if(_0x37da50&&_0x37da50(_0x5e5cc5,_0x5ab672,_0x329239,_0x375ec7),_0x349bc6){
_0x51c7b9=_0x3db0ac(_0x5ab672,_0x11d0ee);
_0x349bc6(_0x51c7b9,[],_0x329239,_0x375ec7);
for(_0x329239=_0x51c7b9['length'];
_0x329239--;
)(_0x7e3e86=_0x51c7b9[_0x329239])&&(_0x5ab672[_0x11d0ee[_0x329239]]=!(_0x5e5cc5[_0x11d0ee[_0x329239]]=_0x7e3e86));

}if(_0x17fa92){
if(_0x2d87af||_0x150519){
if(_0x2d87af){
_0x51c7b9=[];
for(_0x329239=_0x5ab672['length'];
_0x329239--;
)(_0x7e3e86=_0x5ab672[_0x329239])&&_0x51c7b9['push'](_0x5e5cc5[_0x329239]=_0x7e3e86);
_0x2d87af(null,_0x5ab672=[],_0x51c7b9,_0x375ec7);

}for(_0x329239=_0x5ab672['length'];
_0x329239--;
)(_0x7e3e86=_0x5ab672[_0x329239])&&-0x1<(_0x51c7b9=_0x2d87af?_0x13dc16(_0x17fa92,_0x7e3e86):_0x7a8c39[_0x329239])&&(_0x17fa92[_0x51c7b9]=!(_0x3acd0d[_0x51c7b9]=_0x7e3e86));

}
}else _0x5ab672=_0x3db0ac(_0x5ab672===_0x3acd0d?_0x5ab672['splice'](_0x31b0f7,_0x5ab672['length']):_0x5ab672),_0x2d87af?_0x2d87af(null,_0x3acd0d,_0x5ab672,_0x375ec7):_0x578d0b['apply'](_0x3acd0d,_0x5ab672);

});

},_0x1dd147=function(_0x5e7714){
var _0x46ad9d,_0x5529e3,_0x3a2556,_0x56e38a=_0x5e7714['length'],_0x5edbdd=_0xdfa166['relative'][_0x5e7714[0x0]['type']];
_0x5529e3=_0x5edbdd||_0xdfa166['relative']['\x20'];
for(var _0x433723=_0x5edbdd?0x1:0x0,_0x5d6f37=_0x38beb8(function(_0x506700){
return _0x506700===_0x46ad9d;

},_0x5529e3,!0x0),_0x20d58f=_0x38beb8(function(_0x5985c2){
return-0x1<_0x13dc16(_0x46ad9d,_0x5985c2);

},_0x5529e3,!0x0),_0x1e6dca=[function(_0x443dd0,_0x15e30f,_0x31b2a2){
_0x443dd0=!_0x5edbdd&&(_0x31b2a2||_0x15e30f!==_0x52ad2e)||((_0x46ad9d=_0x15e30f)['nodeType']?_0x5d6f37(_0x443dd0,_0x15e30f,_0x31b2a2):_0x20d58f(_0x443dd0,_0x15e30f,_0x31b2a2));
return _0x46ad9d=null,_0x443dd0;

}];
_0x433723<_0x56e38a;
_0x433723++)if(_0x5529e3=_0xdfa166['relative'][_0x5e7714[_0x433723]['type']])_0x1e6dca=[_0x38beb8(_0x3426be(_0x1e6dca),_0x5529e3)];
else{
if(_0x5529e3=_0xdfa166['filter'][_0x5e7714[_0x433723]['type']]['apply'](null,_0x5e7714[_0x433723]['matches']),_0x5529e3[_0xc624a4]){
for(_0x3a2556=++_0x433723;
_0x3a2556<_0x56e38a&&!_0xdfa166['relative'][_0x5e7714[_0x3a2556]['type']];
_0x3a2556++);
return _0x431f4a(0x1<_0x433723&&_0x3426be(_0x1e6dca),0x1<_0x433723&&_0x217c0a(_0x5e7714['slice'](0x0,_0x433723-0x1)['concat']({
'value':'\x20'===_0x5e7714[_0x433723-0x2]['type']?'*':''
}))['replace'](_0x4271e5,'$1'),_0x5529e3,_0x433723<_0x3a2556&&_0x1dd147(_0x5e7714['slice'](_0x433723,_0x3a2556)),_0x3a2556<_0x56e38a&&_0x1dd147(_0x5e7714=_0x5e7714['slice'](_0x3a2556)),_0x3a2556<_0x56e38a&&_0x217c0a(_0x5e7714));

}_0x1e6dca['push'](_0x5529e3);

}return _0x3426be(_0x1e6dca);

},_0x42fb75,_0x344561,_0xdfa166,_0x2128e8,_0x3f4bae,_0x459394,_0x5a246c,_0x19ee3c,_0x52ad2e,_0x329957,_0x470255,_0x5484e9,_0x54eef7,_0x2c3c42,_0x338839,_0x3d630c,_0x5eb852,_0x59a252,_0x1468fc,_0xc624a4='sizzle'+0x1*new Date(),_0x5d52b3=_0x424df0['document'],_0x5beacc=0x0,_0x244570=0x0,_0x23f17b=_0x4751ca(),_0x55f4a4=_0x4751ca(),_0x1d2734=_0x4751ca(),_0x49c7b0=function(_0x2456ee,_0x2506e){
return _0x2456ee===_0x2506e&&(_0x470255=!0x0),0x0;

},_0x2cddda={

}['hasOwnProperty'],_0x9cc157=[],_0x432464=_0x9cc157['pop'],_0x209baf=_0x9cc157['push'],_0x578d0b=_0x9cc157['push'],_0x84ea85=_0x9cc157['slice'],_0x13dc16=function(_0x2decd2,_0x546ab3){
for(var _0x393a75=0x0,_0x4b08d3=_0x2decd2['length'];
_0x393a75<_0x4b08d3;
_0x393a75++)if(_0x2decd2[_0x393a75]===_0x546ab3)return _0x393a75;
return-0x1;

},_0x2839f6=/[\x20\t\r\n\f]+/g,_0x4271e5=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x212463=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x5a3971=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x3fa473=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x2102f3=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x4a1d4c=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x10defb={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x2e3cb7=/^(?:input|select|textarea|button)$/i,_0xf18b42=/^h\d$/i,_0x5d1747=/^[^{
]+\{
\s*\[native \w/,_0x2497e4=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x11423d=/[+~]/,_0x40dc85=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0xf89166=function(_0x1faf5e,_0x4bd04e,_0x12d845){
_0x1faf5e='0x'+_0x4bd04e-0x10000;
return _0x1faf5e!==_0x1faf5e||_0x12d845?_0x4bd04e:0x0>_0x1faf5e?String['fromCharCode'](_0x1faf5e+0x10000):String['fromCharCode'](_0x1faf5e>>0xa|0xd800,0x3ff&_0x1faf5e|0xdc00);

},_0xe1f0ca=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x3ff3b6=function(_0x9a6bc7,_0x3e77dd){
return _0x3e77dd?' '===_0x9a6bc7?'�':_0x9a6bc7['slice'](0x0,-0x1)+'\x5c'+_0x9a6bc7['charCodeAt'](_0x9a6bc7['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x9a6bc7;

},_0x281541=function(){
_0x5484e9();

},_0x3549a7=_0x38beb8(function(_0x38b3b6){
return!0x0===_0x38b3b6['disabled']&&('form'in _0x38b3b6||'label'in _0x38b3b6);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x578d0b['apply'](_0x9cc157=_0x84ea85['call'](_0x5d52b3['childNodes']),_0x5d52b3['childNodes']),_0x9cc157[_0x5d52b3['childNodes']['length']]['nodeType'];

}catch(_0x70efb3){
_0x578d0b={
'apply':_0x9cc157['length']?function(_0x3cd9f3,_0x787e6e){
_0x209baf['apply'](_0x3cd9f3,_0x84ea85['call'](_0x787e6e));

}:function(_0x563968,_0x37f8e8){
for(var _0x512efa=_0x563968['length'],_0x1be4dc=0x0;
_0x563968[_0x512efa++]=_0x37f8e8[_0x1be4dc++];
);
_0x563968['length']=_0x512efa-0x1;

}
};

}_0x344561=_0x411843['support']={

};
_0x3f4bae=_0x411843['isXML']=function(_0x47b04f){
_0x47b04f=_0x47b04f&&(_0x47b04f['ownerDocument']||_0x47b04f)['documentElement'];
return!!_0x47b04f&&'HTML'!==_0x47b04f['nodeName'];

};
_0x5484e9=_0x411843['setDocument']=function(_0x21c890){
var _0x13eb9d,_0x32ba12;
_0x21c890=_0x21c890?_0x21c890['ownerDocument']||_0x21c890:_0x5d52b3;
return _0x21c890!==_0x54eef7&&0x9===_0x21c890['nodeType']&&_0x21c890['documentElement']?(_0x54eef7=_0x21c890,_0x2c3c42=_0x54eef7['documentElement'],_0x338839=!_0x3f4bae(_0x54eef7),_0x5d52b3!==_0x54eef7&&(_0x32ba12=_0x54eef7['defaultView'])&&_0x32ba12['top']!==_0x32ba12&&(_0x32ba12['addEventListener']?_0x32ba12['addEventListener']('unload',_0x281541,!0x1):_0x32ba12['attachEvent']&&_0x32ba12['attachEvent']('onunload',_0x281541)),_0x344561['attributes']=_0x54a1dd(function(_0x2b939a){
return _0x2b939a['className']='i',!_0x2b939a['getAttribute']('className');

}),_0x344561['getElementsByTagName']=_0x54a1dd(function(_0x2ec062){
return _0x2ec062['appendChild'](_0x54eef7['createComment']('')),!_0x2ec062['getElementsByTagName']('*')['length'];

}),_0x344561['getElementsByClassName']=_0x5d1747['test'](_0x54eef7['getElementsByClassName']),_0x344561['getById']=_0x54a1dd(function(_0x19d693){
return _0x2c3c42['appendChild'](_0x19d693)['id']=_0xc624a4,!_0x54eef7['getElementsByName']||!_0x54eef7['getElementsByName'](_0xc624a4)['length'];

}),_0x344561['getById']?(_0xdfa166['filter']['ID']=function(_0x1447ce){
var _0x1b8221=_0x1447ce['replace'](_0x40dc85,_0xf89166);
return function(_0x448fb3){
return _0x448fb3['getAttribute']('id')===_0x1b8221;

};

},_0xdfa166['find']['ID']=function(_0x54dba2,_0x2d43f6){
if('undefined'!=typeof _0x2d43f6['getElementById']&&_0x338839){
var _0x4af792=_0x2d43f6['getElementById'](_0x54dba2);
return _0x4af792?[_0x4af792]:[];

}
}):(_0xdfa166['filter']['ID']=function(_0x25ef42){
var _0x3a0c8b=_0x25ef42['replace'](_0x40dc85,_0xf89166);
return function(_0xa364da){
return(_0xa364da='undefined'!=typeof _0xa364da['getAttributeNode']&&_0xa364da['getAttributeNode']('id'))&&_0xa364da['value']===_0x3a0c8b;

};

},_0xdfa166['find']['ID']=function(_0x41f72e,_0x1365a3){
if('undefined'!=typeof _0x1365a3['getElementById']&&_0x338839){
var _0x3e0e8f,_0x3112bb,_0x55e3e3,_0x411227=_0x1365a3['getElementById'](_0x41f72e);
if(_0x411227){
if(_0x3e0e8f=_0x411227['getAttributeNode']('id'),_0x3e0e8f&&_0x3e0e8f['value']===_0x41f72e)return[_0x411227];
_0x55e3e3=_0x1365a3['getElementsByName'](_0x41f72e);
for(_0x3112bb=0x0;
_0x411227=_0x55e3e3[_0x3112bb++];
)if(_0x3e0e8f=_0x411227['getAttributeNode']('id'),_0x3e0e8f&&_0x3e0e8f['value']===_0x41f72e)return[_0x411227];

}return[];

}
}),_0xdfa166['find']['TAG']=_0x344561['getElementsByTagName']?function(_0x14f0b9,_0x113a31){
return'undefined'!=typeof _0x113a31['getElementsByTagName']?_0x113a31['getElementsByTagName'](_0x14f0b9):_0x344561['qsa']?_0x113a31['querySelectorAll'](_0x14f0b9):void 0x0;

}:function(_0x53c508,_0x4bdb8b){
var _0x1212ce,_0x61661=[],_0x41ce52=0x0,_0x4cba33=_0x4bdb8b['getElementsByTagName'](_0x53c508);
if('*'===_0x53c508){
for(;
_0x1212ce=_0x4cba33[_0x41ce52++];
)0x1===_0x1212ce['nodeType']&&_0x61661['push'](_0x1212ce);
return _0x61661;

}return _0x4cba33;

},_0xdfa166['find']['CLASS']=_0x344561['getElementsByClassName']&&function(_0x11e2cf,_0x5857cc){
if('undefined'!=typeof _0x5857cc['getElementsByClassName']&&_0x338839)return _0x5857cc['getElementsByClassName'](_0x11e2cf);

},_0x5eb852=[],_0x3d630c=[],(_0x344561['qsa']=_0x5d1747['test'](_0x54eef7['querySelectorAll']))&&(_0x54a1dd(function(_0x285039){
_0x2c3c42['appendChild'](_0x285039)['innerHTML']='<a\x20id=\x27'+_0xc624a4+'\x27></a><select\x20id=\x27'+_0xc624a4+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x285039['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x3d630c['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x285039['querySelectorAll']('[selected]')['length']||_0x3d630c['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x285039['querySelectorAll']('[id~='+_0xc624a4+'-]')['length']||_0x3d630c['push']('~=');
_0x285039['querySelectorAll'](':checked')['length']||_0x3d630c['push'](':checked');
_0x285039['querySelectorAll']('a#'+_0xc624a4+'+*')['length']||_0x3d630c['push']('.#.+[+~]');

}),_0x54a1dd(function(_0x1e1731){
_0x1e1731['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x31561d=_0x54eef7['createElement']('input');
_0x31561d['setAttribute']('type','hidden');
_0x1e1731['appendChild'](_0x31561d)['setAttribute']('name','D');
_0x1e1731['querySelectorAll']('[name=d]')['length']&&_0x3d630c['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x1e1731['querySelectorAll'](':enabled')['length']&&_0x3d630c['push'](':enabled',':disabled');
_0x2c3c42['appendChild'](_0x1e1731)['disabled']=!0x0;
0x2!==_0x1e1731['querySelectorAll'](':disabled')['length']&&_0x3d630c['push'](':enabled',':disabled');
_0x1e1731['querySelectorAll']('*,:x');
_0x3d630c['push'](',.*:');

})),(_0x344561['matchesSelector']=_0x5d1747['test'](_0x59a252=_0x2c3c42['matches']||_0x2c3c42['webkitMatchesSelector']||_0x2c3c42['mozMatchesSelector']||_0x2c3c42['oMatchesSelector']||_0x2c3c42['msMatchesSelector']))&&_0x54a1dd(function(_0x558248){
_0x344561['disconnectedMatch']=_0x59a252['call'](_0x558248,'*');
_0x59a252['call'](_0x558248,'[s!=\x27\x27]:x');
_0x5eb852['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x3d630c=_0x3d630c['length']&&RegExp(_0x3d630c['join']('|')),_0x5eb852=_0x5eb852['length']&&RegExp(_0x5eb852['join']('|')),_0x13eb9d=_0x5d1747['test'](_0x2c3c42['compareDocumentPosition']),_0x1468fc=_0x13eb9d||_0x5d1747['test'](_0x2c3c42['contains'])?function(_0x401d8c,_0x12f078){
var _0x576c49=0x9===_0x401d8c['nodeType']?_0x401d8c['documentElement']:_0x401d8c,_0x2b5f01=_0x12f078&&_0x12f078['parentNode'];
return _0x401d8c===_0x2b5f01||!(!_0x2b5f01||0x1!==_0x2b5f01['nodeType']||!(_0x576c49['contains']?_0x576c49['contains'](_0x2b5f01):_0x401d8c['compareDocumentPosition']&&0x10&_0x401d8c['compareDocumentPosition'](_0x2b5f01)));

}:function(_0x4fc2a0,_0x4debef){
if(_0x4debef)for(;
_0x4debef=_0x4debef['parentNode'];
)if(_0x4debef===_0x4fc2a0)return!0x0;
return!0x1;

},_0x49c7b0=_0x13eb9d?function(_0x3ef609,_0x33d6e1){
if(_0x3ef609===_0x33d6e1)return _0x470255=!0x0,0x0;
var _0x574f2e=!_0x3ef609['compareDocumentPosition']-!_0x33d6e1['compareDocumentPosition'];
return _0x574f2e?_0x574f2e:(_0x574f2e=(_0x3ef609['ownerDocument']||_0x3ef609)===(_0x33d6e1['ownerDocument']||_0x33d6e1)?_0x3ef609['compareDocumentPosition'](_0x33d6e1):0x1,0x1&_0x574f2e||!_0x344561['sortDetached']&&_0x33d6e1['compareDocumentPosition'](_0x3ef609)===_0x574f2e?_0x3ef609===_0x54eef7||_0x3ef609['ownerDocument']===_0x5d52b3&&_0x1468fc(_0x5d52b3,_0x3ef609)?-0x1:_0x33d6e1===_0x54eef7||_0x33d6e1['ownerDocument']===_0x5d52b3&&_0x1468fc(_0x5d52b3,_0x33d6e1)?0x1:_0x329957?_0x13dc16(_0x329957,_0x3ef609)-_0x13dc16(_0x329957,_0x33d6e1):0x0:0x4&_0x574f2e?-0x1:0x1);

}:function(_0x35f7b7,_0x59fcf4){
if(_0x35f7b7===_0x59fcf4)return _0x470255=!0x0,0x0;
var _0x55f4e7,_0x154142=0x0;
_0x55f4e7=_0x35f7b7['parentNode'];
var _0x2b0c14=_0x59fcf4['parentNode'],_0x3c898f=[_0x35f7b7],_0x1b568a=[_0x59fcf4];
if(!_0x55f4e7||!_0x2b0c14)return _0x35f7b7===_0x54eef7?-0x1:_0x59fcf4===_0x54eef7?0x1:_0x55f4e7?-0x1:_0x2b0c14?0x1:_0x329957?_0x13dc16(_0x329957,_0x35f7b7)-_0x13dc16(_0x329957,_0x59fcf4):0x0;
if(_0x55f4e7===_0x2b0c14)return _0x3c7c2a(_0x35f7b7,_0x59fcf4);
for(_0x55f4e7=_0x35f7b7;
_0x55f4e7=_0x55f4e7['parentNode'];
)_0x3c898f['unshift'](_0x55f4e7);
for(_0x55f4e7=_0x59fcf4;
_0x55f4e7=_0x55f4e7['parentNode'];
)_0x1b568a['unshift'](_0x55f4e7);
for(;
_0x3c898f[_0x154142]===_0x1b568a[_0x154142];
)_0x154142++;
return _0x154142?_0x3c7c2a(_0x3c898f[_0x154142],_0x1b568a[_0x154142]):_0x3c898f[_0x154142]===_0x5d52b3?-0x1:_0x1b568a[_0x154142]===_0x5d52b3?0x1:0x0;

},_0x54eef7):_0x54eef7;

};
_0x411843['matches']=function(_0x2bc9de,_0xe37930){
return _0x411843(_0x2bc9de,null,null,_0xe37930);

};
_0x411843['matchesSelector']=function(_0x432914,_0x4d550a){
if((_0x432914['ownerDocument']||_0x432914)!==_0x54eef7&&_0x5484e9(_0x432914),_0x4d550a=_0x4d550a['replace'](_0x3fa473,'=\x27$1\x27]'),_0x344561['matchesSelector']&&_0x338839&&!_0x1d2734[_0x4d550a+'\x20']&&(!_0x5eb852||!_0x5eb852['test'](_0x4d550a))&&(!_0x3d630c||!_0x3d630c['test'](_0x4d550a)))try{
var _0x3f62ea=_0x59a252['call'](_0x432914,_0x4d550a);
if(_0x3f62ea||_0x344561['disconnectedMatch']||_0x432914['document']&&0xb!==_0x432914['document']['nodeType'])return _0x3f62ea;

}catch(_0x1f5487){

}return 0x0<_0x411843(_0x4d550a,_0x54eef7,null,[_0x432914])['length'];

};
_0x411843['contains']=function(_0x39184e,_0x422cd8){
return(_0x39184e['ownerDocument']||_0x39184e)!==_0x54eef7&&_0x5484e9(_0x39184e),_0x1468fc(_0x39184e,_0x422cd8);

};
_0x411843['attr']=function(_0x55b801,_0x16189b){
(_0x55b801['ownerDocument']||_0x55b801)!==_0x54eef7&&_0x5484e9(_0x55b801);
var _0x14a21c=_0xdfa166['attrHandle'][_0x16189b['toLowerCase']()],_0x14a21c=_0x14a21c&&_0x2cddda['call'](_0xdfa166['attrHandle'],_0x16189b['toLowerCase']())?_0x14a21c(_0x55b801,_0x16189b,!_0x338839):void 0x0;
return void 0x0!==_0x14a21c?_0x14a21c:_0x344561['attributes']||!_0x338839?_0x55b801['getAttribute'](_0x16189b):(_0x14a21c=_0x55b801['getAttributeNode'](_0x16189b))&&_0x14a21c['specified']?_0x14a21c['value']:null;

};
_0x411843['escape']=function(_0x1c8d54){
return(_0x1c8d54+'')['replace'](_0xe1f0ca,_0x3ff3b6);

};
_0x411843['error']=function(_0x3c43c6){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x3c43c6);

};
_0x411843['uniqueSort']=function(_0x38ebf5){
var _0x44f69f,_0x26545a=[],_0x35d92d=0x0,_0x5425d5=0x0;
if(_0x470255=!_0x344561['detectDuplicates'],_0x329957=!_0x344561['sortStable']&&_0x38ebf5['slice'](0x0),_0x38ebf5['sort'](_0x49c7b0),_0x470255){
for(;
_0x44f69f=_0x38ebf5[_0x5425d5++];
)_0x44f69f===_0x38ebf5[_0x5425d5]&&(_0x35d92d=_0x26545a['push'](_0x5425d5));
for(;
_0x35d92d--;
)_0x38ebf5['splice'](_0x26545a[_0x35d92d],0x1);

}return _0x329957=null,_0x38ebf5;

};
_0x2128e8=_0x411843['getText']=function(_0x41904c){
var _0xd2b4e9,_0x20c828='',_0x389ef1=0x0;
if(_0xd2b4e9=_0x41904c['nodeType'])if(0x1===_0xd2b4e9||0x9===_0xd2b4e9||0xb===_0xd2b4e9){
if('string'==typeof _0x41904c['textContent'])return _0x41904c['textContent'];
for(_0x41904c=_0x41904c['firstChild'];
_0x41904c;
_0x41904c=_0x41904c['nextSibling'])_0x20c828+=_0x2128e8(_0x41904c);

}else{
if(0x3===_0xd2b4e9||0x4===_0xd2b4e9)return _0x41904c['nodeValue'];

}else for(;
_0xd2b4e9=_0x41904c[_0x389ef1++];
)_0x20c828+=_0x2128e8(_0xd2b4e9);
return _0x20c828;

};
_0xdfa166=_0x411843['selectors']={
'cacheLength':0x32,'createPseudo':_0x586df4,'match':_0x10defb,'attrHandle':{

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
'ATTR':function(_0x52f8cc){
return _0x52f8cc[0x1]=_0x52f8cc[0x1]['replace'](_0x40dc85,_0xf89166),_0x52f8cc[0x3]=(_0x52f8cc[0x3]||_0x52f8cc[0x4]||_0x52f8cc[0x5]||'')['replace'](_0x40dc85,_0xf89166),'~='===_0x52f8cc[0x2]&&(_0x52f8cc[0x3]='\x20'+_0x52f8cc[0x3]+'\x20'),_0x52f8cc['slice'](0x0,0x4);

},'CHILD':function(_0x28da09){
return _0x28da09[0x1]=_0x28da09[0x1]['toLowerCase'](),'nth'===_0x28da09[0x1]['slice'](0x0,0x3)?(_0x28da09[0x3]||_0x411843['error'](_0x28da09[0x0]),_0x28da09[0x4]=+(_0x28da09[0x4]?_0x28da09[0x5]+(_0x28da09[0x6]||0x1):0x2*('even'===_0x28da09[0x3]||'odd'===_0x28da09[0x3])),_0x28da09[0x5]=+(_0x28da09[0x7]+_0x28da09[0x8]||'odd'===_0x28da09[0x3])):_0x28da09[0x3]&&_0x411843['error'](_0x28da09[0x0]),_0x28da09;

},'PSEUDO':function(_0x5d84a2){
var _0x59183c,_0x527747=!_0x5d84a2[0x6]&&_0x5d84a2[0x2];
return _0x10defb['CHILD']['test'](_0x5d84a2[0x0])?null:(_0x5d84a2[0x3]?_0x5d84a2[0x2]=_0x5d84a2[0x4]||_0x5d84a2[0x5]||'':_0x527747&&_0x2102f3['test'](_0x527747)&&(_0x59183c=_0x459394(_0x527747,!0x0))&&(_0x59183c=_0x527747['indexOf'](')',_0x527747['length']-_0x59183c)-_0x527747['length'])&&(_0x5d84a2[0x0]=_0x5d84a2[0x0]['slice'](0x0,_0x59183c),_0x5d84a2[0x2]=_0x527747['slice'](0x0,_0x59183c)),_0x5d84a2['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0xc29a3f){
var _0x4725c0=_0xc29a3f['replace'](_0x40dc85,_0xf89166)['toLowerCase']();
return'*'===_0xc29a3f?function(){
return!0x0;

}:function(_0x277617){
return _0x277617['nodeName']&&_0x277617['nodeName']['toLowerCase']()===_0x4725c0;

};

},'CLASS':function(_0x36850b){
var _0x23871e=_0x23f17b[_0x36850b+'\x20'];
return _0x23871e||(_0x23871e=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x36850b+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x23f17b(_0x36850b,function(_0x97b36b){
return _0x23871e['test']('string'==typeof _0x97b36b['className']&&_0x97b36b['className']||'undefined'!=typeof _0x97b36b['getAttribute']&&_0x97b36b['getAttribute']('class')||'');

});

},'ATTR':function(_0x45688e,_0x2f102a,_0x1564b8){
return function(_0x295aa2){
_0x295aa2=_0x411843['attr'](_0x295aa2,_0x45688e);
return null==_0x295aa2?'!='===_0x2f102a:!_0x2f102a||(_0x295aa2+='','='===_0x2f102a?_0x295aa2===_0x1564b8:'!='===_0x2f102a?_0x295aa2!==_0x1564b8:'^='===_0x2f102a?_0x1564b8&&0x0===_0x295aa2['indexOf'](_0x1564b8):'*='===_0x2f102a?_0x1564b8&&-0x1<_0x295aa2['indexOf'](_0x1564b8):'$='===_0x2f102a?_0x1564b8&&_0x295aa2['slice'](-_0x1564b8['length'])===_0x1564b8:'~='===_0x2f102a?-0x1<('\x20'+_0x295aa2['replace'](_0x2839f6,'\x20')+'\x20')['indexOf'](_0x1564b8):'|='===_0x2f102a&&(_0x295aa2===_0x1564b8||_0x295aa2['slice'](0x0,_0x1564b8['length']+0x1)===_0x1564b8+'-'));

};

},'CHILD':function(_0x131186,_0x3bbe55,_0x1a7f4b,_0x8a34d1,_0x449739){
var _0x8ede71='nth'!==_0x131186['slice'](0x0,0x3),_0x32faaf='last'!==_0x131186['slice'](-0x4),_0x3a65f7='of-type'===_0x3bbe55;
return 0x1===_0x8a34d1&&0x0===_0x449739?function(_0x1ecb0c){
return!!_0x1ecb0c['parentNode'];

}:function(_0x474678,_0x2ad4f7,_0x2f03f9){
var _0x87df43,_0x16e22b,_0x1a26ae,_0x1c0126,_0x4a0db1,_0x2350d9;
_0x2ad4f7=_0x8ede71!==_0x32faaf?'nextSibling':'previousSibling';
var _0x3a574a=_0x474678['parentNode'],_0x1ffda6=_0x3a65f7&&_0x474678['nodeName']['toLowerCase']();
_0x2f03f9=!_0x2f03f9&&!_0x3a65f7;
var _0x21a766=!0x1;
if(_0x3a574a){
if(_0x8ede71){
for(;
_0x2ad4f7;
){
for(_0x1c0126=_0x474678;
_0x1c0126=_0x1c0126[_0x2ad4f7];
)if(_0x3a65f7?_0x1c0126['nodeName']['toLowerCase']()===_0x1ffda6:0x1===_0x1c0126['nodeType'])return!0x1;
_0x2350d9=_0x2ad4f7='only'===_0x131186&&!_0x2350d9&&'nextSibling';

}return!0x0;

}if(_0x2350d9=[_0x32faaf?_0x3a574a['firstChild']:_0x3a574a['lastChild']],_0x32faaf&&_0x2f03f9){
_0x1c0126=_0x3a574a;
_0x1a26ae=_0x1c0126[_0xc624a4]||(_0x1c0126[_0xc624a4]={

});
_0x16e22b=_0x1a26ae[_0x1c0126['uniqueID']]||(_0x1a26ae[_0x1c0126['uniqueID']]={

});
_0x87df43=_0x16e22b[_0x131186]||[];
_0x21a766=(_0x4a0db1=_0x87df43[0x0]===_0x5beacc&&_0x87df43[0x1])&&_0x87df43[0x2];
for(_0x1c0126=_0x4a0db1&&_0x3a574a['childNodes'][_0x4a0db1];
_0x1c0126=++_0x4a0db1&&_0x1c0126&&_0x1c0126[_0x2ad4f7]||(_0x21a766=_0x4a0db1=0x0)||_0x2350d9['pop']();
)if(0x1===_0x1c0126['nodeType']&&++_0x21a766&&_0x1c0126===_0x474678){
_0x16e22b[_0x131186]=[_0x5beacc,_0x4a0db1,_0x21a766];
break;

}
}else if(_0x2f03f9&&(_0x1c0126=_0x474678,_0x1a26ae=_0x1c0126[_0xc624a4]||(_0x1c0126[_0xc624a4]={

}),_0x16e22b=_0x1a26ae[_0x1c0126['uniqueID']]||(_0x1a26ae[_0x1c0126['uniqueID']]={

}),_0x87df43=_0x16e22b[_0x131186]||[],_0x4a0db1=_0x87df43[0x0]===_0x5beacc&&_0x87df43[0x1],_0x21a766=_0x4a0db1),!0x1===_0x21a766)for(;
(_0x1c0126=++_0x4a0db1&&_0x1c0126&&_0x1c0126[_0x2ad4f7]||(_0x21a766=_0x4a0db1=0x0)||_0x2350d9['pop']())&&(!(_0x3a65f7?_0x1c0126['nodeName']['toLowerCase']()===_0x1ffda6:0x1===_0x1c0126['nodeType'])||!++_0x21a766||!(_0x2f03f9&&(_0x1a26ae=_0x1c0126[_0xc624a4]||(_0x1c0126[_0xc624a4]={

}),_0x16e22b=_0x1a26ae[_0x1c0126['uniqueID']]||(_0x1a26ae[_0x1c0126['uniqueID']]={

}),_0x16e22b[_0x131186]=[_0x5beacc,_0x21a766]),_0x1c0126===_0x474678));
);
return _0x21a766-=_0x449739,_0x21a766===_0x8a34d1||0x0===_0x21a766%_0x8a34d1&&0x0<=_0x21a766/_0x8a34d1;

}
};

},'PSEUDO':function(_0x459bf6,_0x2aa12f){
var _0x117ffb,_0x58e084=_0xdfa166['pseudos'][_0x459bf6]||_0xdfa166['setFilters'][_0x459bf6['toLowerCase']()]||_0x411843['error']('unsupported\x20pseudo:\x20'+_0x459bf6);
return _0x58e084[_0xc624a4]?_0x58e084(_0x2aa12f):0x1<_0x58e084['length']?(_0x117ffb=[_0x459bf6,_0x459bf6,'',_0x2aa12f],_0xdfa166['setFilters']['hasOwnProperty'](_0x459bf6['toLowerCase']())?_0x586df4(function(_0x1617df,_0x48a983){
for(var _0x5e5650,_0x54c3b0=_0x58e084(_0x1617df,_0x2aa12f),_0x4aa31c=_0x54c3b0['length'];
_0x4aa31c--;
)_0x5e5650=_0x13dc16(_0x1617df,_0x54c3b0[_0x4aa31c]),_0x1617df[_0x5e5650]=!(_0x48a983[_0x5e5650]=_0x54c3b0[_0x4aa31c]);

}):function(_0x448b2b){
return _0x58e084(_0x448b2b,0x0,_0x117ffb);

}):_0x58e084;

}
},'pseudos':{
'not':_0x586df4(function(_0x431836){
var _0x321281=[],_0x34d4f4=[],_0x493bf2=_0x5a246c(_0x431836['replace'](_0x4271e5,'$1'));
return _0x493bf2[_0xc624a4]?_0x586df4(function(_0x2f8f9d,_0x2b6d09,_0x18d945,_0x48d93a){
var _0x37b7a3;
_0x18d945=_0x493bf2(_0x2f8f9d,null,_0x48d93a,[]);
for(_0x48d93a=_0x2f8f9d['length'];
_0x48d93a--;
)(_0x37b7a3=_0x18d945[_0x48d93a])&&(_0x2f8f9d[_0x48d93a]=!(_0x2b6d09[_0x48d93a]=_0x37b7a3));

}):function(_0xcf812,_0xc6ecd5,_0x22e6aa){
return _0x321281[0x0]=_0xcf812,_0x493bf2(_0x321281,null,_0x22e6aa,_0x34d4f4),_0x321281[0x0]=null,!_0x34d4f4['pop']();

};

}),'has':_0x586df4(function(_0x3c4264){
return function(_0x3f81f8){
return 0x0<_0x411843(_0x3c4264,_0x3f81f8)['length'];

};

}),'contains':_0x586df4(function(_0x10e171){
return _0x10e171=_0x10e171['replace'](_0x40dc85,_0xf89166),function(_0x5e2d23){
return-0x1<(_0x5e2d23['textContent']||_0x5e2d23['innerText']||_0x2128e8(_0x5e2d23))['indexOf'](_0x10e171);

};

}),'lang':_0x586df4(function(_0x24df4f){
return _0x4a1d4c['test'](_0x24df4f||'')||_0x411843['error']('unsupported\x20lang:\x20'+_0x24df4f),_0x24df4f=_0x24df4f['replace'](_0x40dc85,_0xf89166)['toLowerCase'](),function(_0xa923aa){
var _0x2e4c77;
do if(_0x2e4c77=_0x338839?_0xa923aa['lang']:_0xa923aa['getAttribute']('xml:lang')||_0xa923aa['getAttribute']('lang'))return _0x2e4c77=_0x2e4c77['toLowerCase'](),_0x2e4c77===_0x24df4f||0x0===_0x2e4c77['indexOf'](_0x24df4f+'-');
while((_0xa923aa=_0xa923aa['parentNode'])&&0x1===_0xa923aa['nodeType']);
return!0x1;

};

}),'target':function(_0x37b996){
var _0x199534=_0x424df0['location']&&_0x424df0['location']['hash'];
return _0x199534&&_0x199534['slice'](0x1)===_0x37b996['id'];

},'root':function(_0x1a4c6f){
return _0x1a4c6f===_0x2c3c42;

},'focus':function(_0x41084d){
return _0x41084d===_0x54eef7['activeElement']&&(!_0x54eef7['hasFocus']||_0x54eef7['hasFocus']())&&!(!_0x41084d['type']&&!_0x41084d['href']&&!~_0x41084d['tabIndex']);

},'enabled':_0x5e9ddc(!0x1),'disabled':_0x5e9ddc(!0x0),'checked':function(_0x2bd6d4){
var _0x31f19a=_0x2bd6d4['nodeName']['toLowerCase']();
return'input'===_0x31f19a&&!!_0x2bd6d4['checked']||'option'===_0x31f19a&&!!_0x2bd6d4['selected'];

},'selected':function(_0x565065){
return _0x565065['parentNode']&&_0x565065['parentNode']['selectedIndex'],!0x0===_0x565065['selected'];

},'empty':function(_0x7c21b8){
for(_0x7c21b8=_0x7c21b8['firstChild'];
_0x7c21b8;
_0x7c21b8=_0x7c21b8['nextSibling'])if(0x6>_0x7c21b8['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x2176fa){
return!_0xdfa166['pseudos']['empty'](_0x2176fa);

},'header':function(_0x24ea82){
return _0xf18b42['test'](_0x24ea82['nodeName']);

},'input':function(_0x39bbfc){
return _0x2e3cb7['test'](_0x39bbfc['nodeName']);

},'button':function(_0x2c03e9){
var _0x1f711a=_0x2c03e9['nodeName']['toLowerCase']();
return'input'===_0x1f711a&&'button'===_0x2c03e9['type']||'button'===_0x1f711a;

},'text':function(_0x25b6ce){
var _0x416961;
return'input'===_0x25b6ce['nodeName']['toLowerCase']()&&'text'===_0x25b6ce['type']&&(null==(_0x416961=_0x25b6ce['getAttribute']('type'))||'text'===_0x416961['toLowerCase']());

},'first':_0x336685(function(){
return[0x0];

}),'last':_0x336685(function(_0x1b99c4,_0x555e96){
return[_0x555e96-0x1];

}),'eq':_0x336685(function(_0x25ffc5,_0x15d108,_0x48e3ab){
return[0x0>_0x48e3ab?_0x48e3ab+_0x15d108:_0x48e3ab];

}),'even':_0x336685(function(_0x12d2a0,_0x1e2781){
for(var _0x3034a5=0x0;
_0x3034a5<_0x1e2781;
_0x3034a5+=0x2)_0x12d2a0['push'](_0x3034a5);
return _0x12d2a0;

}),'odd':_0x336685(function(_0x2fc271,_0x3992ac){
for(var _0x46c28f=0x1;
_0x46c28f<_0x3992ac;
_0x46c28f+=0x2)_0x2fc271['push'](_0x46c28f);
return _0x2fc271;

}),'lt':_0x336685(function(_0x48844e,_0x22f6c0,_0x541757){
for(_0x22f6c0=0x0>_0x541757?_0x541757+_0x22f6c0:_0x541757;
0x0<=--_0x22f6c0;
)_0x48844e['push'](_0x22f6c0);
return _0x48844e;

}),'gt':_0x336685(function(_0x3aeb3f,_0x5c6f71,_0x31f0d4){
for(_0x31f0d4=0x0>_0x31f0d4?_0x31f0d4+_0x5c6f71:_0x31f0d4;
++_0x31f0d4<_0x5c6f71;
)_0x3aeb3f['push'](_0x31f0d4);
return _0x3aeb3f;

})
}
};
_0xdfa166['pseudos']['nth']=_0xdfa166['pseudos']['eq'];
for(_0x42fb75 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0xdfa166['pseudos'][_0x42fb75]=_0x202d67(_0x42fb75);
for(_0x42fb75 in{
'submit':!0x0,'reset':!0x0
})_0xdfa166['pseudos'][_0x42fb75]=_0x3fb69b(_0x42fb75);
_0x2b0c46['prototype']=_0xdfa166['filters']=_0xdfa166['pseudos'];
_0xdfa166['setFilters']=new _0x2b0c46();
_0x459394=_0x411843['tokenize']=function(_0x1603a0,_0x107d58){
var _0x5d8a09,_0x855a11,_0x13edf6,_0x49b3f4,_0x8cc96f,_0x1a428c,_0x1c32fc;
if(_0x8cc96f=_0x55f4a4[_0x1603a0+'\x20'])return _0x107d58?0x0:_0x8cc96f['slice'](0x0);
_0x8cc96f=_0x1603a0;
_0x1a428c=[];
for(_0x1c32fc=_0xdfa166['preFilter'];
_0x8cc96f;
){
_0x5d8a09&&!(_0x855a11=_0x212463['exec'](_0x8cc96f))||(_0x855a11&&(_0x8cc96f=_0x8cc96f['slice'](_0x855a11[0x0]['length'])||_0x8cc96f),_0x1a428c['push'](_0x13edf6=[]));
_0x5d8a09=!0x1;
(_0x855a11=_0x5a3971['exec'](_0x8cc96f))&&(_0x5d8a09=_0x855a11['shift'](),_0x13edf6['push']({
'value':_0x5d8a09,'type':_0x855a11[0x0]['replace'](_0x4271e5,'\x20')
}),_0x8cc96f=_0x8cc96f['slice'](_0x5d8a09['length']));
for(_0x49b3f4 in _0xdfa166['filter'])!(_0x855a11=_0x10defb[_0x49b3f4]['exec'](_0x8cc96f))||_0x1c32fc[_0x49b3f4]&&!(_0x855a11=_0x1c32fc[_0x49b3f4](_0x855a11))||(_0x5d8a09=_0x855a11['shift'](),_0x13edf6['push']({
'value':_0x5d8a09,'type':_0x49b3f4,'matches':_0x855a11
}),_0x8cc96f=_0x8cc96f['slice'](_0x5d8a09['length']));
if(!_0x5d8a09)break;

}return _0x107d58?_0x8cc96f['length']:_0x8cc96f?_0x411843['error'](_0x1603a0):_0x55f4a4(_0x1603a0,_0x1a428c)['slice'](0x0);

};
_0x48cf3f=(_0x5a246c=_0x411843['compile']=function(_0x5f1e68,_0x1cbec1){
var _0x1ef843,_0x706ae5=[],_0x285c47=[],_0x461ca7=_0x1d2734[_0x5f1e68+'\x20'];
if(!_0x461ca7){
_0x1cbec1||(_0x1cbec1=_0x459394(_0x5f1e68));
for(_0x1ef843=_0x1cbec1['length'];
_0x1ef843--;
)_0x461ca7=_0x1dd147(_0x1cbec1[_0x1ef843]),_0x461ca7[_0xc624a4]?_0x706ae5['push'](_0x461ca7):_0x285c47['push'](_0x461ca7);
_0x1ef843=_0x1d2734;
var _0x8e9c7b=0x0<_0x706ae5['length'],_0x1f3384=0x0<_0x285c47['length'],_0x461ca7=function(_0xf3ba1c,_0x329b18,_0x1fc534,_0x404203,_0x5e6017){
var _0x18584d,_0x30933a,_0x3592a3,_0x387e5a=0x0,_0x1c0760='0',_0x5e7217=_0xf3ba1c&&[],_0x560669=[],_0x3a8339=_0x52ad2e,_0x26f3a4=_0xf3ba1c||_0x1f3384&&_0xdfa166['find']['TAG']('*',_0x5e6017),_0x1ff688=_0x5beacc+=null==_0x3a8339?0x1:Math['random']()||0.1,_0xd871a1=_0x26f3a4['length'];
for(_0x5e6017&&(_0x52ad2e=_0x329b18===_0x54eef7||_0x329b18||_0x5e6017);
_0x1c0760!==_0xd871a1&&null!=(_0x18584d=_0x26f3a4[_0x1c0760]);
_0x1c0760++){
if(_0x1f3384&&_0x18584d){
_0x30933a=0x0;
for(_0x329b18||_0x18584d['ownerDocument']===_0x54eef7||(_0x5484e9(_0x18584d),_0x1fc534=!_0x338839);
_0x3592a3=_0x285c47[_0x30933a++];
)if(_0x3592a3(_0x18584d,_0x329b18||_0x54eef7,_0x1fc534)){
_0x404203['push'](_0x18584d);
break;

}_0x5e6017&&(_0x5beacc=_0x1ff688);

}_0x8e9c7b&&((_0x18584d=!_0x3592a3&&_0x18584d)&&_0x387e5a--,_0xf3ba1c&&_0x5e7217['push'](_0x18584d));

}if(_0x387e5a+=_0x1c0760,_0x8e9c7b&&_0x1c0760!==_0x387e5a){
for(_0x30933a=0x0;
_0x3592a3=_0x706ae5[_0x30933a++];
)_0x3592a3(_0x5e7217,_0x560669,_0x329b18,_0x1fc534);
if(_0xf3ba1c){
if(0x0<_0x387e5a)for(;
_0x1c0760--;
)_0x5e7217[_0x1c0760]||_0x560669[_0x1c0760]||(_0x560669[_0x1c0760]=_0x432464['call'](_0x404203));
_0x560669=_0x3db0ac(_0x560669);

}_0x578d0b['apply'](_0x404203,_0x560669);
_0x5e6017&&!_0xf3ba1c&&0x0<_0x560669['length']&&0x1<_0x387e5a+_0x706ae5['length']&&_0x411843['uniqueSort'](_0x404203);

}return _0x5e6017&&(_0x5beacc=_0x1ff688,_0x52ad2e=_0x3a8339),_0x5e7217;

},_0x461ca7=_0x8e9c7b?_0x586df4(_0x461ca7):_0x461ca7,_0x461ca7=_0x1ef843(_0x5f1e68,_0x461ca7);
_0x461ca7['selector']=_0x5f1e68;

}return _0x461ca7;

},_0x19ee3c=_0x411843['select']=function(_0x3764ca,_0x59152c,_0x4c132e,_0xe282a9){
var _0x48aa61,_0x1dcf6b,_0x4acf47,_0x3f35ca,_0x3437bb,_0x4bf964='function'==typeof _0x3764ca&&_0x3764ca,_0x1ce3f5=!_0xe282a9&&_0x459394(_0x3764ca=_0x4bf964['selector']||_0x3764ca);
if(_0x4c132e=_0x4c132e||[],0x1===_0x1ce3f5['length']){
if(_0x1dcf6b=_0x1ce3f5[0x0]=_0x1ce3f5[0x0]['slice'](0x0),0x2<_0x1dcf6b['length']&&'ID'===(_0x4acf47=_0x1dcf6b[0x0])['type']&&0x9===_0x59152c['nodeType']&&_0x338839&&_0xdfa166['relative'][_0x1dcf6b[0x1]['type']]){
if(_0x59152c=(_0xdfa166['find']['ID'](_0x4acf47['matches'][0x0]['replace'](_0x40dc85,_0xf89166),_0x59152c)||[])[0x0],!_0x59152c)return _0x4c132e;
_0x4bf964&&(_0x59152c=_0x59152c['parentNode']);
_0x3764ca=_0x3764ca['slice'](_0x1dcf6b['shift']()['value']['length']);

}for(_0x48aa61=_0x10defb['needsContext']['test'](_0x3764ca)?0x0:_0x1dcf6b['length'];
_0x48aa61--&&!(_0x4acf47=_0x1dcf6b[_0x48aa61],_0xdfa166['relative'][_0x3f35ca=_0x4acf47['type']]);
)if((_0x3437bb=_0xdfa166['find'][_0x3f35ca])&&(_0xe282a9=_0x3437bb(_0x4acf47['matches'][0x0]['replace'](_0x40dc85,_0xf89166),_0x11423d['test'](_0x1dcf6b[0x0]['type'])&&_0x6d0d3b(_0x59152c['parentNode'])||_0x59152c))){
if(_0x1dcf6b['splice'](_0x48aa61,0x1),_0x3764ca=_0xe282a9['length']&&_0x217c0a(_0x1dcf6b),!_0x3764ca)return _0x578d0b['apply'](_0x4c132e,_0xe282a9),_0x4c132e;
break;

}
}return(_0x4bf964||_0x5a246c(_0x3764ca,_0x1ce3f5))(_0xe282a9,_0x59152c,!_0x338839,_0x4c132e,!_0x59152c||_0x11423d['test'](_0x3764ca)&&_0x6d0d3b(_0x59152c['parentNode'])||_0x59152c),_0x4c132e;

},_0x344561['sortStable']=_0xc624a4['split']('')['sort'](_0x49c7b0)['join']('')===_0xc624a4,_0x344561['detectDuplicates']=!!_0x470255,_0x5484e9(),_0x344561['sortDetached']=_0x54a1dd(function(_0x283357){
return 0x1&_0x283357['compareDocumentPosition'](_0x54eef7['createElement']('fieldset'));

}),_0x54a1dd(function(_0x5eb8a5){
return _0x5eb8a5['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x5eb8a5['firstChild']['getAttribute']('href');

})||_0x242a27('type|href|height|width',function(_0x32b4ec,_0x4861b7,_0x2c091c){
if(!_0x2c091c)return _0x32b4ec['getAttribute'](_0x4861b7,'type'===_0x4861b7['toLowerCase']()?0x1:0x2);

}),_0x344561['attributes']&&_0x54a1dd(function(_0x24ec0b){
return _0x24ec0b['innerHTML']='<input/>',_0x24ec0b['firstChild']['setAttribute']('value',''),''===_0x24ec0b['firstChild']['getAttribute']('value');

})||_0x242a27('value',function(_0x34ff3e,_0x521f51,_0xc5c489){
if(!_0xc5c489&&'input'===_0x34ff3e['nodeName']['toLowerCase']())return _0x34ff3e['defaultValue'];

}),_0x54a1dd(function(_0x12748f){
return null==_0x12748f['getAttribute']('disabled');

})||_0x242a27('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x12f2a0,_0x12bedc,_0x3f2997){
var _0xfbb29b;
if(!_0x3f2997)return!0x0===_0x12f2a0[_0x12bedc]?_0x12bedc['toLowerCase']():(_0xfbb29b=_0x12f2a0['getAttributeNode'](_0x12bedc))&&_0xfbb29b['specified']?_0xfbb29b['value']:null;

}),_0x411843);
_0xc1013a['find']=_0x48cf3f;
_0xc1013a['expr']=_0x48cf3f['selectors'];
_0xc1013a['expr'][':']=_0xc1013a['expr']['pseudos'];
_0xc1013a['uniqueSort']=_0xc1013a['unique']=_0x48cf3f['uniqueSort'];
_0xc1013a['text']=_0x48cf3f['getText'];
_0xc1013a['isXMLDoc']=_0x48cf3f['isXML'];
_0xc1013a['contains']=_0x48cf3f['contains'];
_0xc1013a['escapeSelector']=_0x48cf3f['escape'];
var _0x5c8ad6=function(_0x3bc683,_0x180b46,_0x2ac32a){
for(var _0x128003=[],_0x49ca4d=void 0x0!==_0x2ac32a;
(_0x3bc683=_0x3bc683[_0x180b46])&&0x9!==_0x3bc683['nodeType'];
)if(0x1===_0x3bc683['nodeType']){
if(_0x49ca4d&&_0xc1013a(_0x3bc683)['is'](_0x2ac32a))break;
_0x128003['push'](_0x3bc683);

}return _0x128003;

},_0x3033c4=function(_0x21820c,_0x43d913){
for(var _0x1e27e0=[];
_0x21820c;
_0x21820c=_0x21820c['nextSibling'])0x1===_0x21820c['nodeType']&&_0x21820c!==_0x43d913&&_0x1e27e0['push'](_0x21820c);
return _0x1e27e0;

},_0x3ec337=_0xc1013a['expr']['match']['needsContext'],_0x4eb7ef=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x1929a8=/^.[^:#\[\.,]*$/;
_0xc1013a['filter']=function(_0x41ff3b,_0x308c44,_0x5a16c1){
var _0x4c3611=_0x308c44[0x0];
return _0x5a16c1&&(_0x41ff3b=':not('+_0x41ff3b+')'),0x1===_0x308c44['length']&&0x1===_0x4c3611['nodeType']?_0xc1013a['find']['matchesSelector'](_0x4c3611,_0x41ff3b)?[_0x4c3611]:[]:_0xc1013a['find']['matches'](_0x41ff3b,_0xc1013a['grep'](_0x308c44,function(_0x36a1ab){
return 0x1===_0x36a1ab['nodeType'];

}));

};
_0xc1013a['fn']['extend']({
'find':function(_0x4648b0){
var _0x40b6a4,_0x4c7b9b,_0x187838=this['length'],_0x48edd4=this;
if('string'!=typeof _0x4648b0)return this['pushStack'](_0xc1013a(_0x4648b0)['filter'](function(){
for(_0x40b6a4=0x0;
_0x40b6a4<_0x187838;
_0x40b6a4++)if(_0xc1013a['contains'](_0x48edd4[_0x40b6a4],this))return!0x0;

}));
_0x4c7b9b=this['pushStack']([]);
for(_0x40b6a4=0x0;
_0x40b6a4<_0x187838;
_0x40b6a4++)_0xc1013a['find'](_0x4648b0,_0x48edd4[_0x40b6a4],_0x4c7b9b);
return 0x1<_0x187838?_0xc1013a['uniqueSort'](_0x4c7b9b):_0x4c7b9b;

},'filter':function(_0x42e815){
return this['pushStack'](_0x287d90(this,_0x42e815||[],!0x1));

},'not':function(_0x4fc7d1){
return this['pushStack'](_0x287d90(this,_0x4fc7d1||[],!0x0));

},'is':function(_0x7536af){
return!!_0x287d90(this,'string'==typeof _0x7536af&&_0x3ec337['test'](_0x7536af)?_0xc1013a(_0x7536af):_0x7536af||[],!0x1)['length'];

}
});
var _0x2ab3a9,_0x47aa3c=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0xc1013a['fn']['init']=function(_0x3e8b15,_0xfd8b68,_0x14a8f5){
var _0x2ddf55,_0x2e71bd;
if(!_0x3e8b15)return this;
if(_0x14a8f5=_0x14a8f5||_0x2ab3a9,'string'==typeof _0x3e8b15){
if(_0x2ddf55='<'===_0x3e8b15[0x0]&&'>'===_0x3e8b15[_0x3e8b15['length']-0x1]&&0x3<=_0x3e8b15['length']?[null,_0x3e8b15,null]:_0x47aa3c['exec'](_0x3e8b15),!_0x2ddf55||!_0x2ddf55[0x1]&&_0xfd8b68)return!_0xfd8b68||_0xfd8b68['jquery']?(_0xfd8b68||_0x14a8f5)['find'](_0x3e8b15):this['constructor'](_0xfd8b68)['find'](_0x3e8b15);
if(_0x2ddf55[0x1]){
if(_0xfd8b68=_0xfd8b68 instanceof _0xc1013a?_0xfd8b68[0x0]:_0xfd8b68,_0xc1013a['merge'](this,_0xc1013a['parseHTML'](_0x2ddf55[0x1],_0xfd8b68&&_0xfd8b68['nodeType']?_0xfd8b68['ownerDocument']||_0xfd8b68:_0x2c5431,!0x0)),_0x4eb7ef['test'](_0x2ddf55[0x1])&&_0xc1013a['isPlainObject'](_0xfd8b68))for(_0x2ddf55 in _0xfd8b68)_0xc1013a['isFunction'](this[_0x2ddf55])?this[_0x2ddf55](_0xfd8b68[_0x2ddf55]):this['attr'](_0x2ddf55,_0xfd8b68[_0x2ddf55]);
return this;

}return _0x2e71bd=_0x2c5431['getElementById'](_0x2ddf55[0x2]),_0x2e71bd&&(this[0x0]=_0x2e71bd,this['length']=0x1),this;

}return _0x3e8b15['nodeType']?(this[0x0]=_0x3e8b15,this['length']=0x1,this):_0xc1013a['isFunction'](_0x3e8b15)?void 0x0!==_0x14a8f5['ready']?_0x14a8f5['ready'](_0x3e8b15):_0x3e8b15(_0xc1013a):_0xc1013a['makeArray'](_0x3e8b15,this);

})['prototype']=_0xc1013a['fn'];
_0x2ab3a9=_0xc1013a(_0x2c5431);
var _0x1ba105=/^(?:parents|prev(?:Until|All))/,_0x2dc074={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0xc1013a['fn']['extend']({
'has':function(_0x3bed67){
var _0x1a1c84=_0xc1013a(_0x3bed67,this),_0x2e406b=_0x1a1c84['length'];
return this['filter'](function(){
for(var _0x5d142e=0x0;
_0x5d142e<_0x2e406b;
_0x5d142e++)if(_0xc1013a['contains'](this,_0x1a1c84[_0x5d142e]))return!0x0;

});

},'closest':function(_0x173a5c,_0x123bd7){
var _0x2a4d03,_0x1aa040=0x0,_0x5316ff=this['length'],_0x514f82=[],_0x7db1e0='string'!=typeof _0x173a5c&&_0xc1013a(_0x173a5c);
if(!_0x3ec337['test'](_0x173a5c))for(;
_0x1aa040<_0x5316ff;
_0x1aa040++)for(_0x2a4d03=this[_0x1aa040];
_0x2a4d03&&_0x2a4d03!==_0x123bd7;
_0x2a4d03=_0x2a4d03['parentNode'])if(0xb>_0x2a4d03['nodeType']&&(_0x7db1e0?-0x1<_0x7db1e0['index'](_0x2a4d03):0x1===_0x2a4d03['nodeType']&&_0xc1013a['find']['matchesSelector'](_0x2a4d03,_0x173a5c))){
_0x514f82['push'](_0x2a4d03);
break;

}return this['pushStack'](0x1<_0x514f82['length']?_0xc1013a['uniqueSort'](_0x514f82):_0x514f82);

},'index':function(_0x128844){
return _0x128844?'string'==typeof _0x128844?_0x478271['call'](_0xc1013a(_0x128844),this[0x0]):_0x478271['call'](this,_0x128844['jquery']?_0x128844[0x0]:_0x128844):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x29de8f,_0x4005b2){
return this['pushStack'](_0xc1013a['uniqueSort'](_0xc1013a['merge'](this['get'](),_0xc1013a(_0x29de8f,_0x4005b2))));

},'addBack':function(_0x1a2886){
return this['add'](null==_0x1a2886?this['prevObject']:this['prevObject']['filter'](_0x1a2886));

}
});
_0xc1013a['each']({
'parent':function(_0x4f5aef){
return(_0x4f5aef=_0x4f5aef['parentNode'])&&0xb!==_0x4f5aef['nodeType']?_0x4f5aef:null;

},'parents':function(_0x422387){
return _0x5c8ad6(_0x422387,'parentNode');

},'parentsUntil':function(_0x3ed62b,_0xec0992,_0x45f77b){
return _0x5c8ad6(_0x3ed62b,'parentNode',_0x45f77b);

},'next':function(_0x232031){
return _0x5c5cbe(_0x232031,'nextSibling');

},'prev':function(_0x41f95d){
return _0x5c5cbe(_0x41f95d,'previousSibling');

},'nextAll':function(_0x43d61a){
return _0x5c8ad6(_0x43d61a,'nextSibling');

},'prevAll':function(_0xb7c8c1){
return _0x5c8ad6(_0xb7c8c1,'previousSibling');

},'nextUntil':function(_0x178d77,_0x32da3b,_0x57a3cf){
return _0x5c8ad6(_0x178d77,'nextSibling',_0x57a3cf);

},'prevUntil':function(_0x2f1dae,_0x470df8,_0x194e59){
return _0x5c8ad6(_0x2f1dae,'previousSibling',_0x194e59);

},'siblings':function(_0x5280ad){
return _0x3033c4((_0x5280ad['parentNode']||{

})['firstChild'],_0x5280ad);

},'children':function(_0x5c4782){
return _0x3033c4(_0x5c4782['firstChild']);

},'contents':function(_0x1c375a){
return _0x5d2b70(_0x1c375a,'iframe')?_0x1c375a['contentDocument']:(_0x5d2b70(_0x1c375a,'template')&&(_0x1c375a=_0x1c375a['content']||_0x1c375a),_0xc1013a['merge']([],_0x1c375a['childNodes']));

}
},function(_0x2c6e47,_0x36a5c5){
_0xc1013a['fn'][_0x2c6e47]=function(_0x3fb2cf,_0xb5c6fb){
var _0x391711=_0xc1013a['map'](this,_0x36a5c5,_0x3fb2cf);
return'Until'!==_0x2c6e47['slice'](-0x5)&&(_0xb5c6fb=_0x3fb2cf),_0xb5c6fb&&'string'==typeof _0xb5c6fb&&(_0x391711=_0xc1013a['filter'](_0xb5c6fb,_0x391711)),0x1<this['length']&&(_0x2dc074[_0x2c6e47]||_0xc1013a['uniqueSort'](_0x391711),_0x1ba105['test'](_0x2c6e47)&&_0x391711['reverse']()),this['pushStack'](_0x391711);

};

});
var _0x1a74ff=/[^\x20\t\r\n\f]+/g;
_0xc1013a['Callbacks']=function(_0x52ba91){
var _0x5f5c1a;
if('string'==typeof _0x52ba91){
var _0x5b1704={

};
_0x5f5c1a=(_0xc1013a['each'](_0x52ba91['match'](_0x1a74ff)||[],function(_0x57c86f,_0x57d8bc){
_0x5b1704[_0x57d8bc]=!0x0;

}),_0x5b1704);

}else _0x5f5c1a=_0xc1013a['extend']({

},_0x52ba91);
_0x52ba91=_0x5f5c1a;
var _0x3f1d19,_0xed87f3,_0x2fe615,_0x3b15b7,_0x40a3fb=[],_0xe3d790=[],_0x123ece=-0x1,_0x58699a=function(){
_0x3b15b7=_0x3b15b7||_0x52ba91['once'];
for(_0x2fe615=_0x3f1d19=!0x0;
_0xe3d790['length'];
_0x123ece=-0x1)for(_0xed87f3=_0xe3d790['shift']();
++_0x123ece<_0x40a3fb['length'];
)!0x1===_0x40a3fb[_0x123ece]['apply'](_0xed87f3[0x0],_0xed87f3[0x1])&&_0x52ba91['stopOnFalse']&&(_0x123ece=_0x40a3fb['length'],_0xed87f3=!0x1);
_0x52ba91['memory']||(_0xed87f3=!0x1);
_0x3f1d19=!0x1;
_0x3b15b7&&(_0x40a3fb=_0xed87f3?[]:'');

},_0x357bc8={
'add':function(){
return _0x40a3fb&&(_0xed87f3&&!_0x3f1d19&&(_0x123ece=_0x40a3fb['length']-0x1,_0xe3d790['push'](_0xed87f3)),function _0x3a096e(_0x27bf8a){
_0xc1013a['each'](_0x27bf8a,function(_0x14fde4,_0x15e068){
_0xc1013a['isFunction'](_0x15e068)?_0x52ba91['unique']&&_0x357bc8['has'](_0x15e068)||_0x40a3fb['push'](_0x15e068):_0x15e068&&_0x15e068['length']&&'string'!==_0xc1013a['type'](_0x15e068)&&_0x3a096e(_0x15e068);

});

}(arguments),_0xed87f3&&!_0x3f1d19&&_0x58699a()),this;

},'remove':function(){
return _0xc1013a['each'](arguments,function(_0x55eab9,_0x5ccade){
for(var _0x1de194;
-0x1<(_0x1de194=_0xc1013a['inArray'](_0x5ccade,_0x40a3fb,_0x1de194));
)_0x40a3fb['splice'](_0x1de194,0x1),_0x1de194<=_0x123ece&&_0x123ece--;

}),this;

},'has':function(_0x36bf01){
return _0x36bf01?-0x1<_0xc1013a['inArray'](_0x36bf01,_0x40a3fb):0x0<_0x40a3fb['length'];

},'empty':function(){
return _0x40a3fb&&(_0x40a3fb=[]),this;

},'disable':function(){
return _0x3b15b7=_0xe3d790=[],_0x40a3fb=_0xed87f3='',this;

},'disabled':function(){
return!_0x40a3fb;

},'lock':function(){
return _0x3b15b7=_0xe3d790=[],_0xed87f3||_0x3f1d19||(_0x40a3fb=_0xed87f3=''),this;

},'locked':function(){
return!!_0x3b15b7;

},'fireWith':function(_0x41bd82,_0x589070){
return _0x3b15b7||(_0x589070=_0x589070||[],_0x589070=[_0x41bd82,_0x589070['slice']?_0x589070['slice']():_0x589070],_0xe3d790['push'](_0x589070),_0x3f1d19||_0x58699a()),this;

},'fire':function(){
return _0x357bc8['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x2fe615;

}
};
return _0x357bc8;

};
_0xc1013a['extend']({
'Deferred':function(_0x2e1c9c){
var _0x338be9=[['notify','progress',_0xc1013a['Callbacks']('memory'),_0xc1013a['Callbacks']('memory'),0x2],['resolve','done',_0xc1013a['Callbacks']('once\x20memory'),_0xc1013a['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0xc1013a['Callbacks']('once\x20memory'),_0xc1013a['Callbacks']('once\x20memory'),0x1,'rejected']],_0x48ce51='pending',_0x3589b8={
'state':function(){
return _0x48ce51;

},'always':function(){
return _0x5c7e0d['done'](arguments)['fail'](arguments),this;

},'catch':function(_0xb12747){
return _0x3589b8['then'](null,_0xb12747);

},'pipe':function(){
var _0x29d7e1=arguments;
return _0xc1013a['Deferred'](function(_0x513ce1){
_0xc1013a['each'](_0x338be9,function(_0x55afe0,_0x59ca3e){
var _0x3d3d5e=_0xc1013a['isFunction'](_0x29d7e1[_0x59ca3e[0x4]])&&_0x29d7e1[_0x59ca3e[0x4]];
_0x5c7e0d[_0x59ca3e[0x1]](function(){
var _0x22a5ca=_0x3d3d5e&&_0x3d3d5e['apply'](this,arguments);
_0x22a5ca&&_0xc1013a['isFunction'](_0x22a5ca['promise'])?_0x22a5ca['promise']()['progress'](_0x513ce1['notify'])['done'](_0x513ce1['resolve'])['fail'](_0x513ce1['reject']):_0x513ce1[_0x59ca3e[0x0]+'With'](this,_0x3d3d5e?[_0x22a5ca]:arguments);

});

});
_0x29d7e1=null;

})['promise']();

},'then':function(_0x5b7970,_0x393b16,_0x179664){
function _0x4aa15f(_0x5df181,_0x216d35,_0x376eff,_0x186556){
return function(){
var _0x516168=this,_0x1b8319=arguments,_0x4e3ef3=function(){
var _0x5d332b,_0x2d92d9;
if(!(_0x5df181<_0x2221a1)){
if(_0x5d332b=_0x376eff['apply'](_0x516168,_0x1b8319),_0x5d332b===_0x216d35['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x2d92d9=_0x5d332b&&('object'==typeof _0x5d332b||'function'==typeof _0x5d332b)&&_0x5d332b['then'];
_0xc1013a['isFunction'](_0x2d92d9)?_0x186556?_0x2d92d9['call'](_0x5d332b,_0x4aa15f(_0x2221a1,_0x216d35,_0x428de9,_0x186556),_0x4aa15f(_0x2221a1,_0x216d35,_0x1f7cbb,_0x186556)):(_0x2221a1++,_0x2d92d9['call'](_0x5d332b,_0x4aa15f(_0x2221a1,_0x216d35,_0x428de9,_0x186556),_0x4aa15f(_0x2221a1,_0x216d35,_0x1f7cbb,_0x186556),_0x4aa15f(_0x2221a1,_0x216d35,_0x428de9,_0x216d35['notifyWith']))):(_0x376eff!==_0x428de9&&(_0x516168=void 0x0,_0x1b8319=[_0x5d332b]),(_0x186556||_0x216d35['resolveWith'])(_0x516168,_0x1b8319));

}
},_0xa602fe=_0x186556?_0x4e3ef3:function(){
try{
_0x4e3ef3();

}catch(_0x1a448b){
_0xc1013a['Deferred']['exceptionHook']&&_0xc1013a['Deferred']['exceptionHook'](_0x1a448b,_0xa602fe['stackTrace']),_0x5df181+0x1>=_0x2221a1&&(_0x376eff!==_0x1f7cbb&&(_0x516168=void 0x0,_0x1b8319=[_0x1a448b]),_0x216d35['rejectWith'](_0x516168,_0x1b8319));

}
};
_0x5df181?_0xa602fe():(_0xc1013a['Deferred']['getStackHook']&&(_0xa602fe['stackTrace']=_0xc1013a['Deferred']['getStackHook']()),_0x4bfee2['setTimeout'](_0xa602fe));

};

}var _0x2221a1=0x0;
return _0xc1013a['Deferred'](function(_0x18d697){
_0x338be9[0x0][0x3]['add'](_0x4aa15f(0x0,_0x18d697,_0xc1013a['isFunction'](_0x179664)?_0x179664:_0x428de9,_0x18d697['notifyWith']));
_0x338be9[0x1][0x3]['add'](_0x4aa15f(0x0,_0x18d697,_0xc1013a['isFunction'](_0x5b7970)?_0x5b7970:_0x428de9));
_0x338be9[0x2][0x3]['add'](_0x4aa15f(0x0,_0x18d697,_0xc1013a['isFunction'](_0x393b16)?_0x393b16:_0x1f7cbb));

})['promise']();

},'promise':function(_0x10171b){
return null!=_0x10171b?_0xc1013a['extend'](_0x10171b,_0x3589b8):_0x3589b8;

}
},_0x5c7e0d={

};
return _0xc1013a['each'](_0x338be9,function(_0x506470,_0x4f1224){
var _0xd67b0f=_0x4f1224[0x2],_0x558bfe=_0x4f1224[0x5];
_0x3589b8[_0x4f1224[0x1]]=_0xd67b0f['add'];
_0x558bfe&&_0xd67b0f['add'](function(){
_0x48ce51=_0x558bfe;

},_0x338be9[0x3-_0x506470][0x2]['disable'],_0x338be9[0x0][0x2]['lock']);
_0xd67b0f['add'](_0x4f1224[0x3]['fire']);
_0x5c7e0d[_0x4f1224[0x0]]=function(){
return _0x5c7e0d[_0x4f1224[0x0]+'With'](this===_0x5c7e0d?void 0x0:this,arguments),this;

};
_0x5c7e0d[_0x4f1224[0x0]+'With']=_0xd67b0f['fireWith'];

}),_0x3589b8['promise'](_0x5c7e0d),_0x2e1c9c&&_0x2e1c9c['call'](_0x5c7e0d,_0x5c7e0d),_0x5c7e0d;

},'when':function(_0x2df502){
var _0x2e14ad=arguments['length'],_0x511e00=_0x2e14ad,_0xc21f5f=Array(_0x511e00),_0x133191=_0x52ce2c['call'](arguments),_0x4646b4=_0xc1013a['Deferred'](),_0x12f0e5=function(_0x179b09){
return function(_0x9887fb){
_0xc21f5f[_0x179b09]=this;
_0x133191[_0x179b09]=0x1<arguments['length']?_0x52ce2c['call'](arguments):_0x9887fb;
--_0x2e14ad||_0x4646b4['resolveWith'](_0xc21f5f,_0x133191);

};

};
if(0x1>=_0x2e14ad&&(_0x21cd5a(_0x2df502,_0x4646b4['done'](_0x12f0e5(_0x511e00))['resolve'],_0x4646b4['reject'],!_0x2e14ad),'pending'===_0x4646b4['state']()||_0xc1013a['isFunction'](_0x133191[_0x511e00]&&_0x133191[_0x511e00]['then'])))return _0x4646b4['then']();
for(;
_0x511e00--;
)_0x21cd5a(_0x133191[_0x511e00],_0x12f0e5(_0x511e00),_0x4646b4['reject']);
return _0x4646b4['promise']();

}
});
var _0x2818c1=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0xc1013a['Deferred']['exceptionHook']=function(_0x14eaba,_0x51b890){
_0x4bfee2['console']&&_0x4bfee2['console']['warn']&&_0x14eaba&&_0x2818c1['test'](_0x14eaba['name'])&&_0x4bfee2['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x14eaba['message'],_0x14eaba['stack'],_0x51b890);

};
_0xc1013a['readyException']=function(_0x7ecb54){
_0x4bfee2['setTimeout'](function(){
throw _0x7ecb54;

});

};
var _0xd5586f=_0xc1013a['Deferred']();
_0xc1013a['fn']['ready']=function(_0x40c00c){
return _0xd5586f['then'](_0x40c00c)['catch'](function(_0xeb8c1e){
_0xc1013a['readyException'](_0xeb8c1e);

}),this;

};
_0xc1013a['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x5e2a0a){
(!0x0===_0x5e2a0a?--_0xc1013a['readyWait']:_0xc1013a['isReady'])||(_0xc1013a['isReady']=!0x0,!0x0!==_0x5e2a0a&&0x0<--_0xc1013a['readyWait']||_0xd5586f['resolveWith'](_0x2c5431,[_0xc1013a]));

}
});
_0xc1013a['ready']['then']=_0xd5586f['then'];
'complete'===_0x2c5431['readyState']||'loading'!==_0x2c5431['readyState']&&!_0x2c5431['documentElement']['doScroll']?_0x4bfee2['setTimeout'](_0xc1013a['ready']):(_0x2c5431['addEventListener']('DOMContentLoaded',_0x53a6b4),_0x4bfee2['addEventListener']('load',_0x53a6b4));
var _0x591439=function(_0x150361,_0x4f3d3d,_0x2777c0,_0x16087c,_0x508214,_0x52d745,_0x4c46b1){
var _0xafbb11=0x0,_0x2604fb=_0x150361['length'],_0x63b301=null==_0x2777c0;
if('object'===_0xc1013a['type'](_0x2777c0))for(_0xafbb11 in(_0x508214=!0x0,_0x2777c0))_0x591439(_0x150361,_0x4f3d3d,_0xafbb11,_0x2777c0[_0xafbb11],!0x0,_0x52d745,_0x4c46b1);
else if(void 0x0!==_0x16087c&&(_0x508214=!0x0,_0xc1013a['isFunction'](_0x16087c)||(_0x4c46b1=!0x0),_0x63b301&&(_0x4c46b1?(_0x4f3d3d['call'](_0x150361,_0x16087c),_0x4f3d3d=null):(_0x63b301=_0x4f3d3d,_0x4f3d3d=function(_0x1c1f36,_0x573e6f,_0x5395d6){
return _0x63b301['call'](_0xc1013a(_0x1c1f36),_0x5395d6);

})),_0x4f3d3d))for(;
_0xafbb11<_0x2604fb;
_0xafbb11++)_0x4f3d3d(_0x150361[_0xafbb11],_0x2777c0,_0x4c46b1?_0x16087c:_0x16087c['call'](_0x150361[_0xafbb11],_0xafbb11,_0x4f3d3d(_0x150361[_0xafbb11],_0x2777c0)));
return _0x508214?_0x150361:_0x63b301?_0x4f3d3d['call'](_0x150361):_0x2604fb?_0x4f3d3d(_0x150361[0x0],_0x2777c0):_0x52d745;

},_0x4761b3=function(_0x1a4b30){
return 0x1===_0x1a4b30['nodeType']||0x9===_0x1a4b30['nodeType']||!+_0x1a4b30['nodeType'];

};
_0x3c5697['uid']=0x1;
_0x3c5697['prototype']={
'cache':function(_0x36cf58){
var _0x4159ab=_0x36cf58[this['expando']];
return _0x4159ab||(_0x4159ab={

},_0x4761b3(_0x36cf58)&&(_0x36cf58['nodeType']?_0x36cf58[this['expando']]=_0x4159ab:Object['defineProperty'](_0x36cf58,this['expando'],{
'value':_0x4159ab,'configurable':!0x0
}))),_0x4159ab;

},'set':function(_0x1f9621,_0x38071a,_0x9500d3){
var _0x144037;
_0x1f9621=this['cache'](_0x1f9621);
if('string'==typeof _0x38071a)_0x1f9621[_0xc1013a['camelCase'](_0x38071a)]=_0x9500d3;
else for(_0x144037 in _0x38071a)_0x1f9621[_0xc1013a['camelCase'](_0x144037)]=_0x38071a[_0x144037];
return _0x1f9621;

},'get':function(_0x1c7654,_0x365961){
return void 0x0===_0x365961?this['cache'](_0x1c7654):_0x1c7654[this['expando']]&&_0x1c7654[this['expando']][_0xc1013a['camelCase'](_0x365961)];

},'access':function(_0x14da17,_0xa10554,_0x4c2201){
return void 0x0===_0xa10554||_0xa10554&&'string'==typeof _0xa10554&&void 0x0===_0x4c2201?this['get'](_0x14da17,_0xa10554):(this['set'](_0x14da17,_0xa10554,_0x4c2201),void 0x0!==_0x4c2201?_0x4c2201:_0xa10554);

},'remove':function(_0x59ea77,_0x525883){
var _0x1f22e3,_0x1cf952=_0x59ea77[this['expando']];
if(void 0x0!==_0x1cf952){
if(void 0x0!==_0x525883){
Array['isArray'](_0x525883)?_0x525883=_0x525883['map'](_0xc1013a['camelCase']):(_0x525883=_0xc1013a['camelCase'](_0x525883),_0x525883=_0x525883 in _0x1cf952?[_0x525883]:_0x525883['match'](_0x1a74ff)||[]);
for(_0x1f22e3=_0x525883['length'];
_0x1f22e3--;
)delete _0x1cf952[_0x525883[_0x1f22e3]];

}(void 0x0===_0x525883||_0xc1013a['isEmptyObject'](_0x1cf952))&&(_0x59ea77['nodeType']?_0x59ea77[this['expando']]=void 0x0:delete _0x59ea77[this['expando']]);

}
},'hasData':function(_0x1e906c){
_0x1e906c=_0x1e906c[this['expando']];
return void 0x0!==_0x1e906c&&!_0xc1013a['isEmptyObject'](_0x1e906c);

}
};
var _0x3b5cd7=new _0x3c5697(),_0x549664=new _0x3c5697(),_0x5c3220=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x34421c=/[A-Z]/g;
_0xc1013a['extend']({
'hasData':function(_0x40cd24){
return _0x549664['hasData'](_0x40cd24)||_0x3b5cd7['hasData'](_0x40cd24);

},'data':function(_0x13227c,_0x5af431,_0x53a079){
return _0x549664['access'](_0x13227c,_0x5af431,_0x53a079);

},'removeData':function(_0xf307dc,_0x3fcbda){
_0x549664['remove'](_0xf307dc,_0x3fcbda);

},'_data':function(_0x2234f2,_0x59dc54,_0xf2d5dc){
return _0x3b5cd7['access'](_0x2234f2,_0x59dc54,_0xf2d5dc);

},'_removeData':function(_0x2a96af,_0x50a2c0){
_0x3b5cd7['remove'](_0x2a96af,_0x50a2c0);

}
});
_0xc1013a['fn']['extend']({
'data':function(_0x597efc,_0x37a52c){
var _0x2be860,_0x2869de,_0x197b3d,_0x5e3a38=this[0x0],_0x4e3542=_0x5e3a38&&_0x5e3a38['attributes'];
if(void 0x0===_0x597efc){
if(this['length']&&(_0x197b3d=_0x549664['get'](_0x5e3a38),0x1===_0x5e3a38['nodeType']&&!_0x3b5cd7['get'](_0x5e3a38,'hasDataAttrs'))){
for(_0x2be860=_0x4e3542['length'];
_0x2be860--;
)_0x4e3542[_0x2be860]&&(_0x2869de=_0x4e3542[_0x2be860]['name'],0x0===_0x2869de['indexOf']('data-')&&(_0x2869de=_0xc1013a['camelCase'](_0x2869de['slice'](0x5)),_0x2bb828(_0x5e3a38,_0x2869de,_0x197b3d[_0x2869de])));
_0x3b5cd7['set'](_0x5e3a38,'hasDataAttrs',!0x0);

}return _0x197b3d;

}return'object'==typeof _0x597efc?this['each'](function(){
_0x549664['set'](this,_0x597efc);

}):_0x591439(this,function(_0x1f5fef){
var _0x40cce0;
if(_0x5e3a38&&void 0x0===_0x1f5fef){
if((_0x40cce0=_0x549664['get'](_0x5e3a38,_0x597efc),void 0x0!==_0x40cce0)||(_0x40cce0=_0x2bb828(_0x5e3a38,_0x597efc),void 0x0!==_0x40cce0))return _0x40cce0;

}else this['each'](function(){
_0x549664['set'](this,_0x597efc,_0x1f5fef);

});

},null,_0x37a52c,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x4a65a9){
return this['each'](function(){
_0x549664['remove'](this,_0x4a65a9);

});

}
});
_0xc1013a['extend']({
'queue':function(_0x5571e1,_0x120a4a,_0xcb616a){
var _0x16068a;
if(_0x5571e1)return _0x120a4a=(_0x120a4a||'fx')+'queue',_0x16068a=_0x3b5cd7['get'](_0x5571e1,_0x120a4a),_0xcb616a&&(!_0x16068a||Array['isArray'](_0xcb616a)?_0x16068a=_0x3b5cd7['access'](_0x5571e1,_0x120a4a,_0xc1013a['makeArray'](_0xcb616a)):_0x16068a['push'](_0xcb616a)),_0x16068a||[];

},'dequeue':function(_0x1c44b4,_0x370d5e){
_0x370d5e=_0x370d5e||'fx';
var _0x2f01ef=_0xc1013a['queue'](_0x1c44b4,_0x370d5e),_0x27d571=_0x2f01ef['length'],_0x1029a2=_0x2f01ef['shift'](),_0x24e199=_0xc1013a['_queueHooks'](_0x1c44b4,_0x370d5e),_0x47a4d2=function(){
_0xc1013a['dequeue'](_0x1c44b4,_0x370d5e);

};
'inprogress'===_0x1029a2&&(_0x1029a2=_0x2f01ef['shift'](),_0x27d571--);
_0x1029a2&&('fx'===_0x370d5e&&_0x2f01ef['unshift']('inprogress'),delete _0x24e199['stop'],_0x1029a2['call'](_0x1c44b4,_0x47a4d2,_0x24e199));
!_0x27d571&&_0x24e199&&_0x24e199['empty']['fire']();

},'_queueHooks':function(_0x5c285e,_0x209f96){
var _0x1499f3=_0x209f96+'queueHooks';
return _0x3b5cd7['get'](_0x5c285e,_0x1499f3)||_0x3b5cd7['access'](_0x5c285e,_0x1499f3,{
'empty':_0xc1013a['Callbacks']('once\x20memory')['add'](function(){
_0x3b5cd7['remove'](_0x5c285e,[_0x209f96+'queue',_0x1499f3]);

})
});

}
});
_0xc1013a['fn']['extend']({
'queue':function(_0x40ec33,_0xbe2e0c){
var _0x4cf0b2=0x2;
return'string'!=typeof _0x40ec33&&(_0xbe2e0c=_0x40ec33,_0x40ec33='fx',_0x4cf0b2--),arguments['length']<_0x4cf0b2?_0xc1013a['queue'](this[0x0],_0x40ec33):void 0x0===_0xbe2e0c?this:this['each'](function(){
var _0x41644e=_0xc1013a['queue'](this,_0x40ec33,_0xbe2e0c);
_0xc1013a['_queueHooks'](this,_0x40ec33);
'fx'===_0x40ec33&&'inprogress'!==_0x41644e[0x0]&&_0xc1013a['dequeue'](this,_0x40ec33);

});

},'dequeue':function(_0x42730b){
return this['each'](function(){
_0xc1013a['dequeue'](this,_0x42730b);

});

},'clearQueue':function(_0x5315f6){
return this['queue'](_0x5315f6||'fx',[]);

},'promise':function(_0x20c24c,_0x4cc8f8){
var _0x173c05,_0x2b93a9=0x1,_0x4f602d=_0xc1013a['Deferred'](),_0x415dc7=this,_0x2a2f82=this['length'],_0x57b3a1=function(){
--_0x2b93a9||_0x4f602d['resolveWith'](_0x415dc7,[_0x415dc7]);

};
'string'!=typeof _0x20c24c&&(_0x4cc8f8=_0x20c24c,_0x20c24c=void 0x0);
for(_0x20c24c=_0x20c24c||'fx';
_0x2a2f82--;
)(_0x173c05=_0x3b5cd7['get'](_0x415dc7[_0x2a2f82],_0x20c24c+'queueHooks'))&&_0x173c05['empty']&&(_0x2b93a9++,_0x173c05['empty']['add'](_0x57b3a1));
return _0x57b3a1(),_0x4f602d['promise'](_0x4cc8f8);

}
});
var _0x809a62=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x5c51f4=RegExp('^(?:([+-])=|)('+_0x809a62+')([a-z%]*)$','i'),_0x15b2fa=['Top','Right','Bottom','Left'],_0x456e4a=function(_0x4afcd6,_0x157f73){
return _0x4afcd6=_0x157f73||_0x4afcd6,'none'===_0x4afcd6['style']['display']||''===_0x4afcd6['style']['display']&&_0xc1013a['contains'](_0x4afcd6['ownerDocument'],_0x4afcd6)&&'none'===_0xc1013a['css'](_0x4afcd6,'display');

},_0xd6070a=function(_0x6031d4,_0x59077d,_0x1edc14,_0x5594c5){
var _0x43b130,_0x5c73d4={

};
for(_0x43b130 in _0x59077d)_0x5c73d4[_0x43b130]=_0x6031d4['style'][_0x43b130],_0x6031d4['style'][_0x43b130]=_0x59077d[_0x43b130];
_0x1edc14=_0x1edc14['apply'](_0x6031d4,_0x5594c5||[]);
for(_0x43b130 in _0x59077d)_0x6031d4['style'][_0x43b130]=_0x5c73d4[_0x43b130];
return _0x1edc14;

},_0x120f8b={

};
_0xc1013a['fn']['extend']({
'show':function(){
return _0x1ec9b2(this,!0x0);

},'hide':function(){
return _0x1ec9b2(this);

},'toggle':function(_0x3d7c4f){
return'boolean'==typeof _0x3d7c4f?_0x3d7c4f?this['show']():this['hide']():this['each'](function(){
_0x456e4a(this)?_0xc1013a(this)['show']():_0xc1013a(this)['hide']();

});

}
});
var _0x1f593e=/^(?:checkbox|radio)$/i,_0x408af7=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x353a93=/^$|\/(?:java|ecma)script/i,_0x4cbcfc={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x4cbcfc['optgroup']=_0x4cbcfc['option'];
_0x4cbcfc['tbody']=_0x4cbcfc['tfoot']=_0x4cbcfc['colgroup']=_0x4cbcfc['caption']=_0x4cbcfc['thead'];
_0x4cbcfc['th']=_0x4cbcfc['td'];
var _0x52cdad=/<|&#?\w+;
/,_0x754443=_0x2c5431['createDocumentFragment']()['appendChild'](_0x2c5431['createElement']('div')),_0x5ae69a=_0x2c5431['createElement']('input');
_0x5ae69a['setAttribute']('type','radio');
_0x5ae69a['setAttribute']('checked','checked');
_0x5ae69a['setAttribute']('name','t');
_0x754443['appendChild'](_0x5ae69a);
_0xf32ebe['checkClone']=_0x754443['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x754443['innerHTML']='<textarea>x</textarea>';
_0xf32ebe['noCloneChecked']=!!_0x754443['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x28953b=_0x2c5431['documentElement'],_0x525963=/^key/,_0x346db1=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x1c6b19=/^([^.]*)(?:\.(.+)|)/;
_0xc1013a['event']={
'global':{

},'add':function(_0x1d46c1,_0x312b0d,_0x3d6560,_0xa3656f,_0x153784){
var _0x2fdc08,_0x3bd7e2,_0x30920d,_0x27ef54,_0x363743,_0x535dfe,_0x15bc15,_0x1b3297,_0xea6e3e,_0x2a6806;
if(_0x363743=_0x3b5cd7['get'](_0x1d46c1)){
_0x3d6560['handler']&&(_0x2fdc08=_0x3d6560,_0x3d6560=_0x2fdc08['handler'],_0x153784=_0x2fdc08['selector']);
_0x153784&&_0xc1013a['find']['matchesSelector'](_0x28953b,_0x153784);
_0x3d6560['guid']||(_0x3d6560['guid']=_0xc1013a['guid']++);
(_0x27ef54=_0x363743['events'])||(_0x27ef54=_0x363743['events']={

});
(_0x3bd7e2=_0x363743['handle'])||(_0x3bd7e2=_0x363743['handle']=function(_0x5a097f){
return'undefined'!=typeof _0xc1013a&&_0xc1013a['event']['triggered']!==_0x5a097f['type']?_0xc1013a['event']['dispatch']['apply'](_0x1d46c1,arguments):void 0x0;

});
_0x312b0d=(_0x312b0d||'')['match'](_0x1a74ff)||[''];
for(_0x363743=_0x312b0d['length'];
_0x363743--;
)_0x30920d=_0x1c6b19['exec'](_0x312b0d[_0x363743])||[],_0xea6e3e=_0x2a6806=_0x30920d[0x1],_0x30920d=(_0x30920d[0x2]||'')['split']('.')['sort'](),_0xea6e3e&&(_0x15bc15=_0xc1013a['event']['special'][_0xea6e3e]||{

},_0xea6e3e=(_0x153784?_0x15bc15['delegateType']:_0x15bc15['bindType'])||_0xea6e3e,_0x15bc15=_0xc1013a['event']['special'][_0xea6e3e]||{

},_0x535dfe=_0xc1013a['extend']({
'type':_0xea6e3e,'origType':_0x2a6806,'data':_0xa3656f,'handler':_0x3d6560,'guid':_0x3d6560['guid'],'selector':_0x153784,'needsContext':_0x153784&&_0xc1013a['expr']['match']['needsContext']['test'](_0x153784),'namespace':_0x30920d['join']('.')
},_0x2fdc08),(_0x1b3297=_0x27ef54[_0xea6e3e])||(_0x1b3297=_0x27ef54[_0xea6e3e]=[],_0x1b3297['delegateCount']=0x0,_0x15bc15['setup']&&!0x1!==_0x15bc15['setup']['call'](_0x1d46c1,_0xa3656f,_0x30920d,_0x3bd7e2)||_0x1d46c1['addEventListener']&&_0x1d46c1['addEventListener'](_0xea6e3e,_0x3bd7e2)),_0x15bc15['add']&&(_0x15bc15['add']['call'](_0x1d46c1,_0x535dfe),_0x535dfe['handler']['guid']||(_0x535dfe['handler']['guid']=_0x3d6560['guid'])),_0x153784?_0x1b3297['splice'](_0x1b3297['delegateCount']++,0x0,_0x535dfe):_0x1b3297['push'](_0x535dfe),_0xc1013a['event']['global'][_0xea6e3e]=!0x0);

}
},'remove':function(_0x569bf0,_0x4fd912,_0x5677de,_0x3d3dad,_0x250a2b){
var _0xceb818,_0x2fa807,_0xa0cc8b,_0x129591,_0x25f4f2,_0x49d6c6,_0x4dc6f0,_0x22b4ec,_0x1d5208,_0x2e2c5b,_0x540ebd,_0x48a663=_0x3b5cd7['hasData'](_0x569bf0)&&_0x3b5cd7['get'](_0x569bf0);
if(_0x48a663&&(_0x129591=_0x48a663['events'])){
_0x4fd912=(_0x4fd912||'')['match'](_0x1a74ff)||[''];
for(_0x25f4f2=_0x4fd912['length'];
_0x25f4f2--;
)if(_0xa0cc8b=_0x1c6b19['exec'](_0x4fd912[_0x25f4f2])||[],_0x1d5208=_0x540ebd=_0xa0cc8b[0x1],_0x2e2c5b=(_0xa0cc8b[0x2]||'')['split']('.')['sort'](),_0x1d5208){
_0x4dc6f0=_0xc1013a['event']['special'][_0x1d5208]||{

};
_0x1d5208=(_0x3d3dad?_0x4dc6f0['delegateType']:_0x4dc6f0['bindType'])||_0x1d5208;
_0x22b4ec=_0x129591[_0x1d5208]||[];
_0xa0cc8b=_0xa0cc8b[0x2]&&RegExp('(^|\x5c.)'+_0x2e2c5b['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x2fa807=_0xceb818=_0x22b4ec['length'];
_0xceb818--;
)_0x49d6c6=_0x22b4ec[_0xceb818],!_0x250a2b&&_0x540ebd!==_0x49d6c6['origType']||_0x5677de&&_0x5677de['guid']!==_0x49d6c6['guid']||_0xa0cc8b&&!_0xa0cc8b['test'](_0x49d6c6['namespace'])||_0x3d3dad&&_0x3d3dad!==_0x49d6c6['selector']&&('**'!==_0x3d3dad||!_0x49d6c6['selector'])||(_0x22b4ec['splice'](_0xceb818,0x1),_0x49d6c6['selector']&&_0x22b4ec['delegateCount']--,_0x4dc6f0['remove']&&_0x4dc6f0['remove']['call'](_0x569bf0,_0x49d6c6));
_0x2fa807&&!_0x22b4ec['length']&&(_0x4dc6f0['teardown']&&!0x1!==_0x4dc6f0['teardown']['call'](_0x569bf0,_0x2e2c5b,_0x48a663['handle'])||_0xc1013a['removeEvent'](_0x569bf0,_0x1d5208,_0x48a663['handle']),delete _0x129591[_0x1d5208]);

}else for(_0x1d5208 in _0x129591)_0xc1013a['event']['remove'](_0x569bf0,_0x1d5208+_0x4fd912[_0x25f4f2],_0x5677de,_0x3d3dad,!0x0);
_0xc1013a['isEmptyObject'](_0x129591)&&_0x3b5cd7['remove'](_0x569bf0,'handle\x20events');

}
},'dispatch':function(_0x105e7c){
var _0x25a3aa=_0xc1013a['event']['fix'](_0x105e7c),_0xb050bb,_0x34d866,_0xaa4ef9,_0x4059f4,_0x51575d,_0x3729fe,_0xd28509=Array(arguments['length']);
_0x34d866=(_0x3b5cd7['get'](this,'events')||{

})[_0x25a3aa['type']]||[];
var _0x499fa1=_0xc1013a['event']['special'][_0x25a3aa['type']]||{

};
_0xd28509[0x0]=_0x25a3aa;
for(_0xb050bb=0x1;
_0xb050bb<arguments['length'];
_0xb050bb++)_0xd28509[_0xb050bb]=arguments[_0xb050bb];
if(_0x25a3aa['delegateTarget']=this,!_0x499fa1['preDispatch']||!0x1!==_0x499fa1['preDispatch']['call'](this,_0x25a3aa)){
_0x3729fe=_0xc1013a['event']['handlers']['call'](this,_0x25a3aa,_0x34d866);
for(_0xb050bb=0x0;
(_0x4059f4=_0x3729fe[_0xb050bb++])&&!_0x25a3aa['isPropagationStopped']();
){
_0x25a3aa['currentTarget']=_0x4059f4['elem'];
for(_0x34d866=0x0;
(_0x51575d=_0x4059f4['handlers'][_0x34d866++])&&!_0x25a3aa['isImmediatePropagationStopped']();
)_0x25a3aa['rnamespace']&&!_0x25a3aa['rnamespace']['test'](_0x51575d['namespace'])||(_0x25a3aa['handleObj']=_0x51575d,_0x25a3aa['data']=_0x51575d['data'],_0xaa4ef9=((_0xc1013a['event']['special'][_0x51575d['origType']]||{

})['handle']||_0x51575d['handler'])['apply'](_0x4059f4['elem'],_0xd28509),void 0x0!==_0xaa4ef9&&!0x1===(_0x25a3aa['result']=_0xaa4ef9)&&(_0x25a3aa['preventDefault'](),_0x25a3aa['stopPropagation']()));

}return _0x499fa1['postDispatch']&&_0x499fa1['postDispatch']['call'](this,_0x25a3aa),_0x25a3aa['result'];

}
},'handlers':function(_0x30c993,_0x2bcb65){
var _0x1f9e2e,_0x23d47a,_0x1841ad,_0x51233d,_0x510a6b,_0x29a762=[],_0x2e4d8a=_0x2bcb65['delegateCount'],_0x4253f3=_0x30c993['target'];
if(_0x2e4d8a&&_0x4253f3['nodeType']&&!('click'===_0x30c993['type']&&0x1<=_0x30c993['button']))for(;
_0x4253f3!==this;
_0x4253f3=_0x4253f3['parentNode']||this)if(0x1===_0x4253f3['nodeType']&&('click'!==_0x30c993['type']||!0x0!==_0x4253f3['disabled'])){
_0x51233d=[];
_0x510a6b={

};
for(_0x1f9e2e=0x0;
_0x1f9e2e<_0x2e4d8a;
_0x1f9e2e++)_0x23d47a=_0x2bcb65[_0x1f9e2e],_0x1841ad=_0x23d47a['selector']+'\x20',void 0x0===_0x510a6b[_0x1841ad]&&(_0x510a6b[_0x1841ad]=_0x23d47a['needsContext']?-0x1<_0xc1013a(_0x1841ad,this)['index'](_0x4253f3):_0xc1013a['find'](_0x1841ad,this,null,[_0x4253f3])['length']),_0x510a6b[_0x1841ad]&&_0x51233d['push'](_0x23d47a);
_0x51233d['length']&&_0x29a762['push']({
'elem':_0x4253f3,'handlers':_0x51233d
});

}return _0x4253f3=this,_0x2e4d8a<_0x2bcb65['length']&&_0x29a762['push']({
'elem':_0x4253f3,'handlers':_0x2bcb65['slice'](_0x2e4d8a)
}),_0x29a762;

},'addProp':function(_0x416fda,_0x304f0f){
Object['defineProperty'](_0xc1013a['Event']['prototype'],_0x416fda,{
'enumerable':!0x0,'configurable':!0x0,'get':_0xc1013a['isFunction'](_0x304f0f)?function(){
if(this['originalEvent'])return _0x304f0f(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x416fda];

},'set':function(_0x2226e1){
Object['defineProperty'](this,_0x416fda,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x2226e1
});

}
});

},'fix':function(_0x52bc10){
return _0x52bc10[_0xc1013a['expando']]?_0x52bc10:new _0xc1013a['Event'](_0x52bc10);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x42b5a7()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x42b5a7()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x5d2b70(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x4368ec){
return _0x5d2b70(_0x4368ec['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x34b3da){
void 0x0!==_0x34b3da['result']&&_0x34b3da['originalEvent']&&(_0x34b3da['originalEvent']['returnValue']=_0x34b3da['result']);

}
}
}
};
_0xc1013a['removeEvent']=function(_0x20d0cd,_0x1216a6,_0x2d86a8){
_0x20d0cd['removeEventListener']&&_0x20d0cd['removeEventListener'](_0x1216a6,_0x2d86a8);

};
_0xc1013a['Event']=function(_0x24a841,_0x437d1f){
return this instanceof _0xc1013a['Event']?(_0x24a841&&_0x24a841['type']?(this['originalEvent']=_0x24a841,this['type']=_0x24a841['type'],this['isDefaultPrevented']=_0x24a841['defaultPrevented']||void 0x0===_0x24a841['defaultPrevented']&&!0x1===_0x24a841['returnValue']?_0x3c3659:_0x1324a3,this['target']=_0x24a841['target']&&0x3===_0x24a841['target']['nodeType']?_0x24a841['target']['parentNode']:_0x24a841['target'],this['currentTarget']=_0x24a841['currentTarget'],this['relatedTarget']=_0x24a841['relatedTarget']):this['type']=_0x24a841,_0x437d1f&&_0xc1013a['extend'](this,_0x437d1f),this['timeStamp']=_0x24a841&&_0x24a841['timeStamp']||_0xc1013a['now'](),void(this[_0xc1013a['expando']]=!0x0)):new _0xc1013a['Event'](_0x24a841,_0x437d1f);

};
_0xc1013a['Event']['prototype']={
'constructor':_0xc1013a['Event'],'isDefaultPrevented':_0x1324a3,'isPropagationStopped':_0x1324a3,'isImmediatePropagationStopped':_0x1324a3,'isSimulated':!0x1,'preventDefault':function(){
var _0x3d5987=this['originalEvent'];
this['isDefaultPrevented']=_0x3c3659;
_0x3d5987&&!this['isSimulated']&&_0x3d5987['preventDefault']();

},'stopPropagation':function(){
var _0xb0bce3=this['originalEvent'];
this['isPropagationStopped']=_0x3c3659;
_0xb0bce3&&!this['isSimulated']&&_0xb0bce3['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x1d14e0=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x3c3659;
_0x1d14e0&&!this['isSimulated']&&_0x1d14e0['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0xc1013a['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x3a50aa){
var _0x3a1663=_0x3a50aa['button'];
return null==_0x3a50aa['which']&&_0x525963['test'](_0x3a50aa['type'])?null!=_0x3a50aa['charCode']?_0x3a50aa['charCode']:_0x3a50aa['keyCode']:!_0x3a50aa['which']&&void 0x0!==_0x3a1663&&_0x346db1['test'](_0x3a50aa['type'])?0x1&_0x3a1663?0x1:0x2&_0x3a1663?0x3:0x4&_0x3a1663?0x2:0x0:_0x3a50aa['which'];

}
},_0xc1013a['event']['addProp']);
_0xc1013a['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x224afc,_0x32f8e8){
_0xc1013a['event']['special'][_0x224afc]={
'delegateType':_0x32f8e8,'bindType':_0x32f8e8,'handle':function(_0x488bfc){
var _0x29fc24,_0x27d752=_0x488bfc['relatedTarget'],_0x30147f=_0x488bfc['handleObj'];
return _0x27d752&&(_0x27d752===this||_0xc1013a['contains'](this,_0x27d752))||(_0x488bfc['type']=_0x30147f['origType'],_0x29fc24=_0x30147f['handler']['apply'](this,arguments),_0x488bfc['type']=_0x32f8e8),_0x29fc24;

}
};

});
_0xc1013a['fn']['extend']({
'on':function(_0x345e42,_0x44c1cf,_0x21dfda,_0x1085d2){
return _0x3d95ff(this,_0x345e42,_0x44c1cf,_0x21dfda,_0x1085d2);

},'one':function(_0x2c5fe8,_0x2dd38d,_0x49191a,_0x22de74){
return _0x3d95ff(this,_0x2c5fe8,_0x2dd38d,_0x49191a,_0x22de74,0x1);

},'off':function(_0x1e6215,_0x5a3be0,_0x470c6b){
var _0x1c7d91,_0x32e6c7;
if(_0x1e6215&&_0x1e6215['preventDefault']&&_0x1e6215['handleObj'])return _0x1c7d91=_0x1e6215['handleObj'],_0xc1013a(_0x1e6215['delegateTarget'])['off'](_0x1c7d91['namespace']?_0x1c7d91['origType']+'.'+_0x1c7d91['namespace']:_0x1c7d91['origType'],_0x1c7d91['selector'],_0x1c7d91['handler']),this;
if('object'==typeof _0x1e6215){
for(_0x32e6c7 in _0x1e6215)this['off'](_0x32e6c7,_0x5a3be0,_0x1e6215[_0x32e6c7]);
return this;

}return!0x1!==_0x5a3be0&&'function'!=typeof _0x5a3be0||(_0x470c6b=_0x5a3be0,_0x5a3be0=void 0x0),!0x1===_0x470c6b&&(_0x470c6b=_0x1324a3),this['each'](function(){
_0xc1013a['event']['remove'](this,_0x1e6215,_0x470c6b,_0x5a3be0);

});

}
});
var _0x57a566=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0xb3def1=/<script|<style|<link/i,_0x95b074=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x3fddc4=/^true\/(.*)/,_0x81913d=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0xc1013a['extend']({
'htmlPrefilter':function(_0x44793e){
return _0x44793e['replace'](_0x57a566,'<$1></$2>');

},'clone':function(_0xbad320,_0x7be1bb,_0x944dc8){
var _0x55a7c2,_0x1d65ae,_0x2faba9,_0x244f64,_0x3a41c5=_0xbad320['cloneNode'](!0x0),_0x439d69=_0xc1013a['contains'](_0xbad320['ownerDocument'],_0xbad320);
if(!_0xf32ebe['noCloneChecked']&&!(0x1!==_0xbad320['nodeType']&&0xb!==_0xbad320['nodeType']||_0xc1013a['isXMLDoc'](_0xbad320))){
_0x244f64=_0x1c3a5f(_0x3a41c5);
_0x2faba9=_0x1c3a5f(_0xbad320);
_0x55a7c2=0x0;
for(_0x1d65ae=_0x2faba9['length'];
_0x55a7c2<_0x1d65ae;
_0x55a7c2++){
var _0x2eb40e=_0x2faba9[_0x55a7c2],_0x14efcd=_0x244f64[_0x55a7c2],_0x3b5969=_0x14efcd['nodeName']['toLowerCase']();
'input'===_0x3b5969&&_0x1f593e['test'](_0x2eb40e['type'])?_0x14efcd['checked']=_0x2eb40e['checked']:'input'!==_0x3b5969&&'textarea'!==_0x3b5969||(_0x14efcd['defaultValue']=_0x2eb40e['defaultValue']);

}
}if(_0x7be1bb)if(_0x944dc8){
_0x2faba9=_0x2faba9||_0x1c3a5f(_0xbad320);
_0x244f64=_0x244f64||_0x1c3a5f(_0x3a41c5);
_0x55a7c2=0x0;
for(_0x1d65ae=_0x2faba9['length'];
_0x55a7c2<_0x1d65ae;
_0x55a7c2++)_0x4409fe(_0x2faba9[_0x55a7c2],_0x244f64[_0x55a7c2]);

}else _0x4409fe(_0xbad320,_0x3a41c5);
return _0x244f64=_0x1c3a5f(_0x3a41c5,'script'),0x0<_0x244f64['length']&&_0x5d6c0b(_0x244f64,!_0x439d69&&_0x1c3a5f(_0xbad320,'script')),_0x3a41c5;

},'cleanData':function(_0x1ef978){
for(var _0x392dfb,_0x131f39,_0x3babdb,_0x302070=_0xc1013a['event']['special'],_0x50af3a=0x0;
void 0x0!==(_0x131f39=_0x1ef978[_0x50af3a]);
_0x50af3a++)if(_0x4761b3(_0x131f39)){
if(_0x392dfb=_0x131f39[_0x3b5cd7['expando']]){
if(_0x392dfb['events'])for(_0x3babdb in _0x392dfb['events'])_0x302070[_0x3babdb]?_0xc1013a['event']['remove'](_0x131f39,_0x3babdb):_0xc1013a['removeEvent'](_0x131f39,_0x3babdb,_0x392dfb['handle']);
_0x131f39[_0x3b5cd7['expando']]=void 0x0;

}_0x131f39[_0x549664['expando']]&&(_0x131f39[_0x549664['expando']]=void 0x0);

}
}
});
_0xc1013a['fn']['extend']({
'detach':function(_0x3c8597){
return _0x475acb(this,_0x3c8597,!0x0);

},'remove':function(_0x313839){
return _0x475acb(this,_0x313839);

},'text':function(_0x292da5){
return _0x591439(this,function(_0x302628){
return void 0x0===_0x302628?_0xc1013a['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x302628);

});

},null,_0x292da5,arguments['length']);

},'append':function(){
return _0xcebe6b(this,arguments,function(_0x36d699){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x5ffdc6(this,_0x36d699)['appendChild'](_0x36d699);

});

},'prepend':function(){
return _0xcebe6b(this,arguments,function(_0xda3961){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x27cd69=_0x5ffdc6(this,_0xda3961);
_0x27cd69['insertBefore'](_0xda3961,_0x27cd69['firstChild']);

}
});

},'before':function(){
return _0xcebe6b(this,arguments,function(_0x103af6){
this['parentNode']&&this['parentNode']['insertBefore'](_0x103af6,this);

});

},'after':function(){
return _0xcebe6b(this,arguments,function(_0xc97f11){
this['parentNode']&&this['parentNode']['insertBefore'](_0xc97f11,this['nextSibling']);

});

},'empty':function(){
for(var _0x47d8ce,_0xac17e=0x0;
null!=(_0x47d8ce=this[_0xac17e]);
_0xac17e++)0x1===_0x47d8ce['nodeType']&&(_0xc1013a['cleanData'](_0x1c3a5f(_0x47d8ce,!0x1)),_0x47d8ce['textContent']='');
return this;

},'clone':function(_0x5eb387,_0x224a4c){
return _0x5eb387=null!=_0x5eb387&&_0x5eb387,_0x224a4c=null==_0x224a4c?_0x5eb387:_0x224a4c,this['map'](function(){
return _0xc1013a['clone'](this,_0x5eb387,_0x224a4c);

});

},'html':function(_0x2b1474){
return _0x591439(this,function(_0x56e705){
var _0x569653=this[0x0]||{

},_0x36658e=0x0,_0x25ecb6=this['length'];
if(void 0x0===_0x56e705&&0x1===_0x569653['nodeType'])return _0x569653['innerHTML'];
if('string'==typeof _0x56e705&&!_0xb3def1['test'](_0x56e705)&&!_0x4cbcfc[(_0x408af7['exec'](_0x56e705)||['',''])[0x1]['toLowerCase']()]){
_0x56e705=_0xc1013a['htmlPrefilter'](_0x56e705);
try{
for(;
_0x36658e<_0x25ecb6;
_0x36658e++)_0x569653=this[_0x36658e]||{

},0x1===_0x569653['nodeType']&&(_0xc1013a['cleanData'](_0x1c3a5f(_0x569653,!0x1)),_0x569653['innerHTML']=_0x56e705);
_0x569653=0x0;

}catch(_0x5842d5){

}
}_0x569653&&this['empty']()['append'](_0x56e705);

},null,_0x2b1474,arguments['length']);

},'replaceWith':function(){
var _0x41284b=[];
return _0xcebe6b(this,arguments,function(_0x590095){
var _0x1516ad=this['parentNode'];
0x0>_0xc1013a['inArray'](this,_0x41284b)&&(_0xc1013a['cleanData'](_0x1c3a5f(this)),_0x1516ad&&_0x1516ad['replaceChild'](_0x590095,this));

},_0x41284b);

}
});
_0xc1013a['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x540804,_0x36f35){
_0xc1013a['fn'][_0x540804]=function(_0x7e10b3){
for(var _0x2c0833=[],_0xddb82c=_0xc1013a(_0x7e10b3),_0x5eb862=_0xddb82c['length']-0x1,_0xeb6816=0x0;
_0xeb6816<=_0x5eb862;
_0xeb6816++)_0x7e10b3=_0xeb6816===_0x5eb862?this:this['clone'](!0x0),_0xc1013a(_0xddb82c[_0xeb6816])[_0x36f35](_0x7e10b3),_0x422939['apply'](_0x2c0833,_0x7e10b3['get']());
return this['pushStack'](_0x2c0833);

};

});
var _0x46a432=/^margin/,_0x324a35=RegExp('^('+_0x809a62+')(?!px)[a-z%]+$','i'),_0x2612d1=function(_0x14441a){
var _0x181646=_0x14441a['ownerDocument']['defaultView'];
return _0x181646&&_0x181646['opener']||(_0x181646=_0x4bfee2),_0x181646['getComputedStyle'](_0x14441a);

},_0x5fd7ad=function(){
if(_0x1b98fa){
_0x1b98fa['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x1b98fa['innerHTML']='';
_0x28953b['appendChild'](_0x521dd5);
var _0x3e65ea=_0x4bfee2['getComputedStyle'](_0x1b98fa);
_0x47c407='1%'!==_0x3e65ea['top'];
_0x40c0ee='2px'===_0x3e65ea['marginLeft'];
_0x52ec11='4px'===_0x3e65ea['width'];
_0x1b98fa['style']['marginRight']='50%';
_0xc8ed6b='4px'===_0x3e65ea['marginRight'];
_0x28953b['removeChild'](_0x521dd5);
_0x1b98fa=null;

}
},_0x47c407,_0x52ec11,_0xc8ed6b,_0x40c0ee,_0x521dd5=_0x2c5431['createElement']('div'),_0x1b98fa=_0x2c5431['createElement']('div');
_0x1b98fa['style']&&(_0x1b98fa['style']['backgroundClip']='content-box',_0x1b98fa['cloneNode'](!0x0)['style']['backgroundClip']='',_0xf32ebe['clearCloneStyle']='content-box'===_0x1b98fa['style']['backgroundClip'],_0x521dd5['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x521dd5['appendChild'](_0x1b98fa),_0xc1013a['extend'](_0xf32ebe,{
'pixelPosition':function(){
return _0x5fd7ad(),_0x47c407;

},'boxSizingReliable':function(){
return _0x5fd7ad(),_0x52ec11;

},'pixelMarginRight':function(){
return _0x5fd7ad(),_0xc8ed6b;

},'reliableMarginLeft':function(){
return _0x5fd7ad(),_0x40c0ee;

}
}));
!0x0;
var _0x3a1283=/^(none|table(?!-c[ea]).+)/,_0xdc34e9=/^--/,_0x192113={
'position':'absolute','visibility':'hidden','display':'block'
},_0x1dd7ee={
'letterSpacing':'0','fontWeight':'400'
},_0x33f78a=['Webkit','Moz','ms'],_0x56ac6a=_0x2c5431['createElement']('div')['style'];
_0xc1013a['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x29ef19,_0x4f3200){
if(_0x4f3200){
var _0x4d2fbb=_0x35bcf4(_0x29ef19,'opacity');
return''===_0x4d2fbb?'1':_0x4d2fbb;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x5ac541,_0x34e4d5,_0x15fbed,_0x417744){
if(_0x5ac541&&0x3!==_0x5ac541['nodeType']&&0x8!==_0x5ac541['nodeType']&&_0x5ac541['style']){
var _0x3d5ea7,_0x5aa859,_0x4b5cb4,_0x2f294c=_0xc1013a['camelCase'](_0x34e4d5),_0x868d35=_0xdc34e9['test'](_0x34e4d5),_0x1b9739=_0x5ac541['style'];
return _0x868d35||(_0x34e4d5=_0x25eded(_0x2f294c)),_0x4b5cb4=_0xc1013a['cssHooks'][_0x34e4d5]||_0xc1013a['cssHooks'][_0x2f294c],void 0x0===_0x15fbed?_0x4b5cb4&&'get'in _0x4b5cb4&&void 0x0!==(_0x3d5ea7=_0x4b5cb4['get'](_0x5ac541,!0x1,_0x417744))?_0x3d5ea7:_0x1b9739[_0x34e4d5]:(_0x5aa859=typeof _0x15fbed,'string'===_0x5aa859&&(_0x3d5ea7=_0x5c51f4['exec'](_0x15fbed))&&_0x3d5ea7[0x1]&&(_0x15fbed=_0x4c2202(_0x5ac541,_0x34e4d5,_0x3d5ea7),_0x5aa859='number'),null!=_0x15fbed&&_0x15fbed===_0x15fbed&&('number'===_0x5aa859&&(_0x15fbed+=_0x3d5ea7&&_0x3d5ea7[0x3]||(_0xc1013a['cssNumber'][_0x2f294c]?'':'px')),_0xf32ebe['clearCloneStyle']||''!==_0x15fbed||0x0!==_0x34e4d5['indexOf']('background')||(_0x1b9739[_0x34e4d5]='inherit'),_0x4b5cb4&&'set'in _0x4b5cb4&&void 0x0===(_0x15fbed=_0x4b5cb4['set'](_0x5ac541,_0x15fbed,_0x417744))||(_0x868d35?_0x1b9739['setProperty'](_0x34e4d5,_0x15fbed):_0x1b9739[_0x34e4d5]=_0x15fbed)),void 0x0);

}
},'css':function(_0x259405,_0x3ed917,_0x2db099,_0x5e5980){
var _0x4a4aa8,_0x49fdc8,_0x44604b,_0x5595b3=_0xc1013a['camelCase'](_0x3ed917);
return _0xdc34e9['test'](_0x3ed917)||(_0x3ed917=_0x25eded(_0x5595b3)),_0x44604b=_0xc1013a['cssHooks'][_0x3ed917]||_0xc1013a['cssHooks'][_0x5595b3],_0x44604b&&'get'in _0x44604b&&(_0x4a4aa8=_0x44604b['get'](_0x259405,!0x0,_0x2db099)),void 0x0===_0x4a4aa8&&(_0x4a4aa8=_0x35bcf4(_0x259405,_0x3ed917,_0x5e5980)),'normal'===_0x4a4aa8&&_0x3ed917 in _0x1dd7ee&&(_0x4a4aa8=_0x1dd7ee[_0x3ed917]),''===_0x2db099||_0x2db099?(_0x49fdc8=parseFloat(_0x4a4aa8),!0x0===_0x2db099||isFinite(_0x49fdc8)?_0x49fdc8||0x0:_0x4a4aa8):_0x4a4aa8;

}
});
_0xc1013a['each'](['height','width'],function(_0x3aec02,_0xe783bf){
_0xc1013a['cssHooks'][_0xe783bf]={
'get':function(_0xb7f7d6,_0x37f985,_0x41e5cc){
if(_0x37f985)return!_0x3a1283['test'](_0xc1013a['css'](_0xb7f7d6,'display'))||_0xb7f7d6['getClientRects']()['length']&&_0xb7f7d6['getBoundingClientRect']()['width']?_0xe15b60(_0xb7f7d6,_0xe783bf,_0x41e5cc):_0xd6070a(_0xb7f7d6,_0x192113,function(){
return _0xe15b60(_0xb7f7d6,_0xe783bf,_0x41e5cc);

});

},'set':function(_0x14f895,_0x434514,_0x3b3d1a){
var _0x30e7a8,_0x5b1478=_0x3b3d1a&&_0x2612d1(_0x14f895);
_0x3b3d1a=_0x3b3d1a&&_0x196226(_0x14f895,_0xe783bf,_0x3b3d1a,'border-box'===_0xc1013a['css'](_0x14f895,'boxSizing',!0x1,_0x5b1478),_0x5b1478);
return _0x3b3d1a&&(_0x30e7a8=_0x5c51f4['exec'](_0x434514))&&'px'!==(_0x30e7a8[0x3]||'px')&&(_0x14f895['style'][_0xe783bf]=_0x434514,_0x434514=_0xc1013a['css'](_0x14f895,_0xe783bf)),_0xe20b48(_0x14f895,_0x434514,_0x3b3d1a);

}
};

});
_0xc1013a['cssHooks']['marginLeft']=_0x4905bd(_0xf32ebe['reliableMarginLeft'],function(_0x1927c1,_0x12e4a0){
if(_0x12e4a0)return(parseFloat(_0x35bcf4(_0x1927c1,'marginLeft'))||_0x1927c1['getBoundingClientRect']()['left']-_0xd6070a(_0x1927c1,{
'marginLeft':0x0
},function(){
return _0x1927c1['getBoundingClientRect']()['left'];

}))+'px';

});
_0xc1013a['each']({
'margin':'','padding':'','border':'Width'
},function(_0x29f3c9,_0x3e5d85){
_0xc1013a['cssHooks'][_0x29f3c9+_0x3e5d85]={
'expand':function(_0x22890d){
var _0xbf52c5=0x0,_0x2003a1={

};
for(_0x22890d='string'==typeof _0x22890d?_0x22890d['split']('\x20'):[_0x22890d];
0x4>_0xbf52c5;
_0xbf52c5++)_0x2003a1[_0x29f3c9+_0x15b2fa[_0xbf52c5]+_0x3e5d85]=_0x22890d[_0xbf52c5]||_0x22890d[_0xbf52c5-0x2]||_0x22890d[0x0];
return _0x2003a1;

}
};
_0x46a432['test'](_0x29f3c9)||(_0xc1013a['cssHooks'][_0x29f3c9+_0x3e5d85]['set']=_0xe20b48);

});
_0xc1013a['fn']['extend']({
'css':function(_0x4ad834,_0x229a8c){
return _0x591439(this,function(_0x4c2448,_0x1fce59,_0x4455c2){
var _0x95cbd9,_0x5e46ed={

},_0x178191=0x0;
if(Array['isArray'](_0x1fce59)){
_0x4455c2=_0x2612d1(_0x4c2448);
for(_0x95cbd9=_0x1fce59['length'];
_0x178191<_0x95cbd9;
_0x178191++)_0x5e46ed[_0x1fce59[_0x178191]]=_0xc1013a['css'](_0x4c2448,_0x1fce59[_0x178191],!0x1,_0x4455c2);
return _0x5e46ed;

}return void 0x0!==_0x4455c2?_0xc1013a['style'](_0x4c2448,_0x1fce59,_0x4455c2):_0xc1013a['css'](_0x4c2448,_0x1fce59);

},_0x4ad834,_0x229a8c,0x1<arguments['length']);

}
});
_0xc1013a['Tween']=_0x67b32d;
_0x67b32d['prototype']={
'constructor':_0x67b32d,'init':function(_0x47c13b,_0x5894aa,_0x2b2d7c,_0x2c11e9,_0x54c4dc,_0x47d976){
this['elem']=_0x47c13b;
this['prop']=_0x2b2d7c;
this['easing']=_0x54c4dc||_0xc1013a['easing']['_default'];
this['options']=_0x5894aa;
this['start']=this['now']=this['cur']();
this['end']=_0x2c11e9;
this['unit']=_0x47d976||(_0xc1013a['cssNumber'][_0x2b2d7c]?'':'px');

},'cur':function(){
var _0x17e958=_0x67b32d['propHooks'][this['prop']];
return _0x17e958&&_0x17e958['get']?_0x17e958['get'](this):_0x67b32d['propHooks']['_default']['get'](this);

},'run':function(_0x2d9653){
var _0x4425be,_0x2e5bcc=_0x67b32d['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x4425be=_0xc1013a['easing'][this['easing']](_0x2d9653,this['options']['duration']*_0x2d9653,0x0,0x1,this['options']['duration']):this['pos']=_0x4425be=_0x2d9653,this['now']=(this['end']-this['start'])*_0x4425be+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x2e5bcc&&_0x2e5bcc['set']?_0x2e5bcc['set'](this):_0x67b32d['propHooks']['_default']['set'](this),this;

}
};
_0x67b32d['prototype']['init']['prototype']=_0x67b32d['prototype'];
_0x67b32d['propHooks']={
'_default':{
'get':function(_0x1bdae2){
var _0x245461;
return 0x1!==_0x1bdae2['elem']['nodeType']||null!=_0x1bdae2['elem'][_0x1bdae2['prop']]&&null==_0x1bdae2['elem']['style'][_0x1bdae2['prop']]?_0x1bdae2['elem'][_0x1bdae2['prop']]:(_0x245461=_0xc1013a['css'](_0x1bdae2['elem'],_0x1bdae2['prop'],''),_0x245461&&'auto'!==_0x245461?_0x245461:0x0);

},'set':function(_0x447333){
_0xc1013a['fx']['step'][_0x447333['prop']]?_0xc1013a['fx']['step'][_0x447333['prop']](_0x447333):0x1!==_0x447333['elem']['nodeType']||null==_0x447333['elem']['style'][_0xc1013a['cssProps'][_0x447333['prop']]]&&!_0xc1013a['cssHooks'][_0x447333['prop']]?_0x447333['elem'][_0x447333['prop']]=_0x447333['now']:_0xc1013a['style'](_0x447333['elem'],_0x447333['prop'],_0x447333['now']+_0x447333['unit']);

}
}
};
_0x67b32d['propHooks']['scrollTop']=_0x67b32d['propHooks']['scrollLeft']={
'set':function(_0x365621){
_0x365621['elem']['nodeType']&&_0x365621['elem']['parentNode']&&(_0x365621['elem'][_0x365621['prop']]=_0x365621['now']);

}
};
_0xc1013a['easing']={
'linear':function(_0x4115bd){
return _0x4115bd;

},'swing':function(_0x525d9a){
return 0.5-Math['cos'](_0x525d9a*Math['PI'])/0x2;

},'_default':'swing'
};
_0xc1013a['fx']=_0x67b32d['prototype']['init'];
_0xc1013a['fx']['step']={

};
var _0x404bc6,_0x4b5aed,_0x39c3e4=/^(?:toggle|show|hide)$/,_0x151576=/queueHooks$/;
_0xc1013a['Animation']=_0xc1013a['extend'](_0xe4693b,{
'tweeners':{
'*':[function(_0x4f1524,_0x453fb6){
var _0x383564=this['createTween'](_0x4f1524,_0x453fb6);
return _0x4c2202(_0x383564['elem'],_0x4f1524,_0x5c51f4['exec'](_0x453fb6),_0x383564),_0x383564;

}]
},'tweener':function(_0x26e961,_0x2a7bae){
_0xc1013a['isFunction'](_0x26e961)?(_0x2a7bae=_0x26e961,_0x26e961=['*']):_0x26e961=_0x26e961['match'](_0x1a74ff);
for(var _0x1350c1,_0x5f4915=0x0,_0x1432a1=_0x26e961['length'];
_0x5f4915<_0x1432a1;
_0x5f4915++)_0x1350c1=_0x26e961[_0x5f4915],_0xe4693b['tweeners'][_0x1350c1]=_0xe4693b['tweeners'][_0x1350c1]||[],_0xe4693b['tweeners'][_0x1350c1]['unshift'](_0x2a7bae);

},'prefilters':[function(_0x3c3597,_0x7939bd,_0x214517){
var _0xac35a8,_0x52a01d,_0x26f05a,_0x9dabd5,_0x64d287,_0x38d433,_0x21aa83,_0x5209e2,_0x49824d='width'in _0x7939bd||'height'in _0x7939bd,_0x69fba7=this,_0x5a5c6b={

},_0x575dfe=_0x3c3597['style'],_0xf8752a=_0x3c3597['nodeType']&&_0x456e4a(_0x3c3597),_0x1bd787=_0x3b5cd7['get'](_0x3c3597,'fxshow');
_0x214517['queue']||(_0x9dabd5=_0xc1013a['_queueHooks'](_0x3c3597,'fx'),null==_0x9dabd5['unqueued']&&(_0x9dabd5['unqueued']=0x0,_0x64d287=_0x9dabd5['empty']['fire'],_0x9dabd5['empty']['fire']=function(){
_0x9dabd5['unqueued']||_0x64d287();

}),_0x9dabd5['unqueued']++,_0x69fba7['always'](function(){
_0x69fba7['always'](function(){
_0x9dabd5['unqueued']--;
_0xc1013a['queue'](_0x3c3597,'fx')['length']||_0x9dabd5['empty']['fire']();

});

}));
for(_0xac35a8 in _0x7939bd)if(_0x52a01d=_0x7939bd[_0xac35a8],_0x39c3e4['test'](_0x52a01d)){
if(delete _0x7939bd[_0xac35a8],_0x26f05a=_0x26f05a||'toggle'===_0x52a01d,_0x52a01d===(_0xf8752a?'hide':'show')){
if('show'!==_0x52a01d||!_0x1bd787||void 0x0===_0x1bd787[_0xac35a8])continue;
_0xf8752a=!0x0;

}_0x5a5c6b[_0xac35a8]=_0x1bd787&&_0x1bd787[_0xac35a8]||_0xc1013a['style'](_0x3c3597,_0xac35a8);

}if(_0x38d433=!_0xc1013a['isEmptyObject'](_0x7939bd),_0x38d433||!_0xc1013a['isEmptyObject'](_0x5a5c6b))for(_0xac35a8 in(_0x49824d&&0x1===_0x3c3597['nodeType']&&(_0x214517['overflow']=[_0x575dfe['overflow'],_0x575dfe['overflowX'],_0x575dfe['overflowY']],_0x21aa83=_0x1bd787&&_0x1bd787['display'],null==_0x21aa83&&(_0x21aa83=_0x3b5cd7['get'](_0x3c3597,'display')),_0x5209e2=_0xc1013a['css'](_0x3c3597,'display'),'none'===_0x5209e2&&(_0x21aa83?_0x5209e2=_0x21aa83:(_0x1ec9b2([_0x3c3597],!0x0),_0x21aa83=_0x3c3597['style']['display']||_0x21aa83,_0x5209e2=_0xc1013a['css'](_0x3c3597,'display'),_0x1ec9b2([_0x3c3597]))),('inline'===_0x5209e2||'inline-block'===_0x5209e2&&null!=_0x21aa83)&&'none'===_0xc1013a['css'](_0x3c3597,'float')&&(_0x38d433||(_0x69fba7['done'](function(){
_0x575dfe['display']=_0x21aa83;

}),null==_0x21aa83&&(_0x5209e2=_0x575dfe['display'],_0x21aa83='none'===_0x5209e2?'':_0x5209e2)),_0x575dfe['display']='inline-block')),_0x214517['overflow']&&(_0x575dfe['overflow']='hidden',_0x69fba7['always'](function(){
_0x575dfe['overflow']=_0x214517['overflow'][0x0];
_0x575dfe['overflowX']=_0x214517['overflow'][0x1];
_0x575dfe['overflowY']=_0x214517['overflow'][0x2];

})),_0x38d433=!0x1,_0x5a5c6b))_0x38d433||(_0x1bd787?'hidden'in _0x1bd787&&(_0xf8752a=_0x1bd787['hidden']):_0x1bd787=_0x3b5cd7['access'](_0x3c3597,'fxshow',{
'display':_0x21aa83
}),_0x26f05a&&(_0x1bd787['hidden']=!_0xf8752a),_0xf8752a&&_0x1ec9b2([_0x3c3597],!0x0),_0x69fba7['done'](function(){
_0xf8752a||_0x1ec9b2([_0x3c3597]);
_0x3b5cd7['remove'](_0x3c3597,'fxshow');
for(_0xac35a8 in _0x5a5c6b)_0xc1013a['style'](_0x3c3597,_0xac35a8,_0x5a5c6b[_0xac35a8]);

})),_0x38d433=_0x1ac9e8(_0xf8752a?_0x1bd787[_0xac35a8]:0x0,_0xac35a8,_0x69fba7),_0xac35a8 in _0x1bd787||(_0x1bd787[_0xac35a8]=_0x38d433['start'],_0xf8752a&&(_0x38d433['end']=_0x38d433['start'],_0x38d433['start']=0x0));

}],'prefilter':function(_0x3db00f,_0x3c3326){
_0x3c3326?_0xe4693b['prefilters']['unshift'](_0x3db00f):_0xe4693b['prefilters']['push'](_0x3db00f);

}
});
_0xc1013a['speed']=function(_0x5af21e,_0x53cb87,_0x228f34){
var _0x5293e1=_0x5af21e&&'object'==typeof _0x5af21e?_0xc1013a['extend']({

},_0x5af21e):{
'complete':_0x228f34||!_0x228f34&&_0x53cb87||_0xc1013a['isFunction'](_0x5af21e)&&_0x5af21e,'duration':_0x5af21e,'easing':_0x228f34&&_0x53cb87||_0x53cb87&&!_0xc1013a['isFunction'](_0x53cb87)&&_0x53cb87
};
return _0xc1013a['fx']['off']?_0x5293e1['duration']=0x0:'number'!=typeof _0x5293e1['duration']&&(_0x5293e1['duration']in _0xc1013a['fx']['speeds']?_0x5293e1['duration']=_0xc1013a['fx']['speeds'][_0x5293e1['duration']]:_0x5293e1['duration']=_0xc1013a['fx']['speeds']['_default']),null!=_0x5293e1['queue']&&!0x0!==_0x5293e1['queue']||(_0x5293e1['queue']='fx'),_0x5293e1['old']=_0x5293e1['complete'],_0x5293e1['complete']=function(){
_0xc1013a['isFunction'](_0x5293e1['old'])&&_0x5293e1['old']['call'](this);
_0x5293e1['queue']&&_0xc1013a['dequeue'](this,_0x5293e1['queue']);

},_0x5293e1;

};
_0xc1013a['fn']['extend']({
'fadeTo':function(_0x37c471,_0x333307,_0xeff512,_0x57e16b){
return this['filter'](_0x456e4a)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x333307
},_0x37c471,_0xeff512,_0x57e16b);

},'animate':function(_0x2c83f7,_0x14894b,_0x532f2c,_0x11696f){
var _0x471595=_0xc1013a['isEmptyObject'](_0x2c83f7),_0x1106c3=_0xc1013a['speed'](_0x14894b,_0x532f2c,_0x11696f);
_0x14894b=function(){
var _0x274ab5=_0xe4693b(this,_0xc1013a['extend']({

},_0x2c83f7),_0x1106c3);
(_0x471595||_0x3b5cd7['get'](this,'finish'))&&_0x274ab5['stop'](!0x0);

};
return _0x14894b['finish']=_0x14894b,_0x471595||!0x1===_0x1106c3['queue']?this['each'](_0x14894b):this['queue'](_0x1106c3['queue'],_0x14894b);

},'stop':function(_0x370b64,_0xa59b2a,_0x140b5f){
var _0x4f9b59=function(_0x33169f){
var _0x23e31e=_0x33169f['stop'];
delete _0x33169f['stop'];
_0x23e31e(_0x140b5f);

};
return'string'!=typeof _0x370b64&&(_0x140b5f=_0xa59b2a,_0xa59b2a=_0x370b64,_0x370b64=void 0x0),_0xa59b2a&&!0x1!==_0x370b64&&this['queue'](_0x370b64||'fx',[]),this['each'](function(){
var _0x3b2ba6=!0x0,_0x4811af=null!=_0x370b64&&_0x370b64+'queueHooks',_0x350e43=_0xc1013a['timers'],_0x1fbf25=_0x3b5cd7['get'](this);
if(_0x4811af)_0x1fbf25[_0x4811af]&&_0x1fbf25[_0x4811af]['stop']&&_0x4f9b59(_0x1fbf25[_0x4811af]);
else for(_0x4811af in _0x1fbf25)_0x1fbf25[_0x4811af]&&_0x1fbf25[_0x4811af]['stop']&&_0x151576['test'](_0x4811af)&&_0x4f9b59(_0x1fbf25[_0x4811af]);
for(_0x4811af=_0x350e43['length'];
_0x4811af--;
)_0x350e43[_0x4811af]['elem']!==this||null!=_0x370b64&&_0x350e43[_0x4811af]['queue']!==_0x370b64||(_0x350e43[_0x4811af]['anim']['stop'](_0x140b5f),_0x3b2ba6=!0x1,_0x350e43['splice'](_0x4811af,0x1));
!_0x3b2ba6&&_0x140b5f||_0xc1013a['dequeue'](this,_0x370b64);

});

},'finish':function(_0x1af172){
return!0x1!==_0x1af172&&(_0x1af172=_0x1af172||'fx'),this['each'](function(){
var _0x22ae45,_0xc56635=_0x3b5cd7['get'](this),_0x425390=_0xc56635[_0x1af172+'queue'];
_0x22ae45=_0xc56635[_0x1af172+'queueHooks'];
var _0x33b006=_0xc1013a['timers'],_0x59d560=_0x425390?_0x425390['length']:0x0;
_0xc56635['finish']=!0x0;
_0xc1013a['queue'](this,_0x1af172,[]);
_0x22ae45&&_0x22ae45['stop']&&_0x22ae45['stop']['call'](this,!0x0);
for(_0x22ae45=_0x33b006['length'];
_0x22ae45--;
)_0x33b006[_0x22ae45]['elem']===this&&_0x33b006[_0x22ae45]['queue']===_0x1af172&&(_0x33b006[_0x22ae45]['anim']['stop'](!0x0),_0x33b006['splice'](_0x22ae45,0x1));
for(_0x22ae45=0x0;
_0x22ae45<_0x59d560;
_0x22ae45++)_0x425390[_0x22ae45]&&_0x425390[_0x22ae45]['finish']&&_0x425390[_0x22ae45]['finish']['call'](this);
delete _0xc56635['finish'];

});

}
});
_0xc1013a['each'](['toggle','show','hide'],function(_0xdfcc97,_0x31de35){
var _0xb842ce=_0xc1013a['fn'][_0x31de35];
_0xc1013a['fn'][_0x31de35]=function(_0x1274f3,_0x37036a,_0x5f3bf2){
return null==_0x1274f3||'boolean'==typeof _0x1274f3?_0xb842ce['apply'](this,arguments):this['animate'](_0x5793d8(_0x31de35,!0x0),_0x1274f3,_0x37036a,_0x5f3bf2);

};

});
_0xc1013a['each']({
'slideDown':_0x5793d8('show'),'slideUp':_0x5793d8('hide'),'slideToggle':_0x5793d8('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x13c4a7,_0x39ee50){
_0xc1013a['fn'][_0x13c4a7]=function(_0x15a027,_0x4bc023,_0x4da663){
return this['animate'](_0x39ee50,_0x15a027,_0x4bc023,_0x4da663);

};

});
_0xc1013a['timers']=[];
_0xc1013a['fx']['tick']=function(){
var _0x464948,_0x1f7436=0x0,_0x20844d=_0xc1013a['timers'];
for(_0x404bc6=_0xc1013a['now']();
_0x1f7436<_0x20844d['length'];
_0x1f7436++)_0x464948=_0x20844d[_0x1f7436],_0x464948()||_0x20844d[_0x1f7436]!==_0x464948||_0x20844d['splice'](_0x1f7436--,0x1);
_0x20844d['length']||_0xc1013a['fx']['stop']();
_0x404bc6=void 0x0;

};
_0xc1013a['fx']['timer']=function(_0x4a1269){
_0xc1013a['timers']['push'](_0x4a1269);
_0xc1013a['fx']['start']();

};
_0xc1013a['fx']['interval']=0xd;
_0xc1013a['fx']['start']=function(){
_0x4b5aed||(_0x4b5aed=!0x0,_0x31dcc5());

};
_0xc1013a['fx']['stop']=function(){
_0x4b5aed=null;

};
_0xc1013a['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0xc1013a['fn']['delay']=function(_0x4f6a82,_0x360d74){
return _0x4f6a82=_0xc1013a['fx']?_0xc1013a['fx']['speeds'][_0x4f6a82]||_0x4f6a82:_0x4f6a82,_0x360d74=_0x360d74||'fx',this['queue'](_0x360d74,function(_0x58c3f5,_0x5cb0ae){
var _0x458bab=_0x4bfee2['setTimeout'](_0x58c3f5,_0x4f6a82);
_0x5cb0ae['stop']=function(){
_0x4bfee2['clearTimeout'](_0x458bab);

};

});

};
var _0x3a9431=_0x2c5431['createElement']('input'),_0x4bb8c9=_0x2c5431['createElement']('select')['appendChild'](_0x2c5431['createElement']('option'));
_0x3a9431['type']='checkbox';
_0xf32ebe['checkOn']=''!==_0x3a9431['value'];
_0xf32ebe['optSelected']=_0x4bb8c9['selected'];
_0x3a9431=_0x2c5431['createElement']('input');
_0x3a9431['value']='t';
_0x3a9431['type']='radio';
_0xf32ebe['radioValue']='t'===_0x3a9431['value'];
var _0x47c19d,_0x4be0b4=_0xc1013a['expr']['attrHandle'];
_0xc1013a['fn']['extend']({
'attr':function(_0x41442a,_0x41701d){
return _0x591439(this,_0xc1013a['attr'],_0x41442a,_0x41701d,0x1<arguments['length']);

},'removeAttr':function(_0x2bd777){
return this['each'](function(){
_0xc1013a['removeAttr'](this,_0x2bd777);

});

}
});
_0xc1013a['extend']({
'attr':function(_0x2cded7,_0x58c231,_0x4a4134){
var _0x622115,_0x2f903f,_0x589f7f=_0x2cded7['nodeType'];
if(0x3!==_0x589f7f&&0x8!==_0x589f7f&&0x2!==_0x589f7f)return'undefined'==typeof _0x2cded7['getAttribute']?_0xc1013a['prop'](_0x2cded7,_0x58c231,_0x4a4134):(0x1===_0x589f7f&&_0xc1013a['isXMLDoc'](_0x2cded7)||(_0x2f903f=_0xc1013a['attrHooks'][_0x58c231['toLowerCase']()]||(_0xc1013a['expr']['match']['bool']['test'](_0x58c231)?_0x47c19d:void 0x0)),void 0x0!==_0x4a4134?null===_0x4a4134?void _0xc1013a['removeAttr'](_0x2cded7,_0x58c231):_0x2f903f&&'set'in _0x2f903f&&void 0x0!==(_0x622115=_0x2f903f['set'](_0x2cded7,_0x4a4134,_0x58c231))?_0x622115:(_0x2cded7['setAttribute'](_0x58c231,_0x4a4134+''),_0x4a4134):_0x2f903f&&'get'in _0x2f903f&&null!==(_0x622115=_0x2f903f['get'](_0x2cded7,_0x58c231))?_0x622115:(_0x622115=_0xc1013a['find']['attr'](_0x2cded7,_0x58c231),null==_0x622115?void 0x0:_0x622115));

},'attrHooks':{
'type':{
'set':function(_0x2938be,_0x5c1385){
if(!_0xf32ebe['radioValue']&&'radio'===_0x5c1385&&_0x5d2b70(_0x2938be,'input')){
var _0x195cbb=_0x2938be['value'];
return _0x2938be['setAttribute']('type',_0x5c1385),_0x195cbb&&(_0x2938be['value']=_0x195cbb),_0x5c1385;

}
}
}
},'removeAttr':function(_0x1a0769,_0x13191a){
var _0x540d35,_0x3d6b4a=0x0,_0x176758=_0x13191a&&_0x13191a['match'](_0x1a74ff);
if(_0x176758&&0x1===_0x1a0769['nodeType'])for(;
_0x540d35=_0x176758[_0x3d6b4a++];
)_0x1a0769['removeAttribute'](_0x540d35);

}
});
_0x47c19d={
'set':function(_0x59fe01,_0x4f20bb,_0x8ee7db){
return!0x1===_0x4f20bb?_0xc1013a['removeAttr'](_0x59fe01,_0x8ee7db):_0x59fe01['setAttribute'](_0x8ee7db,_0x8ee7db),_0x8ee7db;

}
};
_0xc1013a['each'](_0xc1013a['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x178f09,_0x452a53){
var _0x1b11ad=_0x4be0b4[_0x452a53]||_0xc1013a['find']['attr'];
_0x4be0b4[_0x452a53]=function(_0x77f3e3,_0x4f53e6,_0x65d978){
var _0x3c1116,_0x10eaed,_0x14a709=_0x4f53e6['toLowerCase']();
return _0x65d978||(_0x10eaed=_0x4be0b4[_0x14a709],_0x4be0b4[_0x14a709]=_0x3c1116,_0x3c1116=null!=_0x1b11ad(_0x77f3e3,_0x4f53e6,_0x65d978)?_0x14a709:null,_0x4be0b4[_0x14a709]=_0x10eaed),_0x3c1116;

};

});
var _0x37e1d6=/^(?:input|select|textarea|button)$/i,_0xab2fcc=/^(?:a|area)$/i;
_0xc1013a['fn']['extend']({
'prop':function(_0x3edb0f,_0x301249){
return _0x591439(this,_0xc1013a['prop'],_0x3edb0f,_0x301249,0x1<arguments['length']);

},'removeProp':function(_0x1188cc){
return this['each'](function(){
delete this[_0xc1013a['propFix'][_0x1188cc]||_0x1188cc];

});

}
});
_0xc1013a['extend']({
'prop':function(_0x18d806,_0x1f38f1,_0x31dbe3){
var _0x2ec7ff,_0x4a2d7f,_0x4123a0=_0x18d806['nodeType'];
if(0x3!==_0x4123a0&&0x8!==_0x4123a0&&0x2!==_0x4123a0)return 0x1===_0x4123a0&&_0xc1013a['isXMLDoc'](_0x18d806)||(_0x1f38f1=_0xc1013a['propFix'][_0x1f38f1]||_0x1f38f1,_0x4a2d7f=_0xc1013a['propHooks'][_0x1f38f1]),void 0x0!==_0x31dbe3?_0x4a2d7f&&'set'in _0x4a2d7f&&void 0x0!==(_0x2ec7ff=_0x4a2d7f['set'](_0x18d806,_0x31dbe3,_0x1f38f1))?_0x2ec7ff:_0x18d806[_0x1f38f1]=_0x31dbe3:_0x4a2d7f&&'get'in _0x4a2d7f&&null!==(_0x2ec7ff=_0x4a2d7f['get'](_0x18d806,_0x1f38f1))?_0x2ec7ff:_0x18d806[_0x1f38f1];

},'propHooks':{
'tabIndex':{
'get':function(_0x3081d3){
var _0x183591=_0xc1013a['find']['attr'](_0x3081d3,'tabindex');
return _0x183591?parseInt(_0x183591,0xa):_0x37e1d6['test'](_0x3081d3['nodeName'])||_0xab2fcc['test'](_0x3081d3['nodeName'])&&_0x3081d3['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0xf32ebe['optSelected']||(_0xc1013a['propHooks']['selected']={
'get':function(_0xd43eb7){
_0xd43eb7=_0xd43eb7['parentNode'];
return _0xd43eb7&&_0xd43eb7['parentNode']&&_0xd43eb7['parentNode']['selectedIndex'],null;

},'set':function(_0x1c57b7){
_0x1c57b7=_0x1c57b7['parentNode'];
_0x1c57b7&&(_0x1c57b7['selectedIndex'],_0x1c57b7['parentNode']&&_0x1c57b7['parentNode']['selectedIndex']);

}
});
_0xc1013a['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0xc1013a['propFix'][this['toLowerCase']()]=this;

});
_0xc1013a['fn']['extend']({
'addClass':function(_0x1d954c){
var _0x5548ba,_0x1fcc18,_0x4f0beb,_0x3cb2c3,_0x284458,_0x3bd553,_0x328efc=0x0;
if(_0xc1013a['isFunction'](_0x1d954c))return this['each'](function(_0x3461d0){
_0xc1013a(this)['addClass'](_0x1d954c['call'](this,_0x3461d0,_0x24d804(this)));

});
if('string'==typeof _0x1d954c&&_0x1d954c)for(_0x5548ba=_0x1d954c['match'](_0x1a74ff)||[];
_0x1fcc18=this[_0x328efc++];
)if(_0x3cb2c3=_0x24d804(_0x1fcc18),_0x4f0beb=0x1===_0x1fcc18['nodeType']&&'\x20'+_0x6a57c5(_0x3cb2c3)+'\x20'){
for(_0x3bd553=0x0;
_0x284458=_0x5548ba[_0x3bd553++];
)0x0>_0x4f0beb['indexOf']('\x20'+_0x284458+'\x20')&&(_0x4f0beb+=_0x284458+'\x20');
_0x4f0beb=_0x6a57c5(_0x4f0beb);
_0x3cb2c3!==_0x4f0beb&&_0x1fcc18['setAttribute']('class',_0x4f0beb);

}return this;

},'removeClass':function(_0xe2bdcf){
var _0x24b847,_0x5e4a5e,_0x3d1034,_0x3eacd7,_0x4d60f2,_0x239fd4,_0x29c0a0=0x0;
if(_0xc1013a['isFunction'](_0xe2bdcf))return this['each'](function(_0x119950){
_0xc1013a(this)['removeClass'](_0xe2bdcf['call'](this,_0x119950,_0x24d804(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0xe2bdcf&&_0xe2bdcf)for(_0x24b847=_0xe2bdcf['match'](_0x1a74ff)||[];
_0x5e4a5e=this[_0x29c0a0++];
)if(_0x3eacd7=_0x24d804(_0x5e4a5e),_0x3d1034=0x1===_0x5e4a5e['nodeType']&&'\x20'+_0x6a57c5(_0x3eacd7)+'\x20'){
for(_0x239fd4=0x0;
_0x4d60f2=_0x24b847[_0x239fd4++];
)for(;
-0x1<_0x3d1034['indexOf']('\x20'+_0x4d60f2+'\x20');
)_0x3d1034=_0x3d1034['replace']('\x20'+_0x4d60f2+'\x20','\x20');
_0x3d1034=_0x6a57c5(_0x3d1034);
_0x3eacd7!==_0x3d1034&&_0x5e4a5e['setAttribute']('class',_0x3d1034);

}return this;

},'toggleClass':function(_0x54c8dc,_0x5af78e){
var _0x20c8cd=typeof _0x54c8dc;
return'boolean'==typeof _0x5af78e&&'string'===_0x20c8cd?_0x5af78e?this['addClass'](_0x54c8dc):this['removeClass'](_0x54c8dc):_0xc1013a['isFunction'](_0x54c8dc)?this['each'](function(_0x425a1a){
_0xc1013a(this)['toggleClass'](_0x54c8dc['call'](this,_0x425a1a,_0x24d804(this),_0x5af78e),_0x5af78e);

}):this['each'](function(){
var _0xba57d,_0x42974e,_0x2603a1,_0x3a2fcf;
if('string'===_0x20c8cd){
_0x42974e=0x0;
_0x2603a1=_0xc1013a(this);
for(_0x3a2fcf=_0x54c8dc['match'](_0x1a74ff)||[];
_0xba57d=_0x3a2fcf[_0x42974e++];
)_0x2603a1['hasClass'](_0xba57d)?_0x2603a1['removeClass'](_0xba57d):_0x2603a1['addClass'](_0xba57d);

}else void 0x0!==_0x54c8dc&&'boolean'!==_0x20c8cd||(_0xba57d=_0x24d804(this),_0xba57d&&_0x3b5cd7['set'](this,'__className__',_0xba57d),this['setAttribute']&&this['setAttribute']('class',_0xba57d||!0x1===_0x54c8dc?'':_0x3b5cd7['get'](this,'__className__')||''));

});

},'hasClass':function(_0x273722){
var _0x1ab88b,_0x56e20d=0x0;
for(_0x273722='\x20'+_0x273722+'\x20';
_0x1ab88b=this[_0x56e20d++];
)if(0x1===_0x1ab88b['nodeType']&&-0x1<('\x20'+_0x6a57c5(_0x24d804(_0x1ab88b))+'\x20')['indexOf'](_0x273722))return!0x0;
return!0x1;

}
});
var _0xd87650=/\r/g;
_0xc1013a['fn']['extend']({
'val':function(_0x219dd5){
var _0x3b03dc,_0x36c5ae,_0x24f94c,_0x50af28=this[0x0];
if(arguments['length'])return _0x24f94c=_0xc1013a['isFunction'](_0x219dd5),this['each'](function(_0x22304f){
var _0x978299;
0x1===this['nodeType']&&(_0x978299=_0x24f94c?_0x219dd5['call'](this,_0x22304f,_0xc1013a(this)['val']()):_0x219dd5,null==_0x978299?_0x978299='':'number'==typeof _0x978299?_0x978299+='':Array['isArray'](_0x978299)&&(_0x978299=_0xc1013a['map'](_0x978299,function(_0x169075){
return null==_0x169075?'':_0x169075+'';

})),_0x3b03dc=_0xc1013a['valHooks'][this['type']]||_0xc1013a['valHooks'][this['nodeName']['toLowerCase']()],_0x3b03dc&&'set'in _0x3b03dc&&void 0x0!==_0x3b03dc['set'](this,_0x978299,'value')||(this['value']=_0x978299));

});
if(_0x50af28)return _0x3b03dc=_0xc1013a['valHooks'][_0x50af28['type']]||_0xc1013a['valHooks'][_0x50af28['nodeName']['toLowerCase']()],_0x3b03dc&&'get'in _0x3b03dc&&void 0x0!==(_0x36c5ae=_0x3b03dc['get'](_0x50af28,'value'))?_0x36c5ae:(_0x36c5ae=_0x50af28['value'],'string'==typeof _0x36c5ae?_0x36c5ae['replace'](_0xd87650,''):null==_0x36c5ae?'':_0x36c5ae);

}
});
_0xc1013a['extend']({
'valHooks':{
'option':{
'get':function(_0x43ee4a){
var _0xb904c7=_0xc1013a['find']['attr'](_0x43ee4a,'value');
return null!=_0xb904c7?_0xb904c7:_0x6a57c5(_0xc1013a['text'](_0x43ee4a));

}
},'select':{
'get':function(_0x35249c){
var _0x47a9d4,_0x4bbe36,_0x19e1d5=_0x35249c['options'],_0x3d184d=_0x35249c['selectedIndex'],_0x5bd4a2='select-one'===_0x35249c['type'],_0x383b84=_0x5bd4a2?null:[],_0x243ecf=_0x5bd4a2?_0x3d184d+0x1:_0x19e1d5['length'];
for(_0x4bbe36=0x0>_0x3d184d?_0x243ecf:_0x5bd4a2?_0x3d184d:0x0;
_0x4bbe36<_0x243ecf;
_0x4bbe36++)if(_0x47a9d4=_0x19e1d5[_0x4bbe36],(_0x47a9d4['selected']||_0x4bbe36===_0x3d184d)&&!_0x47a9d4['disabled']&&(!_0x47a9d4['parentNode']['disabled']||!_0x5d2b70(_0x47a9d4['parentNode'],'optgroup'))){
if(_0x35249c=_0xc1013a(_0x47a9d4)['val'](),_0x5bd4a2)return _0x35249c;
_0x383b84['push'](_0x35249c);

}return _0x383b84;

},'set':function(_0x45fa95,_0x31b299){
for(var _0x43d83e,_0x2511d2,_0x468cac=_0x45fa95['options'],_0x202f5d=_0xc1013a['makeArray'](_0x31b299),_0x1cbbe4=_0x468cac['length'];
_0x1cbbe4--;
)_0x2511d2=_0x468cac[_0x1cbbe4],(_0x2511d2['selected']=-0x1<_0xc1013a['inArray'](_0xc1013a['valHooks']['option']['get'](_0x2511d2),_0x202f5d))&&(_0x43d83e=!0x0);
return _0x43d83e||(_0x45fa95['selectedIndex']=-0x1),_0x202f5d;

}
}
}
});
_0xc1013a['each'](['radio','checkbox'],function(){
_0xc1013a['valHooks'][this]={
'set':function(_0x58ab49,_0x552723){
if(Array['isArray'](_0x552723))return _0x58ab49['checked']=-0x1<_0xc1013a['inArray'](_0xc1013a(_0x58ab49)['val'](),_0x552723);

}
};
_0xf32ebe['checkOn']||(_0xc1013a['valHooks'][this]['get']=function(_0x32e5e0){
return null===_0x32e5e0['getAttribute']('value')?'on':_0x32e5e0['value'];

});

});
var _0x2788b0=/^(?:focusinfocus|focusoutblur)$/;
_0xc1013a['extend'](_0xc1013a['event'],{
'trigger':function(_0x5f323a,_0x1e0e41,_0x1ed347,_0x31bf1c){
var _0x5dbb24,_0x296924,_0x462c69,_0x543476,_0x4d8af8,_0x3e9b4e,_0x5c6df1,_0x27f281=[_0x1ed347||_0x2c5431],_0x5073d2=_0xde701f['call'](_0x5f323a,'type')?_0x5f323a['type']:_0x5f323a;
_0x5dbb24=_0xde701f['call'](_0x5f323a,'namespace')?_0x5f323a['namespace']['split']('.'):[];
if(_0x296924=_0x462c69=_0x1ed347=_0x1ed347||_0x2c5431,0x3!==_0x1ed347['nodeType']&&0x8!==_0x1ed347['nodeType']&&!_0x2788b0['test'](_0x5073d2+_0xc1013a['event']['triggered'])&&(-0x1<_0x5073d2['indexOf']('.')&&(_0x5dbb24=_0x5073d2['split']('.'),_0x5073d2=_0x5dbb24['shift'](),_0x5dbb24['sort']()),_0x4d8af8=0x0>_0x5073d2['indexOf'](':')&&'on'+_0x5073d2,_0x5f323a=_0x5f323a[_0xc1013a['expando']]?_0x5f323a:new _0xc1013a['Event'](_0x5073d2,'object'==typeof _0x5f323a&&_0x5f323a),_0x5f323a['isTrigger']=_0x31bf1c?0x2:0x3,_0x5f323a['namespace']=_0x5dbb24['join']('.'),_0x5f323a['rnamespace']=_0x5f323a['namespace']?RegExp('(^|\x5c.)'+_0x5dbb24['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x5f323a['result']=void 0x0,_0x5f323a['target']||(_0x5f323a['target']=_0x1ed347),_0x1e0e41=null==_0x1e0e41?[_0x5f323a]:_0xc1013a['makeArray'](_0x1e0e41,[_0x5f323a]),_0x5c6df1=_0xc1013a['event']['special'][_0x5073d2]||{

},_0x31bf1c||!_0x5c6df1['trigger']||!0x1!==_0x5c6df1['trigger']['apply'](_0x1ed347,_0x1e0e41))){
if(!_0x31bf1c&&!_0x5c6df1['noBubble']&&!_0xc1013a['isWindow'](_0x1ed347)){
_0x543476=_0x5c6df1['delegateType']||_0x5073d2;
for(_0x2788b0['test'](_0x543476+_0x5073d2)||(_0x296924=_0x296924['parentNode']);
_0x296924;
_0x296924=_0x296924['parentNode'])_0x27f281['push'](_0x296924),_0x462c69=_0x296924;
_0x462c69===(_0x1ed347['ownerDocument']||_0x2c5431)&&_0x27f281['push'](_0x462c69['defaultView']||_0x462c69['parentWindow']||_0x4bfee2);

}for(_0x5dbb24=0x0;
(_0x296924=_0x27f281[_0x5dbb24++])&&!_0x5f323a['isPropagationStopped']();
)_0x5f323a['type']=0x1<_0x5dbb24?_0x543476:_0x5c6df1['bindType']||_0x5073d2,(_0x3e9b4e=(_0x3b5cd7['get'](_0x296924,'events')||{

})[_0x5f323a['type']]&&_0x3b5cd7['get'](_0x296924,'handle'))&&_0x3e9b4e['apply'](_0x296924,_0x1e0e41),(_0x3e9b4e=_0x4d8af8&&_0x296924[_0x4d8af8])&&_0x3e9b4e['apply']&&_0x4761b3(_0x296924)&&(_0x5f323a['result']=_0x3e9b4e['apply'](_0x296924,_0x1e0e41),!0x1===_0x5f323a['result']&&_0x5f323a['preventDefault']());
return _0x5f323a['type']=_0x5073d2,_0x31bf1c||_0x5f323a['isDefaultPrevented']()||_0x5c6df1['_default']&&!0x1!==_0x5c6df1['_default']['apply'](_0x27f281['pop'](),_0x1e0e41)||!_0x4761b3(_0x1ed347)||_0x4d8af8&&_0xc1013a['isFunction'](_0x1ed347[_0x5073d2])&&!_0xc1013a['isWindow'](_0x1ed347)&&(_0x462c69=_0x1ed347[_0x4d8af8],_0x462c69&&(_0x1ed347[_0x4d8af8]=null),_0xc1013a['event']['triggered']=_0x5073d2,_0x1ed347[_0x5073d2](),_0xc1013a['event']['triggered']=void 0x0,_0x462c69&&(_0x1ed347[_0x4d8af8]=_0x462c69)),_0x5f323a['result'];

}
},'simulate':function(_0xf78cce,_0x3cf97c,_0xdeacb7){
_0xf78cce=_0xc1013a['extend'](new _0xc1013a['Event'](),_0xdeacb7,{
'type':_0xf78cce,'isSimulated':!0x0
});
_0xc1013a['event']['trigger'](_0xf78cce,null,_0x3cf97c);

}
});
_0xc1013a['fn']['extend']({
'trigger':function(_0x23900e,_0x575c19){
return this['each'](function(){
_0xc1013a['event']['trigger'](_0x23900e,_0x575c19,this);

});

},'triggerHandler':function(_0x478afa,_0x3fb4cb){
var _0x36b96e=this[0x0];
if(_0x36b96e)return _0xc1013a['event']['trigger'](_0x478afa,_0x3fb4cb,_0x36b96e,!0x0);

}
});
_0xc1013a['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x2b3a1f,_0x143332){
_0xc1013a['fn'][_0x143332]=function(_0x59f42f,_0x527806){
return 0x0<arguments['length']?this['on'](_0x143332,null,_0x59f42f,_0x527806):this['trigger'](_0x143332);

};

});
_0xc1013a['fn']['extend']({
'hover':function(_0x765e82,_0x3e3259){
return this['mouseenter'](_0x765e82)['mouseleave'](_0x3e3259||_0x765e82);

}
});
_0xf32ebe['focusin']='onfocusin'in _0x4bfee2;
_0xf32ebe['focusin']||_0xc1013a['each']({
'focus':'focusin','blur':'focusout'
},function(_0x22582b,_0x1db335){
var _0x1f33de=function(_0x3e9508){
_0xc1013a['event']['simulate'](_0x1db335,_0x3e9508['target'],_0xc1013a['event']['fix'](_0x3e9508));

};
_0xc1013a['event']['special'][_0x1db335]={
'setup':function(){
var _0x467209=this['ownerDocument']||this,_0x4ccbcd=_0x3b5cd7['access'](_0x467209,_0x1db335);
_0x4ccbcd||_0x467209['addEventListener'](_0x22582b,_0x1f33de,!0x0);
_0x3b5cd7['access'](_0x467209,_0x1db335,(_0x4ccbcd||0x0)+0x1);

},'teardown':function(){
var _0x155156=this['ownerDocument']||this,_0x1fd811=_0x3b5cd7['access'](_0x155156,_0x1db335)-0x1;
_0x1fd811?_0x3b5cd7['access'](_0x155156,_0x1db335,_0x1fd811):(_0x155156['removeEventListener'](_0x22582b,_0x1f33de,!0x0),_0x3b5cd7['remove'](_0x155156,_0x1db335));

}
};

});
var _0x4ddfea=_0x4bfee2['location'],_0xf7d927=_0xc1013a['now'](),_0x21d195=/\?/;
_0xc1013a['parseXML']=function(_0x200342){
var _0x7eb57a;
if(!_0x200342||'string'!=typeof _0x200342)return null;
try{
_0x7eb57a=new _0x4bfee2['DOMParser']()['parseFromString'](_0x200342,'text/xml');

}catch(_0x49ac86){
_0x7eb57a=void 0x0;

}return _0x7eb57a&&!_0x7eb57a['getElementsByTagName']('parsererror')['length']||_0xc1013a['error']('Invalid\x20XML:\x20'+_0x200342),_0x7eb57a;

};
var _0x3517fc=/\[\]$/,_0x1a7285=/\r?\n/g,_0x1efa2a=/^(?:submit|button|image|reset|file)$/i,_0xb44728=/^(?:input|select|textarea|keygen)/i;
_0xc1013a['param']=function(_0x701a5f,_0x4ae18a){
var _0x5689ce,_0x459243=[],_0x20dcb1=function(_0x1e2cae,_0x4a0935){
var _0x32404a=_0xc1013a['isFunction'](_0x4a0935)?_0x4a0935():_0x4a0935;
_0x459243[_0x459243['length']]=encodeURIComponent(_0x1e2cae)+'='+encodeURIComponent(null==_0x32404a?'':_0x32404a);

};
if(Array['isArray'](_0x701a5f)||_0x701a5f['jquery']&&!_0xc1013a['isPlainObject'](_0x701a5f))_0xc1013a['each'](_0x701a5f,function(){
_0x20dcb1(this['name'],this['value']);

});
else for(_0x5689ce in _0x701a5f)_0x19dd5b(_0x5689ce,_0x701a5f[_0x5689ce],_0x4ae18a,_0x20dcb1);
return _0x459243['join']('&');

};
_0xc1013a['fn']['extend']({
'serialize':function(){
return _0xc1013a['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x19d35c=_0xc1013a['prop'](this,'elements');
return _0x19d35c?_0xc1013a['makeArray'](_0x19d35c):this;

})['filter'](function(){
var _0x449522=this['type'];
return this['name']&&!_0xc1013a(this)['is'](':disabled')&&_0xb44728['test'](this['nodeName'])&&!_0x1efa2a['test'](_0x449522)&&(this['checked']||!_0x1f593e['test'](_0x449522));

})['map'](function(_0x47cf77,_0x5ad5ee){
var _0x445c92=_0xc1013a(this)['val']();
return null==_0x445c92?null:Array['isArray'](_0x445c92)?_0xc1013a['map'](_0x445c92,function(_0x4d3b56){
return{
'name':_0x5ad5ee['name'],'value':_0x4d3b56['replace'](_0x1a7285,'\x0d\x0a')
};

}):{
'name':_0x5ad5ee['name'],'value':_0x445c92['replace'](_0x1a7285,'\x0d\x0a')
};

})['get']();

}
});
var _0x5cdec8=/%20/g,_0x4e6826=/#.*$/,_0x476e10=/([?&])_=[^&]*/,_0x1d0cc0=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x539b2b=/^(?:GET|HEAD)$/,_0x102181=/^\/\//,_0x2ada1e={

},_0x391a1e={

},_0xc82f33='*/'['concat']('*'),_0x49c2de=_0x2c5431['createElement']('a');
_0x49c2de['href']=_0x4ddfea['href'];
_0xc1013a['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x4ddfea['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x4ddfea['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0xc82f33,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0xc1013a['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x17c152,_0xb47d4b){
return _0xb47d4b?_0x40bfa5(_0x40bfa5(_0x17c152,_0xc1013a['ajaxSettings']),_0xb47d4b):_0x40bfa5(_0xc1013a['ajaxSettings'],_0x17c152);

},'ajaxPrefilter':_0x34bc51(_0x2ada1e),'ajaxTransport':_0x34bc51(_0x391a1e),'ajax':function(_0x59d272,_0xa6de56){
function _0x4faaf1(_0x397d1a,_0x5ed8ff,_0x1ec8dc,_0x482211){
var _0xef9093,_0x586235,_0x124c85,_0x29b327,_0x1a5a38=_0x5ed8ff;
if(!_0x35f509){
_0x35f509=!0x0;
_0x38b90d&&_0x4bfee2['clearTimeout'](_0x38b90d);
_0x31debc=void 0x0;
_0x5dcd4d=_0x482211||'';
_0x5e31b2['readyState']=0x0<_0x397d1a?0x4:0x0;
_0x482211=0xc8<=_0x397d1a&&0x12c>_0x397d1a||0x130===_0x397d1a;
if(_0x1ec8dc){
_0x124c85=_0x57a793;
for(var _0x1730fe=_0x5e31b2,_0x2909cd,_0x3d5009,_0xcf6e4f,_0x25d621,_0xddfefe=_0x124c85['contents'],_0x6c3ec1=_0x124c85['dataTypes'];
'*'===_0x6c3ec1[0x0];
)_0x6c3ec1['shift'](),void 0x0===_0x2909cd&&(_0x2909cd=_0x124c85['mimeType']||_0x1730fe['getResponseHeader']('Content-Type'));
if(_0x2909cd)for(_0x3d5009 in _0xddfefe)if(_0xddfefe[_0x3d5009]&&_0xddfefe[_0x3d5009]['test'](_0x2909cd)){
_0x6c3ec1['unshift'](_0x3d5009);
break;

}if(_0x6c3ec1[0x0]in _0x1ec8dc)_0xcf6e4f=_0x6c3ec1[0x0];
else{
for(_0x3d5009 in _0x1ec8dc){
if(!_0x6c3ec1[0x0]||_0x124c85['converters'][_0x3d5009+'\x20'+_0x6c3ec1[0x0]]){
_0xcf6e4f=_0x3d5009;
break;

}_0x25d621||(_0x25d621=_0x3d5009);

}_0xcf6e4f=_0xcf6e4f||_0x25d621;

}_0x124c85=_0x1ec8dc=_0xcf6e4f?(_0xcf6e4f!==_0x6c3ec1[0x0]&&_0x6c3ec1['unshift'](_0xcf6e4f),_0x1ec8dc[_0xcf6e4f]):void 0x0;

}var _0x5b04d9;
_0x7f087d:{
_0x1ec8dc=_0x57a793;
_0x2909cd=_0x124c85;
_0x3d5009=_0x5e31b2;
_0xcf6e4f=_0x482211;
var _0x1c6cec,_0x26b854,_0x2949dc;
_0x124c85={

};
_0x1730fe=_0x1ec8dc['dataTypes']['slice']();
if(_0x1730fe[0x1])for(_0x1c6cec in _0x1ec8dc['converters'])_0x124c85[_0x1c6cec['toLowerCase']()]=_0x1ec8dc['converters'][_0x1c6cec];
for(_0x25d621=_0x1730fe['shift']();
_0x25d621;
)if(_0x1ec8dc['responseFields'][_0x25d621]&&(_0x3d5009[_0x1ec8dc['responseFields'][_0x25d621]]=_0x2909cd),!_0x2949dc&&_0xcf6e4f&&_0x1ec8dc['dataFilter']&&(_0x2909cd=_0x1ec8dc['dataFilter'](_0x2909cd,_0x1ec8dc['dataType'])),_0x2949dc=_0x25d621,_0x25d621=_0x1730fe['shift']())if('*'===_0x25d621)_0x25d621=_0x2949dc;
else if('*'!==_0x2949dc&&_0x2949dc!==_0x25d621){
if(_0x1c6cec=_0x124c85[_0x2949dc+'\x20'+_0x25d621]||_0x124c85['*\x20'+_0x25d621],!_0x1c6cec)for(_0x5b04d9 in _0x124c85)if(_0x26b854=_0x5b04d9['split']('\x20'),_0x26b854[0x1]===_0x25d621&&(_0x1c6cec=_0x124c85[_0x2949dc+'\x20'+_0x26b854[0x0]]||_0x124c85['*\x20'+_0x26b854[0x0]])){
!0x0===_0x1c6cec?_0x1c6cec=_0x124c85[_0x5b04d9]:!0x0!==_0x124c85[_0x5b04d9]&&(_0x25d621=_0x26b854[0x0],_0x1730fe['unshift'](_0x26b854[0x1]));
break;

}if(!0x0!==_0x1c6cec)if(_0x1c6cec&&_0x1ec8dc['throws'])_0x2909cd=_0x1c6cec(_0x2909cd);
else try{
_0x2909cd=_0x1c6cec(_0x2909cd);

}catch(_0x4bad7c){
_0x5b04d9={
'state':'parsererror','error':_0x1c6cec?_0x4bad7c:'No\x20conversion\x20from\x20'+_0x2949dc+'\x20to\x20'+_0x25d621
};
break _0x7f087d;

}
}_0x5b04d9={
'state':'success','data':_0x2909cd
};

}_0x124c85=_0x5b04d9;
_0x482211?(_0x57a793['ifModified']&&(_0x29b327=_0x5e31b2['getResponseHeader']('Last-Modified'),_0x29b327&&(_0xc1013a['lastModified'][_0x2cd3a8]=_0x29b327),_0x29b327=_0x5e31b2['getResponseHeader']('etag'),_0x29b327&&(_0xc1013a['etag'][_0x2cd3a8]=_0x29b327)),0xcc===_0x397d1a||'HEAD'===_0x57a793['type']?_0x1a5a38='nocontent':0x130===_0x397d1a?_0x1a5a38='notmodified':(_0x1a5a38=_0x124c85['state'],_0xef9093=_0x124c85['data'],_0x586235=_0x124c85['error'],_0x482211=!_0x586235)):(_0x586235=_0x1a5a38,!_0x397d1a&&_0x1a5a38||(_0x1a5a38='error',0x0>_0x397d1a&&(_0x397d1a=0x0)));
_0x5e31b2['status']=_0x397d1a;
_0x5e31b2['statusText']=(_0x5ed8ff||_0x1a5a38)+'';
_0x482211?_0x518b8b['resolveWith'](_0x29cdeb,[_0xef9093,_0x1a5a38,_0x5e31b2]):_0x518b8b['rejectWith'](_0x29cdeb,[_0x5e31b2,_0x1a5a38,_0x586235]);
_0x5e31b2['statusCode'](_0x43aa20);
_0x43aa20=void 0x0;
_0x18ff70&&_0x164a01['trigger'](_0x482211?'ajaxSuccess':'ajaxError',[_0x5e31b2,_0x57a793,_0x482211?_0xef9093:_0x586235]);
_0xf612c5['fireWith'](_0x29cdeb,[_0x5e31b2,_0x1a5a38]);
_0x18ff70&&(_0x164a01['trigger']('ajaxComplete',[_0x5e31b2,_0x57a793]),--_0xc1013a['active']||_0xc1013a['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x59d272&&(_0xa6de56=_0x59d272,_0x59d272=void 0x0);
_0xa6de56=_0xa6de56||{

};
var _0x31debc,_0x2cd3a8,_0x5dcd4d,_0x46966a,_0x38b90d,_0x49a7e5,_0x35f509,_0x18ff70,_0x3cb2a7,_0x324840,_0x57a793=_0xc1013a['ajaxSetup']({

},_0xa6de56),_0x29cdeb=_0x57a793['context']||_0x57a793,_0x164a01=_0x57a793['context']&&(_0x29cdeb['nodeType']||_0x29cdeb['jquery'])?_0xc1013a(_0x29cdeb):_0xc1013a['event'],_0x518b8b=_0xc1013a['Deferred'](),_0xf612c5=_0xc1013a['Callbacks']('once\x20memory'),_0x43aa20=_0x57a793['statusCode']||{

},_0x4be31b={

},_0x519acb={

},_0x1d5f58='canceled',_0x5e31b2={
'readyState':0x0,'getResponseHeader':function(_0x36aba8){
var _0xa51184;
if(_0x35f509){
if(!_0x46966a)for(_0x46966a={

};
_0xa51184=_0x1d0cc0['exec'](_0x5dcd4d);
)_0x46966a[_0xa51184[0x1]['toLowerCase']()]=_0xa51184[0x2];
_0xa51184=_0x46966a[_0x36aba8['toLowerCase']()];

}return null==_0xa51184?null:_0xa51184;

},'getAllResponseHeaders':function(){
return _0x35f509?_0x5dcd4d:null;

},'setRequestHeader':function(_0x55dd9a,_0x151a1a){
return null==_0x35f509&&(_0x55dd9a=_0x519acb[_0x55dd9a['toLowerCase']()]=_0x519acb[_0x55dd9a['toLowerCase']()]||_0x55dd9a,_0x4be31b[_0x55dd9a]=_0x151a1a),this;

},'overrideMimeType':function(_0x5b236d){
return null==_0x35f509&&(_0x57a793['mimeType']=_0x5b236d),this;

},'statusCode':function(_0x22ad18){
var _0x52bb18;
if(_0x22ad18)if(_0x35f509)_0x5e31b2['always'](_0x22ad18[_0x5e31b2['status']]);
else for(_0x52bb18 in _0x22ad18)_0x43aa20[_0x52bb18]=[_0x43aa20[_0x52bb18],_0x22ad18[_0x52bb18]];
return this;

},'abort':function(_0x4f1852){
_0x4f1852=_0x4f1852||_0x1d5f58;
return _0x31debc&&_0x31debc['abort'](_0x4f1852),_0x4faaf1(0x0,_0x4f1852),this;

}
};
if(_0x518b8b['promise'](_0x5e31b2),_0x57a793['url']=((_0x59d272||_0x57a793['url']||_0x4ddfea['href'])+'')['replace'](_0x102181,_0x4ddfea['protocol']+'//'),_0x57a793['type']=_0xa6de56['method']||_0xa6de56['type']||_0x57a793['method']||_0x57a793['type'],_0x57a793['dataTypes']=(_0x57a793['dataType']||'*')['toLowerCase']()['match'](_0x1a74ff)||[''],null==_0x57a793['crossDomain']){
_0x49a7e5=_0x2c5431['createElement']('a');
try{
_0x49a7e5['href']=_0x57a793['url'],_0x49a7e5['href']=_0x49a7e5['href'],_0x57a793['crossDomain']=_0x49c2de['protocol']+'//'+_0x49c2de['host']!=_0x49a7e5['protocol']+'//'+_0x49a7e5['host'];

}catch(_0x15be68){
_0x57a793['crossDomain']=!0x0;

}
}if(_0x57a793['data']&&_0x57a793['processData']&&'string'!=typeof _0x57a793['data']&&(_0x57a793['data']=_0xc1013a['param'](_0x57a793['data'],_0x57a793['traditional'])),_0x922af2(_0x2ada1e,_0x57a793,_0xa6de56,_0x5e31b2),_0x35f509)return _0x5e31b2;
(_0x18ff70=_0xc1013a['event']&&_0x57a793['global'])&&0x0===_0xc1013a['active']++&&_0xc1013a['event']['trigger']('ajaxStart');
_0x57a793['type']=_0x57a793['type']['toUpperCase']();
_0x57a793['hasContent']=!_0x539b2b['test'](_0x57a793['type']);
_0x2cd3a8=_0x57a793['url']['replace'](_0x4e6826,'');
_0x57a793['hasContent']?_0x57a793['data']&&_0x57a793['processData']&&0x0===(_0x57a793['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x57a793['data']=_0x57a793['data']['replace'](_0x5cdec8,'+')):(_0x324840=_0x57a793['url']['slice'](_0x2cd3a8['length']),_0x57a793['data']&&(_0x2cd3a8+=(_0x21d195['test'](_0x2cd3a8)?'&':'?')+_0x57a793['data'],delete _0x57a793['data']),!0x1===_0x57a793['cache']&&(_0x2cd3a8=_0x2cd3a8['replace'](_0x476e10,'$1'),_0x324840=(_0x21d195['test'](_0x2cd3a8)?'&':'?')+'_='+_0xf7d927++ +_0x324840),_0x57a793['url']=_0x2cd3a8+_0x324840);
_0x57a793['ifModified']&&(_0xc1013a['lastModified'][_0x2cd3a8]&&_0x5e31b2['setRequestHeader']('If-Modified-Since',_0xc1013a['lastModified'][_0x2cd3a8]),_0xc1013a['etag'][_0x2cd3a8]&&_0x5e31b2['setRequestHeader']('If-None-Match',_0xc1013a['etag'][_0x2cd3a8]));
(_0x57a793['data']&&_0x57a793['hasContent']&&!0x1!==_0x57a793['contentType']||_0xa6de56['contentType'])&&_0x5e31b2['setRequestHeader']('Content-Type',_0x57a793['contentType']);
_0x5e31b2['setRequestHeader']('Accept',_0x57a793['dataTypes'][0x0]&&_0x57a793['accepts'][_0x57a793['dataTypes'][0x0]]?_0x57a793['accepts'][_0x57a793['dataTypes'][0x0]]+('*'!==_0x57a793['dataTypes'][0x0]?',\x20'+_0xc82f33+';
\x20q=0.01':''):_0x57a793['accepts']['*']);
for(_0x3cb2a7 in _0x57a793['headers'])_0x5e31b2['setRequestHeader'](_0x3cb2a7,_0x57a793['headers'][_0x3cb2a7]);
if(_0x57a793['beforeSend']&&(!0x1===_0x57a793['beforeSend']['call'](_0x29cdeb,_0x5e31b2,_0x57a793)||_0x35f509))return _0x5e31b2['abort']();
if(_0x1d5f58='abort',_0xf612c5['add'](_0x57a793['complete']),_0x5e31b2['done'](_0x57a793['success']),_0x5e31b2['fail'](_0x57a793['error']),_0x31debc=_0x922af2(_0x391a1e,_0x57a793,_0xa6de56,_0x5e31b2)){
if(_0x5e31b2['readyState']=0x1,_0x18ff70&&_0x164a01['trigger']('ajaxSend',[_0x5e31b2,_0x57a793]),_0x35f509)return _0x5e31b2;
_0x57a793['async']&&0x0<_0x57a793['timeout']&&(_0x38b90d=_0x4bfee2['setTimeout'](function(){
_0x5e31b2['abort']('timeout');

},_0x57a793['timeout']));
try{
_0x35f509=!0x1,_0x31debc['send'](_0x4be31b,_0x4faaf1);

}catch(_0x7f50d1){
if(_0x35f509)throw _0x7f50d1;
_0x4faaf1(-0x1,_0x7f50d1);

}
}else _0x4faaf1(-0x1,'No\x20Transport');
return _0x5e31b2;

},'getJSON':function(_0x2dfe48,_0x210b07,_0x5c74ef){
return _0xc1013a['get'](_0x2dfe48,_0x210b07,_0x5c74ef,'json');

},'getScript':function(_0x25362a,_0x38d520){
return _0xc1013a['get'](_0x25362a,void 0x0,_0x38d520,'script');

}
});
_0xc1013a['each'](['get','post'],function(_0x1dd491,_0x44837c){
_0xc1013a[_0x44837c]=function(_0x36b01b,_0xc9c431,_0x4e5f2e,_0x2eb98d){
return _0xc1013a['isFunction'](_0xc9c431)&&(_0x2eb98d=_0x2eb98d||_0x4e5f2e,_0x4e5f2e=_0xc9c431,_0xc9c431=void 0x0),_0xc1013a['ajax'](_0xc1013a['extend']({
'url':_0x36b01b,'type':_0x44837c,'dataType':_0x2eb98d,'data':_0xc9c431,'success':_0x4e5f2e
},_0xc1013a['isPlainObject'](_0x36b01b)&&_0x36b01b));

};

});
_0xc1013a['_evalUrl']=function(_0x3df28a){
return _0xc1013a['ajax']({
'url':_0x3df28a,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0xc1013a['fn']['extend']({
'wrapAll':function(_0x1eeac1){
var _0x2fe022;
return this[0x0]&&(_0xc1013a['isFunction'](_0x1eeac1)&&(_0x1eeac1=_0x1eeac1['call'](this[0x0])),_0x2fe022=_0xc1013a(_0x1eeac1,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x2fe022['insertBefore'](this[0x0]),_0x2fe022['map'](function(){
for(var _0x382f29=this;
_0x382f29['firstElementChild'];
)_0x382f29=_0x382f29['firstElementChild'];
return _0x382f29;

})['append'](this)),this;

},'wrapInner':function(_0x1f1e4d){
return _0xc1013a['isFunction'](_0x1f1e4d)?this['each'](function(_0x1eb954){
_0xc1013a(this)['wrapInner'](_0x1f1e4d['call'](this,_0x1eb954));

}):this['each'](function(){
var _0xe81ed9=_0xc1013a(this),_0x5e3e4a=_0xe81ed9['contents']();
_0x5e3e4a['length']?_0x5e3e4a['wrapAll'](_0x1f1e4d):_0xe81ed9['append'](_0x1f1e4d);

});

},'wrap':function(_0x26bb58){
var _0xf6e8ff=_0xc1013a['isFunction'](_0x26bb58);
return this['each'](function(_0x5bbfbc){
_0xc1013a(this)['wrapAll'](_0xf6e8ff?_0x26bb58['call'](this,_0x5bbfbc):_0x26bb58);

});

},'unwrap':function(_0x5b0a3c){
return this['parent'](_0x5b0a3c)['not']('body')['each'](function(){
_0xc1013a(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0xc1013a['expr']['pseudos']['hidden']=function(_0x53eecf){
return!_0xc1013a['expr']['pseudos']['visible'](_0x53eecf);

};
_0xc1013a['expr']['pseudos']['visible']=function(_0x386d81){
return!(!_0x386d81['offsetWidth']&&!_0x386d81['offsetHeight']&&!_0x386d81['getClientRects']()['length']);

};
_0xc1013a['ajaxSettings']['xhr']=function(){
try{
return new _0x4bfee2['XMLHttpRequest']();

}catch(_0x226483){

}
};
var _0x1d1405={
'0':0xc8,1223:0xcc
},_0x5dfcb7=_0xc1013a['ajaxSettings']['xhr']();
_0xf32ebe['cors']=!!_0x5dfcb7&&'withCredentials'in _0x5dfcb7;
_0xf32ebe['ajax']=_0x5dfcb7=!!_0x5dfcb7;
_0xc1013a['ajaxTransport'](function(_0xcfa88){
var _0x55da1b,_0x6166ba;
if(_0xf32ebe['cors']||_0x5dfcb7&&!_0xcfa88['crossDomain'])return{
'send':function(_0x30666e,_0x2a595c){
var _0x4d9a39,_0x3d0b30=_0xcfa88['xhr']();
if(_0x3d0b30['open'](_0xcfa88['type'],_0xcfa88['url'],_0xcfa88['async'],_0xcfa88['username'],_0xcfa88['password']),_0xcfa88['xhrFields'])for(_0x4d9a39 in _0xcfa88['xhrFields'])_0x3d0b30[_0x4d9a39]=_0xcfa88['xhrFields'][_0x4d9a39];
_0xcfa88['mimeType']&&_0x3d0b30['overrideMimeType']&&_0x3d0b30['overrideMimeType'](_0xcfa88['mimeType']);
_0xcfa88['crossDomain']||_0x30666e['X-Requested-With']||(_0x30666e['X-Requested-With']='XMLHttpRequest');
for(_0x4d9a39 in _0x30666e)_0x3d0b30['setRequestHeader'](_0x4d9a39,_0x30666e[_0x4d9a39]);
_0x55da1b=function(_0x542581){
return function(){
_0x55da1b&&(_0x55da1b=_0x6166ba=_0x3d0b30['onload']=_0x3d0b30['onerror']=_0x3d0b30['onabort']=_0x3d0b30['onreadystatechange']=null,'abort'===_0x542581?_0x3d0b30['abort']():'error'===_0x542581?'number'!=typeof _0x3d0b30['status']?_0x2a595c(0x0,'error'):_0x2a595c(_0x3d0b30['status'],_0x3d0b30['statusText']):_0x2a595c(_0x1d1405[_0x3d0b30['status']]||_0x3d0b30['status'],_0x3d0b30['statusText'],'text'!==(_0x3d0b30['responseType']||'text')||'string'!=typeof _0x3d0b30['responseText']?{
'binary':_0x3d0b30['response']
}:{
'text':_0x3d0b30['responseText']
},_0x3d0b30['getAllResponseHeaders']()));

};

};
_0x3d0b30['onload']=_0x55da1b();
_0x6166ba=_0x3d0b30['onerror']=_0x55da1b('error');
void 0x0!==_0x3d0b30['onabort']?_0x3d0b30['onabort']=_0x6166ba:_0x3d0b30['onreadystatechange']=function(){
0x4===_0x3d0b30['readyState']&&_0x4bfee2['setTimeout'](function(){
_0x55da1b&&_0x6166ba();

});

};
_0x55da1b=_0x55da1b('abort');
try{
_0x3d0b30['send'](_0xcfa88['hasContent']&&_0xcfa88['data']||null);

}catch(_0x33025c){
if(_0x55da1b)throw _0x33025c;

}
},'abort':function(){
_0x55da1b&&_0x55da1b();

}
};

});
_0xc1013a['ajaxPrefilter'](function(_0x53b92b){
_0x53b92b['crossDomain']&&(_0x53b92b['contents']['script']=!0x1);

});
_0xc1013a['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x9a8b92){
return _0xc1013a['globalEval'](_0x9a8b92),_0x9a8b92;

}
}
});
_0xc1013a['ajaxPrefilter']('script',function(_0x48ad87){
void 0x0===_0x48ad87['cache']&&(_0x48ad87['cache']=!0x1);
_0x48ad87['crossDomain']&&(_0x48ad87['type']='GET');

});
_0xc1013a['ajaxTransport']('script',function(_0x2615a5){
if(_0x2615a5['crossDomain']){
var _0x4a05d9,_0xc0aace;
return{
'send':function(_0x4a2ba7,_0x530292){
_0x4a05d9=_0xc1013a('<script>')['prop']({
'charset':_0x2615a5['scriptCharset'],'src':_0x2615a5['url']
})['on']('load\x20error',_0xc0aace=function(_0x11828c){
_0x4a05d9['remove']();
_0xc0aace=null;
_0x11828c&&_0x530292('error'===_0x11828c['type']?0x194:0xc8,_0x11828c['type']);

});
_0x2c5431['head']['appendChild'](_0x4a05d9[0x0]);

},'abort':function(){
_0xc0aace&&_0xc0aace();

}
};

}
});
var _0x43cd7e=[],_0x1bf8b6=/(=)\?(?=&|$)|\?\?/;
_0xc1013a['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x1df0c4=_0x43cd7e['pop']()||_0xc1013a['expando']+'_'+_0xf7d927++;
return this[_0x1df0c4]=!0x0,_0x1df0c4;

}
});
_0xc1013a['ajaxPrefilter']('json\x20jsonp',function(_0x49d621,_0xbcca0f,_0x36538f){
var _0x3cee76,_0x3ebd7f,_0x348d35,_0x27b9ed=!0x1!==_0x49d621['jsonp']&&(_0x1bf8b6['test'](_0x49d621['url'])?'url':'string'==typeof _0x49d621['data']&&0x0===(_0x49d621['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x1bf8b6['test'](_0x49d621['data'])&&'data');
if(_0x27b9ed||'jsonp'===_0x49d621['dataTypes'][0x0])return _0x3cee76=_0x49d621['jsonpCallback']=_0xc1013a['isFunction'](_0x49d621['jsonpCallback'])?_0x49d621['jsonpCallback']():_0x49d621['jsonpCallback'],_0x27b9ed?_0x49d621[_0x27b9ed]=_0x49d621[_0x27b9ed]['replace'](_0x1bf8b6,'$1'+_0x3cee76):!0x1!==_0x49d621['jsonp']&&(_0x49d621['url']+=(_0x21d195['test'](_0x49d621['url'])?'&':'?')+_0x49d621['jsonp']+'='+_0x3cee76),_0x49d621['converters']['script\x20json']=function(){
return _0x348d35||_0xc1013a['error'](_0x3cee76+'\x20was\x20not\x20called'),_0x348d35[0x0];

},_0x49d621['dataTypes'][0x0]='json',_0x3ebd7f=_0x4bfee2[_0x3cee76],_0x4bfee2[_0x3cee76]=function(){
_0x348d35=arguments;

},_0x36538f['always'](function(){
void 0x0===_0x3ebd7f?_0xc1013a(_0x4bfee2)['removeProp'](_0x3cee76):_0x4bfee2[_0x3cee76]=_0x3ebd7f;
_0x49d621[_0x3cee76]&&(_0x49d621['jsonpCallback']=_0xbcca0f['jsonpCallback'],_0x43cd7e['push'](_0x3cee76));
_0x348d35&&_0xc1013a['isFunction'](_0x3ebd7f)&&_0x3ebd7f(_0x348d35[0x0]);
_0x348d35=_0x3ebd7f=void 0x0;

}),'script';

});
var _0x400418=_0xf32ebe,_0x3bb913,_0x21c73c=_0x2c5431['implementation']['createHTMLDocument']('')['body'];
_0x3bb913=(_0x21c73c['innerHTML']='<form></form><form></form>',0x2===_0x21c73c['childNodes']['length']);
_0x400418['createHTMLDocument']=_0x3bb913;
_0xc1013a['parseHTML']=function(_0x126a08,_0x5f1afb,_0x3ed42e){
if('string'!=typeof _0x126a08)return[];
'boolean'==typeof _0x5f1afb&&(_0x3ed42e=_0x5f1afb,_0x5f1afb=!0x1);
var _0x3b4fab,_0x59cc99,_0x6fd425;
return _0x5f1afb||(_0xf32ebe['createHTMLDocument']?(_0x5f1afb=_0x2c5431['implementation']['createHTMLDocument'](''),_0x3b4fab=_0x5f1afb['createElement']('base'),_0x3b4fab['href']=_0x2c5431['location']['href'],_0x5f1afb['head']['appendChild'](_0x3b4fab)):_0x5f1afb=_0x2c5431),_0x59cc99=_0x4eb7ef['exec'](_0x126a08),_0x6fd425=!_0x3ed42e&&[],_0x59cc99?[_0x5f1afb['createElement'](_0x59cc99[0x1])]:(_0x59cc99=_0x507bd4([_0x126a08],_0x5f1afb,_0x6fd425),_0x6fd425&&_0x6fd425['length']&&_0xc1013a(_0x6fd425)['remove'](),_0xc1013a['merge']([],_0x59cc99['childNodes']));

};
_0xc1013a['fn']['load']=function(_0x324180,_0x2f3ecb,_0x506b9b){
var _0xeda401,_0x51f5c1,_0x462876,_0x18e29d=this,_0x3bcceb=_0x324180['indexOf']('\x20');
return-0x1<_0x3bcceb&&(_0xeda401=_0x6a57c5(_0x324180['slice'](_0x3bcceb)),_0x324180=_0x324180['slice'](0x0,_0x3bcceb)),_0xc1013a['isFunction'](_0x2f3ecb)?(_0x506b9b=_0x2f3ecb,_0x2f3ecb=void 0x0):_0x2f3ecb&&'object'==typeof _0x2f3ecb&&(_0x51f5c1='POST'),0x0<_0x18e29d['length']&&_0xc1013a['ajax']({
'url':_0x324180,'type':_0x51f5c1||'GET','dataType':'html','data':_0x2f3ecb
})['done'](function(_0x582ebc){
_0x462876=arguments;
_0x18e29d['html'](_0xeda401?_0xc1013a('<div>')['append'](_0xc1013a['parseHTML'](_0x582ebc))['find'](_0xeda401):_0x582ebc);

})['always'](_0x506b9b&&function(_0x45e8a6,_0x823fdc){
_0x18e29d['each'](function(){
_0x506b9b['apply'](this,_0x462876||[_0x45e8a6['responseText'],_0x823fdc,_0x45e8a6]);

});

}),this;

};
_0xc1013a['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x506978,_0x152453){
_0xc1013a['fn'][_0x152453]=function(_0x59da79){
return this['on'](_0x152453,_0x59da79);

};

});
_0xc1013a['expr']['pseudos']['animated']=function(_0x2c5a1b){
return _0xc1013a['grep'](_0xc1013a['timers'],function(_0x485851){
return _0x2c5a1b===_0x485851['elem'];

})['length'];

};
_0xc1013a['offset']={
'setOffset':function(_0x137cfd,_0x578e17,_0x3c9a44){
var _0x142d90,_0x9c3be8,_0x9f7ef4,_0x1ee4a2,_0x5ce2be,_0x4f9d43,_0x5e8975=_0xc1013a['css'](_0x137cfd,'position'),_0x3bf5c7=_0xc1013a(_0x137cfd),_0x31f318={

};
'static'===_0x5e8975&&(_0x137cfd['style']['position']='relative');
_0x5ce2be=_0x3bf5c7['offset']();
_0x9f7ef4=_0xc1013a['css'](_0x137cfd,'top');
_0x4f9d43=_0xc1013a['css'](_0x137cfd,'left');
('absolute'===_0x5e8975||'fixed'===_0x5e8975)&&-0x1<(_0x9f7ef4+_0x4f9d43)['indexOf']('auto')?(_0x142d90=_0x3bf5c7['position'](),_0x1ee4a2=_0x142d90['top'],_0x9c3be8=_0x142d90['left']):(_0x1ee4a2=parseFloat(_0x9f7ef4)||0x0,_0x9c3be8=parseFloat(_0x4f9d43)||0x0);
_0xc1013a['isFunction'](_0x578e17)&&(_0x578e17=_0x578e17['call'](_0x137cfd,_0x3c9a44,_0xc1013a['extend']({

},_0x5ce2be)));
null!=_0x578e17['top']&&(_0x31f318['top']=_0x578e17['top']-_0x5ce2be['top']+_0x1ee4a2);
null!=_0x578e17['left']&&(_0x31f318['left']=_0x578e17['left']-_0x5ce2be['left']+_0x9c3be8);
'using'in _0x578e17?_0x578e17['using']['call'](_0x137cfd,_0x31f318):_0x3bf5c7['css'](_0x31f318);

}
};
_0xc1013a['fn']['extend']({
'offset':function(_0x5907a8){
if(arguments['length'])return void 0x0===_0x5907a8?this:this['each'](function(_0x5a4453){
_0xc1013a['offset']['setOffset'](this,_0x5907a8,_0x5a4453);

});
var _0x2a5694,_0x126d6a,_0x557aba,_0x1834a5,_0x552f34=this[0x0];
if(_0x552f34)return _0x552f34['getClientRects']()['length']?(_0x557aba=_0x552f34['getBoundingClientRect'](),_0x2a5694=_0x552f34['ownerDocument'],_0x126d6a=_0x2a5694['documentElement'],_0x1834a5=_0x2a5694['defaultView'],{
'top':_0x557aba['top']+_0x1834a5['pageYOffset']-_0x126d6a['clientTop'],'left':_0x557aba['left']+_0x1834a5['pageXOffset']-_0x126d6a['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0xbbd86d,_0x308af6,_0x1646ef=this[0x0],_0x3005f0={
'top':0x0,'left':0x0
};
return'fixed'===_0xc1013a['css'](_0x1646ef,'position')?_0x308af6=_0x1646ef['getBoundingClientRect']():(_0xbbd86d=this['offsetParent'](),_0x308af6=this['offset'](),_0x5d2b70(_0xbbd86d[0x0],'html')||(_0x3005f0=_0xbbd86d['offset']()),_0x3005f0={
'top':_0x3005f0['top']+_0xc1013a['css'](_0xbbd86d[0x0],'borderTopWidth',!0x0),'left':_0x3005f0['left']+_0xc1013a['css'](_0xbbd86d[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x308af6['top']-_0x3005f0['top']-_0xc1013a['css'](_0x1646ef,'marginTop',!0x0),'left':_0x308af6['left']-_0x3005f0['left']-_0xc1013a['css'](_0x1646ef,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x411f72=this['offsetParent'];
_0x411f72&&'static'===_0xc1013a['css'](_0x411f72,'position');
)_0x411f72=_0x411f72['offsetParent'];
return _0x411f72||_0x28953b;

});

}
});
_0xc1013a['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x26ccc9,_0x27ecce){
var _0x2e7c28='pageYOffset'===_0x27ecce;
_0xc1013a['fn'][_0x26ccc9]=function(_0x23ec47){
return _0x591439(this,function(_0xf2f4c1,_0x3498f0,_0x372add){
var _0x1a3544;
return _0xc1013a['isWindow'](_0xf2f4c1)?_0x1a3544=_0xf2f4c1:0x9===_0xf2f4c1['nodeType']&&(_0x1a3544=_0xf2f4c1['defaultView']),void 0x0===_0x372add?_0x1a3544?_0x1a3544[_0x27ecce]:_0xf2f4c1[_0x3498f0]:void(_0x1a3544?_0x1a3544['scrollTo'](_0x2e7c28?_0x1a3544['pageXOffset']:_0x372add,_0x2e7c28?_0x372add:_0x1a3544['pageYOffset']):_0xf2f4c1[_0x3498f0]=_0x372add);

},_0x26ccc9,_0x23ec47,arguments['length']);

};

});
_0xc1013a['each'](['top','left'],function(_0x3979f4,_0x2db383){
_0xc1013a['cssHooks'][_0x2db383]=_0x4905bd(_0xf32ebe['pixelPosition'],function(_0x3455f5,_0x47fefb){
if(_0x47fefb)return _0x47fefb=_0x35bcf4(_0x3455f5,_0x2db383),_0x324a35['test'](_0x47fefb)?_0xc1013a(_0x3455f5)['position']()[_0x2db383]+'px':_0x47fefb;

});

});
_0xc1013a['each']({
'Height':'height','Width':'width'
},function(_0x2d1b57,_0x15d6aa){
_0xc1013a['each']({
'padding':'inner'+_0x2d1b57,'content':_0x15d6aa,'':'outer'+_0x2d1b57
},function(_0x56e9a0,_0x20ebf0){
_0xc1013a['fn'][_0x20ebf0]=function(_0x16a83f,_0x6d6eff){
var _0x47fa0c=arguments['length']&&(_0x56e9a0||'boolean'!=typeof _0x16a83f),_0x19500c=_0x56e9a0||(!0x0===_0x16a83f||!0x0===_0x6d6eff?'margin':'border');
return _0x591439(this,function(_0x5c5dbe,_0x5bb00f,_0x5e88aa){
var _0x3ec13a;
return _0xc1013a['isWindow'](_0x5c5dbe)?0x0===_0x20ebf0['indexOf']('outer')?_0x5c5dbe['inner'+_0x2d1b57]:_0x5c5dbe['document']['documentElement']['client'+_0x2d1b57]:0x9===_0x5c5dbe['nodeType']?(_0x3ec13a=_0x5c5dbe['documentElement'],Math['max'](_0x5c5dbe['body']['scroll'+_0x2d1b57],_0x3ec13a['scroll'+_0x2d1b57],_0x5c5dbe['body']['offset'+_0x2d1b57],_0x3ec13a['offset'+_0x2d1b57],_0x3ec13a['client'+_0x2d1b57])):void 0x0===_0x5e88aa?_0xc1013a['css'](_0x5c5dbe,_0x5bb00f,_0x19500c):_0xc1013a['style'](_0x5c5dbe,_0x5bb00f,_0x5e88aa,_0x19500c);

},_0x15d6aa,_0x47fa0c?_0x16a83f:void 0x0,_0x47fa0c);

};

});

});
_0xc1013a['fn']['extend']({
'bind':function(_0x1f4245,_0x2d85ab,_0x104178){
return this['on'](_0x1f4245,null,_0x2d85ab,_0x104178);

},'unbind':function(_0x5d72fc,_0x206e78){
return this['off'](_0x5d72fc,null,_0x206e78);

},'delegate':function(_0x1efdac,_0xa19bf,_0x568f14,_0x91b4f9){
return this['on'](_0xa19bf,_0x1efdac,_0x568f14,_0x91b4f9);

},'undelegate':function(_0x2f0065,_0x17698b,_0x1d02a3){
return 0x1===arguments['length']?this['off'](_0x2f0065,'**'):this['off'](_0x17698b,_0x2f0065||'**',_0x1d02a3);

}
});
_0xc1013a['holdReady']=function(_0x3bedc4){
_0x3bedc4?_0xc1013a['readyWait']++:_0xc1013a['ready'](!0x0);

};
_0xc1013a['isArray']=Array['isArray'];
_0xc1013a['parseJSON']=JSON['parse'];
_0xc1013a['nodeName']=_0x5d2b70;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0xc1013a;

});
var _0x45a608=_0x4bfee2['jQuery'],_0xcc49d6=_0x4bfee2['$'];
return _0xc1013a['noConflict']=function(_0x59a185){
return _0x4bfee2['$']===_0xc1013a&&(_0x4bfee2['$']=_0xcc49d6),_0x59a185&&_0x4bfee2['jQuery']===_0xc1013a&&(_0x4bfee2['jQuery']=_0x45a608),_0xc1013a;

},_0x3ca8e2||(_0x4bfee2['jQuery']=_0x4bfee2['$']=_0xc1013a),_0xc1013a;

});
function getInternetExplorerVersion(){
var _0x263fc1=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x263fc1=parseFloat(RegExp['$1']));
return _0x263fc1;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0xace563){
for(var _0x2fe0cd=window['location']['search']['substring'](0x1)['split']('&'),_0x113b2e=0x0;
_0x113b2e<_0x2fe0cd['length'];
_0x113b2e++){
var _0x22a4d9=_0x2fe0cd[_0x113b2e]['split']('=');
if(decodeURIComponent(_0x22a4d9[0x0])==_0xace563)return decodeURIComponent(_0x22a4d9[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0xfc48c5,_0xd3eae2){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0xd3eae2||null;
this['settings']={

};
for(var _0x5d09cf in this['defaults'])this['settings'][_0x5d09cf]=this['defaults'][_0x5d09cf];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0xfc48c5))for(var _0x399bac in _0xfc48c5)this['settings'][_0x399bac]=_0xfc48c5[_0x399bac];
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
var _0x204b64=this,_0x574f55=this['settings'],_0x9848f9={

},_0x1d3f24;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x9848f9=jukebox['Manager']['features']);
if(!0x0===_0x9848f9['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x489265=function(_0x4ce547){
_0x204b64['__addToManager'](_0x4ce547);

};
this['context']['addEventListener']('canplaythrough',_0x489265,!0x0);
window['setTimeout'](function(){
_0x204b64['context']['removeEventListener']('canplaythrough',_0x489265,!0x0);
_0x489265('timeout');

},_0x574f55['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x1d3f24 in this['HTML5API'])this[_0x1d3f24]=this['HTML5API'][_0x1d3f24];
0x1<_0x9848f9['channels']?!0x0===_0x574f55['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x574f55['spritemap'][_0x574f55['autoplay']]&&this['play'](_0x574f55['autoplay']):0x1===_0x9848f9['channels']&&void 0x0!==_0x574f55['spritemap'][_0x574f55['autoplay']]&&(this['backgroundMusic']=_0x574f55['spritemap'][_0x574f55['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x574f55['autoplay']));
0x1==_0x9848f9['channels']&&!0x0!==_0x574f55['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x204b64['isPlaying']&&(_0x204b64['pause'](),_0x204b64['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x204b64['__wasAutoPaused']&&(_0x204b64['resume'](),delete _0x204b64['_wasAutoPaused']);

}));

}else if(!0x0===_0x9848f9['flashaudio']){
for(_0x1d3f24 in this['FLASHAPI'])this[_0x1d3f24]=this['FLASHAPI'][_0x1d3f24];
_0x9848f9=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x574f55['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x9848f9);
!0x0===_0x574f55['autoplay']?this['play'](0x0):_0x574f55['spritemap'][_0x574f55['autoplay']]&&this['play'](_0x574f55['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x456a68){
var _0x55f63e,_0x40b47b=this['settings']['flashMediaElement'],_0x92b12e,_0x1213a9={
'flashvars':_0x456a68['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x55f63e=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x55f63e);
var _0x53506f=document['createElement']('object');
_0x53506f['id']='jukebox-flashstream-'+this['id'];
_0x53506f['setAttribute']('type','application/x-shockwave-flash');
_0x53506f['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x53506f['setAttribute']('width','0');
_0x53506f['setAttribute']('height','0');
_0x1213a9['movie']=_0x40b47b+'?x='+(Date['now']?Date['now']():+new Date());
_0x1213a9['flashvars']=_0x456a68['join']('&amp;
');
for(_0x92b12e in _0x1213a9)_0x456a68=document['createElement']('param'),_0x456a68['setAttribute']('name',_0x92b12e),_0x456a68['setAttribute']('value',_0x1213a9[_0x92b12e]),_0x53506f['appendChild'](_0x456a68);
_0x55f63e['outerHTML']=_0x53506f['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x55f63e=document['createElement']('embed');
_0x55f63e['id']='jukebox-flashstream-'+this['id'];
_0x55f63e['setAttribute']('type','application/x-shockwave-flash');
_0x55f63e['setAttribute']('width','100');
_0x55f63e['setAttribute']('height','100');
_0x1213a9['play']=!0x1;
_0x1213a9['loop']=!0x1;
_0x1213a9['src']=_0x40b47b+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x92b12e in _0x1213a9)_0x55f63e['setAttribute'](_0x92b12e,_0x1213a9[_0x92b12e]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x55f63e);
this['context']=_0x55f63e;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x81a199=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x81a199,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x81a199-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x53784b,_0x551324){
if(null!==this['isPlaying']&&!0x0!==_0x551324)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x53784b,this['id']);
else{
var _0x326612=this['settings']['spritemap'],_0x3f3f41;
if(void 0x0!==_0x326612[_0x53784b])_0x3f3f41=_0x326612[_0x53784b]['start'];
else if('number'===typeof _0x53784b){
_0x3f3f41=_0x53784b;
for(var _0x3714df in _0x326612)if(_0x3f3f41>=_0x326612[_0x3714df]['start']&&_0x3f3f41<=_0x326612[_0x3714df]['end']){
_0x53784b=_0x3714df;
break;

}
}void 0x0!==_0x3f3f41&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x326612[_0x53784b])&&(this['isPlaying']=this['settings']['spritemap'][_0x53784b],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x3f3f41));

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

},'resume':function(_0x21bf71){
_0x21bf71='number'===typeof _0x21bf71?_0x21bf71:this['__lastPosition'];
if(null!==_0x21bf71)return this['play'](_0x21bf71),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x173c14){
this['context']['volume']=_0x173c14;
return 0.0001>Math['abs'](this['context']['volume']-_0x173c14)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x18f82f){
try{
return this['context']['currentTime']=_0x18f82f,!0x0;

}catch(_0x22756b){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x57a125){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x57a125),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x54df1f){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x54df1f):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x3866d8){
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
for(var _0x358b91 in this['defaults'])this['settings'][_0x358b91]=this['defaults'][_0x358b91];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x3866d8))for(var _0x3406fb in _0x3866d8)this['settings'][_0x3406fb]=_0x3866d8[_0x3406fb];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x230e04=window['Audio']&&new Audio();
if(_0x230e04&&_0x230e04['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x1c3536=[{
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
}],_0x18704f,_0x54ea81,_0x41a406=0x0,_0x19b7a4=_0x1c3536['length'];
_0x41a406<_0x19b7a4;
_0x41a406++)if(_0x54ea81=_0x1c3536[_0x41a406]['e'],_0x1c3536[_0x41a406]['m']['length']&&'object'===typeof _0x1c3536[_0x41a406]['m'])for(var _0x528285=0x0,_0x1bbe83=_0x1c3536[_0x41a406]['m']['length'];
_0x528285<_0x1bbe83;
_0x528285++)if(_0x18704f=_0x1c3536[_0x41a406]['m'][_0x528285],''!==_0x230e04['canPlayType'](_0x18704f)){
this['codecs'][_0x54ea81]=_0x18704f;
break;

}else this['codecs'][_0x54ea81]||(this['codecs'][_0x54ea81]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x230e04['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x230e04['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x87a736){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0xb2dfdd){
return this['__players']&&void 0x0!==this['__players'][_0xb2dfdd]?this['__players'][_0xb2dfdd]:null;

},'__getClone':function(_0x144a10,_0x29b592){
for(var _0x3bc484 in this['__clones']){
var _0x145687=this['__clones'][_0x3bc484];
if(null===_0x145687['isPlaying']&&_0x145687['origin']===_0x144a10)return _0x145687;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x29b592)){
_0x3bc484={

};
for(var _0x2f954b in _0x29b592)_0x3bc484[_0x2f954b]=_0x29b592[_0x2f954b];
_0x3bc484['autoplay']=!0x1;
_0x2f954b=new jukebox['Player'](_0x3bc484,_0x144a10);
_0x2f954b['isClone']=!0x0;
_0x2f954b['wasReady']=!0x1;
return this['__clones'][_0x2f954b['id']]=_0x2f954b;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x59ccd0=this['__queue'][0x0],_0x557ca3=this['__getPlayerById'](_0x59ccd0['origin']);
if(null!==_0x557ca3){
var _0x53ad57=this['__getClone'](_0x59ccd0['origin'],_0x557ca3['settings']);
null!==_0x53ad57&&(!0x0===this['features']['volume']&&(_0x557ca3=this['__players'][_0x59ccd0['origin']])&&_0x53ad57['setVolume'](_0x557ca3['getVolume']()),this['add'](_0x53ad57),_0x53ad57['play'](_0x59ccd0['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x53ad57 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x59ccd0=this['__queue'][0x0],_0x557ca3=this['__getPlayerById'](_0x59ccd0['origin']),null!==_0x557ca3&&_0x557ca3['play'](_0x59ccd0['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x59ccd0=this['__players'][_0x53ad57],_0x557ca3=_0x59ccd0['getCurrentTime']()||0x0,_0x59ccd0['isPlaying']&&!0x1===_0x59ccd0['wasReady']?_0x59ccd0['wasReady']=_0x59ccd0['setCurrentTime'](_0x59ccd0['isPlaying']['start']):_0x59ccd0['isPlaying']&&!0x0===_0x59ccd0['wasReady']?_0x557ca3>_0x59ccd0['isPlaying']['end']&&(!0x0===_0x59ccd0['isPlaying']['loop']?_0x59ccd0['play'](_0x59ccd0['isPlaying']['start'],!0x0):_0x59ccd0['stop']()):_0x59ccd0['isClone']&&null===_0x59ccd0['isPlaying']?this['remove'](_0x59ccd0):void 0x0!==_0x59ccd0['backgroundMusic']&&null===_0x59ccd0['isPlaying']&&_0x557ca3>_0x59ccd0['backgroundMusic']['end']&&_0x59ccd0['backgroundHackForiOS']();

},'getPlayableResource':function(_0x2f8551){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x2f8551)&&(_0x2f8551=[_0x2f8551]);
for(var _0x3585ce=0x0,_0x2bf9d8=_0x2f8551['length'];
_0x3585ce<_0x2bf9d8;
_0x3585ce++){
var _0x503618=_0x2f8551[_0x3585ce],_0x5e1391=_0x503618['match'](/\.([^\.]*)$/)[0x1];
if(_0x5e1391&&this['codecs'][_0x5e1391])return _0x503618;

}return null;

},'add':function(_0x5357a7){
return _0x5357a7 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x5357a7['id']]?(this['__playersLength']++,this['__players'][_0x5357a7['id']]=_0x5357a7,!0x0):!0x1;

},'remove':function(_0x12c01e){
return _0x12c01e instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x12c01e['id']]?(this['__playersLength']--,delete this['__players'][_0x12c01e['id']],!0x0):!0x1;

},'addToQueue':function(_0x1eeac2,_0x26fb0d){
return('string'===typeof _0x1eeac2||'number'===typeof _0x1eeac2)&&void 0x0!==this['__players'][_0x26fb0d]?(this['__queue']['push']({
'pointer':_0x1eeac2,'origin':_0x26fb0d
}),!0x0):!0x1;

}
};
(function(){
var _0x642754=function(){
this['init']();

};
_0x642754['prototype']={
'init':function(){
var _0x44aa4d=this||_0x539780;
_0x44aa4d['_counter']=0x3e8;
_0x44aa4d['_html5AudioPool']=[];
_0x44aa4d['html5PoolSize']=0xa;
_0x44aa4d['_codecs']={

};
_0x44aa4d['_howls']=[];
_0x44aa4d['_muted']=!0x1;
_0x44aa4d['_volume']=0x1;
_0x44aa4d['_canPlayEvent']='canplaythrough';
_0x44aa4d['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x44aa4d['masterGain']=null;
_0x44aa4d['noAudio']=!0x1;
_0x44aa4d['usingWebAudio']=!0x0;
_0x44aa4d['autoSuspend']=!0x1;
_0x44aa4d['ctx']=null;
_0x44aa4d['autoUnlock']=!0x0;
_0x44aa4d['_setup']();
return _0x44aa4d;

},'volume':function(_0x80a243){
var _0xc57435=this||_0x539780;
_0x80a243=parseFloat(_0x80a243);
_0xc57435['ctx']||_0x451f48();
if('undefined'!==typeof _0x80a243&&0x0<=_0x80a243&&0x1>=_0x80a243){
_0xc57435['_volume']=_0x80a243;
if(_0xc57435['_muted'])return _0xc57435;
_0xc57435['usingWebAudio']&&_0xc57435['masterGain']['gain']['setValueAtTime'](_0x80a243,_0x539780['ctx']['currentTime']);
for(var _0x5cddf4=0x0;
_0x5cddf4<_0xc57435['_howls']['length'];
_0x5cddf4++)if(!_0xc57435['_howls'][_0x5cddf4]['_webAudio'])for(var _0x179321=_0xc57435['_howls'][_0x5cddf4]['_getSoundIds'](),_0x579eb1=0x0;
_0x579eb1<_0x179321['length'];
_0x579eb1++){
var _0x20053e=_0xc57435['_howls'][_0x5cddf4]['_soundById'](_0x179321[_0x579eb1]);
_0x20053e&&_0x20053e['_node']&&(_0x20053e['_node']['volume']=_0x20053e['_volume']*_0x80a243);

}return _0xc57435;

}return _0xc57435['_volume'];

},'mute':function(_0x5899cc){
var _0x3449d3=this||_0x539780;
_0x3449d3['ctx']||_0x451f48();
_0x3449d3['_muted']=_0x5899cc;
_0x3449d3['usingWebAudio']&&_0x3449d3['masterGain']['gain']['setValueAtTime'](_0x5899cc?0x0:_0x3449d3['_volume'],_0x539780['ctx']['currentTime']);
for(var _0x206757=0x0;
_0x206757<_0x3449d3['_howls']['length'];
_0x206757++)if(!_0x3449d3['_howls'][_0x206757]['_webAudio'])for(var _0x2754b3=_0x3449d3['_howls'][_0x206757]['_getSoundIds'](),_0x385887=0x0;
_0x385887<_0x2754b3['length'];
_0x385887++){
var _0x18833b=_0x3449d3['_howls'][_0x206757]['_soundById'](_0x2754b3[_0x385887]);
_0x18833b&&_0x18833b['_node']&&(_0x18833b['_node']['muted']=_0x5899cc?!0x0:_0x18833b['_muted']);

}return _0x3449d3;

},'stop':function(){
for(var _0x1addcd=this||_0x539780,_0x4c303a=0x0;
_0x4c303a<_0x1addcd['_howls']['length'];
_0x4c303a++)_0x1addcd['_howls'][_0x4c303a]['stop']();
return _0x1addcd;

},'unload':function(){
for(var _0x1e4502=this||_0x539780,_0x46add3=_0x1e4502['_howls']['length']-0x1;
0x0<=_0x46add3;
_0x46add3--)_0x1e4502['_howls'][_0x46add3]['unload']();
_0x1e4502['usingWebAudio']&&_0x1e4502['ctx']&&'undefined'!==typeof _0x1e4502['ctx']['close']&&(_0x1e4502['ctx']['close'](),_0x1e4502['ctx']=null,_0x451f48());
return _0x1e4502;

},'codecs':function(_0x15dff0){
return(this||_0x539780)['_codecs'][_0x15dff0['replace'](/^x-/,'')];

},'_setup':function(){
var _0x119dbf=this||_0x539780;
_0x119dbf['state']=_0x119dbf['ctx']?_0x119dbf['ctx']['state']||'suspended':'suspended';
_0x119dbf['_autoSuspend']();
if(!_0x119dbf['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x19ce5e=new Audio();
'undefined'===typeof _0x19ce5e['oncanplaythrough']&&(_0x119dbf['_canPlayEvent']='canplay');

}catch(_0x511004){
_0x119dbf['noAudio']=!0x0;

}else _0x119dbf['noAudio']=!0x0;
try{
_0x19ce5e=new Audio(),_0x19ce5e['muted']&&(_0x119dbf['noAudio']=!0x0);

}catch(_0x44ccc4){

}_0x119dbf['noAudio']||_0x119dbf['_setupCodecs']();
return _0x119dbf;

},'_setupCodecs':function(){
var _0x3542e6=this||_0x539780,_0x4dc054=null;
try{
_0x4dc054='undefined'!==typeof Audio?new Audio():null;

}catch(_0x2593fc){
return _0x3542e6;

}if(!_0x4dc054||'function'!==typeof _0x4dc054['canPlayType'])return _0x3542e6;
var _0x5ed2a6=_0x4dc054['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x19a9a8=_0x3542e6['_navigator']&&_0x3542e6['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x19a9a8=_0x19a9a8&&0x21>parseInt(_0x19a9a8[0x0]['split']('/')[0x1],0xa);
_0x3542e6['_codecs']={
'mp3':!(_0x19a9a8||!_0x5ed2a6&&!_0x4dc054['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x5ed2a6,'opus':!!_0x4dc054['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x4dc054['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x4dc054['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x4dc054['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x4dc054['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x4dc054['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x4dc054['canPlayType']('audio/x-m4a;
')||_0x4dc054['canPlayType']('audio/m4a;
')||_0x4dc054['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x4dc054['canPlayType']('audio/x-m4b;
')||_0x4dc054['canPlayType']('audio/m4b;
')||_0x4dc054['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x4dc054['canPlayType']('audio/x-mp4;
')||_0x4dc054['canPlayType']('audio/mp4;
')||_0x4dc054['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x4dc054['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x4dc054['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x4dc054['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x4dc054['canPlayType']('audio/x-flac;
')||_0x4dc054['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x3542e6;

},'_unlockAudio':function(){
var _0x482760=this||_0x539780;
if(!_0x482760['_audioUnlocked']&&_0x482760['ctx']){
_0x482760['_audioUnlocked']=!0x1;
_0x482760['autoUnlock']=!0x1;
!_0x482760['_mobileUnloaded']&&0xac44!==_0x482760['ctx']['sampleRate']&&(_0x482760['_mobileUnloaded']=!0x0,_0x482760['unload']());
_0x482760['_scratchBuffer']=_0x482760['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x33ad1f=function(){
for(;
_0x482760['_html5AudioPool']['length']<_0x482760['html5PoolSize'];
)try{
var _0x3ef529=new Audio();
_0x3ef529['_unlocked']=!0x0;
_0x482760['_releaseHtml5Audio'](_0x3ef529);

}catch(_0x51393d){
_0x482760['noAudio']=!0x0;
break;

}for(_0x3ef529=0x0;
_0x3ef529<_0x482760['_howls']['length'];
_0x3ef529++)if(!_0x482760['_howls'][_0x3ef529]['_webAudio'])for(var _0x162ee1=_0x482760['_howls'][_0x3ef529]['_getSoundIds'](),_0x1ca045=0x0;
_0x1ca045<_0x162ee1['length'];
_0x1ca045++){
var _0x583317=_0x482760['_howls'][_0x3ef529]['_soundById'](_0x162ee1[_0x1ca045]);
_0x583317&&_0x583317['_node']&&!_0x583317['_node']['_unlocked']&&(_0x583317['_node']['_unlocked']=!0x0,_0x583317['_node']['load']());

}_0x482760['_autoResume']();
var _0x2b2567=_0x482760['ctx']['createBufferSource']();
_0x2b2567['buffer']=_0x482760['_scratchBuffer'];
_0x2b2567['connect'](_0x482760['ctx']['destination']);
'undefined'===typeof _0x2b2567['start']?_0x2b2567['noteOn'](0x0):_0x2b2567['start'](0x0);
'function'===typeof _0x482760['ctx']['resume']&&_0x482760['ctx']['resume']();
_0x2b2567['onended']=function(){
_0x2b2567['disconnect'](0x0);
_0x482760['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x33ad1f,!0x0);
document['removeEventListener']('touchend',_0x33ad1f,!0x0);
document['removeEventListener']('click',_0x33ad1f,!0x0);
for(var _0x1fa1c8=0x0;
_0x1fa1c8<_0x482760['_howls']['length'];
_0x1fa1c8++)_0x482760['_howls'][_0x1fa1c8]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x33ad1f,!0x0);
document['addEventListener']('touchend',_0x33ad1f,!0x0);
document['addEventListener']('click',_0x33ad1f,!0x0);
return _0x482760;

}
},'_obtainHtml5Audio':function(){
var _0x13a902=this||_0x539780;
if(_0x13a902['_html5AudioPool']['length'])return _0x13a902['_html5AudioPool']['pop']();
(_0x13a902=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x13a902 instanceof Promise||'function'===typeof _0x13a902['then'])&&_0x13a902['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0xa3852c){
var _0x1ab904=this||_0x539780;
_0xa3852c['_unlocked']&&_0x1ab904['_html5AudioPool']['push'](_0xa3852c);
return _0x1ab904;

},'_autoSuspend':function(){
var _0xc730c8=this;
if(_0xc730c8['autoSuspend']&&_0xc730c8['ctx']&&'undefined'!==typeof _0xc730c8['ctx']['suspend']&&_0x539780['usingWebAudio']){
for(var _0x541be3=0x0;
_0x541be3<_0xc730c8['_howls']['length'];
_0x541be3++)if(_0xc730c8['_howls'][_0x541be3]['_webAudio'])for(var _0x7e85fb=0x0;
_0x7e85fb<_0xc730c8['_howls'][_0x541be3]['_sounds']['length'];
_0x7e85fb++)if(!_0xc730c8['_howls'][_0x541be3]['_sounds'][_0x7e85fb]['_paused'])return _0xc730c8;
_0xc730c8['_suspendTimer']&&clearTimeout(_0xc730c8['_suspendTimer']);
_0xc730c8['_suspendTimer']=setTimeout(function(){
if(_0xc730c8['autoSuspend']){
_0xc730c8['_suspendTimer']=null;
_0xc730c8['state']='suspending';
var _0x16f043=function(){
_0xc730c8['state']='suspended';
_0xc730c8['_resumeAfterSuspend']&&(delete _0xc730c8['_resumeAfterSuspend'],_0xc730c8['_autoResume']());

};
_0xc730c8['ctx']['suspend']()['then'](_0x16f043,_0x16f043);

}
},0x7530);
return _0xc730c8;

}
},'_autoResume':function(){
var _0x29dd99=this;
if(_0x29dd99['ctx']&&'undefined'!==typeof _0x29dd99['ctx']['resume']&&_0x539780['usingWebAudio'])return'running'===_0x29dd99['state']&&'interrupted'!==_0x29dd99['ctx']['state']&&_0x29dd99['_suspendTimer']?(clearTimeout(_0x29dd99['_suspendTimer']),_0x29dd99['_suspendTimer']=null):'suspended'===_0x29dd99['state']||'running'===_0x29dd99['state']&&'interrupted'===_0x29dd99['ctx']['state']?(_0x29dd99['ctx']['resume']()['then'](function(){
_0x29dd99['state']='running';
for(var _0xd5aa14=0x0;
_0xd5aa14<_0x29dd99['_howls']['length'];
_0xd5aa14++)_0x29dd99['_howls'][_0xd5aa14]['_emit']('resume');

}),_0x29dd99['_suspendTimer']&&(clearTimeout(_0x29dd99['_suspendTimer']),_0x29dd99['_suspendTimer']=null)):'suspending'===_0x29dd99['state']&&(_0x29dd99['_resumeAfterSuspend']=!0x0),_0x29dd99;

}
};
var _0x539780=new _0x642754(),_0xb8479c=function(_0x3cb2bc){
!_0x3cb2bc['src']||0x0===_0x3cb2bc['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x3cb2bc);

};
_0xb8479c['prototype']={
'init':function(_0x1da097){
var _0x3855df=this;
_0x539780['ctx']||_0x451f48();
_0x3855df['_autoplay']=_0x1da097['autoplay']||!0x1;
_0x3855df['_format']='string'!==typeof _0x1da097['format']?_0x1da097['format']:[_0x1da097['format']];
_0x3855df['_html5']=_0x1da097['html5']||!0x1;
_0x3855df['_muted']=_0x1da097['mute']||!0x1;
_0x3855df['_loop']=_0x1da097['loop']||!0x1;
_0x3855df['_pool']=_0x1da097['pool']||0x5;
_0x3855df['_preload']='boolean'===typeof _0x1da097['preload']||'metadata'===_0x1da097['preload']?_0x1da097['preload']:!0x0;
_0x3855df['_rate']=_0x1da097['rate']||0x1;
_0x3855df['_sprite']=_0x1da097['sprite']||{

};
_0x3855df['_src']='string'!==typeof _0x1da097['src']?_0x1da097['src']:[_0x1da097['src']];
_0x3855df['_volume']=void 0x0!==_0x1da097['volume']?_0x1da097['volume']:0x1;
_0x3855df['_xhr']={
'method':_0x1da097['xhr']&&_0x1da097['xhr']['method']?_0x1da097['xhr']['method']:'GET','headers':_0x1da097['xhr']&&_0x1da097['xhr']['headers']?_0x1da097['xhr']['headers']:null,'withCredentials':_0x1da097['xhr']&&_0x1da097['xhr']['withCredentials']?_0x1da097['xhr']['withCredentials']:!0x1
};
_0x3855df['_duration']=0x0;
_0x3855df['_state']='unloaded';
_0x3855df['_sounds']=[];
_0x3855df['_endTimers']={

};
_0x3855df['_queue']=[];
_0x3855df['_playLock']=!0x1;
_0x3855df['_onend']=_0x1da097['onend']?[{
'fn':_0x1da097['onend']
}]:[];
_0x3855df['_onfade']=_0x1da097['onfade']?[{
'fn':_0x1da097['onfade']
}]:[];
_0x3855df['_onload']=_0x1da097['onload']?[{
'fn':_0x1da097['onload']
}]:[];
_0x3855df['_onloaderror']=_0x1da097['onloaderror']?[{
'fn':_0x1da097['onloaderror']
}]:[];
_0x3855df['_onplayerror']=_0x1da097['onplayerror']?[{
'fn':_0x1da097['onplayerror']
}]:[];
_0x3855df['_onpause']=_0x1da097['onpause']?[{
'fn':_0x1da097['onpause']
}]:[];
_0x3855df['_onplay']=_0x1da097['onplay']?[{
'fn':_0x1da097['onplay']
}]:[];
_0x3855df['_onstop']=_0x1da097['onstop']?[{
'fn':_0x1da097['onstop']
}]:[];
_0x3855df['_onmute']=_0x1da097['onmute']?[{
'fn':_0x1da097['onmute']
}]:[];
_0x3855df['_onvolume']=_0x1da097['onvolume']?[{
'fn':_0x1da097['onvolume']
}]:[];
_0x3855df['_onrate']=_0x1da097['onrate']?[{
'fn':_0x1da097['onrate']
}]:[];
_0x3855df['_onseek']=_0x1da097['onseek']?[{
'fn':_0x1da097['onseek']
}]:[];
_0x3855df['_onunlock']=_0x1da097['onunlock']?[{
'fn':_0x1da097['onunlock']
}]:[];
_0x3855df['_onresume']=[];
_0x3855df['_webAudio']=_0x539780['usingWebAudio']&&!_0x3855df['_html5'];
'undefined'!==typeof _0x539780['ctx']&&_0x539780['ctx']&&_0x539780['autoUnlock']&&_0x539780['_unlockAudio']();
_0x539780['_howls']['push'](_0x3855df);
_0x3855df['_autoplay']&&_0x3855df['_queue']['push']({
'event':'play','action':function(){
_0x3855df['play']();

}
});
_0x3855df['_preload']&&'none'!==_0x3855df['_preload']&&_0x3855df['load']();
return _0x3855df;

},'load':function(){
var _0x2e888d=null;
if(_0x539780['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x54a1c1=0x0;
_0x54a1c1<this['_src']['length'];
_0x54a1c1++){
var _0x39f7ce,_0x303571;
if(this['_format']&&this['_format'][_0x54a1c1])_0x39f7ce=this['_format'][_0x54a1c1];
else{
_0x303571=this['_src'][_0x54a1c1];
if('string'!==typeof _0x303571){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x39f7ce=/^data:audio\/([^;
,]+);
/i['exec'](_0x303571))||(_0x39f7ce=/\.([^.]+)$/['exec'](_0x303571['split']('?',0x1)[0x0]));
_0x39f7ce&&(_0x39f7ce=_0x39f7ce[0x1]['toLowerCase']());

}_0x39f7ce||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x39f7ce&&_0x539780['codecs'](_0x39f7ce)){
_0x2e888d=this['_src'][_0x54a1c1];
break;

}
}if(_0x2e888d){
this['_src']=_0x2e888d;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x2e888d['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x20e092(this);
if(this['_webAudio']){
var _0x1e4ed0=this,_0x267e9b=_0x1e4ed0['_src'];
if(_0x260496[_0x267e9b])_0x1e4ed0['_duration']=_0x260496[_0x267e9b]['duration'],_0x253ac4(_0x1e4ed0);
else if(/^data:[^;
]+;
base64,/['test'](_0x267e9b)){
_0x2e888d=atob(_0x267e9b['split'](',')[0x1]);
_0x54a1c1=new Uint8Array(_0x2e888d['length']);
for(_0x39f7ce=0x0;
_0x39f7ce<_0x2e888d['length'];
++_0x39f7ce)_0x54a1c1[_0x39f7ce]=_0x2e888d['charCodeAt'](_0x39f7ce);
_0x4d6181(_0x54a1c1['buffer'],_0x1e4ed0);

}else{
var _0x386510=new XMLHttpRequest();
_0x386510['open'](_0x1e4ed0['_xhr']['method'],_0x267e9b,!0x0);
_0x386510['withCredentials']=_0x1e4ed0['_xhr']['withCredentials'];
_0x386510['responseType']='arraybuffer';
_0x1e4ed0['_xhr']['headers']&&Object['keys'](_0x1e4ed0['_xhr']['headers'])['forEach'](function(_0x315c3c){
_0x386510['setRequestHeader'](_0x315c3c,_0x1e4ed0['_xhr']['headers'][_0x315c3c]);

});
_0x386510['onload']=function(){
var _0xa0898a=(_0x386510['status']+'')[0x0];
'0'!==_0xa0898a&&'2'!==_0xa0898a&&'3'!==_0xa0898a?_0x1e4ed0['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x386510['status']+'.'):_0x4d6181(_0x386510['response'],_0x1e4ed0);

};
_0x386510['onerror']=function(){
_0x1e4ed0['_webAudio']&&(_0x1e4ed0['_html5']=!0x0,_0x1e4ed0['_webAudio']=!0x1,_0x1e4ed0['_sounds']=[],delete _0x260496[_0x267e9b],_0x1e4ed0['load']());

};
try{
_0x386510['send']();

}catch(_0x5051c2){
_0x386510['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x393c5f,_0x432311){
var _0x59b7f1=this,_0x38b599=null;
if('number'===typeof _0x393c5f)_0x38b599=_0x393c5f,_0x393c5f=null;
else{
if('string'===typeof _0x393c5f&&'loaded'===_0x59b7f1['_state']&&!_0x59b7f1['_sprite'][_0x393c5f])return null;
if('undefined'===typeof _0x393c5f&&(_0x393c5f='__default',!_0x59b7f1['_playLock'])){
for(var _0x5ed148=0x0,_0x497c5b=0x0;
_0x497c5b<_0x59b7f1['_sounds']['length'];
_0x497c5b++)_0x59b7f1['_sounds'][_0x497c5b]['_paused']&&!_0x59b7f1['_sounds'][_0x497c5b]['_ended']&&(_0x5ed148++,_0x38b599=_0x59b7f1['_sounds'][_0x497c5b]['_id']);
0x1===_0x5ed148?_0x393c5f=null:_0x38b599=null;

}
}var _0xa0bc10=_0x38b599?_0x59b7f1['_soundById'](_0x38b599):_0x59b7f1['_inactiveSound']();
if(!_0xa0bc10)return null;
_0x38b599&&!_0x393c5f&&(_0x393c5f=_0xa0bc10['_sprite']||'__default');
if('loaded'!==_0x59b7f1['_state']){
_0xa0bc10['_sprite']=_0x393c5f;
_0xa0bc10['_ended']=!0x1;
var _0x483106=_0xa0bc10['_id'];
_0x59b7f1['_queue']['push']({
'event':'play','action':function(){
_0x59b7f1['play'](_0x483106);

}
});
return _0x483106;

}if(_0x38b599&&!_0xa0bc10['_paused'])return _0x432311||_0x59b7f1['_loadQueue']('play'),_0xa0bc10['_id'];
_0x59b7f1['_webAudio']&&_0x539780['_autoResume']();
var _0x2506e1=Math['max'](0x0,0x0<_0xa0bc10['_seek']?_0xa0bc10['_seek']:_0x59b7f1['_sprite'][_0x393c5f][0x0]/0x3e8),_0x1a6c53=Math['max'](0x0,(_0x59b7f1['_sprite'][_0x393c5f][0x0]+_0x59b7f1['_sprite'][_0x393c5f][0x1])/0x3e8-_0x2506e1),_0xd03e60=0x3e8*_0x1a6c53/Math['abs'](_0xa0bc10['_rate']),_0x584850=_0x59b7f1['_sprite'][_0x393c5f][0x0]/0x3e8,_0x5cc68a=(_0x59b7f1['_sprite'][_0x393c5f][0x0]+_0x59b7f1['_sprite'][_0x393c5f][0x1])/0x3e8;
_0xa0bc10['_sprite']=_0x393c5f;
_0xa0bc10['_ended']=!0x1;
var _0x908e33=function(){
_0xa0bc10['_paused']=!0x1;
_0xa0bc10['_seek']=_0x2506e1;
_0xa0bc10['_start']=_0x584850;
_0xa0bc10['_stop']=_0x5cc68a;
_0xa0bc10['_loop']=!(!_0xa0bc10['_loop']&&!_0x59b7f1['_sprite'][_0x393c5f][0x2]);

};
if(_0x2506e1>=_0x5cc68a)_0x59b7f1['_ended'](_0xa0bc10);
else{
var _0x2dd570=_0xa0bc10['_node'];
if(_0x59b7f1['_webAudio'])_0x38b599=function(){
_0x59b7f1['_playLock']=!0x1;
_0x908e33();
_0x59b7f1['_refreshBuffer'](_0xa0bc10);
_0x2dd570['gain']['setValueAtTime'](_0xa0bc10['_muted']||_0x59b7f1['_muted']?0x0:_0xa0bc10['_volume'],_0x539780['ctx']['currentTime']);
_0xa0bc10['_playStart']=_0x539780['ctx']['currentTime'];
'undefined'===typeof _0x2dd570['bufferSource']['start']?_0xa0bc10['_loop']?_0x2dd570['bufferSource']['noteGrainOn'](0x0,_0x2506e1,0x15180):_0x2dd570['bufferSource']['noteGrainOn'](0x0,_0x2506e1,_0x1a6c53):_0xa0bc10['_loop']?_0x2dd570['bufferSource']['start'](0x0,_0x2506e1,0x15180):_0x2dd570['bufferSource']['start'](0x0,_0x2506e1,_0x1a6c53);
Infinity!==_0xd03e60&&(_0x59b7f1['_endTimers'][_0xa0bc10['_id']]=setTimeout(_0x59b7f1['_ended']['bind'](_0x59b7f1,_0xa0bc10),_0xd03e60));
_0x432311||setTimeout(function(){
_0x59b7f1['_emit']('play',_0xa0bc10['_id']);
_0x59b7f1['_loadQueue']();

},0x0);

},'running'===_0x539780['state']&&'interrupted'!==_0x539780['ctx']['state']?_0x38b599():(_0x59b7f1['_playLock']=!0x0,_0x59b7f1['once']('resume',_0x38b599),_0x59b7f1['_clearTimer'](_0xa0bc10['_id']));
else{
var _0x107505=function(){
_0x2dd570['currentTime']=_0x2506e1;
_0x2dd570['muted']=_0xa0bc10['_muted']||_0x59b7f1['_muted']||_0x539780['_muted']||_0x2dd570['muted'];
_0x2dd570['volume']=_0xa0bc10['_volume']*_0x539780['volume']();
_0x2dd570['playbackRate']=_0xa0bc10['_rate'];
try{
var _0x25bf58=_0x2dd570['play']();
_0x25bf58&&'undefined'!==typeof Promise&&(_0x25bf58 instanceof Promise||'function'===typeof _0x25bf58['then'])?(_0x59b7f1['_playLock']=!0x0,_0x908e33(),_0x25bf58['then'](function(){
_0x59b7f1['_playLock']=!0x1;
_0x2dd570['_unlocked']=!0x0;
_0x432311||(_0x59b7f1['_emit']('play',_0xa0bc10['_id']),_0x59b7f1['_loadQueue']());

})['catch'](function(){
_0x59b7f1['_playLock']=!0x1;
_0x59b7f1['_emit']('playerror',_0xa0bc10['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0xa0bc10['_ended']=!0x0;
_0xa0bc10['_paused']=!0x0;

})):_0x432311||(_0x59b7f1['_playLock']=!0x1,_0x908e33(),_0x59b7f1['_emit']('play',_0xa0bc10['_id']),_0x59b7f1['_loadQueue']());
_0x2dd570['playbackRate']=_0xa0bc10['_rate'];
_0x2dd570['paused']?_0x59b7f1['_emit']('playerror',_0xa0bc10['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x393c5f||_0xa0bc10['_loop']?_0x59b7f1['_endTimers'][_0xa0bc10['_id']]=setTimeout(_0x59b7f1['_ended']['bind'](_0x59b7f1,_0xa0bc10),_0xd03e60):(_0x59b7f1['_endTimers'][_0xa0bc10['_id']]=function(){
_0x59b7f1['_ended'](_0xa0bc10);
_0x2dd570['removeEventListener']('ended',_0x59b7f1['_endTimers'][_0xa0bc10['_id']],!0x1);

},_0x2dd570['addEventListener']('ended',_0x59b7f1['_endTimers'][_0xa0bc10['_id']],!0x1));

}catch(_0xd289a2){
_0x59b7f1['_emit']('playerror',_0xa0bc10['_id'],_0xd289a2);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x2dd570['src']&&(_0x2dd570['src']=_0x59b7f1['_src'],_0x2dd570['load']());
_0x38b599=window&&window['ejecta']||!_0x2dd570['readyState']&&_0x539780['_navigator']['isCocoonJS'];
if(0x3<=_0x2dd570['readyState']||_0x38b599)_0x107505();
else{
_0x59b7f1['_playLock']=!0x0;
var _0x932920=function(){
_0x107505();
_0x2dd570['removeEventListener'](_0x539780['_canPlayEvent'],_0x932920,!0x1);

};
_0x2dd570['addEventListener'](_0x539780['_canPlayEvent'],_0x932920,!0x1);
_0x59b7f1['_clearTimer'](_0xa0bc10['_id']);

}
}return _0xa0bc10['_id'];

}
},'pause':function(_0x424046,_0x27f059){
var _0x3bbc9e=this;
if('loaded'!==_0x3bbc9e['_state']||_0x3bbc9e['_playLock'])return _0x3bbc9e['_queue']['push']({
'event':'pause','action':function(){
_0x3bbc9e['pause'](_0x424046);

}
}),_0x3bbc9e;
for(var _0x528051=_0x3bbc9e['_getSoundIds'](_0x424046),_0xe5045a=0x0;
_0xe5045a<_0x528051['length'];
_0xe5045a++){
_0x3bbc9e['_clearTimer'](_0x528051[_0xe5045a]);
var _0xb78a1=_0x3bbc9e['_soundById'](_0x528051[_0xe5045a]);
if(_0xb78a1&&!_0xb78a1['_paused']&&(_0xb78a1['_seek']=_0x3bbc9e['seek'](_0x528051[_0xe5045a]),_0xb78a1['_rateSeek']=0x0,_0xb78a1['_paused']=!0x0,_0x3bbc9e['_stopFade'](_0x528051[_0xe5045a]),_0xb78a1['_node']))if(_0x3bbc9e['_webAudio']){
if(!_0xb78a1['_node']['bufferSource'])continue;
'undefined'===typeof _0xb78a1['_node']['bufferSource']['stop']?_0xb78a1['_node']['bufferSource']['noteOff'](0x0):_0xb78a1['_node']['bufferSource']['stop'](0x0);
_0x3bbc9e['_cleanBuffer'](_0xb78a1['_node']);

}else(!isNaN(_0xb78a1['_node']['duration'])||Infinity===_0xb78a1['_node']['duration'])&&_0xb78a1['_node']['pause']();
_0x27f059||_0x3bbc9e['_emit']('pause',_0xb78a1?_0xb78a1['_id']:null);

}return _0x3bbc9e;

},'stop':function(_0xc5f934,_0x172813){
var _0xba566=this;
if('loaded'!==_0xba566['_state']||_0xba566['_playLock'])return _0xba566['_queue']['push']({
'event':'stop','action':function(){
_0xba566['stop'](_0xc5f934);

}
}),_0xba566;
for(var _0xab4172=_0xba566['_getSoundIds'](_0xc5f934),_0x3e4531=0x0;
_0x3e4531<_0xab4172['length'];
_0x3e4531++){
_0xba566['_clearTimer'](_0xab4172[_0x3e4531]);
var _0x213f42=_0xba566['_soundById'](_0xab4172[_0x3e4531]);
if(_0x213f42){
_0x213f42['_seek']=_0x213f42['_start']||0x0;
_0x213f42['_rateSeek']=0x0;
_0x213f42['_paused']=!0x0;
_0x213f42['_ended']=!0x0;
_0xba566['_stopFade'](_0xab4172[_0x3e4531]);
if(_0x213f42['_node'])if(_0xba566['_webAudio'])_0x213f42['_node']['bufferSource']&&('undefined'===typeof _0x213f42['_node']['bufferSource']['stop']?_0x213f42['_node']['bufferSource']['noteOff'](0x0):_0x213f42['_node']['bufferSource']['stop'](0x0),_0xba566['_cleanBuffer'](_0x213f42['_node']));
else if(!isNaN(_0x213f42['_node']['duration'])||Infinity===_0x213f42['_node']['duration'])_0x213f42['_node']['currentTime']=_0x213f42['_start']||0x0,_0x213f42['_node']['pause'](),Infinity===_0x213f42['_node']['duration']&&_0xba566['_clearSound'](_0x213f42['_node']);
_0x172813||_0xba566['_emit']('stop',_0x213f42['_id']);

}
}return _0xba566;

},'mute':function(_0x40f969,_0x5a6220){
var _0x468cb9=this;
if('loaded'!==_0x468cb9['_state']||_0x468cb9['_playLock'])return _0x468cb9['_queue']['push']({
'event':'mute','action':function(){
_0x468cb9['mute'](_0x40f969,_0x5a6220);

}
}),_0x468cb9;
if('undefined'===typeof _0x5a6220)if('boolean'===typeof _0x40f969)_0x468cb9['_muted']=_0x40f969;
else return _0x468cb9['_muted'];
for(var _0x12fb91=_0x468cb9['_getSoundIds'](_0x5a6220),_0x51e09d=0x0;
_0x51e09d<_0x12fb91['length'];
_0x51e09d++){
var _0x216169=_0x468cb9['_soundById'](_0x12fb91[_0x51e09d]);
_0x216169&&(_0x216169['_muted']=_0x40f969,_0x216169['_interval']&&_0x468cb9['_stopFade'](_0x216169['_id']),_0x468cb9['_webAudio']&&_0x216169['_node']?_0x216169['_node']['gain']['setValueAtTime'](_0x40f969?0x0:_0x216169['_volume'],_0x539780['ctx']['currentTime']):_0x216169['_node']&&(_0x216169['_node']['muted']=_0x539780['_muted']?!0x0:_0x40f969),_0x468cb9['_emit']('mute',_0x216169['_id']));

}return _0x468cb9;

},'volume':function(){
var _0x455bf1=this,_0x3d0e97=arguments,_0x3b06b8,_0x1b5afa;
if(0x0===_0x3d0e97['length'])return _0x455bf1['_volume'];
0x1===_0x3d0e97['length']||0x2===_0x3d0e97['length']&&'undefined'===typeof _0x3d0e97[0x1]?0x0<=_0x455bf1['_getSoundIds']()['indexOf'](_0x3d0e97[0x0])?_0x1b5afa=parseInt(_0x3d0e97[0x0],0xa):_0x3b06b8=parseFloat(_0x3d0e97[0x0]):0x2<=_0x3d0e97['length']&&(_0x3b06b8=parseFloat(_0x3d0e97[0x0]),_0x1b5afa=parseInt(_0x3d0e97[0x1],0xa));
var _0x1c2b7b;
if('undefined'!==typeof _0x3b06b8&&0x0<=_0x3b06b8&&0x1>=_0x3b06b8){
if('loaded'!==_0x455bf1['_state']||_0x455bf1['_playLock'])return _0x455bf1['_queue']['push']({
'event':'volume','action':function(){
_0x455bf1['volume']['apply'](_0x455bf1,_0x3d0e97);

}
}),_0x455bf1;
'undefined'===typeof _0x1b5afa&&(_0x455bf1['_volume']=_0x3b06b8);
_0x1b5afa=_0x455bf1['_getSoundIds'](_0x1b5afa);
for(var _0x18ba8a=0x0;
_0x18ba8a<_0x1b5afa['length'];
_0x18ba8a++)if(_0x1c2b7b=_0x455bf1['_soundById'](_0x1b5afa[_0x18ba8a]))_0x1c2b7b['_volume']=_0x3b06b8,_0x3d0e97[0x2]||_0x455bf1['_stopFade'](_0x1b5afa[_0x18ba8a]),_0x455bf1['_webAudio']&&_0x1c2b7b['_node']&&!_0x1c2b7b['_muted']?_0x1c2b7b['_node']['gain']['setValueAtTime'](_0x3b06b8,_0x539780['ctx']['currentTime']):_0x1c2b7b['_node']&&!_0x1c2b7b['_muted']&&(_0x1c2b7b['_node']['volume']=_0x3b06b8*_0x539780['volume']()),_0x455bf1['_emit']('volume',_0x1c2b7b['_id']);

}else return(_0x1c2b7b=_0x1b5afa?_0x455bf1['_soundById'](_0x1b5afa):_0x455bf1['_sounds'][0x0])?_0x1c2b7b['_volume']:0x0;
return _0x455bf1;

},'fade':function(_0x4a82c3,_0x26c928,_0x23c918,_0x485a7b){
var _0x59742a=this;
if('loaded'!==_0x59742a['_state']||_0x59742a['_playLock'])return _0x59742a['_queue']['push']({
'event':'fade','action':function(){
_0x59742a['fade'](_0x4a82c3,_0x26c928,_0x23c918,_0x485a7b);

}
}),_0x59742a;
_0x4a82c3=Math['min'](Math['max'](0x0,parseFloat(_0x4a82c3)),0x1);
_0x26c928=Math['min'](Math['max'](0x0,parseFloat(_0x26c928)),0x1);
_0x23c918=parseFloat(_0x23c918);
_0x59742a['volume'](_0x4a82c3,_0x485a7b);
for(var _0x39c06f=_0x59742a['_getSoundIds'](_0x485a7b),_0x540bf8=0x0;
_0x540bf8<_0x39c06f['length'];
_0x540bf8++){
var _0x1a3049=_0x59742a['_soundById'](_0x39c06f[_0x540bf8]);
if(_0x1a3049){
_0x485a7b||_0x59742a['_stopFade'](_0x39c06f[_0x540bf8]);
if(_0x59742a['_webAudio']&&!_0x1a3049['_muted']){
var _0x1ec267=_0x539780['ctx']['currentTime'],_0x456fa0=_0x1ec267+_0x23c918/0x3e8;
_0x1a3049['_volume']=_0x4a82c3;
_0x1a3049['_node']['gain']['setValueAtTime'](_0x4a82c3,_0x1ec267);
_0x1a3049['_node']['gain']['linearRampToValueAtTime'](_0x26c928,_0x456fa0);

}_0x59742a['_startFadeInterval'](_0x1a3049,_0x4a82c3,_0x26c928,_0x23c918,_0x39c06f[_0x540bf8],'undefined'===typeof _0x485a7b);

}
}return _0x59742a;

},'_startFadeInterval':function(_0x4816c3,_0x1ecd4c,_0x3dd172,_0x184e82,_0xb2fb47,_0x28240b){
var _0x573e01=this,_0x41c789=_0x1ecd4c,_0xa579b4=_0x3dd172-_0x1ecd4c;
_0xb2fb47=Math['abs'](_0xa579b4/0.01);
_0xb2fb47=Math['max'](0x4,0x0<_0xb2fb47?_0x184e82/_0xb2fb47:_0x184e82);
var _0x5b75de=Date['now']();
_0x4816c3['_fadeTo']=_0x3dd172;
_0x4816c3['_interval']=setInterval(function(){
var _0x362316=(Date['now']()-_0x5b75de)/_0x184e82;
_0x5b75de=Date['now']();
_0x41c789+=_0xa579b4*_0x362316;
_0x41c789=0x0>_0xa579b4?Math['max'](_0x3dd172,_0x41c789):Math['min'](_0x3dd172,_0x41c789);
_0x41c789=Math['round'](0x64*_0x41c789)/0x64;
_0x573e01['_webAudio']?_0x4816c3['_volume']=_0x41c789:_0x573e01['volume'](_0x41c789,_0x4816c3['_id'],!0x0);
_0x28240b&&(_0x573e01['_volume']=_0x41c789);
if(_0x3dd172<_0x1ecd4c&&_0x41c789<=_0x3dd172||_0x3dd172>_0x1ecd4c&&_0x41c789>=_0x3dd172)clearInterval(_0x4816c3['_interval']),_0x4816c3['_interval']=null,_0x4816c3['_fadeTo']=null,_0x573e01['volume'](_0x3dd172,_0x4816c3['_id']),_0x573e01['_emit']('fade',_0x4816c3['_id']);

},_0xb2fb47);

},'_stopFade':function(_0x1cabe0){
var _0x37202f=this['_soundById'](_0x1cabe0);
_0x37202f&&_0x37202f['_interval']&&(this['_webAudio']&&_0x37202f['_node']['gain']['cancelScheduledValues'](_0x539780['ctx']['currentTime']),clearInterval(_0x37202f['_interval']),_0x37202f['_interval']=null,this['volume'](_0x37202f['_fadeTo'],_0x1cabe0),_0x37202f['_fadeTo']=null,this['_emit']('fade',_0x1cabe0));
return this;

},'loop':function(){
var _0x39b7ef=arguments,_0x4e6948,_0x2b5e44;
if(0x0===_0x39b7ef['length'])return this['_loop'];
if(0x1===_0x39b7ef['length'])if('boolean'===typeof _0x39b7ef[0x0])this['_loop']=_0x4e6948=_0x39b7ef[0x0];
else return(_0x39b7ef=this['_soundById'](parseInt(_0x39b7ef[0x0],0xa)))?_0x39b7ef['_loop']:!0x1;
else 0x2===_0x39b7ef['length']&&(_0x4e6948=_0x39b7ef[0x0],_0x2b5e44=parseInt(_0x39b7ef[0x1],0xa));
_0x2b5e44=this['_getSoundIds'](_0x2b5e44);
for(var _0x51a466=0x0;
_0x51a466<_0x2b5e44['length'];
_0x51a466++)if(_0x39b7ef=this['_soundById'](_0x2b5e44[_0x51a466]))if(_0x39b7ef['_loop']=_0x4e6948,this['_webAudio']&&_0x39b7ef['_node']&&_0x39b7ef['_node']['bufferSource']&&(_0x39b7ef['_node']['bufferSource']['loop']=_0x4e6948))_0x39b7ef['_node']['bufferSource']['loopStart']=_0x39b7ef['_start']||0x0,_0x39b7ef['_node']['bufferSource']['loopEnd']=_0x39b7ef['_stop'];
return this;

},'rate':function(){
var _0xbddbc2=this,_0x43601c=arguments,_0x474202,_0x1efc59;
0x0===_0x43601c['length']?_0x1efc59=_0xbddbc2['_sounds'][0x0]['_id']:0x1===_0x43601c['length']?0x0<=_0xbddbc2['_getSoundIds']()['indexOf'](_0x43601c[0x0])?_0x1efc59=parseInt(_0x43601c[0x0],0xa):_0x474202=parseFloat(_0x43601c[0x0]):0x2===_0x43601c['length']&&(_0x474202=parseFloat(_0x43601c[0x0]),_0x1efc59=parseInt(_0x43601c[0x1],0xa));
var _0x1074c7;
if('number'===typeof _0x474202){
if('loaded'!==_0xbddbc2['_state']||_0xbddbc2['_playLock'])return _0xbddbc2['_queue']['push']({
'event':'rate','action':function(){
_0xbddbc2['rate']['apply'](_0xbddbc2,_0x43601c);

}
}),_0xbddbc2;
'undefined'===typeof _0x1efc59&&(_0xbddbc2['_rate']=_0x474202);
_0x1efc59=_0xbddbc2['_getSoundIds'](_0x1efc59);
for(var _0x3b1f88=0x0;
_0x3b1f88<_0x1efc59['length'];
_0x3b1f88++)if(_0x1074c7=_0xbddbc2['_soundById'](_0x1efc59[_0x3b1f88])){
_0xbddbc2['playing'](_0x1efc59[_0x3b1f88])&&(_0x1074c7['_rateSeek']=_0xbddbc2['seek'](_0x1efc59[_0x3b1f88]),_0x1074c7['_playStart']=_0xbddbc2['_webAudio']?_0x539780['ctx']['currentTime']:_0x1074c7['_playStart']);
_0x1074c7['_rate']=_0x474202;
_0xbddbc2['_webAudio']&&_0x1074c7['_node']&&_0x1074c7['_node']['bufferSource']?_0x1074c7['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x474202,_0x539780['ctx']['currentTime']):_0x1074c7['_node']&&(_0x1074c7['_node']['playbackRate']=_0x474202);
var _0x12119c=_0xbddbc2['seek'](_0x1efc59[_0x3b1f88]),_0x12119c=0x3e8*((_0xbddbc2['_sprite'][_0x1074c7['_sprite']][0x0]+_0xbddbc2['_sprite'][_0x1074c7['_sprite']][0x1])/0x3e8-_0x12119c)/Math['abs'](_0x1074c7['_rate']);
if(_0xbddbc2['_endTimers'][_0x1efc59[_0x3b1f88]]||!_0x1074c7['_paused'])_0xbddbc2['_clearTimer'](_0x1efc59[_0x3b1f88]),_0xbddbc2['_endTimers'][_0x1efc59[_0x3b1f88]]=setTimeout(_0xbddbc2['_ended']['bind'](_0xbddbc2,_0x1074c7),_0x12119c);
_0xbddbc2['_emit']('rate',_0x1074c7['_id']);

}
}else return(_0x1074c7=_0xbddbc2['_soundById'](_0x1efc59))?_0x1074c7['_rate']:_0xbddbc2['_rate'];
return _0xbddbc2;

},'seek':function(){
var _0x51aba3=this,_0x91e81f=arguments,_0x164dca,_0x2bc22b;
0x0===_0x91e81f['length']?_0x2bc22b=_0x51aba3['_sounds'][0x0]['_id']:0x1===_0x91e81f['length']?0x0<=_0x51aba3['_getSoundIds']()['indexOf'](_0x91e81f[0x0])?_0x2bc22b=parseInt(_0x91e81f[0x0],0xa):_0x51aba3['_sounds']['length']&&(_0x2bc22b=_0x51aba3['_sounds'][0x0]['_id'],_0x164dca=parseFloat(_0x91e81f[0x0])):0x2===_0x91e81f['length']&&(_0x164dca=parseFloat(_0x91e81f[0x0]),_0x2bc22b=parseInt(_0x91e81f[0x1],0xa));
if('undefined'===typeof _0x2bc22b)return _0x51aba3;
if('loaded'!==_0x51aba3['_state']||_0x51aba3['_playLock'])return _0x51aba3['_queue']['push']({
'event':'seek','action':function(){
_0x51aba3['seek']['apply'](_0x51aba3,_0x91e81f);

}
}),_0x51aba3;
var _0x556514=_0x51aba3['_soundById'](_0x2bc22b);
if(_0x556514)if('number'===typeof _0x164dca&&0x0<=_0x164dca){
var _0x1b6ecd=_0x51aba3['playing'](_0x2bc22b);
_0x1b6ecd&&_0x51aba3['pause'](_0x2bc22b,!0x0);
_0x556514['_seek']=_0x164dca;
_0x556514['_ended']=!0x1;
_0x51aba3['_clearTimer'](_0x2bc22b);
!_0x51aba3['_webAudio']&&_0x556514['_node']&&!isNaN(_0x556514['_node']['duration'])&&(_0x556514['_node']['currentTime']=_0x164dca);
var _0x385059=function(){
_0x51aba3['_emit']('seek',_0x2bc22b);
_0x1b6ecd&&_0x51aba3['play'](_0x2bc22b,!0x0);

};
if(_0x1b6ecd&&!_0x51aba3['_webAudio']){
var _0x4db95a=function(){
_0x51aba3['_playLock']?setTimeout(_0x4db95a,0x0):_0x385059();

};
setTimeout(_0x4db95a,0x0);

}else _0x385059();

}else return _0x51aba3['_webAudio']?(_0x164dca=_0x51aba3['playing'](_0x2bc22b)?_0x539780['ctx']['currentTime']-_0x556514['_playStart']:0x0,_0x556514['_seek']+((_0x556514['_rateSeek']?_0x556514['_rateSeek']-_0x556514['_seek']:0x0)+_0x164dca*Math['abs'](_0x556514['_rate']))):_0x556514['_node']['currentTime'];
return _0x51aba3;

},'playing':function(_0x40b3ac){
if('number'===typeof _0x40b3ac)return(_0x40b3ac=this['_soundById'](_0x40b3ac))?!_0x40b3ac['_paused']:!0x1;
for(_0x40b3ac=0x0;
_0x40b3ac<this['_sounds']['length'];
_0x40b3ac++)if(!this['_sounds'][_0x40b3ac]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x2c458c){
var _0x56f3d6=this['_duration'];
(_0x2c458c=this['_soundById'](_0x2c458c))&&(_0x56f3d6=this['_sprite'][_0x2c458c['_sprite']][0x1]/0x3e8);
return _0x56f3d6;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x20d132=this['_sounds'],_0x991558=0x0;
_0x991558<_0x20d132['length'];
_0x991558++)_0x20d132[_0x991558]['_paused']||this['stop'](_0x20d132[_0x991558]['_id']),this['_webAudio']||(this['_clearSound'](_0x20d132[_0x991558]['_node']),_0x20d132[_0x991558]['_node']['removeEventListener']('error',_0x20d132[_0x991558]['_errorFn'],!0x1),_0x20d132[_0x991558]['_node']['removeEventListener'](_0x539780['_canPlayEvent'],_0x20d132[_0x991558]['_loadFn'],!0x1),_0x539780['_releaseHtml5Audio'](_0x20d132[_0x991558]['_node'])),delete _0x20d132[_0x991558]['_node'],this['_clearTimer'](_0x20d132[_0x991558]['_id']);
_0x991558=_0x539780['_howls']['indexOf'](this);
0x0<=_0x991558&&_0x539780['_howls']['splice'](_0x991558,0x1);
_0x20d132=!0x0;
for(_0x991558=0x0;
_0x991558<_0x539780['_howls']['length'];
_0x991558++)if(_0x539780['_howls'][_0x991558]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x539780['_howls'][_0x991558]['_src'])){
_0x20d132=!0x1;
break;

}_0x260496&&_0x20d132&&delete _0x260496[this['_src']];
_0x539780['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x1e3245,_0x2172f4,_0x392b85,_0x141804){
_0x1e3245=this['_on'+_0x1e3245];
'function'===typeof _0x2172f4&&_0x1e3245['push'](_0x141804?{
'id':_0x392b85,'fn':_0x2172f4,'once':_0x141804
}:{
'id':_0x392b85,'fn':_0x2172f4
});
return this;

},'off':function(_0x4e3329,_0x3f1e48,_0x494942){
var _0x5a75fe=this['_on'+_0x4e3329],_0x3b2949=0x0;
'number'===typeof _0x3f1e48&&(_0x494942=_0x3f1e48,_0x3f1e48=null);
if(_0x3f1e48||_0x494942)for(_0x3b2949=0x0;
_0x3b2949<_0x5a75fe['length'];
_0x3b2949++){
if(_0x4e3329=_0x494942===_0x5a75fe[_0x3b2949]['id'],_0x3f1e48===_0x5a75fe[_0x3b2949]['fn']&&_0x4e3329||!_0x3f1e48&&_0x4e3329){
_0x5a75fe['splice'](_0x3b2949,0x1);
break;

}
}else if(_0x4e3329)this['_on'+_0x4e3329]=[];
else{
_0x3f1e48=Object['keys'](this);
for(_0x3b2949=0x0;
_0x3b2949<_0x3f1e48['length'];
_0x3b2949++)0x0===_0x3f1e48[_0x3b2949]['indexOf']('_on')&&Array['isArray'](this[_0x3f1e48[_0x3b2949]])&&(this[_0x3f1e48[_0x3b2949]]=[]);

}return this;

},'once':function(_0x557483,_0x2ea42b,_0x107fac){
this['on'](_0x557483,_0x2ea42b,_0x107fac,0x1);
return this;

},'_emit':function(_0x22e479,_0x305109,_0x4edeb7){
for(var _0x173ff5=this['_on'+_0x22e479],_0xb8725b=_0x173ff5['length']-0x1;
0x0<=_0xb8725b;
_0xb8725b--)if(!_0x173ff5[_0xb8725b]['id']||_0x173ff5[_0xb8725b]['id']===_0x305109||'load'===_0x22e479)setTimeout(function(_0x7eefc1){
_0x7eefc1['call'](this,_0x305109,_0x4edeb7);

}['bind'](this,_0x173ff5[_0xb8725b]['fn']),0x0),_0x173ff5[_0xb8725b]['once']&&this['off'](_0x22e479,_0x173ff5[_0xb8725b]['fn'],_0x173ff5[_0xb8725b]['id']);
this['_loadQueue'](_0x22e479);
return this;

},'_loadQueue':function(_0x584809){
if(0x0<this['_queue']['length']){
var _0x585386=this['_queue'][0x0];
_0x585386['event']===_0x584809&&(this['_queue']['shift'](),this['_loadQueue']());
_0x584809||_0x585386['action']();

}return this;

},'_ended':function(_0x416100){
var _0x24f342=_0x416100['_sprite'];
if(!this['_webAudio']&&_0x416100['_node']&&!_0x416100['_node']['paused']&&!_0x416100['_node']['ended']&&_0x416100['_node']['currentTime']<_0x416100['_stop'])return setTimeout(this['_ended']['bind'](this,_0x416100),0x64),this;
_0x24f342=!(!_0x416100['_loop']&&!this['_sprite'][_0x24f342][0x2]);
this['_emit']('end',_0x416100['_id']);
!this['_webAudio']&&_0x24f342&&this['stop'](_0x416100['_id'],!0x0)['play'](_0x416100['_id']);
if(this['_webAudio']&&_0x24f342){
this['_emit']('play',_0x416100['_id']);
_0x416100['_seek']=_0x416100['_start']||0x0;
_0x416100['_rateSeek']=0x0;
_0x416100['_playStart']=_0x539780['ctx']['currentTime'];
var _0x20b83c=0x3e8*(_0x416100['_stop']-_0x416100['_start'])/Math['abs'](_0x416100['_rate']);
this['_endTimers'][_0x416100['_id']]=setTimeout(this['_ended']['bind'](this,_0x416100),_0x20b83c);

}this['_webAudio']&&!_0x24f342&&(_0x416100['_paused']=!0x0,_0x416100['_ended']=!0x0,_0x416100['_seek']=_0x416100['_start']||0x0,_0x416100['_rateSeek']=0x0,this['_clearTimer'](_0x416100['_id']),this['_cleanBuffer'](_0x416100['_node']),_0x539780['_autoSuspend']());
!this['_webAudio']&&!_0x24f342&&this['stop'](_0x416100['_id'],!0x0);
return this;

},'_clearTimer':function(_0x5b9706){
if(this['_endTimers'][_0x5b9706]){
if('function'!==typeof this['_endTimers'][_0x5b9706])clearTimeout(this['_endTimers'][_0x5b9706]);
else{
var _0xcb8901=this['_soundById'](_0x5b9706);
_0xcb8901&&_0xcb8901['_node']&&_0xcb8901['_node']['removeEventListener']('ended',this['_endTimers'][_0x5b9706],!0x1);

}delete this['_endTimers'][_0x5b9706];

}return this;

},'_soundById':function(_0x1be8fd){
for(var _0x68f7a5=0x0;
_0x68f7a5<this['_sounds']['length'];
_0x68f7a5++)if(_0x1be8fd===this['_sounds'][_0x68f7a5]['_id'])return this['_sounds'][_0x68f7a5];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x174777=0x0;
_0x174777<this['_sounds']['length'];
_0x174777++)if(this['_sounds'][_0x174777]['_ended'])return this['_sounds'][_0x174777]['reset']();
return new _0x20e092(this);

},'_drain':function(){
var _0x4a5d04=this['_pool'],_0x4aa001=0x0,_0x3485c4=0x0;
if(!(this['_sounds']['length']<_0x4a5d04)){
for(_0x3485c4=0x0;
_0x3485c4<this['_sounds']['length'];
_0x3485c4++)this['_sounds'][_0x3485c4]['_ended']&&_0x4aa001++;
for(_0x3485c4=this['_sounds']['length']-0x1;
0x0<=_0x3485c4&&!(_0x4aa001<=_0x4a5d04);
_0x3485c4--)this['_sounds'][_0x3485c4]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x3485c4]['_node']&&this['_sounds'][_0x3485c4]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x3485c4,0x1),_0x4aa001--);

}
},'_getSoundIds':function(_0x44ae34){
if('undefined'===typeof _0x44ae34){
_0x44ae34=[];
for(var _0x543d0e=0x0;
_0x543d0e<this['_sounds']['length'];
_0x543d0e++)_0x44ae34['push'](this['_sounds'][_0x543d0e]['_id']);
return _0x44ae34;

}return[_0x44ae34];

},'_refreshBuffer':function(_0x25baa2){
_0x25baa2['_node']['bufferSource']=_0x539780['ctx']['createBufferSource']();
_0x25baa2['_node']['bufferSource']['buffer']=_0x260496[this['_src']];
_0x25baa2['_panner']?_0x25baa2['_node']['bufferSource']['connect'](_0x25baa2['_panner']):_0x25baa2['_node']['bufferSource']['connect'](_0x25baa2['_node']);
if(_0x25baa2['_node']['bufferSource']['loop']=_0x25baa2['_loop'])_0x25baa2['_node']['bufferSource']['loopStart']=_0x25baa2['_start']||0x0,_0x25baa2['_node']['bufferSource']['loopEnd']=_0x25baa2['_stop']||0x0;
_0x25baa2['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x25baa2['_rate'],_0x539780['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x59fedd){
var _0x28a1c1=_0x539780['_navigator']&&0x0<=_0x539780['_navigator']['vendor']['indexOf']('Apple');
if(_0x539780['_scratchBuffer']&&_0x59fedd['bufferSource']&&(_0x59fedd['bufferSource']['onended']=null,_0x59fedd['bufferSource']['disconnect'](0x0),_0x28a1c1))try{
_0x59fedd['bufferSource']['buffer']=_0x539780['_scratchBuffer'];

}catch(_0x5cdf4a){

}_0x59fedd['bufferSource']=null;
return this;

},'_clearSound':function(_0x305d36){
/MSIE |Trident\//['test'](_0x539780['_navigator']&&_0x539780['_navigator']['userAgent'])||(_0x305d36['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x20e092=function(_0x4f9b78){
this['_parent']=_0x4f9b78;
this['init']();

};
_0x20e092['prototype']={
'init':function(){
var _0x183798=this['_parent'];
this['_muted']=_0x183798['_muted'];
this['_loop']=_0x183798['_loop'];
this['_volume']=_0x183798['_volume'];
this['_rate']=_0x183798['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x539780['_counter'];
_0x183798['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x128b48=this['_parent'],_0x239dec=_0x539780['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x128b48['_webAudio']?(this['_node']='undefined'===typeof _0x539780['ctx']['createGain']?_0x539780['ctx']['createGainNode']():_0x539780['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x239dec,_0x539780['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x539780['masterGain'])):_0x539780['noAudio']||(this['_node']=_0x539780['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x539780['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x128b48['_src'],this['_node']['preload']=!0x0===_0x128b48['_preload']?'auto':_0x128b48['_preload'],this['_node']['volume']=_0x239dec*_0x539780['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x96195=this['_parent'];
this['_muted']=_0x96195['_muted'];
this['_loop']=_0x96195['_loop'];
this['_volume']=_0x96195['_volume'];
this['_rate']=_0x96195['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x539780['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x1612a0=this['_parent'];
_0x1612a0['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x1612a0['_sprite'])['length']&&(_0x1612a0['_sprite']={
'__default':[0x0,0x3e8*_0x1612a0['_duration']]
});
'loaded'!==_0x1612a0['_state']&&(_0x1612a0['_state']='loaded',_0x1612a0['_emit']('load'),_0x1612a0['_loadQueue']());
this['_node']['removeEventListener'](_0x539780['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x260496={

},_0x4d6181=function(_0x5d1220,_0x374f68){
var _0x3569ab=function(){
_0x374f68['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x318cfe=function(_0x151415){
_0x151415&&0x0<_0x374f68['_sounds']['length']?(_0x260496[_0x374f68['_src']]=_0x151415,_0x253ac4(_0x374f68,_0x151415)):_0x3569ab();

};
'undefined'!==typeof Promise&&0x1===_0x539780['ctx']['decodeAudioData']['length']?_0x539780['ctx']['decodeAudioData'](_0x5d1220)['then'](_0x318cfe)['catch'](_0x3569ab):_0x539780['ctx']['decodeAudioData'](_0x5d1220,_0x318cfe,_0x3569ab);

},_0x253ac4=function(_0x17b57d,_0x99508c){
_0x99508c&&!_0x17b57d['_duration']&&(_0x17b57d['_duration']=_0x99508c['duration']);
0x0===Object['keys'](_0x17b57d['_sprite'])['length']&&(_0x17b57d['_sprite']={
'__default':[0x0,0x3e8*_0x17b57d['_duration']]
});
'loaded'!==_0x17b57d['_state']&&(_0x17b57d['_state']='loaded',_0x17b57d['_emit']('load'),_0x17b57d['_loadQueue']());

},_0x451f48=function(){
if(_0x539780['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x539780['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x539780['ctx']=new webkitAudioContext():_0x539780['usingWebAudio']=!0x1;

}catch(_0x3fc30d){
_0x539780['usingWebAudio']=!0x1;

}_0x539780['ctx']||(_0x539780['usingWebAudio']=!0x1);
var _0x497838=/iP(hone|od|ad)/['test'](_0x539780['_navigator']&&_0x539780['_navigator']['platform']),_0x16614e=_0x539780['_navigator']&&_0x539780['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x16614e=_0x16614e?parseInt(_0x16614e[0x1],0xa):null;
_0x497838&&_0x16614e&&0x9>_0x16614e&&(_0x497838=/safari/['test'](_0x539780['_navigator']&&_0x539780['_navigator']['userAgent']['toLowerCase']()),_0x539780['_navigator']&&!_0x497838&&(_0x539780['usingWebAudio']=!0x1));
_0x539780['usingWebAudio']&&(_0x539780['masterGain']='undefined'===typeof _0x539780['ctx']['createGain']?_0x539780['ctx']['createGainNode']():_0x539780['ctx']['createGain'](),_0x539780['masterGain']['gain']['setValueAtTime'](_0x539780['_muted']?0x0:_0x539780['_volume'],_0x539780['ctx']['currentTime']),_0x539780['masterGain']['connect'](_0x539780['ctx']['destination']));
_0x539780['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x539780,'Howl':_0xb8479c
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x539780,exports['Howl']=_0xb8479c);
'undefined'!==typeof global?(global['HowlerGlobal']=_0x642754,global['Howler']=_0x539780,global['Howl']=_0xb8479c,global['Sound']=_0x20e092):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x642754,window['Howler']=_0x539780,window['Howl']=_0xb8479c,window['Sound']=_0x20e092);

}());
(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x2ff1f5){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x164910=this['_howls']['length']-0x1;
0x0<=_0x164910;
_0x164910--)this['_howls'][_0x164910]['stereo'](_0x2ff1f5);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x2a78e2,_0x4bfb0e,_0x543e5c){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x4bfb0e='number'!==typeof _0x4bfb0e?this['_pos'][0x1]:_0x4bfb0e;
_0x543e5c='number'!==typeof _0x543e5c?this['_pos'][0x2]:_0x543e5c;
if('number'===typeof _0x2a78e2)this['_pos']=[_0x2a78e2,_0x4bfb0e,_0x543e5c],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x271f3f,_0x26bded,_0x1972dd,_0x394394,_0x37151b,_0x4d174a){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x3763a4=this['_orientation'];
_0x26bded='number'!==typeof _0x26bded?_0x3763a4[0x1]:_0x26bded;
_0x1972dd='number'!==typeof _0x1972dd?_0x3763a4[0x2]:_0x1972dd;
_0x394394='number'!==typeof _0x394394?_0x3763a4[0x3]:_0x394394;
_0x37151b='number'!==typeof _0x37151b?_0x3763a4[0x4]:_0x37151b;
_0x4d174a='number'!==typeof _0x4d174a?_0x3763a4[0x5]:_0x4d174a;
if('number'===typeof _0x271f3f)this['_orientation']=[_0x271f3f,_0x26bded,_0x1972dd,_0x394394,_0x37151b,_0x4d174a],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x271f3f,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x26bded,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x1972dd,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x394394,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x37151b,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x4d174a,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x271f3f,_0x26bded,_0x1972dd,_0x394394,_0x37151b,_0x4d174a);
else return _0x3763a4;
return this;

};
var _0x141cea=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x33c3fa){
this['_orientation']=_0x33c3fa['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x33c3fa['stereo']||null;
this['_pos']=_0x33c3fa['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x33c3fa['coneInnerAngle']?_0x33c3fa['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x33c3fa['coneOuterAngle']?_0x33c3fa['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x33c3fa['coneOuterGain']?_0x33c3fa['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x33c3fa['distanceModel']?_0x33c3fa['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x33c3fa['maxDistance']?_0x33c3fa['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x33c3fa['panningModel']?_0x33c3fa['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x33c3fa['refDistance']?_0x33c3fa['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x33c3fa['rolloffFactor']?_0x33c3fa['rolloffFactor']:0x1
};
this['_onstereo']=_0x33c3fa['onstereo']?[{
'fn':_0x33c3fa['onstereo']
}]:[];
this['_onpos']=_0x33c3fa['onpos']?[{
'fn':_0x33c3fa['onpos']
}]:[];
this['_onorientation']=_0x33c3fa['onorientation']?[{
'fn':_0x33c3fa['onorientation']
}]:[];
return _0x141cea['call'](this,_0x33c3fa);

};
Howl['prototype']['stereo']=function(_0x4bb534,_0x15e790){
var _0x4211a2=this;
if(!_0x4211a2['_webAudio'])return _0x4211a2;
if('loaded'!==_0x4211a2['_state'])return _0x4211a2['_queue']['push']({
'event':'stereo','action':function(){
_0x4211a2['stereo'](_0x4bb534,_0x15e790);

}
}),_0x4211a2;
var _0x499077='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x15e790)if('number'===typeof _0x4bb534)_0x4211a2['_stereo']=_0x4bb534,_0x4211a2['_pos']=[_0x4bb534,0x0,0x0];
else return _0x4211a2['_stereo'];
for(var _0x541caa=_0x4211a2['_getSoundIds'](_0x15e790),_0x308c81=0x0;
_0x308c81<_0x541caa['length'];
_0x308c81++){
var _0x5e3dd3=_0x4211a2['_soundById'](_0x541caa[_0x308c81]);
if(_0x5e3dd3)if('number'===typeof _0x4bb534)_0x5e3dd3['_stereo']=_0x4bb534,_0x5e3dd3['_pos']=[_0x4bb534,0x0,0x0],_0x5e3dd3['_node']&&(_0x5e3dd3['_pannerAttr']['panningModel']='equalpower',(!_0x5e3dd3['_panner']||!_0x5e3dd3['_panner']['pan'])&&_0x2ed5e3(_0x5e3dd3,_0x499077),'spatial'===_0x499077?'undefined'!==typeof _0x5e3dd3['_panner']['positionX']?(_0x5e3dd3['_panner']['positionX']['setValueAtTime'](_0x4bb534,Howler['ctx']['currentTime']),_0x5e3dd3['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x5e3dd3['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x5e3dd3['_panner']['setPosition'](_0x4bb534,0x0,0x0):_0x5e3dd3['_panner']['pan']['setValueAtTime'](_0x4bb534,Howler['ctx']['currentTime'])),_0x4211a2['_emit']('stereo',_0x5e3dd3['_id']);
else return _0x5e3dd3['_stereo'];

}return _0x4211a2;

};
Howl['prototype']['pos']=function(_0x32a874,_0x3d8399,_0x556b4e,_0x54b68){
var _0x13b45f=this;
if(!_0x13b45f['_webAudio'])return _0x13b45f;
if('loaded'!==_0x13b45f['_state'])return _0x13b45f['_queue']['push']({
'event':'pos','action':function(){
_0x13b45f['pos'](_0x32a874,_0x3d8399,_0x556b4e,_0x54b68);

}
}),_0x13b45f;
_0x3d8399='number'!==typeof _0x3d8399?0x0:_0x3d8399;
_0x556b4e='number'!==typeof _0x556b4e?-0.5:_0x556b4e;
if('undefined'===typeof _0x54b68)if('number'===typeof _0x32a874)_0x13b45f['_pos']=[_0x32a874,_0x3d8399,_0x556b4e];
else return _0x13b45f['_pos'];
for(var _0x424e57=_0x13b45f['_getSoundIds'](_0x54b68),_0x537f76=0x0;
_0x537f76<_0x424e57['length'];
_0x537f76++){
var _0x3127b4=_0x13b45f['_soundById'](_0x424e57[_0x537f76]);
if(_0x3127b4)if('number'===typeof _0x32a874)_0x3127b4['_pos']=[_0x32a874,_0x3d8399,_0x556b4e],_0x3127b4['_node']&&((!_0x3127b4['_panner']||_0x3127b4['_panner']['pan'])&&_0x2ed5e3(_0x3127b4,'spatial'),'undefined'!==typeof _0x3127b4['_panner']['positionX']?(_0x3127b4['_panner']['positionX']['setValueAtTime'](_0x32a874,Howler['ctx']['currentTime']),_0x3127b4['_panner']['positionY']['setValueAtTime'](_0x3d8399,Howler['ctx']['currentTime']),_0x3127b4['_panner']['positionZ']['setValueAtTime'](_0x556b4e,Howler['ctx']['currentTime'])):_0x3127b4['_panner']['setPosition'](_0x32a874,_0x3d8399,_0x556b4e)),_0x13b45f['_emit']('pos',_0x3127b4['_id']);
else return _0x3127b4['_pos'];

}return _0x13b45f;

};
Howl['prototype']['orientation']=function(_0x5423f7,_0x31b838,_0x4b7d5c,_0x20b386){
var _0x436dbf=this;
if(!_0x436dbf['_webAudio'])return _0x436dbf;
if('loaded'!==_0x436dbf['_state'])return _0x436dbf['_queue']['push']({
'event':'orientation','action':function(){
_0x436dbf['orientation'](_0x5423f7,_0x31b838,_0x4b7d5c,_0x20b386);

}
}),_0x436dbf;
_0x31b838='number'!==typeof _0x31b838?_0x436dbf['_orientation'][0x1]:_0x31b838;
_0x4b7d5c='number'!==typeof _0x4b7d5c?_0x436dbf['_orientation'][0x2]:_0x4b7d5c;
if('undefined'===typeof _0x20b386)if('number'===typeof _0x5423f7)_0x436dbf['_orientation']=[_0x5423f7,_0x31b838,_0x4b7d5c];
else return _0x436dbf['_orientation'];
for(var _0x341515=_0x436dbf['_getSoundIds'](_0x20b386),_0x53b52d=0x0;
_0x53b52d<_0x341515['length'];
_0x53b52d++){
var _0x51d2e8=_0x436dbf['_soundById'](_0x341515[_0x53b52d]);
if(_0x51d2e8)if('number'===typeof _0x5423f7)_0x51d2e8['_orientation']=[_0x5423f7,_0x31b838,_0x4b7d5c],_0x51d2e8['_node']&&(_0x51d2e8['_panner']||(_0x51d2e8['_pos']||(_0x51d2e8['_pos']=_0x436dbf['_pos']||[0x0,0x0,-0.5]),_0x2ed5e3(_0x51d2e8,'spatial')),'undefined'!==typeof _0x51d2e8['_panner']['orientationX']?(_0x51d2e8['_panner']['orientationX']['setValueAtTime'](_0x5423f7,Howler['ctx']['currentTime']),_0x51d2e8['_panner']['orientationY']['setValueAtTime'](_0x31b838,Howler['ctx']['currentTime']),_0x51d2e8['_panner']['orientationZ']['setValueAtTime'](_0x4b7d5c,Howler['ctx']['currentTime'])):_0x51d2e8['_panner']['setOrientation'](_0x5423f7,_0x31b838,_0x4b7d5c)),_0x436dbf['_emit']('orientation',_0x51d2e8['_id']);
else return _0x51d2e8['_orientation'];

}return _0x436dbf;

};
Howl['prototype']['pannerAttr']=function(){
var _0x512f7c=arguments,_0x45c0dc,_0x3a4754;
if(!this['_webAudio'])return this;
if(0x0===_0x512f7c['length'])return this['_pannerAttr'];
if(0x1===_0x512f7c['length'])if('object'===typeof _0x512f7c[0x0])_0x45c0dc=_0x512f7c[0x0],'undefined'===typeof _0x3a4754&&(_0x45c0dc['pannerAttr']||(_0x45c0dc['pannerAttr']={
'coneInnerAngle':_0x45c0dc['coneInnerAngle'],'coneOuterAngle':_0x45c0dc['coneOuterAngle'],'coneOuterGain':_0x45c0dc['coneOuterGain'],'distanceModel':_0x45c0dc['distanceModel'],'maxDistance':_0x45c0dc['maxDistance'],'refDistance':_0x45c0dc['refDistance'],'rolloffFactor':_0x45c0dc['rolloffFactor'],'panningModel':_0x45c0dc['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x45c0dc['pannerAttr']['coneInnerAngle']?_0x45c0dc['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x45c0dc['pannerAttr']['coneOuterAngle']?_0x45c0dc['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x45c0dc['pannerAttr']['coneOuterGain']?_0x45c0dc['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x45c0dc['pannerAttr']['distanceModel']?_0x45c0dc['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x45c0dc['pannerAttr']['maxDistance']?_0x45c0dc['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x45c0dc['pannerAttr']['refDistance']?_0x45c0dc['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x45c0dc['pannerAttr']['rolloffFactor']?_0x45c0dc['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x45c0dc['pannerAttr']['panningModel']?_0x45c0dc['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x512f7c=this['_soundById'](parseInt(_0x512f7c[0x0],0xa)))?_0x512f7c['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x512f7c['length']&&(_0x45c0dc=_0x512f7c[0x0],_0x3a4754=parseInt(_0x512f7c[0x1],0xa));
_0x3a4754=this['_getSoundIds'](_0x3a4754);
for(var _0x3e08df=0x0;
_0x3e08df<_0x3a4754['length'];
_0x3e08df++)if(_0x512f7c=this['_soundById'](_0x3a4754[_0x3e08df])){
var _0x2745b0=_0x512f7c['_pannerAttr'],_0x2745b0={
'coneInnerAngle':'undefined'!==typeof _0x45c0dc['coneInnerAngle']?_0x45c0dc['coneInnerAngle']:_0x2745b0['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x45c0dc['coneOuterAngle']?_0x45c0dc['coneOuterAngle']:_0x2745b0['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x45c0dc['coneOuterGain']?_0x45c0dc['coneOuterGain']:_0x2745b0['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x45c0dc['distanceModel']?_0x45c0dc['distanceModel']:_0x2745b0['distanceModel'],'maxDistance':'undefined'!==typeof _0x45c0dc['maxDistance']?_0x45c0dc['maxDistance']:_0x2745b0['maxDistance'],'refDistance':'undefined'!==typeof _0x45c0dc['refDistance']?_0x45c0dc['refDistance']:_0x2745b0['refDistance'],'rolloffFactor':'undefined'!==typeof _0x45c0dc['rolloffFactor']?_0x45c0dc['rolloffFactor']:_0x2745b0['rolloffFactor'],'panningModel':'undefined'!==typeof _0x45c0dc['panningModel']?_0x45c0dc['panningModel']:_0x2745b0['panningModel']
},_0xbc07e1=_0x512f7c['_panner'];
_0xbc07e1?(_0xbc07e1['coneInnerAngle']=_0x2745b0['coneInnerAngle'],_0xbc07e1['coneOuterAngle']=_0x2745b0['coneOuterAngle'],_0xbc07e1['coneOuterGain']=_0x2745b0['coneOuterGain'],_0xbc07e1['distanceModel']=_0x2745b0['distanceModel'],_0xbc07e1['maxDistance']=_0x2745b0['maxDistance'],_0xbc07e1['refDistance']=_0x2745b0['refDistance'],_0xbc07e1['rolloffFactor']=_0x2745b0['rolloffFactor'],_0xbc07e1['panningModel']=_0x2745b0['panningModel']):(_0x512f7c['_pos']||(_0x512f7c['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x2ed5e3(_0x512f7c,'spatial'));

}return this;

};
var _0xfce5f1=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x1a8480=this['_parent'];
this['_orientation']=_0x1a8480['_orientation'];
this['_stereo']=_0x1a8480['_stereo'];
this['_pos']=_0x1a8480['_pos'];
this['_pannerAttr']=_0x1a8480['_pannerAttr'];
_0xfce5f1['call'](this);
this['_stereo']?_0x1a8480['stereo'](this['_stereo']):this['_pos']&&_0x1a8480['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x4a889a=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x141693=this['_parent'];
this['_orientation']=_0x141693['_orientation'];
this['_stereo']=_0x141693['_stereo'];
this['_pos']=_0x141693['_pos'];
this['_pannerAttr']=_0x141693['_pannerAttr'];
this['_stereo']?_0x141693['stereo'](this['_stereo']):this['_pos']?_0x141693['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x141693['_refreshBuffer'](this));
return _0x4a889a['call'](this);

};
var _0x2ed5e3=function(_0x438353,_0x2f5951){
'spatial'===(_0x2f5951||'spatial')?(_0x438353['_panner']=Howler['ctx']['createPanner'](),_0x438353['_panner']['coneInnerAngle']=_0x438353['_pannerAttr']['coneInnerAngle'],_0x438353['_panner']['coneOuterAngle']=_0x438353['_pannerAttr']['coneOuterAngle'],_0x438353['_panner']['coneOuterGain']=_0x438353['_pannerAttr']['coneOuterGain'],_0x438353['_panner']['distanceModel']=_0x438353['_pannerAttr']['distanceModel'],_0x438353['_panner']['maxDistance']=_0x438353['_pannerAttr']['maxDistance'],_0x438353['_panner']['refDistance']=_0x438353['_pannerAttr']['refDistance'],_0x438353['_panner']['rolloffFactor']=_0x438353['_pannerAttr']['rolloffFactor'],_0x438353['_panner']['panningModel']=_0x438353['_pannerAttr']['panningModel'],'undefined'!==typeof _0x438353['_panner']['positionX']?(_0x438353['_panner']['positionX']['setValueAtTime'](_0x438353['_pos'][0x0],Howler['ctx']['currentTime']),_0x438353['_panner']['positionY']['setValueAtTime'](_0x438353['_pos'][0x1],Howler['ctx']['currentTime']),_0x438353['_panner']['positionZ']['setValueAtTime'](_0x438353['_pos'][0x2],Howler['ctx']['currentTime'])):_0x438353['_panner']['setPosition'](_0x438353['_pos'][0x0],_0x438353['_pos'][0x1],_0x438353['_pos'][0x2]),'undefined'!==typeof _0x438353['_panner']['orientationX']?(_0x438353['_panner']['orientationX']['setValueAtTime'](_0x438353['_orientation'][0x0],Howler['ctx']['currentTime']),_0x438353['_panner']['orientationY']['setValueAtTime'](_0x438353['_orientation'][0x1],Howler['ctx']['currentTime']),_0x438353['_panner']['orientationZ']['setValueAtTime'](_0x438353['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x438353['_panner']['setOrientation'](_0x438353['_orientation'][0x0],_0x438353['_orientation'][0x1],_0x438353['_orientation'][0x2])):(_0x438353['_panner']=Howler['ctx']['createStereoPanner'](),_0x438353['_panner']['pan']['setValueAtTime'](_0x438353['_stereo'],Howler['ctx']['currentTime']));
_0x438353['_panner']['connect'](_0x438353['_node']);
_0x438353['_paused']||_0x438353['_parent']['pause'](_0x438353['_id'],!0x0)['play'](_0x438353['_id'],!0x0);

};

}());
!function(_0x448c01,_0x15775a){
var _0x3c7b6d=function(){
var _0x4cf713=!![];
return function(_0x3f72b4,_0xf799cd){
var _0xf0bac1=_0x4cf713?function(){
if(_0xf799cd){
var _0x2d86fd=_0xf799cd['apply'](_0x3f72b4,arguments);
_0xf799cd=null;
return _0x2d86fd;

}
}:function(){

};
_0x4cf713=![];
return _0xf0bac1;

};

}();
var _0x253439=_0x3c7b6d(this,function(){
var _0x125b6b=function(){
var _0x7bbec6;
try{
_0x7bbec6=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x12df4f){
_0x7bbec6=window;

}return _0x7bbec6;

};
var _0x1553b2=_0x125b6b();
var _0x14f605=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x1a0e13=0x0;
_0x1a0e13<0x3e8;
_0x1a0e13--){
var _0x2e4c29=_0x1a0e13>0x0;
switch(_0x2e4c29){
case!![]:return this['item']+'_'+this['value']+'_'+_0x1a0e13;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x365d53=new RegExp('[OGERiivIGhCBAMQuPXgPIXhhOlhDLBwHxxSbxqKLXNMYGSUgI]','g');
var _0x4ed6c0='OGcERiivdIGnhCBA-fMacQutPXgoryP.marIXkhetjs.hOcomlhDLBwHxxSbxqKLXNMYGSUgI'['replace'](_0x365d53,'')['split'](';
');
var _0x1af29e;
var _0x527248;
var _0x4d8801;
var _0x48b2d4;
for(var _0x1cf9f6 in _0x1553b2){
if(_0x1cf9f6['length']==0x8&&_0x1cf9f6['charCodeAt'](0x7)==0x74&&_0x1cf9f6['charCodeAt'](0x5)==0x65&&_0x1cf9f6['charCodeAt'](0x3)==0x75&&_0x1cf9f6['charCodeAt'](0x0)==0x64){
_0x1af29e=_0x1cf9f6;
break;

}
}for(var _0x56580b in _0x1553b2[_0x1af29e]){
if(_0x56580b['length']==0x6&&_0x56580b['charCodeAt'](0x5)==0x6e&&_0x56580b['charCodeAt'](0x0)==0x64){
_0x527248=_0x56580b;
break;

}
}if(!('~'>_0x527248)){
for(var _0xf4c34 in _0x1553b2[_0x1af29e]){
if(_0xf4c34['length']==0x8&&_0xf4c34['charCodeAt'](0x7)==0x6e&&_0xf4c34['charCodeAt'](0x0)==0x6c){
_0x4d8801=_0xf4c34;
break;

}
}for(var _0x4c6987 in _0x1553b2[_0x1af29e][_0x4d8801]){
if(_0x4c6987['length']==0x8&&_0x4c6987['charCodeAt'](0x7)==0x65&&_0x4c6987['charCodeAt'](0x0)==0x68){
_0x48b2d4=_0x4c6987;
break;

}
}
}if(!_0x1af29e||!_0x1553b2[_0x1af29e]){
return;

}var _0x29edae=_0x1553b2[_0x1af29e][_0x527248];
var _0x5c231b=!!_0x1553b2[_0x1af29e][_0x4d8801]&&_0x1553b2[_0x1af29e][_0x4d8801][_0x48b2d4];
var _0x1b3e38=_0x29edae||_0x5c231b;
if(!_0x1b3e38){
return;

}var _0x2bfb83=![];
for(var _0x19424e=0x0;
_0x19424e<_0x4ed6c0['length'];
_0x19424e++){
var _0x527248=_0x4ed6c0[_0x19424e];
var _0x5da274=_0x1b3e38['length']-_0x527248['length'];
var _0x3071a9=_0x1b3e38['indexOf'](_0x527248,_0x5da274);
var _0x5b93d1=_0x3071a9!==-0x1&&_0x3071a9===_0x5da274;
if(_0x5b93d1){
if(_0x1b3e38['length']==_0x527248['length']||_0x527248['indexOf']('.')===0x0){
_0x2bfb83=!![];

}
}
}else{
return;

}_0x14f605();

});
_0x253439();
'object'==typeof exports&&'undefined'!=typeof module?_0x15775a():'function'==typeof define&&define['amd']?define(_0x15775a):_0x15775a();

}(0x0,function(){
function _0x5b378f(_0x47d7e6){
var _0x567cbe=this['constructor'];
return this['then'](function(_0x43c021){
return _0x567cbe['resolve'](_0x47d7e6())['then'](function(){
return _0x43c021;

});

},function(_0x5831bd){
return _0x567cbe['resolve'](_0x47d7e6())['then'](function(){
return _0x567cbe['reject'](_0x5831bd);

});

});

}function _0x3cf515(){

}function _0xbc09c2(_0x17814f){
if(!(this instanceof _0xbc09c2))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x17814f)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x41d5b7(_0x17814f,this);

}function _0x3f1797(_0x44b0e1,_0x3e1aba){
for(;
0x3===_0x44b0e1['_state'];
)_0x44b0e1=_0x44b0e1['_value'];
0x0!==_0x44b0e1['_state']?(_0x44b0e1['_handled']=!0x0,_0xbc09c2['_immediateFn'](function(){
var _0x3f4fea=0x1===_0x44b0e1['_state']?_0x3e1aba['onFulfilled']:_0x3e1aba['onRejected'];
if(null!==_0x3f4fea){
var _0x26a8fc;
try{
_0x26a8fc=_0x3f4fea(_0x44b0e1['_value']);

}catch(_0x4f37e2){
return void _0x36685b(_0x3e1aba['promise'],_0x4f37e2);

}_0x29ff74(_0x3e1aba['promise'],_0x26a8fc);

}else(0x1===_0x44b0e1['_state']?_0x29ff74:_0x36685b)(_0x3e1aba['promise'],_0x44b0e1['_value']);

})):_0x44b0e1['_deferreds']['push'](_0x3e1aba);

}function _0x29ff74(_0x32879d,_0x459618){
try{
if(_0x459618===_0x32879d)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x459618&&('object'==typeof _0x459618||'function'==typeof _0x459618)){
var _0x39c0f9=_0x459618['then'];
if(_0x459618 instanceof _0xbc09c2)return _0x32879d['_state']=0x3,_0x32879d['_value']=_0x459618,void _0x1375ad(_0x32879d);
if('function'==typeof _0x39c0f9)return void _0x41d5b7(function(){
_0x39c0f9['apply'](_0x459618,arguments);

},_0x32879d);

}_0x32879d['_state']=0x1;
_0x32879d['_value']=_0x459618;
_0x1375ad(_0x32879d);

}catch(_0x5e4438){
_0x36685b(_0x32879d,_0x5e4438);

}
}function _0x36685b(_0x4f18ce,_0x19dbe5){
_0x4f18ce['_state']=0x2;
_0x4f18ce['_value']=_0x19dbe5;
_0x1375ad(_0x4f18ce);

}function _0x1375ad(_0x5d37b9){
0x2===_0x5d37b9['_state']&&0x0===_0x5d37b9['_deferreds']['length']&&_0xbc09c2['_immediateFn'](function(){
_0x5d37b9['_handled']||_0xbc09c2['_unhandledRejectionFn'](_0x5d37b9['_value']);

});
for(var _0x46ddc9=0x0,_0x51bfe6=_0x5d37b9['_deferreds']['length'];
_0x51bfe6>_0x46ddc9;
_0x46ddc9++)_0x3f1797(_0x5d37b9,_0x5d37b9['_deferreds'][_0x46ddc9]);
_0x5d37b9['_deferreds']=null;

}function _0x41d5b7(_0x189a80,_0x2288bf){
var _0xf2e09a=!0x1;
try{
_0x189a80(function(_0x34e1d0){
_0xf2e09a||(_0xf2e09a=!0x0,_0x29ff74(_0x2288bf,_0x34e1d0));

},function(_0x68212a){
_0xf2e09a||(_0xf2e09a=!0x0,_0x36685b(_0x2288bf,_0x68212a));

});

}catch(_0x13db6a){
_0xf2e09a||(_0xf2e09a=!0x0,_0x36685b(_0x2288bf,_0x13db6a));

}
}var _0x2b119c=setTimeout;
_0xbc09c2['prototype']['catch']=function(_0x1fafdb){
return this['then'](null,_0x1fafdb);

};
_0xbc09c2['prototype']['then']=function(_0x5352ed,_0x54dc93){
var _0x173c6e=new this['constructor'](_0x3cf515);
return _0x3f1797(this,new function(_0x21c57b,_0x51f603,_0x5ef09a){
this['onFulfilled']='function'==typeof _0x21c57b?_0x21c57b:null;
this['onRejected']='function'==typeof _0x51f603?_0x51f603:null;
this['promise']=_0x5ef09a;

}(_0x5352ed,_0x54dc93,_0x173c6e)),_0x173c6e;

};
_0xbc09c2['prototype']['finally']=_0x5b378f;
_0xbc09c2['all']=function(_0x2ff54f){
return new _0xbc09c2(function(_0x2ee318,_0x53338c){
function _0x3079e0(_0x51935d,_0x1ff16c){
try{
if(_0x1ff16c&&('object'==typeof _0x1ff16c||'function'==typeof _0x1ff16c)){
var _0x2210fa=_0x1ff16c['then'];
if('function'==typeof _0x2210fa)return void _0x2210fa['call'](_0x1ff16c,function(_0x555f68){
_0x3079e0(_0x51935d,_0x555f68);

},_0x53338c);

}_0x57715b[_0x51935d]=_0x1ff16c;
0x0==--_0x3ca8c9&&_0x2ee318(_0x57715b);

}catch(_0xc3ae93){
_0x53338c(_0xc3ae93);

}
}if(!_0x2ff54f||'undefined'==typeof _0x2ff54f['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x57715b=Array['prototype']['slice']['call'](_0x2ff54f);
if(0x0===_0x57715b['length'])return _0x2ee318([]);
for(var _0x3ca8c9=_0x57715b['length'],_0x58407e=0x0;
_0x57715b['length']>_0x58407e;
_0x58407e++)_0x3079e0(_0x58407e,_0x57715b[_0x58407e]);

});

};
_0xbc09c2['resolve']=function(_0x2353f5){
return _0x2353f5&&'object'==typeof _0x2353f5&&_0x2353f5['constructor']===_0xbc09c2?_0x2353f5:new _0xbc09c2(function(_0x539639){
_0x539639(_0x2353f5);

});

};
_0xbc09c2['reject']=function(_0x1dbdd6){
return new _0xbc09c2(function(_0x50c040,_0x39936c){
_0x39936c(_0x1dbdd6);

});

};
_0xbc09c2['race']=function(_0x49dc88){
return new _0xbc09c2(function(_0x41cc58,_0x3d933f){
for(var _0x309c47=0x0,_0x6f846e=_0x49dc88['length'];
_0x6f846e>_0x309c47;
_0x309c47++)_0x49dc88[_0x309c47]['then'](_0x41cc58,_0x3d933f);

});

};
_0xbc09c2['_immediateFn']='function'==typeof setImmediate&&function(_0x29f64e){
setImmediate(_0x29f64e);

}||function(_0x221dbd){
_0x2b119c(_0x221dbd,0x0);

};
_0xbc09c2['_unhandledRejectionFn']=function(_0x52e223){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x52e223);

};
var _0x4e25f8=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x4e25f8?_0x4e25f8['Promise']['prototype']['finally']||(_0x4e25f8['Promise']['prototype']['finally']=_0x5b378f):_0x4e25f8['Promise']=_0xbc09c2;

});
(function(){
var _0x156207=function(){
var _0x5e84b4=!![];
return function(_0x9d05c4,_0x7502ee){
var _0x5d184e=_0x5e84b4?function(){
if(_0x7502ee){
var _0x1502c1=_0x7502ee['apply'](_0x9d05c4,arguments);
_0x7502ee=null;
return _0x1502c1;

}
}:function(){

};
_0x5e84b4=![];
return _0x5d184e;

};

}();
var _0x937e96=_0x156207(this,function(){
var _0x71ba4a=function(){

};
var _0x4829fb;
try{
var _0xbcedba=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x4829fb=_0xbcedba();

}catch(_0x26ae45){
_0x4829fb=window;

}if(!_0x4829fb['console']){
_0x4829fb['console']=function(_0x1f5d86){
var _0x159893={

};
_0x159893['log']=_0x1f5d86;
_0x159893['warn']=_0x1f5d86;
_0x159893['debug']=_0x1f5d86;
_0x159893['info']=_0x1f5d86;
_0x159893['error']=_0x1f5d86;
_0x159893['exception']=_0x1f5d86;
_0x159893['table']=_0x1f5d86;
_0x159893['trace']=_0x1f5d86;
return _0x159893;

}(_0x71ba4a);

}else{
_0x4829fb['console']['log']=_0x71ba4a;
_0x4829fb['console']['warn']=_0x71ba4a;
_0x4829fb['console']['debug']=_0x71ba4a;
_0x4829fb['console']['info']=_0x71ba4a;
_0x4829fb['console']['error']=_0x71ba4a;
_0x4829fb['console']['exception']=_0x71ba4a;
_0x4829fb['console']['table']=_0x71ba4a;
_0x4829fb['console']['trace']=_0x71ba4a;

}
});
_0x937e96();
function _0x474922(_0x53c432,_0x340ab0){
document['addEventListener']?_0x53c432['addEventListener']('scroll',_0x340ab0,!0x1):_0x53c432['attachEvent']('scroll',_0x340ab0);

}function _0x17aec3(_0x510515){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x510515));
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

}function _0x116ef3(_0x8a236e,_0x4fe43){
_0x8a236e['a']['style']['cssText']='max-width:none;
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
font:'+_0x4fe43+';
';

}function _0xd6dddb(_0x233909){
var _0xdb0c4=_0x233909['a']['offsetWidth'],_0x5d5f66=_0xdb0c4+0x64;
_0x233909['f']['style']['width']=_0x5d5f66+'px';
_0x233909['c']['scrollLeft']=_0x5d5f66;
_0x233909['b']['scrollLeft']=_0x233909['b']['scrollWidth']+0x64;
return _0x233909['g']!==_0xdb0c4?(_0x233909['g']=_0xdb0c4,!0x0):!0x1;

}function _0x501eb7(_0x49498a,_0x5b152e){
function _0x307dbb(){
var _0x11976c=_0x926903;
_0xd6dddb(_0x11976c)&&_0x11976c['a']['parentNode']&&_0x5b152e(_0x11976c['g']);

}var _0x926903=_0x49498a;
_0x474922(_0x49498a['b'],_0x307dbb);
_0x474922(_0x49498a['c'],_0x307dbb);
_0xd6dddb(_0x49498a);

}function _0x5b0983(_0x40f71a,_0x50342b){
var _0x4e9600=_0x50342b||{

};
this['family']=_0x40f71a;
this['style']=_0x4e9600['style']||'normal';
this['weight']=_0x4e9600['weight']||'normal';
this['stretch']=_0x4e9600['stretch']||'normal';

}function _0x3fb2fa(){
null===_0xada1e8&&(_0xada1e8=!!document['fonts']);
return _0xada1e8;

}function _0x3ad4cf(){
if(null===_0x5ac777){
var _0x2d810e=document['createElement']('div');
try{
_0x2d810e['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x1a678f){

}_0x5ac777=''!==_0x2d810e['style']['font'];

}return _0x5ac777;

}function _0x2d63d8(_0x1cf86d,_0x46eb75){
return[_0x1cf86d['style'],_0x1cf86d['weight'],_0x3ad4cf()?_0x1cf86d['stretch']:'','100px',_0x46eb75]['join']('\x20');

}var _0x39ba8f=null,_0x4b9171=null,_0x5ac777=null,_0xada1e8=null;
_0x5b0983['prototype']['load']=function(_0x138342,_0x45631c){
var _0x430178=this,_0x457140=_0x138342||'BESbswy',_0x561c54=0x0,_0x326a0f=_0x45631c||0xbb8,_0x114e33=new Date()['getTime']();
return new Promise(function(_0x9fa2bf,_0x4f3787){
var _0xf6eaf7;
if(_0xf6eaf7=_0x3fb2fa())null===_0x4b9171&&(_0x3fb2fa()&&/Apple/['test'](window['navigator']['vendor'])?(_0xf6eaf7=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x4b9171=!!_0xf6eaf7&&0x25b>parseInt(_0xf6eaf7[0x1],0xa)):_0x4b9171=!0x1),_0xf6eaf7=!_0x4b9171;
if(_0xf6eaf7){
_0xf6eaf7=new Promise(function(_0x20c1d0,_0x22e9c4){
function _0x1140ec(){
new Date()['getTime']()-_0x114e33>=_0x326a0f?_0x22e9c4(Error(''+_0x326a0f+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x2d63d8(_0x430178,'\x22'+_0x430178['family']+'\x22'),_0x457140)['then'](function(_0x1efcc6){
0x1<=_0x1efcc6['length']?_0x20c1d0():setTimeout(_0x1140ec,0x19);

},_0x22e9c4);

}_0x1140ec();

});
var _0x743a89=new Promise(function(_0x479d25,_0x23b7ff){
_0x561c54=setTimeout(function(){
_0x23b7ff(Error(''+_0x326a0f+'ms\x20timeout\x20exceeded'));

},_0x326a0f);

});
Promise['race']([_0x743a89,_0xf6eaf7])['then'](function(){
clearTimeout(_0x561c54);
_0x9fa2bf(_0x430178);

},_0x4f3787);

}else{
var _0x741de8=function(){
function _0xfb4886(){
var _0x4be162;
if(_0x4be162=-0x1!=_0x28f17a&&-0x1!=_0x28581f||-0x1!=_0x28f17a&&-0x1!=_0x103ae1||-0x1!=_0x28581f&&-0x1!=_0x103ae1)(_0x4be162=_0x28f17a!=_0x28581f&&_0x28f17a!=_0x103ae1&&_0x28581f!=_0x103ae1)||(null===_0x39ba8f&&(_0x4be162=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x39ba8f=!!_0x4be162&&(0x218>parseInt(_0x4be162[0x1],0xa)||0x218===parseInt(_0x4be162[0x1],0xa)&&0xb>=parseInt(_0x4be162[0x2],0xa))),_0x4be162=_0x39ba8f&&(_0x28f17a==_0x289117&&_0x28581f==_0x289117&&_0x103ae1==_0x289117||_0x28f17a==_0x44b1fe&&_0x28581f==_0x44b1fe&&_0x103ae1==_0x44b1fe||_0x28f17a==_0x57b16c&&_0x28581f==_0x57b16c&&_0x103ae1==_0x57b16c)),_0x4be162=!_0x4be162;
_0x4be162&&(_0x285823['parentNode']&&_0x285823['parentNode']['removeChild'](_0x285823),clearTimeout(_0x561c54),_0x9fa2bf(_0x430178));

}function _0xe08904(){
if(new Date()['getTime']()-_0x114e33>=_0x326a0f)_0x285823['parentNode']&&_0x285823['parentNode']['removeChild'](_0x285823),_0x4f3787(Error(''+_0x326a0f+'ms\x20timeout\x20exceeded'));
else{
var _0xd245b5=document['hidden'];
if(!0x0===_0xd245b5||void 0x0===_0xd245b5)_0x28f17a=_0x2ae454['a']['offsetWidth'],_0x28581f=_0xb4c78d['a']['offsetWidth'],_0x103ae1=_0xd9f8e4['a']['offsetWidth'],_0xfb4886();
_0x561c54=setTimeout(_0xe08904,0x32);

}
}var _0x2ae454=new _0x17aec3(_0x457140),_0xb4c78d=new _0x17aec3(_0x457140),_0xd9f8e4=new _0x17aec3(_0x457140),_0x28f17a=-0x1,_0x28581f=-0x1,_0x103ae1=-0x1,_0x289117=-0x1,_0x44b1fe=-0x1,_0x57b16c=-0x1,_0x285823=document['createElement']('div');
_0x285823['dir']='ltr';
_0x116ef3(_0x2ae454,_0x2d63d8(_0x430178,'sans-serif'));
_0x116ef3(_0xb4c78d,_0x2d63d8(_0x430178,'serif'));
_0x116ef3(_0xd9f8e4,_0x2d63d8(_0x430178,'monospace'));
_0x285823['appendChild'](_0x2ae454['a']);
_0x285823['appendChild'](_0xb4c78d['a']);
_0x285823['appendChild'](_0xd9f8e4['a']);
document['body']['appendChild'](_0x285823);
_0x289117=_0x2ae454['a']['offsetWidth'];
_0x44b1fe=_0xb4c78d['a']['offsetWidth'];
_0x57b16c=_0xd9f8e4['a']['offsetWidth'];
_0xe08904();
_0x501eb7(_0x2ae454,function(_0x4c9238){
_0x28f17a=_0x4c9238;
_0xfb4886();

});
_0x116ef3(_0x2ae454,_0x2d63d8(_0x430178,'\x22'+_0x430178['family']+'\x22,sans-serif'));
_0x501eb7(_0xb4c78d,function(_0x15d5f3){
_0x28581f=_0x15d5f3;
_0xfb4886();

});
_0x116ef3(_0xb4c78d,_0x2d63d8(_0x430178,'\x22'+_0x430178['family']+'\x22,serif'));
_0x501eb7(_0xd9f8e4,function(_0x1eefb0){
_0x103ae1=_0x1eefb0;
_0xfb4886();

});
_0x116ef3(_0xd9f8e4,_0x2d63d8(_0x430178,'\x22'+_0x430178['family']+'\x22,monospace'));

};
document['body']?_0x741de8():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x39342b(){
document['removeEventListener']('DOMContentLoaded',_0x39342b);
_0x741de8();

}):document['attachEvent']('onreadystatechange',function _0x5318dc(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x5318dc),_0x741de8();

});

}
});

};
'object'===typeof module?module['exports']=_0x5b0983:(window['FontFaceObserver']=_0x5b0983,window['FontFaceObserver']['prototype']['load']=_0x5b0983['prototype']['load']);

}());
(function(_0x21e9d3){
Number['prototype']['map']=function(_0x339476,_0x677c78,_0x5d29f6,_0x29fa3e){
return _0x5d29f6+(_0x29fa3e-_0x5d29f6)*((this-_0x339476)/(_0x677c78-_0x339476));

};
Number['prototype']['limit']=function(_0x2241a9,_0x2aa83b){
return Math['min'](_0x2aa83b,Math['max'](_0x2241a9,this));

};
Number['prototype']['round']=function(_0x204158){
_0x204158=Math['pow'](0xa,_0x204158||0x0);
return Math['round'](this*_0x204158)/_0x204158;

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
Array['prototype']['erase']=function(_0x9285ff){
for(var _0x778425=this['length'];
_0x778425--;
)this[_0x778425]===_0x9285ff&&this['splice'](_0x778425,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x14d877){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x24b9a2=Array['prototype']['slice']['call'](arguments,0x1),_0x320eb6=this,_0x5398d7=function(){

},_0x2fc7ed=function(){
return _0x320eb6['apply'](this instanceof _0x5398d7&&_0x14d877?this:_0x14d877,_0x24b9a2['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x5398d7['prototype']=this['prototype'];
_0x2fc7ed['prototype']=new _0x5398d7();
return _0x2fc7ed;

};
_0x21e9d3['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x21e9d3,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x21e9d3['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x303251){
return'#'==_0x303251['charAt'](0x0)?document['getElementById'](_0x303251['substr'](0x1)):document['getElementsByTagName'](_0x303251);

},'$new':function(_0x1d72ae){
return document['createElement'](_0x1d72ae);

},'copy':function(_0x49ff51){
if(!_0x49ff51||'object'!=typeof _0x49ff51||_0x49ff51 instanceof HTMLElement||_0x49ff51 instanceof ig['Class'])return _0x49ff51;
if(_0x49ff51 instanceof Array)for(var _0x222e5a=[],_0x5f262c=0x0,_0x11c9be=_0x49ff51['length'];
_0x5f262c<_0x11c9be;
_0x5f262c++)_0x222e5a[_0x5f262c]=ig['copy'](_0x49ff51[_0x5f262c]);
else for(_0x5f262c in(_0x222e5a={

},_0x49ff51))_0x222e5a[_0x5f262c]=ig['copy'](_0x49ff51[_0x5f262c]);
return _0x222e5a;

},'merge':function(_0x41422d,_0x315593){
for(var _0xb739e2 in _0x315593){
var _0x3ab2df=_0x315593[_0xb739e2];
if('object'!=typeof _0x3ab2df||_0x3ab2df instanceof HTMLElement||_0x3ab2df instanceof ig['Class']||null===_0x3ab2df)_0x41422d[_0xb739e2]=_0x3ab2df;
else{
if(!_0x41422d[_0xb739e2]||'object'!=typeof _0x41422d[_0xb739e2])_0x41422d[_0xb739e2]=_0x3ab2df instanceof Array?[]:{

};
ig['merge'](_0x41422d[_0xb739e2],_0x3ab2df);

}
}return _0x41422d;

},'ksort':function(_0x310849){
if(!_0x310849||'object'!=typeof _0x310849)return[];
var _0x2e1fb8=[],_0x314927=[],_0x12c8f5;
for(_0x12c8f5 in _0x310849)_0x2e1fb8['push'](_0x12c8f5);
_0x2e1fb8['sort']();
for(_0x12c8f5=0x0;
_0x12c8f5<_0x2e1fb8['length'];
_0x12c8f5++)_0x314927['push'](_0x310849[_0x2e1fb8[_0x12c8f5]]);
return _0x314927;

},'setVendorAttribute':function(_0x4c331c,_0x278d7b,_0x43d264){
var _0x19780d=_0x278d7b['charAt'](0x0)['toUpperCase']()+_0x278d7b['substr'](0x1);
_0x4c331c[_0x278d7b]='undefined'!==typeof _0x4c331c['imageSmoothingEnabled']?_0x4c331c['ms'+_0x19780d]=_0x4c331c['moz'+_0x19780d]=_0x4c331c['o'+_0x19780d]=_0x43d264:_0x4c331c['ms'+_0x19780d]=_0x4c331c['moz'+_0x19780d]=_0x4c331c['webkit'+_0x19780d]=_0x4c331c['o'+_0x19780d]=_0x43d264;

},'getVendorAttribute':function(_0x4f0dd9,_0x44532a){
var _0x23531c=_0x44532a['charAt'](0x0)['toUpperCase']()+_0x44532a['substr'](0x1);
return'undefined'!==typeof _0x4f0dd9['imageSmoothingEnabled']?_0x4f0dd9[_0x44532a]||_0x4f0dd9['ms'+_0x23531c]||_0x4f0dd9['moz'+_0x23531c]||_0x4f0dd9['o'+_0x23531c]:_0x4f0dd9[_0x44532a]||_0x4f0dd9['ms'+_0x23531c]||_0x4f0dd9['moz'+_0x23531c]||_0x4f0dd9['webkit'+_0x23531c]||_0x4f0dd9['o'+_0x23531c];

},'normalizeVendorAttribute':function(_0x3ba6a8,_0x53d702){
var _0x5c2062=ig['getVendorAttribute'](_0x3ba6a8,_0x53d702);
!_0x3ba6a8[_0x53d702]&&_0x5c2062&&(_0x3ba6a8[_0x53d702]=_0x5c2062);

},'getImagePixels':function(_0x541c56,_0x5e0eaa,_0x129c54,_0x42908d,_0x4e7fd5){
var _0x3b89dc=ig['$new']('canvas');
_0x3b89dc['width']=_0x541c56['width'];
_0x3b89dc['height']=_0x541c56['height'];
var _0x1527f3=_0x3b89dc['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x3b89dc,_0x1527f3);
var _0x377c0f=ig['getVendorAttribute'](_0x1527f3,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x1527f3,'getImageDataHD');
var _0x4464ef=_0x541c56['width']/_0x377c0f,_0x527dbc=_0x541c56['height']/_0x377c0f;
_0x3b89dc['width']=Math['ceil'](_0x4464ef);
_0x3b89dc['height']=Math['ceil'](_0x527dbc);
_0x1527f3['drawImage'](_0x541c56,0x0,0x0,_0x4464ef,_0x527dbc);
return 0x1===_0x377c0f?_0x1527f3['getImageData'](_0x5e0eaa,_0x129c54,_0x42908d,_0x4e7fd5):_0x1527f3['getImageDataHD'](_0x5e0eaa,_0x129c54,_0x42908d,_0x4e7fd5);

},'module':function(_0x4cc01c){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x4cc01c]&&ig['modules'][_0x4cc01c]['body'])throw'Module\x20\x27'+_0x4cc01c+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x4cc01c,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x4cc01c]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x464ef5){
ig['_current']['body']=_0x464ef5;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x5c2d76){
ig['resources']['push'](_0x5c2d76);

},'setNocache':function(_0x3cd1d5){
ig['nocache']=_0x3cd1d5?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0xdd9996,_0x3e4764){
ig['modules'][_0xdd9996]={
'name':_0xdd9996,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x44467b=ig['prefix']+ig['lib']+_0xdd9996['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x2fa9d5=ig['$new']('script');
_0x2fa9d5['type']='text/javascript';
_0x2fa9d5['src']=_0x44467b;
_0x2fa9d5['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x2fa9d5['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0xdd9996+'\x20at\x20'+_0x44467b+'\x20required\x20from\x20'+_0x3e4764;

};
ig['$']('head')[0x0]['appendChild'](_0x2fa9d5);

},'_execModules':function(){
for(var _0x51fd6d=!0x1,_0x4d3752=0x0;
_0x4d3752<ig['_loadQueue']['length'];
_0x4d3752++){
for(var _0x1d3d06=ig['_loadQueue'][_0x4d3752],_0x223ede=!0x0,_0x4f198f=0x0;
_0x4f198f<_0x1d3d06['requires']['length'];
_0x4f198f++){
var _0xe45536=_0x1d3d06['requires'][_0x4f198f];
ig['modules'][_0xe45536]?ig['modules'][_0xe45536]['loaded']||(_0x223ede=!0x1):(_0x223ede=!0x1,ig['_loadScript'](_0xe45536,_0x1d3d06['name']));

}_0x223ede&&_0x1d3d06['body']&&(ig['_loadQueue']['splice'](_0x4d3752,0x1),_0x1d3d06['loaded']=!0x0,_0x1d3d06['body'](),_0x51fd6d=!0x0,_0x4d3752--);

}if(_0x51fd6d)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x51fd6d=[];
for(_0x4d3752=0x0;
_0x4d3752<ig['_loadQueue']['length'];
_0x4d3752++){
_0x223ede=[];
_0xe45536=ig['_loadQueue'][_0x4d3752]['requires'];
for(_0x4f198f=0x0;
_0x4f198f<_0xe45536['length'];
_0x4f198f++)_0x1d3d06=ig['modules'][_0xe45536[_0x4f198f]],(!_0x1d3d06||!_0x1d3d06['loaded'])&&_0x223ede['push'](_0xe45536[_0x4f198f]);
_0x51fd6d['push'](ig['_loadQueue'][_0x4d3752]['name']+'\x20(requires:\x20'+_0x223ede['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x51fd6d['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x21e9d3['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x21e9d3['innerWidth'],'height':_0x21e9d3['innerHeight']
};
ig['ua']['screen']={
'width':_0x21e9d3['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x21e9d3['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x21e9d3||_0x21e9d3['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x21e9d3['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x21e9d3,'requestAnimationFrame');
if(_0x21e9d3['requestAnimationFrame']){
var _0x4ccfc9=0x1,_0x5d06ba={

};
_0x21e9d3['ig']['setAnimation']=function(_0x153f71,_0x5effd2){
var _0x2c61c0=_0x4ccfc9++;
_0x5d06ba[_0x2c61c0]=!0x0;
var _0x23245f=function(){
_0x5d06ba[_0x2c61c0]&&(_0x21e9d3['requestAnimationFrame'](_0x23245f,_0x5effd2),_0x153f71());

};
_0x21e9d3['requestAnimationFrame'](_0x23245f,_0x5effd2);
return _0x2c61c0;

};
_0x21e9d3['ig']['clearAnimation']=function(_0x5888ba){
delete _0x5d06ba[_0x5888ba];

};

}else _0x21e9d3['ig']['setAnimation']=function(_0x3a4b21){
return _0x21e9d3['setInterval'](_0x3a4b21,0x3e8/0x3c);

},_0x21e9d3['ig']['clearAnimation']=function(_0x4903a6){
_0x21e9d3['clearInterval'](_0x4903a6);

};
var _0x3ddba9=!0x1,_0x3a4b3a=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x3ae0a3=0x0;
_0x21e9d3['ig']['Class']=function(){

};
var _0x1fd340=function(_0x99ec88){
var _0x2fbf0b=this['prototype'],_0x52bd3c={

},_0x2864fb;
for(_0x2864fb in _0x99ec88)'function'==typeof _0x99ec88[_0x2864fb]&&'function'==typeof _0x2fbf0b[_0x2864fb]&&_0x3a4b3a['test'](_0x99ec88[_0x2864fb])?(_0x52bd3c[_0x2864fb]=_0x2fbf0b[_0x2864fb],_0x2fbf0b[_0x2864fb]=function(_0x29d54c,_0xb25753){
return function(){
var _0xea73b0=this['parent'];
this['parent']=_0x52bd3c[_0x29d54c];
var _0xff6fc5=_0xb25753['apply'](this,arguments);
this['parent']=_0xea73b0;
return _0xff6fc5;

};

}(_0x2864fb,_0x99ec88[_0x2864fb])):_0x2fbf0b[_0x2864fb]=_0x99ec88[_0x2864fb];

};
_0x21e9d3['ig']['Class']['extend']=function(_0x36f59d){
function _0x20b03c(){
if(!_0x3ddba9){
if(this['staticInstantiate']){
var _0x59316d=this['staticInstantiate']['apply'](this,arguments);
if(_0x59316d)return _0x59316d;

}for(var _0x5599d9 in this)'object'==typeof this[_0x5599d9]&&(this[_0x5599d9]=ig['copy'](this[_0x5599d9]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x234745=this['prototype'];
_0x3ddba9=!0x0;
var _0x5e63bb=new this();
_0x3ddba9=!0x1;
for(var _0x2f247e in _0x36f59d)_0x5e63bb[_0x2f247e]='function'==typeof _0x36f59d[_0x2f247e]&&'function'==typeof _0x234745[_0x2f247e]&&_0x3a4b3a['test'](_0x36f59d[_0x2f247e])?function(_0x2f2eeb,_0x43e3af){
return function(){
var _0xdde2ce=this['parent'];
this['parent']=_0x234745[_0x2f2eeb];
var _0x20f00c=_0x43e3af['apply'](this,arguments);
this['parent']=_0xdde2ce;
return _0x20f00c;

};

}(_0x2f247e,_0x36f59d[_0x2f247e]):_0x36f59d[_0x2f247e];
_0x20b03c['prototype']=_0x5e63bb;
_0x20b03c['prototype']['constructor']=_0x20b03c;
_0x20b03c['extend']=_0x21e9d3['ig']['Class']['extend'];
_0x20b03c['inject']=_0x1fd340;
_0x20b03c['classId']=_0x5e63bb['classId']=++_0x3ae0a3;
return _0x20b03c;

};
_0x21e9d3['ImpactMixin']&&ig['merge'](ig,_0x21e9d3['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x2fd491){
return ig['Image']['cache'][_0x2fd491]||null;

},'init':function(_0xd9c6ce){
this['path']=_0xd9c6ce;
this['load']();

},'load':function(_0x5ae2c0){
this['loaded']?_0x5ae2c0&&_0x5ae2c0(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x5ae2c0||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x33961a){
var _0x1cf431=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x51c7f0=this['width']*_0x33961a,_0x3a283d=this['height']*_0x33961a,_0x1d04e6=ig['$new']('canvas');
_0x1d04e6['width']=_0x51c7f0;
_0x1d04e6['height']=_0x3a283d;
for(var _0x76c840=_0x1d04e6['getContext']('2d'),_0x1ffd9e=_0x76c840['getImageData'](0x0,0x0,_0x51c7f0,_0x3a283d),_0x55d9d0=0x0;
_0x55d9d0<_0x3a283d;
_0x55d9d0++)for(var _0x513577=0x0;
_0x513577<_0x51c7f0;
_0x513577++){
var _0x1d20ee=0x4*(Math['floor'](_0x55d9d0/_0x33961a)*this['width']+Math['floor'](_0x513577/_0x33961a)),_0x3e1953=0x4*(_0x55d9d0*_0x51c7f0+_0x513577);
_0x1ffd9e['data'][_0x3e1953]=_0x1cf431['data'][_0x1d20ee];
_0x1ffd9e['data'][_0x3e1953+0x1]=_0x1cf431['data'][_0x1d20ee+0x1];
_0x1ffd9e['data'][_0x3e1953+0x2]=_0x1cf431['data'][_0x1d20ee+0x2];
_0x1ffd9e['data'][_0x3e1953+0x3]=_0x1cf431['data'][_0x1d20ee+0x3];

}_0x76c840['putImageData'](_0x1ffd9e,0x0,0x0);
this['data']=_0x1d04e6;

},'draw':function(_0x1bee1d,_0x26b536,_0x922b34,_0x10cb32,_0x1d21ac,_0x1f3a6a){
if(this['loaded']){
var _0x2b1438=ig['system']['scale'];
_0x1d21ac=(_0x1d21ac?_0x1d21ac:this['width'])*_0x2b1438;
_0x1f3a6a=(_0x1f3a6a?_0x1f3a6a:this['height'])*_0x2b1438;
ig['system']['context']['drawImage'](this['data'],_0x922b34?_0x922b34*_0x2b1438:0x0,_0x10cb32?_0x10cb32*_0x2b1438:0x0,_0x1d21ac,_0x1f3a6a,ig['system']['getDrawPos'](_0x1bee1d),ig['system']['getDrawPos'](_0x26b536),_0x1d21ac,_0x1f3a6a);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x4ea083,_0x5cc39b,_0x145177,_0x2981f1,_0x22aa30,_0x17948c,_0x44a23c){
_0x22aa30=_0x22aa30?_0x22aa30:_0x2981f1;
if(this['loaded']&&!(_0x2981f1>this['width']||_0x22aa30>this['height'])){
var _0x25dc25=ig['system']['scale'],_0x162a33=Math['floor'](_0x2981f1*_0x25dc25),_0x5514c5=Math['floor'](_0x22aa30*_0x25dc25),_0x5d5cf4=_0x17948c?-0x1:0x1,_0x120c81=_0x44a23c?-0x1:0x1;
if(_0x17948c||_0x44a23c)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x5d5cf4,_0x120c81);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x145177*_0x2981f1)%this['width']*_0x25dc25,Math['floor'](_0x145177*_0x2981f1/this['width'])*_0x22aa30*_0x25dc25,_0x162a33,_0x5514c5,ig['system']['getDrawPos'](_0x4ea083)*_0x5d5cf4-(_0x17948c?_0x162a33:0x0),ig['system']['getDrawPos'](_0x5cc39b)*_0x120c81-(_0x44a23c?_0x5514c5:0x0),_0x162a33,_0x5514c5);
(_0x17948c||_0x44a23c)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x42b536 in ig['Image']['cache'])ig['Image']['cache'][_0x42b536]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x3eef65){
this['_loadMetrics'](this['data']);
this['parent'](_0x3eef65);

},'widthForString':function(_0x2a37ff){
if(-0x1!==_0x2a37ff['indexOf']('\x0a')){
_0x2a37ff=_0x2a37ff['split']('\x0a');
for(var _0x297b92=0x0,_0x289f88=0x0;
_0x289f88<_0x2a37ff['length'];
_0x289f88++)_0x297b92=Math['max'](_0x297b92,this['_widthForLine'](_0x2a37ff[_0x289f88]));
return _0x297b92;

}return this['_widthForLine'](_0x2a37ff);

},'_widthForLine':function(_0x7d7c3b){
for(var _0x507fbe=0x0,_0x18307d=0x0;
_0x18307d<_0x7d7c3b['length'];
_0x18307d++)_0x507fbe+=this['widthMap'][_0x7d7c3b['charCodeAt'](_0x18307d)-this['firstChar']]+this['letterSpacing'];
return _0x507fbe;

},'heightForString':function(_0x4ac119){
return _0x4ac119['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x41f7d4,_0x1abb8d,_0x597712,_0x36c7bb){
'string'!=typeof _0x41f7d4&&(_0x41f7d4=_0x41f7d4['toString']());
if(-0x1!==_0x41f7d4['indexOf']('\x0a')){
_0x41f7d4=_0x41f7d4['split']('\x0a');
for(var _0x350acb=this['height']+this['lineSpacing'],_0xdbcea2=0x0;
_0xdbcea2<_0x41f7d4['length'];
_0xdbcea2++)this['draw'](_0x41f7d4[_0xdbcea2],_0x1abb8d,_0x597712+_0xdbcea2*_0x350acb,_0x36c7bb);

}else{
if(_0x36c7bb==ig['Font']['ALIGN']['RIGHT']||_0x36c7bb==ig['Font']['ALIGN']['CENTER'])_0xdbcea2=this['_widthForLine'](_0x41f7d4),_0x1abb8d-=_0x36c7bb==ig['Font']['ALIGN']['CENTER']?_0xdbcea2/0x2:_0xdbcea2;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0xdbcea2=0x0;
_0xdbcea2<_0x41f7d4['length'];
_0xdbcea2++)_0x36c7bb=_0x41f7d4['charCodeAt'](_0xdbcea2),_0x1abb8d+=this['_drawChar'](_0x36c7bb-this['firstChar'],_0x1abb8d,_0x597712);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x41f7d4['length'];

}
},'_drawChar':function(_0x531b70,_0x4a7067,_0x56fb13){
if(!this['loaded']||0x0>_0x531b70||_0x531b70>=this['indices']['length'])return 0x0;
var _0x5f5a40=ig['system']['scale'],_0x30c4f3=this['widthMap'][_0x531b70]*_0x5f5a40,_0xebe05f=(this['height']-0x2)*_0x5f5a40;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x531b70]*_0x5f5a40,0x0,_0x30c4f3,_0xebe05f,ig['system']['getDrawPos'](_0x4a7067),ig['system']['getDrawPos'](_0x56fb13),_0x30c4f3,_0xebe05f);
return this['widthMap'][_0x531b70]+this['letterSpacing'];

},'_loadMetrics':function(_0x422f7c){
this['height']=_0x422f7c['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x14133e=ig['getImagePixels'](_0x422f7c,0x0,_0x422f7c['height']-0x1,_0x422f7c['width'],0x1),_0x53f211=0x0,_0x440e7e=0x0,_0x1797fc=0x0;
_0x1797fc<_0x422f7c['width'];
_0x1797fc++){
var _0xf83c55=0x4*_0x1797fc+0x3;
0x7f<_0x14133e['data'][_0xf83c55]?_0x440e7e++:0x80>_0x14133e['data'][_0xf83c55]&&_0x440e7e&&(this['widthMap']['push'](_0x440e7e),this['indices']['push'](_0x1797fc-_0x440e7e),_0x53f211++,_0x440e7e=0x0);

}this['widthMap']['push'](_0x440e7e);
this['indices']['push'](_0x1797fc-_0x440e7e);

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
for(var _0x4a2051=new Audio(),_0x26c046=0x0;
_0x26c046<ig['Sound']['use']['length'];
_0x26c046++){
var _0x4a69e3=ig['Sound']['use'][_0x26c046];
if(_0x4a2051['canPlayType'](_0x4a69e3['mime'])){
this['format']=_0x4a69e3;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x50f80d,_0x4f668f,_0x2ca0fc){
var _0x1a7c99=ig['prefix']+_0x50f80d['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x50f80d]){
if(_0x4f668f&&this['clips'][_0x50f80d]['length']<ig['Sound']['channels'])for(_0x4f668f=this['clips'][_0x50f80d]['length'];
_0x4f668f<ig['Sound']['channels'];
_0x4f668f++){
var _0x9958a2=new Audio(_0x1a7c99);
_0x9958a2['load']();
this['clips'][_0x50f80d]['push'](_0x9958a2);

}return this['clips'][_0x50f80d][0x0];

}var _0xa25311=new Audio(_0x1a7c99);
_0x2ca0fc&&(_0xa25311['addEventListener']('canplaythrough',function _0x4a5ba9(_0x5726e4){
_0xa25311['removeEventListener']('canplaythrough',_0x4a5ba9,!0x1);
_0x2ca0fc(_0x50f80d,!0x0,_0x5726e4);

},!0x1),_0xa25311['addEventListener']('error',function(_0x13aa76){
_0x2ca0fc(_0x50f80d,!0x1,_0x13aa76);

},!0x1));
_0xa25311['preload']='auto';
_0xa25311['load']();
this['clips'][_0x50f80d]=[_0xa25311];
if(_0x4f668f)for(_0x4f668f=0x1;
_0x4f668f<ig['Sound']['channels'];
_0x4f668f++)_0x9958a2=new Audio(_0x1a7c99),_0x9958a2['load'](),this['clips'][_0x50f80d]['push'](_0x9958a2);
return _0xa25311;

},'get':function(_0x4a7f34){
_0x4a7f34=this['clips'][_0x4a7f34];
for(var _0x1128cf=0x0,_0x1f1ba0;
_0x1f1ba0=_0x4a7f34[_0x1128cf++];
)if(_0x1f1ba0['paused']||_0x1f1ba0['ended'])return _0x1f1ba0['ended']&&(_0x1f1ba0['currentTime']=0x0),_0x1f1ba0;
_0x4a7f34[0x0]['pause']();
_0x4a7f34[0x0]['currentTime']=0x0;
return _0x4a7f34[0x0];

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

},'add':function(_0x4c242f,_0x36fa0e){
if(ig['Sound']['enabled']){
var _0x55b554=ig['soundManager']['load'](_0x4c242f instanceof ig['Sound']?_0x4c242f['path']:_0x4c242f,!0x1);
_0x55b554['loop']=this['_loop'];
_0x55b554['volume']=this['_volume'];
_0x55b554['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x55b554);
_0x36fa0e&&(this['namedTracks'][_0x36fa0e]=_0x55b554);
this['currentTrack']||(this['currentTrack']=_0x55b554);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x2a9e36){
if(_0x2a9e36&&this['namedTracks'][_0x2a9e36])_0x2a9e36=this['namedTracks'][_0x2a9e36],_0x2a9e36!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x2a9e36);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x340dd2){
this['_loop']=_0x340dd2;
for(var _0x1b92c6 in this['tracks'])this['tracks'][_0x1b92c6]['loop']=_0x340dd2;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x19b897){
this['_volume']=_0x19b897['limit'](0x0,0x1);
for(var _0x30e6c0 in this['tracks'])this['tracks'][_0x30e6c0]['volume']=this['_volume'];

},'fadeOut':function(_0x3d8101){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x3d8101),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x5f4be8=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x5f4be8?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x5f4be8;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x5c58d1,_0x518174){
this['path']=_0x5c58d1;
this['multiChannel']=!0x1!==_0x518174;
this['load']();

},'load':function(_0x411825){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x411825):ig['addResource'](this):_0x411825&&_0x411825(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x3fb033,_0x2ae802){
this['gameClass']=_0x3fb033;
this['resources']=_0x2ae802;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0xefc909=0x0;
_0xefc909<this['resources']['length'];
_0xefc909++)this['_unloaded']['push'](this['resources'][_0xefc909]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0xde31f7=0x0;
_0xde31f7<this['resources']['length'];
_0xde31f7++)this['loadResource'](this['resources'][_0xde31f7]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x5c63ee){
_0x5c63ee['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x46cf47,_0x52620c){
if(_0x52620c)this['_unloaded']['erase'](_0x46cf47);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x46cf47;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x326347){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x326347||0x0;

},'set':function(_0x429679){
this['target']=_0x429679||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x1d67e1=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x1d67e1;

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
var _0x34727e=Date['now']();
ig['Timer']['time']+=Math['min']((_0x34727e-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x34727e;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x1d92b8,_0x3fb9a7,_0x236712,_0x388792,_0x33ea69){
this['fps']=_0x3fb9a7;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x1d92b8);
this['resize'](_0x236712,_0x388792,_0x33ea69);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x122743,_0xb31f74,_0x2d2c83){
this['width']=_0x122743;
this['height']=_0xb31f74;
this['scale']=_0x2d2c83||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x4b2b2d){
this['running']?this['newGameClass']=_0x4b2b2d:this['setGameNow'](_0x4b2b2d);

},'setGameNow':function(_0x465dcb){
ig['game']=new _0x465dcb();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x32a8e5){
if('function'==typeof _0x32a8e5['run'])this['delegate']=_0x32a8e5,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0x4f7225){
this['context']['fillStyle']=_0x4f7225;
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
'AUTHENTIC':function(_0x29032d){
return Math['round'](_0x29032d)*this['scale'];

},'SMOOTH':function(_0x49c820){
return Math['round'](_0x49c820*this['scale']);

},'SUBPIXEL':function(_0x275db1){
return _0x275db1*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x403727,_0x45a78c){
ig['setVendorAttribute'](_0x45a78c,'imageSmoothingEnabled',!0x1);
_0x403727['style']['imageRendering']='-moz-crisp-edges';
_0x403727['style']['imageRendering']='-o-crisp-edges';
_0x403727['style']['imageRendering']='-webkit-optimize-contrast';
_0x403727['style']['imageRendering']='crisp-edges';
_0x403727['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x1f36cf,_0x227cab){
ig['setVendorAttribute'](_0x227cab,'imageSmoothingEnabled',!0x0);
_0x1f36cf['style']['imageRendering']='';
_0x1f36cf['style']['msInterpolationMode']='';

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
var _0x51b7ac=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x51b7ac,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x51b7ac,!0x1);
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

},'mousewheel':function(_0x57b836){
var _0x3bf421=this['bindings'][0x0<(_0x57b836['wheelDelta']?_0x57b836['wheelDelta']:-0x1*_0x57b836['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x3bf421&&(this['actions'][_0x3bf421]=!0x0,this['presses'][_0x3bf421]=!0x0,this['delayedKeyup'][_0x3bf421]=!0x0,_0x57b836['stopPropagation'](),_0x57b836['preventDefault']());

},'mousemove':function(_0x5ef517){
var _0x4c876c=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x4c876c=ig['system']['scale']*(_0x4c876c/ ig['system']['realWidth']),_0x3b2887={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3b2887=ig['system']['canvas']['getBoundingClientRect']());
_0x5ef517=_0x5ef517['touches']?_0x5ef517['touches'][0x0]:_0x5ef517;
this['mouse']['x']=(_0x5ef517['clientX']-_0x3b2887['left'])/_0x4c876c;
this['mouse']['y']=(_0x5ef517['clientY']-_0x3b2887['top'])/_0x4c876c;

},'contextmenu':function(_0x558058){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x558058['stopPropagation'](),_0x558058['preventDefault']());

},'keydown':function(_0x22e209){
var _0x294223=_0x22e209['target']['tagName'];
if(!('INPUT'==_0x294223||'TEXTAREA'==_0x294223))if(_0x294223='keydown'==_0x22e209['type']?_0x22e209['keyCode']:0x2==_0x22e209['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x22e209['type']||'mousedown'==_0x22e209['type'])&&this['mousemove'](_0x22e209),_0x294223=this['bindings'][_0x294223])this['actions'][_0x294223]=!0x0,this['locks'][_0x294223]||(this['presses'][_0x294223]=!0x0,this['locks'][_0x294223]=!0x0),_0x22e209['stopPropagation'](),_0x22e209['preventDefault']();

},'keyup':function(_0x323372){
var _0x38b585=_0x323372['target']['tagName'];
if(!('INPUT'==_0x38b585||'TEXTAREA'==_0x38b585))if(_0x38b585=this['bindings']['keyup'==_0x323372['type']?_0x323372['keyCode']:0x2==_0x323372['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x38b585]=!0x0,_0x323372['stopPropagation'](),_0x323372['preventDefault']();

},'devicemotion':function(_0x1eeb8c){
this['accel']=_0x1eeb8c['accelerationIncludingGravity'];

},'bind':function(_0x2251e1,_0x50d2f5){
0x0>_0x2251e1?this['initMouse']():0x0<_0x2251e1&&this['initKeyboard']();
this['bindings'][_0x2251e1]=_0x50d2f5;

},'bindTouch':function(_0x2ec933,_0x3c45d4){
var _0x4972e7=ig['$'](_0x2ec933),_0x3f7d67=this;
_0x4972e7['addEventListener']('touchstart',function(_0xd81163){
_0x3f7d67['touchStart'](_0xd81163,_0x3c45d4);

},!0x1);
_0x4972e7['addEventListener']('touchend',function(_0xcab02f){
_0x3f7d67['touchEnd'](_0xcab02f,_0x3c45d4);

},!0x1);
_0x4972e7['addEventListener']('MSPointerDown',function(_0x27b1dc){
_0x3f7d67['touchStart'](_0x27b1dc,_0x3c45d4);

},!0x1);
_0x4972e7['addEventListener']('MSPointerUp',function(_0x539dc9){
_0x3f7d67['touchEnd'](_0x539dc9,_0x3c45d4);

},!0x1);

},'unbind':function(_0xdb5355){
this['delayedKeyup'][this['bindings'][_0xdb5355]]=!0x0;
this['bindings'][_0xdb5355]=null;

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

},'state':function(_0x4682e7){
return this['actions'][_0x4682e7];

},'pressed':function(_0x26286d){
return this['presses'][_0x26286d];

},'released':function(_0x3cdec7){
return!!this['delayedKeyup'][_0x3cdec7];

},'clearPressed':function(){
for(var _0x8d9994 in this['delayedKeyup'])this['actions'][_0x8d9994]=!0x1,this['locks'][_0x8d9994]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x403b48,_0x5202e2){
this['actions'][_0x5202e2]=!0x0;
this['presses'][_0x5202e2]=!0x0;
_0x403b48['stopPropagation']();
_0x403b48['preventDefault']();
return!0x1;

},'touchEnd':function(_0x19841a,_0x5a3f4c){
this['delayedKeyup'][_0x5a3f4c]=!0x0;
_0x19841a['stopPropagation']();
_0x19841a['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x33a182,_0x572f7f,_0xb2878d,_0x5bc6f7,_0x2604b5,_0x58fd1a,_0x39a054){
ig['system']=new ig['System'](_0x33a182,_0xb2878d,_0x5bc6f7,_0x2604b5,_0x58fd1a||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
new(_0x39a054||ig['Loader'])(_0x572f7f,ig['resources'])['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x467c6a,_0x6ae942,_0x234da5){
this['width']=_0x6ae942;
this['height']=_0x234da5;
this['image']=new ig['Image'](_0x467c6a);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x3b03b8,_0x3e8067,_0x4b298c,_0x5eb00a){
this['sheet']=_0x3b03b8;
this['pivot']={
'x':_0x3b03b8['width']/0x2,'y':_0x3b03b8['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x3e8067;
this['sequence']=_0x4b298c;
this['stop']=!!_0x5eb00a;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x3e77b0){
this['timer']['set'](this['frameTime']*-_0x3e77b0-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x3738ae=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x3738ae/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x3738ae%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x17d2d2,_0x454b62){
var _0x29219f=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x17d2d2>ig['system']['width']||_0x454b62>ig['system']['height']||(0x0>_0x17d2d2+_0x29219f||0x0>_0x454b62+_0x29219f)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x17d2d2,_0x454b62,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x17d2d2+this['pivot']['x']),ig['system']['getDrawPos'](_0x454b62+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'zIndex':0x0,'gravityFactor':0x0,'standing':!0x1,'bounciness':0x0,'minBounceVelocity':0x28,'anims':{

},'animSheet':null,'currentAnim':null,'health':0xa,'type':0x0,'checkAgainst':0x0,'collides':0x0,'_killed':!0x1,'slopeStanding':{
'min':0x2c['toRad'](),'max':0x88['toRad']()
},'init':function(_0x4d7235,_0x2743d1,_0x389477){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x4d7235;
this['pos']['y']=this['last']['y']=_0x2743d1;
ig['merge'](this,_0x389477);

},'reset':function(_0x53ef65,_0xd37544,_0x138cb3){
var _0x72b1c1=this['constructor']['prototype'];
this['pos']['x']=_0x53ef65;
this['pos']['y']=_0xd37544;
this['last']['x']=_0x53ef65;
this['last']['y']=_0xd37544;
this['vel']['x']=_0x72b1c1['vel']['x'];
this['vel']['y']=_0x72b1c1['vel']['y'];
this['accel']['x']=_0x72b1c1['accel']['x'];
this['accel']['y']=_0x72b1c1['accel']['y'];
this['health']=_0x72b1c1['health'];
this['_killed']=_0x72b1c1['_killed'];
this['standing']=_0x72b1c1['standing'];
this['type']=_0x72b1c1['type'];
this['checkAgainst']=_0x72b1c1['checkAgainst'];
this['collides']=_0x72b1c1['collides'];
ig['merge'](this,_0x138cb3);

},'addAnim':function(_0x9f01f1,_0x49af35,_0x531548,_0x4effc6){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x9f01f1+'\x20to.';
_0x49af35=new ig['Animation'](this['animSheet'],_0x49af35,_0x531548,_0x4effc6);
this['anims'][_0x9f01f1]=_0x49af35;
this['currentAnim']||(this['currentAnim']=_0x49af35);
return _0x49af35;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x16c3a7=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x16c3a7);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x42a7ed,_0x3ab49e,_0x5780a4,_0x4363b3){
return _0x3ab49e?(_0x42a7ed+_0x3ab49e*ig['system']['tick'])['limit'](-_0x4363b3,_0x4363b3):_0x5780a4?(_0x3ab49e=_0x5780a4*ig['system']['tick'],0x0<_0x42a7ed-_0x3ab49e?_0x42a7ed-_0x3ab49e:0x0>_0x42a7ed+_0x3ab49e?_0x42a7ed+_0x3ab49e:0x0):_0x42a7ed['limit'](-_0x4363b3,_0x4363b3);

},'handleMovementTrace':function(_0x5f5536){
this['standing']=!0x1;
_0x5f5536['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x5f5536['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x5f5536['collision']['slope']){
var _0x57999d=_0x5f5536['collision']['slope'];
if(0x0<this['bounciness']){
var _0x1abb18=this['vel']['x']*_0x57999d['nx']+this['vel']['y']*_0x57999d['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x57999d['nx']*_0x1abb18)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x57999d['ny']*_0x1abb18)*this['bounciness'];

}else _0x1abb18=(this['vel']['x']*_0x57999d['x']+this['vel']['y']*_0x57999d['y'])/(_0x57999d['x']*_0x57999d['x']+_0x57999d['y']*_0x57999d['y']),this['vel']['x']=_0x57999d['x']*_0x1abb18,this['vel']['y']=_0x57999d['y']*_0x1abb18,_0x57999d=Math['atan2'](_0x57999d['x'],_0x57999d['y']),_0x57999d>this['slopeStanding']['min']&&_0x57999d<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x5f5536['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x78be69){
this['health']-=_0x78be69;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x5463e4){
return!(this['pos']['x']>=_0x5463e4['pos']['x']+_0x5463e4['size']['x']||this['pos']['x']+this['size']['x']<=_0x5463e4['pos']['x']||this['pos']['y']>=_0x5463e4['pos']['y']+_0x5463e4['size']['y']||this['pos']['y']+this['size']['y']<=_0x5463e4['pos']['y']);

},'distanceTo':function(_0x335697){
var _0x10e86e=this['pos']['x']+this['size']['x']/0x2-(_0x335697['pos']['x']+_0x335697['size']['x']/0x2);
_0x335697=this['pos']['y']+this['size']['y']/0x2-(_0x335697['pos']['y']+_0x335697['size']['y']/0x2);
return Math['sqrt'](_0x10e86e*_0x10e86e+_0x335697*_0x335697);

},'angleTo':function(_0x3c5c58){
return Math['atan2'](_0x3c5c58['pos']['y']+_0x3c5c58['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x3c5c58['pos']['x']+_0x3c5c58['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3,'BLOCK':0x4,'BUBBLE':0x8,'FLYING_BUBBLE':0x10
};
ig['Entity']['checkPair']=function(_0x538354,_0x200568){
_0x538354['checkAgainst']&_0x200568['type']&&_0x538354['check'](_0x200568);
_0x200568['checkAgainst']&_0x538354['type']&&_0x200568['check'](_0x538354);
_0x538354['collides']&&_0x200568['collides']&&_0x538354['collides']+_0x200568['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x538354,_0x200568);

};
ig['Entity']['solveCollision']=function(_0x1c9078,_0x170070){
var _0x2d4511=null;
if(_0x1c9078['collides']==ig['Entity']['COLLIDES']['LITE']||_0x170070['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x2d4511=_0x1c9078;
else if(_0x170070['collides']==ig['Entity']['COLLIDES']['LITE']||_0x1c9078['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x2d4511=_0x170070;
_0x1c9078['last']['x']+_0x1c9078['size']['x']>_0x170070['last']['x']&&_0x1c9078['last']['x']<_0x170070['last']['x']+_0x170070['size']['x']?(_0x1c9078['last']['y']<_0x170070['last']['y']?ig['Entity']['seperateOnYAxis'](_0x1c9078,_0x170070,_0x2d4511):ig['Entity']['seperateOnYAxis'](_0x170070,_0x1c9078,_0x2d4511),_0x1c9078['collideWith'](_0x170070,'y'),_0x170070['collideWith'](_0x1c9078,'y')):_0x1c9078['last']['y']+_0x1c9078['size']['y']>_0x170070['last']['y']&&_0x1c9078['last']['y']<_0x170070['last']['y']+_0x170070['size']['y']&&(_0x1c9078['last']['x']<_0x170070['last']['x']?ig['Entity']['seperateOnXAxis'](_0x1c9078,_0x170070,_0x2d4511):ig['Entity']['seperateOnXAxis'](_0x170070,_0x1c9078,_0x2d4511),_0x1c9078['collideWith'](_0x170070,'x'),_0x170070['collideWith'](_0x1c9078,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x3877cc,_0x9afbab,_0x4e0d26){
var _0x399ad3=_0x3877cc['pos']['x']+_0x3877cc['size']['x']-_0x9afbab['pos']['x'];
_0x4e0d26?(_0x4e0d26['vel']['x']=-_0x4e0d26['vel']['x']*_0x4e0d26['bounciness']+(_0x3877cc===_0x4e0d26?_0x9afbab:_0x3877cc)['vel']['x'],_0x9afbab=ig['game']['collisionMap']['trace'](_0x4e0d26['pos']['x'],_0x4e0d26['pos']['y'],_0x4e0d26==_0x3877cc?-_0x399ad3:_0x399ad3,0x0,_0x4e0d26['size']['x'],_0x4e0d26['size']['y']),_0x4e0d26['pos']['x']=_0x9afbab['pos']['x']):(_0x4e0d26=(_0x3877cc['vel']['x']-_0x9afbab['vel']['x'])/0x2,_0x3877cc['vel']['x']=-_0x4e0d26,_0x9afbab['vel']['x']=_0x4e0d26,_0x4e0d26=ig['game']['collisionMap']['trace'](_0x3877cc['pos']['x'],_0x3877cc['pos']['y'],-_0x399ad3/0x2,0x0,_0x3877cc['size']['x'],_0x3877cc['size']['y']),_0x3877cc['pos']['x']=Math['floor'](_0x4e0d26['pos']['x']),_0x3877cc=ig['game']['collisionMap']['trace'](_0x9afbab['pos']['x'],_0x9afbab['pos']['y'],_0x399ad3/0x2,0x0,_0x9afbab['size']['x'],_0x9afbab['size']['y']),_0x9afbab['pos']['x']=Math['ceil'](_0x3877cc['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x4b6253,_0x39aa12,_0x2dd723){
var _0x49b7f2=_0x4b6253['pos']['y']+_0x4b6253['size']['y']-_0x39aa12['pos']['y'];
if(_0x2dd723){
_0x39aa12=_0x4b6253===_0x2dd723?_0x39aa12:_0x4b6253;
_0x2dd723['vel']['y']=-_0x2dd723['vel']['y']*_0x2dd723['bounciness']+_0x39aa12['vel']['y'];
var _0x5293cb=0x0;
_0x2dd723==_0x4b6253&&Math['abs'](_0x2dd723['vel']['y']-_0x39aa12['vel']['y'])<_0x2dd723['minBounceVelocity']&&(_0x2dd723['standing']=!0x0,_0x5293cb=_0x39aa12['vel']['x']*ig['system']['tick']);
_0x4b6253=ig['game']['collisionMap']['trace'](_0x2dd723['pos']['x'],_0x2dd723['pos']['y'],_0x5293cb,_0x2dd723==_0x4b6253?-_0x49b7f2:_0x49b7f2,_0x2dd723['size']['x'],_0x2dd723['size']['y']);
_0x2dd723['pos']['y']=_0x4b6253['pos']['y'];
_0x2dd723['pos']['x']=_0x4b6253['pos']['x'];

}else ig['game']['gravity']&&(_0x39aa12['standing']||0x0<_0x4b6253['vel']['y'])?(_0x2dd723=ig['game']['collisionMap']['trace'](_0x4b6253['pos']['x'],_0x4b6253['pos']['y'],0x0,-(_0x4b6253['pos']['y']+_0x4b6253['size']['y']-_0x39aa12['pos']['y']),_0x4b6253['size']['x'],_0x4b6253['size']['y']),_0x4b6253['pos']['y']=_0x2dd723['pos']['y'],0x0<_0x4b6253['bounciness']&&_0x4b6253['vel']['y']>_0x4b6253['minBounceVelocity']?_0x4b6253['vel']['y']*=-_0x4b6253['bounciness']:(_0x4b6253['standing']=!0x0,_0x4b6253['vel']['y']=0x0)):(_0x2dd723=(_0x4b6253['vel']['y']-_0x39aa12['vel']['y'])/0x2,_0x4b6253['vel']['y']=-_0x2dd723,_0x39aa12['vel']['y']=_0x2dd723,_0x5293cb=_0x39aa12['vel']['x']*ig['system']['tick'],_0x2dd723=ig['game']['collisionMap']['trace'](_0x4b6253['pos']['x'],_0x4b6253['pos']['y'],_0x5293cb,-_0x49b7f2/0x2,_0x4b6253['size']['x'],_0x4b6253['size']['y']),_0x4b6253['pos']['y']=_0x2dd723['pos']['y'],_0x4b6253=ig['game']['collisionMap']['trace'](_0x39aa12['pos']['x'],_0x39aa12['pos']['y'],0x0,_0x49b7f2/0x2,_0x39aa12['size']['x'],_0x39aa12['size']['y']),_0x39aa12['pos']['y']=_0x4b6253['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x1657e9,_0x36378a){
this['tilesize']=_0x1657e9;
this['data']=_0x36378a;
this['height']=_0x36378a['length'];
this['width']=_0x36378a[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x4b6045,_0x2ad919){
var _0x4af7bc=Math['floor'](_0x4b6045/this['tilesize']),_0x52a537=Math['floor'](_0x2ad919/this['tilesize']);
return 0x0<=_0x4af7bc&&_0x4af7bc<this['width']&&0x0<=_0x52a537&&_0x52a537<this['height']?this['data'][_0x52a537][_0x4af7bc]:0x0;

},'setTile':function(_0x3a689e,_0x3cb45b,_0x9b8131){
_0x3a689e=Math['floor'](_0x3a689e/this['tilesize']);
_0x3cb45b=Math['floor'](_0x3cb45b/this['tilesize']);
0x0<=_0x3a689e&&_0x3a689e<this['width']&&0x0<=_0x3cb45b&&_0x3cb45b<this['height']&&(this['data'][_0x3cb45b][_0x3a689e]=_0x9b8131);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x45ac69,_0x40c46f,_0x1b2614){
this['parent'](_0x45ac69,_0x40c46f);
this['tiledef']=_0x1b2614||ig['CollisionMap']['defaultTileDef'];
for(var _0x257fd7 in this['tiledef'])_0x257fd7|0x0>this['lastSlope']&&(this['lastSlope']=_0x257fd7|0x0);

},'trace':function(_0x192bb1,_0x51518a,_0x169e33,_0x2f18d6,_0x5c1abd,_0x377d78){
var _0x106a15={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x192bb1,'y':_0x51518a
},'tile':{
'x':0x0,'y':0x0
}
},_0x467ab9=Math['ceil'](Math['max'](Math['abs'](_0x169e33),Math['abs'](_0x2f18d6))/this['tilesize']);
if(0x1<_0x467ab9)for(var _0x37ac54=_0x169e33/_0x467ab9,_0x22dd88=_0x2f18d6/_0x467ab9,_0x14917b=0x0;
_0x14917b<_0x467ab9&&(_0x37ac54||_0x22dd88)&&!(this['_traceStep'](_0x106a15,_0x192bb1,_0x51518a,_0x37ac54,_0x22dd88,_0x5c1abd,_0x377d78,_0x169e33,_0x2f18d6,_0x14917b),_0x192bb1=_0x106a15['pos']['x'],_0x51518a=_0x106a15['pos']['y'],_0x106a15['collision']['x']&&(_0x169e33=_0x37ac54=0x0),_0x106a15['collision']['y']&&(_0x2f18d6=_0x22dd88=0x0),_0x106a15['collision']['slope']);
_0x14917b++);
else this['_traceStep'](_0x106a15,_0x192bb1,_0x51518a,_0x169e33,_0x2f18d6,_0x5c1abd,_0x377d78,_0x169e33,_0x2f18d6,0x0);
return _0x106a15;

},'_traceStep':function(_0x17f7cc,_0x20e828,_0x175cc2,_0x42f3a4,_0x21240c,_0x286ada,_0x2e1e40,_0x54a9e2,_0x5584a4,_0x4f9210){
_0x17f7cc['pos']['x']+=_0x42f3a4;
_0x17f7cc['pos']['y']+=_0x21240c;
var _0xe41728=0x0;
if(_0x42f3a4){
var _0x5b733d=0x0<_0x42f3a4?_0x286ada:0x0,_0x314c2e=0x0>_0x42f3a4?this['tilesize']:0x0,_0xe41728=Math['max'](Math['floor'](_0x175cc2/this['tilesize']),0x0),_0x280030=Math['min'](Math['ceil']((_0x175cc2+_0x2e1e40)/this['tilesize']),this['height']);
_0x42f3a4=Math['floor']((_0x17f7cc['pos']['x']+_0x5b733d)/this['tilesize']);
var _0x288ead=Math['floor']((_0x20e828+_0x5b733d)/this['tilesize']);
if(0x0<_0x4f9210||_0x42f3a4==_0x288ead||0x0>_0x288ead||_0x288ead>=this['width'])_0x288ead=-0x1;
if(0x0<=_0x42f3a4&&_0x42f3a4<this['width'])for(var _0x48a422=_0xe41728;
_0x48a422<_0x280030&&!(-0x1!=_0x288ead&&(_0xe41728=this['data'][_0x48a422][_0x288ead],0x1<_0xe41728&&_0xe41728<=this['lastSlope']&&this['_checkTileDef'](_0x17f7cc,_0xe41728,_0x20e828,_0x175cc2,_0x54a9e2,_0x5584a4,_0x286ada,_0x2e1e40,_0x288ead,_0x48a422)));
_0x48a422++)if(_0xe41728=this['data'][_0x48a422][_0x42f3a4],0x1==_0xe41728||_0xe41728>this['lastSlope']||0x1<_0xe41728&&this['_checkTileDef'](_0x17f7cc,_0xe41728,_0x20e828,_0x175cc2,_0x54a9e2,_0x5584a4,_0x286ada,_0x2e1e40,_0x42f3a4,_0x48a422)){
if(0x1<_0xe41728&&_0xe41728<=this['lastSlope']&&_0x17f7cc['collision']['slope'])break;
_0x17f7cc['collision']['x']=!0x0;
_0x17f7cc['tile']['x']=_0xe41728;
_0x20e828=_0x17f7cc['pos']['x']=_0x42f3a4*this['tilesize']-_0x5b733d+_0x314c2e;
_0x54a9e2=0x0;
break;

}
}if(_0x21240c){
_0x5b733d=0x0<_0x21240c?_0x2e1e40:0x0;
_0x21240c=0x0>_0x21240c?this['tilesize']:0x0;
_0xe41728=Math['max'](Math['floor'](_0x17f7cc['pos']['x']/this['tilesize']),0x0);
_0x314c2e=Math['min'](Math['ceil']((_0x17f7cc['pos']['x']+_0x286ada)/this['tilesize']),this['width']);
_0x48a422=Math['floor']((_0x17f7cc['pos']['y']+_0x5b733d)/this['tilesize']);
_0x280030=Math['floor']((_0x175cc2+_0x5b733d)/this['tilesize']);
if(0x0<_0x4f9210||_0x48a422==_0x280030||0x0>_0x280030||_0x280030>=this['height'])_0x280030=-0x1;
if(0x0<=_0x48a422&&_0x48a422<this['height'])for(_0x42f3a4=_0xe41728;
_0x42f3a4<_0x314c2e&&!(-0x1!=_0x280030&&(_0xe41728=this['data'][_0x280030][_0x42f3a4],0x1<_0xe41728&&_0xe41728<=this['lastSlope']&&this['_checkTileDef'](_0x17f7cc,_0xe41728,_0x20e828,_0x175cc2,_0x54a9e2,_0x5584a4,_0x286ada,_0x2e1e40,_0x42f3a4,_0x280030)));
_0x42f3a4++)if(_0xe41728=this['data'][_0x48a422][_0x42f3a4],0x1==_0xe41728||_0xe41728>this['lastSlope']||0x1<_0xe41728&&this['_checkTileDef'](_0x17f7cc,_0xe41728,_0x20e828,_0x175cc2,_0x54a9e2,_0x5584a4,_0x286ada,_0x2e1e40,_0x42f3a4,_0x48a422)){
if(0x1<_0xe41728&&_0xe41728<=this['lastSlope']&&_0x17f7cc['collision']['slope'])break;
_0x17f7cc['collision']['y']=!0x0;
_0x17f7cc['tile']['y']=_0xe41728;
_0x17f7cc['pos']['y']=_0x48a422*this['tilesize']-_0x5b733d+_0x21240c;
break;

}
}
},'_checkTileDef':function(_0x2170ce,_0x1935ef,_0x42bbc3,_0xffd6c5,_0xd69fc0,_0x3b8c51,_0x16c0cd,_0x15f28c,_0xcf7fef,_0x3b7e7d){
var _0x299715=this['tiledef'][_0x1935ef];
if(!_0x299715)return!0x1;
_0x1935ef=(_0x299715[0x2]-_0x299715[0x0])*this['tilesize'];
var _0x18935b=(_0x299715[0x3]-_0x299715[0x1])*this['tilesize'],_0x56276a=_0x299715[0x4];
_0x16c0cd=_0x42bbc3+_0xd69fc0+(0x0>_0x18935b?_0x16c0cd:0x0)-(_0xcf7fef+_0x299715[0x0])*this['tilesize'];
_0x15f28c=_0xffd6c5+_0x3b8c51+(0x0<_0x1935ef?_0x15f28c:0x0)-(_0x3b7e7d+_0x299715[0x1])*this['tilesize'];
if(0x0<_0x1935ef*_0x15f28c-_0x18935b*_0x16c0cd){
if(0x0>_0xd69fc0*-_0x18935b+_0x3b8c51*_0x1935ef)return _0x56276a;
_0xcf7fef=Math['sqrt'](_0x1935ef*_0x1935ef+_0x18935b*_0x18935b);
_0x3b7e7d=_0x18935b/_0xcf7fef;
_0xcf7fef=-_0x1935ef/_0xcf7fef;
var _0x1abc49=_0x16c0cd*_0x3b7e7d+_0x15f28c*_0xcf7fef,_0x299715=_0x3b7e7d*_0x1abc49,_0x1abc49=_0xcf7fef*_0x1abc49;
if(_0x299715*_0x299715+_0x1abc49*_0x1abc49>=_0xd69fc0*_0xd69fc0+_0x3b8c51*_0x3b8c51)return _0x56276a||0.5>_0x1935ef*(_0x15f28c-_0x3b8c51)-_0x18935b*(_0x16c0cd-_0xd69fc0);
_0x2170ce['pos']['x']=_0x42bbc3+_0xd69fc0-_0x299715;
_0x2170ce['pos']['y']=_0xffd6c5+_0x3b8c51-_0x1abc49;
_0x2170ce['collision']['slope']={
'x':_0x1935ef,'y':_0x18935b,'nx':_0x3b7e7d,'ny':_0xcf7fef
};
return!0x0;

}return!0x1;

}
});
var _0x12ecd2=0x1/0x3,_0x50c1b6=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x50c1b6,!0x0],6:[0x0,_0x50c1b6,0x1,_0x12ecd2,!0x0],7:[0x0,_0x12ecd2,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x50c1b6,0x1,0x1,0x0,!0x0],43:[_0x12ecd2,0x1,_0x50c1b6,0x0,!0x0],54:[0x0,0x1,_0x12ecd2,0x0,!0x0],27:[0x0,0x0,0x1,_0x12ecd2,!0x0],28:[0x0,_0x12ecd2,0x1,_0x50c1b6,!0x0],29:[0x0,_0x50c1b6,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x12ecd2,0x1,!0x0],44:[_0x12ecd2,0x0,_0x50c1b6,0x1,!0x0],55:[_0x50c1b6,0x0,0x1,0x1,!0x0],16:[0x1,_0x12ecd2,0x0,0x0,!0x0],17:[0x1,_0x50c1b6,0x0,_0x12ecd2,!0x0],18:[0x1,0x1,0x0,_0x50c1b6,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x12ecd2,0x1,0x0,0x0,!0x0],41:[_0x50c1b6,0x1,_0x12ecd2,0x0,!0x0],52:[0x1,0x1,_0x50c1b6,0x0,!0x0],38:[0x1,_0x50c1b6,0x0,0x1,!0x0],39:[0x1,_0x12ecd2,0x0,_0x50c1b6,!0x0],40:[0x1,0x0,0x0,_0x12ecd2,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x50c1b6,0x1,!0x0],42:[_0x50c1b6,0x0,_0x12ecd2,0x1,!0x0],53:[_0x12ecd2,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x361aa8,_0x444ff2,_0x2927d1,_0x25ae2c){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x361aa8+_0x2927d1,'y':_0x444ff2+_0x25ae2c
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

},'init':function(_0x8364ad,_0x423fd4,_0x2eb0e5){
this['parent'](_0x8364ad,_0x423fd4);
this['setTileset'](_0x2eb0e5);

},'setTileset':function(_0x2caf61){
this['tilesetName']=_0x2caf61 instanceof ig['Image']?_0x2caf61['path']:_0x2caf61;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x3191fa,_0x4e5f34){
this['scroll']['x']=_0x3191fa/this['distance'];
this['scroll']['y']=_0x4e5f34/this['distance'];

},'preRenderMapToChunks':function(){
var _0x2d3efd=this['width']*this['tilesize']*ig['system']['scale'],_0x15ec4b=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x2d3efd,_0x15ec4b),this['chunkSize']);
var _0x409414=Math['ceil'](_0x2d3efd/this['chunkSize']),_0x4b7ae9=Math['ceil'](_0x15ec4b/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x4f18c1=0x0;
_0x4f18c1<_0x4b7ae9;
_0x4f18c1++){
this['preRenderedChunks'][_0x4f18c1]=[];
for(var _0x45c623=0x0;
_0x45c623<_0x409414;
_0x45c623++)this['preRenderedChunks'][_0x4f18c1][_0x45c623]=this['preRenderChunk'](_0x45c623,_0x4f18c1,_0x45c623==_0x409414-0x1?_0x2d3efd-_0x45c623*this['chunkSize']:this['chunkSize'],_0x4f18c1==_0x4b7ae9-0x1?_0x15ec4b-_0x4f18c1*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x57de4b,_0x2fae36,_0x1328fa,_0x28d6ee){
var _0x2f5163=_0x1328fa/this['tilesize']/ ig['system']['scale']+0x1,_0x5ba6cb=_0x28d6ee/this['tilesize']/ ig['system']['scale']+0x1,_0x29f3d1=_0x57de4b*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x3dffeb=_0x2fae36*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x57de4b=Math['floor'](_0x57de4b*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x2fae36=Math['floor'](_0x2fae36*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x53aa42=ig['$new']('canvas');
_0x53aa42['width']=_0x1328fa;
_0x53aa42['height']=_0x28d6ee;
_0x53aa42['retinaResolutionEnabled']=!0x1;
_0x28d6ee=_0x53aa42['getContext']('2d');
ig['System']['scaleMode'](_0x53aa42,_0x28d6ee);
_0x1328fa=ig['system']['context'];
ig['system']['context']=_0x28d6ee;
for(_0x28d6ee=0x0;
_0x28d6ee<_0x2f5163;
_0x28d6ee++)for(var _0x50b348=0x0;
_0x50b348<_0x5ba6cb;
_0x50b348++)if(_0x28d6ee+_0x57de4b<this['width']&&_0x50b348+_0x2fae36<this['height']){
var _0x57ec27=this['data'][_0x50b348+_0x2fae36][_0x28d6ee+_0x57de4b];
_0x57ec27&&this['tiles']['drawTile'](_0x28d6ee*this['tilesize']-_0x29f3d1,_0x50b348*this['tilesize']-_0x3dffeb,_0x57ec27-0x1,this['tilesize']);

}ig['system']['context']=_0x1328fa;
return _0x53aa42;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x31e0a7=ig['system']['getDrawPos'](this['scroll']['x']),_0x1469e0=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x33f586=this['width']*this['tilesize']*ig['system']['scale'],_0x31e0a7=(_0x31e0a7%_0x33f586+_0x33f586)%_0x33f586,_0x33f586=this['height']*this['tilesize']*ig['system']['scale'],_0x1469e0=(_0x1469e0%_0x33f586+_0x33f586)%_0x33f586;
var _0x33f586=Math['max'](Math['floor'](_0x31e0a7/this['chunkSize']),0x0),_0x26e11a=Math['max'](Math['floor'](_0x1469e0/this['chunkSize']),0x0),_0x3ecaf9=Math['ceil']((_0x31e0a7+ig['system']['realWidth'])/this['chunkSize']),_0x5ef4b8=Math['ceil']((_0x1469e0+ig['system']['realHeight'])/this['chunkSize']),_0x11b48f=this['preRenderedChunks'][0x0]['length'],_0x4299a9=this['preRenderedChunks']['length'];
this['repeat']||(_0x3ecaf9=Math['min'](_0x3ecaf9,_0x11b48f),_0x5ef4b8=Math['min'](_0x5ef4b8,_0x4299a9));
for(var _0xf77983=0x0;
_0x26e11a<_0x5ef4b8;
_0x26e11a++){
for(var _0x4ec089=0x0,_0x1dbfb2=_0x33f586;
_0x1dbfb2<_0x3ecaf9;
_0x1dbfb2++){
var _0x587e78=this['preRenderedChunks'][_0x26e11a%_0x4299a9][_0x1dbfb2%_0x11b48f],_0x5d2f8a=-_0x31e0a7+_0x1dbfb2*this['chunkSize']-_0x4ec089,_0x45116f=-_0x1469e0+_0x26e11a*this['chunkSize']-_0xf77983;
ig['system']['context']['drawImage'](_0x587e78,_0x5d2f8a,_0x45116f);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x5d2f8a,_0x45116f,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x587e78['width']<this['chunkSize']&&_0x5d2f8a+_0x587e78['width']<ig['system']['realWidth']&&(_0x4ec089+=this['chunkSize']-_0x587e78['width'],_0x3ecaf9++);

}this['repeat']&&_0x587e78['height']<this['chunkSize']&&_0x45116f+_0x587e78['height']<ig['system']['realHeight']&&(_0xf77983+=this['chunkSize']-_0x587e78['height'],_0x5ef4b8++);

}
},'drawTiled':function(){
for(var _0x58452c=0x0,_0x57e4b0=null,_0x31d4a9=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x297d67=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x43f1cc=this['scroll']['x']%this['tilesize'],_0x231e91=this['scroll']['y']%this['tilesize'],_0x123c38=-_0x43f1cc-this['tilesize'],_0x43f1cc=ig['system']['width']+this['tilesize']-_0x43f1cc,_0x5a46b2=ig['system']['height']+this['tilesize']-_0x231e91,_0x3da37b=-0x1,_0x231e91=-_0x231e91-this['tilesize'];
_0x231e91<_0x5a46b2;
_0x3da37b++,_0x231e91+=this['tilesize']){
var _0x3a60f0=_0x3da37b+_0x297d67;
if(_0x3a60f0>=this['height']||0x0>_0x3a60f0){
if(!this['repeat'])continue;
_0x3a60f0=(_0x3a60f0%this['height']+this['height'])%this['height'];

}for(var _0x1244e9=-0x1,_0x46cac8=_0x123c38;
_0x46cac8<_0x43f1cc;
_0x1244e9++,_0x46cac8+=this['tilesize']){
_0x58452c=_0x1244e9+_0x31d4a9;
if(_0x58452c>=this['width']||0x0>_0x58452c){
if(!this['repeat'])continue;
_0x58452c=(_0x58452c%this['width']+this['width'])%this['width'];

}if(_0x58452c=this['data'][_0x3a60f0][_0x58452c])(_0x57e4b0=this['anims'][_0x58452c-0x1])?_0x57e4b0['draw'](_0x46cac8,_0x231e91):this['tiles']['drawTile'](_0x46cac8,_0x231e91,_0x58452c-0x1,this['tilesize']);

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('impact.game')['requires']('impact.impact','impact.entity','impact.collision-map','impact.background-map')['defines'](function(){
ig['Game']=ig['Class']['extend']({
'clearColor':'#000000','gravity':0x64,'screen':{
'x':0x0,'y':0x0
},'_rscreen':{
'x':0x0,'y':0x0
},'entities':[],'namedEntities':{

},'collisionMap':ig['CollisionMap']['staticNoCollision'],'backgroundMaps':[],'backgroundAnims':{

},'autoSort':!0x1,'sortBy':null,'cellSize':0x40,'_deferredKill':[],'_levelToLoad':null,'_doSortEntities':!0x1,'staticInstantiate':function(){
this['sortBy']=this['sortBy']||ig['Game']['SORT']['Z_INDEX'];
ig['game']=this;
return null;

},'loadLevel':function(_0x1394e2){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x2a51c2=0x0;
_0x2a51c2<_0x1394e2['entities']['length'];
_0x2a51c2++){
var _0x508a37=_0x1394e2['entities'][_0x2a51c2];
this['spawnEntity'](_0x508a37['type'],_0x508a37['x'],_0x508a37['y'],_0x508a37['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x2a51c2=0x0;
_0x2a51c2<_0x1394e2['layer']['length'];
_0x2a51c2++)if(_0x508a37=_0x1394e2['layer'][_0x2a51c2],'collision'==_0x508a37['name'])this['collisionMap']=new ig['CollisionMap'](_0x508a37['tilesize'],_0x508a37['data']);
else{
var _0x4b9440=new ig['BackgroundMap'](_0x508a37['tilesize'],_0x508a37['data'],_0x508a37['tilesetName']);
_0x4b9440['anims']=this['backgroundAnims'][_0x508a37['tilesetName']]||{

};
_0x4b9440['repeat']=_0x508a37['repeat'];
_0x4b9440['distance']=_0x508a37['distance'];
_0x4b9440['foreground']=!!_0x508a37['foreground'];
_0x4b9440['preRender']=!!_0x508a37['preRender'];
_0x4b9440['name']=_0x508a37['name'];
this['backgroundMaps']['push'](_0x4b9440);

}for(_0x2a51c2=0x0;
_0x2a51c2<this['entities']['length'];
_0x2a51c2++)this['entities'][_0x2a51c2]['ready']();

},'loadLevelDeferred':function(_0x10a725){
this['_levelToLoad']=_0x10a725;

},'getMapByName':function(_0x347535){
if('collision'==_0x347535)return this['collisionMap'];
for(var _0x2db18f=0x0;
_0x2db18f<this['backgroundMaps']['length'];
_0x2db18f++)if(this['backgroundMaps'][_0x2db18f]['name']==_0x347535)return this['backgroundMaps'][_0x2db18f];
return null;

},'getEntityByName':function(_0xb549de){
return this['namedEntities'][_0xb549de];

},'getEntitiesByType':function(_0xdb063f){
_0xdb063f='string'===typeof _0xdb063f?ig['global'][_0xdb063f]:_0xdb063f;
for(var _0x55cf7f=[],_0x4c246b=0x0;
_0x4c246b<this['entities']['length'];
_0x4c246b++){
var _0x2161e=this['entities'][_0x4c246b];
_0x2161e instanceof _0xdb063f&&!_0x2161e['_killed']&&_0x55cf7f['push'](_0x2161e);

}return _0x55cf7f;

},'spawnEntity':function(_0x16b6f9,_0x7100a6,_0x1433f9,_0x35205f){
var _0x23b48b='string'===typeof _0x16b6f9?ig['global'][_0x16b6f9]:_0x16b6f9;
if(!_0x23b48b)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x16b6f9;
_0x16b6f9=new _0x23b48b(_0x7100a6,_0x1433f9,_0x35205f||{

});
this['entities']['push'](_0x16b6f9);
_0x16b6f9['name']&&(this['namedEntities'][_0x16b6f9['name']]=_0x16b6f9);
return _0x16b6f9;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x1a4d79){
_0x1a4d79['name']&&delete this['namedEntities'][_0x1a4d79['name']];
_0x1a4d79['_killed']=!0x0;
_0x1a4d79['type']=ig['Entity']['TYPE']['NONE'];
_0x1a4d79['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x1a4d79['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x1a4d79);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x462feb=0x0;
_0x462feb<this['_deferredKill']['length'];
_0x462feb++)this['_deferredKill'][_0x462feb]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x462feb]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x35075c in this['backgroundAnims']){
var _0x462feb=this['backgroundAnims'][_0x35075c],_0x1e684f;
for(_0x1e684f in _0x462feb)_0x462feb[_0x1e684f]['update']();

}
},'updateEntities':function(){
for(var _0x1a0836=0x0;
_0x1a0836<this['entities']['length'];
_0x1a0836++){
var _0x40177a=this['entities'][_0x1a0836];
_0x40177a['_killed']||_0x40177a['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x4bdda5;
for(_0x4bdda5=0x0;
_0x4bdda5<this['backgroundMaps']['length'];
_0x4bdda5++){
var _0x44bb37=this['backgroundMaps'][_0x4bdda5];
if(_0x44bb37['foreground'])break;
_0x44bb37['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x44bb37['draw']();

}this['drawEntities']();
for(_0x4bdda5;
_0x4bdda5<this['backgroundMaps']['length'];
_0x4bdda5++)_0x44bb37=this['backgroundMaps'][_0x4bdda5],_0x44bb37['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x44bb37['draw']();

},'drawEntities':function(){
for(var _0x257e6a=0x0;
_0x257e6a<this['entities']['length'];
_0x257e6a++)this['entities'][_0x257e6a]['draw']();

},'checkEntities':function(){
for(var _0x25c707={

},_0x14c482=0x0;
_0x14c482<this['entities']['length'];
_0x14c482++){
var _0x27c253=this['entities'][_0x14c482];
if(!(_0x27c253['type']==ig['Entity']['TYPE']['NONE']&&_0x27c253['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x27c253['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x540dbc={

},_0x28880f=Math['floor'](_0x27c253['pos']['y']/this['cellSize']),_0x501239=Math['floor']((_0x27c253['pos']['x']+_0x27c253['size']['x'])/this['cellSize'])+0x1,_0x1dce60=Math['floor']((_0x27c253['pos']['y']+_0x27c253['size']['y'])/this['cellSize'])+0x1,_0x345c27=Math['floor'](_0x27c253['pos']['x']/this['cellSize']);
_0x345c27<_0x501239;
_0x345c27++)for(var _0x1bbab2=_0x28880f;
_0x1bbab2<_0x1dce60;
_0x1bbab2++)if(_0x25c707[_0x345c27])if(_0x25c707[_0x345c27][_0x1bbab2]){
for(var _0x381145=_0x25c707[_0x345c27][_0x1bbab2],_0x5a4cca=0x0;
_0x5a4cca<_0x381145['length'];
_0x5a4cca++)_0x27c253['touches'](_0x381145[_0x5a4cca])&&!_0x540dbc[_0x381145[_0x5a4cca]['id']]&&(_0x540dbc[_0x381145[_0x5a4cca]['id']]=!0x0,ig['Entity']['checkPair'](_0x27c253,_0x381145[_0x5a4cca]));
_0x381145['push'](_0x27c253);

}else _0x25c707[_0x345c27][_0x1bbab2]=[_0x27c253];
else _0x25c707[_0x345c27]={

},_0x25c707[_0x345c27][_0x1bbab2]=[_0x27c253];

}
},'disableItemUnderZIndex':function(_0x302116){
for(var _0x4c3b68=0x0;
_0x4c3b68<this['entities']['length'];
_0x4c3b68++){
var _0x3aab7d=this['entities'][_0x4c3b68];
_0x3aab7d['zIndex']<_0x302116&&'function'==typeof _0x3aab7d['disable']&&(_0x3aab7d['disable'](),dlog('disabled:\x20',_0x3aab7d['id']));

}
},'enableItemUnderZIndex':function(_0x4e9180){
for(var _0x3606af=0x0;
_0x3606af<this['entities']['length'];
_0x3606af++){
var _0x20ef68=this['entities'][_0x3606af];
_0x20ef68['zIndex']<_0x4e9180&&'function'==typeof _0x20ef68['enable']&&(_0x20ef68['enable'](),dlog('enable:\x20',_0x20ef68['id']));

}
},'checkEntityType':function(_0x59e1ff,_0x362f06){
var _0x2d92de='string'===typeof _0x362f06?ig['global'][_0x362f06]:_0x362f06;
return _0x59e1ff&&_0x59e1ff instanceof _0x2d92de&&!_0x59e1ff['_killed']?!0x0:!0x1;

}
});
ig['DIRECTION']={
'LEFT':0x4,'RIGHT':0x8,'TOP':0x10,'BOT':0x20,'CENTER':0x40
};
ig['Game']['SORT']={
'Z_INDEX':function(_0x5dfa53,_0x25c608){
return _0x5dfa53['zIndex']-_0x25c608['zIndex'];

},'POS_X':function(_0x20cce2,_0x2f0e11){
return _0x20cce2['pos']['x']+_0x20cce2['size']['x']-(_0x2f0e11['pos']['x']+_0x2f0e11['size']['x']);

},'POS_Y':function(_0x1b637d,_0x1d4e64){
return _0x1b637d['pos']['y']+_0x1b637d['size']['y']-(_0x1d4e64['pos']['y']+_0x1d4e64['size']['y']);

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
'CRISP':function(_0x2198d4,_0x1a9841){
_0x1a9841['imageSmoothingEnabled']=_0x1a9841['msImageSmoothingEnabled']=_0x1a9841['mozImageSmoothingEnabled']=_0x1a9841['oImageSmoothingEnabled']=!0x1;
_0x2198d4['style']['imageRendering']='-moz-crisp-edges';
_0x2198d4['style']['imageRendering']='-o-crisp-edges';
_0x2198d4['style']['imageRendering']='-webkit-optimize-contrast';
_0x2198d4['style']['imageRendering']='crisp-edges';
_0x2198d4['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x2c3f04,_0x444d8b){
_0x444d8b['imageSmoothingEnabled']=_0x444d8b['msImageSmoothingEnabled']=_0x444d8b['mozImageSmoothingEnabled']=_0x444d8b['oImageSmoothingEnabled']=!0x0;
_0x2c3f04['style']['imageRendering']='';
_0x2c3f04['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x39871b=!0x1;
try{
_0x39871b=window['self']!==window['top'],!0x1===_0x39871b&&(_0x39871b=0x0<window['frames']['length']);

}catch(_0x2bddb8){
_0x39871b=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x308eda){
var _0x5571e5=_0x308eda['target']['tagName'];
if(!('INPUT'==_0x5571e5||'TEXTAREA'==_0x5571e5))if(_0x5571e5='keydown'==_0x308eda['type']?_0x308eda['keyCode']:0x2==_0x308eda['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x39871b&&0x0>_0x5571e5&&window['focus'](),('touchstart'==_0x308eda['type']||'mousedown'==_0x308eda['type'])&&this['mousemove'](_0x308eda),_0x5571e5=this['bindings'][_0x5571e5])this['actions'][_0x5571e5]=!0x0,this['locks'][_0x5571e5]||(this['presses'][_0x5571e5]=!0x0,this['locks'][_0x5571e5]=!0x0),_0x308eda['stopPropagation'](),_0x308eda['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x1eb232){
var _0x4676d4=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x3f1e74={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3f1e74=ig['system']['canvas']['getBoundingClientRect']());
_0x1eb232=_0x1eb232['touches']?_0x1eb232['touches'][0x0]:_0x1eb232;
this['mouse']['x']=(_0x1eb232['clientX']-_0x3f1e74['left'])/_0x4676d4;
this['mouse']['y']=(_0x1eb232['clientY']-_0x3f1e74['top'])/_0x4676d4;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3bf6a4){

}
},'keyup':function(_0x51e792){
var _0x42a1f9=_0x51e792['target']['tagName'];
if(!('INPUT'==_0x42a1f9||'TEXTAREA'==_0x42a1f9))if(_0x42a1f9=this['bindings']['keyup'==_0x51e792['type']?_0x51e792['keyCode']:0x2==_0x51e792['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x42a1f9]=!0x0;
_0x51e792['stopPropagation']();
_0x51e792['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x12adfa){

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.ducle-plugins')['requires']('impact.entity')['defines'](function(){
ENTITY_ANCHOR={
'TOP_LEFT':0x0,'TOP':0x1,'TOP_RIGHT':0x2,'LEFT':0x3,'CENTER':0x4,'RIGHT':0x5,'BOTTOM_LEFT':0x6,'BOTTOM':0x7,'BOTTOM_RIGHT':0x8
};
ig['Entity']['inject']({
'setupAnimPreloaded':function(){
if(!this['image'])throw'No\x20Image\x20Found!';
this['animSheet']=new ig['AnimationSheet'](this['image']['path'],this['image']['width'],this['image']['height']);
this['addAnim']('idle',0x1,[0x0],!0x0);
this['currentAnim']=this['anims']['idle'];
this['size']['x']=this['animSheet']['width'];
this['size']['y']=this['animSheet']['height'];

},'entityAnchor':ENTITY_ANCHOR['TOP_LEFT'],'autoReAnchorPosition':!0x1,'basePos':0x1,'changePos':0x1,'drawScale':function(_0x3ac3b2,_0x2db74e){
var _0x490006=ig['system']['scale'],_0x5de837=this['pos']['x']+this['size']['x']/0x2,_0x5b989d=this['pos']['y']+this['size']['y']/0x2;
ig['system']['context']['translate'](_0x5de837*_0x490006,_0x5b989d*_0x490006);
ig['system']['context']['scale'](_0x3ac3b2,_0x2db74e);
ig['system']['context']['translate'](-_0x5de837*_0x490006,-_0x5b989d*_0x490006);

},'update':function(){
this['parent']();
this['autoReAnchorPosition']&&this['reAnchorPosition']();

},'reAnchorPosition':function(_0x2ff838){
_0x2ff838&&(this['entityAnchor']=_0x2ff838);
if(!(this['changePos']['x']==this['pos']['x']&&this['changePos']['y']==this['pos']['y'])){
this['basePos']={
'x':this['pos']['x'],'y':this['pos']['y']
};
switch(this['entityAnchor']){
case ENTITY_ANCHOR['TOP_LEFT']:this['pos']['x']=this['pos']['x'];
this['pos']['y']=this['pos']['y'];
break;
case ENTITY_ANCHOR['TOP']:this['pos']['x']-=0.5*this['size']['x'];
this['pos']['y']=this['pos']['y'];
break;
case ENTITY_ANCHOR['TOP_RIGHT']:this['pos']['x']-=this['size']['x'];
this['pos']['y']=this['pos']['y'];
break;
case ENTITY_ANCHOR['LEFT']:this['pos']['x']=this['pos']['x'];
this['pos']['y']-=0.5*this['size']['y'];
break;
case ENTITY_ANCHOR['CENTER']:this['pos']['x']-=0.5*this['size']['x'];
this['pos']['y']-=0.5*this['size']['y'];
break;
case ENTITY_ANCHOR['RIGHT']:this['pos']['x']-=this['size']['x'];
this['pos']['y']-=0.5*this['size']['y'];
break;
case ENTITY_ANCHOR['BOTTOM_LEFT']:this['pos']['x']=this['pos']['x'];
this['pos']['y']-=this['size']['y'];
break;
case ENTITY_ANCHOR['BOTTOM']:this['pos']['x']-=0.5*this['size']['x'];
this['pos']['y']-=this['size']['y'];
break;
case ENTITY_ANCHOR['BOTTOM_RIGHT']:this['pos']['x']-=this['size']['x'],this['pos']['y']-=this['size']['y'];

}this['changePos']={
'x':this['pos']['x'],'y':this['pos']['y']
};

}
}
});
ig['random']=function(_0x10e312,_0x28b270){
return Math['round'](Math['random']()*(_0x28b270-_0x10e312))+_0x10e312;

};
ig['randomFloat']=function(_0x96513e,_0x39b2cb,_0x59ffa0){
_0x59ffa0=Math['pow'](0xa,_0x59ffa0||0x4);
return Math['round']((Math['random']()*(_0x39b2cb-_0x96513e)+_0x96513e)*_0x59ffa0)/_0x59ffa0;

};
ig['randomExcept']=function(_0x5f3453,_0x2b8ac9,_0x5c221f){
var _0x3de01e=Math['round'](Math['random']()*(_0x2b8ac9-_0x5f3453))+_0x5f3453;
return _0x3de01e==_0x5c221f?this['randomExcept'](_0x5f3453,_0x2b8ac9,_0x5c221f):_0x3de01e;

};
ig['randomExceptArr']=function(_0x556a2a,_0x40d4e5){
var _0x4211a6=Math['round'](Math['random']()*(_0x556a2a['length']-0x1));
return _0x556a2a[_0x4211a6]==_0x40d4e5?this['randomExceptArr'](_0x556a2a,_0x40d4e5):_0x556a2a[_0x4211a6];

};
ig['checkValidRange']=function(_0x15cfa3,_0x3a8f58,_0x198805){
return _0x3a8f58<=_0x15cfa3&&_0x15cfa3<=_0x198805;

};
ig['isEmptyArray']=function(_0x2a6aa6){
return!('undefined'!=typeof _0x2a6aa6&&null!=_0x2a6aa6&&null!=_0x2a6aa6['length']&&0x0<_0x2a6aa6['length']);

};
ig['distance']=function(_0x213727,_0x379880){
var _0x463aad=_0x213727['x']-_0x379880['x'],_0x33a25e=_0x213727['y']-_0x379880['y'];
return Math['sqrt'](_0x463aad*_0x463aad+_0x33a25e*_0x33a25e);

};
ig['lineAndCircle']=function(_0x286a68,_0x2d5eb8,_0x51e5ad,_0x2bc99a,_0xca129a,_0xd57f38){
_0x286a68=Math['abs'](_0x286a68*_0x2bc99a+_0x2d5eb8*_0xca129a+_0x51e5ad)/Math['sqrt'](_0x286a68*_0x286a68+_0x2d5eb8*_0x2d5eb8);
_0xd57f38==_0x286a68?console['log']('Touch'):_0xd57f38>_0x286a68?console['log']('Intersect'):console['log']('Outside');

};
ig['twoPointAndCircle']=function(_0x4d60b7,_0x3fc72f,_0x14b5e1,_0x47dd3d){
console['log'](_0x4d60b7,_0x3fc72f);
ig['lineAndCircle'](_0x4d60b7['y']-_0x3fc72f['y'],_0x3fc72f['x']-_0x4d60b7['x'],(_0x4d60b7['y']-_0x3fc72f['y'])*-_0x4d60b7['x']+(_0x3fc72f['x']-_0x4d60b7['x'])*-_0x4d60b7['y'],_0x14b5e1['x'],_0x14b5e1['y'],_0x47dd3d);

};
ig['getXWithYFromTwoPoint']=function(_0x3d4395,_0x2fefd8,_0x12f1e8){
return(-(_0x2fefd8['x']-_0x3d4395['x'])*_0x12f1e8-((_0x3d4395['y']-_0x2fefd8['y'])*-_0x3d4395['x']+(_0x2fefd8['x']-_0x3d4395['x'])*-_0x3d4395['y']))/(_0x3d4395['y']-_0x2fefd8['y']);

};
ig['isOdd']=function(_0x29abba){
return _0x29abba%0x2;

};
ig['inteceptCircleLineSeg']=function(_0x52e689,_0x5f3ab4){
var _0x158c71,_0x2c2919,_0x3b3182,_0x4cd445,_0x5c8418,_0x139d8e,_0x1fd03a;
_0x3b3182=_0x5f3ab4['p2']['x']-_0x5f3ab4['p1']['x'];
_0x4cd445=_0x5f3ab4['p2']['y']-_0x5f3ab4['p1']['y'];
_0x158c71=_0x5f3ab4['p1']['x']-_0x52e689['center']['x'];
_0x2c2919=_0x5f3ab4['p1']['y']-_0x52e689['center']['y'];
_0x139d8e=0x2*(_0x3b3182*_0x3b3182+_0x4cd445*_0x4cd445);
_0x5c8418=-0x2*(_0x3b3182*_0x158c71+_0x4cd445*_0x2c2919);
_0x2c2919=Math['sqrt'](_0x5c8418*_0x5c8418-0x2*_0x139d8e*(_0x158c71*_0x158c71+_0x2c2919*_0x2c2919-_0x52e689['radius']*_0x52e689['radius']));
if(isNaN(_0x2c2919))return[];
_0x158c71=(_0x5c8418-_0x2c2919)/_0x139d8e;
_0x5c8418=(_0x5c8418+_0x2c2919)/_0x139d8e;
_0x2c2919={

};
_0x1fd03a={

};
_0x139d8e=[];
0x1>=_0x158c71&&0x0<=_0x158c71&&(_0x2c2919['x']=_0x5f3ab4['p1']['x']+_0x3b3182*_0x158c71,_0x2c2919['y']=_0x5f3ab4['p1']['y']+_0x4cd445*_0x158c71,_0x139d8e[0x0]=_0x2c2919);
0x1>=_0x5c8418&&0x0<=_0x5c8418&&(_0x1fd03a['x']=_0x5f3ab4['p1']['x']+_0x3b3182*_0x5c8418,_0x1fd03a['y']=_0x5f3ab4['p1']['y']+_0x4cd445*_0x5c8418,_0x139d8e[_0x139d8e['length']]=_0x1fd03a);
return _0x139d8e;

};

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'frankfurt','source':'media/fonts/frankfurt'
},{
'name':'anja-eliane','source':'media/fonts/anja-eliane'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x4b4080=document['createElement']('style');
_0x4b4080['type']='text/css';
for(var _0x35e974='',_0x47b82e=0x0;
_0x47b82e<this['fonts']['length'];
_0x47b82e++)var _0xf03a8f=this['fonts'][_0x47b82e],_0x35e974=_0x35e974+('@font-face\x20{
font-family:\x20\x27'+_0xf03a8f['name']+'\x27;
src:\x20url(\x27'+_0xf03a8f['source']+'.eot\x27);
src:\x20url(\x27'+_0xf03a8f['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0xf03a8f['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0xf03a8f['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0xf03a8f['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0xf03a8f['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x4b4080['appendChild'](document['createTextNode'](_0x35e974));
document['head']['appendChild'](_0x4b4080);

}
},'isValid':function(){
for(var _0x38c6e3=0x0;
_0x38c6e3<this['fonts']['length'];
_0x38c6e3++)if(!this['_isValidName'](this['fonts'][_0x38c6e3]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x46b7f6){
return-0x1==_0x46b7f6['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x1d26b6,_0x4c8264){
this['onload']=_0x1d26b6;
this['onerror']=_0x4c8264;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x159b02=[],_0x9f6ff2=0x0;
_0x9f6ff2<this['fontInfo']['fonts']['length'];
_0x9f6ff2++){
var _0x3721fe=new FontFaceObserver(this['fontInfo']['fonts'][_0x9f6ff2]['name']);
_0x159b02['push'](_0x3721fe['load']());

}Promise['all'](_0x159b02)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x260169,_0x101a69,_0xf1a810,_0x18ea04){
if(this['JQUERYAVAILABLE'])_0x260169['on'](_0x101a69,_0xf1a810);
else _0x260169['addEventListener'](_0x101a69,_0xf1a810,_0x18ea04);

},'create':function(_0x1bb780){
return this['JQUERYAVAILABLE']?$('<'+_0x1bb780+'>'):ig['$new'](_0x1bb780);

},'getElementByClass':function(_0x4d085a){
return this['JQUERYAVAILABLE']?$('.'+_0x4d085a):document['getElementsByClassName'](_0x4d085a);

},'getElementById':function(_0x128e03){
return this['JQUERYAVAILABLE']?0x0<$(_0x128e03)['length']?$(_0x128e03):null:ig['$'](_0x128e03);

},'appendChild':function(_0x124c78,_0x56490e){
this['JQUERYAVAILABLE']?_0x124c78['append'](_0x56490e):_0x124c78['appendChild'](_0x56490e);

},'appendToBody':function(_0x41e93a){
this['JQUERYAVAILABLE']?$('body')['append'](_0x41e93a):document['body']['appendChild'](_0x41e93a);

},'resize':function(_0x2de4b7,_0x423b63,_0x4b864c){
if(this['JQUERYAVAILABLE'])_0x2de4b7['width'](_0x423b63['toFixed'](0x2)),_0x2de4b7['height'](_0x4b864c['toFixed'](0x2));
else{
var _0x73101a=_0x2de4b7['style']['visibility'];
_0x423b63='width:'+_0x423b63['toFixed'](0x2)+'px;
\x20height:'+_0x4b864c['toFixed'](0x2)+'px;
';
this['attr'](_0x2de4b7,'style',_0x423b63);
_0x2de4b7['style']['visibility']=_0x73101a;

}
},'resizeOffsetLeft':function(_0x1d0189,_0x508091,_0x313882,_0x581645){
if(this['JQUERYAVAILABLE'])_0x1d0189['width'](_0x508091['toFixed'](0x2)),_0x1d0189['height'](_0x313882['toFixed'](0x2)),_0x1d0189['css']('left',_0x581645);
else{
var _0xf2bd2c=_0x1d0189['style']['visibility'];
_0x508091='width:'+_0x508091['toFixed'](0x2)+'px;
\x20height:'+_0x313882['toFixed'](0x2)+'px;
\x20left:\x20'+_0x581645['toFixed'](0x2)+'px;
';
this['attr'](_0x1d0189,'style',_0x508091);
_0x1d0189['style']['visibility']=_0xf2bd2c;

}
},'resizeOffset':function(_0x5c3e5d,_0x2a430c,_0x290126,_0x5de03b,_0x3c43f4){
if(this['JQUERYAVAILABLE'])_0x5c3e5d['width'](_0x2a430c['toFixed'](0x2)),_0x5c3e5d['height'](_0x290126['toFixed'](0x2)),_0x5c3e5d['css']('left',_0x5de03b),_0x5c3e5d['css']('top',_0x3c43f4);
else{
var _0xab6823=_0x5c3e5d['style']['visibility'];
_0x2a430c='width:'+_0x2a430c['toFixed'](0x2)+'px;
\x20height:'+_0x290126['toFixed'](0x2)+'px;
\x20left:\x20'+_0x5de03b['toFixed'](0x2)+'px;
\x20top:\x20'+_0x3c43f4['toFixed'](0x2)+'px;
';
this['attr'](_0x5c3e5d,'style',_0x2a430c);
_0x5c3e5d['style']['visibility']=_0xab6823;

}
},'css':function(_0x21a48f,_0x231e92){
if(this['JQUERYAVAILABLE'])_0x21a48f['css'](_0x231e92);
else{
var _0x376bdc='',_0x900a00;
for(_0x900a00 in _0x231e92)_0x376bdc+=_0x900a00+':'+_0x231e92[_0x900a00]+';
';
this['attr'](_0x21a48f,'style',_0x376bdc);

}
},'getOffsets':function(_0x578198){
return this['JQUERYAVAILABLE']?(_0x578198=_0x578198['offset'](),{
'left':_0x578198['left'],'top':_0x578198['top']
}):{
'left':_0x578198['offsetLeft'],'top':_0x578198['offsetTop']
};

},'attr':function(_0x2d470f,_0x23e3d1,_0x49286d){
if('undefined'===typeof _0x49286d)return this['JQUERYAVAILABLE']?_0x2d470f['attr'](_0x23e3d1):_0x2d470f['getAttribute'](_0x23e3d1);
this['JQUERYAVAILABLE']?_0x2d470f['attr'](_0x23e3d1,_0x49286d):_0x2d470f['setAttribute'](_0x23e3d1,_0x49286d);

},'show':function(_0x15ceb5){
_0x15ceb5&&'undefined'!==typeof _0x15ceb5&&(this['JQUERYAVAILABLE']?(_0x15ceb5['show'](),_0x15ceb5['css']('visibility','visible')):_0x15ceb5&&(_0x15ceb5['style']?_0x15ceb5['style']['visibility']='visible':_0x15ceb5[0x0]&&(_0x15ceb5[0x0]['style']['visibility']='visible')));

},'hide':function(_0x4655f7){
_0x4655f7&&'undefined'!==typeof _0x4655f7&&(this['JQUERYAVAILABLE']?(_0x4655f7['hide'](),_0x4655f7['css']('visibility','hidden')):_0x4655f7&&(_0x4655f7['style']?_0x4655f7['style']['visibility']='hidden':_0x4655f7[0x0]&&(_0x4655f7[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x42ad24){
for(var _0x21a0c2=window['location']['search']['substring'](0x1)['split']('&'),_0x36ede1=0x0;
_0x36ede1<_0x21a0c2['length'];
_0x36ede1++){
var _0x55fc0d=_0x21a0c2[_0x36ede1]['split']('=');
if(decodeURIComponent(_0x55fc0d[0x0])==_0x42ad24)return decodeURIComponent(_0x55fc0d[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x20af9e=this['getQueryVariable']('device');
if(_0x20af9e)switch(_0x20af9e){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x4e31e4=this['getQueryVariable']('force-rotate');
if(_0x4e31e4)switch(_0x4e31e4){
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
Vector2=function(_0x26f4db,_0x18df4c){
this['x']=_0x26f4db||0x0;
this['y']=_0x18df4c||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0xd8a0d){
typeof _0xd8a0d===this['valType']&&(this['y']=_0xd8a0d);
return this['y'];

},'col':function(_0x484cae){
typeof _0x484cae===this['valType']&&(this['x']=_0x484cae);
return this['x'];

},'add':function(_0x486471){
_0x486471 instanceof Vector2?(this['x']+=_0x486471['x'],this['y']+=_0x486471['y']):(this['x']+=_0x486471,this['y']+=_0x486471);
return this;

},'sub':function(_0x17d3ae){
_0x17d3ae instanceof Vector2?(this['x']-=_0x17d3ae['x'],this['y']-=_0x17d3ae['y']):(this['x']-=_0x17d3ae,this['y']-=_0x17d3ae);
return this;

},'mul':function(_0x2dacd8){
_0x2dacd8 instanceof Vector2?(this['x']*=_0x2dacd8['x'],this['y']*=_0x2dacd8['y']):(this['x']*=_0x2dacd8,this['y']*=_0x2dacd8);
return this;

},'div':function(_0x26153a){
_0x26153a instanceof Vector2?(0x0!=_0x26153a['x']&&(this['x']/=_0x26153a['x']),0x0!=_0x26153a['y']&&(this['y']/=_0x26153a['y'])):0x0!=_0x26153a&&(this['x']/=_0x26153a,this['y']/=_0x26153a);
return this;

},'equals':function(_0x1bc5cf){
return this['x']==_0x1bc5cf['x']&&this['y']==_0x1bc5cf['y'];

},'dot':function(_0x1013b7){
return this['x']*_0x1013b7['x']+this['y']*_0x1013b7['y'];

},'cross':function(_0x390681){
return this['x']*_0x390681['y']-this['y']*_0x390681['x'];

},'length':function(){
return Math['sqrt'](this['dot'](this));

},'norm':function(){
return this['div'](this['length']());

},'min':function(){
return Math['min'](this['x'],this['y']);

},'max':function(){
return Math['max'](this['x'],this['y']);

},'toAngles':function(){
return-Math['atan2'](-this['y'],this['x']);

},'angleTo':function(_0x47b622){
return Math['acos'](this['dot'](_0x47b622)/(this['length']()*_0x47b622['length']()));

},'toArray':function(_0x3e7848){
return[this['x'],this['y']]['slice'](0x0,_0x3e7848||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x5a8fdc,_0x4e2f58){
this['x']=_0x5a8fdc;
this['y']=_0x4e2f58;
return this;

},'unit':function(){
var _0x3d492e=this['length']();
if(0x0<_0x3d492e)return new Vector2(this['x']/_0x3d492e,this['y']/_0x3d492e);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x20684c=this['x'];
this['x']=-this['y'];
this['y']=_0x20684c;
return this;

},'turnLeft':function(){
var _0x5a3c5d=this['x'];
this['x']=this['y'];
this['y']=-_0x5a3c5d;
return this;

},'rotate':function(_0x14e8c6){
var _0x2a9d4b=this['clone']();
this['x']=_0x2a9d4b['x']*Math['cos'](_0x14e8c6)-_0x2a9d4b['y']*Math['sin'](_0x14e8c6);
this['y']=_0x2a9d4b['x']*Math['sin'](_0x14e8c6)+_0x2a9d4b['y']*Math['cos'](_0x14e8c6);
return this;

}
};
Vector2['negative']=function(_0x49564e){
return new Vector2(-_0x49564e['x'],-_0x49564e['y']);

};
Vector2['add']=function(_0x35754d,_0x18111c){
return _0x18111c instanceof Vector2?new Vector2(_0x35754d['x']+_0x18111c['x'],_0x35754d['y']+_0x18111c['y']):new Vector2(_0x35754d['x']+v,_0x35754d['y']+v);

};
Vector2['subtract']=function(_0x273e07,_0x436d52){
return _0x436d52 instanceof Vector2?new Vector2(_0x273e07['x']-_0x436d52['x'],_0x273e07['y']-_0x436d52['y']):new Vector2(_0x273e07['x']-v,_0x273e07['y']-v);

};
Vector2['multiply']=function(_0x2a7b9d,_0x4cd41a){
return _0x4cd41a instanceof Vector2?new Vector2(_0x2a7b9d['x']*_0x4cd41a['x'],_0x2a7b9d['y']*_0x4cd41a['y']):new Vector2(_0x2a7b9d['x']*v,_0x2a7b9d['y']*v);

};
Vector2['divide']=function(_0x4d1d71,_0xd64af2){
return _0xd64af2 instanceof Vector2?new Vector2(_0x4d1d71['x']/_0xd64af2['x'],_0x4d1d71['y']/_0xd64af2['y']):new Vector2(_0x4d1d71['x']/v,_0x4d1d71['y']/v);

};
Vector2['equals']=function(_0x286814,_0x25207b){
return _0x286814['x']==_0x25207b['x']&&_0x286814['y']==_0x25207b['y'];

};
Vector2['dot']=function(_0x660507,_0x3a1d31){
return _0x660507['x']*_0x3a1d31['x']+_0x660507['y']*_0x3a1d31['y'];

};
Vector2['cross']=function(_0x1bb00e,_0xc4beea){
return _0x1bb00e['x']*_0xc4beea['y']-_0x1bb00e['y']*_0xc4beea['x'];

};

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x1,'disableStretchToFitOnMobileFlag':!0x0,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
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
},'init':function(_0x16a390){
this['domHandler']=_0x16a390;
if('undefined'===typeof _0x16a390)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x268826=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x268826['x'],this['mobile']['actualSize']['y']/_0x268826['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x3887ce=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x3887ce=_0x3887ce['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x268826['x']*_0x3887ce;
this['mobile']['actualSize']['y']=_0x268826['y']*_0x3887ce;
this['scaleRatioMultiplier']['x']=_0x3887ce;
this['scaleRatioMultiplier']['y']=_0x3887ce;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x268826=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x268826['x'],this['desktop']['actualSize']['y']/_0x268826['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x3887ce=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x3887ce=_0x3887ce['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x268826['x']*_0x3887ce,this['desktop']['actualSize']['y']=_0x268826['y']*_0x3887ce,this['scaleRatioMultiplier']['x']=_0x3887ce,this['scaleRatioMultiplier']['y']=_0x3887ce);

},'resizeLayers':function(){
for(var _0xdc2d88=0x0;
_0xdc2d88<this['coreDivsToResize']['length'];
_0xdc2d88++){
var _0x3d0e9b=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0xdc2d88]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x16809d=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x45c794=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x16809d&&(_0x16809d=0x0);
0x0>_0x45c794&&(_0x45c794=0x0);
ig['domHandler']['resizeOffset'](_0x3d0e9b,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x16809d,_0x45c794);
var _0x44cd30=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x3d0e9b,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x44cd30=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x16809d=Math['min'](_0x44cd30['x'],_0x44cd30['y']),_0x44cd30=this['mobile']['actualResolution']['y']*_0x16809d,_0x354d4d=this['mobile']['actualResolution']['x']*_0x16809d,_0x16809d=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x44cd30/0x2),_0x45c794=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x354d4d/0x2);
0x0>_0x16809d&&(_0x16809d=0x0);
0x0>_0x45c794&&(_0x45c794=0x0);
ig['domHandler']['resizeOffset'](_0x3d0e9b,Math['floor'](_0x44cd30),Math['floor'](_0x354d4d),_0x16809d,_0x45c794);

}
}else ig['domHandler']['resize'](_0x3d0e9b,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x3d0e9b,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x16809d=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x45c794=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x16809d&&(_0x16809d=0x0),0x0>_0x45c794&&(_0x45c794=0x0),ig['domHandler']['resizeOffset'](_0x3d0e9b,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x16809d,_0x45c794));

}for(var _0x485644 in this['adsToResize'])_0xdc2d88=ig['domHandler']['getElementById']('#'+_0x485644),_0x3d0e9b=ig['domHandler']['getElementById']('#'+_0x485644+'-Box'),_0x44cd30=(window['innerWidth']-this['adsToResize'][_0x485644]['box-width'])/0x2+'px',_0x16809d=(window['innerHeight']-this['adsToResize'][_0x485644]['box-height'])/0x2+'px',_0xdc2d88&&ig['domHandler']['css'](_0xdc2d88,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x3d0e9b&&ig['domHandler']['css'](_0x3d0e9b,{
'left':_0x44cd30,'top':_0x16809d
});
_0xdc2d88=ig['domHandler']['getElementById']('#canvas');
_0x3d0e9b=ig['domHandler']['getOffsets'](_0xdc2d88);
_0xdc2d88=_0x3d0e9b['left'];
_0x3d0e9b=_0x3d0e9b['top'];
_0x44cd30=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x485644 in this['dynamicClickableEntityDivs']){
_0x16809d=ig['domHandler']['getElementById']('#'+_0x485644);
if(ig['ua']['mobile']){
var _0x354d4d=this['dynamicClickableEntityDivs'][_0x485644]['entity_pos_x'],_0x3a1969=this['dynamicClickableEntityDivs'][_0x485644]['entity_pos_y'],_0x2f2a5e=this['dynamicClickableEntityDivs'][_0x485644]['width'],_0x45c794=this['dynamicClickableEntityDivs'][_0x485644]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x354d4d=Math['floor'](_0xdc2d88+_0x354d4d*this['scaleRatioMultiplier']['x'])+'px',_0x3a1969=Math['floor'](_0x3d0e9b+_0x3a1969*this['scaleRatioMultiplier']['y'])+'px',_0x2f2a5e=Math['floor'](_0x2f2a5e*this['scaleRatioMultiplier']['x'])+'px',_0x45c794=Math['floor'](_0x45c794*this['scaleRatioMultiplier']['y'])+'px'):(_0x354d4d=Math['floor'](_0x354d4d*this['sizeRatio']['x'])+'px',_0x3a1969=Math['floor'](_0x3a1969*this['sizeRatio']['y'])+'px',_0x2f2a5e=Math['floor'](_0x2f2a5e*this['sizeRatio']['x'])+'px',_0x45c794=Math['floor'](_0x45c794*this['sizeRatio']['y'])+'px');

}else _0x354d4d=this['dynamicClickableEntityDivs'][_0x485644]['entity_pos_x'],_0x3a1969=this['dynamicClickableEntityDivs'][_0x485644]['entity_pos_y'],_0x2f2a5e=this['dynamicClickableEntityDivs'][_0x485644]['width'],_0x45c794=this['dynamicClickableEntityDivs'][_0x485644]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x354d4d=Math['floor'](_0x354d4d*this['sizeRatio']['x'])+'px',_0x3a1969=Math['floor'](_0x3a1969*this['sizeRatio']['y'])+'px',_0x2f2a5e=Math['floor'](_0x2f2a5e*this['sizeRatio']['x'])+'px',_0x45c794=Math['floor'](_0x45c794*this['sizeRatio']['y'])+'px'):(_0x354d4d=Math['floor'](_0xdc2d88+_0x354d4d*this['scaleRatioMultiplier']['x'])+'px',_0x3a1969=Math['floor'](_0x3d0e9b+_0x3a1969*this['scaleRatioMultiplier']['y'])+'px',_0x2f2a5e=Math['floor'](_0x2f2a5e*this['scaleRatioMultiplier']['x'])+'px',_0x45c794=Math['floor'](_0x45c794*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x16809d,{
'float':'left','position':'absolute','left':_0x354d4d,'top':_0x3a1969,'width':_0x2f2a5e,'height':_0x45c794,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x485644]['font-size']&&ig['domHandler']['css'](_0x16809d,{
'font-size':this['dynamicClickableEntityDivs'][_0x485644]['font-size']*_0x44cd30+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x400381=!0x1,_0x400381=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x25a7a6=this['domHandler']['getElementById']('#orientate'),_0x1e7771=this['domHandler']['getElementById']('#game');
_0x400381?(this['domHandler']['show'](_0x25a7a6),this['domHandler']['hide'](_0x1e7771),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x1e7771),this['domHandler']['hide'](_0x25a7a6),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x571143 in this['adsToResize']){
var _0x1f3d2a=ig['domHandler']['getElementById']('#'+_0x571143),_0x1c6747=ig['domHandler']['getElementById']('#'+_0x571143+'-Box'),_0x5db955=(window['innerWidth']-this['adsToResize'][_0x571143]['box-width'])/0x2+'px',_0x39d57e=(window['innerHeight']-this['adsToResize'][_0x571143]['box-height'])/0x2+'px';
_0x1f3d2a&&ig['domHandler']['css'](_0x1f3d2a,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x1c6747&&ig['domHandler']['css'](_0x1c6747,{
'left':_0x5db955,'top':_0x39d57e
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x5e87e0){
_0x5e87e0['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x169b4a){
_0x169b4a['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x16b879){
_0x16b879['preventDefault']();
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
document['ontouchmove']=function(_0x5665be){
window['scrollTo'](0x0,0x1);
_0x5665be['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x39d70a=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x410df9='ontouchstart'in document['documentElement'];
if(_0x39d70a&&_0x410df9){
var _0x555f72=_0x39d70a=!0x1,_0x38929d=0x0,_0x40554a=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x39d70a=!0x0);

}catch(_0x3d819f){

}try{
if(_0x39d70a)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x3ce921){

}_0x39d70a=document['head']||document['body'];
_0x410df9=document['createElement']('style');
_0x410df9['type']='text/css';
_0x410df9['styleSheet']?_0x410df9['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x410df9['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x39d70a['appendChild'](_0x410df9);
try{
addEventListener('test',null,{
get 'passive'(){
_0x555f72=!0x0;

}
});

}catch(_0x4f6f9c){

}document['addEventListener']('touchstart',function(_0x1a8d23){
0x1===_0x1a8d23['touches']['length']&&(_0x38929d=_0x1a8d23['touches'][0x0]['clientY'],_0x40554a=0x0===window['pageYOffset']);

},!!_0x555f72&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x55ce6e){
var _0x3d9873;
if(_0x3d9873=_0x40554a){
_0x40554a=!0x1;
_0x3d9873=_0x55ce6e['touches'][0x0]['clientY'];
var _0x58b3d5=_0x3d9873-_0x38929d;
_0x3d9873=(_0x38929d=_0x3d9873,0x0<_0x58b3d5);

}if(_0x3d9873)return _0x55ce6e['preventDefault']();

},!!_0x555f72&&{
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
},'run':function(_0x503c22,_0x5ecaf8){
if(this['apiAvailable'][_0x503c22])this['apiAvailable'][_0x503c22](_0x5ecaf8);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x482eb5){
this['debug']&&console['log']('play\x20sound\x20',_0x482eb5);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x15a552){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x15a552?this['stayMuteFlag']=!0x0:_0x15a552&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x263dd3){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x263dd3?this['stayMuteFlag']=!0x1:_0x263dd3&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x670b56,_0x384b42){
this['parent'](_0x670b56,_0x384b42);
for(var _0x3f6c40 in _0x670b56)this['soundList'][_0x3f6c40]=_0x3f6c40,ig['music']['add'](_0x670b56[_0x3f6c40]['path']+'.*',_0x3f6c40);
_0x384b42&&_0x384b42['loop']&&(ig['music']['loop']=_0x384b42['loop']);

},'play':function(_0x11ac78){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x11ac78?ig['music']['play'](_0x11ac78):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x373f12){
console['log']('impactmusic:',_0x373f12);
ig['music']['volume']=0x0>_0x373f12?0x0:isNaN(_0x373f12)?0x1:0x1<_0x373f12?0x1:_0x373f12;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x4b27ee){
this['parent'](_0x4b27ee);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x16043b){
this['parent'](_0x16043b);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x47b16c,_0x5dbe4c){
this['parent'](_0x47b16c,_0x5dbe4c);
for(var _0x192f61 in _0x47b16c){
var _0x19d044=new ig['Sound'](_0x47b16c[_0x192f61]['path']+'.*');
this['soundList'][_0x192f61]=_0x19d044;

}
},'play':function(_0xe68e65){
this['stayMuteFlag']||('object'===typeof _0xe68e65?(console['log'](_0xe68e65+'\x20exists'),_0xe68e65['play']()):'string'===typeof _0xe68e65&&this['soundList'][_0xe68e65]['play']());

},'stop':function(_0x14fc3a){
this['parent'](_0x14fc3a);
_0x14fc3a['stop']();

},'volume':function(_0x509b95){
ig['soundManager']['volume']=0x0>_0x509b95?0x0:isNaN(_0x509b95)?0x1:0x1<_0x509b95?0x1:_0x509b95;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x2b522a){
this['parent'](_0x2b522a);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x49d443){
this['parent'](_0x49d443);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x185c67,_0xdd50d4){
this['parent'](_0x185c67,_0xdd50d4);
for(var _0x395f5e in _0x185c67){
var _0xaead3e=_0x185c67[_0x395f5e]['path'],_0xaead3e=new Howl({
'src':[_0xaead3e+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0xaead3e+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x395f5e]=_0xaead3e;

}
},'lastPlayed':{

},'play':function(_0x4a1e29){
if(!(this['lastPlayed'][_0x4a1e29]&&0x32>Date['now']()-this['lastPlayed'][_0x4a1e29])){
this['lastPlayed'][_0x4a1e29]=Date['now']();
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x4a1e29?_0x4a1e29['play']():'string'===typeof _0x4a1e29&&this['soundList'][_0x4a1e29]['play']());

}
},'stop':function(_0x1ff84c){
this['parent'](_0x1ff84c);
'object'===typeof _0x1ff84c?_0x1ff84c['stop']():'string'===typeof _0x1ff84c&&this['soundList'][_0x1ff84c]['stop']();

},'volume':function(_0x15c9af){
for(var _0x539091 in this['soundList']){
if(0x0>_0x15c9af){
this['soundList'][_0x539091]['volume'](0x0);
break;

}isNaN(_0x15c9af)?this['soundList'][_0x539091]['volume'](0x1):0x1<_0x15c9af?this['soundList'][_0x539091]['volume'](0x1):this['soundList'][_0x539091]['volume'](_0x15c9af);

}
},'getVolume':function(){
for(var _0x44d108 in this['soundList'])return this['soundList'][_0x44d108]['volume']();

},'mute':function(_0x48cc78){
this['parent'](_0x48cc78);
Howler['mute'](!0x0);

},'unmute':function(_0x553d56){
this['parent'](_0x553d56);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0xaf289e,_0x3c43f6){
this['parent'](_0xaf289e,_0x3c43f6);
for(var _0x54016b in _0xaf289e){
var _0x510bfd=_0xaf289e[_0x54016b]['path'],_0x510bfd=new Howl({
'src':[_0x510bfd+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x510bfd+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x54016b]=_0x510bfd;

}
},'play':function(_0xf3f397){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0xf3f397)this['bgmPlaying']=!0x0,_0xf3f397['play']();
else if('string'===typeof _0xf3f397)this['bgmPlaying']=!0x0,this['soundList'][_0xf3f397]['play']();
else for(var _0xedde06 in this['soundList']){
this['soundList'][_0xedde06]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x4105a7){
this['parent'](_0x4105a7);
if(this['bgmPlaying']){
for(var _0xe12de1 in this['soundList'])this['soundList'][_0xe12de1]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x22f36c){
console['log']('howler',_0x22f36c);
for(var _0xff6025 in this['soundList']){
if(0x0>_0x22f36c){
this['soundList'][_0xff6025]['volume'](0x0);
break;

}isNaN(_0x22f36c)?this['soundList'][_0xff6025]['volume'](0x1):0x1<_0x22f36c?this['soundList'][_0xff6025]['volume'](0x1):this['soundList'][_0xff6025]['volume'](_0x22f36c);

}
},'getVolume':function(){
for(var _0x48ba98 in this['soundList'])return this['soundList'][_0x48ba98]['volume']();

},'mute':function(_0x119b11){
this['parent'](_0x119b11);
Howler['mute'](!0x0);

},'unmute':function(_0x40f581){
this['parent'](_0x40f581);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x2cd593,_0xde1152){
this['parent'](_0x2cd593,_0xde1152);
for(var _0x35f47b in _0x2cd593){
this['soundList'][_0x35f47b]=_0x35f47b;
var _0x2dd7e1=_0x2cd593[_0x35f47b]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x2dd7e1+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x2dd7e1+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x2cd593[_0x35f47b]['startMp3'],'end':_0x2cd593[_0x35f47b]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0xdb891){
console['log']('jukebox:',_0xdb891);
0x0>=_0xdb891?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0xdb891)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0xdb891?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0xdb891);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x25a847){
this['parent'](_0x25a847);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x365035){
this['parent'](_0x365035);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x91e504){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x25b75f){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0xc28e52){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x91e504));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x91e504,this['initWebAudio'](_0x91e504));

},'initWebAudio':function(_0x552bb0){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x455238='start',_0x582e6='stop',_0x39a7b7=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x39a7b7['start']&&(_0x455238='noteOn');
this['webaudio']['compatibility']['start']=_0x455238;
'function'!==typeof _0x39a7b7['stop']&&(_0x582e6='noteOff');
this['webaudio']['compatibility']['stop']=_0x582e6;
for(var _0x3e64c2 in _0x552bb0){
this['soundList'][_0x3e64c2]=_0x3e64c2;
var _0x582e6=_0x552bb0[_0x3e64c2]['path'],_0x455238=_0x582e6+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0xc55a76=_0x582e6+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0xc55a76=_0x455238):(_0x582e6=navigator['userAgent']['toLowerCase'](),-0x1!=_0x582e6['indexOf']('safari')&&-0x1>=_0x582e6['indexOf']('chrome')&&(_0xc55a76=_0x455238),_0x582e6['indexOf']('win64')&&(_0xc55a76=_0x455238));
var _0x130a97=new XMLHttpRequest();
_0x130a97['open']('GET',_0xc55a76,!0x0);
_0x130a97['responseType']='arraybuffer';
_0x130a97['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x130a97['response'],function(_0x4ac2d0){
this['webaudio']['buffer']=_0x4ac2d0;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0xc55a76+'\x22.');

});

}['bind'](this);
_0x130a97['send']();
if(0x4==_0x130a97['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x409950){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x552bb0));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x1447b0=function(){
var _0x56e12f=webaudio['context'],_0x1dd461=_0x56e12f['createBuffer'](0x1,0x1,0x5622),_0x251347=_0x56e12f['createBufferSource']();
_0x251347['buffer']=_0x1dd461;
_0x251347['connect'](_0x56e12f['destination']);
'undefined'===typeof _0x251347['start']?_0x251347['noteOn'](0x0):_0x251347['start'](0x0);
setTimeout(function(){
(_0x251347['playbackState']===_0x251347['PLAYING_STATE']||_0x251347['playbackState']===_0x251347['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x1447b0,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x1447b0,!0x1);

}
},'initHTML5Audio':function(_0x3f8a34){
if(this['useHTML5Audio']&&this['audio']){
var _0xc3da72=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0xc3da72['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0xc3da72['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0xc3da72['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0xc3da72['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0xc3da72['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0xc3da72['canPlayType']('audio/x-m4a;
')||_0xc3da72['canPlayType']('audio/m4a;
')||_0xc3da72['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0xc3da72['canPlayType']('audio/x-mp4;
')||_0xc3da72['canPlayType']('audio/mp4;
')||_0xc3da72['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0xc3da72['canPlayType']('audio/webm;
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
for(var _0x26db6c in _0x3f8a34){
this['soundList'][_0x26db6c]=_0x26db6c;
var _0x2d5649=_0x3f8a34[_0x26db6c]['path'],_0xc3da72=_0x2d5649+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x2d5649=_0x2d5649+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x1c3864=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x1c3864=_0xc3da72:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x1c3864=_0x2d5649);
if(_0x1c3864){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x1c3864=_0x2d5649):(_0x3f8a34=navigator['userAgent']['toLowerCase'](),-0x1!=_0x3f8a34['indexOf']('safari')&&-0x1>=_0x3f8a34['indexOf']('chrome')&&(_0x1c3864=_0x2d5649));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x1c3864;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x1c3864;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x118ac1=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x118ac1,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x118ac1,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x5e3e98,_0x1259b9){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x1259b9&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x5d6230='start',_0x5f09b2='stop',_0x15970a=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x15970a['start']&&(_0x5d6230='noteOn');
this['webaudio']['compatibility']['start']=_0x5d6230;
'function'!==typeof _0x15970a['stop']&&(_0x5f09b2='noteOff');
this['webaudio']['compatibility']['stop']=_0x5f09b2;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x5c1297){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x5e3e98||isNaN(_0x5e3e98))_0x5e3e98=0x0,this['pausedTime']&&(_0x5e3e98=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x5e3e98,this['webaudio']['buffer']['duration']-_0x5e3e98),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x5e3e98));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x5e3e98);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x15d3c0=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x5e3e98)&&(_0x5e3e98=0x0,this['pausedTime']&&(_0x5e3e98=this['pausedTime'])),_0x5d6230=this['_duration']-_0x5e3e98,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x50a5a5=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x50a5a5;

}this['play']();

}['bind'](this),0x3e8*_0x5d6230+this['playDelay']),0x4===_0x15d3c0['readyState']||!_0x15d3c0['readyState']&&navigator['isCocoonJS'])_0x15d3c0['readyState']=0x4,_0x15d3c0['currentTime']=_0x5e3e98,_0x15d3c0['muted']=this['muteFlag']||_0x15d3c0['muted'],_0x15d3c0['volume']=this['_volume'],setTimeout(function(){
_0x15d3c0['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x2ce8f8=function(){
typeof('function'==this['play'])&&(this['play'](),_0x15d3c0['removeEventListener']('canplaythrough',_0x2ce8f8,!0x1));

}['bind'](this);
_0x15d3c0['addEventListener']('canplaythrough',_0x2ce8f8,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x340ba0=this['audio'];
0x4==_0x340ba0['readyState']&&(this['pausedTime']=_0x340ba0['currentTime'],_0x340ba0['currentTime']=0x0,_0x340ba0['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x32dfea){
if(isNaN(_0x32dfea)||null==_0x32dfea)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x32dfea,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x1cc044){
this['parent'](_0x1cc044);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x48c658){
this['parent'](_0x48c658);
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
},'buttonClick':{
'path':'media/audio/game/wet-click'
},'buttonRelease':{
'path':'media/audio/game/wet-release'
},'bubblePop':{
'path':'media/audio/game/pop'
},'star':{
'path':'media/audio/game/star'
},'stick':{
'path':'media/audio/game/stick'
},'shoot':{
'path':'media/audio/game/shoot'
},'boom':{
'path':'media/audio/game/boom'
},'rock':{
'path':'media/audio/game/rock'
},'thunder':{
'path':'media/audio/game/thunder'
},'endGame':{
'path':'media/audio/game/menushow'
},'drop':{
'path':'media/audio/game/shoot'
},'gameover':{
'path':'media/audio/game/gameover'
},'win':{
'path':'media/audio/game/win'
},'clock':{
'path':'media/audio/game/clock'
},'shield':{
'path':'media/audio/game/shield'
},'curse':{
'path':'media/audio/game/curse'
},'blind':{
'path':'media/audio/game/blind'
},'skull':{
'path':'media/audio/game/skull'
}
},'bgm':{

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

},'muteSFX':function(_0x2fb051){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x2fb051);

},'muteBGM':function(_0x3686f6){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x3686f6);

},'unmuteSFX':function(_0x43c782){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x43c782);

},'unmuteBGM':function(_0xdab346){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0xdab346);

},'muteAll':function(_0x401f8a){
this['muteSFX'](_0x401f8a);
this['muteBGM'](_0x401f8a);

},'unmuteAll':function(_0x18de2a){
this['unlockWebAudio']();
this['unmuteSFX'](_0x18de2a);
this['unmuteBGM'](_0x18de2a);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x8cb95d;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x44d0d6=this['bgmPlayer']['jukeboxPlayer'];
if(_0x44d0d6){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x8cb95d=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x3aee71=0.1;
ig['ua']['mobile']&&(_0x3aee71=0.115,ig['ua']['android']&&(_0x3aee71=0.45,_0x8cb95d&&(_0x3aee71=0.3)));
_0x44d0d6['settings']['spritemap']['music']&&(_0x8cb95d=_0x44d0d6['settings']['spritemap']['music']['end']-_0x3aee71,_0x44d0d6['getCurrentTime']()>=_0x8cb95d&&(_0x8cb95d=_0x44d0d6['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x44d0d6['play'](_0x8cb95d,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x3aee71)):_0x44d0d6['setCurrentTime'](_0x8cb95d)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x8cb95d=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x3aee71=0.1,ig['ua']['mobile']&&(_0x3aee71=0.115,ig['ua']['android']&&(_0x3aee71=0.45,_0x8cb95d&&(_0x3aee71=0.3))),_0x44d0d6=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x44d0d6=0.05),ig['music']['currentTrack']&&(_0x8cb95d=ig['music']['currentTrack']['duration']-_0x3aee71,ig['music']['currentTrack']['currentTime']>=_0x8cb95d&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x44d0d6,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x3aee71)):ig['music']['currentTrack']['currentTime']=_0x44d0d6)));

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
var _0x525d1f=null;
this['browserPrefixes']['forEach'](function(_0x3e9af6){
if(this['getHiddenPropertyName'](_0x3e9af6)in document)return _0x525d1f=_0x3e9af6;

}['bind'](this));
return _0x525d1f;

},'getHiddenPropertyName':function(_0x13e63e){
return _0x13e63e?_0x13e63e+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x2152a0){
return(_0x2152a0?_0x2152a0:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x387432){
return _0x387432?_0x387432+'VisibilityState':'visibilityState';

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

},'focus':function(_0x1cf4f0){
window['focus']&&_0x1cf4f0&&window['focus']();

},'handleDelayedEvent':function(_0x3a6abd){
if(!this['hasView']()||'pause'===_0x3a6abd['type']||'pageHide'===_0x3a6abd['type']||'blur'===_0x3a6abd['type']||'focusout'===_0x3a6abd['type']){
if('blur'===_0x3a6abd['type']||'focusout'===_0x3a6abd['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x3a6abd);

}if('focus'===_0x3a6abd['type']||'focusin'===_0x3a6abd['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x3a6abd);

},'startDelayedEventHandler':function(_0x3ccd54){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x2f66ec){
this['handleDelayedEvent'](_0x2f66ec);

}['bind'](this,_0x3ccd54),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x3ccd54):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x578b54){
this['handleDelayedEvent'](_0x578b54);

}['bind'](this,_0x3ccd54),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x3ccd54):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x3d5705){
this['handleDelayedEvent'](_0x3d5705);

}['bind'](this,_0x3ccd54),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x3ccd54);

},'onChange':function(_0x9f8f61){
this['startDelayedEventHandler'](_0x9f8f61);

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

},'isSet':function(_0x45e7db){
return null!==this['get'](_0x45e7db);

},'initUnset':function(_0x45523b,_0x362a8a){
null===this['get'](_0x45523b)&&this['set'](_0x45523b,_0x362a8a);

},'get':function(_0x4dff2b){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x4dff2b));

}catch(_0x2a039e){
return window['localStorage']['getItem'](_0x4dff2b);

}
},'getInt':function(_0x4f32e0){
return~~this['get'](_0x4f32e0);

},'getFloat':function(_0x4bf5e9){
return parseFloat(this['get'](_0x4bf5e9));

},'getBool':function(_0x550972){
return!!this['get'](_0x550972);

},'key':function(_0x404591){
return this['isCapable']()?window['localStorage']['key'](_0x404591):null;

},'set':function(_0xd653d4,_0x42a80d){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0xd653d4,JSON['stringify'](_0x42a80d));

}catch(_0xbe933a){
console['log'](_0xbe933a);

}
},'setHighest':function(_0x5e38b3,_0x24fa63){
_0x24fa63>this['getFloat'](_0x5e38b3)&&this['set'](_0x5e38b3,_0x24fa63);

},'remove':function(_0x227f20){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x227f20);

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
for(var _0x49b8c9 in this['bindings']){
this[_0x49b8c9]=_0x49b8c9;
for(var _0x499c25=0x0;
_0x499c25<this['bindings'][_0x49b8c9]['length'];
_0x499c25++)ig['input']['bind'](this['bindings'][_0x49b8c9][_0x499c25],_0x49b8c9);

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
for(var _0x13000f in this['bindings']){
this[_0x13000f]=_0x13000f;
for(var _0x448c48=0x0;
_0x448c48<this['bindings'][_0x13000f]['length'];
_0x448c48++)ig['input']['bind'](this['bindings'][_0x13000f][_0x448c48],_0x13000f);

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
var _0x2cd18f=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x2cd18f&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x2cd18f;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x240c8e){
return'object'==typeof _0x240c8e?_0x240c8e['pressed']:0x1==_0x240c8e;

},'buttonDown':function(_0x199b45){
if(_0x199b45=this['bindings'][_0x199b45])this['states'][_0x199b45]=!0x0,this['downLocks'][_0x199b45]||(this['presses'][_0x199b45]=!0x0,this['downLocks'][_0x199b45]=!0x0);

},'buttonUp':function(_0x5a28ac){
if((_0x5a28ac=this['bindings'][_0x5a28ac])&&this['downLocks'][_0x5a28ac]&&!this['upLocks'][_0x5a28ac])this['states'][_0x5a28ac]=!0x1,this['releases'][_0x5a28ac]=!0x0,this['upLocks'][_0x5a28ac]=!0x0;

},'clearPressed':function(){
for(var _0xb02945 in this['releases'])this['states'][_0xb02945]=!0x1,this['downLocks'][_0xb02945]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x3bd5e7,_0x1d6218){
this['bindings'][_0x3bd5e7]=_0x1d6218;

},'unbind':function(_0x27c839){
this['releases'][this['bindings'][_0x27c839]]=!0x0;
this['bindings'][_0x27c839]=null;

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

},'state':function(_0x2bb22e){
return this['states'][_0x2bb22e];

},'pressed':function(_0x35f1d1){
return this['presses'][_0x35f1d1];

},'released':function(_0x56c2fd){
return this['releases'][_0x56c2fd];

},'clamp':function(_0x3d7cc6,_0x34bbb0,_0x20e5d4){
return _0x3d7cc6<_0x34bbb0?_0x34bbb0:_0x3d7cc6>_0x20e5d4?_0x20e5d4:_0x3d7cc6;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x56e2e3 in this['bindings']){
for(var _0x44e5d1=!0x1,_0x2cd83e=0x0;
_0x2cd83e<this['list']['length'];
_0x2cd83e++){
var _0x5bd211=this['list'][_0x2cd83e];
if(_0x5bd211&&_0x5bd211['buttons']&&this['buttonPressed'](_0x5bd211['buttons'][_0x56e2e3])){
_0x44e5d1=!0x0;
break;

}
}_0x44e5d1?this['buttonDown'](_0x56e2e3):this['buttonUp'](_0x56e2e3);

}for(_0x2cd83e=0x0;
_0x2cd83e<this['list']['length'];
_0x2cd83e++)if((_0x5bd211=this['list'][_0x2cd83e])&&_0x5bd211['axes']){
_0x56e2e3=_0x5bd211['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x44e5d1=_0x5bd211['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x567c88=_0x5bd211['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x5bd211=_0x5bd211['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x56e2e3)?0x0:_0x56e2e3;
this['leftStick']['y']+=isNaN(_0x44e5d1)?0x0:_0x44e5d1;
this['rightStick']['x']+=isNaN(_0x567c88)?0x0:_0x567c88;
this['rightStick']['y']+=isNaN(_0x5bd211)?0x0:_0x5bd211;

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
for(var _0x4260da in this['bindings'])for(var _0x19bb17=0x0;
_0x19bb17<this['bindings'][_0x4260da]['length'];
_0x19bb17++)ig['gamepadInput']['bind'](this['bindings'][_0x4260da][_0x19bb17],_0x4260da);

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
for(var _0x549104=[],_0x2bb7f9=0x0;
_0x2bb7f9<ig['multitouchInput']['touches']['length'];
_0x2bb7f9++){
var _0x22ddc3=ig['multitouchInput']['touches'][_0x2bb7f9];
_0x549104['push']({
'x':_0x22ddc3['x'],'y':_0x22ddc3['y']
});

}return _0x549104;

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

},'touchmove':function(_0x1bc11c){
if(ig['ua']['touchDevice']){
var _0x1bc631=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x16fc5e=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x1bc631=ig['system']['scale']*(_0x1bc631/ ig['system']['realWidth']),_0x16fc5e=ig['system']['scale']*(_0x16fc5e/ ig['system']['realHeight']);
if(_0x1bc11c['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x1bc11c['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x3edf1c={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3edf1c=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x5e6fd6=0x0;
_0x5e6fd6<_0x1bc11c['touches']['length'];
_0x5e6fd6++){
var _0x4850f0=_0x1bc11c['touches'][_0x5e6fd6];
_0x4850f0&&this['touches']['push']({
'x':(_0x4850f0['clientX']-_0x3edf1c['left'])/_0x1bc631,'y':(_0x4850f0['clientY']-_0x3edf1c['top'])/_0x16fc5e
});

}
}else this['windowMove'](_0x1bc11c);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x50e950){

}
},'touchdown':function(_0xf2cca3){
var _0x14620c=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x21eb26=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x14620c=ig['system']['scale']*(_0x14620c/ ig['system']['realWidth']),_0x21eb26=ig['system']['scale']*(_0x21eb26/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0xf2cca3);
else if(ig['ua']['touchDevice']&&_0xf2cca3['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0xf2cca3['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x4f0fc6={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4f0fc6=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x1fabf3=0x0;
_0x1fabf3<_0xf2cca3['touches']['length'];
_0x1fabf3++){
var _0x5680b2=_0xf2cca3['touches'][_0x1fabf3];
_0x5680b2&&this['touches']['push']({
'x':(_0x5680b2['clientX']-_0x4f0fc6['left'])/_0x14620c,'y':(_0x5680b2['clientY']-_0x4f0fc6['top'])/_0x21eb26
});

}
}
},'touchup':function(_0x55c44a){
var _0x3fac97=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x3fac97=ig['system']['scale']*(_0x3fac97/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x55c44a);
else{
this['lastEventUp']=_0x55c44a;
var _0x54aac5={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x54aac5=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x55c44a=(_0x55c44a['changedTouches'][0x0]['clientX']-_0x54aac5['left'])/_0x3fac97;
for(_0x3fac97=0x0;
_0x3fac97<this['touches']['length'];
_0x3fac97++)this['touches'][_0x3fac97]['x']>=_0x55c44a-0x28&&this['touches'][_0x3fac97]['x']<=_0x55c44a+0x28&&this['touches']['splice'](_0x3fac97,0x1);

}
}ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4049c5){

}
},'windowKeyDown':function(_0x531a75){
var _0x17a610=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5eed3a=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x17a610=ig['system']['scale']*(_0x17a610/ ig['system']['realWidth']),_0x5eed3a=ig['system']['scale']*(_0x5eed3a/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x1c31fc={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1c31fc=ig['system']['canvas']['getBoundingClientRect']());
_0x531a75=_0x531a75['changedTouches']?_0x531a75['changedTouches']:[_0x531a75];
for(var _0x25fa7f=0x0;
_0x25fa7f<_0x531a75['length'];
++_0x25fa7f){
for(var _0x370b9d=_0x531a75[_0x25fa7f],_0x220976='undefined'!=typeof _0x370b9d['identifier']?_0x370b9d['identifier']:'undefined'!=typeof _0x370b9d['pointerId']?_0x370b9d['pointerId']:0x1,_0x420e53=(_0x370b9d['clientX']-_0x1c31fc['left'])/_0x17a610,_0x370b9d=(_0x370b9d['clientY']-_0x1c31fc['top'])/_0x5eed3a,_0x3a8376=0x0;
_0x3a8376<this['touches']['length'];
++_0x3a8376)this['touches'][_0x3a8376]['identifier']==_0x220976&&this['touches']['splice'](_0x3a8376,0x1);
this['touches']['push']({
'x':_0x420e53,'y':_0x370b9d,'identifier':_0x220976
});

}for(_0x17a610=0x0;
_0x17a610<this['touches']['length'];
_0x17a610++);

}
},'windowKeyUp':function(_0x1a9cf2){
_0x1a9cf2='undefined'!=typeof _0x1a9cf2['identifier']?_0x1a9cf2['identifier']:'undefined'!=typeof _0x1a9cf2['pointerId']?_0x1a9cf2['pointerId']:0x1;
for(var _0x44edae=0x0;
_0x44edae<this['touches']['length'];
++_0x44edae)this['touches'][_0x44edae]['identifier']==_0x1a9cf2&&this['touches']['splice'](_0x44edae,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3c9764){

}
},'windowMove':function(_0x3eccd0){
var _0x9954b2=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3392c4=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x9954b2=ig['system']['scale']*(_0x9954b2/ ig['system']['realWidth']),_0x3392c4=ig['system']['scale']*(_0x3392c4/ ig['system']['realHeight']),_0x5e25f6={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5e25f6=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x4bfa5e='undefined'!=typeof _0x3eccd0['identifier']?_0x3eccd0['identifier']:'undefined'!=typeof _0x3eccd0['pointerId']?_0x3eccd0['pointerId']:0x1,_0x4dd1b3=0x0;
_0x4dd1b3<this['touches']['length'];
++_0x4dd1b3)if(this['touches'][_0x4dd1b3]['identifier']==_0x4bfa5e){
var _0xdb7b0c=(_0x3eccd0['clientY']-_0x5e25f6['top'])/_0x3392c4;
this['touches'][_0x4dd1b3]['x']=(_0x3eccd0['clientX']-_0x5e25f6['left'])/_0x9954b2;
this['touches'][_0x4dd1b3]['y']=_0xdb7b0c;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3ea98f){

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

},'initUnset':function(_0x4b0741,_0x15a158){
null===this['get'](_0x4b0741)&&this['set'](_0x4b0741,_0x15a158);

},'set':function(_0x408e94,_0x492968){
this['tempData'][_0x408e94]=JSON['stringify'](_0x492968);

},'setHighest':function(_0x484d0e,_0x310815){
_0x310815>this['getFloat'](_0x484d0e)&&this['set'](_0x484d0e,_0x310815);

},'get':function(_0xdc8d7d){
return'undefined'==typeof this['tempData'][_0xdc8d7d]?null:JSON['parse'](this['tempData'][_0xdc8d7d]);

},'getInt':function(_0x45c4e1){
return~~this['get'](_0x45c4e1);

},'getFloat':function(_0x44d9ad){
return parseFloat(this['get'](_0x44d9ad));

},'getBool':function(_0x3892a0){
return!!this['get'](_0x3892a0);

},'isSet':function(_0x1aa8de){
return null!==this['get'](_0x1aa8de);

},'remove':function(_0x44b05a){
delete this['tempData'][_0x44b05a];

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

}catch(_0x1ef089){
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

},'press':function(_0x4c2f40){
return ig['input']['pressed'](_0x4c2f40)||this['gamepad']&&this['gamepad']['press'](_0x4c2f40)?!0x0:!0x1;

},'held':function(_0x64de07){
return ig['input']['state'](_0x64de07)||this['gamepad']&&this['gamepad']['state'](_0x64de07)?!0x0:!0x1;

},'release':function(_0x4b9c41){
return ig['input']['released'](_0x4b9c41)||this['gamepad']&&this['gamepad']['released'](_0x4b9c41)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x4eb63f,_0x32d3ba,_0x5508ec,_0x2440d2,_0x18462c){
return _0x4eb63f['x']>_0x32d3ba+_0x2440d2||_0x4eb63f['x']<_0x32d3ba||_0x4eb63f['y']>_0x5508ec+_0x18462c||_0x4eb63f['y']<_0x5508ec?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x1e3999){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x12fa5f){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x12fa5f);

},'storageGet':function(_0x22d6f2){
return!this['localStorageSupport']?null:this['storage']['get'](_0x22d6f2);

},'storageSet':function(_0x49d1ef,_0x1e4373){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x49d1ef,_0x1e4373);

},'assert':function(_0x402cac,_0x288eaf,_0x1186e9){
if(_0x288eaf!==_0x1186e9)throw'actualValue:'+_0x288eaf+'\x20not\x20equal\x20to\x20testValue:'+_0x1186e9+'\x20at\x20'+_0x402cac;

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
'sound':0.5,'music':0.5
};

};
ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

};
ig['Game']['prototype']['loadAll']=function(){
var _0x40ceb9=this['storage']['get'](this['storageName']);
if(null===_0x40ceb9||'undefined'===typeof _0x40ceb9)_0x40ceb9=this['initData']();
for(var _0xe02462 in _0x40ceb9)this['sessionData'][_0xe02462]=_0x40ceb9[_0xe02462];
this['storage']['set'](this['storageName'],_0x40ceb9);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x1a4894=this['storage']['get'](this['storageName']),_0x115b03;
for(_0x115b03 in this['sessionData'])_0x1a4894[_0x115b03]=this['sessionData'][_0x115b03];
this['storage']['set'](this['storageName'],_0x1a4894);

};
ig['Game']['prototype']['load']=function(_0x13baa4){
return this['storage']['get'](this['storageName'])[_0x13baa4];

};
ig['Game']['prototype']['save']=function(_0x52ede3,_0x2d747c){
var _0x1293f7=this['storage']['get'](this['storageName']);
_0x1293f7[_0x52ede3]=_0x2d747c;
this['storage']['set'](this['storageName'],_0x1293f7);

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','backgroundImg':new ig['Image']('media/graphics/splash/background.png'),'loadingFrameImage':new ig['Image']('media/graphics/splash/loading_frame.png'),'loadingBarImage':new ig['Image']('media/graphics/splash/loading_bar.png'),'loadingBarSize':{
'x':0xd6,'y':0x15
},'init':function(_0x32f355,_0x5d5d5c){
this['parent'](_0x32f355,_0x5d5d5c);
ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
this['draw']();
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):(ig['splashLoader']=null,ig['system']['setGame'](MyGame));

},'tapToStartDiv':function(_0x105594){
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

}catch(_0x5b4163){
console['log'](_0x5b4163);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
ig['splashLoader']=null;
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x105594&&_0x105594();

});

}
},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop');
0x2>this['drawCheck']&&this['drawCheck']++;
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
if(!(0.15>this['_drawStatus'])){
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x2a62e5,_0x1240e0,_0x2f4f36;
_0x2a62e5=this['loadingFrameImage']['width'];
w2=this['loadingBarImage']['width'];
_0x1240e0=this['loadingFrameImage']['height'];
h2=this['loadingBarImage']['height'];
_0x2f4f36=0.5*ig['system']['width']-_0x2a62e5/0x2;
_0x2a62e5=(_0x2a62e5-w2)/0x2;
_0x1240e0=(_0x1240e0-h2)/0x2;
this['backgroundImg']['draw'](0x0,0x0);
this['loadingFrameImage']['draw'](_0x2f4f36,0x17c);
0.96<=this['_drawStatus']&&(this['_drawStatus']=0x1);
ig['system']['context']['drawImage'](this['loadingBarImage']['data'],0x0,0x0,w2*this['_drawStatus'],h2,_0x2f4f36+_0x2a62e5,0x17c+_0x1240e0,w2*this['_drawStatus'],h2);
ig['system']['context']['fillStyle']='#FFFFFF';
ig['system']['context']['textAlign']='center';
ig['system']['context']['font']='25pt\x20anja-eliane';
ig['system']['context']['fillText'](_STRINGS['Splash']['Loading'],ig['system']['width']/0x2,0x1c2);

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x218438){
for(var _0xefdd21=0x0;
_0xefdd21<this['length'];
++_0xefdd21)if(this[_0xefdd21]===_0x218438)return _0xefdd21;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x38512c=[],_0x12cb82=0x0;
_0x12cb82<this['tweens']['length'];
_0x12cb82++)this['tweens'][_0x12cb82]['update'](),this['tweens'][_0x12cb82]['complete']||_0x38512c['push'](this['tweens'][_0x12cb82]);
this['tweens']=_0x38512c;

}
};
ig['Entity']['prototype']['tween']=function(_0x1b6038,_0x57950b,_0x115802){
_0x1b6038=new ig['Tween'](this,_0x1b6038,_0x57950b,_0x115802);
this['tweens']['push'](_0x1b6038);
return _0x1b6038;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0xd42e9=0x0;
_0xd42e9<this['tweens']['length'];
_0xd42e9++)this['tweens'][_0xd42e9]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x4e0ea2=0x0;
_0x4e0ea2<this['tweens']['length'];
_0x4e0ea2++)this['tweens'][_0x4e0ea2]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x21ae56){
for(var _0x4141b1=0x0;
_0x4141b1<this['tweens']['length'];
_0x4141b1++)this['tweens'][_0x4141b1]['stop'](_0x21ae56);

};
ig['Tween']=function(_0x14c379,_0x5de33a,_0x1bd1da,_0x2e3b14){
var _0x430abd={

},_0xf894f4={

},_0x4255ed={

},_0x144467=0x0,_0x455acb=!0x1,_0x238f95=!0x1,_0x346757=!0x1;
this['duration']=_0x1bd1da;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x2e3b14);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x2c7a43){
_0x346757=_0x2c7a43;

};
this['initEnd']=function(_0xf61ca7,_0x523cf1,_0x40fa48){
if('object'!==typeof _0x523cf1[_0xf61ca7])_0x40fa48[_0xf61ca7]=_0x523cf1[_0xf61ca7];
else for(subprop in _0x523cf1[_0xf61ca7])_0x40fa48[_0xf61ca7]||(_0x40fa48[_0xf61ca7]={

}),this['initEnd'](subprop,_0x523cf1[_0xf61ca7],_0x40fa48[_0xf61ca7]);

};
this['initStart']=function(_0x5818fe,_0x358a59,_0x367686,_0x2d44c9){
if('object'!==typeof _0x367686[_0x5818fe])'undefined'!==typeof _0x358a59[_0x5818fe]&&(_0x2d44c9[_0x5818fe]=_0x367686[_0x5818fe]);
else for(subprop in _0x367686[_0x5818fe])_0x2d44c9[_0x5818fe]||(_0x2d44c9[_0x5818fe]={

}),'undefined'!==typeof _0x358a59[_0x5818fe]&&this['initStart'](subprop,_0x358a59[_0x5818fe],_0x367686[_0x5818fe],_0x2d44c9[_0x5818fe]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x144467=0x0;
-0x1==_0x14c379['tweens']['indexOf'](this)&&_0x14c379['tweens']['push'](this);
_0x238f95=!0x0;
_0x455acb=new ig['Timer']();
for(var _0x21b58b in _0x5de33a)this['initEnd'](_0x21b58b,_0x5de33a,_0xf894f4);
for(_0x21b58b in _0xf894f4)this['initStart'](_0x21b58b,_0xf894f4,_0x14c379,_0x430abd),this['initDelta'](_0x21b58b,_0x4255ed,_0x14c379,_0xf894f4);

};
this['initDelta']=function(_0x87244a,_0x163c73,_0x437a95,_0x55ab49){
if('object'!==typeof _0x55ab49[_0x87244a])_0x163c73[_0x87244a]=_0x55ab49[_0x87244a]-_0x437a95[_0x87244a];
else for(subprop in _0x55ab49[_0x87244a])_0x163c73[_0x87244a]||(_0x163c73[_0x87244a]={

}),this['initDelta'](subprop,_0x163c73[_0x87244a],_0x437a95[_0x87244a],_0x55ab49[_0x87244a]);

};
this['propUpdate']=function(_0x49d2f3,_0xd8d1ea,_0x49dd7b,_0x39ebe2,_0x1e0857){
if('object'!==typeof _0x49dd7b[_0x49d2f3])_0xd8d1ea[_0x49d2f3]='undefined'!=typeof _0x49dd7b[_0x49d2f3]?_0x49dd7b[_0x49d2f3]+_0x39ebe2[_0x49d2f3]*_0x1e0857:_0xd8d1ea[_0x49d2f3];
else for(subprop in _0x49dd7b[_0x49d2f3])this['propUpdate'](subprop,_0xd8d1ea[_0x49d2f3],_0x49dd7b[_0x49d2f3],_0x39ebe2[_0x49d2f3],_0x1e0857);

};
this['propSet']=function(_0x4eae75,_0x517a3a,_0x4f655d){
if('object'!==typeof _0x517a3a[_0x4eae75])_0x4f655d[_0x4eae75]=_0x517a3a[_0x4eae75];
else for(subprop in _0x517a3a[_0x4eae75])_0x4f655d[_0x4eae75]||(_0x4f655d[_0x4eae75]={

}),this['propSet'](subprop,_0x517a3a[_0x4eae75],_0x4f655d[_0x4eae75]);

};
this['update']=function(){
if(!_0x238f95)return!0x1;
if(this['delay']){
if(_0x455acb['delta']()<this['delay'])return;
this['delay']=0x0;
_0x455acb['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x633d5e=(_0x455acb['delta']()+_0x144467)/this['duration'],_0x633d5e=0x1<_0x633d5e?0x1:_0x633d5e,_0x5eb363=this['easing'](_0x633d5e);
for(property in _0x4255ed)this['propUpdate'](property,_0x14c379,_0x430abd,_0x4255ed,_0x5eb363);
if(0x1<=_0x633d5e){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x346757&&_0x346757['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x430abd)this['propSet'](property,_0x430abd,_0x14c379);
_0x144467=0x0;
_0x455acb['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x633d5e={

};
_0x5eb363={

};
ig['merge'](_0x633d5e,_0xf894f4);
ig['merge'](_0x5eb363,_0x430abd);
ig['merge'](_0x430abd,_0x633d5e);
ig['merge'](_0xf894f4,_0x5eb363);
for(property in _0xf894f4)this['initDelta'](property,_0x4255ed,_0x14c379,_0xf894f4);
_0x144467=0x0;
_0x455acb['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x455acb&&_0x455acb['delta']&&(_0x144467+=_0x455acb['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x455acb&&_0x455acb['reset']&&_0x455acb['reset']();

};
this['stop']=function(_0x15e417){
_0x15e417&&(this['loop']=this['complete']=this['paused']=!0x1,_0x144467+=_0x1bd1da,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x2eb033){
return _0x2eb033;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x3859a7){
return _0x3859a7*_0x3859a7;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0xf7e45f){
return-_0xf7e45f*(_0xf7e45f-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x16fc26){
return 0x1>(_0x16fc26*=0x2)?0.5*_0x16fc26*_0x16fc26:-0.5*(--_0x16fc26*(_0x16fc26-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x504af9){
return _0x504af9*_0x504af9*_0x504af9;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x3a3c30){
return--_0x3a3c30*_0x3a3c30*_0x3a3c30+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x4daaa7){
return 0x1>(_0x4daaa7*=0x2)?0.5*_0x4daaa7*_0x4daaa7*_0x4daaa7:0.5*((_0x4daaa7-=0x2)*_0x4daaa7*_0x4daaa7+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x58a6ce){
return _0x58a6ce*_0x58a6ce*_0x58a6ce*_0x58a6ce;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x16e169){
return-(--_0x16e169*_0x16e169*_0x16e169*_0x16e169-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x1847d3){
return 0x1>(_0x1847d3*=0x2)?0.5*_0x1847d3*_0x1847d3*_0x1847d3*_0x1847d3:-0.5*((_0x1847d3-=0x2)*_0x1847d3*_0x1847d3*_0x1847d3-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x4d22f1){
return _0x4d22f1*_0x4d22f1*_0x4d22f1*_0x4d22f1*_0x4d22f1;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x1f9ed6){
return(_0x1f9ed6-=0x1)*_0x1f9ed6*_0x1f9ed6*_0x1f9ed6*_0x1f9ed6+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x3beefb){
return 0x1>(_0x3beefb*=0x2)?0.5*_0x3beefb*_0x3beefb*_0x3beefb*_0x3beefb*_0x3beefb:0.5*((_0x3beefb-=0x2)*_0x3beefb*_0x3beefb*_0x3beefb*_0x3beefb+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x1700d3){
return-Math['cos'](_0x1700d3*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x4e0487){
return Math['sin'](_0x4e0487*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x3201d9){
return-0.5*(Math['cos'](Math['PI']*_0x3201d9)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x379412){
return 0x0==_0x379412?0x0:Math['pow'](0x2,0xa*(_0x379412-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x51eb63){
return 0x1==_0x51eb63?0x1:-Math['pow'](0x2,-0xa*_0x51eb63)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x30cae9){
return 0x0==_0x30cae9?0x0:0x1==_0x30cae9?0x1:0x1>(_0x30cae9*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x30cae9-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x30cae9-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0xb9c7b0){
return-(Math['sqrt'](0x1-_0xb9c7b0*_0xb9c7b0)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x5a3449){
return Math['sqrt'](0x1- --_0x5a3449*_0x5a3449);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x20f7dd){
return 0x1>(_0x20f7dd/=0.5)?-0.5*(Math['sqrt'](0x1-_0x20f7dd*_0x20f7dd)-0x1):0.5*(Math['sqrt'](0x1-(_0x20f7dd-=0x2)*_0x20f7dd)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x56c791){
var _0x437810,_0x479f95=0.1,_0x14827a=0.4;
if(0x0==_0x56c791)return 0x0;
if(0x1==_0x56c791)return 0x1;
_0x14827a||(_0x14827a=0.3);
!_0x479f95||0x1>_0x479f95?(_0x479f95=0x1,_0x437810=_0x14827a/0x4):_0x437810=_0x14827a/(0x2*Math['PI'])*Math['asin'](0x1/_0x479f95);
return-(_0x479f95*Math['pow'](0x2,0xa*(_0x56c791-=0x1))*Math['sin'](0x2*(_0x56c791-_0x437810)*Math['PI']/_0x14827a));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x516609){
var _0x3178d0,_0x3b6fa5=0.1,_0x5a29fe=0.4;
if(0x0==_0x516609)return 0x0;
if(0x1==_0x516609)return 0x1;
_0x5a29fe||(_0x5a29fe=0.3);
!_0x3b6fa5||0x1>_0x3b6fa5?(_0x3b6fa5=0x1,_0x3178d0=_0x5a29fe/0x4):_0x3178d0=_0x5a29fe/(0x2*Math['PI'])*Math['asin'](0x1/_0x3b6fa5);
return _0x3b6fa5*Math['pow'](0x2,-0xa*_0x516609)*Math['sin'](0x2*(_0x516609-_0x3178d0)*Math['PI']/_0x5a29fe)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x1f71ef){
var _0x356be1,_0x4a6a6c=0.1,_0x27503c=0.4;
if(0x0==_0x1f71ef)return 0x0;
if(0x1==_0x1f71ef)return 0x1;
_0x27503c||(_0x27503c=0.3);
!_0x4a6a6c||0x1>_0x4a6a6c?(_0x4a6a6c=0x1,_0x356be1=_0x27503c/0x4):_0x356be1=_0x27503c/(0x2*Math['PI'])*Math['asin'](0x1/_0x4a6a6c);
return 0x1>(_0x1f71ef*=0x2)?-0.5*_0x4a6a6c*Math['pow'](0x2,0xa*(_0x1f71ef-=0x1))*Math['sin'](0x2*(_0x1f71ef-_0x356be1)*Math['PI']/_0x27503c):0.5*_0x4a6a6c*Math['pow'](0x2,-0xa*(_0x1f71ef-=0x1))*Math['sin'](0x2*(_0x1f71ef-_0x356be1)*Math['PI']/_0x27503c)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x104958){
return _0x104958*_0x104958*(2.70158*_0x104958-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x500a6f){
return(_0x500a6f-=0x1)*_0x500a6f*(2.70158*_0x500a6f+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x2457f5){
return 0x1>(_0x2457f5*=0x2)?0.5*_0x2457f5*_0x2457f5*(3.5949095*_0x2457f5-2.5949095):0.5*((_0x2457f5-=0x2)*_0x2457f5*(3.5949095*_0x2457f5+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x2b9352){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x2b9352);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0xd5b3a2){
return(_0xd5b3a2/=0x1)<0x1/2.75?7.5625*_0xd5b3a2*_0xd5b3a2:_0xd5b3a2<0x2/2.75?7.5625*(_0xd5b3a2-=1.5/2.75)*_0xd5b3a2+0.75:_0xd5b3a2<2.5/2.75?7.5625*(_0xd5b3a2-=2.25/2.75)*_0xd5b3a2+0.9375:7.5625*(_0xd5b3a2-=2.625/2.75)*_0xd5b3a2+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x36efb1){
return 0.5>_0x36efb1?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x36efb1):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x36efb1-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x1beec3,_0x2c2362){
var _0x31fec4=_0x1beec3['length']-0x1,_0x5f3a89=_0x31fec4*_0x2c2362,_0x552689=Math['floor'](_0x5f3a89),_0x526c21=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x2c2362?_0x526c21(_0x1beec3[0x0],_0x1beec3[0x1],_0x5f3a89):0x1<_0x2c2362?_0x526c21(_0x1beec3[_0x31fec4],_0x1beec3[_0x31fec4-0x1],_0x31fec4-_0x5f3a89):_0x526c21(_0x1beec3[_0x552689],_0x1beec3[_0x552689+0x1>_0x31fec4?_0x31fec4:_0x552689+0x1],_0x5f3a89-_0x552689);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x23034c){
this['standing']=!0x1;
_0x23034c['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x23034c['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x23034c['collision']['slope']){
var _0x46c3ce=_0x23034c['collision']['slope'];
if(0x0<this['bounciness']){
var _0x106f72=this['vel']['x']*_0x46c3ce['nx']+this['vel']['y']*_0x46c3ce['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x46c3ce['nx']*_0x106f72)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x46c3ce['ny']*_0x106f72)*this['bounciness'];

}else _0x106f72=(this['vel']['x']*_0x46c3ce['x']+this['vel']['y']*_0x46c3ce['y'])/(_0x46c3ce['x']*_0x46c3ce['x']+_0x46c3ce['y']*_0x46c3ce['y']),this['vel']['x']=_0x46c3ce['x']*_0x106f72,this['vel']['y']=_0x46c3ce['y']*_0x106f72,_0x46c3ce=Math['atan2'](_0x46c3ce['x'],_0x46c3ce['y']),_0x46c3ce>this['slopeStanding']['min']&&_0x46c3ce<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x23034c['pos']['x'];
this['pos']['y']=_0x23034c['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x193221){
for(var _0x232e89=0x0;
_0x232e89<this['length'];
++_0x232e89)if(this[_0x232e89]===_0x193221)return _0x232e89;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x20ea9b){
this['_tweens']['push'](_0x20ea9b);

},'remove':function(_0x20c61f){
_0x20c61f=this['_tweens']['indexOf'](_0x20c61f);
-0x1!==_0x20c61f&&this['_tweens']['splice'](_0x20c61f,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x5c91a9=0x0,_0x4be4d3=null;
_0x5c91a9<this['_tweens']['length'];
)_0x4be4d3=this['_tweens'][_0x5c91a9],_0x4be4d3['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x4be4d3),_0x4be4d3['pause']()),_0x5c91a9++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x5643db=0x0;
_0x5643db<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x5643db]['resume'](),_0x5643db++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x1388f2,_0x50bb99){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x5b2d62=0x0;
for(_0x1388f2=void 0x0!==_0x1388f2?_0x1388f2:ig['game']['tweens']['now']();
_0x5b2d62<this['_tweens']['length'];
)this['_tweens'][_0x5b2d62]['update'](_0x1388f2)||_0x50bb99?_0x5b2d62++:this['_tweens']['splice'](_0x5b2d62,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x11f231){
this['_object']=_0x11f231;

},'to':function(_0x49e592,_0x9867ee){
this['_valuesEnd']=_0x49e592;
void 0x0!==_0x9867ee&&(this['_duration']=_0x9867ee);
return this;

},'start':function(_0x4612a0){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x4612a0?_0x4612a0:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x4b88a6 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x4b88a6]instanceof Array){
if(0x0===this['_valuesEnd'][_0x4b88a6]['length'])continue;
this['_valuesEnd'][_0x4b88a6]=[this['_object'][_0x4b88a6]]['concat'](this['_valuesEnd'][_0x4b88a6]);

}void 0x0!==this['_object'][_0x4b88a6]&&(this['_valuesStart'][_0x4b88a6]=this['_object'][_0x4b88a6],!0x1===this['_valuesStart'][_0x4b88a6]instanceof Array&&(this['_valuesStart'][_0x4b88a6]*=0x1),this['_valuesStartRepeat'][_0x4b88a6]=this['_valuesStart'][_0x4b88a6]||0x0);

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
var _0x4b5a80=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x4b5a80;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x2ecc35=0x0,_0x5782c2=this['_chainedTweens']['length'];
_0x2ecc35<_0x5782c2;
_0x2ecc35++)this['_chainedTweens'][_0x2ecc35]['stop']();

},'delay':function(_0x5e2078){
this['_delayTime']=_0x5e2078;
return this;

},'repeat':function(_0x416db8){
this['_repeat']=_0x416db8;
return this;

},'repeatDelay':function(_0xa751d4){
this['_repeatDelayTime']=_0xa751d4;
return this;

},'yoyo':function(_0x3c2a87){
this['_yoyo']=_0x3c2a87;
return this;

},'easing':function(_0x4e07c7){
this['_easingFunction']=_0x4e07c7;
return this;

},'interpolation':function(_0x5a7a14){
this['_interpolationFunction']=_0x5a7a14;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x1e4926){
this['_onStartCallback']=_0x1e4926;
return this;

},'onUpdate':function(_0x1e636a){
this['_onUpdateCallback']=_0x1e636a;
return this;

},'onComplete':function(_0x461d15){
this['_onCompleteCallback']=_0x461d15;
return this;

},'onStop':function(_0x23f97b){
this['_onStopCallback']=_0x23f97b;
return this;

},'onPause':function(_0xdb72d1){
this['_onPauseCallback']=_0xdb72d1;
return this;

},'onResume':function(_0x24a57f){
this['_onResumeCallback']=_0x24a57f;
return this;

},'update':function(_0x36d798){
var _0x41d2f3,_0x14dd93,_0x29adcd;
if(_0x36d798<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x14dd93=(_0x36d798-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x14dd93=0x1<_0x14dd93?0x1:_0x14dd93;
_0x29adcd=this['_easingFunction'](_0x14dd93);
for(_0x41d2f3 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x41d2f3]){
var _0x25b68c=this['_valuesStart'][_0x41d2f3]||0x0,_0x593564=this['_valuesEnd'][_0x41d2f3];
_0x593564 instanceof Array?this['_object'][_0x41d2f3]=this['_interpolationFunction'](_0x593564,_0x29adcd):('string'===typeof _0x593564&&(_0x593564='+'===_0x593564['charAt'](0x0)||'-'===_0x593564['charAt'](0x0)?_0x25b68c+parseFloat(_0x593564):parseFloat(_0x593564)),'number'===typeof _0x593564&&(this['_object'][_0x41d2f3]=_0x25b68c+(_0x593564-_0x25b68c)*_0x29adcd));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x29adcd);
if(0x1===_0x14dd93)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x41d2f3 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x41d2f3]&&(this['_valuesStartRepeat'][_0x41d2f3]=_valuesStartRepeat[_0x41d2f3]+parseFloat(_valuesEnd[_0x41d2f3])),this['_yoyo']&&(_0x14dd93=this['_valuesStartRepeat'][_0x41d2f3],this['_valuesStartRepeat'][_0x41d2f3]=this['_valuesEnd'][_0x41d2f3],this['_valuesEnd'][_0x41d2f3]=_0x14dd93),this['_valuesStart'][_0x41d2f3]=this['_valuesStartRepeat'][_0x41d2f3];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x36d798+this['_repeatDelayTime']:_0x36d798+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x36d798=0x0;
for(_0x41d2f3=this['_chainedTweens']['length'];
_0x36d798<_0x41d2f3;
_0x36d798++)this['_chainedTweens'][_0x36d798]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0xb1b483=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x373e45,_0x5a95a9){
var _0x31c0b5=_0x373e45['length']-0x1,_0x5433f6=_0x31c0b5*_0x5a95a9,_0x4be814=Math['floor'](_0x5433f6),_0x21f3b4=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x5a95a9?_0x21f3b4(_0x373e45[0x0],_0x373e45[0x1],_0x5433f6):0x1<_0x5a95a9?_0x21f3b4(_0x373e45[_0x31c0b5],_0x373e45[_0x31c0b5-0x1],_0x31c0b5-_0x5433f6):_0x21f3b4(_0x373e45[_0x4be814],_0x373e45[_0x4be814+0x1>_0x31c0b5?_0x31c0b5:_0x4be814+0x1],_0x5433f6-_0x4be814);

},'Bezier':function(_0x5bab06,_0x563442){
for(var _0x243c35=0x0,_0x1cc8f5=_0x5bab06['length']-0x1,_0x41bb00=Math['pow'],_0x56d949=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x498487=0x0;
_0x498487<=_0x1cc8f5;
_0x498487++)_0x243c35+=_0x41bb00(0x1-_0x563442,_0x1cc8f5-_0x498487)*_0x41bb00(_0x563442,_0x498487)*_0x5bab06[_0x498487]*_0x56d949(_0x1cc8f5,_0x498487);
return _0x243c35;

},'CatmullRom':function(_0x4a5871,_0x3325b1){
var _0x436bc5=_0x4a5871['length']-0x1,_0x5a60b1=_0x436bc5*_0x3325b1,_0x5d1431=Math['floor'](_0x5a60b1),_0x33cfbb=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x4a5871[0x0]===_0x4a5871[_0x436bc5]?(0x0>_0x3325b1&&(_0x5d1431=Math['floor'](_0x5a60b1=_0x436bc5*(0x1+_0x3325b1))),_0x33cfbb(_0x4a5871[(_0x5d1431-0x1+_0x436bc5)%_0x436bc5],_0x4a5871[_0x5d1431],_0x4a5871[(_0x5d1431+0x1)%_0x436bc5],_0x4a5871[(_0x5d1431+0x2)%_0x436bc5],_0x5a60b1-_0x5d1431)):0x0>_0x3325b1?_0x4a5871[0x0]-(_0x33cfbb(_0x4a5871[0x0],_0x4a5871[0x0],_0x4a5871[0x1],_0x4a5871[0x1],-_0x5a60b1)-_0x4a5871[0x0]):0x1<_0x3325b1?_0x4a5871[_0x436bc5]-(_0x33cfbb(_0x4a5871[_0x436bc5],_0x4a5871[_0x436bc5],_0x4a5871[_0x436bc5-0x1],_0x4a5871[_0x436bc5-0x1],_0x5a60b1-_0x436bc5)-_0x4a5871[_0x436bc5]):_0x33cfbb(_0x4a5871[_0x5d1431?_0x5d1431-0x1:0x0],_0x4a5871[_0x5d1431],_0x4a5871[_0x436bc5<_0x5d1431+0x1?_0x436bc5:_0x5d1431+0x1],_0x4a5871[_0x436bc5<_0x5d1431+0x2?_0x436bc5:_0x5d1431+0x2],_0x5a60b1-_0x5d1431);

},'Utils':{
'Linear':function(_0xc36824,_0x3df170,_0x76f75e){
return(_0x3df170-_0xc36824)*_0x76f75e+_0xc36824;

},'Bernstein':function(_0x430153,_0x143aaf){
var _0x34696e=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x34696e(_0x430153)/_0x34696e(_0x143aaf)/_0x34696e(_0x430153-_0x143aaf);

},'Factorial':function(_0x5afef4){
var _0x58b44b=0x1;
if(_0xb1b483[_0x5afef4])return _0xb1b483[_0x5afef4];
for(var _0x1bf94a=_0x5afef4;
0x1<_0x1bf94a;
_0x1bf94a--)_0x58b44b*=_0x1bf94a;
return _0xb1b483[_0x5afef4]=_0x58b44b;

},'CatmullRom':function(_0x41dcfa,_0x3a9119,_0x2c1cee,_0x24fac5,_0x4c0b70){
_0x41dcfa=0.5*(_0x2c1cee-_0x41dcfa);
_0x24fac5=0.5*(_0x24fac5-_0x3a9119);
var _0x515e77=_0x4c0b70*_0x4c0b70;
return(0x2*_0x3a9119-0x2*_0x2c1cee+_0x41dcfa+_0x24fac5)*_0x4c0b70*_0x515e77+(-0x3*_0x3a9119+0x3*_0x2c1cee-0x2*_0x41dcfa-_0x24fac5)*_0x515e77+_0x41dcfa*_0x4c0b70+_0x3a9119;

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

}var _0x5bdd05=getQueryVariable('webview');
if(_0x5bdd05)switch(_0x5bdd05){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x5bdd05=getQueryVariable('debug'))switch(_0x5bdd05){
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
'init':function(_0x75c075,_0x524888){
this['game']=_0x75c075;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x524888);

},'loadLevel':function(_0x2e7926){
for(var _0x5b8cb5 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x4ece99=ig['domHandler']['getElementById']('#'+_0x5b8cb5);
ig['domHandler']['hide'](_0x4ece99);

}this['currentLevel']=_0x2e7926;
this['game']['loadLevel'](this['levels'][_0x2e7926]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x23b4c1){
this['currentLevel']=_0x23b4c1;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x23b4c1]);
return!0x0;

},'append':function(_0x49f6e1){
newLevels=[];
return'object'===typeof _0x49f6e1?(_0x49f6e1['constructor']===[]['constructor']?newLevels=_0x49f6e1:newLevels[0x0]=_0x49f6e1,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x59da39){
var _0x4f110c=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x59da39&&(_0x4f110c=i);
return 0x0<=_0x4f110c?this['loadLevel'](_0x4f110c):!0x1;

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

},'isSet':function(_0x62975f){
return null!==this['get'](_0x62975f);

},'initUnset':function(_0x359057,_0x46d52e){
null===this['get'](_0x359057)&&this['set'](_0x359057,_0x46d52e);

},'get':function(_0x4016e1){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x4016e1));

}catch(_0x47e724){
return window['localStorage']['getItem'](_0x4016e1);

}
},'getInt':function(_0x1abb25){
return~~this['get'](_0x1abb25);

},'getFloat':function(_0x55d408){
return parseFloat(this['get'](_0x55d408));

},'getBool':function(_0x5a4512){
return!!this['get'](_0x5a4512);

},'key':function(_0x45c2bc){
return this['isCapable']()?window['localStorage']['key'](_0x45c2bc):null;

},'set':function(_0x5303a9,_0x418f6c){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x5303a9,JSON['stringify'](_0x418f6c));

}catch(_0x1e7d6d){
console['log'](_0x1e7d6d);

}
},'setHighest':function(_0x27b975,_0x2116b0){
_0x2116b0>this['getFloat'](_0x27b975)&&this['set'](_0x27b975,_0x2116b0);

},'remove':function(_0x5e43bc){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x5e43bc);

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

}catch(_0xfb1798){

}
},'requestFullscreen':function(){
var _0x292149=document['documentElement'];
_0x292149['requestFullscreen']?_0x292149['requestFullscreen']():_0x292149['webkitRequestFullscreen']?_0x292149['webkitRequestFullscreen']():_0x292149['mozRequestFullScreen']?_0x292149['mozRequestFullScreen']():_0x292149['msRequestFullscreen']?_0x292149['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x2be9ab){
var _0x45b100=ig['Fullscreen']['divs'],_0x117785;
for(_0x117785 in _0x45b100)_0x45b100=ig['domHandler']['getElementById']('#'+_0x117785),ig['domHandler']['hide'](_0x45b100);
return this['parent'](_0x2be9ab);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0xd6f9aa=ig['Fullscreen']['divs'],_0x3e30cc;
for(_0x3e30cc in _0xd6f9aa){
var _0x1929c3=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x10a1b8=ig['domHandler']['getElementById']('#'+_0x3e30cc),_0x3636b4=_0xd6f9aa[_0x3e30cc]['entity_pos_x'],_0x5c9e2b=_0xd6f9aa[_0x3e30cc]['entity_pos_y'],_0x2fc8e3=_0xd6f9aa[_0x3e30cc]['width'],_0x3964f9=_0xd6f9aa[_0x3e30cc]['height'],_0x2cd824=ig['domHandler']['getElementById']('#canvas'),_0x23a1b9=ig['domHandler']['getOffsets'](_0x2cd824);
ig['ua']['mobile']?(_0x2cd824=_0x23a1b9['left'],_0x23a1b9=_0x23a1b9['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x3636b4=Math['floor'](_0x2cd824+_0x3636b4*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x5c9e2b=Math['floor'](_0x23a1b9+_0x5c9e2b*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x2fc8e3=Math['floor'](_0x2fc8e3*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3964f9=Math['floor'](_0x3964f9*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x3636b4=Math['floor'](_0x3636b4*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5c9e2b=Math['floor'](_0x5c9e2b*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2fc8e3=Math['floor'](_0x2fc8e3*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3964f9=Math['floor'](_0x3964f9*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x2cd824=_0x23a1b9['left'],_0x23a1b9=_0x23a1b9['top'],_0x3636b4=Math['floor'](_0x2cd824+_0x3636b4*_0x1929c3)+'px',_0x5c9e2b=Math['floor'](_0x23a1b9+_0x5c9e2b*_0x1929c3)+'px',_0x2fc8e3=Math['floor'](_0x2fc8e3*_0x1929c3)+'px',_0x3964f9=Math['floor'](_0x3964f9*_0x1929c3)+'px');
ig['domHandler']['css'](_0x10a1b8,{
'float':'left','position':'absolute','left':_0x3636b4,'top':_0x5c9e2b,'width':_0x2fc8e3,'height':_0x3964f9,'z-index':0x3
});
_0xd6f9aa[_0x3e30cc]['font-size']&&ig['domHandler']['css'](_0x10a1b8,{
'font-size':_0xd6f9aa[_0x3e30cc]['font-size']*_0x1929c3+'px'
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0x2710,'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0xf43a02,_0x27a149,_0x1a4675){
this['parent'](_0xf43a02,_0x27a149,_0x1a4675);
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

},'show':function(){
this['identifier']='fullscreen-button-layer';
var _0x4c63b8=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x4c63b8&&ig['domHandler']['show'](_0x4c63b8);

},'hide':function(){
this['identifier']='fullscreen-button-layer';
var _0x4a6715=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x4a6715&&ig['domHandler']['hide'](_0x4a6715);

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0x268c78=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x268c78?(ig['domHandler']['show'](_0x268c78),ig['domHandler']['attr'](_0x268c78,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(){
this['parent']();
this['isReady']&&(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x26ac48=this['identifier'],_0x777874=this['invisImagePath'],_0x511834=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x511834,'id',_0x26ac48);
ig['domHandler']['attr'](_0x511834,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x2b46d1=ig['domHandler']['create']('a'),_0x4189b7=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x4189b7,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x4189b7,'src',_0x777874);
_0x777874=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x440ae7=ig['domHandler']['getElementById']('#canvas'),_0x1609a5=ig['domHandler']['getOffsets'](_0x440ae7),_0x440ae7=_0x1609a5['left'],_0x1609a5=_0x1609a5['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x440ae7=Math['floor'](_0x440ae7+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1609a5=Math['floor'](_0x1609a5+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x1f4214=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x777874=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x440ae7=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1609a5=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1f4214=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x777874=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x440ae7=ig['domHandler']['getElementById']('#canvas'),_0x1609a5=ig['domHandler']['getOffsets'](_0x440ae7),_0x440ae7=_0x1609a5['left'],_0x1609a5=_0x1609a5['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x440ae7=Math['floor'](_0x440ae7+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1609a5=Math['floor'](_0x1609a5+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1f4214=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x777874=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x440ae7=Math['floor'](_0x440ae7+this['pos']['x']*_0x777874)+'px',_0x1609a5=Math['floor'](_0x1609a5+this['pos']['y']*_0x777874)+'px',_0x1f4214=Math['floor'](this['size']['x']*_0x777874)+'px',_0x777874=Math['floor'](this['size']['y']*_0x777874)+'px');
ig['domHandler']['css'](_0x511834,{
'float':'left','position':'absolute','left':_0x440ae7,'top':_0x1609a5,'width':_0x1f4214,'height':_0x777874,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x511834,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x2b46d1,_0x4189b7);
ig['domHandler']['appendChild'](_0x511834,_0x2b46d1);
ig['domHandler']['appendToBody'](_0x511834);
ig['Fullscreen']['divs'][_0x26ac48]={

};
ig['Fullscreen']['divs'][_0x26ac48]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x26ac48]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x26ac48]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x26ac48]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x37c2a8,_0x454c60,_0x57bfc2,_0x26897a){
this['r']=_0x37c2a8||0x0;
this['g']=_0x454c60||0x0;
this['b']=_0x57bfc2||0x0;
this['a']=_0x26897a||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x473bfa=this['r']['toString'](0x10),_0x2434a8=this['g']['toString'](0x10),_0xa207b9=this['b']['toString'](0x10);
0x2>_0x473bfa['length'];
)_0x473bfa='0'+_0x473bfa;
for(;
0x2>_0x2434a8['length'];
)_0x2434a8='0'+_0x2434a8;
for(;
0x2>_0xa207b9['length'];
)_0xa207b9='0'+_0xa207b9;
return'#'+_0x473bfa+_0x2434a8+_0xa207b9;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0xe3f30b,_0x3b9b1f,_0x1b68c3){
this['parent'](_0xe3f30b,_0x3b9b1f,_0x1b68c3);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0xe3f30b=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x3b9b1f=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0xe3f30b['chain'](_0x3b9b1f);
_0xe3f30b['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x7336df){
for(k in dynamicClickableEntityDivs)if(k==_0x7336df)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x18b9f9,_0x54dfc1,_0x391301){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x18b9f9)?(ig['game']['showOverlay']([_0x18b9f9]),$('#'+_0x18b9f9)['find']('[href]')['attr']('href',_0x54dfc1)):this['createClickableOutboundLayer'](_0x18b9f9,_0x54dfc1,'media/graphics/misc/invisible.png',_0x391301));

},'createClickableOutboundLayer':function(_0x1ad3e4,_0x210d92,_0x1832c3,_0x36ff4d){
var _0x38cc2d=ig['$new']('div');
_0x38cc2d['id']=_0x1ad3e4;
document['body']['appendChild'](_0x38cc2d);
_0x38cc2d=$('#'+_0x38cc2d['id']);
_0x38cc2d['css']('float','left');
_0x38cc2d['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x179264=window['innerHeight']/mobileHeight,_0x53526c=window['innerWidth']/mobileWidth;
_0x38cc2d['css']('left',this['pos']['x']*_0x53526c);
_0x38cc2d['css']('top',this['pos']['y']*_0x179264);
_0x38cc2d['css']('width',this['size']['x']*_0x53526c);
_0x38cc2d['css']('height',this['size']['y']*_0x179264);

}else _0x179264=w/0x2-destW/0x2,_0x53526c=h/0x2-destH/0x2,console['log'](_0x179264,_0x53526c),_0x38cc2d['css']('left',_0x179264+this['pos']['x']*multiplier),_0x38cc2d['css']('top',_0x53526c+this['pos']['y']*multiplier),_0x38cc2d['css']('width',this['size']['x']*multiplier),_0x38cc2d['css']('height',this['size']['y']*multiplier);
_0x36ff4d?_0x38cc2d['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x210d92+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1832c3+'\x27></a>'):_0x38cc2d['html']('<a\x20href=\x27'+_0x210d92+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1832c3+'\x27></a>');
dynamicClickableEntityDivs[_0x1ad3e4]={

};
dynamicClickableEntityDivs[_0x1ad3e4]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x1ad3e4]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x1ad3e4]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x1ad3e4]['entity_pos_y']=this['pos']['y'];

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
BUTTON_OVER_SCALE=0.95;
BUTTON_CLICKING_SCALE=0.9;
EntityButton=ig['Entity']['extend']({
'zIndex':0x2328,'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'visible':!0x0,'isEnabled':!0x0,'isClicking':!0x1,'btnCallback':null,'init':function(_0x550da0,_0x441b0a,_0x4e8bc8){
this['parent'](_0x550da0,_0x441b0a,_0x4e8bc8);
this['btnCallback']=_0x4e8bc8['btnCallback'];

},'clicked':function(){
if(!this['isEnabled'])return!0x1;
ig['soundHandler']['sfxPlayer']['stop']('buttonRelease');
ig['soundHandler']['sfxPlayer']['play']('buttonClick');
this['isClicking']=!0x0;
this['currentAnim']&&(this['currentAnim']['scale']={
'x':BUTTON_CLICKING_SCALE,'y':BUTTON_CLICKING_SCALE
});
ig['ua']['mobile']&&(this['mouseOver']=!0x0);
return!0x0;

},'clicking':function(){

},'leave':function(){
this['mouseOver']=!0x1;
this['currentAnim']&&(this['currentAnim']['scale']={
'x':0x1,'y':0x1
});
if(!this['isClicking'])return!0x1;
ig['soundHandler']['sfxPlayer']['stop']('buttonClick');
ig['soundHandler']['sfxPlayer']['play']('buttonRelease');
this['isClicking']=!0x1;
return!0x0;

},'over':function(){
if(!ig['ua']['mobile'])return this['mouseOver']=!0x0,this['currentAnim']&&(this['currentAnim']['scale']={
'x':BUTTON_OVER_SCALE,'y':BUTTON_OVER_SCALE
}),!0x0;

},'released':function(){
if(!this['isClicking'])return!0x1;
this['currentAnim']&&(this['currentAnim']['scale']={
'x':this['mouseOver']?BUTTON_OVER_SCALE:0x1,'y':this['mouseOver']?BUTTON_OVER_SCALE:0x1
});
ig['soundHandler']['sfxPlayer']['stop']('buttonClick');
ig['soundHandler']['sfxPlayer']['play']('buttonRelease');
this['isClicking']=!0x1;
'function'==typeof this['btnCallback']&&this['btnCallback']();
return!0x0;

},'update':function(){
this['parent']();

},'handleButtonScale':function(_0x2279b4){
var _0x2a0dbc=0x1,_0x100c8d=0x1;
if(!this['isEnabled'])return{
'x':_0x2a0dbc,'y':_0x100c8d
};
if(this['mouseOver']){
var _0x3226df=ig['system']['scale'],_0x40ff3c=this['pos']['x']+this['size']['x']/0x2,_0x29f735=this['pos']['y']+this['size']['y']/0x2;
_0x2279b4['translate'](_0x40ff3c*_0x3226df,_0x29f735*_0x3226df);
_0x2a0dbc=this['isClicking']?BUTTON_CLICKING_SCALE:BUTTON_OVER_SCALE;
_0x100c8d=this['isClicking']?BUTTON_CLICKING_SCALE:BUTTON_OVER_SCALE;
_0x2279b4['scale'](_0x2a0dbc,_0x100c8d);
_0x2279b4['translate'](-_0x40ff3c*_0x3226df,-_0x29f735*_0x3226df);

}return{
'x':_0x2a0dbc,'y':_0x100c8d
};

},'draw':function(){
if(this['visible']){
var _0x45c70e=ig['system']['context'];
_0x45c70e['save']();
this['handleButtonScale'](_0x45c70e);
this['parent']();
_0x45c70e['restore']();

}
},'previousEnable':!0x0,'setVisible':function(_0x564a2a){
(this['visible']=_0x564a2a)?(this['isEnabled']=this['previousEnable']||!0x0,this['previousEnable']=null):(this['previousEnable']=this['isEnabled'],this['isEnabled']=!0x1);

},'enable':function(){
this['isEnabled']=!0x0;

},'disable':function(){
this['isEnabled']=!0x1;

},'appear':function(){
this['visible']=!0x0;
this['currentAnim']&&(this['currentAnim']['useAnimationScaling']=!0x0,this['currentAnim']['scale']={
'x':0.2,'y':0.2
},this['tween']({
'currentAnim':{
'scale':{
'x':1.1,'y':1.1
}
}
},0.2,{
'onComplete':function(){
this['currentAnim']['useAnimationScaling']=!0x1;
this['setVisible'](!0x0);

}['bind'](this)
})['start']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x177b99){
this['pos']=new Vector2(_0x177b99['pos']['x'],_0x177b99['pos']['y']);
this['size']=new Vector2(_0x177b99['size']['x'],_0x177b99['size']['y']);
var _0x4d7285='more-games',_0x503518='www.google.com',_0x185cd6=!0x1;
_0x177b99['div_layer_name']&&(_0x4d7285=_0x177b99['div_layer_name']);
_0x177b99['link']&&(_0x503518=_0x177b99['link']);
_0x177b99['newWindow']&&(_0x185cd6=_0x177b99['newWindow']);
this['createClickableLayer'](_0x4d7285,_0x503518,_0x185cd6);

},'createClickableLayer':function(_0x28a1e0,_0xf9f17b,_0xe92843){
this['identifier']=_0x28a1e0;
var _0x5e53bf=ig['domHandler']['getElementById']('#'+_0x28a1e0);
_0x5e53bf?(ig['domHandler']['show'](_0x5e53bf),ig['domHandler']['attr'](_0x5e53bf,'href',_0xf9f17b)):this['createClickableOutboundLayer'](_0x28a1e0,_0xf9f17b,this['invisImagePath'],_0xe92843);

},'update':function(_0x2f5fe5,_0x138451){
this['pos']['x']===_0x2f5fe5&&this['pos']['y']===_0x138451||(this['pos']['x']=_0x2f5fe5,this['pos']['y']=_0x138451,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'createClickableOutboundLayer':function(_0x54350f,_0x3c0fa8,_0x1d702a,_0x5a141c){
var _0xb140b7=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0xb140b7,'id',_0x54350f);
var _0x4b7284=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0xb140b7,'mousedown',function(_0x436a3d){
_0x436a3d['preventDefault']();

});
_0x5a141c?(ig['domHandler']['attr'](_0x4b7284,'href',_0x3c0fa8),ig['domHandler']['attr'](_0x4b7284,'target','_blank')):ig['domHandler']['attr'](_0x4b7284,'href',_0x3c0fa8);
_0x3c0fa8=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x3c0fa8,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x3c0fa8,'src',_0x1d702a);
_0x1d702a=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x5a141c=ig['domHandler']['getElementById']('#canvas');
var _0x4baa05=ig['domHandler']['getOffsets'](_0x5a141c);
_0x5a141c=_0x4baa05['left'];
_0x4baa05=_0x4baa05['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag']){
_0x5a141c=Math['floor'](_0x5a141c+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px';
var _0x4baa05=Math['floor'](_0x4baa05+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x472004=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px';
_0x1d702a=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';

}else _0x5a141c=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4baa05=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x472004=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1d702a=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x5a141c=ig['domHandler']['getElementById']('#canvas'),_0x4baa05=ig['domHandler']['getOffsets'](_0x5a141c),_0x5a141c=_0x4baa05['left'],_0x4baa05=_0x4baa05['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x5a141c=Math['floor'](_0x5a141c+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4baa05=Math['floor'](_0x4baa05+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x472004=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1d702a=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x5a141c=Math['floor'](_0x5a141c+this['pos']['x']*_0x1d702a)+'px',_0x4baa05=Math['floor'](_0x4baa05+this['pos']['y']*_0x1d702a)+'px',_0x472004=Math['floor'](this['size']['x']*_0x1d702a)+'px',_0x1d702a=Math['floor'](this['size']['y']*_0x1d702a)+'px');
ig['domHandler']['css'](_0xb140b7,{
'float':'left','position':'absolute','left':_0x5a141c,'top':_0x4baa05,'width':_0x472004,'height':_0x1d702a,'z-index':0x3
});
ig['domHandler']['addEvent'](_0xb140b7,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x4b7284,_0x3c0fa8);
ig['domHandler']['appendChild'](_0xb140b7,_0x4b7284);
ig['domHandler']['appendToBody'](_0xb140b7);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x54350f]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x54350f]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x54350f]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x54350f]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x54350f]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x53a504,_0x2b0f47,_0x485e7b){
this['parent'](_0x53a504,_0x2b0f47,_0x485e7b);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x485e7b&&_0x485e7b['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x485e7b['div_layer_name']?_0x485e7b['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x2985e9=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x2985e9);

},'hide':function(){
var _0x3c1367=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x3c1367);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x12d5c0,_0x4d63f1,_0x175467){
this['parent'](_0x12d5c0,_0x4d63f1,_0x175467);
if(_0x175467)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x12d5c0=_0x175467['div_layer_name'],console['log']('settings.centralize:',_0x175467['centralize']),_0x175467['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x12d5c0='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x12d5c0,'centralize':centralize
});

}catch(_0x507677){
console['log'](_0x507677);

}this['kill']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/games/ui/btn-moregame.png',0x57,0x59),'size':{
'x':0x57,'y':0x59
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x5bebdf,_0x4c76f6,_0x56244d){
this['parent'](_0x5bebdf,_0x4c76f6,_0x56244d);
ig['global']['wm']||(this['div_layer_name']=_0x56244d['div_layer_name']?_0x56244d['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill'](),this['reAnchorPosition'](ENTITY_ANCHOR['CENTER']),this['posY0']=this['pos']['y']);

},'previousPos':{
'x':0x0,'y':0x0
},'update':function(){
this['parent']();
this['previousPos']['x']!=this['pos']['x']&&this['previousPos']['y']!=this['pos']['y']&&(this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']),this['previousPos']={
'x':this['pos']['x'],'y':this['pos']['y']
});

},'show':function(){
var _0x466185=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x466185&&ig['domHandler']['show'](_0x466185);

},'hide':function(){
var _0x3ec0e6=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x3ec0e6&&ig['domHandler']['hide'](_0x3ec0e6);

},'clicked':function(){
this['parent']()&&console['log']('clicked\x20function');

},'released':function(){
this['parent']()&&console['log']('released\x20function');

},'enable':function(){
this['isEnabled']=!0x0;
this['show']();

},'disable':function(){
this['isEnabled']=!0x1;
this['hide']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.debug-controller')['requires']('impact.game','impact.entity','impact.input')['defines'](function(){
_DEBUG={

};
window['dlog']=function(){
_DEBUG['Log']&&console['log']['apply'](console,arguments);

};
window['unlockAll']=function(){
ig['game']['sessionData']['currentEpisode']=0x63;
for(var _0x4f475e=0x0;
0x4>_0x4f475e;
_0x4f475e++)ig['game']['sessionData']['EPISODE_'+_0x4f475e]['currentLevel']=0x63;
dlog('UnlockAll\x20Data...',ig['game']['sessionData']);
ig['game']['saveAll']();

};
LevelDebug={
'entities':[{
'type':'EntityLevelDebugController','x':0x0,'y':0x0
}],'layer':[]
};
EntityLevelDebugController=ig['Entity']['extend']({
'init':function(_0x5eadf5,_0x5368db,_0x1fcfef){
this['parent'](_0x5eadf5,_0x5368db,_0x1fcfef);
ig['game']['spawnEntity'](EntityDirection,0.5*ig['system']['width'],0.8*ig['system']['height'],{

});

},'draw':function(){
this['parent']();
var _0x31ad20=ig['system']['context'];
_0x31ad20['save']();
_0x31ad20['restore']();

}
});
ig['Game']['inject']({
'loadLevel':function(_0x54ed9a){
_DEBUG['LoadLevelDebug']&&(_0x54ed9a=LevelDebug);
this['parent'](_0x54ed9a);
_DEBUG['Enabled']&&(this['debugController']=this['spawnEntity'](EntityDebugController,0x0,0x0));

}
});
ig['Entity']['inject']({
'debugColor':'rgba(255,255,255,0.25)','draw':function(){
this['parent']();
if(_DEBUG['DrawDebug']){
var _0x490ddc=ig['system']['context'];
_0x490ddc['save']();
_0x490ddc['fillStyle']='rgba(255,255,255,1)';
this['basePos']?_0x490ddc['fillRect'](this['basePos']['x']-0x2,this['basePos']['y']-0x2,0x4,0x4):_0x490ddc['fillRect'](this['pos']['x']-0x2,this['pos']['y']-0x2,0x4,0x4);
_0x490ddc['restore']();

}
}
});
EntityDebugController=ig['Entity']['extend']({
'ignorePause':!0x0,'zIndex':0x186a0,'init':function(_0x90582b,_0xccf82a,_0x8a1982){
this['parent'](_0x90582b,_0xccf82a,_0x8a1982);
dlog('Current\x20type:\x20'+(ig['ua']['mobile']?'MOBI':'PC'));
this['initControl']();
dlog('Input:\x20unlockAll()\x20to\x20unlock\x20all\x20level');

},'totalEntities':function(){
dlog('Current\x20Entities:\x20',ig['game']['entities']);

},'controlArr':{

},'addNewControl':function(_0x218be9,_0x191ea6,_0x3f8b17){
var _0x3abd12=ig['KEY'][_0x218be9];
if(void 0x0===_0x3abd12)throw'Invalid\x20key\x20code!';
if(void 0x0!==this['controlArr'][_0x3abd12])throw'Key\x20code\x20implemented!';
ig['input']['bind'](_0x3abd12,_0x218be9);
_0x3f8b17='Press\x20'+_0x218be9+'\x20for:\x20'+_0x3f8b17;
this['controlArr'][_0x3abd12]={
'keyName':_0x218be9,'callback':_0x191ea6,'description':_0x3f8b17
};
dlog(_0x3f8b17);

},'initControl':function(){
var _0xd8611f=ig['game']['getEntitiesByType'](EntityGameAreaV2)[0x0],_0x4f4784=ig['game']['getEntitiesByType'](EntityLevelEditorController)[0x0];
this['addNewControl']('DIVIDE',function(){
this['totalEntities']();

}['bind'](this),'Show\x20Total\x20Entities');
this['addNewControl']('MULTIPLY',function(){
var _0x4975d8=ig['game']['getEntitiesByType'](EntityGameController)[0x0];
_0x4975d8&&_0x4975d8['updateScore'](0xa);

}['bind'](this),'Add\x20Progress\x20bar');
this['addNewControl']('SUBSTRACT',function(){
_0xd8611f&&(_0xd8611f['_shiftRow'](-0x1),_0xd8611f['_updateTilePosition']());
_0x4f4784;
_0x4f4784&&_0x4f4784['_shiftRow'](-0x1);

}['bind'](this),'Decrease\x20Row');
this['addNewControl']('ADD',function(){
_0xd8611f&&(_0xd8611f['_shiftRow'](0x1),_0xd8611f['_updateTilePosition']());
_0x4f4784&&_0x4f4784['_shiftRow'](0x1);

}['bind'](this),'Increase\x20Row');
this['addNewControl']('NUMPAD_1',function(){
_0xd8611f&&_0xd8611f['switchState'](GAME_AREA_STATE['GAMEOVER'],{
'isWin':!0x1
});

}['bind'](this),'Show\x20Gameover');
this['addNewControl']('NUMPAD_2',function(){
_0xd8611f&&_0xd8611f['switchState'](GAME_AREA_STATE['GAMEOVER'],{
'isWin':!0x0
});

}['bind'](this),'Show\x20Level\x20completed');
this['addNewControl']('NUMPAD_3',function(){
ig['game']['sessionData']['pwThunder']=0x5;
ig['game']['sessionData']['pwBom']=0x5;
ig['game']['sessionData']['pwStar']=0x5;
ig['game']['sessionData']['pwRainbow']=0x5;
ig['game']['saveAll']();
ig['game']['gameController']['onPowerUpUsed'](0x0,0x0);

}['bind'](this),'Get\x20Power\x20Up');
this['addNewControl']('NUMPAD_4',function(){
this['settingsMenu']?(this['settingsMenu']['kill'](),this['settingsMenu']=null):this['settingsMenu']=ig['game']['spawnEntity'](EntityPaused,0.5*ig['system']['width'],0.5*ig['system']['height'],{
'zIndex':ig['game']['gameController']['zIndex']+0x3e8
});

}['bind'](this),'Show\x20pause\x20menu');
this['addNewControl']('NUMPAD_5',function(){
var _0x180e92=ig['game']['getEntitiesByType'](EntityGameAreaV2)[0x0];
_0x180e92&&dlog(_0x180e92['tileMap']);

}['bind'](this),'Print\x20Current\x20Map');
this['addNewControl']('SPACE',function(){
ig['game']['director']['jumpTo'](LevelLevelEditor);

}['bind'](this),'Level\x20Editor');

},'handleControl':function(){
Object['keys'](this['controlArr'])['forEach'](function(_0x4885da){
_0x4885da=this['controlArr'][_0x4885da];
ig['input']['pressed'](_0x4885da['keyName'])&&'function'===typeof _0x4885da['callback']&&_0x4885da['callback']();

}['bind'](this));

},'update':function(){
void 0x0!==_DEBUG['ScaleTime']&&(ig['Timer']['timeScale']=_DEBUG['ScaleTime']);
ig['Entity']['_debugShowBoxes']=_DEBUG['DrawDebug'];
this['handleControl']();

},'draw':function(){
var _0x16cd86=ig['system']['context'];
_0x16cd86['save']();
_DEBUG['HitTest']&&(_0x16cd86['fillStyle']='rgba(255,0,255,0.5)',ig['game']['hitBox']&&_0x16cd86['fillRect'](ig['game']['hitBox']['x']-0.5*BUBBLE_SIZE,ig['game']['hitBox']['y']-0.5*BUBBLE_SIZE,BUBBLE_SIZE,BUBBLE_SIZE),ig['game']['hitBoxTarget']&&_0x16cd86['fillRect'](ig['game']['hitBoxTarget']['x']-0.5*BUBBLE_SIZE,ig['game']['hitBoxTarget']['y']-0.5*BUBBLE_SIZE,BUBBLE_SIZE,BUBBLE_SIZE));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.opening-shield')['requires']('impact.entity')['defines'](function(){
EntityOpeningShield=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x592178,_0x393da4,_0xce03ba){
this['parent'](_0x592178,_0x393da4,_0xce03ba);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x19d37c){
console['log'](_0x19d37c);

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
var _0x2f8c1a=ig['system']['context'];
_0x2f8c1a['save']();
var _0x3ab24c=ig['system']['width']/0x2,_0xfd5549=ig['system']['height']/0x2;
_0x2f8c1a['translate'](_0x3ab24c,_0xfd5549);
_0x2f8c1a['rotate'](this['move']*Math['PI']/0xb4);
_0x2f8c1a['beginPath']();
_0x2f8c1a['moveTo'](0x0,0x0);
for(var _0x4831b7=0x0,_0x53c6a0=0x1;
0x30>=_0x53c6a0;
_0x53c6a0+=0x1)_0x2f8c1a['lineTo'](0x0+0x320*Math['cos'](0x2*_0x53c6a0*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x53c6a0*Math['PI']/0x30)),_0x4831b7++,0x2==_0x4831b7&&(_0x4831b7=0x0,_0x2f8c1a['lineTo'](0x0,0x0));
_0x2f8c1a['translate'](-_0x3ab24c,-_0xfd5549);
_0x3ab24c=_0x2f8c1a['createRadialGradient'](_0x3ab24c,_0xfd5549,0x64,_0x3ab24c,_0xfd5549,0xfa);
_0x3ab24c['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x3ab24c['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x2f8c1a['fillStyle']=_0x3ab24c;
_0x2f8c1a['fill']();
_0x2f8c1a['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x1f9f3d,_0x470035,_0x57d2b3){
this['parent'](_0x1f9f3d,_0x470035,_0x57d2b3);

},'ready':function(){
!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&(this['initTimer']=new ig['Timer'](0.1));

},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4ce1c7){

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

}catch(_0x3df0f5){
console['log'](_0x3df0f5);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'drawKittyOpening':function(){
var _0xbc1d1e=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0xbc1d1e['addColorStop'](0x0,'#ffed94');
_0xbc1d1e['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0xbc1d1e;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x5e4042){
!ig['ua']['mobile']&&_0x5e4042['_isCircle']?0.5*Math['min'](_0x5e4042['size']['x'],_0x5e4042['size']['y'])>=ig['distance']({
'x':this['pos']['x']+0.5*this['size']['x'],'y':this['pos']['y']+0.5*this['size']['y']
},{
'x':_0x5e4042['pos']['x']+0.5*_0x5e4042['size']['x'],'y':_0x5e4042['pos']['y']+0.5*_0x5e4042['size']['y']
})&&this['objectArray']['push'](_0x5e4042):this['objectArray']['push'](_0x5e4042);

},'clickObject':function(_0x31a508){
this['isFirstPressed']&&'function'==typeof _0x31a508['clicked']&&(_0x31a508['clicked'](),this['addToClickedObjectList'](_0x31a508));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x31a508['clicking']&&_0x31a508['clicking']();
this['isReleased']&&'function'==typeof _0x31a508['released']&&(_0x31a508['released'](),this['removeFromClickedObjectList'](_0x31a508));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0xfe0156=null,_0x6adaa2=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x6adaa2&&(_0x6adaa2=this['objectArray'][a]['zIndex'],_0xfe0156=this['objectArray'][a]);
if(null!=_0xfe0156)null!=this['hoveringItem']?this['hoveringItem']!=_0xfe0156&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0xfe0156['over']&&_0xfe0156['over']()):'function'==typeof _0xfe0156['over']&&_0xfe0156['over'](),this['hoveringItem']=_0xfe0156,this['clickObject'](_0xfe0156),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0xfe0156=0x0;
_0xfe0156<this['clickedObjectList']['length'];
_0xfe0156++)_0x6adaa2=this['clickedObjectList'][_0xfe0156],'function'==typeof _0x6adaa2['releasedOutside']&&_0x6adaa2['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x2f5afe){
this['clickedObjectList']['push'](_0x2f5afe);

},'removeFromClickedObjectList':function(_0x5152ec){
for(var _0xbd2eac=[],_0x234364=0x0;
_0x234364<this['clickedObjectList']['length'];
_0x234364++){
var _0x1d802a=this['clickedObjectList'][_0x234364];
_0x1d802a!=_0x5152ec&&_0xbd2eac['push'](_0x1d802a);

}this['clickedObjectList']=_0xbd2eac;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x1,'y':0x1
},'init':function(_0x714845,_0x59ca3b,_0x1160c3){
this['parent'](_0x714845,_0x59ca3b,_0x1160c3);
ig['game']['getEntitiesByType'](EntityPointer)['length']&&this['kill']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x2f8393,_0x55633c,_0x18bb73){
this['parent'](_0x2f8393,_0x55633c,_0x18bb73);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x444add){
for(k in dynamicClickableEntityDivs)if(k==_0x444add)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x2d8fc9,_0x4bc5e8,_0x545c96){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x2d8fc9)?(ig['game']['showOverlay']([_0x2d8fc9]),$('#'+_0x2d8fc9)['find']('[href]')['attr']('href',_0x4bc5e8)):this['createClickableOutboundLayer'](_0x2d8fc9,_0x4bc5e8,'media/graphics/misc/invisible.png',_0x545c96));

},'createClickableOutboundLayer':function(_0xe3afab,_0x12aed5,_0x445b1b,_0x272e00){
var _0x4fcfa4=ig['$new']('div');
_0x4fcfa4['id']=_0xe3afab;
document['body']['appendChild'](_0x4fcfa4);
$('#'+_0x4fcfa4['id'])['css']('float','left');
$('#'+_0x4fcfa4['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x4fcfa4['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x4fcfa4['id'])['css']('position','absolute');
var _0x3d4db1=w/0x2-destW/0x2,_0x130348=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x4fcfa4['id'])['css']('left',this['pos']['x']),$('#'+_0x4fcfa4['id'])['css']('top',this['pos']['y'])):($('#'+_0x4fcfa4['id'])['css']('left',_0x3d4db1+this['pos']['x']*multiplier),$('#'+_0x4fcfa4['id'])['css']('top',_0x130348+this['pos']['y']*multiplier));
_0x272e00?$('#'+_0x4fcfa4['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x12aed5+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x445b1b+'\x27></a>'):$('#'+_0x4fcfa4['id'])['html']('<a\x20href=\x27'+_0x12aed5+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x445b1b+'\x27></a>');
dynamicClickableEntityDivs[_0xe3afab]={

};
dynamicClickableEntityDivs[_0xe3afab]['width']=$('#'+_0x4fcfa4['id'])['width']();
dynamicClickableEntityDivs[_0xe3afab]['height']=$('#'+_0x4fcfa4['id'])['height']();
dynamicClickableEntityDivs[_0xe3afab]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0xe3afab]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x52bd27=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x52bd27['length'];
i++)_0x52bd27[i]!=this&&(_0x52bd27[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x16e66b=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x16e66b['length'];
i++)_0x16e66b[i]!=this&&(_0x16e66b[i]['isSelected']=!0x1);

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
ig['module']('game.entities.controllers.controller')['requires']('impact.entity')['defines'](function(){
EntityController=ig['Entity']['extend']({
'childArr':[],'init':function(_0x12985f,_0x1eb17e,_0x627163){
this['parent'](_0x12985f,_0x1eb17e,_0x627163);
ig['game']['autoSort']=!0x0;
(this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0])||(this['pointer']=this['spawnEntity'](EntityPointerSelector,0x0,0x0));

},'appear':function(_0x239266){
void 0x0===_0x239266&&(_0x239266=ig['DIRECTION']['TOP']);
ig['game']['sortEntitiesDeferred']();
this['childArr']['forEach'](function(_0x440568){
ig['game']['checkEntityType'](_0x440568,EntityController)&&_0x440568['appear'](_0x239266);
ig['tweensController']['slideTween'](_0x440568,_0x239266);

}['bind'](this));

},'disappear':function(_0x1abd8b,_0x128304){
void 0x0===_0x128304&&(_0x128304=ig['DIRECTION']['TOP']);
this['childArr']['forEach'](function(_0x20716c,_0x32e754,_0x45f254){
if(!_0x20716c['skipDisappear']){
var _0x30257d=null;
_0x32e754!=_0x45f254['length']-0x1&&(_0x30257d=_0x1abd8b);
ig['game']['checkEntityType'](_0x20716c,EntityController)&&_0x20716c['disappear'](null,_0x128304);
ig['tweensController']['slideToTween'](_0x20716c,_0x128304,ig['system']['width'],-0x1,-0x1,_0x30257d);

}
}['bind'](this));

},'spawnEntity':function(_0xf3408,_0x410958,_0x486c44,_0x3d0111){
_0xf3408=ig['game']['spawnEntity'](_0xf3408,this['pos']['x']+_0x410958,this['pos']['y']+_0x486c44,_0x3d0111);
if(!_0x3d0111||_0x3d0111&&void 0x0===_0x3d0111['zIndex'])_0xf3408['zIndex']=this['zIndex']+0xa;
this['ignorePause']&&(_0xf3408['ignorePause']=!0x0);
this['childArr']['push'](_0xf3408);
return _0xf3408;

},'kill':function(){
if(this['childArr']){
for(var _0x2c9430=this['childArr']['length']-0x1;
0x0<=_0x2c9430;
_0x2c9430--)this['childArr']['pop']()['kill']();
this['childArr']=null;
this['parent']();

}
},'hack':function(_0x2bfa31){
this['childArr']['forEach'](function(_0x442f1f){
ig['game']['checkEntityType'](_0x442f1f,EntityController)&&_0x442f1f['hack'](_0x2bfa31);
_0x442f1f['pos']['y']+=_0x2bfa31;

}['bind'](this));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-simple')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSimple=EntityButton['extend']({
'_isCircle':!0x0,'init':function(_0x1a872f,_0x92a050,_0x2fd738){
this['parent'](_0x1a872f,_0x92a050,_0x2fd738);
this['addAnim']('idle',0x1,[0x0]);
this['reAnchorPosition'](ENTITY_ANCHOR['CENTER']);

}
});
EntityButtonPlay=EntityButtonSimple['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/games/ui/btn-play.png',0x86,0x8b),'size':new Vector2(0x86,0x8b),'init':function(_0x20d115,_0x479348,_0x29e5be){
this['parent'](_0x20d115,_0x479348,_0x29e5be);
this['posY0']=this['pos']['y'];

},'update':function(){
this['parent']();

}
});
EntityButtonSettings=EntityButtonSimple['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/games/ui/btn-settings.png',0x57,0x5a),'size':new Vector2(0x57,0x5a),'init':function(_0x31a9cf,_0x20f530,_0x1ca508){
this['parent'](_0x31a9cf,_0x20f530,_0x1ca508);
this['posY0']=this['pos']['y'];

},'update':function(){
this['parent']();

}
});
EntityButtonOK=EntityButtonSimple['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/games/ui/btn-ok.png',0xd2,0x5e),'size':new Vector2(0x94,0x2f),'offset':new Vector2(0x20,0x18),'_isCircle':!0x1
});
EntityButtonHome=EntityButtonSimple['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/games/ui/btn-home.png',0x3c,0x3e),'size':new Vector2(0x3c,0x3e)
});
EntityButtonReplay=EntityButtonSimple['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/games/ui/btn-replay.png',0x3c,0x3e),'size':new Vector2(0x3c,0x3e)
});
EntityButtonContinue=EntityButtonSimple['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/games/ui/btn-continue.png',0x3c,0x3e),'size':new Vector2(0x3c,0x3e)
});
EntityButtonPaused=EntityButtonSimple['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/games/ui/btn-paused.png',0x3c,0x3d),'size':new Vector2(0x3c,0x3d),'ignorePause':!0x0
});
EntityButtonBack=EntityButtonSimple['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/games/ui/btn-back.png',0x3c,0x3e),'size':new Vector2(0x3c,0x3e),'init':function(_0x9660d7,_0xc33654,_0x31e1ad){
this['parent'](_0x9660d7,_0xc33654,_0x31e1ad);
this['addAnim']('back',0x1,[0x0],!0x0);
this['addAnim']('home',0x1,[0x1],!0x0);
this['currentAnim']=this['anims']['back'];

}
});
EntityButtonDebug=EntityButtonSimple['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/games/ui/btn-unlock.png',0x3c,0x3d),'size':new Vector2(0x3c,0x3d)
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.ui')['requires']('impact.entity')['defines'](function(){
EntityUI=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'zIndex':0x2710,'visible':!0x0,'childArr':[],'init':function(_0x4d37ea,_0x2ffb01,_0x50f5a9){
this['parent'](_0x4d37ea,_0x2ffb01,_0x50f5a9);

},'update':function(){
this['parent']();

},'draw':function(){
if(!this['visible'])return!0x1;
this['parent']();
return!0x0;

},'setVisible':function(_0x5a8d78){
this['visible']=_0x5a8d78;

},'spawnEntity':function(_0x5c2d32,_0x4c57eb,_0x37747e,_0x277189){
_0x5c2d32=ig['game']['spawnEntity'](_0x5c2d32,this['pos']['x']+_0x4c57eb,this['pos']['y']+_0x37747e,_0x277189);
if(!_0x277189||_0x277189&&void 0x0===_0x277189['zIndex'])_0x5c2d32['zIndex']=this['zIndex']+0xa;
this['childArr']['push'](_0x5c2d32);
return _0x5c2d32;

},'kill':function(){
if(this['childArr']){
for(var _0x14586d=this['childArr']['length']-0x1;
0x0<=_0x14586d;
_0x14586d--)this['childArr']['pop']()['kill']();
this['childArr']=null;
this['parent']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.ui-simple')['requires']('game.entities.ui.ui')['defines'](function(){
EntityImageUI=EntityUI['extend']({
'image':null,'init':function(_0x2d3f45,_0x42a414,_0x2032ee){
this['parent'](_0x2d3f45,_0x42a414,_0x2032ee);
this['setupAnimPreloaded']();
this['reAnchorPosition'](ENTITY_ANCHOR['CENTER']);

},'setupAnimPreloaded':function(){
if(!this['image'])throw'No\x20Image\x20Found!';
this['animSheet']=new ig['AnimationSheet'](this['image']['path'],this['image']['width'],this['image']['height']);
this['addAnim']('idle',0x1,[0x0],!0x0);
this['currentAnim']=this['anims']['idle'];
this['size']['x']=this['animSheet']['width'];
this['size']['y']=this['animSheet']['height'];

}
});
EntityTitle=EntityUI['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/games/ui/logo.png',0x1e2,0x19c),'size':new Vector2(0x1e2,0x19c),'init':function(_0x4ef499,_0x1bc42c,_0x47f29f){
this['parent'](_0x4ef499,_0x1bc42c,_0x47f29f);
this['addAnim']('idle',0x1,[0x0]);
this['reAnchorPosition'](ENTITY_ANCHOR['CENTER']);

}
});
EntityIconMusic=EntityUI['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/games/ui/icon-music.png',0x46,0x46),'size':new Vector2(0x46,0x46),'init':function(_0x4a359f,_0x1391eb,_0x258caa){
this['parent'](_0x4a359f,_0x1391eb,_0x258caa);
this['addAnim']('idle',0x1,[0x0]);
this['reAnchorPosition'](ENTITY_ANCHOR['CENTER']);

}
});
EntityIconSFX=EntityUI['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/games/ui/icon-sfx.png',0x46,0x46),'size':new Vector2(0x46,0x46),'init':function(_0x2e4556,_0x25b948,_0x268095){
this['parent'](_0x2e4556,_0x25b948,_0x268095);
this['addAnim']('idle',0x1,[0x0]);
this['reAnchorPosition'](ENTITY_ANCHOR['CENTER']);

}
});
EntityBubbles=EntityUI['extend']({
'bubbles':[new ig['Image']('media/graphics/games/ui/home/4.png'),new ig['Image']('media/graphics/games/ui/home/5.png')],'init':function(_0x129f15,_0x1c838d,_0x27f077){
this['parent'](_0x129f15,_0x1c838d,_0x27f077);
this['setupAnim']();
this['angleSpeed']=Math['PI'];
ig['game']['sortEntitiesDeferred']();

},'setupAnim':function(){
var _0x6574db=this['bubbles'][this['id']];
this['animSheet']=new ig['AnimationSheet'](_0x6574db['path'],_0x6574db['width'],_0x6574db['height']);
this['addAnim']('idle',0.1,[0x0],!0x0);
this['currentAnim']=this['anims']['idle'];
this['size']['x']=this['animSheet']['width'];
this['size']['y']=this['animSheet']['height'];

},'update':function(){
this['parent']();
this['currentAnim']['angle']+=this['angleSpeed']*ig['system']['tick'];

}
});
EntityItems=EntityUI['extend']({
'bubbles':[new ig['Image']('media/graphics/games/ui/home/1.png'),new ig['Image']('media/graphics/games/ui/home/2.png'),new ig['Image']('media/graphics/games/ui/home/3.png'),new ig['Image']('media/graphics/games/ui/home/6.png')],'alpha':0x0,'init':function(_0x1d4b0f,_0x2b273c,_0x480517){
this['parent'](_0x1d4b0f,_0x2b273c,_0x480517);
this['setupAnim']();
this['currentAnim']['alpha']=0x0;
this['fadeIn']();
this['timer']=new ig['Timer'](this['time']);

},'setupAnim':function(){
var _0x94622d=this['bubbles'][this['id']];
this['animSheet']=new ig['AnimationSheet'](_0x94622d['path'],_0x94622d['width'],_0x94622d['height']);
this['addAnim']('idle',0.1,[0x0],!0x0);
this['currentAnim']=this['anims']['idle'];
this['size']['x']=this['animSheet']['width'];
this['size']['y']=this['animSheet']['height'];
this['posY0']=this['pos']['y'];

},'update':function(){
this['parent']();
this['pos']['y']=this['posY0']+0xa*Math['sin'](this['timer']['delta']());

},'fadeIn':function(){
this['tween']({
'currentAnim':{
'alpha':0x1
}
},0x1)['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.ui-text')['requires']('impact.entity','game.entities.ui.ui')['defines'](function(){
EntityUIText=EntityUI['extend']({
'text':'','size':{
'x':0x1,'y':0x1
},'alpha':0x1,'fontSize':0x18,'fontStyle':'frankfurt','fontWeight':'normal','fontColor':'rgb(85,\x2098,\x20112)','textAlign':'center','textBaseline':'middle','init':function(_0x1ced81,_0x26224b,_0x4587a5){
this['parent'](_0x1ced81,_0x26224b,_0x4587a5);

},'measureSize':function(_0x453986){
void 0x0===_0x453986&&(_0x453986=ig['system']['context'],_0x453986['save'](),_0x453986['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],this['measureSizeRestore']=!0x0);
var _0x1e1ab2=_0x453986['measureText'](this['text'])['width'],_0x5d10c0=_0x453986['measureText']('O')['width'];
this['size']['x']=_0x1e1ab2;
this['size']['y']=_0x5d10c0;
this['measureSizeRestore']&&(_0x453986['restore'](),this['measureSizeRestore']=!0x1);

},'draw':function(_0x30e193){
if(!this['visible'])return!0x1;
this['parent']();
_0x30e193['globalAlpha']=this['alpha'];
_0x30e193['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'];
_0x30e193['fillStyle']=this['fontColor'];
return!0x0;

}
});
EntityTextSimple=EntityUIText['extend']({
'draw':function(_0x436bea){
_0x436bea=ig['system']['context'];
_0x436bea['save']();
this['parent'](_0x436bea)&&(this['measureSize'](_0x436bea),_0x436bea['fillText'](this['text'],this['pos']['x'],this['pos']['y']));
_0x436bea['restore']();

}
});
EntityTextWithImageBackground=EntityUIText['extend']({
'image':null,'textPosPercent':{
'x':0x0,'y':0x0
},'fontStyle':'anja-eliane','init':function(_0x5d86c7,_0x4f9794,_0x195dee){
this['parent'](_0x5d86c7,_0x4f9794,_0x195dee);
this['setupAnimPreloaded']();
this['reAnchorPosition']();
this['_fontSize']=this['fontSize'];
this['textOffsetY']=0x0;

},'setupAnimPreloaded':function(){
if(!this['image'])throw'No\x20Image\x20Found!';
this['animSheet']=new ig['AnimationSheet'](this['image']['path'],this['image']['width'],this['image']['height']);
this['addAnim']('idle',0x1,[0x0],!0x0);
this['currentAnim']=this['anims']['idle'];
this['size']['x']=this['animSheet']['width'];
this['size']['y']=this['animSheet']['height'];

},'draw':function(){
var _0x12a6cd=ig['system']['context'];
_0x12a6cd['save']();
if(this['parent'](_0x12a6cd)){
this['clipping']?(_0x12a6cd['rect'](this['pos']['x']+0.2*this['size']['x'],this['pos']['y']+0.3*this['size']['y'],0.65*this['size']['x'],0.5*this['size']['y']),_0x12a6cd['clip']()):this['text']=Math['round'](this['text']);
var _0x255347=this['size']['x']*this['textPosPercent']['x'],_0x43f442=this['size']['y']*this['textPosPercent']['y'];
void 0x0!==this['maxChar']&&this['text']['toString']()['length']>=this['maxChar']&&(this['scaleSizeMaxChar']=!0x0);
this['scaleSizeMaxChar']&&(_0x255347=Math['round'](0.7*this['fontSize']),_0x12a6cd['font']=this['fontWeight']+'\x20'+_0x255347+'px\x20'+this['fontStyle'],_0x255347=this['size']['x']*this['textPosPercent']['x'],_0x43f442=this['size']['y']*(this['textPosPercent']['y']-0.03));
_0x12a6cd['textAlign']='center';
_0x12a6cd['fillText'](this['text'],this['pos']['x']+_0x255347,this['pos']['y']+_0x43f442+this['textOffsetY']);
_0x12a6cd['fillText'](this['previousText'],this['pos']['x']+_0x255347,this['pos']['y']+_0x43f442+this['textOffsetY']+this['previousTextOffsetY']);

}_0x12a6cd['restore']();

},'updateText':function(_0x190466){
if(this['clipping']){
this['previousText']=this['text'];
this['text']=_0x190466;
var _0x8ca514=0x0;
this['scaleSizeMaxChar']=!0x1;
this['previousText']!=this['text']&&(this['previousText']>this['text']?(_0x8ca514=0x19,this['previousTextOffsetY']=-0x19,void 0x0!==this['maxChar']&&this['previousText']['toString']()['length']>=this['maxChar']&&(this['scaleSizeMaxChar']=!0x0)):(_0x8ca514=-0x19,this['previousTextOffsetY']=0x19),this['textOffsetY']=0x0,this['tween']({
'textOffsetY':_0x8ca514,'useless':_0x8ca514
},0.1,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':function(){
this['previousTextOffsetY']=this['textOffsetY']=0x0;
this['previousText']='';
this['scaleSizeMaxChar']=!0x1;

}['bind'](this)
})['start']());

}else this['tween']({
'text':_0x190466
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':function(){
this['text']=_0x190466;

}['bind'](this)
})['start']();

}
});
EntityTextMultiLine=ig['Entity']['extend']({
'text':'test','textArr':[],'textAlign':'center','init':function(_0x4c9929,_0x463059,_0x42502f){
this['parent'](_0x4c9929,_0x463059,_0x42502f);
this['textArr']=this['text']['split']('\x0a');
this['size']['x']=_0x42502f['size']['x'];
this['size']['y']=_0x42502f['size']['y'];

},'draw':function(){
this['parent']();
var _0x21f7c4=ig['system']['context'];
_0x21f7c4['save']();
_0x21f7c4['fillStyle']='rgba(255,255,255,1)';
_0x21f7c4['textAlign']=this['textAlign'];
var _0x391e14=0x0;
switch(this['textAlign']){
case'center':_0x391e14=0.5;
break;
case'left':_0x391e14=0x0;

}_0x21f7c4['textBaseline']='middle';
_0x21f7c4['globalAlpha']=0x1;
var _0x1ee69d=0.9*this['size']['y'];
_0x21f7c4['font']=_0x1ee69d+'px\x20arial';
_0x1ee69d=_0x21f7c4['measureText'](this['text']);
_0x1ee69d={
'width':0x0
};
this['textArr']=this['text']['split']('\x0a');
for(var _0x2641a5=0x0;
_0x2641a5<this['textArr']['length'];
_0x2641a5++){
var _0x2a33c6=_0x21f7c4['measureText'](this['textArr'][_0x2641a5]);
_0x2a33c6['width']>_0x1ee69d['width']&&(_0x1ee69d=_0x2a33c6);

}_0x1ee69d=this['textSize']=0x19;
_0x21f7c4['font']=_0x1ee69d['floor']()+'px\x20arial';
for(_0x2641a5=0x0;
_0x2641a5<this['textArr']['length'];
_0x2641a5++)_0x21f7c4['fillText'](this['textArr'][_0x2641a5],this['pos']['x']+_0x391e14*this['size']['x'],this['pos']['y']+0.45*this['size']['y']+_0x2641a5*_0x1ee69d-0.5*(this['textArr']['length']-0x1)*_0x1ee69d);
_0x21f7c4['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.popup.popup')['requires']('game.entities.controllers.controller','game.entities.ui.ui','game.entities.ui.ui-text')['defines'](function(){
EntityPopupBackground=EntityUI['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/games/background/popup.png',0x1fc,0x135),'size':new Vector2(0x1fc,0x135),'init':function(_0x202085,_0x14e765,_0x56265c){
this['parent'](_0x202085,_0x14e765,_0x56265c);
this['addAnim']('idle',0x1,[0x0]);
this['reAnchorPosition'](ENTITY_ANCHOR['CENTER']);

}
});
EntityPopup=EntityController['extend']({
'image':new ig['Image']('media/graphics/games/background/popup.png'),'title':'','init':function(_0x177dbf,_0x550370,_0x3be584){
this['parent'](_0x177dbf,_0x550370,_0x3be584);
this['shadowBackground']=this['spawnEntity'](EntityShadowBackground,0x0,0x0,{
'zIndex':this['zIndex']-0x14
});
this['background']=this['spawnEntity'](EntityPopupBackground,0x0,0x0,{
'zIndex':this['zIndex']-0xa
});
this['titleText']=this['spawnEntity'](EntityTextSimple,0x0,0.5*-this['background']['size']['y'],{
'fontSize':0x50,'fontColor':'#FFD400','text':this['title']
});
ig['game']['disableItemUnderZIndex'](this['zIndex']);
ig['soundHandler']['sfxPlayer']['play']('endGame');

},'update':function(){
this['parent']();

},'kill':function(){
ig['game']['enableItemUnderZIndex'](this['zIndex']);
if('function'==typeof this['onKillCallback'])this['onKillCallback']();
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.slider')['requires']('impact.entity','game.entities.ui.ui')['defines'](function(){
EntitySliderBackground=EntityUI['extend']({
'ignorePause':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/games/ui/slider/background.png',0xc7,0x1d),'size':new Vector2(0xc7,0x1d),'init':function(_0x45cf8b,_0x10e6d8,_0x3fd31c){
this['parentEntity']&&(this['zIndex']=this['parentEntity']['zIndex']);
this['parent'](_0x45cf8b,_0x10e6d8,_0x3fd31c);
this['addAnim']('idle',0x1,[0x0]);
this['reAnchorPosition'](ENTITY_ANCHOR['CENTER']);

},'update':function(){
this['parentEntity']&&(this['pos']['x']=this['parentEntity']['pos']['x']-0.5*this['size']['x'],this['pos']['y']=this['parentEntity']['pos']['y']-0.5*this['size']['y']);
this['parent']();

}
});
EntitySliderForeground=EntityUI['extend']({
'ignorePause':!0x0,'image':new ig['Image']('media/graphics/games/ui/slider/foreground.png'),'size':new Vector2(0xc7,0x1d),'percentage':0x1,'init':function(_0xb7a99f,_0x4c36e5,_0x39dec9){
this['parentEntity']&&(this['zIndex']=this['parentEntity']['zIndex']);
this['parent'](_0xb7a99f,_0x4c36e5,_0x39dec9);
this['reAnchorPosition'](ENTITY_ANCHOR['CENTER']);

},'update':function(){
this['parentEntity']&&(this['pos']['x']=this['parentEntity']['pos']['x']-0.5*this['size']['x'],this['pos']['y']=this['parentEntity']['pos']['y']-0.5*this['size']['y']);
this['parent']();
this['parentEntity']&&(this['parentEntity']['currentPercentage']=this['percentage']);

},'draw':function(){
this['visible']&&(this['parent'](),this['image']['draw'](this['pos']['x'],this['pos']['y'],0x0,0x0,this['size']['x']*this['percentage'],this['size']['y']));

},'updatePercentage':function(_0xf872f8){
this['percentage']=_0xf872f8;
0.01>=this['percentage']&&(this['percentage']=0.01);

}
});
EntitySliderButton=EntityUI['extend']({
'type':ig['Entity']['TYPE']['A'],'ignorePause':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/games/ui/slider/button.png',0x18,0x2a),'size':new Vector2(0x18,0x2a),'pointer':null,'isHolding':!0x1,'minX':0x0,'maxX':0x0,'changeCallback':null,'sliderBar':null,'init':function(_0x43c3ce,_0x286290,_0x25e35a){
this['parentEntity']&&(this['zIndex']=this['parentEntity']['zIndex']);
this['parent'](_0x43c3ce,_0x286290,_0x25e35a);
this['addAnim']('idle',0x1,[0x0]);
this['reAnchorPosition'](ENTITY_ANCHOR['CENTER']);

},'clicked':function(){
this['isHolding']=!0x0;
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];

},'released':function(){
this['isHolding']=!0x1;
this['pointer']=null;
this['changeCallback']&&this['changeCallback']((this['pos']['x']-this['minX'])/(this['maxX']-this['minX']));

},'update':function(){
this['parentEntity']&&(this['pos']['y']=this['parentEntity']['pos']['y']-0.5*this['size']['y']);
this['parent']();
if(this['isHolding']&&null!=this['pointer']){
this['pos']['x']=(null!=this['pointer']['pos']?this['pointer']['pos']['x']:this['pointer']['x'])-this['size']['x']/0x2;
this['checkLimit']();
var _0x55c793=(this['pos']['x']-this['minX'])/(this['maxX']-this['minX']);
this['sliderBar']&&this['sliderBar']['updatePercentage'](_0x55c793);
(this['pointer']['isReleased']||ig['ua']['mobile']&&'up'==this['pointer']['state'])&&this['released']();

}
},'checkLimit':function(){
this['pos']['x']<this['minX']?this['pos']['x']=this['minX']:this['pos']['x']>this['maxX']&&(this['pos']['x']=this['maxX']);

}
});
EntitySlider=EntityUI['extend']({
'ignorePause':!0x0,'size':new Vector2(0xc7,0x1d),'currentPercentage':0.5,'changeCallback':null,'init':function(_0xeaaa3a,_0x1bec98,_0x4ae40b){
this['parent'](_0xeaaa3a,_0x1bec98,_0x4ae40b);
this['changeCallback']=_0x4ae40b['changeCallback'];
this['background']=this['spawnEntity'](EntitySliderBackground,0x0,0x0,{
'parentEntity':this
});
this['foreground']=this['spawnEntity'](EntitySliderForeground,0x0,0x0,{
'parentEntity':this
});
this['button']=this['spawnEntity'](EntitySliderButton,0x0,0x0,{
'parentEntity':this
});
this['button']['minX']=this['pos']['x']-0.5*this['size']['x'];
this['button']['maxX']=this['pos']['x']+0.5*this['size']['x']-this['button']['size']['x'];
this['button']['sliderBar']=this['foreground'];
this['changeCallback']&&(this['button']['changeCallback']=this['changeCallback']['bind'](this));

},'update':function(){
this['parent']();

},'updatePercentage':function(_0x401bf7){
void 0x0!==_0x401bf7&&(this['currentPercentage']=_0x401bf7);
this['button']&&(this['button']['pos']['x']=this['button']['minX']+(this['button']['maxX']-this['button']['minX'])*this['currentPercentage']);
this['foreground']&&this['foreground']['updatePercentage'](this['currentPercentage']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.background')['requires']('game.entities.ui.ui')['defines'](function(){
EntityImageBackground=EntityUI['extend']({
'background':new ig['Image']('media/graphics/games/background/bg-episode.png'),'preload':[new ig['Image']('media/graphics/games/background/episode_0.png'),new ig['Image']('media/graphics/games/background/episode_1.png'),new ig['Image']('media/graphics/games/background/episode_2.png'),new ig['Image']('media/graphics/games/background/episode_3.png')],'init':function(_0x316e97,_0x5d0e9d,_0x7cf876){
this['parent'](_0x316e97,_0x5d0e9d,_0x7cf876);
this['pos']=new Vector2(0x0,0x0);
void 0x0!==_0x7cf876['imageUrl']&&(this['background']=new ig['Image'](_0x7cf876['imageUrl']));

},'draw':function(){
var _0x3f1c21=ig['system']['context'];
_0x3f1c21['save']();
this['background']['draw'](this['pos']['x'],this['pos']['y']);
_0x3f1c21['restore']();

}
});
EntityGameUI=EntityUI['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/games/background/bg-game.png',0x3c0,0x21c),'size':new Vector2(0x3c0,0x21c),'init':function(_0x32b734,_0x4e5297,_0x42dd71){
this['parent'](_0x32b734,_0x4e5297,_0x42dd71);
this['addAnim']('idle',0x1,[0x0]);

}
});
EntityShadowBackground=EntityUI['extend']({
'draw':function(){
var _0x88d9c5=ig['system']['context'];
_0x88d9c5['save']();
_0x88d9c5['fillStyle']='rgba(0,\x200,\x200,\x200.8)';
_0x88d9c5['beginPath']();
_0x88d9c5['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
_0x88d9c5['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.popup.settings-pause')['requires']('game.entities.popup.popup','game.entities.buttons.button-simple','game.entities.ui.ui-simple','game.entities.ui.slider','game.entities.ui.background')['defines'](function(){
EntitySettingsPause=EntityPopup['extend']({
'zIndex':0x2710,'ignorePause':!0x0,'init':function(_0x429b08,_0x88b609,_0x105a65){
this['parent'](_0x429b08,_0x88b609,_0x105a65);
_0x429b08=-0x23;
this['title']==_STRINGS['Game']['Settings']&&(_0x429b08=-0x1e);
this['iconSFX']=this['spawnEntity'](EntityIconSFX,-0x82,_0x429b08+0x0,{

});
this['sliderSFX']=this['spawnEntity'](EntitySlider,0x28,_0x429b08+0x0,{
'zIndex':this['zIndex']+0xa,'changeCallback':this['changeSFXVolume']['bind'](this)
});
_0x429b08=ig['game']['getMusicVolume']();
_0x88b609=ig['game']['getSoundVolume']();
this['sliderMusic']&&this['sliderMusic']['updatePercentage'](_0x429b08);
this['sliderSFX']&&this['sliderSFX']['updatePercentage'](_0x88b609);
ig['game']['paused']=!0x0;

},'changeBGMVolume':function(_0xa29cad){
ig['soundHandler']['bgmPlayer']['volume'](_0xa29cad);
ig['game']['setMusicVolume'](_0xa29cad);
ig['game']['sessionData']['music']=_0xa29cad;
this['sliderMusic']&&this['sliderMusic']['updatePercentage'](_0xa29cad);

},'changeSFXVolume':function(_0x50bee9){
ig['soundHandler']['sfxPlayer']['volume'](_0x50bee9);
ig['game']['setSoundVolume'](_0x50bee9);
ig['game']['sessionData']['sound']=_0x50bee9;
this['sliderSFX']&&this['sliderSFX']['updatePercentage'](_0x50bee9);

},'kill':function(){
this['parent']();
ig['game']['paused']=!0x1;

}
});
EntitySettings=EntitySettingsPause['extend']({
'init':function(_0x4a2d83,_0x50d022,_0x15e5e5){
this['title']=_STRINGS['Game']['Settings'];
this['parent'](_0x4a2d83,_0x50d022,_0x15e5e5);
this['btnOK']=this['spawnEntity'](EntityButtonOK,0x0,0.3*this['background']['size']['y']-0xb,{
'btnCallback':this['btnOkCallback']['bind'](this)
});
this['appear']();

},'btnOkCallback':function(){
this['disappear'](function(){
this['kill']();

}['bind'](this));

}
});
EntityPaused=EntitySettingsPause['extend']({
'init':function(_0x3452b5,_0xb53268,_0x2d7d18){
this['title']=_STRINGS['Game']['Paused'];
this['parent'](_0x3452b5,_0xb53268,_0x2d7d18);
_0x3452b5=0.25*this['background']['size']['y'];
_0xb53268=0.25*this['background']['size']['x'];
_0x2d7d18['notInGamePause']?this['btnHome']=this['spawnEntity'](EntityButtonHome,0x0,_0x3452b5,{
'btnCallback':this['btnHomeCallback']['bind'](this)
}):(this['btnHome']=this['spawnEntity'](EntityButtonHome,-_0xb53268,_0x3452b5,{
'btnCallback':this['btnHomeCallback']['bind'](this)
}),this['btnReplay']=this['spawnEntity'](EntityButtonReplay,0x0,_0x3452b5,{
'btnCallback':this['btnReplayCallback']['bind'](this)
}),this['btnContinue']=this['spawnEntity'](EntityButtonContinue,_0xb53268,_0x3452b5,{
'btnCallback':this['btnContinueCallback']['bind'](this)
}));
this['appear']();

},'btnHomeCallback':function(){
this['disappear'](function(){
ig['game']['director']['jumpTo'](LevelHome);
this['kill']();

}['bind'](this));

},'btnReplayCallback':function(){
this['disappear'](function(){
ig['game']['director']['reloadLevel']();
this['kill']();

}['bind'](this));

},'btnContinueCallback':function(){
this['disappear'](function(){
this['kill']();

}['bind'](this));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.home-controller')['requires']('game.entities.controllers.controller','game.entities.buttons.button-more-games','game.entities.buttons.button-simple','game.entities.ui.ui-simple','game.entities.popup.settings-pause')['defines'](function(){
EntityHomeController=EntityController['extend']({
'zIndex':0x2710,'background':new ig['Image']('media/graphics/games/background/bg-home.png'),'init':function(_0x440d48,_0x14c75c,_0x391f38){
this['parent'](_0x440d48,_0x14c75c,_0x391f38);
_0x440d48=0.5*ig['system']['width'];
this['title']=this['spawnEntity'](EntityTitle,_0x440d48,0xaa);
this['btnPlay']=this['spawnEntity'](EntityButtonPlay,_0x440d48,0x19a,{
'btnCallback':this['onBtnPlay']['bind'](this),'ignorePause':!0x0
});
this['btnSettings']=this['spawnEntity'](EntityButtonSettings,_0x440d48+0x8c,0x1db,{
'btnCallback':this['showSettings']['bind'](this),'ignorePause':!0x0
});
this['btnMoreGame']=this['spawnEntity'](EntityButtonMoreGames,_0x440d48-0x8c,0x1db,{
'ignorePause':!0x0
});
this['spawnEntity'](EntityBubbles,0xd7,0xe4,{
'id':0x0,'ignorePause':!0x0
});
this['spawnEntity'](EntityBubbles,0x28a,0xe6,{
'id':0x1,'ignorePause':!0x0
});
this['spawnEntity'](EntityItems,0x2a8,0x46,{
'id':0x0,'time':-0x1,'ignorePause':!0x0
});
this['spawnEntity'](EntityItems,0x64,0x96,{
'id':0x1,'time':-0x2,'ignorePause':!0x0
});
this['spawnEntity'](EntityItems,0x30c,0x96,{
'id':0x2,'time':0x1,'ignorePause':!0x0
});
this['spawnEntity'](EntityItems,0x33e,0x32,{
'id':0x3,'time':0x2,'ignorePause':!0x0
});
this['btnFullscreen']=this['spawnEntity'](ig['FullscreenButton'],0xa,0xa,{
'enterImage':new ig['Image']('media/graphics/games/ui/enter-fullscreen.png'),'exitImage':new ig['Image']('media/graphics/games/ui/exit-fullscreen.png')
});
ig['game']['sortEntitiesDeferred']();

},'onBtnPlay':function(){
ig['game']['director']['nextLevel']();

},'showSettings':function(){
this['btnFullscreen']&&this['btnFullscreen']['hide']();
this['settingsMenu']=this['spawnEntity'](EntitySettings,0.5*ig['system']['width'],0.5*ig['system']['height'],{
'zIndex':this['zIndex']+0x3e8,'onKillCallback':this['hideSettings']['bind'](this)
});

},'hideSettings':function(){
this['btnFullscreen']&&this['btnFullscreen']['show']();

},'draw':function(){
this['background']['draw'](0x0,0x0);

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.home')['requires']('game.entities.controllers.home-controller')['defines'](function(){
LevelHome={
'entities':[{
'type':'EntityHomeController','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-select-level')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSelectLevel=EntityButton['extend']({
'init':function(_0x5bc68,_0x5633e1,_0x173034){
this['parent'](_0x5bc68,_0x5633e1,_0x173034);
this['addAnim']('idle',0x1,[0x0]);
this['reAnchorPosition'](ENTITY_ANCHOR['CENTER']);

}
});
EntityButtonSelectEpisode=EntityButtonSelectLevel['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/games/ui/select-level/episode-border.png',0x14b,0xc7),'background':new ig['Image']('media/graphics/games/ui/select-level/episode_0.png'),'locked':new ig['Image']('media/graphics/games/ui/select-level/locked-episode.png'),'preload':[new ig['Image']('media/graphics/games/ui/select-level/episode_0.png'),new ig['Image']('media/graphics/games/ui/select-level/episode_1.png'),new ig['Image']('media/graphics/games/ui/select-level/episode_2.png'),new ig['Image']('media/graphics/games/ui/select-level/episode_3.png')],'size':new Vector2(0x137,0xb3),'offset':new Vector2(0xa,0xa),'init':function(_0x1125da,_0x4ec97e,_0x4ed1a1){
this['parent'](_0x1125da,_0x4ec97e,_0x4ed1a1);
this['fontSize']=0x30;
this['fontStyle']='frankfurt';
this['fontWeight']='normal';
this['fontColor']='rgb(255,\x20255,\x20255)';
this['text']=_STRINGS['Game']['ComingSoon'];
void 0x0!==_0x4ed1a1['imageUrl']&&(this['background']=new ig['Image'](_0x4ed1a1['imageUrl']));

},'draw':function(){
if(this['visible']){
var _0xb2fab3=ig['system']['context'];
_0xb2fab3['save']();
this['handleButtonScale'](_0xb2fab3);
var _0x312201=new Vector2(0xe,0xe);
this['background']['draw'](this['pos']['x']+_0x312201['x']-this['offset']['x'],this['pos']['y']+_0x312201['y']-this['offset']['y']);
_0xb2fab3['lineJoin']='round';
_0xb2fab3['lineWidth']=0x14;
this['unlocked']||(this['isEnabled']=this['unlocked'],_0xb2fab3['fillStyle']='rgba(0,\x200,\x200,\x200.8)',_0xb2fab3['strokeStyle']='rgba(0,\x200,\x200,\x200.8)',_0xb2fab3['strokeRect'](Math['round'](this['pos']['x']+_0x312201['x']+0xa)-this['offset']['x'],Math['round'](this['pos']['y']+_0x312201['y']+0xa)-this['offset']['y'],this['size']['x']-0x2*_0x312201['x']-0x14+0x2*this['offset']['x'],this['size']['y']-0x2*_0x312201['y']-0x14+0x2*this['offset']['y']),_0xb2fab3['fillRect'](Math['round'](this['pos']['x']+_0x312201['x']+0x14)-this['offset']['x'],Math['round'](this['pos']['y']+_0x312201['y']+0x14)-this['offset']['y'],this['size']['x']-0x2*_0x312201['x']-0x28+0x2*this['offset']['x'],this['size']['y']-0x2*_0x312201['y']-0x28+0x2*this['offset']['y']),this['locked']['draw'](this['pos']['x']+0.5*(this['size']['x']-this['locked']['width']),this['pos']['y']+0.5*(this['size']['y']-this['locked']['height'])));
_0xb2fab3['restore']();
this['parent']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.grid-page.button-level-select')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
BtnLevelSelectState={
'LOCKED':-0x1,'UNLOCKED':0x0,'COMPLETED':0x1
};
EntitySmallStart=ig['Entity']['extend']({
'imgUnlocked':new ig['Image']('media/graphics/games/ui/select-level/star-small.png'),'imgLocked':new ig['Image']('media/graphics/games/ui/select-level/star-small-off.png'),'size':new Vector2(0x29,0x26),'visible':!0x0,'init':function(_0x89cebb,_0x17b086,_0x120ff4){
this['parent'](_0x89cebb,_0x17b086,_0x120ff4);
this['animSheet']=new ig['AnimationSheet'](this['imgLocked']['path'],this['imgLocked']['width'],this['imgLocked']['height']);
this['addAnim']('locked',0x1,[0x0]);
this['animSheet']=new ig['AnimationSheet'](this['imgUnlocked']['path'],this['imgUnlocked']['width'],this['imgUnlocked']['height']);
this['addAnim']('unlocked',0x1,[0x0]);
this['reAnchorPosition'](ENTITY_ANCHOR['CENTER']);

},'update':function(){
this['parentEntity']&&(this['pos']['x']=this['parentEntity']['pos']['x']+this['posXWithParent']*this['parentEntity']['drawScale']['x']+0.5*this['parentEntity']['size']['x']*(0x1-this['parentEntity']['drawScale']['x']),this['pos']['y']=this['parentEntity']['pos']['y']+this['parentEntity']['size']['y']*(0x1-this['parentEntity']['drawScale']['y']),this['reAnchorPosition'](ENTITY_ANCHOR['CENTER']));
this['parent']();

},'setState':function(_0x58187d){
this['currentAnim']=this['anims']['locked'];
_0x58187d&&(this['currentAnim']=this['anims']['unlocked']);

},'draw':function(){
if(this['visible']){
var _0x5ba70e=ig['system']['context'];
_0x5ba70e['save']();
this['parentEntity']&&this['drawScale'](this['parentEntity']['drawScale']['x'],this['parentEntity']['drawScale']['y']);
this['parent']();
_0x5ba70e['restore']();

}
}
});
EntityButtonLevelSelect=EntityButton['extend']({
'imgUnlocked':new ig['Image']('media/graphics/games/ui/select-level/unlocked.png'),'imgLocked':new ig['Image']('media/graphics/games/ui/select-level/locked.png'),'size':new Vector2(0x64,0x64),'btnState':BtnLevelSelectState['UNLOCKED'],'btnStar':0x0,'btnData':0x0,'startArr':[],'_isCircle':!0x0,'init':function(_0xd13ad0,_0x31bd87,_0x28037a){
this['parent'](_0xd13ad0,_0x31bd87,_0x28037a);
this['animSheet']=new ig['AnimationSheet'](this['imgLocked']['path'],this['imgLocked']['width'],this['imgLocked']['height']);
this['addAnim']('locked',0x1,[0x0]);
this['animSheet']=new ig['AnimationSheet'](this['imgUnlocked']['path'],this['imgUnlocked']['width'],this['imgUnlocked']['height']);
this['addAnim']('unlocked',0x1,[0x0]);
this['currentAnim']=this['anims']['unlocked'];
this['btnData']=_0x28037a['btnData']||0x0;
this['btnState']=_0x28037a['btnState']||BtnLevelSelectState['UNLOCKED'];
this['btnStar']=_0x28037a['btnStar']||0x0;
this['fontSize']=0x30;
this['fontStyle']='frankfurt';
this['fontWeight']='normal';
this['fontColor']='rgb(255,\x2099,\x200)';
this['star1']=ig['game']['spawnEntity'](EntitySmallStart,_0xd13ad0+0.25*this['size']['x'],_0x31bd87,{
'parentEntity':this,'posXWithParent':0.25*this['size']['x'],'zIndex':this['zIndex']+0xa
});
this['star2']=ig['game']['spawnEntity'](EntitySmallStart,_0xd13ad0+0.5*this['size']['x'],_0x31bd87,{
'parentEntity':this,'posXWithParent':0.5*this['size']['x'],'zIndex':this['zIndex']+0xa
});
this['star3']=ig['game']['spawnEntity'](EntitySmallStart,_0xd13ad0+0.75*this['size']['x'],_0x31bd87,{
'parentEntity':this,'posXWithParent':0.75*this['size']['x'],'zIndex':this['zIndex']+0xa
});
this['startArr']['push'](this['star1']);
this['startArr']['push'](this['star2']);
this['startArr']['push'](this['star3']);
this['switchState'](this['btnState']);
ig['game']['sortEntitiesDeferred']();

},'drawScale':{
'x':0x1,'y':0x1
},'draw':function(){
if(this['visible']){
var _0x5b3da3=ig['system']['context'];
_0x5b3da3['save']();
this['drawScale']=this['handleButtonScale'](_0x5b3da3);
this['parent']();
this['btnState']!=BtnLevelSelectState['LOCKED']&&(_0x5b3da3['fillStyle']=this['fontColor'],_0x5b3da3['font']=this['fontWeight']+'\x20'+this['fontSize']*this['drawScale']['y']+'px\x20'+this['fontStyle'],_0x5b3da3['fillText'](this['text'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.7*this['size']['y']));
_0x5b3da3['restore']();

}
},'updateStar':function(_0x4c8edd,_0x512d2e){
for(var _0x2dc3e9=0x0;
_0x2dc3e9<this['startArr']['length'];
_0x2dc3e9++)this['startArr'][_0x2dc3e9]['setState'](!0x1),this['startArr'][_0x2dc3e9]['visible']=_0x512d2e;
for(_0x2dc3e9=0x0;
_0x2dc3e9<_0x4c8edd;
_0x2dc3e9++)this['startArr'][_0x2dc3e9]['setState'](!0x0);

},'switchState':function(_0x208f5a){
this['btnState']=_0x208f5a;
switch(_0x208f5a){
case BtnLevelSelectState['UNLOCKED']:this['currentAnim']=this['anims']['unlocked'];
this['currentAnim']['update']();
this['enable']();
break;
case BtnLevelSelectState['LOCKED']:this['currentAnim']=this['anims']['locked'];
this['currentAnim']['update']();
this['disable']();
break;
case BtnLevelSelectState['COMPLETED']:this['currentAnim']=this['anims']['unlocked'];
this['currentAnim']['update']();
this['enable']();
break;
default:throw'unknow\x20state';

}this['updateStar'](this['btnStar'],this['btnState']!=BtnLevelSelectState['LOCKED']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.grid-page.grid-page')['requires']('impact.entity','game.entities.controllers.controller','game.entities.ui.grid-page.button-level-select')['defines'](function(){
EntityGridPage=EntityController['extend']({
'maxRow':0x3,'maxCol':0x5,'rowToRow':0x14,'colToCol':0x1e,'btnSize':0x64,'episode':0x0,'init':function(_0x268d0e,_0x55c5d1,_0x2b1d20){
this['parent'](_0x268d0e,_0x55c5d1,_0x2b1d20);
this['loadData'](this['episode']);
this['generateLevelGrid']();

},'btnArr':[],'generateLevelGrid':function(){
this['btnArr']=[];
for(var _0x609e5e=this['btnSize'],_0x15eafd=_0x609e5e*this['maxCol']+(this['maxCol']-0x1)*this['colToCol'],_0x2af4a5=_0x609e5e*this['maxRow']+(this['maxRow']-0x1)*this['rowToRow'],_0xdd93dc=this['localLevelsData']['currentLevel'],_0x47402d=0x0;
_0x47402d<this['maxRow'];
_0x47402d++)for(var _0x598735=0x0;
_0x598735<this['maxCol'];
_0x598735++){
var _0x257a94=_0x47402d*this['maxCol']+_0x598735,_0x2bd785=0.5*-_0x15eafd+_0x598735*(_0x609e5e+this['colToCol']),_0x25a9ca=0.5*-_0x2af4a5+_0x47402d*(_0x609e5e+this['rowToRow']),_0x2ddff9=_0x257a94<=_0xdd93dc?BtnLevelSelectState['UNLOCKED']:BtnLevelSelectState['LOCKED'];
this['episodeData']['levels'][_0x257a94]['isLocked']&&(_0x2ddff9=BtnLevelSelectState['LOCKED']);
this['episodeData']['levels'][_0x257a94]&&(_0x257a94=this['spawnEntity'](EntityButtonLevelSelect,_0x2bd785,_0x25a9ca,{
'zIndex':this['zIndex']+0xa,'text':_0x257a94+0x1,'btnState':_0x2ddff9,'btnStar':this['localLevelsData']['LEVEL_'+_0x257a94]['star'],'btnCallback':this['onSelectLevelCallback']['bind'](this,this['episode'],_0x257a94),'visible':this['episodeData']['levels'][_0x257a94]['isLocked']?!0x1:!0x0
}),this['btnArr']['push'](_0x257a94));

}
},'disable':function(){
for(var _0x44997d=0x0;
_0x44997d<this['btnArr']['length'];
_0x44997d++)this['btnArr'][_0x44997d]['disable']();

},'loadData':function(_0x563ea3){
this['episodeData']=_LEVEL_DATA[_0x563ea3];
if(void 0x0===this['episodeData'])throw'Can\x27t\x20load\x20episode\x20data';
this['localLevelsData']=ig['game']['sessionData'][this['episodeData']['episode']];
if(void 0x0===this['localLevelsData'])throw'Can\x27t\x20load\x20local\x20levels\x20data';

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.select-level-controller')['requires']('game.entities.controllers.controller','game.entities.buttons.button-simple','game.entities.buttons.button-select-level','game.entities.ui.ui-simple','game.entities.ui.background','game.entities.ui.grid-page.grid-page','game.entities.popup.settings-pause')['defines'](function(){
SELECT_SCREEN={
'EPISODE':0x0,'LEVEL':0x1
};
EntitySelectLevelController=EntityController['extend']({
'zIndex':0x2710,'init':function(_0x3a34ec,_0x16db4a,_0x478102){
this['parent'](_0x3a34ec,_0x16db4a,_0x478102);
this['btnBack']=this['spawnEntity'](EntityButtonBack,0x32,0x32,{
'zIndex':this['zIndex']+0x64,'btnCallback':this['btnBackCallback']['bind'](this)
});
this['btnPaused']=this['spawnEntity'](EntityButtonPaused,ig['system']['width']-0x32,0x32,{
'zIndex':this['zIndex']+0x64,'btnCallback':this['showPaused']['bind'](this)
});
this['showEpisodeSelect']();
_DEBUG['Enabled']&&(this['btnDebug']=this['spawnEntity'](EntityButtonDebug,0x32,ig['system']['height']-0x32,{
'btnCallback':function(){
window['unlockAll']();
ig['game']['director']['jumpTo'](LevelSelectLevel);

}['bind'](this),'zIndex':this['zIndex']+0x64
}));

},'update':function(){
this['parent']();
if(this['btnBack'])switch(this['currentScreen']){
case SELECT_SCREEN['EPISODE']:this['btnBack']['currentAnim']=this['btnBack']['anims']['home'];
break;
case SELECT_SCREEN['LEVEL']:this['btnBack']['currentAnim']=this['btnBack']['anims']['back'];

}
},'btnBackCallback':function(){
switch(this['currentScreen']){
case SELECT_SCREEN['EPISODE']:ig['game']['director']['jumpTo'](LevelHome);
this['kill']();
break;
case SELECT_SCREEN['LEVEL']:this['selectLevel']['disappear'](null,ig['DIRECTION']['RIGHT']),this['showEpisodeSelect'](!0x0);

}
},'showPaused':function(){
this['settingsMenu']=this['spawnEntity'](EntitySettings,0.5*ig['system']['width'],0.5*ig['system']['height'],{
'zIndex':this['zIndex']+0x3e8,'notInGamePause':!0x0
});

},'showEpisodeSelect':function(_0x1bdeaf){
this['selectEpisode']=this['spawnEntity'](EntitySelectEpisode,0.5*ig['system']['width'],0.5*ig['system']['height']+0x32,{
'zIndex':this['zIndex'],'onSelectEpisodeCallback':this['onSelectEpisodeCallback']['bind'](this)
});
this['selectLevel']&&this['selectLevel']['disableBtn']();
_0x1bdeaf&&this['selectEpisode']['appear'](ig['DIRECTION']['LEFT']);
this['currentScreen']=SELECT_SCREEN['EPISODE'];

},'onSelectEpisodeCallback':function(_0x8e6fc){
this['selectEpisode']&&this['selectEpisode']['disableBtn']();
this['selectEpisode']&&this['selectEpisode']['disappear'](function(){
this['selectEpisode']['kill']();

}['bind'](this),ig['DIRECTION']['LEFT']);
this['currentScreen']=SELECT_SCREEN['LEVEL'];
this['selectLevel']=this['spawnEntity'](EntitySelectLevel,0.5*ig['system']['width'],0.5*ig['system']['height']+0x32,{
'zIndex':this['zIndex'],'episode':_0x8e6fc,'onSelectLevelCallback':this['onSelectLevelCallback']['bind'](this)
});

},'onSelectLevelCallback':function(_0x3c38e8,_0x419ad2){
dlog('Select\x20episode:\x20'+_0x3c38e8+'\x20level:\x20',_0x419ad2);
ig['game']['episode']=_0x3c38e8;
ig['game']['level']=_0x419ad2;
ig['game']['director']['nextLevel']();

}
});
EntitySelectEpisode=EntityController['extend']({
'imageTitle':new ig['Image']('media/graphics/games/ui/select-episode.png'),'init':function(_0x34ab3,_0x341c6d,_0x4117c3){
this['parent'](_0x34ab3,_0x341c6d,_0x4117c3);
this['spawnEntity'](EntityImageBackground,0x0,0x0,{
'parentEntity':this,'skipDisappear':!0x0
});
this['spawnEntity'](EntityImageUI,0x0,-0x104,{
'entityAnchor':ENTITY_ANCHOR['TOP'],'image':this['imageTitle']
});
_0x34ab3=ig['game']['sessionData']['currentEpisode'];
this['btnTopLeft']=this['spawnEntity'](EntityButtonSelectEpisode,-0xb4,-0x6e,{
'unlocked':0x0<=_0x34ab3&&!_LEVEL_DATA[0x0]['isLocked'],'imageUrl':_LEVEL_DATA[0x0]['episodeIcon'],'btnCallback':this['selectEpisodeCallback']['bind'](this,0x0)
});
this['btnTopRight']=this['spawnEntity'](EntityButtonSelectEpisode,0xb4,-0x6e,{
'unlocked':0x1<=_0x34ab3&&!_LEVEL_DATA[0x1]['isLocked'],'imageUrl':_LEVEL_DATA[0x1]['episodeIcon'],'btnCallback':this['selectEpisodeCallback']['bind'](this,0x1)
});
this['btnBotLeft']=this['spawnEntity'](EntityButtonSelectEpisode,-0xb4,0x6e,{
'unlocked':0x2<=_0x34ab3&&!_LEVEL_DATA[0x2]['isLocked'],'imageUrl':_LEVEL_DATA[0x2]['episodeIcon'],'btnCallback':this['selectEpisodeCallback']['bind'](this,0x2)
});
this['btnBotRight']=this['spawnEntity'](EntityButtonSelectEpisode,0xb4,0x6e,{
'unlocked':0x3<=_0x34ab3&&!_LEVEL_DATA[0x3]['isLocked'],'imageUrl':_LEVEL_DATA[0x3]['episodeIcon'],'btnCallback':this['selectEpisodeCallback']['bind'](this,0x3)
});

},'disableBtn':function(){
this['btnTopLeft']['disable']();
this['btnTopRight']['disable']();
this['btnBotLeft']['disable']();
this['btnBotRight']['disable']();

},'enableBtn':function(){
this['btnTopLeft']['enable']();
this['btnTopRight']['enable']();
this['btnBotLeft']['enable']();
this['btnBotRight']['enable']();

},'selectEpisodeCallback':function(_0x5734df){
if('function'===typeof this['onSelectEpisodeCallback'])this['onSelectEpisodeCallback'](_0x5734df);

}
});
EntitySelectLevel=EntityController['extend']({
'imageTitle':new ig['Image']('media/graphics/games/ui/select-level.png'),'init':function(_0x47925b,_0x134503,_0x2e58d5){
this['parent'](_0x47925b,_0x134503,_0x2e58d5);
dlog('Loading\x20Episode\x20',this['episode']);
this['background']=this['spawnEntity'](EntityImageBackground,0x0,0x0,{
'parentEntity':this,'skipDisappear':!0x0,'imageUrl':_LEVEL_DATA[this['episode']]['episodeBackground']
});
this['spawnEntity'](EntityImageUI,0x0,-0x104,{
'entityAnchor':ENTITY_ANCHOR['TOP'],'image':this['imageTitle']
});
this['selectLevel']=this['spawnEntity'](EntityGridPage,0x0,0x0,{
'zIndex':this['zIndex'],'episode':this['episode'],'onSelectLevelCallback':this['onSelectLevelCallback']['bind'](this)
});
this['appear'](ig['DIRECTION']['RIGHT']);

},'disableBtn':function(){
this['selectLevel']['disable']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.select-level')['requires']('game.entities.controllers.select-level-controller')['defines'](function(){
LevelSelectLevel={
'entities':[{
'type':'EntitySelectLevelController','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('plugins.animation-scaling')['requires']('impact.game','impact.animation')['defines'](function(){
ig['Animation']['inject']({
'scale':{
'x':0x1,'y':0x1
},'scaleAnchor':ig['DIRECTION']['CENTER'],'draw':function(_0xc38c50,_0x452006){
if(this['useAnimationScaling']){
var _0x2485d1=0x0,_0x2b3c58=0x0;
switch(this['scaleAnchor']){
case ig['DIRECTION']['LEFT']:_0x2485d1=-(0x1-this['scale']['x'])*this['sheet']['width'];
break;
case ig['DIRECTION']['RIGHT']:_0x2485d1=(0x1-this['scale']['x'])*this['sheet']['width'];
break;
case ig['DIRECTION']['TOP']:_0x2b3c58=-(0x1-this['scale']['y'])*this['sheet']['height'];
break;
case ig['DIRECTION']['BOT']:_0x2b3c58=(0x1-this['scale']['y'])*this['sheet']['height'];

}var _0x585b58=ig['system']['scale'];
ig['system']['context']['save']();
var _0x2f5090=_0xc38c50+this['sheet']['width']/0x2,_0x332720=_0x452006+this['sheet']['height']/0x2;
ig['system']['context']['translate'](_0x2f5090*_0x585b58,_0x332720*_0x585b58);
ig['system']['context']['scale'](this['scale']['x'],this['scale']['y']);
ig['system']['context']['translate'](-_0x2f5090*_0x585b58,-_0x332720*_0x585b58);
this['parent'](_0xc38c50+_0x2485d1,_0x452006+_0x2b3c58);
ig['system']['context']['restore']();

}else this['parent'](_0xc38c50,_0x452006);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game.bubble-set')['defines'](function(){
BUBBLE_TYPE={
'NO_BUBBLE':-0x1,'RANDOM_BUBBLE':0x0,'NORMAL_1':0x1,'NORMAL_2':0x2,'NORMAL_3':0x3,'NORMAL_4':0x4,'NORMAL_5':0x5,'NORMAL_6':0x6,'NORMAL_7':0x7,'NORMAL_8':0x8,'NORMAL_9':0x9,'GREY_10':0xa,'GREY_11':0xb,'GREY_12':0xc,'GREY_13':0xd,'GREY_14':0xe,'GREY_15':0xf,'GREY_16':0x10,'GREY_17':0x11,'GREY_18':0x12,'GREY_19':0x13,'CURSED_20':0x14,'CURSED_21':0x15,'CURSED_22':0x16,'CURSED_23':0x17,'CURSED_24':0x18,'CURSED_25':0x19,'CURSED_26':0x1a,'CURSED_27':0x1b,'CURSED_28':0x1c,'CURSED_29':0x1d,'BLIND_30':0x1e,'BLIND_31':0x1f,'BLIND_32':0x20,'BLIND_33':0x21,'BLIND_34':0x22,'BLIND_35':0x23,'BLIND_36':0x24,'BLIND_37':0x25,'BLIND_38':0x26,'BLIND_39':0x27,'BOM':0x64,'STAR':0x65,'RAINBOW':0x66,'THUNDER':0x67,'STONE':0x68,'SPIKE':0x69,'SKULL':0x6a,'CLOCK':0x6b,'SHIELD':0x6c,'QUESTION':0x6d,'CHANCE':0x6e,'RANDOM_POWERUP':0x6f,'BLOCK':0x3e7
};
BUBBLE_STATE={
'KILL':0x0,'SWITCH':0x1,'REVEAL':0x2,'CURSE':0x3,'BLIND':0x4,'CLOCK':0x5,'SWITCH':0x6
};
BUBBLE_SET=[{
'bb_0':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey00001_5x4.png',0x3c,0x3c),'bb_1':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal10001_5x4.png',0x3c,0x3c),'bb_2':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal20001_5x4.png',0x3c,0x3c),'bb_3':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal30001_5x4.png',0x3c,0x3c),'bb_4':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal40001_5x4.png',0x3c,0x3c),'bb_5':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal50001_5x4.png',0x3c,0x3c),'bb_6':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal60001_5x4.png',0x3c,0x3c),'bb_7':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal70001_5x4.png',0x3c,0x3c),'bb_8':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal80001_5x4.png',0x3c,0x3c),'bb_9':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal90001_5x4.png',0x3c,0x3c),'bb_10':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey00001_5x4.png',0x3c,0x3c),'bb_11':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey10001_5x4.png',0x3c,0x3c),'bb_12':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey20001_5x4.png',0x3c,0x3c),'bb_13':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey30001_5x4.png',0x3c,0x3c),'bb_14':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey40001_5x4.png',0x3c,0x3c),'bb_15':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey50001_5x4.png',0x3c,0x3c),'bb_16':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey60001_5x4.png',0x3c,0x3c),'bb_17':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey70001_5x4.png',0x3c,0x3c),'bb_18':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey80001_5x4.png',0x3c,0x3c),'bb_19':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey90001_5x4.png',0x3c,0x3c),'bb_20':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed00001_5x4.png',0x3c,0x3c),'bb_21':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed10001_5x4.png',0x3c,0x3c),'bb_22':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed20001_5x4.png',0x3c,0x3c),'bb_23':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed30001_5x4.png',0x3c,0x3c),'bb_24':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed40001_5x4.png',0x3c,0x3c),'bb_25':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed50001_5x4.png',0x3c,0x3c),'bb_26':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed60001_5x4.png',0x3c,0x3c),'bb_27':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed70001_5x4.png',0x3c,0x3c),'bb_28':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed80001_5x4.png',0x3c,0x3c),'bb_29':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed90001_5x4.png',0x3c,0x3c),'bb_30':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind00001_5x4.png',0x3c,0x3c),'bb_31':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind10001_5x4.png',0x3c,0x3c),'bb_32':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind20001_5x4.png',0x3c,0x3c),'bb_33':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind30001_5x4.png',0x3c,0x3c),'bb_34':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind40001_5x4.png',0x3c,0x3c),'bb_35':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind50001_5x4.png',0x3c,0x3c),'bb_36':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind60001_5x4.png',0x3c,0x3c),'bb_37':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind70001_5x4.png',0x3c,0x3c),'bb_38':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind80001_5x4.png',0x3c,0x3c),'bb_39':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind90001_5x4.png',0x3c,0x3c),'bb_100':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/bomb0001_5x4.png',0x3c,0x3c),'bb_101':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/star0001_5x4.png',0x3c,0x3c),'bb_102':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/rainbow0001_5x4.png',0x3c,0x3c),'bb_103':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/lights0001_5x4.png',0x3c,0x3c),'bb_104':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/stone0001_5x4.png',0x3c,0x3c),'bb_105':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/spikes0001_5x4.png',0x3c,0x3c),'bb_106':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/skull0001_5x4.png',0x3c,0x3c),'bb_107':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/clock0001_5x4.png',0x3c,0x3c),'bb_108':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/shield0001_5x4.png',0x3c,0x3c),'bb_109':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/question0001_5x4.png',0x3c,0x3c),'bb_110':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/shoot_chance_plus.png',0x3c,0x3c),'bb_111':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/random_powerup.png',0x3c,0x3c),'bb_999':new ig['AnimationSheet']('media/graphics/games/sprite/block.png',0x3c,0x3c)
},{
'bb_0':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey00001_5x4.png',0x3c,0x3c),'bb_1':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal10001_5x4.png',0x3c,0x3c),'bb_4':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal20001_5x4.png',0x3c,0x3c),'bb_5':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal30001_5x4.png',0x3c,0x3c),'bb_2':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal40001_5x4.png',0x3c,0x3c),'bb_3':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal50001_5x4.png',0x3c,0x3c),'bb_6':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal60001_5x4.png',0x3c,0x3c),'bb_7':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal70001_5x4.png',0x3c,0x3c),'bb_8':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal80001_5x4.png',0x3c,0x3c),'bb_9':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal90001_5x4.png',0x3c,0x3c),'bb_10':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey00001_5x4.png',0x3c,0x3c),'bb_11':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey10001_5x4.png',0x3c,0x3c),'bb_14':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey20001_5x4.png',0x3c,0x3c),'bb_15':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey30001_5x4.png',0x3c,0x3c),'bb_12':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey40001_5x4.png',0x3c,0x3c),'bb_13':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey50001_5x4.png',0x3c,0x3c),'bb_16':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey60001_5x4.png',0x3c,0x3c),'bb_17':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey70001_5x4.png',0x3c,0x3c),'bb_18':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey80001_5x4.png',0x3c,0x3c),'bb_19':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey90001_5x4.png',0x3c,0x3c),'bb_20':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed00001_5x4.png',0x3c,0x3c),'bb_21':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed10001_5x4.png',0x3c,0x3c),'bb_24':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed20001_5x4.png',0x3c,0x3c),'bb_25':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed30001_5x4.png',0x3c,0x3c),'bb_22':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed40001_5x4.png',0x3c,0x3c),'bb_23':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed50001_5x4.png',0x3c,0x3c),'bb_26':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed60001_5x4.png',0x3c,0x3c),'bb_27':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed70001_5x4.png',0x3c,0x3c),'bb_28':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed80001_5x4.png',0x3c,0x3c),'bb_29':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed90001_5x4.png',0x3c,0x3c),'bb_30':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind00001_5x4.png',0x3c,0x3c),'bb_31':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind10001_5x4.png',0x3c,0x3c),'bb_34':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind20001_5x4.png',0x3c,0x3c),'bb_35':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind30001_5x4.png',0x3c,0x3c),'bb_32':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind40001_5x4.png',0x3c,0x3c),'bb_33':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind50001_5x4.png',0x3c,0x3c),'bb_36':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind60001_5x4.png',0x3c,0x3c),'bb_37':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind70001_5x4.png',0x3c,0x3c),'bb_38':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind80001_5x4.png',0x3c,0x3c),'bb_39':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind90001_5x4.png',0x3c,0x3c),'bb_100':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/bomb0001_5x4.png',0x3c,0x3c),'bb_101':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/star0001_5x4.png',0x3c,0x3c),'bb_102':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/rainbow0001_5x4.png',0x3c,0x3c),'bb_103':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/lights0001_5x4.png',0x3c,0x3c),'bb_104':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/stone0001_5x4.png',0x3c,0x3c),'bb_105':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/spikes0001_5x4.png',0x3c,0x3c),'bb_106':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/skull0001_5x4.png',0x3c,0x3c),'bb_107':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/clock0001_5x4.png',0x3c,0x3c),'bb_108':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/shield0001_5x4.png',0x3c,0x3c),'bb_109':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/question0001_5x4.png',0x3c,0x3c),'bb_110':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/shoot_chance_plus.png',0x3c,0x3c),'bb_111':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/random_powerup.png',0x3c,0x3c),'bb_999':new ig['AnimationSheet']('media/graphics/games/sprite/block.png',0x3c,0x3c)
},{
'bb_0':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey00001_5x4.png',0x3c,0x3c),'bb_1':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal10001_5x4.png',0x3c,0x3c),'bb_6':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal20001_5x4.png',0x3c,0x3c),'bb_7':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal30001_5x4.png',0x3c,0x3c),'bb_4':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal40001_5x4.png',0x3c,0x3c),'bb_5':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal50001_5x4.png',0x3c,0x3c),'bb_2':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal60001_5x4.png',0x3c,0x3c),'bb_3':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal70001_5x4.png',0x3c,0x3c),'bb_8':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal80001_5x4.png',0x3c,0x3c),'bb_9':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal90001_5x4.png',0x3c,0x3c),'bb_10':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey00001_5x4.png',0x3c,0x3c),'bb_11':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey10001_5x4.png',0x3c,0x3c),'bb_16':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey20001_5x4.png',0x3c,0x3c),'bb_17':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey30001_5x4.png',0x3c,0x3c),'bb_14':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey40001_5x4.png',0x3c,0x3c),'bb_15':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey50001_5x4.png',0x3c,0x3c),'bb_12':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey60001_5x4.png',0x3c,0x3c),'bb_13':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey70001_5x4.png',0x3c,0x3c),'bb_18':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey80001_5x4.png',0x3c,0x3c),'bb_19':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey90001_5x4.png',0x3c,0x3c),'bb_20':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed00001_5x4.png',0x3c,0x3c),'bb_21':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed10001_5x4.png',0x3c,0x3c),'bb_26':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed20001_5x4.png',0x3c,0x3c),'bb_27':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed30001_5x4.png',0x3c,0x3c),'bb_24':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed40001_5x4.png',0x3c,0x3c),'bb_25':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed50001_5x4.png',0x3c,0x3c),'bb_22':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed60001_5x4.png',0x3c,0x3c),'bb_23':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed70001_5x4.png',0x3c,0x3c),'bb_28':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed80001_5x4.png',0x3c,0x3c),'bb_29':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed90001_5x4.png',0x3c,0x3c),'bb_30':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind00001_5x4.png',0x3c,0x3c),'bb_31':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind10001_5x4.png',0x3c,0x3c),'bb_36':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind20001_5x4.png',0x3c,0x3c),'bb_37':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind30001_5x4.png',0x3c,0x3c),'bb_34':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind40001_5x4.png',0x3c,0x3c),'bb_35':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind50001_5x4.png',0x3c,0x3c),'bb_32':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind60001_5x4.png',0x3c,0x3c),'bb_33':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind70001_5x4.png',0x3c,0x3c),'bb_38':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind80001_5x4.png',0x3c,0x3c),'bb_39':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind90001_5x4.png',0x3c,0x3c),'bb_100':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/bomb0001_5x4.png',0x3c,0x3c),'bb_101':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/star0001_5x4.png',0x3c,0x3c),'bb_102':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/rainbow0001_5x4.png',0x3c,0x3c),'bb_103':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/lights0001_5x4.png',0x3c,0x3c),'bb_104':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/stone0001_5x4.png',0x3c,0x3c),'bb_105':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/spikes0001_5x4.png',0x3c,0x3c),'bb_106':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/skull0001_5x4.png',0x3c,0x3c),'bb_107':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/clock0001_5x4.png',0x3c,0x3c),'bb_108':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/shield0001_5x4.png',0x3c,0x3c),'bb_109':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/question0001_5x4.png',0x3c,0x3c),'bb_110':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/shoot_chance_plus.png',0x3c,0x3c),'bb_111':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/random_powerup.png',0x3c,0x3c),'bb_999':new ig['AnimationSheet']('media/graphics/games/sprite/block.png',0x3c,0x3c)
},{
'bb_0':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey00001_5x4.png',0x3c,0x3c),'bb_3':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal10001_5x4.png',0x3c,0x3c),'bb_8':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal20001_5x4.png',0x3c,0x3c),'bb_1':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal30001_5x4.png',0x3c,0x3c),'bb_4':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal40001_5x4.png',0x3c,0x3c),'bb_5':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal50001_5x4.png',0x3c,0x3c),'bb_6':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal60001_5x4.png',0x3c,0x3c),'bb_7':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal70001_5x4.png',0x3c,0x3c),'bb_2':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal80001_5x4.png',0x3c,0x3c),'bb_9':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal90001_5x4.png',0x3c,0x3c),'bb_10':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey00001_5x4.png',0x3c,0x3c),'bb_13':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey10001_5x4.png',0x3c,0x3c),'bb_18':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey20001_5x4.png',0x3c,0x3c),'bb_11':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey30001_5x4.png',0x3c,0x3c),'bb_14':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey40001_5x4.png',0x3c,0x3c),'bb_15':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey50001_5x4.png',0x3c,0x3c),'bb_16':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey60001_5x4.png',0x3c,0x3c),'bb_17':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey70001_5x4.png',0x3c,0x3c),'bb_12':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey80001_5x4.png',0x3c,0x3c),'bb_19':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey90001_5x4.png',0x3c,0x3c),'bb_20':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed00001_5x4.png',0x3c,0x3c),'bb_23':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed10001_5x4.png',0x3c,0x3c),'bb_28':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed20001_5x4.png',0x3c,0x3c),'bb_21':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed30001_5x4.png',0x3c,0x3c),'bb_24':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed40001_5x4.png',0x3c,0x3c),'bb_25':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed50001_5x4.png',0x3c,0x3c),'bb_26':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed60001_5x4.png',0x3c,0x3c),'bb_27':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed70001_5x4.png',0x3c,0x3c),'bb_22':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed80001_5x4.png',0x3c,0x3c),'bb_29':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed90001_5x4.png',0x3c,0x3c),'bb_30':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind00001_5x4.png',0x3c,0x3c),'bb_33':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind10001_5x4.png',0x3c,0x3c),'bb_38':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind20001_5x4.png',0x3c,0x3c),'bb_31':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind30001_5x4.png',0x3c,0x3c),'bb_34':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind40001_5x4.png',0x3c,0x3c),'bb_35':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind50001_5x4.png',0x3c,0x3c),'bb_36':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind60001_5x4.png',0x3c,0x3c),'bb_37':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind70001_5x4.png',0x3c,0x3c),'bb_32':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind80001_5x4.png',0x3c,0x3c),'bb_39':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind90001_5x4.png',0x3c,0x3c),'bb_100':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/bomb0001_5x4.png',0x3c,0x3c),'bb_101':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/star0001_5x4.png',0x3c,0x3c),'bb_102':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/rainbow0001_5x4.png',0x3c,0x3c),'bb_103':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/lights0001_5x4.png',0x3c,0x3c),'bb_104':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/stone0001_5x4.png',0x3c,0x3c),'bb_105':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/spikes0001_5x4.png',0x3c,0x3c),'bb_106':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/skull0001_5x4.png',0x3c,0x3c),'bb_107':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/clock0001_5x4.png',0x3c,0x3c),'bb_108':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/shield0001_5x4.png',0x3c,0x3c),'bb_109':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/question0001_5x4.png',0x3c,0x3c),'bb_110':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/shoot_chance_plus.png',0x3c,0x3c),'bb_111':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/random_powerup.png',0x3c,0x3c),'bb_999':new ig['AnimationSheet']('media/graphics/games/sprite/block.png',0x3c,0x3c)
},{
'bb_0':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey00001_5x4.png',0x3c,0x3c),'bb_1':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal10001_5x4.png',0x3c,0x3c),'bb_2':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal20001_5x4.png',0x3c,0x3c),'bb_3':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal30001_5x4.png',0x3c,0x3c),'bb_6':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal40001_5x4.png',0x3c,0x3c),'bb_7':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal50001_5x4.png',0x3c,0x3c),'bb_4':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal60001_5x4.png',0x3c,0x3c),'bb_5':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal70001_5x4.png',0x3c,0x3c),'bb_8':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal80001_5x4.png',0x3c,0x3c),'bb_9':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal90001_5x4.png',0x3c,0x3c),'bb_10':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey00001_5x4.png',0x3c,0x3c),'bb_11':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey10001_5x4.png',0x3c,0x3c),'bb_12':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey20001_5x4.png',0x3c,0x3c),'bb_13':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey30001_5x4.png',0x3c,0x3c),'bb_16':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey40001_5x4.png',0x3c,0x3c),'bb_17':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey50001_5x4.png',0x3c,0x3c),'bb_14':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey60001_5x4.png',0x3c,0x3c),'bb_15':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey70001_5x4.png',0x3c,0x3c),'bb_18':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey80001_5x4.png',0x3c,0x3c),'bb_19':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey90001_5x4.png',0x3c,0x3c),'bb_20':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed00001_5x4.png',0x3c,0x3c),'bb_21':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed10001_5x4.png',0x3c,0x3c),'bb_22':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed20001_5x4.png',0x3c,0x3c),'bb_23':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed30001_5x4.png',0x3c,0x3c),'bb_26':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed40001_5x4.png',0x3c,0x3c),'bb_27':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed50001_5x4.png',0x3c,0x3c),'bb_24':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed60001_5x4.png',0x3c,0x3c),'bb_25':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed70001_5x4.png',0x3c,0x3c),'bb_28':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed80001_5x4.png',0x3c,0x3c),'bb_29':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed90001_5x4.png',0x3c,0x3c),'bb_30':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind00001_5x4.png',0x3c,0x3c),'bb_31':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind10001_5x4.png',0x3c,0x3c),'bb_32':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind20001_5x4.png',0x3c,0x3c),'bb_33':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind30001_5x4.png',0x3c,0x3c),'bb_36':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind40001_5x4.png',0x3c,0x3c),'bb_37':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind50001_5x4.png',0x3c,0x3c),'bb_34':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind60001_5x4.png',0x3c,0x3c),'bb_35':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind70001_5x4.png',0x3c,0x3c),'bb_38':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind80001_5x4.png',0x3c,0x3c),'bb_39':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind90001_5x4.png',0x3c,0x3c),'bb_100':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/bomb0001_5x4.png',0x3c,0x3c),'bb_101':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/star0001_5x4.png',0x3c,0x3c),'bb_102':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/rainbow0001_5x4.png',0x3c,0x3c),'bb_103':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/lights0001_5x4.png',0x3c,0x3c),'bb_104':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/stone0001_5x4.png',0x3c,0x3c),'bb_105':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/spikes0001_5x4.png',0x3c,0x3c),'bb_106':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/skull0001_5x4.png',0x3c,0x3c),'bb_107':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/clock0001_5x4.png',0x3c,0x3c),'bb_108':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/shield0001_5x4.png',0x3c,0x3c),'bb_109':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/question0001_5x4.png',0x3c,0x3c),'bb_110':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/shoot_chance_plus.png',0x3c,0x3c),'bb_111':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/random_powerup.png',0x3c,0x3c),'bb_999':new ig['AnimationSheet']('media/graphics/games/sprite/block.png',0x3c,0x3c)
},{
'bb_0':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey00001_5x4.png',0x3c,0x3c),'bb_5':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal10001_5x4.png',0x3c,0x3c),'bb_2':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal20001_5x4.png',0x3c,0x3c),'bb_3':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal30001_5x4.png',0x3c,0x3c),'bb_8':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal40001_5x4.png',0x3c,0x3c),'bb_1':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal50001_5x4.png',0x3c,0x3c),'bb_6':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal60001_5x4.png',0x3c,0x3c),'bb_7':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal70001_5x4.png',0x3c,0x3c),'bb_4':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal80001_5x4.png',0x3c,0x3c),'bb_9':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal90001_5x4.png',0x3c,0x3c),'bb_10':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey00001_5x4.png',0x3c,0x3c),'bb_15':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey10001_5x4.png',0x3c,0x3c),'bb_12':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey20001_5x4.png',0x3c,0x3c),'bb_13':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey30001_5x4.png',0x3c,0x3c),'bb_18':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey40001_5x4.png',0x3c,0x3c),'bb_11':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey50001_5x4.png',0x3c,0x3c),'bb_16':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey60001_5x4.png',0x3c,0x3c),'bb_17':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey70001_5x4.png',0x3c,0x3c),'bb_14':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey80001_5x4.png',0x3c,0x3c),'bb_19':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey90001_5x4.png',0x3c,0x3c),'bb_20':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed00001_5x4.png',0x3c,0x3c),'bb_25':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed10001_5x4.png',0x3c,0x3c),'bb_22':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed20001_5x4.png',0x3c,0x3c),'bb_23':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed30001_5x4.png',0x3c,0x3c),'bb_28':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed40001_5x4.png',0x3c,0x3c),'bb_21':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed50001_5x4.png',0x3c,0x3c),'bb_26':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed60001_5x4.png',0x3c,0x3c),'bb_27':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed70001_5x4.png',0x3c,0x3c),'bb_24':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed80001_5x4.png',0x3c,0x3c),'bb_29':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed90001_5x4.png',0x3c,0x3c),'bb_30':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind00001_5x4.png',0x3c,0x3c),'bb_35':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind10001_5x4.png',0x3c,0x3c),'bb_32':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind20001_5x4.png',0x3c,0x3c),'bb_33':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind30001_5x4.png',0x3c,0x3c),'bb_38':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind40001_5x4.png',0x3c,0x3c),'bb_31':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind50001_5x4.png',0x3c,0x3c),'bb_36':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind60001_5x4.png',0x3c,0x3c),'bb_37':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind70001_5x4.png',0x3c,0x3c),'bb_34':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind80001_5x4.png',0x3c,0x3c),'bb_39':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind90001_5x4.png',0x3c,0x3c),'bb_100':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/bomb0001_5x4.png',0x3c,0x3c),'bb_101':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/star0001_5x4.png',0x3c,0x3c),'bb_102':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/rainbow0001_5x4.png',0x3c,0x3c),'bb_103':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/lights0001_5x4.png',0x3c,0x3c),'bb_104':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/stone0001_5x4.png',0x3c,0x3c),'bb_105':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/spikes0001_5x4.png',0x3c,0x3c),'bb_106':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/skull0001_5x4.png',0x3c,0x3c),'bb_107':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/clock0001_5x4.png',0x3c,0x3c),'bb_108':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/shield0001_5x4.png',0x3c,0x3c),'bb_109':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/question0001_5x4.png',0x3c,0x3c),'bb_110':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/shoot_chance_plus.png',0x3c,0x3c),'bb_111':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/random_powerup.png',0x3c,0x3c),'bb_999':new ig['AnimationSheet']('media/graphics/games/sprite/block.png',0x3c,0x3c)
},{
'bb_0':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey00001_5x4.png',0x3c,0x3c),'bb_7':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal10001_5x4.png',0x3c,0x3c),'bb_2':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal20001_5x4.png',0x3c,0x3c),'bb_3':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal30001_5x4.png',0x3c,0x3c),'bb_4':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal40001_5x4.png',0x3c,0x3c),'bb_5':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal50001_5x4.png',0x3c,0x3c),'bb_8':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal60001_5x4.png',0x3c,0x3c),'bb_1':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal70001_5x4.png',0x3c,0x3c),'bb_6':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal80001_5x4.png',0x3c,0x3c),'bb_9':new ig['AnimationSheet']('media/graphics/games/sprite/normal/normal90001_5x4.png',0x3c,0x3c),'bb_10':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey00001_5x4.png',0x3c,0x3c),'bb_17':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey10001_5x4.png',0x3c,0x3c),'bb_12':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey20001_5x4.png',0x3c,0x3c),'bb_13':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey30001_5x4.png',0x3c,0x3c),'bb_14':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey40001_5x4.png',0x3c,0x3c),'bb_15':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey50001_5x4.png',0x3c,0x3c),'bb_18':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey60001_5x4.png',0x3c,0x3c),'bb_11':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey70001_5x4.png',0x3c,0x3c),'bb_16':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey80001_5x4.png',0x3c,0x3c),'bb_19':new ig['AnimationSheet']('media/graphics/games/sprite/grey/grey90001_5x4.png',0x3c,0x3c),'bb_20':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed00001_5x4.png',0x3c,0x3c),'bb_27':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed10001_5x4.png',0x3c,0x3c),'bb_22':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed20001_5x4.png',0x3c,0x3c),'bb_23':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed30001_5x4.png',0x3c,0x3c),'bb_24':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed40001_5x4.png',0x3c,0x3c),'bb_25':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed50001_5x4.png',0x3c,0x3c),'bb_28':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed60001_5x4.png',0x3c,0x3c),'bb_21':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed70001_5x4.png',0x3c,0x3c),'bb_26':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed80001_5x4.png',0x3c,0x3c),'bb_29':new ig['AnimationSheet']('media/graphics/games/sprite/cursed/cursed90001_5x4.png',0x3c,0x3c),'bb_30':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind00001_5x4.png',0x3c,0x3c),'bb_37':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind10001_5x4.png',0x3c,0x3c),'bb_32':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind20001_5x4.png',0x3c,0x3c),'bb_33':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind30001_5x4.png',0x3c,0x3c),'bb_34':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind40001_5x4.png',0x3c,0x3c),'bb_35':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind50001_5x4.png',0x3c,0x3c),'bb_38':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind60001_5x4.png',0x3c,0x3c),'bb_31':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind70001_5x4.png',0x3c,0x3c),'bb_36':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind80001_5x4.png',0x3c,0x3c),'bb_39':new ig['AnimationSheet']('media/graphics/games/sprite/blind/blind90001_5x4.png',0x3c,0x3c),'bb_100':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/bomb0001_5x4.png',0x3c,0x3c),'bb_101':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/star0001_5x4.png',0x3c,0x3c),'bb_102':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/rainbow0001_5x4.png',0x3c,0x3c),'bb_103':new ig['AnimationSheet']('media/graphics/games/sprite/powerup/lights0001_5x4.png',0x3c,0x3c),'bb_104':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/stone0001_5x4.png',0x3c,0x3c),'bb_105':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/spikes0001_5x4.png',0x3c,0x3c),'bb_106':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/skull0001_5x4.png',0x3c,0x3c),'bb_107':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/clock0001_5x4.png',0x3c,0x3c),'bb_108':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/shield0001_5x4.png',0x3c,0x3c),'bb_109':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/question0001_5x4.png',0x3c,0x3c),'bb_110':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/shoot_chance_plus.png',0x3c,0x3c),'bb_111':new ig['AnimationSheet']('media/graphics/games/sprite/obstacle/random_powerup.png',0x3c,0x3c),'bb_999':new ig['AnimationSheet']('media/graphics/games/sprite/block.png',0x3c,0x3c)
}];

});
ig['baked']=!0x0;
ig['module']('game.entities.game.bubble')['requires']('impact.entity','plugins.animation-scaling','game.entities.game.bubble-set')['defines'](function(){
BUBBLE_STATE={
'KILL':0x0,'SWITCH':0x1,'REVEAL':0x2,'CURSE':0x3,'BLIND':0x4,'CLOCK':0x5,'SWITCH':0x6
};
EntityBubble=ig['Entity']['extend']({
'bubbleSetIndex':0x0,'animSheetArr':null,'size':new Vector2(0x32,0x32),'offset':new Vector2(0x5,0x5),'gravityFactor':0x0,'maxVel':{
'x':0x3e8,'y':0x3e8
},'type':ig['Entity']['TYPE']['BUBBLE'],'stickedCeil':!0x1,'countDown':null,'underBubble':null,'visible':!0x0,'init':function(_0x364b98,_0x3cc978,_0x4913a4){
this['parent'](_0x364b98,_0x3cc978,_0x4913a4);
this['reAnchorPosition'](ENTITY_ANCHOR['CENTER']);
ig['game']['bubbleSetIndex']&&(this['bubbleSetIndex']=ig['game']['bubbleSetIndex']);
this['animSheetArr']=BUBBLE_SET[this['bubbleSetIndex']];
Array['isArray'](_0x4913a4['bubbleType'])&&(this['bubbleType']=_0x4913a4['bubbleType'][0x0],this['underBubbleType']=_0x4913a4['bubbleType'][0x1]);
this['bubbleType']||(this['bubbleType']=this['randomNormalColor']());
this['updateAnimationSheet'](this['bubbleType']);
this['initSpecialEffect']();
this['currentAnim']&&(this['currentAnim']['useAnimationScaling']=!0x0);

},'_randomColor':function(_0x260eff){
_0x260eff=_0x260eff['filter'](function(_0x12e84b){
return _0x12e84b!=ig['game']['lastType'];

});
this['otherCanonBubble']&&(_0x260eff=_0x260eff['filter'](function(_0x508cbe,_0x59a6ab){
return _0x59a6ab!=_0x508cbe;

}['bind'](null,this['otherCanonBubble']['bubbleType'])));
return 0x0==_0x260eff['length']?!this['canonBubble']||this['canonBubble']&&ig['game']['isWin']?null:ig['game']['lastType']:_0x260eff[ig['random'](0x0,_0x260eff['length']-0x1)];

},'randomNormalColor':function(){
if(0x0==ig['game']['gameController']['_LOADED_LEVEL_DATA']['_NORMAL_BUBBLES']['length'])throw'No\x20array\x20bubble';
var _0x338625=ig['game']['gameController']['_LOADED_LEVEL_DATA']['_NORMAL_BUBBLES'];
this['canonBubble']&&(_0x338625=ig['game']['spawnSet']);
_0x338625=this['_randomColor'](_0x338625);
if(!_0x338625&&(_0x338625=ig['game']['gameController']['_LOADED_LEVEL_DATA']['_NORMAL_BUBBLES'],_0x338625=this['_randomColor'](_0x338625),_0x338625||(_0x338625=ig['game']['lastType']),_0x338625||(_0x338625=ig['game']['gameController']['_LOADED_LEVEL_DATA']['_NORMAL_BUBBLES'][0x0]),!_0x338625))throw'Can\x27t\x20generate\x20bubble';
return ig['game']['lastType']=_0x338625;

},'initSpecialEffect':function(){
switch(this['bubbleType']){
case BUBBLE_TYPE['GREY_10']:this['underBubble']||(this['underBubble']=ig['game']['spawnEntity'](EntityBubble,this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y'],{
'parentEntity':this,'zIndex':this['zIndex']+0xa,'visible':!0x1
}));
break;
case BUBBLE_TYPE['CURSED_20']:this['countDown']=0x3;
break;
case BUBBLE_TYPE['BLIND_30']:this['countDown']=0x2;
break;
case BUBBLE_TYPE['CLOCK']:this['countDown']=0x2;
this['underBubble']||(this['underBubble']=ig['game']['spawnEntity'](EntityBubble,this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y'],{
'parentEntity':this,'zIndex':this['zIndex']+0xa
}));
break;
case BUBBLE_TYPE['SHIELD']:this['underBubble']||(this['underBubble']=ig['game']['spawnEntity'](EntityBubble,this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y'],{
'parentEntity':this,'zIndex':this['zIndex']+0xa,'bubbleType':this['underBubbleType']
}));
break;
case BUBBLE_TYPE['QUESTION']:this['underBubble']||(this['underBubble']=ig['game']['spawnEntity'](EntityBubble,this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y'],{
'parentEntity':this,'zIndex':this['zIndex']+0xa,'bubbleType':this['underBubbleType']
}));
break;
case BUBBLE_TYPE['CHANCE']:var _0x16bdb2=[0x1,0x2,0x3,-0x1,-0x2,-0x3],_0x586d1a=_0x16bdb2;
void 0x0!==ig['game']['gameController']['_LOADED_LEVEL_DATA']['_SHOT_CHANCE_ARR']&&(_0x586d1a=ig['game']['gameController']['_LOADED_LEVEL_DATA']['_SHOT_CHANCE_ARR']);
var _0x5886ea=ig['random'](0x0,_0x586d1a['length']-0x1),_0x16bdb2=_0x16bdb2['indexOf'](_0x586d1a[_0x5886ea]);
this['addAnim']('idle',0x1,[_0x16bdb2]);
this['addAnim']('pop',0x1,[_0x16bdb2]);
this['currentAnim']=this['anims']['idle'];
this['shootChance']=_0x586d1a[_0x5886ea];
this['underBubble']||(this['underBubble']=ig['game']['spawnEntity'](EntityBubble,this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y'],{
'parentEntity':this,'zIndex':this['zIndex']+0xa,'bubbleType':this['underBubbleType']
}));
break;
case BUBBLE_TYPE['RANDOM_POWERUP']:var _0x586d1a=[BUBBLE_TYPE['BOM'],BUBBLE_TYPE['THUNDER'],BUBBLE_TYPE['RAINBOW'],BUBBLE_TYPE['STAR']],_0x487c3d=ig['game']['gameController']['_LOADED_LEVEL_DATA']['_LOCKED_POWERUP'];
_0x487c3d&&(_0x586d1a=_0x586d1a['filter'](function(_0x1ae888){
return!_0x487c3d['includes'](_0x1ae888);

}));
_0x5886ea=ig['random'](0x0,_0x586d1a['length']-0x1);
this['powerUp']=_0x586d1a[_0x5886ea];
_0x586d1a=0x0;
switch(this['powerUp']){
case BUBBLE_TYPE['BOM']:_0x586d1a=0x0;
break;
case BUBBLE_TYPE['THUNDER']:_0x586d1a=0x1;
break;
case BUBBLE_TYPE['RAINBOW']:_0x586d1a=0x2;
break;
case BUBBLE_TYPE['STAR']:_0x586d1a=0x3;

}this['addAnim']('idle',0x1,[_0x586d1a]);
this['addAnim']('pop',0x1,[0x4+_0x586d1a]);
this['currentAnim']=this['anims']['idle'];
this['underBubble']||(this['underBubble']=ig['game']['spawnEntity'](EntityBubble,this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y'],{
'parentEntity':this,'zIndex':this['zIndex']+0xa,'bubbleType':this['underBubbleType']
}));

}
},'updateAnimationSheet':function(_0x17b77d){
this['bubbleType']=_0x17b77d;
this['bubbleType']==BUBBLE_TYPE['BLOCK']?(this['animSheet']=this['animSheetArr']['bb_'+this['bubbleType']],this['addAnim']('idle',0x1,[0x0]),this['currentAnim']=this['anims']['idle']):(this['animSheet']=this['animSheetArr']['bb_'+this['bubbleType']],this['addAnim']('idle',0x1,[0x0]),this['addAnim']('pop',_GAME_SETTINGS['PopTime']/0x14,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9,0xa,0xb,0xc,0xd,0xe,0xf,0x10,0x11,0x12,0x13]),this['currentAnim']=this['anims']['idle'],this['currentAnim']['angle']=0x0);

},'updateSound':function(){
switch(this['bubbleType']){
case BUBBLE_TYPE['RAINBOW']:case BUBBLE_TYPE['QUESTION']:case BUBBLE_TYPE['STAR']:0xc==this['currentAnim']['frame']&&ig['soundHandler']['sfxPlayer']['play']('star');
break;
case BUBBLE_TYPE['SPIKE']:case BUBBLE_TYPE['BOM']:0xc==this['currentAnim']['frame']&&ig['soundHandler']['sfxPlayer']['play']('boom');
break;
case BUBBLE_TYPE['STONE']:0xc==this['currentAnim']['frame']&&ig['soundHandler']['sfxPlayer']['play']('rock');
break;
case BUBBLE_TYPE['THUNDER']:0xa==this['currentAnim']['frame']&&ig['soundHandler']['sfxPlayer']['play']('thunder');
break;
case BUBBLE_TYPE['SKULL']:this['bubbleState']==BUBBLE_STATE['KILL']&&0x1==this['currentAnim']['frame']&&ig['soundHandler']['sfxPlayer']['play']('skull');
break;
case BUBBLE_TYPE['GREY_11']:case BUBBLE_TYPE['GREY_12']:case BUBBLE_TYPE['GREY_13']:case BUBBLE_TYPE['GREY_14']:case BUBBLE_TYPE['GREY_15']:case BUBBLE_TYPE['GREY_16']:case BUBBLE_TYPE['GREY_17']:case BUBBLE_TYPE['GREY_18']:case BUBBLE_TYPE['GREY_19']:this['bubbleState']==BUBBLE_STATE['REVEAL']&&0xa==this['currentAnim']['frame']&&ig['soundHandler']['sfxPlayer']['play']('stick');
break;
case BUBBLE_TYPE['CLOCK']:this['bubbleState']!=BUBBLE_STATE['KILL']&&0xa==this['currentAnim']['frame']&&ig['soundHandler']['sfxPlayer']['play']('clock');
break;
case BUBBLE_TYPE['SHIELD']:0xc==this['currentAnim']['frame']&&ig['soundHandler']['sfxPlayer']['play']('shield');
break;
case BUBBLE_TYPE['CHANCE']:case BUBBLE_TYPE['RANDOM_POWERUP']:this['bubbleState']==BUBBLE_STATE['KILL']&&!this['_sounded']&&(this['_sounded']=!0x0,ig['soundHandler']['sfxPlayer']['play']('star'));
break;
default:this['bubbleState']==BUBBLE_STATE['KILL']&&0xc==this['currentAnim']['frame']&&ig['soundHandler']['sfxPlayer']['play']('bubblePop');

}
},'bubbleState':null,'updateAnimation':function(){
if(null!=this['bubbleState']&&this['currentAnim']['loopCount']){
switch(this['bubbleState']){
case BUBBLE_STATE['KILL']:this['kill']();
break;
case BUBBLE_STATE['REVEAL']:this['underBubble']&&(this['updateAnimationSheet'](this['underBubble']['bubbleType']),this['underBubble']['kill'](),this['underBubble']=null);
break;
case BUBBLE_STATE['BLIND']:this['updateAnimationSheet'](BUBBLE_TYPE['NORMAL_9']);
break;
case BUBBLE_STATE['CURSE']:this['updateAnimationSheet'](BUBBLE_TYPE['CURSED_20']);
this['initSpecialEffect']();
break;
case BUBBLE_STATE['CLOCK']:this['currentAnim']=this['anims']['idle'];
this['underBubble']['updateAnimationSheet'](this['randomNormalColor']());
break;
case BUBBLE_STATE['SWITCH']:switch(this['bubbleType']){
case BUBBLE_TYPE['QUESTION']:this['updateAnimationSheet'](this['randomNormalColor']());
break;
case BUBBLE_TYPE['STAR']:case BUBBLE_TYPE['SHIELD']:this['updateAnimationSheet'](this['underBubble']['bubbleType']);

}this['underBubble']&&(this['underBubble']['kill'](),this['underBubble']=null);
'function'==typeof this['waitToSwitchCallBack']&&this['waitToSwitchCallBack']();

}this['bubbleState']=null;
this['onAnimation']=!0x1;

}
},'updatePosition':function(_0x4fef2e,_0x4ed899,_0x104786,_0x4158ad){
if(_0x104786){
_0x4fef2e-=0.5*this['size']['x'];
_0x4ed899-=0.5*this['size']['y'];
_0x104786=Math['abs'](this['pos']['y']-_0x4ed899);
var _0x1746ce=ig['game']['firstCheckRow']?_GAME_SETTINGS['FirstNewRowTime']:_GAME_SETTINGS['NewRowTime'],_0x1a514f=0.1;
0x0<_0x104786&&(_0x1a514f=Math['ceil'](_0x104786/BUBBLE_SIZE)*_0x1746ce,_0x1a514f=Math['max'](_0x1a514f,0x3*_0x1746ce));
this['tween']({
'pos':{
'x':_0x4fef2e,'y':_0x4ed899
}
},_0x1a514f,{
'onComplete':function(_0x236f5e){
'function'==typeof _0x236f5e&&_0x236f5e();

}['bind'](this,_0x4158ad)
})['start']();

}else this['pos']['x']=_0x4fef2e-0.5*this['size']['x'],this['pos']['y']=_0x4ed899-0.5*this['size']['y'];

},'_beforeOverride':0x1,'_beforeOverrideUnder':0x1,'_overrided':!0x1,'update':function(){
if(ig['game']['firstCheckRow']){
if(this['_overrided']||(this['_beforeOverride']=this['currentAnim']['alpha'],this['underBubble']&&(this['_beforeOverrideUnder']=this['underBubble']['currentAnim']['alpha']),this['_overrided']=!0x0),this['parentEntity']){
var _0x1bd37f=this['pos']['y']-this['parentEntity']['pos']['y'];
0x5<=Math['floor'](_0x1bd37f/BUBBLE_SIZE)?(_0x1bd37f=0x1-(this['pos']['y']-0x5*BUBBLE_SIZE)/(0x2*BUBBLE_SIZE),_0x1bd37f=_0x1bd37f['limit'](0x0,0x1),this['currentAnim']['alpha']=_0x1bd37f,this['underBubble']&&(this['underBubble']['currentAnim']['alpha']=_0x1bd37f)):(this['currentAnim']['alpha']=0x1,this['underBubble']&&(this['underBubble']['currentAnim']['alpha']=0x1));

}
}else this['_overrided']&&(this['currentAnim']['alpha']=this['_beforeOverride'],this['underBubble']&&(this['underBubble']['currentAnim']['alpha']=this['_beforeOverrideUnder'])),this['_overrided']=!0x1;
this['waitToKill']&&this['pos']['y']>this['parentEntity']['pos']['y']+this['parentEntity']['size']['y']&&this['kill']();
this['parent']();
this['checkCollision']();
this['updateSound']();
this['underBubble']&&(this['underBubble']['pos']['x']=this['pos']['x'],this['underBubble']['pos']['y']=this['pos']['y'],this['ignoreUpdateZIndex']||(this['underBubble']['zIndex']=this['zIndex']-0xa));
this['parentEntity']&&this['ignoreUpdateZIndex']&&(_0x1bd37f=this['pos']['y']-this['offset']['y']-(this['parentEntity']['pos']['y']+BUBBLE_SIZE),0x0>=_0x1bd37f?this['overrideZindex']||(this['overrideZindexValue']=this['zIndex'],this['overrideZindex']=!0x0,this['zIndex']=this['parentEntity']['zIndex']+0xa,ig['game']['sortEntitiesDeferred']()):this['overrideZindex']&&(this['zIndex']=this['overrideZindexValue'],this['overrideZindex']=!0x1,ig['game']['sortEntitiesDeferred']()));
this['updateAnimation']();

},'kill':function(){
void 0x0!==this['endScore']&&ig['game']['gameController']&&ig['game']['gameController']['updateScore'](this['endScore']);
if(!ig['game']['isGameOver'])switch(this['bubbleType']){
case BUBBLE_TYPE['CHANCE']:if(this['_chanceDrop'])break;
if(ig['game']['gameController'])ig['game']['gameController']['onShootLeftChange'](this['shootChance']);
break;
case BUBBLE_TYPE['RANDOM_POWERUP']:if(ig['game']['gameController'])ig['game']['gameController']['onPowerUpUsed'](this['powerUp'],0x1);

}this['onAnimation']=!0x1;
this['underBubble']&&this['underBubble']['kill']();
if('function'==typeof this['onKillCallback'])this['onKillCallback']();
this['parent']();

},'draw':function(){
if(this['visible']){
var _0x1f97db=ig['system']['context'];
_0x1f97db['save']();
this['parent']();
_DEBUG['HitTest']&&this['hitTest']&&(_0x1f97db['fillStyle']='rgba(255,255,255,0.5)',_0x1f97db['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']));
_0x1f97db['globalAlpha']=this['currentAnim']['alpha'];
if(0x0<this['countDown']&&null==this['bubbleState']){
switch(this['bubbleType']){
case BUBBLE_TYPE['BLIND_30']:_0x1f97db['fillStyle']='rgb(255,\x20198,\x20249)';
break;
default:_0x1f97db['fillStyle']='rgb(255,\x20255,\x20255)';

}_0x1f97db['textBaseline']='middle';
_0x1f97db['font']='24px\x20frankfurt';
_0x1f97db['fillText'](this['countDown'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.4*this['size']['y']);

}_0x1f97db['restore']();

}
},'isAnimationPop':function(){
switch(this['bubbleType']){
case BUBBLE_TYPE['QUESTION']:case BUBBLE_TYPE['SHIELD']:case BUBBLE_TYPE['STAR']:return!0x0;

}return!0x1;

},'isPopRemove':function(_0x3dbaeb){
switch(this['bubbleType']){
case BUBBLE_TYPE['BLOCK']:case BUBBLE_TYPE['QUESTION']:case BUBBLE_TYPE['SHIELD']:case BUBBLE_TYPE['STAR']:return!0x1;
case BUBBLE_TYPE['STONE']:case BUBBLE_TYPE['CURSED_20']:if(_0x3dbaeb!=BUBBLE_TYPE['BOM'])return!0x1;

}return!0x0;

},'_animationPop':function(_0x19f709,_0x1d52fa){
this['onAnimation']=!0x0;
ig['tweensController']['wait'](this,_0x19f709,function(){
this['currentAnim']=this['anims']['pop']['rewind']();
this['bubbleState']=BUBBLE_STATE['SWITCH'];

}['bind'](this));
this['waitToSwitchCallBack']=_0x1d52fa;

},'poop':function(_0x5f51c9,_0x5711fa){
_0x5f51c9||(_0x5f51c9=0x0);
switch(this['bubbleType']){
case BUBBLE_TYPE['QUESTION']:case BUBBLE_TYPE['SHIELD']:case BUBBLE_TYPE['STAR']:this['_animationPop'](_0x5f51c9,_0x5711fa);
return;
case BUBBLE_TYPE['CHANCE']:case BUBBLE_TYPE['RANDOM_POWERUP']:var _0x42472c=ig['game']['gameController']['shootLeftPanel'];
switch(this['powerUp']){
case BUBBLE_TYPE['BOM']:_0x42472c=ig['game']['gameController']['powerUpsBom'];
break;
case BUBBLE_TYPE['THUNDER']:_0x42472c=ig['game']['gameController']['powerUpsThunder'];
break;
case BUBBLE_TYPE['RAINBOW']:_0x42472c=ig['game']['gameController']['powerUpsRainbow'];
break;
case BUBBLE_TYPE['STAR']:_0x42472c=ig['game']['gameController']['powerUpsStar'];

}this['zIndex']=_0x42472c['zIndex']+0x64;
this['ignoreUpdateZIndex']=!0x0;
_0x42472c={
'x':this['pos']['x']-_0x42472c['pos']['x']+0x4,'y':this['pos']['y']-_0x42472c['pos']['y']+0x3
};
this['currentAnim']=this['anims']['pop']['rewind']();
this['tween']({
'offset':_0x42472c,'currentAnim':{
'alpha':0.7
}
},0.9*_GAME_SETTINGS['PopTime'])['start']();
break;
case BUBBLE_TYPE['SKULL']:_0x5711fa=function(){
this['parentEntity']['switchState'](GAME_AREA_STATE['GAMEOVER'],{
'isWin':!0x1
});

}['bind'](this);

}this['onAnimation']=!0x0;
ig['tweensController']['wait'](this,_0x5f51c9,function(){
this['currentAnim']=this['anims']['pop']['rewind']();
this['checkAgainst']=this['type']=ig['Entity']['TYPE']['NONE'];
this['bubbleState']=BUBBLE_STATE['KILL'];

}['bind'](this));
this['underBubble']&&this['underBubble']['poop'](_0x5f51c9);
this['onKillCallback']=_0x5711fa;

},'clock':function(){
this['currentAnim']=this['anims']['pop']['rewind']();
this['bubbleState']=BUBBLE_STATE['CLOCK'];
this['onAnimation']=!0x0;

},'blind':function(){
switch(this['bubbleType']){
case BUBBLE_TYPE['NORMAL_1']:case BUBBLE_TYPE['NORMAL_2']:case BUBBLE_TYPE['NORMAL_3']:case BUBBLE_TYPE['NORMAL_4']:case BUBBLE_TYPE['NORMAL_5']:case BUBBLE_TYPE['NORMAL_6']:case BUBBLE_TYPE['NORMAL_7']:case BUBBLE_TYPE['NORMAL_8']:case BUBBLE_TYPE['NORMAL_9']:ig['soundHandler']['sfxPlayer']['play']('blind');
this['bubbleType']+=BUBBLE_TYPE['BLIND_30'];
this['animSheet']=this['animSheetArr']['bb_'+this['bubbleType']];
this['addAnim']('idle',0x1,[0x0]);
this['addAnim']('pop',_GAME_SETTINGS['PopTime']/0x14,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9,0xa,0xb,0xc,0xd,0xe,0xf,0x10,0x11,0x12,0x13]);
this['currentAnim']=this['anims']['pop']['rewind']();
this['bubbleState']=BUBBLE_STATE['BLIND'];
this['onAnimation']=!0x0;
break;
case BUBBLE_TYPE['CLOCK']:case BUBBLE_TYPE['SHIELD']:case BUBBLE_TYPE['QUESTION']:case BUBBLE_TYPE['RANDOM_POWERUP']:case BUBBLE_TYPE['CHANCE']:ig['soundHandler']['sfxPlayer']['play']('blind');
var _0x487cd7=this['underBubble']['bubbleType'];
0x0<_0x487cd7&&0x9>_0x487cd7&&(this['underBubble']['bubbleType']+=BUBBLE_TYPE['BLIND_30'],this['underBubble']['animSheet']=this['underBubble']['animSheetArr']['bb_'+this['underBubble']['bubbleType']],this['underBubble']['addAnim']('idle',0x1,[0x0]),this['underBubble']['addAnim']('pop',_GAME_SETTINGS['PopTime']/0x14,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9,0xa,0xb,0xc,0xd,0xe,0xf,0x10,0x11,0x12,0x13]),this['underBubble']['currentAnim']=this['underBubble']['anims']['pop']['rewind'](),this['underBubble']['bubbleState']=BUBBLE_STATE['BLIND']);
break;
case BUBBLE_TYPE['BLIND_30']:this['updateAnimationSheet'](BUBBLE_TYPE['NORMAL_9']),this['countDown']=null;

}
},'cursed':function(){
switch(this['bubbleType']){
case BUBBLE_TYPE['NORMAL_1']:case BUBBLE_TYPE['NORMAL_2']:case BUBBLE_TYPE['NORMAL_3']:case BUBBLE_TYPE['NORMAL_4']:case BUBBLE_TYPE['NORMAL_5']:case BUBBLE_TYPE['NORMAL_6']:case BUBBLE_TYPE['NORMAL_7']:case BUBBLE_TYPE['NORMAL_8']:case BUBBLE_TYPE['NORMAL_9']:ig['soundHandler']['sfxPlayer']['play']('curse');
this['bubbleType']+=BUBBLE_TYPE['CURSED_20'];
this['updateAnimationSheet'](this['bubbleType']);
this['currentAnim']=this['anims']['pop']['rewind']();
this['bubbleState']=BUBBLE_STATE['CURSE'];
this['onAnimation']=!0x0;
break;
case BUBBLE_TYPE['CLOCK']:case BUBBLE_TYPE['SHIELD']:case BUBBLE_TYPE['QUESTION']:case BUBBLE_TYPE['RANDOM_POWERUP']:case BUBBLE_TYPE['CHANCE']:ig['soundHandler']['sfxPlayer']['play']('curse');
var _0x32a704=this['underBubble']['bubbleType'];
BUBBLE_TYPE['NORMAL_1']<=_0x32a704&&_0x32a704<=BUBBLE_TYPE['NORMAL_9']&&(this['bubbleType']=_0x32a704=this['underBubble']['bubbleType']+BUBBLE_TYPE['CURSED_20'],this['animSheet']=this['underBubble']['animSheetArr']['bb_'+_0x32a704],this['addAnim']('idle',0x1,[0x0]),this['addAnim']('pop',_GAME_SETTINGS['PopTime']/0x14,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9,0xa,0xb,0xc,0xd,0xe,0xf,0x10,0x11,0x12,0x13]),this['currentAnim']=this['anims']['pop']['rewind'](),this['bubbleState']=BUBBLE_STATE['CURSE'],this['onAnimation']=!0x0,this['underBubble']&&(this['underBubble']['kill'](),this['underBubble']=null));

}
},'reveal':function(_0x5e438f){
this['onAnimation']=!0x0;
ig['tweensController']['wait'](this,_0x5e438f,function(){
this['updateAnimationSheet'](this['bubbleType']+this['underBubble']['bubbleType']);
this['currentAnim']=this['anims']['pop']['rewind']();
this['bubbleState']=BUBBLE_STATE['REVEAL'];

}['bind'](this));

},'drop':function(_0x263688){
this['onAnimation']=!0x0;
ig['tweensController']['wait'](this,_0x263688,function(){
ig['game']['isGameOver']||ig['soundHandler']['sfxPlayer']['play']('drop');
this['vel']={
'x':ig['random'](-0x3c,0x3c),'y':ig['random'](-0xc8,-0x190)
};
this['currentAnim']['alpha']=0.75;
this['gravityFactor']=0xa;
this['checkAgainst']=this['type']=ig['Entity']['TYPE']['NONE'];
this['zIndex']+=0x64;
switch(this['bubbleType']){
case BUBBLE_TYPE['CHANCE']:this['waitToKill']=this['_chanceDrop']=!0x0;
break;
case BUBBLE_TYPE['RANDOM_POWERUP']:ig['game']['isGameOver']?this['waitToKill']=!0x0:ig['tweensController']['wait'](this,_GAME_SETTINGS['LoseTweenTime']*ig['randomFloat'](0.4,0.6),function(){
this['gravityFactor']=0x0;
this['vel']={
'x':0x0,'y':0x0
};
this['poop']();

}['bind'](this));
break;
default:this['waitToKill']=!0x0;

}
}['bind'](this));

},'distance':function(_0x25851a){
var _0x4f50bc=this['pos']['x']+this['size']['x']/0x2-(_0x25851a['pos']['x']+_0x25851a['size']['x']/0x2);
_0x25851a=this['pos']['y']+this['size']['y']/0x2-(_0x25851a['pos']['y']+_0x25851a['size']['y']/0x2);
return Math['sqrt'](_0x4f50bc*_0x4f50bc+_0x25851a*_0x25851a);

},'checkCollision':function(){
if(!ig['game']['isGameOver']&&this['type']==ig['Entity']['TYPE']['FLYING_BUBBLE'])for(var _0x39c4b6=ig['game']['gameArea']['tileMap'],_0x447472=new Vector2(this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']),_0x3af3c1=0x0;
_0x3af3c1<_0x39c4b6['length'];
_0x3af3c1++)for(var _0x97bdf9=_0x39c4b6[_0x3af3c1],_0x1cfa7c=0x0;
_0x1cfa7c<_0x97bdf9['length'];
_0x1cfa7c++){
var _0x33390c=_0x97bdf9[_0x1cfa7c];
if(_0x33390c['stickedBubble']&&ig['distance'](_0x447472,_0x33390c)<=BUBBLE_SIZE){
this['vel']['x']=this['vel']['y']=0x0;
this['type']=ig['Entity']['TYPE']['BUBBLE'];
ig['game']['gameArea']['switchState'](GAME_AREA_STATE['ON_BUBBLES_STICK'],{
'newBubble':this,'tileHitted':_0x33390c
});
_DEBUG['HitTest']&&(ig['game']['hitBox']=_0x447472,ig['game']['hitBoxTarget']=_0x33390c);
return;

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game.direction')['requires']('impact.entity')['defines'](function(){
EntityDirection=ig['Entity']['extend']({
'ignorePause':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/games/direction.png',0x48,0x46),'size':{
'x':0x48,'y':0x46
},'visible':!0x0,'init':function(_0x9c33a1,_0x3c2e16,_0x547371){
this['parent'](_0x9c33a1,_0x3c2e16,_0x547371);
this['addAnim']('idle',0x1,[0x0]);
this['pos']={
'x':this['target']['x']-this['size']['x'],'y':this['target']['y']
};
this['isBottom']&&(this['currentAnim']['flip']={
'x':!0x0,'y':!0x0
},this['pos']={
'x':this['target']['x'],'y':this['target']['y']-this['size']['y']
});
this['isBottomRight']&&(this['currentAnim']['flip']={
'x':!0x1,'y':!0x0
},this['pos']={
'x':this['target']['x']-this['size']['x'],'y':this['target']['y']-this['size']['y']
});

},'_offset':{
'x':0x0,'y':0x0
},'distance':0x14,'sign':0x1,'update':function(){
this['parent']();
0x0>=this['_offset']['x']?this['sign']=0x1:this['_offset']['x']>=this['distance']&&(this['sign']=-0x1);
var _0x4520f3=0x2*this['distance']*ig['system']['tick'],_0x161d8a=this['distance'],_0xfb9c80=-this['distance'],_0x5185cd=-0x1,_0x16f139=0x1;
this['isBottom']&&(_0xfb9c80=_0x161d8a=0x0);
this['isBottomRight']&&(_0xfb9c80=_0x161d8a=this['distance'],_0x16f139=_0x5185cd=-0x1);
this['_offset']['x']+=_0x4520f3*this['sign'];
this['_offset']['y']=this['_offset']['x'];
this['offset']['x']=_0x161d8a+this['_offset']['x']*_0x5185cd;
this['offset']['y']=_0xfb9c80+this['_offset']['y']*_0x16f139;

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.popup.tutorial')['requires']('game.entities.controllers.controller','game.entities.ui.ui','game.entities.ui.ui-text','game.entities.popup.popup','game.entities.game.direction')['defines'](function(){
EntityTutorial=EntityController['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/games/background/tutorial.png',0x1cc,0xe6),'size':new Vector2(0x1cc,0xe6),'titleText':'Tutorial','ignorePause':!0x0,'init':function(_0x4a73e5,_0x94770b,_0x2c8bad){
this['parent'](_0x4a73e5,_0x94770b,_0x2c8bad);
this['addAnim']('idle',0x1,[0x0]);
this['tutorialID']=_0x2c8bad['tutorialID'];
this['zIndex']=_0x2c8bad['zIndex']||0x0;
this['title']=this['spawnEntity'](EntityTextSimple,0.5*this['size']['x'],0.25*this['size']['y'],{
'fontSize':0x3c,'fontColor':'#FFD400','text':this['titleText']
});
_0x4a73e5=this['tutorialID'];
Array['isArray'](this['tutorialID'])&&(_0x4a73e5=ig['ua']['mobile']?this['tutorialID'][0x1]:this['tutorialID'][0x0]);
this['content']=this['spawnEntity'](EntityTextMultiLine,0.05*this['size']['x'],0.2*this['size']['y'],{
'size':{
'x':0.9*this['size']['x'],'y':0.6*this['size']['y']
},'text':_STRINGS['Tutorial'][_0x4a73e5]
});
this['button']=this['spawnEntity'](EntityButtonOK,0.5*this['size']['x'],0.8*this['size']['y'],{
'btnCallback':this['kill']['bind'](this),'ignorePause':!0x0
});
switch(_0x4a73e5){
case'RAINBOW':_0x4a73e5=ig['game']['gameController']['powerUpsRainbow'];
this['direction']=this['spawnEntity'](EntityDirection,-0x3e8,-0x3e8,{
'target':{
'x':_0x4a73e5['pos']['x']+0.5*_0x4a73e5['size']['x'],'y':_0x4a73e5['pos']['y']+0.5*_0x4a73e5['size']['y']
},'zIndex':_0x4a73e5['zIndex']+0xa
});
break;
case'SHOTCHANCE':_0x4a73e5=ig['game']['gameController']['shootLeftPanel'];
this['direction']=this['spawnEntity'](EntityDirection,-0x3e8,-0x3e8,{
'target':{
'x':_0x4a73e5['pos']['x']+0.5*_0x4a73e5['size']['x'],'y':_0x4a73e5['pos']['y']+0.5*_0x4a73e5['size']['y']
},'zIndex':_0x4a73e5['zIndex']+0xa,'isBottom':!0x0
});
break;
case'SWAP-PC':case'SWAP-MOBILE':_0x4a73e5=ig['game']['gameController']['gameArea']['canon']['swapBubble'];
this['direction']=this['spawnEntity'](EntityDirection,-0x3e8,-0x3e8,{
'target':{
'x':_0x4a73e5['pos']['x']+0.5*_0x4a73e5['size']['x'],'y':_0x4a73e5['pos']['y']+0.5*_0x4a73e5['size']['y']
},'zIndex':_0x4a73e5['zIndex']+0xa,'isBottomRight':!0x0
});
break;
case'CURSE':case'BOM':_0x4a73e5=ig['game']['gameController']['powerUpsBom'];
this['direction']=this['spawnEntity'](EntityDirection,-0x3e8,-0x3e8,{
'target':{
'x':_0x4a73e5['pos']['x']+0.5*_0x4a73e5['size']['x'],'y':_0x4a73e5['pos']['y']+0.5*_0x4a73e5['size']['y']
},'zIndex':_0x4a73e5['zIndex']+0xa,'isBottomRight':!0x0
});
break;
case'THUNDER':_0x4a73e5=ig['game']['gameController']['powerUpsThunder'];
this['direction']=this['spawnEntity'](EntityDirection,-0x3e8,-0x3e8,{
'target':{
'x':_0x4a73e5['pos']['x']+0.5*_0x4a73e5['size']['x'],'y':_0x4a73e5['pos']['y']+0.5*_0x4a73e5['size']['y']
},'zIndex':_0x4a73e5['zIndex']+0xa,'isBottomRight':!0x0
});
break;
case'BOMANDTHUNDER':_0x4a73e5=ig['game']['gameController']['powerUpsThunder'];
this['direction']=this['spawnEntity'](EntityDirection,-0x3e8,-0x3e8,{
'target':{
'x':_0x4a73e5['pos']['x']+0.5*_0x4a73e5['size']['x'],'y':_0x4a73e5['pos']['y']+0.5*_0x4a73e5['size']['y']
},'zIndex':_0x4a73e5['zIndex']+0xa,'isBottomRight':!0x0
});
_0x4a73e5=ig['game']['gameController']['powerUpsBom'];
this['direction2']=this['spawnEntity'](EntityDirection,-0x3e8,-0x3e8,{
'target':{
'x':_0x4a73e5['pos']['x']+0.5*_0x4a73e5['size']['x'],'y':_0x4a73e5['pos']['y']+0.5*_0x4a73e5['size']['y']
},'zIndex':_0x4a73e5['zIndex']+0xa,'isBottomRight':!0x0
});
break;
case'SHIELD':_0x4a73e5=ig['game']['gameController']['powerUpsStar'],this['direction']=this['spawnEntity'](EntityDirection,-0x3e8,-0x3e8,{
'target':{
'x':_0x4a73e5['pos']['x']+0.5*_0x4a73e5['size']['x'],'y':_0x4a73e5['pos']['y']+0.5*_0x4a73e5['size']['y']
},'zIndex':_0x4a73e5['zIndex']+0xa,'isBottomRight':!0x0
});

}ig['game']['disableItemUnderZIndex'](this['zIndex']);
ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();

},'kill':function(){
ig['game']['paused']=!0x1;
ig['game']['enableItemUnderZIndex'](this['zIndex']);
if('function'==typeof this['onKillCallback'])this['onKillCallback']();
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game.game-areav2')['requires']('impact.entity','game.entities.game.bubble','game.entities.popup.tutorial')['defines'](function(){
BLOCK_SIZE=0x14;
EntityBlock=ig['Entity']['extend']({
'size':{
'x':0x64,'y':0x64
},'checkAgainst':ig['Entity']['TYPE']['FLYING_BUBBLE'],'blockVelDirection':{
'x':0x1,'y':0x1
},'init':function(_0x1f2085,_0x41387c,_0x47464e){
this['parent'](_0x1f2085,_0x41387c,_0x47464e);
this['reAnchorPosition']();
this['debugColor']='rgba(255,0,255,0.25)';

},'check':function(_0x1f3b4e){
_0x1f3b4e['vel']={
'x':_0x1f3b4e['vel']['x']*this['blockVelDirection']['x'],'y':_0x1f3b4e['vel']['y']*this['blockVelDirection']['y']
};
if(0x0==_0x1f3b4e['vel']['x']&&0x0==_0x1f3b4e['vel']['y'])_DEBUG['HitTest']&&(ig['game']['hitBox']=new Vector2(_0x1f3b4e['pos']['x'],_0x1f3b4e['pos']['y'])),_0x1f3b4e['type']=ig['Entity']['TYPE']['BUBBLE'],ig['game']['gameArea']['switchState'](GAME_AREA_STATE['ON_BUBBLES_STICK'],{
'newBubble':_0x1f3b4e,'tileHitted':null,'isHitCeil':!0x0
});
else if(this['blockDirection']==ig['DIRECTION']['LEFT']){
var _0x5b01d4=Math['round'](this['basePos']['x']-_0x1f3b4e['pos']['x']);
_0x1f3b4e['pos']={
'x':this['basePos']['x']+_0x1f3b4e['vel']['x']*ig['system']['tick']+_0x5b01d4,'y':_0x1f3b4e['pos']['y']+_0x1f3b4e['vel']['y']*ig['system']['tick']
};

}else this['blockDirection']==ig['DIRECTION']['RIGHT']&&(_0x5b01d4=Math['round'](_0x1f3b4e['pos']['x']+_0x1f3b4e['size']['x']-this['basePos']['x']),_0x1f3b4e['pos']={
'x':this['basePos']['x']+_0x1f3b4e['vel']['x']*ig['system']['tick']-_0x5b01d4-_0x1f3b4e['size']['x'],'y':_0x1f3b4e['pos']['y']+_0x1f3b4e['vel']['y']*ig['system']['tick']
});

}
});
TileMap=function(_0x5b8d25,_0x5e3cf7,_0x590751,_0x459978,_0x2f7ad5){
this['col']=_0x5b8d25||0x0;
this['row']=_0x5e3cf7||0x0;
this['x']=_0x459978||0x0;
this['y']=_0x2f7ad5||0x0;
this['isOddRow']=_0x590751||!0x1;
this['stickedBubble']=null;

};
GAME_AREA_STATE={
'SETUP':0x0,'INIT_MAP':0x1,'ON_BUBBLES_STICK':0x2,'ON_BUBBLES_STICK_FINISHED':0x3,'CHECK_LOSE':0x4,'CHECK_ROW':0x5,'CHECK_FLOAT':0x6,'GAMEPLAY':0x7,'SPAWN_BUBBLE_ROW':0x8,'POP_DROP':0x9,'ON_END_TURN':0x13,'GAMEOVER':0x63,'END_GAME':0x64,'TUTORIAL':0x16
};
EntityGameAreaV2=ig['Entity']['extend']({
'size':{
'x':0x2bc,'y':0x1c2
},'entityAnchor':ENTITY_ANCHOR['TOP'],'_state':GAME_AREA_STATE['SETUP'],'init':function(_0x4d5b02,_0x5ab8e1,_0x1b0137){
this['parent'](_0x4d5b02,_0x5ab8e1,_0x1b0137);
this['reAnchorPosition']();
this['blockLeft']=ig['game']['spawnEntity'](EntityBlock,this['basePos']['x']-0.5*this['size']['x'],this['basePos']['y']+0.5*this['size']['y'],{
'size':{
'x':BLOCK_SIZE,'y':0x64*this['size']['y']
},'entityAnchor':ENTITY_ANCHOR['RIGHT'],'blockVelDirection':{
'x':-0x1,'y':0x1
},'blockDirection':ig['DIRECTION']['LEFT']
});
this['blockRight']=ig['game']['spawnEntity'](EntityBlock,this['basePos']['x']+0.5*this['size']['x'],this['basePos']['y']+0.5*this['size']['y'],{
'size':{
'x':BLOCK_SIZE,'y':0x64*this['size']['y']
},'entityAnchor':ENTITY_ANCHOR['LEFT'],'blockVelDirection':{
'x':-0x1,'y':0x1
},'blockDirection':ig['DIRECTION']['RIGHT']
});
this['_levelData']=this['parentEntity']['_LOADED_LEVEL_DATA'];
this['_initialized']=!0x0;
ig['game']['gameArea']=this;
ig['game']['isGameOver']=!0x1;
ig['game']['bubbleSetIndex']=ig['random'](0x0,BUBBLE_SET['length']-0x1);

},'spawnCanon':function(){
var _0x1c61e8=this['zIndex'];
this['parentEntity']&&this['parentEntity']['gameUI']&&(_0x1c61e8=this['parentEntity']['gameUI']['zIndex']+0xa);
this['canon']=ig['game']['spawnEntity'](EntityCanon,this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+this['size']['y'],{
'parentEntity':this,'zIndex':_0x1c61e8
});
this['canon']['setup']();

},'popArr':[],'_popBubble':function(_0x14be6d,_0x1df735,_0x198b17){
var _0x5d2a39=_0x14be6d['stickedBubble'];
if(_0x5d2a39){
if(_0x5d2a39['isPopRemove'](_0x198b17))_0x14be6d['stickedBubble']=null;
else if(!_0x5d2a39['isAnimationPop'](_0x198b17))return;
_0x14be6d=Math['max'](Math['abs'](_0x1df735['row']-_0x14be6d['row']),Math['abs'](_0x1df735['col']-_0x14be6d['col']))*_GAME_SETTINGS['PopDelayPercent']*_GAME_SETTINGS['PopTime'];
this['popArr']['push']({
'bubble':_0x5d2a39,'delay':_0x14be6d
});

}
},'dropArr':[],'_dropBubble':function(_0x2a5a8b,_0x494393){
var _0x574672=_0x2a5a8b['stickedBubble'];
_0x2a5a8b['stickedBubble']=null;
var _0x45d609=Math['max'](Math['abs'](_0x494393['row']-_0x2a5a8b['row']),Math['abs'](_0x494393['col']-_0x2a5a8b['col']))*_GAME_SETTINGS['PopDelayPercent']*_GAME_SETTINGS['PopTime']+_GAME_SETTINGS['DropDelayTime'];
this['dropArr']['push']({
'bubble':_0x574672,'delay':_0x45d609
});

},'_popDrop':function(_0x43e03d){
for(var _0x3907c7=0x0;
_0x3907c7<this['popArr']['length'];
_0x3907c7++){
var _0x2d4229=this['popArr'][_0x3907c7];
_0x2d4229['bubble']&&(_0x2d4229['bubble']['poop'](_0x2d4229['delay']),this['checkAnimationArr']['push'](_0x2d4229['bubble']));

}for(_0x3907c7=0x0;
_0x3907c7<this['dropArr']['length'];
_0x3907c7++)_0x2d4229=this['dropArr'][_0x3907c7],_0x2d4229['bubble']&&(_0x2d4229['bubble']['drop'](_0x2d4229['delay']),this['checkAnimationArr']['push'](_0x2d4229['bubble']));
ig['game']['gameController']&&ig['game']['gameController']['updateScore'](this['dropArr']['length']+this['popArr']['length']);
this['popArr']=[];
this['dropArr']=[];
this['checkAnimationCallback']=_0x43e03d;

},'tileMap':[],'_spawnBubbles':function(_0x41da99){
var _0x1f1220=this['_getRowTile'](_0x41da99);
_0x41da99=this['_levelData']['_BUBBLE_DATA'][_0x41da99];
for(var _0x3c739d=0x0;
_0x3c739d<_0x1f1220['length'];
_0x3c739d++){
var _0x3b2e46=BUBBLE_TYPE['BLOCK'];
if(void 0x0!==_0x41da99&&(_0x3b2e46=_0x41da99[_0x3c739d],-0x1!=_0x3b2e46)){
var _0x10ee4d=_0x1f1220[_0x3c739d],_0x3b2e46=ig['game']['spawnEntity'](EntityBubble,_0x10ee4d['x'],_0x10ee4d['y'],{
'parentEntity':this,'zIndex':this['zIndex'],'bubbleType':_0x3b2e46
});
_0x10ee4d['stickedBubble']=_0x3b2e46;

}
}
},'_spawnTile':function(_0x36343e){
for(var _0x474d5e=this['basePos']['x'],_0x310e16=this['basePos']['y'],_0x5084ec=ig['isOdd'](_0x36343e),_0x4e0ec9=_0x5084ec?GAME_AREA_MAX_COL-0x1:GAME_AREA_MAX_COL,_0x5d2454=BUBBLE_SIZE*_0x4e0ec9,_0x84deb=[],_0x4d7f70=0x0;
_0x4d7f70<_0x4e0ec9;
_0x4d7f70++){
var _0x4316fe=new TileMap(_0x4d7f70,_0x36343e,_0x5084ec,_0x474d5e-0.5*_0x5d2454+BUBBLE_SIZE*_0x4d7f70+0.5*BUBBLE_SIZE,_0x310e16+BUBBLE_SIZE*BUBBLE_ROW_DISTANCE_PERCENT*_0x36343e);
_0x84deb['push'](_0x4316fe);

}this['tileMap']['push'](_0x84deb);

},'spawnMap':function(){
for(var _0x35d0fd=0x0;
_0x35d0fd<this['_levelData']['_BUBBLE_DATA']['length'];
_0x35d0fd++)this['_spawnTile'](_0x35d0fd),this['_spawnBubbles'](_0x35d0fd);
for(var _0x33179a=this['tileMap']['length'],_0x35d0fd=_0x33179a;
_0x35d0fd<_0x33179a+GAME_AREA_FREE_SPACE;
_0x35d0fd++)this['_spawnTile'](_0x35d0fd),this['_spawnBubbles'](_0x35d0fd);
this['_shiftRowToPos'](0x0,0x0);
this['_updateTilePosition']();

},'_shiftRowToPos':function(_0x125ed4,_0x98acfe){
for(var _0x39533b=this['basePos']['y'],_0x291d42=0x0;
_0x291d42<this['tileMap']['length'];
_0x291d42++)for(var _0x156751=this['tileMap'][_0x291d42],_0x44a13f=0x0;
_0x44a13f<_0x156751['length'];
_0x44a13f++)_0x156751[_0x44a13f]['y']=_0x39533b+BUBBLE_SIZE*BUBBLE_ROW_DISTANCE_PERCENT*_0x98acfe+BUBBLE_SIZE*BUBBLE_ROW_DISTANCE_PERCENT*(_0x291d42-_0x125ed4);

},'_shiftRow':function(_0x59e1c){
for(var _0x3a01d3=0x0;
_0x3a01d3<this['tileMap']['length'];
_0x3a01d3++)for(var _0xe6a873=this['tileMap'][_0x3a01d3],_0xc08e70=0x0;
_0xc08e70<_0xe6a873['length'];
_0xc08e70++)_0xe6a873[_0xc08e70]['y']+=BUBBLE_SIZE*BUBBLE_ROW_DISTANCE_PERCENT*_0x59e1c;

},'_addSpawnSet':function(_0x1b863d){
var _0x3b6482=_0x1b863d['bubbleType'];
_0x1b863d['underBubble']&&(_0x3b6482=_0x1b863d['underBubble']['bubbleType']);
0x1<=_0x3b6482&&0x9>=_0x3b6482&&ig['game']['spawnSet']['push'](_0x3b6482);

},'_updateTilePosition':function(_0x31fd34,_0x49cb80){
for(var _0x20a2ce=null,_0x3c0e06=0x0;
_0x3c0e06<this['tileMap']['length'];
_0x3c0e06++)for(var _0x2f7838=this['tileMap'][_0x3c0e06],_0x527b77=0x0;
_0x527b77<_0x2f7838['length'];
_0x527b77++){
var _0xdb098a=_0x2f7838[_0x527b77];
_0xdb098a['stickedBubble']&&(this['_addSpawnSet'](_0xdb098a['stickedBubble']),_0xdb098a['stickedBubble']['zIndex']=this['zIndex'],_0xdb098a['stickedBubble']['updatePosition'](_0xdb098a['x'],_0xdb098a['y'],_0x31fd34),_0x20a2ce=_0xdb098a);

}_0x20a2ce?_0x20a2ce['stickedBubble']['updatePosition'](_0x20a2ce['x'],_0x20a2ce['y'],_0x31fd34,_0x49cb80):'function'==typeof _0x49cb80&&_0x49cb80();

},'_checkBubbleInRow':function(_0x48c292){
_0x48c292=this['_getRowTile'](_0x48c292);
for(var _0x1b9fbd=0x0;
_0x1b9fbd<_0x48c292['length'];
_0x1b9fbd++)if(null!=_0x48c292[_0x1b9fbd]['stickedBubble'])return!0x0;
return!0x1;

},'_checkRow':function(_0x4afd9a){
for(var _0x1d7bcf=this['tileMap']['length']-0x1;
0x0<=_0x1d7bcf&&!this['_checkBubbleInRow'](_0x1d7bcf);
_0x1d7bcf--)this['tileMap']=this['tileMap']['slice'](0x0,_0x1d7bcf);
this['_checkBubbleInRow'](this['tileMap']['length']-0x1)&&this['_spawnTile'](this['tileMap']['length']);
this['tileMap']['length']<=GAME_AREA_MAX_ROW?this['_shiftRowToPos'](0x0,0x0):this['_shiftRowToPos'](this['tileMap']['length']-0x1,GAME_AREA_MAX_ROW-0x1);
this['_updateTilePosition'](!0x0,_0x4afd9a);

},'_generateAround':function(_0x2d31c2,_0x39db68){
var _0xfba313=_0x2d31c2['isOddRow']?0x0:-0x1,_0x1a722f=new Map();
_0x1a722f['set']('topLeft\x20',new Vector2(_0x2d31c2['col']+_0xfba313,_0x2d31c2['row']-0x1));
_0x1a722f['set']('topRight',new Vector2(_0x2d31c2['col']+_0xfba313+0x1,_0x2d31c2['row']-0x1));
_0x1a722f['set']('left\x20\x20\x20\x20',new Vector2(_0x2d31c2['col']-0x1,_0x2d31c2['row']));
_0x39db68&&_0x1a722f['set']('center\x20\x20',new Vector2(_0x2d31c2['col'],_0x2d31c2['row']));
_0x1a722f['set']('right\x20\x20\x20',new Vector2(_0x2d31c2['col']+0x1,_0x2d31c2['row']));
_0x1a722f['set']('botLeft\x20',new Vector2(_0x2d31c2['col']+_0xfba313,_0x2d31c2['row']+0x1));
_0x1a722f['set']('botRight',new Vector2(_0x2d31c2['col']+_0xfba313+0x1,_0x2d31c2['row']+0x1));
return _0x1a722f;

},'_getTile':function(_0xeb6d2b,_0x424c1e){
return!this['tileMap']||!this['tileMap'][_0x424c1e]||!this['tileMap'][_0x424c1e][_0xeb6d2b]?null:this['tileMap'][_0x424c1e][_0xeb6d2b];

},'_getRowTile':function(_0x18e1b9){
return!this['tileMap']||!this['tileMap'][_0x18e1b9]?null:this['tileMap'][_0x18e1b9];

},'_stickNewBubble':function(_0x34fc5b,_0xf191c5){
ig['soundHandler']['sfxPlayer']['play']('stick');
this['tileMap'][_0x34fc5b['row']][_0x34fc5b['col']]['stickedBubble']=_0xf191c5;
_0xf191c5['updatePosition'](_0x34fc5b['x'],_0x34fc5b['y']);

},'_getClosestTile':function(_0x4129b1){
for(var _0x1b06ff=0x3e7,_0x1477c1=null,_0x45f759=0x0;
_0x45f759<this['tileMap']['length'];
_0x45f759++)for(var _0x1c0c18=this['tileMap'][_0x45f759],_0x4cc5fd=0x0;
_0x4cc5fd<_0x1c0c18['length'];
_0x4cc5fd++){
var _0x62b5ea=_0x1c0c18[_0x4cc5fd];
if(!_0x62b5ea['stickedBubble']){
var _0xf2d00c=ig['distance'](_0x62b5ea,_0x4129b1);
_0xf2d00c<_0x1b06ff&&(_0x1b06ff=_0xf2d00c,_0x1477c1=_0x62b5ea);

}
}return _0x1477c1;

},'onBubbleStick':function(_0x52c216){
var _0x405ee8=0x3e7,_0x3e9293=null,_0x198899=new Vector2(_0x52c216['newBubble']['pos']['x']+0.5*_0x52c216['newBubble']['size']['x'],_0x52c216['newBubble']['pos']['y']+0.5*_0x52c216['newBubble']['size']['y']);
if(_0x52c216['isHitCeil'])for(var _0x3688bf=this['_getRowTile'](0x0),_0x57eebf=0x0;
_0x57eebf<_0x3688bf['length'];
_0x57eebf++){
var _0x4c8f89=_0x3688bf[_0x57eebf];
if(_0x4c8f89&&!_0x4c8f89['stickedBubble']){
var _0x3675d5=ig['distance'](_0x4c8f89,_0x198899);
_0x3675d5<_0x405ee8&&(_0x405ee8=_0x3675d5,_0x3e9293=_0x4c8f89);

}
}else _0x3e9293=this['_getClosestTile'](_0x198899);
this['_stickNewBubble'](_0x3e9293,_0x52c216['newBubble']);
return _0x3e9293;

},'_addToPopArr':function(_0x5bb8dd,_0x2e83a8){
if(0x3e8<this['tempPopArr']['length'])debugger;
-0x1==this['tempPopArr']['findIndex'](function(_0x3d0736,_0x557f7a){
return _0x557f7a['col']==_0x3d0736['col']&&_0x557f7a['row']==_0x3d0736['row'];

}['bind'](null,_0x2e83a8))&&(this['tempPopArrSize']+=0x1,this['tempPopArr']['push'](_0x2e83a8),this['checkPopRecursive'](_0x5bb8dd,_0x2e83a8));

},'checkPopRecursive':function(_0x50753d,_0xa72450){
_0x50753d<BUBBLE_TYPE['NORMAL_1']||_0x50753d>BUBBLE_TYPE['NORMAL_9']||_0x50753d==BUBBLE_TYPE['BLIND_30']||this['_generateAround'](_0xa72450)['forEach'](function(_0x3445ce){
if((_0x3445ce=this['_getTile'](_0x3445ce['x'],_0x3445ce['y']))&&_0x3445ce['stickedBubble']){
var _0x4c2b54=_0x3445ce['stickedBubble'];
switch(_0x4c2b54['bubbleType']){
case BUBBLE_TYPE['GREY_10']:break;
default:switch(_0x4c2b54=_0x4c2b54['underBubble']?_0x4c2b54['underBubble']['bubbleType']:_0x4c2b54['bubbleType'],_0x4c2b54){
case BUBBLE_TYPE['BLIND_30']:_0x50753d==BUBBLE_TYPE['NORMAL_9']&&this['_addToPopArr'](_0x50753d,_0x3445ce);
break;
case BUBBLE_TYPE['NORMAL_1']:case BUBBLE_TYPE['NORMAL_2']:case BUBBLE_TYPE['NORMAL_3']:case BUBBLE_TYPE['NORMAL_4']:case BUBBLE_TYPE['NORMAL_5']:case BUBBLE_TYPE['NORMAL_6']:case BUBBLE_TYPE['NORMAL_7']:case BUBBLE_TYPE['NORMAL_8']:_0x50753d==_0x4c2b54&&this['_addToPopArr'](_0x50753d,_0x3445ce);
break;
case BUBBLE_TYPE['NORMAL_9']:_0x50753d==BUBBLE_TYPE['NORMAL_9']&&this['_addToPopArr'](_0x50753d,_0x3445ce);
break;
case BUBBLE_TYPE['RAINBOW']:this['_addToPopArr'](_0x50753d,_0x3445ce);

}
}
}
}['bind'](this));

},'tempPopArr':[],'tempPopArraySize':0x0,'checkPop':function(_0x7a9efd){
if(!_0x7a9efd['stickedBubble'])return!0x1;
this['tempPopArr']=[];
this['tempPopArrSize']=0x1;
this['tempPopArr']['push'](_0x7a9efd);
var _0x18963c=_0x7a9efd['stickedBubble'];
this['checkPopRecursive'](_0x18963c['underBubble']?_0x18963c['underBubble']['bubbleType']:_0x18963c['bubbleType'],_0x7a9efd);
if(this['tempPopArrSize']>=_GAME_SETTINGS['BubblesToPop']){
for(_0x18963c=0x0;
_0x18963c<this['tempPopArr']['length'];
_0x18963c++){
var _0xe15a8e=this['tempPopArr'][_0x18963c];
(!_0xe15a8e||!(_0xe15a8e['stickedBubble']&&_0xe15a8e['stickedBubble']['bubbleType']==BUBBLE_TYPE['RAINBOW']))&&this['_popBubble'](_0xe15a8e,_0x7a9efd);

}return!0x0;

}return!0x1;

},'checkFloatRecursive':function(_0x18d94e,_0x4c3208,_0x57b746){
_0x4c3208||(_0x4c3208=[]);
_0x57b746||(_0x57b746=!0x0);
_0x18d94e=this['_generateAround'](_0x18d94e);
for(var _0x1d1f42=Array['from'](_0x18d94e['keys']()),_0x245a1a=0x0;
_0x245a1a<_0x1d1f42['length'];
_0x245a1a++){
var _0x3515dd=_0x18d94e['get'](_0x1d1f42[_0x245a1a]);
if(_0x57b746){
var _0x53f841=this['_getTile'](_0x3515dd['x'],_0x3515dd['y']);
if(_0x53f841&&_0x53f841['stickedBubble']){
if(_0x53f841['stickedCeil'])return!0x1;
-0x1==_0x4c3208['findIndex'](function(_0x5eb9ef){
return _0x5eb9ef['x']==_0x3515dd['x']&&_0x5eb9ef['y']==_0x3515dd['y'];

})&&(_0x4c3208['push'](new Vector2(_0x3515dd['x'],_0x3515dd['y'])),_0x57b746=this['checkFloatRecursive'](_0x53f841,_0x4c3208,_0x57b746));

}
}
}return _0x57b746;

},'checkFloat':function(_0x47ae49){
for(var _0x306764=0x0;
_0x306764<this['tileMap']['length'];
_0x306764++)for(var _0x18f63d=this['_getRowTile'](_0x306764),_0x42203c=0x0;
_0x42203c<_0x18f63d['length'];
_0x42203c++){
var _0x46ce23=this['_getTile'](_0x42203c,_0x306764);
_0x46ce23&&_0x46ce23['stickedBubble']&&(_0x46ce23['stickedCeil']=!0x1);

}for(_0x306764=0x0;
_0x306764<this['tileMap']['length'];
_0x306764++){
_0x18f63d=this['_getRowTile'](_0x306764);
for(_0x42203c=0x0;
_0x42203c<_0x18f63d['length'];
_0x42203c++)if((_0x46ce23=this['_getTile'](_0x42203c,_0x306764))&&_0x46ce23['stickedBubble'])_0x46ce23['stickedCeil']=!0x1,0x0==_0x306764?_0x46ce23['stickedCeil']=!0x0:this['checkFloatRecursive'](_0x46ce23)&&this['_dropBubble'](_0x46ce23,_0x47ae49);

}
},'handleAroundTile':function(_0x50f561,_0x51fef4){
switch(_0x51fef4['stickedBubble']['bubbleType']){
case BUBBLE_TYPE['GREY_10']:dlog('----Reveal\x20Grey');
_0x51fef4['stickedBubble']['reveal'](0x0);
this['checkAnimationArr']['push'](_0x51fef4['stickedBubble']);
break;
case BUBBLE_TYPE['SPIKE']:dlog('----Hit\x20Spike3');
var _0x35e4b8=_0x51fef4['stickedBubble'];
_0x35e4b8['currentAnim']['useAnimationScaling']=!0x0;
_0x35e4b8['tween']({
'currentAnim':{
'scale':{
'x':0.7,'y':0.7
}
}
},0.1*_GAME_SETTINGS['PopTime'],{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn'],'onComplete':function(){
this['tween']({
'currentAnim':{
'scale':{
'x':0x1,'y':0x1
}
}
},0.1*_GAME_SETTINGS['PopTime'],{
'easing':ig['Tween']['Easing']['Bounce']['EaseOut'],'onComplete':function(){
this['currentAnim']['useAnimationScaling']=!0x1;

}['bind'](this)
})['start']();

}['bind'](_0x35e4b8)
})['start']();
this['_popBubble'](_0x50f561,_0x50f561,BUBBLE_TYPE['SPIKE']);
this['_popDrop']();
break;
case BUBBLE_TYPE['SKULL']:dlog('----Hit\x20Skull'),this['_popBubble'](_0x51fef4,_0x51fef4,BUBBLE_TYPE['SKULL']),this['_popDrop']();

}
},'checkAround':function(_0x650c52,_0x278855){
for(var _0x26bd0f=this['_generateAround'](_0x650c52),_0x13185c=Array['from'](_0x26bd0f['keys']()),_0x3df70a=0x0;
_0x3df70a<_0x13185c['length'];
_0x3df70a++){
var _0x411421=_0x26bd0f['get'](_0x13185c[_0x3df70a]);
(_0x411421=this['_getTile'](_0x411421['x'],_0x411421['y']))&&_0x411421['stickedBubble']&&this['handleAroundTile'](_0x650c52,_0x411421);

}this['checkAnimationCallback']=_0x278855;

},'onCountDownEnd':function(_0x2f3246){
var _0x537593=_0x2f3246['stickedBubble'];
switch(_0x537593['bubbleType']){
case BUBBLE_TYPE['CURSED_20']:dlog('----Cursed\x20Active');
_0x2f3246=this['_generateAround'](_0x2f3246,!0x0);
_0x2f3246['forEach'](function(_0x114d7b){
if((_0x114d7b=this['_getTile'](_0x114d7b['x'],_0x114d7b['y']))&&_0x114d7b['stickedBubble'])_0x114d7b=_0x114d7b['stickedBubble'],_0x114d7b['cursed'](),this['checkAnimationArr']['push'](_0x114d7b);

}['bind'](this));
_0x537593['initSpecialEffect']();
break;
case BUBBLE_TYPE['BLIND_30']:dlog('----Blind\x20Active');
_0x2f3246=this['_generateAround'](_0x2f3246);
_0x2f3246['forEach'](function(_0x19ea79){
if((_0x19ea79=this['_getTile'](_0x19ea79['x'],_0x19ea79['y']))&&_0x19ea79['stickedBubble'])_0x19ea79=_0x19ea79['stickedBubble'],_0x19ea79['blind'](),_0x19ea79['initSpecialEffect'](),this['checkAnimationArr']['push'](_0x19ea79);

}['bind'](this));
_0x537593['blind'](!0x0);
this['checkAnimationArr']['push'](_0x537593);
break;
case BUBBLE_TYPE['CLOCK']:dlog('----Clock\x20Active'),_0x537593['clock'](),_0x537593['initSpecialEffect']();

}
},'checkCountDownObstacle':function(_0x3d858e){
for(var _0x4e93a3=0x0;
_0x4e93a3<this['tileMap']['length'];
_0x4e93a3++)for(var _0x8fb95f=this['tileMap'][_0x4e93a3],_0x321dab=0x0;
_0x321dab<_0x8fb95f['length'];
_0x321dab++){
var _0x3aaadc=_0x8fb95f[_0x321dab];
if(_0x3aaadc&&_0x3aaadc['stickedBubble']){
var _0x5ddb55=_0x3aaadc['stickedBubble'];
if(null!=_0x5ddb55['countDown']&&(_0x5ddb55['countDown']-=0x1,0x0>=_0x5ddb55['countDown']))this['onCountDownEnd'](_0x3aaadc);

}
}this['checkAnimationCallback']=_0x3d858e;

},'onPowerUpSticking':function(_0x1a2412){
switch(_0x1a2412['stickedBubble']['bubbleType']){
case BUBBLE_TYPE['THUNDER']:this['checkAround'](_0x1a2412,function(_0x1af771){
if(_0x1af771['stickedBubble']){
dlog('----Active\x20thunder',_0x1af771['row']);
for(var _0x1a3f19=this['_getRowTile'](_0x1af771['row']),_0x2e7082=0x0;
_0x2e7082<_0x1a3f19['length'];
_0x2e7082++){
var _0x166649=this['_getTile'](_0x2e7082,_0x1af771['row']);
_0x166649&&_0x166649['stickedBubble']&&this['_popBubble'](_0x166649,_0x1af771,BUBBLE_TYPE['THUNDER']);

}this['switchState'](GAME_AREA_STATE['CHECK_FLOAT'],{
'stickedTile':_0x1af771
});

}else this['switchState'](GAME_AREA_STATE['CHECK_POP'],{
'stickedTile':_0x1af771
});

}['bind'](this,_0x1a2412));
break;
case BUBBLE_TYPE['BOM']:dlog('----Active\x20BOM');
for(var _0x3ea2b7=this['_generateAround'](_0x1a2412),_0x3c1bee=Array['from'](_0x3ea2b7['keys']()),_0x44da32=0x0;
_0x44da32<_0x3c1bee['length'];
_0x44da32++){
var _0x5938a3=_0x3ea2b7['get'](_0x3c1bee[_0x44da32]);
if(_0x5938a3=this['_getTile'](_0x5938a3['x'],_0x5938a3['y']))for(var _0x5938a3=this['_generateAround'](_0x5938a3,!0x0),_0x575092=Array['from'](_0x5938a3['keys']()),_0xc99cc=0x0;
_0xc99cc<_0x575092['length'];
_0xc99cc++){
var _0x3cd20e=_0x5938a3['get'](_0x575092[_0xc99cc]);
(_0x3cd20e=this['_getTile'](_0x3cd20e['x'],_0x3cd20e['y']))&&_0x3cd20e['stickedBubble']&&this['_popBubble'](_0x3cd20e,_0x1a2412,BUBBLE_TYPE['BOM']);

}
}this['_popBubble'](_0x1a2412,_0x1a2412);
this['switchState'](GAME_AREA_STATE['CHECK_FLOAT'],{
'stickedTile':_0x1a2412
});
break;
case BUBBLE_TYPE['STAR']:this['checkAround'](_0x1a2412,function(_0x3b8816){
if(_0x3b8816['stickedBubble']){
dlog('----Active\x20STAR');
for(var _0x4dd7ac=this['_generateAround'](_0x3b8816),_0x212a71=Array['from'](_0x4dd7ac['keys']()),_0x56122c=0x0;
_0x56122c<_0x212a71['length'];
_0x56122c++){
var _0x25b200=_0x4dd7ac['get'](_0x212a71[_0x56122c]);
if((_0x25b200=this['_getTile'](_0x25b200['x'],_0x25b200['y']))&&_0x25b200['stickedBubble'])switch(_0x25b200['stickedBubble']['bubbleType']){
case BUBBLE_TYPE['SHIELD']:this['_popBubble'](_0x25b200,_0x3b8816,BUBBLE_TYPE['STAR']);

}
}this['_popBubble'](_0x3b8816,_0x3b8816,BUBBLE_TYPE['STAR']);
this['_popDrop'](function(_0x3cb363){
this['switchState'](GAME_AREA_STATE['CHECK_POP'],{
'stickedTile':_0x3cb363
});

}['bind'](this,_0x3b8816));

}else this['switchState'](GAME_AREA_STATE['CHECK_POP'],{
'stickedTile':_0x3b8816
});

}['bind'](this,_0x1a2412));
break;
case BUBBLE_TYPE['RAINBOW']:this['checkAround'](_0x1a2412,function(_0x3cf87f){
if(_0x3cf87f['stickedBubble']){
dlog('----Active\x20RAINBOW');
for(var _0x32a02b=this['_generateAround'](_0x3cf87f),_0x67b278=Array['from'](_0x32a02b['keys']()),_0x1536c5=!0x1,_0x24593a=0x0;
_0x24593a<_0x67b278['length'];
_0x24593a++){
var _0x35e8e8=_0x32a02b['get'](_0x67b278[_0x24593a]);
(_0x35e8e8=this['_getTile'](_0x35e8e8['x'],_0x35e8e8['y']))&&_0x35e8e8['stickedBubble']&&(_0x1536c5|=this['checkPop'](_0x35e8e8));

}this['_popBubble'](_0x3cf87f,_0x3cf87f,BUBBLE_TYPE['RAINBOW']);
_0x1536c5?this['checkAnimationCallback']=function(_0xf3d0b6){
this['switchState'](GAME_AREA_STATE['CHECK_FLOAT'],{
'stickedTile':_0xf3d0b6
});

}['bind'](this,_0x3cf87f):this['_popDrop'](function(_0x4d4cfb){
this['switchState'](GAME_AREA_STATE['ON_END_TURN'],{
'stickedTile':_0x4d4cfb
});

}['bind'](this,_0x3cf87f));

}else this['switchState'](GAME_AREA_STATE['CHECK_POP'],{
'stickedTile':_0x3cf87f
});

}['bind'](this,_0x1a2412));
break;
default:this['checkAround'](_0x1a2412,function(_0x19aa88){
this['switchState'](GAME_AREA_STATE['CHECK_POP'],{
'stickedTile':_0x19aa88
});

}['bind'](this,_0x1a2412));

}
},'_checkBubbleInMap':function(){
if(0x0<=this['parentEntity']['_LOADED_LEVEL_DATA']['_BUBBLE_DATA']['length']-0x1-this['_currentPatternRow'])return!0x0;
for(var _0xd7211d=0x0;
_0xd7211d<this['tileMap']['length'];
_0xd7211d++)for(var _0x33eab2=this['tileMap'][_0xd7211d],_0x3a6427=0x0;
_0x3a6427<_0x33eab2['length'];
_0x3a6427++){
var _0x4a9659=_0x33eab2[_0x3a6427];
if(_0x4a9659['stickedBubble']&&(_0x4a9659=_0x4a9659['stickedBubble']['bubbleType'],!(_0x4a9659==BUBBLE_TYPE['STONE']||_0x4a9659==BUBBLE_TYPE['SPIKE']||_0x4a9659==BUBBLE_TYPE['SKULL']||_0x4a9659==BUBBLE_TYPE['CURSED_20']||_0x4a9659==BUBBLE_TYPE['BLOCK'])))return!0x0;

}return!0x1;

},'_tutorial':function(){
var _0x5122b1=this['parentEntity']['_LOADED_LEVEL_DATA']['_TUTORIAL'];
if(_0x5122b1)for(var _0x309181=ig['game']['sessionData']['FinishedTutorial'],_0x53193b=0x0;
_0x53193b<_0x5122b1['length'];
_0x53193b++){
var _0x50cf6d=_0x5122b1[_0x53193b];
if(!_0x309181['includes'](_0x50cf6d))return _0x50cf6d;

}return null;

},'_showTutorial':function(_0x254cd1,_0x1f362a){
var _0x3f77a3=this['zIndex'];
this['parentEntity']&&this['parentEntity']['gameUI']&&(_0x3f77a3=this['parentEntity']['btnPaused']['zIndex']-0xa);
ig['game']['spawnEntity'](EntityTutorial,0.5*ig['system']['width']-0xe6,0.5*ig['system']['height']-0x73,{
'tutorialID':_0x254cd1,'zIndex':_0x3f77a3,'onKillCallback':function(_0x5a22af,_0x4c5f4c){
ig['game']['sessionData']['FinishedTutorial']['push'](_0x4c5f4c);
ig['game']['saveAll']();
_0x5a22af();

}['bind'](this,_0x1f362a,_0x254cd1)
});

},'switchState':function(_0x19e5d7,_0x58f50f){
if(!(ig['game']['isGameOver']&&_0x19e5d7!=GAME_AREA_STATE['END_GAME']))switch(this['_state']=_0x19e5d7,this['_state']){
case GAME_AREA_STATE['SETUP']:dlog('GAME_AREA_STATE.SETUP');
break;
case GAME_AREA_STATE['INIT_MAP']:dlog('GAME_AREA_STATE.INIT_MAP');
ig['game']['spawnSet']=[];
ig['game']['lastType']=null;
this['spawnMap']();
this['spawnCanon']();
this['canon']&&(this['canon']['canShoot']=!0x1);
ig['game']['firstCheckRow']=!0x0;
ig['tweensController']['wait'](this,_GAME_SETTINGS['WaitInitMap'],function(){
this['switchState'](GAME_AREA_STATE['CHECK_ROW']);

}['bind'](this));
break;
case GAME_AREA_STATE['ON_BUBBLES_STICK']:dlog('GAME_AREA_STATE.ON_BUBBLES_STICK',_0x58f50f);
var _0x3578eb=this['onBubbleStick'](_0x58f50f);
this['switchState'](GAME_AREA_STATE['ON_BUBBLES_STICK_FINISHED'],{
'stickedTile':_0x3578eb
});
break;
case GAME_AREA_STATE['ON_BUBBLES_STICK_FINISHED']:dlog('GAME_AREA_STATE.ON_BUBBLES_STICK_FINISHED',_0x58f50f);
this['onPowerUpSticking'](_0x58f50f['stickedTile']);
break;
case GAME_AREA_STATE['ON_END_TURN']:dlog('GAME_AREA_STATE.ON_END_TURN');
this['checkCountDownObstacle'](function(){
this['switchState'](GAME_AREA_STATE['CHECK_LOSE'],{
'isEndTurn':!0x0
});

}['bind'](this));
break;
case GAME_AREA_STATE['SPAWN_BUBBLE_ROW']:dlog('GAME_AREA_STATE.SPAWN_BUBBLE_ROW');
this['spawnBubblesRow']();
break;
case GAME_AREA_STATE['CHECK_POP']:dlog('GAME_AREA_STATE.CHECK_POP',_0x58f50f);
this['checkPop'](_0x58f50f['stickedTile'])?this['switchState'](GAME_AREA_STATE['CHECK_FLOAT'],_0x58f50f):this['switchState'](GAME_AREA_STATE['ON_END_TURN']);
break;
case GAME_AREA_STATE['CHECK_FLOAT']:dlog('GAME_AREA_STATE.CHECK_FLOAT',_0x58f50f);
this['checkFloat'](_0x58f50f['stickedTile']);
this['switchState'](GAME_AREA_STATE['POP_DROP'],_0x58f50f);
break;
case GAME_AREA_STATE['POP_DROP']:dlog('GAME_AREA_STATE.POP_DROP',_0x58f50f);
this['_popDrop'](function(){
this['switchState'](GAME_AREA_STATE['ON_END_TURN']);

}['bind'](this));
break;
case GAME_AREA_STATE['TUTORIAL']:dlog('GAME_AREA_STATE.TUTORIAL',_0x58f50f['tutorialID']);
this['_showTutorial'](_0x58f50f['tutorialID'],function(){
this['switchState'](GAME_AREA_STATE['GAMEPLAY']);

}['bind'](this));
break;
case GAME_AREA_STATE['GAMEPLAY']:if(_0x3578eb=this['_tutorial']()){
this['switchState'](GAME_AREA_STATE['TUTORIAL'],{
'tutorialID':_0x3578eb
});
break;

}dlog('GAME_AREA_STATE.GAMEPLAY');
this['decreaseShootLeft']=!0x0;
this['canon']&&this['canon']['reload'](function(){
this['canShoot']=!0x0;

}['bind'](this['canon']));
break;
case GAME_AREA_STATE['CHECK_ROW']:dlog('GAME_AREA_STATE.CHECK_ROW');
ig['game']['spawnSet']=[];
this['_checkRow'](function(){
ig['game']['firstCheckRow']&&(ig['game']['firstCheckRow']=!0x1);
this['switchState'](GAME_AREA_STATE['GAMEPLAY']);

}['bind'](this));
break;
case GAME_AREA_STATE['CHECK_LOSE']:dlog('GAME_AREA_STATE.CHECK_LOSE');
if(!this['_checkBubbleInMap']()){
this['switchState'](GAME_AREA_STATE['GAMEOVER'],{
'isWin':!0x0
});
break;

}if(0x0>=ig['game']['gameController']['shootLeft']){
this['switchState'](GAME_AREA_STATE['GAMEOVER'],{
'isWin':!0x1
});
break;

}this['switchState'](GAME_AREA_STATE['CHECK_ROW'],_0x58f50f);
break;
case GAME_AREA_STATE['GAMEOVER']:dlog('GAME_AREA_STATE.GAMEOVER',_0x58f50f);
this['canon']&&this['canon']['reload'](function(){
this['canShoot']=!0x0;

}['bind'](this['canon']));
ig['game']['isGameOver']=!0x0;
ig['game']['star']=ig['game']['gameController']['progressBar']['getStars']();
_0x58f50f['isWin']&&!ig['game']['star']&&(_0x58f50f['isWin']=!0x1);
ig['game']['isWin']=_0x58f50f['isWin'];
this['finishCountLeft']=0x0<ig['game']['gameController']['shootLeft']?_0x58f50f['isWin']?!0x1:!0x0:!0x0;
break;
case GAME_AREA_STATE['END_GAME']:dlog('GAME_AREA_STATE.END_GAME'),ig['soundHandler']['sfxPlayer']['play'](_0x58f50f['isWin']?'win':'gameover'),this['parentEntity']['onEndGame'](_0x58f50f['isWin']);

}
},'updateState':function(){
switch(this['_state']){
case GAME_AREA_STATE['SETUP']:this['_initialized']&&this['switchState'](GAME_AREA_STATE['INIT_MAP']);
break;
case GAME_AREA_STATE['SPAWN_BUBBLE_ROW']:this['spawmingRow']||this['switchState'](GAME_AREA_STATE['CHECK_LOSE']);
break;
case GAME_AREA_STATE['GAMEOVER']:this['finishCountLeft']&&ig['tweensController']['wait'](this,_GAME_SETTINGS['LoseTweenTime'],function(){
this['switchState'](GAME_AREA_STATE['END_GAME'],{
'isWin':ig['game']['isWin']
});

}['bind'](this));

}
},'update':function(){
this['parent']();
this['checkAnimation']();
this['updateState']();

},'drawDebugMap':function(_0x3280f6){
_0x3280f6['fillStyle']='rgb(255,255,255)';
_0x3280f6['font']='12px\x20Arial';
for(var _0x2b53e5=0x0;
_0x2b53e5<this['tileMap']['length'];
_0x2b53e5++)for(var _0x47019b=this['tileMap'][_0x2b53e5],_0x69b4d0=0x0;
_0x69b4d0<_0x47019b['length'];
_0x69b4d0++){
var _0x192396=_0x47019b[_0x69b4d0];
_0x3280f6['strokeRect'](_0x192396['x']-0.5*BUBBLE_SIZE,_0x192396['y']-0.5*BUBBLE_SIZE,BUBBLE_SIZE,BUBBLE_SIZE);
_0x192396['stickedBubble']&&_0x3280f6['fillText'](_0x192396['stickedBubble']['bubbleType'],_0x192396['x'],_0x192396['y']);

}
},'draw':function(){
this['parent']();
var _0x23fe97=ig['system']['context'];
_0x23fe97['save']();
_DEBUG['DrawPos']&&this['drawDebugMap'](_0x23fe97);
_0x23fe97['restore']();

},'checkAnimationCallback':null,'checkAnimationArr':[],'checkAnimation':function(){
if('function'==typeof this['checkAnimationCallback']){
var _0xae15a=!0x0;
this['checkAnimationArr']=this['checkAnimationArr']['filter'](function(_0x3e5670){
return _0x3e5670['onAnimation']&&!_0x3e5670['_killed'];

});
for(var _0x571262=0x0;
_0x571262<this['checkAnimationArr']['length'];
_0x571262++)this['checkAnimationArr'][_0x571262]['onAnimation']&&(_0xae15a=!0x1);
_0xae15a&&(_0xae15a=this['checkAnimationCallback'],this['checkAnimationArr']=[],this['checkAnimationCallback']=null,_0xae15a());

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game.progress-bar')['requires']('impact.entity')['defines'](function(){
PROGRESS_BAR_SETTING={
'MIN':0.03,'MAX':0.96
};
PROGRESS_BAR_BLOCK={
'BLOCK_1':0.33,'BLOCK_2':0.66,'BLOCK_3':0.96
};
EntityProgressBarStar=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/games/progress-bar/star-off_2x1.png',0x32,0x30),'size':new Vector2(0x32,0x30),'init':function(_0x22fe20,_0x1e6731,_0x4c6245){
this['parent'](_0x22fe20,_0x1e6731,_0x4c6245);
this['reAnchorPosition'](ENTITY_ANCHOR['CENTER']);
this['addAnim']('idle',0x1,[0x0],!0x0);
this['addAnim']('active',0x1,[0x1],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();

},'update':function(){
this['parent']();

},'active':function(){
this['currentAnim']!=this['anims']['active']&&(ig['soundHandler']['sfxPlayer']['play']('star'),this['currentAnim']=this['anims']['active']['rewind'](),this['currentAnim']['useAnimationScaling']=!0x0,this['currentAnim']['scale']={
'x':0.5,'y':0.5
},this['tween']({
'currentAnim':{
'scale':{
'x':0x1,'y':0x1
}
}
},0.5,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':function(){
this['currentAnim']['scale']={
'x':0x1,'y':0x1
};
this['currentAnim']['useAnimationScaling']=!0x1;

}['bind'](this)
})['start']());

}
});
EntityProgressBar=ig['Entity']['extend']({
'background':new ig['Image']('media/graphics/games/progress-bar/background.png'),'foreground':new ig['Image']('media/graphics/games/progress-bar/foreground.png'),'border':new ig['Image']('media/graphics/games/progress-bar/border.png'),'size':new Vector2(0x32,0x32),'init':function(_0x5c5c82,_0x3d3946,_0x47f32f){
this['parent'](_0x5c5c82,_0x3d3946,_0x47f32f);
this['size']['x']=this['border']['width'];
this['size']['y']=this['border']['height'];
this['reAnchorPosition'](ENTITY_ANCHOR['BOTTOM']);
this['star3']=ig['game']['spawnEntity'](EntityProgressBarStar,this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+this['size']['y']*(0x1-PROGRESS_BAR_BLOCK['BLOCK_3'])-0xc,{
'zIndex':this['zIndex']+0xa
});
this['star2']=ig['game']['spawnEntity'](EntityProgressBarStar,this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+this['size']['y']*(0x1-PROGRESS_BAR_BLOCK['BLOCK_2']),{
'zIndex':this['zIndex']+0xa
});
this['star1']=ig['game']['spawnEntity'](EntityProgressBarStar,this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+this['size']['y']*(0x1-PROGRESS_BAR_BLOCK['BLOCK_1']),{
'zIndex':this['zIndex']+0xa
});
this['percentage']=PROGRESS_BAR_SETTING['MIN'];
this['checkBlock']();

},'update':function(){
this['parent']();
this['percentage']!=this['lastPercentage']&&(this['checkBlock'](),this['lastPercentage']=this['percentage']);

},'percentage':0.5,'getStars':function(){
return this['percentage']>=PROGRESS_BAR_BLOCK['BLOCK_3']?0x3:this['percentage']>=PROGRESS_BAR_BLOCK['BLOCK_2']?0x2:this['percentage']>=PROGRESS_BAR_BLOCK['BLOCK_1']?0x1:0x0;

},'checkBlock':function(){
this['percentage']>=PROGRESS_BAR_BLOCK['BLOCK_1']&&this['star1']['active']();
this['percentage']>=PROGRESS_BAR_BLOCK['BLOCK_2']&&this['star2']['active']();
this['percentage']>=PROGRESS_BAR_BLOCK['BLOCK_3']&&this['star3']['active']();
if(this['percentage']>=PROGRESS_BAR_BLOCK['BLOCK_3']&&'function'==typeof this['onFullCallback'])this['onFullCallback']();

},'addPercentage':function(_0x1515d9){
var _0x510355=this['percentage'],_0x510355=(_0x510355+_0x1515d9)['limit'](PROGRESS_BAR_SETTING['MIN'],PROGRESS_BAR_SETTING['MAX']);
this['tween']({
'percentage':_0x510355
},0.5,{
'onComplete':function(_0x27a390){
this['percentage']=_0x27a390;

}['bind'](this,_0x510355)
})['start']();

},'updatePercentage':function(_0x3bb0b3){
var _0x470173=this['percentage'],_0x470173=_0x3bb0b3*PROGRESS_BAR_SETTING['MAX'],_0x470173=_0x470173['limit'](PROGRESS_BAR_SETTING['MIN'],PROGRESS_BAR_SETTING['MAX']+0.05);
this['tween']({
'percentage':_0x470173
},0.5,{
'onComplete':function(_0x561eda){
this['percentage']=_0x561eda;

}['bind'](this,_0x470173)
})['start']();

},'draw':function(){
this['parent']();
var _0x4ed87a=ig['system']['context'];
this['background']['draw'](this['pos']['x'],this['pos']['y']);
var _0x4746ed=(0x1-this['percentage'])*this['size']['y'];
_0x4ed87a['drawImage'](this['foreground']['data'],0x0,_0x4746ed,this['size']['x'],this['size']['y'],this['pos']['x'],this['pos']['y']+_0x4746ed,this['size']['x'],this['size']['y']);
this['border']['draw'](this['pos']['x'],this['pos']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game.button-powerups')['requires']('game.entities.buttons.button')['defines'](function(){
POWER_UPS={
'THUNDER':0x0,'BOM':0x1,'STAR':0x2,'RAINBOW':0x3
};
EntityButtonPowerups=EntityButton['extend']({
'button':new ig['Image']('media/graphics/games/btn-powerups/button.png'),'number':new ig['Image']('media/graphics/games/btn-powerups/number.png'),'thunder':new ig['Image']('media/graphics/games/btn-powerups/thunder.png'),'bom':new ig['Image']('media/graphics/games/btn-powerups/bom.png'),'star':new ig['Image']('media/graphics/games/btn-powerups/star.png'),'rainbow':new ig['Image']('media/graphics/games/btn-powerups/rainbow.png'),'size':new Vector2(0x36,0x38),'text':0x63,'powerupType':POWER_UPS['THUNDER'],'dataName':'','powerupImage':null,'_isCircle':!0x0,'init':function(_0x283bf5,_0xf03228,_0x1d46e4){
this['parent'](_0x283bf5,_0xf03228,_0x1d46e4);
this['reAnchorPosition'](ENTITY_ANCHOR['CENTER']);
switch(this['powerupType']){
case POWER_UPS['THUNDER']:this['powerupImage']=this['thunder'];
this['dataName']='pwThunder';
break;
case POWER_UPS['BOM']:this['powerupImage']=this['bom'];
this['dataName']='pwBom';
break;
case POWER_UPS['STAR']:this['powerupImage']=this['star'];
this['dataName']='pwStar';
break;
case POWER_UPS['RAINBOW']:this['powerupImage']=this['rainbow'],this['dataName']='pwRainbow';

}this['updateValue']();
this['_fontSize']=this['fontSize']=0x10;

},'updateValue':function(){
var _0x1374d5=ig['game']['sessionData'][this['dataName']];
_0x1374d5!=this['text']&&this['tween']({
'fontSize':1.3*this['_fontSize']
},0.25,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':function(){
this['fontSize']=this['_fontSize'];

}['bind'](this)
})['start']();
this['text']=_0x1374d5;
0x0>=this['text']?(this['text']=0x0,this['disable']()):this['enable']();

},'draw':function(){
var _0xb6c0cd=ig['system']['context'];
_0xb6c0cd['save']();
this['handleButtonScale'](_0xb6c0cd);
var _0x46860a=this['pos']['x']+this['button']['width'],_0x43913d=this['pos']['y'];
this['button']['draw'](this['pos']['x'],this['pos']['y']);
this['powerupImage']['draw'](this['basePos']['x']-0.5*this['powerupImage']['width'],this['basePos']['y']-0.5*this['powerupImage']['height']);
this['number']['draw'](_0x46860a-0.5*this['number']['width'],_0x43913d-0.5*this['number']['height']);
_0xb6c0cd['textAlign']='center';
_0xb6c0cd['textBaseline']='middle';
_0xb6c0cd['font']='normal\x20'+this['fontSize']+'px\x20anja-eliane';
_0xb6c0cd['fillStyle']='white';
_0xb6c0cd['fillText'](this['text']+'x',_0x46860a,_0x43913d);
_0xb6c0cd['restore']();
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.popup.end-game')['requires']('game.entities.popup.popup','game.entities.buttons.button-simple','game.entities.ui.ui-simple','game.entities.ui.background')['defines'](function(){
EntityBigStar=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/games/ui/star-big.png',0x48,0x46),'size':new Vector2(0x48,0x46),'visible':!0x0,'init':function(_0x106ac9,_0x1c20ce,_0x3dbbb4){
this['parent'](_0x106ac9,_0x1c20ce,_0x3dbbb4);
this['addAnim']('locked',0x1,[0x14]);
this['addAnim']('unlocked',_GAME_SETTINGS['EndGameStarTime']/0x14,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9,0xa,0xb,0xc,0xd,0xe,0xf,0x10,0x11,0x12,0x13]);
this['addAnim']('unlocked_finished',0x1,[0x13]);
this['reAnchorPosition'](ENTITY_ANCHOR['CENTER']);

},'update':function(){
this['currentAnim']==this['anims']['unlocked']&&this['currentAnim']['loopCount']&&(this['currentAnim']=this['anims']['unlocked_finished']);
this['parent']();

},'setState':function(_0x415772){
this['currentAnim']=this['anims']['locked'];
_0x415772&&(this['currentAnim']=this['anims']['unlocked']['rewind']());

},'draw':function(){
if(this['visible']){
var _0x287175=ig['system']['context'];
_0x287175['save']();
this['parentEntity']&&this['drawScale'](this['parentEntity']['drawScale']['x'],this['parentEntity']['drawScale']['y']);
this['parent']();
_0x287175['restore']();

}
}
});
EntityEndGame=EntityPopup['extend']({
'zIndex':0x2710,'score':0x3e7,'best':0x3e7,'ignorePause':!0x0,'init':function(_0x5b4086,_0x406ee3,_0x541b1f){
this['parent'](_0x5b4086,_0x406ee3,_0x541b1f);
this['star1']=this['spawnEntity'](EntityBigStar,-0x50,-0x4a,{
'parentEntity':this,'posXWithParent':0x0,'zIndex':this['zIndex']+0xa
});
this['star2']=this['spawnEntity'](EntityBigStar,0x0,-0x4a,{
'parentEntity':this,'posXWithParent':0x0,'zIndex':this['zIndex']+0xa
});
this['star3']=this['spawnEntity'](EntityBigStar,0x50,-0x4a,{
'parentEntity':this,'posXWithParent':0x0,'zIndex':this['zIndex']+0xa
});
this['starArr']=[this['star1'],this['star2'],this['star3']];
_0x5b4086=ig['game']['sessionData'][_LEVEL_DATA[ig['game']['episode']]['episode']]['LEVEL_'+ig['game']['level']];
var _0x41c96a=_0x5b4086['star'];
_0x541b1f=ig['game']['sessionData'][_LEVEL_DATA[ig['game']['episode']]['episode']]['currentLevel'];
_0x406ee3=Math['max'](ig['game']['score'],_0x5b4086['best']);
_0x41c96a=Math['max'](ig['game']['star'],_0x41c96a);
_0x541b1f=Math['max'](ig['game']['level']+0x1,_0x541b1f);
this['score']=ig['game']['score'];
this['best']=_0x406ee3;
_0x5b4086['star']=_0x41c96a;
_0x5b4086['best']=_0x406ee3;
0x1<=_0x41c96a&&(_LEVEL_DATA[ig['game']['episode']]['levels']['length']<=_0x541b1f&&(ig['game']['sessionData']['currentEpisode']=Math['max'](ig['game']['episode']+0x1,ig['game']['sessionData']['currentEpisode'])),ig['game']['sessionData'][_LEVEL_DATA[ig['game']['episode']]['episode']]['currentLevel']=_0x541b1f);
ig['game']['saveAll']();
ig['tweensController']['wait'](this,0x1,function(){
this['updateStar'](ig['game']['star']);

}['bind'](this));

},'updateStar':function(_0x4a8b51){
for(var _0x438a5a=-0.1,_0x6b4ce3=0x0;
_0x6b4ce3<this['starArr']['length'];
_0x6b4ce3++){
var _0x26a2d1=_0x6b4ce3<_0x4a8b51,_0x438a5a=Math['max'](_0x438a5a,_0x26a2d1?_GAME_SETTINGS['EndGameStarTime']*_0x6b4ce3:_0x438a5a);
ig['tweensController']['wait'](this['starArr'][_0x6b4ce3],0.9*_GAME_SETTINGS['EndGameStarTime']*_0x6b4ce3,function(_0x38195d){
_0x38195d&&ig['soundHandler']['sfxPlayer']['play']('star');
this['setState'](_0x38195d);

}['bind'](this['starArr'][_0x6b4ce3],_0x26a2d1));

}_0x438a5a=0x0>_0x438a5a?0x0:_0x438a5a+_GAME_SETTINGS['EndGameStarTime'];
ig['tweensController']['wait'](this,_0x438a5a,function(){
this['btnHome']&&this['btnHome']['appear']();
this['btnReplay']&&this['btnReplay']['appear']();
this['btnContinue']&&this['btnContinue']['appear']();

}['bind'](this));

},'btnHomeCallback':function(){
this['disappear'](function(){
ig['game']['director']['jumpTo'](LevelHome);
this['kill']();

}['bind'](this));

},'btnReplayCallback':function(){
this['disappear'](function(){
ig['game']['director']['reloadLevel']();
this['kill']();

}['bind'](this));

},'draw':function(){
var _0x1537a4=ig['system']['context'];
_0x1537a4['save']();
this['parent']();
var _0x30bbf5=this['background']['pos']['x']+0.5*this['background']['size']['x'],_0x182223=this['background']['pos']['y']+0.5*this['background']['size']['y']+0xa;
_0x1537a4['textBaseline']='middle';
_0x1537a4['font']='normal\x2036px\x20anja-eliane';
_0x1537a4['fillStyle']='white';
_0x1537a4['textAlign']='left';
_0x1537a4['fillText'](_STRINGS['Game']['Score']+':',_0x30bbf5+-0x69,_0x182223-0x14);
_0x1537a4['fillText'](_STRINGS['Game']['Best']+':',_0x30bbf5+-0x69,_0x182223+0x14);
_0x1537a4['fillText'](this['score'],_0x30bbf5+0x23,_0x182223-0x14);
_0x1537a4['fillText'](this['best'],_0x30bbf5+0x23,_0x182223+0x14);
_0x1537a4['restore']();

},'kill':function(){
this['parent']();
ig['game']['paused']=!0x1;

}
});
EntityGameOver=EntityEndGame['extend']({
'init':function(_0x5eb9ed,_0x8283da,_0x1b3a8d){
this['title']=_STRINGS['Game']['GameOver'];
this['parent'](_0x5eb9ed,_0x8283da,_0x1b3a8d);
ig['game']['star']=0x0;
_0x5eb9ed=0.25*this['background']['size']['y']+0x6;
_0x8283da=0.1*this['background']['size']['x'];
this['btnHome']=this['spawnEntity'](EntityButtonHome,-_0x8283da,_0x5eb9ed,{
'btnCallback':this['btnHomeCallback']['bind'](this)
});
this['btnReplay']=this['spawnEntity'](EntityButtonReplay,_0x8283da,_0x5eb9ed,{
'btnCallback':this['btnReplayCallback']['bind'](this)
});
this['btnHome']['setVisible'](!0x1);
this['btnReplay']['setVisible'](!0x1);
this['appear']();

}
});
EntityLevelCompleted=EntityEndGame['extend']({
'init':function(_0x5906d3,_0x3c64d9,_0x1f49fc){
this['title']=_STRINGS['Game']['LevelCompleted'];
this['parent'](_0x5906d3,_0x3c64d9,_0x1f49fc);
_0x5906d3=0.25*this['background']['size']['y']+0x6;
_0x3c64d9=0.25*this['background']['size']['x'];
this['btnHome']=this['spawnEntity'](EntityButtonHome,-_0x3c64d9,_0x5906d3,{
'btnCallback':this['btnHomeCallback']['bind'](this)
});
this['btnReplay']=this['spawnEntity'](EntityButtonReplay,0x0,_0x5906d3,{
'btnCallback':this['btnReplayCallback']['bind'](this)
});
this['btnContinue']=this['spawnEntity'](EntityButtonContinue,_0x3c64d9,_0x5906d3,{
'btnCallback':this['btnContinueCallback']['bind'](this)
});
this['titleText']&&this['titleText']['kill']();
this['title2']=this['spawnEntity'](EntityTextSimple,0x0,0.5*-this['background']['size']['y'],{
'fontSize':0x50,'fontColor':'#FFD400','text':_STRINGS['Game']['Completed']
});
this['title2']['measureSize']();
this['title1']=this['spawnEntity'](EntityTextSimple,0x0,0.5*-this['background']['size']['y']-this['title2']['size']['y'],{
'fontSize':0x50,'fontColor':'#FFD400','text':_STRINGS['Game']['Level']
});
this['hack'](0x3a);
this['btnHome']['setVisible'](!0x1);
this['btnReplay']['setVisible'](!0x1);
this['btnContinue']['setVisible'](!0x1);
this['appear']();

},'btnContinueCallback':function(){
this['disappear'](function(){
ig['game']['level']+=0x1;
_LEVEL_DATA[ig['game']['episode']]['levels']['length']<=ig['game']['level']&&(ig['game']['episode']+=0x1,ig['game']['level']=0x0);
dlog('Next\x20level:',ig['game']['episode'],'Next\x20level:',ig['game']['level']);
ig['game']['director']['reloadLevel']();
this['kill']();

}['bind'](this));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game.canon')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
LEFT_BUBBLE_POS={
'x':-0x24,'y':0x16
};
RIGHT_BUBBLE_POS={
'x':0x24,'y':0x16
};
TOP_BUBBLE_POS={
'x':0x0,'y':-0x3e
};
EntitySwapBubble=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'animSheet':new ig['AnimationSheet']('media/graphics/games/swap-bubble.png',0x32,0x32),'size':new Vector2(0x32,0x32),'entityAnchor':ENTITY_ANCHOR['CENTER'],'init':function(_0xab5de7,_0x242c6e,_0x43e8f1){
this['parent'](_0xab5de7,_0x242c6e,_0x43e8f1);
this['addAnim']('idle',0x1,[-0x1]);
this['currentAnim']['scale']={
'x':0.5,'y':0.5
};
this['currentAnim']['useAnimationScaling']=!0x0;

},'leave':function(){

},'over':function(){

},'released':function(){
if(this['parentEntity'])this['parentEntity']['onSwapBubble']();

}
});
EntityCanon=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/games/canon.png',0x6a,0x7c),'size':new Vector2(0x6a,0x7c),'entityAnchor':ENTITY_ANCHOR['CENTER'],'init':function(_0x23ab32,_0x35d852,_0x292007){
this['parent'](_0x23ab32,_0x35d852,_0x292007);
this['addAnim']('idle',0x1,[0x0]);
this['reAnchorPosition'](ENTITY_ANCHOR['CENTER']);
(this['gamePointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0])||(this['gamePointer']=ig['game']['spawnEntity'](EntityPointerSelector,0x0,0x0));
this['pointerPos']={
'x':this['pos']['x']+0.5*this['size']['x']+0x1,'y':0x0
};
ig['ua']['mobile']&&(this['_mobileLock']=!0x0);

},'setup':function(){
this['loadBubble']();
this['setNextBubble']();
this['swapBubble']=ig['game']['spawnEntity'](EntitySwapBubble,0x0,0x0,{
'zIndex':this['zIndex']+0xa,'parentEntity':this
});
this['updateSecondaryBubblePosition'](this['swapBubble'],LEFT_BUBBLE_POS);

},'onSwapBubble':function(){
if(this['canShoot']&&!(this['powerUpBubble']&&this['powerUpBubble']['bubbleType']!=BUBBLE_TYPE['STAR'])){
var _0x23b85d=this['currentBubble'];
this['currentBubble']=null;
this['loadBubble'](this['nextBubble']);
this['nextBubble']=null;
this['setNextBubble'](_0x23b85d);
this['currentBubble']&&(this['currentBubble']['currentAnim']['angle']=this['currentAnim']['angle']);
this['nextBubble']&&(this['nextBubble']['currentAnim']['angle']=this['currentAnim']['angle']);

}
},'loadPowerUp':function(_0x566094){
if(this['canShoot']){
this['currentBubble']['currentAnim']['alpha']=0x1;
if(this['powerUpBubble']){
if(this['powerUpBubble']['bubbleType']==_0x566094){
this['powerUpBubble']['kill']();
this['powerUpBubble']=null;
return;

}this['powerUpBubble']['kill']();
this['powerUpBubble']=null;

}_0x566094!=BUBBLE_TYPE['STAR']&&(this['currentBubble']['currentAnim']['alpha']=0x0);
this['powerUpBubble']=ig['game']['spawnEntity'](EntityBubble,-0x64,-0x64,{
'zIndex':this['zIndex']+0x14,'type':ig['Entity']['TYPE']['NONE'],'bubbleType':_0x566094
});
this['powerUpBubble']['pos']={
'x':this['basePos']['x'],'y':this['basePos']['y']
};
this['powerUpBubble']['reAnchorPosition'](ENTITY_ANCHOR['CENTER']);
this['powerUpBubble']['stopTweens']();
this['powerUpBubble']['currentAnim']['useAnimationScaling']=!0x0;
this['powerUpBubble']['currentAnim']['scale']={
'x':0.75,'y':0.75
};
this['powerUpBubble']['tween']({
'currentAnim':{
'scale':{
'x':0x1,'y':0x1
}
}
},0.5,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':function(){
this['currentAnim']['scale']={
'x':0x1,'y':0x1
};
this['currentAnim']['useAnimationScaling']=!0x1;

}['bind'](this['powerUpBubble'])
})['start']();

}else this['preloadPowerUp']=_0x566094;

},'doPreloadPowerUp':function(){
this['preloadPowerUp']&&(this['loadPowerUp'](this['preloadPowerUp']),this['preloadPowerUp']=null);

},'loadBubble':function(_0x555f4a,_0x34cb49){
(this['currentBubble']=_0x555f4a)||(this['currentBubble']=ig['game']['spawnEntity'](EntityBubble,-0x64,-0x64,{
'zIndex':this['zIndex']+0xa,'type':ig['Entity']['TYPE']['NONE'],'canonBubble':!0x0,'otherCanonBubble':this['nextBubble']
}));
this['currentBubble']['pos']={
'x':this['basePos']['x'],'y':this['basePos']['y']
};
this['currentBubble']['zIndex']=this['zIndex']+0xa;
this['currentBubble']['currentAnim']['scale']={
'x':0x1,'y':0x1
};
this['currentBubble']['reAnchorPosition'](ENTITY_ANCHOR['CENTER']);
this['currentBubble']['stopTweens']();
this['currentBubble']['currentAnim']['useAnimationScaling']=!0x0;
this['currentBubble']['currentAnim']['scale']={
'x':0.75,'y':0.75
};
this['currentBubble']['tween']({
'currentAnim':{
'scale':{
'x':0x1,'y':0x1
}
}
},_GAME_SETTINGS['CanonReloadTime'],{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':function(_0x488b79){
this['currentBubble']&&(this['currentBubble']['currentAnim']['scale']={
'x':0x1,'y':0x1
},this['currentBubble']['currentAnim']['useAnimationScaling']=!0x1);
'function'===typeof _0x488b79&&_0x488b79();
this['doPreloadPowerUp']();

}['bind'](this,_0x34cb49)
})['start']();

},'setNextBubble':function(_0x361894){
(this['nextBubble']=_0x361894)||(this['nextBubble']=ig['game']['spawnEntity'](EntityBubble,-0x64,-0x64,{
'zIndex':this['zIndex']+0xa,'type':ig['Entity']['TYPE']['NONE'],'canonBubble':!0x0,'otherCanonBubble':this['currentBubble']
}));
this['nextBubble']['pos']={
'x':this['basePos']['x']-0x24,'y':this['basePos']['y']-0x16
};
this['nextBubble']['currentAnim']['scale']={
'x':0.5,'y':0.5
};
this['updateSecondaryBubblePosition'](this['nextBubble'],LEFT_BUBBLE_POS);
this['nextBubble']['stopTweens']();
this['nextBubble']['currentAnim']['useAnimationScaling']=!0x0;
this['nextBubble']['currentAnim']['scale']={
'x':0.4,'y':0.4
};
this['nextBubble']['tween']({
'currentAnim':{
'scale':{
'x':0.5,'y':0.5
}
}
},0.5,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':function(){
this['currentAnim']['scale']={
'x':0.5,'y':0.5
};

}['bind'](this['nextBubble'])
})['start']();

},'reload':function(_0xff5e6e){
this['currentBubble']?('function'===typeof _0xff5e6e&&_0xff5e6e(),this['doPreloadPowerUp']()):this['nextBubble']&&(this['loadBubble'](this['nextBubble'],_0xff5e6e),this['nextBubble']=null,this['setNextBubble']());

},'canShoot':!0x0,'shoot':function(){
if(this['canShoot']&&this['currentBubble'])if(ig['game']['gameController']['onShootLeftChange'](-0x1),this['powerUpBubble']){
this['currentBubble']['currentAnim']['alpha']=0x1;
this['powerUpBubble']['parentEntity']=this['parentEntity'];
this['powerUpBubble']['zIndex']=this['parentEntity']['zIndex'];
this['powerUpBubble']['type']=ig['Entity']['TYPE']['FLYING_BUBBLE'];
this['powerUpBubble']['vel']=this['direction']['norm']()['mul'](_GAME_SETTINGS['BubbleSpeed']);
this['powerUpBubble']['currentAnim']['angle']=0x0;
if(ig['game']['gameController'])ig['game']['gameController']['onPowerUpUsed'](this['powerUpBubble']['bubbleType'],-0x1);
this['powerUpBubble']['bubbleType']==BUBBLE_TYPE['STAR']&&(this['currentBubble']['currentAnim']['angle']=0x0,this['powerUpBubble']['underBubble']=this['currentBubble'],this['powerUpBubble']['underBubble']['parentEntity']=this['powerUpBubble'],this['currentBubble']=null);
this['powerUpBubble']=null;
this['canShoot']=!0x1;

}else{
this['currentBubble']['parentEntity']=this['parentEntity'];
this['currentBubble']['zIndex']=this['parentEntity']['zIndex'];
this['currentBubble']['type']=ig['Entity']['TYPE']['FLYING_BUBBLE'];
this['currentBubble']['vel']=this['direction']['norm']()['mul'](_GAME_SETTINGS['BubbleSpeed']);
if(ig['game']['isGameOver']){
this['currentBubble']['gravityFactor']=0xa;
if(0x1>=ig['game']['gameController']['shootLeft'])var _0x561695=function(){
this['finishCountLeft']=!0x0;

}['bind'](this['parentEntity']);
ig['tweensController']['wait'](this['currentBubble'],_GAME_SETTINGS['LoseTweenTime']*ig['randomFloat'](0.4,0.6),function(){
this['gravityFactor']=0x0;
this['endScore']=_GAME_SETTINGS['BubbleLeftScore'];
this['vel']={
'x':0x0,'y':0x0
};
this['poop'](0x0,_0x561695);

}['bind'](this['currentBubble']));

}this['currentBubble']['currentAnim']['angle']=0x0;
this['currentBubble']=null;
this['canShoot']=!0x1;
ig['soundHandler']['sfxPlayer']['play']('shoot');

}
},'handleRoration':function(_0x25dd0c){
void 0x0===_0x25dd0c&&(_0x25dd0c=this['pointerPos']);
this['direction']=new Vector2(_0x25dd0c['x']-this['basePos']['x'],_0x25dd0c['y']-this['basePos']['y']);
_0x25dd0c=this['direction']['angleTo'](new Vector2(-0x1,0x0))-Math['PI']/0x2;
this['currentAnim']['angle']=_0x25dd0c;
this['currentBubble']&&(this['currentBubble']['currentAnim']['angle']=_0x25dd0c);
this['powerUpBubble']&&(this['powerUpBubble']['currentAnim']['angle']=_0x25dd0c);
this['nextBubble']&&(this['nextBubble']['currentAnim']['angle']=_0x25dd0c);
this['updateSecondaryBubblePosition'](this['nextBubble'],LEFT_BUBBLE_POS);
this['updateSecondaryBubblePosition'](this['swapBubble'],LEFT_BUBBLE_POS);

},'updateSecondaryBubblePosition':function(_0x4065e4,_0x26d52a){
var _0xe1f164=this['basePos']['x'],_0x32ac9a=this['basePos']['y'],_0x238d86=this['currentAnim']['angle'],_0x373499=_0x26d52a['x']*Math['cos'](_0x238d86)-_0x26d52a['y']*Math['sin'](_0x238d86),_0x238d86=_0x26d52a['x']*Math['sin'](_0x238d86)+_0x26d52a['y']*Math['cos'](_0x238d86);
if(!_0x4065e4)return{
'x':_0xe1f164+_0x373499,'y':_0x32ac9a+_0x238d86
};
_0x4065e4['pos']=new Vector2(_0xe1f164+_0x373499,_0x32ac9a+_0x238d86);
_0x4065e4['reAnchorPosition'](ENTITY_ANCHOR['CENTER']);

},'update':function(){
this['parent']();
this['_checkAngle']()&&this['parentEntity']['_state']!=GAME_AREA_STATE['TUTORIAL']&&!ig['game']['firstCheckRow']&&(ig['ua']['mobile']?(this['gamePointer']['isFirstPressed']&&(this['_mobileLock']=!0x1),this['_mobileLock']||(this['pointerPos']={
'x':this['gamePointer']['pos']['x'],'y':this['gamePointer']['pos']['y']
})):this['pointerPos']={
'x':this['gamePointer']['pos']['x'],'y':this['gamePointer']['pos']['y']
});
if(ig['game']['isGameOver']){
if(ig['game']['isWin']){
if(0x0<ig['game']['gameController']['shootLeft']&&this['canShoot']){
ig['tweensController']['wait'](this,_GAME_SETTINGS['CanonReloadTime'],function(){
this['canShoot']=!0x0;

}['bind'](this));
var _0x504ef8={
'x':this['basePos']['x']+ig['randomFloat'](-0xfa,0xfa),'y':this['basePos']['x']-0x2*this['parentEntity']['size']['y']
};
this['handleRoration'](_0x504ef8);
this['shoot']();
this['reload']();

}this['isLockedShoot']=!0x1;

}
}else this['gamePointer']['isFirstPressed']&&(this['_firstClickPos']={
'x':this['gamePointer']['pos']['x'],'y':this['gamePointer']['pos']['y']
}),this['handleRoration'](),this['gamePointer']['isReleased']&&!this['gamePointer']['hoveringItem']&&this['_checkInsideGameArea']()&&(this['_checkAngle']()?this['shoot']():null!=this['_firstClickPos']&&(this['_firstClickPos']['x']!=this['gamePointer']['pos']['x']||this['_firstClickPos']['y']!=this['gamePointer']['pos']['y'])&&this['_firstClickPos']['y']<=this['parentEntity']['pos']['y']+this['parentEntity']['size']['y']-0x3c&&this['shoot']()),this['isLockedShoot']=!0x0,ig['game']['firstCheckRow']&&(this['isLockedShoot']=!0x1),this['gamePointer']['isReleased']&&(this['_firstClickPos']=null);

},'_checkInsideGameArea':function(){
return this['parentEntity']['pos']['x']<=this['gamePointer']['pos']['x']&&this['gamePointer']['pos']['x']<=this['parentEntity']['pos']['x']+this['parentEntity']['size']['x']&&this['parentEntity']['pos']['y']<=this['gamePointer']['pos']['y']&&this['gamePointer']['pos']['y']<=this['parentEntity']['pos']['y']+this['parentEntity']['size']['y']+0x0?!0x0:!0x1;

},'_checkAngle':function(){
var _0x19105b=this['gamePointer']['pos'],_0x27734d=new Vector2(_0x19105b['x']-this['basePos']['x'],_0x19105b['y']-this['basePos']['y'])['angleTo'](new Vector2(-0x1,0x0))-Math['PI']/0x2;
return 1.4<=Math['abs'](_0x27734d)||_0x19105b['y']>=this['pos']['y']+0.5*this['size']['y']||this['pos']['x']<=_0x19105b['x']&&_0x19105b['x']<=this['pos']['x']+this['size']['x']&&this['pos']['y']<=_0x19105b['y']&&_0x19105b['y']<=this['pos']['y']+this['size']['y']||!(this['parentEntity']['pos']['x']<=this['gamePointer']['pos']['x']&&this['gamePointer']['pos']['x']<=this['parentEntity']['pos']['x']+this['parentEntity']['size']['x'])?!0x1:!0x0;

},'_lockPosition':function(_0x20cabc,_0x599e0d){
var _0x3e6e21=this['updateSecondaryBubblePosition'](null,TOP_BUBBLE_POS),_0x4ec2ae=new Vector2(this['pointerPos']['x']-_0x3e6e21['x'],this['pointerPos']['y']-_0x3e6e21['y']);
_0x4ec2ae['norm']()['mul'](0x2710);
var _0x50d3d6=0x0,_0x2ce272=[];
_0x2ce272['push']({
'x':_0x3e6e21['x'],'y':_0x3e6e21['y']
});
var _0x4f3974=Math['min'](this['parentEntity']['pos']['y']+0.5*BUBBLE_SIZE,this['parentEntity']['pos']['y']+this['parentEntity']['size']['y']);
do{
var _0x17feaa=_0x3e6e21['x']+_0x4ec2ae['x'];
_0x599e0d=_0x3e6e21['y']+_0x4ec2ae['y'];
_0x17feaa=_0x599e0d['limit'](Math['min'](this['parentEntity']['pos']['y']+0.5*BUBBLE_SIZE,this['parentEntity']['pos']['y']+this['parentEntity']['size']['y']),Math['max'](this['parentEntity']['pos']['y']+0.5*BUBBLE_SIZE,this['parentEntity']['pos']['y']+this['parentEntity']['size']['y']));
_0x17feaa=_0x3e6e21['x']+_0x4ec2ae['x']*((_0x17feaa-_0x3e6e21['y'])/_0x4ec2ae['y']);
_0x20cabc=_0x17feaa['limit'](Math['min'](this['parentEntity']['pos']['x']+0.5*BUBBLE_SIZE,this['parentEntity']['pos']['x']+this['parentEntity']['size']['x']-0.5*BUBBLE_SIZE),Math['max'](this['parentEntity']['pos']['x']+0.5*BUBBLE_SIZE,this['parentEntity']['pos']['x']+this['parentEntity']['size']['x']-0.5*BUBBLE_SIZE));
_0x599e0d=_0x3e6e21['y']+_0x4ec2ae['y']*((_0x20cabc-_0x3e6e21['x'])/_0x4ec2ae['x']);
_0x3e6e21={
'x':_0x20cabc,'y':_0x599e0d
};
_0x2ce272['push']({
'x':_0x20cabc,'y':_0x599e0d
});
_0x4ec2ae['x']=-_0x4ec2ae['x'];
_0x50d3d6++;

}while(Math['floor'](_0x599e0d)>_0x4f3974&&0x4>_0x50d3d6);
return _0x2ce272;

},'_hitTileMap':function(_0x262bb4,_0x56a057){
for(var _0x49eb17=this['parentEntity']['tileMap']['length']-0x1;
0x0<=_0x49eb17;
_0x49eb17--){
for(var _0x488cdc=this['parentEntity']['_getRowTile'](_0x49eb17),_0xdc9fbc=null,_0xcf3fa5=0x0;
_0xcf3fa5<_0x488cdc['length'];
_0xcf3fa5++){
var _0x32e8ed=this['parentEntity']['_getTile'](_0xcf3fa5,_0x49eb17);
if(_0x32e8ed&&_0x32e8ed['stickedBubble']){
var _0x39509a=ig['inteceptCircleLineSeg']({
'radius':0x1*BUBBLE_SIZE,'center':{
'x':_0x32e8ed['x'],'y':_0x32e8ed['y']
}
},{
'p1':_0x262bb4,'p2':_0x56a057
});
if(0x0<_0x39509a['length']&&(_0x39509a=_0x39509a['sort'](function(_0x3193a3,_0xb6737d){
return!(_0x3193a3['y']-_0xb6737d['y']);

}),(!_0xdc9fbc||_0xdc9fbc&&_0xdc9fbc['y']<_0x39509a[0x0]['y'])&&!(_0x32e8ed['y']-_0x39509a[0x0]['y']>=BUBBLE_SIZE*(1.5-BUBBLE_ROW_DISTANCE_PERCENT))))_0xdc9fbc=_0x39509a[0x0];

}
}if(_0xdc9fbc)return _0xdc9fbc;

}return null;

},'drawPrediction':function(_0x43af38){
if(this['parentEntity'])for(var _0x5793b0=this['_lockPosition'](),_0x19cbb0=0x0;
_0x19cbb0<_0x5793b0['length']-0x1;
_0x19cbb0++){
var _0x49bc22=_0x5793b0[_0x19cbb0],_0x574857=_0x5793b0[_0x19cbb0+0x1],_0x4fe23c=this['_hitTileMap'](_0x49bc22,_0x574857);
_0x43af38['beginPath']();
_0x43af38['moveTo'](_0x49bc22['x'],_0x49bc22['y']);
if(_0x4fe23c){
_0x5793b0=_0x4fe23c['y'];
_0x49bc22=ig['getXWithYFromTwoPoint'](_0x49bc22,_0x574857,_0x5793b0)['limit'](Math['min'](this['parentEntity']['pos']['x']+0.5*BUBBLE_SIZE,this['parentEntity']['pos']['x']+this['parentEntity']['size']['x']-0.5*BUBBLE_SIZE),Math['max'](this['parentEntity']['pos']['x']+0.5*BUBBLE_SIZE,this['parentEntity']['pos']['x']+this['parentEntity']['size']['x']-0.5*BUBBLE_SIZE));
_0x43af38['lineTo'](_0x49bc22,_0x5793b0);
_0x43af38['stroke']();
_0x43af38['closePath']();
break;

}else _0x43af38['lineTo'](_0x574857['x'],_0x574857['y']),_0x43af38['stroke'](),_0x43af38['closePath']();

}else _0x43af38['lineTo'](this['pointerPos']['x'],this['pointerPos']['y']);

},'draw':function(){
this['parent']();
if(this['isLockedShoot']&&!ig['game']['paused']&&!ig['game']['isGameOver']){
var _0x11a3e4=ig['system']['context'];
_0x11a3e4['save']();
_0x11a3e4['strokeStyle']='rgb(255,255,255,0.75)';
_0x11a3e4['lineWidth']=0xa;
_0x11a3e4['lineCap']='round';
_0x11a3e4['setLineDash']([0x1,0.75*BUBBLE_SIZE]);
this['drawPrediction'](_0x11a3e4);
_0x11a3e4['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.game-controller')['requires']('game.entities.controllers.controller','game.entities.ui.background','game.entities.ui.ui-text','game.entities.game.game-areav2','game.entities.game.progress-bar','game.entities.game.button-powerups','game.entities.popup.end-game','game.entities.popup.settings-pause','game.entities.game.canon')['defines'](function(){
EntityGameController=EntityController['extend']({
'zIndex':0x2710,'episode':0x0,'level':0x0,'preloadImages':{
'scorePanel':new ig['Image']('media/graphics/games/ui/score-panel.png'),'levelPanel':new ig['Image']('media/graphics/games/ui/level-panel.png'),'shootLeft':new ig['Image']('media/graphics/games/ui/shoot-left-panel.png')
},'leftColumn':0x36,'rightColumn':-0x36,'score':0x0,'shootLeft':0x9,'init':function(_0xa38ae9,_0x530013,_0x1b05d7){
this['parent'](_0xa38ae9,_0x530013,_0x1b05d7);
REPEAT_TUTORIAL&&(void 0x0!==ig['game']['sessionData']['FinishedTutorial']&&(ig['game']['sessionData']['FinishedTutorial']=[]),ig['game']['saveAll']());
ig['game']['gameController']=this;
this['episode']=ig['game']['episode'];
this['level']=ig['game']['level'];
_DEBUG['LoadCustomLevel']?(ig['game']['episode']=this['episode']=_DEBUG['LoadCustomLevel']['episode'],ig['game']['level']=this['level']=_DEBUG['LoadCustomLevel']['level'],this['_LOADED_LEVEL_DATA']=_LEVEL_DATA[this['episode']]['levels'][this['level']],dlog('Load\x20Level\x20',this['episode'],this['level'],this['_LOADED_LEVEL_DATA'])):(this['_LOADED_LEVEL_DATA']=_LEVEL_DATA[ig['game']['episode']]['levels'][ig['game']['level']],dlog('Load\x20Level\x20',ig['game']['episode'],ig['game']['level'],this['_LOADED_LEVEL_DATA']));
this['_LOADED_LEVEL_DATA']['isLocked']?ig['game']['director']['jumpTo'](LevelCommingSoon):(this['shootLeft']=this['_LOADED_LEVEL_DATA']['_SHOOT_LEFT'],this['background']=this['spawnEntity'](EntityImageBackground,0x0,0x0,{
'zIndex':this['zIndex']-0x44c,'parentEntity':this,'imageUrl':_LEVEL_DATA[this['episode']]['episodeBackground']
}),this['gameUI']=this['spawnEntity'](EntityGameUI,0x0,0x0,{
'zIndex':this['zIndex'],'parentEntity':this
}),this['scorePanel']=this['spawnEntity'](EntityTextWithImageBackground,this['leftColumn'],0xd,{
'text':0x0,'fontSize':0x12,'fontColor':'white','textPosPercent':{
'x':0.5,'y':0.88
},'textBaseline':'bottom','entityAnchor':ENTITY_ANCHOR['TOP'],'image':this['preloadImages']['scorePanel']
}),this['levelPanel']=this['spawnEntity'](EntityTextWithImageBackground,this['leftColumn'],0x3a,{
'text':this['level']+0x1,'fontSize':0x12,'fontColor':'white','textPosPercent':{
'x':0.5,'y':0.88
},'textBaseline':'bottom','entityAnchor':ENTITY_ANCHOR['TOP'],'image':this['preloadImages']['levelPanel']
}),this['shootLeftPanel']=this['spawnEntity'](EntityTextWithImageBackground,0.6*ig['system']['width'],0.9*ig['system']['height'],{
'text':this['shootLeft'],'fontSize':0x12,'fontColor':'white','textPosPercent':{
'x':0.53,'y':0.67
},'textBaseline':'bottom','entityAnchor':ENTITY_ANCHOR['TOP'],'clipping':!0x0,'image':this['preloadImages']['shootLeft'],'maxChar':0x3
}),this['progressBar']=this['spawnEntity'](EntityProgressBar,this['leftColumn'],ig['system']['height']-0x41,{
'zIndex':this['zIndex']+0x64,'onFullCallback':this['onFullCallback']['bind'](this)
}),this['rightColumn']=ig['system']['width']-0x36,this['btnPaused']=this['spawnEntity'](EntityButtonPaused,this['rightColumn'],0x32,{
'zIndex':this['zIndex']+0x64,'btnCallback':this['showPaused']['bind'](this)
}),this['initPowerups'](),this['gameArea']=this['spawnEntity'](EntityGameAreaV2,0.5*ig['system']['width'],0x1e,{
'parentEntity':this,'zIndex':this['zIndex']-0x3e8
}),ig['game']['sortEntitiesDeferred']());

},'initPowerups':function(){
this['powerUpsStar']=this['spawnEntity'](EntityButtonPowerups,this['rightColumn'],0xc8,{
'powerupType':POWER_UPS['STAR'],'btnCallback':this['onPowerup']['bind'](this,POWER_UPS['STAR'])
});
this['powerUpsRainbow']=this['spawnEntity'](EntityButtonPowerups,this['rightColumn'],0x118,{
'powerupType':POWER_UPS['RAINBOW'],'btnCallback':this['onPowerup']['bind'](this,POWER_UPS['RAINBOW'])
});
this['powerUpsBom']=this['spawnEntity'](EntityButtonPowerups,this['rightColumn'],0x168,{
'powerupType':POWER_UPS['BOM'],'btnCallback':this['onPowerup']['bind'](this,POWER_UPS['BOM'])
});
this['powerUpsThunder']=this['spawnEntity'](EntityButtonPowerups,this['rightColumn'],0x1b8,{
'powerupType':POWER_UPS['THUNDER'],'btnCallback':this['onPowerup']['bind'](this,POWER_UPS['THUNDER'])
});
var _0x345402=this['_LOADED_LEVEL_DATA']['_LOCKED_POWERUP'];
if(_0x345402)for(var _0x5e81f6=0x0;
_0x5e81f6<_0x345402['length'];
_0x5e81f6++)switch(_0x345402[_0x5e81f6]){
case BUBBLE_TYPE['THUNDER']:this['powerUpsThunder']['kill']();
this['powerUpsThunder']=null;
break;
case BUBBLE_TYPE['BOM']:this['powerUpsBom']['kill']();
this['powerUpsBom']=null;
break;
case BUBBLE_TYPE['STAR']:this['powerUpsStar']['kill']();
this['powerUpsStar']=null;
break;
case BUBBLE_TYPE['RAINBOW']:this['powerUpsRainbow']['kill'](),this['powerUpsRainbow']=null;

}this['powerUpsStar']&&this['powerUpsStar']['updateValue']();
this['powerUpsRainbow']&&this['powerUpsRainbow']['updateValue']();
this['powerUpsBom']&&this['powerUpsBom']['updateValue']();
this['powerUpsThunder']&&this['powerUpsThunder']['updateValue']();

},'onPowerUpUsed':function(_0xc09f35,_0x40a90d){
dlog('onPowerUpUsed',_0xc09f35,_0x40a90d);
switch(_0xc09f35){
case BUBBLE_TYPE['THUNDER']:ig['game']['sessionData']['pwThunder']+=_0x40a90d;
break;
case BUBBLE_TYPE['BOM']:ig['game']['sessionData']['pwBom']+=_0x40a90d;
break;
case BUBBLE_TYPE['STAR']:ig['game']['sessionData']['pwStar']+=_0x40a90d;
break;
case BUBBLE_TYPE['RAINBOW']:ig['game']['sessionData']['pwRainbow']+=_0x40a90d;

}ig['game']['sessionData']['pwThunder']=ig['game']['sessionData']['pwThunder']['limit'](0x0,MAX_LIMIT_POWER_UP);
ig['game']['sessionData']['pwBom']=ig['game']['sessionData']['pwBom']['limit'](0x0,MAX_LIMIT_POWER_UP);
ig['game']['sessionData']['pwStar']=ig['game']['sessionData']['pwStar']['limit'](0x0,MAX_LIMIT_POWER_UP);
ig['game']['sessionData']['pwRainbow']=ig['game']['sessionData']['pwRainbow']['limit'](0x0,MAX_LIMIT_POWER_UP);
ig['game']['saveAll']();
this['powerUpsStar']&&this['powerUpsStar']['updateValue']();
this['powerUpsRainbow']&&this['powerUpsRainbow']['updateValue']();
this['powerUpsBom']&&this['powerUpsBom']['updateValue']();
this['powerUpsThunder']&&this['powerUpsThunder']['updateValue']();

},'onPowerup':function(_0x177a5a){
if(this['gameArea']&&this['gameArea']['canon']){
var _0x216c79=null;
switch(_0x177a5a){
case POWER_UPS['THUNDER']:_0x216c79=BUBBLE_TYPE['THUNDER'];
break;
case POWER_UPS['BOM']:_0x216c79=BUBBLE_TYPE['BOM'];
break;
case POWER_UPS['STAR']:_0x216c79=BUBBLE_TYPE['STAR'];
break;
case POWER_UPS['RAINBOW']:_0x216c79=BUBBLE_TYPE['RAINBOW'];

}this['gameArea']['canon']['loadPowerUp'](_0x216c79);

}
},'onEndGame':function(_0x29eb6b){
this['endGamePopup']&&(this['endGamePopup']['kill'](),this['endGamePopup']=null);
ig['game']['score']=this['score'];
ig['game']['star']=this['progressBar']['getStars']();
this['endGamePopup']=this['spawnEntity'](_0x29eb6b?EntityLevelCompleted:EntityGameOver,0.5*ig['system']['width'],0.5*ig['system']['height'],{
'zIndex':this['zIndex']+0x3e8
});
ig['game']['paused']=!0x0;

},'onFullCallback':function(){
this['fullBar']=!0x0;

},'factorArr':[],'factorial':function(_0x1a529a){
return 0x0==_0x1a529a||0x1==_0x1a529a?0x1:0x0<this['factorArr'][_0x1a529a]?this['factorArr'][_0x1a529a]:this['factorArr'][_0x1a529a]=this['factorial'](_0x1a529a-0x1)+_0x1a529a;

},'updateScore':function(_0x2e6e00){
var _0x34ebd4=this['factorial'](_0x2e6e00);
dlog('updateScore',_0x2e6e00,_0x34ebd4);
this['score']+=_0x34ebd4;
this['scorePanel']['updateText'](this['score']);
this['progressBar']['updatePercentage'](this['score']/this['_LOADED_LEVEL_DATA']['_TOTAL_BUBBLES']);

},'isAddRow':function(){
return 0x0>=this['shootLeft']?(this['shootLeft']=this['_LOADED_LEVEL_DATA']['_SHOOT_LEFT'],this['shootLeftPanel']['updateText'](this['shootLeft']),!0x0):!0x1;

},'onShootLeftChange':function(_0x23a636){
this['shootLeft']=void 0x0===_0x23a636?this['shootLeft']-0x1:this['shootLeft']+_0x23a636;
this['shootLeftPanel']['updateText'](this['shootLeft']);

},'showPaused':function(){
this['settingsMenu']=this['spawnEntity'](EntityPaused,0.5*ig['system']['width'],0.5*ig['system']['height'],{
'zIndex':this['zIndex']+0x3e8
});

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.game')['requires']('game.entities.controllers.game-controller')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGameController','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.level-editor-controller')['requires']('game.entities.controllers.controller','game.entities.buttons.button','game.entities.game.bubble')['defines'](function(){
EntityBubbleEditor=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/games/sprite/allbubble.png',0x32,0x32),'size':{
'x':BUBBLE_SIZE,'y':BUBBLE_SIZE
},'bubbleType':-0x1,'init':function(_0x125fe9,_0xfc0a9b,_0x422624){
this['parent'](_0x125fe9,_0xfc0a9b,_0x422624);
this['setupAnim']();

},'setupAnim':function(){
var _0x813c2c=-0x1;
switch(this['bubbleType']){
case BUBBLE_TYPE['NO_BUBBLE']:_0x813c2c=0x9;
break;
case BUBBLE_TYPE['RANDOM_POWERUP']:_0x813c2c=0xa;
break;
case BUBBLE_TYPE['NORMAL_1']:_0x813c2c=this['bubbleType']-0x1;
break;
case BUBBLE_TYPE['NORMAL_2']:_0x813c2c=this['bubbleType']-0x1;
break;
case BUBBLE_TYPE['NORMAL_3']:_0x813c2c=this['bubbleType']-0x1;
break;
case BUBBLE_TYPE['NORMAL_4']:_0x813c2c=this['bubbleType']-0x1;
break;
case BUBBLE_TYPE['NORMAL_5']:_0x813c2c=this['bubbleType']-0x1;
break;
case BUBBLE_TYPE['NORMAL_6']:_0x813c2c=this['bubbleType']-0x1;
break;
case BUBBLE_TYPE['NORMAL_7']:_0x813c2c=this['bubbleType']-0x1;
break;
case BUBBLE_TYPE['NORMAL_8']:_0x813c2c=this['bubbleType']-0x1;
break;
case BUBBLE_TYPE['GREY_10']:_0x813c2c=0xf;
break;
case BUBBLE_TYPE['BLIND_30']:_0x813c2c=0x8;
break;
case BUBBLE_TYPE['CURSED_20']:_0x813c2c=0xb;
break;
case BUBBLE_TYPE['STONE']:_0x813c2c=0xd;
break;
case BUBBLE_TYPE['SPIKE']:_0x813c2c=0xc;
break;
case BUBBLE_TYPE['SKULL']:_0x813c2c=0xe;
break;
case BUBBLE_TYPE['CLOCK']:_0x813c2c=0x10;
break;
case BUBBLE_TYPE['SHIELD']:_0x813c2c=0x11;
break;
case BUBBLE_TYPE['QUESTION']:_0x813c2c=0x12;
break;
case BUBBLE_TYPE['CHANCE']:_0x813c2c=0x13;
break;
default:_0x813c2c=0x15;

}this['addAnim']('idle',0x1,[_0x813c2c]);
this['currentAnim']=this['anims']['idle'];

},'over':function(){
this['parent']();
0x3e7==this['bubbleType']?this['disable']():(this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0])&&this['pointer']['isPressed']&&'function'==typeof this['btnCallback']&&this['btnCallback']();

},'drawSelected':function(_0x350914){
_0x350914['fillStyle']='rgba(255,255,255,0.5)';
_0x350914['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

},'draw':function(){
var _0x550055=ig['system']['context'];
_0x550055['save']();
_0x550055['strokeStyle']='rgba(255,0,255,1)';
_0x550055['strokeRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
this['mouseOver']&&(_0x550055['fillStyle']='rgba(255,255,255,0.5)',_0x550055['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']));
this['parent']();
if(this['bubblePowerUpType']){
var _0x170c71='';
switch(this['bubblePowerUpType']){
case BUBBLE_TYPE['CHANCE']:_0x170c71='SC';
break;
case BUBBLE_TYPE['RANDOM_POWERUP']:_0x170c71='PW';
break;
case BUBBLE_TYPE['SHIELD']:_0x170c71='SH';
break;
case BUBBLE_TYPE['QUESTION']:_0x170c71='QU';

}_0x550055['font']='20px\x20grilledcheese';
_0x550055['textAlign']='center';
_0x550055['textBaseline']='middle';
_0x550055['fillStyle']='rgba(255,255,255,1)';
_0x550055['fillText'](_0x170c71,this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']);

}_0x550055['restore']();

}
});
EntityLevelEditorController=EntityController['extend']({
'zIndex':0x2710,'init':function(_0x2e4298,_0x5e0415,_0x4ea360){
this['parent'](_0x2e4298,_0x5e0415,_0x4ea360);
_BASE_DATA=_LEVEL_DATA[ig['game']['episode']]['levels'][ig['game']['level']];
_DEBUG['LoadCustomLevel']&&(_BASE_DATA=_LEVEL_DATA[_DEBUG['LoadCustomLevel']['episode']]['levels'][_DEBUG['LoadCustomLevel']['level']]);
this['createMap'](_BASE_DATA['_BUBBLE_DATA']);
this['createFunction']();
this['createFunction2']();
this['spawnEntity'](EntityBubbleEditor,0x32,0x32,{
'parentEntity':this,'btnCallback':this['printMap']['bind'](this),'bubbleType':null
});
ig['game']['sortEntitiesDeferred']();

},'bubbleMap':[],'createMap':function(_0x422a1e){
var _0x1481d2=GAME_AREA_MAX_COL;
this['bubbleMap']=[];
for(var _0x2b5e83=BUBBLE_SIZE*_0x1481d2,_0x2bf7b1=0.5*ig['system']['width'],_0x3e795c=0x0*ig['system']['height']-BUBBLE_SIZE,_0x358d=0x0;
0x16>_0x358d;
_0x358d++){
for(var _0x103cba=[],_0x4a5590=ig['isOdd'](_0x358d),_0x2c4e44=_0x1481d2-_0x4a5590,_0xc5a90=0x0;
_0xc5a90<_0x2c4e44;
_0xc5a90++){
var _0x760449=0.5*_0x4a5590*BUBBLE_SIZE,_0x4b1843=_0x422a1e?_0x422a1e[_0x358d]?_0x422a1e[_0x358d][_0xc5a90]:BUBBLE_TYPE['NO_BUBBLE']:BUBBLE_TYPE['NO_BUBBLE'],_0x35ebd0=_0x4b1843,_0x5946b2=BUBBLE_TYPE['NO_BUBBLE'];
Array['isArray'](_0x4b1843)&&(_0x35ebd0=_0x4b1843[0x1],_0x5946b2=_0x4b1843[0x0]);
_0x760449=this['spawnEntity'](EntityBubbleEditor,_0x2bf7b1-0.5*_0x2b5e83+BUBBLE_SIZE*_0xc5a90+_0x760449+0.5*BUBBLE_SIZE,_0x3e795c+BUBBLE_SIZE*_0x358d+0.5*BUBBLE_SIZE,{
'parentEntity':this,'btnCallback':function(){
this['parentEntity']['selectedBubble']['isPowerUp']?this['bubblePowerUpType']=this['parentEntity']['selectedBubble']['bubbleType']:this['bubbleType']=this['parentEntity']['selectedBubble']['bubbleType'];
this['setupAnim']();

},'bubbleType':_0x35ebd0,'bubblePowerUpType':_0x5946b2
});
_0x103cba['push'](_0x760449);

}this['bubbleMap']['push'](_0x103cba);

}dlog(this['bubbleMap']);

},'_shiftRow':function(_0x266cb7){
for(var _0xaa7850=0x0;
_0xaa7850<this['bubbleMap']['length'];
_0xaa7850++)for(var _0x491b8b=this['bubbleMap'][_0xaa7850],_0x149953=0x0;
_0x149953<_0x491b8b['length'];
_0x149953++)_0x491b8b[_0x149953]['pos']['y']+=_0x266cb7*BUBBLE_SIZE,dlog(_0x491b8b[_0x149953]);

},'createFunction':function(){
for(var _0x39e147=[BUBBLE_TYPE['NO_BUBBLE'],BUBBLE_TYPE['NORMAL_7'],BUBBLE_TYPE['NORMAL_2'],BUBBLE_TYPE['NORMAL_4'],BUBBLE_TYPE['NORMAL_6'],BUBBLE_TYPE['NORMAL_8'],BUBBLE_TYPE['NORMAL_3'],BUBBLE_TYPE['NORMAL_5'],BUBBLE_TYPE['NORMAL_1'],BUBBLE_TYPE['GREY_10'],BUBBLE_TYPE['CURSED_20'],BUBBLE_TYPE['BLIND_30'],BUBBLE_TYPE['STONE'],BUBBLE_TYPE['SPIKE'],BUBBLE_TYPE['SKULL'],BUBBLE_TYPE['CLOCK']],_0x421ac2=0x3*BUBBLE_SIZE,_0x4ea93d=0.05*ig['system']['width'],_0x421518=0.05*ig['system']['height']+1.5*BUBBLE_SIZE,_0xe1f695=0x0;
0x8>_0xe1f695;
_0xe1f695++)for(var _0x1f405a=0x0;
0x3>_0x1f405a;
_0x1f405a++)if(this['selectedBubble']=this['spawnEntity'](EntityBubbleEditor,_0x4ea93d-0.5*_0x421ac2+BUBBLE_SIZE*_0x1f405a+0.5*BUBBLE_SIZE,_0x421518+BUBBLE_SIZE*_0xe1f695+0.5*BUBBLE_SIZE,{
'parentEntity':this,'btnCallback':function(){
this['parentEntity']['selectedBubble']=this;

},'bubbleType':_0x39e147['pop']()
}),0x0>=_0x39e147['length'])return;

},'createFunction2':function(){
for(var _0x131ad2=[BUBBLE_TYPE['NO_BUBBLE'],BUBBLE_TYPE['RANDOM_POWERUP'],BUBBLE_TYPE['CHANCE'],BUBBLE_TYPE['SHIELD'],BUBBLE_TYPE['QUESTION']],_0x1962b1=0x3*BUBBLE_SIZE,_0xab32f5=0.05*ig['system']['width'],_0x253a78=0.62*ig['system']['height']+1.5*BUBBLE_SIZE,_0x1dd45f=0x0;
0x2>_0x1dd45f;
_0x1dd45f++)for(var _0x57aa20=0x0;
0x3>_0x57aa20;
_0x57aa20++)if(this['selectedBubble']=this['spawnEntity'](EntityBubbleEditor,_0xab32f5-0.5*_0x1962b1+BUBBLE_SIZE*_0x57aa20+0.5*BUBBLE_SIZE,_0x253a78+BUBBLE_SIZE*_0x1dd45f+0.5*BUBBLE_SIZE,{
'parentEntity':this,'isPowerUp':!0x0,'btnCallback':function(){
this['parentEntity']['selectedBubble']=this;

},'bubbleType':_0x131ad2['pop']()
}),0x0>=_0x131ad2['length'])return;

},'printMap':function(){
for(var _0x2c13dd='[\x0a',_0x33d512=new Set(),_0x2fa609=0x0,_0x4e5c64=0x0;
_0x4e5c64<this['bubbleMap']['length'];
_0x4e5c64++){
for(var _0x3024e7='[',_0x403718=this['bubbleMap'][_0x4e5c64],_0x2319f9=0x0;
_0x2319f9<_0x403718['length'];
_0x2319f9++)-0x1!=_0x403718[_0x2319f9]['bubbleType']&&(_0x2fa609+=0x1),_0x3024e7=_0x403718[_0x2319f9]['bubblePowerUpType']&&0x0<_0x403718[_0x2319f9]['bubblePowerUpType']?_0x3024e7+('['+_0x403718[_0x2319f9]['bubblePowerUpType']+','+_0x403718[_0x2319f9]['bubbleType']+']'):_0x3024e7+_0x403718[_0x2319f9]['bubbleType'],_0x33d512['add'](_0x403718[_0x2319f9]['bubbleType']),_0x2319f9<_0x403718['length']-0x1&&(_0x3024e7+=',');
_0x3024e7+=']';
_0x4e5c64<this['bubbleMap']['length']-0x1&&(_0x3024e7+=',');
_0x2c13dd+=_0x3024e7+'\x0a';

}_0x2c13dd+=']';
_0x4e5c64='[';
for(_0x3024e7=BUBBLE_TYPE['NORMAL_1'];
_0x3024e7<=BUBBLE_TYPE['NORMAL_9'];
_0x3024e7++)_0x33d512['has'](_0x3024e7)&&(_0x4e5c64+=_0x3024e7+',');
_0x33d512['has'](BUBBLE_TYPE['BLIND_30'])&&(_0x4e5c64+=BUBBLE_TYPE['NORMAL_9']+',');
_0x4e5c64=0x1<_0x4e5c64['length']?_0x4e5c64['substring'](0x0,_0x4e5c64['length']-0x1)+']':_0x4e5c64+']';
_0x2c13dd='{
\x0a'+('_BUBBLE_DATA:\x20'+_0x2c13dd+',\x0a')+('_NORMAL_BUBBLES:\x20'+_0x4e5c64+',\x0a')+'_SHOT_CHANCE_ARR:\x20[1,\x202,\x203,\x20-1,\x20-2,\x20-3],\x0a';
_0x2c13dd+='_SHOOT_LEFT:\x20100,\x0a';
_0x2fa609=Math['round'](0xa*(_0x2fa609/0x3));
_0x2c13dd+='_TOTAL_BUBBLES:\x20'+_0x2fa609+'\x0a';
_0x2c13dd+='
}';
_DEBUG['Enabled']&&console['log'](_0x2c13dd);

},'draw':function(){
this['parent']();
this['selectedBubble']&&this['selectedBubble']['drawSelected'](ig['system']['context']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.level-editor')['requires']('game.entities.controllers.level-editor-controller')['defines'](function(){
LevelLevelEditor={
'entities':[{
'type':'EntityLevelEditorController','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.comming-soon-controller')['requires']('game.entities.controllers.controller')['defines'](function(){
EntityCommingSoonController=EntityController['extend']({
'zIndex':0x2710,'background':new ig['Image']('media/graphics/games/background/bg-episode.png'),'init':function(_0x5dea6f,_0x535223,_0x2207b6){
this['parent'](_0x5dea6f,_0x535223,_0x2207b6);
this['btnHome']=this['spawnEntity'](EntityButtonHome,0.5*ig['system']['width'],0.5*ig['system']['height']+0x32,{
'btnCallback':this['btnHomeCallback']['bind'](this),'zIndex':this['zIndex']+0xa
});
ig['game']['sortEntitiesDeferred']();

},'btnHomeCallback':function(){
ig['game']['director']['jumpTo'](LevelHome);
this['kill']();

},'draw':function(){
this['background']['draw'](0x0,0x0);
var _0x1902e1=ig['system']['context'];
_0x1902e1['save']();
_0x1902e1['fillStyle']='rgba(255,255,255,1)';
_0x1902e1['textAlign']='center';
_0x1902e1['textBaseline']='middle';
_0x1902e1['globalAlpha']=0x1;
var _0x12d9b0=_STRINGS['Game']['ComingSoonEnd'];
_0x1902e1['font']='60px\x20frankfurt';
_0x1902e1['fillText'](_0x12d9b0,0.5*ig['system']['width'],0.5*ig['system']['height']-0x46);
_0x1902e1['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.comming-soon-level')['requires']('game.entities.controllers.comming-soon-controller')['defines'](function(){
LevelCommingSoon={
'entities':[{
'type':'EntityCommingSoonController','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.data')['defines'](function(){
REPEAT_TUTORIAL=!0x0;
MAX_LIMIT_POWER_UP=0x9;
BUBBLE_SIZE=0x32;
BUBBLE_ROW_DISTANCE_PERCENT=0.89;
BUBBLE_OFFSET={
'x':0xa,'y':0xa
};
GAME_AREA_MAX_COL=0xe;
GAME_AREA_MAX_ROW=0x8;
GAME_AREA_FREE_SPACE=0x1;
_GAME_SETTINGS={
'RowToCheck':0x3,'BubblesToPop':0x3,'BubbleSpeed':0x3e8,'PageChangeTime':0.5,'FirstNewRowTime':0.2,'NewRowTime':0.1,'LoseTweenTime':0x1,'PopTime':0.7,'DropDelayTime':0.2,'PopDelayPercent':0.075,'EndGameStarTime':0.5,'BubbleLeftScore':0x5,'WaitInitMap':0.5,'CanonReloadTime':0.1,'ShotChanceChangeTime':0.1
};
_LEVEL_DATA=[{
'episode':'EPISODE_0','episodeIcon':'media/graphics/games/ui/select-level/episode_0.png','episodeBackground':'media/graphics/games/background/episode_0.png','levels':[{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x2,0x4,0x4,0x7,0x2,0x2,0x4,0x7,0x7,0x2,0x4,0x4,0x7],[0x2,0x2,0x4,0x7,0x7,0x2,0x4,0x4,0x7,0x2,0x2,0x4,0x7,0x7],[0x4,0x7,0x7,0x2,0x4,0x4,0x7,0x2,0x2,0x4,0x7,0x7,0x2],[0x4,0x4,0x7,0x2,0x2,0x4,0x7,0x7,0x2,0x4,0x4,0x7,0x2,0x2],[0x2,0x4,0x4,0x7,0x2,0x2,0x4,0x7,0x7,0x2,0x4,0x4,0x7],[0x2,0x2,0x4,0x7,0x7,0x2,0x4,0x4,0x7,0x2,0x2,0x4,0x7,0x7],[0x4,0x7,0x7,0x2,0x4,0x4,0x7,0x2,0x2,0x4,0x7,0x7,0x2],[0x4,0x4,0x7,0x2,0x2,0x4,0x7,0x7,0x2,0x4,0x4,0x7,0x2,0x2],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x7],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x19,'_TOTAL_BUBBLES':0x2ee,'_TUTORIAL':['POP','SHOTCHANCE',['SWAP-PC','SWAP-MOBILE']],'_LOCKED_POWERUP':[0x65,0x64,0x66,0x67]
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x4,0x4,0x2,0x4,0x7,0x7,[0x6f,0x4],0x2,0x2,0x7,0x4,0x7,0x7],[0x4,0x2,0x2,0x68,0x4,0x4,0x7,0x2,0x7,0x7,0x68,0x4,0x4,0x7],[0x4,0x4,0x2,0x4,0x7,0x7,0x68,0x2,0x2,0x7,0x4,0x7,0x7],[0x2,0x7,0x7,0x68,0x2,0x2,0x4,0x7,0x4,0x4,0x68,0x2,0x2,0x4],[0x2,0x2,0x7,0x2,0x4,0x4,[0x6f,0x2],0x7,0x7,0x4,0x2,0x4,0x4],[0x2,0x7,0x7,0x68,0x2,0x2,0x4,0x7,0x4,0x4,0x68,0x2,0x2,0x4],[0x4,0x4,0x2,0x4,0x7,0x7,0x68,0x2,0x2,0x7,0x4,0x7,0x7],[0x4,0x2,0x2,0x68,0x4,0x4,0x7,0x2,0x7,0x7,0x68,0x4,0x4,0x7],[0x4,0x4,0x2,0x4,0x7,0x7,0x68,0x2,0x2,0x7,0x4,0x7,0x7],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x7],'_GOAL':0x7d,'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x1e,'_TOTAL_BUBBLES':0x258,'_TUTORIAL':['BOM'],'_LOCKED_POWERUP':[0x65,0x66,0x67]
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x4,-0x1,0x7,0x68,0x2,-0x1,0x4,-0x1,0x7,0x68,0x2,-0x1,0x4],[0x4,0x4,0x7,0x7,0x2,0x2,0x4,0x4,0x7,0x7,0x2,0x2,0x4,0x4],[0x7,0x68,0x2,-0x1,0x4,0x68,0x7,0x68,0x2,-0x1,[0x6f,0x4],0x68,0x7],[0x7,0x7,0x2,0x2,0x4,0x4,0x7,0x7,0x2,0x2,0x4,0x4,0x7,0x7],[0x2,-0x1,[0x6f,0x4],0x68,0x7,-0x1,0x2,-0x1,0x4,0x68,0x7,-0x1,0x2],[0x2,0x2,0x4,0x4,0x7,0x7,0x2,0x2,0x4,0x4,0x7,0x7,0x2,0x2],[0x4,0x68,0x7,-0x1,0x2,0x68,0x4,0x68,0x7,-0x1,0x2,0x68,0x4],[0x4,0x4,0x7,0x7,0x2,0x2,0x4,0x4,0x7,0x7,0x2,0x2,0x4,0x4]],'_NORMAL_BUBBLES':[0x2,0x4,0x7],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x19,'_TOTAL_BUBBLES':0x258,'_TUTORIAL':['RAINBOW'],'_LOCKED_POWERUP':[0x65,0x67]
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x4,0x7,0x7,0x2,0x4,0x4,0x7,0x2,0x2,0x4,0x7,0x7,0x2],[0x4,0x69,0x7,0x2,0x69,0x4,0x7,0x7,0x2,0x69,0x4,0x7,0x69,0x2],[0x4,0x7,[0x6f,0x2],0x2,0x4,0x4,0x7,0x2,0x2,0x4,[0x6f,0x4],0x7,0x2],[0x2,0x2,0x4,0x7,0x7,0x2,0x2,0x4,0x4,0x7,0x7,0x2,0x4,0x4],[0x2,0x69,0x4,0x7,0x69,0x2,-0x1,0x4,0x69,0x7,0x2,0x69,0x4],[0x2,0x2,0x4,0x7,0x7,0x2,-0x1,-0x1,0x4,0x7,0x7,0x2,0x4,0x4],[0x4,0x7,0x2,0x2,-0x1,-0x1,-0x1,-0x1,-0x1,0x4,0x4,0x7,0x2],[0x4,0x69,0x7,0x2,0x69,-0x1,-0x1,-0x1,-0x1,0x69,0x4,0x7,0x69,0x2],[0x4,0x7,0x7,0x2,-0x1,-0x1,-0x1,-0x1,-0x1,0x4,0x7,0x7,0x2],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x7],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x1e,'_TOTAL_BUBBLES':0x4b0,'_TUTORIAL':['THUNDER','BOMANDTHUNDER'],'_LOCKED_POWERUP':[0x65]
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x7,0x7,0x4,0x4,0x7,0x7,[0x6f,0x7],0x7,0x7,0x4,0x4,0x7,0x7],[0x7,0x4,0x69,0x2,0x4,0x69,0x68,0x68,0x69,0x4,0x2,0x69,0x4,0x7],[0x4,0x4,0x2,0x2,0x7,0x7,0x68,0x7,0x7,0x2,0x2,0x4,0x4],[0x2,[0x6e,0x2],0x7,0x4,0x4,0x7,0x4,0x4,0x7,0x4,0x4,0x7,[0x6e,0x2],0x2],[0x2,0x7,0x69,0x4,0x2,0x2,0x69,0x2,0x2,0x4,0x69,0x7,0x2],[0x2,0x7,0x7,0x4,0x4,0x2,0x4,0x4,0x2,0x4,0x4,0x7,0x7,0x2],[0x4,[0x6e,0x4],0x2,0x2,[0x6e,0x7],0x4,[0x6f,0x4],0x4,[0x6e,0x7],0x2,0x2,[0x6e,0x4],0x4],[0x4,0x7,0x69,0x2,0x7,0x7,0x68,0x68,0x7,0x7,0x2,0x69,0x7,0x4],[0x7,0x7,0x2,0x2,0x4,0x4,0x68,0x4,0x4,0x2,0x2,0x7,0x7]],'_NORMAL_BUBBLES':[0x2,0x4,0x7],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x2d,'_TOTAL_BUBBLES':0x320,'_TUTORIAL':['SHOOT_CHANCE_BUBBLE'],'_LOCKED_POWERUP':[0x65]
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x7,0x7,0x2,0x2,0x4,0x4,[0x6c,0x7],0x4,0x4,0x2,0x2,0x7,0x7],[0x7,0x7,0x2,0x2,0x4,0x4,[0x6c,0x7],[0x6c,0x7],0x4,0x4,0x2,0x2,0x7,0x7],[0x4,0x4,[0x6c,0x7],[0x6c,0x7],0x2,0x2,[0x6f,0x4],0x2,0x2,[0x6c,0x7],[0x6c,0x7],0x4,0x4],[0x4,0x4,0x7,0x7,0x2,0x2,0x4,0x4,0x2,0x2,0x7,0x7,0x4,0x4],[[0x6c,0x2],[0x6c,0x2],0x4,0x4,0x7,0x7,[0x6c,0x2],0x7,0x7,0x4,0x4,[0x6c,0x2],[0x6c,0x2]],[0x2,0x2,0x4,[0x6f,0x4],0x7,0x7,[0x6c,0x2],[0x6c,0x2],0x7,0x7,[0x6f,0x4],0x4,0x2,0x2],[0x7,0x7,[0x6c,0x2],[0x6c,0x2],0x4,[0x6e,0x4],[0x6c,0x7],[0x6e,0x4],0x4,[0x6c,0x2],[0x6c,0x2],0x7,0x7],[0x7,0x7,0x2,0x2,0x4,0x4,[0x6c,0x7],[0x6c,0x7],0x4,0x4,0x2,0x2,0x7,0x7],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x7],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x32,'_TOTAL_BUBBLES':0x384,'_TUTORIAL':['SHIELD']
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[-0x1,-0x1,[0x6c,0x7],0x7,0x2,0x2,0x4,0x4,0x7,0x7,[0x6c,0x7],-0x1,-0x1],[-0x1,-0x1,-0x1,[0x6c,0x7],0x7,0x2,0x2,0x4,0x4,0x7,[0x6c,0x7],-0x1,-0x1,-0x1],[-0x1,-0x1,[0x6c,0x2],0x2,0x4,0x4,[0x6f,0x7],0x7,0x2,0x2,[0x6c,0x2],-0x1,-0x1],[-0x1,-0x1,-0x1,[0x6c,0x2],0x2,0x4,0x4,0x7,0x7,0x2,[0x6c,0x2],-0x1,-0x1,-0x1],[-0x1,-0x1,[0x6c,0x4],[0x6e,0x4],0x7,0x7,0x2,0x2,0x4,[0x6e,0x4],[0x6c,0x4],-0x1,-0x1],[-0x1,-0x1,-0x1,[0x6c,0x4],0x4,0x7,0x7,0x2,0x2,0x4,[0x6c,0x4],-0x1,-0x1,-0x1],[-0x1,-0x1,[0x6c,0x7],0x7,0x2,0x2,[0x6f,0x4],0x4,0x7,0x7,[0x6c,0x7],-0x1,-0x1],[-0x1,-0x1,-0x1,[0x6c,0x7],0x7,0x2,0x2,0x4,0x4,0x7,[0x6c,0x7],-0x1,-0x1,-0x1],[-0x1,-0x1,[0x6c,0x2],[0x6e,0x2],0x4,0x4,0x69,0x7,0x2,[0x6e,0x2],[0x6c,0x2],-0x1,-0x1],[-0x1,-0x1,-0x1,[0x6c,0x2],[0x6c,0x2],[0x6c,0x4],[0x6c,0x4],[0x6c,0x7],[0x6c,0x7],[0x6c,0x2],[0x6c,0x2],-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x7],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x23,'_TOTAL_BUBBLES':0x2bc
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[-0x1,-0x1,0x7,[0x6d,0x7],0x7,0x2,[0x6f,0x2],0x2,0x4,[0x6d,0x4],0x4,-0x1,-0x1],[-0x1,-0x1,0x69,0x7,0x7,0x68,0x2,0x2,0x68,0x4,0x4,0x69,-0x1,-0x1],[-0x1,-0x1,0x2,[0x6e,0x2],0x2,0x4,[0x6d,0x4],0x4,0x7,[0x6e,0x7],0x7,-0x1,-0x1],[-0x1,-0x1,0x68,0x2,0x2,0x68,0x4,0x4,0x68,0x7,0x7,0x68,-0x1,-0x1],[-0x1,-0x1,0x4,[0x6d,0x4],0x4,0x7,[0x6f,0x7],0x7,0x2,[0x6d,0x2],0x2,-0x1,-0x1],[-0x1,-0x1,0x69,0x4,0x4,0x68,0x7,0x7,0x68,0x2,0x2,0x69,-0x1,-0x1],[-0x1,-0x1,0x7,[0x6e,0x7],0x7,0x2,[0x6d,0x2],0x2,0x4,[0x6e,0x4],0x4,-0x1,-0x1],[-0x1,-0x1,0x68,0x7,0x7,0x68,0x2,0x2,0x68,0x4,0x4,0x68,-0x1,-0x1],[-0x1,-0x1,0x2,[0x6d,0x2],0x2,0x4,[0x6d,0x4],0x4,0x7,[0x6d,0x7],0x7,-0x1,-0x1],[-0x1,-0x1,0x69,0x2,0x2,0x68,0x4,0x4,0x68,0x7,0x7,0x69,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x7],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x19,'_TOTAL_BUBBLES':0x2bc,'_TUTORIAL':['QUESTION']
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x4,0x6b,0x7,0x6b,0x2,0x6b,[0x6f,0x4],0x6b,0x7,0x6b,0x2,0x6b,0x4],[0x4,0x4,0x7,0x7,0x2,0x2,0x4,0x4,0x7,0x7,0x2,0x2,0x4,0x4],[0x7,0x6b,[0x6e,0x2],0x6b,0x4,0x6b,0x7,0x6b,0x2,0x6b,[0x6e,0x4],0x6b,0x7],[0x7,0x7,0x2,0x2,0x4,0x4,0x7,0x7,0x2,0x2,0x4,0x4,0x7,0x7],[0x2,0x6b,0x4,0x6b,0x7,0x6b,[0x6f,0x2],0x6b,0x4,0x6b,0x7,0x6b,0x2],[0x2,0x2,0x4,0x4,0x7,0x7,0x2,0x2,0x4,0x4,0x7,0x7,0x2,0x2],[0x4,0x6b,[0x6e,0x7],0x6b,0x2,0x6b,0x4,0x6b,0x7,0x6b,[0x6e,0x2],0x6b,0x4],[0x4,0x4,0x7,0x7,0x2,0x2,0x4,0x4,0x7,0x7,0x2,0x2,0x4,0x4],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x7],'__SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x28,'_TOTAL_BUBBLES':0x2ee,'_TUTORIAL':['CLOCK']
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[-0x1,-0x1,0x69,0x7,0x2,0x7,[0x6f,0x7],0x7,0x4,0x7,0x69,-0x1,-0x1],[-0x1,-0x1,-0x1,0x7,0x7,0x2,0x2,0x4,0x4,0x7,0x7,-0x1,-0x1,-0x1],[-0x1,-0x1,0x68,0x6b,0x6b,0x6b,[0x6e,0x2],0x6b,0x6b,0x6b,0x68,-0x1,-0x1],[-0x1,-0x1,-0x1,0x2,0x2,0x4,0x4,0x7,0x7,0x2,0x2,-0x1,-0x1,-0x1],[-0x1,-0x1,0x69,0x6b,0x6b,0x6b,[0x6f,0x4],0x6b,0x6b,0x6b,0x69,-0x1,-0x1],[-0x1,-0x1,-0x1,0x4,0x4,0x7,0x7,0x2,0x2,0x4,0x4,-0x1,-0x1,-0x1],[-0x1,-0x1,0x68,0x6b,0x6b,0x6b,[0x6e,0x7],0x6b,0x6b,0x6b,0x68,-0x1,-0x1],[-0x1,-0x1,-0x1,0x7,0x7,0x2,0x2,0x4,0x4,0x7,0x7,-0x1,-0x1,-0x1],[-0x1,-0x1,0x69,0x6b,0x6b,0x6b,[0x6e,0x2],0x6b,0x6b,0x6b,0x69,-0x1,-0x1],[-0x1,-0x1,-0x1,0x2,0x2,0x4,0x4,0x7,0x7,0x2,0x2,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x7],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x32,'_TOTAL_BUBBLES':0x2ee
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[-0x1,0xa,0x7,0x7,0x2,0x2,[0x6f,0x4],0x7,0x7,0x2,0x2,0xa,-0x1],[-0x1,-0x1,0xa,0x7,0xa,0x2,0x4,0x4,0x7,0xa,0x2,0xa,-0x1,-0x1],[-0x1,0xa,0x2,0x2,0x4,0xa,0x7,0xa,0x2,0x4,0x4,0xa,-0x1],[-0x1,-0x1,0xa,0x2,0x4,0x4,0x7,0x7,0x2,0x2,0x4,0xa,-0x1,-0x1],[-0x1,0xa,0x7,[0x6e,0x7],0x2,0x2,[0x6f,0x7],0x4,0x4,[0x6e,0x7],0x7,0xa,-0x1],[-0x1,-0x1,0xa,0x7,0xa,0x2,0xa,0xa,0x4,0xa,0x7,0xa,-0x1,-0x1],[-0x1,0xa,0x2,0x2,0x4,0x4,0xa,0x7,0x7,0x2,0x2,0xa,-0x1],[-0x1,-0x1,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x7],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x32,'_TOTAL_BUBBLES':0x1f4,'_TUTORIAL':['GREY']
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[-0x1,-0x1,0x2,0x2,0x4,0x4,0x68,0x4,0x4,0x2,0x2,-0x1,-0x1],[-0x1,-0x1,0x69,0x2,0x6b,0x4,0x7,0x7,0x4,0x6b,0x2,0x69,-0x1,-0x1],[-0x1,-0x1,0x7,0x7,0x2,0x2,[0x6f,0x4],0x2,0x2,0x7,0x7,-0x1,-0x1],[-0x1,-0x1,0x69,0x7,0x6b,0x2,0x4,0x4,0x2,0x6b,0x7,0x69,-0x1,-0x1],[-0x1,-0x1,0x4,0x4,[0x6e,0x7],0x7,0x2,0x7,[0x6e,0x7],0x4,0x4,-0x1,-0x1],[-0x1,-0x1,0x69,0x4,0x6b,0x7,0x2,0x2,0x7,0x6b,0x4,0x69,-0x1,-0x1],[-0x1,-0x1,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,-0x1,-0x1],[-0x1,-0x1,0x69,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0x69,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x7],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x1e,'_TOTAL_BUBBLES':0x2ee
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[-0x1,0x68,0x7,0x7,0x2,0xa,0x4,0xa,0x7,0x2,0x2,0x68,-0x1],[-0x1,-0x1,0x1e,0x7,0x2,0x2,0x4,0x4,0x7,0x7,0x2,0x1e,-0x1,-0x1],[-0x1,0x69,0x2,0x6b,0x4,0xa,[0x6f,0x7],0xa,0x2,0x6b,0x4,0x69,-0x1],[-0x1,-0x1,0x1e,0x2,0x4,0x4,0x7,0x7,0x2,0x2,0x4,0x1e,-0x1,-0x1],[-0x1,0x68,0x4,0x6b,0x7,0xa,0x2,0xa,0x4,0x6b,0x7,0x68,-0x1],[-0x1,-0x1,0x1e,0x4,[0x6e,0x7],0x7,0x2,0x2,0x4,[0x6e,0x4],0x7,0x1e,-0x1,-0x1],[-0x1,0x69,0xa,0x6b,0xa,0xa,0xa,0xa,0xa,0x6b,0xa,0x69,-0x1],[-0x1,-0x1,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x7,0x9],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x32,'_TOTAL_BUBBLES':0x2ee,'_TUTORIAL':['BLIND']
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[-0x1,-0x1,0x4,0x4,0x4,[0x6f,0x7],0x68,[0x6f,0x4],0x2,0x2,0x2,-0x1,-0x1],[-0x1,-0x1,-0x1,0x69,0x2,0x2,0x7,0x4,0x7,0x7,0x69,-0x1,-0x1,-0x1],[-0x1,-0x1,0x14,0x4,0x7,0x2,0x6b,0x7,0x4,0x2,0x14,-0x1,-0x1],[-0x1,-0x1,0x69,0x68,0x2,0x7,0x2,0x7,0x4,0x7,0x68,0x69,-0x1,-0x1],[-0x1,0x68,0x7,0x7,0x2,0x4,0x6b,0x2,0x7,0x4,0x4,0x68,-0x1],[-0x1,-0x1,0x69,0x14,0x7,0x4,0x4,0x2,0x2,0x4,0x14,0x69,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x7],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x14,'_TOTAL_BUBBLES':0x1c2,'_TUTORIAL':['CURSE']
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[-0x1,-0x1,0x68,0x2,0x6b,[0x6f,0x2],0x6a,[0x6f,0x7],0x6b,0x4,0x68,-0x1,-0x1],[-0x1,0x69,0x2,0x2,0x2,0x6b,0x2,0x7,0x6b,0x4,0x4,0x4,0x69,-0x1],[-0x1,-0x1,0x68,0x6b,0x2,0x4,0x6b,0x2,0x4,0x6b,0x68,-0x1,-0x1],[-0x1,0x69,0x14,0x2,0x68,0x4,0x4,0x2,0x2,0x68,0x7,0x14,0x69,-0x1],[-0x1,-0x1,0x68,0x2,0x2,0x4,[0x6d,0x7],0x2,0x7,0x7,0x68,-0x1,-0x1],[-0x1,0x69,0x14,0x4,0x4,0x6b,[0x6d,0x7],[0x6d,0x7],0x6b,0x2,0x2,0x14,0x69,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x7],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x14,'_TOTAL_BUBBLES':0x1c2,'_TUTORIAL':['SKULL']
}]
},{
'episode':'EPISODE_1','episodeIcon':'media/graphics/games/ui/select-level/episode_1.png','episodeBackground':'media/graphics/games/background/episode_1.png','levels':[{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x7,0x7,0x4,0x2,0x2,0x6,0x7,0x6,0x4,0x4,0x7,0x2,0x2],[0x7,0x4,0x4,[0x6d,0x2],0x6,0x6,0x7,0x7,0x6,0x6,[0x6d,0x4],0x7,0x7,0x2],[0x7,0x7,0x4,0x2,0x2,0x6,[0x6f,0x7],0x6,0x4,0x4,0x7,0x2,0x2],[0x4,0x2,0x2,0x6,0x7,0x7,0x4,0x4,0x2,0x2,0x6,0x4,0x4,0x7],[[0x6e,0x4],0x4,[0x6d,0x2],0x6,0x6,[0x6d,0x7],0x4,[0x6d,0x2],0x6,0x6,[0x6d,0x4],0x7,[0x6e,0x7]],[0x4,0x2,0x2,0x6,0x7,0x7,0x4,0x4,0x2,0x2,0x6,0x4,0x4,0x7],[0x7,0x7,0x4,0x2,0x2,0x6,[0x6d,0x2],0x7,0x4,0x4,0x2,0x6,0x6],[0x7,[0x6e,0x4],0x4,[0x6d,0x2],0x6,0x6,0x2,0x2,0x7,0x7,[0x6d,0x4],0x2,[0x6e,0x2],0x6],[0x7,0x7,0x4,0x2,0x2,0x6,0x2,0x7,0x4,0x4,0x2,0x6,0x6]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x1e,'_TOTAL_BUBBLES':0x384
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x4,0x4,[0x6d,0x7],0x2,0x2,[0x6d,0x6],-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,0x4,[0x6c,0x7],[0x6c,0x7],[0x6f,0x2],[0x6c,0x6],[0x6c,0x6],0x68,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,0x69,0x6,0x6,[0x6d,0x4],0x7,0x7,[0x6d,0x2],-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,0x6,[0x6c,0x4],[0x6c,0x4],0x7,[0x6c,0x2],[0x6c,0x2],0x68,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,0x69,0x2,0x2,[0x6d,0x6],0x4,[0x6e,0x4],[0x6d,0x7],-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,0x2,[0x6c,0x6],[0x6c,0x6],0x4,[0x6c,0x7],[0x6c,0x7],0x68,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,[0x6d,0x7],0x2,0x2,[0x6d,0x6],0x4,[0x6e,0x4],-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,0x69,[0x6c,0x7],[0x6c,0x7],0x2,[0x6c,0x6],[0x6c,0x6],0x4,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,[0x6d,0x2],0x6,[0x6e,0x6],[0x6d,0x4],0x7,0x7,0x68,-0x1,-0x1],[-0x1,-0x1,-0x1,0x69,0x2,[0x6c,0x2],0x6,[0x6c,0x4],[0x6c,0x4],0x7,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x28,'_TOTAL_BUBBLES':0x258
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,[0x6c,0x7],0x2,0x2,[0x6c,0x4],0x6,0x6],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,0x68,[0x6c,0x7],[0x6c,0x7],[0x6d,0x2],[0x6c,0x4],[0x6c,0x4],[0x6d,0x6],-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,[0x6d,0x2],[0x6c,0x6],[0x6c,0x6],[0x6d,0x4],[0x6c,0x7],0x7,0x69,-0x1],[-0x1,-0x1,-0x1,-0x1,0x68,0x2,0x2,[0x6f,0x6],0x4,0x4,0x7,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,[0x6d,0x6],[0x6c,0x4],[0x6c,0x4],[0x6d,0x7],[0x6c,0x2],0x2,0x69,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,0x6,0x6,[0x6e,0x4],0x7,0x7,0x2,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,0x69,0x7,[0x6c,0x7],[0x6d,0x2],[0x6c,0x4],[0x6c,0x4],[0x6d,0x6],-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,0x7,0x2,0x2,[0x6e,0x4],0x6,0x6,0x68,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,0x69,0x6,[0x6c,0x6],[0x6d,0x2],[0x6c,0x7],[0x6c,0x7],[0x6d,0x4],-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,0x6,0x2,0x2,0x7,0x4,0x4,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x32,'_TOTAL_BUBBLES':0x258
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x4,0x4,0x7,0x7,0x2,0x2,0x6,0x6,-0x1,-0x1,-0x1,-0x1,-0x1],[0x68,[0x6c,0x4],[0x6d,0x2],[0x6c,0x7],[0x6d,0x6],[0x6c,0x2],[0x6d,0x7],[0x6c,0x6],[0x6d,0x2],-0x1,-0x1,-0x1,-0x1,-0x1],[0x69,0x2,0x2,0x6,0x6,0x7,0x7,0x2,0x2,0x69,-0x1,-0x1,-0x1],[-0x1,-0x1,0x69,0x7,0x7,0x4,[0x6f,0x4],0x7,0x7,0x4,0x4,-0x1,-0x1,-0x1],[-0x1,-0x1,0x68,[0x6c,0x7],[0x6d,0x2],[0x6c,0x4],[0x6d,0x6],[0x6c,0x7],[0x6d,0x2],[0x6c,0x4],[0x6d,0x6],-0x1,-0x1],[-0x1,-0x1,-0x1,0x69,0x2,0x2,0x6,0x6,[0x6e,0x2],0x2,0x6,0x6,0x69,-0x1],[-0x1,-0x1,-0x1,-0x1,0x69,0x4,[0x6c,0x4],[0x6d,0x7],[0x6c,0x4],[0x6c,0x4],[0x6d,0x2],[0x6c,0x7],0x7],[-0x1,-0x1,-0x1,-0x1,-0x1,0x68,0x4,0x7,0x7,0x4,[0x6e,0x2],0x2,0x7,0x4],[-0x1,-0x1,-0x1,-0x1,-0x1,0x69,[0x6c,0x2],[0x6d,0x2],[0x6c,0x6],[0x6c,0x6],[0x6d,0x4],[0x6c,0x6],0x4],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,0x69,0x2,0x6,0x4,0x4,0x6,0x6]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x32,'_TOTAL_BUBBLES':0x258
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[-0x1,-0x1,-0x1,-0x1,-0x1,0x7,0x7,0x6,0x6,0x2,0x2,0x4,0x4],[-0x1,-0x1,-0x1,-0x1,-0x1,[0x6d,0x4],[0x6c,0x7],[0x6d,0x2],[0x6c,0x6],[0x6d,0x7],[0x6c,0x2],[0x6d,0x6],[0x6c,0x4],-0x1],[-0x1,-0x1,-0x1,0x69,0x4,0x4,0x2,[0x6f,0x2],0x7,0x7,0x6,0x6,0x69],[-0x1,-0x1,-0x1,0x6,0x6,0x2,0x2,0x4,0x4,0x7,0x7,0x69,-0x1,-0x1],[-0x1,-0x1,[0x6d,0x4],[0x6c,0x6],[0x6d,0x7],[0x6c,0x2],[0x6d,0x6],[0x6c,0x4],[0x6d,0x2],[0x6c,0x7],-0x1,-0x1,-0x1],[-0x1,0x69,0x4,0x4,0x7,[0x6e,0x7],0x6,0x6,0x2,0x2,0x69,-0x1,-0x1,-0x1],[0x7,0x7,0x6,0x6,0x2,0x2,0x4,0x4,0x69,-0x1,-0x1,-0x1,-0x1],[0x2,[0x6c,0x7],[0x6d,0x4],[0x6c,0x6],[0x6d,0x7],[0x6c,0x2],[0x6d,0x6],[0x6c,0x4],-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[0x2,0x4,0x4,[0x6e,0x7],0x7,0x6,0x6,0x69,-0x1,-0x1,-0x1,-0x1,-0x1],[0x2,0x6,0x6,0x6,0x4,0x4,0x69,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x32,'_TOTAL_BUBBLES':0x258
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[-0x1,0x7,0x7,0x6,0x6,0x2,0x69,0x4,0x2,0x2,0x4,0x4,-0x1],[-0x1,0x2,0x7,[0x6f,0x4],0x6,0x2,-0x1,-0x1,0x4,0x2,[0x6f,0x6],0x4,0x7,-0x1],[0x2,[0x6d,0x2],[0x6d,0x4],0x4,0x2,0x69,-0x1,0x69,0x4,0x6,[0x6d,0x6],[0x6d,0x7],0x7],[0x6,0x6,[0x6d,0x7],[0x6c,0x7],[0x6c,0x2],-0x1,-0x1,-0x1,-0x1,[0x6c,0x4],[0x6c,0x2],[0x6d,0x2],0x6,0x6],[[0x6d,0x6],0x2,[0x6e,0x7],[0x6c,0x4],0x69,-0x1,-0x1,-0x1,0x69,[0x6c,0x7],[0x6e,0x2],0x4,[0x6d,0x6]],[[0x6d,0x7],[0x6d,0x2],[0x6c,0x2],0x4,0x4,-0x1,-0x1,-0x1,-0x1,0x7,0x7,[0x6c,0x4],[0x6d,0x4],[0x6d,0x2]],[[0x6c,0x7],[0x6c,0x6],[0x6d,0x6],[0x6d,0x7],0x7,0x69,-0x1,0x69,0x2,[0x6d,0x2],[0x6d,0x6],[0x6c,0x6],[0x6c,0x2]],[-0x1,0x7,[0x6e,0x6],[0x6d,0x2],0x7,0x4,-0x1,-0x1,0x7,0x2,[0x6d,0x4],[0x6e,0x6],0x2,-0x1],[-0x1,0x7,0x2,0x2,0x4,0x4,0x69,0x7,0x7,0x4,0x4,0x2,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3],'_SHOOT_LEFT':0x3c,'_TOTAL_BUBBLES':0x258
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x2,0x7,0x7,0x4,0x4,0x6,0x6,0x2,0x2,0x7,0x7,0x4,0x4],[0x2,0x4,[0x6c,0x7],0x6,[0x6c,0x4],0x2,0x6,0x7,0x2,0x4,[0x6c,0x7],0x6,[0x6c,0x4],0x2],[0x4,[0x6c,0x4],[0x6c,0x6],[0x6c,0x6],[0x6c,0x2],0x2,[0x6f,0x7],0x7,0x4,[0x6c,0x4],[0x6c,0x6],[0x6c,0x6],[0x6c,0x2]],[-0x1,-0x1,-0x1,-0x1,0x7,0x7,0x6,0x6,0x2,0x2,-0x1,-0x1,-0x1,-0x1],[0x68,0x68,0x68,0x69,[0x6c,0x7],[0x6d,0x4],[0x6c,0x6],[0x6d,0x7],[0x6c,0x2],0x69,0x68,0x68,0x68],[-0x1,-0x1,-0x1,-0x1,0x7,0x4,[0x6d,0x4],[0x6d,0x7],0x7,0x2,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,0x69,0x6,0x6,[0x6d,0x6],0x4,0x4,0x69,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,0x6,0x2,[0x6d,0x2],[0x6d,0x7],0x7,0x4,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,0x69,[0x6d,0x7],[0x6c,0x2],[0x6d,0x4],[0x6c,0x7],[0x6d,0x2],0x69,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,[0x6e,0x7],0x7,0x4,0x4,0x2,[0x6e,0x2],-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7],'_SHOT_CHANCE_ARR':[-0x2,0x3,-0x2,-0x3],'_SHOOT_LEFT':0x32,'_TOTAL_BUBBLES':0x2ee
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x4,0x4,0x7,0x2,0x2,0x68,0x68,0x68,0x6,0x6,0x7,0x2,0x2],[0x4,[0x6d,0x4],[0x6d,0x7],[0x6d,0x7],[0x6d,0x2],0x2,0x68,0x68,0x6,[0x6d,0x6],[0x6d,0x7],[0x6d,0x7],[0x6d,0x2],0x2],[0x2,[0x6d,0x2],[0x6c,0x6],[0x6c,0x6],[0x6d,0x4],0x4,[0x6f,0x6],0x2,[0x6d,0x2],[0x6c,0x4],[0x6c,0x4],[0x6d,0x7],0x7],[-0x1,0x2,[0x6d,0x4],[0x6c,0x6],[0x6d,0x7],0x4,0x6,0x6,0x2,[0x6d,0x7],[0x6c,0x4],[0x6d,0x6],0x7,-0x1],[-0x1,0x4,[0x6d,0x4],[0x6d,0x7],0x7,0x2,0x6,0x4,0x7,[0x6c,0x7],[0x6c,0x6],0x6,-0x1],[-0x1,0x7,[0x6c,0x7],[0x6c,0x6],0x6,0x2,0x69,0x69,0x4,0x2,[0x6c,0x2],[0x6c,0x4],0x4,-0x1],[0x4,[0x6e,0x7],[0x6c,0x2],0x6,0x2,-0x1,-0x1,-0x1,0x4,0x2,[0x6c,0x6],[0x6e,0x4],0x7],[0x4,0x4,0x2,0x2,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,0x6,0x6,0x7,0x7],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x32,'_TOTAL_BUBBLES':0x2ee
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[-0x1,-0x1,0x68,0x7,0x7,0x7,[0x6c,0x2],0x6,0x6,0x6,0x68,-0x1,-0x1],[-0x1,-0x1,0x68,0x4,[0x6d,0x7],0x6,[0x6c,0x2],[0x6c,0x2],0x4,[0x6d,0x6],0x2,0x68,-0x1,-0x1],[-0x1,0x68,0x4,[0x6c,0x4],[0x6c,0x6],0x6,[0x6f,0x2],0x4,[0x6c,0x4],[0x6c,0x2],0x2,0x68,-0x1],[-0x1,0x68,0x2,0x2,0x7,0x7,0x4,0x6,0x7,0x7,0x4,0x4,0x68,-0x1],[0x68,0x4,[0x6d,0x2],0x6,[0x6d,0x7],0x4,0x69,0x6,[0x6d,0x7],0x2,[0x6d,0x4],0x6,0x68],[0x68,0x4,[0x6c,0x4],[0x6c,0x6],[0x6c,0x6],[0x6c,0x4],-0x1,-0x1,[0x6c,0x6],[0x6c,0x2],[0x6c,0x2],[0x6c,0x6],0x6,0x68],[0x7,0x7,0x2,0x2,0x69,-0x1,-0x1,-0x1,0x69,0x7,0x7,0x2,0x2],[0x6,[0x6d,0x7],0x4,[0x6d,0x2],0x6,-0x1,-0x1,-0x1,-0x1,0x6,[0x6d,0x7],0x4,[0x6d,0x2],0x6],[[0x6c,0x6],[0x6c,0x4],[0x6c,0x4],[0x6c,0x6],0x6,0x69,-0x1,0x69,0x6,[0x6c,0x6],[0x6c,0x4],[0x6c,0x4],[0x6c,0x6]],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x3c,'_TOTAL_BUBBLES':0x258
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x4,0x2,0x2,-0x1,-0x1,-0x1,0x4,0x4,0x6,0x6,0x2,0x2,-0x1],[0x4,[0x6d,0x4],[0x6d,0x2],0x6b,-0x1,-0x1,0x6b,[0x6d,0x4],0x6b,[0x6d,0x6],0x6b,[0x6d,0x2],0x6b,-0x1],[0x7,[0x6d,0x7],0x4,0x4,-0x1,0x6,[0x6d,0x6],[0x6d,0x2],[0x6d,0x2],[0x6d,0x7],[0x6d,0x7],[0x6d,0x4],0x4],[0x69,0x7,0x2,[0x6c,0x4],0x7,0x2,[0x6c,0x6],[0x6f,0x4],0x2,0x69,0x7,0x2,[0x6c,0x4],0x6],[-0x1,0x2,[0x6c,0x2],[0x6c,0x7],[0x6e,0x7],[0x6c,0x2],[0x6c,0x4],0x4,-0x1,-0x1,0x2,[0x6c,0x2],[0x6c,0x6]],[-0x1,0x69,0x6,[0x6c,0x6],0x4,0x4,[0x6c,0x7],0x7,0x69,-0x1,0x69,[0x6e,0x7],[0x6c,0x7],0x6],[-0x1,-0x1,0x6,0x2,[0x6d,0x4],0x6,0x7,-0x1,-0x1,-0x1,0x6,[0x6d,0x7],0x4],[-0x1,-0x1,-0x1,0x2,[0x6d,0x2],[0x6d,0x6],0x6,0x69,-0x1,-0x1,0x6,[0x6d,0x6],[0x6d,0x4],0x4],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7],'_SHOT_CHANCE_ARR':[0x2,0x3],'_SHOOT_LEFT':0x32,'_TOTAL_BUBBLES':0x258
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x4,0x4,0x7,0x7,0x6,0x6,0x2,0x7,0x7,0x4,0x4,0x2,0x2],[0x68,0x4,0x2,[0x6c,0x7],0x4,[0x6c,0x6],[0x6c,0x2],[0x6c,0x2],[0x6c,0x7],0x6,[0x6c,0x4],0x7,0x2,0x68],[0x6,0x2,[0x6c,0x2],[0x6c,0x4],0x4,[0x6c,0x7],[0x6f,0x2],[0x6c,0x4],0x6,[0x6c,0x6],[0x6c,0x7],0x7,0x4],[0x6,0x6,0xa,0xa,0xa,0x7,0x7,0x4,0x4,0xa,0xa,0xa,0x4,0x4],[0xa,0xa,0x4,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0x2,0xa,0xa],[-0x1,0xa,0x4,0x4,[0x6e,0x6],0x2,0x2,0x4,0x4,[0x6e,0x7],0x2,0x2,0xa,-0x1],[-0x1,0xa,0xa,0x6,0x6,0x2,0xa,0x4,0x7,0x7,0xa,0xa,-0x1],[-0x1,-0x1,-0x1,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7],'_SHOT_CHANCE_ARR':[0x2,0x3],'_SHOOT_LEFT':0x32,'_TOTAL_BUBBLES':0x2ee
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x4,0x4,0x2,0x2,0x6,0x6,0x7,0x2,0x2,0x4,0x4,0x6,0x6],[0x68,0x4,0x7,[0x6d,0x2],0x4,[0x6c,0x6],[0x6c,0x7],[0x6c,0x7],[0x6c,0x2],0x6,[0x6d,0x4],0x7,0x6,0x68],[0x69,0x7,[0x6d,0x7],[0x6d,0x4],[0x6e,0x4],0xa,[0x6f,0x4],0xa,[0x6e,0x6],[0x6d,0x6],[0x6d,0x7],0x7,0x69],[0x68,0xa,0xa,0xa,0xa,0xa,0x4,0x4,0xa,0xa,0xa,0xa,0xa,0x68],[0xa,0x2,0x2,0x6,0x6,0xa,0xa,0xa,0x2,0x2,0x7,0x7,0xa],[0x68,0x7,[0x6c,0x2],[0x6e,0x4],[0x6d,0x6],0x2,0x7,0x7,0x6,[0x6d,0x2],[0x6e,0x4],[0x6c,0x7],0x2,0x68],[0x7,[0x6c,0x7],[0x6c,0x4],[0x6d,0x4],[0x6d,0x2],0x2,0x7,0x6,[0x6d,0x6],[0x6d,0x4],[0x6c,0x4],[0x6c,0x2],0x2],[0x68,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0x68],[0xa,-0x1,0xa,-0x1,0xa,-0x1,0xa,-0x1,0xa,-0x1,0xa,-0x1,0xa]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7],'_SHOT_CHANCE_ARR':[0x2,0x3],'_SHOOT_LEFT':0x50,'_TOTAL_BUBBLES':0x384
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x7,0x4,0x4,0x2,0x2,0x6,[0x6f,0x6],0x6,0x4,0x4,0x2,0x2,0x4],[0x7,0x7,[0x6c,0x4],0x6,[0x6c,0x2],0x4,0x6,0x6,0x2,[0x6c,0x4],0x7,[0x6c,0x2],0x4,0x4],[0x7,[0x6c,0x2],[0x6c,0x6],[0x6c,0x6],[0x6c,0x4],0x4,0xa,0x2,[0x6c,0x2],[0x6c,0x7],[0x6c,0x7],[0x6c,0x6],0x4],[0x69,0x2,0x2,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0x6,0x6,0x69],[0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa],[0x69,0x4,[0x6d,0x4],[0x6d,0x7],0x7,0x6,[0x6c,0x6],[0x6c,0x2],0x2,0x6,[0x6d,0x6],[0x6d,0x4],0x4,0x69],[0x7,0x4,[0x6d,0x2],[0x6c,0x7],[0x6e,0x4],0x6,[0x6c,0x7],0x2,[0x6e,0x4],[0x6c,0x6],[0x6d,0x2],0x4,0x4],[0x1e,0x7,0x2,[0x6c,0x2],[0x6c,0x4],0x4,0x7,0x7,0x4,[0x6c,0x4],[0x6c,0x2],0x2,0x4,0x1e],[0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa],[-0x1,0xa,-0x1,0xa,-0x1,0xa,-0x1,-0x1,0xa,-0x1,0xa,-0x1,0xa,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7],'_SHOT_CHANCE_ARR':[0x2,0x3],'_SHOOT_LEFT':0x50,'_TOTAL_BUBBLES':0x384
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x4,0x4,0x7,0x7,0x6,0x6,0x68,0x4,0x4,0x7,0x7,0x2,0x2],[0x68,[0x6c,0x4],0x6,[0x6d,0x7],0x2,0x6,0x2,0x2,0x4,0x6,[0x6d,0x7],0x4,[0x6c,0x2],0x68],[[0x6c,0x7],[0x6c,0x6],[0x6d,0x6],[0x6d,0x2],0x2,0xa,0x68,0xa,0x6,[0x6d,0x6],[0x6d,0x4],[0x6c,0x4],[0x6c,0x6]],[0x7,0x7,0xa,0xa,0xa,0xa,0x6b,0x6b,0xa,0xa,0xa,0xa,0x6,0x6],[0x68,0xa,0xa,-0x1,-0x1,0xa,0x4,0xa,-0x1,-0x1,0xa,0xa,0x68],[0x69,-0x1,0x14,-0x1,-0x1,-0x1,0xa,0xa,-0x1,-0x1,-0x1,0x14,-0x1,0x69],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,0x14,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x1e,'_TOTAL_BUBBLES':0x1f4
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x6,0x6,0x4,0x4,0x2,0x2,0x68,0x6,0x6,0x7,0x7,0x4,0x4],[0x4,0x6,0x7,[0x6d,0x4],0x6,0x2,0x4,0x7,0x6,0x2,[0x6d,0x7],0x6,0x4,0x2],[0x4,0x7,[0x6d,0x7],[0x6d,0x6],[0x6e,0x6],0x4,0x6b,0x7,[0x6e,0x2],[0x6d,0x2],[0x6d,0x6],0x6,0x2],[0xa,0x6b,0xa,0x6b,0xa,0x6b,0xa,0xa,0x6b,0xa,0x6b,0xa,0x6b,0xa],[0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa],[0x4,[0x6c,0x4],[0x6c,0x7],0x7,0x2,[0x6c,0x2],[0x6c,0x6],[0x6c,0x6],[0x6c,0x4],0x4,0x2,[0x6c,0x2],[0x6c,0x7],0x7],[0x4,[0x6c,0x2],0x7,[0x6e,0x4],0x2,[0x6c,0x7],0x6,[0x6c,0x2],0x4,[0x6e,0x7],0x2,[0x6c,0x6],0x7],[0x69,0x2,0x2,0x4,0x4,0x7,0x7,0x2,0x2,0x7,0x7,0x6,0x6,0x69],[-0x1,-0x1,0x6b,-0x1,0x6b,-0x1,0x6b,-0x1,0x6b,-0x1,0x6b,-0x1,-0x1],[-0x1,-0x1,-0x1,0xa,0xa,0x6b,0xa,0xa,0x6b,0xa,0xa,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,0x14,-0x1,-0x1,0x14,-0x1,-0x1,0x14,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3],'_SHOOT_LEFT':0x3c,'_TOTAL_BUBBLES':0x384
}]
},{
'episode':'EPISODE_2','episodeIcon':'media/graphics/games/ui/select-level/episode_2.png','episodeBackground':'media/graphics/games/background/episode_2.png','levels':[{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x7,0x7,0x2,0x2,0x8,0x8,0x2,0x4,0x4,0x2,0x2,0x6,0x6],[0x8,[0x6c,0x8],[0x6c,0x4],0x4,0x7,[0x6c,0x7],0x2,0x2,[0x6c,0x6],0x6,0x8,[0x6c,0x8],[0x6c,0x4],0x4],[0x8,[0x6c,0x7],[0x6c,0x4],0x2,[0x6c,0x7],[0x6c,0x6],[0x6f,0x2],[0x6c,0x8],[0x6c,0x6],0x4,[0x6c,0x8],[0x6c,0x7],0x4],[0x68,0x7,[0x6c,0x7],[0x6c,0x2],0x2,0x6,0x6,0x8,0x8,0x4,[0x6c,0x4],[0x6c,0x7],0x7,0x68],[0x4,0x4,[0x6d,0x6],0x7,0x7,[0x6d,0x8],[0x6e,0x4],[0x6d,0x2],0x7,0x7,[0x6d,0x4],0x6,0x6],[0x4,0x6,0x6,0x7,0x8,0x8,0x4,0x4,0x2,0x2,0x7,0x4,0x4,0x6],[0x7,0x7,[0x6d,0x2],0x6,0x6,[0x6d,0x7],[0x6e,0x8],[0x6d,0x6],0x4,0x4,[0x6d,0x8],0x2,0x2],[0x7,0x2,0x2,0x6,0x7,0x7,0x8,0x8,0x6,0x6,0x4,0x8,0x8,0x2],[0x4,0x4,[0x6d,0x7],0x8,0x8,[0x6d,0x2],[0x6e,0x7],[0x6d,0x4],0x2,0x2,[0x6d,0x6],0x7,0x7],[0x4,0x7,0x7,0x8,0x2,0x2,0x7,0x7,0x4,0x4,0x2,0x6,0x6,0x7]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x3c,'_TOTAL_BUBBLES':0x2ee
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x8,0x8,0x2,0x4,0x4,0x6,0x8,0x8,0x4,0x2,0x2,0x7,0x69],[0x8,0x2,0x2,0x4,0x6,[0x6c,0x6],0x8,0x4,[0x6c,0x4],0x2,0x7,[0x6c,0x7],0x6,0x6],[-0x1,-0x1,0x68,0x8,[0x6c,0x8],[0x6c,0x2],[0x6f,0x2],[0x6c,0x8],[0x6c,0x8],0x4,[0x6c,0x4],[0x6c,0x6],0x2],[-0x1,0x7,0x7,0x8,0x4,[0x6e,0x2],0x7,0x8,[0x6e,0x4],0x4,0x7,0x2,0x2,-0x1],[0x7,0x6,0x4,[0x6c,0x4],0x7,0x7,[0x6c,0x4],0x4,0x7,[0x6c,0x7],0x68,-0x1,-0x1],[0x6,0x6,0x7,[0x6c,0x7],[0x6c,0x8],0x6,[0x6c,0x6],[0x6c,0x2],0x8,[0x6c,0x8],[0x6c,0x6],0x2,0x2,0x7],[0x69,0x7,0x8,0x8,0x6,0x2,0x2,0x8,0x6,0x6,0x2,0x7,0x7],[-0x1,-0x1,0x4,0x4,[0x6e,0x7],0x7,0x6,0x6,[0x6e,0x2],0x2,0x4,0x4,-0x1,-0x1],[-0x1,-0x1,0x8,[0x6c,0x4],[0x6c,0x2],0x7,0x4,[0x6c,0x6],[0x6c,0x8],0x2,[0x6c,0x7],[0x6c,0x4],-0x1],[-0x1,-0x1,-0x1,0x8,[0x6c,0x8],0x2,0x2,0x4,[0x6c,0x4],0x8,0x8,[0x6c,0x7],0x7,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x3c,'_TOTAL_BUBBLES':0x2ee
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x69,0x4,0x2,0x2,0x6,0x7,0x7,0x8,0x4,0x4,0x2,0x6,0x6],[0x8,0x8,0x4,[0x6c,0x4],[0x6c,0x2],[0x6f,0x6],[0x6c,0x6],[0x6c,0x7],0x8,[0x6c,0x8],[0x6c,0x4],0x2,0x2,0x6],[0x7,0x8,0x8,[0x6c,0x8],0x2,0x2,[0x6c,0x4],0x4,0x2,[0x6c,0x2],0x68,-0x1,-0x1],[-0x1,0x7,0x7,0x8,0x8,0x6,0x2,0x7,0x4,0x8,0x2,0x6,0x6,-0x1],[-0x1,-0x1,0x68,[0x6d,0x4],0x4,0x6,[0x6d,0x6],0x7,0x7,[0x6d,0x8],0x8,0x7,0x6],[0x8,0x4,0x4,[0x6c,0x6],[0x6c,0x2],0x2,[0x6c,0x7],[0x6c,0x8],0x8,[0x6c,0x4],[0x6c,0x2],0x2,0x7,0x7],[0x8,0x8,0x4,0x6,0x6,0x2,0x7,0x7,0x8,0x4,0x4,0x2,0x69],[-0x1,-0x1,0x69,0x2,[0x6c,0x2],0x8,0x8,0x2,0x2,0x6,[0x6c,0x6],0x8,0x8,-0x1],[-0x1,-0x1,0x2,[0x6c,0x4],[0x6c,0x8],[0x6e,0x6],0x2,0x7,[0x6e,0x6],[0x6c,0x4],[0x6c,0x8],0x7,-0x1],[-0x1,-0x1,0x4,0x4,[0x6c,0x6],0x6,0x7,0x7,0x4,0x4,[0x6c,0x7],0x7,0x69,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x3c,'_TOTAL_BUBBLES':0x384
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[-0x1,-0x1,-0x1,0x8,0x8,0x4,0x4,0x6,0x6,0x2,0x2,0x7,0x7],[-0x1,-0x1,-0x1,0x8,[0x6d,0x6],[0x6d,0x4],0x2,[0x6c,0x6],[0x6c,0x7],0x2,[0x6d,0x8],[0x6d,0x7],0x4,0x69],[-0x1,0x69,[0x6e,0x6],0x6,[0x6d,0x2],0x2,[0x6f,0x7],[0x6c,0x7],0x8,0x8,[0x6d,0x4],0x4,-0x1],[-0x1,0x8,0x8,0x4,0x4,0x6,0x6,0x2,0x2,0x7,[0x6e,0x7],0x69,-0x1,-0x1],[0x8,[0x6d,0x6],[0x6d,0x4],0x2,[0x6c,0x6],[0x6c,0x7],0x2,[0x6d,0x8],[0x6d,0x7],0x4,-0x1,-0x1,-0x1],[0x6,0x6,[0x6d,0x2],0x2,0x7,[0x6c,0x7],0x8,0x8,[0x6d,0x4],0x4,0x69,-0x1,-0x1,-0x1],[0x4,0x4,[0x6d,0x8],0x8,0x2,[0x6c,0x2],0x6,0x6,[0x6d,0x7],0x7,-0x1,-0x1,-0x1],[0x69,0x6,[0x6d,0x4],[0x6d,0x7],0x8,[0x6c,0x4],[0x6c,0x2],0x8,[0x6d,0x6],[0x6d,0x2],0x7,-0x1,-0x1,-0x1],[-0x1,0x6,0x6,0x7,0x7,0x4,0x4,0x8,0x8,0x2,[0x6e,0x2],0x69,-0x1],[-0x1,-0x1,0x69,[0x6e,0x4],0x4,0x8,0x8,0x2,0x2,0x6,0x6,0x7,0x7,-0x1],[-0x1,-0x1,-0x1,0x6,[0x6c,0x4],[0x6c,0x7],0x8,[0x6d,0x4],[0x6d,0x2],0x8,[0x6c,0x6],[0x6c,0x2],0x7],[-0x1,-0x1,-0x1,0x69,0x6,[0x6c,0x6],0x7,0x7,[0x6d,0x4],0x4,0x8,[0x6c,0x8],0x2,0x2]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x46,'_TOTAL_BUBBLES':0x2ee
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x7,0x7,0x4,0x4,0x6,0x6,0x2,0x2,0x8,0x8,0x69,-0x1,-0x1],[0x69,0x2,[0x6c,0x7],[0x6c,0x8],[0x6d,0x4],[0x6d,0x7],[0x6c,0x6],[0x6c,0x4],[0x6d,0x2],[0x6d,0x6],0x8,-0x1,-0x1,-0x1],[-0x1,[0x6e,0x2],[0x6c,0x2],0x8,[0x6d,0x8],[0x6f,0x7],[0x6c,0x7],0x4,[0x6d,0x4],0x6,0x6,0x69,-0x1],[-0x1,-0x1,0x69,0x7,0x7,[0x6d,0x4],0x4,0x6,[0x6c,0x6],0x2,0x2,[0x6d,0x8],[0x6e,0x8],-0x1],[-0x1,-0x1,-0x1,0x2,[0x6d,0x7],[0x6d,0x8],0x4,[0x6c,0x7],[0x6c,0x6],0x4,[0x6d,0x2],[0x6d,0x6],0x8],[-0x1,-0x1,-0x1,0x69,0x2,0x2,0x8,0x8,0x7,0x7,0x4,0x4,0x6,0x6],[-0x1,-0x1,-0x1,0x7,0x7,0x4,0x4,0x6,0x6,0x2,0x2,0x8,0x8],[-0x1,-0x1,-0x1,0x7,[0x6d,0x6],[0x6d,0x4],0x2,[0x6c,0x6],[0x6c,0x8],0x2,[0x6d,0x7],[0x6d,0x8],0x4,0x69],[-0x1,0x69,0x6,0x6,[0x6d,0x2],0x2,0x8,[0x6c,0x8],0x7,0x7,[0x6d,0x4],[0x6e,0x4],-0x1],[-0x1,[0x6e,0x7],0x7,0x4,0x4,0x6,0x6,0x2,0x2,0x8,0x8,0x69,-0x1,-0x1],[0x7,[0x6c,0x6],[0x6c,0x4],0x2,[0x6d,0x6],[0x6d,0x8],0x2,[0x6c,0x7],[0x6c,0x8],0x4,-0x1,-0x1,-0x1],[0x6,0x6,[0x6c,0x2],0x2,0x8,[0x6d,0x8],0x7,0x7,[0x6c,0x4],0x4,0x69,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x3c,'_TOTAL_BUBBLES':0x2ee
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x4,0x4,0x6,0x6,0x7,0x7,[0x6f,0x2],0x2,0x8,0x8,0x4,0x4,-0x1],[-0x1,0x7,[0x6c,0x4],[0x6c,0x2],0x6,0x8,[0x6d,0x7],[0x6d,0x4],0x2,0x6,[0x6c,0x8],[0x6c,0x7],0x4,-0x1],[-0x1,0x7,[0x6c,0x7],0x2,0x2,0x8,[0x6d,0x8],0x4,0x4,0x6,[0x6c,0x6],0x7,0x7],[-0x1,-0x1,-0x1,0x8,0x8,-0x1,-0x1,0x2,0x6b,-0x1,-0x1,0x8,0x8,-0x1],[-0x1,-0x1,0x8,0x1e,-0x1,-0x1,0x1e,0x4,-0x1,-0x1,0x8,0x1e,-0x1],[-0x1,-0x1,0x6b,0x7,-0x1,-0x1,0x4,0x4,-0x1,-0x1,0x6b,0x6,-0x1,-0x1],[0x4,0x4,[0x6c,0x8],0x8,0x2,0x2,[0x6d,0x7],0x7,0x6,0x6,[0x6c,0x4],0x4,-0x1],[-0x1,0x7,[0x6c,0x4],[0x6c,0x6],[0x6e,0x8],0x4,[0x6d,0x2],[0x6d,0x8],0x7,[0x6e,0x2],[0x6c,0x6],[0x6c,0x7],0x4,-0x1],[-0x1,0x7,[0x6c,0x7],0x6,0x6,0x4,[0x6d,0x4],0x8,0x8,0x2,[0x6c,0x2],0x7,0x7],[-0x1,-0x1,0x6b,0x4,-0x1,-0x1,0x7,0x7,-0x1,-0x1,0x6b,0x8,-0x1,-0x1],[-0x1,-0x1,0x2,0x1e,-0x1,-0x1,0x1e,0x7,-0x1,-0x1,0x7,0x1e,-0x1],[-0x1,-0x1,-0x1,0x2,0x2,-0x1,-0x1,0x6,0x6,-0x1,-0x1,0x7,0x7,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7,0x8,0x9],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x32,'_TOTAL_BUBBLES':0x2ee
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[-0x1,0x4,0x4,0x2,0x2,0x6,[0x6f,0x6],0x7,0x7,0x8,0x8,0x4,0x4],[-0x1,0x4,[0x6c,0x7],[0x6c,0x2],0x8,0x6,[0x6d,0x4],[0x6d,0x7],0x2,0x8,[0x6c,0x6],[0x6c,0x4],0x7,-0x1],[0x7,0x7,[0x6c,0x8],0x8,0x4,0x4,[0x6d,0x2],0x2,0x6,0x6,[0x6c,0x7],0x7,-0x1],[-0x1,0x4,0x4,-0x1,-0x1,0x6b,0x8,-0x1,-0x1,0x2,0x2,-0x1,-0x1,-0x1],[-0x1,0x1e,0x4,-0x1,-0x1,0x2,0x1e,-0x1,-0x1,0x1e,0x2,-0x1,-0x1],[-0x1,-0x1,0x7,0x6b,-0x1,-0x1,0x2,0x2,-0x1,-0x1,0x6,0x6b,-0x1,-0x1],[-0x1,0x4,[0x6c,0x4],0x8,0x8,0x7,[0x6d,0x7],0x6,0x6,0x2,[0x6c,0x2],0x4,0x4],[-0x1,0x4,[0x6c,0x7],[0x6c,0x8],[0x6e,0x6],0x7,[0x6d,0x2],[0x6d,0x6],0x4,[0x6e,0x2],[0x6c,0x8],[0x6c,0x4],0x7,-0x1],[0x7,0x7,[0x6c,0x6],0x6,0x2,0x2,[0x6d,0x4],0x4,0x8,0x8,[0x6c,0x7],0x7,-0x1],[-0x1,0x6b,0x2,-0x1,-0x1,0x7,0x7,-0x1,-0x1,0x6b,0x2,-0x1,-0x1,-0x1],[-0x1,0x8,0x1e,-0x1,-0x1,0x1e,0x7,-0x1,-0x1,0x6,0x1e,-0x1,-0x1],[-0x1,-0x1,0x8,0x8,-0x1,-0x1,0x4,0x4,-0x1,-0x1,0x6,0x6,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7,0x8,0x9],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x3c,'_TOTAL_BUBBLES':0x2ee
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x69,0x4,0x4,0x6,0x6,0x7,0x7,0x2,0x2,0x8,0x8,0x4,0x4],[0x68,0x4,[0x6c,0x7],[0x6c,0x6],[0x6f,0x2],0x7,[0x6c,0x8],[0x6c,0x2],0x4,[0x6f,0x8],[0x6c,0x6],[0x6c,0x4],0x7,0x68],[0x7,0x7,[0x6c,0x2],0x2,0x8,0x8,[0x6c,0x4],0x4,0x6,0x6,[0x6c,0x7],0x7,0x69],[-0x1,0xa,0xa,-0x1,-0x1,0xa,0xa,0xa,-0x1,-0x1,0xa,0xa,-0x1,-0x1],[-0x1,0xa,-0x1,-0x1,-0x1,0xa,0xa,-0x1,-0x1,-0x1,0xa,-0x1,-0x1],[-0x1,0xa,0xa,-0x1,-0x1,0xa,0xa,0xa,-0x1,-0x1,0xa,0xa,-0x1,-0x1],[0x7,0x7,0x2,0x2,0x8,0x8,0x4,0x4,0x6,0x6,0x7,0x7,0x69],[0x68,0x4,[0x6c,0x7],[0x6c,0x6],0x2,[0x6e,0x7],[0x6c,0x8],[0x6c,0x2],[0x6e,0x4],0x8,[0x6c,0x6],[0x6c,0x4],0x7,0x68],[0x69,0x4,[0x6c,0x4],0x6,0x6,0x7,[0x6c,0x7],0x2,0x2,0x8,[0x6c,0x8],0x4,0x4],[-0x1,-0x1,0xa,0xa,-0x1,-0x1,0xa,0xa,0xa,-0x1,-0x1,0xa,0xa,-0x1],[-0x1,-0x1,0xa,-0x1,-0x1,-0x1,0xa,0xa,-0x1,-0x1,-0x1,0xa,-0x1],[-0x1,-0x1,0xa,0xa,-0x1,-0x1,0xa,0xa,0xa,-0x1,-0x1,0xa,0xa,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x64,'_TOTAL_BUBBLES':0x384
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x4,0x4,0x7,0x2,0x2,0x6,[0x6f,0x2],0x6,0x8,0x8,0x7,0x4,0x4],[0x4,0x7,[0x6c,0x7],[0x6c,0x2],0x6,[0x6d,0x6],[0x6d,0x2],[0x6d,0x2],[0x6d,0x6],0x6,[0x6c,0x8],[0x6c,0x7],0x7,0x4],[0x6,0x8,[0x6c,0x8],[0x6e,0x4],0x7,[0x6d,0x7],0x6b,[0x6d,0x4],0x4,[0x6e,0x2],[0x6c,0x6],0x6,0x8],[-0x1,0x6,0x6,0x8,0x4,0x4,0x7,0x4,0x2,0x2,0x6,0x8,0x8,-0x1],[-0x1,0xa,0xa,-0x1,-0x1,0xa,0xa,0xa,-0x1,-0x1,0xa,0xa,-0x1],[0x68,0xa,0xa,0xa,0x68,0xa,0xa,0xa,0xa,0x68,0xa,0xa,0xa,0x68],[-0x1,0xa,0xa,-0x1,-0x1,0xa,0xa,0xa,-0x1,-0x1,0xa,0xa,-0x1],[-0x1,0x4,0x4,0x7,0x2,0x2,0x6,0x8,0x7,0x7,0x4,0x2,0x2,-0x1],[0x4,0x7,[0x6c,0x7],0x2,0x6,[0x6d,0x6],[0x6f,0x4],[0x6d,0x8],0x8,0x7,[0x6c,0x4],0x4,0x2],[0x6,0x2,[0x6c,0x2],[0x6c,0x4],[0x6e,0x7],[0x6d,0x7],[0x6d,0x4],[0x6d,0x4],[0x6d,0x6],[0x6e,0x6],[0x6c,0x2],[0x6c,0x7],0x7,0x8],[0x6,0x6,0x2,0x4,0x4,0x7,0x6b,0x6,0x2,0x2,0x7,0x8,0x8],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x64,'_TOTAL_BUBBLES':0x2ee
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x7,0x7,0x6,0x6,0x4,0x4,0x8,0x8,0x2,0x2,0x7,0x7,-0x1],[-0x1,0x4,0x7,[0x6d,0x8],0x6,[0x6d,0x2],[0x6f,0x4],[0x6d,0x7],0x8,[0x6d,0x6],0x2,[0x6d,0x4],0x7,-0x1],[-0x1,0x4,[0x6c,0x4],[0x6c,0x8],0x8,[0x6c,0x2],0x2,0x7,[0x6c,0x7],[0x6c,0x6],0x6,[0x6c,0x4],0x4],[-0x1,-0x1,0x2,[0x6c,0x2],0x7,[0x6c,0x7],[0x6c,0x6],0x6,0x4,[0x6c,0x4],0x8,[0x6c,0x8],[0x6c,0x2],0x2],[-0x1,0x2,[0x6d,0x6],0x7,[0x6d,0x4],0x6,[0x6d,0x8],0x4,[0x6d,0x2],0x8,[0x6d,0x7],0x2,0x6],[-0x1,0x6,[0x6c,0x6],0x4,[0x6c,0x4],[0x6c,0x8],0x8,0x2,[0x6c,0x2],0x7,[0x6c,0x7],[0x6c,0x6],0x6,-0x1],[0x8,[0x6c,0x8],[0x6c,0x2],0x2,[0x6c,0x7],0x7,[0x6f,0x6],[0x6c,0x6],[0x6c,0x4],0x4,[0x6c,0x8],0x8,-0x1],[-0x1,0x6,0x8,[0x6d,0x4],0x2,[0x6d,0x8],0x7,[0x6d,0x2],0x6,[0x6d,0x7],0x4,[0x6d,0x6],0x8,-0x1],[-0x1,0x6,[0x6c,0x6],[0x6c,0x4],0x4,[0x6c,0x8],0x8,0x2,[0x6c,0x2],[0x6c,0x7],0x7,[0x6c,0x6],0x6],[-0x1,-0x1,0x7,[0x6c,0x7],0x6,[0x6c,0x6],[0x6c,0x4],0x4,0x8,[0x6c,0x8],0x2,[0x6c,0x2],[0x6c,0x7],0x7],[-0x1,0x7,[0x6d,0x4],0x6,[0x6d,0x8],0x4,[0x6d,0x2],0x8,[0x6d,0x7],0x2,[0x6d,0x6],0x7,0x4],[-0x1,0x4,0x4,0x8,0x8,0x2,0x2,0x7,0x7,0x6,0x6,0x4,0x4,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x6e,'_TOTAL_BUBBLES':0x384
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x7,0x7,0x8,0x8,0x6,0x6,0x69,0x2,0x2,0x4,0x4,0x7,0x7],[0x68,0x7,0x4,[0x6c,0x8],[0x6f,0x2],0x6,0xa,0xa,0x2,[0x6f,0x6],[0x6c,0x4],0x8,0x7,0x68],[0xa,0x4,[0x6c,0x4],[0x6c,0x2],0x2,0xa,-0x1,0xa,0x6,[0x6c,0x6],[0x6c,0x8],0x8,0xa],[-0x1,0xa,0xa,0xa,0xa,0xa,-0x1,-0x1,0xa,0xa,0xa,0xa,0xa,-0x1],[0x4,0x4,0x7,0x7,0x8,0x8,0x69,0x6,0x6,0x2,0x2,0x4,0x4],[0x68,0x4,[0x6e,0x2],[0x6c,0x7],0x6,0x8,0xa,0xa,0x6,0x8,[0x6c,0x2],[0x6e,0x7],0x4,0x68],[0xa,0x2,[0x6c,0x2],[0x6c,0x6],0x6,0xa,-0x1,0xa,0x8,[0x6c,0x8],[0x6c,0x7],0x7,0xa],[-0x1,0xa,0xa,0xa,0xa,0xa,-0x1,-0x1,0xa,0xa,0xa,0xa,0xa,-0x1],[0x2,0x2,0x4,0x4,0x7,0x7,0x69,0x8,0x8,0x6,0x6,0x2,0x2],[0x68,0x2,0x6,[0x6c,0x4],[0x6e,0x8],0x7,0xa,0xa,0x8,[0x6e,0x7],[0x6c,0x6],0x4,0x2,0x68],[0xa,0x6,[0x6c,0x6],[0x6c,0x8],0x8,0xa,-0x1,0xa,0x7,[0x6c,0x7],[0x6c,0x4],0x4,0xa],[-0x1,0xa,0xa,0xa,0xa,0xa,-0x1,-0x1,0xa,0xa,0xa,0xa,0xa,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x64,'_TOTAL_BUBBLES':0x384
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[-0x1,0x68,0x7,0x68,0x4,0x68,0x2,0x68,0x6,0x68,0x8,0x68,-0x1],[-0x1,-0x1,0x7,[0x6c,0x7],[0x6c,0x4],[0x6f,0x4],0x2,0x2,[0x6f,0x6],[0x6c,0x6],[0x6c,0x8],0x8,-0x1,-0x1],[-0x1,0x4,0xa,[0x6c,0x2],0xa,0x6,0xa,0x8,0xa,[0x6c,0x7],0xa,0x4,-0x1],[-0x1,0x4,0x4,0x2,[0x6c,0x2],[0x6c,0x6],[0x6d,0x6],[0x6d,0x8],[0x6c,0x8],[0x6c,0x7],0x7,0x4,0x4,-0x1],[-0x1,0x69,0x8,0xa,[0x6c,0x7],0xa,[0x6d,0x4],0xa,[0x6c,0x2],0xa,0x6,0x69,-0x1],[-0x1,-0x1,0x8,[0x6c,0x8],[0x6c,0x7],0x7,0x4,0x4,0x2,[0x6c,0x2],[0x6c,0x6],0x6,-0x1,-0x1],[-0x1,0x2,0xa,[0x6c,0x6],0xa,0x8,0xa,0x7,0xa,[0x6c,0x4],0xa,0x2,-0x1],[-0x1,0x2,0x2,[0x6e,0x6],[0x6c,0x6],[0x6c,0x8],[0x6d,0x8],[0x6d,0x7],[0x6c,0x7],[0x6c,0x4],[0x6e,0x4],0x2,0x2,-0x1],[-0x1,0x69,0x4,0xa,[0x6c,0x2],0xa,[0x6d,0x6],0xa,[0x6c,0x8],0xa,0x7,0x69,-0x1],[-0x1,-0x1,0x4,[0x6c,0x4],[0x6c,0x2],0x2,0x6,0x6,0x8,[0x6c,0x8],[0x6c,0x7],0x7,-0x1,-0x1],[-0x1,0x6,0xa,[0x6c,0x8],0xa,0x7,0xa,0x4,0xa,[0x6c,0x2],0xa,0x6,-0x1],[-0x1,0x6,0x6,0x8,0x8,0x7,0x7,0x4,0x4,0x2,0x2,0x6,0x6,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x50,'_TOTAL_BUBBLES':0x3b6
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0xa,0x4,0x4,0x2,0x2,0x6,0x6,0x8,0x8,0x7,0x7,0xa,-0x1],[-0x1,0xa,[0x6c,0x4],0xa,0x2,0xa,[0x6f,0x6],0xa,0x8,0xa,[0x6c,0x7],0xa,-0x1,-0x1],[-0x1,0xa,[0x6c,0x6],0x6,0x8,[0x6d,0x8],[0x6d,0x7],0x7,0x4,[0x6c,0x4],0xa,-0x1,-0x1],[-0x1,-0x1,0xa,[0x6c,0x6],0xa,[0x6d,0x8],0xa,[0x6d,0x7],0xa,[0x6c,0x4],0xa,-0x1,-0x1,-0x1],[-0x1,-0x1,0xa,[0x6c,0x2],0x2,[0x6d,0x6],[0x6d,0x6],0x8,[0x6c,0x8],0xa,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,0xa,[0x6c,0x2],0xa,[0x6f,0x6],0xa,[0x6c,0x8],0xa,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,0xa,[0x6c,0x7],0x7,0x4,[0x6c,0x4],0xa,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,0xa,[0x6c,0x7],0xa,[0x6c,0x4],0xa,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,0xa,[0x6c,0x2],[0x6c,0x2],0xa,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,0xa,0x2,0xa,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,0xa,0xa,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,0x14,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x46,'_TOTAL_BUBBLES':0x258
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x4,0x4,0x2,0x2,0x6,0x6,0x68,0x8,0x8,0x7,0x7,0x4,0x4],[0x68,[0x6c,0x4],0xa,[0x6f,0x2],0xa,[0x6c,0x6],0xa,0xa,[0x6c,0x8],0xa,[0x6f,0x7],0xa,[0x6c,0x4],0x68],[0xa,[0x6c,0x7],[0x6d,0x7],[0x6d,0x8],[0x6c,0x8],0xa,-0x1,0xa,[0x6c,0x6],[0x6d,0x6],[0x6d,0x2],[0x6c,0x2],0xa],[-0x1,0xa,[0x6c,0x7],0xa,[0x6c,0x8],0xa,-0x1,-0x1,0xa,[0x6c,0x6],0xa,[0x6c,0x2],0xa,-0x1],[-0x1,0xa,[0x6c,0x4],[0x6c,0x4],0xa,-0x1,-0x1,-0x1,0xa,[0x6c,0x8],[0x6c,0x8],0xa,-0x1],[-0x1,-0x1,0xa,0x6b,0xa,-0x1,-0x1,-0x1,-0x1,0xa,0x6b,0xa,-0x1,-0x1],[-0x1,-0x1,0xa,0xa,-0x1,-0x1,-0x1,-0x1,-0x1,0xa,0xa,-0x1,-0x1],[-0x1,-0x1,-0x1,0x14,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,0x14,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x32,'_TOTAL_BUBBLES':0x1c2
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x7,[0x6c,0x2],[0x6c,0x2],[0x6c,0x6],[0x6c,0x6],0x8,[0x6f,0x8],0x8,[0x6c,0x7],[0x6c,0x7],[0x6c,0x4],[0x6c,0x4],0x2],[0x7,[0x6c,0x6],[0x6c,0x6],[0x6c,0x8],[0x6c,0x8],[0x6c,0x7],[0x6c,0x7],[0x6c,0x4],[0x6c,0x4],[0x6c,0x8],[0x6c,0x8],[0x6c,0x6],[0x6c,0x6],0x2],[0xa,[0x6d,0x7],[0x6d,0x2],0xa,0xa,[0x6d,0x2],[0x6d,0x6],[0x6d,0x7],0xa,0xa,[0x6d,0x2],[0x6d,0x4],0xa],[-0x1,0xa,[0x6d,0x6],0xa,-0x1,0xa,[0x6d,0x8],[0x6d,0x4],0xa,-0x1,0xa,[0x6d,0x7],0xa,-0x1],[-0x1,0xa,0xa,-0x1,-0x1,0xa,[0x6d,0xa],0xa,-0x1,-0x1,0xa,0xa,-0x1],[-0x1,-0x1,0x14,-0x1,-0x1,-0x1,0xa,0xa,-0x1,-0x1,-0x1,0x14,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,0x14,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x32,'_TOTAL_BUBBLES':0x1c2
}]
},{
'episode':'EPISODE_3','episodeIcon':'media/graphics/games/ui/select-level/episode_3.png','episodeBackground':'media/graphics/games/background/episode_3.png','levels':[{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x7,0x7,0x6,0x6,0x7,0x7,0x69,0x6,0x6,0x7,0x7,0x6,0x6],[0x7,0x2,0x6,[0x6d,0x8],0x7,0x2,-0x1,-0x1,0x8,0x6,[0x6d,0x2],0x7,0x8,0x6],[0x2,0x4,[0x6e,0x8],0x3,0x2,0x4,0x69,0x3,0x8,0x4,[0x6e,0x2],0x3,0x8],[[0x6e,0x4],0x4,0x3,0x3,0x4,0x4,-0x1,-0x1,0x3,0x3,0x4,0x4,0x3,0x3],[0x8,0x8,0x2,0x2,0x8,0x8,0x69,0x2,0x2,0x8,0x8,0x2,0x2],[0x8,0x3,0x2,[0x6d,0x4],0x8,0x3,-0x1,-0x1,0x4,0x2,[0x6d,0x3],0x8,0x4,0x2],[0x3,0x6,[0x6e,0x4],0x7,0x3,0x6,0x69,0x7,0x4,0x6,[0x6e,0x3],0x7,0x4],[0x6,0x6,0x7,0x7,0x6,0x6,-0x1,-0x1,0x7,0x7,0x6,0x6,0x7,0x7],[0x4,0x4,0x3,0x3,0x4,0x4,0x69,0x3,0x3,0x4,0x4,0x3,0x3],[0x4,0x7,0x3,[0x6d,0x8],0x4,0x7,-0x1,-0x1,0x8,0x3,[0x6d,0x7],0x4,0x8,0x3],[0x7,0x2,[0x6e,0x8],0x6,0x7,0x2,0x69,0x6,0x8,0x2,[0x6e,0x7],0x6,0x8],[0x2,0x2,0x6,0x6,0x2,0x2,-0x1,-0x1,0x6,0x6,0x2,0x2,0x6,0x6],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x3,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x46,'_TOTAL_BUBBLES':0x258
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[-0x1,-0x1,0x7,0x7,0x6,0x6,0x2,0x2,0x8,0x8,-0x1,-0x1,-0x1],[-0x1,-0x1,0x7,[0x6f,0x2],0x6,[0x6c,0x8],0x2,[0x6c,0x4],0x8,[0x6f,0x3],-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,0x2,0x4,[0x6c,0x8],0x3,[0x6c,0x4],0x7,0x3,0x6,-0x1,-0x1,-0x1],[-0x1,-0x1,0x4,0x4,0x3,0x3,0x7,0x7,0x6,0x6,0x6a,-0x1,-0x1,-0x1],[-0x1,-0x1,0x69,0x8,0x8,0x2,0x2,0x3,0x3,0x4,0x4,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,[0x6e,0x3],0x8,[0x6d,0x4],0x2,[0x6d,0x8],0x3,[0x6e,0x2],0x4,-0x1,-0x1],[-0x1,-0x1,-0x1,0x6,0x3,0x7,[0x6d,0x4],0x6,[0x6d,0x8],0x7,0x2,-0x1,-0x1],[-0x1,-0x1,-0x1,0x6a,0x6,0x6,0x7,0x7,0x6,0x6,0x7,0x7,-0x1,-0x1],[-0x1,-0x1,0x2,0x2,0x8,0x8,0x4,0x4,0x3,0x3,0x69,-0x1,-0x1],[-0x1,-0x1,0x2,[0x6e,0x4],0x8,[0x6c,0x3],0x4,[0x6c,0x2],0x3,[0x6e,0x8],-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,0x4,0x7,[0x6c,0x3],0x6,[0x6c,0x2],0x7,0x8,0x6,-0x1,-0x1,-0x1],[-0x1,-0x1,0x7,0x7,0x6,0x6,0x7,0x7,0x6,0x6,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x3,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x32,'_TOTAL_BUBBLES':0x2ee
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x68,0x68,0x7,0x7,0x2,0x2,0x68,0x4,0x4,0x2,0x2,0x68,0x68],[-0x1,0x68,0x7,0x8,[0x6d,0x8],0x3,[0x6f,0x2],[0x6f,0x4],0x7,[0x6d,0x3],0x3,0x2,0x68,-0x1],[-0x1,[0x6e,0x6],0x8,[0x6d,0x3],0x3,0x4,0x69,0x6,0x7,[0x6d,0x7],0x3,[0x6e,0x8],-0x1],[-0x1,-0x1,0x6,0x6,0x4,0x4,-0x1,-0x1,0x6,0x6,0x8,0x8,-0x1,-0x1],[-0x1,-0x1,0x3,0x3,[0x6c,0x8],[0x6c,0x8],-0x1,[0x6c,0x2],[0x6c,0x2],0x7,0x7,-0x1,-0x1],[-0x1,-0x1,0x3,0x2,[0x6d,0x2],0x4,[0x6c,0x8],[0x6c,0x2],0x6,[0x6d,0x8],0x8,0x7,-0x1,-0x1],[-0x1,[0x6e,0x7],0x2,[0x6d,0x4],0x4,0x6,0x69,0x4,0x6,[0x6d,0x6],0x8,[0x6e,0x3],-0x1],[-0x1,-0x1,0x7,0x7,0x6,0x6,-0x1,-0x1,0x4,0x4,0x3,0x3,-0x1,-0x1],[-0x1,-0x1,0x8,0x8,[0x6c,0x3],[0x6c,0x3],-0x1,[0x6c,0x7],[0x6c,0x7],0x2,0x2,-0x1,-0x1],[-0x1,-0x1,0x8,0x7,[0x6d,0x7],0x6,[0x6c,0x3],[0x6c,0x7],0x4,[0x6d,0x3],0x3,0x2,-0x1,-0x1],[-0x1,[0x6e,0x2],0x7,[0x6d,0x6],0x6,0x4,0x69,0x6,0x4,[0x6d,0x4],0x3,[0x6e,0x8],-0x1],[-0x1,-0x1,0x2,0x2,0x4,0x4,-0x1,-0x1,0x6,0x6,0x8,0x8,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x3,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x3c,'_TOTAL_BUBBLES':0x258
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x68,0x7,-0x1,-0x1,0x8,0x68,0x68,0x68,0x3,-0x1,-0x1,0x6,0x68],[0x68,0x7,0x2,0x6b,0x8,0x3,-0x1,-0x1,0x8,0x3,0x6b,0x4,0x6,0x68],[0x7,0x2,0x4,0x8,0x3,0x7,0x6b,0x6,0x8,0x3,0x2,0x4,0x6],[-0x1,0x2,0x4,0x6,0x3,0x7,0x2,0x4,0x6,0x8,0x7,0x2,0x4,-0x1],[-0x1,0x4,0x6,0x69,0x7,0x2,0x69,0x4,0x6,0x69,0x7,0x2,-0x1],[-0x1,-0x1,[0x6c,0x6],-0x1,-0x1,[0x6c,0x2],-0x1,-0x1,[0x6c,0x4],-0x1,-0x1,[0x6c,0x7],-0x1,-0x1],[-0x1,[0x6c,0x4],-0x1,-0x1,[0x6c,0x8],-0x1,-0x1,-0x1,[0x6c,0x3],-0x1,-0x1,[0x6c,0x6],-0x1],[-0x1,0x4,0x2,0x6b,0x8,[0x6e,0x3],-0x1,-0x1,[0x6e,0x8],0x3,0x6b,0x7,0x6,-0x1],[0x4,0x2,0x7,0x8,0x3,0x4,0x6b,0x6,0x8,0x3,0x2,0x7,0x6],[-0x1,0x2,0x7,0x6,0x3,0x4,0x2,0x7,0x6,0x8,0x4,0x2,0x7,-0x1],[-0x1,0x7,0x6,0x69,0x4,0x2,0x69,0x7,0x6,0x69,0x4,0x2,-0x1],[-0x1,-0x1,0x6,-0x1,-0x1,0x2,-0x1,-0x1,0x7,-0x1,-0x1,0x4,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x3,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x32,'_TOTAL_BUBBLES':0x258
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x68,0x7,-0x1,-0x1,-0x1,0x68,0x68,0x68,-0x1,-0x1,-0x1,0x7,0x68],[0x68,0x7,0x2,-0x1,-0x1,-0x1,0x68,0x68,-0x1,-0x1,-0x1,0x2,0x7,0x68],[0x7,[0x6f,0x2],[0x6c,0x4],-0x1,-0x1,0x4,0x6,0x3,-0x1,-0x1,[0x6c,0x4],[0x6f,0x2],0x7],[-0x1,0x2,[0x6c,0x4],[0x6c,0x6],-0x1,0x4,0x6,0x8,0x2,-0x1,[0x6c,0x6],[0x6c,0x4],0x2,-0x1],[-0x1,0x4,[0x6c,0x6],[0x6c,0x8],0x4,0x6,0x6b,0x8,0x2,[0x6c,0x8],[0x6c,0x6],0x4,-0x1],[-0x1,-0x1,0x6,[0x6c,0x8],0x3,0x7,[0x6d,0x6],[0x6d,0x8],0x7,0x3,[0x6c,0x8],0x6,-0x1,-0x1],[-0x1,-0x1,0x8,0x3,0x7,[0x6c,0x4],0x8,[0x6c,0x2],0x7,0x3,0x8,-0x1,-0x1],[-0x1,-0x1,-0x1,[0x6e,0x3],0x7,0x6,[0x6c,0x4],[0x6c,0x2],0x3,0x7,[0x6e,0x3],-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,0x4,[0x6d,0x8],0x6,0x6b,0x3,[0x6d,0x4],0x8,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,0x4,0x8,0x6,0x3,0x4,0x8,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,0x4,0x8,0x6b,0x4,0x8,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x3,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x32,'_TOTAL_BUBBLES':0x258
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x7,0x68,0x4,0x68,0x8,0x7,0x68,0x6,0x8,0x68,0x4,0x68,0x7],[0x7,0x2,[0x6c,0x4],0x6,0x8,0x3,0x7,0x6,0x3,0x8,0x6,[0x6c,0x4],0x2,0x7],[0x7,[0x6c,0x2],[0x6c,0x4],[0x6c,0x6],0x8,0x3,0x69,0x3,0x8,[0x6c,0x6],[0x6c,0x4],[0x6c,0x2],0x7],[0x3,[0x6c,0x2],[0x6c,0x8],[0x6c,0x6],0x2,0x3,[0x6c,0x8],[0x6c,0x2],0x3,0x2,[0x6c,0x6],[0x6c,0x8],0x2,0x3],[0x3,[0x6c,0x8],0x7,0x2,0x4,[0x6c,0x8],[0x6f,0x7],[0x6c,0x2],0x4,0x2,0x7,[0x6c,0x8],0x3],[0x3,0x7,[0x6c,0x8],[0x6c,0x7],0x2,0x4,0x8,0x2,0x4,0x2,[0x6c,0x7],[0x6c,0x8],0x2,0x3],[0x7,[0x6c,0x2],[0x6c,0x7],0x6,0x4,-0x1,0x6a,-0x1,0x4,0x6,[0x6c,0x7],[0x6c,0x4],0x2],[-0x1,0x7,[0x6c,0x2],0x3,0x6,0x6,-0x1,-0x1,0x6,0x6,0x8,[0x6c,0x4],0x2,-0x1],[0x1e,0x2,-0x1,0x3,0x3,0x1e,-0x1,0x1e,0x8,0x8,-0x1,0x4,0x1e],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x3,0x4,0x6,0x7,0x8,0x9],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x32,'_TOTAL_BUBBLES':0x258
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x68,0x68,0x68,0x7,0x2,0x4,0x68,0x6,0x8,0x3,0x68,0x68,0x68],[-0x1,-0x1,0x68,0x7,[0x6c,0x2],0x4,[0x6f,0x3],[0x6f,0x7],0x6,[0x6c,0x8],0x3,0x68,-0x1,-0x1],[-0x1,-0x1,0x7,[0x6c,0x2],0x4,0x3,-0x1,0x7,0x6,[0x6c,0x8],0x3,-0x1,-0x1],[-0x1,-0x1,-0x1,[0x6d,0x6],0x8,0x3,0x7,0x2,0x4,0x3,[0x6d,0x7],-0x1,-0x1,-0x1],[-0x1,-0x1,0x6,[0x6c,0x8],[0x6c,0x3],0x7,0x1e,0x2,[0x6c,0x4],[0x6c,0x3],0x7,-0x1,-0x1],[-0x1,-0x1,[0x6e,0x6],[0x6c,0x8],[0x6c,0x3],0x7,-0x1,-0x1,0x2,[0x6c,0x4],[0x6c,0x3],[0x6e,0x7],-0x1,-0x1],[-0x1,-0x1,[0x6d,0x3],0x7,0x2,0x4,-0x1,0x7,0x3,0x8,[0x6d,0x6],-0x1,-0x1],[-0x1,-0x1,0x3,[0x6c,0x7],[0x6c,0x2],0x4,0x7,0x2,0x7,[0x6c,0x3],[0x6c,0x8],0x6,-0x1,-0x1],[-0x1,[0x6e,0x3],[0x6c,0x7],[0x6c,0x2],0x4,0x7,0x1e,0x2,0x7,[0x6c,0x3],[0x6c,0x8],[0x6e,0x6],-0x1],[-0x1,-0x1,[0x6d,0x8],0x6,0x7,0x2,0x6b,0x6b,0x3,0x6,0x2,[0x6d,0x4],-0x1,-0x1],[-0x1,0x8,[0x6c,0x6],[0x6c,0x7],0x2,0x8,-0x1,0x8,0x3,[0x6c,0x6],[0x6c,0x2],0x4,-0x1],[-0x1,0x8,[0x6c,0x6],[0x6c,0x7],0x2,0x1e,0x8,0x8,0x1e,0x3,[0x6c,0x6],[0x6c,0x2],0x4,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x3,0x4,0x6,0x7,0x8,0x9],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x32,'_TOTAL_BUBBLES':0x258
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[-0x1,0x4,0x2,0x7,0x2,0x4,0x68,0x68,0x3,0x8,0x6,0x8,0x3],[-0x1,-0x1,[0x6c,0x4],0x2,[0x6c,0x7],[0x6f,0x2],[0x6c,0x4],0x68,[0x6c,0x3],[0x6f,0x8],[0x6c,0x6],0x8,[0x6c,0x3],-0x1],[-0x1,-0x1,[0x6c,0x4],0x2,[0x6c,0x7],0x2,[0x6c,0x4],[0x6c,0x3],0x8,[0x6c,0x6],0x8,[0x6c,0x3],-0x1],[-0x1,-0x1,-0x1,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,-0x1,-0x1],[-0x1,-0x1,0xa,-0x1,0xa,-0x1,0xa,0xa,-0x1,0xa,-0x1,0xa,-0x1],[-0x1,-0x1,0x4,0x2,0x7,0x2,0x4,0x69,0x3,0x8,0x6,0x8,0x3,-0x1],[-0x1,[0x6c,0x4],[0x6e,0x2],[0x6c,0x7],0x2,[0x6c,0x4],0xa,0xa,[0x6c,0x3],0x8,[0x6c,0x6],[0x6e,0x8],[0x6c,0x3]],[-0x1,[0x6c,0x4],0x2,[0x6c,0x7],0x2,[0x6c,0x4],0xa,-0x1,0xa,[0x6c,0x3],0x8,[0x6c,0x6],0x8,[0x6c,0x3]],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x3,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x3c,'_TOTAL_BUBBLES':0x258
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[-0x1,-0x1,-0x1,0x3,0x3,0x2,0x2,0x6,0x6,0x3,0x3,-0x1,-0x1],[-0x1,-0x1,-0x1,0x3,[0x6d,0x7],[0x6d,0x2],0x4,0xa,0x8,[0x6d,0x6],[0x6d,0x7],0x3,-0x1,-0x1],[-0x1,-0x1,[0x6c,0x7],0x7,0x4,[0x6f,0x4],0xa,0xa,[0x6f,0x8],0x8,0x7,[0x6c,0x7],-0x1],[-0x1,-0x1,[0x6c,0x2],0x2,0x8,0x8,0xa,-0x1,0xa,0x6,0x6,0x8,[0x6c,0x8],-0x1],[-0x1,0x2,[0x6d,0x4],[0x6d,0x8],0x3,0xa,-0x1,-0x1,0xa,0x7,[0x6d,0x6],[0x6d,0x2],0x8],[-0x1,[0x6c,0x4],0x4,0x3,0x3,0xa,-0x1,-0x1,-0x1,0xa,0x7,0x7,0x2,[0x6c,0x2]],[[0x6c,0x6],0x6,0x7,0x7,0xa,-0x1,-0x1,-0x1,-0x1,0xa,0x4,0x4,0x8],[-0x1,0x8,[0x6d,0x6],[0x6d,0x2],0x7,0xa,-0x1,-0x1,-0x1,0xa,0x4,[0x6d,0x3],[0x6d,0x8],0x2],[-0x1,0x8,0x8,0x2,0x2,0xa,-0x1,-0x1,0xa,0x3,0x3,0x2,0x2],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x3,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x41,'_TOTAL_BUBBLES':0x2d
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[-0x1,0x7,0x68,0x68,0x6,-0x1,0x6a,-0x1,0x4,0x68,0x68,0x3,-0x1],[-0x1,[0x6c,0x7],0x2,0x68,0x6,0x8,-0x1,-0x1,0x2,0x4,0x68,0x8,[0x6c,0x3],-0x1],[[0x6c,0x7],[0x6c,0x2],0x4,[0x6f,0x6],[0x6c,0x8],0x3,0x6b,0x7,[0x6c,0x2],[0x6f,0x4],0x6,[0x6c,0x8],[0x6c,0x3]],[-0x1,[0x6c,0x2],0x4,0x6b,[0x6c,0x8],[0x6c,0x3],0x2,0x8,[0x6c,0x7],[0x6c,0x2],0x6b,0x6,[0x6c,0x8],-0x1],[-0x1,0x4,0x7,0x4,[0x6c,0x3],0x2,-0x1,0x8,[0x6c,0x7],0x6,0x7,0x6,-0x1],[-0x1,0x8,0x7,-0x1,0x4,0x2,0x7,0x3,0x8,0x6,-0x1,0x7,0x2,-0x1],[0x8,0x7,-0x1,-0x1,0x4,0x7,0x69,0x3,0x6,-0x1,-0x1,0x7,0x2],[0x14,-0x1,-0x1,-0x1,-0x1,-0x1,0x14,0x14,-0x1,-0x1,-0x1,-0x1,-0x1,0x14]],'_NORMAL_BUBBLES':[0x2,0x3,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x28,'_TOTAL_BUBBLES':0x258
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x68,0x7,0x2,0x4,0x3,0x8,0x6,0x7,0x2,0x4,0x3,0x8,0x6],[0x68,0x7,[0x6c,0x2],0x4,[0x6c,0x3],0x8,[0x6c,0x6],[0x6f,0x7],[0x6c,0x2],0x4,[0x6c,0x3],0x8,[0x6c,0x6],0x68],[0x7,[0x6c,0x2],0x4,[0x6c,0x3],0x8,[0x6c,0x6],0x7,[0x6c,0x2],0x4,[0x6c,0x3],0x8,[0x6c,0x6],0x68],[0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0x68,0x6a],[0x6,[0x6d,0x8],0x3,[0x6d,0x4],0x2,[0x6d,0x7],0x3,[0x6d,0x8],0x6,[0x6d,0x7],0x2,[0x6d,0x4],0x68],[0x68,[0x6c,0x6],0x8,[0x6c,0x3],0x4,[0x6c,0x2],[0x6f,0x7],[0x6c,0x3],0x8,[0x6c,0x6],0x7,[0x6c,0x2],0x4,0x68],[0x68,[0x6c,0x6],0x8,[0x6c,0x3],0x4,[0x6c,0x2],0x7,[0x6c,0x3],0x8,[0x6c,0x6],0x7,[0x6c,0x2],0x4],[0x6a,0x68,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa],[0x68,[0x6d,0x7],0x2,[0x6d,0x4],0x3,[0x6d,0x8],0x6,[0x6d,0x4],0x2,[0x6d,0x7],0x6,[0x6d,0x8],0x3],[0x68,0x7,[0x6c,0x2],0x4,[0x6c,0x3],0x8,[0x6c,0x6],0x4,[0x6c,0x2],0x7,[0x6c,0x6],0x8,[0x6c,0x3],0x68],[0x7,[0x6c,0x2],0x4,[0x6c,0x3],0x8,[0x6c,0x6],0x4,[0x6c,0x2],0x7,[0x6c,0x6],0x8,[0x6c,0x3],0x68],[0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0xa,0x68,0x6a]],'_NORMAL_BUBBLES':[0x2,0x3,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x64,'_TOTAL_BUBBLES':0x44c
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0xa,0x6,0xa,0x8,0xa,0x3,0xa,0xa,0xa,0x4,0xa,0x2,0xa],[0xa,-0x1,[0x6c,0x6],-0x1,[0x6c,0x8],-0x1,0x3,0xa,-0x1,0x4,-0x1,[0x6c,0x2],-0x1,0xa],[0xa,[0x6c,0x8],[0x6c,0x6],[0x6c,0x3],[0x6c,0x8],0xa,[0x6f,0x3],0x8,0x4,0x3,[0x6c,0x2],[0x6c,0x7],0xa],[0xa,-0x1,[0x6c,0x8],-0x1,[0x6c,0x3],-0x1,0xa,0x8,-0x1,0x3,-0x1,[0x6c,0x7],-0x1,0xa],[0xa,[0x6c,0x6],[0x6c,0x8],[0x6c,0x7],[0x6c,0x3],0x2,[0x6f,0x8],0xa,0x3,0x4,[0x6c,0x7],[0x6c,0x6],0xa],[0xa,-0x1,[0x6c,0x6],-0x1,[0x6c,0x7],-0x1,0x2,0xa,-0x1,[0x6c,0x4],-0x1,[0x6c,0x6],-0x1,0xa],[0xa,[0x6c,0x4],[0x6c,0x6],[0x6c,0x2],[0x6c,0x7],0xa,[0x6d,0x2],0x7,[0x6c,0x4],[0x6c,0x3],[0x6c,0x6],[0x6c,0x8],0xa],[0xa,-0x1,[0x6c,0x4],-0x1,[0x6c,0x2],-0x1,0xa,0x7,-0x1,[0x6c,0x3],-0x1,[0x6c,0x8],-0x1,0xa],[0xa,0xa,0x4,0xa,0x2,0xa,[0x6d,0x7],0xa,0x3,0xa,0x8,0xa,0xa],[0xa,-0x1,0xa,-0x1,0xa,-0x1,0xa,0xa,-0x1,0xa,-0x1,0xa,-0x1,0xa]],'_NORMAL_BUBBLES':[0x2,0x3,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x64,'_TOTAL_BUBBLES':0x2ee
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x7,0x2,-0x1,-0x1,0x4,0x6,-0x1,0x8,0x3,-0x1,-0x1,0x2,0x7],[-0x1,0x7,[0x6c,0x2],-0x1,[0x6c,0x4],0x6,0xa,0xa,0x8,[0x6c,0x3],-0x1,[0x6c,0x2],0x7,-0x1],[-0x1,0x7,[0x6c,0x2],[0x6c,0x4],0x6,-0x1,0xa,-0x1,0x8,[0x6c,0x3],[0x6c,0x2],0x7,-0x1],[-0x1,-0x1,0xa,0xa,0xa,-0x1,[0x6f,0x6],[0x6f,0x7],-0x1,0xa,0xa,0xa,-0x1,-0x1],[-0x1,0x8,0x3,0x7,0x2,-0x1,0x6a,-0x1,0x4,0x6,0x8,0x3,-0x1],[-0x1,0x8,[0x6c,0x3],-0x1,[0x6c,0x7],0x2,0xa,0xa,0x4,[0x6c,0x6],-0x1,[0x6c,0x8],0x3,-0x1],[0x8,[0x6c,0x3],-0x1,-0x1,[0x6c,0x7],0x2,-0x1,0x4,[0x6c,0x6],-0x1,-0x1,[0x6c,0x8],0x3],[0x6,[0x6d,0x7],-0x1,-0x1,[0x6d,0x4],0x3,-0x1,-0x1,0x3,[0x6d,0x8],-0x1,-0x1,[0x6d,0x7],0x6],[0x6,[0x6c,0x7],-0x1,[0x6c,0x4],0x3,0xa,-0x1,0xa,0x3,[0x6c,0x8],-0x1,[0x6c,0x7],0x6],[-0x1,0x6,[0x6c,0x7],[0x6c,0x4],0x3,-0x1,0xa,0xa,-0x1,0x3,[0x6c,0x8],[0x6c,0x7],0x6,-0x1],[-0x1,0xa,0xa,0xa,-0x1,-0x1,0x6a,-0x1,-0x1,0xa,0xa,0xa,-0x1],[-0x1,0x8,0x2,0x7,0x6,-0x1,0xa,0xa,-0x1,0x4,0x3,0x8,0x2,-0x1],[0x8,[0x6c,0x2],-0x1,[0x6c,0x7],0x6,0xa,-0x1,0xa,0x4,[0x6c,0x3],-0x1,[0x6c,0x8],0x2],[0x8,[0x6c,0x2],-0x1,-0x1,[0x6c,0x7],0x6,-0x1,-0x1,0x4,[0x6c,0x3],-0x1,-0x1,[0x6c,0x8],0x2],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x3,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x3c,'_TOTAL_BUBBLES':0x2ee
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[-0x1,0x6,0x6,0x8,0x3,0x7,0x2,0xa,0x14,0x69,-0x1,-0x1,-0x1],[-0x1,0xa,[0x6f,0x6],0x8,0x3,[0x6f,0x7],0x2,[0x6c,0x4],0xa,-0x1,-0x1,-0x1,-0x1,-0x1],[0x14,0xa,0x8,0x3,0x7,0x2,[0x6d,0x4],[0x6c,0x4],-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,[0x6c,0x3],[0x6d,0x3],0x8,0x6,0x7,0x2,0xa,0x14,0x69,-0x1,-0x1],[-0x1,-0x1,0xa,[0x6c,0x3],0x8,0x6,0x7,0x2,[0x6c,0x4],0xa,-0x1,-0x1,-0x1],[-0x1,0x69,0x14,0xa,0x8,0x6,0x7,0x2,[0x6d,0x4],[0x6c,0x4],-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,[0x6c,0x2],[0x6d,0x2],0x4,0x7,0x8,0x3,0xa,0x14,0x69],[-0x1,-0x1,-0x1,-0x1,0xa,[0x6c,0x2],0x4,0x7,0x8,0x3,[0x6c,0x6],0xa,-0x1,-0x1],[-0x1,-0x1,0x69,0x14,0xa,0x4,0x7,0x8,0x3,[0x6d,0x6],[0x6c,0x6],-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,[0x6c,0x3],[0x6d,0x3],0x6,0x8,0x4,0x7,0xa,0x14],[-0x1,-0x1,-0x1,-0x1,-0x1,0xa,[0x6c,0x3],0x6,0x8,0x4,0x7,0x2,0xa],[-0x1,-0x1,-0x1,-0x1,0x69,0x14,0xa,0x6,0x8,0x4,0x7,0x2,0x2,-0x1]],'_NORMAL_BUBBLES':[0x2,0x3,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x32,'_TOTAL_BUBBLES':0x2ee
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x6,0x8,-0x1,-0x1,0x3,0x7,-0x1,0x4,0x2,-0x1,-0x1,0x7,0x6],[-0x1,0x6,[0x6c,0x8],-0x1,[0x6c,0x3],0x7,-0x1,-0x1,0x4,[0x6c,0x2],-0x1,[0x6c,0x7],0x6,-0x1],[-0x1,0x6,[0x6c,0x8],[0x6c,0x3],0x7,0xa,0x69,0xa,0x4,[0x6c,0x2],[0x6c,0x7],0x6,-0x1],[-0x1,-0x1,0xa,0x6b,0xa,-0x1,0xa,0xa,-0x1,0xa,0x6b,0xa,-0x1,-0x1],[-0x1,0x4,0x2,0x6,0x8,-0x1,0x14,-0x1,0x2,0x7,0x3,0x8,-0x1],[-0x1,0x4,[0x6c,0x2],-0x1,[0x6c,0x6],0x8,0xa,0xa,0x2,[0x6c,0x7],-0x1,[0x6c,0x3],0x8,-0x1],[0x4,[0x6c,0x2],-0x1,-0x1,[0x6c,0x6],0x8,-0x1,0x2,[0x6c,0x7],-0x1,-0x1,[0x6c,0x3],0x8],[0xa,0xa,0xa,0x14,0xa,0xa,0xa,0xa,0xa,0xa,0x14,0xa,0xa,0xa],[0x7,0x6,-0x1,-0x1,0x2,0x8,-0x1,0x4,0x3,-0x1,-0x1,0x2,0x8],[-0x1,0x7,[0x6c,0x6],-0x1,[0x6c,0x2],0x8,0xa,0xa,0x4,[0x6c,0x3],-0x1,[0x6c,0x2],0x8,-0x1],[-0x1,0x7,[0x6c,0x6],[0x6c,0x2],0x8,-0x1,0x14,-0x1,0x4,[0x6c,0x3],[0x6c,0x2],0x8,-0x1],[-0x1,-0x1,0xa,0x6b,0xa,-0x1,0xa,0xa,-0x1,0xa,0x6b,0xa,-0x1,-0x1],[-0x1,0x4,0x3,0x6,0x7,0xa,0x69,0xa,0x8,0x2,0x7,0x6,-0x1],[-0x1,0x4,[0x6c,0x3],-0x1,[0x6c,0x6],0x7,-0x1,-0x1,0x8,[0x6c,0x2],-0x1,[0x6c,0x7],0x6,-0x1],[0x4,[0x6c,0x3],-0x1,-0x1,[0x6c,0x6],0x7,-0x1,0x8,[0x6c,0x2],-0x1,-0x1,[0x6c,0x7],0x6],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x3,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x5a,'_TOTAL_BUBBLES':0x3de
},{
'isLocked':!0x0
},{
'isLocked':!0x0,'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x7,0x7,0x6,0x6,0x7,0x7,0x69,0x6,0x6,0x7,0x7,0x6,0x6],[0x7,[0x6c,0x2],[0x6c,0x6],0x8,[0x6d,0x7],[0x6f,0x2],0x6b,0x6b,[0x6f,0x8],[0x6d,0x6],0x2,[0x6c,0x7],[0x6c,0x8],0x6],[0x2,[0x6c,0x4],0x8,[0x6d,0x3],[0x6d,0x2],0x4,0x6a,0x3,[0x6d,0x8],[0x6d,0x4],0x2,[0x6c,0x3],0x8],[[0x6e,0x4],0x4,0x3,0x3,0x4,0x4,0x6b,0x6b,0x3,0x3,0x4,0x4,0x3,[0x6e,0x3]],[0x8,0x8,0x2,0x2,0x8,[0x6e,0x8],0x69,[0x6e,0x2],0x2,0x8,0x8,0x2,0x2],[0x8,[0x6d,0x3],[0x6d,0x2],0x4,[0x6d,0x8],0x3,0x6b,0x6b,0x4,[0x6d,0x2],0x3,[0x6d,0x8],[0x6d,0x4],0x2],[0x3,[0x6d,0x6],0x4,[0x6d,0x7],[0x6d,0x3],0x6,0x69,0x7,[0x6d,0x4],[0x6d,0x6],0x3,[0x6d,0x7],0x4],[[0x6e,0x6],0x6,0x7,0x7,0x6,0x6,0x6b,0x6b,0x7,0x7,0x6,0x6,0x7,[0x6e,0x7]],[0x4,0x4,0x3,0x3,0x4,[0x6e,0x4],0x6a,[0x6e,0x3],0x3,0x4,0x4,0x3,0x3],[0x4,[0x6c,0x7],[0x6c,0x3],0x8,[0x6d,0x4],0x7,0x6b,0x6b,0x8,[0x6d,0x3],0x7,[0x6c,0x4],[0x6c,0x8],0x3],[0x7,[0x6c,0x2],0x8,[0x6d,0x6],[0x6d,0x7],0x2,0x69,0x6,[0x6d,0x8],[0x6d,0x2],0x7,[0x6c,0x6],0x8],[0x2,0x2,0x6,0x6,0x2,0x2,0x6b,0x6b,0x6,0x6,0x2,0x2,0x6,0x6],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x3,0x4,0x6,0x7,0x8],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x64,'_TOTAL_BUBBLES':0x24a
},{
'isLocked':!0x0
},{
'isLocked':!0x0
},{
'isLocked':!0x0
},{
'isLocked':!0x0
},{
'isLocked':!0x0
},{
'isLocked':!0x0
},{
'isLocked':!0x0
},{
'isLocked':!0x0
},{
'isLocked':!0x0
},{
'isLocked':!0x0
}]
},{
'isLocked':!0x0,'episode':'EPISODE_4','episodeIcon':'media/graphics/games/ui/select-level/episode_3.png','episodeBackground':'media/graphics/games/background/episode_3.png','levels':[{
'isLocked':!0x0
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x68,0x3,0x1,0x5,0x8,0x6,0x4,0x2,0x7,0xa,-0x1,0xa,[0x6d,0x7]],[0x68,0x3,0x1,0x5,0x8,0x6,0x4,0x2,0x7,0xa,-0x1,0x6b,0x14,[0x6c,0x7]],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,[0x6f,0x7],[0x6e,0x7]],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,0xa,0x6b,0x68],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,[0x6d,0x7],0x1e,[0x6f,0x7]],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,[0x6c,0x7],[0x6e,0x7],0x68]],'_NORMAL_BUBBLES':[0x1,0x6,0x7,0x9],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x64,'_TOTAL_BUBBLES':0x13d
},{
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x68,[0x6e,0x7],[0x6f,0x7],[0x6f,0x7],[0x6e,0x7],0x6,0x4,0x2,0x7,0xa,-0x1,0xa,[0x6d,0x7]],[0x68,[0x6e,0x7],[0x6f,0x7],[0x6f,0x7],[0x6e,0x7],0x7,0x4,0x2,0x7,0xa,-0x1,0x6b,0x14,[0x6c,0x7]],[[0x6e,0x7],[0x6e,0x7],[0x6e,0x7],[0x6e,0x7],[0x6e,0x7],[0x6e,0x7],-0x1,-0x1,-0x1,-0x1,-0x1,[0x6f,0x7],[0x6e,0x7]],[[0x6e,0x7],[0x6e,0x7],[0x6e,0x7],[0x6e,0x7],[0x6e,0x7],[0x6e,0x7],[0x6e,0x7],-0x1,-0x1,-0x1,-0x1,0xa,0x6b,0x68],[[0x6e,0x7],[0x6e,0x7],[0x6e,0x7],[0x6e,0x7],[0x6e,0x7],[0x6e,0x7],-0x1,-0x1,-0x1,-0x1,[0x6d,0x7],0x1e,[0x6f,0x7]],[0x7,0x7,0x7,0x7,0x7,0x7,-0x1,-0x1,-0x1,-0x1,-0x1,[0x6c,0x7],[0x6e,0x7],0x68],[0x7,0x7,0x7,0x7,0x7,0x7,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x2,0x4,0x6,0x7,0x9],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x64,'_TOTAL_BUBBLES':0x125
},{
'isLocked':!0x0
},{
'isLocked':!0x0
},{
'isLocked':!0x0
},{
'isLocked':!0x0
},{
'isLocked':!0x0
},{
'isLocked':!0x0
},{
'isLocked':!0x0
},{
'isLocked':!0x0
},{
'isLocked':!0x0
},{
'isLocked':!0x0
},{
'isLocked':!0x0
},{
'isLocked':!0x0
}]
}];
_BASE_DATA={
'_BUBBLE_DATA':[[0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7,0x3e7],[0x68,0x2,0x7,0x6,0x8,0x3,0x5,0x1,0x4,0xa,-0x1,0xa,[0x6d,0x7]],[0x68,0x2,0x7,0x6,0x8,0x3,0x5,0x1,0x4,0xa,-0x1,0x6b,0x14,[0x6c,0x7]],[0x68,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,[0x6f,0x7],[0x6e,0x7]],[0x68,0x6a,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,0xa,0x6b,0x68],[0x68,0x6b,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,[0x6d,0x7],0x1e,[0x6f,0x7]],[0x68,0x69,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,[0x6c,0x7],[0x6e,0x7],0x68],[-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1,-0x1]],'_NORMAL_BUBBLES':[0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9],'_SHOT_CHANCE_ARR':[0x1,0x2,0x3,-0x1,-0x2,-0x3],'_SHOOT_LEFT':0x64,'_TOTAL_BUBBLES':0x64
};

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.tweens-controller')['requires']('plugins.tween')['defines'](function(){
_TWEEN_SETTINGS={
'DefaultTime':0.5,'SlideTweenTime':0x1
};
ig['TweensController']=ig['Class']['extend']({
'init':function(){

},'wait':function(_0x43d987,_0x158f5d,_0x183b45){
_0x43d987['waitTween']=_0x43d987['tween']({

},_0x158f5d,{
'onComplete':function(_0x28ef62){
'function'==typeof _0x28ef62&&_0x28ef62();

}['bind'](_0x43d987,_0x183b45)
});
_0x43d987['waitTween']['start']();

},'base':function(_0x29f970,_0x237b25){
if(_0x29f970){
var _0x4415d6=_0x29f970['tween']({

},0.2,{
'delay':0x0,'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':function(){

}['bind'](_0x29f970)
});
_0x237b25&&_0x4415d6['start']();

}
},'slideTween':function(_0x358a0e,_0x2e865c,_0x52421f,_0x3d6230,_0x1db11e){
if(_0x358a0e){
_0x52421f=_0x52421f||_TWEEN_SETTINGS['DefaultTime'];
var _0x4543d7=_0x358a0e['pos']['x'],_0x2bcc24=_0x358a0e['pos']['y'];
switch(_0x2e865c){
case ig['DIRECTION']['LEFT']:_0x358a0e['pos']['x']+=-ig['system']['width'];
break;
case ig['DIRECTION']['RIGHT']:_0x358a0e['pos']['x']+=ig['system']['width'];
break;
case ig['DIRECTION']['TOP']:_0x358a0e['pos']['y']+=-ig['system']['height'];
break;
case ig['DIRECTION']['BOT']:_0x358a0e['pos']['y']+=ig['system']['height'];

}_0x358a0e['tween']({
'pos':{
'x':_0x4543d7,'y':_0x2bcc24
}
},_0x52421f,{
'delay':_0x3d6230||0x0,'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':function(){
'function'==typeof _0x1db11e&&_0x1db11e();

}['bind'](_0x358a0e,_0x1db11e)
})['start']();

}
},'slideToTween':function(_0x268240,_0x3a6ad9,_0x27f06d,_0x4943d6,_0xd62174,_0x414f69){
if(_0x268240){
_0x27f06d=_0x27f06d||0x64;
_0x4943d6=_0x4943d6&&0x0<_0x4943d6?_0x4943d6:_TWEEN_SETTINGS['DefaultTime'];
var _0x52a176=_0x268240['pos']['x'],_0x2a4e01=_0x268240['pos']['y'];
switch(_0x3a6ad9){
case ig['DIRECTION']['LEFT']:_0x52a176=_0x268240['pos']['x']-_0x27f06d;
break;
case ig['DIRECTION']['RIGHT']:_0x52a176=_0x268240['pos']['x']+_0x27f06d;
break;
case ig['DIRECTION']['TOP']:_0x2a4e01=_0x268240['pos']['y']-_0x27f06d;
break;
case ig['DIRECTION']['BOT']:_0x2a4e01=_0x268240['pos']['y']+_0x27f06d;

}_0x268240['tween']({
'pos':{
'x':_0x52a176,'y':_0x2a4e01
}
},_0x4943d6,{
'delay':_0xd62174&&0x0<_0xd62174||0x0,'onComplete':function(_0x55fe90){
this['pos']=new Vector2(_0x52a176,_0x2a4e01);
'function'==typeof _0x55fe90&&_0x55fe90();

}['bind'](_0x268240,_0x414f69)
})['start']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','impact.entity','plugins.ducle-plugins','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.controllers.debug-controller','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.home','game.levels.select-level','game.levels.game','game.levels.level-editor','game.levels.comming-soon-level','game.data','game.entities.controllers.tweens-controller')['defines'](function(){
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
'name':'MJS-Super-Bubble-Shooter','version':'1.0.1','frameworkVersion':'1.0.11','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
ig['game']['episode']=0x0;
ig['game']['level']=0x0;
this['tweens']=new ig['TweensHandler']();
ig['tweensController']=new ig['TweensController']();
this['setupMarketJsGameCenter']();
this['io']=new IoManager();
this['setupUrlParams']=new ig['UrlParameters']();
this['removeLoadingWheel']();
this['setupStorageManager']();
this['finalize']();
var _0x29a574=ig['game']['getMusicVolume']();
var _0x5709c9=ig['game']['getSoundVolume']();
ig['soundHandler']['bgmPlayer']['volume'](_0x29a574);
ig['soundHandler']['sfxPlayer']['volume'](_0x5709c9);

},'syncData':function(){
var _0x46ce0f=_LEVEL_DATA;
if(_0x46ce0f===undefined)throw'Can\x27t\x20load\x20game\x20data';
var _0x2f6ed6=ig['game']['sessionData']['currentEpisode'];
if(_0x2f6ed6===undefined){
ig['game']['sessionData']['currentEpisode']=0x0;

}if(ig['game']['sessionData']['pwThunder']===undefined)ig['game']['sessionData']['pwThunder']=Math['round'](MAX_LIMIT_POWER_UP*0.5);
if(ig['game']['sessionData']['pwBom']===undefined)ig['game']['sessionData']['pwBom']=Math['round'](MAX_LIMIT_POWER_UP*0.5);
if(ig['game']['sessionData']['pwRainbow']===undefined)ig['game']['sessionData']['pwRainbow']=Math['round'](MAX_LIMIT_POWER_UP*0.5);
if(ig['game']['sessionData']['pwStar']===undefined)ig['game']['sessionData']['pwStar']=Math['round'](MAX_LIMIT_POWER_UP*0.5);
if(ig['game']['sessionData']['FinishedTutorial']===undefined)ig['game']['sessionData']['FinishedTutorial']=[];
for(var _0x423b70=0x0;
_0x423b70<_0x46ce0f['length'];
_0x423b70++){
var _0xba6b78=_0x46ce0f[_0x423b70];
var _0x21c138=ig['game']['sessionData'][_0xba6b78['episode']];
if(_0x21c138===undefined){
ig['game']['sessionData'][_0xba6b78['episode']]={
'currentLevel':0x0
};

}for(var _0x255fdf=0x0;
_0x255fdf<_0xba6b78['levels']['length'];
_0x255fdf++){
var _0xde507a=ig['game']['sessionData'][_0xba6b78['episode']]['LEVEL_'+_0x255fdf];
if(_0xde507a===undefined){
ig['game']['sessionData'][_0xba6b78['episode']]['LEVEL_'+_0x255fdf]={
'star':0x0,'best':0x0
};

}
}
}dlog('Sync\x20Data...',ig['game']['sessionData']);
ig['game']['saveAll']();

},'initData':function(){
return this['sessionData']={
'sound':0.5,'music':0.5
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x3d3649=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x3d3649,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x3d3649);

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

}catch(_0x313328){
console['log'](_0x313328);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
this['syncData']();
this['director']=new ig['Director'](this,[LevelOpening,LevelHome,LevelSelectLevel,LevelGame,LevelCommingSoon,LevelLevelEditor]);
if(_DEBUG['Enabled']){
var _0x153db4=_DEBUG['LoadGameLevel'];
if(_0x153db4){
_0x153db4['limit'](0x0,this['director']['levels']['length']-0x1);
this['director']['currentLevel']=_0x153db4;

}
}if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x357d99){
console['log'](_0x357d99);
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

},'showOverlay':function(_0x35747a){
for(i=0x0;
i<_0x35747a['length'];
i++){
if($('#'+_0x35747a[i]))$('#'+_0x35747a[i])['show']();
if(document['getElementById'](_0x35747a[i]))document['getElementById'](_0x35747a[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x3ec201){
for(i=0x0;
i<_0x3ec201['length'];
i++){
if($('#'+_0x3ec201[i]))$('#'+_0x3ec201[i])['hide']();
if(document['getElementById'](_0x3ec201[i]))document['getElementById'](_0x3ec201[i])['style']['visibility']='hidden';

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
for(var _0x146ce0=0x0;
_0x146ce0<this['entities']['length'];
_0x146ce0++){
if(this['entities'][_0x146ce0]['ignorePause']){
this['entities'][_0x146ce0]['update']();

}
}
},'checkWhilePaused':function(){
var _0x2f92ed={

};
for(var _0x2a0273=0x0;
_0x2a0273<this['entities']['length'];
_0x2a0273++){
var _0x53f951=this['entities'][_0x2a0273];
if(_0x53f951['ignorePause']){
if(_0x53f951['type']==ig['Entity']['TYPE']['NONE']&&_0x53f951['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x53f951['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x4c0a67={

},_0x59d357=Math['floor'](_0x53f951['pos']['x']/this['cellSize']),_0x68eb9=Math['floor'](_0x53f951['pos']['y']/this['cellSize']),_0x359ae0=Math['floor']((_0x53f951['pos']['x']+_0x53f951['size']['x'])/this['cellSize'])+0x1,_0x62641c=Math['floor']((_0x53f951['pos']['y']+_0x53f951['size']['y'])/this['cellSize'])+0x1;
for(var _0x2ceeb9=_0x59d357;
_0x2ceeb9<_0x359ae0;
_0x2ceeb9++){
for(var _0x34a0cd=_0x68eb9;
_0x34a0cd<_0x62641c;
_0x34a0cd++){
if(!_0x2f92ed[_0x2ceeb9]){
_0x2f92ed[_0x2ceeb9]={

};
_0x2f92ed[_0x2ceeb9][_0x34a0cd]=[_0x53f951];

}else if(!_0x2f92ed[_0x2ceeb9][_0x34a0cd]){
_0x2f92ed[_0x2ceeb9][_0x34a0cd]=[_0x53f951];

}else{
var _0x1707a0=_0x2f92ed[_0x2ceeb9][_0x34a0cd];
for(var _0x3a3f6c=0x0;
_0x3a3f6c<_0x1707a0['length'];
_0x3a3f6c++){
if(_0x53f951['touches'](_0x1707a0[_0x3a3f6c])&&!_0x4c0a67[_0x1707a0[_0x3a3f6c]['id']]){
_0x4c0a67[_0x1707a0[_0x3a3f6c]['id']]=!![];
ig['Entity']['checkPair'](_0x53f951,_0x1707a0[_0x3a3f6c]);

}
}_0x1707a0['push'](_0x53f951);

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
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['__$']+_['$__']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x201535,_0x29d723,_0x5ee585){
var _0x29a369=_0x201535['canvas'];
_0x201535['clearRect'](0x0,0x0,_0x29d723,_0x5ee585);
_0x29a369['style']['display']='none';
_0x29a369['offsetHeight'];
_0x29a369['style']['display']='inherit';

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
},'debugCL':function(_0x1a3c46){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x1a3c46);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x1a3c46);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x1a3c46);

}this['debugLine']++;

}console['log'](_0x1a3c46);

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
},'setSoundVolume':function(_0x51bdde){
ig['game']['save']('sound',_0x51bdde);

},'getSoundVolume':function(){
var _0xc69c99=ig['game']['load']('sound');
if(_0xc69c99==null)_0xc69c99=0x1;
return _0xc69c99;

},'setMusicVolume':function(_0x2af816){
ig['game']['save']('music',_0x2af816);

},'getMusicVolume':function(){
var _0xdaa146=ig['game']['load']('music');
if(_0xdaa146==null)_0xdaa146=0x1;
return _0xdaa146;

}
});
ig['domHandler']=null;
ig['domHandler']=new ig['DomHandler']();
ig['domHandler']['forcedDeviceDetection']();
ig['domHandler']['forcedDeviceRotation']();
ig['apiHandler']=new ig['ApiHandler']();
ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x3b36c6=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x3b36c6,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x3b36c6,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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

