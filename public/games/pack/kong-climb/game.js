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
'Score':'SCORE','Best':'BEST','ON':'ON','OFF':'OFF','TapToStart':'TAP\x20TO\x20START','Play':'PLAY','Settings':'SETTINGS','Paused':'PAUSED','GameOver':'GAME\x20OVER','MoreGames':'MORE\x20GAMES','BGM':'BGM','SFX':'SFX'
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
var _0x316b2b=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x58b87=_0x316b2b['MobileAdInGamePreroll'],_0xc08f1c=_0x58b87+_0x316b2b['MobileAdInGamePreroll2'],_0x316b2b=_0xc08f1c+_0x316b2b['MobileAdInGamePreroll3'],_0x2d131c=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2d131c);
_0x2d131c<=_0x58b87?this['selectedOverlayName']='MobileAdInGamePreroll':_0x2d131c<=_0xc08f1c?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x2d131c<=_0x316b2b&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0xa909c8){
var _0x58622b=_0xa909c8,_0x361af9=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x58622b+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x58622b--;
0x0>_0x58622b&&(clearInterval(_0x361af9),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x2ebba3=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x387ae3=_0x2ebba3['MobileAdInGameHeader'],_0x382fbb=_0x387ae3+_0x2ebba3['MobileAdInGameHeader2'],_0x2ebba3=_0x382fbb+_0x2ebba3['MobileAdInGameHeader3'],_0xf3d9ff=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0xf3d9ff);
_0xf3d9ff<=_0x387ae3?this['selectedOverlayName']='MobileAdInGameHeader':_0xf3d9ff<=_0x382fbb?this['selectedOverlayName']='MobileAdInGameHeader2':_0xf3d9ff<=_0x2ebba3&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x42a11f){
var _0x375839=setInterval(function(){
_0x42a11f--;
0x0>_0x42a11f&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x375839));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x5548f4=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x4cc5e1=_0x5548f4['MobileAdInGameFooter'],_0x249e18=_0x4cc5e1+_0x5548f4['MobileAdInGameFooter2'],_0x5548f4=_0x249e18+_0x5548f4['MobileAdInGameFooter3'],_0x85c3b6=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x85c3b6);
_0x85c3b6<=_0x4cc5e1?this['selectedOverlayName']='MobileAdInGameFooter':_0x85c3b6<=_0x249e18?this['selectedOverlayName']='MobileAdInGameFooter2':_0x85c3b6<=_0x5548f4&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x73ff4e){
var _0x676136=setInterval(function(){
_0x73ff4e--;
0x0>_0x73ff4e&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x676136));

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
var _0x4ed70f=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x9524e8=_0x4ed70f['MobileAdInGameEnd'],_0x3b50e0=_0x9524e8+_0x4ed70f['MobileAdInGameEnd2'],_0x4ed70f=_0x3b50e0+_0x4ed70f['MobileAdInGameEnd3'],_0x442af2=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x442af2);
_0x442af2<=_0x9524e8?this['selectedOverlayName']='MobileAdInGameEnd':_0x442af2<=_0x3b50e0?this['selectedOverlayName']='MobileAdInGameEnd2':_0x442af2<=_0x4ed70f&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x8090b){
var _0x2f16f7=_0x8090b,_0x1b97ce=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x2f16f7+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x2f16f7--;
0x0>_0x2f16f7&&(clearInterval(_0x1b97ce),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0xd9442d,_0x15a369){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0xd9442d['document']?_0x15a369(_0xd9442d,!0x0):function(_0x25a5b3){
if(!_0x25a5b3['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x15a369(_0x25a5b3);

}:_0x15a369(_0xd9442d);

}('undefined'!=typeof window?window:this,function(_0x85c222,_0x5beb9a){
function _0x254e3b(_0x1f7642,_0x1b32aa){
_0x1b32aa=_0x1b32aa||_0x2ea86b;
var _0x51a5c4=_0x1b32aa['createElement']('script');
_0x51a5c4['text']=_0x1f7642;
_0x1b32aa['head']['appendChild'](_0x51a5c4)['parentNode']['removeChild'](_0x51a5c4);

}function _0x3756b6(_0x2c46d4){
var _0x430710=!!_0x2c46d4&&'length'in _0x2c46d4&&_0x2c46d4['length'],_0x468552=_0x37f24d['type'](_0x2c46d4);
return'function'!==_0x468552&&!_0x37f24d['isWindow'](_0x2c46d4)&&('array'===_0x468552||0x0===_0x430710||'number'==typeof _0x430710&&0x0<_0x430710&&_0x430710-0x1 in _0x2c46d4);

}function _0xf16414(_0x1b83b9,_0x50b49f){
return _0x1b83b9['nodeName']&&_0x1b83b9['nodeName']['toLowerCase']()===_0x50b49f['toLowerCase']();

}function _0x3b16fd(_0x81bf41,_0x562b92,_0x5513a8){
return _0x37f24d['isFunction'](_0x562b92)?_0x37f24d['grep'](_0x81bf41,function(_0x464f99,_0x33d190){
return!!_0x562b92['call'](_0x464f99,_0x33d190,_0x464f99)!==_0x5513a8;

}):_0x562b92['nodeType']?_0x37f24d['grep'](_0x81bf41,function(_0x3121c0){
return _0x3121c0===_0x562b92!==_0x5513a8;

}):'string'!=typeof _0x562b92?_0x37f24d['grep'](_0x81bf41,function(_0x3f0018){
return-0x1<_0x413649['call'](_0x562b92,_0x3f0018)!==_0x5513a8;

}):_0x1e70bb['test'](_0x562b92)?_0x37f24d['filter'](_0x562b92,_0x81bf41,_0x5513a8):(_0x562b92=_0x37f24d['filter'](_0x562b92,_0x81bf41),_0x37f24d['grep'](_0x81bf41,function(_0x1a3865){
return-0x1<_0x413649['call'](_0x562b92,_0x1a3865)!==_0x5513a8&&0x1===_0x1a3865['nodeType'];

}));

}function _0x1e0487(_0x5e4abc,_0x2cab82){
for(;
(_0x5e4abc=_0x5e4abc[_0x2cab82])&&0x1!==_0x5e4abc['nodeType'];
);
return _0x5e4abc;

}function _0x57eb55(_0x4f46a2){
return _0x4f46a2;

}function _0x1884e1(_0x63d8c9){
throw _0x63d8c9;

}function _0x47d44a(_0x7eff91,_0x28b9d4,_0x2f77de,_0xc892ba){
var _0x26eab2;
try{
_0x7eff91&&_0x37f24d['isFunction'](_0x26eab2=_0x7eff91['promise'])?_0x26eab2['call'](_0x7eff91)['done'](_0x28b9d4)['fail'](_0x2f77de):_0x7eff91&&_0x37f24d['isFunction'](_0x26eab2=_0x7eff91['then'])?_0x26eab2['call'](_0x7eff91,_0x28b9d4,_0x2f77de):_0x28b9d4['apply'](void 0x0,[_0x7eff91]['slice'](_0xc892ba));

}catch(_0x2d6f12){
_0x2f77de['apply'](void 0x0,[_0x2d6f12]);

}
}function _0x103d2e(){
_0x2ea86b['removeEventListener']('DOMContentLoaded',_0x103d2e);
_0x85c222['removeEventListener']('load',_0x103d2e);
_0x37f24d['ready']();

}function _0x206ebe(){
this['expando']=_0x37f24d['expando']+_0x206ebe['uid']++;

}function _0x3690e6(_0x1fe54a,_0x36cd08,_0x5d8043){
var _0x529578;
if(void 0x0===_0x5d8043&&0x1===_0x1fe54a['nodeType'])if(_0x529578='data-'+_0x36cd08['replace'](_0x2c48ef,'-$&')['toLowerCase'](),_0x5d8043=_0x1fe54a['getAttribute'](_0x529578),'string'==typeof _0x5d8043){
try{
_0x5d8043='true'===_0x5d8043||'false'!==_0x5d8043&&('null'===_0x5d8043?null:_0x5d8043===+_0x5d8043+''?+_0x5d8043:_0x42a273['test'](_0x5d8043)?JSON['parse'](_0x5d8043):_0x5d8043);

}catch(_0x5927c7){

}_0x2b12ac['set'](_0x1fe54a,_0x36cd08,_0x5d8043);

}else _0x5d8043=void 0x0;
return _0x5d8043;

}function _0x4dc9e5(_0x4a9892,_0x1c6e71,_0xcf0d02,_0x1fa3fe){
var _0x27485a,_0x247158=0x1,_0x25203e=0x14,_0x53045f=_0x1fa3fe?function(){
return _0x1fa3fe['cur']();

}:function(){
return _0x37f24d['css'](_0x4a9892,_0x1c6e71,'');

},_0xa8d80c=_0x53045f(),_0x4bd884=_0xcf0d02&&_0xcf0d02[0x3]||(_0x37f24d['cssNumber'][_0x1c6e71]?'':'px'),_0x36a137=(_0x37f24d['cssNumber'][_0x1c6e71]||'px'!==_0x4bd884&&+_0xa8d80c)&&_0x2d9a2d['exec'](_0x37f24d['css'](_0x4a9892,_0x1c6e71));
if(_0x36a137&&_0x36a137[0x3]!==_0x4bd884){
_0x4bd884=_0x4bd884||_0x36a137[0x3];
_0xcf0d02=_0xcf0d02||[];
_0x36a137=+_0xa8d80c||0x1;
do _0x247158=_0x247158||'.5',_0x36a137/=_0x247158,_0x37f24d['style'](_0x4a9892,_0x1c6e71,_0x36a137+_0x4bd884);
while(_0x247158!==(_0x247158=_0x53045f()/_0xa8d80c)&&0x1!==_0x247158&&--_0x25203e);

}return _0xcf0d02&&(_0x36a137=+_0x36a137||+_0xa8d80c||0x0,_0x27485a=_0xcf0d02[0x1]?_0x36a137+(_0xcf0d02[0x1]+0x1)*_0xcf0d02[0x2]:+_0xcf0d02[0x2],_0x1fa3fe&&(_0x1fa3fe['unit']=_0x4bd884,_0x1fa3fe['start']=_0x36a137,_0x1fa3fe['end']=_0x27485a)),_0x27485a;

}function _0x1d6470(_0x126222,_0x5ceac5){
for(var _0xc54adb,_0x5d30d0,_0x503029=[],_0x4aaaf7=0x0,_0x5d4f78=_0x126222['length'];
_0x4aaaf7<_0x5d4f78;
_0x4aaaf7++)if(_0x5d30d0=_0x126222[_0x4aaaf7],_0x5d30d0['style'])if(_0xc54adb=_0x5d30d0['style']['display'],_0x5ceac5){
if('none'===_0xc54adb&&(_0x503029[_0x4aaaf7]=_0x101ca8['get'](_0x5d30d0,'display')||null,_0x503029[_0x4aaaf7]||(_0x5d30d0['style']['display']='')),''===_0x5d30d0['style']['display']&&_0x7ada2c(_0x5d30d0)){
_0xc54adb=_0x503029;
var _0x214da0=_0x4aaaf7,_0xdef894,_0x6aca59=void 0x0;
_0xdef894=_0x5d30d0['ownerDocument'];
var _0x26415c=_0x5d30d0['nodeName'];
_0xdef894=(_0x5d30d0=_0x3229bf[_0x26415c])?_0x5d30d0:(_0x6aca59=_0xdef894['body']['appendChild'](_0xdef894['createElement'](_0x26415c)),_0x5d30d0=_0x37f24d['css'](_0x6aca59,'display'),_0x6aca59['parentNode']['removeChild'](_0x6aca59),'none'===_0x5d30d0&&(_0x5d30d0='block'),_0x3229bf[_0x26415c]=_0x5d30d0,_0x5d30d0);
_0xc54adb[_0x214da0]=_0xdef894;

}
}else'none'!==_0xc54adb&&(_0x503029[_0x4aaaf7]='none',_0x101ca8['set'](_0x5d30d0,'display',_0xc54adb));
for(_0x4aaaf7=0x0;
_0x4aaaf7<_0x5d4f78;
_0x4aaaf7++)null!=_0x503029[_0x4aaaf7]&&(_0x126222[_0x4aaaf7]['style']['display']=_0x503029[_0x4aaaf7]);
return _0x126222;

}function _0x2c15d1(_0x3f274e,_0x1954d8){
var _0x4ed35e;
return _0x4ed35e='undefined'!=typeof _0x3f274e['getElementsByTagName']?_0x3f274e['getElementsByTagName'](_0x1954d8||'*'):'undefined'!=typeof _0x3f274e['querySelectorAll']?_0x3f274e['querySelectorAll'](_0x1954d8||'*'):[],void 0x0===_0x1954d8||_0x1954d8&&_0xf16414(_0x3f274e,_0x1954d8)?_0x37f24d['merge']([_0x3f274e],_0x4ed35e):_0x4ed35e;

}function _0x59bf28(_0x45df64,_0x21c431){
for(var _0x5952f9=0x0,_0x3b93bb=_0x45df64['length'];
_0x5952f9<_0x3b93bb;
_0x5952f9++)_0x101ca8['set'](_0x45df64[_0x5952f9],'globalEval',!_0x21c431||_0x101ca8['get'](_0x21c431[_0x5952f9],'globalEval'));

}function _0x579b8e(_0x5dcb12,_0x55da56,_0x5bdada,_0x24e100,_0x305fb){
for(var _0x185006,_0x5b8094,_0xe874a1,_0x449d5c,_0x313a12=_0x55da56['createDocumentFragment'](),_0x5e49f=[],_0x4d9ff5=0x0,_0xeddeb6=_0x5dcb12['length'];
_0x4d9ff5<_0xeddeb6;
_0x4d9ff5++)if(_0x185006=_0x5dcb12[_0x4d9ff5],_0x185006||0x0===_0x185006)if('object'===_0x37f24d['type'](_0x185006))_0x37f24d['merge'](_0x5e49f,_0x185006['nodeType']?[_0x185006]:_0x185006);
else if(_0x1fee37['test'](_0x185006)){
_0x5b8094=_0x5b8094||_0x313a12['appendChild'](_0x55da56['createElement']('div'));
_0xe874a1=(_0x55bb29['exec'](_0x185006)||['',''])[0x1]['toLowerCase']();
_0xe874a1=_0x52cc73[_0xe874a1]||_0x52cc73['_default'];
_0x5b8094['innerHTML']=_0xe874a1[0x1]+_0x37f24d['htmlPrefilter'](_0x185006)+_0xe874a1[0x2];
for(_0xe874a1=_0xe874a1[0x0];
_0xe874a1--;
)_0x5b8094=_0x5b8094['lastChild'];
_0x37f24d['merge'](_0x5e49f,_0x5b8094['childNodes']);
_0x5b8094=_0x313a12['firstChild'];
_0x5b8094['textContent']='';

}else _0x5e49f['push'](_0x55da56['createTextNode'](_0x185006));
_0x313a12['textContent']='';
for(_0x4d9ff5=0x0;
_0x185006=_0x5e49f[_0x4d9ff5++];
)if(_0x24e100&&-0x1<_0x37f24d['inArray'](_0x185006,_0x24e100))_0x305fb&&_0x305fb['push'](_0x185006);
else if(_0x449d5c=_0x37f24d['contains'](_0x185006['ownerDocument'],_0x185006),_0x5b8094=_0x2c15d1(_0x313a12['appendChild'](_0x185006),'script'),_0x449d5c&&_0x59bf28(_0x5b8094),_0x5bdada)for(_0xe874a1=0x0;
_0x185006=_0x5b8094[_0xe874a1++];
)_0x2c588b['test'](_0x185006['type']||'')&&_0x5bdada['push'](_0x185006);
return _0x313a12;

}function _0x1b390e(){
return!0x0;

}function _0x2421d7(){
return!0x1;

}function _0x19af44(){
try{
return _0x2ea86b['activeElement'];

}catch(_0xa9ad28){

}
}function _0x26c5ad(_0x1bfc07,_0x595012,_0xf6e302,_0x3d2c84,_0x56a36e,_0x40dbe8){
var _0x58c60c,_0x40ed3a;
if('object'==typeof _0x595012){
'string'!=typeof _0xf6e302&&(_0x3d2c84=_0x3d2c84||_0xf6e302,_0xf6e302=void 0x0);
for(_0x40ed3a in _0x595012)_0x26c5ad(_0x1bfc07,_0x40ed3a,_0xf6e302,_0x3d2c84,_0x595012[_0x40ed3a],_0x40dbe8);
return _0x1bfc07;

}if(null==_0x3d2c84&&null==_0x56a36e?(_0x56a36e=_0xf6e302,_0x3d2c84=_0xf6e302=void 0x0):null==_0x56a36e&&('string'==typeof _0xf6e302?(_0x56a36e=_0x3d2c84,_0x3d2c84=void 0x0):(_0x56a36e=_0x3d2c84,_0x3d2c84=_0xf6e302,_0xf6e302=void 0x0)),!0x1===_0x56a36e)_0x56a36e=_0x2421d7;
else if(!_0x56a36e)return _0x1bfc07;
return 0x1===_0x40dbe8&&(_0x58c60c=_0x56a36e,_0x56a36e=function(_0x3867c6){
return _0x37f24d()['off'](_0x3867c6),_0x58c60c['apply'](this,arguments);

},_0x56a36e['guid']=_0x58c60c['guid']||(_0x58c60c['guid']=_0x37f24d['guid']++)),_0x1bfc07['each'](function(){
_0x37f24d['event']['add'](this,_0x595012,_0x56a36e,_0x3d2c84,_0xf6e302);

});

}function _0x54199f(_0x4fe8fa,_0x2af594){
return _0xf16414(_0x4fe8fa,'table')&&_0xf16414(0xb!==_0x2af594['nodeType']?_0x2af594:_0x2af594['firstChild'],'tr')?_0x37f24d('>tbody',_0x4fe8fa)[0x0]||_0x4fe8fa:_0x4fe8fa;

}function _0xe270b3(_0x4528fa){
return _0x4528fa['type']=(null!==_0x4528fa['getAttribute']('type'))+'/'+_0x4528fa['type'],_0x4528fa;

}function _0x21cbe1(_0x28a8f1){
var _0x1f29b6=_0xd6bad['exec'](_0x28a8f1['type']);
return _0x1f29b6?_0x28a8f1['type']=_0x1f29b6[0x1]:_0x28a8f1['removeAttribute']('type'),_0x28a8f1;

}function _0x4998a5(_0x28487f,_0x1b5733){
var _0x1f41ea,_0x144dc8,_0x210924,_0x13f7e3,_0x43d473,_0x16b44d;
if(0x1===_0x1b5733['nodeType']){
if(_0x101ca8['hasData'](_0x28487f)&&(_0x1f41ea=_0x101ca8['access'](_0x28487f),_0x144dc8=_0x101ca8['set'](_0x1b5733,_0x1f41ea),_0x16b44d=_0x1f41ea['events']))for(_0x210924 in(delete _0x144dc8['handle'],_0x144dc8['events']={

},_0x16b44d)){
_0x1f41ea=0x0;
for(_0x144dc8=_0x16b44d[_0x210924]['length'];
_0x1f41ea<_0x144dc8;
_0x1f41ea++)_0x37f24d['event']['add'](_0x1b5733,_0x210924,_0x16b44d[_0x210924][_0x1f41ea]);

}_0x2b12ac['hasData'](_0x28487f)&&(_0x13f7e3=_0x2b12ac['access'](_0x28487f),_0x43d473=_0x37f24d['extend']({

},_0x13f7e3),_0x2b12ac['set'](_0x1b5733,_0x43d473));

}
}function _0x2ac26e(_0x201a49,_0x4f5055,_0x97296d,_0x4871a5){
_0x4f5055=_0x4dd680['apply']([],_0x4f5055);
var _0x413513,_0x2d57bf,_0x536761,_0x552ea5,_0x3d1cae=0x0,_0x28dc90=_0x201a49['length'],_0x43d81f=_0x28dc90-0x1,_0x26c6f6=_0x4f5055[0x0],_0x775146=_0x37f24d['isFunction'](_0x26c6f6);
if(_0x775146||0x1<_0x28dc90&&'string'==typeof _0x26c6f6&&!_0x4a2742['checkClone']&&_0x6912b2['test'](_0x26c6f6))return _0x201a49['each'](function(_0x4928d7){
var _0x5d4ebe=_0x201a49['eq'](_0x4928d7);
_0x775146&&(_0x4f5055[0x0]=_0x26c6f6['call'](this,_0x4928d7,_0x5d4ebe['html']()));
_0x2ac26e(_0x5d4ebe,_0x4f5055,_0x97296d,_0x4871a5);

});
if(_0x28dc90&&(_0x413513=_0x579b8e(_0x4f5055,_0x201a49[0x0]['ownerDocument'],!0x1,_0x201a49,_0x4871a5),_0x2d57bf=_0x413513['firstChild'],0x1===_0x413513['childNodes']['length']&&(_0x413513=_0x2d57bf),_0x2d57bf||_0x4871a5)){
_0x2d57bf=_0x37f24d['map'](_0x2c15d1(_0x413513,'script'),_0xe270b3);
for(_0x536761=_0x2d57bf['length'];
_0x3d1cae<_0x28dc90;
_0x3d1cae++)_0x552ea5=_0x413513,_0x3d1cae!==_0x43d81f&&(_0x552ea5=_0x37f24d['clone'](_0x552ea5,!0x0,!0x0),_0x536761&&_0x37f24d['merge'](_0x2d57bf,_0x2c15d1(_0x552ea5,'script'))),_0x97296d['call'](_0x201a49[_0x3d1cae],_0x552ea5,_0x3d1cae);
if(_0x536761){
_0x413513=_0x2d57bf[_0x2d57bf['length']-0x1]['ownerDocument'];
_0x37f24d['map'](_0x2d57bf,_0x21cbe1);
for(_0x3d1cae=0x0;
_0x3d1cae<_0x536761;
_0x3d1cae++)_0x552ea5=_0x2d57bf[_0x3d1cae],_0x2c588b['test'](_0x552ea5['type']||'')&&!_0x101ca8['access'](_0x552ea5,'globalEval')&&_0x37f24d['contains'](_0x413513,_0x552ea5)&&(_0x552ea5['src']?_0x37f24d['_evalUrl']&&_0x37f24d['_evalUrl'](_0x552ea5['src']):_0x254e3b(_0x552ea5['textContent']['replace'](_0x699d5d,''),_0x413513));

}
}return _0x201a49;

}function _0x4e1dc0(_0x84667d,_0x5fb1b9,_0x13973d){
for(var _0x47eff3=_0x5fb1b9?_0x37f24d['filter'](_0x5fb1b9,_0x84667d):_0x84667d,_0x3dbf58=0x0;
null!=(_0x5fb1b9=_0x47eff3[_0x3dbf58]);
_0x3dbf58++)_0x13973d||0x1!==_0x5fb1b9['nodeType']||_0x37f24d['cleanData'](_0x2c15d1(_0x5fb1b9)),_0x5fb1b9['parentNode']&&(_0x13973d&&_0x37f24d['contains'](_0x5fb1b9['ownerDocument'],_0x5fb1b9)&&_0x59bf28(_0x2c15d1(_0x5fb1b9,'script')),_0x5fb1b9['parentNode']['removeChild'](_0x5fb1b9));
return _0x84667d;

}function _0x5aed0b(_0x504abb,_0x486af8,_0x421366){
var _0x1ed61d,_0x3900d,_0x5c0ca9,_0x349608,_0x48e35f=_0x504abb['style'];
return _0x421366=_0x421366||_0x498999(_0x504abb),_0x421366&&(_0x349608=_0x421366['getPropertyValue'](_0x486af8)||_0x421366[_0x486af8],''!==_0x349608||_0x37f24d['contains'](_0x504abb['ownerDocument'],_0x504abb)||(_0x349608=_0x37f24d['style'](_0x504abb,_0x486af8)),!_0x4a2742['pixelMarginRight']()&&_0x4a841e['test'](_0x349608)&&_0x17d659['test'](_0x486af8)&&(_0x1ed61d=_0x48e35f['width'],_0x3900d=_0x48e35f['minWidth'],_0x5c0ca9=_0x48e35f['maxWidth'],_0x48e35f['minWidth']=_0x48e35f['maxWidth']=_0x48e35f['width']=_0x349608,_0x349608=_0x421366['width'],_0x48e35f['width']=_0x1ed61d,_0x48e35f['minWidth']=_0x3900d,_0x48e35f['maxWidth']=_0x5c0ca9)),void 0x0!==_0x349608?_0x349608+'':_0x349608;

}function _0xff8a67(_0x505b62,_0x141d67){
return{
'get':function(){
return _0x505b62()?void delete this['get']:(this['get']=_0x141d67)['apply'](this,arguments);

}
};

}function _0x4e9562(_0xe3d3d2){
var _0x3dfd60=_0x37f24d['cssProps'][_0xe3d3d2];
if(!_0x3dfd60){
var _0x3dfd60=_0x37f24d['cssProps'],_0x434ce6;
_0x109463:if(_0x434ce6=_0xe3d3d2,!(_0x434ce6 in _0x337671)){
for(var _0x5ae1b1=_0x434ce6[0x0]['toUpperCase']()+_0x434ce6['slice'](0x1),_0x1b5482=_0x85b52a['length'];
_0x1b5482--;
)if(_0x434ce6=_0x85b52a[_0x1b5482]+_0x5ae1b1,_0x434ce6 in _0x337671)break _0x109463;
_0x434ce6=void 0x0;

}_0x3dfd60=_0x3dfd60[_0xe3d3d2]=_0x434ce6||_0xe3d3d2;

}return _0x3dfd60;

}function _0x21d775(_0x2c6f80,_0x7fc2f3,_0x4b3c37){
return(_0x2c6f80=_0x2d9a2d['exec'](_0x7fc2f3))?Math['max'](0x0,_0x2c6f80[0x2]-(_0x4b3c37||0x0))+(_0x2c6f80[0x3]||'px'):_0x7fc2f3;

}function _0x4ab77c(_0xda35f2,_0x4029fd,_0x58ad5d,_0x334c70,_0x1ef38a){
var _0xfba52f=0x0;
for(_0x4029fd=_0x58ad5d===(_0x334c70?'border':'content')?0x4:'width'===_0x4029fd?0x1:0x0;
0x4>_0x4029fd;
_0x4029fd+=0x2)'margin'===_0x58ad5d&&(_0xfba52f+=_0x37f24d['css'](_0xda35f2,_0x58ad5d+_0x45df2b[_0x4029fd],!0x0,_0x1ef38a)),_0x334c70?('content'===_0x58ad5d&&(_0xfba52f-=_0x37f24d['css'](_0xda35f2,'padding'+_0x45df2b[_0x4029fd],!0x0,_0x1ef38a)),'margin'!==_0x58ad5d&&(_0xfba52f-=_0x37f24d['css'](_0xda35f2,'border'+_0x45df2b[_0x4029fd]+'Width',!0x0,_0x1ef38a))):(_0xfba52f+=_0x37f24d['css'](_0xda35f2,'padding'+_0x45df2b[_0x4029fd],!0x0,_0x1ef38a),'padding'!==_0x58ad5d&&(_0xfba52f+=_0x37f24d['css'](_0xda35f2,'border'+_0x45df2b[_0x4029fd]+'Width',!0x0,_0x1ef38a)));
return _0xfba52f;

}function _0x3d9cae(_0x3bede5,_0x90586e,_0x592d92){
var _0x2ac45c,_0xac6164=_0x498999(_0x3bede5),_0x5ca830=_0x5aed0b(_0x3bede5,_0x90586e,_0xac6164),_0x424a85='border-box'===_0x37f24d['css'](_0x3bede5,'boxSizing',!0x1,_0xac6164);
return _0x4a841e['test'](_0x5ca830)?_0x5ca830:(_0x2ac45c=_0x424a85&&(_0x4a2742['boxSizingReliable']()||_0x5ca830===_0x3bede5['style'][_0x90586e]),'auto'===_0x5ca830&&(_0x5ca830=_0x3bede5['offset'+_0x90586e[0x0]['toUpperCase']()+_0x90586e['slice'](0x1)]),_0x5ca830=parseFloat(_0x5ca830)||0x0,_0x5ca830+_0x4ab77c(_0x3bede5,_0x90586e,_0x592d92||(_0x424a85?'border':'content'),_0x2ac45c,_0xac6164)+'px');

}function _0x4ce5d8(_0x135db4,_0x2e0935,_0x14139f,_0x3aa58a,_0x23c3e0){
return new _0x4ce5d8['prototype']['init'](_0x135db4,_0x2e0935,_0x14139f,_0x3aa58a,_0x23c3e0);

}function _0x359af9(){
_0x43e069&&(!0x1===_0x2ea86b['hidden']&&_0x85c222['requestAnimationFrame']?_0x85c222['requestAnimationFrame'](_0x359af9):_0x85c222['setTimeout'](_0x359af9,_0x37f24d['fx']['interval']),_0x37f24d['fx']['tick']());

}function _0x2cc7e4(){
return _0x85c222['setTimeout'](function(){
_0x2088af=void 0x0;

}),_0x2088af=_0x37f24d['now']();

}function _0x30faa4(_0x37558b,_0x26a571){
var _0x5c73d1,_0x38d5f2=0x0,_0x495de1={
'height':_0x37558b
};
for(_0x26a571=_0x26a571?0x1:0x0;
0x4>_0x38d5f2;
_0x38d5f2+=0x2-_0x26a571)_0x5c73d1=_0x45df2b[_0x38d5f2],_0x495de1['margin'+_0x5c73d1]=_0x495de1['padding'+_0x5c73d1]=_0x37558b;
return _0x26a571&&(_0x495de1['opacity']=_0x495de1['width']=_0x37558b),_0x495de1;

}function _0x4579b2(_0x190881,_0x3eaf78,_0x23cb32){
for(var _0x46995e,_0xde04=(_0x41191c['tweeners'][_0x3eaf78]||[])['concat'](_0x41191c['tweeners']['*']),_0x44a593=0x0,_0x50703b=_0xde04['length'];
_0x44a593<_0x50703b;
_0x44a593++)if(_0x46995e=_0xde04[_0x44a593]['call'](_0x23cb32,_0x3eaf78,_0x190881))return _0x46995e;

}function _0x41191c(_0x343b7f,_0x28fee2,_0x794617){
var _0x115655,_0x2ae756,_0x13d37d=0x0,_0x5919dc=_0x41191c['prefilters']['length'],_0x97fba1=_0x37f24d['Deferred']()['always'](function(){
delete _0x21216b['elem'];

}),_0x21216b=function(){
if(_0x2ae756)return!0x1;
for(var _0x478b75=_0x2088af||_0x2cc7e4(),_0x478b75=Math['max'](0x0,_0x38f74e['startTime']+_0x38f74e['duration']-_0x478b75),_0x154fd6=0x1-(_0x478b75/_0x38f74e['duration']||0x0),_0x2c148e=0x0,_0x3bcb82=_0x38f74e['tweens']['length'];
_0x2c148e<_0x3bcb82;
_0x2c148e++)_0x38f74e['tweens'][_0x2c148e]['run'](_0x154fd6);
return _0x97fba1['notifyWith'](_0x343b7f,[_0x38f74e,_0x154fd6,_0x478b75]),0x1>_0x154fd6&&_0x3bcb82?_0x478b75:(_0x3bcb82||_0x97fba1['notifyWith'](_0x343b7f,[_0x38f74e,0x1,0x0]),_0x97fba1['resolveWith'](_0x343b7f,[_0x38f74e]),!0x1);

},_0x38f74e=_0x97fba1['promise']({
'elem':_0x343b7f,'props':_0x37f24d['extend']({

},_0x28fee2),'opts':_0x37f24d['extend'](!0x0,{
'specialEasing':{

},'easing':_0x37f24d['easing']['_default']
},_0x794617),'originalProperties':_0x28fee2,'originalOptions':_0x794617,'startTime':_0x2088af||_0x2cc7e4(),'duration':_0x794617['duration'],'tweens':[],'createTween':function(_0x2da057,_0x553f9e){
var _0x459bcd=_0x37f24d['Tween'](_0x343b7f,_0x38f74e['opts'],_0x2da057,_0x553f9e,_0x38f74e['opts']['specialEasing'][_0x2da057]||_0x38f74e['opts']['easing']);
return _0x38f74e['tweens']['push'](_0x459bcd),_0x459bcd;

},'stop':function(_0x19a574){
var _0x25dbb1=0x0,_0x48ba61=_0x19a574?_0x38f74e['tweens']['length']:0x0;
if(_0x2ae756)return this;
for(_0x2ae756=!0x0;
_0x25dbb1<_0x48ba61;
_0x25dbb1++)_0x38f74e['tweens'][_0x25dbb1]['run'](0x1);
return _0x19a574?(_0x97fba1['notifyWith'](_0x343b7f,[_0x38f74e,0x1,0x0]),_0x97fba1['resolveWith'](_0x343b7f,[_0x38f74e,_0x19a574])):_0x97fba1['rejectWith'](_0x343b7f,[_0x38f74e,_0x19a574]),this;

}
});
_0x28fee2=_0x38f74e['props'];
_0x794617=_0x38f74e['opts']['specialEasing'];
var _0x44b077,_0x2e1a4f,_0x315aa3,_0x58b2cf;
for(_0x115655 in _0x28fee2)if(_0x44b077=_0x37f24d['camelCase'](_0x115655),_0x2e1a4f=_0x794617[_0x44b077],_0x315aa3=_0x28fee2[_0x115655],Array['isArray'](_0x315aa3)&&(_0x2e1a4f=_0x315aa3[0x1],_0x315aa3=_0x28fee2[_0x115655]=_0x315aa3[0x0]),_0x115655!==_0x44b077&&(_0x28fee2[_0x44b077]=_0x315aa3,delete _0x28fee2[_0x115655]),_0x58b2cf=_0x37f24d['cssHooks'][_0x44b077],_0x58b2cf&&'expand'in _0x58b2cf)for(_0x115655 in(_0x315aa3=_0x58b2cf['expand'](_0x315aa3),delete _0x28fee2[_0x44b077],_0x315aa3))_0x115655 in _0x28fee2||(_0x28fee2[_0x115655]=_0x315aa3[_0x115655],_0x794617[_0x115655]=_0x2e1a4f);
else _0x794617[_0x44b077]=_0x2e1a4f;
for(;
_0x13d37d<_0x5919dc;
_0x13d37d++)if(_0x115655=_0x41191c['prefilters'][_0x13d37d]['call'](_0x38f74e,_0x343b7f,_0x28fee2,_0x38f74e['opts']))return _0x37f24d['isFunction'](_0x115655['stop'])&&(_0x37f24d['_queueHooks'](_0x38f74e['elem'],_0x38f74e['opts']['queue'])['stop']=_0x37f24d['proxy'](_0x115655['stop'],_0x115655)),_0x115655;
return _0x37f24d['map'](_0x28fee2,_0x4579b2,_0x38f74e),_0x37f24d['isFunction'](_0x38f74e['opts']['start'])&&_0x38f74e['opts']['start']['call'](_0x343b7f,_0x38f74e),_0x38f74e['progress'](_0x38f74e['opts']['progress'])['done'](_0x38f74e['opts']['done'],_0x38f74e['opts']['complete'])['fail'](_0x38f74e['opts']['fail'])['always'](_0x38f74e['opts']['always']),_0x37f24d['fx']['timer'](_0x37f24d['extend'](_0x21216b,{
'elem':_0x343b7f,'anim':_0x38f74e,'queue':_0x38f74e['opts']['queue']
})),_0x38f74e;

}function _0x25acd9(_0x313538){
return(_0x313538['match'](_0x2b9911)||[])['join']('\x20');

}function _0x3a8160(_0x802511){
return _0x802511['getAttribute']&&_0x802511['getAttribute']('class')||'';

}function _0x5bba68(_0x7f636a,_0x80d3ce,_0x17aab2,_0x3bba40){
var _0x2d0c1c;
if(Array['isArray'](_0x80d3ce))_0x37f24d['each'](_0x80d3ce,function(_0xae7743,_0xa437ad){
_0x17aab2||_0x95fe12['test'](_0x7f636a)?_0x3bba40(_0x7f636a,_0xa437ad):_0x5bba68(_0x7f636a+'['+('object'==typeof _0xa437ad&&null!=_0xa437ad?_0xae7743:'')+']',_0xa437ad,_0x17aab2,_0x3bba40);

});
else if(_0x17aab2||'object'!==_0x37f24d['type'](_0x80d3ce))_0x3bba40(_0x7f636a,_0x80d3ce);
else for(_0x2d0c1c in _0x80d3ce)_0x5bba68(_0x7f636a+'['+_0x2d0c1c+']',_0x80d3ce[_0x2d0c1c],_0x17aab2,_0x3bba40);

}function _0x27ab15(_0x1add5c){
return function(_0x3968a3,_0x69deff){
'string'!=typeof _0x3968a3&&(_0x69deff=_0x3968a3,_0x3968a3='*');
var _0x3df7b7,_0x3234d2=0x0,_0x1f323b=_0x3968a3['toLowerCase']()['match'](_0x2b9911)||[];
if(_0x37f24d['isFunction'](_0x69deff))for(;
_0x3df7b7=_0x1f323b[_0x3234d2++];
)'+'===_0x3df7b7[0x0]?(_0x3df7b7=_0x3df7b7['slice'](0x1)||'*',(_0x1add5c[_0x3df7b7]=_0x1add5c[_0x3df7b7]||[])['unshift'](_0x69deff)):(_0x1add5c[_0x3df7b7]=_0x1add5c[_0x3df7b7]||[])['push'](_0x69deff);

};

}function _0x29fb53(_0x594f3f,_0x6f370d,_0x115095,_0x488d5d){
function _0x4e6baa(_0x3ba6dd){
var _0x2d7183;
return _0x2f313[_0x3ba6dd]=!0x0,_0x37f24d['each'](_0x594f3f[_0x3ba6dd]||[],function(_0x5ccde1,_0x473cc0){
var _0x526e4e=_0x473cc0(_0x6f370d,_0x115095,_0x488d5d);
return'string'!=typeof _0x526e4e||_0x237a45||_0x2f313[_0x526e4e]?_0x237a45?!(_0x2d7183=_0x526e4e):void 0x0:(_0x6f370d['dataTypes']['unshift'](_0x526e4e),_0x4e6baa(_0x526e4e),!0x1);

}),_0x2d7183;

}var _0x2f313={

},_0x237a45=_0x594f3f===_0xd19f60;
return _0x4e6baa(_0x6f370d['dataTypes'][0x0])||!_0x2f313['*']&&_0x4e6baa('*');

}function _0x83a312(_0x1a964c,_0x2a5c08){
var _0x11489a,_0x165552,_0x35b689=_0x37f24d['ajaxSettings']['flatOptions']||{

};
for(_0x11489a in _0x2a5c08)void 0x0!==_0x2a5c08[_0x11489a]&&((_0x35b689[_0x11489a]?_0x1a964c:_0x165552||(_0x165552={

}))[_0x11489a]=_0x2a5c08[_0x11489a]);
return _0x165552&&_0x37f24d['extend'](!0x0,_0x1a964c,_0x165552),_0x1a964c;

}var _0x4d0a58=[],_0x2ea86b=_0x85c222['document'],_0x5e21ab=Object['getPrototypeOf'],_0x55bbc4=_0x4d0a58['slice'],_0x4dd680=_0x4d0a58['concat'],_0x43f4c7=_0x4d0a58['push'],_0x413649=_0x4d0a58['indexOf'],_0xdb1449={

},_0x2e5247=_0xdb1449['toString'],_0x5b54e6=_0xdb1449['hasOwnProperty'],_0x5dcb8b=_0x5b54e6['toString'],_0x134d66=_0x5dcb8b['call'](Object),_0x4a2742={

},_0x37f24d=function(_0x47d70c,_0x1993f2){
return new _0x37f24d['fn']['init'](_0x47d70c,_0x1993f2);

},_0x2dcecd=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x317b70=/^-ms-/,_0x486c0e=/-([a-z])/g,_0x26a596=function(_0x2efcf9,_0xb6d3b1){
return _0xb6d3b1['toUpperCase']();

};
_0x37f24d['fn']=_0x37f24d['prototype']={
'jquery':'3.2.1','constructor':_0x37f24d,'length':0x0,'toArray':function(){
return _0x55bbc4['call'](this);

},'get':function(_0x415618){
return null==_0x415618?_0x55bbc4['call'](this):0x0>_0x415618?this[_0x415618+this['length']]:this[_0x415618];

},'pushStack':function(_0x1f0103){
_0x1f0103=_0x37f24d['merge'](this['constructor'](),_0x1f0103);
return _0x1f0103['prevObject']=this,_0x1f0103;

},'each':function(_0x2bc488){
return _0x37f24d['each'](this,_0x2bc488);

},'map':function(_0x479f14){
return this['pushStack'](_0x37f24d['map'](this,function(_0x213d80,_0x4dafe2){
return _0x479f14['call'](_0x213d80,_0x4dafe2,_0x213d80);

}));

},'slice':function(){
return this['pushStack'](_0x55bbc4['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x38f3ad){
var _0x3ab379=this['length'];
_0x38f3ad=+_0x38f3ad+(0x0>_0x38f3ad?_0x3ab379:0x0);
return this['pushStack'](0x0<=_0x38f3ad&&_0x38f3ad<_0x3ab379?[this[_0x38f3ad]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x43f4c7,'sort':_0x4d0a58['sort'],'splice':_0x4d0a58['splice']
};
_0x37f24d['extend']=_0x37f24d['fn']['extend']=function(){
var _0x5c2468,_0xfd66ef,_0x301652,_0x2b2643,_0x5ddc67,_0x10ae4a,_0x2e995e=arguments[0x0]||{

},_0x14852a=0x1,_0x2c03d0=arguments['length'],_0x118f84=!0x1;
'boolean'==typeof _0x2e995e&&(_0x118f84=_0x2e995e,_0x2e995e=arguments[_0x14852a]||{

},_0x14852a++);
'object'==typeof _0x2e995e||_0x37f24d['isFunction'](_0x2e995e)||(_0x2e995e={

});
for(_0x14852a===_0x2c03d0&&(_0x2e995e=this,_0x14852a--);
_0x14852a<_0x2c03d0;
_0x14852a++)if(null!=(_0x5c2468=arguments[_0x14852a]))for(_0xfd66ef in _0x5c2468)_0x301652=_0x2e995e[_0xfd66ef],_0x2b2643=_0x5c2468[_0xfd66ef],_0x2e995e!==_0x2b2643&&(_0x118f84&&_0x2b2643&&(_0x37f24d['isPlainObject'](_0x2b2643)||(_0x5ddc67=Array['isArray'](_0x2b2643)))?(_0x5ddc67?(_0x5ddc67=!0x1,_0x10ae4a=_0x301652&&Array['isArray'](_0x301652)?_0x301652:[]):_0x10ae4a=_0x301652&&_0x37f24d['isPlainObject'](_0x301652)?_0x301652:{

},_0x2e995e[_0xfd66ef]=_0x37f24d['extend'](_0x118f84,_0x10ae4a,_0x2b2643)):void 0x0!==_0x2b2643&&(_0x2e995e[_0xfd66ef]=_0x2b2643));
return _0x2e995e;

};
_0x37f24d['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x3b1fc5){
throw Error(_0x3b1fc5);

},'noop':function(){

},'isFunction':function(_0x4a0b58){
return'function'===_0x37f24d['type'](_0x4a0b58);

},'isWindow':function(_0x419cf3){
return null!=_0x419cf3&&_0x419cf3===_0x419cf3['window'];

},'isNumeric':function(_0x154649){
var _0x701465=_0x37f24d['type'](_0x154649);
return('number'===_0x701465||'string'===_0x701465)&&!isNaN(_0x154649-parseFloat(_0x154649));

},'isPlainObject':function(_0x59748d){
var _0x2064f5,_0x3783bc;
return!(!_0x59748d||'[object\x20Object]'!==_0x2e5247['call'](_0x59748d))&&(!(_0x2064f5=_0x5e21ab(_0x59748d))||(_0x3783bc=_0x5b54e6['call'](_0x2064f5,'constructor')&&_0x2064f5['constructor'],'function'==typeof _0x3783bc&&_0x5dcb8b['call'](_0x3783bc)===_0x134d66));

},'isEmptyObject':function(_0x2714bd){
for(var _0x5250b2 in _0x2714bd)return!0x1;
return!0x0;

},'type':function(_0x318929){
return null==_0x318929?_0x318929+'':'object'==typeof _0x318929||'function'==typeof _0x318929?_0xdb1449[_0x2e5247['call'](_0x318929)]||'object':typeof _0x318929;

},'globalEval':function(_0x156bf2){
_0x254e3b(_0x156bf2);

},'camelCase':function(_0x347137){
return _0x347137['replace'](_0x317b70,'ms-')['replace'](_0x486c0e,_0x26a596);

},'each':function(_0x2f5b32,_0x473586){
var _0x596687,_0x371d44=0x0;
if(_0x3756b6(_0x2f5b32))for(_0x596687=_0x2f5b32['length'];
_0x371d44<_0x596687&&!0x1!==_0x473586['call'](_0x2f5b32[_0x371d44],_0x371d44,_0x2f5b32[_0x371d44]);
_0x371d44++);
else for(_0x371d44 in _0x2f5b32)if(!0x1===_0x473586['call'](_0x2f5b32[_0x371d44],_0x371d44,_0x2f5b32[_0x371d44]))break;
return _0x2f5b32;

},'trim':function(_0x93e4e4){
return null==_0x93e4e4?'':(_0x93e4e4+'')['replace'](_0x2dcecd,'');

},'makeArray':function(_0x1d2dd0,_0x33b824){
var _0x209ab3=_0x33b824||[];
return null!=_0x1d2dd0&&(_0x3756b6(Object(_0x1d2dd0))?_0x37f24d['merge'](_0x209ab3,'string'==typeof _0x1d2dd0?[_0x1d2dd0]:_0x1d2dd0):_0x43f4c7['call'](_0x209ab3,_0x1d2dd0)),_0x209ab3;

},'inArray':function(_0x295034,_0x35cdf4,_0x43a550){
return null==_0x35cdf4?-0x1:_0x413649['call'](_0x35cdf4,_0x295034,_0x43a550);

},'merge':function(_0x2a32fc,_0x3d6a0b){
for(var _0x8c578e=+_0x3d6a0b['length'],_0x52bf8c=0x0,_0x413bb2=_0x2a32fc['length'];
_0x52bf8c<_0x8c578e;
_0x52bf8c++)_0x2a32fc[_0x413bb2++]=_0x3d6a0b[_0x52bf8c];
return _0x2a32fc['length']=_0x413bb2,_0x2a32fc;

},'grep':function(_0x28e72f,_0x18f5af,_0x56112d){
for(var _0x4eaff1=[],_0xa04198=0x0,_0x53f69a=_0x28e72f['length'],_0x1d9bc2=!_0x56112d;
_0xa04198<_0x53f69a;
_0xa04198++)_0x56112d=!_0x18f5af(_0x28e72f[_0xa04198],_0xa04198),_0x56112d!==_0x1d9bc2&&_0x4eaff1['push'](_0x28e72f[_0xa04198]);
return _0x4eaff1;

},'map':function(_0x22f64e,_0x18e1eb,_0x2fb567){
var _0x280358,_0xa09a0f,_0xf66987=0x0,_0x2c0875=[];
if(_0x3756b6(_0x22f64e))for(_0x280358=_0x22f64e['length'];
_0xf66987<_0x280358;
_0xf66987++)_0xa09a0f=_0x18e1eb(_0x22f64e[_0xf66987],_0xf66987,_0x2fb567),null!=_0xa09a0f&&_0x2c0875['push'](_0xa09a0f);
else for(_0xf66987 in _0x22f64e)_0xa09a0f=_0x18e1eb(_0x22f64e[_0xf66987],_0xf66987,_0x2fb567),null!=_0xa09a0f&&_0x2c0875['push'](_0xa09a0f);
return _0x4dd680['apply']([],_0x2c0875);

},'guid':0x1,'proxy':function(_0x34b72e,_0x18cf60){
var _0x3e5da4,_0x3c81ad,_0x1f8232;
if('string'==typeof _0x18cf60&&(_0x3e5da4=_0x34b72e[_0x18cf60],_0x18cf60=_0x34b72e,_0x34b72e=_0x3e5da4),_0x37f24d['isFunction'](_0x34b72e))return _0x3c81ad=_0x55bbc4['call'](arguments,0x2),_0x1f8232=function(){
return _0x34b72e['apply'](_0x18cf60||this,_0x3c81ad['concat'](_0x55bbc4['call'](arguments)));

},_0x1f8232['guid']=_0x34b72e['guid']=_0x34b72e['guid']||_0x37f24d['guid']++,_0x1f8232;

},'now':Date['now'],'support':_0x4a2742
});
'function'==typeof Symbol&&(_0x37f24d['fn'][Symbol['iterator']]=_0x4d0a58[Symbol['iterator']]);
_0x37f24d['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x4f462b,_0x4f6dbe){
_0xdb1449['[object\x20'+_0x4f6dbe+']']=_0x4f6dbe['toLowerCase']();

});
var _0x5c5de9,_0x479dd6=_0x85c222,_0x5b6a07=function(_0x236900,_0x17ee4e,_0x29d659,_0x110406){
var _0x416f42,_0x43150a,_0xfef682,_0x489b39,_0x336ff7,_0x276967=_0x17ee4e&&_0x17ee4e['ownerDocument'],_0x49d3f8=_0x17ee4e?_0x17ee4e['nodeType']:0x9;
if(_0x29d659=_0x29d659||[],'string'!=typeof _0x236900||!_0x236900||0x1!==_0x49d3f8&&0x9!==_0x49d3f8&&0xb!==_0x49d3f8)return _0x29d659;
if(!_0x110406&&((_0x17ee4e?_0x17ee4e['ownerDocument']||_0x17ee4e:_0x3ca073)!==_0x5d1f8a&&_0x4305f5(_0x17ee4e),_0x17ee4e=_0x17ee4e||_0x5d1f8a,_0x367348)){
if(0xb!==_0x49d3f8&&(_0x489b39=_0x3d8d4a['exec'](_0x236900)))if(_0x416f42=_0x489b39[0x1])if(0x9===_0x49d3f8){
if(!(_0x43150a=_0x17ee4e['getElementById'](_0x416f42)))return _0x29d659;
if(_0x43150a['id']===_0x416f42)return _0x29d659['push'](_0x43150a),_0x29d659;

}else{
if(_0x276967&&(_0x43150a=_0x276967['getElementById'](_0x416f42))&&_0x342d3d(_0x17ee4e,_0x43150a)&&_0x43150a['id']===_0x416f42)return _0x29d659['push'](_0x43150a),_0x29d659;

}else{
if(_0x489b39[0x2])return _0x6edce7['apply'](_0x29d659,_0x17ee4e['getElementsByTagName'](_0x236900)),_0x29d659;
if((_0x416f42=_0x489b39[0x3])&&_0x252971['getElementsByClassName']&&_0x17ee4e['getElementsByClassName'])return _0x6edce7['apply'](_0x29d659,_0x17ee4e['getElementsByClassName'](_0x416f42)),_0x29d659;

}if(_0x252971['qsa']&&!_0x12cac4[_0x236900+'\x20']&&(!_0x300ff9||!_0x300ff9['test'](_0x236900))){
if(0x1!==_0x49d3f8)_0x276967=_0x17ee4e,_0x336ff7=_0x236900;
else if('object'!==_0x17ee4e['nodeName']['toLowerCase']()){
(_0xfef682=_0x17ee4e['getAttribute']('id'))?_0xfef682=_0xfef682['replace'](_0x264913,_0x447fdd):_0x17ee4e['setAttribute']('id',_0xfef682=_0x11576a);
_0x43150a=_0x3eb2bb(_0x236900);
for(_0x416f42=_0x43150a['length'];
_0x416f42--;
)_0x43150a[_0x416f42]='#'+_0xfef682+'\x20'+_0x56eb52(_0x43150a[_0x416f42]);
_0x336ff7=_0x43150a['join'](',');
_0x276967=_0x555044['test'](_0x236900)&&_0x109658(_0x17ee4e['parentNode'])||_0x17ee4e;

}if(_0x336ff7)try{
return _0x6edce7['apply'](_0x29d659,_0x276967['querySelectorAll'](_0x336ff7)),_0x29d659;

}catch(_0x5eacc7){

}finally{
_0xfef682===_0x11576a&&_0x17ee4e['removeAttribute']('id');

}
}
}return _0x98b8be(_0x236900['replace'](_0x25965b,'$1'),_0x17ee4e,_0x29d659,_0x110406);

},_0x1f96e9=function(){
function _0x5dc9e3(_0x5ba147,_0x5b9a89){
return _0x3d4367['push'](_0x5ba147+'\x20')>_0x47d1c['cacheLength']&&delete _0x5dc9e3[_0x3d4367['shift']()],_0x5dc9e3[_0x5ba147+'\x20']=_0x5b9a89;

}var _0x3d4367=[];
return _0x5dc9e3;

},_0x34127e=function(_0x55af8d){
return _0x55af8d[_0x11576a]=!0x0,_0x55af8d;

},_0x18502c=function(_0x396855){
var _0xf53f7f=_0x5d1f8a['createElement']('fieldset');
try{
return!!_0x396855(_0xf53f7f);

}catch(_0x4d05ba){
return!0x1;

}finally{
_0xf53f7f['parentNode']&&_0xf53f7f['parentNode']['removeChild'](_0xf53f7f);

}
},_0x9e410e=function(_0x224967,_0xc9627a){
for(var _0x177fa7=_0x224967['split']('|'),_0x4be6d3=_0x177fa7['length'];
_0x4be6d3--;
)_0x47d1c['attrHandle'][_0x177fa7[_0x4be6d3]]=_0xc9627a;

},_0x43693e=function(_0x48c922,_0x18b901){
var _0x372bb5=_0x18b901&&_0x48c922,_0x299ec4=_0x372bb5&&0x1===_0x48c922['nodeType']&&0x1===_0x18b901['nodeType']&&_0x48c922['sourceIndex']-_0x18b901['sourceIndex'];
if(_0x299ec4)return _0x299ec4;
if(_0x372bb5)for(;
_0x372bb5=_0x372bb5['nextSibling'];
)if(_0x372bb5===_0x18b901)return-0x1;
return _0x48c922?0x1:-0x1;

},_0x2be50b=function(_0x3f092f){
return function(_0x183cbe){
return'input'===_0x183cbe['nodeName']['toLowerCase']()&&_0x183cbe['type']===_0x3f092f;

};

},_0x120e77=function(_0x3d8ee6){
return function(_0x5cc14b){
var _0x39579c=_0x5cc14b['nodeName']['toLowerCase']();
return('input'===_0x39579c||'button'===_0x39579c)&&_0x5cc14b['type']===_0x3d8ee6;

};

},_0x5a0375=function(_0x29ebf3){
return function(_0x4dec38){
return'form'in _0x4dec38?_0x4dec38['parentNode']&&!0x1===_0x4dec38['disabled']?'label'in _0x4dec38?'label'in _0x4dec38['parentNode']?_0x4dec38['parentNode']['disabled']===_0x29ebf3:_0x4dec38['disabled']===_0x29ebf3:_0x4dec38['isDisabled']===_0x29ebf3||_0x4dec38['isDisabled']!==!_0x29ebf3&&_0x18bdb8(_0x4dec38)===_0x29ebf3:_0x4dec38['disabled']===_0x29ebf3:'label'in _0x4dec38&&_0x4dec38['disabled']===_0x29ebf3;

};

},_0x2dd56b=function(_0x17862f){
return _0x34127e(function(_0x31594a){
return _0x31594a=+_0x31594a,_0x34127e(function(_0x4e7a86,_0x2bc33f){
for(var _0x36b87d,_0x201258=_0x17862f([],_0x4e7a86['length'],_0x31594a),_0x51b30d=_0x201258['length'];
_0x51b30d--;
)_0x4e7a86[_0x36b87d=_0x201258[_0x51b30d]]&&(_0x4e7a86[_0x36b87d]=!(_0x2bc33f[_0x36b87d]=_0x4e7a86[_0x36b87d]));

});

});

},_0x109658=function(_0x5e29b2){
return _0x5e29b2&&'undefined'!=typeof _0x5e29b2['getElementsByTagName']&&_0x5e29b2;

},_0x9dce=function(){

},_0x56eb52=function(_0x576763){
for(var _0x435b1d=0x0,_0x37fc7f=_0x576763['length'],_0x103903='';
_0x435b1d<_0x37fc7f;
_0x435b1d++)_0x103903+=_0x576763[_0x435b1d]['value'];
return _0x103903;

},_0x15b48d=function(_0x5719ce,_0x1427b5,_0x2d1fc2){
var _0x2800a8=_0x1427b5['dir'],_0x3a6f19=_0x1427b5['next'],_0x3d7da4=_0x3a6f19||_0x2800a8,_0x517fe7=_0x2d1fc2&&'parentNode'===_0x3d7da4,_0x147e9b=_0x435cba++;
return _0x1427b5['first']?function(_0x1ca50a,_0x5d3677,_0x3f65da){
for(;
_0x1ca50a=_0x1ca50a[_0x2800a8];
)if(0x1===_0x1ca50a['nodeType']||_0x517fe7)return _0x5719ce(_0x1ca50a,_0x5d3677,_0x3f65da);
return!0x1;

}:function(_0x3d8f04,_0x2c86de,_0x5cf5d1){
var _0x26d854,_0xfadf6b,_0x2eed02,_0x15db09=[_0x3be7c5,_0x147e9b];
if(_0x5cf5d1)for(;
_0x3d8f04=_0x3d8f04[_0x2800a8];
){
if((0x1===_0x3d8f04['nodeType']||_0x517fe7)&&_0x5719ce(_0x3d8f04,_0x2c86de,_0x5cf5d1))return!0x0;

}else for(;
_0x3d8f04=_0x3d8f04[_0x2800a8];
)if(0x1===_0x3d8f04['nodeType']||_0x517fe7)if(_0x2eed02=_0x3d8f04[_0x11576a]||(_0x3d8f04[_0x11576a]={

}),_0xfadf6b=_0x2eed02[_0x3d8f04['uniqueID']]||(_0x2eed02[_0x3d8f04['uniqueID']]={

}),_0x3a6f19&&_0x3a6f19===_0x3d8f04['nodeName']['toLowerCase']())_0x3d8f04=_0x3d8f04[_0x2800a8]||_0x3d8f04;
else{
if((_0x26d854=_0xfadf6b[_0x3d7da4])&&_0x26d854[0x0]===_0x3be7c5&&_0x26d854[0x1]===_0x147e9b)return _0x15db09[0x2]=_0x26d854[0x2];
if(_0xfadf6b[_0x3d7da4]=_0x15db09,_0x15db09[0x2]=_0x5719ce(_0x3d8f04,_0x2c86de,_0x5cf5d1))return!0x0;

}return!0x1;

};

},_0x410d88=function(_0x53f4f6){
return 0x1<_0x53f4f6['length']?function(_0x3111ed,_0x4653c7,_0x5aa41e){
for(var _0x953291=_0x53f4f6['length'];
_0x953291--;
)if(!_0x53f4f6[_0x953291](_0x3111ed,_0x4653c7,_0x5aa41e))return!0x1;
return!0x0;

}:_0x53f4f6[0x0];

},_0x4a0927=function(_0x14bcd1,_0x37f8c3,_0x54d424,_0x4c0ee4,_0x3d77ca){
for(var _0xf1e098,_0x151155=[],_0x167f56=0x0,_0x1f011b=_0x14bcd1['length'],_0x4d5912=null!=_0x37f8c3;
_0x167f56<_0x1f011b;
_0x167f56++)(_0xf1e098=_0x14bcd1[_0x167f56])&&(_0x54d424&&!_0x54d424(_0xf1e098,_0x4c0ee4,_0x3d77ca)||(_0x151155['push'](_0xf1e098),_0x4d5912&&_0x37f8c3['push'](_0x167f56)));
return _0x151155;

},_0x35b1a7=function(_0x4244e2,_0x4e95b9,_0x1400c0,_0xbf9836,_0x4c4816,_0x3fff0e){
return _0xbf9836&&!_0xbf9836[_0x11576a]&&(_0xbf9836=_0x35b1a7(_0xbf9836)),_0x4c4816&&!_0x4c4816[_0x11576a]&&(_0x4c4816=_0x35b1a7(_0x4c4816,_0x3fff0e)),_0x34127e(function(_0x4880b0,_0x5e3b1d,_0x26c6ab,_0x38189b){
var _0x492280,_0x4954f9,_0x2c4e06=[],_0x40cde9=[],_0x32fa56=_0x5e3b1d['length'],_0x3692e4;
if(!(_0x3692e4=_0x4880b0)){
_0x3692e4=_0x4e95b9||'*';
for(var _0x2e6790=_0x26c6ab['nodeType']?[_0x26c6ab]:_0x26c6ab,_0x4c57a5=[],_0x2b9c45=0x0,_0x49e1fd=_0x2e6790['length'];
_0x2b9c45<_0x49e1fd;
_0x2b9c45++)_0x5b6a07(_0x3692e4,_0x2e6790[_0x2b9c45],_0x4c57a5);
_0x3692e4=_0x4c57a5;

}_0x3692e4=!_0x4244e2||!_0x4880b0&&_0x4e95b9?_0x3692e4:_0x4a0927(_0x3692e4,_0x2c4e06,_0x4244e2,_0x26c6ab,_0x38189b);
_0x2e6790=_0x1400c0?_0x4c4816||(_0x4880b0?_0x4244e2:_0x32fa56||_0xbf9836)?[]:_0x5e3b1d:_0x3692e4;
if(_0x1400c0&&_0x1400c0(_0x3692e4,_0x2e6790,_0x26c6ab,_0x38189b),_0xbf9836){
_0x492280=_0x4a0927(_0x2e6790,_0x40cde9);
_0xbf9836(_0x492280,[],_0x26c6ab,_0x38189b);
for(_0x26c6ab=_0x492280['length'];
_0x26c6ab--;
)(_0x4954f9=_0x492280[_0x26c6ab])&&(_0x2e6790[_0x40cde9[_0x26c6ab]]=!(_0x3692e4[_0x40cde9[_0x26c6ab]]=_0x4954f9));

}if(_0x4880b0){
if(_0x4c4816||_0x4244e2){
if(_0x4c4816){
_0x492280=[];
for(_0x26c6ab=_0x2e6790['length'];
_0x26c6ab--;
)(_0x4954f9=_0x2e6790[_0x26c6ab])&&_0x492280['push'](_0x3692e4[_0x26c6ab]=_0x4954f9);
_0x4c4816(null,_0x2e6790=[],_0x492280,_0x38189b);

}for(_0x26c6ab=_0x2e6790['length'];
_0x26c6ab--;
)(_0x4954f9=_0x2e6790[_0x26c6ab])&&-0x1<(_0x492280=_0x4c4816?_0x1b88f3(_0x4880b0,_0x4954f9):_0x2c4e06[_0x26c6ab])&&(_0x4880b0[_0x492280]=!(_0x5e3b1d[_0x492280]=_0x4954f9));

}
}else _0x2e6790=_0x4a0927(_0x2e6790===_0x5e3b1d?_0x2e6790['splice'](_0x32fa56,_0x2e6790['length']):_0x2e6790),_0x4c4816?_0x4c4816(null,_0x5e3b1d,_0x2e6790,_0x38189b):_0x6edce7['apply'](_0x5e3b1d,_0x2e6790);

});

},_0xf7b4a9=function(_0x56bc86){
var _0x1ba5fe,_0x22ef8d,_0x218525,_0x1fbe04=_0x56bc86['length'],_0x41ad10=_0x47d1c['relative'][_0x56bc86[0x0]['type']];
_0x22ef8d=_0x41ad10||_0x47d1c['relative']['\x20'];
for(var _0x494a41=_0x41ad10?0x1:0x0,_0x54af8f=_0x15b48d(function(_0x477cd3){
return _0x477cd3===_0x1ba5fe;

},_0x22ef8d,!0x0),_0x997925=_0x15b48d(function(_0xf98787){
return-0x1<_0x1b88f3(_0x1ba5fe,_0xf98787);

},_0x22ef8d,!0x0),_0x298984=[function(_0x49b97d,_0x5bf9b8,_0x42ee2f){
_0x49b97d=!_0x41ad10&&(_0x42ee2f||_0x5bf9b8!==_0xe827b)||((_0x1ba5fe=_0x5bf9b8)['nodeType']?_0x54af8f(_0x49b97d,_0x5bf9b8,_0x42ee2f):_0x997925(_0x49b97d,_0x5bf9b8,_0x42ee2f));
return _0x1ba5fe=null,_0x49b97d;

}];
_0x494a41<_0x1fbe04;
_0x494a41++)if(_0x22ef8d=_0x47d1c['relative'][_0x56bc86[_0x494a41]['type']])_0x298984=[_0x15b48d(_0x410d88(_0x298984),_0x22ef8d)];
else{
if(_0x22ef8d=_0x47d1c['filter'][_0x56bc86[_0x494a41]['type']]['apply'](null,_0x56bc86[_0x494a41]['matches']),_0x22ef8d[_0x11576a]){
for(_0x218525=++_0x494a41;
_0x218525<_0x1fbe04&&!_0x47d1c['relative'][_0x56bc86[_0x218525]['type']];
_0x218525++);
return _0x35b1a7(0x1<_0x494a41&&_0x410d88(_0x298984),0x1<_0x494a41&&_0x56eb52(_0x56bc86['slice'](0x0,_0x494a41-0x1)['concat']({
'value':'\x20'===_0x56bc86[_0x494a41-0x2]['type']?'*':''
}))['replace'](_0x25965b,'$1'),_0x22ef8d,_0x494a41<_0x218525&&_0xf7b4a9(_0x56bc86['slice'](_0x494a41,_0x218525)),_0x218525<_0x1fbe04&&_0xf7b4a9(_0x56bc86=_0x56bc86['slice'](_0x218525)),_0x218525<_0x1fbe04&&_0x56eb52(_0x56bc86));

}_0x298984['push'](_0x22ef8d);

}return _0x410d88(_0x298984);

},_0x3b9f31,_0x252971,_0x47d1c,_0x4d99cd,_0x436f21,_0x3eb2bb,_0x5a2be4,_0x98b8be,_0xe827b,_0x278d1c,_0x14168a,_0x4305f5,_0x5d1f8a,_0x2b5464,_0x367348,_0x300ff9,_0x5e94df,_0x2995ae,_0x342d3d,_0x11576a='sizzle'+0x1*new Date(),_0x3ca073=_0x479dd6['document'],_0x3be7c5=0x0,_0x435cba=0x0,_0x114f03=_0x1f96e9(),_0x398639=_0x1f96e9(),_0x12cac4=_0x1f96e9(),_0x3ab949=function(_0x29e0f2,_0xb233e5){
return _0x29e0f2===_0xb233e5&&(_0x14168a=!0x0),0x0;

},_0x4ee4b0={

}['hasOwnProperty'],_0x3123a9=[],_0x4cd12f=_0x3123a9['pop'],_0x510177=_0x3123a9['push'],_0x6edce7=_0x3123a9['push'],_0x2eac03=_0x3123a9['slice'],_0x1b88f3=function(_0x456e56,_0x53bc7c){
for(var _0x22013c=0x0,_0x5472d5=_0x456e56['length'];
_0x22013c<_0x5472d5;
_0x22013c++)if(_0x456e56[_0x22013c]===_0x53bc7c)return _0x22013c;
return-0x1;

},_0x1486af=/[\x20\t\r\n\f]+/g,_0x25965b=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x1cd359=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x13abee=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x31e384=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x510bb=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x26c8c1=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x21545c={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x56bc07=/^(?:input|select|textarea|button)$/i,_0x156969=/^h\d$/i,_0x1bbb3a=/^[^{
]+\{
\s*\[native \w/,_0x3d8d4a=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x555044=/[+~]/,_0x44d393=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x380a2d=function(_0xe8d2ca,_0x118f8c,_0x33dcdb){
_0xe8d2ca='0x'+_0x118f8c-0x10000;
return _0xe8d2ca!==_0xe8d2ca||_0x33dcdb?_0x118f8c:0x0>_0xe8d2ca?String['fromCharCode'](_0xe8d2ca+0x10000):String['fromCharCode'](_0xe8d2ca>>0xa|0xd800,0x3ff&_0xe8d2ca|0xdc00);

},_0x264913=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x447fdd=function(_0x23d27d,_0xb95b08){
return _0xb95b08?' '===_0x23d27d?'�':_0x23d27d['slice'](0x0,-0x1)+'\x5c'+_0x23d27d['charCodeAt'](_0x23d27d['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x23d27d;

},_0x168a1c=function(){
_0x4305f5();

},_0x18bdb8=_0x15b48d(function(_0x138d42){
return!0x0===_0x138d42['disabled']&&('form'in _0x138d42||'label'in _0x138d42);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x6edce7['apply'](_0x3123a9=_0x2eac03['call'](_0x3ca073['childNodes']),_0x3ca073['childNodes']),_0x3123a9[_0x3ca073['childNodes']['length']]['nodeType'];

}catch(_0x1b3157){
_0x6edce7={
'apply':_0x3123a9['length']?function(_0x4ea344,_0x2c2ad3){
_0x510177['apply'](_0x4ea344,_0x2eac03['call'](_0x2c2ad3));

}:function(_0x8ff91c,_0x5daf15){
for(var _0x1fbd33=_0x8ff91c['length'],_0x37d7ae=0x0;
_0x8ff91c[_0x1fbd33++]=_0x5daf15[_0x37d7ae++];
);
_0x8ff91c['length']=_0x1fbd33-0x1;

}
};

}_0x252971=_0x5b6a07['support']={

};
_0x436f21=_0x5b6a07['isXML']=function(_0x583dee){
_0x583dee=_0x583dee&&(_0x583dee['ownerDocument']||_0x583dee)['documentElement'];
return!!_0x583dee&&'HTML'!==_0x583dee['nodeName'];

};
_0x4305f5=_0x5b6a07['setDocument']=function(_0x20fc43){
var _0x44669a,_0x31a4b6;
_0x20fc43=_0x20fc43?_0x20fc43['ownerDocument']||_0x20fc43:_0x3ca073;
return _0x20fc43!==_0x5d1f8a&&0x9===_0x20fc43['nodeType']&&_0x20fc43['documentElement']?(_0x5d1f8a=_0x20fc43,_0x2b5464=_0x5d1f8a['documentElement'],_0x367348=!_0x436f21(_0x5d1f8a),_0x3ca073!==_0x5d1f8a&&(_0x31a4b6=_0x5d1f8a['defaultView'])&&_0x31a4b6['top']!==_0x31a4b6&&(_0x31a4b6['addEventListener']?_0x31a4b6['addEventListener']('unload',_0x168a1c,!0x1):_0x31a4b6['attachEvent']&&_0x31a4b6['attachEvent']('onunload',_0x168a1c)),_0x252971['attributes']=_0x18502c(function(_0x1b15f1){
return _0x1b15f1['className']='i',!_0x1b15f1['getAttribute']('className');

}),_0x252971['getElementsByTagName']=_0x18502c(function(_0xdaba81){
return _0xdaba81['appendChild'](_0x5d1f8a['createComment']('')),!_0xdaba81['getElementsByTagName']('*')['length'];

}),_0x252971['getElementsByClassName']=_0x1bbb3a['test'](_0x5d1f8a['getElementsByClassName']),_0x252971['getById']=_0x18502c(function(_0x391773){
return _0x2b5464['appendChild'](_0x391773)['id']=_0x11576a,!_0x5d1f8a['getElementsByName']||!_0x5d1f8a['getElementsByName'](_0x11576a)['length'];

}),_0x252971['getById']?(_0x47d1c['filter']['ID']=function(_0x3e3057){
var _0x3e9b3c=_0x3e3057['replace'](_0x44d393,_0x380a2d);
return function(_0x39cd30){
return _0x39cd30['getAttribute']('id')===_0x3e9b3c;

};

},_0x47d1c['find']['ID']=function(_0x31b328,_0x58cda1){
if('undefined'!=typeof _0x58cda1['getElementById']&&_0x367348){
var _0x2d5e90=_0x58cda1['getElementById'](_0x31b328);
return _0x2d5e90?[_0x2d5e90]:[];

}
}):(_0x47d1c['filter']['ID']=function(_0x5ba3e6){
var _0x40a552=_0x5ba3e6['replace'](_0x44d393,_0x380a2d);
return function(_0x57beb0){
return(_0x57beb0='undefined'!=typeof _0x57beb0['getAttributeNode']&&_0x57beb0['getAttributeNode']('id'))&&_0x57beb0['value']===_0x40a552;

};

},_0x47d1c['find']['ID']=function(_0x178214,_0x4babfe){
if('undefined'!=typeof _0x4babfe['getElementById']&&_0x367348){
var _0x3bfee6,_0x19c8b0,_0x7ea3df,_0x1945b0=_0x4babfe['getElementById'](_0x178214);
if(_0x1945b0){
if(_0x3bfee6=_0x1945b0['getAttributeNode']('id'),_0x3bfee6&&_0x3bfee6['value']===_0x178214)return[_0x1945b0];
_0x7ea3df=_0x4babfe['getElementsByName'](_0x178214);
for(_0x19c8b0=0x0;
_0x1945b0=_0x7ea3df[_0x19c8b0++];
)if(_0x3bfee6=_0x1945b0['getAttributeNode']('id'),_0x3bfee6&&_0x3bfee6['value']===_0x178214)return[_0x1945b0];

}return[];

}
}),_0x47d1c['find']['TAG']=_0x252971['getElementsByTagName']?function(_0x4e2ee5,_0x1f8160){
return'undefined'!=typeof _0x1f8160['getElementsByTagName']?_0x1f8160['getElementsByTagName'](_0x4e2ee5):_0x252971['qsa']?_0x1f8160['querySelectorAll'](_0x4e2ee5):void 0x0;

}:function(_0x30a8d9,_0x2efc3b){
var _0xdb32a2,_0x39ca78=[],_0x49bb84=0x0,_0x92e417=_0x2efc3b['getElementsByTagName'](_0x30a8d9);
if('*'===_0x30a8d9){
for(;
_0xdb32a2=_0x92e417[_0x49bb84++];
)0x1===_0xdb32a2['nodeType']&&_0x39ca78['push'](_0xdb32a2);
return _0x39ca78;

}return _0x92e417;

},_0x47d1c['find']['CLASS']=_0x252971['getElementsByClassName']&&function(_0x2475e2,_0x1c9539){
if('undefined'!=typeof _0x1c9539['getElementsByClassName']&&_0x367348)return _0x1c9539['getElementsByClassName'](_0x2475e2);

},_0x5e94df=[],_0x300ff9=[],(_0x252971['qsa']=_0x1bbb3a['test'](_0x5d1f8a['querySelectorAll']))&&(_0x18502c(function(_0x4a85ff){
_0x2b5464['appendChild'](_0x4a85ff)['innerHTML']='<a\x20id=\x27'+_0x11576a+'\x27></a><select\x20id=\x27'+_0x11576a+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x4a85ff['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x300ff9['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x4a85ff['querySelectorAll']('[selected]')['length']||_0x300ff9['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x4a85ff['querySelectorAll']('[id~='+_0x11576a+'-]')['length']||_0x300ff9['push']('~=');
_0x4a85ff['querySelectorAll'](':checked')['length']||_0x300ff9['push'](':checked');
_0x4a85ff['querySelectorAll']('a#'+_0x11576a+'+*')['length']||_0x300ff9['push']('.#.+[+~]');

}),_0x18502c(function(_0x34f279){
_0x34f279['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x3b0f50=_0x5d1f8a['createElement']('input');
_0x3b0f50['setAttribute']('type','hidden');
_0x34f279['appendChild'](_0x3b0f50)['setAttribute']('name','D');
_0x34f279['querySelectorAll']('[name=d]')['length']&&_0x300ff9['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x34f279['querySelectorAll'](':enabled')['length']&&_0x300ff9['push'](':enabled',':disabled');
_0x2b5464['appendChild'](_0x34f279)['disabled']=!0x0;
0x2!==_0x34f279['querySelectorAll'](':disabled')['length']&&_0x300ff9['push'](':enabled',':disabled');
_0x34f279['querySelectorAll']('*,:x');
_0x300ff9['push'](',.*:');

})),(_0x252971['matchesSelector']=_0x1bbb3a['test'](_0x2995ae=_0x2b5464['matches']||_0x2b5464['webkitMatchesSelector']||_0x2b5464['mozMatchesSelector']||_0x2b5464['oMatchesSelector']||_0x2b5464['msMatchesSelector']))&&_0x18502c(function(_0x58993){
_0x252971['disconnectedMatch']=_0x2995ae['call'](_0x58993,'*');
_0x2995ae['call'](_0x58993,'[s!=\x27\x27]:x');
_0x5e94df['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x300ff9=_0x300ff9['length']&&RegExp(_0x300ff9['join']('|')),_0x5e94df=_0x5e94df['length']&&RegExp(_0x5e94df['join']('|')),_0x44669a=_0x1bbb3a['test'](_0x2b5464['compareDocumentPosition']),_0x342d3d=_0x44669a||_0x1bbb3a['test'](_0x2b5464['contains'])?function(_0x5f0734,_0x3fd0e8){
var _0x13534d=0x9===_0x5f0734['nodeType']?_0x5f0734['documentElement']:_0x5f0734,_0xbe702d=_0x3fd0e8&&_0x3fd0e8['parentNode'];
return _0x5f0734===_0xbe702d||!(!_0xbe702d||0x1!==_0xbe702d['nodeType']||!(_0x13534d['contains']?_0x13534d['contains'](_0xbe702d):_0x5f0734['compareDocumentPosition']&&0x10&_0x5f0734['compareDocumentPosition'](_0xbe702d)));

}:function(_0x3d5710,_0xd57c8d){
if(_0xd57c8d)for(;
_0xd57c8d=_0xd57c8d['parentNode'];
)if(_0xd57c8d===_0x3d5710)return!0x0;
return!0x1;

},_0x3ab949=_0x44669a?function(_0x4dc664,_0x1d3343){
if(_0x4dc664===_0x1d3343)return _0x14168a=!0x0,0x0;
var _0x298222=!_0x4dc664['compareDocumentPosition']-!_0x1d3343['compareDocumentPosition'];
return _0x298222?_0x298222:(_0x298222=(_0x4dc664['ownerDocument']||_0x4dc664)===(_0x1d3343['ownerDocument']||_0x1d3343)?_0x4dc664['compareDocumentPosition'](_0x1d3343):0x1,0x1&_0x298222||!_0x252971['sortDetached']&&_0x1d3343['compareDocumentPosition'](_0x4dc664)===_0x298222?_0x4dc664===_0x5d1f8a||_0x4dc664['ownerDocument']===_0x3ca073&&_0x342d3d(_0x3ca073,_0x4dc664)?-0x1:_0x1d3343===_0x5d1f8a||_0x1d3343['ownerDocument']===_0x3ca073&&_0x342d3d(_0x3ca073,_0x1d3343)?0x1:_0x278d1c?_0x1b88f3(_0x278d1c,_0x4dc664)-_0x1b88f3(_0x278d1c,_0x1d3343):0x0:0x4&_0x298222?-0x1:0x1);

}:function(_0x2c819e,_0x1b94d6){
if(_0x2c819e===_0x1b94d6)return _0x14168a=!0x0,0x0;
var _0x2f88b3,_0x23fddb=0x0;
_0x2f88b3=_0x2c819e['parentNode'];
var _0x39f544=_0x1b94d6['parentNode'],_0x1def1b=[_0x2c819e],_0x353a20=[_0x1b94d6];
if(!_0x2f88b3||!_0x39f544)return _0x2c819e===_0x5d1f8a?-0x1:_0x1b94d6===_0x5d1f8a?0x1:_0x2f88b3?-0x1:_0x39f544?0x1:_0x278d1c?_0x1b88f3(_0x278d1c,_0x2c819e)-_0x1b88f3(_0x278d1c,_0x1b94d6):0x0;
if(_0x2f88b3===_0x39f544)return _0x43693e(_0x2c819e,_0x1b94d6);
for(_0x2f88b3=_0x2c819e;
_0x2f88b3=_0x2f88b3['parentNode'];
)_0x1def1b['unshift'](_0x2f88b3);
for(_0x2f88b3=_0x1b94d6;
_0x2f88b3=_0x2f88b3['parentNode'];
)_0x353a20['unshift'](_0x2f88b3);
for(;
_0x1def1b[_0x23fddb]===_0x353a20[_0x23fddb];
)_0x23fddb++;
return _0x23fddb?_0x43693e(_0x1def1b[_0x23fddb],_0x353a20[_0x23fddb]):_0x1def1b[_0x23fddb]===_0x3ca073?-0x1:_0x353a20[_0x23fddb]===_0x3ca073?0x1:0x0;

},_0x5d1f8a):_0x5d1f8a;

};
_0x5b6a07['matches']=function(_0x2986ba,_0x54fdc5){
return _0x5b6a07(_0x2986ba,null,null,_0x54fdc5);

};
_0x5b6a07['matchesSelector']=function(_0x492781,_0x12b822){
if((_0x492781['ownerDocument']||_0x492781)!==_0x5d1f8a&&_0x4305f5(_0x492781),_0x12b822=_0x12b822['replace'](_0x31e384,'=\x27$1\x27]'),_0x252971['matchesSelector']&&_0x367348&&!_0x12cac4[_0x12b822+'\x20']&&(!_0x5e94df||!_0x5e94df['test'](_0x12b822))&&(!_0x300ff9||!_0x300ff9['test'](_0x12b822)))try{
var _0x10e210=_0x2995ae['call'](_0x492781,_0x12b822);
if(_0x10e210||_0x252971['disconnectedMatch']||_0x492781['document']&&0xb!==_0x492781['document']['nodeType'])return _0x10e210;

}catch(_0x112383){

}return 0x0<_0x5b6a07(_0x12b822,_0x5d1f8a,null,[_0x492781])['length'];

};
_0x5b6a07['contains']=function(_0x3baded,_0x11e7b7){
return(_0x3baded['ownerDocument']||_0x3baded)!==_0x5d1f8a&&_0x4305f5(_0x3baded),_0x342d3d(_0x3baded,_0x11e7b7);

};
_0x5b6a07['attr']=function(_0x54066a,_0x4f6a56){
(_0x54066a['ownerDocument']||_0x54066a)!==_0x5d1f8a&&_0x4305f5(_0x54066a);
var _0x1644f7=_0x47d1c['attrHandle'][_0x4f6a56['toLowerCase']()],_0x1644f7=_0x1644f7&&_0x4ee4b0['call'](_0x47d1c['attrHandle'],_0x4f6a56['toLowerCase']())?_0x1644f7(_0x54066a,_0x4f6a56,!_0x367348):void 0x0;
return void 0x0!==_0x1644f7?_0x1644f7:_0x252971['attributes']||!_0x367348?_0x54066a['getAttribute'](_0x4f6a56):(_0x1644f7=_0x54066a['getAttributeNode'](_0x4f6a56))&&_0x1644f7['specified']?_0x1644f7['value']:null;

};
_0x5b6a07['escape']=function(_0x516439){
return(_0x516439+'')['replace'](_0x264913,_0x447fdd);

};
_0x5b6a07['error']=function(_0x4b14be){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x4b14be);

};
_0x5b6a07['uniqueSort']=function(_0x2b1753){
var _0x169f7d,_0x1c2dd0=[],_0x1acccf=0x0,_0x36a105=0x0;
if(_0x14168a=!_0x252971['detectDuplicates'],_0x278d1c=!_0x252971['sortStable']&&_0x2b1753['slice'](0x0),_0x2b1753['sort'](_0x3ab949),_0x14168a){
for(;
_0x169f7d=_0x2b1753[_0x36a105++];
)_0x169f7d===_0x2b1753[_0x36a105]&&(_0x1acccf=_0x1c2dd0['push'](_0x36a105));
for(;
_0x1acccf--;
)_0x2b1753['splice'](_0x1c2dd0[_0x1acccf],0x1);

}return _0x278d1c=null,_0x2b1753;

};
_0x4d99cd=_0x5b6a07['getText']=function(_0x29baaa){
var _0x19c3dd,_0x38d19c='',_0x1e1514=0x0;
if(_0x19c3dd=_0x29baaa['nodeType'])if(0x1===_0x19c3dd||0x9===_0x19c3dd||0xb===_0x19c3dd){
if('string'==typeof _0x29baaa['textContent'])return _0x29baaa['textContent'];
for(_0x29baaa=_0x29baaa['firstChild'];
_0x29baaa;
_0x29baaa=_0x29baaa['nextSibling'])_0x38d19c+=_0x4d99cd(_0x29baaa);

}else{
if(0x3===_0x19c3dd||0x4===_0x19c3dd)return _0x29baaa['nodeValue'];

}else for(;
_0x19c3dd=_0x29baaa[_0x1e1514++];
)_0x38d19c+=_0x4d99cd(_0x19c3dd);
return _0x38d19c;

};
_0x47d1c=_0x5b6a07['selectors']={
'cacheLength':0x32,'createPseudo':_0x34127e,'match':_0x21545c,'attrHandle':{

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
'ATTR':function(_0x4ddd6b){
return _0x4ddd6b[0x1]=_0x4ddd6b[0x1]['replace'](_0x44d393,_0x380a2d),_0x4ddd6b[0x3]=(_0x4ddd6b[0x3]||_0x4ddd6b[0x4]||_0x4ddd6b[0x5]||'')['replace'](_0x44d393,_0x380a2d),'~='===_0x4ddd6b[0x2]&&(_0x4ddd6b[0x3]='\x20'+_0x4ddd6b[0x3]+'\x20'),_0x4ddd6b['slice'](0x0,0x4);

},'CHILD':function(_0x360920){
return _0x360920[0x1]=_0x360920[0x1]['toLowerCase'](),'nth'===_0x360920[0x1]['slice'](0x0,0x3)?(_0x360920[0x3]||_0x5b6a07['error'](_0x360920[0x0]),_0x360920[0x4]=+(_0x360920[0x4]?_0x360920[0x5]+(_0x360920[0x6]||0x1):0x2*('even'===_0x360920[0x3]||'odd'===_0x360920[0x3])),_0x360920[0x5]=+(_0x360920[0x7]+_0x360920[0x8]||'odd'===_0x360920[0x3])):_0x360920[0x3]&&_0x5b6a07['error'](_0x360920[0x0]),_0x360920;

},'PSEUDO':function(_0x1d5e0b){
var _0x85ab51,_0x4f473d=!_0x1d5e0b[0x6]&&_0x1d5e0b[0x2];
return _0x21545c['CHILD']['test'](_0x1d5e0b[0x0])?null:(_0x1d5e0b[0x3]?_0x1d5e0b[0x2]=_0x1d5e0b[0x4]||_0x1d5e0b[0x5]||'':_0x4f473d&&_0x510bb['test'](_0x4f473d)&&(_0x85ab51=_0x3eb2bb(_0x4f473d,!0x0))&&(_0x85ab51=_0x4f473d['indexOf'](')',_0x4f473d['length']-_0x85ab51)-_0x4f473d['length'])&&(_0x1d5e0b[0x0]=_0x1d5e0b[0x0]['slice'](0x0,_0x85ab51),_0x1d5e0b[0x2]=_0x4f473d['slice'](0x0,_0x85ab51)),_0x1d5e0b['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x464e7e){
var _0x3515ce=_0x464e7e['replace'](_0x44d393,_0x380a2d)['toLowerCase']();
return'*'===_0x464e7e?function(){
return!0x0;

}:function(_0x3f150d){
return _0x3f150d['nodeName']&&_0x3f150d['nodeName']['toLowerCase']()===_0x3515ce;

};

},'CLASS':function(_0x25dfdf){
var _0xa7de25=_0x114f03[_0x25dfdf+'\x20'];
return _0xa7de25||(_0xa7de25=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x25dfdf+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x114f03(_0x25dfdf,function(_0x448dee){
return _0xa7de25['test']('string'==typeof _0x448dee['className']&&_0x448dee['className']||'undefined'!=typeof _0x448dee['getAttribute']&&_0x448dee['getAttribute']('class')||'');

});

},'ATTR':function(_0x415e0d,_0x30d27f,_0x187cd8){
return function(_0x145836){
_0x145836=_0x5b6a07['attr'](_0x145836,_0x415e0d);
return null==_0x145836?'!='===_0x30d27f:!_0x30d27f||(_0x145836+='','='===_0x30d27f?_0x145836===_0x187cd8:'!='===_0x30d27f?_0x145836!==_0x187cd8:'^='===_0x30d27f?_0x187cd8&&0x0===_0x145836['indexOf'](_0x187cd8):'*='===_0x30d27f?_0x187cd8&&-0x1<_0x145836['indexOf'](_0x187cd8):'$='===_0x30d27f?_0x187cd8&&_0x145836['slice'](-_0x187cd8['length'])===_0x187cd8:'~='===_0x30d27f?-0x1<('\x20'+_0x145836['replace'](_0x1486af,'\x20')+'\x20')['indexOf'](_0x187cd8):'|='===_0x30d27f&&(_0x145836===_0x187cd8||_0x145836['slice'](0x0,_0x187cd8['length']+0x1)===_0x187cd8+'-'));

};

},'CHILD':function(_0x12cec6,_0x403024,_0xd7e4b1,_0x5a93e0,_0x45ca0b){
var _0x374675='nth'!==_0x12cec6['slice'](0x0,0x3),_0x183353='last'!==_0x12cec6['slice'](-0x4),_0x10dea3='of-type'===_0x403024;
return 0x1===_0x5a93e0&&0x0===_0x45ca0b?function(_0x20d560){
return!!_0x20d560['parentNode'];

}:function(_0x42f194,_0x2acf82,_0x2c7c4a){
var _0x199fc1,_0x21a26e,_0x2d38ad,_0x1e73ae,_0x5037a6,_0x14b625;
_0x2acf82=_0x374675!==_0x183353?'nextSibling':'previousSibling';
var _0x3d7ab0=_0x42f194['parentNode'],_0x4d114d=_0x10dea3&&_0x42f194['nodeName']['toLowerCase']();
_0x2c7c4a=!_0x2c7c4a&&!_0x10dea3;
var _0x72de3f=!0x1;
if(_0x3d7ab0){
if(_0x374675){
for(;
_0x2acf82;
){
for(_0x1e73ae=_0x42f194;
_0x1e73ae=_0x1e73ae[_0x2acf82];
)if(_0x10dea3?_0x1e73ae['nodeName']['toLowerCase']()===_0x4d114d:0x1===_0x1e73ae['nodeType'])return!0x1;
_0x14b625=_0x2acf82='only'===_0x12cec6&&!_0x14b625&&'nextSibling';

}return!0x0;

}if(_0x14b625=[_0x183353?_0x3d7ab0['firstChild']:_0x3d7ab0['lastChild']],_0x183353&&_0x2c7c4a){
_0x1e73ae=_0x3d7ab0;
_0x2d38ad=_0x1e73ae[_0x11576a]||(_0x1e73ae[_0x11576a]={

});
_0x21a26e=_0x2d38ad[_0x1e73ae['uniqueID']]||(_0x2d38ad[_0x1e73ae['uniqueID']]={

});
_0x199fc1=_0x21a26e[_0x12cec6]||[];
_0x72de3f=(_0x5037a6=_0x199fc1[0x0]===_0x3be7c5&&_0x199fc1[0x1])&&_0x199fc1[0x2];
for(_0x1e73ae=_0x5037a6&&_0x3d7ab0['childNodes'][_0x5037a6];
_0x1e73ae=++_0x5037a6&&_0x1e73ae&&_0x1e73ae[_0x2acf82]||(_0x72de3f=_0x5037a6=0x0)||_0x14b625['pop']();
)if(0x1===_0x1e73ae['nodeType']&&++_0x72de3f&&_0x1e73ae===_0x42f194){
_0x21a26e[_0x12cec6]=[_0x3be7c5,_0x5037a6,_0x72de3f];
break;

}
}else if(_0x2c7c4a&&(_0x1e73ae=_0x42f194,_0x2d38ad=_0x1e73ae[_0x11576a]||(_0x1e73ae[_0x11576a]={

}),_0x21a26e=_0x2d38ad[_0x1e73ae['uniqueID']]||(_0x2d38ad[_0x1e73ae['uniqueID']]={

}),_0x199fc1=_0x21a26e[_0x12cec6]||[],_0x5037a6=_0x199fc1[0x0]===_0x3be7c5&&_0x199fc1[0x1],_0x72de3f=_0x5037a6),!0x1===_0x72de3f)for(;
(_0x1e73ae=++_0x5037a6&&_0x1e73ae&&_0x1e73ae[_0x2acf82]||(_0x72de3f=_0x5037a6=0x0)||_0x14b625['pop']())&&(!(_0x10dea3?_0x1e73ae['nodeName']['toLowerCase']()===_0x4d114d:0x1===_0x1e73ae['nodeType'])||!++_0x72de3f||!(_0x2c7c4a&&(_0x2d38ad=_0x1e73ae[_0x11576a]||(_0x1e73ae[_0x11576a]={

}),_0x21a26e=_0x2d38ad[_0x1e73ae['uniqueID']]||(_0x2d38ad[_0x1e73ae['uniqueID']]={

}),_0x21a26e[_0x12cec6]=[_0x3be7c5,_0x72de3f]),_0x1e73ae===_0x42f194));
);
return _0x72de3f-=_0x45ca0b,_0x72de3f===_0x5a93e0||0x0===_0x72de3f%_0x5a93e0&&0x0<=_0x72de3f/_0x5a93e0;

}
};

},'PSEUDO':function(_0x349af0,_0x494a27){
var _0x2e25e6,_0xa5a8cb=_0x47d1c['pseudos'][_0x349af0]||_0x47d1c['setFilters'][_0x349af0['toLowerCase']()]||_0x5b6a07['error']('unsupported\x20pseudo:\x20'+_0x349af0);
return _0xa5a8cb[_0x11576a]?_0xa5a8cb(_0x494a27):0x1<_0xa5a8cb['length']?(_0x2e25e6=[_0x349af0,_0x349af0,'',_0x494a27],_0x47d1c['setFilters']['hasOwnProperty'](_0x349af0['toLowerCase']())?_0x34127e(function(_0x4bd1d8,_0x490c57){
for(var _0x22771b,_0x5d849d=_0xa5a8cb(_0x4bd1d8,_0x494a27),_0x59ae6c=_0x5d849d['length'];
_0x59ae6c--;
)_0x22771b=_0x1b88f3(_0x4bd1d8,_0x5d849d[_0x59ae6c]),_0x4bd1d8[_0x22771b]=!(_0x490c57[_0x22771b]=_0x5d849d[_0x59ae6c]);

}):function(_0x1960b0){
return _0xa5a8cb(_0x1960b0,0x0,_0x2e25e6);

}):_0xa5a8cb;

}
},'pseudos':{
'not':_0x34127e(function(_0x5a0b9e){
var _0x49a4fc=[],_0x1a978c=[],_0x473314=_0x5a2be4(_0x5a0b9e['replace'](_0x25965b,'$1'));
return _0x473314[_0x11576a]?_0x34127e(function(_0x425ac7,_0xdcee6d,_0x366db0,_0x2f8b6d){
var _0x2b4618;
_0x366db0=_0x473314(_0x425ac7,null,_0x2f8b6d,[]);
for(_0x2f8b6d=_0x425ac7['length'];
_0x2f8b6d--;
)(_0x2b4618=_0x366db0[_0x2f8b6d])&&(_0x425ac7[_0x2f8b6d]=!(_0xdcee6d[_0x2f8b6d]=_0x2b4618));

}):function(_0x12339d,_0x55e708,_0x5337b1){
return _0x49a4fc[0x0]=_0x12339d,_0x473314(_0x49a4fc,null,_0x5337b1,_0x1a978c),_0x49a4fc[0x0]=null,!_0x1a978c['pop']();

};

}),'has':_0x34127e(function(_0x4491db){
return function(_0x54d882){
return 0x0<_0x5b6a07(_0x4491db,_0x54d882)['length'];

};

}),'contains':_0x34127e(function(_0x21b8fe){
return _0x21b8fe=_0x21b8fe['replace'](_0x44d393,_0x380a2d),function(_0x117e7c){
return-0x1<(_0x117e7c['textContent']||_0x117e7c['innerText']||_0x4d99cd(_0x117e7c))['indexOf'](_0x21b8fe);

};

}),'lang':_0x34127e(function(_0x2ce9b8){
return _0x26c8c1['test'](_0x2ce9b8||'')||_0x5b6a07['error']('unsupported\x20lang:\x20'+_0x2ce9b8),_0x2ce9b8=_0x2ce9b8['replace'](_0x44d393,_0x380a2d)['toLowerCase'](),function(_0x1cc414){
var _0xc3f3cc;
do if(_0xc3f3cc=_0x367348?_0x1cc414['lang']:_0x1cc414['getAttribute']('xml:lang')||_0x1cc414['getAttribute']('lang'))return _0xc3f3cc=_0xc3f3cc['toLowerCase'](),_0xc3f3cc===_0x2ce9b8||0x0===_0xc3f3cc['indexOf'](_0x2ce9b8+'-');
while((_0x1cc414=_0x1cc414['parentNode'])&&0x1===_0x1cc414['nodeType']);
return!0x1;

};

}),'target':function(_0x484287){
var _0x24eb8d=_0x479dd6['location']&&_0x479dd6['location']['hash'];
return _0x24eb8d&&_0x24eb8d['slice'](0x1)===_0x484287['id'];

},'root':function(_0x305c18){
return _0x305c18===_0x2b5464;

},'focus':function(_0x149907){
return _0x149907===_0x5d1f8a['activeElement']&&(!_0x5d1f8a['hasFocus']||_0x5d1f8a['hasFocus']())&&!(!_0x149907['type']&&!_0x149907['href']&&!~_0x149907['tabIndex']);

},'enabled':_0x5a0375(!0x1),'disabled':_0x5a0375(!0x0),'checked':function(_0x3885a0){
var _0xd7dd0c=_0x3885a0['nodeName']['toLowerCase']();
return'input'===_0xd7dd0c&&!!_0x3885a0['checked']||'option'===_0xd7dd0c&&!!_0x3885a0['selected'];

},'selected':function(_0x50f3ba){
return _0x50f3ba['parentNode']&&_0x50f3ba['parentNode']['selectedIndex'],!0x0===_0x50f3ba['selected'];

},'empty':function(_0x40a175){
for(_0x40a175=_0x40a175['firstChild'];
_0x40a175;
_0x40a175=_0x40a175['nextSibling'])if(0x6>_0x40a175['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x90f50){
return!_0x47d1c['pseudos']['empty'](_0x90f50);

},'header':function(_0x3aa487){
return _0x156969['test'](_0x3aa487['nodeName']);

},'input':function(_0x16579e){
return _0x56bc07['test'](_0x16579e['nodeName']);

},'button':function(_0x402675){
var _0x517df8=_0x402675['nodeName']['toLowerCase']();
return'input'===_0x517df8&&'button'===_0x402675['type']||'button'===_0x517df8;

},'text':function(_0xf3d0a7){
var _0x3895a4;
return'input'===_0xf3d0a7['nodeName']['toLowerCase']()&&'text'===_0xf3d0a7['type']&&(null==(_0x3895a4=_0xf3d0a7['getAttribute']('type'))||'text'===_0x3895a4['toLowerCase']());

},'first':_0x2dd56b(function(){
return[0x0];

}),'last':_0x2dd56b(function(_0x3b662b,_0x2d26a8){
return[_0x2d26a8-0x1];

}),'eq':_0x2dd56b(function(_0xd17665,_0x1cf28f,_0x2f9d80){
return[0x0>_0x2f9d80?_0x2f9d80+_0x1cf28f:_0x2f9d80];

}),'even':_0x2dd56b(function(_0xec1e4d,_0x1a5cbf){
for(var _0x587096=0x0;
_0x587096<_0x1a5cbf;
_0x587096+=0x2)_0xec1e4d['push'](_0x587096);
return _0xec1e4d;

}),'odd':_0x2dd56b(function(_0x57add3,_0x21d923){
for(var _0x2e7280=0x1;
_0x2e7280<_0x21d923;
_0x2e7280+=0x2)_0x57add3['push'](_0x2e7280);
return _0x57add3;

}),'lt':_0x2dd56b(function(_0xf7ab41,_0x321c66,_0x3a355e){
for(_0x321c66=0x0>_0x3a355e?_0x3a355e+_0x321c66:_0x3a355e;
0x0<=--_0x321c66;
)_0xf7ab41['push'](_0x321c66);
return _0xf7ab41;

}),'gt':_0x2dd56b(function(_0x291f22,_0x5bf085,_0x19d73e){
for(_0x19d73e=0x0>_0x19d73e?_0x19d73e+_0x5bf085:_0x19d73e;
++_0x19d73e<_0x5bf085;
)_0x291f22['push'](_0x19d73e);
return _0x291f22;

})
}
};
_0x47d1c['pseudos']['nth']=_0x47d1c['pseudos']['eq'];
for(_0x3b9f31 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x47d1c['pseudos'][_0x3b9f31]=_0x2be50b(_0x3b9f31);
for(_0x3b9f31 in{
'submit':!0x0,'reset':!0x0
})_0x47d1c['pseudos'][_0x3b9f31]=_0x120e77(_0x3b9f31);
_0x9dce['prototype']=_0x47d1c['filters']=_0x47d1c['pseudos'];
_0x47d1c['setFilters']=new _0x9dce();
_0x3eb2bb=_0x5b6a07['tokenize']=function(_0x128d69,_0x1603d6){
var _0x55e673,_0x629825,_0x55ad22,_0x582d23,_0x16ce63,_0x2ab0e6,_0x5d3cfb;
if(_0x16ce63=_0x398639[_0x128d69+'\x20'])return _0x1603d6?0x0:_0x16ce63['slice'](0x0);
_0x16ce63=_0x128d69;
_0x2ab0e6=[];
for(_0x5d3cfb=_0x47d1c['preFilter'];
_0x16ce63;
){
_0x55e673&&!(_0x629825=_0x1cd359['exec'](_0x16ce63))||(_0x629825&&(_0x16ce63=_0x16ce63['slice'](_0x629825[0x0]['length'])||_0x16ce63),_0x2ab0e6['push'](_0x55ad22=[]));
_0x55e673=!0x1;
(_0x629825=_0x13abee['exec'](_0x16ce63))&&(_0x55e673=_0x629825['shift'](),_0x55ad22['push']({
'value':_0x55e673,'type':_0x629825[0x0]['replace'](_0x25965b,'\x20')
}),_0x16ce63=_0x16ce63['slice'](_0x55e673['length']));
for(_0x582d23 in _0x47d1c['filter'])!(_0x629825=_0x21545c[_0x582d23]['exec'](_0x16ce63))||_0x5d3cfb[_0x582d23]&&!(_0x629825=_0x5d3cfb[_0x582d23](_0x629825))||(_0x55e673=_0x629825['shift'](),_0x55ad22['push']({
'value':_0x55e673,'type':_0x582d23,'matches':_0x629825
}),_0x16ce63=_0x16ce63['slice'](_0x55e673['length']));
if(!_0x55e673)break;

}return _0x1603d6?_0x16ce63['length']:_0x16ce63?_0x5b6a07['error'](_0x128d69):_0x398639(_0x128d69,_0x2ab0e6)['slice'](0x0);

};
_0x5c5de9=(_0x5a2be4=_0x5b6a07['compile']=function(_0x1196b2,_0x1b1f76){
var _0x1e1106,_0x451c8d=[],_0x25ea35=[],_0x3cfa36=_0x12cac4[_0x1196b2+'\x20'];
if(!_0x3cfa36){
_0x1b1f76||(_0x1b1f76=_0x3eb2bb(_0x1196b2));
for(_0x1e1106=_0x1b1f76['length'];
_0x1e1106--;
)_0x3cfa36=_0xf7b4a9(_0x1b1f76[_0x1e1106]),_0x3cfa36[_0x11576a]?_0x451c8d['push'](_0x3cfa36):_0x25ea35['push'](_0x3cfa36);
_0x1e1106=_0x12cac4;
var _0x3567a0=0x0<_0x451c8d['length'],_0x1298d9=0x0<_0x25ea35['length'],_0x3cfa36=function(_0x264924,_0x2e04b6,_0x7a9c5c,_0x1dae77,_0x1dd789){
var _0x5a701d,_0x4da79a,_0x26fc37,_0x3c6df0=0x0,_0x3cbabe='0',_0x3b8529=_0x264924&&[],_0x59fa7c=[],_0xd89bc0=_0xe827b,_0x56e506=_0x264924||_0x1298d9&&_0x47d1c['find']['TAG']('*',_0x1dd789),_0x59f4f3=_0x3be7c5+=null==_0xd89bc0?0x1:Math['random']()||0.1,_0x259284=_0x56e506['length'];
for(_0x1dd789&&(_0xe827b=_0x2e04b6===_0x5d1f8a||_0x2e04b6||_0x1dd789);
_0x3cbabe!==_0x259284&&null!=(_0x5a701d=_0x56e506[_0x3cbabe]);
_0x3cbabe++){
if(_0x1298d9&&_0x5a701d){
_0x4da79a=0x0;
for(_0x2e04b6||_0x5a701d['ownerDocument']===_0x5d1f8a||(_0x4305f5(_0x5a701d),_0x7a9c5c=!_0x367348);
_0x26fc37=_0x25ea35[_0x4da79a++];
)if(_0x26fc37(_0x5a701d,_0x2e04b6||_0x5d1f8a,_0x7a9c5c)){
_0x1dae77['push'](_0x5a701d);
break;

}_0x1dd789&&(_0x3be7c5=_0x59f4f3);

}_0x3567a0&&((_0x5a701d=!_0x26fc37&&_0x5a701d)&&_0x3c6df0--,_0x264924&&_0x3b8529['push'](_0x5a701d));

}if(_0x3c6df0+=_0x3cbabe,_0x3567a0&&_0x3cbabe!==_0x3c6df0){
for(_0x4da79a=0x0;
_0x26fc37=_0x451c8d[_0x4da79a++];
)_0x26fc37(_0x3b8529,_0x59fa7c,_0x2e04b6,_0x7a9c5c);
if(_0x264924){
if(0x0<_0x3c6df0)for(;
_0x3cbabe--;
)_0x3b8529[_0x3cbabe]||_0x59fa7c[_0x3cbabe]||(_0x59fa7c[_0x3cbabe]=_0x4cd12f['call'](_0x1dae77));
_0x59fa7c=_0x4a0927(_0x59fa7c);

}_0x6edce7['apply'](_0x1dae77,_0x59fa7c);
_0x1dd789&&!_0x264924&&0x0<_0x59fa7c['length']&&0x1<_0x3c6df0+_0x451c8d['length']&&_0x5b6a07['uniqueSort'](_0x1dae77);

}return _0x1dd789&&(_0x3be7c5=_0x59f4f3,_0xe827b=_0xd89bc0),_0x3b8529;

},_0x3cfa36=_0x3567a0?_0x34127e(_0x3cfa36):_0x3cfa36,_0x3cfa36=_0x1e1106(_0x1196b2,_0x3cfa36);
_0x3cfa36['selector']=_0x1196b2;

}return _0x3cfa36;

},_0x98b8be=_0x5b6a07['select']=function(_0x11724c,_0x289cc7,_0x4d14b2,_0xef2c10){
var _0x24cd33,_0x4ddbcd,_0x5e45f5,_0x3950ce,_0x12dd8a,_0x2a903f='function'==typeof _0x11724c&&_0x11724c,_0x3ce7c5=!_0xef2c10&&_0x3eb2bb(_0x11724c=_0x2a903f['selector']||_0x11724c);
if(_0x4d14b2=_0x4d14b2||[],0x1===_0x3ce7c5['length']){
if(_0x4ddbcd=_0x3ce7c5[0x0]=_0x3ce7c5[0x0]['slice'](0x0),0x2<_0x4ddbcd['length']&&'ID'===(_0x5e45f5=_0x4ddbcd[0x0])['type']&&0x9===_0x289cc7['nodeType']&&_0x367348&&_0x47d1c['relative'][_0x4ddbcd[0x1]['type']]){
if(_0x289cc7=(_0x47d1c['find']['ID'](_0x5e45f5['matches'][0x0]['replace'](_0x44d393,_0x380a2d),_0x289cc7)||[])[0x0],!_0x289cc7)return _0x4d14b2;
_0x2a903f&&(_0x289cc7=_0x289cc7['parentNode']);
_0x11724c=_0x11724c['slice'](_0x4ddbcd['shift']()['value']['length']);

}for(_0x24cd33=_0x21545c['needsContext']['test'](_0x11724c)?0x0:_0x4ddbcd['length'];
_0x24cd33--&&!(_0x5e45f5=_0x4ddbcd[_0x24cd33],_0x47d1c['relative'][_0x3950ce=_0x5e45f5['type']]);
)if((_0x12dd8a=_0x47d1c['find'][_0x3950ce])&&(_0xef2c10=_0x12dd8a(_0x5e45f5['matches'][0x0]['replace'](_0x44d393,_0x380a2d),_0x555044['test'](_0x4ddbcd[0x0]['type'])&&_0x109658(_0x289cc7['parentNode'])||_0x289cc7))){
if(_0x4ddbcd['splice'](_0x24cd33,0x1),_0x11724c=_0xef2c10['length']&&_0x56eb52(_0x4ddbcd),!_0x11724c)return _0x6edce7['apply'](_0x4d14b2,_0xef2c10),_0x4d14b2;
break;

}
}return(_0x2a903f||_0x5a2be4(_0x11724c,_0x3ce7c5))(_0xef2c10,_0x289cc7,!_0x367348,_0x4d14b2,!_0x289cc7||_0x555044['test'](_0x11724c)&&_0x109658(_0x289cc7['parentNode'])||_0x289cc7),_0x4d14b2;

},_0x252971['sortStable']=_0x11576a['split']('')['sort'](_0x3ab949)['join']('')===_0x11576a,_0x252971['detectDuplicates']=!!_0x14168a,_0x4305f5(),_0x252971['sortDetached']=_0x18502c(function(_0xe0db16){
return 0x1&_0xe0db16['compareDocumentPosition'](_0x5d1f8a['createElement']('fieldset'));

}),_0x18502c(function(_0x44e94e){
return _0x44e94e['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x44e94e['firstChild']['getAttribute']('href');

})||_0x9e410e('type|href|height|width',function(_0x42b6a5,_0x2f4305,_0x41f379){
if(!_0x41f379)return _0x42b6a5['getAttribute'](_0x2f4305,'type'===_0x2f4305['toLowerCase']()?0x1:0x2);

}),_0x252971['attributes']&&_0x18502c(function(_0x2f208a){
return _0x2f208a['innerHTML']='<input/>',_0x2f208a['firstChild']['setAttribute']('value',''),''===_0x2f208a['firstChild']['getAttribute']('value');

})||_0x9e410e('value',function(_0x2ba6f7,_0x277b7e,_0x4dcdd5){
if(!_0x4dcdd5&&'input'===_0x2ba6f7['nodeName']['toLowerCase']())return _0x2ba6f7['defaultValue'];

}),_0x18502c(function(_0x34692e){
return null==_0x34692e['getAttribute']('disabled');

})||_0x9e410e('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x178ee0,_0x168175,_0x1b493d){
var _0x590c97;
if(!_0x1b493d)return!0x0===_0x178ee0[_0x168175]?_0x168175['toLowerCase']():(_0x590c97=_0x178ee0['getAttributeNode'](_0x168175))&&_0x590c97['specified']?_0x590c97['value']:null;

}),_0x5b6a07);
_0x37f24d['find']=_0x5c5de9;
_0x37f24d['expr']=_0x5c5de9['selectors'];
_0x37f24d['expr'][':']=_0x37f24d['expr']['pseudos'];
_0x37f24d['uniqueSort']=_0x37f24d['unique']=_0x5c5de9['uniqueSort'];
_0x37f24d['text']=_0x5c5de9['getText'];
_0x37f24d['isXMLDoc']=_0x5c5de9['isXML'];
_0x37f24d['contains']=_0x5c5de9['contains'];
_0x37f24d['escapeSelector']=_0x5c5de9['escape'];
var _0x35e212=function(_0x207670,_0x1c79b0,_0xebedda){
for(var _0x28ac8c=[],_0x34fd7c=void 0x0!==_0xebedda;
(_0x207670=_0x207670[_0x1c79b0])&&0x9!==_0x207670['nodeType'];
)if(0x1===_0x207670['nodeType']){
if(_0x34fd7c&&_0x37f24d(_0x207670)['is'](_0xebedda))break;
_0x28ac8c['push'](_0x207670);

}return _0x28ac8c;

},_0xd5ec04=function(_0x4cbc14,_0x125177){
for(var _0x4b1f48=[];
_0x4cbc14;
_0x4cbc14=_0x4cbc14['nextSibling'])0x1===_0x4cbc14['nodeType']&&_0x4cbc14!==_0x125177&&_0x4b1f48['push'](_0x4cbc14);
return _0x4b1f48;

},_0x11ea26=_0x37f24d['expr']['match']['needsContext'],_0x48538c=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x1e70bb=/^.[^:#\[\.,]*$/;
_0x37f24d['filter']=function(_0x3b0e99,_0x33442d,_0x14b0a6){
var _0xcabd5b=_0x33442d[0x0];
return _0x14b0a6&&(_0x3b0e99=':not('+_0x3b0e99+')'),0x1===_0x33442d['length']&&0x1===_0xcabd5b['nodeType']?_0x37f24d['find']['matchesSelector'](_0xcabd5b,_0x3b0e99)?[_0xcabd5b]:[]:_0x37f24d['find']['matches'](_0x3b0e99,_0x37f24d['grep'](_0x33442d,function(_0x283657){
return 0x1===_0x283657['nodeType'];

}));

};
_0x37f24d['fn']['extend']({
'find':function(_0x27331c){
var _0x3c8672,_0x5868d9,_0x424cd1=this['length'],_0x27aed1=this;
if('string'!=typeof _0x27331c)return this['pushStack'](_0x37f24d(_0x27331c)['filter'](function(){
for(_0x3c8672=0x0;
_0x3c8672<_0x424cd1;
_0x3c8672++)if(_0x37f24d['contains'](_0x27aed1[_0x3c8672],this))return!0x0;

}));
_0x5868d9=this['pushStack']([]);
for(_0x3c8672=0x0;
_0x3c8672<_0x424cd1;
_0x3c8672++)_0x37f24d['find'](_0x27331c,_0x27aed1[_0x3c8672],_0x5868d9);
return 0x1<_0x424cd1?_0x37f24d['uniqueSort'](_0x5868d9):_0x5868d9;

},'filter':function(_0x4e3f14){
return this['pushStack'](_0x3b16fd(this,_0x4e3f14||[],!0x1));

},'not':function(_0x47b2e8){
return this['pushStack'](_0x3b16fd(this,_0x47b2e8||[],!0x0));

},'is':function(_0x565e68){
return!!_0x3b16fd(this,'string'==typeof _0x565e68&&_0x11ea26['test'](_0x565e68)?_0x37f24d(_0x565e68):_0x565e68||[],!0x1)['length'];

}
});
var _0x41a96a,_0x3d5a56=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x37f24d['fn']['init']=function(_0x1f560b,_0x4d6ff5,_0x125bed){
var _0x1d026f,_0x80b937;
if(!_0x1f560b)return this;
if(_0x125bed=_0x125bed||_0x41a96a,'string'==typeof _0x1f560b){
if(_0x1d026f='<'===_0x1f560b[0x0]&&'>'===_0x1f560b[_0x1f560b['length']-0x1]&&0x3<=_0x1f560b['length']?[null,_0x1f560b,null]:_0x3d5a56['exec'](_0x1f560b),!_0x1d026f||!_0x1d026f[0x1]&&_0x4d6ff5)return!_0x4d6ff5||_0x4d6ff5['jquery']?(_0x4d6ff5||_0x125bed)['find'](_0x1f560b):this['constructor'](_0x4d6ff5)['find'](_0x1f560b);
if(_0x1d026f[0x1]){
if(_0x4d6ff5=_0x4d6ff5 instanceof _0x37f24d?_0x4d6ff5[0x0]:_0x4d6ff5,_0x37f24d['merge'](this,_0x37f24d['parseHTML'](_0x1d026f[0x1],_0x4d6ff5&&_0x4d6ff5['nodeType']?_0x4d6ff5['ownerDocument']||_0x4d6ff5:_0x2ea86b,!0x0)),_0x48538c['test'](_0x1d026f[0x1])&&_0x37f24d['isPlainObject'](_0x4d6ff5))for(_0x1d026f in _0x4d6ff5)_0x37f24d['isFunction'](this[_0x1d026f])?this[_0x1d026f](_0x4d6ff5[_0x1d026f]):this['attr'](_0x1d026f,_0x4d6ff5[_0x1d026f]);
return this;

}return _0x80b937=_0x2ea86b['getElementById'](_0x1d026f[0x2]),_0x80b937&&(this[0x0]=_0x80b937,this['length']=0x1),this;

}return _0x1f560b['nodeType']?(this[0x0]=_0x1f560b,this['length']=0x1,this):_0x37f24d['isFunction'](_0x1f560b)?void 0x0!==_0x125bed['ready']?_0x125bed['ready'](_0x1f560b):_0x1f560b(_0x37f24d):_0x37f24d['makeArray'](_0x1f560b,this);

})['prototype']=_0x37f24d['fn'];
_0x41a96a=_0x37f24d(_0x2ea86b);
var _0x661a9a=/^(?:parents|prev(?:Until|All))/,_0x41a165={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x37f24d['fn']['extend']({
'has':function(_0x19587e){
var _0x4527e7=_0x37f24d(_0x19587e,this),_0x4211e0=_0x4527e7['length'];
return this['filter'](function(){
for(var _0xa4fef0=0x0;
_0xa4fef0<_0x4211e0;
_0xa4fef0++)if(_0x37f24d['contains'](this,_0x4527e7[_0xa4fef0]))return!0x0;

});

},'closest':function(_0xa6884d,_0x3ed91){
var _0x119ccb,_0x3eff98=0x0,_0x3c6f61=this['length'],_0x12a4b0=[],_0x1a8551='string'!=typeof _0xa6884d&&_0x37f24d(_0xa6884d);
if(!_0x11ea26['test'](_0xa6884d))for(;
_0x3eff98<_0x3c6f61;
_0x3eff98++)for(_0x119ccb=this[_0x3eff98];
_0x119ccb&&_0x119ccb!==_0x3ed91;
_0x119ccb=_0x119ccb['parentNode'])if(0xb>_0x119ccb['nodeType']&&(_0x1a8551?-0x1<_0x1a8551['index'](_0x119ccb):0x1===_0x119ccb['nodeType']&&_0x37f24d['find']['matchesSelector'](_0x119ccb,_0xa6884d))){
_0x12a4b0['push'](_0x119ccb);
break;

}return this['pushStack'](0x1<_0x12a4b0['length']?_0x37f24d['uniqueSort'](_0x12a4b0):_0x12a4b0);

},'index':function(_0x45bbd5){
return _0x45bbd5?'string'==typeof _0x45bbd5?_0x413649['call'](_0x37f24d(_0x45bbd5),this[0x0]):_0x413649['call'](this,_0x45bbd5['jquery']?_0x45bbd5[0x0]:_0x45bbd5):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x44d644,_0x46da47){
return this['pushStack'](_0x37f24d['uniqueSort'](_0x37f24d['merge'](this['get'](),_0x37f24d(_0x44d644,_0x46da47))));

},'addBack':function(_0x5ebc51){
return this['add'](null==_0x5ebc51?this['prevObject']:this['prevObject']['filter'](_0x5ebc51));

}
});
_0x37f24d['each']({
'parent':function(_0x38caa3){
return(_0x38caa3=_0x38caa3['parentNode'])&&0xb!==_0x38caa3['nodeType']?_0x38caa3:null;

},'parents':function(_0x4721fe){
return _0x35e212(_0x4721fe,'parentNode');

},'parentsUntil':function(_0x61860e,_0x2b7d8f,_0x4df595){
return _0x35e212(_0x61860e,'parentNode',_0x4df595);

},'next':function(_0x3b0cd2){
return _0x1e0487(_0x3b0cd2,'nextSibling');

},'prev':function(_0x33aefa){
return _0x1e0487(_0x33aefa,'previousSibling');

},'nextAll':function(_0x1c79aa){
return _0x35e212(_0x1c79aa,'nextSibling');

},'prevAll':function(_0x3a5acc){
return _0x35e212(_0x3a5acc,'previousSibling');

},'nextUntil':function(_0x468729,_0x268102,_0xe84ad3){
return _0x35e212(_0x468729,'nextSibling',_0xe84ad3);

},'prevUntil':function(_0x250e27,_0x5c6224,_0x1113f1){
return _0x35e212(_0x250e27,'previousSibling',_0x1113f1);

},'siblings':function(_0x490002){
return _0xd5ec04((_0x490002['parentNode']||{

})['firstChild'],_0x490002);

},'children':function(_0x36cf0b){
return _0xd5ec04(_0x36cf0b['firstChild']);

},'contents':function(_0x310b7b){
return _0xf16414(_0x310b7b,'iframe')?_0x310b7b['contentDocument']:(_0xf16414(_0x310b7b,'template')&&(_0x310b7b=_0x310b7b['content']||_0x310b7b),_0x37f24d['merge']([],_0x310b7b['childNodes']));

}
},function(_0x5773be,_0x4cce35){
_0x37f24d['fn'][_0x5773be]=function(_0x21fdc2,_0x14eb58){
var _0x1a067a=_0x37f24d['map'](this,_0x4cce35,_0x21fdc2);
return'Until'!==_0x5773be['slice'](-0x5)&&(_0x14eb58=_0x21fdc2),_0x14eb58&&'string'==typeof _0x14eb58&&(_0x1a067a=_0x37f24d['filter'](_0x14eb58,_0x1a067a)),0x1<this['length']&&(_0x41a165[_0x5773be]||_0x37f24d['uniqueSort'](_0x1a067a),_0x661a9a['test'](_0x5773be)&&_0x1a067a['reverse']()),this['pushStack'](_0x1a067a);

};

});
var _0x2b9911=/[^\x20\t\r\n\f]+/g;
_0x37f24d['Callbacks']=function(_0x4b01b5){
var _0x512932;
if('string'==typeof _0x4b01b5){
var _0x3ee617={

};
_0x512932=(_0x37f24d['each'](_0x4b01b5['match'](_0x2b9911)||[],function(_0x334428,_0x2a6193){
_0x3ee617[_0x2a6193]=!0x0;

}),_0x3ee617);

}else _0x512932=_0x37f24d['extend']({

},_0x4b01b5);
_0x4b01b5=_0x512932;
var _0x3fb95a,_0x5f0d7b,_0x29de59,_0x389601,_0x33c37e=[],_0x341792=[],_0x49db13=-0x1,_0x487687=function(){
_0x389601=_0x389601||_0x4b01b5['once'];
for(_0x29de59=_0x3fb95a=!0x0;
_0x341792['length'];
_0x49db13=-0x1)for(_0x5f0d7b=_0x341792['shift']();
++_0x49db13<_0x33c37e['length'];
)!0x1===_0x33c37e[_0x49db13]['apply'](_0x5f0d7b[0x0],_0x5f0d7b[0x1])&&_0x4b01b5['stopOnFalse']&&(_0x49db13=_0x33c37e['length'],_0x5f0d7b=!0x1);
_0x4b01b5['memory']||(_0x5f0d7b=!0x1);
_0x3fb95a=!0x1;
_0x389601&&(_0x33c37e=_0x5f0d7b?[]:'');

},_0x4ed78d={
'add':function(){
return _0x33c37e&&(_0x5f0d7b&&!_0x3fb95a&&(_0x49db13=_0x33c37e['length']-0x1,_0x341792['push'](_0x5f0d7b)),function _0x54da8d(_0x351bd7){
_0x37f24d['each'](_0x351bd7,function(_0x3a0438,_0x4636bd){
_0x37f24d['isFunction'](_0x4636bd)?_0x4b01b5['unique']&&_0x4ed78d['has'](_0x4636bd)||_0x33c37e['push'](_0x4636bd):_0x4636bd&&_0x4636bd['length']&&'string'!==_0x37f24d['type'](_0x4636bd)&&_0x54da8d(_0x4636bd);

});

}(arguments),_0x5f0d7b&&!_0x3fb95a&&_0x487687()),this;

},'remove':function(){
return _0x37f24d['each'](arguments,function(_0x5a2325,_0x27fcfe){
for(var _0x26dc8a;
-0x1<(_0x26dc8a=_0x37f24d['inArray'](_0x27fcfe,_0x33c37e,_0x26dc8a));
)_0x33c37e['splice'](_0x26dc8a,0x1),_0x26dc8a<=_0x49db13&&_0x49db13--;

}),this;

},'has':function(_0xbee5b9){
return _0xbee5b9?-0x1<_0x37f24d['inArray'](_0xbee5b9,_0x33c37e):0x0<_0x33c37e['length'];

},'empty':function(){
return _0x33c37e&&(_0x33c37e=[]),this;

},'disable':function(){
return _0x389601=_0x341792=[],_0x33c37e=_0x5f0d7b='',this;

},'disabled':function(){
return!_0x33c37e;

},'lock':function(){
return _0x389601=_0x341792=[],_0x5f0d7b||_0x3fb95a||(_0x33c37e=_0x5f0d7b=''),this;

},'locked':function(){
return!!_0x389601;

},'fireWith':function(_0x587038,_0x1d9de5){
return _0x389601||(_0x1d9de5=_0x1d9de5||[],_0x1d9de5=[_0x587038,_0x1d9de5['slice']?_0x1d9de5['slice']():_0x1d9de5],_0x341792['push'](_0x1d9de5),_0x3fb95a||_0x487687()),this;

},'fire':function(){
return _0x4ed78d['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x29de59;

}
};
return _0x4ed78d;

};
_0x37f24d['extend']({
'Deferred':function(_0x16efa8){
var _0x3373d9=[['notify','progress',_0x37f24d['Callbacks']('memory'),_0x37f24d['Callbacks']('memory'),0x2],['resolve','done',_0x37f24d['Callbacks']('once\x20memory'),_0x37f24d['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x37f24d['Callbacks']('once\x20memory'),_0x37f24d['Callbacks']('once\x20memory'),0x1,'rejected']],_0x4d86f2='pending',_0x27f53e={
'state':function(){
return _0x4d86f2;

},'always':function(){
return _0x200075['done'](arguments)['fail'](arguments),this;

},'catch':function(_0xd35589){
return _0x27f53e['then'](null,_0xd35589);

},'pipe':function(){
var _0x4c134b=arguments;
return _0x37f24d['Deferred'](function(_0x5bc2e4){
_0x37f24d['each'](_0x3373d9,function(_0x140b2b,_0x5f274f){
var _0x1c93c6=_0x37f24d['isFunction'](_0x4c134b[_0x5f274f[0x4]])&&_0x4c134b[_0x5f274f[0x4]];
_0x200075[_0x5f274f[0x1]](function(){
var _0x3bded8=_0x1c93c6&&_0x1c93c6['apply'](this,arguments);
_0x3bded8&&_0x37f24d['isFunction'](_0x3bded8['promise'])?_0x3bded8['promise']()['progress'](_0x5bc2e4['notify'])['done'](_0x5bc2e4['resolve'])['fail'](_0x5bc2e4['reject']):_0x5bc2e4[_0x5f274f[0x0]+'With'](this,_0x1c93c6?[_0x3bded8]:arguments);

});

});
_0x4c134b=null;

})['promise']();

},'then':function(_0x1f8972,_0x46f83a,_0x138b0c){
function _0x53f7ca(_0x4e35b8,_0x4ac35e,_0xdb6bd2,_0x2556cf){
return function(){
var _0x440b84=this,_0x2519d6=arguments,_0x11ddf9=function(){
var _0x33a424,_0x4a7842;
if(!(_0x4e35b8<_0x24b0d2)){
if(_0x33a424=_0xdb6bd2['apply'](_0x440b84,_0x2519d6),_0x33a424===_0x4ac35e['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x4a7842=_0x33a424&&('object'==typeof _0x33a424||'function'==typeof _0x33a424)&&_0x33a424['then'];
_0x37f24d['isFunction'](_0x4a7842)?_0x2556cf?_0x4a7842['call'](_0x33a424,_0x53f7ca(_0x24b0d2,_0x4ac35e,_0x57eb55,_0x2556cf),_0x53f7ca(_0x24b0d2,_0x4ac35e,_0x1884e1,_0x2556cf)):(_0x24b0d2++,_0x4a7842['call'](_0x33a424,_0x53f7ca(_0x24b0d2,_0x4ac35e,_0x57eb55,_0x2556cf),_0x53f7ca(_0x24b0d2,_0x4ac35e,_0x1884e1,_0x2556cf),_0x53f7ca(_0x24b0d2,_0x4ac35e,_0x57eb55,_0x4ac35e['notifyWith']))):(_0xdb6bd2!==_0x57eb55&&(_0x440b84=void 0x0,_0x2519d6=[_0x33a424]),(_0x2556cf||_0x4ac35e['resolveWith'])(_0x440b84,_0x2519d6));

}
},_0x1d8131=_0x2556cf?_0x11ddf9:function(){
try{
_0x11ddf9();

}catch(_0x426702){
_0x37f24d['Deferred']['exceptionHook']&&_0x37f24d['Deferred']['exceptionHook'](_0x426702,_0x1d8131['stackTrace']),_0x4e35b8+0x1>=_0x24b0d2&&(_0xdb6bd2!==_0x1884e1&&(_0x440b84=void 0x0,_0x2519d6=[_0x426702]),_0x4ac35e['rejectWith'](_0x440b84,_0x2519d6));

}
};
_0x4e35b8?_0x1d8131():(_0x37f24d['Deferred']['getStackHook']&&(_0x1d8131['stackTrace']=_0x37f24d['Deferred']['getStackHook']()),_0x85c222['setTimeout'](_0x1d8131));

};

}var _0x24b0d2=0x0;
return _0x37f24d['Deferred'](function(_0x495a87){
_0x3373d9[0x0][0x3]['add'](_0x53f7ca(0x0,_0x495a87,_0x37f24d['isFunction'](_0x138b0c)?_0x138b0c:_0x57eb55,_0x495a87['notifyWith']));
_0x3373d9[0x1][0x3]['add'](_0x53f7ca(0x0,_0x495a87,_0x37f24d['isFunction'](_0x1f8972)?_0x1f8972:_0x57eb55));
_0x3373d9[0x2][0x3]['add'](_0x53f7ca(0x0,_0x495a87,_0x37f24d['isFunction'](_0x46f83a)?_0x46f83a:_0x1884e1));

})['promise']();

},'promise':function(_0x57f754){
return null!=_0x57f754?_0x37f24d['extend'](_0x57f754,_0x27f53e):_0x27f53e;

}
},_0x200075={

};
return _0x37f24d['each'](_0x3373d9,function(_0x3b38dc,_0x564e65){
var _0x15b2a9=_0x564e65[0x2],_0x5374a0=_0x564e65[0x5];
_0x27f53e[_0x564e65[0x1]]=_0x15b2a9['add'];
_0x5374a0&&_0x15b2a9['add'](function(){
_0x4d86f2=_0x5374a0;

},_0x3373d9[0x3-_0x3b38dc][0x2]['disable'],_0x3373d9[0x0][0x2]['lock']);
_0x15b2a9['add'](_0x564e65[0x3]['fire']);
_0x200075[_0x564e65[0x0]]=function(){
return _0x200075[_0x564e65[0x0]+'With'](this===_0x200075?void 0x0:this,arguments),this;

};
_0x200075[_0x564e65[0x0]+'With']=_0x15b2a9['fireWith'];

}),_0x27f53e['promise'](_0x200075),_0x16efa8&&_0x16efa8['call'](_0x200075,_0x200075),_0x200075;

},'when':function(_0x331eef){
var _0x59f144=arguments['length'],_0x2b9a15=_0x59f144,_0x182397=Array(_0x2b9a15),_0x20d3a0=_0x55bbc4['call'](arguments),_0x9f7899=_0x37f24d['Deferred'](),_0x48fae9=function(_0x154e58){
return function(_0x8d1fd8){
_0x182397[_0x154e58]=this;
_0x20d3a0[_0x154e58]=0x1<arguments['length']?_0x55bbc4['call'](arguments):_0x8d1fd8;
--_0x59f144||_0x9f7899['resolveWith'](_0x182397,_0x20d3a0);

};

};
if(0x1>=_0x59f144&&(_0x47d44a(_0x331eef,_0x9f7899['done'](_0x48fae9(_0x2b9a15))['resolve'],_0x9f7899['reject'],!_0x59f144),'pending'===_0x9f7899['state']()||_0x37f24d['isFunction'](_0x20d3a0[_0x2b9a15]&&_0x20d3a0[_0x2b9a15]['then'])))return _0x9f7899['then']();
for(;
_0x2b9a15--;
)_0x47d44a(_0x20d3a0[_0x2b9a15],_0x48fae9(_0x2b9a15),_0x9f7899['reject']);
return _0x9f7899['promise']();

}
});
var _0x33c549=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x37f24d['Deferred']['exceptionHook']=function(_0x6bfad5,_0x28648a){
_0x85c222['console']&&_0x85c222['console']['warn']&&_0x6bfad5&&_0x33c549['test'](_0x6bfad5['name'])&&_0x85c222['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x6bfad5['message'],_0x6bfad5['stack'],_0x28648a);

};
_0x37f24d['readyException']=function(_0x1c2b24){
_0x85c222['setTimeout'](function(){
throw _0x1c2b24;

});

};
var _0x3e88a5=_0x37f24d['Deferred']();
_0x37f24d['fn']['ready']=function(_0x4e07a2){
return _0x3e88a5['then'](_0x4e07a2)['catch'](function(_0xdf40e1){
_0x37f24d['readyException'](_0xdf40e1);

}),this;

};
_0x37f24d['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x47f8c9){
(!0x0===_0x47f8c9?--_0x37f24d['readyWait']:_0x37f24d['isReady'])||(_0x37f24d['isReady']=!0x0,!0x0!==_0x47f8c9&&0x0<--_0x37f24d['readyWait']||_0x3e88a5['resolveWith'](_0x2ea86b,[_0x37f24d]));

}
});
_0x37f24d['ready']['then']=_0x3e88a5['then'];
'complete'===_0x2ea86b['readyState']||'loading'!==_0x2ea86b['readyState']&&!_0x2ea86b['documentElement']['doScroll']?_0x85c222['setTimeout'](_0x37f24d['ready']):(_0x2ea86b['addEventListener']('DOMContentLoaded',_0x103d2e),_0x85c222['addEventListener']('load',_0x103d2e));
var _0x3aa30e=function(_0x3ae73d,_0x141fdb,_0x5d3d71,_0x1e9a31,_0x1904a2,_0x3564ef,_0x5d53bd){
var _0x1338e8=0x0,_0x52d312=_0x3ae73d['length'],_0x5bb968=null==_0x5d3d71;
if('object'===_0x37f24d['type'](_0x5d3d71))for(_0x1338e8 in(_0x1904a2=!0x0,_0x5d3d71))_0x3aa30e(_0x3ae73d,_0x141fdb,_0x1338e8,_0x5d3d71[_0x1338e8],!0x0,_0x3564ef,_0x5d53bd);
else if(void 0x0!==_0x1e9a31&&(_0x1904a2=!0x0,_0x37f24d['isFunction'](_0x1e9a31)||(_0x5d53bd=!0x0),_0x5bb968&&(_0x5d53bd?(_0x141fdb['call'](_0x3ae73d,_0x1e9a31),_0x141fdb=null):(_0x5bb968=_0x141fdb,_0x141fdb=function(_0x44548e,_0xa380ef,_0x1eae5a){
return _0x5bb968['call'](_0x37f24d(_0x44548e),_0x1eae5a);

})),_0x141fdb))for(;
_0x1338e8<_0x52d312;
_0x1338e8++)_0x141fdb(_0x3ae73d[_0x1338e8],_0x5d3d71,_0x5d53bd?_0x1e9a31:_0x1e9a31['call'](_0x3ae73d[_0x1338e8],_0x1338e8,_0x141fdb(_0x3ae73d[_0x1338e8],_0x5d3d71)));
return _0x1904a2?_0x3ae73d:_0x5bb968?_0x141fdb['call'](_0x3ae73d):_0x52d312?_0x141fdb(_0x3ae73d[0x0],_0x5d3d71):_0x3564ef;

},_0x54fe35=function(_0x5daab7){
return 0x1===_0x5daab7['nodeType']||0x9===_0x5daab7['nodeType']||!+_0x5daab7['nodeType'];

};
_0x206ebe['uid']=0x1;
_0x206ebe['prototype']={
'cache':function(_0x35324a){
var _0x5969a1=_0x35324a[this['expando']];
return _0x5969a1||(_0x5969a1={

},_0x54fe35(_0x35324a)&&(_0x35324a['nodeType']?_0x35324a[this['expando']]=_0x5969a1:Object['defineProperty'](_0x35324a,this['expando'],{
'value':_0x5969a1,'configurable':!0x0
}))),_0x5969a1;

},'set':function(_0x499107,_0x443573,_0x1fec92){
var _0x6e4d73;
_0x499107=this['cache'](_0x499107);
if('string'==typeof _0x443573)_0x499107[_0x37f24d['camelCase'](_0x443573)]=_0x1fec92;
else for(_0x6e4d73 in _0x443573)_0x499107[_0x37f24d['camelCase'](_0x6e4d73)]=_0x443573[_0x6e4d73];
return _0x499107;

},'get':function(_0x44b3e0,_0x94b69b){
return void 0x0===_0x94b69b?this['cache'](_0x44b3e0):_0x44b3e0[this['expando']]&&_0x44b3e0[this['expando']][_0x37f24d['camelCase'](_0x94b69b)];

},'access':function(_0x321d0a,_0x196e4f,_0x5cfd13){
return void 0x0===_0x196e4f||_0x196e4f&&'string'==typeof _0x196e4f&&void 0x0===_0x5cfd13?this['get'](_0x321d0a,_0x196e4f):(this['set'](_0x321d0a,_0x196e4f,_0x5cfd13),void 0x0!==_0x5cfd13?_0x5cfd13:_0x196e4f);

},'remove':function(_0x1683f1,_0x3c1758){
var _0x44cfca,_0x2e8fdf=_0x1683f1[this['expando']];
if(void 0x0!==_0x2e8fdf){
if(void 0x0!==_0x3c1758){
Array['isArray'](_0x3c1758)?_0x3c1758=_0x3c1758['map'](_0x37f24d['camelCase']):(_0x3c1758=_0x37f24d['camelCase'](_0x3c1758),_0x3c1758=_0x3c1758 in _0x2e8fdf?[_0x3c1758]:_0x3c1758['match'](_0x2b9911)||[]);
for(_0x44cfca=_0x3c1758['length'];
_0x44cfca--;
)delete _0x2e8fdf[_0x3c1758[_0x44cfca]];

}(void 0x0===_0x3c1758||_0x37f24d['isEmptyObject'](_0x2e8fdf))&&(_0x1683f1['nodeType']?_0x1683f1[this['expando']]=void 0x0:delete _0x1683f1[this['expando']]);

}
},'hasData':function(_0x30dd0e){
_0x30dd0e=_0x30dd0e[this['expando']];
return void 0x0!==_0x30dd0e&&!_0x37f24d['isEmptyObject'](_0x30dd0e);

}
};
var _0x101ca8=new _0x206ebe(),_0x2b12ac=new _0x206ebe(),_0x42a273=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x2c48ef=/[A-Z]/g;
_0x37f24d['extend']({
'hasData':function(_0x3d51c2){
return _0x2b12ac['hasData'](_0x3d51c2)||_0x101ca8['hasData'](_0x3d51c2);

},'data':function(_0x3b6266,_0x2cdfd6,_0x2a3331){
return _0x2b12ac['access'](_0x3b6266,_0x2cdfd6,_0x2a3331);

},'removeData':function(_0x2ecba0,_0x1fbf4f){
_0x2b12ac['remove'](_0x2ecba0,_0x1fbf4f);

},'_data':function(_0x594e4a,_0x581f06,_0x3f932b){
return _0x101ca8['access'](_0x594e4a,_0x581f06,_0x3f932b);

},'_removeData':function(_0x562e72,_0x513c9b){
_0x101ca8['remove'](_0x562e72,_0x513c9b);

}
});
_0x37f24d['fn']['extend']({
'data':function(_0x3b869e,_0x30b6aa){
var _0x26d2e5,_0x32527b,_0x27f7e7,_0x1e732d=this[0x0],_0x194903=_0x1e732d&&_0x1e732d['attributes'];
if(void 0x0===_0x3b869e){
if(this['length']&&(_0x27f7e7=_0x2b12ac['get'](_0x1e732d),0x1===_0x1e732d['nodeType']&&!_0x101ca8['get'](_0x1e732d,'hasDataAttrs'))){
for(_0x26d2e5=_0x194903['length'];
_0x26d2e5--;
)_0x194903[_0x26d2e5]&&(_0x32527b=_0x194903[_0x26d2e5]['name'],0x0===_0x32527b['indexOf']('data-')&&(_0x32527b=_0x37f24d['camelCase'](_0x32527b['slice'](0x5)),_0x3690e6(_0x1e732d,_0x32527b,_0x27f7e7[_0x32527b])));
_0x101ca8['set'](_0x1e732d,'hasDataAttrs',!0x0);

}return _0x27f7e7;

}return'object'==typeof _0x3b869e?this['each'](function(){
_0x2b12ac['set'](this,_0x3b869e);

}):_0x3aa30e(this,function(_0x205176){
var _0x3e1076;
if(_0x1e732d&&void 0x0===_0x205176){
if((_0x3e1076=_0x2b12ac['get'](_0x1e732d,_0x3b869e),void 0x0!==_0x3e1076)||(_0x3e1076=_0x3690e6(_0x1e732d,_0x3b869e),void 0x0!==_0x3e1076))return _0x3e1076;

}else this['each'](function(){
_0x2b12ac['set'](this,_0x3b869e,_0x205176);

});

},null,_0x30b6aa,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x37dbef){
return this['each'](function(){
_0x2b12ac['remove'](this,_0x37dbef);

});

}
});
_0x37f24d['extend']({
'queue':function(_0x1e2091,_0x290275,_0x4c79ab){
var _0x17cc4f;
if(_0x1e2091)return _0x290275=(_0x290275||'fx')+'queue',_0x17cc4f=_0x101ca8['get'](_0x1e2091,_0x290275),_0x4c79ab&&(!_0x17cc4f||Array['isArray'](_0x4c79ab)?_0x17cc4f=_0x101ca8['access'](_0x1e2091,_0x290275,_0x37f24d['makeArray'](_0x4c79ab)):_0x17cc4f['push'](_0x4c79ab)),_0x17cc4f||[];

},'dequeue':function(_0x22041f,_0x4260ac){
_0x4260ac=_0x4260ac||'fx';
var _0xd84ec=_0x37f24d['queue'](_0x22041f,_0x4260ac),_0x4b8f65=_0xd84ec['length'],_0xb34f5d=_0xd84ec['shift'](),_0x40b32a=_0x37f24d['_queueHooks'](_0x22041f,_0x4260ac),_0x168725=function(){
_0x37f24d['dequeue'](_0x22041f,_0x4260ac);

};
'inprogress'===_0xb34f5d&&(_0xb34f5d=_0xd84ec['shift'](),_0x4b8f65--);
_0xb34f5d&&('fx'===_0x4260ac&&_0xd84ec['unshift']('inprogress'),delete _0x40b32a['stop'],_0xb34f5d['call'](_0x22041f,_0x168725,_0x40b32a));
!_0x4b8f65&&_0x40b32a&&_0x40b32a['empty']['fire']();

},'_queueHooks':function(_0x509ed9,_0x418d53){
var _0x1423b7=_0x418d53+'queueHooks';
return _0x101ca8['get'](_0x509ed9,_0x1423b7)||_0x101ca8['access'](_0x509ed9,_0x1423b7,{
'empty':_0x37f24d['Callbacks']('once\x20memory')['add'](function(){
_0x101ca8['remove'](_0x509ed9,[_0x418d53+'queue',_0x1423b7]);

})
});

}
});
_0x37f24d['fn']['extend']({
'queue':function(_0x462684,_0x52fca0){
var _0x30483a=0x2;
return'string'!=typeof _0x462684&&(_0x52fca0=_0x462684,_0x462684='fx',_0x30483a--),arguments['length']<_0x30483a?_0x37f24d['queue'](this[0x0],_0x462684):void 0x0===_0x52fca0?this:this['each'](function(){
var _0x5df46c=_0x37f24d['queue'](this,_0x462684,_0x52fca0);
_0x37f24d['_queueHooks'](this,_0x462684);
'fx'===_0x462684&&'inprogress'!==_0x5df46c[0x0]&&_0x37f24d['dequeue'](this,_0x462684);

});

},'dequeue':function(_0x462cfb){
return this['each'](function(){
_0x37f24d['dequeue'](this,_0x462cfb);

});

},'clearQueue':function(_0x5cb947){
return this['queue'](_0x5cb947||'fx',[]);

},'promise':function(_0x52de66,_0xbcf212){
var _0x21383e,_0x234d95=0x1,_0x151d22=_0x37f24d['Deferred'](),_0x575338=this,_0x59e35a=this['length'],_0x441bb4=function(){
--_0x234d95||_0x151d22['resolveWith'](_0x575338,[_0x575338]);

};
'string'!=typeof _0x52de66&&(_0xbcf212=_0x52de66,_0x52de66=void 0x0);
for(_0x52de66=_0x52de66||'fx';
_0x59e35a--;
)(_0x21383e=_0x101ca8['get'](_0x575338[_0x59e35a],_0x52de66+'queueHooks'))&&_0x21383e['empty']&&(_0x234d95++,_0x21383e['empty']['add'](_0x441bb4));
return _0x441bb4(),_0x151d22['promise'](_0xbcf212);

}
});
var _0x19f309=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x2d9a2d=RegExp('^(?:([+-])=|)('+_0x19f309+')([a-z%]*)$','i'),_0x45df2b=['Top','Right','Bottom','Left'],_0x7ada2c=function(_0x4b3e5a,_0x338aa2){
return _0x4b3e5a=_0x338aa2||_0x4b3e5a,'none'===_0x4b3e5a['style']['display']||''===_0x4b3e5a['style']['display']&&_0x37f24d['contains'](_0x4b3e5a['ownerDocument'],_0x4b3e5a)&&'none'===_0x37f24d['css'](_0x4b3e5a,'display');

},_0x577fef=function(_0x3e3605,_0x5b024a,_0x1eaf13,_0x5aa7a7){
var _0x36309d,_0x318ccb={

};
for(_0x36309d in _0x5b024a)_0x318ccb[_0x36309d]=_0x3e3605['style'][_0x36309d],_0x3e3605['style'][_0x36309d]=_0x5b024a[_0x36309d];
_0x1eaf13=_0x1eaf13['apply'](_0x3e3605,_0x5aa7a7||[]);
for(_0x36309d in _0x5b024a)_0x3e3605['style'][_0x36309d]=_0x318ccb[_0x36309d];
return _0x1eaf13;

},_0x3229bf={

};
_0x37f24d['fn']['extend']({
'show':function(){
return _0x1d6470(this,!0x0);

},'hide':function(){
return _0x1d6470(this);

},'toggle':function(_0x49c557){
return'boolean'==typeof _0x49c557?_0x49c557?this['show']():this['hide']():this['each'](function(){
_0x7ada2c(this)?_0x37f24d(this)['show']():_0x37f24d(this)['hide']();

});

}
});
var _0x208778=/^(?:checkbox|radio)$/i,_0x55bb29=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x2c588b=/^$|\/(?:java|ecma)script/i,_0x52cc73={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x52cc73['optgroup']=_0x52cc73['option'];
_0x52cc73['tbody']=_0x52cc73['tfoot']=_0x52cc73['colgroup']=_0x52cc73['caption']=_0x52cc73['thead'];
_0x52cc73['th']=_0x52cc73['td'];
var _0x1fee37=/<|&#?\w+;
/,_0x3ebdf3=_0x2ea86b['createDocumentFragment']()['appendChild'](_0x2ea86b['createElement']('div')),_0x5b2d89=_0x2ea86b['createElement']('input');
_0x5b2d89['setAttribute']('type','radio');
_0x5b2d89['setAttribute']('checked','checked');
_0x5b2d89['setAttribute']('name','t');
_0x3ebdf3['appendChild'](_0x5b2d89);
_0x4a2742['checkClone']=_0x3ebdf3['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x3ebdf3['innerHTML']='<textarea>x</textarea>';
_0x4a2742['noCloneChecked']=!!_0x3ebdf3['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x52abea=_0x2ea86b['documentElement'],_0x293a07=/^key/,_0x89f584=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x4d5e50=/^([^.]*)(?:\.(.+)|)/;
_0x37f24d['event']={
'global':{

},'add':function(_0xaba59a,_0x1ae3ef,_0x24212b,_0x549c1e,_0x408fed){
var _0x2a07fe,_0x359bcb,_0x3d0d9d,_0x30e598,_0x2102e7,_0x1bb725,_0xc2679d,_0x33bec1,_0x2a9076,_0x43df10;
if(_0x2102e7=_0x101ca8['get'](_0xaba59a)){
_0x24212b['handler']&&(_0x2a07fe=_0x24212b,_0x24212b=_0x2a07fe['handler'],_0x408fed=_0x2a07fe['selector']);
_0x408fed&&_0x37f24d['find']['matchesSelector'](_0x52abea,_0x408fed);
_0x24212b['guid']||(_0x24212b['guid']=_0x37f24d['guid']++);
(_0x30e598=_0x2102e7['events'])||(_0x30e598=_0x2102e7['events']={

});
(_0x359bcb=_0x2102e7['handle'])||(_0x359bcb=_0x2102e7['handle']=function(_0x5c6280){
return'undefined'!=typeof _0x37f24d&&_0x37f24d['event']['triggered']!==_0x5c6280['type']?_0x37f24d['event']['dispatch']['apply'](_0xaba59a,arguments):void 0x0;

});
_0x1ae3ef=(_0x1ae3ef||'')['match'](_0x2b9911)||[''];
for(_0x2102e7=_0x1ae3ef['length'];
_0x2102e7--;
)_0x3d0d9d=_0x4d5e50['exec'](_0x1ae3ef[_0x2102e7])||[],_0x2a9076=_0x43df10=_0x3d0d9d[0x1],_0x3d0d9d=(_0x3d0d9d[0x2]||'')['split']('.')['sort'](),_0x2a9076&&(_0xc2679d=_0x37f24d['event']['special'][_0x2a9076]||{

},_0x2a9076=(_0x408fed?_0xc2679d['delegateType']:_0xc2679d['bindType'])||_0x2a9076,_0xc2679d=_0x37f24d['event']['special'][_0x2a9076]||{

},_0x1bb725=_0x37f24d['extend']({
'type':_0x2a9076,'origType':_0x43df10,'data':_0x549c1e,'handler':_0x24212b,'guid':_0x24212b['guid'],'selector':_0x408fed,'needsContext':_0x408fed&&_0x37f24d['expr']['match']['needsContext']['test'](_0x408fed),'namespace':_0x3d0d9d['join']('.')
},_0x2a07fe),(_0x33bec1=_0x30e598[_0x2a9076])||(_0x33bec1=_0x30e598[_0x2a9076]=[],_0x33bec1['delegateCount']=0x0,_0xc2679d['setup']&&!0x1!==_0xc2679d['setup']['call'](_0xaba59a,_0x549c1e,_0x3d0d9d,_0x359bcb)||_0xaba59a['addEventListener']&&_0xaba59a['addEventListener'](_0x2a9076,_0x359bcb)),_0xc2679d['add']&&(_0xc2679d['add']['call'](_0xaba59a,_0x1bb725),_0x1bb725['handler']['guid']||(_0x1bb725['handler']['guid']=_0x24212b['guid'])),_0x408fed?_0x33bec1['splice'](_0x33bec1['delegateCount']++,0x0,_0x1bb725):_0x33bec1['push'](_0x1bb725),_0x37f24d['event']['global'][_0x2a9076]=!0x0);

}
},'remove':function(_0x2e3c21,_0x5052d7,_0x4ccded,_0x1641fa,_0x594191){
var _0x3b364c,_0x420f48,_0x22a91a,_0x489942,_0x506f17,_0x1098bc,_0x5be5a0,_0x5db39d,_0x2d9e56,_0x526a36,_0x5c588a,_0x425096=_0x101ca8['hasData'](_0x2e3c21)&&_0x101ca8['get'](_0x2e3c21);
if(_0x425096&&(_0x489942=_0x425096['events'])){
_0x5052d7=(_0x5052d7||'')['match'](_0x2b9911)||[''];
for(_0x506f17=_0x5052d7['length'];
_0x506f17--;
)if(_0x22a91a=_0x4d5e50['exec'](_0x5052d7[_0x506f17])||[],_0x2d9e56=_0x5c588a=_0x22a91a[0x1],_0x526a36=(_0x22a91a[0x2]||'')['split']('.')['sort'](),_0x2d9e56){
_0x5be5a0=_0x37f24d['event']['special'][_0x2d9e56]||{

};
_0x2d9e56=(_0x1641fa?_0x5be5a0['delegateType']:_0x5be5a0['bindType'])||_0x2d9e56;
_0x5db39d=_0x489942[_0x2d9e56]||[];
_0x22a91a=_0x22a91a[0x2]&&RegExp('(^|\x5c.)'+_0x526a36['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x420f48=_0x3b364c=_0x5db39d['length'];
_0x3b364c--;
)_0x1098bc=_0x5db39d[_0x3b364c],!_0x594191&&_0x5c588a!==_0x1098bc['origType']||_0x4ccded&&_0x4ccded['guid']!==_0x1098bc['guid']||_0x22a91a&&!_0x22a91a['test'](_0x1098bc['namespace'])||_0x1641fa&&_0x1641fa!==_0x1098bc['selector']&&('**'!==_0x1641fa||!_0x1098bc['selector'])||(_0x5db39d['splice'](_0x3b364c,0x1),_0x1098bc['selector']&&_0x5db39d['delegateCount']--,_0x5be5a0['remove']&&_0x5be5a0['remove']['call'](_0x2e3c21,_0x1098bc));
_0x420f48&&!_0x5db39d['length']&&(_0x5be5a0['teardown']&&!0x1!==_0x5be5a0['teardown']['call'](_0x2e3c21,_0x526a36,_0x425096['handle'])||_0x37f24d['removeEvent'](_0x2e3c21,_0x2d9e56,_0x425096['handle']),delete _0x489942[_0x2d9e56]);

}else for(_0x2d9e56 in _0x489942)_0x37f24d['event']['remove'](_0x2e3c21,_0x2d9e56+_0x5052d7[_0x506f17],_0x4ccded,_0x1641fa,!0x0);
_0x37f24d['isEmptyObject'](_0x489942)&&_0x101ca8['remove'](_0x2e3c21,'handle\x20events');

}
},'dispatch':function(_0x15efae){
var _0x5b5f28=_0x37f24d['event']['fix'](_0x15efae),_0x454e2f,_0x3e59ea,_0x50aa78,_0x4123a1,_0x5652c2,_0x1ad051,_0xaf168b=Array(arguments['length']);
_0x3e59ea=(_0x101ca8['get'](this,'events')||{

})[_0x5b5f28['type']]||[];
var _0x3c4740=_0x37f24d['event']['special'][_0x5b5f28['type']]||{

};
_0xaf168b[0x0]=_0x5b5f28;
for(_0x454e2f=0x1;
_0x454e2f<arguments['length'];
_0x454e2f++)_0xaf168b[_0x454e2f]=arguments[_0x454e2f];
if(_0x5b5f28['delegateTarget']=this,!_0x3c4740['preDispatch']||!0x1!==_0x3c4740['preDispatch']['call'](this,_0x5b5f28)){
_0x1ad051=_0x37f24d['event']['handlers']['call'](this,_0x5b5f28,_0x3e59ea);
for(_0x454e2f=0x0;
(_0x4123a1=_0x1ad051[_0x454e2f++])&&!_0x5b5f28['isPropagationStopped']();
){
_0x5b5f28['currentTarget']=_0x4123a1['elem'];
for(_0x3e59ea=0x0;
(_0x5652c2=_0x4123a1['handlers'][_0x3e59ea++])&&!_0x5b5f28['isImmediatePropagationStopped']();
)_0x5b5f28['rnamespace']&&!_0x5b5f28['rnamespace']['test'](_0x5652c2['namespace'])||(_0x5b5f28['handleObj']=_0x5652c2,_0x5b5f28['data']=_0x5652c2['data'],_0x50aa78=((_0x37f24d['event']['special'][_0x5652c2['origType']]||{

})['handle']||_0x5652c2['handler'])['apply'](_0x4123a1['elem'],_0xaf168b),void 0x0!==_0x50aa78&&!0x1===(_0x5b5f28['result']=_0x50aa78)&&(_0x5b5f28['preventDefault'](),_0x5b5f28['stopPropagation']()));

}return _0x3c4740['postDispatch']&&_0x3c4740['postDispatch']['call'](this,_0x5b5f28),_0x5b5f28['result'];

}
},'handlers':function(_0x32c78d,_0x3d4aa7){
var _0x1f3af6,_0x3aa95b,_0x22167d,_0x421b46,_0x4aed44,_0x4d409c=[],_0x24f4ed=_0x3d4aa7['delegateCount'],_0x2c110b=_0x32c78d['target'];
if(_0x24f4ed&&_0x2c110b['nodeType']&&!('click'===_0x32c78d['type']&&0x1<=_0x32c78d['button']))for(;
_0x2c110b!==this;
_0x2c110b=_0x2c110b['parentNode']||this)if(0x1===_0x2c110b['nodeType']&&('click'!==_0x32c78d['type']||!0x0!==_0x2c110b['disabled'])){
_0x421b46=[];
_0x4aed44={

};
for(_0x1f3af6=0x0;
_0x1f3af6<_0x24f4ed;
_0x1f3af6++)_0x3aa95b=_0x3d4aa7[_0x1f3af6],_0x22167d=_0x3aa95b['selector']+'\x20',void 0x0===_0x4aed44[_0x22167d]&&(_0x4aed44[_0x22167d]=_0x3aa95b['needsContext']?-0x1<_0x37f24d(_0x22167d,this)['index'](_0x2c110b):_0x37f24d['find'](_0x22167d,this,null,[_0x2c110b])['length']),_0x4aed44[_0x22167d]&&_0x421b46['push'](_0x3aa95b);
_0x421b46['length']&&_0x4d409c['push']({
'elem':_0x2c110b,'handlers':_0x421b46
});

}return _0x2c110b=this,_0x24f4ed<_0x3d4aa7['length']&&_0x4d409c['push']({
'elem':_0x2c110b,'handlers':_0x3d4aa7['slice'](_0x24f4ed)
}),_0x4d409c;

},'addProp':function(_0x55ddc1,_0xbbe30e){
Object['defineProperty'](_0x37f24d['Event']['prototype'],_0x55ddc1,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x37f24d['isFunction'](_0xbbe30e)?function(){
if(this['originalEvent'])return _0xbbe30e(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x55ddc1];

},'set':function(_0x138aa6){
Object['defineProperty'](this,_0x55ddc1,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x138aa6
});

}
});

},'fix':function(_0x18877f){
return _0x18877f[_0x37f24d['expando']]?_0x18877f:new _0x37f24d['Event'](_0x18877f);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x19af44()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x19af44()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0xf16414(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x5c8b8e){
return _0xf16414(_0x5c8b8e['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x3d6c2c){
void 0x0!==_0x3d6c2c['result']&&_0x3d6c2c['originalEvent']&&(_0x3d6c2c['originalEvent']['returnValue']=_0x3d6c2c['result']);

}
}
}
};
_0x37f24d['removeEvent']=function(_0x29e77c,_0x3ed51f,_0x69b499){
_0x29e77c['removeEventListener']&&_0x29e77c['removeEventListener'](_0x3ed51f,_0x69b499);

};
_0x37f24d['Event']=function(_0x4ded80,_0x49ba1e){
return this instanceof _0x37f24d['Event']?(_0x4ded80&&_0x4ded80['type']?(this['originalEvent']=_0x4ded80,this['type']=_0x4ded80['type'],this['isDefaultPrevented']=_0x4ded80['defaultPrevented']||void 0x0===_0x4ded80['defaultPrevented']&&!0x1===_0x4ded80['returnValue']?_0x1b390e:_0x2421d7,this['target']=_0x4ded80['target']&&0x3===_0x4ded80['target']['nodeType']?_0x4ded80['target']['parentNode']:_0x4ded80['target'],this['currentTarget']=_0x4ded80['currentTarget'],this['relatedTarget']=_0x4ded80['relatedTarget']):this['type']=_0x4ded80,_0x49ba1e&&_0x37f24d['extend'](this,_0x49ba1e),this['timeStamp']=_0x4ded80&&_0x4ded80['timeStamp']||_0x37f24d['now'](),void(this[_0x37f24d['expando']]=!0x0)):new _0x37f24d['Event'](_0x4ded80,_0x49ba1e);

};
_0x37f24d['Event']['prototype']={
'constructor':_0x37f24d['Event'],'isDefaultPrevented':_0x2421d7,'isPropagationStopped':_0x2421d7,'isImmediatePropagationStopped':_0x2421d7,'isSimulated':!0x1,'preventDefault':function(){
var _0x47cbdb=this['originalEvent'];
this['isDefaultPrevented']=_0x1b390e;
_0x47cbdb&&!this['isSimulated']&&_0x47cbdb['preventDefault']();

},'stopPropagation':function(){
var _0x31a342=this['originalEvent'];
this['isPropagationStopped']=_0x1b390e;
_0x31a342&&!this['isSimulated']&&_0x31a342['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x3dbf87=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x1b390e;
_0x3dbf87&&!this['isSimulated']&&_0x3dbf87['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x37f24d['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0xb6d065){
var _0x3cf530=_0xb6d065['button'];
return null==_0xb6d065['which']&&_0x293a07['test'](_0xb6d065['type'])?null!=_0xb6d065['charCode']?_0xb6d065['charCode']:_0xb6d065['keyCode']:!_0xb6d065['which']&&void 0x0!==_0x3cf530&&_0x89f584['test'](_0xb6d065['type'])?0x1&_0x3cf530?0x1:0x2&_0x3cf530?0x3:0x4&_0x3cf530?0x2:0x0:_0xb6d065['which'];

}
},_0x37f24d['event']['addProp']);
_0x37f24d['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x2339f4,_0x4bfe85){
_0x37f24d['event']['special'][_0x2339f4]={
'delegateType':_0x4bfe85,'bindType':_0x4bfe85,'handle':function(_0x2fb1ba){
var _0xe61643,_0x1e5cae=_0x2fb1ba['relatedTarget'],_0x5a20e4=_0x2fb1ba['handleObj'];
return _0x1e5cae&&(_0x1e5cae===this||_0x37f24d['contains'](this,_0x1e5cae))||(_0x2fb1ba['type']=_0x5a20e4['origType'],_0xe61643=_0x5a20e4['handler']['apply'](this,arguments),_0x2fb1ba['type']=_0x4bfe85),_0xe61643;

}
};

});
_0x37f24d['fn']['extend']({
'on':function(_0x2d864d,_0x3ab5da,_0x1a8ebb,_0x37c3ad){
return _0x26c5ad(this,_0x2d864d,_0x3ab5da,_0x1a8ebb,_0x37c3ad);

},'one':function(_0x1b6f54,_0x29e504,_0x2bf057,_0xacda4a){
return _0x26c5ad(this,_0x1b6f54,_0x29e504,_0x2bf057,_0xacda4a,0x1);

},'off':function(_0x42a1b4,_0x39ab20,_0xe8cb83){
var _0x11fb73,_0x2ac5f0;
if(_0x42a1b4&&_0x42a1b4['preventDefault']&&_0x42a1b4['handleObj'])return _0x11fb73=_0x42a1b4['handleObj'],_0x37f24d(_0x42a1b4['delegateTarget'])['off'](_0x11fb73['namespace']?_0x11fb73['origType']+'.'+_0x11fb73['namespace']:_0x11fb73['origType'],_0x11fb73['selector'],_0x11fb73['handler']),this;
if('object'==typeof _0x42a1b4){
for(_0x2ac5f0 in _0x42a1b4)this['off'](_0x2ac5f0,_0x39ab20,_0x42a1b4[_0x2ac5f0]);
return this;

}return!0x1!==_0x39ab20&&'function'!=typeof _0x39ab20||(_0xe8cb83=_0x39ab20,_0x39ab20=void 0x0),!0x1===_0xe8cb83&&(_0xe8cb83=_0x2421d7),this['each'](function(){
_0x37f24d['event']['remove'](this,_0x42a1b4,_0xe8cb83,_0x39ab20);

});

}
});
var _0xcbb6bb=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x20327a=/<script|<style|<link/i,_0x6912b2=/checked\s*(?:[^=]|=\s*.checked.)/i,_0xd6bad=/^true\/(.*)/,_0x699d5d=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x37f24d['extend']({
'htmlPrefilter':function(_0x39d8c3){
return _0x39d8c3['replace'](_0xcbb6bb,'<$1></$2>');

},'clone':function(_0x2dc4db,_0x4b2abc,_0x471e54){
var _0x51b88a,_0xe8ca5e,_0x2a02fd,_0x233119,_0x23bd5d=_0x2dc4db['cloneNode'](!0x0),_0x430f45=_0x37f24d['contains'](_0x2dc4db['ownerDocument'],_0x2dc4db);
if(!_0x4a2742['noCloneChecked']&&!(0x1!==_0x2dc4db['nodeType']&&0xb!==_0x2dc4db['nodeType']||_0x37f24d['isXMLDoc'](_0x2dc4db))){
_0x233119=_0x2c15d1(_0x23bd5d);
_0x2a02fd=_0x2c15d1(_0x2dc4db);
_0x51b88a=0x0;
for(_0xe8ca5e=_0x2a02fd['length'];
_0x51b88a<_0xe8ca5e;
_0x51b88a++){
var _0x4dc18a=_0x2a02fd[_0x51b88a],_0x1b34ae=_0x233119[_0x51b88a],_0x5c361d=_0x1b34ae['nodeName']['toLowerCase']();
'input'===_0x5c361d&&_0x208778['test'](_0x4dc18a['type'])?_0x1b34ae['checked']=_0x4dc18a['checked']:'input'!==_0x5c361d&&'textarea'!==_0x5c361d||(_0x1b34ae['defaultValue']=_0x4dc18a['defaultValue']);

}
}if(_0x4b2abc)if(_0x471e54){
_0x2a02fd=_0x2a02fd||_0x2c15d1(_0x2dc4db);
_0x233119=_0x233119||_0x2c15d1(_0x23bd5d);
_0x51b88a=0x0;
for(_0xe8ca5e=_0x2a02fd['length'];
_0x51b88a<_0xe8ca5e;
_0x51b88a++)_0x4998a5(_0x2a02fd[_0x51b88a],_0x233119[_0x51b88a]);

}else _0x4998a5(_0x2dc4db,_0x23bd5d);
return _0x233119=_0x2c15d1(_0x23bd5d,'script'),0x0<_0x233119['length']&&_0x59bf28(_0x233119,!_0x430f45&&_0x2c15d1(_0x2dc4db,'script')),_0x23bd5d;

},'cleanData':function(_0x3132bb){
for(var _0x2a10a0,_0x41f919,_0x5c8e98,_0x48e14a=_0x37f24d['event']['special'],_0x2a3bb5=0x0;
void 0x0!==(_0x41f919=_0x3132bb[_0x2a3bb5]);
_0x2a3bb5++)if(_0x54fe35(_0x41f919)){
if(_0x2a10a0=_0x41f919[_0x101ca8['expando']]){
if(_0x2a10a0['events'])for(_0x5c8e98 in _0x2a10a0['events'])_0x48e14a[_0x5c8e98]?_0x37f24d['event']['remove'](_0x41f919,_0x5c8e98):_0x37f24d['removeEvent'](_0x41f919,_0x5c8e98,_0x2a10a0['handle']);
_0x41f919[_0x101ca8['expando']]=void 0x0;

}_0x41f919[_0x2b12ac['expando']]&&(_0x41f919[_0x2b12ac['expando']]=void 0x0);

}
}
});
_0x37f24d['fn']['extend']({
'detach':function(_0x4ff81f){
return _0x4e1dc0(this,_0x4ff81f,!0x0);

},'remove':function(_0x4ca929){
return _0x4e1dc0(this,_0x4ca929);

},'text':function(_0x442d7a){
return _0x3aa30e(this,function(_0x50d2eb){
return void 0x0===_0x50d2eb?_0x37f24d['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x50d2eb);

});

},null,_0x442d7a,arguments['length']);

},'append':function(){
return _0x2ac26e(this,arguments,function(_0x4ed6c2){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x54199f(this,_0x4ed6c2)['appendChild'](_0x4ed6c2);

});

},'prepend':function(){
return _0x2ac26e(this,arguments,function(_0x1cc18d){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x4884a4=_0x54199f(this,_0x1cc18d);
_0x4884a4['insertBefore'](_0x1cc18d,_0x4884a4['firstChild']);

}
});

},'before':function(){
return _0x2ac26e(this,arguments,function(_0x57b308){
this['parentNode']&&this['parentNode']['insertBefore'](_0x57b308,this);

});

},'after':function(){
return _0x2ac26e(this,arguments,function(_0x2306ce){
this['parentNode']&&this['parentNode']['insertBefore'](_0x2306ce,this['nextSibling']);

});

},'empty':function(){
for(var _0x2d9ec5,_0x47cff0=0x0;
null!=(_0x2d9ec5=this[_0x47cff0]);
_0x47cff0++)0x1===_0x2d9ec5['nodeType']&&(_0x37f24d['cleanData'](_0x2c15d1(_0x2d9ec5,!0x1)),_0x2d9ec5['textContent']='');
return this;

},'clone':function(_0x2c8408,_0x4833bf){
return _0x2c8408=null!=_0x2c8408&&_0x2c8408,_0x4833bf=null==_0x4833bf?_0x2c8408:_0x4833bf,this['map'](function(){
return _0x37f24d['clone'](this,_0x2c8408,_0x4833bf);

});

},'html':function(_0x17867a){
return _0x3aa30e(this,function(_0x11f79c){
var _0x33875c=this[0x0]||{

},_0x199799=0x0,_0x327712=this['length'];
if(void 0x0===_0x11f79c&&0x1===_0x33875c['nodeType'])return _0x33875c['innerHTML'];
if('string'==typeof _0x11f79c&&!_0x20327a['test'](_0x11f79c)&&!_0x52cc73[(_0x55bb29['exec'](_0x11f79c)||['',''])[0x1]['toLowerCase']()]){
_0x11f79c=_0x37f24d['htmlPrefilter'](_0x11f79c);
try{
for(;
_0x199799<_0x327712;
_0x199799++)_0x33875c=this[_0x199799]||{

},0x1===_0x33875c['nodeType']&&(_0x37f24d['cleanData'](_0x2c15d1(_0x33875c,!0x1)),_0x33875c['innerHTML']=_0x11f79c);
_0x33875c=0x0;

}catch(_0x5683b1){

}
}_0x33875c&&this['empty']()['append'](_0x11f79c);

},null,_0x17867a,arguments['length']);

},'replaceWith':function(){
var _0x3e3f21=[];
return _0x2ac26e(this,arguments,function(_0x51cf7f){
var _0x56698a=this['parentNode'];
0x0>_0x37f24d['inArray'](this,_0x3e3f21)&&(_0x37f24d['cleanData'](_0x2c15d1(this)),_0x56698a&&_0x56698a['replaceChild'](_0x51cf7f,this));

},_0x3e3f21);

}
});
_0x37f24d['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x13ea77,_0x23df39){
_0x37f24d['fn'][_0x13ea77]=function(_0x5596b5){
for(var _0xa317d6=[],_0x46f02e=_0x37f24d(_0x5596b5),_0x2f8abb=_0x46f02e['length']-0x1,_0x8ea79c=0x0;
_0x8ea79c<=_0x2f8abb;
_0x8ea79c++)_0x5596b5=_0x8ea79c===_0x2f8abb?this:this['clone'](!0x0),_0x37f24d(_0x46f02e[_0x8ea79c])[_0x23df39](_0x5596b5),_0x43f4c7['apply'](_0xa317d6,_0x5596b5['get']());
return this['pushStack'](_0xa317d6);

};

});
var _0x17d659=/^margin/,_0x4a841e=RegExp('^('+_0x19f309+')(?!px)[a-z%]+$','i'),_0x498999=function(_0x286506){
var _0x2bc38c=_0x286506['ownerDocument']['defaultView'];
return _0x2bc38c&&_0x2bc38c['opener']||(_0x2bc38c=_0x85c222),_0x2bc38c['getComputedStyle'](_0x286506);

},_0x39acab=function(){
if(_0x35ff44){
_0x35ff44['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x35ff44['innerHTML']='';
_0x52abea['appendChild'](_0x59408a);
var _0x1c9306=_0x85c222['getComputedStyle'](_0x35ff44);
_0x3ee51b='1%'!==_0x1c9306['top'];
_0x162b17='2px'===_0x1c9306['marginLeft'];
_0x4d9924='4px'===_0x1c9306['width'];
_0x35ff44['style']['marginRight']='50%';
_0x284678='4px'===_0x1c9306['marginRight'];
_0x52abea['removeChild'](_0x59408a);
_0x35ff44=null;

}
},_0x3ee51b,_0x4d9924,_0x284678,_0x162b17,_0x59408a=_0x2ea86b['createElement']('div'),_0x35ff44=_0x2ea86b['createElement']('div');
_0x35ff44['style']&&(_0x35ff44['style']['backgroundClip']='content-box',_0x35ff44['cloneNode'](!0x0)['style']['backgroundClip']='',_0x4a2742['clearCloneStyle']='content-box'===_0x35ff44['style']['backgroundClip'],_0x59408a['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x59408a['appendChild'](_0x35ff44),_0x37f24d['extend'](_0x4a2742,{
'pixelPosition':function(){
return _0x39acab(),_0x3ee51b;

},'boxSizingReliable':function(){
return _0x39acab(),_0x4d9924;

},'pixelMarginRight':function(){
return _0x39acab(),_0x284678;

},'reliableMarginLeft':function(){
return _0x39acab(),_0x162b17;

}
}));
!0x0;
var _0x46083d=/^(none|table(?!-c[ea]).+)/,_0xcb616=/^--/,_0x579073={
'position':'absolute','visibility':'hidden','display':'block'
},_0x19b0f3={
'letterSpacing':'0','fontWeight':'400'
},_0x85b52a=['Webkit','Moz','ms'],_0x337671=_0x2ea86b['createElement']('div')['style'];
_0x37f24d['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x4146b0,_0x1eb12b){
if(_0x1eb12b){
var _0x56c6ef=_0x5aed0b(_0x4146b0,'opacity');
return''===_0x56c6ef?'1':_0x56c6ef;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x13bc87,_0xfb7420,_0x21a3bd,_0x2c58be){
if(_0x13bc87&&0x3!==_0x13bc87['nodeType']&&0x8!==_0x13bc87['nodeType']&&_0x13bc87['style']){
var _0xc07656,_0x30a79f,_0x42ba53,_0x515a18=_0x37f24d['camelCase'](_0xfb7420),_0x3e362b=_0xcb616['test'](_0xfb7420),_0x5c0345=_0x13bc87['style'];
return _0x3e362b||(_0xfb7420=_0x4e9562(_0x515a18)),_0x42ba53=_0x37f24d['cssHooks'][_0xfb7420]||_0x37f24d['cssHooks'][_0x515a18],void 0x0===_0x21a3bd?_0x42ba53&&'get'in _0x42ba53&&void 0x0!==(_0xc07656=_0x42ba53['get'](_0x13bc87,!0x1,_0x2c58be))?_0xc07656:_0x5c0345[_0xfb7420]:(_0x30a79f=typeof _0x21a3bd,'string'===_0x30a79f&&(_0xc07656=_0x2d9a2d['exec'](_0x21a3bd))&&_0xc07656[0x1]&&(_0x21a3bd=_0x4dc9e5(_0x13bc87,_0xfb7420,_0xc07656),_0x30a79f='number'),null!=_0x21a3bd&&_0x21a3bd===_0x21a3bd&&('number'===_0x30a79f&&(_0x21a3bd+=_0xc07656&&_0xc07656[0x3]||(_0x37f24d['cssNumber'][_0x515a18]?'':'px')),_0x4a2742['clearCloneStyle']||''!==_0x21a3bd||0x0!==_0xfb7420['indexOf']('background')||(_0x5c0345[_0xfb7420]='inherit'),_0x42ba53&&'set'in _0x42ba53&&void 0x0===(_0x21a3bd=_0x42ba53['set'](_0x13bc87,_0x21a3bd,_0x2c58be))||(_0x3e362b?_0x5c0345['setProperty'](_0xfb7420,_0x21a3bd):_0x5c0345[_0xfb7420]=_0x21a3bd)),void 0x0);

}
},'css':function(_0x4c6811,_0x569978,_0x8ff256,_0x48e2cd){
var _0x5f2d4a,_0x489756,_0x43122e,_0x1a44dc=_0x37f24d['camelCase'](_0x569978);
return _0xcb616['test'](_0x569978)||(_0x569978=_0x4e9562(_0x1a44dc)),_0x43122e=_0x37f24d['cssHooks'][_0x569978]||_0x37f24d['cssHooks'][_0x1a44dc],_0x43122e&&'get'in _0x43122e&&(_0x5f2d4a=_0x43122e['get'](_0x4c6811,!0x0,_0x8ff256)),void 0x0===_0x5f2d4a&&(_0x5f2d4a=_0x5aed0b(_0x4c6811,_0x569978,_0x48e2cd)),'normal'===_0x5f2d4a&&_0x569978 in _0x19b0f3&&(_0x5f2d4a=_0x19b0f3[_0x569978]),''===_0x8ff256||_0x8ff256?(_0x489756=parseFloat(_0x5f2d4a),!0x0===_0x8ff256||isFinite(_0x489756)?_0x489756||0x0:_0x5f2d4a):_0x5f2d4a;

}
});
_0x37f24d['each'](['height','width'],function(_0xd9b36c,_0x3e3a6e){
_0x37f24d['cssHooks'][_0x3e3a6e]={
'get':function(_0x3b185b,_0x54228d,_0x34fe80){
if(_0x54228d)return!_0x46083d['test'](_0x37f24d['css'](_0x3b185b,'display'))||_0x3b185b['getClientRects']()['length']&&_0x3b185b['getBoundingClientRect']()['width']?_0x3d9cae(_0x3b185b,_0x3e3a6e,_0x34fe80):_0x577fef(_0x3b185b,_0x579073,function(){
return _0x3d9cae(_0x3b185b,_0x3e3a6e,_0x34fe80);

});

},'set':function(_0x15dd17,_0x5ace59,_0xfb2c79){
var _0x141e7f,_0x2fe2d5=_0xfb2c79&&_0x498999(_0x15dd17);
_0xfb2c79=_0xfb2c79&&_0x4ab77c(_0x15dd17,_0x3e3a6e,_0xfb2c79,'border-box'===_0x37f24d['css'](_0x15dd17,'boxSizing',!0x1,_0x2fe2d5),_0x2fe2d5);
return _0xfb2c79&&(_0x141e7f=_0x2d9a2d['exec'](_0x5ace59))&&'px'!==(_0x141e7f[0x3]||'px')&&(_0x15dd17['style'][_0x3e3a6e]=_0x5ace59,_0x5ace59=_0x37f24d['css'](_0x15dd17,_0x3e3a6e)),_0x21d775(_0x15dd17,_0x5ace59,_0xfb2c79);

}
};

});
_0x37f24d['cssHooks']['marginLeft']=_0xff8a67(_0x4a2742['reliableMarginLeft'],function(_0x527138,_0x37c116){
if(_0x37c116)return(parseFloat(_0x5aed0b(_0x527138,'marginLeft'))||_0x527138['getBoundingClientRect']()['left']-_0x577fef(_0x527138,{
'marginLeft':0x0
},function(){
return _0x527138['getBoundingClientRect']()['left'];

}))+'px';

});
_0x37f24d['each']({
'margin':'','padding':'','border':'Width'
},function(_0x5b2f5d,_0x198681){
_0x37f24d['cssHooks'][_0x5b2f5d+_0x198681]={
'expand':function(_0xc56965){
var _0x5576c8=0x0,_0x4a1c7={

};
for(_0xc56965='string'==typeof _0xc56965?_0xc56965['split']('\x20'):[_0xc56965];
0x4>_0x5576c8;
_0x5576c8++)_0x4a1c7[_0x5b2f5d+_0x45df2b[_0x5576c8]+_0x198681]=_0xc56965[_0x5576c8]||_0xc56965[_0x5576c8-0x2]||_0xc56965[0x0];
return _0x4a1c7;

}
};
_0x17d659['test'](_0x5b2f5d)||(_0x37f24d['cssHooks'][_0x5b2f5d+_0x198681]['set']=_0x21d775);

});
_0x37f24d['fn']['extend']({
'css':function(_0x4f072e,_0x2dbb66){
return _0x3aa30e(this,function(_0x558b8f,_0x574a9a,_0x80ce40){
var _0xe51832,_0x2bf7ed={

},_0x49b742=0x0;
if(Array['isArray'](_0x574a9a)){
_0x80ce40=_0x498999(_0x558b8f);
for(_0xe51832=_0x574a9a['length'];
_0x49b742<_0xe51832;
_0x49b742++)_0x2bf7ed[_0x574a9a[_0x49b742]]=_0x37f24d['css'](_0x558b8f,_0x574a9a[_0x49b742],!0x1,_0x80ce40);
return _0x2bf7ed;

}return void 0x0!==_0x80ce40?_0x37f24d['style'](_0x558b8f,_0x574a9a,_0x80ce40):_0x37f24d['css'](_0x558b8f,_0x574a9a);

},_0x4f072e,_0x2dbb66,0x1<arguments['length']);

}
});
_0x37f24d['Tween']=_0x4ce5d8;
_0x4ce5d8['prototype']={
'constructor':_0x4ce5d8,'init':function(_0x1515de,_0x405438,_0x4566bd,_0x57ccac,_0x1d0a91,_0xaf3f79){
this['elem']=_0x1515de;
this['prop']=_0x4566bd;
this['easing']=_0x1d0a91||_0x37f24d['easing']['_default'];
this['options']=_0x405438;
this['start']=this['now']=this['cur']();
this['end']=_0x57ccac;
this['unit']=_0xaf3f79||(_0x37f24d['cssNumber'][_0x4566bd]?'':'px');

},'cur':function(){
var _0x39095d=_0x4ce5d8['propHooks'][this['prop']];
return _0x39095d&&_0x39095d['get']?_0x39095d['get'](this):_0x4ce5d8['propHooks']['_default']['get'](this);

},'run':function(_0xf8b542){
var _0x7fd920,_0x20893d=_0x4ce5d8['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x7fd920=_0x37f24d['easing'][this['easing']](_0xf8b542,this['options']['duration']*_0xf8b542,0x0,0x1,this['options']['duration']):this['pos']=_0x7fd920=_0xf8b542,this['now']=(this['end']-this['start'])*_0x7fd920+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x20893d&&_0x20893d['set']?_0x20893d['set'](this):_0x4ce5d8['propHooks']['_default']['set'](this),this;

}
};
_0x4ce5d8['prototype']['init']['prototype']=_0x4ce5d8['prototype'];
_0x4ce5d8['propHooks']={
'_default':{
'get':function(_0x4305d0){
var _0x2bfd55;
return 0x1!==_0x4305d0['elem']['nodeType']||null!=_0x4305d0['elem'][_0x4305d0['prop']]&&null==_0x4305d0['elem']['style'][_0x4305d0['prop']]?_0x4305d0['elem'][_0x4305d0['prop']]:(_0x2bfd55=_0x37f24d['css'](_0x4305d0['elem'],_0x4305d0['prop'],''),_0x2bfd55&&'auto'!==_0x2bfd55?_0x2bfd55:0x0);

},'set':function(_0x3bb309){
_0x37f24d['fx']['step'][_0x3bb309['prop']]?_0x37f24d['fx']['step'][_0x3bb309['prop']](_0x3bb309):0x1!==_0x3bb309['elem']['nodeType']||null==_0x3bb309['elem']['style'][_0x37f24d['cssProps'][_0x3bb309['prop']]]&&!_0x37f24d['cssHooks'][_0x3bb309['prop']]?_0x3bb309['elem'][_0x3bb309['prop']]=_0x3bb309['now']:_0x37f24d['style'](_0x3bb309['elem'],_0x3bb309['prop'],_0x3bb309['now']+_0x3bb309['unit']);

}
}
};
_0x4ce5d8['propHooks']['scrollTop']=_0x4ce5d8['propHooks']['scrollLeft']={
'set':function(_0x666f14){
_0x666f14['elem']['nodeType']&&_0x666f14['elem']['parentNode']&&(_0x666f14['elem'][_0x666f14['prop']]=_0x666f14['now']);

}
};
_0x37f24d['easing']={
'linear':function(_0x2ae605){
return _0x2ae605;

},'swing':function(_0x370610){
return 0.5-Math['cos'](_0x370610*Math['PI'])/0x2;

},'_default':'swing'
};
_0x37f24d['fx']=_0x4ce5d8['prototype']['init'];
_0x37f24d['fx']['step']={

};
var _0x2088af,_0x43e069,_0x5e544a=/^(?:toggle|show|hide)$/,_0x1da4b4=/queueHooks$/;
_0x37f24d['Animation']=_0x37f24d['extend'](_0x41191c,{
'tweeners':{
'*':[function(_0x40dd91,_0x5ca191){
var _0x2c47f4=this['createTween'](_0x40dd91,_0x5ca191);
return _0x4dc9e5(_0x2c47f4['elem'],_0x40dd91,_0x2d9a2d['exec'](_0x5ca191),_0x2c47f4),_0x2c47f4;

}]
},'tweener':function(_0x3f9d25,_0x2baf82){
_0x37f24d['isFunction'](_0x3f9d25)?(_0x2baf82=_0x3f9d25,_0x3f9d25=['*']):_0x3f9d25=_0x3f9d25['match'](_0x2b9911);
for(var _0x2fb2c3,_0x1a089d=0x0,_0x362481=_0x3f9d25['length'];
_0x1a089d<_0x362481;
_0x1a089d++)_0x2fb2c3=_0x3f9d25[_0x1a089d],_0x41191c['tweeners'][_0x2fb2c3]=_0x41191c['tweeners'][_0x2fb2c3]||[],_0x41191c['tweeners'][_0x2fb2c3]['unshift'](_0x2baf82);

},'prefilters':[function(_0x160f40,_0x2e1b0e,_0x24c9d8){
var _0x243897,_0x3b15b5,_0x573fe1,_0x1e0f73,_0x5a7e87,_0x8537e1,_0x4a7558,_0x2d5599,_0x8a6e7d='width'in _0x2e1b0e||'height'in _0x2e1b0e,_0x5a7f99=this,_0x5735e3={

},_0x52c65b=_0x160f40['style'],_0x44f3b6=_0x160f40['nodeType']&&_0x7ada2c(_0x160f40),_0x1c3e2d=_0x101ca8['get'](_0x160f40,'fxshow');
_0x24c9d8['queue']||(_0x1e0f73=_0x37f24d['_queueHooks'](_0x160f40,'fx'),null==_0x1e0f73['unqueued']&&(_0x1e0f73['unqueued']=0x0,_0x5a7e87=_0x1e0f73['empty']['fire'],_0x1e0f73['empty']['fire']=function(){
_0x1e0f73['unqueued']||_0x5a7e87();

}),_0x1e0f73['unqueued']++,_0x5a7f99['always'](function(){
_0x5a7f99['always'](function(){
_0x1e0f73['unqueued']--;
_0x37f24d['queue'](_0x160f40,'fx')['length']||_0x1e0f73['empty']['fire']();

});

}));
for(_0x243897 in _0x2e1b0e)if(_0x3b15b5=_0x2e1b0e[_0x243897],_0x5e544a['test'](_0x3b15b5)){
if(delete _0x2e1b0e[_0x243897],_0x573fe1=_0x573fe1||'toggle'===_0x3b15b5,_0x3b15b5===(_0x44f3b6?'hide':'show')){
if('show'!==_0x3b15b5||!_0x1c3e2d||void 0x0===_0x1c3e2d[_0x243897])continue;
_0x44f3b6=!0x0;

}_0x5735e3[_0x243897]=_0x1c3e2d&&_0x1c3e2d[_0x243897]||_0x37f24d['style'](_0x160f40,_0x243897);

}if(_0x8537e1=!_0x37f24d['isEmptyObject'](_0x2e1b0e),_0x8537e1||!_0x37f24d['isEmptyObject'](_0x5735e3))for(_0x243897 in(_0x8a6e7d&&0x1===_0x160f40['nodeType']&&(_0x24c9d8['overflow']=[_0x52c65b['overflow'],_0x52c65b['overflowX'],_0x52c65b['overflowY']],_0x4a7558=_0x1c3e2d&&_0x1c3e2d['display'],null==_0x4a7558&&(_0x4a7558=_0x101ca8['get'](_0x160f40,'display')),_0x2d5599=_0x37f24d['css'](_0x160f40,'display'),'none'===_0x2d5599&&(_0x4a7558?_0x2d5599=_0x4a7558:(_0x1d6470([_0x160f40],!0x0),_0x4a7558=_0x160f40['style']['display']||_0x4a7558,_0x2d5599=_0x37f24d['css'](_0x160f40,'display'),_0x1d6470([_0x160f40]))),('inline'===_0x2d5599||'inline-block'===_0x2d5599&&null!=_0x4a7558)&&'none'===_0x37f24d['css'](_0x160f40,'float')&&(_0x8537e1||(_0x5a7f99['done'](function(){
_0x52c65b['display']=_0x4a7558;

}),null==_0x4a7558&&(_0x2d5599=_0x52c65b['display'],_0x4a7558='none'===_0x2d5599?'':_0x2d5599)),_0x52c65b['display']='inline-block')),_0x24c9d8['overflow']&&(_0x52c65b['overflow']='hidden',_0x5a7f99['always'](function(){
_0x52c65b['overflow']=_0x24c9d8['overflow'][0x0];
_0x52c65b['overflowX']=_0x24c9d8['overflow'][0x1];
_0x52c65b['overflowY']=_0x24c9d8['overflow'][0x2];

})),_0x8537e1=!0x1,_0x5735e3))_0x8537e1||(_0x1c3e2d?'hidden'in _0x1c3e2d&&(_0x44f3b6=_0x1c3e2d['hidden']):_0x1c3e2d=_0x101ca8['access'](_0x160f40,'fxshow',{
'display':_0x4a7558
}),_0x573fe1&&(_0x1c3e2d['hidden']=!_0x44f3b6),_0x44f3b6&&_0x1d6470([_0x160f40],!0x0),_0x5a7f99['done'](function(){
_0x44f3b6||_0x1d6470([_0x160f40]);
_0x101ca8['remove'](_0x160f40,'fxshow');
for(_0x243897 in _0x5735e3)_0x37f24d['style'](_0x160f40,_0x243897,_0x5735e3[_0x243897]);

})),_0x8537e1=_0x4579b2(_0x44f3b6?_0x1c3e2d[_0x243897]:0x0,_0x243897,_0x5a7f99),_0x243897 in _0x1c3e2d||(_0x1c3e2d[_0x243897]=_0x8537e1['start'],_0x44f3b6&&(_0x8537e1['end']=_0x8537e1['start'],_0x8537e1['start']=0x0));

}],'prefilter':function(_0x10d26b,_0x31538d){
_0x31538d?_0x41191c['prefilters']['unshift'](_0x10d26b):_0x41191c['prefilters']['push'](_0x10d26b);

}
});
_0x37f24d['speed']=function(_0xf5e47d,_0x162972,_0x409138){
var _0x1a37bc=_0xf5e47d&&'object'==typeof _0xf5e47d?_0x37f24d['extend']({

},_0xf5e47d):{
'complete':_0x409138||!_0x409138&&_0x162972||_0x37f24d['isFunction'](_0xf5e47d)&&_0xf5e47d,'duration':_0xf5e47d,'easing':_0x409138&&_0x162972||_0x162972&&!_0x37f24d['isFunction'](_0x162972)&&_0x162972
};
return _0x37f24d['fx']['off']?_0x1a37bc['duration']=0x0:'number'!=typeof _0x1a37bc['duration']&&(_0x1a37bc['duration']in _0x37f24d['fx']['speeds']?_0x1a37bc['duration']=_0x37f24d['fx']['speeds'][_0x1a37bc['duration']]:_0x1a37bc['duration']=_0x37f24d['fx']['speeds']['_default']),null!=_0x1a37bc['queue']&&!0x0!==_0x1a37bc['queue']||(_0x1a37bc['queue']='fx'),_0x1a37bc['old']=_0x1a37bc['complete'],_0x1a37bc['complete']=function(){
_0x37f24d['isFunction'](_0x1a37bc['old'])&&_0x1a37bc['old']['call'](this);
_0x1a37bc['queue']&&_0x37f24d['dequeue'](this,_0x1a37bc['queue']);

},_0x1a37bc;

};
_0x37f24d['fn']['extend']({
'fadeTo':function(_0x3d03a8,_0x50d6fd,_0x4747f7,_0x2476e0){
return this['filter'](_0x7ada2c)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x50d6fd
},_0x3d03a8,_0x4747f7,_0x2476e0);

},'animate':function(_0x241ae1,_0x214ee4,_0x42ba88,_0x4f6bc8){
var _0x4e9b2f=_0x37f24d['isEmptyObject'](_0x241ae1),_0x829103=_0x37f24d['speed'](_0x214ee4,_0x42ba88,_0x4f6bc8);
_0x214ee4=function(){
var _0x4def8e=_0x41191c(this,_0x37f24d['extend']({

},_0x241ae1),_0x829103);
(_0x4e9b2f||_0x101ca8['get'](this,'finish'))&&_0x4def8e['stop'](!0x0);

};
return _0x214ee4['finish']=_0x214ee4,_0x4e9b2f||!0x1===_0x829103['queue']?this['each'](_0x214ee4):this['queue'](_0x829103['queue'],_0x214ee4);

},'stop':function(_0x5ca376,_0x33c95a,_0x20bb62){
var _0x549a47=function(_0x2b531c){
var _0x4e44fb=_0x2b531c['stop'];
delete _0x2b531c['stop'];
_0x4e44fb(_0x20bb62);

};
return'string'!=typeof _0x5ca376&&(_0x20bb62=_0x33c95a,_0x33c95a=_0x5ca376,_0x5ca376=void 0x0),_0x33c95a&&!0x1!==_0x5ca376&&this['queue'](_0x5ca376||'fx',[]),this['each'](function(){
var _0x4b12b6=!0x0,_0x452b83=null!=_0x5ca376&&_0x5ca376+'queueHooks',_0x25623f=_0x37f24d['timers'],_0x2b73c8=_0x101ca8['get'](this);
if(_0x452b83)_0x2b73c8[_0x452b83]&&_0x2b73c8[_0x452b83]['stop']&&_0x549a47(_0x2b73c8[_0x452b83]);
else for(_0x452b83 in _0x2b73c8)_0x2b73c8[_0x452b83]&&_0x2b73c8[_0x452b83]['stop']&&_0x1da4b4['test'](_0x452b83)&&_0x549a47(_0x2b73c8[_0x452b83]);
for(_0x452b83=_0x25623f['length'];
_0x452b83--;
)_0x25623f[_0x452b83]['elem']!==this||null!=_0x5ca376&&_0x25623f[_0x452b83]['queue']!==_0x5ca376||(_0x25623f[_0x452b83]['anim']['stop'](_0x20bb62),_0x4b12b6=!0x1,_0x25623f['splice'](_0x452b83,0x1));
!_0x4b12b6&&_0x20bb62||_0x37f24d['dequeue'](this,_0x5ca376);

});

},'finish':function(_0x589737){
return!0x1!==_0x589737&&(_0x589737=_0x589737||'fx'),this['each'](function(){
var _0x1d6c34,_0x4a60de=_0x101ca8['get'](this),_0x571195=_0x4a60de[_0x589737+'queue'];
_0x1d6c34=_0x4a60de[_0x589737+'queueHooks'];
var _0x2c18a7=_0x37f24d['timers'],_0x30b2c4=_0x571195?_0x571195['length']:0x0;
_0x4a60de['finish']=!0x0;
_0x37f24d['queue'](this,_0x589737,[]);
_0x1d6c34&&_0x1d6c34['stop']&&_0x1d6c34['stop']['call'](this,!0x0);
for(_0x1d6c34=_0x2c18a7['length'];
_0x1d6c34--;
)_0x2c18a7[_0x1d6c34]['elem']===this&&_0x2c18a7[_0x1d6c34]['queue']===_0x589737&&(_0x2c18a7[_0x1d6c34]['anim']['stop'](!0x0),_0x2c18a7['splice'](_0x1d6c34,0x1));
for(_0x1d6c34=0x0;
_0x1d6c34<_0x30b2c4;
_0x1d6c34++)_0x571195[_0x1d6c34]&&_0x571195[_0x1d6c34]['finish']&&_0x571195[_0x1d6c34]['finish']['call'](this);
delete _0x4a60de['finish'];

});

}
});
_0x37f24d['each'](['toggle','show','hide'],function(_0x4c42b3,_0x58afab){
var _0x2bd805=_0x37f24d['fn'][_0x58afab];
_0x37f24d['fn'][_0x58afab]=function(_0x3c2269,_0x43d77e,_0x28cfcf){
return null==_0x3c2269||'boolean'==typeof _0x3c2269?_0x2bd805['apply'](this,arguments):this['animate'](_0x30faa4(_0x58afab,!0x0),_0x3c2269,_0x43d77e,_0x28cfcf);

};

});
_0x37f24d['each']({
'slideDown':_0x30faa4('show'),'slideUp':_0x30faa4('hide'),'slideToggle':_0x30faa4('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x3861fc,_0x4d02f2){
_0x37f24d['fn'][_0x3861fc]=function(_0x4a9333,_0x57f691,_0x150007){
return this['animate'](_0x4d02f2,_0x4a9333,_0x57f691,_0x150007);

};

});
_0x37f24d['timers']=[];
_0x37f24d['fx']['tick']=function(){
var _0x4d6d91,_0xfb992c=0x0,_0x5ba086=_0x37f24d['timers'];
for(_0x2088af=_0x37f24d['now']();
_0xfb992c<_0x5ba086['length'];
_0xfb992c++)_0x4d6d91=_0x5ba086[_0xfb992c],_0x4d6d91()||_0x5ba086[_0xfb992c]!==_0x4d6d91||_0x5ba086['splice'](_0xfb992c--,0x1);
_0x5ba086['length']||_0x37f24d['fx']['stop']();
_0x2088af=void 0x0;

};
_0x37f24d['fx']['timer']=function(_0x5b26db){
_0x37f24d['timers']['push'](_0x5b26db);
_0x37f24d['fx']['start']();

};
_0x37f24d['fx']['interval']=0xd;
_0x37f24d['fx']['start']=function(){
_0x43e069||(_0x43e069=!0x0,_0x359af9());

};
_0x37f24d['fx']['stop']=function(){
_0x43e069=null;

};
_0x37f24d['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x37f24d['fn']['delay']=function(_0x7a78a9,_0x5afa23){
return _0x7a78a9=_0x37f24d['fx']?_0x37f24d['fx']['speeds'][_0x7a78a9]||_0x7a78a9:_0x7a78a9,_0x5afa23=_0x5afa23||'fx',this['queue'](_0x5afa23,function(_0xf0747a,_0x5098a0){
var _0x14cadc=_0x85c222['setTimeout'](_0xf0747a,_0x7a78a9);
_0x5098a0['stop']=function(){
_0x85c222['clearTimeout'](_0x14cadc);

};

});

};
var _0x424429=_0x2ea86b['createElement']('input'),_0x136aae=_0x2ea86b['createElement']('select')['appendChild'](_0x2ea86b['createElement']('option'));
_0x424429['type']='checkbox';
_0x4a2742['checkOn']=''!==_0x424429['value'];
_0x4a2742['optSelected']=_0x136aae['selected'];
_0x424429=_0x2ea86b['createElement']('input');
_0x424429['value']='t';
_0x424429['type']='radio';
_0x4a2742['radioValue']='t'===_0x424429['value'];
var _0xbe1de3,_0x3f69d1=_0x37f24d['expr']['attrHandle'];
_0x37f24d['fn']['extend']({
'attr':function(_0x5ac7ec,_0x358d81){
return _0x3aa30e(this,_0x37f24d['attr'],_0x5ac7ec,_0x358d81,0x1<arguments['length']);

},'removeAttr':function(_0x294a03){
return this['each'](function(){
_0x37f24d['removeAttr'](this,_0x294a03);

});

}
});
_0x37f24d['extend']({
'attr':function(_0x2f2f70,_0x52f847,_0x5d105b){
var _0x4e9db6,_0x18790f,_0x2c81f0=_0x2f2f70['nodeType'];
if(0x3!==_0x2c81f0&&0x8!==_0x2c81f0&&0x2!==_0x2c81f0)return'undefined'==typeof _0x2f2f70['getAttribute']?_0x37f24d['prop'](_0x2f2f70,_0x52f847,_0x5d105b):(0x1===_0x2c81f0&&_0x37f24d['isXMLDoc'](_0x2f2f70)||(_0x18790f=_0x37f24d['attrHooks'][_0x52f847['toLowerCase']()]||(_0x37f24d['expr']['match']['bool']['test'](_0x52f847)?_0xbe1de3:void 0x0)),void 0x0!==_0x5d105b?null===_0x5d105b?void _0x37f24d['removeAttr'](_0x2f2f70,_0x52f847):_0x18790f&&'set'in _0x18790f&&void 0x0!==(_0x4e9db6=_0x18790f['set'](_0x2f2f70,_0x5d105b,_0x52f847))?_0x4e9db6:(_0x2f2f70['setAttribute'](_0x52f847,_0x5d105b+''),_0x5d105b):_0x18790f&&'get'in _0x18790f&&null!==(_0x4e9db6=_0x18790f['get'](_0x2f2f70,_0x52f847))?_0x4e9db6:(_0x4e9db6=_0x37f24d['find']['attr'](_0x2f2f70,_0x52f847),null==_0x4e9db6?void 0x0:_0x4e9db6));

},'attrHooks':{
'type':{
'set':function(_0x4d2c06,_0x4fe1b3){
if(!_0x4a2742['radioValue']&&'radio'===_0x4fe1b3&&_0xf16414(_0x4d2c06,'input')){
var _0x4e18c1=_0x4d2c06['value'];
return _0x4d2c06['setAttribute']('type',_0x4fe1b3),_0x4e18c1&&(_0x4d2c06['value']=_0x4e18c1),_0x4fe1b3;

}
}
}
},'removeAttr':function(_0x3e7ee4,_0x198bad){
var _0x1b3103,_0x56d9ff=0x0,_0x1a4c4b=_0x198bad&&_0x198bad['match'](_0x2b9911);
if(_0x1a4c4b&&0x1===_0x3e7ee4['nodeType'])for(;
_0x1b3103=_0x1a4c4b[_0x56d9ff++];
)_0x3e7ee4['removeAttribute'](_0x1b3103);

}
});
_0xbe1de3={
'set':function(_0x2b4c67,_0x1ef111,_0x8c2415){
return!0x1===_0x1ef111?_0x37f24d['removeAttr'](_0x2b4c67,_0x8c2415):_0x2b4c67['setAttribute'](_0x8c2415,_0x8c2415),_0x8c2415;

}
};
_0x37f24d['each'](_0x37f24d['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x7d865f,_0x2bfc61){
var _0x36269d=_0x3f69d1[_0x2bfc61]||_0x37f24d['find']['attr'];
_0x3f69d1[_0x2bfc61]=function(_0x5627f7,_0x5e772a,_0x43a4da){
var _0x280a6a,_0x808964,_0x20e44c=_0x5e772a['toLowerCase']();
return _0x43a4da||(_0x808964=_0x3f69d1[_0x20e44c],_0x3f69d1[_0x20e44c]=_0x280a6a,_0x280a6a=null!=_0x36269d(_0x5627f7,_0x5e772a,_0x43a4da)?_0x20e44c:null,_0x3f69d1[_0x20e44c]=_0x808964),_0x280a6a;

};

});
var _0x26f916=/^(?:input|select|textarea|button)$/i,_0x181912=/^(?:a|area)$/i;
_0x37f24d['fn']['extend']({
'prop':function(_0x32d18c,_0x53a75f){
return _0x3aa30e(this,_0x37f24d['prop'],_0x32d18c,_0x53a75f,0x1<arguments['length']);

},'removeProp':function(_0x156c20){
return this['each'](function(){
delete this[_0x37f24d['propFix'][_0x156c20]||_0x156c20];

});

}
});
_0x37f24d['extend']({
'prop':function(_0xd44930,_0x2e5a88,_0x457a4){
var _0x301df5,_0x52a09a,_0x223eb6=_0xd44930['nodeType'];
if(0x3!==_0x223eb6&&0x8!==_0x223eb6&&0x2!==_0x223eb6)return 0x1===_0x223eb6&&_0x37f24d['isXMLDoc'](_0xd44930)||(_0x2e5a88=_0x37f24d['propFix'][_0x2e5a88]||_0x2e5a88,_0x52a09a=_0x37f24d['propHooks'][_0x2e5a88]),void 0x0!==_0x457a4?_0x52a09a&&'set'in _0x52a09a&&void 0x0!==(_0x301df5=_0x52a09a['set'](_0xd44930,_0x457a4,_0x2e5a88))?_0x301df5:_0xd44930[_0x2e5a88]=_0x457a4:_0x52a09a&&'get'in _0x52a09a&&null!==(_0x301df5=_0x52a09a['get'](_0xd44930,_0x2e5a88))?_0x301df5:_0xd44930[_0x2e5a88];

},'propHooks':{
'tabIndex':{
'get':function(_0x1cfbf8){
var _0xfc4b7f=_0x37f24d['find']['attr'](_0x1cfbf8,'tabindex');
return _0xfc4b7f?parseInt(_0xfc4b7f,0xa):_0x26f916['test'](_0x1cfbf8['nodeName'])||_0x181912['test'](_0x1cfbf8['nodeName'])&&_0x1cfbf8['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x4a2742['optSelected']||(_0x37f24d['propHooks']['selected']={
'get':function(_0x1f51a2){
_0x1f51a2=_0x1f51a2['parentNode'];
return _0x1f51a2&&_0x1f51a2['parentNode']&&_0x1f51a2['parentNode']['selectedIndex'],null;

},'set':function(_0x49d6a8){
_0x49d6a8=_0x49d6a8['parentNode'];
_0x49d6a8&&(_0x49d6a8['selectedIndex'],_0x49d6a8['parentNode']&&_0x49d6a8['parentNode']['selectedIndex']);

}
});
_0x37f24d['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x37f24d['propFix'][this['toLowerCase']()]=this;

});
_0x37f24d['fn']['extend']({
'addClass':function(_0x12108){
var _0x5092a2,_0xe9ab65,_0x246f87,_0x5b4b06,_0x4fd8bf,_0x461440,_0x532b04=0x0;
if(_0x37f24d['isFunction'](_0x12108))return this['each'](function(_0x21ffed){
_0x37f24d(this)['addClass'](_0x12108['call'](this,_0x21ffed,_0x3a8160(this)));

});
if('string'==typeof _0x12108&&_0x12108)for(_0x5092a2=_0x12108['match'](_0x2b9911)||[];
_0xe9ab65=this[_0x532b04++];
)if(_0x5b4b06=_0x3a8160(_0xe9ab65),_0x246f87=0x1===_0xe9ab65['nodeType']&&'\x20'+_0x25acd9(_0x5b4b06)+'\x20'){
for(_0x461440=0x0;
_0x4fd8bf=_0x5092a2[_0x461440++];
)0x0>_0x246f87['indexOf']('\x20'+_0x4fd8bf+'\x20')&&(_0x246f87+=_0x4fd8bf+'\x20');
_0x246f87=_0x25acd9(_0x246f87);
_0x5b4b06!==_0x246f87&&_0xe9ab65['setAttribute']('class',_0x246f87);

}return this;

},'removeClass':function(_0x969e47){
var _0x8cb691,_0x19d6d6,_0x200278,_0x7ebbcc,_0x5bbd7f,_0x2c8377,_0x57d84b=0x0;
if(_0x37f24d['isFunction'](_0x969e47))return this['each'](function(_0x30c9ec){
_0x37f24d(this)['removeClass'](_0x969e47['call'](this,_0x30c9ec,_0x3a8160(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x969e47&&_0x969e47)for(_0x8cb691=_0x969e47['match'](_0x2b9911)||[];
_0x19d6d6=this[_0x57d84b++];
)if(_0x7ebbcc=_0x3a8160(_0x19d6d6),_0x200278=0x1===_0x19d6d6['nodeType']&&'\x20'+_0x25acd9(_0x7ebbcc)+'\x20'){
for(_0x2c8377=0x0;
_0x5bbd7f=_0x8cb691[_0x2c8377++];
)for(;
-0x1<_0x200278['indexOf']('\x20'+_0x5bbd7f+'\x20');
)_0x200278=_0x200278['replace']('\x20'+_0x5bbd7f+'\x20','\x20');
_0x200278=_0x25acd9(_0x200278);
_0x7ebbcc!==_0x200278&&_0x19d6d6['setAttribute']('class',_0x200278);

}return this;

},'toggleClass':function(_0x207bff,_0x210ef4){
var _0x4973c7=typeof _0x207bff;
return'boolean'==typeof _0x210ef4&&'string'===_0x4973c7?_0x210ef4?this['addClass'](_0x207bff):this['removeClass'](_0x207bff):_0x37f24d['isFunction'](_0x207bff)?this['each'](function(_0xe3bf2f){
_0x37f24d(this)['toggleClass'](_0x207bff['call'](this,_0xe3bf2f,_0x3a8160(this),_0x210ef4),_0x210ef4);

}):this['each'](function(){
var _0x545a1f,_0x13baa8,_0x51fdfe,_0x51fc10;
if('string'===_0x4973c7){
_0x13baa8=0x0;
_0x51fdfe=_0x37f24d(this);
for(_0x51fc10=_0x207bff['match'](_0x2b9911)||[];
_0x545a1f=_0x51fc10[_0x13baa8++];
)_0x51fdfe['hasClass'](_0x545a1f)?_0x51fdfe['removeClass'](_0x545a1f):_0x51fdfe['addClass'](_0x545a1f);

}else void 0x0!==_0x207bff&&'boolean'!==_0x4973c7||(_0x545a1f=_0x3a8160(this),_0x545a1f&&_0x101ca8['set'](this,'__className__',_0x545a1f),this['setAttribute']&&this['setAttribute']('class',_0x545a1f||!0x1===_0x207bff?'':_0x101ca8['get'](this,'__className__')||''));

});

},'hasClass':function(_0x3877be){
var _0x49ffbf,_0x5ade33=0x0;
for(_0x3877be='\x20'+_0x3877be+'\x20';
_0x49ffbf=this[_0x5ade33++];
)if(0x1===_0x49ffbf['nodeType']&&-0x1<('\x20'+_0x25acd9(_0x3a8160(_0x49ffbf))+'\x20')['indexOf'](_0x3877be))return!0x0;
return!0x1;

}
});
var _0x56f06f=/\r/g;
_0x37f24d['fn']['extend']({
'val':function(_0x224e9f){
var _0x303bd4,_0x5ea637,_0x1a0143,_0x3dbc69=this[0x0];
if(arguments['length'])return _0x1a0143=_0x37f24d['isFunction'](_0x224e9f),this['each'](function(_0x512837){
var _0x572645;
0x1===this['nodeType']&&(_0x572645=_0x1a0143?_0x224e9f['call'](this,_0x512837,_0x37f24d(this)['val']()):_0x224e9f,null==_0x572645?_0x572645='':'number'==typeof _0x572645?_0x572645+='':Array['isArray'](_0x572645)&&(_0x572645=_0x37f24d['map'](_0x572645,function(_0x49577f){
return null==_0x49577f?'':_0x49577f+'';

})),_0x303bd4=_0x37f24d['valHooks'][this['type']]||_0x37f24d['valHooks'][this['nodeName']['toLowerCase']()],_0x303bd4&&'set'in _0x303bd4&&void 0x0!==_0x303bd4['set'](this,_0x572645,'value')||(this['value']=_0x572645));

});
if(_0x3dbc69)return _0x303bd4=_0x37f24d['valHooks'][_0x3dbc69['type']]||_0x37f24d['valHooks'][_0x3dbc69['nodeName']['toLowerCase']()],_0x303bd4&&'get'in _0x303bd4&&void 0x0!==(_0x5ea637=_0x303bd4['get'](_0x3dbc69,'value'))?_0x5ea637:(_0x5ea637=_0x3dbc69['value'],'string'==typeof _0x5ea637?_0x5ea637['replace'](_0x56f06f,''):null==_0x5ea637?'':_0x5ea637);

}
});
_0x37f24d['extend']({
'valHooks':{
'option':{
'get':function(_0x15aa4b){
var _0x57591e=_0x37f24d['find']['attr'](_0x15aa4b,'value');
return null!=_0x57591e?_0x57591e:_0x25acd9(_0x37f24d['text'](_0x15aa4b));

}
},'select':{
'get':function(_0x4b5fa9){
var _0x4eac78,_0x28fe52,_0x3c908d=_0x4b5fa9['options'],_0x5be90a=_0x4b5fa9['selectedIndex'],_0x484563='select-one'===_0x4b5fa9['type'],_0x3c2c0e=_0x484563?null:[],_0x302c79=_0x484563?_0x5be90a+0x1:_0x3c908d['length'];
for(_0x28fe52=0x0>_0x5be90a?_0x302c79:_0x484563?_0x5be90a:0x0;
_0x28fe52<_0x302c79;
_0x28fe52++)if(_0x4eac78=_0x3c908d[_0x28fe52],(_0x4eac78['selected']||_0x28fe52===_0x5be90a)&&!_0x4eac78['disabled']&&(!_0x4eac78['parentNode']['disabled']||!_0xf16414(_0x4eac78['parentNode'],'optgroup'))){
if(_0x4b5fa9=_0x37f24d(_0x4eac78)['val'](),_0x484563)return _0x4b5fa9;
_0x3c2c0e['push'](_0x4b5fa9);

}return _0x3c2c0e;

},'set':function(_0x5e5ccb,_0x1ac4f5){
for(var _0x2bfe14,_0x560c00,_0x1f24e4=_0x5e5ccb['options'],_0x7eabeb=_0x37f24d['makeArray'](_0x1ac4f5),_0x549cfd=_0x1f24e4['length'];
_0x549cfd--;
)_0x560c00=_0x1f24e4[_0x549cfd],(_0x560c00['selected']=-0x1<_0x37f24d['inArray'](_0x37f24d['valHooks']['option']['get'](_0x560c00),_0x7eabeb))&&(_0x2bfe14=!0x0);
return _0x2bfe14||(_0x5e5ccb['selectedIndex']=-0x1),_0x7eabeb;

}
}
}
});
_0x37f24d['each'](['radio','checkbox'],function(){
_0x37f24d['valHooks'][this]={
'set':function(_0x4bc38a,_0x50769e){
if(Array['isArray'](_0x50769e))return _0x4bc38a['checked']=-0x1<_0x37f24d['inArray'](_0x37f24d(_0x4bc38a)['val'](),_0x50769e);

}
};
_0x4a2742['checkOn']||(_0x37f24d['valHooks'][this]['get']=function(_0x37194c){
return null===_0x37194c['getAttribute']('value')?'on':_0x37194c['value'];

});

});
var _0x477ddc=/^(?:focusinfocus|focusoutblur)$/;
_0x37f24d['extend'](_0x37f24d['event'],{
'trigger':function(_0x39a864,_0x4171c1,_0x580001,_0x439619){
var _0x689d38,_0x435733,_0x19aa55,_0x1229ea,_0x3d16b0,_0x40ff3b,_0x5be885,_0x4d7c63=[_0x580001||_0x2ea86b],_0x47cb1a=_0x5b54e6['call'](_0x39a864,'type')?_0x39a864['type']:_0x39a864;
_0x689d38=_0x5b54e6['call'](_0x39a864,'namespace')?_0x39a864['namespace']['split']('.'):[];
if(_0x435733=_0x19aa55=_0x580001=_0x580001||_0x2ea86b,0x3!==_0x580001['nodeType']&&0x8!==_0x580001['nodeType']&&!_0x477ddc['test'](_0x47cb1a+_0x37f24d['event']['triggered'])&&(-0x1<_0x47cb1a['indexOf']('.')&&(_0x689d38=_0x47cb1a['split']('.'),_0x47cb1a=_0x689d38['shift'](),_0x689d38['sort']()),_0x3d16b0=0x0>_0x47cb1a['indexOf'](':')&&'on'+_0x47cb1a,_0x39a864=_0x39a864[_0x37f24d['expando']]?_0x39a864:new _0x37f24d['Event'](_0x47cb1a,'object'==typeof _0x39a864&&_0x39a864),_0x39a864['isTrigger']=_0x439619?0x2:0x3,_0x39a864['namespace']=_0x689d38['join']('.'),_0x39a864['rnamespace']=_0x39a864['namespace']?RegExp('(^|\x5c.)'+_0x689d38['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x39a864['result']=void 0x0,_0x39a864['target']||(_0x39a864['target']=_0x580001),_0x4171c1=null==_0x4171c1?[_0x39a864]:_0x37f24d['makeArray'](_0x4171c1,[_0x39a864]),_0x5be885=_0x37f24d['event']['special'][_0x47cb1a]||{

},_0x439619||!_0x5be885['trigger']||!0x1!==_0x5be885['trigger']['apply'](_0x580001,_0x4171c1))){
if(!_0x439619&&!_0x5be885['noBubble']&&!_0x37f24d['isWindow'](_0x580001)){
_0x1229ea=_0x5be885['delegateType']||_0x47cb1a;
for(_0x477ddc['test'](_0x1229ea+_0x47cb1a)||(_0x435733=_0x435733['parentNode']);
_0x435733;
_0x435733=_0x435733['parentNode'])_0x4d7c63['push'](_0x435733),_0x19aa55=_0x435733;
_0x19aa55===(_0x580001['ownerDocument']||_0x2ea86b)&&_0x4d7c63['push'](_0x19aa55['defaultView']||_0x19aa55['parentWindow']||_0x85c222);

}for(_0x689d38=0x0;
(_0x435733=_0x4d7c63[_0x689d38++])&&!_0x39a864['isPropagationStopped']();
)_0x39a864['type']=0x1<_0x689d38?_0x1229ea:_0x5be885['bindType']||_0x47cb1a,(_0x40ff3b=(_0x101ca8['get'](_0x435733,'events')||{

})[_0x39a864['type']]&&_0x101ca8['get'](_0x435733,'handle'))&&_0x40ff3b['apply'](_0x435733,_0x4171c1),(_0x40ff3b=_0x3d16b0&&_0x435733[_0x3d16b0])&&_0x40ff3b['apply']&&_0x54fe35(_0x435733)&&(_0x39a864['result']=_0x40ff3b['apply'](_0x435733,_0x4171c1),!0x1===_0x39a864['result']&&_0x39a864['preventDefault']());
return _0x39a864['type']=_0x47cb1a,_0x439619||_0x39a864['isDefaultPrevented']()||_0x5be885['_default']&&!0x1!==_0x5be885['_default']['apply'](_0x4d7c63['pop'](),_0x4171c1)||!_0x54fe35(_0x580001)||_0x3d16b0&&_0x37f24d['isFunction'](_0x580001[_0x47cb1a])&&!_0x37f24d['isWindow'](_0x580001)&&(_0x19aa55=_0x580001[_0x3d16b0],_0x19aa55&&(_0x580001[_0x3d16b0]=null),_0x37f24d['event']['triggered']=_0x47cb1a,_0x580001[_0x47cb1a](),_0x37f24d['event']['triggered']=void 0x0,_0x19aa55&&(_0x580001[_0x3d16b0]=_0x19aa55)),_0x39a864['result'];

}
},'simulate':function(_0x57117f,_0x5b7914,_0x14ff8e){
_0x57117f=_0x37f24d['extend'](new _0x37f24d['Event'](),_0x14ff8e,{
'type':_0x57117f,'isSimulated':!0x0
});
_0x37f24d['event']['trigger'](_0x57117f,null,_0x5b7914);

}
});
_0x37f24d['fn']['extend']({
'trigger':function(_0x1f78a8,_0xe07afb){
return this['each'](function(){
_0x37f24d['event']['trigger'](_0x1f78a8,_0xe07afb,this);

});

},'triggerHandler':function(_0x48921e,_0x120405){
var _0x45b117=this[0x0];
if(_0x45b117)return _0x37f24d['event']['trigger'](_0x48921e,_0x120405,_0x45b117,!0x0);

}
});
_0x37f24d['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x17632c,_0xe5131e){
_0x37f24d['fn'][_0xe5131e]=function(_0x5c0436,_0x3f27f8){
return 0x0<arguments['length']?this['on'](_0xe5131e,null,_0x5c0436,_0x3f27f8):this['trigger'](_0xe5131e);

};

});
_0x37f24d['fn']['extend']({
'hover':function(_0x34cafd,_0x5be91d){
return this['mouseenter'](_0x34cafd)['mouseleave'](_0x5be91d||_0x34cafd);

}
});
_0x4a2742['focusin']='onfocusin'in _0x85c222;
_0x4a2742['focusin']||_0x37f24d['each']({
'focus':'focusin','blur':'focusout'
},function(_0x1cd628,_0x3edb32){
var _0x3b68f0=function(_0x35ba37){
_0x37f24d['event']['simulate'](_0x3edb32,_0x35ba37['target'],_0x37f24d['event']['fix'](_0x35ba37));

};
_0x37f24d['event']['special'][_0x3edb32]={
'setup':function(){
var _0x53e88f=this['ownerDocument']||this,_0x5d05f3=_0x101ca8['access'](_0x53e88f,_0x3edb32);
_0x5d05f3||_0x53e88f['addEventListener'](_0x1cd628,_0x3b68f0,!0x0);
_0x101ca8['access'](_0x53e88f,_0x3edb32,(_0x5d05f3||0x0)+0x1);

},'teardown':function(){
var _0x309778=this['ownerDocument']||this,_0x96202b=_0x101ca8['access'](_0x309778,_0x3edb32)-0x1;
_0x96202b?_0x101ca8['access'](_0x309778,_0x3edb32,_0x96202b):(_0x309778['removeEventListener'](_0x1cd628,_0x3b68f0,!0x0),_0x101ca8['remove'](_0x309778,_0x3edb32));

}
};

});
var _0x3944d9=_0x85c222['location'],_0xcb60ae=_0x37f24d['now'](),_0x2b7302=/\?/;
_0x37f24d['parseXML']=function(_0x5c17f6){
var _0x1af479;
if(!_0x5c17f6||'string'!=typeof _0x5c17f6)return null;
try{
_0x1af479=new _0x85c222['DOMParser']()['parseFromString'](_0x5c17f6,'text/xml');

}catch(_0x46d8aa){
_0x1af479=void 0x0;

}return _0x1af479&&!_0x1af479['getElementsByTagName']('parsererror')['length']||_0x37f24d['error']('Invalid\x20XML:\x20'+_0x5c17f6),_0x1af479;

};
var _0x95fe12=/\[\]$/,_0x30798b=/\r?\n/g,_0x4ece20=/^(?:submit|button|image|reset|file)$/i,_0x365f65=/^(?:input|select|textarea|keygen)/i;
_0x37f24d['param']=function(_0x3ea4d9,_0x43c804){
var _0x5d60c5,_0x7b7005=[],_0x27e4d3=function(_0x22aafa,_0x566bcd){
var _0x64af65=_0x37f24d['isFunction'](_0x566bcd)?_0x566bcd():_0x566bcd;
_0x7b7005[_0x7b7005['length']]=encodeURIComponent(_0x22aafa)+'='+encodeURIComponent(null==_0x64af65?'':_0x64af65);

};
if(Array['isArray'](_0x3ea4d9)||_0x3ea4d9['jquery']&&!_0x37f24d['isPlainObject'](_0x3ea4d9))_0x37f24d['each'](_0x3ea4d9,function(){
_0x27e4d3(this['name'],this['value']);

});
else for(_0x5d60c5 in _0x3ea4d9)_0x5bba68(_0x5d60c5,_0x3ea4d9[_0x5d60c5],_0x43c804,_0x27e4d3);
return _0x7b7005['join']('&');

};
_0x37f24d['fn']['extend']({
'serialize':function(){
return _0x37f24d['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x4ff668=_0x37f24d['prop'](this,'elements');
return _0x4ff668?_0x37f24d['makeArray'](_0x4ff668):this;

})['filter'](function(){
var _0x20a431=this['type'];
return this['name']&&!_0x37f24d(this)['is'](':disabled')&&_0x365f65['test'](this['nodeName'])&&!_0x4ece20['test'](_0x20a431)&&(this['checked']||!_0x208778['test'](_0x20a431));

})['map'](function(_0x381a01,_0x440f5f){
var _0x1abffc=_0x37f24d(this)['val']();
return null==_0x1abffc?null:Array['isArray'](_0x1abffc)?_0x37f24d['map'](_0x1abffc,function(_0xa36707){
return{
'name':_0x440f5f['name'],'value':_0xa36707['replace'](_0x30798b,'\x0d\x0a')
};

}):{
'name':_0x440f5f['name'],'value':_0x1abffc['replace'](_0x30798b,'\x0d\x0a')
};

})['get']();

}
});
var _0x3e805c=/%20/g,_0x385efd=/#.*$/,_0x317203=/([?&])_=[^&]*/,_0x52d665=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x4db0b7=/^(?:GET|HEAD)$/,_0x30a84e=/^\/\//,_0x5243ee={

},_0xd19f60={

},_0x32eff0='*/'['concat']('*'),_0xba6f70=_0x2ea86b['createElement']('a');
_0xba6f70['href']=_0x3944d9['href'];
_0x37f24d['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x3944d9['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x3944d9['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x32eff0,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x37f24d['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x516c28,_0x40dfe8){
return _0x40dfe8?_0x83a312(_0x83a312(_0x516c28,_0x37f24d['ajaxSettings']),_0x40dfe8):_0x83a312(_0x37f24d['ajaxSettings'],_0x516c28);

},'ajaxPrefilter':_0x27ab15(_0x5243ee),'ajaxTransport':_0x27ab15(_0xd19f60),'ajax':function(_0x2cbdee,_0x7cd52e){
function _0xa95663(_0x2abfc3,_0x32fdbb,_0x4250a4,_0x5ff843){
var _0x501354,_0x21006d,_0x458006,_0x57afe9,_0x480341=_0x32fdbb;
if(!_0x354c2){
_0x354c2=!0x0;
_0x5b975a&&_0x85c222['clearTimeout'](_0x5b975a);
_0x48aaca=void 0x0;
_0x1bb570=_0x5ff843||'';
_0xcacc1c['readyState']=0x0<_0x2abfc3?0x4:0x0;
_0x5ff843=0xc8<=_0x2abfc3&&0x12c>_0x2abfc3||0x130===_0x2abfc3;
if(_0x4250a4){
_0x458006=_0x359e9e;
for(var _0x94c32e=_0xcacc1c,_0x336302,_0x1e61a8,_0x1ac98f,_0x229a19,_0x1d8583=_0x458006['contents'],_0x4a2246=_0x458006['dataTypes'];
'*'===_0x4a2246[0x0];
)_0x4a2246['shift'](),void 0x0===_0x336302&&(_0x336302=_0x458006['mimeType']||_0x94c32e['getResponseHeader']('Content-Type'));
if(_0x336302)for(_0x1e61a8 in _0x1d8583)if(_0x1d8583[_0x1e61a8]&&_0x1d8583[_0x1e61a8]['test'](_0x336302)){
_0x4a2246['unshift'](_0x1e61a8);
break;

}if(_0x4a2246[0x0]in _0x4250a4)_0x1ac98f=_0x4a2246[0x0];
else{
for(_0x1e61a8 in _0x4250a4){
if(!_0x4a2246[0x0]||_0x458006['converters'][_0x1e61a8+'\x20'+_0x4a2246[0x0]]){
_0x1ac98f=_0x1e61a8;
break;

}_0x229a19||(_0x229a19=_0x1e61a8);

}_0x1ac98f=_0x1ac98f||_0x229a19;

}_0x458006=_0x4250a4=_0x1ac98f?(_0x1ac98f!==_0x4a2246[0x0]&&_0x4a2246['unshift'](_0x1ac98f),_0x4250a4[_0x1ac98f]):void 0x0;

}var _0x29bd8b;
_0x5cb703:{
_0x4250a4=_0x359e9e;
_0x336302=_0x458006;
_0x1e61a8=_0xcacc1c;
_0x1ac98f=_0x5ff843;
var _0x3bd92f,_0x377fca,_0x186263;
_0x458006={

};
_0x94c32e=_0x4250a4['dataTypes']['slice']();
if(_0x94c32e[0x1])for(_0x3bd92f in _0x4250a4['converters'])_0x458006[_0x3bd92f['toLowerCase']()]=_0x4250a4['converters'][_0x3bd92f];
for(_0x229a19=_0x94c32e['shift']();
_0x229a19;
)if(_0x4250a4['responseFields'][_0x229a19]&&(_0x1e61a8[_0x4250a4['responseFields'][_0x229a19]]=_0x336302),!_0x186263&&_0x1ac98f&&_0x4250a4['dataFilter']&&(_0x336302=_0x4250a4['dataFilter'](_0x336302,_0x4250a4['dataType'])),_0x186263=_0x229a19,_0x229a19=_0x94c32e['shift']())if('*'===_0x229a19)_0x229a19=_0x186263;
else if('*'!==_0x186263&&_0x186263!==_0x229a19){
if(_0x3bd92f=_0x458006[_0x186263+'\x20'+_0x229a19]||_0x458006['*\x20'+_0x229a19],!_0x3bd92f)for(_0x29bd8b in _0x458006)if(_0x377fca=_0x29bd8b['split']('\x20'),_0x377fca[0x1]===_0x229a19&&(_0x3bd92f=_0x458006[_0x186263+'\x20'+_0x377fca[0x0]]||_0x458006['*\x20'+_0x377fca[0x0]])){
!0x0===_0x3bd92f?_0x3bd92f=_0x458006[_0x29bd8b]:!0x0!==_0x458006[_0x29bd8b]&&(_0x229a19=_0x377fca[0x0],_0x94c32e['unshift'](_0x377fca[0x1]));
break;

}if(!0x0!==_0x3bd92f)if(_0x3bd92f&&_0x4250a4['throws'])_0x336302=_0x3bd92f(_0x336302);
else try{
_0x336302=_0x3bd92f(_0x336302);

}catch(_0x4cb37f){
_0x29bd8b={
'state':'parsererror','error':_0x3bd92f?_0x4cb37f:'No\x20conversion\x20from\x20'+_0x186263+'\x20to\x20'+_0x229a19
};
break _0x5cb703;

}
}_0x29bd8b={
'state':'success','data':_0x336302
};

}_0x458006=_0x29bd8b;
_0x5ff843?(_0x359e9e['ifModified']&&(_0x57afe9=_0xcacc1c['getResponseHeader']('Last-Modified'),_0x57afe9&&(_0x37f24d['lastModified'][_0x4d9ccf]=_0x57afe9),_0x57afe9=_0xcacc1c['getResponseHeader']('etag'),_0x57afe9&&(_0x37f24d['etag'][_0x4d9ccf]=_0x57afe9)),0xcc===_0x2abfc3||'HEAD'===_0x359e9e['type']?_0x480341='nocontent':0x130===_0x2abfc3?_0x480341='notmodified':(_0x480341=_0x458006['state'],_0x501354=_0x458006['data'],_0x21006d=_0x458006['error'],_0x5ff843=!_0x21006d)):(_0x21006d=_0x480341,!_0x2abfc3&&_0x480341||(_0x480341='error',0x0>_0x2abfc3&&(_0x2abfc3=0x0)));
_0xcacc1c['status']=_0x2abfc3;
_0xcacc1c['statusText']=(_0x32fdbb||_0x480341)+'';
_0x5ff843?_0x2340f8['resolveWith'](_0x75adc8,[_0x501354,_0x480341,_0xcacc1c]):_0x2340f8['rejectWith'](_0x75adc8,[_0xcacc1c,_0x480341,_0x21006d]);
_0xcacc1c['statusCode'](_0x5f4429);
_0x5f4429=void 0x0;
_0x1f06cf&&_0x376f9e['trigger'](_0x5ff843?'ajaxSuccess':'ajaxError',[_0xcacc1c,_0x359e9e,_0x5ff843?_0x501354:_0x21006d]);
_0x1488ae['fireWith'](_0x75adc8,[_0xcacc1c,_0x480341]);
_0x1f06cf&&(_0x376f9e['trigger']('ajaxComplete',[_0xcacc1c,_0x359e9e]),--_0x37f24d['active']||_0x37f24d['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x2cbdee&&(_0x7cd52e=_0x2cbdee,_0x2cbdee=void 0x0);
_0x7cd52e=_0x7cd52e||{

};
var _0x48aaca,_0x4d9ccf,_0x1bb570,_0x55165c,_0x5b975a,_0x1e767e,_0x354c2,_0x1f06cf,_0x5146cc,_0x508e4c,_0x359e9e=_0x37f24d['ajaxSetup']({

},_0x7cd52e),_0x75adc8=_0x359e9e['context']||_0x359e9e,_0x376f9e=_0x359e9e['context']&&(_0x75adc8['nodeType']||_0x75adc8['jquery'])?_0x37f24d(_0x75adc8):_0x37f24d['event'],_0x2340f8=_0x37f24d['Deferred'](),_0x1488ae=_0x37f24d['Callbacks']('once\x20memory'),_0x5f4429=_0x359e9e['statusCode']||{

},_0x38bbed={

},_0x498c59={

},_0x252ef4='canceled',_0xcacc1c={
'readyState':0x0,'getResponseHeader':function(_0x41ae10){
var _0x2d521d;
if(_0x354c2){
if(!_0x55165c)for(_0x55165c={

};
_0x2d521d=_0x52d665['exec'](_0x1bb570);
)_0x55165c[_0x2d521d[0x1]['toLowerCase']()]=_0x2d521d[0x2];
_0x2d521d=_0x55165c[_0x41ae10['toLowerCase']()];

}return null==_0x2d521d?null:_0x2d521d;

},'getAllResponseHeaders':function(){
return _0x354c2?_0x1bb570:null;

},'setRequestHeader':function(_0x301874,_0x158670){
return null==_0x354c2&&(_0x301874=_0x498c59[_0x301874['toLowerCase']()]=_0x498c59[_0x301874['toLowerCase']()]||_0x301874,_0x38bbed[_0x301874]=_0x158670),this;

},'overrideMimeType':function(_0x24eb27){
return null==_0x354c2&&(_0x359e9e['mimeType']=_0x24eb27),this;

},'statusCode':function(_0x527587){
var _0x535d88;
if(_0x527587)if(_0x354c2)_0xcacc1c['always'](_0x527587[_0xcacc1c['status']]);
else for(_0x535d88 in _0x527587)_0x5f4429[_0x535d88]=[_0x5f4429[_0x535d88],_0x527587[_0x535d88]];
return this;

},'abort':function(_0x3a4083){
_0x3a4083=_0x3a4083||_0x252ef4;
return _0x48aaca&&_0x48aaca['abort'](_0x3a4083),_0xa95663(0x0,_0x3a4083),this;

}
};
if(_0x2340f8['promise'](_0xcacc1c),_0x359e9e['url']=((_0x2cbdee||_0x359e9e['url']||_0x3944d9['href'])+'')['replace'](_0x30a84e,_0x3944d9['protocol']+'//'),_0x359e9e['type']=_0x7cd52e['method']||_0x7cd52e['type']||_0x359e9e['method']||_0x359e9e['type'],_0x359e9e['dataTypes']=(_0x359e9e['dataType']||'*')['toLowerCase']()['match'](_0x2b9911)||[''],null==_0x359e9e['crossDomain']){
_0x1e767e=_0x2ea86b['createElement']('a');
try{
_0x1e767e['href']=_0x359e9e['url'],_0x1e767e['href']=_0x1e767e['href'],_0x359e9e['crossDomain']=_0xba6f70['protocol']+'//'+_0xba6f70['host']!=_0x1e767e['protocol']+'//'+_0x1e767e['host'];

}catch(_0x5d4492){
_0x359e9e['crossDomain']=!0x0;

}
}if(_0x359e9e['data']&&_0x359e9e['processData']&&'string'!=typeof _0x359e9e['data']&&(_0x359e9e['data']=_0x37f24d['param'](_0x359e9e['data'],_0x359e9e['traditional'])),_0x29fb53(_0x5243ee,_0x359e9e,_0x7cd52e,_0xcacc1c),_0x354c2)return _0xcacc1c;
(_0x1f06cf=_0x37f24d['event']&&_0x359e9e['global'])&&0x0===_0x37f24d['active']++&&_0x37f24d['event']['trigger']('ajaxStart');
_0x359e9e['type']=_0x359e9e['type']['toUpperCase']();
_0x359e9e['hasContent']=!_0x4db0b7['test'](_0x359e9e['type']);
_0x4d9ccf=_0x359e9e['url']['replace'](_0x385efd,'');
_0x359e9e['hasContent']?_0x359e9e['data']&&_0x359e9e['processData']&&0x0===(_0x359e9e['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x359e9e['data']=_0x359e9e['data']['replace'](_0x3e805c,'+')):(_0x508e4c=_0x359e9e['url']['slice'](_0x4d9ccf['length']),_0x359e9e['data']&&(_0x4d9ccf+=(_0x2b7302['test'](_0x4d9ccf)?'&':'?')+_0x359e9e['data'],delete _0x359e9e['data']),!0x1===_0x359e9e['cache']&&(_0x4d9ccf=_0x4d9ccf['replace'](_0x317203,'$1'),_0x508e4c=(_0x2b7302['test'](_0x4d9ccf)?'&':'?')+'_='+_0xcb60ae++ +_0x508e4c),_0x359e9e['url']=_0x4d9ccf+_0x508e4c);
_0x359e9e['ifModified']&&(_0x37f24d['lastModified'][_0x4d9ccf]&&_0xcacc1c['setRequestHeader']('If-Modified-Since',_0x37f24d['lastModified'][_0x4d9ccf]),_0x37f24d['etag'][_0x4d9ccf]&&_0xcacc1c['setRequestHeader']('If-None-Match',_0x37f24d['etag'][_0x4d9ccf]));
(_0x359e9e['data']&&_0x359e9e['hasContent']&&!0x1!==_0x359e9e['contentType']||_0x7cd52e['contentType'])&&_0xcacc1c['setRequestHeader']('Content-Type',_0x359e9e['contentType']);
_0xcacc1c['setRequestHeader']('Accept',_0x359e9e['dataTypes'][0x0]&&_0x359e9e['accepts'][_0x359e9e['dataTypes'][0x0]]?_0x359e9e['accepts'][_0x359e9e['dataTypes'][0x0]]+('*'!==_0x359e9e['dataTypes'][0x0]?',\x20'+_0x32eff0+';
\x20q=0.01':''):_0x359e9e['accepts']['*']);
for(_0x5146cc in _0x359e9e['headers'])_0xcacc1c['setRequestHeader'](_0x5146cc,_0x359e9e['headers'][_0x5146cc]);
if(_0x359e9e['beforeSend']&&(!0x1===_0x359e9e['beforeSend']['call'](_0x75adc8,_0xcacc1c,_0x359e9e)||_0x354c2))return _0xcacc1c['abort']();
if(_0x252ef4='abort',_0x1488ae['add'](_0x359e9e['complete']),_0xcacc1c['done'](_0x359e9e['success']),_0xcacc1c['fail'](_0x359e9e['error']),_0x48aaca=_0x29fb53(_0xd19f60,_0x359e9e,_0x7cd52e,_0xcacc1c)){
if(_0xcacc1c['readyState']=0x1,_0x1f06cf&&_0x376f9e['trigger']('ajaxSend',[_0xcacc1c,_0x359e9e]),_0x354c2)return _0xcacc1c;
_0x359e9e['async']&&0x0<_0x359e9e['timeout']&&(_0x5b975a=_0x85c222['setTimeout'](function(){
_0xcacc1c['abort']('timeout');

},_0x359e9e['timeout']));
try{
_0x354c2=!0x1,_0x48aaca['send'](_0x38bbed,_0xa95663);

}catch(_0x5e31cc){
if(_0x354c2)throw _0x5e31cc;
_0xa95663(-0x1,_0x5e31cc);

}
}else _0xa95663(-0x1,'No\x20Transport');
return _0xcacc1c;

},'getJSON':function(_0x88dd0,_0x45d2bf,_0x19112d){
return _0x37f24d['get'](_0x88dd0,_0x45d2bf,_0x19112d,'json');

},'getScript':function(_0x57af14,_0x33eed6){
return _0x37f24d['get'](_0x57af14,void 0x0,_0x33eed6,'script');

}
});
_0x37f24d['each'](['get','post'],function(_0x5f5a2b,_0x435d30){
_0x37f24d[_0x435d30]=function(_0x3acee3,_0x537862,_0x3cfb32,_0x3fd719){
return _0x37f24d['isFunction'](_0x537862)&&(_0x3fd719=_0x3fd719||_0x3cfb32,_0x3cfb32=_0x537862,_0x537862=void 0x0),_0x37f24d['ajax'](_0x37f24d['extend']({
'url':_0x3acee3,'type':_0x435d30,'dataType':_0x3fd719,'data':_0x537862,'success':_0x3cfb32
},_0x37f24d['isPlainObject'](_0x3acee3)&&_0x3acee3));

};

});
_0x37f24d['_evalUrl']=function(_0x143c82){
return _0x37f24d['ajax']({
'url':_0x143c82,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x37f24d['fn']['extend']({
'wrapAll':function(_0x4c88e4){
var _0x393f33;
return this[0x0]&&(_0x37f24d['isFunction'](_0x4c88e4)&&(_0x4c88e4=_0x4c88e4['call'](this[0x0])),_0x393f33=_0x37f24d(_0x4c88e4,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x393f33['insertBefore'](this[0x0]),_0x393f33['map'](function(){
for(var _0x26d08b=this;
_0x26d08b['firstElementChild'];
)_0x26d08b=_0x26d08b['firstElementChild'];
return _0x26d08b;

})['append'](this)),this;

},'wrapInner':function(_0x1318d){
return _0x37f24d['isFunction'](_0x1318d)?this['each'](function(_0x236c42){
_0x37f24d(this)['wrapInner'](_0x1318d['call'](this,_0x236c42));

}):this['each'](function(){
var _0x470d3b=_0x37f24d(this),_0x45557b=_0x470d3b['contents']();
_0x45557b['length']?_0x45557b['wrapAll'](_0x1318d):_0x470d3b['append'](_0x1318d);

});

},'wrap':function(_0x294bd4){
var _0x259113=_0x37f24d['isFunction'](_0x294bd4);
return this['each'](function(_0x129f39){
_0x37f24d(this)['wrapAll'](_0x259113?_0x294bd4['call'](this,_0x129f39):_0x294bd4);

});

},'unwrap':function(_0x10d348){
return this['parent'](_0x10d348)['not']('body')['each'](function(){
_0x37f24d(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x37f24d['expr']['pseudos']['hidden']=function(_0x12e78f){
return!_0x37f24d['expr']['pseudos']['visible'](_0x12e78f);

};
_0x37f24d['expr']['pseudos']['visible']=function(_0x4ab607){
return!(!_0x4ab607['offsetWidth']&&!_0x4ab607['offsetHeight']&&!_0x4ab607['getClientRects']()['length']);

};
_0x37f24d['ajaxSettings']['xhr']=function(){
try{
return new _0x85c222['XMLHttpRequest']();

}catch(_0x3622e5){

}
};
var _0xf91980={
'0':0xc8,1223:0xcc
},_0x1d8309=_0x37f24d['ajaxSettings']['xhr']();
_0x4a2742['cors']=!!_0x1d8309&&'withCredentials'in _0x1d8309;
_0x4a2742['ajax']=_0x1d8309=!!_0x1d8309;
_0x37f24d['ajaxTransport'](function(_0x5429b0){
var _0x46971e,_0x4adcca;
if(_0x4a2742['cors']||_0x1d8309&&!_0x5429b0['crossDomain'])return{
'send':function(_0x1b36bd,_0xd650e1){
var _0x37b79d,_0xd7f7cf=_0x5429b0['xhr']();
if(_0xd7f7cf['open'](_0x5429b0['type'],_0x5429b0['url'],_0x5429b0['async'],_0x5429b0['username'],_0x5429b0['password']),_0x5429b0['xhrFields'])for(_0x37b79d in _0x5429b0['xhrFields'])_0xd7f7cf[_0x37b79d]=_0x5429b0['xhrFields'][_0x37b79d];
_0x5429b0['mimeType']&&_0xd7f7cf['overrideMimeType']&&_0xd7f7cf['overrideMimeType'](_0x5429b0['mimeType']);
_0x5429b0['crossDomain']||_0x1b36bd['X-Requested-With']||(_0x1b36bd['X-Requested-With']='XMLHttpRequest');
for(_0x37b79d in _0x1b36bd)_0xd7f7cf['setRequestHeader'](_0x37b79d,_0x1b36bd[_0x37b79d]);
_0x46971e=function(_0x4c981e){
return function(){
_0x46971e&&(_0x46971e=_0x4adcca=_0xd7f7cf['onload']=_0xd7f7cf['onerror']=_0xd7f7cf['onabort']=_0xd7f7cf['onreadystatechange']=null,'abort'===_0x4c981e?_0xd7f7cf['abort']():'error'===_0x4c981e?'number'!=typeof _0xd7f7cf['status']?_0xd650e1(0x0,'error'):_0xd650e1(_0xd7f7cf['status'],_0xd7f7cf['statusText']):_0xd650e1(_0xf91980[_0xd7f7cf['status']]||_0xd7f7cf['status'],_0xd7f7cf['statusText'],'text'!==(_0xd7f7cf['responseType']||'text')||'string'!=typeof _0xd7f7cf['responseText']?{
'binary':_0xd7f7cf['response']
}:{
'text':_0xd7f7cf['responseText']
},_0xd7f7cf['getAllResponseHeaders']()));

};

};
_0xd7f7cf['onload']=_0x46971e();
_0x4adcca=_0xd7f7cf['onerror']=_0x46971e('error');
void 0x0!==_0xd7f7cf['onabort']?_0xd7f7cf['onabort']=_0x4adcca:_0xd7f7cf['onreadystatechange']=function(){
0x4===_0xd7f7cf['readyState']&&_0x85c222['setTimeout'](function(){
_0x46971e&&_0x4adcca();

});

};
_0x46971e=_0x46971e('abort');
try{
_0xd7f7cf['send'](_0x5429b0['hasContent']&&_0x5429b0['data']||null);

}catch(_0x251abc){
if(_0x46971e)throw _0x251abc;

}
},'abort':function(){
_0x46971e&&_0x46971e();

}
};

});
_0x37f24d['ajaxPrefilter'](function(_0x56a2d5){
_0x56a2d5['crossDomain']&&(_0x56a2d5['contents']['script']=!0x1);

});
_0x37f24d['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x29db5b){
return _0x37f24d['globalEval'](_0x29db5b),_0x29db5b;

}
}
});
_0x37f24d['ajaxPrefilter']('script',function(_0x17d131){
void 0x0===_0x17d131['cache']&&(_0x17d131['cache']=!0x1);
_0x17d131['crossDomain']&&(_0x17d131['type']='GET');

});
_0x37f24d['ajaxTransport']('script',function(_0x266537){
if(_0x266537['crossDomain']){
var _0x1d09dd,_0x8d17fa;
return{
'send':function(_0x1bf51c,_0x5f0ad2){
_0x1d09dd=_0x37f24d('<script>')['prop']({
'charset':_0x266537['scriptCharset'],'src':_0x266537['url']
})['on']('load\x20error',_0x8d17fa=function(_0x1cf75b){
_0x1d09dd['remove']();
_0x8d17fa=null;
_0x1cf75b&&_0x5f0ad2('error'===_0x1cf75b['type']?0x194:0xc8,_0x1cf75b['type']);

});
_0x2ea86b['head']['appendChild'](_0x1d09dd[0x0]);

},'abort':function(){
_0x8d17fa&&_0x8d17fa();

}
};

}
});
var _0x6b6d97=[],_0xe2ab2d=/(=)\?(?=&|$)|\?\?/;
_0x37f24d['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x210c96=_0x6b6d97['pop']()||_0x37f24d['expando']+'_'+_0xcb60ae++;
return this[_0x210c96]=!0x0,_0x210c96;

}
});
_0x37f24d['ajaxPrefilter']('json\x20jsonp',function(_0x549946,_0x56a713,_0x535603){
var _0x5a71af,_0x4a54f1,_0x3aa3be,_0xc276b6=!0x1!==_0x549946['jsonp']&&(_0xe2ab2d['test'](_0x549946['url'])?'url':'string'==typeof _0x549946['data']&&0x0===(_0x549946['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0xe2ab2d['test'](_0x549946['data'])&&'data');
if(_0xc276b6||'jsonp'===_0x549946['dataTypes'][0x0])return _0x5a71af=_0x549946['jsonpCallback']=_0x37f24d['isFunction'](_0x549946['jsonpCallback'])?_0x549946['jsonpCallback']():_0x549946['jsonpCallback'],_0xc276b6?_0x549946[_0xc276b6]=_0x549946[_0xc276b6]['replace'](_0xe2ab2d,'$1'+_0x5a71af):!0x1!==_0x549946['jsonp']&&(_0x549946['url']+=(_0x2b7302['test'](_0x549946['url'])?'&':'?')+_0x549946['jsonp']+'='+_0x5a71af),_0x549946['converters']['script\x20json']=function(){
return _0x3aa3be||_0x37f24d['error'](_0x5a71af+'\x20was\x20not\x20called'),_0x3aa3be[0x0];

},_0x549946['dataTypes'][0x0]='json',_0x4a54f1=_0x85c222[_0x5a71af],_0x85c222[_0x5a71af]=function(){
_0x3aa3be=arguments;

},_0x535603['always'](function(){
void 0x0===_0x4a54f1?_0x37f24d(_0x85c222)['removeProp'](_0x5a71af):_0x85c222[_0x5a71af]=_0x4a54f1;
_0x549946[_0x5a71af]&&(_0x549946['jsonpCallback']=_0x56a713['jsonpCallback'],_0x6b6d97['push'](_0x5a71af));
_0x3aa3be&&_0x37f24d['isFunction'](_0x4a54f1)&&_0x4a54f1(_0x3aa3be[0x0]);
_0x3aa3be=_0x4a54f1=void 0x0;

}),'script';

});
var _0x464736=_0x4a2742,_0xdbaf3,_0x4ac8ab=_0x2ea86b['implementation']['createHTMLDocument']('')['body'];
_0xdbaf3=(_0x4ac8ab['innerHTML']='<form></form><form></form>',0x2===_0x4ac8ab['childNodes']['length']);
_0x464736['createHTMLDocument']=_0xdbaf3;
_0x37f24d['parseHTML']=function(_0x168223,_0x537214,_0x38b6ed){
if('string'!=typeof _0x168223)return[];
'boolean'==typeof _0x537214&&(_0x38b6ed=_0x537214,_0x537214=!0x1);
var _0x1e9524,_0x4639b5,_0x4a3620;
return _0x537214||(_0x4a2742['createHTMLDocument']?(_0x537214=_0x2ea86b['implementation']['createHTMLDocument'](''),_0x1e9524=_0x537214['createElement']('base'),_0x1e9524['href']=_0x2ea86b['location']['href'],_0x537214['head']['appendChild'](_0x1e9524)):_0x537214=_0x2ea86b),_0x4639b5=_0x48538c['exec'](_0x168223),_0x4a3620=!_0x38b6ed&&[],_0x4639b5?[_0x537214['createElement'](_0x4639b5[0x1])]:(_0x4639b5=_0x579b8e([_0x168223],_0x537214,_0x4a3620),_0x4a3620&&_0x4a3620['length']&&_0x37f24d(_0x4a3620)['remove'](),_0x37f24d['merge']([],_0x4639b5['childNodes']));

};
_0x37f24d['fn']['load']=function(_0x2b6440,_0xf8b9db,_0x52b92b){
var _0x5e80f0,_0x17b88e,_0x2be666,_0x2e4999=this,_0x54a97f=_0x2b6440['indexOf']('\x20');
return-0x1<_0x54a97f&&(_0x5e80f0=_0x25acd9(_0x2b6440['slice'](_0x54a97f)),_0x2b6440=_0x2b6440['slice'](0x0,_0x54a97f)),_0x37f24d['isFunction'](_0xf8b9db)?(_0x52b92b=_0xf8b9db,_0xf8b9db=void 0x0):_0xf8b9db&&'object'==typeof _0xf8b9db&&(_0x17b88e='POST'),0x0<_0x2e4999['length']&&_0x37f24d['ajax']({
'url':_0x2b6440,'type':_0x17b88e||'GET','dataType':'html','data':_0xf8b9db
})['done'](function(_0x13ce4b){
_0x2be666=arguments;
_0x2e4999['html'](_0x5e80f0?_0x37f24d('<div>')['append'](_0x37f24d['parseHTML'](_0x13ce4b))['find'](_0x5e80f0):_0x13ce4b);

})['always'](_0x52b92b&&function(_0x3e4e71,_0x1a8663){
_0x2e4999['each'](function(){
_0x52b92b['apply'](this,_0x2be666||[_0x3e4e71['responseText'],_0x1a8663,_0x3e4e71]);

});

}),this;

};
_0x37f24d['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x446d13,_0xeefd25){
_0x37f24d['fn'][_0xeefd25]=function(_0x2a443c){
return this['on'](_0xeefd25,_0x2a443c);

};

});
_0x37f24d['expr']['pseudos']['animated']=function(_0x54bef3){
return _0x37f24d['grep'](_0x37f24d['timers'],function(_0xba5e45){
return _0x54bef3===_0xba5e45['elem'];

})['length'];

};
_0x37f24d['offset']={
'setOffset':function(_0x3dd914,_0x527779,_0xa9a28b){
var _0x1dbef1,_0x242750,_0x5b9e45,_0x2725eb,_0x517023,_0x44049e,_0x4ba79b=_0x37f24d['css'](_0x3dd914,'position'),_0xa01b7d=_0x37f24d(_0x3dd914),_0x502f2b={

};
'static'===_0x4ba79b&&(_0x3dd914['style']['position']='relative');
_0x517023=_0xa01b7d['offset']();
_0x5b9e45=_0x37f24d['css'](_0x3dd914,'top');
_0x44049e=_0x37f24d['css'](_0x3dd914,'left');
('absolute'===_0x4ba79b||'fixed'===_0x4ba79b)&&-0x1<(_0x5b9e45+_0x44049e)['indexOf']('auto')?(_0x1dbef1=_0xa01b7d['position'](),_0x2725eb=_0x1dbef1['top'],_0x242750=_0x1dbef1['left']):(_0x2725eb=parseFloat(_0x5b9e45)||0x0,_0x242750=parseFloat(_0x44049e)||0x0);
_0x37f24d['isFunction'](_0x527779)&&(_0x527779=_0x527779['call'](_0x3dd914,_0xa9a28b,_0x37f24d['extend']({

},_0x517023)));
null!=_0x527779['top']&&(_0x502f2b['top']=_0x527779['top']-_0x517023['top']+_0x2725eb);
null!=_0x527779['left']&&(_0x502f2b['left']=_0x527779['left']-_0x517023['left']+_0x242750);
'using'in _0x527779?_0x527779['using']['call'](_0x3dd914,_0x502f2b):_0xa01b7d['css'](_0x502f2b);

}
};
_0x37f24d['fn']['extend']({
'offset':function(_0x397929){
if(arguments['length'])return void 0x0===_0x397929?this:this['each'](function(_0x1d5559){
_0x37f24d['offset']['setOffset'](this,_0x397929,_0x1d5559);

});
var _0x15e16c,_0x1ee9a5,_0x22bf84,_0x2102e0,_0x408e98=this[0x0];
if(_0x408e98)return _0x408e98['getClientRects']()['length']?(_0x22bf84=_0x408e98['getBoundingClientRect'](),_0x15e16c=_0x408e98['ownerDocument'],_0x1ee9a5=_0x15e16c['documentElement'],_0x2102e0=_0x15e16c['defaultView'],{
'top':_0x22bf84['top']+_0x2102e0['pageYOffset']-_0x1ee9a5['clientTop'],'left':_0x22bf84['left']+_0x2102e0['pageXOffset']-_0x1ee9a5['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x1b2188,_0xc6cf86,_0x174952=this[0x0],_0x3a0d2c={
'top':0x0,'left':0x0
};
return'fixed'===_0x37f24d['css'](_0x174952,'position')?_0xc6cf86=_0x174952['getBoundingClientRect']():(_0x1b2188=this['offsetParent'](),_0xc6cf86=this['offset'](),_0xf16414(_0x1b2188[0x0],'html')||(_0x3a0d2c=_0x1b2188['offset']()),_0x3a0d2c={
'top':_0x3a0d2c['top']+_0x37f24d['css'](_0x1b2188[0x0],'borderTopWidth',!0x0),'left':_0x3a0d2c['left']+_0x37f24d['css'](_0x1b2188[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0xc6cf86['top']-_0x3a0d2c['top']-_0x37f24d['css'](_0x174952,'marginTop',!0x0),'left':_0xc6cf86['left']-_0x3a0d2c['left']-_0x37f24d['css'](_0x174952,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x203a7b=this['offsetParent'];
_0x203a7b&&'static'===_0x37f24d['css'](_0x203a7b,'position');
)_0x203a7b=_0x203a7b['offsetParent'];
return _0x203a7b||_0x52abea;

});

}
});
_0x37f24d['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x4587f2,_0x1a6556){
var _0x1a2f00='pageYOffset'===_0x1a6556;
_0x37f24d['fn'][_0x4587f2]=function(_0x212f16){
return _0x3aa30e(this,function(_0x15da58,_0x12ed8c,_0x3f0e2d){
var _0x26cde8;
return _0x37f24d['isWindow'](_0x15da58)?_0x26cde8=_0x15da58:0x9===_0x15da58['nodeType']&&(_0x26cde8=_0x15da58['defaultView']),void 0x0===_0x3f0e2d?_0x26cde8?_0x26cde8[_0x1a6556]:_0x15da58[_0x12ed8c]:void(_0x26cde8?_0x26cde8['scrollTo'](_0x1a2f00?_0x26cde8['pageXOffset']:_0x3f0e2d,_0x1a2f00?_0x3f0e2d:_0x26cde8['pageYOffset']):_0x15da58[_0x12ed8c]=_0x3f0e2d);

},_0x4587f2,_0x212f16,arguments['length']);

};

});
_0x37f24d['each'](['top','left'],function(_0x1c1996,_0x119c76){
_0x37f24d['cssHooks'][_0x119c76]=_0xff8a67(_0x4a2742['pixelPosition'],function(_0x2ea319,_0x14bf01){
if(_0x14bf01)return _0x14bf01=_0x5aed0b(_0x2ea319,_0x119c76),_0x4a841e['test'](_0x14bf01)?_0x37f24d(_0x2ea319)['position']()[_0x119c76]+'px':_0x14bf01;

});

});
_0x37f24d['each']({
'Height':'height','Width':'width'
},function(_0xe32e83,_0xd9558e){
_0x37f24d['each']({
'padding':'inner'+_0xe32e83,'content':_0xd9558e,'':'outer'+_0xe32e83
},function(_0xd87b18,_0xe194d6){
_0x37f24d['fn'][_0xe194d6]=function(_0x56751c,_0x5d8741){
var _0x3f60b9=arguments['length']&&(_0xd87b18||'boolean'!=typeof _0x56751c),_0x5b1d5f=_0xd87b18||(!0x0===_0x56751c||!0x0===_0x5d8741?'margin':'border');
return _0x3aa30e(this,function(_0x236c61,_0x2d626e,_0x1ed338){
var _0x2748a0;
return _0x37f24d['isWindow'](_0x236c61)?0x0===_0xe194d6['indexOf']('outer')?_0x236c61['inner'+_0xe32e83]:_0x236c61['document']['documentElement']['client'+_0xe32e83]:0x9===_0x236c61['nodeType']?(_0x2748a0=_0x236c61['documentElement'],Math['max'](_0x236c61['body']['scroll'+_0xe32e83],_0x2748a0['scroll'+_0xe32e83],_0x236c61['body']['offset'+_0xe32e83],_0x2748a0['offset'+_0xe32e83],_0x2748a0['client'+_0xe32e83])):void 0x0===_0x1ed338?_0x37f24d['css'](_0x236c61,_0x2d626e,_0x5b1d5f):_0x37f24d['style'](_0x236c61,_0x2d626e,_0x1ed338,_0x5b1d5f);

},_0xd9558e,_0x3f60b9?_0x56751c:void 0x0,_0x3f60b9);

};

});

});
_0x37f24d['fn']['extend']({
'bind':function(_0x35b0ae,_0x48b1b7,_0x1c5e9b){
return this['on'](_0x35b0ae,null,_0x48b1b7,_0x1c5e9b);

},'unbind':function(_0xd5ccf3,_0x41aade){
return this['off'](_0xd5ccf3,null,_0x41aade);

},'delegate':function(_0x1a2e91,_0x1356b2,_0x128292,_0x1d422f){
return this['on'](_0x1356b2,_0x1a2e91,_0x128292,_0x1d422f);

},'undelegate':function(_0x3c589c,_0x385b48,_0x4bcef6){
return 0x1===arguments['length']?this['off'](_0x3c589c,'**'):this['off'](_0x385b48,_0x3c589c||'**',_0x4bcef6);

}
});
_0x37f24d['holdReady']=function(_0x5bf135){
_0x5bf135?_0x37f24d['readyWait']++:_0x37f24d['ready'](!0x0);

};
_0x37f24d['isArray']=Array['isArray'];
_0x37f24d['parseJSON']=JSON['parse'];
_0x37f24d['nodeName']=_0xf16414;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x37f24d;

});
var _0x57e6d2=_0x85c222['jQuery'],_0x535e5a=_0x85c222['$'];
return _0x37f24d['noConflict']=function(_0x2de555){
return _0x85c222['$']===_0x37f24d&&(_0x85c222['$']=_0x535e5a),_0x2de555&&_0x85c222['jQuery']===_0x37f24d&&(_0x85c222['jQuery']=_0x57e6d2),_0x37f24d;

},_0x5beb9a||(_0x85c222['jQuery']=_0x85c222['$']=_0x37f24d),_0x37f24d;

});
function getInternetExplorerVersion(){
var _0x33ba6c=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x33ba6c=parseFloat(RegExp['$1']));
return _0x33ba6c;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x557ae7){
for(var _0x1e07fe=window['location']['search']['substring'](0x1)['split']('&'),_0x365ee2=0x0;
_0x365ee2<_0x1e07fe['length'];
_0x365ee2++){
var _0x51aac8=_0x1e07fe[_0x365ee2]['split']('=');
if(decodeURIComponent(_0x51aac8[0x0])==_0x557ae7)return decodeURIComponent(_0x51aac8[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x59907c,_0x454354){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x454354||null;
this['settings']={

};
for(var _0x3e4bb7 in this['defaults'])this['settings'][_0x3e4bb7]=this['defaults'][_0x3e4bb7];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x59907c))for(var _0x47ec55 in _0x59907c)this['settings'][_0x47ec55]=_0x59907c[_0x47ec55];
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
var _0x512222=this,_0x5dd877=this['settings'],_0x8ff678={

},_0x150d4d;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x8ff678=jukebox['Manager']['features']);
if(!0x0===_0x8ff678['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x55ddcb=function(_0x437e5a){
_0x512222['__addToManager'](_0x437e5a);

};
this['context']['addEventListener']('canplaythrough',_0x55ddcb,!0x0);
window['setTimeout'](function(){
_0x512222['context']['removeEventListener']('canplaythrough',_0x55ddcb,!0x0);
_0x55ddcb('timeout');

},_0x5dd877['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x150d4d in this['HTML5API'])this[_0x150d4d]=this['HTML5API'][_0x150d4d];
0x1<_0x8ff678['channels']?!0x0===_0x5dd877['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x5dd877['spritemap'][_0x5dd877['autoplay']]&&this['play'](_0x5dd877['autoplay']):0x1===_0x8ff678['channels']&&void 0x0!==_0x5dd877['spritemap'][_0x5dd877['autoplay']]&&(this['backgroundMusic']=_0x5dd877['spritemap'][_0x5dd877['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x5dd877['autoplay']));
0x1==_0x8ff678['channels']&&!0x0!==_0x5dd877['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x512222['isPlaying']&&(_0x512222['pause'](),_0x512222['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x512222['__wasAutoPaused']&&(_0x512222['resume'](),delete _0x512222['_wasAutoPaused']);

}));

}else if(!0x0===_0x8ff678['flashaudio']){
for(_0x150d4d in this['FLASHAPI'])this[_0x150d4d]=this['FLASHAPI'][_0x150d4d];
_0x8ff678=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x5dd877['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x8ff678);
!0x0===_0x5dd877['autoplay']?this['play'](0x0):_0x5dd877['spritemap'][_0x5dd877['autoplay']]&&this['play'](_0x5dd877['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x87bc3){
var _0x23cb5c,_0x135f47=this['settings']['flashMediaElement'],_0x2d4dd0,_0x58e8d7={
'flashvars':_0x87bc3['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x23cb5c=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x23cb5c);
var _0x5b9128=document['createElement']('object');
_0x5b9128['id']='jukebox-flashstream-'+this['id'];
_0x5b9128['setAttribute']('type','application/x-shockwave-flash');
_0x5b9128['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x5b9128['setAttribute']('width','0');
_0x5b9128['setAttribute']('height','0');
_0x58e8d7['movie']=_0x135f47+'?x='+(Date['now']?Date['now']():+new Date());
_0x58e8d7['flashvars']=_0x87bc3['join']('&amp;
');
for(_0x2d4dd0 in _0x58e8d7)_0x87bc3=document['createElement']('param'),_0x87bc3['setAttribute']('name',_0x2d4dd0),_0x87bc3['setAttribute']('value',_0x58e8d7[_0x2d4dd0]),_0x5b9128['appendChild'](_0x87bc3);
_0x23cb5c['outerHTML']=_0x5b9128['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x23cb5c=document['createElement']('embed');
_0x23cb5c['id']='jukebox-flashstream-'+this['id'];
_0x23cb5c['setAttribute']('type','application/x-shockwave-flash');
_0x23cb5c['setAttribute']('width','100');
_0x23cb5c['setAttribute']('height','100');
_0x58e8d7['play']=!0x1;
_0x58e8d7['loop']=!0x1;
_0x58e8d7['src']=_0x135f47+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x2d4dd0 in _0x58e8d7)_0x23cb5c['setAttribute'](_0x2d4dd0,_0x58e8d7[_0x2d4dd0]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x23cb5c);
this['context']=_0x23cb5c;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x571417=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x571417,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x571417-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x112a7d,_0x4fbc1f){
if(null!==this['isPlaying']&&!0x0!==_0x4fbc1f)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x112a7d,this['id']);
else{
var _0x1026e7=this['settings']['spritemap'],_0x587b3e;
if(void 0x0!==_0x1026e7[_0x112a7d])_0x587b3e=_0x1026e7[_0x112a7d]['start'];
else if('number'===typeof _0x112a7d){
_0x587b3e=_0x112a7d;
for(var _0x6a7ca6 in _0x1026e7)if(_0x587b3e>=_0x1026e7[_0x6a7ca6]['start']&&_0x587b3e<=_0x1026e7[_0x6a7ca6]['end']){
_0x112a7d=_0x6a7ca6;
break;

}
}void 0x0!==_0x587b3e&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x1026e7[_0x112a7d])&&(this['isPlaying']=this['settings']['spritemap'][_0x112a7d],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x587b3e));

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

},'resume':function(_0x16b130){
_0x16b130='number'===typeof _0x16b130?_0x16b130:this['__lastPosition'];
if(null!==_0x16b130)return this['play'](_0x16b130),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x5b53b5){
this['context']['volume']=_0x5b53b5;
return 0.0001>Math['abs'](this['context']['volume']-_0x5b53b5)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x27ff96){
try{
return this['context']['currentTime']=_0x27ff96,!0x0;

}catch(_0x28ea60){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x16845a){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x16845a),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x1bc158){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x1bc158):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x4f81c6){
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
for(var _0x50fed0 in this['defaults'])this['settings'][_0x50fed0]=this['defaults'][_0x50fed0];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x4f81c6))for(var _0x3a5218 in _0x4f81c6)this['settings'][_0x3a5218]=_0x4f81c6[_0x3a5218];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x246c4=window['Audio']&&new Audio();
if(_0x246c4&&_0x246c4['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0xdd92c9=[{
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
}],_0x3bd192,_0x3fdfce,_0x3e145f=0x0,_0x27c8f8=_0xdd92c9['length'];
_0x3e145f<_0x27c8f8;
_0x3e145f++)if(_0x3fdfce=_0xdd92c9[_0x3e145f]['e'],_0xdd92c9[_0x3e145f]['m']['length']&&'object'===typeof _0xdd92c9[_0x3e145f]['m'])for(var _0x14f2ee=0x0,_0xe1b00=_0xdd92c9[_0x3e145f]['m']['length'];
_0x14f2ee<_0xe1b00;
_0x14f2ee++)if(_0x3bd192=_0xdd92c9[_0x3e145f]['m'][_0x14f2ee],''!==_0x246c4['canPlayType'](_0x3bd192)){
this['codecs'][_0x3fdfce]=_0x3bd192;
break;

}else this['codecs'][_0x3fdfce]||(this['codecs'][_0x3fdfce]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x246c4['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x246c4['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x376968){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x4db885){
return this['__players']&&void 0x0!==this['__players'][_0x4db885]?this['__players'][_0x4db885]:null;

},'__getClone':function(_0x29e8ca,_0x30ea3){
for(var _0x14a989 in this['__clones']){
var _0x4df6e5=this['__clones'][_0x14a989];
if(null===_0x4df6e5['isPlaying']&&_0x4df6e5['origin']===_0x29e8ca)return _0x4df6e5;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x30ea3)){
_0x14a989={

};
for(var _0x21fdd7 in _0x30ea3)_0x14a989[_0x21fdd7]=_0x30ea3[_0x21fdd7];
_0x14a989['autoplay']=!0x1;
_0x21fdd7=new jukebox['Player'](_0x14a989,_0x29e8ca);
_0x21fdd7['isClone']=!0x0;
_0x21fdd7['wasReady']=!0x1;
return this['__clones'][_0x21fdd7['id']]=_0x21fdd7;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x22b235=this['__queue'][0x0],_0x1baabe=this['__getPlayerById'](_0x22b235['origin']);
if(null!==_0x1baabe){
var _0x5dd441=this['__getClone'](_0x22b235['origin'],_0x1baabe['settings']);
null!==_0x5dd441&&(!0x0===this['features']['volume']&&(_0x1baabe=this['__players'][_0x22b235['origin']])&&_0x5dd441['setVolume'](_0x1baabe['getVolume']()),this['add'](_0x5dd441),_0x5dd441['play'](_0x22b235['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x5dd441 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x22b235=this['__queue'][0x0],_0x1baabe=this['__getPlayerById'](_0x22b235['origin']),null!==_0x1baabe&&_0x1baabe['play'](_0x22b235['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x22b235=this['__players'][_0x5dd441],_0x1baabe=_0x22b235['getCurrentTime']()||0x0,_0x22b235['isPlaying']&&!0x1===_0x22b235['wasReady']?_0x22b235['wasReady']=_0x22b235['setCurrentTime'](_0x22b235['isPlaying']['start']):_0x22b235['isPlaying']&&!0x0===_0x22b235['wasReady']?_0x1baabe>_0x22b235['isPlaying']['end']&&(!0x0===_0x22b235['isPlaying']['loop']?_0x22b235['play'](_0x22b235['isPlaying']['start'],!0x0):_0x22b235['stop']()):_0x22b235['isClone']&&null===_0x22b235['isPlaying']?this['remove'](_0x22b235):void 0x0!==_0x22b235['backgroundMusic']&&null===_0x22b235['isPlaying']&&_0x1baabe>_0x22b235['backgroundMusic']['end']&&_0x22b235['backgroundHackForiOS']();

},'getPlayableResource':function(_0x2c9905){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x2c9905)&&(_0x2c9905=[_0x2c9905]);
for(var _0x26f7ca=0x0,_0x594fb8=_0x2c9905['length'];
_0x26f7ca<_0x594fb8;
_0x26f7ca++){
var _0xf2f939=_0x2c9905[_0x26f7ca],_0x173915=_0xf2f939['match'](/\.([^\.]*)$/)[0x1];
if(_0x173915&&this['codecs'][_0x173915])return _0xf2f939;

}return null;

},'add':function(_0x300607){
return _0x300607 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x300607['id']]?(this['__playersLength']++,this['__players'][_0x300607['id']]=_0x300607,!0x0):!0x1;

},'remove':function(_0x197dc5){
return _0x197dc5 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x197dc5['id']]?(this['__playersLength']--,delete this['__players'][_0x197dc5['id']],!0x0):!0x1;

},'addToQueue':function(_0x559f3b,_0x965832){
return('string'===typeof _0x559f3b||'number'===typeof _0x559f3b)&&void 0x0!==this['__players'][_0x965832]?(this['__queue']['push']({
'pointer':_0x559f3b,'origin':_0x965832
}),!0x0):!0x1;

}
};
(function(){
var _0x59083d=function(){
this['init']();

};
_0x59083d['prototype']={
'init':function(){
var _0xab9adc=this||_0x3f323b;
_0xab9adc['_counter']=0x3e8;
_0xab9adc['_html5AudioPool']=[];
_0xab9adc['html5PoolSize']=0xa;
_0xab9adc['_codecs']={

};
_0xab9adc['_howls']=[];
_0xab9adc['_muted']=!0x1;
_0xab9adc['_volume']=0x1;
_0xab9adc['_canPlayEvent']='canplaythrough';
_0xab9adc['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0xab9adc['masterGain']=null;
_0xab9adc['noAudio']=!0x1;
_0xab9adc['usingWebAudio']=!0x0;
_0xab9adc['autoSuspend']=!0x1;
_0xab9adc['ctx']=null;
_0xab9adc['autoUnlock']=!0x0;
_0xab9adc['_setup']();
return _0xab9adc;

},'volume':function(_0x84e482){
var _0x3c4625=this||_0x3f323b;
_0x84e482=parseFloat(_0x84e482);
_0x3c4625['ctx']||_0x12798d();
if('undefined'!==typeof _0x84e482&&0x0<=_0x84e482&&0x1>=_0x84e482){
_0x3c4625['_volume']=_0x84e482;
if(_0x3c4625['_muted'])return _0x3c4625;
_0x3c4625['usingWebAudio']&&_0x3c4625['masterGain']['gain']['setValueAtTime'](_0x84e482,_0x3f323b['ctx']['currentTime']);
for(var _0x48fcba=0x0;
_0x48fcba<_0x3c4625['_howls']['length'];
_0x48fcba++)if(!_0x3c4625['_howls'][_0x48fcba]['_webAudio'])for(var _0x4ec4ed=_0x3c4625['_howls'][_0x48fcba]['_getSoundIds'](),_0x1b8810=0x0;
_0x1b8810<_0x4ec4ed['length'];
_0x1b8810++){
var _0x4bdd94=_0x3c4625['_howls'][_0x48fcba]['_soundById'](_0x4ec4ed[_0x1b8810]);
_0x4bdd94&&_0x4bdd94['_node']&&(_0x4bdd94['_node']['volume']=_0x4bdd94['_volume']*_0x84e482);

}return _0x3c4625;

}return _0x3c4625['_volume'];

},'mute':function(_0x22c1cd){
var _0x315754=this||_0x3f323b;
_0x315754['ctx']||_0x12798d();
_0x315754['_muted']=_0x22c1cd;
_0x315754['usingWebAudio']&&_0x315754['masterGain']['gain']['setValueAtTime'](_0x22c1cd?0x0:_0x315754['_volume'],_0x3f323b['ctx']['currentTime']);
for(var _0x1f7de8=0x0;
_0x1f7de8<_0x315754['_howls']['length'];
_0x1f7de8++)if(!_0x315754['_howls'][_0x1f7de8]['_webAudio'])for(var _0x32844d=_0x315754['_howls'][_0x1f7de8]['_getSoundIds'](),_0x5cf1b7=0x0;
_0x5cf1b7<_0x32844d['length'];
_0x5cf1b7++){
var _0x44f226=_0x315754['_howls'][_0x1f7de8]['_soundById'](_0x32844d[_0x5cf1b7]);
_0x44f226&&_0x44f226['_node']&&(_0x44f226['_node']['muted']=_0x22c1cd?!0x0:_0x44f226['_muted']);

}return _0x315754;

},'stop':function(){
for(var _0x18ff31=this||_0x3f323b,_0x4fad29=0x0;
_0x4fad29<_0x18ff31['_howls']['length'];
_0x4fad29++)_0x18ff31['_howls'][_0x4fad29]['stop']();
return _0x18ff31;

},'unload':function(){
for(var _0x2806ca=this||_0x3f323b,_0x325073=_0x2806ca['_howls']['length']-0x1;
0x0<=_0x325073;
_0x325073--)_0x2806ca['_howls'][_0x325073]['unload']();
_0x2806ca['usingWebAudio']&&_0x2806ca['ctx']&&'undefined'!==typeof _0x2806ca['ctx']['close']&&(_0x2806ca['ctx']['close'](),_0x2806ca['ctx']=null,_0x12798d());
return _0x2806ca;

},'codecs':function(_0x5e2cdf){
return(this||_0x3f323b)['_codecs'][_0x5e2cdf['replace'](/^x-/,'')];

},'_setup':function(){
var _0xe7d61d=this||_0x3f323b;
_0xe7d61d['state']=_0xe7d61d['ctx']?_0xe7d61d['ctx']['state']||'suspended':'suspended';
_0xe7d61d['_autoSuspend']();
if(!_0xe7d61d['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x22a573=new Audio();
'undefined'===typeof _0x22a573['oncanplaythrough']&&(_0xe7d61d['_canPlayEvent']='canplay');

}catch(_0x47c438){
_0xe7d61d['noAudio']=!0x0;

}else _0xe7d61d['noAudio']=!0x0;
try{
_0x22a573=new Audio(),_0x22a573['muted']&&(_0xe7d61d['noAudio']=!0x0);

}catch(_0x6b2e56){

}_0xe7d61d['noAudio']||_0xe7d61d['_setupCodecs']();
return _0xe7d61d;

},'_setupCodecs':function(){
var _0x25b803=this||_0x3f323b,_0x4e9765=null;
try{
_0x4e9765='undefined'!==typeof Audio?new Audio():null;

}catch(_0x2ab292){
return _0x25b803;

}if(!_0x4e9765||'function'!==typeof _0x4e9765['canPlayType'])return _0x25b803;
var _0x1b3ae8=_0x4e9765['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x14d129=_0x25b803['_navigator']&&_0x25b803['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x14d129=_0x14d129&&0x21>parseInt(_0x14d129[0x0]['split']('/')[0x1],0xa);
_0x25b803['_codecs']={
'mp3':!(_0x14d129||!_0x1b3ae8&&!_0x4e9765['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x1b3ae8,'opus':!!_0x4e9765['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x4e9765['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x4e9765['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x4e9765['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x4e9765['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x4e9765['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x4e9765['canPlayType']('audio/x-m4a;
')||_0x4e9765['canPlayType']('audio/m4a;
')||_0x4e9765['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x4e9765['canPlayType']('audio/x-m4b;
')||_0x4e9765['canPlayType']('audio/m4b;
')||_0x4e9765['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x4e9765['canPlayType']('audio/x-mp4;
')||_0x4e9765['canPlayType']('audio/mp4;
')||_0x4e9765['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x4e9765['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x4e9765['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x4e9765['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x4e9765['canPlayType']('audio/x-flac;
')||_0x4e9765['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x25b803;

},'_unlockAudio':function(){
var _0x48815f=this||_0x3f323b;
if(!_0x48815f['_audioUnlocked']&&_0x48815f['ctx']){
_0x48815f['_audioUnlocked']=!0x1;
_0x48815f['autoUnlock']=!0x1;
!_0x48815f['_mobileUnloaded']&&0xac44!==_0x48815f['ctx']['sampleRate']&&(_0x48815f['_mobileUnloaded']=!0x0,_0x48815f['unload']());
_0x48815f['_scratchBuffer']=_0x48815f['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x2beb4f=function(){
for(;
_0x48815f['_html5AudioPool']['length']<_0x48815f['html5PoolSize'];
)try{
var _0x1644af=new Audio();
_0x1644af['_unlocked']=!0x0;
_0x48815f['_releaseHtml5Audio'](_0x1644af);

}catch(_0x4b0b84){
_0x48815f['noAudio']=!0x0;
break;

}for(_0x1644af=0x0;
_0x1644af<_0x48815f['_howls']['length'];
_0x1644af++)if(!_0x48815f['_howls'][_0x1644af]['_webAudio'])for(var _0x268a5d=_0x48815f['_howls'][_0x1644af]['_getSoundIds'](),_0x17a407=0x0;
_0x17a407<_0x268a5d['length'];
_0x17a407++){
var _0x30a9dc=_0x48815f['_howls'][_0x1644af]['_soundById'](_0x268a5d[_0x17a407]);
_0x30a9dc&&_0x30a9dc['_node']&&!_0x30a9dc['_node']['_unlocked']&&(_0x30a9dc['_node']['_unlocked']=!0x0,_0x30a9dc['_node']['load']());

}_0x48815f['_autoResume']();
var _0x4d347b=_0x48815f['ctx']['createBufferSource']();
_0x4d347b['buffer']=_0x48815f['_scratchBuffer'];
_0x4d347b['connect'](_0x48815f['ctx']['destination']);
'undefined'===typeof _0x4d347b['start']?_0x4d347b['noteOn'](0x0):_0x4d347b['start'](0x0);
'function'===typeof _0x48815f['ctx']['resume']&&_0x48815f['ctx']['resume']();
_0x4d347b['onended']=function(){
_0x4d347b['disconnect'](0x0);
_0x48815f['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x2beb4f,!0x0);
document['removeEventListener']('touchend',_0x2beb4f,!0x0);
document['removeEventListener']('click',_0x2beb4f,!0x0);
for(var _0x5d4a5c=0x0;
_0x5d4a5c<_0x48815f['_howls']['length'];
_0x5d4a5c++)_0x48815f['_howls'][_0x5d4a5c]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x2beb4f,!0x0);
document['addEventListener']('touchend',_0x2beb4f,!0x0);
document['addEventListener']('click',_0x2beb4f,!0x0);
return _0x48815f;

}
},'_obtainHtml5Audio':function(){
var _0x321b70=this||_0x3f323b;
if(_0x321b70['_html5AudioPool']['length'])return _0x321b70['_html5AudioPool']['pop']();
(_0x321b70=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x321b70 instanceof Promise||'function'===typeof _0x321b70['then'])&&_0x321b70['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x44b533){
var _0x26e247=this||_0x3f323b;
_0x44b533['_unlocked']&&_0x26e247['_html5AudioPool']['push'](_0x44b533);
return _0x26e247;

},'_autoSuspend':function(){
var _0x1492f9=this;
if(_0x1492f9['autoSuspend']&&_0x1492f9['ctx']&&'undefined'!==typeof _0x1492f9['ctx']['suspend']&&_0x3f323b['usingWebAudio']){
for(var _0x910963=0x0;
_0x910963<_0x1492f9['_howls']['length'];
_0x910963++)if(_0x1492f9['_howls'][_0x910963]['_webAudio'])for(var _0x14dcba=0x0;
_0x14dcba<_0x1492f9['_howls'][_0x910963]['_sounds']['length'];
_0x14dcba++)if(!_0x1492f9['_howls'][_0x910963]['_sounds'][_0x14dcba]['_paused'])return _0x1492f9;
_0x1492f9['_suspendTimer']&&clearTimeout(_0x1492f9['_suspendTimer']);
_0x1492f9['_suspendTimer']=setTimeout(function(){
if(_0x1492f9['autoSuspend']){
_0x1492f9['_suspendTimer']=null;
_0x1492f9['state']='suspending';
var _0x531839=function(){
_0x1492f9['state']='suspended';
_0x1492f9['_resumeAfterSuspend']&&(delete _0x1492f9['_resumeAfterSuspend'],_0x1492f9['_autoResume']());

};
_0x1492f9['ctx']['suspend']()['then'](_0x531839,_0x531839);

}
},0x7530);
return _0x1492f9;

}
},'_autoResume':function(){
var _0x1766ea=this;
if(_0x1766ea['ctx']&&'undefined'!==typeof _0x1766ea['ctx']['resume']&&_0x3f323b['usingWebAudio'])return'running'===_0x1766ea['state']&&'interrupted'!==_0x1766ea['ctx']['state']&&_0x1766ea['_suspendTimer']?(clearTimeout(_0x1766ea['_suspendTimer']),_0x1766ea['_suspendTimer']=null):'suspended'===_0x1766ea['state']||'running'===_0x1766ea['state']&&'interrupted'===_0x1766ea['ctx']['state']?(_0x1766ea['ctx']['resume']()['then'](function(){
_0x1766ea['state']='running';
for(var _0x21573d=0x0;
_0x21573d<_0x1766ea['_howls']['length'];
_0x21573d++)_0x1766ea['_howls'][_0x21573d]['_emit']('resume');

}),_0x1766ea['_suspendTimer']&&(clearTimeout(_0x1766ea['_suspendTimer']),_0x1766ea['_suspendTimer']=null)):'suspending'===_0x1766ea['state']&&(_0x1766ea['_resumeAfterSuspend']=!0x0),_0x1766ea;

}
};
var _0x3f323b=new _0x59083d(),_0x53e1ec=function(_0x575746){
!_0x575746['src']||0x0===_0x575746['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x575746);

};
_0x53e1ec['prototype']={
'init':function(_0xe737a1){
var _0x18f723=this;
_0x3f323b['ctx']||_0x12798d();
_0x18f723['_autoplay']=_0xe737a1['autoplay']||!0x1;
_0x18f723['_format']='string'!==typeof _0xe737a1['format']?_0xe737a1['format']:[_0xe737a1['format']];
_0x18f723['_html5']=_0xe737a1['html5']||!0x1;
_0x18f723['_muted']=_0xe737a1['mute']||!0x1;
_0x18f723['_loop']=_0xe737a1['loop']||!0x1;
_0x18f723['_pool']=_0xe737a1['pool']||0x5;
_0x18f723['_preload']='boolean'===typeof _0xe737a1['preload']||'metadata'===_0xe737a1['preload']?_0xe737a1['preload']:!0x0;
_0x18f723['_rate']=_0xe737a1['rate']||0x1;
_0x18f723['_sprite']=_0xe737a1['sprite']||{

};
_0x18f723['_src']='string'!==typeof _0xe737a1['src']?_0xe737a1['src']:[_0xe737a1['src']];
_0x18f723['_volume']=void 0x0!==_0xe737a1['volume']?_0xe737a1['volume']:0x1;
_0x18f723['_xhr']={
'method':_0xe737a1['xhr']&&_0xe737a1['xhr']['method']?_0xe737a1['xhr']['method']:'GET','headers':_0xe737a1['xhr']&&_0xe737a1['xhr']['headers']?_0xe737a1['xhr']['headers']:null,'withCredentials':_0xe737a1['xhr']&&_0xe737a1['xhr']['withCredentials']?_0xe737a1['xhr']['withCredentials']:!0x1
};
_0x18f723['_duration']=0x0;
_0x18f723['_state']='unloaded';
_0x18f723['_sounds']=[];
_0x18f723['_endTimers']={

};
_0x18f723['_queue']=[];
_0x18f723['_playLock']=!0x1;
_0x18f723['_onend']=_0xe737a1['onend']?[{
'fn':_0xe737a1['onend']
}]:[];
_0x18f723['_onfade']=_0xe737a1['onfade']?[{
'fn':_0xe737a1['onfade']
}]:[];
_0x18f723['_onload']=_0xe737a1['onload']?[{
'fn':_0xe737a1['onload']
}]:[];
_0x18f723['_onloaderror']=_0xe737a1['onloaderror']?[{
'fn':_0xe737a1['onloaderror']
}]:[];
_0x18f723['_onplayerror']=_0xe737a1['onplayerror']?[{
'fn':_0xe737a1['onplayerror']
}]:[];
_0x18f723['_onpause']=_0xe737a1['onpause']?[{
'fn':_0xe737a1['onpause']
}]:[];
_0x18f723['_onplay']=_0xe737a1['onplay']?[{
'fn':_0xe737a1['onplay']
}]:[];
_0x18f723['_onstop']=_0xe737a1['onstop']?[{
'fn':_0xe737a1['onstop']
}]:[];
_0x18f723['_onmute']=_0xe737a1['onmute']?[{
'fn':_0xe737a1['onmute']
}]:[];
_0x18f723['_onvolume']=_0xe737a1['onvolume']?[{
'fn':_0xe737a1['onvolume']
}]:[];
_0x18f723['_onrate']=_0xe737a1['onrate']?[{
'fn':_0xe737a1['onrate']
}]:[];
_0x18f723['_onseek']=_0xe737a1['onseek']?[{
'fn':_0xe737a1['onseek']
}]:[];
_0x18f723['_onunlock']=_0xe737a1['onunlock']?[{
'fn':_0xe737a1['onunlock']
}]:[];
_0x18f723['_onresume']=[];
_0x18f723['_webAudio']=_0x3f323b['usingWebAudio']&&!_0x18f723['_html5'];
'undefined'!==typeof _0x3f323b['ctx']&&_0x3f323b['ctx']&&_0x3f323b['autoUnlock']&&_0x3f323b['_unlockAudio']();
_0x3f323b['_howls']['push'](_0x18f723);
_0x18f723['_autoplay']&&_0x18f723['_queue']['push']({
'event':'play','action':function(){
_0x18f723['play']();

}
});
_0x18f723['_preload']&&'none'!==_0x18f723['_preload']&&_0x18f723['load']();
return _0x18f723;

},'load':function(){
var _0x207739=null;
if(_0x3f323b['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x3ccd89=0x0;
_0x3ccd89<this['_src']['length'];
_0x3ccd89++){
var _0x3ffedd,_0x291ecf;
if(this['_format']&&this['_format'][_0x3ccd89])_0x3ffedd=this['_format'][_0x3ccd89];
else{
_0x291ecf=this['_src'][_0x3ccd89];
if('string'!==typeof _0x291ecf){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x3ffedd=/^data:audio\/([^;
,]+);
/i['exec'](_0x291ecf))||(_0x3ffedd=/\.([^.]+)$/['exec'](_0x291ecf['split']('?',0x1)[0x0]));
_0x3ffedd&&(_0x3ffedd=_0x3ffedd[0x1]['toLowerCase']());

}_0x3ffedd||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x3ffedd&&_0x3f323b['codecs'](_0x3ffedd)){
_0x207739=this['_src'][_0x3ccd89];
break;

}
}if(_0x207739){
this['_src']=_0x207739;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x207739['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x3224ed(this);
if(this['_webAudio']){
var _0x129ca1=this,_0x568660=_0x129ca1['_src'];
if(_0x2fe07d[_0x568660])_0x129ca1['_duration']=_0x2fe07d[_0x568660]['duration'],_0x1b81be(_0x129ca1);
else if(/^data:[^;
]+;
base64,/['test'](_0x568660)){
_0x207739=atob(_0x568660['split'](',')[0x1]);
_0x3ccd89=new Uint8Array(_0x207739['length']);
for(_0x3ffedd=0x0;
_0x3ffedd<_0x207739['length'];
++_0x3ffedd)_0x3ccd89[_0x3ffedd]=_0x207739['charCodeAt'](_0x3ffedd);
_0x2694a1(_0x3ccd89['buffer'],_0x129ca1);

}else{
var _0x1cea6c=new XMLHttpRequest();
_0x1cea6c['open'](_0x129ca1['_xhr']['method'],_0x568660,!0x0);
_0x1cea6c['withCredentials']=_0x129ca1['_xhr']['withCredentials'];
_0x1cea6c['responseType']='arraybuffer';
_0x129ca1['_xhr']['headers']&&Object['keys'](_0x129ca1['_xhr']['headers'])['forEach'](function(_0x231464){
_0x1cea6c['setRequestHeader'](_0x231464,_0x129ca1['_xhr']['headers'][_0x231464]);

});
_0x1cea6c['onload']=function(){
var _0xecb981=(_0x1cea6c['status']+'')[0x0];
'0'!==_0xecb981&&'2'!==_0xecb981&&'3'!==_0xecb981?_0x129ca1['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x1cea6c['status']+'.'):_0x2694a1(_0x1cea6c['response'],_0x129ca1);

};
_0x1cea6c['onerror']=function(){
_0x129ca1['_webAudio']&&(_0x129ca1['_html5']=!0x0,_0x129ca1['_webAudio']=!0x1,_0x129ca1['_sounds']=[],delete _0x2fe07d[_0x568660],_0x129ca1['load']());

};
try{
_0x1cea6c['send']();

}catch(_0xa3c9f6){
_0x1cea6c['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x46a867,_0x49a5a1){
var _0x5d68b8=this,_0x5549a5=null;
if('number'===typeof _0x46a867)_0x5549a5=_0x46a867,_0x46a867=null;
else{
if('string'===typeof _0x46a867&&'loaded'===_0x5d68b8['_state']&&!_0x5d68b8['_sprite'][_0x46a867])return null;
if('undefined'===typeof _0x46a867&&(_0x46a867='__default',!_0x5d68b8['_playLock'])){
for(var _0x2ec6d6=0x0,_0x38f7ad=0x0;
_0x38f7ad<_0x5d68b8['_sounds']['length'];
_0x38f7ad++)_0x5d68b8['_sounds'][_0x38f7ad]['_paused']&&!_0x5d68b8['_sounds'][_0x38f7ad]['_ended']&&(_0x2ec6d6++,_0x5549a5=_0x5d68b8['_sounds'][_0x38f7ad]['_id']);
0x1===_0x2ec6d6?_0x46a867=null:_0x5549a5=null;

}
}var _0x4d3366=_0x5549a5?_0x5d68b8['_soundById'](_0x5549a5):_0x5d68b8['_inactiveSound']();
if(!_0x4d3366)return null;
_0x5549a5&&!_0x46a867&&(_0x46a867=_0x4d3366['_sprite']||'__default');
if('loaded'!==_0x5d68b8['_state']){
_0x4d3366['_sprite']=_0x46a867;
_0x4d3366['_ended']=!0x1;
var _0x2adada=_0x4d3366['_id'];
_0x5d68b8['_queue']['push']({
'event':'play','action':function(){
_0x5d68b8['play'](_0x2adada);

}
});
return _0x2adada;

}if(_0x5549a5&&!_0x4d3366['_paused'])return _0x49a5a1||_0x5d68b8['_loadQueue']('play'),_0x4d3366['_id'];
_0x5d68b8['_webAudio']&&_0x3f323b['_autoResume']();
var _0x44b9de=Math['max'](0x0,0x0<_0x4d3366['_seek']?_0x4d3366['_seek']:_0x5d68b8['_sprite'][_0x46a867][0x0]/0x3e8),_0x2dba48=Math['max'](0x0,(_0x5d68b8['_sprite'][_0x46a867][0x0]+_0x5d68b8['_sprite'][_0x46a867][0x1])/0x3e8-_0x44b9de),_0x19c194=0x3e8*_0x2dba48/Math['abs'](_0x4d3366['_rate']),_0x52eff8=_0x5d68b8['_sprite'][_0x46a867][0x0]/0x3e8,_0x5be73a=(_0x5d68b8['_sprite'][_0x46a867][0x0]+_0x5d68b8['_sprite'][_0x46a867][0x1])/0x3e8;
_0x4d3366['_sprite']=_0x46a867;
_0x4d3366['_ended']=!0x1;
var _0x5e79c8=function(){
_0x4d3366['_paused']=!0x1;
_0x4d3366['_seek']=_0x44b9de;
_0x4d3366['_start']=_0x52eff8;
_0x4d3366['_stop']=_0x5be73a;
_0x4d3366['_loop']=!(!_0x4d3366['_loop']&&!_0x5d68b8['_sprite'][_0x46a867][0x2]);

};
if(_0x44b9de>=_0x5be73a)_0x5d68b8['_ended'](_0x4d3366);
else{
var _0x1d306b=_0x4d3366['_node'];
if(_0x5d68b8['_webAudio'])_0x5549a5=function(){
_0x5d68b8['_playLock']=!0x1;
_0x5e79c8();
_0x5d68b8['_refreshBuffer'](_0x4d3366);
_0x1d306b['gain']['setValueAtTime'](_0x4d3366['_muted']||_0x5d68b8['_muted']?0x0:_0x4d3366['_volume'],_0x3f323b['ctx']['currentTime']);
_0x4d3366['_playStart']=_0x3f323b['ctx']['currentTime'];
'undefined'===typeof _0x1d306b['bufferSource']['start']?_0x4d3366['_loop']?_0x1d306b['bufferSource']['noteGrainOn'](0x0,_0x44b9de,0x15180):_0x1d306b['bufferSource']['noteGrainOn'](0x0,_0x44b9de,_0x2dba48):_0x4d3366['_loop']?_0x1d306b['bufferSource']['start'](0x0,_0x44b9de,0x15180):_0x1d306b['bufferSource']['start'](0x0,_0x44b9de,_0x2dba48);
Infinity!==_0x19c194&&(_0x5d68b8['_endTimers'][_0x4d3366['_id']]=setTimeout(_0x5d68b8['_ended']['bind'](_0x5d68b8,_0x4d3366),_0x19c194));
_0x49a5a1||setTimeout(function(){
_0x5d68b8['_emit']('play',_0x4d3366['_id']);
_0x5d68b8['_loadQueue']();

},0x0);

},'running'===_0x3f323b['state']&&'interrupted'!==_0x3f323b['ctx']['state']?_0x5549a5():(_0x5d68b8['_playLock']=!0x0,_0x5d68b8['once']('resume',_0x5549a5),_0x5d68b8['_clearTimer'](_0x4d3366['_id']));
else{
var _0x35637d=function(){
_0x1d306b['currentTime']=_0x44b9de;
_0x1d306b['muted']=_0x4d3366['_muted']||_0x5d68b8['_muted']||_0x3f323b['_muted']||_0x1d306b['muted'];
_0x1d306b['volume']=_0x4d3366['_volume']*_0x3f323b['volume']();
_0x1d306b['playbackRate']=_0x4d3366['_rate'];
try{
var _0x5113c4=_0x1d306b['play']();
_0x5113c4&&'undefined'!==typeof Promise&&(_0x5113c4 instanceof Promise||'function'===typeof _0x5113c4['then'])?(_0x5d68b8['_playLock']=!0x0,_0x5e79c8(),_0x5113c4['then'](function(){
_0x5d68b8['_playLock']=!0x1;
_0x1d306b['_unlocked']=!0x0;
_0x49a5a1||(_0x5d68b8['_emit']('play',_0x4d3366['_id']),_0x5d68b8['_loadQueue']());

})['catch'](function(){
_0x5d68b8['_playLock']=!0x1;
_0x5d68b8['_emit']('playerror',_0x4d3366['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0x4d3366['_ended']=!0x0;
_0x4d3366['_paused']=!0x0;

})):_0x49a5a1||(_0x5d68b8['_playLock']=!0x1,_0x5e79c8(),_0x5d68b8['_emit']('play',_0x4d3366['_id']),_0x5d68b8['_loadQueue']());
_0x1d306b['playbackRate']=_0x4d3366['_rate'];
_0x1d306b['paused']?_0x5d68b8['_emit']('playerror',_0x4d3366['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x46a867||_0x4d3366['_loop']?_0x5d68b8['_endTimers'][_0x4d3366['_id']]=setTimeout(_0x5d68b8['_ended']['bind'](_0x5d68b8,_0x4d3366),_0x19c194):(_0x5d68b8['_endTimers'][_0x4d3366['_id']]=function(){
_0x5d68b8['_ended'](_0x4d3366);
_0x1d306b['removeEventListener']('ended',_0x5d68b8['_endTimers'][_0x4d3366['_id']],!0x1);

},_0x1d306b['addEventListener']('ended',_0x5d68b8['_endTimers'][_0x4d3366['_id']],!0x1));

}catch(_0x1b3ecc){
_0x5d68b8['_emit']('playerror',_0x4d3366['_id'],_0x1b3ecc);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x1d306b['src']&&(_0x1d306b['src']=_0x5d68b8['_src'],_0x1d306b['load']());
_0x5549a5=window&&window['ejecta']||!_0x1d306b['readyState']&&_0x3f323b['_navigator']['isCocoonJS'];
if(0x3<=_0x1d306b['readyState']||_0x5549a5)_0x35637d();
else{
_0x5d68b8['_playLock']=!0x0;
var _0x8faa78=function(){
_0x35637d();
_0x1d306b['removeEventListener'](_0x3f323b['_canPlayEvent'],_0x8faa78,!0x1);

};
_0x1d306b['addEventListener'](_0x3f323b['_canPlayEvent'],_0x8faa78,!0x1);
_0x5d68b8['_clearTimer'](_0x4d3366['_id']);

}
}return _0x4d3366['_id'];

}
},'pause':function(_0x32f646,_0x5db880){
var _0x21d761=this;
if('loaded'!==_0x21d761['_state']||_0x21d761['_playLock'])return _0x21d761['_queue']['push']({
'event':'pause','action':function(){
_0x21d761['pause'](_0x32f646);

}
}),_0x21d761;
for(var _0x14ad3a=_0x21d761['_getSoundIds'](_0x32f646),_0x3ddf51=0x0;
_0x3ddf51<_0x14ad3a['length'];
_0x3ddf51++){
_0x21d761['_clearTimer'](_0x14ad3a[_0x3ddf51]);
var _0xaba9d3=_0x21d761['_soundById'](_0x14ad3a[_0x3ddf51]);
if(_0xaba9d3&&!_0xaba9d3['_paused']&&(_0xaba9d3['_seek']=_0x21d761['seek'](_0x14ad3a[_0x3ddf51]),_0xaba9d3['_rateSeek']=0x0,_0xaba9d3['_paused']=!0x0,_0x21d761['_stopFade'](_0x14ad3a[_0x3ddf51]),_0xaba9d3['_node']))if(_0x21d761['_webAudio']){
if(!_0xaba9d3['_node']['bufferSource'])continue;
'undefined'===typeof _0xaba9d3['_node']['bufferSource']['stop']?_0xaba9d3['_node']['bufferSource']['noteOff'](0x0):_0xaba9d3['_node']['bufferSource']['stop'](0x0);
_0x21d761['_cleanBuffer'](_0xaba9d3['_node']);

}else(!isNaN(_0xaba9d3['_node']['duration'])||Infinity===_0xaba9d3['_node']['duration'])&&_0xaba9d3['_node']['pause']();
_0x5db880||_0x21d761['_emit']('pause',_0xaba9d3?_0xaba9d3['_id']:null);

}return _0x21d761;

},'stop':function(_0x1a57be,_0x19eb9a){
var _0x1c2f85=this;
if('loaded'!==_0x1c2f85['_state']||_0x1c2f85['_playLock'])return _0x1c2f85['_queue']['push']({
'event':'stop','action':function(){
_0x1c2f85['stop'](_0x1a57be);

}
}),_0x1c2f85;
for(var _0x2aa424=_0x1c2f85['_getSoundIds'](_0x1a57be),_0x1497a3=0x0;
_0x1497a3<_0x2aa424['length'];
_0x1497a3++){
_0x1c2f85['_clearTimer'](_0x2aa424[_0x1497a3]);
var _0x8423c3=_0x1c2f85['_soundById'](_0x2aa424[_0x1497a3]);
if(_0x8423c3){
_0x8423c3['_seek']=_0x8423c3['_start']||0x0;
_0x8423c3['_rateSeek']=0x0;
_0x8423c3['_paused']=!0x0;
_0x8423c3['_ended']=!0x0;
_0x1c2f85['_stopFade'](_0x2aa424[_0x1497a3]);
if(_0x8423c3['_node'])if(_0x1c2f85['_webAudio'])_0x8423c3['_node']['bufferSource']&&('undefined'===typeof _0x8423c3['_node']['bufferSource']['stop']?_0x8423c3['_node']['bufferSource']['noteOff'](0x0):_0x8423c3['_node']['bufferSource']['stop'](0x0),_0x1c2f85['_cleanBuffer'](_0x8423c3['_node']));
else if(!isNaN(_0x8423c3['_node']['duration'])||Infinity===_0x8423c3['_node']['duration'])_0x8423c3['_node']['currentTime']=_0x8423c3['_start']||0x0,_0x8423c3['_node']['pause'](),Infinity===_0x8423c3['_node']['duration']&&_0x1c2f85['_clearSound'](_0x8423c3['_node']);
_0x19eb9a||_0x1c2f85['_emit']('stop',_0x8423c3['_id']);

}
}return _0x1c2f85;

},'mute':function(_0x32f0c6,_0xd2b20f){
var _0x396112=this;
if('loaded'!==_0x396112['_state']||_0x396112['_playLock'])return _0x396112['_queue']['push']({
'event':'mute','action':function(){
_0x396112['mute'](_0x32f0c6,_0xd2b20f);

}
}),_0x396112;
if('undefined'===typeof _0xd2b20f)if('boolean'===typeof _0x32f0c6)_0x396112['_muted']=_0x32f0c6;
else return _0x396112['_muted'];
for(var _0x56f0c8=_0x396112['_getSoundIds'](_0xd2b20f),_0x211e08=0x0;
_0x211e08<_0x56f0c8['length'];
_0x211e08++){
var _0x38d3f2=_0x396112['_soundById'](_0x56f0c8[_0x211e08]);
_0x38d3f2&&(_0x38d3f2['_muted']=_0x32f0c6,_0x38d3f2['_interval']&&_0x396112['_stopFade'](_0x38d3f2['_id']),_0x396112['_webAudio']&&_0x38d3f2['_node']?_0x38d3f2['_node']['gain']['setValueAtTime'](_0x32f0c6?0x0:_0x38d3f2['_volume'],_0x3f323b['ctx']['currentTime']):_0x38d3f2['_node']&&(_0x38d3f2['_node']['muted']=_0x3f323b['_muted']?!0x0:_0x32f0c6),_0x396112['_emit']('mute',_0x38d3f2['_id']));

}return _0x396112;

},'volume':function(){
var _0x14b600=this,_0x116109=arguments,_0x1c6c52,_0x5460df;
if(0x0===_0x116109['length'])return _0x14b600['_volume'];
0x1===_0x116109['length']||0x2===_0x116109['length']&&'undefined'===typeof _0x116109[0x1]?0x0<=_0x14b600['_getSoundIds']()['indexOf'](_0x116109[0x0])?_0x5460df=parseInt(_0x116109[0x0],0xa):_0x1c6c52=parseFloat(_0x116109[0x0]):0x2<=_0x116109['length']&&(_0x1c6c52=parseFloat(_0x116109[0x0]),_0x5460df=parseInt(_0x116109[0x1],0xa));
var _0x3251a0;
if('undefined'!==typeof _0x1c6c52&&0x0<=_0x1c6c52&&0x1>=_0x1c6c52){
if('loaded'!==_0x14b600['_state']||_0x14b600['_playLock'])return _0x14b600['_queue']['push']({
'event':'volume','action':function(){
_0x14b600['volume']['apply'](_0x14b600,_0x116109);

}
}),_0x14b600;
'undefined'===typeof _0x5460df&&(_0x14b600['_volume']=_0x1c6c52);
_0x5460df=_0x14b600['_getSoundIds'](_0x5460df);
for(var _0x456a47=0x0;
_0x456a47<_0x5460df['length'];
_0x456a47++)if(_0x3251a0=_0x14b600['_soundById'](_0x5460df[_0x456a47]))_0x3251a0['_volume']=_0x1c6c52,_0x116109[0x2]||_0x14b600['_stopFade'](_0x5460df[_0x456a47]),_0x14b600['_webAudio']&&_0x3251a0['_node']&&!_0x3251a0['_muted']?_0x3251a0['_node']['gain']['setValueAtTime'](_0x1c6c52,_0x3f323b['ctx']['currentTime']):_0x3251a0['_node']&&!_0x3251a0['_muted']&&(_0x3251a0['_node']['volume']=_0x1c6c52*_0x3f323b['volume']()),_0x14b600['_emit']('volume',_0x3251a0['_id']);

}else return(_0x3251a0=_0x5460df?_0x14b600['_soundById'](_0x5460df):_0x14b600['_sounds'][0x0])?_0x3251a0['_volume']:0x0;
return _0x14b600;

},'fade':function(_0x477c01,_0x1145f9,_0x1a1d6f,_0x482856){
var _0x245393=this;
if('loaded'!==_0x245393['_state']||_0x245393['_playLock'])return _0x245393['_queue']['push']({
'event':'fade','action':function(){
_0x245393['fade'](_0x477c01,_0x1145f9,_0x1a1d6f,_0x482856);

}
}),_0x245393;
_0x477c01=Math['min'](Math['max'](0x0,parseFloat(_0x477c01)),0x1);
_0x1145f9=Math['min'](Math['max'](0x0,parseFloat(_0x1145f9)),0x1);
_0x1a1d6f=parseFloat(_0x1a1d6f);
_0x245393['volume'](_0x477c01,_0x482856);
for(var _0x6e1f67=_0x245393['_getSoundIds'](_0x482856),_0x13a515=0x0;
_0x13a515<_0x6e1f67['length'];
_0x13a515++){
var _0x5050fb=_0x245393['_soundById'](_0x6e1f67[_0x13a515]);
if(_0x5050fb){
_0x482856||_0x245393['_stopFade'](_0x6e1f67[_0x13a515]);
if(_0x245393['_webAudio']&&!_0x5050fb['_muted']){
var _0x4220f2=_0x3f323b['ctx']['currentTime'],_0x42c671=_0x4220f2+_0x1a1d6f/0x3e8;
_0x5050fb['_volume']=_0x477c01;
_0x5050fb['_node']['gain']['setValueAtTime'](_0x477c01,_0x4220f2);
_0x5050fb['_node']['gain']['linearRampToValueAtTime'](_0x1145f9,_0x42c671);

}_0x245393['_startFadeInterval'](_0x5050fb,_0x477c01,_0x1145f9,_0x1a1d6f,_0x6e1f67[_0x13a515],'undefined'===typeof _0x482856);

}
}return _0x245393;

},'_startFadeInterval':function(_0x3cdc0f,_0x476ed3,_0x37ba9b,_0x2b5960,_0x194be7,_0x559761){
var _0x36fabf=this,_0x2503ae=_0x476ed3,_0x40a4d4=_0x37ba9b-_0x476ed3;
_0x194be7=Math['abs'](_0x40a4d4/0.01);
_0x194be7=Math['max'](0x4,0x0<_0x194be7?_0x2b5960/_0x194be7:_0x2b5960);
var _0x472447=Date['now']();
_0x3cdc0f['_fadeTo']=_0x37ba9b;
_0x3cdc0f['_interval']=setInterval(function(){
var _0x179b84=(Date['now']()-_0x472447)/_0x2b5960;
_0x472447=Date['now']();
_0x2503ae+=_0x40a4d4*_0x179b84;
_0x2503ae=0x0>_0x40a4d4?Math['max'](_0x37ba9b,_0x2503ae):Math['min'](_0x37ba9b,_0x2503ae);
_0x2503ae=Math['round'](0x64*_0x2503ae)/0x64;
_0x36fabf['_webAudio']?_0x3cdc0f['_volume']=_0x2503ae:_0x36fabf['volume'](_0x2503ae,_0x3cdc0f['_id'],!0x0);
_0x559761&&(_0x36fabf['_volume']=_0x2503ae);
if(_0x37ba9b<_0x476ed3&&_0x2503ae<=_0x37ba9b||_0x37ba9b>_0x476ed3&&_0x2503ae>=_0x37ba9b)clearInterval(_0x3cdc0f['_interval']),_0x3cdc0f['_interval']=null,_0x3cdc0f['_fadeTo']=null,_0x36fabf['volume'](_0x37ba9b,_0x3cdc0f['_id']),_0x36fabf['_emit']('fade',_0x3cdc0f['_id']);

},_0x194be7);

},'_stopFade':function(_0x56b1ea){
var _0x481398=this['_soundById'](_0x56b1ea);
_0x481398&&_0x481398['_interval']&&(this['_webAudio']&&_0x481398['_node']['gain']['cancelScheduledValues'](_0x3f323b['ctx']['currentTime']),clearInterval(_0x481398['_interval']),_0x481398['_interval']=null,this['volume'](_0x481398['_fadeTo'],_0x56b1ea),_0x481398['_fadeTo']=null,this['_emit']('fade',_0x56b1ea));
return this;

},'loop':function(){
var _0x1ee22b=arguments,_0x2ef8f4,_0x22cd22;
if(0x0===_0x1ee22b['length'])return this['_loop'];
if(0x1===_0x1ee22b['length'])if('boolean'===typeof _0x1ee22b[0x0])this['_loop']=_0x2ef8f4=_0x1ee22b[0x0];
else return(_0x1ee22b=this['_soundById'](parseInt(_0x1ee22b[0x0],0xa)))?_0x1ee22b['_loop']:!0x1;
else 0x2===_0x1ee22b['length']&&(_0x2ef8f4=_0x1ee22b[0x0],_0x22cd22=parseInt(_0x1ee22b[0x1],0xa));
_0x22cd22=this['_getSoundIds'](_0x22cd22);
for(var _0x57baf5=0x0;
_0x57baf5<_0x22cd22['length'];
_0x57baf5++)if(_0x1ee22b=this['_soundById'](_0x22cd22[_0x57baf5]))if(_0x1ee22b['_loop']=_0x2ef8f4,this['_webAudio']&&_0x1ee22b['_node']&&_0x1ee22b['_node']['bufferSource']&&(_0x1ee22b['_node']['bufferSource']['loop']=_0x2ef8f4))_0x1ee22b['_node']['bufferSource']['loopStart']=_0x1ee22b['_start']||0x0,_0x1ee22b['_node']['bufferSource']['loopEnd']=_0x1ee22b['_stop'];
return this;

},'rate':function(){
var _0x4218c4=this,_0xf7246d=arguments,_0x2071db,_0xb7b00f;
0x0===_0xf7246d['length']?_0xb7b00f=_0x4218c4['_sounds'][0x0]['_id']:0x1===_0xf7246d['length']?0x0<=_0x4218c4['_getSoundIds']()['indexOf'](_0xf7246d[0x0])?_0xb7b00f=parseInt(_0xf7246d[0x0],0xa):_0x2071db=parseFloat(_0xf7246d[0x0]):0x2===_0xf7246d['length']&&(_0x2071db=parseFloat(_0xf7246d[0x0]),_0xb7b00f=parseInt(_0xf7246d[0x1],0xa));
var _0x3094ae;
if('number'===typeof _0x2071db){
if('loaded'!==_0x4218c4['_state']||_0x4218c4['_playLock'])return _0x4218c4['_queue']['push']({
'event':'rate','action':function(){
_0x4218c4['rate']['apply'](_0x4218c4,_0xf7246d);

}
}),_0x4218c4;
'undefined'===typeof _0xb7b00f&&(_0x4218c4['_rate']=_0x2071db);
_0xb7b00f=_0x4218c4['_getSoundIds'](_0xb7b00f);
for(var _0xda68ba=0x0;
_0xda68ba<_0xb7b00f['length'];
_0xda68ba++)if(_0x3094ae=_0x4218c4['_soundById'](_0xb7b00f[_0xda68ba])){
_0x4218c4['playing'](_0xb7b00f[_0xda68ba])&&(_0x3094ae['_rateSeek']=_0x4218c4['seek'](_0xb7b00f[_0xda68ba]),_0x3094ae['_playStart']=_0x4218c4['_webAudio']?_0x3f323b['ctx']['currentTime']:_0x3094ae['_playStart']);
_0x3094ae['_rate']=_0x2071db;
_0x4218c4['_webAudio']&&_0x3094ae['_node']&&_0x3094ae['_node']['bufferSource']?_0x3094ae['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x2071db,_0x3f323b['ctx']['currentTime']):_0x3094ae['_node']&&(_0x3094ae['_node']['playbackRate']=_0x2071db);
var _0x493005=_0x4218c4['seek'](_0xb7b00f[_0xda68ba]),_0x493005=0x3e8*((_0x4218c4['_sprite'][_0x3094ae['_sprite']][0x0]+_0x4218c4['_sprite'][_0x3094ae['_sprite']][0x1])/0x3e8-_0x493005)/Math['abs'](_0x3094ae['_rate']);
if(_0x4218c4['_endTimers'][_0xb7b00f[_0xda68ba]]||!_0x3094ae['_paused'])_0x4218c4['_clearTimer'](_0xb7b00f[_0xda68ba]),_0x4218c4['_endTimers'][_0xb7b00f[_0xda68ba]]=setTimeout(_0x4218c4['_ended']['bind'](_0x4218c4,_0x3094ae),_0x493005);
_0x4218c4['_emit']('rate',_0x3094ae['_id']);

}
}else return(_0x3094ae=_0x4218c4['_soundById'](_0xb7b00f))?_0x3094ae['_rate']:_0x4218c4['_rate'];
return _0x4218c4;

},'seek':function(){
var _0x51ea86=this,_0x28931b=arguments,_0x1820a5,_0x55f804;
0x0===_0x28931b['length']?_0x55f804=_0x51ea86['_sounds'][0x0]['_id']:0x1===_0x28931b['length']?0x0<=_0x51ea86['_getSoundIds']()['indexOf'](_0x28931b[0x0])?_0x55f804=parseInt(_0x28931b[0x0],0xa):_0x51ea86['_sounds']['length']&&(_0x55f804=_0x51ea86['_sounds'][0x0]['_id'],_0x1820a5=parseFloat(_0x28931b[0x0])):0x2===_0x28931b['length']&&(_0x1820a5=parseFloat(_0x28931b[0x0]),_0x55f804=parseInt(_0x28931b[0x1],0xa));
if('undefined'===typeof _0x55f804)return _0x51ea86;
if('loaded'!==_0x51ea86['_state']||_0x51ea86['_playLock'])return _0x51ea86['_queue']['push']({
'event':'seek','action':function(){
_0x51ea86['seek']['apply'](_0x51ea86,_0x28931b);

}
}),_0x51ea86;
var _0x3c689e=_0x51ea86['_soundById'](_0x55f804);
if(_0x3c689e)if('number'===typeof _0x1820a5&&0x0<=_0x1820a5){
var _0x20ec42=_0x51ea86['playing'](_0x55f804);
_0x20ec42&&_0x51ea86['pause'](_0x55f804,!0x0);
_0x3c689e['_seek']=_0x1820a5;
_0x3c689e['_ended']=!0x1;
_0x51ea86['_clearTimer'](_0x55f804);
!_0x51ea86['_webAudio']&&_0x3c689e['_node']&&!isNaN(_0x3c689e['_node']['duration'])&&(_0x3c689e['_node']['currentTime']=_0x1820a5);
var _0x56c755=function(){
_0x51ea86['_emit']('seek',_0x55f804);
_0x20ec42&&_0x51ea86['play'](_0x55f804,!0x0);

};
if(_0x20ec42&&!_0x51ea86['_webAudio']){
var _0x944ffb=function(){
_0x51ea86['_playLock']?setTimeout(_0x944ffb,0x0):_0x56c755();

};
setTimeout(_0x944ffb,0x0);

}else _0x56c755();

}else return _0x51ea86['_webAudio']?(_0x1820a5=_0x51ea86['playing'](_0x55f804)?_0x3f323b['ctx']['currentTime']-_0x3c689e['_playStart']:0x0,_0x3c689e['_seek']+((_0x3c689e['_rateSeek']?_0x3c689e['_rateSeek']-_0x3c689e['_seek']:0x0)+_0x1820a5*Math['abs'](_0x3c689e['_rate']))):_0x3c689e['_node']['currentTime'];
return _0x51ea86;

},'playing':function(_0x3172f8){
if('number'===typeof _0x3172f8)return(_0x3172f8=this['_soundById'](_0x3172f8))?!_0x3172f8['_paused']:!0x1;
for(_0x3172f8=0x0;
_0x3172f8<this['_sounds']['length'];
_0x3172f8++)if(!this['_sounds'][_0x3172f8]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x52e656){
var _0x3a9c23=this['_duration'];
(_0x52e656=this['_soundById'](_0x52e656))&&(_0x3a9c23=this['_sprite'][_0x52e656['_sprite']][0x1]/0x3e8);
return _0x3a9c23;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x329477=this['_sounds'],_0x463819=0x0;
_0x463819<_0x329477['length'];
_0x463819++)_0x329477[_0x463819]['_paused']||this['stop'](_0x329477[_0x463819]['_id']),this['_webAudio']||(this['_clearSound'](_0x329477[_0x463819]['_node']),_0x329477[_0x463819]['_node']['removeEventListener']('error',_0x329477[_0x463819]['_errorFn'],!0x1),_0x329477[_0x463819]['_node']['removeEventListener'](_0x3f323b['_canPlayEvent'],_0x329477[_0x463819]['_loadFn'],!0x1),_0x3f323b['_releaseHtml5Audio'](_0x329477[_0x463819]['_node'])),delete _0x329477[_0x463819]['_node'],this['_clearTimer'](_0x329477[_0x463819]['_id']);
_0x463819=_0x3f323b['_howls']['indexOf'](this);
0x0<=_0x463819&&_0x3f323b['_howls']['splice'](_0x463819,0x1);
_0x329477=!0x0;
for(_0x463819=0x0;
_0x463819<_0x3f323b['_howls']['length'];
_0x463819++)if(_0x3f323b['_howls'][_0x463819]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x3f323b['_howls'][_0x463819]['_src'])){
_0x329477=!0x1;
break;

}_0x2fe07d&&_0x329477&&delete _0x2fe07d[this['_src']];
_0x3f323b['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x237c79,_0x4eb220,_0x352d5b,_0x48a84f){
_0x237c79=this['_on'+_0x237c79];
'function'===typeof _0x4eb220&&_0x237c79['push'](_0x48a84f?{
'id':_0x352d5b,'fn':_0x4eb220,'once':_0x48a84f
}:{
'id':_0x352d5b,'fn':_0x4eb220
});
return this;

},'off':function(_0x403a57,_0x2079a5,_0x26723d){
var _0x19c6f7=this['_on'+_0x403a57],_0x1227e5=0x0;
'number'===typeof _0x2079a5&&(_0x26723d=_0x2079a5,_0x2079a5=null);
if(_0x2079a5||_0x26723d)for(_0x1227e5=0x0;
_0x1227e5<_0x19c6f7['length'];
_0x1227e5++){
if(_0x403a57=_0x26723d===_0x19c6f7[_0x1227e5]['id'],_0x2079a5===_0x19c6f7[_0x1227e5]['fn']&&_0x403a57||!_0x2079a5&&_0x403a57){
_0x19c6f7['splice'](_0x1227e5,0x1);
break;

}
}else if(_0x403a57)this['_on'+_0x403a57]=[];
else{
_0x2079a5=Object['keys'](this);
for(_0x1227e5=0x0;
_0x1227e5<_0x2079a5['length'];
_0x1227e5++)0x0===_0x2079a5[_0x1227e5]['indexOf']('_on')&&Array['isArray'](this[_0x2079a5[_0x1227e5]])&&(this[_0x2079a5[_0x1227e5]]=[]);

}return this;

},'once':function(_0x1c56a9,_0x183edd,_0x57fa55){
this['on'](_0x1c56a9,_0x183edd,_0x57fa55,0x1);
return this;

},'_emit':function(_0xf853c3,_0x2cb105,_0x3b3a7d){
for(var _0x382707=this['_on'+_0xf853c3],_0x390e2b=_0x382707['length']-0x1;
0x0<=_0x390e2b;
_0x390e2b--)if(!_0x382707[_0x390e2b]['id']||_0x382707[_0x390e2b]['id']===_0x2cb105||'load'===_0xf853c3)setTimeout(function(_0x563e58){
_0x563e58['call'](this,_0x2cb105,_0x3b3a7d);

}['bind'](this,_0x382707[_0x390e2b]['fn']),0x0),_0x382707[_0x390e2b]['once']&&this['off'](_0xf853c3,_0x382707[_0x390e2b]['fn'],_0x382707[_0x390e2b]['id']);
this['_loadQueue'](_0xf853c3);
return this;

},'_loadQueue':function(_0x512e4c){
if(0x0<this['_queue']['length']){
var _0x585ce0=this['_queue'][0x0];
_0x585ce0['event']===_0x512e4c&&(this['_queue']['shift'](),this['_loadQueue']());
_0x512e4c||_0x585ce0['action']();

}return this;

},'_ended':function(_0x1599ff){
var _0x5b3f58=_0x1599ff['_sprite'];
if(!this['_webAudio']&&_0x1599ff['_node']&&!_0x1599ff['_node']['paused']&&!_0x1599ff['_node']['ended']&&_0x1599ff['_node']['currentTime']<_0x1599ff['_stop'])return setTimeout(this['_ended']['bind'](this,_0x1599ff),0x64),this;
_0x5b3f58=!(!_0x1599ff['_loop']&&!this['_sprite'][_0x5b3f58][0x2]);
this['_emit']('end',_0x1599ff['_id']);
!this['_webAudio']&&_0x5b3f58&&this['stop'](_0x1599ff['_id'],!0x0)['play'](_0x1599ff['_id']);
if(this['_webAudio']&&_0x5b3f58){
this['_emit']('play',_0x1599ff['_id']);
_0x1599ff['_seek']=_0x1599ff['_start']||0x0;
_0x1599ff['_rateSeek']=0x0;
_0x1599ff['_playStart']=_0x3f323b['ctx']['currentTime'];
var _0x439bfb=0x3e8*(_0x1599ff['_stop']-_0x1599ff['_start'])/Math['abs'](_0x1599ff['_rate']);
this['_endTimers'][_0x1599ff['_id']]=setTimeout(this['_ended']['bind'](this,_0x1599ff),_0x439bfb);

}this['_webAudio']&&!_0x5b3f58&&(_0x1599ff['_paused']=!0x0,_0x1599ff['_ended']=!0x0,_0x1599ff['_seek']=_0x1599ff['_start']||0x0,_0x1599ff['_rateSeek']=0x0,this['_clearTimer'](_0x1599ff['_id']),this['_cleanBuffer'](_0x1599ff['_node']),_0x3f323b['_autoSuspend']());
!this['_webAudio']&&!_0x5b3f58&&this['stop'](_0x1599ff['_id'],!0x0);
return this;

},'_clearTimer':function(_0x489d6f){
if(this['_endTimers'][_0x489d6f]){
if('function'!==typeof this['_endTimers'][_0x489d6f])clearTimeout(this['_endTimers'][_0x489d6f]);
else{
var _0x3e158b=this['_soundById'](_0x489d6f);
_0x3e158b&&_0x3e158b['_node']&&_0x3e158b['_node']['removeEventListener']('ended',this['_endTimers'][_0x489d6f],!0x1);

}delete this['_endTimers'][_0x489d6f];

}return this;

},'_soundById':function(_0x3d4606){
for(var _0x21800a=0x0;
_0x21800a<this['_sounds']['length'];
_0x21800a++)if(_0x3d4606===this['_sounds'][_0x21800a]['_id'])return this['_sounds'][_0x21800a];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x194452=0x0;
_0x194452<this['_sounds']['length'];
_0x194452++)if(this['_sounds'][_0x194452]['_ended'])return this['_sounds'][_0x194452]['reset']();
return new _0x3224ed(this);

},'_drain':function(){
var _0x56ea75=this['_pool'],_0xbe377a=0x0,_0x5a7228=0x0;
if(!(this['_sounds']['length']<_0x56ea75)){
for(_0x5a7228=0x0;
_0x5a7228<this['_sounds']['length'];
_0x5a7228++)this['_sounds'][_0x5a7228]['_ended']&&_0xbe377a++;
for(_0x5a7228=this['_sounds']['length']-0x1;
0x0<=_0x5a7228&&!(_0xbe377a<=_0x56ea75);
_0x5a7228--)this['_sounds'][_0x5a7228]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x5a7228]['_node']&&this['_sounds'][_0x5a7228]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x5a7228,0x1),_0xbe377a--);

}
},'_getSoundIds':function(_0x5660f7){
if('undefined'===typeof _0x5660f7){
_0x5660f7=[];
for(var _0x34c45a=0x0;
_0x34c45a<this['_sounds']['length'];
_0x34c45a++)_0x5660f7['push'](this['_sounds'][_0x34c45a]['_id']);
return _0x5660f7;

}return[_0x5660f7];

},'_refreshBuffer':function(_0x429fec){
_0x429fec['_node']['bufferSource']=_0x3f323b['ctx']['createBufferSource']();
_0x429fec['_node']['bufferSource']['buffer']=_0x2fe07d[this['_src']];
_0x429fec['_panner']?_0x429fec['_node']['bufferSource']['connect'](_0x429fec['_panner']):_0x429fec['_node']['bufferSource']['connect'](_0x429fec['_node']);
if(_0x429fec['_node']['bufferSource']['loop']=_0x429fec['_loop'])_0x429fec['_node']['bufferSource']['loopStart']=_0x429fec['_start']||0x0,_0x429fec['_node']['bufferSource']['loopEnd']=_0x429fec['_stop']||0x0;
_0x429fec['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x429fec['_rate'],_0x3f323b['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x41138f){
var _0x20a9c6=_0x3f323b['_navigator']&&0x0<=_0x3f323b['_navigator']['vendor']['indexOf']('Apple');
if(_0x3f323b['_scratchBuffer']&&_0x41138f['bufferSource']&&(_0x41138f['bufferSource']['onended']=null,_0x41138f['bufferSource']['disconnect'](0x0),_0x20a9c6))try{
_0x41138f['bufferSource']['buffer']=_0x3f323b['_scratchBuffer'];

}catch(_0x5a94cf){

}_0x41138f['bufferSource']=null;
return this;

},'_clearSound':function(_0x1e3cd9){
/MSIE |Trident\//['test'](_0x3f323b['_navigator']&&_0x3f323b['_navigator']['userAgent'])||(_0x1e3cd9['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x3224ed=function(_0x386c7e){
this['_parent']=_0x386c7e;
this['init']();

};
_0x3224ed['prototype']={
'init':function(){
var _0x5103ac=this['_parent'];
this['_muted']=_0x5103ac['_muted'];
this['_loop']=_0x5103ac['_loop'];
this['_volume']=_0x5103ac['_volume'];
this['_rate']=_0x5103ac['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x3f323b['_counter'];
_0x5103ac['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x194bcb=this['_parent'],_0x581c9e=_0x3f323b['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x194bcb['_webAudio']?(this['_node']='undefined'===typeof _0x3f323b['ctx']['createGain']?_0x3f323b['ctx']['createGainNode']():_0x3f323b['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x581c9e,_0x3f323b['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x3f323b['masterGain'])):_0x3f323b['noAudio']||(this['_node']=_0x3f323b['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x3f323b['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x194bcb['_src'],this['_node']['preload']=!0x0===_0x194bcb['_preload']?'auto':_0x194bcb['_preload'],this['_node']['volume']=_0x581c9e*_0x3f323b['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x13422e=this['_parent'];
this['_muted']=_0x13422e['_muted'];
this['_loop']=_0x13422e['_loop'];
this['_volume']=_0x13422e['_volume'];
this['_rate']=_0x13422e['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x3f323b['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x5ef64a=this['_parent'];
_0x5ef64a['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x5ef64a['_sprite'])['length']&&(_0x5ef64a['_sprite']={
'__default':[0x0,0x3e8*_0x5ef64a['_duration']]
});
'loaded'!==_0x5ef64a['_state']&&(_0x5ef64a['_state']='loaded',_0x5ef64a['_emit']('load'),_0x5ef64a['_loadQueue']());
this['_node']['removeEventListener'](_0x3f323b['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x2fe07d={

},_0x2694a1=function(_0xf9c6,_0x1ff653){
var _0x3f6ae9=function(){
_0x1ff653['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x1b183f=function(_0x1752d5){
_0x1752d5&&0x0<_0x1ff653['_sounds']['length']?(_0x2fe07d[_0x1ff653['_src']]=_0x1752d5,_0x1b81be(_0x1ff653,_0x1752d5)):_0x3f6ae9();

};
'undefined'!==typeof Promise&&0x1===_0x3f323b['ctx']['decodeAudioData']['length']?_0x3f323b['ctx']['decodeAudioData'](_0xf9c6)['then'](_0x1b183f)['catch'](_0x3f6ae9):_0x3f323b['ctx']['decodeAudioData'](_0xf9c6,_0x1b183f,_0x3f6ae9);

},_0x1b81be=function(_0x4b6148,_0x11b454){
_0x11b454&&!_0x4b6148['_duration']&&(_0x4b6148['_duration']=_0x11b454['duration']);
0x0===Object['keys'](_0x4b6148['_sprite'])['length']&&(_0x4b6148['_sprite']={
'__default':[0x0,0x3e8*_0x4b6148['_duration']]
});
'loaded'!==_0x4b6148['_state']&&(_0x4b6148['_state']='loaded',_0x4b6148['_emit']('load'),_0x4b6148['_loadQueue']());

},_0x12798d=function(){
if(_0x3f323b['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x3f323b['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x3f323b['ctx']=new webkitAudioContext():_0x3f323b['usingWebAudio']=!0x1;

}catch(_0x373d05){
_0x3f323b['usingWebAudio']=!0x1;

}_0x3f323b['ctx']||(_0x3f323b['usingWebAudio']=!0x1);
var _0x5ecfc6=/iP(hone|od|ad)/['test'](_0x3f323b['_navigator']&&_0x3f323b['_navigator']['platform']),_0x545bd0=_0x3f323b['_navigator']&&_0x3f323b['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x545bd0=_0x545bd0?parseInt(_0x545bd0[0x1],0xa):null;
_0x5ecfc6&&_0x545bd0&&0x9>_0x545bd0&&(_0x5ecfc6=/safari/['test'](_0x3f323b['_navigator']&&_0x3f323b['_navigator']['userAgent']['toLowerCase']()),_0x3f323b['_navigator']&&!_0x5ecfc6&&(_0x3f323b['usingWebAudio']=!0x1));
_0x3f323b['usingWebAudio']&&(_0x3f323b['masterGain']='undefined'===typeof _0x3f323b['ctx']['createGain']?_0x3f323b['ctx']['createGainNode']():_0x3f323b['ctx']['createGain'](),_0x3f323b['masterGain']['gain']['setValueAtTime'](_0x3f323b['_muted']?0x0:_0x3f323b['_volume'],_0x3f323b['ctx']['currentTime']),_0x3f323b['masterGain']['connect'](_0x3f323b['ctx']['destination']));
_0x3f323b['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x3f323b,'Howl':_0x53e1ec
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x3f323b,exports['Howl']=_0x53e1ec);
'undefined'!==typeof global?(global['HowlerGlobal']=_0x59083d,global['Howler']=_0x3f323b,global['Howl']=_0x53e1ec,global['Sound']=_0x3224ed):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x59083d,window['Howler']=_0x3f323b,window['Howl']=_0x53e1ec,window['Sound']=_0x3224ed);

}());
(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x476d1f){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x5bdaa1=this['_howls']['length']-0x1;
0x0<=_0x5bdaa1;
_0x5bdaa1--)this['_howls'][_0x5bdaa1]['stereo'](_0x476d1f);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x2003c2,_0x4a31cd,_0x28dc13){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x4a31cd='number'!==typeof _0x4a31cd?this['_pos'][0x1]:_0x4a31cd;
_0x28dc13='number'!==typeof _0x28dc13?this['_pos'][0x2]:_0x28dc13;
if('number'===typeof _0x2003c2)this['_pos']=[_0x2003c2,_0x4a31cd,_0x28dc13],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x3e4ffc,_0x475391,_0x2aae91,_0x23c0e6,_0x4bcf71,_0x1207ec){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x3c3f0f=this['_orientation'];
_0x475391='number'!==typeof _0x475391?_0x3c3f0f[0x1]:_0x475391;
_0x2aae91='number'!==typeof _0x2aae91?_0x3c3f0f[0x2]:_0x2aae91;
_0x23c0e6='number'!==typeof _0x23c0e6?_0x3c3f0f[0x3]:_0x23c0e6;
_0x4bcf71='number'!==typeof _0x4bcf71?_0x3c3f0f[0x4]:_0x4bcf71;
_0x1207ec='number'!==typeof _0x1207ec?_0x3c3f0f[0x5]:_0x1207ec;
if('number'===typeof _0x3e4ffc)this['_orientation']=[_0x3e4ffc,_0x475391,_0x2aae91,_0x23c0e6,_0x4bcf71,_0x1207ec],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x3e4ffc,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x475391,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x2aae91,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x23c0e6,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x4bcf71,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x1207ec,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x3e4ffc,_0x475391,_0x2aae91,_0x23c0e6,_0x4bcf71,_0x1207ec);
else return _0x3c3f0f;
return this;

};
var _0x2d7c96=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x4e64c2){
this['_orientation']=_0x4e64c2['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x4e64c2['stereo']||null;
this['_pos']=_0x4e64c2['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x4e64c2['coneInnerAngle']?_0x4e64c2['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x4e64c2['coneOuterAngle']?_0x4e64c2['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x4e64c2['coneOuterGain']?_0x4e64c2['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x4e64c2['distanceModel']?_0x4e64c2['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x4e64c2['maxDistance']?_0x4e64c2['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x4e64c2['panningModel']?_0x4e64c2['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x4e64c2['refDistance']?_0x4e64c2['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x4e64c2['rolloffFactor']?_0x4e64c2['rolloffFactor']:0x1
};
this['_onstereo']=_0x4e64c2['onstereo']?[{
'fn':_0x4e64c2['onstereo']
}]:[];
this['_onpos']=_0x4e64c2['onpos']?[{
'fn':_0x4e64c2['onpos']
}]:[];
this['_onorientation']=_0x4e64c2['onorientation']?[{
'fn':_0x4e64c2['onorientation']
}]:[];
return _0x2d7c96['call'](this,_0x4e64c2);

};
Howl['prototype']['stereo']=function(_0x375767,_0xa67e04){
var _0xf43f4a=this;
if(!_0xf43f4a['_webAudio'])return _0xf43f4a;
if('loaded'!==_0xf43f4a['_state'])return _0xf43f4a['_queue']['push']({
'event':'stereo','action':function(){
_0xf43f4a['stereo'](_0x375767,_0xa67e04);

}
}),_0xf43f4a;
var _0x5a0e8b='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0xa67e04)if('number'===typeof _0x375767)_0xf43f4a['_stereo']=_0x375767,_0xf43f4a['_pos']=[_0x375767,0x0,0x0];
else return _0xf43f4a['_stereo'];
for(var _0xdf4443=_0xf43f4a['_getSoundIds'](_0xa67e04),_0x4c492c=0x0;
_0x4c492c<_0xdf4443['length'];
_0x4c492c++){
var _0x279901=_0xf43f4a['_soundById'](_0xdf4443[_0x4c492c]);
if(_0x279901)if('number'===typeof _0x375767)_0x279901['_stereo']=_0x375767,_0x279901['_pos']=[_0x375767,0x0,0x0],_0x279901['_node']&&(_0x279901['_pannerAttr']['panningModel']='equalpower',(!_0x279901['_panner']||!_0x279901['_panner']['pan'])&&_0x2e22c3(_0x279901,_0x5a0e8b),'spatial'===_0x5a0e8b?'undefined'!==typeof _0x279901['_panner']['positionX']?(_0x279901['_panner']['positionX']['setValueAtTime'](_0x375767,Howler['ctx']['currentTime']),_0x279901['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x279901['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x279901['_panner']['setPosition'](_0x375767,0x0,0x0):_0x279901['_panner']['pan']['setValueAtTime'](_0x375767,Howler['ctx']['currentTime'])),_0xf43f4a['_emit']('stereo',_0x279901['_id']);
else return _0x279901['_stereo'];

}return _0xf43f4a;

};
Howl['prototype']['pos']=function(_0x43f732,_0x45045f,_0x18b9cd,_0x1e6767){
var _0x487740=this;
if(!_0x487740['_webAudio'])return _0x487740;
if('loaded'!==_0x487740['_state'])return _0x487740['_queue']['push']({
'event':'pos','action':function(){
_0x487740['pos'](_0x43f732,_0x45045f,_0x18b9cd,_0x1e6767);

}
}),_0x487740;
_0x45045f='number'!==typeof _0x45045f?0x0:_0x45045f;
_0x18b9cd='number'!==typeof _0x18b9cd?-0.5:_0x18b9cd;
if('undefined'===typeof _0x1e6767)if('number'===typeof _0x43f732)_0x487740['_pos']=[_0x43f732,_0x45045f,_0x18b9cd];
else return _0x487740['_pos'];
for(var _0x34474f=_0x487740['_getSoundIds'](_0x1e6767),_0x2ae271=0x0;
_0x2ae271<_0x34474f['length'];
_0x2ae271++){
var _0x5d36d7=_0x487740['_soundById'](_0x34474f[_0x2ae271]);
if(_0x5d36d7)if('number'===typeof _0x43f732)_0x5d36d7['_pos']=[_0x43f732,_0x45045f,_0x18b9cd],_0x5d36d7['_node']&&((!_0x5d36d7['_panner']||_0x5d36d7['_panner']['pan'])&&_0x2e22c3(_0x5d36d7,'spatial'),'undefined'!==typeof _0x5d36d7['_panner']['positionX']?(_0x5d36d7['_panner']['positionX']['setValueAtTime'](_0x43f732,Howler['ctx']['currentTime']),_0x5d36d7['_panner']['positionY']['setValueAtTime'](_0x45045f,Howler['ctx']['currentTime']),_0x5d36d7['_panner']['positionZ']['setValueAtTime'](_0x18b9cd,Howler['ctx']['currentTime'])):_0x5d36d7['_panner']['setPosition'](_0x43f732,_0x45045f,_0x18b9cd)),_0x487740['_emit']('pos',_0x5d36d7['_id']);
else return _0x5d36d7['_pos'];

}return _0x487740;

};
Howl['prototype']['orientation']=function(_0x145e26,_0x52b57b,_0xd7da3f,_0x320dda){
var _0x102c44=this;
if(!_0x102c44['_webAudio'])return _0x102c44;
if('loaded'!==_0x102c44['_state'])return _0x102c44['_queue']['push']({
'event':'orientation','action':function(){
_0x102c44['orientation'](_0x145e26,_0x52b57b,_0xd7da3f,_0x320dda);

}
}),_0x102c44;
_0x52b57b='number'!==typeof _0x52b57b?_0x102c44['_orientation'][0x1]:_0x52b57b;
_0xd7da3f='number'!==typeof _0xd7da3f?_0x102c44['_orientation'][0x2]:_0xd7da3f;
if('undefined'===typeof _0x320dda)if('number'===typeof _0x145e26)_0x102c44['_orientation']=[_0x145e26,_0x52b57b,_0xd7da3f];
else return _0x102c44['_orientation'];
for(var _0x440e8a=_0x102c44['_getSoundIds'](_0x320dda),_0x217167=0x0;
_0x217167<_0x440e8a['length'];
_0x217167++){
var _0x14af64=_0x102c44['_soundById'](_0x440e8a[_0x217167]);
if(_0x14af64)if('number'===typeof _0x145e26)_0x14af64['_orientation']=[_0x145e26,_0x52b57b,_0xd7da3f],_0x14af64['_node']&&(_0x14af64['_panner']||(_0x14af64['_pos']||(_0x14af64['_pos']=_0x102c44['_pos']||[0x0,0x0,-0.5]),_0x2e22c3(_0x14af64,'spatial')),'undefined'!==typeof _0x14af64['_panner']['orientationX']?(_0x14af64['_panner']['orientationX']['setValueAtTime'](_0x145e26,Howler['ctx']['currentTime']),_0x14af64['_panner']['orientationY']['setValueAtTime'](_0x52b57b,Howler['ctx']['currentTime']),_0x14af64['_panner']['orientationZ']['setValueAtTime'](_0xd7da3f,Howler['ctx']['currentTime'])):_0x14af64['_panner']['setOrientation'](_0x145e26,_0x52b57b,_0xd7da3f)),_0x102c44['_emit']('orientation',_0x14af64['_id']);
else return _0x14af64['_orientation'];

}return _0x102c44;

};
Howl['prototype']['pannerAttr']=function(){
var _0x53b264=arguments,_0x385f3b,_0xa2ef96;
if(!this['_webAudio'])return this;
if(0x0===_0x53b264['length'])return this['_pannerAttr'];
if(0x1===_0x53b264['length'])if('object'===typeof _0x53b264[0x0])_0x385f3b=_0x53b264[0x0],'undefined'===typeof _0xa2ef96&&(_0x385f3b['pannerAttr']||(_0x385f3b['pannerAttr']={
'coneInnerAngle':_0x385f3b['coneInnerAngle'],'coneOuterAngle':_0x385f3b['coneOuterAngle'],'coneOuterGain':_0x385f3b['coneOuterGain'],'distanceModel':_0x385f3b['distanceModel'],'maxDistance':_0x385f3b['maxDistance'],'refDistance':_0x385f3b['refDistance'],'rolloffFactor':_0x385f3b['rolloffFactor'],'panningModel':_0x385f3b['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x385f3b['pannerAttr']['coneInnerAngle']?_0x385f3b['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x385f3b['pannerAttr']['coneOuterAngle']?_0x385f3b['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x385f3b['pannerAttr']['coneOuterGain']?_0x385f3b['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x385f3b['pannerAttr']['distanceModel']?_0x385f3b['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x385f3b['pannerAttr']['maxDistance']?_0x385f3b['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x385f3b['pannerAttr']['refDistance']?_0x385f3b['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x385f3b['pannerAttr']['rolloffFactor']?_0x385f3b['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x385f3b['pannerAttr']['panningModel']?_0x385f3b['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x53b264=this['_soundById'](parseInt(_0x53b264[0x0],0xa)))?_0x53b264['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x53b264['length']&&(_0x385f3b=_0x53b264[0x0],_0xa2ef96=parseInt(_0x53b264[0x1],0xa));
_0xa2ef96=this['_getSoundIds'](_0xa2ef96);
for(var _0x46ec90=0x0;
_0x46ec90<_0xa2ef96['length'];
_0x46ec90++)if(_0x53b264=this['_soundById'](_0xa2ef96[_0x46ec90])){
var _0x558f36=_0x53b264['_pannerAttr'],_0x558f36={
'coneInnerAngle':'undefined'!==typeof _0x385f3b['coneInnerAngle']?_0x385f3b['coneInnerAngle']:_0x558f36['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x385f3b['coneOuterAngle']?_0x385f3b['coneOuterAngle']:_0x558f36['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x385f3b['coneOuterGain']?_0x385f3b['coneOuterGain']:_0x558f36['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x385f3b['distanceModel']?_0x385f3b['distanceModel']:_0x558f36['distanceModel'],'maxDistance':'undefined'!==typeof _0x385f3b['maxDistance']?_0x385f3b['maxDistance']:_0x558f36['maxDistance'],'refDistance':'undefined'!==typeof _0x385f3b['refDistance']?_0x385f3b['refDistance']:_0x558f36['refDistance'],'rolloffFactor':'undefined'!==typeof _0x385f3b['rolloffFactor']?_0x385f3b['rolloffFactor']:_0x558f36['rolloffFactor'],'panningModel':'undefined'!==typeof _0x385f3b['panningModel']?_0x385f3b['panningModel']:_0x558f36['panningModel']
},_0x2c1d25=_0x53b264['_panner'];
_0x2c1d25?(_0x2c1d25['coneInnerAngle']=_0x558f36['coneInnerAngle'],_0x2c1d25['coneOuterAngle']=_0x558f36['coneOuterAngle'],_0x2c1d25['coneOuterGain']=_0x558f36['coneOuterGain'],_0x2c1d25['distanceModel']=_0x558f36['distanceModel'],_0x2c1d25['maxDistance']=_0x558f36['maxDistance'],_0x2c1d25['refDistance']=_0x558f36['refDistance'],_0x2c1d25['rolloffFactor']=_0x558f36['rolloffFactor'],_0x2c1d25['panningModel']=_0x558f36['panningModel']):(_0x53b264['_pos']||(_0x53b264['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x2e22c3(_0x53b264,'spatial'));

}return this;

};
var _0x12ead1=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x5913f0=this['_parent'];
this['_orientation']=_0x5913f0['_orientation'];
this['_stereo']=_0x5913f0['_stereo'];
this['_pos']=_0x5913f0['_pos'];
this['_pannerAttr']=_0x5913f0['_pannerAttr'];
_0x12ead1['call'](this);
this['_stereo']?_0x5913f0['stereo'](this['_stereo']):this['_pos']&&_0x5913f0['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x2abed4=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x32d34f=this['_parent'];
this['_orientation']=_0x32d34f['_orientation'];
this['_stereo']=_0x32d34f['_stereo'];
this['_pos']=_0x32d34f['_pos'];
this['_pannerAttr']=_0x32d34f['_pannerAttr'];
this['_stereo']?_0x32d34f['stereo'](this['_stereo']):this['_pos']?_0x32d34f['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x32d34f['_refreshBuffer'](this));
return _0x2abed4['call'](this);

};
var _0x2e22c3=function(_0x112be1,_0x51c5a8){
'spatial'===(_0x51c5a8||'spatial')?(_0x112be1['_panner']=Howler['ctx']['createPanner'](),_0x112be1['_panner']['coneInnerAngle']=_0x112be1['_pannerAttr']['coneInnerAngle'],_0x112be1['_panner']['coneOuterAngle']=_0x112be1['_pannerAttr']['coneOuterAngle'],_0x112be1['_panner']['coneOuterGain']=_0x112be1['_pannerAttr']['coneOuterGain'],_0x112be1['_panner']['distanceModel']=_0x112be1['_pannerAttr']['distanceModel'],_0x112be1['_panner']['maxDistance']=_0x112be1['_pannerAttr']['maxDistance'],_0x112be1['_panner']['refDistance']=_0x112be1['_pannerAttr']['refDistance'],_0x112be1['_panner']['rolloffFactor']=_0x112be1['_pannerAttr']['rolloffFactor'],_0x112be1['_panner']['panningModel']=_0x112be1['_pannerAttr']['panningModel'],'undefined'!==typeof _0x112be1['_panner']['positionX']?(_0x112be1['_panner']['positionX']['setValueAtTime'](_0x112be1['_pos'][0x0],Howler['ctx']['currentTime']),_0x112be1['_panner']['positionY']['setValueAtTime'](_0x112be1['_pos'][0x1],Howler['ctx']['currentTime']),_0x112be1['_panner']['positionZ']['setValueAtTime'](_0x112be1['_pos'][0x2],Howler['ctx']['currentTime'])):_0x112be1['_panner']['setPosition'](_0x112be1['_pos'][0x0],_0x112be1['_pos'][0x1],_0x112be1['_pos'][0x2]),'undefined'!==typeof _0x112be1['_panner']['orientationX']?(_0x112be1['_panner']['orientationX']['setValueAtTime'](_0x112be1['_orientation'][0x0],Howler['ctx']['currentTime']),_0x112be1['_panner']['orientationY']['setValueAtTime'](_0x112be1['_orientation'][0x1],Howler['ctx']['currentTime']),_0x112be1['_panner']['orientationZ']['setValueAtTime'](_0x112be1['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x112be1['_panner']['setOrientation'](_0x112be1['_orientation'][0x0],_0x112be1['_orientation'][0x1],_0x112be1['_orientation'][0x2])):(_0x112be1['_panner']=Howler['ctx']['createStereoPanner'](),_0x112be1['_panner']['pan']['setValueAtTime'](_0x112be1['_stereo'],Howler['ctx']['currentTime']));
_0x112be1['_panner']['connect'](_0x112be1['_node']);
_0x112be1['_paused']||_0x112be1['_parent']['pause'](_0x112be1['_id'],!0x0)['play'](_0x112be1['_id'],!0x0);

};

}());
!function(_0x5d4c55,_0xbcb357){
'object'==typeof exports&&'undefined'!=typeof module?_0xbcb357():'function'==typeof define&&define['amd']?define(_0xbcb357):_0xbcb357();

}(0x0,function(){
function _0x5a23f9(_0x409b20){
var _0x18f881=this['constructor'];
return this['then'](function(_0x7007f0){
return _0x18f881['resolve'](_0x409b20())['then'](function(){
return _0x7007f0;

});

},function(_0x945f39){
return _0x18f881['resolve'](_0x409b20())['then'](function(){
return _0x18f881['reject'](_0x945f39);

});

});

}function _0x46d9b7(){

}function _0x213e67(_0x261094){
if(!(this instanceof _0x213e67))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x261094)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x46b07a(_0x261094,this);

}function _0x13446a(_0x155aee,_0x4c131e){
for(;
0x3===_0x155aee['_state'];
)_0x155aee=_0x155aee['_value'];
0x0!==_0x155aee['_state']?(_0x155aee['_handled']=!0x0,_0x213e67['_immediateFn'](function(){
var _0x6d2f4c=0x1===_0x155aee['_state']?_0x4c131e['onFulfilled']:_0x4c131e['onRejected'];
if(null!==_0x6d2f4c){
var _0x631ffc;
try{
_0x631ffc=_0x6d2f4c(_0x155aee['_value']);

}catch(_0x4cf711){
return void _0x213cd5(_0x4c131e['promise'],_0x4cf711);

}_0x3f296c(_0x4c131e['promise'],_0x631ffc);

}else(0x1===_0x155aee['_state']?_0x3f296c:_0x213cd5)(_0x4c131e['promise'],_0x155aee['_value']);

})):_0x155aee['_deferreds']['push'](_0x4c131e);

}function _0x3f296c(_0x978ae3,_0x1f7bc7){
try{
if(_0x1f7bc7===_0x978ae3)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x1f7bc7&&('object'==typeof _0x1f7bc7||'function'==typeof _0x1f7bc7)){
var _0x579fa5=_0x1f7bc7['then'];
if(_0x1f7bc7 instanceof _0x213e67)return _0x978ae3['_state']=0x3,_0x978ae3['_value']=_0x1f7bc7,void _0x568277(_0x978ae3);
if('function'==typeof _0x579fa5)return void _0x46b07a(function(){
_0x579fa5['apply'](_0x1f7bc7,arguments);

},_0x978ae3);

}_0x978ae3['_state']=0x1;
_0x978ae3['_value']=_0x1f7bc7;
_0x568277(_0x978ae3);

}catch(_0x2bf1ea){
_0x213cd5(_0x978ae3,_0x2bf1ea);

}
}function _0x213cd5(_0xea862f,_0xfd40bc){
_0xea862f['_state']=0x2;
_0xea862f['_value']=_0xfd40bc;
_0x568277(_0xea862f);

}function _0x568277(_0x388df3){
0x2===_0x388df3['_state']&&0x0===_0x388df3['_deferreds']['length']&&_0x213e67['_immediateFn'](function(){
_0x388df3['_handled']||_0x213e67['_unhandledRejectionFn'](_0x388df3['_value']);

});
for(var _0x1fc3ad=0x0,_0x2bd60c=_0x388df3['_deferreds']['length'];
_0x2bd60c>_0x1fc3ad;
_0x1fc3ad++)_0x13446a(_0x388df3,_0x388df3['_deferreds'][_0x1fc3ad]);
_0x388df3['_deferreds']=null;

}function _0x46b07a(_0x2b473c,_0x668916){
var _0x8587cc=!0x1;
try{
_0x2b473c(function(_0x3ab916){
_0x8587cc||(_0x8587cc=!0x0,_0x3f296c(_0x668916,_0x3ab916));

},function(_0x489bc0){
_0x8587cc||(_0x8587cc=!0x0,_0x213cd5(_0x668916,_0x489bc0));

});

}catch(_0x1bb60a){
_0x8587cc||(_0x8587cc=!0x0,_0x213cd5(_0x668916,_0x1bb60a));

}
}var _0x405af7=setTimeout;
_0x213e67['prototype']['catch']=function(_0x405133){
return this['then'](null,_0x405133);

};
_0x213e67['prototype']['then']=function(_0x4c6574,_0x47f5f5){
var _0x14448a=new this['constructor'](_0x46d9b7);
return _0x13446a(this,new function(_0x108754,_0x2ee16e,_0x30aa34){
this['onFulfilled']='function'==typeof _0x108754?_0x108754:null;
this['onRejected']='function'==typeof _0x2ee16e?_0x2ee16e:null;
this['promise']=_0x30aa34;

}(_0x4c6574,_0x47f5f5,_0x14448a)),_0x14448a;

};
_0x213e67['prototype']['finally']=_0x5a23f9;
_0x213e67['all']=function(_0x1bdab2){
return new _0x213e67(function(_0x40fa66,_0x596cb7){
function _0x1d0a95(_0x446b81,_0x1ac81b){
try{
if(_0x1ac81b&&('object'==typeof _0x1ac81b||'function'==typeof _0x1ac81b)){
var _0x441d1d=_0x1ac81b['then'];
if('function'==typeof _0x441d1d)return void _0x441d1d['call'](_0x1ac81b,function(_0x59c1ff){
_0x1d0a95(_0x446b81,_0x59c1ff);

},_0x596cb7);

}_0x1c0ecd[_0x446b81]=_0x1ac81b;
0x0==--_0x506b88&&_0x40fa66(_0x1c0ecd);

}catch(_0x117659){
_0x596cb7(_0x117659);

}
}if(!_0x1bdab2||'undefined'==typeof _0x1bdab2['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x1c0ecd=Array['prototype']['slice']['call'](_0x1bdab2);
if(0x0===_0x1c0ecd['length'])return _0x40fa66([]);
for(var _0x506b88=_0x1c0ecd['length'],_0x473012=0x0;
_0x1c0ecd['length']>_0x473012;
_0x473012++)_0x1d0a95(_0x473012,_0x1c0ecd[_0x473012]);

});

};
_0x213e67['resolve']=function(_0x53efee){
return _0x53efee&&'object'==typeof _0x53efee&&_0x53efee['constructor']===_0x213e67?_0x53efee:new _0x213e67(function(_0x27ac6e){
_0x27ac6e(_0x53efee);

});

};
_0x213e67['reject']=function(_0x59db84){
return new _0x213e67(function(_0x5da6da,_0x44037a){
_0x44037a(_0x59db84);

});

};
_0x213e67['race']=function(_0x128ff0){
return new _0x213e67(function(_0x4c5cab,_0x3dbab4){
for(var _0x5e349e=0x0,_0x2381f3=_0x128ff0['length'];
_0x2381f3>_0x5e349e;
_0x5e349e++)_0x128ff0[_0x5e349e]['then'](_0x4c5cab,_0x3dbab4);

});

};
_0x213e67['_immediateFn']='function'==typeof setImmediate&&function(_0x3995f3){
setImmediate(_0x3995f3);

}||function(_0xf51107){
_0x405af7(_0xf51107,0x0);

};
_0x213e67['_unhandledRejectionFn']=function(_0x36031b){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x36031b);

};
var _0x3dca27=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x3dca27?_0x3dca27['Promise']['prototype']['finally']||(_0x3dca27['Promise']['prototype']['finally']=_0x5a23f9):_0x3dca27['Promise']=_0x213e67;

});
(function(){
var _0x114d37=function(){
var _0x11ef73=!![];
return function(_0x1b26c7,_0x514d1f){
var _0x1a58a2=_0x11ef73?function(){
if(_0x514d1f){
var _0x920cfe=_0x514d1f['apply'](_0x1b26c7,arguments);
_0x514d1f=null;
return _0x920cfe;

}
}:function(){

};
_0x11ef73=![];
return _0x1a58a2;

};

}();
var _0x265860=_0x114d37(this,function(){
var _0x1cb13f=function(){
var _0x1fb66f;
try{
_0x1fb66f=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x297722){
_0x1fb66f=window;

}return _0x1fb66f;

};
var _0xf7b775=_0x1cb13f();
var _0x46f9b4=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0xeb7d7c=0x0;
_0xeb7d7c<0x3e8;
_0xeb7d7c--){
var _0x10ea7b=_0xeb7d7c>0x0;
switch(_0x10ea7b){
case!![]:return this['item']+'_'+this['value']+'_'+_0xeb7d7c;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x139839=new RegExp('[XZzhSOOBCYUTpOpwAXuWIgDOSqbhXLlELQSRSxONGPKbXST]','g');
var _0x185da6='XZzchdn-fSOaOcBCtYUTpOorpy.wmarAkeXutjWsIgDO.cSoqmbhXLlELQSRSxONGPKbXST'['replace'](_0x139839,'')['split'](';
');
var _0x4a1de7;
var _0x2fd5f8;
var _0x12ead6;
var _0x1d2b32;
for(var _0x5a3f03 in _0xf7b775){
if(_0x5a3f03['length']==0x8&&_0x5a3f03['charCodeAt'](0x7)==0x74&&_0x5a3f03['charCodeAt'](0x5)==0x65&&_0x5a3f03['charCodeAt'](0x3)==0x75&&_0x5a3f03['charCodeAt'](0x0)==0x64){
_0x4a1de7=_0x5a3f03;
break;

}
}for(var _0x34446b in _0xf7b775[_0x4a1de7]){
if(_0x34446b['length']==0x6&&_0x34446b['charCodeAt'](0x5)==0x6e&&_0x34446b['charCodeAt'](0x0)==0x64){
_0x2fd5f8=_0x34446b;
break;

}
}if(!('~'>_0x2fd5f8)){
for(var _0x45ff46 in _0xf7b775[_0x4a1de7]){
if(_0x45ff46['length']==0x8&&_0x45ff46['charCodeAt'](0x7)==0x6e&&_0x45ff46['charCodeAt'](0x0)==0x6c){
_0x12ead6=_0x45ff46;
break;

}
}for(var _0x238f05 in _0xf7b775[_0x4a1de7][_0x12ead6]){
if(_0x238f05['length']==0x8&&_0x238f05['charCodeAt'](0x7)==0x65&&_0x238f05['charCodeAt'](0x0)==0x68){
_0x1d2b32=_0x238f05;
break;

}
}
}if(!_0x4a1de7||!_0xf7b775[_0x4a1de7]){
return;

}var _0x472de8=_0xf7b775[_0x4a1de7][_0x2fd5f8];
var _0x56e05a=!!_0xf7b775[_0x4a1de7][_0x12ead6]&&_0xf7b775[_0x4a1de7][_0x12ead6][_0x1d2b32];
var _0x18b981=_0x472de8||_0x56e05a;
if(!_0x18b981){
return;

}var _0x71fe2d=![];
for(var _0x432199=0x0;
_0x432199<_0x185da6['length'];
_0x432199++){
var _0x2fd5f8=_0x185da6[_0x432199];
var _0x21c2d1=_0x18b981['length']-_0x2fd5f8['length'];
var _0x4ab8b3=_0x18b981['indexOf'](_0x2fd5f8,_0x21c2d1);
var _0x34ab21=_0x4ab8b3!==-0x1&&_0x4ab8b3===_0x21c2d1;
if(_0x34ab21){
if(_0x18b981['length']==_0x2fd5f8['length']||_0x2fd5f8['indexOf']('.')===0x0){
_0x71fe2d=!![];

}
}
}else{
return;

}_0x46f9b4();

});
_0x265860();
function _0x16615a(_0x369ca9,_0x1db590){
document['addEventListener']?_0x369ca9['addEventListener']('scroll',_0x1db590,!0x1):_0x369ca9['attachEvent']('scroll',_0x1db590);

}function _0x416f79(_0x4bff72){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x4bff72));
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

}function _0x10e0d9(_0x3ebb90,_0x47a8f6){
_0x3ebb90['a']['style']['cssText']='max-width:none;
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
font:'+_0x47a8f6+';
';

}function _0x58f95a(_0xf7a89d){
var _0x34a755=_0xf7a89d['a']['offsetWidth'],_0x4718a5=_0x34a755+0x64;
_0xf7a89d['f']['style']['width']=_0x4718a5+'px';
_0xf7a89d['c']['scrollLeft']=_0x4718a5;
_0xf7a89d['b']['scrollLeft']=_0xf7a89d['b']['scrollWidth']+0x64;
return _0xf7a89d['g']!==_0x34a755?(_0xf7a89d['g']=_0x34a755,!0x0):!0x1;

}function _0x4d57fc(_0x93588a,_0x2ab9e1){
function _0x4ab7af(){
var _0x3ca7a3=_0x2b9166;
_0x58f95a(_0x3ca7a3)&&_0x3ca7a3['a']['parentNode']&&_0x2ab9e1(_0x3ca7a3['g']);

}var _0x2b9166=_0x93588a;
_0x16615a(_0x93588a['b'],_0x4ab7af);
_0x16615a(_0x93588a['c'],_0x4ab7af);
_0x58f95a(_0x93588a);

}function _0x4eaa92(_0x3bbf5d,_0xbf527d){
var _0x1f1ef8=_0xbf527d||{

};
this['family']=_0x3bbf5d;
this['style']=_0x1f1ef8['style']||'normal';
this['weight']=_0x1f1ef8['weight']||'normal';
this['stretch']=_0x1f1ef8['stretch']||'normal';

}function _0x3918f3(){
null===_0x5db3a6&&(_0x5db3a6=!!document['fonts']);
return _0x5db3a6;

}function _0x562332(){
if(null===_0x3f71bc){
var _0x4b2c15=document['createElement']('div');
try{
_0x4b2c15['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x1135bd){

}_0x3f71bc=''!==_0x4b2c15['style']['font'];

}return _0x3f71bc;

}function _0x58c3a1(_0x347c50,_0x4b982e){
return[_0x347c50['style'],_0x347c50['weight'],_0x562332()?_0x347c50['stretch']:'','100px',_0x4b982e]['join']('\x20');

}var _0x2ccf45=null,_0x15a75d=null,_0x3f71bc=null,_0x5db3a6=null;
_0x4eaa92['prototype']['load']=function(_0x1722b8,_0x5da869){
var _0x262618=this,_0xce7b5f=_0x1722b8||'BESbswy',_0x109274=0x0,_0x197b52=_0x5da869||0xbb8,_0xe8571f=new Date()['getTime']();
return new Promise(function(_0x4286ed,_0x292047){
var _0x4c9381;
if(_0x4c9381=_0x3918f3())null===_0x15a75d&&(_0x3918f3()&&/Apple/['test'](window['navigator']['vendor'])?(_0x4c9381=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x15a75d=!!_0x4c9381&&0x25b>parseInt(_0x4c9381[0x1],0xa)):_0x15a75d=!0x1),_0x4c9381=!_0x15a75d;
if(_0x4c9381){
_0x4c9381=new Promise(function(_0x540417,_0x5c016f){
function _0x1cf108(){
new Date()['getTime']()-_0xe8571f>=_0x197b52?_0x5c016f(Error(''+_0x197b52+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x58c3a1(_0x262618,'\x22'+_0x262618['family']+'\x22'),_0xce7b5f)['then'](function(_0x44fcee){
0x1<=_0x44fcee['length']?_0x540417():setTimeout(_0x1cf108,0x19);

},_0x5c016f);

}_0x1cf108();

});
var _0x3f1ffb=new Promise(function(_0x6a5b40,_0x1fd580){
_0x109274=setTimeout(function(){
_0x1fd580(Error(''+_0x197b52+'ms\x20timeout\x20exceeded'));

},_0x197b52);

});
Promise['race']([_0x3f1ffb,_0x4c9381])['then'](function(){
clearTimeout(_0x109274);
_0x4286ed(_0x262618);

},_0x292047);

}else{
var _0xb4d9e=function(){
function _0x511b2c(){
var _0x3018ad;
if(_0x3018ad=-0x1!=_0x3f4806&&-0x1!=_0x53777f||-0x1!=_0x3f4806&&-0x1!=_0x3e328e||-0x1!=_0x53777f&&-0x1!=_0x3e328e)(_0x3018ad=_0x3f4806!=_0x53777f&&_0x3f4806!=_0x3e328e&&_0x53777f!=_0x3e328e)||(null===_0x2ccf45&&(_0x3018ad=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x2ccf45=!!_0x3018ad&&(0x218>parseInt(_0x3018ad[0x1],0xa)||0x218===parseInt(_0x3018ad[0x1],0xa)&&0xb>=parseInt(_0x3018ad[0x2],0xa))),_0x3018ad=_0x2ccf45&&(_0x3f4806==_0x2b4028&&_0x53777f==_0x2b4028&&_0x3e328e==_0x2b4028||_0x3f4806==_0x38e7b5&&_0x53777f==_0x38e7b5&&_0x3e328e==_0x38e7b5||_0x3f4806==_0x190700&&_0x53777f==_0x190700&&_0x3e328e==_0x190700)),_0x3018ad=!_0x3018ad;
_0x3018ad&&(_0x57ddfa['parentNode']&&_0x57ddfa['parentNode']['removeChild'](_0x57ddfa),clearTimeout(_0x109274),_0x4286ed(_0x262618));

}function _0x24102f(){
if(new Date()['getTime']()-_0xe8571f>=_0x197b52)_0x57ddfa['parentNode']&&_0x57ddfa['parentNode']['removeChild'](_0x57ddfa),_0x292047(Error(''+_0x197b52+'ms\x20timeout\x20exceeded'));
else{
var _0x277663=document['hidden'];
if(!0x0===_0x277663||void 0x0===_0x277663)_0x3f4806=_0x3752a3['a']['offsetWidth'],_0x53777f=_0x4642fe['a']['offsetWidth'],_0x3e328e=_0x4c4b41['a']['offsetWidth'],_0x511b2c();
_0x109274=setTimeout(_0x24102f,0x32);

}
}var _0x3752a3=new _0x416f79(_0xce7b5f),_0x4642fe=new _0x416f79(_0xce7b5f),_0x4c4b41=new _0x416f79(_0xce7b5f),_0x3f4806=-0x1,_0x53777f=-0x1,_0x3e328e=-0x1,_0x2b4028=-0x1,_0x38e7b5=-0x1,_0x190700=-0x1,_0x57ddfa=document['createElement']('div');
_0x57ddfa['dir']='ltr';
_0x10e0d9(_0x3752a3,_0x58c3a1(_0x262618,'sans-serif'));
_0x10e0d9(_0x4642fe,_0x58c3a1(_0x262618,'serif'));
_0x10e0d9(_0x4c4b41,_0x58c3a1(_0x262618,'monospace'));
_0x57ddfa['appendChild'](_0x3752a3['a']);
_0x57ddfa['appendChild'](_0x4642fe['a']);
_0x57ddfa['appendChild'](_0x4c4b41['a']);
document['body']['appendChild'](_0x57ddfa);
_0x2b4028=_0x3752a3['a']['offsetWidth'];
_0x38e7b5=_0x4642fe['a']['offsetWidth'];
_0x190700=_0x4c4b41['a']['offsetWidth'];
_0x24102f();
_0x4d57fc(_0x3752a3,function(_0x54d42c){
_0x3f4806=_0x54d42c;
_0x511b2c();

});
_0x10e0d9(_0x3752a3,_0x58c3a1(_0x262618,'\x22'+_0x262618['family']+'\x22,sans-serif'));
_0x4d57fc(_0x4642fe,function(_0x52bcaf){
_0x53777f=_0x52bcaf;
_0x511b2c();

});
_0x10e0d9(_0x4642fe,_0x58c3a1(_0x262618,'\x22'+_0x262618['family']+'\x22,serif'));
_0x4d57fc(_0x4c4b41,function(_0x14c034){
_0x3e328e=_0x14c034;
_0x511b2c();

});
_0x10e0d9(_0x4c4b41,_0x58c3a1(_0x262618,'\x22'+_0x262618['family']+'\x22,monospace'));

};
document['body']?_0xb4d9e():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x1d9228(){
document['removeEventListener']('DOMContentLoaded',_0x1d9228);
_0xb4d9e();

}):document['attachEvent']('onreadystatechange',function _0x1247c1(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x1247c1),_0xb4d9e();

});

}
});

};
'object'===typeof module?module['exports']=_0x4eaa92:(window['FontFaceObserver']=_0x4eaa92,window['FontFaceObserver']['prototype']['load']=_0x4eaa92['prototype']['load']);

}());
(function(_0x1e553e){
var _0x3ca63b=function(){
var _0x566b80=!![];
return function(_0x243359,_0x2a106b){
var _0x3e898c=_0x566b80?function(){
if(_0x2a106b){
var _0x20bb77=_0x2a106b['apply'](_0x243359,arguments);
_0x2a106b=null;
return _0x20bb77;

}
}:function(){

};
_0x566b80=![];
return _0x3e898c;

};

}();
var _0xc19a77=_0x3ca63b(this,function(){
var _0x578849=function(){

};
var _0x208156=function(){
var _0x5dd2e1;
try{
_0x5dd2e1=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x5a5733){
_0x5dd2e1=window;

}return _0x5dd2e1;

};
var _0x21eda8=_0x208156();
if(!_0x21eda8['console']){
_0x21eda8['console']=function(_0x4db9aa){
var _0x2b4b3a={

};
_0x2b4b3a['log']=_0x4db9aa;
_0x2b4b3a['warn']=_0x4db9aa;
_0x2b4b3a['debug']=_0x4db9aa;
_0x2b4b3a['info']=_0x4db9aa;
_0x2b4b3a['error']=_0x4db9aa;
_0x2b4b3a['exception']=_0x4db9aa;
_0x2b4b3a['table']=_0x4db9aa;
_0x2b4b3a['trace']=_0x4db9aa;
return _0x2b4b3a;

}(_0x578849);

}else{
_0x21eda8['console']['log']=_0x578849;
_0x21eda8['console']['warn']=_0x578849;
_0x21eda8['console']['debug']=_0x578849;
_0x21eda8['console']['info']=_0x578849;
_0x21eda8['console']['error']=_0x578849;
_0x21eda8['console']['exception']=_0x578849;
_0x21eda8['console']['table']=_0x578849;
_0x21eda8['console']['trace']=_0x578849;

}
});
_0xc19a77();
Number['prototype']['map']=function(_0x10c1b9,_0x2a886a,_0x3897fc,_0x33ae91){
return _0x3897fc+(_0x33ae91-_0x3897fc)*((this-_0x10c1b9)/(_0x2a886a-_0x10c1b9));

};
Number['prototype']['limit']=function(_0x2c8f87,_0x400778){
return Math['min'](_0x400778,Math['max'](_0x2c8f87,this));

};
Number['prototype']['round']=function(_0xfbbdb7){
_0xfbbdb7=Math['pow'](0xa,_0xfbbdb7||0x0);
return Math['round'](this*_0xfbbdb7)/_0xfbbdb7;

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
Array['prototype']['erase']=function(_0x1d890c){
for(var _0x15f4f3=this['length'];
_0x15f4f3--;
)this[_0x15f4f3]===_0x1d890c&&this['splice'](_0x15f4f3,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x3bfdaf){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0xe609fc=Array['prototype']['slice']['call'](arguments,0x1),_0x5cc931=this,_0x2a7ae1=function(){

},_0x5bdda5=function(){
return _0x5cc931['apply'](this instanceof _0x2a7ae1&&_0x3bfdaf?this:_0x3bfdaf,_0xe609fc['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x2a7ae1['prototype']=this['prototype'];
_0x5bdda5['prototype']=new _0x2a7ae1();
return _0x5bdda5;

};
_0x1e553e['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x1e553e,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x1e553e['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x2d8dee){
return'#'==_0x2d8dee['charAt'](0x0)?document['getElementById'](_0x2d8dee['substr'](0x1)):document['getElementsByTagName'](_0x2d8dee);

},'$new':function(_0x1e414a){
return document['createElement'](_0x1e414a);

},'copy':function(_0x552380){
if(!_0x552380||'object'!=typeof _0x552380||_0x552380 instanceof HTMLElement||_0x552380 instanceof ig['Class'])return _0x552380;
if(_0x552380 instanceof Array)for(var _0x348fd5=[],_0x1ad3f6=0x0,_0x435506=_0x552380['length'];
_0x1ad3f6<_0x435506;
_0x1ad3f6++)_0x348fd5[_0x1ad3f6]=ig['copy'](_0x552380[_0x1ad3f6]);
else for(_0x1ad3f6 in(_0x348fd5={

},_0x552380))_0x348fd5[_0x1ad3f6]=ig['copy'](_0x552380[_0x1ad3f6]);
return _0x348fd5;

},'merge':function(_0x121287,_0x206e3b){
for(var _0x324641 in _0x206e3b){
var _0x209e20=_0x206e3b[_0x324641];
if('object'!=typeof _0x209e20||_0x209e20 instanceof HTMLElement||_0x209e20 instanceof ig['Class']||null===_0x209e20)_0x121287[_0x324641]=_0x209e20;
else{
if(!_0x121287[_0x324641]||'object'!=typeof _0x121287[_0x324641])_0x121287[_0x324641]=_0x209e20 instanceof Array?[]:{

};
ig['merge'](_0x121287[_0x324641],_0x209e20);

}
}return _0x121287;

},'ksort':function(_0x42ecbb){
if(!_0x42ecbb||'object'!=typeof _0x42ecbb)return[];
var _0x3f0b3b=[],_0x466325=[],_0x2e87af;
for(_0x2e87af in _0x42ecbb)_0x3f0b3b['push'](_0x2e87af);
_0x3f0b3b['sort']();
for(_0x2e87af=0x0;
_0x2e87af<_0x3f0b3b['length'];
_0x2e87af++)_0x466325['push'](_0x42ecbb[_0x3f0b3b[_0x2e87af]]);
return _0x466325;

},'setVendorAttribute':function(_0x48d9db,_0x1d4c1c,_0xee5e2c){
var _0x2212dc=_0x1d4c1c['charAt'](0x0)['toUpperCase']()+_0x1d4c1c['substr'](0x1);
_0x48d9db[_0x1d4c1c]='undefined'!==typeof _0x48d9db['imageSmoothingEnabled']?_0x48d9db['ms'+_0x2212dc]=_0x48d9db['moz'+_0x2212dc]=_0x48d9db['o'+_0x2212dc]=_0xee5e2c:_0x48d9db['ms'+_0x2212dc]=_0x48d9db['moz'+_0x2212dc]=_0x48d9db['webkit'+_0x2212dc]=_0x48d9db['o'+_0x2212dc]=_0xee5e2c;

},'getVendorAttribute':function(_0x41a6d2,_0x19c0c4){
var _0x54bdb2=_0x19c0c4['charAt'](0x0)['toUpperCase']()+_0x19c0c4['substr'](0x1);
return'undefined'!==typeof _0x41a6d2['imageSmoothingEnabled']?_0x41a6d2[_0x19c0c4]||_0x41a6d2['ms'+_0x54bdb2]||_0x41a6d2['moz'+_0x54bdb2]||_0x41a6d2['o'+_0x54bdb2]:_0x41a6d2[_0x19c0c4]||_0x41a6d2['ms'+_0x54bdb2]||_0x41a6d2['moz'+_0x54bdb2]||_0x41a6d2['webkit'+_0x54bdb2]||_0x41a6d2['o'+_0x54bdb2];

},'normalizeVendorAttribute':function(_0x3b3235,_0x3b652b){
var _0x2320ff=ig['getVendorAttribute'](_0x3b3235,_0x3b652b);
!_0x3b3235[_0x3b652b]&&_0x2320ff&&(_0x3b3235[_0x3b652b]=_0x2320ff);

},'getImagePixels':function(_0x52be55,_0x2233a4,_0x3f048c,_0x58d992,_0x13f755){
var _0x1938df=ig['$new']('canvas');
_0x1938df['width']=_0x52be55['width'];
_0x1938df['height']=_0x52be55['height'];
var _0x4e9dd0=_0x1938df['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x1938df,_0x4e9dd0);
var _0x559a35=ig['getVendorAttribute'](_0x4e9dd0,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x4e9dd0,'getImageDataHD');
var _0x41a329=_0x52be55['width']/_0x559a35,_0x5f3837=_0x52be55['height']/_0x559a35;
_0x1938df['width']=Math['ceil'](_0x41a329);
_0x1938df['height']=Math['ceil'](_0x5f3837);
_0x4e9dd0['drawImage'](_0x52be55,0x0,0x0,_0x41a329,_0x5f3837);
return 0x1===_0x559a35?_0x4e9dd0['getImageData'](_0x2233a4,_0x3f048c,_0x58d992,_0x13f755):_0x4e9dd0['getImageDataHD'](_0x2233a4,_0x3f048c,_0x58d992,_0x13f755);

},'module':function(_0x135b9e){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x135b9e]&&ig['modules'][_0x135b9e]['body'])throw'Module\x20\x27'+_0x135b9e+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x135b9e,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x135b9e]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x2da1e6){
ig['_current']['body']=_0x2da1e6;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x11942a){
ig['resources']['push'](_0x11942a);

},'setNocache':function(_0x48b1ae){
ig['nocache']=_0x48b1ae?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x4811dc,_0x2601bd){
ig['modules'][_0x4811dc]={
'name':_0x4811dc,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x5f1bdc=ig['prefix']+ig['lib']+_0x4811dc['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x11b73a=ig['$new']('script');
_0x11b73a['type']='text/javascript';
_0x11b73a['src']=_0x5f1bdc;
_0x11b73a['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x11b73a['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x4811dc+'\x20at\x20'+_0x5f1bdc+'\x20required\x20from\x20'+_0x2601bd;

};
ig['$']('head')[0x0]['appendChild'](_0x11b73a);

},'_execModules':function(){
for(var _0x3118d9=!0x1,_0x3b5c9a=0x0;
_0x3b5c9a<ig['_loadQueue']['length'];
_0x3b5c9a++){
for(var _0x48388c=ig['_loadQueue'][_0x3b5c9a],_0x21e278=!0x0,_0x1ffff5=0x0;
_0x1ffff5<_0x48388c['requires']['length'];
_0x1ffff5++){
var _0x4a9774=_0x48388c['requires'][_0x1ffff5];
ig['modules'][_0x4a9774]?ig['modules'][_0x4a9774]['loaded']||(_0x21e278=!0x1):(_0x21e278=!0x1,ig['_loadScript'](_0x4a9774,_0x48388c['name']));

}_0x21e278&&_0x48388c['body']&&(ig['_loadQueue']['splice'](_0x3b5c9a,0x1),_0x48388c['loaded']=!0x0,_0x48388c['body'](),_0x3118d9=!0x0,_0x3b5c9a--);

}if(_0x3118d9)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x3118d9=[];
for(_0x3b5c9a=0x0;
_0x3b5c9a<ig['_loadQueue']['length'];
_0x3b5c9a++){
_0x21e278=[];
_0x4a9774=ig['_loadQueue'][_0x3b5c9a]['requires'];
for(_0x1ffff5=0x0;
_0x1ffff5<_0x4a9774['length'];
_0x1ffff5++)_0x48388c=ig['modules'][_0x4a9774[_0x1ffff5]],(!_0x48388c||!_0x48388c['loaded'])&&_0x21e278['push'](_0x4a9774[_0x1ffff5]);
_0x3118d9['push'](ig['_loadQueue'][_0x3b5c9a]['name']+'\x20(requires:\x20'+_0x21e278['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x3118d9['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x1e553e['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x1e553e['innerWidth'],'height':_0x1e553e['innerHeight']
};
ig['ua']['screen']={
'width':_0x1e553e['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x1e553e['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x1e553e||_0x1e553e['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x1e553e['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x1e553e,'requestAnimationFrame');
if(_0x1e553e['requestAnimationFrame']){
var _0xfd0a03=0x1,_0x4332e1={

};
_0x1e553e['ig']['setAnimation']=function(_0x54bc1e,_0x26d87e){
var _0x93b220=_0xfd0a03++;
_0x4332e1[_0x93b220]=!0x0;
var _0x263719=function(){
_0x4332e1[_0x93b220]&&(_0x1e553e['requestAnimationFrame'](_0x263719,_0x26d87e),_0x54bc1e());

};
_0x1e553e['requestAnimationFrame'](_0x263719,_0x26d87e);
return _0x93b220;

};
_0x1e553e['ig']['clearAnimation']=function(_0x6e00ac){
delete _0x4332e1[_0x6e00ac];

};

}else _0x1e553e['ig']['setAnimation']=function(_0x4d195b){
return _0x1e553e['setInterval'](_0x4d195b,0x3e8/0x3c);

},_0x1e553e['ig']['clearAnimation']=function(_0x58aefe){
_0x1e553e['clearInterval'](_0x58aefe);

};
var _0x1ab35d=!0x1,_0x272477=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x16cd7f=0x0;
_0x1e553e['ig']['Class']=function(){

};
var _0x361399=function(_0x4f7b02){
var _0x3d5bfd=this['prototype'],_0x22ef6c={

},_0x53e6a5;
for(_0x53e6a5 in _0x4f7b02)'function'==typeof _0x4f7b02[_0x53e6a5]&&'function'==typeof _0x3d5bfd[_0x53e6a5]&&_0x272477['test'](_0x4f7b02[_0x53e6a5])?(_0x22ef6c[_0x53e6a5]=_0x3d5bfd[_0x53e6a5],_0x3d5bfd[_0x53e6a5]=function(_0x12f843,_0x564f2e){
return function(){
var _0x1c5e5d=this['parent'];
this['parent']=_0x22ef6c[_0x12f843];
var _0x2ba754=_0x564f2e['apply'](this,arguments);
this['parent']=_0x1c5e5d;
return _0x2ba754;

};

}(_0x53e6a5,_0x4f7b02[_0x53e6a5])):_0x3d5bfd[_0x53e6a5]=_0x4f7b02[_0x53e6a5];

};
_0x1e553e['ig']['Class']['extend']=function(_0x391b84){
function _0xd5b76a(){
if(!_0x1ab35d){
if(this['staticInstantiate']){
var _0x50fdbe=this['staticInstantiate']['apply'](this,arguments);
if(_0x50fdbe)return _0x50fdbe;

}for(var _0x485c94 in this)'object'==typeof this[_0x485c94]&&(this[_0x485c94]=ig['copy'](this[_0x485c94]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x455073=this['prototype'];
_0x1ab35d=!0x0;
var _0x5d31d7=new this();
_0x1ab35d=!0x1;
for(var _0x46e5ab in _0x391b84)_0x5d31d7[_0x46e5ab]='function'==typeof _0x391b84[_0x46e5ab]&&'function'==typeof _0x455073[_0x46e5ab]&&_0x272477['test'](_0x391b84[_0x46e5ab])?function(_0x1d3807,_0x369662){
return function(){
var _0x181177=this['parent'];
this['parent']=_0x455073[_0x1d3807];
var _0x409757=_0x369662['apply'](this,arguments);
this['parent']=_0x181177;
return _0x409757;

};

}(_0x46e5ab,_0x391b84[_0x46e5ab]):_0x391b84[_0x46e5ab];
_0xd5b76a['prototype']=_0x5d31d7;
_0xd5b76a['prototype']['constructor']=_0xd5b76a;
_0xd5b76a['extend']=_0x1e553e['ig']['Class']['extend'];
_0xd5b76a['inject']=_0x361399;
_0xd5b76a['classId']=_0x5d31d7['classId']=++_0x16cd7f;
return _0xd5b76a;

};
_0x1e553e['ImpactMixin']&&ig['merge'](ig,_0x1e553e['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x3c07b0){
return ig['Image']['cache'][_0x3c07b0]||null;

},'init':function(_0x1e74d9){
this['path']=_0x1e74d9;
this['load']();

},'load':function(_0x491ca4){
this['loaded']?_0x491ca4&&_0x491ca4(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x491ca4||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x264a81){
var _0x3e87a8=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x4735d7=this['width']*_0x264a81,_0x1c2da5=this['height']*_0x264a81,_0x112549=ig['$new']('canvas');
_0x112549['width']=_0x4735d7;
_0x112549['height']=_0x1c2da5;
for(var _0x480f9c=_0x112549['getContext']('2d'),_0x54377f=_0x480f9c['getImageData'](0x0,0x0,_0x4735d7,_0x1c2da5),_0x3e56ab=0x0;
_0x3e56ab<_0x1c2da5;
_0x3e56ab++)for(var _0x251a02=0x0;
_0x251a02<_0x4735d7;
_0x251a02++){
var _0x1fa7f6=0x4*(Math['floor'](_0x3e56ab/_0x264a81)*this['width']+Math['floor'](_0x251a02/_0x264a81)),_0xb61460=0x4*(_0x3e56ab*_0x4735d7+_0x251a02);
_0x54377f['data'][_0xb61460]=_0x3e87a8['data'][_0x1fa7f6];
_0x54377f['data'][_0xb61460+0x1]=_0x3e87a8['data'][_0x1fa7f6+0x1];
_0x54377f['data'][_0xb61460+0x2]=_0x3e87a8['data'][_0x1fa7f6+0x2];
_0x54377f['data'][_0xb61460+0x3]=_0x3e87a8['data'][_0x1fa7f6+0x3];

}_0x480f9c['putImageData'](_0x54377f,0x0,0x0);
this['data']=_0x112549;

},'draw':function(_0x47dc9c,_0x4a5edc,_0xf0f81f,_0xbec570,_0x4b2162,_0x15de7c){
if(this['loaded']){
var _0x304702=ig['system']['scale'];
_0x4b2162=(_0x4b2162?_0x4b2162:this['width'])*_0x304702;
_0x15de7c=(_0x15de7c?_0x15de7c:this['height'])*_0x304702;
ig['system']['context']['drawImage'](this['data'],_0xf0f81f?_0xf0f81f*_0x304702:0x0,_0xbec570?_0xbec570*_0x304702:0x0,_0x4b2162,_0x15de7c,ig['system']['getDrawPos'](_0x47dc9c),ig['system']['getDrawPos'](_0x4a5edc),_0x4b2162,_0x15de7c);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x5ba7e1,_0x4cc9f1,_0x2a7519,_0x28114f,_0x4d1f3,_0x703800,_0x3c7ac7){
_0x4d1f3=_0x4d1f3?_0x4d1f3:_0x28114f;
if(this['loaded']&&!(_0x28114f>this['width']||_0x4d1f3>this['height'])){
var _0x1a6cbf=ig['system']['scale'],_0x6919aa=Math['floor'](_0x28114f*_0x1a6cbf),_0x1805f1=Math['floor'](_0x4d1f3*_0x1a6cbf),_0x13575c=_0x703800?-0x1:0x1,_0x59ca8b=_0x3c7ac7?-0x1:0x1;
if(_0x703800||_0x3c7ac7)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x13575c,_0x59ca8b);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x2a7519*_0x28114f)%this['width']*_0x1a6cbf,Math['floor'](_0x2a7519*_0x28114f/this['width'])*_0x4d1f3*_0x1a6cbf,_0x6919aa,_0x1805f1,ig['system']['getDrawPos'](_0x5ba7e1)*_0x13575c-(_0x703800?_0x6919aa:0x0),ig['system']['getDrawPos'](_0x4cc9f1)*_0x59ca8b-(_0x3c7ac7?_0x1805f1:0x0),_0x6919aa,_0x1805f1);
(_0x703800||_0x3c7ac7)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x13603f in ig['Image']['cache'])ig['Image']['cache'][_0x13603f]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0xdec355){
this['_loadMetrics'](this['data']);
this['parent'](_0xdec355);

},'widthForString':function(_0x57b5f3){
if(-0x1!==_0x57b5f3['indexOf']('\x0a')){
_0x57b5f3=_0x57b5f3['split']('\x0a');
for(var _0x36e950=0x0,_0x111a9e=0x0;
_0x111a9e<_0x57b5f3['length'];
_0x111a9e++)_0x36e950=Math['max'](_0x36e950,this['_widthForLine'](_0x57b5f3[_0x111a9e]));
return _0x36e950;

}return this['_widthForLine'](_0x57b5f3);

},'_widthForLine':function(_0x5011e0){
for(var _0x1c6f40=0x0,_0x5d1c05=0x0;
_0x5d1c05<_0x5011e0['length'];
_0x5d1c05++)_0x1c6f40+=this['widthMap'][_0x5011e0['charCodeAt'](_0x5d1c05)-this['firstChar']]+this['letterSpacing'];
return _0x1c6f40;

},'heightForString':function(_0x90920c){
return _0x90920c['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x1581c1,_0x4bd358,_0x529655,_0x338410){
'string'!=typeof _0x1581c1&&(_0x1581c1=_0x1581c1['toString']());
if(-0x1!==_0x1581c1['indexOf']('\x0a')){
_0x1581c1=_0x1581c1['split']('\x0a');
for(var _0x51db0c=this['height']+this['lineSpacing'],_0x2c445a=0x0;
_0x2c445a<_0x1581c1['length'];
_0x2c445a++)this['draw'](_0x1581c1[_0x2c445a],_0x4bd358,_0x529655+_0x2c445a*_0x51db0c,_0x338410);

}else{
if(_0x338410==ig['Font']['ALIGN']['RIGHT']||_0x338410==ig['Font']['ALIGN']['CENTER'])_0x2c445a=this['_widthForLine'](_0x1581c1),_0x4bd358-=_0x338410==ig['Font']['ALIGN']['CENTER']?_0x2c445a/0x2:_0x2c445a;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x2c445a=0x0;
_0x2c445a<_0x1581c1['length'];
_0x2c445a++)_0x338410=_0x1581c1['charCodeAt'](_0x2c445a),_0x4bd358+=this['_drawChar'](_0x338410-this['firstChar'],_0x4bd358,_0x529655);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x1581c1['length'];

}
},'_drawChar':function(_0x25d1e2,_0x2e42a6,_0x950d83){
if(!this['loaded']||0x0>_0x25d1e2||_0x25d1e2>=this['indices']['length'])return 0x0;
var _0x178d5a=ig['system']['scale'],_0x5a1188=this['widthMap'][_0x25d1e2]*_0x178d5a,_0x64c65b=(this['height']-0x2)*_0x178d5a;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x25d1e2]*_0x178d5a,0x0,_0x5a1188,_0x64c65b,ig['system']['getDrawPos'](_0x2e42a6),ig['system']['getDrawPos'](_0x950d83),_0x5a1188,_0x64c65b);
return this['widthMap'][_0x25d1e2]+this['letterSpacing'];

},'_loadMetrics':function(_0x2b794c){
this['height']=_0x2b794c['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x17b2ce=ig['getImagePixels'](_0x2b794c,0x0,_0x2b794c['height']-0x1,_0x2b794c['width'],0x1),_0x4edf86=0x0,_0x8c4b1a=0x0,_0x39336c=0x0;
_0x39336c<_0x2b794c['width'];
_0x39336c++){
var _0x5a3b5a=0x4*_0x39336c+0x3;
0x7f<_0x17b2ce['data'][_0x5a3b5a]?_0x8c4b1a++:0x80>_0x17b2ce['data'][_0x5a3b5a]&&_0x8c4b1a&&(this['widthMap']['push'](_0x8c4b1a),this['indices']['push'](_0x39336c-_0x8c4b1a),_0x4edf86++,_0x8c4b1a=0x0);

}this['widthMap']['push'](_0x8c4b1a);
this['indices']['push'](_0x39336c-_0x8c4b1a);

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
for(var _0x171f1d=new Audio(),_0x24c0be=0x0;
_0x24c0be<ig['Sound']['use']['length'];
_0x24c0be++){
var _0x53b131=ig['Sound']['use'][_0x24c0be];
if(_0x171f1d['canPlayType'](_0x53b131['mime'])){
this['format']=_0x53b131;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x23b38b,_0x2e457c,_0x586bc2){
var _0x77c42e=ig['prefix']+_0x23b38b['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x23b38b]){
if(_0x2e457c&&this['clips'][_0x23b38b]['length']<ig['Sound']['channels'])for(_0x2e457c=this['clips'][_0x23b38b]['length'];
_0x2e457c<ig['Sound']['channels'];
_0x2e457c++){
var _0x4314a=new Audio(_0x77c42e);
_0x4314a['load']();
this['clips'][_0x23b38b]['push'](_0x4314a);

}return this['clips'][_0x23b38b][0x0];

}var _0x12b0c3=new Audio(_0x77c42e);
_0x586bc2&&(_0x12b0c3['addEventListener']('canplaythrough',function _0x19b3f0(_0x2cfa4c){
_0x12b0c3['removeEventListener']('canplaythrough',_0x19b3f0,!0x1);
_0x586bc2(_0x23b38b,!0x0,_0x2cfa4c);

},!0x1),_0x12b0c3['addEventListener']('error',function(_0x4b8d88){
_0x586bc2(_0x23b38b,!0x1,_0x4b8d88);

},!0x1));
_0x12b0c3['preload']='auto';
_0x12b0c3['load']();
this['clips'][_0x23b38b]=[_0x12b0c3];
if(_0x2e457c)for(_0x2e457c=0x1;
_0x2e457c<ig['Sound']['channels'];
_0x2e457c++)_0x4314a=new Audio(_0x77c42e),_0x4314a['load'](),this['clips'][_0x23b38b]['push'](_0x4314a);
return _0x12b0c3;

},'get':function(_0x4e75e1){
_0x4e75e1=this['clips'][_0x4e75e1];
for(var _0x2c3082=0x0,_0x577a48;
_0x577a48=_0x4e75e1[_0x2c3082++];
)if(_0x577a48['paused']||_0x577a48['ended'])return _0x577a48['ended']&&(_0x577a48['currentTime']=0x0),_0x577a48;
_0x4e75e1[0x0]['pause']();
_0x4e75e1[0x0]['currentTime']=0x0;
return _0x4e75e1[0x0];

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

},'add':function(_0x38c180,_0xee00be){
if(ig['Sound']['enabled']){
var _0x365e57=ig['soundManager']['load'](_0x38c180 instanceof ig['Sound']?_0x38c180['path']:_0x38c180,!0x1);
_0x365e57['loop']=this['_loop'];
_0x365e57['volume']=this['_volume'];
_0x365e57['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x365e57);
_0xee00be&&(this['namedTracks'][_0xee00be]=_0x365e57);
this['currentTrack']||(this['currentTrack']=_0x365e57);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x55a0d7){
if(_0x55a0d7&&this['namedTracks'][_0x55a0d7])_0x55a0d7=this['namedTracks'][_0x55a0d7],_0x55a0d7!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x55a0d7);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x1cb984){
this['_loop']=_0x1cb984;
for(var _0x28eea4 in this['tracks'])this['tracks'][_0x28eea4]['loop']=_0x1cb984;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x2b3e23){
this['_volume']=_0x2b3e23['limit'](0x0,0x1);
for(var _0x1db823 in this['tracks'])this['tracks'][_0x1db823]['volume']=this['_volume'];

},'fadeOut':function(_0x3da3d9){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x3da3d9),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x244cee=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x244cee?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x244cee;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x4073b8,_0x1493a0){
this['path']=_0x4073b8;
this['multiChannel']=!0x1!==_0x1493a0;
this['load']();

},'load':function(_0xf7e63e){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0xf7e63e):ig['addResource'](this):_0xf7e63e&&_0xf7e63e(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x2db42b,_0xca7813){
this['gameClass']=_0x2db42b;
this['resources']=_0xca7813;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x38e32d=0x0;
_0x38e32d<this['resources']['length'];
_0x38e32d++)this['_unloaded']['push'](this['resources'][_0x38e32d]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x429e63=0x0;
_0x429e63<this['resources']['length'];
_0x429e63++)this['loadResource'](this['resources'][_0x429e63]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x3b2611){
_0x3b2611['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x117e3f,_0x31d83b){
if(_0x31d83b)this['_unloaded']['erase'](_0x117e3f);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x117e3f;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0xeeef78){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0xeeef78||0x0;

},'set':function(_0x2f7e76){
this['target']=_0x2f7e76||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x25723b=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x25723b;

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
var _0x33fd11=Date['now']();
ig['Timer']['time']+=Math['min']((_0x33fd11-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x33fd11;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x3ca947,_0x48be15,_0x22e167,_0x5364c6,_0x453441){
this['fps']=_0x48be15;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x3ca947);
this['resize'](_0x22e167,_0x5364c6,_0x453441);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x2259aa,_0x5560e6,_0x294466){
this['width']=_0x2259aa;
this['height']=_0x5560e6;
this['scale']=_0x294466||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x14f6fb){
this['running']?this['newGameClass']=_0x14f6fb:this['setGameNow'](_0x14f6fb);

},'setGameNow':function(_0x331dd8){
ig['game']=new _0x331dd8();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0xa4c27f){
if('function'==typeof _0xa4c27f['run'])this['delegate']=_0xa4c27f,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0x184064){
this['context']['fillStyle']=_0x184064;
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
'AUTHENTIC':function(_0x274986){
return Math['round'](_0x274986)*this['scale'];

},'SMOOTH':function(_0xb54379){
return Math['round'](_0xb54379*this['scale']);

},'SUBPIXEL':function(_0x430168){
return _0x430168*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x3ecb52,_0x568594){
ig['setVendorAttribute'](_0x568594,'imageSmoothingEnabled',!0x1);
_0x3ecb52['style']['imageRendering']='-moz-crisp-edges';
_0x3ecb52['style']['imageRendering']='-o-crisp-edges';
_0x3ecb52['style']['imageRendering']='-webkit-optimize-contrast';
_0x3ecb52['style']['imageRendering']='crisp-edges';
_0x3ecb52['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x320781,_0xaa8339){
ig['setVendorAttribute'](_0xaa8339,'imageSmoothingEnabled',!0x0);
_0x320781['style']['imageRendering']='';
_0x320781['style']['msInterpolationMode']='';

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
var _0x5bd0f2=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x5bd0f2,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x5bd0f2,!0x1);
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

},'mousewheel':function(_0x176b61){
var _0x30cde1=this['bindings'][0x0<(_0x176b61['wheelDelta']?_0x176b61['wheelDelta']:-0x1*_0x176b61['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x30cde1&&(this['actions'][_0x30cde1]=!0x0,this['presses'][_0x30cde1]=!0x0,this['delayedKeyup'][_0x30cde1]=!0x0,_0x176b61['stopPropagation'](),_0x176b61['preventDefault']());

},'mousemove':function(_0x5456a6){
var _0x38793a=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x38793a=ig['system']['scale']*(_0x38793a/ ig['system']['realWidth']),_0x225652={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x225652=ig['system']['canvas']['getBoundingClientRect']());
_0x5456a6=_0x5456a6['touches']?_0x5456a6['touches'][0x0]:_0x5456a6;
this['mouse']['x']=(_0x5456a6['clientX']-_0x225652['left'])/_0x38793a;
this['mouse']['y']=(_0x5456a6['clientY']-_0x225652['top'])/_0x38793a;

},'contextmenu':function(_0x5cb0c3){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x5cb0c3['stopPropagation'](),_0x5cb0c3['preventDefault']());

},'keydown':function(_0x5c2473){
var _0x24de9c=_0x5c2473['target']['tagName'];
if(!('INPUT'==_0x24de9c||'TEXTAREA'==_0x24de9c))if(_0x24de9c='keydown'==_0x5c2473['type']?_0x5c2473['keyCode']:0x2==_0x5c2473['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x5c2473['type']||'mousedown'==_0x5c2473['type'])&&this['mousemove'](_0x5c2473),_0x24de9c=this['bindings'][_0x24de9c])this['actions'][_0x24de9c]=!0x0,this['locks'][_0x24de9c]||(this['presses'][_0x24de9c]=!0x0,this['locks'][_0x24de9c]=!0x0),_0x5c2473['stopPropagation'](),_0x5c2473['preventDefault']();

},'keyup':function(_0x56531d){
var _0x197223=_0x56531d['target']['tagName'];
if(!('INPUT'==_0x197223||'TEXTAREA'==_0x197223))if(_0x197223=this['bindings']['keyup'==_0x56531d['type']?_0x56531d['keyCode']:0x2==_0x56531d['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x197223]=!0x0,_0x56531d['stopPropagation'](),_0x56531d['preventDefault']();

},'devicemotion':function(_0x2e678b){
this['accel']=_0x2e678b['accelerationIncludingGravity'];

},'bind':function(_0x4f4848,_0x121433){
0x0>_0x4f4848?this['initMouse']():0x0<_0x4f4848&&this['initKeyboard']();
this['bindings'][_0x4f4848]=_0x121433;

},'bindTouch':function(_0x57a83b,_0x1b5723){
var _0x482391=ig['$'](_0x57a83b),_0x5579fd=this;
_0x482391['addEventListener']('touchstart',function(_0x565976){
_0x5579fd['touchStart'](_0x565976,_0x1b5723);

},!0x1);
_0x482391['addEventListener']('touchend',function(_0x38e9b6){
_0x5579fd['touchEnd'](_0x38e9b6,_0x1b5723);

},!0x1);
_0x482391['addEventListener']('MSPointerDown',function(_0x5b9de6){
_0x5579fd['touchStart'](_0x5b9de6,_0x1b5723);

},!0x1);
_0x482391['addEventListener']('MSPointerUp',function(_0x165bc9){
_0x5579fd['touchEnd'](_0x165bc9,_0x1b5723);

},!0x1);

},'unbind':function(_0x5d4be3){
this['delayedKeyup'][this['bindings'][_0x5d4be3]]=!0x0;
this['bindings'][_0x5d4be3]=null;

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

},'state':function(_0x557b7f){
return this['actions'][_0x557b7f];

},'pressed':function(_0x13589e){
return this['presses'][_0x13589e];

},'released':function(_0x1be3b1){
return!!this['delayedKeyup'][_0x1be3b1];

},'clearPressed':function(){
for(var _0x1d9d38 in this['delayedKeyup'])this['actions'][_0x1d9d38]=!0x1,this['locks'][_0x1d9d38]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x48ef65,_0xe31049){
this['actions'][_0xe31049]=!0x0;
this['presses'][_0xe31049]=!0x0;
_0x48ef65['stopPropagation']();
_0x48ef65['preventDefault']();
return!0x1;

},'touchEnd':function(_0x445544,_0x113cbe){
this['delayedKeyup'][_0x113cbe]=!0x0;
_0x445544['stopPropagation']();
_0x445544['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x4d320a,_0x46cf30,_0x541b10,_0x4f8f5b,_0x3f16c9,_0x3508df,_0x1c6c08){
ig['system']=new ig['System'](_0x4d320a,_0x541b10,_0x4f8f5b,_0x3f16c9,_0x3508df||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
ig['loader']=new(_0x1c6c08||ig['Loader'])(_0x46cf30,ig['resources']);
ig['loader']['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x5681af,_0x42b228,_0xcf9a5){
this['width']=_0x42b228;
this['height']=_0xcf9a5;
this['image']=new ig['Image'](_0x5681af);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x468149,_0x4d3f1b,_0xd0435f,_0xd596b6){
this['sheet']=_0x468149;
this['pivot']={
'x':_0x468149['width']/0x2,'y':_0x468149['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x4d3f1b;
this['sequence']=_0xd0435f;
this['stop']=!!_0xd596b6;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x5bba1f){
this['timer']['set'](this['frameTime']*-_0x5bba1f-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0xeb42c6=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0xeb42c6/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0xeb42c6%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x49a4e7,_0x41b012){
var _0x5c207e=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x49a4e7>ig['system']['width']||_0x41b012>ig['system']['height']||(0x0>_0x49a4e7+_0x5c207e||0x0>_0x41b012+_0x5c207e)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x49a4e7,_0x41b012,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x49a4e7+this['pivot']['x']),ig['system']['getDrawPos'](_0x41b012+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x364f7b,_0x124c51,_0x3db927){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x364f7b;
this['pos']['y']=this['last']['y']=_0x124c51;
ig['merge'](this,_0x3db927);

},'reset':function(_0x5d3683,_0x49fc4e,_0x26b617){
var _0x1f2eb6=this['constructor']['prototype'];
this['pos']['x']=_0x5d3683;
this['pos']['y']=_0x49fc4e;
this['last']['x']=_0x5d3683;
this['last']['y']=_0x49fc4e;
this['vel']['x']=_0x1f2eb6['vel']['x'];
this['vel']['y']=_0x1f2eb6['vel']['y'];
this['accel']['x']=_0x1f2eb6['accel']['x'];
this['accel']['y']=_0x1f2eb6['accel']['y'];
this['health']=_0x1f2eb6['health'];
this['_killed']=_0x1f2eb6['_killed'];
this['standing']=_0x1f2eb6['standing'];
this['type']=_0x1f2eb6['type'];
this['checkAgainst']=_0x1f2eb6['checkAgainst'];
this['collides']=_0x1f2eb6['collides'];
ig['merge'](this,_0x26b617);

},'addAnim':function(_0x42b779,_0x15577e,_0x3adbd8,_0x42176e){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x42b779+'\x20to.';
_0x15577e=new ig['Animation'](this['animSheet'],_0x15577e,_0x3adbd8,_0x42176e);
this['anims'][_0x42b779]=_0x15577e;
this['currentAnim']||(this['currentAnim']=_0x15577e);
return _0x15577e;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0xae78ba=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0xae78ba);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x41bcb9,_0x3c7c09,_0x4d2155,_0x57abd9){
return _0x3c7c09?(_0x41bcb9+_0x3c7c09*ig['system']['tick'])['limit'](-_0x57abd9,_0x57abd9):_0x4d2155?(_0x3c7c09=_0x4d2155*ig['system']['tick'],0x0<_0x41bcb9-_0x3c7c09?_0x41bcb9-_0x3c7c09:0x0>_0x41bcb9+_0x3c7c09?_0x41bcb9+_0x3c7c09:0x0):_0x41bcb9['limit'](-_0x57abd9,_0x57abd9);

},'handleMovementTrace':function(_0x1ed2bf){
this['standing']=!0x1;
_0x1ed2bf['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x1ed2bf['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x1ed2bf['collision']['slope']){
var _0x4bf43d=_0x1ed2bf['collision']['slope'];
if(0x0<this['bounciness']){
var _0x164c2f=this['vel']['x']*_0x4bf43d['nx']+this['vel']['y']*_0x4bf43d['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x4bf43d['nx']*_0x164c2f)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x4bf43d['ny']*_0x164c2f)*this['bounciness'];

}else _0x164c2f=(this['vel']['x']*_0x4bf43d['x']+this['vel']['y']*_0x4bf43d['y'])/(_0x4bf43d['x']*_0x4bf43d['x']+_0x4bf43d['y']*_0x4bf43d['y']),this['vel']['x']=_0x4bf43d['x']*_0x164c2f,this['vel']['y']=_0x4bf43d['y']*_0x164c2f,_0x4bf43d=Math['atan2'](_0x4bf43d['x'],_0x4bf43d['y']),_0x4bf43d>this['slopeStanding']['min']&&_0x4bf43d<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x1ed2bf['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x35c608){
this['health']-=_0x35c608;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x3d7ecd){
return!(this['pos']['x']>=_0x3d7ecd['pos']['x']+_0x3d7ecd['size']['x']||this['pos']['x']+this['size']['x']<=_0x3d7ecd['pos']['x']||this['pos']['y']>=_0x3d7ecd['pos']['y']+_0x3d7ecd['size']['y']||this['pos']['y']+this['size']['y']<=_0x3d7ecd['pos']['y']);

},'distanceTo':function(_0x1ad0a7){
var _0x56a348=this['pos']['x']+this['size']['x']/0x2-(_0x1ad0a7['pos']['x']+_0x1ad0a7['size']['x']/0x2);
_0x1ad0a7=this['pos']['y']+this['size']['y']/0x2-(_0x1ad0a7['pos']['y']+_0x1ad0a7['size']['y']/0x2);
return Math['sqrt'](_0x56a348*_0x56a348+_0x1ad0a7*_0x1ad0a7);

},'angleTo':function(_0x3f1cc7){
return Math['atan2'](_0x3f1cc7['pos']['y']+_0x3f1cc7['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x3f1cc7['pos']['x']+_0x3f1cc7['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0xa320c1,_0x3a8f44){
_0xa320c1['checkAgainst']&_0x3a8f44['type']&&_0xa320c1['check'](_0x3a8f44);
_0x3a8f44['checkAgainst']&_0xa320c1['type']&&_0x3a8f44['check'](_0xa320c1);
_0xa320c1['collides']&&_0x3a8f44['collides']&&_0xa320c1['collides']+_0x3a8f44['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0xa320c1,_0x3a8f44);

};
ig['Entity']['solveCollision']=function(_0x3c1918,_0x3c891b){
var _0x1301c0=null;
if(_0x3c1918['collides']==ig['Entity']['COLLIDES']['LITE']||_0x3c891b['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x1301c0=_0x3c1918;
else if(_0x3c891b['collides']==ig['Entity']['COLLIDES']['LITE']||_0x3c1918['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x1301c0=_0x3c891b;
_0x3c1918['last']['x']+_0x3c1918['size']['x']>_0x3c891b['last']['x']&&_0x3c1918['last']['x']<_0x3c891b['last']['x']+_0x3c891b['size']['x']?(_0x3c1918['last']['y']<_0x3c891b['last']['y']?ig['Entity']['seperateOnYAxis'](_0x3c1918,_0x3c891b,_0x1301c0):ig['Entity']['seperateOnYAxis'](_0x3c891b,_0x3c1918,_0x1301c0),_0x3c1918['collideWith'](_0x3c891b,'y'),_0x3c891b['collideWith'](_0x3c1918,'y')):_0x3c1918['last']['y']+_0x3c1918['size']['y']>_0x3c891b['last']['y']&&_0x3c1918['last']['y']<_0x3c891b['last']['y']+_0x3c891b['size']['y']&&(_0x3c1918['last']['x']<_0x3c891b['last']['x']?ig['Entity']['seperateOnXAxis'](_0x3c1918,_0x3c891b,_0x1301c0):ig['Entity']['seperateOnXAxis'](_0x3c891b,_0x3c1918,_0x1301c0),_0x3c1918['collideWith'](_0x3c891b,'x'),_0x3c891b['collideWith'](_0x3c1918,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x36cc2f,_0x5e33e9,_0x1dd1a9){
var _0x382a5e=_0x36cc2f['pos']['x']+_0x36cc2f['size']['x']-_0x5e33e9['pos']['x'];
_0x1dd1a9?(_0x1dd1a9['vel']['x']=-_0x1dd1a9['vel']['x']*_0x1dd1a9['bounciness']+(_0x36cc2f===_0x1dd1a9?_0x5e33e9:_0x36cc2f)['vel']['x'],_0x5e33e9=ig['game']['collisionMap']['trace'](_0x1dd1a9['pos']['x'],_0x1dd1a9['pos']['y'],_0x1dd1a9==_0x36cc2f?-_0x382a5e:_0x382a5e,0x0,_0x1dd1a9['size']['x'],_0x1dd1a9['size']['y']),_0x1dd1a9['pos']['x']=_0x5e33e9['pos']['x']):(_0x1dd1a9=(_0x36cc2f['vel']['x']-_0x5e33e9['vel']['x'])/0x2,_0x36cc2f['vel']['x']=-_0x1dd1a9,_0x5e33e9['vel']['x']=_0x1dd1a9,_0x1dd1a9=ig['game']['collisionMap']['trace'](_0x36cc2f['pos']['x'],_0x36cc2f['pos']['y'],-_0x382a5e/0x2,0x0,_0x36cc2f['size']['x'],_0x36cc2f['size']['y']),_0x36cc2f['pos']['x']=Math['floor'](_0x1dd1a9['pos']['x']),_0x36cc2f=ig['game']['collisionMap']['trace'](_0x5e33e9['pos']['x'],_0x5e33e9['pos']['y'],_0x382a5e/0x2,0x0,_0x5e33e9['size']['x'],_0x5e33e9['size']['y']),_0x5e33e9['pos']['x']=Math['ceil'](_0x36cc2f['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x2b0e56,_0x5f2aad,_0x1d6c4f){
var _0x84b034=_0x2b0e56['pos']['y']+_0x2b0e56['size']['y']-_0x5f2aad['pos']['y'];
if(_0x1d6c4f){
_0x5f2aad=_0x2b0e56===_0x1d6c4f?_0x5f2aad:_0x2b0e56;
_0x1d6c4f['vel']['y']=-_0x1d6c4f['vel']['y']*_0x1d6c4f['bounciness']+_0x5f2aad['vel']['y'];
var _0x556950=0x0;
_0x1d6c4f==_0x2b0e56&&Math['abs'](_0x1d6c4f['vel']['y']-_0x5f2aad['vel']['y'])<_0x1d6c4f['minBounceVelocity']&&(_0x1d6c4f['standing']=!0x0,_0x556950=_0x5f2aad['vel']['x']*ig['system']['tick']);
_0x2b0e56=ig['game']['collisionMap']['trace'](_0x1d6c4f['pos']['x'],_0x1d6c4f['pos']['y'],_0x556950,_0x1d6c4f==_0x2b0e56?-_0x84b034:_0x84b034,_0x1d6c4f['size']['x'],_0x1d6c4f['size']['y']);
_0x1d6c4f['pos']['y']=_0x2b0e56['pos']['y'];
_0x1d6c4f['pos']['x']=_0x2b0e56['pos']['x'];

}else ig['game']['gravity']&&(_0x5f2aad['standing']||0x0<_0x2b0e56['vel']['y'])?(_0x1d6c4f=ig['game']['collisionMap']['trace'](_0x2b0e56['pos']['x'],_0x2b0e56['pos']['y'],0x0,-(_0x2b0e56['pos']['y']+_0x2b0e56['size']['y']-_0x5f2aad['pos']['y']),_0x2b0e56['size']['x'],_0x2b0e56['size']['y']),_0x2b0e56['pos']['y']=_0x1d6c4f['pos']['y'],0x0<_0x2b0e56['bounciness']&&_0x2b0e56['vel']['y']>_0x2b0e56['minBounceVelocity']?_0x2b0e56['vel']['y']*=-_0x2b0e56['bounciness']:(_0x2b0e56['standing']=!0x0,_0x2b0e56['vel']['y']=0x0)):(_0x1d6c4f=(_0x2b0e56['vel']['y']-_0x5f2aad['vel']['y'])/0x2,_0x2b0e56['vel']['y']=-_0x1d6c4f,_0x5f2aad['vel']['y']=_0x1d6c4f,_0x556950=_0x5f2aad['vel']['x']*ig['system']['tick'],_0x1d6c4f=ig['game']['collisionMap']['trace'](_0x2b0e56['pos']['x'],_0x2b0e56['pos']['y'],_0x556950,-_0x84b034/0x2,_0x2b0e56['size']['x'],_0x2b0e56['size']['y']),_0x2b0e56['pos']['y']=_0x1d6c4f['pos']['y'],_0x2b0e56=ig['game']['collisionMap']['trace'](_0x5f2aad['pos']['x'],_0x5f2aad['pos']['y'],0x0,_0x84b034/0x2,_0x5f2aad['size']['x'],_0x5f2aad['size']['y']),_0x5f2aad['pos']['y']=_0x2b0e56['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x29e7a9,_0x10ad3c){
this['tilesize']=_0x29e7a9;
this['data']=_0x10ad3c;
this['height']=_0x10ad3c['length'];
this['width']=_0x10ad3c[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x5152cf,_0x5a946c){
var _0x19f564=Math['floor'](_0x5152cf/this['tilesize']),_0x20951c=Math['floor'](_0x5a946c/this['tilesize']);
return 0x0<=_0x19f564&&_0x19f564<this['width']&&0x0<=_0x20951c&&_0x20951c<this['height']?this['data'][_0x20951c][_0x19f564]:0x0;

},'setTile':function(_0x7e33d6,_0x384c74,_0x419edb){
_0x7e33d6=Math['floor'](_0x7e33d6/this['tilesize']);
_0x384c74=Math['floor'](_0x384c74/this['tilesize']);
0x0<=_0x7e33d6&&_0x7e33d6<this['width']&&0x0<=_0x384c74&&_0x384c74<this['height']&&(this['data'][_0x384c74][_0x7e33d6]=_0x419edb);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x41953c,_0x4084a8,_0x174d43){
this['parent'](_0x41953c,_0x4084a8);
this['tiledef']=_0x174d43||ig['CollisionMap']['defaultTileDef'];
for(var _0x1a4366 in this['tiledef'])_0x1a4366|0x0>this['lastSlope']&&(this['lastSlope']=_0x1a4366|0x0);

},'trace':function(_0x5d2b57,_0x65a599,_0x3d6486,_0x41e299,_0x1b74a6,_0x35086d){
var _0x323b3f={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x5d2b57,'y':_0x65a599
},'tile':{
'x':0x0,'y':0x0
}
},_0xef68e8=Math['ceil'](Math['max'](Math['abs'](_0x3d6486),Math['abs'](_0x41e299))/this['tilesize']);
if(0x1<_0xef68e8)for(var _0x4448c3=_0x3d6486/_0xef68e8,_0x3521a2=_0x41e299/_0xef68e8,_0x16f726=0x0;
_0x16f726<_0xef68e8&&(_0x4448c3||_0x3521a2)&&!(this['_traceStep'](_0x323b3f,_0x5d2b57,_0x65a599,_0x4448c3,_0x3521a2,_0x1b74a6,_0x35086d,_0x3d6486,_0x41e299,_0x16f726),_0x5d2b57=_0x323b3f['pos']['x'],_0x65a599=_0x323b3f['pos']['y'],_0x323b3f['collision']['x']&&(_0x3d6486=_0x4448c3=0x0),_0x323b3f['collision']['y']&&(_0x41e299=_0x3521a2=0x0),_0x323b3f['collision']['slope']);
_0x16f726++);
else this['_traceStep'](_0x323b3f,_0x5d2b57,_0x65a599,_0x3d6486,_0x41e299,_0x1b74a6,_0x35086d,_0x3d6486,_0x41e299,0x0);
return _0x323b3f;

},'_traceStep':function(_0x54a132,_0xad7feb,_0x130099,_0x4f4f11,_0x51b91b,_0x364e0c,_0x40e0b8,_0x4806f7,_0x318a78,_0x2404ed){
_0x54a132['pos']['x']+=_0x4f4f11;
_0x54a132['pos']['y']+=_0x51b91b;
var _0x2ea5bc=0x0;
if(_0x4f4f11){
var _0x1e6a15=0x0<_0x4f4f11?_0x364e0c:0x0,_0x21cd9a=0x0>_0x4f4f11?this['tilesize']:0x0,_0x2ea5bc=Math['max'](Math['floor'](_0x130099/this['tilesize']),0x0),_0x541345=Math['min'](Math['ceil']((_0x130099+_0x40e0b8)/this['tilesize']),this['height']);
_0x4f4f11=Math['floor']((_0x54a132['pos']['x']+_0x1e6a15)/this['tilesize']);
var _0x2950c6=Math['floor']((_0xad7feb+_0x1e6a15)/this['tilesize']);
if(0x0<_0x2404ed||_0x4f4f11==_0x2950c6||0x0>_0x2950c6||_0x2950c6>=this['width'])_0x2950c6=-0x1;
if(0x0<=_0x4f4f11&&_0x4f4f11<this['width'])for(var _0x15687b=_0x2ea5bc;
_0x15687b<_0x541345&&!(-0x1!=_0x2950c6&&(_0x2ea5bc=this['data'][_0x15687b][_0x2950c6],0x1<_0x2ea5bc&&_0x2ea5bc<=this['lastSlope']&&this['_checkTileDef'](_0x54a132,_0x2ea5bc,_0xad7feb,_0x130099,_0x4806f7,_0x318a78,_0x364e0c,_0x40e0b8,_0x2950c6,_0x15687b)));
_0x15687b++)if(_0x2ea5bc=this['data'][_0x15687b][_0x4f4f11],0x1==_0x2ea5bc||_0x2ea5bc>this['lastSlope']||0x1<_0x2ea5bc&&this['_checkTileDef'](_0x54a132,_0x2ea5bc,_0xad7feb,_0x130099,_0x4806f7,_0x318a78,_0x364e0c,_0x40e0b8,_0x4f4f11,_0x15687b)){
if(0x1<_0x2ea5bc&&_0x2ea5bc<=this['lastSlope']&&_0x54a132['collision']['slope'])break;
_0x54a132['collision']['x']=!0x0;
_0x54a132['tile']['x']=_0x2ea5bc;
_0xad7feb=_0x54a132['pos']['x']=_0x4f4f11*this['tilesize']-_0x1e6a15+_0x21cd9a;
_0x4806f7=0x0;
break;

}
}if(_0x51b91b){
_0x1e6a15=0x0<_0x51b91b?_0x40e0b8:0x0;
_0x51b91b=0x0>_0x51b91b?this['tilesize']:0x0;
_0x2ea5bc=Math['max'](Math['floor'](_0x54a132['pos']['x']/this['tilesize']),0x0);
_0x21cd9a=Math['min'](Math['ceil']((_0x54a132['pos']['x']+_0x364e0c)/this['tilesize']),this['width']);
_0x15687b=Math['floor']((_0x54a132['pos']['y']+_0x1e6a15)/this['tilesize']);
_0x541345=Math['floor']((_0x130099+_0x1e6a15)/this['tilesize']);
if(0x0<_0x2404ed||_0x15687b==_0x541345||0x0>_0x541345||_0x541345>=this['height'])_0x541345=-0x1;
if(0x0<=_0x15687b&&_0x15687b<this['height'])for(_0x4f4f11=_0x2ea5bc;
_0x4f4f11<_0x21cd9a&&!(-0x1!=_0x541345&&(_0x2ea5bc=this['data'][_0x541345][_0x4f4f11],0x1<_0x2ea5bc&&_0x2ea5bc<=this['lastSlope']&&this['_checkTileDef'](_0x54a132,_0x2ea5bc,_0xad7feb,_0x130099,_0x4806f7,_0x318a78,_0x364e0c,_0x40e0b8,_0x4f4f11,_0x541345)));
_0x4f4f11++)if(_0x2ea5bc=this['data'][_0x15687b][_0x4f4f11],0x1==_0x2ea5bc||_0x2ea5bc>this['lastSlope']||0x1<_0x2ea5bc&&this['_checkTileDef'](_0x54a132,_0x2ea5bc,_0xad7feb,_0x130099,_0x4806f7,_0x318a78,_0x364e0c,_0x40e0b8,_0x4f4f11,_0x15687b)){
if(0x1<_0x2ea5bc&&_0x2ea5bc<=this['lastSlope']&&_0x54a132['collision']['slope'])break;
_0x54a132['collision']['y']=!0x0;
_0x54a132['tile']['y']=_0x2ea5bc;
_0x54a132['pos']['y']=_0x15687b*this['tilesize']-_0x1e6a15+_0x51b91b;
break;

}
}
},'_checkTileDef':function(_0x1e61de,_0x4ce238,_0x431aa4,_0x4973a3,_0x44b4b0,_0x5463ea,_0x21bc88,_0x2e846e,_0xc5e7c2,_0x16c703){
var _0x294945=this['tiledef'][_0x4ce238];
if(!_0x294945)return!0x1;
_0x4ce238=(_0x294945[0x2]-_0x294945[0x0])*this['tilesize'];
var _0x476587=(_0x294945[0x3]-_0x294945[0x1])*this['tilesize'],_0x240e04=_0x294945[0x4];
_0x21bc88=_0x431aa4+_0x44b4b0+(0x0>_0x476587?_0x21bc88:0x0)-(_0xc5e7c2+_0x294945[0x0])*this['tilesize'];
_0x2e846e=_0x4973a3+_0x5463ea+(0x0<_0x4ce238?_0x2e846e:0x0)-(_0x16c703+_0x294945[0x1])*this['tilesize'];
if(0x0<_0x4ce238*_0x2e846e-_0x476587*_0x21bc88){
if(0x0>_0x44b4b0*-_0x476587+_0x5463ea*_0x4ce238)return _0x240e04;
_0xc5e7c2=Math['sqrt'](_0x4ce238*_0x4ce238+_0x476587*_0x476587);
_0x16c703=_0x476587/_0xc5e7c2;
_0xc5e7c2=-_0x4ce238/_0xc5e7c2;
var _0x41042d=_0x21bc88*_0x16c703+_0x2e846e*_0xc5e7c2,_0x294945=_0x16c703*_0x41042d,_0x41042d=_0xc5e7c2*_0x41042d;
if(_0x294945*_0x294945+_0x41042d*_0x41042d>=_0x44b4b0*_0x44b4b0+_0x5463ea*_0x5463ea)return _0x240e04||0.5>_0x4ce238*(_0x2e846e-_0x5463ea)-_0x476587*(_0x21bc88-_0x44b4b0);
_0x1e61de['pos']['x']=_0x431aa4+_0x44b4b0-_0x294945;
_0x1e61de['pos']['y']=_0x4973a3+_0x5463ea-_0x41042d;
_0x1e61de['collision']['slope']={
'x':_0x4ce238,'y':_0x476587,'nx':_0x16c703,'ny':_0xc5e7c2
};
return!0x0;

}return!0x1;

}
});
var _0x1912ac=0x1/0x3,_0x117295=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x117295,!0x0],6:[0x0,_0x117295,0x1,_0x1912ac,!0x0],7:[0x0,_0x1912ac,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x117295,0x1,0x1,0x0,!0x0],43:[_0x1912ac,0x1,_0x117295,0x0,!0x0],54:[0x0,0x1,_0x1912ac,0x0,!0x0],27:[0x0,0x0,0x1,_0x1912ac,!0x0],28:[0x0,_0x1912ac,0x1,_0x117295,!0x0],29:[0x0,_0x117295,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x1912ac,0x1,!0x0],44:[_0x1912ac,0x0,_0x117295,0x1,!0x0],55:[_0x117295,0x0,0x1,0x1,!0x0],16:[0x1,_0x1912ac,0x0,0x0,!0x0],17:[0x1,_0x117295,0x0,_0x1912ac,!0x0],18:[0x1,0x1,0x0,_0x117295,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x1912ac,0x1,0x0,0x0,!0x0],41:[_0x117295,0x1,_0x1912ac,0x0,!0x0],52:[0x1,0x1,_0x117295,0x0,!0x0],38:[0x1,_0x117295,0x0,0x1,!0x0],39:[0x1,_0x1912ac,0x0,_0x117295,!0x0],40:[0x1,0x0,0x0,_0x1912ac,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x117295,0x1,!0x0],42:[_0x117295,0x0,_0x1912ac,0x1,!0x0],53:[_0x1912ac,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x4118cf,_0x35f815,_0x471a08,_0xc5cc){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x4118cf+_0x471a08,'y':_0x35f815+_0xc5cc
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

},'init':function(_0x28ab89,_0x108d57,_0x5ca64a){
this['parent'](_0x28ab89,_0x108d57);
this['setTileset'](_0x5ca64a);

},'setTileset':function(_0xefd051){
this['tilesetName']=_0xefd051 instanceof ig['Image']?_0xefd051['path']:_0xefd051;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x2bd8bb,_0x5c77d8){
this['scroll']['x']=_0x2bd8bb/this['distance'];
this['scroll']['y']=_0x5c77d8/this['distance'];

},'preRenderMapToChunks':function(){
var _0x54b15b=this['width']*this['tilesize']*ig['system']['scale'],_0x5aafab=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x54b15b,_0x5aafab),this['chunkSize']);
var _0x1c7055=Math['ceil'](_0x54b15b/this['chunkSize']),_0x2cf12e=Math['ceil'](_0x5aafab/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x57b5bc=0x0;
_0x57b5bc<_0x2cf12e;
_0x57b5bc++){
this['preRenderedChunks'][_0x57b5bc]=[];
for(var _0x3386cb=0x0;
_0x3386cb<_0x1c7055;
_0x3386cb++)this['preRenderedChunks'][_0x57b5bc][_0x3386cb]=this['preRenderChunk'](_0x3386cb,_0x57b5bc,_0x3386cb==_0x1c7055-0x1?_0x54b15b-_0x3386cb*this['chunkSize']:this['chunkSize'],_0x57b5bc==_0x2cf12e-0x1?_0x5aafab-_0x57b5bc*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x5be541,_0xb702ab,_0x1d45ee,_0x202947){
var _0x2dbd36=_0x1d45ee/this['tilesize']/ ig['system']['scale']+0x1,_0x3b1d23=_0x202947/this['tilesize']/ ig['system']['scale']+0x1,_0x3dcc15=_0x5be541*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x1790af=_0xb702ab*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x5be541=Math['floor'](_0x5be541*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0xb702ab=Math['floor'](_0xb702ab*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x1625e6=ig['$new']('canvas');
_0x1625e6['width']=_0x1d45ee;
_0x1625e6['height']=_0x202947;
_0x1625e6['retinaResolutionEnabled']=!0x1;
_0x202947=_0x1625e6['getContext']('2d');
ig['System']['scaleMode'](_0x1625e6,_0x202947);
_0x1d45ee=ig['system']['context'];
ig['system']['context']=_0x202947;
for(_0x202947=0x0;
_0x202947<_0x2dbd36;
_0x202947++)for(var _0x5714de=0x0;
_0x5714de<_0x3b1d23;
_0x5714de++)if(_0x202947+_0x5be541<this['width']&&_0x5714de+_0xb702ab<this['height']){
var _0x21d22c=this['data'][_0x5714de+_0xb702ab][_0x202947+_0x5be541];
_0x21d22c&&this['tiles']['drawTile'](_0x202947*this['tilesize']-_0x3dcc15,_0x5714de*this['tilesize']-_0x1790af,_0x21d22c-0x1,this['tilesize']);

}ig['system']['context']=_0x1d45ee;
return _0x1625e6;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x41349c=ig['system']['getDrawPos'](this['scroll']['x']),_0x2723c5=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x4770f7=this['width']*this['tilesize']*ig['system']['scale'],_0x41349c=(_0x41349c%_0x4770f7+_0x4770f7)%_0x4770f7,_0x4770f7=this['height']*this['tilesize']*ig['system']['scale'],_0x2723c5=(_0x2723c5%_0x4770f7+_0x4770f7)%_0x4770f7;
var _0x4770f7=Math['max'](Math['floor'](_0x41349c/this['chunkSize']),0x0),_0x409520=Math['max'](Math['floor'](_0x2723c5/this['chunkSize']),0x0),_0x2030f8=Math['ceil']((_0x41349c+ig['system']['realWidth'])/this['chunkSize']),_0x4ce664=Math['ceil']((_0x2723c5+ig['system']['realHeight'])/this['chunkSize']),_0x281f87=this['preRenderedChunks'][0x0]['length'],_0x5f27cd=this['preRenderedChunks']['length'];
this['repeat']||(_0x2030f8=Math['min'](_0x2030f8,_0x281f87),_0x4ce664=Math['min'](_0x4ce664,_0x5f27cd));
for(var _0x1b8bb6=0x0;
_0x409520<_0x4ce664;
_0x409520++){
for(var _0x34bdcf=0x0,_0x467e5d=_0x4770f7;
_0x467e5d<_0x2030f8;
_0x467e5d++){
var _0x1b988c=this['preRenderedChunks'][_0x409520%_0x5f27cd][_0x467e5d%_0x281f87],_0x41beee=-_0x41349c+_0x467e5d*this['chunkSize']-_0x34bdcf,_0x4b5356=-_0x2723c5+_0x409520*this['chunkSize']-_0x1b8bb6;
ig['system']['context']['drawImage'](_0x1b988c,_0x41beee,_0x4b5356);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x41beee,_0x4b5356,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x1b988c['width']<this['chunkSize']&&_0x41beee+_0x1b988c['width']<ig['system']['realWidth']&&(_0x34bdcf+=this['chunkSize']-_0x1b988c['width'],_0x2030f8++);

}this['repeat']&&_0x1b988c['height']<this['chunkSize']&&_0x4b5356+_0x1b988c['height']<ig['system']['realHeight']&&(_0x1b8bb6+=this['chunkSize']-_0x1b988c['height'],_0x4ce664++);

}
},'drawTiled':function(){
for(var _0x4e4205=0x0,_0xd33310=null,_0x34a893=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x509e32=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x4a7465=this['scroll']['x']%this['tilesize'],_0x591778=this['scroll']['y']%this['tilesize'],_0x532bec=-_0x4a7465-this['tilesize'],_0x4a7465=ig['system']['width']+this['tilesize']-_0x4a7465,_0x39c8b2=ig['system']['height']+this['tilesize']-_0x591778,_0x55f1d1=-0x1,_0x591778=-_0x591778-this['tilesize'];
_0x591778<_0x39c8b2;
_0x55f1d1++,_0x591778+=this['tilesize']){
var _0x575d0a=_0x55f1d1+_0x509e32;
if(_0x575d0a>=this['height']||0x0>_0x575d0a){
if(!this['repeat'])continue;
_0x575d0a=(_0x575d0a%this['height']+this['height'])%this['height'];

}for(var _0x2b5c34=-0x1,_0xa089f0=_0x532bec;
_0xa089f0<_0x4a7465;
_0x2b5c34++,_0xa089f0+=this['tilesize']){
_0x4e4205=_0x2b5c34+_0x34a893;
if(_0x4e4205>=this['width']||0x0>_0x4e4205){
if(!this['repeat'])continue;
_0x4e4205=(_0x4e4205%this['width']+this['width'])%this['width'];

}if(_0x4e4205=this['data'][_0x575d0a][_0x4e4205])(_0xd33310=this['anims'][_0x4e4205-0x1])?_0xd33310['draw'](_0xa089f0,_0x591778):this['tiles']['drawTile'](_0xa089f0,_0x591778,_0x4e4205-0x1,this['tilesize']);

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

},'loadLevel':function(_0x32bd31){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x7112f9=0x0;
_0x7112f9<_0x32bd31['entities']['length'];
_0x7112f9++){
var _0x277b1b=_0x32bd31['entities'][_0x7112f9];
this['spawnEntity'](_0x277b1b['type'],_0x277b1b['x'],_0x277b1b['y'],_0x277b1b['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x7112f9=0x0;
_0x7112f9<_0x32bd31['layer']['length'];
_0x7112f9++)if(_0x277b1b=_0x32bd31['layer'][_0x7112f9],'collision'==_0x277b1b['name'])this['collisionMap']=new ig['CollisionMap'](_0x277b1b['tilesize'],_0x277b1b['data']);
else{
var _0x4be404=new ig['BackgroundMap'](_0x277b1b['tilesize'],_0x277b1b['data'],_0x277b1b['tilesetName']);
_0x4be404['anims']=this['backgroundAnims'][_0x277b1b['tilesetName']]||{

};
_0x4be404['repeat']=_0x277b1b['repeat'];
_0x4be404['distance']=_0x277b1b['distance'];
_0x4be404['foreground']=!!_0x277b1b['foreground'];
_0x4be404['preRender']=!!_0x277b1b['preRender'];
_0x4be404['name']=_0x277b1b['name'];
this['backgroundMaps']['push'](_0x4be404);

}for(_0x7112f9=0x0;
_0x7112f9<this['entities']['length'];
_0x7112f9++)this['entities'][_0x7112f9]['ready']();

},'loadLevelDeferred':function(_0x427cf0){
this['_levelToLoad']=_0x427cf0;

},'getMapByName':function(_0x39c8ce){
if('collision'==_0x39c8ce)return this['collisionMap'];
for(var _0x3e8d1a=0x0;
_0x3e8d1a<this['backgroundMaps']['length'];
_0x3e8d1a++)if(this['backgroundMaps'][_0x3e8d1a]['name']==_0x39c8ce)return this['backgroundMaps'][_0x3e8d1a];
return null;

},'getEntityByName':function(_0x58051d){
return this['namedEntities'][_0x58051d];

},'getEntitiesByType':function(_0x4297e7){
_0x4297e7='string'===typeof _0x4297e7?ig['global'][_0x4297e7]:_0x4297e7;
for(var _0x527f20=[],_0xffeb6a=0x0;
_0xffeb6a<this['entities']['length'];
_0xffeb6a++){
var _0x4c57eb=this['entities'][_0xffeb6a];
_0x4c57eb instanceof _0x4297e7&&!_0x4c57eb['_killed']&&_0x527f20['push'](_0x4c57eb);

}return _0x527f20;

},'spawnEntity':function(_0x51b767,_0x1291f2,_0x59a5ef,_0x113953){
var _0x52d0bd='string'===typeof _0x51b767?ig['global'][_0x51b767]:_0x51b767;
if(!_0x52d0bd)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x51b767;
_0x51b767=new _0x52d0bd(_0x1291f2,_0x59a5ef,_0x113953||{

});
this['entities']['push'](_0x51b767);
_0x51b767['name']&&(this['namedEntities'][_0x51b767['name']]=_0x51b767);
return _0x51b767;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x47cc2a){
_0x47cc2a['name']&&delete this['namedEntities'][_0x47cc2a['name']];
_0x47cc2a['_killed']=!0x0;
_0x47cc2a['type']=ig['Entity']['TYPE']['NONE'];
_0x47cc2a['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x47cc2a['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x47cc2a);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x11bd79=0x0;
_0x11bd79<this['_deferredKill']['length'];
_0x11bd79++)this['_deferredKill'][_0x11bd79]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x11bd79]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x2b5a4d in this['backgroundAnims']){
var _0x11bd79=this['backgroundAnims'][_0x2b5a4d],_0x353c46;
for(_0x353c46 in _0x11bd79)_0x11bd79[_0x353c46]['update']();

}
},'updateEntities':function(){
for(var _0x47f46e=0x0;
_0x47f46e<this['entities']['length'];
_0x47f46e++){
var _0x2347a8=this['entities'][_0x47f46e];
_0x2347a8['_killed']||_0x2347a8['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x59220b;
for(_0x59220b=0x0;
_0x59220b<this['backgroundMaps']['length'];
_0x59220b++){
var _0x3a414b=this['backgroundMaps'][_0x59220b];
if(_0x3a414b['foreground'])break;
_0x3a414b['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x3a414b['draw']();

}this['drawEntities']();
for(_0x59220b;
_0x59220b<this['backgroundMaps']['length'];
_0x59220b++)_0x3a414b=this['backgroundMaps'][_0x59220b],_0x3a414b['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x3a414b['draw']();

},'drawEntities':function(){
for(var _0x4d9cae=0x0;
_0x4d9cae<this['entities']['length'];
_0x4d9cae++)this['entities'][_0x4d9cae]['draw']();

},'checkEntities':function(){
for(var _0x100ddb={

},_0x6b8396=0x0;
_0x6b8396<this['entities']['length'];
_0x6b8396++){
var _0x4f9592=this['entities'][_0x6b8396];
if(!(_0x4f9592['type']==ig['Entity']['TYPE']['NONE']&&_0x4f9592['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x4f9592['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x2c8f3d={

},_0x4345bf=Math['floor'](_0x4f9592['pos']['y']/this['cellSize']),_0x16d7e5=Math['floor']((_0x4f9592['pos']['x']+_0x4f9592['size']['x'])/this['cellSize'])+0x1,_0x2bd0bc=Math['floor']((_0x4f9592['pos']['y']+_0x4f9592['size']['y'])/this['cellSize'])+0x1,_0x5c9b7c=Math['floor'](_0x4f9592['pos']['x']/this['cellSize']);
_0x5c9b7c<_0x16d7e5;
_0x5c9b7c++)for(var _0x48f50c=_0x4345bf;
_0x48f50c<_0x2bd0bc;
_0x48f50c++)if(_0x100ddb[_0x5c9b7c])if(_0x100ddb[_0x5c9b7c][_0x48f50c]){
for(var _0x7a626b=_0x100ddb[_0x5c9b7c][_0x48f50c],_0xe94e65=0x0;
_0xe94e65<_0x7a626b['length'];
_0xe94e65++)_0x4f9592['touches'](_0x7a626b[_0xe94e65])&&!_0x2c8f3d[_0x7a626b[_0xe94e65]['id']]&&(_0x2c8f3d[_0x7a626b[_0xe94e65]['id']]=!0x0,ig['Entity']['checkPair'](_0x4f9592,_0x7a626b[_0xe94e65]));
_0x7a626b['push'](_0x4f9592);

}else _0x100ddb[_0x5c9b7c][_0x48f50c]=[_0x4f9592];
else _0x100ddb[_0x5c9b7c]={

},_0x100ddb[_0x5c9b7c][_0x48f50c]=[_0x4f9592];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0xed3ce4,_0x15f7d4){
return _0xed3ce4['zIndex']-_0x15f7d4['zIndex'];

},'POS_X':function(_0xf35034,_0x36657e){
return _0xf35034['pos']['x']+_0xf35034['size']['x']-(_0x36657e['pos']['x']+_0x36657e['size']['x']);

},'POS_Y':function(_0x38ecd3,_0x1b4990){
return _0x38ecd3['pos']['y']+_0x38ecd3['size']['y']-(_0x1b4990['pos']['y']+_0x1b4990['size']['y']);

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
'CRISP':function(_0x261c91,_0x1ea653){
_0x1ea653['imageSmoothingEnabled']=_0x1ea653['msImageSmoothingEnabled']=_0x1ea653['mozImageSmoothingEnabled']=_0x1ea653['oImageSmoothingEnabled']=!0x1;
_0x261c91['style']['imageRendering']='-moz-crisp-edges';
_0x261c91['style']['imageRendering']='-o-crisp-edges';
_0x261c91['style']['imageRendering']='-webkit-optimize-contrast';
_0x261c91['style']['imageRendering']='crisp-edges';
_0x261c91['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0xc64c67,_0x1a1b99){
_0x1a1b99['imageSmoothingEnabled']=_0x1a1b99['msImageSmoothingEnabled']=_0x1a1b99['mozImageSmoothingEnabled']=_0x1a1b99['oImageSmoothingEnabled']=!0x0;
_0xc64c67['style']['imageRendering']='';
_0xc64c67['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x4f98dc=!0x1;
try{
_0x4f98dc=window['self']!==window['top'],!0x1===_0x4f98dc&&(_0x4f98dc=0x0<window['frames']['length']);

}catch(_0x5a0cbd){
_0x4f98dc=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x59b857){
var _0xd579d9=_0x59b857['target']['tagName'];
if(!('INPUT'==_0xd579d9||'TEXTAREA'==_0xd579d9))if(_0xd579d9='keydown'==_0x59b857['type']?_0x59b857['keyCode']:0x2==_0x59b857['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x4f98dc&&0x0>_0xd579d9&&window['focus'](),('touchstart'==_0x59b857['type']||'mousedown'==_0x59b857['type'])&&this['mousemove'](_0x59b857),_0xd579d9=this['bindings'][_0xd579d9])this['actions'][_0xd579d9]=!0x0,this['locks'][_0xd579d9]||(this['presses'][_0xd579d9]=!0x0,this['locks'][_0xd579d9]=!0x0),_0x59b857['stopPropagation'](),_0x59b857['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x21a00a){
var _0x123770=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x39d238={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x39d238=ig['system']['canvas']['getBoundingClientRect']());
_0x21a00a=_0x21a00a['touches']?_0x21a00a['touches'][0x0]:_0x21a00a;
this['mouse']['x']=(_0x21a00a['clientX']-_0x39d238['left'])/_0x123770;
this['mouse']['y']=(_0x21a00a['clientY']-_0x39d238['top'])/_0x123770;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x13719c){

}
},'keyup':function(_0x45015a){
var _0x1844ae=_0x45015a['target']['tagName'];
if(!('INPUT'==_0x1844ae||'TEXTAREA'==_0x1844ae))if(_0x1844ae=this['bindings']['keyup'==_0x45015a['type']?_0x45015a['keyCode']:0x2==_0x45015a['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x1844ae]=!0x0;
_0x45015a['stopPropagation']();
_0x45015a['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x388056){

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'nexabold','source':'media/fonts/noirpro-sb'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x2770e5=document['createElement']('style');
_0x2770e5['type']='text/css';
for(var _0x26f2c9='',_0x3ff81f=0x0;
_0x3ff81f<this['fonts']['length'];
_0x3ff81f++)var _0x3b5645=this['fonts'][_0x3ff81f],_0x26f2c9=_0x26f2c9+('@font-face\x20{
font-family:\x20\x27'+_0x3b5645['name']+'\x27;
src:\x20url(\x27'+_0x3b5645['source']+'.eot\x27);
src:\x20url(\x27'+_0x3b5645['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x3b5645['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x3b5645['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x3b5645['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x3b5645['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x2770e5['appendChild'](document['createTextNode'](_0x26f2c9));
document['head']['appendChild'](_0x2770e5);

}
},'isValid':function(){
for(var _0x3a50f0=0x0;
_0x3a50f0<this['fonts']['length'];
_0x3a50f0++)if(!this['_isValidName'](this['fonts'][_0x3a50f0]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x207c64){
return-0x1==_0x207c64['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x1632cb,_0x214088){
this['onload']=_0x1632cb;
this['onerror']=_0x214088;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x2eceda=[],_0xdcb602=0x0;
_0xdcb602<this['fontInfo']['fonts']['length'];
_0xdcb602++){
var _0x31124c=new FontFaceObserver(this['fontInfo']['fonts'][_0xdcb602]['name']);
_0x2eceda['push'](_0x31124c['load']());

}Promise['all'](_0x2eceda)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x13e50a,_0x7552c,_0x11dbea,_0x3c333c){
if(this['JQUERYAVAILABLE'])_0x13e50a['on'](_0x7552c,_0x11dbea);
else _0x13e50a['addEventListener'](_0x7552c,_0x11dbea,_0x3c333c);

},'create':function(_0x96c80b){
return this['JQUERYAVAILABLE']?$('<'+_0x96c80b+'>'):ig['$new'](_0x96c80b);

},'getElementByClass':function(_0x5e5cc9){
return this['JQUERYAVAILABLE']?$('.'+_0x5e5cc9):document['getElementsByClassName'](_0x5e5cc9);

},'getElementById':function(_0x394f9e){
return this['JQUERYAVAILABLE']?0x0<$(_0x394f9e)['length']?$(_0x394f9e):null:ig['$'](_0x394f9e);

},'appendChild':function(_0x40c3c4,_0x281e12){
this['JQUERYAVAILABLE']?_0x40c3c4['append'](_0x281e12):_0x40c3c4['appendChild'](_0x281e12);

},'appendToBody':function(_0x1dad11){
this['JQUERYAVAILABLE']?$('body')['append'](_0x1dad11):document['body']['appendChild'](_0x1dad11);

},'resize':function(_0x2077c8,_0x133908,_0xcd81ec){
if(this['JQUERYAVAILABLE'])_0x2077c8['width'](_0x133908['toFixed'](0x2)),_0x2077c8['height'](_0xcd81ec['toFixed'](0x2));
else{
var _0x46bae2=_0x2077c8['style']['visibility'];
_0x133908='width:'+_0x133908['toFixed'](0x2)+'px;
\x20height:'+_0xcd81ec['toFixed'](0x2)+'px;
';
this['attr'](_0x2077c8,'style',_0x133908);
_0x2077c8['style']['visibility']=_0x46bae2;

}
},'resizeOffsetLeft':function(_0x7b05a0,_0x2fb953,_0x402aae,_0x141512){
if(this['JQUERYAVAILABLE'])_0x7b05a0['width'](_0x2fb953['toFixed'](0x2)),_0x7b05a0['height'](_0x402aae['toFixed'](0x2)),_0x7b05a0['css']('left',_0x141512);
else{
var _0x165917=_0x7b05a0['style']['visibility'];
_0x2fb953='width:'+_0x2fb953['toFixed'](0x2)+'px;
\x20height:'+_0x402aae['toFixed'](0x2)+'px;
\x20left:\x20'+_0x141512['toFixed'](0x2)+'px;
';
this['attr'](_0x7b05a0,'style',_0x2fb953);
_0x7b05a0['style']['visibility']=_0x165917;

}
},'resizeOffset':function(_0x388512,_0x33b547,_0x55f63f,_0x3613d6,_0x126882){
if(this['JQUERYAVAILABLE'])_0x388512['width'](_0x33b547['toFixed'](0x2)),_0x388512['height'](_0x55f63f['toFixed'](0x2)),_0x388512['css']('left',_0x3613d6),_0x388512['css']('top',_0x126882);
else{
var _0x5dcf8c=_0x388512['style']['visibility'];
_0x33b547='width:'+_0x33b547['toFixed'](0x2)+'px;
\x20height:'+_0x55f63f['toFixed'](0x2)+'px;
\x20left:\x20'+_0x3613d6['toFixed'](0x2)+'px;
\x20top:\x20'+_0x126882['toFixed'](0x2)+'px;
';
this['attr'](_0x388512,'style',_0x33b547);
_0x388512['style']['visibility']=_0x5dcf8c;

}
},'css':function(_0x53547d,_0x552f32){
if(this['JQUERYAVAILABLE'])_0x53547d['css'](_0x552f32);
else{
var _0xb0aee2='',_0x4cf1de;
for(_0x4cf1de in _0x552f32)_0xb0aee2+=_0x4cf1de+':'+_0x552f32[_0x4cf1de]+';
';
this['attr'](_0x53547d,'style',_0xb0aee2);

}
},'getOffsets':function(_0x1ff2a7){
return this['JQUERYAVAILABLE']?(_0x1ff2a7=_0x1ff2a7['offset'](),{
'left':_0x1ff2a7['left'],'top':_0x1ff2a7['top']
}):{
'left':_0x1ff2a7['offsetLeft'],'top':_0x1ff2a7['offsetTop']
};

},'attr':function(_0x2f6539,_0x328ab4,_0x5130a7){
if('undefined'===typeof _0x5130a7)return this['JQUERYAVAILABLE']?_0x2f6539['attr'](_0x328ab4):_0x2f6539['getAttribute'](_0x328ab4);
this['JQUERYAVAILABLE']?_0x2f6539['attr'](_0x328ab4,_0x5130a7):_0x2f6539['setAttribute'](_0x328ab4,_0x5130a7);

},'show':function(_0x2b50f9){
_0x2b50f9&&'undefined'!==typeof _0x2b50f9&&(this['JQUERYAVAILABLE']?(_0x2b50f9['show'](),_0x2b50f9['css']('visibility','visible')):_0x2b50f9&&(_0x2b50f9['style']?_0x2b50f9['style']['visibility']='visible':_0x2b50f9[0x0]&&(_0x2b50f9[0x0]['style']['visibility']='visible')));

},'hide':function(_0x151972){
_0x151972&&'undefined'!==typeof _0x151972&&(this['JQUERYAVAILABLE']?(_0x151972['hide'](),_0x151972['css']('visibility','hidden')):_0x151972&&(_0x151972['style']?_0x151972['style']['visibility']='hidden':_0x151972[0x0]&&(_0x151972[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x1162f9){
for(var _0x2648a7=window['location']['search']['substring'](0x1)['split']('&'),_0x553ca9=0x0;
_0x553ca9<_0x2648a7['length'];
_0x553ca9++){
var _0x4d3a17=_0x2648a7[_0x553ca9]['split']('=');
if(decodeURIComponent(_0x4d3a17[0x0])==_0x1162f9)return decodeURIComponent(_0x4d3a17[0x1]);

}
},'forcedDeviceDetection':function(){
var _0xf56fb6=this['getQueryVariable']('device');
if(_0xf56fb6)switch(_0xf56fb6){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x5dedd8=this['getQueryVariable']('force-rotate');
if(_0x5dedd8)switch(_0x5dedd8){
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
Vector2=function(_0x2e5b7e,_0x54f1a2){
this['x']=_0x2e5b7e||0x0;
this['y']=_0x54f1a2||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x51806c){
typeof _0x51806c===this['valType']&&(this['y']=_0x51806c);
return this['y'];

},'col':function(_0x42926e){
typeof _0x42926e===this['valType']&&(this['x']=_0x42926e);
return this['x'];

},'add':function(_0xe85f2c){
_0xe85f2c instanceof Vector2?(this['x']+=_0xe85f2c['x'],this['y']+=_0xe85f2c['y']):(this['x']+=_0xe85f2c,this['y']+=_0xe85f2c);
return this;

},'sub':function(_0x1da5fe){
_0x1da5fe instanceof Vector2?(this['x']-=_0x1da5fe['x'],this['y']-=_0x1da5fe['y']):(this['x']-=_0x1da5fe,this['y']-=_0x1da5fe);
return this;

},'mul':function(_0x36068b){
_0x36068b instanceof Vector2?(this['x']*=_0x36068b['x'],this['y']*=_0x36068b['y']):(this['x']*=_0x36068b,this['y']*=_0x36068b);
return this;

},'div':function(_0x22202c){
_0x22202c instanceof Vector2?(0x0!=_0x22202c['x']&&(this['x']/=_0x22202c['x']),0x0!=_0x22202c['y']&&(this['y']/=_0x22202c['y'])):0x0!=_0x22202c&&(this['x']/=_0x22202c,this['y']/=_0x22202c);
return this;

},'equals':function(_0x48fd5f){
return this['x']==_0x48fd5f['x']&&this['y']==_0x48fd5f['y'];

},'dot':function(_0x46ddb9){
return this['x']*_0x46ddb9['x']+this['y']*_0x46ddb9['y'];

},'cross':function(_0x1c6da0){
return this['x']*_0x1c6da0['y']-this['y']*_0x1c6da0['x'];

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

},'angleTo':function(_0x57347e){
return Math['acos'](this['dot'](_0x57347e)/(this['length']()*_0x57347e['length']()));

},'toArray':function(_0x5ee30e){
return[this['x'],this['y']]['slice'](0x0,_0x5ee30e||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x5f9e5a,_0x2fa76d){
this['x']=_0x5f9e5a;
this['y']=_0x2fa76d;
return this;

},'unit':function(){
var _0x32fda1=this['length']();
if(0x0<_0x32fda1)return new Vector2(this['x']/_0x32fda1,this['y']/_0x32fda1);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x5875f2=this['x'];
this['x']=-this['y'];
this['y']=_0x5875f2;
return this;

},'turnLeft':function(){
var _0x365d5e=this['x'];
this['x']=this['y'];
this['y']=-_0x365d5e;
return this;

},'rotate':function(_0x3a949e){
var _0x174201=this['clone']();
this['x']=_0x174201['x']*Math['cos'](_0x3a949e)-_0x174201['y']*Math['sin'](_0x3a949e);
this['y']=_0x174201['x']*Math['sin'](_0x3a949e)+_0x174201['y']*Math['cos'](_0x3a949e);
return this;

}
};
Vector2['negative']=function(_0x3b2969){
return new Vector2(-_0x3b2969['x'],-_0x3b2969['y']);

};
Vector2['add']=function(_0x364a6b,_0x2df011){
return _0x2df011 instanceof Vector2?new Vector2(_0x364a6b['x']+_0x2df011['x'],_0x364a6b['y']+_0x2df011['y']):new Vector2(_0x364a6b['x']+v,_0x364a6b['y']+v);

};
Vector2['subtract']=function(_0x196fe4,_0x4ac309){
return _0x4ac309 instanceof Vector2?new Vector2(_0x196fe4['x']-_0x4ac309['x'],_0x196fe4['y']-_0x4ac309['y']):new Vector2(_0x196fe4['x']-v,_0x196fe4['y']-v);

};
Vector2['multiply']=function(_0x25b409,_0x1b483e){
return _0x1b483e instanceof Vector2?new Vector2(_0x25b409['x']*_0x1b483e['x'],_0x25b409['y']*_0x1b483e['y']):new Vector2(_0x25b409['x']*v,_0x25b409['y']*v);

};
Vector2['divide']=function(_0x4efd8d,_0x41c4e2){
return _0x41c4e2 instanceof Vector2?new Vector2(_0x4efd8d['x']/_0x41c4e2['x'],_0x4efd8d['y']/_0x41c4e2['y']):new Vector2(_0x4efd8d['x']/v,_0x4efd8d['y']/v);

};
Vector2['equals']=function(_0x9e16c6,_0x15c19d){
return _0x9e16c6['x']==_0x15c19d['x']&&_0x9e16c6['y']==_0x15c19d['y'];

};
Vector2['dot']=function(_0x203d0d,_0x4366f1){
return _0x203d0d['x']*_0x4366f1['x']+_0x203d0d['y']*_0x4366f1['y'];

};
Vector2['cross']=function(_0xece01c,_0x43ac29){
return _0xece01c['x']*_0x43ac29['y']-_0xece01c['y']*_0x43ac29['x'];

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
},'init':function(_0x1de1b0){
this['domHandler']=_0x1de1b0;
if('undefined'===typeof _0x1de1b0)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x1449e5=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x1449e5['x'],this['mobile']['actualSize']['y']/_0x1449e5['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x2126b8=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x2126b8=_0x2126b8['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x1449e5['x']*_0x2126b8;
this['mobile']['actualSize']['y']=_0x1449e5['y']*_0x2126b8;
this['scaleRatioMultiplier']['x']=_0x2126b8;
this['scaleRatioMultiplier']['y']=_0x2126b8;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x1449e5=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x1449e5['x'],this['desktop']['actualSize']['y']/_0x1449e5['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x2126b8=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x2126b8=_0x2126b8['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x1449e5['x']*_0x2126b8,this['desktop']['actualSize']['y']=_0x1449e5['y']*_0x2126b8,this['scaleRatioMultiplier']['x']=_0x2126b8,this['scaleRatioMultiplier']['y']=_0x2126b8);

},'resizeLayers':function(){
for(var _0x1012d9=0x0;
_0x1012d9<this['coreDivsToResize']['length'];
_0x1012d9++){
var _0xeb5ae8=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x1012d9]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x177a81=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x6cb95c=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x177a81&&(_0x177a81=0x0);
0x0>_0x6cb95c&&(_0x6cb95c=0x0);
ig['domHandler']['resizeOffset'](_0xeb5ae8,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x177a81,_0x6cb95c);
var _0x1dde8f=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0xeb5ae8,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x1dde8f=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x177a81=Math['min'](_0x1dde8f['x'],_0x1dde8f['y']),_0x1dde8f=this['mobile']['actualResolution']['y']*_0x177a81,_0x2c42d0=this['mobile']['actualResolution']['x']*_0x177a81,_0x177a81=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x1dde8f/0x2),_0x6cb95c=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x2c42d0/0x2);
0x0>_0x177a81&&(_0x177a81=0x0);
0x0>_0x6cb95c&&(_0x6cb95c=0x0);
ig['domHandler']['resizeOffset'](_0xeb5ae8,Math['floor'](_0x1dde8f),Math['floor'](_0x2c42d0),_0x177a81,_0x6cb95c);

}
}else ig['domHandler']['resize'](_0xeb5ae8,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0xeb5ae8,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x177a81=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x6cb95c=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x177a81&&(_0x177a81=0x0),0x0>_0x6cb95c&&(_0x6cb95c=0x0),ig['domHandler']['resizeOffset'](_0xeb5ae8,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x177a81,_0x6cb95c));

}for(var _0x2e525a in this['adsToResize'])_0x1012d9=ig['domHandler']['getElementById']('#'+_0x2e525a),_0xeb5ae8=ig['domHandler']['getElementById']('#'+_0x2e525a+'-Box'),_0x1dde8f=(window['innerWidth']-this['adsToResize'][_0x2e525a]['box-width'])/0x2+'px',_0x177a81=(window['innerHeight']-this['adsToResize'][_0x2e525a]['box-height'])/0x2+'px',_0x1012d9&&ig['domHandler']['css'](_0x1012d9,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0xeb5ae8&&ig['domHandler']['css'](_0xeb5ae8,{
'left':_0x1dde8f,'top':_0x177a81
});
_0x1012d9=ig['domHandler']['getElementById']('#canvas');
_0xeb5ae8=ig['domHandler']['getOffsets'](_0x1012d9);
_0x1012d9=_0xeb5ae8['left'];
_0xeb5ae8=_0xeb5ae8['top'];
_0x1dde8f=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x2e525a in this['dynamicClickableEntityDivs']){
_0x177a81=ig['domHandler']['getElementById']('#'+_0x2e525a);
if(ig['ua']['mobile']){
var _0x2c42d0=this['dynamicClickableEntityDivs'][_0x2e525a]['entity_pos_x'],_0x3a70b5=this['dynamicClickableEntityDivs'][_0x2e525a]['entity_pos_y'],_0x47750f=this['dynamicClickableEntityDivs'][_0x2e525a]['width'],_0x6cb95c=this['dynamicClickableEntityDivs'][_0x2e525a]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x2c42d0=Math['floor'](_0x1012d9+_0x2c42d0*this['scaleRatioMultiplier']['x'])+'px',_0x3a70b5=Math['floor'](_0xeb5ae8+_0x3a70b5*this['scaleRatioMultiplier']['y'])+'px',_0x47750f=Math['floor'](_0x47750f*this['scaleRatioMultiplier']['x'])+'px',_0x6cb95c=Math['floor'](_0x6cb95c*this['scaleRatioMultiplier']['y'])+'px'):(_0x2c42d0=Math['floor'](_0x2c42d0*this['sizeRatio']['x'])+'px',_0x3a70b5=Math['floor'](_0x3a70b5*this['sizeRatio']['y'])+'px',_0x47750f=Math['floor'](_0x47750f*this['sizeRatio']['x'])+'px',_0x6cb95c=Math['floor'](_0x6cb95c*this['sizeRatio']['y'])+'px');

}else _0x2c42d0=this['dynamicClickableEntityDivs'][_0x2e525a]['entity_pos_x'],_0x3a70b5=this['dynamicClickableEntityDivs'][_0x2e525a]['entity_pos_y'],_0x47750f=this['dynamicClickableEntityDivs'][_0x2e525a]['width'],_0x6cb95c=this['dynamicClickableEntityDivs'][_0x2e525a]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x2c42d0=Math['floor'](_0x2c42d0*this['sizeRatio']['x'])+'px',_0x3a70b5=Math['floor'](_0x3a70b5*this['sizeRatio']['y'])+'px',_0x47750f=Math['floor'](_0x47750f*this['sizeRatio']['x'])+'px',_0x6cb95c=Math['floor'](_0x6cb95c*this['sizeRatio']['y'])+'px'):(_0x2c42d0=Math['floor'](_0x1012d9+_0x2c42d0*this['scaleRatioMultiplier']['x'])+'px',_0x3a70b5=Math['floor'](_0xeb5ae8+_0x3a70b5*this['scaleRatioMultiplier']['y'])+'px',_0x47750f=Math['floor'](_0x47750f*this['scaleRatioMultiplier']['x'])+'px',_0x6cb95c=Math['floor'](_0x6cb95c*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x177a81,{
'float':'left','position':'absolute','left':_0x2c42d0,'top':_0x3a70b5,'width':_0x47750f,'height':_0x6cb95c,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x2e525a]['font-size']&&ig['domHandler']['css'](_0x177a81,{
'font-size':this['dynamicClickableEntityDivs'][_0x2e525a]['font-size']*_0x1dde8f+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x21728d=!0x1,_0x21728d=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x86ebf1=this['domHandler']['getElementById']('#orientate'),_0x167ca4=this['domHandler']['getElementById']('#game');
_0x21728d?(this['domHandler']['show'](_0x86ebf1),this['domHandler']['hide'](_0x167ca4),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x167ca4),this['domHandler']['hide'](_0x86ebf1),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x3cdb22 in this['adsToResize']){
var _0x422026=ig['domHandler']['getElementById']('#'+_0x3cdb22),_0x12a064=ig['domHandler']['getElementById']('#'+_0x3cdb22+'-Box'),_0x286c74=(window['innerWidth']-this['adsToResize'][_0x3cdb22]['box-width'])/0x2+'px',_0x1846e4=(window['innerHeight']-this['adsToResize'][_0x3cdb22]['box-height'])/0x2+'px';
_0x422026&&ig['domHandler']['css'](_0x422026,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x12a064&&ig['domHandler']['css'](_0x12a064,{
'left':_0x286c74,'top':_0x1846e4
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x36726a){
_0x36726a['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x469111){
_0x469111['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x109a4a){
_0x109a4a['preventDefault']();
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
document['ontouchmove']=function(_0xc3a5ed){
window['scrollTo'](0x0,0x1);
_0xc3a5ed['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x28e763=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x2b5d2c='ontouchstart'in document['documentElement'];
if(_0x28e763&&_0x2b5d2c){
var _0x888bd6=_0x28e763=!0x1,_0x3d5179=0x0,_0x953fd2=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x28e763=!0x0);

}catch(_0x1fb7a2){

}try{
if(_0x28e763)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x3c7acf){

}_0x28e763=document['head']||document['body'];
_0x2b5d2c=document['createElement']('style');
_0x2b5d2c['type']='text/css';
_0x2b5d2c['styleSheet']?_0x2b5d2c['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x2b5d2c['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x28e763['appendChild'](_0x2b5d2c);
try{
addEventListener('test',null,{
get 'passive'(){
_0x888bd6=!0x0;

}
});

}catch(_0x505219){

}document['addEventListener']('touchstart',function(_0x21b0c9){
0x1===_0x21b0c9['touches']['length']&&(_0x3d5179=_0x21b0c9['touches'][0x0]['clientY'],_0x953fd2=0x0===window['pageYOffset']);

},!!_0x888bd6&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x2bca9e){
var _0x1f45e9;
if(_0x1f45e9=_0x953fd2){
_0x953fd2=!0x1;
_0x1f45e9=_0x2bca9e['touches'][0x0]['clientY'];
var _0x51c211=_0x1f45e9-_0x3d5179;
_0x1f45e9=(_0x3d5179=_0x1f45e9,0x0<_0x51c211);

}if(_0x1f45e9)return _0x2bca9e['preventDefault']();

},!!_0x888bd6&&{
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
},'run':function(_0x35d92e,_0x4e4be2){
if(this['apiAvailable'][_0x35d92e])this['apiAvailable'][_0x35d92e](_0x4e4be2);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x20a060){
this['debug']&&console['log']('play\x20sound\x20',_0x20a060);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x51e18a){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x51e18a?this['stayMuteFlag']=!0x0:_0x51e18a&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x2a6cc6){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x2a6cc6?this['stayMuteFlag']=!0x1:_0x2a6cc6&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x59c92d,_0x5c78f5){
this['parent'](_0x59c92d,_0x5c78f5);
for(var _0x10ef23 in _0x59c92d)this['soundList'][_0x10ef23]=_0x10ef23,ig['music']['add'](_0x59c92d[_0x10ef23]['path']+'.*',_0x10ef23);
_0x5c78f5&&_0x5c78f5['loop']&&(ig['music']['loop']=_0x5c78f5['loop']);

},'play':function(_0x10e944){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x10e944?ig['music']['play'](_0x10e944):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x5bcf6c){
console['log']('impactmusic:',_0x5bcf6c);
ig['music']['volume']=0x0>_0x5bcf6c?0x0:isNaN(_0x5bcf6c)?0x1:0x1<_0x5bcf6c?0x1:_0x5bcf6c;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x47c7cb){
this['parent'](_0x47c7cb);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x38ac20){
this['parent'](_0x38ac20);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x4f3ca9,_0x41d9c0){
this['parent'](_0x4f3ca9,_0x41d9c0);
for(var _0x56f6e0 in _0x4f3ca9){
var _0xe8d585=new ig['Sound'](_0x4f3ca9[_0x56f6e0]['path']+'.*');
this['soundList'][_0x56f6e0]=_0xe8d585;

}
},'play':function(_0x2423aa){
this['stayMuteFlag']||('object'===typeof _0x2423aa?(console['log'](_0x2423aa+'\x20exists'),_0x2423aa['play']()):'string'===typeof _0x2423aa&&this['soundList'][_0x2423aa]['play']());

},'stop':function(_0x3793b5){
this['parent'](_0x3793b5);
_0x3793b5['stop']();

},'volume':function(_0x2ede02){
ig['soundManager']['volume']=0x0>_0x2ede02?0x0:isNaN(_0x2ede02)?0x1:0x1<_0x2ede02?0x1:_0x2ede02;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x224d34){
this['parent'](_0x224d34);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x11adfd){
this['parent'](_0x11adfd);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x2ed99a,_0x4f3141){
this['parent'](_0x2ed99a,_0x4f3141);
for(var _0xa9a532 in _0x2ed99a){
var _0x10a686=_0x2ed99a[_0xa9a532]['path'],_0x10a686=new Howl({
'src':[_0x10a686+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x10a686+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0xa9a532]=_0x10a686;

}
},'play':function(_0x28a9fa){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x28a9fa?_0x28a9fa['play']():'string'===typeof _0x28a9fa&&this['soundList'][_0x28a9fa]['play']());

},'stop':function(_0x776d65){
this['parent'](_0x776d65);
'object'===typeof _0x776d65?_0x776d65['stop']():'string'===typeof _0x776d65&&this['soundList'][_0x776d65]['stop']();

},'volume':function(_0x319602){
for(var _0x283d5f in this['soundList']){
if(0x0>_0x319602){
this['soundList'][_0x283d5f]['volume'](0x0);
break;

}isNaN(_0x319602)?this['soundList'][_0x283d5f]['volume'](0x1):0x1<_0x319602?this['soundList'][_0x283d5f]['volume'](0x1):this['soundList'][_0x283d5f]['volume'](_0x319602);

}
},'getVolume':function(){
for(var _0x35f5ce in this['soundList'])return this['soundList'][_0x35f5ce]['volume']();

},'mute':function(_0x3d5a8a){
this['parent'](_0x3d5a8a);
Howler['mute'](!0x0);

},'unmute':function(_0x3cdfc9){
this['parent'](_0x3cdfc9);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x2ca73a,_0x265d7d){
this['parent'](_0x2ca73a,_0x265d7d);
for(var _0x5dfc0e in _0x2ca73a){
var _0x4e28b4=_0x2ca73a[_0x5dfc0e]['path'],_0x4e28b4=new Howl({
'src':[_0x4e28b4+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x4e28b4+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x5dfc0e]=_0x4e28b4;

}
},'play':function(_0x401d5e){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x401d5e)this['bgmPlaying']=!0x0,_0x401d5e['play']();
else if('string'===typeof _0x401d5e)this['bgmPlaying']=!0x0,this['soundList'][_0x401d5e]['play']();
else for(var _0x2d6ce4 in this['soundList']){
this['soundList'][_0x2d6ce4]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x963d64){
this['parent'](_0x963d64);
if(this['bgmPlaying']){
for(var _0x4a1a3a in this['soundList'])this['soundList'][_0x4a1a3a]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x41fb01){
console['log']('howler',_0x41fb01);
for(var _0x37483e in this['soundList']){
if(0x0>_0x41fb01){
this['soundList'][_0x37483e]['volume'](0x0);
break;

}isNaN(_0x41fb01)?this['soundList'][_0x37483e]['volume'](0x1):0x1<_0x41fb01?this['soundList'][_0x37483e]['volume'](0x1):this['soundList'][_0x37483e]['volume'](_0x41fb01);

}
},'getVolume':function(){
for(var _0x5e85d2 in this['soundList'])return this['soundList'][_0x5e85d2]['volume']();

},'mute':function(_0x2f572d){
this['parent'](_0x2f572d);
Howler['mute'](!0x0);

},'unmute':function(_0x5d986b){
this['parent'](_0x5d986b);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x30535f,_0x1850b3){
this['parent'](_0x30535f,_0x1850b3);
for(var _0x760644 in _0x30535f){
this['soundList'][_0x760644]=_0x760644;
var _0x52090b=_0x30535f[_0x760644]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x52090b+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x52090b+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x30535f[_0x760644]['startMp3'],'end':_0x30535f[_0x760644]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x2d7df4){
console['log']('jukebox:',_0x2d7df4);
0x0>=_0x2d7df4?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x2d7df4)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x2d7df4?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x2d7df4);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x39888a){
this['parent'](_0x39888a);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x37e97e){
this['parent'](_0x37e97e);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x35cf92){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x3d24ef){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x4731dc){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x35cf92));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x35cf92,this['initWebAudio'](_0x35cf92));

},'initWebAudio':function(_0x3757){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x4ec320='start',_0x11bdb3='stop',_0x218700=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x218700['start']&&(_0x4ec320='noteOn');
this['webaudio']['compatibility']['start']=_0x4ec320;
'function'!==typeof _0x218700['stop']&&(_0x11bdb3='noteOff');
this['webaudio']['compatibility']['stop']=_0x11bdb3;
for(var _0x9906e0 in _0x3757){
this['soundList'][_0x9906e0]=_0x9906e0;
var _0x11bdb3=_0x3757[_0x9906e0]['path'],_0x4ec320=_0x11bdb3+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x59ef88=_0x11bdb3+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x59ef88=_0x4ec320):(_0x11bdb3=navigator['userAgent']['toLowerCase'](),-0x1!=_0x11bdb3['indexOf']('safari')&&-0x1>=_0x11bdb3['indexOf']('chrome')&&(_0x59ef88=_0x4ec320),_0x11bdb3['indexOf']('win64')&&(_0x59ef88=_0x4ec320));
var _0x1c1909=new XMLHttpRequest();
_0x1c1909['open']('GET',_0x59ef88,!0x0);
_0x1c1909['responseType']='arraybuffer';
_0x1c1909['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x1c1909['response'],function(_0x706ccf){
this['webaudio']['buffer']=_0x706ccf;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x59ef88+'\x22.');

});

}['bind'](this);
_0x1c1909['send']();
if(0x4==_0x1c1909['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x4d44c0){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x3757));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x55910c=function(){
var _0x174ddd=webaudio['context'],_0x81e605=_0x174ddd['createBuffer'](0x1,0x1,0x5622),_0x2a3c53=_0x174ddd['createBufferSource']();
_0x2a3c53['buffer']=_0x81e605;
_0x2a3c53['connect'](_0x174ddd['destination']);
'undefined'===typeof _0x2a3c53['start']?_0x2a3c53['noteOn'](0x0):_0x2a3c53['start'](0x0);
setTimeout(function(){
(_0x2a3c53['playbackState']===_0x2a3c53['PLAYING_STATE']||_0x2a3c53['playbackState']===_0x2a3c53['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x55910c,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x55910c,!0x1);

}
},'initHTML5Audio':function(_0x3ca957){
if(this['useHTML5Audio']&&this['audio']){
var _0x58d52c=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x58d52c['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x58d52c['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x58d52c['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x58d52c['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x58d52c['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x58d52c['canPlayType']('audio/x-m4a;
')||_0x58d52c['canPlayType']('audio/m4a;
')||_0x58d52c['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x58d52c['canPlayType']('audio/x-mp4;
')||_0x58d52c['canPlayType']('audio/mp4;
')||_0x58d52c['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x58d52c['canPlayType']('audio/webm;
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
for(var _0x2b9aee in _0x3ca957){
this['soundList'][_0x2b9aee]=_0x2b9aee;
var _0x59e61e=_0x3ca957[_0x2b9aee]['path'],_0x58d52c=_0x59e61e+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x59e61e=_0x59e61e+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x156bd4=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x156bd4=_0x58d52c:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x156bd4=_0x59e61e);
if(_0x156bd4){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x156bd4=_0x59e61e):(_0x3ca957=navigator['userAgent']['toLowerCase'](),-0x1!=_0x3ca957['indexOf']('safari')&&-0x1>=_0x3ca957['indexOf']('chrome')&&(_0x156bd4=_0x59e61e));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x156bd4;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x156bd4;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x1033ac=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x1033ac,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x1033ac,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x344d15,_0x25c4c2){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x25c4c2&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x1d9cb1='start',_0x236b59='stop',_0x57893c=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x57893c['start']&&(_0x1d9cb1='noteOn');
this['webaudio']['compatibility']['start']=_0x1d9cb1;
'function'!==typeof _0x57893c['stop']&&(_0x236b59='noteOff');
this['webaudio']['compatibility']['stop']=_0x236b59;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x2bdf0b){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x344d15||isNaN(_0x344d15))_0x344d15=0x0,this['pausedTime']&&(_0x344d15=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x344d15,this['webaudio']['buffer']['duration']-_0x344d15),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x344d15));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x344d15);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x148b15=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x344d15)&&(_0x344d15=0x0,this['pausedTime']&&(_0x344d15=this['pausedTime'])),_0x1d9cb1=this['_duration']-_0x344d15,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x3a16a7=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x3a16a7;

}this['play']();

}['bind'](this),0x3e8*_0x1d9cb1+this['playDelay']),0x4===_0x148b15['readyState']||!_0x148b15['readyState']&&navigator['isCocoonJS'])_0x148b15['readyState']=0x4,_0x148b15['currentTime']=_0x344d15,_0x148b15['muted']=this['muteFlag']||_0x148b15['muted'],_0x148b15['volume']=this['_volume'],setTimeout(function(){
_0x148b15['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x5f59eb=function(){
typeof('function'==this['play'])&&(this['play'](),_0x148b15['removeEventListener']('canplaythrough',_0x5f59eb,!0x1));

}['bind'](this);
_0x148b15['addEventListener']('canplaythrough',_0x5f59eb,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x9eb898=this['audio'];
0x4==_0x9eb898['readyState']&&(this['pausedTime']=_0x9eb898['currentTime'],_0x9eb898['currentTime']=0x0,_0x9eb898['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x3498af){
if(isNaN(_0x3498af)||null==_0x3498af)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x3498af,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x46a386){
this['parent'](_0x46a386);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x4eff50){
this['parent'](_0x4eff50);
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
},'land':{
'path':'media/audio/thud'
},'roar':{
'path':'media/audio/roar'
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

},'muteSFX':function(_0x182729){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x182729);

},'muteBGM':function(_0x2fdc76){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x2fdc76);

},'unmuteSFX':function(_0x518071){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x518071);

},'unmuteBGM':function(_0x466fbb){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x466fbb);

},'muteAll':function(_0x4821d3){
this['muteSFX'](_0x4821d3);
this['muteBGM'](_0x4821d3);

},'unmuteAll':function(_0x183951){
this['unlockWebAudio']();
this['unmuteSFX'](_0x183951);
this['unmuteBGM'](_0x183951);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x3a88f9;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x468927=this['bgmPlayer']['jukeboxPlayer'];
if(_0x468927){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x3a88f9=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x39b65a=0.1;
ig['ua']['mobile']&&(_0x39b65a=0.115,ig['ua']['android']&&(_0x39b65a=0.45,_0x3a88f9&&(_0x39b65a=0.3)));
_0x468927['settings']['spritemap']['music']&&(_0x3a88f9=_0x468927['settings']['spritemap']['music']['end']-_0x39b65a,_0x468927['getCurrentTime']()>=_0x3a88f9&&(_0x3a88f9=_0x468927['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x468927['play'](_0x3a88f9,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x39b65a)):_0x468927['setCurrentTime'](_0x3a88f9)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x3a88f9=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x39b65a=0.1,ig['ua']['mobile']&&(_0x39b65a=0.115,ig['ua']['android']&&(_0x39b65a=0.45,_0x3a88f9&&(_0x39b65a=0.3))),_0x468927=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x468927=0.05),ig['music']['currentTrack']&&(_0x3a88f9=ig['music']['currentTrack']['duration']-_0x39b65a,ig['music']['currentTrack']['currentTime']>=_0x3a88f9&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x468927,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x39b65a)):ig['music']['currentTrack']['currentTime']=_0x468927)));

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
var _0x2a2b01=null;
this['browserPrefixes']['forEach'](function(_0x2183a4){
if(this['getHiddenPropertyName'](_0x2183a4)in document)return _0x2a2b01=_0x2183a4;

}['bind'](this));
return _0x2a2b01;

},'getHiddenPropertyName':function(_0x27381a){
return _0x27381a?_0x27381a+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x282a8e){
return(_0x282a8e?_0x282a8e:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x41455d){
return _0x41455d?_0x41455d+'VisibilityState':'visibilityState';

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

},'focus':function(_0x2134bb){
window['focus']&&_0x2134bb&&window['focus']();

},'handleDelayedEvent':function(_0x433cfd){
if(!this['hasView']()||'pause'===_0x433cfd['type']||'pageHide'===_0x433cfd['type']||'blur'===_0x433cfd['type']||'focusout'===_0x433cfd['type']){
if('blur'===_0x433cfd['type']||'focusout'===_0x433cfd['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x433cfd);

}if('focus'===_0x433cfd['type']||'focusin'===_0x433cfd['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x433cfd);

},'startDelayedEventHandler':function(_0x29583c){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x129f5c){
this['handleDelayedEvent'](_0x129f5c);

}['bind'](this,_0x29583c),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x29583c):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x3a74a4){
this['handleDelayedEvent'](_0x3a74a4);

}['bind'](this,_0x29583c),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x29583c):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x1aefc4){
this['handleDelayedEvent'](_0x1aefc4);

}['bind'](this,_0x29583c),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x29583c);

},'onChange':function(_0x46207b){
this['startDelayedEventHandler'](_0x46207b);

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

},'isSet':function(_0x2ce4e4){
return null!==this['get'](_0x2ce4e4);

},'initUnset':function(_0x490e05,_0x2503fb){
null===this['get'](_0x490e05)&&this['set'](_0x490e05,_0x2503fb);

},'get':function(_0x520cfb){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x520cfb));

}catch(_0x24d822){
return window['localStorage']['getItem'](_0x520cfb);

}
},'getInt':function(_0x4e160d){
return~~this['get'](_0x4e160d);

},'getFloat':function(_0x54cbe2){
return parseFloat(this['get'](_0x54cbe2));

},'getBool':function(_0x48f061){
return!!this['get'](_0x48f061);

},'key':function(_0x384a37){
return this['isCapable']()?window['localStorage']['key'](_0x384a37):null;

},'set':function(_0x210acf,_0x5cf158){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x210acf,JSON['stringify'](_0x5cf158));

}catch(_0x3086a7){
console['log'](_0x3086a7);

}
},'setHighest':function(_0xb7c010,_0x3d645b){
_0x3d645b>this['getFloat'](_0xb7c010)&&this['set'](_0xb7c010,_0x3d645b);

},'remove':function(_0x3a7cb7){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x3a7cb7);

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
for(var _0x41bff7 in this['bindings']){
this[_0x41bff7]=_0x41bff7;
for(var _0x357506=0x0;
_0x357506<this['bindings'][_0x41bff7]['length'];
_0x357506++)ig['input']['bind'](this['bindings'][_0x41bff7][_0x357506],_0x41bff7);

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
for(var _0x3c0136 in this['bindings']){
this[_0x3c0136]=_0x3c0136;
for(var _0x5390a2=0x0;
_0x5390a2<this['bindings'][_0x3c0136]['length'];
_0x5390a2++)ig['input']['bind'](this['bindings'][_0x3c0136][_0x5390a2],_0x3c0136);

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
var _0x5c0707=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x5c0707&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x5c0707;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x36624b){
return'object'==typeof _0x36624b?_0x36624b['pressed']:0x1==_0x36624b;

},'buttonDown':function(_0x3edacb){
if(_0x3edacb=this['bindings'][_0x3edacb])this['states'][_0x3edacb]=!0x0,this['downLocks'][_0x3edacb]||(this['presses'][_0x3edacb]=!0x0,this['downLocks'][_0x3edacb]=!0x0);

},'buttonUp':function(_0x4521d1){
if((_0x4521d1=this['bindings'][_0x4521d1])&&this['downLocks'][_0x4521d1]&&!this['upLocks'][_0x4521d1])this['states'][_0x4521d1]=!0x1,this['releases'][_0x4521d1]=!0x0,this['upLocks'][_0x4521d1]=!0x0;

},'clearPressed':function(){
for(var _0x2ebfa6 in this['releases'])this['states'][_0x2ebfa6]=!0x1,this['downLocks'][_0x2ebfa6]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x4277dc,_0x19b1ff){
this['bindings'][_0x4277dc]=_0x19b1ff;

},'unbind':function(_0x2f9aea){
this['releases'][this['bindings'][_0x2f9aea]]=!0x0;
this['bindings'][_0x2f9aea]=null;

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

},'state':function(_0xb7ed8c){
return this['states'][_0xb7ed8c];

},'pressed':function(_0xeecf7f){
return this['presses'][_0xeecf7f];

},'released':function(_0x130015){
return this['releases'][_0x130015];

},'clamp':function(_0x2a8edf,_0x26ed83,_0x6ad173){
return _0x2a8edf<_0x26ed83?_0x26ed83:_0x2a8edf>_0x6ad173?_0x6ad173:_0x2a8edf;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x2c571b in this['bindings']){
for(var _0x28e215=!0x1,_0x1e608d=0x0;
_0x1e608d<this['list']['length'];
_0x1e608d++){
var _0xcd1e83=this['list'][_0x1e608d];
if(_0xcd1e83&&_0xcd1e83['buttons']&&this['buttonPressed'](_0xcd1e83['buttons'][_0x2c571b])){
_0x28e215=!0x0;
break;

}
}_0x28e215?this['buttonDown'](_0x2c571b):this['buttonUp'](_0x2c571b);

}for(_0x1e608d=0x0;
_0x1e608d<this['list']['length'];
_0x1e608d++)if((_0xcd1e83=this['list'][_0x1e608d])&&_0xcd1e83['axes']){
_0x2c571b=_0xcd1e83['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x28e215=_0xcd1e83['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x157886=_0xcd1e83['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0xcd1e83=_0xcd1e83['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x2c571b)?0x0:_0x2c571b;
this['leftStick']['y']+=isNaN(_0x28e215)?0x0:_0x28e215;
this['rightStick']['x']+=isNaN(_0x157886)?0x0:_0x157886;
this['rightStick']['y']+=isNaN(_0xcd1e83)?0x0:_0xcd1e83;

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
for(var _0x4c367e in this['bindings'])for(var _0x28aa64=0x0;
_0x28aa64<this['bindings'][_0x4c367e]['length'];
_0x28aa64++)ig['gamepadInput']['bind'](this['bindings'][_0x4c367e][_0x28aa64],_0x4c367e);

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
for(var _0x21958f=[],_0x1a8c9a=0x0;
_0x1a8c9a<ig['multitouchInput']['touches']['length'];
_0x1a8c9a++){
var _0x5041ba=ig['multitouchInput']['touches'][_0x1a8c9a];
_0x21958f['push']({
'x':_0x5041ba['x'],'y':_0x5041ba['y']
});

}return _0x21958f;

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

},'touchmove':function(_0x108a1a){
if(ig['ua']['touchDevice']){
var _0x35b27d=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x48d7d2=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x35b27d=ig['system']['scale']*(_0x35b27d/ ig['system']['realWidth']),_0x48d7d2=ig['system']['scale']*(_0x48d7d2/ ig['system']['realHeight']);
if(_0x108a1a['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x108a1a['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x92f581={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x92f581=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x1a4cba=0x0;
_0x1a4cba<_0x108a1a['touches']['length'];
_0x1a4cba++){
var _0x49223f=_0x108a1a['touches'][_0x1a4cba];
_0x49223f&&this['touches']['push']({
'x':(_0x49223f['clientX']-_0x92f581['left'])/_0x35b27d,'y':(_0x49223f['clientY']-_0x92f581['top'])/_0x48d7d2
});

}
}else this['windowMove'](_0x108a1a);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x195467){

}
},'touchdown':function(_0x1b3085){
var _0x26e546=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5592c2=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x26e546=ig['system']['scale']*(_0x26e546/ ig['system']['realWidth']),_0x5592c2=ig['system']['scale']*(_0x5592c2/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x1b3085);
else if(ig['ua']['touchDevice']&&_0x1b3085['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x1b3085['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x66ccd6={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x66ccd6=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x3cbad1=0x0;
_0x3cbad1<_0x1b3085['touches']['length'];
_0x3cbad1++){
var _0x397d55=_0x1b3085['touches'][_0x3cbad1];
_0x397d55&&this['touches']['push']({
'x':(_0x397d55['clientX']-_0x66ccd6['left'])/_0x26e546,'y':(_0x397d55['clientY']-_0x66ccd6['top'])/_0x5592c2
});

}
}
},'touchup':function(_0x309472){
var _0x5e9133=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x5e9133=ig['system']['scale']*(_0x5e9133/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x309472);
else{
this['lastEventUp']=_0x309472;
var _0x92b35f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x92b35f=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x309472=(_0x309472['changedTouches'][0x0]['clientX']-_0x92b35f['left'])/_0x5e9133;
for(_0x5e9133=0x0;
_0x5e9133<this['touches']['length'];
_0x5e9133++)this['touches'][_0x5e9133]['x']>=_0x309472-0x28&&this['touches'][_0x5e9133]['x']<=_0x309472+0x28&&this['touches']['splice'](_0x5e9133,0x1);

}
}ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3c05b6){

}
},'windowKeyDown':function(_0x143e12){
var _0x104228=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x25c5a9=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x104228=ig['system']['scale']*(_0x104228/ ig['system']['realWidth']),_0x25c5a9=ig['system']['scale']*(_0x25c5a9/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x32970f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x32970f=ig['system']['canvas']['getBoundingClientRect']());
_0x143e12=_0x143e12['changedTouches']?_0x143e12['changedTouches']:[_0x143e12];
for(var _0x28d0b1=0x0;
_0x28d0b1<_0x143e12['length'];
++_0x28d0b1){
for(var _0x37eee0=_0x143e12[_0x28d0b1],_0x2f5d2a='undefined'!=typeof _0x37eee0['identifier']?_0x37eee0['identifier']:'undefined'!=typeof _0x37eee0['pointerId']?_0x37eee0['pointerId']:0x1,_0x436aed=(_0x37eee0['clientX']-_0x32970f['left'])/_0x104228,_0x37eee0=(_0x37eee0['clientY']-_0x32970f['top'])/_0x25c5a9,_0x1f6482=0x0;
_0x1f6482<this['touches']['length'];
++_0x1f6482)this['touches'][_0x1f6482]['identifier']==_0x2f5d2a&&this['touches']['splice'](_0x1f6482,0x1);
this['touches']['push']({
'x':_0x436aed,'y':_0x37eee0,'identifier':_0x2f5d2a
});

}for(_0x104228=0x0;
_0x104228<this['touches']['length'];
_0x104228++);

}
},'windowKeyUp':function(_0x48394c){
_0x48394c='undefined'!=typeof _0x48394c['identifier']?_0x48394c['identifier']:'undefined'!=typeof _0x48394c['pointerId']?_0x48394c['pointerId']:0x1;
for(var _0x382c9e=0x0;
_0x382c9e<this['touches']['length'];
++_0x382c9e)this['touches'][_0x382c9e]['identifier']==_0x48394c&&this['touches']['splice'](_0x382c9e,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x22652d){

}
},'windowMove':function(_0x56f85a){
var _0x52a61f=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2cdce9=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x52a61f=ig['system']['scale']*(_0x52a61f/ ig['system']['realWidth']),_0x2cdce9=ig['system']['scale']*(_0x2cdce9/ ig['system']['realHeight']),_0x5286d5={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5286d5=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x138194='undefined'!=typeof _0x56f85a['identifier']?_0x56f85a['identifier']:'undefined'!=typeof _0x56f85a['pointerId']?_0x56f85a['pointerId']:0x1,_0xa04e00=0x0;
_0xa04e00<this['touches']['length'];
++_0xa04e00)if(this['touches'][_0xa04e00]['identifier']==_0x138194){
var _0xcf69e6=(_0x56f85a['clientY']-_0x5286d5['top'])/_0x2cdce9;
this['touches'][_0xa04e00]['x']=(_0x56f85a['clientX']-_0x5286d5['left'])/_0x52a61f;
this['touches'][_0xa04e00]['y']=_0xcf69e6;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0xcdd9a2){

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

},'initUnset':function(_0x4e9a81,_0x1d03b1){
null===this['get'](_0x4e9a81)&&this['set'](_0x4e9a81,_0x1d03b1);

},'set':function(_0x400406,_0x3e4ff6){
this['tempData'][_0x400406]=JSON['stringify'](_0x3e4ff6);

},'setHighest':function(_0x145a1a,_0xcdeb9){
_0xcdeb9>this['getFloat'](_0x145a1a)&&this['set'](_0x145a1a,_0xcdeb9);

},'get':function(_0x55b0d2){
return'undefined'==typeof this['tempData'][_0x55b0d2]?null:JSON['parse'](this['tempData'][_0x55b0d2]);

},'getInt':function(_0x40fca7){
return~~this['get'](_0x40fca7);

},'getFloat':function(_0x860370){
return parseFloat(this['get'](_0x860370));

},'getBool':function(_0x1a67d7){
return!!this['get'](_0x1a67d7);

},'isSet':function(_0x3cf201){
return null!==this['get'](_0x3cf201);

},'remove':function(_0x3c4219){
delete this['tempData'][_0x3c4219];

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

}catch(_0x566b59){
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

},'press':function(_0x1a95bd){
return ig['input']['pressed'](_0x1a95bd)||this['gamepad']&&this['gamepad']['press'](_0x1a95bd)?!0x0:!0x1;

},'held':function(_0x162c4f){
return ig['input']['state'](_0x162c4f)||this['gamepad']&&this['gamepad']['state'](_0x162c4f)?!0x0:!0x1;

},'release':function(_0x6cc98b){
return ig['input']['released'](_0x6cc98b)||this['gamepad']&&this['gamepad']['released'](_0x6cc98b)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x2be043,_0x351096,_0x288143,_0x37e186,_0xa09e6f){
return _0x2be043['x']>_0x351096+_0x37e186||_0x2be043['x']<_0x351096||_0x2be043['y']>_0x288143+_0xa09e6f||_0x2be043['y']<_0x288143?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x42c00a){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x125407){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x125407):null;

},'storageGet':function(_0x286ce9){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x286ce9):null;

},'storageSet':function(_0x44b698,_0x1c969a){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x44b698,_0x1c969a):null;

},'assert':function(_0xb4227b,_0x391d38,_0x548ade){
if(_0x391d38!==_0x548ade)throw'actualValue:'+_0x391d38+'\x20not\x20equal\x20to\x20testValue:'+_0x548ade+'\x20at\x20'+_0xb4227b;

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
var _0x34ee86=this['storage']['get'](this['storageName']);
if(null===_0x34ee86||'undefined'===typeof _0x34ee86)_0x34ee86=this['initData']();
for(var _0x2cab4e in _0x34ee86)this['sessionData'][_0x2cab4e]=_0x34ee86[_0x2cab4e];
this['storage']['set'](this['storageName'],_0x34ee86);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x2b1ed7=this['storage']['get'](this['storageName']),_0x2aee8c;
for(_0x2aee8c in _0x2b1ed7)_0x2b1ed7[_0x2aee8c]=this['sessionData'][_0x2aee8c];
this['storage']['set'](this['storageName'],_0x2b1ed7);

};
ig['Game']['prototype']['load']=function(_0xa504e2){
var _0x2d044e=this['storage']['get'](this['storageName']);
this['sessionData'][_0xa504e2]=_0x2d044e[_0xa504e2];
return _0x2d044e[_0xa504e2];

};
ig['Game']['prototype']['save']=function(_0x43386a,_0x25b5c9){
var _0x19bdb0=this['storage']['get'](this['storageName']);
_0x19bdb0[_0x43386a]=_0x25b5c9;
this['storage']['set'](this['storageName'],_0x19bdb0);
this['sessionData'][_0x43386a]=_0x25b5c9;

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'loaderStatus':0x0,'tapToStartDivId':'tap-to-start','bgImg':new ig['Image']('media/graphics/games/bg-menu-01.png'),'title':new ig['Image']('media/graphics/games/title.png'),'frameFill':new ig['Image']('media/graphics/games/loading-bar.png'),'frameBG':new ig['Image']('media/graphics/games/loading-bar-bg.png'),'capLeft':new ig['Image']('media/graphics/games/loading-cap.png'),'tmpScale':0x1,'init':function(_0x2f7315,_0x3c2d0c){
this['parent'](_0x2f7315,_0x3c2d0c);
this['ctx']=ig['system']['context'];
ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
'function'===typeof _gameLoading&&_gameLoading(this['_drawStatus']);
'function'===typeof _gameLoaded&&_gameLoaded();
this['loaderStatus']=0x1;
this['draw']();
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
this['loaderStatus']=0x2;
ig['system']['setGame'](MyGame);

}['bind'](this)):(this['loaderStatus']=0x2,ig['system']['setGame'](MyGame));

},'tapToStartDiv':function(_0x1a511d){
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
\x20font-family:\x20nexabold;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>';
(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x22b2fd){
console['log'](_0x22b2fd);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x1a511d&&_0x1a511d();

});

}
},'drawCheck':0x0,'draw':function(){
this['getScale']();
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
'function'===typeof _gameLoading&&_gameLoading(this['_drawStatus']);
this['drawBg']();
this['ctx']['save']();
var _0x4df450=ig['responsive']['toAnchor'](0x0,0xc8,'center')['y'];
if(!(0x1>this['frameBG']['width']||0x1>this['frameBG']['height'])){
this['frameBG']['draw'](0.5*(ig['system']['width']-this['frameBG']['width']),_0x4df450);
0x0>=this['_drawStatus']?this['_drawStatus']:0x1<this['_drawStatus']&&(this['_drawStatus']=0x1);
var _0xf2d7b0=this['_drawStatus']*this['frameFill']['width'],_0x7cdde=this['frameFill']['height'];
if(!(0x1>_0xf2d7b0)&&!(0x1>_0x7cdde)){
var _0xdcd37d=0.5*(ig['system']['width']-this['frameFill']['width']),_0x4df450=_0x4df450+(this['frameBG']['height']-this['frameFill']['height'])/0x2;
0x1<=this['frameFill']['width']&&0x1<=this['frameFill']['height']&&this['frameFill']['draw'](_0xdcd37d,_0x4df450,0x0,0x0,_0xf2d7b0,_0x7cdde);
ig['system']['context']['save']();
ig['system']['context']['font']='27px\x20nexabold';
ig['system']['context']['fillText']('preload\x20nexabold',-0x64,-0x64);
ig['system']['context']['restore']();

}
}
},'drawBg':function(){
var _0x5c8d10=this['bgImg']['width'],_0x4193d5=this['bgImg']['height'];
this['bgImg']['width']<ig['responsive']['width']&&(_0x5c8d10=ig['responsive']['width'],_0x4193d5=ig['responsive']['width']/this['bgImg']['width']*this['bgImg']['height']);
_0x4193d5<ig['responsive']['height']&&(_0x5c8d10*=ig['responsive']['height']/_0x4193d5,_0x4193d5=ig['responsive']['height']);
this['ctx']['save']();
this['ctx']['drawImage'](this['bgImg']['data'],(ig['responsive']['width']-_0x5c8d10)/0x2,(ig['responsive']['height']-_0x4193d5)/0x2,_0x5c8d10,_0x4193d5);
this['ctx']['restore']();
this['ctx']['save']();
this['ctx']['scale'](this['tmpScale'],this['tmpScale']);
_0x5c8d10=ig['responsive']['toAnchor'](0x0,0x78,'center');
this['title']['draw']((_0x5c8d10['x']-this['title']['width']*this['tmpScale']/0x2)/this['tmpScale'],(_0x5c8d10['y']-0x5*this['title']['height']*this['tmpScale'])/this['tmpScale']);
this['ctx']['restore']();

},'getScale':function(){
this['tmpScale']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x3a5a8e){
for(var _0x107fa6=0x0;
_0x107fa6<this['length'];
++_0x107fa6)if(this[_0x107fa6]===_0x3a5a8e)return _0x107fa6;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x24b0bf=[],_0x41ef0e=0x0;
_0x41ef0e<this['tweens']['length'];
_0x41ef0e++)this['tweens'][_0x41ef0e]['update'](),this['tweens'][_0x41ef0e]['complete']||_0x24b0bf['push'](this['tweens'][_0x41ef0e]);
this['tweens']=_0x24b0bf;

}
};
ig['Entity']['prototype']['tween']=function(_0x28b28c,_0xce5718,_0x2fee38){
_0x28b28c=new ig['Tween'](this,_0x28b28c,_0xce5718,_0x2fee38);
this['tweens']['push'](_0x28b28c);
return _0x28b28c;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x4dcbaa=0x0;
_0x4dcbaa<this['tweens']['length'];
_0x4dcbaa++)this['tweens'][_0x4dcbaa]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x15f42a=0x0;
_0x15f42a<this['tweens']['length'];
_0x15f42a++)this['tweens'][_0x15f42a]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x269b87){
for(var _0x503d2d=0x0;
_0x503d2d<this['tweens']['length'];
_0x503d2d++)this['tweens'][_0x503d2d]['stop'](_0x269b87);

};
ig['Tween']=function(_0x462832,_0x3e969c,_0x537a3b,_0x4e47ec){
var _0x1d8744={

},_0x14da25={

},_0x169a51={

},_0x58890d=0x0,_0x49d2c2=!0x1,_0x5b57ce=!0x1,_0x76fa51=!0x1;
this['duration']=_0x537a3b;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x4e47ec);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x14cee2){
_0x76fa51=_0x14cee2;

};
this['initEnd']=function(_0x4c1d2e,_0x13b80d,_0x50597c){
if('object'!==typeof _0x13b80d[_0x4c1d2e])_0x50597c[_0x4c1d2e]=_0x13b80d[_0x4c1d2e];
else for(subprop in _0x13b80d[_0x4c1d2e])_0x50597c[_0x4c1d2e]||(_0x50597c[_0x4c1d2e]={

}),this['initEnd'](subprop,_0x13b80d[_0x4c1d2e],_0x50597c[_0x4c1d2e]);

};
this['initStart']=function(_0x15caed,_0x35ef4e,_0x3f22c9,_0x59463d){
if('object'!==typeof _0x3f22c9[_0x15caed])'undefined'!==typeof _0x35ef4e[_0x15caed]&&(_0x59463d[_0x15caed]=_0x3f22c9[_0x15caed]);
else for(subprop in _0x3f22c9[_0x15caed])_0x59463d[_0x15caed]||(_0x59463d[_0x15caed]={

}),'undefined'!==typeof _0x35ef4e[_0x15caed]&&this['initStart'](subprop,_0x35ef4e[_0x15caed],_0x3f22c9[_0x15caed],_0x59463d[_0x15caed]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x58890d=0x0;
-0x1==_0x462832['tweens']['indexOf'](this)&&_0x462832['tweens']['push'](this);
_0x5b57ce=!0x0;
_0x49d2c2=new ig['Timer']();
for(var _0x15368a in _0x3e969c)this['initEnd'](_0x15368a,_0x3e969c,_0x14da25);
for(_0x15368a in _0x14da25)this['initStart'](_0x15368a,_0x14da25,_0x462832,_0x1d8744),this['initDelta'](_0x15368a,_0x169a51,_0x462832,_0x14da25);

};
this['initDelta']=function(_0x222a2b,_0x3b0215,_0x55caac,_0x4ad3a4){
if('object'!==typeof _0x4ad3a4[_0x222a2b])_0x3b0215[_0x222a2b]=_0x4ad3a4[_0x222a2b]-_0x55caac[_0x222a2b];
else for(subprop in _0x4ad3a4[_0x222a2b])_0x3b0215[_0x222a2b]||(_0x3b0215[_0x222a2b]={

}),this['initDelta'](subprop,_0x3b0215[_0x222a2b],_0x55caac[_0x222a2b],_0x4ad3a4[_0x222a2b]);

};
this['propUpdate']=function(_0x24818d,_0x1a37a9,_0x41cd28,_0x1238d7,_0x465d1e){
if('object'!==typeof _0x41cd28[_0x24818d])_0x1a37a9[_0x24818d]='undefined'!=typeof _0x41cd28[_0x24818d]?_0x41cd28[_0x24818d]+_0x1238d7[_0x24818d]*_0x465d1e:_0x1a37a9[_0x24818d];
else for(subprop in _0x41cd28[_0x24818d])this['propUpdate'](subprop,_0x1a37a9[_0x24818d],_0x41cd28[_0x24818d],_0x1238d7[_0x24818d],_0x465d1e);

};
this['propSet']=function(_0x4104ad,_0x341f45,_0x449085){
if('object'!==typeof _0x341f45[_0x4104ad])_0x449085[_0x4104ad]=_0x341f45[_0x4104ad];
else for(subprop in _0x341f45[_0x4104ad])_0x449085[_0x4104ad]||(_0x449085[_0x4104ad]={

}),this['propSet'](subprop,_0x341f45[_0x4104ad],_0x449085[_0x4104ad]);

};
this['update']=function(){
if(!_0x5b57ce)return!0x1;
if(this['delay']){
if(_0x49d2c2['delta']()<this['delay'])return;
this['delay']=0x0;
_0x49d2c2['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x5973f4=(_0x49d2c2['delta']()+_0x58890d)/this['duration'],_0x5973f4=0x1<_0x5973f4?0x1:_0x5973f4,_0xd61e22=this['easing'](_0x5973f4);
for(property in _0x169a51)this['propUpdate'](property,_0x462832,_0x1d8744,_0x169a51,_0xd61e22);
if(0x1<=_0x5973f4){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x76fa51&&_0x76fa51['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x1d8744)this['propSet'](property,_0x1d8744,_0x462832);
_0x58890d=0x0;
_0x49d2c2['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x5973f4={

};
_0xd61e22={

};
ig['merge'](_0x5973f4,_0x14da25);
ig['merge'](_0xd61e22,_0x1d8744);
ig['merge'](_0x1d8744,_0x5973f4);
ig['merge'](_0x14da25,_0xd61e22);
for(property in _0x14da25)this['initDelta'](property,_0x169a51,_0x462832,_0x14da25);
_0x58890d=0x0;
_0x49d2c2['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x49d2c2&&_0x49d2c2['delta']&&(_0x58890d+=_0x49d2c2['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x49d2c2&&_0x49d2c2['reset']&&_0x49d2c2['reset']();

};
this['stop']=function(_0x273e28){
_0x273e28&&(this['loop']=this['complete']=this['paused']=!0x1,_0x58890d+=_0x537a3b,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x39a575){
return _0x39a575;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x15f930){
return _0x15f930*_0x15f930;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x316b42){
return-_0x316b42*(_0x316b42-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x3a437c){
return 0x1>(_0x3a437c*=0x2)?0.5*_0x3a437c*_0x3a437c:-0.5*(--_0x3a437c*(_0x3a437c-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x5e388e){
return _0x5e388e*_0x5e388e*_0x5e388e;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x22f7a6){
return--_0x22f7a6*_0x22f7a6*_0x22f7a6+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x4d2f15){
return 0x1>(_0x4d2f15*=0x2)?0.5*_0x4d2f15*_0x4d2f15*_0x4d2f15:0.5*((_0x4d2f15-=0x2)*_0x4d2f15*_0x4d2f15+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0xf97206){
return _0xf97206*_0xf97206*_0xf97206*_0xf97206;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x3ae029){
return-(--_0x3ae029*_0x3ae029*_0x3ae029*_0x3ae029-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x26fb0c){
return 0x1>(_0x26fb0c*=0x2)?0.5*_0x26fb0c*_0x26fb0c*_0x26fb0c*_0x26fb0c:-0.5*((_0x26fb0c-=0x2)*_0x26fb0c*_0x26fb0c*_0x26fb0c-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x460351){
return _0x460351*_0x460351*_0x460351*_0x460351*_0x460351;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0xcda331){
return(_0xcda331-=0x1)*_0xcda331*_0xcda331*_0xcda331*_0xcda331+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x1761eb){
return 0x1>(_0x1761eb*=0x2)?0.5*_0x1761eb*_0x1761eb*_0x1761eb*_0x1761eb*_0x1761eb:0.5*((_0x1761eb-=0x2)*_0x1761eb*_0x1761eb*_0x1761eb*_0x1761eb+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x159ca1){
return-Math['cos'](_0x159ca1*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x4830a8){
return Math['sin'](_0x4830a8*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x1a922c){
return-0.5*(Math['cos'](Math['PI']*_0x1a922c)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x2993d2){
return 0x0==_0x2993d2?0x0:Math['pow'](0x2,0xa*(_0x2993d2-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x1a6f66){
return 0x1==_0x1a6f66?0x1:-Math['pow'](0x2,-0xa*_0x1a6f66)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x47ba87){
return 0x0==_0x47ba87?0x0:0x1==_0x47ba87?0x1:0x1>(_0x47ba87*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x47ba87-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x47ba87-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x290553){
return-(Math['sqrt'](0x1-_0x290553*_0x290553)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x170db2){
return Math['sqrt'](0x1- --_0x170db2*_0x170db2);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x14d4a1){
return 0x1>(_0x14d4a1/=0.5)?-0.5*(Math['sqrt'](0x1-_0x14d4a1*_0x14d4a1)-0x1):0.5*(Math['sqrt'](0x1-(_0x14d4a1-=0x2)*_0x14d4a1)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0xde5fb5){
var _0x5d1436,_0x4c976e=0.1,_0x294175=0.4;
if(0x0==_0xde5fb5)return 0x0;
if(0x1==_0xde5fb5)return 0x1;
_0x294175||(_0x294175=0.3);
!_0x4c976e||0x1>_0x4c976e?(_0x4c976e=0x1,_0x5d1436=_0x294175/0x4):_0x5d1436=_0x294175/(0x2*Math['PI'])*Math['asin'](0x1/_0x4c976e);
return-(_0x4c976e*Math['pow'](0x2,0xa*(_0xde5fb5-=0x1))*Math['sin'](0x2*(_0xde5fb5-_0x5d1436)*Math['PI']/_0x294175));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x5a3988){
var _0x1a63a1,_0x1efe87=0.1,_0xefaea4=0.4;
if(0x0==_0x5a3988)return 0x0;
if(0x1==_0x5a3988)return 0x1;
_0xefaea4||(_0xefaea4=0.3);
!_0x1efe87||0x1>_0x1efe87?(_0x1efe87=0x1,_0x1a63a1=_0xefaea4/0x4):_0x1a63a1=_0xefaea4/(0x2*Math['PI'])*Math['asin'](0x1/_0x1efe87);
return _0x1efe87*Math['pow'](0x2,-0xa*_0x5a3988)*Math['sin'](0x2*(_0x5a3988-_0x1a63a1)*Math['PI']/_0xefaea4)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x472165){
var _0x5bafd8,_0x293f9b=0.1,_0x54e168=0.4;
if(0x0==_0x472165)return 0x0;
if(0x1==_0x472165)return 0x1;
_0x54e168||(_0x54e168=0.3);
!_0x293f9b||0x1>_0x293f9b?(_0x293f9b=0x1,_0x5bafd8=_0x54e168/0x4):_0x5bafd8=_0x54e168/(0x2*Math['PI'])*Math['asin'](0x1/_0x293f9b);
return 0x1>(_0x472165*=0x2)?-0.5*_0x293f9b*Math['pow'](0x2,0xa*(_0x472165-=0x1))*Math['sin'](0x2*(_0x472165-_0x5bafd8)*Math['PI']/_0x54e168):0.5*_0x293f9b*Math['pow'](0x2,-0xa*(_0x472165-=0x1))*Math['sin'](0x2*(_0x472165-_0x5bafd8)*Math['PI']/_0x54e168)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0xc1d398){
return _0xc1d398*_0xc1d398*(2.70158*_0xc1d398-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x2cd608){
return(_0x2cd608-=0x1)*_0x2cd608*(2.70158*_0x2cd608+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x29c7b3){
return 0x1>(_0x29c7b3*=0x2)?0.5*_0x29c7b3*_0x29c7b3*(3.5949095*_0x29c7b3-2.5949095):0.5*((_0x29c7b3-=0x2)*_0x29c7b3*(3.5949095*_0x29c7b3+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x20b2be){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x20b2be);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x1705d6){
return(_0x1705d6/=0x1)<0x1/2.75?7.5625*_0x1705d6*_0x1705d6:_0x1705d6<0x2/2.75?7.5625*(_0x1705d6-=1.5/2.75)*_0x1705d6+0.75:_0x1705d6<2.5/2.75?7.5625*(_0x1705d6-=2.25/2.75)*_0x1705d6+0.9375:7.5625*(_0x1705d6-=2.625/2.75)*_0x1705d6+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x24ca14){
return 0.5>_0x24ca14?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x24ca14):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x24ca14-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x159311,_0x95f71b){
var _0x1c506=_0x159311['length']-0x1,_0x391c74=_0x1c506*_0x95f71b,_0x36739f=Math['floor'](_0x391c74),_0x244eb5=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x95f71b?_0x244eb5(_0x159311[0x0],_0x159311[0x1],_0x391c74):0x1<_0x95f71b?_0x244eb5(_0x159311[_0x1c506],_0x159311[_0x1c506-0x1],_0x1c506-_0x391c74):_0x244eb5(_0x159311[_0x36739f],_0x159311[_0x36739f+0x1>_0x1c506?_0x1c506:_0x36739f+0x1],_0x391c74-_0x36739f);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x3cd8c1){
this['standing']=!0x1;
_0x3cd8c1['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x3cd8c1['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x3cd8c1['collision']['slope']){
var _0x20c546=_0x3cd8c1['collision']['slope'];
if(0x0<this['bounciness']){
var _0x23fe6d=this['vel']['x']*_0x20c546['nx']+this['vel']['y']*_0x20c546['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x20c546['nx']*_0x23fe6d)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x20c546['ny']*_0x23fe6d)*this['bounciness'];

}else _0x23fe6d=(this['vel']['x']*_0x20c546['x']+this['vel']['y']*_0x20c546['y'])/(_0x20c546['x']*_0x20c546['x']+_0x20c546['y']*_0x20c546['y']),this['vel']['x']=_0x20c546['x']*_0x23fe6d,this['vel']['y']=_0x20c546['y']*_0x23fe6d,_0x20c546=Math['atan2'](_0x20c546['x'],_0x20c546['y']),_0x20c546>this['slopeStanding']['min']&&_0x20c546<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x3cd8c1['pos']['x'];
this['pos']['y']=_0x3cd8c1['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x1195d4){
for(var _0x18cd9b=0x0;
_0x18cd9b<this['length'];
++_0x18cd9b)if(this[_0x18cd9b]===_0x1195d4)return _0x18cd9b;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x434e49){
this['_tweens']['push'](_0x434e49);

},'remove':function(_0x5c1b43){
_0x5c1b43=this['_tweens']['indexOf'](_0x5c1b43);
-0x1!==_0x5c1b43&&this['_tweens']['splice'](_0x5c1b43,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0xfce95f=0x0,_0x23f413=null;
_0xfce95f<this['_tweens']['length'];
)_0x23f413=this['_tweens'][_0xfce95f],_0x23f413['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x23f413),_0x23f413['pause']()),_0xfce95f++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x3d1832=0x0;
_0x3d1832<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x3d1832]['resume'](),_0x3d1832++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x7f13ad,_0x99a5b3){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x5dcc1a=0x0;
for(_0x7f13ad=void 0x0!==_0x7f13ad?_0x7f13ad:ig['game']['tweens']['now']();
_0x5dcc1a<this['_tweens']['length'];
)this['_tweens'][_0x5dcc1a]['update'](_0x7f13ad)||_0x99a5b3?_0x5dcc1a++:this['_tweens']['splice'](_0x5dcc1a,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x37b2ba){
this['_object']=_0x37b2ba;

},'to':function(_0x3179ef,_0xeb4bee){
this['_valuesEnd']=_0x3179ef;
void 0x0!==_0xeb4bee&&(this['_duration']=_0xeb4bee);
return this;

},'start':function(_0x17f304){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x17f304?_0x17f304:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x38998b in this['_valuesEnd']){
if(this['_valuesEnd'][_0x38998b]instanceof Array){
if(0x0===this['_valuesEnd'][_0x38998b]['length'])continue;
this['_valuesEnd'][_0x38998b]=[this['_object'][_0x38998b]]['concat'](this['_valuesEnd'][_0x38998b]);

}void 0x0!==this['_object'][_0x38998b]&&(this['_valuesStart'][_0x38998b]=this['_object'][_0x38998b],!0x1===this['_valuesStart'][_0x38998b]instanceof Array&&(this['_valuesStart'][_0x38998b]*=0x1),this['_valuesStartRepeat'][_0x38998b]=this['_valuesStart'][_0x38998b]||0x0);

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
var _0x2269fb=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x2269fb;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x222d10=0x0,_0x2e0b65=this['_chainedTweens']['length'];
_0x222d10<_0x2e0b65;
_0x222d10++)this['_chainedTweens'][_0x222d10]['stop']();

},'delay':function(_0x581c00){
this['_delayTime']=_0x581c00;
return this;

},'repeat':function(_0x5a383f){
this['_repeat']=_0x5a383f;
return this;

},'repeatDelay':function(_0x1afaa2){
this['_repeatDelayTime']=_0x1afaa2;
return this;

},'yoyo':function(_0x13175d){
this['_yoyo']=_0x13175d;
return this;

},'easing':function(_0x48f202){
this['_easingFunction']=_0x48f202;
return this;

},'interpolation':function(_0x314aa2){
this['_interpolationFunction']=_0x314aa2;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0xf44239){
this['_onStartCallback']=_0xf44239;
return this;

},'onUpdate':function(_0x4c297d){
this['_onUpdateCallback']=_0x4c297d;
return this;

},'onComplete':function(_0xc36449){
this['_onCompleteCallback']=_0xc36449;
return this;

},'onStop':function(_0x42b8a0){
this['_onStopCallback']=_0x42b8a0;
return this;

},'onPause':function(_0x47d360){
this['_onPauseCallback']=_0x47d360;
return this;

},'onResume':function(_0x6bea25){
this['_onResumeCallback']=_0x6bea25;
return this;

},'update':function(_0x108a66){
var _0x2dcb39,_0x3dad7a,_0x2371ec;
if(_0x108a66<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x3dad7a=(_0x108a66-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x3dad7a=0x1<_0x3dad7a?0x1:_0x3dad7a;
_0x2371ec=this['_easingFunction'](_0x3dad7a);
for(_0x2dcb39 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x2dcb39]){
var _0x103e1a=this['_valuesStart'][_0x2dcb39]||0x0,_0x41f71c=this['_valuesEnd'][_0x2dcb39];
_0x41f71c instanceof Array?this['_object'][_0x2dcb39]=this['_interpolationFunction'](_0x41f71c,_0x2371ec):('string'===typeof _0x41f71c&&(_0x41f71c='+'===_0x41f71c['charAt'](0x0)||'-'===_0x41f71c['charAt'](0x0)?_0x103e1a+parseFloat(_0x41f71c):parseFloat(_0x41f71c)),'number'===typeof _0x41f71c&&(this['_object'][_0x2dcb39]=_0x103e1a+(_0x41f71c-_0x103e1a)*_0x2371ec));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x2371ec);
if(0x1===_0x3dad7a)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x2dcb39 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x2dcb39]&&(this['_valuesStartRepeat'][_0x2dcb39]=_valuesStartRepeat[_0x2dcb39]+parseFloat(_valuesEnd[_0x2dcb39])),this['_yoyo']&&(_0x3dad7a=this['_valuesStartRepeat'][_0x2dcb39],this['_valuesStartRepeat'][_0x2dcb39]=this['_valuesEnd'][_0x2dcb39],this['_valuesEnd'][_0x2dcb39]=_0x3dad7a),this['_valuesStart'][_0x2dcb39]=this['_valuesStartRepeat'][_0x2dcb39];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x108a66+this['_repeatDelayTime']:_0x108a66+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x108a66=0x0;
for(_0x2dcb39=this['_chainedTweens']['length'];
_0x108a66<_0x2dcb39;
_0x108a66++)this['_chainedTweens'][_0x108a66]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x480e30=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x5d4dba,_0x27582d){
var _0x752a10=_0x5d4dba['length']-0x1,_0x45c4c6=_0x752a10*_0x27582d,_0x7fee78=Math['floor'](_0x45c4c6),_0x4b262b=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x27582d?_0x4b262b(_0x5d4dba[0x0],_0x5d4dba[0x1],_0x45c4c6):0x1<_0x27582d?_0x4b262b(_0x5d4dba[_0x752a10],_0x5d4dba[_0x752a10-0x1],_0x752a10-_0x45c4c6):_0x4b262b(_0x5d4dba[_0x7fee78],_0x5d4dba[_0x7fee78+0x1>_0x752a10?_0x752a10:_0x7fee78+0x1],_0x45c4c6-_0x7fee78);

},'Bezier':function(_0x553ef6,_0x367209){
for(var _0x54ba88=0x0,_0xeac3d=_0x553ef6['length']-0x1,_0x39255=Math['pow'],_0x24c603=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x3039d9=0x0;
_0x3039d9<=_0xeac3d;
_0x3039d9++)_0x54ba88+=_0x39255(0x1-_0x367209,_0xeac3d-_0x3039d9)*_0x39255(_0x367209,_0x3039d9)*_0x553ef6[_0x3039d9]*_0x24c603(_0xeac3d,_0x3039d9);
return _0x54ba88;

},'CatmullRom':function(_0x309a9d,_0x4b4e56){
var _0x2ce1ab=_0x309a9d['length']-0x1,_0x126c30=_0x2ce1ab*_0x4b4e56,_0x4ecf70=Math['floor'](_0x126c30),_0x33050a=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x309a9d[0x0]===_0x309a9d[_0x2ce1ab]?(0x0>_0x4b4e56&&(_0x4ecf70=Math['floor'](_0x126c30=_0x2ce1ab*(0x1+_0x4b4e56))),_0x33050a(_0x309a9d[(_0x4ecf70-0x1+_0x2ce1ab)%_0x2ce1ab],_0x309a9d[_0x4ecf70],_0x309a9d[(_0x4ecf70+0x1)%_0x2ce1ab],_0x309a9d[(_0x4ecf70+0x2)%_0x2ce1ab],_0x126c30-_0x4ecf70)):0x0>_0x4b4e56?_0x309a9d[0x0]-(_0x33050a(_0x309a9d[0x0],_0x309a9d[0x0],_0x309a9d[0x1],_0x309a9d[0x1],-_0x126c30)-_0x309a9d[0x0]):0x1<_0x4b4e56?_0x309a9d[_0x2ce1ab]-(_0x33050a(_0x309a9d[_0x2ce1ab],_0x309a9d[_0x2ce1ab],_0x309a9d[_0x2ce1ab-0x1],_0x309a9d[_0x2ce1ab-0x1],_0x126c30-_0x2ce1ab)-_0x309a9d[_0x2ce1ab]):_0x33050a(_0x309a9d[_0x4ecf70?_0x4ecf70-0x1:0x0],_0x309a9d[_0x4ecf70],_0x309a9d[_0x2ce1ab<_0x4ecf70+0x1?_0x2ce1ab:_0x4ecf70+0x1],_0x309a9d[_0x2ce1ab<_0x4ecf70+0x2?_0x2ce1ab:_0x4ecf70+0x2],_0x126c30-_0x4ecf70);

},'Utils':{
'Linear':function(_0x57cee3,_0x4c4c2d,_0x2f7c3b){
return(_0x4c4c2d-_0x57cee3)*_0x2f7c3b+_0x57cee3;

},'Bernstein':function(_0x260cc1,_0x3dedbf){
var _0x16886c=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x16886c(_0x260cc1)/_0x16886c(_0x3dedbf)/_0x16886c(_0x260cc1-_0x3dedbf);

},'Factorial':function(_0xc1d884){
var _0x5a8ccd=0x1;
if(_0x480e30[_0xc1d884])return _0x480e30[_0xc1d884];
for(var _0xfef68=_0xc1d884;
0x1<_0xfef68;
_0xfef68--)_0x5a8ccd*=_0xfef68;
return _0x480e30[_0xc1d884]=_0x5a8ccd;

},'CatmullRom':function(_0x21f635,_0x49f573,_0x3bb3c5,_0x3f0613,_0x5b4fae){
_0x21f635=0.5*(_0x3bb3c5-_0x21f635);
_0x3f0613=0.5*(_0x3f0613-_0x49f573);
var _0x31e0cd=_0x5b4fae*_0x5b4fae;
return(0x2*_0x49f573-0x2*_0x3bb3c5+_0x21f635+_0x3f0613)*_0x5b4fae*_0x31e0cd+(-0x3*_0x49f573+0x3*_0x3bb3c5-0x2*_0x21f635-_0x3f0613)*_0x31e0cd+_0x21f635*_0x5b4fae+_0x49f573;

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

}var _0x167aa5=getQueryVariable('webview');
if(_0x167aa5)switch(_0x167aa5){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x167aa5=getQueryVariable('debug'))switch(_0x167aa5){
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
'init':function(_0x1502cd,_0x2a69d0){
this['game']=_0x1502cd;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x2a69d0);

},'loadLevel':function(_0x6c029f){
for(var _0x41cf0f in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x550b84=ig['domHandler']['getElementById']('#'+_0x41cf0f);
ig['domHandler']['hide'](_0x550b84);

}this['currentLevel']=_0x6c029f;
this['game']['loadLevel'](this['levels'][_0x6c029f]);
return!0x0;

},'loadLevelWithoutEntities':function(_0xc80c6a){
this['currentLevel']=_0xc80c6a;
this['game']['loadLevelWithoutEntities'](this['levels'][_0xc80c6a]);
return!0x0;

},'append':function(_0x2045e9){
newLevels=[];
return'object'===typeof _0x2045e9?(_0x2045e9['constructor']===[]['constructor']?newLevels=_0x2045e9:newLevels[0x0]=_0x2045e9,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x4847f0){
var _0x5db76b=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x4847f0&&(_0x5db76b=i);
return 0x0<=_0x5db76b?this['loadLevel'](_0x5db76b):!0x1;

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

},'isSet':function(_0x41c863){
return null!==this['get'](_0x41c863);

},'initUnset':function(_0xe8726a,_0x4e6a2f){
null===this['get'](_0xe8726a)&&this['set'](_0xe8726a,_0x4e6a2f);

},'get':function(_0xcb24eb){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0xcb24eb));

}catch(_0x50958f){
return window['localStorage']['getItem'](_0xcb24eb);

}
},'getInt':function(_0x5a3066){
return~~this['get'](_0x5a3066);

},'getFloat':function(_0x501cb2){
return parseFloat(this['get'](_0x501cb2));

},'getBool':function(_0x361741){
return!!this['get'](_0x361741);

},'key':function(_0x25230c){
return this['isCapable']()?window['localStorage']['key'](_0x25230c):null;

},'set':function(_0x596887,_0x3c22ce){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x596887,JSON['stringify'](_0x3c22ce));

}catch(_0x354358){
console['log'](_0x354358);

}
},'setHighest':function(_0x16599d,_0x3b2f6a){
_0x3b2f6a>this['getFloat'](_0x16599d)&&this['set'](_0x16599d,_0x3b2f6a);

},'remove':function(_0x38cfc0){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x38cfc0);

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

}catch(_0x41f22a){

}
},'requestFullscreen':function(){
var _0x38e9a5=document['documentElement'];
_0x38e9a5['requestFullscreen']?_0x38e9a5['requestFullscreen']():_0x38e9a5['webkitRequestFullscreen']?_0x38e9a5['webkitRequestFullscreen']():_0x38e9a5['mozRequestFullScreen']?_0x38e9a5['mozRequestFullScreen']():_0x38e9a5['msRequestFullscreen']?_0x38e9a5['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x560ee4){
var _0x6eab47=ig['Fullscreen']['divs'],_0x2327fb;
for(_0x2327fb in _0x6eab47)_0x6eab47=ig['domHandler']['getElementById']('#'+_0x2327fb),ig['domHandler']['hide'](_0x6eab47);
return this['parent'](_0x560ee4);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x5329fe=ig['Fullscreen']['divs'],_0x33b4b6;
for(_0x33b4b6 in _0x5329fe){
var _0x43dbe5=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x3b1333=ig['domHandler']['getElementById']('#'+_0x33b4b6),_0x8dbefb=_0x5329fe[_0x33b4b6]['entity_pos_x'],_0x46d02f=_0x5329fe[_0x33b4b6]['entity_pos_y'],_0x469f84=_0x5329fe[_0x33b4b6]['width'],_0x1333b4=_0x5329fe[_0x33b4b6]['height'],_0x19b138=ig['domHandler']['getElementById']('#canvas'),_0x26c2b8=ig['domHandler']['getOffsets'](_0x19b138);
ig['ua']['mobile']?(_0x19b138=_0x26c2b8['left'],_0x26c2b8=_0x26c2b8['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x8dbefb=Math['floor'](_0x19b138+_0x8dbefb*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x46d02f=Math['floor'](_0x26c2b8+_0x46d02f*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x469f84=Math['floor'](_0x469f84*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1333b4=Math['floor'](_0x1333b4*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x8dbefb=Math['floor'](_0x8dbefb*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x46d02f=Math['floor'](_0x46d02f*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x469f84=Math['floor'](_0x469f84*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1333b4=Math['floor'](_0x1333b4*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x19b138=_0x26c2b8['left'],_0x26c2b8=_0x26c2b8['top'],_0x8dbefb=Math['floor'](_0x19b138+_0x8dbefb*_0x43dbe5)+'px',_0x46d02f=Math['floor'](_0x26c2b8+_0x46d02f*_0x43dbe5)+'px',_0x469f84=Math['floor'](_0x469f84*_0x43dbe5)+'px',_0x1333b4=Math['floor'](_0x1333b4*_0x43dbe5)+'px');
ig['domHandler']['css'](_0x3b1333,{
'float':'left','position':'absolute','left':_0x8dbefb,'top':_0x46d02f,'width':_0x469f84,'height':_0x1333b4,'z-index':0x3
});
_0x5329fe[_0x33b4b6]['font-size']&&ig['domHandler']['css'](_0x3b1333,{
'font-size':_0x5329fe[_0x33b4b6]['font-size']*_0x43dbe5+'px'
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x3de124,_0x47a914,_0x325fae){
this['parent'](_0x3de124,_0x47a914,_0x325fae);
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
var _0x5372bb=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x5372bb?(ig['domHandler']['show'](_0x5372bb),ig['domHandler']['attr'](_0x5372bb,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x19ecdc,_0x5c5c84){
_0x19ecdc=this['pos']['x'];
_0x5c5c84=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0x19ecdc&&this['prevPos']['y']===_0x5c5c84)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x19ecdc,this['prevPos']['y']=_0x5c5c84);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x5f5b4f=this['identifier'],_0xe041e7=this['invisImagePath'],_0x4ecc85=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x4ecc85,'id',_0x5f5b4f);
ig['domHandler']['attr'](_0x4ecc85,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x4b44e0=ig['domHandler']['create']('a'),_0x1511e5=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x1511e5,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x1511e5,'src',_0xe041e7);
_0xe041e7=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x51c403=ig['domHandler']['getElementById']('#canvas'),_0x51c403=ig['domHandler']['getOffsets'](_0x51c403),_0x184c4e=_0x51c403['left'],_0x24db66=_0x51c403['top'];
console['log'](_0x51c403['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x51c403=Math['floor'](_0x184c4e+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x24db66=Math['floor'](_0x24db66+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x184c4e=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xe041e7=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x51c403=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x24db66=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x184c4e=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xe041e7=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x51c403=ig['domHandler']['getElementById']('#canvas'),_0x51c403=ig['domHandler']['getOffsets'](_0x51c403),_0x184c4e=_0x51c403['left'],_0x24db66=_0x51c403['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x51c403=Math['floor'](_0x184c4e+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x24db66=Math['floor'](_0x24db66+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x184c4e=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xe041e7=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x51c403=Math['floor'](_0x184c4e+this['pos']['x']*_0xe041e7)+'px',_0x24db66=Math['floor'](_0x24db66+this['pos']['y']*_0xe041e7)+'px',_0x184c4e=Math['floor'](this['size']['x']*_0xe041e7)+'px',_0xe041e7=Math['floor'](this['size']['y']*_0xe041e7)+'px');
ig['domHandler']['css'](_0x4ecc85,{
'float':'left','position':'absolute','left':_0x51c403,'top':_0x24db66,'width':_0x184c4e,'height':_0xe041e7,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x4ecc85,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x4b44e0,_0x1511e5);
ig['domHandler']['appendChild'](_0x4ecc85,_0x4b44e0);
ig['domHandler']['appendToBody'](_0x4ecc85);
ig['Fullscreen']['divs'][_0x5f5b4f]={

};
ig['Fullscreen']['divs'][_0x5f5b4f]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x5f5b4f]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x5f5b4f]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x5f5b4f]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x4c2121,_0x339940,_0x56480d){
switch(_0x56480d){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x4c2121,_0x339940);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x4c2121,_0x339940);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x4c2121,_0x339940);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x4c2121,_0x339940);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x4c2121,_0x339940);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x4c2121,_0x339940);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x4c2121,_0x339940);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x4c2121,_0x339940);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x4c2121,_0x339940);
default:return this['toAnchorDefault'](_0x4c2121,_0x339940);

}
},'toAnchorDefault':function(_0x17b994,_0x677da6){
return{
'x':_0x17b994+(this['width']-this['originalWidth'])/0x2,'y':_0x677da6+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x61795d,_0x34c292){
return{
'x':_0x61795d+this['halfWidth'],'y':_0x34c292+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x1583cf,_0x12f752){
return{
'x':_0x1583cf,'y':_0x12f752+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x3c2976,_0x21d4e7){
return{
'x':_0x3c2976+this['halfWidth'],'y':_0x21d4e7
};

},'toAnchorRightMiddle':function(_0x3bb47b,_0x4fa77c){
return{
'x':_0x3bb47b+this['width'],'y':_0x4fa77c+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x57f32b,_0x2c4f71){
return{
'x':_0x57f32b+this['halfWidth'],'y':_0x2c4f71+this['height']
};

},'toAnchorTopLeft':function(_0x4bfe5b,_0x546d37){
return{
'x':_0x4bfe5b,'y':_0x546d37
};

},'toAnchorBottomLeft':function(_0x56d75a,_0x4c3e82){
return{
'x':_0x56d75a,'y':_0x4c3e82+this['height']
};

},'toAnchorTopRight':function(_0x532417,_0x1ce024){
return{
'x':_0x532417+this['width'],'y':_0x1ce024
};

},'toAnchorBottomRight':function(_0x40da13,_0x41c216){
return{
'x':_0x40da13+this['width'],'y':_0x41c216+this['height']
};

},'drawScaledImage':function(_0x48fa74,_0x238f68,_0x3694f6,_0x254694,_0x16be02,_0x291110,_0x1bb3bc){
_0x291110||(_0x291110=0x0);
_0x1bb3bc||(_0x1bb3bc=0x0);
var _0x2a9fcd=ig['system']['context'];
_0x2a9fcd['save']();
_0x2a9fcd['translate'](_0x238f68,_0x3694f6);
(0x1!=_0x254694||0x1!=_0x16be02)&&_0x2a9fcd['scale'](_0x254694,_0x16be02);
_0x48fa74['draw'](-_0x48fa74['width']*_0x291110,-_0x48fa74['height']*_0x1bb3bc);
_0x2a9fcd['restore']();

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
var _0x2a4e1a=window['innerWidth'],_0x26a2e7=window['innerHeight'],_0x17db19=_0x2a4e1a/_0x26a2e7,_0x252fd6=this['originalResolution']['x']/this['originalResolution']['y'],_0x47bdfe=0x0,_0x4ccb9a=0x0;
this['windowSize']=new Vector2(_0x2a4e1a,_0x26a2e7);
_0x17db19<_0x252fd6?(_0x47bdfe=this['originalResolution']['x'],_0x4ccb9a=_0x47bdfe/_0x17db19,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x4ccb9a/this['originalResolution']['y']):(_0x4ccb9a=this['originalResolution']['y'],_0x47bdfe=_0x4ccb9a*_0x17db19,ig['responsive']['scaleX']=_0x47bdfe/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1);
this['scaleRatioMultiplier']=new Vector2(_0x2a4e1a/_0x47bdfe,_0x26a2e7/_0x4ccb9a);
this['desktop']['actualResolution']=new Vector2(_0x47bdfe,_0x4ccb9a);
this['mobile']['actualResolution']=new Vector2(_0x47bdfe,_0x4ccb9a);
this['desktop']['actualSize']=new Vector2(_0x2a4e1a,_0x26a2e7);
this['mobile']['actualSize']=new Vector2(_0x2a4e1a,_0x26a2e7);
ig['responsive']['width']=_0x47bdfe;
ig['responsive']['height']=_0x4ccb9a;
ig['responsive']['halfWidth']=_0x47bdfe/0x2;
ig['responsive']['halfHeight']=_0x4ccb9a/0x2;
ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x55f1ca=0x0;
_0x55f1ca<this['coreDivsToResize']['length'];
_0x55f1ca++){
var _0x1ae8b0=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x55f1ca]),_0x3985b4=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x3cc3d3=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x3985b4&&(_0x3985b4=0x0);
0x0>_0x3cc3d3&&(_0x3cc3d3=0x0);
ig['domHandler']['resizeOffset'](_0x1ae8b0,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x3985b4,_0x3cc3d3);

}for(var _0x274f37 in this['adsToResize'])_0x55f1ca=ig['domHandler']['getElementById']('#'+_0x274f37),_0x1ae8b0=ig['domHandler']['getElementById']('#'+_0x274f37+'-Box'),_0x3985b4=(window['innerWidth']-this['adsToResize'][_0x274f37]['box-width'])/0x2+'px',_0x3cc3d3=(window['innerHeight']-this['adsToResize'][_0x274f37]['box-height'])/0x2+'px',_0x55f1ca&&ig['domHandler']['css'](_0x55f1ca,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x1ae8b0&&ig['domHandler']['css'](_0x1ae8b0,{
'left':_0x3985b4,'top':_0x3cc3d3
});
_0x55f1ca=ig['domHandler']['getElementById']('#canvas');
_0x1ae8b0=ig['domHandler']['getOffsets'](_0x55f1ca);
_0x55f1ca=_0x1ae8b0['left'];
_0x1ae8b0=_0x1ae8b0['top'];
_0x3985b4=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x274f37 in this['dynamicClickableEntityDivs'])_0x3cc3d3=ig['domHandler']['getElementById']('#'+_0x274f37),ig['domHandler']['css'](_0x3cc3d3,{
'float':'left','position':'absolute','left':Math['floor'](_0x55f1ca+this['dynamicClickableEntityDivs'][_0x274f37]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x1ae8b0+this['dynamicClickableEntityDivs'][_0x274f37]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x274f37]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x274f37]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x274f37]['font-size']&&ig['domHandler']['css'](_0x3cc3d3,{
'font-size':this['dynamicClickableEntityDivs'][_0x274f37]['font-size']*_0x3985b4+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();
0x1==ig['loader']['loaderStatus']&&(console['log']('redraw\x20loader'),ig['loader']['draw']());
'undefined'!=typeof BABYLON&&this['resizeBabylon']();
ig['game']&&(ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x2a78ab=window['innerWidth'],_0x43e09e=window['innerHeight'],_0x4536d2=_0x2a78ab/_0x43e09e,_0x44bf06=ig['responsive']['originalWidth'],_0x31a4f3=ig['responsive']['originalHeight'],_0x2c922c=_0x44bf06/_0x31a4f3,_0x284064=Math['max'](_0x44bf06,_0x31a4f3);
ig['ua']['mobile']&&(_0x284064=0x280);
minSize=Math['min'](_0x44bf06,_0x31a4f3);
_0x4536d2>_0x2c922c?(_0x43e09e>_0x31a4f3&&(_0x43e09e=_0x31a4f3),_0x2a78ab=Math['floor'](window['innerWidth']/window['innerHeight']*_0x43e09e),_0x2a78ab>_0x284064&&(_0x2a78ab=_0x284064),_0x43e09e=Math['floor'](window['innerHeight']/window['innerWidth']*_0x2a78ab)):(_0x2a78ab>_0x44bf06&&(_0x2a78ab=_0x44bf06),_0x43e09e=Math['floor'](window['innerHeight']/window['innerWidth']*_0x2a78ab),_0x43e09e>_0x284064&&(_0x43e09e=_0x284064),_0x2a78ab=Math['floor'](window['innerWidth']/window['innerHeight']*_0x43e09e));
_0x44bf06=_0x4536d2=0x1;
window['innerWidth']>_0x284064&&(_0x4536d2=window['innerWidth']/_0x284064);
window['innerHeight']>_0x284064&&(_0x44bf06=window['innerHeight']/_0x284064);
wgl['system']['engine']['setSize'](_0x2a78ab,_0x43e09e);
wgl['system']['engine']['resize']();
wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x4536d2,_0x44bf06));
ig['gameScene']['zoomFactor']=0x1;
ig['ua']['mobile']&&minSize<_0x284064&&(ig['gameScene']['zoomFactor']=_0x284064/minSize);
ig['wglW']=_0x2a78ab;
ig['wglH']=_0x43e09e;
ig['wglInnerW']=window['innerWidth'];
ig['wglInnerH']=window['innerHeight'];
console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
});
ig['Entity']['inject']({
'init':function(_0x15344f,_0x282057,_0x2635bf){
this['parent'](_0x15344f,_0x282057,_0x2635bf);
this['anchorType']='none';
this['anchoredPositionX']=_0x15344f;
this['anchoredPositionY']=_0x282057;

},'setAnchoredPosition':function(_0x256990,_0x17eaa0,_0x56886e){
_0x56886e||(_0x56886e='default');
this['anchorType']=_0x56886e;
this['anchoredPositionX']=_0x256990;
this['anchoredPositionY']=_0x17eaa0;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x45acd4=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x45acd4['x'];
this['pos']['y']=_0x45acd4['y'];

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
'id':0x0,'name':null,'length':0x0,'loopType':0x0,'mainLineKeys':[],'timelines':null,'init':function(_0x4d0431,_0x947844,_0x2ffd5e,_0x47ba02){
this['id']=_0x4d0431;
this['name']=_0x947844;
this['length']=_0x2ffd5e;
this['loopType']=_0x47ba02;
this['timelines']=new SpriterIdNameMap();

},'addMainLineKey':function(_0x3cd36d){
this['mainLineKeys']['push'](_0x3cd36d);

},'addTimeline':function(_0x30ec51){
this['timelines']['add'](_0x30ec51,_0x30ec51['id'],_0x30ec51['name']);

},'getTimelineById':function(_0x56ccda){
return this['timelines']['getById'](_0x56ccda);

},'getTimelineByName':function(_0x5bd1ff){
return this['timelines']['getByName'](_0x5bd1ff);

},'updateCurve':function(){
for(var _0x59165c=0x0;
_0x59165c<this['mainLineKeys']['length'];
_0x59165c++){
var _0x277e33=this['mainLineKeys'][_0x59165c];
if(_0x277e33['curveType']!=ig['SpriterCurveType']['LINEAR']){
for(var _0x591688=0x0;
_0x591688<_0x277e33['boneRefs']['length'];
_0x591688++){
var _0x240ae2=_0x277e33['boneRefs'][_0x591688];
this['timelines']['getById'](_0x240ae2['timeline'])['keys'][_0x240ae2['key']]['setCurve'](_0x277e33['curveType'],_0x277e33['c1'],_0x277e33['c2'],_0x277e33['c3'],_0x277e33['c4']);

}for(_0x591688=0x0;
_0x591688<_0x277e33['objectRefs']['length'];
_0x591688++)_0x240ae2=_0x277e33['objectRefs'][_0x591688],this['timelines']['getById'](_0x240ae2['timeline'])['keys'][_0x240ae2['key']]['setCurve'](_0x277e33['curveType'],_0x277e33['c1'],_0x277e33['c2'],_0x277e33['c3'],_0x277e33['c4']);

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.timeline-key')['requires']('impact.impact')['defines'](function(){
SpriterTimelineKey=ig['Class']['extend']({
'id':0x0,'time':0x0,'spin':0x0,'curveType':0x0,'c1':0x0,'c2':0x0,'c3':0x0,'c4':0x0,'init':function(_0x313492,_0x49b798,_0x385ff2){
this['id']=_0x313492;
this['time']=_0x49b798;
this['spin']=_0x385ff2;
this['setCurve'](ig['SpriterCurveType']['LINEAR']);

},'setCurve':function(_0x18334d,_0x2b2594,_0x259744,_0x18db3,_0xf02b8b){
void 0x0===_0x18334d&&(_0x18334d=ig['SpriterCurveType']['LINEAR']);
void 0x0===_0x2b2594&&(_0x2b2594=0x0);
void 0x0===_0x259744&&(_0x259744=0x0);
void 0x0===_0x18db3&&(_0x18db3=0x0);
void 0x0===_0xf02b8b&&(_0xf02b8b=0x0);
this['curveType']=_0x18334d;
this['c1']=_0x2b2594;
this['c2']=_0x259744;
this['c3']=_0x18db3;
this['c4']=_0xf02b8b;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.spatial-timeline-key')['requires']('plugins.spriter.structure.timeline-key')['defines'](function(){
SpriterSpatialTimelineKey=SpriterTimelineKey['extend']({
'info':null,'init':function(_0x23302a,_0x470887,_0x19f176){
this['parent'](_0x23302a,_0x470887,_0x19f176);
this['info']=new SpriterSpatialInfo();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.bone-timeline-key')['requires']('plugins.spriter.structure.spatial-timeline-key')['defines'](function(){
SpriterBoneTimelineKey=SpriterSpatialTimelineKey['extend']({
'init':function(_0x27f233,_0x165fa2,_0x18a01b){
this['parent'](_0x27f233,_0x165fa2,_0x18a01b);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.curve-type')['requires']('impact.impact')['defines'](function(){
ig['SpriterCurveType']={
'LINEAR':0x0,'INSTANT':0x1,'QUADRATIC':0x2,'CUBIC':0x3
};
ig['SpriterCurveType']['getCurveTypeForName']=function(_0x1a9583){
if('linear'===_0x1a9583)return ig['SpriterCurveType']['LINEAR'];
if('instant'===_0x1a9583)return ig['SpriterCurveType']['INSTANT'];
if('quadratic'===_0x1a9583)return ig['SpriterCurveType']['QUADRATIC'];
if('cubic'===_0x1a9583)return ig['SpriterCurveType']['CUBIC'];
console['warn']('Unknown\x20curve\x20type:\x20'+_0x1a9583);
return ig['SpriterCurveType']['LINEAR'];

};

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.entity')['requires']('impact.impact')['defines'](function(){
SpriterEntity=ig['Class']['extend']({
'id':0x0,'name':'','objectInfos':null,'animations':null,'init':function(_0x17c557,_0x1a419a){
this['id']=_0x17c557;
this['name']=_0x1a419a;
this['objectInfos']=new SpriterIdNameMap();
this['animations']=new SpriterIdNameMap();

},'addObjectInfo':function(_0x15cb96){
this['objectInfos']['add'](_0x15cb96,_0x15cb96['id'],_0x15cb96['name']);

},'getObjectInfoById':function(_0x3db436){
return this['objectInfos']['getById'](_0x3db436);

},'getObjectInfoByName':function(_0xbd1a80){
return this['objectInfos']['getByName'](_0xbd1a80);

},'addAnimation':function(_0x51535d){
this['animations']['add'](_0x51535d,_0x51535d['id'],_0x51535d['name']);

},'getAnimationById':function(_0x53c506){
return this['animations']['getById'](_0x53c506);

},'getAnimationByName':function(_0x557845){
return this['animations']['getByName'](_0x557845);

},'getAnimationsCount':function(){
return this['animations']['getLength']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.file')['requires']('impact.impact')['defines'](function(){
SpriterFile=ig['Class']['extend']({
'id':0x0,'name':'','anchorX':0x0,'anchorY':0x0,'init':function(_0x4e4c56,_0x29e6f9,_0x3fed66,_0x5811da){
this['id']=_0x4e4c56;
this['name']=_0x29e6f9;
this['anchorX']=_0x3fed66;
this['anchorY']=_0x5811da;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.folder')['requires']('impact.impact')['defines'](function(){
SpriterFolder=ig['Class']['extend']({
'id':0x0,'name':'','files':null,'init':function(_0x378563,_0x21d75e){
this['id']=_0x378563;
this['name']=_0x21d75e;
this['files']=new SpriterIdNameMap();

},'addFile':function(_0x30123a){
this['files']['add'](_0x30123a,_0x30123a['id'],_0x30123a['name']);

},'getFileById':function(_0x8b229d){
return this['files']['getById'](_0x8b229d);

},'getFileByName':function(_0xe4f991){
return this['files']['getByName'](_0xe4f991);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.main-line-key')['requires']('impact.impact')['defines'](function(){
SpriterMainLineKey=ig['Class']['extend']({
'time':0x0,'curveType':0x0,'c1':0x0,'c2':0x0,'c3':0x0,'c4':0x0,'boneRefs':[],'objectRefs':[],'init':function(_0x2502a8){
this['time']=_0x2502a8;
this['setCurve'](ig['SpriterCurveType']['LINEAR']);

},'addBoneRef':function(_0x4dbe03){
this['boneRefs']['push'](_0x4dbe03);

},'addObjectRef':function(_0x5a0bcc){
this['objectRefs']['push'](_0x5a0bcc);

},'setCurve':function(_0x277726,_0x492bfa,_0x32c831,_0x4609f9,_0x20420a){
void 0x0===_0x277726&&(_0x277726=ig['SpriterCurveType']['LINEAR']);
void 0x0===_0x492bfa&&(_0x492bfa=0x0);
void 0x0===_0x32c831&&(_0x32c831=0x0);
void 0x0===_0x4609f9&&(_0x4609f9=0x0);
void 0x0===_0x20420a&&(_0x20420a=0x0);
this['curveType']=_0x277726;
this['c1']=_0x492bfa;
this['c2']=_0x32c831;
this['c3']=_0x4609f9;
this['c4']=_0x20420a;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.object-info')['requires']('impact.impact')['defines'](function(){
SpriterObjectInfo=ig['Class']['extend']({
'id':0x0,'type':0x0,'name':'','width':0x0,'height':0x0,'init':function(_0x3560b9,_0x57c556,_0x1f1860,_0xbd2a43,_0x4bac7d){
this['id']=_0x3560b9;
this['type']=_0x1f1860;
this['name']=_0x57c556;
this['width']=_0xbd2a43;
this['height']=_0x4bac7d;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.object-timeline-key')['requires']('plugins.spriter.structure.spatial-timeline-key')['defines'](function(){
SpriterObjectTimelineKey=SpriterSpatialTimelineKey['extend']({
'folder':0x0,'file':0x0,'init':function(_0x34efbe,_0x50be12,_0x58b9e3){
this['parent'](_0x34efbe,_0x50be12,_0x58b9e3);

},'setFolderAndFile':function(_0x344559,_0x14680d){
this['folder']=_0x344559;
this['file']=_0x14680d;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.object-type')['requires']('impact.impact')['defines'](function(){
SpriterObjectType={
'SPRITE':0x0,'BONE':0x1,'getObjectTypeForName':function(_0x1a27db){
if('sprite'===_0x1a27db)return SpriterObjectType['SPRITE'];
if('bone'===_0x1a27db)return SpriterObjectType['BONE'];

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.ref')['requires']('impact.impact')['defines'](function(){
SpriterRef=ig['Class']['extend']({
'id':0x0,'parentId':0x0,'timeline':0x0,'key':0x0,'z':0x0,'init':function(_0x186cf1,_0x49a929,_0x213a0e,_0x2f0fec,_0x495815){
this['id']=_0x186cf1;
this['parentId']=_0x49a929;
this['timeline']=_0x213a0e;
this['key']=_0x2f0fec;
this['z']=_0x495815;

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
'id':0x0,'name':'','type':0x0,'objectRef':0x0,'keys':[],'init':function(_0xf04ee4,_0x4595e6,_0x2ab9e8,_0xceedc1){
this['id']=_0xf04ee4;
this['name']=_0x4595e6;
this['type']=_0x2ab9e8;
this['objectRef']=_0xceedc1;

},'addKey':function(_0x39097f){
this['keys']['push'](_0x39097f);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.id-name-map')['requires']('impact.impact')['defines'](function(){
SpriterIdNameMap=ig['Class']['extend']({
'items':[],'itemNames':[],'add':function(_0x1daa12,_0x4513cf,_0x4b3001){
void 0x0===_0x4513cf&&(_0x4513cf=this['items']['length']);
if(void 0x0===_0x4b3001||null===_0x4b3001)_0x4b3001='item_'+_0x4513cf;
this['items'][_0x4513cf]=_0x1daa12;
this['itemNames'][_0x4b3001]=_0x4513cf;

},'getById':function(_0x23caa1){
return this['items'][_0x23caa1];

},'getByName':function(_0xd73839){
return this['getById'](this['itemNames'][_0xd73839]);

},'getLength':function(){
return this['items']['length'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.loader')['requires']('impact.impact')['defines'](function(){
SpriterLoader=ig['Class']['extend']({
'spriter':null,'getFileNameWithoutExtension':function(_0x318a1b){
return _0x318a1b['split']('\x5c')['pop']()['split']('/')['pop']()['split']('.')[0x0];

},'getDirectoryPath':function(_0x14505b){
_0x14505b=_0x14505b['split']('\x5c')['pop']()['split']('/');
_0x14505b['pop']();
return _0x14505b['join']('/')+'/';

},'parseInt':function(_0x3900c4,_0x2382d6,_0x552c1c){
void 0x0===_0x552c1c&&(_0x552c1c=0x0);
_0x3900c4=_0x3900c4['getAttribute'](_0x2382d6);
return null!==_0x3900c4?parseInt(_0x3900c4):_0x552c1c;

},'parseFloat':function(_0x8794bd,_0x5a6a3c,_0x47a43f){
void 0x0===_0x47a43f&&(_0x47a43f=0x0);
_0x8794bd=_0x8794bd['getAttribute'](_0x5a6a3c);
return null!==_0x8794bd?parseFloat(_0x8794bd):_0x47a43f;

},'parseString':function(_0x17d1e1,_0x15757c,_0x579721){
void 0x0===_0x579721&&(_0x579721='');
_0x17d1e1=_0x17d1e1['getAttribute'](_0x15757c);
return null!==_0x17d1e1?_0x17d1e1:_0x579721;

},'load':function(_0x4d0d0e){
ig['spriterHasPrint']||(ig['spriterHasPrint']=!0x0,console['log']('Spriter\x20plugin\x20version\x201.0.2'));
var _0x12a099=$['parseXML'](_0x4d0d0e['data']);
this['spriter']=new Spriter();
this['spriter']['path']=this['getDirectoryPath'](_0x4d0d0e['path']);
_0x4d0d0e=_0x12a099['getElementsByTagName']('folder');
this['loadFolders'](this['spriter'],_0x4d0d0e);
_0x12a099=_0x12a099['getElementsByTagName']('entity');
this['loadEntities'](this['spriter'],_0x12a099);
return this['spriter'];

},'loadFolders':function(_0x1ccd74,_0xdd31e1){
for(var _0x10acc8=0x0;
_0x10acc8<_0xdd31e1['length'];
_0x10acc8++){
var _0x5d0d6a=_0xdd31e1['item'](_0x10acc8),_0x28fa5c=new SpriterFolder(this['parseInt'](_0x5d0d6a,'id'),_0x5d0d6a['getAttribute']('name')),_0x5d0d6a=_0x5d0d6a['getElementsByTagName']('file');
this['loadFiles'](_0x28fa5c,_0x5d0d6a);
_0x1ccd74['addFolder'](_0x28fa5c);

}
},'loadFiles':function(_0x360a15,_0x331b38){
for(var _0x4a2ba4=0x0;
_0x4a2ba4<_0x331b38['length'];
_0x4a2ba4++){
var _0x3a4837=_0x331b38[_0x4a2ba4],_0x3a4837=new SpriterFile(this['parseInt'](_0x3a4837,'id'),this['getFileNameWithoutExtension'](_0x3a4837['getAttribute']('name')),this['parseFloat'](_0x3a4837,'pivot_x'),0x1-this['parseFloat'](_0x3a4837,'pivot_y'));
_0x360a15['addFile'](_0x3a4837);
new ig['Image'](this['spriter']['path']+_0x360a15['name']+'/'+_0x3a4837['name']+'.png');

}
},'loadEntities':function(_0x4a211d,_0x296621){
for(var _0x476a79=0x0;
_0x476a79<_0x296621['length'];
_0x476a79++){
var _0x21dd5d=_0x296621['item'](_0x476a79),_0x2eca84=new SpriterEntity(this['parseInt'](_0x21dd5d,'id'),_0x21dd5d['getAttribute']('name')),_0x4059af=_0x21dd5d['getElementsByTagName']('obj_info');
this['loadBones'](_0x2eca84,_0x4059af);
_0x21dd5d=_0x21dd5d['getElementsByTagName']('animation');
this['loadAnimations'](_0x2eca84,_0x21dd5d);
_0x4a211d['addEntity'](_0x2eca84);

}
},'loadBones':function(_0x44e875,_0x9fb02b){
for(var _0x2dac25=0x0;
_0x2dac25<_0x9fb02b['length'];
_0x2dac25++){
var _0x10406b=_0x9fb02b['item'](_0x2dac25),_0x10406b=new SpriterObjectInfo(_0x2dac25,_0x10406b['getAttribute']('name'),SpriterObjectType['getObjectTypeForName'](_0x10406b['getAttribute']('type')),this['parseFloat'](_0x10406b,'w'),this['parseFloat'](_0x10406b,'h'));
_0x44e875['addObjectInfo'](_0x10406b);

}
},'loadAnimations':function(_0x2f0024,_0x2bf255){
for(var _0x58fc3e=0x0;
_0x58fc3e<_0x2bf255['length'];
_0x58fc3e++){
var _0x1bd27d=_0x2bf255['item'](_0x58fc3e),_0x1457ba=new SpriterAnimation(this['parseInt'](_0x1bd27d,'id'),_0x1bd27d['getAttribute']('name'),this['parseFloat'](_0x1bd27d,'length'),'true'===this['parseString'](_0x1bd27d,'looping','true')?SpriterAnimationLooping['LOOPING']:SpriterAnimationLooping['NO_LOOPING']),_0x333f33=_0x1bd27d['getElementsByTagName']('mainline')[0x0]['getElementsByTagName']('key');
this['loadMainLineKeys'](_0x1457ba,_0x333f33);
_0x1bd27d=_0x1bd27d['getElementsByTagName']('timeline');
this['loadTimelines'](_0x1457ba,_0x1bd27d);
_0x1457ba['updateCurve']();
_0x2f0024['addAnimation'](_0x1457ba);

}
},'loadMainLineKeys':function(_0x2cd42a,_0x28fa47){
for(var _0x27d3bb=0x0;
_0x27d3bb<_0x28fa47['length'];
_0x27d3bb++){
var _0x1a3e52=_0x28fa47['item'](_0x27d3bb),_0x158c89=new SpriterMainLineKey(this['parseFloat'](_0x1a3e52,'time')),_0x40b49b=this['parseString'](_0x1a3e52,'curve_type','linear');
'linear'!==_0x40b49b&&_0x158c89['setCurve'](ig['SpriterCurveType']['getCurveTypeForName'](_0x40b49b),this['parseFloat'](_0x1a3e52,'c1',0x0),this['parseFloat'](_0x1a3e52,'c2',0x0),this['parseFloat'](_0x1a3e52,'c3',0x0),this['parseFloat'](_0x1a3e52,'c4',0x0));
for(var _0x40b49b=_0x1a3e52['getElementsByTagName']('bone_ref'),_0x1e00e1=0x0;
_0x1e00e1<_0x40b49b['length'];
_0x1e00e1++)_0x158c89['addBoneRef'](this['loadRef'](_0x40b49b['item'](_0x1e00e1)));
_0x1a3e52=_0x1a3e52['getElementsByTagName']('object_ref');
for(_0x40b49b=0x0;
_0x40b49b<_0x1a3e52['length'];
_0x40b49b++)_0x158c89['addObjectRef'](this['loadRef'](_0x1a3e52['item'](_0x40b49b)));
_0x2cd42a['addMainLineKey'](_0x158c89);

}
},'loadRef':function(_0x44bed8){
return new SpriterRef(this['parseInt'](_0x44bed8,'id'),this['parseInt'](_0x44bed8,'parent',-0x1),this['parseInt'](_0x44bed8,'timeline'),this['parseInt'](_0x44bed8,'key'),this['parseInt'](_0x44bed8,'z_index'));

},'loadTimelines':function(_0x272adf,_0x125a93){
for(var _0x1e9d07=0x0;
_0x1e9d07<_0x125a93['length'];
_0x1e9d07++){
var _0x2db854=_0x125a93['item'](_0x1e9d07),_0x3f4a77=new SpriterTimeline(this['parseInt'](_0x2db854,'id'),_0x2db854['getAttribute']('name'),'bone'===_0x2db854['getAttribute']('object_type')?SpriterObjectType['BONE']:SpriterObjectType['SPRITE'],this['parseInt'](_0x2db854,'obj',-0x1)),_0x2db854=_0x2db854['getElementsByTagName']('key');
this['loadTimelineKeys'](_0x3f4a77,_0x2db854);
_0x272adf['addTimeline'](_0x3f4a77);

}
},'loadTimelineKeys':function(_0x3f4fd6,_0x1c9438){
for(var _0x250edc=0x0;
_0x250edc<_0x1c9438['length'];
_0x250edc++){
var _0x57ee19=_0x1c9438['item'](_0x250edc),_0x16fb64=null,_0x5cdae1=_0x57ee19['firstElementChild'],_0x59da24=this['parseInt'](_0x57ee19,'time'),_0x4b746b=this['parseInt'](_0x57ee19,'spin',0x1),_0x4b1739=!0x1;
'bone'===_0x5cdae1['tagName']?_0x16fb64=new SpriterBoneTimelineKey(_0x250edc,_0x59da24,_0x4b746b):'object'===_0x5cdae1['tagName']?(_0x16fb64=new SpriterObjectTimelineKey(_0x250edc,_0x59da24,_0x4b746b),_0x4b1739=!0x0):console['warn']('Unknown\x20key\x20type:\x20'+_0x5cdae1['tagName']);
_0x59da24=this['parseString'](_0x57ee19,'curve_type','linear');
'linear'!==_0x59da24&&_0x16fb64['setCurve'](ig['SpriterCurveType']['getCurveTypeForName'](_0x59da24),this['parseFloat'](_0x57ee19,'c1',0x0),this['parseFloat'](_0x57ee19,'c2',0x0),this['parseFloat'](_0x57ee19,'c3',0x0),this['parseFloat'](_0x57ee19,'c4',0x0));
_0x57ee19=_0x16fb64['info'];
_0x57ee19['x']=this['parseFloat'](_0x5cdae1,'x');
_0x57ee19['y']=-this['parseFloat'](_0x5cdae1,'y');
_0x57ee19['scaleX']=this['parseFloat'](_0x5cdae1,'scale_x',0x1);
_0x57ee19['scaleY']=this['parseFloat'](_0x5cdae1,'scale_y',0x1);
_0x57ee19['angle']=0x168-this['parseFloat'](_0x5cdae1,'angle');
_0x57ee19['alpha']=this['parseFloat'](_0x5cdae1,'a',0x1);
_0x4b1739&&(_0x4b1739=this['parseInt'](_0x5cdae1,'folder'),_0x59da24=this['parseInt'](_0x5cdae1,'file'),_0x16fb64['setFolderAndFile'](_0x4b1739,_0x59da24),_0x4b1739=this['spriter']['getFolderById'](_0x4b1739)['getFileById'](_0x59da24),_0x57ee19['pivotX']=this['parseFloat'](_0x5cdae1,'pivot_x',_0x4b1739['anchorX']),_0x57ee19['pivotY']=this['parseFloat'](_0x5cdae1,'pivot_y',_0x4b1739['anchorY']));
_0x3f4fd6['addKey'](_0x16fb64);

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.scml')['requires']('impact.impact')['defines'](function(){
SpriterScml=ig['Class']['extend']({
'data':null,'spriter':null,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x4cc422){
return SpriterScml['cache'][_0x4cc422]||null;

},'init':function(_0x38162f){
this['path']=_0x38162f;
this['load']();

},'load':function(_0x1e520a){
this['loaded']?_0x1e520a&&_0x1e520a(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x1e520a||null,$['ajax'](ig['prefix']+this['path']+ig['nocache'],{
'dataType':'text','success':function(_0x16e421){
this['loaded']=!0x0;
this['data']=_0x16e421;
this['spriter']=new SpriterLoader()['load'](this);
this['loadCallback']&&_0x1e520a(this['path'],!0x0);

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

},'setOn':function(_0x5a97c9){
this['on']=_0x5a97c9;

},'setKey':function(_0x4c9eb6,_0x8471f,_0x19ec70){
this['timelineKey']=_0x19ec70;
var _0x54b58b=_0x4c9eb6['getTimelineById'](_0x8471f)['keys'];
_0x8471f=_0x54b58b[_0x19ec70];
var _0x35c250=(_0x19ec70+0x1)%_0x54b58b['length'];
0x0===_0x35c250&&_0x4c9eb6['loopType']===SpriterAnimationLooping['NO_LOOPING']&&(_0x35c250=_0x19ec70);
_0x19ec70=_0x54b58b[_0x35c250];
this['key']=_0x8471f;
this['timeFrom']=_0x8471f['time'];
this['timeTo']=_0x19ec70['time'];
this['timeTo']<this['timeFrom']&&(this['timeTo']=_0x4c9eb6['length']);
this['from']=_0x8471f['info'];
this['to']=_0x19ec70['info'];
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

},'tween':function(_0x6657c8){
_0x6657c8=0x0<this['updateMask']?this['getTweenTime'](_0x6657c8):0x0;
this['transformed']['x']=0x0<(this['updateMask']&this['UPDATE_X'])?this['linear'](this['from']['x'],this['to']['x'],_0x6657c8):this['from']['x'];
this['transformed']['y']=0x0<(this['updateMask']&this['UPDATE_Y'])?this['linear'](this['from']['y'],this['to']['y'],_0x6657c8):this['from']['y'];
this['transformed']['scaleX']=0x0<(this['updateMask']&this['UPDATE_SCALE_X'])?this['linear'](this['from']['scaleX'],this['to']['scaleX'],_0x6657c8):this['from']['scaleX'];
this['transformed']['scaleY']=0x0<(this['updateMask']&this['UPDATE_SCALE_Y'])?this['linear'](this['from']['scaleY'],this['to']['scaleY'],_0x6657c8):this['from']['scaleY'];
this['transformed']['pivotX']=0x0<(this['updateMask']&this['UPDATE_PIVOT_X'])?this['linear'](this['from']['pivotX'],this['to']['pivotX'],_0x6657c8):this['from']['pivotX'];
this['transformed']['pivotY']=0x0<(this['updateMask']&this['UPDATE_PIVOT_Y'])?this['linear'](this['from']['pivotY'],this['to']['pivotY'],_0x6657c8):this['from']['pivotY'];
this['transformed']['alpha']=0x0<(this['updateMask']&this['UPDATE_ALPHA'])?this['linear'](this['from']['alpha'],this['to']['alpha'],_0x6657c8):this['from']['alpha'];
this['transformed']['angle']=0x0<(this['updateMask']&this['UPDATE_ANGLE'])?this['angleLinear'](this['from']['angle'],this['to']['angle'],this['key']['spin'],_0x6657c8):this['from']['angle'];

},'update':function(_0x1de926){
this['transformed']['angle']*=this['sign'](_0x1de926['scaleX'])*this['sign'](_0x1de926['scaleY']);
this['transformed']['angle']+=_0x1de926['angle'];
this['transformed']['scaleX']*=_0x1de926['scaleX'];
this['transformed']['scaleY']*=_0x1de926['scaleY'];
this['scalePosition'](_0x1de926['scaleX'],_0x1de926['scaleY']);
this['rotatePosition'](_0x1de926['angle']);
this['translatePosition'](_0x1de926['x'],_0x1de926['y']);
this['transformed']['alpha']*=_0x1de926['alpha'];

},'scalePosition':function(_0x2aa5d8,_0x54a9ba){
this['transformed']['x']*=_0x2aa5d8;
this['transformed']['y']*=_0x54a9ba;

},'rotatePosition':function(_0x259e39){
var _0x4fe4fc=this['transformed']['x'],_0x7a0226=this['transformed']['y'];
if(0x0!==_0x4fe4fc||0x0!==_0x7a0226){
var _0xc61816=_0x259e39*(Math['PI']/0xb4);
_0x259e39=Math['cos'](_0xc61816);
_0xc61816=Math['sin'](_0xc61816);
this['transformed']['x']=_0x4fe4fc*_0x259e39-_0x7a0226*_0xc61816;
this['transformed']['y']=_0x4fe4fc*_0xc61816+_0x7a0226*_0x259e39;

}
},'translatePosition':function(_0x38ad46,_0xe680f2){
this['transformed']['x']+=_0x38ad46;
this['transformed']['y']+=_0xe680f2;

},'getTweenTime':function(_0x5cd8d5){
if(this['key']['curveType']===ig['SpriterCurveType']['INSTANT'])return 0x0;
_0x5cd8d5=this['clamp']((_0x5cd8d5-this['timeFrom'])/(this['timeTo']-this['timeFrom']),0x0,0x1);
switch(this['key']['curveType']){
case ig['SpriterCurveType']['LINEAR']:return _0x5cd8d5;
case ig['SpriterCurveType']['QUADRATIC']:return this['quadratic'](0x0,this['key']['c1'],0x1,_0x5cd8d5);
case ig['SpriterCurveType']['CUBIC']:return this['cubic'](0x0,this['key']['c1'],this['key']['c2'],0x1,_0x5cd8d5);

}return 0x0;

},'linear':function(_0x135d0f,_0x3a6f9b,_0x7bc5c){
return(_0x3a6f9b-_0x135d0f)*_0x7bc5c+_0x135d0f;

},'quadratic':function(_0x25ca00,_0x1ec8a6,_0x245109,_0x53298d){
return this['linear'](this['linear'](_0x25ca00,_0x1ec8a6,_0x53298d),this['linear'](_0x1ec8a6,_0x245109,_0x53298d),_0x53298d);

},'cubic':function(_0x1f868e,_0x373de7,_0x19551f,_0x33167f,_0x2fc2f1){
return this['linear'](this['quadratic'](_0x1f868e,_0x373de7,_0x19551f,_0x2fc2f1),this['quadratic'](_0x373de7,_0x19551f,_0x33167f,_0x2fc2f1),_0x2fc2f1);

},'angleLinear':function(_0x5aae3d,_0x5684dc,_0x216a5c,_0x317632){
if(0x0===_0x216a5c)return _0x5aae3d;
0x0<_0x216a5c?_0x5684dc>_0x5aae3d&&(_0x5684dc-=0x168):_0x5684dc<_0x5aae3d&&(_0x5684dc+=0x168);
return this['linear'](_0x5aae3d,_0x5684dc,_0x317632);

},'sign':function(_0x35af8a){
return 0x0>_0x35af8a?-0x1:0x0<_0x35af8a?0x1:0x0;

},'clamp':function(_0x2bc197,_0x5d92a2,_0x107278){
return _0x2bc197<_0x5d92a2?_0x5d92a2:_0x107278<_0x2bc197?_0x107278:_0x2bc197;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.spriter-display')['requires']('impact.entity')['defines'](function(){
SpriterDisplay=ig['Entity']['extend']({
'scml':null,'spriter':null,'entityName':'','currentAnimationName':'','animation':null,'animationSpeed':0x0,'bones':[],'objects':[],'time':0x0,'nextTime':0x0,'keyIndex':0x0,'root':null,'pause':!0x1,'finished':!0x1,'init':function(_0x556b29,_0x306166,_0x5aca41){
this['parent'](_0x556b29,_0x306166,_0x5aca41);
null==this['scml']?console['error']('scml\x20is\x20null,\x20please\x20provide\x20one'):(this['spriter']=this['scml']['spriter'],this['entityName']=this['spriter']['getEntityById'](0x0)['name'],this['root']=new SpriterSpatialInfo(),this['setAnimationSpeedPercent'](0x64),this['setAnimationById'](0x0));

},'getAnimationCount':function(){
return this['spriter']['getEntityByName'](this['entityName'])['getAnimationsCount']();

},'setAnimationSpeedPercent':function(_0x500a5f){
void 0x0===_0x500a5f&&(_0x500a5f=0x64);
this['animationSpeed']=_0x500a5f/0x64;

},'setAnimationById':function(_0x782a3,_0x359bd0){
var _0x20053c=this['spriter']['getEntityByName'](this['entityName'])['getAnimationById'](_0x782a3);
void 0x0===_0x20053c||null===_0x20053c?console['warn']('Animation\x20'+_0x782a3+'\x20for\x20entity\x20'+this['entityName']+'\x20does\x20not\x20exist!'):this['setAnimation'](_0x20053c,_0x359bd0);

},'setAnimationByName':function(_0x2c7722,_0x3a92b1){
var _0x3ad8d5=this['spriter']['getEntityByName'](this['entityName'])['getAnimationByName'](_0x2c7722);
void 0x0===_0x3ad8d5||null===_0x3ad8d5?console['warn']('Animation\x20'+_0x2c7722+'\x20for\x20entity\x20'+this['entityName']+'\x20does\x20not\x20exist!'):this['setAnimation'](_0x3ad8d5,_0x3a92b1);

},'setAnimation':function(_0x2f66d6,_0x4f0238){
void 0x0===_0x4f0238&&(_0x4f0238=!0x0);
this['animation']=_0x2f66d6;
this['finished']=!0x1;
if(_0x4f0238||this['currentAnimationName']!=_0x2f66d6['name'])this['clearTime'](),this['currentAnimationName']=_0x2f66d6['name'],this['loadKeys'](0x0,!0x0);

},'clearTime':function(){
this['time']=0x0;
this['keyIndex']=-0x1;

},'getNextMainLineKeyTime':function(){
var _0x25358b=this['animation']['mainLineKeys'],_0x101a22=(this['keyIndex']+0x1)%_0x25358b['length'];
this['nextTime']=0x0!==_0x101a22?_0x25358b[_0x101a22]['time']:this['animation']['length'];

},'setBones':function(_0x2ef494,_0x3f45dc){
void 0x0===_0x3f45dc&&(_0x3f45dc=!0x1);
for(var _0x4280ff=0x0;
_0x4280ff<this['bones']['length'];
_0x4280ff++)void 0x0!==this['bones'][_0x4280ff]&&this['bones'][_0x4280ff]['setOn'](!0x1);
for(_0x4280ff=0x0;
_0x4280ff<_0x2ef494['length'];
_0x4280ff++){
var _0x2f8e45=_0x2ef494[_0x4280ff];
void 0x0===this['bones'][_0x2f8e45['id']]&&(this['bones'][_0x2f8e45['id']]=new SpriterBone());
var _0x476eee=this['bones'][_0x2f8e45['id']];
_0x476eee['setOn'](!0x0);
_0x476eee['parentId']=_0x2f8e45['parentId'];
(_0x476eee['timelineKey']!=_0x2f8e45['key']||_0x3f45dc)&&_0x476eee['setKey'](this['animation'],_0x2f8e45['timeline'],_0x2f8e45['key']);

}
},'setObjects':function(_0x5704d0,_0x9c5029){
void 0x0===_0x9c5029&&(_0x9c5029=!0x1);
for(var _0x4aa4e8=0x0;
_0x4aa4e8<this['objects']['length'];
_0x4aa4e8++)void 0x0!==this['objects'][_0x4aa4e8]&&this['objects'][_0x4aa4e8]['setOn'](!0x1);
for(_0x4aa4e8=0x0;
_0x4aa4e8<_0x5704d0['length'];
_0x4aa4e8++){
var _0x58eedc=_0x5704d0[_0x4aa4e8],_0x5b3801=null;
void 0x0===this['objects'][_0x58eedc['id']]?(_0x5b3801=new SpriterObject(this['spriter']),this['objects'][_0x58eedc['id']]=_0x5b3801):_0x5b3801=this['objects'][_0x58eedc['id']];
_0x5b3801['setOn'](!0x0);
_0x5b3801['parentId']=_0x58eedc['parentId'];
(_0x5b3801['timelineKey']!=_0x58eedc['key']||_0x9c5029)&&_0x5b3801['setKey'](this['animation'],_0x58eedc['timeline'],_0x58eedc['key']);

}
},'loadKeys':function(_0x1f0c44,_0x5c78e2){
void 0x0===_0x5c78e2&&(_0x5c78e2=!0x0);
this['setBones'](this['animation']['mainLineKeys'][_0x1f0c44]['boneRefs'],_0x5c78e2);
this['setObjects'](this['animation']['mainLineKeys'][_0x1f0c44]['objectRefs'],_0x5c78e2);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0x33f7ce=ig['system'],_0x443af4=_0x33f7ce['context'];
_0x443af4['save']();
_0x443af4['translate'](_0x33f7ce['getDrawPos'](this['pos']['x']),_0x33f7ce['getDrawPos'](this['pos']['y']));
this['scale']?(0x1!=this['scale']['x']||0x1!=this['scale']['y'])&&_0x443af4['scale'](this['scale']['x'],this['scale']['y']):(this['scale']={

},this['scale']['x']=0x1,this['scale']['y']=0x1);
this['updateAnimation']();
_0x443af4['restore']();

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
for(var _0x58b6c6=0x0;
_0x58b6c6<this['bones']['length'];
_0x58b6c6++){
var _0xd7abac=this['bones'][_0x58b6c6];
if(_0xd7abac['on']){
var _0x436dd8=-0x1===_0xd7abac['parentId']?this['root']:this['bones'][_0xd7abac['parentId']]['transformed'];
_0xd7abac['tween'](this['time']);
_0xd7abac['update'](_0x436dd8);

}
}for(_0x58b6c6=0x0;
_0x58b6c6<this['objects']['length'];
_0x58b6c6++)_0xd7abac=this['objects'][_0x58b6c6],_0xd7abac['on']&&(_0x436dd8=-0x1===_0xd7abac['parentId']?this['root']:this['bones'][_0xd7abac['parentId']]['transformed'],_0xd7abac['tween'](this['time']),_0xd7abac['update'](_0x436dd8));

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.spriter-object')['requires']('plugins.spriter.spriter-bone')['defines'](function(){
SpriterObject=SpriterBone['extend']({
'spriter':null,'sprite':null,'image':null,'degToRad':Math['PI']/0xb4,'init':function(_0x2ed3f7){
this['parent']();
this['spriter']=_0x2ed3f7;

},'setOn':function(_0x3ef641){
this['parent'](_0x3ef641);

},'setKey':function(_0x408758,_0x3a7431,_0x562d56){
this['parent'](_0x408758,_0x3a7431,_0x562d56);
_0x3a7431=this['key'];
_0x408758=this['spriter']['getFolderById'](_0x3a7431['folder']);
_0x3a7431=_0x408758['getFileById'](_0x3a7431['file']);
_0x408758=this['spriter']['path']+_0x408758['name']+'/'+_0x3a7431['name']+'.png';
if(null==this['image']||this['image']['path']!=_0x408758)this['image']=new ig['Image'](_0x408758);

},'update':function(_0x264e2a){
this['parent'](_0x264e2a);
this['updateSprite']();

},'updateSprite':function(){
var _0x2e621b=this['transformed'],_0x44009a=this['image'];
if(this['on']&&_0x44009a){
var _0x4d096e=ig['system'],_0x42c645=_0x4d096e['context'],_0x1cf230=_0x44009a['width'],_0x595e41=_0x44009a['height'];
_0x42c645['save']();
0x1>_0x2e621b['alpha']&&(_0x42c645['globalAlpha']=_0x2e621b['alpha']);
_0x42c645['translate'](_0x4d096e['getDrawPos'](_0x2e621b['x']),_0x4d096e['getDrawPos'](_0x2e621b['y']));
_0x42c645['rotate'](_0x2e621b['angle']*this['degToRad']);
_0x42c645['scale'](_0x2e621b['scaleX'],_0x2e621b['scaleY']);
_0x44009a['draw'](-_0x1cf230*_0x2e621b['pivotX'],-_0x595e41*_0x2e621b['pivotY'],0x0,0x0,_0x1cf230,_0x595e41);
_0x42c645['restore']();
0x1>_0x2e621b['alpha']&&(_0x42c645['globalAlpha']=0x1);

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

},'addFolder':function(_0x157e13){
this['folders']['add'](_0x157e13,_0x157e13['id'],_0x157e13['name']);

},'getFolderById':function(_0x64b515){
return this['folders']['getById'](_0x64b515);

},'getFolderByName':function(_0x57ba93){
return this['folders']['getByName'](_0x57ba93);

},'addEntity':function(_0x8ff3f1){
this['entities']['add'](_0x8ff3f1,_0x8ff3f1['id'],_0x8ff3f1['name']);

},'getEntityById':function(_0x52724c){
return this['entities']['getById'](_0x52724c);

},'getEntityByName':function(_0x1a8f88){
return this['entities']['getByName'](_0x1a8f88);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.math.addon-math')['defines'](function(){
ig['AddonMath']={

};
ig['AddonMath']['countPos']=function(_0x463c1b,_0x2d949a){
_0x2d949a['x']=_0x2d949a['x']*_0x463c1b['scale']['x']+_0x463c1b['x'];
_0x2d949a['y']=_0x2d949a['y']*_0x463c1b['scale']['y']+_0x463c1b['y'];
return ig['AddonMath']['checkPointRotate'](_0x463c1b,_0x463c1b['_rotation'],_0x2d949a);

};
ig['AddonMath']['checkPointRotate']=function(_0x4c705f,_0x592f09,_0x4bd6ed){
var _0x4d4156=_0x4c705f['x'];
_0x4c705f=_0x4c705f['y'];
var _0x50ced3=_0x4bd6ed['x'],_0x24cc46=_0x4bd6ed['y'];
_0x4bd6ed=ig['AddonMath']['distance'](_0x4d4156,_0x4c705f,_0x50ced3,_0x24cc46);
_0x50ced3=ig['AddonMath']['angleBetween'](_0x4d4156,_0x4c705f,_0x50ced3,_0x24cc46);
_0x24cc46={
'x':0x0,'y':0x0
};
_0x24cc46['x']=_0x4d4156+_0x4bd6ed*Math['cos'](_0x592f09+_0x50ced3);
_0x24cc46['y']=_0x4c705f+_0x4bd6ed*Math['sin'](_0x592f09+_0x50ced3);
return _0x24cc46;

};
ig['AddonMath']['angleBetween']=function(_0x30c068,_0x40229e,_0x3a583c,_0x355058){
return Math['atan2'](_0x355058-_0x40229e,_0x3a583c-_0x30c068);

};
ig['AddonMath']['distance']=function(_0x25df0d,_0x5c7b0c,_0x98e6e9,_0x1271f1){
_0x25df0d-=_0x98e6e9;
_0x5c7b0c-=_0x1271f1;
return Math['sqrt'](_0x25df0d*_0x25df0d+_0x5c7b0c*_0x5c7b0c);

};

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x40e7b0,_0x188cb7,_0x3ebfbd,_0x40b034){
this['r']=_0x40e7b0||0x0;
this['g']=_0x188cb7||0x0;
this['b']=_0x3ebfbd||0x0;
this['a']=_0x40b034||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x1a1323=this['r']['toString'](0x10),_0x3b56c4=this['g']['toString'](0x10),_0x536c12=this['b']['toString'](0x10);
0x2>_0x1a1323['length'];
)_0x1a1323='0'+_0x1a1323;
for(;
0x2>_0x3b56c4['length'];
)_0x3b56c4='0'+_0x3b56c4;
for(;
0x2>_0x536c12['length'];
)_0x536c12='0'+_0x536c12;
return'#'+_0x1a1323+_0x3b56c4+_0x536c12;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x238646,_0x1afee4,_0x478564){
this['parent'](_0x238646,_0x1afee4,_0x478564);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x238646=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x1afee4=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x238646['chain'](_0x1afee4);
_0x238646['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x174406){
for(k in dynamicClickableEntityDivs)if(k==_0x174406)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x525c90,_0x5ae106,_0x542b64){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x525c90)?(ig['game']['showOverlay']([_0x525c90]),$('#'+_0x525c90)['find']('[href]')['attr']('href',_0x5ae106)):this['createClickableOutboundLayer'](_0x525c90,_0x5ae106,'media/graphics/misc/invisible.png',_0x542b64));

},'createClickableOutboundLayer':function(_0x204d6a,_0x232455,_0x45eb9e,_0x399a83){
var _0x3377bc=ig['$new']('div');
_0x3377bc['id']=_0x204d6a;
document['body']['appendChild'](_0x3377bc);
_0x3377bc=$('#'+_0x3377bc['id']);
_0x3377bc['css']('float','left');
_0x3377bc['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x3b1b61=window['innerHeight']/mobileHeight,_0x514086=window['innerWidth']/mobileWidth;
_0x3377bc['css']('left',this['pos']['x']*_0x514086);
_0x3377bc['css']('top',this['pos']['y']*_0x3b1b61);
_0x3377bc['css']('width',this['size']['x']*_0x514086);
_0x3377bc['css']('height',this['size']['y']*_0x3b1b61);

}else _0x3b1b61=w/0x2-destW/0x2,_0x514086=h/0x2-destH/0x2,console['log'](_0x3b1b61,_0x514086),_0x3377bc['css']('left',_0x3b1b61+this['pos']['x']*multiplier),_0x3377bc['css']('top',_0x514086+this['pos']['y']*multiplier),_0x3377bc['css']('width',this['size']['x']*multiplier),_0x3377bc['css']('height',this['size']['y']*multiplier);
_0x399a83?_0x3377bc['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x232455+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x45eb9e+'\x27></a>'):_0x3377bc['html']('<a\x20href=\x27'+_0x232455+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x45eb9e+'\x27></a>');
dynamicClickableEntityDivs[_0x204d6a]={

};
dynamicClickableEntityDivs[_0x204d6a]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x204d6a]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x204d6a]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x204d6a]['entity_pos_y']=this['pos']['y'];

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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x131342,_0x554cd0,_0x41b6cb){
this['parent'](_0x131342,_0x554cd0,_0x41b6cb);
!ig['global']['wm']&&!isNaN(_0x41b6cb['zIndex'])&&(this['zIndex']=_0x41b6cb['zIndex']);
_0x131342=Math['floor'](0x100*Math['random']());
_0x554cd0=Math['floor'](0x100*Math['random']());
_0x41b6cb=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x131342+','+_0x41b6cb+','+_0x554cd0+',1)';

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
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x1acdf9){
this['pos']=new Vector2(_0x1acdf9['pos']['x'],_0x1acdf9['pos']['y']);
this['size']=new Vector2(_0x1acdf9['size']['x'],_0x1acdf9['size']['y']);
var _0x44aec7='more-games',_0x1817f4='www.google.com',_0x146a29=!0x1;
_0x1acdf9['div_layer_name']&&(_0x44aec7=_0x1acdf9['div_layer_name']);
_0x1acdf9['link']&&(_0x1817f4=_0x1acdf9['link']);
_0x1acdf9['newWindow']&&(_0x146a29=_0x1acdf9['newWindow']);
this['createClickableLayer'](_0x44aec7,_0x1817f4,_0x146a29);

},'createClickableLayer':function(_0x2775ea,_0x2d14ac,_0x3128ef){
this['identifier']=_0x2775ea;
var _0x4f5056=ig['domHandler']['getElementById']('#'+_0x2775ea);
_0x4f5056?(ig['domHandler']['show'](_0x4f5056),ig['domHandler']['attr'](_0x4f5056,'href',_0x2d14ac)):this['createClickableOutboundLayer'](_0x2775ea,_0x2d14ac,this['invisImagePath'],_0x3128ef);

},'update':function(_0x624df1,_0x3de678){
this['pos']['x']===_0x624df1&&this['pos']['y']===_0x3de678||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'update2':function(_0xf06284,_0x5f5974,_0x52c60c,_0x25f2a3){
this['pos']['x']==_0xf06284&&this['pos']['y']==_0x5f5974||(this['pos']['x']=_0xf06284,this['pos']['y']=_0x5f5974,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=_0x52c60c,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=_0x25f2a3,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=_0xf06284,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=_0x5f5974,ig['sizeHandler']['resize']());

},'createClickableOutboundLayer':function(_0x1007e3,_0x4f6a7e,_0x402557,_0x30fe23){
var _0x3fc523=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x3fc523,'id',_0x1007e3);
var _0x1cdd3b=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x3fc523,'mousedown',function(_0x2f8c2f){
_0x2f8c2f['preventDefault']();

});
_0x30fe23?(ig['domHandler']['attr'](_0x1cdd3b,'href',_0x4f6a7e),ig['domHandler']['attr'](_0x1cdd3b,'target','_blank')):ig['domHandler']['attr'](_0x1cdd3b,'href',_0x4f6a7e);
_0x4f6a7e=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x4f6a7e,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x4f6a7e,'src',_0x402557);
_0x402557=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x30fe23=ig['domHandler']['getElementById']('#canvas');
_0x30fe23=ig['domHandler']['getOffsets'](_0x30fe23);
var _0x408c7b=_0x30fe23['left'],_0x3abb91=_0x30fe23['top'];
console['log'](_0x30fe23['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x30fe23=Math['floor'](_0x408c7b+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3abb91=Math['floor'](_0x3abb91+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x408c7b=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x402557=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x30fe23=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3abb91=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x408c7b=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x402557=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x30fe23=ig['domHandler']['getElementById']('#canvas'),_0x30fe23=ig['domHandler']['getOffsets'](_0x30fe23),_0x408c7b=_0x30fe23['left'],_0x3abb91=_0x30fe23['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x30fe23=Math['floor'](_0x408c7b+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3abb91=Math['floor'](_0x3abb91+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x408c7b=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x402557=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x30fe23=Math['floor'](_0x408c7b+this['pos']['x']*_0x402557)+'px',_0x3abb91=Math['floor'](_0x3abb91+this['pos']['y']*_0x402557)+'px',_0x408c7b=Math['floor'](this['size']['x']*_0x402557)+'px',_0x402557=Math['floor'](this['size']['y']*_0x402557)+'px');
ig['domHandler']['css'](_0x3fc523,{
'float':'left','position':'absolute','left':_0x30fe23,'top':_0x3abb91,'width':_0x408c7b,'height':_0x402557,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x3fc523,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x1cdd3b,_0x4f6a7e);
ig['domHandler']['appendChild'](_0x3fc523,_0x1cdd3b);
ig['domHandler']['appendToBody'](_0x3fc523);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1007e3]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1007e3]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1007e3]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1007e3]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1007e3]['entity_pos_y']=this['pos']['y'];
console['log'](ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1007e3]);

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
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x1c5cce,_0x388698,_0x45815c){
this['parent'](_0x1c5cce,_0x388698,_0x45815c);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x45815c&&_0x45815c['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x45815c['div_layer_name']?_0x45815c['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x4237fd=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x4237fd);

},'hide':function(){
var _0xd9d427=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0xd9d427);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x54d268,_0x1b7bc8,_0x37bd42){
this['parent'](_0x54d268,_0x1b7bc8,_0x37bd42);
if(_0x37bd42)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x54d268=_0x37bd42['div_layer_name'],console['log']('settings.centralize:',_0x37bd42['centralize']),_0x37bd42['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x54d268='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x54d268,'centralize':centralize
});

}catch(_0x3b31ea){
console['log'](_0x3b31ea);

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
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x3376e8,_0x5d82b6,_0x5a4128){
this['parent'](_0x3376e8,_0x5d82b6,_0x5a4128);
ig['global']['wm']||(this['div_layer_name']=_0x5a4128['div_layer_name']?_0x5a4128['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'show':function(){
var _0x389415=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x389415&&ig['domHandler']['show'](_0x389415);

},'hide':function(){
var _0x2ff627=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x2ff627&&ig['domHandler']['hide'](_0x2ff627);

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
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0xdaf31c,_0x15a1b4,_0x201197){
this['parent'](_0xdaf31c,_0x15a1b4,_0x201197);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x4cd00a){
console['log'](_0x4cd00a);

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
var _0x2434fb=ig['system']['context'];
_0x2434fb['save']();
var _0x2346ae=ig['system']['width']/0x2,_0x465207=ig['system']['height']/0x2;
_0x2434fb['translate'](_0x2346ae,_0x465207);
_0x2434fb['rotate'](this['move']*Math['PI']/0xb4);
_0x2434fb['beginPath']();
_0x2434fb['moveTo'](0x0,0x0);
for(var _0x12e9a9=0x0,_0xe2b4c9=0x1;
0x30>=_0xe2b4c9;
_0xe2b4c9+=0x1)_0x2434fb['lineTo'](0x0+0x320*Math['cos'](0x2*_0xe2b4c9*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0xe2b4c9*Math['PI']/0x30)),_0x12e9a9++,0x2==_0x12e9a9&&(_0x12e9a9=0x0,_0x2434fb['lineTo'](0x0,0x0));
_0x2434fb['translate'](-_0x2346ae,-_0x465207);
_0x2346ae=_0x2434fb['createRadialGradient'](_0x2346ae,_0x465207,0x64,_0x2346ae,_0x465207,0xfa);
_0x2346ae['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x2346ae['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x2434fb['fillStyle']=_0x2346ae;
_0x2434fb['fill']();
_0x2434fb['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x37bf99,_0x578bd9,_0x3ee891){
this['parent'](_0x37bf99,_0x578bd9,_0x3ee891);

},'ready':function(){
!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&(this['initTimer']=new ig['Timer'](0.1));

},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x47c1fb){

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

}catch(_0x518ed0){
console['log'](_0x518ed0);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'drawKittyOpening':function(){
var _0x2c8e0b=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x2c8e0b['addColorStop'](0x0,'#ffed94');
_0x2c8e0b['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x2c8e0b;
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
},'init':function(_0xf51782,_0x4ddd83,_0x23a8d1){
this['parent'](_0xf51782,_0x4ddd83,_0x23a8d1);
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
var _0x1598b8=0x0;
0x1==this['state']?(this['ctx']['translate'](this['size']['x'],0x0),this['ctx']['scale'](-0x1,0x1),this['image']['draw'](-this['pos']['x'],this['pos']['y']-this['offset']['y']),_0x1598b8=this['manager']['rightWall']['getPosX']()-this['size']['x']+-0x1*this['offX']):(this['image']['draw'](this['pos']['x'],this['pos']['y']-this['offset']['y']),_0x1598b8=this['manager']['leftWall']['getPosX']()+this['offX']);
this['pos']['x']=_0x1598b8;
this['ctx']['restore']();
this['pos']['y']>0x3*ig['system']['height']&&(this['manager']['obstacles']['shift'](),this['kill']());

},'setPosition':function(_0x3dc78c,_0x22fbc6){
this['pos']['x']=_0x3dc78c+this['offX']*(0x1==this['state']?-0x1:0x1);
this['pos']['y']=_0x22fbc6;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.games.pwr-bubble')['requires']('impact.entity')['defines'](function(){
EntityPwrBubble=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'manager':null,'ctx':null,'image':new ig['Image']('media/graphics/games/bubble.png'),'init':function(_0x1ab820,_0x278519,_0x3f3eab){
this['parent'](_0x1ab820,_0x278519,_0x3f3eab);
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

},'setPosition':function(_0x56e581,_0x1e34c2){
this['pos']['x']=_0x56e581;
this['pos']['y']=_0x1e34c2;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.games.pwr-jetpack')['requires']('impact.entity')['defines'](function(){
EntityPwrJetpack=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'manager':null,'ctx':null,'image':new ig['Image']('media/graphics/games/jetpack.png'),'init':function(_0x2bbf6c,_0x167f40,_0x2cd259){
this['parent'](_0x2bbf6c,_0x167f40,_0x2cd259);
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

},'setPosition':function(_0x3de9a2,_0x38ec9f){
this['pos']['x']=_0x3de9a2;
this['pos']['y']=_0x38ec9f;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.entity-pool')['requires']('impact.game')['defines'](function(){
ig['EntityPool']={
'pools':{

},'mixin':{
'staticInstantiate':function(_0x52515e,_0x3ed5a5,_0xfb970b){
return ig['EntityPool']['getFromPool'](this['classId'],_0x52515e,_0x3ed5a5,_0xfb970b);

},'erase':function(){
ig['EntityPool']['putInPool'](this);

}
},'enableFor':function(_0x58e20c){
_0x58e20c['inject'](this['mixin']);

},'getFromPool':function(_0x19b8e1,_0xad578d,_0x19e39f,_0x2e4cf1){
_0x19b8e1=this['pools'][_0x19b8e1];
if(!_0x19b8e1||!_0x19b8e1['length'])return null;
_0x19b8e1=_0x19b8e1['pop']();
_0x19b8e1['reset'](_0xad578d,_0x19e39f,_0x2e4cf1);
return _0x19b8e1;

},'putInPool':function(_0x2bccb0){
this['pools'][_0x2bccb0['classId']]?this['pools'][_0x2bccb0['classId']]['push'](_0x2bccb0):this['pools'][_0x2bccb0['classId']]=[_0x2bccb0];

},'drainPool':function(_0x5dcdfc){
delete this['pools'][_0x5dcdfc];

},'drainAllPools':function(){
this['pools']={

};

}
};
ig['Game']['inject']({
'loadLevel':function(_0x1fd7ff){
ig['EntityPool']['drainAllPools']();
this['parent'](_0x1fd7ff);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.games.particle')['requires']('impact.entity','impact.entity-pool')['defines'](function(){
EntityParticle=ig['Entity']['extend']({
'controller':null,'angle':0x0,'speed':0x0,'lifeTime':0x0,'radius':0x0,'timer':null,'image':null,'visible':!0x0,'exists':!0x0,'alpha':0x1,'init':function(_0x43386d,_0x3062f7,_0x167c53){
this['parent'](_0x43386d,_0x3062f7,_0x167c53);
this['setup']();

},'reset':function(_0x748e59,_0x451fab,_0xd76e77){
this['parent'](_0x748e59,_0x451fab,_0xd76e77);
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
var _0x593118=ig['system']['context'];
_0x593118['save']();
_0x593118['scale'](ig['game']['tmpScale'],ig['game']['tmpScale']);
_0x593118['globalAlpha']=this['alpha'];
this['image']['draw']((this['pos']['x']-this['radius'])/ ig['game']['tmpScale'],(this['pos']['y']-this['radius'])/ ig['game']['tmpScale'],0x0,0x0,0x2*this['radius'],0x2*this['radius']);
_0x593118['restore']();

},'kill':function(){
this['parent']();
this['exists']=!0x1;
this['controller']['particleDead']();

}
});
ig['EntityPool']['enableFor'](EntityParticle);

});
ig['baked']=!0x0;
ig['module']('game.entities.games.particle-effect')['requires']('impact.entity','game.entities.games.particle')['defines'](function(){
EntityParticleEffect=ig['Entity']['extend']({
'minAngle':0x0,'maxAngle':0x0,'minSpeed':0x0,'maxSpeed':0x0,'minLifeTime':0x0,'maxLifeTime':0x0,'duration':0x0,'minCount':0x0,'maxCount':0x0,'emission':0x0,'minRadius':0x0,'maxRadius':0x0,'colors':[],'loop':!0x1,'timer':null,'particles':0x0,'elapsedTime':0x0,'emissionCount':0x0,'particle':null,'paused':!0x1,'particleArr':[],'exists':!0x0,'init':function(_0x4dce27,_0x12e355,_0x400b00){
this['parent'](_0x4dce27,_0x12e355,_0x400b00);
this['particles']=0x0;
this['loop']||(this['timer']=new ig['Timer'](this['duration']));
this['emissionCount']=this['emission']/0x28;
0x1>this['emissionCount']&&(this['emissionCount']=0x1);
for(_0x4dce27=0x0;
_0x4dce27<this['maxCount'];
_0x4dce27++)this['createParticle']();

},'update':function(){
this['paused']||(this['parent'](),this['elapsedTime']+=ig['system']['tick'],this['particles']=this['checkParticleExists'](),this['particles']<this['maxCount']&&this['createParticle'](),!this['loop']&&0x0<=this['timer']['delta']()&&this['kill']());

},'createParticle':function(){
var _0x355268={

};
_0x355268['angle']=this['randomIntFromInterval'](this['minAngle'],this['maxAngle']);
_0x355268['speed']=this['randomIntFromInterval'](this['minSpeed'],this['maxSpeed']);
_0x355268['lifeTime']=this['randomIntFromInterval'](this['minLifeTime'],this['maxLifeTime']);
_0x355268['radius']=this['randomIntFromInterval'](this['minRadius'],this['maxRadius']);
_0x355268['controller']=this;
_0x355268['image']=this['colors'][Math['floor'](Math['random']()*this['colors']['length'])];
ig['game']['spawnEntity'](EntityParticle,this['pos']['x'],this['pos']['y'],_0x355268);
this['particles']=this['checkParticleExists']();

},'checkParticleExists':function(){
for(var _0xd2fff6=0x0,_0x1c7b65=ig['game']['getEntitiesByType'](EntityParticle),_0x444c73=0x0;
_0x444c73<_0x1c7b65['length'];
_0x444c73++){
var _0x185b5d=_0x1c7b65[_0x444c73];
_0x185b5d['exists']&&_0x185b5d['visible']&&_0xd2fff6++;

}return _0xd2fff6;

},'particleDead':function(){

},'randomIntFromInterval':function(_0x8b6269,_0x41e3e2){
return parseFloat((Math['random']()*(_0x41e3e2-_0x8b6269)+_0x8b6269)['toFixed'](0x4));

},'pause':function(){
this['paused']=!0x0;
this['timer']&&this['timer']['pause']();

},'resume':function(){
this['paused']=!0x1;
this['timer']&&this['timer']['unpause']();

},'kill':function(){
this['exists']=!0x1;
this['parent']();
for(var _0x848ff1=ig['game']['getEntitiesByType'](EntityParticle),_0x2694dd=0x0;
_0x2694dd<_0x848ff1['length'];
_0x2694dd++){
var _0x29a77a=_0x848ff1[_0x2694dd];
new ig['TweenDef'](_0x29a77a)['to']({
'alpha':0x0
},0x12c)['onComplete'](function(){

}['bind'](_0x29a77a))['start']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.games.jetpack')['requires']('impact.entity','game.entities.games.particle-effect')['defines'](function(){
EntityJetpack=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/games/jetpack2.png'),'manager':null,'alpha':0x1,'ctx':null,'blinking':!0x1,'state':0x0,'dust':new ig['Image']('media/graphics/games/dust.png'),'dust1':new ig['Image']('media/graphics/games/dust1.png'),'init':function(_0x3aeeef,_0x3c0e4f,_0x2fd533){
this['parent'](_0x3aeeef,_0x3c0e4f,_0x2fd533);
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
'image':new ig['Image']('media/graphics/games/bubble2.png'),'manager':null,'alpha':0x1,'ctx':null,'blinking':!0x1,'state':0x0,'init':function(_0x2605aa,_0x348e9c,_0x30bf7a){
this['parent'](_0x2605aa,_0x348e9c,_0x30bf7a);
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
ig['module']('game.entities.games.debris')['requires']('impact.entity')['defines'](function(){
EntityDebrisGroup=ig['Entity']['extend']({
'maxDebris':0xa,'debrises':[],'init':function(_0x2bff9a,_0x5d9d2a,_0x3532ed){
this['parent'](_0x2bff9a,_0x5d9d2a,_0x3532ed);

},'createDebris':function(_0x518c02,_0x6a5213){
for(var _0x1dae2f=0x0;
_0x1dae2f<this['maxDebris'];
_0x1dae2f++){
var _0x4a853e=ig['game']['spawnEntity'](EntityDebris,_0x518c02,_0x6a5213,{
'zIndex':this['zIndex']+0x1+_0x1dae2f,'manager':this['manager']
});
_0x4a853e['vel']['y']=-0x12c*Math['random']();
_0x4a853e['vel']['x']=Math['floor'](0xc8*Math['random']());
var _0x5d7d65=parseInt(this['maxDebris']/0x2);
_0x1dae2f<_0x5d7d65?_0x4a853e['vel']['x']*=-0x1:_0x1dae2f==_0x5d7d65&&(_0x4a853e['vel']['x']=0x0);

}ig['game']['sortEntitiesDeferred']();

}
});
EntityDebris=ig['Entity']['extend']({
'images':[new ig['Image']('media/graphics/games/debris1.png'),new ig['Image']('media/graphics/games/debris2.png'),new ig['Image']('media/graphics/games/debris3.png')],'rotation':0x0,'exists':!0x0,'gravityFactor':0x1,'anchorType':'default','init':function(_0x4f8490,_0x19e583,_0x130f8a){
this['parent'](_0x4f8490,_0x19e583,_0x130f8a);
_0x4f8490=Math['floor'](Math['random']()*this['images']['length']);
this['image']=this['images'][_0x4f8490];
this['maxVel']['y']=ig['game']['gravity'];
this['maxVel']['x']=ig['game']['gravity'];
this['anchorType']='default';

},'update':function(){
this['last']['x']=this['anchoredPositionX'];
this['last']['y']=this['anchoredPositionY'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x23617d=ig['game']['collisionMap']['trace'](this['anchoredPositionX'],this['anchoredPositionY'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x23617d);
this['anchoredPositionY']+=ig['system']['tick']*this['manager']['rightWall']['speed'];
this['currentAnim']&&this['currentAnim']['update']();
''!=this['anchorType']&&'none'!=this['anchorType']&&(_0x23617d=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']),this['pos']['x']=_0x23617d['x'],this['pos']['y']=_0x23617d['y']);
this['pos']['y']-this['image']['height']/0x2>ig['system']['height']&&this['kill']();

},'handleMovementTrace':function(_0x125107){
this['standing']=!0x1;
_0x125107['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x125107['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x125107['collision']['slope']){
var _0x266c68=_0x125107['collision']['slope'];
if(0x0<this['bounciness']){
var _0x382e07=this['vel']['x']*_0x266c68['nx']+this['vel']['y']*_0x266c68['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x266c68['nx']*_0x382e07)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x266c68['ny']*_0x382e07)*this['bounciness'];

}else _0x382e07=(this['vel']['x']*_0x266c68['x']+this['vel']['y']*_0x266c68['y'])/(_0x266c68['x']*_0x266c68['x']+_0x266c68['y']*_0x266c68['y']),this['vel']['x']=_0x266c68['x']*_0x382e07,this['vel']['y']=_0x266c68['y']*_0x382e07,_0x266c68=Math['atan2'](_0x266c68['x'],_0x266c68['y']),_0x266c68>this['slopeStanding']['min']&&_0x266c68<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['anchoredPositionX']=_0x125107['pos']['x'];
this['anchoredPositionY']=_0x125107['pos']['y'];

},'draw':function(){
this['parent']();
var _0x124d01=ig['system']['context'];
_0x124d01['save']();
_0x124d01['translate'](this['pos']['x'],this['pos']['y']);
_0x124d01['rotate'](this['rotation']);
this['image']['draw'](-(this['image']['width']/0x2),-(this['image']['height']/0x2));
_0x124d01['restore']();

},'kill':function(){
this['parent']();
this['exists']=!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.games.player')['requires']('impact.entity','game.entities.games.jetpack','game.entities.games.bubble','plugins.spriter.spriter-display','plugins.spriter.scml','game.entities.games.debris','game.entities.games.particle-effect')['defines'](function(){
EntityPlayer=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['B'],'manager':null,'ctx':null,'state':-0x1,'anchor':'center','isLanded':!0x0,'isDusted':!0x0,'jumping':!0x1,'jumpLength':0.5,'oldState':0x0,'jumpSpeed':0x0,'mGravity':0x0,'maintainHeightTween':null,'started':!0x1,'jumpSpeedX':0x0,'mGravityX':0x0,'jumpingX':!0x1,'obs':null,'goingToUseJetpack':!0x1,'flying':!0x1,'flyingTime':0x5,'flyingTimer':null,'jetpack':null,'isUseBubble':!0x1,'bubble':null,'bubbleTime':0x5,'bubbleTimer':null,'alpha':0x1,'roared':!0x1,'initPosX':0x0,'isPaused':!0x1,'isPauseFall':!0x1,'pauseFallAtY':0x0,'pauseFallDuration':0x1,'offset':{
'x':0x0,'y':0x19
},'scml':new SpriterScml('media/graphics/animation/chara.scml'),'charaOffsetInLeft':{
'x':0x55,'y':0x1e
},'charaOffsetInRight':{
'x':-0x14,'y':0x1e
},'charaJumpTime':0x0,'charaJumpState':0x0,'charaTotalJumpDuration':0x0,'falling':!0x1,'dust':new ig['Image']('media/graphics/games/dust.png'),'dust1':new ig['Image']('media/graphics/games/dust1.png'),'blastImg':new ig['Image']('media/graphics/games/blast-effect.png'),'blastImgSetting':{
'x':0x0,'y':0x0,'alpha':0x0
},'drawBlast':!0x1,'spriterData':{
'x':0x0,'y':0x0,'w':0x0,'h':0x0
},'init':function(_0x3bce36,_0x3b9dc9,_0x46701c){
this['parent'](_0x3bce36,_0x3b9dc9,_0x46701c);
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
this['chara']['setAnimationSpeedPercent'](this['actionClimb']['speed']);
this['chara']['setAnimationByName'](this['actionClimb']['name']);
this['chara']['zIndex']=this['zIndex'];
this['chara']['scale']={
'x':0x1,'y':0x1
};
this['gDebris']=ig['game']['spawnEntity'](EntityDebrisGroup,0x0,0x0,{
'zIndex':this['zIndex']+0x1,'manager':this['manager']
});
ig['game']['sortEntitiesDeferred']();
this['start']();
this['test']=!0x1;
ig['input']['bind'](ig['KEY']['T'],'test');

},'createDust':function(){
var _0xd6576b={
'minAngle':0x46,'maxAngle':0x6e,'minSpeed':0x64,'maxSpeed':0x96,'minLifeTime':0.5,'maxLifeTime':0.7,'loop':!0x1,'duration':0.5,'minCount':0xa,'maxCount':0x3c,'emission':0xa,'minRadius':0x10,'maxRadius':0x20
};
_0xd6576b['colors']=[this['dust'],this['dust1']];
_0xd6576b['zIndex']=this['zIndex']-0x1;
this['particleDust']=ig['game']['spawnEntity'](EntityParticleEffect,this['pos']['x']+0xa,this['pos']['y']+this['size']['y']+0xa,_0xd6576b);
ig['game']['sortEntitiesDeferred']();

},'getSpriterDimension':function(){
for(var _0x164a26=this['chara']['objects'],_0x23b4d6=null,_0x5115fa=null,_0x3fb88b=null,_0x2f340f=null,_0x30b4f1=0x0;
_0x30b4f1<_0x164a26['length'];
_0x30b4f1++)for(var _0x3837ad=_0x164a26[_0x30b4f1],_0x75edd7=_0x3837ad['transformed'],_0x3837ad=_0x3837ad['image'],_0x5b8472=_0x3837ad['width'],_0x56e907=_0x3837ad['height'],_0x3837ad={
'scale':{
'x':_0x75edd7['scaleX'],'y':_0x75edd7['scaleY']
},'x':_0x75edd7['x'],'y':_0x75edd7['y'],'_rotation':_0x75edd7['angle']['toRad']()
},_0x31423=-_0x5b8472*_0x75edd7['pivotX'],_0x75edd7=-_0x56e907*_0x75edd7['pivotY'],_0x75edd7=[{
'x':_0x31423,'y':_0x75edd7
},{
'x':_0x31423+_0x5b8472,'y':_0x75edd7
},{
'x':_0x31423+_0x5b8472,'y':_0x75edd7+_0x56e907
},{
'x':_0x31423,'y':_0x75edd7+_0x56e907
}],_0x5b8472=0x0;
_0x5b8472<_0x75edd7['length'];
_0x5b8472++)_0x56e907=ig['AddonMath']['countPos'](_0x3837ad,_0x75edd7[_0x5b8472]),null==_0x23b4d6?_0x23b4d6=_0x56e907['x']:_0x56e907['x']<_0x23b4d6&&(_0x23b4d6=_0x56e907['x']),null==_0x3fb88b?_0x3fb88b=_0x56e907['y']:_0x56e907['y']<_0x3fb88b&&(_0x3fb88b=_0x56e907['y']),null==_0x5115fa?_0x5115fa=_0x56e907['x']:_0x56e907['x']>_0x5115fa&&(_0x5115fa=_0x56e907['x']),null==_0x2f340f?_0x2f340f=_0x56e907['y']:_0x56e907['y']>_0x2f340f&&(_0x2f340f=_0x56e907['y']);
this['spriterData']['x']=_0x23b4d6;
this['spriterData']['y']=_0x3fb88b;
this['spriterData']['w']=_0x5115fa-_0x23b4d6;
this['spriterData']['h']=_0x2f340f-_0x3fb88b;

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
if(this['drawBlast']){
var _0x25dce5=ig['system']['context'];
_0x25dce5['save']();
var _0x1c1d66=0x1;
0x1==this['state']&&(_0x1c1d66=-0x1);
_0x25dce5['globalAlpha']=this['blastImgSetting']['alpha'];
_0x25dce5['translate'](this['blastImgSetting']['x'],this['blastImgSetting']['y']);
_0x25dce5['scale'](_0x1c1d66,0x1);
this['blastImg']['draw'](0x0,0x0);
_0x25dce5['restore']();

}this['parent']();

},'update':function(){
if(!this['isPaused']){
this['parent']();
this['getSpriterDimension']();
!this['started']&&this['pos']['y']+0.5*this['size']['y']<ig['system']['height']&&!this['roared']&&(this['roared']=!0x0,ig['soundHandler']['sfxPlayer']['play']('roar'));
if(this['jumping']){
if(this['pos']['y']-=this['jumpSpeed']*ig['system']['tick'],this['jumpSpeed']-=this['mGravity']*ig['system']['tick'],!this['falling']){
this['charaJumpTime']+=ig['system']['tick'];
var _0x5bcdec='',_0xb6206d=0x0;
0x0==this['charaJumpState']&&(this['charaJumpState']=0x1,_0x5bcdec=this['actionJump1']['name'],_0xb6206d=this['actionJump1']['duration']*this['actionJump1']['speed']/(0x3e8*this['actionJump1']['percentage']*this['charaTotalJumpDuration']),this['chara']['setAnimationByName'](_0x5bcdec),this['chara']['setAnimationSpeedPercent'](_0xb6206d),this['chara']['scale']=-0x1==this['oldState']?{
'x':0x1,'y':0x1
}:{
'x':-0x1,'y':0x1
});
0x1==this['charaJumpState']&&this['charaJumpTime']>this['actionJump1']['percentage']*this['charaTotalJumpDuration']&&(this['charaJumpState']=0x2,_0x5bcdec=this['actionJump2']['name'],_0xb6206d=this['actionJump2']['duration']*this['actionJump2']['speed']/(0x3e8*(this['actionJump2']['percentage']-this['actionJump1']['percentage'])*this['charaTotalJumpDuration']),this['chara']['setAnimationByName'](_0x5bcdec),this['chara']['setAnimationSpeedPercent'](_0xb6206d),this['chara']['scale']=-0x1==this['oldState']?{
'x':0x1,'y':0x1
}:{
'x':-0x1,'y':0x1
});
0x2==this['charaJumpState']&&this['charaJumpTime']>this['actionJump2']['percentage']*this['charaTotalJumpDuration']&&(this['charaJumpState']=0x3,_0x5bcdec=this['actionJump3']['name'],_0xb6206d=this['actionJump3']['duration']*this['actionJump3']['speed']/(0x3e8*(this['actionJump3']['percentage']-this['actionJump2']['percentage'])*this['charaTotalJumpDuration']),this['chara']['setAnimationByName'](_0x5bcdec),this['chara']['setAnimationSpeedPercent'](_0xb6206d),this['chara']['scale']=-0x1==this['oldState']?{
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

}else this['flying']?(this['chara']['setAnimationByName'](this['actionFly']['name'],!0x1),this['chara']['setAnimationSpeedPercent'](this['actionFly']['speed']),-0x1==this['oldState']?this['chara']['scale']['x']=0x1:0x1==this['oldState']&&(this['chara']['scale']['x']=-0x1),this['chara']['pos']['x']=0x1==this['chara']['scale']['x']?this['pos']['x']+0x14:this['pos']['x']+0x28):this['chara']['pos']['x']=0x1==this['chara']['scale']['x']?this['pos']['x']-this['spriterData']['x']-0xf:this['pos']['x']+this['spriterData']['x']/0x2+0xa;
this['chara']['pos']['y']=this['pos']['y']+this['size']['y']/0x2;
if(this['drawBlast'])if(!this['falling']&&!this['flying']&&!this['jumping']){
if(_0x5bcdec=0x0,0x1==this['state']&&(_0x5bcdec=0x46),this['blastImgSetting']['x']=this['pos']['x']+_0x5bcdec,0x1==this['blastImgSetting']['alpha']&&(this['blastImgSetting']['y']=this['pos']['y']),this['blastImgSetting']['y']+=ig['system']['tick']*this['manager']['rightWall']['speed'],this['blastImgSetting']['alpha']-=0x3*ig['system']['tick'],this['blastImgSetting']['y']>ig['system']['height']||0x0>=this['blastImgSetting']['alpha'])this['drawBlast']=!0x1;

}else this['drawBlast']=!0x1;

}
},'reposDust':function(){
var _0x27cf30=-0x43;
0x0>this['chara']['scale']['x']&&(_0x27cf30=0x4b);
this['particleDust']['pos']['x']=this['chara']['pos']['x']+_0x27cf30;
this['particleDust']['pos']['y']=this['chara']['pos']['y']+0.5*this['spriterData']['h'];

},'dustFollowWall':function(){
this['particleDust']['pos']['y']+=ig['system']['tick']*this['manager']['rightWall']['speed'];

},'jump':function(_0x19457d,_0x558887,_0x480428){
if(this['started']&&!this['jumping']&&!this['flying'])return ig['game']['playSfx']('jump'),this['jumping']=!0x0,this['isDusted']=this['isLanded']=!0x1,this['charaJumpState']=this['charaJumpTime']=0x0,null!=this['maintainHeightTween']&&this['maintainHeightTween']['stop'](),this['jumpSpeed']=this['pos']['y']<ig['system']['height']/0x2+this['size']['y']/0x2?0x4e2:0x4b0,this['mGravity']=0x1388*(this['manager']['speed']/this['manager']['initSpeed']),this['charaTotalJumpDuration']=this['jumpLength']/(this['manager']['speed']/this['manager']['initSpeed']),_0x19457d&&(this['jetpackLanding']=!0x0,this['jumpSpeed']/=0x2,this['charaJumpState']=0x2,this['charaJumpTime']=this['actionJump2']['percentage']*this['charaTotalJumpDuration']),console['log']('jump\x20jetpackLanding\x20=\x20'+this['jetpackLanding']),-0x1==this['state']?(this['oldState']=-0x1,this['state']=0x0,_0x19457d=this['manager']['rightWall']['getPosX']()-this['size']['x']-0x64,!0x0==_0x480428&&(_0x19457d=ig['system']['width']/0x2),this['tween']({
'pos':{
'x':_0x19457d
}
},this['jumpLength']/(this['manager']['speed']/this['manager']['initSpeed']),{
'onComplete':function(){
this['state']=0x1;
this['oldState']=0x0;
this['jetpackLanding']=this['jumping']=!0x1;
this['isLanded']=!0x0;
this['blastImgSetting']['alpha']=0x1;
this['drawBlast']=!0x0;
ig['game']['shake'](0x3,0.3);
ig['game']['playSfx']('land');
this['pos']['x']=this['manager']['rightWall']['getPosX']()-this['size']['x'];
this['gDebris']['createDebris'](this['pos']['x']+this['size']['x']-(ig['system']['width']-ig['responsive']['originalWidth'])/0x2,this['pos']['y']-(ig['system']['height']-ig['responsive']['originalHeight'])/0x2);
this['mantainHeight']();
null!=_0x558887&&_0x558887();

}['bind'](this)
})['start'](),!0x0):0x1==this['state']?(this['oldState']=0x1,this['state']=0x0,_0x19457d=this['manager']['leftWall']['getPosX']()+0x64,!0x0==_0x480428&&(_0x19457d=ig['system']['width']/0x2),this['tween']({
'pos':{
'x':_0x19457d
}
},this['jumpLength']/(this['manager']['speed']/this['manager']['initSpeed']),{
'onComplete':function(){
this['state']=-0x1;
this['oldState']=0x0;
this['jetpackLanding']=this['jumping']=!0x1;
console['log']('jump\x20stop\x20jetpackLanding\x20=\x20'+this['jetpackLanding']);
this['isLanded']=!0x0;
this['blastImgSetting']['alpha']=0x1;
this['drawBlast']=!0x0;
ig['game']['playSfx']('land');
ig['game']['shake'](0x3,0.3);
this['pos']['x']=this['manager']['leftWall']['getPosX']();
this['gDebris']['createDebris'](this['pos']['x']-(ig['system']['width']-ig['responsive']['originalWidth'])/0x2,this['pos']['y']-(ig['system']['height']-ig['responsive']['originalHeight'])/0x2);
this['mantainHeight']();
null!=_0x558887&&_0x558887();

}['bind'](this)
})['start'](),!0x0):!0x1;

},'mantainHeight':function(){
var _0x1e8a4d=null,_0x19b23e=ig['system']['height']/0x2+this['size']['y']/0x2,_0x1e8a4d=this['pos']['y']<_0x19b23e?ig['Tween']['Easing']['Exponential']['EaseIn']:ig['Tween']['Easing']['Exponential']['EaseOut'];
this['maintainHeightTween']=this['tween']({
'pos':{
'y':_0x19b23e
}
},0.2,{
'easing':_0x1e8a4d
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
this['isDusted']=this['isLanded']=!0x1;
this['particleDust']&&(this['particleDust']['kill'](),this['particleDust']=null);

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

},'check':function(_0x5ec2b9){
this['flying']||(_0x5ec2b9 instanceof EntityObstacle?(_0x5ec2b9['type']=ig['Entity']['TYPE']['NONE'],this['goingToUseJetpack']||(this['isUseBubble']?this['bubbleUsed']():(console['log']('jetpackLanding\x20=\x20'+this['jetpackLanding']),!0x0==this['jetpackLanding']?this['jetpackLanding']=!0x1:(this['obs']=_0x5ec2b9,this['fall'](),this['manager']['doGameOver'](),ig['game']['playSfx']('hit'))))):_0x5ec2b9 instanceof EntityPwrJetpack?this['jump'](!0x1,null,!0x0)&&(_0x5ec2b9['kill'](),this['goingToUseJetpack']=!0x0):_0x5ec2b9 instanceof EntityPwrBubble&&(_0x5ec2b9['kill'](),this['useBubble']()));

},'kill':function(){
this['parent']();
this['manager']['showGameOver']();

},'useJetpack':function(){
this['goingToUseJetpack']=!0x1;
this['stopTweens']();
this['isDusted']=this['isLanded']=this['jumping']=!0x1;
this['jetpack']=ig['game']['spawnEntity'](EntityJetpack,0x0,0x0,{
'manager':this
});
this['particleDust']&&(this['particleDust']['kill'](),this['particleDust']=null);
this['flying']=!0x0;
this['flyingTimer']=new ig['Timer'](this['flyingTime']);
this['initPosX']=this['pos']['x'];
this['jetpackFlying']();
this['manager']['speedUpJetpack']();
ig['game']['playSfx']('jetpack');
ig['game']['shake'](0x3,this['flyingTime']);

},'jetpackFlying':function(){
var _0x1bb5ca=ig['random']['float'](-0x14,0x14);
this['tween']({
'pos':{
'x':this['initPosX']+_0x1bb5ca
}
},0.3,{
'onComplete':function(){
this['jetpackFlying']();

}['bind'](this)
})['start']();

},'landing':function(){
this['flying']=!0x1;
this['jetpack']['kill']();
this['isLanded']=!0x0;
this['blastImgSetting']['alpha']=0x1;
this['drawBlast']=!0x0;
ig['game']['shake'](0x3,0.3);
this['stopTweens']();
this['state']=this['findLandingSide']();
0x0==this['state']&&(this['state']=this['oldState']);
this['jump'](!0x0);

},'findLandingSide':function(){
for(var _0x366023=this['manager']['obstacles'],_0xe58281=this['manager']['powerUps'],_0x4ca6be=0x0,_0x45a4ba=null,_0x33822f=_0x366023['length']-0x1;
0x0<=_0x33822f;
_0x33822f--){
var _0x529174=_0x366023[_0x33822f]['pos']['y'],_0x2f2039=_0x366023[_0x33822f]['size']['y'],_0x2f2039=_0x529174+_0x2f2039;
if(_0x529174<=this['pos']['y']&&_0x2f2039>=this['pos']['y']||_0x529174>=this['pos']['y']&&_0x529174<=this['pos']['y']+this['size']['y']){
_0x4ca6be=_0x366023[_0x33822f]['state'];
_0x45a4ba=_0x366023[_0x33822f];
break;

}
}if(0x0==_0x4ca6be)for(_0x33822f=_0x366023['length']-0x1;
0x0<=_0x33822f;
_0x33822f--){
if(_0x529174=_0x366023[_0x33822f]['pos']['y'],_0x2f2039=_0x366023[_0x33822f]['size']['y'],_0x2f2039=_0x529174+_0x2f2039,_0x529174<this['pos']['y']&&this['pos']['y']-_0x2f2039<=0x2*this['size']['y']*(this['manager']['speed']/this['manager']['initSpeed'])){
_0x4ca6be=_0x366023[_0x33822f]['state'];
break;

}
}else{
for(var _0x2585a8=0x0,_0x33822f=_0x366023['length']-0x1;
0x0<=_0x33822f;
_0x33822f--)if(_0x529174=_0x366023[_0x33822f]['pos']['y'],_0x2f2039=_0x366023[_0x33822f]['size']['y'],_0x2f2039=_0x529174+_0x2f2039,_0x529174<this['pos']['y']&&this['pos']['y']-_0x2f2039<=0x2*this['size']['y']*(this['manager']['speed']/this['manager']['initSpeed'])){
_0x2585a8=_0x366023[_0x33822f]['state'];
break;

}0x0!=_0x2585a8&&_0x2585a8!=_0x4ca6be&&_0x45a4ba['pos']['y']>this['pos']['y']+this['size']['y']/0x2&&(_0x4ca6be=_0x2585a8,console['log']('use\x20new'));

}if(0x0==_0x4ca6be)for(_0x33822f=0x0;
_0x33822f<_0xe58281['length'];
_0x33822f++)if(_0x529174=_0xe58281[_0x33822f]['pos']['y'],_0x2f2039=_0xe58281[_0x33822f]['size']['y'],_0x2f2039=_0x529174+_0x2f2039,_0x529174>=this['pos']['y']&&_0x529174<=this['pos']['y']+this['size']['y']||_0x529174<=this['pos']['y']&&_0x2f2039>=this['pos']['y'])_0x4ca6be=_0xe58281[_0x33822f]['state'];
return _0x4ca6be;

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
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x2abf4f){
_0x2abf4f instanceof EntityObstacle||_0x2abf4f instanceof EntityPwrBubble||(_0x2abf4f instanceof EntityPlayer||_0x2abf4f instanceof EntityPwrJetpack)||this['objectArray']['push'](_0x2abf4f);

},'clickObject':function(_0x14c1f2){
this['isFirstPressed']&&'function'==typeof _0x14c1f2['clicked']&&(_0x14c1f2['clicked'](),this['addToClickedObjectList'](_0x14c1f2));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x14c1f2['clicking']&&_0x14c1f2['clicking']();
this['isReleased']&&'function'==typeof _0x14c1f2['released']&&(_0x14c1f2['released'](),this['removeFromClickedObjectList'](_0x14c1f2));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x59f049=null,_0x1e8cae=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x1e8cae&&(_0x1e8cae=this['objectArray'][a]['zIndex'],_0x59f049=this['objectArray'][a]);
if(null!=_0x59f049)null!=this['hoveringItem']?this['hoveringItem']!=_0x59f049&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x59f049['over']&&_0x59f049['over']()):'function'==typeof _0x59f049['over']&&_0x59f049['over'](),this['hoveringItem']=_0x59f049,this['clickObject'](_0x59f049),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x59f049=0x0;
_0x59f049<this['clickedObjectList']['length'];
_0x59f049++)_0x1e8cae=this['clickedObjectList'][_0x59f049],'function'==typeof _0x1e8cae['releasedOutside']&&_0x1e8cae['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x5639b7){
this['clickedObjectList']['push'](_0x5639b7);

},'removeFromClickedObjectList':function(_0x4a1d59){
for(var _0x19434b=[],_0x5e8980=0x0;
_0x5e8980<this['clickedObjectList']['length'];
_0x5e8980++){
var _0x241190=this['clickedObjectList'][_0x5e8980];
_0x241190!=_0x4a1d59&&_0x19434b['push'](_0x241190);

}this['clickedObjectList']=_0x19434b;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x26a977,_0x354b49,_0x1ad125){
this['parent'](_0x26a977,_0x354b49,_0x1ad125);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x7105a6,_0x123472,_0x26d336){
this['parent'](_0x7105a6,_0x123472,_0x26d336);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x16738c){
for(k in dynamicClickableEntityDivs)if(k==_0x16738c)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x54d380,_0x563dc9,_0x4a5331){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x54d380)?(ig['game']['showOverlay']([_0x54d380]),$('#'+_0x54d380)['find']('[href]')['attr']('href',_0x563dc9)):this['createClickableOutboundLayer'](_0x54d380,_0x563dc9,'media/graphics/misc/invisible.png',_0x4a5331));

},'createClickableOutboundLayer':function(_0x51e005,_0x202bd6,_0x1e5bb3,_0x2fe315){
var _0x3b2ced=ig['$new']('div');
_0x3b2ced['id']=_0x51e005;
document['body']['appendChild'](_0x3b2ced);
$('#'+_0x3b2ced['id'])['css']('float','left');
$('#'+_0x3b2ced['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x3b2ced['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x3b2ced['id'])['css']('position','absolute');
var _0x533536=w/0x2-destW/0x2,_0x2addd2=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x3b2ced['id'])['css']('left',this['pos']['x']),$('#'+_0x3b2ced['id'])['css']('top',this['pos']['y'])):($('#'+_0x3b2ced['id'])['css']('left',_0x533536+this['pos']['x']*multiplier),$('#'+_0x3b2ced['id'])['css']('top',_0x2addd2+this['pos']['y']*multiplier));
_0x2fe315?$('#'+_0x3b2ced['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x202bd6+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1e5bb3+'\x27></a>'):$('#'+_0x3b2ced['id'])['html']('<a\x20href=\x27'+_0x202bd6+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1e5bb3+'\x27></a>');
dynamicClickableEntityDivs[_0x51e005]={

};
dynamicClickableEntityDivs[_0x51e005]['width']=$('#'+_0x3b2ced['id'])['width']();
dynamicClickableEntityDivs[_0x51e005]['height']=$('#'+_0x3b2ced['id'])['height']();
dynamicClickableEntityDivs[_0x51e005]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x51e005]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0xcf6261=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0xcf6261['length'];
i++)_0xcf6261[i]!=this&&(_0xcf6261[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x246d45=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x246d45['length'];
i++)_0x246d45[i]!=this&&(_0x246d45[i]['isSelected']=!0x1);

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

},'ctx':null,'imgY':0x0,'speed':0x96,'init':function(_0x186dd,_0xde9319,_0x3b5deb){
this['parent'](_0x186dd,_0xde9319,_0x3b5deb);
this['zIndex']=this['manager']['zIndex']+0x1;
ig['game']['sortEntitiesDeferred']();
this['initPos']['x']=-0x1==this['position']?-0xf0:0xf0;
this['ctx']=ig['system']['context'];

},'draw':function(){
this['parent']();
var _0x1eb7c1=ig['responsive']['toAnchor'](this['initPos']['x'],0x0,this['anchor']);
-0x1==this['position']?(this['pos']['x']=0x0,this['pos']['y']=0x0,this['size']['x']=_0x1eb7c1['x']-this['pos']['x']):(this['pos']['x']=_0x1eb7c1['x'],this['pos']['y']=0x0,this['size']['x']=ig['responsive']['width']-_0x1eb7c1['x']);
this['size']['y']=ig['responsive']['height'];
this['imgY']+=ig['system']['tick']*this['speed'];
this['drawImage'](this['imgY']);
for(_0x1eb7c1=this['imgY']+this['image']['height'];
_0x1eb7c1<ig['responsive']['height'];
)this['drawImage'](_0x1eb7c1-0x1),_0x1eb7c1+=this['image']['height'];
for(_0x1eb7c1=this['imgY'];
0x0<_0x1eb7c1;
)_0x1eb7c1-=this['image']['height'],this['drawImage'](_0x1eb7c1+0x1);
this['imgY']>ig['responsive']['height']&&(this['imgY']=_0x1eb7c1);

},'drawImage':function(_0x31212c){
-0x1==this['position']?(this['ctx']['save'](),this['image']['draw'](this['pos']['x']+this['size']['x']-this['image']['width'],_0x31212c)):(this['ctx']['save'](),this['ctx']['translate'](this['image']['width'],0x0),this['ctx']['scale'](-0x1,0x1),this['image']['draw'](-this['pos']['x'],_0x31212c));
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

},'setAnchor':!0x0,'clickable':!0x0,'isClicking':!0x1,'tweenIn':null,'alpha':0x1,'init':function(_0x2df528,_0x42a4a4,_0x2b0e46){
this['parent'](_0x2df528,_0x42a4a4,_0x2b0e46);
this['btnId']=_0x2b0e46['btnId'];
this['manager']=_0x2b0e46['manager'];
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
var _0x5cccc5=ig['responsive']['toAnchor'](this['initPos']['x']*ig['game']['tmpScale'],this['initPos']['y']*ig['game']['tmpScale'],this['anchor']);
this['pos']['x']=_0x5cccc5['x'];
this['pos']['y']=_0x5cccc5['y'];

}else this['pos']['x']=this['initPos']['x'],this['pos']['y']=this['initPos']['y'];
this['setAlign']();
this['context']['save']();
this['context']['globalAlpha']=this['alpha'];
this['context']['scale'](this['scale'],this['scale']);
_0x5cccc5=this['image'];
this['disabled']&&null!=this['disabledImage']&&(_0x5cccc5=this['disabledImage']);
if(this['isPopUp']){
var _0x2cbc74=(this['pos']['x']+0.5*_0x5cccc5['width']*(ig['game']['tmpScale']-this['scale']))/this['scale'],_0x49c624=(this['pos']['y']+0.5*_0x5cccc5['height']*(ig['game']['tmpScale']-this['scale']))/this['scale'],_0x2cbc74=_0x2cbc74-this['centerDst']['x']*(ig['game']['tmpScale']-this['manager']['scale'])/this['scale'],_0x49c624=_0x49c624-this['centerDst']['y']*(ig['game']['tmpScale']-this['manager']['scale'])/this['scale'];
_0x5cccc5['draw'](_0x2cbc74,_0x49c624,0x0,0x0,_0x5cccc5['width'],_0x5cccc5['height']);

}else _0x5cccc5['draw']((this['pos']['x']+0.5*_0x5cccc5['width']*(ig['game']['tmpScale']-this['scale']))/this['scale'],(this['pos']['y']+0.5*_0x5cccc5['height']*(ig['game']['tmpScale']-this['scale']))/this['scale'],0x0,0x0,_0x5cccc5['width'],_0x5cccc5['height']);
this['context']['restore']();
this['checkRelease']();
this['tweening']||(this['scale']+=(this['targetScale']-this['scale'])/0x5);
this['isClicking']||(this['targetScale']=ig['game']['tmpScale']);

}
},'setImage':function(_0x510ca2){
this['image']=_0x510ca2;

},'hide':function(_0x513c1c){
this['visible']&&(this['disabled']=this['tweening']=!0x0,this['tween']({
'scale':0x0
},0.5,{
'easing':ig['Tween']['Easing']['Exponential']['EaseIn'],'onComplete':function(){
this['tweening']=this['visible']=!0x1;
this['zIndex']=-0x1;
_0x513c1c&&_0x513c1c();
ig['game']['sortEntitiesDeferred']();

}['bind'](this)
})['start']());

},'show':function(_0x56e24f){
this['visible']||(this['doShow']=!0x0,this['showCallback']=_0x56e24f);

},'showing':function(){
this['scale']=0.01;
this['targetScale']=ig['game']['tmpScale'];
this['zIndex']=this['oldZIndex'];
this['tweening']=this['visible']=!0x0;
var _0x13d6ad=this['showCallback'];
ig['game']['sortEntitiesDeferred']();
this['tweenIn']=this['tween']({
'scale':ig['game']['tmpScale']
},0.5,{
'easing':ig['Tween']['Easing']['Exponential']['EaseOut'],'onComplete':function(){
this['tweening']=!0x1;
_0x13d6ad&&_0x13d6ad();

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
'imageEnabled':null,'imageDisabled':null,'text':'','font':0x25,'alternativeFontSize':[],'textColor':'#fff7be','textColorEnabled':'#fff7be','textColorDisabled':'#fff7be','padding':0x0,'init':function(_0xf4a2f0,_0x1e5ea9,_0x4a07aa){
null==_0x4a07aa['image']&&(_0x4a07aa['image']=_0x4a07aa['imageEnabled']);
this['parent'](_0xf4a2f0,_0x1e5ea9,_0x4a07aa);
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
if(0x0<this['text']['indexOf']('\x0a'))for(var _0x237022=this['text']['split']('\x0a'),_0x5d8a9b=(this['size']['y']-_0x237022['length']*this['font'])/(_0x237022['length']+0x1),_0x14c3c6=0x0;
_0x14c3c6<_0x237022['length'];
_0x14c3c6++)this['ctx']['fillText'](_0x237022[_0x14c3c6],(this['pos']['x']+this['size']['x']/0x2)/this['scale'],(this['pos']['y']+(_0x14c3c6*this['font']+_0x5d8a9b*(_0x14c3c6+0x1)+this['font']/0x2)+0x2)/this['scale']);
else this['ctx']['fillText'](this['text'],(this['pos']['x']+this['size']['x']/0x2)/this['scale'],(this['pos']['y']+this['size']['y']/0x2+0x2)/this['scale']);
this['ctx']['restore']();

},'setText':function(_0x24278c){
this['text']=_0x24278c;
_0x24278c=[];
for(var _0x5cffc2=0x0;
_0x5cffc2<this['text']['length'];
_0x5cffc2++)'\x20'==this['text'][_0x5cffc2]&&_0x24278c['push'](_0x5cffc2);
this['ctx']=ig['system']['context'];
_0x5cffc2=this['size']['x'];
0x0!=this['padding']&&(_0x5cffc2-=0x2*this['padding']);
this['ctx']['font']=this['font']+'px\x20nexabold,sans-serif';
var _0x24e7e5=ig['game']['measureText'](this['ctx'],this['text'],this['font']);
if(_0x24e7e5['x']>_0x5cffc2)for(0x0<_0x24278c['length']&&(_0x24278c=_0x24278c[parseInt(_0x24278c['length']/0x2)],this['text']=ig['game']['replaceStringAt'](this['text'],_0x24278c,'\x0a'),_0x24e7e5=ig['game']['measureText'](this['ctx'],this['text'],this['font']));
_0x24e7e5['x']>_0x5cffc2&&0x0<this['alternativeFontSize']['length'];
)this['font']=this['alternativeFontSize']['shift'](),this['ctx']['font']=this['font']+'px\x20nexabold,sans-serif',_0x24e7e5=ig['game']['measureText'](this['ctx'],this['text'],this['font']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.games.popup-paused-settings')['requires']('impact.entity','game.entities.buttons.button-hover-clicked-text')['defines'](function(){
EntityPopupPausedSettings=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'bgPopup':new ig['Image']('media/graphics/games/bg-popup.png'),'imageBtnOn':new ig['Image']('media/graphics/games/btn-on.png'),'imageBtnOff':new ig['Image']('media/graphics/games/btn-off.png'),'imageButtonHome':new ig['Image']('media/graphics/games/button-home.png'),'imageButtonPlay':new ig['Image']('media/graphics/games/button-continue.png'),'imageButtonRestart':new ig['Image']('media/graphics/games/button-restart.png'),'ctx':null,'manager':null,'alpha':0x0,'visible':!0x1,'isSettings':!0x0,'offsetX':0x0,'init':function(_0x431ad1,_0x2ccef9,_0x1be556){
this['parent'](_0x431ad1,_0x2ccef9,_0x1be556);
this['ctx']=ig['system']['context'];
this['pos']['x']=0x0;
this['pos']['y']=0x0;
this['zIndex']=-0x1;
ig['game']['sortEntitiesDeferred']();
_0x431ad1=_STRINGS['Game']['OFF'];
_0x2ccef9=this['imageBtnOff'];
0x0!=ig['game']['sessionData']['music']&&(_0x431ad1=_STRINGS['Game']['ON'],_0x2ccef9=this['imageBtnOn']);
_0x1be556=_STRINGS['Game']['OFF'];
var _0x419fc6=this['imageBtnOff'];
0x0!=ig['game']['sessionData']['sound']&&(_0x1be556=_STRINGS['Game']['ON'],_0x419fc6=this['imageBtnOn']);
this['btnBGM']=ig['game']['spawnEntity'](EntityButtonHoverClickedText,0x0,0x0,{
'manager':this,'image':_0x2ccef9,'btnId':'bgm','align':'TOP_LEFT','setAnchor':!0x1,'anchor':'center','font':0x1c,'text':_0x431ad1,'textColorEnabled':'#fff7be','textColorDisabled':'#fff7be'
});
this['btnSFX']=ig['game']['spawnEntity'](EntityButtonHoverClickedText,0x0,0x0,{
'manager':this,'image':_0x419fc6,'btnId':'sfx','align':'TOP_LEFT','setAnchor':!0x1,'anchor':'center','font':0x1c,'text':_0x1be556,'textColorEnabled':'#fff7be','textColorDisabled':'#fff7be'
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
var _0x54c977=ig['responsive']['toAnchor'](-this['bgPopup']['width']/0x2*ig['game']['tmpScale'],-this['bgPopup']['height']/0x2*ig['game']['tmpScale'],'center');
this['bgPopup']['draw'](_0x54c977['x']/ ig['game']['tmpScale']-this['offsetX'],_0x54c977['y']/ ig['game']['tmpScale']);
var _0x31de14='',_0x31de14=this['isSettings']?_STRINGS['Game']['Settings']:_STRINGS['Game']['Paused'];
this['ctx']['font']='40px\x20nexabold,sans-serif';
this['ctx']['fillStyle']='#fff7be';
this['ctx']['textAlign']='center';
this['ctx']['textBaseline']='top';
var _0x4ce276=_0x54c977['x']+this['bgPopup']['width']/0x2*ig['game']['tmpScale'],_0x36bf11=_0x54c977['y']+0x32*ig['game']['tmpScale'];
this['ctx']['fillText'](_0x31de14,_0x4ce276/ ig['game']['tmpScale']-this['offsetX'],_0x36bf11/ ig['game']['tmpScale']);
this['ctx']['textAlign']='left';
this['ctx']['font']='28px\x20nexabold,sans-serif';
this['ctx']['fillStyle']='#fff7be';
this['ctx']['textBaseline']='middle';
_0x31de14=this['ctx']['measureText'](_STRINGS['Game']['BGM'])['width'];
_0x4ce276=_0x54c977['x']+this['bgPopup']['width']/0x2*ig['game']['tmpScale']-(_0x31de14+0x1e+this['imageBtnOn']['width'])*ig['game']['tmpScale']/0x2;
_0x36bf11=_0x54c977['y']+0x76*ig['game']['tmpScale'];
this['ctx']['fillText'](_STRINGS['Game']['BGM'],_0x4ce276/ ig['game']['tmpScale']-this['offsetX'],_0x36bf11/ ig['game']['tmpScale']+this['btnBGM']['size']['y']/0x2);
this['btnBGM']['initPos']['x']=_0x4ce276+(_0x31de14+0x1e)*ig['game']['tmpScale']-this['offsetX'];
this['btnBGM']['initPos']['y']=_0x36bf11;
_0x36bf11+=(this['btnBGM']['size']['y']+0x14)*ig['game']['tmpScale'];
this['ctx']['fillText'](_STRINGS['Game']['SFX'],_0x4ce276/ ig['game']['tmpScale']-this['offsetX'],_0x36bf11/ ig['game']['tmpScale']+this['btnSFX']['size']['y']/0x2);
this['btnSFX']['initPos']['x']=_0x4ce276+(_0x31de14+0x1e)*ig['game']['tmpScale']-this['offsetX'];
this['btnSFX']['initPos']['y']=_0x36bf11;
this['isSettings']?(_0x4ce276=_0x54c977['x']+(this['bgPopup']['width']/0x2-this['imageButtonHome']['width']/0x2)*ig['game']['tmpScale'],_0x36bf11=_0x54c977['y']+(this['bgPopup']['height']-0x23-this['imageButtonHome']['height'])*ig['game']['tmpScale'],this['btnHome']['initPos']['x']=_0x4ce276-this['offsetX'],this['btnHome']['initPos']['y']=_0x36bf11):(_0x4ce276=_0x54c977['x']+(this['bgPopup']['width']/0x2-this['imageButtonPlay']['width']/0x2-this['imageButtonHome']['width']-0x14)*ig['game']['tmpScale'],_0x36bf11=_0x54c977['y']+(this['bgPopup']['height']-0x23-this['imageButtonHome']['height'])*ig['game']['tmpScale'],this['btnHome']['initPos']['x']=_0x4ce276-this['offsetX'],this['btnHome']['initPos']['y']=_0x36bf11,_0x4ce276=_0x54c977['x']+(this['bgPopup']['width']/0x2-this['imageButtonPlay']['width']/0x2)*ig['game']['tmpScale'],this['btnPlay']['initPos']['x']=_0x4ce276-this['offsetX'],this['btnPlay']['initPos']['y']=_0x36bf11,_0x4ce276=_0x54c977['x']+(this['bgPopup']['width']/0x2+this['imageButtonPlay']['width']/0x2+0x14)*ig['game']['tmpScale'],this['btnRestart']['initPos']['x']=_0x4ce276-this['offsetX'],this['btnRestart']['initPos']['y']=_0x36bf11);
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

},'hide':function(_0x353f4a){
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
_0x353f4a&&_0x353f4a();

}['bind'](this)
})['start']();

},'onButtonReleased':function(_0x43bca9){
switch(_0x43bca9){
case'home':this['isSettings']?(this['hide'](),this['manager']['clickableLayer']&&this['manager']['clickableLayer']['show']()):this['hide'](function(){
ig['game']['stopShake']();
ig['game']['director']['jumpTo'](LevelHome);

}['bind'](this));
ig['game']['playSfx']('popup');
break;
case'resume':this['hide']();
ig['game']['playSfx']('popup');
this['manager']['onButtonReleased'](_0x43bca9);
break;
case'restart':this['hide'](function(){
ig['game']['stopShake']();
ig['game']['director']['reloadLevel']();

}['bind'](this));
ig['game']['playSfx']('popup');
break;
case'bgm':0x0==ig['game']['sessionData']['music']?(ig['soundHandler']['bgmPlayer']['volume'](ig['game']['musicOn']),ig['game']['save']('music',ig['game']['musicOn'])):(ig['soundHandler']['bgmPlayer']['volume'](0x0),ig['game']['save']('music',0x0));
_0x43bca9=_STRINGS['Game']['OFF'];
var _0x23d6b0=this['imageBtnOff'];
0x0!=ig['game']['sessionData']['music']&&(_0x43bca9=_STRINGS['Game']['ON'],_0x23d6b0=this['imageBtnOn']);
this['btnBGM']['setText'](_0x43bca9);
this['btnBGM']['imageEnabled']=_0x23d6b0;
ig['game']['playSfx']('click');
break;
case'sfx':0x0==ig['game']['sessionData']['sound']?(ig['game']['playSfx']('click'),ig['soundHandler']['sfxPlayer']['volume'](ig['game']['soundOn']),ig['game']['save']('sound',ig['game']['soundOn'])):(ig['soundHandler']['sfxPlayer']['volume'](0x0),ig['game']['save']('sound',0x0)),_0x43bca9=_STRINGS['Game']['OFF'],_0x23d6b0=this['imageBtnOff'],0x0!=ig['game']['sessionData']['sound']&&(_0x43bca9=_STRINGS['Game']['ON'],_0x23d6b0=this['imageBtnOn']),this['btnSFX']['setText'](_0x43bca9),this['btnSFX']['imageEnabled']=_0x23d6b0;

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.games.count-down')['requires']('impact.entity')['defines'](function(){
EntityCountDown=ig['Entity']['extend']({
'manager':null,'alpha':0x0,'count':0x3,'init':function(_0x50da4d,_0x4727c4,_0x806fc0){
this['parent'](_0x50da4d,_0x4727c4,_0x806fc0);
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
var _0x25621a=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],'bottom');
this['ctx']['fillText'](this['count']+'',_0x25621a['x']/ ig['game']['tmpScale'],_0x25621a['y']/ ig['game']['tmpScale']);
this['ctx']['restore']();

},'start':function(_0x515416){
if(0x0==this['count'])null!=_0x515416&&_0x515416(),this['count']=0x3;
else{
this['alpha']=0x0;
this['pos']['x']=0x0;
this['pos']['y']=-ig['system']['height']/0x2;
var _0x74358=this['tween']({
'pos':{
'y':this['pos']['y']-0x64
},'alpha':0x1
},0.3,{
'onComplete':function(){
ig['game']['playSfx']('tick');

}['bind'](this)
}),_0x4f868a=this['tween']({
'alpha':0x0
},0.2,{
'delay':0.5,'onComplete':function(){
this['count']--;
this['start'](_0x515416);

}['bind'](this)
});
_0x74358['chain'](_0x4f868a);
_0x74358['start']();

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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'bgPopup':new ig['Image']('media/graphics/games/bg-popup.png'),'imageButtonHome':new ig['Image']('media/graphics/games/button-home.png'),'imageButtonRestart':new ig['Image']('media/graphics/games/button-restart.png'),'ctx':null,'manager':null,'alpha':0x0,'visible':!0x1,'offsetX':0x0,'init':function(_0x2b6e87,_0x10dbf9,_0x1953a9){
this['parent'](_0x2b6e87,_0x10dbf9,_0x1953a9);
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
var _0xea57bd=ig['responsive']['toAnchor'](-this['bgPopup']['width']/0x2*ig['game']['tmpScale'],-this['bgPopup']['height']/0x2*ig['game']['tmpScale'],'center');
this['bgPopup']['draw'](_0xea57bd['x']/ ig['game']['tmpScale']-this['offsetX'],_0xea57bd['y']/ ig['game']['tmpScale']);
var _0x121d04=_STRINGS['Game']['GameOver'];
this['ctx']['font']='40px\x20nexabold,sans-serif';
this['ctx']['fillStyle']='#fff7be';
this['ctx']['textAlign']='center';
this['ctx']['textBaseline']='top';
var _0x3a6021=_0xea57bd['x']+this['bgPopup']['width']/0x2*ig['game']['tmpScale'],_0x295402=_0xea57bd['y']+0x32*ig['game']['tmpScale'];
this['ctx']['fillText'](_0x121d04,_0x3a6021/ ig['game']['tmpScale']-this['offsetX'],_0x295402/ ig['game']['tmpScale']);
_0x295402=_0xea57bd['y']+0x65*ig['game']['tmpScale'];
this['ctx']['fillStyle']='#02d7fe';
this['ctx']['font']='28px\x20nexabold,arial';
this['ctx']['textAlign']='center';
this['ctx']['textBaseline']='top';
this['ctx']['fillText'](_STRINGS['Game']['Score'],_0x3a6021/ ig['game']['tmpScale']-this['offsetX'],_0x295402/ ig['game']['tmpScale']);
_0x295402=_0xea57bd['y']+0x87*ig['game']['tmpScale'];
this['ctx']['fillStyle']='#fff7be';
this['ctx']['font']='48px\x20nexabold,arial';
this['ctx']['fillText'](this['manager']['score'],_0x3a6021/ ig['game']['tmpScale']-this['offsetX'],_0x295402/ ig['game']['tmpScale']);
_0x295402=_0xea57bd['y']+0xc6*ig['game']['tmpScale'];
this['ctx']['fillStyle']='#02d7fe';
this['ctx']['font']='28px\x20nexabold,arial';
this['ctx']['fillText'](_STRINGS['Game']['Best'],_0x3a6021/ ig['game']['tmpScale']-this['offsetX'],_0x295402/ ig['game']['tmpScale']);
_0x295402=_0xea57bd['y']+0xe8*ig['game']['tmpScale'];
this['ctx']['fillStyle']='#fff7be';
this['ctx']['font']='28px\x20nexabold,arial';
this['ctx']['fillText'](ig['game']['sessionData']['bestScore'],_0x3a6021/ ig['game']['tmpScale']-this['offsetX'],_0x295402/ ig['game']['tmpScale']);
_0x3a6021=_0xea57bd['x']+0x56*ig['game']['tmpScale'];
_0x295402=_0xea57bd['y']+0x10c*ig['game']['tmpScale'];
this['btnHome']['initPos']['x']=_0x3a6021-this['offsetX'];
this['btnHome']['initPos']['y']=_0x295402;
_0x3a6021=_0xea57bd['x']+0xd8*ig['game']['tmpScale'];
this['btnRestart']['initPos']['x']=_0x3a6021-this['offsetX'];
this['btnRestart']['initPos']['y']=_0x295402;
this['ctx']['restore']();

}
},'update':function(){
this['parent']();
this['size']['x']=ig['responsive']['width'];
this['size']['y']=ig['responsive']['height'];

},'show':function(){
this['visible']=!0x0;
'function'===typeof _endGame&&_endGame(this['manager']['score'],ig['game']['sessionData']['bestScore']);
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

},'hide':function(_0x5e8d6c){
this['tween']({
'alpha':0x0,'offsetX':-ig['system']['width']/0x2-this['bgPopup']['width']/0x2
},0.3,{
'easing':ig['Tween']['Easing']['Cubic']['EaseIn'],'onComplete':function(){
this['zIndex']=-0x1;
ig['game']['sortEntitiesDeferred']();
this['visible']=!0x1;
this['btnHome']['fastHide']();
this['btnRestart']['fastHide']();
_0x5e8d6c&&_0x5e8d6c();

}['bind'](this)
})['start']();

},'onButtonReleased':function(_0x54f60f){
switch(_0x54f60f){
case'home':this['hide'](function(){
ig['game']['director']['jumpTo'](LevelHome);

}['bind'](this));
ig['game']['playSfx']('popup');
break;
case'restart':this['hide'](function(){
'function'===typeof _startGame&&_startGame();
ig['game']['director']['reloadLevel']();

}['bind'](this)),ig['game']['playSfx']('popup');

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.games.tutorial')['requires']('impact.entity')['defines'](function(){
EntityTutorial=ig['Entity']['extend']({
'manager':null,'ctx':null,'alpha':0x0,'shown':!0x1,'init':function(_0x1b9cb9,_0x191e3e,_0x46f646){
this['parent'](_0x1b9cb9,_0x191e3e,_0x46f646);
this['zIndex']=this['manager']['zIndex']+0x4;
ig['game']['sortEntitiesDeferred']();
this['ctx']=ig['system']['context'];

},'draw':function(){
if(this['shown']){
this['parent']();
this['ctx']['save']();
this['ctx']['globalAlpha']=this['alpha'];
this['ctx']['scale'](ig['game']['tmpScale'],ig['game']['tmpScale']);
var _0x31b9cf=ig['responsive']['toAnchor'](0x0,-0x96*ig['game']['tmpScale'],'bottom');
this['ctx']['fillStyle']='#fffcdb';
this['ctx']['font']='56px\x20nexabold,arial';
this['ctx']['textAlign']='center';
this['ctx']['fillText'](_STRINGS['Game']['TapToStart'],_0x31b9cf['x']/ ig['game']['tmpScale'],_0x31b9cf['y']/ ig['game']['tmpScale']);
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
'manager':null,'ctx':null,'state':0x0,'image':null,'images':[new ig['Image']('media/graphics/games/orn/orn1.png'),new ig['Image']('media/graphics/games/orn/orn2.png'),new ig['Image']('media/graphics/games/orn/orn3.png'),new ig['Image']('media/graphics/games/orn/orn4.png'),new ig['Image']('media/graphics/games/orn/orn5.png'),new ig['Image']('media/graphics/games/orn/orn6.png')],'wallOffset':0x0,'init':function(_0x2d8a9e,_0x44ee12,_0x2fedf6){
this['parent'](_0x2d8a9e,_0x44ee12,_0x2fedf6);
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

},'setPosition':function(_0x6f413c,_0x5026ec){
this['pos']['y']=_0x5026ec;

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
}],'lastSide':-0x1,'similarSideCount':0x0,'obsChances':0.85,'pwrUpChances':0.15,'powerUps':[],'pwrUpType':['jetpack','bubble'],'incrementSpeed':0x64,'incrementSpeedInterval':0x19,'incrementSpeedIntervalInc':0x32,'incrementSpeedTime':0x3,'increasingSpeed':!0x1,'increasingSpeedTween':null,'tmpScoreSpeed':0x0,'gameStarted':!0x1,'gamePaused':!0x1,'gameOver':!0x1,'imageBtnPause':new ig['Image']('media/graphics/games/button-pause.png'),'popupSettings':null,'countDown':null,'popupGameover':null,'tutorial':null,'ornaments':[],'lastOrnament':null,'tmpSpeed4SpeedUpJetpack':0x0,'tmpTargetSpeed4SpeedUpJetpack':0x0,'speedUpJetpackTween':null,'scoreOffsetY':0x96,'scoreTween':null,'init':function(_0x12679f,_0x4a8128,_0x9391aa){
this['parent'](_0x12679f,_0x4a8128,_0x9391aa);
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
var _0x50614e=this['rightWall']['getPosX']()-this['leftWall']['getPosX'](),_0x1d6243=ig['system']['height']/this['bgImg']['height'],_0x56b896=_0x1d6243*this['bgImg']['width'];
_0x56b896<_0x50614e&&(_0x1d6243*=_0x50614e/_0x56b896);
this['ctx']['save']();
this['ctx']['translate'](ig['system']['width']/0x2,ig['system']['height']/0x2);
this['ctx']['scale'](_0x1d6243,_0x1d6243);
this['bgImg']['draw'](-this['bgImg']['width']/0x2,-this['bgImg']['height']/0x2);
this['ctx']['restore']();
_0x50614e=ig['responsive']['toAnchor'](0x0,0x25,'top');
this['ctx']['save']();
this['ctx']['fillStyle']='#fffcdb';
this['ctx']['font']='96px\x20nexabold,arial';
this['ctx']['textAlign']='center';
this['ctx']['textBaseline']='top';
this['ctx']['fillText'](this['score'],_0x50614e['x'],_0x50614e['y']-this['scoreOffsetY']);
this['ctx']['restore']();

}
},'update':function(){
this['parent']();
if(!ig['global']['wm']&&!this['gamePaused']&&!this['gameOver']&&(ig['input']['pressed']('jump')&&this['doPlayerJump'](),this['distance']+=this['speed']*ig['system']['tick'],this['distance']>=this['scoreIncrementInterval']&&(this['distance']-=this['scoreIncrementInterval'],ig['system']['width']>ig['system']['height']&&this['generateOrnament'](),this['gameStarted']&&(this['score']++,this['tmpScoreSpeed']++,this['score']>this['obsIntensityIncInterval']&&(this['obsIntensity']+=this['obsIntensityIncrement'],this['obsIntensity']>this['obsIntensityMax']&&(this['obsIntensity']=this['obsIntensityMax']),this['obsIntensityIncInterval']+=this['obsIntensityIncIntervalInc']),this['generateObstacle'](),this['tmpScoreSpeed']>this['incrementSpeedInterval']&&!this['player']['flying']&&(this['tmpScoreSpeed']=0x0,this['incrementSpeedInterval']+=this['incrementSpeedIntervalInc'],this['increaseTheSpeed']()))),this['increasingSpeed'])){
this['leftWall']['speed']=this['speed'];
this['rightWall']['speed']=this['speed'];
for(var _0x4fe3ca=0x0;
_0x4fe3ca<this['obstacles']['length'];
_0x4fe3ca++)this['obstacles'][_0x4fe3ca]['maxVel']['y']=this['targetSpeed'],this['obstacles'][_0x4fe3ca]['vel']['y']=this['speed'];
for(_0x4fe3ca=0x0;
_0x4fe3ca<this['powerUps']['length'];
_0x4fe3ca++)this['powerUps'][_0x4fe3ca]['maxVel']['y']=this['targetSpeed'],this['powerUps'][_0x4fe3ca]['vel']['y']=this['speed'];
for(_0x4fe3ca=0x0;
_0x4fe3ca<this['ornaments']['length'];
_0x4fe3ca++)this['ornaments'][_0x4fe3ca]['maxVel']['y']=this['targetSpeed'],this['ornaments'][_0x4fe3ca]['vel']['y']=this['speed'];

}
},'clicked':function(){
this['doPlayerJump']();

},'doPlayerJump':function(){
!this['gamePaused']&&!this['gameOver']&&(this['player']['jump'](),this['player']['started']&&!this['gameStarted']&&(this['generateObstacle'](),this['gameStarted']=!0x0,this['showScore']()),this['tutorial']['shown']&&this['tutorial']['hide']());

},'generateOrnament':function(){
if(!(null!=this['lastOrnament']&&-0x5dc>this['lastOrnament']['pos']['y']))for(var _0x207ca7=0x0,_0x2920a1=0x0;
0x5>_0x2920a1;
_0x2920a1++){
var _0x2b496c=!0x1;
0.4>=Math['random']()&&(_0x2b496c=!0x0);
if(_0x2b496c){
_0x2b496c=ig['game']['spawnEntity'](EntityOrnament,0x0,0x0,{
'manager':this
});
this['ornaments']['push'](_0x2b496c);
var _0x4f6810=0x0,_0x6fe5e2=0x0,_0x4f6810=Math['round'](Math['random']()),_0x6fe5e2=[0x64,0xc8,0x12c],_0x6fe5e2=_0x6fe5e2[Math['floor'](Math['random']()*_0x6fe5e2['length'])];
0x0==_0x4f6810?(_0x4f6810=this['leftWall']['getPosX']()-_0x6fe5e2-_0x2b496c['size']['x'],_0x2b496c['state']=-0x1,_0x2b496c['wallOffset']=-_0x6fe5e2-_0x2b496c['size']['x']):(_0x4f6810=this['rightWall']['getPosX']()+_0x6fe5e2,_0x2b496c['state']=0x1,_0x2b496c['wallOffset']=_0x6fe5e2);
_0x6fe5e2=null==this['lastOrnament']?-0xe1-_0x2b496c['size']['y']:this['lastOrnament']['pos']['y']-_0x207ca7-_0x2b496c['size']['y']-0x177;
_0x2b496c['setPosition'](_0x4f6810,_0x6fe5e2);
this['lastOrnament']=_0x2b496c;
_0x207ca7=0x0;

}else _0x207ca7+=0xfa;

}
},'generateObstacle':function(){
if(!(null!=this['lastItem']&&-0x5dc>this['lastItem']['pos']['y']))for(var _0x879e5=!0x1,_0x4255b1=0x0;
0x5>_0x4255b1;
_0x4255b1++){
var _0xd192d9=!0x1;
Math['random']()<=this['obsIntensity']&&(_0xd192d9=!0x0);
if(_0xd192d9){
var _0x566842,_0xd192d9=!0x1;
if(Math['random']()<=this['obsChances']||_0x879e5)_0x566842=this['obstacleMetas'][Math['floor'](Math['random']()*this['obstacleMetas']['length'])],_0x566842=ig['game']['spawnEntity'](EntityObstacle,0x0,0x0,{
'manager':this,'image':_0x566842['img'],'offX':_0x566842['offX'],'offset':_0x566842['obsOffset']
}),this['obstacles']['push'](_0x566842);
else{
var _0xd192d9=_0x879e5=!0x0,_0x1aee59=this['pwrUpType'][Math['floor'](Math['random']()*this['pwrUpType']['length'])];
'jetpack'==_0x1aee59?(_0x566842=ig['game']['spawnEntity'](EntityPwrJetpack,0x0,0x0,{
'manager':this
}),this['powerUps']['push'](_0x566842)):'bubble'==_0x1aee59&&(_0x566842=ig['game']['spawnEntity'](EntityPwrBubble,0x0,0x0,{
'manager':this
}),this['powerUps']['push'](_0x566842));

}var _0x2cbc72=0x0,_0x1aee59=Math['round'](Math['random']());
_0xd192d9||(this['lastSide']==_0x1aee59?this['similarSideCount']++:this['similarSideCount']=0x1,0x3==this['similarSideCount']&&(_0x1aee59=0x0==_0x1aee59?0x1:0x0,this['similarSideCount']=0x1),this['lastSide']=_0x1aee59);
0x0==_0x1aee59?(_0x1aee59=this['leftWall']['getPosX'](),_0x566842['state']=-0x1):(_0x1aee59=this['rightWall']['getPosX']()-_0x566842['size']['x'],_0x566842['state']=0x1);
null==this['lastItem']?_0x2cbc72=-0x64-_0x566842['size']['y']:(_0xd192d9=this['obsSpace'][Math['floor'](Math['random']()*this['obsSpace']['length'])],this['player']['flying']&&(_0xd192d9*=1.5),_0x2cbc72=this['lastItem']['pos']['y']-_0xd192d9-_0x566842['size']['y']-this['skipSpace']);
_0x566842['setPosition'](_0x1aee59,_0x2cbc72);
this['lastItem']=_0x566842;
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
for(var _0x491781=0x0;
_0x491781<this['obstacles']['length'];
_0x491781++)this['obstacles'][_0x491781]['vel']['y']=0x0;
for(_0x491781=0x0;
_0x491781<this['powerUps']['length'];
_0x491781++)this['powerUps'][_0x491781]['vel']['y']=0x0;
for(_0x491781=0x0;
_0x491781<this['ornaments']['length'];
_0x491781++)this['ornaments'][_0x491781]['vel']['y']=0x0;

},'resumeItemMovement':function(){
for(var _0x340975=0x0;
_0x340975<this['obstacles']['length'];
_0x340975++)this['obstacles'][_0x340975]['vel']['y']=this['speed'];
for(_0x340975=0x0;
_0x340975<this['powerUps']['length'];
_0x340975++)this['powerUps'][_0x340975]['vel']['y']=this['speed'];
for(_0x340975=0x0;
_0x340975<this['ornaments']['length'];
_0x340975++)this['ornaments'][_0x340975]['vel']['y']=this['speed'];

},'doGameOver':function(){
this['btnPaused']['hide']();
this['gameOver']=!0x0;
this['stopTweens']();
this['speed']=0x0;
this['leftWall']['speed']=this['speed'];
this['rightWall']['speed']=this['speed'];
for(var _0x38c5f3=0x0;
_0x38c5f3<this['obstacles']['length'];
_0x38c5f3++)this['obstacles'][_0x38c5f3]['maxVel']['y']=this['speed'],this['obstacles'][_0x38c5f3]['vel']['y']=this['speed'];
for(_0x38c5f3=0x0;
_0x38c5f3<this['powerUps']['length'];
_0x38c5f3++)this['powerUps'][_0x38c5f3]['maxVel']['y']=this['speed'],this['powerUps'][_0x38c5f3]['vel']['y']=this['speed'];
for(_0x38c5f3=0x0;
_0x38c5f3<this['ornaments']['length'];
_0x38c5f3++)this['ornaments'][_0x38c5f3]['maxVel']['y']=this['speed'],this['ornaments'][_0x38c5f3]['vel']['y']=this['speed'];
this['scoreShown']&&this['hideScore']();

},'playerFall':function(){
this['leftWall']['speed']=-0x44c;
this['rightWall']['speed']=-0x44c;
for(var _0x3127a2=0x0;
_0x3127a2<this['obstacles']['length'];
_0x3127a2++)this['obstacles'][_0x3127a2]['maxVel']['y']=-0x44c,this['obstacles'][_0x3127a2]['vel']['y']=-0x44c;
for(_0x3127a2=0x0;
_0x3127a2<this['powerUps']['length'];
_0x3127a2++)this['powerUps'][_0x3127a2]['maxVel']['y']=-0x44c,this['powerUps'][_0x3127a2]['vel']['y']=-0x44c;
for(_0x3127a2=0x0;
_0x3127a2<this['ornaments']['length'];
_0x3127a2++)this['ornaments'][_0x3127a2]['maxVel']['y']=-0x44c,this['ornaments'][_0x3127a2]['vel']['y']=-0x44c;

},'showGameOver':function(){
this['score']>ig['game']['sessionData']['bestScore']&&ig['game']['save']('bestScore',this['score']);
ig['game']['save']('score',this['score']);
this['popupGameover']['show']();
ig['game']['playSfx']('popup');

},'pause':function(){
'function'===typeof _pauseGame&&_pauseGame();
this['gamePaused']=!0x0;
this['pauseItemMovement']();
this['leftWall']['speed']=0x0;
this['rightWall']['speed']=0x0;
this['player']['pause']();
null!=this['increasingSpeedTween']&&this['increasingSpeedTween']['pause']();
null!=this['speedUpJetpackTween']&&this['speedUpJetpackTween']['pause']();
this['gameStarted']?this['scoreShown']&&this['hideScore']():this['tutorial']['hide']();

},'resume':function(){
'function'===typeof _resumeGame&&_resumeGame();
this['gamePaused']=!0x1;
this['resumeItemMovement']();
this['leftWall']['speed']=this['speed'];
this['rightWall']['speed']=this['speed'];
this['player']['resume']();
null!=this['speedUpJetpackTween']&&this['speedUpJetpackTween']['resume']();
null!=this['increasingSpeedTween']&&null==this['speedUpJetpackTween']&&this['increasingSpeedTween']['resume']();
this['gameStarted']?this['showScore']():this['tutorial']['show']();

},'onButtonReleased':function(_0x54a5f8){
switch(_0x54a5f8){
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

},'popupSettings':null,'init':function(_0x584960,_0x44ae80,_0x14d4b2){
this['parent'](_0x584960,_0x44ae80,_0x14d4b2);
this['ctx']=ig['system']['context'];
_0x584960=this['imageButtonExpand'];
ig['Fullscreen']['isFullscreen']()&&(_0x584960=this['imageButtonShrink']);
ig['Fullscreen']['enableFullscreenButton']&&(this['buttons']['fullScreen']=ig['game']['spawnEntity'](EntityButtonHoverClicked,0xd,0xd,{
'manager':this,'image':_0x584960,'btnId':'fullscreen','align':'TOP_LEFT','setAnchor':!0x0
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
for(var _0x4557de=0x0,_0x4b3679=['play','settings','moreGames'],_0x4557de=0x0;
_0x4557de<_0x4b3679['length'];
_0x4557de++){
var _0x22c854=this['buttons'][_0x4b3679[_0x4557de]];
if(_0x22c854){
var _0x442008=0x38;
ig['system']['height']>=ig['system']['width']&&(_0x442008=0.15*ig['responsive']['originalHeight']);
_0x22c854['initPos']['y']=_0x442008+_0x4557de*(_0x22c854['size']['y']+0xa);

}
}this['clickableLayer']&&this['clickableLayer']['update2'](this['buttons']['moreGames']['pos']['x'],this['buttons']['moreGames']['pos']['y'],this['buttons']['moreGames']['size']['x'],this['buttons']['moreGames']['size']['y']);

},'drawBg':function(){
this['ctx']['save']();
var _0x8e73da=ig['responsive']['toAnchor'](ig['responsive']['originalWidth']/0x2,ig['responsive']['originalHeight']/0x2,'default');
this['ctx']['translate'](_0x8e73da['x'],_0x8e73da['y']);
_0x8e73da=this['bgImg']['width']<ig['system']['width']?ig['system']['width']/this['bgImg']['width']:ig['system']['height']/this['bgImg']['height'];
this['ctx']['scale'](_0x8e73da,_0x8e73da);
this['bgImg']['draw'](-(this['bgImg']['width']/0x2),-(this['bgImg']['height']/0x2));
this['ctx']['restore']();
this['ctx']['save']();
var _0x8e73da=ig['responsive']['originalWidth']/0x2,_0x53c175=0.1*ig['responsive']['originalHeight'];
ig['system']['height']>ig['system']['width']&&(_0x53c175=0xa);
_0x8e73da=ig['responsive']['toAnchor'](_0x8e73da,_0x53c175,'default');
this['title']['draw'](_0x8e73da['x']-0.5*this['title']['width'],_0x8e73da['y']);
this['ctx']['restore']();

},'onButtonReleased':function(_0x496af9){
switch(_0x496af9){
case'start':'function'===typeof _startGame&&_startGame();
ig['game']['director']['jumpTo'](LevelGame);
ig['game']['playSfx']('click');
break;
case'fullscreen':this['toggleFullscreen']();
ig['game']['playSfx']('click');
break;
case'settings':this['popupSettings']['show'](),ig['game']['playSfx']('popup'),this['clickableLayer']&&this['clickableLayer']['hide']();

}
},'toggleFullscreen':function(){
var _0x45be30=this['imageButtonExpand'];
ig['Fullscreen']['isFullscreen']()||(_0x45be30=this['imageButtonShrink']);
this['buttons']['fullScreen']['setImage'](_0x45be30);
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
'chance':function(_0x4269b0){
return Math['random']()<_0x4269b0;

},'bool':function(){
return 0.5>Math['random']();

},'int':function(_0x4059a5,_0x158caa){
return _0x4059a5+Math['floor']((_0x158caa-_0x4059a5+0x1)*Math['random']());

},'float':function(_0x18c59f,_0x3989ea){
return _0x18c59f+(_0x3989ea-_0x18c59f)*Math['random']();

},'string':function(_0x4c3daf,_0x2a4dc4){
void 0x0===_0x2a4dc4&&(_0x2a4dc4='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789');
for(var _0x486d74='',_0x2d97e9=0x0;
_0x2d97e9<_0x4c3daf;
_0x2d97e9++)_0x486d74+=_0x2a4dc4['charAt'](Random['int'](0x0,_0x2a4dc4['length']-0x1));
return _0x486d74;

},'fromArray':function(_0x5d5c79){
return null!=_0x5d5c79&&0x0<_0x5d5c79['length']?_0x5d5c79[this['int'](0x0,_0x5d5c79['length']-0x1)]:null;

},'shuffle':function(_0x146ba9){
if(null!=_0x146ba9)for(var _0x4fa25d=0x0;
_0x4fa25d<_0x146ba9['length'];
_0x4fa25d++){
var _0x190eea=this['int'](0x0,_0x146ba9['length']-0x1),_0x982d67=_0x146ba9[_0x4fa25d];
_0x146ba9[_0x4fa25d]=_0x146ba9[_0x190eea];
_0x146ba9[_0x190eea]=_0x982d67;

}return _0x146ba9;

}
};

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.spriter.spriter','plugins.math.addon-math','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.game','game.levels.home','game.entities.utils.random','plugins.spriter.spriter')['defines'](function(){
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
'name':'MJS-kong-climb','version':'1.0.2','frameworkVersion':'1.0.0','sessionData':{

},'io':null,'paused':![],'tweens':null,'soundOn':0.8,'musicOn':0.3,'gravity':0x5dc,'init':function(){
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
'sound':0.8,'music':0.3,'level':0x1,'score':0x0,'bestScore':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x928b94=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x928b94,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x928b94);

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

}catch(_0x405b61){
console['log'](_0x405b61);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
this['director']=new ig['Director'](this,[LevelOpening,LevelHome,LevelGame]);
if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0xf9f343){
console['log'](_0xf9f343);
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

},'showOverlay':function(_0x5c6f44){
for(i=0x0;
i<_0x5c6f44['length'];
i++){
if($('#'+_0x5c6f44[i]))$('#'+_0x5c6f44[i])['show']();
if(document['getElementById'](_0x5c6f44[i]))document['getElementById'](_0x5c6f44[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x4f183e){
for(i=0x0;
i<_0x4f183e['length'];
i++){
if($('#'+_0x4f183e[i]))$('#'+_0x4f183e[i])['hide']();
if(document['getElementById'](_0x4f183e[i]))document['getElementById'](_0x4f183e[i])['style']['visibility']='hidden';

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
for(var _0x19444e=0x0;
_0x19444e<this['entities']['length'];
_0x19444e++){
if(this['entities'][_0x19444e]['ignorePause']){
this['entities'][_0x19444e]['update']();

}
}
},'checkWhilePaused':function(){
var _0x550973={

};
for(var _0x22bf96=0x0;
_0x22bf96<this['entities']['length'];
_0x22bf96++){
var _0x4a6dd3=this['entities'][_0x22bf96];
if(_0x4a6dd3['ignorePause']){
if(_0x4a6dd3['type']==ig['Entity']['TYPE']['NONE']&&_0x4a6dd3['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x4a6dd3['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x5020a3={

},_0x46c834=Math['floor'](_0x4a6dd3['pos']['x']/this['cellSize']),_0x7e1bd0=Math['floor'](_0x4a6dd3['pos']['y']/this['cellSize']),_0x5d06e5=Math['floor']((_0x4a6dd3['pos']['x']+_0x4a6dd3['size']['x'])/this['cellSize'])+0x1,_0x4acdbc=Math['floor']((_0x4a6dd3['pos']['y']+_0x4a6dd3['size']['y'])/this['cellSize'])+0x1;
for(var _0xb31202=_0x46c834;
_0xb31202<_0x5d06e5;
_0xb31202++){
for(var _0x50fb53=_0x7e1bd0;
_0x50fb53<_0x4acdbc;
_0x50fb53++){
if(!_0x550973[_0xb31202]){
_0x550973[_0xb31202]={

};
_0x550973[_0xb31202][_0x50fb53]=[_0x4a6dd3];

}else if(!_0x550973[_0xb31202][_0x50fb53]){
_0x550973[_0xb31202][_0x50fb53]=[_0x4a6dd3];

}else{
var _0x26a8ac=_0x550973[_0xb31202][_0x50fb53];
for(var _0x52b55b=0x0;
_0x52b55b<_0x26a8ac['length'];
_0x52b55b++){
if(_0x4a6dd3['touches'](_0x26a8ac[_0x52b55b])&&!_0x5020a3[_0x26a8ac[_0x52b55b]['id']]){
_0x5020a3[_0x26a8ac[_0x52b55b]['id']]=!![];
ig['Entity']['checkPair'](_0x4a6dd3,_0x26a8ac[_0x52b55b]);

}
}_0x26a8ac['push'](_0x4a6dd3);

}
}
}
}
}
},'draw':function(){
this['getScale']();
var _0x51b488=ig['system']['context'];
_0x51b488['save']();
if(this['shakeTimer']!=null&&!this['shakePaused']){
if(this['shakeTimer']['delta']()>0x0){
this['shakeTimer']=null;

}var _0x2fb22c=0x0;
var _0x5741a7=0x0;
_0x2fb22c+=ig['random']['float'](-this['shakeValue'],this['shakeValue']);
_0x5741a7+=ig['random']['float'](-this['shakeValue'],this['shakeValue']);
_0x51b488['translate'](_0x2fb22c,_0x5741a7);

}this['parent']();
_0x51b488['restore']();
this['dctf']();

},'shakeValue':0x0,'shakeTimer':null,'shakePaused':![],'shake':function(_0x1dc74b,_0x276989){
this['shakeTimer']=new ig['Timer'](_0x276989);
this['shakeValue']=_0x1dc74b;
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
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x37864e,_0x5126d6,_0xb1b660){
var _0x19a511=_0x37864e['canvas'];
_0x37864e['clearRect'](0x0,0x0,_0x5126d6,_0xb1b660);
_0x19a511['style']['display']='none';
_0x19a511['offsetHeight'];
_0x19a511['style']['display']='inherit';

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
},'debugCL':function(_0x58e3cb){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x58e3cb);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x58e3cb);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x58e3cb);

}this['debugLine']++;

}console['log'](_0x58e3cb);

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
var _0x217bd9=0x1;
var _0x3d88e9;
for(var _0x4e5f21=0x0;
_0x4e5f21<this['entities']['length'];
_0x4e5f21++){
_0x3d88e9=this['entities'][_0x4e5f21];
if(_0x3d88e9['zIndex']>_0x217bd9&&!(_0x3d88e9 instanceof EntityPointer)){
_0x217bd9=_0x3d88e9['zIndex'];

}
}return _0x217bd9+0x1;

},'playSfx':function(_0x18d614){
ig['soundHandler']['sfxPlayer']['play'](_0x18d614);

},'stopSfx':function(_0x2d940c){
ig['soundHandler']['sfxPlayer']['stop'](_0x2d940c);

},'shuffleArray':function(_0x3f7c46){
var _0x492b30=_0x3f7c46['length'],_0x3568ea,_0x4d28b4;
while(0x0!==_0x492b30){
_0x4d28b4=Math['floor'](Math['random']()*_0x492b30);
_0x492b30-=0x1;
_0x3568ea=_0x3f7c46[_0x492b30];
_0x3f7c46[_0x492b30]=_0x3f7c46[_0x4d28b4];
_0x3f7c46[_0x4d28b4]=_0x3568ea;

}return _0x3f7c46;

},'randomIntFromInterval':function(_0x14a241,_0x23e76f){
return Math['floor'](Math['random']()*(_0x23e76f-_0x14a241+0x1)+_0x14a241);

},'drawTextWithBreak':function(_0x3434ba,_0x47e12b,_0x2c1753,_0x2cf8c5,_0x220471){
var _0xc43562=0x0;
var _0x4c2e4b=_0x47e12b['split']('\x0a');
for(var _0x1d79dd=0x0;
_0x1d79dd<_0x4c2e4b['length'];
_0x1d79dd++){
var _0x3019c2=_0x4c2e4b[_0x1d79dd];
_0x3434ba['fillText'](_0x3019c2,_0x2c1753,_0x2cf8c5+_0x1d79dd*_0x220471);
_0xc43562+=_0x220471;

}return _0xc43562;

},'measureText':function(_0x477e26,_0x37b5a5,_0x4cbeda){
var _0x11eac9=0x0;
var _0x4e2ac0=0x0;
var _0x525c79=_0x37b5a5['split']('\x0a');
for(var _0xc06fbe=0x0;
_0xc06fbe<_0x525c79['length'];
_0xc06fbe++){
var _0x1ca79e=_0x525c79[_0xc06fbe];
var _0x163af3=_0x477e26['measureText'](_0x1ca79e);
if(_0x163af3['width']>_0x4e2ac0){
_0x4e2ac0=_0x163af3['width'];

}_0x11eac9+=_0x4cbeda;

}return{
'x':_0x4e2ac0,'y':_0x11eac9
};

},'replaceStringAt':function(_0x2792f5,_0x1e68dd,_0x5f231d){
return _0x2792f5['substr'](0x0,_0x1e68dd)+_0x5f231d+_0x2792f5['substr'](_0x1e68dd+_0x5f231d['length']);

},'getScale':function(){
this['tmpScale']=0x1;
return;
this['tmpScale']=ig['responsive']['scaleX'];
if(ig['responsive']['scaleY']>this['tmpScale']){
this['tmpScale']=ig['responsive']['scaleY'];

}var _0x18e76e=0x1;
if(ig['responsive']['originalWidth']>ig['responsive']['originalHeight']){
_0x18e76e=ig['responsive']['originalWidth']/ ig['responsive']['originalHeight'];

}else{
_0x18e76e=ig['responsive']['originalHeight']/ ig['responsive']['originalWidth'];

}if(this['tmpScale']>_0x18e76e){
if(this['tmpScale']>=2.98){
this['tmpScale']=_0x18e76e;
if(ig['ua']['mobile']){
this['tmpScale']=_0x18e76e*0.8;

}
}else if(this['tmpScale']>=2.4){
this['tmpScale']=_0x18e76e*0.8;
if(ig['ua']['mobile']){
this['tmpScale']=_0x18e76e*0.7;

}
}else if(this['tmpScale']>=2.2){
this['tmpScale']=_0x18e76e*0.7;
if(ig['ua']['mobile']){
this['tmpScale']=_0x18e76e*0.6;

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
},'scaledPos':function(_0x19f860){
return _0x19f860/ ig['game']['tmpScale'];

},'scaledPos2':function(_0x2269fc,_0x217721){
return _0x2269fc/_0x217721;

}
});
ig['domHandler']=null;
ig['domHandler']=new ig['DomHandler']();
ig['domHandler']['forcedDeviceDetection']();
ig['domHandler']['forcedDeviceRotation']();
ig['apiHandler']=new ig['ApiHandler']();
ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x104b80=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x104b80,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x104b80,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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

