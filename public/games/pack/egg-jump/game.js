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
'SelectPlayer':'Select\x20Player','Win':'You\x20win!','Lose':'You\x20lose!','Score':'Score','Time':'Time','Pause':'Pause','Settings':'Settings','Over':'Game\x20Over!','NScore':'New\x20best\x20score','BScore':'Best\x20score:'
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
var _0x1ee4b2=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x3e1118=_0x1ee4b2['MobileAdInGamePreroll'],_0x2fbf17=_0x3e1118+_0x1ee4b2['MobileAdInGamePreroll2'],_0x1ee4b2=_0x2fbf17+_0x1ee4b2['MobileAdInGamePreroll3'],_0x4af9cd=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4af9cd),_0x4af9cd<=_0x3e1118?this['selectedOverlayName']='MobileAdInGamePreroll':_0x4af9cd<=_0x2fbf17?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x4af9cd<=_0x1ee4b2&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x437c37){
var _0x2e6197=_0x437c37,_0x1f9453=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x2e6197+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x2e6197--,0x0>_0x2e6197&&(clearInterval(_0x1f9453),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x150578=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x43d712=_0x150578['MobileAdInGameHeader'],_0x3ef2e1=_0x43d712+_0x150578['MobileAdInGameHeader2'],_0x150578=_0x3ef2e1+_0x150578['MobileAdInGameHeader3'],_0x527f8d=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x527f8d),_0x527f8d<=_0x43d712?this['selectedOverlayName']='MobileAdInGameHeader':_0x527f8d<=_0x3ef2e1?this['selectedOverlayName']='MobileAdInGameHeader2':_0x527f8d<=_0x150578&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x31fb35){
var _0x3c047e=setInterval(function(){
_0x31fb35--,0x0>_0x31fb35&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x3c047e));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x5ebe55=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x216d05=_0x5ebe55['MobileAdInGameFooter'],_0x30ebe6=_0x216d05+_0x5ebe55['MobileAdInGameFooter2'],_0x5ebe55=_0x30ebe6+_0x5ebe55['MobileAdInGameFooter3'],_0x423b1b=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x423b1b),_0x423b1b<=_0x216d05?this['selectedOverlayName']='MobileAdInGameFooter':_0x423b1b<=_0x30ebe6?this['selectedOverlayName']='MobileAdInGameFooter2':_0x423b1b<=_0x5ebe55&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x5d1216){
var _0x672881=setInterval(function(){
_0x5d1216--,0x0>_0x5d1216&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x672881));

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
var _0x3db22b=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x5db1fc=_0x3db22b['MobileAdInGameEnd'],_0xddeb3e=_0x5db1fc+_0x3db22b['MobileAdInGameEnd2'],_0x3db22b=_0xddeb3e+_0x3db22b['MobileAdInGameEnd3'],_0x217c8a=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x217c8a),_0x217c8a<=_0x5db1fc?this['selectedOverlayName']='MobileAdInGameEnd':_0x217c8a<=_0xddeb3e?this['selectedOverlayName']='MobileAdInGameEnd2':_0x217c8a<=_0x3db22b&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x570086){
var _0x34a4ed=_0x570086,_0x38236c=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x34a4ed+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x34a4ed--,0x0>_0x34a4ed&&(clearInterval(_0x38236c),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x19c769,_0x2b6760){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x19c769['document']?_0x2b6760(_0x19c769,!0x0):function(_0x32462f){
if(!_0x32462f['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x2b6760(_0x32462f);

}:_0x2b6760(_0x19c769);

}('undefined'!=typeof window?window:this,function(_0x9332a1,_0xdcc3b5){
function _0x1153ce(_0x4f7695,_0x40b011){
_0x40b011=_0x40b011||_0x2581eb;
var _0x4b6015=_0x40b011['createElement']('script');
_0x4b6015['text']=_0x4f7695,_0x40b011['head']['appendChild'](_0x4b6015)['parentNode']['removeChild'](_0x4b6015);

}function _0x6a8af6(_0x4b1445){
var _0x2f9b04=!!_0x4b1445&&'length'in _0x4b1445&&_0x4b1445['length'],_0x4570c3=_0x24fe96['type'](_0x4b1445);
return'function'!==_0x4570c3&&!_0x24fe96['isWindow'](_0x4b1445)&&('array'===_0x4570c3||0x0===_0x2f9b04||'number'==typeof _0x2f9b04&&0x0<_0x2f9b04&&_0x2f9b04-0x1 in _0x4b1445);

}function _0x5d58e5(_0x573321,_0xb4c4f5){
return _0x573321['nodeName']&&_0x573321['nodeName']['toLowerCase']()===_0xb4c4f5['toLowerCase']();

}function _0x561722(_0x31b60b,_0x3055ad,_0x4cf306){
return _0x24fe96['isFunction'](_0x3055ad)?_0x24fe96['grep'](_0x31b60b,function(_0x9328b2,_0x559da3){
return!!_0x3055ad['call'](_0x9328b2,_0x559da3,_0x9328b2)!==_0x4cf306;

}):_0x3055ad['nodeType']?_0x24fe96['grep'](_0x31b60b,function(_0x4a53a6){
return _0x4a53a6===_0x3055ad!==_0x4cf306;

}):'string'!=typeof _0x3055ad?_0x24fe96['grep'](_0x31b60b,function(_0x1526fe){
return-0x1<_0x1c0d19['call'](_0x3055ad,_0x1526fe)!==_0x4cf306;

}):_0x534642['test'](_0x3055ad)?_0x24fe96['filter'](_0x3055ad,_0x31b60b,_0x4cf306):(_0x3055ad=_0x24fe96['filter'](_0x3055ad,_0x31b60b),_0x24fe96['grep'](_0x31b60b,function(_0x1ad47f){
return-0x1<_0x1c0d19['call'](_0x3055ad,_0x1ad47f)!==_0x4cf306&&0x1===_0x1ad47f['nodeType'];

}));

}function _0x5141f7(_0x56979a,_0x2a5799){
for(;
(_0x56979a=_0x56979a[_0x2a5799])&&0x1!==_0x56979a['nodeType'];
);
return _0x56979a;

}function _0x3b0580(_0x2b1015){
return _0x2b1015;

}function _0x14fa13(_0x4b1ef1){
throw _0x4b1ef1;

}function _0x305e58(_0x65ebf2,_0x39423f,_0x525e5d,_0x59f459){
var _0x15397d;
try{
_0x65ebf2&&_0x24fe96['isFunction'](_0x15397d=_0x65ebf2['promise'])?_0x15397d['call'](_0x65ebf2)['done'](_0x39423f)['fail'](_0x525e5d):_0x65ebf2&&_0x24fe96['isFunction'](_0x15397d=_0x65ebf2['then'])?_0x15397d['call'](_0x65ebf2,_0x39423f,_0x525e5d):_0x39423f['apply'](void 0x0,[_0x65ebf2]['slice'](_0x59f459));

}catch(_0x2d6a4c){
_0x525e5d['apply'](void 0x0,[_0x2d6a4c]);

}
}function _0x25629d(){
_0x2581eb['removeEventListener']('DOMContentLoaded',_0x25629d),_0x9332a1['removeEventListener']('load',_0x25629d),_0x24fe96['ready']();

}function _0x13d191(){
this['expando']=_0x24fe96['expando']+_0x13d191['uid']++;

}function _0x112ac8(_0xf74e7c,_0x51aab8,_0x497236){
var _0x4a672c;
if(void 0x0===_0x497236&&0x1===_0xf74e7c['nodeType']){
if(_0x4a672c='data-'+_0x51aab8['replace'](_0x5ac145,'-$&')['toLowerCase'](),_0x497236=_0xf74e7c['getAttribute'](_0x4a672c),'string'==typeof _0x497236){
try{
_0x497236='true'===_0x497236||'false'!==_0x497236&&('null'===_0x497236?null:_0x497236===+_0x497236+''?+_0x497236:_0x58a907['test'](_0x497236)?JSON['parse'](_0x497236):_0x497236);

}catch(_0x29c4db){

}_0x474bbe['set'](_0xf74e7c,_0x51aab8,_0x497236);

}else _0x497236=void 0x0;

}return _0x497236;

}function _0x269dc6(_0xaab808,_0x9ac93d,_0x4d9b76,_0x5bce35){
var _0x243a04,_0x29eb79=0x1,_0x22cc29=0x14,_0x1e8a78=_0x5bce35?function(){
return _0x5bce35['cur']();

}:function(){
return _0x24fe96['css'](_0xaab808,_0x9ac93d,'');

},_0x4bc867=_0x1e8a78(),_0x16e0be=_0x4d9b76&&_0x4d9b76[0x3]||(_0x24fe96['cssNumber'][_0x9ac93d]?'':'px'),_0xa6d2eb=(_0x24fe96['cssNumber'][_0x9ac93d]||'px'!==_0x16e0be&&+_0x4bc867)&&_0x44b72b['exec'](_0x24fe96['css'](_0xaab808,_0x9ac93d));
if(_0xa6d2eb&&_0xa6d2eb[0x3]!==_0x16e0be){
_0x16e0be=_0x16e0be||_0xa6d2eb[0x3],_0x4d9b76=_0x4d9b76||[],_0xa6d2eb=+_0x4bc867||0x1;
do _0x29eb79=_0x29eb79||'.5',_0xa6d2eb/=_0x29eb79,_0x24fe96['style'](_0xaab808,_0x9ac93d,_0xa6d2eb+_0x16e0be);
while(_0x29eb79!==(_0x29eb79=_0x1e8a78()/_0x4bc867)&&0x1!==_0x29eb79&&--_0x22cc29);

}return _0x4d9b76&&(_0xa6d2eb=+_0xa6d2eb||+_0x4bc867||0x0,_0x243a04=_0x4d9b76[0x1]?_0xa6d2eb+(_0x4d9b76[0x1]+0x1)*_0x4d9b76[0x2]:+_0x4d9b76[0x2],_0x5bce35&&(_0x5bce35['unit']=_0x16e0be,_0x5bce35['start']=_0xa6d2eb,_0x5bce35['end']=_0x243a04)),_0x243a04;

}function _0x2d9891(_0x25cb3a,_0x2f82e0){
for(var _0x27907e,_0x28c9a7,_0x99f73a=[],_0x38b78b=0x0,_0x2c33c3=_0x25cb3a['length'];
_0x38b78b<_0x2c33c3;
_0x38b78b++)if(_0x28c9a7=_0x25cb3a[_0x38b78b],_0x28c9a7['style']){
if(_0x27907e=_0x28c9a7['style']['display'],_0x2f82e0){
if('none'===_0x27907e&&(_0x99f73a[_0x38b78b]=_0x12a557['get'](_0x28c9a7,'display')||null,_0x99f73a[_0x38b78b]||(_0x28c9a7['style']['display']='')),''===_0x28c9a7['style']['display']&&_0x4aa61a(_0x28c9a7)){
_0x27907e=_0x99f73a;
var _0x13b8fb=_0x38b78b,_0x18b2cc,_0x1cfb2b=void 0x0;
_0x18b2cc=_0x28c9a7['ownerDocument'];
var _0x7a47ab=_0x28c9a7['nodeName'];
_0x18b2cc=(_0x28c9a7=_0x49d8e4[_0x7a47ab])?_0x28c9a7:(_0x1cfb2b=_0x18b2cc['body']['appendChild'](_0x18b2cc['createElement'](_0x7a47ab)),_0x28c9a7=_0x24fe96['css'](_0x1cfb2b,'display'),_0x1cfb2b['parentNode']['removeChild'](_0x1cfb2b),'none'===_0x28c9a7&&(_0x28c9a7='block'),_0x49d8e4[_0x7a47ab]=_0x28c9a7,_0x28c9a7),_0x27907e[_0x13b8fb]=_0x18b2cc;

}
}else'none'!==_0x27907e&&(_0x99f73a[_0x38b78b]='none',_0x12a557['set'](_0x28c9a7,'display',_0x27907e));

}for(_0x38b78b=0x0;
_0x38b78b<_0x2c33c3;
_0x38b78b++)null!=_0x99f73a[_0x38b78b]&&(_0x25cb3a[_0x38b78b]['style']['display']=_0x99f73a[_0x38b78b]);
return _0x25cb3a;

}function _0x5bc90f(_0xce90e8,_0x234964){
var _0x32f3e1;
return _0x32f3e1='undefined'!=typeof _0xce90e8['getElementsByTagName']?_0xce90e8['getElementsByTagName'](_0x234964||'*'):'undefined'!=typeof _0xce90e8['querySelectorAll']?_0xce90e8['querySelectorAll'](_0x234964||'*'):[],void 0x0===_0x234964||_0x234964&&_0x5d58e5(_0xce90e8,_0x234964)?_0x24fe96['merge']([_0xce90e8],_0x32f3e1):_0x32f3e1;

}function _0x126785(_0x48f45e,_0x1c6e15){
for(var _0x50f295=0x0,_0x18e2fb=_0x48f45e['length'];
_0x50f295<_0x18e2fb;
_0x50f295++)_0x12a557['set'](_0x48f45e[_0x50f295],'globalEval',!_0x1c6e15||_0x12a557['get'](_0x1c6e15[_0x50f295],'globalEval'));

}function _0x6c1d7d(_0x56a7c1,_0x2f5f33,_0x5cecba,_0x28ac40,_0x347306){
for(var _0x30fbad,_0x23166c,_0x4a6cbf,_0x228cea,_0x5115d3=_0x2f5f33['createDocumentFragment'](),_0x45c17a=[],_0x4326e1=0x0,_0x2c5e90=_0x56a7c1['length'];
_0x4326e1<_0x2c5e90;
_0x4326e1++)if(_0x30fbad=_0x56a7c1[_0x4326e1],_0x30fbad||0x0===_0x30fbad){
if('object'===_0x24fe96['type'](_0x30fbad))_0x24fe96['merge'](_0x45c17a,_0x30fbad['nodeType']?[_0x30fbad]:_0x30fbad);
else{
if(_0x19e6cc['test'](_0x30fbad)){
_0x23166c=_0x23166c||_0x5115d3['appendChild'](_0x2f5f33['createElement']('div')),_0x4a6cbf=(_0x5017ef['exec'](_0x30fbad)||['',''])[0x1]['toLowerCase'](),_0x4a6cbf=_0x2c00a4[_0x4a6cbf]||_0x2c00a4['_default'],_0x23166c['innerHTML']=_0x4a6cbf[0x1]+_0x24fe96['htmlPrefilter'](_0x30fbad)+_0x4a6cbf[0x2];
for(_0x4a6cbf=_0x4a6cbf[0x0];
_0x4a6cbf--;
)_0x23166c=_0x23166c['lastChild'];
_0x24fe96['merge'](_0x45c17a,_0x23166c['childNodes']),_0x23166c=_0x5115d3['firstChild'],_0x23166c['textContent']='';

}else _0x45c17a['push'](_0x2f5f33['createTextNode'](_0x30fbad));

}
}_0x5115d3['textContent']='';
for(_0x4326e1=0x0;
_0x30fbad=_0x45c17a[_0x4326e1++];
)if(_0x28ac40&&-0x1<_0x24fe96['inArray'](_0x30fbad,_0x28ac40))_0x347306&&_0x347306['push'](_0x30fbad);
else{
if(_0x228cea=_0x24fe96['contains'](_0x30fbad['ownerDocument'],_0x30fbad),_0x23166c=_0x5bc90f(_0x5115d3['appendChild'](_0x30fbad),'script'),_0x228cea&&_0x126785(_0x23166c),_0x5cecba){
for(_0x4a6cbf=0x0;
_0x30fbad=_0x23166c[_0x4a6cbf++];
)_0x29ed73['test'](_0x30fbad['type']||'')&&_0x5cecba['push'](_0x30fbad);

}
}return _0x5115d3;

}function _0xbf424a(){
return!0x0;

}function _0xeca5e9(){
return!0x1;

}function _0x2d4f84(){
try{
return _0x2581eb['activeElement'];

}catch(_0x16f43c){

}
}function _0x288184(_0x12f91e,_0x4748e9,_0x4869cd,_0x40638e,_0x5c3527,_0x3341ba){
var _0x590389,_0x5f0b26;
if('object'==typeof _0x4748e9){
'string'!=typeof _0x4869cd&&(_0x40638e=_0x40638e||_0x4869cd,_0x4869cd=void 0x0);
for(_0x5f0b26 in _0x4748e9)_0x288184(_0x12f91e,_0x5f0b26,_0x4869cd,_0x40638e,_0x4748e9[_0x5f0b26],_0x3341ba);
return _0x12f91e;

}if(null==_0x40638e&&null==_0x5c3527?(_0x5c3527=_0x4869cd,_0x40638e=_0x4869cd=void 0x0):null==_0x5c3527&&('string'==typeof _0x4869cd?(_0x5c3527=_0x40638e,_0x40638e=void 0x0):(_0x5c3527=_0x40638e,_0x40638e=_0x4869cd,_0x4869cd=void 0x0)),!0x1===_0x5c3527)_0x5c3527=_0xeca5e9;
else{
if(!_0x5c3527)return _0x12f91e;

}return 0x1===_0x3341ba&&(_0x590389=_0x5c3527,_0x5c3527=function(_0x4b4048){
return _0x24fe96()['off'](_0x4b4048),_0x590389['apply'](this,arguments);

},_0x5c3527['guid']=_0x590389['guid']||(_0x590389['guid']=_0x24fe96['guid']++)),_0x12f91e['each'](function(){
_0x24fe96['event']['add'](this,_0x4748e9,_0x5c3527,_0x40638e,_0x4869cd);

});

}function _0x5ede5e(_0x4256cc,_0x3bf2ac){
return _0x5d58e5(_0x4256cc,'table')&&_0x5d58e5(0xb!==_0x3bf2ac['nodeType']?_0x3bf2ac:_0x3bf2ac['firstChild'],'tr')?_0x24fe96('>tbody',_0x4256cc)[0x0]||_0x4256cc:_0x4256cc;

}function _0x4955d0(_0x50bff5){
return _0x50bff5['type']=(null!==_0x50bff5['getAttribute']('type'))+'/'+_0x50bff5['type'],_0x50bff5;

}function _0x37dbac(_0x43a69e){
var _0x35a391=_0x5f47e3['exec'](_0x43a69e['type']);
return _0x35a391?_0x43a69e['type']=_0x35a391[0x1]:_0x43a69e['removeAttribute']('type'),_0x43a69e;

}function _0x26a51f(_0x12dc0f,_0x105d57){
var _0x26bc3f,_0xc695eb,_0x1253c6,_0x4e62f2,_0x27193f,_0x45cfeb;
if(0x1===_0x105d57['nodeType']){
if(_0x12a557['hasData'](_0x12dc0f)&&(_0x26bc3f=_0x12a557['access'](_0x12dc0f),_0xc695eb=_0x12a557['set'](_0x105d57,_0x26bc3f),_0x45cfeb=_0x26bc3f['events']))for(_0x1253c6 in(delete _0xc695eb['handle'],_0xc695eb['events']={

},_0x45cfeb)){
_0x26bc3f=0x0;
for(_0xc695eb=_0x45cfeb[_0x1253c6]['length'];
_0x26bc3f<_0xc695eb;
_0x26bc3f++)_0x24fe96['event']['add'](_0x105d57,_0x1253c6,_0x45cfeb[_0x1253c6][_0x26bc3f]);

}_0x474bbe['hasData'](_0x12dc0f)&&(_0x4e62f2=_0x474bbe['access'](_0x12dc0f),_0x27193f=_0x24fe96['extend']({

},_0x4e62f2),_0x474bbe['set'](_0x105d57,_0x27193f));

}
}function _0x546a78(_0x54000a,_0x34ff08,_0x191dce,_0x4c41e2){
_0x34ff08=_0x41e723['apply']([],_0x34ff08);
var _0xc36989,_0x488675,_0x522847,_0x2e5c62,_0x396caf=0x0,_0x1bfa6b=_0x54000a['length'],_0x5b943a=_0x1bfa6b-0x1,_0x246915=_0x34ff08[0x0],_0xee59fa=_0x24fe96['isFunction'](_0x246915);
if(_0xee59fa||0x1<_0x1bfa6b&&'string'==typeof _0x246915&&!_0x2ad02d['checkClone']&&_0x3bf111['test'](_0x246915))return _0x54000a['each'](function(_0x1e77bd){
var _0x54bf07=_0x54000a['eq'](_0x1e77bd);
_0xee59fa&&(_0x34ff08[0x0]=_0x246915['call'](this,_0x1e77bd,_0x54bf07['html']())),_0x546a78(_0x54bf07,_0x34ff08,_0x191dce,_0x4c41e2);

});
if(_0x1bfa6b&&(_0xc36989=_0x6c1d7d(_0x34ff08,_0x54000a[0x0]['ownerDocument'],!0x1,_0x54000a,_0x4c41e2),_0x488675=_0xc36989['firstChild'],0x1===_0xc36989['childNodes']['length']&&(_0xc36989=_0x488675),_0x488675||_0x4c41e2)){
_0x488675=_0x24fe96['map'](_0x5bc90f(_0xc36989,'script'),_0x4955d0);
for(_0x522847=_0x488675['length'];
_0x396caf<_0x1bfa6b;
_0x396caf++)_0x2e5c62=_0xc36989,_0x396caf!==_0x5b943a&&(_0x2e5c62=_0x24fe96['clone'](_0x2e5c62,!0x0,!0x0),_0x522847&&_0x24fe96['merge'](_0x488675,_0x5bc90f(_0x2e5c62,'script'))),_0x191dce['call'](_0x54000a[_0x396caf],_0x2e5c62,_0x396caf);
if(_0x522847){
_0xc36989=_0x488675[_0x488675['length']-0x1]['ownerDocument'],_0x24fe96['map'](_0x488675,_0x37dbac);
for(_0x396caf=0x0;
_0x396caf<_0x522847;
_0x396caf++)_0x2e5c62=_0x488675[_0x396caf],_0x29ed73['test'](_0x2e5c62['type']||'')&&!_0x12a557['access'](_0x2e5c62,'globalEval')&&_0x24fe96['contains'](_0xc36989,_0x2e5c62)&&(_0x2e5c62['src']?_0x24fe96['_evalUrl']&&_0x24fe96['_evalUrl'](_0x2e5c62['src']):_0x1153ce(_0x2e5c62['textContent']['replace'](_0x5b673e,''),_0xc36989));

}
}return _0x54000a;

}function _0x1ede86(_0x556cd3,_0x358435,_0x15c3d0){
for(var _0x420616=_0x358435?_0x24fe96['filter'](_0x358435,_0x556cd3):_0x556cd3,_0x34612c=0x0;
null!=(_0x358435=_0x420616[_0x34612c]);
_0x34612c++)_0x15c3d0||0x1!==_0x358435['nodeType']||_0x24fe96['cleanData'](_0x5bc90f(_0x358435)),_0x358435['parentNode']&&(_0x15c3d0&&_0x24fe96['contains'](_0x358435['ownerDocument'],_0x358435)&&_0x126785(_0x5bc90f(_0x358435,'script')),_0x358435['parentNode']['removeChild'](_0x358435));
return _0x556cd3;

}function _0x5cb853(_0x3ec017,_0x403a45,_0x1cd9f0){
var _0xb23af8,_0x5e14dc,_0x1e7e5a,_0x5ad892,_0x2940d6=_0x3ec017['style'];
return _0x1cd9f0=_0x1cd9f0||_0x2efa42(_0x3ec017),_0x1cd9f0&&(_0x5ad892=_0x1cd9f0['getPropertyValue'](_0x403a45)||_0x1cd9f0[_0x403a45],''!==_0x5ad892||_0x24fe96['contains'](_0x3ec017['ownerDocument'],_0x3ec017)||(_0x5ad892=_0x24fe96['style'](_0x3ec017,_0x403a45)),!_0x2ad02d['pixelMarginRight']()&&_0x1a52f8['test'](_0x5ad892)&&_0x25200a['test'](_0x403a45)&&(_0xb23af8=_0x2940d6['width'],_0x5e14dc=_0x2940d6['minWidth'],_0x1e7e5a=_0x2940d6['maxWidth'],_0x2940d6['minWidth']=_0x2940d6['maxWidth']=_0x2940d6['width']=_0x5ad892,_0x5ad892=_0x1cd9f0['width'],_0x2940d6['width']=_0xb23af8,_0x2940d6['minWidth']=_0x5e14dc,_0x2940d6['maxWidth']=_0x1e7e5a)),void 0x0!==_0x5ad892?_0x5ad892+'':_0x5ad892;

}function _0x217026(_0x38afc0,_0x4294e5){
return{
'get':function(){
return _0x38afc0()?void delete this['get']:(this['get']=_0x4294e5)['apply'](this,arguments);

}
};

}function _0x2b6d17(_0x23590e){
var _0x39ab0a=_0x24fe96['cssProps'][_0x23590e];
if(!_0x39ab0a){
var _0x39ab0a=_0x24fe96['cssProps'],_0x519443;
_0x4f0aa5:if(_0x519443=_0x23590e,!(_0x519443 in _0x2329f8)){
for(var _0x5b0a16=_0x519443[0x0]['toUpperCase']()+_0x519443['slice'](0x1),_0x46aeaa=_0x13b823['length'];
_0x46aeaa--;
)if(_0x519443=_0x13b823[_0x46aeaa]+_0x5b0a16,_0x519443 in _0x2329f8)break _0x4f0aa5;
_0x519443=void 0x0;

}_0x39ab0a=_0x39ab0a[_0x23590e]=_0x519443||_0x23590e;

}return _0x39ab0a;

}function _0x1cb41c(_0x40d991,_0x82721,_0x1f9624){
return(_0x40d991=_0x44b72b['exec'](_0x82721))?Math['max'](0x0,_0x40d991[0x2]-(_0x1f9624||0x0))+(_0x40d991[0x3]||'px'):_0x82721;

}function _0x2b3692(_0x57f84b,_0x10a691,_0x137c0b,_0x1fd461,_0x509200){
var _0x27733a=0x0;
for(_0x10a691=_0x137c0b===(_0x1fd461?'border':'content')?0x4:'width'===_0x10a691?0x1:0x0;
0x4>_0x10a691;
_0x10a691+=0x2)'margin'===_0x137c0b&&(_0x27733a+=_0x24fe96['css'](_0x57f84b,_0x137c0b+_0x323292[_0x10a691],!0x0,_0x509200)),_0x1fd461?('content'===_0x137c0b&&(_0x27733a-=_0x24fe96['css'](_0x57f84b,'padding'+_0x323292[_0x10a691],!0x0,_0x509200)),'margin'!==_0x137c0b&&(_0x27733a-=_0x24fe96['css'](_0x57f84b,'border'+_0x323292[_0x10a691]+'Width',!0x0,_0x509200))):(_0x27733a+=_0x24fe96['css'](_0x57f84b,'padding'+_0x323292[_0x10a691],!0x0,_0x509200),'padding'!==_0x137c0b&&(_0x27733a+=_0x24fe96['css'](_0x57f84b,'border'+_0x323292[_0x10a691]+'Width',!0x0,_0x509200)));
return _0x27733a;

}function _0x581e11(_0x192ec4,_0x58b9ac,_0x1f82f1){
var _0x425bb5,_0x490b2c=_0x2efa42(_0x192ec4),_0xe5aafe=_0x5cb853(_0x192ec4,_0x58b9ac,_0x490b2c),_0x2ae087='border-box'===_0x24fe96['css'](_0x192ec4,'boxSizing',!0x1,_0x490b2c);
return _0x1a52f8['test'](_0xe5aafe)?_0xe5aafe:(_0x425bb5=_0x2ae087&&(_0x2ad02d['boxSizingReliable']()||_0xe5aafe===_0x192ec4['style'][_0x58b9ac]),'auto'===_0xe5aafe&&(_0xe5aafe=_0x192ec4['offset'+_0x58b9ac[0x0]['toUpperCase']()+_0x58b9ac['slice'](0x1)]),_0xe5aafe=parseFloat(_0xe5aafe)||0x0,_0xe5aafe+_0x2b3692(_0x192ec4,_0x58b9ac,_0x1f82f1||(_0x2ae087?'border':'content'),_0x425bb5,_0x490b2c)+'px');

}function _0x3972e4(_0x54114d,_0x349073,_0x153528,_0x593772,_0x37434f){
return new _0x3972e4['prototype']['init'](_0x54114d,_0x349073,_0x153528,_0x593772,_0x37434f);

}function _0x14f81a(){
_0x566712&&(!0x1===_0x2581eb['hidden']&&_0x9332a1['requestAnimationFrame']?_0x9332a1['requestAnimationFrame'](_0x14f81a):_0x9332a1['setTimeout'](_0x14f81a,_0x24fe96['fx']['interval']),_0x24fe96['fx']['tick']());

}function _0x18d9e1(){
return _0x9332a1['setTimeout'](function(){
_0x135208=void 0x0;

}),_0x135208=_0x24fe96['now']();

}function _0x62a75d(_0x43f547,_0x22c1c6){
var _0x5c893f,_0x1b77ba=0x0,_0x2be28c={
'height':_0x43f547
};
for(_0x22c1c6=_0x22c1c6?0x1:0x0;
0x4>_0x1b77ba;
_0x1b77ba+=0x2-_0x22c1c6)_0x5c893f=_0x323292[_0x1b77ba],_0x2be28c['margin'+_0x5c893f]=_0x2be28c['padding'+_0x5c893f]=_0x43f547;
return _0x22c1c6&&(_0x2be28c['opacity']=_0x2be28c['width']=_0x43f547),_0x2be28c;

}function _0x150cf6(_0x2ab48e,_0x4c3289,_0x548681){
for(var _0x299111,_0x561052=(_0x13e3a8['tweeners'][_0x4c3289]||[])['concat'](_0x13e3a8['tweeners']['*']),_0x169166=0x0,_0x5a0db2=_0x561052['length'];
_0x169166<_0x5a0db2;
_0x169166++)if(_0x299111=_0x561052[_0x169166]['call'](_0x548681,_0x4c3289,_0x2ab48e))return _0x299111;

}function _0x13e3a8(_0x264f30,_0x4f14b7,_0x3a3642){
var _0x4fc1e2,_0x3614d7,_0x29a23d=0x0,_0x40192c=_0x13e3a8['prefilters']['length'],_0x3f5618=_0x24fe96['Deferred']()['always'](function(){
delete _0x4eb8c8['elem'];

}),_0x4eb8c8=function(){
if(_0x3614d7)return!0x1;
for(var _0x230ab6=_0x135208||_0x18d9e1(),_0x230ab6=Math['max'](0x0,_0x1ae2f3['startTime']+_0x1ae2f3['duration']-_0x230ab6),_0x3524f9=0x1-(_0x230ab6/_0x1ae2f3['duration']||0x0),_0x5a3896=0x0,_0xcb3f43=_0x1ae2f3['tweens']['length'];
_0x5a3896<_0xcb3f43;
_0x5a3896++)_0x1ae2f3['tweens'][_0x5a3896]['run'](_0x3524f9);
return _0x3f5618['notifyWith'](_0x264f30,[_0x1ae2f3,_0x3524f9,_0x230ab6]),0x1>_0x3524f9&&_0xcb3f43?_0x230ab6:(_0xcb3f43||_0x3f5618['notifyWith'](_0x264f30,[_0x1ae2f3,0x1,0x0]),_0x3f5618['resolveWith'](_0x264f30,[_0x1ae2f3]),!0x1);

},_0x1ae2f3=_0x3f5618['promise']({
'elem':_0x264f30,'props':_0x24fe96['extend']({

},_0x4f14b7),'opts':_0x24fe96['extend'](!0x0,{
'specialEasing':{

},'easing':_0x24fe96['easing']['_default']
},_0x3a3642),'originalProperties':_0x4f14b7,'originalOptions':_0x3a3642,'startTime':_0x135208||_0x18d9e1(),'duration':_0x3a3642['duration'],'tweens':[],'createTween':function(_0x5cdcbf,_0x5b4e18){
var _0x102c1e=_0x24fe96['Tween'](_0x264f30,_0x1ae2f3['opts'],_0x5cdcbf,_0x5b4e18,_0x1ae2f3['opts']['specialEasing'][_0x5cdcbf]||_0x1ae2f3['opts']['easing']);
return _0x1ae2f3['tweens']['push'](_0x102c1e),_0x102c1e;

},'stop':function(_0x4007f6){
var _0x13fdf7=0x0,_0x4ac078=_0x4007f6?_0x1ae2f3['tweens']['length']:0x0;
if(_0x3614d7)return this;
for(_0x3614d7=!0x0;
_0x13fdf7<_0x4ac078;
_0x13fdf7++)_0x1ae2f3['tweens'][_0x13fdf7]['run'](0x1);
return _0x4007f6?(_0x3f5618['notifyWith'](_0x264f30,[_0x1ae2f3,0x1,0x0]),_0x3f5618['resolveWith'](_0x264f30,[_0x1ae2f3,_0x4007f6])):_0x3f5618['rejectWith'](_0x264f30,[_0x1ae2f3,_0x4007f6]),this;

}
});
_0x4f14b7=_0x1ae2f3['props'],_0x3a3642=_0x1ae2f3['opts']['specialEasing'];
var _0xa8d658,_0x2028fe,_0x13be63,_0x29081b;
for(_0x4fc1e2 in _0x4f14b7)if(_0xa8d658=_0x24fe96['camelCase'](_0x4fc1e2),_0x2028fe=_0x3a3642[_0xa8d658],_0x13be63=_0x4f14b7[_0x4fc1e2],Array['isArray'](_0x13be63)&&(_0x2028fe=_0x13be63[0x1],_0x13be63=_0x4f14b7[_0x4fc1e2]=_0x13be63[0x0]),_0x4fc1e2!==_0xa8d658&&(_0x4f14b7[_0xa8d658]=_0x13be63,delete _0x4f14b7[_0x4fc1e2]),_0x29081b=_0x24fe96['cssHooks'][_0xa8d658],_0x29081b&&'expand'in _0x29081b){
for(_0x4fc1e2 in(_0x13be63=_0x29081b['expand'](_0x13be63),delete _0x4f14b7[_0xa8d658],_0x13be63))_0x4fc1e2 in _0x4f14b7||(_0x4f14b7[_0x4fc1e2]=_0x13be63[_0x4fc1e2],_0x3a3642[_0x4fc1e2]=_0x2028fe);

}else _0x3a3642[_0xa8d658]=_0x2028fe;
for(;
_0x29a23d<_0x40192c;
_0x29a23d++)if(_0x4fc1e2=_0x13e3a8['prefilters'][_0x29a23d]['call'](_0x1ae2f3,_0x264f30,_0x4f14b7,_0x1ae2f3['opts']))return _0x24fe96['isFunction'](_0x4fc1e2['stop'])&&(_0x24fe96['_queueHooks'](_0x1ae2f3['elem'],_0x1ae2f3['opts']['queue'])['stop']=_0x24fe96['proxy'](_0x4fc1e2['stop'],_0x4fc1e2)),_0x4fc1e2;
return _0x24fe96['map'](_0x4f14b7,_0x150cf6,_0x1ae2f3),_0x24fe96['isFunction'](_0x1ae2f3['opts']['start'])&&_0x1ae2f3['opts']['start']['call'](_0x264f30,_0x1ae2f3),_0x1ae2f3['progress'](_0x1ae2f3['opts']['progress'])['done'](_0x1ae2f3['opts']['done'],_0x1ae2f3['opts']['complete'])['fail'](_0x1ae2f3['opts']['fail'])['always'](_0x1ae2f3['opts']['always']),_0x24fe96['fx']['timer'](_0x24fe96['extend'](_0x4eb8c8,{
'elem':_0x264f30,'anim':_0x1ae2f3,'queue':_0x1ae2f3['opts']['queue']
})),_0x1ae2f3;

}function _0x4b7a26(_0x298428){
return(_0x298428['match'](_0x1e658b)||[])['join']('\x20');

}function _0x2ca3fa(_0xd1ce80){
return _0xd1ce80['getAttribute']&&_0xd1ce80['getAttribute']('class')||'';

}function _0x10d2a2(_0x5d4c2c,_0x3333d3,_0x43dced,_0xb4ec89){
var _0x4f5b86;
if(Array['isArray'](_0x3333d3))_0x24fe96['each'](_0x3333d3,function(_0x190b63,_0x3bbc0d){
_0x43dced||_0x3913cd['test'](_0x5d4c2c)?_0xb4ec89(_0x5d4c2c,_0x3bbc0d):_0x10d2a2(_0x5d4c2c+'['+('object'==typeof _0x3bbc0d&&null!=_0x3bbc0d?_0x190b63:'')+']',_0x3bbc0d,_0x43dced,_0xb4ec89);

});
else{
if(_0x43dced||'object'!==_0x24fe96['type'](_0x3333d3))_0xb4ec89(_0x5d4c2c,_0x3333d3);
else{
for(_0x4f5b86 in _0x3333d3)_0x10d2a2(_0x5d4c2c+'['+_0x4f5b86+']',_0x3333d3[_0x4f5b86],_0x43dced,_0xb4ec89);

}
}
}function _0x3e38b8(_0x820e95){
return function(_0x331986,_0x559ccd){
'string'!=typeof _0x331986&&(_0x559ccd=_0x331986,_0x331986='*');
var _0x8b7cbb,_0x58e01f=0x0,_0x581edd=_0x331986['toLowerCase']()['match'](_0x1e658b)||[];
if(_0x24fe96['isFunction'](_0x559ccd)){
for(;
_0x8b7cbb=_0x581edd[_0x58e01f++];
)'+'===_0x8b7cbb[0x0]?(_0x8b7cbb=_0x8b7cbb['slice'](0x1)||'*',(_0x820e95[_0x8b7cbb]=_0x820e95[_0x8b7cbb]||[])['unshift'](_0x559ccd)):(_0x820e95[_0x8b7cbb]=_0x820e95[_0x8b7cbb]||[])['push'](_0x559ccd);

}
};

}function _0x3685c9(_0x1777ed,_0x423341,_0x5c71fa,_0x3c9076){
function _0x4c8bcd(_0x2cc245){
var _0x1bdfcd;
return _0x2ff188[_0x2cc245]=!0x0,_0x24fe96['each'](_0x1777ed[_0x2cc245]||[],function(_0xf0c0fd,_0x1da9bc){
var _0x58e803=_0x1da9bc(_0x423341,_0x5c71fa,_0x3c9076);
return'string'!=typeof _0x58e803||_0x84219||_0x2ff188[_0x58e803]?_0x84219?!(_0x1bdfcd=_0x58e803):void 0x0:(_0x423341['dataTypes']['unshift'](_0x58e803),_0x4c8bcd(_0x58e803),!0x1);

}),_0x1bdfcd;

}var _0x2ff188={

},_0x84219=_0x1777ed===_0x1343f1;
return _0x4c8bcd(_0x423341['dataTypes'][0x0])||!_0x2ff188['*']&&_0x4c8bcd('*');

}function _0xdfe2ac(_0x4993b2,_0x15006f){
var _0x1e6ad1,_0x2d7ab3,_0x5377db=_0x24fe96['ajaxSettings']['flatOptions']||{

};
for(_0x1e6ad1 in _0x15006f)void 0x0!==_0x15006f[_0x1e6ad1]&&((_0x5377db[_0x1e6ad1]?_0x4993b2:_0x2d7ab3||(_0x2d7ab3={

}))[_0x1e6ad1]=_0x15006f[_0x1e6ad1]);
return _0x2d7ab3&&_0x24fe96['extend'](!0x0,_0x4993b2,_0x2d7ab3),_0x4993b2;

}var _0x78794d=[],_0x2581eb=_0x9332a1['document'],_0x5ba4b1=Object['getPrototypeOf'],_0x45c72d=_0x78794d['slice'],_0x41e723=_0x78794d['concat'],_0x16dd4f=_0x78794d['push'],_0x1c0d19=_0x78794d['indexOf'],_0x3365d5={

},_0x96d205=_0x3365d5['toString'],_0x22ac01=_0x3365d5['hasOwnProperty'],_0x129e4d=_0x22ac01['toString'],_0x35d00f=_0x129e4d['call'](Object),_0x2ad02d={

},_0x24fe96=function(_0x45e30e,_0x14c156){
return new _0x24fe96['fn']['init'](_0x45e30e,_0x14c156);

},_0x30f71e=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x4c4f33=/^-ms-/,_0x4293ef=/-([a-z])/g,_0x5c6976=function(_0x55bae5,_0xebdbe3){
return _0xebdbe3['toUpperCase']();

};
_0x24fe96['fn']=_0x24fe96['prototype']={
'jquery':'3.2.1','constructor':_0x24fe96,'length':0x0,'toArray':function(){
return _0x45c72d['call'](this);

},'get':function(_0x2e24f1){
return null==_0x2e24f1?_0x45c72d['call'](this):0x0>_0x2e24f1?this[_0x2e24f1+this['length']]:this[_0x2e24f1];

},'pushStack':function(_0x38be0b){
return _0x38be0b=_0x24fe96['merge'](this['constructor'](),_0x38be0b),(_0x38be0b['prevObject']=this,_0x38be0b);

},'each':function(_0x54466a){
return _0x24fe96['each'](this,_0x54466a);

},'map':function(_0x2f472e){
return this['pushStack'](_0x24fe96['map'](this,function(_0x3191eb,_0x1f99c1){
return _0x2f472e['call'](_0x3191eb,_0x1f99c1,_0x3191eb);

}));

},'slice':function(){
return this['pushStack'](_0x45c72d['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x222dad){
var _0x469912=this['length'];
return _0x222dad=+_0x222dad+(0x0>_0x222dad?_0x469912:0x0),this['pushStack'](0x0<=_0x222dad&&_0x222dad<_0x469912?[this[_0x222dad]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x16dd4f,'sort':_0x78794d['sort'],'splice':_0x78794d['splice']
},_0x24fe96['extend']=_0x24fe96['fn']['extend']=function(){
var _0x12dc95,_0x30df88,_0x120884,_0x1bb5db,_0x1a55c4,_0x18015e,_0xe27cb=arguments[0x0]||{

},_0x29d3d4=0x1,_0x537199=arguments['length'],_0x4602f2=!0x1;
'boolean'==typeof _0xe27cb&&(_0x4602f2=_0xe27cb,_0xe27cb=arguments[_0x29d3d4]||{

},_0x29d3d4++),'object'==typeof _0xe27cb||_0x24fe96['isFunction'](_0xe27cb)||(_0xe27cb={

});
for(_0x29d3d4===_0x537199&&(_0xe27cb=this,_0x29d3d4--);
_0x29d3d4<_0x537199;
_0x29d3d4++)if(null!=(_0x12dc95=arguments[_0x29d3d4])){
for(_0x30df88 in _0x12dc95)_0x120884=_0xe27cb[_0x30df88],_0x1bb5db=_0x12dc95[_0x30df88],_0xe27cb!==_0x1bb5db&&(_0x4602f2&&_0x1bb5db&&(_0x24fe96['isPlainObject'](_0x1bb5db)||(_0x1a55c4=Array['isArray'](_0x1bb5db)))?(_0x1a55c4?(_0x1a55c4=!0x1,_0x18015e=_0x120884&&Array['isArray'](_0x120884)?_0x120884:[]):_0x18015e=_0x120884&&_0x24fe96['isPlainObject'](_0x120884)?_0x120884:{

},_0xe27cb[_0x30df88]=_0x24fe96['extend'](_0x4602f2,_0x18015e,_0x1bb5db)):void 0x0!==_0x1bb5db&&(_0xe27cb[_0x30df88]=_0x1bb5db));

}return _0xe27cb;

},_0x24fe96['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x166829){
throw Error(_0x166829);

},'noop':function(){

},'isFunction':function(_0x44c4b9){
return'function'===_0x24fe96['type'](_0x44c4b9);

},'isWindow':function(_0x234746){
return null!=_0x234746&&_0x234746===_0x234746['window'];

},'isNumeric':function(_0x65040c){
var _0x4d6bec=_0x24fe96['type'](_0x65040c);
return('number'===_0x4d6bec||'string'===_0x4d6bec)&&!isNaN(_0x65040c-parseFloat(_0x65040c));

},'isPlainObject':function(_0x3174a){
var _0x24191b,_0x4965ce;
return!(!_0x3174a||'[object\x20Object]'!==_0x96d205['call'](_0x3174a))&&(!(_0x24191b=_0x5ba4b1(_0x3174a))||(_0x4965ce=_0x22ac01['call'](_0x24191b,'constructor')&&_0x24191b['constructor'],'function'==typeof _0x4965ce&&_0x129e4d['call'](_0x4965ce)===_0x35d00f));

},'isEmptyObject':function(_0x42b21e){
for(var _0x35b584 in _0x42b21e)return!0x1;
return!0x0;

},'type':function(_0x18e1f3){
return null==_0x18e1f3?_0x18e1f3+'':'object'==typeof _0x18e1f3||'function'==typeof _0x18e1f3?_0x3365d5[_0x96d205['call'](_0x18e1f3)]||'object':typeof _0x18e1f3;

},'globalEval':function(_0x437c5c){
_0x1153ce(_0x437c5c);

},'camelCase':function(_0xfe830b){
return _0xfe830b['replace'](_0x4c4f33,'ms-')['replace'](_0x4293ef,_0x5c6976);

},'each':function(_0x34f809,_0x4bfbca){
var _0x5dbf5c,_0x33841a=0x0;
if(_0x6a8af6(_0x34f809)){
for(_0x5dbf5c=_0x34f809['length'];
_0x33841a<_0x5dbf5c&&!0x1!==_0x4bfbca['call'](_0x34f809[_0x33841a],_0x33841a,_0x34f809[_0x33841a]);
_0x33841a++);

}else{
for(_0x33841a in _0x34f809)if(!0x1===_0x4bfbca['call'](_0x34f809[_0x33841a],_0x33841a,_0x34f809[_0x33841a]))break;

}return _0x34f809;

},'trim':function(_0x514c08){
return null==_0x514c08?'':(_0x514c08+'')['replace'](_0x30f71e,'');

},'makeArray':function(_0x3c5ebe,_0x7b37af){
var _0x3a5f4e=_0x7b37af||[];
return null!=_0x3c5ebe&&(_0x6a8af6(Object(_0x3c5ebe))?_0x24fe96['merge'](_0x3a5f4e,'string'==typeof _0x3c5ebe?[_0x3c5ebe]:_0x3c5ebe):_0x16dd4f['call'](_0x3a5f4e,_0x3c5ebe)),_0x3a5f4e;

},'inArray':function(_0x31a1f2,_0x4e4c6a,_0x2462a3){
return null==_0x4e4c6a?-0x1:_0x1c0d19['call'](_0x4e4c6a,_0x31a1f2,_0x2462a3);

},'merge':function(_0x202899,_0xcea8f1){
for(var _0x24d648=+_0xcea8f1['length'],_0x117e53=0x0,_0x16142f=_0x202899['length'];
_0x117e53<_0x24d648;
_0x117e53++)_0x202899[_0x16142f++]=_0xcea8f1[_0x117e53];
return _0x202899['length']=_0x16142f,_0x202899;

},'grep':function(_0x326a22,_0x2fe2e7,_0x3ac6ca){
for(var _0x173a8f=[],_0x1a73e1=0x0,_0x552632=_0x326a22['length'],_0x1feb54=!_0x3ac6ca;
_0x1a73e1<_0x552632;
_0x1a73e1++)_0x3ac6ca=!_0x2fe2e7(_0x326a22[_0x1a73e1],_0x1a73e1),_0x3ac6ca!==_0x1feb54&&_0x173a8f['push'](_0x326a22[_0x1a73e1]);
return _0x173a8f;

},'map':function(_0x207378,_0x8d72d0,_0x3ef431){
var _0x571b19,_0x206716,_0x2df748=0x0,_0x2b6306=[];
if(_0x6a8af6(_0x207378)){
for(_0x571b19=_0x207378['length'];
_0x2df748<_0x571b19;
_0x2df748++)_0x206716=_0x8d72d0(_0x207378[_0x2df748],_0x2df748,_0x3ef431),null!=_0x206716&&_0x2b6306['push'](_0x206716);

}else{
for(_0x2df748 in _0x207378)_0x206716=_0x8d72d0(_0x207378[_0x2df748],_0x2df748,_0x3ef431),null!=_0x206716&&_0x2b6306['push'](_0x206716);

}return _0x41e723['apply']([],_0x2b6306);

},'guid':0x1,'proxy':function(_0x491d18,_0x1bbcc5){
var _0x387410,_0x5299ca,_0x5aa62d;
if('string'==typeof _0x1bbcc5&&(_0x387410=_0x491d18[_0x1bbcc5],_0x1bbcc5=_0x491d18,_0x491d18=_0x387410),_0x24fe96['isFunction'](_0x491d18))return _0x5299ca=_0x45c72d['call'](arguments,0x2),_0x5aa62d=function(){
return _0x491d18['apply'](_0x1bbcc5||this,_0x5299ca['concat'](_0x45c72d['call'](arguments)));

},_0x5aa62d['guid']=_0x491d18['guid']=_0x491d18['guid']||_0x24fe96['guid']++,_0x5aa62d;

},'now':Date['now'],'support':_0x2ad02d
}),'function'==typeof Symbol&&(_0x24fe96['fn'][Symbol['iterator']]=_0x78794d[Symbol['iterator']]),_0x24fe96['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x1dff93,_0x39d1e0){
_0x3365d5['[object\x20'+_0x39d1e0+']']=_0x39d1e0['toLowerCase']();

});
var _0x11c65f,_0x501671=_0x9332a1,_0x32fea6=function(_0x50a08c,_0x1095b0,_0x3e87b8,_0x328660){
var _0x239647,_0x55592c,_0x4f6726,_0x246250,_0x3813cf,_0x4fd5ab=_0x1095b0&&_0x1095b0['ownerDocument'],_0x390452=_0x1095b0?_0x1095b0['nodeType']:0x9;
if(_0x3e87b8=_0x3e87b8||[],'string'!=typeof _0x50a08c||!_0x50a08c||0x1!==_0x390452&&0x9!==_0x390452&&0xb!==_0x390452)return _0x3e87b8;
if(!_0x328660&&((_0x1095b0?_0x1095b0['ownerDocument']||_0x1095b0:_0x56ba7d)!==_0x56562a&&_0x29c2c9(_0x1095b0),_0x1095b0=_0x1095b0||_0x56562a,_0x2fe84e)){
if(0xb!==_0x390452&&(_0x246250=_0x828a40['exec'](_0x50a08c))){
if(_0x239647=_0x246250[0x1]){
if(0x9===_0x390452){
if(!(_0x55592c=_0x1095b0['getElementById'](_0x239647)))return _0x3e87b8;
if(_0x55592c['id']===_0x239647)return _0x3e87b8['push'](_0x55592c),_0x3e87b8;

}else{
if(_0x4fd5ab&&(_0x55592c=_0x4fd5ab['getElementById'](_0x239647))&&_0x181a48(_0x1095b0,_0x55592c)&&_0x55592c['id']===_0x239647)return _0x3e87b8['push'](_0x55592c),_0x3e87b8;

}
}else{
if(_0x246250[0x2])return _0x40c6ac['apply'](_0x3e87b8,_0x1095b0['getElementsByTagName'](_0x50a08c)),_0x3e87b8;
if((_0x239647=_0x246250[0x3])&&_0x4e22e3['getElementsByClassName']&&_0x1095b0['getElementsByClassName'])return _0x40c6ac['apply'](_0x3e87b8,_0x1095b0['getElementsByClassName'](_0x239647)),_0x3e87b8;

}
}if(_0x4e22e3['qsa']&&!_0xb116ab[_0x50a08c+'\x20']&&(!_0x29e0d1||!_0x29e0d1['test'](_0x50a08c))){
if(0x1!==_0x390452)_0x4fd5ab=_0x1095b0,_0x3813cf=_0x50a08c;
else{
if('object'!==_0x1095b0['nodeName']['toLowerCase']()){
(_0x4f6726=_0x1095b0['getAttribute']('id'))?_0x4f6726=_0x4f6726['replace'](_0x46fa29,_0x34f5fe):_0x1095b0['setAttribute']('id',_0x4f6726=_0x772691),_0x55592c=_0x548042(_0x50a08c);
for(_0x239647=_0x55592c['length'];
_0x239647--;
)_0x55592c[_0x239647]='#'+_0x4f6726+'\x20'+_0x2a5671(_0x55592c[_0x239647]);
_0x3813cf=_0x55592c['join'](','),_0x4fd5ab=_0x3953ac['test'](_0x50a08c)&&_0x2051e5(_0x1095b0['parentNode'])||_0x1095b0;

}
}if(_0x3813cf)try{
return _0x40c6ac['apply'](_0x3e87b8,_0x4fd5ab['querySelectorAll'](_0x3813cf)),_0x3e87b8;

}catch(_0x18591d){

}finally{
_0x4f6726===_0x772691&&_0x1095b0['removeAttribute']('id');

}
}
}return _0x37fa45(_0x50a08c['replace'](_0x289786,'$1'),_0x1095b0,_0x3e87b8,_0x328660);

},_0x5144a1=function(){
function _0xfeb2b5(_0x56d2db,_0x3e08e2){
return _0x376a9b['push'](_0x56d2db+'\x20')>_0x46b2c8['cacheLength']&&delete _0xfeb2b5[_0x376a9b['shift']()],_0xfeb2b5[_0x56d2db+'\x20']=_0x3e08e2;

}var _0x376a9b=[];
return _0xfeb2b5;

},_0x30e710=function(_0x1d9008){
return _0x1d9008[_0x772691]=!0x0,_0x1d9008;

},_0x1ea78a=function(_0x27ea02){
var _0x15f720=_0x56562a['createElement']('fieldset');
try{
return!!_0x27ea02(_0x15f720);

}catch(_0x401c72){
return!0x1;

}finally{
_0x15f720['parentNode']&&_0x15f720['parentNode']['removeChild'](_0x15f720);

}
},_0x1b1fed=function(_0x49f9bf,_0x2a08ae){
for(var _0xaa6748=_0x49f9bf['split']('|'),_0x1b5cda=_0xaa6748['length'];
_0x1b5cda--;
)_0x46b2c8['attrHandle'][_0xaa6748[_0x1b5cda]]=_0x2a08ae;

},_0x38db8e=function(_0x54896a,_0x8084f8){
var _0x126789=_0x8084f8&&_0x54896a,_0x4cfa92=_0x126789&&0x1===_0x54896a['nodeType']&&0x1===_0x8084f8['nodeType']&&_0x54896a['sourceIndex']-_0x8084f8['sourceIndex'];
if(_0x4cfa92)return _0x4cfa92;
if(_0x126789){
for(;
_0x126789=_0x126789['nextSibling'];
)if(_0x126789===_0x8084f8)return-0x1;

}return _0x54896a?0x1:-0x1;

},_0x179af0=function(_0x3c9bd2){
return function(_0x41d04c){
return'input'===_0x41d04c['nodeName']['toLowerCase']()&&_0x41d04c['type']===_0x3c9bd2;

};

},_0x5e1dbd=function(_0x1c00cb){
return function(_0x26feaf){
var _0x310c3f=_0x26feaf['nodeName']['toLowerCase']();
return('input'===_0x310c3f||'button'===_0x310c3f)&&_0x26feaf['type']===_0x1c00cb;

};

},_0x2226b3=function(_0x59888a){
return function(_0x1d993d){
return'form'in _0x1d993d?_0x1d993d['parentNode']&&!0x1===_0x1d993d['disabled']?'label'in _0x1d993d?'label'in _0x1d993d['parentNode']?_0x1d993d['parentNode']['disabled']===_0x59888a:_0x1d993d['disabled']===_0x59888a:_0x1d993d['isDisabled']===_0x59888a||_0x1d993d['isDisabled']!==!_0x59888a&&_0x5d8768(_0x1d993d)===_0x59888a:_0x1d993d['disabled']===_0x59888a:'label'in _0x1d993d&&_0x1d993d['disabled']===_0x59888a;

};

},_0x3d30b9=function(_0xcb6ce8){
return _0x30e710(function(_0xd5ec0c){
return _0xd5ec0c=+_0xd5ec0c,_0x30e710(function(_0xd35ff9,_0x30f12f){
for(var _0x12dd05,_0x5e7225=_0xcb6ce8([],_0xd35ff9['length'],_0xd5ec0c),_0x2e3801=_0x5e7225['length'];
_0x2e3801--;
)_0xd35ff9[_0x12dd05=_0x5e7225[_0x2e3801]]&&(_0xd35ff9[_0x12dd05]=!(_0x30f12f[_0x12dd05]=_0xd35ff9[_0x12dd05]));

});

});

},_0x2051e5=function(_0x47de54){
return _0x47de54&&'undefined'!=typeof _0x47de54['getElementsByTagName']&&_0x47de54;

},_0x156c24=function(){

},_0x2a5671=function(_0x135405){
for(var _0x1a4f3f=0x0,_0x512de7=_0x135405['length'],_0x435890='';
_0x1a4f3f<_0x512de7;
_0x1a4f3f++)_0x435890+=_0x135405[_0x1a4f3f]['value'];
return _0x435890;

},_0xc595b5=function(_0x412295,_0x4cb4bc,_0x3790d7){
var _0x4acede=_0x4cb4bc['dir'],_0x304f1d=_0x4cb4bc['next'],_0x17b7bc=_0x304f1d||_0x4acede,_0x31c1fd=_0x3790d7&&'parentNode'===_0x17b7bc,_0x4bc015=_0xe90c15++;
return _0x4cb4bc['first']?function(_0x1f427b,_0x2ad26b,_0x295ef4){
for(;
_0x1f427b=_0x1f427b[_0x4acede];
)if(0x1===_0x1f427b['nodeType']||_0x31c1fd)return _0x412295(_0x1f427b,_0x2ad26b,_0x295ef4);
return!0x1;

}:function(_0x5349de,_0x3246ee,_0x4c28bc){
var _0x4682ea,_0x15eb65,_0x1c68dd,_0x347862=[_0x2180ab,_0x4bc015];
if(_0x4c28bc)for(;
_0x5349de=_0x5349de[_0x4acede];
){
if((0x1===_0x5349de['nodeType']||_0x31c1fd)&&_0x412295(_0x5349de,_0x3246ee,_0x4c28bc))return!0x0;

}else{
for(;
_0x5349de=_0x5349de[_0x4acede];
)if(0x1===_0x5349de['nodeType']||_0x31c1fd){
if(_0x1c68dd=_0x5349de[_0x772691]||(_0x5349de[_0x772691]={

}),_0x15eb65=_0x1c68dd[_0x5349de['uniqueID']]||(_0x1c68dd[_0x5349de['uniqueID']]={

}),_0x304f1d&&_0x304f1d===_0x5349de['nodeName']['toLowerCase']())_0x5349de=_0x5349de[_0x4acede]||_0x5349de;
else{
if((_0x4682ea=_0x15eb65[_0x17b7bc])&&_0x4682ea[0x0]===_0x2180ab&&_0x4682ea[0x1]===_0x4bc015)return _0x347862[0x2]=_0x4682ea[0x2];
if(_0x15eb65[_0x17b7bc]=_0x347862,_0x347862[0x2]=_0x412295(_0x5349de,_0x3246ee,_0x4c28bc))return!0x0;

}
}
}return!0x1;

};

},_0x44648f=function(_0x3a673c){
return 0x1<_0x3a673c['length']?function(_0x53e9b6,_0x1785e5,_0x42355e){
for(var _0x48ac19=_0x3a673c['length'];
_0x48ac19--;
)if(!_0x3a673c[_0x48ac19](_0x53e9b6,_0x1785e5,_0x42355e))return!0x1;
return!0x0;

}:_0x3a673c[0x0];

},_0x29e1f2=function(_0x526638,_0x2c64c5,_0x31dab3,_0x30ea59,_0x6f11fc){
for(var _0x568ccd,_0x58f8a3=[],_0x1423b7=0x0,_0x54dff1=_0x526638['length'],_0x3e374e=null!=_0x2c64c5;
_0x1423b7<_0x54dff1;
_0x1423b7++)(_0x568ccd=_0x526638[_0x1423b7])&&(_0x31dab3&&!_0x31dab3(_0x568ccd,_0x30ea59,_0x6f11fc)||(_0x58f8a3['push'](_0x568ccd),_0x3e374e&&_0x2c64c5['push'](_0x1423b7)));
return _0x58f8a3;

},_0x3f7377=function(_0x58f4dc,_0x4d63b4,_0x3f0409,_0x24d5dc,_0x21c8ed,_0x213e6d){
return _0x24d5dc&&!_0x24d5dc[_0x772691]&&(_0x24d5dc=_0x3f7377(_0x24d5dc)),_0x21c8ed&&!_0x21c8ed[_0x772691]&&(_0x21c8ed=_0x3f7377(_0x21c8ed,_0x213e6d)),_0x30e710(function(_0x271ae4,_0x24cc0d,_0x9de89,_0x219dbd){
var _0x1dbf53,_0x350b75,_0x5bfd00=[],_0x5c32d6=[],_0x1f33e2=_0x24cc0d['length'],_0x41a25e;
if(!(_0x41a25e=_0x271ae4)){
_0x41a25e=_0x4d63b4||'*';
for(var _0x594dab=_0x9de89['nodeType']?[_0x9de89]:_0x9de89,_0x1cfa9e=[],_0x174cce=0x0,_0x292f0e=_0x594dab['length'];
_0x174cce<_0x292f0e;
_0x174cce++)_0x32fea6(_0x41a25e,_0x594dab[_0x174cce],_0x1cfa9e);
_0x41a25e=_0x1cfa9e;

}_0x41a25e=!_0x58f4dc||!_0x271ae4&&_0x4d63b4?_0x41a25e:_0x29e1f2(_0x41a25e,_0x5bfd00,_0x58f4dc,_0x9de89,_0x219dbd),_0x594dab=_0x3f0409?_0x21c8ed||(_0x271ae4?_0x58f4dc:_0x1f33e2||_0x24d5dc)?[]:_0x24cc0d:_0x41a25e;
if(_0x3f0409&&_0x3f0409(_0x41a25e,_0x594dab,_0x9de89,_0x219dbd),_0x24d5dc){
_0x1dbf53=_0x29e1f2(_0x594dab,_0x5c32d6),_0x24d5dc(_0x1dbf53,[],_0x9de89,_0x219dbd);
for(_0x9de89=_0x1dbf53['length'];
_0x9de89--;
)(_0x350b75=_0x1dbf53[_0x9de89])&&(_0x594dab[_0x5c32d6[_0x9de89]]=!(_0x41a25e[_0x5c32d6[_0x9de89]]=_0x350b75));

}if(_0x271ae4){
if(_0x21c8ed||_0x58f4dc){
if(_0x21c8ed){
_0x1dbf53=[];
for(_0x9de89=_0x594dab['length'];
_0x9de89--;
)(_0x350b75=_0x594dab[_0x9de89])&&_0x1dbf53['push'](_0x41a25e[_0x9de89]=_0x350b75);
_0x21c8ed(null,_0x594dab=[],_0x1dbf53,_0x219dbd);

}for(_0x9de89=_0x594dab['length'];
_0x9de89--;
)(_0x350b75=_0x594dab[_0x9de89])&&-0x1<(_0x1dbf53=_0x21c8ed?_0x63ff6e(_0x271ae4,_0x350b75):_0x5bfd00[_0x9de89])&&(_0x271ae4[_0x1dbf53]=!(_0x24cc0d[_0x1dbf53]=_0x350b75));

}
}else _0x594dab=_0x29e1f2(_0x594dab===_0x24cc0d?_0x594dab['splice'](_0x1f33e2,_0x594dab['length']):_0x594dab),_0x21c8ed?_0x21c8ed(null,_0x24cc0d,_0x594dab,_0x219dbd):_0x40c6ac['apply'](_0x24cc0d,_0x594dab);

});

},_0x2ae2da=function(_0x16f746){
var _0x17ee0a,_0x1ed81e,_0x52ac9e,_0x149f4a=_0x16f746['length'],_0x132ced=_0x46b2c8['relative'][_0x16f746[0x0]['type']];
_0x1ed81e=_0x132ced||_0x46b2c8['relative']['\x20'];
for(var _0x3394a5=_0x132ced?0x1:0x0,_0x2366be=_0xc595b5(function(_0x2ab80d){
return _0x2ab80d===_0x17ee0a;

},_0x1ed81e,!0x0),_0x371c96=_0xc595b5(function(_0x768280){
return-0x1<_0x63ff6e(_0x17ee0a,_0x768280);

},_0x1ed81e,!0x0),_0x5af348=[function(_0x4ce5a7,_0xa8ece5,_0x58f1fe){
return _0x4ce5a7=!_0x132ced&&(_0x58f1fe||_0xa8ece5!==_0x3f03fa)||((_0x17ee0a=_0xa8ece5)['nodeType']?_0x2366be(_0x4ce5a7,_0xa8ece5,_0x58f1fe):_0x371c96(_0x4ce5a7,_0xa8ece5,_0x58f1fe)),(_0x17ee0a=null,_0x4ce5a7);

}];
_0x3394a5<_0x149f4a;
_0x3394a5++)if(_0x1ed81e=_0x46b2c8['relative'][_0x16f746[_0x3394a5]['type']])_0x5af348=[_0xc595b5(_0x44648f(_0x5af348),_0x1ed81e)];
else{
if(_0x1ed81e=_0x46b2c8['filter'][_0x16f746[_0x3394a5]['type']]['apply'](null,_0x16f746[_0x3394a5]['matches']),_0x1ed81e[_0x772691]){
for(_0x52ac9e=++_0x3394a5;
_0x52ac9e<_0x149f4a&&!_0x46b2c8['relative'][_0x16f746[_0x52ac9e]['type']];
_0x52ac9e++);
return _0x3f7377(0x1<_0x3394a5&&_0x44648f(_0x5af348),0x1<_0x3394a5&&_0x2a5671(_0x16f746['slice'](0x0,_0x3394a5-0x1)['concat']({
'value':'\x20'===_0x16f746[_0x3394a5-0x2]['type']?'*':''
}))['replace'](_0x289786,'$1'),_0x1ed81e,_0x3394a5<_0x52ac9e&&_0x2ae2da(_0x16f746['slice'](_0x3394a5,_0x52ac9e)),_0x52ac9e<_0x149f4a&&_0x2ae2da(_0x16f746=_0x16f746['slice'](_0x52ac9e)),_0x52ac9e<_0x149f4a&&_0x2a5671(_0x16f746));

}_0x5af348['push'](_0x1ed81e);

}return _0x44648f(_0x5af348);

},_0x38dfbe,_0x4e22e3,_0x46b2c8,_0x3e9e16,_0x3725f4,_0x548042,_0x4e0b06,_0x37fa45,_0x3f03fa,_0x1d74a3,_0x487d3e,_0x29c2c9,_0x56562a,_0x59c844,_0x2fe84e,_0x29e0d1,_0x5b0144,_0x28a5f2,_0x181a48,_0x772691='sizzle'+0x1*new Date(),_0x56ba7d=_0x501671['document'],_0x2180ab=0x0,_0xe90c15=0x0,_0x3ba2df=_0x5144a1(),_0x5f175c=_0x5144a1(),_0xb116ab=_0x5144a1(),_0x22f7c0=function(_0x536873,_0x466388){
return _0x536873===_0x466388&&(_0x487d3e=!0x0),0x0;

},_0x21fd6d={

}['hasOwnProperty'],_0x275232=[],_0x5f503b=_0x275232['pop'],_0x57fe73=_0x275232['push'],_0x40c6ac=_0x275232['push'],_0x231ea6=_0x275232['slice'],_0x63ff6e=function(_0x2e57ab,_0x11a475){
for(var _0x365c19=0x0,_0x2db57e=_0x2e57ab['length'];
_0x365c19<_0x2db57e;
_0x365c19++)if(_0x2e57ab[_0x365c19]===_0x11a475)return _0x365c19;
return-0x1;

},_0x494306=/[\x20\t\r\n\f]+/g,_0x289786=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x248346=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x3b5140=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x5e1151=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x5d086a=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x503c76=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x48ca34={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x4322bb=/^(?:input|select|textarea|button)$/i,_0x690a0a=/^h\d$/i,_0x51272a=/^[^{
]+\{
\s*\[native \w/,_0x828a40=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x3953ac=/[+~]/,_0x2b932d=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x335baf=function(_0x4a7b96,_0x5832d3,_0x215338){
return _0x4a7b96='0x'+_0x5832d3-0x10000,_0x4a7b96!==_0x4a7b96||_0x215338?_0x5832d3:0x0>_0x4a7b96?String['fromCharCode'](_0x4a7b96+0x10000):String['fromCharCode'](_0x4a7b96>>0xa|0xd800,0x3ff&_0x4a7b96|0xdc00);

},_0x46fa29=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x34f5fe=function(_0x4bfa92,_0x4fdff5){
return _0x4fdff5?'\x00'===_0x4bfa92?'�':_0x4bfa92['slice'](0x0,-0x1)+'\x5c'+_0x4bfa92['charCodeAt'](_0x4bfa92['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x4bfa92;

},_0xc05fe4=function(){
_0x29c2c9();

},_0x5d8768=_0xc595b5(function(_0x1fa66e){
return!0x0===_0x1fa66e['disabled']&&('form'in _0x1fa66e||'label'in _0x1fa66e);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x40c6ac['apply'](_0x275232=_0x231ea6['call'](_0x56ba7d['childNodes']),_0x56ba7d['childNodes']),_0x275232[_0x56ba7d['childNodes']['length']]['nodeType'];

}catch(_0x453482){
_0x40c6ac={
'apply':_0x275232['length']?function(_0x1aa480,_0x27b069){
_0x57fe73['apply'](_0x1aa480,_0x231ea6['call'](_0x27b069));

}:function(_0x5d4817,_0x10a85f){
for(var _0x1d48a4=_0x5d4817['length'],_0x17be44=0x0;
_0x5d4817[_0x1d48a4++]=_0x10a85f[_0x17be44++];
);
_0x5d4817['length']=_0x1d48a4-0x1;

}
};

}_0x4e22e3=_0x32fea6['support']={

},_0x3725f4=_0x32fea6['isXML']=function(_0x2a0a97){
return _0x2a0a97=_0x2a0a97&&(_0x2a0a97['ownerDocument']||_0x2a0a97)['documentElement'],!!_0x2a0a97&&'HTML'!==_0x2a0a97['nodeName'];

},_0x29c2c9=_0x32fea6['setDocument']=function(_0x4895fd){
var _0x5709ad,_0x1f1da6;
return _0x4895fd=_0x4895fd?_0x4895fd['ownerDocument']||_0x4895fd:_0x56ba7d,_0x4895fd!==_0x56562a&&0x9===_0x4895fd['nodeType']&&_0x4895fd['documentElement']?(_0x56562a=_0x4895fd,_0x59c844=_0x56562a['documentElement'],_0x2fe84e=!_0x3725f4(_0x56562a),_0x56ba7d!==_0x56562a&&(_0x1f1da6=_0x56562a['defaultView'])&&_0x1f1da6['top']!==_0x1f1da6&&(_0x1f1da6['addEventListener']?_0x1f1da6['addEventListener']('unload',_0xc05fe4,!0x1):_0x1f1da6['attachEvent']&&_0x1f1da6['attachEvent']('onunload',_0xc05fe4)),_0x4e22e3['attributes']=_0x1ea78a(function(_0x4dcfe9){
return _0x4dcfe9['className']='i',!_0x4dcfe9['getAttribute']('className');

}),_0x4e22e3['getElementsByTagName']=_0x1ea78a(function(_0x1c881f){
return _0x1c881f['appendChild'](_0x56562a['createComment']('')),!_0x1c881f['getElementsByTagName']('*')['length'];

}),_0x4e22e3['getElementsByClassName']=_0x51272a['test'](_0x56562a['getElementsByClassName']),_0x4e22e3['getById']=_0x1ea78a(function(_0x49d23b){
return _0x59c844['appendChild'](_0x49d23b)['id']=_0x772691,!_0x56562a['getElementsByName']||!_0x56562a['getElementsByName'](_0x772691)['length'];

}),_0x4e22e3['getById']?(_0x46b2c8['filter']['ID']=function(_0x26560c){
var _0x1f3cd8=_0x26560c['replace'](_0x2b932d,_0x335baf);
return function(_0x239923){
return _0x239923['getAttribute']('id')===_0x1f3cd8;

};

},_0x46b2c8['find']['ID']=function(_0x291d08,_0x780c39){
if('undefined'!=typeof _0x780c39['getElementById']&&_0x2fe84e){
var _0x5b8386=_0x780c39['getElementById'](_0x291d08);
return _0x5b8386?[_0x5b8386]:[];

}
}):(_0x46b2c8['filter']['ID']=function(_0xf48152){
var _0x1acbe6=_0xf48152['replace'](_0x2b932d,_0x335baf);
return function(_0x44e8dc){
return(_0x44e8dc='undefined'!=typeof _0x44e8dc['getAttributeNode']&&_0x44e8dc['getAttributeNode']('id'))&&_0x44e8dc['value']===_0x1acbe6;

};

},_0x46b2c8['find']['ID']=function(_0x2413bd,_0x214467){
if('undefined'!=typeof _0x214467['getElementById']&&_0x2fe84e){
var _0x52773c,_0x260e90,_0x56c1d5,_0x1b6f36=_0x214467['getElementById'](_0x2413bd);
if(_0x1b6f36){
if(_0x52773c=_0x1b6f36['getAttributeNode']('id'),_0x52773c&&_0x52773c['value']===_0x2413bd)return[_0x1b6f36];
_0x56c1d5=_0x214467['getElementsByName'](_0x2413bd);
for(_0x260e90=0x0;
_0x1b6f36=_0x56c1d5[_0x260e90++];
)if(_0x52773c=_0x1b6f36['getAttributeNode']('id'),_0x52773c&&_0x52773c['value']===_0x2413bd)return[_0x1b6f36];

}return[];

}
}),_0x46b2c8['find']['TAG']=_0x4e22e3['getElementsByTagName']?function(_0x18110b,_0x48d9c2){
return'undefined'!=typeof _0x48d9c2['getElementsByTagName']?_0x48d9c2['getElementsByTagName'](_0x18110b):_0x4e22e3['qsa']?_0x48d9c2['querySelectorAll'](_0x18110b):void 0x0;

}:function(_0x3b78b3,_0x4eac7a){
var _0x18fedb,_0x20de6f=[],_0x491e95=0x0,_0x377718=_0x4eac7a['getElementsByTagName'](_0x3b78b3);
if('*'===_0x3b78b3){
for(;
_0x18fedb=_0x377718[_0x491e95++];
)0x1===_0x18fedb['nodeType']&&_0x20de6f['push'](_0x18fedb);
return _0x20de6f;

}return _0x377718;

},_0x46b2c8['find']['CLASS']=_0x4e22e3['getElementsByClassName']&&function(_0x894bdc,_0x23aeb7){
if('undefined'!=typeof _0x23aeb7['getElementsByClassName']&&_0x2fe84e)return _0x23aeb7['getElementsByClassName'](_0x894bdc);

},_0x5b0144=[],_0x29e0d1=[],(_0x4e22e3['qsa']=_0x51272a['test'](_0x56562a['querySelectorAll']))&&(_0x1ea78a(function(_0x1e9deb){
_0x59c844['appendChild'](_0x1e9deb)['innerHTML']='<a\x20id=\x27'+_0x772691+'\x27></a><select\x20id=\x27'+_0x772691+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x1e9deb['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x29e0d1['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x1e9deb['querySelectorAll']('[selected]')['length']||_0x29e0d1['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x1e9deb['querySelectorAll']('[id~='+_0x772691+'-]')['length']||_0x29e0d1['push']('~='),_0x1e9deb['querySelectorAll'](':checked')['length']||_0x29e0d1['push'](':checked'),_0x1e9deb['querySelectorAll']('a#'+_0x772691+'+*')['length']||_0x29e0d1['push']('.#.+[+~]');

}),_0x1ea78a(function(_0xb94978){
_0xb94978['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x3dfb34=_0x56562a['createElement']('input');
_0x3dfb34['setAttribute']('type','hidden'),_0xb94978['appendChild'](_0x3dfb34)['setAttribute']('name','D'),_0xb94978['querySelectorAll']('[name=d]')['length']&&_0x29e0d1['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0xb94978['querySelectorAll'](':enabled')['length']&&_0x29e0d1['push'](':enabled',':disabled'),_0x59c844['appendChild'](_0xb94978)['disabled']=!0x0,0x2!==_0xb94978['querySelectorAll'](':disabled')['length']&&_0x29e0d1['push'](':enabled',':disabled'),_0xb94978['querySelectorAll']('*,:x'),_0x29e0d1['push'](',.*:');

})),(_0x4e22e3['matchesSelector']=_0x51272a['test'](_0x28a5f2=_0x59c844['matches']||_0x59c844['webkitMatchesSelector']||_0x59c844['mozMatchesSelector']||_0x59c844['oMatchesSelector']||_0x59c844['msMatchesSelector']))&&_0x1ea78a(function(_0x481f0){
_0x4e22e3['disconnectedMatch']=_0x28a5f2['call'](_0x481f0,'*'),_0x28a5f2['call'](_0x481f0,'[s!=\x27\x27]:x'),_0x5b0144['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x29e0d1=_0x29e0d1['length']&&RegExp(_0x29e0d1['join']('|')),_0x5b0144=_0x5b0144['length']&&RegExp(_0x5b0144['join']('|')),_0x5709ad=_0x51272a['test'](_0x59c844['compareDocumentPosition']),_0x181a48=_0x5709ad||_0x51272a['test'](_0x59c844['contains'])?function(_0x227392,_0x2bda72){
var _0x1832da=0x9===_0x227392['nodeType']?_0x227392['documentElement']:_0x227392,_0x1afd9c=_0x2bda72&&_0x2bda72['parentNode'];
return _0x227392===_0x1afd9c||!(!_0x1afd9c||0x1!==_0x1afd9c['nodeType']||!(_0x1832da['contains']?_0x1832da['contains'](_0x1afd9c):_0x227392['compareDocumentPosition']&&0x10&_0x227392['compareDocumentPosition'](_0x1afd9c)));

}:function(_0x11525f,_0x12ef15){
if(_0x12ef15){
for(;
_0x12ef15=_0x12ef15['parentNode'];
)if(_0x12ef15===_0x11525f)return!0x0;

}return!0x1;

},_0x22f7c0=_0x5709ad?function(_0x51bf00,_0x98beaf){
if(_0x51bf00===_0x98beaf)return _0x487d3e=!0x0,0x0;
var _0x594c86=!_0x51bf00['compareDocumentPosition']-!_0x98beaf['compareDocumentPosition'];
return _0x594c86?_0x594c86:(_0x594c86=(_0x51bf00['ownerDocument']||_0x51bf00)===(_0x98beaf['ownerDocument']||_0x98beaf)?_0x51bf00['compareDocumentPosition'](_0x98beaf):0x1,0x1&_0x594c86||!_0x4e22e3['sortDetached']&&_0x98beaf['compareDocumentPosition'](_0x51bf00)===_0x594c86?_0x51bf00===_0x56562a||_0x51bf00['ownerDocument']===_0x56ba7d&&_0x181a48(_0x56ba7d,_0x51bf00)?-0x1:_0x98beaf===_0x56562a||_0x98beaf['ownerDocument']===_0x56ba7d&&_0x181a48(_0x56ba7d,_0x98beaf)?0x1:_0x1d74a3?_0x63ff6e(_0x1d74a3,_0x51bf00)-_0x63ff6e(_0x1d74a3,_0x98beaf):0x0:0x4&_0x594c86?-0x1:0x1);

}:function(_0x42d777,_0x4f1fdf){
if(_0x42d777===_0x4f1fdf)return _0x487d3e=!0x0,0x0;
var _0x31f63b,_0x4c0077=0x0;
_0x31f63b=_0x42d777['parentNode'];
var _0x6e63c6=_0x4f1fdf['parentNode'],_0x4be32c=[_0x42d777],_0x672d1f=[_0x4f1fdf];
if(!_0x31f63b||!_0x6e63c6)return _0x42d777===_0x56562a?-0x1:_0x4f1fdf===_0x56562a?0x1:_0x31f63b?-0x1:_0x6e63c6?0x1:_0x1d74a3?_0x63ff6e(_0x1d74a3,_0x42d777)-_0x63ff6e(_0x1d74a3,_0x4f1fdf):0x0;
if(_0x31f63b===_0x6e63c6)return _0x38db8e(_0x42d777,_0x4f1fdf);
for(_0x31f63b=_0x42d777;
_0x31f63b=_0x31f63b['parentNode'];
)_0x4be32c['unshift'](_0x31f63b);
for(_0x31f63b=_0x4f1fdf;
_0x31f63b=_0x31f63b['parentNode'];
)_0x672d1f['unshift'](_0x31f63b);
for(;
_0x4be32c[_0x4c0077]===_0x672d1f[_0x4c0077];
)_0x4c0077++;
return _0x4c0077?_0x38db8e(_0x4be32c[_0x4c0077],_0x672d1f[_0x4c0077]):_0x4be32c[_0x4c0077]===_0x56ba7d?-0x1:_0x672d1f[_0x4c0077]===_0x56ba7d?0x1:0x0;

},_0x56562a):_0x56562a;

},_0x32fea6['matches']=function(_0x157343,_0x44c60f){
return _0x32fea6(_0x157343,null,null,_0x44c60f);

},_0x32fea6['matchesSelector']=function(_0x567c56,_0x194ee7){
if((_0x567c56['ownerDocument']||_0x567c56)!==_0x56562a&&_0x29c2c9(_0x567c56),_0x194ee7=_0x194ee7['replace'](_0x5e1151,'=\x27$1\x27]'),_0x4e22e3['matchesSelector']&&_0x2fe84e&&!_0xb116ab[_0x194ee7+'\x20']&&(!_0x5b0144||!_0x5b0144['test'](_0x194ee7))&&(!_0x29e0d1||!_0x29e0d1['test'](_0x194ee7)))try{
var _0x13848d=_0x28a5f2['call'](_0x567c56,_0x194ee7);
if(_0x13848d||_0x4e22e3['disconnectedMatch']||_0x567c56['document']&&0xb!==_0x567c56['document']['nodeType'])return _0x13848d;

}catch(_0x1c98ed){

}return 0x0<_0x32fea6(_0x194ee7,_0x56562a,null,[_0x567c56])['length'];

},_0x32fea6['contains']=function(_0x52a2fc,_0x1334d8){
return(_0x52a2fc['ownerDocument']||_0x52a2fc)!==_0x56562a&&_0x29c2c9(_0x52a2fc),_0x181a48(_0x52a2fc,_0x1334d8);

},_0x32fea6['attr']=function(_0x52f76b,_0x5abb3d){
(_0x52f76b['ownerDocument']||_0x52f76b)!==_0x56562a&&_0x29c2c9(_0x52f76b);
var _0x1f98a0=_0x46b2c8['attrHandle'][_0x5abb3d['toLowerCase']()],_0x1f98a0=_0x1f98a0&&_0x21fd6d['call'](_0x46b2c8['attrHandle'],_0x5abb3d['toLowerCase']())?_0x1f98a0(_0x52f76b,_0x5abb3d,!_0x2fe84e):void 0x0;
return void 0x0!==_0x1f98a0?_0x1f98a0:_0x4e22e3['attributes']||!_0x2fe84e?_0x52f76b['getAttribute'](_0x5abb3d):(_0x1f98a0=_0x52f76b['getAttributeNode'](_0x5abb3d))&&_0x1f98a0['specified']?_0x1f98a0['value']:null;

},_0x32fea6['escape']=function(_0x1c7048){
return(_0x1c7048+'')['replace'](_0x46fa29,_0x34f5fe);

},_0x32fea6['error']=function(_0x190ab1){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x190ab1);

},_0x32fea6['uniqueSort']=function(_0x5a1aee){
var _0x1a8538,_0x20dde1=[],_0x584da2=0x0,_0x3edabb=0x0;
if(_0x487d3e=!_0x4e22e3['detectDuplicates'],_0x1d74a3=!_0x4e22e3['sortStable']&&_0x5a1aee['slice'](0x0),_0x5a1aee['sort'](_0x22f7c0),_0x487d3e){
for(;
_0x1a8538=_0x5a1aee[_0x3edabb++];
)_0x1a8538===_0x5a1aee[_0x3edabb]&&(_0x584da2=_0x20dde1['push'](_0x3edabb));
for(;
_0x584da2--;
)_0x5a1aee['splice'](_0x20dde1[_0x584da2],0x1);

}return _0x1d74a3=null,_0x5a1aee;

},_0x3e9e16=_0x32fea6['getText']=function(_0x4c55d7){
var _0x371e07,_0x447d44='',_0x1bb7ee=0x0;
if(_0x371e07=_0x4c55d7['nodeType']){
if(0x1===_0x371e07||0x9===_0x371e07||0xb===_0x371e07){
if('string'==typeof _0x4c55d7['textContent'])return _0x4c55d7['textContent'];
for(_0x4c55d7=_0x4c55d7['firstChild'];
_0x4c55d7;
_0x4c55d7=_0x4c55d7['nextSibling'])_0x447d44+=_0x3e9e16(_0x4c55d7);

}else{
if(0x3===_0x371e07||0x4===_0x371e07)return _0x4c55d7['nodeValue'];

}
}else{
for(;
_0x371e07=_0x4c55d7[_0x1bb7ee++];
)_0x447d44+=_0x3e9e16(_0x371e07);

}return _0x447d44;

},_0x46b2c8=_0x32fea6['selectors']={
'cacheLength':0x32,'createPseudo':_0x30e710,'match':_0x48ca34,'attrHandle':{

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
'ATTR':function(_0x131eb7){
return _0x131eb7[0x1]=_0x131eb7[0x1]['replace'](_0x2b932d,_0x335baf),_0x131eb7[0x3]=(_0x131eb7[0x3]||_0x131eb7[0x4]||_0x131eb7[0x5]||'')['replace'](_0x2b932d,_0x335baf),'~='===_0x131eb7[0x2]&&(_0x131eb7[0x3]='\x20'+_0x131eb7[0x3]+'\x20'),_0x131eb7['slice'](0x0,0x4);

},'CHILD':function(_0x2549bd){
return _0x2549bd[0x1]=_0x2549bd[0x1]['toLowerCase'](),'nth'===_0x2549bd[0x1]['slice'](0x0,0x3)?(_0x2549bd[0x3]||_0x32fea6['error'](_0x2549bd[0x0]),_0x2549bd[0x4]=+(_0x2549bd[0x4]?_0x2549bd[0x5]+(_0x2549bd[0x6]||0x1):0x2*('even'===_0x2549bd[0x3]||'odd'===_0x2549bd[0x3])),_0x2549bd[0x5]=+(_0x2549bd[0x7]+_0x2549bd[0x8]||'odd'===_0x2549bd[0x3])):_0x2549bd[0x3]&&_0x32fea6['error'](_0x2549bd[0x0]),_0x2549bd;

},'PSEUDO':function(_0x289e84){
var _0x129a48,_0xb9a31d=!_0x289e84[0x6]&&_0x289e84[0x2];
return _0x48ca34['CHILD']['test'](_0x289e84[0x0])?null:(_0x289e84[0x3]?_0x289e84[0x2]=_0x289e84[0x4]||_0x289e84[0x5]||'':_0xb9a31d&&_0x5d086a['test'](_0xb9a31d)&&(_0x129a48=_0x548042(_0xb9a31d,!0x0))&&(_0x129a48=_0xb9a31d['indexOf'](')',_0xb9a31d['length']-_0x129a48)-_0xb9a31d['length'])&&(_0x289e84[0x0]=_0x289e84[0x0]['slice'](0x0,_0x129a48),_0x289e84[0x2]=_0xb9a31d['slice'](0x0,_0x129a48)),_0x289e84['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0xbc162c){
var _0x3a9bb8=_0xbc162c['replace'](_0x2b932d,_0x335baf)['toLowerCase']();
return'*'===_0xbc162c?function(){
return!0x0;

}:function(_0x46ee78){
return _0x46ee78['nodeName']&&_0x46ee78['nodeName']['toLowerCase']()===_0x3a9bb8;

};

},'CLASS':function(_0x40a9f5){
var _0x4fd0aa=_0x3ba2df[_0x40a9f5+'\x20'];
return _0x4fd0aa||(_0x4fd0aa=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x40a9f5+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x3ba2df(_0x40a9f5,function(_0x33232c){
return _0x4fd0aa['test']('string'==typeof _0x33232c['className']&&_0x33232c['className']||'undefined'!=typeof _0x33232c['getAttribute']&&_0x33232c['getAttribute']('class')||'');

});

},'ATTR':function(_0x2f40b9,_0x359e36,_0x2c23f5){
return function(_0x257a27){
return _0x257a27=_0x32fea6['attr'](_0x257a27,_0x2f40b9),null==_0x257a27?'!='===_0x359e36:!_0x359e36||(_0x257a27+='','='===_0x359e36?_0x257a27===_0x2c23f5:'!='===_0x359e36?_0x257a27!==_0x2c23f5:'^='===_0x359e36?_0x2c23f5&&0x0===_0x257a27['indexOf'](_0x2c23f5):'*='===_0x359e36?_0x2c23f5&&-0x1<_0x257a27['indexOf'](_0x2c23f5):'$='===_0x359e36?_0x2c23f5&&_0x257a27['slice'](-_0x2c23f5['length'])===_0x2c23f5:'~='===_0x359e36?-0x1<('\x20'+_0x257a27['replace'](_0x494306,'\x20')+'\x20')['indexOf'](_0x2c23f5):'|='===_0x359e36&&(_0x257a27===_0x2c23f5||_0x257a27['slice'](0x0,_0x2c23f5['length']+0x1)===_0x2c23f5+'-'));

};

},'CHILD':function(_0x51f69c,_0x3d09e5,_0x3cf3b3,_0x3d0ee7,_0x3405eb){
var _0x8acf91='nth'!==_0x51f69c['slice'](0x0,0x3),_0x5a2046='last'!==_0x51f69c['slice'](-0x4),_0xbc3618='of-type'===_0x3d09e5;
return 0x1===_0x3d0ee7&&0x0===_0x3405eb?function(_0x4c923a){
return!!_0x4c923a['parentNode'];

}:function(_0x558e9e,_0x429f43,_0x2dfaff){
var _0x3eaf1a,_0x1f3cbf,_0x10cbaf,_0x483444,_0x5eb3f9,_0x3735ae;
_0x429f43=_0x8acf91!==_0x5a2046?'nextSibling':'previousSibling';
var _0x542399=_0x558e9e['parentNode'],_0x12fd00=_0xbc3618&&_0x558e9e['nodeName']['toLowerCase']();
_0x2dfaff=!_0x2dfaff&&!_0xbc3618;
var _0x5dcee7=!0x1;
if(_0x542399){
if(_0x8acf91){
for(;
_0x429f43;
){
for(_0x483444=_0x558e9e;
_0x483444=_0x483444[_0x429f43];
)if(_0xbc3618?_0x483444['nodeName']['toLowerCase']()===_0x12fd00:0x1===_0x483444['nodeType'])return!0x1;
_0x3735ae=_0x429f43='only'===_0x51f69c&&!_0x3735ae&&'nextSibling';

}return!0x0;

}if(_0x3735ae=[_0x5a2046?_0x542399['firstChild']:_0x542399['lastChild']],_0x5a2046&&_0x2dfaff){
_0x483444=_0x542399,_0x10cbaf=_0x483444[_0x772691]||(_0x483444[_0x772691]={

}),_0x1f3cbf=_0x10cbaf[_0x483444['uniqueID']]||(_0x10cbaf[_0x483444['uniqueID']]={

}),_0x3eaf1a=_0x1f3cbf[_0x51f69c]||[],_0x5dcee7=(_0x5eb3f9=_0x3eaf1a[0x0]===_0x2180ab&&_0x3eaf1a[0x1])&&_0x3eaf1a[0x2];
for(_0x483444=_0x5eb3f9&&_0x542399['childNodes'][_0x5eb3f9];
_0x483444=++_0x5eb3f9&&_0x483444&&_0x483444[_0x429f43]||(_0x5dcee7=_0x5eb3f9=0x0)||_0x3735ae['pop']();
)if(0x1===_0x483444['nodeType']&&++_0x5dcee7&&_0x483444===_0x558e9e){
_0x1f3cbf[_0x51f69c]=[_0x2180ab,_0x5eb3f9,_0x5dcee7];
break;

}
}else{
if(_0x2dfaff&&(_0x483444=_0x558e9e,_0x10cbaf=_0x483444[_0x772691]||(_0x483444[_0x772691]={

}),_0x1f3cbf=_0x10cbaf[_0x483444['uniqueID']]||(_0x10cbaf[_0x483444['uniqueID']]={

}),_0x3eaf1a=_0x1f3cbf[_0x51f69c]||[],_0x5eb3f9=_0x3eaf1a[0x0]===_0x2180ab&&_0x3eaf1a[0x1],_0x5dcee7=_0x5eb3f9),!0x1===_0x5dcee7){
for(;
(_0x483444=++_0x5eb3f9&&_0x483444&&_0x483444[_0x429f43]||(_0x5dcee7=_0x5eb3f9=0x0)||_0x3735ae['pop']())&&(!(_0xbc3618?_0x483444['nodeName']['toLowerCase']()===_0x12fd00:0x1===_0x483444['nodeType'])||!++_0x5dcee7||!(_0x2dfaff&&(_0x10cbaf=_0x483444[_0x772691]||(_0x483444[_0x772691]={

}),_0x1f3cbf=_0x10cbaf[_0x483444['uniqueID']]||(_0x10cbaf[_0x483444['uniqueID']]={

}),_0x1f3cbf[_0x51f69c]=[_0x2180ab,_0x5dcee7]),_0x483444===_0x558e9e));
);

}
}return _0x5dcee7-=_0x3405eb,_0x5dcee7===_0x3d0ee7||0x0===_0x5dcee7%_0x3d0ee7&&0x0<=_0x5dcee7/_0x3d0ee7;

}
};

},'PSEUDO':function(_0xd9d34d,_0x35187c){
var _0x44fcd2,_0x1ae631=_0x46b2c8['pseudos'][_0xd9d34d]||_0x46b2c8['setFilters'][_0xd9d34d['toLowerCase']()]||_0x32fea6['error']('unsupported\x20pseudo:\x20'+_0xd9d34d);
return _0x1ae631[_0x772691]?_0x1ae631(_0x35187c):0x1<_0x1ae631['length']?(_0x44fcd2=[_0xd9d34d,_0xd9d34d,'',_0x35187c],_0x46b2c8['setFilters']['hasOwnProperty'](_0xd9d34d['toLowerCase']())?_0x30e710(function(_0x400706,_0x5ba3b5){
for(var _0x567e96,_0x2c55d0=_0x1ae631(_0x400706,_0x35187c),_0x366fd2=_0x2c55d0['length'];
_0x366fd2--;
)_0x567e96=_0x63ff6e(_0x400706,_0x2c55d0[_0x366fd2]),_0x400706[_0x567e96]=!(_0x5ba3b5[_0x567e96]=_0x2c55d0[_0x366fd2]);

}):function(_0x19f8a8){
return _0x1ae631(_0x19f8a8,0x0,_0x44fcd2);

}):_0x1ae631;

}
},'pseudos':{
'not':_0x30e710(function(_0x105997){
var _0xa92b49=[],_0x5981d2=[],_0xe2eb9d=_0x4e0b06(_0x105997['replace'](_0x289786,'$1'));
return _0xe2eb9d[_0x772691]?_0x30e710(function(_0x1a2daa,_0x598b21,_0x9730de,_0x4291d5){
var _0x190e5a;
_0x9730de=_0xe2eb9d(_0x1a2daa,null,_0x4291d5,[]);
for(_0x4291d5=_0x1a2daa['length'];
_0x4291d5--;
)(_0x190e5a=_0x9730de[_0x4291d5])&&(_0x1a2daa[_0x4291d5]=!(_0x598b21[_0x4291d5]=_0x190e5a));

}):function(_0x26eb6e,_0xed84c3,_0x28c808){
return _0xa92b49[0x0]=_0x26eb6e,_0xe2eb9d(_0xa92b49,null,_0x28c808,_0x5981d2),_0xa92b49[0x0]=null,!_0x5981d2['pop']();

};

}),'has':_0x30e710(function(_0x17fc42){
return function(_0x322240){
return 0x0<_0x32fea6(_0x17fc42,_0x322240)['length'];

};

}),'contains':_0x30e710(function(_0x3a7256){
return _0x3a7256=_0x3a7256['replace'](_0x2b932d,_0x335baf),function(_0x428a1d){
return-0x1<(_0x428a1d['textContent']||_0x428a1d['innerText']||_0x3e9e16(_0x428a1d))['indexOf'](_0x3a7256);

};

}),'lang':_0x30e710(function(_0x5d95f3){
return _0x503c76['test'](_0x5d95f3||'')||_0x32fea6['error']('unsupported\x20lang:\x20'+_0x5d95f3),_0x5d95f3=_0x5d95f3['replace'](_0x2b932d,_0x335baf)['toLowerCase'](),function(_0x4b6026){
var _0x46bbed;
do if(_0x46bbed=_0x2fe84e?_0x4b6026['lang']:_0x4b6026['getAttribute']('xml:lang')||_0x4b6026['getAttribute']('lang'))return _0x46bbed=_0x46bbed['toLowerCase'](),_0x46bbed===_0x5d95f3||0x0===_0x46bbed['indexOf'](_0x5d95f3+'-');
while((_0x4b6026=_0x4b6026['parentNode'])&&0x1===_0x4b6026['nodeType']);
return!0x1;

};

}),'target':function(_0x4a74ab){
var _0x26c6e0=_0x501671['location']&&_0x501671['location']['hash'];
return _0x26c6e0&&_0x26c6e0['slice'](0x1)===_0x4a74ab['id'];

},'root':function(_0x2ebfb8){
return _0x2ebfb8===_0x59c844;

},'focus':function(_0x1668a2){
return _0x1668a2===_0x56562a['activeElement']&&(!_0x56562a['hasFocus']||_0x56562a['hasFocus']())&&!(!_0x1668a2['type']&&!_0x1668a2['href']&&!~_0x1668a2['tabIndex']);

},'enabled':_0x2226b3(!0x1),'disabled':_0x2226b3(!0x0),'checked':function(_0xef766c){
var _0xb1853b=_0xef766c['nodeName']['toLowerCase']();
return'input'===_0xb1853b&&!!_0xef766c['checked']||'option'===_0xb1853b&&!!_0xef766c['selected'];

},'selected':function(_0x260c35){
return _0x260c35['parentNode']&&_0x260c35['parentNode']['selectedIndex'],!0x0===_0x260c35['selected'];

},'empty':function(_0x17b4ae){
for(_0x17b4ae=_0x17b4ae['firstChild'];
_0x17b4ae;
_0x17b4ae=_0x17b4ae['nextSibling'])if(0x6>_0x17b4ae['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x56a713){
return!_0x46b2c8['pseudos']['empty'](_0x56a713);

},'header':function(_0x3cfb59){
return _0x690a0a['test'](_0x3cfb59['nodeName']);

},'input':function(_0x59ac36){
return _0x4322bb['test'](_0x59ac36['nodeName']);

},'button':function(_0x2e0738){
var _0x46c419=_0x2e0738['nodeName']['toLowerCase']();
return'input'===_0x46c419&&'button'===_0x2e0738['type']||'button'===_0x46c419;

},'text':function(_0xb7b608){
var _0x22e86d;
return'input'===_0xb7b608['nodeName']['toLowerCase']()&&'text'===_0xb7b608['type']&&(null==(_0x22e86d=_0xb7b608['getAttribute']('type'))||'text'===_0x22e86d['toLowerCase']());

},'first':_0x3d30b9(function(){
return[0x0];

}),'last':_0x3d30b9(function(_0x54d36e,_0x414780){
return[_0x414780-0x1];

}),'eq':_0x3d30b9(function(_0x55131f,_0x26d731,_0x51e9d3){
return[0x0>_0x51e9d3?_0x51e9d3+_0x26d731:_0x51e9d3];

}),'even':_0x3d30b9(function(_0x5ae75d,_0x2583f4){
for(var _0x58d829=0x0;
_0x58d829<_0x2583f4;
_0x58d829+=0x2)_0x5ae75d['push'](_0x58d829);
return _0x5ae75d;

}),'odd':_0x3d30b9(function(_0x2bb3e6,_0x3cc969){
for(var _0xb6df63=0x1;
_0xb6df63<_0x3cc969;
_0xb6df63+=0x2)_0x2bb3e6['push'](_0xb6df63);
return _0x2bb3e6;

}),'lt':_0x3d30b9(function(_0x30fc1c,_0x54ff9e,_0x6e0b1){
for(_0x54ff9e=0x0>_0x6e0b1?_0x6e0b1+_0x54ff9e:_0x6e0b1;
0x0<=--_0x54ff9e;
)_0x30fc1c['push'](_0x54ff9e);
return _0x30fc1c;

}),'gt':_0x3d30b9(function(_0x2a5c3b,_0x428204,_0x51815d){
for(_0x51815d=0x0>_0x51815d?_0x51815d+_0x428204:_0x51815d;
++_0x51815d<_0x428204;
)_0x2a5c3b['push'](_0x51815d);
return _0x2a5c3b;

})
}
},_0x46b2c8['pseudos']['nth']=_0x46b2c8['pseudos']['eq'];
for(_0x38dfbe in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x46b2c8['pseudos'][_0x38dfbe]=_0x179af0(_0x38dfbe);
for(_0x38dfbe in{
'submit':!0x0,'reset':!0x0
})_0x46b2c8['pseudos'][_0x38dfbe]=_0x5e1dbd(_0x38dfbe);
_0x156c24['prototype']=_0x46b2c8['filters']=_0x46b2c8['pseudos'],_0x46b2c8['setFilters']=new _0x156c24(),_0x548042=_0x32fea6['tokenize']=function(_0x261d26,_0xb109e2){
var _0x161704,_0x4fa1c3,_0x538355,_0x347a16,_0x2ede4f,_0x15545f,_0x7cd5e2;
if(_0x2ede4f=_0x5f175c[_0x261d26+'\x20'])return _0xb109e2?0x0:_0x2ede4f['slice'](0x0);
_0x2ede4f=_0x261d26,_0x15545f=[];
for(_0x7cd5e2=_0x46b2c8['preFilter'];
_0x2ede4f;
){
_0x161704&&!(_0x4fa1c3=_0x248346['exec'](_0x2ede4f))||(_0x4fa1c3&&(_0x2ede4f=_0x2ede4f['slice'](_0x4fa1c3[0x0]['length'])||_0x2ede4f),_0x15545f['push'](_0x538355=[])),_0x161704=!0x1,(_0x4fa1c3=_0x3b5140['exec'](_0x2ede4f))&&(_0x161704=_0x4fa1c3['shift'](),_0x538355['push']({
'value':_0x161704,'type':_0x4fa1c3[0x0]['replace'](_0x289786,'\x20')
}),_0x2ede4f=_0x2ede4f['slice'](_0x161704['length']));
for(_0x347a16 in _0x46b2c8['filter'])!(_0x4fa1c3=_0x48ca34[_0x347a16]['exec'](_0x2ede4f))||_0x7cd5e2[_0x347a16]&&!(_0x4fa1c3=_0x7cd5e2[_0x347a16](_0x4fa1c3))||(_0x161704=_0x4fa1c3['shift'](),_0x538355['push']({
'value':_0x161704,'type':_0x347a16,'matches':_0x4fa1c3
}),_0x2ede4f=_0x2ede4f['slice'](_0x161704['length']));
if(!_0x161704)break;

}return _0xb109e2?_0x2ede4f['length']:_0x2ede4f?_0x32fea6['error'](_0x261d26):_0x5f175c(_0x261d26,_0x15545f)['slice'](0x0);

},_0x11c65f=(_0x4e0b06=_0x32fea6['compile']=function(_0x53bd4b,_0x111566){
var _0x45055b,_0x1833eb=[],_0x373b7c=[],_0x3d295f=_0xb116ab[_0x53bd4b+'\x20'];
if(!_0x3d295f){
_0x111566||(_0x111566=_0x548042(_0x53bd4b));
for(_0x45055b=_0x111566['length'];
_0x45055b--;
)_0x3d295f=_0x2ae2da(_0x111566[_0x45055b]),_0x3d295f[_0x772691]?_0x1833eb['push'](_0x3d295f):_0x373b7c['push'](_0x3d295f);
_0x45055b=_0xb116ab;
var _0x5ee9bf=0x0<_0x1833eb['length'],_0x143252=0x0<_0x373b7c['length'],_0x3d295f=function(_0x1fc3c3,_0x510cbb,_0x440e2d,_0x274c9d,_0x520de4){
var _0xb23c64,_0x250714,_0x2a1477,_0x1d3296=0x0,_0xf20f39='0',_0x4089ce=_0x1fc3c3&&[],_0x4b67aa=[],_0x305e62=_0x3f03fa,_0x35e957=_0x1fc3c3||_0x143252&&_0x46b2c8['find']['TAG']('*',_0x520de4),_0x14b9b8=_0x2180ab+=null==_0x305e62?0x1:Math['random']()||0.1,_0x23dfab=_0x35e957['length'];
for(_0x520de4&&(_0x3f03fa=_0x510cbb===_0x56562a||_0x510cbb||_0x520de4);
_0xf20f39!==_0x23dfab&&null!=(_0xb23c64=_0x35e957[_0xf20f39]);
_0xf20f39++){
if(_0x143252&&_0xb23c64){
_0x250714=0x0;
for(_0x510cbb||_0xb23c64['ownerDocument']===_0x56562a||(_0x29c2c9(_0xb23c64),_0x440e2d=!_0x2fe84e);
_0x2a1477=_0x373b7c[_0x250714++];
)if(_0x2a1477(_0xb23c64,_0x510cbb||_0x56562a,_0x440e2d)){
_0x274c9d['push'](_0xb23c64);
break;

}_0x520de4&&(_0x2180ab=_0x14b9b8);

}_0x5ee9bf&&((_0xb23c64=!_0x2a1477&&_0xb23c64)&&_0x1d3296--,_0x1fc3c3&&_0x4089ce['push'](_0xb23c64));

}if(_0x1d3296+=_0xf20f39,_0x5ee9bf&&_0xf20f39!==_0x1d3296){
for(_0x250714=0x0;
_0x2a1477=_0x1833eb[_0x250714++];
)_0x2a1477(_0x4089ce,_0x4b67aa,_0x510cbb,_0x440e2d);
if(_0x1fc3c3){
if(0x0<_0x1d3296){
for(;
_0xf20f39--;
)_0x4089ce[_0xf20f39]||_0x4b67aa[_0xf20f39]||(_0x4b67aa[_0xf20f39]=_0x5f503b['call'](_0x274c9d));

}_0x4b67aa=_0x29e1f2(_0x4b67aa);

}_0x40c6ac['apply'](_0x274c9d,_0x4b67aa),_0x520de4&&!_0x1fc3c3&&0x0<_0x4b67aa['length']&&0x1<_0x1d3296+_0x1833eb['length']&&_0x32fea6['uniqueSort'](_0x274c9d);

}return _0x520de4&&(_0x2180ab=_0x14b9b8,_0x3f03fa=_0x305e62),_0x4089ce;

},_0x3d295f=_0x5ee9bf?_0x30e710(_0x3d295f):_0x3d295f,_0x3d295f=_0x45055b(_0x53bd4b,_0x3d295f);
_0x3d295f['selector']=_0x53bd4b;

}return _0x3d295f;

},_0x37fa45=_0x32fea6['select']=function(_0x6b8b05,_0x4ded0,_0x314c82,_0x456b2d){
var _0x2e5704,_0xbd7972,_0x3a8166,_0x387f7f,_0x1cfed0,_0x1394fc='function'==typeof _0x6b8b05&&_0x6b8b05,_0x19f19a=!_0x456b2d&&_0x548042(_0x6b8b05=_0x1394fc['selector']||_0x6b8b05);
if(_0x314c82=_0x314c82||[],0x1===_0x19f19a['length']){
if(_0xbd7972=_0x19f19a[0x0]=_0x19f19a[0x0]['slice'](0x0),0x2<_0xbd7972['length']&&'ID'===(_0x3a8166=_0xbd7972[0x0])['type']&&0x9===_0x4ded0['nodeType']&&_0x2fe84e&&_0x46b2c8['relative'][_0xbd7972[0x1]['type']]){
if(_0x4ded0=(_0x46b2c8['find']['ID'](_0x3a8166['matches'][0x0]['replace'](_0x2b932d,_0x335baf),_0x4ded0)||[])[0x0],!_0x4ded0)return _0x314c82;
_0x1394fc&&(_0x4ded0=_0x4ded0['parentNode']),_0x6b8b05=_0x6b8b05['slice'](_0xbd7972['shift']()['value']['length']);

}for(_0x2e5704=_0x48ca34['needsContext']['test'](_0x6b8b05)?0x0:_0xbd7972['length'];
_0x2e5704--&&!(_0x3a8166=_0xbd7972[_0x2e5704],_0x46b2c8['relative'][_0x387f7f=_0x3a8166['type']]);
)if((_0x1cfed0=_0x46b2c8['find'][_0x387f7f])&&(_0x456b2d=_0x1cfed0(_0x3a8166['matches'][0x0]['replace'](_0x2b932d,_0x335baf),_0x3953ac['test'](_0xbd7972[0x0]['type'])&&_0x2051e5(_0x4ded0['parentNode'])||_0x4ded0))){
if(_0xbd7972['splice'](_0x2e5704,0x1),_0x6b8b05=_0x456b2d['length']&&_0x2a5671(_0xbd7972),!_0x6b8b05)return _0x40c6ac['apply'](_0x314c82,_0x456b2d),_0x314c82;
break;

}
}return(_0x1394fc||_0x4e0b06(_0x6b8b05,_0x19f19a))(_0x456b2d,_0x4ded0,!_0x2fe84e,_0x314c82,!_0x4ded0||_0x3953ac['test'](_0x6b8b05)&&_0x2051e5(_0x4ded0['parentNode'])||_0x4ded0),_0x314c82;

},_0x4e22e3['sortStable']=_0x772691['split']('')['sort'](_0x22f7c0)['join']('')===_0x772691,_0x4e22e3['detectDuplicates']=!!_0x487d3e,_0x29c2c9(),_0x4e22e3['sortDetached']=_0x1ea78a(function(_0xc72f08){
return 0x1&_0xc72f08['compareDocumentPosition'](_0x56562a['createElement']('fieldset'));

}),_0x1ea78a(function(_0xb58864){
return _0xb58864['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0xb58864['firstChild']['getAttribute']('href');

})||_0x1b1fed('type|href|height|width',function(_0x48da9b,_0x3a663f,_0x431d23){
if(!_0x431d23)return _0x48da9b['getAttribute'](_0x3a663f,'type'===_0x3a663f['toLowerCase']()?0x1:0x2);

}),_0x4e22e3['attributes']&&_0x1ea78a(function(_0x5092e1){
return _0x5092e1['innerHTML']='<input/>',_0x5092e1['firstChild']['setAttribute']('value',''),''===_0x5092e1['firstChild']['getAttribute']('value');

})||_0x1b1fed('value',function(_0x43162d,_0x4c17df,_0x558db4){
if(!_0x558db4&&'input'===_0x43162d['nodeName']['toLowerCase']())return _0x43162d['defaultValue'];

}),_0x1ea78a(function(_0x4ffc1c){
return null==_0x4ffc1c['getAttribute']('disabled');

})||_0x1b1fed('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x4ecee2,_0x24e2d6,_0xdf065c){
var _0x1d3de0;
if(!_0xdf065c)return!0x0===_0x4ecee2[_0x24e2d6]?_0x24e2d6['toLowerCase']():(_0x1d3de0=_0x4ecee2['getAttributeNode'](_0x24e2d6))&&_0x1d3de0['specified']?_0x1d3de0['value']:null;

}),_0x32fea6),_0x24fe96['find']=_0x11c65f,_0x24fe96['expr']=_0x11c65f['selectors'],_0x24fe96['expr'][':']=_0x24fe96['expr']['pseudos'],_0x24fe96['uniqueSort']=_0x24fe96['unique']=_0x11c65f['uniqueSort'],_0x24fe96['text']=_0x11c65f['getText'],_0x24fe96['isXMLDoc']=_0x11c65f['isXML'],_0x24fe96['contains']=_0x11c65f['contains'],_0x24fe96['escapeSelector']=_0x11c65f['escape'];
var _0x47c77c=function(_0x7c3201,_0x45e872,_0x5ca778){
for(var _0x96c749=[],_0x255bf2=void 0x0!==_0x5ca778;
(_0x7c3201=_0x7c3201[_0x45e872])&&0x9!==_0x7c3201['nodeType'];
)if(0x1===_0x7c3201['nodeType']){
if(_0x255bf2&&_0x24fe96(_0x7c3201)['is'](_0x5ca778))break;
_0x96c749['push'](_0x7c3201);

}return _0x96c749;

},_0x2a985e=function(_0x183e4f,_0x8a0911){
for(var _0x39a59d=[];
_0x183e4f;
_0x183e4f=_0x183e4f['nextSibling'])0x1===_0x183e4f['nodeType']&&_0x183e4f!==_0x8a0911&&_0x39a59d['push'](_0x183e4f);
return _0x39a59d;

},_0x1ab85e=_0x24fe96['expr']['match']['needsContext'],_0x2bbe1a=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x534642=/^.[^:#\[\.,]*$/;
_0x24fe96['filter']=function(_0x38a8e0,_0x51daa8,_0x560d01){
var _0x5e6a7f=_0x51daa8[0x0];
return _0x560d01&&(_0x38a8e0=':not('+_0x38a8e0+')'),0x1===_0x51daa8['length']&&0x1===_0x5e6a7f['nodeType']?_0x24fe96['find']['matchesSelector'](_0x5e6a7f,_0x38a8e0)?[_0x5e6a7f]:[]:_0x24fe96['find']['matches'](_0x38a8e0,_0x24fe96['grep'](_0x51daa8,function(_0x13d2b9){
return 0x1===_0x13d2b9['nodeType'];

}));

},_0x24fe96['fn']['extend']({
'find':function(_0x455a02){
var _0x2d137d,_0x1ae124,_0x104ad4=this['length'],_0x56c2d5=this;
if('string'!=typeof _0x455a02)return this['pushStack'](_0x24fe96(_0x455a02)['filter'](function(){
for(_0x2d137d=0x0;
_0x2d137d<_0x104ad4;
_0x2d137d++)if(_0x24fe96['contains'](_0x56c2d5[_0x2d137d],this))return!0x0;

}));
_0x1ae124=this['pushStack']([]);
for(_0x2d137d=0x0;
_0x2d137d<_0x104ad4;
_0x2d137d++)_0x24fe96['find'](_0x455a02,_0x56c2d5[_0x2d137d],_0x1ae124);
return 0x1<_0x104ad4?_0x24fe96['uniqueSort'](_0x1ae124):_0x1ae124;

},'filter':function(_0x31d6d5){
return this['pushStack'](_0x561722(this,_0x31d6d5||[],!0x1));

},'not':function(_0x391005){
return this['pushStack'](_0x561722(this,_0x391005||[],!0x0));

},'is':function(_0x4413fc){
return!!_0x561722(this,'string'==typeof _0x4413fc&&_0x1ab85e['test'](_0x4413fc)?_0x24fe96(_0x4413fc):_0x4413fc||[],!0x1)['length'];

}
});
var _0x5732a6,_0x11a8fd=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x24fe96['fn']['init']=function(_0x4c068f,_0x1eafc3,_0x1de4bd){
var _0x19ea63,_0x58d11d;
if(!_0x4c068f)return this;
if(_0x1de4bd=_0x1de4bd||_0x5732a6,'string'==typeof _0x4c068f){
if(_0x19ea63='<'===_0x4c068f[0x0]&&'>'===_0x4c068f[_0x4c068f['length']-0x1]&&0x3<=_0x4c068f['length']?[null,_0x4c068f,null]:_0x11a8fd['exec'](_0x4c068f),!_0x19ea63||!_0x19ea63[0x1]&&_0x1eafc3)return!_0x1eafc3||_0x1eafc3['jquery']?(_0x1eafc3||_0x1de4bd)['find'](_0x4c068f):this['constructor'](_0x1eafc3)['find'](_0x4c068f);
if(_0x19ea63[0x1]){
if(_0x1eafc3=_0x1eafc3 instanceof _0x24fe96?_0x1eafc3[0x0]:_0x1eafc3,_0x24fe96['merge'](this,_0x24fe96['parseHTML'](_0x19ea63[0x1],_0x1eafc3&&_0x1eafc3['nodeType']?_0x1eafc3['ownerDocument']||_0x1eafc3:_0x2581eb,!0x0)),_0x2bbe1a['test'](_0x19ea63[0x1])&&_0x24fe96['isPlainObject'](_0x1eafc3)){
for(_0x19ea63 in _0x1eafc3)_0x24fe96['isFunction'](this[_0x19ea63])?this[_0x19ea63](_0x1eafc3[_0x19ea63]):this['attr'](_0x19ea63,_0x1eafc3[_0x19ea63]);

}return this;

}return _0x58d11d=_0x2581eb['getElementById'](_0x19ea63[0x2]),_0x58d11d&&(this[0x0]=_0x58d11d,this['length']=0x1),this;

}return _0x4c068f['nodeType']?(this[0x0]=_0x4c068f,this['length']=0x1,this):_0x24fe96['isFunction'](_0x4c068f)?void 0x0!==_0x1de4bd['ready']?_0x1de4bd['ready'](_0x4c068f):_0x4c068f(_0x24fe96):_0x24fe96['makeArray'](_0x4c068f,this);

})['prototype']=_0x24fe96['fn'],_0x5732a6=_0x24fe96(_0x2581eb);
var _0x172b92=/^(?:parents|prev(?:Until|All))/,_0x2e6442={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x24fe96['fn']['extend']({
'has':function(_0x409b7b){
var _0x4c8d9f=_0x24fe96(_0x409b7b,this),_0x2ef2f7=_0x4c8d9f['length'];
return this['filter'](function(){
for(var _0x18d92f=0x0;
_0x18d92f<_0x2ef2f7;
_0x18d92f++)if(_0x24fe96['contains'](this,_0x4c8d9f[_0x18d92f]))return!0x0;

});

},'closest':function(_0xb09061,_0x3beda4){
var _0x55eb67,_0x51974d=0x0,_0x1ec7f9=this['length'],_0x4352a8=[],_0x257ed9='string'!=typeof _0xb09061&&_0x24fe96(_0xb09061);
if(!_0x1ab85e['test'](_0xb09061)){
for(;
_0x51974d<_0x1ec7f9;
_0x51974d++)for(_0x55eb67=this[_0x51974d];
_0x55eb67&&_0x55eb67!==_0x3beda4;
_0x55eb67=_0x55eb67['parentNode'])if(0xb>_0x55eb67['nodeType']&&(_0x257ed9?-0x1<_0x257ed9['index'](_0x55eb67):0x1===_0x55eb67['nodeType']&&_0x24fe96['find']['matchesSelector'](_0x55eb67,_0xb09061))){
_0x4352a8['push'](_0x55eb67);
break;

}
}return this['pushStack'](0x1<_0x4352a8['length']?_0x24fe96['uniqueSort'](_0x4352a8):_0x4352a8);

},'index':function(_0x59823e){
return _0x59823e?'string'==typeof _0x59823e?_0x1c0d19['call'](_0x24fe96(_0x59823e),this[0x0]):_0x1c0d19['call'](this,_0x59823e['jquery']?_0x59823e[0x0]:_0x59823e):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x275d1d,_0x380aab){
return this['pushStack'](_0x24fe96['uniqueSort'](_0x24fe96['merge'](this['get'](),_0x24fe96(_0x275d1d,_0x380aab))));

},'addBack':function(_0xc79243){
return this['add'](null==_0xc79243?this['prevObject']:this['prevObject']['filter'](_0xc79243));

}
}),_0x24fe96['each']({
'parent':function(_0x15ae6d){
return(_0x15ae6d=_0x15ae6d['parentNode'])&&0xb!==_0x15ae6d['nodeType']?_0x15ae6d:null;

},'parents':function(_0xd33a90){
return _0x47c77c(_0xd33a90,'parentNode');

},'parentsUntil':function(_0x23cc1c,_0x7d4987,_0x30eef9){
return _0x47c77c(_0x23cc1c,'parentNode',_0x30eef9);

},'next':function(_0x4cf1eb){
return _0x5141f7(_0x4cf1eb,'nextSibling');

},'prev':function(_0x595e66){
return _0x5141f7(_0x595e66,'previousSibling');

},'nextAll':function(_0x17cd40){
return _0x47c77c(_0x17cd40,'nextSibling');

},'prevAll':function(_0x2464f1){
return _0x47c77c(_0x2464f1,'previousSibling');

},'nextUntil':function(_0x1b5551,_0x6b753e,_0x50553b){
return _0x47c77c(_0x1b5551,'nextSibling',_0x50553b);

},'prevUntil':function(_0x2096d2,_0x54a1bd,_0x3edcc0){
return _0x47c77c(_0x2096d2,'previousSibling',_0x3edcc0);

},'siblings':function(_0x1f21d9){
return _0x2a985e((_0x1f21d9['parentNode']||{

})['firstChild'],_0x1f21d9);

},'children':function(_0x5bd9b8){
return _0x2a985e(_0x5bd9b8['firstChild']);

},'contents':function(_0x543b9b){
return _0x5d58e5(_0x543b9b,'iframe')?_0x543b9b['contentDocument']:(_0x5d58e5(_0x543b9b,'template')&&(_0x543b9b=_0x543b9b['content']||_0x543b9b),_0x24fe96['merge']([],_0x543b9b['childNodes']));

}
},function(_0x2b847e,_0x54e54a){
_0x24fe96['fn'][_0x2b847e]=function(_0x34768b,_0x3450b6){
var _0x54fb99=_0x24fe96['map'](this,_0x54e54a,_0x34768b);
return'Until'!==_0x2b847e['slice'](-0x5)&&(_0x3450b6=_0x34768b),_0x3450b6&&'string'==typeof _0x3450b6&&(_0x54fb99=_0x24fe96['filter'](_0x3450b6,_0x54fb99)),0x1<this['length']&&(_0x2e6442[_0x2b847e]||_0x24fe96['uniqueSort'](_0x54fb99),_0x172b92['test'](_0x2b847e)&&_0x54fb99['reverse']()),this['pushStack'](_0x54fb99);

};

});
var _0x1e658b=/[^\x20\t\r\n\f]+/g;
_0x24fe96['Callbacks']=function(_0x4fbd4b){
var _0x3a640f;
if('string'==typeof _0x4fbd4b){
var _0x10ab9a={

};
_0x3a640f=(_0x24fe96['each'](_0x4fbd4b['match'](_0x1e658b)||[],function(_0x1f8b82,_0x1ab52a){
_0x10ab9a[_0x1ab52a]=!0x0;

}),_0x10ab9a);

}else _0x3a640f=_0x24fe96['extend']({

},_0x4fbd4b);
_0x4fbd4b=_0x3a640f;
var _0x1d78e7,_0x1f2675,_0x548d0b,_0x2bea79,_0x4e2c4e=[],_0x4535ec=[],_0x51fa24=-0x1,_0x10753f=function(){
_0x2bea79=_0x2bea79||_0x4fbd4b['once'];
for(_0x548d0b=_0x1d78e7=!0x0;
_0x4535ec['length'];
_0x51fa24=-0x1)for(_0x1f2675=_0x4535ec['shift']();
++_0x51fa24<_0x4e2c4e['length'];
)!0x1===_0x4e2c4e[_0x51fa24]['apply'](_0x1f2675[0x0],_0x1f2675[0x1])&&_0x4fbd4b['stopOnFalse']&&(_0x51fa24=_0x4e2c4e['length'],_0x1f2675=!0x1);
_0x4fbd4b['memory']||(_0x1f2675=!0x1),_0x1d78e7=!0x1,_0x2bea79&&(_0x4e2c4e=_0x1f2675?[]:'');

},_0x43d655={
'add':function(){
return _0x4e2c4e&&(_0x1f2675&&!_0x1d78e7&&(_0x51fa24=_0x4e2c4e['length']-0x1,_0x4535ec['push'](_0x1f2675)),function _0xee8df0(_0x397960){
_0x24fe96['each'](_0x397960,function(_0x5755f7,_0x425be0){
_0x24fe96['isFunction'](_0x425be0)?_0x4fbd4b['unique']&&_0x43d655['has'](_0x425be0)||_0x4e2c4e['push'](_0x425be0):_0x425be0&&_0x425be0['length']&&'string'!==_0x24fe96['type'](_0x425be0)&&_0xee8df0(_0x425be0);

});

}(arguments),_0x1f2675&&!_0x1d78e7&&_0x10753f()),this;

},'remove':function(){
return _0x24fe96['each'](arguments,function(_0x43df88,_0x690d51){
for(var _0x4b5254;
-0x1<(_0x4b5254=_0x24fe96['inArray'](_0x690d51,_0x4e2c4e,_0x4b5254));
)_0x4e2c4e['splice'](_0x4b5254,0x1),_0x4b5254<=_0x51fa24&&_0x51fa24--;

}),this;

},'has':function(_0x30e51b){
return _0x30e51b?-0x1<_0x24fe96['inArray'](_0x30e51b,_0x4e2c4e):0x0<_0x4e2c4e['length'];

},'empty':function(){
return _0x4e2c4e&&(_0x4e2c4e=[]),this;

},'disable':function(){
return _0x2bea79=_0x4535ec=[],_0x4e2c4e=_0x1f2675='',this;

},'disabled':function(){
return!_0x4e2c4e;

},'lock':function(){
return _0x2bea79=_0x4535ec=[],_0x1f2675||_0x1d78e7||(_0x4e2c4e=_0x1f2675=''),this;

},'locked':function(){
return!!_0x2bea79;

},'fireWith':function(_0x5db752,_0x4e11b1){
return _0x2bea79||(_0x4e11b1=_0x4e11b1||[],_0x4e11b1=[_0x5db752,_0x4e11b1['slice']?_0x4e11b1['slice']():_0x4e11b1],_0x4535ec['push'](_0x4e11b1),_0x1d78e7||_0x10753f()),this;

},'fire':function(){
return _0x43d655['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x548d0b;

}
};
return _0x43d655;

},_0x24fe96['extend']({
'Deferred':function(_0x3693df){
var _0x1d7749=[['notify','progress',_0x24fe96['Callbacks']('memory'),_0x24fe96['Callbacks']('memory'),0x2],['resolve','done',_0x24fe96['Callbacks']('once\x20memory'),_0x24fe96['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x24fe96['Callbacks']('once\x20memory'),_0x24fe96['Callbacks']('once\x20memory'),0x1,'rejected']],_0x22412b='pending',_0x104361={
'state':function(){
return _0x22412b;

},'always':function(){
return _0x5716fc['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x5f16ed){
return _0x104361['then'](null,_0x5f16ed);

},'pipe':function(){
var _0xf6029d=arguments;
return _0x24fe96['Deferred'](function(_0xa8f1d8){
_0x24fe96['each'](_0x1d7749,function(_0x2c9d0f,_0x4f2b59){
var _0x2946ac=_0x24fe96['isFunction'](_0xf6029d[_0x4f2b59[0x4]])&&_0xf6029d[_0x4f2b59[0x4]];
_0x5716fc[_0x4f2b59[0x1]](function(){
var _0x2bd87d=_0x2946ac&&_0x2946ac['apply'](this,arguments);
_0x2bd87d&&_0x24fe96['isFunction'](_0x2bd87d['promise'])?_0x2bd87d['promise']()['progress'](_0xa8f1d8['notify'])['done'](_0xa8f1d8['resolve'])['fail'](_0xa8f1d8['reject']):_0xa8f1d8[_0x4f2b59[0x0]+'With'](this,_0x2946ac?[_0x2bd87d]:arguments);

});

}),_0xf6029d=null;

})['promise']();

},'then':function(_0x1ecbbd,_0x225767,_0x5a2978){
function _0x4c2f6a(_0x196ebc,_0x4639cd,_0x434e3d,_0x2d094b){
return function(){
var _0x466b84=this,_0x54556a=arguments,_0x1b6a41=function(){
var _0x3b518d,_0x160ea6;
if(!(_0x196ebc<_0x20d6a2)){
if(_0x3b518d=_0x434e3d['apply'](_0x466b84,_0x54556a),_0x3b518d===_0x4639cd['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x160ea6=_0x3b518d&&('object'==typeof _0x3b518d||'function'==typeof _0x3b518d)&&_0x3b518d['then'],_0x24fe96['isFunction'](_0x160ea6)?_0x2d094b?_0x160ea6['call'](_0x3b518d,_0x4c2f6a(_0x20d6a2,_0x4639cd,_0x3b0580,_0x2d094b),_0x4c2f6a(_0x20d6a2,_0x4639cd,_0x14fa13,_0x2d094b)):(_0x20d6a2++,_0x160ea6['call'](_0x3b518d,_0x4c2f6a(_0x20d6a2,_0x4639cd,_0x3b0580,_0x2d094b),_0x4c2f6a(_0x20d6a2,_0x4639cd,_0x14fa13,_0x2d094b),_0x4c2f6a(_0x20d6a2,_0x4639cd,_0x3b0580,_0x4639cd['notifyWith']))):(_0x434e3d!==_0x3b0580&&(_0x466b84=void 0x0,_0x54556a=[_0x3b518d]),(_0x2d094b||_0x4639cd['resolveWith'])(_0x466b84,_0x54556a));

}
},_0x12740a=_0x2d094b?_0x1b6a41:function(){
try{
_0x1b6a41();

}catch(_0x574fce){
_0x24fe96['Deferred']['exceptionHook']&&_0x24fe96['Deferred']['exceptionHook'](_0x574fce,_0x12740a['stackTrace']),_0x196ebc+0x1>=_0x20d6a2&&(_0x434e3d!==_0x14fa13&&(_0x466b84=void 0x0,_0x54556a=[_0x574fce]),_0x4639cd['rejectWith'](_0x466b84,_0x54556a));

}
};
_0x196ebc?_0x12740a():(_0x24fe96['Deferred']['getStackHook']&&(_0x12740a['stackTrace']=_0x24fe96['Deferred']['getStackHook']()),_0x9332a1['setTimeout'](_0x12740a));

};

}var _0x20d6a2=0x0;
return _0x24fe96['Deferred'](function(_0x49f7e9){
_0x1d7749[0x0][0x3]['add'](_0x4c2f6a(0x0,_0x49f7e9,_0x24fe96['isFunction'](_0x5a2978)?_0x5a2978:_0x3b0580,_0x49f7e9['notifyWith'])),_0x1d7749[0x1][0x3]['add'](_0x4c2f6a(0x0,_0x49f7e9,_0x24fe96['isFunction'](_0x1ecbbd)?_0x1ecbbd:_0x3b0580)),_0x1d7749[0x2][0x3]['add'](_0x4c2f6a(0x0,_0x49f7e9,_0x24fe96['isFunction'](_0x225767)?_0x225767:_0x14fa13));

})['promise']();

},'promise':function(_0x2021aa){
return null!=_0x2021aa?_0x24fe96['extend'](_0x2021aa,_0x104361):_0x104361;

}
},_0x5716fc={

};
return _0x24fe96['each'](_0x1d7749,function(_0x2e9ac9,_0x5f2776){
var _0x145bd4=_0x5f2776[0x2],_0x50f00c=_0x5f2776[0x5];
_0x104361[_0x5f2776[0x1]]=_0x145bd4['add'],_0x50f00c&&_0x145bd4['add'](function(){
_0x22412b=_0x50f00c;

},_0x1d7749[0x3-_0x2e9ac9][0x2]['disable'],_0x1d7749[0x0][0x2]['lock']),_0x145bd4['add'](_0x5f2776[0x3]['fire']),_0x5716fc[_0x5f2776[0x0]]=function(){
return _0x5716fc[_0x5f2776[0x0]+'With'](this===_0x5716fc?void 0x0:this,arguments),this;

},_0x5716fc[_0x5f2776[0x0]+'With']=_0x145bd4['fireWith'];

}),_0x104361['promise'](_0x5716fc),_0x3693df&&_0x3693df['call'](_0x5716fc,_0x5716fc),_0x5716fc;

},'when':function(_0xecfc31){
var _0x5cdc71=arguments['length'],_0x18ab9e=_0x5cdc71,_0x21334e=Array(_0x18ab9e),_0x2d32ed=_0x45c72d['call'](arguments),_0x1f6d48=_0x24fe96['Deferred'](),_0x2716ee=function(_0x2ad082){
return function(_0x22bb65){
_0x21334e[_0x2ad082]=this,_0x2d32ed[_0x2ad082]=0x1<arguments['length']?_0x45c72d['call'](arguments):_0x22bb65,--_0x5cdc71||_0x1f6d48['resolveWith'](_0x21334e,_0x2d32ed);

};

};
if(0x1>=_0x5cdc71&&(_0x305e58(_0xecfc31,_0x1f6d48['done'](_0x2716ee(_0x18ab9e))['resolve'],_0x1f6d48['reject'],!_0x5cdc71),'pending'===_0x1f6d48['state']()||_0x24fe96['isFunction'](_0x2d32ed[_0x18ab9e]&&_0x2d32ed[_0x18ab9e]['then'])))return _0x1f6d48['then']();
for(;
_0x18ab9e--;
)_0x305e58(_0x2d32ed[_0x18ab9e],_0x2716ee(_0x18ab9e),_0x1f6d48['reject']);
return _0x1f6d48['promise']();

}
});
var _0x5d2d1b=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x24fe96['Deferred']['exceptionHook']=function(_0x5a321a,_0x487cc8){
_0x9332a1['console']&&_0x9332a1['console']['warn']&&_0x5a321a&&_0x5d2d1b['test'](_0x5a321a['name'])&&_0x9332a1['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x5a321a['message'],_0x5a321a['stack'],_0x487cc8);

},_0x24fe96['readyException']=function(_0x1acb79){
_0x9332a1['setTimeout'](function(){
throw _0x1acb79;

});

};
var _0x891ce3=_0x24fe96['Deferred']();
_0x24fe96['fn']['ready']=function(_0x39945){
return _0x891ce3['then'](_0x39945)['catch'](function(_0x5bbfb8){
_0x24fe96['readyException'](_0x5bbfb8);

}),this;

},_0x24fe96['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x457026){
(!0x0===_0x457026?--_0x24fe96['readyWait']:_0x24fe96['isReady'])||(_0x24fe96['isReady']=!0x0,!0x0!==_0x457026&&0x0<--_0x24fe96['readyWait']||_0x891ce3['resolveWith'](_0x2581eb,[_0x24fe96]));

}
}),_0x24fe96['ready']['then']=_0x891ce3['then'],'complete'===_0x2581eb['readyState']||'loading'!==_0x2581eb['readyState']&&!_0x2581eb['documentElement']['doScroll']?_0x9332a1['setTimeout'](_0x24fe96['ready']):(_0x2581eb['addEventListener']('DOMContentLoaded',_0x25629d),_0x9332a1['addEventListener']('load',_0x25629d));
var _0x3838bb=function(_0x28e3b4,_0x234ac9,_0x4fcffb,_0x3da460,_0x4d31a4,_0x316191,_0x3a7f38){
var _0x1eab08=0x0,_0x5d353d=_0x28e3b4['length'],_0x26af6e=null==_0x4fcffb;
if('object'===_0x24fe96['type'](_0x4fcffb)){
for(_0x1eab08 in(_0x4d31a4=!0x0,_0x4fcffb))_0x3838bb(_0x28e3b4,_0x234ac9,_0x1eab08,_0x4fcffb[_0x1eab08],!0x0,_0x316191,_0x3a7f38);

}else{
if(void 0x0!==_0x3da460&&(_0x4d31a4=!0x0,_0x24fe96['isFunction'](_0x3da460)||(_0x3a7f38=!0x0),_0x26af6e&&(_0x3a7f38?(_0x234ac9['call'](_0x28e3b4,_0x3da460),_0x234ac9=null):(_0x26af6e=_0x234ac9,_0x234ac9=function(_0x41cb76,_0x17c640,_0x52022d){
return _0x26af6e['call'](_0x24fe96(_0x41cb76),_0x52022d);

})),_0x234ac9)){
for(;
_0x1eab08<_0x5d353d;
_0x1eab08++)_0x234ac9(_0x28e3b4[_0x1eab08],_0x4fcffb,_0x3a7f38?_0x3da460:_0x3da460['call'](_0x28e3b4[_0x1eab08],_0x1eab08,_0x234ac9(_0x28e3b4[_0x1eab08],_0x4fcffb)));

}
}return _0x4d31a4?_0x28e3b4:_0x26af6e?_0x234ac9['call'](_0x28e3b4):_0x5d353d?_0x234ac9(_0x28e3b4[0x0],_0x4fcffb):_0x316191;

},_0x5c5ec2=function(_0xe2633b){
return 0x1===_0xe2633b['nodeType']||0x9===_0xe2633b['nodeType']||!+_0xe2633b['nodeType'];

};
_0x13d191['uid']=0x1,_0x13d191['prototype']={
'cache':function(_0x262591){
var _0x12e4d2=_0x262591[this['expando']];
return _0x12e4d2||(_0x12e4d2={

},_0x5c5ec2(_0x262591)&&(_0x262591['nodeType']?_0x262591[this['expando']]=_0x12e4d2:Object['defineProperty'](_0x262591,this['expando'],{
'value':_0x12e4d2,'configurable':!0x0
}))),_0x12e4d2;

},'set':function(_0x3e0835,_0x33b5d1,_0x5b0399){
var _0xe0913e;
_0x3e0835=this['cache'](_0x3e0835);
if('string'==typeof _0x33b5d1)_0x3e0835[_0x24fe96['camelCase'](_0x33b5d1)]=_0x5b0399;
else{
for(_0xe0913e in _0x33b5d1)_0x3e0835[_0x24fe96['camelCase'](_0xe0913e)]=_0x33b5d1[_0xe0913e];

}return _0x3e0835;

},'get':function(_0x437aa2,_0x58539b){
return void 0x0===_0x58539b?this['cache'](_0x437aa2):_0x437aa2[this['expando']]&&_0x437aa2[this['expando']][_0x24fe96['camelCase'](_0x58539b)];

},'access':function(_0xd97767,_0x54259c,_0x2fea23){
return void 0x0===_0x54259c||_0x54259c&&'string'==typeof _0x54259c&&void 0x0===_0x2fea23?this['get'](_0xd97767,_0x54259c):(this['set'](_0xd97767,_0x54259c,_0x2fea23),void 0x0!==_0x2fea23?_0x2fea23:_0x54259c);

},'remove':function(_0x12ce9e,_0x3c4ca9){
var _0x327484,_0x31638f=_0x12ce9e[this['expando']];
if(void 0x0!==_0x31638f){
if(void 0x0!==_0x3c4ca9){
Array['isArray'](_0x3c4ca9)?_0x3c4ca9=_0x3c4ca9['map'](_0x24fe96['camelCase']):(_0x3c4ca9=_0x24fe96['camelCase'](_0x3c4ca9),_0x3c4ca9=_0x3c4ca9 in _0x31638f?[_0x3c4ca9]:_0x3c4ca9['match'](_0x1e658b)||[]);
for(_0x327484=_0x3c4ca9['length'];
_0x327484--;
)delete _0x31638f[_0x3c4ca9[_0x327484]];

}(void 0x0===_0x3c4ca9||_0x24fe96['isEmptyObject'](_0x31638f))&&(_0x12ce9e['nodeType']?_0x12ce9e[this['expando']]=void 0x0:delete _0x12ce9e[this['expando']]);

}
},'hasData':function(_0x2411bb){
return _0x2411bb=_0x2411bb[this['expando']],void 0x0!==_0x2411bb&&!_0x24fe96['isEmptyObject'](_0x2411bb);

}
};
var _0x12a557=new _0x13d191(),_0x474bbe=new _0x13d191(),_0x58a907=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x5ac145=/[A-Z]/g;
_0x24fe96['extend']({
'hasData':function(_0x20c048){
return _0x474bbe['hasData'](_0x20c048)||_0x12a557['hasData'](_0x20c048);

},'data':function(_0x2573a8,_0x22c24f,_0x13eeb1){
return _0x474bbe['access'](_0x2573a8,_0x22c24f,_0x13eeb1);

},'removeData':function(_0x354816,_0x5eb06){
_0x474bbe['remove'](_0x354816,_0x5eb06);

},'_data':function(_0x59dce0,_0x54108e,_0x498be2){
return _0x12a557['access'](_0x59dce0,_0x54108e,_0x498be2);

},'_removeData':function(_0x5a01c9,_0xa5d7f7){
_0x12a557['remove'](_0x5a01c9,_0xa5d7f7);

}
}),_0x24fe96['fn']['extend']({
'data':function(_0x4219e2,_0x4f2411){
var _0x3cce37,_0x56c747,_0x4bbc44,_0xadd404=this[0x0],_0x2656e3=_0xadd404&&_0xadd404['attributes'];
if(void 0x0===_0x4219e2){
if(this['length']&&(_0x4bbc44=_0x474bbe['get'](_0xadd404),0x1===_0xadd404['nodeType']&&!_0x12a557['get'](_0xadd404,'hasDataAttrs'))){
for(_0x3cce37=_0x2656e3['length'];
_0x3cce37--;
)_0x2656e3[_0x3cce37]&&(_0x56c747=_0x2656e3[_0x3cce37]['name'],0x0===_0x56c747['indexOf']('data-')&&(_0x56c747=_0x24fe96['camelCase'](_0x56c747['slice'](0x5)),_0x112ac8(_0xadd404,_0x56c747,_0x4bbc44[_0x56c747])));
_0x12a557['set'](_0xadd404,'hasDataAttrs',!0x0);

}return _0x4bbc44;

}return'object'==typeof _0x4219e2?this['each'](function(){
_0x474bbe['set'](this,_0x4219e2);

}):_0x3838bb(this,function(_0x17a517){
var _0x4a71ac;
if(_0xadd404&&void 0x0===_0x17a517){
if((_0x4a71ac=_0x474bbe['get'](_0xadd404,_0x4219e2),void 0x0!==_0x4a71ac)||(_0x4a71ac=_0x112ac8(_0xadd404,_0x4219e2),void 0x0!==_0x4a71ac))return _0x4a71ac;

}else this['each'](function(){
_0x474bbe['set'](this,_0x4219e2,_0x17a517);

});

},null,_0x4f2411,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x5e6f3a){
return this['each'](function(){
_0x474bbe['remove'](this,_0x5e6f3a);

});

}
}),_0x24fe96['extend']({
'queue':function(_0x41e8ea,_0x44e34a,_0x6d3af4){
var _0x133d47;
if(_0x41e8ea)return _0x44e34a=(_0x44e34a||'fx')+'queue',_0x133d47=_0x12a557['get'](_0x41e8ea,_0x44e34a),_0x6d3af4&&(!_0x133d47||Array['isArray'](_0x6d3af4)?_0x133d47=_0x12a557['access'](_0x41e8ea,_0x44e34a,_0x24fe96['makeArray'](_0x6d3af4)):_0x133d47['push'](_0x6d3af4)),_0x133d47||[];

},'dequeue':function(_0x2af7e9,_0x329df9){
_0x329df9=_0x329df9||'fx';
var _0x24c280=_0x24fe96['queue'](_0x2af7e9,_0x329df9),_0x50418d=_0x24c280['length'],_0x49ccab=_0x24c280['shift'](),_0x446ca9=_0x24fe96['_queueHooks'](_0x2af7e9,_0x329df9),_0x1d86d4=function(){
_0x24fe96['dequeue'](_0x2af7e9,_0x329df9);

};
'inprogress'===_0x49ccab&&(_0x49ccab=_0x24c280['shift'](),_0x50418d--),_0x49ccab&&('fx'===_0x329df9&&_0x24c280['unshift']('inprogress'),delete _0x446ca9['stop'],_0x49ccab['call'](_0x2af7e9,_0x1d86d4,_0x446ca9)),!_0x50418d&&_0x446ca9&&_0x446ca9['empty']['fire']();

},'_queueHooks':function(_0x3ad9f9,_0x5ed9a2){
var _0x108bec=_0x5ed9a2+'queueHooks';
return _0x12a557['get'](_0x3ad9f9,_0x108bec)||_0x12a557['access'](_0x3ad9f9,_0x108bec,{
'empty':_0x24fe96['Callbacks']('once\x20memory')['add'](function(){
_0x12a557['remove'](_0x3ad9f9,[_0x5ed9a2+'queue',_0x108bec]);

})
});

}
}),_0x24fe96['fn']['extend']({
'queue':function(_0x2566f2,_0x2eaf83){
var _0x409e14=0x2;
return'string'!=typeof _0x2566f2&&(_0x2eaf83=_0x2566f2,_0x2566f2='fx',_0x409e14--),arguments['length']<_0x409e14?_0x24fe96['queue'](this[0x0],_0x2566f2):void 0x0===_0x2eaf83?this:this['each'](function(){
var _0x4bed1d=_0x24fe96['queue'](this,_0x2566f2,_0x2eaf83);
_0x24fe96['_queueHooks'](this,_0x2566f2),'fx'===_0x2566f2&&'inprogress'!==_0x4bed1d[0x0]&&_0x24fe96['dequeue'](this,_0x2566f2);

});

},'dequeue':function(_0x3f2108){
return this['each'](function(){
_0x24fe96['dequeue'](this,_0x3f2108);

});

},'clearQueue':function(_0x598e4d){
return this['queue'](_0x598e4d||'fx',[]);

},'promise':function(_0x24f0b8,_0x404c62){
var _0x3713a6,_0x5765ad=0x1,_0x239982=_0x24fe96['Deferred'](),_0x3a8e88=this,_0x4faf11=this['length'],_0x5e0773=function(){
--_0x5765ad||_0x239982['resolveWith'](_0x3a8e88,[_0x3a8e88]);

};
'string'!=typeof _0x24f0b8&&(_0x404c62=_0x24f0b8,_0x24f0b8=void 0x0);
for(_0x24f0b8=_0x24f0b8||'fx';
_0x4faf11--;
)(_0x3713a6=_0x12a557['get'](_0x3a8e88[_0x4faf11],_0x24f0b8+'queueHooks'))&&_0x3713a6['empty']&&(_0x5765ad++,_0x3713a6['empty']['add'](_0x5e0773));
return _0x5e0773(),_0x239982['promise'](_0x404c62);

}
});
var _0xf235=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x44b72b=RegExp('^(?:([+-])=|)('+_0xf235+')([a-z%]*)$','i'),_0x323292=['Top','Right','Bottom','Left'],_0x4aa61a=function(_0x1c9b4f,_0x53185f){
return _0x1c9b4f=_0x53185f||_0x1c9b4f,'none'===_0x1c9b4f['style']['display']||''===_0x1c9b4f['style']['display']&&_0x24fe96['contains'](_0x1c9b4f['ownerDocument'],_0x1c9b4f)&&'none'===_0x24fe96['css'](_0x1c9b4f,'display');

},_0x3ba689=function(_0x48ebc7,_0x19f904,_0x56153b,_0x3b7408){
var _0x2516e7,_0x4ad981={

};
for(_0x2516e7 in _0x19f904)_0x4ad981[_0x2516e7]=_0x48ebc7['style'][_0x2516e7],_0x48ebc7['style'][_0x2516e7]=_0x19f904[_0x2516e7];
_0x56153b=_0x56153b['apply'](_0x48ebc7,_0x3b7408||[]);
for(_0x2516e7 in _0x19f904)_0x48ebc7['style'][_0x2516e7]=_0x4ad981[_0x2516e7];
return _0x56153b;

},_0x49d8e4={

};
_0x24fe96['fn']['extend']({
'show':function(){
return _0x2d9891(this,!0x0);

},'hide':function(){
return _0x2d9891(this);

},'toggle':function(_0x38508c){
return'boolean'==typeof _0x38508c?_0x38508c?this['show']():this['hide']():this['each'](function(){
_0x4aa61a(this)?_0x24fe96(this)['show']():_0x24fe96(this)['hide']();

});

}
});
var _0x4101f9=/^(?:checkbox|radio)$/i,_0x5017ef=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x29ed73=/^$|\/(?:java|ecma)script/i,_0x2c00a4={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x2c00a4['optgroup']=_0x2c00a4['option'],_0x2c00a4['tbody']=_0x2c00a4['tfoot']=_0x2c00a4['colgroup']=_0x2c00a4['caption']=_0x2c00a4['thead'],_0x2c00a4['th']=_0x2c00a4['td'];
var _0x19e6cc=/<|&#?\w+;
/,_0x30defe=_0x2581eb['createDocumentFragment']()['appendChild'](_0x2581eb['createElement']('div')),_0x143deb=_0x2581eb['createElement']('input');
_0x143deb['setAttribute']('type','radio'),_0x143deb['setAttribute']('checked','checked'),_0x143deb['setAttribute']('name','t'),_0x30defe['appendChild'](_0x143deb),_0x2ad02d['checkClone']=_0x30defe['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x30defe['innerHTML']='<textarea>x</textarea>',_0x2ad02d['noCloneChecked']=!!_0x30defe['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x459a76=_0x2581eb['documentElement'],_0x432205=/^key/,_0x3c4f62=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x488242=/^([^.]*)(?:\.(.+)|)/;
_0x24fe96['event']={
'global':{

},'add':function(_0x1a82c3,_0x13a141,_0x1dffbb,_0xf06486,_0x3444e0){
var _0x51f02d,_0x4cf3fb,_0x5c772e,_0xe559c0,_0x1391d4,_0x526847,_0x210cdc,_0xfb3f61,_0x1b8543,_0x52df2a;
if(_0x1391d4=_0x12a557['get'](_0x1a82c3)){
_0x1dffbb['handler']&&(_0x51f02d=_0x1dffbb,_0x1dffbb=_0x51f02d['handler'],_0x3444e0=_0x51f02d['selector']),_0x3444e0&&_0x24fe96['find']['matchesSelector'](_0x459a76,_0x3444e0),_0x1dffbb['guid']||(_0x1dffbb['guid']=_0x24fe96['guid']++),(_0xe559c0=_0x1391d4['events'])||(_0xe559c0=_0x1391d4['events']={

}),(_0x4cf3fb=_0x1391d4['handle'])||(_0x4cf3fb=_0x1391d4['handle']=function(_0x232343){
return'undefined'!=typeof _0x24fe96&&_0x24fe96['event']['triggered']!==_0x232343['type']?_0x24fe96['event']['dispatch']['apply'](_0x1a82c3,arguments):void 0x0;

}),_0x13a141=(_0x13a141||'')['match'](_0x1e658b)||[''];
for(_0x1391d4=_0x13a141['length'];
_0x1391d4--;
)_0x5c772e=_0x488242['exec'](_0x13a141[_0x1391d4])||[],_0x1b8543=_0x52df2a=_0x5c772e[0x1],_0x5c772e=(_0x5c772e[0x2]||'')['split']('.')['sort'](),_0x1b8543&&(_0x210cdc=_0x24fe96['event']['special'][_0x1b8543]||{

},_0x1b8543=(_0x3444e0?_0x210cdc['delegateType']:_0x210cdc['bindType'])||_0x1b8543,_0x210cdc=_0x24fe96['event']['special'][_0x1b8543]||{

},_0x526847=_0x24fe96['extend']({
'type':_0x1b8543,'origType':_0x52df2a,'data':_0xf06486,'handler':_0x1dffbb,'guid':_0x1dffbb['guid'],'selector':_0x3444e0,'needsContext':_0x3444e0&&_0x24fe96['expr']['match']['needsContext']['test'](_0x3444e0),'namespace':_0x5c772e['join']('.')
},_0x51f02d),(_0xfb3f61=_0xe559c0[_0x1b8543])||(_0xfb3f61=_0xe559c0[_0x1b8543]=[],_0xfb3f61['delegateCount']=0x0,_0x210cdc['setup']&&!0x1!==_0x210cdc['setup']['call'](_0x1a82c3,_0xf06486,_0x5c772e,_0x4cf3fb)||_0x1a82c3['addEventListener']&&_0x1a82c3['addEventListener'](_0x1b8543,_0x4cf3fb)),_0x210cdc['add']&&(_0x210cdc['add']['call'](_0x1a82c3,_0x526847),_0x526847['handler']['guid']||(_0x526847['handler']['guid']=_0x1dffbb['guid'])),_0x3444e0?_0xfb3f61['splice'](_0xfb3f61['delegateCount']++,0x0,_0x526847):_0xfb3f61['push'](_0x526847),_0x24fe96['event']['global'][_0x1b8543]=!0x0);

}
},'remove':function(_0x22a55a,_0x55025f,_0x3abca5,_0x10a5d4,_0x5a4e63){
var _0x1e4284,_0x2d4cb1,_0x16f7f5,_0x360b36,_0x4fa798,_0xcd201a,_0x3634d3,_0x2815cc,_0x5dcce6,_0x16bdec,_0x5b03fe,_0x35c632=_0x12a557['hasData'](_0x22a55a)&&_0x12a557['get'](_0x22a55a);
if(_0x35c632&&(_0x360b36=_0x35c632['events'])){
_0x55025f=(_0x55025f||'')['match'](_0x1e658b)||[''];
for(_0x4fa798=_0x55025f['length'];
_0x4fa798--;
)if(_0x16f7f5=_0x488242['exec'](_0x55025f[_0x4fa798])||[],_0x5dcce6=_0x5b03fe=_0x16f7f5[0x1],_0x16bdec=(_0x16f7f5[0x2]||'')['split']('.')['sort'](),_0x5dcce6){
_0x3634d3=_0x24fe96['event']['special'][_0x5dcce6]||{

},_0x5dcce6=(_0x10a5d4?_0x3634d3['delegateType']:_0x3634d3['bindType'])||_0x5dcce6,_0x2815cc=_0x360b36[_0x5dcce6]||[],_0x16f7f5=_0x16f7f5[0x2]&&RegExp('(^|\x5c.)'+_0x16bdec['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x2d4cb1=_0x1e4284=_0x2815cc['length'];
_0x1e4284--;
)_0xcd201a=_0x2815cc[_0x1e4284],!_0x5a4e63&&_0x5b03fe!==_0xcd201a['origType']||_0x3abca5&&_0x3abca5['guid']!==_0xcd201a['guid']||_0x16f7f5&&!_0x16f7f5['test'](_0xcd201a['namespace'])||_0x10a5d4&&_0x10a5d4!==_0xcd201a['selector']&&('**'!==_0x10a5d4||!_0xcd201a['selector'])||(_0x2815cc['splice'](_0x1e4284,0x1),_0xcd201a['selector']&&_0x2815cc['delegateCount']--,_0x3634d3['remove']&&_0x3634d3['remove']['call'](_0x22a55a,_0xcd201a));
_0x2d4cb1&&!_0x2815cc['length']&&(_0x3634d3['teardown']&&!0x1!==_0x3634d3['teardown']['call'](_0x22a55a,_0x16bdec,_0x35c632['handle'])||_0x24fe96['removeEvent'](_0x22a55a,_0x5dcce6,_0x35c632['handle']),delete _0x360b36[_0x5dcce6]);

}else{
for(_0x5dcce6 in _0x360b36)_0x24fe96['event']['remove'](_0x22a55a,_0x5dcce6+_0x55025f[_0x4fa798],_0x3abca5,_0x10a5d4,!0x0);

}_0x24fe96['isEmptyObject'](_0x360b36)&&_0x12a557['remove'](_0x22a55a,'handle\x20events');

}
},'dispatch':function(_0x5b9305){
var _0x4f91c5=_0x24fe96['event']['fix'](_0x5b9305),_0x14b6e1,_0x5a60d6,_0x1d03fb,_0x50a824,_0x327823,_0x3214b8,_0x3e0c56=Array(arguments['length']);
_0x5a60d6=(_0x12a557['get'](this,'events')||{

})[_0x4f91c5['type']]||[];
var _0x3631e4=_0x24fe96['event']['special'][_0x4f91c5['type']]||{

};
_0x3e0c56[0x0]=_0x4f91c5;
for(_0x14b6e1=0x1;
_0x14b6e1<arguments['length'];
_0x14b6e1++)_0x3e0c56[_0x14b6e1]=arguments[_0x14b6e1];
if(_0x4f91c5['delegateTarget']=this,!_0x3631e4['preDispatch']||!0x1!==_0x3631e4['preDispatch']['call'](this,_0x4f91c5)){
_0x3214b8=_0x24fe96['event']['handlers']['call'](this,_0x4f91c5,_0x5a60d6);
for(_0x14b6e1=0x0;
(_0x50a824=_0x3214b8[_0x14b6e1++])&&!_0x4f91c5['isPropagationStopped']();
){
_0x4f91c5['currentTarget']=_0x50a824['elem'];
for(_0x5a60d6=0x0;
(_0x327823=_0x50a824['handlers'][_0x5a60d6++])&&!_0x4f91c5['isImmediatePropagationStopped']();
)_0x4f91c5['rnamespace']&&!_0x4f91c5['rnamespace']['test'](_0x327823['namespace'])||(_0x4f91c5['handleObj']=_0x327823,_0x4f91c5['data']=_0x327823['data'],_0x1d03fb=((_0x24fe96['event']['special'][_0x327823['origType']]||{

})['handle']||_0x327823['handler'])['apply'](_0x50a824['elem'],_0x3e0c56),void 0x0!==_0x1d03fb&&!0x1===(_0x4f91c5['result']=_0x1d03fb)&&(_0x4f91c5['preventDefault'](),_0x4f91c5['stopPropagation']()));

}return _0x3631e4['postDispatch']&&_0x3631e4['postDispatch']['call'](this,_0x4f91c5),_0x4f91c5['result'];

}
},'handlers':function(_0x8f0d03,_0x5ca16e){
var _0x545048,_0x413ed3,_0x590966,_0x524344,_0x326833,_0x1a3b42=[],_0x1f3722=_0x5ca16e['delegateCount'],_0x5f4992=_0x8f0d03['target'];
if(_0x1f3722&&_0x5f4992['nodeType']&&!('click'===_0x8f0d03['type']&&0x1<=_0x8f0d03['button'])){
for(;
_0x5f4992!==this;
_0x5f4992=_0x5f4992['parentNode']||this)if(0x1===_0x5f4992['nodeType']&&('click'!==_0x8f0d03['type']||!0x0!==_0x5f4992['disabled'])){
_0x524344=[],_0x326833={

};
for(_0x545048=0x0;
_0x545048<_0x1f3722;
_0x545048++)_0x413ed3=_0x5ca16e[_0x545048],_0x590966=_0x413ed3['selector']+'\x20',void 0x0===_0x326833[_0x590966]&&(_0x326833[_0x590966]=_0x413ed3['needsContext']?-0x1<_0x24fe96(_0x590966,this)['index'](_0x5f4992):_0x24fe96['find'](_0x590966,this,null,[_0x5f4992])['length']),_0x326833[_0x590966]&&_0x524344['push'](_0x413ed3);
_0x524344['length']&&_0x1a3b42['push']({
'elem':_0x5f4992,'handlers':_0x524344
});

}
}return _0x5f4992=this,_0x1f3722<_0x5ca16e['length']&&_0x1a3b42['push']({
'elem':_0x5f4992,'handlers':_0x5ca16e['slice'](_0x1f3722)
}),_0x1a3b42;

},'addProp':function(_0x553ece,_0x474eaa){
Object['defineProperty'](_0x24fe96['Event']['prototype'],_0x553ece,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x24fe96['isFunction'](_0x474eaa)?function(){
if(this['originalEvent'])return _0x474eaa(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x553ece];

},'set':function(_0x311909){
Object['defineProperty'](this,_0x553ece,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x311909
});

}
});

},'fix':function(_0x3427a1){
return _0x3427a1[_0x24fe96['expando']]?_0x3427a1:new _0x24fe96['Event'](_0x3427a1);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x2d4f84()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x2d4f84()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x5d58e5(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x1b4c71){
return _0x5d58e5(_0x1b4c71['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x3eec5e){
void 0x0!==_0x3eec5e['result']&&_0x3eec5e['originalEvent']&&(_0x3eec5e['originalEvent']['returnValue']=_0x3eec5e['result']);

}
}
}
},_0x24fe96['removeEvent']=function(_0x312b12,_0x5f40c2,_0xf73fd2){
_0x312b12['removeEventListener']&&_0x312b12['removeEventListener'](_0x5f40c2,_0xf73fd2);

},_0x24fe96['Event']=function(_0x3898e7,_0x1fe3c1){
return this instanceof _0x24fe96['Event']?(_0x3898e7&&_0x3898e7['type']?(this['originalEvent']=_0x3898e7,this['type']=_0x3898e7['type'],this['isDefaultPrevented']=_0x3898e7['defaultPrevented']||void 0x0===_0x3898e7['defaultPrevented']&&!0x1===_0x3898e7['returnValue']?_0xbf424a:_0xeca5e9,this['target']=_0x3898e7['target']&&0x3===_0x3898e7['target']['nodeType']?_0x3898e7['target']['parentNode']:_0x3898e7['target'],this['currentTarget']=_0x3898e7['currentTarget'],this['relatedTarget']=_0x3898e7['relatedTarget']):this['type']=_0x3898e7,_0x1fe3c1&&_0x24fe96['extend'](this,_0x1fe3c1),this['timeStamp']=_0x3898e7&&_0x3898e7['timeStamp']||_0x24fe96['now'](),void(this[_0x24fe96['expando']]=!0x0)):new _0x24fe96['Event'](_0x3898e7,_0x1fe3c1);

},_0x24fe96['Event']['prototype']={
'constructor':_0x24fe96['Event'],'isDefaultPrevented':_0xeca5e9,'isPropagationStopped':_0xeca5e9,'isImmediatePropagationStopped':_0xeca5e9,'isSimulated':!0x1,'preventDefault':function(){
var _0x5dbb2c=this['originalEvent'];
this['isDefaultPrevented']=_0xbf424a,_0x5dbb2c&&!this['isSimulated']&&_0x5dbb2c['preventDefault']();

},'stopPropagation':function(){
var _0x5d73b6=this['originalEvent'];
this['isPropagationStopped']=_0xbf424a,_0x5d73b6&&!this['isSimulated']&&_0x5d73b6['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x29501a=this['originalEvent'];
this['isImmediatePropagationStopped']=_0xbf424a,_0x29501a&&!this['isSimulated']&&_0x29501a['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x24fe96['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x5c6e33){
var _0x2a184=_0x5c6e33['button'];
return null==_0x5c6e33['which']&&_0x432205['test'](_0x5c6e33['type'])?null!=_0x5c6e33['charCode']?_0x5c6e33['charCode']:_0x5c6e33['keyCode']:!_0x5c6e33['which']&&void 0x0!==_0x2a184&&_0x3c4f62['test'](_0x5c6e33['type'])?0x1&_0x2a184?0x1:0x2&_0x2a184?0x3:0x4&_0x2a184?0x2:0x0:_0x5c6e33['which'];

}
},_0x24fe96['event']['addProp']),_0x24fe96['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x585827,_0x2d7781){
_0x24fe96['event']['special'][_0x585827]={
'delegateType':_0x2d7781,'bindType':_0x2d7781,'handle':function(_0xc12f7f){
var _0x2de5c8,_0x4feb38=_0xc12f7f['relatedTarget'],_0x24605a=_0xc12f7f['handleObj'];
return _0x4feb38&&(_0x4feb38===this||_0x24fe96['contains'](this,_0x4feb38))||(_0xc12f7f['type']=_0x24605a['origType'],_0x2de5c8=_0x24605a['handler']['apply'](this,arguments),_0xc12f7f['type']=_0x2d7781),_0x2de5c8;

}
};

}),_0x24fe96['fn']['extend']({
'on':function(_0x11b27e,_0x2622e5,_0x5cf0db,_0x1c3c6a){
return _0x288184(this,_0x11b27e,_0x2622e5,_0x5cf0db,_0x1c3c6a);

},'one':function(_0x1c4693,_0x55483d,_0x27eb3e,_0x588ff9){
return _0x288184(this,_0x1c4693,_0x55483d,_0x27eb3e,_0x588ff9,0x1);

},'off':function(_0x1edbe1,_0x454c43,_0x2dfa90){
var _0x86cd46,_0x1cbfb6;
if(_0x1edbe1&&_0x1edbe1['preventDefault']&&_0x1edbe1['handleObj'])return _0x86cd46=_0x1edbe1['handleObj'],_0x24fe96(_0x1edbe1['delegateTarget'])['off'](_0x86cd46['namespace']?_0x86cd46['origType']+'.'+_0x86cd46['namespace']:_0x86cd46['origType'],_0x86cd46['selector'],_0x86cd46['handler']),this;
if('object'==typeof _0x1edbe1){
for(_0x1cbfb6 in _0x1edbe1)this['off'](_0x1cbfb6,_0x454c43,_0x1edbe1[_0x1cbfb6]);
return this;

}return!0x1!==_0x454c43&&'function'!=typeof _0x454c43||(_0x2dfa90=_0x454c43,_0x454c43=void 0x0),!0x1===_0x2dfa90&&(_0x2dfa90=_0xeca5e9),this['each'](function(){
_0x24fe96['event']['remove'](this,_0x1edbe1,_0x2dfa90,_0x454c43);

});

}
});
var _0x417340=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x43bbd7=/<script|<style|<link/i,_0x3bf111=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x5f47e3=/^true\/(.*)/,_0x5b673e=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x24fe96['extend']({
'htmlPrefilter':function(_0x217c89){
return _0x217c89['replace'](_0x417340,'<$1></$2>');

},'clone':function(_0x3e80a4,_0x1a39f7,_0x48cae3){
var _0x5e4f94,_0x3648ad,_0x358162,_0x58fabb,_0x2bd590=_0x3e80a4['cloneNode'](!0x0),_0x187db4=_0x24fe96['contains'](_0x3e80a4['ownerDocument'],_0x3e80a4);
if(!_0x2ad02d['noCloneChecked']&&!(0x1!==_0x3e80a4['nodeType']&&0xb!==_0x3e80a4['nodeType']||_0x24fe96['isXMLDoc'](_0x3e80a4))){
_0x58fabb=_0x5bc90f(_0x2bd590),_0x358162=_0x5bc90f(_0x3e80a4),_0x5e4f94=0x0;
for(_0x3648ad=_0x358162['length'];
_0x5e4f94<_0x3648ad;
_0x5e4f94++){
var _0x329833=_0x358162[_0x5e4f94],_0x1370a2=_0x58fabb[_0x5e4f94],_0x1187af=_0x1370a2['nodeName']['toLowerCase']();
'input'===_0x1187af&&_0x4101f9['test'](_0x329833['type'])?_0x1370a2['checked']=_0x329833['checked']:'input'!==_0x1187af&&'textarea'!==_0x1187af||(_0x1370a2['defaultValue']=_0x329833['defaultValue']);

}
}if(_0x1a39f7){
if(_0x48cae3){
_0x358162=_0x358162||_0x5bc90f(_0x3e80a4),_0x58fabb=_0x58fabb||_0x5bc90f(_0x2bd590),_0x5e4f94=0x0;
for(_0x3648ad=_0x358162['length'];
_0x5e4f94<_0x3648ad;
_0x5e4f94++)_0x26a51f(_0x358162[_0x5e4f94],_0x58fabb[_0x5e4f94]);

}else _0x26a51f(_0x3e80a4,_0x2bd590);

}return _0x58fabb=_0x5bc90f(_0x2bd590,'script'),0x0<_0x58fabb['length']&&_0x126785(_0x58fabb,!_0x187db4&&_0x5bc90f(_0x3e80a4,'script')),_0x2bd590;

},'cleanData':function(_0x45472a){
for(var _0x2f2905,_0x4b4869,_0x1fd60b,_0xd658b2=_0x24fe96['event']['special'],_0x402d44=0x0;
void 0x0!==(_0x4b4869=_0x45472a[_0x402d44]);
_0x402d44++)if(_0x5c5ec2(_0x4b4869)){
if(_0x2f2905=_0x4b4869[_0x12a557['expando']]){
if(_0x2f2905['events']){
for(_0x1fd60b in _0x2f2905['events'])_0xd658b2[_0x1fd60b]?_0x24fe96['event']['remove'](_0x4b4869,_0x1fd60b):_0x24fe96['removeEvent'](_0x4b4869,_0x1fd60b,_0x2f2905['handle']);

}_0x4b4869[_0x12a557['expando']]=void 0x0;

}_0x4b4869[_0x474bbe['expando']]&&(_0x4b4869[_0x474bbe['expando']]=void 0x0);

}
}
}),_0x24fe96['fn']['extend']({
'detach':function(_0x23b9a5){
return _0x1ede86(this,_0x23b9a5,!0x0);

},'remove':function(_0x15fd1e){
return _0x1ede86(this,_0x15fd1e);

},'text':function(_0x201ad4){
return _0x3838bb(this,function(_0x4804af){
return void 0x0===_0x4804af?_0x24fe96['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x4804af);

});

},null,_0x201ad4,arguments['length']);

},'append':function(){
return _0x546a78(this,arguments,function(_0x48c160){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x5ede5e(this,_0x48c160)['appendChild'](_0x48c160);

});

},'prepend':function(){
return _0x546a78(this,arguments,function(_0x117a6b){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x2bf4e1=_0x5ede5e(this,_0x117a6b);
_0x2bf4e1['insertBefore'](_0x117a6b,_0x2bf4e1['firstChild']);

}
});

},'before':function(){
return _0x546a78(this,arguments,function(_0x1da1bf){
this['parentNode']&&this['parentNode']['insertBefore'](_0x1da1bf,this);

});

},'after':function(){
return _0x546a78(this,arguments,function(_0x2f93d7){
this['parentNode']&&this['parentNode']['insertBefore'](_0x2f93d7,this['nextSibling']);

});

},'empty':function(){
for(var _0x17ad56,_0x28ff1a=0x0;
null!=(_0x17ad56=this[_0x28ff1a]);
_0x28ff1a++)0x1===_0x17ad56['nodeType']&&(_0x24fe96['cleanData'](_0x5bc90f(_0x17ad56,!0x1)),_0x17ad56['textContent']='');
return this;

},'clone':function(_0x74b0e3,_0x5704f2){
return _0x74b0e3=null!=_0x74b0e3&&_0x74b0e3,_0x5704f2=null==_0x5704f2?_0x74b0e3:_0x5704f2,this['map'](function(){
return _0x24fe96['clone'](this,_0x74b0e3,_0x5704f2);

});

},'html':function(_0xa7a77f){
return _0x3838bb(this,function(_0x1dbeed){
var _0x488bcf=this[0x0]||{

},_0x25b5f0=0x0,_0xb7686a=this['length'];
if(void 0x0===_0x1dbeed&&0x1===_0x488bcf['nodeType'])return _0x488bcf['innerHTML'];
if('string'==typeof _0x1dbeed&&!_0x43bbd7['test'](_0x1dbeed)&&!_0x2c00a4[(_0x5017ef['exec'](_0x1dbeed)||['',''])[0x1]['toLowerCase']()]){
_0x1dbeed=_0x24fe96['htmlPrefilter'](_0x1dbeed);
try{
for(;
_0x25b5f0<_0xb7686a;
_0x25b5f0++)_0x488bcf=this[_0x25b5f0]||{

},0x1===_0x488bcf['nodeType']&&(_0x24fe96['cleanData'](_0x5bc90f(_0x488bcf,!0x1)),_0x488bcf['innerHTML']=_0x1dbeed);
_0x488bcf=0x0;

}catch(_0x3d3f41){

}
}_0x488bcf&&this['empty']()['append'](_0x1dbeed);

},null,_0xa7a77f,arguments['length']);

},'replaceWith':function(){
var _0x1cbf8f=[];
return _0x546a78(this,arguments,function(_0x38e544){
var _0x559449=this['parentNode'];
0x0>_0x24fe96['inArray'](this,_0x1cbf8f)&&(_0x24fe96['cleanData'](_0x5bc90f(this)),_0x559449&&_0x559449['replaceChild'](_0x38e544,this));

},_0x1cbf8f);

}
}),_0x24fe96['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x3d9a9e,_0xffd1d5){
_0x24fe96['fn'][_0x3d9a9e]=function(_0x137124){
for(var _0x1f5389=[],_0x2a363e=_0x24fe96(_0x137124),_0x35536c=_0x2a363e['length']-0x1,_0x5ef70c=0x0;
_0x5ef70c<=_0x35536c;
_0x5ef70c++)_0x137124=_0x5ef70c===_0x35536c?this:this['clone'](!0x0),_0x24fe96(_0x2a363e[_0x5ef70c])[_0xffd1d5](_0x137124),_0x16dd4f['apply'](_0x1f5389,_0x137124['get']());
return this['pushStack'](_0x1f5389);

};

});
var _0x25200a=/^margin/,_0x1a52f8=RegExp('^('+_0xf235+')(?!px)[a-z%]+$','i'),_0x2efa42=function(_0x229e38){
var _0x3e0a0f=_0x229e38['ownerDocument']['defaultView'];
return _0x3e0a0f&&_0x3e0a0f['opener']||(_0x3e0a0f=_0x9332a1),_0x3e0a0f['getComputedStyle'](_0x229e38);

},_0xc79dfc=function(){
if(_0x37b05d){
_0x37b05d['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x37b05d['innerHTML']='',_0x459a76['appendChild'](_0x41ffcc);
var _0x370c88=_0x9332a1['getComputedStyle'](_0x37b05d);
_0x4d5768='1%'!==_0x370c88['top'],_0x2e3ceb='2px'===_0x370c88['marginLeft'],_0x330fe9='4px'===_0x370c88['width'],_0x37b05d['style']['marginRight']='50%',_0x3b5fa8='4px'===_0x370c88['marginRight'],_0x459a76['removeChild'](_0x41ffcc),_0x37b05d=null;

}
},_0x4d5768,_0x330fe9,_0x3b5fa8,_0x2e3ceb,_0x41ffcc=_0x2581eb['createElement']('div'),_0x37b05d=_0x2581eb['createElement']('div');
_0x37b05d['style']&&(_0x37b05d['style']['backgroundClip']='content-box',_0x37b05d['cloneNode'](!0x0)['style']['backgroundClip']='',_0x2ad02d['clearCloneStyle']='content-box'===_0x37b05d['style']['backgroundClip'],_0x41ffcc['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x41ffcc['appendChild'](_0x37b05d),_0x24fe96['extend'](_0x2ad02d,{
'pixelPosition':function(){
return _0xc79dfc(),_0x4d5768;

},'boxSizingReliable':function(){
return _0xc79dfc(),_0x330fe9;

},'pixelMarginRight':function(){
return _0xc79dfc(),_0x3b5fa8;

},'reliableMarginLeft':function(){
return _0xc79dfc(),_0x2e3ceb;

}
})),!0x0;
var _0x37c470=/^(none|table(?!-c[ea]).+)/,_0x59e086=/^--/,_0x3da3af={
'position':'absolute','visibility':'hidden','display':'block'
},_0x2651b9={
'letterSpacing':'0','fontWeight':'400'
},_0x13b823=['Webkit','Moz','ms'],_0x2329f8=_0x2581eb['createElement']('div')['style'];
_0x24fe96['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x3d3801,_0x15db3f){
if(_0x15db3f){
var _0x2acd53=_0x5cb853(_0x3d3801,'opacity');
return''===_0x2acd53?'1':_0x2acd53;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0xd08188,_0xe955a2,_0x2cb1d2,_0x2c1421){
if(_0xd08188&&0x3!==_0xd08188['nodeType']&&0x8!==_0xd08188['nodeType']&&_0xd08188['style']){
var _0x37c746,_0x19aa33,_0x306994,_0xa34dc0=_0x24fe96['camelCase'](_0xe955a2),_0x3e80f8=_0x59e086['test'](_0xe955a2),_0x3f0774=_0xd08188['style'];
return _0x3e80f8||(_0xe955a2=_0x2b6d17(_0xa34dc0)),_0x306994=_0x24fe96['cssHooks'][_0xe955a2]||_0x24fe96['cssHooks'][_0xa34dc0],void 0x0===_0x2cb1d2?_0x306994&&'get'in _0x306994&&void 0x0!==(_0x37c746=_0x306994['get'](_0xd08188,!0x1,_0x2c1421))?_0x37c746:_0x3f0774[_0xe955a2]:(_0x19aa33=typeof _0x2cb1d2,'string'===_0x19aa33&&(_0x37c746=_0x44b72b['exec'](_0x2cb1d2))&&_0x37c746[0x1]&&(_0x2cb1d2=_0x269dc6(_0xd08188,_0xe955a2,_0x37c746),_0x19aa33='number'),null!=_0x2cb1d2&&_0x2cb1d2===_0x2cb1d2&&('number'===_0x19aa33&&(_0x2cb1d2+=_0x37c746&&_0x37c746[0x3]||(_0x24fe96['cssNumber'][_0xa34dc0]?'':'px')),_0x2ad02d['clearCloneStyle']||''!==_0x2cb1d2||0x0!==_0xe955a2['indexOf']('background')||(_0x3f0774[_0xe955a2]='inherit'),_0x306994&&'set'in _0x306994&&void 0x0===(_0x2cb1d2=_0x306994['set'](_0xd08188,_0x2cb1d2,_0x2c1421))||(_0x3e80f8?_0x3f0774['setProperty'](_0xe955a2,_0x2cb1d2):_0x3f0774[_0xe955a2]=_0x2cb1d2)),void 0x0);

}
},'css':function(_0x117afa,_0x1225e0,_0x36f2c4,_0x2c4656){
var _0x482b08,_0x420414,_0x707221,_0x5e7719=_0x24fe96['camelCase'](_0x1225e0);
return _0x59e086['test'](_0x1225e0)||(_0x1225e0=_0x2b6d17(_0x5e7719)),_0x707221=_0x24fe96['cssHooks'][_0x1225e0]||_0x24fe96['cssHooks'][_0x5e7719],_0x707221&&'get'in _0x707221&&(_0x482b08=_0x707221['get'](_0x117afa,!0x0,_0x36f2c4)),void 0x0===_0x482b08&&(_0x482b08=_0x5cb853(_0x117afa,_0x1225e0,_0x2c4656)),'normal'===_0x482b08&&_0x1225e0 in _0x2651b9&&(_0x482b08=_0x2651b9[_0x1225e0]),''===_0x36f2c4||_0x36f2c4?(_0x420414=parseFloat(_0x482b08),!0x0===_0x36f2c4||isFinite(_0x420414)?_0x420414||0x0:_0x482b08):_0x482b08;

}
}),_0x24fe96['each'](['height','width'],function(_0x461025,_0x20e6e){
_0x24fe96['cssHooks'][_0x20e6e]={
'get':function(_0x2118ec,_0x5ae59f,_0x2a3815){
if(_0x5ae59f)return!_0x37c470['test'](_0x24fe96['css'](_0x2118ec,'display'))||_0x2118ec['getClientRects']()['length']&&_0x2118ec['getBoundingClientRect']()['width']?_0x581e11(_0x2118ec,_0x20e6e,_0x2a3815):_0x3ba689(_0x2118ec,_0x3da3af,function(){
return _0x581e11(_0x2118ec,_0x20e6e,_0x2a3815);

});

},'set':function(_0x324bcd,_0x1c291a,_0x11dc05){
var _0x4366c6,_0x1804dd=_0x11dc05&&_0x2efa42(_0x324bcd);
return _0x11dc05=_0x11dc05&&_0x2b3692(_0x324bcd,_0x20e6e,_0x11dc05,'border-box'===_0x24fe96['css'](_0x324bcd,'boxSizing',!0x1,_0x1804dd),_0x1804dd),(_0x11dc05&&(_0x4366c6=_0x44b72b['exec'](_0x1c291a))&&'px'!==(_0x4366c6[0x3]||'px')&&(_0x324bcd['style'][_0x20e6e]=_0x1c291a,_0x1c291a=_0x24fe96['css'](_0x324bcd,_0x20e6e)),_0x1cb41c(_0x324bcd,_0x1c291a,_0x11dc05));

}
};

}),_0x24fe96['cssHooks']['marginLeft']=_0x217026(_0x2ad02d['reliableMarginLeft'],function(_0x27e786,_0x5524a7){
if(_0x5524a7)return(parseFloat(_0x5cb853(_0x27e786,'marginLeft'))||_0x27e786['getBoundingClientRect']()['left']-_0x3ba689(_0x27e786,{
'marginLeft':0x0
},function(){
return _0x27e786['getBoundingClientRect']()['left'];

}))+'px';

}),_0x24fe96['each']({
'margin':'','padding':'','border':'Width'
},function(_0x4afeef,_0x3cf60a){
_0x24fe96['cssHooks'][_0x4afeef+_0x3cf60a]={
'expand':function(_0xa228be){
var _0x12305f=0x0,_0x353c3e={

};
for(_0xa228be='string'==typeof _0xa228be?_0xa228be['split']('\x20'):[_0xa228be];
0x4>_0x12305f;
_0x12305f++)_0x353c3e[_0x4afeef+_0x323292[_0x12305f]+_0x3cf60a]=_0xa228be[_0x12305f]||_0xa228be[_0x12305f-0x2]||_0xa228be[0x0];
return _0x353c3e;

}
},_0x25200a['test'](_0x4afeef)||(_0x24fe96['cssHooks'][_0x4afeef+_0x3cf60a]['set']=_0x1cb41c);

}),_0x24fe96['fn']['extend']({
'css':function(_0x362cdd,_0x2c6a4c){
return _0x3838bb(this,function(_0x198786,_0x51e256,_0x5b5a54){
var _0x2b9b9c,_0x3564c0={

},_0x120f6c=0x0;
if(Array['isArray'](_0x51e256)){
_0x5b5a54=_0x2efa42(_0x198786);
for(_0x2b9b9c=_0x51e256['length'];
_0x120f6c<_0x2b9b9c;
_0x120f6c++)_0x3564c0[_0x51e256[_0x120f6c]]=_0x24fe96['css'](_0x198786,_0x51e256[_0x120f6c],!0x1,_0x5b5a54);
return _0x3564c0;

}return void 0x0!==_0x5b5a54?_0x24fe96['style'](_0x198786,_0x51e256,_0x5b5a54):_0x24fe96['css'](_0x198786,_0x51e256);

},_0x362cdd,_0x2c6a4c,0x1<arguments['length']);

}
}),_0x24fe96['Tween']=_0x3972e4,_0x3972e4['prototype']={
'constructor':_0x3972e4,'init':function(_0x91c719,_0x24ce04,_0x3554fa,_0x3ca2c7,_0x45a0e2,_0x271af5){
this['elem']=_0x91c719,this['prop']=_0x3554fa,this['easing']=_0x45a0e2||_0x24fe96['easing']['_default'],this['options']=_0x24ce04,this['start']=this['now']=this['cur'](),this['end']=_0x3ca2c7,this['unit']=_0x271af5||(_0x24fe96['cssNumber'][_0x3554fa]?'':'px');

},'cur':function(){
var _0x3d21eb=_0x3972e4['propHooks'][this['prop']];
return _0x3d21eb&&_0x3d21eb['get']?_0x3d21eb['get'](this):_0x3972e4['propHooks']['_default']['get'](this);

},'run':function(_0x59472c){
var _0x3e8c0e,_0x32760e=_0x3972e4['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x3e8c0e=_0x24fe96['easing'][this['easing']](_0x59472c,this['options']['duration']*_0x59472c,0x0,0x1,this['options']['duration']):this['pos']=_0x3e8c0e=_0x59472c,this['now']=(this['end']-this['start'])*_0x3e8c0e+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x32760e&&_0x32760e['set']?_0x32760e['set'](this):_0x3972e4['propHooks']['_default']['set'](this),this;

}
},_0x3972e4['prototype']['init']['prototype']=_0x3972e4['prototype'],_0x3972e4['propHooks']={
'_default':{
'get':function(_0x1e1e9e){
var _0x2fbe3f;
return 0x1!==_0x1e1e9e['elem']['nodeType']||null!=_0x1e1e9e['elem'][_0x1e1e9e['prop']]&&null==_0x1e1e9e['elem']['style'][_0x1e1e9e['prop']]?_0x1e1e9e['elem'][_0x1e1e9e['prop']]:(_0x2fbe3f=_0x24fe96['css'](_0x1e1e9e['elem'],_0x1e1e9e['prop'],''),_0x2fbe3f&&'auto'!==_0x2fbe3f?_0x2fbe3f:0x0);

},'set':function(_0x5474a8){
_0x24fe96['fx']['step'][_0x5474a8['prop']]?_0x24fe96['fx']['step'][_0x5474a8['prop']](_0x5474a8):0x1!==_0x5474a8['elem']['nodeType']||null==_0x5474a8['elem']['style'][_0x24fe96['cssProps'][_0x5474a8['prop']]]&&!_0x24fe96['cssHooks'][_0x5474a8['prop']]?_0x5474a8['elem'][_0x5474a8['prop']]=_0x5474a8['now']:_0x24fe96['style'](_0x5474a8['elem'],_0x5474a8['prop'],_0x5474a8['now']+_0x5474a8['unit']);

}
}
},_0x3972e4['propHooks']['scrollTop']=_0x3972e4['propHooks']['scrollLeft']={
'set':function(_0x231f27){
_0x231f27['elem']['nodeType']&&_0x231f27['elem']['parentNode']&&(_0x231f27['elem'][_0x231f27['prop']]=_0x231f27['now']);

}
},_0x24fe96['easing']={
'linear':function(_0x4e938c){
return _0x4e938c;

},'swing':function(_0x5a30a6){
return 0.5-Math['cos'](_0x5a30a6*Math['PI'])/0x2;

},'_default':'swing'
},_0x24fe96['fx']=_0x3972e4['prototype']['init'],_0x24fe96['fx']['step']={

};
var _0x135208,_0x566712,_0x55dc9d=/^(?:toggle|show|hide)$/,_0x1fdb3e=/queueHooks$/;
_0x24fe96['Animation']=_0x24fe96['extend'](_0x13e3a8,{
'tweeners':{
'*':[function(_0x3abbb0,_0x3b1229){
var _0xe39341=this['createTween'](_0x3abbb0,_0x3b1229);
return _0x269dc6(_0xe39341['elem'],_0x3abbb0,_0x44b72b['exec'](_0x3b1229),_0xe39341),_0xe39341;

}]
},'tweener':function(_0x582da3,_0x355a60){
_0x24fe96['isFunction'](_0x582da3)?(_0x355a60=_0x582da3,_0x582da3=['*']):_0x582da3=_0x582da3['match'](_0x1e658b);
for(var _0x512fa8,_0x3442a8=0x0,_0x2958b5=_0x582da3['length'];
_0x3442a8<_0x2958b5;
_0x3442a8++)_0x512fa8=_0x582da3[_0x3442a8],_0x13e3a8['tweeners'][_0x512fa8]=_0x13e3a8['tweeners'][_0x512fa8]||[],_0x13e3a8['tweeners'][_0x512fa8]['unshift'](_0x355a60);

},'prefilters':[function(_0x4dce52,_0x3b5d70,_0x26b67f){
var _0x19c7ae,_0x44d55d,_0x3e2bb2,_0x5533ae,_0x165706,_0x30b2e0,_0x4b9b8f,_0xb067f1,_0x80371a='width'in _0x3b5d70||'height'in _0x3b5d70,_0x28b84b=this,_0x2a29f4={

},_0x167c8a=_0x4dce52['style'],_0x5a203b=_0x4dce52['nodeType']&&_0x4aa61a(_0x4dce52),_0x315606=_0x12a557['get'](_0x4dce52,'fxshow');
_0x26b67f['queue']||(_0x5533ae=_0x24fe96['_queueHooks'](_0x4dce52,'fx'),null==_0x5533ae['unqueued']&&(_0x5533ae['unqueued']=0x0,_0x165706=_0x5533ae['empty']['fire'],_0x5533ae['empty']['fire']=function(){
_0x5533ae['unqueued']||_0x165706();

}),_0x5533ae['unqueued']++,_0x28b84b['always'](function(){
_0x28b84b['always'](function(){
_0x5533ae['unqueued']--,_0x24fe96['queue'](_0x4dce52,'fx')['length']||_0x5533ae['empty']['fire']();

});

}));
for(_0x19c7ae in _0x3b5d70)if(_0x44d55d=_0x3b5d70[_0x19c7ae],_0x55dc9d['test'](_0x44d55d)){
if(delete _0x3b5d70[_0x19c7ae],_0x3e2bb2=_0x3e2bb2||'toggle'===_0x44d55d,_0x44d55d===(_0x5a203b?'hide':'show')){
if('show'!==_0x44d55d||!_0x315606||void 0x0===_0x315606[_0x19c7ae])continue;
_0x5a203b=!0x0;

}_0x2a29f4[_0x19c7ae]=_0x315606&&_0x315606[_0x19c7ae]||_0x24fe96['style'](_0x4dce52,_0x19c7ae);

}if(_0x30b2e0=!_0x24fe96['isEmptyObject'](_0x3b5d70),_0x30b2e0||!_0x24fe96['isEmptyObject'](_0x2a29f4)){
for(_0x19c7ae in(_0x80371a&&0x1===_0x4dce52['nodeType']&&(_0x26b67f['overflow']=[_0x167c8a['overflow'],_0x167c8a['overflowX'],_0x167c8a['overflowY']],_0x4b9b8f=_0x315606&&_0x315606['display'],null==_0x4b9b8f&&(_0x4b9b8f=_0x12a557['get'](_0x4dce52,'display')),_0xb067f1=_0x24fe96['css'](_0x4dce52,'display'),'none'===_0xb067f1&&(_0x4b9b8f?_0xb067f1=_0x4b9b8f:(_0x2d9891([_0x4dce52],!0x0),_0x4b9b8f=_0x4dce52['style']['display']||_0x4b9b8f,_0xb067f1=_0x24fe96['css'](_0x4dce52,'display'),_0x2d9891([_0x4dce52]))),('inline'===_0xb067f1||'inline-block'===_0xb067f1&&null!=_0x4b9b8f)&&'none'===_0x24fe96['css'](_0x4dce52,'float')&&(_0x30b2e0||(_0x28b84b['done'](function(){
_0x167c8a['display']=_0x4b9b8f;

}),null==_0x4b9b8f&&(_0xb067f1=_0x167c8a['display'],_0x4b9b8f='none'===_0xb067f1?'':_0xb067f1)),_0x167c8a['display']='inline-block')),_0x26b67f['overflow']&&(_0x167c8a['overflow']='hidden',_0x28b84b['always'](function(){
_0x167c8a['overflow']=_0x26b67f['overflow'][0x0],_0x167c8a['overflowX']=_0x26b67f['overflow'][0x1],_0x167c8a['overflowY']=_0x26b67f['overflow'][0x2];

})),_0x30b2e0=!0x1,_0x2a29f4))_0x30b2e0||(_0x315606?'hidden'in _0x315606&&(_0x5a203b=_0x315606['hidden']):_0x315606=_0x12a557['access'](_0x4dce52,'fxshow',{
'display':_0x4b9b8f
}),_0x3e2bb2&&(_0x315606['hidden']=!_0x5a203b),_0x5a203b&&_0x2d9891([_0x4dce52],!0x0),_0x28b84b['done'](function(){
_0x5a203b||_0x2d9891([_0x4dce52]),_0x12a557['remove'](_0x4dce52,'fxshow');
for(_0x19c7ae in _0x2a29f4)_0x24fe96['style'](_0x4dce52,_0x19c7ae,_0x2a29f4[_0x19c7ae]);

})),_0x30b2e0=_0x150cf6(_0x5a203b?_0x315606[_0x19c7ae]:0x0,_0x19c7ae,_0x28b84b),_0x19c7ae in _0x315606||(_0x315606[_0x19c7ae]=_0x30b2e0['start'],_0x5a203b&&(_0x30b2e0['end']=_0x30b2e0['start'],_0x30b2e0['start']=0x0));

}
}],'prefilter':function(_0xc8f22a,_0x46d824){
_0x46d824?_0x13e3a8['prefilters']['unshift'](_0xc8f22a):_0x13e3a8['prefilters']['push'](_0xc8f22a);

}
}),_0x24fe96['speed']=function(_0x13495e,_0x57d795,_0x4f2fdb){
var _0xed95af=_0x13495e&&'object'==typeof _0x13495e?_0x24fe96['extend']({

},_0x13495e):{
'complete':_0x4f2fdb||!_0x4f2fdb&&_0x57d795||_0x24fe96['isFunction'](_0x13495e)&&_0x13495e,'duration':_0x13495e,'easing':_0x4f2fdb&&_0x57d795||_0x57d795&&!_0x24fe96['isFunction'](_0x57d795)&&_0x57d795
};
return _0x24fe96['fx']['off']?_0xed95af['duration']=0x0:'number'!=typeof _0xed95af['duration']&&(_0xed95af['duration']in _0x24fe96['fx']['speeds']?_0xed95af['duration']=_0x24fe96['fx']['speeds'][_0xed95af['duration']]:_0xed95af['duration']=_0x24fe96['fx']['speeds']['_default']),null!=_0xed95af['queue']&&!0x0!==_0xed95af['queue']||(_0xed95af['queue']='fx'),_0xed95af['old']=_0xed95af['complete'],_0xed95af['complete']=function(){
_0x24fe96['isFunction'](_0xed95af['old'])&&_0xed95af['old']['call'](this),_0xed95af['queue']&&_0x24fe96['dequeue'](this,_0xed95af['queue']);

},_0xed95af;

},_0x24fe96['fn']['extend']({
'fadeTo':function(_0x7baa10,_0x20ddd0,_0xf4cba5,_0x360055){
return this['filter'](_0x4aa61a)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x20ddd0
},_0x7baa10,_0xf4cba5,_0x360055);

},'animate':function(_0x1d1fde,_0x2dc3b3,_0x3933a6,_0x1957d1){
var _0x555c10=_0x24fe96['isEmptyObject'](_0x1d1fde),_0x97f5f4=_0x24fe96['speed'](_0x2dc3b3,_0x3933a6,_0x1957d1);
return _0x2dc3b3=function(){
var _0xd3c5ef=_0x13e3a8(this,_0x24fe96['extend']({

},_0x1d1fde),_0x97f5f4);
(_0x555c10||_0x12a557['get'](this,'finish'))&&_0xd3c5ef['stop'](!0x0);

},(_0x2dc3b3['finish']=_0x2dc3b3,_0x555c10||!0x1===_0x97f5f4['queue']?this['each'](_0x2dc3b3):this['queue'](_0x97f5f4['queue'],_0x2dc3b3));

},'stop':function(_0x14dba7,_0x14b518,_0xe21488){
var _0x34e005=function(_0x47f584){
var _0x4829c8=_0x47f584['stop'];
delete _0x47f584['stop'],_0x4829c8(_0xe21488);

};
return'string'!=typeof _0x14dba7&&(_0xe21488=_0x14b518,_0x14b518=_0x14dba7,_0x14dba7=void 0x0),_0x14b518&&!0x1!==_0x14dba7&&this['queue'](_0x14dba7||'fx',[]),this['each'](function(){
var _0x521891=!0x0,_0x2d8718=null!=_0x14dba7&&_0x14dba7+'queueHooks',_0x1b82b9=_0x24fe96['timers'],_0x5bf67a=_0x12a557['get'](this);
if(_0x2d8718)_0x5bf67a[_0x2d8718]&&_0x5bf67a[_0x2d8718]['stop']&&_0x34e005(_0x5bf67a[_0x2d8718]);
else{
for(_0x2d8718 in _0x5bf67a)_0x5bf67a[_0x2d8718]&&_0x5bf67a[_0x2d8718]['stop']&&_0x1fdb3e['test'](_0x2d8718)&&_0x34e005(_0x5bf67a[_0x2d8718]);

}for(_0x2d8718=_0x1b82b9['length'];
_0x2d8718--;
)_0x1b82b9[_0x2d8718]['elem']!==this||null!=_0x14dba7&&_0x1b82b9[_0x2d8718]['queue']!==_0x14dba7||(_0x1b82b9[_0x2d8718]['anim']['stop'](_0xe21488),_0x521891=!0x1,_0x1b82b9['splice'](_0x2d8718,0x1));
!_0x521891&&_0xe21488||_0x24fe96['dequeue'](this,_0x14dba7);

});

},'finish':function(_0x3d1e17){
return!0x1!==_0x3d1e17&&(_0x3d1e17=_0x3d1e17||'fx'),this['each'](function(){
var _0x24c311,_0x64041f=_0x12a557['get'](this),_0x56eecc=_0x64041f[_0x3d1e17+'queue'];
_0x24c311=_0x64041f[_0x3d1e17+'queueHooks'];
var _0x2eefd5=_0x24fe96['timers'],_0x244566=_0x56eecc?_0x56eecc['length']:0x0;
_0x64041f['finish']=!0x0,_0x24fe96['queue'](this,_0x3d1e17,[]),_0x24c311&&_0x24c311['stop']&&_0x24c311['stop']['call'](this,!0x0);
for(_0x24c311=_0x2eefd5['length'];
_0x24c311--;
)_0x2eefd5[_0x24c311]['elem']===this&&_0x2eefd5[_0x24c311]['queue']===_0x3d1e17&&(_0x2eefd5[_0x24c311]['anim']['stop'](!0x0),_0x2eefd5['splice'](_0x24c311,0x1));
for(_0x24c311=0x0;
_0x24c311<_0x244566;
_0x24c311++)_0x56eecc[_0x24c311]&&_0x56eecc[_0x24c311]['finish']&&_0x56eecc[_0x24c311]['finish']['call'](this);
delete _0x64041f['finish'];

});

}
}),_0x24fe96['each'](['toggle','show','hide'],function(_0x3b98e0,_0x59011c){
var _0x1c62ae=_0x24fe96['fn'][_0x59011c];
_0x24fe96['fn'][_0x59011c]=function(_0x506a26,_0x122b79,_0x9b654e){
return null==_0x506a26||'boolean'==typeof _0x506a26?_0x1c62ae['apply'](this,arguments):this['animate'](_0x62a75d(_0x59011c,!0x0),_0x506a26,_0x122b79,_0x9b654e);

};

}),_0x24fe96['each']({
'slideDown':_0x62a75d('show'),'slideUp':_0x62a75d('hide'),'slideToggle':_0x62a75d('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x10b8ab,_0xf78c03){
_0x24fe96['fn'][_0x10b8ab]=function(_0x188865,_0x559d8a,_0x2ded0b){
return this['animate'](_0xf78c03,_0x188865,_0x559d8a,_0x2ded0b);

};

}),_0x24fe96['timers']=[],_0x24fe96['fx']['tick']=function(){
var _0x5a24c1,_0x4f7833=0x0,_0x4544c2=_0x24fe96['timers'];
for(_0x135208=_0x24fe96['now']();
_0x4f7833<_0x4544c2['length'];
_0x4f7833++)_0x5a24c1=_0x4544c2[_0x4f7833],_0x5a24c1()||_0x4544c2[_0x4f7833]!==_0x5a24c1||_0x4544c2['splice'](_0x4f7833--,0x1);
_0x4544c2['length']||_0x24fe96['fx']['stop'](),_0x135208=void 0x0;

},_0x24fe96['fx']['timer']=function(_0x48b52f){
_0x24fe96['timers']['push'](_0x48b52f),_0x24fe96['fx']['start']();

},_0x24fe96['fx']['interval']=0xd,_0x24fe96['fx']['start']=function(){
_0x566712||(_0x566712=!0x0,_0x14f81a());

},_0x24fe96['fx']['stop']=function(){
_0x566712=null;

},_0x24fe96['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x24fe96['fn']['delay']=function(_0x63e6a7,_0x2390e1){
return _0x63e6a7=_0x24fe96['fx']?_0x24fe96['fx']['speeds'][_0x63e6a7]||_0x63e6a7:_0x63e6a7,_0x2390e1=_0x2390e1||'fx',this['queue'](_0x2390e1,function(_0x4602cc,_0x3a0be9){
var _0x5233c8=_0x9332a1['setTimeout'](_0x4602cc,_0x63e6a7);
_0x3a0be9['stop']=function(){
_0x9332a1['clearTimeout'](_0x5233c8);

};

});

};
var _0x48074=_0x2581eb['createElement']('input'),_0x17cab0=_0x2581eb['createElement']('select')['appendChild'](_0x2581eb['createElement']('option'));
_0x48074['type']='checkbox',_0x2ad02d['checkOn']=''!==_0x48074['value'],_0x2ad02d['optSelected']=_0x17cab0['selected'],_0x48074=_0x2581eb['createElement']('input'),_0x48074['value']='t',_0x48074['type']='radio',_0x2ad02d['radioValue']='t'===_0x48074['value'];
var _0x52387e,_0x5049d9=_0x24fe96['expr']['attrHandle'];
_0x24fe96['fn']['extend']({
'attr':function(_0x2fc6f8,_0x15a73c){
return _0x3838bb(this,_0x24fe96['attr'],_0x2fc6f8,_0x15a73c,0x1<arguments['length']);

},'removeAttr':function(_0x34174a){
return this['each'](function(){
_0x24fe96['removeAttr'](this,_0x34174a);

});

}
}),_0x24fe96['extend']({
'attr':function(_0x5002c0,_0x31ef0d,_0x3aab5f){
var _0x423363,_0x1618a1,_0x6d05c6=_0x5002c0['nodeType'];
if(0x3!==_0x6d05c6&&0x8!==_0x6d05c6&&0x2!==_0x6d05c6)return'undefined'==typeof _0x5002c0['getAttribute']?_0x24fe96['prop'](_0x5002c0,_0x31ef0d,_0x3aab5f):(0x1===_0x6d05c6&&_0x24fe96['isXMLDoc'](_0x5002c0)||(_0x1618a1=_0x24fe96['attrHooks'][_0x31ef0d['toLowerCase']()]||(_0x24fe96['expr']['match']['bool']['test'](_0x31ef0d)?_0x52387e:void 0x0)),void 0x0!==_0x3aab5f?null===_0x3aab5f?void _0x24fe96['removeAttr'](_0x5002c0,_0x31ef0d):_0x1618a1&&'set'in _0x1618a1&&void 0x0!==(_0x423363=_0x1618a1['set'](_0x5002c0,_0x3aab5f,_0x31ef0d))?_0x423363:(_0x5002c0['setAttribute'](_0x31ef0d,_0x3aab5f+''),_0x3aab5f):_0x1618a1&&'get'in _0x1618a1&&null!==(_0x423363=_0x1618a1['get'](_0x5002c0,_0x31ef0d))?_0x423363:(_0x423363=_0x24fe96['find']['attr'](_0x5002c0,_0x31ef0d),null==_0x423363?void 0x0:_0x423363));

},'attrHooks':{
'type':{
'set':function(_0x287b18,_0xdd65db){
if(!_0x2ad02d['radioValue']&&'radio'===_0xdd65db&&_0x5d58e5(_0x287b18,'input')){
var _0x43c74f=_0x287b18['value'];
return _0x287b18['setAttribute']('type',_0xdd65db),_0x43c74f&&(_0x287b18['value']=_0x43c74f),_0xdd65db;

}
}
}
},'removeAttr':function(_0x10e636,_0x1d124f){
var _0xc06146,_0x53fc88=0x0,_0x2298fd=_0x1d124f&&_0x1d124f['match'](_0x1e658b);
if(_0x2298fd&&0x1===_0x10e636['nodeType']){
for(;
_0xc06146=_0x2298fd[_0x53fc88++];
)_0x10e636['removeAttribute'](_0xc06146);

}
}
}),_0x52387e={
'set':function(_0x245a72,_0x1e133b,_0x5f44f0){
return!0x1===_0x1e133b?_0x24fe96['removeAttr'](_0x245a72,_0x5f44f0):_0x245a72['setAttribute'](_0x5f44f0,_0x5f44f0),_0x5f44f0;

}
},_0x24fe96['each'](_0x24fe96['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x591ca7,_0x1db917){
var _0x1d20b6=_0x5049d9[_0x1db917]||_0x24fe96['find']['attr'];
_0x5049d9[_0x1db917]=function(_0x231cd1,_0x192d03,_0x191d67){
var _0x13415f,_0x27eabb,_0x3a1203=_0x192d03['toLowerCase']();
return _0x191d67||(_0x27eabb=_0x5049d9[_0x3a1203],_0x5049d9[_0x3a1203]=_0x13415f,_0x13415f=null!=_0x1d20b6(_0x231cd1,_0x192d03,_0x191d67)?_0x3a1203:null,_0x5049d9[_0x3a1203]=_0x27eabb),_0x13415f;

};

});
var _0x23eb5b=/^(?:input|select|textarea|button)$/i,_0x339885=/^(?:a|area)$/i;
_0x24fe96['fn']['extend']({
'prop':function(_0x16f217,_0x5e8037){
return _0x3838bb(this,_0x24fe96['prop'],_0x16f217,_0x5e8037,0x1<arguments['length']);

},'removeProp':function(_0x5f4c07){
return this['each'](function(){
delete this[_0x24fe96['propFix'][_0x5f4c07]||_0x5f4c07];

});

}
}),_0x24fe96['extend']({
'prop':function(_0x4f5afa,_0x33dc6b,_0x50cb49){
var _0x486df8,_0x958306,_0x92bf76=_0x4f5afa['nodeType'];
if(0x3!==_0x92bf76&&0x8!==_0x92bf76&&0x2!==_0x92bf76)return 0x1===_0x92bf76&&_0x24fe96['isXMLDoc'](_0x4f5afa)||(_0x33dc6b=_0x24fe96['propFix'][_0x33dc6b]||_0x33dc6b,_0x958306=_0x24fe96['propHooks'][_0x33dc6b]),void 0x0!==_0x50cb49?_0x958306&&'set'in _0x958306&&void 0x0!==(_0x486df8=_0x958306['set'](_0x4f5afa,_0x50cb49,_0x33dc6b))?_0x486df8:_0x4f5afa[_0x33dc6b]=_0x50cb49:_0x958306&&'get'in _0x958306&&null!==(_0x486df8=_0x958306['get'](_0x4f5afa,_0x33dc6b))?_0x486df8:_0x4f5afa[_0x33dc6b];

},'propHooks':{
'tabIndex':{
'get':function(_0x3cab76){
var _0x5704bc=_0x24fe96['find']['attr'](_0x3cab76,'tabindex');
return _0x5704bc?parseInt(_0x5704bc,0xa):_0x23eb5b['test'](_0x3cab76['nodeName'])||_0x339885['test'](_0x3cab76['nodeName'])&&_0x3cab76['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x2ad02d['optSelected']||(_0x24fe96['propHooks']['selected']={
'get':function(_0x506f43){
return _0x506f43=_0x506f43['parentNode'],(_0x506f43&&_0x506f43['parentNode']&&_0x506f43['parentNode']['selectedIndex'],null);

},'set':function(_0x43cd1c){
_0x43cd1c=_0x43cd1c['parentNode'],_0x43cd1c&&(_0x43cd1c['selectedIndex'],_0x43cd1c['parentNode']&&_0x43cd1c['parentNode']['selectedIndex']);

}
}),_0x24fe96['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x24fe96['propFix'][this['toLowerCase']()]=this;

}),_0x24fe96['fn']['extend']({
'addClass':function(_0x344247){
var _0x1227de,_0x186cd5,_0x4472fc,_0x392f54,_0x3f3848,_0x3b62ce,_0xbcdf7c=0x0;
if(_0x24fe96['isFunction'](_0x344247))return this['each'](function(_0x417376){
_0x24fe96(this)['addClass'](_0x344247['call'](this,_0x417376,_0x2ca3fa(this)));

});
if('string'==typeof _0x344247&&_0x344247){
for(_0x1227de=_0x344247['match'](_0x1e658b)||[];
_0x186cd5=this[_0xbcdf7c++];
)if(_0x392f54=_0x2ca3fa(_0x186cd5),_0x4472fc=0x1===_0x186cd5['nodeType']&&'\x20'+_0x4b7a26(_0x392f54)+'\x20'){
for(_0x3b62ce=0x0;
_0x3f3848=_0x1227de[_0x3b62ce++];
)0x0>_0x4472fc['indexOf']('\x20'+_0x3f3848+'\x20')&&(_0x4472fc+=_0x3f3848+'\x20');
_0x4472fc=_0x4b7a26(_0x4472fc),_0x392f54!==_0x4472fc&&_0x186cd5['setAttribute']('class',_0x4472fc);

}
}return this;

},'removeClass':function(_0x273434){
var _0x5057c6,_0x151127,_0x134176,_0x240fc1,_0x1f5f9b,_0x8dab8b,_0x19a73f=0x0;
if(_0x24fe96['isFunction'](_0x273434))return this['each'](function(_0x50b58c){
_0x24fe96(this)['removeClass'](_0x273434['call'](this,_0x50b58c,_0x2ca3fa(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x273434&&_0x273434){
for(_0x5057c6=_0x273434['match'](_0x1e658b)||[];
_0x151127=this[_0x19a73f++];
)if(_0x240fc1=_0x2ca3fa(_0x151127),_0x134176=0x1===_0x151127['nodeType']&&'\x20'+_0x4b7a26(_0x240fc1)+'\x20'){
for(_0x8dab8b=0x0;
_0x1f5f9b=_0x5057c6[_0x8dab8b++];
)for(;
-0x1<_0x134176['indexOf']('\x20'+_0x1f5f9b+'\x20');
)_0x134176=_0x134176['replace']('\x20'+_0x1f5f9b+'\x20','\x20');
_0x134176=_0x4b7a26(_0x134176),_0x240fc1!==_0x134176&&_0x151127['setAttribute']('class',_0x134176);

}
}return this;

},'toggleClass':function(_0x5795f8,_0x40134f){
var _0x4ecd54=typeof _0x5795f8;
return'boolean'==typeof _0x40134f&&'string'===_0x4ecd54?_0x40134f?this['addClass'](_0x5795f8):this['removeClass'](_0x5795f8):_0x24fe96['isFunction'](_0x5795f8)?this['each'](function(_0x2bdf3b){
_0x24fe96(this)['toggleClass'](_0x5795f8['call'](this,_0x2bdf3b,_0x2ca3fa(this),_0x40134f),_0x40134f);

}):this['each'](function(){
var _0x19929d,_0x51d828,_0x1931ee,_0x4d75e5;
if('string'===_0x4ecd54){
_0x51d828=0x0,_0x1931ee=_0x24fe96(this);
for(_0x4d75e5=_0x5795f8['match'](_0x1e658b)||[];
_0x19929d=_0x4d75e5[_0x51d828++];
)_0x1931ee['hasClass'](_0x19929d)?_0x1931ee['removeClass'](_0x19929d):_0x1931ee['addClass'](_0x19929d);

}else void 0x0!==_0x5795f8&&'boolean'!==_0x4ecd54||(_0x19929d=_0x2ca3fa(this),_0x19929d&&_0x12a557['set'](this,'__className__',_0x19929d),this['setAttribute']&&this['setAttribute']('class',_0x19929d||!0x1===_0x5795f8?'':_0x12a557['get'](this,'__className__')||''));

});

},'hasClass':function(_0x4f3399){
var _0x21956e,_0x37bc5b=0x0;
for(_0x4f3399='\x20'+_0x4f3399+'\x20';
_0x21956e=this[_0x37bc5b++];
)if(0x1===_0x21956e['nodeType']&&-0x1<('\x20'+_0x4b7a26(_0x2ca3fa(_0x21956e))+'\x20')['indexOf'](_0x4f3399))return!0x0;
return!0x1;

}
});
var _0x780ae=/\r/g;
_0x24fe96['fn']['extend']({
'val':function(_0x1f8e94){
var _0x22cf68,_0x4962bf,_0xacc6,_0x541606=this[0x0];
if(arguments['length'])return _0xacc6=_0x24fe96['isFunction'](_0x1f8e94),this['each'](function(_0x5c5980){
var _0x338dfe;
0x1===this['nodeType']&&(_0x338dfe=_0xacc6?_0x1f8e94['call'](this,_0x5c5980,_0x24fe96(this)['val']()):_0x1f8e94,null==_0x338dfe?_0x338dfe='':'number'==typeof _0x338dfe?_0x338dfe+='':Array['isArray'](_0x338dfe)&&(_0x338dfe=_0x24fe96['map'](_0x338dfe,function(_0x44cae5){
return null==_0x44cae5?'':_0x44cae5+'';

})),_0x22cf68=_0x24fe96['valHooks'][this['type']]||_0x24fe96['valHooks'][this['nodeName']['toLowerCase']()],_0x22cf68&&'set'in _0x22cf68&&void 0x0!==_0x22cf68['set'](this,_0x338dfe,'value')||(this['value']=_0x338dfe));

});
if(_0x541606)return _0x22cf68=_0x24fe96['valHooks'][_0x541606['type']]||_0x24fe96['valHooks'][_0x541606['nodeName']['toLowerCase']()],_0x22cf68&&'get'in _0x22cf68&&void 0x0!==(_0x4962bf=_0x22cf68['get'](_0x541606,'value'))?_0x4962bf:(_0x4962bf=_0x541606['value'],'string'==typeof _0x4962bf?_0x4962bf['replace'](_0x780ae,''):null==_0x4962bf?'':_0x4962bf);

}
}),_0x24fe96['extend']({
'valHooks':{
'option':{
'get':function(_0x4ba5fa){
var _0x5d68e1=_0x24fe96['find']['attr'](_0x4ba5fa,'value');
return null!=_0x5d68e1?_0x5d68e1:_0x4b7a26(_0x24fe96['text'](_0x4ba5fa));

}
},'select':{
'get':function(_0x50b50f){
var _0x54a704,_0x2c6cdc,_0x41251c=_0x50b50f['options'],_0x3ecc04=_0x50b50f['selectedIndex'],_0x894e02='select-one'===_0x50b50f['type'],_0x67db38=_0x894e02?null:[],_0xd2c94c=_0x894e02?_0x3ecc04+0x1:_0x41251c['length'];
for(_0x2c6cdc=0x0>_0x3ecc04?_0xd2c94c:_0x894e02?_0x3ecc04:0x0;
_0x2c6cdc<_0xd2c94c;
_0x2c6cdc++)if(_0x54a704=_0x41251c[_0x2c6cdc],(_0x54a704['selected']||_0x2c6cdc===_0x3ecc04)&&!_0x54a704['disabled']&&(!_0x54a704['parentNode']['disabled']||!_0x5d58e5(_0x54a704['parentNode'],'optgroup'))){
if(_0x50b50f=_0x24fe96(_0x54a704)['val'](),_0x894e02)return _0x50b50f;
_0x67db38['push'](_0x50b50f);

}return _0x67db38;

},'set':function(_0x32af57,_0x58f1e8){
for(var _0x1f7712,_0x1ca93d,_0x475b85=_0x32af57['options'],_0x4d5789=_0x24fe96['makeArray'](_0x58f1e8),_0x262a3a=_0x475b85['length'];
_0x262a3a--;
)_0x1ca93d=_0x475b85[_0x262a3a],(_0x1ca93d['selected']=-0x1<_0x24fe96['inArray'](_0x24fe96['valHooks']['option']['get'](_0x1ca93d),_0x4d5789))&&(_0x1f7712=!0x0);
return _0x1f7712||(_0x32af57['selectedIndex']=-0x1),_0x4d5789;

}
}
}
}),_0x24fe96['each'](['radio','checkbox'],function(){
_0x24fe96['valHooks'][this]={
'set':function(_0x551a5a,_0x1255a1){
if(Array['isArray'](_0x1255a1))return _0x551a5a['checked']=-0x1<_0x24fe96['inArray'](_0x24fe96(_0x551a5a)['val'](),_0x1255a1);

}
},_0x2ad02d['checkOn']||(_0x24fe96['valHooks'][this]['get']=function(_0x516b9d){
return null===_0x516b9d['getAttribute']('value')?'on':_0x516b9d['value'];

});

});
var _0x1808b3=/^(?:focusinfocus|focusoutblur)$/;
_0x24fe96['extend'](_0x24fe96['event'],{
'trigger':function(_0x490671,_0x60b77d,_0x2e5777,_0x5ea177){
var _0x2e96d3,_0x1092c8,_0x39f91a,_0x2268e9,_0x9bb63a,_0x57c13b,_0x5952a0,_0x1f3aa5=[_0x2e5777||_0x2581eb],_0x47e98f=_0x22ac01['call'](_0x490671,'type')?_0x490671['type']:_0x490671;
_0x2e96d3=_0x22ac01['call'](_0x490671,'namespace')?_0x490671['namespace']['split']('.'):[];
if(_0x1092c8=_0x39f91a=_0x2e5777=_0x2e5777||_0x2581eb,0x3!==_0x2e5777['nodeType']&&0x8!==_0x2e5777['nodeType']&&!_0x1808b3['test'](_0x47e98f+_0x24fe96['event']['triggered'])&&(-0x1<_0x47e98f['indexOf']('.')&&(_0x2e96d3=_0x47e98f['split']('.'),_0x47e98f=_0x2e96d3['shift'](),_0x2e96d3['sort']()),_0x9bb63a=0x0>_0x47e98f['indexOf'](':')&&'on'+_0x47e98f,_0x490671=_0x490671[_0x24fe96['expando']]?_0x490671:new _0x24fe96['Event'](_0x47e98f,'object'==typeof _0x490671&&_0x490671),_0x490671['isTrigger']=_0x5ea177?0x2:0x3,_0x490671['namespace']=_0x2e96d3['join']('.'),_0x490671['rnamespace']=_0x490671['namespace']?RegExp('(^|\x5c.)'+_0x2e96d3['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x490671['result']=void 0x0,_0x490671['target']||(_0x490671['target']=_0x2e5777),_0x60b77d=null==_0x60b77d?[_0x490671]:_0x24fe96['makeArray'](_0x60b77d,[_0x490671]),_0x5952a0=_0x24fe96['event']['special'][_0x47e98f]||{

},_0x5ea177||!_0x5952a0['trigger']||!0x1!==_0x5952a0['trigger']['apply'](_0x2e5777,_0x60b77d))){
if(!_0x5ea177&&!_0x5952a0['noBubble']&&!_0x24fe96['isWindow'](_0x2e5777)){
_0x2268e9=_0x5952a0['delegateType']||_0x47e98f;
for(_0x1808b3['test'](_0x2268e9+_0x47e98f)||(_0x1092c8=_0x1092c8['parentNode']);
_0x1092c8;
_0x1092c8=_0x1092c8['parentNode'])_0x1f3aa5['push'](_0x1092c8),_0x39f91a=_0x1092c8;
_0x39f91a===(_0x2e5777['ownerDocument']||_0x2581eb)&&_0x1f3aa5['push'](_0x39f91a['defaultView']||_0x39f91a['parentWindow']||_0x9332a1);

}for(_0x2e96d3=0x0;
(_0x1092c8=_0x1f3aa5[_0x2e96d3++])&&!_0x490671['isPropagationStopped']();
)_0x490671['type']=0x1<_0x2e96d3?_0x2268e9:_0x5952a0['bindType']||_0x47e98f,(_0x57c13b=(_0x12a557['get'](_0x1092c8,'events')||{

})[_0x490671['type']]&&_0x12a557['get'](_0x1092c8,'handle'))&&_0x57c13b['apply'](_0x1092c8,_0x60b77d),(_0x57c13b=_0x9bb63a&&_0x1092c8[_0x9bb63a])&&_0x57c13b['apply']&&_0x5c5ec2(_0x1092c8)&&(_0x490671['result']=_0x57c13b['apply'](_0x1092c8,_0x60b77d),!0x1===_0x490671['result']&&_0x490671['preventDefault']());
return _0x490671['type']=_0x47e98f,_0x5ea177||_0x490671['isDefaultPrevented']()||_0x5952a0['_default']&&!0x1!==_0x5952a0['_default']['apply'](_0x1f3aa5['pop'](),_0x60b77d)||!_0x5c5ec2(_0x2e5777)||_0x9bb63a&&_0x24fe96['isFunction'](_0x2e5777[_0x47e98f])&&!_0x24fe96['isWindow'](_0x2e5777)&&(_0x39f91a=_0x2e5777[_0x9bb63a],_0x39f91a&&(_0x2e5777[_0x9bb63a]=null),_0x24fe96['event']['triggered']=_0x47e98f,_0x2e5777[_0x47e98f](),_0x24fe96['event']['triggered']=void 0x0,_0x39f91a&&(_0x2e5777[_0x9bb63a]=_0x39f91a)),_0x490671['result'];

}
},'simulate':function(_0x3b6c02,_0x1c6fce,_0x4a495f){
_0x3b6c02=_0x24fe96['extend'](new _0x24fe96['Event'](),_0x4a495f,{
'type':_0x3b6c02,'isSimulated':!0x0
}),_0x24fe96['event']['trigger'](_0x3b6c02,null,_0x1c6fce);

}
}),_0x24fe96['fn']['extend']({
'trigger':function(_0x39b48b,_0x244885){
return this['each'](function(){
_0x24fe96['event']['trigger'](_0x39b48b,_0x244885,this);

});

},'triggerHandler':function(_0x580339,_0x5d212f){
var _0x126398=this[0x0];
if(_0x126398)return _0x24fe96['event']['trigger'](_0x580339,_0x5d212f,_0x126398,!0x0);

}
}),_0x24fe96['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x18382e,_0x8370b9){
_0x24fe96['fn'][_0x8370b9]=function(_0x5dfeca,_0x15f875){
return 0x0<arguments['length']?this['on'](_0x8370b9,null,_0x5dfeca,_0x15f875):this['trigger'](_0x8370b9);

};

}),_0x24fe96['fn']['extend']({
'hover':function(_0xa87aa3,_0x4f12b0){
return this['mouseenter'](_0xa87aa3)['mouseleave'](_0x4f12b0||_0xa87aa3);

}
}),_0x2ad02d['focusin']='onfocusin'in _0x9332a1,_0x2ad02d['focusin']||_0x24fe96['each']({
'focus':'focusin','blur':'focusout'
},function(_0x418b17,_0x1490fd){
var _0x16b8e8=function(_0xbfa36d){
_0x24fe96['event']['simulate'](_0x1490fd,_0xbfa36d['target'],_0x24fe96['event']['fix'](_0xbfa36d));

};
_0x24fe96['event']['special'][_0x1490fd]={
'setup':function(){
var _0xbc6486=this['ownerDocument']||this,_0x4a18c4=_0x12a557['access'](_0xbc6486,_0x1490fd);
_0x4a18c4||_0xbc6486['addEventListener'](_0x418b17,_0x16b8e8,!0x0),_0x12a557['access'](_0xbc6486,_0x1490fd,(_0x4a18c4||0x0)+0x1);

},'teardown':function(){
var _0x32502e=this['ownerDocument']||this,_0x3c0240=_0x12a557['access'](_0x32502e,_0x1490fd)-0x1;
_0x3c0240?_0x12a557['access'](_0x32502e,_0x1490fd,_0x3c0240):(_0x32502e['removeEventListener'](_0x418b17,_0x16b8e8,!0x0),_0x12a557['remove'](_0x32502e,_0x1490fd));

}
};

});
var _0x4e690f=_0x9332a1['location'],_0x348a21=_0x24fe96['now'](),_0x4c72f8=/\?/;
_0x24fe96['parseXML']=function(_0x40a01e){
var _0x431986;
if(!_0x40a01e||'string'!=typeof _0x40a01e)return null;
try{
_0x431986=new _0x9332a1['DOMParser']()['parseFromString'](_0x40a01e,'text/xml');

}catch(_0x41fd78){
_0x431986=void 0x0;

}return _0x431986&&!_0x431986['getElementsByTagName']('parsererror')['length']||_0x24fe96['error']('Invalid\x20XML:\x20'+_0x40a01e),_0x431986;

};
var _0x3913cd=/\[\]$/,_0x335f9d=/\r?\n/g,_0x15fdd7=/^(?:submit|button|image|reset|file)$/i,_0x5e64f9=/^(?:input|select|textarea|keygen)/i;
_0x24fe96['param']=function(_0x2c0e87,_0x501916){
var _0x315cc2,_0x33ee37=[],_0x1947a2=function(_0x4db694,_0x152602){
var _0x6aea0a=_0x24fe96['isFunction'](_0x152602)?_0x152602():_0x152602;
_0x33ee37[_0x33ee37['length']]=encodeURIComponent(_0x4db694)+'='+encodeURIComponent(null==_0x6aea0a?'':_0x6aea0a);

};
if(Array['isArray'](_0x2c0e87)||_0x2c0e87['jquery']&&!_0x24fe96['isPlainObject'](_0x2c0e87))_0x24fe96['each'](_0x2c0e87,function(){
_0x1947a2(this['name'],this['value']);

});
else{
for(_0x315cc2 in _0x2c0e87)_0x10d2a2(_0x315cc2,_0x2c0e87[_0x315cc2],_0x501916,_0x1947a2);

}return _0x33ee37['join']('&');

},_0x24fe96['fn']['extend']({
'serialize':function(){
return _0x24fe96['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x16370d=_0x24fe96['prop'](this,'elements');
return _0x16370d?_0x24fe96['makeArray'](_0x16370d):this;

})['filter'](function(){
var _0x2653db=this['type'];
return this['name']&&!_0x24fe96(this)['is'](':disabled')&&_0x5e64f9['test'](this['nodeName'])&&!_0x15fdd7['test'](_0x2653db)&&(this['checked']||!_0x4101f9['test'](_0x2653db));

})['map'](function(_0x2f0d73,_0x42a097){
var _0x157c9c=_0x24fe96(this)['val']();
return null==_0x157c9c?null:Array['isArray'](_0x157c9c)?_0x24fe96['map'](_0x157c9c,function(_0x1d1192){
return{
'name':_0x42a097['name'],'value':_0x1d1192['replace'](_0x335f9d,'\x0d\x0a')
};

}):{
'name':_0x42a097['name'],'value':_0x157c9c['replace'](_0x335f9d,'\x0d\x0a')
};

})['get']();

}
});
var _0x5d522a=/%20/g,_0x1a1cdf=/#.*$/,_0x261b0c=/([?&])_=[^&]*/,_0x533b01=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x1bf01d=/^(?:GET|HEAD)$/,_0x18e62a=/^\/\//,_0x5109af={

},_0x1343f1={

},_0x30e238='*/'['concat']('*'),_0x4b4a3c=_0x2581eb['createElement']('a');
_0x4b4a3c['href']=_0x4e690f['href'],_0x24fe96['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x4e690f['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x4e690f['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x30e238,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x24fe96['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x2af9c5,_0x407eec){
return _0x407eec?_0xdfe2ac(_0xdfe2ac(_0x2af9c5,_0x24fe96['ajaxSettings']),_0x407eec):_0xdfe2ac(_0x24fe96['ajaxSettings'],_0x2af9c5);

},'ajaxPrefilter':_0x3e38b8(_0x5109af),'ajaxTransport':_0x3e38b8(_0x1343f1),'ajax':function(_0x6ee8c5,_0x479649){
function _0x54bb24(_0x17e308,_0xb54be4,_0x4823c1,_0x1467d0){
var _0x346ad2,_0x1b0598,_0x433dd7,_0x48b68b,_0x331ff0=_0xb54be4;
if(!_0x571ab7){
_0x571ab7=!0x0,_0x3f5b87&&_0x9332a1['clearTimeout'](_0x3f5b87),_0x4e6c44=void 0x0,_0x30a9db=_0x1467d0||'',_0x119f3f['readyState']=0x0<_0x17e308?0x4:0x0,_0x1467d0=0xc8<=_0x17e308&&0x12c>_0x17e308||0x130===_0x17e308;
if(_0x4823c1){
_0x433dd7=_0x83b6d9;
for(var _0x2e1aa8=_0x119f3f,_0x84d9e0,_0x43acdb,_0x36c8ab,_0x146a2e,_0x3c2c27=_0x433dd7['contents'],_0x1c918d=_0x433dd7['dataTypes'];
'*'===_0x1c918d[0x0];
)_0x1c918d['shift'](),void 0x0===_0x84d9e0&&(_0x84d9e0=_0x433dd7['mimeType']||_0x2e1aa8['getResponseHeader']('Content-Type'));
if(_0x84d9e0){
for(_0x43acdb in _0x3c2c27)if(_0x3c2c27[_0x43acdb]&&_0x3c2c27[_0x43acdb]['test'](_0x84d9e0)){
_0x1c918d['unshift'](_0x43acdb);
break;

}
}if(_0x1c918d[0x0]in _0x4823c1)_0x36c8ab=_0x1c918d[0x0];
else{
for(_0x43acdb in _0x4823c1){
if(!_0x1c918d[0x0]||_0x433dd7['converters'][_0x43acdb+'\x20'+_0x1c918d[0x0]]){
_0x36c8ab=_0x43acdb;
break;

}_0x146a2e||(_0x146a2e=_0x43acdb);

}_0x36c8ab=_0x36c8ab||_0x146a2e;

}_0x433dd7=_0x4823c1=_0x36c8ab?(_0x36c8ab!==_0x1c918d[0x0]&&_0x1c918d['unshift'](_0x36c8ab),_0x4823c1[_0x36c8ab]):void 0x0;

}var _0x3a206a;
_0x14edf9:{
_0x4823c1=_0x83b6d9,_0x84d9e0=_0x433dd7,_0x43acdb=_0x119f3f,_0x36c8ab=_0x1467d0;
var _0x499f9b,_0x9bb2d5,_0x146408;
_0x433dd7={

},_0x2e1aa8=_0x4823c1['dataTypes']['slice']();
if(_0x2e1aa8[0x1]){
for(_0x499f9b in _0x4823c1['converters'])_0x433dd7[_0x499f9b['toLowerCase']()]=_0x4823c1['converters'][_0x499f9b];

}for(_0x146a2e=_0x2e1aa8['shift']();
_0x146a2e;
)if(_0x4823c1['responseFields'][_0x146a2e]&&(_0x43acdb[_0x4823c1['responseFields'][_0x146a2e]]=_0x84d9e0),!_0x146408&&_0x36c8ab&&_0x4823c1['dataFilter']&&(_0x84d9e0=_0x4823c1['dataFilter'](_0x84d9e0,_0x4823c1['dataType'])),_0x146408=_0x146a2e,_0x146a2e=_0x2e1aa8['shift']()){
if('*'===_0x146a2e)_0x146a2e=_0x146408;
else{
if('*'!==_0x146408&&_0x146408!==_0x146a2e){
if(_0x499f9b=_0x433dd7[_0x146408+'\x20'+_0x146a2e]||_0x433dd7['*\x20'+_0x146a2e],!_0x499f9b){
for(_0x3a206a in _0x433dd7)if(_0x9bb2d5=_0x3a206a['split']('\x20'),_0x9bb2d5[0x1]===_0x146a2e&&(_0x499f9b=_0x433dd7[_0x146408+'\x20'+_0x9bb2d5[0x0]]||_0x433dd7['*\x20'+_0x9bb2d5[0x0]])){
!0x0===_0x499f9b?_0x499f9b=_0x433dd7[_0x3a206a]:!0x0!==_0x433dd7[_0x3a206a]&&(_0x146a2e=_0x9bb2d5[0x0],_0x2e1aa8['unshift'](_0x9bb2d5[0x1]));
break;

}
}if(!0x0!==_0x499f9b){
if(_0x499f9b&&_0x4823c1['throws'])_0x84d9e0=_0x499f9b(_0x84d9e0);
else try{
_0x84d9e0=_0x499f9b(_0x84d9e0);

}catch(_0x657138){
_0x3a206a={
'state':'parsererror','error':_0x499f9b?_0x657138:'No\x20conversion\x20from\x20'+_0x146408+'\x20to\x20'+_0x146a2e
};
break _0x14edf9;

}
}
}
}
}_0x3a206a={
'state':'success','data':_0x84d9e0
};

}_0x433dd7=_0x3a206a,_0x1467d0?(_0x83b6d9['ifModified']&&(_0x48b68b=_0x119f3f['getResponseHeader']('Last-Modified'),_0x48b68b&&(_0x24fe96['lastModified'][_0x1ea188]=_0x48b68b),_0x48b68b=_0x119f3f['getResponseHeader']('etag'),_0x48b68b&&(_0x24fe96['etag'][_0x1ea188]=_0x48b68b)),0xcc===_0x17e308||'HEAD'===_0x83b6d9['type']?_0x331ff0='nocontent':0x130===_0x17e308?_0x331ff0='notmodified':(_0x331ff0=_0x433dd7['state'],_0x346ad2=_0x433dd7['data'],_0x1b0598=_0x433dd7['error'],_0x1467d0=!_0x1b0598)):(_0x1b0598=_0x331ff0,!_0x17e308&&_0x331ff0||(_0x331ff0='error',0x0>_0x17e308&&(_0x17e308=0x0))),_0x119f3f['status']=_0x17e308,_0x119f3f['statusText']=(_0xb54be4||_0x331ff0)+'',_0x1467d0?_0x3f2973['resolveWith'](_0x4716d4,[_0x346ad2,_0x331ff0,_0x119f3f]):_0x3f2973['rejectWith'](_0x4716d4,[_0x119f3f,_0x331ff0,_0x1b0598]),_0x119f3f['statusCode'](_0x371229),_0x371229=void 0x0,_0x2c790e&&_0x1026b8['trigger'](_0x1467d0?'ajaxSuccess':'ajaxError',[_0x119f3f,_0x83b6d9,_0x1467d0?_0x346ad2:_0x1b0598]),_0x127783['fireWith'](_0x4716d4,[_0x119f3f,_0x331ff0]),_0x2c790e&&(_0x1026b8['trigger']('ajaxComplete',[_0x119f3f,_0x83b6d9]),--_0x24fe96['active']||_0x24fe96['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x6ee8c5&&(_0x479649=_0x6ee8c5,_0x6ee8c5=void 0x0),_0x479649=_0x479649||{

};
var _0x4e6c44,_0x1ea188,_0x30a9db,_0x33cebf,_0x3f5b87,_0x457156,_0x571ab7,_0x2c790e,_0x3ff3a1,_0x476ecf,_0x83b6d9=_0x24fe96['ajaxSetup']({

},_0x479649),_0x4716d4=_0x83b6d9['context']||_0x83b6d9,_0x1026b8=_0x83b6d9['context']&&(_0x4716d4['nodeType']||_0x4716d4['jquery'])?_0x24fe96(_0x4716d4):_0x24fe96['event'],_0x3f2973=_0x24fe96['Deferred'](),_0x127783=_0x24fe96['Callbacks']('once\x20memory'),_0x371229=_0x83b6d9['statusCode']||{

},_0x3a60ec={

},_0x25af12={

},_0x222024='canceled',_0x119f3f={
'readyState':0x0,'getResponseHeader':function(_0x40604f){
var _0x29a125;
if(_0x571ab7){
if(!_0x33cebf){
for(_0x33cebf={

};
_0x29a125=_0x533b01['exec'](_0x30a9db);
)_0x33cebf[_0x29a125[0x1]['toLowerCase']()]=_0x29a125[0x2];

}_0x29a125=_0x33cebf[_0x40604f['toLowerCase']()];

}return null==_0x29a125?null:_0x29a125;

},'getAllResponseHeaders':function(){
return _0x571ab7?_0x30a9db:null;

},'setRequestHeader':function(_0x4dc602,_0x126049){
return null==_0x571ab7&&(_0x4dc602=_0x25af12[_0x4dc602['toLowerCase']()]=_0x25af12[_0x4dc602['toLowerCase']()]||_0x4dc602,_0x3a60ec[_0x4dc602]=_0x126049),this;

},'overrideMimeType':function(_0x47658e){
return null==_0x571ab7&&(_0x83b6d9['mimeType']=_0x47658e),this;

},'statusCode':function(_0x29083d){
var _0x23bec4;
if(_0x29083d){
if(_0x571ab7)_0x119f3f['always'](_0x29083d[_0x119f3f['status']]);
else{
for(_0x23bec4 in _0x29083d)_0x371229[_0x23bec4]=[_0x371229[_0x23bec4],_0x29083d[_0x23bec4]];

}
}return this;

},'abort':function(_0x274aa4){
return _0x274aa4=_0x274aa4||_0x222024,(_0x4e6c44&&_0x4e6c44['abort'](_0x274aa4),_0x54bb24(0x0,_0x274aa4),this);

}
};
if(_0x3f2973['promise'](_0x119f3f),_0x83b6d9['url']=((_0x6ee8c5||_0x83b6d9['url']||_0x4e690f['href'])+'')['replace'](_0x18e62a,_0x4e690f['protocol']+'//'),_0x83b6d9['type']=_0x479649['method']||_0x479649['type']||_0x83b6d9['method']||_0x83b6d9['type'],_0x83b6d9['dataTypes']=(_0x83b6d9['dataType']||'*')['toLowerCase']()['match'](_0x1e658b)||[''],null==_0x83b6d9['crossDomain']){
_0x457156=_0x2581eb['createElement']('a');
try{
_0x457156['href']=_0x83b6d9['url'],_0x457156['href']=_0x457156['href'],_0x83b6d9['crossDomain']=_0x4b4a3c['protocol']+'//'+_0x4b4a3c['host']!=_0x457156['protocol']+'//'+_0x457156['host'];

}catch(_0x14289a){
_0x83b6d9['crossDomain']=!0x0;

}
}if(_0x83b6d9['data']&&_0x83b6d9['processData']&&'string'!=typeof _0x83b6d9['data']&&(_0x83b6d9['data']=_0x24fe96['param'](_0x83b6d9['data'],_0x83b6d9['traditional'])),_0x3685c9(_0x5109af,_0x83b6d9,_0x479649,_0x119f3f),_0x571ab7)return _0x119f3f;
(_0x2c790e=_0x24fe96['event']&&_0x83b6d9['global'])&&0x0===_0x24fe96['active']++&&_0x24fe96['event']['trigger']('ajaxStart'),_0x83b6d9['type']=_0x83b6d9['type']['toUpperCase'](),_0x83b6d9['hasContent']=!_0x1bf01d['test'](_0x83b6d9['type']),_0x1ea188=_0x83b6d9['url']['replace'](_0x1a1cdf,''),_0x83b6d9['hasContent']?_0x83b6d9['data']&&_0x83b6d9['processData']&&0x0===(_0x83b6d9['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x83b6d9['data']=_0x83b6d9['data']['replace'](_0x5d522a,'+')):(_0x476ecf=_0x83b6d9['url']['slice'](_0x1ea188['length']),_0x83b6d9['data']&&(_0x1ea188+=(_0x4c72f8['test'](_0x1ea188)?'&':'?')+_0x83b6d9['data'],delete _0x83b6d9['data']),!0x1===_0x83b6d9['cache']&&(_0x1ea188=_0x1ea188['replace'](_0x261b0c,'$1'),_0x476ecf=(_0x4c72f8['test'](_0x1ea188)?'&':'?')+'_='+_0x348a21++ +_0x476ecf),_0x83b6d9['url']=_0x1ea188+_0x476ecf),_0x83b6d9['ifModified']&&(_0x24fe96['lastModified'][_0x1ea188]&&_0x119f3f['setRequestHeader']('If-Modified-Since',_0x24fe96['lastModified'][_0x1ea188]),_0x24fe96['etag'][_0x1ea188]&&_0x119f3f['setRequestHeader']('If-None-Match',_0x24fe96['etag'][_0x1ea188])),(_0x83b6d9['data']&&_0x83b6d9['hasContent']&&!0x1!==_0x83b6d9['contentType']||_0x479649['contentType'])&&_0x119f3f['setRequestHeader']('Content-Type',_0x83b6d9['contentType']),_0x119f3f['setRequestHeader']('Accept',_0x83b6d9['dataTypes'][0x0]&&_0x83b6d9['accepts'][_0x83b6d9['dataTypes'][0x0]]?_0x83b6d9['accepts'][_0x83b6d9['dataTypes'][0x0]]+('*'!==_0x83b6d9['dataTypes'][0x0]?',\x20'+_0x30e238+';
\x20q=0.01':''):_0x83b6d9['accepts']['*']);
for(_0x3ff3a1 in _0x83b6d9['headers'])_0x119f3f['setRequestHeader'](_0x3ff3a1,_0x83b6d9['headers'][_0x3ff3a1]);
if(_0x83b6d9['beforeSend']&&(!0x1===_0x83b6d9['beforeSend']['call'](_0x4716d4,_0x119f3f,_0x83b6d9)||_0x571ab7))return _0x119f3f['abort']();
if(_0x222024='abort',_0x127783['add'](_0x83b6d9['complete']),_0x119f3f['done'](_0x83b6d9['success']),_0x119f3f['fail'](_0x83b6d9['error']),_0x4e6c44=_0x3685c9(_0x1343f1,_0x83b6d9,_0x479649,_0x119f3f)){
if(_0x119f3f['readyState']=0x1,_0x2c790e&&_0x1026b8['trigger']('ajaxSend',[_0x119f3f,_0x83b6d9]),_0x571ab7)return _0x119f3f;
_0x83b6d9['async']&&0x0<_0x83b6d9['timeout']&&(_0x3f5b87=_0x9332a1['setTimeout'](function(){
_0x119f3f['abort']('timeout');

},_0x83b6d9['timeout']));
try{
_0x571ab7=!0x1,_0x4e6c44['send'](_0x3a60ec,_0x54bb24);

}catch(_0x30a6ea){
if(_0x571ab7)throw _0x30a6ea;
_0x54bb24(-0x1,_0x30a6ea);

}
}else _0x54bb24(-0x1,'No\x20Transport');
return _0x119f3f;

},'getJSON':function(_0x449f77,_0x300de7,_0x1000c6){
return _0x24fe96['get'](_0x449f77,_0x300de7,_0x1000c6,'json');

},'getScript':function(_0x5567ed,_0x34f626){
return _0x24fe96['get'](_0x5567ed,void 0x0,_0x34f626,'script');

}
}),_0x24fe96['each'](['get','post'],function(_0x77459d,_0x1a12aa){
_0x24fe96[_0x1a12aa]=function(_0x4fd89b,_0x3b9c2c,_0xcdaf23,_0x504d75){
return _0x24fe96['isFunction'](_0x3b9c2c)&&(_0x504d75=_0x504d75||_0xcdaf23,_0xcdaf23=_0x3b9c2c,_0x3b9c2c=void 0x0),_0x24fe96['ajax'](_0x24fe96['extend']({
'url':_0x4fd89b,'type':_0x1a12aa,'dataType':_0x504d75,'data':_0x3b9c2c,'success':_0xcdaf23
},_0x24fe96['isPlainObject'](_0x4fd89b)&&_0x4fd89b));

};

}),_0x24fe96['_evalUrl']=function(_0x585d57){
return _0x24fe96['ajax']({
'url':_0x585d57,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x24fe96['fn']['extend']({
'wrapAll':function(_0x4d8344){
var _0x179f92;
return this[0x0]&&(_0x24fe96['isFunction'](_0x4d8344)&&(_0x4d8344=_0x4d8344['call'](this[0x0])),_0x179f92=_0x24fe96(_0x4d8344,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x179f92['insertBefore'](this[0x0]),_0x179f92['map'](function(){
for(var _0x407f04=this;
_0x407f04['firstElementChild'];
)_0x407f04=_0x407f04['firstElementChild'];
return _0x407f04;

})['append'](this)),this;

},'wrapInner':function(_0xdb6323){
return _0x24fe96['isFunction'](_0xdb6323)?this['each'](function(_0x56dea8){
_0x24fe96(this)['wrapInner'](_0xdb6323['call'](this,_0x56dea8));

}):this['each'](function(){
var _0x140972=_0x24fe96(this),_0x3393ae=_0x140972['contents']();
_0x3393ae['length']?_0x3393ae['wrapAll'](_0xdb6323):_0x140972['append'](_0xdb6323);

});

},'wrap':function(_0x21e8ec){
var _0x366ec3=_0x24fe96['isFunction'](_0x21e8ec);
return this['each'](function(_0xb89caa){
_0x24fe96(this)['wrapAll'](_0x366ec3?_0x21e8ec['call'](this,_0xb89caa):_0x21e8ec);

});

},'unwrap':function(_0x195529){
return this['parent'](_0x195529)['not']('body')['each'](function(){
_0x24fe96(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x24fe96['expr']['pseudos']['hidden']=function(_0x19b083){
return!_0x24fe96['expr']['pseudos']['visible'](_0x19b083);

},_0x24fe96['expr']['pseudos']['visible']=function(_0x1c970b){
return!(!_0x1c970b['offsetWidth']&&!_0x1c970b['offsetHeight']&&!_0x1c970b['getClientRects']()['length']);

},_0x24fe96['ajaxSettings']['xhr']=function(){
try{
return new _0x9332a1['XMLHttpRequest']();

}catch(_0x1aa649){

}
};
var _0x33b87d={
'0':0xc8,0x4c7:0xcc
},_0x177793=_0x24fe96['ajaxSettings']['xhr']();
_0x2ad02d['cors']=!!_0x177793&&'withCredentials'in _0x177793,_0x2ad02d['ajax']=_0x177793=!!_0x177793,_0x24fe96['ajaxTransport'](function(_0x3f5016){
var _0x461f7f,_0x4c2e3f;
if(_0x2ad02d['cors']||_0x177793&&!_0x3f5016['crossDomain'])return{
'send':function(_0x5f17dd,_0x3e88ca){
var _0x4ed1bc,_0x5ba719=_0x3f5016['xhr']();
if(_0x5ba719['open'](_0x3f5016['type'],_0x3f5016['url'],_0x3f5016['async'],_0x3f5016['username'],_0x3f5016['password']),_0x3f5016['xhrFields']){
for(_0x4ed1bc in _0x3f5016['xhrFields'])_0x5ba719[_0x4ed1bc]=_0x3f5016['xhrFields'][_0x4ed1bc];

}_0x3f5016['mimeType']&&_0x5ba719['overrideMimeType']&&_0x5ba719['overrideMimeType'](_0x3f5016['mimeType']),_0x3f5016['crossDomain']||_0x5f17dd['X-Requested-With']||(_0x5f17dd['X-Requested-With']='XMLHttpRequest');
for(_0x4ed1bc in _0x5f17dd)_0x5ba719['setRequestHeader'](_0x4ed1bc,_0x5f17dd[_0x4ed1bc]);
_0x461f7f=function(_0x66b20){
return function(){
_0x461f7f&&(_0x461f7f=_0x4c2e3f=_0x5ba719['onload']=_0x5ba719['onerror']=_0x5ba719['onabort']=_0x5ba719['onreadystatechange']=null,'abort'===_0x66b20?_0x5ba719['abort']():'error'===_0x66b20?'number'!=typeof _0x5ba719['status']?_0x3e88ca(0x0,'error'):_0x3e88ca(_0x5ba719['status'],_0x5ba719['statusText']):_0x3e88ca(_0x33b87d[_0x5ba719['status']]||_0x5ba719['status'],_0x5ba719['statusText'],'text'!==(_0x5ba719['responseType']||'text')||'string'!=typeof _0x5ba719['responseText']?{
'binary':_0x5ba719['response']
}:{
'text':_0x5ba719['responseText']
},_0x5ba719['getAllResponseHeaders']()));

};

},_0x5ba719['onload']=_0x461f7f(),_0x4c2e3f=_0x5ba719['onerror']=_0x461f7f('error'),void 0x0!==_0x5ba719['onabort']?_0x5ba719['onabort']=_0x4c2e3f:_0x5ba719['onreadystatechange']=function(){
0x4===_0x5ba719['readyState']&&_0x9332a1['setTimeout'](function(){
_0x461f7f&&_0x4c2e3f();

});

},_0x461f7f=_0x461f7f('abort');
try{
_0x5ba719['send'](_0x3f5016['hasContent']&&_0x3f5016['data']||null);

}catch(_0x51068e){
if(_0x461f7f)throw _0x51068e;

}
},'abort':function(){
_0x461f7f&&_0x461f7f();

}
};

}),_0x24fe96['ajaxPrefilter'](function(_0xfc7e85){
_0xfc7e85['crossDomain']&&(_0xfc7e85['contents']['script']=!0x1);

}),_0x24fe96['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x20e5b0){
return _0x24fe96['globalEval'](_0x20e5b0),_0x20e5b0;

}
}
}),_0x24fe96['ajaxPrefilter']('script',function(_0x1f8b5a){
void 0x0===_0x1f8b5a['cache']&&(_0x1f8b5a['cache']=!0x1),_0x1f8b5a['crossDomain']&&(_0x1f8b5a['type']='GET');

}),_0x24fe96['ajaxTransport']('script',function(_0x59d299){
if(_0x59d299['crossDomain']){
var _0x38eddb,_0x20d71c;
return{
'send':function(_0x3cabd7,_0x157b64){
_0x38eddb=_0x24fe96('<script>')['prop']({
'charset':_0x59d299['scriptCharset'],'src':_0x59d299['url']
})['on']('load\x20error',_0x20d71c=function(_0xe78b0d){
_0x38eddb['remove'](),_0x20d71c=null,_0xe78b0d&&_0x157b64('error'===_0xe78b0d['type']?0x194:0xc8,_0xe78b0d['type']);

}),_0x2581eb['head']['appendChild'](_0x38eddb[0x0]);

},'abort':function(){
_0x20d71c&&_0x20d71c();

}
};

}
});
var _0x4cac90=[],_0x57459b=/(=)\?(?=&|$)|\?\?/;
_0x24fe96['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x482f62=_0x4cac90['pop']()||_0x24fe96['expando']+'_'+_0x348a21++;
return this[_0x482f62]=!0x0,_0x482f62;

}
}),_0x24fe96['ajaxPrefilter']('json\x20jsonp',function(_0x17227f,_0x471f24,_0x4226a3){
var _0x1773ac,_0x25d93e,_0x52e0c5,_0x5299f4=!0x1!==_0x17227f['jsonp']&&(_0x57459b['test'](_0x17227f['url'])?'url':'string'==typeof _0x17227f['data']&&0x0===(_0x17227f['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x57459b['test'](_0x17227f['data'])&&'data');
if(_0x5299f4||'jsonp'===_0x17227f['dataTypes'][0x0])return _0x1773ac=_0x17227f['jsonpCallback']=_0x24fe96['isFunction'](_0x17227f['jsonpCallback'])?_0x17227f['jsonpCallback']():_0x17227f['jsonpCallback'],_0x5299f4?_0x17227f[_0x5299f4]=_0x17227f[_0x5299f4]['replace'](_0x57459b,'$1'+_0x1773ac):!0x1!==_0x17227f['jsonp']&&(_0x17227f['url']+=(_0x4c72f8['test'](_0x17227f['url'])?'&':'?')+_0x17227f['jsonp']+'='+_0x1773ac),_0x17227f['converters']['script\x20json']=function(){
return _0x52e0c5||_0x24fe96['error'](_0x1773ac+'\x20was\x20not\x20called'),_0x52e0c5[0x0];

},_0x17227f['dataTypes'][0x0]='json',_0x25d93e=_0x9332a1[_0x1773ac],_0x9332a1[_0x1773ac]=function(){
_0x52e0c5=arguments;

},_0x4226a3['always'](function(){
void 0x0===_0x25d93e?_0x24fe96(_0x9332a1)['removeProp'](_0x1773ac):_0x9332a1[_0x1773ac]=_0x25d93e,_0x17227f[_0x1773ac]&&(_0x17227f['jsonpCallback']=_0x471f24['jsonpCallback'],_0x4cac90['push'](_0x1773ac)),_0x52e0c5&&_0x24fe96['isFunction'](_0x25d93e)&&_0x25d93e(_0x52e0c5[0x0]),_0x52e0c5=_0x25d93e=void 0x0;

}),'script';

});
var _0x5b8eef=_0x2ad02d,_0x46a88a,_0x420852=_0x2581eb['implementation']['createHTMLDocument']('')['body'];
_0x46a88a=(_0x420852['innerHTML']='<form></form><form></form>',0x2===_0x420852['childNodes']['length']),_0x5b8eef['createHTMLDocument']=_0x46a88a,_0x24fe96['parseHTML']=function(_0x1f3233,_0x16001a,_0x32d384){
if('string'!=typeof _0x1f3233)return[];
'boolean'==typeof _0x16001a&&(_0x32d384=_0x16001a,_0x16001a=!0x1);
var _0x2b9fa2,_0x13ca96,_0xfab368;
return _0x16001a||(_0x2ad02d['createHTMLDocument']?(_0x16001a=_0x2581eb['implementation']['createHTMLDocument'](''),_0x2b9fa2=_0x16001a['createElement']('base'),_0x2b9fa2['href']=_0x2581eb['location']['href'],_0x16001a['head']['appendChild'](_0x2b9fa2)):_0x16001a=_0x2581eb),_0x13ca96=_0x2bbe1a['exec'](_0x1f3233),_0xfab368=!_0x32d384&&[],_0x13ca96?[_0x16001a['createElement'](_0x13ca96[0x1])]:(_0x13ca96=_0x6c1d7d([_0x1f3233],_0x16001a,_0xfab368),_0xfab368&&_0xfab368['length']&&_0x24fe96(_0xfab368)['remove'](),_0x24fe96['merge']([],_0x13ca96['childNodes']));

},_0x24fe96['fn']['load']=function(_0xf6b79c,_0x71a39,_0x45bd03){
var _0x490d73,_0x31079e,_0x3c1a99,_0x53ef4b=this,_0x2ce3af=_0xf6b79c['indexOf']('\x20');
return-0x1<_0x2ce3af&&(_0x490d73=_0x4b7a26(_0xf6b79c['slice'](_0x2ce3af)),_0xf6b79c=_0xf6b79c['slice'](0x0,_0x2ce3af)),_0x24fe96['isFunction'](_0x71a39)?(_0x45bd03=_0x71a39,_0x71a39=void 0x0):_0x71a39&&'object'==typeof _0x71a39&&(_0x31079e='POST'),0x0<_0x53ef4b['length']&&_0x24fe96['ajax']({
'url':_0xf6b79c,'type':_0x31079e||'GET','dataType':'html','data':_0x71a39
})['done'](function(_0x11db55){
_0x3c1a99=arguments,_0x53ef4b['html'](_0x490d73?_0x24fe96('<div>')['append'](_0x24fe96['parseHTML'](_0x11db55))['find'](_0x490d73):_0x11db55);

})['always'](_0x45bd03&&function(_0x155d20,_0x2a052a){
_0x53ef4b['each'](function(){
_0x45bd03['apply'](this,_0x3c1a99||[_0x155d20['responseText'],_0x2a052a,_0x155d20]);

});

}),this;

},_0x24fe96['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0xc917cb,_0x41e175){
_0x24fe96['fn'][_0x41e175]=function(_0x208ec2){
return this['on'](_0x41e175,_0x208ec2);

};

}),_0x24fe96['expr']['pseudos']['animated']=function(_0x47a319){
return _0x24fe96['grep'](_0x24fe96['timers'],function(_0x1081f1){
return _0x47a319===_0x1081f1['elem'];

})['length'];

},_0x24fe96['offset']={
'setOffset':function(_0x454ee8,_0x250479,_0x10aa96){
var _0x521f0f,_0x17a9f6,_0x51adbd,_0xf06247,_0x57f1e7,_0x48313f,_0x4a09eb=_0x24fe96['css'](_0x454ee8,'position'),_0x6e0593=_0x24fe96(_0x454ee8),_0x5702c3={

};
'static'===_0x4a09eb&&(_0x454ee8['style']['position']='relative'),_0x57f1e7=_0x6e0593['offset'](),_0x51adbd=_0x24fe96['css'](_0x454ee8,'top'),_0x48313f=_0x24fe96['css'](_0x454ee8,'left'),('absolute'===_0x4a09eb||'fixed'===_0x4a09eb)&&-0x1<(_0x51adbd+_0x48313f)['indexOf']('auto')?(_0x521f0f=_0x6e0593['position'](),_0xf06247=_0x521f0f['top'],_0x17a9f6=_0x521f0f['left']):(_0xf06247=parseFloat(_0x51adbd)||0x0,_0x17a9f6=parseFloat(_0x48313f)||0x0),_0x24fe96['isFunction'](_0x250479)&&(_0x250479=_0x250479['call'](_0x454ee8,_0x10aa96,_0x24fe96['extend']({

},_0x57f1e7))),null!=_0x250479['top']&&(_0x5702c3['top']=_0x250479['top']-_0x57f1e7['top']+_0xf06247),null!=_0x250479['left']&&(_0x5702c3['left']=_0x250479['left']-_0x57f1e7['left']+_0x17a9f6),'using'in _0x250479?_0x250479['using']['call'](_0x454ee8,_0x5702c3):_0x6e0593['css'](_0x5702c3);

}
},_0x24fe96['fn']['extend']({
'offset':function(_0x5a09e7){
if(arguments['length'])return void 0x0===_0x5a09e7?this:this['each'](function(_0x209771){
_0x24fe96['offset']['setOffset'](this,_0x5a09e7,_0x209771);

});
var _0x106f30,_0x3afb82,_0x2a4c11,_0x157904,_0x5d9e48=this[0x0];
if(_0x5d9e48)return _0x5d9e48['getClientRects']()['length']?(_0x2a4c11=_0x5d9e48['getBoundingClientRect'](),_0x106f30=_0x5d9e48['ownerDocument'],_0x3afb82=_0x106f30['documentElement'],_0x157904=_0x106f30['defaultView'],{
'top':_0x2a4c11['top']+_0x157904['pageYOffset']-_0x3afb82['clientTop'],'left':_0x2a4c11['left']+_0x157904['pageXOffset']-_0x3afb82['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x282d35,_0xc35da6,_0x109f2f=this[0x0],_0x1e16fd={
'top':0x0,'left':0x0
};
return'fixed'===_0x24fe96['css'](_0x109f2f,'position')?_0xc35da6=_0x109f2f['getBoundingClientRect']():(_0x282d35=this['offsetParent'](),_0xc35da6=this['offset'](),_0x5d58e5(_0x282d35[0x0],'html')||(_0x1e16fd=_0x282d35['offset']()),_0x1e16fd={
'top':_0x1e16fd['top']+_0x24fe96['css'](_0x282d35[0x0],'borderTopWidth',!0x0),'left':_0x1e16fd['left']+_0x24fe96['css'](_0x282d35[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0xc35da6['top']-_0x1e16fd['top']-_0x24fe96['css'](_0x109f2f,'marginTop',!0x0),'left':_0xc35da6['left']-_0x1e16fd['left']-_0x24fe96['css'](_0x109f2f,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x5b4f04=this['offsetParent'];
_0x5b4f04&&'static'===_0x24fe96['css'](_0x5b4f04,'position');
)_0x5b4f04=_0x5b4f04['offsetParent'];
return _0x5b4f04||_0x459a76;

});

}
}),_0x24fe96['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x1fcfa5,_0x5dd63e){
var _0x1a2444='pageYOffset'===_0x5dd63e;
_0x24fe96['fn'][_0x1fcfa5]=function(_0x4c73ae){
return _0x3838bb(this,function(_0x5dd328,_0x5caa58,_0x4dd20c){
var _0x9b3004;
return _0x24fe96['isWindow'](_0x5dd328)?_0x9b3004=_0x5dd328:0x9===_0x5dd328['nodeType']&&(_0x9b3004=_0x5dd328['defaultView']),void 0x0===_0x4dd20c?_0x9b3004?_0x9b3004[_0x5dd63e]:_0x5dd328[_0x5caa58]:void(_0x9b3004?_0x9b3004['scrollTo'](_0x1a2444?_0x9b3004['pageXOffset']:_0x4dd20c,_0x1a2444?_0x4dd20c:_0x9b3004['pageYOffset']):_0x5dd328[_0x5caa58]=_0x4dd20c);

},_0x1fcfa5,_0x4c73ae,arguments['length']);

};

}),_0x24fe96['each'](['top','left'],function(_0x3831a2,_0x7ee627){
_0x24fe96['cssHooks'][_0x7ee627]=_0x217026(_0x2ad02d['pixelPosition'],function(_0x36db36,_0x2c360d){
if(_0x2c360d)return _0x2c360d=_0x5cb853(_0x36db36,_0x7ee627),_0x1a52f8['test'](_0x2c360d)?_0x24fe96(_0x36db36)['position']()[_0x7ee627]+'px':_0x2c360d;

});

}),_0x24fe96['each']({
'Height':'height','Width':'width'
},function(_0x29490a,_0x451ae9){
_0x24fe96['each']({
'padding':'inner'+_0x29490a,'content':_0x451ae9,'':'outer'+_0x29490a
},function(_0x106e9e,_0x233d43){
_0x24fe96['fn'][_0x233d43]=function(_0x11f453,_0x1a6f48){
var _0x104ff5=arguments['length']&&(_0x106e9e||'boolean'!=typeof _0x11f453),_0x117f4b=_0x106e9e||(!0x0===_0x11f453||!0x0===_0x1a6f48?'margin':'border');
return _0x3838bb(this,function(_0x3befec,_0xbb08a7,_0x3f4df9){
var _0x3b4493;
return _0x24fe96['isWindow'](_0x3befec)?0x0===_0x233d43['indexOf']('outer')?_0x3befec['inner'+_0x29490a]:_0x3befec['document']['documentElement']['client'+_0x29490a]:0x9===_0x3befec['nodeType']?(_0x3b4493=_0x3befec['documentElement'],Math['max'](_0x3befec['body']['scroll'+_0x29490a],_0x3b4493['scroll'+_0x29490a],_0x3befec['body']['offset'+_0x29490a],_0x3b4493['offset'+_0x29490a],_0x3b4493['client'+_0x29490a])):void 0x0===_0x3f4df9?_0x24fe96['css'](_0x3befec,_0xbb08a7,_0x117f4b):_0x24fe96['style'](_0x3befec,_0xbb08a7,_0x3f4df9,_0x117f4b);

},_0x451ae9,_0x104ff5?_0x11f453:void 0x0,_0x104ff5);

};

});

}),_0x24fe96['fn']['extend']({
'bind':function(_0x2f9657,_0x54f0a6,_0xce5130){
return this['on'](_0x2f9657,null,_0x54f0a6,_0xce5130);

},'unbind':function(_0x5af90e,_0x34a1b7){
return this['off'](_0x5af90e,null,_0x34a1b7);

},'delegate':function(_0x4a77a9,_0x7df867,_0x13e319,_0x152bfa){
return this['on'](_0x7df867,_0x4a77a9,_0x13e319,_0x152bfa);

},'undelegate':function(_0x2e8ad8,_0x31bc07,_0x3bba80){
return 0x1===arguments['length']?this['off'](_0x2e8ad8,'**'):this['off'](_0x31bc07,_0x2e8ad8||'**',_0x3bba80);

}
}),_0x24fe96['holdReady']=function(_0x1e8ab7){
_0x1e8ab7?_0x24fe96['readyWait']++:_0x24fe96['ready'](!0x0);

},_0x24fe96['isArray']=Array['isArray'],_0x24fe96['parseJSON']=JSON['parse'],_0x24fe96['nodeName']=_0x5d58e5,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x24fe96;

});
var _0x5ab4c9=_0x9332a1['jQuery'],_0x5e0da1=_0x9332a1['$'];
return _0x24fe96['noConflict']=function(_0xbbfe74){
return _0x9332a1['$']===_0x24fe96&&(_0x9332a1['$']=_0x5e0da1),_0xbbfe74&&_0x9332a1['jQuery']===_0x24fe96&&(_0x9332a1['jQuery']=_0x5ab4c9),_0x24fe96;

},_0xdcc3b5||(_0x9332a1['jQuery']=_0x9332a1['$']=_0x24fe96),_0x24fe96;

});
function getInternetExplorerVersion(){
var _0x25eb38=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x25eb38=parseFloat(RegExp['$1'])),_0x25eb38;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x5bd084){
for(var _0x57c43e=window['location']['search']['substring'](0x1)['split']('&'),_0x2d1ac5=0x0;
_0x2d1ac5<_0x57c43e['length'];
_0x2d1ac5++){
var _0x376298=_0x57c43e[_0x2d1ac5]['match'](/([^=]+?)=(.+)/);
if(_0x376298&&decodeURIComponent(_0x376298[0x1])==_0x5bd084)return decodeURIComponent(_0x376298[0x2]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x13b93d,_0x25d02d){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x25d02d||null,this['settings']={

};
for(var _0x16e6e4 in this['defaults'])this['settings'][_0x16e6e4]=this['defaults'][_0x16e6e4];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x13b93d)){
for(var _0x7684a6 in _0x13b93d)this['settings'][_0x7684a6]=_0x13b93d[_0x7684a6];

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
var _0xd286d8=this,_0x3a2ae8=this['settings'],_0x3baef3={

},_0x2abf89;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x3baef3=jukebox['Manager']['features']);
if(!0x0===_0x3baef3['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x1aa962=function(_0xe41b8c){
_0xd286d8['__addToManager'](_0xe41b8c);

};
this['context']['addEventListener']('canplaythrough',_0x1aa962,!0x0),window['setTimeout'](function(){
_0xd286d8['context']['removeEventListener']('canplaythrough',_0x1aa962,!0x0),_0x1aa962('timeout');

},_0x3a2ae8['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x2abf89 in this['HTML5API'])this[_0x2abf89]=this['HTML5API'][_0x2abf89];
0x1<_0x3baef3['channels']?!0x0===_0x3a2ae8['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x3a2ae8['spritemap'][_0x3a2ae8['autoplay']]&&this['play'](_0x3a2ae8['autoplay']):0x1===_0x3baef3['channels']&&void 0x0!==_0x3a2ae8['spritemap'][_0x3a2ae8['autoplay']]&&(this['backgroundMusic']=_0x3a2ae8['spritemap'][_0x3a2ae8['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x3a2ae8['autoplay'])),0x1==_0x3baef3['channels']&&!0x0!==_0x3a2ae8['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0xd286d8['isPlaying']&&(_0xd286d8['pause'](),_0xd286d8['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0xd286d8['__wasAutoPaused']&&(_0xd286d8['resume'](),delete _0xd286d8['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x3baef3['flashaudio']){
for(_0x2abf89 in this['FLASHAPI'])this[_0x2abf89]=this['FLASHAPI'][_0x2abf89];
_0x3baef3=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x3a2ae8['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x3baef3),!0x0===_0x3a2ae8['autoplay']?this['play'](0x0):_0x3a2ae8['spritemap'][_0x3a2ae8['autoplay']]&&this['play'](_0x3a2ae8['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x11a325){
var _0x43761d,_0x4bac21=this['settings']['flashMediaElement'],_0x56157e,_0x862d67={
'flashvars':_0x11a325['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x43761d=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x43761d);
var _0x5083de=document['createElement']('object');
_0x5083de['id']='jukebox-flashstream-'+this['id'],_0x5083de['setAttribute']('type','application/x-shockwave-flash'),_0x5083de['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x5083de['setAttribute']('width','0'),_0x5083de['setAttribute']('height','0'),_0x862d67['movie']=_0x4bac21+'?x='+(Date['now']?Date['now']():+new Date()),_0x862d67['flashvars']=_0x11a325['join']('&amp;
');
for(_0x56157e in _0x862d67)_0x11a325=document['createElement']('param'),_0x11a325['setAttribute']('name',_0x56157e),_0x11a325['setAttribute']('value',_0x862d67[_0x56157e]),_0x5083de['appendChild'](_0x11a325);
_0x43761d['outerHTML']=_0x5083de['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x43761d=document['createElement']('embed'),_0x43761d['id']='jukebox-flashstream-'+this['id'],_0x43761d['setAttribute']('type','application/x-shockwave-flash'),_0x43761d['setAttribute']('width','100'),_0x43761d['setAttribute']('height','100'),_0x862d67['play']=!0x1,_0x862d67['loop']=!0x1,_0x862d67['src']=_0x4bac21+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x56157e in _0x862d67)_0x43761d['setAttribute'](_0x56157e,_0x862d67[_0x56157e]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x43761d),this['context']=_0x43761d;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x3a9a9e=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x3a9a9e,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x3a9a9e-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x3ef356,_0x29608e){
if(null!==this['isPlaying']&&!0x0!==_0x29608e)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x3ef356,this['id']);
else{
var _0x641619=this['settings']['spritemap'],_0x25b51d;
if(void 0x0!==_0x641619[_0x3ef356])_0x25b51d=_0x641619[_0x3ef356]['start'];
else{
if('number'===typeof _0x3ef356){
_0x25b51d=_0x3ef356;
for(var _0x15dc18 in _0x641619)if(_0x25b51d>=_0x641619[_0x15dc18]['start']&&_0x25b51d<=_0x641619[_0x15dc18]['end']){
_0x3ef356=_0x15dc18;
break;

}
}
}void 0x0!==_0x25b51d&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x641619[_0x3ef356])&&(this['isPlaying']=this['settings']['spritemap'][_0x3ef356],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x25b51d));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x5435ac){
_0x5435ac='number'===typeof _0x5435ac?_0x5435ac:this['__lastPosition'];
if(null!==_0x5435ac)return this['play'](_0x5435ac),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x344476){
return this['context']['volume']=_0x344476,0.0001>Math['abs'](this['context']['volume']-_0x344476)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x168515){
try{
return this['context']['currentTime']=_0x168515,!0x0;

}catch(_0x134fad){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x53b12e){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x53b12e),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x3e6ec2){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x3e6ec2):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x32bf2b){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x17e42a in this['defaults'])this['settings'][_0x17e42a]=this['defaults'][_0x17e42a];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x32bf2b)){
for(var _0x1add74 in _0x32bf2b)this['settings'][_0x1add74]=_0x32bf2b[_0x1add74];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x1c8965=window['Audio']&&new Audio();
if(_0x1c8965&&_0x1c8965['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0xade91d=[{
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
}],_0x43ad54,_0x384037,_0xe06d3a=0x0,_0x18343b=_0xade91d['length'];
_0xe06d3a<_0x18343b;
_0xe06d3a++)if(_0x384037=_0xade91d[_0xe06d3a]['e'],_0xade91d[_0xe06d3a]['m']['length']&&'object'===typeof _0xade91d[_0xe06d3a]['m']){
for(var _0x1a198e=0x0,_0x2c61b2=_0xade91d[_0xe06d3a]['m']['length'];
_0x1a198e<_0x2c61b2;
_0x1a198e++)if(_0x43ad54=_0xade91d[_0xe06d3a]['m'][_0x1a198e],''!==_0x1c8965['canPlayType'](_0x43ad54)){
this['codecs'][_0x384037]=_0x43ad54;
break;

}else this['codecs'][_0x384037]||(this['codecs'][_0x384037]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x1c8965['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x1c8965['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x2a4e2b){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x1db0b0){
return this['__players']&&void 0x0!==this['__players'][_0x1db0b0]?this['__players'][_0x1db0b0]:null;

},'__getClone':function(_0x5405d9,_0x215953){
for(var _0x377266 in this['__clones']){
var _0x1ad65d=this['__clones'][_0x377266];
if(null===_0x1ad65d['isPlaying']&&_0x1ad65d['origin']===_0x5405d9)return _0x1ad65d;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x215953)){
_0x377266={

};
for(var _0x530b75 in _0x215953)_0x377266[_0x530b75]=_0x215953[_0x530b75];
return _0x377266['autoplay']=!0x1,_0x530b75=new jukebox['Player'](_0x377266,_0x5405d9),_0x530b75['isClone']=!0x0,_0x530b75['wasReady']=!0x1,this['__clones'][_0x530b75['id']]=_0x530b75;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x55a9ab=this['__queue'][0x0],_0x3f7cf4=this['__getPlayerById'](_0x55a9ab['origin']);
if(null!==_0x3f7cf4){
var _0x7d5c60=this['__getClone'](_0x55a9ab['origin'],_0x3f7cf4['settings']);
null!==_0x7d5c60&&(!0x0===this['features']['volume']&&(_0x3f7cf4=this['__players'][_0x55a9ab['origin']])&&_0x7d5c60['setVolume'](_0x3f7cf4['getVolume']()),this['add'](_0x7d5c60),_0x7d5c60['play'](_0x55a9ab['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x7d5c60 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x55a9ab=this['__queue'][0x0],_0x3f7cf4=this['__getPlayerById'](_0x55a9ab['origin']),null!==_0x3f7cf4&&_0x3f7cf4['play'](_0x55a9ab['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x55a9ab=this['__players'][_0x7d5c60],_0x3f7cf4=_0x55a9ab['getCurrentTime']()||0x0,_0x55a9ab['isPlaying']&&!0x1===_0x55a9ab['wasReady']?_0x55a9ab['wasReady']=_0x55a9ab['setCurrentTime'](_0x55a9ab['isPlaying']['start']):_0x55a9ab['isPlaying']&&!0x0===_0x55a9ab['wasReady']?_0x3f7cf4>_0x55a9ab['isPlaying']['end']&&(!0x0===_0x55a9ab['isPlaying']['loop']?_0x55a9ab['play'](_0x55a9ab['isPlaying']['start'],!0x0):_0x55a9ab['stop']()):_0x55a9ab['isClone']&&null===_0x55a9ab['isPlaying']?this['remove'](_0x55a9ab):void 0x0!==_0x55a9ab['backgroundMusic']&&null===_0x55a9ab['isPlaying']&&_0x3f7cf4>_0x55a9ab['backgroundMusic']['end']&&_0x55a9ab['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x89a9fe){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x89a9fe)&&(_0x89a9fe=[_0x89a9fe]);
for(var _0x4a387f=0x0,_0x37d9a3=_0x89a9fe['length'];
_0x4a387f<_0x37d9a3;
_0x4a387f++){
var _0xd6ab13=_0x89a9fe[_0x4a387f],_0x49a96a=_0xd6ab13['match'](/\.([^\.]*)$/)[0x1];
if(_0x49a96a&&this['codecs'][_0x49a96a])return _0xd6ab13;

}return null;

},'add':function(_0xf6ed52){
return _0xf6ed52 instanceof jukebox['Player']&&void 0x0===this['__players'][_0xf6ed52['id']]?(this['__playersLength']++,this['__players'][_0xf6ed52['id']]=_0xf6ed52,!0x0):!0x1;

},'remove':function(_0x77446b){
return _0x77446b instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x77446b['id']]?(this['__playersLength']--,delete this['__players'][_0x77446b['id']],!0x0):!0x1;

},'addToQueue':function(_0x360fff,_0x1975e5){
return('string'===typeof _0x360fff||'number'===typeof _0x360fff)&&void 0x0!==this['__players'][_0x1975e5]?(this['__queue']['push']({
'pointer':_0x360fff,'origin':_0x1975e5
}),!0x0):!0x1;

}
},(function(){
var _0x290a9d=function(){
this['init']();

};
_0x290a9d['prototype']={
'init':function(){
var _0x25aafe=this||_0xdc215a;
return _0x25aafe['_counter']=0x3e8,_0x25aafe['_html5AudioPool']=[],_0x25aafe['html5PoolSize']=0xa,_0x25aafe['_codecs']={

},_0x25aafe['_howls']=[],_0x25aafe['_muted']=!0x1,_0x25aafe['_volume']=0x1,_0x25aafe['_canPlayEvent']='canplaythrough',_0x25aafe['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x25aafe['masterGain']=null,_0x25aafe['noAudio']=!0x1,_0x25aafe['usingWebAudio']=!0x0,_0x25aafe['autoSuspend']=!0x1,_0x25aafe['ctx']=null,_0x25aafe['autoUnlock']=!0x0,_0x25aafe['_setup'](),_0x25aafe;

},'volume':function(_0x100991){
var _0x38b154=this||_0xdc215a;
_0x100991=parseFloat(_0x100991),_0x38b154['ctx']||_0x599021();
if('undefined'!==typeof _0x100991&&0x0<=_0x100991&&0x1>=_0x100991){
_0x38b154['_volume']=_0x100991;
if(_0x38b154['_muted'])return _0x38b154;
_0x38b154['usingWebAudio']&&_0x38b154['masterGain']['gain']['setValueAtTime'](_0x100991,_0xdc215a['ctx']['currentTime']);
for(var _0x403ecb=0x0;
_0x403ecb<_0x38b154['_howls']['length'];
_0x403ecb++)if(!_0x38b154['_howls'][_0x403ecb]['_webAudio'])for(var _0x528030=_0x38b154['_howls'][_0x403ecb]['_getSoundIds'](),_0x145c52=0x0;
_0x145c52<_0x528030['length'];
_0x145c52++){
var _0x4cc182=_0x38b154['_howls'][_0x403ecb]['_soundById'](_0x528030[_0x145c52]);
_0x4cc182&&_0x4cc182['_node']&&(_0x4cc182['_node']['volume']=_0x4cc182['_volume']*_0x100991);

}return _0x38b154;

}return _0x38b154['_volume'];

},'mute':function(_0x1728bd){
var _0x52a846=this||_0xdc215a;
_0x52a846['ctx']||_0x599021(),_0x52a846['_muted']=_0x1728bd,_0x52a846['usingWebAudio']&&_0x52a846['masterGain']['gain']['setValueAtTime'](_0x1728bd?0x0:_0x52a846['_volume'],_0xdc215a['ctx']['currentTime']);
for(var _0x381c6d=0x0;
_0x381c6d<_0x52a846['_howls']['length'];
_0x381c6d++)if(!_0x52a846['_howls'][_0x381c6d]['_webAudio'])for(var _0x4a8bce=_0x52a846['_howls'][_0x381c6d]['_getSoundIds'](),_0x459983=0x0;
_0x459983<_0x4a8bce['length'];
_0x459983++){
var _0x2688b8=_0x52a846['_howls'][_0x381c6d]['_soundById'](_0x4a8bce[_0x459983]);
_0x2688b8&&_0x2688b8['_node']&&(_0x2688b8['_node']['muted']=_0x1728bd?!0x0:_0x2688b8['_muted']);

}return _0x52a846;

},'stop':function(){
for(var _0x268238=this||_0xdc215a,_0x2f67ba=0x0;
_0x2f67ba<_0x268238['_howls']['length'];
_0x2f67ba++)_0x268238['_howls'][_0x2f67ba]['stop']();
return _0x268238;

},'unload':function(){
for(var _0x4b2eea=this||_0xdc215a,_0x3944fa=_0x4b2eea['_howls']['length']-0x1;
0x0<=_0x3944fa;
_0x3944fa--)_0x4b2eea['_howls'][_0x3944fa]['unload']();
return _0x4b2eea['usingWebAudio']&&_0x4b2eea['ctx']&&'undefined'!==typeof _0x4b2eea['ctx']['close']&&(_0x4b2eea['ctx']['close'](),_0x4b2eea['ctx']=null,_0x599021()),_0x4b2eea;

},'codecs':function(_0x458064){
return(this||_0xdc215a)['_codecs'][_0x458064['replace'](/^x-/,'')];

},'_setup':function(){
var _0x1a52d9=this||_0xdc215a;
_0x1a52d9['state']=_0x1a52d9['ctx']?_0x1a52d9['ctx']['state']||'suspended':'suspended',_0x1a52d9['_autoSuspend']();
if(!_0x1a52d9['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x20c408=new Audio();
'undefined'===typeof _0x20c408['oncanplaythrough']&&(_0x1a52d9['_canPlayEvent']='canplay');

}catch(_0x31eb9c){
_0x1a52d9['noAudio']=!0x0;

}else _0x1a52d9['noAudio']=!0x0;

}try{
_0x20c408=new Audio(),_0x20c408['muted']&&(_0x1a52d9['noAudio']=!0x0);

}catch(_0x2818b1){

}return _0x1a52d9['noAudio']||_0x1a52d9['_setupCodecs'](),_0x1a52d9;

},'_setupCodecs':function(){
var _0x3e8cb8=this||_0xdc215a,_0x1fee1f=null;
try{
_0x1fee1f='undefined'!==typeof Audio?new Audio():null;

}catch(_0x21e18e){
return _0x3e8cb8;

}if(!_0x1fee1f||'function'!==typeof _0x1fee1f['canPlayType'])return _0x3e8cb8;
var _0x2ee4a4=_0x1fee1f['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x2374f2=_0x3e8cb8['_navigator']&&_0x3e8cb8['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x2374f2=_0x2374f2&&0x21>parseInt(_0x2374f2[0x0]['split']('/')[0x1],0xa);
return _0x3e8cb8['_codecs']={
'mp3':!(_0x2374f2||!_0x2ee4a4&&!_0x1fee1f['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x2ee4a4,'opus':!!_0x1fee1f['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x1fee1f['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x1fee1f['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x1fee1f['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x1fee1f['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x1fee1f['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x1fee1f['canPlayType']('audio/x-m4a;
')||_0x1fee1f['canPlayType']('audio/m4a;
')||_0x1fee1f['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x1fee1f['canPlayType']('audio/x-m4b;
')||_0x1fee1f['canPlayType']('audio/m4b;
')||_0x1fee1f['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x1fee1f['canPlayType']('audio/x-mp4;
')||_0x1fee1f['canPlayType']('audio/mp4;
')||_0x1fee1f['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x1fee1f['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x1fee1f['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x1fee1f['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x1fee1f['canPlayType']('audio/x-flac;
')||_0x1fee1f['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x3e8cb8;

},'_unlockAudio':function(){
var _0x11a265=this||_0xdc215a;
if(!_0x11a265['_audioUnlocked']&&_0x11a265['ctx']){
_0x11a265['_audioUnlocked']=!0x1,_0x11a265['autoUnlock']=!0x1,!_0x11a265['_mobileUnloaded']&&0xac44!==_0x11a265['ctx']['sampleRate']&&(_0x11a265['_mobileUnloaded']=!0x0,_0x11a265['unload']()),_0x11a265['_scratchBuffer']=_0x11a265['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x32f2d8=function(){
for(;
_0x11a265['_html5AudioPool']['length']<_0x11a265['html5PoolSize'];
)try{
var _0x344646=new Audio();
_0x344646['_unlocked']=!0x0,_0x11a265['_releaseHtml5Audio'](_0x344646);

}catch(_0x36bbc7){
_0x11a265['noAudio']=!0x0;
break;

}for(_0x344646=0x0;
_0x344646<_0x11a265['_howls']['length'];
_0x344646++)if(!_0x11a265['_howls'][_0x344646]['_webAudio'])for(var _0x4345af=_0x11a265['_howls'][_0x344646]['_getSoundIds'](),_0x49a6f6=0x0;
_0x49a6f6<_0x4345af['length'];
_0x49a6f6++){
var _0x528b1f=_0x11a265['_howls'][_0x344646]['_soundById'](_0x4345af[_0x49a6f6]);
_0x528b1f&&_0x528b1f['_node']&&!_0x528b1f['_node']['_unlocked']&&(_0x528b1f['_node']['_unlocked']=!0x0,_0x528b1f['_node']['load']());

}_0x11a265['_autoResume']();
var _0x51b561=_0x11a265['ctx']['createBufferSource']();
_0x51b561['buffer']=_0x11a265['_scratchBuffer'],_0x51b561['connect'](_0x11a265['ctx']['destination']),'undefined'===typeof _0x51b561['start']?_0x51b561['noteOn'](0x0):_0x51b561['start'](0x0),'function'===typeof _0x11a265['ctx']['resume']&&_0x11a265['ctx']['resume'](),_0x51b561['onended']=function(){
_0x51b561['disconnect'](0x0),_0x11a265['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x32f2d8,!0x0),document['removeEventListener']('touchend',_0x32f2d8,!0x0),document['removeEventListener']('click',_0x32f2d8,!0x0);
for(var _0x3774af=0x0;
_0x3774af<_0x11a265['_howls']['length'];
_0x3774af++)_0x11a265['_howls'][_0x3774af]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x32f2d8,!0x0),document['addEventListener']('touchend',_0x32f2d8,!0x0),document['addEventListener']('click',_0x32f2d8,!0x0),_0x11a265;

}
},'_obtainHtml5Audio':function(){
var _0x6d8d84=this||_0xdc215a;
if(_0x6d8d84['_html5AudioPool']['length'])return _0x6d8d84['_html5AudioPool']['pop']();
return(_0x6d8d84=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x6d8d84 instanceof Promise||'function'===typeof _0x6d8d84['then'])&&_0x6d8d84['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x2a48ce){
var _0x457ebe=this||_0xdc215a;
return _0x2a48ce['_unlocked']&&_0x457ebe['_html5AudioPool']['push'](_0x2a48ce),_0x457ebe;

},'_autoSuspend':function(){
var _0x46cdee=this;
if(_0x46cdee['autoSuspend']&&_0x46cdee['ctx']&&'undefined'!==typeof _0x46cdee['ctx']['suspend']&&_0xdc215a['usingWebAudio']){
for(var _0x3bf0c8=0x0;
_0x3bf0c8<_0x46cdee['_howls']['length'];
_0x3bf0c8++)if(_0x46cdee['_howls'][_0x3bf0c8]['_webAudio']){
for(var _0x860d3a=0x0;
_0x860d3a<_0x46cdee['_howls'][_0x3bf0c8]['_sounds']['length'];
_0x860d3a++)if(!_0x46cdee['_howls'][_0x3bf0c8]['_sounds'][_0x860d3a]['_paused'])return _0x46cdee;

}return _0x46cdee['_suspendTimer']&&clearTimeout(_0x46cdee['_suspendTimer']),_0x46cdee['_suspendTimer']=setTimeout(function(){
if(_0x46cdee['autoSuspend']){
_0x46cdee['_suspendTimer']=null,_0x46cdee['state']='suspending';
var _0x2f2386=function(){
_0x46cdee['state']='suspended',_0x46cdee['_resumeAfterSuspend']&&(delete _0x46cdee['_resumeAfterSuspend'],_0x46cdee['_autoResume']());

};
_0x46cdee['ctx']['suspend']()['then'](_0x2f2386,_0x2f2386);

}
},0x7530),_0x46cdee;

}
},'_autoResume':function(){
var _0x1a403b=this;
if(_0x1a403b['ctx']&&'undefined'!==typeof _0x1a403b['ctx']['resume']&&_0xdc215a['usingWebAudio'])return'running'===_0x1a403b['state']&&'interrupted'!==_0x1a403b['ctx']['state']&&_0x1a403b['_suspendTimer']?(clearTimeout(_0x1a403b['_suspendTimer']),_0x1a403b['_suspendTimer']=null):'suspended'===_0x1a403b['state']||'running'===_0x1a403b['state']&&'interrupted'===_0x1a403b['ctx']['state']?(_0x1a403b['ctx']['resume']()['then'](function(){
_0x1a403b['state']='running';
for(var _0x113537=0x0;
_0x113537<_0x1a403b['_howls']['length'];
_0x113537++)_0x1a403b['_howls'][_0x113537]['_emit']('resume');

}),_0x1a403b['_suspendTimer']&&(clearTimeout(_0x1a403b['_suspendTimer']),_0x1a403b['_suspendTimer']=null)):'suspending'===_0x1a403b['state']&&(_0x1a403b['_resumeAfterSuspend']=!0x0),_0x1a403b;

}
};
var _0xdc215a=new _0x290a9d(),_0x27eb63=function(_0x55643b){
!_0x55643b['src']||0x0===_0x55643b['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x55643b);

};
_0x27eb63['prototype']={
'init':function(_0x110331){
var _0x5cbf1e=this;
return _0xdc215a['ctx']||_0x599021(),_0x5cbf1e['_autoplay']=_0x110331['autoplay']||!0x1,_0x5cbf1e['_format']='string'!==typeof _0x110331['format']?_0x110331['format']:[_0x110331['format']],_0x5cbf1e['_html5']=_0x110331['html5']||!0x1,_0x5cbf1e['_muted']=_0x110331['mute']||!0x1,_0x5cbf1e['_loop']=_0x110331['loop']||!0x1,_0x5cbf1e['_pool']=_0x110331['pool']||0x5,_0x5cbf1e['_preload']='boolean'===typeof _0x110331['preload']||'metadata'===_0x110331['preload']?_0x110331['preload']:!0x0,_0x5cbf1e['_rate']=_0x110331['rate']||0x1,_0x5cbf1e['_sprite']=_0x110331['sprite']||{

},_0x5cbf1e['_src']='string'!==typeof _0x110331['src']?_0x110331['src']:[_0x110331['src']],_0x5cbf1e['_volume']=void 0x0!==_0x110331['volume']?_0x110331['volume']:0x1,_0x5cbf1e['_xhr']={
'method':_0x110331['xhr']&&_0x110331['xhr']['method']?_0x110331['xhr']['method']:'GET','headers':_0x110331['xhr']&&_0x110331['xhr']['headers']?_0x110331['xhr']['headers']:null,'withCredentials':_0x110331['xhr']&&_0x110331['xhr']['withCredentials']?_0x110331['xhr']['withCredentials']:!0x1
},_0x5cbf1e['_duration']=0x0,_0x5cbf1e['_state']='unloaded',_0x5cbf1e['_sounds']=[],_0x5cbf1e['_endTimers']={

},_0x5cbf1e['_queue']=[],_0x5cbf1e['_playLock']=!0x1,_0x5cbf1e['_onend']=_0x110331['onend']?[{
'fn':_0x110331['onend']
}]:[],_0x5cbf1e['_onfade']=_0x110331['onfade']?[{
'fn':_0x110331['onfade']
}]:[],_0x5cbf1e['_onload']=_0x110331['onload']?[{
'fn':_0x110331['onload']
}]:[],_0x5cbf1e['_onloaderror']=_0x110331['onloaderror']?[{
'fn':_0x110331['onloaderror']
}]:[],_0x5cbf1e['_onplayerror']=_0x110331['onplayerror']?[{
'fn':_0x110331['onplayerror']
}]:[],_0x5cbf1e['_onpause']=_0x110331['onpause']?[{
'fn':_0x110331['onpause']
}]:[],_0x5cbf1e['_onplay']=_0x110331['onplay']?[{
'fn':_0x110331['onplay']
}]:[],_0x5cbf1e['_onstop']=_0x110331['onstop']?[{
'fn':_0x110331['onstop']
}]:[],_0x5cbf1e['_onmute']=_0x110331['onmute']?[{
'fn':_0x110331['onmute']
}]:[],_0x5cbf1e['_onvolume']=_0x110331['onvolume']?[{
'fn':_0x110331['onvolume']
}]:[],_0x5cbf1e['_onrate']=_0x110331['onrate']?[{
'fn':_0x110331['onrate']
}]:[],_0x5cbf1e['_onseek']=_0x110331['onseek']?[{
'fn':_0x110331['onseek']
}]:[],_0x5cbf1e['_onunlock']=_0x110331['onunlock']?[{
'fn':_0x110331['onunlock']
}]:[],_0x5cbf1e['_onresume']=[],_0x5cbf1e['_webAudio']=_0xdc215a['usingWebAudio']&&!_0x5cbf1e['_html5'],'undefined'!==typeof _0xdc215a['ctx']&&_0xdc215a['ctx']&&_0xdc215a['autoUnlock']&&_0xdc215a['_unlockAudio'](),_0xdc215a['_howls']['push'](_0x5cbf1e),_0x5cbf1e['_autoplay']&&_0x5cbf1e['_queue']['push']({
'event':'play','action':function(){
_0x5cbf1e['play']();

}
}),_0x5cbf1e['_preload']&&'none'!==_0x5cbf1e['_preload']&&_0x5cbf1e['load'](),_0x5cbf1e;

},'load':function(){
var _0x36f22c=null;
if(_0xdc215a['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x4379a5=0x0;
_0x4379a5<this['_src']['length'];
_0x4379a5++){
var _0x1a7dd7,_0xb04f3b;
if(this['_format']&&this['_format'][_0x4379a5])_0x1a7dd7=this['_format'][_0x4379a5];
else{
_0xb04f3b=this['_src'][_0x4379a5];
if('string'!==typeof _0xb04f3b){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x1a7dd7=/^data:audio\/([^;
,]+);
/i['exec'](_0xb04f3b))||(_0x1a7dd7=/\.([^.]+)$/['exec'](_0xb04f3b['split']('?',0x1)[0x0])),_0x1a7dd7&&(_0x1a7dd7=_0x1a7dd7[0x1]['toLowerCase']());

}_0x1a7dd7||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x1a7dd7&&_0xdc215a['codecs'](_0x1a7dd7)){
_0x36f22c=this['_src'][_0x4379a5];
break;

}
}if(_0x36f22c){
this['_src']=_0x36f22c,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x36f22c['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x18c721(this);
if(this['_webAudio']){
var _0x1d08da=this,_0x1d05cc=_0x1d08da['_src'];
if(_0x5e522b[_0x1d05cc])_0x1d08da['_duration']=_0x5e522b[_0x1d05cc]['duration'],_0x2f0d29(_0x1d08da);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x1d05cc)){
_0x36f22c=atob(_0x1d05cc['split'](',')[0x1]),_0x4379a5=new Uint8Array(_0x36f22c['length']);
for(_0x1a7dd7=0x0;
_0x1a7dd7<_0x36f22c['length'];
++_0x1a7dd7)_0x4379a5[_0x1a7dd7]=_0x36f22c['charCodeAt'](_0x1a7dd7);
_0x135ec5(_0x4379a5['buffer'],_0x1d08da);

}else{
var _0x362a1c=new XMLHttpRequest();
_0x362a1c['open'](_0x1d08da['_xhr']['method'],_0x1d05cc,!0x0),_0x362a1c['withCredentials']=_0x1d08da['_xhr']['withCredentials'],_0x362a1c['responseType']='arraybuffer',_0x1d08da['_xhr']['headers']&&Object['keys'](_0x1d08da['_xhr']['headers'])['forEach'](function(_0x37436a){
_0x362a1c['setRequestHeader'](_0x37436a,_0x1d08da['_xhr']['headers'][_0x37436a]);

}),_0x362a1c['onload']=function(){
var _0x2e195d=(_0x362a1c['status']+'')[0x0];
'0'!==_0x2e195d&&'2'!==_0x2e195d&&'3'!==_0x2e195d?_0x1d08da['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x362a1c['status']+'.'):_0x135ec5(_0x362a1c['response'],_0x1d08da);

},_0x362a1c['onerror']=function(){
_0x1d08da['_webAudio']&&(_0x1d08da['_html5']=!0x0,_0x1d08da['_webAudio']=!0x1,_0x1d08da['_sounds']=[],delete _0x5e522b[_0x1d05cc],_0x1d08da['load']());

};
try{
_0x362a1c['send']();

}catch(_0x83e895){
_0x362a1c['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x20d5be,_0x4d7c36){
var _0x26b02a=this,_0x5e3e51=null;
if('number'===typeof _0x20d5be)_0x5e3e51=_0x20d5be,_0x20d5be=null;
else{
if('string'===typeof _0x20d5be&&'loaded'===_0x26b02a['_state']&&!_0x26b02a['_sprite'][_0x20d5be])return null;
if('undefined'===typeof _0x20d5be&&(_0x20d5be='__default',!_0x26b02a['_playLock'])){
for(var _0xbf6e04=0x0,_0x24b11c=0x0;
_0x24b11c<_0x26b02a['_sounds']['length'];
_0x24b11c++)_0x26b02a['_sounds'][_0x24b11c]['_paused']&&!_0x26b02a['_sounds'][_0x24b11c]['_ended']&&(_0xbf6e04++,_0x5e3e51=_0x26b02a['_sounds'][_0x24b11c]['_id']);
0x1===_0xbf6e04?_0x20d5be=null:_0x5e3e51=null;

}
}var _0x527863=_0x5e3e51?_0x26b02a['_soundById'](_0x5e3e51):_0x26b02a['_inactiveSound']();
if(!_0x527863)return null;
_0x5e3e51&&!_0x20d5be&&(_0x20d5be=_0x527863['_sprite']||'__default');
if('loaded'!==_0x26b02a['_state']){
_0x527863['_sprite']=_0x20d5be,_0x527863['_ended']=!0x1;
var _0x4ffaff=_0x527863['_id'];
return _0x26b02a['_queue']['push']({
'event':'play','action':function(){
_0x26b02a['play'](_0x4ffaff);

}
}),_0x4ffaff;

}if(_0x5e3e51&&!_0x527863['_paused'])return _0x4d7c36||_0x26b02a['_loadQueue']('play'),_0x527863['_id'];
_0x26b02a['_webAudio']&&_0xdc215a['_autoResume']();
var _0xb16c35=Math['max'](0x0,0x0<_0x527863['_seek']?_0x527863['_seek']:_0x26b02a['_sprite'][_0x20d5be][0x0]/0x3e8),_0x57e2cc=Math['max'](0x0,(_0x26b02a['_sprite'][_0x20d5be][0x0]+_0x26b02a['_sprite'][_0x20d5be][0x1])/0x3e8-_0xb16c35),_0x596813=0x3e8*_0x57e2cc/Math['abs'](_0x527863['_rate']),_0x37bb25=_0x26b02a['_sprite'][_0x20d5be][0x0]/0x3e8,_0x37fd01=(_0x26b02a['_sprite'][_0x20d5be][0x0]+_0x26b02a['_sprite'][_0x20d5be][0x1])/0x3e8;
_0x527863['_sprite']=_0x20d5be,_0x527863['_ended']=!0x1;
var _0x46290d=function(){
_0x527863['_paused']=!0x1,_0x527863['_seek']=_0xb16c35,_0x527863['_start']=_0x37bb25,_0x527863['_stop']=_0x37fd01,_0x527863['_loop']=!(!_0x527863['_loop']&&!_0x26b02a['_sprite'][_0x20d5be][0x2]);

};
if(_0xb16c35>=_0x37fd01)_0x26b02a['_ended'](_0x527863);
else{
var _0x38c082=_0x527863['_node'];
if(_0x26b02a['_webAudio'])_0x5e3e51=function(){
_0x26b02a['_playLock']=!0x1,_0x46290d(),_0x26b02a['_refreshBuffer'](_0x527863),_0x38c082['gain']['setValueAtTime'](_0x527863['_muted']||_0x26b02a['_muted']?0x0:_0x527863['_volume'],_0xdc215a['ctx']['currentTime']),_0x527863['_playStart']=_0xdc215a['ctx']['currentTime'],'undefined'===typeof _0x38c082['bufferSource']['start']?_0x527863['_loop']?_0x38c082['bufferSource']['noteGrainOn'](0x0,_0xb16c35,0x15180):_0x38c082['bufferSource']['noteGrainOn'](0x0,_0xb16c35,_0x57e2cc):_0x527863['_loop']?_0x38c082['bufferSource']['start'](0x0,_0xb16c35,0x15180):_0x38c082['bufferSource']['start'](0x0,_0xb16c35,_0x57e2cc),Infinity!==_0x596813&&(_0x26b02a['_endTimers'][_0x527863['_id']]=setTimeout(_0x26b02a['_ended']['bind'](_0x26b02a,_0x527863),_0x596813)),_0x4d7c36||setTimeout(function(){
_0x26b02a['_emit']('play',_0x527863['_id']),_0x26b02a['_loadQueue']();

},0x0);

},'running'===_0xdc215a['state']&&'interrupted'!==_0xdc215a['ctx']['state']?_0x5e3e51():(_0x26b02a['_playLock']=!0x0,_0x26b02a['once']('resume',_0x5e3e51),_0x26b02a['_clearTimer'](_0x527863['_id']));
else{
var _0x1941e2=function(){
_0x38c082['currentTime']=_0xb16c35,_0x38c082['muted']=_0x527863['_muted']||_0x26b02a['_muted']||_0xdc215a['_muted']||_0x38c082['muted'],_0x38c082['volume']=_0x527863['_volume']*_0xdc215a['volume'](),_0x38c082['playbackRate']=_0x527863['_rate'];
try{
var _0x71e3ed=_0x38c082['play']();
_0x71e3ed&&'undefined'!==typeof Promise&&(_0x71e3ed instanceof Promise||'function'===typeof _0x71e3ed['then'])?(_0x26b02a['_playLock']=!0x0,_0x46290d(),_0x71e3ed['then'](function(){
_0x26b02a['_playLock']=!0x1,_0x38c082['_unlocked']=!0x0,_0x4d7c36||(_0x26b02a['_emit']('play',_0x527863['_id']),_0x26b02a['_loadQueue']());

})['catch'](function(){
_0x26b02a['_playLock']=!0x1,_0x26b02a['_emit']('playerror',_0x527863['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x527863['_ended']=!0x0,_0x527863['_paused']=!0x0;

})):_0x4d7c36||(_0x26b02a['_playLock']=!0x1,_0x46290d(),_0x26b02a['_emit']('play',_0x527863['_id']),_0x26b02a['_loadQueue']()),_0x38c082['playbackRate']=_0x527863['_rate'],_0x38c082['paused']?_0x26b02a['_emit']('playerror',_0x527863['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x20d5be||_0x527863['_loop']?_0x26b02a['_endTimers'][_0x527863['_id']]=setTimeout(_0x26b02a['_ended']['bind'](_0x26b02a,_0x527863),_0x596813):(_0x26b02a['_endTimers'][_0x527863['_id']]=function(){
_0x26b02a['_ended'](_0x527863),_0x38c082['removeEventListener']('ended',_0x26b02a['_endTimers'][_0x527863['_id']],!0x1);

},_0x38c082['addEventListener']('ended',_0x26b02a['_endTimers'][_0x527863['_id']],!0x1));

}catch(_0x27b298){
_0x26b02a['_emit']('playerror',_0x527863['_id'],_0x27b298);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x38c082['src']&&(_0x38c082['src']=_0x26b02a['_src'],_0x38c082['load']()),_0x5e3e51=window&&window['ejecta']||!_0x38c082['readyState']&&_0xdc215a['_navigator']['isCocoonJS'];
if(0x3<=_0x38c082['readyState']||_0x5e3e51)_0x1941e2();
else{
_0x26b02a['_playLock']=!0x0;
var _0x155c80=function(){
_0x1941e2(),_0x38c082['removeEventListener'](_0xdc215a['_canPlayEvent'],_0x155c80,!0x1);

};
_0x38c082['addEventListener'](_0xdc215a['_canPlayEvent'],_0x155c80,!0x1),_0x26b02a['_clearTimer'](_0x527863['_id']);

}
}return _0x527863['_id'];

}
},'pause':function(_0x192c39,_0x5d54fb){
var _0x4a36e0=this;
if('loaded'!==_0x4a36e0['_state']||_0x4a36e0['_playLock'])return _0x4a36e0['_queue']['push']({
'event':'pause','action':function(){
_0x4a36e0['pause'](_0x192c39);

}
}),_0x4a36e0;
for(var _0x10fd3d=_0x4a36e0['_getSoundIds'](_0x192c39),_0x5cd38d=0x0;
_0x5cd38d<_0x10fd3d['length'];
_0x5cd38d++){
_0x4a36e0['_clearTimer'](_0x10fd3d[_0x5cd38d]);
var _0x5a209e=_0x4a36e0['_soundById'](_0x10fd3d[_0x5cd38d]);
if(_0x5a209e&&!_0x5a209e['_paused']&&(_0x5a209e['_seek']=_0x4a36e0['seek'](_0x10fd3d[_0x5cd38d]),_0x5a209e['_rateSeek']=0x0,_0x5a209e['_paused']=!0x0,_0x4a36e0['_stopFade'](_0x10fd3d[_0x5cd38d]),_0x5a209e['_node'])){
if(_0x4a36e0['_webAudio']){
if(!_0x5a209e['_node']['bufferSource'])continue;
'undefined'===typeof _0x5a209e['_node']['bufferSource']['stop']?_0x5a209e['_node']['bufferSource']['noteOff'](0x0):_0x5a209e['_node']['bufferSource']['stop'](0x0),_0x4a36e0['_cleanBuffer'](_0x5a209e['_node']);

}else(!isNaN(_0x5a209e['_node']['duration'])||Infinity===_0x5a209e['_node']['duration'])&&_0x5a209e['_node']['pause']();

}_0x5d54fb||_0x4a36e0['_emit']('pause',_0x5a209e?_0x5a209e['_id']:null);

}return _0x4a36e0;

},'stop':function(_0x505893,_0x3250ef){
var _0x2f5847=this;
if('loaded'!==_0x2f5847['_state']||_0x2f5847['_playLock'])return _0x2f5847['_queue']['push']({
'event':'stop','action':function(){
_0x2f5847['stop'](_0x505893);

}
}),_0x2f5847;
for(var _0x429a08=_0x2f5847['_getSoundIds'](_0x505893),_0x211ac=0x0;
_0x211ac<_0x429a08['length'];
_0x211ac++){
_0x2f5847['_clearTimer'](_0x429a08[_0x211ac]);
var _0x3409b7=_0x2f5847['_soundById'](_0x429a08[_0x211ac]);
if(_0x3409b7){
_0x3409b7['_seek']=_0x3409b7['_start']||0x0,_0x3409b7['_rateSeek']=0x0,_0x3409b7['_paused']=!0x0,_0x3409b7['_ended']=!0x0,_0x2f5847['_stopFade'](_0x429a08[_0x211ac]);
if(_0x3409b7['_node']){
if(_0x2f5847['_webAudio'])_0x3409b7['_node']['bufferSource']&&('undefined'===typeof _0x3409b7['_node']['bufferSource']['stop']?_0x3409b7['_node']['bufferSource']['noteOff'](0x0):_0x3409b7['_node']['bufferSource']['stop'](0x0),_0x2f5847['_cleanBuffer'](_0x3409b7['_node']));
else{
if(!isNaN(_0x3409b7['_node']['duration'])||Infinity===_0x3409b7['_node']['duration'])_0x3409b7['_node']['currentTime']=_0x3409b7['_start']||0x0,_0x3409b7['_node']['pause'](),Infinity===_0x3409b7['_node']['duration']&&_0x2f5847['_clearSound'](_0x3409b7['_node']);

}
}_0x3250ef||_0x2f5847['_emit']('stop',_0x3409b7['_id']);

}
}return _0x2f5847;

},'mute':function(_0x43cb31,_0x1ef6b0){
var _0xd61aa7=this;
if('loaded'!==_0xd61aa7['_state']||_0xd61aa7['_playLock'])return _0xd61aa7['_queue']['push']({
'event':'mute','action':function(){
_0xd61aa7['mute'](_0x43cb31,_0x1ef6b0);

}
}),_0xd61aa7;
if('undefined'===typeof _0x1ef6b0){
if('boolean'===typeof _0x43cb31)_0xd61aa7['_muted']=_0x43cb31;
else return _0xd61aa7['_muted'];

}for(var _0x4c1b7c=_0xd61aa7['_getSoundIds'](_0x1ef6b0),_0x179dd4=0x0;
_0x179dd4<_0x4c1b7c['length'];
_0x179dd4++){
var _0x40fc13=_0xd61aa7['_soundById'](_0x4c1b7c[_0x179dd4]);
_0x40fc13&&(_0x40fc13['_muted']=_0x43cb31,_0x40fc13['_interval']&&_0xd61aa7['_stopFade'](_0x40fc13['_id']),_0xd61aa7['_webAudio']&&_0x40fc13['_node']?_0x40fc13['_node']['gain']['setValueAtTime'](_0x43cb31?0x0:_0x40fc13['_volume'],_0xdc215a['ctx']['currentTime']):_0x40fc13['_node']&&(_0x40fc13['_node']['muted']=_0xdc215a['_muted']?!0x0:_0x43cb31),_0xd61aa7['_emit']('mute',_0x40fc13['_id']));

}return _0xd61aa7;

},'volume':function(){
var _0x218cb6=this,_0x37f25f=arguments,_0x1f77f3,_0x1c2b1c;
if(0x0===_0x37f25f['length'])return _0x218cb6['_volume'];
0x1===_0x37f25f['length']||0x2===_0x37f25f['length']&&'undefined'===typeof _0x37f25f[0x1]?0x0<=_0x218cb6['_getSoundIds']()['indexOf'](_0x37f25f[0x0])?_0x1c2b1c=parseInt(_0x37f25f[0x0],0xa):_0x1f77f3=parseFloat(_0x37f25f[0x0]):0x2<=_0x37f25f['length']&&(_0x1f77f3=parseFloat(_0x37f25f[0x0]),_0x1c2b1c=parseInt(_0x37f25f[0x1],0xa));
var _0x2fe5f7;
if('undefined'!==typeof _0x1f77f3&&0x0<=_0x1f77f3&&0x1>=_0x1f77f3){
if('loaded'!==_0x218cb6['_state']||_0x218cb6['_playLock'])return _0x218cb6['_queue']['push']({
'event':'volume','action':function(){
_0x218cb6['volume']['apply'](_0x218cb6,_0x37f25f);

}
}),_0x218cb6;
'undefined'===typeof _0x1c2b1c&&(_0x218cb6['_volume']=_0x1f77f3),_0x1c2b1c=_0x218cb6['_getSoundIds'](_0x1c2b1c);
for(var _0x263d4c=0x0;
_0x263d4c<_0x1c2b1c['length'];
_0x263d4c++)if(_0x2fe5f7=_0x218cb6['_soundById'](_0x1c2b1c[_0x263d4c]))_0x2fe5f7['_volume']=_0x1f77f3,_0x37f25f[0x2]||_0x218cb6['_stopFade'](_0x1c2b1c[_0x263d4c]),_0x218cb6['_webAudio']&&_0x2fe5f7['_node']&&!_0x2fe5f7['_muted']?_0x2fe5f7['_node']['gain']['setValueAtTime'](_0x1f77f3,_0xdc215a['ctx']['currentTime']):_0x2fe5f7['_node']&&!_0x2fe5f7['_muted']&&(_0x2fe5f7['_node']['volume']=_0x1f77f3*_0xdc215a['volume']()),_0x218cb6['_emit']('volume',_0x2fe5f7['_id']);

}else return(_0x2fe5f7=_0x1c2b1c?_0x218cb6['_soundById'](_0x1c2b1c):_0x218cb6['_sounds'][0x0])?_0x2fe5f7['_volume']:0x0;
return _0x218cb6;

},'fade':function(_0x2b9250,_0x5f1612,_0x260344,_0x2a412c){
var _0x1a4898=this;
if('loaded'!==_0x1a4898['_state']||_0x1a4898['_playLock'])return _0x1a4898['_queue']['push']({
'event':'fade','action':function(){
_0x1a4898['fade'](_0x2b9250,_0x5f1612,_0x260344,_0x2a412c);

}
}),_0x1a4898;
_0x2b9250=Math['min'](Math['max'](0x0,parseFloat(_0x2b9250)),0x1),_0x5f1612=Math['min'](Math['max'](0x0,parseFloat(_0x5f1612)),0x1),_0x260344=parseFloat(_0x260344),_0x1a4898['volume'](_0x2b9250,_0x2a412c);
for(var _0x33e018=_0x1a4898['_getSoundIds'](_0x2a412c),_0x1c0e00=0x0;
_0x1c0e00<_0x33e018['length'];
_0x1c0e00++){
var _0x5645c5=_0x1a4898['_soundById'](_0x33e018[_0x1c0e00]);
if(_0x5645c5){
_0x2a412c||_0x1a4898['_stopFade'](_0x33e018[_0x1c0e00]);
if(_0x1a4898['_webAudio']&&!_0x5645c5['_muted']){
var _0x4e553c=_0xdc215a['ctx']['currentTime'],_0x158886=_0x4e553c+_0x260344/0x3e8;
_0x5645c5['_volume']=_0x2b9250,_0x5645c5['_node']['gain']['setValueAtTime'](_0x2b9250,_0x4e553c),_0x5645c5['_node']['gain']['linearRampToValueAtTime'](_0x5f1612,_0x158886);

}_0x1a4898['_startFadeInterval'](_0x5645c5,_0x2b9250,_0x5f1612,_0x260344,_0x33e018[_0x1c0e00],'undefined'===typeof _0x2a412c);

}
}return _0x1a4898;

},'_startFadeInterval':function(_0xc735d4,_0x2164a6,_0x4f28a7,_0x263621,_0x4476b3,_0x13c3a3){
var _0x4faa84=this,_0x4d53ed=_0x2164a6,_0x59f92c=_0x4f28a7-_0x2164a6;
_0x4476b3=Math['abs'](_0x59f92c/0.01),_0x4476b3=Math['max'](0x4,0x0<_0x4476b3?_0x263621/_0x4476b3:_0x263621);
var _0x3a90bd=Date['now']();
_0xc735d4['_fadeTo']=_0x4f28a7,_0xc735d4['_interval']=setInterval(function(){
var _0x5a02b9=(Date['now']()-_0x3a90bd)/_0x263621;
_0x3a90bd=Date['now'](),_0x4d53ed+=_0x59f92c*_0x5a02b9,_0x4d53ed=0x0>_0x59f92c?Math['max'](_0x4f28a7,_0x4d53ed):Math['min'](_0x4f28a7,_0x4d53ed),_0x4d53ed=Math['round'](0x64*_0x4d53ed)/0x64,_0x4faa84['_webAudio']?_0xc735d4['_volume']=_0x4d53ed:_0x4faa84['volume'](_0x4d53ed,_0xc735d4['_id'],!0x0),_0x13c3a3&&(_0x4faa84['_volume']=_0x4d53ed);
if(_0x4f28a7<_0x2164a6&&_0x4d53ed<=_0x4f28a7||_0x4f28a7>_0x2164a6&&_0x4d53ed>=_0x4f28a7)clearInterval(_0xc735d4['_interval']),_0xc735d4['_interval']=null,_0xc735d4['_fadeTo']=null,_0x4faa84['volume'](_0x4f28a7,_0xc735d4['_id']),_0x4faa84['_emit']('fade',_0xc735d4['_id']);

},_0x4476b3);

},'_stopFade':function(_0x3766b7){
var _0x42ff2d=this['_soundById'](_0x3766b7);
return _0x42ff2d&&_0x42ff2d['_interval']&&(this['_webAudio']&&_0x42ff2d['_node']['gain']['cancelScheduledValues'](_0xdc215a['ctx']['currentTime']),clearInterval(_0x42ff2d['_interval']),_0x42ff2d['_interval']=null,this['volume'](_0x42ff2d['_fadeTo'],_0x3766b7),_0x42ff2d['_fadeTo']=null,this['_emit']('fade',_0x3766b7)),this;

},'loop':function(){
var _0x3283e9=arguments,_0x2cdbf9,_0x55bb25;
if(0x0===_0x3283e9['length'])return this['_loop'];
if(0x1===_0x3283e9['length']){
if('boolean'===typeof _0x3283e9[0x0])this['_loop']=_0x2cdbf9=_0x3283e9[0x0];
else return(_0x3283e9=this['_soundById'](parseInt(_0x3283e9[0x0],0xa)))?_0x3283e9['_loop']:!0x1;

}else 0x2===_0x3283e9['length']&&(_0x2cdbf9=_0x3283e9[0x0],_0x55bb25=parseInt(_0x3283e9[0x1],0xa));
_0x55bb25=this['_getSoundIds'](_0x55bb25);
for(var _0x4031e0=0x0;
_0x4031e0<_0x55bb25['length'];
_0x4031e0++)if(_0x3283e9=this['_soundById'](_0x55bb25[_0x4031e0])){
if(_0x3283e9['_loop']=_0x2cdbf9,this['_webAudio']&&_0x3283e9['_node']&&_0x3283e9['_node']['bufferSource']&&(_0x3283e9['_node']['bufferSource']['loop']=_0x2cdbf9))_0x3283e9['_node']['bufferSource']['loopStart']=_0x3283e9['_start']||0x0,_0x3283e9['_node']['bufferSource']['loopEnd']=_0x3283e9['_stop'];

}return this;

},'rate':function(){
var _0x5781b8=this,_0x491b96=arguments,_0x10ba4d,_0x25b5e6;
0x0===_0x491b96['length']?_0x25b5e6=_0x5781b8['_sounds'][0x0]['_id']:0x1===_0x491b96['length']?0x0<=_0x5781b8['_getSoundIds']()['indexOf'](_0x491b96[0x0])?_0x25b5e6=parseInt(_0x491b96[0x0],0xa):_0x10ba4d=parseFloat(_0x491b96[0x0]):0x2===_0x491b96['length']&&(_0x10ba4d=parseFloat(_0x491b96[0x0]),_0x25b5e6=parseInt(_0x491b96[0x1],0xa));
var _0x4dc07a;
if('number'===typeof _0x10ba4d){
if('loaded'!==_0x5781b8['_state']||_0x5781b8['_playLock'])return _0x5781b8['_queue']['push']({
'event':'rate','action':function(){
_0x5781b8['rate']['apply'](_0x5781b8,_0x491b96);

}
}),_0x5781b8;
'undefined'===typeof _0x25b5e6&&(_0x5781b8['_rate']=_0x10ba4d),_0x25b5e6=_0x5781b8['_getSoundIds'](_0x25b5e6);
for(var _0x152cbc=0x0;
_0x152cbc<_0x25b5e6['length'];
_0x152cbc++)if(_0x4dc07a=_0x5781b8['_soundById'](_0x25b5e6[_0x152cbc])){
_0x5781b8['playing'](_0x25b5e6[_0x152cbc])&&(_0x4dc07a['_rateSeek']=_0x5781b8['seek'](_0x25b5e6[_0x152cbc]),_0x4dc07a['_playStart']=_0x5781b8['_webAudio']?_0xdc215a['ctx']['currentTime']:_0x4dc07a['_playStart']),_0x4dc07a['_rate']=_0x10ba4d,_0x5781b8['_webAudio']&&_0x4dc07a['_node']&&_0x4dc07a['_node']['bufferSource']?_0x4dc07a['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x10ba4d,_0xdc215a['ctx']['currentTime']):_0x4dc07a['_node']&&(_0x4dc07a['_node']['playbackRate']=_0x10ba4d);
var _0x3df2f0=_0x5781b8['seek'](_0x25b5e6[_0x152cbc]),_0x3df2f0=0x3e8*((_0x5781b8['_sprite'][_0x4dc07a['_sprite']][0x0]+_0x5781b8['_sprite'][_0x4dc07a['_sprite']][0x1])/0x3e8-_0x3df2f0)/Math['abs'](_0x4dc07a['_rate']);
if(_0x5781b8['_endTimers'][_0x25b5e6[_0x152cbc]]||!_0x4dc07a['_paused'])_0x5781b8['_clearTimer'](_0x25b5e6[_0x152cbc]),_0x5781b8['_endTimers'][_0x25b5e6[_0x152cbc]]=setTimeout(_0x5781b8['_ended']['bind'](_0x5781b8,_0x4dc07a),_0x3df2f0);
_0x5781b8['_emit']('rate',_0x4dc07a['_id']);

}
}else return(_0x4dc07a=_0x5781b8['_soundById'](_0x25b5e6))?_0x4dc07a['_rate']:_0x5781b8['_rate'];
return _0x5781b8;

},'seek':function(){
var _0x1b45b8=this,_0x27cea0=arguments,_0x1347c3,_0x157128;
0x0===_0x27cea0['length']?_0x157128=_0x1b45b8['_sounds'][0x0]['_id']:0x1===_0x27cea0['length']?0x0<=_0x1b45b8['_getSoundIds']()['indexOf'](_0x27cea0[0x0])?_0x157128=parseInt(_0x27cea0[0x0],0xa):_0x1b45b8['_sounds']['length']&&(_0x157128=_0x1b45b8['_sounds'][0x0]['_id'],_0x1347c3=parseFloat(_0x27cea0[0x0])):0x2===_0x27cea0['length']&&(_0x1347c3=parseFloat(_0x27cea0[0x0]),_0x157128=parseInt(_0x27cea0[0x1],0xa));
if('undefined'===typeof _0x157128)return _0x1b45b8;
if('loaded'!==_0x1b45b8['_state']||_0x1b45b8['_playLock'])return _0x1b45b8['_queue']['push']({
'event':'seek','action':function(){
_0x1b45b8['seek']['apply'](_0x1b45b8,_0x27cea0);

}
}),_0x1b45b8;
var _0x1c1950=_0x1b45b8['_soundById'](_0x157128);
if(_0x1c1950){
if('number'===typeof _0x1347c3&&0x0<=_0x1347c3){
var _0x45a629=_0x1b45b8['playing'](_0x157128);
_0x45a629&&_0x1b45b8['pause'](_0x157128,!0x0),_0x1c1950['_seek']=_0x1347c3,_0x1c1950['_ended']=!0x1,_0x1b45b8['_clearTimer'](_0x157128),!_0x1b45b8['_webAudio']&&_0x1c1950['_node']&&!isNaN(_0x1c1950['_node']['duration'])&&(_0x1c1950['_node']['currentTime']=_0x1347c3);
var _0x1fb4bc=function(){
_0x1b45b8['_emit']('seek',_0x157128),_0x45a629&&_0x1b45b8['play'](_0x157128,!0x0);

};
if(_0x45a629&&!_0x1b45b8['_webAudio']){
var _0x20c501=function(){
_0x1b45b8['_playLock']?setTimeout(_0x20c501,0x0):_0x1fb4bc();

};
setTimeout(_0x20c501,0x0);

}else _0x1fb4bc();

}else return _0x1b45b8['_webAudio']?(_0x1347c3=_0x1b45b8['playing'](_0x157128)?_0xdc215a['ctx']['currentTime']-_0x1c1950['_playStart']:0x0,_0x1c1950['_seek']+((_0x1c1950['_rateSeek']?_0x1c1950['_rateSeek']-_0x1c1950['_seek']:0x0)+_0x1347c3*Math['abs'](_0x1c1950['_rate']))):_0x1c1950['_node']['currentTime'];

}return _0x1b45b8;

},'playing':function(_0x280bcd){
if('number'===typeof _0x280bcd)return(_0x280bcd=this['_soundById'](_0x280bcd))?!_0x280bcd['_paused']:!0x1;
for(_0x280bcd=0x0;
_0x280bcd<this['_sounds']['length'];
_0x280bcd++)if(!this['_sounds'][_0x280bcd]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x2136af){
var _0x227da3=this['_duration'];
return(_0x2136af=this['_soundById'](_0x2136af))&&(_0x227da3=this['_sprite'][_0x2136af['_sprite']][0x1]/0x3e8),_0x227da3;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x5dc569=this['_sounds'],_0x5b162e=0x0;
_0x5b162e<_0x5dc569['length'];
_0x5b162e++)_0x5dc569[_0x5b162e]['_paused']||this['stop'](_0x5dc569[_0x5b162e]['_id']),this['_webAudio']||(this['_clearSound'](_0x5dc569[_0x5b162e]['_node']),_0x5dc569[_0x5b162e]['_node']['removeEventListener']('error',_0x5dc569[_0x5b162e]['_errorFn'],!0x1),_0x5dc569[_0x5b162e]['_node']['removeEventListener'](_0xdc215a['_canPlayEvent'],_0x5dc569[_0x5b162e]['_loadFn'],!0x1),_0xdc215a['_releaseHtml5Audio'](_0x5dc569[_0x5b162e]['_node'])),delete _0x5dc569[_0x5b162e]['_node'],this['_clearTimer'](_0x5dc569[_0x5b162e]['_id']);
_0x5b162e=_0xdc215a['_howls']['indexOf'](this),0x0<=_0x5b162e&&_0xdc215a['_howls']['splice'](_0x5b162e,0x1),_0x5dc569=!0x0;
for(_0x5b162e=0x0;
_0x5b162e<_0xdc215a['_howls']['length'];
_0x5b162e++)if(_0xdc215a['_howls'][_0x5b162e]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0xdc215a['_howls'][_0x5b162e]['_src'])){
_0x5dc569=!0x1;
break;

}return _0x5e522b&&_0x5dc569&&delete _0x5e522b[this['_src']],_0xdc215a['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x5b5644,_0x3beb68,_0x147baf,_0x367baf){
return _0x5b5644=this['_on'+_0x5b5644],'function'===typeof _0x3beb68&&_0x5b5644['push'](_0x367baf?{
'id':_0x147baf,'fn':_0x3beb68,'once':_0x367baf
}:{
'id':_0x147baf,'fn':_0x3beb68
}),this;

},'off':function(_0x1dc008,_0xf14b00,_0x15df34){
var _0x379cec=this['_on'+_0x1dc008],_0x480f5c=0x0;
'number'===typeof _0xf14b00&&(_0x15df34=_0xf14b00,_0xf14b00=null);
if(_0xf14b00||_0x15df34)for(_0x480f5c=0x0;
_0x480f5c<_0x379cec['length'];
_0x480f5c++){
if(_0x1dc008=_0x15df34===_0x379cec[_0x480f5c]['id'],_0xf14b00===_0x379cec[_0x480f5c]['fn']&&_0x1dc008||!_0xf14b00&&_0x1dc008){
_0x379cec['splice'](_0x480f5c,0x1);
break;

}
}else{
if(_0x1dc008)this['_on'+_0x1dc008]=[];
else{
_0xf14b00=Object['keys'](this);
for(_0x480f5c=0x0;
_0x480f5c<_0xf14b00['length'];
_0x480f5c++)0x0===_0xf14b00[_0x480f5c]['indexOf']('_on')&&Array['isArray'](this[_0xf14b00[_0x480f5c]])&&(this[_0xf14b00[_0x480f5c]]=[]);

}
}return this;

},'once':function(_0x138d39,_0x3113e8,_0x2bb68e){
return this['on'](_0x138d39,_0x3113e8,_0x2bb68e,0x1),this;

},'_emit':function(_0x5adba2,_0x3c679f,_0x1b4876){
for(var _0x1a992d=this['_on'+_0x5adba2],_0x1e3604=_0x1a992d['length']-0x1;
0x0<=_0x1e3604;
_0x1e3604--)if(!_0x1a992d[_0x1e3604]['id']||_0x1a992d[_0x1e3604]['id']===_0x3c679f||'load'===_0x5adba2)setTimeout(function(_0x385170){
_0x385170['call'](this,_0x3c679f,_0x1b4876);

}['bind'](this,_0x1a992d[_0x1e3604]['fn']),0x0),_0x1a992d[_0x1e3604]['once']&&this['off'](_0x5adba2,_0x1a992d[_0x1e3604]['fn'],_0x1a992d[_0x1e3604]['id']);
return this['_loadQueue'](_0x5adba2),this;

},'_loadQueue':function(_0x4821a9){
if(0x0<this['_queue']['length']){
var _0x161653=this['_queue'][0x0];
_0x161653['event']===_0x4821a9&&(this['_queue']['shift'](),this['_loadQueue']()),_0x4821a9||_0x161653['action']();

}return this;

},'_ended':function(_0x195eb9){
var _0x3e8c75=_0x195eb9['_sprite'];
if(!this['_webAudio']&&_0x195eb9['_node']&&!_0x195eb9['_node']['paused']&&!_0x195eb9['_node']['ended']&&_0x195eb9['_node']['currentTime']<_0x195eb9['_stop'])return setTimeout(this['_ended']['bind'](this,_0x195eb9),0x64),this;
_0x3e8c75=!(!_0x195eb9['_loop']&&!this['_sprite'][_0x3e8c75][0x2]),this['_emit']('end',_0x195eb9['_id']),!this['_webAudio']&&_0x3e8c75&&this['stop'](_0x195eb9['_id'],!0x0)['play'](_0x195eb9['_id']);
if(this['_webAudio']&&_0x3e8c75){
this['_emit']('play',_0x195eb9['_id']),_0x195eb9['_seek']=_0x195eb9['_start']||0x0,_0x195eb9['_rateSeek']=0x0,_0x195eb9['_playStart']=_0xdc215a['ctx']['currentTime'];
var _0x2748f8=0x3e8*(_0x195eb9['_stop']-_0x195eb9['_start'])/Math['abs'](_0x195eb9['_rate']);
this['_endTimers'][_0x195eb9['_id']]=setTimeout(this['_ended']['bind'](this,_0x195eb9),_0x2748f8);

}return this['_webAudio']&&!_0x3e8c75&&(_0x195eb9['_paused']=!0x0,_0x195eb9['_ended']=!0x0,_0x195eb9['_seek']=_0x195eb9['_start']||0x0,_0x195eb9['_rateSeek']=0x0,this['_clearTimer'](_0x195eb9['_id']),this['_cleanBuffer'](_0x195eb9['_node']),_0xdc215a['_autoSuspend']()),!this['_webAudio']&&!_0x3e8c75&&this['stop'](_0x195eb9['_id'],!0x0),this;

},'_clearTimer':function(_0x3b19a3){
if(this['_endTimers'][_0x3b19a3]){
if('function'!==typeof this['_endTimers'][_0x3b19a3])clearTimeout(this['_endTimers'][_0x3b19a3]);
else{
var _0x4f1f56=this['_soundById'](_0x3b19a3);
_0x4f1f56&&_0x4f1f56['_node']&&_0x4f1f56['_node']['removeEventListener']('ended',this['_endTimers'][_0x3b19a3],!0x1);

}delete this['_endTimers'][_0x3b19a3];

}return this;

},'_soundById':function(_0x1d9067){
for(var _0x478e66=0x0;
_0x478e66<this['_sounds']['length'];
_0x478e66++)if(_0x1d9067===this['_sounds'][_0x478e66]['_id'])return this['_sounds'][_0x478e66];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x12f288=0x0;
_0x12f288<this['_sounds']['length'];
_0x12f288++)if(this['_sounds'][_0x12f288]['_ended'])return this['_sounds'][_0x12f288]['reset']();
return new _0x18c721(this);

},'_drain':function(){
var _0xd659c1=this['_pool'],_0x30b6ba=0x0,_0x1ab11e=0x0;
if(!(this['_sounds']['length']<_0xd659c1)){
for(_0x1ab11e=0x0;
_0x1ab11e<this['_sounds']['length'];
_0x1ab11e++)this['_sounds'][_0x1ab11e]['_ended']&&_0x30b6ba++;
for(_0x1ab11e=this['_sounds']['length']-0x1;
0x0<=_0x1ab11e&&!(_0x30b6ba<=_0xd659c1);
_0x1ab11e--)this['_sounds'][_0x1ab11e]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x1ab11e]['_node']&&this['_sounds'][_0x1ab11e]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x1ab11e,0x1),_0x30b6ba--);

}
},'_getSoundIds':function(_0x36e5af){
if('undefined'===typeof _0x36e5af){
_0x36e5af=[];
for(var _0x1b6efb=0x0;
_0x1b6efb<this['_sounds']['length'];
_0x1b6efb++)_0x36e5af['push'](this['_sounds'][_0x1b6efb]['_id']);
return _0x36e5af;

}return[_0x36e5af];

},'_refreshBuffer':function(_0x288437){
_0x288437['_node']['bufferSource']=_0xdc215a['ctx']['createBufferSource'](),_0x288437['_node']['bufferSource']['buffer']=_0x5e522b[this['_src']],_0x288437['_panner']?_0x288437['_node']['bufferSource']['connect'](_0x288437['_panner']):_0x288437['_node']['bufferSource']['connect'](_0x288437['_node']);
if(_0x288437['_node']['bufferSource']['loop']=_0x288437['_loop'])_0x288437['_node']['bufferSource']['loopStart']=_0x288437['_start']||0x0,_0x288437['_node']['bufferSource']['loopEnd']=_0x288437['_stop']||0x0;
return _0x288437['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x288437['_rate'],_0xdc215a['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x111da4){
var _0x36b7bd=_0xdc215a['_navigator']&&0x0<=_0xdc215a['_navigator']['vendor']['indexOf']('Apple');
if(_0xdc215a['_scratchBuffer']&&_0x111da4['bufferSource']&&(_0x111da4['bufferSource']['onended']=null,_0x111da4['bufferSource']['disconnect'](0x0),_0x36b7bd))try{
_0x111da4['bufferSource']['buffer']=_0xdc215a['_scratchBuffer'];

}catch(_0x5b4f96){

}return _0x111da4['bufferSource']=null,this;

},'_clearSound':function(_0x3298af){
/MSIE |Trident\//['test'](_0xdc215a['_navigator']&&_0xdc215a['_navigator']['userAgent'])||(_0x3298af['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x18c721=function(_0x1738df){
this['_parent']=_0x1738df,this['init']();

};
_0x18c721['prototype']={
'init':function(){
var _0x10843c=this['_parent'];
return this['_muted']=_0x10843c['_muted'],this['_loop']=_0x10843c['_loop'],this['_volume']=_0x10843c['_volume'],this['_rate']=_0x10843c['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0xdc215a['_counter'],_0x10843c['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x1557e8=this['_parent'],_0x1963c3=_0xdc215a['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x1557e8['_webAudio']?(this['_node']='undefined'===typeof _0xdc215a['ctx']['createGain']?_0xdc215a['ctx']['createGainNode']():_0xdc215a['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x1963c3,_0xdc215a['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0xdc215a['masterGain'])):_0xdc215a['noAudio']||(this['_node']=_0xdc215a['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0xdc215a['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x1557e8['_src'],this['_node']['preload']=!0x0===_0x1557e8['_preload']?'auto':_0x1557e8['_preload'],this['_node']['volume']=_0x1963c3*_0xdc215a['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x16378e=this['_parent'];
return this['_muted']=_0x16378e['_muted'],this['_loop']=_0x16378e['_loop'],this['_volume']=_0x16378e['_volume'],this['_rate']=_0x16378e['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0xdc215a['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x58bb8a=this['_parent'];
_0x58bb8a['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x58bb8a['_sprite'])['length']&&(_0x58bb8a['_sprite']={
'__default':[0x0,0x3e8*_0x58bb8a['_duration']]
}),'loaded'!==_0x58bb8a['_state']&&(_0x58bb8a['_state']='loaded',_0x58bb8a['_emit']('load'),_0x58bb8a['_loadQueue']()),this['_node']['removeEventListener'](_0xdc215a['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x5e522b={

},_0x135ec5=function(_0x41b8c2,_0x14049c){
var _0x3b8567=function(){
_0x14049c['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x523178=function(_0x1b795a){
_0x1b795a&&0x0<_0x14049c['_sounds']['length']?(_0x5e522b[_0x14049c['_src']]=_0x1b795a,_0x2f0d29(_0x14049c,_0x1b795a)):_0x3b8567();

};
'undefined'!==typeof Promise&&0x1===_0xdc215a['ctx']['decodeAudioData']['length']?_0xdc215a['ctx']['decodeAudioData'](_0x41b8c2)['then'](_0x523178)['catch'](_0x3b8567):_0xdc215a['ctx']['decodeAudioData'](_0x41b8c2,_0x523178,_0x3b8567);

},_0x2f0d29=function(_0x58df91,_0x4a78d2){
_0x4a78d2&&!_0x58df91['_duration']&&(_0x58df91['_duration']=_0x4a78d2['duration']),0x0===Object['keys'](_0x58df91['_sprite'])['length']&&(_0x58df91['_sprite']={
'__default':[0x0,0x3e8*_0x58df91['_duration']]
}),'loaded'!==_0x58df91['_state']&&(_0x58df91['_state']='loaded',_0x58df91['_emit']('load'),_0x58df91['_loadQueue']());

},_0x599021=function(){
if(_0xdc215a['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0xdc215a['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0xdc215a['ctx']=new webkitAudioContext():_0xdc215a['usingWebAudio']=!0x1;

}catch(_0x1cc0ff){
_0xdc215a['usingWebAudio']=!0x1;

}_0xdc215a['ctx']||(_0xdc215a['usingWebAudio']=!0x1);
var _0x23f8b2=/iP(hone|od|ad)/['test'](_0xdc215a['_navigator']&&_0xdc215a['_navigator']['platform']),_0x398455=_0xdc215a['_navigator']&&_0xdc215a['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x398455=_0x398455?parseInt(_0x398455[0x1],0xa):null;
_0x23f8b2&&_0x398455&&0x9>_0x398455&&(_0x23f8b2=/safari/['test'](_0xdc215a['_navigator']&&_0xdc215a['_navigator']['userAgent']['toLowerCase']()),_0xdc215a['_navigator']&&!_0x23f8b2&&(_0xdc215a['usingWebAudio']=!0x1)),_0xdc215a['usingWebAudio']&&(_0xdc215a['masterGain']='undefined'===typeof _0xdc215a['ctx']['createGain']?_0xdc215a['ctx']['createGainNode']():_0xdc215a['ctx']['createGain'](),_0xdc215a['masterGain']['gain']['setValueAtTime'](_0xdc215a['_muted']?0x0:_0xdc215a['_volume'],_0xdc215a['ctx']['currentTime']),_0xdc215a['masterGain']['connect'](_0xdc215a['ctx']['destination'])),_0xdc215a['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0xdc215a,'Howl':_0x27eb63
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0xdc215a,exports['Howl']=_0x27eb63),'undefined'!==typeof global?(global['HowlerGlobal']=_0x290a9d,global['Howler']=_0xdc215a,global['Howl']=_0x27eb63,global['Sound']=_0x18c721):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x290a9d,window['Howler']=_0xdc215a,window['Howl']=_0x27eb63,window['Sound']=_0x18c721);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x30150f){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x276812=this['_howls']['length']-0x1;
0x0<=_0x276812;
_0x276812--)this['_howls'][_0x276812]['stereo'](_0x30150f);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x32845e,_0x17bc1b,_0x1b004a){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x17bc1b='number'!==typeof _0x17bc1b?this['_pos'][0x1]:_0x17bc1b,_0x1b004a='number'!==typeof _0x1b004a?this['_pos'][0x2]:_0x1b004a;
if('number'===typeof _0x32845e)this['_pos']=[_0x32845e,_0x17bc1b,_0x1b004a],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x1bbf89,_0x3920b0,_0x2bf200,_0x1a1333,_0x3e530a,_0x52155f){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x14343a=this['_orientation'];
_0x3920b0='number'!==typeof _0x3920b0?_0x14343a[0x1]:_0x3920b0,_0x2bf200='number'!==typeof _0x2bf200?_0x14343a[0x2]:_0x2bf200,_0x1a1333='number'!==typeof _0x1a1333?_0x14343a[0x3]:_0x1a1333,_0x3e530a='number'!==typeof _0x3e530a?_0x14343a[0x4]:_0x3e530a,_0x52155f='number'!==typeof _0x52155f?_0x14343a[0x5]:_0x52155f;
if('number'===typeof _0x1bbf89)this['_orientation']=[_0x1bbf89,_0x3920b0,_0x2bf200,_0x1a1333,_0x3e530a,_0x52155f],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x1bbf89,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x3920b0,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x2bf200,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x1a1333,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x3e530a,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x52155f,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x1bbf89,_0x3920b0,_0x2bf200,_0x1a1333,_0x3e530a,_0x52155f);
else return _0x14343a;
return this;

};
var _0x36fb03=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x1066d){
return this['_orientation']=_0x1066d['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x1066d['stereo']||null,this['_pos']=_0x1066d['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x1066d['coneInnerAngle']?_0x1066d['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x1066d['coneOuterAngle']?_0x1066d['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x1066d['coneOuterGain']?_0x1066d['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x1066d['distanceModel']?_0x1066d['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x1066d['maxDistance']?_0x1066d['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x1066d['panningModel']?_0x1066d['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x1066d['refDistance']?_0x1066d['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x1066d['rolloffFactor']?_0x1066d['rolloffFactor']:0x1
},this['_onstereo']=_0x1066d['onstereo']?[{
'fn':_0x1066d['onstereo']
}]:[],this['_onpos']=_0x1066d['onpos']?[{
'fn':_0x1066d['onpos']
}]:[],this['_onorientation']=_0x1066d['onorientation']?[{
'fn':_0x1066d['onorientation']
}]:[],_0x36fb03['call'](this,_0x1066d);

},Howl['prototype']['stereo']=function(_0x3e29a8,_0x55d7a4){
var _0x3646c6=this;
if(!_0x3646c6['_webAudio'])return _0x3646c6;
if('loaded'!==_0x3646c6['_state'])return _0x3646c6['_queue']['push']({
'event':'stereo','action':function(){
_0x3646c6['stereo'](_0x3e29a8,_0x55d7a4);

}
}),_0x3646c6;
var _0x1881c1='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x55d7a4){
if('number'===typeof _0x3e29a8)_0x3646c6['_stereo']=_0x3e29a8,_0x3646c6['_pos']=[_0x3e29a8,0x0,0x0];
else return _0x3646c6['_stereo'];

}for(var _0x51fd4b=_0x3646c6['_getSoundIds'](_0x55d7a4),_0x4fb48c=0x0;
_0x4fb48c<_0x51fd4b['length'];
_0x4fb48c++){
var _0x45e411=_0x3646c6['_soundById'](_0x51fd4b[_0x4fb48c]);
if(_0x45e411){
if('number'===typeof _0x3e29a8)_0x45e411['_stereo']=_0x3e29a8,_0x45e411['_pos']=[_0x3e29a8,0x0,0x0],_0x45e411['_node']&&(_0x45e411['_pannerAttr']['panningModel']='equalpower',(!_0x45e411['_panner']||!_0x45e411['_panner']['pan'])&&_0x45f9f1(_0x45e411,_0x1881c1),'spatial'===_0x1881c1?'undefined'!==typeof _0x45e411['_panner']['positionX']?(_0x45e411['_panner']['positionX']['setValueAtTime'](_0x3e29a8,Howler['ctx']['currentTime']),_0x45e411['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x45e411['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x45e411['_panner']['setPosition'](_0x3e29a8,0x0,0x0):_0x45e411['_panner']['pan']['setValueAtTime'](_0x3e29a8,Howler['ctx']['currentTime'])),_0x3646c6['_emit']('stereo',_0x45e411['_id']);
else return _0x45e411['_stereo'];

}
}return _0x3646c6;

},Howl['prototype']['pos']=function(_0x359b96,_0x36c9d9,_0x1eae12,_0x64a4c6){
var _0x347ff1=this;
if(!_0x347ff1['_webAudio'])return _0x347ff1;
if('loaded'!==_0x347ff1['_state'])return _0x347ff1['_queue']['push']({
'event':'pos','action':function(){
_0x347ff1['pos'](_0x359b96,_0x36c9d9,_0x1eae12,_0x64a4c6);

}
}),_0x347ff1;
_0x36c9d9='number'!==typeof _0x36c9d9?0x0:_0x36c9d9,_0x1eae12='number'!==typeof _0x1eae12?-0.5:_0x1eae12;
if('undefined'===typeof _0x64a4c6){
if('number'===typeof _0x359b96)_0x347ff1['_pos']=[_0x359b96,_0x36c9d9,_0x1eae12];
else return _0x347ff1['_pos'];

}for(var _0x88fba=_0x347ff1['_getSoundIds'](_0x64a4c6),_0x214450=0x0;
_0x214450<_0x88fba['length'];
_0x214450++){
var _0x2d8b4a=_0x347ff1['_soundById'](_0x88fba[_0x214450]);
if(_0x2d8b4a){
if('number'===typeof _0x359b96)_0x2d8b4a['_pos']=[_0x359b96,_0x36c9d9,_0x1eae12],_0x2d8b4a['_node']&&((!_0x2d8b4a['_panner']||_0x2d8b4a['_panner']['pan'])&&_0x45f9f1(_0x2d8b4a,'spatial'),'undefined'!==typeof _0x2d8b4a['_panner']['positionX']?(_0x2d8b4a['_panner']['positionX']['setValueAtTime'](_0x359b96,Howler['ctx']['currentTime']),_0x2d8b4a['_panner']['positionY']['setValueAtTime'](_0x36c9d9,Howler['ctx']['currentTime']),_0x2d8b4a['_panner']['positionZ']['setValueAtTime'](_0x1eae12,Howler['ctx']['currentTime'])):_0x2d8b4a['_panner']['setPosition'](_0x359b96,_0x36c9d9,_0x1eae12)),_0x347ff1['_emit']('pos',_0x2d8b4a['_id']);
else return _0x2d8b4a['_pos'];

}
}return _0x347ff1;

},Howl['prototype']['orientation']=function(_0x1366a2,_0x5f3863,_0x4b67e8,_0xe206ec){
var _0x51f4d3=this;
if(!_0x51f4d3['_webAudio'])return _0x51f4d3;
if('loaded'!==_0x51f4d3['_state'])return _0x51f4d3['_queue']['push']({
'event':'orientation','action':function(){
_0x51f4d3['orientation'](_0x1366a2,_0x5f3863,_0x4b67e8,_0xe206ec);

}
}),_0x51f4d3;
_0x5f3863='number'!==typeof _0x5f3863?_0x51f4d3['_orientation'][0x1]:_0x5f3863,_0x4b67e8='number'!==typeof _0x4b67e8?_0x51f4d3['_orientation'][0x2]:_0x4b67e8;
if('undefined'===typeof _0xe206ec){
if('number'===typeof _0x1366a2)_0x51f4d3['_orientation']=[_0x1366a2,_0x5f3863,_0x4b67e8];
else return _0x51f4d3['_orientation'];

}for(var _0x4c627c=_0x51f4d3['_getSoundIds'](_0xe206ec),_0x590296=0x0;
_0x590296<_0x4c627c['length'];
_0x590296++){
var _0x1bcc5e=_0x51f4d3['_soundById'](_0x4c627c[_0x590296]);
if(_0x1bcc5e){
if('number'===typeof _0x1366a2)_0x1bcc5e['_orientation']=[_0x1366a2,_0x5f3863,_0x4b67e8],_0x1bcc5e['_node']&&(_0x1bcc5e['_panner']||(_0x1bcc5e['_pos']||(_0x1bcc5e['_pos']=_0x51f4d3['_pos']||[0x0,0x0,-0.5]),_0x45f9f1(_0x1bcc5e,'spatial')),'undefined'!==typeof _0x1bcc5e['_panner']['orientationX']?(_0x1bcc5e['_panner']['orientationX']['setValueAtTime'](_0x1366a2,Howler['ctx']['currentTime']),_0x1bcc5e['_panner']['orientationY']['setValueAtTime'](_0x5f3863,Howler['ctx']['currentTime']),_0x1bcc5e['_panner']['orientationZ']['setValueAtTime'](_0x4b67e8,Howler['ctx']['currentTime'])):_0x1bcc5e['_panner']['setOrientation'](_0x1366a2,_0x5f3863,_0x4b67e8)),_0x51f4d3['_emit']('orientation',_0x1bcc5e['_id']);
else return _0x1bcc5e['_orientation'];

}
}return _0x51f4d3;

},Howl['prototype']['pannerAttr']=function(){
var _0x241873=arguments,_0x11ec18,_0x32c44e;
if(!this['_webAudio'])return this;
if(0x0===_0x241873['length'])return this['_pannerAttr'];
if(0x1===_0x241873['length']){
if('object'===typeof _0x241873[0x0])_0x11ec18=_0x241873[0x0],'undefined'===typeof _0x32c44e&&(_0x11ec18['pannerAttr']||(_0x11ec18['pannerAttr']={
'coneInnerAngle':_0x11ec18['coneInnerAngle'],'coneOuterAngle':_0x11ec18['coneOuterAngle'],'coneOuterGain':_0x11ec18['coneOuterGain'],'distanceModel':_0x11ec18['distanceModel'],'maxDistance':_0x11ec18['maxDistance'],'refDistance':_0x11ec18['refDistance'],'rolloffFactor':_0x11ec18['rolloffFactor'],'panningModel':_0x11ec18['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x11ec18['pannerAttr']['coneInnerAngle']?_0x11ec18['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x11ec18['pannerAttr']['coneOuterAngle']?_0x11ec18['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x11ec18['pannerAttr']['coneOuterGain']?_0x11ec18['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x11ec18['pannerAttr']['distanceModel']?_0x11ec18['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x11ec18['pannerAttr']['maxDistance']?_0x11ec18['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x11ec18['pannerAttr']['refDistance']?_0x11ec18['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x11ec18['pannerAttr']['rolloffFactor']?_0x11ec18['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x11ec18['pannerAttr']['panningModel']?_0x11ec18['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x241873=this['_soundById'](parseInt(_0x241873[0x0],0xa)))?_0x241873['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x241873['length']&&(_0x11ec18=_0x241873[0x0],_0x32c44e=parseInt(_0x241873[0x1],0xa));
_0x32c44e=this['_getSoundIds'](_0x32c44e);
for(var _0x5bc10b=0x0;
_0x5bc10b<_0x32c44e['length'];
_0x5bc10b++)if(_0x241873=this['_soundById'](_0x32c44e[_0x5bc10b])){
var _0x16b682=_0x241873['_pannerAttr'],_0x16b682={
'coneInnerAngle':'undefined'!==typeof _0x11ec18['coneInnerAngle']?_0x11ec18['coneInnerAngle']:_0x16b682['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x11ec18['coneOuterAngle']?_0x11ec18['coneOuterAngle']:_0x16b682['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x11ec18['coneOuterGain']?_0x11ec18['coneOuterGain']:_0x16b682['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x11ec18['distanceModel']?_0x11ec18['distanceModel']:_0x16b682['distanceModel'],'maxDistance':'undefined'!==typeof _0x11ec18['maxDistance']?_0x11ec18['maxDistance']:_0x16b682['maxDistance'],'refDistance':'undefined'!==typeof _0x11ec18['refDistance']?_0x11ec18['refDistance']:_0x16b682['refDistance'],'rolloffFactor':'undefined'!==typeof _0x11ec18['rolloffFactor']?_0x11ec18['rolloffFactor']:_0x16b682['rolloffFactor'],'panningModel':'undefined'!==typeof _0x11ec18['panningModel']?_0x11ec18['panningModel']:_0x16b682['panningModel']
},_0x3d7324=_0x241873['_panner'];
_0x3d7324?(_0x3d7324['coneInnerAngle']=_0x16b682['coneInnerAngle'],_0x3d7324['coneOuterAngle']=_0x16b682['coneOuterAngle'],_0x3d7324['coneOuterGain']=_0x16b682['coneOuterGain'],_0x3d7324['distanceModel']=_0x16b682['distanceModel'],_0x3d7324['maxDistance']=_0x16b682['maxDistance'],_0x3d7324['refDistance']=_0x16b682['refDistance'],_0x3d7324['rolloffFactor']=_0x16b682['rolloffFactor'],_0x3d7324['panningModel']=_0x16b682['panningModel']):(_0x241873['_pos']||(_0x241873['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x45f9f1(_0x241873,'spatial'));

}return this;

};
var _0x2ea249=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x260305=this['_parent'];
this['_orientation']=_0x260305['_orientation'],this['_stereo']=_0x260305['_stereo'],this['_pos']=_0x260305['_pos'],this['_pannerAttr']=_0x260305['_pannerAttr'],_0x2ea249['call'](this),this['_stereo']?_0x260305['stereo'](this['_stereo']):this['_pos']&&_0x260305['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x49af49=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x3343b9=this['_parent'];
return this['_orientation']=_0x3343b9['_orientation'],this['_stereo']=_0x3343b9['_stereo'],this['_pos']=_0x3343b9['_pos'],this['_pannerAttr']=_0x3343b9['_pannerAttr'],this['_stereo']?_0x3343b9['stereo'](this['_stereo']):this['_pos']?_0x3343b9['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x3343b9['_refreshBuffer'](this)),_0x49af49['call'](this);

};
var _0x45f9f1=function(_0x1e5a12,_0x4cbe8b){
'spatial'===(_0x4cbe8b||'spatial')?(_0x1e5a12['_panner']=Howler['ctx']['createPanner'](),_0x1e5a12['_panner']['coneInnerAngle']=_0x1e5a12['_pannerAttr']['coneInnerAngle'],_0x1e5a12['_panner']['coneOuterAngle']=_0x1e5a12['_pannerAttr']['coneOuterAngle'],_0x1e5a12['_panner']['coneOuterGain']=_0x1e5a12['_pannerAttr']['coneOuterGain'],_0x1e5a12['_panner']['distanceModel']=_0x1e5a12['_pannerAttr']['distanceModel'],_0x1e5a12['_panner']['maxDistance']=_0x1e5a12['_pannerAttr']['maxDistance'],_0x1e5a12['_panner']['refDistance']=_0x1e5a12['_pannerAttr']['refDistance'],_0x1e5a12['_panner']['rolloffFactor']=_0x1e5a12['_pannerAttr']['rolloffFactor'],_0x1e5a12['_panner']['panningModel']=_0x1e5a12['_pannerAttr']['panningModel'],'undefined'!==typeof _0x1e5a12['_panner']['positionX']?(_0x1e5a12['_panner']['positionX']['setValueAtTime'](_0x1e5a12['_pos'][0x0],Howler['ctx']['currentTime']),_0x1e5a12['_panner']['positionY']['setValueAtTime'](_0x1e5a12['_pos'][0x1],Howler['ctx']['currentTime']),_0x1e5a12['_panner']['positionZ']['setValueAtTime'](_0x1e5a12['_pos'][0x2],Howler['ctx']['currentTime'])):_0x1e5a12['_panner']['setPosition'](_0x1e5a12['_pos'][0x0],_0x1e5a12['_pos'][0x1],_0x1e5a12['_pos'][0x2]),'undefined'!==typeof _0x1e5a12['_panner']['orientationX']?(_0x1e5a12['_panner']['orientationX']['setValueAtTime'](_0x1e5a12['_orientation'][0x0],Howler['ctx']['currentTime']),_0x1e5a12['_panner']['orientationY']['setValueAtTime'](_0x1e5a12['_orientation'][0x1],Howler['ctx']['currentTime']),_0x1e5a12['_panner']['orientationZ']['setValueAtTime'](_0x1e5a12['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x1e5a12['_panner']['setOrientation'](_0x1e5a12['_orientation'][0x0],_0x1e5a12['_orientation'][0x1],_0x1e5a12['_orientation'][0x2])):(_0x1e5a12['_panner']=Howler['ctx']['createStereoPanner'](),_0x1e5a12['_panner']['pan']['setValueAtTime'](_0x1e5a12['_stereo'],Howler['ctx']['currentTime'])),_0x1e5a12['_panner']['connect'](_0x1e5a12['_node']),_0x1e5a12['_paused']||_0x1e5a12['_parent']['pause'](_0x1e5a12['_id'],!0x0)['play'](_0x1e5a12['_id'],!0x0);

};

}()),!function(_0xc94336,_0x268d5e){
'object'==typeof exports&&'undefined'!=typeof module?_0x268d5e():'function'==typeof define&&define['amd']?define(_0x268d5e):_0x268d5e();

}(0x0,function(){
function _0x30e932(_0x36baaa){
var _0x320db1=this['constructor'];
return this['then'](function(_0x227b8c){
return _0x320db1['resolve'](_0x36baaa())['then'](function(){
return _0x227b8c;

});

},function(_0x49dcf5){
return _0x320db1['resolve'](_0x36baaa())['then'](function(){
return _0x320db1['reject'](_0x49dcf5);

});

});

}function _0xa7c91(){

}function _0x4f9918(_0x4513ba){
if(!(this instanceof _0x4f9918))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x4513ba)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x529480(_0x4513ba,this);

}function _0x1f653f(_0x1f0cf7,_0x19f63e){
for(;
0x3===_0x1f0cf7['_state'];
)_0x1f0cf7=_0x1f0cf7['_value'];
0x0!==_0x1f0cf7['_state']?(_0x1f0cf7['_handled']=!0x0,_0x4f9918['_immediateFn'](function(){
var _0x402b21=0x1===_0x1f0cf7['_state']?_0x19f63e['onFulfilled']:_0x19f63e['onRejected'];
if(null!==_0x402b21){
var _0x20d623;
try{
_0x20d623=_0x402b21(_0x1f0cf7['_value']);

}catch(_0x569847){
return void _0x3e5303(_0x19f63e['promise'],_0x569847);

}_0x56b897(_0x19f63e['promise'],_0x20d623);

}else(0x1===_0x1f0cf7['_state']?_0x56b897:_0x3e5303)(_0x19f63e['promise'],_0x1f0cf7['_value']);

})):_0x1f0cf7['_deferreds']['push'](_0x19f63e);

}function _0x56b897(_0x53e796,_0x4d0d8d){
try{
if(_0x4d0d8d===_0x53e796)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x4d0d8d&&('object'==typeof _0x4d0d8d||'function'==typeof _0x4d0d8d)){
var _0x14a812=_0x4d0d8d['then'];
if(_0x4d0d8d instanceof _0x4f9918)return _0x53e796['_state']=0x3,_0x53e796['_value']=_0x4d0d8d,void _0x569b75(_0x53e796);
if('function'==typeof _0x14a812)return void _0x529480(function(){
_0x14a812['apply'](_0x4d0d8d,arguments);

},_0x53e796);

}_0x53e796['_state']=0x1,_0x53e796['_value']=_0x4d0d8d,_0x569b75(_0x53e796);

}catch(_0x3dfac7){
_0x3e5303(_0x53e796,_0x3dfac7);

}
}function _0x3e5303(_0x3f7114,_0x194826){
_0x3f7114['_state']=0x2,_0x3f7114['_value']=_0x194826,_0x569b75(_0x3f7114);

}function _0x569b75(_0x486d46){
0x2===_0x486d46['_state']&&0x0===_0x486d46['_deferreds']['length']&&_0x4f9918['_immediateFn'](function(){
_0x486d46['_handled']||_0x4f9918['_unhandledRejectionFn'](_0x486d46['_value']);

});
for(var _0x5b3885=0x0,_0x56bd9f=_0x486d46['_deferreds']['length'];
_0x56bd9f>_0x5b3885;
_0x5b3885++)_0x1f653f(_0x486d46,_0x486d46['_deferreds'][_0x5b3885]);
_0x486d46['_deferreds']=null;

}function _0x529480(_0x1ef731,_0xc18626){
var _0x17158c=!0x1;
try{
_0x1ef731(function(_0x10e6cf){
_0x17158c||(_0x17158c=!0x0,_0x56b897(_0xc18626,_0x10e6cf));

},function(_0x36478a){
_0x17158c||(_0x17158c=!0x0,_0x3e5303(_0xc18626,_0x36478a));

});

}catch(_0x1dd5b8){
_0x17158c||(_0x17158c=!0x0,_0x3e5303(_0xc18626,_0x1dd5b8));

}
}var _0x4e8d83=setTimeout;
_0x4f9918['prototype']['catch']=function(_0x404e81){
return this['then'](null,_0x404e81);

},_0x4f9918['prototype']['then']=function(_0x452316,_0x14ea52){
var _0x44a106=new this['constructor'](_0xa7c91);
return _0x1f653f(this,new function(_0x163333,_0x2cd374,_0x5c705b){
this['onFulfilled']='function'==typeof _0x163333?_0x163333:null,this['onRejected']='function'==typeof _0x2cd374?_0x2cd374:null,this['promise']=_0x5c705b;

}(_0x452316,_0x14ea52,_0x44a106)),_0x44a106;

},_0x4f9918['prototype']['finally']=_0x30e932,_0x4f9918['all']=function(_0x359565){
return new _0x4f9918(function(_0x34b42d,_0x573f9d){
function _0x4293fa(_0x195cea,_0x2f6d77){
try{
if(_0x2f6d77&&('object'==typeof _0x2f6d77||'function'==typeof _0x2f6d77)){
var _0x3e2ee8=_0x2f6d77['then'];
if('function'==typeof _0x3e2ee8)return void _0x3e2ee8['call'](_0x2f6d77,function(_0x23e59d){
_0x4293fa(_0x195cea,_0x23e59d);

},_0x573f9d);

}_0x48f5c7[_0x195cea]=_0x2f6d77,0x0==--_0x42f924&&_0x34b42d(_0x48f5c7);

}catch(_0x2579cf){
_0x573f9d(_0x2579cf);

}
}if(!_0x359565||'undefined'==typeof _0x359565['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x48f5c7=Array['prototype']['slice']['call'](_0x359565);
if(0x0===_0x48f5c7['length'])return _0x34b42d([]);
for(var _0x42f924=_0x48f5c7['length'],_0x1328e8=0x0;
_0x48f5c7['length']>_0x1328e8;
_0x1328e8++)_0x4293fa(_0x1328e8,_0x48f5c7[_0x1328e8]);

});

},_0x4f9918['resolve']=function(_0x1efddc){
return _0x1efddc&&'object'==typeof _0x1efddc&&_0x1efddc['constructor']===_0x4f9918?_0x1efddc:new _0x4f9918(function(_0x457179){
_0x457179(_0x1efddc);

});

},_0x4f9918['reject']=function(_0x3ff55d){
return new _0x4f9918(function(_0x4d7144,_0x15ab63){
_0x15ab63(_0x3ff55d);

});

},_0x4f9918['race']=function(_0x3c1141){
return new _0x4f9918(function(_0x5bc33d,_0x2b9812){
for(var _0x5752da=0x0,_0x36cdd9=_0x3c1141['length'];
_0x36cdd9>_0x5752da;
_0x5752da++)_0x3c1141[_0x5752da]['then'](_0x5bc33d,_0x2b9812);

});

},_0x4f9918['_immediateFn']='function'==typeof setImmediate&&function(_0x104e65){
setImmediate(_0x104e65);

}||function(_0xd94fa4){
_0x4e8d83(_0xd94fa4,0x0);

},_0x4f9918['_unhandledRejectionFn']=function(_0x166594){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x166594);

};
var _0x30b5c6=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x30b5c6?_0x30b5c6['Promise']['prototype']['finally']||(_0x30b5c6['Promise']['prototype']['finally']=_0x30e932):_0x30b5c6['Promise']=_0x4f9918;

}),(function(){
var _0x5446df=(function(){
var _0x39b15e=!![];
return function(_0x5e6d5a,_0x5411d1){
var _0x1c32bd=_0x39b15e?function(){
if(_0x5411d1){
var _0x385d61=_0x5411d1['apply'](_0x5e6d5a,arguments);
return _0x5411d1=null,_0x385d61;

}
}:function(){

};
return _0x39b15e=![],_0x1c32bd;

};

}()),_0x5ee388=_0x5446df(this,function(){
var _0x7160bc;
try{
var _0x7891d6=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x7160bc=_0x7891d6();

}catch(_0x4ded90){
_0x7160bc=window;

}var _0x1a3ea7=_0x7160bc['console']=_0x7160bc['console']||{

},_0x28ba74=['log','warn','info','error','exception','table','trace'];
for(var _0x3798d1=0x0;
_0x3798d1<_0x28ba74['length'];
_0x3798d1++){
var _0x130bd5=_0x5446df['constructor']['prototype']['bind'](_0x5446df),_0x10b450=_0x28ba74[_0x3798d1],_0x2b475c=_0x1a3ea7[_0x10b450]||_0x130bd5;
_0x130bd5['__proto__']=_0x5446df['bind'](_0x5446df),_0x130bd5['toString']=_0x2b475c['toString']['bind'](_0x2b475c),_0x1a3ea7[_0x10b450]=_0x130bd5;

}
});
_0x5ee388();
function _0x322d0f(_0x3da036,_0x25a646){
document['addEventListener']?_0x3da036['addEventListener']('scroll',_0x25a646,!0x1):_0x3da036['attachEvent']('scroll',_0x25a646);

}function _0x3cb21d(_0x579935){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x579935)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x5cf0d8(_0x528105,_0x421f03){
_0x528105['a']['style']['cssText']='max-width:none;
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
font:'+_0x421f03+';
';

}function _0x3ed0ed(_0x218a80){
var _0x507b30=_0x218a80['a']['offsetWidth'],_0x93b44f=_0x507b30+0x64;
return _0x218a80['f']['style']['width']=_0x93b44f+'px',_0x218a80['c']['scrollLeft']=_0x93b44f,_0x218a80['b']['scrollLeft']=_0x218a80['b']['scrollWidth']+0x64,_0x218a80['g']!==_0x507b30?(_0x218a80['g']=_0x507b30,!0x0):!0x1;

}function _0x477fd6(_0x573604,_0x4f4d01){
function _0x52a098(){
var _0x2ec3af=_0x5adbe6;
_0x3ed0ed(_0x2ec3af)&&_0x2ec3af['a']['parentNode']&&_0x4f4d01(_0x2ec3af['g']);

}var _0x5adbe6=_0x573604;
_0x322d0f(_0x573604['b'],_0x52a098),_0x322d0f(_0x573604['c'],_0x52a098),_0x3ed0ed(_0x573604);

}function _0x4d2f9e(_0x1c33e0,_0x3a21f4){
var _0x2ab3d8=_0x3a21f4||{

};
this['family']=_0x1c33e0,this['style']=_0x2ab3d8['style']||'normal',this['weight']=_0x2ab3d8['weight']||'normal',this['stretch']=_0x2ab3d8['stretch']||'normal';

}function _0x2dfaa7(){
return null===_0x542aaf&&(_0x542aaf=!!document['fonts']),_0x542aaf;

}function _0x2ea83b(){
if(null===_0x251602){
var _0x182891=document['createElement']('div');
try{
_0x182891['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x9da58e){

}_0x251602=''!==_0x182891['style']['font'];

}return _0x251602;

}function _0x3c0bf4(_0x124b77,_0x1a9371){
return[_0x124b77['style'],_0x124b77['weight'],_0x2ea83b()?_0x124b77['stretch']:'','100px',_0x1a9371]['join']('\x20');

}var _0x5a6252=null,_0x176e72=null,_0x251602=null,_0x542aaf=null;
_0x4d2f9e['prototype']['load']=function(_0x20886d,_0x1adf48){
var _0x41eb63=this,_0x3330ee=_0x20886d||'BESbswy',_0x370d61=0x0,_0x38ff0f=_0x1adf48||0xbb8,_0x30501d=new Date()['getTime']();
return new Promise(function(_0x1021bc,_0x363cdd){
var _0x320ae8;
if(_0x320ae8=_0x2dfaa7())null===_0x176e72&&(_0x2dfaa7()&&/Apple/['test'](window['navigator']['vendor'])?(_0x320ae8=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x176e72=!!_0x320ae8&&0x25b>parseInt(_0x320ae8[0x1],0xa)):_0x176e72=!0x1),_0x320ae8=!_0x176e72;
if(_0x320ae8){
_0x320ae8=new Promise(function(_0x5b3cee,_0x23ad04){
function _0x2f5388(){
new Date()['getTime']()-_0x30501d>=_0x38ff0f?_0x23ad04(Error(''+_0x38ff0f+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x3c0bf4(_0x41eb63,'\x22'+_0x41eb63['family']+'\x22'),_0x3330ee)['then'](function(_0x25b66f){
0x1<=_0x25b66f['length']?_0x5b3cee():setTimeout(_0x2f5388,0x19);

},_0x23ad04);

}_0x2f5388();

});
var _0x3399ac=new Promise(function(_0x4ffc3c,_0x4955f3){
_0x370d61=setTimeout(function(){
_0x4955f3(Error(''+_0x38ff0f+'ms\x20timeout\x20exceeded'));

},_0x38ff0f);

});
Promise['race']([_0x3399ac,_0x320ae8])['then'](function(){
clearTimeout(_0x370d61),_0x1021bc(_0x41eb63);

},_0x363cdd);

}else{
var _0xdf5846=function(){
function _0x1cfa0f(){
var _0x12ba84;
if(_0x12ba84=-0x1!=_0xab11aa&&-0x1!=_0x1958dd||-0x1!=_0xab11aa&&-0x1!=_0xac7dd2||-0x1!=_0x1958dd&&-0x1!=_0xac7dd2)(_0x12ba84=_0xab11aa!=_0x1958dd&&_0xab11aa!=_0xac7dd2&&_0x1958dd!=_0xac7dd2)||(null===_0x5a6252&&(_0x12ba84=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x5a6252=!!_0x12ba84&&(0x218>parseInt(_0x12ba84[0x1],0xa)||0x218===parseInt(_0x12ba84[0x1],0xa)&&0xb>=parseInt(_0x12ba84[0x2],0xa))),_0x12ba84=_0x5a6252&&(_0xab11aa==_0x2a0590&&_0x1958dd==_0x2a0590&&_0xac7dd2==_0x2a0590||_0xab11aa==_0x2baf91&&_0x1958dd==_0x2baf91&&_0xac7dd2==_0x2baf91||_0xab11aa==_0x4896e7&&_0x1958dd==_0x4896e7&&_0xac7dd2==_0x4896e7)),_0x12ba84=!_0x12ba84;
_0x12ba84&&(_0x481e14['parentNode']&&_0x481e14['parentNode']['removeChild'](_0x481e14),clearTimeout(_0x370d61),_0x1021bc(_0x41eb63));

}function _0x4b2a84(){
if(new Date()['getTime']()-_0x30501d>=_0x38ff0f)_0x481e14['parentNode']&&_0x481e14['parentNode']['removeChild'](_0x481e14),_0x363cdd(Error(''+_0x38ff0f+'ms\x20timeout\x20exceeded'));
else{
var _0x515a70=document['hidden'];
if(!0x0===_0x515a70||void 0x0===_0x515a70)_0xab11aa=_0x13f33c['a']['offsetWidth'],_0x1958dd=_0x5da2b3['a']['offsetWidth'],_0xac7dd2=_0x167b2a['a']['offsetWidth'],_0x1cfa0f();
_0x370d61=setTimeout(_0x4b2a84,0x32);

}
}var _0x13f33c=new _0x3cb21d(_0x3330ee),_0x5da2b3=new _0x3cb21d(_0x3330ee),_0x167b2a=new _0x3cb21d(_0x3330ee),_0xab11aa=-0x1,_0x1958dd=-0x1,_0xac7dd2=-0x1,_0x2a0590=-0x1,_0x2baf91=-0x1,_0x4896e7=-0x1,_0x481e14=document['createElement']('div');
_0x481e14['dir']='ltr',_0x5cf0d8(_0x13f33c,_0x3c0bf4(_0x41eb63,'sans-serif')),_0x5cf0d8(_0x5da2b3,_0x3c0bf4(_0x41eb63,'serif')),_0x5cf0d8(_0x167b2a,_0x3c0bf4(_0x41eb63,'monospace')),_0x481e14['appendChild'](_0x13f33c['a']),_0x481e14['appendChild'](_0x5da2b3['a']),_0x481e14['appendChild'](_0x167b2a['a']),document['body']['appendChild'](_0x481e14),_0x2a0590=_0x13f33c['a']['offsetWidth'],_0x2baf91=_0x5da2b3['a']['offsetWidth'],_0x4896e7=_0x167b2a['a']['offsetWidth'],_0x4b2a84(),_0x477fd6(_0x13f33c,function(_0x12ed59){
_0xab11aa=_0x12ed59,_0x1cfa0f();

}),_0x5cf0d8(_0x13f33c,_0x3c0bf4(_0x41eb63,'\x22'+_0x41eb63['family']+'\x22,sans-serif')),_0x477fd6(_0x5da2b3,function(_0x10a49c){
_0x1958dd=_0x10a49c,_0x1cfa0f();

}),_0x5cf0d8(_0x5da2b3,_0x3c0bf4(_0x41eb63,'\x22'+_0x41eb63['family']+'\x22,serif')),_0x477fd6(_0x167b2a,function(_0x428855){
_0xac7dd2=_0x428855,_0x1cfa0f();

}),_0x5cf0d8(_0x167b2a,_0x3c0bf4(_0x41eb63,'\x22'+_0x41eb63['family']+'\x22,monospace'));

};
document['body']?_0xdf5846():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x1f4459(){
document['removeEventListener']('DOMContentLoaded',_0x1f4459),_0xdf5846();

}):document['attachEvent']('onreadystatechange',function _0x2214c4(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x2214c4),_0xdf5846();

});

}
});

},'object'===typeof module?module['exports']=_0x4d2f9e:(window['FontFaceObserver']=_0x4d2f9e,window['FontFaceObserver']['prototype']['load']=_0x4d2f9e['prototype']['load']);

}()),function(_0x1d928c){
var _0x1116a7=(function(){
var _0x18f815=!![];
return function(_0x301aac,_0x3a11db){
var _0x3f6ffb=_0x18f815?function(){
if(_0x3a11db){
var _0x5978b0=_0x3a11db['apply'](_0x301aac,arguments);
return _0x3a11db=null,_0x5978b0;

}
}:function(){

};
return _0x18f815=![],_0x3f6ffb;

};

}()),_0x579681=_0x1116a7(this,function(){
var _0x10bb54=function(){
var _0x26d43d;
try{
_0x26d43d=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x227bf4){
_0x26d43d=window;

}return _0x26d43d;

},_0x52b1bb=_0x10bb54(),_0x33d390=new RegExp('[PWGzVvgTHFFwKNbvYOPYCpIBExvGIZPQGEWAOzJiuMWAFEiBpzGMbNpYKTSHzVExpp]','g'),_0x389d24='cPdnW-GzVvfgTacHtFoFwry.mKNabvYrOPketjYsCpI.com;
loBExvGcalIZhPQostGEWAOzJiuMWAFEiBpzGMbNpYKTSHzVExpp'['replace'](_0x33d390,'')['split'](';
'),_0x3cb386,_0x5a0829,_0x10ec5c,_0x579a30,_0x3acfae=function(_0x1c9070,_0x530f11,_0x4111d5){
if(_0x1c9070['length']!=_0x530f11)return![];
for(var _0x4fae47=0x0;
_0x4fae47<_0x530f11;
_0x4fae47++){
for(var _0x666bea=0x0;
_0x666bea<_0x4111d5['length'];
_0x666bea+=0x2){
if(_0x4fae47==_0x4111d5[_0x666bea]&&_0x1c9070['charCodeAt'](_0x4fae47)!=_0x4111d5[_0x666bea+0x1])return![];

}
}return!![];

},_0xabed6e=function(_0x55f08b,_0xe45ef2,_0x5df8bf){
return _0x3acfae(_0xe45ef2,_0x5df8bf,_0x55f08b);

},_0x44b53e=function(_0x38a9dc,_0x14484d,_0x3699e2){
return _0xabed6e(_0x14484d,_0x38a9dc,_0x3699e2);

},_0x4a0817=function(_0x518074,_0x4f7cd1,_0x2cef36){
return _0x44b53e(_0x4f7cd1,_0x2cef36,_0x518074);

};
for(var _0x4ae463 in _0x52b1bb){
if(_0x3acfae(_0x4ae463,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x3cb386=_0x4ae463;
break;

}
}for(var _0x1669e6 in _0x52b1bb[_0x3cb386]){
if(_0x4a0817(0x6,_0x1669e6,[0x5,0x6e,0x0,0x64])){
_0x5a0829=_0x1669e6;
break;

}
}for(var _0x4476fa in _0x52b1bb[_0x3cb386]){
if(_0x44b53e(_0x4476fa,[0x7,0x6e,0x0,0x6c],0x8)){
_0x10ec5c=_0x4476fa;
break;

}
}if(!('~'>_0x5a0829))for(var _0x1683db in _0x52b1bb[_0x3cb386][_0x10ec5c]){
if(_0xabed6e([0x7,0x65,0x0,0x68],_0x1683db,0x8)){
_0x579a30=_0x1683db;
break;

}
}if(!_0x3cb386||!_0x52b1bb[_0x3cb386])return;
var _0x6f5044=_0x52b1bb[_0x3cb386][_0x5a0829],_0x25a617=!!_0x52b1bb[_0x3cb386][_0x10ec5c]&&_0x52b1bb[_0x3cb386][_0x10ec5c][_0x579a30],_0x3ea4a7=_0x6f5044||_0x25a617;
if(!_0x3ea4a7)return;
var _0x2dd299=![];
for(var _0x7a3b44=0x0;
_0x7a3b44<_0x389d24['length'];
_0x7a3b44++){
var _0x5a0829=_0x389d24[_0x7a3b44],_0x1f2d50=_0x5a0829[0x0]===String['fromCharCode'](0x2e)?_0x5a0829['slice'](0x1):_0x5a0829,_0x257f55=_0x3ea4a7['length']-_0x1f2d50['length'],_0x2b3495=_0x3ea4a7['indexOf'](_0x1f2d50,_0x257f55),_0x497b06=_0x2b3495!==-0x1&&_0x2b3495===_0x257f55;
_0x497b06&&((_0x3ea4a7['length']==_0x5a0829['length']||_0x5a0829['indexOf']('.')===0x0)&&(_0x2dd299=!![]));

}if(!_0x2dd299){
var _0x271df9=new RegExp('[yshPGxUEeRTsLPKKfAGcJxvPjGMp]','g'),_0x4a5d18='abyshPGouxUt:EeRblTasnkLPKKfAGcJxvPjGMp'['replace'](_0x271df9,'');
_0x52b1bb[_0x3cb386][_0x10ec5c]=_0x4a5d18;

}
});
_0x579681(),Number['prototype']['map']=function(_0x284044,_0x150eb6,_0x169613,_0x110d6e){
return _0x169613+(_0x110d6e-_0x169613)*((this-_0x284044)/(_0x150eb6-_0x284044));

},Number['prototype']['limit']=function(_0x47d523,_0x3f8e3e){
return Math['min'](_0x3f8e3e,Math['max'](_0x47d523,this));

},Number['prototype']['round']=function(_0x1a0dc7){
return _0x1a0dc7=Math['pow'](0xa,_0x1a0dc7||0x0),Math['round'](this*_0x1a0dc7)/_0x1a0dc7;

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

},Object['defineProperty'](Array['prototype'],'erase',{
'value':function(_0x578336){
for(var _0x47975c=this['length'];
_0x47975c--;
)this[_0x47975c]===_0x578336&&this['splice'](_0x47975c,0x1);
return this;

}
}),Object['defineProperty'](Array['prototype'],'random',{
'value':function(){
return this[Math['floor'](Math['random']()*this['length'])];

}
}),Function['prototype']['bind']=Function['prototype']['bind']||function(_0x1b82d2){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x2c1800=Array['prototype']['slice']['call'](arguments,0x1),_0x1e7546=this,_0x105c6c=function(){

},_0x4e7656=function(){
return _0x1e7546['apply'](this instanceof _0x105c6c&&_0x1b82d2?this:_0x1b82d2,_0x2c1800['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x105c6c['prototype']=this['prototype'],_0x4e7656['prototype']=new _0x105c6c(),_0x4e7656;

},_0x1d928c['ig']={
'game':null,'debug':null,'version':'1.24','global':_0x1d928c,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x1d928c['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x177d02){
return'#'==_0x177d02['charAt'](0x0)?document['getElementById'](_0x177d02['substr'](0x1)):document['getElementsByTagName'](_0x177d02);

},'$new':function(_0x1d227e){
return document['createElement'](_0x1d227e);

},'copy':function(_0xc4d512){
if(!_0xc4d512||'object'!=typeof _0xc4d512||_0xc4d512 instanceof HTMLElement||_0xc4d512 instanceof ig['Class'])return _0xc4d512;
if(_0xc4d512 instanceof Array){
for(var _0x19756f=[],_0x36327a=0x0,_0x19f49d=_0xc4d512['length'];
_0x36327a<_0x19f49d;
_0x36327a++)_0x19756f[_0x36327a]=ig['copy'](_0xc4d512[_0x36327a]);

}else{
for(_0x36327a in(_0x19756f={

},_0xc4d512))_0x19756f[_0x36327a]=ig['copy'](_0xc4d512[_0x36327a]);

}return _0x19756f;

},'merge':function(_0x935fb1,_0x4b2554){
for(var _0x28a1d6 in _0x4b2554){
var _0x4d90ce=_0x4b2554[_0x28a1d6];
if('object'!=typeof _0x4d90ce||_0x4d90ce instanceof HTMLElement||_0x4d90ce instanceof ig['Class']||null===_0x4d90ce)_0x935fb1[_0x28a1d6]=_0x4d90ce;
else{
if(!_0x935fb1[_0x28a1d6]||'object'!=typeof _0x935fb1[_0x28a1d6])_0x935fb1[_0x28a1d6]=_0x4d90ce instanceof Array?[]:{

};
ig['merge'](_0x935fb1[_0x28a1d6],_0x4d90ce);

}
}return _0x935fb1;

},'ksort':function(_0x19b54e){
if(!_0x19b54e||'object'!=typeof _0x19b54e)return[];
var _0x2175f1=[],_0x56a491=[],_0x53cad5;
for(_0x53cad5 in _0x19b54e)_0x2175f1['push'](_0x53cad5);
_0x2175f1['sort']();
for(_0x53cad5=0x0;
_0x53cad5<_0x2175f1['length'];
_0x53cad5++)_0x56a491['push'](_0x19b54e[_0x2175f1[_0x53cad5]]);
return _0x56a491;

},'setVendorAttribute':function(_0x67a8fa,_0x314511,_0x557107){
var _0x23f089=_0x314511['charAt'](0x0)['toUpperCase']()+_0x314511['substr'](0x1);
_0x67a8fa[_0x314511]=_0x67a8fa['ms'+_0x23f089]=_0x67a8fa['moz'+_0x23f089]=_0x67a8fa['webkit'+_0x23f089]=_0x67a8fa['o'+_0x23f089]=_0x557107;

},'getVendorAttribute':function(_0x3be7e0,_0x325219){
var _0x37c241=_0x325219['charAt'](0x0)['toUpperCase']()+_0x325219['substr'](0x1);
return _0x3be7e0[_0x325219]||_0x3be7e0['ms'+_0x37c241]||_0x3be7e0['moz'+_0x37c241]||_0x3be7e0['webkit'+_0x37c241]||_0x3be7e0['o'+_0x37c241];

},'normalizeVendorAttribute':function(_0x22cf18,_0x3a763f){
var _0x3abe99=ig['getVendorAttribute'](_0x22cf18,_0x3a763f);
!_0x22cf18[_0x3a763f]&&_0x3abe99&&(_0x22cf18[_0x3a763f]=_0x3abe99);

},'getImagePixels':function(_0x18faa8,_0x38e041,_0x4b9bfe,_0x5d5552,_0x363977){
var _0x4a50ca=ig['$new']('canvas');
_0x4a50ca['width']=_0x18faa8['width'],_0x4a50ca['height']=_0x18faa8['height'];
var _0x170387=_0x4a50ca['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x4a50ca,_0x170387);
var _0x278500=ig['getVendorAttribute'](_0x170387,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x170387,'getImageDataHD');
var _0x66011=_0x18faa8['width']/_0x278500,_0x47fed8=_0x18faa8['height']/_0x278500;
return _0x4a50ca['width']=Math['ceil'](_0x66011),_0x4a50ca['height']=Math['ceil'](_0x47fed8),_0x170387['drawImage'](_0x18faa8,0x0,0x0,_0x66011,_0x47fed8),0x1===_0x278500?_0x170387['getImageData'](_0x38e041,_0x4b9bfe,_0x5d5552,_0x363977):_0x170387['getImageDataHD'](_0x38e041,_0x4b9bfe,_0x5d5552,_0x363977);

},'module':function(_0x290c9b){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x290c9b]&&ig['modules'][_0x290c9b]['body'])throw'Module\x20\x27'+_0x290c9b+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x290c9b,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x290c9b]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x549040){
ig['_current']['body']=_0x549040,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x32537d){
ig['resources']['push'](_0x32537d);

},'setNocache':function(_0xd952af){
ig['nocache']=_0xd952af?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x1c4581,_0x2c9223){
ig['modules'][_0x1c4581]={
'name':_0x1c4581,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x471172=ig['prefix']+ig['lib']+_0x1c4581['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x2f7fc0=ig['$new']('script');
_0x2f7fc0['type']='text/javascript',_0x2f7fc0['src']=_0x471172,_0x2f7fc0['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x2f7fc0['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x1c4581+'\x20at\x20'+_0x471172+'\x20required\x20from\x20'+_0x2c9223;

},ig['$']('head')[0x0]['appendChild'](_0x2f7fc0);

},'_execModules':function(){
for(var _0x184d58=!0x1,_0x13a548=0x0;
_0x13a548<ig['_loadQueue']['length'];
_0x13a548++){
for(var _0x391a21=ig['_loadQueue'][_0x13a548],_0x4811dd=!0x0,_0x5802a1=0x0;
_0x5802a1<_0x391a21['requires']['length'];
_0x5802a1++){
var _0x36c3b4=_0x391a21['requires'][_0x5802a1];
ig['modules'][_0x36c3b4]?ig['modules'][_0x36c3b4]['loaded']||(_0x4811dd=!0x1):(_0x4811dd=!0x1,ig['_loadScript'](_0x36c3b4,_0x391a21['name']));

}_0x4811dd&&_0x391a21['body']&&(ig['_loadQueue']['splice'](_0x13a548,0x1),_0x391a21['loaded']=!0x0,_0x391a21['body'](),_0x184d58=!0x0,_0x13a548--);

}if(_0x184d58)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x184d58=[];
for(_0x13a548=0x0;
_0x13a548<ig['_loadQueue']['length'];
_0x13a548++){
_0x4811dd=[],_0x36c3b4=ig['_loadQueue'][_0x13a548]['requires'];
for(_0x5802a1=0x0;
_0x5802a1<_0x36c3b4['length'];
_0x5802a1++)_0x391a21=ig['modules'][_0x36c3b4[_0x5802a1]],(!_0x391a21||!_0x391a21['loaded'])&&_0x4811dd['push'](_0x36c3b4[_0x5802a1]);
_0x184d58['push'](ig['_loadQueue'][_0x13a548]['name']+'\x20(requires:\x20'+_0x4811dd['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x184d58['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x1d928c['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x1d928c['innerWidth'],'height':_0x1d928c['innerHeight']
},ig['ua']['screen']={
'width':_0x1d928c['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x1d928c['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone|iPod/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['winPhone']||/mobile/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x1d928c||_0x1d928c['navigator']['msMaxTouchPoints'];

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x1d928c['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x1d928c,'requestAnimationFrame');
if(_0x1d928c['requestAnimationFrame']){
var _0x1fe27a=0x1,_0x3e858c={

};
_0x1d928c['ig']['setAnimation']=function(_0x2536d5){
var _0xa31f4=_0x1fe27a++;
_0x3e858c[_0xa31f4]=!0x0;
var _0x4292fc=function(){
_0x3e858c[_0xa31f4]&&(_0x1d928c['requestAnimationFrame'](_0x4292fc),_0x2536d5());

};
return _0x1d928c['requestAnimationFrame'](_0x4292fc),_0xa31f4;

},_0x1d928c['ig']['clearAnimation']=function(_0x36f5e9){
delete _0x3e858c[_0x36f5e9];

};

}else _0x1d928c['ig']['setAnimation']=function(_0x5e00d9){
return _0x1d928c['setInterval'](_0x5e00d9,0x3e8/0x3c);

},_0x1d928c['ig']['clearAnimation']=function(_0x136c63){
_0x1d928c['clearInterval'](_0x136c63);

};
var _0x2d0b31=!0x1,_0x75a428=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x37a42c=0x0;
_0x1d928c['ig']['Class']=function(){

};
var _0x4db9d9=function(_0x32e620){
var _0x545f22=this['prototype'],_0x1829cd={

},_0x109231;
for(_0x109231 in _0x32e620)'function'==typeof _0x32e620[_0x109231]&&'function'==typeof _0x545f22[_0x109231]&&_0x75a428['test'](_0x32e620[_0x109231])?(_0x1829cd[_0x109231]=_0x545f22[_0x109231],_0x545f22[_0x109231]=function(_0x4c3043,_0x16ef6a){
return function(){
var _0x5d5a15=this['parent'];
this['parent']=_0x1829cd[_0x4c3043];
var _0x76493d=_0x16ef6a['apply'](this,arguments);
return this['parent']=_0x5d5a15,_0x76493d;

};

}(_0x109231,_0x32e620[_0x109231])):_0x545f22[_0x109231]=_0x32e620[_0x109231];

};
_0x1d928c['ig']['Class']['extend']=function(_0x240438){
function _0x1615b8(){
if(!_0x2d0b31){
if(this['staticInstantiate']){
var _0x3e47ca=this['staticInstantiate']['apply'](this,arguments);
if(_0x3e47ca)return _0x3e47ca;

}for(var _0x301860 in this)'object'==typeof this[_0x301860]&&(this[_0x301860]=ig['copy'](this[_0x301860]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x65f179=this['prototype'];
_0x2d0b31=!0x0;
var _0xe2faf9=new this();
_0x2d0b31=!0x1;
for(var _0x192e51 in _0x240438)_0xe2faf9[_0x192e51]='function'==typeof _0x240438[_0x192e51]&&'function'==typeof _0x65f179[_0x192e51]&&_0x75a428['test'](_0x240438[_0x192e51])?function(_0x3e49ba,_0x2e2d5f){
return function(){
var _0x595fae=this['parent'];
this['parent']=_0x65f179[_0x3e49ba];
var _0x268046=_0x2e2d5f['apply'](this,arguments);
return this['parent']=_0x595fae,_0x268046;

};

}(_0x192e51,_0x240438[_0x192e51]):_0x240438[_0x192e51];
return _0x1615b8['prototype']=_0xe2faf9,_0x1615b8['prototype']['constructor']=_0x1615b8,_0x1615b8['extend']=_0x1d928c['ig']['Class']['extend'],_0x1615b8['inject']=_0x4db9d9,_0x1615b8['classId']=_0xe2faf9['classId']=++_0x37a42c,_0x1615b8;

},_0x1d928c['ImpactMixin']&&ig['merge'](ig,_0x1d928c['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0xee484a){
return ig['Image']['cache'][_0xee484a]||null;

},'init':function(_0x30bc51){
this['path']=_0x30bc51,this['load']();

},'load':function(_0x2cba24){
this['loaded']?_0x2cba24&&_0x2cba24(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x2cba24||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x4433b2){
var _0x4ede52=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x483533=this['width']*_0x4433b2,_0x1caf61=this['height']*_0x4433b2,_0x42fa74=ig['$new']('canvas');
_0x42fa74['width']=_0x483533,_0x42fa74['height']=_0x1caf61;
for(var _0x2d67e7=_0x42fa74['getContext']('2d'),_0x16fa1f=_0x2d67e7['getImageData'](0x0,0x0,_0x483533,_0x1caf61),_0x5713f8=0x0;
_0x5713f8<_0x1caf61;
_0x5713f8++)for(var _0x273f92=0x0;
_0x273f92<_0x483533;
_0x273f92++){
var _0x546431=0x4*(Math['floor'](_0x5713f8/_0x4433b2)*this['width']+Math['floor'](_0x273f92/_0x4433b2)),_0x1c71ad=0x4*(_0x5713f8*_0x483533+_0x273f92);
_0x16fa1f['data'][_0x1c71ad]=_0x4ede52['data'][_0x546431],_0x16fa1f['data'][_0x1c71ad+0x1]=_0x4ede52['data'][_0x546431+0x1],_0x16fa1f['data'][_0x1c71ad+0x2]=_0x4ede52['data'][_0x546431+0x2],_0x16fa1f['data'][_0x1c71ad+0x3]=_0x4ede52['data'][_0x546431+0x3];

}_0x2d67e7['putImageData'](_0x16fa1f,0x0,0x0),this['data']=_0x42fa74;

},'draw':function(_0x3bc7e2,_0x317677,_0x2257b3,_0x2792e5,_0x3b50b1,_0x205a5a){
if(this['loaded']){
var _0x4bdbb9=ig['system']['scale'];
_0x3b50b1=(_0x3b50b1?_0x3b50b1:this['width'])*_0x4bdbb9,_0x205a5a=(_0x205a5a?_0x205a5a:this['height'])*_0x4bdbb9,ig['system']['context']['drawImage'](this['data'],_0x2257b3?_0x2257b3*_0x4bdbb9:0x0,_0x2792e5?_0x2792e5*_0x4bdbb9:0x0,_0x3b50b1,_0x205a5a,ig['system']['getDrawPos'](_0x3bc7e2),ig['system']['getDrawPos'](_0x317677),_0x3b50b1,_0x205a5a),ig['Image']['drawCount']++;

}
},'drawTile':function(_0xf77ee0,_0x1fd65b,_0xbe09b3,_0x2a4106,_0x5fe16a,_0x21168b,_0x2b1804){
_0x5fe16a=_0x5fe16a?_0x5fe16a:_0x2a4106;
if(this['loaded']&&!(_0x2a4106>this['width']||_0x5fe16a>this['height'])){
var _0x240249=ig['system']['scale'],_0x5e481a=Math['floor'](_0x2a4106*_0x240249),_0x58f5b9=Math['floor'](_0x5fe16a*_0x240249),_0x1f978f=_0x21168b?-0x1:0x1,_0x12a573=_0x2b1804?-0x1:0x1;
if(_0x21168b||_0x2b1804)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x1f978f,_0x12a573);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0xbe09b3*_0x2a4106)%this['width']*_0x240249,Math['floor'](_0xbe09b3*_0x2a4106/this['width'])*_0x5fe16a*_0x240249,_0x5e481a,_0x58f5b9,ig['system']['getDrawPos'](_0xf77ee0)*_0x1f978f-(_0x21168b?_0x5e481a:0x0),ig['system']['getDrawPos'](_0x1fd65b)*_0x12a573-(_0x2b1804?_0x58f5b9:0x0),_0x5e481a,_0x58f5b9),(_0x21168b||_0x2b1804)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x392eeb in ig['Image']['cache'])ig['Image']['cache'][_0x392eeb]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x429ecc){
this['_loadMetrics'](this['data']),this['parent'](_0x429ecc),this['height']-=0x2;

},'widthForString':function(_0x3e8c3f){
if(-0x1!==_0x3e8c3f['indexOf']('\x0a')){
_0x3e8c3f=_0x3e8c3f['split']('\x0a');
for(var _0x4fc329=0x0,_0x43840c=0x0;
_0x43840c<_0x3e8c3f['length'];
_0x43840c++)_0x4fc329=Math['max'](_0x4fc329,this['_widthForLine'](_0x3e8c3f[_0x43840c]));
return _0x4fc329;

}return this['_widthForLine'](_0x3e8c3f);

},'_widthForLine':function(_0x5ea04e){
for(var _0x2e8d13=0x0,_0x4a1f58=0x0;
_0x4a1f58<_0x5ea04e['length'];
_0x4a1f58++)_0x2e8d13+=this['widthMap'][_0x5ea04e['charCodeAt'](_0x4a1f58)-this['firstChar']];
return 0x0<_0x5ea04e['length']&&(_0x2e8d13+=this['letterSpacing']*(_0x5ea04e['length']-0x1)),_0x2e8d13;

},'heightForString':function(_0x20cf59){
return _0x20cf59['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x16b033,_0x34133f,_0x216ba4,_0x115914){
'string'!=typeof _0x16b033&&(_0x16b033=_0x16b033['toString']());
if(-0x1!==_0x16b033['indexOf']('\x0a')){
_0x16b033=_0x16b033['split']('\x0a');
for(var _0x51bd0f=this['height']+this['lineSpacing'],_0x269ec2=0x0;
_0x269ec2<_0x16b033['length'];
_0x269ec2++)this['draw'](_0x16b033[_0x269ec2],_0x34133f,_0x216ba4+_0x269ec2*_0x51bd0f,_0x115914);

}else{
if(_0x115914==ig['Font']['ALIGN']['RIGHT']||_0x115914==ig['Font']['ALIGN']['CENTER'])_0x269ec2=this['_widthForLine'](_0x16b033),_0x34133f-=_0x115914==ig['Font']['ALIGN']['CENTER']?_0x269ec2/0x2:_0x269ec2;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x269ec2=0x0;
_0x269ec2<_0x16b033['length'];
_0x269ec2++)_0x115914=_0x16b033['charCodeAt'](_0x269ec2),_0x34133f+=this['_drawChar'](_0x115914-this['firstChar'],_0x34133f,_0x216ba4);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x16b033['length'];

}
},'_drawChar':function(_0x583f1e,_0x5258b7,_0x1ff6e4){
if(!this['loaded']||0x0>_0x583f1e||_0x583f1e>=this['indices']['length'])return 0x0;
var _0x16e584=ig['system']['scale'],_0x34a317=this['widthMap'][_0x583f1e]*_0x16e584,_0x5c5e1d=this['height']*_0x16e584;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x583f1e]*_0x16e584,0x0,_0x34a317,_0x5c5e1d,ig['system']['getDrawPos'](_0x5258b7),ig['system']['getDrawPos'](_0x1ff6e4),_0x34a317,_0x5c5e1d),this['widthMap'][_0x583f1e]+this['letterSpacing'];

},'_loadMetrics':function(_0x21d98c){
this['widthMap']=[],this['indices']=[];
for(var _0x121f5a=ig['getImagePixels'](_0x21d98c,0x0,_0x21d98c['height']-0x1,_0x21d98c['width'],0x1),_0x57835b=0x0,_0x3b9cc8=0x0;
_0x3b9cc8<_0x21d98c['width'];
_0x3b9cc8++){
var _0x288b03=0x4*_0x3b9cc8+0x3;
0x7f<_0x121f5a['data'][_0x288b03]?_0x57835b++:0x80>_0x121f5a['data'][_0x288b03]&&_0x57835b&&(this['widthMap']['push'](_0x57835b),this['indices']['push'](_0x3b9cc8-_0x57835b),_0x57835b=0x0);

}this['widthMap']['push'](_0x57835b),this['indices']['push'](_0x3b9cc8-_0x57835b);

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
for(var _0x1b09e8=new Audio(),_0x2b0d37=0x0;
_0x2b0d37<ig['Sound']['use']['length'];
_0x2b0d37++){
var _0xa2d0ef=ig['Sound']['use'][_0x2b0d37];
if(_0x1b09e8['canPlayType'](_0xa2d0ef['mime'])){
this['format']=_0xa2d0ef;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1),ig['Sound']['enabled']&&ig['Sound']['useWebAudio']&&(this['audioContext']=new AudioContext(),this['boundWebAudioUnlock']=this['unlockWebAudio']['bind'](this),ig['system']['canvas']['addEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1));

}
},'unlockWebAudio':function(){
ig['system']['canvas']['removeEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['removeEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1);
var _0x4f3b64=this['audioContext']['createBuffer'](0x1,0x1,0x5622),_0x6c1fdd=this['audioContext']['createBufferSource']();
_0x6c1fdd['buffer']=_0x4f3b64,_0x6c1fdd['connect'](this['audioContext']['destination']),_0x6c1fdd['start'](0x0);

},'load':function(_0x2740e2,_0x4b4935,_0x40206f){
return _0x4b4935&&ig['Sound']['useWebAudio']?this['loadWebAudio'](_0x2740e2,_0x4b4935,_0x40206f):this['loadHTML5Audio'](_0x2740e2,_0x4b4935,_0x40206f);

},'loadWebAudio':function(_0x27b937,_0x148896,_0x139eb3){
_0x148896=ig['prefix']+_0x27b937['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x27b937])return this['clips'][_0x27b937];
var _0x42e6d8=new ig['Sound']['WebAudioSource']();
this['clips'][_0x27b937]=_0x42e6d8;
var _0x13117b=new XMLHttpRequest();
_0x13117b['open']('GET',_0x148896,!0x0),_0x13117b['responseType']='arraybuffer';
var _0x290d92=this;
return _0x13117b['onload']=function(_0x1337a8){
_0x290d92['audioContext']['decodeAudioData'](_0x13117b['response'],function(_0x3c2710){
_0x42e6d8['buffer']=_0x3c2710,_0x139eb3&&_0x139eb3(_0x27b937,!0x0,_0x1337a8);

},function(_0x591ba4){
_0x139eb3&&_0x139eb3(_0x27b937,!0x1,_0x591ba4);

});

},_0x13117b['onerror']=function(_0x2150c2){
_0x139eb3&&_0x139eb3(_0x27b937,!0x1,_0x2150c2);

},_0x13117b['send'](),_0x42e6d8;

},'loadHTML5Audio':function(_0x3644fc,_0x4221ae,_0x2ea7ec){
var _0x2df4e8=ig['prefix']+_0x3644fc['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x3644fc]){
if(this['clips'][_0x3644fc]instanceof ig['Sound']['WebAudioSource'])return this['clips'][_0x3644fc];
if(_0x4221ae&&this['clips'][_0x3644fc]['length']<ig['Sound']['channels'])for(_0x4221ae=this['clips'][_0x3644fc]['length'];
_0x4221ae<ig['Sound']['channels'];
_0x4221ae++){
var _0xd6447c=new Audio(_0x2df4e8);
_0xd6447c['load'](),this['clips'][_0x3644fc]['push'](_0xd6447c);

}return this['clips'][_0x3644fc][0x0];

}var _0x406a7e=new Audio(_0x2df4e8);
_0x2ea7ec&&(ig['ua']['mobile']?setTimeout(function(){
_0x2ea7ec(_0x3644fc,!0x0,null);

},0x0):(_0x406a7e['addEventListener']('canplaythrough',function _0x2bbe70(_0x521b5c){
_0x406a7e['removeEventListener']('canplaythrough',_0x2bbe70,!0x1),_0x2ea7ec(_0x3644fc,!0x0,_0x521b5c);

},!0x1),_0x406a7e['addEventListener']('error',function(_0x224931){
_0x2ea7ec(_0x3644fc,!0x1,_0x224931);

},!0x1))),_0x406a7e['preload']='auto',_0x406a7e['load'](),this['clips'][_0x3644fc]=[_0x406a7e];
if(_0x4221ae){
for(_0x4221ae=0x1;
_0x4221ae<ig['Sound']['channels'];
_0x4221ae++)_0xd6447c=new Audio(_0x2df4e8),_0xd6447c['load'](),this['clips'][_0x3644fc]['push'](_0xd6447c);

}return _0x406a7e;

},'get':function(_0x95250a){
if((_0x95250a=this['clips'][_0x95250a])&&_0x95250a instanceof ig['Sound']['WebAudioSource'])return _0x95250a;
for(var _0x46ff19=0x0,_0x2e9d60;
_0x2e9d60=_0x95250a[_0x46ff19++];
)if(_0x2e9d60['paused']||_0x2e9d60['ended'])return _0x2e9d60['ended']&&(_0x2e9d60['currentTime']=0x0),_0x2e9d60;
return _0x95250a[0x0]['pause'](),_0x95250a[0x0]['currentTime']=0x0,_0x95250a[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
});

},'add':function(_0x25a3a1,_0x423bc6){
if(ig['Sound']['enabled']){
var _0x153b98=_0x25a3a1 instanceof ig['Sound']?_0x25a3a1['path']:_0x25a3a1,_0x211085=ig['soundManager']['load'](_0x153b98,!0x1);
if(_0x211085 instanceof ig['Sound']['WebAudioSource'])throw ig['system']['stopRunLoop'](),'Sound\x20\x27'+_0x153b98+'\x27\x20loaded\x20as\x20Multichannel\x20but\x20used\x20for\x20Music.\x20Set\x20the\x20multiChannel\x20param\x20to\x20false\x20when\x20loading,\x20e.g.:\x20new\x20ig.Sound(path,\x20false)';
_0x211085['loop']=this['_loop'],_0x211085['volume']=this['_volume'],_0x211085['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x211085),_0x423bc6&&(this['namedTracks'][_0x423bc6]=_0x211085),this['currentTrack']||(this['currentTrack']=_0x211085);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0xf2b1ba){
if(_0xf2b1ba&&this['namedTracks'][_0xf2b1ba])_0xf2b1ba=this['namedTracks'][_0xf2b1ba],_0xf2b1ba!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0xf2b1ba);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0xf0d460){
this['_loop']=_0xf0d460;
for(var _0x261070 in this['tracks'])this['tracks'][_0x261070]['loop']=_0xf0d460;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0xb0895){
this['_volume']=_0xb0895['limit'](0x0,0x1);
for(var _0x27c0f3 in this['tracks'])this['tracks'][_0x27c0f3]['volume']=this['_volume'];

},'fadeOut':function(_0x1c9206){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['_fadeTimer']=new ig['Timer'](_0x1c9206),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0xb5719=this['_fadeTimer']['delta']()['map'](-this['_fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0xb5719?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0xb5719;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'_loop':!0x1,'init':function(_0x37341e,_0x5b8b4b){
this['path']=_0x37341e,this['multiChannel']=!0x1!==_0x5b8b4b,Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
}),this['load']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x56ff34){
this['_loop']=_0x56ff34,this['currentClip']&&(this['currentClip']['loop']=_0x56ff34);

},'load':function(_0x217f36){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x217f36):ig['addResource'](this):_0x217f36&&_0x217f36(this['path'],!0x0);

},'play':function(){
ig['Sound']['enabled']&&(this['currentClip']=ig['soundManager']['get'](this['path']),this['currentClip']['loop']=this['_loop'],this['currentClip']['volume']=ig['soundManager']['volume']*this['volume'],this['currentClip']['play']());

},'stop':function(){
this['currentClip']&&(this['currentClip']['pause'](),this['currentClip']['currentTime']=0x0);

}
}),ig['Sound']['WebAudioSource']=ig['Class']['extend']({
'sources':[],'gain':null,'buffer':null,'_loop':!0x1,'init':function(){
this['gain']=ig['soundManager']['audioContext']['createGain'](),this['gain']['connect'](ig['soundManager']['audioContext']['destination']),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
}),Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
});

},'play':function(){
if(this['buffer']){
var _0xa9f080=ig['soundManager']['audioContext']['createBufferSource']();
_0xa9f080['buffer']=this['buffer'],_0xa9f080['connect'](this['gain']),_0xa9f080['loop']=this['_loop'];
var _0x5ac00d=this;
this['sources']['push'](_0xa9f080),_0xa9f080['onended']=function(){
_0x5ac00d['sources']['erase'](_0xa9f080);

},_0xa9f080['start'](0x0);

}
},'pause':function(){
for(var _0x1a94f7=0x0;
_0x1a94f7<this['sources']['length'];
_0x1a94f7++)try{
this['sources'][_0x1a94f7]['stop']();

}catch(_0x2157ab){

}
},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x2c9c6c){
this['_loop']=_0x2c9c6c;
for(var _0x2901de=0x0;
_0x2901de<this['sources']['length'];
_0x2901de++)this['sources'][_0x2901de]['loop']=_0x2c9c6c;

},'getVolume':function(){
return this['gain']['gain']['value'];

},'setVolume':function(_0xd0f7a4){
this['gain']['gain']['value']=_0xd0f7a4;

}
}),ig['Sound']['FORMAT']={
'MP3':{
'ext':'mp3','mime':'audio/mpeg'
},'M4A':{
'ext':'m4a','mime':'audio/mp4;
\x20codecs=mp4a.40.2'
},'OGG':{
'ext':'ogg','mime':'audio/ogg;
\x20codecs=vorbis'
},'WEBM':{
'ext':'webm','mime':'audio/webm;
\x20codecs=vorbis'
},'CAF':{
'ext':'caf','mime':'audio/x-caf'
}
},ig['Sound']['use']=[ig['Sound']['FORMAT']['OGG'],ig['Sound']['FORMAT']['MP3']],ig['Sound']['channels']=0x4,ig['Sound']['enabled']=!0x0,ig['normalizeVendorAttribute'](window,'AudioContext'),ig['Sound']['useWebAudio']=!!window['AudioContext'];

}),ig['baked']=!0x0,ig['module']('impact.loader')['requires']('impact.image','impact.font','impact.sound')['defines'](function(){
ig['Loader']=ig['Class']['extend']({
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x34f84f,_0xfd193){
this['gameClass']=_0x34f84f,this['resources']=_0xfd193,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x4912da=0x0;
_0x4912da<this['resources']['length'];
_0x4912da++)this['_unloaded']['push'](this['resources'][_0x4912da]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x2b6f9e=0x0;
_0x2b6f9e<this['resources']['length'];
_0x2b6f9e++)this['loadResource'](this['resources'][_0x2b6f9e]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x585b5c){
_0x585b5c['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']),ig['system']['setGame'](this['gameClass']));

},'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
var _0x548337=ig['system']['scale'],_0x4aaf33=(0.6*ig['system']['width'])['floor'](),_0x27979c=(0.1*ig['system']['height'])['floor'](),_0x162363=(0.5*ig['system']['width']-_0x4aaf33/0x2)['floor'](),_0x4ce722=(0.5*ig['system']['height']-_0x27979c/0x2)['floor']();
ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x162363*_0x548337,_0x4ce722*_0x548337,_0x4aaf33*_0x548337,_0x27979c*_0x548337),ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](_0x162363*_0x548337+_0x548337,_0x4ce722*_0x548337+_0x548337,_0x4aaf33*_0x548337-_0x548337-_0x548337,_0x27979c*_0x548337-_0x548337-_0x548337),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x162363*_0x548337,_0x4ce722*_0x548337,_0x4aaf33*_0x548337*this['_drawStatus'],_0x27979c*_0x548337);

},'_loadCallback':function(_0x3d9051,_0x7bc95e){
if(_0x7bc95e)this['_unloaded']['erase'](_0x3d9051);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x3d9051;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x457839){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x457839||0x0;

},'set':function(_0x3ac304){
this['target']=_0x3ac304||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x591a94=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x591a94;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x36dda5=Date['now']();
ig['Timer']['time']+=Math['min']((_0x36dda5-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x36dda5;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x488dcf,_0x4b8766,_0x4e1e42,_0x4d71da,_0x3edc96){
this['fps']=_0x4b8766,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x488dcf),this['resize'](_0x4e1e42,_0x4d71da,_0x3edc96),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x5f136e,_0x38dc3b,_0x56d4cb){
this['width']=_0x5f136e,this['height']=_0x38dc3b,this['scale']=_0x56d4cb||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x4a1cb0){
this['running']?this['newGameClass']=_0x4a1cb0:this['setGameNow'](_0x4a1cb0);

},'setGameNow':function(_0x5f134a){
ig['game']=new _0x5f134a(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x170dfb){
if('function'==typeof _0x170dfb['run'])this['delegate']=_0x170dfb,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x227e7d){
this['context']['fillStyle']=_0x227e7d,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x1e2999){
return Math['round'](_0x1e2999)*this['scale'];

},'SMOOTH':function(_0x2728d0){
return Math['round'](_0x2728d0*this['scale']);

},'SUBPIXEL':function(_0x1cda01){
return _0x1cda01*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x2ebc16,_0x566468){
ig['setVendorAttribute'](_0x566468,'imageSmoothingEnabled',!0x1),_0x2ebc16['style']['imageRendering']='-moz-crisp-edges',_0x2ebc16['style']['imageRendering']='-o-crisp-edges',_0x2ebc16['style']['imageRendering']='-webkit-optimize-contrast',_0x2ebc16['style']['imageRendering']='crisp-edges',_0x2ebc16['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x2812d8,_0x460b2b){
ig['setVendorAttribute'](_0x460b2b,'imageSmoothingEnabled',!0x0),_0x2812d8['style']['imageRendering']='',_0x2812d8['style']['msInterpolationMode']='';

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

},'mousewheel':function(_0x368d36){
var _0x257ef3=this['bindings'][0x0>_0x368d36['deltaY']?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x257ef3&&(this['actions'][_0x257ef3]=!0x0,this['presses'][_0x257ef3]=!0x0,this['delayedKeyup'][_0x257ef3]=!0x0,_0x368d36['stopPropagation'](),_0x368d36['preventDefault']());

},'mousemove':function(_0x36b200){
var _0x328aa9=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']),_0x803df7={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x803df7=ig['system']['canvas']['getBoundingClientRect']()),_0x36b200=_0x36b200['touches']?_0x36b200['touches'][0x0]:_0x36b200,this['mouse']['x']=(_0x36b200['clientX']-_0x803df7['left'])/_0x328aa9,this['mouse']['y']=(_0x36b200['clientY']-_0x803df7['top'])/_0x328aa9;

},'contextmenu':function(_0x52e021){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x52e021['stopPropagation'](),_0x52e021['preventDefault']());

},'keydown':function(_0x42f510){
var _0x33db1a=_0x42f510['target']['tagName'];
if(!('INPUT'==_0x33db1a||'TEXTAREA'==_0x33db1a)){
if(_0x33db1a='keydown'==_0x42f510['type']?_0x42f510['keyCode']:0x2==_0x42f510['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],0x0>_0x33db1a&&!ig['ua']['mobile']&&window['focus'](),('touchstart'==_0x42f510['type']||'mousedown'==_0x42f510['type'])&&this['mousemove'](_0x42f510),_0x33db1a=this['bindings'][_0x33db1a])this['actions'][_0x33db1a]=!0x0,this['locks'][_0x33db1a]||(this['presses'][_0x33db1a]=!0x0,this['locks'][_0x33db1a]=!0x0),_0x42f510['preventDefault']();

}
},'keyup':function(_0x486ef4){
var _0xa6e8bd=_0x486ef4['target']['tagName'];
if(!('INPUT'==_0xa6e8bd||'TEXTAREA'==_0xa6e8bd)){
if(_0xa6e8bd=this['bindings']['keyup'==_0x486ef4['type']?_0x486ef4['keyCode']:0x2==_0x486ef4['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0xa6e8bd]=!0x0,_0x486ef4['preventDefault']();

}
},'devicemotion':function(_0x4f1b83){
this['accel']=_0x4f1b83['accelerationIncludingGravity'];

},'bind':function(_0x2c9a47,_0x24ba01){
0x0>_0x2c9a47?this['initMouse']():0x0<_0x2c9a47&&this['initKeyboard'](),this['bindings'][_0x2c9a47]=_0x24ba01;

},'bindTouch':function(_0x4b1e86,_0x4175cd){
var _0x32bfca=ig['$'](_0x4b1e86),_0x13f9b3=this;
_0x32bfca['addEventListener']('touchstart',function(_0x505686){
_0x13f9b3['touchStart'](_0x505686,_0x4175cd);

},!0x1),_0x32bfca['addEventListener']('touchend',function(_0x4eace6){
_0x13f9b3['touchEnd'](_0x4eace6,_0x4175cd);

},!0x1),_0x32bfca['addEventListener']('MSPointerDown',function(_0x25b9f4){
_0x13f9b3['touchStart'](_0x25b9f4,_0x4175cd);

},!0x1),_0x32bfca['addEventListener']('MSPointerUp',function(_0x3fcb1b){
_0x13f9b3['touchEnd'](_0x3fcb1b,_0x4175cd);

},!0x1);

},'unbind':function(_0x513843){
this['delayedKeyup'][this['bindings'][_0x513843]]=!0x0,this['bindings'][_0x513843]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x2c5d1f){
return this['actions'][_0x2c5d1f];

},'pressed':function(_0x3a1096){
return this['presses'][_0x3a1096];

},'released':function(_0x58c6ff){
return!!this['delayedKeyup'][_0x58c6ff];

},'clearPressed':function(){
for(var _0x2a9ba7 in this['delayedKeyup'])this['actions'][_0x2a9ba7]=!0x1,this['locks'][_0x2a9ba7]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x2af9e4,_0x531500){
return this['actions'][_0x531500]=!0x0,this['presses'][_0x531500]=!0x0,_0x2af9e4['stopPropagation'](),_0x2af9e4['preventDefault'](),!0x1;

},'touchEnd':function(_0x38bfab,_0x54ac39){
return this['delayedKeyup'][_0x54ac39]=!0x0,_0x38bfab['stopPropagation'](),_0x38bfab['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x38dab4,_0x466663,_0x38f035,_0x3a5766,_0x5ea215,_0x3f4adc,_0x163ded){
ig['system']=new ig['System'](_0x38dab4,_0x38f035,_0x3a5766,_0x5ea215,_0x3f4adc||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x163ded||ig['Loader'])(_0x466663,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x43f132,_0x16837f,_0x371c16){
this['width']=_0x16837f,this['height']=_0x371c16,this['image']=new ig['Image'](_0x43f132);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frameTime':0x0,'frame':0x0,'tile':0x0,'stop':!0x1,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x5d4e7e,_0x4047db,_0x2f25c7,_0x1b0113){
this['sheet']=_0x5d4e7e,this['pivot']={
'x':_0x5d4e7e['width']/0x2,'y':_0x5d4e7e['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x4047db,this['sequence']=_0x2f25c7,this['stop']=!!_0x1b0113,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x2429b1){
this['timer']['set'](this['frameTime']*-_0x2429b1-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x5743f1=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x5743f1/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x5743f1%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x11c374,_0x35c484){
var _0xe41990=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x11c374>ig['system']['width']||_0x35c484>ig['system']['height']||(0x0>_0x11c374+_0xe41990||0x0>_0x35c484+_0xe41990)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x11c374,_0x35c484,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x11c374+this['pivot']['x']),ig['system']['getDrawPos'](_0x35c484+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x2835bb,_0x555ebc,_0x128ae6){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x2835bb,this['pos']['y']=this['last']['y']=_0x555ebc,ig['merge'](this,_0x128ae6);

},'reset':function(_0x75cef6,_0x11c673,_0x218ec9){
var _0x459e08=this['constructor']['prototype'];
this['pos']['x']=_0x75cef6,this['pos']['y']=_0x11c673,this['last']['x']=_0x75cef6,this['last']['y']=_0x11c673,this['vel']['x']=_0x459e08['vel']['x'],this['vel']['y']=_0x459e08['vel']['y'],this['accel']['x']=_0x459e08['accel']['x'],this['accel']['y']=_0x459e08['accel']['y'],this['health']=_0x459e08['health'],this['_killed']=_0x459e08['_killed'],this['standing']=_0x459e08['standing'],this['type']=_0x459e08['type'],this['checkAgainst']=_0x459e08['checkAgainst'],this['collides']=_0x459e08['collides'],ig['merge'](this,_0x218ec9);

},'addAnim':function(_0x36a461,_0x26fd94,_0x2eca3c,_0x1083e3){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x36a461+'\x20to.';
return _0x26fd94=new ig['Animation'](this['animSheet'],_0x26fd94,_0x2eca3c,_0x1083e3),this['anims'][_0x36a461]=_0x26fd94,this['currentAnim']||(this['currentAnim']=_0x26fd94),_0x26fd94;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x39a69e=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x39a69e),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x2fde48,_0x4c4918,_0x3f809b,_0x5165b5){
return _0x4c4918?(_0x2fde48+_0x4c4918*ig['system']['tick'])['limit'](-_0x5165b5,_0x5165b5):_0x3f809b?(_0x4c4918=_0x3f809b*ig['system']['tick'],0x0<_0x2fde48-_0x4c4918?_0x2fde48-_0x4c4918:0x0>_0x2fde48+_0x4c4918?_0x2fde48+_0x4c4918:0x0):_0x2fde48['limit'](-_0x5165b5,_0x5165b5);

},'handleMovementTrace':function(_0x4ffffc){
this['standing']=!0x1,_0x4ffffc['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x4ffffc['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x4ffffc['collision']['slope']){
var _0x57f6c4=_0x4ffffc['collision']['slope'];
if(0x0<this['bounciness']){
var _0x5f326d=this['vel']['x']*_0x57f6c4['nx']+this['vel']['y']*_0x57f6c4['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x57f6c4['nx']*_0x5f326d)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x57f6c4['ny']*_0x5f326d)*this['bounciness'];

}else _0x5f326d=(this['vel']['x']*_0x57f6c4['x']+this['vel']['y']*_0x57f6c4['y'])/(_0x57f6c4['x']*_0x57f6c4['x']+_0x57f6c4['y']*_0x57f6c4['y']),this['vel']['x']=_0x57f6c4['x']*_0x5f326d,this['vel']['y']=_0x57f6c4['y']*_0x5f326d,_0x57f6c4=Math['atan2'](_0x57f6c4['x'],_0x57f6c4['y']),_0x57f6c4>this['slopeStanding']['min']&&_0x57f6c4<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x4ffffc['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x106e09){
this['health']-=_0x106e09,0x0>=this['health']&&this['kill']();

},'touches':function(_0x439eee){
return!(this['pos']['x']>=_0x439eee['pos']['x']+_0x439eee['size']['x']||this['pos']['x']+this['size']['x']<=_0x439eee['pos']['x']||this['pos']['y']>=_0x439eee['pos']['y']+_0x439eee['size']['y']||this['pos']['y']+this['size']['y']<=_0x439eee['pos']['y']);

},'distanceTo':function(_0x24fb7c){
var _0xd14966=this['pos']['x']+this['size']['x']/0x2-(_0x24fb7c['pos']['x']+_0x24fb7c['size']['x']/0x2);
return _0x24fb7c=this['pos']['y']+this['size']['y']/0x2-(_0x24fb7c['pos']['y']+_0x24fb7c['size']['y']/0x2),Math['sqrt'](_0xd14966*_0xd14966+_0x24fb7c*_0x24fb7c);

},'angleTo':function(_0x2a5b82){
return Math['atan2'](_0x2a5b82['pos']['y']+_0x2a5b82['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x2a5b82['pos']['x']+_0x2a5b82['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x4ed469,_0x4bb654){
_0x4ed469['checkAgainst']&_0x4bb654['type']&&_0x4ed469['check'](_0x4bb654),_0x4bb654['checkAgainst']&_0x4ed469['type']&&_0x4bb654['check'](_0x4ed469),_0x4ed469['collides']&&_0x4bb654['collides']&&_0x4ed469['collides']+_0x4bb654['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x4ed469,_0x4bb654);

},ig['Entity']['solveCollision']=function(_0x96940a,_0x4f3153){
var _0x732ac=null;
if(_0x96940a['collides']==ig['Entity']['COLLIDES']['LITE']||_0x4f3153['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x732ac=_0x96940a;
else{
if(_0x4f3153['collides']==ig['Entity']['COLLIDES']['LITE']||_0x96940a['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x732ac=_0x4f3153;

}_0x96940a['last']['x']+_0x96940a['size']['x']>_0x4f3153['last']['x']&&_0x96940a['last']['x']<_0x4f3153['last']['x']+_0x4f3153['size']['x']?(_0x96940a['last']['y']<_0x4f3153['last']['y']?ig['Entity']['seperateOnYAxis'](_0x96940a,_0x4f3153,_0x732ac):ig['Entity']['seperateOnYAxis'](_0x4f3153,_0x96940a,_0x732ac),_0x96940a['collideWith'](_0x4f3153,'y'),_0x4f3153['collideWith'](_0x96940a,'y')):_0x96940a['last']['y']+_0x96940a['size']['y']>_0x4f3153['last']['y']&&_0x96940a['last']['y']<_0x4f3153['last']['y']+_0x4f3153['size']['y']&&(_0x96940a['last']['x']<_0x4f3153['last']['x']?ig['Entity']['seperateOnXAxis'](_0x96940a,_0x4f3153,_0x732ac):ig['Entity']['seperateOnXAxis'](_0x4f3153,_0x96940a,_0x732ac),_0x96940a['collideWith'](_0x4f3153,'x'),_0x4f3153['collideWith'](_0x96940a,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x2c17aa,_0x2753bf,_0x4d9489){
var _0x2d54ba=_0x2c17aa['pos']['x']+_0x2c17aa['size']['x']-_0x2753bf['pos']['x'];
_0x4d9489?(_0x4d9489['vel']['x']=-_0x4d9489['vel']['x']*_0x4d9489['bounciness']+(_0x2c17aa===_0x4d9489?_0x2753bf:_0x2c17aa)['vel']['x'],_0x2753bf=ig['game']['collisionMap']['trace'](_0x4d9489['pos']['x'],_0x4d9489['pos']['y'],_0x4d9489==_0x2c17aa?-_0x2d54ba:_0x2d54ba,0x0,_0x4d9489['size']['x'],_0x4d9489['size']['y']),_0x4d9489['pos']['x']=_0x2753bf['pos']['x']):(_0x4d9489=(_0x2c17aa['vel']['x']-_0x2753bf['vel']['x'])/0x2,_0x2c17aa['vel']['x']=-_0x4d9489,_0x2753bf['vel']['x']=_0x4d9489,_0x4d9489=ig['game']['collisionMap']['trace'](_0x2c17aa['pos']['x'],_0x2c17aa['pos']['y'],-_0x2d54ba/0x2,0x0,_0x2c17aa['size']['x'],_0x2c17aa['size']['y']),_0x2c17aa['pos']['x']=Math['floor'](_0x4d9489['pos']['x']),_0x2c17aa=ig['game']['collisionMap']['trace'](_0x2753bf['pos']['x'],_0x2753bf['pos']['y'],_0x2d54ba/0x2,0x0,_0x2753bf['size']['x'],_0x2753bf['size']['y']),_0x2753bf['pos']['x']=Math['ceil'](_0x2c17aa['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x14571c,_0x811e9d,_0x47cd4c){
var _0x348a9a=_0x14571c['pos']['y']+_0x14571c['size']['y']-_0x811e9d['pos']['y'];
if(_0x47cd4c){
_0x811e9d=_0x14571c===_0x47cd4c?_0x811e9d:_0x14571c,_0x47cd4c['vel']['y']=-_0x47cd4c['vel']['y']*_0x47cd4c['bounciness']+_0x811e9d['vel']['y'];
var _0x33fd3c=0x0;
_0x47cd4c==_0x14571c&&Math['abs'](_0x47cd4c['vel']['y']-_0x811e9d['vel']['y'])<_0x47cd4c['minBounceVelocity']&&(_0x47cd4c['standing']=!0x0,_0x33fd3c=_0x811e9d['vel']['x']*ig['system']['tick']),_0x14571c=ig['game']['collisionMap']['trace'](_0x47cd4c['pos']['x'],_0x47cd4c['pos']['y'],_0x33fd3c,_0x47cd4c==_0x14571c?-_0x348a9a:_0x348a9a,_0x47cd4c['size']['x'],_0x47cd4c['size']['y']),_0x47cd4c['pos']['y']=_0x14571c['pos']['y'],_0x47cd4c['pos']['x']=_0x14571c['pos']['x'];

}else ig['game']['gravity']&&(_0x811e9d['standing']||0x0<_0x14571c['vel']['y'])?(_0x47cd4c=ig['game']['collisionMap']['trace'](_0x14571c['pos']['x'],_0x14571c['pos']['y'],0x0,-(_0x14571c['pos']['y']+_0x14571c['size']['y']-_0x811e9d['pos']['y']),_0x14571c['size']['x'],_0x14571c['size']['y']),_0x14571c['pos']['y']=_0x47cd4c['pos']['y'],0x0<_0x14571c['bounciness']&&_0x14571c['vel']['y']>_0x14571c['minBounceVelocity']?_0x14571c['vel']['y']*=-_0x14571c['bounciness']:(_0x14571c['standing']=!0x0,_0x14571c['vel']['y']=0x0)):(_0x47cd4c=(_0x14571c['vel']['y']-_0x811e9d['vel']['y'])/0x2,_0x14571c['vel']['y']=-_0x47cd4c,_0x811e9d['vel']['y']=_0x47cd4c,_0x33fd3c=_0x811e9d['vel']['x']*ig['system']['tick'],_0x47cd4c=ig['game']['collisionMap']['trace'](_0x14571c['pos']['x'],_0x14571c['pos']['y'],_0x33fd3c,-_0x348a9a/0x2,_0x14571c['size']['x'],_0x14571c['size']['y']),_0x14571c['pos']['y']=_0x47cd4c['pos']['y'],_0x14571c=ig['game']['collisionMap']['trace'](_0x811e9d['pos']['x'],_0x811e9d['pos']['y'],0x0,_0x348a9a/0x2,_0x811e9d['size']['x'],_0x811e9d['size']['y']),_0x811e9d['pos']['y']=_0x14571c['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'pxWidth':0x1,'pxHeight':0x1,'data':[[]],'name':null,'init':function(_0x498bce,_0x1ab86b){
this['tilesize']=_0x498bce,this['data']=_0x1ab86b,this['height']=_0x1ab86b['length'],this['width']=_0x1ab86b[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x364222,_0x3b158b){
var _0x3a33e7=Math['floor'](_0x364222/this['tilesize']),_0x5073f9=Math['floor'](_0x3b158b/this['tilesize']);
return 0x0<=_0x3a33e7&&_0x3a33e7<this['width']&&0x0<=_0x5073f9&&_0x5073f9<this['height']?this['data'][_0x5073f9][_0x3a33e7]:0x0;

},'setTile':function(_0x8af06,_0x5b3afa,_0x361513){
_0x8af06=Math['floor'](_0x8af06/this['tilesize']),_0x5b3afa=Math['floor'](_0x5b3afa/this['tilesize']),0x0<=_0x8af06&&_0x8af06<this['width']&&0x0<=_0x5b3afa&&_0x5b3afa<this['height']&&(this['data'][_0x5b3afa][_0x8af06]=_0x361513);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x4c6527,_0x237191,_0x498ff5){
this['parent'](_0x4c6527,_0x237191),this['tiledef']=_0x498ff5||ig['CollisionMap']['defaultTileDef'];
for(var _0x2b12fa in this['tiledef'])_0x2b12fa|0x0>this['lastSlope']&&(this['lastSlope']=_0x2b12fa|0x0);

},'trace':function(_0x331922,_0x307f52,_0x1da60a,_0x2c63e2,_0x3306d4,_0x3137eb){
var _0xe508b6={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x331922,'y':_0x307f52
},'tile':{
'x':0x0,'y':0x0
}
},_0x15567d=Math['ceil']((Math['max'](Math['abs'](_0x1da60a),Math['abs'](_0x2c63e2))+0.1)/this['tilesize']);
if(0x1<_0x15567d){
for(var _0x5a15fe=_0x1da60a/_0x15567d,_0x5ce47f=_0x2c63e2/_0x15567d,_0x22edd1=0x0;
_0x22edd1<_0x15567d&&(_0x5a15fe||_0x5ce47f)&&!(this['_traceStep'](_0xe508b6,_0x331922,_0x307f52,_0x5a15fe,_0x5ce47f,_0x3306d4,_0x3137eb,_0x1da60a,_0x2c63e2,_0x22edd1),_0x331922=_0xe508b6['pos']['x'],_0x307f52=_0xe508b6['pos']['y'],_0xe508b6['collision']['x']&&(_0x1da60a=_0x5a15fe=0x0),_0xe508b6['collision']['y']&&(_0x2c63e2=_0x5ce47f=0x0),_0xe508b6['collision']['slope']);
_0x22edd1++);

}else this['_traceStep'](_0xe508b6,_0x331922,_0x307f52,_0x1da60a,_0x2c63e2,_0x3306d4,_0x3137eb,_0x1da60a,_0x2c63e2,0x0);
return _0xe508b6;

},'_traceStep':function(_0x3490e0,_0x596868,_0x18d714,_0x223ba0,_0x425dab,_0x5611ec,_0x5a1524,_0xbdac2e,_0x2dc291,_0x56ce44){
_0x3490e0['pos']['x']+=_0x223ba0,_0x3490e0['pos']['y']+=_0x425dab;
var _0x2b8532=0x0;
if(_0x223ba0){
var _0x461178=0x0<_0x223ba0?_0x5611ec:0x0,_0x53abe2=0x0>_0x223ba0?this['tilesize']:0x0,_0x2b8532=Math['max'](Math['floor'](_0x18d714/this['tilesize']),0x0),_0x27208d=Math['min'](Math['ceil']((_0x18d714+_0x5a1524)/this['tilesize']),this['height']);
_0x223ba0=Math['floor']((_0x3490e0['pos']['x']+_0x461178)/this['tilesize']);
var _0x4a4dba=Math['floor']((_0x596868+_0x461178)/this['tilesize']);
if(0x0<_0x56ce44||_0x223ba0==_0x4a4dba||0x0>_0x4a4dba||_0x4a4dba>=this['width'])_0x4a4dba=-0x1;
if(0x0<=_0x223ba0&&_0x223ba0<this['width']){
for(var _0x19e4be=_0x2b8532;
_0x19e4be<_0x27208d&&!(-0x1!=_0x4a4dba&&(_0x2b8532=this['data'][_0x19e4be][_0x4a4dba],0x1<_0x2b8532&&_0x2b8532<=this['lastSlope']&&this['_checkTileDef'](_0x3490e0,_0x2b8532,_0x596868,_0x18d714,_0xbdac2e,_0x2dc291,_0x5611ec,_0x5a1524,_0x4a4dba,_0x19e4be)));
_0x19e4be++)if(_0x2b8532=this['data'][_0x19e4be][_0x223ba0],0x1==_0x2b8532||_0x2b8532>this['lastSlope']||0x1<_0x2b8532&&this['_checkTileDef'](_0x3490e0,_0x2b8532,_0x596868,_0x18d714,_0xbdac2e,_0x2dc291,_0x5611ec,_0x5a1524,_0x223ba0,_0x19e4be)){
if(0x1<_0x2b8532&&_0x2b8532<=this['lastSlope']&&_0x3490e0['collision']['slope'])break;
_0x3490e0['collision']['x']=!0x0,_0x3490e0['tile']['x']=_0x2b8532,_0x596868=_0x3490e0['pos']['x']=_0x223ba0*this['tilesize']-_0x461178+_0x53abe2,_0xbdac2e=0x0;
break;

}
}
}if(_0x425dab){
_0x461178=0x0<_0x425dab?_0x5a1524:0x0,_0x425dab=0x0>_0x425dab?this['tilesize']:0x0,_0x2b8532=Math['max'](Math['floor'](_0x3490e0['pos']['x']/this['tilesize']),0x0),_0x53abe2=Math['min'](Math['ceil']((_0x3490e0['pos']['x']+_0x5611ec)/this['tilesize']),this['width']),_0x19e4be=Math['floor']((_0x3490e0['pos']['y']+_0x461178)/this['tilesize']),_0x27208d=Math['floor']((_0x18d714+_0x461178)/this['tilesize']);
if(0x0<_0x56ce44||_0x19e4be==_0x27208d||0x0>_0x27208d||_0x27208d>=this['height'])_0x27208d=-0x1;
if(0x0<=_0x19e4be&&_0x19e4be<this['height']){
for(_0x223ba0=_0x2b8532;
_0x223ba0<_0x53abe2&&!(-0x1!=_0x27208d&&(_0x2b8532=this['data'][_0x27208d][_0x223ba0],0x1<_0x2b8532&&_0x2b8532<=this['lastSlope']&&this['_checkTileDef'](_0x3490e0,_0x2b8532,_0x596868,_0x18d714,_0xbdac2e,_0x2dc291,_0x5611ec,_0x5a1524,_0x223ba0,_0x27208d)));
_0x223ba0++)if(_0x2b8532=this['data'][_0x19e4be][_0x223ba0],0x1==_0x2b8532||_0x2b8532>this['lastSlope']||0x1<_0x2b8532&&this['_checkTileDef'](_0x3490e0,_0x2b8532,_0x596868,_0x18d714,_0xbdac2e,_0x2dc291,_0x5611ec,_0x5a1524,_0x223ba0,_0x19e4be)){
if(0x1<_0x2b8532&&_0x2b8532<=this['lastSlope']&&_0x3490e0['collision']['slope'])break;
_0x3490e0['collision']['y']=!0x0,_0x3490e0['tile']['y']=_0x2b8532,_0x3490e0['pos']['y']=_0x19e4be*this['tilesize']-_0x461178+_0x425dab;
break;

}
}
}
},'_checkTileDef':function(_0x46b2a7,_0x23f8b3,_0x123d9f,_0x5128e1,_0x5423c4,_0x487526,_0x373eb7,_0x89d559,_0x33e6ae,_0x1722a2){
var _0x250336=this['tiledef'][_0x23f8b3];
if(!_0x250336)return!0x1;
_0x23f8b3=(_0x250336[0x2]-_0x250336[0x0])*this['tilesize'];
var _0x137099=(_0x250336[0x3]-_0x250336[0x1])*this['tilesize'],_0x10b65d=_0x250336[0x4];
_0x373eb7=_0x123d9f+_0x5423c4+(0x0>_0x137099?_0x373eb7:0x0)-(_0x33e6ae+_0x250336[0x0])*this['tilesize'],_0x89d559=_0x5128e1+_0x487526+(0x0<_0x23f8b3?_0x89d559:0x0)-(_0x1722a2+_0x250336[0x1])*this['tilesize'];
if(0x0<_0x23f8b3*_0x89d559-_0x137099*_0x373eb7){
if(0x0>_0x5423c4*-_0x137099+_0x487526*_0x23f8b3)return _0x10b65d;
_0x33e6ae=Math['sqrt'](_0x23f8b3*_0x23f8b3+_0x137099*_0x137099),_0x1722a2=_0x137099/_0x33e6ae,_0x33e6ae=-_0x23f8b3/_0x33e6ae;
var _0x3f102a=_0x373eb7*_0x1722a2+_0x89d559*_0x33e6ae,_0x250336=_0x1722a2*_0x3f102a,_0x3f102a=_0x33e6ae*_0x3f102a;
if(_0x250336*_0x250336+_0x3f102a*_0x3f102a>=_0x5423c4*_0x5423c4+_0x487526*_0x487526)return _0x10b65d||0.5>_0x23f8b3*(_0x89d559-_0x487526)-_0x137099*(_0x373eb7-_0x5423c4);
return _0x46b2a7['pos']['x']=_0x123d9f+_0x5423c4-_0x250336,_0x46b2a7['pos']['y']=_0x5128e1+_0x487526-_0x3f102a,_0x46b2a7['collision']['slope']={
'x':_0x23f8b3,'y':_0x137099,'nx':_0x1722a2,'ny':_0x33e6ae
},!0x0;

}return!0x1;

}
});
var _0x1b09b9=0x1/0x3,_0x1e107c=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x1e107c,!0x0],0x6:[0x0,_0x1e107c,0x1,_0x1b09b9,!0x0],0x7:[0x0,_0x1b09b9,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x1e107c,0x1,0x1,0x0,!0x0],0x2b:[_0x1b09b9,0x1,_0x1e107c,0x0,!0x0],0x36:[0x0,0x1,_0x1b09b9,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x1b09b9,!0x0],0x1c:[0x0,_0x1b09b9,0x1,_0x1e107c,!0x0],0x1d:[0x0,_0x1e107c,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x1b09b9,0x1,!0x0],0x2c:[_0x1b09b9,0x0,_0x1e107c,0x1,!0x0],0x37:[_0x1e107c,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x1b09b9,0x0,0x0,!0x0],0x11:[0x1,_0x1e107c,0x0,_0x1b09b9,!0x0],0x12:[0x1,0x1,0x0,_0x1e107c,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x1b09b9,0x1,0x0,0x0,!0x0],0x29:[_0x1e107c,0x1,_0x1b09b9,0x0,!0x0],0x34:[0x1,0x1,_0x1e107c,0x0,!0x0],0x26:[0x1,_0x1e107c,0x0,0x1,!0x0],0x27:[0x1,_0x1b09b9,0x0,_0x1e107c,!0x0],0x28:[0x1,0x0,0x0,_0x1b09b9,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x1e107c,0x1,!0x0],0x2a:[_0x1e107c,0x0,_0x1b09b9,0x1,!0x0],0x35:[_0x1b09b9,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x18b064,_0x255165,_0xb4f431,_0x2da605){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x18b064+_0xb4f431,'y':_0x255165+_0x2da605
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

},'init':function(_0x5302a7,_0x81bc2c,_0x5e3b9a){
this['parent'](_0x5302a7,_0x81bc2c),this['setTileset'](_0x5e3b9a);

},'setTileset':function(_0x337c27){
this['tilesetName']=_0x337c27 instanceof ig['Image']?_0x337c27['path']:_0x337c27,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x11c97d,_0x221285){
this['scroll']['x']=_0x11c97d/this['distance'],this['scroll']['y']=_0x221285/this['distance'];

},'preRenderMapToChunks':function(){
var _0x2a7446=this['width']*this['tilesize']*ig['system']['scale'],_0x25b0f9=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x2a7446,_0x25b0f9),this['chunkSize']);
var _0x1a50bb=Math['ceil'](_0x2a7446/this['chunkSize']),_0x252f40=Math['ceil'](_0x25b0f9/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x2886ea=0x0;
_0x2886ea<_0x252f40;
_0x2886ea++){
this['preRenderedChunks'][_0x2886ea]=[];
for(var _0x16945c=0x0;
_0x16945c<_0x1a50bb;
_0x16945c++)this['preRenderedChunks'][_0x2886ea][_0x16945c]=this['preRenderChunk'](_0x16945c,_0x2886ea,_0x16945c==_0x1a50bb-0x1?_0x2a7446-_0x16945c*this['chunkSize']:this['chunkSize'],_0x2886ea==_0x252f40-0x1?_0x25b0f9-_0x2886ea*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x261e41,_0x6a150b,_0x48658e,_0x2d1bb4){
var _0x37ae9a=_0x48658e/this['tilesize']/ ig['system']['scale']+0x1,_0x2dc7b1=_0x2d1bb4/this['tilesize']/ ig['system']['scale']+0x1,_0x5358d5=_0x261e41*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x482c90=_0x6a150b*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x261e41=Math['floor'](_0x261e41*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0xb01ab9=Math['floor'](_0x6a150b*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x6a150b=ig['$new']('canvas'),_0x6a150b['width']=_0x48658e,_0x6a150b['height']=_0x2d1bb4,_0x6a150b['retinaResolutionEnabled']=!0x1,_0x2d1bb4=_0x6a150b['getContext']('2d'),ig['System']['scaleMode'](_0x6a150b,_0x2d1bb4),_0x48658e=ig['system']['context'],ig['system']['context']=_0x2d1bb4;
for(_0x2d1bb4=0x0;
_0x2d1bb4<_0x37ae9a;
_0x2d1bb4++)for(var _0x3d2085=0x0;
_0x3d2085<_0x2dc7b1;
_0x3d2085++)if(_0x2d1bb4+_0x261e41<this['width']&&_0x3d2085+_0xb01ab9<this['height']){
var _0x30166e=this['data'][_0x3d2085+_0xb01ab9][_0x2d1bb4+_0x261e41];
_0x30166e&&this['tiles']['drawTile'](_0x2d1bb4*this['tilesize']-_0x5358d5,_0x3d2085*this['tilesize']-_0x482c90,_0x30166e-0x1,this['tilesize']);

}return ig['system']['context']=_0x48658e,_0x37ae9a=new Image(),_0x37ae9a['src']=_0x6a150b['toDataURL'](),_0x37ae9a['width']=_0x6a150b['width'],_0x37ae9a['height']=_0x6a150b['height'],_0x37ae9a;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x3c63af=ig['system']['getDrawPos'](this['scroll']['x']),_0x1384b1=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x5c3602=this['width']*this['tilesize']*ig['system']['scale'],_0x3c63af=(_0x3c63af%_0x5c3602+_0x5c3602)%_0x5c3602,_0x5c3602=this['height']*this['tilesize']*ig['system']['scale'],_0x1384b1=(_0x1384b1%_0x5c3602+_0x5c3602)%_0x5c3602;
var _0x5c3602=Math['max'](Math['floor'](_0x3c63af/this['chunkSize']),0x0),_0x54668f=Math['max'](Math['floor'](_0x1384b1/this['chunkSize']),0x0),_0x2c0c9e=Math['ceil']((_0x3c63af+ig['system']['realWidth'])/this['chunkSize']),_0xefdbc9=Math['ceil']((_0x1384b1+ig['system']['realHeight'])/this['chunkSize']),_0x5e77c3=this['preRenderedChunks'][0x0]['length'],_0x5ae4d1=this['preRenderedChunks']['length'];
this['repeat']||(_0x2c0c9e=Math['min'](_0x2c0c9e,_0x5e77c3),_0xefdbc9=Math['min'](_0xefdbc9,_0x5ae4d1));
for(var _0x2bb8d2=0x0,_0x22cf5e=_0x54668f;
_0x22cf5e<_0xefdbc9;
_0x22cf5e++){
for(var _0x3e595c=0x0,_0x313bc8=_0x5c3602;
_0x313bc8<_0x2c0c9e;
_0x313bc8++){
var _0x452c4e=this['preRenderedChunks'][_0x22cf5e%_0x5ae4d1][_0x313bc8%_0x5e77c3],_0x4c80e0=-_0x3c63af+_0x313bc8*this['chunkSize']-_0x3e595c,_0xc9ebc7=-_0x1384b1+_0x22cf5e*this['chunkSize']-_0x2bb8d2;
ig['system']['context']['drawImage'](_0x452c4e,_0x4c80e0,_0xc9ebc7),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x4c80e0,_0xc9ebc7,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x452c4e['width']<this['chunkSize']&&_0x4c80e0+_0x452c4e['width']<ig['system']['realWidth']&&(_0x3e595c+=this['chunkSize']-_0x452c4e['width'],_0x22cf5e==_0x54668f&&_0x2c0c9e++);

}this['repeat']&&_0x452c4e['height']<this['chunkSize']&&_0xc9ebc7+_0x452c4e['height']<ig['system']['realHeight']&&(_0x2bb8d2+=this['chunkSize']-_0x452c4e['height'],_0xefdbc9++);

}
},'drawTiled':function(){
for(var _0x5822e5=0x0,_0x2340ad=null,_0x24c237=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x11744f=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x417c61=this['scroll']['x']%this['tilesize'],_0x48d9d6=this['scroll']['y']%this['tilesize'],_0x18b845=-_0x417c61-this['tilesize'],_0x417c61=ig['system']['width']+this['tilesize']-_0x417c61,_0x1b4790=ig['system']['height']+this['tilesize']-_0x48d9d6,_0x4b8028=-0x1,_0x48d9d6=-_0x48d9d6-this['tilesize'];
_0x48d9d6<_0x1b4790;
_0x4b8028++,_0x48d9d6+=this['tilesize']){
var _0x927885=_0x4b8028+_0x11744f;
if(_0x927885>=this['height']||0x0>_0x927885){
if(!this['repeat'])continue;
_0x927885=(_0x927885%this['height']+this['height'])%this['height'];

}for(var _0x4386b9=-0x1,_0x2c367d=_0x18b845;
_0x2c367d<_0x417c61;
_0x4386b9++,_0x2c367d+=this['tilesize']){
_0x5822e5=_0x4386b9+_0x24c237;
if(_0x5822e5>=this['width']||0x0>_0x5822e5){
if(!this['repeat'])continue;
_0x5822e5=(_0x5822e5%this['width']+this['width'])%this['width'];

}if(_0x5822e5=this['data'][_0x927885][_0x5822e5])(_0x2340ad=this['anims'][_0x5822e5-0x1])?_0x2340ad['draw'](_0x2c367d,_0x48d9d6):this['tiles']['drawTile'](_0x2c367d,_0x48d9d6,_0x5822e5-0x1,this['tilesize']);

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

},'loadLevel':function(_0x57e8e5){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x23bfc6=0x0;
_0x23bfc6<_0x57e8e5['entities']['length'];
_0x23bfc6++){
var _0x50f3d9=_0x57e8e5['entities'][_0x23bfc6];
this['spawnEntity'](_0x50f3d9['type'],_0x50f3d9['x'],_0x50f3d9['y'],_0x50f3d9['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x23bfc6=0x0;
_0x23bfc6<_0x57e8e5['layer']['length'];
_0x23bfc6++)if(_0x50f3d9=_0x57e8e5['layer'][_0x23bfc6],'collision'==_0x50f3d9['name'])this['collisionMap']=new ig['CollisionMap'](_0x50f3d9['tilesize'],_0x50f3d9['data']);
else{
var _0x5ca7b1=new ig['BackgroundMap'](_0x50f3d9['tilesize'],_0x50f3d9['data'],_0x50f3d9['tilesetName']);
_0x5ca7b1['anims']=this['backgroundAnims'][_0x50f3d9['tilesetName']]||{

},_0x5ca7b1['repeat']=_0x50f3d9['repeat'],_0x5ca7b1['distance']=_0x50f3d9['distance'],_0x5ca7b1['foreground']=!!_0x50f3d9['foreground'],_0x5ca7b1['preRender']=!!_0x50f3d9['preRender'],_0x5ca7b1['name']=_0x50f3d9['name'],this['backgroundMaps']['push'](_0x5ca7b1);

}for(_0x23bfc6=0x0;
_0x23bfc6<this['entities']['length'];
_0x23bfc6++)this['entities'][_0x23bfc6]['ready']();

},'loadLevelDeferred':function(_0x1aa590){
this['_levelToLoad']=_0x1aa590;

},'getMapByName':function(_0x147d49){
if('collision'==_0x147d49)return this['collisionMap'];
for(var _0x4cf845=0x0;
_0x4cf845<this['backgroundMaps']['length'];
_0x4cf845++)if(this['backgroundMaps'][_0x4cf845]['name']==_0x147d49)return this['backgroundMaps'][_0x4cf845];
return null;

},'getEntityByName':function(_0x74ac6){
return this['namedEntities'][_0x74ac6];

},'getEntitiesByType':function(_0x383e6c){
_0x383e6c='string'===typeof _0x383e6c?ig['global'][_0x383e6c]:_0x383e6c;
for(var _0x3537dc=[],_0x57466b=0x0;
_0x57466b<this['entities']['length'];
_0x57466b++){
var _0x417d44=this['entities'][_0x57466b];
_0x417d44 instanceof _0x383e6c&&!_0x417d44['_killed']&&_0x3537dc['push'](_0x417d44);

}return _0x3537dc;

},'spawnEntity':function(_0x36d6a0,_0x20c797,_0x394f2b,_0x2a316a){
var _0x3a39af='string'===typeof _0x36d6a0?ig['global'][_0x36d6a0]:_0x36d6a0;
if(!_0x3a39af)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x36d6a0;
return _0x36d6a0=new _0x3a39af(_0x20c797,_0x394f2b,_0x2a316a||{

}),this['entities']['push'](_0x36d6a0),_0x36d6a0['name']&&(this['namedEntities'][_0x36d6a0['name']]=_0x36d6a0),_0x36d6a0;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x41bac2){
_0x41bac2['name']&&delete this['namedEntities'][_0x41bac2['name']],_0x41bac2['_killed']=!0x0,_0x41bac2['type']=ig['Entity']['TYPE']['NONE'],_0x41bac2['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x41bac2['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x41bac2);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x3e37ff=0x0;
_0x3e37ff<this['_deferredKill']['length'];
_0x3e37ff++)this['_deferredKill'][_0x3e37ff]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x3e37ff]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x16413a in this['backgroundAnims']){
var _0x3e37ff=this['backgroundAnims'][_0x16413a],_0x2b5ffc;
for(_0x2b5ffc in _0x3e37ff)_0x3e37ff[_0x2b5ffc]['update']();

}
},'updateEntities':function(){
for(var _0x13cace=0x0;
_0x13cace<this['entities']['length'];
_0x13cace++){
var _0x2e8b51=this['entities'][_0x13cace];
_0x2e8b51['_killed']||_0x2e8b51['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0xd2a1f8;
for(_0xd2a1f8=0x0;
_0xd2a1f8<this['backgroundMaps']['length'];
_0xd2a1f8++){
var _0xee69dd=this['backgroundMaps'][_0xd2a1f8];
if(_0xee69dd['foreground'])break;
_0xee69dd['setScreenPos'](this['screen']['x'],this['screen']['y']),_0xee69dd['draw']();

}this['drawEntities']();
for(_0xd2a1f8;
_0xd2a1f8<this['backgroundMaps']['length'];
_0xd2a1f8++)_0xee69dd=this['backgroundMaps'][_0xd2a1f8],_0xee69dd['setScreenPos'](this['screen']['x'],this['screen']['y']),_0xee69dd['draw']();

},'drawEntities':function(){
for(var _0x171145=0x0;
_0x171145<this['entities']['length'];
_0x171145++)this['entities'][_0x171145]['draw']();

},'checkEntities':function(){
for(var _0x3ac4e5={

},_0xd01bfb=0x0;
_0xd01bfb<this['entities']['length'];
_0xd01bfb++){
var _0x200f82=this['entities'][_0xd01bfb];
if(!(_0x200f82['type']==ig['Entity']['TYPE']['NONE']&&_0x200f82['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x200f82['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x43c5d0={

},_0x8ebe9c=Math['floor'](_0x200f82['pos']['y']/this['cellSize']),_0x587b19=Math['floor']((_0x200f82['pos']['x']+_0x200f82['size']['x'])/this['cellSize'])+0x1,_0x4474cf=Math['floor']((_0x200f82['pos']['y']+_0x200f82['size']['y'])/this['cellSize'])+0x1,_0x1a5ef1=Math['floor'](_0x200f82['pos']['x']/this['cellSize']);
_0x1a5ef1<_0x587b19;
_0x1a5ef1++)for(var _0x4b9556=_0x8ebe9c;
_0x4b9556<_0x4474cf;
_0x4b9556++)if(_0x3ac4e5[_0x1a5ef1]){
if(_0x3ac4e5[_0x1a5ef1][_0x4b9556]){
for(var _0x5f4836=_0x3ac4e5[_0x1a5ef1][_0x4b9556],_0x474b99=0x0;
_0x474b99<_0x5f4836['length'];
_0x474b99++)_0x200f82['touches'](_0x5f4836[_0x474b99])&&!_0x43c5d0[_0x5f4836[_0x474b99]['id']]&&(_0x43c5d0[_0x5f4836[_0x474b99]['id']]=!0x0,ig['Entity']['checkPair'](_0x200f82,_0x5f4836[_0x474b99]));
_0x5f4836['push'](_0x200f82);

}else _0x3ac4e5[_0x1a5ef1][_0x4b9556]=[_0x200f82];

}else _0x3ac4e5[_0x1a5ef1]={

},_0x3ac4e5[_0x1a5ef1][_0x4b9556]=[_0x200f82];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x5dd97b,_0x3fd08e){
return _0x5dd97b['zIndex']-_0x3fd08e['zIndex'];

},'POS_X':function(_0x40a2b7,_0x3344de){
return _0x40a2b7['pos']['x']+_0x40a2b7['size']['x']-(_0x3344de['pos']['x']+_0x3344de['size']['x']);

},'POS_Y':function(_0x2a102a,_0x536ff4){
return _0x2a102a['pos']['y']+_0x2a102a['size']['y']-(_0x536ff4['pos']['y']+_0x536ff4['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.system','impact.impact')['defines'](function(){
ig['System']['inject']({
'fps':0x3c
}),ig['system']&&(ig['system']['fps']=0x3c),ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x54021f=0x1,_0x39c544={

};
window['ig']['setAnimation']=function(_0x29d59c,_0x53d8ba){
var _0xa06e75=_0x54021f++;
_0x39c544[_0xa06e75]=!0x0;
var _0x4d780a=0x3e8/0x3c,_0x7b565f=0x3c,_0x30da16=0x0,_0x56f668=0x0,_0x2c3815=0x0,_0x52d46f=0x0,_0x49cbde=function(){
_0x39c544[_0xa06e75]&&(timestamp=Date['now'](),_0x56f668=_0x30da16,_0x30da16=timestamp,_0x52d46f=_0x30da16-_0x56f668,_0x7b565f=0.8*_0x7b565f+0.2*(0x3e8/_0x52d46f),0x3c<_0x7b565f&&0x3f<=_0x7b565f?(_0x2c3815=Math['min'](Math['max'](0x2*_0x4d780a+_0x56f668-timestamp,0x0),_0x4d780a),setTimeout(function(){
window['requestAnimationFrame'](_0x49cbde,_0x53d8ba);

},_0x2c3815),_0x29d59c(timestamp)):(window['requestAnimationFrame'](_0x49cbde,_0x53d8ba),_0x29d59c()));

};
return window['requestAnimationFrame'](_0x49cbde,_0x53d8ba),_0xa06e75;

},window['ig']['clearAnimation']=function(_0x1dbee9){
delete _0x39c544[_0x1dbee9];

};

}else window['ig']['setAnimation']=function(_0x2bede8){
return window['setInterval'](_0x2bede8,0x3e8/0x3c);

},window['ig']['clearAnimation']=function(_0x15fed7){
window['clearInterval'](_0x15fed7);

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x1ca182=Date['now'](),_0x343d27=(_0x1ca182-ig['Timer']['_last'])/0x3e8;
0x0>_0x343d27&&(_0x343d27=0x0),ig['Timer']['time']+=Math['min'](_0x343d27,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x1ca182;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['requires']('impact.impact')['defines'](function(){
ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x2c3539,_0x2eaf28){
_0x2eaf28['imageSmoothingEnabled']=_0x2eaf28['msImageSmoothingEnabled']=_0x2eaf28['mozImageSmoothingEnabled']=_0x2eaf28['oImageSmoothingEnabled']=!0x1,_0x2c3539['style']['imageRendering']='-moz-crisp-edges',_0x2c3539['style']['imageRendering']='-o-crisp-edges',_0x2c3539['style']['imageRendering']='-webkit-optimize-contrast',_0x2c3539['style']['imageRendering']='crisp-edges',_0x2c3539['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x459376,_0x4cc75b){
_0x4cc75b['imageSmoothingEnabled']=_0x4cc75b['msImageSmoothingEnabled']=_0x4cc75b['oImageSmoothingEnabled']=!0x0,_0x459376['style']['imageRendering']='',_0x459376['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x5aa89b=!0x1;
try{
_0x5aa89b=window['self']!==window['top'],!0x1===_0x5aa89b&&(_0x5aa89b=0x0<window['frames']['length']);

}catch(_0x2d7f6e){
_0x5aa89b=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x1ad7c7){
var _0xba3376=_0x1ad7c7['target']['tagName'];
if(!('INPUT'==_0xba3376||'TEXTAREA'==_0xba3376)){
if(_0xba3376='keydown'==_0x1ad7c7['type']?_0x1ad7c7['keyCode']:0x2==_0x1ad7c7['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x5aa89b&&0x0>_0xba3376&&window['focus'](),('touchstart'==_0x1ad7c7['type']||'mousedown'==_0x1ad7c7['type'])&&this['mousemove'](_0x1ad7c7),_0xba3376=this['bindings'][_0xba3376])this['actions'][_0xba3376]=!0x0,this['locks'][_0xba3376]||(this['presses'][_0xba3376]=!0x0,this['locks'][_0xba3376]=!0x0),_0x1ad7c7['stopPropagation'](),_0x1ad7c7['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'initMouse':function(){
this['parent'](),ig['system']['canvas']['addEventListener']('mouseleave',this['mouseleave']['bind'](this),!0x1);

},'mousemove':function(_0x3b7630){
this['parent'](_0x3b7630);
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1f98a6){

}
},'mouseleave':function(){
this['clearState']('click');

},'keyup':function(_0x2be442){
this['parent'](_0x2be442);
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5b15df){

}
},'clearState':function(_0x490664){
this['actions'][_0x490664]=!0x1;

},'clearAllState':function(){
for(var _0xaaac3b in this['actions'])this['clearState'](_0xaaac3b);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x4114ce,_0x3a7ba9){
this['x']=_0x4114ce||0x0,this['y']=_0x3a7ba9||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x10a736){
return typeof _0x10a736===this['valType']&&(this['y']=_0x10a736),this['y'];

},'col':function(_0x558f20){
return typeof _0x558f20===this['valType']&&(this['x']=_0x558f20),this['x'];

},'add':function(_0x19199b){
return _0x19199b instanceof Vector2?(this['x']+=_0x19199b['x'],this['y']+=_0x19199b['y']):(this['x']+=_0x19199b,this['y']+=_0x19199b),this;

},'sub':function(_0x41235f){
return _0x41235f instanceof Vector2?(this['x']-=_0x41235f['x'],this['y']-=_0x41235f['y']):(this['x']-=_0x41235f,this['y']-=_0x41235f),this;

},'mul':function(_0x13d6b3){
return _0x13d6b3 instanceof Vector2?(this['x']*=_0x13d6b3['x'],this['y']*=_0x13d6b3['y']):(this['x']*=_0x13d6b3,this['y']*=_0x13d6b3),this;

},'div':function(_0x532933){
return _0x532933 instanceof Vector2?(0x0!=_0x532933['x']&&(this['x']/=_0x532933['x']),0x0!=_0x532933['y']&&(this['y']/=_0x532933['y'])):0x0!=_0x532933&&(this['x']/=_0x532933,this['y']/=_0x532933),this;

},'equals':function(_0x2a971e){
return this['x']==_0x2a971e['x']&&this['y']==_0x2a971e['y'];

},'dot':function(_0x5629f3){
return this['x']*_0x5629f3['x']+this['y']*_0x5629f3['y'];

},'cross':function(_0x5c25b9){
return this['x']*_0x5c25b9['y']-this['y']*_0x5c25b9['x'];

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

},'angleTo':function(_0x220345){
return Math['acos'](this['dot'](_0x220345)/(this['length']()*_0x220345['length']()));

},'toArray':function(_0x45aeef){
return[this['x'],this['y']]['slice'](0x0,_0x45aeef||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x48d191,_0x58a0ee){
return this['x']=_0x48d191,this['y']=_0x58a0ee,this;

},'unit':function(){
var _0x5799cb=this['length']();
if(0x0<_0x5799cb)return new Vector2(this['x']/_0x5799cb,this['y']/_0x5799cb);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x32fcfa=this['x'];
return this['x']=-this['y'],this['y']=_0x32fcfa,this;

},'turnLeft':function(){
var _0x335811=this['x'];
return this['x']=this['y'],this['y']=-_0x335811,this;

},'rotate':function(_0x3d09ee){
var _0x387741=this['clone']();
return this['x']=_0x387741['x']*Math['cos'](_0x3d09ee)-_0x387741['y']*Math['sin'](_0x3d09ee),this['y']=_0x387741['x']*Math['sin'](_0x3d09ee)+_0x387741['y']*Math['cos'](_0x3d09ee),this;

}
},Vector2['negative']=function(_0x67a02e){
return new Vector2(-_0x67a02e['x'],-_0x67a02e['y']);

},Vector2['add']=function(_0xef9bee,_0x204360){
return _0x204360 instanceof Vector2?new Vector2(_0xef9bee['x']+_0x204360['x'],_0xef9bee['y']+_0x204360['y']):new Vector2(_0xef9bee['x']+v,_0xef9bee['y']+v);

},Vector2['subtract']=function(_0x20a699,_0x305de4){
return _0x305de4 instanceof Vector2?new Vector2(_0x20a699['x']-_0x305de4['x'],_0x20a699['y']-_0x305de4['y']):new Vector2(_0x20a699['x']-v,_0x20a699['y']-v);

},Vector2['multiply']=function(_0x4aea95,_0x41227){
return _0x41227 instanceof Vector2?new Vector2(_0x4aea95['x']*_0x41227['x'],_0x4aea95['y']*_0x41227['y']):new Vector2(_0x4aea95['x']*v,_0x4aea95['y']*v);

},Vector2['divide']=function(_0x34897a,_0xfa9f54){
return _0xfa9f54 instanceof Vector2?new Vector2(_0x34897a['x']/_0xfa9f54['x'],_0x34897a['y']/_0xfa9f54['y']):new Vector2(_0x34897a['x']/v,_0x34897a['y']/v);

},Vector2['equals']=function(_0x1c6216,_0x30c70d){
return _0x1c6216['x']==_0x30c70d['x']&&_0x1c6216['y']==_0x30c70d['y'];

},Vector2['dot']=function(_0x5ebd4f,_0x33d957){
return _0x5ebd4f['x']*_0x33d957['x']+_0x5ebd4f['y']*_0x33d957['y'];

},Vector2['cross']=function(_0x940464,_0xdedd91){
return _0x940464['x']*_0xdedd91['y']-_0x940464['y']*_0xdedd91['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x36d457,_0x4fd745,_0x3725e3,_0x82c9b){
this['r']=_0x36d457||0x0,this['g']=_0x4fd745||0x0,this['b']=_0x3725e3||0x0,this['a']=_0x82c9b||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x2def52=this['r']['toString'](0x10),_0x24eba8=this['g']['toString'](0x10),_0x18a1ba=this['b']['toString'](0x10);
0x2>_0x2def52['length'];
)_0x2def52='0'+_0x2def52;
for(;
0x2>_0x24eba8['length'];
)_0x24eba8='0'+_0x24eba8;
for(;
0x2>_0x18a1ba['length'];
)_0x18a1ba='0'+_0x18a1ba;
return'#'+_0x2def52+_0x24eba8+_0x18a1ba;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'montserrat','source':'media/fonts/montserrat'
},{
'name':'appletea','source':'media/fonts/aappletea'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x450d00=document['createElement']('style');
_0x450d00['type']='text/css';
for(var _0x23a8ca='',_0x580cba=0x0;
_0x580cba<this['fonts']['length'];
_0x580cba++)var _0x2b4874=this['fonts'][_0x580cba],_0x23a8ca=_0x23a8ca+('@font-face\x20{
font-family:\x20\x27'+_0x2b4874['name']+'\x27;
src:\x20url(\x27'+_0x2b4874['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x2b4874['source']+'.ttf\x27)\x20format(\x27truetype\x27);

}');
_0x450d00['appendChild'](document['createTextNode'](_0x23a8ca)),document['head']['appendChild'](_0x450d00);

}
},'isValid':function(){
for(var _0x32dabf=0x0;
_0x32dabf<this['fonts']['length'];
_0x32dabf++)if(!this['_isValidName'](this['fonts'][_0x32dabf]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x11a015){
return-0x1==_0x11a015['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x409287,_0x161df8){
this['onload']=_0x409287,this['onerror']=_0x161df8;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0xb21983=[],_0x49b7c9=0x0;
_0x49b7c9<this['fontInfo']['fonts']['length'];
_0x49b7c9++){
var _0x42dd52=new FontFaceObserver(this['fontInfo']['fonts'][_0x49b7c9]['name']);
_0xb21983['push'](_0x42dd52['load']());

}Promise['all'](_0xb21983)['then'](this['onload'])['catch'](this['onerror']);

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
'version':'1.1.2','JQUERYAVAILABLE':!0x1,'init':function(){
this['JQUERYAVAILABLE']=this['_jqueryAvailable']();

},'_jqueryAvailable':function(){
return'undefined'!==typeof jQuery;

},'addEvent':function(_0x2ef102,_0x2e104e,_0x3a9a27,_0x7db057){
if(this['JQUERYAVAILABLE'])_0x2ef102['on'](_0x2e104e,_0x3a9a27);
else _0x2ef102['addEventListener'](_0x2e104e,_0x3a9a27,_0x7db057);

},'create':function(_0x1c42c8){
return this['JQUERYAVAILABLE']?$('<'+_0x1c42c8+'>'):ig['$new'](_0x1c42c8);

},'getElementByClass':function(_0x21cf84){
return this['JQUERYAVAILABLE']?$('.'+_0x21cf84):document['getElementsByClassName'](_0x21cf84);

},'getElementById':function(_0x19d5b0){
return this['JQUERYAVAILABLE']?0x0<$(_0x19d5b0)['length']?$(_0x19d5b0):null:ig['$'](_0x19d5b0);

},'appendChild':function(_0xc4a175,_0x45ad33){
this['JQUERYAVAILABLE']?_0xc4a175['append'](_0x45ad33):_0xc4a175['appendChild'](_0x45ad33);

},'appendToBody':function(_0x39a032){
this['JQUERYAVAILABLE']?$('body')['append'](_0x39a032):document['body']['appendChild'](_0x39a032);

},'appendToHead':function(_0x43f8e3){
this['JQUERYAVAILABLE']?$('head')['append'](_0x43f8e3):document['head']['appendChild'](_0x43f8e3);

},'removeChild':function(_0x2e9301,_0xa74f16){
this['JQUERYAVAILABLE']?_0x2e9301['remove'](_0xa74f16):_0x2e9301['removeChild'](_0xa74f16);

},'removeFromBody':function(_0x23a5d8){
this['JQUERYAVAILABLE']?$(_0x23a5d8)['remove']():document['body']['removeChild'](_0x23a5d8);

},'removeFromHead':function(_0x54255b){
this['JQUERYAVAILABLE']?$(_0x54255b)['remove']():document['head']['removeChild'](_0x54255b);

},'text':function(_0x4144b2,_0x5df4cf){
this['JQUERYAVAILABLE']?_0x4144b2['text'](_0x5df4cf):_0x4144b2['innerText']=_0x5df4cf;

},'val':function(_0x38a0,_0x4cb242){
this['JQUERYAVAILABLE']?_0x38a0['val'](_0x4cb242):_0x38a0['value']=_0x4cb242;

},'getVal':function(_0x159b90){
return this['JQUERYAVAILABLE']?_0x159b90['val']():_0x159b90['value'];

},'getAttr':function(_0x2ff22c,_0x532a19){
return this['JQUERYAVAILABLE']?_0x2ff22c['attr'](_0x532a19):_0x2ff22c['getAttribute'](_0x532a19);

},'getText':function(_0x457108){
return this['JQUERYAVAILABLE']?_0x457108['text']():_0x457108['innerText'];

},'html':function(_0x187c37,_0x73d2b6){
this['JQUERYAVAILABLE']?_0x187c37['html'](_0x73d2b6):_0x187c37['innerHTML']=_0x73d2b6;

},'resize':function(_0x1bf13b,_0xe3cea0,_0x4ef1d0){
if(this['JQUERYAVAILABLE'])_0x1bf13b['width'](_0xe3cea0['toFixed'](0x2)),_0x1bf13b['height'](_0x4ef1d0['toFixed'](0x2));
else{
var _0x401861=_0x1bf13b['style']['visibility'];
_0xe3cea0='width:'+_0xe3cea0['toFixed'](0x2)+'px;
\x20height:'+_0x4ef1d0['toFixed'](0x2)+'px;
',this['attr'](_0x1bf13b,'style',_0xe3cea0),_0x1bf13b['style']['visibility']=_0x401861;

}
},'resizeOffsetLeft':function(_0x31a495,_0x36bdc2,_0x40a55c,_0x5432cd){
if(this['JQUERYAVAILABLE'])_0x31a495['width'](_0x36bdc2['toFixed'](0x2)),_0x31a495['height'](_0x40a55c['toFixed'](0x2)),_0x31a495['css']('left',_0x5432cd);
else{
var _0x363d41=_0x31a495['style']['visibility'];
_0x36bdc2='width:'+_0x36bdc2['toFixed'](0x2)+'px;
\x20height:'+_0x40a55c['toFixed'](0x2)+'px;
\x20left:\x20'+_0x5432cd['toFixed'](0x2)+'px;
',this['attr'](_0x31a495,'style',_0x36bdc2),_0x31a495['style']['visibility']=_0x363d41;

}
},'resizeOffset':function(_0x1bf655,_0x475020,_0x5d2012,_0x51ad27,_0xb24f66){
if(this['JQUERYAVAILABLE'])_0x1bf655['width'](_0x475020['toFixed'](0x2)),_0x1bf655['height'](_0x5d2012['toFixed'](0x2)),_0x1bf655['css']('left',_0x51ad27),_0x1bf655['css']('top',_0xb24f66);
else{
var _0x453de4=_0x1bf655['style']['visibility'];
_0x475020='width:'+_0x475020['toFixed'](0x2)+'px;
\x20height:'+_0x5d2012['toFixed'](0x2)+'px;
\x20left:\x20'+_0x51ad27['toFixed'](0x2)+'px;
\x20top:\x20'+_0xb24f66['toFixed'](0x2)+'px;
',this['attr'](_0x1bf655,'style',_0x475020),_0x1bf655['style']['visibility']=_0x453de4;

}
},'css':function(_0x4cafaa,_0xaeab0){
if(this['JQUERYAVAILABLE'])_0x4cafaa['css'](_0xaeab0);
else{
var _0x44d6c7='',_0x37abfc;
for(_0x37abfc in _0xaeab0)_0x44d6c7+=_0x37abfc+':'+_0xaeab0[_0x37abfc]+';
';
this['attr'](_0x4cafaa,'style',_0x44d6c7);

}
},'getOffsets':function(_0x3c9724){
return this['JQUERYAVAILABLE']?(_0x3c9724=_0x3c9724['offset'](),{
'left':_0x3c9724['left'],'top':_0x3c9724['top']
}):{
'left':_0x3c9724['offsetLeft'],'top':_0x3c9724['offsetTop']
};

},'attr':function(_0x25ea76,_0xbf6fbf,_0x1d1809){
if('undefined'===typeof _0x1d1809)return this['JQUERYAVAILABLE']?_0x25ea76['attr'](_0xbf6fbf):_0x25ea76['getAttribute'](_0xbf6fbf);
this['JQUERYAVAILABLE']?_0x25ea76['attr'](_0xbf6fbf,_0x1d1809):_0x25ea76['setAttribute'](_0xbf6fbf,_0x1d1809);

},'show':function(_0x354fd1){
_0x354fd1&&'undefined'!==typeof _0x354fd1&&(this['JQUERYAVAILABLE']?(_0x354fd1['show'](),_0x354fd1['css']('visibility','visible')):_0x354fd1&&(_0x354fd1['style']?_0x354fd1['style']['visibility']='visible':_0x354fd1[0x0]&&(_0x354fd1[0x0]['style']['visibility']='visible')));

},'hide':function(_0x246552){
_0x246552&&'undefined'!==typeof _0x246552&&(this['JQUERYAVAILABLE']?(_0x246552['hide'](),_0x246552['css']('visibility','hidden')):_0x246552&&(_0x246552['style']?_0x246552['style']['visibility']='hidden':_0x246552[0x0]&&(_0x246552[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x354b48){
for(var _0xf9365b=window['location']['search']['substring'](0x1)['split']('&'),_0x58d34f=0x0;
_0x58d34f<_0xf9365b['length'];
_0x58d34f++){
var _0x118154=_0xf9365b[_0x58d34f]['match'](/([^=]+?)=(.+)/);
if(_0x118154&&decodeURIComponent(_0x118154[0x1])==_0x354b48)return decodeURIComponent(_0x118154[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x18a9ee=this['getQueryVariable']('device');
if(_0x18a9ee)switch(_0x18a9ee){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x33d89c=this['getQueryVariable']('force-rotate');
if(_0x33d89c)switch(_0x33d89c){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
},'setZIndex':function(_0x46aebe,_0x40e07b){
this['JQUERYAVAILABLE']?_0x46aebe['css']('zIndex',_0x40e07b):_0x46aebe&&(_0x46aebe['style']?_0x46aebe['style']['zIndex']=_0x40e07b:_0x46aebe[0x0]&&(_0x46aebe[0x0]['style']['zIndex']=_0x40e07b));

}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x438,0x780)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x438,0x780)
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
},'init':function(_0x557421){
this['domHandler']=_0x557421;
if('undefined'===typeof _0x557421)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x4e7fa1=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x4e7fa1['x'],this['mobile']['actualSize']['y']/_0x4e7fa1['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x285dfe=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x285dfe=_0x285dfe['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x4e7fa1['x']*_0x285dfe,this['mobile']['actualSize']['y']=_0x4e7fa1['y']*_0x285dfe,this['scaleRatioMultiplier']['x']=_0x285dfe,this['scaleRatioMultiplier']['y']=_0x285dfe;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x4e7fa1=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x4e7fa1['x'],this['desktop']['actualSize']['y']/_0x4e7fa1['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x285dfe=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x285dfe=_0x285dfe['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x4e7fa1['x']*_0x285dfe,this['desktop']['actualSize']['y']=_0x4e7fa1['y']*_0x285dfe,this['scaleRatioMultiplier']['x']=_0x285dfe,this['scaleRatioMultiplier']['y']=_0x285dfe);

},'resizeLayers':function(){
for(var _0x597dfc=0x0;
_0x597dfc<this['coreDivsToResize']['length'];
_0x597dfc++){
var _0x489732=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x597dfc]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x31102b=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x19da96=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x31102b&&(_0x31102b=0x0),0x0>_0x19da96&&(_0x19da96=0x0),ig['domHandler']['resizeOffset'](_0x489732,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x31102b,_0x19da96);
var _0x236fc9=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x489732,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x236fc9=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x31102b=Math['min'](_0x236fc9['x'],_0x236fc9['y']),_0x236fc9=this['mobile']['actualResolution']['y']*_0x31102b,_0xc0cca3=this['mobile']['actualResolution']['x']*_0x31102b,_0x31102b=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x236fc9/0x2),_0x19da96=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0xc0cca3/0x2);
0x0>_0x31102b&&(_0x31102b=0x0),0x0>_0x19da96&&(_0x19da96=0x0),ig['domHandler']['resizeOffset'](_0x489732,Math['floor'](_0x236fc9),Math['floor'](_0xc0cca3),_0x31102b,_0x19da96);

}
}
}else ig['domHandler']['resize'](_0x489732,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x489732,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x31102b=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x19da96=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x31102b&&(_0x31102b=0x0),0x0>_0x19da96&&(_0x19da96=0x0),ig['domHandler']['resizeOffset'](_0x489732,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x31102b,_0x19da96));

}for(var _0x573bc0 in this['adsToResize'])_0x597dfc=ig['domHandler']['getElementById']('#'+_0x573bc0),_0x489732=ig['domHandler']['getElementById']('#'+_0x573bc0+'-Box'),_0x236fc9=(window['innerWidth']-this['adsToResize'][_0x573bc0]['box-width'])/0x2+'px',_0x31102b=(window['innerHeight']-this['adsToResize'][_0x573bc0]['box-height'])/0x2+'px',_0x597dfc&&ig['domHandler']['css'](_0x597dfc,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x489732&&ig['domHandler']['css'](_0x489732,{
'left':_0x236fc9,'top':_0x31102b
});
_0x597dfc=ig['domHandler']['getElementById']('#canvas'),_0x489732=ig['domHandler']['getOffsets'](_0x597dfc),_0x597dfc=_0x489732['left'],_0x489732=_0x489732['top'],_0x236fc9=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x573bc0 in this['dynamicClickableEntityDivs']){
_0x31102b=ig['domHandler']['getElementById']('#'+_0x573bc0);
if(ig['ua']['mobile']){
var _0xc0cca3=this['dynamicClickableEntityDivs'][_0x573bc0]['entity_pos_x'],_0x3dc281=this['dynamicClickableEntityDivs'][_0x573bc0]['entity_pos_y'],_0x2bf40d=this['dynamicClickableEntityDivs'][_0x573bc0]['width'],_0x19da96=this['dynamicClickableEntityDivs'][_0x573bc0]['height'];
this['disableStretchToFitOnMobileFlag']?(_0xc0cca3=Math['floor'](_0x597dfc+_0xc0cca3*this['scaleRatioMultiplier']['x'])+'px',_0x3dc281=Math['floor'](_0x489732+_0x3dc281*this['scaleRatioMultiplier']['y'])+'px',_0x2bf40d=Math['floor'](_0x2bf40d*this['scaleRatioMultiplier']['x'])+'px',_0x19da96=Math['floor'](_0x19da96*this['scaleRatioMultiplier']['y'])+'px'):(_0xc0cca3=Math['floor'](_0xc0cca3*this['sizeRatio']['x'])+'px',_0x3dc281=Math['floor'](_0x3dc281*this['sizeRatio']['y'])+'px',_0x2bf40d=Math['floor'](_0x2bf40d*this['sizeRatio']['x'])+'px',_0x19da96=Math['floor'](_0x19da96*this['sizeRatio']['y'])+'px');

}else _0xc0cca3=this['dynamicClickableEntityDivs'][_0x573bc0]['entity_pos_x'],_0x3dc281=this['dynamicClickableEntityDivs'][_0x573bc0]['entity_pos_y'],_0x2bf40d=this['dynamicClickableEntityDivs'][_0x573bc0]['width'],_0x19da96=this['dynamicClickableEntityDivs'][_0x573bc0]['height'],this['enableStretchToFitOnDesktopFlag']?(_0xc0cca3=Math['floor'](_0xc0cca3*this['sizeRatio']['x'])+'px',_0x3dc281=Math['floor'](_0x3dc281*this['sizeRatio']['y'])+'px',_0x2bf40d=Math['floor'](_0x2bf40d*this['sizeRatio']['x'])+'px',_0x19da96=Math['floor'](_0x19da96*this['sizeRatio']['y'])+'px'):(_0xc0cca3=Math['floor'](_0x597dfc+_0xc0cca3*this['scaleRatioMultiplier']['x'])+'px',_0x3dc281=Math['floor'](_0x489732+_0x3dc281*this['scaleRatioMultiplier']['y'])+'px',_0x2bf40d=Math['floor'](_0x2bf40d*this['scaleRatioMultiplier']['x'])+'px',_0x19da96=Math['floor'](_0x19da96*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x31102b,{
'float':'left','position':'absolute','left':_0xc0cca3,'top':_0x3dc281,'width':_0x2bf40d,'height':_0x19da96,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x573bc0]['font-size']&&ig['domHandler']['css'](_0x31102b,{
'font-size':this['dynamicClickableEntityDivs'][_0x573bc0]['font-size']*_0x236fc9+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x34b69f=!0x1,_0x34b69f=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x5be93d=this['domHandler']['getElementById']('#orientate'),_0x2e7caa=this['domHandler']['getElementById']('#game');
_0x34b69f?(this['domHandler']['show'](_0x5be93d),this['domHandler']['hide'](_0x2e7caa)):(this['domHandler']['show'](_0x2e7caa),this['domHandler']['hide'](_0x5be93d));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x54300f in this['adsToResize']){
var _0x6d8093=ig['domHandler']['getElementById']('#'+_0x54300f),_0xb05adf=ig['domHandler']['getElementById']('#'+_0x54300f+'-Box'),_0x5e47e4=(window['innerWidth']-this['adsToResize'][_0x54300f]['box-width'])/0x2+'px',_0x11e657=(window['innerHeight']-this['adsToResize'][_0x54300f]['box-height'])/0x2+'px';
_0x6d8093&&ig['domHandler']['css'](_0x6d8093,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0xb05adf&&ig['domHandler']['css'](_0xb05adf,{
'left':_0x5e47e4,'top':_0x11e657
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x651f64){
return _0x651f64['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x261105){
return _0x261105['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x5c83c2){
return _0x5c83c2['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['addEventListener']('touchmove',function(_0x4acc7c){
window['scrollTo'](0x0,0x1),_0x4acc7c['preventDefault']();

},{
'passive':!0x1
}),this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x147a91=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x5d2d79='ontouchstart'in document['documentElement'];
if(_0x147a91&&_0x5d2d79){
var _0x34bcef=_0x147a91=!0x1,_0x508ee7=0x0,_0x2a6c8c=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x147a91=!0x0);

}catch(_0x5725f1){

}try{
if(_0x147a91)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x4b2c79){

}_0x147a91=document['head']||document['body'],_0x5d2d79=document['createElement']('style'),_0x5d2d79['type']='text/css',_0x5d2d79['styleSheet']?_0x5d2d79['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x5d2d79['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x147a91['appendChild'](_0x5d2d79);
try{
addEventListener('test',null,{
get 'passive'(){
_0x34bcef=!0x0;

}
});

}catch(_0x21f260){

}document['addEventListener']('touchstart',function(_0x592a6b){
0x1===_0x592a6b['touches']['length']&&(_0x508ee7=_0x592a6b['touches'][0x0]['clientY'],_0x2a6c8c=0x0===window['pageYOffset']);

},!!_0x34bcef&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x57a820){
var _0xf907cc;
if(_0xf907cc=_0x2a6c8c){
_0x2a6c8c=!0x1,_0xf907cc=_0x57a820['touches'][0x0]['clientY'];
var _0x20a44e=_0xf907cc-_0x508ee7;
_0xf907cc=(_0x508ee7=_0xf907cc,0x0<_0x20a44e);

}if(_0xf907cc)return _0x57a820['preventDefault']();

},!!_0x34bcef&&{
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
},'run':function(_0x47e429,_0x444a60){
if(this['apiAvailable'][_0x47e429])this['apiAvailable'][_0x47e429](_0x444a60);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x2093e0){
this['debug']&&console['log']('play\x20sound\x20',_0x2093e0);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x3620a1){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x3620a1?this['stayMuteFlag']=!0x0:_0x3620a1&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x317428){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x317428?this['stayMuteFlag']=!0x1:_0x317428&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x50df18,_0x5eec48){
this['parent'](_0x50df18,_0x5eec48);
for(var _0x1e048c in _0x50df18)this['soundList'][_0x1e048c]=_0x1e048c,ig['music']['add'](_0x50df18[_0x1e048c]['path']+'.*',_0x1e048c);
_0x5eec48&&_0x5eec48['loop']&&(ig['music']['loop']=_0x5eec48['loop']);

},'play':function(_0x2c6f51){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x2c6f51?ig['music']['play'](_0x2c6f51):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x382e7b){
console['log']('impactmusic:',_0x382e7b),ig['music']['volume']=0x0>_0x382e7b?0x0:isNaN(_0x382e7b)?0x1:0x1<_0x382e7b?0x1:_0x382e7b;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x4bea8a){
this['parent'](_0x4bea8a),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x2fe643){
this['parent'](_0x2fe643),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x460a16,_0x383aa5){
this['parent'](_0x460a16,_0x383aa5);
for(var _0x5d7d2a in _0x460a16){
var _0xb9e47a=new ig['Sound'](_0x460a16[_0x5d7d2a]['path']+'.*');
this['soundList'][_0x5d7d2a]=_0xb9e47a;

}
},'play':function(_0x4aaa7f){
this['stayMuteFlag']||('object'===typeof _0x4aaa7f?(console['log'](_0x4aaa7f+'\x20exists'),_0x4aaa7f['play']()):'string'===typeof _0x4aaa7f&&this['soundList'][_0x4aaa7f]['play']());

},'stop':function(_0x612ea1){
this['parent'](_0x612ea1),_0x612ea1['stop']();

},'volume':function(_0x3f86c7){
ig['soundManager']['volume']=0x0>_0x3f86c7?0x0:isNaN(_0x3f86c7)?0x1:0x1<_0x3f86c7?0x1:_0x3f86c7;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x2d4c1f){
this['parent'](_0x2d4c1f),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x5019a9){
this['parent'](_0x5019a9),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x7879b3,_0x4d02a0){
this['parent'](_0x7879b3,_0x4d02a0);
for(var _0xe95867 in _0x7879b3){
var _0x592156=_0x7879b3[_0xe95867]['path'],_0x592156=new Howl({
'src':[_0x592156+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x592156+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0xe95867]=_0x592156;

}
},'play':function(_0x114e8b){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x114e8b?_0x114e8b['play']():'string'===typeof _0x114e8b&&this['soundList'][_0x114e8b]['play']());

},'stop':function(_0x5e9af1){
this['parent'](_0x5e9af1),'object'===typeof _0x5e9af1?_0x5e9af1['stop']():'string'===typeof _0x5e9af1&&this['soundList'][_0x5e9af1]['stop']();

},'volume':function(_0x5d855c){
for(var _0x561eb0 in this['soundList']){
if(0x0>_0x5d855c){
this['soundList'][_0x561eb0]['volume'](0x0);
break;

}isNaN(_0x5d855c)?this['soundList'][_0x561eb0]['volume'](0x1):0x1<_0x5d855c?this['soundList'][_0x561eb0]['volume'](0x1):this['soundList'][_0x561eb0]['volume'](_0x5d855c);

}
},'getVolume':function(){
for(var _0x533c06 in this['soundList'])return this['soundList'][_0x533c06]['volume']();

},'mute':function(_0x40e033){
this['parent'](_0x40e033),Howler['mute'](!0x0);

},'unmute':function(_0x59bd5c){
this['parent'](_0x59bd5c),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x5abaf,_0x5ea645){
this['parent'](_0x5abaf,_0x5ea645);
for(var _0x183621 in _0x5abaf){
var _0x260671=_0x5abaf[_0x183621]['path'],_0x260671=new Howl({
'src':[_0x260671+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x260671+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x183621]=_0x260671;

}
},'play':function(_0x10bcb5){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x10bcb5)this['bgmPlaying']=!0x0,_0x10bcb5['play']();
else{
if('string'===typeof _0x10bcb5)this['bgmPlaying']=!0x0,this['soundList'][_0x10bcb5]['play']();
else for(var _0x434048 in this['soundList']){
this['soundList'][_0x434048]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x560663){
this['parent'](_0x560663);
if(this['bgmPlaying']){
for(var _0xed9690 in this['soundList'])this['soundList'][_0xed9690]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x1c09f7){
console['log']('howler',_0x1c09f7);
for(var _0x221645 in this['soundList']){
if(0x0>_0x1c09f7){
this['soundList'][_0x221645]['volume'](0x0);
break;

}isNaN(_0x1c09f7)?this['soundList'][_0x221645]['volume'](0x1):0x1<_0x1c09f7?this['soundList'][_0x221645]['volume'](0x1):this['soundList'][_0x221645]['volume'](_0x1c09f7);

}
},'getVolume':function(){
for(var _0x2f4623 in this['soundList'])return this['soundList'][_0x2f4623]['volume']();

},'mute':function(_0x1cf727){
this['parent'](_0x1cf727),Howler['mute'](!0x0);

},'unmute':function(_0x3ff7fd){
this['parent'](_0x3ff7fd),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x4222ef,_0x550d65){
this['parent'](_0x4222ef,_0x550d65);
for(var _0x3eb538 in _0x4222ef){
this['soundList'][_0x3eb538]=_0x3eb538;
var _0x43064e=_0x4222ef[_0x3eb538]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x43064e+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x43064e+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x4222ef[_0x3eb538]['startMp3'],'end':_0x4222ef[_0x3eb538]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0xa6b4fb){
console['log']('jukebox:',_0xa6b4fb),0x0>=_0xa6b4fb?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0xa6b4fb)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0xa6b4fb?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0xa6b4fb);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x56cd1a){
this['parent'](_0x56cd1a),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x3f6fd9){
this['parent'](_0x3f6fd9),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x20a80e){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x4cd8b7){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x9ae2c3){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x20a80e));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x20a80e,this['initWebAudio'](_0x20a80e));

},'initWebAudio':function(_0x33b272){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x4bb9a6='start',_0xb6f51='stop',_0x5c1cf8=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x5c1cf8['start']&&(_0x4bb9a6='noteOn'),this['webaudio']['compatibility']['start']=_0x4bb9a6,'function'!==typeof _0x5c1cf8['stop']&&(_0xb6f51='noteOff'),this['webaudio']['compatibility']['stop']=_0xb6f51;
for(var _0x22d1b7 in _0x33b272){
this['soundList'][_0x22d1b7]=_0x22d1b7;
var _0xb6f51=_0x33b272[_0x22d1b7]['path'],_0x4bb9a6=_0xb6f51+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x56f42b=_0xb6f51+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x56f42b=_0x4bb9a6):(_0xb6f51=navigator['userAgent']['toLowerCase'](),-0x1!=_0xb6f51['indexOf']('safari')&&-0x1>=_0xb6f51['indexOf']('chrome')&&(_0x56f42b=_0x4bb9a6),_0xb6f51['indexOf']('win64')&&(_0x56f42b=_0x4bb9a6));
var _0x2c1c3c=new XMLHttpRequest();
_0x2c1c3c['open']('GET',_0x56f42b,!0x0),_0x2c1c3c['responseType']='arraybuffer',_0x2c1c3c['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x2c1c3c['response'],function(_0x545823){
this['webaudio']['buffer']=_0x545823,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x56f42b+'\x22.');

});

}['bind'](this),_0x2c1c3c['send']();
if(0x4==_0x2c1c3c['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x5cdee5){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x33b272));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x21ccf2=function(){
var _0x39f2b3=webaudio['context'],_0x162bbf=_0x39f2b3['createBuffer'](0x1,0x1,0x5622),_0x3429e4=_0x39f2b3['createBufferSource']();
_0x3429e4['buffer']=_0x162bbf,_0x3429e4['connect'](_0x39f2b3['destination']),'undefined'===typeof _0x3429e4['start']?_0x3429e4['noteOn'](0x0):_0x3429e4['start'](0x0),setTimeout(function(){
(_0x3429e4['playbackState']===_0x3429e4['PLAYING_STATE']||_0x3429e4['playbackState']===_0x3429e4['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x21ccf2,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x21ccf2,!0x1);

}
},'initHTML5Audio':function(_0x17b111){
if(this['useHTML5Audio']&&this['audio']){
var _0xba27da=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0xba27da['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0xba27da['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0xba27da['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0xba27da['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0xba27da['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0xba27da['canPlayType']('audio/x-m4a;
')||_0xba27da['canPlayType']('audio/m4a;
')||_0xba27da['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0xba27da['canPlayType']('audio/x-mp4;
')||_0xba27da['canPlayType']('audio/mp4;
')||_0xba27da['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0xba27da['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x2ecbad in _0x17b111){
this['soundList'][_0x2ecbad]=_0x2ecbad;
var _0xd673b9=_0x17b111[_0x2ecbad]['path'],_0xba27da=_0xd673b9+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0xd673b9=_0xd673b9+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x3eef01=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x3eef01=_0xba27da:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x3eef01=_0xd673b9);
if(_0x3eef01){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x3eef01=_0xd673b9):(_0x17b111=navigator['userAgent']['toLowerCase'](),-0x1!=_0x17b111['indexOf']('safari')&&-0x1>=_0x17b111['indexOf']('chrome')&&(_0x3eef01=_0xd673b9)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x3eef01,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x3eef01,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x5e93f1=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x5e93f1,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x5e93f1,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x5e535b,_0x530bdd){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x530bdd&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x13d929='start',_0xb4ff71='stop',_0x52d5e4=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x52d5e4['start']&&(_0x13d929='noteOn'),this['webaudio']['compatibility']['start']=_0x13d929,'function'!==typeof _0x52d5e4['stop']&&(_0xb4ff71='noteOff'),this['webaudio']['compatibility']['stop']=_0xb4ff71,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x17e55d){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x5e535b||isNaN(_0x5e535b))_0x5e535b=0x0,this['pausedTime']&&(_0x5e535b=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x5e535b,this['webaudio']['buffer']['duration']-_0x5e535b),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x5e535b));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x5e535b);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x2e46f1=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x5e535b)&&(_0x5e535b=0x0,this['pausedTime']&&(_0x5e535b=this['pausedTime'])),_0x13d929=this['_duration']-_0x5e535b,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x24d682=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x24d682;

}this['play']();

}['bind'](this),0x3e8*_0x13d929+this['playDelay']),0x4===_0x2e46f1['readyState']||!_0x2e46f1['readyState']&&navigator['isCocoonJS'])_0x2e46f1['readyState']=0x4,_0x2e46f1['currentTime']=_0x5e535b,_0x2e46f1['muted']=this['muteFlag']||_0x2e46f1['muted'],_0x2e46f1['volume']=this['_volume'],setTimeout(function(){
_0x2e46f1['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x512821=function(){
typeof('function'==this['play'])&&(this['play'](),_0x2e46f1['removeEventListener']('canplaythrough',_0x512821,!0x1));

}['bind'](this);
_0x2e46f1['addEventListener']('canplaythrough',_0x512821,!0x1);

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
var _0xb2a9d3=this['audio'];
0x4==_0xb2a9d3['readyState']&&(this['pausedTime']=_0xb2a9d3['currentTime'],_0xb2a9d3['currentTime']=0x0,_0xb2a9d3['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x2e05e6){
if(isNaN(_0x2e05e6)||null==_0x2e05e6)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x2e05e6,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0xd75bdf){
this['parent'](_0xd75bdf),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x5f31d7){
this['parent'](_0x5f31d7),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-info')['defines'](function(){
SoundInfo=ig['Class']['extend']({
'FORMATS':{
'OGG':'.ogg','MP3':'.mp3'
},'sfx':{
'logosplash1':{
'path':'media/audio/opening/logosplash1'
},'logosplash2':{
'path':'media/audio/opening/logosplash2'
},'staticSound':{
'path':'media/audio/play/static'
},'jump':{
'path':'media/audio/sfx/jump'
},'land':{
'path':'media/audio/sfx/land'
},'lose':{
'path':'media/audio/sfx/lose'
},'click':{
'path':'media/audio/sfx/click'
}
},'bgm':{
'background':{
'path':'media/audio/bgm','startOgg':0x0,'endOgg':21.463,'startMp3':0x0,'endMp3':21.463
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

},'muteSFX':function(_0x2ce143){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x2ce143);

},'muteBGM':function(_0x221943){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x221943);

},'unmuteSFX':function(_0x1886b8){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x1886b8);

},'unmuteBGM':function(_0x49300c){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x49300c);

},'muteAll':function(_0x21a37a){
this['muteSFX'](_0x21a37a),this['muteBGM'](_0x21a37a);

},'unmuteAll':function(_0x3a7ceb){
this['unlockWebAudio'](),this['unmuteSFX'](_0x3a7ceb),this['unmuteBGM'](_0x3a7ceb);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x494a06;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x22968d=this['bgmPlayer']['jukeboxPlayer'];
if(_0x22968d){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x494a06=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x434922=0.1;
ig['ua']['mobile']&&(_0x434922=0.115,ig['ua']['android']&&(_0x434922=0.45,_0x494a06&&(_0x434922=0.3))),_0x22968d['settings']['spritemap']['music']&&(_0x494a06=_0x22968d['settings']['spritemap']['music']['end']-_0x434922,_0x22968d['getCurrentTime']()>=_0x494a06&&(_0x494a06=_0x22968d['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x22968d['play'](_0x494a06,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x434922)):_0x22968d['setCurrentTime'](_0x494a06)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x494a06=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x434922=0.1,ig['ua']['mobile']&&(_0x434922=0.115,ig['ua']['android']&&(_0x434922=0.45,_0x494a06&&(_0x434922=0.3))),_0x22968d=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x22968d=0.05),ig['music']['currentTrack']&&(_0x494a06=ig['music']['currentTrack']['duration']-_0x434922,ig['music']['currentTrack']['currentTime']>=_0x494a06&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x22968d,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x434922)):ig['music']['currentTrack']['currentTime']=_0x22968d)));

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.visibility-handler')['requires']('plugins.audio.sound-handler')['defines'](function(){
ig['VisibilityHandler']=ig['Class']['extend']({
'version':'1.1.2','config':{
'muteOnBlur':!0x0,'pauseOnBlur':!0x0,'clearInputStateOnBlur':!0x0,'allowResumeWithoutFocus':{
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
!0x0===this['config']['clearInputStateOnBlur']&&'undefined'!==typeof ig['input']&&null!==ig['input']&&'function'===typeof ig['input']['clearAllState']&&ig['input']['clearAllState'](),!0x0===this['config']['pauseOnBlur']&&'undefined'!==typeof ig['game']&&null!==ig['game']&&'undefined'!==typeof ig['game']['pauseGame']&&ig['game']['pauseGame'](),!0x0===this['config']['muteOnBlur']&&'undefined'!==typeof ig['soundHandler']&&null!==ig['soundHandler']&&'function'===typeof ig['soundHandler']['forceMuteAll']&&ig['soundHandler']['forceMuteAll']();

},'resumeHandler':function(){
'undefined'!==typeof ig['input']&&null!==ig['input']&&'function'===typeof ig['input']['clearAllState']&&ig['input']['clearAllState'](),'undefined'!==typeof ig['game']&&null!==ig['game']&&'undefined'!==typeof ig['game']['resumeGame']&&ig['game']['resumeGame'](),'undefined'!==typeof ig['soundHandler']&&null!==ig['soundHandler']&&'function'===typeof ig['soundHandler']['forceUnMuteAll']&&ig['soundHandler']['forceUnMuteAll']();

},'initVisibilityHandler':function(){
this['browserPrefix']=this['getBrowserPrefix'](),this['hiddenPropertyName']=this['getHiddenPropertyName'](this['browserPrefix']),this['visibilityEventName']=this['getVisibilityEventName'](this['browserPrefix']),this['visibilityStateName']=this['getVisibilityStateName'](this['browserPrefix']),this['visibilityEventName']&&document['addEventListener'](this['visibilityEventName'],this['onChange']['bind'](this),!0x0);

},'initFocusHandler':function(){
window['addEventListener']('blur',this['onChange']['bind'](this),!0x0),document['addEventListener']('blur',this['onChange']['bind'](this),!0x0),document['addEventListener']('focusout',this['onChange']['bind'](this),!0x0),window['addEventListener']('focus',this['onChange']['bind'](this),!0x0),document['addEventListener']('focus',this['onChange']['bind'](this),!0x0),document['addEventListener']('focusin',this['onChange']['bind'](this),!0x0);

},'initPageTransitionHandler':function(){
window['addEventListener']('pagehide',this['onChange']['bind'](this),!0x0),window['addEventListener']('pageshow',this['onChange']['bind'](this),!0x0);

},'getBrowserPrefix':function(){
var _0x2373d9=null;
return this['browserPrefixes']['forEach'](function(_0x39e341){
if(this['getHiddenPropertyName'](_0x39e341)in document)return _0x2373d9=_0x39e341;

}['bind'](this)),_0x2373d9;

},'getHiddenPropertyName':function(_0x22c15a){
return _0x22c15a?_0x22c15a+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x46986e){
return(_0x46986e?_0x46986e:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x5469f6){
return _0x5469f6?_0x5469f6+'VisibilityState':'visibilityState';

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

},'focus':function(_0x16850d){
window['focus']&&_0x16850d&&(document['activeElement']&&'function'===typeof document['activeElement']['blur']&&document['activeElement']['blur'](),window['focus']());

},'handleDelayedEvent':function(_0x14d3f5){
if(!this['hasView']()||'pause'===_0x14d3f5['type']||'pageHide'===_0x14d3f5['type']||'blur'===_0x14d3f5['type']||'focusout'===_0x14d3f5['type']){
if('blur'===_0x14d3f5['type']||'focusout'===_0x14d3f5['type']){
var _0x5a2b0c=_0x14d3f5['path']||_0x14d3f5['composedPath']&&_0x14d3f5['composedPath']();
if(_0x5a2b0c&&0x2<_0x5a2b0c['length']||_0x14d3f5['srcElement']&&('INPUT'===_0x14d3f5['srcElement']['tagName']||'TEXTAREA'===_0x14d3f5['srcElement']['tagName']))return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x14d3f5);

}if('focus'===_0x14d3f5['type']||'focusin'===_0x14d3f5['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x14d3f5);

},'startDelayedEventHandler':function(_0x2f0aa3){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x13d026){
this['handleDelayedEvent'](_0x13d026);

}['bind'](this,_0x2f0aa3),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x2f0aa3):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x31154f){
this['handleDelayedEvent'](_0x31154f);

}['bind'](this,_0x2f0aa3),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x2f0aa3):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x2b638f){
this['handleDelayedEvent'](_0x2b638f);

}['bind'](this,_0x2f0aa3),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x2f0aa3);

},'onChange':function(_0x35c59a){
this['startDelayedEventHandler'](_0x35c59a);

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

},'isSet':function(_0x57700d){
return null!==this['get'](_0x57700d);

},'initUnset':function(_0x488a81,_0x1f6cdc){
null===this['get'](_0x488a81)&&this['set'](_0x488a81,_0x1f6cdc);

},'get':function(_0x1e931b){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x1e931b));

}catch(_0x4348e3){
return window['localStorage']['getItem'](_0x1e931b);

}
},'getInt':function(_0x25c235){
return~~this['get'](_0x25c235);

},'getFloat':function(_0xa2c05f){
return parseFloat(this['get'](_0xa2c05f));

},'getBool':function(_0x504487){
return!!this['get'](_0x504487);

},'key':function(_0x120c7b){
return this['isCapable']()?window['localStorage']['key'](_0x120c7b):null;

},'set':function(_0x4bfa15,_0x1e8984){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x4bfa15,JSON['stringify'](_0x1e8984));

}catch(_0x586535){
console['log'](_0x586535);

}
},'setHighest':function(_0x4086f3,_0x5e21bd){
_0x5e21bd>this['getFloat'](_0x4086f3)&&this['set'](_0x4086f3,_0x5e21bd);

},'remove':function(_0x1510b7){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x1510b7);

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
for(var _0x58833a in this['bindings']){
this[_0x58833a]=_0x58833a;
for(var _0x17d354=0x0;
_0x17d354<this['bindings'][_0x58833a]['length'];
_0x17d354++)ig['input']['bind'](this['bindings'][_0x58833a][_0x17d354],_0x58833a);

}
},'getLast':function(){
return this['pos'];

},'getPos':function(){
var _0xe1bce6=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']);
return this['pos']['set'](ig['input']['mouse']['x']*_0xe1bce6/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']*_0xe1bce6/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']),this['pos']['clone']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'PREVENT_PAGE_SCROLLING_OVER_IFRAME':[ig['KEY']['UP_ARROW'],ig['KEY']['DOWN_ARROW'],ig['KEY']['LEFT_ARROW'],ig['KEY']['RIGHT_ARROW'],ig['KEY']['PAGE_UP'],ig['KEY']['PAGE_DOWN']],'up':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'right':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'left':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'down':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x4af6a4 in this['bindings']){
this[_0x4af6a4]=_0x4af6a4;
for(var _0x421082=0x0;
_0x421082<this['bindings'][_0x4af6a4]['length'];
_0x421082++)ig['input']['bind'](this['bindings'][_0x4af6a4][_0x421082],_0x4af6a4);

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
var _0x3998fe=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x3998fe&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x3998fe;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x16cc77){
return'object'==typeof _0x16cc77?_0x16cc77['pressed']:0x1==_0x16cc77;

},'buttonDown':function(_0x3194e3){
if(_0x3194e3=this['bindings'][_0x3194e3])this['states'][_0x3194e3]=!0x0,this['downLocks'][_0x3194e3]||(this['presses'][_0x3194e3]=!0x0,this['downLocks'][_0x3194e3]=!0x0);

},'buttonUp':function(_0x5dfca9){
if((_0x5dfca9=this['bindings'][_0x5dfca9])&&this['downLocks'][_0x5dfca9]&&!this['upLocks'][_0x5dfca9])this['states'][_0x5dfca9]=!0x1,this['releases'][_0x5dfca9]=!0x0,this['upLocks'][_0x5dfca9]=!0x0;

},'clearPressed':function(){
for(var _0x433a4 in this['releases'])this['states'][_0x433a4]=!0x1,this['downLocks'][_0x433a4]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x53a4ec,_0x237e18){
this['bindings'][_0x53a4ec]=_0x237e18;

},'unbind':function(_0x38424e){
this['releases'][this['bindings'][_0x38424e]]=!0x0,this['bindings'][_0x38424e]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x2b181b){
return this['states'][_0x2b181b];

},'pressed':function(_0x327554){
return this['presses'][_0x327554];

},'released':function(_0xd9cf89){
return this['releases'][_0xd9cf89];

},'clamp':function(_0x4438c,_0x453f54,_0x52f9cd){
return _0x4438c<_0x453f54?_0x453f54:_0x4438c>_0x52f9cd?_0x52f9cd:_0x4438c;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x4ef92b in this['bindings']){
for(var _0x528972=!0x1,_0x1d4c4c=0x0;
_0x1d4c4c<this['list']['length'];
_0x1d4c4c++){
var _0x9f22fb=this['list'][_0x1d4c4c];
if(_0x9f22fb&&_0x9f22fb['buttons']&&this['buttonPressed'](_0x9f22fb['buttons'][_0x4ef92b])){
_0x528972=!0x0;
break;

}
}_0x528972?this['buttonDown'](_0x4ef92b):this['buttonUp'](_0x4ef92b);

}for(_0x1d4c4c=0x0;
_0x1d4c4c<this['list']['length'];
_0x1d4c4c++)if((_0x9f22fb=this['list'][_0x1d4c4c])&&_0x9f22fb['axes']){
_0x4ef92b=_0x9f22fb['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x528972=_0x9f22fb['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x34efd8=_0x9f22fb['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x9f22fb=_0x9f22fb['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x4ef92b)?0x0:_0x4ef92b,this['leftStick']['y']+=isNaN(_0x528972)?0x0:_0x528972,this['rightStick']['x']+=isNaN(_0x34efd8)?0x0:_0x34efd8,this['rightStick']['y']+=isNaN(_0x9f22fb)?0x0:_0x9f22fb;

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
for(var _0xa1c2f6 in this['bindings'])for(var _0x2e4774=0x0;
_0x2e4774<this['bindings'][_0xa1c2f6]['length'];
_0x2e4774++)ig['gamepadInput']['bind'](this['bindings'][_0xa1c2f6][_0x2e4774],_0xa1c2f6);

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
for(var _0x3e97b4=[],_0x30cfdd=0x0;
_0x30cfdd<ig['multitouchInput']['touches']['length'];
_0x30cfdd++){
var _0x3be8e0=ig['multitouchInput']['touches'][_0x30cfdd];
_0x3e97b4['push']({
'x':_0x3be8e0['x'],'y':_0x3be8e0['y']
});

}return _0x3e97b4;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0xd5b572){
if(ig['ua']['touchDevice']){
var _0x315d7c=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x276a2f=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x315d7c=ig['system']['scale']*(_0x315d7c/ ig['system']['realWidth']),_0x276a2f=ig['system']['scale']*(_0x276a2f/ ig['system']['realHeight']);
if(_0xd5b572['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0xd5b572['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0xb1aa07={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xb1aa07=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x207e9b=0x0;
_0x207e9b<_0xd5b572['touches']['length'];
_0x207e9b++){
var _0xbf9e67=_0xd5b572['touches'][_0x207e9b];
_0xbf9e67&&this['touches']['push']({
'x':(_0xbf9e67['clientX']-_0xb1aa07['left'])/_0x315d7c,'y':(_0xbf9e67['clientY']-_0xb1aa07['top'])/_0x276a2f
});

}
}else this['windowMove'](_0xd5b572);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x301890){

}
},'touchdown':function(_0x3e88c7){
var _0x1bea57=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3141d8=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x1bea57=ig['system']['scale']*(_0x1bea57/ ig['system']['realWidth']),_0x3141d8=ig['system']['scale']*(_0x3141d8/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x3e88c7);
else{
if(ig['ua']['touchDevice']&&_0x3e88c7['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x3e88c7['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x3958f5={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3958f5=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x2c19f3=0x0;
_0x2c19f3<_0x3e88c7['touches']['length'];
_0x2c19f3++){
var _0x189d4b=_0x3e88c7['touches'][_0x2c19f3];
_0x189d4b&&this['touches']['push']({
'x':(_0x189d4b['clientX']-_0x3958f5['left'])/_0x1bea57,'y':(_0x189d4b['clientY']-_0x3958f5['top'])/_0x3141d8
});

}
}
}
},'touchup':function(_0x39376d){
var _0xd37688=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0xd37688=ig['system']['scale']*(_0xd37688/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x39376d);
else{
this['lastEventUp']=_0x39376d;
var _0x437b29={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x437b29=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x39376d=(_0x39376d['changedTouches'][0x0]['clientX']-_0x437b29['left'])/_0xd37688;
for(_0xd37688=0x0;
_0xd37688<this['touches']['length'];
_0xd37688++)this['touches'][_0xd37688]['x']>=_0x39376d-0x28&&this['touches'][_0xd37688]['x']<=_0x39376d+0x28&&this['touches']['splice'](_0xd37688,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x54fd13){

}
},'windowKeyDown':function(_0x2b00e8){
var _0x583c85=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x336a38=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x583c85=ig['system']['scale']*(_0x583c85/ ig['system']['realWidth']),_0x336a38=ig['system']['scale']*(_0x336a38/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x1e729e={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1e729e=ig['system']['canvas']['getBoundingClientRect']()),_0x2b00e8=_0x2b00e8['changedTouches']?_0x2b00e8['changedTouches']:[_0x2b00e8];
for(var _0x139292=0x0;
_0x139292<_0x2b00e8['length'];
++_0x139292){
for(var _0x1e9494=_0x2b00e8[_0x139292],_0x4f66ba='undefined'!=typeof _0x1e9494['identifier']?_0x1e9494['identifier']:'undefined'!=typeof _0x1e9494['pointerId']?_0x1e9494['pointerId']:0x1,_0x41321c=(_0x1e9494['clientX']-_0x1e729e['left'])/_0x583c85,_0x1e9494=(_0x1e9494['clientY']-_0x1e729e['top'])/_0x336a38,_0x2ff770=0x0;
_0x2ff770<this['touches']['length'];
++_0x2ff770)this['touches'][_0x2ff770]['identifier']==_0x4f66ba&&this['touches']['splice'](_0x2ff770,0x1);
this['touches']['push']({
'x':_0x41321c,'y':_0x1e9494,'identifier':_0x4f66ba
});

}for(_0x583c85=0x0;
_0x583c85<this['touches']['length'];
_0x583c85++);

}
},'windowKeyUp':function(_0x30ae6c){
_0x30ae6c='undefined'!=typeof _0x30ae6c['identifier']?_0x30ae6c['identifier']:'undefined'!=typeof _0x30ae6c['pointerId']?_0x30ae6c['pointerId']:0x1;
for(var _0x15901b=0x0;
_0x15901b<this['touches']['length'];
++_0x15901b)this['touches'][_0x15901b]['identifier']==_0x30ae6c&&this['touches']['splice'](_0x15901b,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4f5fd2){

}
},'windowMove':function(_0x16f39c){
var _0x29a830=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3f8d7b=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x29a830=ig['system']['scale']*(_0x29a830/ ig['system']['realWidth']),_0x3f8d7b=ig['system']['scale']*(_0x3f8d7b/ ig['system']['realHeight']),_0x554f54={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x554f54=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x3a87f2='undefined'!=typeof _0x16f39c['identifier']?_0x16f39c['identifier']:'undefined'!=typeof _0x16f39c['pointerId']?_0x16f39c['pointerId']:0x1,_0x5c92cc=0x0;
_0x5c92cc<this['touches']['length'];
++_0x5c92cc)if(this['touches'][_0x5c92cc]['identifier']==_0x3a87f2){
var _0x2fa7ae=(_0x16f39c['clientY']-_0x554f54['top'])/_0x3f8d7b;
this['touches'][_0x5c92cc]['x']=(_0x16f39c['clientX']-_0x554f54['left'])/_0x29a830,this['touches'][_0x5c92cc]['y']=_0x2fa7ae;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x75c327){

}
},'clear':function(){
for(var _0x1b81e2=0x0;
_0x1b81e2<this['released']['length'];
++_0x1b81e2)this['released'][_0x1b81e2]&&(this['released']['splice'](_0x1b81e2,0x1),_0x1b81e2--);

},'pollMultitouch':function(_0x44faec){
!this['multitouchCapable']&&0x1<_0x44faec&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x3c9a10,_0x3132de){
for(var _0x3c4686=0x0;
_0x3c4686<_0x3132de['length'];
_0x3c4686++)for(var _0x3544eb=0x0;
_0x3544eb<_0x3c9a10['length'];
_0x3544eb++)_0x3c9a10[_0x3544eb]['identifier']===_0x3132de[_0x3c4686]['identifier']&&(_0x3c9a10['splice'](_0x3544eb,0x1),_0x3544eb--);

},'updateSizeProperties':function(){
var _0x2e17fc=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x4990e0=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x2e17fc/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0x4990e0/ ig['system']['realHeight']);

},'upgrade':function(_0x4d3828,_0x52ab24,_0xfd7e4e){
var _0x656048={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x656048=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x184bd9=(_0xfd7e4e['clientX']-_0x656048['left'])/this['scaleX'],_0x656048=(_0xfd7e4e['clientY']-_0x656048['top'])/this['scaleY'],_0x3a86f8=0x0;
_0x3a86f8<_0x4d3828['length'];
_0x3a86f8++)if(void 0x0!==typeof _0x4d3828[_0x3a86f8]['identifier']&&void 0x0!==typeof _0xfd7e4e['identifier']&&_0xfd7e4e['identifier']===_0x4d3828[_0x3a86f8]['identifier']){
_0x4d3828['splice'](_0x3a86f8,0x1),_0x52ab24['push']({
'identifier':_0xfd7e4e['identifier'],'x':_0x184bd9,'y':_0x656048
});
break;

}
},'updateArray':function(_0x328610,_0x17dbd7){
var _0x5386b6={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5386b6=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x2b4865=(_0x17dbd7['clientX']-_0x5386b6['left'])/this['scaleX'],_0x5386b6=(_0x17dbd7['clientY']-_0x5386b6['top'])/this['scaleY'],_0x539c4d=0x0;
_0x539c4d<_0x328610['length'];
_0x539c4d++)if(void 0x0!==typeof _0x328610[_0x539c4d]['identifier']&&void 0x0!==typeof _0x17dbd7['identifier']&&_0x17dbd7['identifier']===_0x328610[_0x539c4d]['identifier']){
_0x328610[_0x539c4d]['x']=_0x2b4865,_0x328610[_0x539c4d]['y']=_0x5386b6;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x3ec8cb,_0x1c98ca){
null===this['get'](_0x3ec8cb)&&this['set'](_0x3ec8cb,_0x1c98ca);

},'set':function(_0x374334,_0x36deee){
this['tempData'][_0x374334]=JSON['stringify'](_0x36deee);

},'setHighest':function(_0x33218a,_0x1d0bea){
_0x1d0bea>this['getFloat'](_0x33218a)&&this['set'](_0x33218a,_0x1d0bea);

},'get':function(_0xec6815){
return'undefined'==typeof this['tempData'][_0xec6815]?null:JSON['parse'](this['tempData'][_0xec6815]);

},'getInt':function(_0x2bd24b){
return~~this['get'](_0x2bd24b);

},'getFloat':function(_0xc3a3eb){
return parseFloat(this['get'](_0xc3a3eb));

},'getBool':function(_0x1877f7){
return!!this['get'](_0x1877f7);

},'isSet':function(_0x371110){
return null!==this['get'](_0x371110);

},'remove':function(_0x8b9f51){
delete this['tempData'][_0x8b9f51];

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

}catch(_0x6a3a99){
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

},'press':function(_0x4f77e5){
return ig['input']['pressed'](_0x4f77e5)||this['gamepad']&&this['gamepad']['press'](_0x4f77e5)?!0x0:!0x1;

},'held':function(_0x220277){
return ig['input']['state'](_0x220277)||this['gamepad']&&this['gamepad']['state'](_0x220277)?!0x0:!0x1;

},'release':function(_0x4658c2){
return ig['input']['released'](_0x4658c2)||this['gamepad']&&this['gamepad']['released'](_0x4658c2)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x1c5347,_0x1659bc,_0x23d04b,_0x3aedda,_0x1fc43f){
return _0x1c5347['x']>_0x1659bc+_0x3aedda||_0x1c5347['x']<_0x1659bc||_0x1c5347['y']>_0x23d04b+_0x1fc43f||_0x1c5347['y']<_0x23d04b?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x11fbad){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0xd1fb70){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0xd1fb70):null;

},'storageGet':function(_0x32cf07){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x32cf07):null;

},'storageSet':function(_0x306c4b,_0x180157){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x306c4b,_0x180157):null;

},'assert':function(_0x42f275,_0xb6d820,_0x3d1f9f){
if(_0xb6d820!==_0x3d1f9f)throw'actualValue:'+_0xb6d820+'\x20not\x20equal\x20to\x20testValue:'+_0x3d1f9f+'\x20at\x20'+_0x42f275;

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
var _0x189805=this['storage']['get'](this['storageName']);
if(null===_0x189805||'undefined'===typeof _0x189805)_0x189805=this['initData']();
for(var _0x3afa6a in _0x189805)this['sessionData'][_0x3afa6a]=_0x189805[_0x3afa6a];
this['storage']['set'](this['storageName'],_0x189805);

},ig['Game']['prototype']['saveAll']=function(){
var _0x4f433f=this['storage']['get'](this['storageName']),_0x34ae19;
for(_0x34ae19 in _0x4f433f)_0x4f433f[_0x34ae19]=this['sessionData'][_0x34ae19];
this['storage']['set'](this['storageName'],_0x4f433f);

},ig['Game']['prototype']['load']=function(_0xbc62c3){
return this['storage']['get'](this['storageName'])[_0xbc62c3];

},ig['Game']['prototype']['save']=function(_0x3e8ede,_0x51163e){
var _0x5a068a=this['storage']['get'](this['storageName']);
_0x5a068a[_0x3e8ede]=_0x51163e,this['storage']['set'](this['storageName'],_0x5a068a);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'loaderStatus':0x0,'tapToStartDivId':'tap-to-start','bgImg':new ig['Image']('media/graphics/backgrounds/bg1-2.png'),'title':new ig['Image']('media/graphics/game/menu/title.png'),'frameFill':new ig['Image']('media/graphics/splash/loading/loading.png'),'frameBG':new ig['Image']('media/graphics/splash/loading/loading-bar.png'),'tmpScale':0x1,'init':function(_0x3f9621,_0xa845d2){
this['parent'](_0x3f9621,_0xa845d2),this['ctx']=ig['system']['context'],ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent'](),this['_drawStatus']=0x1,'function'===typeof _gameLoading&&_gameLoading(this['_drawStatus']),'function'===typeof _gameLoaded&&_gameLoaded(),this['loaderStatus']=0x1,this['draw'](),_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
this['loaderStatus']=0x2,ig['system']['setGame'](MyGame);

}['bind'](this)):(this['loaderStatus']=0x2,ig['system']['setGame'](MyGame));

},'tapToStartDiv':function(_0xc2cb24){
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
\x20font-family:\x20nexabold;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>',(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x53acab){
console['log'](_0x53acab);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0xc2cb24&&_0xc2cb24();

});

}
},'drawCheck':0x0,'draw':function(){
this['getScale'](),this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,'function'===typeof _gameLoading&&_gameLoading(this['_drawStatus']),this['drawBg'](),this['ctx']['save']();
var _0x3e7031=ig['responsive']['toAnchor'](0x0,0x1f4,'center')['y'];
if(!(0x1>this['frameBG']['width']||0x1>this['frameBG']['height'])){
this['frameBG']['draw'](0.5*(ig['system']['width']-this['frameBG']['width']),_0x3e7031),0x0>=this['_drawStatus']?this['_drawStatus']:0x1<this['_drawStatus']&&(this['_drawStatus']=0x1);
var _0x104aef=this['_drawStatus']*this['frameFill']['width'],_0x98eb23=this['frameFill']['height'];
if(!(0x1>_0x104aef)&&!(0x1>_0x98eb23)){
var _0x20001f=0.5*(ig['system']['width']-this['frameFill']['width']),_0x3e7031=_0x3e7031+(this['frameBG']['height']-this['frameFill']['height'])/0x2;
0x1<=this['frameFill']['width']&&0x1<=this['frameFill']['height']&&this['frameFill']['draw'](_0x20001f,_0x3e7031,0x0,0x0,_0x104aef,_0x98eb23),ig['system']['context']['save'](),ig['system']['context']['font']='27px\x20nexabold',ig['system']['context']['fillText']('preload\x20nexabold',-0x64,-0x64),ig['system']['context']['restore']();

}
}
},'drawBg':function(){
var _0x3bce82=this['bgImg']['width'],_0x538a2e=this['bgImg']['height'];
this['bgImg']['width']<ig['responsive']['width']&&(_0x3bce82=ig['responsive']['width'],_0x538a2e=ig['responsive']['width']/this['bgImg']['width']*this['bgImg']['height']),_0x538a2e<ig['responsive']['height']&&(_0x3bce82*=ig['responsive']['height']/_0x538a2e,_0x538a2e=ig['responsive']['height']),this['ctx']['save'](),this['ctx']['drawImage'](this['bgImg']['data'],(ig['responsive']['width']-_0x3bce82)/0x2,(ig['responsive']['height']-_0x538a2e)/0x2,_0x3bce82,_0x538a2e),this['ctx']['restore'](),this['ctx']['save'](),this['ctx']['scale'](this['tmpScale'],this['tmpScale']),ig['responsive']['toAnchor'](0x0,0x78,'center'),this['title']['draw'](0.5*ig['system']['realWidth']-0.5*this['title']['width'],0.1*ig['system']['realHeight']),this['ctx']['restore']();

},'getScale':function(){
this['tmpScale']=0x1;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x2f43da){
for(var _0x3a3548=0x0;
_0x3a3548<this['length'];
++_0x3a3548)if(this[_0x3a3548]===_0x2f43da)return _0x3a3548;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x301b85=[],_0x618b1a=0x0;
_0x618b1a<this['tweens']['length'];
_0x618b1a++)this['tweens'][_0x618b1a]['update'](),this['tweens'][_0x618b1a]['complete']||_0x301b85['push'](this['tweens'][_0x618b1a]);
this['tweens']=_0x301b85;

}
},ig['Entity']['prototype']['tween']=function(_0x3b9475,_0x5bb51e,_0x3ce4df){
return _0x3b9475=new ig['Tween'](this,_0x3b9475,_0x5bb51e,_0x3ce4df),this['tweens']['push'](_0x3b9475),_0x3b9475;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x3592fa=0x0;
_0x3592fa<this['tweens']['length'];
_0x3592fa++)this['tweens'][_0x3592fa]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x22797a=0x0;
_0x22797a<this['tweens']['length'];
_0x22797a++)this['tweens'][_0x22797a]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x6b5e33){
for(var _0x52fec6=0x0;
_0x52fec6<this['tweens']['length'];
_0x52fec6++)this['tweens'][_0x52fec6]['stop'](_0x6b5e33);

},ig['Tween']=function(_0x13da6a,_0x39644a,_0xf38044,_0x3ff3a5){
var _0x3b41fa={

},_0x2ee2f2={

},_0x3c47d8={

},_0x1574b7=0x0,_0x2be67f=!0x1,_0x46bd2a=!0x1,_0x4441b7=!0x1;
this['duration']=_0xf38044,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x3ff3a5),this['loopNum']=this['loopCount'],this['chain']=function(_0x42957b){
_0x4441b7=_0x42957b;

},this['initEnd']=function(_0x54fee2,_0x1b89f8,_0x8c36e2){
if('object'!==typeof _0x1b89f8[_0x54fee2])_0x8c36e2[_0x54fee2]=_0x1b89f8[_0x54fee2];
else{
for(subprop in _0x1b89f8[_0x54fee2])_0x8c36e2[_0x54fee2]||(_0x8c36e2[_0x54fee2]={

}),this['initEnd'](subprop,_0x1b89f8[_0x54fee2],_0x8c36e2[_0x54fee2]);

}
},this['initStart']=function(_0x8f44b4,_0x280645,_0x486750,_0x942cda){
if('object'!==typeof _0x486750[_0x8f44b4])'undefined'!==typeof _0x280645[_0x8f44b4]&&(_0x942cda[_0x8f44b4]=_0x486750[_0x8f44b4]);
else{
for(subprop in _0x486750[_0x8f44b4])_0x942cda[_0x8f44b4]||(_0x942cda[_0x8f44b4]={

}),'undefined'!==typeof _0x280645[_0x8f44b4]&&this['initStart'](subprop,_0x280645[_0x8f44b4],_0x486750[_0x8f44b4],_0x942cda[_0x8f44b4]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x1574b7=0x0,-0x1==_0x13da6a['tweens']['indexOf'](this)&&_0x13da6a['tweens']['push'](this),_0x46bd2a=!0x0,_0x2be67f=new ig['Timer']();
for(var _0x408df4 in _0x39644a)this['initEnd'](_0x408df4,_0x39644a,_0x2ee2f2);
for(_0x408df4 in _0x2ee2f2)this['initStart'](_0x408df4,_0x2ee2f2,_0x13da6a,_0x3b41fa),this['initDelta'](_0x408df4,_0x3c47d8,_0x13da6a,_0x2ee2f2);

},this['initDelta']=function(_0xc56574,_0x546c34,_0x113889,_0x3ffb26){
if('object'!==typeof _0x3ffb26[_0xc56574])_0x546c34[_0xc56574]=_0x3ffb26[_0xc56574]-_0x113889[_0xc56574];
else{
for(subprop in _0x3ffb26[_0xc56574])_0x546c34[_0xc56574]||(_0x546c34[_0xc56574]={

}),this['initDelta'](subprop,_0x546c34[_0xc56574],_0x113889[_0xc56574],_0x3ffb26[_0xc56574]);

}
},this['propUpdate']=function(_0x2993c5,_0x54abbd,_0x1f5c4f,_0x3e64dd,_0x58116c){
if('object'!==typeof _0x1f5c4f[_0x2993c5])_0x54abbd[_0x2993c5]='undefined'!=typeof _0x1f5c4f[_0x2993c5]?_0x1f5c4f[_0x2993c5]+_0x3e64dd[_0x2993c5]*_0x58116c:_0x54abbd[_0x2993c5];
else{
for(subprop in _0x1f5c4f[_0x2993c5])this['propUpdate'](subprop,_0x54abbd[_0x2993c5],_0x1f5c4f[_0x2993c5],_0x3e64dd[_0x2993c5],_0x58116c);

}
},this['propSet']=function(_0x1ef887,_0x159e45,_0x25cf3b){
if('object'!==typeof _0x159e45[_0x1ef887])_0x25cf3b[_0x1ef887]=_0x159e45[_0x1ef887];
else{
for(subprop in _0x159e45[_0x1ef887])_0x25cf3b[_0x1ef887]||(_0x25cf3b[_0x1ef887]={

}),this['propSet'](subprop,_0x159e45[_0x1ef887],_0x25cf3b[_0x1ef887]);

}
},this['update']=function(){
if(!_0x46bd2a)return!0x1;
if(this['delay']){
if(_0x2be67f['delta']()<this['delay'])return;
this['delay']=0x0,_0x2be67f['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x41cea0=(_0x2be67f['delta']()+_0x1574b7)/this['duration'],_0x41cea0=0x1<_0x41cea0?0x1:_0x41cea0,_0x16c490=this['easing'](_0x41cea0);
for(property in _0x3c47d8)this['propUpdate'](property,_0x13da6a,_0x3b41fa,_0x3c47d8,_0x16c490);
if(0x1<=_0x41cea0){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x4441b7&&_0x4441b7['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x3b41fa)this['propSet'](property,_0x3b41fa,_0x13da6a);
_0x1574b7=0x0,_0x2be67f['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x41cea0={

},_0x16c490={

},ig['merge'](_0x41cea0,_0x2ee2f2),ig['merge'](_0x16c490,_0x3b41fa),ig['merge'](_0x3b41fa,_0x41cea0),ig['merge'](_0x2ee2f2,_0x16c490);
for(property in _0x2ee2f2)this['initDelta'](property,_0x3c47d8,_0x13da6a,_0x2ee2f2);
_0x1574b7=0x0,_0x2be67f['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x2be67f&&_0x2be67f['delta']&&(_0x1574b7+=_0x2be67f['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x2be67f&&_0x2be67f['reset']&&_0x2be67f['reset']();

},this['stop']=function(_0xfea505){
_0xfea505&&(this['loop']=this['complete']=this['paused']=!0x1,_0x1574b7+=_0xf38044,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x3d360f){
return _0x3d360f;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x3be7d5){
return _0x3be7d5*_0x3be7d5;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x3a1d1c){
return-_0x3a1d1c*(_0x3a1d1c-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x8be71e){
return 0x1>(_0x8be71e*=0x2)?0.5*_0x8be71e*_0x8be71e:-0.5*(--_0x8be71e*(_0x8be71e-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x1296da){
return _0x1296da*_0x1296da*_0x1296da;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x4cf9ad){
return--_0x4cf9ad*_0x4cf9ad*_0x4cf9ad+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x56d878){
return 0x1>(_0x56d878*=0x2)?0.5*_0x56d878*_0x56d878*_0x56d878:0.5*((_0x56d878-=0x2)*_0x56d878*_0x56d878+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x2ca0d8){
return _0x2ca0d8*_0x2ca0d8*_0x2ca0d8*_0x2ca0d8;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x4e76dd){
return-(--_0x4e76dd*_0x4e76dd*_0x4e76dd*_0x4e76dd-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x30eb32){
return 0x1>(_0x30eb32*=0x2)?0.5*_0x30eb32*_0x30eb32*_0x30eb32*_0x30eb32:-0.5*((_0x30eb32-=0x2)*_0x30eb32*_0x30eb32*_0x30eb32-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x89df3){
return _0x89df3*_0x89df3*_0x89df3*_0x89df3*_0x89df3;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x293490){
return(_0x293490-=0x1)*_0x293490*_0x293490*_0x293490*_0x293490+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x4ad17b){
return 0x1>(_0x4ad17b*=0x2)?0.5*_0x4ad17b*_0x4ad17b*_0x4ad17b*_0x4ad17b*_0x4ad17b:0.5*((_0x4ad17b-=0x2)*_0x4ad17b*_0x4ad17b*_0x4ad17b*_0x4ad17b+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x5da1b0){
return-Math['cos'](_0x5da1b0*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x474e06){
return Math['sin'](_0x474e06*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x5c8e27){
return-0.5*(Math['cos'](Math['PI']*_0x5c8e27)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x264610){
return 0x0==_0x264610?0x0:Math['pow'](0x2,0xa*(_0x264610-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0xb1687d){
return 0x1==_0xb1687d?0x1:-Math['pow'](0x2,-0xa*_0xb1687d)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x567802){
return 0x0==_0x567802?0x0:0x1==_0x567802?0x1:0x1>(_0x567802*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x567802-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x567802-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x9a43b7){
return-(Math['sqrt'](0x1-_0x9a43b7*_0x9a43b7)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x3eb4bb){
return Math['sqrt'](0x1- --_0x3eb4bb*_0x3eb4bb);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x55d717){
return 0x1>(_0x55d717/=0.5)?-0.5*(Math['sqrt'](0x1-_0x55d717*_0x55d717)-0x1):0.5*(Math['sqrt'](0x1-(_0x55d717-=0x2)*_0x55d717)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x4115a0){
var _0x4c64bd,_0x4cce25=0.1,_0x1235aa=0.4;
if(0x0==_0x4115a0)return 0x0;
if(0x1==_0x4115a0)return 0x1;
return _0x1235aa||(_0x1235aa=0.3),!_0x4cce25||0x1>_0x4cce25?(_0x4cce25=0x1,_0x4c64bd=_0x1235aa/0x4):_0x4c64bd=_0x1235aa/(0x2*Math['PI'])*Math['asin'](0x1/_0x4cce25),-(_0x4cce25*Math['pow'](0x2,0xa*(_0x4115a0-=0x1))*Math['sin'](0x2*(_0x4115a0-_0x4c64bd)*Math['PI']/_0x1235aa));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x9d620){
var _0x394acf,_0x4f368e=0.1,_0x1f5f06=0.4;
if(0x0==_0x9d620)return 0x0;
if(0x1==_0x9d620)return 0x1;
return _0x1f5f06||(_0x1f5f06=0.3),!_0x4f368e||0x1>_0x4f368e?(_0x4f368e=0x1,_0x394acf=_0x1f5f06/0x4):_0x394acf=_0x1f5f06/(0x2*Math['PI'])*Math['asin'](0x1/_0x4f368e),_0x4f368e*Math['pow'](0x2,-0xa*_0x9d620)*Math['sin'](0x2*(_0x9d620-_0x394acf)*Math['PI']/_0x1f5f06)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x49da74){
var _0x5e8194,_0x5878f4=0.1,_0x4a759a=0.4;
if(0x0==_0x49da74)return 0x0;
if(0x1==_0x49da74)return 0x1;
return _0x4a759a||(_0x4a759a=0.3),!_0x5878f4||0x1>_0x5878f4?(_0x5878f4=0x1,_0x5e8194=_0x4a759a/0x4):_0x5e8194=_0x4a759a/(0x2*Math['PI'])*Math['asin'](0x1/_0x5878f4),0x1>(_0x49da74*=0x2)?-0.5*_0x5878f4*Math['pow'](0x2,0xa*(_0x49da74-=0x1))*Math['sin'](0x2*(_0x49da74-_0x5e8194)*Math['PI']/_0x4a759a):0.5*_0x5878f4*Math['pow'](0x2,-0xa*(_0x49da74-=0x1))*Math['sin'](0x2*(_0x49da74-_0x5e8194)*Math['PI']/_0x4a759a)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x343ba3){
return _0x343ba3*_0x343ba3*(2.70158*_0x343ba3-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x247ccb){
return(_0x247ccb-=0x1)*_0x247ccb*(2.70158*_0x247ccb+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x12f426){
return 0x1>(_0x12f426*=0x2)?0.5*_0x12f426*_0x12f426*(3.5949095*_0x12f426-2.5949095):0.5*((_0x12f426-=0x2)*_0x12f426*(3.5949095*_0x12f426+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x34db79){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x34db79);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x3deb3e){
return(_0x3deb3e/=0x1)<0x1/2.75?7.5625*_0x3deb3e*_0x3deb3e:_0x3deb3e<0x2/2.75?7.5625*(_0x3deb3e-=1.5/2.75)*_0x3deb3e+0.75:_0x3deb3e<2.5/2.75?7.5625*(_0x3deb3e-=2.25/2.75)*_0x3deb3e+0.9375:7.5625*(_0x3deb3e-=2.625/2.75)*_0x3deb3e+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x1e21c3){
return 0.5>_0x1e21c3?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x1e21c3):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x1e21c3-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x26ae2e,_0x4e3ff1){
var _0x48c310=_0x26ae2e['length']-0x1,_0x414acd=_0x48c310*_0x4e3ff1,_0x4d95a7=Math['floor'](_0x414acd),_0xcbfd4d=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x4e3ff1?_0xcbfd4d(_0x26ae2e[0x0],_0x26ae2e[0x1],_0x414acd):0x1<_0x4e3ff1?_0xcbfd4d(_0x26ae2e[_0x48c310],_0x26ae2e[_0x48c310-0x1],_0x48c310-_0x414acd):_0xcbfd4d(_0x26ae2e[_0x4d95a7],_0x26ae2e[_0x4d95a7+0x1>_0x48c310?_0x48c310:_0x4d95a7+0x1],_0x414acd-_0x4d95a7);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x225155){
this['standing']=!0x1,_0x225155['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x225155['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x225155['collision']['slope']){
var _0x3893f5=_0x225155['collision']['slope'];
if(0x0<this['bounciness']){
var _0x3fcc36=this['vel']['x']*_0x3893f5['nx']+this['vel']['y']*_0x3893f5['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x3893f5['nx']*_0x3fcc36)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x3893f5['ny']*_0x3fcc36)*this['bounciness'];

}else _0x3fcc36=(this['vel']['x']*_0x3893f5['x']+this['vel']['y']*_0x3893f5['y'])/(_0x3893f5['x']*_0x3893f5['x']+_0x3893f5['y']*_0x3893f5['y']),this['vel']['x']=_0x3893f5['x']*_0x3fcc36,this['vel']['y']=_0x3893f5['y']*_0x3fcc36,_0x3893f5=Math['atan2'](_0x3893f5['x'],_0x3893f5['y']),_0x3893f5>this['slopeStanding']['min']&&_0x3893f5<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x225155['pos']['x'],this['pos']['y']=_0x225155['pos']['y'];

},'update':function(){
this['parent'](),null!==this['clickableLayer']&&'undefined'!==typeof this['clickableLayer']&&null!==this['clickableLayer']['update']&&'function'===typeof this['clickableLayer']['update']&&this['clickableLayer']['update'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x46e717){
for(var _0x2ee524=0x0;
_0x2ee524<this['length'];
++_0x2ee524)if(this[_0x2ee524]===_0x46e717)return _0x2ee524;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x253015){
this['_tweens']['push'](_0x253015);

},'remove':function(_0x202ea5){
_0x202ea5=this['_tweens']['indexOf'](_0x202ea5),-0x1!==_0x202ea5&&this['_tweens']['splice'](_0x202ea5,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x10e8dc=0x0,_0x4477a3=null;
_0x10e8dc<this['_tweens']['length'];
)_0x4477a3=this['_tweens'][_0x10e8dc],_0x4477a3['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x4477a3),_0x4477a3['pause']()),_0x10e8dc++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x58d594=0x0;
_0x58d594<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x58d594]['resume'](),_0x58d594++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x46d58e,_0xba30da){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x5870bd=0x0;
for(_0x46d58e=void 0x0!==_0x46d58e?_0x46d58e:ig['game']['tweens']['now']();
_0x5870bd<this['_tweens']['length'];
)this['_tweens'][_0x5870bd]['update'](_0x46d58e)||_0xba30da?_0x5870bd++:this['_tweens']['splice'](_0x5870bd,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x247b38){
this['_object']=_0x247b38;

},'to':function(_0x50b063,_0x123fca){
return this['_valuesEnd']=_0x50b063,void 0x0!==_0x123fca&&(this['_duration']=_0x123fca),this;

},'start':function(_0x378878){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x378878?_0x378878:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x313a90 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x313a90]instanceof Array){
if(0x0===this['_valuesEnd'][_0x313a90]['length'])continue;
this['_valuesEnd'][_0x313a90]=[this['_object'][_0x313a90]]['concat'](this['_valuesEnd'][_0x313a90]);

}void 0x0!==this['_object'][_0x313a90]&&(this['_valuesStart'][_0x313a90]=this['_object'][_0x313a90],!0x1===this['_valuesStart'][_0x313a90]instanceof Array&&(this['_valuesStart'][_0x313a90]*=0x1),this['_valuesStartRepeat'][_0x313a90]=this['_valuesStart'][_0x313a90]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x396d83=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x396d83,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x27a3bb=0x0,_0x812a1a=this['_chainedTweens']['length'];
_0x27a3bb<_0x812a1a;
_0x27a3bb++)this['_chainedTweens'][_0x27a3bb]['stop']();

},'delay':function(_0x4eaee7){
return this['_delayTime']=_0x4eaee7,this;

},'repeat':function(_0x26e9f7){
return this['_repeat']=_0x26e9f7,this;

},'repeatDelay':function(_0xc6ad5c){
return this['_repeatDelayTime']=_0xc6ad5c,this;

},'yoyo':function(_0x9c1246){
return this['_yoyo']=_0x9c1246,this;

},'easing':function(_0x18457a){
return this['_easingFunction']=_0x18457a,this;

},'interpolation':function(_0x16ed90){
return this['_interpolationFunction']=_0x16ed90,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x5121a1){
return this['_onStartCallback']=_0x5121a1,this;

},'onUpdate':function(_0x38d31c){
return this['_onUpdateCallback']=_0x38d31c,this;

},'onComplete':function(_0x42c395){
return this['_onCompleteCallback']=_0x42c395,this;

},'onStop':function(_0x43c24d){
return this['_onStopCallback']=_0x43c24d,this;

},'onPause':function(_0x1053f2){
return this['_onPauseCallback']=_0x1053f2,this;

},'onResume':function(_0x4c62d5){
return this['_onResumeCallback']=_0x4c62d5,this;

},'update':function(_0x39e03b){
var _0x49cbfa,_0x3c80b2,_0x5e9aa0;
if(_0x39e03b<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x3c80b2=(_0x39e03b-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x3c80b2=0x1<_0x3c80b2?0x1:_0x3c80b2,_0x5e9aa0=this['_easingFunction'](_0x3c80b2);
for(_0x49cbfa in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x49cbfa]){
var _0x55acd3=this['_valuesStart'][_0x49cbfa]||0x0,_0x2081db=this['_valuesEnd'][_0x49cbfa];
_0x2081db instanceof Array?this['_object'][_0x49cbfa]=this['_interpolationFunction'](_0x2081db,_0x5e9aa0):('string'===typeof _0x2081db&&(_0x2081db='+'===_0x2081db['charAt'](0x0)||'-'===_0x2081db['charAt'](0x0)?_0x55acd3+parseFloat(_0x2081db):parseFloat(_0x2081db)),'number'===typeof _0x2081db&&(this['_object'][_0x49cbfa]=_0x55acd3+(_0x2081db-_0x55acd3)*_0x5e9aa0));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x5e9aa0);
if(0x1===_0x3c80b2){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x49cbfa in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x49cbfa]&&(this['_valuesStartRepeat'][_0x49cbfa]=_valuesStartRepeat[_0x49cbfa]+parseFloat(_valuesEnd[_0x49cbfa])),this['_yoyo']&&(_0x3c80b2=this['_valuesStartRepeat'][_0x49cbfa],this['_valuesStartRepeat'][_0x49cbfa]=this['_valuesEnd'][_0x49cbfa],this['_valuesEnd'][_0x49cbfa]=_0x3c80b2),this['_valuesStart'][_0x49cbfa]=this['_valuesStartRepeat'][_0x49cbfa];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x39e03b+this['_repeatDelayTime']:_0x39e03b+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x39e03b=0x0;
for(_0x49cbfa=this['_chainedTweens']['length'];
_0x39e03b<_0x49cbfa;
_0x39e03b++)this['_chainedTweens'][_0x39e03b]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x1580c0=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x7f0733,_0x18d695){
var _0x322b3e=_0x7f0733['length']-0x1,_0x33aba4=_0x322b3e*_0x18d695,_0x39766e=Math['floor'](_0x33aba4),_0x16b0ac=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x18d695?_0x16b0ac(_0x7f0733[0x0],_0x7f0733[0x1],_0x33aba4):0x1<_0x18d695?_0x16b0ac(_0x7f0733[_0x322b3e],_0x7f0733[_0x322b3e-0x1],_0x322b3e-_0x33aba4):_0x16b0ac(_0x7f0733[_0x39766e],_0x7f0733[_0x39766e+0x1>_0x322b3e?_0x322b3e:_0x39766e+0x1],_0x33aba4-_0x39766e);

},'Bezier':function(_0x32028a,_0x2bf19d){
for(var _0x4509ea=0x0,_0x1c55e4=_0x32028a['length']-0x1,_0x4fd91e=Math['pow'],_0x57e99d=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x2471b6=0x0;
_0x2471b6<=_0x1c55e4;
_0x2471b6++)_0x4509ea+=_0x4fd91e(0x1-_0x2bf19d,_0x1c55e4-_0x2471b6)*_0x4fd91e(_0x2bf19d,_0x2471b6)*_0x32028a[_0x2471b6]*_0x57e99d(_0x1c55e4,_0x2471b6);
return _0x4509ea;

},'CatmullRom':function(_0x3b450b,_0x51789a){
var _0x399e09=_0x3b450b['length']-0x1,_0x46cda6=_0x399e09*_0x51789a,_0x2c8c25=Math['floor'](_0x46cda6),_0xdb1025=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x3b450b[0x0]===_0x3b450b[_0x399e09]?(0x0>_0x51789a&&(_0x2c8c25=Math['floor'](_0x46cda6=_0x399e09*(0x1+_0x51789a))),_0xdb1025(_0x3b450b[(_0x2c8c25-0x1+_0x399e09)%_0x399e09],_0x3b450b[_0x2c8c25],_0x3b450b[(_0x2c8c25+0x1)%_0x399e09],_0x3b450b[(_0x2c8c25+0x2)%_0x399e09],_0x46cda6-_0x2c8c25)):0x0>_0x51789a?_0x3b450b[0x0]-(_0xdb1025(_0x3b450b[0x0],_0x3b450b[0x0],_0x3b450b[0x1],_0x3b450b[0x1],-_0x46cda6)-_0x3b450b[0x0]):0x1<_0x51789a?_0x3b450b[_0x399e09]-(_0xdb1025(_0x3b450b[_0x399e09],_0x3b450b[_0x399e09],_0x3b450b[_0x399e09-0x1],_0x3b450b[_0x399e09-0x1],_0x46cda6-_0x399e09)-_0x3b450b[_0x399e09]):_0xdb1025(_0x3b450b[_0x2c8c25?_0x2c8c25-0x1:0x0],_0x3b450b[_0x2c8c25],_0x3b450b[_0x399e09<_0x2c8c25+0x1?_0x399e09:_0x2c8c25+0x1],_0x3b450b[_0x399e09<_0x2c8c25+0x2?_0x399e09:_0x2c8c25+0x2],_0x46cda6-_0x2c8c25);

},'Utils':{
'Linear':function(_0x3934eb,_0x5c9e8f,_0x1b85e5){
return(_0x5c9e8f-_0x3934eb)*_0x1b85e5+_0x3934eb;

},'Bernstein':function(_0x5ce614,_0xba4edf){
var _0x3e629e=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x3e629e(_0x5ce614)/_0x3e629e(_0xba4edf)/_0x3e629e(_0x5ce614-_0xba4edf);

},'Factorial':function(_0x1440cc){
var _0x57bfb8=0x1;
if(_0x1580c0[_0x1440cc])return _0x1580c0[_0x1440cc];
for(var _0x4a46e2=_0x1440cc;
0x1<_0x4a46e2;
_0x4a46e2--)_0x57bfb8*=_0x4a46e2;
return _0x1580c0[_0x1440cc]=_0x57bfb8;

},'CatmullRom':function(_0x2a4ec7,_0x9248d7,_0x405f0e,_0x30ac29,_0x23458d){
_0x2a4ec7=0.5*(_0x405f0e-_0x2a4ec7),_0x30ac29=0.5*(_0x30ac29-_0x9248d7);
var _0x2665bd=_0x23458d*_0x23458d;
return(0x2*_0x9248d7-0x2*_0x405f0e+_0x2a4ec7+_0x30ac29)*_0x23458d*_0x2665bd+(-0x3*_0x9248d7+0x3*_0x405f0e-0x2*_0x2a4ec7-_0x30ac29)*_0x2665bd+_0x2a4ec7*_0x23458d+_0x9248d7;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x115b6d=getQueryVariable('webview');
if(_0x115b6d)switch(_0x115b6d){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x115b6d=getQueryVariable('debug'))switch(_0x115b6d){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x304f72,_0xaad5d7){
this['game']=_0x304f72,this['levels']=[],this['currentLevel']=0x0,this['append'](_0xaad5d7);

},'loadLevel':function(_0x10d103){
for(var _0x40a77d in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x261c8f=ig['domHandler']['getElementById']('#'+_0x40a77d);
ig['domHandler']['hide'](_0x261c8f);

}return this['currentLevel']=_0x10d103,this['game']['loadLevel'](this['levels'][_0x10d103]),!0x0;

},'loadLevelWithoutEntities':function(_0x2c902a){
return this['currentLevel']=_0x2c902a,this['game']['loadLevelWithoutEntities'](this['levels'][_0x2c902a]),!0x0;

},'append':function(_0x4bc502){
return newLevels=[],'object'===typeof _0x4bc502?(_0x4bc502['constructor']===[]['constructor']?newLevels=_0x4bc502:newLevels[0x0]=_0x4bc502,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x4ddb4f){
var _0x4e277c=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x4ddb4f&&(_0x4e277c=i);
return 0x0<=_0x4e277c?this['loadLevel'](_0x4e277c):!0x1;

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

},'isSet':function(_0x2c9b2f){
return null!==this['get'](_0x2c9b2f);

},'initUnset':function(_0xa3ded9,_0xba5884){
null===this['get'](_0xa3ded9)&&this['set'](_0xa3ded9,_0xba5884);

},'get':function(_0x4f5944){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x4f5944));

}catch(_0x500c15){
return window['localStorage']['getItem'](_0x4f5944);

}
},'getInt':function(_0x1f508f){
return~~this['get'](_0x1f508f);

},'getFloat':function(_0x3a1b75){
return parseFloat(this['get'](_0x3a1b75));

},'getBool':function(_0x3180d6){
return!!this['get'](_0x3180d6);

},'key':function(_0x4ec124){
return this['isCapable']()?window['localStorage']['key'](_0x4ec124):null;

},'set':function(_0x108e7b,_0x1d27e1){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x108e7b,JSON['stringify'](_0x1d27e1));

}catch(_0x3f40c5){
console['log'](_0x3f40c5);

}
},'setHighest':function(_0x1d2df9,_0x333abd){
_0x333abd>this['getFloat'](_0x1d2df9)&&this['set'](_0x1d2df9,_0x333abd);

},'remove':function(_0x5a6e67){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x5a6e67);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.fullscreen')['requires']('impact.entity','plugins.handlers.size-handler','plugins.director')['defines'](function(){
ig['Fullscreen']={
'version':'1.0.0','enableFullscreenButton':!0x0,'_isEnabled':'notChecked','isEnabled':function(){
return'notChecked'==this['_isEnabled']&&(this['_isEnabled']=document['fullscreenEnabled']||document['mozFullScreenEnabled']||document['webkitFullscreenEnabled']||document['msFullscreenEnabled']?!0x0:!0x1),this['_isEnabled'];

},'isFullscreen':function(){
return ig['Fullscreen']['isEnabled']()&&(document['fullscreenElement']||document['mozFullScreenElement']||document['webkitFullscreenElement']||document['msFullscreenElement'])?!0x0:!0x1;

},'toggleFullscreen':function(){
ig['Fullscreen']['isFullscreen']()?ig['Fullscreen']['exitFullscreen']():ig['Fullscreen']['requestFullscreen']();
if(ig&&ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3fe0fc){

}
},'requestFullscreen':function(){
var _0x5e76ea=document['documentElement'];
_0x5e76ea['requestFullscreen']?_0x5e76ea['requestFullscreen']():_0x5e76ea['webkitRequestFullscreen']?_0x5e76ea['webkitRequestFullscreen']():_0x5e76ea['mozRequestFullScreen']?_0x5e76ea['mozRequestFullScreen']():_0x5e76ea['msRequestFullscreen']?_0x5e76ea['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x3b1919=ig['Fullscreen']['divs'],_0x5e7efd;
for(_0x5e7efd in _0x3b1919){
var _0x2942f9=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x40f903=ig['domHandler']['getElementById']('#'+_0x5e7efd),_0x3f0a0a=_0x3b1919[_0x5e7efd]['entity_pos_x'],_0x305914=_0x3b1919[_0x5e7efd]['entity_pos_y'],_0x4490db=_0x3b1919[_0x5e7efd]['width'],_0x57a5db=_0x3b1919[_0x5e7efd]['height'],_0x440cca=ig['domHandler']['getElementById']('#canvas'),_0x440cca=ig['domHandler']['getOffsets'](_0x440cca);
ig['domHandler']['css'](_0x40f903,{
'float':'left','position':'absolute','left':Math['floor'](_0x440cca['left']+_0x3f0a0a*_0x2942f9)+'px','top':Math['floor'](_0x440cca['top']+_0x305914*_0x2942f9)+'px','width':Math['floor'](_0x4490db*_0x2942f9)+'px','height':Math['floor'](_0x57a5db*_0x2942f9)+'px','z-index':0x3
}),_0x3b1919[_0x5e7efd]['font-size']&&ig['domHandler']['css'](_0x40f903,{
'font-size':_0x3b1919[_0x5e7efd]['font-size']*_0x2942f9+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x4474ff,_0x121d8b,_0xd01596){
this['parent'](_0x4474ff,_0x121d8b,_0xd01596),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'kill':function(){
this['parent']();

},'destroy':function(){
this['parent']();

},'initSize':function(){
this['size']['x']=this['enterImage']['width'],this['size']['y']=this['enterImage']['height'],this['createClickableLayer'](),this['isReady']=!0x0;

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0x5eb97c=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x5eb97c?(ig['domHandler']['show'](_0x5eb97c),ig['domHandler']['attr'](_0x5eb97c,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x59c5bd,_0x46cd25){
_0x59c5bd=this['pos']['x'],_0x46cd25=this['pos']['y'],this['isReady']&&!(this['prevPos']['x']===_0x59c5bd&&this['prevPos']['y']===_0x46cd25)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['updateDiv'](),this['prevPos']['x']=_0x59c5bd,this['prevPos']['y']=_0x46cd25);

},'repos':function(){
this['pos']['x']-=ig['sizeHandler']['dx'],this['pos']['y']-=ig['sizeHandler']['dy'],this['clickableLayer']&&this['clickableLayer']['update'](this['pos']['x']-ig['game']['screen']['x'],this['pos']['y']-ig['game']['screen']['y']);

},'updateDiv':function(){
var _0x5275fd=ig['domHandler']['getElementById']('#'+this['identifier']);
this['updateCSS'](_0x5275fd);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x50b82f=this['identifier'],_0x3d95d5=this['invisImagePath'],_0x29a32b=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x29a32b,'id',_0x50b82f),ig['domHandler']['attr'](_0x29a32b,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x5064fc=ig['domHandler']['create']('a'),_0x3c8011=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x3c8011,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x3c8011,'src',_0x3d95d5),ig['domHandler']['addEvent'](_0x29a32b,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x5064fc,_0x3c8011),ig['domHandler']['appendChild'](_0x29a32b,_0x5064fc),ig['domHandler']['appendToBody'](_0x29a32b),ig['Fullscreen']['divs'][_0x50b82f]={

},ig['Fullscreen']['divs'][_0x50b82f]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x50b82f]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x50b82f]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x50b82f]['entity_pos_y']=this['pos']['y'],this['updateCSS'](_0x29a32b);

},'updateCSS':function(_0x5c80c8){
var _0x48865d=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x47091f=ig['domHandler']['getElementById']('#canvas'),_0x47091f=ig['domHandler']['getOffsets'](_0x47091f);
ig['domHandler']['css'](_0x5c80c8,{
'float':'left','position':'absolute','left':Math['floor'](_0x47091f['left']+this['pos']['x']*_0x48865d)+'px','top':Math['floor'](_0x47091f['top']+this['pos']['y']*_0x48865d)+'px','width':Math['floor'](this['size']['x']*_0x48865d)+'px','height':Math['floor'](this['size']['y']*_0x48865d)+'px','z-index':0x3
});

}
});

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0xfe23fd,_0x12ea1f,_0x755c05){
switch(_0x755c05){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0xfe23fd,_0x12ea1f);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0xfe23fd,_0x12ea1f);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0xfe23fd,_0x12ea1f);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0xfe23fd,_0x12ea1f);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0xfe23fd,_0x12ea1f);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0xfe23fd,_0x12ea1f);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0xfe23fd,_0x12ea1f);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0xfe23fd,_0x12ea1f);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0xfe23fd,_0x12ea1f);
default:return this['toAnchorDefault'](_0xfe23fd,_0x12ea1f);

}
},'toAnchorDefault':function(_0x4e2376,_0x1f4ac6){
return{
'x':_0x4e2376+(this['width']-this['originalWidth'])/0x2,'y':_0x1f4ac6+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x24ae3c,_0x2aae19){
return{
'x':_0x24ae3c+this['halfWidth'],'y':_0x2aae19+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x2f908b,_0x529b0c){
return{
'x':_0x2f908b,'y':_0x529b0c+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x214b04,_0x1251f8){
return{
'x':_0x214b04+this['halfWidth'],'y':_0x1251f8
};

},'toAnchorRightMiddle':function(_0x52d59c,_0x451fdc){
return{
'x':_0x52d59c+this['width'],'y':_0x451fdc+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x55c880,_0x7c8fdf){
return{
'x':_0x55c880+this['halfWidth'],'y':_0x7c8fdf+this['height']
};

},'toAnchorTopLeft':function(_0x3333a7,_0x212746){
return{
'x':_0x3333a7,'y':_0x212746
};

},'toAnchorBottomLeft':function(_0x443c06,_0x3679a7){
return{
'x':_0x443c06,'y':_0x3679a7+this['height']
};

},'toAnchorTopRight':function(_0x1122d1,_0x508588){
return{
'x':_0x1122d1+this['width'],'y':_0x508588
};

},'toAnchorBottomRight':function(_0x1eded3,_0x4ce83c){
return{
'x':_0x1eded3+this['width'],'y':_0x4ce83c+this['height']
};

},'drawScaledImage':function(_0x22fd41,_0x14aa83,_0xafc068,_0x2bdf50,_0x8ea944,_0x55cdda,_0x3211bf){
_0x55cdda||(_0x55cdda=0x0),_0x3211bf||(_0x3211bf=0x0);
var _0x58ef57=ig['system']['context'];
_0x58ef57['save'](),_0x58ef57['translate'](_0x14aa83,_0xafc068),(0x1!=_0x2bdf50||0x1!=_0x8ea944)&&_0x58ef57['scale'](_0x2bdf50,_0x8ea944),_0x22fd41['draw'](-_0x22fd41['width']*_0x55cdda,-_0x22fd41['height']*_0x3211bf),_0x58ef57['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
ig['SizeHandler']['inject']({
'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0x499e60=window['innerWidth'],_0x47428e=window['innerHeight'],_0x901c75=_0x499e60/_0x47428e,_0x5a51a2=this['originalResolution']['x']/this['originalResolution']['y'],_0x16c2d4=0x0,_0x2d4ff5=0x0;
this['windowSize']=new Vector2(_0x499e60,_0x47428e),_0x901c75<_0x5a51a2?(_0x16c2d4=this['originalResolution']['x'],_0x2d4ff5=_0x16c2d4/_0x901c75,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x2d4ff5/this['originalResolution']['y']):(_0x2d4ff5=this['originalResolution']['y'],_0x16c2d4=_0x2d4ff5*_0x901c75,ig['responsive']['scaleX']=_0x16c2d4/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0x499e60/_0x16c2d4,_0x47428e/_0x2d4ff5),this['desktop']['actualResolution']=new Vector2(_0x16c2d4,_0x2d4ff5),this['mobile']['actualResolution']=new Vector2(_0x16c2d4,_0x2d4ff5),this['desktop']['actualSize']=new Vector2(_0x499e60,_0x47428e),this['mobile']['actualSize']=new Vector2(_0x499e60,_0x47428e),ig['responsive']['width']=_0x16c2d4,ig['responsive']['height']=_0x2d4ff5,ig['responsive']['halfWidth']=_0x16c2d4/0x2,ig['responsive']['halfHeight']=_0x2d4ff5/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']),ig['system']&&(this['dx']=(ig['system']['width']-_0x16c2d4)/0x2,this['dy']=(ig['system']['height']-_0x2d4ff5)/0x2),this['canvasPosCal']();

},'canvasPosCal':function(){
if(ig['game'])for(var _0x1b2454=0x0,_0xeba0e=ig['game']['entities']['length'];
_0x1b2454<_0xeba0e;
_0x1b2454++){
var _0x194c12=ig['game']['entities'][_0x1b2454];
_0x194c12&&'function'===typeof _0x194c12['repos']&&_0x194c12['repos']();

}
},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x1ec4b6=0x0;
_0x1ec4b6<this['coreDivsToResize']['length'];
_0x1ec4b6++){
var _0x168ab5=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x1ec4b6]),_0x10860e=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x373d41=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x10860e&&(_0x10860e=0x0),0x0>_0x373d41&&(_0x373d41=0x0),ig['domHandler']['resizeOffset'](_0x168ab5,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x10860e,_0x373d41);

}for(var _0xfaa3d1 in this['adsToResize'])_0x1ec4b6=ig['domHandler']['getElementById']('#'+_0xfaa3d1),_0x168ab5=ig['domHandler']['getElementById']('#'+_0xfaa3d1+'-Box'),_0x10860e=(window['innerWidth']-this['adsToResize'][_0xfaa3d1]['box-width'])/0x2+'px',_0x373d41=(window['innerHeight']-this['adsToResize'][_0xfaa3d1]['box-height'])/0x2+'px',_0x1ec4b6&&ig['domHandler']['css'](_0x1ec4b6,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x168ab5&&ig['domHandler']['css'](_0x168ab5,{
'left':_0x10860e,'top':_0x373d41
});
_0x1ec4b6=ig['domHandler']['getElementById']('#canvas'),_0x168ab5=ig['domHandler']['getOffsets'](_0x1ec4b6),_0x1ec4b6=_0x168ab5['left'],_0x168ab5=_0x168ab5['top'],_0x10860e=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0xfaa3d1 in this['dynamicClickableEntityDivs'])_0x373d41=ig['domHandler']['getElementById']('#'+_0xfaa3d1),ig['domHandler']['css'](_0x373d41,{
'float':'left','position':'absolute','left':Math['floor'](_0x1ec4b6+this['dynamicClickableEntityDivs'][_0xfaa3d1]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x168ab5+this['dynamicClickableEntityDivs'][_0xfaa3d1]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0xfaa3d1]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0xfaa3d1]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0xfaa3d1]['font-size']&&ig['domHandler']['css'](_0x373d41,{
'font-size':this['dynamicClickableEntityDivs'][_0xfaa3d1]['font-size']*_0x10860e+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize'](),ig['game']&&(ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x255c58=window['innerWidth'],_0x56e154=window['innerHeight'],_0x1c6ba9=_0x255c58/_0x56e154,_0x161aab=ig['responsive']['originalWidth'],_0x12b97b=ig['responsive']['originalHeight'],_0x59573b=_0x161aab/_0x12b97b,_0x5daf67=Math['max'](_0x161aab,_0x12b97b);
ig['ua']['mobile']&&(_0x5daf67=0x280),minSize=Math['min'](_0x161aab,_0x12b97b),_0x1c6ba9>_0x59573b?(_0x56e154>_0x12b97b&&(_0x56e154=_0x12b97b),_0x255c58=Math['floor'](window['innerWidth']/window['innerHeight']*_0x56e154),_0x255c58>_0x5daf67&&(_0x255c58=_0x5daf67),_0x56e154=Math['floor'](window['innerHeight']/window['innerWidth']*_0x255c58)):(_0x255c58>_0x161aab&&(_0x255c58=_0x161aab),_0x56e154=Math['floor'](window['innerHeight']/window['innerWidth']*_0x255c58),_0x56e154>_0x5daf67&&(_0x56e154=_0x5daf67),_0x255c58=Math['floor'](window['innerWidth']/window['innerHeight']*_0x56e154)),_0x161aab=_0x1c6ba9=0x1,window['innerWidth']>_0x5daf67&&(_0x1c6ba9=window['innerWidth']/_0x5daf67),window['innerHeight']>_0x5daf67&&(_0x161aab=window['innerHeight']/_0x5daf67),wgl['system']['engine']['setSize'](_0x255c58,_0x56e154),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x1c6ba9,_0x161aab)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0x5daf67&&(ig['gameScene']['zoomFactor']=_0x5daf67/minSize),ig['wglW']=_0x255c58,ig['wglH']=_0x56e154,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0x3ab4d8,_0x2c7b4b,_0x31abdf){
this['parent'](_0x3ab4d8,_0x2c7b4b,_0x31abdf),_0x31abdf['anchorType']||(this['anchorType']='none'),this['anchoredPositionX']=_0x3ab4d8,this['anchoredPositionY']=_0x2c7b4b;

},'setAnchoredPosition':function(_0xc12e64,_0x5cfc53,_0x103d67){
_0x103d67||(_0x103d67='default'),this['anchorType']=_0x103d67,this['anchoredPositionX']=_0xc12e64,this['anchoredPositionY']=_0x5cfc53;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x4be989=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x4be989['x'],this['pos']['y']=_0x4be989['y'];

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x6a49b6,_0x10e14a,_0xb1f3b1){
this['parent'](_0x6a49b6,_0x10e14a,_0xb1f3b1),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x6a49b6=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x10e14a=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x6a49b6['chain'](_0x10e14a),_0x6a49b6['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x254509){
for(k in dynamicClickableEntityDivs)if(k==_0x254509)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x2da7db,_0x53f211,_0x3dc2d4){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x2da7db)?(ig['game']['showOverlay']([_0x2da7db]),$('#'+_0x2da7db)['find']('[href]')['attr']('href',_0x53f211)):this['createClickableOutboundLayer'](_0x2da7db,_0x53f211,'media/graphics/misc/invisible.png',_0x3dc2d4));

},'createClickableOutboundLayer':function(_0x4bd4ae,_0x18322e,_0x2c7886,_0xa73a9d){
var _0x1b0967=ig['$new']('div');
_0x1b0967['id']=_0x4bd4ae,document['body']['appendChild'](_0x1b0967),_0x1b0967=$('#'+_0x1b0967['id']),_0x1b0967['css']('float','left'),_0x1b0967['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x1411d5=window['innerHeight']/mobileHeight,_0x475799=window['innerWidth']/mobileWidth;
_0x1b0967['css']('left',this['pos']['x']*_0x475799),_0x1b0967['css']('top',this['pos']['y']*_0x1411d5),_0x1b0967['css']('width',this['size']['x']*_0x475799),_0x1b0967['css']('height',this['size']['y']*_0x1411d5);

}else _0x1411d5=w/0x2-destW/0x2,_0x475799=h/0x2-destH/0x2,console['log'](_0x1411d5,_0x475799),_0x1b0967['css']('left',_0x1411d5+this['pos']['x']*multiplier),_0x1b0967['css']('top',_0x475799+this['pos']['y']*multiplier),_0x1b0967['css']('width',this['size']['x']*multiplier),_0x1b0967['css']('height',this['size']['y']*multiplier);
_0xa73a9d?_0x1b0967['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x18322e+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x2c7886+'\x27></a>'):_0x1b0967['html']('<a\x20href=\x27'+_0x18322e+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x2c7886+'\x27></a>'),dynamicClickableEntityDivs[_0x4bd4ae]={

},dynamicClickableEntityDivs[_0x4bd4ae]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x4bd4ae]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x4bd4ae]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x4bd4ae]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x2be193,_0x14a0e2,_0x4df043){
this['parent'](_0x2be193,_0x14a0e2,_0x4df043),!ig['global']['wm']&&!isNaN(_0x4df043['zIndex'])&&(this['zIndex']=_0x4df043['zIndex']),this['_parent']&&(this['zIndex']=this['_parent']['zIndex']+0xa),this['zIndex']=this['btnZIndex']||this['zIndex'],this['btnImage']&&(this['size']={
'x':this['btnImage']['width'],'y':this['btnImage']['height']
},this['animSheet']=new ig['AnimationSheet'](this['btnImage']['path'],this['size']['x'],this['size']['y']),this['addAnim']('idle',0x1,[0x0],!0x0));

},'draw':function(){
this['currentAnim']['draw'](this['pos']['x'],this['pos']['y']);

},'clicked':function(){
!this['_isTweening']&&!this['disable']&&(ig['soundHandler']['sfxPlayer']['play']('click'),this['onClicked']?this['onClicked']():'');

},'clicking':function(){

},'released':function(){
this['_isTweening']||this['disable']||(this['onReleased']?this['onReleased']():'');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x266e0c){
this['pos']=new Vector2(_0x266e0c['pos']['x'],_0x266e0c['pos']['y']),this['size']=new Vector2(_0x266e0c['size']['x'],_0x266e0c['size']['y']);
var _0x4f3a5d='more-games',_0x3aaef0='https://example.invalid',_0x2eadaa=!0x1;
_0x266e0c['div_layer_name']&&(_0x4f3a5d=_0x266e0c['div_layer_name']),_0x266e0c['link']&&(_0x3aaef0=_0x266e0c['link']),_0x266e0c['newWindow']&&(_0x2eadaa=_0x266e0c['newWindow']),this['createClickableLayer'](_0x4f3a5d,_0x3aaef0,_0x2eadaa);

},'createClickableLayer':function(_0x5bfa70,_0x2ae557,_0xe2e1e4){
this['identifier']=_0x5bfa70;
var _0x5b4e02=ig['domHandler']['getElementById']('#'+_0x5bfa70);
_0x5b4e02?(ig['domHandler']['show'](_0x5b4e02),ig['domHandler']['attr'](_0x5b4e02,'href',_0x2ae557)):this['createClickableOutboundLayer'](_0x5bfa70,_0x2ae557,this['invisImagePath'],_0xe2e1e4);

},'update':function(_0x212e9f,_0x23722c){
this['pos']['x']===_0x212e9f&&this['pos']['y']===_0x23722c||(this['pos']['x']=_0x212e9f,this['pos']['y']=_0x23722c,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'createClickableOutboundLayer':function(_0x5bca3c,_0xa3be02,_0x124119,_0x456603){
var _0x8b1a77=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x8b1a77,'id',_0x5bca3c);
var _0x3bcc9f=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x8b1a77,'mousedown',function(_0x1d8351){
_0x1d8351['preventDefault']();

}),_0x456603?(ig['domHandler']['attr'](_0x3bcc9f,'href',_0xa3be02),ig['domHandler']['attr'](_0x3bcc9f,'target','_blank')):ig['domHandler']['attr'](_0x3bcc9f,'href',_0xa3be02),_0xa3be02=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0xa3be02,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0xa3be02,'src',_0x124119),_0x124119=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x456603=ig['domHandler']['getElementById']('#canvas');
var _0x1c2a8f=ig['domHandler']['getOffsets'](_0x456603);
_0x456603=_0x1c2a8f['left'],_0x1c2a8f=_0x1c2a8f['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag']){
_0x456603=Math['floor'](_0x456603+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px';
var _0x1c2a8f=Math['floor'](_0x1c2a8f+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x513160=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px';
_0x124119=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';

}else _0x456603=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1c2a8f=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x513160=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x124119=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x456603=ig['domHandler']['getElementById']('#canvas'),_0x1c2a8f=ig['domHandler']['getOffsets'](_0x456603),_0x456603=_0x1c2a8f['left'],_0x1c2a8f=_0x1c2a8f['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x456603=Math['floor'](_0x456603+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1c2a8f=Math['floor'](_0x1c2a8f+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x513160=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x124119=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x456603=Math['floor'](_0x456603+this['pos']['x']*_0x124119)+'px',_0x1c2a8f=Math['floor'](_0x1c2a8f+this['pos']['y']*_0x124119)+'px',_0x513160=Math['floor'](this['size']['x']*_0x124119)+'px',_0x124119=Math['floor'](this['size']['y']*_0x124119)+'px');
ig['domHandler']['css'](_0x8b1a77,{
'float':'left','position':'absolute','left':_0x456603,'top':_0x1c2a8f,'width':_0x513160,'height':_0x124119,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x8b1a77,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x3bcc9f,_0xa3be02),ig['domHandler']['appendChild'](_0x8b1a77,_0x3bcc9f),ig['domHandler']['appendToBody'](_0x8b1a77),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5bca3c]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5bca3c]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5bca3c]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5bca3c]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5bca3c]['entity_pos_y']=this['pos']['y'],this['updateCSS'](_0x8b1a77);

},'updateCSS':function(_0x3be246){
var _0x302c1b=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x1952af=ig['domHandler']['getElementById']('#canvas'),_0x1952af=ig['domHandler']['getOffsets'](_0x1952af);
ig['domHandler']['css'](_0x3be246,{
'float':'left','position':'absolute','left':Math['floor'](_0x1952af['left']+this['pos']['x']*_0x302c1b)+'px','top':Math['floor'](_0x1952af['top']+this['pos']['y']*_0x302c1b)+'px','width':Math['floor'](this['size']['x']*_0x302c1b)+'px','height':Math['floor'](this['size']['y']*_0x302c1b)+'px','z-index':0x3
});

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x1e9c78,_0x198fc4,_0x61103a){
this['parent'](_0x1e9c78,_0x198fc4,_0x61103a);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x61103a&&_0x61103a['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x61103a['div_layer_name']?_0x61103a['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x1a8738=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x1a8738);

},'hide':function(){
var _0x1a4f6a=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x1a4f6a);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x593a89,_0x3d2cc8,_0xe46c01){
this['parent'](_0x593a89,_0x3d2cc8,_0xe46c01);
if(_0xe46c01)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x593a89=_0xe46c01['div_layer_name'],console['log']('settings.centralize:',_0xe46c01['centralize']),_0xe46c01['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x593a89='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x593a89,'centralize':centralize
});

}catch(_0x1f4713){
console['log'](_0x1f4713);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/game/menu/more-games.png',0xe2,0xf6),'size':{
'x':0xe2,'y':0xf6
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0xbab00f,_0x487c42,_0x45724a){
this['parent'](_0xbab00f,_0x487c42,_0x45724a),ig['global']['wm']||(this['div_layer_name']=_0x45724a['div_layer_name']?_0x45724a['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this),this['repos']()):this['kill']());

},'update':function(){
this['parent'](),this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0x497ba6=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x497ba6&&ig['domHandler']['show'](_0x497ba6);

},'hide':function(){
var _0x17f625=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x17f625&&ig['domHandler']['hide'](_0x17f625);

},'repos':function(){
this['pos']['x']-=ig['sizeHandler']['dx'],this['pos']['y']-=ig['sizeHandler']['dy'],this['clickableLayer']&&this['clickableLayer']['update'](this['pos']['x']-ig['game']['screen']['x'],this['pos']['y']-ig['game']['screen']['y']);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x3fbfb0){
this['objectArray']['push'](_0x3fbfb0);

},'clickObject':function(_0x526023){
this['isFirstPressed']&&'function'==typeof _0x526023['clicked']&&(_0x526023['clicked'](),this['addToClickedObjectList'](_0x526023)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x526023['clicking']&&_0x526023['clicking'](),this['isReleased']&&'function'==typeof _0x526023['released']&&(_0x526023['released'](),this['removeFromClickedObjectList'](_0x526023));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x150a9f=null,_0x1d3c8a=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x1d3c8a&&(_0x1d3c8a=this['objectArray'][a]['zIndex'],_0x150a9f=this['objectArray'][a]);
if(null!=_0x150a9f)null!=this['hoveringItem']?this['hoveringItem']!=_0x150a9f&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x150a9f['over']&&_0x150a9f['over']()):'function'==typeof _0x150a9f['over']&&_0x150a9f['over'](),this['hoveringItem']=_0x150a9f,this['clickObject'](_0x150a9f),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x150a9f=0x0;
_0x150a9f<this['clickedObjectList']['length'];
_0x150a9f++)_0x1d3c8a=this['clickedObjectList'][_0x150a9f],'function'==typeof _0x1d3c8a['releasedOutside']&&_0x1d3c8a['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x2a096c){
this['clickedObjectList']['push'](_0x2a096c);

},'removeFromClickedObjectList':function(_0x490932){
for(var _0x47d9d1=[],_0x330f82=0x0;
_0x330f82<this['clickedObjectList']['length'];
_0x330f82++){
var _0x29169b=this['clickedObjectList'][_0x330f82];
_0x29169b!=_0x490932&&_0x47d9d1['push'](_0x29169b);

}this['clickedObjectList']=_0x47d9d1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x5b81a4,_0x5e6160,_0xfc778e){
this['parent'](_0x5b81a4,_0x5e6160,_0xfc778e);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x566a30,_0x51b6c2,_0x392878){
this['parent'](_0x566a30,_0x51b6c2,_0x392878),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x2d80d8){
for(k in dynamicClickableEntityDivs)if(k==_0x2d80d8)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x57624b,_0xe00297,_0x53f221){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x57624b)?(ig['game']['showOverlay']([_0x57624b]),$('#'+_0x57624b)['find']('[href]')['attr']('href',_0xe00297)):this['createClickableOutboundLayer'](_0x57624b,_0xe00297,'media/graphics/misc/invisible.png',_0x53f221));

},'createClickableOutboundLayer':function(_0x294fca,_0x475ad8,_0x44a24f,_0x30f41b){
var _0xc2cf52=ig['$new']('div');
_0xc2cf52['id']=_0x294fca,document['body']['appendChild'](_0xc2cf52),$('#'+_0xc2cf52['id'])['css']('float','left'),$('#'+_0xc2cf52['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0xc2cf52['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0xc2cf52['id'])['css']('position','absolute');
var _0x341a97=w/0x2-destW/0x2,_0x57d474=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0xc2cf52['id'])['css']('left',this['pos']['x']),$('#'+_0xc2cf52['id'])['css']('top',this['pos']['y'])):($('#'+_0xc2cf52['id'])['css']('left',_0x341a97+this['pos']['x']*multiplier),$('#'+_0xc2cf52['id'])['css']('top',_0x57d474+this['pos']['y']*multiplier)),_0x30f41b?$('#'+_0xc2cf52['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x475ad8+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x44a24f+'\x27></a>'):$('#'+_0xc2cf52['id'])['html']('<a\x20href=\x27'+_0x475ad8+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x44a24f+'\x27></a>'),dynamicClickableEntityDivs[_0x294fca]={

},dynamicClickableEntityDivs[_0x294fca]['width']=$('#'+_0xc2cf52['id'])['width'](),dynamicClickableEntityDivs[_0x294fca]['height']=$('#'+_0xc2cf52['id'])['height'](),dynamicClickableEntityDivs[_0x294fca]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x294fca]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x17d249=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x17d249['length'];
i++)_0x17d249[i]!=this&&(_0x17d249[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x347a4c=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x347a4c['length'];
i++)_0x347a4c[i]!=this&&(_0x347a4c[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x5bbad9,_0x4c26b5,_0x43886c){
this['parent'](_0x5bbad9,_0x4c26b5,_0x43886c),console['log']('Opening\x20v1.0.4'),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['logoCacheSize']=Math['round'](0x2*logoSize),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0x28db93,_0x4e971c,_0x16eb0c,_0x99a131,_0x59ee7b){
return _0x28db93={
'x':_0x4e971c,'y':_0x16eb0c,'width':_0x99a131,'height':_0x59ee7b,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x28db93
},this['objects']['push'](_0x28db93),_0x28db93;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x2649f8=ig['system']['tick'];
_0x2649f8>0x1/0x3c&&(_0x2649f8=0x1/0x3c),this['updateLocalTween'](_0x2649f8),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2288aa){

}
},'addLocalDelayedCall':function(_0x4a8885,_0x302c4b){
this['addLocalTweenTo'](null,{

},_0x4a8885,this['easeNone'],0x0,_0x302c4b);

},'addLocalTweenTo':function(_0x1a4f6e,_0x9608aa,_0x307347,_0x2f8535,_0x1a84a1,_0x3318a7){
'undefined'==typeof _0x1a84a1&&(_0x1a84a1=0x0),'undefined'==typeof _0x2f8535&&(_0x2f8535=this['easeNone']),'undefined'==typeof _0x3318a7&&(_0x3318a7=null),_0x307347={
'obj':_0x1a4f6e,'endProperties':_0x9608aa,'duration':_0x307347,'easing':_0x2f8535,'delay':_0x1a84a1,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x3318a7
};
for(var _0x28adaa in _0x9608aa)Object['hasOwnProperty']['call'](_0x9608aa,_0x28adaa)&&(_0x307347['startProperties'][_0x28adaa]=_0x1a4f6e[_0x28adaa],_0x307347['deltaProperties'][_0x28adaa]=_0x9608aa[_0x28adaa]-_0x1a4f6e[_0x28adaa]);
this['localTweens']['push'](_0x307347);

},'updateLocalTween':function(_0x37d452){
for(var _0x3745b3=0x0;
_0x3745b3<this['localTweens']['length'];
_0x3745b3++){
var _0x389192=this['localTweens'][_0x3745b3];
if(0x0<_0x389192['delay'])_0x389192['delay']-=_0x37d452;
else{
_0x389192['elapsed']+=_0x37d452;
for(var _0x41e387 in _0x389192['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x389192['deltaProperties'],_0x41e387)){
var _0x5d1ed4=_0x389192['deltaProperties'][_0x41e387],_0x1fa84b=_0x389192['startProperties'][_0x41e387],_0x2e1c24=_0x389192['easing'],_0x2dc07a=_0x389192['elapsed']/_0x389192['duration'];
0x1<_0x2dc07a&&(_0x2dc07a=0x1),_0x2dc07a=_0x2e1c24(_0x2dc07a),_0x389192['obj'][_0x41e387]=_0x1fa84b+_0x5d1ed4*_0x2dc07a;

}if(_0x389192['elapsed']>=_0x389192['duration']&&(this['localTweens']['splice'](_0x3745b3,0x1),_0x3745b3--,_0x389192['onComplete']))_0x389192['onComplete']();

}
}
},'quadOut':function(_0xc396c4){
return-_0xc396c4*(_0xc396c4-0x2);

},'quartOut':function(_0x1969bd){
return-(--_0x1969bd*_0x1969bd*_0x1969bd*_0x1969bd-0x1);

},'backOut':function(_0x3a5674){
return(_0x3a5674-=0x1)*_0x3a5674*(2.70158*_0x3a5674+1.70158)+0x1;

},'easeNone':function(_0x52e5bf){
return _0x52e5bf;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x298ea8=ig['system']['context'];
_0x298ea8['fillStyle']='#ffffff',_0x298ea8['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x298ea8=0x0;
_0x298ea8<this['objects']['length'];
_0x298ea8++){
var _0x38d59a=this['objects'][_0x298ea8];
0x1<_0x38d59a['alpha']&&(_0x38d59a['alpha']=0x1);
if(0x0!=_0x38d59a['scaleX']&&0x0!=_0x38d59a['scaleY']&&0x0<_0x38d59a['alpha'])this[_0x38d59a['drawFunctionName']](_0x38d59a);

}
}
},'drawLogoShield':function(_0x366ca5){
if(!this['logoCanvas']){
this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=this['logoCacheSize'],this['logoCanvas']['height']=this['logoCacheSize'];
var _0x23934d=this['logoCanvas']['getContext']('2d'),_0x2d32ca=this['logoCacheSize'],_0x502f7f=this['logoCacheSize'],_0x3abc61=0x0,_0x3949da=0x0;
_0x23934d['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x23934d['save'](),_0x23934d['fillStyle']='#e35026',_0x23934d['beginPath'](),_0x23934d['moveTo'](_0x3abc61+0.06*_0x2d32ca,_0x3949da),_0x23934d['lineTo'](_0x3abc61+0.94*_0x2d32ca,_0x3949da),_0x23934d['lineTo'](_0x3abc61+0.86*_0x2d32ca,_0x3949da+0.89*_0x502f7f),_0x23934d['lineTo'](_0x3abc61+0.5*_0x2d32ca,_0x3949da+_0x502f7f),_0x23934d['lineTo'](_0x3abc61+0.14*_0x2d32ca,_0x3949da+0.89*_0x502f7f),_0x23934d['closePath'](),_0x23934d['fill'](),_0x23934d['fillStyle']='#ee652b',_0x23934d['beginPath'](),_0x23934d['moveTo'](_0x3abc61+0.5*_0x2d32ca,_0x3949da+0.07*_0x502f7f),_0x23934d['lineTo'](_0x3abc61+0.86*_0x2d32ca,_0x3949da+0.07*_0x502f7f),_0x23934d['lineTo'](_0x3abc61+0.79*_0x2d32ca,_0x3949da+0.84*_0x502f7f),_0x23934d['lineTo'](_0x3abc61+0.5*_0x2d32ca,_0x3949da+0.92*_0x502f7f),_0x23934d['closePath'](),_0x23934d['fill'](),_0x23934d['restore']();

}_0x2d32ca=_0x366ca5['width']*_0x366ca5['scaleX'],_0x502f7f=_0x366ca5['height']*_0x366ca5['scaleY'],_0x3abc61=ig['system']['width']/0x2+_0x366ca5['x']-_0x2d32ca/0x2,_0x3949da=ig['system']['height']/0x2+_0x366ca5['y']-_0x502f7f/0x2,_0x23934d=ig['system']['context'],_0x23934d['globalAlpha']=_0x366ca5['alpha'],_0x23934d['drawImage'](this['logoCanvas'],0x0,0x0,this['logoCacheSize'],this['logoCacheSize'],_0x3abc61,_0x3949da,_0x2d32ca,_0x502f7f),_0x23934d['globalAlpha']=0x1;

},'drawLetterM':function(_0x98fe8d){
if(!this['mCanvas']){
this['mCanvas']=ig['$new']('canvas'),this['mCanvas']['width']=this['logoCacheSize'],this['mCanvas']['height']=this['logoCacheSize'];
var _0x3c1173=this['mCanvas']['getContext']('2d'),_0x2317c2=this['logoCacheSize'],_0x2eb296=this['logoCacheSize'],_0x13698c=0x0,_0x30d31a=0x0;
_0x3c1173['save'](),_0x3c1173['fillStyle']='#ffffff',_0x3c1173['beginPath'](),_0x3c1173['moveTo'](_0x13698c+0.25*_0x2317c2,_0x30d31a+0.2*_0x2eb296),_0x3c1173['lineTo'](_0x13698c+0.4*_0x2317c2,_0x30d31a+0.2*_0x2eb296),_0x3c1173['lineTo'](_0x13698c+0.5*_0x2317c2,_0x30d31a+0.37*_0x2eb296),_0x3c1173['lineTo'](_0x13698c+0.6*_0x2317c2,_0x30d31a+0.2*_0x2eb296),_0x3c1173['lineTo'](_0x13698c+0.75*_0x2317c2,_0x30d31a+0.2*_0x2eb296),_0x3c1173['lineTo'](_0x13698c+0.75*_0x2317c2,_0x30d31a+0.7*_0x2eb296),_0x3c1173['lineTo'](_0x13698c+0.6*_0x2317c2,_0x30d31a+0.7*_0x2eb296),_0x3c1173['lineTo'](_0x13698c+0.6*_0x2317c2,_0x30d31a+0.45*_0x2eb296),_0x3c1173['lineTo'](_0x13698c+0.5*_0x2317c2,_0x30d31a+0.63*_0x2eb296),_0x3c1173['lineTo'](_0x13698c+0.4*_0x2317c2,_0x30d31a+0.45*_0x2eb296),_0x3c1173['lineTo'](_0x13698c+0.4*_0x2317c2,_0x30d31a+0.7*_0x2eb296),_0x3c1173['lineTo'](_0x13698c+0.25*_0x2317c2,_0x30d31a+0.7*_0x2eb296),_0x3c1173['closePath'](),_0x3c1173['fill'](),_0x3c1173['restore']();

}_0x3c1173=ig['system']['context'],_0x2317c2=_0x98fe8d['width']*_0x98fe8d['scaleX'],_0x2eb296=_0x98fe8d['height']*_0x98fe8d['scaleY'],_0x13698c=ig['system']['width']/0x2+_0x98fe8d['x']-_0x2317c2/0x2,_0x30d31a=ig['system']['height']/0x2+_0x98fe8d['y']-_0x2eb296/0x2,_0x3c1173['globalAlpha']=_0x98fe8d['alpha'],_0x3c1173['drawImage'](this['mCanvas'],0x0,0x0,this['logoCacheSize'],this['logoCacheSize'],_0x13698c,_0x30d31a,_0x2317c2,_0x2eb296),_0x3c1173['globalAlpha']=0x1;

},'drawText':function(_0x227399){
if(ig['splashLogoFontLoaded']){
var _0x4810a9=ig['system']['context'],_0x2979fa=_0x227399['height']*_0x227399['scaleY'],_0x403b51=ig['system']['width']/0x2+_0x227399['x'],_0x5242d1=ig['system']['height']/0x2+_0x227399['y'];
_0x4810a9['save'](),_0x4810a9['globalAlpha']=_0x227399['alpha'],_0x227399=Math['round'](0x73/0x98*_0x2979fa);
var _0x79b451=Math['round'](0x3e/0x98*_0x2979fa);
_0x4810a9['textAlign']='left',_0x4810a9['fillStyle']='#316198',_0x4810a9['font']=_0x227399+'px\x20logofont',_0x4810a9_0x4810a9['font']=_0x79b451+'px\x20logofont',_0x4810a9['fillText']('HTML5\x20gaming\x20solutions',_0x403b51-0.02*_0x79b451,_0x5242d1+_0x2979fa-0.1*_0x79b451),_0x4810a9['globalAlpha']=0x1,_0x4810a9['restore']();

}
},'drawCover':function(_0x1cb05f){
var _0xe795b9=ig['system']['context'],_0x7d8546=ig['system']['width']/0x2+_0x1cb05f['x'],_0x345167=ig['system']['height']/0x2+_0x1cb05f['y'];
_0xe795b9['save'](),_0xe795b9['globalAlpha']=_0x1cb05f['alpha'],_0xe795b9['fillStyle']='#ffffff',_0xe795b9['fillRect'](_0x7d8546-ig['system']['width']/0x2,_0x345167-this['logoCacheSize']/0x2,ig['system']['width']/0x2,this['logoCacheSize']),_0xe795b9['globalAlpha']=0x1,_0xe795b9['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0x2fe787=function(_0x47c250,_0x27770d){
document['addEventListener']?_0x47c250['addEventListener']('scroll',_0x27770d,!0x1):_0x47c250['attachEvent']('scroll',_0x27770d);

},_0x2cb1c4=function(_0x22fc89){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x22fc89)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0xc59cf8=function(_0x3c9933,_0xc9be22){
_0x3c9933['a']['style']['cssText']='max-width:none;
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
font:'+_0xc9be22+';
';

},_0x356b62=function(_0x1e1cfc){
var _0x56c92=_0x1e1cfc['a']['offsetWidth'],_0x2189b7=_0x56c92+0x64;
return _0x1e1cfc['f']['style']['width']=_0x2189b7+'px',_0x1e1cfc['c']['scrollLeft']=_0x2189b7,_0x1e1cfc['b']['scrollLeft']=_0x1e1cfc['b']['scrollWidth']+0x64,_0x1e1cfc['g']!==_0x56c92?(_0x1e1cfc['g']=_0x56c92,!0x0):!0x1;

},_0x461689=function(_0x378468,_0x412583){
function _0x59a5a9(){
var _0x381963=_0x10dba5;
_0x356b62(_0x381963)&&_0x381963['a']['parentNode']&&_0x412583(_0x381963['g']);

}var _0x10dba5=_0x378468;
_0x2fe787(_0x378468['b'],_0x59a5a9),_0x2fe787(_0x378468['c'],_0x59a5a9),_0x356b62(_0x378468);

},_0x508980=function(_0x4f0561,_0x1fecad){
var _0x11f2f2=_0x1fecad||{

};
this['family']=_0x4f0561,this['style']=_0x11f2f2['style']||'normal',this['weight']=_0x11f2f2['weight']||'normal',this['stretch']=_0x11f2f2['stretch']||'normal';

},_0x3fad02=function(){
return null===_0x493272&&(_0x493272=!!document['fonts']),_0x493272;

},_0x36b7ee=function(){
if(null===_0x3060f0){
var _0x56e795=document['createElement']('div');
try{
_0x56e795['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x465aa0){

}_0x3060f0=''!==_0x56e795['style']['font'];

}return _0x3060f0;

},_0x90db6=function(_0x4088ac,_0x3ecb69){
return[_0x4088ac['style'],_0x4088ac['weight'],_0x36b7ee()?_0x4088ac['stretch']:'','100px',_0x3ecb69]['join']('\x20');

},_0x5d7ec7=null,_0x5c3f28=null,_0x3060f0=null,_0x493272=null;
_0x508980['prototype']['load']=function(_0xf48aa7,_0x82cfed){
var _0x90bdea=this,_0x58cc3a=_0xf48aa7||'BESbswy',_0x3f8b83=0x0,_0x4dfd61=_0x82cfed||0xbb8,_0x40a546=new Date()['getTime']();
return new Promise(function(_0x4e980c,_0x1162ce){
var _0x3649ea;
if(_0x3649ea=_0x3fad02())null===_0x5c3f28&&(_0x3fad02()&&/Apple/['test'](window['navigator']['vendor'])?(_0x3649ea=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x5c3f28=!!_0x3649ea&&0x25b>parseInt(_0x3649ea[0x1],0xa)):_0x5c3f28=!0x1),_0x3649ea=!_0x5c3f28;
if(_0x3649ea){
_0x3649ea=new Promise(function(_0x546c6f,_0x437c23){
function _0xb7a425(){
new Date()['getTime']()-_0x40a546>=_0x4dfd61?_0x437c23(Error(''+_0x4dfd61+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x90db6(_0x90bdea,'\x22'+_0x90bdea['family']+'\x22'),_0x58cc3a)['then'](function(_0x411e58){
0x1<=_0x411e58['length']?_0x546c6f():setTimeout(_0xb7a425,0x19);

},_0x437c23);

}_0xb7a425();

});
var _0x4ea9f3=new Promise(function(_0x470cfe,_0x44ff65){
_0x3f8b83=setTimeout(function(){
_0x44ff65(Error(''+_0x4dfd61+'ms\x20timeout\x20exceeded'));

},_0x4dfd61);

});
Promise['race']([_0x4ea9f3,_0x3649ea])['then'](function(){
clearTimeout(_0x3f8b83),_0x4e980c(_0x90bdea);

},_0x1162ce);

}else{
var _0x2d5879=function(){
function _0xa554c6(){
var _0x51924f;
if(_0x51924f=-0x1!=_0x35ace3&&-0x1!=_0x9413e5||-0x1!=_0x35ace3&&-0x1!=_0x229f25||-0x1!=_0x9413e5&&-0x1!=_0x229f25)(_0x51924f=_0x35ace3!=_0x9413e5&&_0x35ace3!=_0x229f25&&_0x9413e5!=_0x229f25)||(null===_0x5d7ec7&&(_0x51924f=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x5d7ec7=!!_0x51924f&&(0x218>parseInt(_0x51924f[0x1],0xa)||0x218===parseInt(_0x51924f[0x1],0xa)&&0xb>=parseInt(_0x51924f[0x2],0xa))),_0x51924f=_0x5d7ec7&&(_0x35ace3==_0x4923b6&&_0x9413e5==_0x4923b6&&_0x229f25==_0x4923b6||_0x35ace3==_0x407415&&_0x9413e5==_0x407415&&_0x229f25==_0x407415||_0x35ace3==_0x381b5f&&_0x9413e5==_0x381b5f&&_0x229f25==_0x381b5f)),_0x51924f=!_0x51924f;
_0x51924f&&(_0x557a63['parentNode']&&_0x557a63['parentNode']['removeChild'](_0x557a63),clearTimeout(_0x3f8b83),_0x4e980c(_0x90bdea));

}function _0x5f0d41(){
if(new Date()['getTime']()-_0x40a546>=_0x4dfd61)_0x557a63['parentNode']&&_0x557a63['parentNode']['removeChild'](_0x557a63),_0x1162ce(Error(''+_0x4dfd61+'ms\x20timeout\x20exceeded'));
else{
var _0x3ca9f3=document['hidden'];
if(!0x0===_0x3ca9f3||void 0x0===_0x3ca9f3)_0x35ace3=_0x2589d3['a']['offsetWidth'],_0x9413e5=_0x459a36['a']['offsetWidth'],_0x229f25=_0x54951a['a']['offsetWidth'],_0xa554c6();
_0x3f8b83=setTimeout(_0x5f0d41,0x32);

}
}var _0x2589d3=new _0x2cb1c4(_0x58cc3a),_0x459a36=new _0x2cb1c4(_0x58cc3a),_0x54951a=new _0x2cb1c4(_0x58cc3a),_0x35ace3=-0x1,_0x9413e5=-0x1,_0x229f25=-0x1,_0x4923b6=-0x1,_0x407415=-0x1,_0x381b5f=-0x1,_0x557a63=document['createElement']('div');
_0x557a63['dir']='ltr',_0xc59cf8(_0x2589d3,_0x90db6(_0x90bdea,'sans-serif')),_0xc59cf8(_0x459a36,_0x90db6(_0x90bdea,'serif')),_0xc59cf8(_0x54951a,_0x90db6(_0x90bdea,'monospace')),_0x557a63['appendChild'](_0x2589d3['a']),_0x557a63['appendChild'](_0x459a36['a']),_0x557a63['appendChild'](_0x54951a['a']),document['body']['appendChild'](_0x557a63),_0x4923b6=_0x2589d3['a']['offsetWidth'],_0x407415=_0x459a36['a']['offsetWidth'],_0x381b5f=_0x54951a['a']['offsetWidth'],_0x5f0d41(),_0x461689(_0x2589d3,function(_0x52dc6b){
_0x35ace3=_0x52dc6b,_0xa554c6();

}),_0xc59cf8(_0x2589d3,_0x90db6(_0x90bdea,'\x22'+_0x90bdea['family']+'\x22,sans-serif')),_0x461689(_0x459a36,function(_0x4b055c){
_0x9413e5=_0x4b055c,_0xa554c6();

}),_0xc59cf8(_0x459a36,_0x90db6(_0x90bdea,'\x22'+_0x90bdea['family']+'\x22,serif')),_0x461689(_0x54951a,function(_0x46626b){
_0x229f25=_0x46626b,_0xa554c6();

}),_0xc59cf8(_0x54951a,_0x90db6(_0x90bdea,'\x22'+_0x90bdea['family']+'\x22,monospace'));

};
document['body']?_0x2d5879():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x3de801(){
document['removeEventListener']('DOMContentLoaded',_0x3de801),_0x2d5879();

}):document['attachEvent']('onreadystatechange',function _0x1d8209(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x1d8209),_0x2d5879();

});

}
});

},'object'===typeof module?module['exports']=_0x508980:(window['FontFaceObserver']=_0x508980,window['FontFaceObserver']['prototype']['load']=_0x508980['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x508980=document['createElement']('style'),_0x508980['type']='text/css',_0x508980['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x508980),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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

}),ig['baked']=!0x0,ig['module']('game.entities.menu.btn-play')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityBtnPlay=EntityButton['extend']({
'btnPlayImage':new ig['Image']('media/graphics/game/menu/play.png'),'init':function(_0x408585,_0x3d60ab,_0x256756){
_0x256756=_0x256756||{

},_0x256756['btnImage']=this['btnPlayImage'],this['parent'](_0x408585,_0x3d60ab,_0x256756);

},'onClicked':function(){
this['_parent']['goTo']('PLAY\x20GAME');

},'onClicking':function(){

},'onReleased':function(){

},'shakeEffect':function(){
this['_disableShake']||new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':-0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0x0
},0x32)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){

}['bind'](this))['start']();

}['bind'](this))['start']();

}['bind'](this))['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.menu.btn-homesetting')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityBtnHomesetting=EntityButton['extend']({
'btnImage':new ig['Image']('media/graphics/game/menu/home.png'),'init':function(_0x2585bc,_0x588974,_0x350555){
_0x350555=_0x350555||{

},_0x350555['btnImage']=this['btnImage'],this['parent'](_0x2585bc,_0x588974,_0x350555);

},'onClicked':function(){

},'onClicking':function(){

},'onReleased':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.btn-sfx')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityBtnSfx=EntityButton['extend']({
'muted':!0x1,'On':new ig['Image']('media/graphics/game/menu/on.png'),'Off':new ig['Image']('media/graphics/game/menu/off.png'),'init':function(_0x4a3a1b,_0xe71a8f,_0x484105){
_0x484105=_0x484105||{

},_0x484105['btnImage']=this['btnImage'],this['parent'](_0x4a3a1b,_0xe71a8f,_0x484105),this['animSheet']=new ig['AnimationSheet'](this['On']['path'],0x16e,0x87),this['addAnim']('enabled',0x1,[0x0],!0x0),this['animSheet']=new ig['AnimationSheet'](this['Off']['path'],0x16c,0x85),this['addAnim']('disabled',0x1,[0x0],!0x0),this['size']={
'x':this['animSheet']['width'],'y':this['animSheet']['height']
};
if(_0x4a3a1b=localStorage['getItem']('sfx'))this['currentAnim']=(this['muted']=!JSON['parse'](_0x4a3a1b))?this['anims']['disabled']:this['anims']['enabled'];

},'onClicked':function(){
this['shakeEffect'](),this['muted']?(ig['soundHandler']['unmuteSFX'](!0x0),this['muted']=!0x1,this['currentAnim']=this['anims']['enabled'],localStorage['setItem']('sfx',!0x0)):(ig['soundHandler']['muteSFX'](!0x0),this['muted']=!0x0,this['currentAnim']=this['anims']['disabled'],localStorage['setItem']('sfx',!0x1));

},'onClicking':function(){

},'onReleased':function(){

},'shakeEffect':function(){
this['_disableShake']||new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':-0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0x0
},0x32)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){

}['bind'](this))['start']();

}['bind'](this))['start']();

}['bind'](this))['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.btn-bgm')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityBtnBgm=EntityButton['extend']({
'muted':!0x1,'On':new ig['Image']('media/graphics/game/menu/on.png'),'Off':new ig['Image']('media/graphics/game/menu/off.png'),'init':function(_0x47f0ba,_0x5c4d6b,_0xb80a6c){
_0xb80a6c=_0xb80a6c||{

},_0xb80a6c['btnImage']=this['btnImage'],this['parent'](_0x47f0ba,_0x5c4d6b,_0xb80a6c),this['animSheet']=new ig['AnimationSheet'](this['On']['path'],0x16e,0x87),this['addAnim']('enabled',0x1,[0x0],!0x0),this['animSheet']=new ig['AnimationSheet'](this['Off']['path'],0x16c,0x85),this['addAnim']('disabled',0x1,[0x0],!0x0),this['size']={
'x':this['animSheet']['width'],'y':this['animSheet']['height']
};
if(_0x47f0ba=localStorage['getItem']('music'))this['currentAnim']=(this['muted']=!JSON['parse'](_0x47f0ba))?this['anims']['disabled']:this['anims']['enabled'];

},'onClicked':function(){
this['shakeEffect'](),this['muted']?(ig['soundHandler']['unmuteBGM'](!0x0),this['muted']=!0x1,this['currentAnim']=this['anims']['enabled'],localStorage['setItem']('music',!0x0)):(ig['soundHandler']['muteBGM'](!0x0),this['muted']=!0x0,this['currentAnim']=this['anims']['disabled'],localStorage['setItem']('music',!0x1));

},'onClicking':function(){

},'onReleased':function(){

},'shakeEffect':function(){
this['_disableShake']||new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':-0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0x0
},0x32)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){

}['bind'](this))['start']();

}['bind'](this))['start']();

}['bind'](this))['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.menu.panel-settings')['requires']('impact.entity','game.entities.menu.btn-homesetting','game.entities.buttons.btn-sfx','game.entities.buttons.btn-bgm')['defines'](function(){
EntityPanelSettings=ig['Entity']['extend']({
'zIndex':0x1388,'isShow':!0x1,'currentPage':0x0,'gridWidth':0x3,'gridHeight':0x4,'bgImage':new ig['Image']('media/graphics/game/menu/popup.png'),'popupTop':new ig['Image']('media/graphics/game/menu/popup-top.png'),'sound':new ig['Image']('media/graphics/game/menu/volume.png'),'music':new ig['Image']('media/graphics/game/menu/music.png'),'init':function(_0x3cbb33,_0x2c800d,_0x13d9e3){
_0x13d9e3=_0x13d9e3||{

},this['parent'](_0x3cbb33,_0x2c800d,_0x13d9e3),this['size']={
'x':this['bgImage']['width'],'y':this['bgImage']['height']
},this['buttons']={

},this['buttons']['sfx']=ig['game']['spawnEntity'](EntityBtnSfx,-0x384,-0x384,{
'_parent':this
}),this['buttons']['bgm']=ig['game']['spawnEntity'](EntityBtnBgm,-0x384,-0x384,{
'_parent':this
}),this['buttons']['home']=ig['game']['spawnEntity'](EntityBtnHomesetting,-0x384,-0x384,{
'_parent':this,'onClicked':function(){
this['_parent']['goTo']('MENU');

}['bind'](this)
}),ig['game']['sortEntitiesDeferred'](),this['buttons']['sfx']['_disableShake']=!0x0,this['buttons']['bgm']['_disableShake']=!0x0;

},'update':function(){
this['parent'](),this['isShow']&&!this['_tweening']?this['pos']=ig['responsive']['toAnchor'](0x0-this['size']['x']/0x2,0x0-this['size']['y']/0x2,'center-middle'):this['_tweening']||(this['pos']={
'x':0x0,'y':-0x3e7
});
var _0x95e0f8=this['pos']['x']+0.5*this['size']['x'];
this['buttons']['home']['pos']={
'x':_0x95e0f8-this['buttons']['home']['size']['x']/0x2,'y':this['pos']['y']+0.75*this['size']['y']
},this['buttons']['sfx']['pos']={
'x':_0x95e0f8-0x50,'y':this['pos']['y']+0.25*this['size']['y']
},this['buttons']['bgm']['pos']={
'x':_0x95e0f8-0x50,'y':this['pos']['y']+0.5*this['size']['y']
};

},'draw':function(){
this['parent'](),this['pop']&&this['fnDrawRectangle']('black',ig['system']['realWidth'],ig['system']['realHeight'],0x0,0x0,0.8),this['bgImage']['draw'](this['pos']['x'],this['pos']['y']);
var _0x254e68=ig['system']['context'],_0x140fa0,_0x306403;
_0x140fa0=this['pos']['x']+this['size']['x']/0x2-0.5*this['popupTop']['width'],_0x306403=this['pos']['y']-0.3*this['popupTop']['height'],this['popupTop']['draw'](_0x140fa0,_0x306403),_0x254e68['textAlign']='center',_0x254e68['font']='80px\x20appletea',_0x254e68['fillStyle']='white',_0x254e68['textBaseline']='top',_0x254e68['fillText'](_STRINGS['Game']['Settings'],_0x140fa0+0.5*this['popupTop']['width'],_0x306403+0.5*this['popupTop']['height']-0x28+0x5),_0x254e68['save'](),_0x140fa0=this['pos']['x']+0.5*this['size']['x']-0x118,_0x306403=this['pos']['y']+0.25*this['size']['y']-5.5,this['sound']['draw'](_0x140fa0,_0x306403),_0x306403=this['pos']['y']+0.5*this['size']['y']-5.5,this['music']['draw'](_0x140fa0,_0x306403),_0x254e68['restore']();

},'fnDrawRectangle':function(_0x4798ad,_0xcc26e3,_0x242785,_0x2aebd2,_0x1b6517,_0x28b512){
ig['system']['context']['save'](),ig['system']['context']['fillStyle']=_0x4798ad,ig['system']['context']['globalAlpha']=_0x28b512,ig['system']['context']['fillRect'](_0x2aebd2,_0x1b6517,_0xcc26e3,_0x242785),ig['system']['context']['restore']();

},'show':function(){
this['disableButtons'](!0x0),this['pop']=this['_tweening']=!0x0,this['pos']['x']=ig['system']['realWidth']/0x2-this['size']['x']/0x2,this['pos']['y']=-0x3e7;
var _0x1de951={
'x':ig['system']['realWidth']/0x2-this['size']['x']/0x2,'y':ig['system']['realHeight']/0x2-this['size']['y']/0x2
};
this['removeTween']=new ig['TweenDef'](this['pos'])['to'](_0x1de951,0x190)['easing'](ig['Tween']['Easing']['Back']['EaseOut'])['onComplete'](function(){
delete this['_tweening'],this['isShow']=!0x0,this['disableButtons'](!0x1);

}['bind'](this))['start']();

},'hide':function(){
this['disableButtons'](!0x0),this['_tweening']=!0x0,this['pop']=!0x1,this['removeTween']=new ig['TweenDef'](this['pos'])['to']({
'y':-0x3e7
},0x190)['easing'](ig['Tween']['Easing']['Back']['EaseOut'])['onComplete'](function(){
delete this['_tweening'],this['isShow']=!0x1,this['_parent']['disableButtons'](!0x1);

}['bind'](this))['start']();

},'disableButtons':function(_0xa08311){
_0xa08311=_0xa08311||!0x1;
for(var _0x4a4b11 in this['buttons'])this['buttons'][_0x4a4b11]['disable']=_0xa08311;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.menu.btn-settings')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityBtnSettings=EntityButton['extend']({
'btnImage':new ig['Image']('media/graphics/game/menu/settings.png'),'init':function(_0x18b052,_0x313854,_0x52903e){
_0x52903e=_0x52903e||{

},_0x52903e['btnImage']=this['btnImage'],this['parent'](_0x18b052,_0x313854,_0x52903e);

},'onClicked':function(){
this['_parent']['goTo']('SETTINGS');

},'onClicking':function(){

},'onReleased':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.menu.menu')['requires']('impact.entity','game.entities.menu.btn-play','game.entities.menu.panel-settings','game.entities.menu.btn-settings','game.entities.buttons.button-more-games')['defines'](function(){
EntityMenu=ig['Entity']['extend']({
'zIndex':0x1,'bgImg':new ig['Image']('media/graphics/backgrounds/bg1-1.png'),'logoImg':new ig['Image']('media/graphics/game/menu/title.png'),'canvasBg':new ig['Image']('media/graphics/backgrounds/bg1-2.png'),'init':function(_0xfb11c,_0x34325e,_0x195977){
this['parent'](_0xfb11c,_0x34325e,_0x195977),ig['game']['menuControl']=this,this['buttons']={

},this['buttons']['btnPlay']=ig['game']['spawnEntity'](EntityBtnPlay,-0x3e7,-0x3e7,{
'_parent':this
}),this['buttons']['btnSettings']=ig['game']['spawnEntity'](EntityBtnSettings,-0x3e7,-0x3e7,{
'_parent':this
}),_SETTINGS['MoreGames']['Enabled']&&(anchor=ig['responsive']['toAnchor'](0x0-this['buttons']['btnSettings']['size']['x']/0x2+0xfa,0x190,'center-middle'),this['buttons']['btnMore']=ig['game']['spawnEntity'](EntityButtonMoreGames,anchor['x'],anchor['y'],{
'_parent':this
})),this['buttons']['fullScreen']=ig['game']['spawnEntity'](ig['FullscreenButton'],-0x3e7,-0x3e7,{
'enterImage':new ig['Image']('media/graphics/game/menu/zoom-in.png'),'exitImage':new ig['Image']('media/graphics/game/menu/zoom-out.png')
}),this['panelSettings']=ig['game']['spawnEntity'](EntityPanelSettings,0x0,-0x384,{
'_parent':this
}),ig['game']['_menu']=this;

},'update':function(){
this['parent'](),this['buttons']['btnPlay']['pos']=ig['responsive']['toAnchor'](0x0-this['buttons']['btnPlay']['size']['x']/0x2,0x96,'center-middle'),this['buttons']['btnMore']&&(this['buttons']['btnMore']['pos']=ig['responsive']['toAnchor'](0x0-this['buttons']['btnMore']['size']['x']/0x2+0xfa,0x190,'center-middle')),this['buttons']['btnSettings']['pos']=ig['responsive']['toAnchor'](0x0-this['buttons']['btnSettings']['size']['x']/0x2-(null!=this['buttons']['btnMore']?0xfa:0x0),0x0+(null!=this['buttons']['btnMore']?0x190:0x1f4),'center-middle'),this['buttons']['fullScreen']['pos']=ig['responsive']['toAnchor'](0xf,0xf,'top-left');

},'draw':function(){
ig['system']['context']['save']();
var _0x75e59=this['canvasBg']['width'],_0x51bdea=this['canvasBg']['height'];
_0x75e59<ig['responsive']['width']&&(_0x75e59=ig['responsive']['width'],_0x51bdea=ig['responsive']['width']/this['canvasBg']['width']*this['canvasBg']['height']),_0x51bdea<ig['responsive']['height']&&(_0x75e59*=ig['responsive']['height']/_0x51bdea,_0x51bdea=ig['responsive']['height']),ig['system']['context']['save'](),0x438>=ig['system']['realWidth']?ig['system']['context']['drawImage'](this['bgImg']['data'],0.5*ig['system']['realWidth']-this['bgImg']['data']['width'],0x0,0x2*this['bgImg']['data']['width'],ig['system']['realHeight']):ig['system']['context']['drawImage'](this['canvasBg']['data'],(ig['responsive']['width']-_0x75e59)/0x2,(ig['responsive']['height']-_0x51bdea)/0x2,_0x75e59,_0x51bdea),this['logoImg']['draw'](0.5*ig['system']['realWidth']-0.5*this['logoImg']['width'],0x64),ig['system']['context']['restore'](),this['parent']();

},'goTo':function(_0x2a5324){
switch(_0x2a5324){
case'PLAY\x20GAME':console['log']('game\x20start'),ig['game']['director']['jumpTo'](LevelGame),ig['game']['_manager']&&ig['game']['_manager']['getGraphics']();
break;
case'SETTINGS':this['disableButtons'](!0x0),this['panelSettings']['show'](),this['buttons']['btnMore']&&this['buttons']['btnMore']['hide']();
break;
default:this['panelSettings']['hide'](),this['buttons']['btnMore']&&this['buttons']['btnMore']['show']();

}
},'disableButtons':function(_0x5ee92d){
_0x5ee92d=_0x5ee92d||!0x1;
for(var _0x49b04f in this['buttons'])this['buttons'][_0x49b04f]['disable']=_0x5ee92d;

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.menu')['requires']('impact.image','game.entities.menu.menu','game.entities.pointer-selector')['defines'](function(){
LevelMenu={
'entities':[{
'type':'EntityMenu','x':0x0,'y':0x0
},{
'type':'EntityPointerSelector','x':0x32,'y':0x32
}],'layer':[]
},LevelMenuResources=[new ig['Image']('media/graphics/backgrounds/desktop/background.jpg')];

}),ig['baked']=!0x0,ig['module']('game.backdrop')['requires']('impact.image')['defines'](function(){
Backdrop=ig['Image']['extend']({
'resize':function(){

},'center':ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),'init':function(_0x1fbfba,_0x31474f){
this['parent'](_0x1fbfba),this['landscape']=new ig['Image'](_0x31474f);

},'draw':function(_0x20db3e,_0x34e128,_0x2faa7d){
null===_0x2faa7d&&(_0x2faa7d=!0x1),_0x34e128=ig['system']['height'];
if(this['loaded']){
null===this['landscape']&&(this['landscape']=this['data']);
if(this['landscape']){
_0x20db3e=this['landscape']['data']['width'];
var _0x5e6205=this['landscape']['data']['height'];
_0x20db3e<ig['responsive']['width']&&(_0x20db3e=ig['responsive']['width'],_0x5e6205=ig['responsive']['width']/this['landscape']['data']['width']*this['landscape']['data']['height']),_0x5e6205<ig['responsive']['height']&&(_0x20db3e*=ig['responsive']['height']/_0x5e6205,_0x5e6205=ig['responsive']['height']),ig['system']['context']['save'](),ig['system']['context']['drawImage'](this['landscape']['data'],(ig['responsive']['width']-_0x20db3e)/0x2,(ig['responsive']['height']-_0x5e6205)/0x2,_0x20db3e,_0x5e6205),ig['system']['context']['restore']();

}this['width']=_0x20db3e=this['data']['width']*(_0x34e128/this['data']['height']),_0x2faa7d||(ig['system']['context']['save'](),ig['system']['context']['setLineDash']([0x23,0x28]),ig['system']['context']['lineWidth']=0xf,ig['system']['context']['lineCap']='round',_0x2faa7d=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['realHeight']),_0x2faa7d['addColorStop'](0x0,'#ffffff22'),_0x2faa7d['addColorStop'](0.5,'#F8EFBA'),_0x2faa7d['addColorStop'](0x1,'#ffffff22'),ig['system']['context']['strokeStyle']=_0x2faa7d,ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](0.5*ig['system']['realWidth']-0.5*_0x20db3e-0x10,0x0),ig['system']['context']['lineTo'](0.5*ig['system']['realWidth']-0.5*_0x20db3e-0x10,ig['system']['realHeight']),ig['system']['context']['stroke'](),ig['system']['context']['moveTo'](0.5*ig['system']['realWidth']+0.5*_0x20db3e+0x10,0x0),ig['system']['context']['lineTo'](0.5*ig['system']['realWidth']+0.5*_0x20db3e+0x10,ig['system']['realHeight']),ig['system']['context']['stroke'](),ig['system']['context']['restore']());

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.particle')['requires']('impact.entity')['defines'](function(){
EntityParticle=ig['Entity']['extend']({
'size':{
'x':0x4,'y':0x4
},'offset':{
'x':0x0,'y':0x0
},'maxVel':{
'x':0xa0,'y':0xa0
},'minBounceVelocity':0x0,'type':ig['Entity']['TYPE']['NONE'],'checkAgainst':ig['Entity']['TYPE']['NONE'],'collides':ig['Entity']['COLLIDES']['LITE'],'lifetime':0x5,'fadetime':0x1,'bounciness':0.6,'friction':{
'x':0x14,'y':0x0
},'init':function(_0x48c8eb,_0x2e8c3c,_0x3727d8){
this['parent'](_0x48c8eb,_0x2e8c3c,_0x3727d8),this['vel']['x']*=0x2*Math['random']()-0x1,this['vel']['y']*=0x2*Math['random']()-0x1,this['currentAnim']['flip']['x']=0.5<Math['random'](),this['currentAnim']['flip']['y']=0.5<Math['random'](),this['currentAnim']['gotoRandomFrame'](),this['idleTimer']=new ig['Timer']();

},'update':function(){
this['idleTimer']['delta']()>this['lifetime']?this['kill']():(this['currentAnim']['alpha']=this['idleTimer']['delta']()['map'](this['lifetime']-this['fadetime'],this['lifetime'],0x1,0x0),this['parent']());

}
});

}),ig['baked']=!0x0,ig['module']('game.utils.utils')['defines'](function(){
ig['utils']={
'getRandomInRange':function(_0x2f545e,_0x296eff){
return _0x2f545e=Math['ceil'](_0x2f545e),_0x296eff=Math['floor'](_0x296eff),Math['floor'](Math['random']()*(_0x296eff-_0x2f545e+0x1))+_0x2f545e;

},'giveMeOneOf':function(_0x40ebea){
return _0x40ebea[this['getRandomInRange'](0x0,_0x40ebea['length']-0x1)];

},'getEither':function(_0x3f8133,_0x2036aa){
return 0.5<Math['random']()?_0x3f8133:_0x2036aa;

},'drawHitBox':function(_0x9d4520,_0x35e82e,_0x580fe1){
var _0x2fd9e3=ig['system']['context'];
_0x2fd9e3['beginPath'](),_0x2fd9e3['fillStyle']=_0x9d4520,_0x2fd9e3['strokeStyle']=_0x9d4520,_0x580fe1?_0x2fd9e3['fillRect'](_0x35e82e['pos']['x']-ig['game']['screen']['x'],_0x35e82e['pos']['y']-ig['game']['screen']['y'],_0x35e82e['size']['x'],_0x35e82e['size']['y']):(_0x2fd9e3['lineWidth']=0x4,_0x2fd9e3['strokeRect'](_0x35e82e['pos']['x']-ig['game']['screen']['x'],_0x35e82e['pos']['y']-ig['game']['screen']['y'],_0x35e82e['size']['x'],_0x35e82e['size']['y']));

},'isMouseInside':function(_0x42d36d){
return ig['input']['mouse']['x']<=ig['system']['width']-_0x42d36d['x']&&ig['input']['mouse']['x']>=_0x42d36d['x']&&ig['input']['mouse']['y']<=ig['system']['height']-_0x42d36d['y']&&ig['input']['mouse']['y']>=_0x42d36d['y'];

},'lerp':function(_0x3e8d1a,_0x5e8673,_0x5d651d){
return(_0x5e8673-_0x3e8d1a)*_0x5d651d+_0x3e8d1a;

},'lerp2D':function(_0x1696cd,_0x2bf8a1,_0x1d0ac1){
return _0x1696cd['x']=this['lerp'](_0x1696cd['x'],_0x2bf8a1['x'],_0x1d0ac1),_0x1696cd['y']=this['lerp'](_0x1696cd['y'],_0x2bf8a1['y'],_0x1d0ac1),_0x1696cd;

},'drawText':function(_0x430f40,_0x199edb,_0x5f209c,_0x53536c,_0x2b69cb,_0x286ba6,_0x2dce0b,_0x5dfbb5,_0x59a599){
ig['system']['context']['save'](),ig['system']['context']['font']=_0x2b69cb,ig['system']['context']['textAlign']=_0x286ba6||'center',ig['system']['context']['fillStyle']=_0x53536c,ig['system']['context']['globalAlpha']=_0x59a599||0x1,ig['system']['context']['fillText'](_0x430f40,_0x199edb,_0x5f209c),ig['system']['context']['restore']();

},'getAverageRGB':function(_0x1a58a5,_0x27e1ef,_0x366c4b){
var _0x2f9b70={
'r':0x0,'g':0x0,'b':0x0
},_0x2fda87=document['createElement']('canvas'),_0xd2d5c4=_0x2fda87['getContext']&&_0x2fda87['getContext']('2d'),_0x2e5bf0,_0x2182c6,_0x2cd6ae=-0x4,_0x5c3e9e=0x0,_0x3c1d61=0x0,_0x5e833f=0x0,_0x4c6b0d=0x0;
if(!_0xd2d5c4)return _0x2f9b70;
_0x2182c6=_0x2fda87['height']=_0x1a58a5['naturalHeight']||_0x1a58a5['offsetHeight']||_0x1a58a5['height'],_0x2fda87=_0x2fda87['width']=_0x1a58a5['naturalWidth']||_0x1a58a5['offsetWidth']||_0x1a58a5['width'],_0xd2d5c4['drawImage'](_0x1a58a5,0x0,0x0);
try{
_0x2e5bf0=_0xd2d5c4['getImageData'](0x0,0x0,_0x2fda87,_0x2182c6);

}catch(_0x36c805){
return _0x2f9b70;

}for(_0x1a58a5=_0x2e5bf0['data']['length'];
(_0x2cd6ae+=0x14)<_0x1a58a5;
)++_0x4c6b0d,_0x5c3e9e+=_0x2e5bf0['data'][_0x2cd6ae],_0x3c1d61+=_0x2e5bf0['data'][_0x2cd6ae+0x1],_0x5e833f+=_0x2e5bf0['data'][_0x2cd6ae+0x2];
return _0x5c3e9e=~~(_0x5c3e9e/_0x4c6b0d),_0x3c1d61=~~(_0x3c1d61/_0x4c6b0d),_0x5e833f=~~(_0x5e833f/_0x4c6b0d),null===_0x366c4b?0x1:_0x366c4b,null===_0x27e1ef?0x1:0x1<_0x27e1ef?0x1:_0x27e1ef,'rgba('+_0x5c3e9e*_0x27e1ef+','+_0x3c1d61*_0x27e1ef+','+_0x5e833f*_0x27e1ef+','+_0x366c4b+')';

}
};

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.player')['requires']('impact.entity','game.entities.ingame.particle','game.utils.utils')['defines'](function(){
EntityPlayer=ig['Entity']['extend']({
'durationTimer':null,'nextEmit':null,'duration':0.25,'count':0x14,'zIndex':0x3e6,'friction':{
'x':0x0,'y':0x0
},'bounciness':0.35,'maxVel':{
'x':0x1f4,'y':0x1388
},'minVel':{
'x':-0x1f4,'y':-0x60e
},'collides':ig['Entity']['COLLIDES']['PASSIVE'],'checkAgainst':ig['Entity']['TYPE']['B'],'basket':null,'oldBasket':null,'rotateDir':0x1,'_state':void 0x0,'jumpVel':-0x60e,'isPaused':!0x1,'lifes':void 0x0,'dx':0x0,'respawnTimer':new ig['Timer'](),'isRespawning':!0x1,'animSheet':ig['utils']['giveMeOneOf']([new ig['AnimationSheet']('media/graphics/game/sprite/egg-brown.png',0x9f,0xf0),new ig['AnimationSheet']('media/graphics/game/sprite/egg-white.png',0x9f,0xf0),new ig['AnimationSheet']('media/graphics/game/sprite/egg-gold.png',0x9f,0xf0)]),'init':function(_0x2a2d9b,_0x125baf,_0xfebbd3){
this['parent'](_0x2a2d9b,_0x125baf,_0xfebbd3),this['lifes']=0x6,this['size']['x']=this['animSheet']['width'],this['size']['y']=this['animSheet']['height'],this['addAnim']('idle',0.1,[0x0]),this['parent'](_0x2a2d9b,_0x125baf,_0xfebbd3),this['_state']=0x0,this['_manager']=_0xfebbd3['manager'],this['durationTimer']=new ig['Timer'](),this['nextEmit']=new ig['Timer'](),this['accel']['y']=0x5dc,this['_state']=0x1;

},'update':function(){
if(!this['isPaused']){
this['parent'](),this['vel']['y']<=this['minVel']['y']&&(this['vel']['y']=this['minVel']['y']);
switch(this['_state']){
case 0x0:this['basket']&&(this['rotating'](!0x0),this['dx']=ig['utils']['lerp'](this['dx'],0x0,0.1),this['pos']['x']=this['basket']['pos']['x']+0.5*this['basket']['size']['x']-0.5*this['size']['x']+this['dx'],this['pos']['y']=ig['utils']['lerp'](this['pos']['y'],this['basket']['pos']['y']-this['size']['y'],0.07)),this['rotateDir']=ig['utils']['getEither'](-0x1,0x1),ig['input']['pressed']('click')&&ig['utils']['isMouseInside']({
'x':0x64,'y':0x78
})&&(ig['soundHandler']['sfxPlayer']['play']('jump'),this['vel']['y']=0x78*this['jumpVel']*ig['system']['tick'],this['basket']&&(this['basket']['isUsed']=!0x0),this['basket']=null,this['_state']=0x1);
break;
case 0x1:this['oldBasket']&&this['rotating'](),this['bounciness']=0.35;
var _0x4613eb=0.5*ig['system']['realWidth'],_0x4f70b0=0.5*this['_manager']['backdrop']['width'];
if(this['pos']['x']>=_0x4613eb+_0x4f70b0-this['size']['x']||this['pos']['x']<=_0x4613eb-_0x4f70b0)this['vel']['x']=0x78*-this['vel']['x']*ig['system']['tick'];
break;
case-0x1:this['bounciness']=0x0,this['rotating'](!0x0),this['forcePosition']();

}this['particleFX'](),delete target;

}
},'forcePosition':function(){
var _0x1f6ca2={

};
_0x1f6ca2['x']=this['basket']['pos']['x']+0.5*this['basket']['size']['x']-0.5*this['size']['x'],_0x1f6ca2['y']=this['basket']['pos']['y']-this['size']['y'],this['pos']=_0x1f6ca2;

},'repos':function(){
this['basket']&&this['forcePosition'](),this['pos']['x']-=ig['sizeHandler']['dx'],this['pos']['y']-=ig['sizeHandler']['dy'];

},'rotating':function(_0x4864fd){
_0x4864fd?this['currentAnim']['angle']=0x0:(this['currentAnim']['angle']+=4.2*this['rotateDir']*ig['system']['tick'],0x168===this['currentAnim']['angle']&&(this['currentAnim']['a']=0x0));

},'check':function(_0x54f31e){
if(!_0x54f31e['collision']&&0x0<this['vel']['y']&&!_0x54f31e['isUsed']){
var _0x42b241=this['pos']['x']+0.5*this['size']['x']-(_0x54f31e['pos']['x']+0.5*_0x54f31e['size']['x']);
Math['abs'](_0x42b241)>0.5*ig['game']['getEntitiesByType'](EntityPlatform)[0x0]['size']['x']?(_0x54f31e['isUsed']=!0x0,this['vel']['x']=0x190*Math['sign'](_0x42b241),this['vel']['y']=-0x15e):(_0x54f31e['collision']=!0x0,this['basket']=_0x54f31e,this['dx']=_0x42b241,_0x54f31e!==this['oldBasket']&&!_0x54f31e['isFirst']&&(this['_manager']['addScore'](0x1),ig['soundHandler']['sfxPlayer']['play']('land')),this['oldBasket']=this['basket'],this['_state']=0x0,this['durationTimer']['set'](this['duration']),this['nextEmit']['set'](0x0));

}
},'pause':function(){
this['isPaused']=!0x0,this['pauseTweens']();

},'resume':function(){
this['isPaused']=!0x1,this['resumeTweens']();

},'addLife':function(_0x2f9b3a){
this['lifes']+=_0x2f9b3a;

},'reduceLife':function(_0x448eac){
this['lifes']-=_0x448eac;

},'handleFall':function(){
this['pos']['y']>=this['_manager']['baskets'][0x0]['pos']['y']+this['size']['y']+0x15e&&-0x1!==this['_state']&&(ig['soundHandler']['sfxPlayer']['play']('lose'),this['reduceLife'](0x1),0x0>=this['lifes']?this['_manager']['goTo']('OVER'):this['_manager']['resetScene']());

},'particleFX':function(){
if(0x0>this['durationTimer']['delta']()&&0x0<=this['nextEmit']['delta']()){
this['nextEmit']['set'](this['duration']/this['count']);
var _0x896bf=Math['random']()['map'](0x0,0x1,this['pos']['x']+0.35*this['size']['x'],this['pos']['x']+0.5*this['size']['x']),_0x379241=Math['random']()['map'](0x0,0x1,this['pos']['y']+0.75*this['size']['y'],this['pos']['y']+this['size']['y']);
ig['game']['spawnEntity'](EntityPlayerParticle,_0x896bf,_0x379241);

}
}
}),EntityPlayerParticle=EntityParticle['extend']({
'lifetime':0x2,'fadetime':0x1,'bounciness':0.6,'vel':{
'x':0x3c,'y':0x14
},'animSheet':new ig['AnimationSheet']('media/graphics/game/particle.png',0x10,0x10),'init':function(_0x8d596c,_0x2807ce,_0x17b25c){
this['addAnim']('idle',0x5,[0x0]),this['parent'](_0x8d596c,_0x2807ce,_0x17b25c);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.platform')['requires']('impact.entity','game.utils.utils')['defines'](function(){
EntityPlatform=ig['Entity']['extend']({
'zIndex':0x3e7,'name':'basket','gravityFactor':0x0,'offset':{
'x':0x23,'y':0x82
},'collides':void 0x0,'collision':!0x1,'type':ig['Entity']['TYPE']['B'],'isUsed':!0x1,'isUsing':!0x1,'rawAxis':0x0,'maxVel':{
'x':0x1f4,'y':0x0
},'speed':0x3,'multiplier':0x1,'absoluteX':0x0,'isFirst':!0x1,'animSheet':new ig['AnimationSheet']('media/graphics/game/sprite/basket-front.png',0x107,0xa7),'Shadow':new ig['Image']('media/graphics/game/sprite/basket-shadow.png'),'init':function(_0x41e38d,_0x10ef43,_0x593fc3){
this['parent'](_0x41e38d,_0x10ef43,_0x593fc3),this['size']['x']=this['animSheet']['width']-0x46,this['size']['y']=this['animSheet']['height']-0x82,this['isFirst']=_0x593fc3['isFirst']?_0x593fc3['isFirst']:!0x1,this['rawAxis']=_0x593fc3['rawAxis']?_0x593fc3['rawAxis']:0x0,null!=this['rawAxis']&&0x0!==this['rawAxis']&&(this['animSheet']=null!=this['hMove']?new ig['AnimationSheet']('media/graphics/game/sprite/basket3.png',0x107,0xa7):new ig['AnimationSheet']('media/graphics/game/sprite/basket2-front.png',0x107,0xa7)),this['addAnim']('Idle',0.1,[0x0]),this['_manager']=_0x593fc3['manager'],this['absoluteX']=Math['round'](0.5*ig['system']['realWidth']-this['pos']['x']),this['back']=ig['game']['spawnEntity'](EntityBack,this['pos']['x']-this['offset']['x'],this['pos']['y']-this['offset']['y'],{
'_parent':this
}),ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['isPaused']||(this['collisionUpdate'](),this['movementUpdate'](),this['parent']());

},'draw':function(){
this['Shadow']['draw'](this['pos']['x']-0.5*Math['abs'](this['size']['x']-this['Shadow']['width'])-ig['game']['screen']['x'],this['pos']['y']-0x32-ig['game']['screen']['y']),this['parent']();

},'movementUpdate':function(){
if(0x0===this['rawAxis'])this['pos']['x']=0.5*ig['system']['realWidth']+this['absoluteX']-this['size']['x']-ig['game']['screen']['x'],this['pos']['x']<=0.5*ig['system']['width']-0.4*this['_manager']['backdrop']['width']&&(this['pos']['x']=0.5*ig['system']['width']-0.4*this['_manager']['backdrop']['width']),this['pos']['x']>=0.5*ig['system']['realWidth']+0.4*this['_manager']['backdrop']['width']&&(this['pos']['x']=0.5*ig['system']['realWidth']+0.4*this['_manager']['backdrop']['width']);
else{
var _0x43a106=0.5*ig['system']['realWidth'],_0x404edf=0.5*this['_manager']['backdrop']['width'];
_0x404edf>=0.5*ig['system']['width']&&(_0x404edf=0.5*ig['system']['width']),this['pos']['x']>=_0x43a106+_0x404edf-this['size']['x']?(this['pos']['x']=_0x43a106+_0x404edf-this['size']['x'],0x0!==this['rawAxis']&&(this['rawAxis']=-this['rawAxis'])):this['pos']['x']<=_0x43a106-_0x404edf&&(this['pos']['x']=_0x43a106-_0x404edf,0x0!==this['rawAxis']&&(this['rawAxis']=-this['rawAxis'])),this['multiplier']=Math['max'](ig['game']['_manager']['score']/0x1e+0.75,0.8),_0x43a106=Math['min'](this['speed']*this['multiplier'],1.25*this['speed']),this['pos']['x']+=0x78*(this['rawAxis']*_0x43a106)*ig['system']['tick'];

}
},'collisionUpdate':function(){
this['collides']=this['collision']?ig['Entity']['COLLIDES']['FIXED']:null,this['isUsed']&&(this['collides']=null);

},'pause':function(){
this['isPaused']=!0x0,this['pauseTweens']();

},'resume':function(){
this['isPaused']=!0x1,this['resumeTweens']();

},'repos':function(){
this['pos']['x']-=ig['sizeHandler']['dx'],this['pos']['y']-=ig['sizeHandler']['dy'];

},'kill':function(){
this['back']['kill'](),this['parent']();

}
}),EntityBack=ig['Entity']['extend']({
'zIndex':0x3e4,'collision':!0x1,'animSheet':new ig['AnimationSheet']('media/graphics/game/sprite/basket-back.png',0x107,0xa7),'init':function(_0x146db7,_0x51fb18,_0x6ffc08){
this['parent'](_0x146db7,_0x51fb18,_0x6ffc08),this['_parent']=_0x6ffc08['_parent'],null!=this['_parent']['rawAxis']&&0x0!==this['_parent']['rawAxis']&&(this['animSheet']=null==this['_parent']['hMove']?new ig['AnimationSheet']('media/graphics/game/sprite/basket2-back.png',0x107,0xa7):new ig['AnimationSheet']('media/graphics/game/sprite/basket3.png',0x107,0xa7)),this['addAnim']('Idle',0.1,[0x0]);

},'update':function(){
this['parent'](),this['pos']['x']=this['_parent']['pos']['x']-this['_parent']['offset']['x'],this['pos']['y']=this['_parent']['pos']['y']-this['_parent']['offset']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.platform-diagsimple')['requires']('game.entities.ingame.platform','game.utils.utils')['defines'](function(){
EntityPlatformDiagsimple=EntityPlatform['extend']({
'init':function(_0x926dfb,_0x3e9876,_0x2d37ef){
this['hMove']=_0x2d37ef['hMove']?_0x2d37ef['hMove']:0x1,this['parent'](_0x926dfb,_0x3e9876,_0x2d37ef),this['originY']=_0x2d37ef['originY'];

},'movementUpdate':function(){
this['parent']();
var _0xc787c7=0.5*ig['system']['realWidth'],_0x5788e6=0.5*this['_manager']['backdrop']['width'];
_0x5788e6>=0.5*ig['system']['width']&&(_0x5788e6=0.5*ig['system']['width']),this['pos']['x']>=_0xc787c7+_0x5788e6-this['size']['x']?this['hMove']=-0x1:this['pos']['x']<=_0xc787c7-_0x5788e6&&(this['hMove']=0x1),_0xc787c7=Math['min'](this['speed']*this['multiplier'],1.35*this['speed']),this['pos']['y']+=0x78*(this['hMove']*(_0xc787c7-0x1))*ig['system']['tick'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.platform-diagcomplex')['requires']('game.entities.ingame.platform','game.utils.utils')['defines'](function(){
EntityPlatformDiagcomplex=EntityPlatform['extend']({
'init':function(_0x50213e,_0xf4a163,_0x5c6c2c){
this['parent'](_0x50213e,_0xf4a163,_0x5c6c2c),this['hMove']=0x1,this['originY']=_0x5c6c2c['originY'];

},'movementUpdate':function(){
this['parent'](),this['pos']['y']>=this['originY']+0x1f4&&(this['hMove']=-0x1),this['pos']['y']<=this['originY']&&(this['hMove']=0x1);
var _0x9599f2=Math['min'](this['speed']*this['multiplier'],1.35*this['speed']);
this['pos']['y']+=0x78*(this['hMove']*(_0x9599f2-0x1))*ig['system']['tick'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.ui.btn-pause')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityBtnPause=EntityButton['extend']({
'btnImage':new ig['Image']('media/graphics/game/menu/pause.png'),'init':function(_0x9705fd,_0x27fb60,_0xb6a81f){
_0xb6a81f=_0xb6a81f||{

},_0xb6a81f['btnImage']=this['btnImage']||null,this['parent'](_0x9705fd,_0x27fb60,_0xb6a81f);

},'onClicked':function(){

},'onClicking':function(){

},'onReleased':function(){
this['_parent']['goTo']('PAUSE');

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.ui.btn-home')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityBtnHome=EntityButton['extend']({
'btnImage':new ig['Image']('media/graphics/game/menu/home.png'),'init':function(_0x1d23e6,_0x4263ba,_0x44e3ad){
_0x44e3ad=_0x44e3ad||{

},_0x44e3ad['btnImage']=this['btnImage'],this['parent'](_0x1d23e6,_0x4263ba,_0x44e3ad);

},'onClicked':function(){

},'onClicking':function(){

},'onReleased':function(){
ig['game']['_manager']['goTo']('HOME');

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.ui.btn-resume')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityBtnResume=EntityButton['extend']({
'btnImage':new ig['Image']('media/graphics/game/menu/resume.png'),'init':function(_0x44f37f,_0x15462c,_0x4849c5){
_0x4849c5=_0x4849c5||{

},_0x4849c5['btnImage']=this['btnImage'],this['parent'](_0x44f37f,_0x15462c,_0x4849c5);

},'onClicked':function(){

},'onClicking':function(){

},'onReleased':function(){
ig['game']['_manager']['goTo']('RESUME');

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.ui.btn-replay')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityBtnReplay=EntityButton['extend']({
'btnImage':new ig['Image']('media/graphics/game/menu/replay.png'),'init':function(_0x57f519,_0x51fe22,_0x497586){
_0x497586=_0x497586||{

},_0x497586['btnImage']=this['btnImage'],this['parent'](_0x57f519,_0x51fe22,_0x497586);

},'onClicked':function(){

},'onClicking':function(){

},'onReleased':function(){
ig['game']['director']['jumpTo'](LevelGame),ig['game']['_manager']&&ig['game']['_manager']['getGraphics']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.ui.panel-pause')['requires']('impact.entity','game.entities.ingame.ui.btn-home','game.entities.ingame.ui.btn-resume','game.entities.ingame.ui.btn-replay','game.entities.buttons.btn-sfx','game.entities.buttons.btn-bgm')['defines'](function(){
EntityPanelPause=ig['Entity']['extend']({
'zIndex':0x1388,'isShow':!0x1,'currentPage':0x0,'gridWidth':0x3,'gridHeight':0x4,'bgImage':new ig['Image']('media/graphics/game/menu/popup.png'),'popupTop':new ig['Image']('media/graphics/game/menu/popup-top.png'),'sound':new ig['Image']('media/graphics/game/menu/volume.png'),'music':new ig['Image']('media/graphics/game/menu/music.png'),'init':function(_0x386f27,_0x46afd2,_0x310aa8){
_0x310aa8=_0x310aa8||{

},this['parent'](_0x386f27,_0x46afd2,_0x310aa8),this['size']={
'x':this['bgImage']['width'],'y':this['bgImage']['height']
},this['buttons']={

},this['buttons']['home']=ig['game']['spawnEntity'](EntityBtnHome,-0x384,-0x384,{
'_parent':this
}),this['buttons']['resume']=ig['game']['spawnEntity'](EntityBtnResume,-0x384,-0x384,{
'_parent':this
}),this['buttons']['replay']=ig['game']['spawnEntity'](EntityBtnReplay,-0x384,-0x384,{
'_parent':this
}),this['buttons']['sfx']=ig['game']['spawnEntity'](EntityBtnSfx,-0x384,-0x384,{
'_parent':this
}),this['buttons']['bgm']=ig['game']['spawnEntity'](EntityBtnBgm,-0x384,-0x384,{
'_parent':this
}),ig['game']['sortEntitiesDeferred'](),this['buttons']['sfx']['_disableShake']=!0x0,this['buttons']['bgm']['_disableShake']=!0x0;

},'update':function(){
this['parent'](),this['isShow']&&!this['_tweening']?this['pos']=ig['responsive']['toAnchor'](0x0-this['size']['x']/0x2,0x0-this['size']['y']/0x2,'center-middle'):this['_tweening']||(this['pos']={
'x':0x0,'y':-0x3e7
});
var _0x53a738=this['pos']['x']+0.5*this['size']['x'];
this['buttons']['sfx']['pos']={
'x':_0x53a738-0x50,'y':this['pos']['y']+0.25*this['size']['y']
},this['buttons']['bgm']['pos']={
'x':_0x53a738-0x50,'y':this['pos']['y']+0.5*this['size']['y']
},this['buttons']['home']['pos']={
'x':_0x53a738-this['buttons']['home']['size']['x']/0x2-0.3*this['size']['x'],'y':this['pos']['y']+0.75*this['size']['y']
},this['buttons']['resume']['pos']={
'x':_0x53a738-this['buttons']['resume']['size']['x']/0x2,'y':this['pos']['y']+0.75*this['size']['y']
},this['buttons']['replay']['pos']={
'x':_0x53a738-this['buttons']['replay']['size']['x']/0x2+0.3*this['size']['x'],'y':this['pos']['y']+0.75*this['size']['y']
};

},'draw':function(){
this['parent'](),this['pop']&&this['fnDrawRectangle']('black',ig['system']['realWidth'],ig['system']['realHeight'],0x0,0x0,0.8),this['bgImage']['draw'](this['pos']['x'],this['pos']['y']);
var _0x16beaa=ig['system']['context'],_0x14db2c,_0x3e65e9;
_0x14db2c=this['pos']['x']+this['size']['x']/0x2-0.5*this['popupTop']['width'],_0x3e65e9=this['pos']['y']-0.3*this['popupTop']['height'],this['popupTop']['draw'](_0x14db2c,_0x3e65e9),_0x16beaa['textAlign']='center',_0x16beaa['font']='80px\x20appletea',_0x16beaa['fillStyle']='white',_0x16beaa['fillText'](_STRINGS['Game']['Pause'],_0x14db2c+0.5*this['popupTop']['width'],_0x3e65e9+0.5*this['popupTop']['height']-0x28+0x5),_0x16beaa['save'](),_0x14db2c=this['pos']['x']+0.5*this['size']['x']-0x118,_0x3e65e9=this['pos']['y']+0.25*this['size']['y']-5.5,this['sound']['draw'](_0x14db2c,_0x3e65e9),_0x3e65e9=this['pos']['y']+0.5*this['size']['y']-5.5,this['music']['draw'](_0x14db2c,_0x3e65e9),_0x16beaa['restore']();

},'fnDrawRectangle':function(_0x32786f,_0x466d7a,_0x7eea5a,_0x1d9489,_0x204cf8,_0x37f8fb){
ig['system']['context']['save'](),ig['system']['context']['fillStyle']=_0x32786f,ig['system']['context']['globalAlpha']=_0x37f8fb,ig['system']['context']['fillRect'](_0x1d9489,_0x204cf8,_0x466d7a,_0x7eea5a),ig['system']['context']['restore']();

},'show':function(){
this['pop']=this['_tweening']=!0x0,this['pos']['x']=ig['system']['realWidth']/0x2-this['size']['x']/0x2,this['pos']['y']=-0x3e7;
var _0x580c77={
'x':ig['system']['realWidth']/0x2-this['size']['x']/0x2,'y':ig['system']['realHeight']/0x2-this['size']['y']/0x2
};
this['removeTween']=new ig['TweenDef'](this['pos'])['to'](_0x580c77,0x190)['easing'](ig['Tween']['Easing']['Back']['EaseOut'])['onComplete'](function(){
delete this['_tweening'],this['isShow']=!0x0;

}['bind'](this))['start']();

},'hide':function(){
this['_tweening']=!0x0,this['pop']=!0x1,this['removeTween']=new ig['TweenDef'](this['pos'])['to']({
'y':-0x3e7
},0x190)['easing'](ig['Tween']['Easing']['Back']['EaseOut'])['onComplete'](function(){
delete this['_tweening'],this['isShow']=!0x1;

}['bind'](this))['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.btn-reward')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityBtnReward=EntityButton['extend']({
'btnImage':new ig['Image']('media/graphics/game/menu/popup\x20button.png'),'init':function(_0x34deee,_0x1c4295,_0x4c9f57){
_0x4c9f57=_0x4c9f57||{

},_0x4c9f57['btnImage']=this['btnImage'],this['parent'](_0x34deee,_0x1c4295,_0x4c9f57);

},'onClicked':function(){
this['showRewardedVideo']();

},'onClicking':function(){

},'onReleased':function(){

},'showRewardedVideo':function(){
this['rewardedVideoResult'](!0x0);

},'rewardedVideoResult':function(_0x46f635){
_0x46f635?(ig['game']['_manager']['player']['addLife'](0x1),ig['game']['_manager']['goTo']('CONTINUE')):ig['game']['_manager']['goTo']('OVER');

},'fnDrawText':function(_0x2c6fee,_0x352659,_0x16b626,_0x1fe8de,_0x41a214,_0x27f18d,_0x30f08d,_0x17ae2b,_0xc70900){
ig['system']['context']['save'](),ig['system']['context']['font']=_0x41a214,ig['system']['context']['textAlign']=_0x27f18d||'center',ig['system']['context']['fillStyle']=_0x1fe8de,ig['system']['context']['globalAlpha']=_0xc70900||0x1,ig['system']['context']['fillText'](_0x2c6fee,_0x352659,_0x16b626),ig['system']['context']['restore']();

},'shakeEffect':function(){
this['_disableShake']||new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':-0.15
},0x64)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){
new ig['TweenDef'](this['currentAnim'])['to']({
'angle':0x0
},0x32)['easing'](ig['Tween']['Easing']['Linear']['EaseNone'])['onComplete'](function(){

}['bind'](this))['start']();

}['bind'](this))['start']();

}['bind'](this))['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.ui.panel-over')['requires']('impact.entity','game.entities.ingame.ui.btn-home','game.entities.ingame.ui.btn-replay','game.entities.buttons.btn-reward')['defines'](function(){
EntityPanelOver=ig['Entity']['extend']({
'zIndex':0x1388,'isShow':!0x1,'currentPage':0x0,'gridWidth':0x3,'gridHeight':0x4,'bgImage':new ig['Image']('media/graphics/game/menu/popup.png'),'popupTop':new ig['Image']('media/graphics/game/menu/popup-top.png'),'bestScoreTitle':new ig['Image']('media/graphics/game/menu/best-score.png'),'scoreTitle':new ig['Image']('media/graphics/game/menu/score-popup.png'),'newBestScoreTitle':new ig['Image']('media/graphics/game/menu/new-best-score.png'),'init':function(_0x2ac0fa,_0x28c645,_0x520d94){
_0x520d94=_0x520d94||{

},this['parent'](_0x2ac0fa,_0x28c645,_0x520d94),this['size']={
'x':this['bgImage']['width'],'y':this['bgImage']['height']
},this['buttons']={

},this['buttons']['reward']=ig['game']['spawnEntity'](EntityBtnReward,-0x384,-0x384,{
'_parent':this
}),this['buttons']['home']=ig['game']['spawnEntity'](EntityBtnHome,-0x384,-0x384,{
'_parent':this
}),this['buttons']['replay']=ig['game']['spawnEntity'](EntityBtnReplay,-0x384,-0x384,{
'_parent':this
}),ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent'](),this['isShow']&&!this['_tweening']?this['pos']=ig['responsive']['toAnchor'](0x0-this['size']['x']/0x2,0x0-this['size']['y']/0x2,'center-middle'):this['_tweening']||(this['pos']={
'x':0x0,'y':-this['size']['y']-0x15e
});
var _0x3824fe=this['pos']['x']+0.5*this['size']['x'];
this['buttons']['home']['pos']={
'x':_0x3824fe-this['buttons']['home']['size']['x']/0x2+0x6e,'y':this['pos']['y']+0.75*this['size']['y']
},this['buttons']['replay']['pos']={
'x':_0x3824fe-this['buttons']['replay']['size']['x']/0x2-0x6e,'y':this['pos']['y']+0.75*this['size']['y']
},this['buttons']['reward']['pos']={
'x':_0x3824fe-this['buttons']['reward']['size']['x']/0x2,'y':this['pos']['y']+1.05*this['size']['y']
};

},'draw':function(){
this['parent'](),this['pop']&&this['fnDrawRectangle']('black',ig['system']['realWidth'],ig['system']['realHeight'],0x0,0x0,0.8),this['bgImage']['draw'](this['pos']['x'],this['pos']['y']);
var _0x2c6b0a=ig['system']['context'],_0x5d591e,_0x4dcc4c;
_0x5d591e=this['pos']['x']+this['size']['x']/0x2-0.5*this['popupTop']['width'],_0x4dcc4c=this['pos']['y']-0.3*this['popupTop']['height'],this['popupTop']['draw'](_0x5d591e,_0x4dcc4c),_0x2c6b0a['textAlign']='center',_0x2c6b0a['font']='70px\x20appletea',_0x2c6b0a['fillStyle']='white',_0x2c6b0a['fillText'](_STRINGS['Game']['Over'],_0x5d591e+0.5*this['popupTop']['width'],_0x4dcc4c+0.5*this['popupTop']['height']-0x28+0x5),_0x5d591e=this['pos']['x']+this['size']['x']/0x2-0.5*this['scoreTitle']['width'],_0x4dcc4c=this['pos']['y']+0xa0,this['scoreTitle']['draw'](_0x5d591e,_0x4dcc4c),_0x5d591e=this['pos']['x']+this['size']['x']/0x2,_0x4dcc4c+=this['scoreTitle']['height']+0x19,_0x2c6b0a['font']='90px\x20appletea',_0x2c6b0a['fillStyle']='black',_0x2c6b0a['fillText'](ig['game']['_manager']['score'],_0x5d591e,_0x4dcc4c);
var _0x448807=localStorage['getItem']('bestScore');
_0x4dcc4c+=0x6e,_0x448807&&(ig['game']['_manager']['score']>parseInt(_0x448807)?(_0x5d591e=_0x5d591e=this['pos']['x']+this['size']['x']/0x2-0.5*this['newBestScoreTitle']['width'],this['newBestScoreTitle']['draw'](_0x5d591e,_0x4dcc4c)):(_0x5d591e=_0x5d591e=this['pos']['x']+this['size']['x']/0x2-0.5*this['bestScoreTitle']['width'],this['bestScoreTitle']['draw'](_0x5d591e,_0x4dcc4c),_0x5d591e=_0x5d591e=this['pos']['x']+this['size']['x']/0x2,_0x4dcc4c+=this['bestScoreTitle']['height']+0x19,_0x2c6b0a['fillText'](_0x448807,_0x5d591e,_0x4dcc4c)));

},'fnDrawRectangle':function(_0x32f86d,_0x53e3d7,_0x486b8b,_0x30ed8c,_0x464127,_0x3384c5){
ig['system']['context']['save'](),ig['system']['context']['fillStyle']=_0x32f86d,ig['system']['context']['globalAlpha']=_0x3384c5,ig['system']['context']['fillRect'](_0x30ed8c,_0x464127,_0x53e3d7,_0x486b8b),ig['system']['context']['restore']();

},'show':function(){
this['pop']=this['_tweening']=!0x0,this['pos']['x']=ig['system']['realWidth']/0x2-this['size']['x']/0x2,this['pos']['y']=-0x3e7;
var _0x155008={
'x':ig['system']['realWidth']/0x2-this['size']['x']/0x2,'y':ig['system']['realHeight']/0x2-this['size']['y']/0x2
};
this['removeTween']=new ig['TweenDef'](this['pos'])['to'](_0x155008,0x190)['easing'](ig['Tween']['Easing']['Back']['EaseOut'])['onComplete'](function(){
delete this['_tweening'],this['isShow']=!0x0;

}['bind'](this))['start']();

},'hide':function(){
this['_tweening']=!0x0,this['pop']=!0x1,this['removeTween']=new ig['TweenDef'](this['pos'])['to']({
'y':-0x3e7
},0x190)['easing'](ig['Tween']['Easing']['Back']['EaseOut'])['onComplete'](function(){
delete this['_tweening'],this['isShow']=!0x1;

}['bind'](this))['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.game-manager')['requires']('impact.entity','game.backdrop','game.entities.ingame.player','game.entities.ingame.platform','game.entities.ingame.platform-diagsimple','game.entities.ingame.platform-diagcomplex','game.utils.utils','game.entities.ingame.ui.btn-pause','game.entities.ingame.ui.panel-pause','game.entities.ingame.ui.panel-over')['defines'](function(){
EntityUI=ig['Entity']['extend']({
'zIndex':0x1387,'lifeImage':new ig['Image']('media/graphics/game/sprite/egg-small-2.png'),'tray':new ig['Image']('media/graphics/game/menu/egg-lives.png'),'score':new ig['Image']('media/graphics/game/menu/score.png'),'init':function(_0x5af5c4,_0x48de39,_0x316044){
this['parent'](_0x5af5c4,_0x48de39,_0x316044),this['_parent']=_0x316044['_parent'];

},'draw':function(){
var _0x99f0a9=ig['system']['context'];
this['score']['draw'](0.5*ig['system']['realWidth']-0.5*this['score']['width'],0x32),_0x99f0a9['textAlign']='center',_0x99f0a9['textBaseline']='top',_0x99f0a9['fillStyle']='black',ig['utils']['drawText'](this['_parent']['score']+'',0.5*ig['system']['realWidth'],0x55,'white','50pt\x20appletea');
var _0x99f0a9=0.5*ig['system']['realWidth'],_0x1fb3f0=0.5*ig['system']['realWidth'];
this['tray']['draw'](_0x99f0a9+_0x1fb3f0-0x23-this['tray']['width'],0xa);
if(this['_parent']['player']){
for(var _0x536bab=_0x99f0a9+_0x1fb3f0-0x55-this['lifeImage']['width'],_0x3307b1=0x23,_0x100934=0x0;
_0x100934<this['_parent']['player']['lifes'];
_0x100934++)this['lifeImage']['draw'](_0x536bab,_0x3307b1),_0x536bab-=this['lifeImage']['width']+0xa,0x0===(_0x100934+0x1)%0x3&&(_0x3307b1+=this['lifeImage']['height']+0xa,_0x536bab=_0x99f0a9+_0x1fb3f0-0x55-this['lifeImage']['width']);

}
}
}),EntityGameManager=ig['Entity']['extend']({
'zIndex':0x1,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'basketGap':0x29a,'baskets':[],'maxBasket':0x5,'score':0x0,'oldScreenY':0x0,'backdrop':ig['utils']['giveMeOneOf']([new Backdrop('media/graphics/backgrounds/bg2-1.png','media/graphics/backgrounds/bg2-2.png'),new Backdrop('media/graphics/backgrounds/bg3-1.png','media/graphics/backgrounds/bg3-2.png'),new Backdrop('media/graphics/backgrounds/bg4-1.png','media/graphics/backgrounds/bg4-2.png'),new Backdrop('media/graphics/backgrounds/bg5-1.png','media/graphics/backgrounds/bg5-2.png'),new Backdrop('media/graphics/backgrounds/bg6-1.png','media/graphics/backgrounds/bg6-2.png')]),'isPaused':!0x1,'init':function(_0x3c7a79,_0x21efb3,_0x344bd5){
this['parent'](_0x3c7a79,_0x21efb3,_0x344bd5),this['gameUI']=ig['game']['spawnEntity'](EntityUI,0x0,0x0,{
'_parent':this
}),this['panelPause']=ig['game']['spawnEntity'](EntityPanelPause,0x0,-0x384,{
'_parent':this
}),this['panelOver']=ig['game']['spawnEntity'](EntityPanelOver,0x0,-0x384,{
'_parent':this
}),this['buttons']={

},this['buttons']['pause']=ig['game']['spawnEntity'](EntityBtnPause,-0x64,-0x64,{
'_parent':this
}),this['buttons']['fullScreen']=ig['game']['spawnEntity'](ig['FullscreenButton'],-0x64,-0x64,{
'enterImage':new ig['Image']('media/graphics/game/menu/zoom-in2.png'),'exitImage':new ig['Image']('media/graphics/game/menu/zoom-out2.png')
}),this['baskets']['push'](ig['game']['spawnEntity'](EntityPlatform,0.5*ig['system']['realWidth']-131.5,ig['game']['screen']['y']+ig['system']['realHeight'],{
'manager':this,'isFirst':!0x0
})),this['baskets']['push'](ig['game']['spawnEntity'](EntityPlatform,0.5*ig['system']['realWidth']-0x83,this['baskets'][this['baskets']['length']-0x1]['pos']['y']-this['basketGap'],{
'manager':this,'rawAxis':ig['utils']['getEither'](0x1,-0x1)
})),this['player']=ig['game']['spawnEntity'](EntityPlayer,0.5*ig['system']['realWidth']-79.5,this['baskets'][0x0]['pos']['y']-0xf5,{
'manager':this
}),ig['game']['sortEntitiesDeferred'](),ig['game']['_manager']=this,this['bgPos']=0x0;

},'update':function(){
this['player']['basket']&&this['player']['forcePosition'](),this['parent'](),this['renderUI'](),this['manageBaskets'](),this['player']['handleFall']();
var _0x28b49b=-0x1!==this['player']['_state']?this['player']['_state']:0x0;
ig['game']['screen']['y']=ig['utils']['lerp'](ig['game']['screen']['y'],this['player']['pos']['y']+0.5*this['player']['size']['y']-0.75*ig['system']['realHeight'],0.15),ig['game']['screen']['y']>=this['baskets'][0x0]['pos']['y']-0.75*ig['system']['realHeight']&&(ig['game']['screen']['y']=this['baskets'][0x0]['pos']['y']-0.75*ig['system']['realHeight']),this['bgPos']-=ig['game']['screen']['y']-this['oldScreenY'],this['bgPos']>=ig['system']['realHeight']&&(this['bgPos']=0x0),this['oldScreenY']=ig['game']['screen']['y'],delete _0x28b49b,delete i;

},'resetScene':function(){
for(var _0x4fb315=this['player']['oldBasket']?this['baskets']['indexOf'](this['player']['oldBasket']):0x0;
_0x4fb315<this['baskets']['length'];
_0x4fb315++){
var _0xbc7c10=this['baskets'][_0x4fb315];
_0xbc7c10&&(_0xbc7c10['isUsed']=!0x1,_0xbc7c10['collision']=!0x1);

}this['player']['basket']=this['player']['oldBasket'],this['player']['_state']=-0x1,this['player']['pos']['x']=this['player']['basket']['pos']['x']+Math['abs'](this['player']['basket']['size']['x']-this['player']['size']['x'])/0x2,this['player']['pos']['y']=this['player']['basket']['pos']['y']-0xf5,this['player']['_state']=0x0,this['player']['zIndex']=0x3e6,this['player']['vel']['x']=0x0,ig['game']['sortEntitiesDeferred']();

},'draw':function(){
this['parent'](),this['backdrop']['draw'](ig['game']['screen']['x'],this['bgPos']);

},'renderUI':function(){
this['buttons']['pause']['pos']=ig['responsive']['toAnchor'](-this['buttons']['pause']['size']['x']-0x14,-this['buttons']['pause']['size']['y']-0x14,'bottom-right'),this['buttons']['fullScreen']['pos']=ig['responsive']['toAnchor'](0x14,-this['buttons']['fullScreen']['size']['y']-0x14,'bottom-left');

},'manageBaskets':function(){
this['player']['basket']===this['baskets'][0x2]&&(this['baskets']['shift']()['kill'](),this['baskets']['shift']()['kill']());
if(this['baskets']['length']<this['maxBasket']){
var _0x231e14=ig['utils']['getRandomInRange'](0.5*ig['system']['width']-0.4*this['backdrop']['width'],0.5*ig['system']['realWidth']+0.4*this['backdrop']['width']),_0x1d6b60=ig['utils']['giveMeOneOf']([0x0,0x1,-0x1]),_0x4eec7f=ig['utils']['getEither'](0x0,0x1);
this['baskets']['push'](ig['game']['spawnEntity'](EntityPlatform,_0x231e14,this['baskets'][this['baskets']['length']-0x1]['pos']['y']-this['basketGap'],{
'manager':this,'rawAxis':_0x1d6b60
})),ig['game']['sortEntitiesDeferred'](),0x0===_0x1d6b60?this['baskets']['push'](ig['game']['spawnEntity'](EntityPlatform,_0x231e14,this['baskets'][this['baskets']['length']-0x1]['pos']['y']-this['basketGap'],{
'manager':this,'rawAxis':ig['utils']['getEither'](0x1,-0x1)
})):0x1===_0x4eec7f&&0x5<=this['score']&&(_0x231e14=0.5*ig['system']['width']-this['backdrop']['width'],this['baskets']['push'](ig['game']['spawnEntity'](EntityPlatformDiagsimple,_0x231e14,this['baskets'][this['baskets']['length']-0x1]['pos']['y']-this['basketGap']-0x190,{
'manager':this,'rawAxis':0x1,'originY':this['baskets'][this['baskets']['length']-0x1]['pos']['y']-this['basketGap']-0x190,'hMove':0x1
})),this['baskets']['push'](ig['game']['spawnEntity'](EntityPlatform,_0x231e14,this['baskets'][this['baskets']['length']-0x1]['pos']['y']-this['basketGap']+0x64,{
'manager':this,'rawAxis':ig['utils']['getEither'](0x1,-0x1)
}))),ig['game']['sortEntitiesDeferred']();

}
},'addScore':function(_0x35f08){
this['score']+=_0x35f08;

},'goTo':function(_0x24ed43){
switch(_0x24ed43){
case'PAUSE':this['isPaused']=!0x0,this['disableButtons'](!0x0),this['player']['pause']();
for(_0x24ed43=0x0;
_0x24ed43<this['baskets']['length'];
_0x24ed43++)this['baskets'][_0x24ed43]['pause']();
this['panelPause']['show']();
break;
case'RESUME':this['isPaused']=!0x1,this['disableButtons'](!0x1),this['player']['resume']();
for(_0x24ed43=this['player']['vel']['x']=0x0;
_0x24ed43<this['baskets']['length'];
_0x24ed43++)this['baskets'][_0x24ed43]['resume']();
this['panelPause']['hide']();
break;
case'OVER':(_0x24ed43=localStorage['getItem']('bestScore'))?this['score']>parseInt(_0x24ed43)&&localStorage['setItem']('bestScore',this['score']):localStorage['setItem']('bestScore',this['score']),this['disableButtons'](!0x0);
for(_0x24ed43=0x0;
_0x24ed43<this['baskets']['length'];
_0x24ed43++)this['baskets'][_0x24ed43]['pause']();
this['player']['pause'](),this['lastBasket']=this['player']['oldBasket'],this['player']['pos']={
'x':this['lastBasket']['pos']['x']-0.5*this['lastBasket']['size']['x'],'y':0x1+this['lastBasket']['pos']['y']-this['player']['size']['y']
},this['player']['zIndex']=0x0,ig['game']['sortEntitiesDeferred'](),this['panelOver']['show']();
break;
case'HOME':this['disableButtons'](!0x0),ig['game']['director']['jumpTo'](LevelMenu);
break;
case'CONTINUE':this['disableButtons'](!0x1);
for(_0x24ed43=0x0;
_0x24ed43<this['baskets']['length'];
_0x24ed43++)this['baskets'][_0x24ed43]['resume']();
this['player']['resume'](),this['resetScene'](),this['panelOver']['hide']();

}
},'disableButtons':function(_0x2cb130){
_0x2cb130=_0x2cb130||!0x1;
for(var _0x2727a7 in this['buttons'])this['buttons'][_0x2727a7]['disable']=_0x2cb130;

},'getGraphics':function(){
this['backdrop']=ig['utils']['giveMeOneOf']([new Backdrop('media/graphics/backgrounds/bg2-1.png','media/graphics/backgrounds/bg2-2.png'),new Backdrop('media/graphics/backgrounds/bg3-1.png','media/graphics/backgrounds/bg3-2.png'),new Backdrop('media/graphics/backgrounds/bg4-1.png','media/graphics/backgrounds/bg4-2.png'),new Backdrop('media/graphics/backgrounds/bg5-1.png','media/graphics/backgrounds/bg5-2.png'),new Backdrop('media/graphics/backgrounds/bg6-1.png','media/graphics/backgrounds/bg6-2.png')]),this['player']&&(this['player']['animSheet']=ig['utils']['giveMeOneOf']([new ig['AnimationSheet']('media/graphics/game/sprite/egg-brown.png',0x9f,0xf0),new ig['AnimationSheet']('media/graphics/game/sprite/egg-white.png',0x9f,0xf0),new ig['AnimationSheet']('media/graphics/game/sprite/egg-gold.png',0x9f,0xf0)]),this['player']['addAnim']('idle',0.1,[0x0]),this['player']['currentAnim']=this['player']['anims']['idle']);

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.game')['requires']('impact.image','game.entities.ingame.game-manager','game.entities.ingame.player','game.entities.ingame.platform','game.entities.pointer-selector')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGameManager','x':0x30c,'y':0xa0
},{
'type':'EntityPointerSelector','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.patches.fps-limit-patch','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.data.vector','plugins.data.color-rgb','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.menu','game.levels.game')['defines'](function(){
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
'name':'egg-jump','version':'1.0.0','frameworkVersion':'1.1.2','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),ig['input']['bind'](ig['KEY']['SPACE'],'click'),ig['input']['bind'](ig['KEY']['MOUSE1'],'click'),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['finalize']();
var _0x505b14=localStorage['getItem']('music');
_0x505b14&&(JSON['parse'](_0x505b14)?ig['soundHandler']['unmuteBGM'](!![]):ig['soundHandler']['muteBGM'](!![]));
var _0x30b12e=localStorage['getItem']('sfx');
_0x30b12e&&(JSON['parse'](_0x30b12e)?ig['soundHandler']['unmuteSFX'](!![]):ig['soundHandler']['muteSFX'](!![])),delete _0x505b14,delete _0x30b12e;

},'initData':function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'level':0x1,'score':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x5c5297=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x5c5297,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x5c5297);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0xeaa98b){
console['log'](_0xeaa98b);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats'](),this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelGame]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x4ff9c1){
console['log'](_0x4ff9c1),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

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
ig['system']['startRunLoop']['call'](ig['system']),ig['game']['tweens']['onSystemResume'](),console['log']('Game\x20Resumed');

},'showOverlay':function(_0x14dc80){
for(i=0x0;
i<_0x14dc80['length'];
i++){
if($('#'+_0x14dc80[i]))$('#'+_0x14dc80[i])['show']();
if(document['getElementById'](_0x14dc80[i]))document['getElementById'](_0x14dc80[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x528024){
for(i=0x0;
i<_0x528024['length'];
i++){
if($('#'+_0x528024[i]))$('#'+_0x528024[i])['hide']();
if(document['getElementById'](_0x528024[i]))document['getElementById'](_0x528024[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x4b474a=0x0;
_0x4b474a<this['entities']['length'];
_0x4b474a++){
this['entities'][_0x4b474a]['ignorePause']&&this['entities'][_0x4b474a]['update']();

}
},'checkWhilePaused':function(){
var _0x449009={

};
for(var _0x10fb48=0x0;
_0x10fb48<this['entities']['length'];
_0x10fb48++){
var _0x3bf801=this['entities'][_0x10fb48];
if(_0x3bf801['ignorePause']){
if(_0x3bf801['type']==ig['Entity']['TYPE']['NONE']&&_0x3bf801['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x3bf801['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x1c8138={

},_0x3082af=Math['floor'](_0x3bf801['pos']['x']/this['cellSize']),_0x465efc=Math['floor'](_0x3bf801['pos']['y']/this['cellSize']),_0x489110=Math['floor']((_0x3bf801['pos']['x']+_0x3bf801['size']['x'])/this['cellSize'])+0x1,_0x42d201=Math['floor']((_0x3bf801['pos']['y']+_0x3bf801['size']['y'])/this['cellSize'])+0x1;
for(var _0x350906=_0x3082af;
_0x350906<_0x489110;
_0x350906++){
for(var _0x5aeab3=_0x465efc;
_0x5aeab3<_0x42d201;
_0x5aeab3++){
if(!_0x449009[_0x350906])_0x449009[_0x350906]={

},_0x449009[_0x350906][_0x5aeab3]=[_0x3bf801];
else{
if(!_0x449009[_0x350906][_0x5aeab3])_0x449009[_0x350906][_0x5aeab3]=[_0x3bf801];
else{
var _0x2cc71f=_0x449009[_0x350906][_0x5aeab3];
for(var _0x217255=0x0;
_0x217255<_0x2cc71f['length'];
_0x217255++){
_0x3bf801['touches'](_0x2cc71f[_0x217255])&&!_0x1c8138[_0x2cc71f[_0x217255]['id']]&&(_0x1c8138[_0x2cc71f[_0x217255]['id']]=!![],ig['Entity']['checkPair'](_0x3bf801,_0x2cc71f[_0x217255]));

}_0x2cc71f['push'](_0x3bf801);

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

},'clearCanvas':function(_0x1d48d8,_0xfad2a,_0x511870){
var _0x22d6b9=_0x1d48d8['canvas'];
_0x1d48d8['clearRect'](0x0,0x0,_0xfad2a,_0x511870),_0x22d6b9['style']['display']='none',_0x22d6b9['offsetHeight'],_0x22d6b9['style']['display']='inherit';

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
},'debugCL':function(_0x56d7d1){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x56d7d1)):(this['debug']['length']<0x32?this['debug']['push'](_0x56d7d1):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x56d7d1)),this['debugLine']++),console['log'](_0x56d7d1);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

},'drawVersion':function(){
if(typeof _SETTINGS['Versioning']!=='undefined'&&_SETTINGS['Versioning']!==null){
if(_SETTINGS['Versioning']['DrawVersion']){
var _0x737205=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x737205['save'](),_0x737205['textBaseline']='bottom',_0x737205['textAlign']='left',_0x737205['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x737205['fillStyle']=fillStyle||'#ffffff',_0x737205['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x737205['restore']();

}
}
}
}),ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x31c8aa=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x31c8aa,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x31c8aa,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
