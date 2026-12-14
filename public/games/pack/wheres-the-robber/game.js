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
'SelectPlayer':'Select\x20Player','Win':'You\x20win!','Lose':'You\x20lose!','Score':'YOUR\x20SCORE\x20:','BestScore':'BEST\x20SCORE\x20:','Time':'Time','Round':'ROUND','GameDesc':['Well,\x20where\x27s\x20the\x20robber?','Little\x20bit\x20harder\x20now','I\x27m\x20totally\x20lost.']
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
'Version':'1.0.0','Build':'4','DisplayLog':!0x0,'DrawVersion':!0x0,'FontSize':'16px','FontFamily':'Arial','FillStyle':'#000000'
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
var _0x5aff22=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x364134=_0x5aff22['MobileAdInGamePreroll'],_0x554f01=_0x364134+_0x5aff22['MobileAdInGamePreroll2'],_0x5aff22=_0x554f01+_0x5aff22['MobileAdInGamePreroll3'],_0x5ac0a7=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x5ac0a7),_0x5ac0a7<=_0x364134?this['selectedOverlayName']='MobileAdInGamePreroll':_0x5ac0a7<=_0x554f01?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x5ac0a7<=_0x5aff22&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x138b58){
var _0x37a979=_0x138b58,_0x4cb286=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x37a979+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x37a979--,0x0>_0x37a979&&(clearInterval(_0x4cb286),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x31a779=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x3bf4d7=_0x31a779['MobileAdInGameHeader'],_0x59df89=_0x3bf4d7+_0x31a779['MobileAdInGameHeader2'],_0x31a779=_0x59df89+_0x31a779['MobileAdInGameHeader3'],_0x2384ea=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2384ea),_0x2384ea<=_0x3bf4d7?this['selectedOverlayName']='MobileAdInGameHeader':_0x2384ea<=_0x59df89?this['selectedOverlayName']='MobileAdInGameHeader2':_0x2384ea<=_0x31a779&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x39d318){
var _0x523912=setInterval(function(){
_0x39d318--,0x0>_0x39d318&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x523912));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x2c4ced=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x52df0f=_0x2c4ced['MobileAdInGameFooter'],_0x4f00e7=_0x52df0f+_0x2c4ced['MobileAdInGameFooter2'],_0x2c4ced=_0x4f00e7+_0x2c4ced['MobileAdInGameFooter3'],_0x4319e2=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4319e2),_0x4319e2<=_0x52df0f?this['selectedOverlayName']='MobileAdInGameFooter':_0x4319e2<=_0x4f00e7?this['selectedOverlayName']='MobileAdInGameFooter2':_0x4319e2<=_0x2c4ced&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x3a0822){
var _0x307a93=setInterval(function(){
_0x3a0822--,0x0>_0x3a0822&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x307a93));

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
var _0x48cd9c=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x452634=_0x48cd9c['MobileAdInGameEnd'],_0x19963d=_0x452634+_0x48cd9c['MobileAdInGameEnd2'],_0x48cd9c=_0x19963d+_0x48cd9c['MobileAdInGameEnd3'],_0x1c46d6=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x1c46d6),_0x1c46d6<=_0x452634?this['selectedOverlayName']='MobileAdInGameEnd':_0x1c46d6<=_0x19963d?this['selectedOverlayName']='MobileAdInGameEnd2':_0x1c46d6<=_0x48cd9c&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x2d9048){
var _0x985332=_0x2d9048,_0x4435b0=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x985332+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x985332--,0x0>_0x985332&&(clearInterval(_0x4435b0),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x43f1a6,_0x2a3c16){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x43f1a6['document']?_0x2a3c16(_0x43f1a6,!0x0):function(_0x725806){
if(!_0x725806['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x2a3c16(_0x725806);

}:_0x2a3c16(_0x43f1a6);

}('undefined'!=typeof window?window:this,function(_0x295c81,_0x3f9443){
function _0x37bafd(_0x47e2c3,_0xcca335){
_0xcca335=_0xcca335||_0x4ec673;
var _0x4a78e8=_0xcca335['createElement']('script');
_0x4a78e8['text']=_0x47e2c3,_0xcca335['head']['appendChild'](_0x4a78e8)['parentNode']['removeChild'](_0x4a78e8);

}function _0x1bcfa2(_0x245e2e){
var _0x51f679=!!_0x245e2e&&'length'in _0x245e2e&&_0x245e2e['length'],_0x46b829=_0x36a913['type'](_0x245e2e);
return'function'!==_0x46b829&&!_0x36a913['isWindow'](_0x245e2e)&&('array'===_0x46b829||0x0===_0x51f679||'number'==typeof _0x51f679&&0x0<_0x51f679&&_0x51f679-0x1 in _0x245e2e);

}function _0x91a3c5(_0x4300c2,_0x77aacd){
return _0x4300c2['nodeName']&&_0x4300c2['nodeName']['toLowerCase']()===_0x77aacd['toLowerCase']();

}function _0xfeee81(_0x46deaa,_0x52fa55,_0x19b0a3){
return _0x36a913['isFunction'](_0x52fa55)?_0x36a913['grep'](_0x46deaa,function(_0x25ce85,_0xa58f82){
return!!_0x52fa55['call'](_0x25ce85,_0xa58f82,_0x25ce85)!==_0x19b0a3;

}):_0x52fa55['nodeType']?_0x36a913['grep'](_0x46deaa,function(_0x188ff4){
return _0x188ff4===_0x52fa55!==_0x19b0a3;

}):'string'!=typeof _0x52fa55?_0x36a913['grep'](_0x46deaa,function(_0x52c607){
return-0x1<_0x313e65['call'](_0x52fa55,_0x52c607)!==_0x19b0a3;

}):_0x8260fd['test'](_0x52fa55)?_0x36a913['filter'](_0x52fa55,_0x46deaa,_0x19b0a3):(_0x52fa55=_0x36a913['filter'](_0x52fa55,_0x46deaa),_0x36a913['grep'](_0x46deaa,function(_0x4f7c78){
return-0x1<_0x313e65['call'](_0x52fa55,_0x4f7c78)!==_0x19b0a3&&0x1===_0x4f7c78['nodeType'];

}));

}function _0x12c1db(_0x5e0e93,_0x575059){
for(;
(_0x5e0e93=_0x5e0e93[_0x575059])&&0x1!==_0x5e0e93['nodeType'];
);
return _0x5e0e93;

}function _0x49e277(_0x4712c8){
return _0x4712c8;

}function _0x43053a(_0x8b2fcb){
throw _0x8b2fcb;

}function _0x215240(_0x39fb50,_0x479901,_0x43b0b0,_0x458361){
var _0x3eb369;
try{
_0x39fb50&&_0x36a913['isFunction'](_0x3eb369=_0x39fb50['promise'])?_0x3eb369['call'](_0x39fb50)['done'](_0x479901)['fail'](_0x43b0b0):_0x39fb50&&_0x36a913['isFunction'](_0x3eb369=_0x39fb50['then'])?_0x3eb369['call'](_0x39fb50,_0x479901,_0x43b0b0):_0x479901['apply'](void 0x0,[_0x39fb50]['slice'](_0x458361));

}catch(_0x315477){
_0x43b0b0['apply'](void 0x0,[_0x315477]);

}
}function _0x52b283(){
_0x4ec673['removeEventListener']('DOMContentLoaded',_0x52b283),_0x295c81['removeEventListener']('load',_0x52b283),_0x36a913['ready']();

}function _0x471bc1(){
this['expando']=_0x36a913['expando']+_0x471bc1['uid']++;

}function _0x3158ed(_0x2df85a,_0x1e1b20,_0x2d5531){
var _0x18d720;
if(void 0x0===_0x2d5531&&0x1===_0x2df85a['nodeType']){
if(_0x18d720='data-'+_0x1e1b20['replace'](_0x4c5c12,'-$&')['toLowerCase'](),_0x2d5531=_0x2df85a['getAttribute'](_0x18d720),'string'==typeof _0x2d5531){
try{
_0x2d5531='true'===_0x2d5531||'false'!==_0x2d5531&&('null'===_0x2d5531?null:_0x2d5531===+_0x2d5531+''?+_0x2d5531:_0x61f996['test'](_0x2d5531)?JSON['parse'](_0x2d5531):_0x2d5531);

}catch(_0x45c094){

}_0x149601['set'](_0x2df85a,_0x1e1b20,_0x2d5531);

}else _0x2d5531=void 0x0;

}return _0x2d5531;

}function _0x1f4502(_0x56cba0,_0xea3f39,_0x3ae986,_0x5d7470){
var _0x9c6fa2,_0x411c9e=0x1,_0x207fa8=0x14,_0x1305f8=_0x5d7470?function(){
return _0x5d7470['cur']();

}:function(){
return _0x36a913['css'](_0x56cba0,_0xea3f39,'');

},_0x1a3cbb=_0x1305f8(),_0x6a22c7=_0x3ae986&&_0x3ae986[0x3]||(_0x36a913['cssNumber'][_0xea3f39]?'':'px'),_0x408984=(_0x36a913['cssNumber'][_0xea3f39]||'px'!==_0x6a22c7&&+_0x1a3cbb)&&_0x1b7b96['exec'](_0x36a913['css'](_0x56cba0,_0xea3f39));
if(_0x408984&&_0x408984[0x3]!==_0x6a22c7){
_0x6a22c7=_0x6a22c7||_0x408984[0x3],_0x3ae986=_0x3ae986||[],_0x408984=+_0x1a3cbb||0x1;
do _0x411c9e=_0x411c9e||'.5',_0x408984/=_0x411c9e,_0x36a913['style'](_0x56cba0,_0xea3f39,_0x408984+_0x6a22c7);
while(_0x411c9e!==(_0x411c9e=_0x1305f8()/_0x1a3cbb)&&0x1!==_0x411c9e&&--_0x207fa8);

}return _0x3ae986&&(_0x408984=+_0x408984||+_0x1a3cbb||0x0,_0x9c6fa2=_0x3ae986[0x1]?_0x408984+(_0x3ae986[0x1]+0x1)*_0x3ae986[0x2]:+_0x3ae986[0x2],_0x5d7470&&(_0x5d7470['unit']=_0x6a22c7,_0x5d7470['start']=_0x408984,_0x5d7470['end']=_0x9c6fa2)),_0x9c6fa2;

}function _0x21210e(_0x3221ef,_0x585cf2){
for(var _0x4f7e08,_0x40fead,_0x4c16dd=[],_0x183e37=0x0,_0x340cd1=_0x3221ef['length'];
_0x183e37<_0x340cd1;
_0x183e37++)if(_0x40fead=_0x3221ef[_0x183e37],_0x40fead['style']){
if(_0x4f7e08=_0x40fead['style']['display'],_0x585cf2){
if('none'===_0x4f7e08&&(_0x4c16dd[_0x183e37]=_0x3ad9a4['get'](_0x40fead,'display')||null,_0x4c16dd[_0x183e37]||(_0x40fead['style']['display']='')),''===_0x40fead['style']['display']&&_0x2afec0(_0x40fead)){
_0x4f7e08=_0x4c16dd;
var _0x23fa59=_0x183e37,_0x371e00,_0x4bfcfb=void 0x0;
_0x371e00=_0x40fead['ownerDocument'];
var _0x1ce330=_0x40fead['nodeName'];
_0x371e00=(_0x40fead=_0x2f48fd[_0x1ce330])?_0x40fead:(_0x4bfcfb=_0x371e00['body']['appendChild'](_0x371e00['createElement'](_0x1ce330)),_0x40fead=_0x36a913['css'](_0x4bfcfb,'display'),_0x4bfcfb['parentNode']['removeChild'](_0x4bfcfb),'none'===_0x40fead&&(_0x40fead='block'),_0x2f48fd[_0x1ce330]=_0x40fead,_0x40fead),_0x4f7e08[_0x23fa59]=_0x371e00;

}
}else'none'!==_0x4f7e08&&(_0x4c16dd[_0x183e37]='none',_0x3ad9a4['set'](_0x40fead,'display',_0x4f7e08));

}for(_0x183e37=0x0;
_0x183e37<_0x340cd1;
_0x183e37++)null!=_0x4c16dd[_0x183e37]&&(_0x3221ef[_0x183e37]['style']['display']=_0x4c16dd[_0x183e37]);
return _0x3221ef;

}function _0x19f3fd(_0x195eca,_0x5bd34b){
var _0x303f68;
return _0x303f68='undefined'!=typeof _0x195eca['getElementsByTagName']?_0x195eca['getElementsByTagName'](_0x5bd34b||'*'):'undefined'!=typeof _0x195eca['querySelectorAll']?_0x195eca['querySelectorAll'](_0x5bd34b||'*'):[],void 0x0===_0x5bd34b||_0x5bd34b&&_0x91a3c5(_0x195eca,_0x5bd34b)?_0x36a913['merge']([_0x195eca],_0x303f68):_0x303f68;

}function _0x1b20f4(_0x10be1f,_0x594a7f){
for(var _0xc6c1a2=0x0,_0x56b2a2=_0x10be1f['length'];
_0xc6c1a2<_0x56b2a2;
_0xc6c1a2++)_0x3ad9a4['set'](_0x10be1f[_0xc6c1a2],'globalEval',!_0x594a7f||_0x3ad9a4['get'](_0x594a7f[_0xc6c1a2],'globalEval'));

}function _0x220dd8(_0x51a8c8,_0x4859c3,_0x3d59e4,_0x39d639,_0x559d74){
for(var _0x5ef0b3,_0x4903da,_0x576fe6,_0x4de282,_0x465fb5=_0x4859c3['createDocumentFragment'](),_0x20e8a1=[],_0x1dd225=0x0,_0x10fcad=_0x51a8c8['length'];
_0x1dd225<_0x10fcad;
_0x1dd225++)if(_0x5ef0b3=_0x51a8c8[_0x1dd225],_0x5ef0b3||0x0===_0x5ef0b3){
if('object'===_0x36a913['type'](_0x5ef0b3))_0x36a913['merge'](_0x20e8a1,_0x5ef0b3['nodeType']?[_0x5ef0b3]:_0x5ef0b3);
else{
if(_0xcb6dc8['test'](_0x5ef0b3)){
_0x4903da=_0x4903da||_0x465fb5['appendChild'](_0x4859c3['createElement']('div')),_0x576fe6=(_0x13418f['exec'](_0x5ef0b3)||['',''])[0x1]['toLowerCase'](),_0x576fe6=_0x20f1b2[_0x576fe6]||_0x20f1b2['_default'],_0x4903da['innerHTML']=_0x576fe6[0x1]+_0x36a913['htmlPrefilter'](_0x5ef0b3)+_0x576fe6[0x2];
for(_0x576fe6=_0x576fe6[0x0];
_0x576fe6--;
)_0x4903da=_0x4903da['lastChild'];
_0x36a913['merge'](_0x20e8a1,_0x4903da['childNodes']),_0x4903da=_0x465fb5['firstChild'],_0x4903da['textContent']='';

}else _0x20e8a1['push'](_0x4859c3['createTextNode'](_0x5ef0b3));

}
}_0x465fb5['textContent']='';
for(_0x1dd225=0x0;
_0x5ef0b3=_0x20e8a1[_0x1dd225++];
)if(_0x39d639&&-0x1<_0x36a913['inArray'](_0x5ef0b3,_0x39d639))_0x559d74&&_0x559d74['push'](_0x5ef0b3);
else{
if(_0x4de282=_0x36a913['contains'](_0x5ef0b3['ownerDocument'],_0x5ef0b3),_0x4903da=_0x19f3fd(_0x465fb5['appendChild'](_0x5ef0b3),'script'),_0x4de282&&_0x1b20f4(_0x4903da),_0x3d59e4){
for(_0x576fe6=0x0;
_0x5ef0b3=_0x4903da[_0x576fe6++];
)_0x55bb5e['test'](_0x5ef0b3['type']||'')&&_0x3d59e4['push'](_0x5ef0b3);

}
}return _0x465fb5;

}function _0x31ab71(){
return!0x0;

}function _0x5b7241(){
return!0x1;

}function _0x5959d5(){
try{
return _0x4ec673['activeElement'];

}catch(_0xcbb032){

}
}function _0x3e2fb2(_0x2221b2,_0x5c6db8,_0x3b98cc,_0x3711ec,_0x57b67e,_0x562b80){
var _0x3ab906,_0x10805f;
if('object'==typeof _0x5c6db8){
'string'!=typeof _0x3b98cc&&(_0x3711ec=_0x3711ec||_0x3b98cc,_0x3b98cc=void 0x0);
for(_0x10805f in _0x5c6db8)_0x3e2fb2(_0x2221b2,_0x10805f,_0x3b98cc,_0x3711ec,_0x5c6db8[_0x10805f],_0x562b80);
return _0x2221b2;

}if(null==_0x3711ec&&null==_0x57b67e?(_0x57b67e=_0x3b98cc,_0x3711ec=_0x3b98cc=void 0x0):null==_0x57b67e&&('string'==typeof _0x3b98cc?(_0x57b67e=_0x3711ec,_0x3711ec=void 0x0):(_0x57b67e=_0x3711ec,_0x3711ec=_0x3b98cc,_0x3b98cc=void 0x0)),!0x1===_0x57b67e)_0x57b67e=_0x5b7241;
else{
if(!_0x57b67e)return _0x2221b2;

}return 0x1===_0x562b80&&(_0x3ab906=_0x57b67e,_0x57b67e=function(_0x21c8c7){
return _0x36a913()['off'](_0x21c8c7),_0x3ab906['apply'](this,arguments);

},_0x57b67e['guid']=_0x3ab906['guid']||(_0x3ab906['guid']=_0x36a913['guid']++)),_0x2221b2['each'](function(){
_0x36a913['event']['add'](this,_0x5c6db8,_0x57b67e,_0x3711ec,_0x3b98cc);

});

}function _0xef38df(_0x257bf8,_0x1e90f0){
return _0x91a3c5(_0x257bf8,'table')&&_0x91a3c5(0xb!==_0x1e90f0['nodeType']?_0x1e90f0:_0x1e90f0['firstChild'],'tr')?_0x36a913('>tbody',_0x257bf8)[0x0]||_0x257bf8:_0x257bf8;

}function _0x5e41f3(_0x3fc72c){
return _0x3fc72c['type']=(null!==_0x3fc72c['getAttribute']('type'))+'/'+_0x3fc72c['type'],_0x3fc72c;

}function _0x2f4417(_0x1dec35){
var _0x100612=_0x4e8158['exec'](_0x1dec35['type']);
return _0x100612?_0x1dec35['type']=_0x100612[0x1]:_0x1dec35['removeAttribute']('type'),_0x1dec35;

}function _0x596e10(_0x271456,_0x37c146){
var _0x257ca0,_0x325b11,_0x34b728,_0x30d91e,_0x1661ac,_0x582a70;
if(0x1===_0x37c146['nodeType']){
if(_0x3ad9a4['hasData'](_0x271456)&&(_0x257ca0=_0x3ad9a4['access'](_0x271456),_0x325b11=_0x3ad9a4['set'](_0x37c146,_0x257ca0),_0x582a70=_0x257ca0['events']))for(_0x34b728 in(delete _0x325b11['handle'],_0x325b11['events']={

},_0x582a70)){
_0x257ca0=0x0;
for(_0x325b11=_0x582a70[_0x34b728]['length'];
_0x257ca0<_0x325b11;
_0x257ca0++)_0x36a913['event']['add'](_0x37c146,_0x34b728,_0x582a70[_0x34b728][_0x257ca0]);

}_0x149601['hasData'](_0x271456)&&(_0x30d91e=_0x149601['access'](_0x271456),_0x1661ac=_0x36a913['extend']({

},_0x30d91e),_0x149601['set'](_0x37c146,_0x1661ac));

}
}function _0x5215c4(_0x387dc9,_0x59e83c,_0x13244b,_0x58dcba){
_0x59e83c=_0x34a959['apply']([],_0x59e83c);
var _0xeba46e,_0xdd45db,_0xbb64df,_0x56cb8e,_0x358f29=0x0,_0x249394=_0x387dc9['length'],_0x1e4320=_0x249394-0x1,_0x5c4815=_0x59e83c[0x0],_0x195d9b=_0x36a913['isFunction'](_0x5c4815);
if(_0x195d9b||0x1<_0x249394&&'string'==typeof _0x5c4815&&!_0x2222ad['checkClone']&&_0x5dcd51['test'](_0x5c4815))return _0x387dc9['each'](function(_0x27390b){
var _0x137e53=_0x387dc9['eq'](_0x27390b);
_0x195d9b&&(_0x59e83c[0x0]=_0x5c4815['call'](this,_0x27390b,_0x137e53['html']())),_0x5215c4(_0x137e53,_0x59e83c,_0x13244b,_0x58dcba);

});
if(_0x249394&&(_0xeba46e=_0x220dd8(_0x59e83c,_0x387dc9[0x0]['ownerDocument'],!0x1,_0x387dc9,_0x58dcba),_0xdd45db=_0xeba46e['firstChild'],0x1===_0xeba46e['childNodes']['length']&&(_0xeba46e=_0xdd45db),_0xdd45db||_0x58dcba)){
_0xdd45db=_0x36a913['map'](_0x19f3fd(_0xeba46e,'script'),_0x5e41f3);
for(_0xbb64df=_0xdd45db['length'];
_0x358f29<_0x249394;
_0x358f29++)_0x56cb8e=_0xeba46e,_0x358f29!==_0x1e4320&&(_0x56cb8e=_0x36a913['clone'](_0x56cb8e,!0x0,!0x0),_0xbb64df&&_0x36a913['merge'](_0xdd45db,_0x19f3fd(_0x56cb8e,'script'))),_0x13244b['call'](_0x387dc9[_0x358f29],_0x56cb8e,_0x358f29);
if(_0xbb64df){
_0xeba46e=_0xdd45db[_0xdd45db['length']-0x1]['ownerDocument'],_0x36a913['map'](_0xdd45db,_0x2f4417);
for(_0x358f29=0x0;
_0x358f29<_0xbb64df;
_0x358f29++)_0x56cb8e=_0xdd45db[_0x358f29],_0x55bb5e['test'](_0x56cb8e['type']||'')&&!_0x3ad9a4['access'](_0x56cb8e,'globalEval')&&_0x36a913['contains'](_0xeba46e,_0x56cb8e)&&(_0x56cb8e['src']?_0x36a913['_evalUrl']&&_0x36a913['_evalUrl'](_0x56cb8e['src']):_0x37bafd(_0x56cb8e['textContent']['replace'](_0x5d267c,''),_0xeba46e));

}
}return _0x387dc9;

}function _0x263ee9(_0x510e4b,_0x915ef,_0x494d67){
for(var _0x3e0927=_0x915ef?_0x36a913['filter'](_0x915ef,_0x510e4b):_0x510e4b,_0x551ab5=0x0;
null!=(_0x915ef=_0x3e0927[_0x551ab5]);
_0x551ab5++)_0x494d67||0x1!==_0x915ef['nodeType']||_0x36a913['cleanData'](_0x19f3fd(_0x915ef)),_0x915ef['parentNode']&&(_0x494d67&&_0x36a913['contains'](_0x915ef['ownerDocument'],_0x915ef)&&_0x1b20f4(_0x19f3fd(_0x915ef,'script')),_0x915ef['parentNode']['removeChild'](_0x915ef));
return _0x510e4b;

}function _0x3bce01(_0x24c06a,_0x4b46e9,_0x415a81){
var _0x206523,_0x33098f,_0x11d156,_0x356ada,_0x1e4b1d=_0x24c06a['style'];
return _0x415a81=_0x415a81||_0x21981d(_0x24c06a),_0x415a81&&(_0x356ada=_0x415a81['getPropertyValue'](_0x4b46e9)||_0x415a81[_0x4b46e9],''!==_0x356ada||_0x36a913['contains'](_0x24c06a['ownerDocument'],_0x24c06a)||(_0x356ada=_0x36a913['style'](_0x24c06a,_0x4b46e9)),!_0x2222ad['pixelMarginRight']()&&_0x2141fa['test'](_0x356ada)&&_0x327783['test'](_0x4b46e9)&&(_0x206523=_0x1e4b1d['width'],_0x33098f=_0x1e4b1d['minWidth'],_0x11d156=_0x1e4b1d['maxWidth'],_0x1e4b1d['minWidth']=_0x1e4b1d['maxWidth']=_0x1e4b1d['width']=_0x356ada,_0x356ada=_0x415a81['width'],_0x1e4b1d['width']=_0x206523,_0x1e4b1d['minWidth']=_0x33098f,_0x1e4b1d['maxWidth']=_0x11d156)),void 0x0!==_0x356ada?_0x356ada+'':_0x356ada;

}function _0x43c9cd(_0x100f88,_0x28198c){
return{
'get':function(){
return _0x100f88()?void delete this['get']:(this['get']=_0x28198c)['apply'](this,arguments);

}
};

}function _0x170462(_0x195c90){
var _0x560146=_0x36a913['cssProps'][_0x195c90];
if(!_0x560146){
var _0x560146=_0x36a913['cssProps'],_0x359e66;
_0x53471e:if(_0x359e66=_0x195c90,!(_0x359e66 in _0x4fcdff)){
for(var _0x3c32f7=_0x359e66[0x0]['toUpperCase']()+_0x359e66['slice'](0x1),_0x434696=_0x420ea3['length'];
_0x434696--;
)if(_0x359e66=_0x420ea3[_0x434696]+_0x3c32f7,_0x359e66 in _0x4fcdff)break _0x53471e;
_0x359e66=void 0x0;

}_0x560146=_0x560146[_0x195c90]=_0x359e66||_0x195c90;

}return _0x560146;

}function _0x11136a(_0x3ace21,_0x51abda,_0x72f3b8){
return(_0x3ace21=_0x1b7b96['exec'](_0x51abda))?Math['max'](0x0,_0x3ace21[0x2]-(_0x72f3b8||0x0))+(_0x3ace21[0x3]||'px'):_0x51abda;

}function _0x52aed0(_0x4947fc,_0x2b0eb3,_0x25fe34,_0x3efc2c,_0x55232d){
var _0x9b52ad=0x0;
for(_0x2b0eb3=_0x25fe34===(_0x3efc2c?'border':'content')?0x4:'width'===_0x2b0eb3?0x1:0x0;
0x4>_0x2b0eb3;
_0x2b0eb3+=0x2)'margin'===_0x25fe34&&(_0x9b52ad+=_0x36a913['css'](_0x4947fc,_0x25fe34+_0x55c094[_0x2b0eb3],!0x0,_0x55232d)),_0x3efc2c?('content'===_0x25fe34&&(_0x9b52ad-=_0x36a913['css'](_0x4947fc,'padding'+_0x55c094[_0x2b0eb3],!0x0,_0x55232d)),'margin'!==_0x25fe34&&(_0x9b52ad-=_0x36a913['css'](_0x4947fc,'border'+_0x55c094[_0x2b0eb3]+'Width',!0x0,_0x55232d))):(_0x9b52ad+=_0x36a913['css'](_0x4947fc,'padding'+_0x55c094[_0x2b0eb3],!0x0,_0x55232d),'padding'!==_0x25fe34&&(_0x9b52ad+=_0x36a913['css'](_0x4947fc,'border'+_0x55c094[_0x2b0eb3]+'Width',!0x0,_0x55232d)));
return _0x9b52ad;

}function _0x613a14(_0x37d85a,_0x2558d0,_0x34054f){
var _0x56707a,_0x43153c=_0x21981d(_0x37d85a),_0x31ccbc=_0x3bce01(_0x37d85a,_0x2558d0,_0x43153c),_0x3ac826='border-box'===_0x36a913['css'](_0x37d85a,'boxSizing',!0x1,_0x43153c);
return _0x2141fa['test'](_0x31ccbc)?_0x31ccbc:(_0x56707a=_0x3ac826&&(_0x2222ad['boxSizingReliable']()||_0x31ccbc===_0x37d85a['style'][_0x2558d0]),'auto'===_0x31ccbc&&(_0x31ccbc=_0x37d85a['offset'+_0x2558d0[0x0]['toUpperCase']()+_0x2558d0['slice'](0x1)]),_0x31ccbc=parseFloat(_0x31ccbc)||0x0,_0x31ccbc+_0x52aed0(_0x37d85a,_0x2558d0,_0x34054f||(_0x3ac826?'border':'content'),_0x56707a,_0x43153c)+'px');

}function _0x5d69f4(_0x4ca932,_0x50a90f,_0x515354,_0x26b9b7,_0x2a033d){
return new _0x5d69f4['prototype']['init'](_0x4ca932,_0x50a90f,_0x515354,_0x26b9b7,_0x2a033d);

}function _0x2efc0f(){
_0x56dae2&&(!0x1===_0x4ec673['hidden']&&_0x295c81['requestAnimationFrame']?_0x295c81['requestAnimationFrame'](_0x2efc0f):_0x295c81['setTimeout'](_0x2efc0f,_0x36a913['fx']['interval']),_0x36a913['fx']['tick']());

}function _0x1f5be2(){
return _0x295c81['setTimeout'](function(){
_0x2e692e=void 0x0;

}),_0x2e692e=_0x36a913['now']();

}function _0x2e4896(_0x41507d,_0x1e3551){
var _0x4e0955,_0x4b0cb5=0x0,_0x14481={
'height':_0x41507d
};
for(_0x1e3551=_0x1e3551?0x1:0x0;
0x4>_0x4b0cb5;
_0x4b0cb5+=0x2-_0x1e3551)_0x4e0955=_0x55c094[_0x4b0cb5],_0x14481['margin'+_0x4e0955]=_0x14481['padding'+_0x4e0955]=_0x41507d;
return _0x1e3551&&(_0x14481['opacity']=_0x14481['width']=_0x41507d),_0x14481;

}function _0x356837(_0x8061c7,_0x453d1e,_0x5d51dc){
for(var _0xdf7b9c,_0x1c504d=(_0x59b1a8['tweeners'][_0x453d1e]||[])['concat'](_0x59b1a8['tweeners']['*']),_0x2d6eb8=0x0,_0x4fdf53=_0x1c504d['length'];
_0x2d6eb8<_0x4fdf53;
_0x2d6eb8++)if(_0xdf7b9c=_0x1c504d[_0x2d6eb8]['call'](_0x5d51dc,_0x453d1e,_0x8061c7))return _0xdf7b9c;

}function _0x59b1a8(_0x386902,_0x3fd6ac,_0x28c52b){
var _0xb8555d,_0x22e6cb,_0x53c127=0x0,_0x2fb184=_0x59b1a8['prefilters']['length'],_0x4a1a5a=_0x36a913['Deferred']()['always'](function(){
delete _0x1f794d['elem'];

}),_0x1f794d=function(){
if(_0x22e6cb)return!0x1;
for(var _0x295b07=_0x2e692e||_0x1f5be2(),_0x295b07=Math['max'](0x0,_0x5e79bf['startTime']+_0x5e79bf['duration']-_0x295b07),_0x284ce4=0x1-(_0x295b07/_0x5e79bf['duration']||0x0),_0x1c7e87=0x0,_0x4094e4=_0x5e79bf['tweens']['length'];
_0x1c7e87<_0x4094e4;
_0x1c7e87++)_0x5e79bf['tweens'][_0x1c7e87]['run'](_0x284ce4);
return _0x4a1a5a['notifyWith'](_0x386902,[_0x5e79bf,_0x284ce4,_0x295b07]),0x1>_0x284ce4&&_0x4094e4?_0x295b07:(_0x4094e4||_0x4a1a5a['notifyWith'](_0x386902,[_0x5e79bf,0x1,0x0]),_0x4a1a5a['resolveWith'](_0x386902,[_0x5e79bf]),!0x1);

},_0x5e79bf=_0x4a1a5a['promise']({
'elem':_0x386902,'props':_0x36a913['extend']({

},_0x3fd6ac),'opts':_0x36a913['extend'](!0x0,{
'specialEasing':{

},'easing':_0x36a913['easing']['_default']
},_0x28c52b),'originalProperties':_0x3fd6ac,'originalOptions':_0x28c52b,'startTime':_0x2e692e||_0x1f5be2(),'duration':_0x28c52b['duration'],'tweens':[],'createTween':function(_0x3b2563,_0x3afd11){
var _0x127820=_0x36a913['Tween'](_0x386902,_0x5e79bf['opts'],_0x3b2563,_0x3afd11,_0x5e79bf['opts']['specialEasing'][_0x3b2563]||_0x5e79bf['opts']['easing']);
return _0x5e79bf['tweens']['push'](_0x127820),_0x127820;

},'stop':function(_0x3be55b){
var _0x585b7f=0x0,_0x4bf6d5=_0x3be55b?_0x5e79bf['tweens']['length']:0x0;
if(_0x22e6cb)return this;
for(_0x22e6cb=!0x0;
_0x585b7f<_0x4bf6d5;
_0x585b7f++)_0x5e79bf['tweens'][_0x585b7f]['run'](0x1);
return _0x3be55b?(_0x4a1a5a['notifyWith'](_0x386902,[_0x5e79bf,0x1,0x0]),_0x4a1a5a['resolveWith'](_0x386902,[_0x5e79bf,_0x3be55b])):_0x4a1a5a['rejectWith'](_0x386902,[_0x5e79bf,_0x3be55b]),this;

}
});
_0x3fd6ac=_0x5e79bf['props'],_0x28c52b=_0x5e79bf['opts']['specialEasing'];
var _0x1a907f,_0x7ff8b3,_0x2444ea,_0x410126;
for(_0xb8555d in _0x3fd6ac)if(_0x1a907f=_0x36a913['camelCase'](_0xb8555d),_0x7ff8b3=_0x28c52b[_0x1a907f],_0x2444ea=_0x3fd6ac[_0xb8555d],Array['isArray'](_0x2444ea)&&(_0x7ff8b3=_0x2444ea[0x1],_0x2444ea=_0x3fd6ac[_0xb8555d]=_0x2444ea[0x0]),_0xb8555d!==_0x1a907f&&(_0x3fd6ac[_0x1a907f]=_0x2444ea,delete _0x3fd6ac[_0xb8555d]),_0x410126=_0x36a913['cssHooks'][_0x1a907f],_0x410126&&'expand'in _0x410126){
for(_0xb8555d in(_0x2444ea=_0x410126['expand'](_0x2444ea),delete _0x3fd6ac[_0x1a907f],_0x2444ea))_0xb8555d in _0x3fd6ac||(_0x3fd6ac[_0xb8555d]=_0x2444ea[_0xb8555d],_0x28c52b[_0xb8555d]=_0x7ff8b3);

}else _0x28c52b[_0x1a907f]=_0x7ff8b3;
for(;
_0x53c127<_0x2fb184;
_0x53c127++)if(_0xb8555d=_0x59b1a8['prefilters'][_0x53c127]['call'](_0x5e79bf,_0x386902,_0x3fd6ac,_0x5e79bf['opts']))return _0x36a913['isFunction'](_0xb8555d['stop'])&&(_0x36a913['_queueHooks'](_0x5e79bf['elem'],_0x5e79bf['opts']['queue'])['stop']=_0x36a913['proxy'](_0xb8555d['stop'],_0xb8555d)),_0xb8555d;
return _0x36a913['map'](_0x3fd6ac,_0x356837,_0x5e79bf),_0x36a913['isFunction'](_0x5e79bf['opts']['start'])&&_0x5e79bf['opts']['start']['call'](_0x386902,_0x5e79bf),_0x5e79bf['progress'](_0x5e79bf['opts']['progress'])['done'](_0x5e79bf['opts']['done'],_0x5e79bf['opts']['complete'])['fail'](_0x5e79bf['opts']['fail'])['always'](_0x5e79bf['opts']['always']),_0x36a913['fx']['timer'](_0x36a913['extend'](_0x1f794d,{
'elem':_0x386902,'anim':_0x5e79bf,'queue':_0x5e79bf['opts']['queue']
})),_0x5e79bf;

}function _0x29fd01(_0x223f05){
return(_0x223f05['match'](_0x2200bf)||[])['join']('\x20');

}function _0x51f1e8(_0x3cf007){
return _0x3cf007['getAttribute']&&_0x3cf007['getAttribute']('class')||'';

}function _0x5e8a38(_0x27ed5e,_0x5dd1bf,_0x336bdb,_0x44cf49){
var _0x233936;
if(Array['isArray'](_0x5dd1bf))_0x36a913['each'](_0x5dd1bf,function(_0x54e709,_0x25affd){
_0x336bdb||_0x102a38['test'](_0x27ed5e)?_0x44cf49(_0x27ed5e,_0x25affd):_0x5e8a38(_0x27ed5e+'['+('object'==typeof _0x25affd&&null!=_0x25affd?_0x54e709:'')+']',_0x25affd,_0x336bdb,_0x44cf49);

});
else{
if(_0x336bdb||'object'!==_0x36a913['type'](_0x5dd1bf))_0x44cf49(_0x27ed5e,_0x5dd1bf);
else{
for(_0x233936 in _0x5dd1bf)_0x5e8a38(_0x27ed5e+'['+_0x233936+']',_0x5dd1bf[_0x233936],_0x336bdb,_0x44cf49);

}
}
}function _0x30a549(_0x1af204){
return function(_0x54bea0,_0xd03dfd){
'string'!=typeof _0x54bea0&&(_0xd03dfd=_0x54bea0,_0x54bea0='*');
var _0xfba628,_0x4ef791=0x0,_0xd39323=_0x54bea0['toLowerCase']()['match'](_0x2200bf)||[];
if(_0x36a913['isFunction'](_0xd03dfd)){
for(;
_0xfba628=_0xd39323[_0x4ef791++];
)'+'===_0xfba628[0x0]?(_0xfba628=_0xfba628['slice'](0x1)||'*',(_0x1af204[_0xfba628]=_0x1af204[_0xfba628]||[])['unshift'](_0xd03dfd)):(_0x1af204[_0xfba628]=_0x1af204[_0xfba628]||[])['push'](_0xd03dfd);

}
};

}function _0x1e0d52(_0x217d9f,_0x2e187c,_0x4f131f,_0x832aee){
function _0x21137d(_0x2f6f6b){
var _0x9996c6;
return _0x4927ce[_0x2f6f6b]=!0x0,_0x36a913['each'](_0x217d9f[_0x2f6f6b]||[],function(_0x43e659,_0x49299f){
var _0x54a557=_0x49299f(_0x2e187c,_0x4f131f,_0x832aee);
return'string'!=typeof _0x54a557||_0x3aa9f8||_0x4927ce[_0x54a557]?_0x3aa9f8?!(_0x9996c6=_0x54a557):void 0x0:(_0x2e187c['dataTypes']['unshift'](_0x54a557),_0x21137d(_0x54a557),!0x1);

}),_0x9996c6;

}var _0x4927ce={

},_0x3aa9f8=_0x217d9f===_0x3735fd;
return _0x21137d(_0x2e187c['dataTypes'][0x0])||!_0x4927ce['*']&&_0x21137d('*');

}function _0x27f145(_0x59f7be,_0x4e7922){
var _0x42077e,_0x57715f,_0x2464ab=_0x36a913['ajaxSettings']['flatOptions']||{

};
for(_0x42077e in _0x4e7922)void 0x0!==_0x4e7922[_0x42077e]&&((_0x2464ab[_0x42077e]?_0x59f7be:_0x57715f||(_0x57715f={

}))[_0x42077e]=_0x4e7922[_0x42077e]);
return _0x57715f&&_0x36a913['extend'](!0x0,_0x59f7be,_0x57715f),_0x59f7be;

}var _0x317f2a=[],_0x4ec673=_0x295c81['document'],_0x365572=Object['getPrototypeOf'],_0x41639a=_0x317f2a['slice'],_0x34a959=_0x317f2a['concat'],_0x24350d=_0x317f2a['push'],_0x313e65=_0x317f2a['indexOf'],_0x437708={

},_0xc5668e=_0x437708['toString'],_0x3f0661=_0x437708['hasOwnProperty'],_0x2c6185=_0x3f0661['toString'],_0xc2823d=_0x2c6185['call'](Object),_0x2222ad={

},_0x36a913=function(_0x4a1acc,_0x3aa143){
return new _0x36a913['fn']['init'](_0x4a1acc,_0x3aa143);

},_0x288715=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x3e6654=/^-ms-/,_0x1936e=/-([a-z])/g,_0x2731f0=function(_0x3f53b8,_0x3e413a){
return _0x3e413a['toUpperCase']();

};
_0x36a913['fn']=_0x36a913['prototype']={
'jquery':'3.2.1','constructor':_0x36a913,'length':0x0,'toArray':function(){
return _0x41639a['call'](this);

},'get':function(_0x10eae8){
return null==_0x10eae8?_0x41639a['call'](this):0x0>_0x10eae8?this[_0x10eae8+this['length']]:this[_0x10eae8];

},'pushStack':function(_0x47e063){
return _0x47e063=_0x36a913['merge'](this['constructor'](),_0x47e063),(_0x47e063['prevObject']=this,_0x47e063);

},'each':function(_0x54298c){
return _0x36a913['each'](this,_0x54298c);

},'map':function(_0x27a289){
return this['pushStack'](_0x36a913['map'](this,function(_0x3c8070,_0x262068){
return _0x27a289['call'](_0x3c8070,_0x262068,_0x3c8070);

}));

},'slice':function(){
return this['pushStack'](_0x41639a['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x59fb8c){
var _0x1b9bed=this['length'];
return _0x59fb8c=+_0x59fb8c+(0x0>_0x59fb8c?_0x1b9bed:0x0),this['pushStack'](0x0<=_0x59fb8c&&_0x59fb8c<_0x1b9bed?[this[_0x59fb8c]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x24350d,'sort':_0x317f2a['sort'],'splice':_0x317f2a['splice']
},_0x36a913['extend']=_0x36a913['fn']['extend']=function(){
var _0x30574a,_0x214154,_0x441409,_0x1b2ee3,_0x20112c,_0x408226,_0x565d0d=arguments[0x0]||{

},_0x24d0b4=0x1,_0x3eb33a=arguments['length'],_0x256b03=!0x1;
'boolean'==typeof _0x565d0d&&(_0x256b03=_0x565d0d,_0x565d0d=arguments[_0x24d0b4]||{

},_0x24d0b4++),'object'==typeof _0x565d0d||_0x36a913['isFunction'](_0x565d0d)||(_0x565d0d={

});
for(_0x24d0b4===_0x3eb33a&&(_0x565d0d=this,_0x24d0b4--);
_0x24d0b4<_0x3eb33a;
_0x24d0b4++)if(null!=(_0x30574a=arguments[_0x24d0b4])){
for(_0x214154 in _0x30574a)_0x441409=_0x565d0d[_0x214154],_0x1b2ee3=_0x30574a[_0x214154],_0x565d0d!==_0x1b2ee3&&(_0x256b03&&_0x1b2ee3&&(_0x36a913['isPlainObject'](_0x1b2ee3)||(_0x20112c=Array['isArray'](_0x1b2ee3)))?(_0x20112c?(_0x20112c=!0x1,_0x408226=_0x441409&&Array['isArray'](_0x441409)?_0x441409:[]):_0x408226=_0x441409&&_0x36a913['isPlainObject'](_0x441409)?_0x441409:{

},_0x565d0d[_0x214154]=_0x36a913['extend'](_0x256b03,_0x408226,_0x1b2ee3)):void 0x0!==_0x1b2ee3&&(_0x565d0d[_0x214154]=_0x1b2ee3));

}return _0x565d0d;

},_0x36a913['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x5b4bbd){
throw Error(_0x5b4bbd);

},'noop':function(){

},'isFunction':function(_0x3bf1c1){
return'function'===_0x36a913['type'](_0x3bf1c1);

},'isWindow':function(_0x389e24){
return null!=_0x389e24&&_0x389e24===_0x389e24['window'];

},'isNumeric':function(_0x9c0397){
var _0x3f743=_0x36a913['type'](_0x9c0397);
return('number'===_0x3f743||'string'===_0x3f743)&&!isNaN(_0x9c0397-parseFloat(_0x9c0397));

},'isPlainObject':function(_0x5dfd8a){
var _0x1350b7,_0x5a05d6;
return!(!_0x5dfd8a||'[object\x20Object]'!==_0xc5668e['call'](_0x5dfd8a))&&(!(_0x1350b7=_0x365572(_0x5dfd8a))||(_0x5a05d6=_0x3f0661['call'](_0x1350b7,'constructor')&&_0x1350b7['constructor'],'function'==typeof _0x5a05d6&&_0x2c6185['call'](_0x5a05d6)===_0xc2823d));

},'isEmptyObject':function(_0x1a11d0){
for(var _0x4ab37a in _0x1a11d0)return!0x1;
return!0x0;

},'type':function(_0x1c8a41){
return null==_0x1c8a41?_0x1c8a41+'':'object'==typeof _0x1c8a41||'function'==typeof _0x1c8a41?_0x437708[_0xc5668e['call'](_0x1c8a41)]||'object':typeof _0x1c8a41;

},'globalEval':function(_0x245008){
_0x37bafd(_0x245008);

},'camelCase':function(_0x50153d){
return _0x50153d['replace'](_0x3e6654,'ms-')['replace'](_0x1936e,_0x2731f0);

},'each':function(_0x2ea282,_0x426cb0){
var _0x16614b,_0x442bbb=0x0;
if(_0x1bcfa2(_0x2ea282)){
for(_0x16614b=_0x2ea282['length'];
_0x442bbb<_0x16614b&&!0x1!==_0x426cb0['call'](_0x2ea282[_0x442bbb],_0x442bbb,_0x2ea282[_0x442bbb]);
_0x442bbb++);

}else{
for(_0x442bbb in _0x2ea282)if(!0x1===_0x426cb0['call'](_0x2ea282[_0x442bbb],_0x442bbb,_0x2ea282[_0x442bbb]))break;

}return _0x2ea282;

},'trim':function(_0x214854){
return null==_0x214854?'':(_0x214854+'')['replace'](_0x288715,'');

},'makeArray':function(_0x2db01a,_0x4c0bf6){
var _0x111674=_0x4c0bf6||[];
return null!=_0x2db01a&&(_0x1bcfa2(Object(_0x2db01a))?_0x36a913['merge'](_0x111674,'string'==typeof _0x2db01a?[_0x2db01a]:_0x2db01a):_0x24350d['call'](_0x111674,_0x2db01a)),_0x111674;

},'inArray':function(_0x2d90cf,_0x584127,_0x908d3d){
return null==_0x584127?-0x1:_0x313e65['call'](_0x584127,_0x2d90cf,_0x908d3d);

},'merge':function(_0x11780d,_0x5dfa15){
for(var _0x1819f2=+_0x5dfa15['length'],_0x565aa4=0x0,_0x1b6cba=_0x11780d['length'];
_0x565aa4<_0x1819f2;
_0x565aa4++)_0x11780d[_0x1b6cba++]=_0x5dfa15[_0x565aa4];
return _0x11780d['length']=_0x1b6cba,_0x11780d;

},'grep':function(_0x302539,_0x133091,_0x223295){
for(var _0x4ef495=[],_0x166ec6=0x0,_0x4c0cef=_0x302539['length'],_0x58a9e8=!_0x223295;
_0x166ec6<_0x4c0cef;
_0x166ec6++)_0x223295=!_0x133091(_0x302539[_0x166ec6],_0x166ec6),_0x223295!==_0x58a9e8&&_0x4ef495['push'](_0x302539[_0x166ec6]);
return _0x4ef495;

},'map':function(_0x422915,_0x448cdc,_0x5c9855){
var _0x5afa00,_0x276b3d,_0x570e9e=0x0,_0x3eb238=[];
if(_0x1bcfa2(_0x422915)){
for(_0x5afa00=_0x422915['length'];
_0x570e9e<_0x5afa00;
_0x570e9e++)_0x276b3d=_0x448cdc(_0x422915[_0x570e9e],_0x570e9e,_0x5c9855),null!=_0x276b3d&&_0x3eb238['push'](_0x276b3d);

}else{
for(_0x570e9e in _0x422915)_0x276b3d=_0x448cdc(_0x422915[_0x570e9e],_0x570e9e,_0x5c9855),null!=_0x276b3d&&_0x3eb238['push'](_0x276b3d);

}return _0x34a959['apply']([],_0x3eb238);

},'guid':0x1,'proxy':function(_0x3819e6,_0x59a4af){
var _0x5cd905,_0x3cf06e,_0x3b66d8;
if('string'==typeof _0x59a4af&&(_0x5cd905=_0x3819e6[_0x59a4af],_0x59a4af=_0x3819e6,_0x3819e6=_0x5cd905),_0x36a913['isFunction'](_0x3819e6))return _0x3cf06e=_0x41639a['call'](arguments,0x2),_0x3b66d8=function(){
return _0x3819e6['apply'](_0x59a4af||this,_0x3cf06e['concat'](_0x41639a['call'](arguments)));

},_0x3b66d8['guid']=_0x3819e6['guid']=_0x3819e6['guid']||_0x36a913['guid']++,_0x3b66d8;

},'now':Date['now'],'support':_0x2222ad
}),'function'==typeof Symbol&&(_0x36a913['fn'][Symbol['iterator']]=_0x317f2a[Symbol['iterator']]),_0x36a913['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x150414,_0x230cf7){
_0x437708['[object\x20'+_0x230cf7+']']=_0x230cf7['toLowerCase']();

});
var _0x4c1e84,_0x8a8f1a=_0x295c81,_0x2b97f6=function(_0x16b19f,_0x35f3a2,_0x2bdd3c,_0x1d8da5){
var _0x866e5,_0x42962c,_0x50de73,_0x1a7218,_0x596d89,_0x137ae4=_0x35f3a2&&_0x35f3a2['ownerDocument'],_0x30d7d3=_0x35f3a2?_0x35f3a2['nodeType']:0x9;
if(_0x2bdd3c=_0x2bdd3c||[],'string'!=typeof _0x16b19f||!_0x16b19f||0x1!==_0x30d7d3&&0x9!==_0x30d7d3&&0xb!==_0x30d7d3)return _0x2bdd3c;
if(!_0x1d8da5&&((_0x35f3a2?_0x35f3a2['ownerDocument']||_0x35f3a2:_0x5d5136)!==_0x2fb584&&_0x5c1f85(_0x35f3a2),_0x35f3a2=_0x35f3a2||_0x2fb584,_0x303d5b)){
if(0xb!==_0x30d7d3&&(_0x1a7218=_0x2c7b61['exec'](_0x16b19f))){
if(_0x866e5=_0x1a7218[0x1]){
if(0x9===_0x30d7d3){
if(!(_0x42962c=_0x35f3a2['getElementById'](_0x866e5)))return _0x2bdd3c;
if(_0x42962c['id']===_0x866e5)return _0x2bdd3c['push'](_0x42962c),_0x2bdd3c;

}else{
if(_0x137ae4&&(_0x42962c=_0x137ae4['getElementById'](_0x866e5))&&_0x3a0b0e(_0x35f3a2,_0x42962c)&&_0x42962c['id']===_0x866e5)return _0x2bdd3c['push'](_0x42962c),_0x2bdd3c;

}
}else{
if(_0x1a7218[0x2])return _0xfaf559['apply'](_0x2bdd3c,_0x35f3a2['getElementsByTagName'](_0x16b19f)),_0x2bdd3c;
if((_0x866e5=_0x1a7218[0x3])&&_0x50e301['getElementsByClassName']&&_0x35f3a2['getElementsByClassName'])return _0xfaf559['apply'](_0x2bdd3c,_0x35f3a2['getElementsByClassName'](_0x866e5)),_0x2bdd3c;

}
}if(_0x50e301['qsa']&&!_0x568494[_0x16b19f+'\x20']&&(!_0x54360b||!_0x54360b['test'](_0x16b19f))){
if(0x1!==_0x30d7d3)_0x137ae4=_0x35f3a2,_0x596d89=_0x16b19f;
else{
if('object'!==_0x35f3a2['nodeName']['toLowerCase']()){
(_0x50de73=_0x35f3a2['getAttribute']('id'))?_0x50de73=_0x50de73['replace'](_0x5679d1,_0xb7c397):_0x35f3a2['setAttribute']('id',_0x50de73=_0x55c599),_0x42962c=_0x8d071(_0x16b19f);
for(_0x866e5=_0x42962c['length'];
_0x866e5--;
)_0x42962c[_0x866e5]='#'+_0x50de73+'\x20'+_0x1d03b5(_0x42962c[_0x866e5]);
_0x596d89=_0x42962c['join'](','),_0x137ae4=_0x3281dc['test'](_0x16b19f)&&_0x2c5056(_0x35f3a2['parentNode'])||_0x35f3a2;

}
}if(_0x596d89)try{
return _0xfaf559['apply'](_0x2bdd3c,_0x137ae4['querySelectorAll'](_0x596d89)),_0x2bdd3c;

}catch(_0x4a99b1){

}finally{
_0x50de73===_0x55c599&&_0x35f3a2['removeAttribute']('id');

}
}
}return _0x2134a0(_0x16b19f['replace'](_0x1491bf,'$1'),_0x35f3a2,_0x2bdd3c,_0x1d8da5);

},_0x5eefab=function(){
function _0x398ae3(_0x5b4fc4,_0x1580b2){
return _0xd78c96['push'](_0x5b4fc4+'\x20')>_0x46363d['cacheLength']&&delete _0x398ae3[_0xd78c96['shift']()],_0x398ae3[_0x5b4fc4+'\x20']=_0x1580b2;

}var _0xd78c96=[];
return _0x398ae3;

},_0x2a2859=function(_0x53c0d4){
return _0x53c0d4[_0x55c599]=!0x0,_0x53c0d4;

},_0x34ab25=function(_0x164a7b){
var _0x5eb94e=_0x2fb584['createElement']('fieldset');
try{
return!!_0x164a7b(_0x5eb94e);

}catch(_0x301ef1){
return!0x1;

}finally{
_0x5eb94e['parentNode']&&_0x5eb94e['parentNode']['removeChild'](_0x5eb94e);

}
},_0x58e73b=function(_0x428461,_0x27c67a){
for(var _0x43555b=_0x428461['split']('|'),_0x4f23f6=_0x43555b['length'];
_0x4f23f6--;
)_0x46363d['attrHandle'][_0x43555b[_0x4f23f6]]=_0x27c67a;

},_0x59ab4d=function(_0x280e76,_0x479469){
var _0x3a4496=_0x479469&&_0x280e76,_0x1ffcb7=_0x3a4496&&0x1===_0x280e76['nodeType']&&0x1===_0x479469['nodeType']&&_0x280e76['sourceIndex']-_0x479469['sourceIndex'];
if(_0x1ffcb7)return _0x1ffcb7;
if(_0x3a4496){
for(;
_0x3a4496=_0x3a4496['nextSibling'];
)if(_0x3a4496===_0x479469)return-0x1;

}return _0x280e76?0x1:-0x1;

},_0x5c95b8=function(_0x45b0e7){
return function(_0x27d159){
return'input'===_0x27d159['nodeName']['toLowerCase']()&&_0x27d159['type']===_0x45b0e7;

};

},_0x5e3256=function(_0x35d308){
return function(_0x25fe49){
var _0xf0265f=_0x25fe49['nodeName']['toLowerCase']();
return('input'===_0xf0265f||'button'===_0xf0265f)&&_0x25fe49['type']===_0x35d308;

};

},_0x4d54b2=function(_0x2be6e5){
return function(_0x51d925){
return'form'in _0x51d925?_0x51d925['parentNode']&&!0x1===_0x51d925['disabled']?'label'in _0x51d925?'label'in _0x51d925['parentNode']?_0x51d925['parentNode']['disabled']===_0x2be6e5:_0x51d925['disabled']===_0x2be6e5:_0x51d925['isDisabled']===_0x2be6e5||_0x51d925['isDisabled']!==!_0x2be6e5&&_0x3eb7ac(_0x51d925)===_0x2be6e5:_0x51d925['disabled']===_0x2be6e5:'label'in _0x51d925&&_0x51d925['disabled']===_0x2be6e5;

};

},_0x43f3af=function(_0x402c99){
return _0x2a2859(function(_0x2447bc){
return _0x2447bc=+_0x2447bc,_0x2a2859(function(_0x43533e,_0x46bf84){
for(var _0x3e8a55,_0xe8177c=_0x402c99([],_0x43533e['length'],_0x2447bc),_0x3c0a95=_0xe8177c['length'];
_0x3c0a95--;
)_0x43533e[_0x3e8a55=_0xe8177c[_0x3c0a95]]&&(_0x43533e[_0x3e8a55]=!(_0x46bf84[_0x3e8a55]=_0x43533e[_0x3e8a55]));

});

});

},_0x2c5056=function(_0x4a2720){
return _0x4a2720&&'undefined'!=typeof _0x4a2720['getElementsByTagName']&&_0x4a2720;

},_0x47e609=function(){

},_0x1d03b5=function(_0xca8a54){
for(var _0x4063df=0x0,_0x1d23f9=_0xca8a54['length'],_0x47cfce='';
_0x4063df<_0x1d23f9;
_0x4063df++)_0x47cfce+=_0xca8a54[_0x4063df]['value'];
return _0x47cfce;

},_0x242e2f=function(_0x4cecdb,_0x439c17,_0x52611f){
var _0x18825d=_0x439c17['dir'],_0x18a37e=_0x439c17['next'],_0x2718e8=_0x18a37e||_0x18825d,_0x1de9fe=_0x52611f&&'parentNode'===_0x2718e8,_0x5e4c6e=_0x3b0c95++;
return _0x439c17['first']?function(_0x1b195d,_0x33cc0e,_0x56b32c){
for(;
_0x1b195d=_0x1b195d[_0x18825d];
)if(0x1===_0x1b195d['nodeType']||_0x1de9fe)return _0x4cecdb(_0x1b195d,_0x33cc0e,_0x56b32c);
return!0x1;

}:function(_0xd28e30,_0x1a4227,_0x1c8164){
var _0x21313a,_0x28e7d0,_0x3481c3,_0x2a34ff=[_0x25b03f,_0x5e4c6e];
if(_0x1c8164)for(;
_0xd28e30=_0xd28e30[_0x18825d];
){
if((0x1===_0xd28e30['nodeType']||_0x1de9fe)&&_0x4cecdb(_0xd28e30,_0x1a4227,_0x1c8164))return!0x0;

}else{
for(;
_0xd28e30=_0xd28e30[_0x18825d];
)if(0x1===_0xd28e30['nodeType']||_0x1de9fe){
if(_0x3481c3=_0xd28e30[_0x55c599]||(_0xd28e30[_0x55c599]={

}),_0x28e7d0=_0x3481c3[_0xd28e30['uniqueID']]||(_0x3481c3[_0xd28e30['uniqueID']]={

}),_0x18a37e&&_0x18a37e===_0xd28e30['nodeName']['toLowerCase']())_0xd28e30=_0xd28e30[_0x18825d]||_0xd28e30;
else{
if((_0x21313a=_0x28e7d0[_0x2718e8])&&_0x21313a[0x0]===_0x25b03f&&_0x21313a[0x1]===_0x5e4c6e)return _0x2a34ff[0x2]=_0x21313a[0x2];
if(_0x28e7d0[_0x2718e8]=_0x2a34ff,_0x2a34ff[0x2]=_0x4cecdb(_0xd28e30,_0x1a4227,_0x1c8164))return!0x0;

}
}
}return!0x1;

};

},_0x2d093d=function(_0xb3bab1){
return 0x1<_0xb3bab1['length']?function(_0x4f695f,_0x2b10f3,_0x32f06e){
for(var _0x3a1f42=_0xb3bab1['length'];
_0x3a1f42--;
)if(!_0xb3bab1[_0x3a1f42](_0x4f695f,_0x2b10f3,_0x32f06e))return!0x1;
return!0x0;

}:_0xb3bab1[0x0];

},_0xb2eb99=function(_0x434c0b,_0x1547da,_0x3fc0ec,_0x343663,_0x5125d8){
for(var _0x7ee2cc,_0x3b795e=[],_0x3232bd=0x0,_0x5bcc71=_0x434c0b['length'],_0x1ca987=null!=_0x1547da;
_0x3232bd<_0x5bcc71;
_0x3232bd++)(_0x7ee2cc=_0x434c0b[_0x3232bd])&&(_0x3fc0ec&&!_0x3fc0ec(_0x7ee2cc,_0x343663,_0x5125d8)||(_0x3b795e['push'](_0x7ee2cc),_0x1ca987&&_0x1547da['push'](_0x3232bd)));
return _0x3b795e;

},_0x26af87=function(_0x3a2dd2,_0x221def,_0x5895cb,_0x1df87d,_0x4faadd,_0x197c59){
return _0x1df87d&&!_0x1df87d[_0x55c599]&&(_0x1df87d=_0x26af87(_0x1df87d)),_0x4faadd&&!_0x4faadd[_0x55c599]&&(_0x4faadd=_0x26af87(_0x4faadd,_0x197c59)),_0x2a2859(function(_0x34bbf7,_0xb9274,_0x7b5b1d,_0x529363){
var _0x235ab7,_0x1e43b3,_0x2a42a7=[],_0x4b4916=[],_0x199eab=_0xb9274['length'],_0x571fd6;
if(!(_0x571fd6=_0x34bbf7)){
_0x571fd6=_0x221def||'*';
for(var _0x3812e7=_0x7b5b1d['nodeType']?[_0x7b5b1d]:_0x7b5b1d,_0x1ec469=[],_0x3a7d31=0x0,_0x84c7e9=_0x3812e7['length'];
_0x3a7d31<_0x84c7e9;
_0x3a7d31++)_0x2b97f6(_0x571fd6,_0x3812e7[_0x3a7d31],_0x1ec469);
_0x571fd6=_0x1ec469;

}_0x571fd6=!_0x3a2dd2||!_0x34bbf7&&_0x221def?_0x571fd6:_0xb2eb99(_0x571fd6,_0x2a42a7,_0x3a2dd2,_0x7b5b1d,_0x529363),_0x3812e7=_0x5895cb?_0x4faadd||(_0x34bbf7?_0x3a2dd2:_0x199eab||_0x1df87d)?[]:_0xb9274:_0x571fd6;
if(_0x5895cb&&_0x5895cb(_0x571fd6,_0x3812e7,_0x7b5b1d,_0x529363),_0x1df87d){
_0x235ab7=_0xb2eb99(_0x3812e7,_0x4b4916),_0x1df87d(_0x235ab7,[],_0x7b5b1d,_0x529363);
for(_0x7b5b1d=_0x235ab7['length'];
_0x7b5b1d--;
)(_0x1e43b3=_0x235ab7[_0x7b5b1d])&&(_0x3812e7[_0x4b4916[_0x7b5b1d]]=!(_0x571fd6[_0x4b4916[_0x7b5b1d]]=_0x1e43b3));

}if(_0x34bbf7){
if(_0x4faadd||_0x3a2dd2){
if(_0x4faadd){
_0x235ab7=[];
for(_0x7b5b1d=_0x3812e7['length'];
_0x7b5b1d--;
)(_0x1e43b3=_0x3812e7[_0x7b5b1d])&&_0x235ab7['push'](_0x571fd6[_0x7b5b1d]=_0x1e43b3);
_0x4faadd(null,_0x3812e7=[],_0x235ab7,_0x529363);

}for(_0x7b5b1d=_0x3812e7['length'];
_0x7b5b1d--;
)(_0x1e43b3=_0x3812e7[_0x7b5b1d])&&-0x1<(_0x235ab7=_0x4faadd?_0x37e8c4(_0x34bbf7,_0x1e43b3):_0x2a42a7[_0x7b5b1d])&&(_0x34bbf7[_0x235ab7]=!(_0xb9274[_0x235ab7]=_0x1e43b3));

}
}else _0x3812e7=_0xb2eb99(_0x3812e7===_0xb9274?_0x3812e7['splice'](_0x199eab,_0x3812e7['length']):_0x3812e7),_0x4faadd?_0x4faadd(null,_0xb9274,_0x3812e7,_0x529363):_0xfaf559['apply'](_0xb9274,_0x3812e7);

});

},_0x2b1b3e=function(_0x30d06d){
var _0x5f495c,_0x1b1fd4,_0x34aafd,_0x11c240=_0x30d06d['length'],_0x24076c=_0x46363d['relative'][_0x30d06d[0x0]['type']];
_0x1b1fd4=_0x24076c||_0x46363d['relative']['\x20'];
for(var _0xb79f4f=_0x24076c?0x1:0x0,_0x1ec4d5=_0x242e2f(function(_0x55b86e){
return _0x55b86e===_0x5f495c;

},_0x1b1fd4,!0x0),_0xb25a93=_0x242e2f(function(_0x503c6c){
return-0x1<_0x37e8c4(_0x5f495c,_0x503c6c);

},_0x1b1fd4,!0x0),_0x4830f9=[function(_0x129f61,_0x10c478,_0x57236c){
return _0x129f61=!_0x24076c&&(_0x57236c||_0x10c478!==_0xb5720b)||((_0x5f495c=_0x10c478)['nodeType']?_0x1ec4d5(_0x129f61,_0x10c478,_0x57236c):_0xb25a93(_0x129f61,_0x10c478,_0x57236c)),(_0x5f495c=null,_0x129f61);

}];
_0xb79f4f<_0x11c240;
_0xb79f4f++)if(_0x1b1fd4=_0x46363d['relative'][_0x30d06d[_0xb79f4f]['type']])_0x4830f9=[_0x242e2f(_0x2d093d(_0x4830f9),_0x1b1fd4)];
else{
if(_0x1b1fd4=_0x46363d['filter'][_0x30d06d[_0xb79f4f]['type']]['apply'](null,_0x30d06d[_0xb79f4f]['matches']),_0x1b1fd4[_0x55c599]){
for(_0x34aafd=++_0xb79f4f;
_0x34aafd<_0x11c240&&!_0x46363d['relative'][_0x30d06d[_0x34aafd]['type']];
_0x34aafd++);
return _0x26af87(0x1<_0xb79f4f&&_0x2d093d(_0x4830f9),0x1<_0xb79f4f&&_0x1d03b5(_0x30d06d['slice'](0x0,_0xb79f4f-0x1)['concat']({
'value':'\x20'===_0x30d06d[_0xb79f4f-0x2]['type']?'*':''
}))['replace'](_0x1491bf,'$1'),_0x1b1fd4,_0xb79f4f<_0x34aafd&&_0x2b1b3e(_0x30d06d['slice'](_0xb79f4f,_0x34aafd)),_0x34aafd<_0x11c240&&_0x2b1b3e(_0x30d06d=_0x30d06d['slice'](_0x34aafd)),_0x34aafd<_0x11c240&&_0x1d03b5(_0x30d06d));

}_0x4830f9['push'](_0x1b1fd4);

}return _0x2d093d(_0x4830f9);

},_0x2e2281,_0x50e301,_0x46363d,_0x21c3f8,_0x53e893,_0x8d071,_0x637551,_0x2134a0,_0xb5720b,_0x5e647d,_0x9c4f76,_0x5c1f85,_0x2fb584,_0x39350b,_0x303d5b,_0x54360b,_0x37eb7b,_0x4acc2c,_0x3a0b0e,_0x55c599='sizzle'+0x1*new Date(),_0x5d5136=_0x8a8f1a['document'],_0x25b03f=0x0,_0x3b0c95=0x0,_0x237c28=_0x5eefab(),_0x24679b=_0x5eefab(),_0x568494=_0x5eefab(),_0x19cc0e=function(_0x3d8c10,_0x3fae18){
return _0x3d8c10===_0x3fae18&&(_0x9c4f76=!0x0),0x0;

},_0x532251={

}['hasOwnProperty'],_0x355042=[],_0x3f5ef0=_0x355042['pop'],_0x44266a=_0x355042['push'],_0xfaf559=_0x355042['push'],_0x54d188=_0x355042['slice'],_0x37e8c4=function(_0xdcb485,_0x9abf0){
for(var _0x231987=0x0,_0x1c651a=_0xdcb485['length'];
_0x231987<_0x1c651a;
_0x231987++)if(_0xdcb485[_0x231987]===_0x9abf0)return _0x231987;
return-0x1;

},_0x5b0594=/[\x20\t\r\n\f]+/g,_0x1491bf=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x134be4=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x5488fd=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x5e89d8=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0xeeb9e5=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x316174=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x1abda1={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x1cf834=/^(?:input|select|textarea|button)$/i,_0x6be0d2=/^h\d$/i,_0x30a861=/^[^{
]+\{
\s*\[native \w/,_0x2c7b61=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x3281dc=/[+~]/,_0x2e93de=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x3f6207=function(_0x596c17,_0x69e85c,_0x51a361){
return _0x596c17='0x'+_0x69e85c-0x10000,_0x596c17!==_0x596c17||_0x51a361?_0x69e85c:0x0>_0x596c17?String['fromCharCode'](_0x596c17+0x10000):String['fromCharCode'](_0x596c17>>0xa|0xd800,0x3ff&_0x596c17|0xdc00);

},_0x5679d1=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0xb7c397=function(_0x48bcfe,_0x9f9701){
return _0x9f9701?'\x00'===_0x48bcfe?'�':_0x48bcfe['slice'](0x0,-0x1)+'\x5c'+_0x48bcfe['charCodeAt'](_0x48bcfe['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x48bcfe;

},_0x529589=function(){
_0x5c1f85();

},_0x3eb7ac=_0x242e2f(function(_0x56ceae){
return!0x0===_0x56ceae['disabled']&&('form'in _0x56ceae||'label'in _0x56ceae);

},{
'dir':'parentNode','next':'legend'
});
try{
_0xfaf559['apply'](_0x355042=_0x54d188['call'](_0x5d5136['childNodes']),_0x5d5136['childNodes']),_0x355042[_0x5d5136['childNodes']['length']]['nodeType'];

}catch(_0x380fbd){
_0xfaf559={
'apply':_0x355042['length']?function(_0x5ee6d6,_0x36fcb7){
_0x44266a['apply'](_0x5ee6d6,_0x54d188['call'](_0x36fcb7));

}:function(_0x115423,_0x1803c6){
for(var _0x2bc63d=_0x115423['length'],_0x13b425=0x0;
_0x115423[_0x2bc63d++]=_0x1803c6[_0x13b425++];
);
_0x115423['length']=_0x2bc63d-0x1;

}
};

}_0x50e301=_0x2b97f6['support']={

},_0x53e893=_0x2b97f6['isXML']=function(_0x2dc3b7){
return _0x2dc3b7=_0x2dc3b7&&(_0x2dc3b7['ownerDocument']||_0x2dc3b7)['documentElement'],!!_0x2dc3b7&&'HTML'!==_0x2dc3b7['nodeName'];

},_0x5c1f85=_0x2b97f6['setDocument']=function(_0x257163){
var _0x1564c6,_0xa21c70;
return _0x257163=_0x257163?_0x257163['ownerDocument']||_0x257163:_0x5d5136,_0x257163!==_0x2fb584&&0x9===_0x257163['nodeType']&&_0x257163['documentElement']?(_0x2fb584=_0x257163,_0x39350b=_0x2fb584['documentElement'],_0x303d5b=!_0x53e893(_0x2fb584),_0x5d5136!==_0x2fb584&&(_0xa21c70=_0x2fb584['defaultView'])&&_0xa21c70['top']!==_0xa21c70&&(_0xa21c70['addEventListener']?_0xa21c70['addEventListener']('unload',_0x529589,!0x1):_0xa21c70['attachEvent']&&_0xa21c70['attachEvent']('onunload',_0x529589)),_0x50e301['attributes']=_0x34ab25(function(_0xcfcb2e){
return _0xcfcb2e['className']='i',!_0xcfcb2e['getAttribute']('className');

}),_0x50e301['getElementsByTagName']=_0x34ab25(function(_0x2aa972){
return _0x2aa972['appendChild'](_0x2fb584['createComment']('')),!_0x2aa972['getElementsByTagName']('*')['length'];

}),_0x50e301['getElementsByClassName']=_0x30a861['test'](_0x2fb584['getElementsByClassName']),_0x50e301['getById']=_0x34ab25(function(_0x490a72){
return _0x39350b['appendChild'](_0x490a72)['id']=_0x55c599,!_0x2fb584['getElementsByName']||!_0x2fb584['getElementsByName'](_0x55c599)['length'];

}),_0x50e301['getById']?(_0x46363d['filter']['ID']=function(_0x2bff14){
var _0x26ec40=_0x2bff14['replace'](_0x2e93de,_0x3f6207);
return function(_0x42603d){
return _0x42603d['getAttribute']('id')===_0x26ec40;

};

},_0x46363d['find']['ID']=function(_0x21ccbb,_0x52384c){
if('undefined'!=typeof _0x52384c['getElementById']&&_0x303d5b){
var _0x16423e=_0x52384c['getElementById'](_0x21ccbb);
return _0x16423e?[_0x16423e]:[];

}
}):(_0x46363d['filter']['ID']=function(_0x51629e){
var _0x3a53f7=_0x51629e['replace'](_0x2e93de,_0x3f6207);
return function(_0x392329){
return(_0x392329='undefined'!=typeof _0x392329['getAttributeNode']&&_0x392329['getAttributeNode']('id'))&&_0x392329['value']===_0x3a53f7;

};

},_0x46363d['find']['ID']=function(_0x430928,_0x2665ca){
if('undefined'!=typeof _0x2665ca['getElementById']&&_0x303d5b){
var _0x3b046d,_0xbbbe18,_0x190b90,_0x1b9ab2=_0x2665ca['getElementById'](_0x430928);
if(_0x1b9ab2){
if(_0x3b046d=_0x1b9ab2['getAttributeNode']('id'),_0x3b046d&&_0x3b046d['value']===_0x430928)return[_0x1b9ab2];
_0x190b90=_0x2665ca['getElementsByName'](_0x430928);
for(_0xbbbe18=0x0;
_0x1b9ab2=_0x190b90[_0xbbbe18++];
)if(_0x3b046d=_0x1b9ab2['getAttributeNode']('id'),_0x3b046d&&_0x3b046d['value']===_0x430928)return[_0x1b9ab2];

}return[];

}
}),_0x46363d['find']['TAG']=_0x50e301['getElementsByTagName']?function(_0x12d459,_0x5428ba){
return'undefined'!=typeof _0x5428ba['getElementsByTagName']?_0x5428ba['getElementsByTagName'](_0x12d459):_0x50e301['qsa']?_0x5428ba['querySelectorAll'](_0x12d459):void 0x0;

}:function(_0x50f153,_0x23110a){
var _0x25c968,_0x12f292=[],_0x2b2bd3=0x0,_0x4ee443=_0x23110a['getElementsByTagName'](_0x50f153);
if('*'===_0x50f153){
for(;
_0x25c968=_0x4ee443[_0x2b2bd3++];
)0x1===_0x25c968['nodeType']&&_0x12f292['push'](_0x25c968);
return _0x12f292;

}return _0x4ee443;

},_0x46363d['find']['CLASS']=_0x50e301['getElementsByClassName']&&function(_0x181d22,_0x245793){
if('undefined'!=typeof _0x245793['getElementsByClassName']&&_0x303d5b)return _0x245793['getElementsByClassName'](_0x181d22);

},_0x37eb7b=[],_0x54360b=[],(_0x50e301['qsa']=_0x30a861['test'](_0x2fb584['querySelectorAll']))&&(_0x34ab25(function(_0x495420){
_0x39350b['appendChild'](_0x495420)['innerHTML']='<a\x20id=\x27'+_0x55c599+'\x27></a><select\x20id=\x27'+_0x55c599+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x495420['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x54360b['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x495420['querySelectorAll']('[selected]')['length']||_0x54360b['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x495420['querySelectorAll']('[id~='+_0x55c599+'-]')['length']||_0x54360b['push']('~='),_0x495420['querySelectorAll'](':checked')['length']||_0x54360b['push'](':checked'),_0x495420['querySelectorAll']('a#'+_0x55c599+'+*')['length']||_0x54360b['push']('.#.+[+~]');

}),_0x34ab25(function(_0x3e4f4e){
_0x3e4f4e['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x26ddc3=_0x2fb584['createElement']('input');
_0x26ddc3['setAttribute']('type','hidden'),_0x3e4f4e['appendChild'](_0x26ddc3)['setAttribute']('name','D'),_0x3e4f4e['querySelectorAll']('[name=d]')['length']&&_0x54360b['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x3e4f4e['querySelectorAll'](':enabled')['length']&&_0x54360b['push'](':enabled',':disabled'),_0x39350b['appendChild'](_0x3e4f4e)['disabled']=!0x0,0x2!==_0x3e4f4e['querySelectorAll'](':disabled')['length']&&_0x54360b['push'](':enabled',':disabled'),_0x3e4f4e['querySelectorAll']('*,:x'),_0x54360b['push'](',.*:');

})),(_0x50e301['matchesSelector']=_0x30a861['test'](_0x4acc2c=_0x39350b['matches']||_0x39350b['webkitMatchesSelector']||_0x39350b['mozMatchesSelector']||_0x39350b['oMatchesSelector']||_0x39350b['msMatchesSelector']))&&_0x34ab25(function(_0x5a5350){
_0x50e301['disconnectedMatch']=_0x4acc2c['call'](_0x5a5350,'*'),_0x4acc2c['call'](_0x5a5350,'[s!=\x27\x27]:x'),_0x37eb7b['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x54360b=_0x54360b['length']&&RegExp(_0x54360b['join']('|')),_0x37eb7b=_0x37eb7b['length']&&RegExp(_0x37eb7b['join']('|')),_0x1564c6=_0x30a861['test'](_0x39350b['compareDocumentPosition']),_0x3a0b0e=_0x1564c6||_0x30a861['test'](_0x39350b['contains'])?function(_0x45140b,_0x3ee23c){
var _0x48453c=0x9===_0x45140b['nodeType']?_0x45140b['documentElement']:_0x45140b,_0xe858be=_0x3ee23c&&_0x3ee23c['parentNode'];
return _0x45140b===_0xe858be||!(!_0xe858be||0x1!==_0xe858be['nodeType']||!(_0x48453c['contains']?_0x48453c['contains'](_0xe858be):_0x45140b['compareDocumentPosition']&&0x10&_0x45140b['compareDocumentPosition'](_0xe858be)));

}:function(_0x3cc0a3,_0x4d32ca){
if(_0x4d32ca){
for(;
_0x4d32ca=_0x4d32ca['parentNode'];
)if(_0x4d32ca===_0x3cc0a3)return!0x0;

}return!0x1;

},_0x19cc0e=_0x1564c6?function(_0x1d4469,_0x334429){
if(_0x1d4469===_0x334429)return _0x9c4f76=!0x0,0x0;
var _0x4d223f=!_0x1d4469['compareDocumentPosition']-!_0x334429['compareDocumentPosition'];
return _0x4d223f?_0x4d223f:(_0x4d223f=(_0x1d4469['ownerDocument']||_0x1d4469)===(_0x334429['ownerDocument']||_0x334429)?_0x1d4469['compareDocumentPosition'](_0x334429):0x1,0x1&_0x4d223f||!_0x50e301['sortDetached']&&_0x334429['compareDocumentPosition'](_0x1d4469)===_0x4d223f?_0x1d4469===_0x2fb584||_0x1d4469['ownerDocument']===_0x5d5136&&_0x3a0b0e(_0x5d5136,_0x1d4469)?-0x1:_0x334429===_0x2fb584||_0x334429['ownerDocument']===_0x5d5136&&_0x3a0b0e(_0x5d5136,_0x334429)?0x1:_0x5e647d?_0x37e8c4(_0x5e647d,_0x1d4469)-_0x37e8c4(_0x5e647d,_0x334429):0x0:0x4&_0x4d223f?-0x1:0x1);

}:function(_0x48be4e,_0x10777a){
if(_0x48be4e===_0x10777a)return _0x9c4f76=!0x0,0x0;
var _0xf26ed3,_0x279dc0=0x0;
_0xf26ed3=_0x48be4e['parentNode'];
var _0x2b59b7=_0x10777a['parentNode'],_0x1ce34b=[_0x48be4e],_0x34dd07=[_0x10777a];
if(!_0xf26ed3||!_0x2b59b7)return _0x48be4e===_0x2fb584?-0x1:_0x10777a===_0x2fb584?0x1:_0xf26ed3?-0x1:_0x2b59b7?0x1:_0x5e647d?_0x37e8c4(_0x5e647d,_0x48be4e)-_0x37e8c4(_0x5e647d,_0x10777a):0x0;
if(_0xf26ed3===_0x2b59b7)return _0x59ab4d(_0x48be4e,_0x10777a);
for(_0xf26ed3=_0x48be4e;
_0xf26ed3=_0xf26ed3['parentNode'];
)_0x1ce34b['unshift'](_0xf26ed3);
for(_0xf26ed3=_0x10777a;
_0xf26ed3=_0xf26ed3['parentNode'];
)_0x34dd07['unshift'](_0xf26ed3);
for(;
_0x1ce34b[_0x279dc0]===_0x34dd07[_0x279dc0];
)_0x279dc0++;
return _0x279dc0?_0x59ab4d(_0x1ce34b[_0x279dc0],_0x34dd07[_0x279dc0]):_0x1ce34b[_0x279dc0]===_0x5d5136?-0x1:_0x34dd07[_0x279dc0]===_0x5d5136?0x1:0x0;

},_0x2fb584):_0x2fb584;

},_0x2b97f6['matches']=function(_0x3715e6,_0x510699){
return _0x2b97f6(_0x3715e6,null,null,_0x510699);

},_0x2b97f6['matchesSelector']=function(_0x5e0fbf,_0x5109d9){
if((_0x5e0fbf['ownerDocument']||_0x5e0fbf)!==_0x2fb584&&_0x5c1f85(_0x5e0fbf),_0x5109d9=_0x5109d9['replace'](_0x5e89d8,'=\x27$1\x27]'),_0x50e301['matchesSelector']&&_0x303d5b&&!_0x568494[_0x5109d9+'\x20']&&(!_0x37eb7b||!_0x37eb7b['test'](_0x5109d9))&&(!_0x54360b||!_0x54360b['test'](_0x5109d9)))try{
var _0x3828d3=_0x4acc2c['call'](_0x5e0fbf,_0x5109d9);
if(_0x3828d3||_0x50e301['disconnectedMatch']||_0x5e0fbf['document']&&0xb!==_0x5e0fbf['document']['nodeType'])return _0x3828d3;

}catch(_0x19d302){

}return 0x0<_0x2b97f6(_0x5109d9,_0x2fb584,null,[_0x5e0fbf])['length'];

},_0x2b97f6['contains']=function(_0xb4bf4b,_0x3d85bc){
return(_0xb4bf4b['ownerDocument']||_0xb4bf4b)!==_0x2fb584&&_0x5c1f85(_0xb4bf4b),_0x3a0b0e(_0xb4bf4b,_0x3d85bc);

},_0x2b97f6['attr']=function(_0x3b3817,_0x196c3d){
(_0x3b3817['ownerDocument']||_0x3b3817)!==_0x2fb584&&_0x5c1f85(_0x3b3817);
var _0x4b5c02=_0x46363d['attrHandle'][_0x196c3d['toLowerCase']()],_0x4b5c02=_0x4b5c02&&_0x532251['call'](_0x46363d['attrHandle'],_0x196c3d['toLowerCase']())?_0x4b5c02(_0x3b3817,_0x196c3d,!_0x303d5b):void 0x0;
return void 0x0!==_0x4b5c02?_0x4b5c02:_0x50e301['attributes']||!_0x303d5b?_0x3b3817['getAttribute'](_0x196c3d):(_0x4b5c02=_0x3b3817['getAttributeNode'](_0x196c3d))&&_0x4b5c02['specified']?_0x4b5c02['value']:null;

},_0x2b97f6['escape']=function(_0x34cd41){
return(_0x34cd41+'')['replace'](_0x5679d1,_0xb7c397);

},_0x2b97f6['error']=function(_0x303ddf){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x303ddf);

},_0x2b97f6['uniqueSort']=function(_0x2c0361){
var _0x85b79b,_0x588b8b=[],_0x10dbe2=0x0,_0xba5a58=0x0;
if(_0x9c4f76=!_0x50e301['detectDuplicates'],_0x5e647d=!_0x50e301['sortStable']&&_0x2c0361['slice'](0x0),_0x2c0361['sort'](_0x19cc0e),_0x9c4f76){
for(;
_0x85b79b=_0x2c0361[_0xba5a58++];
)_0x85b79b===_0x2c0361[_0xba5a58]&&(_0x10dbe2=_0x588b8b['push'](_0xba5a58));
for(;
_0x10dbe2--;
)_0x2c0361['splice'](_0x588b8b[_0x10dbe2],0x1);

}return _0x5e647d=null,_0x2c0361;

},_0x21c3f8=_0x2b97f6['getText']=function(_0x3fe29c){
var _0x49d82c,_0x5e28bd='',_0x4acba6=0x0;
if(_0x49d82c=_0x3fe29c['nodeType']){
if(0x1===_0x49d82c||0x9===_0x49d82c||0xb===_0x49d82c){
if('string'==typeof _0x3fe29c['textContent'])return _0x3fe29c['textContent'];
for(_0x3fe29c=_0x3fe29c['firstChild'];
_0x3fe29c;
_0x3fe29c=_0x3fe29c['nextSibling'])_0x5e28bd+=_0x21c3f8(_0x3fe29c);

}else{
if(0x3===_0x49d82c||0x4===_0x49d82c)return _0x3fe29c['nodeValue'];

}
}else{
for(;
_0x49d82c=_0x3fe29c[_0x4acba6++];
)_0x5e28bd+=_0x21c3f8(_0x49d82c);

}return _0x5e28bd;

},_0x46363d=_0x2b97f6['selectors']={
'cacheLength':0x32,'createPseudo':_0x2a2859,'match':_0x1abda1,'attrHandle':{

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
'ATTR':function(_0x1a0c52){
return _0x1a0c52[0x1]=_0x1a0c52[0x1]['replace'](_0x2e93de,_0x3f6207),_0x1a0c52[0x3]=(_0x1a0c52[0x3]||_0x1a0c52[0x4]||_0x1a0c52[0x5]||'')['replace'](_0x2e93de,_0x3f6207),'~='===_0x1a0c52[0x2]&&(_0x1a0c52[0x3]='\x20'+_0x1a0c52[0x3]+'\x20'),_0x1a0c52['slice'](0x0,0x4);

},'CHILD':function(_0x31607d){
return _0x31607d[0x1]=_0x31607d[0x1]['toLowerCase'](),'nth'===_0x31607d[0x1]['slice'](0x0,0x3)?(_0x31607d[0x3]||_0x2b97f6['error'](_0x31607d[0x0]),_0x31607d[0x4]=+(_0x31607d[0x4]?_0x31607d[0x5]+(_0x31607d[0x6]||0x1):0x2*('even'===_0x31607d[0x3]||'odd'===_0x31607d[0x3])),_0x31607d[0x5]=+(_0x31607d[0x7]+_0x31607d[0x8]||'odd'===_0x31607d[0x3])):_0x31607d[0x3]&&_0x2b97f6['error'](_0x31607d[0x0]),_0x31607d;

},'PSEUDO':function(_0x1526c3){
var _0x5ef744,_0xd717c=!_0x1526c3[0x6]&&_0x1526c3[0x2];
return _0x1abda1['CHILD']['test'](_0x1526c3[0x0])?null:(_0x1526c3[0x3]?_0x1526c3[0x2]=_0x1526c3[0x4]||_0x1526c3[0x5]||'':_0xd717c&&_0xeeb9e5['test'](_0xd717c)&&(_0x5ef744=_0x8d071(_0xd717c,!0x0))&&(_0x5ef744=_0xd717c['indexOf'](')',_0xd717c['length']-_0x5ef744)-_0xd717c['length'])&&(_0x1526c3[0x0]=_0x1526c3[0x0]['slice'](0x0,_0x5ef744),_0x1526c3[0x2]=_0xd717c['slice'](0x0,_0x5ef744)),_0x1526c3['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x5574d0){
var _0x140a6d=_0x5574d0['replace'](_0x2e93de,_0x3f6207)['toLowerCase']();
return'*'===_0x5574d0?function(){
return!0x0;

}:function(_0x263227){
return _0x263227['nodeName']&&_0x263227['nodeName']['toLowerCase']()===_0x140a6d;

};

},'CLASS':function(_0x52aaed){
var _0x5699c2=_0x237c28[_0x52aaed+'\x20'];
return _0x5699c2||(_0x5699c2=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x52aaed+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x237c28(_0x52aaed,function(_0x784d26){
return _0x5699c2['test']('string'==typeof _0x784d26['className']&&_0x784d26['className']||'undefined'!=typeof _0x784d26['getAttribute']&&_0x784d26['getAttribute']('class')||'');

});

},'ATTR':function(_0x4ed06e,_0x3fcaf1,_0x4441ba){
return function(_0x41b9bb){
return _0x41b9bb=_0x2b97f6['attr'](_0x41b9bb,_0x4ed06e),null==_0x41b9bb?'!='===_0x3fcaf1:!_0x3fcaf1||(_0x41b9bb+='','='===_0x3fcaf1?_0x41b9bb===_0x4441ba:'!='===_0x3fcaf1?_0x41b9bb!==_0x4441ba:'^='===_0x3fcaf1?_0x4441ba&&0x0===_0x41b9bb['indexOf'](_0x4441ba):'*='===_0x3fcaf1?_0x4441ba&&-0x1<_0x41b9bb['indexOf'](_0x4441ba):'$='===_0x3fcaf1?_0x4441ba&&_0x41b9bb['slice'](-_0x4441ba['length'])===_0x4441ba:'~='===_0x3fcaf1?-0x1<('\x20'+_0x41b9bb['replace'](_0x5b0594,'\x20')+'\x20')['indexOf'](_0x4441ba):'|='===_0x3fcaf1&&(_0x41b9bb===_0x4441ba||_0x41b9bb['slice'](0x0,_0x4441ba['length']+0x1)===_0x4441ba+'-'));

};

},'CHILD':function(_0x59dd13,_0x46c45e,_0x151e61,_0x2ed569,_0x24a664){
var _0x3e8607='nth'!==_0x59dd13['slice'](0x0,0x3),_0x586b06='last'!==_0x59dd13['slice'](-0x4),_0x42bf3c='of-type'===_0x46c45e;
return 0x1===_0x2ed569&&0x0===_0x24a664?function(_0x486043){
return!!_0x486043['parentNode'];

}:function(_0x3ae55d,_0x484ee8,_0x3beab5){
var _0x54ea2f,_0x29bfdb,_0x488f46,_0x32acbc,_0x55814d,_0x247dfa;
_0x484ee8=_0x3e8607!==_0x586b06?'nextSibling':'previousSibling';
var _0x49fb32=_0x3ae55d['parentNode'],_0x3b1057=_0x42bf3c&&_0x3ae55d['nodeName']['toLowerCase']();
_0x3beab5=!_0x3beab5&&!_0x42bf3c;
var _0x4f8b01=!0x1;
if(_0x49fb32){
if(_0x3e8607){
for(;
_0x484ee8;
){
for(_0x32acbc=_0x3ae55d;
_0x32acbc=_0x32acbc[_0x484ee8];
)if(_0x42bf3c?_0x32acbc['nodeName']['toLowerCase']()===_0x3b1057:0x1===_0x32acbc['nodeType'])return!0x1;
_0x247dfa=_0x484ee8='only'===_0x59dd13&&!_0x247dfa&&'nextSibling';

}return!0x0;

}if(_0x247dfa=[_0x586b06?_0x49fb32['firstChild']:_0x49fb32['lastChild']],_0x586b06&&_0x3beab5){
_0x32acbc=_0x49fb32,_0x488f46=_0x32acbc[_0x55c599]||(_0x32acbc[_0x55c599]={

}),_0x29bfdb=_0x488f46[_0x32acbc['uniqueID']]||(_0x488f46[_0x32acbc['uniqueID']]={

}),_0x54ea2f=_0x29bfdb[_0x59dd13]||[],_0x4f8b01=(_0x55814d=_0x54ea2f[0x0]===_0x25b03f&&_0x54ea2f[0x1])&&_0x54ea2f[0x2];
for(_0x32acbc=_0x55814d&&_0x49fb32['childNodes'][_0x55814d];
_0x32acbc=++_0x55814d&&_0x32acbc&&_0x32acbc[_0x484ee8]||(_0x4f8b01=_0x55814d=0x0)||_0x247dfa['pop']();
)if(0x1===_0x32acbc['nodeType']&&++_0x4f8b01&&_0x32acbc===_0x3ae55d){
_0x29bfdb[_0x59dd13]=[_0x25b03f,_0x55814d,_0x4f8b01];
break;

}
}else{
if(_0x3beab5&&(_0x32acbc=_0x3ae55d,_0x488f46=_0x32acbc[_0x55c599]||(_0x32acbc[_0x55c599]={

}),_0x29bfdb=_0x488f46[_0x32acbc['uniqueID']]||(_0x488f46[_0x32acbc['uniqueID']]={

}),_0x54ea2f=_0x29bfdb[_0x59dd13]||[],_0x55814d=_0x54ea2f[0x0]===_0x25b03f&&_0x54ea2f[0x1],_0x4f8b01=_0x55814d),!0x1===_0x4f8b01){
for(;
(_0x32acbc=++_0x55814d&&_0x32acbc&&_0x32acbc[_0x484ee8]||(_0x4f8b01=_0x55814d=0x0)||_0x247dfa['pop']())&&(!(_0x42bf3c?_0x32acbc['nodeName']['toLowerCase']()===_0x3b1057:0x1===_0x32acbc['nodeType'])||!++_0x4f8b01||!(_0x3beab5&&(_0x488f46=_0x32acbc[_0x55c599]||(_0x32acbc[_0x55c599]={

}),_0x29bfdb=_0x488f46[_0x32acbc['uniqueID']]||(_0x488f46[_0x32acbc['uniqueID']]={

}),_0x29bfdb[_0x59dd13]=[_0x25b03f,_0x4f8b01]),_0x32acbc===_0x3ae55d));
);

}
}return _0x4f8b01-=_0x24a664,_0x4f8b01===_0x2ed569||0x0===_0x4f8b01%_0x2ed569&&0x0<=_0x4f8b01/_0x2ed569;

}
};

},'PSEUDO':function(_0x318f28,_0x491d26){
var _0x256254,_0x5a14e8=_0x46363d['pseudos'][_0x318f28]||_0x46363d['setFilters'][_0x318f28['toLowerCase']()]||_0x2b97f6['error']('unsupported\x20pseudo:\x20'+_0x318f28);
return _0x5a14e8[_0x55c599]?_0x5a14e8(_0x491d26):0x1<_0x5a14e8['length']?(_0x256254=[_0x318f28,_0x318f28,'',_0x491d26],_0x46363d['setFilters']['hasOwnProperty'](_0x318f28['toLowerCase']())?_0x2a2859(function(_0x2523e5,_0x2b1597){
for(var _0x56d0e9,_0x31fe29=_0x5a14e8(_0x2523e5,_0x491d26),_0x48484f=_0x31fe29['length'];
_0x48484f--;
)_0x56d0e9=_0x37e8c4(_0x2523e5,_0x31fe29[_0x48484f]),_0x2523e5[_0x56d0e9]=!(_0x2b1597[_0x56d0e9]=_0x31fe29[_0x48484f]);

}):function(_0x7a944e){
return _0x5a14e8(_0x7a944e,0x0,_0x256254);

}):_0x5a14e8;

}
},'pseudos':{
'not':_0x2a2859(function(_0x278c3c){
var _0x2b5c9b=[],_0x3108b9=[],_0x29cc98=_0x637551(_0x278c3c['replace'](_0x1491bf,'$1'));
return _0x29cc98[_0x55c599]?_0x2a2859(function(_0x5b6d5d,_0x5b4475,_0x26470b,_0x3e5afb){
var _0x318b51;
_0x26470b=_0x29cc98(_0x5b6d5d,null,_0x3e5afb,[]);
for(_0x3e5afb=_0x5b6d5d['length'];
_0x3e5afb--;
)(_0x318b51=_0x26470b[_0x3e5afb])&&(_0x5b6d5d[_0x3e5afb]=!(_0x5b4475[_0x3e5afb]=_0x318b51));

}):function(_0x588088,_0x368f11,_0x2a500c){
return _0x2b5c9b[0x0]=_0x588088,_0x29cc98(_0x2b5c9b,null,_0x2a500c,_0x3108b9),_0x2b5c9b[0x0]=null,!_0x3108b9['pop']();

};

}),'has':_0x2a2859(function(_0x296e9f){
return function(_0x34db56){
return 0x0<_0x2b97f6(_0x296e9f,_0x34db56)['length'];

};

}),'contains':_0x2a2859(function(_0x527de3){
return _0x527de3=_0x527de3['replace'](_0x2e93de,_0x3f6207),function(_0x1debb2){
return-0x1<(_0x1debb2['textContent']||_0x1debb2['innerText']||_0x21c3f8(_0x1debb2))['indexOf'](_0x527de3);

};

}),'lang':_0x2a2859(function(_0x53136d){
return _0x316174['test'](_0x53136d||'')||_0x2b97f6['error']('unsupported\x20lang:\x20'+_0x53136d),_0x53136d=_0x53136d['replace'](_0x2e93de,_0x3f6207)['toLowerCase'](),function(_0x171967){
var _0x2c6d5a;
do if(_0x2c6d5a=_0x303d5b?_0x171967['lang']:_0x171967['getAttribute']('xml:lang')||_0x171967['getAttribute']('lang'))return _0x2c6d5a=_0x2c6d5a['toLowerCase'](),_0x2c6d5a===_0x53136d||0x0===_0x2c6d5a['indexOf'](_0x53136d+'-');
while((_0x171967=_0x171967['parentNode'])&&0x1===_0x171967['nodeType']);
return!0x1;

};

}),'target':function(_0x1f7536){
var _0x1320e7=_0x8a8f1a['location']&&_0x8a8f1a['location']['hash'];
return _0x1320e7&&_0x1320e7['slice'](0x1)===_0x1f7536['id'];

},'root':function(_0x9ade30){
return _0x9ade30===_0x39350b;

},'focus':function(_0x172bba){
return _0x172bba===_0x2fb584['activeElement']&&(!_0x2fb584['hasFocus']||_0x2fb584['hasFocus']())&&!(!_0x172bba['type']&&!_0x172bba['href']&&!~_0x172bba['tabIndex']);

},'enabled':_0x4d54b2(!0x1),'disabled':_0x4d54b2(!0x0),'checked':function(_0x1582ff){
var _0x2533b6=_0x1582ff['nodeName']['toLowerCase']();
return'input'===_0x2533b6&&!!_0x1582ff['checked']||'option'===_0x2533b6&&!!_0x1582ff['selected'];

},'selected':function(_0x32d81f){
return _0x32d81f['parentNode']&&_0x32d81f['parentNode']['selectedIndex'],!0x0===_0x32d81f['selected'];

},'empty':function(_0x6065a7){
for(_0x6065a7=_0x6065a7['firstChild'];
_0x6065a7;
_0x6065a7=_0x6065a7['nextSibling'])if(0x6>_0x6065a7['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0xe816b){
return!_0x46363d['pseudos']['empty'](_0xe816b);

},'header':function(_0x19da79){
return _0x6be0d2['test'](_0x19da79['nodeName']);

},'input':function(_0x539b75){
return _0x1cf834['test'](_0x539b75['nodeName']);

},'button':function(_0x4ce675){
var _0x5742df=_0x4ce675['nodeName']['toLowerCase']();
return'input'===_0x5742df&&'button'===_0x4ce675['type']||'button'===_0x5742df;

},'text':function(_0xbc739d){
var _0x5b474d;
return'input'===_0xbc739d['nodeName']['toLowerCase']()&&'text'===_0xbc739d['type']&&(null==(_0x5b474d=_0xbc739d['getAttribute']('type'))||'text'===_0x5b474d['toLowerCase']());

},'first':_0x43f3af(function(){
return[0x0];

}),'last':_0x43f3af(function(_0x4987c6,_0x1680ee){
return[_0x1680ee-0x1];

}),'eq':_0x43f3af(function(_0x5c0eec,_0x1da52d,_0x2ae164){
return[0x0>_0x2ae164?_0x2ae164+_0x1da52d:_0x2ae164];

}),'even':_0x43f3af(function(_0x1dcf4c,_0x108f14){
for(var _0x2a0c23=0x0;
_0x2a0c23<_0x108f14;
_0x2a0c23+=0x2)_0x1dcf4c['push'](_0x2a0c23);
return _0x1dcf4c;

}),'odd':_0x43f3af(function(_0x543b2c,_0x551d9b){
for(var _0x33ac96=0x1;
_0x33ac96<_0x551d9b;
_0x33ac96+=0x2)_0x543b2c['push'](_0x33ac96);
return _0x543b2c;

}),'lt':_0x43f3af(function(_0x816bf9,_0x3f863a,_0x5d1f63){
for(_0x3f863a=0x0>_0x5d1f63?_0x5d1f63+_0x3f863a:_0x5d1f63;
0x0<=--_0x3f863a;
)_0x816bf9['push'](_0x3f863a);
return _0x816bf9;

}),'gt':_0x43f3af(function(_0x5193eb,_0x368bdd,_0x11a820){
for(_0x11a820=0x0>_0x11a820?_0x11a820+_0x368bdd:_0x11a820;
++_0x11a820<_0x368bdd;
)_0x5193eb['push'](_0x11a820);
return _0x5193eb;

})
}
},_0x46363d['pseudos']['nth']=_0x46363d['pseudos']['eq'];
for(_0x2e2281 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x46363d['pseudos'][_0x2e2281]=_0x5c95b8(_0x2e2281);
for(_0x2e2281 in{
'submit':!0x0,'reset':!0x0
})_0x46363d['pseudos'][_0x2e2281]=_0x5e3256(_0x2e2281);
_0x47e609['prototype']=_0x46363d['filters']=_0x46363d['pseudos'],_0x46363d['setFilters']=new _0x47e609(),_0x8d071=_0x2b97f6['tokenize']=function(_0xd4154a,_0x584810){
var _0x59616a,_0xa586bb,_0xb8b74d,_0x49857e,_0x234828,_0x2c196a,_0x7d9dd;
if(_0x234828=_0x24679b[_0xd4154a+'\x20'])return _0x584810?0x0:_0x234828['slice'](0x0);
_0x234828=_0xd4154a,_0x2c196a=[];
for(_0x7d9dd=_0x46363d['preFilter'];
_0x234828;
){
_0x59616a&&!(_0xa586bb=_0x134be4['exec'](_0x234828))||(_0xa586bb&&(_0x234828=_0x234828['slice'](_0xa586bb[0x0]['length'])||_0x234828),_0x2c196a['push'](_0xb8b74d=[])),_0x59616a=!0x1,(_0xa586bb=_0x5488fd['exec'](_0x234828))&&(_0x59616a=_0xa586bb['shift'](),_0xb8b74d['push']({
'value':_0x59616a,'type':_0xa586bb[0x0]['replace'](_0x1491bf,'\x20')
}),_0x234828=_0x234828['slice'](_0x59616a['length']));
for(_0x49857e in _0x46363d['filter'])!(_0xa586bb=_0x1abda1[_0x49857e]['exec'](_0x234828))||_0x7d9dd[_0x49857e]&&!(_0xa586bb=_0x7d9dd[_0x49857e](_0xa586bb))||(_0x59616a=_0xa586bb['shift'](),_0xb8b74d['push']({
'value':_0x59616a,'type':_0x49857e,'matches':_0xa586bb
}),_0x234828=_0x234828['slice'](_0x59616a['length']));
if(!_0x59616a)break;

}return _0x584810?_0x234828['length']:_0x234828?_0x2b97f6['error'](_0xd4154a):_0x24679b(_0xd4154a,_0x2c196a)['slice'](0x0);

},_0x4c1e84=(_0x637551=_0x2b97f6['compile']=function(_0x2a176b,_0xe0216e){
var _0x232552,_0x246938=[],_0x3da87d=[],_0x3bb990=_0x568494[_0x2a176b+'\x20'];
if(!_0x3bb990){
_0xe0216e||(_0xe0216e=_0x8d071(_0x2a176b));
for(_0x232552=_0xe0216e['length'];
_0x232552--;
)_0x3bb990=_0x2b1b3e(_0xe0216e[_0x232552]),_0x3bb990[_0x55c599]?_0x246938['push'](_0x3bb990):_0x3da87d['push'](_0x3bb990);
_0x232552=_0x568494;
var _0x54e481=0x0<_0x246938['length'],_0x5d67f6=0x0<_0x3da87d['length'],_0x3bb990=function(_0x50605d,_0x1ed3ab,_0x428285,_0x1a508b,_0x24ae6f){
var _0xa6d1ba,_0x125e72,_0x5fce32,_0x10b75a=0x0,_0xc8d44e='0',_0x2eacc6=_0x50605d&&[],_0x1c433e=[],_0x3b4830=_0xb5720b,_0x2634d3=_0x50605d||_0x5d67f6&&_0x46363d['find']['TAG']('*',_0x24ae6f),_0x3db014=_0x25b03f+=null==_0x3b4830?0x1:Math['random']()||0.1,_0x8f021a=_0x2634d3['length'];
for(_0x24ae6f&&(_0xb5720b=_0x1ed3ab===_0x2fb584||_0x1ed3ab||_0x24ae6f);
_0xc8d44e!==_0x8f021a&&null!=(_0xa6d1ba=_0x2634d3[_0xc8d44e]);
_0xc8d44e++){
if(_0x5d67f6&&_0xa6d1ba){
_0x125e72=0x0;
for(_0x1ed3ab||_0xa6d1ba['ownerDocument']===_0x2fb584||(_0x5c1f85(_0xa6d1ba),_0x428285=!_0x303d5b);
_0x5fce32=_0x3da87d[_0x125e72++];
)if(_0x5fce32(_0xa6d1ba,_0x1ed3ab||_0x2fb584,_0x428285)){
_0x1a508b['push'](_0xa6d1ba);
break;

}_0x24ae6f&&(_0x25b03f=_0x3db014);

}_0x54e481&&((_0xa6d1ba=!_0x5fce32&&_0xa6d1ba)&&_0x10b75a--,_0x50605d&&_0x2eacc6['push'](_0xa6d1ba));

}if(_0x10b75a+=_0xc8d44e,_0x54e481&&_0xc8d44e!==_0x10b75a){
for(_0x125e72=0x0;
_0x5fce32=_0x246938[_0x125e72++];
)_0x5fce32(_0x2eacc6,_0x1c433e,_0x1ed3ab,_0x428285);
if(_0x50605d){
if(0x0<_0x10b75a){
for(;
_0xc8d44e--;
)_0x2eacc6[_0xc8d44e]||_0x1c433e[_0xc8d44e]||(_0x1c433e[_0xc8d44e]=_0x3f5ef0['call'](_0x1a508b));

}_0x1c433e=_0xb2eb99(_0x1c433e);

}_0xfaf559['apply'](_0x1a508b,_0x1c433e),_0x24ae6f&&!_0x50605d&&0x0<_0x1c433e['length']&&0x1<_0x10b75a+_0x246938['length']&&_0x2b97f6['uniqueSort'](_0x1a508b);

}return _0x24ae6f&&(_0x25b03f=_0x3db014,_0xb5720b=_0x3b4830),_0x2eacc6;

},_0x3bb990=_0x54e481?_0x2a2859(_0x3bb990):_0x3bb990,_0x3bb990=_0x232552(_0x2a176b,_0x3bb990);
_0x3bb990['selector']=_0x2a176b;

}return _0x3bb990;

},_0x2134a0=_0x2b97f6['select']=function(_0xe2d2be,_0x40c80b,_0x494655,_0x4b246c){
var _0x441a84,_0x33a26e,_0x2153fa,_0x1516ef,_0x3c993f,_0x340814='function'==typeof _0xe2d2be&&_0xe2d2be,_0x393b81=!_0x4b246c&&_0x8d071(_0xe2d2be=_0x340814['selector']||_0xe2d2be);
if(_0x494655=_0x494655||[],0x1===_0x393b81['length']){
if(_0x33a26e=_0x393b81[0x0]=_0x393b81[0x0]['slice'](0x0),0x2<_0x33a26e['length']&&'ID'===(_0x2153fa=_0x33a26e[0x0])['type']&&0x9===_0x40c80b['nodeType']&&_0x303d5b&&_0x46363d['relative'][_0x33a26e[0x1]['type']]){
if(_0x40c80b=(_0x46363d['find']['ID'](_0x2153fa['matches'][0x0]['replace'](_0x2e93de,_0x3f6207),_0x40c80b)||[])[0x0],!_0x40c80b)return _0x494655;
_0x340814&&(_0x40c80b=_0x40c80b['parentNode']),_0xe2d2be=_0xe2d2be['slice'](_0x33a26e['shift']()['value']['length']);

}for(_0x441a84=_0x1abda1['needsContext']['test'](_0xe2d2be)?0x0:_0x33a26e['length'];
_0x441a84--&&!(_0x2153fa=_0x33a26e[_0x441a84],_0x46363d['relative'][_0x1516ef=_0x2153fa['type']]);
)if((_0x3c993f=_0x46363d['find'][_0x1516ef])&&(_0x4b246c=_0x3c993f(_0x2153fa['matches'][0x0]['replace'](_0x2e93de,_0x3f6207),_0x3281dc['test'](_0x33a26e[0x0]['type'])&&_0x2c5056(_0x40c80b['parentNode'])||_0x40c80b))){
if(_0x33a26e['splice'](_0x441a84,0x1),_0xe2d2be=_0x4b246c['length']&&_0x1d03b5(_0x33a26e),!_0xe2d2be)return _0xfaf559['apply'](_0x494655,_0x4b246c),_0x494655;
break;

}
}return(_0x340814||_0x637551(_0xe2d2be,_0x393b81))(_0x4b246c,_0x40c80b,!_0x303d5b,_0x494655,!_0x40c80b||_0x3281dc['test'](_0xe2d2be)&&_0x2c5056(_0x40c80b['parentNode'])||_0x40c80b),_0x494655;

},_0x50e301['sortStable']=_0x55c599['split']('')['sort'](_0x19cc0e)['join']('')===_0x55c599,_0x50e301['detectDuplicates']=!!_0x9c4f76,_0x5c1f85(),_0x50e301['sortDetached']=_0x34ab25(function(_0x365497){
return 0x1&_0x365497['compareDocumentPosition'](_0x2fb584['createElement']('fieldset'));

}),_0x34ab25(function(_0x21279a){
return _0x21279a['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x21279a['firstChild']['getAttribute']('href');

})||_0x58e73b('type|href|height|width',function(_0xf322c6,_0x59591e,_0xba15f3){
if(!_0xba15f3)return _0xf322c6['getAttribute'](_0x59591e,'type'===_0x59591e['toLowerCase']()?0x1:0x2);

}),_0x50e301['attributes']&&_0x34ab25(function(_0x5e13d1){
return _0x5e13d1['innerHTML']='<input/>',_0x5e13d1['firstChild']['setAttribute']('value',''),''===_0x5e13d1['firstChild']['getAttribute']('value');

})||_0x58e73b('value',function(_0x4dd956,_0x79b0f0,_0x247e43){
if(!_0x247e43&&'input'===_0x4dd956['nodeName']['toLowerCase']())return _0x4dd956['defaultValue'];

}),_0x34ab25(function(_0x4898a4){
return null==_0x4898a4['getAttribute']('disabled');

})||_0x58e73b('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x541514,_0x49955d,_0x9c8b9a){
var _0x1b759c;
if(!_0x9c8b9a)return!0x0===_0x541514[_0x49955d]?_0x49955d['toLowerCase']():(_0x1b759c=_0x541514['getAttributeNode'](_0x49955d))&&_0x1b759c['specified']?_0x1b759c['value']:null;

}),_0x2b97f6),_0x36a913['find']=_0x4c1e84,_0x36a913['expr']=_0x4c1e84['selectors'],_0x36a913['expr'][':']=_0x36a913['expr']['pseudos'],_0x36a913['uniqueSort']=_0x36a913['unique']=_0x4c1e84['uniqueSort'],_0x36a913['text']=_0x4c1e84['getText'],_0x36a913['isXMLDoc']=_0x4c1e84['isXML'],_0x36a913['contains']=_0x4c1e84['contains'],_0x36a913['escapeSelector']=_0x4c1e84['escape'];
var _0x59f07e=function(_0x51bd7d,_0x6386f0,_0x4b1635){
for(var _0x1ebaca=[],_0x2dd30c=void 0x0!==_0x4b1635;
(_0x51bd7d=_0x51bd7d[_0x6386f0])&&0x9!==_0x51bd7d['nodeType'];
)if(0x1===_0x51bd7d['nodeType']){
if(_0x2dd30c&&_0x36a913(_0x51bd7d)['is'](_0x4b1635))break;
_0x1ebaca['push'](_0x51bd7d);

}return _0x1ebaca;

},_0x567155=function(_0x270ee5,_0x54b543){
for(var _0x165916=[];
_0x270ee5;
_0x270ee5=_0x270ee5['nextSibling'])0x1===_0x270ee5['nodeType']&&_0x270ee5!==_0x54b543&&_0x165916['push'](_0x270ee5);
return _0x165916;

},_0x4696fc=_0x36a913['expr']['match']['needsContext'],_0x432319=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x8260fd=/^.[^:#\[\.,]*$/;
_0x36a913['filter']=function(_0x448b37,_0xbe82ea,_0x581b18){
var _0x32efba=_0xbe82ea[0x0];
return _0x581b18&&(_0x448b37=':not('+_0x448b37+')'),0x1===_0xbe82ea['length']&&0x1===_0x32efba['nodeType']?_0x36a913['find']['matchesSelector'](_0x32efba,_0x448b37)?[_0x32efba]:[]:_0x36a913['find']['matches'](_0x448b37,_0x36a913['grep'](_0xbe82ea,function(_0x5342ef){
return 0x1===_0x5342ef['nodeType'];

}));

},_0x36a913['fn']['extend']({
'find':function(_0x49eb53){
var _0x4b9682,_0x58d66f,_0x1f2618=this['length'],_0x55b750=this;
if('string'!=typeof _0x49eb53)return this['pushStack'](_0x36a913(_0x49eb53)['filter'](function(){
for(_0x4b9682=0x0;
_0x4b9682<_0x1f2618;
_0x4b9682++)if(_0x36a913['contains'](_0x55b750[_0x4b9682],this))return!0x0;

}));
_0x58d66f=this['pushStack']([]);
for(_0x4b9682=0x0;
_0x4b9682<_0x1f2618;
_0x4b9682++)_0x36a913['find'](_0x49eb53,_0x55b750[_0x4b9682],_0x58d66f);
return 0x1<_0x1f2618?_0x36a913['uniqueSort'](_0x58d66f):_0x58d66f;

},'filter':function(_0x158433){
return this['pushStack'](_0xfeee81(this,_0x158433||[],!0x1));

},'not':function(_0x4e97f0){
return this['pushStack'](_0xfeee81(this,_0x4e97f0||[],!0x0));

},'is':function(_0x16bb10){
return!!_0xfeee81(this,'string'==typeof _0x16bb10&&_0x4696fc['test'](_0x16bb10)?_0x36a913(_0x16bb10):_0x16bb10||[],!0x1)['length'];

}
});
var _0x4cceaa,_0xdfa8e9=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x36a913['fn']['init']=function(_0x3b950f,_0x27ebca,_0x4db8aa){
var _0x5cd8d9,_0x5dd5bd;
if(!_0x3b950f)return this;
if(_0x4db8aa=_0x4db8aa||_0x4cceaa,'string'==typeof _0x3b950f){
if(_0x5cd8d9='<'===_0x3b950f[0x0]&&'>'===_0x3b950f[_0x3b950f['length']-0x1]&&0x3<=_0x3b950f['length']?[null,_0x3b950f,null]:_0xdfa8e9['exec'](_0x3b950f),!_0x5cd8d9||!_0x5cd8d9[0x1]&&_0x27ebca)return!_0x27ebca||_0x27ebca['jquery']?(_0x27ebca||_0x4db8aa)['find'](_0x3b950f):this['constructor'](_0x27ebca)['find'](_0x3b950f);
if(_0x5cd8d9[0x1]){
if(_0x27ebca=_0x27ebca instanceof _0x36a913?_0x27ebca[0x0]:_0x27ebca,_0x36a913['merge'](this,_0x36a913['parseHTML'](_0x5cd8d9[0x1],_0x27ebca&&_0x27ebca['nodeType']?_0x27ebca['ownerDocument']||_0x27ebca:_0x4ec673,!0x0)),_0x432319['test'](_0x5cd8d9[0x1])&&_0x36a913['isPlainObject'](_0x27ebca)){
for(_0x5cd8d9 in _0x27ebca)_0x36a913['isFunction'](this[_0x5cd8d9])?this[_0x5cd8d9](_0x27ebca[_0x5cd8d9]):this['attr'](_0x5cd8d9,_0x27ebca[_0x5cd8d9]);

}return this;

}return _0x5dd5bd=_0x4ec673['getElementById'](_0x5cd8d9[0x2]),_0x5dd5bd&&(this[0x0]=_0x5dd5bd,this['length']=0x1),this;

}return _0x3b950f['nodeType']?(this[0x0]=_0x3b950f,this['length']=0x1,this):_0x36a913['isFunction'](_0x3b950f)?void 0x0!==_0x4db8aa['ready']?_0x4db8aa['ready'](_0x3b950f):_0x3b950f(_0x36a913):_0x36a913['makeArray'](_0x3b950f,this);

})['prototype']=_0x36a913['fn'],_0x4cceaa=_0x36a913(_0x4ec673);
var _0x53b450=/^(?:parents|prev(?:Until|All))/,_0x2f6fbc={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x36a913['fn']['extend']({
'has':function(_0x570dd1){
var _0x18a208=_0x36a913(_0x570dd1,this),_0x1a6f2f=_0x18a208['length'];
return this['filter'](function(){
for(var _0x6dce74=0x0;
_0x6dce74<_0x1a6f2f;
_0x6dce74++)if(_0x36a913['contains'](this,_0x18a208[_0x6dce74]))return!0x0;

});

},'closest':function(_0x2293e8,_0x5684e5){
var _0x36a3b0,_0x24903a=0x0,_0x1263e8=this['length'],_0x228f9e=[],_0x4d3c55='string'!=typeof _0x2293e8&&_0x36a913(_0x2293e8);
if(!_0x4696fc['test'](_0x2293e8)){
for(;
_0x24903a<_0x1263e8;
_0x24903a++)for(_0x36a3b0=this[_0x24903a];
_0x36a3b0&&_0x36a3b0!==_0x5684e5;
_0x36a3b0=_0x36a3b0['parentNode'])if(0xb>_0x36a3b0['nodeType']&&(_0x4d3c55?-0x1<_0x4d3c55['index'](_0x36a3b0):0x1===_0x36a3b0['nodeType']&&_0x36a913['find']['matchesSelector'](_0x36a3b0,_0x2293e8))){
_0x228f9e['push'](_0x36a3b0);
break;

}
}return this['pushStack'](0x1<_0x228f9e['length']?_0x36a913['uniqueSort'](_0x228f9e):_0x228f9e);

},'index':function(_0x23cceb){
return _0x23cceb?'string'==typeof _0x23cceb?_0x313e65['call'](_0x36a913(_0x23cceb),this[0x0]):_0x313e65['call'](this,_0x23cceb['jquery']?_0x23cceb[0x0]:_0x23cceb):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x6320ae,_0x385c1d){
return this['pushStack'](_0x36a913['uniqueSort'](_0x36a913['merge'](this['get'](),_0x36a913(_0x6320ae,_0x385c1d))));

},'addBack':function(_0x598736){
return this['add'](null==_0x598736?this['prevObject']:this['prevObject']['filter'](_0x598736));

}
}),_0x36a913['each']({
'parent':function(_0x5bd9c1){
return(_0x5bd9c1=_0x5bd9c1['parentNode'])&&0xb!==_0x5bd9c1['nodeType']?_0x5bd9c1:null;

},'parents':function(_0xfe7b09){
return _0x59f07e(_0xfe7b09,'parentNode');

},'parentsUntil':function(_0x23ad8d,_0xf60517,_0x2a7337){
return _0x59f07e(_0x23ad8d,'parentNode',_0x2a7337);

},'next':function(_0x187868){
return _0x12c1db(_0x187868,'nextSibling');

},'prev':function(_0x5b74d1){
return _0x12c1db(_0x5b74d1,'previousSibling');

},'nextAll':function(_0x1bf908){
return _0x59f07e(_0x1bf908,'nextSibling');

},'prevAll':function(_0x333bb0){
return _0x59f07e(_0x333bb0,'previousSibling');

},'nextUntil':function(_0x3e9bd0,_0x6a220f,_0x55f866){
return _0x59f07e(_0x3e9bd0,'nextSibling',_0x55f866);

},'prevUntil':function(_0x127bac,_0x45f8f1,_0x1d7f26){
return _0x59f07e(_0x127bac,'previousSibling',_0x1d7f26);

},'siblings':function(_0xbc1101){
return _0x567155((_0xbc1101['parentNode']||{

})['firstChild'],_0xbc1101);

},'children':function(_0x3a0295){
return _0x567155(_0x3a0295['firstChild']);

},'contents':function(_0x1f8566){
return _0x91a3c5(_0x1f8566,'iframe')?_0x1f8566['contentDocument']:(_0x91a3c5(_0x1f8566,'template')&&(_0x1f8566=_0x1f8566['content']||_0x1f8566),_0x36a913['merge']([],_0x1f8566['childNodes']));

}
},function(_0x2e8133,_0x5c3958){
_0x36a913['fn'][_0x2e8133]=function(_0x10ffe6,_0x30e3ad){
var _0xf795ca=_0x36a913['map'](this,_0x5c3958,_0x10ffe6);
return'Until'!==_0x2e8133['slice'](-0x5)&&(_0x30e3ad=_0x10ffe6),_0x30e3ad&&'string'==typeof _0x30e3ad&&(_0xf795ca=_0x36a913['filter'](_0x30e3ad,_0xf795ca)),0x1<this['length']&&(_0x2f6fbc[_0x2e8133]||_0x36a913['uniqueSort'](_0xf795ca),_0x53b450['test'](_0x2e8133)&&_0xf795ca['reverse']()),this['pushStack'](_0xf795ca);

};

});
var _0x2200bf=/[^\x20\t\r\n\f]+/g;
_0x36a913['Callbacks']=function(_0x18cb65){
var _0x12ee99;
if('string'==typeof _0x18cb65){
var _0x2d3858={

};
_0x12ee99=(_0x36a913['each'](_0x18cb65['match'](_0x2200bf)||[],function(_0x4f7e28,_0x18842b){
_0x2d3858[_0x18842b]=!0x0;

}),_0x2d3858);

}else _0x12ee99=_0x36a913['extend']({

},_0x18cb65);
_0x18cb65=_0x12ee99;
var _0x5d84d7,_0x2bbb6a,_0x4df54c,_0x52230b,_0x276d2b=[],_0x3aedfe=[],_0x98f85a=-0x1,_0x1b04f6=function(){
_0x52230b=_0x52230b||_0x18cb65['once'];
for(_0x4df54c=_0x5d84d7=!0x0;
_0x3aedfe['length'];
_0x98f85a=-0x1)for(_0x2bbb6a=_0x3aedfe['shift']();
++_0x98f85a<_0x276d2b['length'];
)!0x1===_0x276d2b[_0x98f85a]['apply'](_0x2bbb6a[0x0],_0x2bbb6a[0x1])&&_0x18cb65['stopOnFalse']&&(_0x98f85a=_0x276d2b['length'],_0x2bbb6a=!0x1);
_0x18cb65['memory']||(_0x2bbb6a=!0x1),_0x5d84d7=!0x1,_0x52230b&&(_0x276d2b=_0x2bbb6a?[]:'');

},_0x1e5e4f={
'add':function(){
return _0x276d2b&&(_0x2bbb6a&&!_0x5d84d7&&(_0x98f85a=_0x276d2b['length']-0x1,_0x3aedfe['push'](_0x2bbb6a)),function _0x18df9c(_0x39f58d){
_0x36a913['each'](_0x39f58d,function(_0x43948a,_0x45afd8){
_0x36a913['isFunction'](_0x45afd8)?_0x18cb65['unique']&&_0x1e5e4f['has'](_0x45afd8)||_0x276d2b['push'](_0x45afd8):_0x45afd8&&_0x45afd8['length']&&'string'!==_0x36a913['type'](_0x45afd8)&&_0x18df9c(_0x45afd8);

});

}(arguments),_0x2bbb6a&&!_0x5d84d7&&_0x1b04f6()),this;

},'remove':function(){
return _0x36a913['each'](arguments,function(_0x39d1d7,_0x31be3f){
for(var _0xdada36;
-0x1<(_0xdada36=_0x36a913['inArray'](_0x31be3f,_0x276d2b,_0xdada36));
)_0x276d2b['splice'](_0xdada36,0x1),_0xdada36<=_0x98f85a&&_0x98f85a--;

}),this;

},'has':function(_0xc9dd44){
return _0xc9dd44?-0x1<_0x36a913['inArray'](_0xc9dd44,_0x276d2b):0x0<_0x276d2b['length'];

},'empty':function(){
return _0x276d2b&&(_0x276d2b=[]),this;

},'disable':function(){
return _0x52230b=_0x3aedfe=[],_0x276d2b=_0x2bbb6a='',this;

},'disabled':function(){
return!_0x276d2b;

},'lock':function(){
return _0x52230b=_0x3aedfe=[],_0x2bbb6a||_0x5d84d7||(_0x276d2b=_0x2bbb6a=''),this;

},'locked':function(){
return!!_0x52230b;

},'fireWith':function(_0x383951,_0x3921c6){
return _0x52230b||(_0x3921c6=_0x3921c6||[],_0x3921c6=[_0x383951,_0x3921c6['slice']?_0x3921c6['slice']():_0x3921c6],_0x3aedfe['push'](_0x3921c6),_0x5d84d7||_0x1b04f6()),this;

},'fire':function(){
return _0x1e5e4f['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x4df54c;

}
};
return _0x1e5e4f;

},_0x36a913['extend']({
'Deferred':function(_0x31e527){
var _0x2d3c67=[['notify','progress',_0x36a913['Callbacks']('memory'),_0x36a913['Callbacks']('memory'),0x2],['resolve','done',_0x36a913['Callbacks']('once\x20memory'),_0x36a913['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x36a913['Callbacks']('once\x20memory'),_0x36a913['Callbacks']('once\x20memory'),0x1,'rejected']],_0x153f71='pending',_0x27ee6={
'state':function(){
return _0x153f71;

},'always':function(){
return _0x287149['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x58f8e9){
return _0x27ee6['then'](null,_0x58f8e9);

},'pipe':function(){
var _0x3b515d=arguments;
return _0x36a913['Deferred'](function(_0x5ed7cb){
_0x36a913['each'](_0x2d3c67,function(_0x334737,_0x31026a){
var _0x56bf58=_0x36a913['isFunction'](_0x3b515d[_0x31026a[0x4]])&&_0x3b515d[_0x31026a[0x4]];
_0x287149[_0x31026a[0x1]](function(){
var _0x4b3271=_0x56bf58&&_0x56bf58['apply'](this,arguments);
_0x4b3271&&_0x36a913['isFunction'](_0x4b3271['promise'])?_0x4b3271['promise']()['progress'](_0x5ed7cb['notify'])['done'](_0x5ed7cb['resolve'])['fail'](_0x5ed7cb['reject']):_0x5ed7cb[_0x31026a[0x0]+'With'](this,_0x56bf58?[_0x4b3271]:arguments);

});

}),_0x3b515d=null;

})['promise']();

},'then':function(_0x4b171f,_0x43093f,_0x55be7f){
function _0x2f47d9(_0x538e3a,_0x445b9c,_0xa6128f,_0x1c802f){
return function(){
var _0x10d151=this,_0x1b77aa=arguments,_0x3a027c=function(){
var _0x1fa62a,_0x65bad4;
if(!(_0x538e3a<_0x1d3569)){
if(_0x1fa62a=_0xa6128f['apply'](_0x10d151,_0x1b77aa),_0x1fa62a===_0x445b9c['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x65bad4=_0x1fa62a&&('object'==typeof _0x1fa62a||'function'==typeof _0x1fa62a)&&_0x1fa62a['then'],_0x36a913['isFunction'](_0x65bad4)?_0x1c802f?_0x65bad4['call'](_0x1fa62a,_0x2f47d9(_0x1d3569,_0x445b9c,_0x49e277,_0x1c802f),_0x2f47d9(_0x1d3569,_0x445b9c,_0x43053a,_0x1c802f)):(_0x1d3569++,_0x65bad4['call'](_0x1fa62a,_0x2f47d9(_0x1d3569,_0x445b9c,_0x49e277,_0x1c802f),_0x2f47d9(_0x1d3569,_0x445b9c,_0x43053a,_0x1c802f),_0x2f47d9(_0x1d3569,_0x445b9c,_0x49e277,_0x445b9c['notifyWith']))):(_0xa6128f!==_0x49e277&&(_0x10d151=void 0x0,_0x1b77aa=[_0x1fa62a]),(_0x1c802f||_0x445b9c['resolveWith'])(_0x10d151,_0x1b77aa));

}
},_0x39d888=_0x1c802f?_0x3a027c:function(){
try{
_0x3a027c();

}catch(_0x283d05){
_0x36a913['Deferred']['exceptionHook']&&_0x36a913['Deferred']['exceptionHook'](_0x283d05,_0x39d888['stackTrace']),_0x538e3a+0x1>=_0x1d3569&&(_0xa6128f!==_0x43053a&&(_0x10d151=void 0x0,_0x1b77aa=[_0x283d05]),_0x445b9c['rejectWith'](_0x10d151,_0x1b77aa));

}
};
_0x538e3a?_0x39d888():(_0x36a913['Deferred']['getStackHook']&&(_0x39d888['stackTrace']=_0x36a913['Deferred']['getStackHook']()),_0x295c81['setTimeout'](_0x39d888));

};

}var _0x1d3569=0x0;
return _0x36a913['Deferred'](function(_0x42134e){
_0x2d3c67[0x0][0x3]['add'](_0x2f47d9(0x0,_0x42134e,_0x36a913['isFunction'](_0x55be7f)?_0x55be7f:_0x49e277,_0x42134e['notifyWith'])),_0x2d3c67[0x1][0x3]['add'](_0x2f47d9(0x0,_0x42134e,_0x36a913['isFunction'](_0x4b171f)?_0x4b171f:_0x49e277)),_0x2d3c67[0x2][0x3]['add'](_0x2f47d9(0x0,_0x42134e,_0x36a913['isFunction'](_0x43093f)?_0x43093f:_0x43053a));

})['promise']();

},'promise':function(_0x132316){
return null!=_0x132316?_0x36a913['extend'](_0x132316,_0x27ee6):_0x27ee6;

}
},_0x287149={

};
return _0x36a913['each'](_0x2d3c67,function(_0x3e63f5,_0x4c3eb1){
var _0x3f0e52=_0x4c3eb1[0x2],_0x676463=_0x4c3eb1[0x5];
_0x27ee6[_0x4c3eb1[0x1]]=_0x3f0e52['add'],_0x676463&&_0x3f0e52['add'](function(){
_0x153f71=_0x676463;

},_0x2d3c67[0x3-_0x3e63f5][0x2]['disable'],_0x2d3c67[0x0][0x2]['lock']),_0x3f0e52['add'](_0x4c3eb1[0x3]['fire']),_0x287149[_0x4c3eb1[0x0]]=function(){
return _0x287149[_0x4c3eb1[0x0]+'With'](this===_0x287149?void 0x0:this,arguments),this;

},_0x287149[_0x4c3eb1[0x0]+'With']=_0x3f0e52['fireWith'];

}),_0x27ee6['promise'](_0x287149),_0x31e527&&_0x31e527['call'](_0x287149,_0x287149),_0x287149;

},'when':function(_0x4f9db1){
var _0x1cd39a=arguments['length'],_0xcd7be3=_0x1cd39a,_0x267457=Array(_0xcd7be3),_0x3f5fa0=_0x41639a['call'](arguments),_0x5238ed=_0x36a913['Deferred'](),_0x2d2007=function(_0x3d1ce5){
return function(_0x221776){
_0x267457[_0x3d1ce5]=this,_0x3f5fa0[_0x3d1ce5]=0x1<arguments['length']?_0x41639a['call'](arguments):_0x221776,--_0x1cd39a||_0x5238ed['resolveWith'](_0x267457,_0x3f5fa0);

};

};
if(0x1>=_0x1cd39a&&(_0x215240(_0x4f9db1,_0x5238ed['done'](_0x2d2007(_0xcd7be3))['resolve'],_0x5238ed['reject'],!_0x1cd39a),'pending'===_0x5238ed['state']()||_0x36a913['isFunction'](_0x3f5fa0[_0xcd7be3]&&_0x3f5fa0[_0xcd7be3]['then'])))return _0x5238ed['then']();
for(;
_0xcd7be3--;
)_0x215240(_0x3f5fa0[_0xcd7be3],_0x2d2007(_0xcd7be3),_0x5238ed['reject']);
return _0x5238ed['promise']();

}
});
var _0x25243f=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x36a913['Deferred']['exceptionHook']=function(_0x3cdb88,_0x4843e1){
_0x295c81['console']&&_0x295c81['console']['warn']&&_0x3cdb88&&_0x25243f['test'](_0x3cdb88['name'])&&_0x295c81['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x3cdb88['message'],_0x3cdb88['stack'],_0x4843e1);

},_0x36a913['readyException']=function(_0x28263d){
_0x295c81['setTimeout'](function(){
throw _0x28263d;

});

};
var _0x463030=_0x36a913['Deferred']();
_0x36a913['fn']['ready']=function(_0x204cf8){
return _0x463030['then'](_0x204cf8)['catch'](function(_0x4168a8){
_0x36a913['readyException'](_0x4168a8);

}),this;

},_0x36a913['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x4422dc){
(!0x0===_0x4422dc?--_0x36a913['readyWait']:_0x36a913['isReady'])||(_0x36a913['isReady']=!0x0,!0x0!==_0x4422dc&&0x0<--_0x36a913['readyWait']||_0x463030['resolveWith'](_0x4ec673,[_0x36a913]));

}
}),_0x36a913['ready']['then']=_0x463030['then'],'complete'===_0x4ec673['readyState']||'loading'!==_0x4ec673['readyState']&&!_0x4ec673['documentElement']['doScroll']?_0x295c81['setTimeout'](_0x36a913['ready']):(_0x4ec673['addEventListener']('DOMContentLoaded',_0x52b283),_0x295c81['addEventListener']('load',_0x52b283));
var _0x287c30=function(_0x58ff03,_0x122315,_0x36dbbc,_0x830b2f,_0x4357a3,_0x3d697d,_0x529cf9){
var _0xa6c023=0x0,_0x1dbc2d=_0x58ff03['length'],_0x404c11=null==_0x36dbbc;
if('object'===_0x36a913['type'](_0x36dbbc)){
for(_0xa6c023 in(_0x4357a3=!0x0,_0x36dbbc))_0x287c30(_0x58ff03,_0x122315,_0xa6c023,_0x36dbbc[_0xa6c023],!0x0,_0x3d697d,_0x529cf9);

}else{
if(void 0x0!==_0x830b2f&&(_0x4357a3=!0x0,_0x36a913['isFunction'](_0x830b2f)||(_0x529cf9=!0x0),_0x404c11&&(_0x529cf9?(_0x122315['call'](_0x58ff03,_0x830b2f),_0x122315=null):(_0x404c11=_0x122315,_0x122315=function(_0xc591bc,_0x4baeac,_0x199b63){
return _0x404c11['call'](_0x36a913(_0xc591bc),_0x199b63);

})),_0x122315)){
for(;
_0xa6c023<_0x1dbc2d;
_0xa6c023++)_0x122315(_0x58ff03[_0xa6c023],_0x36dbbc,_0x529cf9?_0x830b2f:_0x830b2f['call'](_0x58ff03[_0xa6c023],_0xa6c023,_0x122315(_0x58ff03[_0xa6c023],_0x36dbbc)));

}
}return _0x4357a3?_0x58ff03:_0x404c11?_0x122315['call'](_0x58ff03):_0x1dbc2d?_0x122315(_0x58ff03[0x0],_0x36dbbc):_0x3d697d;

},_0x40a114=function(_0x5ded7a){
return 0x1===_0x5ded7a['nodeType']||0x9===_0x5ded7a['nodeType']||!+_0x5ded7a['nodeType'];

};
_0x471bc1['uid']=0x1,_0x471bc1['prototype']={
'cache':function(_0x418749){
var _0x1bf5dc=_0x418749[this['expando']];
return _0x1bf5dc||(_0x1bf5dc={

},_0x40a114(_0x418749)&&(_0x418749['nodeType']?_0x418749[this['expando']]=_0x1bf5dc:Object['defineProperty'](_0x418749,this['expando'],{
'value':_0x1bf5dc,'configurable':!0x0
}))),_0x1bf5dc;

},'set':function(_0x590f20,_0x1849d0,_0x119cd3){
var _0x3fc300;
_0x590f20=this['cache'](_0x590f20);
if('string'==typeof _0x1849d0)_0x590f20[_0x36a913['camelCase'](_0x1849d0)]=_0x119cd3;
else{
for(_0x3fc300 in _0x1849d0)_0x590f20[_0x36a913['camelCase'](_0x3fc300)]=_0x1849d0[_0x3fc300];

}return _0x590f20;

},'get':function(_0x36f174,_0x3b1a75){
return void 0x0===_0x3b1a75?this['cache'](_0x36f174):_0x36f174[this['expando']]&&_0x36f174[this['expando']][_0x36a913['camelCase'](_0x3b1a75)];

},'access':function(_0x23b203,_0x416c4f,_0x2091ff){
return void 0x0===_0x416c4f||_0x416c4f&&'string'==typeof _0x416c4f&&void 0x0===_0x2091ff?this['get'](_0x23b203,_0x416c4f):(this['set'](_0x23b203,_0x416c4f,_0x2091ff),void 0x0!==_0x2091ff?_0x2091ff:_0x416c4f);

},'remove':function(_0xf57651,_0x5bba6e){
var _0x3afd99,_0x3a2270=_0xf57651[this['expando']];
if(void 0x0!==_0x3a2270){
if(void 0x0!==_0x5bba6e){
Array['isArray'](_0x5bba6e)?_0x5bba6e=_0x5bba6e['map'](_0x36a913['camelCase']):(_0x5bba6e=_0x36a913['camelCase'](_0x5bba6e),_0x5bba6e=_0x5bba6e in _0x3a2270?[_0x5bba6e]:_0x5bba6e['match'](_0x2200bf)||[]);
for(_0x3afd99=_0x5bba6e['length'];
_0x3afd99--;
)delete _0x3a2270[_0x5bba6e[_0x3afd99]];

}(void 0x0===_0x5bba6e||_0x36a913['isEmptyObject'](_0x3a2270))&&(_0xf57651['nodeType']?_0xf57651[this['expando']]=void 0x0:delete _0xf57651[this['expando']]);

}
},'hasData':function(_0xcbfe63){
return _0xcbfe63=_0xcbfe63[this['expando']],void 0x0!==_0xcbfe63&&!_0x36a913['isEmptyObject'](_0xcbfe63);

}
};
var _0x3ad9a4=new _0x471bc1(),_0x149601=new _0x471bc1(),_0x61f996=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x4c5c12=/[A-Z]/g;
_0x36a913['extend']({
'hasData':function(_0x514eeb){
return _0x149601['hasData'](_0x514eeb)||_0x3ad9a4['hasData'](_0x514eeb);

},'data':function(_0x11afb5,_0x19a6ba,_0xfd7290){
return _0x149601['access'](_0x11afb5,_0x19a6ba,_0xfd7290);

},'removeData':function(_0x3a87f9,_0xc6c1d8){
_0x149601['remove'](_0x3a87f9,_0xc6c1d8);

},'_data':function(_0x11155a,_0xcb92ba,_0x50a309){
return _0x3ad9a4['access'](_0x11155a,_0xcb92ba,_0x50a309);

},'_removeData':function(_0x3bd65a,_0x20a0cc){
_0x3ad9a4['remove'](_0x3bd65a,_0x20a0cc);

}
}),_0x36a913['fn']['extend']({
'data':function(_0x161b55,_0xb7812b){
var _0x4b9d17,_0x2654dc,_0x3401eb,_0x57e084=this[0x0],_0x4207a8=_0x57e084&&_0x57e084['attributes'];
if(void 0x0===_0x161b55){
if(this['length']&&(_0x3401eb=_0x149601['get'](_0x57e084),0x1===_0x57e084['nodeType']&&!_0x3ad9a4['get'](_0x57e084,'hasDataAttrs'))){
for(_0x4b9d17=_0x4207a8['length'];
_0x4b9d17--;
)_0x4207a8[_0x4b9d17]&&(_0x2654dc=_0x4207a8[_0x4b9d17]['name'],0x0===_0x2654dc['indexOf']('data-')&&(_0x2654dc=_0x36a913['camelCase'](_0x2654dc['slice'](0x5)),_0x3158ed(_0x57e084,_0x2654dc,_0x3401eb[_0x2654dc])));
_0x3ad9a4['set'](_0x57e084,'hasDataAttrs',!0x0);

}return _0x3401eb;

}return'object'==typeof _0x161b55?this['each'](function(){
_0x149601['set'](this,_0x161b55);

}):_0x287c30(this,function(_0xf69764){
var _0x1b57de;
if(_0x57e084&&void 0x0===_0xf69764){
if((_0x1b57de=_0x149601['get'](_0x57e084,_0x161b55),void 0x0!==_0x1b57de)||(_0x1b57de=_0x3158ed(_0x57e084,_0x161b55),void 0x0!==_0x1b57de))return _0x1b57de;

}else this['each'](function(){
_0x149601['set'](this,_0x161b55,_0xf69764);

});

},null,_0xb7812b,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0xb13902){
return this['each'](function(){
_0x149601['remove'](this,_0xb13902);

});

}
}),_0x36a913['extend']({
'queue':function(_0x57b7f3,_0x57e423,_0x2b47f4){
var _0x2bc1e9;
if(_0x57b7f3)return _0x57e423=(_0x57e423||'fx')+'queue',_0x2bc1e9=_0x3ad9a4['get'](_0x57b7f3,_0x57e423),_0x2b47f4&&(!_0x2bc1e9||Array['isArray'](_0x2b47f4)?_0x2bc1e9=_0x3ad9a4['access'](_0x57b7f3,_0x57e423,_0x36a913['makeArray'](_0x2b47f4)):_0x2bc1e9['push'](_0x2b47f4)),_0x2bc1e9||[];

},'dequeue':function(_0x588d27,_0x5e3d1f){
_0x5e3d1f=_0x5e3d1f||'fx';
var _0x59f2b9=_0x36a913['queue'](_0x588d27,_0x5e3d1f),_0xc9ac48=_0x59f2b9['length'],_0x589a73=_0x59f2b9['shift'](),_0x10b2b4=_0x36a913['_queueHooks'](_0x588d27,_0x5e3d1f),_0x3a4579=function(){
_0x36a913['dequeue'](_0x588d27,_0x5e3d1f);

};
'inprogress'===_0x589a73&&(_0x589a73=_0x59f2b9['shift'](),_0xc9ac48--),_0x589a73&&('fx'===_0x5e3d1f&&_0x59f2b9['unshift']('inprogress'),delete _0x10b2b4['stop'],_0x589a73['call'](_0x588d27,_0x3a4579,_0x10b2b4)),!_0xc9ac48&&_0x10b2b4&&_0x10b2b4['empty']['fire']();

},'_queueHooks':function(_0xf97214,_0xbac1e1){
var _0x39467e=_0xbac1e1+'queueHooks';
return _0x3ad9a4['get'](_0xf97214,_0x39467e)||_0x3ad9a4['access'](_0xf97214,_0x39467e,{
'empty':_0x36a913['Callbacks']('once\x20memory')['add'](function(){
_0x3ad9a4['remove'](_0xf97214,[_0xbac1e1+'queue',_0x39467e]);

})
});

}
}),_0x36a913['fn']['extend']({
'queue':function(_0x11b20c,_0x640f2e){
var _0x396a65=0x2;
return'string'!=typeof _0x11b20c&&(_0x640f2e=_0x11b20c,_0x11b20c='fx',_0x396a65--),arguments['length']<_0x396a65?_0x36a913['queue'](this[0x0],_0x11b20c):void 0x0===_0x640f2e?this:this['each'](function(){
var _0x5a3c3f=_0x36a913['queue'](this,_0x11b20c,_0x640f2e);
_0x36a913['_queueHooks'](this,_0x11b20c),'fx'===_0x11b20c&&'inprogress'!==_0x5a3c3f[0x0]&&_0x36a913['dequeue'](this,_0x11b20c);

});

},'dequeue':function(_0x3903ff){
return this['each'](function(){
_0x36a913['dequeue'](this,_0x3903ff);

});

},'clearQueue':function(_0x513af0){
return this['queue'](_0x513af0||'fx',[]);

},'promise':function(_0x1b4512,_0x382cb6){
var _0x1e313d,_0x72cbe1=0x1,_0x270bea=_0x36a913['Deferred'](),_0xae7ea3=this,_0x495bce=this['length'],_0x40854c=function(){
--_0x72cbe1||_0x270bea['resolveWith'](_0xae7ea3,[_0xae7ea3]);

};
'string'!=typeof _0x1b4512&&(_0x382cb6=_0x1b4512,_0x1b4512=void 0x0);
for(_0x1b4512=_0x1b4512||'fx';
_0x495bce--;
)(_0x1e313d=_0x3ad9a4['get'](_0xae7ea3[_0x495bce],_0x1b4512+'queueHooks'))&&_0x1e313d['empty']&&(_0x72cbe1++,_0x1e313d['empty']['add'](_0x40854c));
return _0x40854c(),_0x270bea['promise'](_0x382cb6);

}
});
var _0xf0a814=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x1b7b96=RegExp('^(?:([+-])=|)('+_0xf0a814+')([a-z%]*)$','i'),_0x55c094=['Top','Right','Bottom','Left'],_0x2afec0=function(_0x6780e8,_0x44c85d){
return _0x6780e8=_0x44c85d||_0x6780e8,'none'===_0x6780e8['style']['display']||''===_0x6780e8['style']['display']&&_0x36a913['contains'](_0x6780e8['ownerDocument'],_0x6780e8)&&'none'===_0x36a913['css'](_0x6780e8,'display');

},_0x4878ac=function(_0x210483,_0x5afe59,_0x219ac1,_0xb8d22){
var _0x5f02cc,_0x473fab={

};
for(_0x5f02cc in _0x5afe59)_0x473fab[_0x5f02cc]=_0x210483['style'][_0x5f02cc],_0x210483['style'][_0x5f02cc]=_0x5afe59[_0x5f02cc];
_0x219ac1=_0x219ac1['apply'](_0x210483,_0xb8d22||[]);
for(_0x5f02cc in _0x5afe59)_0x210483['style'][_0x5f02cc]=_0x473fab[_0x5f02cc];
return _0x219ac1;

},_0x2f48fd={

};
_0x36a913['fn']['extend']({
'show':function(){
return _0x21210e(this,!0x0);

},'hide':function(){
return _0x21210e(this);

},'toggle':function(_0x28620a){
return'boolean'==typeof _0x28620a?_0x28620a?this['show']():this['hide']():this['each'](function(){
_0x2afec0(this)?_0x36a913(this)['show']():_0x36a913(this)['hide']();

});

}
});
var _0x5c9187=/^(?:checkbox|radio)$/i,_0x13418f=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x55bb5e=/^$|\/(?:java|ecma)script/i,_0x20f1b2={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x20f1b2['optgroup']=_0x20f1b2['option'],_0x20f1b2['tbody']=_0x20f1b2['tfoot']=_0x20f1b2['colgroup']=_0x20f1b2['caption']=_0x20f1b2['thead'],_0x20f1b2['th']=_0x20f1b2['td'];
var _0xcb6dc8=/<|&#?\w+;
/,_0x1e1d48=_0x4ec673['createDocumentFragment']()['appendChild'](_0x4ec673['createElement']('div')),_0x51e735=_0x4ec673['createElement']('input');
_0x51e735['setAttribute']('type','radio'),_0x51e735['setAttribute']('checked','checked'),_0x51e735['setAttribute']('name','t'),_0x1e1d48['appendChild'](_0x51e735),_0x2222ad['checkClone']=_0x1e1d48['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x1e1d48['innerHTML']='<textarea>x</textarea>',_0x2222ad['noCloneChecked']=!!_0x1e1d48['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x56643a=_0x4ec673['documentElement'],_0x3101d7=/^key/,_0x35709e=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x229fa6=/^([^.]*)(?:\.(.+)|)/;
_0x36a913['event']={
'global':{

},'add':function(_0x10c4df,_0xf17f8e,_0x196529,_0xb7a42,_0x19181c){
var _0x42e5f0,_0x3b506d,_0x2ceb4a,_0x3662e9,_0x14a14a,_0x22fa8d,_0x2a8af4,_0x4a8842,_0x3c6e75,_0x207eeb;
if(_0x14a14a=_0x3ad9a4['get'](_0x10c4df)){
_0x196529['handler']&&(_0x42e5f0=_0x196529,_0x196529=_0x42e5f0['handler'],_0x19181c=_0x42e5f0['selector']),_0x19181c&&_0x36a913['find']['matchesSelector'](_0x56643a,_0x19181c),_0x196529['guid']||(_0x196529['guid']=_0x36a913['guid']++),(_0x3662e9=_0x14a14a['events'])||(_0x3662e9=_0x14a14a['events']={

}),(_0x3b506d=_0x14a14a['handle'])||(_0x3b506d=_0x14a14a['handle']=function(_0x307def){
return'undefined'!=typeof _0x36a913&&_0x36a913['event']['triggered']!==_0x307def['type']?_0x36a913['event']['dispatch']['apply'](_0x10c4df,arguments):void 0x0;

}),_0xf17f8e=(_0xf17f8e||'')['match'](_0x2200bf)||[''];
for(_0x14a14a=_0xf17f8e['length'];
_0x14a14a--;
)_0x2ceb4a=_0x229fa6['exec'](_0xf17f8e[_0x14a14a])||[],_0x3c6e75=_0x207eeb=_0x2ceb4a[0x1],_0x2ceb4a=(_0x2ceb4a[0x2]||'')['split']('.')['sort'](),_0x3c6e75&&(_0x2a8af4=_0x36a913['event']['special'][_0x3c6e75]||{

},_0x3c6e75=(_0x19181c?_0x2a8af4['delegateType']:_0x2a8af4['bindType'])||_0x3c6e75,_0x2a8af4=_0x36a913['event']['special'][_0x3c6e75]||{

},_0x22fa8d=_0x36a913['extend']({
'type':_0x3c6e75,'origType':_0x207eeb,'data':_0xb7a42,'handler':_0x196529,'guid':_0x196529['guid'],'selector':_0x19181c,'needsContext':_0x19181c&&_0x36a913['expr']['match']['needsContext']['test'](_0x19181c),'namespace':_0x2ceb4a['join']('.')
},_0x42e5f0),(_0x4a8842=_0x3662e9[_0x3c6e75])||(_0x4a8842=_0x3662e9[_0x3c6e75]=[],_0x4a8842['delegateCount']=0x0,_0x2a8af4['setup']&&!0x1!==_0x2a8af4['setup']['call'](_0x10c4df,_0xb7a42,_0x2ceb4a,_0x3b506d)||_0x10c4df['addEventListener']&&_0x10c4df['addEventListener'](_0x3c6e75,_0x3b506d)),_0x2a8af4['add']&&(_0x2a8af4['add']['call'](_0x10c4df,_0x22fa8d),_0x22fa8d['handler']['guid']||(_0x22fa8d['handler']['guid']=_0x196529['guid'])),_0x19181c?_0x4a8842['splice'](_0x4a8842['delegateCount']++,0x0,_0x22fa8d):_0x4a8842['push'](_0x22fa8d),_0x36a913['event']['global'][_0x3c6e75]=!0x0);

}
},'remove':function(_0x23dbfd,_0xae5870,_0x3fe0f7,_0x503f7a,_0x20a5af){
var _0x538ab7,_0x1e57a,_0x17e4f9,_0x3fdd86,_0x2f86bb,_0xa4f8d7,_0x5da4ff,_0x1345dd,_0xa015d3,_0x218434,_0x16eb93,_0xeecbe2=_0x3ad9a4['hasData'](_0x23dbfd)&&_0x3ad9a4['get'](_0x23dbfd);
if(_0xeecbe2&&(_0x3fdd86=_0xeecbe2['events'])){
_0xae5870=(_0xae5870||'')['match'](_0x2200bf)||[''];
for(_0x2f86bb=_0xae5870['length'];
_0x2f86bb--;
)if(_0x17e4f9=_0x229fa6['exec'](_0xae5870[_0x2f86bb])||[],_0xa015d3=_0x16eb93=_0x17e4f9[0x1],_0x218434=(_0x17e4f9[0x2]||'')['split']('.')['sort'](),_0xa015d3){
_0x5da4ff=_0x36a913['event']['special'][_0xa015d3]||{

},_0xa015d3=(_0x503f7a?_0x5da4ff['delegateType']:_0x5da4ff['bindType'])||_0xa015d3,_0x1345dd=_0x3fdd86[_0xa015d3]||[],_0x17e4f9=_0x17e4f9[0x2]&&RegExp('(^|\x5c.)'+_0x218434['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x1e57a=_0x538ab7=_0x1345dd['length'];
_0x538ab7--;
)_0xa4f8d7=_0x1345dd[_0x538ab7],!_0x20a5af&&_0x16eb93!==_0xa4f8d7['origType']||_0x3fe0f7&&_0x3fe0f7['guid']!==_0xa4f8d7['guid']||_0x17e4f9&&!_0x17e4f9['test'](_0xa4f8d7['namespace'])||_0x503f7a&&_0x503f7a!==_0xa4f8d7['selector']&&('**'!==_0x503f7a||!_0xa4f8d7['selector'])||(_0x1345dd['splice'](_0x538ab7,0x1),_0xa4f8d7['selector']&&_0x1345dd['delegateCount']--,_0x5da4ff['remove']&&_0x5da4ff['remove']['call'](_0x23dbfd,_0xa4f8d7));
_0x1e57a&&!_0x1345dd['length']&&(_0x5da4ff['teardown']&&!0x1!==_0x5da4ff['teardown']['call'](_0x23dbfd,_0x218434,_0xeecbe2['handle'])||_0x36a913['removeEvent'](_0x23dbfd,_0xa015d3,_0xeecbe2['handle']),delete _0x3fdd86[_0xa015d3]);

}else{
for(_0xa015d3 in _0x3fdd86)_0x36a913['event']['remove'](_0x23dbfd,_0xa015d3+_0xae5870[_0x2f86bb],_0x3fe0f7,_0x503f7a,!0x0);

}_0x36a913['isEmptyObject'](_0x3fdd86)&&_0x3ad9a4['remove'](_0x23dbfd,'handle\x20events');

}
},'dispatch':function(_0x316ea0){
var _0x267183=_0x36a913['event']['fix'](_0x316ea0),_0x3760a4,_0x1c7b7a,_0x3012e1,_0x570c01,_0x3d4e8a,_0x3f0c8d,_0x138ce7=Array(arguments['length']);
_0x1c7b7a=(_0x3ad9a4['get'](this,'events')||{

})[_0x267183['type']]||[];
var _0x599ab7=_0x36a913['event']['special'][_0x267183['type']]||{

};
_0x138ce7[0x0]=_0x267183;
for(_0x3760a4=0x1;
_0x3760a4<arguments['length'];
_0x3760a4++)_0x138ce7[_0x3760a4]=arguments[_0x3760a4];
if(_0x267183['delegateTarget']=this,!_0x599ab7['preDispatch']||!0x1!==_0x599ab7['preDispatch']['call'](this,_0x267183)){
_0x3f0c8d=_0x36a913['event']['handlers']['call'](this,_0x267183,_0x1c7b7a);
for(_0x3760a4=0x0;
(_0x570c01=_0x3f0c8d[_0x3760a4++])&&!_0x267183['isPropagationStopped']();
){
_0x267183['currentTarget']=_0x570c01['elem'];
for(_0x1c7b7a=0x0;
(_0x3d4e8a=_0x570c01['handlers'][_0x1c7b7a++])&&!_0x267183['isImmediatePropagationStopped']();
)_0x267183['rnamespace']&&!_0x267183['rnamespace']['test'](_0x3d4e8a['namespace'])||(_0x267183['handleObj']=_0x3d4e8a,_0x267183['data']=_0x3d4e8a['data'],_0x3012e1=((_0x36a913['event']['special'][_0x3d4e8a['origType']]||{

})['handle']||_0x3d4e8a['handler'])['apply'](_0x570c01['elem'],_0x138ce7),void 0x0!==_0x3012e1&&!0x1===(_0x267183['result']=_0x3012e1)&&(_0x267183['preventDefault'](),_0x267183['stopPropagation']()));

}return _0x599ab7['postDispatch']&&_0x599ab7['postDispatch']['call'](this,_0x267183),_0x267183['result'];

}
},'handlers':function(_0x14c02d,_0x2b6d34){
var _0x3aa367,_0x437fa2,_0x5ab404,_0x4e77f3,_0x2fea49,_0x4ce045=[],_0x33e227=_0x2b6d34['delegateCount'],_0x2137f5=_0x14c02d['target'];
if(_0x33e227&&_0x2137f5['nodeType']&&!('click'===_0x14c02d['type']&&0x1<=_0x14c02d['button'])){
for(;
_0x2137f5!==this;
_0x2137f5=_0x2137f5['parentNode']||this)if(0x1===_0x2137f5['nodeType']&&('click'!==_0x14c02d['type']||!0x0!==_0x2137f5['disabled'])){
_0x4e77f3=[],_0x2fea49={

};
for(_0x3aa367=0x0;
_0x3aa367<_0x33e227;
_0x3aa367++)_0x437fa2=_0x2b6d34[_0x3aa367],_0x5ab404=_0x437fa2['selector']+'\x20',void 0x0===_0x2fea49[_0x5ab404]&&(_0x2fea49[_0x5ab404]=_0x437fa2['needsContext']?-0x1<_0x36a913(_0x5ab404,this)['index'](_0x2137f5):_0x36a913['find'](_0x5ab404,this,null,[_0x2137f5])['length']),_0x2fea49[_0x5ab404]&&_0x4e77f3['push'](_0x437fa2);
_0x4e77f3['length']&&_0x4ce045['push']({
'elem':_0x2137f5,'handlers':_0x4e77f3
});

}
}return _0x2137f5=this,_0x33e227<_0x2b6d34['length']&&_0x4ce045['push']({
'elem':_0x2137f5,'handlers':_0x2b6d34['slice'](_0x33e227)
}),_0x4ce045;

},'addProp':function(_0xdce3f,_0x32086e){
Object['defineProperty'](_0x36a913['Event']['prototype'],_0xdce3f,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x36a913['isFunction'](_0x32086e)?function(){
if(this['originalEvent'])return _0x32086e(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0xdce3f];

},'set':function(_0x5b8acf){
Object['defineProperty'](this,_0xdce3f,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x5b8acf
});

}
});

},'fix':function(_0x1918fd){
return _0x1918fd[_0x36a913['expando']]?_0x1918fd:new _0x36a913['Event'](_0x1918fd);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x5959d5()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x5959d5()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x91a3c5(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x50d3e8){
return _0x91a3c5(_0x50d3e8['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x3e3e81){
void 0x0!==_0x3e3e81['result']&&_0x3e3e81['originalEvent']&&(_0x3e3e81['originalEvent']['returnValue']=_0x3e3e81['result']);

}
}
}
},_0x36a913['removeEvent']=function(_0x240abd,_0x558f13,_0x50b9a0){
_0x240abd['removeEventListener']&&_0x240abd['removeEventListener'](_0x558f13,_0x50b9a0);

},_0x36a913['Event']=function(_0x328384,_0x139c94){
return this instanceof _0x36a913['Event']?(_0x328384&&_0x328384['type']?(this['originalEvent']=_0x328384,this['type']=_0x328384['type'],this['isDefaultPrevented']=_0x328384['defaultPrevented']||void 0x0===_0x328384['defaultPrevented']&&!0x1===_0x328384['returnValue']?_0x31ab71:_0x5b7241,this['target']=_0x328384['target']&&0x3===_0x328384['target']['nodeType']?_0x328384['target']['parentNode']:_0x328384['target'],this['currentTarget']=_0x328384['currentTarget'],this['relatedTarget']=_0x328384['relatedTarget']):this['type']=_0x328384,_0x139c94&&_0x36a913['extend'](this,_0x139c94),this['timeStamp']=_0x328384&&_0x328384['timeStamp']||_0x36a913['now'](),void(this[_0x36a913['expando']]=!0x0)):new _0x36a913['Event'](_0x328384,_0x139c94);

},_0x36a913['Event']['prototype']={
'constructor':_0x36a913['Event'],'isDefaultPrevented':_0x5b7241,'isPropagationStopped':_0x5b7241,'isImmediatePropagationStopped':_0x5b7241,'isSimulated':!0x1,'preventDefault':function(){
var _0x4e3f9d=this['originalEvent'];
this['isDefaultPrevented']=_0x31ab71,_0x4e3f9d&&!this['isSimulated']&&_0x4e3f9d['preventDefault']();

},'stopPropagation':function(){
var _0x2e90db=this['originalEvent'];
this['isPropagationStopped']=_0x31ab71,_0x2e90db&&!this['isSimulated']&&_0x2e90db['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x2cb1b6=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x31ab71,_0x2cb1b6&&!this['isSimulated']&&_0x2cb1b6['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x36a913['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x912003){
var _0x213ae7=_0x912003['button'];
return null==_0x912003['which']&&_0x3101d7['test'](_0x912003['type'])?null!=_0x912003['charCode']?_0x912003['charCode']:_0x912003['keyCode']:!_0x912003['which']&&void 0x0!==_0x213ae7&&_0x35709e['test'](_0x912003['type'])?0x1&_0x213ae7?0x1:0x2&_0x213ae7?0x3:0x4&_0x213ae7?0x2:0x0:_0x912003['which'];

}
},_0x36a913['event']['addProp']),_0x36a913['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x25eb2e,_0x51cf11){
_0x36a913['event']['special'][_0x25eb2e]={
'delegateType':_0x51cf11,'bindType':_0x51cf11,'handle':function(_0x114e80){
var _0x20ead9,_0x26d367=_0x114e80['relatedTarget'],_0x2c53b8=_0x114e80['handleObj'];
return _0x26d367&&(_0x26d367===this||_0x36a913['contains'](this,_0x26d367))||(_0x114e80['type']=_0x2c53b8['origType'],_0x20ead9=_0x2c53b8['handler']['apply'](this,arguments),_0x114e80['type']=_0x51cf11),_0x20ead9;

}
};

}),_0x36a913['fn']['extend']({
'on':function(_0x5d1393,_0x369227,_0x24c055,_0x5d6920){
return _0x3e2fb2(this,_0x5d1393,_0x369227,_0x24c055,_0x5d6920);

},'one':function(_0x8b7fe6,_0x3d6e2a,_0x43ab7d,_0x2bef72){
return _0x3e2fb2(this,_0x8b7fe6,_0x3d6e2a,_0x43ab7d,_0x2bef72,0x1);

},'off':function(_0x1ccf4b,_0x223b97,_0x194e3b){
var _0xba3e43,_0x108030;
if(_0x1ccf4b&&_0x1ccf4b['preventDefault']&&_0x1ccf4b['handleObj'])return _0xba3e43=_0x1ccf4b['handleObj'],_0x36a913(_0x1ccf4b['delegateTarget'])['off'](_0xba3e43['namespace']?_0xba3e43['origType']+'.'+_0xba3e43['namespace']:_0xba3e43['origType'],_0xba3e43['selector'],_0xba3e43['handler']),this;
if('object'==typeof _0x1ccf4b){
for(_0x108030 in _0x1ccf4b)this['off'](_0x108030,_0x223b97,_0x1ccf4b[_0x108030]);
return this;

}return!0x1!==_0x223b97&&'function'!=typeof _0x223b97||(_0x194e3b=_0x223b97,_0x223b97=void 0x0),!0x1===_0x194e3b&&(_0x194e3b=_0x5b7241),this['each'](function(){
_0x36a913['event']['remove'](this,_0x1ccf4b,_0x194e3b,_0x223b97);

});

}
});
var _0x4109ae=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x47ff2b=/<script|<style|<link/i,_0x5dcd51=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x4e8158=/^true\/(.*)/,_0x5d267c=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x36a913['extend']({
'htmlPrefilter':function(_0x515a8d){
return _0x515a8d['replace'](_0x4109ae,'<$1></$2>');

},'clone':function(_0x3ba378,_0xde0970,_0xb31619){
var _0x3261b9,_0x1d2c93,_0x2b4f3e,_0x418437,_0x4d9283=_0x3ba378['cloneNode'](!0x0),_0x517e98=_0x36a913['contains'](_0x3ba378['ownerDocument'],_0x3ba378);
if(!_0x2222ad['noCloneChecked']&&!(0x1!==_0x3ba378['nodeType']&&0xb!==_0x3ba378['nodeType']||_0x36a913['isXMLDoc'](_0x3ba378))){
_0x418437=_0x19f3fd(_0x4d9283),_0x2b4f3e=_0x19f3fd(_0x3ba378),_0x3261b9=0x0;
for(_0x1d2c93=_0x2b4f3e['length'];
_0x3261b9<_0x1d2c93;
_0x3261b9++){
var _0x37b526=_0x2b4f3e[_0x3261b9],_0x3c42a0=_0x418437[_0x3261b9],_0x117aff=_0x3c42a0['nodeName']['toLowerCase']();
'input'===_0x117aff&&_0x5c9187['test'](_0x37b526['type'])?_0x3c42a0['checked']=_0x37b526['checked']:'input'!==_0x117aff&&'textarea'!==_0x117aff||(_0x3c42a0['defaultValue']=_0x37b526['defaultValue']);

}
}if(_0xde0970){
if(_0xb31619){
_0x2b4f3e=_0x2b4f3e||_0x19f3fd(_0x3ba378),_0x418437=_0x418437||_0x19f3fd(_0x4d9283),_0x3261b9=0x0;
for(_0x1d2c93=_0x2b4f3e['length'];
_0x3261b9<_0x1d2c93;
_0x3261b9++)_0x596e10(_0x2b4f3e[_0x3261b9],_0x418437[_0x3261b9]);

}else _0x596e10(_0x3ba378,_0x4d9283);

}return _0x418437=_0x19f3fd(_0x4d9283,'script'),0x0<_0x418437['length']&&_0x1b20f4(_0x418437,!_0x517e98&&_0x19f3fd(_0x3ba378,'script')),_0x4d9283;

},'cleanData':function(_0x3c2cdf){
for(var _0x92d17,_0x5027eb,_0x5a3a61,_0x589f47=_0x36a913['event']['special'],_0x402d97=0x0;
void 0x0!==(_0x5027eb=_0x3c2cdf[_0x402d97]);
_0x402d97++)if(_0x40a114(_0x5027eb)){
if(_0x92d17=_0x5027eb[_0x3ad9a4['expando']]){
if(_0x92d17['events']){
for(_0x5a3a61 in _0x92d17['events'])_0x589f47[_0x5a3a61]?_0x36a913['event']['remove'](_0x5027eb,_0x5a3a61):_0x36a913['removeEvent'](_0x5027eb,_0x5a3a61,_0x92d17['handle']);

}_0x5027eb[_0x3ad9a4['expando']]=void 0x0;

}_0x5027eb[_0x149601['expando']]&&(_0x5027eb[_0x149601['expando']]=void 0x0);

}
}
}),_0x36a913['fn']['extend']({
'detach':function(_0x495c33){
return _0x263ee9(this,_0x495c33,!0x0);

},'remove':function(_0x36b0bf){
return _0x263ee9(this,_0x36b0bf);

},'text':function(_0x6168c4){
return _0x287c30(this,function(_0x3ff5c7){
return void 0x0===_0x3ff5c7?_0x36a913['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x3ff5c7);

});

},null,_0x6168c4,arguments['length']);

},'append':function(){
return _0x5215c4(this,arguments,function(_0x5f73db){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0xef38df(this,_0x5f73db)['appendChild'](_0x5f73db);

});

},'prepend':function(){
return _0x5215c4(this,arguments,function(_0x539625){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x459a27=_0xef38df(this,_0x539625);
_0x459a27['insertBefore'](_0x539625,_0x459a27['firstChild']);

}
});

},'before':function(){
return _0x5215c4(this,arguments,function(_0x55b5b6){
this['parentNode']&&this['parentNode']['insertBefore'](_0x55b5b6,this);

});

},'after':function(){
return _0x5215c4(this,arguments,function(_0x5555eb){
this['parentNode']&&this['parentNode']['insertBefore'](_0x5555eb,this['nextSibling']);

});

},'empty':function(){
for(var _0x3510ca,_0x148470=0x0;
null!=(_0x3510ca=this[_0x148470]);
_0x148470++)0x1===_0x3510ca['nodeType']&&(_0x36a913['cleanData'](_0x19f3fd(_0x3510ca,!0x1)),_0x3510ca['textContent']='');
return this;

},'clone':function(_0x19d3cd,_0x41a5d2){
return _0x19d3cd=null!=_0x19d3cd&&_0x19d3cd,_0x41a5d2=null==_0x41a5d2?_0x19d3cd:_0x41a5d2,this['map'](function(){
return _0x36a913['clone'](this,_0x19d3cd,_0x41a5d2);

});

},'html':function(_0x4f3d5a){
return _0x287c30(this,function(_0x51e3ba){
var _0xed4d48=this[0x0]||{

},_0x1b7f42=0x0,_0x56a6f6=this['length'];
if(void 0x0===_0x51e3ba&&0x1===_0xed4d48['nodeType'])return _0xed4d48['innerHTML'];
if('string'==typeof _0x51e3ba&&!_0x47ff2b['test'](_0x51e3ba)&&!_0x20f1b2[(_0x13418f['exec'](_0x51e3ba)||['',''])[0x1]['toLowerCase']()]){
_0x51e3ba=_0x36a913['htmlPrefilter'](_0x51e3ba);
try{
for(;
_0x1b7f42<_0x56a6f6;
_0x1b7f42++)_0xed4d48=this[_0x1b7f42]||{

},0x1===_0xed4d48['nodeType']&&(_0x36a913['cleanData'](_0x19f3fd(_0xed4d48,!0x1)),_0xed4d48['innerHTML']=_0x51e3ba);
_0xed4d48=0x0;

}catch(_0x4b5b5c){

}
}_0xed4d48&&this['empty']()['append'](_0x51e3ba);

},null,_0x4f3d5a,arguments['length']);

},'replaceWith':function(){
var _0x37b26d=[];
return _0x5215c4(this,arguments,function(_0x3f0d69){
var _0x2bce51=this['parentNode'];
0x0>_0x36a913['inArray'](this,_0x37b26d)&&(_0x36a913['cleanData'](_0x19f3fd(this)),_0x2bce51&&_0x2bce51['replaceChild'](_0x3f0d69,this));

},_0x37b26d);

}
}),_0x36a913['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x15dd28,_0xf64375){
_0x36a913['fn'][_0x15dd28]=function(_0xf73b1e){
for(var _0xe4b0a3=[],_0x339e32=_0x36a913(_0xf73b1e),_0x449d83=_0x339e32['length']-0x1,_0x1ae1ae=0x0;
_0x1ae1ae<=_0x449d83;
_0x1ae1ae++)_0xf73b1e=_0x1ae1ae===_0x449d83?this:this['clone'](!0x0),_0x36a913(_0x339e32[_0x1ae1ae])[_0xf64375](_0xf73b1e),_0x24350d['apply'](_0xe4b0a3,_0xf73b1e['get']());
return this['pushStack'](_0xe4b0a3);

};

});
var _0x327783=/^margin/,_0x2141fa=RegExp('^('+_0xf0a814+')(?!px)[a-z%]+$','i'),_0x21981d=function(_0x1c3698){
var _0xc4e7e2=_0x1c3698['ownerDocument']['defaultView'];
return _0xc4e7e2&&_0xc4e7e2['opener']||(_0xc4e7e2=_0x295c81),_0xc4e7e2['getComputedStyle'](_0x1c3698);

},_0x234d39=function(){
if(_0x22ccd4){
_0x22ccd4['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x22ccd4['innerHTML']='',_0x56643a['appendChild'](_0x487ea3);
var _0x2a5e63=_0x295c81['getComputedStyle'](_0x22ccd4);
_0x4aebac='1%'!==_0x2a5e63['top'],_0x1400c4='2px'===_0x2a5e63['marginLeft'],_0x50061a='4px'===_0x2a5e63['width'],_0x22ccd4['style']['marginRight']='50%',_0x143778='4px'===_0x2a5e63['marginRight'],_0x56643a['removeChild'](_0x487ea3),_0x22ccd4=null;

}
},_0x4aebac,_0x50061a,_0x143778,_0x1400c4,_0x487ea3=_0x4ec673['createElement']('div'),_0x22ccd4=_0x4ec673['createElement']('div');
_0x22ccd4['style']&&(_0x22ccd4['style']['backgroundClip']='content-box',_0x22ccd4['cloneNode'](!0x0)['style']['backgroundClip']='',_0x2222ad['clearCloneStyle']='content-box'===_0x22ccd4['style']['backgroundClip'],_0x487ea3['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x487ea3['appendChild'](_0x22ccd4),_0x36a913['extend'](_0x2222ad,{
'pixelPosition':function(){
return _0x234d39(),_0x4aebac;

},'boxSizingReliable':function(){
return _0x234d39(),_0x50061a;

},'pixelMarginRight':function(){
return _0x234d39(),_0x143778;

},'reliableMarginLeft':function(){
return _0x234d39(),_0x1400c4;

}
})),!0x0;
var _0x4dcd3e=/^(none|table(?!-c[ea]).+)/,_0x4a9c74=/^--/,_0x171166={
'position':'absolute','visibility':'hidden','display':'block'
},_0xf1a596={
'letterSpacing':'0','fontWeight':'400'
},_0x420ea3=['Webkit','Moz','ms'],_0x4fcdff=_0x4ec673['createElement']('div')['style'];
_0x36a913['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x3d319b,_0x7b6482){
if(_0x7b6482){
var _0x193a9b=_0x3bce01(_0x3d319b,'opacity');
return''===_0x193a9b?'1':_0x193a9b;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x58a23f,_0xd5e74,_0x1810a2,_0x4b941c){
if(_0x58a23f&&0x3!==_0x58a23f['nodeType']&&0x8!==_0x58a23f['nodeType']&&_0x58a23f['style']){
var _0x507c59,_0x3516b7,_0x155234,_0xd91049=_0x36a913['camelCase'](_0xd5e74),_0x1ec807=_0x4a9c74['test'](_0xd5e74),_0x5fbf0a=_0x58a23f['style'];
return _0x1ec807||(_0xd5e74=_0x170462(_0xd91049)),_0x155234=_0x36a913['cssHooks'][_0xd5e74]||_0x36a913['cssHooks'][_0xd91049],void 0x0===_0x1810a2?_0x155234&&'get'in _0x155234&&void 0x0!==(_0x507c59=_0x155234['get'](_0x58a23f,!0x1,_0x4b941c))?_0x507c59:_0x5fbf0a[_0xd5e74]:(_0x3516b7=typeof _0x1810a2,'string'===_0x3516b7&&(_0x507c59=_0x1b7b96['exec'](_0x1810a2))&&_0x507c59[0x1]&&(_0x1810a2=_0x1f4502(_0x58a23f,_0xd5e74,_0x507c59),_0x3516b7='number'),null!=_0x1810a2&&_0x1810a2===_0x1810a2&&('number'===_0x3516b7&&(_0x1810a2+=_0x507c59&&_0x507c59[0x3]||(_0x36a913['cssNumber'][_0xd91049]?'':'px')),_0x2222ad['clearCloneStyle']||''!==_0x1810a2||0x0!==_0xd5e74['indexOf']('background')||(_0x5fbf0a[_0xd5e74]='inherit'),_0x155234&&'set'in _0x155234&&void 0x0===(_0x1810a2=_0x155234['set'](_0x58a23f,_0x1810a2,_0x4b941c))||(_0x1ec807?_0x5fbf0a['setProperty'](_0xd5e74,_0x1810a2):_0x5fbf0a[_0xd5e74]=_0x1810a2)),void 0x0);

}
},'css':function(_0x5a05c6,_0x4bca2b,_0x9c62ec,_0x2cdf63){
var _0x4b775d,_0x245620,_0x1545c9,_0x5cf32d=_0x36a913['camelCase'](_0x4bca2b);
return _0x4a9c74['test'](_0x4bca2b)||(_0x4bca2b=_0x170462(_0x5cf32d)),_0x1545c9=_0x36a913['cssHooks'][_0x4bca2b]||_0x36a913['cssHooks'][_0x5cf32d],_0x1545c9&&'get'in _0x1545c9&&(_0x4b775d=_0x1545c9['get'](_0x5a05c6,!0x0,_0x9c62ec)),void 0x0===_0x4b775d&&(_0x4b775d=_0x3bce01(_0x5a05c6,_0x4bca2b,_0x2cdf63)),'normal'===_0x4b775d&&_0x4bca2b in _0xf1a596&&(_0x4b775d=_0xf1a596[_0x4bca2b]),''===_0x9c62ec||_0x9c62ec?(_0x245620=parseFloat(_0x4b775d),!0x0===_0x9c62ec||isFinite(_0x245620)?_0x245620||0x0:_0x4b775d):_0x4b775d;

}
}),_0x36a913['each'](['height','width'],function(_0x24e44c,_0x3d8852){
_0x36a913['cssHooks'][_0x3d8852]={
'get':function(_0x460ff4,_0x10f133,_0x2526bd){
if(_0x10f133)return!_0x4dcd3e['test'](_0x36a913['css'](_0x460ff4,'display'))||_0x460ff4['getClientRects']()['length']&&_0x460ff4['getBoundingClientRect']()['width']?_0x613a14(_0x460ff4,_0x3d8852,_0x2526bd):_0x4878ac(_0x460ff4,_0x171166,function(){
return _0x613a14(_0x460ff4,_0x3d8852,_0x2526bd);

});

},'set':function(_0x599cb8,_0x2ab581,_0xcc7e57){
var _0x5d4480,_0x99264=_0xcc7e57&&_0x21981d(_0x599cb8);
return _0xcc7e57=_0xcc7e57&&_0x52aed0(_0x599cb8,_0x3d8852,_0xcc7e57,'border-box'===_0x36a913['css'](_0x599cb8,'boxSizing',!0x1,_0x99264),_0x99264),(_0xcc7e57&&(_0x5d4480=_0x1b7b96['exec'](_0x2ab581))&&'px'!==(_0x5d4480[0x3]||'px')&&(_0x599cb8['style'][_0x3d8852]=_0x2ab581,_0x2ab581=_0x36a913['css'](_0x599cb8,_0x3d8852)),_0x11136a(_0x599cb8,_0x2ab581,_0xcc7e57));

}
};

}),_0x36a913['cssHooks']['marginLeft']=_0x43c9cd(_0x2222ad['reliableMarginLeft'],function(_0x2295e7,_0xec5c3e){
if(_0xec5c3e)return(parseFloat(_0x3bce01(_0x2295e7,'marginLeft'))||_0x2295e7['getBoundingClientRect']()['left']-_0x4878ac(_0x2295e7,{
'marginLeft':0x0
},function(){
return _0x2295e7['getBoundingClientRect']()['left'];

}))+'px';

}),_0x36a913['each']({
'margin':'','padding':'','border':'Width'
},function(_0x178b4d,_0x2a991c){
_0x36a913['cssHooks'][_0x178b4d+_0x2a991c]={
'expand':function(_0x4c9f99){
var _0x11fe11=0x0,_0x30909b={

};
for(_0x4c9f99='string'==typeof _0x4c9f99?_0x4c9f99['split']('\x20'):[_0x4c9f99];
0x4>_0x11fe11;
_0x11fe11++)_0x30909b[_0x178b4d+_0x55c094[_0x11fe11]+_0x2a991c]=_0x4c9f99[_0x11fe11]||_0x4c9f99[_0x11fe11-0x2]||_0x4c9f99[0x0];
return _0x30909b;

}
},_0x327783['test'](_0x178b4d)||(_0x36a913['cssHooks'][_0x178b4d+_0x2a991c]['set']=_0x11136a);

}),_0x36a913['fn']['extend']({
'css':function(_0x3ce340,_0x4976ca){
return _0x287c30(this,function(_0x42e45a,_0x6b8ff1,_0x33b641){
var _0x2c8741,_0x2d39f3={

},_0x4b5bce=0x0;
if(Array['isArray'](_0x6b8ff1)){
_0x33b641=_0x21981d(_0x42e45a);
for(_0x2c8741=_0x6b8ff1['length'];
_0x4b5bce<_0x2c8741;
_0x4b5bce++)_0x2d39f3[_0x6b8ff1[_0x4b5bce]]=_0x36a913['css'](_0x42e45a,_0x6b8ff1[_0x4b5bce],!0x1,_0x33b641);
return _0x2d39f3;

}return void 0x0!==_0x33b641?_0x36a913['style'](_0x42e45a,_0x6b8ff1,_0x33b641):_0x36a913['css'](_0x42e45a,_0x6b8ff1);

},_0x3ce340,_0x4976ca,0x1<arguments['length']);

}
}),_0x36a913['Tween']=_0x5d69f4,_0x5d69f4['prototype']={
'constructor':_0x5d69f4,'init':function(_0xb70404,_0x5bf3c1,_0x16a7e6,_0x550396,_0x5b471d,_0x35c989){
this['elem']=_0xb70404,this['prop']=_0x16a7e6,this['easing']=_0x5b471d||_0x36a913['easing']['_default'],this['options']=_0x5bf3c1,this['start']=this['now']=this['cur'](),this['end']=_0x550396,this['unit']=_0x35c989||(_0x36a913['cssNumber'][_0x16a7e6]?'':'px');

},'cur':function(){
var _0x108aad=_0x5d69f4['propHooks'][this['prop']];
return _0x108aad&&_0x108aad['get']?_0x108aad['get'](this):_0x5d69f4['propHooks']['_default']['get'](this);

},'run':function(_0x528ff3){
var _0x51a0cb,_0x4085f8=_0x5d69f4['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x51a0cb=_0x36a913['easing'][this['easing']](_0x528ff3,this['options']['duration']*_0x528ff3,0x0,0x1,this['options']['duration']):this['pos']=_0x51a0cb=_0x528ff3,this['now']=(this['end']-this['start'])*_0x51a0cb+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x4085f8&&_0x4085f8['set']?_0x4085f8['set'](this):_0x5d69f4['propHooks']['_default']['set'](this),this;

}
},_0x5d69f4['prototype']['init']['prototype']=_0x5d69f4['prototype'],_0x5d69f4['propHooks']={
'_default':{
'get':function(_0x30c988){
var _0x4c90de;
return 0x1!==_0x30c988['elem']['nodeType']||null!=_0x30c988['elem'][_0x30c988['prop']]&&null==_0x30c988['elem']['style'][_0x30c988['prop']]?_0x30c988['elem'][_0x30c988['prop']]:(_0x4c90de=_0x36a913['css'](_0x30c988['elem'],_0x30c988['prop'],''),_0x4c90de&&'auto'!==_0x4c90de?_0x4c90de:0x0);

},'set':function(_0x1b45db){
_0x36a913['fx']['step'][_0x1b45db['prop']]?_0x36a913['fx']['step'][_0x1b45db['prop']](_0x1b45db):0x1!==_0x1b45db['elem']['nodeType']||null==_0x1b45db['elem']['style'][_0x36a913['cssProps'][_0x1b45db['prop']]]&&!_0x36a913['cssHooks'][_0x1b45db['prop']]?_0x1b45db['elem'][_0x1b45db['prop']]=_0x1b45db['now']:_0x36a913['style'](_0x1b45db['elem'],_0x1b45db['prop'],_0x1b45db['now']+_0x1b45db['unit']);

}
}
},_0x5d69f4['propHooks']['scrollTop']=_0x5d69f4['propHooks']['scrollLeft']={
'set':function(_0x19ba3d){
_0x19ba3d['elem']['nodeType']&&_0x19ba3d['elem']['parentNode']&&(_0x19ba3d['elem'][_0x19ba3d['prop']]=_0x19ba3d['now']);

}
},_0x36a913['easing']={
'linear':function(_0x30ff12){
return _0x30ff12;

},'swing':function(_0x14bbb7){
return 0.5-Math['cos'](_0x14bbb7*Math['PI'])/0x2;

},'_default':'swing'
},_0x36a913['fx']=_0x5d69f4['prototype']['init'],_0x36a913['fx']['step']={

};
var _0x2e692e,_0x56dae2,_0x56bf19=/^(?:toggle|show|hide)$/,_0x2a14a3=/queueHooks$/;
_0x36a913['Animation']=_0x36a913['extend'](_0x59b1a8,{
'tweeners':{
'*':[function(_0x401581,_0x627eaa){
var _0x7228ac=this['createTween'](_0x401581,_0x627eaa);
return _0x1f4502(_0x7228ac['elem'],_0x401581,_0x1b7b96['exec'](_0x627eaa),_0x7228ac),_0x7228ac;

}]
},'tweener':function(_0x5767be,_0x133d8d){
_0x36a913['isFunction'](_0x5767be)?(_0x133d8d=_0x5767be,_0x5767be=['*']):_0x5767be=_0x5767be['match'](_0x2200bf);
for(var _0x28aecc,_0x481206=0x0,_0x1b5b7b=_0x5767be['length'];
_0x481206<_0x1b5b7b;
_0x481206++)_0x28aecc=_0x5767be[_0x481206],_0x59b1a8['tweeners'][_0x28aecc]=_0x59b1a8['tweeners'][_0x28aecc]||[],_0x59b1a8['tweeners'][_0x28aecc]['unshift'](_0x133d8d);

},'prefilters':[function(_0x45547e,_0x1a7dfd,_0x2c0a04){
var _0x528dbc,_0x407929,_0x1c8daf,_0x31a549,_0x221414,_0x7a74e,_0x55b60d,_0x11e408,_0x3b894b='width'in _0x1a7dfd||'height'in _0x1a7dfd,_0x121392=this,_0x4ad438={

},_0x521709=_0x45547e['style'],_0x30f1df=_0x45547e['nodeType']&&_0x2afec0(_0x45547e),_0x502069=_0x3ad9a4['get'](_0x45547e,'fxshow');
_0x2c0a04['queue']||(_0x31a549=_0x36a913['_queueHooks'](_0x45547e,'fx'),null==_0x31a549['unqueued']&&(_0x31a549['unqueued']=0x0,_0x221414=_0x31a549['empty']['fire'],_0x31a549['empty']['fire']=function(){
_0x31a549['unqueued']||_0x221414();

}),_0x31a549['unqueued']++,_0x121392['always'](function(){
_0x121392['always'](function(){
_0x31a549['unqueued']--,_0x36a913['queue'](_0x45547e,'fx')['length']||_0x31a549['empty']['fire']();

});

}));
for(_0x528dbc in _0x1a7dfd)if(_0x407929=_0x1a7dfd[_0x528dbc],_0x56bf19['test'](_0x407929)){
if(delete _0x1a7dfd[_0x528dbc],_0x1c8daf=_0x1c8daf||'toggle'===_0x407929,_0x407929===(_0x30f1df?'hide':'show')){
if('show'!==_0x407929||!_0x502069||void 0x0===_0x502069[_0x528dbc])continue;
_0x30f1df=!0x0;

}_0x4ad438[_0x528dbc]=_0x502069&&_0x502069[_0x528dbc]||_0x36a913['style'](_0x45547e,_0x528dbc);

}if(_0x7a74e=!_0x36a913['isEmptyObject'](_0x1a7dfd),_0x7a74e||!_0x36a913['isEmptyObject'](_0x4ad438)){
for(_0x528dbc in(_0x3b894b&&0x1===_0x45547e['nodeType']&&(_0x2c0a04['overflow']=[_0x521709['overflow'],_0x521709['overflowX'],_0x521709['overflowY']],_0x55b60d=_0x502069&&_0x502069['display'],null==_0x55b60d&&(_0x55b60d=_0x3ad9a4['get'](_0x45547e,'display')),_0x11e408=_0x36a913['css'](_0x45547e,'display'),'none'===_0x11e408&&(_0x55b60d?_0x11e408=_0x55b60d:(_0x21210e([_0x45547e],!0x0),_0x55b60d=_0x45547e['style']['display']||_0x55b60d,_0x11e408=_0x36a913['css'](_0x45547e,'display'),_0x21210e([_0x45547e]))),('inline'===_0x11e408||'inline-block'===_0x11e408&&null!=_0x55b60d)&&'none'===_0x36a913['css'](_0x45547e,'float')&&(_0x7a74e||(_0x121392['done'](function(){
_0x521709['display']=_0x55b60d;

}),null==_0x55b60d&&(_0x11e408=_0x521709['display'],_0x55b60d='none'===_0x11e408?'':_0x11e408)),_0x521709['display']='inline-block')),_0x2c0a04['overflow']&&(_0x521709['overflow']='hidden',_0x121392['always'](function(){
_0x521709['overflow']=_0x2c0a04['overflow'][0x0],_0x521709['overflowX']=_0x2c0a04['overflow'][0x1],_0x521709['overflowY']=_0x2c0a04['overflow'][0x2];

})),_0x7a74e=!0x1,_0x4ad438))_0x7a74e||(_0x502069?'hidden'in _0x502069&&(_0x30f1df=_0x502069['hidden']):_0x502069=_0x3ad9a4['access'](_0x45547e,'fxshow',{
'display':_0x55b60d
}),_0x1c8daf&&(_0x502069['hidden']=!_0x30f1df),_0x30f1df&&_0x21210e([_0x45547e],!0x0),_0x121392['done'](function(){
_0x30f1df||_0x21210e([_0x45547e]),_0x3ad9a4['remove'](_0x45547e,'fxshow');
for(_0x528dbc in _0x4ad438)_0x36a913['style'](_0x45547e,_0x528dbc,_0x4ad438[_0x528dbc]);

})),_0x7a74e=_0x356837(_0x30f1df?_0x502069[_0x528dbc]:0x0,_0x528dbc,_0x121392),_0x528dbc in _0x502069||(_0x502069[_0x528dbc]=_0x7a74e['start'],_0x30f1df&&(_0x7a74e['end']=_0x7a74e['start'],_0x7a74e['start']=0x0));

}
}],'prefilter':function(_0x115dbe,_0x11d379){
_0x11d379?_0x59b1a8['prefilters']['unshift'](_0x115dbe):_0x59b1a8['prefilters']['push'](_0x115dbe);

}
}),_0x36a913['speed']=function(_0x381f89,_0x1b97c4,_0x44e2f6){
var _0x139946=_0x381f89&&'object'==typeof _0x381f89?_0x36a913['extend']({

},_0x381f89):{
'complete':_0x44e2f6||!_0x44e2f6&&_0x1b97c4||_0x36a913['isFunction'](_0x381f89)&&_0x381f89,'duration':_0x381f89,'easing':_0x44e2f6&&_0x1b97c4||_0x1b97c4&&!_0x36a913['isFunction'](_0x1b97c4)&&_0x1b97c4
};
return _0x36a913['fx']['off']?_0x139946['duration']=0x0:'number'!=typeof _0x139946['duration']&&(_0x139946['duration']in _0x36a913['fx']['speeds']?_0x139946['duration']=_0x36a913['fx']['speeds'][_0x139946['duration']]:_0x139946['duration']=_0x36a913['fx']['speeds']['_default']),null!=_0x139946['queue']&&!0x0!==_0x139946['queue']||(_0x139946['queue']='fx'),_0x139946['old']=_0x139946['complete'],_0x139946['complete']=function(){
_0x36a913['isFunction'](_0x139946['old'])&&_0x139946['old']['call'](this),_0x139946['queue']&&_0x36a913['dequeue'](this,_0x139946['queue']);

},_0x139946;

},_0x36a913['fn']['extend']({
'fadeTo':function(_0x5b9482,_0x50f9ea,_0x32e788,_0x1605a1){
return this['filter'](_0x2afec0)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x50f9ea
},_0x5b9482,_0x32e788,_0x1605a1);

},'animate':function(_0x282ed6,_0x3ac6f5,_0x51a446,_0x7832b9){
var _0xebcd0c=_0x36a913['isEmptyObject'](_0x282ed6),_0x31acc9=_0x36a913['speed'](_0x3ac6f5,_0x51a446,_0x7832b9);
return _0x3ac6f5=function(){
var _0x1a53c2=_0x59b1a8(this,_0x36a913['extend']({

},_0x282ed6),_0x31acc9);
(_0xebcd0c||_0x3ad9a4['get'](this,'finish'))&&_0x1a53c2['stop'](!0x0);

},(_0x3ac6f5['finish']=_0x3ac6f5,_0xebcd0c||!0x1===_0x31acc9['queue']?this['each'](_0x3ac6f5):this['queue'](_0x31acc9['queue'],_0x3ac6f5));

},'stop':function(_0x20b778,_0x30577f,_0x1c190f){
var _0x577560=function(_0x3f251c){
var _0x3c2e01=_0x3f251c['stop'];
delete _0x3f251c['stop'],_0x3c2e01(_0x1c190f);

};
return'string'!=typeof _0x20b778&&(_0x1c190f=_0x30577f,_0x30577f=_0x20b778,_0x20b778=void 0x0),_0x30577f&&!0x1!==_0x20b778&&this['queue'](_0x20b778||'fx',[]),this['each'](function(){
var _0xadfb79=!0x0,_0x2771e8=null!=_0x20b778&&_0x20b778+'queueHooks',_0x4a8c4a=_0x36a913['timers'],_0x56d5f5=_0x3ad9a4['get'](this);
if(_0x2771e8)_0x56d5f5[_0x2771e8]&&_0x56d5f5[_0x2771e8]['stop']&&_0x577560(_0x56d5f5[_0x2771e8]);
else{
for(_0x2771e8 in _0x56d5f5)_0x56d5f5[_0x2771e8]&&_0x56d5f5[_0x2771e8]['stop']&&_0x2a14a3['test'](_0x2771e8)&&_0x577560(_0x56d5f5[_0x2771e8]);

}for(_0x2771e8=_0x4a8c4a['length'];
_0x2771e8--;
)_0x4a8c4a[_0x2771e8]['elem']!==this||null!=_0x20b778&&_0x4a8c4a[_0x2771e8]['queue']!==_0x20b778||(_0x4a8c4a[_0x2771e8]['anim']['stop'](_0x1c190f),_0xadfb79=!0x1,_0x4a8c4a['splice'](_0x2771e8,0x1));
!_0xadfb79&&_0x1c190f||_0x36a913['dequeue'](this,_0x20b778);

});

},'finish':function(_0x395e61){
return!0x1!==_0x395e61&&(_0x395e61=_0x395e61||'fx'),this['each'](function(){
var _0xd61978,_0x2d0711=_0x3ad9a4['get'](this),_0x1a98b6=_0x2d0711[_0x395e61+'queue'];
_0xd61978=_0x2d0711[_0x395e61+'queueHooks'];
var _0x3cf70c=_0x36a913['timers'],_0x6be06b=_0x1a98b6?_0x1a98b6['length']:0x0;
_0x2d0711['finish']=!0x0,_0x36a913['queue'](this,_0x395e61,[]),_0xd61978&&_0xd61978['stop']&&_0xd61978['stop']['call'](this,!0x0);
for(_0xd61978=_0x3cf70c['length'];
_0xd61978--;
)_0x3cf70c[_0xd61978]['elem']===this&&_0x3cf70c[_0xd61978]['queue']===_0x395e61&&(_0x3cf70c[_0xd61978]['anim']['stop'](!0x0),_0x3cf70c['splice'](_0xd61978,0x1));
for(_0xd61978=0x0;
_0xd61978<_0x6be06b;
_0xd61978++)_0x1a98b6[_0xd61978]&&_0x1a98b6[_0xd61978]['finish']&&_0x1a98b6[_0xd61978]['finish']['call'](this);
delete _0x2d0711['finish'];

});

}
}),_0x36a913['each'](['toggle','show','hide'],function(_0x1ea5a0,_0x10a06c){
var _0x13e9bd=_0x36a913['fn'][_0x10a06c];
_0x36a913['fn'][_0x10a06c]=function(_0x6d2989,_0x598371,_0x3a60e6){
return null==_0x6d2989||'boolean'==typeof _0x6d2989?_0x13e9bd['apply'](this,arguments):this['animate'](_0x2e4896(_0x10a06c,!0x0),_0x6d2989,_0x598371,_0x3a60e6);

};

}),_0x36a913['each']({
'slideDown':_0x2e4896('show'),'slideUp':_0x2e4896('hide'),'slideToggle':_0x2e4896('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x54e0e8,_0x41a81a){
_0x36a913['fn'][_0x54e0e8]=function(_0x38e797,_0x48b1c4,_0x2c7667){
return this['animate'](_0x41a81a,_0x38e797,_0x48b1c4,_0x2c7667);

};

}),_0x36a913['timers']=[],_0x36a913['fx']['tick']=function(){
var _0x476212,_0x49b71e=0x0,_0x5b7606=_0x36a913['timers'];
for(_0x2e692e=_0x36a913['now']();
_0x49b71e<_0x5b7606['length'];
_0x49b71e++)_0x476212=_0x5b7606[_0x49b71e],_0x476212()||_0x5b7606[_0x49b71e]!==_0x476212||_0x5b7606['splice'](_0x49b71e--,0x1);
_0x5b7606['length']||_0x36a913['fx']['stop'](),_0x2e692e=void 0x0;

},_0x36a913['fx']['timer']=function(_0x2fbd1c){
_0x36a913['timers']['push'](_0x2fbd1c),_0x36a913['fx']['start']();

},_0x36a913['fx']['interval']=0xd,_0x36a913['fx']['start']=function(){
_0x56dae2||(_0x56dae2=!0x0,_0x2efc0f());

},_0x36a913['fx']['stop']=function(){
_0x56dae2=null;

},_0x36a913['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x36a913['fn']['delay']=function(_0x52c519,_0x2bf1d4){
return _0x52c519=_0x36a913['fx']?_0x36a913['fx']['speeds'][_0x52c519]||_0x52c519:_0x52c519,_0x2bf1d4=_0x2bf1d4||'fx',this['queue'](_0x2bf1d4,function(_0x67db8b,_0x3a9f0c){
var _0x56d536=_0x295c81['setTimeout'](_0x67db8b,_0x52c519);
_0x3a9f0c['stop']=function(){
_0x295c81['clearTimeout'](_0x56d536);

};

});

};
var _0x3beac3=_0x4ec673['createElement']('input'),_0x26d0bc=_0x4ec673['createElement']('select')['appendChild'](_0x4ec673['createElement']('option'));
_0x3beac3['type']='checkbox',_0x2222ad['checkOn']=''!==_0x3beac3['value'],_0x2222ad['optSelected']=_0x26d0bc['selected'],_0x3beac3=_0x4ec673['createElement']('input'),_0x3beac3['value']='t',_0x3beac3['type']='radio',_0x2222ad['radioValue']='t'===_0x3beac3['value'];
var _0x515fb0,_0xe5ef3e=_0x36a913['expr']['attrHandle'];
_0x36a913['fn']['extend']({
'attr':function(_0x3a3ad2,_0x59b601){
return _0x287c30(this,_0x36a913['attr'],_0x3a3ad2,_0x59b601,0x1<arguments['length']);

},'removeAttr':function(_0x46b71e){
return this['each'](function(){
_0x36a913['removeAttr'](this,_0x46b71e);

});

}
}),_0x36a913['extend']({
'attr':function(_0x138017,_0x3e5a64,_0x372802){
var _0x4fc801,_0x46a36e,_0xae6114=_0x138017['nodeType'];
if(0x3!==_0xae6114&&0x8!==_0xae6114&&0x2!==_0xae6114)return'undefined'==typeof _0x138017['getAttribute']?_0x36a913['prop'](_0x138017,_0x3e5a64,_0x372802):(0x1===_0xae6114&&_0x36a913['isXMLDoc'](_0x138017)||(_0x46a36e=_0x36a913['attrHooks'][_0x3e5a64['toLowerCase']()]||(_0x36a913['expr']['match']['bool']['test'](_0x3e5a64)?_0x515fb0:void 0x0)),void 0x0!==_0x372802?null===_0x372802?void _0x36a913['removeAttr'](_0x138017,_0x3e5a64):_0x46a36e&&'set'in _0x46a36e&&void 0x0!==(_0x4fc801=_0x46a36e['set'](_0x138017,_0x372802,_0x3e5a64))?_0x4fc801:(_0x138017['setAttribute'](_0x3e5a64,_0x372802+''),_0x372802):_0x46a36e&&'get'in _0x46a36e&&null!==(_0x4fc801=_0x46a36e['get'](_0x138017,_0x3e5a64))?_0x4fc801:(_0x4fc801=_0x36a913['find']['attr'](_0x138017,_0x3e5a64),null==_0x4fc801?void 0x0:_0x4fc801));

},'attrHooks':{
'type':{
'set':function(_0xacc82d,_0x1caff5){
if(!_0x2222ad['radioValue']&&'radio'===_0x1caff5&&_0x91a3c5(_0xacc82d,'input')){
var _0x2594ee=_0xacc82d['value'];
return _0xacc82d['setAttribute']('type',_0x1caff5),_0x2594ee&&(_0xacc82d['value']=_0x2594ee),_0x1caff5;

}
}
}
},'removeAttr':function(_0x4714db,_0x5d067e){
var _0x477ef2,_0xaa979=0x0,_0xaecf78=_0x5d067e&&_0x5d067e['match'](_0x2200bf);
if(_0xaecf78&&0x1===_0x4714db['nodeType']){
for(;
_0x477ef2=_0xaecf78[_0xaa979++];
)_0x4714db['removeAttribute'](_0x477ef2);

}
}
}),_0x515fb0={
'set':function(_0x8987dd,_0x3b274d,_0x12925d){
return!0x1===_0x3b274d?_0x36a913['removeAttr'](_0x8987dd,_0x12925d):_0x8987dd['setAttribute'](_0x12925d,_0x12925d),_0x12925d;

}
},_0x36a913['each'](_0x36a913['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x10ab3e,_0x5ded7c){
var _0xf3056c=_0xe5ef3e[_0x5ded7c]||_0x36a913['find']['attr'];
_0xe5ef3e[_0x5ded7c]=function(_0x407767,_0x3b2e4a,_0x5d955d){
var _0x1335fc,_0x165b01,_0x5668be=_0x3b2e4a['toLowerCase']();
return _0x5d955d||(_0x165b01=_0xe5ef3e[_0x5668be],_0xe5ef3e[_0x5668be]=_0x1335fc,_0x1335fc=null!=_0xf3056c(_0x407767,_0x3b2e4a,_0x5d955d)?_0x5668be:null,_0xe5ef3e[_0x5668be]=_0x165b01),_0x1335fc;

};

});
var _0x5dbaf0=/^(?:input|select|textarea|button)$/i,_0x225e19=/^(?:a|area)$/i;
_0x36a913['fn']['extend']({
'prop':function(_0x8a36cf,_0x2ec37a){
return _0x287c30(this,_0x36a913['prop'],_0x8a36cf,_0x2ec37a,0x1<arguments['length']);

},'removeProp':function(_0x2a6e7c){
return this['each'](function(){
delete this[_0x36a913['propFix'][_0x2a6e7c]||_0x2a6e7c];

});

}
}),_0x36a913['extend']({
'prop':function(_0x3c3cf2,_0x5ebac4,_0x3e7cd4){
var _0x49ab2f,_0x464f3f,_0x3d2b46=_0x3c3cf2['nodeType'];
if(0x3!==_0x3d2b46&&0x8!==_0x3d2b46&&0x2!==_0x3d2b46)return 0x1===_0x3d2b46&&_0x36a913['isXMLDoc'](_0x3c3cf2)||(_0x5ebac4=_0x36a913['propFix'][_0x5ebac4]||_0x5ebac4,_0x464f3f=_0x36a913['propHooks'][_0x5ebac4]),void 0x0!==_0x3e7cd4?_0x464f3f&&'set'in _0x464f3f&&void 0x0!==(_0x49ab2f=_0x464f3f['set'](_0x3c3cf2,_0x3e7cd4,_0x5ebac4))?_0x49ab2f:_0x3c3cf2[_0x5ebac4]=_0x3e7cd4:_0x464f3f&&'get'in _0x464f3f&&null!==(_0x49ab2f=_0x464f3f['get'](_0x3c3cf2,_0x5ebac4))?_0x49ab2f:_0x3c3cf2[_0x5ebac4];

},'propHooks':{
'tabIndex':{
'get':function(_0x20c2e5){
var _0x25093d=_0x36a913['find']['attr'](_0x20c2e5,'tabindex');
return _0x25093d?parseInt(_0x25093d,0xa):_0x5dbaf0['test'](_0x20c2e5['nodeName'])||_0x225e19['test'](_0x20c2e5['nodeName'])&&_0x20c2e5['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x2222ad['optSelected']||(_0x36a913['propHooks']['selected']={
'get':function(_0x2ec741){
return _0x2ec741=_0x2ec741['parentNode'],(_0x2ec741&&_0x2ec741['parentNode']&&_0x2ec741['parentNode']['selectedIndex'],null);

},'set':function(_0x3b8102){
_0x3b8102=_0x3b8102['parentNode'],_0x3b8102&&(_0x3b8102['selectedIndex'],_0x3b8102['parentNode']&&_0x3b8102['parentNode']['selectedIndex']);

}
}),_0x36a913['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x36a913['propFix'][this['toLowerCase']()]=this;

}),_0x36a913['fn']['extend']({
'addClass':function(_0x6faf96){
var _0x3fefc4,_0x13c4f3,_0x2d615a,_0x1e34ea,_0x14eadb,_0x1f36e5,_0x53cff1=0x0;
if(_0x36a913['isFunction'](_0x6faf96))return this['each'](function(_0x4f6b38){
_0x36a913(this)['addClass'](_0x6faf96['call'](this,_0x4f6b38,_0x51f1e8(this)));

});
if('string'==typeof _0x6faf96&&_0x6faf96){
for(_0x3fefc4=_0x6faf96['match'](_0x2200bf)||[];
_0x13c4f3=this[_0x53cff1++];
)if(_0x1e34ea=_0x51f1e8(_0x13c4f3),_0x2d615a=0x1===_0x13c4f3['nodeType']&&'\x20'+_0x29fd01(_0x1e34ea)+'\x20'){
for(_0x1f36e5=0x0;
_0x14eadb=_0x3fefc4[_0x1f36e5++];
)0x0>_0x2d615a['indexOf']('\x20'+_0x14eadb+'\x20')&&(_0x2d615a+=_0x14eadb+'\x20');
_0x2d615a=_0x29fd01(_0x2d615a),_0x1e34ea!==_0x2d615a&&_0x13c4f3['setAttribute']('class',_0x2d615a);

}
}return this;

},'removeClass':function(_0x461c97){
var _0x29137e,_0xd3102c,_0x448a88,_0x6a19e2,_0x38388d,_0x308252,_0x58bcee=0x0;
if(_0x36a913['isFunction'](_0x461c97))return this['each'](function(_0x382eea){
_0x36a913(this)['removeClass'](_0x461c97['call'](this,_0x382eea,_0x51f1e8(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x461c97&&_0x461c97){
for(_0x29137e=_0x461c97['match'](_0x2200bf)||[];
_0xd3102c=this[_0x58bcee++];
)if(_0x6a19e2=_0x51f1e8(_0xd3102c),_0x448a88=0x1===_0xd3102c['nodeType']&&'\x20'+_0x29fd01(_0x6a19e2)+'\x20'){
for(_0x308252=0x0;
_0x38388d=_0x29137e[_0x308252++];
)for(;
-0x1<_0x448a88['indexOf']('\x20'+_0x38388d+'\x20');
)_0x448a88=_0x448a88['replace']('\x20'+_0x38388d+'\x20','\x20');
_0x448a88=_0x29fd01(_0x448a88),_0x6a19e2!==_0x448a88&&_0xd3102c['setAttribute']('class',_0x448a88);

}
}return this;

},'toggleClass':function(_0x5d8198,_0x8bfad6){
var _0x4d188a=typeof _0x5d8198;
return'boolean'==typeof _0x8bfad6&&'string'===_0x4d188a?_0x8bfad6?this['addClass'](_0x5d8198):this['removeClass'](_0x5d8198):_0x36a913['isFunction'](_0x5d8198)?this['each'](function(_0xf35a19){
_0x36a913(this)['toggleClass'](_0x5d8198['call'](this,_0xf35a19,_0x51f1e8(this),_0x8bfad6),_0x8bfad6);

}):this['each'](function(){
var _0x3a8b53,_0x3216a0,_0x5abc0c,_0x11182c;
if('string'===_0x4d188a){
_0x3216a0=0x0,_0x5abc0c=_0x36a913(this);
for(_0x11182c=_0x5d8198['match'](_0x2200bf)||[];
_0x3a8b53=_0x11182c[_0x3216a0++];
)_0x5abc0c['hasClass'](_0x3a8b53)?_0x5abc0c['removeClass'](_0x3a8b53):_0x5abc0c['addClass'](_0x3a8b53);

}else void 0x0!==_0x5d8198&&'boolean'!==_0x4d188a||(_0x3a8b53=_0x51f1e8(this),_0x3a8b53&&_0x3ad9a4['set'](this,'__className__',_0x3a8b53),this['setAttribute']&&this['setAttribute']('class',_0x3a8b53||!0x1===_0x5d8198?'':_0x3ad9a4['get'](this,'__className__')||''));

});

},'hasClass':function(_0x54c2b3){
var _0x775d9,_0x565a38=0x0;
for(_0x54c2b3='\x20'+_0x54c2b3+'\x20';
_0x775d9=this[_0x565a38++];
)if(0x1===_0x775d9['nodeType']&&-0x1<('\x20'+_0x29fd01(_0x51f1e8(_0x775d9))+'\x20')['indexOf'](_0x54c2b3))return!0x0;
return!0x1;

}
});
var _0x4d4929=/\r/g;
_0x36a913['fn']['extend']({
'val':function(_0x2bbb1f){
var _0x254407,_0x536fe3,_0x3288b2,_0x270002=this[0x0];
if(arguments['length'])return _0x3288b2=_0x36a913['isFunction'](_0x2bbb1f),this['each'](function(_0x5435e8){
var _0x1601e4;
0x1===this['nodeType']&&(_0x1601e4=_0x3288b2?_0x2bbb1f['call'](this,_0x5435e8,_0x36a913(this)['val']()):_0x2bbb1f,null==_0x1601e4?_0x1601e4='':'number'==typeof _0x1601e4?_0x1601e4+='':Array['isArray'](_0x1601e4)&&(_0x1601e4=_0x36a913['map'](_0x1601e4,function(_0x3b1b8d){
return null==_0x3b1b8d?'':_0x3b1b8d+'';

})),_0x254407=_0x36a913['valHooks'][this['type']]||_0x36a913['valHooks'][this['nodeName']['toLowerCase']()],_0x254407&&'set'in _0x254407&&void 0x0!==_0x254407['set'](this,_0x1601e4,'value')||(this['value']=_0x1601e4));

});
if(_0x270002)return _0x254407=_0x36a913['valHooks'][_0x270002['type']]||_0x36a913['valHooks'][_0x270002['nodeName']['toLowerCase']()],_0x254407&&'get'in _0x254407&&void 0x0!==(_0x536fe3=_0x254407['get'](_0x270002,'value'))?_0x536fe3:(_0x536fe3=_0x270002['value'],'string'==typeof _0x536fe3?_0x536fe3['replace'](_0x4d4929,''):null==_0x536fe3?'':_0x536fe3);

}
}),_0x36a913['extend']({
'valHooks':{
'option':{
'get':function(_0x414798){
var _0x199b13=_0x36a913['find']['attr'](_0x414798,'value');
return null!=_0x199b13?_0x199b13:_0x29fd01(_0x36a913['text'](_0x414798));

}
},'select':{
'get':function(_0xa2681c){
var _0x1706df,_0x89072,_0x10d45a=_0xa2681c['options'],_0x3fa4e1=_0xa2681c['selectedIndex'],_0x36f444='select-one'===_0xa2681c['type'],_0x5d8462=_0x36f444?null:[],_0x5b077f=_0x36f444?_0x3fa4e1+0x1:_0x10d45a['length'];
for(_0x89072=0x0>_0x3fa4e1?_0x5b077f:_0x36f444?_0x3fa4e1:0x0;
_0x89072<_0x5b077f;
_0x89072++)if(_0x1706df=_0x10d45a[_0x89072],(_0x1706df['selected']||_0x89072===_0x3fa4e1)&&!_0x1706df['disabled']&&(!_0x1706df['parentNode']['disabled']||!_0x91a3c5(_0x1706df['parentNode'],'optgroup'))){
if(_0xa2681c=_0x36a913(_0x1706df)['val'](),_0x36f444)return _0xa2681c;
_0x5d8462['push'](_0xa2681c);

}return _0x5d8462;

},'set':function(_0x2337a2,_0x324c81){
for(var _0xb4570b,_0xf9893e,_0x3db3f9=_0x2337a2['options'],_0x479863=_0x36a913['makeArray'](_0x324c81),_0x2bd2f8=_0x3db3f9['length'];
_0x2bd2f8--;
)_0xf9893e=_0x3db3f9[_0x2bd2f8],(_0xf9893e['selected']=-0x1<_0x36a913['inArray'](_0x36a913['valHooks']['option']['get'](_0xf9893e),_0x479863))&&(_0xb4570b=!0x0);
return _0xb4570b||(_0x2337a2['selectedIndex']=-0x1),_0x479863;

}
}
}
}),_0x36a913['each'](['radio','checkbox'],function(){
_0x36a913['valHooks'][this]={
'set':function(_0x2084fd,_0x4a12cb){
if(Array['isArray'](_0x4a12cb))return _0x2084fd['checked']=-0x1<_0x36a913['inArray'](_0x36a913(_0x2084fd)['val'](),_0x4a12cb);

}
},_0x2222ad['checkOn']||(_0x36a913['valHooks'][this]['get']=function(_0x4f76bf){
return null===_0x4f76bf['getAttribute']('value')?'on':_0x4f76bf['value'];

});

});
var _0xe78d61=/^(?:focusinfocus|focusoutblur)$/;
_0x36a913['extend'](_0x36a913['event'],{
'trigger':function(_0x3e1e20,_0x1008b9,_0x48ec16,_0x521d49){
var _0x49fc99,_0x29db44,_0x59b5ca,_0x331a36,_0x2b1c0b,_0x5df945,_0x3a88c9,_0x5a944b=[_0x48ec16||_0x4ec673],_0x5f4151=_0x3f0661['call'](_0x3e1e20,'type')?_0x3e1e20['type']:_0x3e1e20;
_0x49fc99=_0x3f0661['call'](_0x3e1e20,'namespace')?_0x3e1e20['namespace']['split']('.'):[];
if(_0x29db44=_0x59b5ca=_0x48ec16=_0x48ec16||_0x4ec673,0x3!==_0x48ec16['nodeType']&&0x8!==_0x48ec16['nodeType']&&!_0xe78d61['test'](_0x5f4151+_0x36a913['event']['triggered'])&&(-0x1<_0x5f4151['indexOf']('.')&&(_0x49fc99=_0x5f4151['split']('.'),_0x5f4151=_0x49fc99['shift'](),_0x49fc99['sort']()),_0x2b1c0b=0x0>_0x5f4151['indexOf'](':')&&'on'+_0x5f4151,_0x3e1e20=_0x3e1e20[_0x36a913['expando']]?_0x3e1e20:new _0x36a913['Event'](_0x5f4151,'object'==typeof _0x3e1e20&&_0x3e1e20),_0x3e1e20['isTrigger']=_0x521d49?0x2:0x3,_0x3e1e20['namespace']=_0x49fc99['join']('.'),_0x3e1e20['rnamespace']=_0x3e1e20['namespace']?RegExp('(^|\x5c.)'+_0x49fc99['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x3e1e20['result']=void 0x0,_0x3e1e20['target']||(_0x3e1e20['target']=_0x48ec16),_0x1008b9=null==_0x1008b9?[_0x3e1e20]:_0x36a913['makeArray'](_0x1008b9,[_0x3e1e20]),_0x3a88c9=_0x36a913['event']['special'][_0x5f4151]||{

},_0x521d49||!_0x3a88c9['trigger']||!0x1!==_0x3a88c9['trigger']['apply'](_0x48ec16,_0x1008b9))){
if(!_0x521d49&&!_0x3a88c9['noBubble']&&!_0x36a913['isWindow'](_0x48ec16)){
_0x331a36=_0x3a88c9['delegateType']||_0x5f4151;
for(_0xe78d61['test'](_0x331a36+_0x5f4151)||(_0x29db44=_0x29db44['parentNode']);
_0x29db44;
_0x29db44=_0x29db44['parentNode'])_0x5a944b['push'](_0x29db44),_0x59b5ca=_0x29db44;
_0x59b5ca===(_0x48ec16['ownerDocument']||_0x4ec673)&&_0x5a944b['push'](_0x59b5ca['defaultView']||_0x59b5ca['parentWindow']||_0x295c81);

}for(_0x49fc99=0x0;
(_0x29db44=_0x5a944b[_0x49fc99++])&&!_0x3e1e20['isPropagationStopped']();
)_0x3e1e20['type']=0x1<_0x49fc99?_0x331a36:_0x3a88c9['bindType']||_0x5f4151,(_0x5df945=(_0x3ad9a4['get'](_0x29db44,'events')||{

})[_0x3e1e20['type']]&&_0x3ad9a4['get'](_0x29db44,'handle'))&&_0x5df945['apply'](_0x29db44,_0x1008b9),(_0x5df945=_0x2b1c0b&&_0x29db44[_0x2b1c0b])&&_0x5df945['apply']&&_0x40a114(_0x29db44)&&(_0x3e1e20['result']=_0x5df945['apply'](_0x29db44,_0x1008b9),!0x1===_0x3e1e20['result']&&_0x3e1e20['preventDefault']());
return _0x3e1e20['type']=_0x5f4151,_0x521d49||_0x3e1e20['isDefaultPrevented']()||_0x3a88c9['_default']&&!0x1!==_0x3a88c9['_default']['apply'](_0x5a944b['pop'](),_0x1008b9)||!_0x40a114(_0x48ec16)||_0x2b1c0b&&_0x36a913['isFunction'](_0x48ec16[_0x5f4151])&&!_0x36a913['isWindow'](_0x48ec16)&&(_0x59b5ca=_0x48ec16[_0x2b1c0b],_0x59b5ca&&(_0x48ec16[_0x2b1c0b]=null),_0x36a913['event']['triggered']=_0x5f4151,_0x48ec16[_0x5f4151](),_0x36a913['event']['triggered']=void 0x0,_0x59b5ca&&(_0x48ec16[_0x2b1c0b]=_0x59b5ca)),_0x3e1e20['result'];

}
},'simulate':function(_0x7b9101,_0x46fd37,_0x3e9dd6){
_0x7b9101=_0x36a913['extend'](new _0x36a913['Event'](),_0x3e9dd6,{
'type':_0x7b9101,'isSimulated':!0x0
}),_0x36a913['event']['trigger'](_0x7b9101,null,_0x46fd37);

}
}),_0x36a913['fn']['extend']({
'trigger':function(_0x6f05d0,_0x46c156){
return this['each'](function(){
_0x36a913['event']['trigger'](_0x6f05d0,_0x46c156,this);

});

},'triggerHandler':function(_0x561330,_0x413238){
var _0x5640e3=this[0x0];
if(_0x5640e3)return _0x36a913['event']['trigger'](_0x561330,_0x413238,_0x5640e3,!0x0);

}
}),_0x36a913['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x31a265,_0x4a8440){
_0x36a913['fn'][_0x4a8440]=function(_0x1de4d2,_0x3f8ae7){
return 0x0<arguments['length']?this['on'](_0x4a8440,null,_0x1de4d2,_0x3f8ae7):this['trigger'](_0x4a8440);

};

}),_0x36a913['fn']['extend']({
'hover':function(_0x16ac9a,_0x12320d){
return this['mouseenter'](_0x16ac9a)['mouseleave'](_0x12320d||_0x16ac9a);

}
}),_0x2222ad['focusin']='onfocusin'in _0x295c81,_0x2222ad['focusin']||_0x36a913['each']({
'focus':'focusin','blur':'focusout'
},function(_0x55329e,_0x546bf2){
var _0x2c3997=function(_0x116d5b){
_0x36a913['event']['simulate'](_0x546bf2,_0x116d5b['target'],_0x36a913['event']['fix'](_0x116d5b));

};
_0x36a913['event']['special'][_0x546bf2]={
'setup':function(){
var _0x532c02=this['ownerDocument']||this,_0x5b8327=_0x3ad9a4['access'](_0x532c02,_0x546bf2);
_0x5b8327||_0x532c02['addEventListener'](_0x55329e,_0x2c3997,!0x0),_0x3ad9a4['access'](_0x532c02,_0x546bf2,(_0x5b8327||0x0)+0x1);

},'teardown':function(){
var _0xdd49ab=this['ownerDocument']||this,_0x12fdfc=_0x3ad9a4['access'](_0xdd49ab,_0x546bf2)-0x1;
_0x12fdfc?_0x3ad9a4['access'](_0xdd49ab,_0x546bf2,_0x12fdfc):(_0xdd49ab['removeEventListener'](_0x55329e,_0x2c3997,!0x0),_0x3ad9a4['remove'](_0xdd49ab,_0x546bf2));

}
};

});
var _0x2c5775=_0x295c81['location'],_0x10482a=_0x36a913['now'](),_0x3217b0=/\?/;
_0x36a913['parseXML']=function(_0x1f1b9e){
var _0x531d35;
if(!_0x1f1b9e||'string'!=typeof _0x1f1b9e)return null;
try{
_0x531d35=new _0x295c81['DOMParser']()['parseFromString'](_0x1f1b9e,'text/xml');

}catch(_0x4974fa){
_0x531d35=void 0x0;

}return _0x531d35&&!_0x531d35['getElementsByTagName']('parsererror')['length']||_0x36a913['error']('Invalid\x20XML:\x20'+_0x1f1b9e),_0x531d35;

};
var _0x102a38=/\[\]$/,_0x2809f4=/\r?\n/g,_0x518d2f=/^(?:submit|button|image|reset|file)$/i,_0x582007=/^(?:input|select|textarea|keygen)/i;
_0x36a913['param']=function(_0x533229,_0x3e7783){
var _0x56c177,_0x3ba0b7=[],_0x19b943=function(_0x41c185,_0x3e0e8e){
var _0x550bd7=_0x36a913['isFunction'](_0x3e0e8e)?_0x3e0e8e():_0x3e0e8e;
_0x3ba0b7[_0x3ba0b7['length']]=encodeURIComponent(_0x41c185)+'='+encodeURIComponent(null==_0x550bd7?'':_0x550bd7);

};
if(Array['isArray'](_0x533229)||_0x533229['jquery']&&!_0x36a913['isPlainObject'](_0x533229))_0x36a913['each'](_0x533229,function(){
_0x19b943(this['name'],this['value']);

});
else{
for(_0x56c177 in _0x533229)_0x5e8a38(_0x56c177,_0x533229[_0x56c177],_0x3e7783,_0x19b943);

}return _0x3ba0b7['join']('&');

},_0x36a913['fn']['extend']({
'serialize':function(){
return _0x36a913['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x5adca5=_0x36a913['prop'](this,'elements');
return _0x5adca5?_0x36a913['makeArray'](_0x5adca5):this;

})['filter'](function(){
var _0x268bcf=this['type'];
return this['name']&&!_0x36a913(this)['is'](':disabled')&&_0x582007['test'](this['nodeName'])&&!_0x518d2f['test'](_0x268bcf)&&(this['checked']||!_0x5c9187['test'](_0x268bcf));

})['map'](function(_0x43cbb5,_0x4afb6e){
var _0x444cf2=_0x36a913(this)['val']();
return null==_0x444cf2?null:Array['isArray'](_0x444cf2)?_0x36a913['map'](_0x444cf2,function(_0x2a508f){
return{
'name':_0x4afb6e['name'],'value':_0x2a508f['replace'](_0x2809f4,'\x0d\x0a')
};

}):{
'name':_0x4afb6e['name'],'value':_0x444cf2['replace'](_0x2809f4,'\x0d\x0a')
};

})['get']();

}
});
var _0x460f4d=/%20/g,_0x527998=/#.*$/,_0x2f8c6b=/([?&])_=[^&]*/,_0x3edeb5=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x119d79=/^(?:GET|HEAD)$/,_0x1b1483=/^\/\//,_0x2c2f28={

},_0x3735fd={

},_0x8064af='*/'['concat']('*'),_0x53fc79=_0x4ec673['createElement']('a');
_0x53fc79['href']=_0x2c5775['href'],_0x36a913['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x2c5775['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x2c5775['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x8064af,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x36a913['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x38b111,_0x309d75){
return _0x309d75?_0x27f145(_0x27f145(_0x38b111,_0x36a913['ajaxSettings']),_0x309d75):_0x27f145(_0x36a913['ajaxSettings'],_0x38b111);

},'ajaxPrefilter':_0x30a549(_0x2c2f28),'ajaxTransport':_0x30a549(_0x3735fd),'ajax':function(_0x45d448,_0x56aa06){
function _0x3421f5(_0xc1f057,_0x5b8b8d,_0xd64c4a,_0x5eaeea){
var _0x19e3a7,_0x1da795,_0x505322,_0x7b8b47,_0x3b95a5=_0x5b8b8d;
if(!_0x283984){
_0x283984=!0x0,_0x4cfb2c&&_0x295c81['clearTimeout'](_0x4cfb2c),_0x38b655=void 0x0,_0xf94436=_0x5eaeea||'',_0x146e82['readyState']=0x0<_0xc1f057?0x4:0x0,_0x5eaeea=0xc8<=_0xc1f057&&0x12c>_0xc1f057||0x130===_0xc1f057;
if(_0xd64c4a){
_0x505322=_0x104e4e;
for(var _0x364bdd=_0x146e82,_0x6b584a,_0x80b24c,_0x6e7860,_0x3dc7ab,_0x47eb63=_0x505322['contents'],_0x3c4d4d=_0x505322['dataTypes'];
'*'===_0x3c4d4d[0x0];
)_0x3c4d4d['shift'](),void 0x0===_0x6b584a&&(_0x6b584a=_0x505322['mimeType']||_0x364bdd['getResponseHeader']('Content-Type'));
if(_0x6b584a){
for(_0x80b24c in _0x47eb63)if(_0x47eb63[_0x80b24c]&&_0x47eb63[_0x80b24c]['test'](_0x6b584a)){
_0x3c4d4d['unshift'](_0x80b24c);
break;

}
}if(_0x3c4d4d[0x0]in _0xd64c4a)_0x6e7860=_0x3c4d4d[0x0];
else{
for(_0x80b24c in _0xd64c4a){
if(!_0x3c4d4d[0x0]||_0x505322['converters'][_0x80b24c+'\x20'+_0x3c4d4d[0x0]]){
_0x6e7860=_0x80b24c;
break;

}_0x3dc7ab||(_0x3dc7ab=_0x80b24c);

}_0x6e7860=_0x6e7860||_0x3dc7ab;

}_0x505322=_0xd64c4a=_0x6e7860?(_0x6e7860!==_0x3c4d4d[0x0]&&_0x3c4d4d['unshift'](_0x6e7860),_0xd64c4a[_0x6e7860]):void 0x0;

}var _0x28dda8;
_0x1db84a:{
_0xd64c4a=_0x104e4e,_0x6b584a=_0x505322,_0x80b24c=_0x146e82,_0x6e7860=_0x5eaeea;
var _0x475f68,_0x2a5bc2,_0x51bbba;
_0x505322={

},_0x364bdd=_0xd64c4a['dataTypes']['slice']();
if(_0x364bdd[0x1]){
for(_0x475f68 in _0xd64c4a['converters'])_0x505322[_0x475f68['toLowerCase']()]=_0xd64c4a['converters'][_0x475f68];

}for(_0x3dc7ab=_0x364bdd['shift']();
_0x3dc7ab;
)if(_0xd64c4a['responseFields'][_0x3dc7ab]&&(_0x80b24c[_0xd64c4a['responseFields'][_0x3dc7ab]]=_0x6b584a),!_0x51bbba&&_0x6e7860&&_0xd64c4a['dataFilter']&&(_0x6b584a=_0xd64c4a['dataFilter'](_0x6b584a,_0xd64c4a['dataType'])),_0x51bbba=_0x3dc7ab,_0x3dc7ab=_0x364bdd['shift']()){
if('*'===_0x3dc7ab)_0x3dc7ab=_0x51bbba;
else{
if('*'!==_0x51bbba&&_0x51bbba!==_0x3dc7ab){
if(_0x475f68=_0x505322[_0x51bbba+'\x20'+_0x3dc7ab]||_0x505322['*\x20'+_0x3dc7ab],!_0x475f68){
for(_0x28dda8 in _0x505322)if(_0x2a5bc2=_0x28dda8['split']('\x20'),_0x2a5bc2[0x1]===_0x3dc7ab&&(_0x475f68=_0x505322[_0x51bbba+'\x20'+_0x2a5bc2[0x0]]||_0x505322['*\x20'+_0x2a5bc2[0x0]])){
!0x0===_0x475f68?_0x475f68=_0x505322[_0x28dda8]:!0x0!==_0x505322[_0x28dda8]&&(_0x3dc7ab=_0x2a5bc2[0x0],_0x364bdd['unshift'](_0x2a5bc2[0x1]));
break;

}
}if(!0x0!==_0x475f68){
if(_0x475f68&&_0xd64c4a['throws'])_0x6b584a=_0x475f68(_0x6b584a);
else try{
_0x6b584a=_0x475f68(_0x6b584a);

}catch(_0x4df3bc){
_0x28dda8={
'state':'parsererror','error':_0x475f68?_0x4df3bc:'No\x20conversion\x20from\x20'+_0x51bbba+'\x20to\x20'+_0x3dc7ab
};
break _0x1db84a;

}
}
}
}
}_0x28dda8={
'state':'success','data':_0x6b584a
};

}_0x505322=_0x28dda8,_0x5eaeea?(_0x104e4e['ifModified']&&(_0x7b8b47=_0x146e82['getResponseHeader']('Last-Modified'),_0x7b8b47&&(_0x36a913['lastModified'][_0x2b5a5d]=_0x7b8b47),_0x7b8b47=_0x146e82['getResponseHeader']('etag'),_0x7b8b47&&(_0x36a913['etag'][_0x2b5a5d]=_0x7b8b47)),0xcc===_0xc1f057||'HEAD'===_0x104e4e['type']?_0x3b95a5='nocontent':0x130===_0xc1f057?_0x3b95a5='notmodified':(_0x3b95a5=_0x505322['state'],_0x19e3a7=_0x505322['data'],_0x1da795=_0x505322['error'],_0x5eaeea=!_0x1da795)):(_0x1da795=_0x3b95a5,!_0xc1f057&&_0x3b95a5||(_0x3b95a5='error',0x0>_0xc1f057&&(_0xc1f057=0x0))),_0x146e82['status']=_0xc1f057,_0x146e82['statusText']=(_0x5b8b8d||_0x3b95a5)+'',_0x5eaeea?_0x166e5f['resolveWith'](_0x1a8c5e,[_0x19e3a7,_0x3b95a5,_0x146e82]):_0x166e5f['rejectWith'](_0x1a8c5e,[_0x146e82,_0x3b95a5,_0x1da795]),_0x146e82['statusCode'](_0x20d41a),_0x20d41a=void 0x0,_0xfe49f8&&_0x4162aa['trigger'](_0x5eaeea?'ajaxSuccess':'ajaxError',[_0x146e82,_0x104e4e,_0x5eaeea?_0x19e3a7:_0x1da795]),_0x132327['fireWith'](_0x1a8c5e,[_0x146e82,_0x3b95a5]),_0xfe49f8&&(_0x4162aa['trigger']('ajaxComplete',[_0x146e82,_0x104e4e]),--_0x36a913['active']||_0x36a913['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x45d448&&(_0x56aa06=_0x45d448,_0x45d448=void 0x0),_0x56aa06=_0x56aa06||{

};
var _0x38b655,_0x2b5a5d,_0xf94436,_0x5f4b07,_0x4cfb2c,_0x5a7679,_0x283984,_0xfe49f8,_0xac9fc0,_0x4e72e0,_0x104e4e=_0x36a913['ajaxSetup']({

},_0x56aa06),_0x1a8c5e=_0x104e4e['context']||_0x104e4e,_0x4162aa=_0x104e4e['context']&&(_0x1a8c5e['nodeType']||_0x1a8c5e['jquery'])?_0x36a913(_0x1a8c5e):_0x36a913['event'],_0x166e5f=_0x36a913['Deferred'](),_0x132327=_0x36a913['Callbacks']('once\x20memory'),_0x20d41a=_0x104e4e['statusCode']||{

},_0x4e28b2={

},_0x13bee6={

},_0x21e35e='canceled',_0x146e82={
'readyState':0x0,'getResponseHeader':function(_0x13ee12){
var _0x4d7131;
if(_0x283984){
if(!_0x5f4b07){
for(_0x5f4b07={

};
_0x4d7131=_0x3edeb5['exec'](_0xf94436);
)_0x5f4b07[_0x4d7131[0x1]['toLowerCase']()]=_0x4d7131[0x2];

}_0x4d7131=_0x5f4b07[_0x13ee12['toLowerCase']()];

}return null==_0x4d7131?null:_0x4d7131;

},'getAllResponseHeaders':function(){
return _0x283984?_0xf94436:null;

},'setRequestHeader':function(_0x591bda,_0x6c77fc){
return null==_0x283984&&(_0x591bda=_0x13bee6[_0x591bda['toLowerCase']()]=_0x13bee6[_0x591bda['toLowerCase']()]||_0x591bda,_0x4e28b2[_0x591bda]=_0x6c77fc),this;

},'overrideMimeType':function(_0x5466e1){
return null==_0x283984&&(_0x104e4e['mimeType']=_0x5466e1),this;

},'statusCode':function(_0x24961d){
var _0x45fad2;
if(_0x24961d){
if(_0x283984)_0x146e82['always'](_0x24961d[_0x146e82['status']]);
else{
for(_0x45fad2 in _0x24961d)_0x20d41a[_0x45fad2]=[_0x20d41a[_0x45fad2],_0x24961d[_0x45fad2]];

}
}return this;

},'abort':function(_0x237892){
return _0x237892=_0x237892||_0x21e35e,(_0x38b655&&_0x38b655['abort'](_0x237892),_0x3421f5(0x0,_0x237892),this);

}
};
if(_0x166e5f['promise'](_0x146e82),_0x104e4e['url']=((_0x45d448||_0x104e4e['url']||_0x2c5775['href'])+'')['replace'](_0x1b1483,_0x2c5775['protocol']+'//'),_0x104e4e['type']=_0x56aa06['method']||_0x56aa06['type']||_0x104e4e['method']||_0x104e4e['type'],_0x104e4e['dataTypes']=(_0x104e4e['dataType']||'*')['toLowerCase']()['match'](_0x2200bf)||[''],null==_0x104e4e['crossDomain']){
_0x5a7679=_0x4ec673['createElement']('a');
try{
_0x5a7679['href']=_0x104e4e['url'],_0x5a7679['href']=_0x5a7679['href'],_0x104e4e['crossDomain']=_0x53fc79['protocol']+'//'+_0x53fc79['host']!=_0x5a7679['protocol']+'//'+_0x5a7679['host'];

}catch(_0x159dc1){
_0x104e4e['crossDomain']=!0x0;

}
}if(_0x104e4e['data']&&_0x104e4e['processData']&&'string'!=typeof _0x104e4e['data']&&(_0x104e4e['data']=_0x36a913['param'](_0x104e4e['data'],_0x104e4e['traditional'])),_0x1e0d52(_0x2c2f28,_0x104e4e,_0x56aa06,_0x146e82),_0x283984)return _0x146e82;
(_0xfe49f8=_0x36a913['event']&&_0x104e4e['global'])&&0x0===_0x36a913['active']++&&_0x36a913['event']['trigger']('ajaxStart'),_0x104e4e['type']=_0x104e4e['type']['toUpperCase'](),_0x104e4e['hasContent']=!_0x119d79['test'](_0x104e4e['type']),_0x2b5a5d=_0x104e4e['url']['replace'](_0x527998,''),_0x104e4e['hasContent']?_0x104e4e['data']&&_0x104e4e['processData']&&0x0===(_0x104e4e['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x104e4e['data']=_0x104e4e['data']['replace'](_0x460f4d,'+')):(_0x4e72e0=_0x104e4e['url']['slice'](_0x2b5a5d['length']),_0x104e4e['data']&&(_0x2b5a5d+=(_0x3217b0['test'](_0x2b5a5d)?'&':'?')+_0x104e4e['data'],delete _0x104e4e['data']),!0x1===_0x104e4e['cache']&&(_0x2b5a5d=_0x2b5a5d['replace'](_0x2f8c6b,'$1'),_0x4e72e0=(_0x3217b0['test'](_0x2b5a5d)?'&':'?')+'_='+_0x10482a++ +_0x4e72e0),_0x104e4e['url']=_0x2b5a5d+_0x4e72e0),_0x104e4e['ifModified']&&(_0x36a913['lastModified'][_0x2b5a5d]&&_0x146e82['setRequestHeader']('If-Modified-Since',_0x36a913['lastModified'][_0x2b5a5d]),_0x36a913['etag'][_0x2b5a5d]&&_0x146e82['setRequestHeader']('If-None-Match',_0x36a913['etag'][_0x2b5a5d])),(_0x104e4e['data']&&_0x104e4e['hasContent']&&!0x1!==_0x104e4e['contentType']||_0x56aa06['contentType'])&&_0x146e82['setRequestHeader']('Content-Type',_0x104e4e['contentType']),_0x146e82['setRequestHeader']('Accept',_0x104e4e['dataTypes'][0x0]&&_0x104e4e['accepts'][_0x104e4e['dataTypes'][0x0]]?_0x104e4e['accepts'][_0x104e4e['dataTypes'][0x0]]+('*'!==_0x104e4e['dataTypes'][0x0]?',\x20'+_0x8064af+';
\x20q=0.01':''):_0x104e4e['accepts']['*']);
for(_0xac9fc0 in _0x104e4e['headers'])_0x146e82['setRequestHeader'](_0xac9fc0,_0x104e4e['headers'][_0xac9fc0]);
if(_0x104e4e['beforeSend']&&(!0x1===_0x104e4e['beforeSend']['call'](_0x1a8c5e,_0x146e82,_0x104e4e)||_0x283984))return _0x146e82['abort']();
if(_0x21e35e='abort',_0x132327['add'](_0x104e4e['complete']),_0x146e82['done'](_0x104e4e['success']),_0x146e82['fail'](_0x104e4e['error']),_0x38b655=_0x1e0d52(_0x3735fd,_0x104e4e,_0x56aa06,_0x146e82)){
if(_0x146e82['readyState']=0x1,_0xfe49f8&&_0x4162aa['trigger']('ajaxSend',[_0x146e82,_0x104e4e]),_0x283984)return _0x146e82;
_0x104e4e['async']&&0x0<_0x104e4e['timeout']&&(_0x4cfb2c=_0x295c81['setTimeout'](function(){
_0x146e82['abort']('timeout');

},_0x104e4e['timeout']));
try{
_0x283984=!0x1,_0x38b655['send'](_0x4e28b2,_0x3421f5);

}catch(_0x3e430f){
if(_0x283984)throw _0x3e430f;
_0x3421f5(-0x1,_0x3e430f);

}
}else _0x3421f5(-0x1,'No\x20Transport');
return _0x146e82;

},'getJSON':function(_0x4d7494,_0x5a309a,_0x11244d){
return _0x36a913['get'](_0x4d7494,_0x5a309a,_0x11244d,'json');

},'getScript':function(_0x549553,_0x47743a){
return _0x36a913['get'](_0x549553,void 0x0,_0x47743a,'script');

}
}),_0x36a913['each'](['get','post'],function(_0x5498f7,_0x4166a4){
_0x36a913[_0x4166a4]=function(_0x28e1dc,_0x5383ef,_0x3afe3e,_0x2c199d){
return _0x36a913['isFunction'](_0x5383ef)&&(_0x2c199d=_0x2c199d||_0x3afe3e,_0x3afe3e=_0x5383ef,_0x5383ef=void 0x0),_0x36a913['ajax'](_0x36a913['extend']({
'url':_0x28e1dc,'type':_0x4166a4,'dataType':_0x2c199d,'data':_0x5383ef,'success':_0x3afe3e
},_0x36a913['isPlainObject'](_0x28e1dc)&&_0x28e1dc));

};

}),_0x36a913['_evalUrl']=function(_0x41fff9){
return _0x36a913['ajax']({
'url':_0x41fff9,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x36a913['fn']['extend']({
'wrapAll':function(_0x27acbf){
var _0x1de677;
return this[0x0]&&(_0x36a913['isFunction'](_0x27acbf)&&(_0x27acbf=_0x27acbf['call'](this[0x0])),_0x1de677=_0x36a913(_0x27acbf,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x1de677['insertBefore'](this[0x0]),_0x1de677['map'](function(){
for(var _0x3af160=this;
_0x3af160['firstElementChild'];
)_0x3af160=_0x3af160['firstElementChild'];
return _0x3af160;

})['append'](this)),this;

},'wrapInner':function(_0x11bde8){
return _0x36a913['isFunction'](_0x11bde8)?this['each'](function(_0x3bebf5){
_0x36a913(this)['wrapInner'](_0x11bde8['call'](this,_0x3bebf5));

}):this['each'](function(){
var _0x46fcdc=_0x36a913(this),_0x1cb4a1=_0x46fcdc['contents']();
_0x1cb4a1['length']?_0x1cb4a1['wrapAll'](_0x11bde8):_0x46fcdc['append'](_0x11bde8);

});

},'wrap':function(_0x5842f0){
var _0x33dfec=_0x36a913['isFunction'](_0x5842f0);
return this['each'](function(_0x164819){
_0x36a913(this)['wrapAll'](_0x33dfec?_0x5842f0['call'](this,_0x164819):_0x5842f0);

});

},'unwrap':function(_0x346b40){
return this['parent'](_0x346b40)['not']('body')['each'](function(){
_0x36a913(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x36a913['expr']['pseudos']['hidden']=function(_0x18a76a){
return!_0x36a913['expr']['pseudos']['visible'](_0x18a76a);

},_0x36a913['expr']['pseudos']['visible']=function(_0x173c6e){
return!(!_0x173c6e['offsetWidth']&&!_0x173c6e['offsetHeight']&&!_0x173c6e['getClientRects']()['length']);

},_0x36a913['ajaxSettings']['xhr']=function(){
try{
return new _0x295c81['XMLHttpRequest']();

}catch(_0x55446f){

}
};
var _0x56f646={
'0':0xc8,0x4c7:0xcc
},_0x532194=_0x36a913['ajaxSettings']['xhr']();
_0x2222ad['cors']=!!_0x532194&&'withCredentials'in _0x532194,_0x2222ad['ajax']=_0x532194=!!_0x532194,_0x36a913['ajaxTransport'](function(_0x5c8bca){
var _0x5bec42,_0x3e6904;
if(_0x2222ad['cors']||_0x532194&&!_0x5c8bca['crossDomain'])return{
'send':function(_0x4777e7,_0x11eaaa){
var _0xcf8d0d,_0x581f6c=_0x5c8bca['xhr']();
if(_0x581f6c['open'](_0x5c8bca['type'],_0x5c8bca['url'],_0x5c8bca['async'],_0x5c8bca['username'],_0x5c8bca['password']),_0x5c8bca['xhrFields']){
for(_0xcf8d0d in _0x5c8bca['xhrFields'])_0x581f6c[_0xcf8d0d]=_0x5c8bca['xhrFields'][_0xcf8d0d];

}_0x5c8bca['mimeType']&&_0x581f6c['overrideMimeType']&&_0x581f6c['overrideMimeType'](_0x5c8bca['mimeType']),_0x5c8bca['crossDomain']||_0x4777e7['X-Requested-With']||(_0x4777e7['X-Requested-With']='XMLHttpRequest');
for(_0xcf8d0d in _0x4777e7)_0x581f6c['setRequestHeader'](_0xcf8d0d,_0x4777e7[_0xcf8d0d]);
_0x5bec42=function(_0x38b6ba){
return function(){
_0x5bec42&&(_0x5bec42=_0x3e6904=_0x581f6c['onload']=_0x581f6c['onerror']=_0x581f6c['onabort']=_0x581f6c['onreadystatechange']=null,'abort'===_0x38b6ba?_0x581f6c['abort']():'error'===_0x38b6ba?'number'!=typeof _0x581f6c['status']?_0x11eaaa(0x0,'error'):_0x11eaaa(_0x581f6c['status'],_0x581f6c['statusText']):_0x11eaaa(_0x56f646[_0x581f6c['status']]||_0x581f6c['status'],_0x581f6c['statusText'],'text'!==(_0x581f6c['responseType']||'text')||'string'!=typeof _0x581f6c['responseText']?{
'binary':_0x581f6c['response']
}:{
'text':_0x581f6c['responseText']
},_0x581f6c['getAllResponseHeaders']()));

};

},_0x581f6c['onload']=_0x5bec42(),_0x3e6904=_0x581f6c['onerror']=_0x5bec42('error'),void 0x0!==_0x581f6c['onabort']?_0x581f6c['onabort']=_0x3e6904:_0x581f6c['onreadystatechange']=function(){
0x4===_0x581f6c['readyState']&&_0x295c81['setTimeout'](function(){
_0x5bec42&&_0x3e6904();

});

},_0x5bec42=_0x5bec42('abort');
try{
_0x581f6c['send'](_0x5c8bca['hasContent']&&_0x5c8bca['data']||null);

}catch(_0x457e56){
if(_0x5bec42)throw _0x457e56;

}
},'abort':function(){
_0x5bec42&&_0x5bec42();

}
};

}),_0x36a913['ajaxPrefilter'](function(_0x4f1619){
_0x4f1619['crossDomain']&&(_0x4f1619['contents']['script']=!0x1);

}),_0x36a913['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x24777b){
return _0x36a913['globalEval'](_0x24777b),_0x24777b;

}
}
}),_0x36a913['ajaxPrefilter']('script',function(_0x2af234){
void 0x0===_0x2af234['cache']&&(_0x2af234['cache']=!0x1),_0x2af234['crossDomain']&&(_0x2af234['type']='GET');

}),_0x36a913['ajaxTransport']('script',function(_0xf057e8){
if(_0xf057e8['crossDomain']){
var _0x102629,_0x154a05;
return{
'send':function(_0x2db027,_0x28996e){
_0x102629=_0x36a913('<script>')['prop']({
'charset':_0xf057e8['scriptCharset'],'src':_0xf057e8['url']
})['on']('load\x20error',_0x154a05=function(_0x10129b){
_0x102629['remove'](),_0x154a05=null,_0x10129b&&_0x28996e('error'===_0x10129b['type']?0x194:0xc8,_0x10129b['type']);

}),_0x4ec673['head']['appendChild'](_0x102629[0x0]);

},'abort':function(){
_0x154a05&&_0x154a05();

}
};

}
});
var _0xdc44b7=[],_0x3d258b=/(=)\?(?=&|$)|\?\?/;
_0x36a913['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x1922f7=_0xdc44b7['pop']()||_0x36a913['expando']+'_'+_0x10482a++;
return this[_0x1922f7]=!0x0,_0x1922f7;

}
}),_0x36a913['ajaxPrefilter']('json\x20jsonp',function(_0x4f29e4,_0x5507d7,_0x52ae93){
var _0x3110ae,_0x5e40a5,_0xadb653,_0x20044b=!0x1!==_0x4f29e4['jsonp']&&(_0x3d258b['test'](_0x4f29e4['url'])?'url':'string'==typeof _0x4f29e4['data']&&0x0===(_0x4f29e4['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x3d258b['test'](_0x4f29e4['data'])&&'data');
if(_0x20044b||'jsonp'===_0x4f29e4['dataTypes'][0x0])return _0x3110ae=_0x4f29e4['jsonpCallback']=_0x36a913['isFunction'](_0x4f29e4['jsonpCallback'])?_0x4f29e4['jsonpCallback']():_0x4f29e4['jsonpCallback'],_0x20044b?_0x4f29e4[_0x20044b]=_0x4f29e4[_0x20044b]['replace'](_0x3d258b,'$1'+_0x3110ae):!0x1!==_0x4f29e4['jsonp']&&(_0x4f29e4['url']+=(_0x3217b0['test'](_0x4f29e4['url'])?'&':'?')+_0x4f29e4['jsonp']+'='+_0x3110ae),_0x4f29e4['converters']['script\x20json']=function(){
return _0xadb653||_0x36a913['error'](_0x3110ae+'\x20was\x20not\x20called'),_0xadb653[0x0];

},_0x4f29e4['dataTypes'][0x0]='json',_0x5e40a5=_0x295c81[_0x3110ae],_0x295c81[_0x3110ae]=function(){
_0xadb653=arguments;

},_0x52ae93['always'](function(){
void 0x0===_0x5e40a5?_0x36a913(_0x295c81)['removeProp'](_0x3110ae):_0x295c81[_0x3110ae]=_0x5e40a5,_0x4f29e4[_0x3110ae]&&(_0x4f29e4['jsonpCallback']=_0x5507d7['jsonpCallback'],_0xdc44b7['push'](_0x3110ae)),_0xadb653&&_0x36a913['isFunction'](_0x5e40a5)&&_0x5e40a5(_0xadb653[0x0]),_0xadb653=_0x5e40a5=void 0x0;

}),'script';

});
var _0x1aa483=_0x2222ad,_0x409b93,_0x527ea9=_0x4ec673['implementation']['createHTMLDocument']('')['body'];
_0x409b93=(_0x527ea9['innerHTML']='<form></form><form></form>',0x2===_0x527ea9['childNodes']['length']),_0x1aa483['createHTMLDocument']=_0x409b93,_0x36a913['parseHTML']=function(_0x3e4bcc,_0x27211c,_0x4f3703){
if('string'!=typeof _0x3e4bcc)return[];
'boolean'==typeof _0x27211c&&(_0x4f3703=_0x27211c,_0x27211c=!0x1);
var _0x333bbb,_0x263ffc,_0x1115ba;
return _0x27211c||(_0x2222ad['createHTMLDocument']?(_0x27211c=_0x4ec673['implementation']['createHTMLDocument'](''),_0x333bbb=_0x27211c['createElement']('base'),_0x333bbb['href']=_0x4ec673['location']['href'],_0x27211c['head']['appendChild'](_0x333bbb)):_0x27211c=_0x4ec673),_0x263ffc=_0x432319['exec'](_0x3e4bcc),_0x1115ba=!_0x4f3703&&[],_0x263ffc?[_0x27211c['createElement'](_0x263ffc[0x1])]:(_0x263ffc=_0x220dd8([_0x3e4bcc],_0x27211c,_0x1115ba),_0x1115ba&&_0x1115ba['length']&&_0x36a913(_0x1115ba)['remove'](),_0x36a913['merge']([],_0x263ffc['childNodes']));

},_0x36a913['fn']['load']=function(_0x3bbe5a,_0x5c7096,_0x35f5a1){
var _0x3e45b4,_0x49a5ee,_0x38ac39,_0x58c76a=this,_0x4280b2=_0x3bbe5a['indexOf']('\x20');
return-0x1<_0x4280b2&&(_0x3e45b4=_0x29fd01(_0x3bbe5a['slice'](_0x4280b2)),_0x3bbe5a=_0x3bbe5a['slice'](0x0,_0x4280b2)),_0x36a913['isFunction'](_0x5c7096)?(_0x35f5a1=_0x5c7096,_0x5c7096=void 0x0):_0x5c7096&&'object'==typeof _0x5c7096&&(_0x49a5ee='POST'),0x0<_0x58c76a['length']&&_0x36a913['ajax']({
'url':_0x3bbe5a,'type':_0x49a5ee||'GET','dataType':'html','data':_0x5c7096
})['done'](function(_0x17244d){
_0x38ac39=arguments,_0x58c76a['html'](_0x3e45b4?_0x36a913('<div>')['append'](_0x36a913['parseHTML'](_0x17244d))['find'](_0x3e45b4):_0x17244d);

})['always'](_0x35f5a1&&function(_0x473d2a,_0x3e5826){
_0x58c76a['each'](function(){
_0x35f5a1['apply'](this,_0x38ac39||[_0x473d2a['responseText'],_0x3e5826,_0x473d2a]);

});

}),this;

},_0x36a913['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x177f5a,_0x548af3){
_0x36a913['fn'][_0x548af3]=function(_0x4d3ae8){
return this['on'](_0x548af3,_0x4d3ae8);

};

}),_0x36a913['expr']['pseudos']['animated']=function(_0x5db463){
return _0x36a913['grep'](_0x36a913['timers'],function(_0x2c6f54){
return _0x5db463===_0x2c6f54['elem'];

})['length'];

},_0x36a913['offset']={
'setOffset':function(_0x5ca77d,_0x6eb377,_0xa7546f){
var _0x29ce9d,_0x23113e,_0x1bde05,_0x223a50,_0x37a953,_0x43c206,_0x551a28=_0x36a913['css'](_0x5ca77d,'position'),_0x1e269f=_0x36a913(_0x5ca77d),_0x1a6292={

};
'static'===_0x551a28&&(_0x5ca77d['style']['position']='relative'),_0x37a953=_0x1e269f['offset'](),_0x1bde05=_0x36a913['css'](_0x5ca77d,'top'),_0x43c206=_0x36a913['css'](_0x5ca77d,'left'),('absolute'===_0x551a28||'fixed'===_0x551a28)&&-0x1<(_0x1bde05+_0x43c206)['indexOf']('auto')?(_0x29ce9d=_0x1e269f['position'](),_0x223a50=_0x29ce9d['top'],_0x23113e=_0x29ce9d['left']):(_0x223a50=parseFloat(_0x1bde05)||0x0,_0x23113e=parseFloat(_0x43c206)||0x0),_0x36a913['isFunction'](_0x6eb377)&&(_0x6eb377=_0x6eb377['call'](_0x5ca77d,_0xa7546f,_0x36a913['extend']({

},_0x37a953))),null!=_0x6eb377['top']&&(_0x1a6292['top']=_0x6eb377['top']-_0x37a953['top']+_0x223a50),null!=_0x6eb377['left']&&(_0x1a6292['left']=_0x6eb377['left']-_0x37a953['left']+_0x23113e),'using'in _0x6eb377?_0x6eb377['using']['call'](_0x5ca77d,_0x1a6292):_0x1e269f['css'](_0x1a6292);

}
},_0x36a913['fn']['extend']({
'offset':function(_0x20938f){
if(arguments['length'])return void 0x0===_0x20938f?this:this['each'](function(_0x581f85){
_0x36a913['offset']['setOffset'](this,_0x20938f,_0x581f85);

});
var _0x1f0ce8,_0x56ef4b,_0x5b3d5b,_0x14d6b5,_0x1ffe0a=this[0x0];
if(_0x1ffe0a)return _0x1ffe0a['getClientRects']()['length']?(_0x5b3d5b=_0x1ffe0a['getBoundingClientRect'](),_0x1f0ce8=_0x1ffe0a['ownerDocument'],_0x56ef4b=_0x1f0ce8['documentElement'],_0x14d6b5=_0x1f0ce8['defaultView'],{
'top':_0x5b3d5b['top']+_0x14d6b5['pageYOffset']-_0x56ef4b['clientTop'],'left':_0x5b3d5b['left']+_0x14d6b5['pageXOffset']-_0x56ef4b['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x8b22aa,_0x4e0d18,_0x515e94=this[0x0],_0x2a0147={
'top':0x0,'left':0x0
};
return'fixed'===_0x36a913['css'](_0x515e94,'position')?_0x4e0d18=_0x515e94['getBoundingClientRect']():(_0x8b22aa=this['offsetParent'](),_0x4e0d18=this['offset'](),_0x91a3c5(_0x8b22aa[0x0],'html')||(_0x2a0147=_0x8b22aa['offset']()),_0x2a0147={
'top':_0x2a0147['top']+_0x36a913['css'](_0x8b22aa[0x0],'borderTopWidth',!0x0),'left':_0x2a0147['left']+_0x36a913['css'](_0x8b22aa[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x4e0d18['top']-_0x2a0147['top']-_0x36a913['css'](_0x515e94,'marginTop',!0x0),'left':_0x4e0d18['left']-_0x2a0147['left']-_0x36a913['css'](_0x515e94,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x2a059d=this['offsetParent'];
_0x2a059d&&'static'===_0x36a913['css'](_0x2a059d,'position');
)_0x2a059d=_0x2a059d['offsetParent'];
return _0x2a059d||_0x56643a;

});

}
}),_0x36a913['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x3f220a,_0x5db5d0){
var _0xa8d3a9='pageYOffset'===_0x5db5d0;
_0x36a913['fn'][_0x3f220a]=function(_0x447f1e){
return _0x287c30(this,function(_0x450248,_0x2205d1,_0x4a0698){
var _0x3786e5;
return _0x36a913['isWindow'](_0x450248)?_0x3786e5=_0x450248:0x9===_0x450248['nodeType']&&(_0x3786e5=_0x450248['defaultView']),void 0x0===_0x4a0698?_0x3786e5?_0x3786e5[_0x5db5d0]:_0x450248[_0x2205d1]:void(_0x3786e5?_0x3786e5['scrollTo'](_0xa8d3a9?_0x3786e5['pageXOffset']:_0x4a0698,_0xa8d3a9?_0x4a0698:_0x3786e5['pageYOffset']):_0x450248[_0x2205d1]=_0x4a0698);

},_0x3f220a,_0x447f1e,arguments['length']);

};

}),_0x36a913['each'](['top','left'],function(_0xfc9d23,_0x30a62d){
_0x36a913['cssHooks'][_0x30a62d]=_0x43c9cd(_0x2222ad['pixelPosition'],function(_0x151a69,_0xd4a782){
if(_0xd4a782)return _0xd4a782=_0x3bce01(_0x151a69,_0x30a62d),_0x2141fa['test'](_0xd4a782)?_0x36a913(_0x151a69)['position']()[_0x30a62d]+'px':_0xd4a782;

});

}),_0x36a913['each']({
'Height':'height','Width':'width'
},function(_0x21648f,_0x2620a9){
_0x36a913['each']({
'padding':'inner'+_0x21648f,'content':_0x2620a9,'':'outer'+_0x21648f
},function(_0x3b2533,_0x558e4f){
_0x36a913['fn'][_0x558e4f]=function(_0x3c5c43,_0x12f6e9){
var _0x345807=arguments['length']&&(_0x3b2533||'boolean'!=typeof _0x3c5c43),_0x3361cc=_0x3b2533||(!0x0===_0x3c5c43||!0x0===_0x12f6e9?'margin':'border');
return _0x287c30(this,function(_0x199490,_0x36f0cb,_0x252572){
var _0x86cf94;
return _0x36a913['isWindow'](_0x199490)?0x0===_0x558e4f['indexOf']('outer')?_0x199490['inner'+_0x21648f]:_0x199490['document']['documentElement']['client'+_0x21648f]:0x9===_0x199490['nodeType']?(_0x86cf94=_0x199490['documentElement'],Math['max'](_0x199490['body']['scroll'+_0x21648f],_0x86cf94['scroll'+_0x21648f],_0x199490['body']['offset'+_0x21648f],_0x86cf94['offset'+_0x21648f],_0x86cf94['client'+_0x21648f])):void 0x0===_0x252572?_0x36a913['css'](_0x199490,_0x36f0cb,_0x3361cc):_0x36a913['style'](_0x199490,_0x36f0cb,_0x252572,_0x3361cc);

},_0x2620a9,_0x345807?_0x3c5c43:void 0x0,_0x345807);

};

});

}),_0x36a913['fn']['extend']({
'bind':function(_0x362470,_0x4601f8,_0x2efb92){
return this['on'](_0x362470,null,_0x4601f8,_0x2efb92);

},'unbind':function(_0x25426c,_0x18553f){
return this['off'](_0x25426c,null,_0x18553f);

},'delegate':function(_0x5bbf60,_0x34a48b,_0x436463,_0x516141){
return this['on'](_0x34a48b,_0x5bbf60,_0x436463,_0x516141);

},'undelegate':function(_0x4ba7cc,_0x2e5264,_0x29d163){
return 0x1===arguments['length']?this['off'](_0x4ba7cc,'**'):this['off'](_0x2e5264,_0x4ba7cc||'**',_0x29d163);

}
}),_0x36a913['holdReady']=function(_0x4e7754){
_0x4e7754?_0x36a913['readyWait']++:_0x36a913['ready'](!0x0);

},_0x36a913['isArray']=Array['isArray'],_0x36a913['parseJSON']=JSON['parse'],_0x36a913['nodeName']=_0x91a3c5,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x36a913;

});
var _0x18e5d2=_0x295c81['jQuery'],_0x94f174=_0x295c81['$'];
return _0x36a913['noConflict']=function(_0x1f243b){
return _0x295c81['$']===_0x36a913&&(_0x295c81['$']=_0x94f174),_0x1f243b&&_0x295c81['jQuery']===_0x36a913&&(_0x295c81['jQuery']=_0x18e5d2),_0x36a913;

},_0x3f9443||(_0x295c81['jQuery']=_0x295c81['$']=_0x36a913),_0x36a913;

});
function getInternetExplorerVersion(){
var _0x1699f1=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x1699f1=parseFloat(RegExp['$1'])),_0x1699f1;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x4db4b0){
for(var _0x2219b8=window['location']['search']['substring'](0x1)['split']('&'),_0x55d784=0x0;
_0x55d784<_0x2219b8['length'];
_0x55d784++){
var _0x30107b=_0x2219b8[_0x55d784]['match'](/([^=]+?)=(.+)/);
if(_0x30107b&&decodeURIComponent(_0x30107b[0x1])==_0x4db4b0)return decodeURIComponent(_0x30107b[0x2]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x22f194,_0x5aa031){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x5aa031||null,this['settings']={

};
for(var _0xc90914 in this['defaults'])this['settings'][_0xc90914]=this['defaults'][_0xc90914];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x22f194)){
for(var _0x5990fd in _0x22f194)this['settings'][_0x5990fd]=_0x22f194[_0x5990fd];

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
var _0x337501=this,_0x4fd1e9=this['settings'],_0x1dad52={

},_0x49dea2;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x1dad52=jukebox['Manager']['features']);
if(!0x0===_0x1dad52['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x5c82ef=function(_0x3d3328){
_0x337501['__addToManager'](_0x3d3328);

};
this['context']['addEventListener']('canplaythrough',_0x5c82ef,!0x0),window['setTimeout'](function(){
_0x337501['context']['removeEventListener']('canplaythrough',_0x5c82ef,!0x0),_0x5c82ef('timeout');

},_0x4fd1e9['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x49dea2 in this['HTML5API'])this[_0x49dea2]=this['HTML5API'][_0x49dea2];
0x1<_0x1dad52['channels']?!0x0===_0x4fd1e9['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x4fd1e9['spritemap'][_0x4fd1e9['autoplay']]&&this['play'](_0x4fd1e9['autoplay']):0x1===_0x1dad52['channels']&&void 0x0!==_0x4fd1e9['spritemap'][_0x4fd1e9['autoplay']]&&(this['backgroundMusic']=_0x4fd1e9['spritemap'][_0x4fd1e9['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x4fd1e9['autoplay'])),0x1==_0x1dad52['channels']&&!0x0!==_0x4fd1e9['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x337501['isPlaying']&&(_0x337501['pause'](),_0x337501['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x337501['__wasAutoPaused']&&(_0x337501['resume'](),delete _0x337501['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x1dad52['flashaudio']){
for(_0x49dea2 in this['FLASHAPI'])this[_0x49dea2]=this['FLASHAPI'][_0x49dea2];
_0x1dad52=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x4fd1e9['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x1dad52),!0x0===_0x4fd1e9['autoplay']?this['play'](0x0):_0x4fd1e9['spritemap'][_0x4fd1e9['autoplay']]&&this['play'](_0x4fd1e9['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x154d30){
var _0x14a73b,_0x5d0c37=this['settings']['flashMediaElement'],_0x24a4f6,_0x1386e4={
'flashvars':_0x154d30['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x14a73b=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x14a73b);
var _0x48b03=document['createElement']('object');
_0x48b03['id']='jukebox-flashstream-'+this['id'],_0x48b03['setAttribute']('type','application/x-shockwave-flash'),_0x48b03['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x48b03['setAttribute']('width','0'),_0x48b03['setAttribute']('height','0'),_0x1386e4['movie']=_0x5d0c37+'?x='+(Date['now']?Date['now']():+new Date()),_0x1386e4['flashvars']=_0x154d30['join']('&amp;
');
for(_0x24a4f6 in _0x1386e4)_0x154d30=document['createElement']('param'),_0x154d30['setAttribute']('name',_0x24a4f6),_0x154d30['setAttribute']('value',_0x1386e4[_0x24a4f6]),_0x48b03['appendChild'](_0x154d30);
_0x14a73b['outerHTML']=_0x48b03['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x14a73b=document['createElement']('embed'),_0x14a73b['id']='jukebox-flashstream-'+this['id'],_0x14a73b['setAttribute']('type','application/x-shockwave-flash'),_0x14a73b['setAttribute']('width','100'),_0x14a73b['setAttribute']('height','100'),_0x1386e4['play']=!0x1,_0x1386e4['loop']=!0x1,_0x1386e4['src']=_0x5d0c37+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x24a4f6 in _0x1386e4)_0x14a73b['setAttribute'](_0x24a4f6,_0x1386e4[_0x24a4f6]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x14a73b),this['context']=_0x14a73b;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x2da3cd=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x2da3cd,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x2da3cd-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x156baf,_0x344c73){
if(null!==this['isPlaying']&&!0x0!==_0x344c73)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x156baf,this['id']);
else{
var _0x2888f0=this['settings']['spritemap'],_0xb1bcf;
if(void 0x0!==_0x2888f0[_0x156baf])_0xb1bcf=_0x2888f0[_0x156baf]['start'];
else{
if('number'===typeof _0x156baf){
_0xb1bcf=_0x156baf;
for(var _0x2ccd47 in _0x2888f0)if(_0xb1bcf>=_0x2888f0[_0x2ccd47]['start']&&_0xb1bcf<=_0x2888f0[_0x2ccd47]['end']){
_0x156baf=_0x2ccd47;
break;

}
}
}void 0x0!==_0xb1bcf&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x2888f0[_0x156baf])&&(this['isPlaying']=this['settings']['spritemap'][_0x156baf],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0xb1bcf));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x5ab7fb){
_0x5ab7fb='number'===typeof _0x5ab7fb?_0x5ab7fb:this['__lastPosition'];
if(null!==_0x5ab7fb)return this['play'](_0x5ab7fb),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x1e4841){
return this['context']['volume']=_0x1e4841,0.0001>Math['abs'](this['context']['volume']-_0x1e4841)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x5097e7){
try{
return this['context']['currentTime']=_0x5097e7,!0x0;

}catch(_0x3df8af){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x2917ef){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x2917ef),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x44cce7){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x44cce7):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x33a012){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x90161a in this['defaults'])this['settings'][_0x90161a]=this['defaults'][_0x90161a];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x33a012)){
for(var _0xeb1777 in _0x33a012)this['settings'][_0xeb1777]=_0x33a012[_0xeb1777];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x490d7f=window['Audio']&&new Audio();
if(_0x490d7f&&_0x490d7f['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x4269c7=[{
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
}],_0x53dc68,_0x309e37,_0x5cff01=0x0,_0x344531=_0x4269c7['length'];
_0x5cff01<_0x344531;
_0x5cff01++)if(_0x309e37=_0x4269c7[_0x5cff01]['e'],_0x4269c7[_0x5cff01]['m']['length']&&'object'===typeof _0x4269c7[_0x5cff01]['m']){
for(var _0x296904=0x0,_0x34af2c=_0x4269c7[_0x5cff01]['m']['length'];
_0x296904<_0x34af2c;
_0x296904++)if(_0x53dc68=_0x4269c7[_0x5cff01]['m'][_0x296904],''!==_0x490d7f['canPlayType'](_0x53dc68)){
this['codecs'][_0x309e37]=_0x53dc68;
break;

}else this['codecs'][_0x309e37]||(this['codecs'][_0x309e37]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x490d7f['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x490d7f['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x39a9ec){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0xf2ea61){
return this['__players']&&void 0x0!==this['__players'][_0xf2ea61]?this['__players'][_0xf2ea61]:null;

},'__getClone':function(_0x21d0f5,_0x238786){
for(var _0x1affa6 in this['__clones']){
var _0x4c34eb=this['__clones'][_0x1affa6];
if(null===_0x4c34eb['isPlaying']&&_0x4c34eb['origin']===_0x21d0f5)return _0x4c34eb;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x238786)){
_0x1affa6={

};
for(var _0x27b676 in _0x238786)_0x1affa6[_0x27b676]=_0x238786[_0x27b676];
return _0x1affa6['autoplay']=!0x1,_0x27b676=new jukebox['Player'](_0x1affa6,_0x21d0f5),_0x27b676['isClone']=!0x0,_0x27b676['wasReady']=!0x1,this['__clones'][_0x27b676['id']]=_0x27b676;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x2a81e8=this['__queue'][0x0],_0x1c6861=this['__getPlayerById'](_0x2a81e8['origin']);
if(null!==_0x1c6861){
var _0x517778=this['__getClone'](_0x2a81e8['origin'],_0x1c6861['settings']);
null!==_0x517778&&(!0x0===this['features']['volume']&&(_0x1c6861=this['__players'][_0x2a81e8['origin']])&&_0x517778['setVolume'](_0x1c6861['getVolume']()),this['add'](_0x517778),_0x517778['play'](_0x2a81e8['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x517778 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x2a81e8=this['__queue'][0x0],_0x1c6861=this['__getPlayerById'](_0x2a81e8['origin']),null!==_0x1c6861&&_0x1c6861['play'](_0x2a81e8['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x2a81e8=this['__players'][_0x517778],_0x1c6861=_0x2a81e8['getCurrentTime']()||0x0,_0x2a81e8['isPlaying']&&!0x1===_0x2a81e8['wasReady']?_0x2a81e8['wasReady']=_0x2a81e8['setCurrentTime'](_0x2a81e8['isPlaying']['start']):_0x2a81e8['isPlaying']&&!0x0===_0x2a81e8['wasReady']?_0x1c6861>_0x2a81e8['isPlaying']['end']&&(!0x0===_0x2a81e8['isPlaying']['loop']?_0x2a81e8['play'](_0x2a81e8['isPlaying']['start'],!0x0):_0x2a81e8['stop']()):_0x2a81e8['isClone']&&null===_0x2a81e8['isPlaying']?this['remove'](_0x2a81e8):void 0x0!==_0x2a81e8['backgroundMusic']&&null===_0x2a81e8['isPlaying']&&_0x1c6861>_0x2a81e8['backgroundMusic']['end']&&_0x2a81e8['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x4f7839){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x4f7839)&&(_0x4f7839=[_0x4f7839]);
for(var _0xf2258c=0x0,_0x5be429=_0x4f7839['length'];
_0xf2258c<_0x5be429;
_0xf2258c++){
var _0x1ee242=_0x4f7839[_0xf2258c],_0x245cf9=_0x1ee242['match'](/\.([^\.]*)$/)[0x1];
if(_0x245cf9&&this['codecs'][_0x245cf9])return _0x1ee242;

}return null;

},'add':function(_0x2d94cf){
return _0x2d94cf instanceof jukebox['Player']&&void 0x0===this['__players'][_0x2d94cf['id']]?(this['__playersLength']++,this['__players'][_0x2d94cf['id']]=_0x2d94cf,!0x0):!0x1;

},'remove':function(_0xe192fc){
return _0xe192fc instanceof jukebox['Player']&&void 0x0!==this['__players'][_0xe192fc['id']]?(this['__playersLength']--,delete this['__players'][_0xe192fc['id']],!0x0):!0x1;

},'addToQueue':function(_0x2eff22,_0x12951b){
return('string'===typeof _0x2eff22||'number'===typeof _0x2eff22)&&void 0x0!==this['__players'][_0x12951b]?(this['__queue']['push']({
'pointer':_0x2eff22,'origin':_0x12951b
}),!0x0):!0x1;

}
},(function(){
var _0x23831e=function(){
this['init']();

};
_0x23831e['prototype']={
'init':function(){
var _0x48c356=this||_0x141591;
return _0x48c356['_counter']=0x3e8,_0x48c356['_html5AudioPool']=[],_0x48c356['html5PoolSize']=0xa,_0x48c356['_codecs']={

},_0x48c356['_howls']=[],_0x48c356['_muted']=!0x1,_0x48c356['_volume']=0x1,_0x48c356['_canPlayEvent']='canplaythrough',_0x48c356['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x48c356['masterGain']=null,_0x48c356['noAudio']=!0x1,_0x48c356['usingWebAudio']=!0x0,_0x48c356['autoSuspend']=!0x1,_0x48c356['ctx']=null,_0x48c356['autoUnlock']=!0x0,_0x48c356['_setup'](),_0x48c356;

},'volume':function(_0x409a7c){
var _0xbf1691=this||_0x141591;
_0x409a7c=parseFloat(_0x409a7c),_0xbf1691['ctx']||_0x4fe672();
if('undefined'!==typeof _0x409a7c&&0x0<=_0x409a7c&&0x1>=_0x409a7c){
_0xbf1691['_volume']=_0x409a7c;
if(_0xbf1691['_muted'])return _0xbf1691;
_0xbf1691['usingWebAudio']&&_0xbf1691['masterGain']['gain']['setValueAtTime'](_0x409a7c,_0x141591['ctx']['currentTime']);
for(var _0x5c9aa0=0x0;
_0x5c9aa0<_0xbf1691['_howls']['length'];
_0x5c9aa0++)if(!_0xbf1691['_howls'][_0x5c9aa0]['_webAudio'])for(var _0x1c91c7=_0xbf1691['_howls'][_0x5c9aa0]['_getSoundIds'](),_0xf193b4=0x0;
_0xf193b4<_0x1c91c7['length'];
_0xf193b4++){
var _0x1423a3=_0xbf1691['_howls'][_0x5c9aa0]['_soundById'](_0x1c91c7[_0xf193b4]);
_0x1423a3&&_0x1423a3['_node']&&(_0x1423a3['_node']['volume']=_0x1423a3['_volume']*_0x409a7c);

}return _0xbf1691;

}return _0xbf1691['_volume'];

},'mute':function(_0x4114e2){
var _0xc9310=this||_0x141591;
_0xc9310['ctx']||_0x4fe672(),_0xc9310['_muted']=_0x4114e2,_0xc9310['usingWebAudio']&&_0xc9310['masterGain']['gain']['setValueAtTime'](_0x4114e2?0x0:_0xc9310['_volume'],_0x141591['ctx']['currentTime']);
for(var _0x29e8c3=0x0;
_0x29e8c3<_0xc9310['_howls']['length'];
_0x29e8c3++)if(!_0xc9310['_howls'][_0x29e8c3]['_webAudio'])for(var _0x56513a=_0xc9310['_howls'][_0x29e8c3]['_getSoundIds'](),_0x191f7f=0x0;
_0x191f7f<_0x56513a['length'];
_0x191f7f++){
var _0x38da1f=_0xc9310['_howls'][_0x29e8c3]['_soundById'](_0x56513a[_0x191f7f]);
_0x38da1f&&_0x38da1f['_node']&&(_0x38da1f['_node']['muted']=_0x4114e2?!0x0:_0x38da1f['_muted']);

}return _0xc9310;

},'stop':function(){
for(var _0x106c04=this||_0x141591,_0x523744=0x0;
_0x523744<_0x106c04['_howls']['length'];
_0x523744++)_0x106c04['_howls'][_0x523744]['stop']();
return _0x106c04;

},'unload':function(){
for(var _0x5a70d0=this||_0x141591,_0x34901b=_0x5a70d0['_howls']['length']-0x1;
0x0<=_0x34901b;
_0x34901b--)_0x5a70d0['_howls'][_0x34901b]['unload']();
return _0x5a70d0['usingWebAudio']&&_0x5a70d0['ctx']&&'undefined'!==typeof _0x5a70d0['ctx']['close']&&(_0x5a70d0['ctx']['close'](),_0x5a70d0['ctx']=null,_0x4fe672()),_0x5a70d0;

},'codecs':function(_0x1a4d6f){
return(this||_0x141591)['_codecs'][_0x1a4d6f['replace'](/^x-/,'')];

},'_setup':function(){
var _0x26f65a=this||_0x141591;
_0x26f65a['state']=_0x26f65a['ctx']?_0x26f65a['ctx']['state']||'suspended':'suspended',_0x26f65a['_autoSuspend']();
if(!_0x26f65a['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x50553e=new Audio();
'undefined'===typeof _0x50553e['oncanplaythrough']&&(_0x26f65a['_canPlayEvent']='canplay');

}catch(_0x333bf0){
_0x26f65a['noAudio']=!0x0;

}else _0x26f65a['noAudio']=!0x0;

}try{
_0x50553e=new Audio(),_0x50553e['muted']&&(_0x26f65a['noAudio']=!0x0);

}catch(_0x103f0e){

}return _0x26f65a['noAudio']||_0x26f65a['_setupCodecs'](),_0x26f65a;

},'_setupCodecs':function(){
var _0x234e23=this||_0x141591,_0x2f49be=null;
try{
_0x2f49be='undefined'!==typeof Audio?new Audio():null;

}catch(_0x9dd5e3){
return _0x234e23;

}if(!_0x2f49be||'function'!==typeof _0x2f49be['canPlayType'])return _0x234e23;
var _0x16c6b7=_0x2f49be['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x42de39=_0x234e23['_navigator']&&_0x234e23['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x42de39=_0x42de39&&0x21>parseInt(_0x42de39[0x0]['split']('/')[0x1],0xa);
return _0x234e23['_codecs']={
'mp3':!(_0x42de39||!_0x16c6b7&&!_0x2f49be['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x16c6b7,'opus':!!_0x2f49be['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x2f49be['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x2f49be['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x2f49be['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x2f49be['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x2f49be['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x2f49be['canPlayType']('audio/x-m4a;
')||_0x2f49be['canPlayType']('audio/m4a;
')||_0x2f49be['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x2f49be['canPlayType']('audio/x-m4b;
')||_0x2f49be['canPlayType']('audio/m4b;
')||_0x2f49be['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x2f49be['canPlayType']('audio/x-mp4;
')||_0x2f49be['canPlayType']('audio/mp4;
')||_0x2f49be['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x2f49be['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x2f49be['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x2f49be['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x2f49be['canPlayType']('audio/x-flac;
')||_0x2f49be['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x234e23;

},'_unlockAudio':function(){
var _0x162c61=this||_0x141591;
if(!_0x162c61['_audioUnlocked']&&_0x162c61['ctx']){
_0x162c61['_audioUnlocked']=!0x1,_0x162c61['autoUnlock']=!0x1,!_0x162c61['_mobileUnloaded']&&0xac44!==_0x162c61['ctx']['sampleRate']&&(_0x162c61['_mobileUnloaded']=!0x0,_0x162c61['unload']()),_0x162c61['_scratchBuffer']=_0x162c61['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x11c851=function(){
for(;
_0x162c61['_html5AudioPool']['length']<_0x162c61['html5PoolSize'];
)try{
var _0x1ed4b8=new Audio();
_0x1ed4b8['_unlocked']=!0x0,_0x162c61['_releaseHtml5Audio'](_0x1ed4b8);

}catch(_0x5bee02){
_0x162c61['noAudio']=!0x0;
break;

}for(_0x1ed4b8=0x0;
_0x1ed4b8<_0x162c61['_howls']['length'];
_0x1ed4b8++)if(!_0x162c61['_howls'][_0x1ed4b8]['_webAudio'])for(var _0x2e2709=_0x162c61['_howls'][_0x1ed4b8]['_getSoundIds'](),_0x1f6508=0x0;
_0x1f6508<_0x2e2709['length'];
_0x1f6508++){
var _0x49bc55=_0x162c61['_howls'][_0x1ed4b8]['_soundById'](_0x2e2709[_0x1f6508]);
_0x49bc55&&_0x49bc55['_node']&&!_0x49bc55['_node']['_unlocked']&&(_0x49bc55['_node']['_unlocked']=!0x0,_0x49bc55['_node']['load']());

}_0x162c61['_autoResume']();
var _0x644224=_0x162c61['ctx']['createBufferSource']();
_0x644224['buffer']=_0x162c61['_scratchBuffer'],_0x644224['connect'](_0x162c61['ctx']['destination']),'undefined'===typeof _0x644224['start']?_0x644224['noteOn'](0x0):_0x644224['start'](0x0),'function'===typeof _0x162c61['ctx']['resume']&&_0x162c61['ctx']['resume'](),_0x644224['onended']=function(){
_0x644224['disconnect'](0x0),_0x162c61['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x11c851,!0x0),document['removeEventListener']('touchend',_0x11c851,!0x0),document['removeEventListener']('click',_0x11c851,!0x0);
for(var _0x38249a=0x0;
_0x38249a<_0x162c61['_howls']['length'];
_0x38249a++)_0x162c61['_howls'][_0x38249a]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x11c851,!0x0),document['addEventListener']('touchend',_0x11c851,!0x0),document['addEventListener']('click',_0x11c851,!0x0),_0x162c61;

}
},'_obtainHtml5Audio':function(){
var _0x4b3921=this||_0x141591;
if(_0x4b3921['_html5AudioPool']['length'])return _0x4b3921['_html5AudioPool']['pop']();
return(_0x4b3921=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x4b3921 instanceof Promise||'function'===typeof _0x4b3921['then'])&&_0x4b3921['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x44eda4){
var _0x42858f=this||_0x141591;
return _0x44eda4['_unlocked']&&_0x42858f['_html5AudioPool']['push'](_0x44eda4),_0x42858f;

},'_autoSuspend':function(){
var _0x875d5c=this;
if(_0x875d5c['autoSuspend']&&_0x875d5c['ctx']&&'undefined'!==typeof _0x875d5c['ctx']['suspend']&&_0x141591['usingWebAudio']){
for(var _0x5b3a34=0x0;
_0x5b3a34<_0x875d5c['_howls']['length'];
_0x5b3a34++)if(_0x875d5c['_howls'][_0x5b3a34]['_webAudio']){
for(var _0x4ad68f=0x0;
_0x4ad68f<_0x875d5c['_howls'][_0x5b3a34]['_sounds']['length'];
_0x4ad68f++)if(!_0x875d5c['_howls'][_0x5b3a34]['_sounds'][_0x4ad68f]['_paused'])return _0x875d5c;

}return _0x875d5c['_suspendTimer']&&clearTimeout(_0x875d5c['_suspendTimer']),_0x875d5c['_suspendTimer']=setTimeout(function(){
if(_0x875d5c['autoSuspend']){
_0x875d5c['_suspendTimer']=null,_0x875d5c['state']='suspending';
var _0x1868ec=function(){
_0x875d5c['state']='suspended',_0x875d5c['_resumeAfterSuspend']&&(delete _0x875d5c['_resumeAfterSuspend'],_0x875d5c['_autoResume']());

};
_0x875d5c['ctx']['suspend']()['then'](_0x1868ec,_0x1868ec);

}
},0x7530),_0x875d5c;

}
},'_autoResume':function(){
var _0x35e1d8=this;
if(_0x35e1d8['ctx']&&'undefined'!==typeof _0x35e1d8['ctx']['resume']&&_0x141591['usingWebAudio'])return'running'===_0x35e1d8['state']&&'interrupted'!==_0x35e1d8['ctx']['state']&&_0x35e1d8['_suspendTimer']?(clearTimeout(_0x35e1d8['_suspendTimer']),_0x35e1d8['_suspendTimer']=null):'suspended'===_0x35e1d8['state']||'running'===_0x35e1d8['state']&&'interrupted'===_0x35e1d8['ctx']['state']?(_0x35e1d8['ctx']['resume']()['then'](function(){
_0x35e1d8['state']='running';
for(var _0x708cde=0x0;
_0x708cde<_0x35e1d8['_howls']['length'];
_0x708cde++)_0x35e1d8['_howls'][_0x708cde]['_emit']('resume');

}),_0x35e1d8['_suspendTimer']&&(clearTimeout(_0x35e1d8['_suspendTimer']),_0x35e1d8['_suspendTimer']=null)):'suspending'===_0x35e1d8['state']&&(_0x35e1d8['_resumeAfterSuspend']=!0x0),_0x35e1d8;

}
};
var _0x141591=new _0x23831e(),_0x457d53=function(_0x20eb2f){
!_0x20eb2f['src']||0x0===_0x20eb2f['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x20eb2f);

};
_0x457d53['prototype']={
'init':function(_0x7c20b1){
var _0x3a80ee=this;
return _0x141591['ctx']||_0x4fe672(),_0x3a80ee['_autoplay']=_0x7c20b1['autoplay']||!0x1,_0x3a80ee['_format']='string'!==typeof _0x7c20b1['format']?_0x7c20b1['format']:[_0x7c20b1['format']],_0x3a80ee['_html5']=_0x7c20b1['html5']||!0x1,_0x3a80ee['_muted']=_0x7c20b1['mute']||!0x1,_0x3a80ee['_loop']=_0x7c20b1['loop']||!0x1,_0x3a80ee['_pool']=_0x7c20b1['pool']||0x5,_0x3a80ee['_preload']='boolean'===typeof _0x7c20b1['preload']||'metadata'===_0x7c20b1['preload']?_0x7c20b1['preload']:!0x0,_0x3a80ee['_rate']=_0x7c20b1['rate']||0x1,_0x3a80ee['_sprite']=_0x7c20b1['sprite']||{

},_0x3a80ee['_src']='string'!==typeof _0x7c20b1['src']?_0x7c20b1['src']:[_0x7c20b1['src']],_0x3a80ee['_volume']=void 0x0!==_0x7c20b1['volume']?_0x7c20b1['volume']:0x1,_0x3a80ee['_xhr']={
'method':_0x7c20b1['xhr']&&_0x7c20b1['xhr']['method']?_0x7c20b1['xhr']['method']:'GET','headers':_0x7c20b1['xhr']&&_0x7c20b1['xhr']['headers']?_0x7c20b1['xhr']['headers']:null,'withCredentials':_0x7c20b1['xhr']&&_0x7c20b1['xhr']['withCredentials']?_0x7c20b1['xhr']['withCredentials']:!0x1
},_0x3a80ee['_duration']=0x0,_0x3a80ee['_state']='unloaded',_0x3a80ee['_sounds']=[],_0x3a80ee['_endTimers']={

},_0x3a80ee['_queue']=[],_0x3a80ee['_playLock']=!0x1,_0x3a80ee['_onend']=_0x7c20b1['onend']?[{
'fn':_0x7c20b1['onend']
}]:[],_0x3a80ee['_onfade']=_0x7c20b1['onfade']?[{
'fn':_0x7c20b1['onfade']
}]:[],_0x3a80ee['_onload']=_0x7c20b1['onload']?[{
'fn':_0x7c20b1['onload']
}]:[],_0x3a80ee['_onloaderror']=_0x7c20b1['onloaderror']?[{
'fn':_0x7c20b1['onloaderror']
}]:[],_0x3a80ee['_onplayerror']=_0x7c20b1['onplayerror']?[{
'fn':_0x7c20b1['onplayerror']
}]:[],_0x3a80ee['_onpause']=_0x7c20b1['onpause']?[{
'fn':_0x7c20b1['onpause']
}]:[],_0x3a80ee['_onplay']=_0x7c20b1['onplay']?[{
'fn':_0x7c20b1['onplay']
}]:[],_0x3a80ee['_onstop']=_0x7c20b1['onstop']?[{
'fn':_0x7c20b1['onstop']
}]:[],_0x3a80ee['_onmute']=_0x7c20b1['onmute']?[{
'fn':_0x7c20b1['onmute']
}]:[],_0x3a80ee['_onvolume']=_0x7c20b1['onvolume']?[{
'fn':_0x7c20b1['onvolume']
}]:[],_0x3a80ee['_onrate']=_0x7c20b1['onrate']?[{
'fn':_0x7c20b1['onrate']
}]:[],_0x3a80ee['_onseek']=_0x7c20b1['onseek']?[{
'fn':_0x7c20b1['onseek']
}]:[],_0x3a80ee['_onunlock']=_0x7c20b1['onunlock']?[{
'fn':_0x7c20b1['onunlock']
}]:[],_0x3a80ee['_onresume']=[],_0x3a80ee['_webAudio']=_0x141591['usingWebAudio']&&!_0x3a80ee['_html5'],'undefined'!==typeof _0x141591['ctx']&&_0x141591['ctx']&&_0x141591['autoUnlock']&&_0x141591['_unlockAudio'](),_0x141591['_howls']['push'](_0x3a80ee),_0x3a80ee['_autoplay']&&_0x3a80ee['_queue']['push']({
'event':'play','action':function(){
_0x3a80ee['play']();

}
}),_0x3a80ee['_preload']&&'none'!==_0x3a80ee['_preload']&&_0x3a80ee['load'](),_0x3a80ee;

},'load':function(){
var _0x38f3a5=null;
if(_0x141591['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x2a34e1=0x0;
_0x2a34e1<this['_src']['length'];
_0x2a34e1++){
var _0x4a269f,_0x2ce6e6;
if(this['_format']&&this['_format'][_0x2a34e1])_0x4a269f=this['_format'][_0x2a34e1];
else{
_0x2ce6e6=this['_src'][_0x2a34e1];
if('string'!==typeof _0x2ce6e6){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x4a269f=/^data:audio\/([^;
,]+);
/i['exec'](_0x2ce6e6))||(_0x4a269f=/\.([^.]+)$/['exec'](_0x2ce6e6['split']('?',0x1)[0x0])),_0x4a269f&&(_0x4a269f=_0x4a269f[0x1]['toLowerCase']());

}_0x4a269f||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x4a269f&&_0x141591['codecs'](_0x4a269f)){
_0x38f3a5=this['_src'][_0x2a34e1];
break;

}
}if(_0x38f3a5){
this['_src']=_0x38f3a5,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x38f3a5['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x222a24(this);
if(this['_webAudio']){
var _0x4c643b=this,_0xea39d0=_0x4c643b['_src'];
if(_0x410eb0[_0xea39d0])_0x4c643b['_duration']=_0x410eb0[_0xea39d0]['duration'],_0x4924d8(_0x4c643b);
else{
if(/^data:[^;
]+;
base64,/['test'](_0xea39d0)){
_0x38f3a5=atob(_0xea39d0['split'](',')[0x1]),_0x2a34e1=new Uint8Array(_0x38f3a5['length']);
for(_0x4a269f=0x0;
_0x4a269f<_0x38f3a5['length'];
++_0x4a269f)_0x2a34e1[_0x4a269f]=_0x38f3a5['charCodeAt'](_0x4a269f);
_0x3c9e31(_0x2a34e1['buffer'],_0x4c643b);

}else{
var _0x224d4f=new XMLHttpRequest();
_0x224d4f['open'](_0x4c643b['_xhr']['method'],_0xea39d0,!0x0),_0x224d4f['withCredentials']=_0x4c643b['_xhr']['withCredentials'],_0x224d4f['responseType']='arraybuffer',_0x4c643b['_xhr']['headers']&&Object['keys'](_0x4c643b['_xhr']['headers'])['forEach'](function(_0x32d584){
_0x224d4f['setRequestHeader'](_0x32d584,_0x4c643b['_xhr']['headers'][_0x32d584]);

}),_0x224d4f['onload']=function(){
var _0x163850=(_0x224d4f['status']+'')[0x0];
'0'!==_0x163850&&'2'!==_0x163850&&'3'!==_0x163850?_0x4c643b['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x224d4f['status']+'.'):_0x3c9e31(_0x224d4f['response'],_0x4c643b);

},_0x224d4f['onerror']=function(){
_0x4c643b['_webAudio']&&(_0x4c643b['_html5']=!0x0,_0x4c643b['_webAudio']=!0x1,_0x4c643b['_sounds']=[],delete _0x410eb0[_0xea39d0],_0x4c643b['load']());

};
try{
_0x224d4f['send']();

}catch(_0x52447c){
_0x224d4f['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x515ddd,_0x1f4789){
var _0x143563=this,_0x1457c1=null;
if('number'===typeof _0x515ddd)_0x1457c1=_0x515ddd,_0x515ddd=null;
else{
if('string'===typeof _0x515ddd&&'loaded'===_0x143563['_state']&&!_0x143563['_sprite'][_0x515ddd])return null;
if('undefined'===typeof _0x515ddd&&(_0x515ddd='__default',!_0x143563['_playLock'])){
for(var _0x59dee1=0x0,_0x29c5a3=0x0;
_0x29c5a3<_0x143563['_sounds']['length'];
_0x29c5a3++)_0x143563['_sounds'][_0x29c5a3]['_paused']&&!_0x143563['_sounds'][_0x29c5a3]['_ended']&&(_0x59dee1++,_0x1457c1=_0x143563['_sounds'][_0x29c5a3]['_id']);
0x1===_0x59dee1?_0x515ddd=null:_0x1457c1=null;

}
}var _0xe512ba=_0x1457c1?_0x143563['_soundById'](_0x1457c1):_0x143563['_inactiveSound']();
if(!_0xe512ba)return null;
_0x1457c1&&!_0x515ddd&&(_0x515ddd=_0xe512ba['_sprite']||'__default');
if('loaded'!==_0x143563['_state']){
_0xe512ba['_sprite']=_0x515ddd,_0xe512ba['_ended']=!0x1;
var _0x46f7f9=_0xe512ba['_id'];
return _0x143563['_queue']['push']({
'event':'play','action':function(){
_0x143563['play'](_0x46f7f9);

}
}),_0x46f7f9;

}if(_0x1457c1&&!_0xe512ba['_paused'])return _0x1f4789||_0x143563['_loadQueue']('play'),_0xe512ba['_id'];
_0x143563['_webAudio']&&_0x141591['_autoResume']();
var _0xcbc24=Math['max'](0x0,0x0<_0xe512ba['_seek']?_0xe512ba['_seek']:_0x143563['_sprite'][_0x515ddd][0x0]/0x3e8),_0x4b2fda=Math['max'](0x0,(_0x143563['_sprite'][_0x515ddd][0x0]+_0x143563['_sprite'][_0x515ddd][0x1])/0x3e8-_0xcbc24),_0x50fb5a=0x3e8*_0x4b2fda/Math['abs'](_0xe512ba['_rate']),_0x4d65c1=_0x143563['_sprite'][_0x515ddd][0x0]/0x3e8,_0x31837c=(_0x143563['_sprite'][_0x515ddd][0x0]+_0x143563['_sprite'][_0x515ddd][0x1])/0x3e8;
_0xe512ba['_sprite']=_0x515ddd,_0xe512ba['_ended']=!0x1;
var _0x19230d=function(){
_0xe512ba['_paused']=!0x1,_0xe512ba['_seek']=_0xcbc24,_0xe512ba['_start']=_0x4d65c1,_0xe512ba['_stop']=_0x31837c,_0xe512ba['_loop']=!(!_0xe512ba['_loop']&&!_0x143563['_sprite'][_0x515ddd][0x2]);

};
if(_0xcbc24>=_0x31837c)_0x143563['_ended'](_0xe512ba);
else{
var _0x4baf55=_0xe512ba['_node'];
if(_0x143563['_webAudio'])_0x1457c1=function(){
_0x143563['_playLock']=!0x1,_0x19230d(),_0x143563['_refreshBuffer'](_0xe512ba),_0x4baf55['gain']['setValueAtTime'](_0xe512ba['_muted']||_0x143563['_muted']?0x0:_0xe512ba['_volume'],_0x141591['ctx']['currentTime']),_0xe512ba['_playStart']=_0x141591['ctx']['currentTime'],'undefined'===typeof _0x4baf55['bufferSource']['start']?_0xe512ba['_loop']?_0x4baf55['bufferSource']['noteGrainOn'](0x0,_0xcbc24,0x15180):_0x4baf55['bufferSource']['noteGrainOn'](0x0,_0xcbc24,_0x4b2fda):_0xe512ba['_loop']?_0x4baf55['bufferSource']['start'](0x0,_0xcbc24,0x15180):_0x4baf55['bufferSource']['start'](0x0,_0xcbc24,_0x4b2fda),Infinity!==_0x50fb5a&&(_0x143563['_endTimers'][_0xe512ba['_id']]=setTimeout(_0x143563['_ended']['bind'](_0x143563,_0xe512ba),_0x50fb5a)),_0x1f4789||setTimeout(function(){
_0x143563['_emit']('play',_0xe512ba['_id']),_0x143563['_loadQueue']();

},0x0);

},'running'===_0x141591['state']&&'interrupted'!==_0x141591['ctx']['state']?_0x1457c1():(_0x143563['_playLock']=!0x0,_0x143563['once']('resume',_0x1457c1),_0x143563['_clearTimer'](_0xe512ba['_id']));
else{
var _0x5a1fe4=function(){
_0x4baf55['currentTime']=_0xcbc24,_0x4baf55['muted']=_0xe512ba['_muted']||_0x143563['_muted']||_0x141591['_muted']||_0x4baf55['muted'],_0x4baf55['volume']=_0xe512ba['_volume']*_0x141591['volume'](),_0x4baf55['playbackRate']=_0xe512ba['_rate'];
try{
var _0x2a9fed=_0x4baf55['play']();
_0x2a9fed&&'undefined'!==typeof Promise&&(_0x2a9fed instanceof Promise||'function'===typeof _0x2a9fed['then'])?(_0x143563['_playLock']=!0x0,_0x19230d(),_0x2a9fed['then'](function(){
_0x143563['_playLock']=!0x1,_0x4baf55['_unlocked']=!0x0,_0x1f4789||(_0x143563['_emit']('play',_0xe512ba['_id']),_0x143563['_loadQueue']());

})['catch'](function(){
_0x143563['_playLock']=!0x1,_0x143563['_emit']('playerror',_0xe512ba['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0xe512ba['_ended']=!0x0,_0xe512ba['_paused']=!0x0;

})):_0x1f4789||(_0x143563['_playLock']=!0x1,_0x19230d(),_0x143563['_emit']('play',_0xe512ba['_id']),_0x143563['_loadQueue']()),_0x4baf55['playbackRate']=_0xe512ba['_rate'],_0x4baf55['paused']?_0x143563['_emit']('playerror',_0xe512ba['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x515ddd||_0xe512ba['_loop']?_0x143563['_endTimers'][_0xe512ba['_id']]=setTimeout(_0x143563['_ended']['bind'](_0x143563,_0xe512ba),_0x50fb5a):(_0x143563['_endTimers'][_0xe512ba['_id']]=function(){
_0x143563['_ended'](_0xe512ba),_0x4baf55['removeEventListener']('ended',_0x143563['_endTimers'][_0xe512ba['_id']],!0x1);

},_0x4baf55['addEventListener']('ended',_0x143563['_endTimers'][_0xe512ba['_id']],!0x1));

}catch(_0x199ebc){
_0x143563['_emit']('playerror',_0xe512ba['_id'],_0x199ebc);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x4baf55['src']&&(_0x4baf55['src']=_0x143563['_src'],_0x4baf55['load']()),_0x1457c1=window&&window['ejecta']||!_0x4baf55['readyState']&&_0x141591['_navigator']['isCocoonJS'];
if(0x3<=_0x4baf55['readyState']||_0x1457c1)_0x5a1fe4();
else{
_0x143563['_playLock']=!0x0;
var _0x229153=function(){
_0x5a1fe4(),_0x4baf55['removeEventListener'](_0x141591['_canPlayEvent'],_0x229153,!0x1);

};
_0x4baf55['addEventListener'](_0x141591['_canPlayEvent'],_0x229153,!0x1),_0x143563['_clearTimer'](_0xe512ba['_id']);

}
}return _0xe512ba['_id'];

}
},'pause':function(_0x2c7003,_0x3b04b2){
var _0x3140c1=this;
if('loaded'!==_0x3140c1['_state']||_0x3140c1['_playLock'])return _0x3140c1['_queue']['push']({
'event':'pause','action':function(){
_0x3140c1['pause'](_0x2c7003);

}
}),_0x3140c1;
for(var _0x14e849=_0x3140c1['_getSoundIds'](_0x2c7003),_0x3428ec=0x0;
_0x3428ec<_0x14e849['length'];
_0x3428ec++){
_0x3140c1['_clearTimer'](_0x14e849[_0x3428ec]);
var _0xcc528c=_0x3140c1['_soundById'](_0x14e849[_0x3428ec]);
if(_0xcc528c&&!_0xcc528c['_paused']&&(_0xcc528c['_seek']=_0x3140c1['seek'](_0x14e849[_0x3428ec]),_0xcc528c['_rateSeek']=0x0,_0xcc528c['_paused']=!0x0,_0x3140c1['_stopFade'](_0x14e849[_0x3428ec]),_0xcc528c['_node'])){
if(_0x3140c1['_webAudio']){
if(!_0xcc528c['_node']['bufferSource'])continue;
'undefined'===typeof _0xcc528c['_node']['bufferSource']['stop']?_0xcc528c['_node']['bufferSource']['noteOff'](0x0):_0xcc528c['_node']['bufferSource']['stop'](0x0),_0x3140c1['_cleanBuffer'](_0xcc528c['_node']);

}else(!isNaN(_0xcc528c['_node']['duration'])||Infinity===_0xcc528c['_node']['duration'])&&_0xcc528c['_node']['pause']();

}_0x3b04b2||_0x3140c1['_emit']('pause',_0xcc528c?_0xcc528c['_id']:null);

}return _0x3140c1;

},'stop':function(_0x37ce36,_0xd61703){
var _0x337b90=this;
if('loaded'!==_0x337b90['_state']||_0x337b90['_playLock'])return _0x337b90['_queue']['push']({
'event':'stop','action':function(){
_0x337b90['stop'](_0x37ce36);

}
}),_0x337b90;
for(var _0x1653f4=_0x337b90['_getSoundIds'](_0x37ce36),_0x14e1dc=0x0;
_0x14e1dc<_0x1653f4['length'];
_0x14e1dc++){
_0x337b90['_clearTimer'](_0x1653f4[_0x14e1dc]);
var _0x1b5ff8=_0x337b90['_soundById'](_0x1653f4[_0x14e1dc]);
if(_0x1b5ff8){
_0x1b5ff8['_seek']=_0x1b5ff8['_start']||0x0,_0x1b5ff8['_rateSeek']=0x0,_0x1b5ff8['_paused']=!0x0,_0x1b5ff8['_ended']=!0x0,_0x337b90['_stopFade'](_0x1653f4[_0x14e1dc]);
if(_0x1b5ff8['_node']){
if(_0x337b90['_webAudio'])_0x1b5ff8['_node']['bufferSource']&&('undefined'===typeof _0x1b5ff8['_node']['bufferSource']['stop']?_0x1b5ff8['_node']['bufferSource']['noteOff'](0x0):_0x1b5ff8['_node']['bufferSource']['stop'](0x0),_0x337b90['_cleanBuffer'](_0x1b5ff8['_node']));
else{
if(!isNaN(_0x1b5ff8['_node']['duration'])||Infinity===_0x1b5ff8['_node']['duration'])_0x1b5ff8['_node']['currentTime']=_0x1b5ff8['_start']||0x0,_0x1b5ff8['_node']['pause'](),Infinity===_0x1b5ff8['_node']['duration']&&_0x337b90['_clearSound'](_0x1b5ff8['_node']);

}
}_0xd61703||_0x337b90['_emit']('stop',_0x1b5ff8['_id']);

}
}return _0x337b90;

},'mute':function(_0x2afafc,_0x2a991f){
var _0x1f5733=this;
if('loaded'!==_0x1f5733['_state']||_0x1f5733['_playLock'])return _0x1f5733['_queue']['push']({
'event':'mute','action':function(){
_0x1f5733['mute'](_0x2afafc,_0x2a991f);

}
}),_0x1f5733;
if('undefined'===typeof _0x2a991f){
if('boolean'===typeof _0x2afafc)_0x1f5733['_muted']=_0x2afafc;
else return _0x1f5733['_muted'];

}for(var _0x3a8a81=_0x1f5733['_getSoundIds'](_0x2a991f),_0x1a2c69=0x0;
_0x1a2c69<_0x3a8a81['length'];
_0x1a2c69++){
var _0x46b75f=_0x1f5733['_soundById'](_0x3a8a81[_0x1a2c69]);
_0x46b75f&&(_0x46b75f['_muted']=_0x2afafc,_0x46b75f['_interval']&&_0x1f5733['_stopFade'](_0x46b75f['_id']),_0x1f5733['_webAudio']&&_0x46b75f['_node']?_0x46b75f['_node']['gain']['setValueAtTime'](_0x2afafc?0x0:_0x46b75f['_volume'],_0x141591['ctx']['currentTime']):_0x46b75f['_node']&&(_0x46b75f['_node']['muted']=_0x141591['_muted']?!0x0:_0x2afafc),_0x1f5733['_emit']('mute',_0x46b75f['_id']));

}return _0x1f5733;

},'volume':function(){
var _0x5bf682=this,_0x3027f8=arguments,_0x4e6d59,_0x2c82a1;
if(0x0===_0x3027f8['length'])return _0x5bf682['_volume'];
0x1===_0x3027f8['length']||0x2===_0x3027f8['length']&&'undefined'===typeof _0x3027f8[0x1]?0x0<=_0x5bf682['_getSoundIds']()['indexOf'](_0x3027f8[0x0])?_0x2c82a1=parseInt(_0x3027f8[0x0],0xa):_0x4e6d59=parseFloat(_0x3027f8[0x0]):0x2<=_0x3027f8['length']&&(_0x4e6d59=parseFloat(_0x3027f8[0x0]),_0x2c82a1=parseInt(_0x3027f8[0x1],0xa));
var _0x1349bf;
if('undefined'!==typeof _0x4e6d59&&0x0<=_0x4e6d59&&0x1>=_0x4e6d59){
if('loaded'!==_0x5bf682['_state']||_0x5bf682['_playLock'])return _0x5bf682['_queue']['push']({
'event':'volume','action':function(){
_0x5bf682['volume']['apply'](_0x5bf682,_0x3027f8);

}
}),_0x5bf682;
'undefined'===typeof _0x2c82a1&&(_0x5bf682['_volume']=_0x4e6d59),_0x2c82a1=_0x5bf682['_getSoundIds'](_0x2c82a1);
for(var _0x1bc969=0x0;
_0x1bc969<_0x2c82a1['length'];
_0x1bc969++)if(_0x1349bf=_0x5bf682['_soundById'](_0x2c82a1[_0x1bc969]))_0x1349bf['_volume']=_0x4e6d59,_0x3027f8[0x2]||_0x5bf682['_stopFade'](_0x2c82a1[_0x1bc969]),_0x5bf682['_webAudio']&&_0x1349bf['_node']&&!_0x1349bf['_muted']?_0x1349bf['_node']['gain']['setValueAtTime'](_0x4e6d59,_0x141591['ctx']['currentTime']):_0x1349bf['_node']&&!_0x1349bf['_muted']&&(_0x1349bf['_node']['volume']=_0x4e6d59*_0x141591['volume']()),_0x5bf682['_emit']('volume',_0x1349bf['_id']);

}else return(_0x1349bf=_0x2c82a1?_0x5bf682['_soundById'](_0x2c82a1):_0x5bf682['_sounds'][0x0])?_0x1349bf['_volume']:0x0;
return _0x5bf682;

},'fade':function(_0xf825a1,_0x24916b,_0x76d343,_0x359bd3){
var _0x21e152=this;
if('loaded'!==_0x21e152['_state']||_0x21e152['_playLock'])return _0x21e152['_queue']['push']({
'event':'fade','action':function(){
_0x21e152['fade'](_0xf825a1,_0x24916b,_0x76d343,_0x359bd3);

}
}),_0x21e152;
_0xf825a1=Math['min'](Math['max'](0x0,parseFloat(_0xf825a1)),0x1),_0x24916b=Math['min'](Math['max'](0x0,parseFloat(_0x24916b)),0x1),_0x76d343=parseFloat(_0x76d343),_0x21e152['volume'](_0xf825a1,_0x359bd3);
for(var _0x499797=_0x21e152['_getSoundIds'](_0x359bd3),_0x48ba63=0x0;
_0x48ba63<_0x499797['length'];
_0x48ba63++){
var _0x1f3b9b=_0x21e152['_soundById'](_0x499797[_0x48ba63]);
if(_0x1f3b9b){
_0x359bd3||_0x21e152['_stopFade'](_0x499797[_0x48ba63]);
if(_0x21e152['_webAudio']&&!_0x1f3b9b['_muted']){
var _0x1621ba=_0x141591['ctx']['currentTime'],_0x22b8af=_0x1621ba+_0x76d343/0x3e8;
_0x1f3b9b['_volume']=_0xf825a1,_0x1f3b9b['_node']['gain']['setValueAtTime'](_0xf825a1,_0x1621ba),_0x1f3b9b['_node']['gain']['linearRampToValueAtTime'](_0x24916b,_0x22b8af);

}_0x21e152['_startFadeInterval'](_0x1f3b9b,_0xf825a1,_0x24916b,_0x76d343,_0x499797[_0x48ba63],'undefined'===typeof _0x359bd3);

}
}return _0x21e152;

},'_startFadeInterval':function(_0x38574a,_0x4b93c0,_0xb7cf8a,_0x3d642e,_0x5903a2,_0x27baac){
var _0x41732d=this,_0x3ccbad=_0x4b93c0,_0x480dd4=_0xb7cf8a-_0x4b93c0;
_0x5903a2=Math['abs'](_0x480dd4/0.01),_0x5903a2=Math['max'](0x4,0x0<_0x5903a2?_0x3d642e/_0x5903a2:_0x3d642e);
var _0x5edefa=Date['now']();
_0x38574a['_fadeTo']=_0xb7cf8a,_0x38574a['_interval']=setInterval(function(){
var _0x3227a0=(Date['now']()-_0x5edefa)/_0x3d642e;
_0x5edefa=Date['now'](),_0x3ccbad+=_0x480dd4*_0x3227a0,_0x3ccbad=0x0>_0x480dd4?Math['max'](_0xb7cf8a,_0x3ccbad):Math['min'](_0xb7cf8a,_0x3ccbad),_0x3ccbad=Math['round'](0x64*_0x3ccbad)/0x64,_0x41732d['_webAudio']?_0x38574a['_volume']=_0x3ccbad:_0x41732d['volume'](_0x3ccbad,_0x38574a['_id'],!0x0),_0x27baac&&(_0x41732d['_volume']=_0x3ccbad);
if(_0xb7cf8a<_0x4b93c0&&_0x3ccbad<=_0xb7cf8a||_0xb7cf8a>_0x4b93c0&&_0x3ccbad>=_0xb7cf8a)clearInterval(_0x38574a['_interval']),_0x38574a['_interval']=null,_0x38574a['_fadeTo']=null,_0x41732d['volume'](_0xb7cf8a,_0x38574a['_id']),_0x41732d['_emit']('fade',_0x38574a['_id']);

},_0x5903a2);

},'_stopFade':function(_0xa6c397){
var _0x3bc404=this['_soundById'](_0xa6c397);
return _0x3bc404&&_0x3bc404['_interval']&&(this['_webAudio']&&_0x3bc404['_node']['gain']['cancelScheduledValues'](_0x141591['ctx']['currentTime']),clearInterval(_0x3bc404['_interval']),_0x3bc404['_interval']=null,this['volume'](_0x3bc404['_fadeTo'],_0xa6c397),_0x3bc404['_fadeTo']=null,this['_emit']('fade',_0xa6c397)),this;

},'loop':function(){
var _0x16f8eb=arguments,_0xfc155a,_0x350c39;
if(0x0===_0x16f8eb['length'])return this['_loop'];
if(0x1===_0x16f8eb['length']){
if('boolean'===typeof _0x16f8eb[0x0])this['_loop']=_0xfc155a=_0x16f8eb[0x0];
else return(_0x16f8eb=this['_soundById'](parseInt(_0x16f8eb[0x0],0xa)))?_0x16f8eb['_loop']:!0x1;

}else 0x2===_0x16f8eb['length']&&(_0xfc155a=_0x16f8eb[0x0],_0x350c39=parseInt(_0x16f8eb[0x1],0xa));
_0x350c39=this['_getSoundIds'](_0x350c39);
for(var _0x2c2e2c=0x0;
_0x2c2e2c<_0x350c39['length'];
_0x2c2e2c++)if(_0x16f8eb=this['_soundById'](_0x350c39[_0x2c2e2c])){
if(_0x16f8eb['_loop']=_0xfc155a,this['_webAudio']&&_0x16f8eb['_node']&&_0x16f8eb['_node']['bufferSource']&&(_0x16f8eb['_node']['bufferSource']['loop']=_0xfc155a))_0x16f8eb['_node']['bufferSource']['loopStart']=_0x16f8eb['_start']||0x0,_0x16f8eb['_node']['bufferSource']['loopEnd']=_0x16f8eb['_stop'];

}return this;

},'rate':function(){
var _0xf56d5b=this,_0x450843=arguments,_0x455b9c,_0x39c734;
0x0===_0x450843['length']?_0x39c734=_0xf56d5b['_sounds'][0x0]['_id']:0x1===_0x450843['length']?0x0<=_0xf56d5b['_getSoundIds']()['indexOf'](_0x450843[0x0])?_0x39c734=parseInt(_0x450843[0x0],0xa):_0x455b9c=parseFloat(_0x450843[0x0]):0x2===_0x450843['length']&&(_0x455b9c=parseFloat(_0x450843[0x0]),_0x39c734=parseInt(_0x450843[0x1],0xa));
var _0x3ac6ef;
if('number'===typeof _0x455b9c){
if('loaded'!==_0xf56d5b['_state']||_0xf56d5b['_playLock'])return _0xf56d5b['_queue']['push']({
'event':'rate','action':function(){
_0xf56d5b['rate']['apply'](_0xf56d5b,_0x450843);

}
}),_0xf56d5b;
'undefined'===typeof _0x39c734&&(_0xf56d5b['_rate']=_0x455b9c),_0x39c734=_0xf56d5b['_getSoundIds'](_0x39c734);
for(var _0x43b12f=0x0;
_0x43b12f<_0x39c734['length'];
_0x43b12f++)if(_0x3ac6ef=_0xf56d5b['_soundById'](_0x39c734[_0x43b12f])){
_0xf56d5b['playing'](_0x39c734[_0x43b12f])&&(_0x3ac6ef['_rateSeek']=_0xf56d5b['seek'](_0x39c734[_0x43b12f]),_0x3ac6ef['_playStart']=_0xf56d5b['_webAudio']?_0x141591['ctx']['currentTime']:_0x3ac6ef['_playStart']),_0x3ac6ef['_rate']=_0x455b9c,_0xf56d5b['_webAudio']&&_0x3ac6ef['_node']&&_0x3ac6ef['_node']['bufferSource']?_0x3ac6ef['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x455b9c,_0x141591['ctx']['currentTime']):_0x3ac6ef['_node']&&(_0x3ac6ef['_node']['playbackRate']=_0x455b9c);
var _0xc70048=_0xf56d5b['seek'](_0x39c734[_0x43b12f]),_0xc70048=0x3e8*((_0xf56d5b['_sprite'][_0x3ac6ef['_sprite']][0x0]+_0xf56d5b['_sprite'][_0x3ac6ef['_sprite']][0x1])/0x3e8-_0xc70048)/Math['abs'](_0x3ac6ef['_rate']);
if(_0xf56d5b['_endTimers'][_0x39c734[_0x43b12f]]||!_0x3ac6ef['_paused'])_0xf56d5b['_clearTimer'](_0x39c734[_0x43b12f]),_0xf56d5b['_endTimers'][_0x39c734[_0x43b12f]]=setTimeout(_0xf56d5b['_ended']['bind'](_0xf56d5b,_0x3ac6ef),_0xc70048);
_0xf56d5b['_emit']('rate',_0x3ac6ef['_id']);

}
}else return(_0x3ac6ef=_0xf56d5b['_soundById'](_0x39c734))?_0x3ac6ef['_rate']:_0xf56d5b['_rate'];
return _0xf56d5b;

},'seek':function(){
var _0x1c568e=this,_0x533c9d=arguments,_0x5d5e1f,_0x336a2b;
0x0===_0x533c9d['length']?_0x336a2b=_0x1c568e['_sounds'][0x0]['_id']:0x1===_0x533c9d['length']?0x0<=_0x1c568e['_getSoundIds']()['indexOf'](_0x533c9d[0x0])?_0x336a2b=parseInt(_0x533c9d[0x0],0xa):_0x1c568e['_sounds']['length']&&(_0x336a2b=_0x1c568e['_sounds'][0x0]['_id'],_0x5d5e1f=parseFloat(_0x533c9d[0x0])):0x2===_0x533c9d['length']&&(_0x5d5e1f=parseFloat(_0x533c9d[0x0]),_0x336a2b=parseInt(_0x533c9d[0x1],0xa));
if('undefined'===typeof _0x336a2b)return _0x1c568e;
if('loaded'!==_0x1c568e['_state']||_0x1c568e['_playLock'])return _0x1c568e['_queue']['push']({
'event':'seek','action':function(){
_0x1c568e['seek']['apply'](_0x1c568e,_0x533c9d);

}
}),_0x1c568e;
var _0x4521d8=_0x1c568e['_soundById'](_0x336a2b);
if(_0x4521d8){
if('number'===typeof _0x5d5e1f&&0x0<=_0x5d5e1f){
var _0x441e75=_0x1c568e['playing'](_0x336a2b);
_0x441e75&&_0x1c568e['pause'](_0x336a2b,!0x0),_0x4521d8['_seek']=_0x5d5e1f,_0x4521d8['_ended']=!0x1,_0x1c568e['_clearTimer'](_0x336a2b),!_0x1c568e['_webAudio']&&_0x4521d8['_node']&&!isNaN(_0x4521d8['_node']['duration'])&&(_0x4521d8['_node']['currentTime']=_0x5d5e1f);
var _0x2a45d6=function(){
_0x1c568e['_emit']('seek',_0x336a2b),_0x441e75&&_0x1c568e['play'](_0x336a2b,!0x0);

};
if(_0x441e75&&!_0x1c568e['_webAudio']){
var _0x7bb592=function(){
_0x1c568e['_playLock']?setTimeout(_0x7bb592,0x0):_0x2a45d6();

};
setTimeout(_0x7bb592,0x0);

}else _0x2a45d6();

}else return _0x1c568e['_webAudio']?(_0x5d5e1f=_0x1c568e['playing'](_0x336a2b)?_0x141591['ctx']['currentTime']-_0x4521d8['_playStart']:0x0,_0x4521d8['_seek']+((_0x4521d8['_rateSeek']?_0x4521d8['_rateSeek']-_0x4521d8['_seek']:0x0)+_0x5d5e1f*Math['abs'](_0x4521d8['_rate']))):_0x4521d8['_node']['currentTime'];

}return _0x1c568e;

},'playing':function(_0x7806fe){
if('number'===typeof _0x7806fe)return(_0x7806fe=this['_soundById'](_0x7806fe))?!_0x7806fe['_paused']:!0x1;
for(_0x7806fe=0x0;
_0x7806fe<this['_sounds']['length'];
_0x7806fe++)if(!this['_sounds'][_0x7806fe]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x1b5cb5){
var _0x1dd7f1=this['_duration'];
return(_0x1b5cb5=this['_soundById'](_0x1b5cb5))&&(_0x1dd7f1=this['_sprite'][_0x1b5cb5['_sprite']][0x1]/0x3e8),_0x1dd7f1;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x5766b7=this['_sounds'],_0x995605=0x0;
_0x995605<_0x5766b7['length'];
_0x995605++)_0x5766b7[_0x995605]['_paused']||this['stop'](_0x5766b7[_0x995605]['_id']),this['_webAudio']||(this['_clearSound'](_0x5766b7[_0x995605]['_node']),_0x5766b7[_0x995605]['_node']['removeEventListener']('error',_0x5766b7[_0x995605]['_errorFn'],!0x1),_0x5766b7[_0x995605]['_node']['removeEventListener'](_0x141591['_canPlayEvent'],_0x5766b7[_0x995605]['_loadFn'],!0x1),_0x141591['_releaseHtml5Audio'](_0x5766b7[_0x995605]['_node'])),delete _0x5766b7[_0x995605]['_node'],this['_clearTimer'](_0x5766b7[_0x995605]['_id']);
_0x995605=_0x141591['_howls']['indexOf'](this),0x0<=_0x995605&&_0x141591['_howls']['splice'](_0x995605,0x1),_0x5766b7=!0x0;
for(_0x995605=0x0;
_0x995605<_0x141591['_howls']['length'];
_0x995605++)if(_0x141591['_howls'][_0x995605]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x141591['_howls'][_0x995605]['_src'])){
_0x5766b7=!0x1;
break;

}return _0x410eb0&&_0x5766b7&&delete _0x410eb0[this['_src']],_0x141591['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x4d6be2,_0x1eb41a,_0x4b7498,_0x9c744e){
return _0x4d6be2=this['_on'+_0x4d6be2],'function'===typeof _0x1eb41a&&_0x4d6be2['push'](_0x9c744e?{
'id':_0x4b7498,'fn':_0x1eb41a,'once':_0x9c744e
}:{
'id':_0x4b7498,'fn':_0x1eb41a
}),this;

},'off':function(_0x1e2ac9,_0x3b3a31,_0x5eb37a){
var _0x111c9c=this['_on'+_0x1e2ac9],_0x5872a0=0x0;
'number'===typeof _0x3b3a31&&(_0x5eb37a=_0x3b3a31,_0x3b3a31=null);
if(_0x3b3a31||_0x5eb37a)for(_0x5872a0=0x0;
_0x5872a0<_0x111c9c['length'];
_0x5872a0++){
if(_0x1e2ac9=_0x5eb37a===_0x111c9c[_0x5872a0]['id'],_0x3b3a31===_0x111c9c[_0x5872a0]['fn']&&_0x1e2ac9||!_0x3b3a31&&_0x1e2ac9){
_0x111c9c['splice'](_0x5872a0,0x1);
break;

}
}else{
if(_0x1e2ac9)this['_on'+_0x1e2ac9]=[];
else{
_0x3b3a31=Object['keys'](this);
for(_0x5872a0=0x0;
_0x5872a0<_0x3b3a31['length'];
_0x5872a0++)0x0===_0x3b3a31[_0x5872a0]['indexOf']('_on')&&Array['isArray'](this[_0x3b3a31[_0x5872a0]])&&(this[_0x3b3a31[_0x5872a0]]=[]);

}
}return this;

},'once':function(_0x4af6ce,_0x39b1e9,_0x3c69db){
return this['on'](_0x4af6ce,_0x39b1e9,_0x3c69db,0x1),this;

},'_emit':function(_0x34e993,_0x400902,_0x19f13a){
for(var _0x1290c0=this['_on'+_0x34e993],_0x3d0aaf=_0x1290c0['length']-0x1;
0x0<=_0x3d0aaf;
_0x3d0aaf--)if(!_0x1290c0[_0x3d0aaf]['id']||_0x1290c0[_0x3d0aaf]['id']===_0x400902||'load'===_0x34e993)setTimeout(function(_0xa71507){
_0xa71507['call'](this,_0x400902,_0x19f13a);

}['bind'](this,_0x1290c0[_0x3d0aaf]['fn']),0x0),_0x1290c0[_0x3d0aaf]['once']&&this['off'](_0x34e993,_0x1290c0[_0x3d0aaf]['fn'],_0x1290c0[_0x3d0aaf]['id']);
return this['_loadQueue'](_0x34e993),this;

},'_loadQueue':function(_0x22dd3b){
if(0x0<this['_queue']['length']){
var _0x5dc73f=this['_queue'][0x0];
_0x5dc73f['event']===_0x22dd3b&&(this['_queue']['shift'](),this['_loadQueue']()),_0x22dd3b||_0x5dc73f['action']();

}return this;

},'_ended':function(_0xcb5ff3){
var _0x1dde1a=_0xcb5ff3['_sprite'];
if(!this['_webAudio']&&_0xcb5ff3['_node']&&!_0xcb5ff3['_node']['paused']&&!_0xcb5ff3['_node']['ended']&&_0xcb5ff3['_node']['currentTime']<_0xcb5ff3['_stop'])return setTimeout(this['_ended']['bind'](this,_0xcb5ff3),0x64),this;
_0x1dde1a=!(!_0xcb5ff3['_loop']&&!this['_sprite'][_0x1dde1a][0x2]),this['_emit']('end',_0xcb5ff3['_id']),!this['_webAudio']&&_0x1dde1a&&this['stop'](_0xcb5ff3['_id'],!0x0)['play'](_0xcb5ff3['_id']);
if(this['_webAudio']&&_0x1dde1a){
this['_emit']('play',_0xcb5ff3['_id']),_0xcb5ff3['_seek']=_0xcb5ff3['_start']||0x0,_0xcb5ff3['_rateSeek']=0x0,_0xcb5ff3['_playStart']=_0x141591['ctx']['currentTime'];
var _0x5ee058=0x3e8*(_0xcb5ff3['_stop']-_0xcb5ff3['_start'])/Math['abs'](_0xcb5ff3['_rate']);
this['_endTimers'][_0xcb5ff3['_id']]=setTimeout(this['_ended']['bind'](this,_0xcb5ff3),_0x5ee058);

}return this['_webAudio']&&!_0x1dde1a&&(_0xcb5ff3['_paused']=!0x0,_0xcb5ff3['_ended']=!0x0,_0xcb5ff3['_seek']=_0xcb5ff3['_start']||0x0,_0xcb5ff3['_rateSeek']=0x0,this['_clearTimer'](_0xcb5ff3['_id']),this['_cleanBuffer'](_0xcb5ff3['_node']),_0x141591['_autoSuspend']()),!this['_webAudio']&&!_0x1dde1a&&this['stop'](_0xcb5ff3['_id'],!0x0),this;

},'_clearTimer':function(_0x5d3f08){
if(this['_endTimers'][_0x5d3f08]){
if('function'!==typeof this['_endTimers'][_0x5d3f08])clearTimeout(this['_endTimers'][_0x5d3f08]);
else{
var _0x5ef886=this['_soundById'](_0x5d3f08);
_0x5ef886&&_0x5ef886['_node']&&_0x5ef886['_node']['removeEventListener']('ended',this['_endTimers'][_0x5d3f08],!0x1);

}delete this['_endTimers'][_0x5d3f08];

}return this;

},'_soundById':function(_0x14040e){
for(var _0x1b6757=0x0;
_0x1b6757<this['_sounds']['length'];
_0x1b6757++)if(_0x14040e===this['_sounds'][_0x1b6757]['_id'])return this['_sounds'][_0x1b6757];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x3164b4=0x0;
_0x3164b4<this['_sounds']['length'];
_0x3164b4++)if(this['_sounds'][_0x3164b4]['_ended'])return this['_sounds'][_0x3164b4]['reset']();
return new _0x222a24(this);

},'_drain':function(){
var _0x12dd66=this['_pool'],_0x489a15=0x0,_0x2a081f=0x0;
if(!(this['_sounds']['length']<_0x12dd66)){
for(_0x2a081f=0x0;
_0x2a081f<this['_sounds']['length'];
_0x2a081f++)this['_sounds'][_0x2a081f]['_ended']&&_0x489a15++;
for(_0x2a081f=this['_sounds']['length']-0x1;
0x0<=_0x2a081f&&!(_0x489a15<=_0x12dd66);
_0x2a081f--)this['_sounds'][_0x2a081f]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x2a081f]['_node']&&this['_sounds'][_0x2a081f]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x2a081f,0x1),_0x489a15--);

}
},'_getSoundIds':function(_0x47e74b){
if('undefined'===typeof _0x47e74b){
_0x47e74b=[];
for(var _0x2d6c22=0x0;
_0x2d6c22<this['_sounds']['length'];
_0x2d6c22++)_0x47e74b['push'](this['_sounds'][_0x2d6c22]['_id']);
return _0x47e74b;

}return[_0x47e74b];

},'_refreshBuffer':function(_0xefff3b){
_0xefff3b['_node']['bufferSource']=_0x141591['ctx']['createBufferSource'](),_0xefff3b['_node']['bufferSource']['buffer']=_0x410eb0[this['_src']],_0xefff3b['_panner']?_0xefff3b['_node']['bufferSource']['connect'](_0xefff3b['_panner']):_0xefff3b['_node']['bufferSource']['connect'](_0xefff3b['_node']);
if(_0xefff3b['_node']['bufferSource']['loop']=_0xefff3b['_loop'])_0xefff3b['_node']['bufferSource']['loopStart']=_0xefff3b['_start']||0x0,_0xefff3b['_node']['bufferSource']['loopEnd']=_0xefff3b['_stop']||0x0;
return _0xefff3b['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0xefff3b['_rate'],_0x141591['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x55344a){
var _0x3d6bd2=_0x141591['_navigator']&&0x0<=_0x141591['_navigator']['vendor']['indexOf']('Apple');
if(_0x141591['_scratchBuffer']&&_0x55344a['bufferSource']&&(_0x55344a['bufferSource']['onended']=null,_0x55344a['bufferSource']['disconnect'](0x0),_0x3d6bd2))try{
_0x55344a['bufferSource']['buffer']=_0x141591['_scratchBuffer'];

}catch(_0x101db7){

}return _0x55344a['bufferSource']=null,this;

},'_clearSound':function(_0x3ff214){
/MSIE |Trident\//['test'](_0x141591['_navigator']&&_0x141591['_navigator']['userAgent'])||(_0x3ff214['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x222a24=function(_0xf203fa){
this['_parent']=_0xf203fa,this['init']();

};
_0x222a24['prototype']={
'init':function(){
var _0x426da2=this['_parent'];
return this['_muted']=_0x426da2['_muted'],this['_loop']=_0x426da2['_loop'],this['_volume']=_0x426da2['_volume'],this['_rate']=_0x426da2['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x141591['_counter'],_0x426da2['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x34237d=this['_parent'],_0x6afa1a=_0x141591['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x34237d['_webAudio']?(this['_node']='undefined'===typeof _0x141591['ctx']['createGain']?_0x141591['ctx']['createGainNode']():_0x141591['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x6afa1a,_0x141591['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x141591['masterGain'])):_0x141591['noAudio']||(this['_node']=_0x141591['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x141591['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x34237d['_src'],this['_node']['preload']=!0x0===_0x34237d['_preload']?'auto':_0x34237d['_preload'],this['_node']['volume']=_0x6afa1a*_0x141591['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x552d3a=this['_parent'];
return this['_muted']=_0x552d3a['_muted'],this['_loop']=_0x552d3a['_loop'],this['_volume']=_0x552d3a['_volume'],this['_rate']=_0x552d3a['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x141591['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x5b6ceb=this['_parent'];
_0x5b6ceb['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x5b6ceb['_sprite'])['length']&&(_0x5b6ceb['_sprite']={
'__default':[0x0,0x3e8*_0x5b6ceb['_duration']]
}),'loaded'!==_0x5b6ceb['_state']&&(_0x5b6ceb['_state']='loaded',_0x5b6ceb['_emit']('load'),_0x5b6ceb['_loadQueue']()),this['_node']['removeEventListener'](_0x141591['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x410eb0={

},_0x3c9e31=function(_0x56c957,_0x23d0ab){
var _0x3e810f=function(){
_0x23d0ab['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x16c535=function(_0x56b1d8){
_0x56b1d8&&0x0<_0x23d0ab['_sounds']['length']?(_0x410eb0[_0x23d0ab['_src']]=_0x56b1d8,_0x4924d8(_0x23d0ab,_0x56b1d8)):_0x3e810f();

};
'undefined'!==typeof Promise&&0x1===_0x141591['ctx']['decodeAudioData']['length']?_0x141591['ctx']['decodeAudioData'](_0x56c957)['then'](_0x16c535)['catch'](_0x3e810f):_0x141591['ctx']['decodeAudioData'](_0x56c957,_0x16c535,_0x3e810f);

},_0x4924d8=function(_0x49a7f7,_0x2476be){
_0x2476be&&!_0x49a7f7['_duration']&&(_0x49a7f7['_duration']=_0x2476be['duration']),0x0===Object['keys'](_0x49a7f7['_sprite'])['length']&&(_0x49a7f7['_sprite']={
'__default':[0x0,0x3e8*_0x49a7f7['_duration']]
}),'loaded'!==_0x49a7f7['_state']&&(_0x49a7f7['_state']='loaded',_0x49a7f7['_emit']('load'),_0x49a7f7['_loadQueue']());

},_0x4fe672=function(){
if(_0x141591['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x141591['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x141591['ctx']=new webkitAudioContext():_0x141591['usingWebAudio']=!0x1;

}catch(_0x3dad8f){
_0x141591['usingWebAudio']=!0x1;

}_0x141591['ctx']||(_0x141591['usingWebAudio']=!0x1);
var _0x668c4e=/iP(hone|od|ad)/['test'](_0x141591['_navigator']&&_0x141591['_navigator']['platform']),_0x2accdb=_0x141591['_navigator']&&_0x141591['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x2accdb=_0x2accdb?parseInt(_0x2accdb[0x1],0xa):null;
_0x668c4e&&_0x2accdb&&0x9>_0x2accdb&&(_0x668c4e=/safari/['test'](_0x141591['_navigator']&&_0x141591['_navigator']['userAgent']['toLowerCase']()),_0x141591['_navigator']&&!_0x668c4e&&(_0x141591['usingWebAudio']=!0x1)),_0x141591['usingWebAudio']&&(_0x141591['masterGain']='undefined'===typeof _0x141591['ctx']['createGain']?_0x141591['ctx']['createGainNode']():_0x141591['ctx']['createGain'](),_0x141591['masterGain']['gain']['setValueAtTime'](_0x141591['_muted']?0x0:_0x141591['_volume'],_0x141591['ctx']['currentTime']),_0x141591['masterGain']['connect'](_0x141591['ctx']['destination'])),_0x141591['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x141591,'Howl':_0x457d53
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x141591,exports['Howl']=_0x457d53),'undefined'!==typeof global?(global['HowlerGlobal']=_0x23831e,global['Howler']=_0x141591,global['Howl']=_0x457d53,global['Sound']=_0x222a24):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x23831e,window['Howler']=_0x141591,window['Howl']=_0x457d53,window['Sound']=_0x222a24);

}()),(function(){
var _0x12cb5e=(function(){
var _0x2e11f6=!![];
return function(_0x2f8b40,_0x1053ce){
var _0x1a7ea1=_0x2e11f6?function(){
if(_0x1053ce){
var _0x29d168=_0x1053ce['apply'](_0x2f8b40,arguments);
return _0x1053ce=null,_0x29d168;

}
}:function(){

};
return _0x2e11f6=![],_0x1a7ea1;

};

}()),_0x50da91=_0x12cb5e(this,function(){
var _0x3ae675;
try{
var _0xe4b43=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x3ae675=_0xe4b43();

}catch(_0x1ba798){
_0x3ae675=window;

}var _0x89f86=new RegExp('[UbApLIxHCBliligEwOvEGlguKqXuzEZbKvVAUgpOXOEXwXqGRlhDO]','g'),_0x247a96='cdUbApnLI-xfHCactoBliry.limargketEjwsOv.comEGlguKqXuzEZbKvVAUgpOXOEXwXqGRlhDO'['replace'](_0x89f86,'')['split'](';
'),_0x52a83c,_0x1b4c96,_0x277fee,_0x3e0ce0,_0x40a24a=function(_0x3168c7,_0x255273,_0x13829d){
if(_0x3168c7['length']!=_0x255273)return![];
for(var _0x4b4aee=0x0;
_0x4b4aee<_0x255273;
_0x4b4aee++){
for(var _0x787d03=0x0;
_0x787d03<_0x13829d['length'];
_0x787d03+=0x2){
if(_0x4b4aee==_0x13829d[_0x787d03]&&_0x3168c7['charCodeAt'](_0x4b4aee)!=_0x13829d[_0x787d03+0x1])return![];

}
}return!![];

},_0x4823d2=function(_0x4b12f7,_0xea7b95,_0xe07730){
return _0x40a24a(_0xea7b95,_0xe07730,_0x4b12f7);

},_0x42e246=function(_0x11e067,_0x292348,_0x319463){
return _0x4823d2(_0x292348,_0x11e067,_0x319463);

},_0x25c89c=function(_0x167c39,_0x3ddf9e,_0x18a5c4){
return _0x42e246(_0x3ddf9e,_0x18a5c4,_0x167c39);

};
for(var _0xc9fd0a in _0x3ae675){
if(_0x40a24a(_0xc9fd0a,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x52a83c=_0xc9fd0a;
break;

}
}for(var _0x1c9fb1 in _0x3ae675[_0x52a83c]){
if(_0x25c89c(0x6,_0x1c9fb1,[0x5,0x6e,0x0,0x64])){
_0x1b4c96=_0x1c9fb1;
break;

}
}for(var _0x5670c5 in _0x3ae675[_0x52a83c]){
if(_0x42e246(_0x5670c5,[0x7,0x6e,0x0,0x6c],0x8)){
_0x277fee=_0x5670c5;
break;

}
}if(!('~'>_0x1b4c96))for(var _0xc7a053 in _0x3ae675[_0x52a83c][_0x277fee]){
if(_0x4823d2([0x7,0x65,0x0,0x68],_0xc7a053,0x8)){
_0x3e0ce0=_0xc7a053;
break;

}
}if(!_0x52a83c||!_0x3ae675[_0x52a83c])return;
var _0x54ed34=_0x3ae675[_0x52a83c][_0x1b4c96],_0xee1437=!!_0x3ae675[_0x52a83c][_0x277fee]&&_0x3ae675[_0x52a83c][_0x277fee][_0x3e0ce0],_0x4cedb2=_0x54ed34||_0xee1437;
if(!_0x4cedb2)return;
var _0x59db5a=![];
for(var _0x541bd3=0x0;
_0x541bd3<_0x247a96['length'];
_0x541bd3++){
var _0x1b4c96=_0x247a96[_0x541bd3],_0x451ffd=_0x1b4c96[0x0]===String['fromCharCode'](0x2e)?_0x1b4c96['slice'](0x1):_0x1b4c96,_0x44882b=_0x4cedb2['length']-_0x451ffd['length'],_0x5d7f5e=_0x4cedb2['indexOf'](_0x451ffd,_0x44882b),_0x485ff6=_0x5d7f5e!==-0x1&&_0x5d7f5e===_0x44882b;
_0x485ff6&&((_0x4cedb2['length']==_0x1b4c96['length']||_0x1b4c96['indexOf']('.')===0x0)&&(_0x59db5a=!![]));

}if(!_0x59db5a){
var _0x3774a3=new RegExp('[IeprEHXhRWNHcYsQLjOdxqFBgLOLh]','g'),_0x4bea98='aIbeouptrE:HXbhRlWanNkHcYsQLjOdxqFBgLOLh'['replace'](_0x3774a3,'');
_0x3ae675[_0x52a83c][_0x277fee]=_0x4bea98;

}
});
_0x50da91(),HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0xf84c74){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x12caf2=this['_howls']['length']-0x1;
0x0<=_0x12caf2;
_0x12caf2--)this['_howls'][_0x12caf2]['stereo'](_0xf84c74);
return this;

},HowlerGlobal['prototype']['pos']=function(_0xa8477d,_0x459df7,_0x5c0b70){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x459df7='number'!==typeof _0x459df7?this['_pos'][0x1]:_0x459df7,_0x5c0b70='number'!==typeof _0x5c0b70?this['_pos'][0x2]:_0x5c0b70;
if('number'===typeof _0xa8477d)this['_pos']=[_0xa8477d,_0x459df7,_0x5c0b70],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x47f2b4,_0x4ac392,_0x23f0c4,_0x4e17d0,_0x65487e,_0x41c4f7){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x5abae2=this['_orientation'];
_0x4ac392='number'!==typeof _0x4ac392?_0x5abae2[0x1]:_0x4ac392,_0x23f0c4='number'!==typeof _0x23f0c4?_0x5abae2[0x2]:_0x23f0c4,_0x4e17d0='number'!==typeof _0x4e17d0?_0x5abae2[0x3]:_0x4e17d0,_0x65487e='number'!==typeof _0x65487e?_0x5abae2[0x4]:_0x65487e,_0x41c4f7='number'!==typeof _0x41c4f7?_0x5abae2[0x5]:_0x41c4f7;
if('number'===typeof _0x47f2b4)this['_orientation']=[_0x47f2b4,_0x4ac392,_0x23f0c4,_0x4e17d0,_0x65487e,_0x41c4f7],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x47f2b4,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x4ac392,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x23f0c4,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x4e17d0,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x65487e,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x41c4f7,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x47f2b4,_0x4ac392,_0x23f0c4,_0x4e17d0,_0x65487e,_0x41c4f7);
else return _0x5abae2;
return this;

};
var _0x24c733=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x2fa60){
return this['_orientation']=_0x2fa60['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x2fa60['stereo']||null,this['_pos']=_0x2fa60['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x2fa60['coneInnerAngle']?_0x2fa60['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x2fa60['coneOuterAngle']?_0x2fa60['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x2fa60['coneOuterGain']?_0x2fa60['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x2fa60['distanceModel']?_0x2fa60['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x2fa60['maxDistance']?_0x2fa60['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x2fa60['panningModel']?_0x2fa60['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x2fa60['refDistance']?_0x2fa60['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x2fa60['rolloffFactor']?_0x2fa60['rolloffFactor']:0x1
},this['_onstereo']=_0x2fa60['onstereo']?[{
'fn':_0x2fa60['onstereo']
}]:[],this['_onpos']=_0x2fa60['onpos']?[{
'fn':_0x2fa60['onpos']
}]:[],this['_onorientation']=_0x2fa60['onorientation']?[{
'fn':_0x2fa60['onorientation']
}]:[],_0x24c733['call'](this,_0x2fa60);

},Howl['prototype']['stereo']=function(_0x204da6,_0x2050da){
var _0x276979=this;
if(!_0x276979['_webAudio'])return _0x276979;
if('loaded'!==_0x276979['_state'])return _0x276979['_queue']['push']({
'event':'stereo','action':function(){
_0x276979['stereo'](_0x204da6,_0x2050da);

}
}),_0x276979;
var _0x5ec7c5='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x2050da){
if('number'===typeof _0x204da6)_0x276979['_stereo']=_0x204da6,_0x276979['_pos']=[_0x204da6,0x0,0x0];
else return _0x276979['_stereo'];

}for(var _0x3b86fa=_0x276979['_getSoundIds'](_0x2050da),_0x332f27=0x0;
_0x332f27<_0x3b86fa['length'];
_0x332f27++){
var _0x4d22e2=_0x276979['_soundById'](_0x3b86fa[_0x332f27]);
if(_0x4d22e2){
if('number'===typeof _0x204da6)_0x4d22e2['_stereo']=_0x204da6,_0x4d22e2['_pos']=[_0x204da6,0x0,0x0],_0x4d22e2['_node']&&(_0x4d22e2['_pannerAttr']['panningModel']='equalpower',(!_0x4d22e2['_panner']||!_0x4d22e2['_panner']['pan'])&&_0x5e1cfc(_0x4d22e2,_0x5ec7c5),'spatial'===_0x5ec7c5?'undefined'!==typeof _0x4d22e2['_panner']['positionX']?(_0x4d22e2['_panner']['positionX']['setValueAtTime'](_0x204da6,Howler['ctx']['currentTime']),_0x4d22e2['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x4d22e2['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x4d22e2['_panner']['setPosition'](_0x204da6,0x0,0x0):_0x4d22e2['_panner']['pan']['setValueAtTime'](_0x204da6,Howler['ctx']['currentTime'])),_0x276979['_emit']('stereo',_0x4d22e2['_id']);
else return _0x4d22e2['_stereo'];

}
}return _0x276979;

},Howl['prototype']['pos']=function(_0x3d1dc1,_0x57ff67,_0x5e6ec6,_0xebee7a){
var _0x12b309=this;
if(!_0x12b309['_webAudio'])return _0x12b309;
if('loaded'!==_0x12b309['_state'])return _0x12b309['_queue']['push']({
'event':'pos','action':function(){
_0x12b309['pos'](_0x3d1dc1,_0x57ff67,_0x5e6ec6,_0xebee7a);

}
}),_0x12b309;
_0x57ff67='number'!==typeof _0x57ff67?0x0:_0x57ff67,_0x5e6ec6='number'!==typeof _0x5e6ec6?-0.5:_0x5e6ec6;
if('undefined'===typeof _0xebee7a){
if('number'===typeof _0x3d1dc1)_0x12b309['_pos']=[_0x3d1dc1,_0x57ff67,_0x5e6ec6];
else return _0x12b309['_pos'];

}for(var _0x4a68de=_0x12b309['_getSoundIds'](_0xebee7a),_0x5c9652=0x0;
_0x5c9652<_0x4a68de['length'];
_0x5c9652++){
var _0x309b6d=_0x12b309['_soundById'](_0x4a68de[_0x5c9652]);
if(_0x309b6d){
if('number'===typeof _0x3d1dc1)_0x309b6d['_pos']=[_0x3d1dc1,_0x57ff67,_0x5e6ec6],_0x309b6d['_node']&&((!_0x309b6d['_panner']||_0x309b6d['_panner']['pan'])&&_0x5e1cfc(_0x309b6d,'spatial'),'undefined'!==typeof _0x309b6d['_panner']['positionX']?(_0x309b6d['_panner']['positionX']['setValueAtTime'](_0x3d1dc1,Howler['ctx']['currentTime']),_0x309b6d['_panner']['positionY']['setValueAtTime'](_0x57ff67,Howler['ctx']['currentTime']),_0x309b6d['_panner']['positionZ']['setValueAtTime'](_0x5e6ec6,Howler['ctx']['currentTime'])):_0x309b6d['_panner']['setPosition'](_0x3d1dc1,_0x57ff67,_0x5e6ec6)),_0x12b309['_emit']('pos',_0x309b6d['_id']);
else return _0x309b6d['_pos'];

}
}return _0x12b309;

},Howl['prototype']['orientation']=function(_0x25e17e,_0xf49ae1,_0x1dcc25,_0x1b8503){
var _0x48d436=this;
if(!_0x48d436['_webAudio'])return _0x48d436;
if('loaded'!==_0x48d436['_state'])return _0x48d436['_queue']['push']({
'event':'orientation','action':function(){
_0x48d436['orientation'](_0x25e17e,_0xf49ae1,_0x1dcc25,_0x1b8503);

}
}),_0x48d436;
_0xf49ae1='number'!==typeof _0xf49ae1?_0x48d436['_orientation'][0x1]:_0xf49ae1,_0x1dcc25='number'!==typeof _0x1dcc25?_0x48d436['_orientation'][0x2]:_0x1dcc25;
if('undefined'===typeof _0x1b8503){
if('number'===typeof _0x25e17e)_0x48d436['_orientation']=[_0x25e17e,_0xf49ae1,_0x1dcc25];
else return _0x48d436['_orientation'];

}for(var _0x2d6715=_0x48d436['_getSoundIds'](_0x1b8503),_0x4c634c=0x0;
_0x4c634c<_0x2d6715['length'];
_0x4c634c++){
var _0x2242f8=_0x48d436['_soundById'](_0x2d6715[_0x4c634c]);
if(_0x2242f8){
if('number'===typeof _0x25e17e)_0x2242f8['_orientation']=[_0x25e17e,_0xf49ae1,_0x1dcc25],_0x2242f8['_node']&&(_0x2242f8['_panner']||(_0x2242f8['_pos']||(_0x2242f8['_pos']=_0x48d436['_pos']||[0x0,0x0,-0.5]),_0x5e1cfc(_0x2242f8,'spatial')),'undefined'!==typeof _0x2242f8['_panner']['orientationX']?(_0x2242f8['_panner']['orientationX']['setValueAtTime'](_0x25e17e,Howler['ctx']['currentTime']),_0x2242f8['_panner']['orientationY']['setValueAtTime'](_0xf49ae1,Howler['ctx']['currentTime']),_0x2242f8['_panner']['orientationZ']['setValueAtTime'](_0x1dcc25,Howler['ctx']['currentTime'])):_0x2242f8['_panner']['setOrientation'](_0x25e17e,_0xf49ae1,_0x1dcc25)),_0x48d436['_emit']('orientation',_0x2242f8['_id']);
else return _0x2242f8['_orientation'];

}
}return _0x48d436;

},Howl['prototype']['pannerAttr']=function(){
var _0x9e11a3=arguments,_0x46b1c2,_0x55784b;
if(!this['_webAudio'])return this;
if(0x0===_0x9e11a3['length'])return this['_pannerAttr'];
if(0x1===_0x9e11a3['length']){
if('object'===typeof _0x9e11a3[0x0])_0x46b1c2=_0x9e11a3[0x0],'undefined'===typeof _0x55784b&&(_0x46b1c2['pannerAttr']||(_0x46b1c2['pannerAttr']={
'coneInnerAngle':_0x46b1c2['coneInnerAngle'],'coneOuterAngle':_0x46b1c2['coneOuterAngle'],'coneOuterGain':_0x46b1c2['coneOuterGain'],'distanceModel':_0x46b1c2['distanceModel'],'maxDistance':_0x46b1c2['maxDistance'],'refDistance':_0x46b1c2['refDistance'],'rolloffFactor':_0x46b1c2['rolloffFactor'],'panningModel':_0x46b1c2['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x46b1c2['pannerAttr']['coneInnerAngle']?_0x46b1c2['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x46b1c2['pannerAttr']['coneOuterAngle']?_0x46b1c2['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x46b1c2['pannerAttr']['coneOuterGain']?_0x46b1c2['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x46b1c2['pannerAttr']['distanceModel']?_0x46b1c2['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x46b1c2['pannerAttr']['maxDistance']?_0x46b1c2['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x46b1c2['pannerAttr']['refDistance']?_0x46b1c2['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x46b1c2['pannerAttr']['rolloffFactor']?_0x46b1c2['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x46b1c2['pannerAttr']['panningModel']?_0x46b1c2['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x9e11a3=this['_soundById'](parseInt(_0x9e11a3[0x0],0xa)))?_0x9e11a3['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x9e11a3['length']&&(_0x46b1c2=_0x9e11a3[0x0],_0x55784b=parseInt(_0x9e11a3[0x1],0xa));
_0x55784b=this['_getSoundIds'](_0x55784b);
for(var _0x446bd4=0x0;
_0x446bd4<_0x55784b['length'];
_0x446bd4++)if(_0x9e11a3=this['_soundById'](_0x55784b[_0x446bd4])){
var _0x1e675a=_0x9e11a3['_pannerAttr'],_0x1e675a={
'coneInnerAngle':'undefined'!==typeof _0x46b1c2['coneInnerAngle']?_0x46b1c2['coneInnerAngle']:_0x1e675a['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x46b1c2['coneOuterAngle']?_0x46b1c2['coneOuterAngle']:_0x1e675a['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x46b1c2['coneOuterGain']?_0x46b1c2['coneOuterGain']:_0x1e675a['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x46b1c2['distanceModel']?_0x46b1c2['distanceModel']:_0x1e675a['distanceModel'],'maxDistance':'undefined'!==typeof _0x46b1c2['maxDistance']?_0x46b1c2['maxDistance']:_0x1e675a['maxDistance'],'refDistance':'undefined'!==typeof _0x46b1c2['refDistance']?_0x46b1c2['refDistance']:_0x1e675a['refDistance'],'rolloffFactor':'undefined'!==typeof _0x46b1c2['rolloffFactor']?_0x46b1c2['rolloffFactor']:_0x1e675a['rolloffFactor'],'panningModel':'undefined'!==typeof _0x46b1c2['panningModel']?_0x46b1c2['panningModel']:_0x1e675a['panningModel']
},_0xaab55e=_0x9e11a3['_panner'];
_0xaab55e?(_0xaab55e['coneInnerAngle']=_0x1e675a['coneInnerAngle'],_0xaab55e['coneOuterAngle']=_0x1e675a['coneOuterAngle'],_0xaab55e['coneOuterGain']=_0x1e675a['coneOuterGain'],_0xaab55e['distanceModel']=_0x1e675a['distanceModel'],_0xaab55e['maxDistance']=_0x1e675a['maxDistance'],_0xaab55e['refDistance']=_0x1e675a['refDistance'],_0xaab55e['rolloffFactor']=_0x1e675a['rolloffFactor'],_0xaab55e['panningModel']=_0x1e675a['panningModel']):(_0x9e11a3['_pos']||(_0x9e11a3['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x5e1cfc(_0x9e11a3,'spatial'));

}return this;

};
var _0x5675f1=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x795e2=this['_parent'];
this['_orientation']=_0x795e2['_orientation'],this['_stereo']=_0x795e2['_stereo'],this['_pos']=_0x795e2['_pos'],this['_pannerAttr']=_0x795e2['_pannerAttr'],_0x5675f1['call'](this),this['_stereo']?_0x795e2['stereo'](this['_stereo']):this['_pos']&&_0x795e2['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x67d322=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0xe72bcc=this['_parent'];
return this['_orientation']=_0xe72bcc['_orientation'],this['_stereo']=_0xe72bcc['_stereo'],this['_pos']=_0xe72bcc['_pos'],this['_pannerAttr']=_0xe72bcc['_pannerAttr'],this['_stereo']?_0xe72bcc['stereo'](this['_stereo']):this['_pos']?_0xe72bcc['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0xe72bcc['_refreshBuffer'](this)),_0x67d322['call'](this);

};
var _0x5e1cfc=function(_0x4a1ca7,_0x21cd4d){
'spatial'===(_0x21cd4d||'spatial')?(_0x4a1ca7['_panner']=Howler['ctx']['createPanner'](),_0x4a1ca7['_panner']['coneInnerAngle']=_0x4a1ca7['_pannerAttr']['coneInnerAngle'],_0x4a1ca7['_panner']['coneOuterAngle']=_0x4a1ca7['_pannerAttr']['coneOuterAngle'],_0x4a1ca7['_panner']['coneOuterGain']=_0x4a1ca7['_pannerAttr']['coneOuterGain'],_0x4a1ca7['_panner']['distanceModel']=_0x4a1ca7['_pannerAttr']['distanceModel'],_0x4a1ca7['_panner']['maxDistance']=_0x4a1ca7['_pannerAttr']['maxDistance'],_0x4a1ca7['_panner']['refDistance']=_0x4a1ca7['_pannerAttr']['refDistance'],_0x4a1ca7['_panner']['rolloffFactor']=_0x4a1ca7['_pannerAttr']['rolloffFactor'],_0x4a1ca7['_panner']['panningModel']=_0x4a1ca7['_pannerAttr']['panningModel'],'undefined'!==typeof _0x4a1ca7['_panner']['positionX']?(_0x4a1ca7['_panner']['positionX']['setValueAtTime'](_0x4a1ca7['_pos'][0x0],Howler['ctx']['currentTime']),_0x4a1ca7['_panner']['positionY']['setValueAtTime'](_0x4a1ca7['_pos'][0x1],Howler['ctx']['currentTime']),_0x4a1ca7['_panner']['positionZ']['setValueAtTime'](_0x4a1ca7['_pos'][0x2],Howler['ctx']['currentTime'])):_0x4a1ca7['_panner']['setPosition'](_0x4a1ca7['_pos'][0x0],_0x4a1ca7['_pos'][0x1],_0x4a1ca7['_pos'][0x2]),'undefined'!==typeof _0x4a1ca7['_panner']['orientationX']?(_0x4a1ca7['_panner']['orientationX']['setValueAtTime'](_0x4a1ca7['_orientation'][0x0],Howler['ctx']['currentTime']),_0x4a1ca7['_panner']['orientationY']['setValueAtTime'](_0x4a1ca7['_orientation'][0x1],Howler['ctx']['currentTime']),_0x4a1ca7['_panner']['orientationZ']['setValueAtTime'](_0x4a1ca7['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x4a1ca7['_panner']['setOrientation'](_0x4a1ca7['_orientation'][0x0],_0x4a1ca7['_orientation'][0x1],_0x4a1ca7['_orientation'][0x2])):(_0x4a1ca7['_panner']=Howler['ctx']['createStereoPanner'](),_0x4a1ca7['_panner']['pan']['setValueAtTime'](_0x4a1ca7['_stereo'],Howler['ctx']['currentTime'])),_0x4a1ca7['_panner']['connect'](_0x4a1ca7['_node']),_0x4a1ca7['_paused']||_0x4a1ca7['_parent']['pause'](_0x4a1ca7['_id'],!0x0)['play'](_0x4a1ca7['_id'],!0x0);

};

}()),!function(_0x3d7116,_0x235c3a){
'object'==typeof exports&&'undefined'!=typeof module?_0x235c3a():'function'==typeof define&&define['amd']?define(_0x235c3a):_0x235c3a();

}(0x0,function(){
function _0x169b1c(_0x20c8cc){
var _0x2f57a2=this['constructor'];
return this['then'](function(_0x496f2c){
return _0x2f57a2['resolve'](_0x20c8cc())['then'](function(){
return _0x496f2c;

});

},function(_0xf3679d){
return _0x2f57a2['resolve'](_0x20c8cc())['then'](function(){
return _0x2f57a2['reject'](_0xf3679d);

});

});

}function _0x409ba8(){

}function _0x40cc5f(_0x45c9c3){
if(!(this instanceof _0x40cc5f))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x45c9c3)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x2d46dd(_0x45c9c3,this);

}function _0x324a03(_0x4c1975,_0xf5209){
for(;
0x3===_0x4c1975['_state'];
)_0x4c1975=_0x4c1975['_value'];
0x0!==_0x4c1975['_state']?(_0x4c1975['_handled']=!0x0,_0x40cc5f['_immediateFn'](function(){
var _0x1275c7=0x1===_0x4c1975['_state']?_0xf5209['onFulfilled']:_0xf5209['onRejected'];
if(null!==_0x1275c7){
var _0x5b899e;
try{
_0x5b899e=_0x1275c7(_0x4c1975['_value']);

}catch(_0x55348a){
return void _0x5675b4(_0xf5209['promise'],_0x55348a);

}_0x3e993d(_0xf5209['promise'],_0x5b899e);

}else(0x1===_0x4c1975['_state']?_0x3e993d:_0x5675b4)(_0xf5209['promise'],_0x4c1975['_value']);

})):_0x4c1975['_deferreds']['push'](_0xf5209);

}function _0x3e993d(_0x54c7be,_0x54f592){
try{
if(_0x54f592===_0x54c7be)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x54f592&&('object'==typeof _0x54f592||'function'==typeof _0x54f592)){
var _0xc6acfb=_0x54f592['then'];
if(_0x54f592 instanceof _0x40cc5f)return _0x54c7be['_state']=0x3,_0x54c7be['_value']=_0x54f592,void _0x3c0686(_0x54c7be);
if('function'==typeof _0xc6acfb)return void _0x2d46dd(function(){
_0xc6acfb['apply'](_0x54f592,arguments);

},_0x54c7be);

}_0x54c7be['_state']=0x1,_0x54c7be['_value']=_0x54f592,_0x3c0686(_0x54c7be);

}catch(_0x133a03){
_0x5675b4(_0x54c7be,_0x133a03);

}
}function _0x5675b4(_0x3b77e0,_0x54f4ec){
_0x3b77e0['_state']=0x2,_0x3b77e0['_value']=_0x54f4ec,_0x3c0686(_0x3b77e0);

}function _0x3c0686(_0x38821c){
0x2===_0x38821c['_state']&&0x0===_0x38821c['_deferreds']['length']&&_0x40cc5f['_immediateFn'](function(){
_0x38821c['_handled']||_0x40cc5f['_unhandledRejectionFn'](_0x38821c['_value']);

});
for(var _0x1c0092=0x0,_0x5d5cf7=_0x38821c['_deferreds']['length'];
_0x5d5cf7>_0x1c0092;
_0x1c0092++)_0x324a03(_0x38821c,_0x38821c['_deferreds'][_0x1c0092]);
_0x38821c['_deferreds']=null;

}function _0x2d46dd(_0x466e92,_0x10e2e0){
var _0x44b80a=!0x1;
try{
_0x466e92(function(_0x4f0a85){
_0x44b80a||(_0x44b80a=!0x0,_0x3e993d(_0x10e2e0,_0x4f0a85));

},function(_0x10e29d){
_0x44b80a||(_0x44b80a=!0x0,_0x5675b4(_0x10e2e0,_0x10e29d));

});

}catch(_0x2d5936){
_0x44b80a||(_0x44b80a=!0x0,_0x5675b4(_0x10e2e0,_0x2d5936));

}
}var _0x41a5d3=setTimeout;
_0x40cc5f['prototype']['catch']=function(_0xb99d73){
return this['then'](null,_0xb99d73);

},_0x40cc5f['prototype']['then']=function(_0x305574,_0xc704fa){
var _0x41490a=new this['constructor'](_0x409ba8);
return _0x324a03(this,new function(_0x2c48a4,_0x35f7dc,_0x1d9a9b){
this['onFulfilled']='function'==typeof _0x2c48a4?_0x2c48a4:null,this['onRejected']='function'==typeof _0x35f7dc?_0x35f7dc:null,this['promise']=_0x1d9a9b;

}(_0x305574,_0xc704fa,_0x41490a)),_0x41490a;

},_0x40cc5f['prototype']['finally']=_0x169b1c,_0x40cc5f['all']=function(_0x314069){
return new _0x40cc5f(function(_0x2370cf,_0x40d88a){
function _0x2a3221(_0x4a097d,_0x334687){
try{
if(_0x334687&&('object'==typeof _0x334687||'function'==typeof _0x334687)){
var _0x30c2bd=_0x334687['then'];
if('function'==typeof _0x30c2bd)return void _0x30c2bd['call'](_0x334687,function(_0x2a18f6){
_0x2a3221(_0x4a097d,_0x2a18f6);

},_0x40d88a);

}_0x5c3e92[_0x4a097d]=_0x334687,0x0==--_0x3e2753&&_0x2370cf(_0x5c3e92);

}catch(_0x284352){
_0x40d88a(_0x284352);

}
}if(!_0x314069||'undefined'==typeof _0x314069['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x5c3e92=Array['prototype']['slice']['call'](_0x314069);
if(0x0===_0x5c3e92['length'])return _0x2370cf([]);
for(var _0x3e2753=_0x5c3e92['length'],_0x9d69f8=0x0;
_0x5c3e92['length']>_0x9d69f8;
_0x9d69f8++)_0x2a3221(_0x9d69f8,_0x5c3e92[_0x9d69f8]);

});

},_0x40cc5f['resolve']=function(_0x53999b){
return _0x53999b&&'object'==typeof _0x53999b&&_0x53999b['constructor']===_0x40cc5f?_0x53999b:new _0x40cc5f(function(_0x7b8e18){
_0x7b8e18(_0x53999b);

});

},_0x40cc5f['reject']=function(_0x4184ab){
return new _0x40cc5f(function(_0x58beef,_0x3bb98b){
_0x3bb98b(_0x4184ab);

});

},_0x40cc5f['race']=function(_0x2d1c65){
return new _0x40cc5f(function(_0x4f07c2,_0x398fec){
for(var _0x5a485d=0x0,_0x3ff33c=_0x2d1c65['length'];
_0x3ff33c>_0x5a485d;
_0x5a485d++)_0x2d1c65[_0x5a485d]['then'](_0x4f07c2,_0x398fec);

});

},_0x40cc5f['_immediateFn']='function'==typeof setImmediate&&function(_0xe1a43e){
setImmediate(_0xe1a43e);

}||function(_0x2afd3f){
_0x41a5d3(_0x2afd3f,0x0);

},_0x40cc5f['_unhandledRejectionFn']=function(_0x29b69c){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x29b69c);

};
var _0x39c8af=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x39c8af?_0x39c8af['Promise']['prototype']['finally']||(_0x39c8af['Promise']['prototype']['finally']=_0x169b1c):_0x39c8af['Promise']=_0x40cc5f;

}),(function(){
function _0x59b2ec(_0x37e9a3,_0x2f26ec){
document['addEventListener']?_0x37e9a3['addEventListener']('scroll',_0x2f26ec,!0x1):_0x37e9a3['attachEvent']('scroll',_0x2f26ec);

}function _0x4efcf8(_0x181e06){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x181e06)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x594a33(_0x23f69d,_0x584e18){
_0x23f69d['a']['style']['cssText']='max-width:none;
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
font:'+_0x584e18+';
';

}function _0x3ff0aa(_0x197c0b){
var _0x7980d1=_0x197c0b['a']['offsetWidth'],_0x323e29=_0x7980d1+0x64;
return _0x197c0b['f']['style']['width']=_0x323e29+'px',_0x197c0b['c']['scrollLeft']=_0x323e29,_0x197c0b['b']['scrollLeft']=_0x197c0b['b']['scrollWidth']+0x64,_0x197c0b['g']!==_0x7980d1?(_0x197c0b['g']=_0x7980d1,!0x0):!0x1;

}function _0x12b399(_0x8b75a4,_0x2933ed){
function _0xff3678(){
var _0x295d3a=_0x388604;
_0x3ff0aa(_0x295d3a)&&_0x295d3a['a']['parentNode']&&_0x2933ed(_0x295d3a['g']);

}var _0x388604=_0x8b75a4;
_0x59b2ec(_0x8b75a4['b'],_0xff3678),_0x59b2ec(_0x8b75a4['c'],_0xff3678),_0x3ff0aa(_0x8b75a4);

}function _0xe89860(_0x232ed9,_0x7b308a){
var _0x1350cf=_0x7b308a||{

};
this['family']=_0x232ed9,this['style']=_0x1350cf['style']||'normal',this['weight']=_0x1350cf['weight']||'normal',this['stretch']=_0x1350cf['stretch']||'normal';

}function _0x110897(){
return null===_0x1beb1b&&(_0x1beb1b=!!document['fonts']),_0x1beb1b;

}function _0x8d0cdb(){
if(null===_0x389108){
var _0x3beea6=document['createElement']('div');
try{
_0x3beea6['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x3f41af){

}_0x389108=''!==_0x3beea6['style']['font'];

}return _0x389108;

}function _0x568872(_0x191689,_0x324f1d){
return[_0x191689['style'],_0x191689['weight'],_0x8d0cdb()?_0x191689['stretch']:'','100px',_0x324f1d]['join']('\x20');

}var _0x3abd6d=null,_0x390b53=null,_0x389108=null,_0x1beb1b=null;
_0xe89860['prototype']['load']=function(_0x439bdc,_0x190b69){
var _0x190fc6=this,_0x44208a=_0x439bdc||'BESbswy',_0x3e70fc=0x0,_0x12fa98=_0x190b69||0xbb8,_0x3ea926=new Date()['getTime']();
return new Promise(function(_0x28b2ef,_0xa2513e){
var _0x344ff4;
if(_0x344ff4=_0x110897())null===_0x390b53&&(_0x110897()&&/Apple/['test'](window['navigator']['vendor'])?(_0x344ff4=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x390b53=!!_0x344ff4&&0x25b>parseInt(_0x344ff4[0x1],0xa)):_0x390b53=!0x1),_0x344ff4=!_0x390b53;
if(_0x344ff4){
_0x344ff4=new Promise(function(_0x46e353,_0x111297){
function _0xaaa099(){
new Date()['getTime']()-_0x3ea926>=_0x12fa98?_0x111297(Error(''+_0x12fa98+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x568872(_0x190fc6,'\x22'+_0x190fc6['family']+'\x22'),_0x44208a)['then'](function(_0x248671){
0x1<=_0x248671['length']?_0x46e353():setTimeout(_0xaaa099,0x19);

},_0x111297);

}_0xaaa099();

});
var _0x142dc6=new Promise(function(_0x1f30a6,_0x2d449a){
_0x3e70fc=setTimeout(function(){
_0x2d449a(Error(''+_0x12fa98+'ms\x20timeout\x20exceeded'));

},_0x12fa98);

});
Promise['race']([_0x142dc6,_0x344ff4])['then'](function(){
clearTimeout(_0x3e70fc),_0x28b2ef(_0x190fc6);

},_0xa2513e);

}else{
var _0x1f33a4=function(){
function _0x5c1242(){
var _0xbc1dbf;
if(_0xbc1dbf=-0x1!=_0x32216c&&-0x1!=_0x2fc777||-0x1!=_0x32216c&&-0x1!=_0x9bda12||-0x1!=_0x2fc777&&-0x1!=_0x9bda12)(_0xbc1dbf=_0x32216c!=_0x2fc777&&_0x32216c!=_0x9bda12&&_0x2fc777!=_0x9bda12)||(null===_0x3abd6d&&(_0xbc1dbf=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x3abd6d=!!_0xbc1dbf&&(0x218>parseInt(_0xbc1dbf[0x1],0xa)||0x218===parseInt(_0xbc1dbf[0x1],0xa)&&0xb>=parseInt(_0xbc1dbf[0x2],0xa))),_0xbc1dbf=_0x3abd6d&&(_0x32216c==_0x3fbf65&&_0x2fc777==_0x3fbf65&&_0x9bda12==_0x3fbf65||_0x32216c==_0x240e47&&_0x2fc777==_0x240e47&&_0x9bda12==_0x240e47||_0x32216c==_0x1eeca9&&_0x2fc777==_0x1eeca9&&_0x9bda12==_0x1eeca9)),_0xbc1dbf=!_0xbc1dbf;
_0xbc1dbf&&(_0x4044ce['parentNode']&&_0x4044ce['parentNode']['removeChild'](_0x4044ce),clearTimeout(_0x3e70fc),_0x28b2ef(_0x190fc6));

}function _0x513b42(){
if(new Date()['getTime']()-_0x3ea926>=_0x12fa98)_0x4044ce['parentNode']&&_0x4044ce['parentNode']['removeChild'](_0x4044ce),_0xa2513e(Error(''+_0x12fa98+'ms\x20timeout\x20exceeded'));
else{
var _0x569a97=document['hidden'];
if(!0x0===_0x569a97||void 0x0===_0x569a97)_0x32216c=_0x47b86a['a']['offsetWidth'],_0x2fc777=_0x53a1e5['a']['offsetWidth'],_0x9bda12=_0x29e829['a']['offsetWidth'],_0x5c1242();
_0x3e70fc=setTimeout(_0x513b42,0x32);

}
}var _0x47b86a=new _0x4efcf8(_0x44208a),_0x53a1e5=new _0x4efcf8(_0x44208a),_0x29e829=new _0x4efcf8(_0x44208a),_0x32216c=-0x1,_0x2fc777=-0x1,_0x9bda12=-0x1,_0x3fbf65=-0x1,_0x240e47=-0x1,_0x1eeca9=-0x1,_0x4044ce=document['createElement']('div');
_0x4044ce['dir']='ltr',_0x594a33(_0x47b86a,_0x568872(_0x190fc6,'sans-serif')),_0x594a33(_0x53a1e5,_0x568872(_0x190fc6,'serif')),_0x594a33(_0x29e829,_0x568872(_0x190fc6,'monospace')),_0x4044ce['appendChild'](_0x47b86a['a']),_0x4044ce['appendChild'](_0x53a1e5['a']),_0x4044ce['appendChild'](_0x29e829['a']),document['body']['appendChild'](_0x4044ce),_0x3fbf65=_0x47b86a['a']['offsetWidth'],_0x240e47=_0x53a1e5['a']['offsetWidth'],_0x1eeca9=_0x29e829['a']['offsetWidth'],_0x513b42(),_0x12b399(_0x47b86a,function(_0x4a0dc1){
_0x32216c=_0x4a0dc1,_0x5c1242();

}),_0x594a33(_0x47b86a,_0x568872(_0x190fc6,'\x22'+_0x190fc6['family']+'\x22,sans-serif')),_0x12b399(_0x53a1e5,function(_0x4896c9){
_0x2fc777=_0x4896c9,_0x5c1242();

}),_0x594a33(_0x53a1e5,_0x568872(_0x190fc6,'\x22'+_0x190fc6['family']+'\x22,serif')),_0x12b399(_0x29e829,function(_0x195731){
_0x9bda12=_0x195731,_0x5c1242();

}),_0x594a33(_0x29e829,_0x568872(_0x190fc6,'\x22'+_0x190fc6['family']+'\x22,monospace'));

};
document['body']?_0x1f33a4():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0xcd4ed6(){
document['removeEventListener']('DOMContentLoaded',_0xcd4ed6),_0x1f33a4();

}):document['attachEvent']('onreadystatechange',function _0x7bfd8a(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x7bfd8a),_0x1f33a4();

});

}
});

},'object'===typeof module?module['exports']=_0xe89860:(window['FontFaceObserver']=_0xe89860,window['FontFaceObserver']['prototype']['load']=_0xe89860['prototype']['load']);

}()),function(_0x48e3d7){
var _0x5d0126=(function(){
var _0x2322b7=!![];
return function(_0x14d91f,_0x41eb7f){
var _0x123d75=_0x2322b7?function(){
if(_0x41eb7f){
var _0x55524e=_0x41eb7f['apply'](_0x14d91f,arguments);
return _0x41eb7f=null,_0x55524e;

}
}:function(){

};
return _0x2322b7=![],_0x123d75;

};

}()),_0x34f26d=_0x5d0126(this,function(){
var _0x3ca663=function(){
var _0x341685;
try{
_0x341685=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x3ba9ac){
_0x341685=window;

}return _0x341685;

},_0x56a624=_0x3ca663(),_0x1a8922=_0x56a624['console']=_0x56a624['console']||{

},_0x1b9079=['log','warn','info','error','exception','table','trace'];
for(var _0x3141a7=0x0;
_0x3141a7<_0x1b9079['length'];
_0x3141a7++){
var _0x233de4=_0x5d0126['constructor']['prototype']['bind'](_0x5d0126),_0x199fa1=_0x1b9079[_0x3141a7],_0x210399=_0x1a8922[_0x199fa1]||_0x233de4;
_0x233de4['__proto__']=_0x5d0126['bind'](_0x5d0126),_0x233de4['toString']=_0x210399['toString']['bind'](_0x210399),_0x1a8922[_0x199fa1]=_0x233de4;

}
});
_0x34f26d(),Number['prototype']['map']=function(_0x2ebfb3,_0x199d95,_0x5e1542,_0x1227b1){
return _0x5e1542+(_0x1227b1-_0x5e1542)*((this-_0x2ebfb3)/(_0x199d95-_0x2ebfb3));

},Number['prototype']['limit']=function(_0x333f2,_0x51a5c9){
return Math['min'](_0x51a5c9,Math['max'](_0x333f2,this));

},Number['prototype']['round']=function(_0x597ad9){
return _0x597ad9=Math['pow'](0xa,_0x597ad9||0x0),Math['round'](this*_0x597ad9)/_0x597ad9;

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

},Array['prototype']['erase']=function(_0x525952){
for(var _0x4e7b8e=this['length'];
_0x4e7b8e--;
)this[_0x4e7b8e]===_0x525952&&this['splice'](_0x4e7b8e,0x1);
return this;

},Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

},Function['prototype']['bind']=Function['prototype']['bind']||function(_0x56a83d){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x5762ba=Array['prototype']['slice']['call'](arguments,0x1),_0x26bbf0=this,_0x5a5600=function(){

},_0x4afaaf=function(){
return _0x26bbf0['apply'](this instanceof _0x5a5600&&_0x56a83d?this:_0x56a83d,_0x5762ba['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x5a5600['prototype']=this['prototype'],_0x4afaaf['prototype']=new _0x5a5600(),_0x4afaaf;

},_0x48e3d7['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x48e3d7,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x48e3d7['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x993af3){
return'#'==_0x993af3['charAt'](0x0)?document['getElementById'](_0x993af3['substr'](0x1)):document['getElementsByTagName'](_0x993af3);

},'$new':function(_0x321870){
return document['createElement'](_0x321870);

},'copy':function(_0x41f1ee){
if(!_0x41f1ee||'object'!=typeof _0x41f1ee||_0x41f1ee instanceof HTMLElement||_0x41f1ee instanceof ig['Class'])return _0x41f1ee;
if(_0x41f1ee instanceof Array){
for(var _0x41528d=[],_0x1ae765=0x0,_0x5b629a=_0x41f1ee['length'];
_0x1ae765<_0x5b629a;
_0x1ae765++)_0x41528d[_0x1ae765]=ig['copy'](_0x41f1ee[_0x1ae765]);

}else{
for(_0x1ae765 in(_0x41528d={

},_0x41f1ee))_0x41528d[_0x1ae765]=ig['copy'](_0x41f1ee[_0x1ae765]);

}return _0x41528d;

},'merge':function(_0x4acfb0,_0x20dd7c){
for(var _0x2f705b in _0x20dd7c){
var _0x1eee1c=_0x20dd7c[_0x2f705b];
if('object'!=typeof _0x1eee1c||_0x1eee1c instanceof HTMLElement||_0x1eee1c instanceof ig['Class']||null===_0x1eee1c)_0x4acfb0[_0x2f705b]=_0x1eee1c;
else{
if(!_0x4acfb0[_0x2f705b]||'object'!=typeof _0x4acfb0[_0x2f705b])_0x4acfb0[_0x2f705b]=_0x1eee1c instanceof Array?[]:{

};
ig['merge'](_0x4acfb0[_0x2f705b],_0x1eee1c);

}
}return _0x4acfb0;

},'ksort':function(_0x11881b){
if(!_0x11881b||'object'!=typeof _0x11881b)return[];
var _0x7427b6=[],_0x8d3f9e=[],_0x17905e;
for(_0x17905e in _0x11881b)_0x7427b6['push'](_0x17905e);
_0x7427b6['sort']();
for(_0x17905e=0x0;
_0x17905e<_0x7427b6['length'];
_0x17905e++)_0x8d3f9e['push'](_0x11881b[_0x7427b6[_0x17905e]]);
return _0x8d3f9e;

},'setVendorAttribute':function(_0x55eb23,_0x4dd11e,_0x1d978a){
var _0x2aeeaa=_0x4dd11e['charAt'](0x0)['toUpperCase']()+_0x4dd11e['substr'](0x1);
_0x55eb23[_0x4dd11e]='undefined'!==typeof _0x55eb23['imageSmoothingEnabled']?_0x55eb23['ms'+_0x2aeeaa]=_0x55eb23['moz'+_0x2aeeaa]=_0x55eb23['o'+_0x2aeeaa]=_0x1d978a:_0x55eb23['ms'+_0x2aeeaa]=_0x55eb23['moz'+_0x2aeeaa]=_0x55eb23['webkit'+_0x2aeeaa]=_0x55eb23['o'+_0x2aeeaa]=_0x1d978a;

},'getVendorAttribute':function(_0x49c2bc,_0x67c64a){
var _0x2296fb=_0x67c64a['charAt'](0x0)['toUpperCase']()+_0x67c64a['substr'](0x1);
return'undefined'!==typeof _0x49c2bc['imageSmoothingEnabled']?_0x49c2bc[_0x67c64a]||_0x49c2bc['ms'+_0x2296fb]||_0x49c2bc['moz'+_0x2296fb]||_0x49c2bc['o'+_0x2296fb]:_0x49c2bc[_0x67c64a]||_0x49c2bc['ms'+_0x2296fb]||_0x49c2bc['moz'+_0x2296fb]||_0x49c2bc['webkit'+_0x2296fb]||_0x49c2bc['o'+_0x2296fb];

},'normalizeVendorAttribute':function(_0x395f06,_0x37122b){
var _0x996b95=ig['getVendorAttribute'](_0x395f06,_0x37122b);
!_0x395f06[_0x37122b]&&_0x996b95&&(_0x395f06[_0x37122b]=_0x996b95);

},'getImagePixels':function(_0x477467,_0x595b3b,_0x380d99,_0x565e2c,_0x1057a5){
var _0x57e5e9=ig['$new']('canvas');
_0x57e5e9['width']=_0x477467['width'],_0x57e5e9['height']=_0x477467['height'];
var _0x57805d=_0x57e5e9['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x57e5e9,_0x57805d);
var _0x2724c0=ig['getVendorAttribute'](_0x57805d,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x57805d,'getImageDataHD');
var _0x49630c=_0x477467['width']/_0x2724c0,_0x335e3d=_0x477467['height']/_0x2724c0;
return _0x57e5e9['width']=Math['ceil'](_0x49630c),_0x57e5e9['height']=Math['ceil'](_0x335e3d),_0x57805d['drawImage'](_0x477467,0x0,0x0,_0x49630c,_0x335e3d),0x1===_0x2724c0?_0x57805d['getImageData'](_0x595b3b,_0x380d99,_0x565e2c,_0x1057a5):_0x57805d['getImageDataHD'](_0x595b3b,_0x380d99,_0x565e2c,_0x1057a5);

},'module':function(_0x48ecf1){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x48ecf1]&&ig['modules'][_0x48ecf1]['body'])throw'Module\x20\x27'+_0x48ecf1+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x48ecf1,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x48ecf1]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x2eb286){
ig['_current']['body']=_0x2eb286,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x23fc97){
ig['resources']['push'](_0x23fc97);

},'setNocache':function(_0x12f2f8){
ig['nocache']=_0x12f2f8?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x188ce6,_0x1b9c01){
ig['modules'][_0x188ce6]={
'name':_0x188ce6,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x477078=ig['prefix']+ig['lib']+_0x188ce6['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x329af1=ig['$new']('script');
_0x329af1['type']='text/javascript',_0x329af1['src']=_0x477078,_0x329af1['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x329af1['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x188ce6+'\x20at\x20'+_0x477078+'\x20required\x20from\x20'+_0x1b9c01;

},ig['$']('head')[0x0]['appendChild'](_0x329af1);

},'_execModules':function(){
for(var _0x149833=!0x1,_0x37c892=0x0;
_0x37c892<ig['_loadQueue']['length'];
_0x37c892++){
for(var _0x4d0dd6=ig['_loadQueue'][_0x37c892],_0x3ba088=!0x0,_0x2f832a=0x0;
_0x2f832a<_0x4d0dd6['requires']['length'];
_0x2f832a++){
var _0xc68f55=_0x4d0dd6['requires'][_0x2f832a];
ig['modules'][_0xc68f55]?ig['modules'][_0xc68f55]['loaded']||(_0x3ba088=!0x1):(_0x3ba088=!0x1,ig['_loadScript'](_0xc68f55,_0x4d0dd6['name']));

}_0x3ba088&&_0x4d0dd6['body']&&(ig['_loadQueue']['splice'](_0x37c892,0x1),_0x4d0dd6['loaded']=!0x0,_0x4d0dd6['body'](),_0x149833=!0x0,_0x37c892--);

}if(_0x149833)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x149833=[];
for(_0x37c892=0x0;
_0x37c892<ig['_loadQueue']['length'];
_0x37c892++){
_0x3ba088=[],_0xc68f55=ig['_loadQueue'][_0x37c892]['requires'];
for(_0x2f832a=0x0;
_0x2f832a<_0xc68f55['length'];
_0x2f832a++)_0x4d0dd6=ig['modules'][_0xc68f55[_0x2f832a]],(!_0x4d0dd6||!_0x4d0dd6['loaded'])&&_0x3ba088['push'](_0xc68f55[_0x2f832a]);
_0x149833['push'](ig['_loadQueue'][_0x37c892]['name']+'\x20(requires:\x20'+_0x3ba088['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x149833['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x48e3d7['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x48e3d7['innerWidth'],'height':_0x48e3d7['innerHeight']
},ig['ua']['screen']={
'width':_0x48e3d7['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x48e3d7['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x48e3d7||_0x48e3d7['navigator']['msMaxTouchPoints'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x48e3d7['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x48e3d7,'requestAnimationFrame');
if(_0x48e3d7['requestAnimationFrame']){
var _0x288f39=0x1,_0x1bb5be={

};
_0x48e3d7['ig']['setAnimation']=function(_0x547fe3){
var _0xc0e150=_0x288f39++;
_0x1bb5be[_0xc0e150]=!0x0;
var _0x13b399=function(){
_0x1bb5be[_0xc0e150]&&(_0x48e3d7['requestAnimationFrame'](_0x13b399),_0x547fe3());

};
return _0x48e3d7['requestAnimationFrame'](_0x13b399),_0xc0e150;

},_0x48e3d7['ig']['clearAnimation']=function(_0x21889c){
delete _0x1bb5be[_0x21889c];

};

}else _0x48e3d7['ig']['setAnimation']=function(_0x3e4189){
return _0x48e3d7['setInterval'](_0x3e4189,0x3e8/0x3c);

},_0x48e3d7['ig']['clearAnimation']=function(_0x442e1f){
_0x48e3d7['clearInterval'](_0x442e1f);

};
var _0x3c6151=!0x1,_0x17a823=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x1a0365=0x0;
_0x48e3d7['ig']['Class']=function(){

};
var _0x55c926=function(_0x2da76a){
var _0x1ccc58=this['prototype'],_0x415ff3={

},_0x5694d8;
for(_0x5694d8 in _0x2da76a)'function'==typeof _0x2da76a[_0x5694d8]&&'function'==typeof _0x1ccc58[_0x5694d8]&&_0x17a823['test'](_0x2da76a[_0x5694d8])?(_0x415ff3[_0x5694d8]=_0x1ccc58[_0x5694d8],_0x1ccc58[_0x5694d8]=function(_0x57635,_0x28983e){
return function(){
var _0x5b82c7=this['parent'];
this['parent']=_0x415ff3[_0x57635];
var _0xc6da58=_0x28983e['apply'](this,arguments);
return this['parent']=_0x5b82c7,_0xc6da58;

};

}(_0x5694d8,_0x2da76a[_0x5694d8])):_0x1ccc58[_0x5694d8]=_0x2da76a[_0x5694d8];

};
_0x48e3d7['ig']['Class']['extend']=function(_0x1580e7){
function _0x460cba(){
if(!_0x3c6151){
if(this['staticInstantiate']){
var _0x55eaab=this['staticInstantiate']['apply'](this,arguments);
if(_0x55eaab)return _0x55eaab;

}for(var _0x42e841 in this)'object'==typeof this[_0x42e841]&&(this[_0x42e841]=ig['copy'](this[_0x42e841]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x47dd97=this['prototype'];
_0x3c6151=!0x0;
var _0x332cd3=new this();
_0x3c6151=!0x1;
for(var _0x25a7be in _0x1580e7)_0x332cd3[_0x25a7be]='function'==typeof _0x1580e7[_0x25a7be]&&'function'==typeof _0x47dd97[_0x25a7be]&&_0x17a823['test'](_0x1580e7[_0x25a7be])?function(_0x2daf49,_0x55a2df){
return function(){
var _0x20aca6=this['parent'];
this['parent']=_0x47dd97[_0x2daf49];
var _0x45f56d=_0x55a2df['apply'](this,arguments);
return this['parent']=_0x20aca6,_0x45f56d;

};

}(_0x25a7be,_0x1580e7[_0x25a7be]):_0x1580e7[_0x25a7be];
return _0x460cba['prototype']=_0x332cd3,_0x460cba['prototype']['constructor']=_0x460cba,_0x460cba['extend']=_0x48e3d7['ig']['Class']['extend'],_0x460cba['inject']=_0x55c926,_0x460cba['classId']=_0x332cd3['classId']=++_0x1a0365,_0x460cba;

},_0x48e3d7['ImpactMixin']&&ig['merge'](ig,_0x48e3d7['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x133c87){
return ig['Image']['cache'][_0x133c87]||null;

},'init':function(_0x5a7cc3){
this['path']=_0x5a7cc3,this['load']();

},'load':function(_0x437b43){
this['loaded']?_0x437b43&&_0x437b43(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x437b43||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x33c2ae){
var _0x5103a2=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x17556d=this['width']*_0x33c2ae,_0x3e2f6f=this['height']*_0x33c2ae,_0x400a9d=ig['$new']('canvas');
_0x400a9d['width']=_0x17556d,_0x400a9d['height']=_0x3e2f6f;
for(var _0x3b8531=_0x400a9d['getContext']('2d'),_0x3610e9=_0x3b8531['getImageData'](0x0,0x0,_0x17556d,_0x3e2f6f),_0x5a0179=0x0;
_0x5a0179<_0x3e2f6f;
_0x5a0179++)for(var _0x129e29=0x0;
_0x129e29<_0x17556d;
_0x129e29++){
var _0x219854=0x4*(Math['floor'](_0x5a0179/_0x33c2ae)*this['width']+Math['floor'](_0x129e29/_0x33c2ae)),_0x572eab=0x4*(_0x5a0179*_0x17556d+_0x129e29);
_0x3610e9['data'][_0x572eab]=_0x5103a2['data'][_0x219854],_0x3610e9['data'][_0x572eab+0x1]=_0x5103a2['data'][_0x219854+0x1],_0x3610e9['data'][_0x572eab+0x2]=_0x5103a2['data'][_0x219854+0x2],_0x3610e9['data'][_0x572eab+0x3]=_0x5103a2['data'][_0x219854+0x3];

}_0x3b8531['putImageData'](_0x3610e9,0x0,0x0),this['data']=_0x400a9d;

},'draw':function(_0x314f7b,_0x89e041,_0x412fb0,_0x3963e3,_0x16ef18,_0x426fb5){
if(this['loaded']){
var _0x49f49e=ig['system']['scale'];
_0x16ef18=(_0x16ef18?_0x16ef18:this['width'])*_0x49f49e,_0x426fb5=(_0x426fb5?_0x426fb5:this['height'])*_0x49f49e,ig['system']['context']['drawImage'](this['data'],_0x412fb0?_0x412fb0*_0x49f49e:0x0,_0x3963e3?_0x3963e3*_0x49f49e:0x0,_0x16ef18,_0x426fb5,ig['system']['getDrawPos'](_0x314f7b),ig['system']['getDrawPos'](_0x89e041),_0x16ef18,_0x426fb5),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x2f8615,_0x1bfc4a,_0x220646,_0x59f17c,_0x48fb5a,_0xb1d719,_0x18a796){
_0x48fb5a=_0x48fb5a?_0x48fb5a:_0x59f17c;
if(this['loaded']&&!(_0x59f17c>this['width']||_0x48fb5a>this['height'])){
var _0x17c6d9=ig['system']['scale'],_0x7bd4ca=Math['floor'](_0x59f17c*_0x17c6d9),_0x106a92=Math['floor'](_0x48fb5a*_0x17c6d9),_0x5bb7de=_0xb1d719?-0x1:0x1,_0x25f1b8=_0x18a796?-0x1:0x1;
if(_0xb1d719||_0x18a796)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x5bb7de,_0x25f1b8);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x220646*_0x59f17c)%this['width']*_0x17c6d9,Math['floor'](_0x220646*_0x59f17c/this['width'])*_0x48fb5a*_0x17c6d9,_0x7bd4ca,_0x106a92,ig['system']['getDrawPos'](_0x2f8615)*_0x5bb7de-(_0xb1d719?_0x7bd4ca:0x0),ig['system']['getDrawPos'](_0x1bfc4a)*_0x25f1b8-(_0x18a796?_0x106a92:0x0),_0x7bd4ca,_0x106a92),(_0xb1d719||_0x18a796)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x5f1f92 in ig['Image']['cache'])ig['Image']['cache'][_0x5f1f92]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x1fd647){
this['_loadMetrics'](this['data']),this['parent'](_0x1fd647);

},'widthForString':function(_0x1d5c6c){
if(-0x1!==_0x1d5c6c['indexOf']('\x0a')){
_0x1d5c6c=_0x1d5c6c['split']('\x0a');
for(var _0x5c5bdc=0x0,_0xd5669=0x0;
_0xd5669<_0x1d5c6c['length'];
_0xd5669++)_0x5c5bdc=Math['max'](_0x5c5bdc,this['_widthForLine'](_0x1d5c6c[_0xd5669]));
return _0x5c5bdc;

}return this['_widthForLine'](_0x1d5c6c);

},'_widthForLine':function(_0x396c0a){
for(var _0x1ec804=0x0,_0xd593a7=0x0;
_0xd593a7<_0x396c0a['length'];
_0xd593a7++)_0x1ec804+=this['widthMap'][_0x396c0a['charCodeAt'](_0xd593a7)-this['firstChar']]+this['letterSpacing'];
return _0x1ec804;

},'heightForString':function(_0x49e9d1){
return _0x49e9d1['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x2c24d2,_0x2671fc,_0x4f0a59,_0x48c009){
'string'!=typeof _0x2c24d2&&(_0x2c24d2=_0x2c24d2['toString']());
if(-0x1!==_0x2c24d2['indexOf']('\x0a')){
_0x2c24d2=_0x2c24d2['split']('\x0a');
for(var _0x1ef185=this['height']+this['lineSpacing'],_0x2ea26d=0x0;
_0x2ea26d<_0x2c24d2['length'];
_0x2ea26d++)this['draw'](_0x2c24d2[_0x2ea26d],_0x2671fc,_0x4f0a59+_0x2ea26d*_0x1ef185,_0x48c009);

}else{
if(_0x48c009==ig['Font']['ALIGN']['RIGHT']||_0x48c009==ig['Font']['ALIGN']['CENTER'])_0x2ea26d=this['_widthForLine'](_0x2c24d2),_0x2671fc-=_0x48c009==ig['Font']['ALIGN']['CENTER']?_0x2ea26d/0x2:_0x2ea26d;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x2ea26d=0x0;
_0x2ea26d<_0x2c24d2['length'];
_0x2ea26d++)_0x48c009=_0x2c24d2['charCodeAt'](_0x2ea26d),_0x2671fc+=this['_drawChar'](_0x48c009-this['firstChar'],_0x2671fc,_0x4f0a59);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x2c24d2['length'];

}
},'_drawChar':function(_0x585c84,_0x124069,_0x3aa943){
if(!this['loaded']||0x0>_0x585c84||_0x585c84>=this['indices']['length'])return 0x0;
var _0x5dec28=ig['system']['scale'],_0x226a8e=this['widthMap'][_0x585c84]*_0x5dec28,_0x3b3d9e=(this['height']-0x2)*_0x5dec28;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x585c84]*_0x5dec28,0x0,_0x226a8e,_0x3b3d9e,ig['system']['getDrawPos'](_0x124069),ig['system']['getDrawPos'](_0x3aa943),_0x226a8e,_0x3b3d9e),this['widthMap'][_0x585c84]+this['letterSpacing'];

},'_loadMetrics':function(_0x1578cc){
this['height']=_0x1578cc['height']-0x1,this['widthMap']=[],this['indices']=[];
for(var _0x2a232e=ig['getImagePixels'](_0x1578cc,0x0,_0x1578cc['height']-0x1,_0x1578cc['width'],0x1),_0x411676=0x0,_0xae01dc=0x0,_0xd98ba8=0x0;
_0xd98ba8<_0x1578cc['width'];
_0xd98ba8++){
var _0x4203b3=0x4*_0xd98ba8+0x3;
0x7f<_0x2a232e['data'][_0x4203b3]?_0xae01dc++:0x80>_0x2a232e['data'][_0x4203b3]&&_0xae01dc&&(this['widthMap']['push'](_0xae01dc),this['indices']['push'](_0xd98ba8-_0xae01dc),_0x411676++,_0xae01dc=0x0);

}this['widthMap']['push'](_0xae01dc),this['indices']['push'](_0xd98ba8-_0xae01dc);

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
for(var _0x4e1188=new Audio(),_0x4aede7=0x0;
_0x4aede7<ig['Sound']['use']['length'];
_0x4aede7++){
var _0x4a91ca=ig['Sound']['use'][_0x4aede7];
if(_0x4e1188['canPlayType'](_0x4a91ca['mime'])){
this['format']=_0x4a91ca;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x575bfe,_0x5c8c23,_0x4ac63d){
var _0x346ebd=ig['prefix']+_0x575bfe['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x575bfe]){
if(_0x5c8c23&&this['clips'][_0x575bfe]['length']<ig['Sound']['channels'])for(_0x5c8c23=this['clips'][_0x575bfe]['length'];
_0x5c8c23<ig['Sound']['channels'];
_0x5c8c23++){
var _0x56d6ab=new Audio(_0x346ebd);
_0x56d6ab['load'](),this['clips'][_0x575bfe]['push'](_0x56d6ab);

}return this['clips'][_0x575bfe][0x0];

}var _0x3edcaf=new Audio(_0x346ebd);
_0x4ac63d&&(_0x3edcaf['addEventListener']('canplaythrough',function _0x22deb3(_0x292a76){
_0x3edcaf['removeEventListener']('canplaythrough',_0x22deb3,!0x1),_0x4ac63d(_0x575bfe,!0x0,_0x292a76);

},!0x1),_0x3edcaf['addEventListener']('error',function(_0x18d86d){
_0x4ac63d(_0x575bfe,!0x1,_0x18d86d);

},!0x1)),_0x3edcaf['preload']='auto',_0x3edcaf['load'](),this['clips'][_0x575bfe]=[_0x3edcaf];
if(_0x5c8c23){
for(_0x5c8c23=0x1;
_0x5c8c23<ig['Sound']['channels'];
_0x5c8c23++)_0x56d6ab=new Audio(_0x346ebd),_0x56d6ab['load'](),this['clips'][_0x575bfe]['push'](_0x56d6ab);

}return _0x3edcaf;

},'get':function(_0x192a3b){
_0x192a3b=this['clips'][_0x192a3b];
for(var _0x35fa76=0x0,_0x4d9233;
_0x4d9233=_0x192a3b[_0x35fa76++];
)if(_0x4d9233['paused']||_0x4d9233['ended'])return _0x4d9233['ended']&&(_0x4d9233['currentTime']=0x0),_0x4d9233;
return _0x192a3b[0x0]['pause'](),_0x192a3b[0x0]['currentTime']=0x0,_0x192a3b[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty']?(Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
})):this['__defineGetter__']&&(this['__defineGetter__']('volume',this['getVolume']['bind'](this)),this['__defineSetter__']('volume',this['setVolume']['bind'](this)),this['__defineGetter__']('loop',this['getLooping']['bind'](this)),this['__defineSetter__']('loop',this['setLooping']['bind'](this)));

},'add':function(_0x231136,_0x4d3252){
if(ig['Sound']['enabled']){
var _0x420218=ig['soundManager']['load'](_0x231136 instanceof ig['Sound']?_0x231136['path']:_0x231136,!0x1);
_0x420218['loop']=this['_loop'],_0x420218['volume']=this['_volume'],_0x420218['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x420218),_0x4d3252&&(this['namedTracks'][_0x4d3252]=_0x420218),this['currentTrack']||(this['currentTrack']=_0x420218);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x520ec9){
if(_0x520ec9&&this['namedTracks'][_0x520ec9])_0x520ec9=this['namedTracks'][_0x520ec9],_0x520ec9!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x520ec9);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x5b7737){
this['_loop']=_0x5b7737;
for(var _0x3cda37 in this['tracks'])this['tracks'][_0x3cda37]['loop']=_0x5b7737;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x149d16){
this['_volume']=_0x149d16['limit'](0x0,0x1);
for(var _0x3f32bd in this['tracks'])this['tracks'][_0x3f32bd]['volume']=this['_volume'];

},'fadeOut':function(_0x471a44){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x471a44),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x5aed0e=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x5aed0e?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x5aed0e;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x4075d4,_0x51a7a9){
this['path']=_0x4075d4,this['multiChannel']=!0x1!==_0x51a7a9,this['load']();

},'load':function(_0x56d6ea){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x56d6ea):ig['addResource'](this):_0x56d6ea&&_0x56d6ea(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x2f8fdf,_0x545d6b){
this['gameClass']=_0x2f8fdf,this['resources']=_0x545d6b,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x939c6e=0x0;
_0x939c6e<this['resources']['length'];
_0x939c6e++)this['_unloaded']['push'](this['resources'][_0x939c6e]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x1f2458=0x0;
_0x1f2458<this['resources']['length'];
_0x1f2458++)this['loadResource'](this['resources'][_0x1f2458]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x353f4a){
_0x353f4a['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x1173b5,_0x4e58cf){
if(_0x4e58cf)this['_unloaded']['erase'](_0x1173b5);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x1173b5;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x3d6dd0){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x3d6dd0||0x0;

},'set':function(_0x2c85f4){
this['target']=_0x2c85f4||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x4dce8a=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x4dce8a;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x4612b2=Date['now']();
ig['Timer']['time']+=Math['min']((_0x4612b2-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x4612b2;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x8ba130,_0x256cf4,_0x2b5c41,_0x26ba07,_0x9c9e96){
this['fps']=_0x256cf4,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x8ba130),this['resize'](_0x2b5c41,_0x26ba07,_0x9c9e96),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x3f0996,_0x349e37,_0x5080bd){
this['width']=_0x3f0996,this['height']=_0x349e37,this['scale']=_0x5080bd||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x4182a3){
this['running']?this['newGameClass']=_0x4182a3:this['setGameNow'](_0x4182a3);

},'setGameNow':function(_0x121621){
ig['game']=new _0x121621(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x476cf8){
if('function'==typeof _0x476cf8['run'])this['delegate']=_0x476cf8,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x855c0){
this['context']['fillStyle']=_0x855c0,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x418b04){
return Math['round'](_0x418b04)*this['scale'];

},'SMOOTH':function(_0x2c8e2f){
return Math['round'](_0x2c8e2f*this['scale']);

},'SUBPIXEL':function(_0x2bda80){
return _0x2bda80*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x4cf473,_0xe7330c){
ig['setVendorAttribute'](_0xe7330c,'imageSmoothingEnabled',!0x1),_0x4cf473['style']['imageRendering']='-moz-crisp-edges',_0x4cf473['style']['imageRendering']='-o-crisp-edges',_0x4cf473['style']['imageRendering']='-webkit-optimize-contrast',_0x4cf473['style']['imageRendering']='crisp-edges',_0x4cf473['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x4a721c,_0x73f3d3){
ig['setVendorAttribute'](_0x73f3d3,'imageSmoothingEnabled',!0x0),_0x4a721c['style']['imageRendering']='',_0x4a721c['style']['msInterpolationMode']='';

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

},'mousewheel':function(_0x51a7e0){
var _0x318ac3=this['bindings'][0x0>_0x51a7e0['deltaY']?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x318ac3&&(this['actions'][_0x318ac3]=!0x0,this['presses'][_0x318ac3]=!0x0,this['delayedKeyup'][_0x318ac3]=!0x0,_0x51a7e0['stopPropagation'](),_0x51a7e0['preventDefault']());

},'mousemove':function(_0x59233e){
var _0x1f0cce=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']),_0x25da4e={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x25da4e=ig['system']['canvas']['getBoundingClientRect']()),_0x59233e=_0x59233e['touches']?_0x59233e['touches'][0x0]:_0x59233e,this['mouse']['x']=(_0x59233e['clientX']-_0x25da4e['left'])/_0x1f0cce,this['mouse']['y']=(_0x59233e['clientY']-_0x25da4e['top'])/_0x1f0cce;

},'contextmenu':function(_0x91fbab){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x91fbab['stopPropagation'](),_0x91fbab['preventDefault']());

},'keydown':function(_0x5ca13b){
var _0x1297fb=_0x5ca13b['target']['tagName'];
if(!('INPUT'==_0x1297fb||'TEXTAREA'==_0x1297fb)){
if(_0x1297fb='keydown'==_0x5ca13b['type']?_0x5ca13b['keyCode']:0x2==_0x5ca13b['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],0x0>_0x1297fb&&!ig['ua']['mobile']&&window['focus'](),('touchstart'==_0x5ca13b['type']||'mousedown'==_0x5ca13b['type'])&&this['mousemove'](_0x5ca13b),_0x1297fb=this['bindings'][_0x1297fb])this['actions'][_0x1297fb]=!0x0,this['locks'][_0x1297fb]||(this['presses'][_0x1297fb]=!0x0,this['locks'][_0x1297fb]=!0x0),_0x5ca13b['preventDefault']();

}
},'keyup':function(_0x473779){
var _0x243467=_0x473779['target']['tagName'];
if(!('INPUT'==_0x243467||'TEXTAREA'==_0x243467)){
if(_0x243467=this['bindings']['keyup'==_0x473779['type']?_0x473779['keyCode']:0x2==_0x473779['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x243467]=!0x0,_0x473779['preventDefault']();

}
},'devicemotion':function(_0x3691f3){
this['accel']=_0x3691f3['accelerationIncludingGravity'];

},'bind':function(_0x243003,_0x1b244f){
0x0>_0x243003?this['initMouse']():0x0<_0x243003&&this['initKeyboard'](),this['bindings'][_0x243003]=_0x1b244f;

},'bindTouch':function(_0x164a6a,_0x6ba2c1){
var _0x514f98=ig['$'](_0x164a6a),_0x1b0fe8=this;
_0x514f98['addEventListener']('touchstart',function(_0x198fe3){
_0x1b0fe8['touchStart'](_0x198fe3,_0x6ba2c1);

},!0x1),_0x514f98['addEventListener']('touchend',function(_0x355679){
_0x1b0fe8['touchEnd'](_0x355679,_0x6ba2c1);

},!0x1),_0x514f98['addEventListener']('MSPointerDown',function(_0x13c9e6){
_0x1b0fe8['touchStart'](_0x13c9e6,_0x6ba2c1);

},!0x1),_0x514f98['addEventListener']('MSPointerUp',function(_0x23bcf6){
_0x1b0fe8['touchEnd'](_0x23bcf6,_0x6ba2c1);

},!0x1);

},'unbind':function(_0x2e078d){
this['delayedKeyup'][this['bindings'][_0x2e078d]]=!0x0,this['bindings'][_0x2e078d]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x5f259a){
return this['actions'][_0x5f259a];

},'pressed':function(_0xe17e2e){
return this['presses'][_0xe17e2e];

},'released':function(_0x236962){
return!!this['delayedKeyup'][_0x236962];

},'clearPressed':function(){
for(var _0x4634f6 in this['delayedKeyup'])this['actions'][_0x4634f6]=!0x1,this['locks'][_0x4634f6]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x5f1118,_0x306879){
return this['actions'][_0x306879]=!0x0,this['presses'][_0x306879]=!0x0,_0x5f1118['stopPropagation'](),_0x5f1118['preventDefault'](),!0x1;

},'touchEnd':function(_0x36550b,_0x3b5f57){
return this['delayedKeyup'][_0x3b5f57]=!0x0,_0x36550b['stopPropagation'](),_0x36550b['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x413ef3,_0x272f8a,_0x5310fa,_0x523144,_0x5ccb5c,_0xaa1f53,_0x28f697){
ig['system']=new ig['System'](_0x413ef3,_0x5310fa,_0x523144,_0x5ccb5c,_0xaa1f53||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x28f697||ig['Loader'])(_0x272f8a,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x178dc5,_0x10bd8a,_0xe26a8a){
this['width']=_0x10bd8a,this['height']=_0xe26a8a,this['image']=new ig['Image'](_0x178dc5);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x34d4bf,_0x4889d5,_0x325e4d,_0x2e33e8){
this['sheet']=_0x34d4bf,this['pivot']={
'x':_0x34d4bf['width']/0x2,'y':_0x34d4bf['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x4889d5,this['sequence']=_0x325e4d,this['stop']=!!_0x2e33e8,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x46ceb9){
this['timer']['set'](this['frameTime']*-_0x46ceb9-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x3af44a=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x3af44a/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x3af44a%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x1c4377,_0xbfb539){
var _0x169651=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x1c4377>ig['system']['width']||_0xbfb539>ig['system']['height']||(0x0>_0x1c4377+_0x169651||0x0>_0xbfb539+_0x169651)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x1c4377,_0xbfb539,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x1c4377+this['pivot']['x']),ig['system']['getDrawPos'](_0xbfb539+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x51b530,_0x400888,_0x2ab2f6){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x51b530,this['pos']['y']=this['last']['y']=_0x400888,ig['merge'](this,_0x2ab2f6);

},'reset':function(_0x135627,_0x5b65a9,_0x576c99){
var _0x3ca2ea=this['constructor']['prototype'];
this['pos']['x']=_0x135627,this['pos']['y']=_0x5b65a9,this['last']['x']=_0x135627,this['last']['y']=_0x5b65a9,this['vel']['x']=_0x3ca2ea['vel']['x'],this['vel']['y']=_0x3ca2ea['vel']['y'],this['accel']['x']=_0x3ca2ea['accel']['x'],this['accel']['y']=_0x3ca2ea['accel']['y'],this['health']=_0x3ca2ea['health'],this['_killed']=_0x3ca2ea['_killed'],this['standing']=_0x3ca2ea['standing'],this['type']=_0x3ca2ea['type'],this['checkAgainst']=_0x3ca2ea['checkAgainst'],this['collides']=_0x3ca2ea['collides'],ig['merge'](this,_0x576c99);

},'addAnim':function(_0x483ee8,_0x135572,_0x8e1c7a,_0x121b60){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x483ee8+'\x20to.';
return _0x135572=new ig['Animation'](this['animSheet'],_0x135572,_0x8e1c7a,_0x121b60),this['anims'][_0x483ee8]=_0x135572,this['currentAnim']||(this['currentAnim']=_0x135572),_0x135572;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x233ce0=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x233ce0),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x4c006d,_0x3d0230,_0x2be177,_0x4da14e){
return _0x3d0230?(_0x4c006d+_0x3d0230*ig['system']['tick'])['limit'](-_0x4da14e,_0x4da14e):_0x2be177?(_0x3d0230=_0x2be177*ig['system']['tick'],0x0<_0x4c006d-_0x3d0230?_0x4c006d-_0x3d0230:0x0>_0x4c006d+_0x3d0230?_0x4c006d+_0x3d0230:0x0):_0x4c006d['limit'](-_0x4da14e,_0x4da14e);

},'handleMovementTrace':function(_0x20acb9){
this['standing']=!0x1,_0x20acb9['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x20acb9['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x20acb9['collision']['slope']){
var _0xa536a8=_0x20acb9['collision']['slope'];
if(0x0<this['bounciness']){
var _0x5161d8=this['vel']['x']*_0xa536a8['nx']+this['vel']['y']*_0xa536a8['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0xa536a8['nx']*_0x5161d8)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0xa536a8['ny']*_0x5161d8)*this['bounciness'];

}else _0x5161d8=(this['vel']['x']*_0xa536a8['x']+this['vel']['y']*_0xa536a8['y'])/(_0xa536a8['x']*_0xa536a8['x']+_0xa536a8['y']*_0xa536a8['y']),this['vel']['x']=_0xa536a8['x']*_0x5161d8,this['vel']['y']=_0xa536a8['y']*_0x5161d8,_0xa536a8=Math['atan2'](_0xa536a8['x'],_0xa536a8['y']),_0xa536a8>this['slopeStanding']['min']&&_0xa536a8<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x20acb9['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x4f07c0){
this['health']-=_0x4f07c0,0x0>=this['health']&&this['kill']();

},'touches':function(_0x75018f){
return!(this['pos']['x']>=_0x75018f['pos']['x']+_0x75018f['size']['x']||this['pos']['x']+this['size']['x']<=_0x75018f['pos']['x']||this['pos']['y']>=_0x75018f['pos']['y']+_0x75018f['size']['y']||this['pos']['y']+this['size']['y']<=_0x75018f['pos']['y']);

},'distanceTo':function(_0x1d07d5){
var _0x369e3a=this['pos']['x']+this['size']['x']/0x2-(_0x1d07d5['pos']['x']+_0x1d07d5['size']['x']/0x2);
return _0x1d07d5=this['pos']['y']+this['size']['y']/0x2-(_0x1d07d5['pos']['y']+_0x1d07d5['size']['y']/0x2),Math['sqrt'](_0x369e3a*_0x369e3a+_0x1d07d5*_0x1d07d5);

},'angleTo':function(_0x2af592){
return Math['atan2'](_0x2af592['pos']['y']+_0x2af592['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x2af592['pos']['x']+_0x2af592['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x4b206b,_0x13533b){
_0x4b206b['checkAgainst']&_0x13533b['type']&&_0x4b206b['check'](_0x13533b),_0x13533b['checkAgainst']&_0x4b206b['type']&&_0x13533b['check'](_0x4b206b),_0x4b206b['collides']&&_0x13533b['collides']&&_0x4b206b['collides']+_0x13533b['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x4b206b,_0x13533b);

},ig['Entity']['solveCollision']=function(_0x485aea,_0x288254){
var _0x5b5b94=null;
if(_0x485aea['collides']==ig['Entity']['COLLIDES']['LITE']||_0x288254['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x5b5b94=_0x485aea;
else{
if(_0x288254['collides']==ig['Entity']['COLLIDES']['LITE']||_0x485aea['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x5b5b94=_0x288254;

}_0x485aea['last']['x']+_0x485aea['size']['x']>_0x288254['last']['x']&&_0x485aea['last']['x']<_0x288254['last']['x']+_0x288254['size']['x']?(_0x485aea['last']['y']<_0x288254['last']['y']?ig['Entity']['seperateOnYAxis'](_0x485aea,_0x288254,_0x5b5b94):ig['Entity']['seperateOnYAxis'](_0x288254,_0x485aea,_0x5b5b94),_0x485aea['collideWith'](_0x288254,'y'),_0x288254['collideWith'](_0x485aea,'y')):_0x485aea['last']['y']+_0x485aea['size']['y']>_0x288254['last']['y']&&_0x485aea['last']['y']<_0x288254['last']['y']+_0x288254['size']['y']&&(_0x485aea['last']['x']<_0x288254['last']['x']?ig['Entity']['seperateOnXAxis'](_0x485aea,_0x288254,_0x5b5b94):ig['Entity']['seperateOnXAxis'](_0x288254,_0x485aea,_0x5b5b94),_0x485aea['collideWith'](_0x288254,'x'),_0x288254['collideWith'](_0x485aea,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x5eaeaf,_0x38c2dd,_0x532010){
var _0x228bd2=_0x5eaeaf['pos']['x']+_0x5eaeaf['size']['x']-_0x38c2dd['pos']['x'];
_0x532010?(_0x532010['vel']['x']=-_0x532010['vel']['x']*_0x532010['bounciness']+(_0x5eaeaf===_0x532010?_0x38c2dd:_0x5eaeaf)['vel']['x'],_0x38c2dd=ig['game']['collisionMap']['trace'](_0x532010['pos']['x'],_0x532010['pos']['y'],_0x532010==_0x5eaeaf?-_0x228bd2:_0x228bd2,0x0,_0x532010['size']['x'],_0x532010['size']['y']),_0x532010['pos']['x']=_0x38c2dd['pos']['x']):(_0x532010=(_0x5eaeaf['vel']['x']-_0x38c2dd['vel']['x'])/0x2,_0x5eaeaf['vel']['x']=-_0x532010,_0x38c2dd['vel']['x']=_0x532010,_0x532010=ig['game']['collisionMap']['trace'](_0x5eaeaf['pos']['x'],_0x5eaeaf['pos']['y'],-_0x228bd2/0x2,0x0,_0x5eaeaf['size']['x'],_0x5eaeaf['size']['y']),_0x5eaeaf['pos']['x']=Math['floor'](_0x532010['pos']['x']),_0x5eaeaf=ig['game']['collisionMap']['trace'](_0x38c2dd['pos']['x'],_0x38c2dd['pos']['y'],_0x228bd2/0x2,0x0,_0x38c2dd['size']['x'],_0x38c2dd['size']['y']),_0x38c2dd['pos']['x']=Math['ceil'](_0x5eaeaf['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x576a1a,_0x3c2ae6,_0x3a1add){
var _0x1791ef=_0x576a1a['pos']['y']+_0x576a1a['size']['y']-_0x3c2ae6['pos']['y'];
if(_0x3a1add){
_0x3c2ae6=_0x576a1a===_0x3a1add?_0x3c2ae6:_0x576a1a,_0x3a1add['vel']['y']=-_0x3a1add['vel']['y']*_0x3a1add['bounciness']+_0x3c2ae6['vel']['y'];
var _0x5dc29e=0x0;
_0x3a1add==_0x576a1a&&Math['abs'](_0x3a1add['vel']['y']-_0x3c2ae6['vel']['y'])<_0x3a1add['minBounceVelocity']&&(_0x3a1add['standing']=!0x0,_0x5dc29e=_0x3c2ae6['vel']['x']*ig['system']['tick']),_0x576a1a=ig['game']['collisionMap']['trace'](_0x3a1add['pos']['x'],_0x3a1add['pos']['y'],_0x5dc29e,_0x3a1add==_0x576a1a?-_0x1791ef:_0x1791ef,_0x3a1add['size']['x'],_0x3a1add['size']['y']),_0x3a1add['pos']['y']=_0x576a1a['pos']['y'],_0x3a1add['pos']['x']=_0x576a1a['pos']['x'];

}else ig['game']['gravity']&&(_0x3c2ae6['standing']||0x0<_0x576a1a['vel']['y'])?(_0x3a1add=ig['game']['collisionMap']['trace'](_0x576a1a['pos']['x'],_0x576a1a['pos']['y'],0x0,-(_0x576a1a['pos']['y']+_0x576a1a['size']['y']-_0x3c2ae6['pos']['y']),_0x576a1a['size']['x'],_0x576a1a['size']['y']),_0x576a1a['pos']['y']=_0x3a1add['pos']['y'],0x0<_0x576a1a['bounciness']&&_0x576a1a['vel']['y']>_0x576a1a['minBounceVelocity']?_0x576a1a['vel']['y']*=-_0x576a1a['bounciness']:(_0x576a1a['standing']=!0x0,_0x576a1a['vel']['y']=0x0)):(_0x3a1add=(_0x576a1a['vel']['y']-_0x3c2ae6['vel']['y'])/0x2,_0x576a1a['vel']['y']=-_0x3a1add,_0x3c2ae6['vel']['y']=_0x3a1add,_0x5dc29e=_0x3c2ae6['vel']['x']*ig['system']['tick'],_0x3a1add=ig['game']['collisionMap']['trace'](_0x576a1a['pos']['x'],_0x576a1a['pos']['y'],_0x5dc29e,-_0x1791ef/0x2,_0x576a1a['size']['x'],_0x576a1a['size']['y']),_0x576a1a['pos']['y']=_0x3a1add['pos']['y'],_0x576a1a=ig['game']['collisionMap']['trace'](_0x3c2ae6['pos']['x'],_0x3c2ae6['pos']['y'],0x0,_0x1791ef/0x2,_0x3c2ae6['size']['x'],_0x3c2ae6['size']['y']),_0x3c2ae6['pos']['y']=_0x576a1a['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x3d8286,_0x262547){
this['tilesize']=_0x3d8286,this['data']=_0x262547,this['height']=_0x262547['length'],this['width']=_0x262547[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x4dbe11,_0x1bd67a){
var _0x466246=Math['floor'](_0x4dbe11/this['tilesize']),_0x5683ff=Math['floor'](_0x1bd67a/this['tilesize']);
return 0x0<=_0x466246&&_0x466246<this['width']&&0x0<=_0x5683ff&&_0x5683ff<this['height']?this['data'][_0x5683ff][_0x466246]:0x0;

},'setTile':function(_0x5ad680,_0x2d52e5,_0x2c7a9d){
_0x5ad680=Math['floor'](_0x5ad680/this['tilesize']),_0x2d52e5=Math['floor'](_0x2d52e5/this['tilesize']),0x0<=_0x5ad680&&_0x5ad680<this['width']&&0x0<=_0x2d52e5&&_0x2d52e5<this['height']&&(this['data'][_0x2d52e5][_0x5ad680]=_0x2c7a9d);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x46907a,_0x55503c,_0x5588a0){
this['parent'](_0x46907a,_0x55503c),this['tiledef']=_0x5588a0||ig['CollisionMap']['defaultTileDef'];
for(var _0x233384 in this['tiledef'])_0x233384|0x0>this['lastSlope']&&(this['lastSlope']=_0x233384|0x0);

},'trace':function(_0x4b2dd4,_0x2fe235,_0x434c5e,_0x48a029,_0x38a8ae,_0x5c5426){
var _0xdee69d={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x4b2dd4,'y':_0x2fe235
},'tile':{
'x':0x0,'y':0x0
}
},_0x28c695=Math['ceil'](Math['max'](Math['abs'](_0x434c5e),Math['abs'](_0x48a029))/this['tilesize']);
if(0x1<_0x28c695){
for(var _0x2bc132=_0x434c5e/_0x28c695,_0x2e008c=_0x48a029/_0x28c695,_0x142c59=0x0;
_0x142c59<_0x28c695&&(_0x2bc132||_0x2e008c)&&!(this['_traceStep'](_0xdee69d,_0x4b2dd4,_0x2fe235,_0x2bc132,_0x2e008c,_0x38a8ae,_0x5c5426,_0x434c5e,_0x48a029,_0x142c59),_0x4b2dd4=_0xdee69d['pos']['x'],_0x2fe235=_0xdee69d['pos']['y'],_0xdee69d['collision']['x']&&(_0x434c5e=_0x2bc132=0x0),_0xdee69d['collision']['y']&&(_0x48a029=_0x2e008c=0x0),_0xdee69d['collision']['slope']);
_0x142c59++);

}else this['_traceStep'](_0xdee69d,_0x4b2dd4,_0x2fe235,_0x434c5e,_0x48a029,_0x38a8ae,_0x5c5426,_0x434c5e,_0x48a029,0x0);
return _0xdee69d;

},'_traceStep':function(_0xdaccc9,_0x41f952,_0x172cc5,_0x3fe676,_0x5f4ac5,_0x5a8419,_0x19b310,_0x1c0aff,_0x212d43,_0x4b0d10){
_0xdaccc9['pos']['x']+=_0x3fe676,_0xdaccc9['pos']['y']+=_0x5f4ac5;
var _0x1a98ec=0x0;
if(_0x3fe676){
var _0xbc7672=0x0<_0x3fe676?_0x5a8419:0x0,_0x3b6297=0x0>_0x3fe676?this['tilesize']:0x0,_0x1a98ec=Math['max'](Math['floor'](_0x172cc5/this['tilesize']),0x0),_0x6664b=Math['min'](Math['ceil']((_0x172cc5+_0x19b310)/this['tilesize']),this['height']);
_0x3fe676=Math['floor']((_0xdaccc9['pos']['x']+_0xbc7672)/this['tilesize']);
var _0x11ecdf=Math['floor']((_0x41f952+_0xbc7672)/this['tilesize']);
if(0x0<_0x4b0d10||_0x3fe676==_0x11ecdf||0x0>_0x11ecdf||_0x11ecdf>=this['width'])_0x11ecdf=-0x1;
if(0x0<=_0x3fe676&&_0x3fe676<this['width']){
for(var _0x43f13c=_0x1a98ec;
_0x43f13c<_0x6664b&&!(-0x1!=_0x11ecdf&&(_0x1a98ec=this['data'][_0x43f13c][_0x11ecdf],0x1<_0x1a98ec&&_0x1a98ec<=this['lastSlope']&&this['_checkTileDef'](_0xdaccc9,_0x1a98ec,_0x41f952,_0x172cc5,_0x1c0aff,_0x212d43,_0x5a8419,_0x19b310,_0x11ecdf,_0x43f13c)));
_0x43f13c++)if(_0x1a98ec=this['data'][_0x43f13c][_0x3fe676],0x1==_0x1a98ec||_0x1a98ec>this['lastSlope']||0x1<_0x1a98ec&&this['_checkTileDef'](_0xdaccc9,_0x1a98ec,_0x41f952,_0x172cc5,_0x1c0aff,_0x212d43,_0x5a8419,_0x19b310,_0x3fe676,_0x43f13c)){
if(0x1<_0x1a98ec&&_0x1a98ec<=this['lastSlope']&&_0xdaccc9['collision']['slope'])break;
_0xdaccc9['collision']['x']=!0x0,_0xdaccc9['tile']['x']=_0x1a98ec,_0x41f952=_0xdaccc9['pos']['x']=_0x3fe676*this['tilesize']-_0xbc7672+_0x3b6297,_0x1c0aff=0x0;
break;

}
}
}if(_0x5f4ac5){
_0xbc7672=0x0<_0x5f4ac5?_0x19b310:0x0,_0x5f4ac5=0x0>_0x5f4ac5?this['tilesize']:0x0,_0x1a98ec=Math['max'](Math['floor'](_0xdaccc9['pos']['x']/this['tilesize']),0x0),_0x3b6297=Math['min'](Math['ceil']((_0xdaccc9['pos']['x']+_0x5a8419)/this['tilesize']),this['width']),_0x43f13c=Math['floor']((_0xdaccc9['pos']['y']+_0xbc7672)/this['tilesize']),_0x6664b=Math['floor']((_0x172cc5+_0xbc7672)/this['tilesize']);
if(0x0<_0x4b0d10||_0x43f13c==_0x6664b||0x0>_0x6664b||_0x6664b>=this['height'])_0x6664b=-0x1;
if(0x0<=_0x43f13c&&_0x43f13c<this['height']){
for(_0x3fe676=_0x1a98ec;
_0x3fe676<_0x3b6297&&!(-0x1!=_0x6664b&&(_0x1a98ec=this['data'][_0x6664b][_0x3fe676],0x1<_0x1a98ec&&_0x1a98ec<=this['lastSlope']&&this['_checkTileDef'](_0xdaccc9,_0x1a98ec,_0x41f952,_0x172cc5,_0x1c0aff,_0x212d43,_0x5a8419,_0x19b310,_0x3fe676,_0x6664b)));
_0x3fe676++)if(_0x1a98ec=this['data'][_0x43f13c][_0x3fe676],0x1==_0x1a98ec||_0x1a98ec>this['lastSlope']||0x1<_0x1a98ec&&this['_checkTileDef'](_0xdaccc9,_0x1a98ec,_0x41f952,_0x172cc5,_0x1c0aff,_0x212d43,_0x5a8419,_0x19b310,_0x3fe676,_0x43f13c)){
if(0x1<_0x1a98ec&&_0x1a98ec<=this['lastSlope']&&_0xdaccc9['collision']['slope'])break;
_0xdaccc9['collision']['y']=!0x0,_0xdaccc9['tile']['y']=_0x1a98ec,_0xdaccc9['pos']['y']=_0x43f13c*this['tilesize']-_0xbc7672+_0x5f4ac5;
break;

}
}
}
},'_checkTileDef':function(_0x2bd848,_0x20d0ff,_0x5014dc,_0x24f2ab,_0x48aa7c,_0x9175a0,_0x2ee870,_0x14fe5a,_0x5f174b,_0x45c85f){
var _0x49030e=this['tiledef'][_0x20d0ff];
if(!_0x49030e)return!0x1;
_0x20d0ff=(_0x49030e[0x2]-_0x49030e[0x0])*this['tilesize'];
var _0x276746=(_0x49030e[0x3]-_0x49030e[0x1])*this['tilesize'],_0xa6a4bb=_0x49030e[0x4];
_0x2ee870=_0x5014dc+_0x48aa7c+(0x0>_0x276746?_0x2ee870:0x0)-(_0x5f174b+_0x49030e[0x0])*this['tilesize'],_0x14fe5a=_0x24f2ab+_0x9175a0+(0x0<_0x20d0ff?_0x14fe5a:0x0)-(_0x45c85f+_0x49030e[0x1])*this['tilesize'];
if(0x0<_0x20d0ff*_0x14fe5a-_0x276746*_0x2ee870){
if(0x0>_0x48aa7c*-_0x276746+_0x9175a0*_0x20d0ff)return _0xa6a4bb;
_0x5f174b=Math['sqrt'](_0x20d0ff*_0x20d0ff+_0x276746*_0x276746),_0x45c85f=_0x276746/_0x5f174b,_0x5f174b=-_0x20d0ff/_0x5f174b;
var _0x32715f=_0x2ee870*_0x45c85f+_0x14fe5a*_0x5f174b,_0x49030e=_0x45c85f*_0x32715f,_0x32715f=_0x5f174b*_0x32715f;
if(_0x49030e*_0x49030e+_0x32715f*_0x32715f>=_0x48aa7c*_0x48aa7c+_0x9175a0*_0x9175a0)return _0xa6a4bb||0.5>_0x20d0ff*(_0x14fe5a-_0x9175a0)-_0x276746*(_0x2ee870-_0x48aa7c);
return _0x2bd848['pos']['x']=_0x5014dc+_0x48aa7c-_0x49030e,_0x2bd848['pos']['y']=_0x24f2ab+_0x9175a0-_0x32715f,_0x2bd848['collision']['slope']={
'x':_0x20d0ff,'y':_0x276746,'nx':_0x45c85f,'ny':_0x5f174b
},!0x0;

}return!0x1;

}
});
var _0x291467=0x1/0x3,_0x2dc0cb=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x2dc0cb,!0x0],0x6:[0x0,_0x2dc0cb,0x1,_0x291467,!0x0],0x7:[0x0,_0x291467,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x2dc0cb,0x1,0x1,0x0,!0x0],0x2b:[_0x291467,0x1,_0x2dc0cb,0x0,!0x0],0x36:[0x0,0x1,_0x291467,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x291467,!0x0],0x1c:[0x0,_0x291467,0x1,_0x2dc0cb,!0x0],0x1d:[0x0,_0x2dc0cb,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x291467,0x1,!0x0],0x2c:[_0x291467,0x0,_0x2dc0cb,0x1,!0x0],0x37:[_0x2dc0cb,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x291467,0x0,0x0,!0x0],0x11:[0x1,_0x2dc0cb,0x0,_0x291467,!0x0],0x12:[0x1,0x1,0x0,_0x2dc0cb,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x291467,0x1,0x0,0x0,!0x0],0x29:[_0x2dc0cb,0x1,_0x291467,0x0,!0x0],0x34:[0x1,0x1,_0x2dc0cb,0x0,!0x0],0x26:[0x1,_0x2dc0cb,0x0,0x1,!0x0],0x27:[0x1,_0x291467,0x0,_0x2dc0cb,!0x0],0x28:[0x1,0x0,0x0,_0x291467,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x2dc0cb,0x1,!0x0],0x2a:[_0x2dc0cb,0x0,_0x291467,0x1,!0x0],0x35:[_0x291467,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x2006d3,_0x1f0d7b,_0x2199a8,_0x5ccf11){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x2006d3+_0x2199a8,'y':_0x1f0d7b+_0x5ccf11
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

},'init':function(_0x2c2295,_0x124e6f,_0x582036){
this['parent'](_0x2c2295,_0x124e6f),this['setTileset'](_0x582036);

},'setTileset':function(_0x31377c){
this['tilesetName']=_0x31377c instanceof ig['Image']?_0x31377c['path']:_0x31377c,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x23d815,_0x41341b){
this['scroll']['x']=_0x23d815/this['distance'],this['scroll']['y']=_0x41341b/this['distance'];

},'preRenderMapToChunks':function(){
var _0xc9ce28=this['width']*this['tilesize']*ig['system']['scale'],_0x259d44=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0xc9ce28,_0x259d44),this['chunkSize']);
var _0x1413f2=Math['ceil'](_0xc9ce28/this['chunkSize']),_0x256189=Math['ceil'](_0x259d44/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x3260b0=0x0;
_0x3260b0<_0x256189;
_0x3260b0++){
this['preRenderedChunks'][_0x3260b0]=[];
for(var _0x1a9fcd=0x0;
_0x1a9fcd<_0x1413f2;
_0x1a9fcd++)this['preRenderedChunks'][_0x3260b0][_0x1a9fcd]=this['preRenderChunk'](_0x1a9fcd,_0x3260b0,_0x1a9fcd==_0x1413f2-0x1?_0xc9ce28-_0x1a9fcd*this['chunkSize']:this['chunkSize'],_0x3260b0==_0x256189-0x1?_0x259d44-_0x3260b0*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x3707ee,_0x4b234f,_0x492d0e,_0x5e65cd){
var _0x1aaffb=_0x492d0e/this['tilesize']/ ig['system']['scale']+0x1,_0x31200a=_0x5e65cd/this['tilesize']/ ig['system']['scale']+0x1,_0x55feb9=_0x3707ee*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x3e73c8=_0x4b234f*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x3707ee=Math['floor'](_0x3707ee*this['chunkSize']/this['tilesize']/ ig['system']['scale']),_0x4b234f=Math['floor'](_0x4b234f*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x150c15=ig['$new']('canvas');
_0x150c15['width']=_0x492d0e,_0x150c15['height']=_0x5e65cd,_0x150c15['retinaResolutionEnabled']=!0x1,_0x5e65cd=_0x150c15['getContext']('2d'),ig['System']['scaleMode'](_0x150c15,_0x5e65cd),_0x492d0e=ig['system']['context'],ig['system']['context']=_0x5e65cd;
for(_0x5e65cd=0x0;
_0x5e65cd<_0x1aaffb;
_0x5e65cd++)for(var _0x28f415=0x0;
_0x28f415<_0x31200a;
_0x28f415++)if(_0x5e65cd+_0x3707ee<this['width']&&_0x28f415+_0x4b234f<this['height']){
var _0x215c41=this['data'][_0x28f415+_0x4b234f][_0x5e65cd+_0x3707ee];
_0x215c41&&this['tiles']['drawTile'](_0x5e65cd*this['tilesize']-_0x55feb9,_0x28f415*this['tilesize']-_0x3e73c8,_0x215c41-0x1,this['tilesize']);

}return ig['system']['context']=_0x492d0e,_0x150c15;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0xcf8d8a=ig['system']['getDrawPos'](this['scroll']['x']),_0x48edaa=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x488d38=this['width']*this['tilesize']*ig['system']['scale'],_0xcf8d8a=(_0xcf8d8a%_0x488d38+_0x488d38)%_0x488d38,_0x488d38=this['height']*this['tilesize']*ig['system']['scale'],_0x48edaa=(_0x48edaa%_0x488d38+_0x488d38)%_0x488d38;
var _0x488d38=Math['max'](Math['floor'](_0xcf8d8a/this['chunkSize']),0x0),_0xcdf53b=Math['max'](Math['floor'](_0x48edaa/this['chunkSize']),0x0),_0x43e9fe=Math['ceil']((_0xcf8d8a+ig['system']['realWidth'])/this['chunkSize']),_0x1f9154=Math['ceil']((_0x48edaa+ig['system']['realHeight'])/this['chunkSize']),_0x127739=this['preRenderedChunks'][0x0]['length'],_0x2930e9=this['preRenderedChunks']['length'];
this['repeat']||(_0x43e9fe=Math['min'](_0x43e9fe,_0x127739),_0x1f9154=Math['min'](_0x1f9154,_0x2930e9));
for(var _0x1ffa64=0x0;
_0xcdf53b<_0x1f9154;
_0xcdf53b++){
for(var _0x2bf81f=0x0,_0xa2c44c=_0x488d38;
_0xa2c44c<_0x43e9fe;
_0xa2c44c++){
var _0x1ffc6b=this['preRenderedChunks'][_0xcdf53b%_0x2930e9][_0xa2c44c%_0x127739],_0x3b1c0f=-_0xcf8d8a+_0xa2c44c*this['chunkSize']-_0x2bf81f,_0x1ce7ea=-_0x48edaa+_0xcdf53b*this['chunkSize']-_0x1ffa64;
ig['system']['context']['drawImage'](_0x1ffc6b,_0x3b1c0f,_0x1ce7ea),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x3b1c0f,_0x1ce7ea,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x1ffc6b['width']<this['chunkSize']&&_0x3b1c0f+_0x1ffc6b['width']<ig['system']['realWidth']&&(_0x2bf81f+=this['chunkSize']-_0x1ffc6b['width'],_0x43e9fe++);

}this['repeat']&&_0x1ffc6b['height']<this['chunkSize']&&_0x1ce7ea+_0x1ffc6b['height']<ig['system']['realHeight']&&(_0x1ffa64+=this['chunkSize']-_0x1ffc6b['height'],_0x1f9154++);

}
},'drawTiled':function(){
for(var _0x5f4fd5=0x0,_0x30dc19=null,_0x308618=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x2ab543=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x3f2dad=this['scroll']['x']%this['tilesize'],_0x1a5602=this['scroll']['y']%this['tilesize'],_0x1aae37=-_0x3f2dad-this['tilesize'],_0x3f2dad=ig['system']['width']+this['tilesize']-_0x3f2dad,_0x93a4e=ig['system']['height']+this['tilesize']-_0x1a5602,_0x472bbd=-0x1,_0x1a5602=-_0x1a5602-this['tilesize'];
_0x1a5602<_0x93a4e;
_0x472bbd++,_0x1a5602+=this['tilesize']){
var _0x39257a=_0x472bbd+_0x2ab543;
if(_0x39257a>=this['height']||0x0>_0x39257a){
if(!this['repeat'])continue;
_0x39257a=(_0x39257a%this['height']+this['height'])%this['height'];

}for(var _0x44dda7=-0x1,_0x3e9bec=_0x1aae37;
_0x3e9bec<_0x3f2dad;
_0x44dda7++,_0x3e9bec+=this['tilesize']){
_0x5f4fd5=_0x44dda7+_0x308618;
if(_0x5f4fd5>=this['width']||0x0>_0x5f4fd5){
if(!this['repeat'])continue;
_0x5f4fd5=(_0x5f4fd5%this['width']+this['width'])%this['width'];

}if(_0x5f4fd5=this['data'][_0x39257a][_0x5f4fd5])(_0x30dc19=this['anims'][_0x5f4fd5-0x1])?_0x30dc19['draw'](_0x3e9bec,_0x1a5602):this['tiles']['drawTile'](_0x3e9bec,_0x1a5602,_0x5f4fd5-0x1,this['tilesize']);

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

},'loadLevel':function(_0x425392){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x5dc8a7=0x0;
_0x5dc8a7<_0x425392['entities']['length'];
_0x5dc8a7++){
var _0x5d216a=_0x425392['entities'][_0x5dc8a7];
this['spawnEntity'](_0x5d216a['type'],_0x5d216a['x'],_0x5d216a['y'],_0x5d216a['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x5dc8a7=0x0;
_0x5dc8a7<_0x425392['layer']['length'];
_0x5dc8a7++)if(_0x5d216a=_0x425392['layer'][_0x5dc8a7],'collision'==_0x5d216a['name'])this['collisionMap']=new ig['CollisionMap'](_0x5d216a['tilesize'],_0x5d216a['data']);
else{
var _0x101cfd=new ig['BackgroundMap'](_0x5d216a['tilesize'],_0x5d216a['data'],_0x5d216a['tilesetName']);
_0x101cfd['anims']=this['backgroundAnims'][_0x5d216a['tilesetName']]||{

},_0x101cfd['repeat']=_0x5d216a['repeat'],_0x101cfd['distance']=_0x5d216a['distance'],_0x101cfd['foreground']=!!_0x5d216a['foreground'],_0x101cfd['preRender']=!!_0x5d216a['preRender'],_0x101cfd['name']=_0x5d216a['name'],this['backgroundMaps']['push'](_0x101cfd);

}for(_0x5dc8a7=0x0;
_0x5dc8a7<this['entities']['length'];
_0x5dc8a7++)this['entities'][_0x5dc8a7]['ready']();

},'loadLevelDeferred':function(_0x515726){
this['_levelToLoad']=_0x515726;

},'getMapByName':function(_0x4acad0){
if('collision'==_0x4acad0)return this['collisionMap'];
for(var _0x3cc0bc=0x0;
_0x3cc0bc<this['backgroundMaps']['length'];
_0x3cc0bc++)if(this['backgroundMaps'][_0x3cc0bc]['name']==_0x4acad0)return this['backgroundMaps'][_0x3cc0bc];
return null;

},'getEntityByName':function(_0x481211){
return this['namedEntities'][_0x481211];

},'getEntitiesByType':function(_0x30a88f){
_0x30a88f='string'===typeof _0x30a88f?ig['global'][_0x30a88f]:_0x30a88f;
for(var _0x505e18=[],_0x11903d=0x0;
_0x11903d<this['entities']['length'];
_0x11903d++){
var _0x2582a8=this['entities'][_0x11903d];
_0x2582a8 instanceof _0x30a88f&&!_0x2582a8['_killed']&&_0x505e18['push'](_0x2582a8);

}return _0x505e18;

},'spawnEntity':function(_0x2e851e,_0x56502d,_0x39a3c9,_0x558043){
var _0x5bec55='string'===typeof _0x2e851e?ig['global'][_0x2e851e]:_0x2e851e;
if(!_0x5bec55)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x2e851e;
return _0x2e851e=new _0x5bec55(_0x56502d,_0x39a3c9,_0x558043||{

}),this['entities']['push'](_0x2e851e),_0x2e851e['name']&&(this['namedEntities'][_0x2e851e['name']]=_0x2e851e),_0x2e851e;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x508ddf){
_0x508ddf['name']&&delete this['namedEntities'][_0x508ddf['name']],_0x508ddf['_killed']=!0x0,_0x508ddf['type']=ig['Entity']['TYPE']['NONE'],_0x508ddf['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x508ddf['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x508ddf);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x5bc4f4=0x0;
_0x5bc4f4<this['_deferredKill']['length'];
_0x5bc4f4++)this['_deferredKill'][_0x5bc4f4]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x5bc4f4]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x5a4c55 in this['backgroundAnims']){
var _0x5bc4f4=this['backgroundAnims'][_0x5a4c55],_0x5f407e;
for(_0x5f407e in _0x5bc4f4)_0x5bc4f4[_0x5f407e]['update']();

}
},'updateEntities':function(){
for(var _0x2715ba=0x0;
_0x2715ba<this['entities']['length'];
_0x2715ba++){
var _0x5dc978=this['entities'][_0x2715ba];
_0x5dc978['_killed']||_0x5dc978['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x154650;
for(_0x154650=0x0;
_0x154650<this['backgroundMaps']['length'];
_0x154650++){
var _0x4b4bc7=this['backgroundMaps'][_0x154650];
if(_0x4b4bc7['foreground'])break;
_0x4b4bc7['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x4b4bc7['draw']();

}this['drawEntities']();
for(_0x154650;
_0x154650<this['backgroundMaps']['length'];
_0x154650++)_0x4b4bc7=this['backgroundMaps'][_0x154650],_0x4b4bc7['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x4b4bc7['draw']();

},'drawEntities':function(){
for(var _0xb16451=0x0;
_0xb16451<this['entities']['length'];
_0xb16451++)this['entities'][_0xb16451]['draw']();

},'checkEntities':function(){
for(var _0x470c7c={

},_0x1080f5=0x0;
_0x1080f5<this['entities']['length'];
_0x1080f5++){
var _0x33c55e=this['entities'][_0x1080f5];
if(!(_0x33c55e['type']==ig['Entity']['TYPE']['NONE']&&_0x33c55e['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x33c55e['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x8acec8={

},_0x211a75=Math['floor'](_0x33c55e['pos']['y']/this['cellSize']),_0x51fc02=Math['floor']((_0x33c55e['pos']['x']+_0x33c55e['size']['x'])/this['cellSize'])+0x1,_0x436354=Math['floor']((_0x33c55e['pos']['y']+_0x33c55e['size']['y'])/this['cellSize'])+0x1,_0x46da2d=Math['floor'](_0x33c55e['pos']['x']/this['cellSize']);
_0x46da2d<_0x51fc02;
_0x46da2d++)for(var _0x50f11e=_0x211a75;
_0x50f11e<_0x436354;
_0x50f11e++)if(_0x470c7c[_0x46da2d]){
if(_0x470c7c[_0x46da2d][_0x50f11e]){
for(var _0x17f885=_0x470c7c[_0x46da2d][_0x50f11e],_0x5b0a70=0x0;
_0x5b0a70<_0x17f885['length'];
_0x5b0a70++)_0x33c55e['touches'](_0x17f885[_0x5b0a70])&&!_0x8acec8[_0x17f885[_0x5b0a70]['id']]&&(_0x8acec8[_0x17f885[_0x5b0a70]['id']]=!0x0,ig['Entity']['checkPair'](_0x33c55e,_0x17f885[_0x5b0a70]));
_0x17f885['push'](_0x33c55e);

}else _0x470c7c[_0x46da2d][_0x50f11e]=[_0x33c55e];

}else _0x470c7c[_0x46da2d]={

},_0x470c7c[_0x46da2d][_0x50f11e]=[_0x33c55e];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x329322,_0x593fbc){
return _0x329322['zIndex']-_0x593fbc['zIndex'];

},'POS_X':function(_0x3e5c06,_0x1b41a6){
return _0x3e5c06['pos']['x']+_0x3e5c06['size']['x']-(_0x1b41a6['pos']['x']+_0x1b41a6['size']['x']);

},'POS_Y':function(_0x39244d,_0x4618ce){
return _0x39244d['pos']['y']+_0x39244d['size']['y']-(_0x4618ce['pos']['y']+_0x4618ce['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.impact')['defines'](function(){
ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x19f862=0x1,_0x36e05a={

};
window['ig']['setAnimation']=function(_0x1b66a5){
var _0x8b596a=_0x19f862++;
_0x36e05a[_0x8b596a]=!0x0;
var _0xdde943=ig['system']['fps']||0x3c;
performance['now']();
var _0x46a08a=function(_0x1b366d){
if(_0x36e05a[_0x8b596a]){
window['requestAnimationFrame'](_0x46a08a);
for(_0x1b66a5();
performance['now']()-_0x1b366d<0x3e8/_0xdde943;
);

}
};
return window['requestAnimationFrame'](_0x46a08a),_0x8b596a;

},window['ig']['clearAnimation']=function(_0x1df36d){
delete _0x36e05a[_0x1df36d];

};

}
}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x17f375=Date['now'](),_0x2cdbbe=(_0x17f375-ig['Timer']['_last'])/0x3e8;
0x0>_0x2cdbbe&&(_0x2cdbbe=0x0),ig['Timer']['time']+=Math['min'](_0x2cdbbe,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x17f375;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['defines'](function(){
ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['mobile'];

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x165797,_0xb685b1){
_0xb685b1['imageSmoothingEnabled']=_0xb685b1['msImageSmoothingEnabled']=_0xb685b1['mozImageSmoothingEnabled']=_0xb685b1['oImageSmoothingEnabled']=!0x1,_0x165797['style']['imageRendering']='-moz-crisp-edges',_0x165797['style']['imageRendering']='-o-crisp-edges',_0x165797['style']['imageRendering']='-webkit-optimize-contrast',_0x165797['style']['imageRendering']='crisp-edges',_0x165797['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x4a623a,_0x410ef5){
_0x410ef5['imageSmoothingEnabled']=_0x410ef5['msImageSmoothingEnabled']=_0x410ef5['mozImageSmoothingEnabled']=_0x410ef5['oImageSmoothingEnabled']=!0x0,_0x4a623a['style']['imageRendering']='',_0x4a623a['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x17cc27=!0x1;
try{
_0x17cc27=window['self']!==window['top'],!0x1===_0x17cc27&&(_0x17cc27=0x0<window['frames']['length']);

}catch(_0x41f7ea){
_0x17cc27=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x4ad262){
var _0x3fe9ae=_0x4ad262['target']['tagName'];
if(!('INPUT'==_0x3fe9ae||'TEXTAREA'==_0x3fe9ae)){
if(_0x3fe9ae='keydown'==_0x4ad262['type']?_0x4ad262['keyCode']:0x2==_0x4ad262['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x17cc27&&0x0>_0x3fe9ae&&window['focus'](),('touchstart'==_0x4ad262['type']||'mousedown'==_0x4ad262['type'])&&this['mousemove'](_0x4ad262),_0x3fe9ae=this['bindings'][_0x3fe9ae])this['actions'][_0x3fe9ae]=!0x0,this['locks'][_0x3fe9ae]||(this['presses'][_0x3fe9ae]=!0x0,this['locks'][_0x3fe9ae]=!0x0),_0x4ad262['stopPropagation'](),_0x4ad262['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0xc5b2bb){
this['parent'](_0xc5b2bb);
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x42b9dd){

}
},'keyup':function(_0x3df325){
this['parent'](_0x3df325);
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x495472){

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x4dc09f,_0x54f5ed){
this['x']=_0x4dc09f||0x0,this['y']=_0x54f5ed||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x4613d8){
return typeof _0x4613d8===this['valType']&&(this['y']=_0x4613d8),this['y'];

},'col':function(_0x537b3b){
return typeof _0x537b3b===this['valType']&&(this['x']=_0x537b3b),this['x'];

},'add':function(_0x592c52){
return _0x592c52 instanceof Vector2?(this['x']+=_0x592c52['x'],this['y']+=_0x592c52['y']):(this['x']+=_0x592c52,this['y']+=_0x592c52),this;

},'sub':function(_0x142c9b){
return _0x142c9b instanceof Vector2?(this['x']-=_0x142c9b['x'],this['y']-=_0x142c9b['y']):(this['x']-=_0x142c9b,this['y']-=_0x142c9b),this;

},'mul':function(_0x1e7317){
return _0x1e7317 instanceof Vector2?(this['x']*=_0x1e7317['x'],this['y']*=_0x1e7317['y']):(this['x']*=_0x1e7317,this['y']*=_0x1e7317),this;

},'div':function(_0x196ac3){
return _0x196ac3 instanceof Vector2?(0x0!=_0x196ac3['x']&&(this['x']/=_0x196ac3['x']),0x0!=_0x196ac3['y']&&(this['y']/=_0x196ac3['y'])):0x0!=_0x196ac3&&(this['x']/=_0x196ac3,this['y']/=_0x196ac3),this;

},'equals':function(_0x3a9cc4){
return this['x']==_0x3a9cc4['x']&&this['y']==_0x3a9cc4['y'];

},'dot':function(_0x96f6eb){
return this['x']*_0x96f6eb['x']+this['y']*_0x96f6eb['y'];

},'cross':function(_0x3bdfd2){
return this['x']*_0x3bdfd2['y']-this['y']*_0x3bdfd2['x'];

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

},'angleTo':function(_0x21fecf){
return Math['acos'](this['dot'](_0x21fecf)/(this['length']()*_0x21fecf['length']()));

},'toArray':function(_0x31c827){
return[this['x'],this['y']]['slice'](0x0,_0x31c827||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x31a9a9,_0xde787c){
return this['x']=_0x31a9a9,this['y']=_0xde787c,this;

},'unit':function(){
var _0x1c185d=this['length']();
if(0x0<_0x1c185d)return new Vector2(this['x']/_0x1c185d,this['y']/_0x1c185d);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0xaad7e5=this['x'];
return this['x']=-this['y'],this['y']=_0xaad7e5,this;

},'turnLeft':function(){
var _0x443991=this['x'];
return this['x']=this['y'],this['y']=-_0x443991,this;

},'rotate':function(_0x59ca8e){
var _0x5568b1=this['clone']();
return this['x']=_0x5568b1['x']*Math['cos'](_0x59ca8e)-_0x5568b1['y']*Math['sin'](_0x59ca8e),this['y']=_0x5568b1['x']*Math['sin'](_0x59ca8e)+_0x5568b1['y']*Math['cos'](_0x59ca8e),this;

}
},Vector2['negative']=function(_0x17a743){
return new Vector2(-_0x17a743['x'],-_0x17a743['y']);

},Vector2['add']=function(_0x3f4c72,_0x278869){
return _0x278869 instanceof Vector2?new Vector2(_0x3f4c72['x']+_0x278869['x'],_0x3f4c72['y']+_0x278869['y']):new Vector2(_0x3f4c72['x']+v,_0x3f4c72['y']+v);

},Vector2['subtract']=function(_0x4058c6,_0x16e5f0){
return _0x16e5f0 instanceof Vector2?new Vector2(_0x4058c6['x']-_0x16e5f0['x'],_0x4058c6['y']-_0x16e5f0['y']):new Vector2(_0x4058c6['x']-v,_0x4058c6['y']-v);

},Vector2['multiply']=function(_0x15121d,_0x4f454c){
return _0x4f454c instanceof Vector2?new Vector2(_0x15121d['x']*_0x4f454c['x'],_0x15121d['y']*_0x4f454c['y']):new Vector2(_0x15121d['x']*v,_0x15121d['y']*v);

},Vector2['divide']=function(_0x3028d0,_0x2075f3){
return _0x2075f3 instanceof Vector2?new Vector2(_0x3028d0['x']/_0x2075f3['x'],_0x3028d0['y']/_0x2075f3['y']):new Vector2(_0x3028d0['x']/v,_0x3028d0['y']/v);

},Vector2['equals']=function(_0x4147f3,_0x50d9dc){
return _0x4147f3['x']==_0x50d9dc['x']&&_0x4147f3['y']==_0x50d9dc['y'];

},Vector2['dot']=function(_0x4e29f4,_0x176612){
return _0x4e29f4['x']*_0x176612['x']+_0x4e29f4['y']*_0x176612['y'];

},Vector2['cross']=function(_0x14d445,_0x1aa6b3){
return _0x14d445['x']*_0x1aa6b3['y']-_0x14d445['y']*_0x1aa6b3['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x4efd31,_0x35a82a,_0x15f09a,_0x465f51){
this['r']=_0x4efd31||0x0,this['g']=_0x35a82a||0x0,this['b']=_0x15f09a||0x0,this['a']=_0x465f51||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x52496b=this['r']['toString'](0x10),_0x34889b=this['g']['toString'](0x10),_0x41626a=this['b']['toString'](0x10);
0x2>_0x52496b['length'];
)_0x52496b='0'+_0x52496b;
for(;
0x2>_0x34889b['length'];
)_0x34889b='0'+_0x34889b;
for(;
0x2>_0x41626a['length'];
)_0x41626a='0'+_0x41626a;
return'#'+_0x52496b+_0x34889b+_0x41626a;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'truenobd','source':'media/fonts/zyzol'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x2ed8ab=document['createElement']('style');
_0x2ed8ab['type']='text/css';
for(var _0x1e5c7e='',_0x2909e5=0x0;
_0x2909e5<this['fonts']['length'];
_0x2909e5++)var _0x4da1cd=this['fonts'][_0x2909e5],_0x1e5c7e=_0x1e5c7e+('@font-face\x20{
font-family:\x20\x27'+_0x4da1cd['name']+'\x27;
src:\x20url(\x27'+_0x4da1cd['source']+'.otf\x27)\x20format(\x27opentype\x27)
}');
_0x2ed8ab['appendChild'](document['createTextNode'](_0x1e5c7e)),document['head']['appendChild'](_0x2ed8ab);

}
},'isValid':function(){
for(var _0x53079c=0x0;
_0x53079c<this['fonts']['length'];
_0x53079c++)if(!this['_isValidName'](this['fonts'][_0x53079c]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x2d16c4){
return-0x1==_0x2d16c4['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x42798d,_0x2cc3c3){
this['onload']=_0x42798d,this['onerror']=_0x2cc3c3;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x274f4e=[],_0x51ad10=0x0;
_0x51ad10<this['fontInfo']['fonts']['length'];
_0x51ad10++){
var _0xa9f00c=new FontFaceObserver(this['fontInfo']['fonts'][_0x51ad10]['name']);
_0x274f4e['push'](_0xa9f00c['load']());

}Promise['all'](_0x274f4e)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x4628b0,_0x326b5e,_0x154d48,_0x132c72){
if(this['JQUERYAVAILABLE'])_0x4628b0['on'](_0x326b5e,_0x154d48);
else _0x4628b0['addEventListener'](_0x326b5e,_0x154d48,_0x132c72);

},'create':function(_0x2b97a4){
return this['JQUERYAVAILABLE']?$('<'+_0x2b97a4+'>'):ig['$new'](_0x2b97a4);

},'getElementByClass':function(_0x18a575){
return this['JQUERYAVAILABLE']?$('.'+_0x18a575):document['getElementsByClassName'](_0x18a575);

},'getElementById':function(_0x6dd6d1){
return this['JQUERYAVAILABLE']?0x0<$(_0x6dd6d1)['length']?$(_0x6dd6d1):null:ig['$'](_0x6dd6d1);

},'appendChild':function(_0x40d384,_0x2f7942){
this['JQUERYAVAILABLE']?_0x40d384['append'](_0x2f7942):_0x40d384['appendChild'](_0x2f7942);

},'appendToBody':function(_0x17bbdc){
this['JQUERYAVAILABLE']?$('body')['append'](_0x17bbdc):document['body']['appendChild'](_0x17bbdc);

},'resize':function(_0x4554b5,_0x33183e,_0x3f8c2c){
if(this['JQUERYAVAILABLE'])_0x4554b5['width'](_0x33183e['toFixed'](0x2)),_0x4554b5['height'](_0x3f8c2c['toFixed'](0x2));
else{
var _0x38c2d8=_0x4554b5['style']['visibility'];
_0x33183e='width:'+_0x33183e['toFixed'](0x2)+'px;
\x20height:'+_0x3f8c2c['toFixed'](0x2)+'px;
',this['attr'](_0x4554b5,'style',_0x33183e),_0x4554b5['style']['visibility']=_0x38c2d8;

}
},'resizeOffsetLeft':function(_0x2f38e2,_0xdbf1fd,_0x554fc6,_0x3db50a){
if(this['JQUERYAVAILABLE'])_0x2f38e2['width'](_0xdbf1fd['toFixed'](0x2)),_0x2f38e2['height'](_0x554fc6['toFixed'](0x2)),_0x2f38e2['css']('left',_0x3db50a);
else{
var _0x389147=_0x2f38e2['style']['visibility'];
_0xdbf1fd='width:'+_0xdbf1fd['toFixed'](0x2)+'px;
\x20height:'+_0x554fc6['toFixed'](0x2)+'px;
\x20left:\x20'+_0x3db50a['toFixed'](0x2)+'px;
',this['attr'](_0x2f38e2,'style',_0xdbf1fd),_0x2f38e2['style']['visibility']=_0x389147;

}
},'resizeOffset':function(_0x30ee3e,_0x536c1f,_0x108261,_0x1df4cd,_0x6db0e5){
if(this['JQUERYAVAILABLE'])_0x30ee3e['width'](_0x536c1f['toFixed'](0x2)),_0x30ee3e['height'](_0x108261['toFixed'](0x2)),_0x30ee3e['css']('left',_0x1df4cd),_0x30ee3e['css']('top',_0x6db0e5);
else{
var _0x1ef8bf=_0x30ee3e['style']['visibility'];
_0x536c1f='width:'+_0x536c1f['toFixed'](0x2)+'px;
\x20height:'+_0x108261['toFixed'](0x2)+'px;
\x20left:\x20'+_0x1df4cd['toFixed'](0x2)+'px;
\x20top:\x20'+_0x6db0e5['toFixed'](0x2)+'px;
',this['attr'](_0x30ee3e,'style',_0x536c1f),_0x30ee3e['style']['visibility']=_0x1ef8bf;

}
},'css':function(_0xf5df24,_0x40d5a5){
if(this['JQUERYAVAILABLE'])_0xf5df24['css'](_0x40d5a5);
else{
var _0x4c489d='',_0x1c0c3b;
for(_0x1c0c3b in _0x40d5a5)_0x4c489d+=_0x1c0c3b+':'+_0x40d5a5[_0x1c0c3b]+';
';
this['attr'](_0xf5df24,'style',_0x4c489d);

}
},'getOffsets':function(_0x325454){
return this['JQUERYAVAILABLE']?(_0x325454=_0x325454['offset'](),{
'left':_0x325454['left'],'top':_0x325454['top']
}):{
'left':_0x325454['offsetLeft'],'top':_0x325454['offsetTop']
};

},'attr':function(_0x887084,_0x27c768,_0x251ace){
if('undefined'===typeof _0x251ace)return this['JQUERYAVAILABLE']?_0x887084['attr'](_0x27c768):_0x887084['getAttribute'](_0x27c768);
this['JQUERYAVAILABLE']?_0x887084['attr'](_0x27c768,_0x251ace):_0x887084['setAttribute'](_0x27c768,_0x251ace);

},'show':function(_0x3fce13){
_0x3fce13&&'undefined'!==typeof _0x3fce13&&(this['JQUERYAVAILABLE']?(_0x3fce13['show'](),_0x3fce13['css']('visibility','visible')):_0x3fce13&&(_0x3fce13['style']?_0x3fce13['style']['visibility']='visible':_0x3fce13[0x0]&&(_0x3fce13[0x0]['style']['visibility']='visible')));

},'hide':function(_0x1aa44f){
_0x1aa44f&&'undefined'!==typeof _0x1aa44f&&(this['JQUERYAVAILABLE']?(_0x1aa44f['hide'](),_0x1aa44f['css']('visibility','hidden')):_0x1aa44f&&(_0x1aa44f['style']?_0x1aa44f['style']['visibility']='hidden':_0x1aa44f[0x0]&&(_0x1aa44f[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x2c2249){
for(var _0x3c7980=window['location']['search']['substring'](0x1)['split']('&'),_0x534516=0x0;
_0x534516<_0x3c7980['length'];
_0x534516++){
var _0x42b778=_0x3c7980[_0x534516]['match'](/([^=]+?)=(.+)/);
if(_0x42b778&&decodeURIComponent(_0x42b778[0x1])==_0x2c2249)return decodeURIComponent(_0x42b778[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x1dc15e=this['getQueryVariable']('device');
if(_0x1dc15e)switch(_0x1dc15e){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x1a9967=this['getQueryVariable']('force-rotate');
if(_0x1a9967)switch(_0x1a9967){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x578,0x578)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x578,0x578)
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
},'init':function(_0xa9c28d){
this['domHandler']=_0xa9c28d;
if('undefined'===typeof _0xa9c28d)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x164727=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x164727['x'],this['mobile']['actualSize']['y']/_0x164727['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x59825b=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x59825b=_0x59825b['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x164727['x']*_0x59825b,this['mobile']['actualSize']['y']=_0x164727['y']*_0x59825b,this['scaleRatioMultiplier']['x']=_0x59825b,this['scaleRatioMultiplier']['y']=_0x59825b;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x164727=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x164727['x'],this['desktop']['actualSize']['y']/_0x164727['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x59825b=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x59825b=_0x59825b['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x164727['x']*_0x59825b,this['desktop']['actualSize']['y']=_0x164727['y']*_0x59825b,this['scaleRatioMultiplier']['x']=_0x59825b,this['scaleRatioMultiplier']['y']=_0x59825b);

},'resizeLayers':function(){
for(var _0x1d4820=0x0;
_0x1d4820<this['coreDivsToResize']['length'];
_0x1d4820++){
var _0x49ea2f=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x1d4820]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x224ecc=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x59bead=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x224ecc&&(_0x224ecc=0x0),0x0>_0x59bead&&(_0x59bead=0x0),ig['domHandler']['resizeOffset'](_0x49ea2f,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x224ecc,_0x59bead);
var _0x508539=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x49ea2f,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x508539=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x224ecc=Math['min'](_0x508539['x'],_0x508539['y']),_0x508539=this['mobile']['actualResolution']['y']*_0x224ecc,_0x2b4932=this['mobile']['actualResolution']['x']*_0x224ecc,_0x224ecc=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x508539/0x2),_0x59bead=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x2b4932/0x2);
0x0>_0x224ecc&&(_0x224ecc=0x0),0x0>_0x59bead&&(_0x59bead=0x0),ig['domHandler']['resizeOffset'](_0x49ea2f,Math['floor'](_0x508539),Math['floor'](_0x2b4932),_0x224ecc,_0x59bead);

}
}
}else ig['domHandler']['resize'](_0x49ea2f,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x49ea2f,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x224ecc=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x59bead=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x224ecc&&(_0x224ecc=0x0),0x0>_0x59bead&&(_0x59bead=0x0),ig['domHandler']['resizeOffset'](_0x49ea2f,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x224ecc,_0x59bead));

}for(var _0x841372 in this['adsToResize'])_0x1d4820=ig['domHandler']['getElementById']('#'+_0x841372),_0x49ea2f=ig['domHandler']['getElementById']('#'+_0x841372+'-Box'),_0x508539=(window['innerWidth']-this['adsToResize'][_0x841372]['box-width'])/0x2+'px',_0x224ecc=(window['innerHeight']-this['adsToResize'][_0x841372]['box-height'])/0x2+'px',_0x1d4820&&ig['domHandler']['css'](_0x1d4820,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x49ea2f&&ig['domHandler']['css'](_0x49ea2f,{
'left':_0x508539,'top':_0x224ecc
});
_0x1d4820=ig['domHandler']['getElementById']('#canvas'),_0x49ea2f=ig['domHandler']['getOffsets'](_0x1d4820),_0x1d4820=_0x49ea2f['left'],_0x49ea2f=_0x49ea2f['top'],_0x508539=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x841372 in this['dynamicClickableEntityDivs']){
_0x224ecc=ig['domHandler']['getElementById']('#'+_0x841372);
if(ig['ua']['mobile']){
var _0x2b4932=this['dynamicClickableEntityDivs'][_0x841372]['entity_pos_x'],_0x42ad0d=this['dynamicClickableEntityDivs'][_0x841372]['entity_pos_y'],_0x4b25f1=this['dynamicClickableEntityDivs'][_0x841372]['width'],_0x59bead=this['dynamicClickableEntityDivs'][_0x841372]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x2b4932=Math['floor'](_0x1d4820+_0x2b4932*this['scaleRatioMultiplier']['x'])+'px',_0x42ad0d=Math['floor'](_0x49ea2f+_0x42ad0d*this['scaleRatioMultiplier']['y'])+'px',_0x4b25f1=Math['floor'](_0x4b25f1*this['scaleRatioMultiplier']['x'])+'px',_0x59bead=Math['floor'](_0x59bead*this['scaleRatioMultiplier']['y'])+'px'):(_0x2b4932=Math['floor'](_0x2b4932*this['sizeRatio']['x'])+'px',_0x42ad0d=Math['floor'](_0x42ad0d*this['sizeRatio']['y'])+'px',_0x4b25f1=Math['floor'](_0x4b25f1*this['sizeRatio']['x'])+'px',_0x59bead=Math['floor'](_0x59bead*this['sizeRatio']['y'])+'px');

}else _0x2b4932=this['dynamicClickableEntityDivs'][_0x841372]['entity_pos_x'],_0x42ad0d=this['dynamicClickableEntityDivs'][_0x841372]['entity_pos_y'],_0x4b25f1=this['dynamicClickableEntityDivs'][_0x841372]['width'],_0x59bead=this['dynamicClickableEntityDivs'][_0x841372]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x2b4932=Math['floor'](_0x2b4932*this['sizeRatio']['x'])+'px',_0x42ad0d=Math['floor'](_0x42ad0d*this['sizeRatio']['y'])+'px',_0x4b25f1=Math['floor'](_0x4b25f1*this['sizeRatio']['x'])+'px',_0x59bead=Math['floor'](_0x59bead*this['sizeRatio']['y'])+'px'):(_0x2b4932=Math['floor'](_0x1d4820+_0x2b4932*this['scaleRatioMultiplier']['x'])+'px',_0x42ad0d=Math['floor'](_0x49ea2f+_0x42ad0d*this['scaleRatioMultiplier']['y'])+'px',_0x4b25f1=Math['floor'](_0x4b25f1*this['scaleRatioMultiplier']['x'])+'px',_0x59bead=Math['floor'](_0x59bead*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x224ecc,{
'float':'left','position':'absolute','left':_0x2b4932,'top':_0x42ad0d,'width':_0x4b25f1,'height':_0x59bead,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x841372]['font-size']&&ig['domHandler']['css'](_0x224ecc,{
'font-size':this['dynamicClickableEntityDivs'][_0x841372]['font-size']*_0x508539+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x1285b4=!0x1,_0x1285b4=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x31199c=this['domHandler']['getElementById']('#orientate'),_0x49820c=this['domHandler']['getElementById']('#game');
_0x1285b4?(this['domHandler']['show'](_0x31199c),this['domHandler']['hide'](_0x49820c)):(this['domHandler']['show'](_0x49820c),this['domHandler']['hide'](_0x31199c));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x28a876 in this['adsToResize']){
var _0x519255=ig['domHandler']['getElementById']('#'+_0x28a876),_0xe1121=ig['domHandler']['getElementById']('#'+_0x28a876+'-Box'),_0x1c04ba=(window['innerWidth']-this['adsToResize'][_0x28a876]['box-width'])/0x2+'px',_0x3c0c96=(window['innerHeight']-this['adsToResize'][_0x28a876]['box-height'])/0x2+'px';
_0x519255&&ig['domHandler']['css'](_0x519255,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0xe1121&&ig['domHandler']['css'](_0xe1121,{
'left':_0x1c04ba,'top':_0x3c0c96
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x18315e){
return _0x18315e['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x2a4ce1){
return _0x2a4ce1['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x505add){
return _0x505add['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['ontouchmove']=function(_0x3aff75){
window['scrollTo'](0x0,0x1),_0x3aff75['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x4799ab=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x328deb='ontouchstart'in document['documentElement'];
if(_0x4799ab&&_0x328deb){
var _0x23e3f4=_0x4799ab=!0x1,_0xa21b21=0x0,_0x5405cc=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x4799ab=!0x0);

}catch(_0xb8d965){

}try{
if(_0x4799ab)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x92f615){

}_0x4799ab=document['head']||document['body'],_0x328deb=document['createElement']('style'),_0x328deb['type']='text/css',_0x328deb['styleSheet']?_0x328deb['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x328deb['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x4799ab['appendChild'](_0x328deb);
try{
addEventListener('test',null,{
get 'passive'(){
_0x23e3f4=!0x0;

}
});

}catch(_0x24f8b9){

}document['addEventListener']('touchstart',function(_0x172da4){
0x1===_0x172da4['touches']['length']&&(_0xa21b21=_0x172da4['touches'][0x0]['clientY'],_0x5405cc=0x0===window['pageYOffset']);

},!!_0x23e3f4&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x998896){
var _0x454693;
if(_0x454693=_0x5405cc){
_0x5405cc=!0x1,_0x454693=_0x998896['touches'][0x0]['clientY'];
var _0x899458=_0x454693-_0xa21b21;
_0x454693=(_0xa21b21=_0x454693,0x0<_0x899458);

}if(_0x454693)return _0x998896['preventDefault']();

},!!_0x23e3f4&&{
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
},'run':function(_0x2c27a8,_0xfaa87c){
if(this['apiAvailable'][_0x2c27a8])this['apiAvailable'][_0x2c27a8](_0xfaa87c);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x260e8d){
this['debug']&&console['log']('play\x20sound\x20',_0x260e8d);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x4c825c){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x4c825c?this['stayMuteFlag']=!0x0:_0x4c825c&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x59463a){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x59463a?this['stayMuteFlag']=!0x1:_0x59463a&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x4d68f5,_0x3971e1){
this['parent'](_0x4d68f5,_0x3971e1);
for(var _0x2e3a11 in _0x4d68f5)this['soundList'][_0x2e3a11]=_0x2e3a11,ig['music']['add'](_0x4d68f5[_0x2e3a11]['path']+'.*',_0x2e3a11);
_0x3971e1&&_0x3971e1['loop']&&(ig['music']['loop']=_0x3971e1['loop']);

},'play':function(_0x2c63f7){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x2c63f7?ig['music']['play'](_0x2c63f7):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x3d16ea){
console['log']('impactmusic:',_0x3d16ea),ig['music']['volume']=0x0>_0x3d16ea?0x0:isNaN(_0x3d16ea)?0x1:0x1<_0x3d16ea?0x1:_0x3d16ea;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x1664ae){
this['parent'](_0x1664ae),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x210009){
this['parent'](_0x210009),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x16e46b,_0x2051ed){
this['parent'](_0x16e46b,_0x2051ed);
for(var _0x18137f in _0x16e46b){
var _0x4901e4=new ig['Sound'](_0x16e46b[_0x18137f]['path']+'.*');
this['soundList'][_0x18137f]=_0x4901e4;

}
},'play':function(_0x168598){
this['stayMuteFlag']||('object'===typeof _0x168598?(console['log'](_0x168598+'\x20exists'),_0x168598['play']()):'string'===typeof _0x168598&&this['soundList'][_0x168598]['play']());

},'stop':function(_0x5152b2){
this['parent'](_0x5152b2),_0x5152b2['stop']();

},'volume':function(_0x4f8e7a){
ig['soundManager']['volume']=0x0>_0x4f8e7a?0x0:isNaN(_0x4f8e7a)?0x1:0x1<_0x4f8e7a?0x1:_0x4f8e7a;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0xafacbc){
this['parent'](_0xafacbc),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x21bdc1){
this['parent'](_0x21bdc1),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x4b8710,_0x1455ad){
this['parent'](_0x4b8710,_0x1455ad);
for(var _0x1bd91c in _0x4b8710){
var _0x48b3ed=_0x4b8710[_0x1bd91c]['path'],_0x48b3ed=new Howl({
'src':[_0x48b3ed+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x48b3ed+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x1bd91c]=_0x48b3ed;

}
},'play':function(_0x18650a){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x18650a?_0x18650a['play']():'string'===typeof _0x18650a&&this['soundList'][_0x18650a]['play']());

},'stop':function(_0x2ab4c9){
this['parent'](_0x2ab4c9),'object'===typeof _0x2ab4c9?_0x2ab4c9['stop']():'string'===typeof _0x2ab4c9&&this['soundList'][_0x2ab4c9]['stop']();

},'volume':function(_0x7aff30){
for(var _0x4b6854 in this['soundList']){
if(0x0>_0x7aff30){
this['soundList'][_0x4b6854]['volume'](0x0);
break;

}isNaN(_0x7aff30)?this['soundList'][_0x4b6854]['volume'](0x1):0x1<_0x7aff30?this['soundList'][_0x4b6854]['volume'](0x1):this['soundList'][_0x4b6854]['volume'](_0x7aff30);

}
},'getVolume':function(){
for(var _0x28a032 in this['soundList'])return this['soundList'][_0x28a032]['volume']();

},'mute':function(_0x7d4fa5){
this['parent'](_0x7d4fa5),Howler['mute'](!0x0);

},'unmute':function(_0x556517){
this['parent'](_0x556517),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x1241f3,_0x25c298){
this['parent'](_0x1241f3,_0x25c298);
for(var _0x58f6aa in _0x1241f3){
var _0xb5ea62=_0x1241f3[_0x58f6aa]['path'],_0xb5ea62=new Howl({
'src':[_0xb5ea62+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0xb5ea62+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x58f6aa]=_0xb5ea62;

}
},'play':function(_0x5a2f1f){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x5a2f1f)this['bgmPlaying']=!0x0,_0x5a2f1f['play']();
else{
if('string'===typeof _0x5a2f1f)this['bgmPlaying']=!0x0,this['soundList'][_0x5a2f1f]['play']();
else for(var _0x10f566 in this['soundList']){
this['soundList'][_0x10f566]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x4c3786){
this['parent'](_0x4c3786);
if(this['bgmPlaying']){
for(var _0x3847b7 in this['soundList'])this['soundList'][_0x3847b7]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x73ee84){
console['log']('howler',_0x73ee84);
for(var _0x18953c in this['soundList']){
if(0x0>_0x73ee84){
this['soundList'][_0x18953c]['volume'](0x0);
break;

}isNaN(_0x73ee84)?this['soundList'][_0x18953c]['volume'](0x1):0x1<_0x73ee84?this['soundList'][_0x18953c]['volume'](0x1):this['soundList'][_0x18953c]['volume'](_0x73ee84);

}
},'getVolume':function(){
for(var _0x536ef7 in this['soundList'])return this['soundList'][_0x536ef7]['volume']();

},'mute':function(_0x3ccfc1){
this['parent'](_0x3ccfc1),Howler['mute'](!0x0);

},'unmute':function(_0x377c01){
this['parent'](_0x377c01),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x3ba328,_0x174906){
this['parent'](_0x3ba328,_0x174906);
for(var _0x38e442 in _0x3ba328){
this['soundList'][_0x38e442]=_0x38e442;
var _0x1c004a=_0x3ba328[_0x38e442]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x1c004a+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x1c004a+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x3ba328[_0x38e442]['startMp3'],'end':_0x3ba328[_0x38e442]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x4801d4){
console['log']('jukebox:',_0x4801d4),0x0>=_0x4801d4?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x4801d4)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x4801d4?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x4801d4);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x4bf73a){
this['parent'](_0x4bf73a),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x549e35){
this['parent'](_0x549e35),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x599530){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x1f70db){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x503764){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x599530));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x599530,this['initWebAudio'](_0x599530));

},'initWebAudio':function(_0x5d408a){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x4dfa9c='start',_0x3b0159='stop',_0x426be7=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x426be7['start']&&(_0x4dfa9c='noteOn'),this['webaudio']['compatibility']['start']=_0x4dfa9c,'function'!==typeof _0x426be7['stop']&&(_0x3b0159='noteOff'),this['webaudio']['compatibility']['stop']=_0x3b0159;
for(var _0x4c1d6f in _0x5d408a){
this['soundList'][_0x4c1d6f]=_0x4c1d6f;
var _0x3b0159=_0x5d408a[_0x4c1d6f]['path'],_0x4dfa9c=_0x3b0159+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x2fc904=_0x3b0159+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x2fc904=_0x4dfa9c):(_0x3b0159=navigator['userAgent']['toLowerCase'](),-0x1!=_0x3b0159['indexOf']('safari')&&-0x1>=_0x3b0159['indexOf']('chrome')&&(_0x2fc904=_0x4dfa9c),_0x3b0159['indexOf']('win64')&&(_0x2fc904=_0x4dfa9c));
var _0x43c86f=new XMLHttpRequest();
_0x43c86f['open']('GET',_0x2fc904,!0x0),_0x43c86f['responseType']='arraybuffer',_0x43c86f['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x43c86f['response'],function(_0xe75912){
this['webaudio']['buffer']=_0xe75912,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x2fc904+'\x22.');

});

}['bind'](this),_0x43c86f['send']();
if(0x4==_0x43c86f['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0xb40efa){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x5d408a));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x16543e=function(){
var _0x2f0841=webaudio['context'],_0x2bf47e=_0x2f0841['createBuffer'](0x1,0x1,0x5622),_0x1d42e1=_0x2f0841['createBufferSource']();
_0x1d42e1['buffer']=_0x2bf47e,_0x1d42e1['connect'](_0x2f0841['destination']),'undefined'===typeof _0x1d42e1['start']?_0x1d42e1['noteOn'](0x0):_0x1d42e1['start'](0x0),setTimeout(function(){
(_0x1d42e1['playbackState']===_0x1d42e1['PLAYING_STATE']||_0x1d42e1['playbackState']===_0x1d42e1['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x16543e,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x16543e,!0x1);

}
},'initHTML5Audio':function(_0x25371d){
if(this['useHTML5Audio']&&this['audio']){
var _0x3d4da7=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x3d4da7['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x3d4da7['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x3d4da7['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x3d4da7['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x3d4da7['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x3d4da7['canPlayType']('audio/x-m4a;
')||_0x3d4da7['canPlayType']('audio/m4a;
')||_0x3d4da7['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x3d4da7['canPlayType']('audio/x-mp4;
')||_0x3d4da7['canPlayType']('audio/mp4;
')||_0x3d4da7['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x3d4da7['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x1cb7c7 in _0x25371d){
this['soundList'][_0x1cb7c7]=_0x1cb7c7;
var _0x50106c=_0x25371d[_0x1cb7c7]['path'],_0x3d4da7=_0x50106c+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x50106c=_0x50106c+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x7b81f9=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x7b81f9=_0x3d4da7:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x7b81f9=_0x50106c);
if(_0x7b81f9){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x7b81f9=_0x50106c):(_0x25371d=navigator['userAgent']['toLowerCase'](),-0x1!=_0x25371d['indexOf']('safari')&&-0x1>=_0x25371d['indexOf']('chrome')&&(_0x7b81f9=_0x50106c)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x7b81f9,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x7b81f9,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x3ccf92=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x3ccf92,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x3ccf92,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x3aa629,_0x53f29a){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x53f29a&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x4ac13d='start',_0x3e9db3='stop',_0x57013b=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x57013b['start']&&(_0x4ac13d='noteOn'),this['webaudio']['compatibility']['start']=_0x4ac13d,'function'!==typeof _0x57013b['stop']&&(_0x3e9db3='noteOff'),this['webaudio']['compatibility']['stop']=_0x3e9db3,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x29f604){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x3aa629||isNaN(_0x3aa629))_0x3aa629=0x0,this['pausedTime']&&(_0x3aa629=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x3aa629,this['webaudio']['buffer']['duration']-_0x3aa629),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x3aa629));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x3aa629);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x2a6d91=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x3aa629)&&(_0x3aa629=0x0,this['pausedTime']&&(_0x3aa629=this['pausedTime'])),_0x4ac13d=this['_duration']-_0x3aa629,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x424407=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x424407;

}this['play']();

}['bind'](this),0x3e8*_0x4ac13d+this['playDelay']),0x4===_0x2a6d91['readyState']||!_0x2a6d91['readyState']&&navigator['isCocoonJS'])_0x2a6d91['readyState']=0x4,_0x2a6d91['currentTime']=_0x3aa629,_0x2a6d91['muted']=this['muteFlag']||_0x2a6d91['muted'],_0x2a6d91['volume']=this['_volume'],setTimeout(function(){
_0x2a6d91['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x3e8037=function(){
typeof('function'==this['play'])&&(this['play'](),_0x2a6d91['removeEventListener']('canplaythrough',_0x3e8037,!0x1));

}['bind'](this);
_0x2a6d91['addEventListener']('canplaythrough',_0x3e8037,!0x1);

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
var _0x3cd338=this['audio'];
0x4==_0x3cd338['readyState']&&(this['pausedTime']=_0x3cd338['currentTime'],_0x3cd338['currentTime']=0x0,_0x3cd338['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0xf5bf3f){
if(isNaN(_0xf5bf3f)||null==_0xf5bf3f)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0xf5bf3f,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x1b85d2){
this['parent'](_0x1b85d2),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x4df777){
this['parent'](_0x4df777),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-info')['defines'](function(){
SoundInfo=ig['Class']['extend']({
'FORMATS':{
'OGG':'.ogg','MP3':'.mp3'
},'sfx':{
'staticSound':{
'path':'media/audio/play/static'
},'hide':{
'path':'media/audio/hide'
},'shuffle':{
'path':'media/audio/shuffle'
},'logosplash1':{
'path':'media/audio/opening/logosplash1'
},'logosplash2':{
'path':'media/audio/opening/logosplash2'
},'button':{
'path':'media/audio/button'
},'bark1':{
'path':'media/audio/bark1'
},'bark2':{
'path':'media/audio/bark2'
},'bark3':{
'path':'media/audio/bark3'
}
},'bgm':{
'background':{
'path':'media/audio/bgm','startOgg':0x0,'endOgg':20.458,'startMp3':0x0,'endMp3':20.458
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

},'muteSFX':function(_0x2c206e){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x2c206e);

},'muteBGM':function(_0x20f8c9){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x20f8c9);

},'unmuteSFX':function(_0x2501b1){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x2501b1);

},'unmuteBGM':function(_0xbcf286){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0xbcf286);

},'muteAll':function(_0x378c77){
this['muteSFX'](_0x378c77),this['muteBGM'](_0x378c77);

},'unmuteAll':function(_0x44cc01){
this['unlockWebAudio'](),this['unmuteSFX'](_0x44cc01),this['unmuteBGM'](_0x44cc01);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x4e614e;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x54c3dc=this['bgmPlayer']['jukeboxPlayer'];
if(_0x54c3dc){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x4e614e=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x24bc01=0.1;
ig['ua']['mobile']&&(_0x24bc01=0.115,ig['ua']['android']&&(_0x24bc01=0.45,_0x4e614e&&(_0x24bc01=0.3))),_0x54c3dc['settings']['spritemap']['music']&&(_0x4e614e=_0x54c3dc['settings']['spritemap']['music']['end']-_0x24bc01,_0x54c3dc['getCurrentTime']()>=_0x4e614e&&(_0x4e614e=_0x54c3dc['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x54c3dc['play'](_0x4e614e,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x24bc01)):_0x54c3dc['setCurrentTime'](_0x4e614e)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x4e614e=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x24bc01=0.1,ig['ua']['mobile']&&(_0x24bc01=0.115,ig['ua']['android']&&(_0x24bc01=0.45,_0x4e614e&&(_0x24bc01=0.3))),_0x54c3dc=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x54c3dc=0.05),ig['music']['currentTrack']&&(_0x4e614e=ig['music']['currentTrack']['duration']-_0x24bc01,ig['music']['currentTrack']['currentTime']>=_0x4e614e&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x54c3dc,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x24bc01)):ig['music']['currentTrack']['currentTime']=_0x54c3dc)));

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.visibility-handler')['requires']('plugins.audio.sound-handler')['defines'](function(){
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
var _0x348399=null;
return this['browserPrefixes']['forEach'](function(_0x2a1888){
if(this['getHiddenPropertyName'](_0x2a1888)in document)return _0x348399=_0x2a1888;

}['bind'](this)),_0x348399;

},'getHiddenPropertyName':function(_0x16bf63){
return _0x16bf63?_0x16bf63+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x19bbd1){
return(_0x19bbd1?_0x19bbd1:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x1a66c2){
return _0x1a66c2?_0x1a66c2+'VisibilityState':'visibilityState';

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

},'focus':function(_0x299172){
window['focus']&&_0x299172&&window['focus']();

},'handleDelayedEvent':function(_0x54ad9a){
if(!this['hasView']()||'pause'===_0x54ad9a['type']||'pageHide'===_0x54ad9a['type']||'blur'===_0x54ad9a['type']||'focusout'===_0x54ad9a['type']){
if('blur'===_0x54ad9a['type']||'focusout'===_0x54ad9a['type']){
if(_0x54ad9a['srcElement']&&'text'===_0x54ad9a['srcElement']['type'])return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x54ad9a);

}if('focus'===_0x54ad9a['type']||'focusin'===_0x54ad9a['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x54ad9a);

},'startDelayedEventHandler':function(_0x4aea82){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x589472){
this['handleDelayedEvent'](_0x589472);

}['bind'](this,_0x4aea82),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x4aea82):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x2a4baf){
this['handleDelayedEvent'](_0x2a4baf);

}['bind'](this,_0x4aea82),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x4aea82):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x59e4b5){
this['handleDelayedEvent'](_0x59e4b5);

}['bind'](this,_0x4aea82),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x4aea82);

},'onChange':function(_0x5835c1){
this['startDelayedEventHandler'](_0x5835c1);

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

},'isSet':function(_0x5abab8){
return null!==this['get'](_0x5abab8);

},'initUnset':function(_0x42fbaf,_0x3e75e0){
null===this['get'](_0x42fbaf)&&this['set'](_0x42fbaf,_0x3e75e0);

},'get':function(_0x27d95){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x27d95));

}catch(_0x39e736){
return window['localStorage']['getItem'](_0x27d95);

}
},'getInt':function(_0xf27b77){
return~~this['get'](_0xf27b77);

},'getFloat':function(_0x448f16){
return parseFloat(this['get'](_0x448f16));

},'getBool':function(_0x44e137){
return!!this['get'](_0x44e137);

},'key':function(_0x254a28){
return this['isCapable']()?window['localStorage']['key'](_0x254a28):null;

},'set':function(_0x2c51ed,_0x3cef46){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x2c51ed,JSON['stringify'](_0x3cef46));

}catch(_0x14678c){
console['log'](_0x14678c);

}
},'setHighest':function(_0x3cbb76,_0x35ac95){
_0x35ac95>this['getFloat'](_0x3cbb76)&&this['set'](_0x3cbb76,_0x35ac95);

},'remove':function(_0x527b6d){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x527b6d);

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
for(var _0x57f9b3 in this['bindings']){
this[_0x57f9b3]=_0x57f9b3;
for(var _0x1e342f=0x0;
_0x1e342f<this['bindings'][_0x57f9b3]['length'];
_0x1e342f++)ig['input']['bind'](this['bindings'][_0x57f9b3][_0x1e342f],_0x57f9b3);

}
},'getLast':function(){
return this['pos'];

},'getPos':function(){
var _0x5796e3=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']);
return this['pos']['set'](ig['input']['mouse']['x']*_0x5796e3/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']*_0x5796e3/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']),this['pos']['clone']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'jump':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'moveright':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'moveleft':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'shoot':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x143184 in this['bindings']){
this[_0x143184]=_0x143184;
for(var _0xb45108=0x0;
_0xb45108<this['bindings'][_0x143184]['length'];
_0xb45108++)ig['input']['bind'](this['bindings'][_0x143184][_0xb45108],_0x143184);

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
var _0x86c9c8=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x86c9c8&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x86c9c8;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x22608b){
return'object'==typeof _0x22608b?_0x22608b['pressed']:0x1==_0x22608b;

},'buttonDown':function(_0x110472){
if(_0x110472=this['bindings'][_0x110472])this['states'][_0x110472]=!0x0,this['downLocks'][_0x110472]||(this['presses'][_0x110472]=!0x0,this['downLocks'][_0x110472]=!0x0);

},'buttonUp':function(_0x3d56ea){
if((_0x3d56ea=this['bindings'][_0x3d56ea])&&this['downLocks'][_0x3d56ea]&&!this['upLocks'][_0x3d56ea])this['states'][_0x3d56ea]=!0x1,this['releases'][_0x3d56ea]=!0x0,this['upLocks'][_0x3d56ea]=!0x0;

},'clearPressed':function(){
for(var _0x519d1d in this['releases'])this['states'][_0x519d1d]=!0x1,this['downLocks'][_0x519d1d]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x256a22,_0x1c1321){
this['bindings'][_0x256a22]=_0x1c1321;

},'unbind':function(_0x36a05c){
this['releases'][this['bindings'][_0x36a05c]]=!0x0,this['bindings'][_0x36a05c]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x4ddc42){
return this['states'][_0x4ddc42];

},'pressed':function(_0x20c47c){
return this['presses'][_0x20c47c];

},'released':function(_0x41fb5a){
return this['releases'][_0x41fb5a];

},'clamp':function(_0x29d100,_0x13ac39,_0x2045f0){
return _0x29d100<_0x13ac39?_0x13ac39:_0x29d100>_0x2045f0?_0x2045f0:_0x29d100;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x5653a3 in this['bindings']){
for(var _0x539b48=!0x1,_0x58d561=0x0;
_0x58d561<this['list']['length'];
_0x58d561++){
var _0x4686aa=this['list'][_0x58d561];
if(_0x4686aa&&_0x4686aa['buttons']&&this['buttonPressed'](_0x4686aa['buttons'][_0x5653a3])){
_0x539b48=!0x0;
break;

}
}_0x539b48?this['buttonDown'](_0x5653a3):this['buttonUp'](_0x5653a3);

}for(_0x58d561=0x0;
_0x58d561<this['list']['length'];
_0x58d561++)if((_0x4686aa=this['list'][_0x58d561])&&_0x4686aa['axes']){
_0x5653a3=_0x4686aa['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x539b48=_0x4686aa['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x1eeaf9=_0x4686aa['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x4686aa=_0x4686aa['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x5653a3)?0x0:_0x5653a3,this['leftStick']['y']+=isNaN(_0x539b48)?0x0:_0x539b48,this['rightStick']['x']+=isNaN(_0x1eeaf9)?0x0:_0x1eeaf9,this['rightStick']['y']+=isNaN(_0x4686aa)?0x0:_0x4686aa;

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
for(var _0x29ffac in this['bindings'])for(var _0x2e1b20=0x0;
_0x2e1b20<this['bindings'][_0x29ffac]['length'];
_0x2e1b20++)ig['gamepadInput']['bind'](this['bindings'][_0x29ffac][_0x2e1b20],_0x29ffac);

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
for(var _0x59efdf=[],_0x64307a=0x0;
_0x64307a<ig['multitouchInput']['touches']['length'];
_0x64307a++){
var _0x3d0991=ig['multitouchInput']['touches'][_0x64307a];
_0x59efdf['push']({
'x':_0x3d0991['x'],'y':_0x3d0991['y']
});

}return _0x59efdf;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x5892fd){
if(ig['ua']['touchDevice']){
var _0x2e4d72=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2a3d94=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x2e4d72=ig['system']['scale']*(_0x2e4d72/ ig['system']['realWidth']),_0x2a3d94=ig['system']['scale']*(_0x2a3d94/ ig['system']['realHeight']);
if(_0x5892fd['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x5892fd['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x39309c={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x39309c=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x9de473=0x0;
_0x9de473<_0x5892fd['touches']['length'];
_0x9de473++){
var _0x37dbb5=_0x5892fd['touches'][_0x9de473];
_0x37dbb5&&this['touches']['push']({
'x':(_0x37dbb5['clientX']-_0x39309c['left'])/_0x2e4d72,'y':(_0x37dbb5['clientY']-_0x39309c['top'])/_0x2a3d94
});

}
}else this['windowMove'](_0x5892fd);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x18c684){

}
},'touchdown':function(_0x59d5c0){
var _0x5212bb=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x10b8f5=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x5212bb=ig['system']['scale']*(_0x5212bb/ ig['system']['realWidth']),_0x10b8f5=ig['system']['scale']*(_0x10b8f5/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x59d5c0);
else{
if(ig['ua']['touchDevice']&&_0x59d5c0['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x59d5c0['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x4a6932={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4a6932=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x2942cc=0x0;
_0x2942cc<_0x59d5c0['touches']['length'];
_0x2942cc++){
var _0x18b205=_0x59d5c0['touches'][_0x2942cc];
_0x18b205&&this['touches']['push']({
'x':(_0x18b205['clientX']-_0x4a6932['left'])/_0x5212bb,'y':(_0x18b205['clientY']-_0x4a6932['top'])/_0x10b8f5
});

}
}
}
},'touchup':function(_0x42dd3c){
var _0x135a0d=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x135a0d=ig['system']['scale']*(_0x135a0d/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x42dd3c);
else{
this['lastEventUp']=_0x42dd3c;
var _0x1eb9a3={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1eb9a3=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x42dd3c=(_0x42dd3c['changedTouches'][0x0]['clientX']-_0x1eb9a3['left'])/_0x135a0d;
for(_0x135a0d=0x0;
_0x135a0d<this['touches']['length'];
_0x135a0d++)this['touches'][_0x135a0d]['x']>=_0x42dd3c-0x28&&this['touches'][_0x135a0d]['x']<=_0x42dd3c+0x28&&this['touches']['splice'](_0x135a0d,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x348e40){

}
},'windowKeyDown':function(_0x3dd147){
var _0x2c0f03=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x35ab68=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x2c0f03=ig['system']['scale']*(_0x2c0f03/ ig['system']['realWidth']),_0x35ab68=ig['system']['scale']*(_0x35ab68/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x5f06f7={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5f06f7=ig['system']['canvas']['getBoundingClientRect']()),_0x3dd147=_0x3dd147['changedTouches']?_0x3dd147['changedTouches']:[_0x3dd147];
for(var _0x4f79a6=0x0;
_0x4f79a6<_0x3dd147['length'];
++_0x4f79a6){
for(var _0x236a3e=_0x3dd147[_0x4f79a6],_0xb57f42='undefined'!=typeof _0x236a3e['identifier']?_0x236a3e['identifier']:'undefined'!=typeof _0x236a3e['pointerId']?_0x236a3e['pointerId']:0x1,_0x35feb1=(_0x236a3e['clientX']-_0x5f06f7['left'])/_0x2c0f03,_0x236a3e=(_0x236a3e['clientY']-_0x5f06f7['top'])/_0x35ab68,_0x3f1d87=0x0;
_0x3f1d87<this['touches']['length'];
++_0x3f1d87)this['touches'][_0x3f1d87]['identifier']==_0xb57f42&&this['touches']['splice'](_0x3f1d87,0x1);
this['touches']['push']({
'x':_0x35feb1,'y':_0x236a3e,'identifier':_0xb57f42
});

}for(_0x2c0f03=0x0;
_0x2c0f03<this['touches']['length'];
_0x2c0f03++);

}
},'windowKeyUp':function(_0x55beda){
_0x55beda='undefined'!=typeof _0x55beda['identifier']?_0x55beda['identifier']:'undefined'!=typeof _0x55beda['pointerId']?_0x55beda['pointerId']:0x1;
for(var _0x2b5503=0x0;
_0x2b5503<this['touches']['length'];
++_0x2b5503)this['touches'][_0x2b5503]['identifier']==_0x55beda&&this['touches']['splice'](_0x2b5503,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3e077f){

}
},'windowMove':function(_0x4451b5){
var _0x44d10b=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x387962=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x44d10b=ig['system']['scale']*(_0x44d10b/ ig['system']['realWidth']),_0x387962=ig['system']['scale']*(_0x387962/ ig['system']['realHeight']),_0x47eb86={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x47eb86=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0xfc99b7='undefined'!=typeof _0x4451b5['identifier']?_0x4451b5['identifier']:'undefined'!=typeof _0x4451b5['pointerId']?_0x4451b5['pointerId']:0x1,_0x235b1a=0x0;
_0x235b1a<this['touches']['length'];
++_0x235b1a)if(this['touches'][_0x235b1a]['identifier']==_0xfc99b7){
var _0x3b8287=(_0x4451b5['clientY']-_0x47eb86['top'])/_0x387962;
this['touches'][_0x235b1a]['x']=(_0x4451b5['clientX']-_0x47eb86['left'])/_0x44d10b,this['touches'][_0x235b1a]['y']=_0x3b8287;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x428d93){

}
},'clear':function(){
for(var _0x27ed50=0x0;
_0x27ed50<this['released']['length'];
++_0x27ed50)this['released'][_0x27ed50]&&(this['released']['splice'](_0x27ed50,0x1),_0x27ed50--);

},'pollMultitouch':function(_0x318d30){
!this['multitouchCapable']&&0x1<_0x318d30&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x4aa895,_0x33dda3){
for(var _0x1211c1=0x0;
_0x1211c1<_0x33dda3['length'];
_0x1211c1++)for(var _0x1504bc=0x0;
_0x1504bc<_0x4aa895['length'];
_0x1504bc++)_0x4aa895[_0x1504bc]['identifier']===_0x33dda3[_0x1211c1]['identifier']&&(_0x4aa895['splice'](_0x1504bc,0x1),_0x1504bc--);

},'updateSizeProperties':function(){
var _0x5f003b=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x49a630=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x5f003b/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0x49a630/ ig['system']['realHeight']);

},'upgrade':function(_0x4edf53,_0x42c703,_0x5ed191){
var _0xffbef2={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xffbef2=ig['system']['canvas']['getBoundingClientRect']());
for(var _0xcb3e3b=(_0x5ed191['clientX']-_0xffbef2['left'])/this['scaleX'],_0xffbef2=(_0x5ed191['clientY']-_0xffbef2['top'])/this['scaleY'],_0x139b81=0x0;
_0x139b81<_0x4edf53['length'];
_0x139b81++)if(void 0x0!==typeof _0x4edf53[_0x139b81]['identifier']&&void 0x0!==typeof _0x5ed191['identifier']&&_0x5ed191['identifier']===_0x4edf53[_0x139b81]['identifier']){
_0x4edf53['splice'](_0x139b81,0x1),_0x42c703['push']({
'identifier':_0x5ed191['identifier'],'x':_0xcb3e3b,'y':_0xffbef2
});
break;

}
},'updateArray':function(_0x1d99eb,_0x349b57){
var _0x2668ec={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2668ec=ig['system']['canvas']['getBoundingClientRect']());
for(var _0xb22df7=(_0x349b57['clientX']-_0x2668ec['left'])/this['scaleX'],_0x2668ec=(_0x349b57['clientY']-_0x2668ec['top'])/this['scaleY'],_0x392944=0x0;
_0x392944<_0x1d99eb['length'];
_0x392944++)if(void 0x0!==typeof _0x1d99eb[_0x392944]['identifier']&&void 0x0!==typeof _0x349b57['identifier']&&_0x349b57['identifier']===_0x1d99eb[_0x392944]['identifier']){
_0x1d99eb[_0x392944]['x']=_0xb22df7,_0x1d99eb[_0x392944]['y']=_0x2668ec;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x290569,_0xa559b){
null===this['get'](_0x290569)&&this['set'](_0x290569,_0xa559b);

},'set':function(_0x1a45a0,_0xe923e2){
this['tempData'][_0x1a45a0]=JSON['stringify'](_0xe923e2);

},'setHighest':function(_0x4fc9a6,_0x491f98){
_0x491f98>this['getFloat'](_0x4fc9a6)&&this['set'](_0x4fc9a6,_0x491f98);

},'get':function(_0x6d883a){
return'undefined'==typeof this['tempData'][_0x6d883a]?null:JSON['parse'](this['tempData'][_0x6d883a]);

},'getInt':function(_0x2ab6a4){
return~~this['get'](_0x2ab6a4);

},'getFloat':function(_0x27d61a){
return parseFloat(this['get'](_0x27d61a));

},'getBool':function(_0x572991){
return!!this['get'](_0x572991);

},'isSet':function(_0x3aed7a){
return null!==this['get'](_0x3aed7a);

},'remove':function(_0x2077b9){
delete this['tempData'][_0x2077b9];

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

}catch(_0x49001a){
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

},'press':function(_0x511f76){
return ig['input']['pressed'](_0x511f76)||this['gamepad']&&this['gamepad']['press'](_0x511f76)?!0x0:!0x1;

},'held':function(_0x37adcd){
return ig['input']['state'](_0x37adcd)||this['gamepad']&&this['gamepad']['state'](_0x37adcd)?!0x0:!0x1;

},'release':function(_0x3741f2){
return ig['input']['released'](_0x3741f2)||this['gamepad']&&this['gamepad']['released'](_0x3741f2)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x510916,_0x9807d6,_0x27bd6b,_0x54bd3f,_0x51c2aa){
return _0x510916['x']>_0x9807d6+_0x54bd3f||_0x510916['x']<_0x9807d6||_0x510916['y']>_0x27bd6b+_0x51c2aa||_0x510916['y']<_0x27bd6b?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x574228){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x5ad548){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x5ad548):null;

},'storageGet':function(_0x1975cc){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x1975cc):null;

},'storageSet':function(_0x416089,_0x306a40){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x416089,_0x306a40):null;

},'assert':function(_0x2b1f,_0x24c52a,_0x853714){
if(_0x24c52a!==_0x853714)throw'actualValue:'+_0x24c52a+'\x20not\x20equal\x20to\x20testValue:'+_0x853714+'\x20at\x20'+_0x2b1f;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.storage-manager')['requires']('impact.game','plugins.io.io-manager')['defines'](function(){
ig['Game']['prototype']['name']='Wheres-the-puppy',ig['Game']['prototype']['version']='1.0.0',ig['Game']['prototype']['sessionData']={

},ig['Game']['prototype']['initData']=function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'level':0x1,'score':0x0
};

},ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

},ig['Game']['prototype']['loadAll']=function(){
var _0x4c0229=this['storage']['get'](this['storageName']);
if(null===_0x4c0229||'undefined'===typeof _0x4c0229)_0x4c0229=this['initData']();
for(var _0x590120 in _0x4c0229)this['sessionData'][_0x590120]=_0x4c0229[_0x590120];
this['storage']['set'](this['storageName'],_0x4c0229);

},ig['Game']['prototype']['saveAll']=function(){
var _0x116de3=this['storage']['get'](this['storageName']),_0x3e65e9;
for(_0x3e65e9 in _0x116de3)_0x116de3[_0x3e65e9]=this['sessionData'][_0x3e65e9];
this['storage']['set'](this['storageName'],_0x116de3);

},ig['Game']['prototype']['load']=function(_0x272877){
return this['storage']['get'](this['storageName'])[_0x272877];

},ig['Game']['prototype']['save']=function(_0x43f0d9,_0x2fa586){
var _0x5d3ac1=this['storage']['get'](this['storageName']);
_0x5d3ac1[_0x43f0d9]=_0x2fa586,this['storage']['set'](this['storageName'],_0x5d3ac1);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','bgfill':new ig['Image']('media/graphics/sprites/bg-fill.png'),'gameIcon':new ig['Image']('media/graphics/sprites/game-icon.png'),'init':function(_0x5d561a,_0x4d0457){
this['parent'](_0x5d561a,_0x4d0457),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent'](),this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame),this['draw']();

},'tapToStartDiv':function(_0x22aa34){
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

}catch(_0x3d5055){
console['log'](_0x3d5055);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x22aa34&&_0x22aa34();

});

}
},'setupCustomAnimation':function(){
this['animHeight']=this['customAnim']['height'],this['animWidth']=this['customAnim']['width'],this['customAnim']=new ig['Animation'](this['customAnim'],0.025,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7]);

},'animate':function(){
ig['Timer']['step'](),this['customAnim']['update']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,ig['system']['context']['fillStyle']='#85ff9e',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x4ea448=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x276c33=ig['system']['width']/this['bgfill']['width'],_0x32b04e=ig['system']['height']/this['bgfill']['height'],_0x276c33=_0x276c33>_0x32b04e?_0x276c33:_0x32b04e;
ig['responsive']['drawScaledImage'](this['bgfill'],_0x4ea448['x'],_0x4ea448['y'],_0x276c33,_0x276c33,0.5,0.5),this['gameIcon']['draw'](_0x4ea448['x']-this['gameIcon']['width']/0x2,_0x4ea448['y']-this['gameIcon']['height']/0x2-0x12c);
var _0x4ea448=ig['system']['scale'],_0x6c6ce,_0x131d7c;
ig['ua']['mobile']?(_0x276c33=0xb4,_0x32b04e=0x18):(_0x276c33=0xfa,_0x32b04e=0x1e),_0x6c6ce=0.5*ig['system']['width']-_0x276c33/0x2,_0x131d7c=ig['system']['height']/0x2+0x226,ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x6c6ce*_0x4ea448,_0x131d7c*_0x4ea448,_0x276c33*_0x4ea448,_0x32b04e*_0x4ea448),ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](_0x6c6ce*_0x4ea448+_0x4ea448,_0x131d7c*_0x4ea448+_0x4ea448,_0x276c33*_0x4ea448-_0x4ea448-_0x4ea448,_0x32b04e*_0x4ea448-_0x4ea448-_0x4ea448),ig['system']['context']['fillStyle']='#A00A2D',ig['system']['context']['fillRect'](_0x6c6ce*_0x4ea448,_0x131d7c*_0x4ea448,_0x276c33*_0x4ea448*this['_drawStatus'],_0x32b04e*_0x4ea448),ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['font']='16px\x20montserrat',_0x4ea448=_STRINGS['Splash']['Loading'],ig['system']['context']['measureText'](_0x4ea448),ig['system']['context']['font']='bold\x2014px\x20montserrat',ig['system']['context']['fillStyle']='#000000',_0x4ea448=_STRINGS['Splash']['LogoLine1'],ig['system']['context']['measureText'](_0x4ea448),ig['system']['context']['font']='bold\x2012px\x20montserrat',_0x4ea448=_STRINGS['Splash']['LogoLine2'],ig['system']['context']['measureText'](_0x4ea448),ig['system']['context']['font']='bold\x2012px\x20montserrat',this['drawVersion']();

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x44bc86=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x44bc86['save'](),_0x44bc86['textBaseline']='bottom',_0x44bc86['textAlign']='left',_0x44bc86['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x44bc86['fillStyle']=fillStyle||'#ffffff',_0x44bc86['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x44bc86['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x1aecf8){
for(var _0xb37da4=0x0;
_0xb37da4<this['length'];
++_0xb37da4)if(this[_0xb37da4]===_0x1aecf8)return _0xb37da4;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x4fa898=[],_0x3568ec=0x0;
_0x3568ec<this['tweens']['length'];
_0x3568ec++)this['tweens'][_0x3568ec]['update'](),this['tweens'][_0x3568ec]['complete']||_0x4fa898['push'](this['tweens'][_0x3568ec]);
this['tweens']=_0x4fa898;

}
},ig['Entity']['prototype']['tween']=function(_0x42e4de,_0x7f3089,_0x197b6d){
return _0x42e4de=new ig['Tween'](this,_0x42e4de,_0x7f3089,_0x197b6d),this['tweens']['push'](_0x42e4de),_0x42e4de;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x253553=0x0;
_0x253553<this['tweens']['length'];
_0x253553++)this['tweens'][_0x253553]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x3d9504=0x0;
_0x3d9504<this['tweens']['length'];
_0x3d9504++)this['tweens'][_0x3d9504]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x2e1d0e){
for(var _0x29f9f6=0x0;
_0x29f9f6<this['tweens']['length'];
_0x29f9f6++)this['tweens'][_0x29f9f6]['stop'](_0x2e1d0e);

},ig['Tween']=function(_0x58d02d,_0x56b12d,_0x398616,_0x2938cd){
var _0x5b514b={

},_0x467265={

},_0x4a8159={

},_0x30fed2=0x0,_0x4b74ae=!0x1,_0x1fbe17=!0x1,_0x162342=!0x1;
this['duration']=_0x398616,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onUpdate']=this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x2938cd),this['loopNum']=this['loopCount'],this['chain']=function(_0x503364){
_0x162342=_0x503364;

},this['initEnd']=function(_0x296259,_0x37005b,_0x23013b){
if('object'!==typeof _0x37005b[_0x296259])_0x23013b[_0x296259]=_0x37005b[_0x296259];
else{
for(subprop in _0x37005b[_0x296259])_0x23013b[_0x296259]||(_0x23013b[_0x296259]={

}),this['initEnd'](subprop,_0x37005b[_0x296259],_0x23013b[_0x296259]);

}
},this['initStart']=function(_0x4089de,_0x17219a,_0x4d9b0a,_0x139a29){
if('object'!==typeof _0x4d9b0a[_0x4089de])'undefined'!==typeof _0x17219a[_0x4089de]&&(_0x139a29[_0x4089de]=_0x4d9b0a[_0x4089de]);
else{
for(subprop in _0x4d9b0a[_0x4089de])_0x139a29[_0x4089de]||(_0x139a29[_0x4089de]={

}),'undefined'!==typeof _0x17219a[_0x4089de]&&this['initStart'](subprop,_0x17219a[_0x4089de],_0x4d9b0a[_0x4089de],_0x139a29[_0x4089de]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x30fed2=0x0,-0x1==_0x58d02d['tweens']['indexOf'](this)&&_0x58d02d['tweens']['push'](this),_0x1fbe17=!0x0,_0x4b74ae=new ig['Timer']();
for(var _0x2cddd0 in _0x56b12d)this['initEnd'](_0x2cddd0,_0x56b12d,_0x467265);
for(_0x2cddd0 in _0x467265)this['initStart'](_0x2cddd0,_0x467265,_0x58d02d,_0x5b514b),this['initDelta'](_0x2cddd0,_0x4a8159,_0x58d02d,_0x467265);

},this['initDelta']=function(_0x4d2eee,_0x1b4e6c,_0x872083,_0x4ecdf6){
if('object'!==typeof _0x4ecdf6[_0x4d2eee])_0x1b4e6c[_0x4d2eee]=_0x4ecdf6[_0x4d2eee]-_0x872083[_0x4d2eee];
else{
for(subprop in _0x4ecdf6[_0x4d2eee])_0x1b4e6c[_0x4d2eee]||(_0x1b4e6c[_0x4d2eee]={

}),this['initDelta'](subprop,_0x1b4e6c[_0x4d2eee],_0x872083[_0x4d2eee],_0x4ecdf6[_0x4d2eee]);

}
},this['propUpdate']=function(_0x5b0d58,_0x24831d,_0x391c66,_0x46a69d,_0x93b73d){
if('object'!==typeof _0x391c66[_0x5b0d58])_0x24831d[_0x5b0d58]='undefined'!=typeof _0x391c66[_0x5b0d58]?_0x391c66[_0x5b0d58]+_0x46a69d[_0x5b0d58]*_0x93b73d:_0x24831d[_0x5b0d58];
else{
for(subprop in _0x391c66[_0x5b0d58])this['propUpdate'](subprop,_0x24831d[_0x5b0d58],_0x391c66[_0x5b0d58],_0x46a69d[_0x5b0d58],_0x93b73d);

}
},this['propSet']=function(_0x52c0a7,_0x5dc6d8,_0x3754d5){
if('object'!==typeof _0x5dc6d8[_0x52c0a7])_0x3754d5[_0x52c0a7]=_0x5dc6d8[_0x52c0a7];
else{
for(subprop in _0x5dc6d8[_0x52c0a7])_0x3754d5[_0x52c0a7]||(_0x3754d5[_0x52c0a7]={

}),this['propSet'](subprop,_0x5dc6d8[_0x52c0a7],_0x3754d5[_0x52c0a7]);

}
},this['update']=function(){
if(!_0x1fbe17)return!0x1;
if(this['delay']){
if(_0x4b74ae['delta']()<this['delay'])return;
this['delay']=0x0,_0x4b74ae['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x20f2b9=(_0x4b74ae['delta']()+_0x30fed2)/this['duration'],_0x20f2b9=0x1<_0x20f2b9?0x1:_0x20f2b9,_0x145d6a=this['easing'](_0x20f2b9);
for(property in _0x4a8159)this['propUpdate'](property,_0x58d02d,_0x5b514b,_0x4a8159,_0x145d6a);
if(this['onUpdate'])this['onUpdate']();
if(0x1<=_0x20f2b9){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x162342&&_0x162342['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x5b514b)this['propSet'](property,_0x5b514b,_0x58d02d);
_0x30fed2=0x0,_0x4b74ae['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x20f2b9={

},_0x145d6a={

},ig['merge'](_0x20f2b9,_0x467265),ig['merge'](_0x145d6a,_0x5b514b),ig['merge'](_0x5b514b,_0x20f2b9),ig['merge'](_0x467265,_0x145d6a);
for(property in _0x467265)this['initDelta'](property,_0x4a8159,_0x58d02d,_0x467265);
_0x30fed2=0x0,_0x4b74ae['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x4b74ae&&_0x4b74ae['delta']&&(_0x30fed2+=_0x4b74ae['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x4b74ae&&_0x4b74ae['reset']&&_0x4b74ae['reset']();

},this['stop']=function(_0x1ff414){
_0x1ff414&&(this['loop']=this['complete']=this['paused']=!0x1,_0x30fed2+=_0x398616,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x11d5a2){
return _0x11d5a2;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x1b94f6){
return _0x1b94f6*_0x1b94f6;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x3cd5df){
return-_0x3cd5df*(_0x3cd5df-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x548b4a){
return 0x1>(_0x548b4a*=0x2)?0.5*_0x548b4a*_0x548b4a:-0.5*(--_0x548b4a*(_0x548b4a-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x57920e){
return _0x57920e*_0x57920e*_0x57920e;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x331556){
return--_0x331556*_0x331556*_0x331556+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x450fc2){
return 0x1>(_0x450fc2*=0x2)?0.5*_0x450fc2*_0x450fc2*_0x450fc2:0.5*((_0x450fc2-=0x2)*_0x450fc2*_0x450fc2+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x2825c3){
return _0x2825c3*_0x2825c3*_0x2825c3*_0x2825c3;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x39c087){
return-(--_0x39c087*_0x39c087*_0x39c087*_0x39c087-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x2b52eb){
return 0x1>(_0x2b52eb*=0x2)?0.5*_0x2b52eb*_0x2b52eb*_0x2b52eb*_0x2b52eb:-0.5*((_0x2b52eb-=0x2)*_0x2b52eb*_0x2b52eb*_0x2b52eb-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x4ba805){
return _0x4ba805*_0x4ba805*_0x4ba805*_0x4ba805*_0x4ba805;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x14cfc5){
return(_0x14cfc5-=0x1)*_0x14cfc5*_0x14cfc5*_0x14cfc5*_0x14cfc5+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x391c71){
return 0x1>(_0x391c71*=0x2)?0.5*_0x391c71*_0x391c71*_0x391c71*_0x391c71*_0x391c71:0.5*((_0x391c71-=0x2)*_0x391c71*_0x391c71*_0x391c71*_0x391c71+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x30ce83){
return-Math['cos'](_0x30ce83*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x59f62c){
return Math['sin'](_0x59f62c*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x35c451){
return-0.5*(Math['cos'](Math['PI']*_0x35c451)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x1eb3c3){
return 0x0==_0x1eb3c3?0x0:Math['pow'](0x2,0xa*(_0x1eb3c3-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x40072c){
return 0x1==_0x40072c?0x1:-Math['pow'](0x2,-0xa*_0x40072c)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x3ee20d){
return 0x0==_0x3ee20d?0x0:0x1==_0x3ee20d?0x1:0x1>(_0x3ee20d*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x3ee20d-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x3ee20d-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x31ffe6){
return-(Math['sqrt'](0x1-_0x31ffe6*_0x31ffe6)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x50ecd6){
return Math['sqrt'](0x1- --_0x50ecd6*_0x50ecd6);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x455563){
return 0x1>(_0x455563/=0.5)?-0.5*(Math['sqrt'](0x1-_0x455563*_0x455563)-0x1):0.5*(Math['sqrt'](0x1-(_0x455563-=0x2)*_0x455563)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x4f83ab){
var _0x5652de,_0x339f48=0.1,_0x40c540=0.4;
if(0x0==_0x4f83ab)return 0x0;
if(0x1==_0x4f83ab)return 0x1;
return _0x40c540||(_0x40c540=0.3),!_0x339f48||0x1>_0x339f48?(_0x339f48=0x1,_0x5652de=_0x40c540/0x4):_0x5652de=_0x40c540/(0x2*Math['PI'])*Math['asin'](0x1/_0x339f48),-(_0x339f48*Math['pow'](0x2,0xa*(_0x4f83ab-=0x1))*Math['sin'](0x2*(_0x4f83ab-_0x5652de)*Math['PI']/_0x40c540));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x77853b){
var _0x538b67,_0x275be6=0.1,_0x1e147c=0.4;
if(0x0==_0x77853b)return 0x0;
if(0x1==_0x77853b)return 0x1;
return _0x1e147c||(_0x1e147c=0.3),!_0x275be6||0x1>_0x275be6?(_0x275be6=0x1,_0x538b67=_0x1e147c/0x4):_0x538b67=_0x1e147c/(0x2*Math['PI'])*Math['asin'](0x1/_0x275be6),_0x275be6*Math['pow'](0x2,-0xa*_0x77853b)*Math['sin'](0x2*(_0x77853b-_0x538b67)*Math['PI']/_0x1e147c)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x260a27){
var _0x5e28f9,_0x3bef47=0.1,_0x3f9c92=0.4;
if(0x0==_0x260a27)return 0x0;
if(0x1==_0x260a27)return 0x1;
return _0x3f9c92||(_0x3f9c92=0.3),!_0x3bef47||0x1>_0x3bef47?(_0x3bef47=0x1,_0x5e28f9=_0x3f9c92/0x4):_0x5e28f9=_0x3f9c92/(0x2*Math['PI'])*Math['asin'](0x1/_0x3bef47),0x1>(_0x260a27*=0x2)?-0.5*_0x3bef47*Math['pow'](0x2,0xa*(_0x260a27-=0x1))*Math['sin'](0x2*(_0x260a27-_0x5e28f9)*Math['PI']/_0x3f9c92):0.5*_0x3bef47*Math['pow'](0x2,-0xa*(_0x260a27-=0x1))*Math['sin'](0x2*(_0x260a27-_0x5e28f9)*Math['PI']/_0x3f9c92)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x4fb58d){
return _0x4fb58d*_0x4fb58d*(2.70158*_0x4fb58d-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x45fbc1){
return(_0x45fbc1-=0x1)*_0x45fbc1*(2.70158*_0x45fbc1+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x4d0002){
return 0x1>(_0x4d0002*=0x2)?0.5*_0x4d0002*_0x4d0002*(3.5949095*_0x4d0002-2.5949095):0.5*((_0x4d0002-=0x2)*_0x4d0002*(3.5949095*_0x4d0002+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x2c531e){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x2c531e);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x4d7df6){
return(_0x4d7df6/=0x1)<0x1/2.75?7.5625*_0x4d7df6*_0x4d7df6:_0x4d7df6<0x2/2.75?7.5625*(_0x4d7df6-=1.5/2.75)*_0x4d7df6+0.75:_0x4d7df6<2.5/2.75?7.5625*(_0x4d7df6-=2.25/2.75)*_0x4d7df6+0.9375:7.5625*(_0x4d7df6-=2.625/2.75)*_0x4d7df6+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x91be27){
return 0.5>_0x91be27?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x91be27):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x91be27-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x52dbbf,_0x43d1b3){
var _0x1faceb=_0x52dbbf['length']-0x1,_0x25696b=_0x1faceb*_0x43d1b3,_0x4c7d5b=Math['floor'](_0x25696b),_0x925894=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x43d1b3?_0x925894(_0x52dbbf[0x0],_0x52dbbf[0x1],_0x25696b):0x1<_0x43d1b3?_0x925894(_0x52dbbf[_0x1faceb],_0x52dbbf[_0x1faceb-0x1],_0x1faceb-_0x25696b):_0x925894(_0x52dbbf[_0x4c7d5b],_0x52dbbf[_0x4c7d5b+0x1>_0x1faceb?_0x1faceb:_0x4c7d5b+0x1],_0x25696b-_0x4c7d5b);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x2f9d08){
this['standing']=!0x1,_0x2f9d08['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x2f9d08['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x2f9d08['collision']['slope']){
var _0x236fa9=_0x2f9d08['collision']['slope'];
if(0x0<this['bounciness']){
var _0x429456=this['vel']['x']*_0x236fa9['nx']+this['vel']['y']*_0x236fa9['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x236fa9['nx']*_0x429456)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x236fa9['ny']*_0x429456)*this['bounciness'];

}else _0x429456=(this['vel']['x']*_0x236fa9['x']+this['vel']['y']*_0x236fa9['y'])/(_0x236fa9['x']*_0x236fa9['x']+_0x236fa9['y']*_0x236fa9['y']),this['vel']['x']=_0x236fa9['x']*_0x429456,this['vel']['y']=_0x236fa9['y']*_0x429456,_0x236fa9=Math['atan2'](_0x236fa9['x'],_0x236fa9['y']),_0x236fa9>this['slopeStanding']['min']&&_0x236fa9<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x2f9d08['pos']['x'],this['pos']['y']=_0x2f9d08['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x1e59ac){
for(var _0x48980c=0x0;
_0x48980c<this['length'];
++_0x48980c)if(this[_0x48980c]===_0x1e59ac)return _0x48980c;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x59b0c4){
this['_tweens']['push'](_0x59b0c4);

},'remove':function(_0x5e3870){
_0x5e3870=this['_tweens']['indexOf'](_0x5e3870),-0x1!==_0x5e3870&&this['_tweens']['splice'](_0x5e3870,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x23c6ae=0x0,_0x4441aa=null;
_0x23c6ae<this['_tweens']['length'];
)_0x4441aa=this['_tweens'][_0x23c6ae],_0x4441aa['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x4441aa),_0x4441aa['pause']()),_0x23c6ae++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0xe708db=0x0;
_0xe708db<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0xe708db]['resume'](),_0xe708db++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x587e3b,_0xc4fb8a){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x1a9ba2=0x0;
for(_0x587e3b=void 0x0!==_0x587e3b?_0x587e3b:ig['game']['tweens']['now']();
_0x1a9ba2<this['_tweens']['length'];
)this['_tweens'][_0x1a9ba2]['update'](_0x587e3b)||_0xc4fb8a?_0x1a9ba2++:this['_tweens']['splice'](_0x1a9ba2,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x123a2a){
this['_object']=_0x123a2a;

},'to':function(_0x478067,_0x122333){
return this['_valuesEnd']=_0x478067,void 0x0!==_0x122333&&(this['_duration']=_0x122333),this;

},'start':function(_0x583288){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x583288?_0x583288:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x7fef89 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x7fef89]instanceof Array){
if(0x0===this['_valuesEnd'][_0x7fef89]['length'])continue;
this['_valuesEnd'][_0x7fef89]=[this['_object'][_0x7fef89]]['concat'](this['_valuesEnd'][_0x7fef89]);

}void 0x0!==this['_object'][_0x7fef89]&&(this['_valuesStart'][_0x7fef89]=this['_object'][_0x7fef89],!0x1===this['_valuesStart'][_0x7fef89]instanceof Array&&(this['_valuesStart'][_0x7fef89]*=0x1),this['_valuesStartRepeat'][_0x7fef89]=this['_valuesStart'][_0x7fef89]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x1fe0cf=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x1fe0cf,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x449ff1=0x0,_0xeb61ed=this['_chainedTweens']['length'];
_0x449ff1<_0xeb61ed;
_0x449ff1++)this['_chainedTweens'][_0x449ff1]['stop']();

},'delay':function(_0xe96652){
return this['_delayTime']=_0xe96652,this;

},'repeat':function(_0x3a9ec4){
return this['_repeat']=_0x3a9ec4,this;

},'repeatDelay':function(_0x662c9d){
return this['_repeatDelayTime']=_0x662c9d,this;

},'yoyo':function(_0x968f48){
return this['_yoyo']=_0x968f48,this;

},'easing':function(_0xe0cdfb){
return this['_easingFunction']=_0xe0cdfb,this;

},'interpolation':function(_0x4cdd36){
return this['_interpolationFunction']=_0x4cdd36,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x5b72de){
return this['_onStartCallback']=_0x5b72de,this;

},'onUpdate':function(_0x3ee03c){
return this['_onUpdateCallback']=_0x3ee03c,this;

},'onComplete':function(_0xcb94a2){
return this['_onCompleteCallback']=_0xcb94a2,this;

},'onStop':function(_0x59107c){
return this['_onStopCallback']=_0x59107c,this;

},'onPause':function(_0x45cbaa){
return this['_onPauseCallback']=_0x45cbaa,this;

},'onResume':function(_0x23829e){
return this['_onResumeCallback']=_0x23829e,this;

},'update':function(_0x4742cc){
var _0x213c62,_0x4d4778,_0x275315;
if(_0x4742cc<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x4d4778=(_0x4742cc-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x4d4778=0x1<_0x4d4778?0x1:_0x4d4778,_0x275315=this['_easingFunction'](_0x4d4778);
for(_0x213c62 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x213c62]){
var _0x5b632e=this['_valuesStart'][_0x213c62]||0x0,_0x4103b3=this['_valuesEnd'][_0x213c62];
_0x4103b3 instanceof Array?this['_object'][_0x213c62]=this['_interpolationFunction'](_0x4103b3,_0x275315):('string'===typeof _0x4103b3&&(_0x4103b3='+'===_0x4103b3['charAt'](0x0)||'-'===_0x4103b3['charAt'](0x0)?_0x5b632e+parseFloat(_0x4103b3):parseFloat(_0x4103b3)),'number'===typeof _0x4103b3&&(this['_object'][_0x213c62]=_0x5b632e+(_0x4103b3-_0x5b632e)*_0x275315));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x275315);
if(0x1===_0x4d4778){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x213c62 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x213c62]&&(this['_valuesStartRepeat'][_0x213c62]=_valuesStartRepeat[_0x213c62]+parseFloat(_valuesEnd[_0x213c62])),this['_yoyo']&&(_0x4d4778=this['_valuesStartRepeat'][_0x213c62],this['_valuesStartRepeat'][_0x213c62]=this['_valuesEnd'][_0x213c62],this['_valuesEnd'][_0x213c62]=_0x4d4778),this['_valuesStart'][_0x213c62]=this['_valuesStartRepeat'][_0x213c62];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x4742cc+this['_repeatDelayTime']:_0x4742cc+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x4742cc=0x0;
for(_0x213c62=this['_chainedTweens']['length'];
_0x4742cc<_0x213c62;
_0x4742cc++)this['_chainedTweens'][_0x4742cc]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x283441=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x4694d0,_0x1efd55){
var _0x3180ff=_0x4694d0['length']-0x1,_0x13b104=_0x3180ff*_0x1efd55,_0x23039e=Math['floor'](_0x13b104),_0x167be6=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x1efd55?_0x167be6(_0x4694d0[0x0],_0x4694d0[0x1],_0x13b104):0x1<_0x1efd55?_0x167be6(_0x4694d0[_0x3180ff],_0x4694d0[_0x3180ff-0x1],_0x3180ff-_0x13b104):_0x167be6(_0x4694d0[_0x23039e],_0x4694d0[_0x23039e+0x1>_0x3180ff?_0x3180ff:_0x23039e+0x1],_0x13b104-_0x23039e);

},'Bezier':function(_0x4961e0,_0x446961){
for(var _0x52d664=0x0,_0x154b7c=_0x4961e0['length']-0x1,_0x2ed814=Math['pow'],_0x112fd3=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x103db9=0x0;
_0x103db9<=_0x154b7c;
_0x103db9++)_0x52d664+=_0x2ed814(0x1-_0x446961,_0x154b7c-_0x103db9)*_0x2ed814(_0x446961,_0x103db9)*_0x4961e0[_0x103db9]*_0x112fd3(_0x154b7c,_0x103db9);
return _0x52d664;

},'CatmullRom':function(_0x2ba937,_0x3849ea){
var _0x3355fa=_0x2ba937['length']-0x1,_0x280f04=_0x3355fa*_0x3849ea,_0x2ccb87=Math['floor'](_0x280f04),_0x2eb0c9=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x2ba937[0x0]===_0x2ba937[_0x3355fa]?(0x0>_0x3849ea&&(_0x2ccb87=Math['floor'](_0x280f04=_0x3355fa*(0x1+_0x3849ea))),_0x2eb0c9(_0x2ba937[(_0x2ccb87-0x1+_0x3355fa)%_0x3355fa],_0x2ba937[_0x2ccb87],_0x2ba937[(_0x2ccb87+0x1)%_0x3355fa],_0x2ba937[(_0x2ccb87+0x2)%_0x3355fa],_0x280f04-_0x2ccb87)):0x0>_0x3849ea?_0x2ba937[0x0]-(_0x2eb0c9(_0x2ba937[0x0],_0x2ba937[0x0],_0x2ba937[0x1],_0x2ba937[0x1],-_0x280f04)-_0x2ba937[0x0]):0x1<_0x3849ea?_0x2ba937[_0x3355fa]-(_0x2eb0c9(_0x2ba937[_0x3355fa],_0x2ba937[_0x3355fa],_0x2ba937[_0x3355fa-0x1],_0x2ba937[_0x3355fa-0x1],_0x280f04-_0x3355fa)-_0x2ba937[_0x3355fa]):_0x2eb0c9(_0x2ba937[_0x2ccb87?_0x2ccb87-0x1:0x0],_0x2ba937[_0x2ccb87],_0x2ba937[_0x3355fa<_0x2ccb87+0x1?_0x3355fa:_0x2ccb87+0x1],_0x2ba937[_0x3355fa<_0x2ccb87+0x2?_0x3355fa:_0x2ccb87+0x2],_0x280f04-_0x2ccb87);

},'Utils':{
'Linear':function(_0xc71cf2,_0x30d454,_0x4665ed){
return(_0x30d454-_0xc71cf2)*_0x4665ed+_0xc71cf2;

},'Bernstein':function(_0x4cd159,_0x586987){
var _0x112cff=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x112cff(_0x4cd159)/_0x112cff(_0x586987)/_0x112cff(_0x4cd159-_0x586987);

},'Factorial':function(_0x5f6321){
var _0x7b9a=0x1;
if(_0x283441[_0x5f6321])return _0x283441[_0x5f6321];
for(var _0xa002af=_0x5f6321;
0x1<_0xa002af;
_0xa002af--)_0x7b9a*=_0xa002af;
return _0x283441[_0x5f6321]=_0x7b9a;

},'CatmullRom':function(_0x278a6f,_0x1db311,_0x309944,_0x1f705f,_0x1ad2bb){
_0x278a6f=0.5*(_0x309944-_0x278a6f),_0x1f705f=0.5*(_0x1f705f-_0x1db311);
var _0x57a378=_0x1ad2bb*_0x1ad2bb;
return(0x2*_0x1db311-0x2*_0x309944+_0x278a6f+_0x1f705f)*_0x1ad2bb*_0x57a378+(-0x3*_0x1db311+0x3*_0x309944-0x2*_0x278a6f-_0x1f705f)*_0x57a378+_0x278a6f*_0x1ad2bb+_0x1db311;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x408dc0=getQueryVariable('webview');
if(_0x408dc0)switch(_0x408dc0){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x408dc0=getQueryVariable('debug'))switch(_0x408dc0){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x354e14,_0x55b352){
this['game']=_0x354e14,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x55b352);

},'loadLevel':function(_0xe32269){
for(var _0x4bb5ab in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x3395a8=ig['domHandler']['getElementById']('#'+_0x4bb5ab);
ig['domHandler']['hide'](_0x3395a8);

}return this['currentLevel']=_0xe32269,this['game']['loadLevel'](this['levels'][_0xe32269]),!0x0;

},'loadLevelWithoutEntities':function(_0xf16711){
return this['currentLevel']=_0xf16711,this['game']['loadLevelWithoutEntities'](this['levels'][_0xf16711]),!0x0;

},'append':function(_0x6cb8c4){
return newLevels=[],'object'===typeof _0x6cb8c4?(_0x6cb8c4['constructor']===[]['constructor']?newLevels=_0x6cb8c4:newLevels[0x0]=_0x6cb8c4,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x335664){
var _0x395c01=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x335664&&(_0x395c01=i);
return 0x0<=_0x395c01?this['loadLevel'](_0x395c01):!0x1;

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

},'isSet':function(_0x1f1bc7){
return null!==this['get'](_0x1f1bc7);

},'initUnset':function(_0x49668e,_0x2b0273){
null===this['get'](_0x49668e)&&this['set'](_0x49668e,_0x2b0273);

},'get':function(_0x501a8c){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x501a8c));

}catch(_0x2e1f50){
return window['localStorage']['getItem'](_0x501a8c);

}
},'getInt':function(_0x18d73a){
return~~this['get'](_0x18d73a);

},'getFloat':function(_0x391713){
return parseFloat(this['get'](_0x391713));

},'getBool':function(_0x1ecafc){
return!!this['get'](_0x1ecafc);

},'key':function(_0x161d9d){
return this['isCapable']()?window['localStorage']['key'](_0x161d9d):null;

},'set':function(_0x39d9a8,_0x500c01){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x39d9a8,JSON['stringify'](_0x500c01));

}catch(_0x3fcd71){
console['log'](_0x3fcd71);

}
},'setHighest':function(_0x4c12a1,_0x40f08d){
_0x40f08d>this['getFloat'](_0x4c12a1)&&this['set'](_0x4c12a1,_0x40f08d);

},'remove':function(_0x626c89){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x626c89);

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

}catch(_0x4d700a){

}
},'requestFullscreen':function(){
var _0x56b97d=document['documentElement'];
_0x56b97d['requestFullscreen']?_0x56b97d['requestFullscreen']():_0x56b97d['webkitRequestFullscreen']?_0x56b97d['webkitRequestFullscreen']():_0x56b97d['mozRequestFullScreen']?_0x56b97d['mozRequestFullScreen']():_0x56b97d['msRequestFullscreen']?_0x56b97d['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x2234cc){
var _0x5d5e71=ig['Fullscreen']['divs'],_0x168f81;
for(_0x168f81 in _0x5d5e71)_0x5d5e71=ig['domHandler']['getElementById']('#'+_0x168f81),ig['domHandler']['hide'](_0x5d5e71);
return this['parent'](_0x2234cc);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0xb335d5=ig['Fullscreen']['divs'],_0x24936e;
for(_0x24936e in _0xb335d5){
var _0x58dff6=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x331d48=ig['domHandler']['getElementById']('#'+_0x24936e),_0x4eff0c=_0xb335d5[_0x24936e]['entity_pos_x'],_0xa161e1=_0xb335d5[_0x24936e]['entity_pos_y'],_0x1c936c=_0xb335d5[_0x24936e]['width'],_0x45d178=_0xb335d5[_0x24936e]['height'],_0x25346a=ig['domHandler']['getElementById']('#canvas'),_0x21dd23=ig['domHandler']['getOffsets'](_0x25346a);
ig['ua']['mobile']?(_0x25346a=_0x21dd23['left'],_0x21dd23=_0x21dd23['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x4eff0c=Math['floor'](_0x25346a+_0x4eff0c*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xa161e1=Math['floor'](_0x21dd23+_0xa161e1*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x1c936c=Math['floor'](_0x1c936c*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x45d178=Math['floor'](_0x45d178*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x4eff0c=Math['floor'](_0x4eff0c*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xa161e1=Math['floor'](_0xa161e1*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1c936c=Math['floor'](_0x1c936c*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x45d178=Math['floor'](_0x45d178*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x25346a=_0x21dd23['left'],_0x21dd23=_0x21dd23['top'],_0x4eff0c=Math['floor'](_0x25346a+_0x4eff0c*_0x58dff6)+'px',_0xa161e1=Math['floor'](_0x21dd23+_0xa161e1*_0x58dff6)+'px',_0x1c936c=Math['floor'](_0x1c936c*_0x58dff6)+'px',_0x45d178=Math['floor'](_0x45d178*_0x58dff6)+'px'),ig['domHandler']['css'](_0x331d48,{
'float':'left','position':'absolute','left':_0x4eff0c,'top':_0xa161e1,'width':_0x1c936c,'height':_0x45d178,'z-index':0x3
}),_0xb335d5[_0x24936e]['font-size']&&ig['domHandler']['css'](_0x331d48,{
'font-size':_0xb335d5[_0x24936e]['font-size']*_0x58dff6+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x4e1601,_0x89f2a8,_0xf0bcd4){
this['parent'](_0x4e1601,_0x89f2a8,_0xf0bcd4),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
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
var _0x512de6=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x512de6?(ig['domHandler']['show'](_0x512de6),ig['domHandler']['attr'](_0x512de6,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x34d954,_0x55c758){
_0x34d954=this['pos']['x'],_0x55c758=this['pos']['y'],this['isReady']&&!(this['prevPos']['x']===_0x34d954&&this['prevPos']['y']===_0x55c758)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x34d954,this['prevPos']['y']=_0x55c758);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0xd03c1c=this['identifier'],_0x9f7348=this['invisImagePath'],_0x27adef=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x27adef,'id',_0xd03c1c),ig['domHandler']['attr'](_0x27adef,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x4f6ed4=ig['domHandler']['create']('a'),_0x42f222=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x42f222,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x42f222,'src',_0x9f7348),_0x9f7348=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x39b959=ig['domHandler']['getElementById']('#canvas'),_0x39b959=ig['domHandler']['getOffsets'](_0x39b959),_0x3c0b37=_0x39b959['left'],_0x271f6b=_0x39b959['top'];
console['log'](_0x39b959['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x39b959=Math['floor'](_0x3c0b37+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x271f6b=Math['floor'](_0x271f6b+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x3c0b37=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x9f7348=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x39b959=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x271f6b=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3c0b37=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x9f7348=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x39b959=ig['domHandler']['getElementById']('#canvas'),_0x39b959=ig['domHandler']['getOffsets'](_0x39b959),_0x3c0b37=_0x39b959['left'],_0x271f6b=_0x39b959['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x39b959=Math['floor'](_0x3c0b37+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x271f6b=Math['floor'](_0x271f6b+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3c0b37=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x9f7348=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x39b959=Math['floor'](_0x3c0b37+this['pos']['x']*_0x9f7348)+'px',_0x271f6b=Math['floor'](_0x271f6b+this['pos']['y']*_0x9f7348)+'px',_0x3c0b37=Math['floor'](this['size']['x']*_0x9f7348)+'px',_0x9f7348=Math['floor'](this['size']['y']*_0x9f7348)+'px');
ig['domHandler']['css'](_0x27adef,{
'float':'left','position':'absolute','left':_0x39b959,'top':_0x271f6b,'width':_0x3c0b37,'height':_0x9f7348,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x27adef,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x4f6ed4,_0x42f222),ig['domHandler']['appendChild'](_0x27adef,_0x4f6ed4),ig['domHandler']['appendToBody'](_0x27adef),ig['Fullscreen']['divs'][_0xd03c1c]={

},ig['Fullscreen']['divs'][_0xd03c1c]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0xd03c1c]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0xd03c1c]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0xd03c1c]['entity_pos_y']=this['pos']['y'];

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
},'init':function(_0x3cf3cf,_0x3fab11,_0x1f3c77){
this['parent'](_0x3cf3cf,_0x3fab11,_0x1f3c77),this['_offset']['x']=this['offset']['x'],this['_offset']['y']=this['offset']['y'],this['_size']['x']=this['size']['x'],this['_size']['y']=this['size']['y'],this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x3bf964=ig['system']['context'];
_0x3bf964['save'](),_0x3bf964['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])),_0x3bf964['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0),_0x3bf964['restore']();

},'setScale':function(_0x2aa847,_0x2294cf){
var _0x5f0451=this['size']['x'],_0x437850=this['size']['y'];
this['scale']['x']=_0x2aa847||this['scale']['x'],this['scale']['y']=_0x2294cf||this['scale']['y'],this['_scale']['x']=this['scale']['x']/ ig['system']['scale'],this['_scale']['y']=this['scale']['y']/ ig['system']['scale'],this['offset']['x']=this['_offset']['x']*this['_scale']['x'],this['offset']['y']=this['_offset']['y']*this['_scale']['y'],this['size']['x']=this['_size']['x']*this['_scale']['x'],this['size']['y']=this['_size']['y']*this['_scale']['y'],this['pos']['x']+=(_0x5f0451-this['size']['x'])/0x2,this['pos']['y']+=(_0x437850-this['size']['y'])/0x2;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x5b5fe7,_0x32fd17,_0x2eaf8b){
switch(_0x2eaf8b){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x5b5fe7,_0x32fd17);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x5b5fe7,_0x32fd17);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x5b5fe7,_0x32fd17);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x5b5fe7,_0x32fd17);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x5b5fe7,_0x32fd17);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x5b5fe7,_0x32fd17);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x5b5fe7,_0x32fd17);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x5b5fe7,_0x32fd17);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x5b5fe7,_0x32fd17);
default:return this['toAnchorDefault'](_0x5b5fe7,_0x32fd17);

}
},'toAnchorDefault':function(_0x29af17,_0x30a5cb){
return{
'x':_0x29af17+(this['width']-this['originalWidth'])/0x2,'y':_0x30a5cb+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x2b0a58,_0x132bdb){
return{
'x':_0x2b0a58+this['halfWidth'],'y':_0x132bdb+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x244508,_0x50bfab){
return{
'x':_0x244508,'y':_0x50bfab+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x296d91,_0x57da94){
return{
'x':_0x296d91+this['halfWidth'],'y':_0x57da94
};

},'toAnchorRightMiddle':function(_0x54786e,_0x45e190){
return{
'x':_0x54786e+this['width'],'y':_0x45e190+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x493341,_0x4b0906){
return{
'x':_0x493341+this['halfWidth'],'y':_0x4b0906+this['height']
};

},'toAnchorTopLeft':function(_0x5cdf35,_0x3cc6ed){
return{
'x':_0x5cdf35,'y':_0x3cc6ed
};

},'toAnchorBottomLeft':function(_0x29ea6d,_0x36eeb3){
return{
'x':_0x29ea6d,'y':_0x36eeb3+this['height']
};

},'toAnchorTopRight':function(_0x4b9c9a,_0xb3aabb){
return{
'x':_0x4b9c9a+this['width'],'y':_0xb3aabb
};

},'toAnchorBottomRight':function(_0x4c9f11,_0x2e2cdd){
return{
'x':_0x4c9f11+this['width'],'y':_0x2e2cdd+this['height']
};

},'drawScaledImage':function(_0x2be5c4,_0x29a6c6,_0x3d7d61,_0x3dea6b,_0x2faaed,_0x476ef6,_0x438a24){
_0x476ef6||(_0x476ef6=0x0),_0x438a24||(_0x438a24=0x0);
var _0x4e8d0b=ig['system']['context'];
_0x4e8d0b['save'](),_0x4e8d0b['translate'](_0x29a6c6,_0x3d7d61),(0x1!=_0x3dea6b||0x1!=_0x2faaed)&&_0x4e8d0b['scale'](_0x3dea6b,_0x2faaed),_0x2be5c4['draw'](-_0x2be5c4['width']*_0x476ef6,-_0x2be5c4['height']*_0x438a24),_0x4e8d0b['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0x35a360=window['innerWidth'],_0x275479=window['innerHeight'],_0x1b4eef=_0x35a360/_0x275479,_0x5a2754=this['originalResolution']['x']/this['originalResolution']['y'],_0x387ed7=0x0,_0x4f205a=0x0;
this['windowSize']=new Vector2(_0x35a360,_0x275479),_0x1b4eef<_0x5a2754?(_0x387ed7=this['originalResolution']['x'],_0x4f205a=_0x387ed7/_0x1b4eef,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x4f205a/this['originalResolution']['y']):(_0x4f205a=this['originalResolution']['y'],_0x387ed7=_0x4f205a*_0x1b4eef,ig['responsive']['scaleX']=_0x387ed7/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0x35a360/_0x387ed7,_0x275479/_0x4f205a),this['desktop']['actualResolution']=new Vector2(_0x387ed7,_0x4f205a),this['mobile']['actualResolution']=new Vector2(_0x387ed7,_0x4f205a),this['desktop']['actualSize']=new Vector2(_0x35a360,_0x275479),this['mobile']['actualSize']=new Vector2(_0x35a360,_0x275479),ig['responsive']['width']=_0x387ed7,ig['responsive']['height']=_0x4f205a,ig['responsive']['halfWidth']=_0x387ed7/0x2,ig['responsive']['halfHeight']=_0x4f205a/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x308fb4=0x0;
_0x308fb4<this['coreDivsToResize']['length'];
_0x308fb4++){
var _0x16f34c=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x308fb4]),_0x5aed90=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x14254d=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x5aed90&&(_0x5aed90=0x0),0x0>_0x14254d&&(_0x14254d=0x0),ig['domHandler']['resizeOffset'](_0x16f34c,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x5aed90,_0x14254d);

}for(var _0x21e7c4 in this['adsToResize'])_0x308fb4=ig['domHandler']['getElementById']('#'+_0x21e7c4),_0x16f34c=ig['domHandler']['getElementById']('#'+_0x21e7c4+'-Box'),_0x5aed90=(window['innerWidth']-this['adsToResize'][_0x21e7c4]['box-width'])/0x2+'px',_0x14254d=(window['innerHeight']-this['adsToResize'][_0x21e7c4]['box-height'])/0x2+'px',_0x308fb4&&ig['domHandler']['css'](_0x308fb4,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x16f34c&&ig['domHandler']['css'](_0x16f34c,{
'left':_0x5aed90,'top':_0x14254d
});
_0x308fb4=ig['domHandler']['getElementById']('#canvas'),_0x16f34c=ig['domHandler']['getOffsets'](_0x308fb4),_0x308fb4=_0x16f34c['left'],_0x16f34c=_0x16f34c['top'],_0x5aed90=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x21e7c4 in this['dynamicClickableEntityDivs'])_0x14254d=ig['domHandler']['getElementById']('#'+_0x21e7c4),ig['domHandler']['css'](_0x14254d,{
'float':'left','position':'absolute','left':Math['floor'](_0x308fb4+this['dynamicClickableEntityDivs'][_0x21e7c4]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x16f34c+this['dynamicClickableEntityDivs'][_0x21e7c4]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x21e7c4]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x21e7c4]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x21e7c4]['font-size']&&ig['domHandler']['css'](_0x14254d,{
'font-size':this['dynamicClickableEntityDivs'][_0x21e7c4]['font-size']*_0x5aed90+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize'](),ig['game']&&(ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x310751=window['innerWidth'],_0x3e9d4f=window['innerHeight'],_0x405b5f=_0x310751/_0x3e9d4f,_0x2e277d=ig['responsive']['originalWidth'],_0x1c4b90=ig['responsive']['originalHeight'],_0x5621bc=_0x2e277d/_0x1c4b90,_0xf3a228=Math['max'](_0x2e277d,_0x1c4b90);
ig['ua']['mobile']&&(_0xf3a228=0x280),minSize=Math['min'](_0x2e277d,_0x1c4b90),_0x405b5f>_0x5621bc?(_0x3e9d4f>_0x1c4b90&&(_0x3e9d4f=_0x1c4b90),_0x310751=Math['floor'](window['innerWidth']/window['innerHeight']*_0x3e9d4f),_0x310751>_0xf3a228&&(_0x310751=_0xf3a228),_0x3e9d4f=Math['floor'](window['innerHeight']/window['innerWidth']*_0x310751)):(_0x310751>_0x2e277d&&(_0x310751=_0x2e277d),_0x3e9d4f=Math['floor'](window['innerHeight']/window['innerWidth']*_0x310751),_0x3e9d4f>_0xf3a228&&(_0x3e9d4f=_0xf3a228),_0x310751=Math['floor'](window['innerWidth']/window['innerHeight']*_0x3e9d4f)),_0x2e277d=_0x405b5f=0x1,window['innerWidth']>_0xf3a228&&(_0x405b5f=window['innerWidth']/_0xf3a228),window['innerHeight']>_0xf3a228&&(_0x2e277d=window['innerHeight']/_0xf3a228),wgl['system']['engine']['setSize'](_0x310751,_0x3e9d4f),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x405b5f,_0x2e277d)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0xf3a228&&(ig['gameScene']['zoomFactor']=_0xf3a228/minSize),ig['wglW']=_0x310751,ig['wglH']=_0x3e9d4f,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0x19d209,_0x53f4a1,_0x16138b){
this['parent'](_0x19d209,_0x53f4a1,_0x16138b),_0x16138b['anchorType']||(this['anchorType']='none'),this['anchoredPositionX']=_0x19d209,this['anchoredPositionY']=_0x53f4a1;

},'setAnchoredPosition':function(_0xb5bf3a,_0x2561cb,_0x5afb13){
_0x5afb13||(_0x5afb13='default'),this['anchorType']=_0x5afb13,this['anchoredPositionX']=_0xb5bf3a,this['anchoredPositionY']=_0x2561cb;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x49bd4f=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x49bd4f['x'],this['pos']['y']=_0x49bd4f['y'];

}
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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x8ac56f,_0x485b14,_0x128bf){
this['parent'](_0x8ac56f,_0x485b14,_0x128bf),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x8ac56f=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x485b14=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x8ac56f['chain'](_0x485b14),_0x8ac56f['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x4cca4e){
for(k in dynamicClickableEntityDivs)if(k==_0x4cca4e)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x4e2e76,_0x29945a,_0x10da17){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x4e2e76)?(ig['game']['showOverlay']([_0x4e2e76]),$('#'+_0x4e2e76)['find']('[href]')['attr']('href',_0x29945a)):this['createClickableOutboundLayer'](_0x4e2e76,_0x29945a,'media/graphics/misc/invisible.png',_0x10da17));

},'createClickableOutboundLayer':function(_0x4d3f45,_0xf8518c,_0x22c609,_0x4f7b3e){
var _0x142a1f=ig['$new']('div');
_0x142a1f['id']=_0x4d3f45,document['body']['appendChild'](_0x142a1f),_0x142a1f=$('#'+_0x142a1f['id']),_0x142a1f['css']('float','left'),_0x142a1f['css']('position','absolute');
if(ig['ua']['mobile']){
var _0xf8b09b=window['innerHeight']/mobileHeight,_0x586b9b=window['innerWidth']/mobileWidth;
_0x142a1f['css']('left',this['pos']['x']*_0x586b9b),_0x142a1f['css']('top',this['pos']['y']*_0xf8b09b),_0x142a1f['css']('width',this['size']['x']*_0x586b9b),_0x142a1f['css']('height',this['size']['y']*_0xf8b09b);

}else _0xf8b09b=w/0x2-destW/0x2,_0x586b9b=h/0x2-destH/0x2,console['log'](_0xf8b09b,_0x586b9b),_0x142a1f['css']('left',_0xf8b09b+this['pos']['x']*multiplier),_0x142a1f['css']('top',_0x586b9b+this['pos']['y']*multiplier),_0x142a1f['css']('width',this['size']['x']*multiplier),_0x142a1f['css']('height',this['size']['y']*multiplier);
_0x4f7b3e?_0x142a1f['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0xf8518c+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x22c609+'\x27></a>'):_0x142a1f['html']('<a\x20href=\x27'+_0xf8518c+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x22c609+'\x27></a>'),dynamicClickableEntityDivs[_0x4d3f45]={

},dynamicClickableEntityDivs[_0x4d3f45]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x4d3f45]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x4d3f45]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x4d3f45]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x4c53d1,_0x349b1e,_0x2edb12){
this['parent'](_0x4c53d1,_0x349b1e,_0x2edb12),!ig['global']['wm']&&!isNaN(_0x2edb12['zIndex'])&&(this['zIndex']=_0x2edb12['zIndex']),_0x4c53d1=Math['floor'](0x100*Math['random']()),_0x349b1e=Math['floor'](0x100*Math['random']()),_0x2edb12=Math['floor'](0x100*Math['random']()),this['fillColor']='rgba('+_0x4c53d1+','+_0x2edb12+','+_0x349b1e+',1)';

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
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x16fd6f){
this['pos']=new Vector2(_0x16fd6f['pos']['x'],_0x16fd6f['pos']['y']),this['size']=new Vector2(_0x16fd6f['size']['x'],_0x16fd6f['size']['y']);
var _0x467a73='more-games',_0xd4a358="",_0x134766=!0x1;
_0x16fd6f['div_layer_name']&&(_0x467a73=_0x16fd6f['div_layer_name']),_0x16fd6f['link']&&(_0xd4a358=_0x16fd6f['link']),_0x16fd6f['newWindow']&&(_0x134766=_0x16fd6f['newWindow']),this['createClickableLayer'](_0x467a73,_0xd4a358,_0x134766);

},'createClickableLayer':function(_0x4d44e5,_0x368c21,_0x1f2d21){
this['identifier']=_0x4d44e5;
var _0x1fd7b2=ig['domHandler']['getElementById']('#'+_0x4d44e5);
_0x1fd7b2?(ig['domHandler']['show'](_0x1fd7b2),ig['domHandler']['attr'](_0x1fd7b2,'href',_0x368c21)):this['createClickableOutboundLayer'](_0x4d44e5,_0x368c21,this['invisImagePath'],_0x1f2d21);

},'update':function(_0x4bfbf9,_0x40105b){
this['pos']['x']===_0x4bfbf9&&this['pos']['y']===_0x40105b||(this['pos']['x']=_0x4bfbf9,this['pos']['y']=_0x40105b,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'updateSize':function(_0x49a6a4,_0x1099dd){
this['size']['x']=_0x49a6a4,this['size']['y']=_0x1099dd;

},'createClickableOutboundLayer':function(_0x681579,_0x5a1d88,_0x2af8f4,_0x27cec2){
var _0x2768a6=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x2768a6,'id',_0x681579);
var _0x1f7c75=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x2768a6,'mousedown',function(_0x4cd8d8){
_0x4cd8d8['preventDefault']();

}),_0x27cec2?(ig['domHandler']['attr'](_0x1f7c75,'href',_0x5a1d88),ig['domHandler']['attr'](_0x1f7c75,'target','_blank')):ig['domHandler']['attr'](_0x1f7c75,'href',_0x5a1d88),_0x5a1d88=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x5a1d88,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x5a1d88,'src',_0x2af8f4),_0x2af8f4=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x27cec2=ig['domHandler']['getElementById']('#canvas'),_0x27cec2=ig['domHandler']['getOffsets'](_0x27cec2);
var _0xc8bc95=_0x27cec2['left'],_0x5147eb=_0x27cec2['top'];
console['log'](_0x27cec2['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x27cec2=Math['floor'](_0xc8bc95+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x5147eb=Math['floor'](_0x5147eb+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0xc8bc95=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2af8f4=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x27cec2=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5147eb=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0xc8bc95=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2af8f4=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x27cec2=ig['domHandler']['getElementById']('#canvas'),_0x27cec2=ig['domHandler']['getOffsets'](_0x27cec2),_0xc8bc95=_0x27cec2['left'],_0x5147eb=_0x27cec2['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x27cec2=Math['floor'](_0xc8bc95+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5147eb=Math['floor'](_0x5147eb+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0xc8bc95=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2af8f4=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x27cec2=Math['floor'](_0xc8bc95+this['pos']['x']*_0x2af8f4)+'px',_0x5147eb=Math['floor'](_0x5147eb+this['pos']['y']*_0x2af8f4)+'px',_0xc8bc95=Math['floor'](this['size']['x']*_0x2af8f4)+'px',_0x2af8f4=Math['floor'](this['size']['y']*_0x2af8f4)+'px');
ig['domHandler']['css'](_0x2768a6,{
'float':'left','position':'absolute','left':_0x27cec2,'top':_0x5147eb,'width':_0xc8bc95,'height':_0x2af8f4,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x2768a6,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x1f7c75,_0x5a1d88),ig['domHandler']['appendChild'](_0x2768a6,_0x1f7c75),ig['domHandler']['appendToBody'](_0x2768a6),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x681579]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x681579]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x681579]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x681579]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x681579]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x2f70ec,_0x14c365,_0x56d892){
this['parent'](_0x2f70ec,_0x14c365,_0x56d892);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x56d892&&_0x56d892['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x56d892['div_layer_name']?_0x56d892['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x230be3=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x230be3);

},'hide':function(){
var _0x2357fb=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x2357fb);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x235d2a,_0x41215e,_0x2be0f9){
this['parent'](_0x235d2a,_0x41215e,_0x2be0f9);
if(_0x2be0f9)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x235d2a=_0x2be0f9['div_layer_name'],console['log']('settings.centralize:',_0x2be0f9['centralize']),_0x2be0f9['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x235d2a='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x235d2a,'centralize':centralize
});

}catch(_0x21418e){
console['log'](_0x21418e);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/btn-moregames.png',0xde,0xde),'size':{
'x':0xde,'y':0xde
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x3e5c2b,_0x511260,_0x584269){
this['parent'](_0x3e5c2b,_0x511260,_0x584269),ig['game']['buttonMoreGame']=this,ig['global']['wm']||(this['div_layer_name']=_0x584269['div_layer_name']?_0x584269['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Yandex']?_SETTINGS['MoreGames']['Link']:_SETTINGS['MoreGames']['Gamedistributon']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent'](),this['clickableLayer']['updateSize'](this['size']['x'],this['size']['y']),this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0x2b48ac=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x2b48ac&&ig['domHandler']['show'](_0x2b48ac);

},'hide':function(){
var _0x596668=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x596668&&ig['domHandler']['hide'](_0x596668);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x4584db){
this['objectArray']['push'](_0x4584db);

},'clickObject':function(_0x1386f3){
this['isFirstPressed']&&'function'==typeof _0x1386f3['clicked']&&(_0x1386f3['clicked'](),this['addToClickedObjectList'](_0x1386f3)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x1386f3['clicking']&&_0x1386f3['clicking'](),this['isReleased']&&'function'==typeof _0x1386f3['released']&&(_0x1386f3['released'](),this['removeFromClickedObjectList'](_0x1386f3));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x4f811a=null,_0x2c3c4b=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x2c3c4b&&(_0x2c3c4b=this['objectArray'][a]['zIndex'],_0x4f811a=this['objectArray'][a]);
if(null!=_0x4f811a)null!=this['hoveringItem']?this['hoveringItem']!=_0x4f811a&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x4f811a['over']&&_0x4f811a['over']()):'function'==typeof _0x4f811a['over']&&_0x4f811a['over'](),this['hoveringItem']=_0x4f811a,this['clickObject'](_0x4f811a),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x4f811a=0x0;
_0x4f811a<this['clickedObjectList']['length'];
_0x4f811a++)_0x2c3c4b=this['clickedObjectList'][_0x4f811a],'function'==typeof _0x2c3c4b['releasedOutside']&&_0x2c3c4b['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x4fd230){
this['clickedObjectList']['push'](_0x4fd230);

},'removeFromClickedObjectList':function(_0x207452){
for(var _0x4787ef=[],_0x2b2b78=0x0;
_0x2b2b78<this['clickedObjectList']['length'];
_0x2b2b78++){
var _0x5ab317=this['clickedObjectList'][_0x2b2b78];
_0x5ab317!=_0x207452&&_0x4787ef['push'](_0x5ab317);

}this['clickedObjectList']=_0x4787ef;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x4d478f,_0x5af500,_0x306ac0){
this['parent'](_0x4d478f,_0x5af500,_0x306ac0);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x5cec2b,_0x8fc869,_0x42b3d7){
this['parent'](_0x5cec2b,_0x8fc869,_0x42b3d7),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x1626b4){
for(k in dynamicClickableEntityDivs)if(k==_0x1626b4)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x1ba443,_0x48160e,_0x2992e6){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x1ba443)?(ig['game']['showOverlay']([_0x1ba443]),$('#'+_0x1ba443)['find']('[href]')['attr']('href',_0x48160e)):this['createClickableOutboundLayer'](_0x1ba443,_0x48160e,'media/graphics/misc/invisible.png',_0x2992e6));

},'createClickableOutboundLayer':function(_0x502a95,_0x2e5cde,_0x316412,_0x19739d){
var _0x3b542b=ig['$new']('div');
_0x3b542b['id']=_0x502a95,document['body']['appendChild'](_0x3b542b),$('#'+_0x3b542b['id'])['css']('float','left'),$('#'+_0x3b542b['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x3b542b['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x3b542b['id'])['css']('position','absolute');
var _0x1a4bf3=w/0x2-destW/0x2,_0x334af8=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x3b542b['id'])['css']('left',this['pos']['x']),$('#'+_0x3b542b['id'])['css']('top',this['pos']['y'])):($('#'+_0x3b542b['id'])['css']('left',_0x1a4bf3+this['pos']['x']*multiplier),$('#'+_0x3b542b['id'])['css']('top',_0x334af8+this['pos']['y']*multiplier)),_0x19739d?$('#'+_0x3b542b['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x2e5cde+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x316412+'\x27></a>'):$('#'+_0x3b542b['id'])['html']('<a\x20href=\x27'+_0x2e5cde+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x316412+'\x27></a>'),dynamicClickableEntityDivs[_0x502a95]={

},dynamicClickableEntityDivs[_0x502a95]['width']=$('#'+_0x3b542b['id'])['width'](),dynamicClickableEntityDivs[_0x502a95]['height']=$('#'+_0x3b542b['id'])['height'](),dynamicClickableEntityDivs[_0x502a95]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x502a95]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x175b14=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x175b14['length'];
i++)_0x175b14[i]!=this&&(_0x175b14[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x3e0173=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x3e0173['length'];
i++)_0x3e0173[i]!=this&&(_0x3e0173[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x5a1031,_0x2e633b,_0x1b72a9){
this['parent'](_0x5a1031,_0x2e633b,_0x1b72a9),console['log']('Opening\x20v1.0.4'),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['logoCacheSize']=Math['round'](0x2*logoSize),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0x49d8ab,_0x170fbe,_0xe2b6d7,_0x3176ef,_0x43e0a6){
return _0x49d8ab={
'x':_0x170fbe,'y':_0xe2b6d7,'width':_0x3176ef,'height':_0x43e0a6,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x49d8ab
},this['objects']['push'](_0x49d8ab),_0x49d8ab;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x25ce10=ig['system']['tick'];
_0x25ce10>0x1/0x3c&&(_0x25ce10=0x1/0x3c),this['updateLocalTween'](_0x25ce10),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1421a9){

}
},'addLocalDelayedCall':function(_0x31e268,_0x6ecae4){
this['addLocalTweenTo'](null,{

},_0x31e268,this['easeNone'],0x0,_0x6ecae4);

},'addLocalTweenTo':function(_0x4f0a17,_0x34091d,_0x4f1809,_0x4bacf8,_0x1f1dec,_0x30e68f){
'undefined'==typeof _0x1f1dec&&(_0x1f1dec=0x0),'undefined'==typeof _0x4bacf8&&(_0x4bacf8=this['easeNone']),'undefined'==typeof _0x30e68f&&(_0x30e68f=null),_0x4f1809={
'obj':_0x4f0a17,'endProperties':_0x34091d,'duration':_0x4f1809,'easing':_0x4bacf8,'delay':_0x1f1dec,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x30e68f
};
for(var _0x14e2ac in _0x34091d)Object['hasOwnProperty']['call'](_0x34091d,_0x14e2ac)&&(_0x4f1809['startProperties'][_0x14e2ac]=_0x4f0a17[_0x14e2ac],_0x4f1809['deltaProperties'][_0x14e2ac]=_0x34091d[_0x14e2ac]-_0x4f0a17[_0x14e2ac]);
this['localTweens']['push'](_0x4f1809);

},'updateLocalTween':function(_0x3cd7a4){
for(var _0x1bf8cf=0x0;
_0x1bf8cf<this['localTweens']['length'];
_0x1bf8cf++){
var _0x299958=this['localTweens'][_0x1bf8cf];
if(0x0<_0x299958['delay'])_0x299958['delay']-=_0x3cd7a4;
else{
_0x299958['elapsed']+=_0x3cd7a4;
for(var _0x46b23c in _0x299958['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x299958['deltaProperties'],_0x46b23c)){
var _0x1bcccf=_0x299958['deltaProperties'][_0x46b23c],_0xbf824f=_0x299958['startProperties'][_0x46b23c],_0x5b48e1=_0x299958['easing'],_0x2f22b1=_0x299958['elapsed']/_0x299958['duration'];
0x1<_0x2f22b1&&(_0x2f22b1=0x1),_0x2f22b1=_0x5b48e1(_0x2f22b1),_0x299958['obj'][_0x46b23c]=_0xbf824f+_0x1bcccf*_0x2f22b1;

}if(_0x299958['elapsed']>=_0x299958['duration']&&(this['localTweens']['splice'](_0x1bf8cf,0x1),_0x1bf8cf--,_0x299958['onComplete']))_0x299958['onComplete']();

}
}
},'quadOut':function(_0x644ee){
return-_0x644ee*(_0x644ee-0x2);

},'quartOut':function(_0x4ab393){
return-(--_0x4ab393*_0x4ab393*_0x4ab393*_0x4ab393-0x1);

},'backOut':function(_0x2327cb){
return(_0x2327cb-=0x1)*_0x2327cb*(2.70158*_0x2327cb+1.70158)+0x1;

},'easeNone':function(_0x39b0c5){
return _0x39b0c5;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x192124=ig['system']['context'];
_0x192124['fillStyle']='#ffffff',_0x192124['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x192124=0x0;
_0x192124<this['objects']['length'];
_0x192124++){
var _0x36410b=this['objects'][_0x192124];
0x1<_0x36410b['alpha']&&(_0x36410b['alpha']=0x1);
if(0x0!=_0x36410b['scaleX']&&0x0!=_0x36410b['scaleY']&&0x0<_0x36410b['alpha'])this[_0x36410b['drawFunctionName']](_0x36410b);

}
}
},'drawLogoShield':function(_0x246e74){
if(!this['logoCanvas']){
this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=this['logoCacheSize'],this['logoCanvas']['height']=this['logoCacheSize'];
var _0x49e63b=this['logoCanvas']['getContext']('2d'),_0x23d60b=this['logoCacheSize'],_0x2c4fe7=this['logoCacheSize'],_0x253bac=0x0,_0x1b5c8c=0x0;
_0x49e63b['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x49e63b['save'](),_0x49e63b['fillStyle']='#e35026',_0x49e63b['beginPath'](),_0x49e63b['moveTo'](_0x253bac+0.06*_0x23d60b,_0x1b5c8c),_0x49e63b['lineTo'](_0x253bac+0.94*_0x23d60b,_0x1b5c8c),_0x49e63b['lineTo'](_0x253bac+0.86*_0x23d60b,_0x1b5c8c+0.89*_0x2c4fe7),_0x49e63b['lineTo'](_0x253bac+0.5*_0x23d60b,_0x1b5c8c+_0x2c4fe7),_0x49e63b['lineTo'](_0x253bac+0.14*_0x23d60b,_0x1b5c8c+0.89*_0x2c4fe7),_0x49e63b['closePath'](),_0x49e63b['fill'](),_0x49e63b['fillStyle']='#ee652b',_0x49e63b['beginPath'](),_0x49e63b['moveTo'](_0x253bac+0.5*_0x23d60b,_0x1b5c8c+0.07*_0x2c4fe7),_0x49e63b['lineTo'](_0x253bac+0.86*_0x23d60b,_0x1b5c8c+0.07*_0x2c4fe7),_0x49e63b['lineTo'](_0x253bac+0.79*_0x23d60b,_0x1b5c8c+0.84*_0x2c4fe7),_0x49e63b['lineTo'](_0x253bac+0.5*_0x23d60b,_0x1b5c8c+0.92*_0x2c4fe7),_0x49e63b['closePath'](),_0x49e63b['fill'](),_0x49e63b['restore']();

}_0x23d60b=_0x246e74['width']*_0x246e74['scaleX'],_0x2c4fe7=_0x246e74['height']*_0x246e74['scaleY'],_0x253bac=ig['system']['width']/0x2+_0x246e74['x']-_0x23d60b/0x2,_0x1b5c8c=ig['system']['height']/0x2+_0x246e74['y']-_0x2c4fe7/0x2,_0x49e63b=ig['system']['context'],_0x49e63b['globalAlpha']=_0x246e74['alpha'],_0x49e63b['drawImage'](this['logoCanvas'],0x0,0x0,this['logoCacheSize'],this['logoCacheSize'],_0x253bac,_0x1b5c8c,_0x23d60b,_0x2c4fe7),_0x49e63b['globalAlpha']=0x1;

},'drawLetterM':function(_0x5a00f1){
if(!this['mCanvas']){
this['mCanvas']=ig['$new']('canvas'),this['mCanvas']['width']=this['logoCacheSize'],this['mCanvas']['height']=this['logoCacheSize'];
var _0x2c808a=this['mCanvas']['getContext']('2d'),_0x484e84=this['logoCacheSize'],_0x38a1e1=this['logoCacheSize'],_0x2b63ba=0x0,_0x5f07c1=0x0;
_0x2c808a['save'](),_0x2c808a['fillStyle']='#ffffff',_0x2c808a['beginPath'](),_0x2c808a['moveTo'](_0x2b63ba+0.25*_0x484e84,_0x5f07c1+0.2*_0x38a1e1),_0x2c808a['lineTo'](_0x2b63ba+0.4*_0x484e84,_0x5f07c1+0.2*_0x38a1e1),_0x2c808a['lineTo'](_0x2b63ba+0.5*_0x484e84,_0x5f07c1+0.37*_0x38a1e1),_0x2c808a['lineTo'](_0x2b63ba+0.6*_0x484e84,_0x5f07c1+0.2*_0x38a1e1),_0x2c808a['lineTo'](_0x2b63ba+0.75*_0x484e84,_0x5f07c1+0.2*_0x38a1e1),_0x2c808a['lineTo'](_0x2b63ba+0.75*_0x484e84,_0x5f07c1+0.7*_0x38a1e1),_0x2c808a['lineTo'](_0x2b63ba+0.6*_0x484e84,_0x5f07c1+0.7*_0x38a1e1),_0x2c808a['lineTo'](_0x2b63ba+0.6*_0x484e84,_0x5f07c1+0.45*_0x38a1e1),_0x2c808a['lineTo'](_0x2b63ba+0.5*_0x484e84,_0x5f07c1+0.63*_0x38a1e1),_0x2c808a['lineTo'](_0x2b63ba+0.4*_0x484e84,_0x5f07c1+0.45*_0x38a1e1),_0x2c808a['lineTo'](_0x2b63ba+0.4*_0x484e84,_0x5f07c1+0.7*_0x38a1e1),_0x2c808a['lineTo'](_0x2b63ba+0.25*_0x484e84,_0x5f07c1+0.7*_0x38a1e1),_0x2c808a['closePath'](),_0x2c808a['fill'](),_0x2c808a['restore']();

}_0x2c808a=ig['system']['context'],_0x484e84=_0x5a00f1['width']*_0x5a00f1['scaleX'],_0x38a1e1=_0x5a00f1['height']*_0x5a00f1['scaleY'],_0x2b63ba=ig['system']['width']/0x2+_0x5a00f1['x']-_0x484e84/0x2,_0x5f07c1=ig['system']['height']/0x2+_0x5a00f1['y']-_0x38a1e1/0x2,_0x2c808a['globalAlpha']=_0x5a00f1['alpha'],_0x2c808a['drawImage'](this['mCanvas'],0x0,0x0,this['logoCacheSize'],this['logoCacheSize'],_0x2b63ba,_0x5f07c1,_0x484e84,_0x38a1e1),_0x2c808a['globalAlpha']=0x1;

},'drawText':function(_0x5c5060){
if(ig['splashLogoFontLoaded']){
var _0x403c1b=ig['system']['context'],_0x514015=_0x5c5060['height']*_0x5c5060['scaleY'],_0x254754=ig['system']['width']/0x2+_0x5c5060['x'],_0x4f26d2=ig['system']['height']/0x2+_0x5c5060['y'];
_0x403c1b['save'](),_0x403c1b['globalAlpha']=_0x5c5060['alpha'],_0x5c5060=Math['round'](0x73/0x98*_0x514015);
var _0x45778f=Math['round'](0x3e/0x98*_0x514015);
_0x403c1b['textAlign']='left',_0x403c1b['fillStyle']='#316198',_0x403c1b['font']=_0x5c5060+'px\x20logofont',_0x403c1b_0x403c1b['font']=_0x45778f+'px\x20logofont',_0x403c1b['fillText']('HTML5\x20gaming\x20solutions',_0x254754-0.02*_0x45778f,_0x4f26d2+_0x514015-0.1*_0x45778f),_0x403c1b['globalAlpha']=0x1,_0x403c1b['restore']();

}
},'drawCover':function(_0x391fcd){
var _0xa75659=ig['system']['context'],_0x3d5c05=ig['system']['width']/0x2+_0x391fcd['x'],_0x232695=ig['system']['height']/0x2+_0x391fcd['y'];
_0xa75659['save'](),_0xa75659['globalAlpha']=_0x391fcd['alpha'],_0xa75659['fillStyle']='#ffffff',_0xa75659['fillRect'](_0x3d5c05-ig['system']['width']/0x2,_0x232695-this['logoCacheSize']/0x2,ig['system']['width']/0x2,this['logoCacheSize']),_0xa75659['globalAlpha']=0x1,_0xa75659['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0x13c360=function(_0x13dff1,_0x4f3021){
document['addEventListener']?_0x13dff1['addEventListener']('scroll',_0x4f3021,!0x1):_0x13dff1['attachEvent']('scroll',_0x4f3021);

},_0x2942ce=function(_0x43b6f8){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x43b6f8)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x2d6ac5=function(_0x921077,_0x42845b){
_0x921077['a']['style']['cssText']='max-width:none;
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
font:'+_0x42845b+';
';

},_0xad69a3=function(_0x4dec65){
var _0x7c1cc9=_0x4dec65['a']['offsetWidth'],_0x5cf22a=_0x7c1cc9+0x64;
return _0x4dec65['f']['style']['width']=_0x5cf22a+'px',_0x4dec65['c']['scrollLeft']=_0x5cf22a,_0x4dec65['b']['scrollLeft']=_0x4dec65['b']['scrollWidth']+0x64,_0x4dec65['g']!==_0x7c1cc9?(_0x4dec65['g']=_0x7c1cc9,!0x0):!0x1;

},_0x37828b=function(_0x30db65,_0x382947){
function _0x32d24c(){
var _0x116bf9=_0x2fe1cf;
_0xad69a3(_0x116bf9)&&_0x116bf9['a']['parentNode']&&_0x382947(_0x116bf9['g']);

}var _0x2fe1cf=_0x30db65;
_0x13c360(_0x30db65['b'],_0x32d24c),_0x13c360(_0x30db65['c'],_0x32d24c),_0xad69a3(_0x30db65);

},_0x1e799b=function(_0x3b5abe,_0x4bd28e){
var _0x367a90=_0x4bd28e||{

};
this['family']=_0x3b5abe,this['style']=_0x367a90['style']||'normal',this['weight']=_0x367a90['weight']||'normal',this['stretch']=_0x367a90['stretch']||'normal';

},_0x7bd5ac=function(){
return null===_0x24fa6c&&(_0x24fa6c=!!document['fonts']),_0x24fa6c;

},_0x26ba49=function(){
if(null===_0x6dd33c){
var _0x4485cd=document['createElement']('div');
try{
_0x4485cd['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0xa12b00){

}_0x6dd33c=''!==_0x4485cd['style']['font'];

}return _0x6dd33c;

},_0x2b560b=function(_0x25ffe6,_0x250fde){
return[_0x25ffe6['style'],_0x25ffe6['weight'],_0x26ba49()?_0x25ffe6['stretch']:'','100px',_0x250fde]['join']('\x20');

},_0x4e4d54=null,_0x48bbc4=null,_0x6dd33c=null,_0x24fa6c=null;
_0x1e799b['prototype']['load']=function(_0x57434b,_0x5a71f0){
var _0x134a3e=this,_0x215c6f=_0x57434b||'BESbswy',_0x37c3ca=0x0,_0x59d20b=_0x5a71f0||0xbb8,_0x32525d=new Date()['getTime']();
return new Promise(function(_0xad5a18,_0x3cc323){
var _0x133417;
if(_0x133417=_0x7bd5ac())null===_0x48bbc4&&(_0x7bd5ac()&&/Apple/['test'](window['navigator']['vendor'])?(_0x133417=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x48bbc4=!!_0x133417&&0x25b>parseInt(_0x133417[0x1],0xa)):_0x48bbc4=!0x1),_0x133417=!_0x48bbc4;
if(_0x133417){
_0x133417=new Promise(function(_0x2e67a3,_0x304727){
function _0x46117c(){
new Date()['getTime']()-_0x32525d>=_0x59d20b?_0x304727(Error(''+_0x59d20b+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x2b560b(_0x134a3e,'\x22'+_0x134a3e['family']+'\x22'),_0x215c6f)['then'](function(_0x487a58){
0x1<=_0x487a58['length']?_0x2e67a3():setTimeout(_0x46117c,0x19);

},_0x304727);

}_0x46117c();

});
var _0x3adb78=new Promise(function(_0x52e25c,_0x160a0f){
_0x37c3ca=setTimeout(function(){
_0x160a0f(Error(''+_0x59d20b+'ms\x20timeout\x20exceeded'));

},_0x59d20b);

});
Promise['race']([_0x3adb78,_0x133417])['then'](function(){
clearTimeout(_0x37c3ca),_0xad5a18(_0x134a3e);

},_0x3cc323);

}else{
var _0x57be5e=function(){
function _0x1648aa(){
var _0x32099a;
if(_0x32099a=-0x1!=_0x2c8976&&-0x1!=_0x32dbb3||-0x1!=_0x2c8976&&-0x1!=_0x553778||-0x1!=_0x32dbb3&&-0x1!=_0x553778)(_0x32099a=_0x2c8976!=_0x32dbb3&&_0x2c8976!=_0x553778&&_0x32dbb3!=_0x553778)||(null===_0x4e4d54&&(_0x32099a=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x4e4d54=!!_0x32099a&&(0x218>parseInt(_0x32099a[0x1],0xa)||0x218===parseInt(_0x32099a[0x1],0xa)&&0xb>=parseInt(_0x32099a[0x2],0xa))),_0x32099a=_0x4e4d54&&(_0x2c8976==_0x9625a3&&_0x32dbb3==_0x9625a3&&_0x553778==_0x9625a3||_0x2c8976==_0x2fb346&&_0x32dbb3==_0x2fb346&&_0x553778==_0x2fb346||_0x2c8976==_0x1fef72&&_0x32dbb3==_0x1fef72&&_0x553778==_0x1fef72)),_0x32099a=!_0x32099a;
_0x32099a&&(_0x191656['parentNode']&&_0x191656['parentNode']['removeChild'](_0x191656),clearTimeout(_0x37c3ca),_0xad5a18(_0x134a3e));

}function _0x23d166(){
if(new Date()['getTime']()-_0x32525d>=_0x59d20b)_0x191656['parentNode']&&_0x191656['parentNode']['removeChild'](_0x191656),_0x3cc323(Error(''+_0x59d20b+'ms\x20timeout\x20exceeded'));
else{
var _0xef5ca4=document['hidden'];
if(!0x0===_0xef5ca4||void 0x0===_0xef5ca4)_0x2c8976=_0x2735aa['a']['offsetWidth'],_0x32dbb3=_0x3b90f5['a']['offsetWidth'],_0x553778=_0x4daccc['a']['offsetWidth'],_0x1648aa();
_0x37c3ca=setTimeout(_0x23d166,0x32);

}
}var _0x2735aa=new _0x2942ce(_0x215c6f),_0x3b90f5=new _0x2942ce(_0x215c6f),_0x4daccc=new _0x2942ce(_0x215c6f),_0x2c8976=-0x1,_0x32dbb3=-0x1,_0x553778=-0x1,_0x9625a3=-0x1,_0x2fb346=-0x1,_0x1fef72=-0x1,_0x191656=document['createElement']('div');
_0x191656['dir']='ltr',_0x2d6ac5(_0x2735aa,_0x2b560b(_0x134a3e,'sans-serif')),_0x2d6ac5(_0x3b90f5,_0x2b560b(_0x134a3e,'serif')),_0x2d6ac5(_0x4daccc,_0x2b560b(_0x134a3e,'monospace')),_0x191656['appendChild'](_0x2735aa['a']),_0x191656['appendChild'](_0x3b90f5['a']),_0x191656['appendChild'](_0x4daccc['a']),document['body']['appendChild'](_0x191656),_0x9625a3=_0x2735aa['a']['offsetWidth'],_0x2fb346=_0x3b90f5['a']['offsetWidth'],_0x1fef72=_0x4daccc['a']['offsetWidth'],_0x23d166(),_0x37828b(_0x2735aa,function(_0x4f1cb1){
_0x2c8976=_0x4f1cb1,_0x1648aa();

}),_0x2d6ac5(_0x2735aa,_0x2b560b(_0x134a3e,'\x22'+_0x134a3e['family']+'\x22,sans-serif')),_0x37828b(_0x3b90f5,function(_0x2864bb){
_0x32dbb3=_0x2864bb,_0x1648aa();

}),_0x2d6ac5(_0x3b90f5,_0x2b560b(_0x134a3e,'\x22'+_0x134a3e['family']+'\x22,serif')),_0x37828b(_0x4daccc,function(_0x464527){
_0x553778=_0x464527,_0x1648aa();

}),_0x2d6ac5(_0x4daccc,_0x2b560b(_0x134a3e,'\x22'+_0x134a3e['family']+'\x22,monospace'));

};
document['body']?_0x57be5e():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x488f1b(){
document['removeEventListener']('DOMContentLoaded',_0x488f1b),_0x57be5e();

}):document['attachEvent']('onreadystatechange',function _0x29fc8c(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x29fc8c),_0x57be5e();

});

}
});

},'object'===typeof module?module['exports']=_0x1e799b:(window['FontFaceObserver']=_0x1e799b,window['FontFaceObserver']['prototype']['load']=_0x1e799b['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x1e799b=document['createElement']('style'),_0x1e799b['type']='text/css',_0x1e799b['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x1e799b),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/btn-play.png',0x11b,0x11c),'size':{
'x':0x11b,'y':0x11c
},'gAlpha':0x0,'targetAlpha':0x1,'isEnabled':!0x0,'onClickCallback':null,'init':function(_0x51e511,_0x45292f,_0xb4fa0e){
this['parent'](_0x51e511,_0x45292f,_0xb4fa0e),this['setAnchoredPosition'](_0x51e511-this['size']['x']/0x2+0x3e8,_0x45292f-this['size']['y']/0x2,'center-middle'),this['addAnim']('idle',0x1,[0x0]),ig['global']['wm']||(this['startYPos']=this['anchoredPositionY'],null!=_0xb4fa0e['onClicked']&&(this['onClickCallback']=_0xb4fa0e['onClicked']));

},'clicked':function(){
this['isEnabled']&&(ig['soundHandler']['sfxPlayer']['play']('button'),this['tween']({
'anchoredPositionY':this['startYPos']+0x14
},0.2,{

})['start']());

},'leave':function(){
this['anchoredPositionY']!=this['startYPos']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{

})['start']();

},'clicking':function(){

},'released':function(){
this['isEnabled']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{
'onComplete':function(){
if(null!=this['onClickCallback'])this['onClickCallback']();

}['bind'](this)
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.text')['requires']('impact.entity')['defines'](function(){
EntityText=ig['Entity']['extend']({
'text':'','size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(255,\x20255,\x20255,\x200.5)','zIndex':0x2710,'init':function(_0x7d9e1d,_0x548cf8,_0x231bfb){
this['parent'](_0x7d9e1d,_0x548cf8,_0x231bfb),'undefined'==typeof wm&&_0x231bfb&&(this['name']=_0x231bfb['name'],this['useLanguageFile']=_0x231bfb['useLanguageFile'],this['languageFileSectionName']=_0x231bfb['languageFileSectionName'],this['text']=eval(this['useLanguageFile'])?ig['game']['language']['selected'][this['languageFileSectionName']][_0x231bfb['text']]:_0x231bfb['text'],this['fontSize']=_0x231bfb['fontSize'],this['fontSize']||(this['fontSize']='24'),this['fontStyle']=_0x231bfb['fontStyle'],this['fontStyle']||(this['fontStyle']='Arial'),this['fontWeight']=_0x231bfb['fontWeight'],this['fontWeight']||(this['fontWeight']='bold'),this['fontColor']=_0x231bfb['fontColor'],this['fontColor']||(this['fontColor']='#fff'),this['backgroundBorderColor']=_0x231bfb['backgroundBorderColor'],this['backgroundColor']=_0x231bfb['backgroundColor'],this['backgroundHeight']=_0x231bfb['backgroundHeight']);

},'draw':function(){
this['parent'](),this['backgroundBorderColor']&&(ig['system']['context']['fillStyle']=this['backgroundBorderColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa-0x5,ig['system']['width'],this['backgroundHeight']+0xa)),this['backgroundColor']&&(ig['system']['context']['fillStyle']=this['backgroundColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa,ig['system']['width'],this['backgroundHeight'])),'undefined'==typeof wm&&(ig['system']['context']['fillStyle']=this['fontColor'],ig['system']['context']['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],ig['system']['context']['fillText'](this['text'],this['pos']['x']-ig['system']['context']['measureText'](this['text'])['width']/0x2,this['pos']['y']+this['size']['y']));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.panel-popup')['requires']('impact.entity')['defines'](function(){
EntityPanelPopup=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/panel.png',0xce1,0x733),'size':{
'x':0xce1,'y':0x733
},'init':function(_0x1efab0,_0x221eec,_0x13c233){
this['parent'](_0x1efab0,_0x221eec,_0x13c233),this['addAnim']('idle',0x1,[0x0]),this['setScale'](0.28,0.28);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.popup')['requires']('impact.entity','game.entities.text','game.entities.popups.panel-popup')['defines'](function(){
EntityPopup=ig['Entity']['extend']({
'_parent':null,'_arrayButtons':[],'_arrayElements':[],'_posYBegin':0x2ee,'bgfill':new ig['Image']('media/graphics/sprites/end-bg.png'),'init':function(_0x225c79,_0x190a51,_0x2e7bd4){
this['parent'](_0x225c79,_0x190a51,_0x2e7bd4),this['spawnElements']();

},'spawnElements':function(){
this['panel']=ig['game']['spawnEntity'](EntityPanelPopup,this['x'],this['y'],{
'zIndex':this['zIndex']+0x1
}),this['panel']['setAnchoredPosition'](-this['panel']['size']['x']/0x2,-this['panel']['size']['y']/0x2-0x64-this['_posYBegin'],'center-middle'),this['addElementToArray'](this['panel']);

},'spawnObject':function(_0x248b6d,_0x2c20e7){
return ig['game']['spawnEntity'](_0x248b6d,-0x270f,-0x270f,_0x2c20e7);

},'showPopup':function(){
for(var _0x245d3e=0x0;
_0x245d3e<this['_arrayElements']['length'];
_0x245d3e++)this['goto'](this['_arrayElements'][_0x245d3e],this['_arrayElements'][_0x245d3e]['anchoredPositionX'],this['_arrayElements'][_0x245d3e]['anchoredPositionY']+this['_posYBegin'],0.2,0x0,'show',null);

},'hidePopup':function(){
this['goto'](this['_arrayElements'][0x0],this['_arrayElements'][0x0]['anchoredPositionX'],this['_arrayElements'][0x0]['anchoredPositionY']-0x3*this['_posYBegin'],0.2,0x0,'hide',this['removeAllElementFromArray']['bind'](this));
for(var _0x357ce6=0x1;
_0x357ce6<this['_arrayElements']['length'];
_0x357ce6++)this['goto'](this['_arrayElements'][_0x357ce6],this['_arrayElements'][_0x357ce6]['anchoredPositionX'],this['_arrayElements'][_0x357ce6]['anchoredPositionY']-0x3*this['_posYBegin'],0.2,0x0,'hide',null);

},'addElementToArray':function(_0x1e7d3d){
this['_arrayElements']['push'](_0x1e7d3d);

},'removeAllElementFromArray':function(){
for(;
0x0<this['_arrayElements']['length'];
)this['_arrayElements']['pop']()['kill']();
this['kill']();

},'addButtonToArray':function(_0x282815){
this['_arrayButtons']['push'](_0x282815);

},'removeAllButtonFromArray':function(){
for(;
0x0<this['_arrayButtons']['length'];
)this['_arrayButtons']['pop']()['kill']();

},'enableAllbuttons':function(){
for(var _0x535f38=0x0;
_0x535f38<this['_arrayButtons']['length'];
_0x535f38++)this['_arrayButtons'][_0x535f38]['setEnable']();

},'disableAllButtons':function(){
for(var _0x519820=0x0;
_0x519820<this['_arrayButtons']['length'];
_0x519820++)this['_arrayButtons'][_0x519820]['setDisable']();

},'goto':function(_0x8d6e50,_0x29ef4c,_0x16e8f6,_0x206360,_0x3c8356,_0x4bfeff,_0x259ce7){
_0x8d6e50['tween']({
'anchoredPositionY':_0x16e8f6
},_0x206360,{
'onComplete':function(){
'hide'==_0x4bfeff&&_0x259ce7&&_0x259ce7();

}['bind'](_0x8d6e50),'delay':_0x3c8356,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'gotoScale':function(_0x54f290,_0x590ce6,_0x1d8ad4,_0xa2dea7){
_0x54f290['tween']({
'scale':{
'x':_0x590ce6,'y':_0x590ce6
}
},_0x1d8ad4,{
'onUpdate':function(){
_0x54f290['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](_0x54f290),'onComplete':function(){

}['bind'](_0x54f290),'delay':_0xa2dea7,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'draw':function(){
this['parent'](),ig['system']['context']['globalAlpha']=0.9;
var _0x5a4c85=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
ig['responsive']['drawScaledImage'](this['bgfill'],_0x5a4c85['x'],_0x5a4c85['y'],ig['system']['width']/this['bgfill']['width'],ig['system']['height']/this['bgfill']['height'],0.5,0.5);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.title-settings')['requires']('impact.entity')['defines'](function(){
EntityTitleSettings=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/settings.png',0x1f0,0x51),'size':{
'x':0x1f0,'y':0x51
},'init':function(_0x3077a5,_0x2ededb,_0x261297){
this['parent'](_0x3077a5,_0x2ededb,_0x261297),this['addAnim']('idle',0x1,[0x0]);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-onoff')['requires']('impact.entity')['defines'](function(){
EntityButtonOnoff=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'timeTween':0.1,'levelEffect':0x2,'completedEffect':!0x0,'textButton':null,'imgOn':null,'imgOff':null,'currentState':'on','isEnabled':!0x0,'init':function(_0x30d3d1,_0xafc6ae,_0x535d16){
this['parent'](_0x30d3d1,_0xafc6ae,_0x535d16);

},'clicked':function(){
this['completedEffect']&&this['isEnabled']&&(this['completedEffect']=!0x1,this['initState'](),ig['soundHandler']['sfxPlayer']['play']('button'),this['tween']({
'anchoredPositionY':this['anchoredPositionY']+this['levelEffect']
},this['timeTween'],{
'onComplete':function(){
this['tween']({
'anchoredPositionY':this['anchoredPositionY']-this['levelEffect']
},this['timeTween'],{
'onComplete':function(){
this['handleClicked'](),this['completedEffect']=!0x0;

}['bind'](this)
})['start']();

}['bind'](this)
})['start']());

},'setState':function(){

},'initState':function(){

},'update':function(){
this['parent'](),this['textButton']&&(this['textButton']['pos']={
'x':this['pos']['x']+this['size']['x']/0x2,'y':this['pos']['y']+this['size']['y']/0x3
});

},'clicking':function(){

},'released':function(){

},'handleClicked':function(){

},'kill':function(){
this['textButton']&&this['textButton']['kill'](),this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-sfx')['requires']('game.entities.buttons.button-onoff')['defines'](function(){
EntityButtonSfx=EntityButtonOnoff['extend']({
'init':function(_0x40de7c,_0x1cc705,_0x4e47b2){
this['parent'](_0x40de7c,_0x1cc705,_0x4e47b2),this['animSheet']=new ig['AnimationSheet'](this['imgOn']['path'],this['imgOn']['width'],this['imgOn']['height']),this['setState']();

},'setState':function(){
this['currentState']=0x0<ig['game']['load']('sound')?'on':'off',this['animSheet']['image']='off'==this['currentState']?this['imgOff']:this['imgOn'],this['addAnim']('idle',0x1,[0x0]),this['size']={
'x':this['imgOn']['width'],'y':this['imgOn']['height']
};

},'initState':function(){
'on'==this['currentState']?(this['currentState']='off',this['animSheet']['image']=this['imgOff'],ig['game']['save']('sound',0x0),ig['soundHandler']['sfxPlayer']['volume'](0x0),ig['game']['save']('music',0x0),ig['soundHandler']['bgmPlayer']['volume'](0x0)):(this['currentState']='on',this['animSheet']['image']=this['imgOn'],ig['game']['save']('sound',0x1),ig['soundHandler']['sfxPlayer']['volume'](0x1),ig['game']['save']('music',0.6),ig['soundHandler']['bgmPlayer']['volume'](0.6)),this['addAnim']('idle',0x1,[0x0]),this['size']={
'x':this['imgOn']['width'],'y':this['imgOn']['height']
};

},'handleClicked':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-bgm')['requires']('game.entities.buttons.button-onoff')['defines'](function(){
EntityButtonBgm=EntityButtonOnoff['extend']({
'init':function(_0x2dad45,_0x42da07,_0x52a6be){
this['parent'](_0x2dad45,_0x42da07,_0x52a6be),this['animSheet']=new ig['AnimationSheet'](this['imgOn']['path'],this['imgOn']['width'],this['imgOn']['height']),this['setState']();

},'setState':function(){
this['currentState']=0x0<ig['game']['load']('music')?'on':'off',this['animSheet']['image']='off'==this['currentState']?this['imgOff']:this['imgOn'],this['addAnim']('idle',0x1,[0x0]),this['size']={
'x':this['imgOn']['width'],'y':this['imgOn']['height']
};

},'initState':function(){
'on'==this['currentState']?(this['currentState']='off',this['animSheet']['image']=this['imgOff'],ig['game']['save']('music',0x0),ig['soundHandler']['sfxPlayer']['volume'](0x0)):(this['currentState']='on',this['animSheet']['image']=this['imgOn'],ig['game']['save']('music',0.5),ig['soundHandler']['sfxPlayer']['volume'](0.5)),this['addAnim']('idle',0x1,[0x0]),this['size']={
'x':this['imgOn']['width'],'y':this['imgOn']['height']
};

},'handleClicked':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-home')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonHome=EntityButton['extend']({
'_parentControl':null,'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/btn_home.png',0xde,0xde),'size':{
'x':0xde,'y':0xde
},'gAlpha':0x0,'targetAlpha':0x1,'isEnabled':!0x0,'onClickCallback':null,'init':function(_0x5a42f9,_0x503bf3,_0x530b4f){
this['parent'](_0x5a42f9,_0x503bf3,_0x530b4f),this['addAnim']('idle',0x1,[0x0]),!ig['global']['wm']&&null!=_0x530b4f['onClicked']&&(this['onClickCallback']=_0x530b4f['onClicked']);

},'clicked':function(){
this['isEnabled']&&(ig['soundHandler']['sfxPlayer']['play']('button'),this['tween']({
'anchoredPositionY':this['startYPos']+0x14
},0.2,{

})['start']());

},'leave':function(){
this['isEnabled']&&this['anchoredPositionY']!=this['startYPos']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{

})['start']();

},'clicking':function(){

},'released':function(){
this['isEnabled']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{
'onComplete':function(){
this['_parentControl']['onClickHome']();

}['bind'](this)
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.settings-popup')['requires']('game.entities.popups.popup','game.entities.popups.title-settings','game.entities.buttons.button-sfx','game.entities.buttons.button-bgm','game.entities.buttons.button-home')['defines'](function(){
EntitySettingsPopup=EntityPopup['extend']({
'init':function(_0xf34b07,_0x3fb2f1,_0x593f74){
this['parent'](_0xf34b07,_0x3fb2f1,_0x593f74);

},'spawnElements':function(){
this['parent'](),this['title']=ig['game']['spawnEntity'](EntityTitleSettings,-0x270f,-0x270f,{
'zIndex':this['zIndex']+0x1
}),this['buttonSfx']=ig['game']['spawnEntity'](EntityButtonSfx,-0x270f,-0x270f,{
'zIndex':this['zIndex']+0x1
}),this['buttonHome']=this['spawnObject'](EntityButtonHome,{
'zIndex':this['zIndex']+0x1,'_parentControl':this['_parent']
}),this['title']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-this['title']['size']['x']/0x2,this['panel']['anchoredPositionY']-0x8c,'center-middle'),this['buttonBgm']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-this['buttonBgm']['size']['x']/0x2,this['panel']['anchoredPositionY']+0x3c,'center-middle'),this['buttonSfx']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-this['buttonSfx']['size']['x']/0x2,this['panel']['anchoredPositionY']+0xfa,'center-middle'),this['buttonHome']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-this['buttonHome']['size']['x']/0x2,this['panel']['anchoredPositionY']+0x226,'center-middle'),this['buttonHome']['startYPos']=this['buttonHome']['anchoredPositionY']+this['_posYBegin'],this['addElementToArray'](this['title']),this['addElementToArray'](this['buttonSfx']),this['addElementToArray'](this['buttonBgm']),this['addElementToArray'](this['buttonHome']),ig['game']['sortEntitiesDeferred']();

},'handleButton':function(){
this['buttonHome']['isEnabled']=!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-sfx2')['requires']('game.entities.buttons.button-sfx')['defines'](function(){
EntityButtonSfx2=EntityButtonSfx['extend']({
'imgOn':new ig['Image']('media/graphics/sprites/btn-sound-on.png'),'imgOff':new ig['Image']('media/graphics/sprites/btn-sound-off.png'),'init':function(_0x263357,_0x4bedca,_0x2d440c){
this['parent'](_0x263357,_0x4bedca,_0x2d440c);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.title-controller')['requires']('impact.entity','plugins.handlers.size-handler','game.entities.buttons.button-play','game.entities.buttons.button-more-games','game.entities.popups.settings-popup','game.entities.buttons.button-sfx2')['defines'](function(){
EntityTitleController=ig['Entity']['extend']({
'playBtn':null,'bgfill':new ig['Image']('media/graphics/sprites/bg-fill.png'),'gameIcon':new ig['Image']('media/graphics/sprites/game-icon.png'),'init':function(_0x4a1bcb,_0x4e044d,_0x1859d5){
this['parent'](_0x4a1bcb,_0x4e044d,_0x1859d5),ig['game']['titleController']=this,ig['game']['gameController']=null,this['playBtn']=ig['game']['spawnEntity'](EntityButtonPlay,-0x3e8,0xd2,{
'zIndex':this['zIndex']+0x1,'onClicked':function(){
this['startTransitionOut']();

}['bind'](this)
}),this['settingsBtn']=ig['game']['spawnEntity'](EntityButtonMoreGames,-0x4b0,0x1e0,{
'zIndex':this['zIndex']+0x1,'onClicked':function(){
this['onClickSettings']();

}['bind'](this)
}),this['settingsBtn']['setAnchoredPosition'](-this['settingsBtn']['size']['x']/0x2,0x19a,'center-middle'),ig['btnFullScreen']=ig['game']['spawnEntity'](ig['FullscreenButton'],0x14,0x14,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen.png')
}),this['sfxBtn']=ig['game']['spawnEntity'](EntityButtonSfx2,-0x270f,-0x270f,{
'zIndex':this['zIndex']+0x1
}),this['sfxBtn']['setAnchoredPosition'](-this['sfxBtn']['size']['x']-0x14,0x14,'top-right');

},'startTransitionOut':function(){
ig['game']['director']['nextLevel']();

},'onClickSettings':function(){
this['settingsBtn']['isEnabled']=!0x1,this['playBtn']['isEnabled']=!0x1,this['settingsPopup']=ig['game']['spawnEntity'](EntitySettingsPopup,0x0,0x0,{
'zIndex':this['zIndex']+0x1,'_parent':this
}),this['settingsPopup']['showPopup']();

},'onClickHome':function(){
this['settingsBtn']['isEnabled']=!0x0,this['playBtn']['isEnabled']=!0x0,this['settingsPopup']['handleButton'](),this['settingsPopup']['hidePopup']();

},'draw':function(){
this['parent']();
var _0x2ffb0a=ig['system']['context'];
_0x2ffb0a['fillStyle']='#fec745',_0x2ffb0a['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x2ffb0a=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x2294ce=ig['system']['width']/this['bgfill']['width'],_0x13cdeb=ig['system']['height']/this['bgfill']['height'],_0x2294ce=_0x2294ce>_0x13cdeb?_0x2294ce:_0x13cdeb;
ig['responsive']['drawScaledImage'](this['bgfill'],_0x2ffb0a['x'],_0x2ffb0a['y'],_0x2294ce,_0x2294ce,0.5,0.5),this['gameIcon']['draw'](_0x2ffb0a['x']-this['gameIcon']['width']/0x2,_0x2ffb0a['y']-this['gameIcon']['height']/0x2-0x12c);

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

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.cat')['requires']('impact.entity')['defines'](function(){
EntityCat=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/cat.png',0xc3,0xe4),'size':{
'x':0xc3,'y':0xe4
},'init':function(_0x2d4dd3,_0x487912,_0x5625d0){
this['parent'](_0x2d4dd3,_0x487912,_0x5625d0),this['setAnchoredPosition'](_0x2d4dd3-this['size']['x']/0x2+0x3e8,_0x487912-this['size']['y']/0x2,'center-middle'),this['addAnim']('idle',0x1,[0x0]),this['showPos']=this['anchoredPositionY'],ig['game']['sortEntitiesDeferred']();

},'draw':function(){
this['parent']();

},'forceToPosition':function(_0x343227){
this['anchoredPositionX']=_0x343227['anchoredPositionX']+(_0x343227['size']['x']-this['size']['x'])/0x2,this['anchoredPositionY']=_0x343227['anchoredPositionY']+0x14;

},'moveToPosition':function(_0x20491f){
ig['game']['inProgress']=!0x0,ig['soundHandler']['sfxPlayer']['play']('hide'),this['tween']({
'anchoredPositionY':_0x20491f['anchoredPositionY']+0x14
},0.5,{
'onComplete':function(){
this['currentAnim']['alpha']=0x0,ig['game']['gameController']['startGameplay']();

}['bind'](this)
})['start']();

},'showCat':function(){
this['tween']({
'anchoredPositionY':this['anchoredPositionY']
},0.05,{
'onComplete':function(){
this['currentAnim']['alpha']=0x1;

}['bind'](this)
})['start'](),this['tween']({
'anchoredPositionY':this['showPos']
},0.5,{
'onComplete':function(){
Math['random'](),console['log']('bark2'),ig['game']['gameController']['isCorrect']?(ig['soundHandler']['sfxPlayer']['play']('bark2'),this['tween']({
'anchoredPositionY':this['showPos']
},0x1,{
'onComplete':function(){
ig['game']['gameController']['nextRound']();

}['bind'](this)
})['start']()):(ig['soundHandler']['sfxPlayer']['play']('bark1'),ig['game']['gameController']['showResult']());

}['bind'](this)
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.box')['requires']('game.entities.buttons.button')['defines'](function(){
EntityBox=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/box.png',0x151,0xf3),'size':{
'x':0x151,'y':0xf3
},'gAlpha':0x0,'targetAlpha':0x1,'isEnabled':!0x0,'index':0x0,'shaking':!0x1,'init':function(_0xe9fe20,_0xfd216b,_0xa892cb){
this['parent'](_0xe9fe20,_0xfd216b,_0xa892cb),this['setAnchoredPosition'](_0xe9fe20-this['size']['x']/0x2+0x5dc,_0xfd216b-this['size']['y']/0x2,'center-middle'),this['addAnim']('idle',0x1,[0x0]),ig['global']['wm']||(this['startYPos']=this['anchoredPositionY']);

},'clicked':function(){
console['log']('Enabled\x20:\x20'+this['isEnabled']+',\x20progress\x20:\x20'+ig['game']['inProgress']);

},'leave':function(){

},'clicking':function(){

},'released':function(){
this['isEnabled']&&!ig['game']['inProgress']&&!ig['game']['gameController']['pausedGame']&&!this['shaking']&&(this['shakeCount']=0x0,this['shaking']=!0x0,this['shakeBox']());

},'shakeBox':function(){
var _0x5e57f3=0.1*Math['random']();
this['tween']({
'currentAnim':{
'angle':_0x5e57f3
}
},0.05,{
'onComplete':function(){
var _0xbffe3a=-0.1*Math['random']();
this['tween']({
'currentAnim':{
'angle':_0xbffe3a
}
},0.05,{
'onComplete':function(){
this['shakeCount']++,0x5>this['shakeCount']?this['shakeBox']():this['tween']({
'currentAnim':{
'angle':0x0
}
},0.05,{
'onComplete':function(){
this['shaking']=!0x1,ig['game']['gameController']['onChoseBox'](this);

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-playagain')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonPlayagain=EntityButton['extend']({
'_parentControl':null,'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/btn_replay.png',0xdd,0xde),'size':{
'x':0xdd,'y':0xde
},'gAlpha':0x0,'targetAlpha':0x1,'isEnabled':!0x0,'onClickCallback':null,'init':function(_0x19f186,_0x29a27d,_0x59231d){
this['parent'](_0x19f186,_0x29a27d,_0x59231d),this['addAnim']('idle',0x1,[0x0]),!ig['global']['wm']&&null!=_0x59231d['onClicked']&&(this['onClickCallback']=_0x59231d['onClicked']);

},'clicked':function(){
this['isEnabled']&&(ig['soundHandler']['sfxPlayer']['play']('button'),this['tween']({
'anchoredPositionY':this['startYPos']+0x14
},0.2,{

})['start']());

},'leave':function(){
this['isEnabled']&&this['anchoredPositionY']!=this['startYPos']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{

})['start']();

},'clicking':function(){

},'released':function(){
this['isEnabled']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{
'onComplete':function(){
this['_parentControl']['onClickReplay']();

}['bind'](this)
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.result-controller')['requires']('impact.entity','plugins.io.storage-manager','game.entities.buttons.button-home','game.entities.buttons.button-playagain')['defines'](function(){
EntityResultController=ig['Entity']['extend']({
'size':{
'x':0x210,'y':0x258
},'bgfill':new ig['Image']('media/graphics/sprites/end-bg.png'),'replayImage':new ig['Image']('media/graphics/sprites/tryagain-icon.png'),'correctImage':new ig['Image']('media/graphics/sprites/youdidit.png'),'scoreFrame':new ig['Image']('media/graphics/sprites/score-frame.png'),'bestScoreFrame':new ig['Image']('media/graphics/sprites/score-frame.png'),'replayBtn':null,'bestScore':0x0,'_posYBegin':0x2ee,'init':function(_0x14f62a,_0x2f0a5a,_0x97dc73){
this['parent'](_0x14f62a,_0x2f0a5a,_0x97dc73),this['bestScore']=ig['game']['load']('bestScore'),this['setAnchoredPosition'](_0x14f62a-this['size']['x']/0x2,_0x2f0a5a-this['size']['y']/0x2,'middle-center'),this['homeBtn']=ig['game']['spawnEntity'](EntityButtonHome,0x0,0x1f4,{
'zIndex':this['zIndex']+0x1,'_parentControl':this
}),this['replayBtn']=ig['game']['spawnEntity'](EntityButtonPlayagain,0x0,0x1f4,{
'zIndex':this['zIndex']+0x1,'_parentControl':this
}),this['homeBtn']['setAnchoredPosition'](-this['homeBtn']['size']['x']-0x1e,0x17c,'center-middle'),this['replayBtn']['setAnchoredPosition'](0x1e,0x17c,'center-middle'),this['homeBtn']['startYPos']=this['homeBtn']['anchoredPositionY'],this['replayBtn']['startYPos']=this['replayBtn']['anchoredPositionY'],ig['game']['sortEntitiesDeferred'](),console['log']('end\x20game');

},'onClickHome':function(){
ig['game']['director']['jumpTo'](LevelTitle);

},'onClickReplay':function(){
ig['game']['director']['jumpTo'](LevelGame);

},'draw':function(){
this['parent']();
var _0x41aa9c=ig['system']['context'],_0x1673c4=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
ig['responsive']['drawScaledImage'](this['bgfill'],_0x1673c4['x'],_0x1673c4['y'],ig['system']['width']/this['bgfill']['width'],ig['system']['height']/this['bgfill']['height'],0.5,0.5),_0x41aa9c['globalAlpha']=0x1,this['correct']?this['correctImage']['draw'](_0x1673c4['x']-this['correctImage']['width']/0x2,_0x1673c4['y']-this['correctImage']['height']/0x2-0x64):this['replayImage']['draw'](_0x1673c4['x']-this['replayImage']['width']/0x2,_0x1673c4['y']-this['replayImage']['height']/0x2-0xfa),this['scoreFrame']['draw'](_0x1673c4['x']-this['scoreFrame']['width']/0x2,_0x1673c4['y']-this['scoreFrame']['height']/0x2+0x64),this['bestScoreFrame']['draw'](_0x1673c4['x']-this['bestScoreFrame']['width']/0x2,_0x1673c4['y']-this['bestScoreFrame']['height']/0x2+0xfa),_0x41aa9c['font']='50px\x20truenobd',_0x41aa9c['fillStyle']='#009933',_0x41aa9c['textAlign']='center',_0x41aa9c['textBaseline']='middle',_0x41aa9c['fillText'](_STRINGS['Game']['Score'],_0x1673c4['x']-0x2d,_0x1673c4['y']+0x6c),_0x41aa9c['textAlign']='left',ig['game']['gameController']['correctAnswer']=0xa,_0x41aa9c['fillText'](ig['game']['gameController']['correctAnswer'],_0x1673c4['x']+0x91,_0x1673c4['y']+0x6c),_0x41aa9c['textAlign']='center',_0x41aa9c['fillText'](_STRINGS['Game']['BestScore'],_0x1673c4['x']-0x2d,_0x1673c4['y']+0x102),_0x41aa9c['textAlign']='left',this['bestScore']=0xa,_0x41aa9c['fillText'](this['bestScore'],_0x1673c4['x']+0x8c,_0x1673c4['y']+0x102);

},'onReplayClicked':function(){
ig['game']['director']['previousLevel']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-continue')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonContinue=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'correctSheet':new ig['AnimationSheet']('media/graphics/sprites/btn-continue.png',0x1d4,0x97),'size':{
'x':0x2a8,'y':0x8f
},'gAlpha':0x0,'targetAlpha':0x1,'isEnabled':!0x0,'onClickCallback':null,'correct':!0x0,'init':function(_0x1c2fca,_0x593b8c,_0x4d9266){
this['parent'](_0x1c2fca,_0x593b8c,_0x4d9266),ig['global']['wm']||(null!=_0x4d9266['onClicked']&&(this['onClickCallback']=_0x4d9266['onClicked']),this['currentAnim']=this['answerCorrect']=new ig['Animation'](this['correctSheet'],0x1,[0x0]),this['size']['x']=this['currentAnim']['sheet']['image']['width'],this['setAnchoredPosition'](_0x1c2fca-this['size']['x']/0x2,_0x593b8c-this['size']['y']/0x2,'center-middle'),this['startYPos']=this['anchoredPositionY']);

},'clicked':function(){
this['isEnabled']&&(ig['soundHandler']['sfxPlayer']['play']('button'),this['tween']({
'anchoredPositionY':this['startYPos']+0x14
},0.2,{

})['start']());

},'leave':function(){
this['anchoredPositionY']!=this['startYPos']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{

})['start']();

},'clicking':function(){

},'released':function(){
this['isEnabled']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{
'onComplete':function(){
if(null!=this['onClickCallback'])this['onClickCallback']();

}['bind'](this)
})['start']();

},'draw':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.answer-popup-controller')['requires']('impact.entity','plugins.io.storage-manager','game.entities.buttons.button-continue')['defines'](function(){
EntityAnswerPopupController=ig['Entity']['extend']({
'size':{
'x':0x210,'y':0x12c
},'replayBtn':null,'text':null,'bgfill':new ig['Image']('media/graphics/sprites/end-bg.png'),'correctImage':new ig['Image']('media/graphics/sprites/correct-icon.png'),'wrongImage':new ig['Image']('media/graphics/sprites/wrong-icon.png'),'correct':!0x0,'init':function(_0x220171,_0x486b09,_0x4070c9){
this['parent'](_0x220171,_0x486b09,_0x4070c9),this['setAnchoredPosition'](_0x220171-this['size']['x']/0x2,_0x486b09-this['size']['y']/0x2,'middle-center'),this['continueBtn']=ig['game']['spawnEntity'](EntityButtonContinue,0x0,0x226,{
'correct':this['correct'],'zIndex':this['zIndex']+0x1,'onClicked':function(){
this['onReplayClicked']();

}['bind'](this)
}),ig['game']['sortEntitiesDeferred']();

},'draw':function(){
this['parent']();
var _0x138e91=ig['system']['context'];
_0x138e91['globalAlpha']=0.9;
var _0x101aa1=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
ig['responsive']['drawScaledImage'](this['bgfill'],_0x101aa1['x'],_0x101aa1['y'],ig['system']['width']/this['bgfill']['width'],ig['system']['height']/this['bgfill']['height'],0.5,0.5),_0x138e91['globalAlpha']=0x1,this['correct']?this['correctImage']['draw'](_0x101aa1['x']-this['correctImage']['width']/0x2,_0x101aa1['y']-this['correctImage']['height']/0x2+0x8c):this['wrongImage']['draw'](_0x101aa1['x']-this['wrongImage']['width']/0x2,_0x101aa1['y']-this['wrongImage']['height']/0x2+0x8c);

},'onReplayClicked':function(){
ig['game']['gameController']['onContinue']();

},'kill':function(){
this['parent'](),null!=this['continueBtn']&&this['continueBtn']['kill']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-pause')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonPause=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'correctSheet':new ig['AnimationSheet']('media/graphics/sprites/btn-pause.png',0x77,0x77),'size':{
'x':0x77,'y':0x77
},'gAlpha':0x0,'targetAlpha':0x1,'isEnabled':!0x0,'onClickCallback':null,'correct':!0x0,'_parent':null,'init':function(_0x1caf75,_0x364ab9,_0x5abd9e){
this['parent'](_0x1caf75,_0x364ab9,_0x5abd9e),ig['global']['wm']||(null!=_0x5abd9e['onClicked']&&(this['onClickCallback']=_0x5abd9e['onClicked']),this['currentAnim']=this['answerCorrect']=new ig['Animation'](this['correctSheet'],0x1,[0x0]),this['size']['x']=this['currentAnim']['sheet']['image']['width']);

},'clicked':function(){
this['isEnabled']&&(ig['soundHandler']['sfxPlayer']['play']('button'),this['tween']({
'anchoredPositionY':this['startYPos']+0x14
},0.2,{

})['start']());

},'leave':function(){
this['anchoredPositionY']!=this['startYPos']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{

})['start']();

},'clicking':function(){

},'released':function(){
this['isEnabled']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{
'onComplete':function(){
this['_parent']['onClickPause']();

}['bind'](this)
})['start']();

},'draw':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.title-pause')['requires']('impact.entity')['defines'](function(){
EntityTitlePause=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/paused.png',0x198,0x54),'size':{
'x':0x198,'y':0x54
},'init':function(_0x2570ad,_0x2ba8bf,_0x3723ed){
this['parent'](_0x2570ad,_0x2ba8bf,_0x3723ed),this['addAnim']('idle',0x1,[0x0]);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-next')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonNext=EntityButton['extend']({
'_parentControl':null,'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/btn-play.png',0x11b,0x11c),'size':{
'x':0x11b,'y':0x11c
},'gAlpha':0x0,'targetAlpha':0x1,'isEnabled':!0x0,'onClickCallback':null,'init':function(_0x2c8f24,_0x408bfa,_0x22cc83){
this['parent'](_0x2c8f24,_0x408bfa,_0x22cc83),this['addAnim']('idle',0x1,[0x0]),!ig['global']['wm']&&null!=_0x22cc83['onClicked']&&(this['onClickCallback']=_0x22cc83['onClicked']);

},'clicked':function(){
this['isEnabled']&&(ig['soundHandler']['sfxPlayer']['play']('button'),this['tween']({
'anchoredPositionY':this['startYPos']+0x14
},0.2,{

})['start']());

},'leave':function(){
this['isEnabled']&&this['anchoredPositionY']!=this['startYPos']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{

})['start']();

},'clicking':function(){

},'released':function(){
this['isEnabled']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{
'onComplete':function(){
this['_parentControl']['onClickContinue']();

}['bind'](this)
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.pause-popup')['requires']('game.entities.popups.popup','game.entities.popups.title-pause','game.entities.buttons.button-sfx','game.entities.buttons.button-bgm','game.entities.buttons.button-home','game.entities.buttons.button-playagain','game.entities.buttons.button-next')['defines'](function(){
EntityPausePopup=EntityPopup['extend']({
'init':function(_0x19c2ac,_0x220c04,_0x1ec2c8){
this['parent'](_0x19c2ac,_0x220c04,_0x1ec2c8);

},'spawnElements':function(){
this['parent'](),this['title']=ig['game']['spawnEntity'](EntityTitlePause,-0x270f,-0x270f,{
'zIndex':this['zIndex']+0x1
}),this['buttonHome']=this['spawnObject'](EntityButtonHome,{
'zIndex':this['zIndex']+0x1,'_parentControl':this['_parent']
}),this['buttonContinue']=this['spawnObject'](EntityButtonNext,{
'zIndex':this['zIndex']+0x1,'_parentControl':this['_parent']
}),this['buttonContinue']['setScale'](0.8,0.8),this['buttonReplay']=this['spawnObject'](EntityButtonPlayagain,{
'zIndex':this['zIndex']+0x1,'_parentControl':this['_parent']
}),this['title']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-this['title']['size']['x']/0x2,this['panel']['anchoredPositionY']-0x8c,'center-middle'),this['buttonHome']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-1.65*this['buttonHome']['size']['x'],this['panel']['anchoredPositionY']+0x7d,'center-middle'),this['buttonContinue']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2-this['buttonContinue']['size']['x']/0x2,this['panel']['anchoredPositionY']+0x7d,'center-middle'),this['buttonReplay']['setAnchoredPosition'](this['panel']['anchoredPositionX']+this['panel']['size']['x']/0x2+0.65*this['buttonReplay']['size']['x'],this['panel']['anchoredPositionY']+0x7d,'center-middle'),this['buttonHome']['startYPos']=this['buttonHome']['anchoredPositionY']+this['_posYBegin'],this['buttonContinue']['startYPos']=this['buttonContinue']['anchoredPositionY']+this['_posYBegin'],this['buttonReplay']['startYPos']=this['buttonReplay']['anchoredPositionY']+this['_posYBegin'],this['addElementToArray'](this['title']),this['addElementToArray'](this['buttonHome']),this['addElementToArray'](this['buttonContinue']),this['addElementToArray'](this['buttonReplay']),ig['game']['sortEntitiesDeferred']();

},'handleButton':function(){
this['buttonHome']['isEnabled']=!0x1,this['buttonContinue']['isEnabled']=!0x1,this['buttonReplay']['isEnabled']=!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.game-controller')['requires']('impact.entity','plugins.io.storage-manager','game.entities.gameplay.cat','game.entities.gameplay.box','game.entities.controllers.result-controller','game.entities.controllers.answer-popup-controller','game.entities.buttons.button-pause','game.entities.popups.pause-popup','game.entities.buttons.button-sfx2')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'currentRound':0x1,'cat':null,'boxes':[],'correctAnswer':0x0,'resultPanel':null,'continuePopup':null,'isCorrect':!0x1,'bgfill':new ig['Image']('media/graphics/sprites/bg-fill.png'),'roundImg':new ig['Image']('media/graphics/sprites/round.png'),'pausedGame':!0x1,'shuffleDuration':0x1,'init':function(_0x21f32c,_0x3dce01,_0x28de50){
this['parent'](_0x21f32c,_0x3dce01,_0x28de50),ig['game']['titleController']=null,ig['game']['gameController']=this,this['pauseBtn']=ig['game']['spawnEntity'](EntityButtonPause,-0x270f,-0x270f,{
'zIndex':this['zIndex']+0x1,'_parent':this
}),this['pauseBtn']['setAnchoredPosition'](-this['pauseBtn']['size']['x']-0x14,0x14,'top-right'),this['pauseBtn']['startYPos']=this['pauseBtn']['anchoredPositionY'],this['sfxBtn']=ig['game']['spawnEntity'](EntityButtonSfx2,-0x270f,-0x270f,{
'zIndex':this['zIndex']+0x1
}),this['sfxBtn']['setAnchoredPosition'](-this['sfxBtn']['size']['x']-0x14,0xa0,'top-right'),this['initRound'](),ig['game']['sortEntitiesDeferred']();

},'initRound':function(){
ig['game']['inProgress']=!0x0,null==this['cat']&&(this['cat']=ig['game']['spawnEntity'](EntityCat,-0x3e8,-0x37,{
'zIndex':this['zIndex']+0x1
}));
if(0x0>=this['boxes']['length'])for(var _0x429ca7=0x0;
0x3>_0x429ca7;
_0x429ca7++){
var _0x529faf=ig['game']['spawnEntity'](EntityBox,-0x79e+0x1c2*_0x429ca7,0x96,{
'zIndex':this['zIndex']+0x2,'index':_0x429ca7
});
this['boxes']['push'](_0x529faf);

}this['delay']=0x0,ig['soundHandler']['sfxPlayer']['play']('bark1'),this['tween']({
'delay':0x1
},0x1,{
'onComplete':function(){
this['cat']['moveToPosition'](this['boxes'][0x1]);

}['bind'](this)
})['start']();

},'onChoseBox':function(_0x390952){
this['pausedGame']||(ig['game']['inProgress']=!0x0,this['isCorrect']=!0x1,0x1==_0x390952['index']&&(this['correctAnswer']+=0x1,this['isCorrect']=!0x0),this['cat']['forceToPosition'](this['boxes'][0x1]),this['cat']['showCat']());

},'onClickPause':function(){
this['pausePopup']=ig['game']['spawnEntity'](EntityPausePopup,0x0,0x0,{
'zIndex':this['zIndex']+0x270f,'_parent':this
}),this['pausePopup']['showPopup'](),this['pausedGame']=!0x0,this['pauseBtn']['isEnabled']=!0x1,this['sfxBtn']['isEnabled']=!0x1;

},'onClickHome':function(){
this['pausePopup']['handleButton'](),this['pausePopup']['hidePopup'](),ig['game']['director']['jumpTo'](LevelTitle);

},'onClickContinue':function(){
this['pausePopup']['handleButton'](),this['pausePopup']['hidePopup'](),this['pausedGame']=!0x1,this['pauseBtn']['isEnabled']=!0x0,this['sfxBtn']['isEnabled']=!0x0;

},'onClickReplay':function(){
for(this['cat']&&this['cat']['kill']();
0x0<ig['game']['getEntitiesByType'](EntityBox)['length'];
)ig['game']['getEntitiesByType'](EntityBox)[0x0]['kill']();
this['pausePopup']['handleButton'](),this['pausePopup']['hidePopup'](),ig['game']['director']['jumpTo'](LevelGame);

},'nextRound':function(){
ig['game']['inProgress']=!0x0,null==this['continuePopup']&&(this['continuePopup']=ig['game']['spawnEntity'](EntityAnswerPopupController,0x0,0x0,{
'correct':this['isCorrect'],'zIndex':this['zIndex']+0x64,'text':this['isCorrect']?'CORRECT\x20ANSWER':'WRONG\x20ANSWER'
}),this['pauseBtn']['isEnabled']=!0x1);

},'showResult':function(){
var _0x7a7c2d=ig['game']['load']('bestScore');
this['correctAnswer']>=_0x7a7c2d&&ig['game']['save']('bestScore',this['correctAnswer']),this['resultPanel']=ig['game']['spawnEntity'](EntityResultController,0x0,0x0,{
'correct':this['isCorrect'],'zIndex':this['zIndex']+0x64
}),this['pauseBtn']['isEnabled']=!0x1;

},'startGameplay':function(){
this['totalShuffle']=this['currentRound']+0x3,0x17<this['totalShuffle']&&(this['totalShuffle']=0x17),this['shuffleCount']=0x0,this['shuffleDuration']-=0.1,0.25>this['shuffleDuration']&&(this['shuffleDuration']=0.25),0xa<this['currentRound']&&0x4>this['boxes']['length']?(this['shuffleDuration']=0.5,this['tween']({

},0x1,{
'onComplete':function(){
var _0x59cded;
_0x59cded=ig['game']['spawnEntity'](EntityBox,0x0,0x96,{
'zIndex':this['zIndex']+0x2,'index':0x3
}),_0x59cded['setScale'](0.01,0.01),this['boxes']['push'](_0x59cded);
for(_0x59cded=0x1;
_0x59cded<this['boxes']['length']-0x1;
_0x59cded++)this['boxes'][_0x59cded]['tween']({
'anchoredPositionX':(_0x59cded-this['boxes']['length']/0x2)*this['boxes'][_0x59cded]['size']['x']
},0.5)['start']();
this['boxes'][0x0]['tween']({
'anchoredPositionX':(0x0-this['boxes']['length']/0x2)*this['boxes'][0x0]['size']['x']
},0.5,{
'onComplete':function(){
this['boxes'][0x3]['setScale'](0x1,0x1),this['boxes'][0x3]['anchoredPositionX']=(0x3-this['boxes']['length']/0x2)*this['boxes'][0x3]['size']['x'],this['showCatAgain']();

}['bind'](this)
})['start'](),this['tween']({

},3.5,{
'onComplete':function(){
this['shuffleBoxes']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']()):this['shuffleBoxes']();

},'showCatAgain':function(){
this['cat']['forceToPosition'](this['boxes'][0x1]),this['cat']['currentAnim']['alpha']=0x1,ig['soundHandler']['sfxPlayer']['play']('bark2'),this['cat']['tween']({
'anchoredPositionY':this['cat']['showPos']
},0.5,{
'onComplete':function(){
this['cat']['tween']({
'anchoredPositionY':this['boxes'][0x0]['anchoredPositionY']+0x14
},0.5,{
'onComplete':function(){
this['cat']['currentAnim']['alpha']=0x0;

}['bind'](this),'delay':0.5
})['start']();

}['bind'](this)
})['start']();

},'shuffleBoxes':function(){
for(var _0x3a301a=[],_0x3f287d=0x0;
_0x3f287d<this['boxes']['length'];
_0x3f287d++)_0x3a301a['push'](this['boxes'][_0x3f287d]);
var _0x24c5f5=Math['floor'](Math['random']()*_0x3a301a['length']),_0x3f287d=_0x3a301a[_0x24c5f5];
_0x3a301a['splice'](_0x24c5f5,0x1);
var _0x24c5f5=Math['floor'](Math['random']()*_0x3a301a['length']),_0x5bcb95=_0x3a301a[_0x24c5f5];
_0x3a301a['splice'](_0x24c5f5,0x1),ig['soundHandler']['sfxPlayer']['play']('shuffle'),_0x3a301a=_0x3f287d['anchoredPositionX'],_0x24c5f5=_0x5bcb95['anchoredPositionX'],_0x3f287d['tween']({
'anchoredPositionX':_0x24c5f5
},this['shuffleDuration'])['start'](),_0x5bcb95['tween']({
'anchoredPositionX':_0x3a301a
},this['shuffleDuration'],{
'onComplete':function(_0x13e69d,_0x12e5cc,_0x573bd7,_0x343bf0){
this['shuffleCount']++,_0x13e69d['anchoredPositionX']=_0x12e5cc,_0x573bd7['anchoredPositionX']=_0x343bf0,this['shuffleCount']<this['totalShuffle']?this['shuffleBoxes']():ig['game']['inProgress']=!0x1;

}['bind'](this,_0x5bcb95,_0x3a301a,_0x3f287d,_0x24c5f5)
})['start']();

},'onContinue':function(){
this['pauseBtn']['isEnabled']=!0x0,null!=this['continuePopup']&&(this['continuePopup']['kill'](),this['continuePopup']=null),this['currentRound']+=0x1,this['cat']['moveToPosition'](this['boxes'][0x1]);

},'draw':function(){
this['parent']();
var _0x360cfe=ig['system']['context'],_0x38a31a=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x5e78f2=ig['system']['width']/this['bgfill']['width'],_0x30f1e3=ig['system']['height']/this['bgfill']['height'],_0x5e78f2=_0x5e78f2>_0x30f1e3?_0x5e78f2:_0x30f1e3;
ig['responsive']['drawScaledImage'](this['bgfill'],_0x38a31a['x'],_0x38a31a['y'],_0x5e78f2,_0x5e78f2,0.5,0.5),this['roundImg']['draw'](_0x38a31a['x']-this['roundImg']['width']/0x2,0x12c-this['roundImg']['height']/0x2),_0x360cfe['font']='60px\x20truenobd',_0x360cfe['fillStyle']='#FFF',_0x360cfe['textAlign']='center',_0x360cfe['textBaseline']='middle',_0x360cfe['fillText'](_STRINGS['Game']['Round']+'\x20'+this['currentRound'],_0x38a31a['x'],0x136),ig['game']['inProgress']||(_0x360cfe['fillStyle']='#fff',_0x360cfe['fillText'](_STRINGS['Game']['GameDesc'][(this['currentRound']>ig['game']['totalRound']?ig['game']['totalRound']:this['currentRound'])-0x1],_0x38a31a['x'],ig['responsive']['height']-0x12c));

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

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.patches.fps-limit-patch','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.data.vector','plugins.data.color-rgb','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.scale','plugins.responsive.responsive-plugin','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.title','game.levels.game')['defines'](function(){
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
'name':'Wheres-the-robber','version':'1.0.0','frameworkVersion':'1.0.17','sessionData':{

},'io':null,'paused':![],'tweens':null,'totalRound':0x3,'inProgress':![],'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),this['finalize']();

},'initData':function(){
return this['sessionData']={
'sound':0x1,'music':0.6,'level':0x1,'score':0x0,'bestScore':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x5ba0b3=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x5ba0b3,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x5ba0b3);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x1ffbd4){
console['log'](_0x1ffbd4);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
ig['ua']['mobile']?this['director']=new ig['Director'](this,[LevelOpening,LevelTitle,LevelGame]):this['director']=new ig['Director'](this,[LevelOpening,LevelTitle,LevelGame]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x317772){
console['log'](_0x317772),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

}else this['director']['loadLevel'](this['director']['currentLevel']);
(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled'])&&this['spawnEntity'](EntityPointerSelector,0x32,0x32);
var _0x3fee2a=ig['game']['load']('sound'),_0xcd5e8=ig['game']['load']('music');
ig['soundHandler']['sfxPlayer']['volume'](_0x3fee2a),ig['soundHandler']['bgmPlayer']['volume'](_0xcd5e8);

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

},'showOverlay':function(_0x1079ae){
for(i=0x0;
i<_0x1079ae['length'];
i++){
if($('#'+_0x1079ae[i]))$('#'+_0x1079ae[i])['show']();
if(document['getElementById'](_0x1079ae[i]))document['getElementById'](_0x1079ae[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x24daab){
for(i=0x0;
i<_0x24daab['length'];
i++){
if($('#'+_0x24daab[i]))$('#'+_0x24daab[i])['hide']();
if(document['getElementById'](_0x24daab[i]))document['getElementById'](_0x24daab[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0xf588c6=0x0;
_0xf588c6<this['entities']['length'];
_0xf588c6++){
this['entities'][_0xf588c6]['ignorePause']&&this['entities'][_0xf588c6]['update']();

}
},'checkWhilePaused':function(){
var _0x5a4ffc={

};
for(var _0x4e8075=0x0;
_0x4e8075<this['entities']['length'];
_0x4e8075++){
var _0x3fa70d=this['entities'][_0x4e8075];
if(_0x3fa70d['ignorePause']){
if(_0x3fa70d['type']==ig['Entity']['TYPE']['NONE']&&_0x3fa70d['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x3fa70d['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x2477e3={

},_0x4f5403=Math['floor'](_0x3fa70d['pos']['x']/this['cellSize']),_0x2961ff=Math['floor'](_0x3fa70d['pos']['y']/this['cellSize']),_0x47ccb9=Math['floor']((_0x3fa70d['pos']['x']+_0x3fa70d['size']['x'])/this['cellSize'])+0x1,_0x5a0e19=Math['floor']((_0x3fa70d['pos']['y']+_0x3fa70d['size']['y'])/this['cellSize'])+0x1;
for(var _0x2951ff=_0x4f5403;
_0x2951ff<_0x47ccb9;
_0x2951ff++){
for(var _0x371317=_0x2961ff;
_0x371317<_0x5a0e19;
_0x371317++){
if(!_0x5a4ffc[_0x2951ff])_0x5a4ffc[_0x2951ff]={

},_0x5a4ffc[_0x2951ff][_0x371317]=[_0x3fa70d];
else{
if(!_0x5a4ffc[_0x2951ff][_0x371317])_0x5a4ffc[_0x2951ff][_0x371317]=[_0x3fa70d];
else{
var _0x979b50=_0x5a4ffc[_0x2951ff][_0x371317];
for(var _0x464d1e=0x0;
_0x464d1e<_0x979b50['length'];
_0x464d1e++){
_0x3fa70d['touches'](_0x979b50[_0x464d1e])&&!_0x2477e3[_0x979b50[_0x464d1e]['id']]&&(_0x2477e3[_0x979b50[_0x464d1e]['id']]=!![],ig['Entity']['checkPair'](_0x3fa70d,_0x979b50[_0x464d1e]));

}_0x979b50['push'](_0x3fa70d);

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
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['$___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0xd96f21,_0x1e6621,_0x25196c){
var _0xd7bced=_0xd96f21['canvas'];
_0xd96f21['clearRect'](0x0,0x0,_0x1e6621,_0x25196c),_0xd7bced['style']['display']='none',_0xd7bced['offsetHeight'],_0xd7bced['style']['display']='inherit';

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
},'debugCL':function(_0x330833){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x330833)):(this['debug']['length']<0x32?this['debug']['push'](_0x330833):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x330833)),this['debugLine']++),console['log'](_0x330833);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

}
}),ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x4ae773=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x4ae773,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x4ae773,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
