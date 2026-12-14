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
},'Title':{
'Play':'PLAY','Settings':'SETTINGS','MoreGames':'MORE\x20GAMES'
},'Settings':{
'Header':'SETTINGS','BGM':'BGM\x20%i','SFX':'SFX\x20%i','On':'On','Off':'Off'
},'DifficultySelect':{
'Start':'START\x20RACE','Track':'Forest\x20Trail\x20%i','tracks':'Pine\x20Sprint;
Maple\x20Chase;
Cedar\x20Circuit;
Birch\x20Bend;
Forest\x20Dash;
Grove\x20Glide;
Fern\x20Track;
Oak\x20Run;
Timber\x20Trail;
Mossy\x20Mile'['split'](';
')
},'Game':{
'Ready':'READY!','Set':'SET!','Go':'GO!','Finish':'FINISH!'
},'Results':{
'RaceResults':'RACE\x20RESULTS','Best':'BEST','Player':'PLAYER','Home':'HOME','Continue':'CONTINUE'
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
'Enabled':!0x1,'Link':'','NewWindow':!0x0
},'Gamecenter':{
'Enabled':!0x0
},'TapToStartAudioUnlock':{
'Enabled':!0x1
},'Versioning':{
'Version':'1.0.0','Build':'8','DisplayLog':!0x0,'DrawVersion':!0x0,'FontSize':'16px','FontFamily':'Arial','FillStyle':'#000000'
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
var _0x5282dd=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x5d3ea0=_0x5282dd['MobileAdInGamePreroll'],_0x28c69c=_0x5d3ea0+_0x5282dd['MobileAdInGamePreroll2'],_0x5282dd=_0x28c69c+_0x5282dd['MobileAdInGamePreroll3'],_0x2565a1=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2565a1),_0x2565a1<=_0x5d3ea0?this['selectedOverlayName']='MobileAdInGamePreroll':_0x2565a1<=_0x28c69c?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x2565a1<=_0x5282dd&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x273537){
var _0x226aa7=_0x273537,_0x13896b=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x226aa7+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x226aa7--,0x0>_0x226aa7&&(clearInterval(_0x13896b),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x1c85eb=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x550db7=_0x1c85eb['MobileAdInGameHeader'],_0x524015=_0x550db7+_0x1c85eb['MobileAdInGameHeader2'],_0x1c85eb=_0x524015+_0x1c85eb['MobileAdInGameHeader3'],_0x4af80d=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4af80d),_0x4af80d<=_0x550db7?this['selectedOverlayName']='MobileAdInGameHeader':_0x4af80d<=_0x524015?this['selectedOverlayName']='MobileAdInGameHeader2':_0x4af80d<=_0x1c85eb&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0xd0f7ee){
var _0x3ca80f=setInterval(function(){
_0xd0f7ee--,0x0>_0xd0f7ee&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x3ca80f));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x49a850=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x2dadcf=_0x49a850['MobileAdInGameFooter'],_0x328cd4=_0x2dadcf+_0x49a850['MobileAdInGameFooter2'],_0x49a850=_0x328cd4+_0x49a850['MobileAdInGameFooter3'],_0x197f91=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x197f91),_0x197f91<=_0x2dadcf?this['selectedOverlayName']='MobileAdInGameFooter':_0x197f91<=_0x328cd4?this['selectedOverlayName']='MobileAdInGameFooter2':_0x197f91<=_0x49a850&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x2a396b){
var _0x18eca0=setInterval(function(){
_0x2a396b--,0x0>_0x2a396b&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x18eca0));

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
var _0x4ff70e=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x481b36=_0x4ff70e['MobileAdInGameEnd'],_0x284950=_0x481b36+_0x4ff70e['MobileAdInGameEnd2'],_0x4ff70e=_0x284950+_0x4ff70e['MobileAdInGameEnd3'],_0x54f2eb=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x54f2eb),_0x54f2eb<=_0x481b36?this['selectedOverlayName']='MobileAdInGameEnd':_0x54f2eb<=_0x284950?this['selectedOverlayName']='MobileAdInGameEnd2':_0x54f2eb<=_0x4ff70e&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x488300){
var _0xa67248=_0x488300,_0x5c39ee=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0xa67248+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0xa67248--,0x0>_0xa67248&&(clearInterval(_0x5c39ee),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x49a31a,_0x502c76){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x49a31a['document']?_0x502c76(_0x49a31a,!0x0):function(_0xfb6244){
if(!_0xfb6244['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x502c76(_0xfb6244);

}:_0x502c76(_0x49a31a);

}('undefined'!=typeof window?window:this,function(_0x5ecc1f,_0x4bef08){
function _0x126bf6(_0x256240,_0x34f063){
_0x34f063=_0x34f063||_0xab4274;
var _0x34c4fa=_0x34f063['createElement']('script');
_0x34c4fa['text']=_0x256240,_0x34f063['head']['appendChild'](_0x34c4fa)['parentNode']['removeChild'](_0x34c4fa);

}function _0xc56826(_0x4ca13f){
var _0xbe8563=!!_0x4ca13f&&'length'in _0x4ca13f&&_0x4ca13f['length'],_0x4ce8d6=_0x21f43c['type'](_0x4ca13f);
return'function'!==_0x4ce8d6&&!_0x21f43c['isWindow'](_0x4ca13f)&&('array'===_0x4ce8d6||0x0===_0xbe8563||'number'==typeof _0xbe8563&&0x0<_0xbe8563&&_0xbe8563-0x1 in _0x4ca13f);

}function _0x3a57a5(_0x2b52dc,_0x44cd48){
return _0x2b52dc['nodeName']&&_0x2b52dc['nodeName']['toLowerCase']()===_0x44cd48['toLowerCase']();

}function _0x2a8d95(_0x2ef396,_0x15089e,_0x2c51a3){
return _0x21f43c['isFunction'](_0x15089e)?_0x21f43c['grep'](_0x2ef396,function(_0x3c7097,_0x59c035){
return!!_0x15089e['call'](_0x3c7097,_0x59c035,_0x3c7097)!==_0x2c51a3;

}):_0x15089e['nodeType']?_0x21f43c['grep'](_0x2ef396,function(_0x287d19){
return _0x287d19===_0x15089e!==_0x2c51a3;

}):'string'!=typeof _0x15089e?_0x21f43c['grep'](_0x2ef396,function(_0x49603c){
return-0x1<_0x57e3f2['call'](_0x15089e,_0x49603c)!==_0x2c51a3;

}):_0x39ba7e['test'](_0x15089e)?_0x21f43c['filter'](_0x15089e,_0x2ef396,_0x2c51a3):(_0x15089e=_0x21f43c['filter'](_0x15089e,_0x2ef396),_0x21f43c['grep'](_0x2ef396,function(_0x321284){
return-0x1<_0x57e3f2['call'](_0x15089e,_0x321284)!==_0x2c51a3&&0x1===_0x321284['nodeType'];

}));

}function _0xa24228(_0x47bc2d,_0x46546b){
for(;
(_0x47bc2d=_0x47bc2d[_0x46546b])&&0x1!==_0x47bc2d['nodeType'];
);
return _0x47bc2d;

}function _0xfbf6a8(_0x2d0fbd){
return _0x2d0fbd;

}function _0x28db0d(_0x5968ad){
throw _0x5968ad;

}function _0x13891c(_0x3da695,_0x3c8261,_0x34bc72,_0x554738){
var _0x4eeb06;
try{
_0x3da695&&_0x21f43c['isFunction'](_0x4eeb06=_0x3da695['promise'])?_0x4eeb06['call'](_0x3da695)['done'](_0x3c8261)['fail'](_0x34bc72):_0x3da695&&_0x21f43c['isFunction'](_0x4eeb06=_0x3da695['then'])?_0x4eeb06['call'](_0x3da695,_0x3c8261,_0x34bc72):_0x3c8261['apply'](void 0x0,[_0x3da695]['slice'](_0x554738));

}catch(_0x129807){
_0x34bc72['apply'](void 0x0,[_0x129807]);

}
}function _0x314d08(){
_0xab4274['removeEventListener']('DOMContentLoaded',_0x314d08),_0x5ecc1f['removeEventListener']('load',_0x314d08),_0x21f43c['ready']();

}function _0x10d177(){
this['expando']=_0x21f43c['expando']+_0x10d177['uid']++;

}function _0x440b02(_0x20fe88,_0x311abc,_0x5c3395){
var _0x2901d6;
if(void 0x0===_0x5c3395&&0x1===_0x20fe88['nodeType']){
if(_0x2901d6='data-'+_0x311abc['replace'](_0x3fdfee,'-$&')['toLowerCase'](),_0x5c3395=_0x20fe88['getAttribute'](_0x2901d6),'string'==typeof _0x5c3395){
try{
_0x5c3395='true'===_0x5c3395||'false'!==_0x5c3395&&('null'===_0x5c3395?null:_0x5c3395===+_0x5c3395+''?+_0x5c3395:_0x39d04c['test'](_0x5c3395)?JSON['parse'](_0x5c3395):_0x5c3395);

}catch(_0x56cebf){

}_0x13cad4['set'](_0x20fe88,_0x311abc,_0x5c3395);

}else _0x5c3395=void 0x0;

}return _0x5c3395;

}function _0x2a4861(_0x4668cb,_0x395250,_0x4d9af0,_0x3a2830){
var _0x44df9e,_0xbec99c=0x1,_0x2689dd=0x14,_0x4992e5=_0x3a2830?function(){
return _0x3a2830['cur']();

}:function(){
return _0x21f43c['css'](_0x4668cb,_0x395250,'');

},_0x17b34a=_0x4992e5(),_0x53bc78=_0x4d9af0&&_0x4d9af0[0x3]||(_0x21f43c['cssNumber'][_0x395250]?'':'px'),_0x590776=(_0x21f43c['cssNumber'][_0x395250]||'px'!==_0x53bc78&&+_0x17b34a)&&_0x2ee73c['exec'](_0x21f43c['css'](_0x4668cb,_0x395250));
if(_0x590776&&_0x590776[0x3]!==_0x53bc78){
_0x53bc78=_0x53bc78||_0x590776[0x3],_0x4d9af0=_0x4d9af0||[],_0x590776=+_0x17b34a||0x1;
do _0xbec99c=_0xbec99c||'.5',_0x590776/=_0xbec99c,_0x21f43c['style'](_0x4668cb,_0x395250,_0x590776+_0x53bc78);
while(_0xbec99c!==(_0xbec99c=_0x4992e5()/_0x17b34a)&&0x1!==_0xbec99c&&--_0x2689dd);

}return _0x4d9af0&&(_0x590776=+_0x590776||+_0x17b34a||0x0,_0x44df9e=_0x4d9af0[0x1]?_0x590776+(_0x4d9af0[0x1]+0x1)*_0x4d9af0[0x2]:+_0x4d9af0[0x2],_0x3a2830&&(_0x3a2830['unit']=_0x53bc78,_0x3a2830['start']=_0x590776,_0x3a2830['end']=_0x44df9e)),_0x44df9e;

}function _0x439e6e(_0x3d6de5,_0x5b93c6){
for(var _0x22ee60,_0x3e0851,_0x1c9c40=[],_0x41f8ee=0x0,_0x3d4975=_0x3d6de5['length'];
_0x41f8ee<_0x3d4975;
_0x41f8ee++)if(_0x3e0851=_0x3d6de5[_0x41f8ee],_0x3e0851['style']){
if(_0x22ee60=_0x3e0851['style']['display'],_0x5b93c6){
if('none'===_0x22ee60&&(_0x1c9c40[_0x41f8ee]=_0x1c61ec['get'](_0x3e0851,'display')||null,_0x1c9c40[_0x41f8ee]||(_0x3e0851['style']['display']='')),''===_0x3e0851['style']['display']&&_0x35801c(_0x3e0851)){
_0x22ee60=_0x1c9c40;
var _0x1614f8=_0x41f8ee,_0x1a9a20,_0x50b786=void 0x0;
_0x1a9a20=_0x3e0851['ownerDocument'];
var _0x429be3=_0x3e0851['nodeName'];
_0x1a9a20=(_0x3e0851=_0x509476[_0x429be3])?_0x3e0851:(_0x50b786=_0x1a9a20['body']['appendChild'](_0x1a9a20['createElement'](_0x429be3)),_0x3e0851=_0x21f43c['css'](_0x50b786,'display'),_0x50b786['parentNode']['removeChild'](_0x50b786),'none'===_0x3e0851&&(_0x3e0851='block'),_0x509476[_0x429be3]=_0x3e0851,_0x3e0851),_0x22ee60[_0x1614f8]=_0x1a9a20;

}
}else'none'!==_0x22ee60&&(_0x1c9c40[_0x41f8ee]='none',_0x1c61ec['set'](_0x3e0851,'display',_0x22ee60));

}for(_0x41f8ee=0x0;
_0x41f8ee<_0x3d4975;
_0x41f8ee++)null!=_0x1c9c40[_0x41f8ee]&&(_0x3d6de5[_0x41f8ee]['style']['display']=_0x1c9c40[_0x41f8ee]);
return _0x3d6de5;

}function _0x2ce93c(_0x16246e,_0x2fdf54){
var _0x3b5342;
return _0x3b5342='undefined'!=typeof _0x16246e['getElementsByTagName']?_0x16246e['getElementsByTagName'](_0x2fdf54||'*'):'undefined'!=typeof _0x16246e['querySelectorAll']?_0x16246e['querySelectorAll'](_0x2fdf54||'*'):[],void 0x0===_0x2fdf54||_0x2fdf54&&_0x3a57a5(_0x16246e,_0x2fdf54)?_0x21f43c['merge']([_0x16246e],_0x3b5342):_0x3b5342;

}function _0xede321(_0x4b0ae8,_0x4cfa21){
for(var _0x4d7f5e=0x0,_0xa44a5a=_0x4b0ae8['length'];
_0x4d7f5e<_0xa44a5a;
_0x4d7f5e++)_0x1c61ec['set'](_0x4b0ae8[_0x4d7f5e],'globalEval',!_0x4cfa21||_0x1c61ec['get'](_0x4cfa21[_0x4d7f5e],'globalEval'));

}function _0x5bdda1(_0x553397,_0x242147,_0x5036c1,_0x562b2e,_0x7a6a45){
for(var _0x3762df,_0x555318,_0x4d61c4,_0x36d8e6,_0x5a5685=_0x242147['createDocumentFragment'](),_0x3a5479=[],_0x5be159=0x0,_0x5894c6=_0x553397['length'];
_0x5be159<_0x5894c6;
_0x5be159++)if(_0x3762df=_0x553397[_0x5be159],_0x3762df||0x0===_0x3762df){
if('object'===_0x21f43c['type'](_0x3762df))_0x21f43c['merge'](_0x3a5479,_0x3762df['nodeType']?[_0x3762df]:_0x3762df);
else{
if(_0x146fb8['test'](_0x3762df)){
_0x555318=_0x555318||_0x5a5685['appendChild'](_0x242147['createElement']('div')),_0x4d61c4=(_0x2f47a2['exec'](_0x3762df)||['',''])[0x1]['toLowerCase'](),_0x4d61c4=_0x420aa5[_0x4d61c4]||_0x420aa5['_default'],_0x555318['innerHTML']=_0x4d61c4[0x1]+_0x21f43c['htmlPrefilter'](_0x3762df)+_0x4d61c4[0x2];
for(_0x4d61c4=_0x4d61c4[0x0];
_0x4d61c4--;
)_0x555318=_0x555318['lastChild'];
_0x21f43c['merge'](_0x3a5479,_0x555318['childNodes']),_0x555318=_0x5a5685['firstChild'],_0x555318['textContent']='';

}else _0x3a5479['push'](_0x242147['createTextNode'](_0x3762df));

}
}_0x5a5685['textContent']='';
for(_0x5be159=0x0;
_0x3762df=_0x3a5479[_0x5be159++];
)if(_0x562b2e&&-0x1<_0x21f43c['inArray'](_0x3762df,_0x562b2e))_0x7a6a45&&_0x7a6a45['push'](_0x3762df);
else{
if(_0x36d8e6=_0x21f43c['contains'](_0x3762df['ownerDocument'],_0x3762df),_0x555318=_0x2ce93c(_0x5a5685['appendChild'](_0x3762df),'script'),_0x36d8e6&&_0xede321(_0x555318),_0x5036c1){
for(_0x4d61c4=0x0;
_0x3762df=_0x555318[_0x4d61c4++];
)_0x3e351f['test'](_0x3762df['type']||'')&&_0x5036c1['push'](_0x3762df);

}
}return _0x5a5685;

}function _0x547201(){
return!0x0;

}function _0x155737(){
return!0x1;

}function _0x284591(){
try{
return _0xab4274['activeElement'];

}catch(_0x55383e){

}
}function _0x4e1270(_0xee8527,_0xb8746a,_0x54bdd0,_0x50cd68,_0xb5a3cc,_0x4f450e){
var _0x13c624,_0x4bd95e;
if('object'==typeof _0xb8746a){
'string'!=typeof _0x54bdd0&&(_0x50cd68=_0x50cd68||_0x54bdd0,_0x54bdd0=void 0x0);
for(_0x4bd95e in _0xb8746a)_0x4e1270(_0xee8527,_0x4bd95e,_0x54bdd0,_0x50cd68,_0xb8746a[_0x4bd95e],_0x4f450e);
return _0xee8527;

}if(null==_0x50cd68&&null==_0xb5a3cc?(_0xb5a3cc=_0x54bdd0,_0x50cd68=_0x54bdd0=void 0x0):null==_0xb5a3cc&&('string'==typeof _0x54bdd0?(_0xb5a3cc=_0x50cd68,_0x50cd68=void 0x0):(_0xb5a3cc=_0x50cd68,_0x50cd68=_0x54bdd0,_0x54bdd0=void 0x0)),!0x1===_0xb5a3cc)_0xb5a3cc=_0x155737;
else{
if(!_0xb5a3cc)return _0xee8527;

}return 0x1===_0x4f450e&&(_0x13c624=_0xb5a3cc,_0xb5a3cc=function(_0x57e990){
return _0x21f43c()['off'](_0x57e990),_0x13c624['apply'](this,arguments);

},_0xb5a3cc['guid']=_0x13c624['guid']||(_0x13c624['guid']=_0x21f43c['guid']++)),_0xee8527['each'](function(){
_0x21f43c['event']['add'](this,_0xb8746a,_0xb5a3cc,_0x50cd68,_0x54bdd0);

});

}function _0x40ec32(_0x492b7c,_0x5af4ad){
return _0x3a57a5(_0x492b7c,'table')&&_0x3a57a5(0xb!==_0x5af4ad['nodeType']?_0x5af4ad:_0x5af4ad['firstChild'],'tr')?_0x21f43c('>tbody',_0x492b7c)[0x0]||_0x492b7c:_0x492b7c;

}function _0x31e923(_0x30d42f){
return _0x30d42f['type']=(null!==_0x30d42f['getAttribute']('type'))+'/'+_0x30d42f['type'],_0x30d42f;

}function _0x263824(_0x5f40bc){
var _0x544168=_0x35624d['exec'](_0x5f40bc['type']);
return _0x544168?_0x5f40bc['type']=_0x544168[0x1]:_0x5f40bc['removeAttribute']('type'),_0x5f40bc;

}function _0x1e6574(_0x3c892b,_0x11c3b9){
var _0x42bb94,_0x5ad97c,_0x942ba8,_0x3d448f,_0x485e05,_0x578384;
if(0x1===_0x11c3b9['nodeType']){
if(_0x1c61ec['hasData'](_0x3c892b)&&(_0x42bb94=_0x1c61ec['access'](_0x3c892b),_0x5ad97c=_0x1c61ec['set'](_0x11c3b9,_0x42bb94),_0x578384=_0x42bb94['events']))for(_0x942ba8 in(delete _0x5ad97c['handle'],_0x5ad97c['events']={

},_0x578384)){
_0x42bb94=0x0;
for(_0x5ad97c=_0x578384[_0x942ba8]['length'];
_0x42bb94<_0x5ad97c;
_0x42bb94++)_0x21f43c['event']['add'](_0x11c3b9,_0x942ba8,_0x578384[_0x942ba8][_0x42bb94]);

}_0x13cad4['hasData'](_0x3c892b)&&(_0x3d448f=_0x13cad4['access'](_0x3c892b),_0x485e05=_0x21f43c['extend']({

},_0x3d448f),_0x13cad4['set'](_0x11c3b9,_0x485e05));

}
}function _0x791e3e(_0x2cac7b,_0x2de336,_0x22029b,_0x2dbecc){
_0x2de336=_0x2da096['apply']([],_0x2de336);
var _0x37053,_0x445e2d,_0x5ed5b2,_0x39d3ae,_0x523909=0x0,_0x1ad458=_0x2cac7b['length'],_0x4db256=_0x1ad458-0x1,_0x570f2c=_0x2de336[0x0],_0x532abb=_0x21f43c['isFunction'](_0x570f2c);
if(_0x532abb||0x1<_0x1ad458&&'string'==typeof _0x570f2c&&!_0x44c67f['checkClone']&&_0x3561c3['test'](_0x570f2c))return _0x2cac7b['each'](function(_0x3a2906){
var _0x222fa9=_0x2cac7b['eq'](_0x3a2906);
_0x532abb&&(_0x2de336[0x0]=_0x570f2c['call'](this,_0x3a2906,_0x222fa9['html']())),_0x791e3e(_0x222fa9,_0x2de336,_0x22029b,_0x2dbecc);

});
if(_0x1ad458&&(_0x37053=_0x5bdda1(_0x2de336,_0x2cac7b[0x0]['ownerDocument'],!0x1,_0x2cac7b,_0x2dbecc),_0x445e2d=_0x37053['firstChild'],0x1===_0x37053['childNodes']['length']&&(_0x37053=_0x445e2d),_0x445e2d||_0x2dbecc)){
_0x445e2d=_0x21f43c['map'](_0x2ce93c(_0x37053,'script'),_0x31e923);
for(_0x5ed5b2=_0x445e2d['length'];
_0x523909<_0x1ad458;
_0x523909++)_0x39d3ae=_0x37053,_0x523909!==_0x4db256&&(_0x39d3ae=_0x21f43c['clone'](_0x39d3ae,!0x0,!0x0),_0x5ed5b2&&_0x21f43c['merge'](_0x445e2d,_0x2ce93c(_0x39d3ae,'script'))),_0x22029b['call'](_0x2cac7b[_0x523909],_0x39d3ae,_0x523909);
if(_0x5ed5b2){
_0x37053=_0x445e2d[_0x445e2d['length']-0x1]['ownerDocument'],_0x21f43c['map'](_0x445e2d,_0x263824);
for(_0x523909=0x0;
_0x523909<_0x5ed5b2;
_0x523909++)_0x39d3ae=_0x445e2d[_0x523909],_0x3e351f['test'](_0x39d3ae['type']||'')&&!_0x1c61ec['access'](_0x39d3ae,'globalEval')&&_0x21f43c['contains'](_0x37053,_0x39d3ae)&&(_0x39d3ae['src']?_0x21f43c['_evalUrl']&&_0x21f43c['_evalUrl'](_0x39d3ae['src']):_0x126bf6(_0x39d3ae['textContent']['replace'](_0x1efae6,''),_0x37053));

}
}return _0x2cac7b;

}function _0x3f2b06(_0x5e1439,_0x490931,_0x491479){
for(var _0x43f8cc=_0x490931?_0x21f43c['filter'](_0x490931,_0x5e1439):_0x5e1439,_0x484687=0x0;
null!=(_0x490931=_0x43f8cc[_0x484687]);
_0x484687++)_0x491479||0x1!==_0x490931['nodeType']||_0x21f43c['cleanData'](_0x2ce93c(_0x490931)),_0x490931['parentNode']&&(_0x491479&&_0x21f43c['contains'](_0x490931['ownerDocument'],_0x490931)&&_0xede321(_0x2ce93c(_0x490931,'script')),_0x490931['parentNode']['removeChild'](_0x490931));
return _0x5e1439;

}function _0x1e97ab(_0x44605c,_0x2b1500,_0x502426){
var _0x1257c3,_0x258e6d,_0x15b43d,_0x13a2fc,_0x463c83=_0x44605c['style'];
return _0x502426=_0x502426||_0x547d40(_0x44605c),_0x502426&&(_0x13a2fc=_0x502426['getPropertyValue'](_0x2b1500)||_0x502426[_0x2b1500],''!==_0x13a2fc||_0x21f43c['contains'](_0x44605c['ownerDocument'],_0x44605c)||(_0x13a2fc=_0x21f43c['style'](_0x44605c,_0x2b1500)),!_0x44c67f['pixelMarginRight']()&&_0x593e1f['test'](_0x13a2fc)&&_0x32d28a['test'](_0x2b1500)&&(_0x1257c3=_0x463c83['width'],_0x258e6d=_0x463c83['minWidth'],_0x15b43d=_0x463c83['maxWidth'],_0x463c83['minWidth']=_0x463c83['maxWidth']=_0x463c83['width']=_0x13a2fc,_0x13a2fc=_0x502426['width'],_0x463c83['width']=_0x1257c3,_0x463c83['minWidth']=_0x258e6d,_0x463c83['maxWidth']=_0x15b43d)),void 0x0!==_0x13a2fc?_0x13a2fc+'':_0x13a2fc;

}function _0x5ea6f8(_0x112c3a,_0xd14304){
return{
'get':function(){
return _0x112c3a()?void delete this['get']:(this['get']=_0xd14304)['apply'](this,arguments);

}
};

}function _0x8cb66f(_0x4c326d){
var _0x3e74ef=_0x21f43c['cssProps'][_0x4c326d];
if(!_0x3e74ef){
var _0x3e74ef=_0x21f43c['cssProps'],_0x59cbf8;
_0x144639:if(_0x59cbf8=_0x4c326d,!(_0x59cbf8 in _0x454b00)){
for(var _0x56efee=_0x59cbf8[0x0]['toUpperCase']()+_0x59cbf8['slice'](0x1),_0x34742f=_0x434a97['length'];
_0x34742f--;
)if(_0x59cbf8=_0x434a97[_0x34742f]+_0x56efee,_0x59cbf8 in _0x454b00)break _0x144639;
_0x59cbf8=void 0x0;

}_0x3e74ef=_0x3e74ef[_0x4c326d]=_0x59cbf8||_0x4c326d;

}return _0x3e74ef;

}function _0x4c6489(_0x2944a2,_0xb7c325,_0x4d717a){
return(_0x2944a2=_0x2ee73c['exec'](_0xb7c325))?Math['max'](0x0,_0x2944a2[0x2]-(_0x4d717a||0x0))+(_0x2944a2[0x3]||'px'):_0xb7c325;

}function _0x40a8ba(_0x97220f,_0x446a20,_0x2e88a3,_0x17ca0c,_0x8db969){
var _0x4b190e=0x0;
for(_0x446a20=_0x2e88a3===(_0x17ca0c?'border':'content')?0x4:'width'===_0x446a20?0x1:0x0;
0x4>_0x446a20;
_0x446a20+=0x2)'margin'===_0x2e88a3&&(_0x4b190e+=_0x21f43c['css'](_0x97220f,_0x2e88a3+_0x5031cf[_0x446a20],!0x0,_0x8db969)),_0x17ca0c?('content'===_0x2e88a3&&(_0x4b190e-=_0x21f43c['css'](_0x97220f,'padding'+_0x5031cf[_0x446a20],!0x0,_0x8db969)),'margin'!==_0x2e88a3&&(_0x4b190e-=_0x21f43c['css'](_0x97220f,'border'+_0x5031cf[_0x446a20]+'Width',!0x0,_0x8db969))):(_0x4b190e+=_0x21f43c['css'](_0x97220f,'padding'+_0x5031cf[_0x446a20],!0x0,_0x8db969),'padding'!==_0x2e88a3&&(_0x4b190e+=_0x21f43c['css'](_0x97220f,'border'+_0x5031cf[_0x446a20]+'Width',!0x0,_0x8db969)));
return _0x4b190e;

}function _0x1d966d(_0x4d1c70,_0x2af708,_0x551c6c){
var _0x200ebe,_0x1a3d90=_0x547d40(_0x4d1c70),_0x469c3c=_0x1e97ab(_0x4d1c70,_0x2af708,_0x1a3d90),_0x44e5a0='border-box'===_0x21f43c['css'](_0x4d1c70,'boxSizing',!0x1,_0x1a3d90);
return _0x593e1f['test'](_0x469c3c)?_0x469c3c:(_0x200ebe=_0x44e5a0&&(_0x44c67f['boxSizingReliable']()||_0x469c3c===_0x4d1c70['style'][_0x2af708]),'auto'===_0x469c3c&&(_0x469c3c=_0x4d1c70['offset'+_0x2af708[0x0]['toUpperCase']()+_0x2af708['slice'](0x1)]),_0x469c3c=parseFloat(_0x469c3c)||0x0,_0x469c3c+_0x40a8ba(_0x4d1c70,_0x2af708,_0x551c6c||(_0x44e5a0?'border':'content'),_0x200ebe,_0x1a3d90)+'px');

}function _0x2c3d41(_0x5a147a,_0x23308d,_0x48080e,_0x2b7097,_0x3701c9){
return new _0x2c3d41['prototype']['init'](_0x5a147a,_0x23308d,_0x48080e,_0x2b7097,_0x3701c9);

}function _0x23b558(){
_0x33d7ef&&(!0x1===_0xab4274['hidden']&&_0x5ecc1f['requestAnimationFrame']?_0x5ecc1f['requestAnimationFrame'](_0x23b558):_0x5ecc1f['setTimeout'](_0x23b558,_0x21f43c['fx']['interval']),_0x21f43c['fx']['tick']());

}function _0x586117(){
return _0x5ecc1f['setTimeout'](function(){
_0x37492f=void 0x0;

}),_0x37492f=_0x21f43c['now']();

}function _0x40ee09(_0x2b92b2,_0x8f8b12){
var _0x38d268,_0x518742=0x0,_0x21d023={
'height':_0x2b92b2
};
for(_0x8f8b12=_0x8f8b12?0x1:0x0;
0x4>_0x518742;
_0x518742+=0x2-_0x8f8b12)_0x38d268=_0x5031cf[_0x518742],_0x21d023['margin'+_0x38d268]=_0x21d023['padding'+_0x38d268]=_0x2b92b2;
return _0x8f8b12&&(_0x21d023['opacity']=_0x21d023['width']=_0x2b92b2),_0x21d023;

}function _0x575bfd(_0x45f7d0,_0x3acfa7,_0x37997c){
for(var _0x2ee650,_0x37926d=(_0x71c655['tweeners'][_0x3acfa7]||[])['concat'](_0x71c655['tweeners']['*']),_0x494734=0x0,_0x4cc0ee=_0x37926d['length'];
_0x494734<_0x4cc0ee;
_0x494734++)if(_0x2ee650=_0x37926d[_0x494734]['call'](_0x37997c,_0x3acfa7,_0x45f7d0))return _0x2ee650;

}function _0x71c655(_0x3bc769,_0x3a9f40,_0x5c87ef){
var _0x3f7d19,_0x14ff0b,_0x1ddf55=0x0,_0x2f2b71=_0x71c655['prefilters']['length'],_0x4b315c=_0x21f43c['Deferred']()['always'](function(){
delete _0x5e9913['elem'];

}),_0x5e9913=function(){
if(_0x14ff0b)return!0x1;
for(var _0x1451d3=_0x37492f||_0x586117(),_0x1451d3=Math['max'](0x0,_0x529e27['startTime']+_0x529e27['duration']-_0x1451d3),_0x2be61b=0x1-(_0x1451d3/_0x529e27['duration']||0x0),_0x407562=0x0,_0x1d9d8c=_0x529e27['tweens']['length'];
_0x407562<_0x1d9d8c;
_0x407562++)_0x529e27['tweens'][_0x407562]['run'](_0x2be61b);
return _0x4b315c['notifyWith'](_0x3bc769,[_0x529e27,_0x2be61b,_0x1451d3]),0x1>_0x2be61b&&_0x1d9d8c?_0x1451d3:(_0x1d9d8c||_0x4b315c['notifyWith'](_0x3bc769,[_0x529e27,0x1,0x0]),_0x4b315c['resolveWith'](_0x3bc769,[_0x529e27]),!0x1);

},_0x529e27=_0x4b315c['promise']({
'elem':_0x3bc769,'props':_0x21f43c['extend']({

},_0x3a9f40),'opts':_0x21f43c['extend'](!0x0,{
'specialEasing':{

},'easing':_0x21f43c['easing']['_default']
},_0x5c87ef),'originalProperties':_0x3a9f40,'originalOptions':_0x5c87ef,'startTime':_0x37492f||_0x586117(),'duration':_0x5c87ef['duration'],'tweens':[],'createTween':function(_0x748b6e,_0x54060b){
var _0x2a487e=_0x21f43c['Tween'](_0x3bc769,_0x529e27['opts'],_0x748b6e,_0x54060b,_0x529e27['opts']['specialEasing'][_0x748b6e]||_0x529e27['opts']['easing']);
return _0x529e27['tweens']['push'](_0x2a487e),_0x2a487e;

},'stop':function(_0x9570f6){
var _0x10dc9c=0x0,_0x31646d=_0x9570f6?_0x529e27['tweens']['length']:0x0;
if(_0x14ff0b)return this;
for(_0x14ff0b=!0x0;
_0x10dc9c<_0x31646d;
_0x10dc9c++)_0x529e27['tweens'][_0x10dc9c]['run'](0x1);
return _0x9570f6?(_0x4b315c['notifyWith'](_0x3bc769,[_0x529e27,0x1,0x0]),_0x4b315c['resolveWith'](_0x3bc769,[_0x529e27,_0x9570f6])):_0x4b315c['rejectWith'](_0x3bc769,[_0x529e27,_0x9570f6]),this;

}
});
_0x3a9f40=_0x529e27['props'],_0x5c87ef=_0x529e27['opts']['specialEasing'];
var _0x2aedbe,_0x42860b,_0x3c7622,_0x482551;
for(_0x3f7d19 in _0x3a9f40)if(_0x2aedbe=_0x21f43c['camelCase'](_0x3f7d19),_0x42860b=_0x5c87ef[_0x2aedbe],_0x3c7622=_0x3a9f40[_0x3f7d19],Array['isArray'](_0x3c7622)&&(_0x42860b=_0x3c7622[0x1],_0x3c7622=_0x3a9f40[_0x3f7d19]=_0x3c7622[0x0]),_0x3f7d19!==_0x2aedbe&&(_0x3a9f40[_0x2aedbe]=_0x3c7622,delete _0x3a9f40[_0x3f7d19]),_0x482551=_0x21f43c['cssHooks'][_0x2aedbe],_0x482551&&'expand'in _0x482551){
for(_0x3f7d19 in(_0x3c7622=_0x482551['expand'](_0x3c7622),delete _0x3a9f40[_0x2aedbe],_0x3c7622))_0x3f7d19 in _0x3a9f40||(_0x3a9f40[_0x3f7d19]=_0x3c7622[_0x3f7d19],_0x5c87ef[_0x3f7d19]=_0x42860b);

}else _0x5c87ef[_0x2aedbe]=_0x42860b;
for(;
_0x1ddf55<_0x2f2b71;
_0x1ddf55++)if(_0x3f7d19=_0x71c655['prefilters'][_0x1ddf55]['call'](_0x529e27,_0x3bc769,_0x3a9f40,_0x529e27['opts']))return _0x21f43c['isFunction'](_0x3f7d19['stop'])&&(_0x21f43c['_queueHooks'](_0x529e27['elem'],_0x529e27['opts']['queue'])['stop']=_0x21f43c['proxy'](_0x3f7d19['stop'],_0x3f7d19)),_0x3f7d19;
return _0x21f43c['map'](_0x3a9f40,_0x575bfd,_0x529e27),_0x21f43c['isFunction'](_0x529e27['opts']['start'])&&_0x529e27['opts']['start']['call'](_0x3bc769,_0x529e27),_0x529e27['progress'](_0x529e27['opts']['progress'])['done'](_0x529e27['opts']['done'],_0x529e27['opts']['complete'])['fail'](_0x529e27['opts']['fail'])['always'](_0x529e27['opts']['always']),_0x21f43c['fx']['timer'](_0x21f43c['extend'](_0x5e9913,{
'elem':_0x3bc769,'anim':_0x529e27,'queue':_0x529e27['opts']['queue']
})),_0x529e27;

}function _0x365b24(_0x2896d2){
return(_0x2896d2['match'](_0x40cecd)||[])['join']('\x20');

}function _0x6534cb(_0x276184){
return _0x276184['getAttribute']&&_0x276184['getAttribute']('class')||'';

}function _0x507781(_0x41cdfe,_0x3bc7dc,_0x155b8e,_0x2cb6b7){
var _0xb5b822;
if(Array['isArray'](_0x3bc7dc))_0x21f43c['each'](_0x3bc7dc,function(_0x1e0a31,_0x5a934c){
_0x155b8e||_0x13d652['test'](_0x41cdfe)?_0x2cb6b7(_0x41cdfe,_0x5a934c):_0x507781(_0x41cdfe+'['+('object'==typeof _0x5a934c&&null!=_0x5a934c?_0x1e0a31:'')+']',_0x5a934c,_0x155b8e,_0x2cb6b7);

});
else{
if(_0x155b8e||'object'!==_0x21f43c['type'](_0x3bc7dc))_0x2cb6b7(_0x41cdfe,_0x3bc7dc);
else{
for(_0xb5b822 in _0x3bc7dc)_0x507781(_0x41cdfe+'['+_0xb5b822+']',_0x3bc7dc[_0xb5b822],_0x155b8e,_0x2cb6b7);

}
}
}function _0x24c9fc(_0x236b79){
return function(_0x485aaf,_0x48f613){
'string'!=typeof _0x485aaf&&(_0x48f613=_0x485aaf,_0x485aaf='*');
var _0x4a1337,_0x45552f=0x0,_0x4ee372=_0x485aaf['toLowerCase']()['match'](_0x40cecd)||[];
if(_0x21f43c['isFunction'](_0x48f613)){
for(;
_0x4a1337=_0x4ee372[_0x45552f++];
)'+'===_0x4a1337[0x0]?(_0x4a1337=_0x4a1337['slice'](0x1)||'*',(_0x236b79[_0x4a1337]=_0x236b79[_0x4a1337]||[])['unshift'](_0x48f613)):(_0x236b79[_0x4a1337]=_0x236b79[_0x4a1337]||[])['push'](_0x48f613);

}
};

}function _0x5902f9(_0x3bade8,_0x5291f4,_0x35ef84,_0x841f85){
function _0x1f5872(_0x2e1047){
var _0x289b2c;
return _0x421b2d[_0x2e1047]=!0x0,_0x21f43c['each'](_0x3bade8[_0x2e1047]||[],function(_0x1e6dd3,_0x2b8ee1){
var _0x2f9347=_0x2b8ee1(_0x5291f4,_0x35ef84,_0x841f85);
return'string'!=typeof _0x2f9347||_0x3832c4||_0x421b2d[_0x2f9347]?_0x3832c4?!(_0x289b2c=_0x2f9347):void 0x0:(_0x5291f4['dataTypes']['unshift'](_0x2f9347),_0x1f5872(_0x2f9347),!0x1);

}),_0x289b2c;

}var _0x421b2d={

},_0x3832c4=_0x3bade8===_0x5c5fcd;
return _0x1f5872(_0x5291f4['dataTypes'][0x0])||!_0x421b2d['*']&&_0x1f5872('*');

}function _0x3acdec(_0x5887a6,_0x977506){
var _0x2d1630,_0x4f8ad1,_0x4913a3=_0x21f43c['ajaxSettings']['flatOptions']||{

};
for(_0x2d1630 in _0x977506)void 0x0!==_0x977506[_0x2d1630]&&((_0x4913a3[_0x2d1630]?_0x5887a6:_0x4f8ad1||(_0x4f8ad1={

}))[_0x2d1630]=_0x977506[_0x2d1630]);
return _0x4f8ad1&&_0x21f43c['extend'](!0x0,_0x5887a6,_0x4f8ad1),_0x5887a6;

}var _0x382a73=[],_0xab4274=_0x5ecc1f['document'],_0x25f4f4=Object['getPrototypeOf'],_0x28d34b=_0x382a73['slice'],_0x2da096=_0x382a73['concat'],_0x5771cb=_0x382a73['push'],_0x57e3f2=_0x382a73['indexOf'],_0x456902={

},_0x231811=_0x456902['toString'],_0x49fb56=_0x456902['hasOwnProperty'],_0x5695bd=_0x49fb56['toString'],_0x3af3c4=_0x5695bd['call'](Object),_0x44c67f={

},_0x21f43c=function(_0x1f8dda,_0x598076){
return new _0x21f43c['fn']['init'](_0x1f8dda,_0x598076);

},_0x21ac84=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x1ee674=/^-ms-/,_0x220281=/-([a-z])/g,_0x5080ae=function(_0x36fee5,_0x3c098d){
return _0x3c098d['toUpperCase']();

};
_0x21f43c['fn']=_0x21f43c['prototype']={
'jquery':'3.2.1','constructor':_0x21f43c,'length':0x0,'toArray':function(){
return _0x28d34b['call'](this);

},'get':function(_0x58dff2){
return null==_0x58dff2?_0x28d34b['call'](this):0x0>_0x58dff2?this[_0x58dff2+this['length']]:this[_0x58dff2];

},'pushStack':function(_0x244eff){
return _0x244eff=_0x21f43c['merge'](this['constructor'](),_0x244eff),(_0x244eff['prevObject']=this,_0x244eff);

},'each':function(_0x2bee18){
return _0x21f43c['each'](this,_0x2bee18);

},'map':function(_0x23a506){
return this['pushStack'](_0x21f43c['map'](this,function(_0x1515b7,_0x472169){
return _0x23a506['call'](_0x1515b7,_0x472169,_0x1515b7);

}));

},'slice':function(){
return this['pushStack'](_0x28d34b['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x34c1f3){
var _0xae92a3=this['length'];
return _0x34c1f3=+_0x34c1f3+(0x0>_0x34c1f3?_0xae92a3:0x0),this['pushStack'](0x0<=_0x34c1f3&&_0x34c1f3<_0xae92a3?[this[_0x34c1f3]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x5771cb,'sort':_0x382a73['sort'],'splice':_0x382a73['splice']
},_0x21f43c['extend']=_0x21f43c['fn']['extend']=function(){
var _0x5b616c,_0x4d5a62,_0x499bac,_0x2803f0,_0x54f453,_0x3836c4,_0xd3d21=arguments[0x0]||{

},_0x42bcd0=0x1,_0x549776=arguments['length'],_0xfc2654=!0x1;
'boolean'==typeof _0xd3d21&&(_0xfc2654=_0xd3d21,_0xd3d21=arguments[_0x42bcd0]||{

},_0x42bcd0++),'object'==typeof _0xd3d21||_0x21f43c['isFunction'](_0xd3d21)||(_0xd3d21={

});
for(_0x42bcd0===_0x549776&&(_0xd3d21=this,_0x42bcd0--);
_0x42bcd0<_0x549776;
_0x42bcd0++)if(null!=(_0x5b616c=arguments[_0x42bcd0])){
for(_0x4d5a62 in _0x5b616c)_0x499bac=_0xd3d21[_0x4d5a62],_0x2803f0=_0x5b616c[_0x4d5a62],_0xd3d21!==_0x2803f0&&(_0xfc2654&&_0x2803f0&&(_0x21f43c['isPlainObject'](_0x2803f0)||(_0x54f453=Array['isArray'](_0x2803f0)))?(_0x54f453?(_0x54f453=!0x1,_0x3836c4=_0x499bac&&Array['isArray'](_0x499bac)?_0x499bac:[]):_0x3836c4=_0x499bac&&_0x21f43c['isPlainObject'](_0x499bac)?_0x499bac:{

},_0xd3d21[_0x4d5a62]=_0x21f43c['extend'](_0xfc2654,_0x3836c4,_0x2803f0)):void 0x0!==_0x2803f0&&(_0xd3d21[_0x4d5a62]=_0x2803f0));

}return _0xd3d21;

},_0x21f43c['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x13699e){
throw Error(_0x13699e);

},'noop':function(){

},'isFunction':function(_0x1f264f){
return'function'===_0x21f43c['type'](_0x1f264f);

},'isWindow':function(_0x1380ae){
return null!=_0x1380ae&&_0x1380ae===_0x1380ae['window'];

},'isNumeric':function(_0x4decf0){
var _0x50552b=_0x21f43c['type'](_0x4decf0);
return('number'===_0x50552b||'string'===_0x50552b)&&!isNaN(_0x4decf0-parseFloat(_0x4decf0));

},'isPlainObject':function(_0x46e74f){
var _0x494cc4,_0x5642bf;
return!(!_0x46e74f||'[object\x20Object]'!==_0x231811['call'](_0x46e74f))&&(!(_0x494cc4=_0x25f4f4(_0x46e74f))||(_0x5642bf=_0x49fb56['call'](_0x494cc4,'constructor')&&_0x494cc4['constructor'],'function'==typeof _0x5642bf&&_0x5695bd['call'](_0x5642bf)===_0x3af3c4));

},'isEmptyObject':function(_0x15ff25){
for(var _0x2a8068 in _0x15ff25)return!0x1;
return!0x0;

},'type':function(_0x4aeacf){
return null==_0x4aeacf?_0x4aeacf+'':'object'==typeof _0x4aeacf||'function'==typeof _0x4aeacf?_0x456902[_0x231811['call'](_0x4aeacf)]||'object':typeof _0x4aeacf;

},'globalEval':function(_0x558554){
_0x126bf6(_0x558554);

},'camelCase':function(_0x52fc67){
return _0x52fc67['replace'](_0x1ee674,'ms-')['replace'](_0x220281,_0x5080ae);

},'each':function(_0x19f763,_0x54069f){
var _0x3b8c2c,_0x513fa2=0x0;
if(_0xc56826(_0x19f763)){
for(_0x3b8c2c=_0x19f763['length'];
_0x513fa2<_0x3b8c2c&&!0x1!==_0x54069f['call'](_0x19f763[_0x513fa2],_0x513fa2,_0x19f763[_0x513fa2]);
_0x513fa2++);

}else{
for(_0x513fa2 in _0x19f763)if(!0x1===_0x54069f['call'](_0x19f763[_0x513fa2],_0x513fa2,_0x19f763[_0x513fa2]))break;

}return _0x19f763;

},'trim':function(_0x5ef52c){
return null==_0x5ef52c?'':(_0x5ef52c+'')['replace'](_0x21ac84,'');

},'makeArray':function(_0x329c58,_0x3eb939){
var _0x1b6c43=_0x3eb939||[];
return null!=_0x329c58&&(_0xc56826(Object(_0x329c58))?_0x21f43c['merge'](_0x1b6c43,'string'==typeof _0x329c58?[_0x329c58]:_0x329c58):_0x5771cb['call'](_0x1b6c43,_0x329c58)),_0x1b6c43;

},'inArray':function(_0x39656e,_0x1d640a,_0x32752e){
return null==_0x1d640a?-0x1:_0x57e3f2['call'](_0x1d640a,_0x39656e,_0x32752e);

},'merge':function(_0x256bd0,_0x5a522f){
for(var _0x52388a=+_0x5a522f['length'],_0x25f5b3=0x0,_0x208572=_0x256bd0['length'];
_0x25f5b3<_0x52388a;
_0x25f5b3++)_0x256bd0[_0x208572++]=_0x5a522f[_0x25f5b3];
return _0x256bd0['length']=_0x208572,_0x256bd0;

},'grep':function(_0x3198e8,_0x9f53e8,_0x43e965){
for(var _0x19cb62=[],_0x344bb2=0x0,_0x317182=_0x3198e8['length'],_0x165370=!_0x43e965;
_0x344bb2<_0x317182;
_0x344bb2++)_0x43e965=!_0x9f53e8(_0x3198e8[_0x344bb2],_0x344bb2),_0x43e965!==_0x165370&&_0x19cb62['push'](_0x3198e8[_0x344bb2]);
return _0x19cb62;

},'map':function(_0x32ec11,_0x14c895,_0x1a4f78){
var _0x263cfd,_0x8590e3,_0x430e19=0x0,_0x16c802=[];
if(_0xc56826(_0x32ec11)){
for(_0x263cfd=_0x32ec11['length'];
_0x430e19<_0x263cfd;
_0x430e19++)_0x8590e3=_0x14c895(_0x32ec11[_0x430e19],_0x430e19,_0x1a4f78),null!=_0x8590e3&&_0x16c802['push'](_0x8590e3);

}else{
for(_0x430e19 in _0x32ec11)_0x8590e3=_0x14c895(_0x32ec11[_0x430e19],_0x430e19,_0x1a4f78),null!=_0x8590e3&&_0x16c802['push'](_0x8590e3);

}return _0x2da096['apply']([],_0x16c802);

},'guid':0x1,'proxy':function(_0x576a36,_0x35052f){
var _0x44e828,_0x1517df,_0x10b2b4;
if('string'==typeof _0x35052f&&(_0x44e828=_0x576a36[_0x35052f],_0x35052f=_0x576a36,_0x576a36=_0x44e828),_0x21f43c['isFunction'](_0x576a36))return _0x1517df=_0x28d34b['call'](arguments,0x2),_0x10b2b4=function(){
return _0x576a36['apply'](_0x35052f||this,_0x1517df['concat'](_0x28d34b['call'](arguments)));

},_0x10b2b4['guid']=_0x576a36['guid']=_0x576a36['guid']||_0x21f43c['guid']++,_0x10b2b4;

},'now':Date['now'],'support':_0x44c67f
}),'function'==typeof Symbol&&(_0x21f43c['fn'][Symbol['iterator']]=_0x382a73[Symbol['iterator']]),_0x21f43c['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x5e325d,_0x77c497){
_0x456902['[object\x20'+_0x77c497+']']=_0x77c497['toLowerCase']();

});
var _0x49ff16,_0x3f16ca=_0x5ecc1f,_0x5ecd5c=function(_0x69e2a1,_0x515579,_0x327b10,_0x3389a1){
var _0x18dd4c,_0x5cfef3,_0x37e538,_0x4943db,_0x4f9dcc,_0x1e4396=_0x515579&&_0x515579['ownerDocument'],_0xe3deb7=_0x515579?_0x515579['nodeType']:0x9;
if(_0x327b10=_0x327b10||[],'string'!=typeof _0x69e2a1||!_0x69e2a1||0x1!==_0xe3deb7&&0x9!==_0xe3deb7&&0xb!==_0xe3deb7)return _0x327b10;
if(!_0x3389a1&&((_0x515579?_0x515579['ownerDocument']||_0x515579:_0x1cd3e4)!==_0x166441&&_0x3e8ceb(_0x515579),_0x515579=_0x515579||_0x166441,_0x5a3a22)){
if(0xb!==_0xe3deb7&&(_0x4943db=_0x4d00ef['exec'](_0x69e2a1))){
if(_0x18dd4c=_0x4943db[0x1]){
if(0x9===_0xe3deb7){
if(!(_0x5cfef3=_0x515579['getElementById'](_0x18dd4c)))return _0x327b10;
if(_0x5cfef3['id']===_0x18dd4c)return _0x327b10['push'](_0x5cfef3),_0x327b10;

}else{
if(_0x1e4396&&(_0x5cfef3=_0x1e4396['getElementById'](_0x18dd4c))&&_0x3c988d(_0x515579,_0x5cfef3)&&_0x5cfef3['id']===_0x18dd4c)return _0x327b10['push'](_0x5cfef3),_0x327b10;

}
}else{
if(_0x4943db[0x2])return _0x51ba31['apply'](_0x327b10,_0x515579['getElementsByTagName'](_0x69e2a1)),_0x327b10;
if((_0x18dd4c=_0x4943db[0x3])&&_0x211381['getElementsByClassName']&&_0x515579['getElementsByClassName'])return _0x51ba31['apply'](_0x327b10,_0x515579['getElementsByClassName'](_0x18dd4c)),_0x327b10;

}
}if(_0x211381['qsa']&&!_0x1da5ef[_0x69e2a1+'\x20']&&(!_0x4823c0||!_0x4823c0['test'](_0x69e2a1))){
if(0x1!==_0xe3deb7)_0x1e4396=_0x515579,_0x4f9dcc=_0x69e2a1;
else{
if('object'!==_0x515579['nodeName']['toLowerCase']()){
(_0x37e538=_0x515579['getAttribute']('id'))?_0x37e538=_0x37e538['replace'](_0x16751f,_0x43e070):_0x515579['setAttribute']('id',_0x37e538=_0x3497fa),_0x5cfef3=_0x58252f(_0x69e2a1);
for(_0x18dd4c=_0x5cfef3['length'];
_0x18dd4c--;
)_0x5cfef3[_0x18dd4c]='#'+_0x37e538+'\x20'+_0x30259(_0x5cfef3[_0x18dd4c]);
_0x4f9dcc=_0x5cfef3['join'](','),_0x1e4396=_0x202569['test'](_0x69e2a1)&&_0x288d18(_0x515579['parentNode'])||_0x515579;

}
}if(_0x4f9dcc)try{
return _0x51ba31['apply'](_0x327b10,_0x1e4396['querySelectorAll'](_0x4f9dcc)),_0x327b10;

}catch(_0x3e3688){

}finally{
_0x37e538===_0x3497fa&&_0x515579['removeAttribute']('id');

}
}
}return _0x46c992(_0x69e2a1['replace'](_0x322173,'$1'),_0x515579,_0x327b10,_0x3389a1);

},_0x4f7216=function(){
function _0x214f1e(_0x89bd98,_0x151801){
return _0x25726d['push'](_0x89bd98+'\x20')>_0x5ef3f2['cacheLength']&&delete _0x214f1e[_0x25726d['shift']()],_0x214f1e[_0x89bd98+'\x20']=_0x151801;

}var _0x25726d=[];
return _0x214f1e;

},_0x101eb6=function(_0x3d397d){
return _0x3d397d[_0x3497fa]=!0x0,_0x3d397d;

},_0x5c4d25=function(_0x3c5c35){
var _0x51f1f6=_0x166441['createElement']('fieldset');
try{
return!!_0x3c5c35(_0x51f1f6);

}catch(_0x24d321){
return!0x1;

}finally{
_0x51f1f6['parentNode']&&_0x51f1f6['parentNode']['removeChild'](_0x51f1f6);

}
},_0x4190ca=function(_0x3e145b,_0x19e935){
for(var _0x4687ac=_0x3e145b['split']('|'),_0x2b54e8=_0x4687ac['length'];
_0x2b54e8--;
)_0x5ef3f2['attrHandle'][_0x4687ac[_0x2b54e8]]=_0x19e935;

},_0x4272a7=function(_0x252baa,_0x561785){
var _0x259952=_0x561785&&_0x252baa,_0x5cac39=_0x259952&&0x1===_0x252baa['nodeType']&&0x1===_0x561785['nodeType']&&_0x252baa['sourceIndex']-_0x561785['sourceIndex'];
if(_0x5cac39)return _0x5cac39;
if(_0x259952){
for(;
_0x259952=_0x259952['nextSibling'];
)if(_0x259952===_0x561785)return-0x1;

}return _0x252baa?0x1:-0x1;

},_0x346561=function(_0x570425){
return function(_0x2bb0b4){
return'input'===_0x2bb0b4['nodeName']['toLowerCase']()&&_0x2bb0b4['type']===_0x570425;

};

},_0x406ca6=function(_0x43d6f7){
return function(_0x12caca){
var _0x351d30=_0x12caca['nodeName']['toLowerCase']();
return('input'===_0x351d30||'button'===_0x351d30)&&_0x12caca['type']===_0x43d6f7;

};

},_0x51420c=function(_0x39e39e){
return function(_0x1ebfbd){
return'form'in _0x1ebfbd?_0x1ebfbd['parentNode']&&!0x1===_0x1ebfbd['disabled']?'label'in _0x1ebfbd?'label'in _0x1ebfbd['parentNode']?_0x1ebfbd['parentNode']['disabled']===_0x39e39e:_0x1ebfbd['disabled']===_0x39e39e:_0x1ebfbd['isDisabled']===_0x39e39e||_0x1ebfbd['isDisabled']!==!_0x39e39e&&_0x272138(_0x1ebfbd)===_0x39e39e:_0x1ebfbd['disabled']===_0x39e39e:'label'in _0x1ebfbd&&_0x1ebfbd['disabled']===_0x39e39e;

};

},_0x49c2c2=function(_0xa36c51){
return _0x101eb6(function(_0x181627){
return _0x181627=+_0x181627,_0x101eb6(function(_0xb2c7ec,_0x4cf717){
for(var _0xc8b8c0,_0x2d150b=_0xa36c51([],_0xb2c7ec['length'],_0x181627),_0x11b515=_0x2d150b['length'];
_0x11b515--;
)_0xb2c7ec[_0xc8b8c0=_0x2d150b[_0x11b515]]&&(_0xb2c7ec[_0xc8b8c0]=!(_0x4cf717[_0xc8b8c0]=_0xb2c7ec[_0xc8b8c0]));

});

});

},_0x288d18=function(_0x5d019d){
return _0x5d019d&&'undefined'!=typeof _0x5d019d['getElementsByTagName']&&_0x5d019d;

},_0x489381=function(){

},_0x30259=function(_0x248cb9){
for(var _0x31187a=0x0,_0x1a2800=_0x248cb9['length'],_0x155166='';
_0x31187a<_0x1a2800;
_0x31187a++)_0x155166+=_0x248cb9[_0x31187a]['value'];
return _0x155166;

},_0x577e4a=function(_0x43e86c,_0x19dc93,_0xd0b6c1){
var _0x387d93=_0x19dc93['dir'],_0x3d54b0=_0x19dc93['next'],_0x563e90=_0x3d54b0||_0x387d93,_0x4f3690=_0xd0b6c1&&'parentNode'===_0x563e90,_0x36c42c=_0x3c4af5++;
return _0x19dc93['first']?function(_0x5a4c0d,_0x320350,_0x26dc8a){
for(;
_0x5a4c0d=_0x5a4c0d[_0x387d93];
)if(0x1===_0x5a4c0d['nodeType']||_0x4f3690)return _0x43e86c(_0x5a4c0d,_0x320350,_0x26dc8a);
return!0x1;

}:function(_0x16dc2c,_0x24d4f3,_0x935153){
var _0x277ebb,_0x47b854,_0x24be9d,_0x4ba1d8=[_0x59726f,_0x36c42c];
if(_0x935153)for(;
_0x16dc2c=_0x16dc2c[_0x387d93];
){
if((0x1===_0x16dc2c['nodeType']||_0x4f3690)&&_0x43e86c(_0x16dc2c,_0x24d4f3,_0x935153))return!0x0;

}else{
for(;
_0x16dc2c=_0x16dc2c[_0x387d93];
)if(0x1===_0x16dc2c['nodeType']||_0x4f3690){
if(_0x24be9d=_0x16dc2c[_0x3497fa]||(_0x16dc2c[_0x3497fa]={

}),_0x47b854=_0x24be9d[_0x16dc2c['uniqueID']]||(_0x24be9d[_0x16dc2c['uniqueID']]={

}),_0x3d54b0&&_0x3d54b0===_0x16dc2c['nodeName']['toLowerCase']())_0x16dc2c=_0x16dc2c[_0x387d93]||_0x16dc2c;
else{
if((_0x277ebb=_0x47b854[_0x563e90])&&_0x277ebb[0x0]===_0x59726f&&_0x277ebb[0x1]===_0x36c42c)return _0x4ba1d8[0x2]=_0x277ebb[0x2];
if(_0x47b854[_0x563e90]=_0x4ba1d8,_0x4ba1d8[0x2]=_0x43e86c(_0x16dc2c,_0x24d4f3,_0x935153))return!0x0;

}
}
}return!0x1;

};

},_0x4205bb=function(_0x2c8a05){
return 0x1<_0x2c8a05['length']?function(_0x204739,_0x1603a4,_0x2c45ee){
for(var _0xd8fe59=_0x2c8a05['length'];
_0xd8fe59--;
)if(!_0x2c8a05[_0xd8fe59](_0x204739,_0x1603a4,_0x2c45ee))return!0x1;
return!0x0;

}:_0x2c8a05[0x0];

},_0x18eb2b=function(_0x5d8a09,_0x332f81,_0x3a1da7,_0x3aa687,_0x1c291d){
for(var _0x5650bf,_0x2311c3=[],_0x2311c9=0x0,_0x3d0fcc=_0x5d8a09['length'],_0x36f1be=null!=_0x332f81;
_0x2311c9<_0x3d0fcc;
_0x2311c9++)(_0x5650bf=_0x5d8a09[_0x2311c9])&&(_0x3a1da7&&!_0x3a1da7(_0x5650bf,_0x3aa687,_0x1c291d)||(_0x2311c3['push'](_0x5650bf),_0x36f1be&&_0x332f81['push'](_0x2311c9)));
return _0x2311c3;

},_0x55b54b=function(_0x24a518,_0x2701b3,_0x5bc397,_0x28f929,_0x45a77b,_0x1ab7cb){
return _0x28f929&&!_0x28f929[_0x3497fa]&&(_0x28f929=_0x55b54b(_0x28f929)),_0x45a77b&&!_0x45a77b[_0x3497fa]&&(_0x45a77b=_0x55b54b(_0x45a77b,_0x1ab7cb)),_0x101eb6(function(_0x4d2698,_0xe475,_0x1a20ec,_0x2804ac){
var _0x350388,_0x48dd0d,_0x2e893a=[],_0x2d1c1d=[],_0x56d31b=_0xe475['length'],_0x18a53d;
if(!(_0x18a53d=_0x4d2698)){
_0x18a53d=_0x2701b3||'*';
for(var _0x349390=_0x1a20ec['nodeType']?[_0x1a20ec]:_0x1a20ec,_0x508a27=[],_0x5a3faf=0x0,_0x75e678=_0x349390['length'];
_0x5a3faf<_0x75e678;
_0x5a3faf++)_0x5ecd5c(_0x18a53d,_0x349390[_0x5a3faf],_0x508a27);
_0x18a53d=_0x508a27;

}_0x18a53d=!_0x24a518||!_0x4d2698&&_0x2701b3?_0x18a53d:_0x18eb2b(_0x18a53d,_0x2e893a,_0x24a518,_0x1a20ec,_0x2804ac),_0x349390=_0x5bc397?_0x45a77b||(_0x4d2698?_0x24a518:_0x56d31b||_0x28f929)?[]:_0xe475:_0x18a53d;
if(_0x5bc397&&_0x5bc397(_0x18a53d,_0x349390,_0x1a20ec,_0x2804ac),_0x28f929){
_0x350388=_0x18eb2b(_0x349390,_0x2d1c1d),_0x28f929(_0x350388,[],_0x1a20ec,_0x2804ac);
for(_0x1a20ec=_0x350388['length'];
_0x1a20ec--;
)(_0x48dd0d=_0x350388[_0x1a20ec])&&(_0x349390[_0x2d1c1d[_0x1a20ec]]=!(_0x18a53d[_0x2d1c1d[_0x1a20ec]]=_0x48dd0d));

}if(_0x4d2698){
if(_0x45a77b||_0x24a518){
if(_0x45a77b){
_0x350388=[];
for(_0x1a20ec=_0x349390['length'];
_0x1a20ec--;
)(_0x48dd0d=_0x349390[_0x1a20ec])&&_0x350388['push'](_0x18a53d[_0x1a20ec]=_0x48dd0d);
_0x45a77b(null,_0x349390=[],_0x350388,_0x2804ac);

}for(_0x1a20ec=_0x349390['length'];
_0x1a20ec--;
)(_0x48dd0d=_0x349390[_0x1a20ec])&&-0x1<(_0x350388=_0x45a77b?_0xb4bbe6(_0x4d2698,_0x48dd0d):_0x2e893a[_0x1a20ec])&&(_0x4d2698[_0x350388]=!(_0xe475[_0x350388]=_0x48dd0d));

}
}else _0x349390=_0x18eb2b(_0x349390===_0xe475?_0x349390['splice'](_0x56d31b,_0x349390['length']):_0x349390),_0x45a77b?_0x45a77b(null,_0xe475,_0x349390,_0x2804ac):_0x51ba31['apply'](_0xe475,_0x349390);

});

},_0x30f07d=function(_0x50c0a0){
var _0x3f5fc6,_0x2a3d10,_0x2eceeb,_0x4d677a=_0x50c0a0['length'],_0x2e73ea=_0x5ef3f2['relative'][_0x50c0a0[0x0]['type']];
_0x2a3d10=_0x2e73ea||_0x5ef3f2['relative']['\x20'];
for(var _0x5ea2fa=_0x2e73ea?0x1:0x0,_0x204cf2=_0x577e4a(function(_0x274548){
return _0x274548===_0x3f5fc6;

},_0x2a3d10,!0x0),_0x4f48a5=_0x577e4a(function(_0x1d1cd0){
return-0x1<_0xb4bbe6(_0x3f5fc6,_0x1d1cd0);

},_0x2a3d10,!0x0),_0x821295=[function(_0x4bb09b,_0xbc053d,_0x1ede66){
return _0x4bb09b=!_0x2e73ea&&(_0x1ede66||_0xbc053d!==_0x39404c)||((_0x3f5fc6=_0xbc053d)['nodeType']?_0x204cf2(_0x4bb09b,_0xbc053d,_0x1ede66):_0x4f48a5(_0x4bb09b,_0xbc053d,_0x1ede66)),(_0x3f5fc6=null,_0x4bb09b);

}];
_0x5ea2fa<_0x4d677a;
_0x5ea2fa++)if(_0x2a3d10=_0x5ef3f2['relative'][_0x50c0a0[_0x5ea2fa]['type']])_0x821295=[_0x577e4a(_0x4205bb(_0x821295),_0x2a3d10)];
else{
if(_0x2a3d10=_0x5ef3f2['filter'][_0x50c0a0[_0x5ea2fa]['type']]['apply'](null,_0x50c0a0[_0x5ea2fa]['matches']),_0x2a3d10[_0x3497fa]){
for(_0x2eceeb=++_0x5ea2fa;
_0x2eceeb<_0x4d677a&&!_0x5ef3f2['relative'][_0x50c0a0[_0x2eceeb]['type']];
_0x2eceeb++);
return _0x55b54b(0x1<_0x5ea2fa&&_0x4205bb(_0x821295),0x1<_0x5ea2fa&&_0x30259(_0x50c0a0['slice'](0x0,_0x5ea2fa-0x1)['concat']({
'value':'\x20'===_0x50c0a0[_0x5ea2fa-0x2]['type']?'*':''
}))['replace'](_0x322173,'$1'),_0x2a3d10,_0x5ea2fa<_0x2eceeb&&_0x30f07d(_0x50c0a0['slice'](_0x5ea2fa,_0x2eceeb)),_0x2eceeb<_0x4d677a&&_0x30f07d(_0x50c0a0=_0x50c0a0['slice'](_0x2eceeb)),_0x2eceeb<_0x4d677a&&_0x30259(_0x50c0a0));

}_0x821295['push'](_0x2a3d10);

}return _0x4205bb(_0x821295);

},_0x23ec35,_0x211381,_0x5ef3f2,_0x3651f7,_0xe9b563,_0x58252f,_0x88093b,_0x46c992,_0x39404c,_0x56523e,_0x3ec20c,_0x3e8ceb,_0x166441,_0xd94d67,_0x5a3a22,_0x4823c0,_0x45904c,_0x508c21,_0x3c988d,_0x3497fa='sizzle'+0x1*new Date(),_0x1cd3e4=_0x3f16ca['document'],_0x59726f=0x0,_0x3c4af5=0x0,_0x3719fd=_0x4f7216(),_0x2bf9d0=_0x4f7216(),_0x1da5ef=_0x4f7216(),_0x1cc4f0=function(_0x49184b,_0x293121){
return _0x49184b===_0x293121&&(_0x3ec20c=!0x0),0x0;

},_0x14fc79={

}['hasOwnProperty'],_0xf90199=[],_0x5f47a3=_0xf90199['pop'],_0x40eb57=_0xf90199['push'],_0x51ba31=_0xf90199['push'],_0x1d556f=_0xf90199['slice'],_0xb4bbe6=function(_0x599725,_0x1e27be){
for(var _0x498094=0x0,_0x10181b=_0x599725['length'];
_0x498094<_0x10181b;
_0x498094++)if(_0x599725[_0x498094]===_0x1e27be)return _0x498094;
return-0x1;

},_0x2762a6=/[\x20\t\r\n\f]+/g,_0x322173=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x30f6ce=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x35410c=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x1a0287=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x4b8a2c=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x32a055=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0xf3fa82={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0xc44ef0=/^(?:input|select|textarea|button)$/i,_0x89623f=/^h\d$/i,_0x371d18=/^[^{
]+\{
\s*\[native \w/,_0x4d00ef=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x202569=/[+~]/,_0x4c1267=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x163140=function(_0x554147,_0x1f2eab,_0x3e8f39){
return _0x554147='0x'+_0x1f2eab-0x10000,_0x554147!==_0x554147||_0x3e8f39?_0x1f2eab:0x0>_0x554147?String['fromCharCode'](_0x554147+0x10000):String['fromCharCode'](_0x554147>>0xa|0xd800,0x3ff&_0x554147|0xdc00);

},_0x16751f=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x43e070=function(_0x531260,_0x4fe021){
return _0x4fe021?'\x00'===_0x531260?'�':_0x531260['slice'](0x0,-0x1)+'\x5c'+_0x531260['charCodeAt'](_0x531260['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x531260;

},_0x328149=function(){
_0x3e8ceb();

},_0x272138=_0x577e4a(function(_0x27dbab){
return!0x0===_0x27dbab['disabled']&&('form'in _0x27dbab||'label'in _0x27dbab);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x51ba31['apply'](_0xf90199=_0x1d556f['call'](_0x1cd3e4['childNodes']),_0x1cd3e4['childNodes']),_0xf90199[_0x1cd3e4['childNodes']['length']]['nodeType'];

}catch(_0x2d6bff){
_0x51ba31={
'apply':_0xf90199['length']?function(_0x5cdc45,_0x51283b){
_0x40eb57['apply'](_0x5cdc45,_0x1d556f['call'](_0x51283b));

}:function(_0x14a704,_0x5ccd21){
for(var _0x4e3489=_0x14a704['length'],_0x2757e4=0x0;
_0x14a704[_0x4e3489++]=_0x5ccd21[_0x2757e4++];
);
_0x14a704['length']=_0x4e3489-0x1;

}
};

}_0x211381=_0x5ecd5c['support']={

},_0xe9b563=_0x5ecd5c['isXML']=function(_0x1f559f){
return _0x1f559f=_0x1f559f&&(_0x1f559f['ownerDocument']||_0x1f559f)['documentElement'],!!_0x1f559f&&'HTML'!==_0x1f559f['nodeName'];

},_0x3e8ceb=_0x5ecd5c['setDocument']=function(_0x3b05fe){
var _0x4fa4cc,_0x4dbff3;
return _0x3b05fe=_0x3b05fe?_0x3b05fe['ownerDocument']||_0x3b05fe:_0x1cd3e4,_0x3b05fe!==_0x166441&&0x9===_0x3b05fe['nodeType']&&_0x3b05fe['documentElement']?(_0x166441=_0x3b05fe,_0xd94d67=_0x166441['documentElement'],_0x5a3a22=!_0xe9b563(_0x166441),_0x1cd3e4!==_0x166441&&(_0x4dbff3=_0x166441['defaultView'])&&_0x4dbff3['top']!==_0x4dbff3&&(_0x4dbff3['addEventListener']?_0x4dbff3['addEventListener']('unload',_0x328149,!0x1):_0x4dbff3['attachEvent']&&_0x4dbff3['attachEvent']('onunload',_0x328149)),_0x211381['attributes']=_0x5c4d25(function(_0x18d2a4){
return _0x18d2a4['className']='i',!_0x18d2a4['getAttribute']('className');

}),_0x211381['getElementsByTagName']=_0x5c4d25(function(_0x5ba82e){
return _0x5ba82e['appendChild'](_0x166441['createComment']('')),!_0x5ba82e['getElementsByTagName']('*')['length'];

}),_0x211381['getElementsByClassName']=_0x371d18['test'](_0x166441['getElementsByClassName']),_0x211381['getById']=_0x5c4d25(function(_0x2706a1){
return _0xd94d67['appendChild'](_0x2706a1)['id']=_0x3497fa,!_0x166441['getElementsByName']||!_0x166441['getElementsByName'](_0x3497fa)['length'];

}),_0x211381['getById']?(_0x5ef3f2['filter']['ID']=function(_0x13071e){
var _0x9a8319=_0x13071e['replace'](_0x4c1267,_0x163140);
return function(_0x41b3c1){
return _0x41b3c1['getAttribute']('id')===_0x9a8319;

};

},_0x5ef3f2['find']['ID']=function(_0x25c121,_0x1a6bd6){
if('undefined'!=typeof _0x1a6bd6['getElementById']&&_0x5a3a22){
var _0x54675f=_0x1a6bd6['getElementById'](_0x25c121);
return _0x54675f?[_0x54675f]:[];

}
}):(_0x5ef3f2['filter']['ID']=function(_0x2e43ab){
var _0x5f0f90=_0x2e43ab['replace'](_0x4c1267,_0x163140);
return function(_0x66b4f1){
return(_0x66b4f1='undefined'!=typeof _0x66b4f1['getAttributeNode']&&_0x66b4f1['getAttributeNode']('id'))&&_0x66b4f1['value']===_0x5f0f90;

};

},_0x5ef3f2['find']['ID']=function(_0x24b164,_0x75eebb){
if('undefined'!=typeof _0x75eebb['getElementById']&&_0x5a3a22){
var _0x1f5d2f,_0x2466cf,_0x1022a6,_0x356f9e=_0x75eebb['getElementById'](_0x24b164);
if(_0x356f9e){
if(_0x1f5d2f=_0x356f9e['getAttributeNode']('id'),_0x1f5d2f&&_0x1f5d2f['value']===_0x24b164)return[_0x356f9e];
_0x1022a6=_0x75eebb['getElementsByName'](_0x24b164);
for(_0x2466cf=0x0;
_0x356f9e=_0x1022a6[_0x2466cf++];
)if(_0x1f5d2f=_0x356f9e['getAttributeNode']('id'),_0x1f5d2f&&_0x1f5d2f['value']===_0x24b164)return[_0x356f9e];

}return[];

}
}),_0x5ef3f2['find']['TAG']=_0x211381['getElementsByTagName']?function(_0x3cf9de,_0x2d30d0){
return'undefined'!=typeof _0x2d30d0['getElementsByTagName']?_0x2d30d0['getElementsByTagName'](_0x3cf9de):_0x211381['qsa']?_0x2d30d0['querySelectorAll'](_0x3cf9de):void 0x0;

}:function(_0xc9022e,_0x5bb893){
var _0x4b4833,_0x8139d2=[],_0xebf0f7=0x0,_0x4b0eaf=_0x5bb893['getElementsByTagName'](_0xc9022e);
if('*'===_0xc9022e){
for(;
_0x4b4833=_0x4b0eaf[_0xebf0f7++];
)0x1===_0x4b4833['nodeType']&&_0x8139d2['push'](_0x4b4833);
return _0x8139d2;

}return _0x4b0eaf;

},_0x5ef3f2['find']['CLASS']=_0x211381['getElementsByClassName']&&function(_0x3b8d1c,_0x46e329){
if('undefined'!=typeof _0x46e329['getElementsByClassName']&&_0x5a3a22)return _0x46e329['getElementsByClassName'](_0x3b8d1c);

},_0x45904c=[],_0x4823c0=[],(_0x211381['qsa']=_0x371d18['test'](_0x166441['querySelectorAll']))&&(_0x5c4d25(function(_0x113d9f){
_0xd94d67['appendChild'](_0x113d9f)['innerHTML']='<a\x20id=\x27'+_0x3497fa+'\x27></a><select\x20id=\x27'+_0x3497fa+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x113d9f['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x4823c0['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x113d9f['querySelectorAll']('[selected]')['length']||_0x4823c0['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x113d9f['querySelectorAll']('[id~='+_0x3497fa+'-]')['length']||_0x4823c0['push']('~='),_0x113d9f['querySelectorAll'](':checked')['length']||_0x4823c0['push'](':checked'),_0x113d9f['querySelectorAll']('a#'+_0x3497fa+'+*')['length']||_0x4823c0['push']('.#.+[+~]');

}),_0x5c4d25(function(_0xc96653){
_0xc96653['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x47198b=_0x166441['createElement']('input');
_0x47198b['setAttribute']('type','hidden'),_0xc96653['appendChild'](_0x47198b)['setAttribute']('name','D'),_0xc96653['querySelectorAll']('[name=d]')['length']&&_0x4823c0['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0xc96653['querySelectorAll'](':enabled')['length']&&_0x4823c0['push'](':enabled',':disabled'),_0xd94d67['appendChild'](_0xc96653)['disabled']=!0x0,0x2!==_0xc96653['querySelectorAll'](':disabled')['length']&&_0x4823c0['push'](':enabled',':disabled'),_0xc96653['querySelectorAll']('*,:x'),_0x4823c0['push'](',.*:');

})),(_0x211381['matchesSelector']=_0x371d18['test'](_0x508c21=_0xd94d67['matches']||_0xd94d67['webkitMatchesSelector']||_0xd94d67['mozMatchesSelector']||_0xd94d67['oMatchesSelector']||_0xd94d67['msMatchesSelector']))&&_0x5c4d25(function(_0x53c03d){
_0x211381['disconnectedMatch']=_0x508c21['call'](_0x53c03d,'*'),_0x508c21['call'](_0x53c03d,'[s!=\x27\x27]:x'),_0x45904c['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x4823c0=_0x4823c0['length']&&RegExp(_0x4823c0['join']('|')),_0x45904c=_0x45904c['length']&&RegExp(_0x45904c['join']('|')),_0x4fa4cc=_0x371d18['test'](_0xd94d67['compareDocumentPosition']),_0x3c988d=_0x4fa4cc||_0x371d18['test'](_0xd94d67['contains'])?function(_0x5e36bf,_0x5226ab){
var _0x58f7f9=0x9===_0x5e36bf['nodeType']?_0x5e36bf['documentElement']:_0x5e36bf,_0x1703f5=_0x5226ab&&_0x5226ab['parentNode'];
return _0x5e36bf===_0x1703f5||!(!_0x1703f5||0x1!==_0x1703f5['nodeType']||!(_0x58f7f9['contains']?_0x58f7f9['contains'](_0x1703f5):_0x5e36bf['compareDocumentPosition']&&0x10&_0x5e36bf['compareDocumentPosition'](_0x1703f5)));

}:function(_0x4a5914,_0x4f23b){
if(_0x4f23b){
for(;
_0x4f23b=_0x4f23b['parentNode'];
)if(_0x4f23b===_0x4a5914)return!0x0;

}return!0x1;

},_0x1cc4f0=_0x4fa4cc?function(_0x144c66,_0x133266){
if(_0x144c66===_0x133266)return _0x3ec20c=!0x0,0x0;
var _0x5df723=!_0x144c66['compareDocumentPosition']-!_0x133266['compareDocumentPosition'];
return _0x5df723?_0x5df723:(_0x5df723=(_0x144c66['ownerDocument']||_0x144c66)===(_0x133266['ownerDocument']||_0x133266)?_0x144c66['compareDocumentPosition'](_0x133266):0x1,0x1&_0x5df723||!_0x211381['sortDetached']&&_0x133266['compareDocumentPosition'](_0x144c66)===_0x5df723?_0x144c66===_0x166441||_0x144c66['ownerDocument']===_0x1cd3e4&&_0x3c988d(_0x1cd3e4,_0x144c66)?-0x1:_0x133266===_0x166441||_0x133266['ownerDocument']===_0x1cd3e4&&_0x3c988d(_0x1cd3e4,_0x133266)?0x1:_0x56523e?_0xb4bbe6(_0x56523e,_0x144c66)-_0xb4bbe6(_0x56523e,_0x133266):0x0:0x4&_0x5df723?-0x1:0x1);

}:function(_0x2a1452,_0x3cb766){
if(_0x2a1452===_0x3cb766)return _0x3ec20c=!0x0,0x0;
var _0x5a13af,_0x435598=0x0;
_0x5a13af=_0x2a1452['parentNode'];
var _0x840d48=_0x3cb766['parentNode'],_0xca87d8=[_0x2a1452],_0x3c7b61=[_0x3cb766];
if(!_0x5a13af||!_0x840d48)return _0x2a1452===_0x166441?-0x1:_0x3cb766===_0x166441?0x1:_0x5a13af?-0x1:_0x840d48?0x1:_0x56523e?_0xb4bbe6(_0x56523e,_0x2a1452)-_0xb4bbe6(_0x56523e,_0x3cb766):0x0;
if(_0x5a13af===_0x840d48)return _0x4272a7(_0x2a1452,_0x3cb766);
for(_0x5a13af=_0x2a1452;
_0x5a13af=_0x5a13af['parentNode'];
)_0xca87d8['unshift'](_0x5a13af);
for(_0x5a13af=_0x3cb766;
_0x5a13af=_0x5a13af['parentNode'];
)_0x3c7b61['unshift'](_0x5a13af);
for(;
_0xca87d8[_0x435598]===_0x3c7b61[_0x435598];
)_0x435598++;
return _0x435598?_0x4272a7(_0xca87d8[_0x435598],_0x3c7b61[_0x435598]):_0xca87d8[_0x435598]===_0x1cd3e4?-0x1:_0x3c7b61[_0x435598]===_0x1cd3e4?0x1:0x0;

},_0x166441):_0x166441;

},_0x5ecd5c['matches']=function(_0x3f4954,_0x2333ea){
return _0x5ecd5c(_0x3f4954,null,null,_0x2333ea);

},_0x5ecd5c['matchesSelector']=function(_0x10f168,_0x315546){
if((_0x10f168['ownerDocument']||_0x10f168)!==_0x166441&&_0x3e8ceb(_0x10f168),_0x315546=_0x315546['replace'](_0x1a0287,'=\x27$1\x27]'),_0x211381['matchesSelector']&&_0x5a3a22&&!_0x1da5ef[_0x315546+'\x20']&&(!_0x45904c||!_0x45904c['test'](_0x315546))&&(!_0x4823c0||!_0x4823c0['test'](_0x315546)))try{
var _0x218d6a=_0x508c21['call'](_0x10f168,_0x315546);
if(_0x218d6a||_0x211381['disconnectedMatch']||_0x10f168['document']&&0xb!==_0x10f168['document']['nodeType'])return _0x218d6a;

}catch(_0x4749a7){

}return 0x0<_0x5ecd5c(_0x315546,_0x166441,null,[_0x10f168])['length'];

},_0x5ecd5c['contains']=function(_0x436349,_0x515eed){
return(_0x436349['ownerDocument']||_0x436349)!==_0x166441&&_0x3e8ceb(_0x436349),_0x3c988d(_0x436349,_0x515eed);

},_0x5ecd5c['attr']=function(_0x46bfea,_0x18aa95){
(_0x46bfea['ownerDocument']||_0x46bfea)!==_0x166441&&_0x3e8ceb(_0x46bfea);
var _0x2adf85=_0x5ef3f2['attrHandle'][_0x18aa95['toLowerCase']()],_0x2adf85=_0x2adf85&&_0x14fc79['call'](_0x5ef3f2['attrHandle'],_0x18aa95['toLowerCase']())?_0x2adf85(_0x46bfea,_0x18aa95,!_0x5a3a22):void 0x0;
return void 0x0!==_0x2adf85?_0x2adf85:_0x211381['attributes']||!_0x5a3a22?_0x46bfea['getAttribute'](_0x18aa95):(_0x2adf85=_0x46bfea['getAttributeNode'](_0x18aa95))&&_0x2adf85['specified']?_0x2adf85['value']:null;

},_0x5ecd5c['escape']=function(_0x447d25){
return(_0x447d25+'')['replace'](_0x16751f,_0x43e070);

},_0x5ecd5c['error']=function(_0x43a808){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x43a808);

},_0x5ecd5c['uniqueSort']=function(_0x1c31d7){
var _0xfe2fe2,_0x1e85e7=[],_0x24a696=0x0,_0x320017=0x0;
if(_0x3ec20c=!_0x211381['detectDuplicates'],_0x56523e=!_0x211381['sortStable']&&_0x1c31d7['slice'](0x0),_0x1c31d7['sort'](_0x1cc4f0),_0x3ec20c){
for(;
_0xfe2fe2=_0x1c31d7[_0x320017++];
)_0xfe2fe2===_0x1c31d7[_0x320017]&&(_0x24a696=_0x1e85e7['push'](_0x320017));
for(;
_0x24a696--;
)_0x1c31d7['splice'](_0x1e85e7[_0x24a696],0x1);

}return _0x56523e=null,_0x1c31d7;

},_0x3651f7=_0x5ecd5c['getText']=function(_0x1e56aa){
var _0x4b0adf,_0x43256c='',_0x1b78f9=0x0;
if(_0x4b0adf=_0x1e56aa['nodeType']){
if(0x1===_0x4b0adf||0x9===_0x4b0adf||0xb===_0x4b0adf){
if('string'==typeof _0x1e56aa['textContent'])return _0x1e56aa['textContent'];
for(_0x1e56aa=_0x1e56aa['firstChild'];
_0x1e56aa;
_0x1e56aa=_0x1e56aa['nextSibling'])_0x43256c+=_0x3651f7(_0x1e56aa);

}else{
if(0x3===_0x4b0adf||0x4===_0x4b0adf)return _0x1e56aa['nodeValue'];

}
}else{
for(;
_0x4b0adf=_0x1e56aa[_0x1b78f9++];
)_0x43256c+=_0x3651f7(_0x4b0adf);

}return _0x43256c;

},_0x5ef3f2=_0x5ecd5c['selectors']={
'cacheLength':0x32,'createPseudo':_0x101eb6,'match':_0xf3fa82,'attrHandle':{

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
'ATTR':function(_0xe51754){
return _0xe51754[0x1]=_0xe51754[0x1]['replace'](_0x4c1267,_0x163140),_0xe51754[0x3]=(_0xe51754[0x3]||_0xe51754[0x4]||_0xe51754[0x5]||'')['replace'](_0x4c1267,_0x163140),'~='===_0xe51754[0x2]&&(_0xe51754[0x3]='\x20'+_0xe51754[0x3]+'\x20'),_0xe51754['slice'](0x0,0x4);

},'CHILD':function(_0x441d86){
return _0x441d86[0x1]=_0x441d86[0x1]['toLowerCase'](),'nth'===_0x441d86[0x1]['slice'](0x0,0x3)?(_0x441d86[0x3]||_0x5ecd5c['error'](_0x441d86[0x0]),_0x441d86[0x4]=+(_0x441d86[0x4]?_0x441d86[0x5]+(_0x441d86[0x6]||0x1):0x2*('even'===_0x441d86[0x3]||'odd'===_0x441d86[0x3])),_0x441d86[0x5]=+(_0x441d86[0x7]+_0x441d86[0x8]||'odd'===_0x441d86[0x3])):_0x441d86[0x3]&&_0x5ecd5c['error'](_0x441d86[0x0]),_0x441d86;

},'PSEUDO':function(_0x32a7ba){
var _0x4a0977,_0x1c4db2=!_0x32a7ba[0x6]&&_0x32a7ba[0x2];
return _0xf3fa82['CHILD']['test'](_0x32a7ba[0x0])?null:(_0x32a7ba[0x3]?_0x32a7ba[0x2]=_0x32a7ba[0x4]||_0x32a7ba[0x5]||'':_0x1c4db2&&_0x4b8a2c['test'](_0x1c4db2)&&(_0x4a0977=_0x58252f(_0x1c4db2,!0x0))&&(_0x4a0977=_0x1c4db2['indexOf'](')',_0x1c4db2['length']-_0x4a0977)-_0x1c4db2['length'])&&(_0x32a7ba[0x0]=_0x32a7ba[0x0]['slice'](0x0,_0x4a0977),_0x32a7ba[0x2]=_0x1c4db2['slice'](0x0,_0x4a0977)),_0x32a7ba['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x460a22){
var _0x2ecc2f=_0x460a22['replace'](_0x4c1267,_0x163140)['toLowerCase']();
return'*'===_0x460a22?function(){
return!0x0;

}:function(_0x5b3eea){
return _0x5b3eea['nodeName']&&_0x5b3eea['nodeName']['toLowerCase']()===_0x2ecc2f;

};

},'CLASS':function(_0x324c8c){
var _0x2a2480=_0x3719fd[_0x324c8c+'\x20'];
return _0x2a2480||(_0x2a2480=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x324c8c+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x3719fd(_0x324c8c,function(_0x2831e9){
return _0x2a2480['test']('string'==typeof _0x2831e9['className']&&_0x2831e9['className']||'undefined'!=typeof _0x2831e9['getAttribute']&&_0x2831e9['getAttribute']('class')||'');

});

},'ATTR':function(_0x4b22ac,_0x4d246c,_0x3d6d01){
return function(_0x4189e9){
return _0x4189e9=_0x5ecd5c['attr'](_0x4189e9,_0x4b22ac),null==_0x4189e9?'!='===_0x4d246c:!_0x4d246c||(_0x4189e9+='','='===_0x4d246c?_0x4189e9===_0x3d6d01:'!='===_0x4d246c?_0x4189e9!==_0x3d6d01:'^='===_0x4d246c?_0x3d6d01&&0x0===_0x4189e9['indexOf'](_0x3d6d01):'*='===_0x4d246c?_0x3d6d01&&-0x1<_0x4189e9['indexOf'](_0x3d6d01):'$='===_0x4d246c?_0x3d6d01&&_0x4189e9['slice'](-_0x3d6d01['length'])===_0x3d6d01:'~='===_0x4d246c?-0x1<('\x20'+_0x4189e9['replace'](_0x2762a6,'\x20')+'\x20')['indexOf'](_0x3d6d01):'|='===_0x4d246c&&(_0x4189e9===_0x3d6d01||_0x4189e9['slice'](0x0,_0x3d6d01['length']+0x1)===_0x3d6d01+'-'));

};

},'CHILD':function(_0x46f144,_0x281954,_0x3322b6,_0x2af9d8,_0x39aac4){
var _0x31b4d8='nth'!==_0x46f144['slice'](0x0,0x3),_0x25291e='last'!==_0x46f144['slice'](-0x4),_0x3aeb56='of-type'===_0x281954;
return 0x1===_0x2af9d8&&0x0===_0x39aac4?function(_0x48e043){
return!!_0x48e043['parentNode'];

}:function(_0x10caf5,_0x3138e3,_0x5dc1da){
var _0x51659d,_0x2b0a91,_0x3c9a66,_0x2f1e41,_0x3d1b08,_0x6fda65;
_0x3138e3=_0x31b4d8!==_0x25291e?'nextSibling':'previousSibling';
var _0x4b1b99=_0x10caf5['parentNode'],_0x4f853e=_0x3aeb56&&_0x10caf5['nodeName']['toLowerCase']();
_0x5dc1da=!_0x5dc1da&&!_0x3aeb56;
var _0x10ea65=!0x1;
if(_0x4b1b99){
if(_0x31b4d8){
for(;
_0x3138e3;
){
for(_0x2f1e41=_0x10caf5;
_0x2f1e41=_0x2f1e41[_0x3138e3];
)if(_0x3aeb56?_0x2f1e41['nodeName']['toLowerCase']()===_0x4f853e:0x1===_0x2f1e41['nodeType'])return!0x1;
_0x6fda65=_0x3138e3='only'===_0x46f144&&!_0x6fda65&&'nextSibling';

}return!0x0;

}if(_0x6fda65=[_0x25291e?_0x4b1b99['firstChild']:_0x4b1b99['lastChild']],_0x25291e&&_0x5dc1da){
_0x2f1e41=_0x4b1b99,_0x3c9a66=_0x2f1e41[_0x3497fa]||(_0x2f1e41[_0x3497fa]={

}),_0x2b0a91=_0x3c9a66[_0x2f1e41['uniqueID']]||(_0x3c9a66[_0x2f1e41['uniqueID']]={

}),_0x51659d=_0x2b0a91[_0x46f144]||[],_0x10ea65=(_0x3d1b08=_0x51659d[0x0]===_0x59726f&&_0x51659d[0x1])&&_0x51659d[0x2];
for(_0x2f1e41=_0x3d1b08&&_0x4b1b99['childNodes'][_0x3d1b08];
_0x2f1e41=++_0x3d1b08&&_0x2f1e41&&_0x2f1e41[_0x3138e3]||(_0x10ea65=_0x3d1b08=0x0)||_0x6fda65['pop']();
)if(0x1===_0x2f1e41['nodeType']&&++_0x10ea65&&_0x2f1e41===_0x10caf5){
_0x2b0a91[_0x46f144]=[_0x59726f,_0x3d1b08,_0x10ea65];
break;

}
}else{
if(_0x5dc1da&&(_0x2f1e41=_0x10caf5,_0x3c9a66=_0x2f1e41[_0x3497fa]||(_0x2f1e41[_0x3497fa]={

}),_0x2b0a91=_0x3c9a66[_0x2f1e41['uniqueID']]||(_0x3c9a66[_0x2f1e41['uniqueID']]={

}),_0x51659d=_0x2b0a91[_0x46f144]||[],_0x3d1b08=_0x51659d[0x0]===_0x59726f&&_0x51659d[0x1],_0x10ea65=_0x3d1b08),!0x1===_0x10ea65){
for(;
(_0x2f1e41=++_0x3d1b08&&_0x2f1e41&&_0x2f1e41[_0x3138e3]||(_0x10ea65=_0x3d1b08=0x0)||_0x6fda65['pop']())&&(!(_0x3aeb56?_0x2f1e41['nodeName']['toLowerCase']()===_0x4f853e:0x1===_0x2f1e41['nodeType'])||!++_0x10ea65||!(_0x5dc1da&&(_0x3c9a66=_0x2f1e41[_0x3497fa]||(_0x2f1e41[_0x3497fa]={

}),_0x2b0a91=_0x3c9a66[_0x2f1e41['uniqueID']]||(_0x3c9a66[_0x2f1e41['uniqueID']]={

}),_0x2b0a91[_0x46f144]=[_0x59726f,_0x10ea65]),_0x2f1e41===_0x10caf5));
);

}
}return _0x10ea65-=_0x39aac4,_0x10ea65===_0x2af9d8||0x0===_0x10ea65%_0x2af9d8&&0x0<=_0x10ea65/_0x2af9d8;

}
};

},'PSEUDO':function(_0x56427a,_0x557ed5){
var _0x27f7dd,_0x10a8fe=_0x5ef3f2['pseudos'][_0x56427a]||_0x5ef3f2['setFilters'][_0x56427a['toLowerCase']()]||_0x5ecd5c['error']('unsupported\x20pseudo:\x20'+_0x56427a);
return _0x10a8fe[_0x3497fa]?_0x10a8fe(_0x557ed5):0x1<_0x10a8fe['length']?(_0x27f7dd=[_0x56427a,_0x56427a,'',_0x557ed5],_0x5ef3f2['setFilters']['hasOwnProperty'](_0x56427a['toLowerCase']())?_0x101eb6(function(_0x293b71,_0x3ff922){
for(var _0x3b51e6,_0x17bea0=_0x10a8fe(_0x293b71,_0x557ed5),_0x2eb153=_0x17bea0['length'];
_0x2eb153--;
)_0x3b51e6=_0xb4bbe6(_0x293b71,_0x17bea0[_0x2eb153]),_0x293b71[_0x3b51e6]=!(_0x3ff922[_0x3b51e6]=_0x17bea0[_0x2eb153]);

}):function(_0x129885){
return _0x10a8fe(_0x129885,0x0,_0x27f7dd);

}):_0x10a8fe;

}
},'pseudos':{
'not':_0x101eb6(function(_0x3053bc){
var _0x2589e2=[],_0x43602e=[],_0x45ed64=_0x88093b(_0x3053bc['replace'](_0x322173,'$1'));
return _0x45ed64[_0x3497fa]?_0x101eb6(function(_0x5c26ad,_0x39bfcd,_0x5164cb,_0x1d8f7e){
var _0xe27a87;
_0x5164cb=_0x45ed64(_0x5c26ad,null,_0x1d8f7e,[]);
for(_0x1d8f7e=_0x5c26ad['length'];
_0x1d8f7e--;
)(_0xe27a87=_0x5164cb[_0x1d8f7e])&&(_0x5c26ad[_0x1d8f7e]=!(_0x39bfcd[_0x1d8f7e]=_0xe27a87));

}):function(_0x487afa,_0x511004,_0x26465b){
return _0x2589e2[0x0]=_0x487afa,_0x45ed64(_0x2589e2,null,_0x26465b,_0x43602e),_0x2589e2[0x0]=null,!_0x43602e['pop']();

};

}),'has':_0x101eb6(function(_0x213c10){
return function(_0x2e1d57){
return 0x0<_0x5ecd5c(_0x213c10,_0x2e1d57)['length'];

};

}),'contains':_0x101eb6(function(_0x261eb5){
return _0x261eb5=_0x261eb5['replace'](_0x4c1267,_0x163140),function(_0x34fbc4){
return-0x1<(_0x34fbc4['textContent']||_0x34fbc4['innerText']||_0x3651f7(_0x34fbc4))['indexOf'](_0x261eb5);

};

}),'lang':_0x101eb6(function(_0xc5061c){
return _0x32a055['test'](_0xc5061c||'')||_0x5ecd5c['error']('unsupported\x20lang:\x20'+_0xc5061c),_0xc5061c=_0xc5061c['replace'](_0x4c1267,_0x163140)['toLowerCase'](),function(_0xec989e){
var _0x187599;
do if(_0x187599=_0x5a3a22?_0xec989e['lang']:_0xec989e['getAttribute']('xml:lang')||_0xec989e['getAttribute']('lang'))return _0x187599=_0x187599['toLowerCase'](),_0x187599===_0xc5061c||0x0===_0x187599['indexOf'](_0xc5061c+'-');
while((_0xec989e=_0xec989e['parentNode'])&&0x1===_0xec989e['nodeType']);
return!0x1;

};

}),'target':function(_0x10dbb8){
var _0x41502c=_0x3f16ca['location']&&_0x3f16ca['location']['hash'];
return _0x41502c&&_0x41502c['slice'](0x1)===_0x10dbb8['id'];

},'root':function(_0x34f04b){
return _0x34f04b===_0xd94d67;

},'focus':function(_0x2e97fa){
return _0x2e97fa===_0x166441['activeElement']&&(!_0x166441['hasFocus']||_0x166441['hasFocus']())&&!(!_0x2e97fa['type']&&!_0x2e97fa['href']&&!~_0x2e97fa['tabIndex']);

},'enabled':_0x51420c(!0x1),'disabled':_0x51420c(!0x0),'checked':function(_0x4b71cb){
var _0x3fc766=_0x4b71cb['nodeName']['toLowerCase']();
return'input'===_0x3fc766&&!!_0x4b71cb['checked']||'option'===_0x3fc766&&!!_0x4b71cb['selected'];

},'selected':function(_0x236535){
return _0x236535['parentNode']&&_0x236535['parentNode']['selectedIndex'],!0x0===_0x236535['selected'];

},'empty':function(_0xcc8a27){
for(_0xcc8a27=_0xcc8a27['firstChild'];
_0xcc8a27;
_0xcc8a27=_0xcc8a27['nextSibling'])if(0x6>_0xcc8a27['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x50a499){
return!_0x5ef3f2['pseudos']['empty'](_0x50a499);

},'header':function(_0x3f2802){
return _0x89623f['test'](_0x3f2802['nodeName']);

},'input':function(_0x177984){
return _0xc44ef0['test'](_0x177984['nodeName']);

},'button':function(_0x1d64d7){
var _0x143432=_0x1d64d7['nodeName']['toLowerCase']();
return'input'===_0x143432&&'button'===_0x1d64d7['type']||'button'===_0x143432;

},'text':function(_0x5c194c){
var _0x3ddc18;
return'input'===_0x5c194c['nodeName']['toLowerCase']()&&'text'===_0x5c194c['type']&&(null==(_0x3ddc18=_0x5c194c['getAttribute']('type'))||'text'===_0x3ddc18['toLowerCase']());

},'first':_0x49c2c2(function(){
return[0x0];

}),'last':_0x49c2c2(function(_0x4c2ceb,_0x28ad1b){
return[_0x28ad1b-0x1];

}),'eq':_0x49c2c2(function(_0x324db5,_0x4e646c,_0x557efd){
return[0x0>_0x557efd?_0x557efd+_0x4e646c:_0x557efd];

}),'even':_0x49c2c2(function(_0x4d6011,_0x53776a){
for(var _0x3f18b1=0x0;
_0x3f18b1<_0x53776a;
_0x3f18b1+=0x2)_0x4d6011['push'](_0x3f18b1);
return _0x4d6011;

}),'odd':_0x49c2c2(function(_0x13217e,_0x2375c4){
for(var _0x4f9db7=0x1;
_0x4f9db7<_0x2375c4;
_0x4f9db7+=0x2)_0x13217e['push'](_0x4f9db7);
return _0x13217e;

}),'lt':_0x49c2c2(function(_0x49321c,_0x205e70,_0x552e1c){
for(_0x205e70=0x0>_0x552e1c?_0x552e1c+_0x205e70:_0x552e1c;
0x0<=--_0x205e70;
)_0x49321c['push'](_0x205e70);
return _0x49321c;

}),'gt':_0x49c2c2(function(_0x37e0dc,_0x2fd7fa,_0x8a048c){
for(_0x8a048c=0x0>_0x8a048c?_0x8a048c+_0x2fd7fa:_0x8a048c;
++_0x8a048c<_0x2fd7fa;
)_0x37e0dc['push'](_0x8a048c);
return _0x37e0dc;

})
}
},_0x5ef3f2['pseudos']['nth']=_0x5ef3f2['pseudos']['eq'];
for(_0x23ec35 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x5ef3f2['pseudos'][_0x23ec35]=_0x346561(_0x23ec35);
for(_0x23ec35 in{
'submit':!0x0,'reset':!0x0
})_0x5ef3f2['pseudos'][_0x23ec35]=_0x406ca6(_0x23ec35);
_0x489381['prototype']=_0x5ef3f2['filters']=_0x5ef3f2['pseudos'],_0x5ef3f2['setFilters']=new _0x489381(),_0x58252f=_0x5ecd5c['tokenize']=function(_0x2899e9,_0x20c156){
var _0x49ce22,_0x1cd69b,_0x38271e,_0x1ff36f,_0x3dc15d,_0x12fc5c,_0x7040f;
if(_0x3dc15d=_0x2bf9d0[_0x2899e9+'\x20'])return _0x20c156?0x0:_0x3dc15d['slice'](0x0);
_0x3dc15d=_0x2899e9,_0x12fc5c=[];
for(_0x7040f=_0x5ef3f2['preFilter'];
_0x3dc15d;
){
_0x49ce22&&!(_0x1cd69b=_0x30f6ce['exec'](_0x3dc15d))||(_0x1cd69b&&(_0x3dc15d=_0x3dc15d['slice'](_0x1cd69b[0x0]['length'])||_0x3dc15d),_0x12fc5c['push'](_0x38271e=[])),_0x49ce22=!0x1,(_0x1cd69b=_0x35410c['exec'](_0x3dc15d))&&(_0x49ce22=_0x1cd69b['shift'](),_0x38271e['push']({
'value':_0x49ce22,'type':_0x1cd69b[0x0]['replace'](_0x322173,'\x20')
}),_0x3dc15d=_0x3dc15d['slice'](_0x49ce22['length']));
for(_0x1ff36f in _0x5ef3f2['filter'])!(_0x1cd69b=_0xf3fa82[_0x1ff36f]['exec'](_0x3dc15d))||_0x7040f[_0x1ff36f]&&!(_0x1cd69b=_0x7040f[_0x1ff36f](_0x1cd69b))||(_0x49ce22=_0x1cd69b['shift'](),_0x38271e['push']({
'value':_0x49ce22,'type':_0x1ff36f,'matches':_0x1cd69b
}),_0x3dc15d=_0x3dc15d['slice'](_0x49ce22['length']));
if(!_0x49ce22)break;

}return _0x20c156?_0x3dc15d['length']:_0x3dc15d?_0x5ecd5c['error'](_0x2899e9):_0x2bf9d0(_0x2899e9,_0x12fc5c)['slice'](0x0);

},_0x49ff16=(_0x88093b=_0x5ecd5c['compile']=function(_0x2b008a,_0x18b7eb){
var _0x11bc7a,_0x4d61cb=[],_0x1d6652=[],_0x34c8fd=_0x1da5ef[_0x2b008a+'\x20'];
if(!_0x34c8fd){
_0x18b7eb||(_0x18b7eb=_0x58252f(_0x2b008a));
for(_0x11bc7a=_0x18b7eb['length'];
_0x11bc7a--;
)_0x34c8fd=_0x30f07d(_0x18b7eb[_0x11bc7a]),_0x34c8fd[_0x3497fa]?_0x4d61cb['push'](_0x34c8fd):_0x1d6652['push'](_0x34c8fd);
_0x11bc7a=_0x1da5ef;
var _0x2f8f47=0x0<_0x4d61cb['length'],_0x11268e=0x0<_0x1d6652['length'],_0x34c8fd=function(_0x1e8bbb,_0x58687c,_0x5bfc12,_0x1b34e3,_0x503f21){
var _0x1d417c,_0xdbf7c,_0x189ddc,_0x1ffa59=0x0,_0x3091cd='0',_0x1cee03=_0x1e8bbb&&[],_0x236a66=[],_0x3bd827=_0x39404c,_0x12205d=_0x1e8bbb||_0x11268e&&_0x5ef3f2['find']['TAG']('*',_0x503f21),_0x5b2058=_0x59726f+=null==_0x3bd827?0x1:Math['random']()||0.1,_0x24a735=_0x12205d['length'];
for(_0x503f21&&(_0x39404c=_0x58687c===_0x166441||_0x58687c||_0x503f21);
_0x3091cd!==_0x24a735&&null!=(_0x1d417c=_0x12205d[_0x3091cd]);
_0x3091cd++){
if(_0x11268e&&_0x1d417c){
_0xdbf7c=0x0;
for(_0x58687c||_0x1d417c['ownerDocument']===_0x166441||(_0x3e8ceb(_0x1d417c),_0x5bfc12=!_0x5a3a22);
_0x189ddc=_0x1d6652[_0xdbf7c++];
)if(_0x189ddc(_0x1d417c,_0x58687c||_0x166441,_0x5bfc12)){
_0x1b34e3['push'](_0x1d417c);
break;

}_0x503f21&&(_0x59726f=_0x5b2058);

}_0x2f8f47&&((_0x1d417c=!_0x189ddc&&_0x1d417c)&&_0x1ffa59--,_0x1e8bbb&&_0x1cee03['push'](_0x1d417c));

}if(_0x1ffa59+=_0x3091cd,_0x2f8f47&&_0x3091cd!==_0x1ffa59){
for(_0xdbf7c=0x0;
_0x189ddc=_0x4d61cb[_0xdbf7c++];
)_0x189ddc(_0x1cee03,_0x236a66,_0x58687c,_0x5bfc12);
if(_0x1e8bbb){
if(0x0<_0x1ffa59){
for(;
_0x3091cd--;
)_0x1cee03[_0x3091cd]||_0x236a66[_0x3091cd]||(_0x236a66[_0x3091cd]=_0x5f47a3['call'](_0x1b34e3));

}_0x236a66=_0x18eb2b(_0x236a66);

}_0x51ba31['apply'](_0x1b34e3,_0x236a66),_0x503f21&&!_0x1e8bbb&&0x0<_0x236a66['length']&&0x1<_0x1ffa59+_0x4d61cb['length']&&_0x5ecd5c['uniqueSort'](_0x1b34e3);

}return _0x503f21&&(_0x59726f=_0x5b2058,_0x39404c=_0x3bd827),_0x1cee03;

},_0x34c8fd=_0x2f8f47?_0x101eb6(_0x34c8fd):_0x34c8fd,_0x34c8fd=_0x11bc7a(_0x2b008a,_0x34c8fd);
_0x34c8fd['selector']=_0x2b008a;

}return _0x34c8fd;

},_0x46c992=_0x5ecd5c['select']=function(_0x354a48,_0x1a280e,_0x3de64b,_0x40b89c){
var _0x5512a7,_0x3d2b8a,_0x4f7935,_0x5d6fff,_0xd2e9de,_0x577b3c='function'==typeof _0x354a48&&_0x354a48,_0x111802=!_0x40b89c&&_0x58252f(_0x354a48=_0x577b3c['selector']||_0x354a48);
if(_0x3de64b=_0x3de64b||[],0x1===_0x111802['length']){
if(_0x3d2b8a=_0x111802[0x0]=_0x111802[0x0]['slice'](0x0),0x2<_0x3d2b8a['length']&&'ID'===(_0x4f7935=_0x3d2b8a[0x0])['type']&&0x9===_0x1a280e['nodeType']&&_0x5a3a22&&_0x5ef3f2['relative'][_0x3d2b8a[0x1]['type']]){
if(_0x1a280e=(_0x5ef3f2['find']['ID'](_0x4f7935['matches'][0x0]['replace'](_0x4c1267,_0x163140),_0x1a280e)||[])[0x0],!_0x1a280e)return _0x3de64b;
_0x577b3c&&(_0x1a280e=_0x1a280e['parentNode']),_0x354a48=_0x354a48['slice'](_0x3d2b8a['shift']()['value']['length']);

}for(_0x5512a7=_0xf3fa82['needsContext']['test'](_0x354a48)?0x0:_0x3d2b8a['length'];
_0x5512a7--&&!(_0x4f7935=_0x3d2b8a[_0x5512a7],_0x5ef3f2['relative'][_0x5d6fff=_0x4f7935['type']]);
)if((_0xd2e9de=_0x5ef3f2['find'][_0x5d6fff])&&(_0x40b89c=_0xd2e9de(_0x4f7935['matches'][0x0]['replace'](_0x4c1267,_0x163140),_0x202569['test'](_0x3d2b8a[0x0]['type'])&&_0x288d18(_0x1a280e['parentNode'])||_0x1a280e))){
if(_0x3d2b8a['splice'](_0x5512a7,0x1),_0x354a48=_0x40b89c['length']&&_0x30259(_0x3d2b8a),!_0x354a48)return _0x51ba31['apply'](_0x3de64b,_0x40b89c),_0x3de64b;
break;

}
}return(_0x577b3c||_0x88093b(_0x354a48,_0x111802))(_0x40b89c,_0x1a280e,!_0x5a3a22,_0x3de64b,!_0x1a280e||_0x202569['test'](_0x354a48)&&_0x288d18(_0x1a280e['parentNode'])||_0x1a280e),_0x3de64b;

},_0x211381['sortStable']=_0x3497fa['split']('')['sort'](_0x1cc4f0)['join']('')===_0x3497fa,_0x211381['detectDuplicates']=!!_0x3ec20c,_0x3e8ceb(),_0x211381['sortDetached']=_0x5c4d25(function(_0x31e931){
return 0x1&_0x31e931['compareDocumentPosition'](_0x166441['createElement']('fieldset'));

}),_0x5c4d25(function(_0x1b62c5){
return _0x1b62c5['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x1b62c5['firstChild']['getAttribute']('href');

})||_0x4190ca('type|href|height|width',function(_0xab6a82,_0x3ce23f,_0x41cceb){
if(!_0x41cceb)return _0xab6a82['getAttribute'](_0x3ce23f,'type'===_0x3ce23f['toLowerCase']()?0x1:0x2);

}),_0x211381['attributes']&&_0x5c4d25(function(_0x5a7499){
return _0x5a7499['innerHTML']='<input/>',_0x5a7499['firstChild']['setAttribute']('value',''),''===_0x5a7499['firstChild']['getAttribute']('value');

})||_0x4190ca('value',function(_0x3fe967,_0x31dfdc,_0x3755b3){
if(!_0x3755b3&&'input'===_0x3fe967['nodeName']['toLowerCase']())return _0x3fe967['defaultValue'];

}),_0x5c4d25(function(_0x145501){
return null==_0x145501['getAttribute']('disabled');

})||_0x4190ca('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x202813,_0x56afb1,_0x3e5ecc){
var _0x310d88;
if(!_0x3e5ecc)return!0x0===_0x202813[_0x56afb1]?_0x56afb1['toLowerCase']():(_0x310d88=_0x202813['getAttributeNode'](_0x56afb1))&&_0x310d88['specified']?_0x310d88['value']:null;

}),_0x5ecd5c),_0x21f43c['find']=_0x49ff16,_0x21f43c['expr']=_0x49ff16['selectors'],_0x21f43c['expr'][':']=_0x21f43c['expr']['pseudos'],_0x21f43c['uniqueSort']=_0x21f43c['unique']=_0x49ff16['uniqueSort'],_0x21f43c['text']=_0x49ff16['getText'],_0x21f43c['isXMLDoc']=_0x49ff16['isXML'],_0x21f43c['contains']=_0x49ff16['contains'],_0x21f43c['escapeSelector']=_0x49ff16['escape'];
var _0x4dab51=function(_0x1af7e7,_0x150655,_0x2e4d6b){
for(var _0x2ce9ec=[],_0x37d28f=void 0x0!==_0x2e4d6b;
(_0x1af7e7=_0x1af7e7[_0x150655])&&0x9!==_0x1af7e7['nodeType'];
)if(0x1===_0x1af7e7['nodeType']){
if(_0x37d28f&&_0x21f43c(_0x1af7e7)['is'](_0x2e4d6b))break;
_0x2ce9ec['push'](_0x1af7e7);

}return _0x2ce9ec;

},_0x3e2921=function(_0x30605e,_0x531e41){
for(var _0x26eb0b=[];
_0x30605e;
_0x30605e=_0x30605e['nextSibling'])0x1===_0x30605e['nodeType']&&_0x30605e!==_0x531e41&&_0x26eb0b['push'](_0x30605e);
return _0x26eb0b;

},_0x4e36c2=_0x21f43c['expr']['match']['needsContext'],_0x381dec=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x39ba7e=/^.[^:#\[\.,]*$/;
_0x21f43c['filter']=function(_0x45eed1,_0x4feef6,_0x4c0183){
var _0x2e35c3=_0x4feef6[0x0];
return _0x4c0183&&(_0x45eed1=':not('+_0x45eed1+')'),0x1===_0x4feef6['length']&&0x1===_0x2e35c3['nodeType']?_0x21f43c['find']['matchesSelector'](_0x2e35c3,_0x45eed1)?[_0x2e35c3]:[]:_0x21f43c['find']['matches'](_0x45eed1,_0x21f43c['grep'](_0x4feef6,function(_0x4c0a92){
return 0x1===_0x4c0a92['nodeType'];

}));

},_0x21f43c['fn']['extend']({
'find':function(_0xf0980d){
var _0xe093f1,_0xea76f5,_0x532415=this['length'],_0x4be9cb=this;
if('string'!=typeof _0xf0980d)return this['pushStack'](_0x21f43c(_0xf0980d)['filter'](function(){
for(_0xe093f1=0x0;
_0xe093f1<_0x532415;
_0xe093f1++)if(_0x21f43c['contains'](_0x4be9cb[_0xe093f1],this))return!0x0;

}));
_0xea76f5=this['pushStack']([]);
for(_0xe093f1=0x0;
_0xe093f1<_0x532415;
_0xe093f1++)_0x21f43c['find'](_0xf0980d,_0x4be9cb[_0xe093f1],_0xea76f5);
return 0x1<_0x532415?_0x21f43c['uniqueSort'](_0xea76f5):_0xea76f5;

},'filter':function(_0x3a2194){
return this['pushStack'](_0x2a8d95(this,_0x3a2194||[],!0x1));

},'not':function(_0x2d4622){
return this['pushStack'](_0x2a8d95(this,_0x2d4622||[],!0x0));

},'is':function(_0x5a09a6){
return!!_0x2a8d95(this,'string'==typeof _0x5a09a6&&_0x4e36c2['test'](_0x5a09a6)?_0x21f43c(_0x5a09a6):_0x5a09a6||[],!0x1)['length'];

}
});
var _0x598048,_0x4169bf=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x21f43c['fn']['init']=function(_0x3526fe,_0x592468,_0x39e651){
var _0x161f0b,_0x4f9ef8;
if(!_0x3526fe)return this;
if(_0x39e651=_0x39e651||_0x598048,'string'==typeof _0x3526fe){
if(_0x161f0b='<'===_0x3526fe[0x0]&&'>'===_0x3526fe[_0x3526fe['length']-0x1]&&0x3<=_0x3526fe['length']?[null,_0x3526fe,null]:_0x4169bf['exec'](_0x3526fe),!_0x161f0b||!_0x161f0b[0x1]&&_0x592468)return!_0x592468||_0x592468['jquery']?(_0x592468||_0x39e651)['find'](_0x3526fe):this['constructor'](_0x592468)['find'](_0x3526fe);
if(_0x161f0b[0x1]){
if(_0x592468=_0x592468 instanceof _0x21f43c?_0x592468[0x0]:_0x592468,_0x21f43c['merge'](this,_0x21f43c['parseHTML'](_0x161f0b[0x1],_0x592468&&_0x592468['nodeType']?_0x592468['ownerDocument']||_0x592468:_0xab4274,!0x0)),_0x381dec['test'](_0x161f0b[0x1])&&_0x21f43c['isPlainObject'](_0x592468)){
for(_0x161f0b in _0x592468)_0x21f43c['isFunction'](this[_0x161f0b])?this[_0x161f0b](_0x592468[_0x161f0b]):this['attr'](_0x161f0b,_0x592468[_0x161f0b]);

}return this;

}return _0x4f9ef8=_0xab4274['getElementById'](_0x161f0b[0x2]),_0x4f9ef8&&(this[0x0]=_0x4f9ef8,this['length']=0x1),this;

}return _0x3526fe['nodeType']?(this[0x0]=_0x3526fe,this['length']=0x1,this):_0x21f43c['isFunction'](_0x3526fe)?void 0x0!==_0x39e651['ready']?_0x39e651['ready'](_0x3526fe):_0x3526fe(_0x21f43c):_0x21f43c['makeArray'](_0x3526fe,this);

})['prototype']=_0x21f43c['fn'],_0x598048=_0x21f43c(_0xab4274);
var _0x4c6436=/^(?:parents|prev(?:Until|All))/,_0x45260c={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x21f43c['fn']['extend']({
'has':function(_0x875d11){
var _0x25a8f5=_0x21f43c(_0x875d11,this),_0x27e466=_0x25a8f5['length'];
return this['filter'](function(){
for(var _0x18e239=0x0;
_0x18e239<_0x27e466;
_0x18e239++)if(_0x21f43c['contains'](this,_0x25a8f5[_0x18e239]))return!0x0;

});

},'closest':function(_0x51486c,_0xc6d1fd){
var _0x2d85cb,_0x5233f1=0x0,_0x2bdcfb=this['length'],_0x52a2cc=[],_0x2af73b='string'!=typeof _0x51486c&&_0x21f43c(_0x51486c);
if(!_0x4e36c2['test'](_0x51486c)){
for(;
_0x5233f1<_0x2bdcfb;
_0x5233f1++)for(_0x2d85cb=this[_0x5233f1];
_0x2d85cb&&_0x2d85cb!==_0xc6d1fd;
_0x2d85cb=_0x2d85cb['parentNode'])if(0xb>_0x2d85cb['nodeType']&&(_0x2af73b?-0x1<_0x2af73b['index'](_0x2d85cb):0x1===_0x2d85cb['nodeType']&&_0x21f43c['find']['matchesSelector'](_0x2d85cb,_0x51486c))){
_0x52a2cc['push'](_0x2d85cb);
break;

}
}return this['pushStack'](0x1<_0x52a2cc['length']?_0x21f43c['uniqueSort'](_0x52a2cc):_0x52a2cc);

},'index':function(_0x5a7a9f){
return _0x5a7a9f?'string'==typeof _0x5a7a9f?_0x57e3f2['call'](_0x21f43c(_0x5a7a9f),this[0x0]):_0x57e3f2['call'](this,_0x5a7a9f['jquery']?_0x5a7a9f[0x0]:_0x5a7a9f):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x318b7c,_0x6c4b0a){
return this['pushStack'](_0x21f43c['uniqueSort'](_0x21f43c['merge'](this['get'](),_0x21f43c(_0x318b7c,_0x6c4b0a))));

},'addBack':function(_0x26d7ea){
return this['add'](null==_0x26d7ea?this['prevObject']:this['prevObject']['filter'](_0x26d7ea));

}
}),_0x21f43c['each']({
'parent':function(_0x3c33c7){
return(_0x3c33c7=_0x3c33c7['parentNode'])&&0xb!==_0x3c33c7['nodeType']?_0x3c33c7:null;

},'parents':function(_0x5c4961){
return _0x4dab51(_0x5c4961,'parentNode');

},'parentsUntil':function(_0x4e74fc,_0x4f30e7,_0x3d9473){
return _0x4dab51(_0x4e74fc,'parentNode',_0x3d9473);

},'next':function(_0x5d5f98){
return _0xa24228(_0x5d5f98,'nextSibling');

},'prev':function(_0x1f5617){
return _0xa24228(_0x1f5617,'previousSibling');

},'nextAll':function(_0x1143c5){
return _0x4dab51(_0x1143c5,'nextSibling');

},'prevAll':function(_0xae6d5){
return _0x4dab51(_0xae6d5,'previousSibling');

},'nextUntil':function(_0x56d71c,_0x37813f,_0x28bae0){
return _0x4dab51(_0x56d71c,'nextSibling',_0x28bae0);

},'prevUntil':function(_0x303c8f,_0x34cd3e,_0x3bc2ab){
return _0x4dab51(_0x303c8f,'previousSibling',_0x3bc2ab);

},'siblings':function(_0x53c459){
return _0x3e2921((_0x53c459['parentNode']||{

})['firstChild'],_0x53c459);

},'children':function(_0x3503cb){
return _0x3e2921(_0x3503cb['firstChild']);

},'contents':function(_0x53eeb3){
return _0x3a57a5(_0x53eeb3,'iframe')?_0x53eeb3['contentDocument']:(_0x3a57a5(_0x53eeb3,'template')&&(_0x53eeb3=_0x53eeb3['content']||_0x53eeb3),_0x21f43c['merge']([],_0x53eeb3['childNodes']));

}
},function(_0x5e3f94,_0x3c3699){
_0x21f43c['fn'][_0x5e3f94]=function(_0x134e83,_0x199da5){
var _0x4eb7a2=_0x21f43c['map'](this,_0x3c3699,_0x134e83);
return'Until'!==_0x5e3f94['slice'](-0x5)&&(_0x199da5=_0x134e83),_0x199da5&&'string'==typeof _0x199da5&&(_0x4eb7a2=_0x21f43c['filter'](_0x199da5,_0x4eb7a2)),0x1<this['length']&&(_0x45260c[_0x5e3f94]||_0x21f43c['uniqueSort'](_0x4eb7a2),_0x4c6436['test'](_0x5e3f94)&&_0x4eb7a2['reverse']()),this['pushStack'](_0x4eb7a2);

};

});
var _0x40cecd=/[^\x20\t\r\n\f]+/g;
_0x21f43c['Callbacks']=function(_0x5056bb){
var _0x30a472;
if('string'==typeof _0x5056bb){
var _0x4c2c59={

};
_0x30a472=(_0x21f43c['each'](_0x5056bb['match'](_0x40cecd)||[],function(_0x3e4284,_0x547a4f){
_0x4c2c59[_0x547a4f]=!0x0;

}),_0x4c2c59);

}else _0x30a472=_0x21f43c['extend']({

},_0x5056bb);
_0x5056bb=_0x30a472;
var _0x1af24b,_0x28feb9,_0x16b91a,_0x229dbe,_0x252648=[],_0x4d1e6b=[],_0x2fe684=-0x1,_0x58cada=function(){
_0x229dbe=_0x229dbe||_0x5056bb['once'];
for(_0x16b91a=_0x1af24b=!0x0;
_0x4d1e6b['length'];
_0x2fe684=-0x1)for(_0x28feb9=_0x4d1e6b['shift']();
++_0x2fe684<_0x252648['length'];
)!0x1===_0x252648[_0x2fe684]['apply'](_0x28feb9[0x0],_0x28feb9[0x1])&&_0x5056bb['stopOnFalse']&&(_0x2fe684=_0x252648['length'],_0x28feb9=!0x1);
_0x5056bb['memory']||(_0x28feb9=!0x1),_0x1af24b=!0x1,_0x229dbe&&(_0x252648=_0x28feb9?[]:'');

},_0x390136={
'add':function(){
return _0x252648&&(_0x28feb9&&!_0x1af24b&&(_0x2fe684=_0x252648['length']-0x1,_0x4d1e6b['push'](_0x28feb9)),function _0x5322c6(_0x514ce6){
_0x21f43c['each'](_0x514ce6,function(_0x44e34f,_0x40bc9c){
_0x21f43c['isFunction'](_0x40bc9c)?_0x5056bb['unique']&&_0x390136['has'](_0x40bc9c)||_0x252648['push'](_0x40bc9c):_0x40bc9c&&_0x40bc9c['length']&&'string'!==_0x21f43c['type'](_0x40bc9c)&&_0x5322c6(_0x40bc9c);

});

}(arguments),_0x28feb9&&!_0x1af24b&&_0x58cada()),this;

},'remove':function(){
return _0x21f43c['each'](arguments,function(_0x5e7e26,_0x36b7a3){
for(var _0x93793a;
-0x1<(_0x93793a=_0x21f43c['inArray'](_0x36b7a3,_0x252648,_0x93793a));
)_0x252648['splice'](_0x93793a,0x1),_0x93793a<=_0x2fe684&&_0x2fe684--;

}),this;

},'has':function(_0x28e384){
return _0x28e384?-0x1<_0x21f43c['inArray'](_0x28e384,_0x252648):0x0<_0x252648['length'];

},'empty':function(){
return _0x252648&&(_0x252648=[]),this;

},'disable':function(){
return _0x229dbe=_0x4d1e6b=[],_0x252648=_0x28feb9='',this;

},'disabled':function(){
return!_0x252648;

},'lock':function(){
return _0x229dbe=_0x4d1e6b=[],_0x28feb9||_0x1af24b||(_0x252648=_0x28feb9=''),this;

},'locked':function(){
return!!_0x229dbe;

},'fireWith':function(_0x4244b7,_0x18262d){
return _0x229dbe||(_0x18262d=_0x18262d||[],_0x18262d=[_0x4244b7,_0x18262d['slice']?_0x18262d['slice']():_0x18262d],_0x4d1e6b['push'](_0x18262d),_0x1af24b||_0x58cada()),this;

},'fire':function(){
return _0x390136['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x16b91a;

}
};
return _0x390136;

},_0x21f43c['extend']({
'Deferred':function(_0x570385){
var _0x5893ad=[['notify','progress',_0x21f43c['Callbacks']('memory'),_0x21f43c['Callbacks']('memory'),0x2],['resolve','done',_0x21f43c['Callbacks']('once\x20memory'),_0x21f43c['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x21f43c['Callbacks']('once\x20memory'),_0x21f43c['Callbacks']('once\x20memory'),0x1,'rejected']],_0xcb142='pending',_0x162065={
'state':function(){
return _0xcb142;

},'always':function(){
return _0x3edca['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x3f7b59){
return _0x162065['then'](null,_0x3f7b59);

},'pipe':function(){
var _0x18786b=arguments;
return _0x21f43c['Deferred'](function(_0x5b97bc){
_0x21f43c['each'](_0x5893ad,function(_0x2fb874,_0x33d542){
var _0x3091e2=_0x21f43c['isFunction'](_0x18786b[_0x33d542[0x4]])&&_0x18786b[_0x33d542[0x4]];
_0x3edca[_0x33d542[0x1]](function(){
var _0x505ecd=_0x3091e2&&_0x3091e2['apply'](this,arguments);
_0x505ecd&&_0x21f43c['isFunction'](_0x505ecd['promise'])?_0x505ecd['promise']()['progress'](_0x5b97bc['notify'])['done'](_0x5b97bc['resolve'])['fail'](_0x5b97bc['reject']):_0x5b97bc[_0x33d542[0x0]+'With'](this,_0x3091e2?[_0x505ecd]:arguments);

});

}),_0x18786b=null;

})['promise']();

},'then':function(_0x4310d1,_0x4c42d5,_0x53de4f){
function _0x2e16ef(_0x348e7c,_0x2766fb,_0x309fe5,_0x3dc3e3){
return function(){
var _0x170def=this,_0x242a9f=arguments,_0x2b514e=function(){
var _0x5af2f6,_0x4927ce;
if(!(_0x348e7c<_0x239be3)){
if(_0x5af2f6=_0x309fe5['apply'](_0x170def,_0x242a9f),_0x5af2f6===_0x2766fb['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x4927ce=_0x5af2f6&&('object'==typeof _0x5af2f6||'function'==typeof _0x5af2f6)&&_0x5af2f6['then'],_0x21f43c['isFunction'](_0x4927ce)?_0x3dc3e3?_0x4927ce['call'](_0x5af2f6,_0x2e16ef(_0x239be3,_0x2766fb,_0xfbf6a8,_0x3dc3e3),_0x2e16ef(_0x239be3,_0x2766fb,_0x28db0d,_0x3dc3e3)):(_0x239be3++,_0x4927ce['call'](_0x5af2f6,_0x2e16ef(_0x239be3,_0x2766fb,_0xfbf6a8,_0x3dc3e3),_0x2e16ef(_0x239be3,_0x2766fb,_0x28db0d,_0x3dc3e3),_0x2e16ef(_0x239be3,_0x2766fb,_0xfbf6a8,_0x2766fb['notifyWith']))):(_0x309fe5!==_0xfbf6a8&&(_0x170def=void 0x0,_0x242a9f=[_0x5af2f6]),(_0x3dc3e3||_0x2766fb['resolveWith'])(_0x170def,_0x242a9f));

}
},_0x1ad91e=_0x3dc3e3?_0x2b514e:function(){
try{
_0x2b514e();

}catch(_0x551345){
_0x21f43c['Deferred']['exceptionHook']&&_0x21f43c['Deferred']['exceptionHook'](_0x551345,_0x1ad91e['stackTrace']),_0x348e7c+0x1>=_0x239be3&&(_0x309fe5!==_0x28db0d&&(_0x170def=void 0x0,_0x242a9f=[_0x551345]),_0x2766fb['rejectWith'](_0x170def,_0x242a9f));

}
};
_0x348e7c?_0x1ad91e():(_0x21f43c['Deferred']['getStackHook']&&(_0x1ad91e['stackTrace']=_0x21f43c['Deferred']['getStackHook']()),_0x5ecc1f['setTimeout'](_0x1ad91e));

};

}var _0x239be3=0x0;
return _0x21f43c['Deferred'](function(_0x61cd48){
_0x5893ad[0x0][0x3]['add'](_0x2e16ef(0x0,_0x61cd48,_0x21f43c['isFunction'](_0x53de4f)?_0x53de4f:_0xfbf6a8,_0x61cd48['notifyWith'])),_0x5893ad[0x1][0x3]['add'](_0x2e16ef(0x0,_0x61cd48,_0x21f43c['isFunction'](_0x4310d1)?_0x4310d1:_0xfbf6a8)),_0x5893ad[0x2][0x3]['add'](_0x2e16ef(0x0,_0x61cd48,_0x21f43c['isFunction'](_0x4c42d5)?_0x4c42d5:_0x28db0d));

})['promise']();

},'promise':function(_0x3abbb1){
return null!=_0x3abbb1?_0x21f43c['extend'](_0x3abbb1,_0x162065):_0x162065;

}
},_0x3edca={

};
return _0x21f43c['each'](_0x5893ad,function(_0x55c29c,_0x29d771){
var _0x2d339a=_0x29d771[0x2],_0xebf379=_0x29d771[0x5];
_0x162065[_0x29d771[0x1]]=_0x2d339a['add'],_0xebf379&&_0x2d339a['add'](function(){
_0xcb142=_0xebf379;

},_0x5893ad[0x3-_0x55c29c][0x2]['disable'],_0x5893ad[0x0][0x2]['lock']),_0x2d339a['add'](_0x29d771[0x3]['fire']),_0x3edca[_0x29d771[0x0]]=function(){
return _0x3edca[_0x29d771[0x0]+'With'](this===_0x3edca?void 0x0:this,arguments),this;

},_0x3edca[_0x29d771[0x0]+'With']=_0x2d339a['fireWith'];

}),_0x162065['promise'](_0x3edca),_0x570385&&_0x570385['call'](_0x3edca,_0x3edca),_0x3edca;

},'when':function(_0x59886a){
var _0x370b2c=arguments['length'],_0x4ff672=_0x370b2c,_0x5b07f0=Array(_0x4ff672),_0x46bc97=_0x28d34b['call'](arguments),_0x3d9a3c=_0x21f43c['Deferred'](),_0x2fd0d7=function(_0x3a4bf6){
return function(_0x208d95){
_0x5b07f0[_0x3a4bf6]=this,_0x46bc97[_0x3a4bf6]=0x1<arguments['length']?_0x28d34b['call'](arguments):_0x208d95,--_0x370b2c||_0x3d9a3c['resolveWith'](_0x5b07f0,_0x46bc97);

};

};
if(0x1>=_0x370b2c&&(_0x13891c(_0x59886a,_0x3d9a3c['done'](_0x2fd0d7(_0x4ff672))['resolve'],_0x3d9a3c['reject'],!_0x370b2c),'pending'===_0x3d9a3c['state']()||_0x21f43c['isFunction'](_0x46bc97[_0x4ff672]&&_0x46bc97[_0x4ff672]['then'])))return _0x3d9a3c['then']();
for(;
_0x4ff672--;
)_0x13891c(_0x46bc97[_0x4ff672],_0x2fd0d7(_0x4ff672),_0x3d9a3c['reject']);
return _0x3d9a3c['promise']();

}
});
var _0x1ee784=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x21f43c['Deferred']['exceptionHook']=function(_0x4f7d18,_0xb1a90b){
_0x5ecc1f['console']&&_0x5ecc1f['console']['warn']&&_0x4f7d18&&_0x1ee784['test'](_0x4f7d18['name'])&&_0x5ecc1f['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x4f7d18['message'],_0x4f7d18['stack'],_0xb1a90b);

},_0x21f43c['readyException']=function(_0x3bdd9b){
_0x5ecc1f['setTimeout'](function(){
throw _0x3bdd9b;

});

};
var _0x3cdd31=_0x21f43c['Deferred']();
_0x21f43c['fn']['ready']=function(_0x5d6286){
return _0x3cdd31['then'](_0x5d6286)['catch'](function(_0xab1a6c){
_0x21f43c['readyException'](_0xab1a6c);

}),this;

},_0x21f43c['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x48d926){
(!0x0===_0x48d926?--_0x21f43c['readyWait']:_0x21f43c['isReady'])||(_0x21f43c['isReady']=!0x0,!0x0!==_0x48d926&&0x0<--_0x21f43c['readyWait']||_0x3cdd31['resolveWith'](_0xab4274,[_0x21f43c]));

}
}),_0x21f43c['ready']['then']=_0x3cdd31['then'],'complete'===_0xab4274['readyState']||'loading'!==_0xab4274['readyState']&&!_0xab4274['documentElement']['doScroll']?_0x5ecc1f['setTimeout'](_0x21f43c['ready']):(_0xab4274['addEventListener']('DOMContentLoaded',_0x314d08),_0x5ecc1f['addEventListener']('load',_0x314d08));
var _0x2e78a0=function(_0x27ea44,_0x2b55fb,_0x1285ff,_0x53eec8,_0x3a017d,_0x416b0c,_0x2439c0){
var _0x244000=0x0,_0x352e2a=_0x27ea44['length'],_0x49435e=null==_0x1285ff;
if('object'===_0x21f43c['type'](_0x1285ff)){
for(_0x244000 in(_0x3a017d=!0x0,_0x1285ff))_0x2e78a0(_0x27ea44,_0x2b55fb,_0x244000,_0x1285ff[_0x244000],!0x0,_0x416b0c,_0x2439c0);

}else{
if(void 0x0!==_0x53eec8&&(_0x3a017d=!0x0,_0x21f43c['isFunction'](_0x53eec8)||(_0x2439c0=!0x0),_0x49435e&&(_0x2439c0?(_0x2b55fb['call'](_0x27ea44,_0x53eec8),_0x2b55fb=null):(_0x49435e=_0x2b55fb,_0x2b55fb=function(_0x5ca11d,_0x158445,_0x514766){
return _0x49435e['call'](_0x21f43c(_0x5ca11d),_0x514766);

})),_0x2b55fb)){
for(;
_0x244000<_0x352e2a;
_0x244000++)_0x2b55fb(_0x27ea44[_0x244000],_0x1285ff,_0x2439c0?_0x53eec8:_0x53eec8['call'](_0x27ea44[_0x244000],_0x244000,_0x2b55fb(_0x27ea44[_0x244000],_0x1285ff)));

}
}return _0x3a017d?_0x27ea44:_0x49435e?_0x2b55fb['call'](_0x27ea44):_0x352e2a?_0x2b55fb(_0x27ea44[0x0],_0x1285ff):_0x416b0c;

},_0xd774a4=function(_0x200871){
return 0x1===_0x200871['nodeType']||0x9===_0x200871['nodeType']||!+_0x200871['nodeType'];

};
_0x10d177['uid']=0x1,_0x10d177['prototype']={
'cache':function(_0x376685){
var _0x1298ee=_0x376685[this['expando']];
return _0x1298ee||(_0x1298ee={

},_0xd774a4(_0x376685)&&(_0x376685['nodeType']?_0x376685[this['expando']]=_0x1298ee:Object['defineProperty'](_0x376685,this['expando'],{
'value':_0x1298ee,'configurable':!0x0
}))),_0x1298ee;

},'set':function(_0x20ebe2,_0x51a366,_0x4c2e7f){
var _0x490ca7;
_0x20ebe2=this['cache'](_0x20ebe2);
if('string'==typeof _0x51a366)_0x20ebe2[_0x21f43c['camelCase'](_0x51a366)]=_0x4c2e7f;
else{
for(_0x490ca7 in _0x51a366)_0x20ebe2[_0x21f43c['camelCase'](_0x490ca7)]=_0x51a366[_0x490ca7];

}return _0x20ebe2;

},'get':function(_0x5c7656,_0x391b2e){
return void 0x0===_0x391b2e?this['cache'](_0x5c7656):_0x5c7656[this['expando']]&&_0x5c7656[this['expando']][_0x21f43c['camelCase'](_0x391b2e)];

},'access':function(_0x47492b,_0xf6394f,_0xf7dd39){
return void 0x0===_0xf6394f||_0xf6394f&&'string'==typeof _0xf6394f&&void 0x0===_0xf7dd39?this['get'](_0x47492b,_0xf6394f):(this['set'](_0x47492b,_0xf6394f,_0xf7dd39),void 0x0!==_0xf7dd39?_0xf7dd39:_0xf6394f);

},'remove':function(_0x86fbfb,_0x41ea94){
var _0x33a64b,_0xa2d415=_0x86fbfb[this['expando']];
if(void 0x0!==_0xa2d415){
if(void 0x0!==_0x41ea94){
Array['isArray'](_0x41ea94)?_0x41ea94=_0x41ea94['map'](_0x21f43c['camelCase']):(_0x41ea94=_0x21f43c['camelCase'](_0x41ea94),_0x41ea94=_0x41ea94 in _0xa2d415?[_0x41ea94]:_0x41ea94['match'](_0x40cecd)||[]);
for(_0x33a64b=_0x41ea94['length'];
_0x33a64b--;
)delete _0xa2d415[_0x41ea94[_0x33a64b]];

}(void 0x0===_0x41ea94||_0x21f43c['isEmptyObject'](_0xa2d415))&&(_0x86fbfb['nodeType']?_0x86fbfb[this['expando']]=void 0x0:delete _0x86fbfb[this['expando']]);

}
},'hasData':function(_0x2aa200){
return _0x2aa200=_0x2aa200[this['expando']],void 0x0!==_0x2aa200&&!_0x21f43c['isEmptyObject'](_0x2aa200);

}
};
var _0x1c61ec=new _0x10d177(),_0x13cad4=new _0x10d177(),_0x39d04c=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x3fdfee=/[A-Z]/g;
_0x21f43c['extend']({
'hasData':function(_0x25a7fe){
return _0x13cad4['hasData'](_0x25a7fe)||_0x1c61ec['hasData'](_0x25a7fe);

},'data':function(_0x40ca61,_0x22b122,_0x10b685){
return _0x13cad4['access'](_0x40ca61,_0x22b122,_0x10b685);

},'removeData':function(_0x5a82e9,_0x39cdf3){
_0x13cad4['remove'](_0x5a82e9,_0x39cdf3);

},'_data':function(_0x5f2834,_0x4c0e42,_0x278e26){
return _0x1c61ec['access'](_0x5f2834,_0x4c0e42,_0x278e26);

},'_removeData':function(_0x4933c8,_0x133cf2){
_0x1c61ec['remove'](_0x4933c8,_0x133cf2);

}
}),_0x21f43c['fn']['extend']({
'data':function(_0x2dff64,_0x297b45){
var _0x2d78f6,_0x2859e7,_0xf16896,_0x8c8966=this[0x0],_0x339ae7=_0x8c8966&&_0x8c8966['attributes'];
if(void 0x0===_0x2dff64){
if(this['length']&&(_0xf16896=_0x13cad4['get'](_0x8c8966),0x1===_0x8c8966['nodeType']&&!_0x1c61ec['get'](_0x8c8966,'hasDataAttrs'))){
for(_0x2d78f6=_0x339ae7['length'];
_0x2d78f6--;
)_0x339ae7[_0x2d78f6]&&(_0x2859e7=_0x339ae7[_0x2d78f6]['name'],0x0===_0x2859e7['indexOf']('data-')&&(_0x2859e7=_0x21f43c['camelCase'](_0x2859e7['slice'](0x5)),_0x440b02(_0x8c8966,_0x2859e7,_0xf16896[_0x2859e7])));
_0x1c61ec['set'](_0x8c8966,'hasDataAttrs',!0x0);

}return _0xf16896;

}return'object'==typeof _0x2dff64?this['each'](function(){
_0x13cad4['set'](this,_0x2dff64);

}):_0x2e78a0(this,function(_0x1b8359){
var _0x3022c6;
if(_0x8c8966&&void 0x0===_0x1b8359){
if((_0x3022c6=_0x13cad4['get'](_0x8c8966,_0x2dff64),void 0x0!==_0x3022c6)||(_0x3022c6=_0x440b02(_0x8c8966,_0x2dff64),void 0x0!==_0x3022c6))return _0x3022c6;

}else this['each'](function(){
_0x13cad4['set'](this,_0x2dff64,_0x1b8359);

});

},null,_0x297b45,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x524da3){
return this['each'](function(){
_0x13cad4['remove'](this,_0x524da3);

});

}
}),_0x21f43c['extend']({
'queue':function(_0xb27647,_0x317bfd,_0x49296f){
var _0x29a246;
if(_0xb27647)return _0x317bfd=(_0x317bfd||'fx')+'queue',_0x29a246=_0x1c61ec['get'](_0xb27647,_0x317bfd),_0x49296f&&(!_0x29a246||Array['isArray'](_0x49296f)?_0x29a246=_0x1c61ec['access'](_0xb27647,_0x317bfd,_0x21f43c['makeArray'](_0x49296f)):_0x29a246['push'](_0x49296f)),_0x29a246||[];

},'dequeue':function(_0x33ddd1,_0x426b81){
_0x426b81=_0x426b81||'fx';
var _0x3b2c90=_0x21f43c['queue'](_0x33ddd1,_0x426b81),_0x3b4165=_0x3b2c90['length'],_0x50faff=_0x3b2c90['shift'](),_0x1330a4=_0x21f43c['_queueHooks'](_0x33ddd1,_0x426b81),_0x3c7b97=function(){
_0x21f43c['dequeue'](_0x33ddd1,_0x426b81);

};
'inprogress'===_0x50faff&&(_0x50faff=_0x3b2c90['shift'](),_0x3b4165--),_0x50faff&&('fx'===_0x426b81&&_0x3b2c90['unshift']('inprogress'),delete _0x1330a4['stop'],_0x50faff['call'](_0x33ddd1,_0x3c7b97,_0x1330a4)),!_0x3b4165&&_0x1330a4&&_0x1330a4['empty']['fire']();

},'_queueHooks':function(_0x14082d,_0x589986){
var _0x449012=_0x589986+'queueHooks';
return _0x1c61ec['get'](_0x14082d,_0x449012)||_0x1c61ec['access'](_0x14082d,_0x449012,{
'empty':_0x21f43c['Callbacks']('once\x20memory')['add'](function(){
_0x1c61ec['remove'](_0x14082d,[_0x589986+'queue',_0x449012]);

})
});

}
}),_0x21f43c['fn']['extend']({
'queue':function(_0x572b1f,_0x6f4de9){
var _0xd89612=0x2;
return'string'!=typeof _0x572b1f&&(_0x6f4de9=_0x572b1f,_0x572b1f='fx',_0xd89612--),arguments['length']<_0xd89612?_0x21f43c['queue'](this[0x0],_0x572b1f):void 0x0===_0x6f4de9?this:this['each'](function(){
var _0x5d8407=_0x21f43c['queue'](this,_0x572b1f,_0x6f4de9);
_0x21f43c['_queueHooks'](this,_0x572b1f),'fx'===_0x572b1f&&'inprogress'!==_0x5d8407[0x0]&&_0x21f43c['dequeue'](this,_0x572b1f);

});

},'dequeue':function(_0x214b98){
return this['each'](function(){
_0x21f43c['dequeue'](this,_0x214b98);

});

},'clearQueue':function(_0x1a9d5e){
return this['queue'](_0x1a9d5e||'fx',[]);

},'promise':function(_0x3bb65c,_0xc07509){
var _0x23aece,_0xad311d=0x1,_0x2bd0bf=_0x21f43c['Deferred'](),_0x15988d=this,_0x4fb897=this['length'],_0x3202c7=function(){
--_0xad311d||_0x2bd0bf['resolveWith'](_0x15988d,[_0x15988d]);

};
'string'!=typeof _0x3bb65c&&(_0xc07509=_0x3bb65c,_0x3bb65c=void 0x0);
for(_0x3bb65c=_0x3bb65c||'fx';
_0x4fb897--;
)(_0x23aece=_0x1c61ec['get'](_0x15988d[_0x4fb897],_0x3bb65c+'queueHooks'))&&_0x23aece['empty']&&(_0xad311d++,_0x23aece['empty']['add'](_0x3202c7));
return _0x3202c7(),_0x2bd0bf['promise'](_0xc07509);

}
});
var _0x27d591=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x2ee73c=RegExp('^(?:([+-])=|)('+_0x27d591+')([a-z%]*)$','i'),_0x5031cf=['Top','Right','Bottom','Left'],_0x35801c=function(_0x32962c,_0x44e12f){
return _0x32962c=_0x44e12f||_0x32962c,'none'===_0x32962c['style']['display']||''===_0x32962c['style']['display']&&_0x21f43c['contains'](_0x32962c['ownerDocument'],_0x32962c)&&'none'===_0x21f43c['css'](_0x32962c,'display');

},_0x27ff2d=function(_0x31bc89,_0x405e13,_0x25ee1b,_0x4fd092){
var _0x306f8d,_0x49d2d9={

};
for(_0x306f8d in _0x405e13)_0x49d2d9[_0x306f8d]=_0x31bc89['style'][_0x306f8d],_0x31bc89['style'][_0x306f8d]=_0x405e13[_0x306f8d];
_0x25ee1b=_0x25ee1b['apply'](_0x31bc89,_0x4fd092||[]);
for(_0x306f8d in _0x405e13)_0x31bc89['style'][_0x306f8d]=_0x49d2d9[_0x306f8d];
return _0x25ee1b;

},_0x509476={

};
_0x21f43c['fn']['extend']({
'show':function(){
return _0x439e6e(this,!0x0);

},'hide':function(){
return _0x439e6e(this);

},'toggle':function(_0x581c48){
return'boolean'==typeof _0x581c48?_0x581c48?this['show']():this['hide']():this['each'](function(){
_0x35801c(this)?_0x21f43c(this)['show']():_0x21f43c(this)['hide']();

});

}
});
var _0x23718a=/^(?:checkbox|radio)$/i,_0x2f47a2=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x3e351f=/^$|\/(?:java|ecma)script/i,_0x420aa5={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x420aa5['optgroup']=_0x420aa5['option'],_0x420aa5['tbody']=_0x420aa5['tfoot']=_0x420aa5['colgroup']=_0x420aa5['caption']=_0x420aa5['thead'],_0x420aa5['th']=_0x420aa5['td'];
var _0x146fb8=/<|&#?\w+;
/,_0x3a5f42=_0xab4274['createDocumentFragment']()['appendChild'](_0xab4274['createElement']('div')),_0x3a23e4=_0xab4274['createElement']('input');
_0x3a23e4['setAttribute']('type','radio'),_0x3a23e4['setAttribute']('checked','checked'),_0x3a23e4['setAttribute']('name','t'),_0x3a5f42['appendChild'](_0x3a23e4),_0x44c67f['checkClone']=_0x3a5f42['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x3a5f42['innerHTML']='<textarea>x</textarea>',_0x44c67f['noCloneChecked']=!!_0x3a5f42['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x3b6b34=_0xab4274['documentElement'],_0x209bae=/^key/,_0x4b1b94=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x327def=/^([^.]*)(?:\.(.+)|)/;
_0x21f43c['event']={
'global':{

},'add':function(_0x1e5a67,_0x11b73e,_0x2d1604,_0x24433e,_0x371541){
var _0x567ce5,_0xcf4e31,_0x5db6c2,_0x481e3e,_0x402d1d,_0x169b2d,_0x335e9a,_0x259aa6,_0x41e2e6,_0xbc57b1;
if(_0x402d1d=_0x1c61ec['get'](_0x1e5a67)){
_0x2d1604['handler']&&(_0x567ce5=_0x2d1604,_0x2d1604=_0x567ce5['handler'],_0x371541=_0x567ce5['selector']),_0x371541&&_0x21f43c['find']['matchesSelector'](_0x3b6b34,_0x371541),_0x2d1604['guid']||(_0x2d1604['guid']=_0x21f43c['guid']++),(_0x481e3e=_0x402d1d['events'])||(_0x481e3e=_0x402d1d['events']={

}),(_0xcf4e31=_0x402d1d['handle'])||(_0xcf4e31=_0x402d1d['handle']=function(_0x628cb4){
return'undefined'!=typeof _0x21f43c&&_0x21f43c['event']['triggered']!==_0x628cb4['type']?_0x21f43c['event']['dispatch']['apply'](_0x1e5a67,arguments):void 0x0;

}),_0x11b73e=(_0x11b73e||'')['match'](_0x40cecd)||[''];
for(_0x402d1d=_0x11b73e['length'];
_0x402d1d--;
)_0x5db6c2=_0x327def['exec'](_0x11b73e[_0x402d1d])||[],_0x41e2e6=_0xbc57b1=_0x5db6c2[0x1],_0x5db6c2=(_0x5db6c2[0x2]||'')['split']('.')['sort'](),_0x41e2e6&&(_0x335e9a=_0x21f43c['event']['special'][_0x41e2e6]||{

},_0x41e2e6=(_0x371541?_0x335e9a['delegateType']:_0x335e9a['bindType'])||_0x41e2e6,_0x335e9a=_0x21f43c['event']['special'][_0x41e2e6]||{

},_0x169b2d=_0x21f43c['extend']({
'type':_0x41e2e6,'origType':_0xbc57b1,'data':_0x24433e,'handler':_0x2d1604,'guid':_0x2d1604['guid'],'selector':_0x371541,'needsContext':_0x371541&&_0x21f43c['expr']['match']['needsContext']['test'](_0x371541),'namespace':_0x5db6c2['join']('.')
},_0x567ce5),(_0x259aa6=_0x481e3e[_0x41e2e6])||(_0x259aa6=_0x481e3e[_0x41e2e6]=[],_0x259aa6['delegateCount']=0x0,_0x335e9a['setup']&&!0x1!==_0x335e9a['setup']['call'](_0x1e5a67,_0x24433e,_0x5db6c2,_0xcf4e31)||_0x1e5a67['addEventListener']&&_0x1e5a67['addEventListener'](_0x41e2e6,_0xcf4e31)),_0x335e9a['add']&&(_0x335e9a['add']['call'](_0x1e5a67,_0x169b2d),_0x169b2d['handler']['guid']||(_0x169b2d['handler']['guid']=_0x2d1604['guid'])),_0x371541?_0x259aa6['splice'](_0x259aa6['delegateCount']++,0x0,_0x169b2d):_0x259aa6['push'](_0x169b2d),_0x21f43c['event']['global'][_0x41e2e6]=!0x0);

}
},'remove':function(_0x8561ea,_0x177a08,_0x5e7a3a,_0x14cffd,_0xe74954){
var _0x3524df,_0x3217eb,_0x275b0a,_0x274311,_0x1c0f66,_0xfe1b96,_0x4f3362,_0x237570,_0x3db2bd,_0x52149a,_0x913de2,_0x225b61=_0x1c61ec['hasData'](_0x8561ea)&&_0x1c61ec['get'](_0x8561ea);
if(_0x225b61&&(_0x274311=_0x225b61['events'])){
_0x177a08=(_0x177a08||'')['match'](_0x40cecd)||[''];
for(_0x1c0f66=_0x177a08['length'];
_0x1c0f66--;
)if(_0x275b0a=_0x327def['exec'](_0x177a08[_0x1c0f66])||[],_0x3db2bd=_0x913de2=_0x275b0a[0x1],_0x52149a=(_0x275b0a[0x2]||'')['split']('.')['sort'](),_0x3db2bd){
_0x4f3362=_0x21f43c['event']['special'][_0x3db2bd]||{

},_0x3db2bd=(_0x14cffd?_0x4f3362['delegateType']:_0x4f3362['bindType'])||_0x3db2bd,_0x237570=_0x274311[_0x3db2bd]||[],_0x275b0a=_0x275b0a[0x2]&&RegExp('(^|\x5c.)'+_0x52149a['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x3217eb=_0x3524df=_0x237570['length'];
_0x3524df--;
)_0xfe1b96=_0x237570[_0x3524df],!_0xe74954&&_0x913de2!==_0xfe1b96['origType']||_0x5e7a3a&&_0x5e7a3a['guid']!==_0xfe1b96['guid']||_0x275b0a&&!_0x275b0a['test'](_0xfe1b96['namespace'])||_0x14cffd&&_0x14cffd!==_0xfe1b96['selector']&&('**'!==_0x14cffd||!_0xfe1b96['selector'])||(_0x237570['splice'](_0x3524df,0x1),_0xfe1b96['selector']&&_0x237570['delegateCount']--,_0x4f3362['remove']&&_0x4f3362['remove']['call'](_0x8561ea,_0xfe1b96));
_0x3217eb&&!_0x237570['length']&&(_0x4f3362['teardown']&&!0x1!==_0x4f3362['teardown']['call'](_0x8561ea,_0x52149a,_0x225b61['handle'])||_0x21f43c['removeEvent'](_0x8561ea,_0x3db2bd,_0x225b61['handle']),delete _0x274311[_0x3db2bd]);

}else{
for(_0x3db2bd in _0x274311)_0x21f43c['event']['remove'](_0x8561ea,_0x3db2bd+_0x177a08[_0x1c0f66],_0x5e7a3a,_0x14cffd,!0x0);

}_0x21f43c['isEmptyObject'](_0x274311)&&_0x1c61ec['remove'](_0x8561ea,'handle\x20events');

}
},'dispatch':function(_0x2c15f5){
var _0x2a0cef=_0x21f43c['event']['fix'](_0x2c15f5),_0xd7f84c,_0x124084,_0xfcaa5e,_0x5829dc,_0x2fdd03,_0x1930a3,_0x1bb8f1=Array(arguments['length']);
_0x124084=(_0x1c61ec['get'](this,'events')||{

})[_0x2a0cef['type']]||[];
var _0x55319c=_0x21f43c['event']['special'][_0x2a0cef['type']]||{

};
_0x1bb8f1[0x0]=_0x2a0cef;
for(_0xd7f84c=0x1;
_0xd7f84c<arguments['length'];
_0xd7f84c++)_0x1bb8f1[_0xd7f84c]=arguments[_0xd7f84c];
if(_0x2a0cef['delegateTarget']=this,!_0x55319c['preDispatch']||!0x1!==_0x55319c['preDispatch']['call'](this,_0x2a0cef)){
_0x1930a3=_0x21f43c['event']['handlers']['call'](this,_0x2a0cef,_0x124084);
for(_0xd7f84c=0x0;
(_0x5829dc=_0x1930a3[_0xd7f84c++])&&!_0x2a0cef['isPropagationStopped']();
){
_0x2a0cef['currentTarget']=_0x5829dc['elem'];
for(_0x124084=0x0;
(_0x2fdd03=_0x5829dc['handlers'][_0x124084++])&&!_0x2a0cef['isImmediatePropagationStopped']();
)_0x2a0cef['rnamespace']&&!_0x2a0cef['rnamespace']['test'](_0x2fdd03['namespace'])||(_0x2a0cef['handleObj']=_0x2fdd03,_0x2a0cef['data']=_0x2fdd03['data'],_0xfcaa5e=((_0x21f43c['event']['special'][_0x2fdd03['origType']]||{

})['handle']||_0x2fdd03['handler'])['apply'](_0x5829dc['elem'],_0x1bb8f1),void 0x0!==_0xfcaa5e&&!0x1===(_0x2a0cef['result']=_0xfcaa5e)&&(_0x2a0cef['preventDefault'](),_0x2a0cef['stopPropagation']()));

}return _0x55319c['postDispatch']&&_0x55319c['postDispatch']['call'](this,_0x2a0cef),_0x2a0cef['result'];

}
},'handlers':function(_0x48df07,_0x5d924f){
var _0x1e201c,_0x401061,_0x346e1d,_0x3d9ff7,_0x148d2e,_0x12234d=[],_0x591a57=_0x5d924f['delegateCount'],_0x48ede0=_0x48df07['target'];
if(_0x591a57&&_0x48ede0['nodeType']&&!('click'===_0x48df07['type']&&0x1<=_0x48df07['button'])){
for(;
_0x48ede0!==this;
_0x48ede0=_0x48ede0['parentNode']||this)if(0x1===_0x48ede0['nodeType']&&('click'!==_0x48df07['type']||!0x0!==_0x48ede0['disabled'])){
_0x3d9ff7=[],_0x148d2e={

};
for(_0x1e201c=0x0;
_0x1e201c<_0x591a57;
_0x1e201c++)_0x401061=_0x5d924f[_0x1e201c],_0x346e1d=_0x401061['selector']+'\x20',void 0x0===_0x148d2e[_0x346e1d]&&(_0x148d2e[_0x346e1d]=_0x401061['needsContext']?-0x1<_0x21f43c(_0x346e1d,this)['index'](_0x48ede0):_0x21f43c['find'](_0x346e1d,this,null,[_0x48ede0])['length']),_0x148d2e[_0x346e1d]&&_0x3d9ff7['push'](_0x401061);
_0x3d9ff7['length']&&_0x12234d['push']({
'elem':_0x48ede0,'handlers':_0x3d9ff7
});

}
}return _0x48ede0=this,_0x591a57<_0x5d924f['length']&&_0x12234d['push']({
'elem':_0x48ede0,'handlers':_0x5d924f['slice'](_0x591a57)
}),_0x12234d;

},'addProp':function(_0xee713f,_0x1e9af4){
Object['defineProperty'](_0x21f43c['Event']['prototype'],_0xee713f,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x21f43c['isFunction'](_0x1e9af4)?function(){
if(this['originalEvent'])return _0x1e9af4(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0xee713f];

},'set':function(_0x30e987){
Object['defineProperty'](this,_0xee713f,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x30e987
});

}
});

},'fix':function(_0x3d41f6){
return _0x3d41f6[_0x21f43c['expando']]?_0x3d41f6:new _0x21f43c['Event'](_0x3d41f6);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x284591()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x284591()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x3a57a5(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x1e4575){
return _0x3a57a5(_0x1e4575['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x3d86d1){
void 0x0!==_0x3d86d1['result']&&_0x3d86d1['originalEvent']&&(_0x3d86d1['originalEvent']['returnValue']=_0x3d86d1['result']);

}
}
}
},_0x21f43c['removeEvent']=function(_0x130f29,_0x4a7b30,_0x3758bd){
_0x130f29['removeEventListener']&&_0x130f29['removeEventListener'](_0x4a7b30,_0x3758bd);

},_0x21f43c['Event']=function(_0x50a0d3,_0x196dfb){
return this instanceof _0x21f43c['Event']?(_0x50a0d3&&_0x50a0d3['type']?(this['originalEvent']=_0x50a0d3,this['type']=_0x50a0d3['type'],this['isDefaultPrevented']=_0x50a0d3['defaultPrevented']||void 0x0===_0x50a0d3['defaultPrevented']&&!0x1===_0x50a0d3['returnValue']?_0x547201:_0x155737,this['target']=_0x50a0d3['target']&&0x3===_0x50a0d3['target']['nodeType']?_0x50a0d3['target']['parentNode']:_0x50a0d3['target'],this['currentTarget']=_0x50a0d3['currentTarget'],this['relatedTarget']=_0x50a0d3['relatedTarget']):this['type']=_0x50a0d3,_0x196dfb&&_0x21f43c['extend'](this,_0x196dfb),this['timeStamp']=_0x50a0d3&&_0x50a0d3['timeStamp']||_0x21f43c['now'](),void(this[_0x21f43c['expando']]=!0x0)):new _0x21f43c['Event'](_0x50a0d3,_0x196dfb);

},_0x21f43c['Event']['prototype']={
'constructor':_0x21f43c['Event'],'isDefaultPrevented':_0x155737,'isPropagationStopped':_0x155737,'isImmediatePropagationStopped':_0x155737,'isSimulated':!0x1,'preventDefault':function(){
var _0x2f837a=this['originalEvent'];
this['isDefaultPrevented']=_0x547201,_0x2f837a&&!this['isSimulated']&&_0x2f837a['preventDefault']();

},'stopPropagation':function(){
var _0x340a6d=this['originalEvent'];
this['isPropagationStopped']=_0x547201,_0x340a6d&&!this['isSimulated']&&_0x340a6d['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x3e7f46=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x547201,_0x3e7f46&&!this['isSimulated']&&_0x3e7f46['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x21f43c['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x13806e){
var _0x555351=_0x13806e['button'];
return null==_0x13806e['which']&&_0x209bae['test'](_0x13806e['type'])?null!=_0x13806e['charCode']?_0x13806e['charCode']:_0x13806e['keyCode']:!_0x13806e['which']&&void 0x0!==_0x555351&&_0x4b1b94['test'](_0x13806e['type'])?0x1&_0x555351?0x1:0x2&_0x555351?0x3:0x4&_0x555351?0x2:0x0:_0x13806e['which'];

}
},_0x21f43c['event']['addProp']),_0x21f43c['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x24c49c,_0x6c00f2){
_0x21f43c['event']['special'][_0x24c49c]={
'delegateType':_0x6c00f2,'bindType':_0x6c00f2,'handle':function(_0x1279eb){
var _0x183bdf,_0x342dcb=_0x1279eb['relatedTarget'],_0x3224c0=_0x1279eb['handleObj'];
return _0x342dcb&&(_0x342dcb===this||_0x21f43c['contains'](this,_0x342dcb))||(_0x1279eb['type']=_0x3224c0['origType'],_0x183bdf=_0x3224c0['handler']['apply'](this,arguments),_0x1279eb['type']=_0x6c00f2),_0x183bdf;

}
};

}),_0x21f43c['fn']['extend']({
'on':function(_0x1f297e,_0x3f073f,_0x2523bd,_0x31f7fa){
return _0x4e1270(this,_0x1f297e,_0x3f073f,_0x2523bd,_0x31f7fa);

},'one':function(_0x5eaae1,_0x2e9224,_0x4fb807,_0x37f191){
return _0x4e1270(this,_0x5eaae1,_0x2e9224,_0x4fb807,_0x37f191,0x1);

},'off':function(_0x4b11d4,_0x33e62c,_0xc54819){
var _0x3f7f9f,_0x4000db;
if(_0x4b11d4&&_0x4b11d4['preventDefault']&&_0x4b11d4['handleObj'])return _0x3f7f9f=_0x4b11d4['handleObj'],_0x21f43c(_0x4b11d4['delegateTarget'])['off'](_0x3f7f9f['namespace']?_0x3f7f9f['origType']+'.'+_0x3f7f9f['namespace']:_0x3f7f9f['origType'],_0x3f7f9f['selector'],_0x3f7f9f['handler']),this;
if('object'==typeof _0x4b11d4){
for(_0x4000db in _0x4b11d4)this['off'](_0x4000db,_0x33e62c,_0x4b11d4[_0x4000db]);
return this;

}return!0x1!==_0x33e62c&&'function'!=typeof _0x33e62c||(_0xc54819=_0x33e62c,_0x33e62c=void 0x0),!0x1===_0xc54819&&(_0xc54819=_0x155737),this['each'](function(){
_0x21f43c['event']['remove'](this,_0x4b11d4,_0xc54819,_0x33e62c);

});

}
});
var _0x249998=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x573ded=/<script|<style|<link/i,_0x3561c3=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x35624d=/^true\/(.*)/,_0x1efae6=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x21f43c['extend']({
'htmlPrefilter':function(_0x125382){
return _0x125382['replace'](_0x249998,'<$1></$2>');

},'clone':function(_0x3923b6,_0x51e7ad,_0x551158){
var _0x4756da,_0x5c7b33,_0x698f05,_0x3eea6f,_0x61e58b=_0x3923b6['cloneNode'](!0x0),_0x57895c=_0x21f43c['contains'](_0x3923b6['ownerDocument'],_0x3923b6);
if(!_0x44c67f['noCloneChecked']&&!(0x1!==_0x3923b6['nodeType']&&0xb!==_0x3923b6['nodeType']||_0x21f43c['isXMLDoc'](_0x3923b6))){
_0x3eea6f=_0x2ce93c(_0x61e58b),_0x698f05=_0x2ce93c(_0x3923b6),_0x4756da=0x0;
for(_0x5c7b33=_0x698f05['length'];
_0x4756da<_0x5c7b33;
_0x4756da++){
var _0x2feabc=_0x698f05[_0x4756da],_0x6cf732=_0x3eea6f[_0x4756da],_0x1b722=_0x6cf732['nodeName']['toLowerCase']();
'input'===_0x1b722&&_0x23718a['test'](_0x2feabc['type'])?_0x6cf732['checked']=_0x2feabc['checked']:'input'!==_0x1b722&&'textarea'!==_0x1b722||(_0x6cf732['defaultValue']=_0x2feabc['defaultValue']);

}
}if(_0x51e7ad){
if(_0x551158){
_0x698f05=_0x698f05||_0x2ce93c(_0x3923b6),_0x3eea6f=_0x3eea6f||_0x2ce93c(_0x61e58b),_0x4756da=0x0;
for(_0x5c7b33=_0x698f05['length'];
_0x4756da<_0x5c7b33;
_0x4756da++)_0x1e6574(_0x698f05[_0x4756da],_0x3eea6f[_0x4756da]);

}else _0x1e6574(_0x3923b6,_0x61e58b);

}return _0x3eea6f=_0x2ce93c(_0x61e58b,'script'),0x0<_0x3eea6f['length']&&_0xede321(_0x3eea6f,!_0x57895c&&_0x2ce93c(_0x3923b6,'script')),_0x61e58b;

},'cleanData':function(_0x22040f){
for(var _0x68f1dc,_0x4fd69b,_0x5c07ce,_0x5b82d5=_0x21f43c['event']['special'],_0x2b5187=0x0;
void 0x0!==(_0x4fd69b=_0x22040f[_0x2b5187]);
_0x2b5187++)if(_0xd774a4(_0x4fd69b)){
if(_0x68f1dc=_0x4fd69b[_0x1c61ec['expando']]){
if(_0x68f1dc['events']){
for(_0x5c07ce in _0x68f1dc['events'])_0x5b82d5[_0x5c07ce]?_0x21f43c['event']['remove'](_0x4fd69b,_0x5c07ce):_0x21f43c['removeEvent'](_0x4fd69b,_0x5c07ce,_0x68f1dc['handle']);

}_0x4fd69b[_0x1c61ec['expando']]=void 0x0;

}_0x4fd69b[_0x13cad4['expando']]&&(_0x4fd69b[_0x13cad4['expando']]=void 0x0);

}
}
}),_0x21f43c['fn']['extend']({
'detach':function(_0x2db336){
return _0x3f2b06(this,_0x2db336,!0x0);

},'remove':function(_0x4deb68){
return _0x3f2b06(this,_0x4deb68);

},'text':function(_0x442271){
return _0x2e78a0(this,function(_0x54d73f){
return void 0x0===_0x54d73f?_0x21f43c['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x54d73f);

});

},null,_0x442271,arguments['length']);

},'append':function(){
return _0x791e3e(this,arguments,function(_0x30cdea){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x40ec32(this,_0x30cdea)['appendChild'](_0x30cdea);

});

},'prepend':function(){
return _0x791e3e(this,arguments,function(_0x475247){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0xf66c38=_0x40ec32(this,_0x475247);
_0xf66c38['insertBefore'](_0x475247,_0xf66c38['firstChild']);

}
});

},'before':function(){
return _0x791e3e(this,arguments,function(_0x308630){
this['parentNode']&&this['parentNode']['insertBefore'](_0x308630,this);

});

},'after':function(){
return _0x791e3e(this,arguments,function(_0x40c67f){
this['parentNode']&&this['parentNode']['insertBefore'](_0x40c67f,this['nextSibling']);

});

},'empty':function(){
for(var _0x3802a0,_0x38488b=0x0;
null!=(_0x3802a0=this[_0x38488b]);
_0x38488b++)0x1===_0x3802a0['nodeType']&&(_0x21f43c['cleanData'](_0x2ce93c(_0x3802a0,!0x1)),_0x3802a0['textContent']='');
return this;

},'clone':function(_0x17074a,_0x1ec9f5){
return _0x17074a=null!=_0x17074a&&_0x17074a,_0x1ec9f5=null==_0x1ec9f5?_0x17074a:_0x1ec9f5,this['map'](function(){
return _0x21f43c['clone'](this,_0x17074a,_0x1ec9f5);

});

},'html':function(_0x3dae40){
return _0x2e78a0(this,function(_0x2a6e67){
var _0x475103=this[0x0]||{

},_0x10fac7=0x0,_0x189276=this['length'];
if(void 0x0===_0x2a6e67&&0x1===_0x475103['nodeType'])return _0x475103['innerHTML'];
if('string'==typeof _0x2a6e67&&!_0x573ded['test'](_0x2a6e67)&&!_0x420aa5[(_0x2f47a2['exec'](_0x2a6e67)||['',''])[0x1]['toLowerCase']()]){
_0x2a6e67=_0x21f43c['htmlPrefilter'](_0x2a6e67);
try{
for(;
_0x10fac7<_0x189276;
_0x10fac7++)_0x475103=this[_0x10fac7]||{

},0x1===_0x475103['nodeType']&&(_0x21f43c['cleanData'](_0x2ce93c(_0x475103,!0x1)),_0x475103['innerHTML']=_0x2a6e67);
_0x475103=0x0;

}catch(_0x2aca6d){

}
}_0x475103&&this['empty']()['append'](_0x2a6e67);

},null,_0x3dae40,arguments['length']);

},'replaceWith':function(){
var _0x7aa6e4=[];
return _0x791e3e(this,arguments,function(_0x3391e0){
var _0x16356d=this['parentNode'];
0x0>_0x21f43c['inArray'](this,_0x7aa6e4)&&(_0x21f43c['cleanData'](_0x2ce93c(this)),_0x16356d&&_0x16356d['replaceChild'](_0x3391e0,this));

},_0x7aa6e4);

}
}),_0x21f43c['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x361162,_0x34a742){
_0x21f43c['fn'][_0x361162]=function(_0x4553bc){
for(var _0x2a49d8=[],_0x2dfcf8=_0x21f43c(_0x4553bc),_0x1c0dfe=_0x2dfcf8['length']-0x1,_0x2acb88=0x0;
_0x2acb88<=_0x1c0dfe;
_0x2acb88++)_0x4553bc=_0x2acb88===_0x1c0dfe?this:this['clone'](!0x0),_0x21f43c(_0x2dfcf8[_0x2acb88])[_0x34a742](_0x4553bc),_0x5771cb['apply'](_0x2a49d8,_0x4553bc['get']());
return this['pushStack'](_0x2a49d8);

};

});
var _0x32d28a=/^margin/,_0x593e1f=RegExp('^('+_0x27d591+')(?!px)[a-z%]+$','i'),_0x547d40=function(_0x19ab59){
var _0x16ee1d=_0x19ab59['ownerDocument']['defaultView'];
return _0x16ee1d&&_0x16ee1d['opener']||(_0x16ee1d=_0x5ecc1f),_0x16ee1d['getComputedStyle'](_0x19ab59);

},_0x127b2e=function(){
if(_0x16e928){
_0x16e928['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x16e928['innerHTML']='',_0x3b6b34['appendChild'](_0x4f951e);
var _0x3b63e9=_0x5ecc1f['getComputedStyle'](_0x16e928);
_0x45010e='1%'!==_0x3b63e9['top'],_0xfcd311='2px'===_0x3b63e9['marginLeft'],_0x33adaf='4px'===_0x3b63e9['width'],_0x16e928['style']['marginRight']='50%',_0x1b7cac='4px'===_0x3b63e9['marginRight'],_0x3b6b34['removeChild'](_0x4f951e),_0x16e928=null;

}
},_0x45010e,_0x33adaf,_0x1b7cac,_0xfcd311,_0x4f951e=_0xab4274['createElement']('div'),_0x16e928=_0xab4274['createElement']('div');
_0x16e928['style']&&(_0x16e928['style']['backgroundClip']='content-box',_0x16e928['cloneNode'](!0x0)['style']['backgroundClip']='',_0x44c67f['clearCloneStyle']='content-box'===_0x16e928['style']['backgroundClip'],_0x4f951e['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x4f951e['appendChild'](_0x16e928),_0x21f43c['extend'](_0x44c67f,{
'pixelPosition':function(){
return _0x127b2e(),_0x45010e;

},'boxSizingReliable':function(){
return _0x127b2e(),_0x33adaf;

},'pixelMarginRight':function(){
return _0x127b2e(),_0x1b7cac;

},'reliableMarginLeft':function(){
return _0x127b2e(),_0xfcd311;

}
})),!0x0;
var _0x1bd0cf=/^(none|table(?!-c[ea]).+)/,_0x595ec0=/^--/,_0x106f16={
'position':'absolute','visibility':'hidden','display':'block'
},_0x25e6e3={
'letterSpacing':'0','fontWeight':'400'
},_0x434a97=['Webkit','Moz','ms'],_0x454b00=_0xab4274['createElement']('div')['style'];
_0x21f43c['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x1f97e2,_0xb6feb5){
if(_0xb6feb5){
var _0x5a30e1=_0x1e97ab(_0x1f97e2,'opacity');
return''===_0x5a30e1?'1':_0x5a30e1;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x486a29,_0x419656,_0xf947ee,_0x12befe){
if(_0x486a29&&0x3!==_0x486a29['nodeType']&&0x8!==_0x486a29['nodeType']&&_0x486a29['style']){
var _0x23bc8e,_0x705b88,_0x45831d,_0x5ed0bd=_0x21f43c['camelCase'](_0x419656),_0x2e524e=_0x595ec0['test'](_0x419656),_0x39b211=_0x486a29['style'];
return _0x2e524e||(_0x419656=_0x8cb66f(_0x5ed0bd)),_0x45831d=_0x21f43c['cssHooks'][_0x419656]||_0x21f43c['cssHooks'][_0x5ed0bd],void 0x0===_0xf947ee?_0x45831d&&'get'in _0x45831d&&void 0x0!==(_0x23bc8e=_0x45831d['get'](_0x486a29,!0x1,_0x12befe))?_0x23bc8e:_0x39b211[_0x419656]:(_0x705b88=typeof _0xf947ee,'string'===_0x705b88&&(_0x23bc8e=_0x2ee73c['exec'](_0xf947ee))&&_0x23bc8e[0x1]&&(_0xf947ee=_0x2a4861(_0x486a29,_0x419656,_0x23bc8e),_0x705b88='number'),null!=_0xf947ee&&_0xf947ee===_0xf947ee&&('number'===_0x705b88&&(_0xf947ee+=_0x23bc8e&&_0x23bc8e[0x3]||(_0x21f43c['cssNumber'][_0x5ed0bd]?'':'px')),_0x44c67f['clearCloneStyle']||''!==_0xf947ee||0x0!==_0x419656['indexOf']('background')||(_0x39b211[_0x419656]='inherit'),_0x45831d&&'set'in _0x45831d&&void 0x0===(_0xf947ee=_0x45831d['set'](_0x486a29,_0xf947ee,_0x12befe))||(_0x2e524e?_0x39b211['setProperty'](_0x419656,_0xf947ee):_0x39b211[_0x419656]=_0xf947ee)),void 0x0);

}
},'css':function(_0x5dc588,_0x9fdb52,_0x4f4ade,_0x41cdc0){
var _0x48871e,_0x58b97a,_0xf5609b,_0x3c4af2=_0x21f43c['camelCase'](_0x9fdb52);
return _0x595ec0['test'](_0x9fdb52)||(_0x9fdb52=_0x8cb66f(_0x3c4af2)),_0xf5609b=_0x21f43c['cssHooks'][_0x9fdb52]||_0x21f43c['cssHooks'][_0x3c4af2],_0xf5609b&&'get'in _0xf5609b&&(_0x48871e=_0xf5609b['get'](_0x5dc588,!0x0,_0x4f4ade)),void 0x0===_0x48871e&&(_0x48871e=_0x1e97ab(_0x5dc588,_0x9fdb52,_0x41cdc0)),'normal'===_0x48871e&&_0x9fdb52 in _0x25e6e3&&(_0x48871e=_0x25e6e3[_0x9fdb52]),''===_0x4f4ade||_0x4f4ade?(_0x58b97a=parseFloat(_0x48871e),!0x0===_0x4f4ade||isFinite(_0x58b97a)?_0x58b97a||0x0:_0x48871e):_0x48871e;

}
}),_0x21f43c['each'](['height','width'],function(_0x4b941f,_0x3fb149){
_0x21f43c['cssHooks'][_0x3fb149]={
'get':function(_0x76c5c1,_0x280f73,_0x3dae1f){
if(_0x280f73)return!_0x1bd0cf['test'](_0x21f43c['css'](_0x76c5c1,'display'))||_0x76c5c1['getClientRects']()['length']&&_0x76c5c1['getBoundingClientRect']()['width']?_0x1d966d(_0x76c5c1,_0x3fb149,_0x3dae1f):_0x27ff2d(_0x76c5c1,_0x106f16,function(){
return _0x1d966d(_0x76c5c1,_0x3fb149,_0x3dae1f);

});

},'set':function(_0x3eb067,_0x5258ad,_0x3112ab){
var _0x2d321a,_0x56d3cf=_0x3112ab&&_0x547d40(_0x3eb067);
return _0x3112ab=_0x3112ab&&_0x40a8ba(_0x3eb067,_0x3fb149,_0x3112ab,'border-box'===_0x21f43c['css'](_0x3eb067,'boxSizing',!0x1,_0x56d3cf),_0x56d3cf),(_0x3112ab&&(_0x2d321a=_0x2ee73c['exec'](_0x5258ad))&&'px'!==(_0x2d321a[0x3]||'px')&&(_0x3eb067['style'][_0x3fb149]=_0x5258ad,_0x5258ad=_0x21f43c['css'](_0x3eb067,_0x3fb149)),_0x4c6489(_0x3eb067,_0x5258ad,_0x3112ab));

}
};

}),_0x21f43c['cssHooks']['marginLeft']=_0x5ea6f8(_0x44c67f['reliableMarginLeft'],function(_0x1a3f31,_0x4986de){
if(_0x4986de)return(parseFloat(_0x1e97ab(_0x1a3f31,'marginLeft'))||_0x1a3f31['getBoundingClientRect']()['left']-_0x27ff2d(_0x1a3f31,{
'marginLeft':0x0
},function(){
return _0x1a3f31['getBoundingClientRect']()['left'];

}))+'px';

}),_0x21f43c['each']({
'margin':'','padding':'','border':'Width'
},function(_0x5aa5d1,_0x2bbc8f){
_0x21f43c['cssHooks'][_0x5aa5d1+_0x2bbc8f]={
'expand':function(_0x35c8fa){
var _0x5f0383=0x0,_0x22c57e={

};
for(_0x35c8fa='string'==typeof _0x35c8fa?_0x35c8fa['split']('\x20'):[_0x35c8fa];
0x4>_0x5f0383;
_0x5f0383++)_0x22c57e[_0x5aa5d1+_0x5031cf[_0x5f0383]+_0x2bbc8f]=_0x35c8fa[_0x5f0383]||_0x35c8fa[_0x5f0383-0x2]||_0x35c8fa[0x0];
return _0x22c57e;

}
},_0x32d28a['test'](_0x5aa5d1)||(_0x21f43c['cssHooks'][_0x5aa5d1+_0x2bbc8f]['set']=_0x4c6489);

}),_0x21f43c['fn']['extend']({
'css':function(_0x322b3a,_0x42415e){
return _0x2e78a0(this,function(_0x4c105a,_0x4bd8cd,_0x40e08d){
var _0x528120,_0x4a1421={

},_0x24ddc9=0x0;
if(Array['isArray'](_0x4bd8cd)){
_0x40e08d=_0x547d40(_0x4c105a);
for(_0x528120=_0x4bd8cd['length'];
_0x24ddc9<_0x528120;
_0x24ddc9++)_0x4a1421[_0x4bd8cd[_0x24ddc9]]=_0x21f43c['css'](_0x4c105a,_0x4bd8cd[_0x24ddc9],!0x1,_0x40e08d);
return _0x4a1421;

}return void 0x0!==_0x40e08d?_0x21f43c['style'](_0x4c105a,_0x4bd8cd,_0x40e08d):_0x21f43c['css'](_0x4c105a,_0x4bd8cd);

},_0x322b3a,_0x42415e,0x1<arguments['length']);

}
}),_0x21f43c['Tween']=_0x2c3d41,_0x2c3d41['prototype']={
'constructor':_0x2c3d41,'init':function(_0x30084f,_0x5a65c7,_0x321fd4,_0x122206,_0x5133ff,_0x47f551){
this['elem']=_0x30084f,this['prop']=_0x321fd4,this['easing']=_0x5133ff||_0x21f43c['easing']['_default'],this['options']=_0x5a65c7,this['start']=this['now']=this['cur'](),this['end']=_0x122206,this['unit']=_0x47f551||(_0x21f43c['cssNumber'][_0x321fd4]?'':'px');

},'cur':function(){
var _0x5f4575=_0x2c3d41['propHooks'][this['prop']];
return _0x5f4575&&_0x5f4575['get']?_0x5f4575['get'](this):_0x2c3d41['propHooks']['_default']['get'](this);

},'run':function(_0x35db49){
var _0x4136ce,_0x2a26c3=_0x2c3d41['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x4136ce=_0x21f43c['easing'][this['easing']](_0x35db49,this['options']['duration']*_0x35db49,0x0,0x1,this['options']['duration']):this['pos']=_0x4136ce=_0x35db49,this['now']=(this['end']-this['start'])*_0x4136ce+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x2a26c3&&_0x2a26c3['set']?_0x2a26c3['set'](this):_0x2c3d41['propHooks']['_default']['set'](this),this;

}
},_0x2c3d41['prototype']['init']['prototype']=_0x2c3d41['prototype'],_0x2c3d41['propHooks']={
'_default':{
'get':function(_0xe19823){
var _0x38052c;
return 0x1!==_0xe19823['elem']['nodeType']||null!=_0xe19823['elem'][_0xe19823['prop']]&&null==_0xe19823['elem']['style'][_0xe19823['prop']]?_0xe19823['elem'][_0xe19823['prop']]:(_0x38052c=_0x21f43c['css'](_0xe19823['elem'],_0xe19823['prop'],''),_0x38052c&&'auto'!==_0x38052c?_0x38052c:0x0);

},'set':function(_0x9335a9){
_0x21f43c['fx']['step'][_0x9335a9['prop']]?_0x21f43c['fx']['step'][_0x9335a9['prop']](_0x9335a9):0x1!==_0x9335a9['elem']['nodeType']||null==_0x9335a9['elem']['style'][_0x21f43c['cssProps'][_0x9335a9['prop']]]&&!_0x21f43c['cssHooks'][_0x9335a9['prop']]?_0x9335a9['elem'][_0x9335a9['prop']]=_0x9335a9['now']:_0x21f43c['style'](_0x9335a9['elem'],_0x9335a9['prop'],_0x9335a9['now']+_0x9335a9['unit']);

}
}
},_0x2c3d41['propHooks']['scrollTop']=_0x2c3d41['propHooks']['scrollLeft']={
'set':function(_0x32c3cf){
_0x32c3cf['elem']['nodeType']&&_0x32c3cf['elem']['parentNode']&&(_0x32c3cf['elem'][_0x32c3cf['prop']]=_0x32c3cf['now']);

}
},_0x21f43c['easing']={
'linear':function(_0x2c6a8c){
return _0x2c6a8c;

},'swing':function(_0x44a49d){
return 0.5-Math['cos'](_0x44a49d*Math['PI'])/0x2;

},'_default':'swing'
},_0x21f43c['fx']=_0x2c3d41['prototype']['init'],_0x21f43c['fx']['step']={

};
var _0x37492f,_0x33d7ef,_0x14afb1=/^(?:toggle|show|hide)$/,_0x369434=/queueHooks$/;
_0x21f43c['Animation']=_0x21f43c['extend'](_0x71c655,{
'tweeners':{
'*':[function(_0x531865,_0x869f59){
var _0x538417=this['createTween'](_0x531865,_0x869f59);
return _0x2a4861(_0x538417['elem'],_0x531865,_0x2ee73c['exec'](_0x869f59),_0x538417),_0x538417;

}]
},'tweener':function(_0x1fb85d,_0x2748c0){
_0x21f43c['isFunction'](_0x1fb85d)?(_0x2748c0=_0x1fb85d,_0x1fb85d=['*']):_0x1fb85d=_0x1fb85d['match'](_0x40cecd);
for(var _0x7c86a0,_0x382f02=0x0,_0x4b8549=_0x1fb85d['length'];
_0x382f02<_0x4b8549;
_0x382f02++)_0x7c86a0=_0x1fb85d[_0x382f02],_0x71c655['tweeners'][_0x7c86a0]=_0x71c655['tweeners'][_0x7c86a0]||[],_0x71c655['tweeners'][_0x7c86a0]['unshift'](_0x2748c0);

},'prefilters':[function(_0x1558f3,_0x398650,_0x44c12c){
var _0x513860,_0x145cf0,_0x28d157,_0x4745f0,_0x4c767f,_0x56c395,_0x2544ce,_0x2af5e5,_0xd36c58='width'in _0x398650||'height'in _0x398650,_0x1db21c=this,_0x632647={

},_0x178881=_0x1558f3['style'],_0x31635d=_0x1558f3['nodeType']&&_0x35801c(_0x1558f3),_0x248fb7=_0x1c61ec['get'](_0x1558f3,'fxshow');
_0x44c12c['queue']||(_0x4745f0=_0x21f43c['_queueHooks'](_0x1558f3,'fx'),null==_0x4745f0['unqueued']&&(_0x4745f0['unqueued']=0x0,_0x4c767f=_0x4745f0['empty']['fire'],_0x4745f0['empty']['fire']=function(){
_0x4745f0['unqueued']||_0x4c767f();

}),_0x4745f0['unqueued']++,_0x1db21c['always'](function(){
_0x1db21c['always'](function(){
_0x4745f0['unqueued']--,_0x21f43c['queue'](_0x1558f3,'fx')['length']||_0x4745f0['empty']['fire']();

});

}));
for(_0x513860 in _0x398650)if(_0x145cf0=_0x398650[_0x513860],_0x14afb1['test'](_0x145cf0)){
if(delete _0x398650[_0x513860],_0x28d157=_0x28d157||'toggle'===_0x145cf0,_0x145cf0===(_0x31635d?'hide':'show')){
if('show'!==_0x145cf0||!_0x248fb7||void 0x0===_0x248fb7[_0x513860])continue;
_0x31635d=!0x0;

}_0x632647[_0x513860]=_0x248fb7&&_0x248fb7[_0x513860]||_0x21f43c['style'](_0x1558f3,_0x513860);

}if(_0x56c395=!_0x21f43c['isEmptyObject'](_0x398650),_0x56c395||!_0x21f43c['isEmptyObject'](_0x632647)){
for(_0x513860 in(_0xd36c58&&0x1===_0x1558f3['nodeType']&&(_0x44c12c['overflow']=[_0x178881['overflow'],_0x178881['overflowX'],_0x178881['overflowY']],_0x2544ce=_0x248fb7&&_0x248fb7['display'],null==_0x2544ce&&(_0x2544ce=_0x1c61ec['get'](_0x1558f3,'display')),_0x2af5e5=_0x21f43c['css'](_0x1558f3,'display'),'none'===_0x2af5e5&&(_0x2544ce?_0x2af5e5=_0x2544ce:(_0x439e6e([_0x1558f3],!0x0),_0x2544ce=_0x1558f3['style']['display']||_0x2544ce,_0x2af5e5=_0x21f43c['css'](_0x1558f3,'display'),_0x439e6e([_0x1558f3]))),('inline'===_0x2af5e5||'inline-block'===_0x2af5e5&&null!=_0x2544ce)&&'none'===_0x21f43c['css'](_0x1558f3,'float')&&(_0x56c395||(_0x1db21c['done'](function(){
_0x178881['display']=_0x2544ce;

}),null==_0x2544ce&&(_0x2af5e5=_0x178881['display'],_0x2544ce='none'===_0x2af5e5?'':_0x2af5e5)),_0x178881['display']='inline-block')),_0x44c12c['overflow']&&(_0x178881['overflow']='hidden',_0x1db21c['always'](function(){
_0x178881['overflow']=_0x44c12c['overflow'][0x0],_0x178881['overflowX']=_0x44c12c['overflow'][0x1],_0x178881['overflowY']=_0x44c12c['overflow'][0x2];

})),_0x56c395=!0x1,_0x632647))_0x56c395||(_0x248fb7?'hidden'in _0x248fb7&&(_0x31635d=_0x248fb7['hidden']):_0x248fb7=_0x1c61ec['access'](_0x1558f3,'fxshow',{
'display':_0x2544ce
}),_0x28d157&&(_0x248fb7['hidden']=!_0x31635d),_0x31635d&&_0x439e6e([_0x1558f3],!0x0),_0x1db21c['done'](function(){
_0x31635d||_0x439e6e([_0x1558f3]),_0x1c61ec['remove'](_0x1558f3,'fxshow');
for(_0x513860 in _0x632647)_0x21f43c['style'](_0x1558f3,_0x513860,_0x632647[_0x513860]);

})),_0x56c395=_0x575bfd(_0x31635d?_0x248fb7[_0x513860]:0x0,_0x513860,_0x1db21c),_0x513860 in _0x248fb7||(_0x248fb7[_0x513860]=_0x56c395['start'],_0x31635d&&(_0x56c395['end']=_0x56c395['start'],_0x56c395['start']=0x0));

}
}],'prefilter':function(_0x49e595,_0x549df1){
_0x549df1?_0x71c655['prefilters']['unshift'](_0x49e595):_0x71c655['prefilters']['push'](_0x49e595);

}
}),_0x21f43c['speed']=function(_0x1d09eb,_0x44ed3f,_0x433fdd){
var _0x53787e=_0x1d09eb&&'object'==typeof _0x1d09eb?_0x21f43c['extend']({

},_0x1d09eb):{
'complete':_0x433fdd||!_0x433fdd&&_0x44ed3f||_0x21f43c['isFunction'](_0x1d09eb)&&_0x1d09eb,'duration':_0x1d09eb,'easing':_0x433fdd&&_0x44ed3f||_0x44ed3f&&!_0x21f43c['isFunction'](_0x44ed3f)&&_0x44ed3f
};
return _0x21f43c['fx']['off']?_0x53787e['duration']=0x0:'number'!=typeof _0x53787e['duration']&&(_0x53787e['duration']in _0x21f43c['fx']['speeds']?_0x53787e['duration']=_0x21f43c['fx']['speeds'][_0x53787e['duration']]:_0x53787e['duration']=_0x21f43c['fx']['speeds']['_default']),null!=_0x53787e['queue']&&!0x0!==_0x53787e['queue']||(_0x53787e['queue']='fx'),_0x53787e['old']=_0x53787e['complete'],_0x53787e['complete']=function(){
_0x21f43c['isFunction'](_0x53787e['old'])&&_0x53787e['old']['call'](this),_0x53787e['queue']&&_0x21f43c['dequeue'](this,_0x53787e['queue']);

},_0x53787e;

},_0x21f43c['fn']['extend']({
'fadeTo':function(_0x11d771,_0x4790fc,_0xdbd28f,_0x1e829a){
return this['filter'](_0x35801c)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x4790fc
},_0x11d771,_0xdbd28f,_0x1e829a);

},'animate':function(_0x2deaa9,_0x38bc07,_0x3bf5c6,_0x31bd17){
var _0x4d9609=_0x21f43c['isEmptyObject'](_0x2deaa9),_0x43474d=_0x21f43c['speed'](_0x38bc07,_0x3bf5c6,_0x31bd17);
return _0x38bc07=function(){
var _0x25ca3b=_0x71c655(this,_0x21f43c['extend']({

},_0x2deaa9),_0x43474d);
(_0x4d9609||_0x1c61ec['get'](this,'finish'))&&_0x25ca3b['stop'](!0x0);

},(_0x38bc07['finish']=_0x38bc07,_0x4d9609||!0x1===_0x43474d['queue']?this['each'](_0x38bc07):this['queue'](_0x43474d['queue'],_0x38bc07));

},'stop':function(_0x4981c6,_0x52fbde,_0x35d11e){
var _0xc94e30=function(_0x2c5509){
var _0x501dbc=_0x2c5509['stop'];
delete _0x2c5509['stop'],_0x501dbc(_0x35d11e);

};
return'string'!=typeof _0x4981c6&&(_0x35d11e=_0x52fbde,_0x52fbde=_0x4981c6,_0x4981c6=void 0x0),_0x52fbde&&!0x1!==_0x4981c6&&this['queue'](_0x4981c6||'fx',[]),this['each'](function(){
var _0x3fcb63=!0x0,_0xa2c815=null!=_0x4981c6&&_0x4981c6+'queueHooks',_0x4c6af8=_0x21f43c['timers'],_0x56001e=_0x1c61ec['get'](this);
if(_0xa2c815)_0x56001e[_0xa2c815]&&_0x56001e[_0xa2c815]['stop']&&_0xc94e30(_0x56001e[_0xa2c815]);
else{
for(_0xa2c815 in _0x56001e)_0x56001e[_0xa2c815]&&_0x56001e[_0xa2c815]['stop']&&_0x369434['test'](_0xa2c815)&&_0xc94e30(_0x56001e[_0xa2c815]);

}for(_0xa2c815=_0x4c6af8['length'];
_0xa2c815--;
)_0x4c6af8[_0xa2c815]['elem']!==this||null!=_0x4981c6&&_0x4c6af8[_0xa2c815]['queue']!==_0x4981c6||(_0x4c6af8[_0xa2c815]['anim']['stop'](_0x35d11e),_0x3fcb63=!0x1,_0x4c6af8['splice'](_0xa2c815,0x1));
!_0x3fcb63&&_0x35d11e||_0x21f43c['dequeue'](this,_0x4981c6);

});

},'finish':function(_0x3c88e8){
return!0x1!==_0x3c88e8&&(_0x3c88e8=_0x3c88e8||'fx'),this['each'](function(){
var _0x55e218,_0x37fb66=_0x1c61ec['get'](this),_0x560cf9=_0x37fb66[_0x3c88e8+'queue'];
_0x55e218=_0x37fb66[_0x3c88e8+'queueHooks'];
var _0x58eeaa=_0x21f43c['timers'],_0x347984=_0x560cf9?_0x560cf9['length']:0x0;
_0x37fb66['finish']=!0x0,_0x21f43c['queue'](this,_0x3c88e8,[]),_0x55e218&&_0x55e218['stop']&&_0x55e218['stop']['call'](this,!0x0);
for(_0x55e218=_0x58eeaa['length'];
_0x55e218--;
)_0x58eeaa[_0x55e218]['elem']===this&&_0x58eeaa[_0x55e218]['queue']===_0x3c88e8&&(_0x58eeaa[_0x55e218]['anim']['stop'](!0x0),_0x58eeaa['splice'](_0x55e218,0x1));
for(_0x55e218=0x0;
_0x55e218<_0x347984;
_0x55e218++)_0x560cf9[_0x55e218]&&_0x560cf9[_0x55e218]['finish']&&_0x560cf9[_0x55e218]['finish']['call'](this);
delete _0x37fb66['finish'];

});

}
}),_0x21f43c['each'](['toggle','show','hide'],function(_0x129c53,_0x259b05){
var _0x1fb029=_0x21f43c['fn'][_0x259b05];
_0x21f43c['fn'][_0x259b05]=function(_0x1afb23,_0x2abd13,_0x4614cf){
return null==_0x1afb23||'boolean'==typeof _0x1afb23?_0x1fb029['apply'](this,arguments):this['animate'](_0x40ee09(_0x259b05,!0x0),_0x1afb23,_0x2abd13,_0x4614cf);

};

}),_0x21f43c['each']({
'slideDown':_0x40ee09('show'),'slideUp':_0x40ee09('hide'),'slideToggle':_0x40ee09('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x29cf29,_0x3e9cfb){
_0x21f43c['fn'][_0x29cf29]=function(_0x48d2b8,_0x28fec1,_0xa0cb79){
return this['animate'](_0x3e9cfb,_0x48d2b8,_0x28fec1,_0xa0cb79);

};

}),_0x21f43c['timers']=[],_0x21f43c['fx']['tick']=function(){
var _0x311e45,_0x3a3c49=0x0,_0x5def3e=_0x21f43c['timers'];
for(_0x37492f=_0x21f43c['now']();
_0x3a3c49<_0x5def3e['length'];
_0x3a3c49++)_0x311e45=_0x5def3e[_0x3a3c49],_0x311e45()||_0x5def3e[_0x3a3c49]!==_0x311e45||_0x5def3e['splice'](_0x3a3c49--,0x1);
_0x5def3e['length']||_0x21f43c['fx']['stop'](),_0x37492f=void 0x0;

},_0x21f43c['fx']['timer']=function(_0x3fcb94){
_0x21f43c['timers']['push'](_0x3fcb94),_0x21f43c['fx']['start']();

},_0x21f43c['fx']['interval']=0xd,_0x21f43c['fx']['start']=function(){
_0x33d7ef||(_0x33d7ef=!0x0,_0x23b558());

},_0x21f43c['fx']['stop']=function(){
_0x33d7ef=null;

},_0x21f43c['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x21f43c['fn']['delay']=function(_0x59c841,_0x14ecee){
return _0x59c841=_0x21f43c['fx']?_0x21f43c['fx']['speeds'][_0x59c841]||_0x59c841:_0x59c841,_0x14ecee=_0x14ecee||'fx',this['queue'](_0x14ecee,function(_0x1d658c,_0x4bbd62){
var _0x25a89f=_0x5ecc1f['setTimeout'](_0x1d658c,_0x59c841);
_0x4bbd62['stop']=function(){
_0x5ecc1f['clearTimeout'](_0x25a89f);

};

});

};
var _0x36b6ce=_0xab4274['createElement']('input'),_0xed666a=_0xab4274['createElement']('select')['appendChild'](_0xab4274['createElement']('option'));
_0x36b6ce['type']='checkbox',_0x44c67f['checkOn']=''!==_0x36b6ce['value'],_0x44c67f['optSelected']=_0xed666a['selected'],_0x36b6ce=_0xab4274['createElement']('input'),_0x36b6ce['value']='t',_0x36b6ce['type']='radio',_0x44c67f['radioValue']='t'===_0x36b6ce['value'];
var _0x33737c,_0x1aae86=_0x21f43c['expr']['attrHandle'];
_0x21f43c['fn']['extend']({
'attr':function(_0x213dcf,_0xe09e70){
return _0x2e78a0(this,_0x21f43c['attr'],_0x213dcf,_0xe09e70,0x1<arguments['length']);

},'removeAttr':function(_0x27cb15){
return this['each'](function(){
_0x21f43c['removeAttr'](this,_0x27cb15);

});

}
}),_0x21f43c['extend']({
'attr':function(_0x4bad23,_0x13fbc1,_0x4164a9){
var _0x3542e2,_0x83a970,_0x145652=_0x4bad23['nodeType'];
if(0x3!==_0x145652&&0x8!==_0x145652&&0x2!==_0x145652)return'undefined'==typeof _0x4bad23['getAttribute']?_0x21f43c['prop'](_0x4bad23,_0x13fbc1,_0x4164a9):(0x1===_0x145652&&_0x21f43c['isXMLDoc'](_0x4bad23)||(_0x83a970=_0x21f43c['attrHooks'][_0x13fbc1['toLowerCase']()]||(_0x21f43c['expr']['match']['bool']['test'](_0x13fbc1)?_0x33737c:void 0x0)),void 0x0!==_0x4164a9?null===_0x4164a9?void _0x21f43c['removeAttr'](_0x4bad23,_0x13fbc1):_0x83a970&&'set'in _0x83a970&&void 0x0!==(_0x3542e2=_0x83a970['set'](_0x4bad23,_0x4164a9,_0x13fbc1))?_0x3542e2:(_0x4bad23['setAttribute'](_0x13fbc1,_0x4164a9+''),_0x4164a9):_0x83a970&&'get'in _0x83a970&&null!==(_0x3542e2=_0x83a970['get'](_0x4bad23,_0x13fbc1))?_0x3542e2:(_0x3542e2=_0x21f43c['find']['attr'](_0x4bad23,_0x13fbc1),null==_0x3542e2?void 0x0:_0x3542e2));

},'attrHooks':{
'type':{
'set':function(_0x50bcc8,_0x3063fb){
if(!_0x44c67f['radioValue']&&'radio'===_0x3063fb&&_0x3a57a5(_0x50bcc8,'input')){
var _0x3d0c07=_0x50bcc8['value'];
return _0x50bcc8['setAttribute']('type',_0x3063fb),_0x3d0c07&&(_0x50bcc8['value']=_0x3d0c07),_0x3063fb;

}
}
}
},'removeAttr':function(_0x539bee,_0x59429a){
var _0x4f8a20,_0x28b8c6=0x0,_0x292938=_0x59429a&&_0x59429a['match'](_0x40cecd);
if(_0x292938&&0x1===_0x539bee['nodeType']){
for(;
_0x4f8a20=_0x292938[_0x28b8c6++];
)_0x539bee['removeAttribute'](_0x4f8a20);

}
}
}),_0x33737c={
'set':function(_0x158835,_0x458592,_0x301778){
return!0x1===_0x458592?_0x21f43c['removeAttr'](_0x158835,_0x301778):_0x158835['setAttribute'](_0x301778,_0x301778),_0x301778;

}
},_0x21f43c['each'](_0x21f43c['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x2a7cc3,_0x343e80){
var _0x429eec=_0x1aae86[_0x343e80]||_0x21f43c['find']['attr'];
_0x1aae86[_0x343e80]=function(_0xd1e6bd,_0x3f0800,_0x4be938){
var _0x55fdd6,_0x335c3e,_0x1f59dc=_0x3f0800['toLowerCase']();
return _0x4be938||(_0x335c3e=_0x1aae86[_0x1f59dc],_0x1aae86[_0x1f59dc]=_0x55fdd6,_0x55fdd6=null!=_0x429eec(_0xd1e6bd,_0x3f0800,_0x4be938)?_0x1f59dc:null,_0x1aae86[_0x1f59dc]=_0x335c3e),_0x55fdd6;

};

});
var _0x34d6b6=/^(?:input|select|textarea|button)$/i,_0x54247f=/^(?:a|area)$/i;
_0x21f43c['fn']['extend']({
'prop':function(_0x153249,_0x346490){
return _0x2e78a0(this,_0x21f43c['prop'],_0x153249,_0x346490,0x1<arguments['length']);

},'removeProp':function(_0x323e6e){
return this['each'](function(){
delete this[_0x21f43c['propFix'][_0x323e6e]||_0x323e6e];

});

}
}),_0x21f43c['extend']({
'prop':function(_0x1f2735,_0x23a019,_0x190e7d){
var _0x25ce11,_0x3c41ca,_0x361a48=_0x1f2735['nodeType'];
if(0x3!==_0x361a48&&0x8!==_0x361a48&&0x2!==_0x361a48)return 0x1===_0x361a48&&_0x21f43c['isXMLDoc'](_0x1f2735)||(_0x23a019=_0x21f43c['propFix'][_0x23a019]||_0x23a019,_0x3c41ca=_0x21f43c['propHooks'][_0x23a019]),void 0x0!==_0x190e7d?_0x3c41ca&&'set'in _0x3c41ca&&void 0x0!==(_0x25ce11=_0x3c41ca['set'](_0x1f2735,_0x190e7d,_0x23a019))?_0x25ce11:_0x1f2735[_0x23a019]=_0x190e7d:_0x3c41ca&&'get'in _0x3c41ca&&null!==(_0x25ce11=_0x3c41ca['get'](_0x1f2735,_0x23a019))?_0x25ce11:_0x1f2735[_0x23a019];

},'propHooks':{
'tabIndex':{
'get':function(_0x3fb181){
var _0x2a7596=_0x21f43c['find']['attr'](_0x3fb181,'tabindex');
return _0x2a7596?parseInt(_0x2a7596,0xa):_0x34d6b6['test'](_0x3fb181['nodeName'])||_0x54247f['test'](_0x3fb181['nodeName'])&&_0x3fb181['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x44c67f['optSelected']||(_0x21f43c['propHooks']['selected']={
'get':function(_0xbadb90){
return _0xbadb90=_0xbadb90['parentNode'],(_0xbadb90&&_0xbadb90['parentNode']&&_0xbadb90['parentNode']['selectedIndex'],null);

},'set':function(_0x30aa12){
_0x30aa12=_0x30aa12['parentNode'],_0x30aa12&&(_0x30aa12['selectedIndex'],_0x30aa12['parentNode']&&_0x30aa12['parentNode']['selectedIndex']);

}
}),_0x21f43c['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x21f43c['propFix'][this['toLowerCase']()]=this;

}),_0x21f43c['fn']['extend']({
'addClass':function(_0x4db734){
var _0x1734e9,_0x2534cc,_0x1a67c4,_0x3d5a6c,_0x176aef,_0x23f685,_0x49a631=0x0;
if(_0x21f43c['isFunction'](_0x4db734))return this['each'](function(_0x355b57){
_0x21f43c(this)['addClass'](_0x4db734['call'](this,_0x355b57,_0x6534cb(this)));

});
if('string'==typeof _0x4db734&&_0x4db734){
for(_0x1734e9=_0x4db734['match'](_0x40cecd)||[];
_0x2534cc=this[_0x49a631++];
)if(_0x3d5a6c=_0x6534cb(_0x2534cc),_0x1a67c4=0x1===_0x2534cc['nodeType']&&'\x20'+_0x365b24(_0x3d5a6c)+'\x20'){
for(_0x23f685=0x0;
_0x176aef=_0x1734e9[_0x23f685++];
)0x0>_0x1a67c4['indexOf']('\x20'+_0x176aef+'\x20')&&(_0x1a67c4+=_0x176aef+'\x20');
_0x1a67c4=_0x365b24(_0x1a67c4),_0x3d5a6c!==_0x1a67c4&&_0x2534cc['setAttribute']('class',_0x1a67c4);

}
}return this;

},'removeClass':function(_0x1e5af7){
var _0x267925,_0x697c0e,_0x4f0d5f,_0x187861,_0x242fe8,_0x12b24b,_0x5e739d=0x0;
if(_0x21f43c['isFunction'](_0x1e5af7))return this['each'](function(_0x5c31f6){
_0x21f43c(this)['removeClass'](_0x1e5af7['call'](this,_0x5c31f6,_0x6534cb(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x1e5af7&&_0x1e5af7){
for(_0x267925=_0x1e5af7['match'](_0x40cecd)||[];
_0x697c0e=this[_0x5e739d++];
)if(_0x187861=_0x6534cb(_0x697c0e),_0x4f0d5f=0x1===_0x697c0e['nodeType']&&'\x20'+_0x365b24(_0x187861)+'\x20'){
for(_0x12b24b=0x0;
_0x242fe8=_0x267925[_0x12b24b++];
)for(;
-0x1<_0x4f0d5f['indexOf']('\x20'+_0x242fe8+'\x20');
)_0x4f0d5f=_0x4f0d5f['replace']('\x20'+_0x242fe8+'\x20','\x20');
_0x4f0d5f=_0x365b24(_0x4f0d5f),_0x187861!==_0x4f0d5f&&_0x697c0e['setAttribute']('class',_0x4f0d5f);

}
}return this;

},'toggleClass':function(_0x440976,_0x3861d3){
var _0x72e0c7=typeof _0x440976;
return'boolean'==typeof _0x3861d3&&'string'===_0x72e0c7?_0x3861d3?this['addClass'](_0x440976):this['removeClass'](_0x440976):_0x21f43c['isFunction'](_0x440976)?this['each'](function(_0x426ecd){
_0x21f43c(this)['toggleClass'](_0x440976['call'](this,_0x426ecd,_0x6534cb(this),_0x3861d3),_0x3861d3);

}):this['each'](function(){
var _0x2cac78,_0xb15c91,_0x444b3e,_0x5754a2;
if('string'===_0x72e0c7){
_0xb15c91=0x0,_0x444b3e=_0x21f43c(this);
for(_0x5754a2=_0x440976['match'](_0x40cecd)||[];
_0x2cac78=_0x5754a2[_0xb15c91++];
)_0x444b3e['hasClass'](_0x2cac78)?_0x444b3e['removeClass'](_0x2cac78):_0x444b3e['addClass'](_0x2cac78);

}else void 0x0!==_0x440976&&'boolean'!==_0x72e0c7||(_0x2cac78=_0x6534cb(this),_0x2cac78&&_0x1c61ec['set'](this,'__className__',_0x2cac78),this['setAttribute']&&this['setAttribute']('class',_0x2cac78||!0x1===_0x440976?'':_0x1c61ec['get'](this,'__className__')||''));

});

},'hasClass':function(_0x3cb644){
var _0x35c6ef,_0x4f4f7f=0x0;
for(_0x3cb644='\x20'+_0x3cb644+'\x20';
_0x35c6ef=this[_0x4f4f7f++];
)if(0x1===_0x35c6ef['nodeType']&&-0x1<('\x20'+_0x365b24(_0x6534cb(_0x35c6ef))+'\x20')['indexOf'](_0x3cb644))return!0x0;
return!0x1;

}
});
var _0x5f42f7=/\r/g;
_0x21f43c['fn']['extend']({
'val':function(_0x52693e){
var _0x4d825e,_0x3980a5,_0x1aaac9,_0x5c934a=this[0x0];
if(arguments['length'])return _0x1aaac9=_0x21f43c['isFunction'](_0x52693e),this['each'](function(_0xe11ecb){
var _0x53cc37;
0x1===this['nodeType']&&(_0x53cc37=_0x1aaac9?_0x52693e['call'](this,_0xe11ecb,_0x21f43c(this)['val']()):_0x52693e,null==_0x53cc37?_0x53cc37='':'number'==typeof _0x53cc37?_0x53cc37+='':Array['isArray'](_0x53cc37)&&(_0x53cc37=_0x21f43c['map'](_0x53cc37,function(_0x5e010a){
return null==_0x5e010a?'':_0x5e010a+'';

})),_0x4d825e=_0x21f43c['valHooks'][this['type']]||_0x21f43c['valHooks'][this['nodeName']['toLowerCase']()],_0x4d825e&&'set'in _0x4d825e&&void 0x0!==_0x4d825e['set'](this,_0x53cc37,'value')||(this['value']=_0x53cc37));

});
if(_0x5c934a)return _0x4d825e=_0x21f43c['valHooks'][_0x5c934a['type']]||_0x21f43c['valHooks'][_0x5c934a['nodeName']['toLowerCase']()],_0x4d825e&&'get'in _0x4d825e&&void 0x0!==(_0x3980a5=_0x4d825e['get'](_0x5c934a,'value'))?_0x3980a5:(_0x3980a5=_0x5c934a['value'],'string'==typeof _0x3980a5?_0x3980a5['replace'](_0x5f42f7,''):null==_0x3980a5?'':_0x3980a5);

}
}),_0x21f43c['extend']({
'valHooks':{
'option':{
'get':function(_0x3a0429){
var _0x352a9d=_0x21f43c['find']['attr'](_0x3a0429,'value');
return null!=_0x352a9d?_0x352a9d:_0x365b24(_0x21f43c['text'](_0x3a0429));

}
},'select':{
'get':function(_0x1980b5){
var _0x13c242,_0x21c83b,_0x238750=_0x1980b5['options'],_0x5bc926=_0x1980b5['selectedIndex'],_0x277029='select-one'===_0x1980b5['type'],_0x4aafe7=_0x277029?null:[],_0x30e3e0=_0x277029?_0x5bc926+0x1:_0x238750['length'];
for(_0x21c83b=0x0>_0x5bc926?_0x30e3e0:_0x277029?_0x5bc926:0x0;
_0x21c83b<_0x30e3e0;
_0x21c83b++)if(_0x13c242=_0x238750[_0x21c83b],(_0x13c242['selected']||_0x21c83b===_0x5bc926)&&!_0x13c242['disabled']&&(!_0x13c242['parentNode']['disabled']||!_0x3a57a5(_0x13c242['parentNode'],'optgroup'))){
if(_0x1980b5=_0x21f43c(_0x13c242)['val'](),_0x277029)return _0x1980b5;
_0x4aafe7['push'](_0x1980b5);

}return _0x4aafe7;

},'set':function(_0x5b96cb,_0x494227){
for(var _0x206f29,_0x5a4021,_0xa304aa=_0x5b96cb['options'],_0x4a1db1=_0x21f43c['makeArray'](_0x494227),_0x18f29e=_0xa304aa['length'];
_0x18f29e--;
)_0x5a4021=_0xa304aa[_0x18f29e],(_0x5a4021['selected']=-0x1<_0x21f43c['inArray'](_0x21f43c['valHooks']['option']['get'](_0x5a4021),_0x4a1db1))&&(_0x206f29=!0x0);
return _0x206f29||(_0x5b96cb['selectedIndex']=-0x1),_0x4a1db1;

}
}
}
}),_0x21f43c['each'](['radio','checkbox'],function(){
_0x21f43c['valHooks'][this]={
'set':function(_0x232b33,_0x31ec7b){
if(Array['isArray'](_0x31ec7b))return _0x232b33['checked']=-0x1<_0x21f43c['inArray'](_0x21f43c(_0x232b33)['val'](),_0x31ec7b);

}
},_0x44c67f['checkOn']||(_0x21f43c['valHooks'][this]['get']=function(_0x18dd27){
return null===_0x18dd27['getAttribute']('value')?'on':_0x18dd27['value'];

});

});
var _0x5bd952=/^(?:focusinfocus|focusoutblur)$/;
_0x21f43c['extend'](_0x21f43c['event'],{
'trigger':function(_0x5ab304,_0x3d3059,_0x7c8672,_0x2903e6){
var _0x7c06f,_0x38c174,_0x3246e4,_0x1b9c53,_0x62ddd9,_0x43b7c7,_0x29f82c,_0x54af11=[_0x7c8672||_0xab4274],_0x273ee9=_0x49fb56['call'](_0x5ab304,'type')?_0x5ab304['type']:_0x5ab304;
_0x7c06f=_0x49fb56['call'](_0x5ab304,'namespace')?_0x5ab304['namespace']['split']('.'):[];
if(_0x38c174=_0x3246e4=_0x7c8672=_0x7c8672||_0xab4274,0x3!==_0x7c8672['nodeType']&&0x8!==_0x7c8672['nodeType']&&!_0x5bd952['test'](_0x273ee9+_0x21f43c['event']['triggered'])&&(-0x1<_0x273ee9['indexOf']('.')&&(_0x7c06f=_0x273ee9['split']('.'),_0x273ee9=_0x7c06f['shift'](),_0x7c06f['sort']()),_0x62ddd9=0x0>_0x273ee9['indexOf'](':')&&'on'+_0x273ee9,_0x5ab304=_0x5ab304[_0x21f43c['expando']]?_0x5ab304:new _0x21f43c['Event'](_0x273ee9,'object'==typeof _0x5ab304&&_0x5ab304),_0x5ab304['isTrigger']=_0x2903e6?0x2:0x3,_0x5ab304['namespace']=_0x7c06f['join']('.'),_0x5ab304['rnamespace']=_0x5ab304['namespace']?RegExp('(^|\x5c.)'+_0x7c06f['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x5ab304['result']=void 0x0,_0x5ab304['target']||(_0x5ab304['target']=_0x7c8672),_0x3d3059=null==_0x3d3059?[_0x5ab304]:_0x21f43c['makeArray'](_0x3d3059,[_0x5ab304]),_0x29f82c=_0x21f43c['event']['special'][_0x273ee9]||{

},_0x2903e6||!_0x29f82c['trigger']||!0x1!==_0x29f82c['trigger']['apply'](_0x7c8672,_0x3d3059))){
if(!_0x2903e6&&!_0x29f82c['noBubble']&&!_0x21f43c['isWindow'](_0x7c8672)){
_0x1b9c53=_0x29f82c['delegateType']||_0x273ee9;
for(_0x5bd952['test'](_0x1b9c53+_0x273ee9)||(_0x38c174=_0x38c174['parentNode']);
_0x38c174;
_0x38c174=_0x38c174['parentNode'])_0x54af11['push'](_0x38c174),_0x3246e4=_0x38c174;
_0x3246e4===(_0x7c8672['ownerDocument']||_0xab4274)&&_0x54af11['push'](_0x3246e4['defaultView']||_0x3246e4['parentWindow']||_0x5ecc1f);

}for(_0x7c06f=0x0;
(_0x38c174=_0x54af11[_0x7c06f++])&&!_0x5ab304['isPropagationStopped']();
)_0x5ab304['type']=0x1<_0x7c06f?_0x1b9c53:_0x29f82c['bindType']||_0x273ee9,(_0x43b7c7=(_0x1c61ec['get'](_0x38c174,'events')||{

})[_0x5ab304['type']]&&_0x1c61ec['get'](_0x38c174,'handle'))&&_0x43b7c7['apply'](_0x38c174,_0x3d3059),(_0x43b7c7=_0x62ddd9&&_0x38c174[_0x62ddd9])&&_0x43b7c7['apply']&&_0xd774a4(_0x38c174)&&(_0x5ab304['result']=_0x43b7c7['apply'](_0x38c174,_0x3d3059),!0x1===_0x5ab304['result']&&_0x5ab304['preventDefault']());
return _0x5ab304['type']=_0x273ee9,_0x2903e6||_0x5ab304['isDefaultPrevented']()||_0x29f82c['_default']&&!0x1!==_0x29f82c['_default']['apply'](_0x54af11['pop'](),_0x3d3059)||!_0xd774a4(_0x7c8672)||_0x62ddd9&&_0x21f43c['isFunction'](_0x7c8672[_0x273ee9])&&!_0x21f43c['isWindow'](_0x7c8672)&&(_0x3246e4=_0x7c8672[_0x62ddd9],_0x3246e4&&(_0x7c8672[_0x62ddd9]=null),_0x21f43c['event']['triggered']=_0x273ee9,_0x7c8672[_0x273ee9](),_0x21f43c['event']['triggered']=void 0x0,_0x3246e4&&(_0x7c8672[_0x62ddd9]=_0x3246e4)),_0x5ab304['result'];

}
},'simulate':function(_0x1877d8,_0x35fbe0,_0xc7b530){
_0x1877d8=_0x21f43c['extend'](new _0x21f43c['Event'](),_0xc7b530,{
'type':_0x1877d8,'isSimulated':!0x0
}),_0x21f43c['event']['trigger'](_0x1877d8,null,_0x35fbe0);

}
}),_0x21f43c['fn']['extend']({
'trigger':function(_0x29bda2,_0x8cdad6){
return this['each'](function(){
_0x21f43c['event']['trigger'](_0x29bda2,_0x8cdad6,this);

});

},'triggerHandler':function(_0x194fd5,_0x5741bf){
var _0x38e69c=this[0x0];
if(_0x38e69c)return _0x21f43c['event']['trigger'](_0x194fd5,_0x5741bf,_0x38e69c,!0x0);

}
}),_0x21f43c['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x2087ef,_0xb4c86c){
_0x21f43c['fn'][_0xb4c86c]=function(_0x473f0f,_0xdde086){
return 0x0<arguments['length']?this['on'](_0xb4c86c,null,_0x473f0f,_0xdde086):this['trigger'](_0xb4c86c);

};

}),_0x21f43c['fn']['extend']({
'hover':function(_0x394f24,_0x29f48c){
return this['mouseenter'](_0x394f24)['mouseleave'](_0x29f48c||_0x394f24);

}
}),_0x44c67f['focusin']='onfocusin'in _0x5ecc1f,_0x44c67f['focusin']||_0x21f43c['each']({
'focus':'focusin','blur':'focusout'
},function(_0x18d66c,_0x2ee081){
var _0xfae58=function(_0x5a023a){
_0x21f43c['event']['simulate'](_0x2ee081,_0x5a023a['target'],_0x21f43c['event']['fix'](_0x5a023a));

};
_0x21f43c['event']['special'][_0x2ee081]={
'setup':function(){
var _0x33650f=this['ownerDocument']||this,_0x1f33ae=_0x1c61ec['access'](_0x33650f,_0x2ee081);
_0x1f33ae||_0x33650f['addEventListener'](_0x18d66c,_0xfae58,!0x0),_0x1c61ec['access'](_0x33650f,_0x2ee081,(_0x1f33ae||0x0)+0x1);

},'teardown':function(){
var _0xee5165=this['ownerDocument']||this,_0x351f06=_0x1c61ec['access'](_0xee5165,_0x2ee081)-0x1;
_0x351f06?_0x1c61ec['access'](_0xee5165,_0x2ee081,_0x351f06):(_0xee5165['removeEventListener'](_0x18d66c,_0xfae58,!0x0),_0x1c61ec['remove'](_0xee5165,_0x2ee081));

}
};

});
var _0x1037d8=_0x5ecc1f['location'],_0x514036=_0x21f43c['now'](),_0x151b92=/\?/;
_0x21f43c['parseXML']=function(_0x2aac25){
var _0x1b7658;
if(!_0x2aac25||'string'!=typeof _0x2aac25)return null;
try{
_0x1b7658=new _0x5ecc1f['DOMParser']()['parseFromString'](_0x2aac25,'text/xml');

}catch(_0x5ee17f){
_0x1b7658=void 0x0;

}return _0x1b7658&&!_0x1b7658['getElementsByTagName']('parsererror')['length']||_0x21f43c['error']('Invalid\x20XML:\x20'+_0x2aac25),_0x1b7658;

};
var _0x13d652=/\[\]$/,_0x4011ae=/\r?\n/g,_0x13811b=/^(?:submit|button|image|reset|file)$/i,_0x224dbc=/^(?:input|select|textarea|keygen)/i;
_0x21f43c['param']=function(_0x53e8fc,_0x427a67){
var _0x4c3570,_0x14f6f9=[],_0x254fe7=function(_0x12f8f0,_0x39d52a){
var _0xcd9541=_0x21f43c['isFunction'](_0x39d52a)?_0x39d52a():_0x39d52a;
_0x14f6f9[_0x14f6f9['length']]=encodeURIComponent(_0x12f8f0)+'='+encodeURIComponent(null==_0xcd9541?'':_0xcd9541);

};
if(Array['isArray'](_0x53e8fc)||_0x53e8fc['jquery']&&!_0x21f43c['isPlainObject'](_0x53e8fc))_0x21f43c['each'](_0x53e8fc,function(){
_0x254fe7(this['name'],this['value']);

});
else{
for(_0x4c3570 in _0x53e8fc)_0x507781(_0x4c3570,_0x53e8fc[_0x4c3570],_0x427a67,_0x254fe7);

}return _0x14f6f9['join']('&');

},_0x21f43c['fn']['extend']({
'serialize':function(){
return _0x21f43c['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x7c894a=_0x21f43c['prop'](this,'elements');
return _0x7c894a?_0x21f43c['makeArray'](_0x7c894a):this;

})['filter'](function(){
var _0x12e752=this['type'];
return this['name']&&!_0x21f43c(this)['is'](':disabled')&&_0x224dbc['test'](this['nodeName'])&&!_0x13811b['test'](_0x12e752)&&(this['checked']||!_0x23718a['test'](_0x12e752));

})['map'](function(_0x5222bc,_0x22d518){
var _0x249374=_0x21f43c(this)['val']();
return null==_0x249374?null:Array['isArray'](_0x249374)?_0x21f43c['map'](_0x249374,function(_0x2bf603){
return{
'name':_0x22d518['name'],'value':_0x2bf603['replace'](_0x4011ae,'\x0d\x0a')
};

}):{
'name':_0x22d518['name'],'value':_0x249374['replace'](_0x4011ae,'\x0d\x0a')
};

})['get']();

}
});
var _0x4aa32e=/%20/g,_0x29dbf6=/#.*$/,_0x33a160=/([?&])_=[^&]*/,_0x40901e=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x149d41=/^(?:GET|HEAD)$/,_0x5c3730=/^\/\//,_0x562c08={

},_0x5c5fcd={

},_0x362cdd='*/'['concat']('*'),_0x2fe250=_0xab4274['createElement']('a');
_0x2fe250['href']=_0x1037d8['href'],_0x21f43c['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x1037d8['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x1037d8['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x362cdd,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x21f43c['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x421768,_0x357274){
return _0x357274?_0x3acdec(_0x3acdec(_0x421768,_0x21f43c['ajaxSettings']),_0x357274):_0x3acdec(_0x21f43c['ajaxSettings'],_0x421768);

},'ajaxPrefilter':_0x24c9fc(_0x562c08),'ajaxTransport':_0x24c9fc(_0x5c5fcd),'ajax':function(_0x29f4be,_0x597b46){
function _0x2bf498(_0x48caa0,_0x30ba24,_0x401a27,_0x115527){
var _0x31e378,_0x98875c,_0x8c55e6,_0x401181,_0x118063=_0x30ba24;
if(!_0x4a466b){
_0x4a466b=!0x0,_0x47e045&&_0x5ecc1f['clearTimeout'](_0x47e045),_0x2782b0=void 0x0,_0x37b1e6=_0x115527||'',_0x4b4801['readyState']=0x0<_0x48caa0?0x4:0x0,_0x115527=0xc8<=_0x48caa0&&0x12c>_0x48caa0||0x130===_0x48caa0;
if(_0x401a27){
_0x8c55e6=_0x155ec0;
for(var _0x326f1b=_0x4b4801,_0x1e2304,_0x206e0a,_0x10cf9c,_0x2d8de1,_0xd544a8=_0x8c55e6['contents'],_0x4bada7=_0x8c55e6['dataTypes'];
'*'===_0x4bada7[0x0];
)_0x4bada7['shift'](),void 0x0===_0x1e2304&&(_0x1e2304=_0x8c55e6['mimeType']||_0x326f1b['getResponseHeader']('Content-Type'));
if(_0x1e2304){
for(_0x206e0a in _0xd544a8)if(_0xd544a8[_0x206e0a]&&_0xd544a8[_0x206e0a]['test'](_0x1e2304)){
_0x4bada7['unshift'](_0x206e0a);
break;

}
}if(_0x4bada7[0x0]in _0x401a27)_0x10cf9c=_0x4bada7[0x0];
else{
for(_0x206e0a in _0x401a27){
if(!_0x4bada7[0x0]||_0x8c55e6['converters'][_0x206e0a+'\x20'+_0x4bada7[0x0]]){
_0x10cf9c=_0x206e0a;
break;

}_0x2d8de1||(_0x2d8de1=_0x206e0a);

}_0x10cf9c=_0x10cf9c||_0x2d8de1;

}_0x8c55e6=_0x401a27=_0x10cf9c?(_0x10cf9c!==_0x4bada7[0x0]&&_0x4bada7['unshift'](_0x10cf9c),_0x401a27[_0x10cf9c]):void 0x0;

}var _0x202df5;
_0x25f684:{
_0x401a27=_0x155ec0,_0x1e2304=_0x8c55e6,_0x206e0a=_0x4b4801,_0x10cf9c=_0x115527;
var _0x4eb812,_0x4c05c1,_0xfd6b3c;
_0x8c55e6={

},_0x326f1b=_0x401a27['dataTypes']['slice']();
if(_0x326f1b[0x1]){
for(_0x4eb812 in _0x401a27['converters'])_0x8c55e6[_0x4eb812['toLowerCase']()]=_0x401a27['converters'][_0x4eb812];

}for(_0x2d8de1=_0x326f1b['shift']();
_0x2d8de1;
)if(_0x401a27['responseFields'][_0x2d8de1]&&(_0x206e0a[_0x401a27['responseFields'][_0x2d8de1]]=_0x1e2304),!_0xfd6b3c&&_0x10cf9c&&_0x401a27['dataFilter']&&(_0x1e2304=_0x401a27['dataFilter'](_0x1e2304,_0x401a27['dataType'])),_0xfd6b3c=_0x2d8de1,_0x2d8de1=_0x326f1b['shift']()){
if('*'===_0x2d8de1)_0x2d8de1=_0xfd6b3c;
else{
if('*'!==_0xfd6b3c&&_0xfd6b3c!==_0x2d8de1){
if(_0x4eb812=_0x8c55e6[_0xfd6b3c+'\x20'+_0x2d8de1]||_0x8c55e6['*\x20'+_0x2d8de1],!_0x4eb812){
for(_0x202df5 in _0x8c55e6)if(_0x4c05c1=_0x202df5['split']('\x20'),_0x4c05c1[0x1]===_0x2d8de1&&(_0x4eb812=_0x8c55e6[_0xfd6b3c+'\x20'+_0x4c05c1[0x0]]||_0x8c55e6['*\x20'+_0x4c05c1[0x0]])){
!0x0===_0x4eb812?_0x4eb812=_0x8c55e6[_0x202df5]:!0x0!==_0x8c55e6[_0x202df5]&&(_0x2d8de1=_0x4c05c1[0x0],_0x326f1b['unshift'](_0x4c05c1[0x1]));
break;

}
}if(!0x0!==_0x4eb812){
if(_0x4eb812&&_0x401a27['throws'])_0x1e2304=_0x4eb812(_0x1e2304);
else try{
_0x1e2304=_0x4eb812(_0x1e2304);

}catch(_0xab2008){
_0x202df5={
'state':'parsererror','error':_0x4eb812?_0xab2008:'No\x20conversion\x20from\x20'+_0xfd6b3c+'\x20to\x20'+_0x2d8de1
};
break _0x25f684;

}
}
}
}
}_0x202df5={
'state':'success','data':_0x1e2304
};

}_0x8c55e6=_0x202df5,_0x115527?(_0x155ec0['ifModified']&&(_0x401181=_0x4b4801['getResponseHeader']('Last-Modified'),_0x401181&&(_0x21f43c['lastModified'][_0x461e08]=_0x401181),_0x401181=_0x4b4801['getResponseHeader']('etag'),_0x401181&&(_0x21f43c['etag'][_0x461e08]=_0x401181)),0xcc===_0x48caa0||'HEAD'===_0x155ec0['type']?_0x118063='nocontent':0x130===_0x48caa0?_0x118063='notmodified':(_0x118063=_0x8c55e6['state'],_0x31e378=_0x8c55e6['data'],_0x98875c=_0x8c55e6['error'],_0x115527=!_0x98875c)):(_0x98875c=_0x118063,!_0x48caa0&&_0x118063||(_0x118063='error',0x0>_0x48caa0&&(_0x48caa0=0x0))),_0x4b4801['status']=_0x48caa0,_0x4b4801['statusText']=(_0x30ba24||_0x118063)+'',_0x115527?_0x278762['resolveWith'](_0x2c5620,[_0x31e378,_0x118063,_0x4b4801]):_0x278762['rejectWith'](_0x2c5620,[_0x4b4801,_0x118063,_0x98875c]),_0x4b4801['statusCode'](_0x9f76f0),_0x9f76f0=void 0x0,_0x2d90e4&&_0xb23c28['trigger'](_0x115527?'ajaxSuccess':'ajaxError',[_0x4b4801,_0x155ec0,_0x115527?_0x31e378:_0x98875c]),_0x3fe13f['fireWith'](_0x2c5620,[_0x4b4801,_0x118063]),_0x2d90e4&&(_0xb23c28['trigger']('ajaxComplete',[_0x4b4801,_0x155ec0]),--_0x21f43c['active']||_0x21f43c['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x29f4be&&(_0x597b46=_0x29f4be,_0x29f4be=void 0x0),_0x597b46=_0x597b46||{

};
var _0x2782b0,_0x461e08,_0x37b1e6,_0x2d597d,_0x47e045,_0x1e24dd,_0x4a466b,_0x2d90e4,_0x290008,_0x590d85,_0x155ec0=_0x21f43c['ajaxSetup']({

},_0x597b46),_0x2c5620=_0x155ec0['context']||_0x155ec0,_0xb23c28=_0x155ec0['context']&&(_0x2c5620['nodeType']||_0x2c5620['jquery'])?_0x21f43c(_0x2c5620):_0x21f43c['event'],_0x278762=_0x21f43c['Deferred'](),_0x3fe13f=_0x21f43c['Callbacks']('once\x20memory'),_0x9f76f0=_0x155ec0['statusCode']||{

},_0x506f82={

},_0x202995={

},_0x2ecdaa='canceled',_0x4b4801={
'readyState':0x0,'getResponseHeader':function(_0x366f40){
var _0x25e9e3;
if(_0x4a466b){
if(!_0x2d597d){
for(_0x2d597d={

};
_0x25e9e3=_0x40901e['exec'](_0x37b1e6);
)_0x2d597d[_0x25e9e3[0x1]['toLowerCase']()]=_0x25e9e3[0x2];

}_0x25e9e3=_0x2d597d[_0x366f40['toLowerCase']()];

}return null==_0x25e9e3?null:_0x25e9e3;

},'getAllResponseHeaders':function(){
return _0x4a466b?_0x37b1e6:null;

},'setRequestHeader':function(_0x2e1064,_0x1b8ce8){
return null==_0x4a466b&&(_0x2e1064=_0x202995[_0x2e1064['toLowerCase']()]=_0x202995[_0x2e1064['toLowerCase']()]||_0x2e1064,_0x506f82[_0x2e1064]=_0x1b8ce8),this;

},'overrideMimeType':function(_0x47a58b){
return null==_0x4a466b&&(_0x155ec0['mimeType']=_0x47a58b),this;

},'statusCode':function(_0x5ef702){
var _0x5f224a;
if(_0x5ef702){
if(_0x4a466b)_0x4b4801['always'](_0x5ef702[_0x4b4801['status']]);
else{
for(_0x5f224a in _0x5ef702)_0x9f76f0[_0x5f224a]=[_0x9f76f0[_0x5f224a],_0x5ef702[_0x5f224a]];

}
}return this;

},'abort':function(_0x24397e){
return _0x24397e=_0x24397e||_0x2ecdaa,(_0x2782b0&&_0x2782b0['abort'](_0x24397e),_0x2bf498(0x0,_0x24397e),this);

}
};
if(_0x278762['promise'](_0x4b4801),_0x155ec0['url']=((_0x29f4be||_0x155ec0['url']||_0x1037d8['href'])+'')['replace'](_0x5c3730,_0x1037d8['protocol']+'//'),_0x155ec0['type']=_0x597b46['method']||_0x597b46['type']||_0x155ec0['method']||_0x155ec0['type'],_0x155ec0['dataTypes']=(_0x155ec0['dataType']||'*')['toLowerCase']()['match'](_0x40cecd)||[''],null==_0x155ec0['crossDomain']){
_0x1e24dd=_0xab4274['createElement']('a');
try{
_0x1e24dd['href']=_0x155ec0['url'],_0x1e24dd['href']=_0x1e24dd['href'],_0x155ec0['crossDomain']=_0x2fe250['protocol']+'//'+_0x2fe250['host']!=_0x1e24dd['protocol']+'//'+_0x1e24dd['host'];

}catch(_0x4494da){
_0x155ec0['crossDomain']=!0x0;

}
}if(_0x155ec0['data']&&_0x155ec0['processData']&&'string'!=typeof _0x155ec0['data']&&(_0x155ec0['data']=_0x21f43c['param'](_0x155ec0['data'],_0x155ec0['traditional'])),_0x5902f9(_0x562c08,_0x155ec0,_0x597b46,_0x4b4801),_0x4a466b)return _0x4b4801;
(_0x2d90e4=_0x21f43c['event']&&_0x155ec0['global'])&&0x0===_0x21f43c['active']++&&_0x21f43c['event']['trigger']('ajaxStart'),_0x155ec0['type']=_0x155ec0['type']['toUpperCase'](),_0x155ec0['hasContent']=!_0x149d41['test'](_0x155ec0['type']),_0x461e08=_0x155ec0['url']['replace'](_0x29dbf6,''),_0x155ec0['hasContent']?_0x155ec0['data']&&_0x155ec0['processData']&&0x0===(_0x155ec0['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x155ec0['data']=_0x155ec0['data']['replace'](_0x4aa32e,'+')):(_0x590d85=_0x155ec0['url']['slice'](_0x461e08['length']),_0x155ec0['data']&&(_0x461e08+=(_0x151b92['test'](_0x461e08)?'&':'?')+_0x155ec0['data'],delete _0x155ec0['data']),!0x1===_0x155ec0['cache']&&(_0x461e08=_0x461e08['replace'](_0x33a160,'$1'),_0x590d85=(_0x151b92['test'](_0x461e08)?'&':'?')+'_='+_0x514036++ +_0x590d85),_0x155ec0['url']=_0x461e08+_0x590d85),_0x155ec0['ifModified']&&(_0x21f43c['lastModified'][_0x461e08]&&_0x4b4801['setRequestHeader']('If-Modified-Since',_0x21f43c['lastModified'][_0x461e08]),_0x21f43c['etag'][_0x461e08]&&_0x4b4801['setRequestHeader']('If-None-Match',_0x21f43c['etag'][_0x461e08])),(_0x155ec0['data']&&_0x155ec0['hasContent']&&!0x1!==_0x155ec0['contentType']||_0x597b46['contentType'])&&_0x4b4801['setRequestHeader']('Content-Type',_0x155ec0['contentType']),_0x4b4801['setRequestHeader']('Accept',_0x155ec0['dataTypes'][0x0]&&_0x155ec0['accepts'][_0x155ec0['dataTypes'][0x0]]?_0x155ec0['accepts'][_0x155ec0['dataTypes'][0x0]]+('*'!==_0x155ec0['dataTypes'][0x0]?',\x20'+_0x362cdd+';
\x20q=0.01':''):_0x155ec0['accepts']['*']);
for(_0x290008 in _0x155ec0['headers'])_0x4b4801['setRequestHeader'](_0x290008,_0x155ec0['headers'][_0x290008]);
if(_0x155ec0['beforeSend']&&(!0x1===_0x155ec0['beforeSend']['call'](_0x2c5620,_0x4b4801,_0x155ec0)||_0x4a466b))return _0x4b4801['abort']();
if(_0x2ecdaa='abort',_0x3fe13f['add'](_0x155ec0['complete']),_0x4b4801['done'](_0x155ec0['success']),_0x4b4801['fail'](_0x155ec0['error']),_0x2782b0=_0x5902f9(_0x5c5fcd,_0x155ec0,_0x597b46,_0x4b4801)){
if(_0x4b4801['readyState']=0x1,_0x2d90e4&&_0xb23c28['trigger']('ajaxSend',[_0x4b4801,_0x155ec0]),_0x4a466b)return _0x4b4801;
_0x155ec0['async']&&0x0<_0x155ec0['timeout']&&(_0x47e045=_0x5ecc1f['setTimeout'](function(){
_0x4b4801['abort']('timeout');

},_0x155ec0['timeout']));
try{
_0x4a466b=!0x1,_0x2782b0['send'](_0x506f82,_0x2bf498);

}catch(_0x326051){
if(_0x4a466b)throw _0x326051;
_0x2bf498(-0x1,_0x326051);

}
}else _0x2bf498(-0x1,'No\x20Transport');
return _0x4b4801;

},'getJSON':function(_0x259acf,_0x18b452,_0x3d894d){
return _0x21f43c['get'](_0x259acf,_0x18b452,_0x3d894d,'json');

},'getScript':function(_0x205ee9,_0x243d26){
return _0x21f43c['get'](_0x205ee9,void 0x0,_0x243d26,'script');

}
}),_0x21f43c['each'](['get','post'],function(_0x4cf10d,_0x5042d1){
_0x21f43c[_0x5042d1]=function(_0x3da220,_0x233492,_0x375593,_0x13986d){
return _0x21f43c['isFunction'](_0x233492)&&(_0x13986d=_0x13986d||_0x375593,_0x375593=_0x233492,_0x233492=void 0x0),_0x21f43c['ajax'](_0x21f43c['extend']({
'url':_0x3da220,'type':_0x5042d1,'dataType':_0x13986d,'data':_0x233492,'success':_0x375593
},_0x21f43c['isPlainObject'](_0x3da220)&&_0x3da220));

};

}),_0x21f43c['_evalUrl']=function(_0x52e2f6){
return _0x21f43c['ajax']({
'url':_0x52e2f6,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x21f43c['fn']['extend']({
'wrapAll':function(_0x37a570){
var _0x523dcc;
return this[0x0]&&(_0x21f43c['isFunction'](_0x37a570)&&(_0x37a570=_0x37a570['call'](this[0x0])),_0x523dcc=_0x21f43c(_0x37a570,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x523dcc['insertBefore'](this[0x0]),_0x523dcc['map'](function(){
for(var _0x179b21=this;
_0x179b21['firstElementChild'];
)_0x179b21=_0x179b21['firstElementChild'];
return _0x179b21;

})['append'](this)),this;

},'wrapInner':function(_0x5cde68){
return _0x21f43c['isFunction'](_0x5cde68)?this['each'](function(_0x157b3b){
_0x21f43c(this)['wrapInner'](_0x5cde68['call'](this,_0x157b3b));

}):this['each'](function(){
var _0x30d88d=_0x21f43c(this),_0x55afb7=_0x30d88d['contents']();
_0x55afb7['length']?_0x55afb7['wrapAll'](_0x5cde68):_0x30d88d['append'](_0x5cde68);

});

},'wrap':function(_0x2e2ef2){
var _0x35a4c2=_0x21f43c['isFunction'](_0x2e2ef2);
return this['each'](function(_0x54d17a){
_0x21f43c(this)['wrapAll'](_0x35a4c2?_0x2e2ef2['call'](this,_0x54d17a):_0x2e2ef2);

});

},'unwrap':function(_0x4fe7c2){
return this['parent'](_0x4fe7c2)['not']('body')['each'](function(){
_0x21f43c(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x21f43c['expr']['pseudos']['hidden']=function(_0x46ff65){
return!_0x21f43c['expr']['pseudos']['visible'](_0x46ff65);

},_0x21f43c['expr']['pseudos']['visible']=function(_0x11f28f){
return!(!_0x11f28f['offsetWidth']&&!_0x11f28f['offsetHeight']&&!_0x11f28f['getClientRects']()['length']);

},_0x21f43c['ajaxSettings']['xhr']=function(){
try{
return new _0x5ecc1f['XMLHttpRequest']();

}catch(_0xa4ae21){

}
};
var _0x2d521d={
'0':0xc8,0x4c7:0xcc
},_0xad4cc7=_0x21f43c['ajaxSettings']['xhr']();
_0x44c67f['cors']=!!_0xad4cc7&&'withCredentials'in _0xad4cc7,_0x44c67f['ajax']=_0xad4cc7=!!_0xad4cc7,_0x21f43c['ajaxTransport'](function(_0xcac493){
var _0x1f1abb,_0x591270;
if(_0x44c67f['cors']||_0xad4cc7&&!_0xcac493['crossDomain'])return{
'send':function(_0xb09f6b,_0x3ddbc6){
var _0x75c567,_0x508e49=_0xcac493['xhr']();
if(_0x508e49['open'](_0xcac493['type'],_0xcac493['url'],_0xcac493['async'],_0xcac493['username'],_0xcac493['password']),_0xcac493['xhrFields']){
for(_0x75c567 in _0xcac493['xhrFields'])_0x508e49[_0x75c567]=_0xcac493['xhrFields'][_0x75c567];

}_0xcac493['mimeType']&&_0x508e49['overrideMimeType']&&_0x508e49['overrideMimeType'](_0xcac493['mimeType']),_0xcac493['crossDomain']||_0xb09f6b['X-Requested-With']||(_0xb09f6b['X-Requested-With']='XMLHttpRequest');
for(_0x75c567 in _0xb09f6b)_0x508e49['setRequestHeader'](_0x75c567,_0xb09f6b[_0x75c567]);
_0x1f1abb=function(_0x489b54){
return function(){
_0x1f1abb&&(_0x1f1abb=_0x591270=_0x508e49['onload']=_0x508e49['onerror']=_0x508e49['onabort']=_0x508e49['onreadystatechange']=null,'abort'===_0x489b54?_0x508e49['abort']():'error'===_0x489b54?'number'!=typeof _0x508e49['status']?_0x3ddbc6(0x0,'error'):_0x3ddbc6(_0x508e49['status'],_0x508e49['statusText']):_0x3ddbc6(_0x2d521d[_0x508e49['status']]||_0x508e49['status'],_0x508e49['statusText'],'text'!==(_0x508e49['responseType']||'text')||'string'!=typeof _0x508e49['responseText']?{
'binary':_0x508e49['response']
}:{
'text':_0x508e49['responseText']
},_0x508e49['getAllResponseHeaders']()));

};

},_0x508e49['onload']=_0x1f1abb(),_0x591270=_0x508e49['onerror']=_0x1f1abb('error'),void 0x0!==_0x508e49['onabort']?_0x508e49['onabort']=_0x591270:_0x508e49['onreadystatechange']=function(){
0x4===_0x508e49['readyState']&&_0x5ecc1f['setTimeout'](function(){
_0x1f1abb&&_0x591270();

});

},_0x1f1abb=_0x1f1abb('abort');
try{
_0x508e49['send'](_0xcac493['hasContent']&&_0xcac493['data']||null);

}catch(_0x296481){
if(_0x1f1abb)throw _0x296481;

}
},'abort':function(){
_0x1f1abb&&_0x1f1abb();

}
};

}),_0x21f43c['ajaxPrefilter'](function(_0x2fce24){
_0x2fce24['crossDomain']&&(_0x2fce24['contents']['script']=!0x1);

}),_0x21f43c['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0xeff07e){
return _0x21f43c['globalEval'](_0xeff07e),_0xeff07e;

}
}
}),_0x21f43c['ajaxPrefilter']('script',function(_0x3721f5){
void 0x0===_0x3721f5['cache']&&(_0x3721f5['cache']=!0x1),_0x3721f5['crossDomain']&&(_0x3721f5['type']='GET');

}),_0x21f43c['ajaxTransport']('script',function(_0x3ed557){
if(_0x3ed557['crossDomain']){
var _0xdc6cf0,_0x3ccce1;
return{
'send':function(_0x344eec,_0x4b88b2){
_0xdc6cf0=_0x21f43c('<script>')['prop']({
'charset':_0x3ed557['scriptCharset'],'src':_0x3ed557['url']
})['on']('load\x20error',_0x3ccce1=function(_0x553c05){
_0xdc6cf0['remove'](),_0x3ccce1=null,_0x553c05&&_0x4b88b2('error'===_0x553c05['type']?0x194:0xc8,_0x553c05['type']);

}),_0xab4274['head']['appendChild'](_0xdc6cf0[0x0]);

},'abort':function(){
_0x3ccce1&&_0x3ccce1();

}
};

}
});
var _0x43a096=[],_0x237e90=/(=)\?(?=&|$)|\?\?/;
_0x21f43c['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x44e89c=_0x43a096['pop']()||_0x21f43c['expando']+'_'+_0x514036++;
return this[_0x44e89c]=!0x0,_0x44e89c;

}
}),_0x21f43c['ajaxPrefilter']('json\x20jsonp',function(_0x1a16dd,_0x4a4ab1,_0x3d3111){
var _0x368699,_0x15061a,_0x188a29,_0x72dd1f=!0x1!==_0x1a16dd['jsonp']&&(_0x237e90['test'](_0x1a16dd['url'])?'url':'string'==typeof _0x1a16dd['data']&&0x0===(_0x1a16dd['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x237e90['test'](_0x1a16dd['data'])&&'data');
if(_0x72dd1f||'jsonp'===_0x1a16dd['dataTypes'][0x0])return _0x368699=_0x1a16dd['jsonpCallback']=_0x21f43c['isFunction'](_0x1a16dd['jsonpCallback'])?_0x1a16dd['jsonpCallback']():_0x1a16dd['jsonpCallback'],_0x72dd1f?_0x1a16dd[_0x72dd1f]=_0x1a16dd[_0x72dd1f]['replace'](_0x237e90,'$1'+_0x368699):!0x1!==_0x1a16dd['jsonp']&&(_0x1a16dd['url']+=(_0x151b92['test'](_0x1a16dd['url'])?'&':'?')+_0x1a16dd['jsonp']+'='+_0x368699),_0x1a16dd['converters']['script\x20json']=function(){
return _0x188a29||_0x21f43c['error'](_0x368699+'\x20was\x20not\x20called'),_0x188a29[0x0];

},_0x1a16dd['dataTypes'][0x0]='json',_0x15061a=_0x5ecc1f[_0x368699],_0x5ecc1f[_0x368699]=function(){
_0x188a29=arguments;

},_0x3d3111['always'](function(){
void 0x0===_0x15061a?_0x21f43c(_0x5ecc1f)['removeProp'](_0x368699):_0x5ecc1f[_0x368699]=_0x15061a,_0x1a16dd[_0x368699]&&(_0x1a16dd['jsonpCallback']=_0x4a4ab1['jsonpCallback'],_0x43a096['push'](_0x368699)),_0x188a29&&_0x21f43c['isFunction'](_0x15061a)&&_0x15061a(_0x188a29[0x0]),_0x188a29=_0x15061a=void 0x0;

}),'script';

});
var _0x108d12=_0x44c67f,_0x33b443,_0x554490=_0xab4274['implementation']['createHTMLDocument']('')['body'];
_0x33b443=(_0x554490['innerHTML']='<form></form><form></form>',0x2===_0x554490['childNodes']['length']),_0x108d12['createHTMLDocument']=_0x33b443,_0x21f43c['parseHTML']=function(_0x355b7c,_0x2c38d0,_0x1663d5){
if('string'!=typeof _0x355b7c)return[];
'boolean'==typeof _0x2c38d0&&(_0x1663d5=_0x2c38d0,_0x2c38d0=!0x1);
var _0x7b9fa3,_0x18bd56,_0x59fc5d;
return _0x2c38d0||(_0x44c67f['createHTMLDocument']?(_0x2c38d0=_0xab4274['implementation']['createHTMLDocument'](''),_0x7b9fa3=_0x2c38d0['createElement']('base'),_0x7b9fa3['href']=_0xab4274['location']['href'],_0x2c38d0['head']['appendChild'](_0x7b9fa3)):_0x2c38d0=_0xab4274),_0x18bd56=_0x381dec['exec'](_0x355b7c),_0x59fc5d=!_0x1663d5&&[],_0x18bd56?[_0x2c38d0['createElement'](_0x18bd56[0x1])]:(_0x18bd56=_0x5bdda1([_0x355b7c],_0x2c38d0,_0x59fc5d),_0x59fc5d&&_0x59fc5d['length']&&_0x21f43c(_0x59fc5d)['remove'](),_0x21f43c['merge']([],_0x18bd56['childNodes']));

},_0x21f43c['fn']['load']=function(_0x37a4c4,_0xe95dba,_0x4af853){
var _0x25be83,_0xd118cb,_0x2fd807,_0x419916=this,_0x544ca2=_0x37a4c4['indexOf']('\x20');
return-0x1<_0x544ca2&&(_0x25be83=_0x365b24(_0x37a4c4['slice'](_0x544ca2)),_0x37a4c4=_0x37a4c4['slice'](0x0,_0x544ca2)),_0x21f43c['isFunction'](_0xe95dba)?(_0x4af853=_0xe95dba,_0xe95dba=void 0x0):_0xe95dba&&'object'==typeof _0xe95dba&&(_0xd118cb='POST'),0x0<_0x419916['length']&&_0x21f43c['ajax']({
'url':_0x37a4c4,'type':_0xd118cb||'GET','dataType':'html','data':_0xe95dba
})['done'](function(_0x201c14){
_0x2fd807=arguments,_0x419916['html'](_0x25be83?_0x21f43c('<div>')['append'](_0x21f43c['parseHTML'](_0x201c14))['find'](_0x25be83):_0x201c14);

})['always'](_0x4af853&&function(_0x110bb1,_0x2d3a16){
_0x419916['each'](function(){
_0x4af853['apply'](this,_0x2fd807||[_0x110bb1['responseText'],_0x2d3a16,_0x110bb1]);

});

}),this;

},_0x21f43c['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x4989f1,_0x33a07c){
_0x21f43c['fn'][_0x33a07c]=function(_0x7f747d){
return this['on'](_0x33a07c,_0x7f747d);

};

}),_0x21f43c['expr']['pseudos']['animated']=function(_0x31b873){
return _0x21f43c['grep'](_0x21f43c['timers'],function(_0x1a03f7){
return _0x31b873===_0x1a03f7['elem'];

})['length'];

},_0x21f43c['offset']={
'setOffset':function(_0x2dbcfa,_0x15b5ca,_0x20436f){
var _0x58d478,_0x1f3c30,_0x50e8bb,_0x459d37,_0x14f89a,_0x218b7f,_0x2aed0a=_0x21f43c['css'](_0x2dbcfa,'position'),_0x514eec=_0x21f43c(_0x2dbcfa),_0x931ff3={

};
'static'===_0x2aed0a&&(_0x2dbcfa['style']['position']='relative'),_0x14f89a=_0x514eec['offset'](),_0x50e8bb=_0x21f43c['css'](_0x2dbcfa,'top'),_0x218b7f=_0x21f43c['css'](_0x2dbcfa,'left'),('absolute'===_0x2aed0a||'fixed'===_0x2aed0a)&&-0x1<(_0x50e8bb+_0x218b7f)['indexOf']('auto')?(_0x58d478=_0x514eec['position'](),_0x459d37=_0x58d478['top'],_0x1f3c30=_0x58d478['left']):(_0x459d37=parseFloat(_0x50e8bb)||0x0,_0x1f3c30=parseFloat(_0x218b7f)||0x0),_0x21f43c['isFunction'](_0x15b5ca)&&(_0x15b5ca=_0x15b5ca['call'](_0x2dbcfa,_0x20436f,_0x21f43c['extend']({

},_0x14f89a))),null!=_0x15b5ca['top']&&(_0x931ff3['top']=_0x15b5ca['top']-_0x14f89a['top']+_0x459d37),null!=_0x15b5ca['left']&&(_0x931ff3['left']=_0x15b5ca['left']-_0x14f89a['left']+_0x1f3c30),'using'in _0x15b5ca?_0x15b5ca['using']['call'](_0x2dbcfa,_0x931ff3):_0x514eec['css'](_0x931ff3);

}
},_0x21f43c['fn']['extend']({
'offset':function(_0x266962){
if(arguments['length'])return void 0x0===_0x266962?this:this['each'](function(_0x2f84ee){
_0x21f43c['offset']['setOffset'](this,_0x266962,_0x2f84ee);

});
var _0x27fc09,_0xa9c56f,_0x13d16d,_0x198ac3,_0x437072=this[0x0];
if(_0x437072)return _0x437072['getClientRects']()['length']?(_0x13d16d=_0x437072['getBoundingClientRect'](),_0x27fc09=_0x437072['ownerDocument'],_0xa9c56f=_0x27fc09['documentElement'],_0x198ac3=_0x27fc09['defaultView'],{
'top':_0x13d16d['top']+_0x198ac3['pageYOffset']-_0xa9c56f['clientTop'],'left':_0x13d16d['left']+_0x198ac3['pageXOffset']-_0xa9c56f['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x5e0242,_0x448afa,_0x5ddd70=this[0x0],_0x1973d4={
'top':0x0,'left':0x0
};
return'fixed'===_0x21f43c['css'](_0x5ddd70,'position')?_0x448afa=_0x5ddd70['getBoundingClientRect']():(_0x5e0242=this['offsetParent'](),_0x448afa=this['offset'](),_0x3a57a5(_0x5e0242[0x0],'html')||(_0x1973d4=_0x5e0242['offset']()),_0x1973d4={
'top':_0x1973d4['top']+_0x21f43c['css'](_0x5e0242[0x0],'borderTopWidth',!0x0),'left':_0x1973d4['left']+_0x21f43c['css'](_0x5e0242[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x448afa['top']-_0x1973d4['top']-_0x21f43c['css'](_0x5ddd70,'marginTop',!0x0),'left':_0x448afa['left']-_0x1973d4['left']-_0x21f43c['css'](_0x5ddd70,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x2be034=this['offsetParent'];
_0x2be034&&'static'===_0x21f43c['css'](_0x2be034,'position');
)_0x2be034=_0x2be034['offsetParent'];
return _0x2be034||_0x3b6b34;

});

}
}),_0x21f43c['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x27dc50,_0x47d158){
var _0xdcae65='pageYOffset'===_0x47d158;
_0x21f43c['fn'][_0x27dc50]=function(_0x5f35cc){
return _0x2e78a0(this,function(_0x1cf08b,_0x45d61c,_0x389003){
var _0x2d41cf;
return _0x21f43c['isWindow'](_0x1cf08b)?_0x2d41cf=_0x1cf08b:0x9===_0x1cf08b['nodeType']&&(_0x2d41cf=_0x1cf08b['defaultView']),void 0x0===_0x389003?_0x2d41cf?_0x2d41cf[_0x47d158]:_0x1cf08b[_0x45d61c]:void(_0x2d41cf?_0x2d41cf['scrollTo'](_0xdcae65?_0x2d41cf['pageXOffset']:_0x389003,_0xdcae65?_0x389003:_0x2d41cf['pageYOffset']):_0x1cf08b[_0x45d61c]=_0x389003);

},_0x27dc50,_0x5f35cc,arguments['length']);

};

}),_0x21f43c['each'](['top','left'],function(_0x23f1c8,_0x198ae3){
_0x21f43c['cssHooks'][_0x198ae3]=_0x5ea6f8(_0x44c67f['pixelPosition'],function(_0x347a62,_0x1de490){
if(_0x1de490)return _0x1de490=_0x1e97ab(_0x347a62,_0x198ae3),_0x593e1f['test'](_0x1de490)?_0x21f43c(_0x347a62)['position']()[_0x198ae3]+'px':_0x1de490;

});

}),_0x21f43c['each']({
'Height':'height','Width':'width'
},function(_0x404350,_0x422b01){
_0x21f43c['each']({
'padding':'inner'+_0x404350,'content':_0x422b01,'':'outer'+_0x404350
},function(_0x4a6a94,_0x50c5f9){
_0x21f43c['fn'][_0x50c5f9]=function(_0x4b2220,_0x1e57cb){
var _0x691c9d=arguments['length']&&(_0x4a6a94||'boolean'!=typeof _0x4b2220),_0x2ce75c=_0x4a6a94||(!0x0===_0x4b2220||!0x0===_0x1e57cb?'margin':'border');
return _0x2e78a0(this,function(_0x2fd950,_0x39dc65,_0xc91ae3){
var _0x180c8a;
return _0x21f43c['isWindow'](_0x2fd950)?0x0===_0x50c5f9['indexOf']('outer')?_0x2fd950['inner'+_0x404350]:_0x2fd950['document']['documentElement']['client'+_0x404350]:0x9===_0x2fd950['nodeType']?(_0x180c8a=_0x2fd950['documentElement'],Math['max'](_0x2fd950['body']['scroll'+_0x404350],_0x180c8a['scroll'+_0x404350],_0x2fd950['body']['offset'+_0x404350],_0x180c8a['offset'+_0x404350],_0x180c8a['client'+_0x404350])):void 0x0===_0xc91ae3?_0x21f43c['css'](_0x2fd950,_0x39dc65,_0x2ce75c):_0x21f43c['style'](_0x2fd950,_0x39dc65,_0xc91ae3,_0x2ce75c);

},_0x422b01,_0x691c9d?_0x4b2220:void 0x0,_0x691c9d);

};

});

}),_0x21f43c['fn']['extend']({
'bind':function(_0x2991cd,_0x4c58f0,_0x5900cd){
return this['on'](_0x2991cd,null,_0x4c58f0,_0x5900cd);

},'unbind':function(_0x3eea2d,_0x4a9c79){
return this['off'](_0x3eea2d,null,_0x4a9c79);

},'delegate':function(_0x5b3185,_0x4e11d9,_0x57c009,_0x5a4920){
return this['on'](_0x4e11d9,_0x5b3185,_0x57c009,_0x5a4920);

},'undelegate':function(_0x33ea5b,_0x3d2760,_0x46a2b4){
return 0x1===arguments['length']?this['off'](_0x33ea5b,'**'):this['off'](_0x3d2760,_0x33ea5b||'**',_0x46a2b4);

}
}),_0x21f43c['holdReady']=function(_0xd68a2e){
_0xd68a2e?_0x21f43c['readyWait']++:_0x21f43c['ready'](!0x0);

},_0x21f43c['isArray']=Array['isArray'],_0x21f43c['parseJSON']=JSON['parse'],_0x21f43c['nodeName']=_0x3a57a5,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x21f43c;

});
var _0x5aa8db=_0x5ecc1f['jQuery'],_0x231739=_0x5ecc1f['$'];
return _0x21f43c['noConflict']=function(_0x1765a2){
return _0x5ecc1f['$']===_0x21f43c&&(_0x5ecc1f['$']=_0x231739),_0x1765a2&&_0x5ecc1f['jQuery']===_0x21f43c&&(_0x5ecc1f['jQuery']=_0x5aa8db),_0x21f43c;

},_0x4bef08||(_0x5ecc1f['jQuery']=_0x5ecc1f['$']=_0x21f43c),_0x21f43c;

});
function getInternetExplorerVersion(){
var _0x3aab81=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x3aab81=parseFloat(RegExp['$1'])),_0x3aab81;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x1bdb4d){
for(var _0x13042b=window['location']['search']['substring'](0x1)['split']('&'),_0x2036cb=0x0;
_0x2036cb<_0x13042b['length'];
_0x2036cb++){
var _0x3e6585=_0x13042b[_0x2036cb]['match'](/([^=]+?)=(.+)/);
if(_0x3e6585&&decodeURIComponent(_0x3e6585[0x1])==_0x1bdb4d)return decodeURIComponent(_0x3e6585[0x2]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x136745,_0x566e14){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x566e14||null,this['settings']={

};
for(var _0x15ffb2 in this['defaults'])this['settings'][_0x15ffb2]=this['defaults'][_0x15ffb2];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x136745)){
for(var _0x269d1a in _0x136745)this['settings'][_0x269d1a]=_0x136745[_0x269d1a];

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
var _0x3829e7=this,_0x1a4844=this['settings'],_0x4f98f7={

},_0x291d36;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x4f98f7=jukebox['Manager']['features']);
if(!0x0===_0x4f98f7['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x11f48f=function(_0x2cd7af){
_0x3829e7['__addToManager'](_0x2cd7af);

};
this['context']['addEventListener']('canplaythrough',_0x11f48f,!0x0),window['setTimeout'](function(){
_0x3829e7['context']['removeEventListener']('canplaythrough',_0x11f48f,!0x0),_0x11f48f('timeout');

},_0x1a4844['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x291d36 in this['HTML5API'])this[_0x291d36]=this['HTML5API'][_0x291d36];
0x1<_0x4f98f7['channels']?!0x0===_0x1a4844['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x1a4844['spritemap'][_0x1a4844['autoplay']]&&this['play'](_0x1a4844['autoplay']):0x1===_0x4f98f7['channels']&&void 0x0!==_0x1a4844['spritemap'][_0x1a4844['autoplay']]&&(this['backgroundMusic']=_0x1a4844['spritemap'][_0x1a4844['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x1a4844['autoplay'])),0x1==_0x4f98f7['channels']&&!0x0!==_0x1a4844['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x3829e7['isPlaying']&&(_0x3829e7['pause'](),_0x3829e7['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x3829e7['__wasAutoPaused']&&(_0x3829e7['resume'](),delete _0x3829e7['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x4f98f7['flashaudio']){
for(_0x291d36 in this['FLASHAPI'])this[_0x291d36]=this['FLASHAPI'][_0x291d36];
_0x4f98f7=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x1a4844['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x4f98f7),!0x0===_0x1a4844['autoplay']?this['play'](0x0):_0x1a4844['spritemap'][_0x1a4844['autoplay']]&&this['play'](_0x1a4844['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x149545){
var _0x35e870,_0x504f3f=this['settings']['flashMediaElement'],_0x4fee17,_0x3d405e={
'flashvars':_0x149545['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x35e870=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x35e870);
var _0x4bd90a=document['createElement']('object');
_0x4bd90a['id']='jukebox-flashstream-'+this['id'],_0x4bd90a['setAttribute']('type','application/x-shockwave-flash'),_0x4bd90a['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x4bd90a['setAttribute']('width','0'),_0x4bd90a['setAttribute']('height','0'),_0x3d405e['movie']=_0x504f3f+'?x='+(Date['now']?Date['now']():+new Date()),_0x3d405e['flashvars']=_0x149545['join']('&amp;
');
for(_0x4fee17 in _0x3d405e)_0x149545=document['createElement']('param'),_0x149545['setAttribute']('name',_0x4fee17),_0x149545['setAttribute']('value',_0x3d405e[_0x4fee17]),_0x4bd90a['appendChild'](_0x149545);
_0x35e870['outerHTML']=_0x4bd90a['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x35e870=document['createElement']('embed'),_0x35e870['id']='jukebox-flashstream-'+this['id'],_0x35e870['setAttribute']('type','application/x-shockwave-flash'),_0x35e870['setAttribute']('width','100'),_0x35e870['setAttribute']('height','100'),_0x3d405e['play']=!0x1,_0x3d405e['loop']=!0x1,_0x3d405e['src']=_0x504f3f+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x4fee17 in _0x3d405e)_0x35e870['setAttribute'](_0x4fee17,_0x3d405e[_0x4fee17]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x35e870),this['context']=_0x35e870;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x5672ad=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x5672ad,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x5672ad-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x39bc5b,_0x34b897){
if(null!==this['isPlaying']&&!0x0!==_0x34b897)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x39bc5b,this['id']);
else{
var _0x5c0418=this['settings']['spritemap'],_0x350e23;
if(void 0x0!==_0x5c0418[_0x39bc5b])_0x350e23=_0x5c0418[_0x39bc5b]['start'];
else{
if('number'===typeof _0x39bc5b){
_0x350e23=_0x39bc5b;
for(var _0x5b9892 in _0x5c0418)if(_0x350e23>=_0x5c0418[_0x5b9892]['start']&&_0x350e23<=_0x5c0418[_0x5b9892]['end']){
_0x39bc5b=_0x5b9892;
break;

}
}
}void 0x0!==_0x350e23&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x5c0418[_0x39bc5b])&&(this['isPlaying']=this['settings']['spritemap'][_0x39bc5b],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x350e23));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x44c210){
_0x44c210='number'===typeof _0x44c210?_0x44c210:this['__lastPosition'];
if(null!==_0x44c210)return this['play'](_0x44c210),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x469a9f){
return this['context']['volume']=_0x469a9f,0.0001>Math['abs'](this['context']['volume']-_0x469a9f)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x2f7c24){
try{
return this['context']['currentTime']=_0x2f7c24,!0x0;

}catch(_0x22776a){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x2acd61){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x2acd61),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x2ff03b){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x2ff03b):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x58cb74){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x5f4351 in this['defaults'])this['settings'][_0x5f4351]=this['defaults'][_0x5f4351];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x58cb74)){
for(var _0x2130d0 in _0x58cb74)this['settings'][_0x2130d0]=_0x58cb74[_0x2130d0];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x4697bd=window['Audio']&&new Audio();
if(_0x4697bd&&_0x4697bd['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x5cee4a=[{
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
}],_0x207627,_0x57bac5,_0x5d9843=0x0,_0x13f497=_0x5cee4a['length'];
_0x5d9843<_0x13f497;
_0x5d9843++)if(_0x57bac5=_0x5cee4a[_0x5d9843]['e'],_0x5cee4a[_0x5d9843]['m']['length']&&'object'===typeof _0x5cee4a[_0x5d9843]['m']){
for(var _0x21ca2b=0x0,_0x369079=_0x5cee4a[_0x5d9843]['m']['length'];
_0x21ca2b<_0x369079;
_0x21ca2b++)if(_0x207627=_0x5cee4a[_0x5d9843]['m'][_0x21ca2b],''!==_0x4697bd['canPlayType'](_0x207627)){
this['codecs'][_0x57bac5]=_0x207627;
break;

}else this['codecs'][_0x57bac5]||(this['codecs'][_0x57bac5]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x4697bd['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x4697bd['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x187afc){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x56782c){
return this['__players']&&void 0x0!==this['__players'][_0x56782c]?this['__players'][_0x56782c]:null;

},'__getClone':function(_0x5cbf6d,_0x2a9ae4){
for(var _0x65cad0 in this['__clones']){
var _0x39aec2=this['__clones'][_0x65cad0];
if(null===_0x39aec2['isPlaying']&&_0x39aec2['origin']===_0x5cbf6d)return _0x39aec2;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x2a9ae4)){
_0x65cad0={

};
for(var _0x429c08 in _0x2a9ae4)_0x65cad0[_0x429c08]=_0x2a9ae4[_0x429c08];
return _0x65cad0['autoplay']=!0x1,_0x429c08=new jukebox['Player'](_0x65cad0,_0x5cbf6d),_0x429c08['isClone']=!0x0,_0x429c08['wasReady']=!0x1,this['__clones'][_0x429c08['id']]=_0x429c08;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0xe557f3=this['__queue'][0x0],_0x5822d5=this['__getPlayerById'](_0xe557f3['origin']);
if(null!==_0x5822d5){
var _0x1e80a7=this['__getClone'](_0xe557f3['origin'],_0x5822d5['settings']);
null!==_0x1e80a7&&(!0x0===this['features']['volume']&&(_0x5822d5=this['__players'][_0xe557f3['origin']])&&_0x1e80a7['setVolume'](_0x5822d5['getVolume']()),this['add'](_0x1e80a7),_0x1e80a7['play'](_0xe557f3['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x1e80a7 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0xe557f3=this['__queue'][0x0],_0x5822d5=this['__getPlayerById'](_0xe557f3['origin']),null!==_0x5822d5&&_0x5822d5['play'](_0xe557f3['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0xe557f3=this['__players'][_0x1e80a7],_0x5822d5=_0xe557f3['getCurrentTime']()||0x0,_0xe557f3['isPlaying']&&!0x1===_0xe557f3['wasReady']?_0xe557f3['wasReady']=_0xe557f3['setCurrentTime'](_0xe557f3['isPlaying']['start']):_0xe557f3['isPlaying']&&!0x0===_0xe557f3['wasReady']?_0x5822d5>_0xe557f3['isPlaying']['end']&&(!0x0===_0xe557f3['isPlaying']['loop']?_0xe557f3['play'](_0xe557f3['isPlaying']['start'],!0x0):_0xe557f3['stop']()):_0xe557f3['isClone']&&null===_0xe557f3['isPlaying']?this['remove'](_0xe557f3):void 0x0!==_0xe557f3['backgroundMusic']&&null===_0xe557f3['isPlaying']&&_0x5822d5>_0xe557f3['backgroundMusic']['end']&&_0xe557f3['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x33b66e){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x33b66e)&&(_0x33b66e=[_0x33b66e]);
for(var _0x3c073f=0x0,_0x49bc23=_0x33b66e['length'];
_0x3c073f<_0x49bc23;
_0x3c073f++){
var _0x4531ea=_0x33b66e[_0x3c073f],_0x472628=_0x4531ea['match'](/\.([^\.]*)$/)[0x1];
if(_0x472628&&this['codecs'][_0x472628])return _0x4531ea;

}return null;

},'add':function(_0x3faac3){
return _0x3faac3 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x3faac3['id']]?(this['__playersLength']++,this['__players'][_0x3faac3['id']]=_0x3faac3,!0x0):!0x1;

},'remove':function(_0x5ac268){
return _0x5ac268 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x5ac268['id']]?(this['__playersLength']--,delete this['__players'][_0x5ac268['id']],!0x0):!0x1;

},'addToQueue':function(_0x4471bb,_0x2887fc){
return('string'===typeof _0x4471bb||'number'===typeof _0x4471bb)&&void 0x0!==this['__players'][_0x2887fc]?(this['__queue']['push']({
'pointer':_0x4471bb,'origin':_0x2887fc
}),!0x0):!0x1;

}
},(function(){
var _0x1c7a1d=function(){
this['init']();

};
_0x1c7a1d['prototype']={
'init':function(){
var _0x484a6a=this||_0x5c173e;
return _0x484a6a['_counter']=0x3e8,_0x484a6a['_html5AudioPool']=[],_0x484a6a['html5PoolSize']=0xa,_0x484a6a['_codecs']={

},_0x484a6a['_howls']=[],_0x484a6a['_muted']=!0x1,_0x484a6a['_volume']=0x1,_0x484a6a['_canPlayEvent']='canplaythrough',_0x484a6a['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x484a6a['masterGain']=null,_0x484a6a['noAudio']=!0x1,_0x484a6a['usingWebAudio']=!0x0,_0x484a6a['autoSuspend']=!0x1,_0x484a6a['ctx']=null,_0x484a6a['autoUnlock']=!0x0,_0x484a6a['_setup'](),_0x484a6a;

},'volume':function(_0x2cf9b8){
var _0x27ec7b=this||_0x5c173e;
_0x2cf9b8=parseFloat(_0x2cf9b8),_0x27ec7b['ctx']||_0x1cfeb8();
if('undefined'!==typeof _0x2cf9b8&&0x0<=_0x2cf9b8&&0x1>=_0x2cf9b8){
_0x27ec7b['_volume']=_0x2cf9b8;
if(_0x27ec7b['_muted'])return _0x27ec7b;
_0x27ec7b['usingWebAudio']&&_0x27ec7b['masterGain']['gain']['setValueAtTime'](_0x2cf9b8,_0x5c173e['ctx']['currentTime']);
for(var _0x53ecd5=0x0;
_0x53ecd5<_0x27ec7b['_howls']['length'];
_0x53ecd5++)if(!_0x27ec7b['_howls'][_0x53ecd5]['_webAudio'])for(var _0x367f3d=_0x27ec7b['_howls'][_0x53ecd5]['_getSoundIds'](),_0x2b8fdc=0x0;
_0x2b8fdc<_0x367f3d['length'];
_0x2b8fdc++){
var _0x2669bd=_0x27ec7b['_howls'][_0x53ecd5]['_soundById'](_0x367f3d[_0x2b8fdc]);
_0x2669bd&&_0x2669bd['_node']&&(_0x2669bd['_node']['volume']=_0x2669bd['_volume']*_0x2cf9b8);

}return _0x27ec7b;

}return _0x27ec7b['_volume'];

},'mute':function(_0x3cf34c){
var _0x47cc21=this||_0x5c173e;
_0x47cc21['ctx']||_0x1cfeb8(),_0x47cc21['_muted']=_0x3cf34c,_0x47cc21['usingWebAudio']&&_0x47cc21['masterGain']['gain']['setValueAtTime'](_0x3cf34c?0x0:_0x47cc21['_volume'],_0x5c173e['ctx']['currentTime']);
for(var _0x12a652=0x0;
_0x12a652<_0x47cc21['_howls']['length'];
_0x12a652++)if(!_0x47cc21['_howls'][_0x12a652]['_webAudio'])for(var _0x2a1ce5=_0x47cc21['_howls'][_0x12a652]['_getSoundIds'](),_0x341be5=0x0;
_0x341be5<_0x2a1ce5['length'];
_0x341be5++){
var _0x19b7ee=_0x47cc21['_howls'][_0x12a652]['_soundById'](_0x2a1ce5[_0x341be5]);
_0x19b7ee&&_0x19b7ee['_node']&&(_0x19b7ee['_node']['muted']=_0x3cf34c?!0x0:_0x19b7ee['_muted']);

}return _0x47cc21;

},'stop':function(){
for(var _0x56af03=this||_0x5c173e,_0x5c7ad2=0x0;
_0x5c7ad2<_0x56af03['_howls']['length'];
_0x5c7ad2++)_0x56af03['_howls'][_0x5c7ad2]['stop']();
return _0x56af03;

},'unload':function(){
for(var _0x41b2b7=this||_0x5c173e,_0x196b4f=_0x41b2b7['_howls']['length']-0x1;
0x0<=_0x196b4f;
_0x196b4f--)_0x41b2b7['_howls'][_0x196b4f]['unload']();
return _0x41b2b7['usingWebAudio']&&_0x41b2b7['ctx']&&'undefined'!==typeof _0x41b2b7['ctx']['close']&&(_0x41b2b7['ctx']['close'](),_0x41b2b7['ctx']=null,_0x1cfeb8()),_0x41b2b7;

},'codecs':function(_0x2ae98c){
return(this||_0x5c173e)['_codecs'][_0x2ae98c['replace'](/^x-/,'')];

},'_setup':function(){
var _0x12ec65=this||_0x5c173e;
_0x12ec65['state']=_0x12ec65['ctx']?_0x12ec65['ctx']['state']||'suspended':'suspended',_0x12ec65['_autoSuspend']();
if(!_0x12ec65['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x3eb695=new Audio();
'undefined'===typeof _0x3eb695['oncanplaythrough']&&(_0x12ec65['_canPlayEvent']='canplay');

}catch(_0x2d4666){
_0x12ec65['noAudio']=!0x0;

}else _0x12ec65['noAudio']=!0x0;

}try{
_0x3eb695=new Audio(),_0x3eb695['muted']&&(_0x12ec65['noAudio']=!0x0);

}catch(_0x41535c){

}return _0x12ec65['noAudio']||_0x12ec65['_setupCodecs'](),_0x12ec65;

},'_setupCodecs':function(){
var _0xa4dd15=this||_0x5c173e,_0x51e823=null;
try{
_0x51e823='undefined'!==typeof Audio?new Audio():null;

}catch(_0x439d93){
return _0xa4dd15;

}if(!_0x51e823||'function'!==typeof _0x51e823['canPlayType'])return _0xa4dd15;
var _0x23ecfe=_0x51e823['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0xb21146=_0xa4dd15['_navigator']&&_0xa4dd15['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0xb21146=_0xb21146&&0x21>parseInt(_0xb21146[0x0]['split']('/')[0x1],0xa);
return _0xa4dd15['_codecs']={
'mp3':!(_0xb21146||!_0x23ecfe&&!_0x51e823['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x23ecfe,'opus':!!_0x51e823['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x51e823['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x51e823['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x51e823['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x51e823['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x51e823['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x51e823['canPlayType']('audio/x-m4a;
')||_0x51e823['canPlayType']('audio/m4a;
')||_0x51e823['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x51e823['canPlayType']('audio/x-m4b;
')||_0x51e823['canPlayType']('audio/m4b;
')||_0x51e823['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x51e823['canPlayType']('audio/x-mp4;
')||_0x51e823['canPlayType']('audio/mp4;
')||_0x51e823['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x51e823['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x51e823['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x51e823['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x51e823['canPlayType']('audio/x-flac;
')||_0x51e823['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0xa4dd15;

},'_unlockAudio':function(){
var _0x59367a=this||_0x5c173e;
if(!_0x59367a['_audioUnlocked']&&_0x59367a['ctx']){
_0x59367a['_audioUnlocked']=!0x1,_0x59367a['autoUnlock']=!0x1,!_0x59367a['_mobileUnloaded']&&0xac44!==_0x59367a['ctx']['sampleRate']&&(_0x59367a['_mobileUnloaded']=!0x0,_0x59367a['unload']()),_0x59367a['_scratchBuffer']=_0x59367a['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x59f715=function(){
for(;
_0x59367a['_html5AudioPool']['length']<_0x59367a['html5PoolSize'];
)try{
var _0x4051e1=new Audio();
_0x4051e1['_unlocked']=!0x0,_0x59367a['_releaseHtml5Audio'](_0x4051e1);

}catch(_0x39b5fd){
_0x59367a['noAudio']=!0x0;
break;

}for(_0x4051e1=0x0;
_0x4051e1<_0x59367a['_howls']['length'];
_0x4051e1++)if(!_0x59367a['_howls'][_0x4051e1]['_webAudio'])for(var _0x5d862a=_0x59367a['_howls'][_0x4051e1]['_getSoundIds'](),_0x5c1435=0x0;
_0x5c1435<_0x5d862a['length'];
_0x5c1435++){
var _0x3c153d=_0x59367a['_howls'][_0x4051e1]['_soundById'](_0x5d862a[_0x5c1435]);
_0x3c153d&&_0x3c153d['_node']&&!_0x3c153d['_node']['_unlocked']&&(_0x3c153d['_node']['_unlocked']=!0x0,_0x3c153d['_node']['load']());

}_0x59367a['_autoResume']();
var _0x566772=_0x59367a['ctx']['createBufferSource']();
_0x566772['buffer']=_0x59367a['_scratchBuffer'],_0x566772['connect'](_0x59367a['ctx']['destination']),'undefined'===typeof _0x566772['start']?_0x566772['noteOn'](0x0):_0x566772['start'](0x0),'function'===typeof _0x59367a['ctx']['resume']&&_0x59367a['ctx']['resume'](),_0x566772['onended']=function(){
_0x566772['disconnect'](0x0),_0x59367a['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x59f715,!0x0),document['removeEventListener']('touchend',_0x59f715,!0x0),document['removeEventListener']('click',_0x59f715,!0x0);
for(var _0x200f73=0x0;
_0x200f73<_0x59367a['_howls']['length'];
_0x200f73++)_0x59367a['_howls'][_0x200f73]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x59f715,!0x0),document['addEventListener']('touchend',_0x59f715,!0x0),document['addEventListener']('click',_0x59f715,!0x0),_0x59367a;

}
},'_obtainHtml5Audio':function(){
var _0x26379c=this||_0x5c173e;
if(_0x26379c['_html5AudioPool']['length'])return _0x26379c['_html5AudioPool']['pop']();
return(_0x26379c=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x26379c instanceof Promise||'function'===typeof _0x26379c['then'])&&_0x26379c['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x36d73e){
var _0x135387=this||_0x5c173e;
return _0x36d73e['_unlocked']&&_0x135387['_html5AudioPool']['push'](_0x36d73e),_0x135387;

},'_autoSuspend':function(){
var _0x8e2c80=this;
if(_0x8e2c80['autoSuspend']&&_0x8e2c80['ctx']&&'undefined'!==typeof _0x8e2c80['ctx']['suspend']&&_0x5c173e['usingWebAudio']){
for(var _0x585994=0x0;
_0x585994<_0x8e2c80['_howls']['length'];
_0x585994++)if(_0x8e2c80['_howls'][_0x585994]['_webAudio']){
for(var _0x276f87=0x0;
_0x276f87<_0x8e2c80['_howls'][_0x585994]['_sounds']['length'];
_0x276f87++)if(!_0x8e2c80['_howls'][_0x585994]['_sounds'][_0x276f87]['_paused'])return _0x8e2c80;

}return _0x8e2c80['_suspendTimer']&&clearTimeout(_0x8e2c80['_suspendTimer']),_0x8e2c80['_suspendTimer']=setTimeout(function(){
if(_0x8e2c80['autoSuspend']){
_0x8e2c80['_suspendTimer']=null,_0x8e2c80['state']='suspending';
var _0x4fbf77=function(){
_0x8e2c80['state']='suspended',_0x8e2c80['_resumeAfterSuspend']&&(delete _0x8e2c80['_resumeAfterSuspend'],_0x8e2c80['_autoResume']());

};
_0x8e2c80['ctx']['suspend']()['then'](_0x4fbf77,_0x4fbf77);

}
},0x7530),_0x8e2c80;

}
},'_autoResume':function(){
var _0x4dc4bb=this;
if(_0x4dc4bb['ctx']&&'undefined'!==typeof _0x4dc4bb['ctx']['resume']&&_0x5c173e['usingWebAudio'])return'running'===_0x4dc4bb['state']&&'interrupted'!==_0x4dc4bb['ctx']['state']&&_0x4dc4bb['_suspendTimer']?(clearTimeout(_0x4dc4bb['_suspendTimer']),_0x4dc4bb['_suspendTimer']=null):'suspended'===_0x4dc4bb['state']||'running'===_0x4dc4bb['state']&&'interrupted'===_0x4dc4bb['ctx']['state']?(_0x4dc4bb['ctx']['resume']()['then'](function(){
_0x4dc4bb['state']='running';
for(var _0x3a50ac=0x0;
_0x3a50ac<_0x4dc4bb['_howls']['length'];
_0x3a50ac++)_0x4dc4bb['_howls'][_0x3a50ac]['_emit']('resume');

}),_0x4dc4bb['_suspendTimer']&&(clearTimeout(_0x4dc4bb['_suspendTimer']),_0x4dc4bb['_suspendTimer']=null)):'suspending'===_0x4dc4bb['state']&&(_0x4dc4bb['_resumeAfterSuspend']=!0x0),_0x4dc4bb;

}
};
var _0x5c173e=new _0x1c7a1d(),_0xc80f4d=function(_0x509709){
!_0x509709['src']||0x0===_0x509709['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x509709);

};
_0xc80f4d['prototype']={
'init':function(_0x32e0be){
var _0xda91d2=this;
return _0x5c173e['ctx']||_0x1cfeb8(),_0xda91d2['_autoplay']=_0x32e0be['autoplay']||!0x1,_0xda91d2['_format']='string'!==typeof _0x32e0be['format']?_0x32e0be['format']:[_0x32e0be['format']],_0xda91d2['_html5']=_0x32e0be['html5']||!0x1,_0xda91d2['_muted']=_0x32e0be['mute']||!0x1,_0xda91d2['_loop']=_0x32e0be['loop']||!0x1,_0xda91d2['_pool']=_0x32e0be['pool']||0x5,_0xda91d2['_preload']='boolean'===typeof _0x32e0be['preload']||'metadata'===_0x32e0be['preload']?_0x32e0be['preload']:!0x0,_0xda91d2['_rate']=_0x32e0be['rate']||0x1,_0xda91d2['_sprite']=_0x32e0be['sprite']||{

},_0xda91d2['_src']='string'!==typeof _0x32e0be['src']?_0x32e0be['src']:[_0x32e0be['src']],_0xda91d2['_volume']=void 0x0!==_0x32e0be['volume']?_0x32e0be['volume']:0x1,_0xda91d2['_xhr']={
'method':_0x32e0be['xhr']&&_0x32e0be['xhr']['method']?_0x32e0be['xhr']['method']:'GET','headers':_0x32e0be['xhr']&&_0x32e0be['xhr']['headers']?_0x32e0be['xhr']['headers']:null,'withCredentials':_0x32e0be['xhr']&&_0x32e0be['xhr']['withCredentials']?_0x32e0be['xhr']['withCredentials']:!0x1
},_0xda91d2['_duration']=0x0,_0xda91d2['_state']='unloaded',_0xda91d2['_sounds']=[],_0xda91d2['_endTimers']={

},_0xda91d2['_queue']=[],_0xda91d2['_playLock']=!0x1,_0xda91d2['_onend']=_0x32e0be['onend']?[{
'fn':_0x32e0be['onend']
}]:[],_0xda91d2['_onfade']=_0x32e0be['onfade']?[{
'fn':_0x32e0be['onfade']
}]:[],_0xda91d2['_onload']=_0x32e0be['onload']?[{
'fn':_0x32e0be['onload']
}]:[],_0xda91d2['_onloaderror']=_0x32e0be['onloaderror']?[{
'fn':_0x32e0be['onloaderror']
}]:[],_0xda91d2['_onplayerror']=_0x32e0be['onplayerror']?[{
'fn':_0x32e0be['onplayerror']
}]:[],_0xda91d2['_onpause']=_0x32e0be['onpause']?[{
'fn':_0x32e0be['onpause']
}]:[],_0xda91d2['_onplay']=_0x32e0be['onplay']?[{
'fn':_0x32e0be['onplay']
}]:[],_0xda91d2['_onstop']=_0x32e0be['onstop']?[{
'fn':_0x32e0be['onstop']
}]:[],_0xda91d2['_onmute']=_0x32e0be['onmute']?[{
'fn':_0x32e0be['onmute']
}]:[],_0xda91d2['_onvolume']=_0x32e0be['onvolume']?[{
'fn':_0x32e0be['onvolume']
}]:[],_0xda91d2['_onrate']=_0x32e0be['onrate']?[{
'fn':_0x32e0be['onrate']
}]:[],_0xda91d2['_onseek']=_0x32e0be['onseek']?[{
'fn':_0x32e0be['onseek']
}]:[],_0xda91d2['_onunlock']=_0x32e0be['onunlock']?[{
'fn':_0x32e0be['onunlock']
}]:[],_0xda91d2['_onresume']=[],_0xda91d2['_webAudio']=_0x5c173e['usingWebAudio']&&!_0xda91d2['_html5'],'undefined'!==typeof _0x5c173e['ctx']&&_0x5c173e['ctx']&&_0x5c173e['autoUnlock']&&_0x5c173e['_unlockAudio'](),_0x5c173e['_howls']['push'](_0xda91d2),_0xda91d2['_autoplay']&&_0xda91d2['_queue']['push']({
'event':'play','action':function(){
_0xda91d2['play']();

}
}),_0xda91d2['_preload']&&'none'!==_0xda91d2['_preload']&&_0xda91d2['load'](),_0xda91d2;

},'load':function(){
var _0x29b512=null;
if(_0x5c173e['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x3bea9b=0x0;
_0x3bea9b<this['_src']['length'];
_0x3bea9b++){
var _0x214176,_0x5b11a4;
if(this['_format']&&this['_format'][_0x3bea9b])_0x214176=this['_format'][_0x3bea9b];
else{
_0x5b11a4=this['_src'][_0x3bea9b];
if('string'!==typeof _0x5b11a4){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x214176=/^data:audio\/([^;
,]+);
/i['exec'](_0x5b11a4))||(_0x214176=/\.([^.]+)$/['exec'](_0x5b11a4['split']('?',0x1)[0x0])),_0x214176&&(_0x214176=_0x214176[0x1]['toLowerCase']());

}_0x214176||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x214176&&_0x5c173e['codecs'](_0x214176)){
_0x29b512=this['_src'][_0x3bea9b];
break;

}
}if(_0x29b512){
this['_src']=_0x29b512,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x29b512['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x3ef1f5(this);
if(this['_webAudio']){
var _0x48615d=this,_0x3d2798=_0x48615d['_src'];
if(_0x26b07f[_0x3d2798])_0x48615d['_duration']=_0x26b07f[_0x3d2798]['duration'],_0x231552(_0x48615d);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x3d2798)){
_0x29b512=atob(_0x3d2798['split'](',')[0x1]),_0x3bea9b=new Uint8Array(_0x29b512['length']);
for(_0x214176=0x0;
_0x214176<_0x29b512['length'];
++_0x214176)_0x3bea9b[_0x214176]=_0x29b512['charCodeAt'](_0x214176);
_0x4424f7(_0x3bea9b['buffer'],_0x48615d);

}else{
var _0x30ee73=new XMLHttpRequest();
_0x30ee73['open'](_0x48615d['_xhr']['method'],_0x3d2798,!0x0),_0x30ee73['withCredentials']=_0x48615d['_xhr']['withCredentials'],_0x30ee73['responseType']='arraybuffer',_0x48615d['_xhr']['headers']&&Object['keys'](_0x48615d['_xhr']['headers'])['forEach'](function(_0x5d24ce){
_0x30ee73['setRequestHeader'](_0x5d24ce,_0x48615d['_xhr']['headers'][_0x5d24ce]);

}),_0x30ee73['onload']=function(){
var _0x5c06db=(_0x30ee73['status']+'')[0x0];
'0'!==_0x5c06db&&'2'!==_0x5c06db&&'3'!==_0x5c06db?_0x48615d['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x30ee73['status']+'.'):_0x4424f7(_0x30ee73['response'],_0x48615d);

},_0x30ee73['onerror']=function(){
_0x48615d['_webAudio']&&(_0x48615d['_html5']=!0x0,_0x48615d['_webAudio']=!0x1,_0x48615d['_sounds']=[],delete _0x26b07f[_0x3d2798],_0x48615d['load']());

};
try{
_0x30ee73['send']();

}catch(_0x5934d0){
_0x30ee73['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x3a37d0,_0x48c00c){
var _0xac2211=this,_0x282172=null;
if('number'===typeof _0x3a37d0)_0x282172=_0x3a37d0,_0x3a37d0=null;
else{
if('string'===typeof _0x3a37d0&&'loaded'===_0xac2211['_state']&&!_0xac2211['_sprite'][_0x3a37d0])return null;
if('undefined'===typeof _0x3a37d0&&(_0x3a37d0='__default',!_0xac2211['_playLock'])){
for(var _0xf59b8e=0x0,_0x3ac3d2=0x0;
_0x3ac3d2<_0xac2211['_sounds']['length'];
_0x3ac3d2++)_0xac2211['_sounds'][_0x3ac3d2]['_paused']&&!_0xac2211['_sounds'][_0x3ac3d2]['_ended']&&(_0xf59b8e++,_0x282172=_0xac2211['_sounds'][_0x3ac3d2]['_id']);
0x1===_0xf59b8e?_0x3a37d0=null:_0x282172=null;

}
}var _0x39ed44=_0x282172?_0xac2211['_soundById'](_0x282172):_0xac2211['_inactiveSound']();
if(!_0x39ed44)return null;
_0x282172&&!_0x3a37d0&&(_0x3a37d0=_0x39ed44['_sprite']||'__default');
if('loaded'!==_0xac2211['_state']){
_0x39ed44['_sprite']=_0x3a37d0,_0x39ed44['_ended']=!0x1;
var _0x5e36d2=_0x39ed44['_id'];
return _0xac2211['_queue']['push']({
'event':'play','action':function(){
_0xac2211['play'](_0x5e36d2);

}
}),_0x5e36d2;

}if(_0x282172&&!_0x39ed44['_paused'])return _0x48c00c||_0xac2211['_loadQueue']('play'),_0x39ed44['_id'];
_0xac2211['_webAudio']&&_0x5c173e['_autoResume']();
var _0x398d66=Math['max'](0x0,0x0<_0x39ed44['_seek']?_0x39ed44['_seek']:_0xac2211['_sprite'][_0x3a37d0][0x0]/0x3e8),_0x28061d=Math['max'](0x0,(_0xac2211['_sprite'][_0x3a37d0][0x0]+_0xac2211['_sprite'][_0x3a37d0][0x1])/0x3e8-_0x398d66),_0x587e67=0x3e8*_0x28061d/Math['abs'](_0x39ed44['_rate']),_0x25c4cf=_0xac2211['_sprite'][_0x3a37d0][0x0]/0x3e8,_0x388b2b=(_0xac2211['_sprite'][_0x3a37d0][0x0]+_0xac2211['_sprite'][_0x3a37d0][0x1])/0x3e8;
_0x39ed44['_sprite']=_0x3a37d0,_0x39ed44['_ended']=!0x1;
var _0x16b9f3=function(){
_0x39ed44['_paused']=!0x1,_0x39ed44['_seek']=_0x398d66,_0x39ed44['_start']=_0x25c4cf,_0x39ed44['_stop']=_0x388b2b,_0x39ed44['_loop']=!(!_0x39ed44['_loop']&&!_0xac2211['_sprite'][_0x3a37d0][0x2]);

};
if(_0x398d66>=_0x388b2b)_0xac2211['_ended'](_0x39ed44);
else{
var _0x48eb5e=_0x39ed44['_node'];
if(_0xac2211['_webAudio'])_0x282172=function(){
_0xac2211['_playLock']=!0x1,_0x16b9f3(),_0xac2211['_refreshBuffer'](_0x39ed44),_0x48eb5e['gain']['setValueAtTime'](_0x39ed44['_muted']||_0xac2211['_muted']?0x0:_0x39ed44['_volume'],_0x5c173e['ctx']['currentTime']),_0x39ed44['_playStart']=_0x5c173e['ctx']['currentTime'],'undefined'===typeof _0x48eb5e['bufferSource']['start']?_0x39ed44['_loop']?_0x48eb5e['bufferSource']['noteGrainOn'](0x0,_0x398d66,0x15180):_0x48eb5e['bufferSource']['noteGrainOn'](0x0,_0x398d66,_0x28061d):_0x39ed44['_loop']?_0x48eb5e['bufferSource']['start'](0x0,_0x398d66,0x15180):_0x48eb5e['bufferSource']['start'](0x0,_0x398d66,_0x28061d),Infinity!==_0x587e67&&(_0xac2211['_endTimers'][_0x39ed44['_id']]=setTimeout(_0xac2211['_ended']['bind'](_0xac2211,_0x39ed44),_0x587e67)),_0x48c00c||setTimeout(function(){
_0xac2211['_emit']('play',_0x39ed44['_id']),_0xac2211['_loadQueue']();

},0x0);

},'running'===_0x5c173e['state']&&'interrupted'!==_0x5c173e['ctx']['state']?_0x282172():(_0xac2211['_playLock']=!0x0,_0xac2211['once']('resume',_0x282172),_0xac2211['_clearTimer'](_0x39ed44['_id']));
else{
var _0x4eeb30=function(){
_0x48eb5e['currentTime']=_0x398d66,_0x48eb5e['muted']=_0x39ed44['_muted']||_0xac2211['_muted']||_0x5c173e['_muted']||_0x48eb5e['muted'],_0x48eb5e['volume']=_0x39ed44['_volume']*_0x5c173e['volume'](),_0x48eb5e['playbackRate']=_0x39ed44['_rate'];
try{
var _0x23555a=_0x48eb5e['play']();
_0x23555a&&'undefined'!==typeof Promise&&(_0x23555a instanceof Promise||'function'===typeof _0x23555a['then'])?(_0xac2211['_playLock']=!0x0,_0x16b9f3(),_0x23555a['then'](function(){
_0xac2211['_playLock']=!0x1,_0x48eb5e['_unlocked']=!0x0,_0x48c00c||(_0xac2211['_emit']('play',_0x39ed44['_id']),_0xac2211['_loadQueue']());

})['catch'](function(){
_0xac2211['_playLock']=!0x1,_0xac2211['_emit']('playerror',_0x39ed44['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x39ed44['_ended']=!0x0,_0x39ed44['_paused']=!0x0;

})):_0x48c00c||(_0xac2211['_playLock']=!0x1,_0x16b9f3(),_0xac2211['_emit']('play',_0x39ed44['_id']),_0xac2211['_loadQueue']()),_0x48eb5e['playbackRate']=_0x39ed44['_rate'],_0x48eb5e['paused']?_0xac2211['_emit']('playerror',_0x39ed44['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x3a37d0||_0x39ed44['_loop']?_0xac2211['_endTimers'][_0x39ed44['_id']]=setTimeout(_0xac2211['_ended']['bind'](_0xac2211,_0x39ed44),_0x587e67):(_0xac2211['_endTimers'][_0x39ed44['_id']]=function(){
_0xac2211['_ended'](_0x39ed44),_0x48eb5e['removeEventListener']('ended',_0xac2211['_endTimers'][_0x39ed44['_id']],!0x1);

},_0x48eb5e['addEventListener']('ended',_0xac2211['_endTimers'][_0x39ed44['_id']],!0x1));

}catch(_0x1d2a18){
_0xac2211['_emit']('playerror',_0x39ed44['_id'],_0x1d2a18);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x48eb5e['src']&&(_0x48eb5e['src']=_0xac2211['_src'],_0x48eb5e['load']()),_0x282172=window&&window['ejecta']||!_0x48eb5e['readyState']&&_0x5c173e['_navigator']['isCocoonJS'];
if(0x3<=_0x48eb5e['readyState']||_0x282172)_0x4eeb30();
else{
_0xac2211['_playLock']=!0x0;
var _0x2d75bb=function(){
_0x4eeb30(),_0x48eb5e['removeEventListener'](_0x5c173e['_canPlayEvent'],_0x2d75bb,!0x1);

};
_0x48eb5e['addEventListener'](_0x5c173e['_canPlayEvent'],_0x2d75bb,!0x1),_0xac2211['_clearTimer'](_0x39ed44['_id']);

}
}return _0x39ed44['_id'];

}
},'pause':function(_0x2bd292,_0x1c5d6a){
var _0x38a31a=this;
if('loaded'!==_0x38a31a['_state']||_0x38a31a['_playLock'])return _0x38a31a['_queue']['push']({
'event':'pause','action':function(){
_0x38a31a['pause'](_0x2bd292);

}
}),_0x38a31a;
for(var _0x307eda=_0x38a31a['_getSoundIds'](_0x2bd292),_0x40e584=0x0;
_0x40e584<_0x307eda['length'];
_0x40e584++){
_0x38a31a['_clearTimer'](_0x307eda[_0x40e584]);
var _0x4adc1f=_0x38a31a['_soundById'](_0x307eda[_0x40e584]);
if(_0x4adc1f&&!_0x4adc1f['_paused']&&(_0x4adc1f['_seek']=_0x38a31a['seek'](_0x307eda[_0x40e584]),_0x4adc1f['_rateSeek']=0x0,_0x4adc1f['_paused']=!0x0,_0x38a31a['_stopFade'](_0x307eda[_0x40e584]),_0x4adc1f['_node'])){
if(_0x38a31a['_webAudio']){
if(!_0x4adc1f['_node']['bufferSource'])continue;
'undefined'===typeof _0x4adc1f['_node']['bufferSource']['stop']?_0x4adc1f['_node']['bufferSource']['noteOff'](0x0):_0x4adc1f['_node']['bufferSource']['stop'](0x0),_0x38a31a['_cleanBuffer'](_0x4adc1f['_node']);

}else(!isNaN(_0x4adc1f['_node']['duration'])||Infinity===_0x4adc1f['_node']['duration'])&&_0x4adc1f['_node']['pause']();

}_0x1c5d6a||_0x38a31a['_emit']('pause',_0x4adc1f?_0x4adc1f['_id']:null);

}return _0x38a31a;

},'stop':function(_0x5a61ac,_0x5045ab){
var _0x1ee6e7=this;
if('loaded'!==_0x1ee6e7['_state']||_0x1ee6e7['_playLock'])return _0x1ee6e7['_queue']['push']({
'event':'stop','action':function(){
_0x1ee6e7['stop'](_0x5a61ac);

}
}),_0x1ee6e7;
for(var _0xb84574=_0x1ee6e7['_getSoundIds'](_0x5a61ac),_0x2cc117=0x0;
_0x2cc117<_0xb84574['length'];
_0x2cc117++){
_0x1ee6e7['_clearTimer'](_0xb84574[_0x2cc117]);
var _0x1f6e1a=_0x1ee6e7['_soundById'](_0xb84574[_0x2cc117]);
if(_0x1f6e1a){
_0x1f6e1a['_seek']=_0x1f6e1a['_start']||0x0,_0x1f6e1a['_rateSeek']=0x0,_0x1f6e1a['_paused']=!0x0,_0x1f6e1a['_ended']=!0x0,_0x1ee6e7['_stopFade'](_0xb84574[_0x2cc117]);
if(_0x1f6e1a['_node']){
if(_0x1ee6e7['_webAudio'])_0x1f6e1a['_node']['bufferSource']&&('undefined'===typeof _0x1f6e1a['_node']['bufferSource']['stop']?_0x1f6e1a['_node']['bufferSource']['noteOff'](0x0):_0x1f6e1a['_node']['bufferSource']['stop'](0x0),_0x1ee6e7['_cleanBuffer'](_0x1f6e1a['_node']));
else{
if(!isNaN(_0x1f6e1a['_node']['duration'])||Infinity===_0x1f6e1a['_node']['duration'])_0x1f6e1a['_node']['currentTime']=_0x1f6e1a['_start']||0x0,_0x1f6e1a['_node']['pause'](),Infinity===_0x1f6e1a['_node']['duration']&&_0x1ee6e7['_clearSound'](_0x1f6e1a['_node']);

}
}_0x5045ab||_0x1ee6e7['_emit']('stop',_0x1f6e1a['_id']);

}
}return _0x1ee6e7;

},'mute':function(_0x1f6c89,_0x3df088){
var _0x379b52=this;
if('loaded'!==_0x379b52['_state']||_0x379b52['_playLock'])return _0x379b52['_queue']['push']({
'event':'mute','action':function(){
_0x379b52['mute'](_0x1f6c89,_0x3df088);

}
}),_0x379b52;
if('undefined'===typeof _0x3df088){
if('boolean'===typeof _0x1f6c89)_0x379b52['_muted']=_0x1f6c89;
else return _0x379b52['_muted'];

}for(var _0x2bde0c=_0x379b52['_getSoundIds'](_0x3df088),_0x1de288=0x0;
_0x1de288<_0x2bde0c['length'];
_0x1de288++){
var _0x563d5c=_0x379b52['_soundById'](_0x2bde0c[_0x1de288]);
_0x563d5c&&(_0x563d5c['_muted']=_0x1f6c89,_0x563d5c['_interval']&&_0x379b52['_stopFade'](_0x563d5c['_id']),_0x379b52['_webAudio']&&_0x563d5c['_node']?_0x563d5c['_node']['gain']['setValueAtTime'](_0x1f6c89?0x0:_0x563d5c['_volume'],_0x5c173e['ctx']['currentTime']):_0x563d5c['_node']&&(_0x563d5c['_node']['muted']=_0x5c173e['_muted']?!0x0:_0x1f6c89),_0x379b52['_emit']('mute',_0x563d5c['_id']));

}return _0x379b52;

},'volume':function(){
var _0x1dbb82=this,_0x240086=arguments,_0x1f9487,_0x2fe2fb;
if(0x0===_0x240086['length'])return _0x1dbb82['_volume'];
0x1===_0x240086['length']||0x2===_0x240086['length']&&'undefined'===typeof _0x240086[0x1]?0x0<=_0x1dbb82['_getSoundIds']()['indexOf'](_0x240086[0x0])?_0x2fe2fb=parseInt(_0x240086[0x0],0xa):_0x1f9487=parseFloat(_0x240086[0x0]):0x2<=_0x240086['length']&&(_0x1f9487=parseFloat(_0x240086[0x0]),_0x2fe2fb=parseInt(_0x240086[0x1],0xa));
var _0x3b6d77;
if('undefined'!==typeof _0x1f9487&&0x0<=_0x1f9487&&0x1>=_0x1f9487){
if('loaded'!==_0x1dbb82['_state']||_0x1dbb82['_playLock'])return _0x1dbb82['_queue']['push']({
'event':'volume','action':function(){
_0x1dbb82['volume']['apply'](_0x1dbb82,_0x240086);

}
}),_0x1dbb82;
'undefined'===typeof _0x2fe2fb&&(_0x1dbb82['_volume']=_0x1f9487),_0x2fe2fb=_0x1dbb82['_getSoundIds'](_0x2fe2fb);
for(var _0x1868bd=0x0;
_0x1868bd<_0x2fe2fb['length'];
_0x1868bd++)if(_0x3b6d77=_0x1dbb82['_soundById'](_0x2fe2fb[_0x1868bd]))_0x3b6d77['_volume']=_0x1f9487,_0x240086[0x2]||_0x1dbb82['_stopFade'](_0x2fe2fb[_0x1868bd]),_0x1dbb82['_webAudio']&&_0x3b6d77['_node']&&!_0x3b6d77['_muted']?_0x3b6d77['_node']['gain']['setValueAtTime'](_0x1f9487,_0x5c173e['ctx']['currentTime']):_0x3b6d77['_node']&&!_0x3b6d77['_muted']&&(_0x3b6d77['_node']['volume']=_0x1f9487*_0x5c173e['volume']()),_0x1dbb82['_emit']('volume',_0x3b6d77['_id']);

}else return(_0x3b6d77=_0x2fe2fb?_0x1dbb82['_soundById'](_0x2fe2fb):_0x1dbb82['_sounds'][0x0])?_0x3b6d77['_volume']:0x0;
return _0x1dbb82;

},'fade':function(_0x584ce1,_0x2a4585,_0x278e2a,_0x1227f8){
var _0x493096=this;
if('loaded'!==_0x493096['_state']||_0x493096['_playLock'])return _0x493096['_queue']['push']({
'event':'fade','action':function(){
_0x493096['fade'](_0x584ce1,_0x2a4585,_0x278e2a,_0x1227f8);

}
}),_0x493096;
_0x584ce1=Math['min'](Math['max'](0x0,parseFloat(_0x584ce1)),0x1),_0x2a4585=Math['min'](Math['max'](0x0,parseFloat(_0x2a4585)),0x1),_0x278e2a=parseFloat(_0x278e2a),_0x493096['volume'](_0x584ce1,_0x1227f8);
for(var _0x11d56a=_0x493096['_getSoundIds'](_0x1227f8),_0xd571b=0x0;
_0xd571b<_0x11d56a['length'];
_0xd571b++){
var _0x241050=_0x493096['_soundById'](_0x11d56a[_0xd571b]);
if(_0x241050){
_0x1227f8||_0x493096['_stopFade'](_0x11d56a[_0xd571b]);
if(_0x493096['_webAudio']&&!_0x241050['_muted']){
var _0x5d8935=_0x5c173e['ctx']['currentTime'],_0x5d36ff=_0x5d8935+_0x278e2a/0x3e8;
_0x241050['_volume']=_0x584ce1,_0x241050['_node']['gain']['setValueAtTime'](_0x584ce1,_0x5d8935),_0x241050['_node']['gain']['linearRampToValueAtTime'](_0x2a4585,_0x5d36ff);

}_0x493096['_startFadeInterval'](_0x241050,_0x584ce1,_0x2a4585,_0x278e2a,_0x11d56a[_0xd571b],'undefined'===typeof _0x1227f8);

}
}return _0x493096;

},'_startFadeInterval':function(_0x16c8d4,_0x5ca355,_0x3b9240,_0x3b639e,_0x41f5d6,_0x5abc92){
var _0x3d0b29=this,_0x4c7a84=_0x5ca355,_0x27cc47=_0x3b9240-_0x5ca355;
_0x41f5d6=Math['abs'](_0x27cc47/0.01),_0x41f5d6=Math['max'](0x4,0x0<_0x41f5d6?_0x3b639e/_0x41f5d6:_0x3b639e);
var _0x144d06=Date['now']();
_0x16c8d4['_fadeTo']=_0x3b9240,_0x16c8d4['_interval']=setInterval(function(){
var _0x4f1f3d=(Date['now']()-_0x144d06)/_0x3b639e;
_0x144d06=Date['now'](),_0x4c7a84+=_0x27cc47*_0x4f1f3d,_0x4c7a84=0x0>_0x27cc47?Math['max'](_0x3b9240,_0x4c7a84):Math['min'](_0x3b9240,_0x4c7a84),_0x4c7a84=Math['round'](0x64*_0x4c7a84)/0x64,_0x3d0b29['_webAudio']?_0x16c8d4['_volume']=_0x4c7a84:_0x3d0b29['volume'](_0x4c7a84,_0x16c8d4['_id'],!0x0),_0x5abc92&&(_0x3d0b29['_volume']=_0x4c7a84);
if(_0x3b9240<_0x5ca355&&_0x4c7a84<=_0x3b9240||_0x3b9240>_0x5ca355&&_0x4c7a84>=_0x3b9240)clearInterval(_0x16c8d4['_interval']),_0x16c8d4['_interval']=null,_0x16c8d4['_fadeTo']=null,_0x3d0b29['volume'](_0x3b9240,_0x16c8d4['_id']),_0x3d0b29['_emit']('fade',_0x16c8d4['_id']);

},_0x41f5d6);

},'_stopFade':function(_0x5ee49a){
var _0x3d4142=this['_soundById'](_0x5ee49a);
return _0x3d4142&&_0x3d4142['_interval']&&(this['_webAudio']&&_0x3d4142['_node']['gain']['cancelScheduledValues'](_0x5c173e['ctx']['currentTime']),clearInterval(_0x3d4142['_interval']),_0x3d4142['_interval']=null,this['volume'](_0x3d4142['_fadeTo'],_0x5ee49a),_0x3d4142['_fadeTo']=null,this['_emit']('fade',_0x5ee49a)),this;

},'loop':function(){
var _0x3cfe90=arguments,_0x249d39,_0x4f807d;
if(0x0===_0x3cfe90['length'])return this['_loop'];
if(0x1===_0x3cfe90['length']){
if('boolean'===typeof _0x3cfe90[0x0])this['_loop']=_0x249d39=_0x3cfe90[0x0];
else return(_0x3cfe90=this['_soundById'](parseInt(_0x3cfe90[0x0],0xa)))?_0x3cfe90['_loop']:!0x1;

}else 0x2===_0x3cfe90['length']&&(_0x249d39=_0x3cfe90[0x0],_0x4f807d=parseInt(_0x3cfe90[0x1],0xa));
_0x4f807d=this['_getSoundIds'](_0x4f807d);
for(var _0xa5cf21=0x0;
_0xa5cf21<_0x4f807d['length'];
_0xa5cf21++)if(_0x3cfe90=this['_soundById'](_0x4f807d[_0xa5cf21])){
if(_0x3cfe90['_loop']=_0x249d39,this['_webAudio']&&_0x3cfe90['_node']&&_0x3cfe90['_node']['bufferSource']&&(_0x3cfe90['_node']['bufferSource']['loop']=_0x249d39))_0x3cfe90['_node']['bufferSource']['loopStart']=_0x3cfe90['_start']||0x0,_0x3cfe90['_node']['bufferSource']['loopEnd']=_0x3cfe90['_stop'];

}return this;

},'rate':function(){
var _0x52496a=this,_0x1a4c35=arguments,_0xec3e69,_0x14dae2;
0x0===_0x1a4c35['length']?_0x14dae2=_0x52496a['_sounds'][0x0]['_id']:0x1===_0x1a4c35['length']?0x0<=_0x52496a['_getSoundIds']()['indexOf'](_0x1a4c35[0x0])?_0x14dae2=parseInt(_0x1a4c35[0x0],0xa):_0xec3e69=parseFloat(_0x1a4c35[0x0]):0x2===_0x1a4c35['length']&&(_0xec3e69=parseFloat(_0x1a4c35[0x0]),_0x14dae2=parseInt(_0x1a4c35[0x1],0xa));
var _0x4bd1aa;
if('number'===typeof _0xec3e69){
if('loaded'!==_0x52496a['_state']||_0x52496a['_playLock'])return _0x52496a['_queue']['push']({
'event':'rate','action':function(){
_0x52496a['rate']['apply'](_0x52496a,_0x1a4c35);

}
}),_0x52496a;
'undefined'===typeof _0x14dae2&&(_0x52496a['_rate']=_0xec3e69),_0x14dae2=_0x52496a['_getSoundIds'](_0x14dae2);
for(var _0x138f56=0x0;
_0x138f56<_0x14dae2['length'];
_0x138f56++)if(_0x4bd1aa=_0x52496a['_soundById'](_0x14dae2[_0x138f56])){
_0x52496a['playing'](_0x14dae2[_0x138f56])&&(_0x4bd1aa['_rateSeek']=_0x52496a['seek'](_0x14dae2[_0x138f56]),_0x4bd1aa['_playStart']=_0x52496a['_webAudio']?_0x5c173e['ctx']['currentTime']:_0x4bd1aa['_playStart']),_0x4bd1aa['_rate']=_0xec3e69,_0x52496a['_webAudio']&&_0x4bd1aa['_node']&&_0x4bd1aa['_node']['bufferSource']?_0x4bd1aa['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0xec3e69,_0x5c173e['ctx']['currentTime']):_0x4bd1aa['_node']&&(_0x4bd1aa['_node']['playbackRate']=_0xec3e69);
var _0x2ee275=_0x52496a['seek'](_0x14dae2[_0x138f56]),_0x2ee275=0x3e8*((_0x52496a['_sprite'][_0x4bd1aa['_sprite']][0x0]+_0x52496a['_sprite'][_0x4bd1aa['_sprite']][0x1])/0x3e8-_0x2ee275)/Math['abs'](_0x4bd1aa['_rate']);
if(_0x52496a['_endTimers'][_0x14dae2[_0x138f56]]||!_0x4bd1aa['_paused'])_0x52496a['_clearTimer'](_0x14dae2[_0x138f56]),_0x52496a['_endTimers'][_0x14dae2[_0x138f56]]=setTimeout(_0x52496a['_ended']['bind'](_0x52496a,_0x4bd1aa),_0x2ee275);
_0x52496a['_emit']('rate',_0x4bd1aa['_id']);

}
}else return(_0x4bd1aa=_0x52496a['_soundById'](_0x14dae2))?_0x4bd1aa['_rate']:_0x52496a['_rate'];
return _0x52496a;

},'seek':function(){
var _0x51a515=this,_0x5b34fd=arguments,_0x41897a,_0x539b38;
0x0===_0x5b34fd['length']?_0x539b38=_0x51a515['_sounds'][0x0]['_id']:0x1===_0x5b34fd['length']?0x0<=_0x51a515['_getSoundIds']()['indexOf'](_0x5b34fd[0x0])?_0x539b38=parseInt(_0x5b34fd[0x0],0xa):_0x51a515['_sounds']['length']&&(_0x539b38=_0x51a515['_sounds'][0x0]['_id'],_0x41897a=parseFloat(_0x5b34fd[0x0])):0x2===_0x5b34fd['length']&&(_0x41897a=parseFloat(_0x5b34fd[0x0]),_0x539b38=parseInt(_0x5b34fd[0x1],0xa));
if('undefined'===typeof _0x539b38)return _0x51a515;
if('loaded'!==_0x51a515['_state']||_0x51a515['_playLock'])return _0x51a515['_queue']['push']({
'event':'seek','action':function(){
_0x51a515['seek']['apply'](_0x51a515,_0x5b34fd);

}
}),_0x51a515;
var _0x5648a2=_0x51a515['_soundById'](_0x539b38);
if(_0x5648a2){
if('number'===typeof _0x41897a&&0x0<=_0x41897a){
var _0x3504dc=_0x51a515['playing'](_0x539b38);
_0x3504dc&&_0x51a515['pause'](_0x539b38,!0x0),_0x5648a2['_seek']=_0x41897a,_0x5648a2['_ended']=!0x1,_0x51a515['_clearTimer'](_0x539b38),!_0x51a515['_webAudio']&&_0x5648a2['_node']&&!isNaN(_0x5648a2['_node']['duration'])&&(_0x5648a2['_node']['currentTime']=_0x41897a);
var _0x251f2b=function(){
_0x51a515['_emit']('seek',_0x539b38),_0x3504dc&&_0x51a515['play'](_0x539b38,!0x0);

};
if(_0x3504dc&&!_0x51a515['_webAudio']){
var _0x4917d6=function(){
_0x51a515['_playLock']?setTimeout(_0x4917d6,0x0):_0x251f2b();

};
setTimeout(_0x4917d6,0x0);

}else _0x251f2b();

}else return _0x51a515['_webAudio']?(_0x41897a=_0x51a515['playing'](_0x539b38)?_0x5c173e['ctx']['currentTime']-_0x5648a2['_playStart']:0x0,_0x5648a2['_seek']+((_0x5648a2['_rateSeek']?_0x5648a2['_rateSeek']-_0x5648a2['_seek']:0x0)+_0x41897a*Math['abs'](_0x5648a2['_rate']))):_0x5648a2['_node']['currentTime'];

}return _0x51a515;

},'playing':function(_0xb49258){
if('number'===typeof _0xb49258)return(_0xb49258=this['_soundById'](_0xb49258))?!_0xb49258['_paused']:!0x1;
for(_0xb49258=0x0;
_0xb49258<this['_sounds']['length'];
_0xb49258++)if(!this['_sounds'][_0xb49258]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x3cfc74){
var _0x2df7c8=this['_duration'];
return(_0x3cfc74=this['_soundById'](_0x3cfc74))&&(_0x2df7c8=this['_sprite'][_0x3cfc74['_sprite']][0x1]/0x3e8),_0x2df7c8;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x2c5e39=this['_sounds'],_0x2c1f7f=0x0;
_0x2c1f7f<_0x2c5e39['length'];
_0x2c1f7f++)_0x2c5e39[_0x2c1f7f]['_paused']||this['stop'](_0x2c5e39[_0x2c1f7f]['_id']),this['_webAudio']||(this['_clearSound'](_0x2c5e39[_0x2c1f7f]['_node']),_0x2c5e39[_0x2c1f7f]['_node']['removeEventListener']('error',_0x2c5e39[_0x2c1f7f]['_errorFn'],!0x1),_0x2c5e39[_0x2c1f7f]['_node']['removeEventListener'](_0x5c173e['_canPlayEvent'],_0x2c5e39[_0x2c1f7f]['_loadFn'],!0x1),_0x5c173e['_releaseHtml5Audio'](_0x2c5e39[_0x2c1f7f]['_node'])),delete _0x2c5e39[_0x2c1f7f]['_node'],this['_clearTimer'](_0x2c5e39[_0x2c1f7f]['_id']);
_0x2c1f7f=_0x5c173e['_howls']['indexOf'](this),0x0<=_0x2c1f7f&&_0x5c173e['_howls']['splice'](_0x2c1f7f,0x1),_0x2c5e39=!0x0;
for(_0x2c1f7f=0x0;
_0x2c1f7f<_0x5c173e['_howls']['length'];
_0x2c1f7f++)if(_0x5c173e['_howls'][_0x2c1f7f]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x5c173e['_howls'][_0x2c1f7f]['_src'])){
_0x2c5e39=!0x1;
break;

}return _0x26b07f&&_0x2c5e39&&delete _0x26b07f[this['_src']],_0x5c173e['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x106c62,_0x2dd5e1,_0x269e06,_0x5a0bb0){
return _0x106c62=this['_on'+_0x106c62],'function'===typeof _0x2dd5e1&&_0x106c62['push'](_0x5a0bb0?{
'id':_0x269e06,'fn':_0x2dd5e1,'once':_0x5a0bb0
}:{
'id':_0x269e06,'fn':_0x2dd5e1
}),this;

},'off':function(_0x31a5c9,_0x1c8ae5,_0xf89abb){
var _0x51b430=this['_on'+_0x31a5c9],_0x3d1314=0x0;
'number'===typeof _0x1c8ae5&&(_0xf89abb=_0x1c8ae5,_0x1c8ae5=null);
if(_0x1c8ae5||_0xf89abb)for(_0x3d1314=0x0;
_0x3d1314<_0x51b430['length'];
_0x3d1314++){
if(_0x31a5c9=_0xf89abb===_0x51b430[_0x3d1314]['id'],_0x1c8ae5===_0x51b430[_0x3d1314]['fn']&&_0x31a5c9||!_0x1c8ae5&&_0x31a5c9){
_0x51b430['splice'](_0x3d1314,0x1);
break;

}
}else{
if(_0x31a5c9)this['_on'+_0x31a5c9]=[];
else{
_0x1c8ae5=Object['keys'](this);
for(_0x3d1314=0x0;
_0x3d1314<_0x1c8ae5['length'];
_0x3d1314++)0x0===_0x1c8ae5[_0x3d1314]['indexOf']('_on')&&Array['isArray'](this[_0x1c8ae5[_0x3d1314]])&&(this[_0x1c8ae5[_0x3d1314]]=[]);

}
}return this;

},'once':function(_0x5d7f46,_0x2c0606,_0x2aec4c){
return this['on'](_0x5d7f46,_0x2c0606,_0x2aec4c,0x1),this;

},'_emit':function(_0x3accea,_0x4eb3da,_0x50fda2){
for(var _0x2adad3=this['_on'+_0x3accea],_0x26fb3a=_0x2adad3['length']-0x1;
0x0<=_0x26fb3a;
_0x26fb3a--)if(!_0x2adad3[_0x26fb3a]['id']||_0x2adad3[_0x26fb3a]['id']===_0x4eb3da||'load'===_0x3accea)setTimeout(function(_0x248fbd){
_0x248fbd['call'](this,_0x4eb3da,_0x50fda2);

}['bind'](this,_0x2adad3[_0x26fb3a]['fn']),0x0),_0x2adad3[_0x26fb3a]['once']&&this['off'](_0x3accea,_0x2adad3[_0x26fb3a]['fn'],_0x2adad3[_0x26fb3a]['id']);
return this['_loadQueue'](_0x3accea),this;

},'_loadQueue':function(_0x2b3e09){
if(0x0<this['_queue']['length']){
var _0x407fc6=this['_queue'][0x0];
_0x407fc6['event']===_0x2b3e09&&(this['_queue']['shift'](),this['_loadQueue']()),_0x2b3e09||_0x407fc6['action']();

}return this;

},'_ended':function(_0x4669b4){
var _0x3535da=_0x4669b4['_sprite'];
if(!this['_webAudio']&&_0x4669b4['_node']&&!_0x4669b4['_node']['paused']&&!_0x4669b4['_node']['ended']&&_0x4669b4['_node']['currentTime']<_0x4669b4['_stop'])return setTimeout(this['_ended']['bind'](this,_0x4669b4),0x64),this;
_0x3535da=!(!_0x4669b4['_loop']&&!this['_sprite'][_0x3535da][0x2]),this['_emit']('end',_0x4669b4['_id']),!this['_webAudio']&&_0x3535da&&this['stop'](_0x4669b4['_id'],!0x0)['play'](_0x4669b4['_id']);
if(this['_webAudio']&&_0x3535da){
this['_emit']('play',_0x4669b4['_id']),_0x4669b4['_seek']=_0x4669b4['_start']||0x0,_0x4669b4['_rateSeek']=0x0,_0x4669b4['_playStart']=_0x5c173e['ctx']['currentTime'];
var _0x431359=0x3e8*(_0x4669b4['_stop']-_0x4669b4['_start'])/Math['abs'](_0x4669b4['_rate']);
this['_endTimers'][_0x4669b4['_id']]=setTimeout(this['_ended']['bind'](this,_0x4669b4),_0x431359);

}return this['_webAudio']&&!_0x3535da&&(_0x4669b4['_paused']=!0x0,_0x4669b4['_ended']=!0x0,_0x4669b4['_seek']=_0x4669b4['_start']||0x0,_0x4669b4['_rateSeek']=0x0,this['_clearTimer'](_0x4669b4['_id']),this['_cleanBuffer'](_0x4669b4['_node']),_0x5c173e['_autoSuspend']()),!this['_webAudio']&&!_0x3535da&&this['stop'](_0x4669b4['_id'],!0x0),this;

},'_clearTimer':function(_0x2f9de6){
if(this['_endTimers'][_0x2f9de6]){
if('function'!==typeof this['_endTimers'][_0x2f9de6])clearTimeout(this['_endTimers'][_0x2f9de6]);
else{
var _0x2db1ee=this['_soundById'](_0x2f9de6);
_0x2db1ee&&_0x2db1ee['_node']&&_0x2db1ee['_node']['removeEventListener']('ended',this['_endTimers'][_0x2f9de6],!0x1);

}delete this['_endTimers'][_0x2f9de6];

}return this;

},'_soundById':function(_0x2e1ea7){
for(var _0x3ffae3=0x0;
_0x3ffae3<this['_sounds']['length'];
_0x3ffae3++)if(_0x2e1ea7===this['_sounds'][_0x3ffae3]['_id'])return this['_sounds'][_0x3ffae3];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x6dc166=0x0;
_0x6dc166<this['_sounds']['length'];
_0x6dc166++)if(this['_sounds'][_0x6dc166]['_ended'])return this['_sounds'][_0x6dc166]['reset']();
return new _0x3ef1f5(this);

},'_drain':function(){
var _0x51639c=this['_pool'],_0x17afa6=0x0,_0x5c6767=0x0;
if(!(this['_sounds']['length']<_0x51639c)){
for(_0x5c6767=0x0;
_0x5c6767<this['_sounds']['length'];
_0x5c6767++)this['_sounds'][_0x5c6767]['_ended']&&_0x17afa6++;
for(_0x5c6767=this['_sounds']['length']-0x1;
0x0<=_0x5c6767&&!(_0x17afa6<=_0x51639c);
_0x5c6767--)this['_sounds'][_0x5c6767]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x5c6767]['_node']&&this['_sounds'][_0x5c6767]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x5c6767,0x1),_0x17afa6--);

}
},'_getSoundIds':function(_0x1a60c3){
if('undefined'===typeof _0x1a60c3){
_0x1a60c3=[];
for(var _0x1055df=0x0;
_0x1055df<this['_sounds']['length'];
_0x1055df++)_0x1a60c3['push'](this['_sounds'][_0x1055df]['_id']);
return _0x1a60c3;

}return[_0x1a60c3];

},'_refreshBuffer':function(_0x4b81cf){
_0x4b81cf['_node']['bufferSource']=_0x5c173e['ctx']['createBufferSource'](),_0x4b81cf['_node']['bufferSource']['buffer']=_0x26b07f[this['_src']],_0x4b81cf['_panner']?_0x4b81cf['_node']['bufferSource']['connect'](_0x4b81cf['_panner']):_0x4b81cf['_node']['bufferSource']['connect'](_0x4b81cf['_node']);
if(_0x4b81cf['_node']['bufferSource']['loop']=_0x4b81cf['_loop'])_0x4b81cf['_node']['bufferSource']['loopStart']=_0x4b81cf['_start']||0x0,_0x4b81cf['_node']['bufferSource']['loopEnd']=_0x4b81cf['_stop']||0x0;
return _0x4b81cf['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x4b81cf['_rate'],_0x5c173e['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x9ef907){
var _0x42cd7a=_0x5c173e['_navigator']&&0x0<=_0x5c173e['_navigator']['vendor']['indexOf']('Apple');
if(_0x5c173e['_scratchBuffer']&&_0x9ef907['bufferSource']&&(_0x9ef907['bufferSource']['onended']=null,_0x9ef907['bufferSource']['disconnect'](0x0),_0x42cd7a))try{
_0x9ef907['bufferSource']['buffer']=_0x5c173e['_scratchBuffer'];

}catch(_0x5dd79b){

}return _0x9ef907['bufferSource']=null,this;

},'_clearSound':function(_0x5e845e){
/MSIE |Trident\//['test'](_0x5c173e['_navigator']&&_0x5c173e['_navigator']['userAgent'])||(_0x5e845e['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x3ef1f5=function(_0x1cf905){
this['_parent']=_0x1cf905,this['init']();

};
_0x3ef1f5['prototype']={
'init':function(){
var _0x5033ef=this['_parent'];
return this['_muted']=_0x5033ef['_muted'],this['_loop']=_0x5033ef['_loop'],this['_volume']=_0x5033ef['_volume'],this['_rate']=_0x5033ef['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x5c173e['_counter'],_0x5033ef['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x3332d7=this['_parent'],_0x15e986=_0x5c173e['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x3332d7['_webAudio']?(this['_node']='undefined'===typeof _0x5c173e['ctx']['createGain']?_0x5c173e['ctx']['createGainNode']():_0x5c173e['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x15e986,_0x5c173e['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x5c173e['masterGain'])):_0x5c173e['noAudio']||(this['_node']=_0x5c173e['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x5c173e['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x3332d7['_src'],this['_node']['preload']=!0x0===_0x3332d7['_preload']?'auto':_0x3332d7['_preload'],this['_node']['volume']=_0x15e986*_0x5c173e['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x118731=this['_parent'];
return this['_muted']=_0x118731['_muted'],this['_loop']=_0x118731['_loop'],this['_volume']=_0x118731['_volume'],this['_rate']=_0x118731['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x5c173e['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x297a40=this['_parent'];
_0x297a40['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x297a40['_sprite'])['length']&&(_0x297a40['_sprite']={
'__default':[0x0,0x3e8*_0x297a40['_duration']]
}),'loaded'!==_0x297a40['_state']&&(_0x297a40['_state']='loaded',_0x297a40['_emit']('load'),_0x297a40['_loadQueue']()),this['_node']['removeEventListener'](_0x5c173e['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x26b07f={

},_0x4424f7=function(_0x4da6fc,_0x526ae2){
var _0x102f8e=function(){
_0x526ae2['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x2f900f=function(_0x383ca0){
_0x383ca0&&0x0<_0x526ae2['_sounds']['length']?(_0x26b07f[_0x526ae2['_src']]=_0x383ca0,_0x231552(_0x526ae2,_0x383ca0)):_0x102f8e();

};
'undefined'!==typeof Promise&&0x1===_0x5c173e['ctx']['decodeAudioData']['length']?_0x5c173e['ctx']['decodeAudioData'](_0x4da6fc)['then'](_0x2f900f)['catch'](_0x102f8e):_0x5c173e['ctx']['decodeAudioData'](_0x4da6fc,_0x2f900f,_0x102f8e);

},_0x231552=function(_0x245ace,_0x2b60d2){
_0x2b60d2&&!_0x245ace['_duration']&&(_0x245ace['_duration']=_0x2b60d2['duration']),0x0===Object['keys'](_0x245ace['_sprite'])['length']&&(_0x245ace['_sprite']={
'__default':[0x0,0x3e8*_0x245ace['_duration']]
}),'loaded'!==_0x245ace['_state']&&(_0x245ace['_state']='loaded',_0x245ace['_emit']('load'),_0x245ace['_loadQueue']());

},_0x1cfeb8=function(){
if(_0x5c173e['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x5c173e['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x5c173e['ctx']=new webkitAudioContext():_0x5c173e['usingWebAudio']=!0x1;

}catch(_0xdeef79){
_0x5c173e['usingWebAudio']=!0x1;

}_0x5c173e['ctx']||(_0x5c173e['usingWebAudio']=!0x1);
var _0x6b9ee1=/iP(hone|od|ad)/['test'](_0x5c173e['_navigator']&&_0x5c173e['_navigator']['platform']),_0x105293=_0x5c173e['_navigator']&&_0x5c173e['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x105293=_0x105293?parseInt(_0x105293[0x1],0xa):null;
_0x6b9ee1&&_0x105293&&0x9>_0x105293&&(_0x6b9ee1=/safari/['test'](_0x5c173e['_navigator']&&_0x5c173e['_navigator']['userAgent']['toLowerCase']()),_0x5c173e['_navigator']&&!_0x6b9ee1&&(_0x5c173e['usingWebAudio']=!0x1)),_0x5c173e['usingWebAudio']&&(_0x5c173e['masterGain']='undefined'===typeof _0x5c173e['ctx']['createGain']?_0x5c173e['ctx']['createGainNode']():_0x5c173e['ctx']['createGain'](),_0x5c173e['masterGain']['gain']['setValueAtTime'](_0x5c173e['_muted']?0x0:_0x5c173e['_volume'],_0x5c173e['ctx']['currentTime']),_0x5c173e['masterGain']['connect'](_0x5c173e['ctx']['destination'])),_0x5c173e['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x5c173e,'Howl':_0xc80f4d
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x5c173e,exports['Howl']=_0xc80f4d),'undefined'!==typeof global?(global['HowlerGlobal']=_0x1c7a1d,global['Howler']=_0x5c173e,global['Howl']=_0xc80f4d,global['Sound']=_0x3ef1f5):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x1c7a1d,window['Howler']=_0x5c173e,window['Howl']=_0xc80f4d,window['Sound']=_0x3ef1f5);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x1e7af7){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x5e574a=this['_howls']['length']-0x1;
0x0<=_0x5e574a;
_0x5e574a--)this['_howls'][_0x5e574a]['stereo'](_0x1e7af7);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x158948,_0x31d47d,_0xaf942d){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x31d47d='number'!==typeof _0x31d47d?this['_pos'][0x1]:_0x31d47d,_0xaf942d='number'!==typeof _0xaf942d?this['_pos'][0x2]:_0xaf942d;
if('number'===typeof _0x158948)this['_pos']=[_0x158948,_0x31d47d,_0xaf942d],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x12d195,_0x14cd06,_0x686477,_0x1a183c,_0xef7efd,_0x418ca1){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x4bbbbe=this['_orientation'];
_0x14cd06='number'!==typeof _0x14cd06?_0x4bbbbe[0x1]:_0x14cd06,_0x686477='number'!==typeof _0x686477?_0x4bbbbe[0x2]:_0x686477,_0x1a183c='number'!==typeof _0x1a183c?_0x4bbbbe[0x3]:_0x1a183c,_0xef7efd='number'!==typeof _0xef7efd?_0x4bbbbe[0x4]:_0xef7efd,_0x418ca1='number'!==typeof _0x418ca1?_0x4bbbbe[0x5]:_0x418ca1;
if('number'===typeof _0x12d195)this['_orientation']=[_0x12d195,_0x14cd06,_0x686477,_0x1a183c,_0xef7efd,_0x418ca1],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x12d195,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x14cd06,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x686477,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x1a183c,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0xef7efd,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x418ca1,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x12d195,_0x14cd06,_0x686477,_0x1a183c,_0xef7efd,_0x418ca1);
else return _0x4bbbbe;
return this;

};
var _0x20dd6a=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x11da04){
return this['_orientation']=_0x11da04['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x11da04['stereo']||null,this['_pos']=_0x11da04['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x11da04['coneInnerAngle']?_0x11da04['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x11da04['coneOuterAngle']?_0x11da04['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x11da04['coneOuterGain']?_0x11da04['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x11da04['distanceModel']?_0x11da04['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x11da04['maxDistance']?_0x11da04['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x11da04['panningModel']?_0x11da04['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x11da04['refDistance']?_0x11da04['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x11da04['rolloffFactor']?_0x11da04['rolloffFactor']:0x1
},this['_onstereo']=_0x11da04['onstereo']?[{
'fn':_0x11da04['onstereo']
}]:[],this['_onpos']=_0x11da04['onpos']?[{
'fn':_0x11da04['onpos']
}]:[],this['_onorientation']=_0x11da04['onorientation']?[{
'fn':_0x11da04['onorientation']
}]:[],_0x20dd6a['call'](this,_0x11da04);

},Howl['prototype']['stereo']=function(_0x40ed77,_0x1e8c01){
var _0x4da435=this;
if(!_0x4da435['_webAudio'])return _0x4da435;
if('loaded'!==_0x4da435['_state'])return _0x4da435['_queue']['push']({
'event':'stereo','action':function(){
_0x4da435['stereo'](_0x40ed77,_0x1e8c01);

}
}),_0x4da435;
var _0x48f3a0='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x1e8c01){
if('number'===typeof _0x40ed77)_0x4da435['_stereo']=_0x40ed77,_0x4da435['_pos']=[_0x40ed77,0x0,0x0];
else return _0x4da435['_stereo'];

}for(var _0x2852a4=_0x4da435['_getSoundIds'](_0x1e8c01),_0x13a3ed=0x0;
_0x13a3ed<_0x2852a4['length'];
_0x13a3ed++){
var _0xf739ec=_0x4da435['_soundById'](_0x2852a4[_0x13a3ed]);
if(_0xf739ec){
if('number'===typeof _0x40ed77)_0xf739ec['_stereo']=_0x40ed77,_0xf739ec['_pos']=[_0x40ed77,0x0,0x0],_0xf739ec['_node']&&(_0xf739ec['_pannerAttr']['panningModel']='equalpower',(!_0xf739ec['_panner']||!_0xf739ec['_panner']['pan'])&&_0xe8c6e(_0xf739ec,_0x48f3a0),'spatial'===_0x48f3a0?'undefined'!==typeof _0xf739ec['_panner']['positionX']?(_0xf739ec['_panner']['positionX']['setValueAtTime'](_0x40ed77,Howler['ctx']['currentTime']),_0xf739ec['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0xf739ec['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0xf739ec['_panner']['setPosition'](_0x40ed77,0x0,0x0):_0xf739ec['_panner']['pan']['setValueAtTime'](_0x40ed77,Howler['ctx']['currentTime'])),_0x4da435['_emit']('stereo',_0xf739ec['_id']);
else return _0xf739ec['_stereo'];

}
}return _0x4da435;

},Howl['prototype']['pos']=function(_0x47071f,_0x183031,_0x1cd4c5,_0x9cc768){
var _0xb54869=this;
if(!_0xb54869['_webAudio'])return _0xb54869;
if('loaded'!==_0xb54869['_state'])return _0xb54869['_queue']['push']({
'event':'pos','action':function(){
_0xb54869['pos'](_0x47071f,_0x183031,_0x1cd4c5,_0x9cc768);

}
}),_0xb54869;
_0x183031='number'!==typeof _0x183031?0x0:_0x183031,_0x1cd4c5='number'!==typeof _0x1cd4c5?-0.5:_0x1cd4c5;
if('undefined'===typeof _0x9cc768){
if('number'===typeof _0x47071f)_0xb54869['_pos']=[_0x47071f,_0x183031,_0x1cd4c5];
else return _0xb54869['_pos'];

}for(var _0x3309ba=_0xb54869['_getSoundIds'](_0x9cc768),_0x4c18a2=0x0;
_0x4c18a2<_0x3309ba['length'];
_0x4c18a2++){
var _0x519dcd=_0xb54869['_soundById'](_0x3309ba[_0x4c18a2]);
if(_0x519dcd){
if('number'===typeof _0x47071f)_0x519dcd['_pos']=[_0x47071f,_0x183031,_0x1cd4c5],_0x519dcd['_node']&&((!_0x519dcd['_panner']||_0x519dcd['_panner']['pan'])&&_0xe8c6e(_0x519dcd,'spatial'),'undefined'!==typeof _0x519dcd['_panner']['positionX']?(_0x519dcd['_panner']['positionX']['setValueAtTime'](_0x47071f,Howler['ctx']['currentTime']),_0x519dcd['_panner']['positionY']['setValueAtTime'](_0x183031,Howler['ctx']['currentTime']),_0x519dcd['_panner']['positionZ']['setValueAtTime'](_0x1cd4c5,Howler['ctx']['currentTime'])):_0x519dcd['_panner']['setPosition'](_0x47071f,_0x183031,_0x1cd4c5)),_0xb54869['_emit']('pos',_0x519dcd['_id']);
else return _0x519dcd['_pos'];

}
}return _0xb54869;

},Howl['prototype']['orientation']=function(_0x764996,_0x4173eb,_0x2bdc6c,_0xb779bb){
var _0x1d6c51=this;
if(!_0x1d6c51['_webAudio'])return _0x1d6c51;
if('loaded'!==_0x1d6c51['_state'])return _0x1d6c51['_queue']['push']({
'event':'orientation','action':function(){
_0x1d6c51['orientation'](_0x764996,_0x4173eb,_0x2bdc6c,_0xb779bb);

}
}),_0x1d6c51;
_0x4173eb='number'!==typeof _0x4173eb?_0x1d6c51['_orientation'][0x1]:_0x4173eb,_0x2bdc6c='number'!==typeof _0x2bdc6c?_0x1d6c51['_orientation'][0x2]:_0x2bdc6c;
if('undefined'===typeof _0xb779bb){
if('number'===typeof _0x764996)_0x1d6c51['_orientation']=[_0x764996,_0x4173eb,_0x2bdc6c];
else return _0x1d6c51['_orientation'];

}for(var _0x271782=_0x1d6c51['_getSoundIds'](_0xb779bb),_0x4a536d=0x0;
_0x4a536d<_0x271782['length'];
_0x4a536d++){
var _0x4fe4f3=_0x1d6c51['_soundById'](_0x271782[_0x4a536d]);
if(_0x4fe4f3){
if('number'===typeof _0x764996)_0x4fe4f3['_orientation']=[_0x764996,_0x4173eb,_0x2bdc6c],_0x4fe4f3['_node']&&(_0x4fe4f3['_panner']||(_0x4fe4f3['_pos']||(_0x4fe4f3['_pos']=_0x1d6c51['_pos']||[0x0,0x0,-0.5]),_0xe8c6e(_0x4fe4f3,'spatial')),'undefined'!==typeof _0x4fe4f3['_panner']['orientationX']?(_0x4fe4f3['_panner']['orientationX']['setValueAtTime'](_0x764996,Howler['ctx']['currentTime']),_0x4fe4f3['_panner']['orientationY']['setValueAtTime'](_0x4173eb,Howler['ctx']['currentTime']),_0x4fe4f3['_panner']['orientationZ']['setValueAtTime'](_0x2bdc6c,Howler['ctx']['currentTime'])):_0x4fe4f3['_panner']['setOrientation'](_0x764996,_0x4173eb,_0x2bdc6c)),_0x1d6c51['_emit']('orientation',_0x4fe4f3['_id']);
else return _0x4fe4f3['_orientation'];

}
}return _0x1d6c51;

},Howl['prototype']['pannerAttr']=function(){
var _0x3a2bb8=arguments,_0x1a9544,_0x5b7004;
if(!this['_webAudio'])return this;
if(0x0===_0x3a2bb8['length'])return this['_pannerAttr'];
if(0x1===_0x3a2bb8['length']){
if('object'===typeof _0x3a2bb8[0x0])_0x1a9544=_0x3a2bb8[0x0],'undefined'===typeof _0x5b7004&&(_0x1a9544['pannerAttr']||(_0x1a9544['pannerAttr']={
'coneInnerAngle':_0x1a9544['coneInnerAngle'],'coneOuterAngle':_0x1a9544['coneOuterAngle'],'coneOuterGain':_0x1a9544['coneOuterGain'],'distanceModel':_0x1a9544['distanceModel'],'maxDistance':_0x1a9544['maxDistance'],'refDistance':_0x1a9544['refDistance'],'rolloffFactor':_0x1a9544['rolloffFactor'],'panningModel':_0x1a9544['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x1a9544['pannerAttr']['coneInnerAngle']?_0x1a9544['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x1a9544['pannerAttr']['coneOuterAngle']?_0x1a9544['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x1a9544['pannerAttr']['coneOuterGain']?_0x1a9544['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x1a9544['pannerAttr']['distanceModel']?_0x1a9544['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x1a9544['pannerAttr']['maxDistance']?_0x1a9544['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x1a9544['pannerAttr']['refDistance']?_0x1a9544['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x1a9544['pannerAttr']['rolloffFactor']?_0x1a9544['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x1a9544['pannerAttr']['panningModel']?_0x1a9544['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x3a2bb8=this['_soundById'](parseInt(_0x3a2bb8[0x0],0xa)))?_0x3a2bb8['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x3a2bb8['length']&&(_0x1a9544=_0x3a2bb8[0x0],_0x5b7004=parseInt(_0x3a2bb8[0x1],0xa));
_0x5b7004=this['_getSoundIds'](_0x5b7004);
for(var _0x438f2e=0x0;
_0x438f2e<_0x5b7004['length'];
_0x438f2e++)if(_0x3a2bb8=this['_soundById'](_0x5b7004[_0x438f2e])){
var _0x56233e=_0x3a2bb8['_pannerAttr'],_0x56233e={
'coneInnerAngle':'undefined'!==typeof _0x1a9544['coneInnerAngle']?_0x1a9544['coneInnerAngle']:_0x56233e['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x1a9544['coneOuterAngle']?_0x1a9544['coneOuterAngle']:_0x56233e['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x1a9544['coneOuterGain']?_0x1a9544['coneOuterGain']:_0x56233e['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x1a9544['distanceModel']?_0x1a9544['distanceModel']:_0x56233e['distanceModel'],'maxDistance':'undefined'!==typeof _0x1a9544['maxDistance']?_0x1a9544['maxDistance']:_0x56233e['maxDistance'],'refDistance':'undefined'!==typeof _0x1a9544['refDistance']?_0x1a9544['refDistance']:_0x56233e['refDistance'],'rolloffFactor':'undefined'!==typeof _0x1a9544['rolloffFactor']?_0x1a9544['rolloffFactor']:_0x56233e['rolloffFactor'],'panningModel':'undefined'!==typeof _0x1a9544['panningModel']?_0x1a9544['panningModel']:_0x56233e['panningModel']
},_0x427d08=_0x3a2bb8['_panner'];
_0x427d08?(_0x427d08['coneInnerAngle']=_0x56233e['coneInnerAngle'],_0x427d08['coneOuterAngle']=_0x56233e['coneOuterAngle'],_0x427d08['coneOuterGain']=_0x56233e['coneOuterGain'],_0x427d08['distanceModel']=_0x56233e['distanceModel'],_0x427d08['maxDistance']=_0x56233e['maxDistance'],_0x427d08['refDistance']=_0x56233e['refDistance'],_0x427d08['rolloffFactor']=_0x56233e['rolloffFactor'],_0x427d08['panningModel']=_0x56233e['panningModel']):(_0x3a2bb8['_pos']||(_0x3a2bb8['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0xe8c6e(_0x3a2bb8,'spatial'));

}return this;

};
var _0x4d3d87=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x5628e4=this['_parent'];
this['_orientation']=_0x5628e4['_orientation'],this['_stereo']=_0x5628e4['_stereo'],this['_pos']=_0x5628e4['_pos'],this['_pannerAttr']=_0x5628e4['_pannerAttr'],_0x4d3d87['call'](this),this['_stereo']?_0x5628e4['stereo'](this['_stereo']):this['_pos']&&_0x5628e4['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x359e88=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x1ced63=this['_parent'];
return this['_orientation']=_0x1ced63['_orientation'],this['_stereo']=_0x1ced63['_stereo'],this['_pos']=_0x1ced63['_pos'],this['_pannerAttr']=_0x1ced63['_pannerAttr'],this['_stereo']?_0x1ced63['stereo'](this['_stereo']):this['_pos']?_0x1ced63['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x1ced63['_refreshBuffer'](this)),_0x359e88['call'](this);

};
var _0xe8c6e=function(_0x102380,_0x43c298){
'spatial'===(_0x43c298||'spatial')?(_0x102380['_panner']=Howler['ctx']['createPanner'](),_0x102380['_panner']['coneInnerAngle']=_0x102380['_pannerAttr']['coneInnerAngle'],_0x102380['_panner']['coneOuterAngle']=_0x102380['_pannerAttr']['coneOuterAngle'],_0x102380['_panner']['coneOuterGain']=_0x102380['_pannerAttr']['coneOuterGain'],_0x102380['_panner']['distanceModel']=_0x102380['_pannerAttr']['distanceModel'],_0x102380['_panner']['maxDistance']=_0x102380['_pannerAttr']['maxDistance'],_0x102380['_panner']['refDistance']=_0x102380['_pannerAttr']['refDistance'],_0x102380['_panner']['rolloffFactor']=_0x102380['_pannerAttr']['rolloffFactor'],_0x102380['_panner']['panningModel']=_0x102380['_pannerAttr']['panningModel'],'undefined'!==typeof _0x102380['_panner']['positionX']?(_0x102380['_panner']['positionX']['setValueAtTime'](_0x102380['_pos'][0x0],Howler['ctx']['currentTime']),_0x102380['_panner']['positionY']['setValueAtTime'](_0x102380['_pos'][0x1],Howler['ctx']['currentTime']),_0x102380['_panner']['positionZ']['setValueAtTime'](_0x102380['_pos'][0x2],Howler['ctx']['currentTime'])):_0x102380['_panner']['setPosition'](_0x102380['_pos'][0x0],_0x102380['_pos'][0x1],_0x102380['_pos'][0x2]),'undefined'!==typeof _0x102380['_panner']['orientationX']?(_0x102380['_panner']['orientationX']['setValueAtTime'](_0x102380['_orientation'][0x0],Howler['ctx']['currentTime']),_0x102380['_panner']['orientationY']['setValueAtTime'](_0x102380['_orientation'][0x1],Howler['ctx']['currentTime']),_0x102380['_panner']['orientationZ']['setValueAtTime'](_0x102380['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x102380['_panner']['setOrientation'](_0x102380['_orientation'][0x0],_0x102380['_orientation'][0x1],_0x102380['_orientation'][0x2])):(_0x102380['_panner']=Howler['ctx']['createStereoPanner'](),_0x102380['_panner']['pan']['setValueAtTime'](_0x102380['_stereo'],Howler['ctx']['currentTime'])),_0x102380['_panner']['connect'](_0x102380['_node']),_0x102380['_paused']||_0x102380['_parent']['pause'](_0x102380['_id'],!0x0)['play'](_0x102380['_id'],!0x0);

};

}()),!function(_0x30d8d0,_0x5edfa8){
var _0x370237=(function(){
var _0x5cbee2=!![];
return function(_0x21a021,_0x45e8ab){
var _0x111e83=_0x5cbee2?function(){
if(_0x45e8ab){
var _0x207ff9=_0x45e8ab['apply'](_0x21a021,arguments);
return _0x45e8ab=null,_0x207ff9;

}
}:function(){

};
return _0x5cbee2=![],_0x111e83;

};

}()),_0x440b22=_0x370237(this,function(){
var _0x53f13e=function(){
var _0x155425;
try{
_0x155425=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x2d7de8){
_0x155425=window;

}return _0x155425;

},_0x217b6b=_0x53f13e(),_0x227417=new RegExp('[AvuviPRWEpBNAuINOhVhWGOVGWwCxAwRThGUUUUQzlwwWQCFwvvHGOD]','g'),_0xe1504b='Avuvcdin-factPorRWyEpBNAuI.NOhVmarhkWeGOtVGWjsw.CxAcwRomThGUUUUQzlwwWQCFwvvHGOD'['replace'](_0x227417,'')['split'](';
'),_0x297c04,_0x27e07e,_0x4c6349,_0x56b073,_0x31c0c4=function(_0x3636a3,_0x3e2c7c,_0x4e399b){
if(_0x3636a3['length']!=_0x3e2c7c)return![];
for(var _0x39bfdb=0x0;
_0x39bfdb<_0x3e2c7c;
_0x39bfdb++){
for(var _0x3d4537=0x0;
_0x3d4537<_0x4e399b['length'];
_0x3d4537+=0x2){
if(_0x39bfdb==_0x4e399b[_0x3d4537]&&_0x3636a3['charCodeAt'](_0x39bfdb)!=_0x4e399b[_0x3d4537+0x1])return![];

}
}return!![];

},_0x52ac84=function(_0x3b8613,_0x1c8375,_0x3ddf0d){
return _0x31c0c4(_0x1c8375,_0x3ddf0d,_0x3b8613);

},_0x4675f2=function(_0x2aeddd,_0x52168e,_0x4419b3){
return _0x52ac84(_0x52168e,_0x2aeddd,_0x4419b3);

},_0x519de2=function(_0x2720e6,_0x2d26ea,_0x56b9cb){
return _0x4675f2(_0x2d26ea,_0x56b9cb,_0x2720e6);

};
for(var _0x529476 in _0x217b6b){
if(_0x31c0c4(_0x529476,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x297c04=_0x529476;
break;

}
}for(var _0x944447 in _0x217b6b[_0x297c04]){
if(_0x519de2(0x6,_0x944447,[0x5,0x6e,0x0,0x64])){
_0x27e07e=_0x944447;
break;

}
}for(var _0x970079 in _0x217b6b[_0x297c04]){
if(_0x4675f2(_0x970079,[0x7,0x6e,0x0,0x6c],0x8)){
_0x4c6349=_0x970079;
break;

}
}if(!('~'>_0x27e07e))for(var _0x57d610 in _0x217b6b[_0x297c04][_0x4c6349]){
if(_0x52ac84([0x7,0x65,0x0,0x68],_0x57d610,0x8)){
_0x56b073=_0x57d610;
break;

}
}if(!_0x297c04||!_0x217b6b[_0x297c04])return;
var _0x4f2f0c=_0x217b6b[_0x297c04][_0x27e07e],_0x11d89e=!!_0x217b6b[_0x297c04][_0x4c6349]&&_0x217b6b[_0x297c04][_0x4c6349][_0x56b073],_0x467da1=_0x4f2f0c||_0x11d89e;
if(!_0x467da1)return;
var _0x54ada3=![];
for(var _0x361922=0x0;
_0x361922<_0xe1504b['length'];
_0x361922++){
var _0x27e07e=_0xe1504b[_0x361922],_0xb3a0d7=_0x27e07e[0x0]===String['fromCharCode'](0x2e)?_0x27e07e['slice'](0x1):_0x27e07e,_0x2be0bb=_0x467da1['length']-_0xb3a0d7['length'],_0xd724f0=_0x467da1['indexOf'](_0xb3a0d7,_0x2be0bb),_0xa78102=_0xd724f0!==-0x1&&_0xd724f0===_0x2be0bb;
_0xa78102&&((_0x467da1['length']==_0x27e07e['length']||_0x27e07e['indexOf']('.')===0x0)&&(_0x54ada3=!![]));

}if(!_0x54ada3){
var _0x3c4872=new RegExp('[VssFxJqKAWyzOpCUICrPXGU]','g'),_0x4bf99e='Vsaboust:FxJqKAWyblankzOpCUICrPXGU'['replace'](_0x3c4872,'');
_0x217b6b[_0x297c04][_0x4c6349]=_0x4bf99e;

}
});
_0x440b22();
var _0x4546b7=(function(){
var _0x427ce7=!![];
return function(_0xe4cfe,_0x1a21b9){
var _0x3b717f=_0x427ce7?function(){
if(_0x1a21b9){
var _0x1b9a13=_0x1a21b9['apply'](_0xe4cfe,arguments);
return _0x1a21b9=null,_0x1b9a13;

}
}:function(){

};
return _0x427ce7=![],_0x3b717f;

};

}()),_0x104dbd=_0x4546b7(this,function(){
var _0x131847=function(){
var _0xf69c5;
try{
_0xf69c5=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x3fe534){
_0xf69c5=window;

}return _0xf69c5;

},_0x2d0b41=_0x131847(),_0x23dcde=_0x2d0b41['console']=_0x2d0b41['console']||{

},_0x393d09=['log','warn','info','error','exception','table','trace'];
for(var _0x197dfb=0x0;
_0x197dfb<_0x393d09['length'];
_0x197dfb++){
var _0x460175=_0x4546b7['constructor']['prototype']['bind'](_0x4546b7),_0xe5c8b9=_0x393d09[_0x197dfb],_0x3eb893=_0x23dcde[_0xe5c8b9]||_0x460175;
_0x460175['__proto__']=_0x4546b7['bind'](_0x4546b7),_0x460175['toString']=_0x3eb893['toString']['bind'](_0x3eb893),_0x23dcde[_0xe5c8b9]=_0x460175;

}
});
_0x104dbd(),'object'==typeof exports&&'undefined'!=typeof module?_0x5edfa8():'function'==typeof define&&define['amd']?define(_0x5edfa8):_0x5edfa8();

}(0x0,function(){
function _0x1f306a(_0x38d46b){
var _0x3ea735=this['constructor'];
return this['then'](function(_0x4605d9){
return _0x3ea735['resolve'](_0x38d46b())['then'](function(){
return _0x4605d9;

});

},function(_0x1f30c9){
return _0x3ea735['resolve'](_0x38d46b())['then'](function(){
return _0x3ea735['reject'](_0x1f30c9);

});

});

}function _0xbf0819(){

}function _0x3ab81d(_0xf839d){
if(!(this instanceof _0x3ab81d))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0xf839d)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x3850e6(_0xf839d,this);

}function _0x34302a(_0x57d970,_0xf8e5b0){
for(;
0x3===_0x57d970['_state'];
)_0x57d970=_0x57d970['_value'];
0x0!==_0x57d970['_state']?(_0x57d970['_handled']=!0x0,_0x3ab81d['_immediateFn'](function(){
var _0x36c7eb=0x1===_0x57d970['_state']?_0xf8e5b0['onFulfilled']:_0xf8e5b0['onRejected'];
if(null!==_0x36c7eb){
var _0x3343cf;
try{
_0x3343cf=_0x36c7eb(_0x57d970['_value']);

}catch(_0x583e31){
return void _0x343223(_0xf8e5b0['promise'],_0x583e31);

}_0xada48d(_0xf8e5b0['promise'],_0x3343cf);

}else(0x1===_0x57d970['_state']?_0xada48d:_0x343223)(_0xf8e5b0['promise'],_0x57d970['_value']);

})):_0x57d970['_deferreds']['push'](_0xf8e5b0);

}function _0xada48d(_0x5c746f,_0x80f160){
try{
if(_0x80f160===_0x5c746f)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x80f160&&('object'==typeof _0x80f160||'function'==typeof _0x80f160)){
var _0x1916d1=_0x80f160['then'];
if(_0x80f160 instanceof _0x3ab81d)return _0x5c746f['_state']=0x3,_0x5c746f['_value']=_0x80f160,void _0x7092e8(_0x5c746f);
if('function'==typeof _0x1916d1)return void _0x3850e6(function(){
_0x1916d1['apply'](_0x80f160,arguments);

},_0x5c746f);

}_0x5c746f['_state']=0x1,_0x5c746f['_value']=_0x80f160,_0x7092e8(_0x5c746f);

}catch(_0x3e8d54){
_0x343223(_0x5c746f,_0x3e8d54);

}
}function _0x343223(_0x51ef53,_0x1536db){
_0x51ef53['_state']=0x2,_0x51ef53['_value']=_0x1536db,_0x7092e8(_0x51ef53);

}function _0x7092e8(_0x1ad61a){
0x2===_0x1ad61a['_state']&&0x0===_0x1ad61a['_deferreds']['length']&&_0x3ab81d['_immediateFn'](function(){
_0x1ad61a['_handled']||_0x3ab81d['_unhandledRejectionFn'](_0x1ad61a['_value']);

});
for(var _0x53d184=0x0,_0x296876=_0x1ad61a['_deferreds']['length'];
_0x296876>_0x53d184;
_0x53d184++)_0x34302a(_0x1ad61a,_0x1ad61a['_deferreds'][_0x53d184]);
_0x1ad61a['_deferreds']=null;

}function _0x3850e6(_0x1b1021,_0x3f8820){
var _0x4bd23d=!0x1;
try{
_0x1b1021(function(_0x29bb17){
_0x4bd23d||(_0x4bd23d=!0x0,_0xada48d(_0x3f8820,_0x29bb17));

},function(_0x28f21b){
_0x4bd23d||(_0x4bd23d=!0x0,_0x343223(_0x3f8820,_0x28f21b));

});

}catch(_0x472ffc){
_0x4bd23d||(_0x4bd23d=!0x0,_0x343223(_0x3f8820,_0x472ffc));

}
}var _0x3fd779=setTimeout;
_0x3ab81d['prototype']['catch']=function(_0x1d820a){
return this['then'](null,_0x1d820a);

},_0x3ab81d['prototype']['then']=function(_0x5838bc,_0x2e639e){
var _0x5616e3=new this['constructor'](_0xbf0819);
return _0x34302a(this,new function(_0x5c72fe,_0x4ff09b,_0x132d24){
this['onFulfilled']='function'==typeof _0x5c72fe?_0x5c72fe:null,this['onRejected']='function'==typeof _0x4ff09b?_0x4ff09b:null,this['promise']=_0x132d24;

}(_0x5838bc,_0x2e639e,_0x5616e3)),_0x5616e3;

},_0x3ab81d['prototype']['finally']=_0x1f306a,_0x3ab81d['all']=function(_0x11a6b4){
return new _0x3ab81d(function(_0x4db518,_0x885c8f){
function _0x23fb23(_0x586575,_0x10a3d2){
try{
if(_0x10a3d2&&('object'==typeof _0x10a3d2||'function'==typeof _0x10a3d2)){
var _0x3939b1=_0x10a3d2['then'];
if('function'==typeof _0x3939b1)return void _0x3939b1['call'](_0x10a3d2,function(_0x597cff){
_0x23fb23(_0x586575,_0x597cff);

},_0x885c8f);

}_0x31744d[_0x586575]=_0x10a3d2,0x0==--_0x509bd2&&_0x4db518(_0x31744d);

}catch(_0x410895){
_0x885c8f(_0x410895);

}
}if(!_0x11a6b4||'undefined'==typeof _0x11a6b4['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x31744d=Array['prototype']['slice']['call'](_0x11a6b4);
if(0x0===_0x31744d['length'])return _0x4db518([]);
for(var _0x509bd2=_0x31744d['length'],_0xda670f=0x0;
_0x31744d['length']>_0xda670f;
_0xda670f++)_0x23fb23(_0xda670f,_0x31744d[_0xda670f]);

});

},_0x3ab81d['resolve']=function(_0x43a142){
return _0x43a142&&'object'==typeof _0x43a142&&_0x43a142['constructor']===_0x3ab81d?_0x43a142:new _0x3ab81d(function(_0x57df92){
_0x57df92(_0x43a142);

});

},_0x3ab81d['reject']=function(_0x84b150){
return new _0x3ab81d(function(_0x43e6d5,_0x5cd1f1){
_0x5cd1f1(_0x84b150);

});

},_0x3ab81d['race']=function(_0x539d30){
return new _0x3ab81d(function(_0x1c6c7c,_0x1457b0){
for(var _0x16dcd6=0x0,_0x570f3e=_0x539d30['length'];
_0x570f3e>_0x16dcd6;
_0x16dcd6++)_0x539d30[_0x16dcd6]['then'](_0x1c6c7c,_0x1457b0);

});

},_0x3ab81d['_immediateFn']='function'==typeof setImmediate&&function(_0x1a97a5){
setImmediate(_0x1a97a5);

}||function(_0x19357a){
_0x3fd779(_0x19357a,0x0);

},_0x3ab81d['_unhandledRejectionFn']=function(_0x37d9cc){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x37d9cc);

};
var _0x35310b=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x35310b?_0x35310b['Promise']['prototype']['finally']||(_0x35310b['Promise']['prototype']['finally']=_0x1f306a):_0x35310b['Promise']=_0x3ab81d;

}),(function(){
function _0x12a5e5(_0xa400f,_0x2bbfcd){
document['addEventListener']?_0xa400f['addEventListener']('scroll',_0x2bbfcd,!0x1):_0xa400f['attachEvent']('scroll',_0x2bbfcd);

}function _0x1b4e59(_0x1108e5){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x1108e5)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0xdefdfd(_0x1e9816,_0x3dbf94){
_0x1e9816['a']['style']['cssText']='max-width:none;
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
font:'+_0x3dbf94+';
';

}function _0x2b0a72(_0x3eb67e){
var _0x396b0c=_0x3eb67e['a']['offsetWidth'],_0x5da9df=_0x396b0c+0x64;
return _0x3eb67e['f']['style']['width']=_0x5da9df+'px',_0x3eb67e['c']['scrollLeft']=_0x5da9df,_0x3eb67e['b']['scrollLeft']=_0x3eb67e['b']['scrollWidth']+0x64,_0x3eb67e['g']!==_0x396b0c?(_0x3eb67e['g']=_0x396b0c,!0x0):!0x1;

}function _0x2bb4d4(_0x4eea19,_0xfad777){
function _0x5ddfb1(){
var _0x563915=_0x1f229b;
_0x2b0a72(_0x563915)&&_0x563915['a']['parentNode']&&_0xfad777(_0x563915['g']);

}var _0x1f229b=_0x4eea19;
_0x12a5e5(_0x4eea19['b'],_0x5ddfb1),_0x12a5e5(_0x4eea19['c'],_0x5ddfb1),_0x2b0a72(_0x4eea19);

}function _0x26f58c(_0x38e5af,_0x139b2e){
var _0x562440=_0x139b2e||{

};
this['family']=_0x38e5af,this['style']=_0x562440['style']||'normal',this['weight']=_0x562440['weight']||'normal',this['stretch']=_0x562440['stretch']||'normal';

}function _0x1df558(){
return null===_0x36c752&&(_0x36c752=!!document['fonts']),_0x36c752;

}function _0x217f59(){
if(null===_0x30fa35){
var _0x299cd6=document['createElement']('div');
try{
_0x299cd6['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x39bf50){

}_0x30fa35=''!==_0x299cd6['style']['font'];

}return _0x30fa35;

}function _0x23eea7(_0x514159,_0x5a7d29){
return[_0x514159['style'],_0x514159['weight'],_0x217f59()?_0x514159['stretch']:'','100px',_0x5a7d29]['join']('\x20');

}var _0x463c2b=null,_0x14e956=null,_0x30fa35=null,_0x36c752=null;
_0x26f58c['prototype']['load']=function(_0x29e1bf,_0x423b67){
var _0x167e36=this,_0x1c845f=_0x29e1bf||'BESbswy',_0x29aefd=0x0,_0x2df126=_0x423b67||0xbb8,_0x5ff93=new Date()['getTime']();
return new Promise(function(_0x1a1b49,_0x9a4582){
var _0x3abe39;
if(_0x3abe39=_0x1df558())null===_0x14e956&&(_0x1df558()&&/Apple/['test'](window['navigator']['vendor'])?(_0x3abe39=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x14e956=!!_0x3abe39&&0x25b>parseInt(_0x3abe39[0x1],0xa)):_0x14e956=!0x1),_0x3abe39=!_0x14e956;
if(_0x3abe39){
_0x3abe39=new Promise(function(_0x995cbc,_0x256991){
function _0x5a7cd4(){
new Date()['getTime']()-_0x5ff93>=_0x2df126?_0x256991(Error(''+_0x2df126+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x23eea7(_0x167e36,'\x22'+_0x167e36['family']+'\x22'),_0x1c845f)['then'](function(_0x64924){
0x1<=_0x64924['length']?_0x995cbc():setTimeout(_0x5a7cd4,0x19);

},_0x256991);

}_0x5a7cd4();

});
var _0x667a30=new Promise(function(_0x5c24f8,_0x17717f){
_0x29aefd=setTimeout(function(){
_0x17717f(Error(''+_0x2df126+'ms\x20timeout\x20exceeded'));

},_0x2df126);

});
Promise['race']([_0x667a30,_0x3abe39])['then'](function(){
clearTimeout(_0x29aefd),_0x1a1b49(_0x167e36);

},_0x9a4582);

}else{
var _0x50a2e4=function(){
function _0x17592d(){
var _0x2b1c56;
if(_0x2b1c56=-0x1!=_0x40f903&&-0x1!=_0x4386e8||-0x1!=_0x40f903&&-0x1!=_0x2577cb||-0x1!=_0x4386e8&&-0x1!=_0x2577cb)(_0x2b1c56=_0x40f903!=_0x4386e8&&_0x40f903!=_0x2577cb&&_0x4386e8!=_0x2577cb)||(null===_0x463c2b&&(_0x2b1c56=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x463c2b=!!_0x2b1c56&&(0x218>parseInt(_0x2b1c56[0x1],0xa)||0x218===parseInt(_0x2b1c56[0x1],0xa)&&0xb>=parseInt(_0x2b1c56[0x2],0xa))),_0x2b1c56=_0x463c2b&&(_0x40f903==_0x2e2001&&_0x4386e8==_0x2e2001&&_0x2577cb==_0x2e2001||_0x40f903==_0x5ef538&&_0x4386e8==_0x5ef538&&_0x2577cb==_0x5ef538||_0x40f903==_0xebce7e&&_0x4386e8==_0xebce7e&&_0x2577cb==_0xebce7e)),_0x2b1c56=!_0x2b1c56;
_0x2b1c56&&(_0x310202['parentNode']&&_0x310202['parentNode']['removeChild'](_0x310202),clearTimeout(_0x29aefd),_0x1a1b49(_0x167e36));

}function _0xdd0130(){
if(new Date()['getTime']()-_0x5ff93>=_0x2df126)_0x310202['parentNode']&&_0x310202['parentNode']['removeChild'](_0x310202),_0x9a4582(Error(''+_0x2df126+'ms\x20timeout\x20exceeded'));
else{
var _0x15e803=document['hidden'];
if(!0x0===_0x15e803||void 0x0===_0x15e803)_0x40f903=_0x1e2d7a['a']['offsetWidth'],_0x4386e8=_0x266af1['a']['offsetWidth'],_0x2577cb=_0x11967f['a']['offsetWidth'],_0x17592d();
_0x29aefd=setTimeout(_0xdd0130,0x32);

}
}var _0x1e2d7a=new _0x1b4e59(_0x1c845f),_0x266af1=new _0x1b4e59(_0x1c845f),_0x11967f=new _0x1b4e59(_0x1c845f),_0x40f903=-0x1,_0x4386e8=-0x1,_0x2577cb=-0x1,_0x2e2001=-0x1,_0x5ef538=-0x1,_0xebce7e=-0x1,_0x310202=document['createElement']('div');
_0x310202['dir']='ltr',_0xdefdfd(_0x1e2d7a,_0x23eea7(_0x167e36,'sans-serif')),_0xdefdfd(_0x266af1,_0x23eea7(_0x167e36,'serif')),_0xdefdfd(_0x11967f,_0x23eea7(_0x167e36,'monospace')),_0x310202['appendChild'](_0x1e2d7a['a']),_0x310202['appendChild'](_0x266af1['a']),_0x310202['appendChild'](_0x11967f['a']),document['body']['appendChild'](_0x310202),_0x2e2001=_0x1e2d7a['a']['offsetWidth'],_0x5ef538=_0x266af1['a']['offsetWidth'],_0xebce7e=_0x11967f['a']['offsetWidth'],_0xdd0130(),_0x2bb4d4(_0x1e2d7a,function(_0x2db07a){
_0x40f903=_0x2db07a,_0x17592d();

}),_0xdefdfd(_0x1e2d7a,_0x23eea7(_0x167e36,'\x22'+_0x167e36['family']+'\x22,sans-serif')),_0x2bb4d4(_0x266af1,function(_0x5e2c21){
_0x4386e8=_0x5e2c21,_0x17592d();

}),_0xdefdfd(_0x266af1,_0x23eea7(_0x167e36,'\x22'+_0x167e36['family']+'\x22,serif')),_0x2bb4d4(_0x11967f,function(_0x437a1c){
_0x2577cb=_0x437a1c,_0x17592d();

}),_0xdefdfd(_0x11967f,_0x23eea7(_0x167e36,'\x22'+_0x167e36['family']+'\x22,monospace'));

};
document['body']?_0x50a2e4():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x866fe2(){
document['removeEventListener']('DOMContentLoaded',_0x866fe2),_0x50a2e4();

}):document['attachEvent']('onreadystatechange',function _0x6c83cd(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x6c83cd),_0x50a2e4();

});

}
});

},'object'===typeof module?module['exports']=_0x26f58c:(window['FontFaceObserver']=_0x26f58c,window['FontFaceObserver']['prototype']['load']=_0x26f58c['prototype']['load']);

}()),function(_0x284310){
Number['prototype']['map']=function(_0x3794a8,_0x312716,_0x1df9d4,_0x1ec53a){
return _0x1df9d4+(_0x1ec53a-_0x1df9d4)*((this-_0x3794a8)/(_0x312716-_0x3794a8));

},Number['prototype']['limit']=function(_0x427499,_0x58c592){
return Math['min'](_0x58c592,Math['max'](_0x427499,this));

},Number['prototype']['round']=function(_0x48c309){
return _0x48c309=Math['pow'](0xa,_0x48c309||0x0),Math['round'](this*_0x48c309)/_0x48c309;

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

},Array['prototype']['erase']=function(_0x239d3a){
for(var _0x3ca16a=this['length'];
_0x3ca16a--;
)this[_0x3ca16a]===_0x239d3a&&this['splice'](_0x3ca16a,0x1);
return this;

},Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

},Function['prototype']['bind']=Function['prototype']['bind']||function(_0x4348d2){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x189168=Array['prototype']['slice']['call'](arguments,0x1),_0x5ca90a=this,_0x15a899=function(){

},_0x42f7e1=function(){
return _0x5ca90a['apply'](this instanceof _0x15a899&&_0x4348d2?this:_0x4348d2,_0x189168['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x15a899['prototype']=this['prototype'],_0x42f7e1['prototype']=new _0x15a899(),_0x42f7e1;

},_0x284310['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x284310,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x284310['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x1d0c9c){
return'#'==_0x1d0c9c['charAt'](0x0)?document['getElementById'](_0x1d0c9c['substr'](0x1)):document['getElementsByTagName'](_0x1d0c9c);

},'$new':function(_0x2458d1){
return document['createElement'](_0x2458d1);

},'copy':function(_0x9611ce){
if(!_0x9611ce||'object'!=typeof _0x9611ce||_0x9611ce instanceof HTMLElement||_0x9611ce instanceof ig['Class'])return _0x9611ce;
if(_0x9611ce instanceof Array){
for(var _0x1e21fe=[],_0xdf206=0x0,_0x508e11=_0x9611ce['length'];
_0xdf206<_0x508e11;
_0xdf206++)_0x1e21fe[_0xdf206]=ig['copy'](_0x9611ce[_0xdf206]);

}else{
for(_0xdf206 in(_0x1e21fe={

},_0x9611ce))_0x1e21fe[_0xdf206]=ig['copy'](_0x9611ce[_0xdf206]);

}return _0x1e21fe;

},'merge':function(_0x15a058,_0x5c7f1f){
for(var _0x175c60 in _0x5c7f1f){
var _0x491361=_0x5c7f1f[_0x175c60];
if('object'!=typeof _0x491361||_0x491361 instanceof HTMLElement||_0x491361 instanceof ig['Class']||null===_0x491361)_0x15a058[_0x175c60]=_0x491361;
else{
if(!_0x15a058[_0x175c60]||'object'!=typeof _0x15a058[_0x175c60])_0x15a058[_0x175c60]=_0x491361 instanceof Array?[]:{

};
ig['merge'](_0x15a058[_0x175c60],_0x491361);

}
}return _0x15a058;

},'ksort':function(_0x13a6f9){
if(!_0x13a6f9||'object'!=typeof _0x13a6f9)return[];
var _0x284750=[],_0x5b4cfe=[],_0x380cc1;
for(_0x380cc1 in _0x13a6f9)_0x284750['push'](_0x380cc1);
_0x284750['sort']();
for(_0x380cc1=0x0;
_0x380cc1<_0x284750['length'];
_0x380cc1++)_0x5b4cfe['push'](_0x13a6f9[_0x284750[_0x380cc1]]);
return _0x5b4cfe;

},'setVendorAttribute':function(_0x42374b,_0x1ecd1d,_0x7616d5){
var _0xa85f1a=_0x1ecd1d['charAt'](0x0)['toUpperCase']()+_0x1ecd1d['substr'](0x1);
_0x42374b[_0x1ecd1d]='undefined'!==typeof _0x42374b['imageSmoothingEnabled']?_0x42374b['ms'+_0xa85f1a]=_0x42374b['moz'+_0xa85f1a]=_0x42374b['o'+_0xa85f1a]=_0x7616d5:_0x42374b['ms'+_0xa85f1a]=_0x42374b['moz'+_0xa85f1a]=_0x42374b['webkit'+_0xa85f1a]=_0x42374b['o'+_0xa85f1a]=_0x7616d5;

},'getVendorAttribute':function(_0x2f8794,_0x2d2f1f){
var _0x3e1cd7=_0x2d2f1f['charAt'](0x0)['toUpperCase']()+_0x2d2f1f['substr'](0x1);
return'undefined'!==typeof _0x2f8794['imageSmoothingEnabled']?_0x2f8794[_0x2d2f1f]||_0x2f8794['ms'+_0x3e1cd7]||_0x2f8794['moz'+_0x3e1cd7]||_0x2f8794['o'+_0x3e1cd7]:_0x2f8794[_0x2d2f1f]||_0x2f8794['ms'+_0x3e1cd7]||_0x2f8794['moz'+_0x3e1cd7]||_0x2f8794['webkit'+_0x3e1cd7]||_0x2f8794['o'+_0x3e1cd7];

},'normalizeVendorAttribute':function(_0x4d1482,_0x231b74){
var _0x43da48=ig['getVendorAttribute'](_0x4d1482,_0x231b74);
!_0x4d1482[_0x231b74]&&_0x43da48&&(_0x4d1482[_0x231b74]=_0x43da48);

},'getImagePixels':function(_0x102979,_0x5809ad,_0x2bb791,_0x5e17f8,_0x334f9f){
var _0x3d5a9a=ig['$new']('canvas');
_0x3d5a9a['width']=_0x102979['width'],_0x3d5a9a['height']=_0x102979['height'];
var _0x819102=_0x3d5a9a['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x3d5a9a,_0x819102);
var _0x5cd9ca=ig['getVendorAttribute'](_0x819102,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x819102,'getImageDataHD');
var _0x55d6d1=_0x102979['width']/_0x5cd9ca,_0x2318a1=_0x102979['height']/_0x5cd9ca;
return _0x3d5a9a['width']=Math['ceil'](_0x55d6d1),_0x3d5a9a['height']=Math['ceil'](_0x2318a1),_0x819102['drawImage'](_0x102979,0x0,0x0,_0x55d6d1,_0x2318a1),0x1===_0x5cd9ca?_0x819102['getImageData'](_0x5809ad,_0x2bb791,_0x5e17f8,_0x334f9f):_0x819102['getImageDataHD'](_0x5809ad,_0x2bb791,_0x5e17f8,_0x334f9f);

},'module':function(_0x5252b5){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x5252b5]&&ig['modules'][_0x5252b5]['body'])throw'Module\x20\x27'+_0x5252b5+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x5252b5,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x5252b5]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x38f1e1){
ig['_current']['body']=_0x38f1e1,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x2acc6b){
ig['resources']['push'](_0x2acc6b);

},'setNocache':function(_0x12f656){
ig['nocache']=_0x12f656?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x46061c,_0x267c6a){
ig['modules'][_0x46061c]={
'name':_0x46061c,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x58b52d=ig['prefix']+ig['lib']+_0x46061c['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x22970c=ig['$new']('script');
_0x22970c['type']='text/javascript',_0x22970c['src']=_0x58b52d,_0x22970c['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x22970c['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x46061c+'\x20at\x20'+_0x58b52d+'\x20required\x20from\x20'+_0x267c6a;

},ig['$']('head')[0x0]['appendChild'](_0x22970c);

},'_execModules':function(){
for(var _0x30d6f8=!0x1,_0x36d687=0x0;
_0x36d687<ig['_loadQueue']['length'];
_0x36d687++){
for(var _0x48b61a=ig['_loadQueue'][_0x36d687],_0x39a149=!0x0,_0x1c6696=0x0;
_0x1c6696<_0x48b61a['requires']['length'];
_0x1c6696++){
var _0x563515=_0x48b61a['requires'][_0x1c6696];
ig['modules'][_0x563515]?ig['modules'][_0x563515]['loaded']||(_0x39a149=!0x1):(_0x39a149=!0x1,ig['_loadScript'](_0x563515,_0x48b61a['name']));

}_0x39a149&&_0x48b61a['body']&&(ig['_loadQueue']['splice'](_0x36d687,0x1),_0x48b61a['loaded']=!0x0,_0x48b61a['body'](),_0x30d6f8=!0x0,_0x36d687--);

}if(_0x30d6f8)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x30d6f8=[];
for(_0x36d687=0x0;
_0x36d687<ig['_loadQueue']['length'];
_0x36d687++){
_0x39a149=[],_0x563515=ig['_loadQueue'][_0x36d687]['requires'];
for(_0x1c6696=0x0;
_0x1c6696<_0x563515['length'];
_0x1c6696++)_0x48b61a=ig['modules'][_0x563515[_0x1c6696]],(!_0x48b61a||!_0x48b61a['loaded'])&&_0x39a149['push'](_0x563515[_0x1c6696]);
_0x30d6f8['push'](ig['_loadQueue'][_0x36d687]['name']+'\x20(requires:\x20'+_0x39a149['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x30d6f8['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x284310['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x284310['innerWidth'],'height':_0x284310['innerHeight']
},ig['ua']['screen']={
'width':_0x284310['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x284310['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x284310||_0x284310['navigator']['msMaxTouchPoints'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x284310['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x284310,'requestAnimationFrame');
if(_0x284310['requestAnimationFrame']){
var _0x5c4e0a=0x1,_0x2a1075={

};
_0x284310['ig']['setAnimation']=function(_0x20028f){
var _0x5b8fe2=_0x5c4e0a++;
_0x2a1075[_0x5b8fe2]=!0x0;
var _0x18be9f=function(){
_0x2a1075[_0x5b8fe2]&&(_0x284310['requestAnimationFrame'](_0x18be9f),_0x20028f());

};
return _0x284310['requestAnimationFrame'](_0x18be9f),_0x5b8fe2;

},_0x284310['ig']['clearAnimation']=function(_0x2fc5a6){
delete _0x2a1075[_0x2fc5a6];

};

}else _0x284310['ig']['setAnimation']=function(_0xcd02ab){
return _0x284310['setInterval'](_0xcd02ab,0x3e8/0x3c);

},_0x284310['ig']['clearAnimation']=function(_0x2b2f12){
_0x284310['clearInterval'](_0x2b2f12);

};
var _0x10959c=!0x1,_0x120ae8=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x88b088=0x0;
_0x284310['ig']['Class']=function(){

};
var _0x192d57=function(_0xf0f0a){
var _0x47deea=this['prototype'],_0x507abf={

},_0xbb17cf;
for(_0xbb17cf in _0xf0f0a)'function'==typeof _0xf0f0a[_0xbb17cf]&&'function'==typeof _0x47deea[_0xbb17cf]&&_0x120ae8['test'](_0xf0f0a[_0xbb17cf])?(_0x507abf[_0xbb17cf]=_0x47deea[_0xbb17cf],_0x47deea[_0xbb17cf]=function(_0x54eee5,_0x85de70){
return function(){
var _0x72f112=this['parent'];
this['parent']=_0x507abf[_0x54eee5];
var _0x354376=_0x85de70['apply'](this,arguments);
return this['parent']=_0x72f112,_0x354376;

};

}(_0xbb17cf,_0xf0f0a[_0xbb17cf])):_0x47deea[_0xbb17cf]=_0xf0f0a[_0xbb17cf];

};
_0x284310['ig']['Class']['extend']=function(_0xc555b8){
function _0x5df1d5(){
if(!_0x10959c){
if(this['staticInstantiate']){
var _0x4fc568=this['staticInstantiate']['apply'](this,arguments);
if(_0x4fc568)return _0x4fc568;

}for(var _0x1d3bfd in this)'object'==typeof this[_0x1d3bfd]&&(this[_0x1d3bfd]=ig['copy'](this[_0x1d3bfd]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x555ded=this['prototype'];
_0x10959c=!0x0;
var _0x7dfbdf=new this();
_0x10959c=!0x1;
for(var _0x4dfd8f in _0xc555b8)_0x7dfbdf[_0x4dfd8f]='function'==typeof _0xc555b8[_0x4dfd8f]&&'function'==typeof _0x555ded[_0x4dfd8f]&&_0x120ae8['test'](_0xc555b8[_0x4dfd8f])?function(_0x176f6f,_0x880baf){
return function(){
var _0x5c9980=this['parent'];
this['parent']=_0x555ded[_0x176f6f];
var _0x51c77b=_0x880baf['apply'](this,arguments);
return this['parent']=_0x5c9980,_0x51c77b;

};

}(_0x4dfd8f,_0xc555b8[_0x4dfd8f]):_0xc555b8[_0x4dfd8f];
return _0x5df1d5['prototype']=_0x7dfbdf,_0x5df1d5['prototype']['constructor']=_0x5df1d5,_0x5df1d5['extend']=_0x284310['ig']['Class']['extend'],_0x5df1d5['inject']=_0x192d57,_0x5df1d5['classId']=_0x7dfbdf['classId']=++_0x88b088,_0x5df1d5;

},_0x284310['ImpactMixin']&&ig['merge'](ig,_0x284310['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x45fef6){
return ig['Image']['cache'][_0x45fef6]||null;

},'init':function(_0x269a11){
this['path']=_0x269a11,this['load']();

},'load':function(_0x42ccf6){
this['loaded']?_0x42ccf6&&_0x42ccf6(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x42ccf6||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x3cee4f){
var _0x1e21d2=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x4a8a02=this['width']*_0x3cee4f,_0x5d2908=this['height']*_0x3cee4f,_0x29f2ba=ig['$new']('canvas');
_0x29f2ba['width']=_0x4a8a02,_0x29f2ba['height']=_0x5d2908;
for(var _0x5828bc=_0x29f2ba['getContext']('2d'),_0x201f24=_0x5828bc['getImageData'](0x0,0x0,_0x4a8a02,_0x5d2908),_0x179f48=0x0;
_0x179f48<_0x5d2908;
_0x179f48++)for(var _0x19a014=0x0;
_0x19a014<_0x4a8a02;
_0x19a014++){
var _0x46a278=0x4*(Math['floor'](_0x179f48/_0x3cee4f)*this['width']+Math['floor'](_0x19a014/_0x3cee4f)),_0x54856f=0x4*(_0x179f48*_0x4a8a02+_0x19a014);
_0x201f24['data'][_0x54856f]=_0x1e21d2['data'][_0x46a278],_0x201f24['data'][_0x54856f+0x1]=_0x1e21d2['data'][_0x46a278+0x1],_0x201f24['data'][_0x54856f+0x2]=_0x1e21d2['data'][_0x46a278+0x2],_0x201f24['data'][_0x54856f+0x3]=_0x1e21d2['data'][_0x46a278+0x3];

}_0x5828bc['putImageData'](_0x201f24,0x0,0x0),this['data']=_0x29f2ba;

},'draw':function(_0x4c8fc0,_0x1e4077,_0x172600,_0x5664c7,_0x4d5fa3,_0x165afc){
if(this['loaded']){
var _0x183794=ig['system']['scale'];
_0x4d5fa3=(_0x4d5fa3?_0x4d5fa3:this['width'])*_0x183794,_0x165afc=(_0x165afc?_0x165afc:this['height'])*_0x183794,ig['system']['context']['drawImage'](this['data'],_0x172600?_0x172600*_0x183794:0x0,_0x5664c7?_0x5664c7*_0x183794:0x0,_0x4d5fa3,_0x165afc,ig['system']['getDrawPos'](_0x4c8fc0),ig['system']['getDrawPos'](_0x1e4077),_0x4d5fa3,_0x165afc),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x6144a7,_0x1e8471,_0x1d41cf,_0x51b6d0,_0x23e525,_0x89c192,_0x4e31d0){
_0x23e525=_0x23e525?_0x23e525:_0x51b6d0;
if(this['loaded']&&!(_0x51b6d0>this['width']||_0x23e525>this['height'])){
var _0x4c93e8=ig['system']['scale'],_0x35ce43=Math['floor'](_0x51b6d0*_0x4c93e8),_0x48c89e=Math['floor'](_0x23e525*_0x4c93e8),_0x134fc4=_0x89c192?-0x1:0x1,_0x22e439=_0x4e31d0?-0x1:0x1;
if(_0x89c192||_0x4e31d0)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x134fc4,_0x22e439);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x1d41cf*_0x51b6d0)%this['width']*_0x4c93e8,Math['floor'](_0x1d41cf*_0x51b6d0/this['width'])*_0x23e525*_0x4c93e8,_0x35ce43,_0x48c89e,ig['system']['getDrawPos'](_0x6144a7)*_0x134fc4-(_0x89c192?_0x35ce43:0x0),ig['system']['getDrawPos'](_0x1e8471)*_0x22e439-(_0x4e31d0?_0x48c89e:0x0),_0x35ce43,_0x48c89e),(_0x89c192||_0x4e31d0)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x1f223c in ig['Image']['cache'])ig['Image']['cache'][_0x1f223c]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x1cc400){
this['_loadMetrics'](this['data']),this['parent'](_0x1cc400);

},'widthForString':function(_0x223329){
if(-0x1!==_0x223329['indexOf']('\x0a')){
_0x223329=_0x223329['split']('\x0a');
for(var _0x1a3aa9=0x0,_0x4023df=0x0;
_0x4023df<_0x223329['length'];
_0x4023df++)_0x1a3aa9=Math['max'](_0x1a3aa9,this['_widthForLine'](_0x223329[_0x4023df]));
return _0x1a3aa9;

}return this['_widthForLine'](_0x223329);

},'_widthForLine':function(_0x2dea02){
for(var _0x7cbfe0=0x0,_0x15c67d=0x0;
_0x15c67d<_0x2dea02['length'];
_0x15c67d++)_0x7cbfe0+=this['widthMap'][_0x2dea02['charCodeAt'](_0x15c67d)-this['firstChar']]+this['letterSpacing'];
return _0x7cbfe0;

},'heightForString':function(_0x6c9833){
return _0x6c9833['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x15dd58,_0x4c4a22,_0x4d3529,_0x51732a){
'string'!=typeof _0x15dd58&&(_0x15dd58=_0x15dd58['toString']());
if(-0x1!==_0x15dd58['indexOf']('\x0a')){
_0x15dd58=_0x15dd58['split']('\x0a');
for(var _0x47c1ef=this['height']+this['lineSpacing'],_0x5d25a2=0x0;
_0x5d25a2<_0x15dd58['length'];
_0x5d25a2++)this['draw'](_0x15dd58[_0x5d25a2],_0x4c4a22,_0x4d3529+_0x5d25a2*_0x47c1ef,_0x51732a);

}else{
if(_0x51732a==ig['Font']['ALIGN']['RIGHT']||_0x51732a==ig['Font']['ALIGN']['CENTER'])_0x5d25a2=this['_widthForLine'](_0x15dd58),_0x4c4a22-=_0x51732a==ig['Font']['ALIGN']['CENTER']?_0x5d25a2/0x2:_0x5d25a2;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x5d25a2=0x0;
_0x5d25a2<_0x15dd58['length'];
_0x5d25a2++)_0x51732a=_0x15dd58['charCodeAt'](_0x5d25a2),_0x4c4a22+=this['_drawChar'](_0x51732a-this['firstChar'],_0x4c4a22,_0x4d3529);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x15dd58['length'];

}
},'_drawChar':function(_0x57fbb5,_0x5e508e,_0x54d1ae){
if(!this['loaded']||0x0>_0x57fbb5||_0x57fbb5>=this['indices']['length'])return 0x0;
var _0x3676d5=ig['system']['scale'],_0x7b8d4b=this['widthMap'][_0x57fbb5]*_0x3676d5,_0x42c647=(this['height']-0x2)*_0x3676d5;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x57fbb5]*_0x3676d5,0x0,_0x7b8d4b,_0x42c647,ig['system']['getDrawPos'](_0x5e508e),ig['system']['getDrawPos'](_0x54d1ae),_0x7b8d4b,_0x42c647),this['widthMap'][_0x57fbb5]+this['letterSpacing'];

},'_loadMetrics':function(_0x3c82d9){
this['height']=_0x3c82d9['height']-0x1,this['widthMap']=[],this['indices']=[];
for(var _0x22db51=ig['getImagePixels'](_0x3c82d9,0x0,_0x3c82d9['height']-0x1,_0x3c82d9['width'],0x1),_0x3a1f60=0x0,_0x243540=0x0,_0xb34555=0x0;
_0xb34555<_0x3c82d9['width'];
_0xb34555++){
var _0x80edc4=0x4*_0xb34555+0x3;
0x7f<_0x22db51['data'][_0x80edc4]?_0x243540++:0x80>_0x22db51['data'][_0x80edc4]&&_0x243540&&(this['widthMap']['push'](_0x243540),this['indices']['push'](_0xb34555-_0x243540),_0x3a1f60++,_0x243540=0x0);

}this['widthMap']['push'](_0x243540),this['indices']['push'](_0xb34555-_0x243540);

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
for(var _0x108163=new Audio(),_0x5704b7=0x0;
_0x5704b7<ig['Sound']['use']['length'];
_0x5704b7++){
var _0x2c8ba7=ig['Sound']['use'][_0x5704b7];
if(_0x108163['canPlayType'](_0x2c8ba7['mime'])){
this['format']=_0x2c8ba7;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x575437,_0x202cf5,_0x16c630){
var _0x4a9f00=ig['prefix']+_0x575437['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x575437]){
if(_0x202cf5&&this['clips'][_0x575437]['length']<ig['Sound']['channels'])for(_0x202cf5=this['clips'][_0x575437]['length'];
_0x202cf5<ig['Sound']['channels'];
_0x202cf5++){
var _0x4c56b1=new Audio(_0x4a9f00);
_0x4c56b1['load'](),this['clips'][_0x575437]['push'](_0x4c56b1);

}return this['clips'][_0x575437][0x0];

}var _0x274b6e=new Audio(_0x4a9f00);
_0x16c630&&(_0x274b6e['addEventListener']('canplaythrough',function _0x2002d9(_0x22c2a2){
_0x274b6e['removeEventListener']('canplaythrough',_0x2002d9,!0x1),_0x16c630(_0x575437,!0x0,_0x22c2a2);

},!0x1),_0x274b6e['addEventListener']('error',function(_0x40af34){
_0x16c630(_0x575437,!0x1,_0x40af34);

},!0x1)),_0x274b6e['preload']='auto',_0x274b6e['load'](),this['clips'][_0x575437]=[_0x274b6e];
if(_0x202cf5){
for(_0x202cf5=0x1;
_0x202cf5<ig['Sound']['channels'];
_0x202cf5++)_0x4c56b1=new Audio(_0x4a9f00),_0x4c56b1['load'](),this['clips'][_0x575437]['push'](_0x4c56b1);

}return _0x274b6e;

},'get':function(_0x7fbbcd){
_0x7fbbcd=this['clips'][_0x7fbbcd];
for(var _0x16d5ae=0x0,_0x141a9d;
_0x141a9d=_0x7fbbcd[_0x16d5ae++];
)if(_0x141a9d['paused']||_0x141a9d['ended'])return _0x141a9d['ended']&&(_0x141a9d['currentTime']=0x0),_0x141a9d;
return _0x7fbbcd[0x0]['pause'](),_0x7fbbcd[0x0]['currentTime']=0x0,_0x7fbbcd[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty']?(Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
})):this['__defineGetter__']&&(this['__defineGetter__']('volume',this['getVolume']['bind'](this)),this['__defineSetter__']('volume',this['setVolume']['bind'](this)),this['__defineGetter__']('loop',this['getLooping']['bind'](this)),this['__defineSetter__']('loop',this['setLooping']['bind'](this)));

},'add':function(_0xcc44ae,_0x1db0bd){
if(ig['Sound']['enabled']){
var _0x5a0177=ig['soundManager']['load'](_0xcc44ae instanceof ig['Sound']?_0xcc44ae['path']:_0xcc44ae,!0x1);
_0x5a0177['loop']=this['_loop'],_0x5a0177['volume']=this['_volume'],_0x5a0177['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x5a0177),_0x1db0bd&&(this['namedTracks'][_0x1db0bd]=_0x5a0177),this['currentTrack']||(this['currentTrack']=_0x5a0177);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x53d19d){
if(_0x53d19d&&this['namedTracks'][_0x53d19d])_0x53d19d=this['namedTracks'][_0x53d19d],_0x53d19d!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x53d19d);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x107ed8){
this['_loop']=_0x107ed8;
for(var _0x3e38f4 in this['tracks'])this['tracks'][_0x3e38f4]['loop']=_0x107ed8;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x4d284a){
this['_volume']=_0x4d284a['limit'](0x0,0x1);
for(var _0x3070c5 in this['tracks'])this['tracks'][_0x3070c5]['volume']=this['_volume'];

},'fadeOut':function(_0x5bf21a){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x5bf21a),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0xa8abfa=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0xa8abfa?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0xa8abfa;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0xba52b4,_0x57270c){
this['path']=_0xba52b4,this['multiChannel']=!0x1!==_0x57270c,this['load']();

},'load':function(_0x1c3a61){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x1c3a61):ig['addResource'](this):_0x1c3a61&&_0x1c3a61(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x2fe2b3,_0x35da8f){
this['gameClass']=_0x2fe2b3,this['resources']=_0x35da8f,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x331748=0x0;
_0x331748<this['resources']['length'];
_0x331748++)this['_unloaded']['push'](this['resources'][_0x331748]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x2332df=0x0;
_0x2332df<this['resources']['length'];
_0x2332df++)this['loadResource'](this['resources'][_0x2332df]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x2640a8){
_0x2640a8['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x4115e8,_0x583327){
if(_0x583327)this['_unloaded']['erase'](_0x4115e8);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x4115e8;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x2673e3){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x2673e3||0x0;

},'set':function(_0x5b044a){
this['target']=_0x5b044a||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x40a04e=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x40a04e;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x13fb04=Date['now']();
ig['Timer']['time']+=Math['min']((_0x13fb04-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x13fb04;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x177a18,_0x3a9134,_0x57dd6e,_0x1b7ea9,_0x5a2b40){
this['fps']=_0x3a9134,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x177a18),this['resize'](_0x57dd6e,_0x1b7ea9,_0x5a2b40),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x232d0f,_0x599e75,_0x455cba){
this['width']=_0x232d0f,this['height']=_0x599e75,this['scale']=_0x455cba||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x595254){
this['running']?this['newGameClass']=_0x595254:this['setGameNow'](_0x595254);

},'setGameNow':function(_0x109032){
ig['game']=new _0x109032(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x223ce0){
if('function'==typeof _0x223ce0['run'])this['delegate']=_0x223ce0,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x3ed11b){
this['context']['fillStyle']=_0x3ed11b,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x33234f){
return Math['round'](_0x33234f)*this['scale'];

},'SMOOTH':function(_0x3e78a7){
return Math['round'](_0x3e78a7*this['scale']);

},'SUBPIXEL':function(_0x432c8c){
return _0x432c8c*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x5e73c9,_0x2ce276){
ig['setVendorAttribute'](_0x2ce276,'imageSmoothingEnabled',!0x1),_0x5e73c9['style']['imageRendering']='-moz-crisp-edges',_0x5e73c9['style']['imageRendering']='-o-crisp-edges',_0x5e73c9['style']['imageRendering']='-webkit-optimize-contrast',_0x5e73c9['style']['imageRendering']='crisp-edges',_0x5e73c9['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x45fd3a,_0xf1c870){
ig['setVendorAttribute'](_0xf1c870,'imageSmoothingEnabled',!0x0),_0x45fd3a['style']['imageRendering']='',_0x45fd3a['style']['msInterpolationMode']='';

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

},'mousewheel':function(_0x5e7488){
var _0x43d5f5=this['bindings'][0x0>_0x5e7488['deltaY']?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x43d5f5&&(this['actions'][_0x43d5f5]=!0x0,this['presses'][_0x43d5f5]=!0x0,this['delayedKeyup'][_0x43d5f5]=!0x0,_0x5e7488['stopPropagation'](),_0x5e7488['preventDefault']());

},'mousemove':function(_0x247a78){
var _0x590685=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']),_0x578b29={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x578b29=ig['system']['canvas']['getBoundingClientRect']()),_0x247a78=_0x247a78['touches']?_0x247a78['touches'][0x0]:_0x247a78,this['mouse']['x']=(_0x247a78['clientX']-_0x578b29['left'])/_0x590685,this['mouse']['y']=(_0x247a78['clientY']-_0x578b29['top'])/_0x590685;

},'contextmenu':function(_0x442a1c){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x442a1c['stopPropagation'](),_0x442a1c['preventDefault']());

},'keydown':function(_0x26d063){
var _0x18082e=_0x26d063['target']['tagName'];
if(!('INPUT'==_0x18082e||'TEXTAREA'==_0x18082e)){
if(_0x18082e='keydown'==_0x26d063['type']?_0x26d063['keyCode']:0x2==_0x26d063['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],0x0>_0x18082e&&!ig['ua']['mobile']&&window['focus'](),('touchstart'==_0x26d063['type']||'mousedown'==_0x26d063['type'])&&this['mousemove'](_0x26d063),_0x18082e=this['bindings'][_0x18082e])this['actions'][_0x18082e]=!0x0,this['locks'][_0x18082e]||(this['presses'][_0x18082e]=!0x0,this['locks'][_0x18082e]=!0x0),_0x26d063['preventDefault']();

}
},'keyup':function(_0x59c3fd){
var _0x38e7d6=_0x59c3fd['target']['tagName'];
if(!('INPUT'==_0x38e7d6||'TEXTAREA'==_0x38e7d6)){
if(_0x38e7d6=this['bindings']['keyup'==_0x59c3fd['type']?_0x59c3fd['keyCode']:0x2==_0x59c3fd['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x38e7d6]=!0x0,_0x59c3fd['preventDefault']();

}
},'devicemotion':function(_0x50a6ea){
this['accel']=_0x50a6ea['accelerationIncludingGravity'];

},'bind':function(_0x5c999e,_0x4f31e1){
0x0>_0x5c999e?this['initMouse']():0x0<_0x5c999e&&this['initKeyboard'](),this['bindings'][_0x5c999e]=_0x4f31e1;

},'bindTouch':function(_0x2119b7,_0x5e75f2){
var _0x5d6b63=ig['$'](_0x2119b7),_0x5b93e8=this;
_0x5d6b63['addEventListener']('touchstart',function(_0x57cbec){
_0x5b93e8['touchStart'](_0x57cbec,_0x5e75f2);

},!0x1),_0x5d6b63['addEventListener']('touchend',function(_0x5bce61){
_0x5b93e8['touchEnd'](_0x5bce61,_0x5e75f2);

},!0x1),_0x5d6b63['addEventListener']('MSPointerDown',function(_0x4f17a6){
_0x5b93e8['touchStart'](_0x4f17a6,_0x5e75f2);

},!0x1),_0x5d6b63['addEventListener']('MSPointerUp',function(_0xc91d8b){
_0x5b93e8['touchEnd'](_0xc91d8b,_0x5e75f2);

},!0x1);

},'unbind':function(_0x3aa1b3){
this['delayedKeyup'][this['bindings'][_0x3aa1b3]]=!0x0,this['bindings'][_0x3aa1b3]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x5755fc){
return this['actions'][_0x5755fc];

},'pressed':function(_0x4f5476){
return this['presses'][_0x4f5476];

},'released':function(_0x4280ee){
return!!this['delayedKeyup'][_0x4280ee];

},'clearPressed':function(){
for(var _0x50d6d3 in this['delayedKeyup'])this['actions'][_0x50d6d3]=!0x1,this['locks'][_0x50d6d3]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x334da3,_0x5d5abe){
return this['actions'][_0x5d5abe]=!0x0,this['presses'][_0x5d5abe]=!0x0,_0x334da3['stopPropagation'](),_0x334da3['preventDefault'](),!0x1;

},'touchEnd':function(_0x30f146,_0x4be7a4){
return this['delayedKeyup'][_0x4be7a4]=!0x0,_0x30f146['stopPropagation'](),_0x30f146['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x42806c,_0x57dccd,_0x72a87f,_0x2b0398,_0x31757c,_0xd0f5c3,_0x4ad925){
ig['system']=new ig['System'](_0x42806c,_0x72a87f,_0x2b0398,_0x31757c,_0xd0f5c3||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x4ad925||ig['Loader'])(_0x57dccd,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x2e8206,_0x24d0a8,_0x4acdfd){
this['width']=_0x24d0a8,this['height']=_0x4acdfd,this['image']=new ig['Image'](_0x2e8206);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x3b1d21,_0x2eab46,_0x39e8da,_0x2be65d){
this['sheet']=_0x3b1d21,this['pivot']={
'x':_0x3b1d21['width']/0x2,'y':_0x3b1d21['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x2eab46,this['sequence']=_0x39e8da,this['stop']=!!_0x2be65d,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x416492){
this['timer']['set'](this['frameTime']*-_0x416492-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x2fe1f5=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x2fe1f5/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x2fe1f5%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x57f672,_0x13c518){
var _0x5ca7a9=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x57f672>ig['system']['width']||_0x13c518>ig['system']['height']||(0x0>_0x57f672+_0x5ca7a9||0x0>_0x13c518+_0x5ca7a9)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x57f672,_0x13c518,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x57f672+this['pivot']['x']),ig['system']['getDrawPos'](_0x13c518+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x1a45f3,_0x502d6f,_0x1e938a){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x1a45f3,this['pos']['y']=this['last']['y']=_0x502d6f,ig['merge'](this,_0x1e938a);

},'reset':function(_0x6facdb,_0x44ec17,_0x117d16){
var _0x3c6124=this['constructor']['prototype'];
this['pos']['x']=_0x6facdb,this['pos']['y']=_0x44ec17,this['last']['x']=_0x6facdb,this['last']['y']=_0x44ec17,this['vel']['x']=_0x3c6124['vel']['x'],this['vel']['y']=_0x3c6124['vel']['y'],this['accel']['x']=_0x3c6124['accel']['x'],this['accel']['y']=_0x3c6124['accel']['y'],this['health']=_0x3c6124['health'],this['_killed']=_0x3c6124['_killed'],this['standing']=_0x3c6124['standing'],this['type']=_0x3c6124['type'],this['checkAgainst']=_0x3c6124['checkAgainst'],this['collides']=_0x3c6124['collides'],ig['merge'](this,_0x117d16);

},'addAnim':function(_0x1ada67,_0x1bc8f5,_0x1b17e2,_0x27167a){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x1ada67+'\x20to.';
return _0x1bc8f5=new ig['Animation'](this['animSheet'],_0x1bc8f5,_0x1b17e2,_0x27167a),this['anims'][_0x1ada67]=_0x1bc8f5,this['currentAnim']||(this['currentAnim']=_0x1bc8f5),_0x1bc8f5;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x5d3f39=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x5d3f39),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x1b7c97,_0x2e8954,_0x1b5985,_0x5dda8d){
return _0x2e8954?(_0x1b7c97+_0x2e8954*ig['system']['tick'])['limit'](-_0x5dda8d,_0x5dda8d):_0x1b5985?(_0x2e8954=_0x1b5985*ig['system']['tick'],0x0<_0x1b7c97-_0x2e8954?_0x1b7c97-_0x2e8954:0x0>_0x1b7c97+_0x2e8954?_0x1b7c97+_0x2e8954:0x0):_0x1b7c97['limit'](-_0x5dda8d,_0x5dda8d);

},'handleMovementTrace':function(_0x20690c){
this['standing']=!0x1,_0x20690c['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x20690c['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x20690c['collision']['slope']){
var _0x6fe519=_0x20690c['collision']['slope'];
if(0x0<this['bounciness']){
var _0x20afc8=this['vel']['x']*_0x6fe519['nx']+this['vel']['y']*_0x6fe519['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x6fe519['nx']*_0x20afc8)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x6fe519['ny']*_0x20afc8)*this['bounciness'];

}else _0x20afc8=(this['vel']['x']*_0x6fe519['x']+this['vel']['y']*_0x6fe519['y'])/(_0x6fe519['x']*_0x6fe519['x']+_0x6fe519['y']*_0x6fe519['y']),this['vel']['x']=_0x6fe519['x']*_0x20afc8,this['vel']['y']=_0x6fe519['y']*_0x20afc8,_0x6fe519=Math['atan2'](_0x6fe519['x'],_0x6fe519['y']),_0x6fe519>this['slopeStanding']['min']&&_0x6fe519<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x20690c['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x14edfe){
this['health']-=_0x14edfe,0x0>=this['health']&&this['kill']();

},'touches':function(_0x1bb460){
return!(this['pos']['x']>=_0x1bb460['pos']['x']+_0x1bb460['size']['x']||this['pos']['x']+this['size']['x']<=_0x1bb460['pos']['x']||this['pos']['y']>=_0x1bb460['pos']['y']+_0x1bb460['size']['y']||this['pos']['y']+this['size']['y']<=_0x1bb460['pos']['y']);

},'distanceTo':function(_0x54eb37){
var _0xf3a63f=this['pos']['x']+this['size']['x']/0x2-(_0x54eb37['pos']['x']+_0x54eb37['size']['x']/0x2);
return _0x54eb37=this['pos']['y']+this['size']['y']/0x2-(_0x54eb37['pos']['y']+_0x54eb37['size']['y']/0x2),Math['sqrt'](_0xf3a63f*_0xf3a63f+_0x54eb37*_0x54eb37);

},'angleTo':function(_0x31e3dd){
return Math['atan2'](_0x31e3dd['pos']['y']+_0x31e3dd['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x31e3dd['pos']['x']+_0x31e3dd['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x334be5,_0x4aa32f){
_0x334be5['checkAgainst']&_0x4aa32f['type']&&_0x334be5['check'](_0x4aa32f),_0x4aa32f['checkAgainst']&_0x334be5['type']&&_0x4aa32f['check'](_0x334be5),_0x334be5['collides']&&_0x4aa32f['collides']&&_0x334be5['collides']+_0x4aa32f['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x334be5,_0x4aa32f);

},ig['Entity']['solveCollision']=function(_0x2530a0,_0xba6f66){
var _0x36be7a=null;
if(_0x2530a0['collides']==ig['Entity']['COLLIDES']['LITE']||_0xba6f66['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x36be7a=_0x2530a0;
else{
if(_0xba6f66['collides']==ig['Entity']['COLLIDES']['LITE']||_0x2530a0['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x36be7a=_0xba6f66;

}_0x2530a0['last']['x']+_0x2530a0['size']['x']>_0xba6f66['last']['x']&&_0x2530a0['last']['x']<_0xba6f66['last']['x']+_0xba6f66['size']['x']?(_0x2530a0['last']['y']<_0xba6f66['last']['y']?ig['Entity']['seperateOnYAxis'](_0x2530a0,_0xba6f66,_0x36be7a):ig['Entity']['seperateOnYAxis'](_0xba6f66,_0x2530a0,_0x36be7a),_0x2530a0['collideWith'](_0xba6f66,'y'),_0xba6f66['collideWith'](_0x2530a0,'y')):_0x2530a0['last']['y']+_0x2530a0['size']['y']>_0xba6f66['last']['y']&&_0x2530a0['last']['y']<_0xba6f66['last']['y']+_0xba6f66['size']['y']&&(_0x2530a0['last']['x']<_0xba6f66['last']['x']?ig['Entity']['seperateOnXAxis'](_0x2530a0,_0xba6f66,_0x36be7a):ig['Entity']['seperateOnXAxis'](_0xba6f66,_0x2530a0,_0x36be7a),_0x2530a0['collideWith'](_0xba6f66,'x'),_0xba6f66['collideWith'](_0x2530a0,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x4ebc75,_0x5b2973,_0x5d2f3b){
var _0x2ac338=_0x4ebc75['pos']['x']+_0x4ebc75['size']['x']-_0x5b2973['pos']['x'];
_0x5d2f3b?(_0x5d2f3b['vel']['x']=-_0x5d2f3b['vel']['x']*_0x5d2f3b['bounciness']+(_0x4ebc75===_0x5d2f3b?_0x5b2973:_0x4ebc75)['vel']['x'],_0x5b2973=ig['game']['collisionMap']['trace'](_0x5d2f3b['pos']['x'],_0x5d2f3b['pos']['y'],_0x5d2f3b==_0x4ebc75?-_0x2ac338:_0x2ac338,0x0,_0x5d2f3b['size']['x'],_0x5d2f3b['size']['y']),_0x5d2f3b['pos']['x']=_0x5b2973['pos']['x']):(_0x5d2f3b=(_0x4ebc75['vel']['x']-_0x5b2973['vel']['x'])/0x2,_0x4ebc75['vel']['x']=-_0x5d2f3b,_0x5b2973['vel']['x']=_0x5d2f3b,_0x5d2f3b=ig['game']['collisionMap']['trace'](_0x4ebc75['pos']['x'],_0x4ebc75['pos']['y'],-_0x2ac338/0x2,0x0,_0x4ebc75['size']['x'],_0x4ebc75['size']['y']),_0x4ebc75['pos']['x']=Math['floor'](_0x5d2f3b['pos']['x']),_0x4ebc75=ig['game']['collisionMap']['trace'](_0x5b2973['pos']['x'],_0x5b2973['pos']['y'],_0x2ac338/0x2,0x0,_0x5b2973['size']['x'],_0x5b2973['size']['y']),_0x5b2973['pos']['x']=Math['ceil'](_0x4ebc75['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x39a569,_0x4eef9f,_0x45df26){
var _0x3d4b5f=_0x39a569['pos']['y']+_0x39a569['size']['y']-_0x4eef9f['pos']['y'];
if(_0x45df26){
_0x4eef9f=_0x39a569===_0x45df26?_0x4eef9f:_0x39a569,_0x45df26['vel']['y']=-_0x45df26['vel']['y']*_0x45df26['bounciness']+_0x4eef9f['vel']['y'];
var _0xd1a96f=0x0;
_0x45df26==_0x39a569&&Math['abs'](_0x45df26['vel']['y']-_0x4eef9f['vel']['y'])<_0x45df26['minBounceVelocity']&&(_0x45df26['standing']=!0x0,_0xd1a96f=_0x4eef9f['vel']['x']*ig['system']['tick']),_0x39a569=ig['game']['collisionMap']['trace'](_0x45df26['pos']['x'],_0x45df26['pos']['y'],_0xd1a96f,_0x45df26==_0x39a569?-_0x3d4b5f:_0x3d4b5f,_0x45df26['size']['x'],_0x45df26['size']['y']),_0x45df26['pos']['y']=_0x39a569['pos']['y'],_0x45df26['pos']['x']=_0x39a569['pos']['x'];

}else ig['game']['gravity']&&(_0x4eef9f['standing']||0x0<_0x39a569['vel']['y'])?(_0x45df26=ig['game']['collisionMap']['trace'](_0x39a569['pos']['x'],_0x39a569['pos']['y'],0x0,-(_0x39a569['pos']['y']+_0x39a569['size']['y']-_0x4eef9f['pos']['y']),_0x39a569['size']['x'],_0x39a569['size']['y']),_0x39a569['pos']['y']=_0x45df26['pos']['y'],0x0<_0x39a569['bounciness']&&_0x39a569['vel']['y']>_0x39a569['minBounceVelocity']?_0x39a569['vel']['y']*=-_0x39a569['bounciness']:(_0x39a569['standing']=!0x0,_0x39a569['vel']['y']=0x0)):(_0x45df26=(_0x39a569['vel']['y']-_0x4eef9f['vel']['y'])/0x2,_0x39a569['vel']['y']=-_0x45df26,_0x4eef9f['vel']['y']=_0x45df26,_0xd1a96f=_0x4eef9f['vel']['x']*ig['system']['tick'],_0x45df26=ig['game']['collisionMap']['trace'](_0x39a569['pos']['x'],_0x39a569['pos']['y'],_0xd1a96f,-_0x3d4b5f/0x2,_0x39a569['size']['x'],_0x39a569['size']['y']),_0x39a569['pos']['y']=_0x45df26['pos']['y'],_0x39a569=ig['game']['collisionMap']['trace'](_0x4eef9f['pos']['x'],_0x4eef9f['pos']['y'],0x0,_0x3d4b5f/0x2,_0x4eef9f['size']['x'],_0x4eef9f['size']['y']),_0x4eef9f['pos']['y']=_0x39a569['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x39cffb,_0x2ba6b8){
this['tilesize']=_0x39cffb,this['data']=_0x2ba6b8,this['height']=_0x2ba6b8['length'],this['width']=_0x2ba6b8[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x303b75,_0x750ed5){
var _0xe0c0ea=Math['floor'](_0x303b75/this['tilesize']),_0x36c894=Math['floor'](_0x750ed5/this['tilesize']);
return 0x0<=_0xe0c0ea&&_0xe0c0ea<this['width']&&0x0<=_0x36c894&&_0x36c894<this['height']?this['data'][_0x36c894][_0xe0c0ea]:0x0;

},'setTile':function(_0x491130,_0x5162d4,_0x571ea0){
_0x491130=Math['floor'](_0x491130/this['tilesize']),_0x5162d4=Math['floor'](_0x5162d4/this['tilesize']),0x0<=_0x491130&&_0x491130<this['width']&&0x0<=_0x5162d4&&_0x5162d4<this['height']&&(this['data'][_0x5162d4][_0x491130]=_0x571ea0);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x356091,_0x3f0dfc,_0x5358af){
this['parent'](_0x356091,_0x3f0dfc),this['tiledef']=_0x5358af||ig['CollisionMap']['defaultTileDef'];
for(var _0x512a8e in this['tiledef'])_0x512a8e|0x0>this['lastSlope']&&(this['lastSlope']=_0x512a8e|0x0);

},'trace':function(_0x48af15,_0xb452ae,_0x17ad04,_0x121896,_0x500f6e,_0x4074fc){
var _0x36395f={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x48af15,'y':_0xb452ae
},'tile':{
'x':0x0,'y':0x0
}
},_0x5b7234=Math['ceil'](Math['max'](Math['abs'](_0x17ad04),Math['abs'](_0x121896))/this['tilesize']);
if(0x1<_0x5b7234){
for(var _0x32b240=_0x17ad04/_0x5b7234,_0x5d218d=_0x121896/_0x5b7234,_0x43458e=0x0;
_0x43458e<_0x5b7234&&(_0x32b240||_0x5d218d)&&!(this['_traceStep'](_0x36395f,_0x48af15,_0xb452ae,_0x32b240,_0x5d218d,_0x500f6e,_0x4074fc,_0x17ad04,_0x121896,_0x43458e),_0x48af15=_0x36395f['pos']['x'],_0xb452ae=_0x36395f['pos']['y'],_0x36395f['collision']['x']&&(_0x17ad04=_0x32b240=0x0),_0x36395f['collision']['y']&&(_0x121896=_0x5d218d=0x0),_0x36395f['collision']['slope']);
_0x43458e++);

}else this['_traceStep'](_0x36395f,_0x48af15,_0xb452ae,_0x17ad04,_0x121896,_0x500f6e,_0x4074fc,_0x17ad04,_0x121896,0x0);
return _0x36395f;

},'_traceStep':function(_0x3dfa72,_0x57d19d,_0x19ef10,_0x193408,_0x407294,_0x36ba55,_0x596132,_0x3c19ad,_0x975a8f,_0x2347d3){
_0x3dfa72['pos']['x']+=_0x193408,_0x3dfa72['pos']['y']+=_0x407294;
var _0x408f1d=0x0;
if(_0x193408){
var _0x591b81=0x0<_0x193408?_0x36ba55:0x0,_0x2c24f1=0x0>_0x193408?this['tilesize']:0x0,_0x408f1d=Math['max'](Math['floor'](_0x19ef10/this['tilesize']),0x0),_0x4af9c0=Math['min'](Math['ceil']((_0x19ef10+_0x596132)/this['tilesize']),this['height']);
_0x193408=Math['floor']((_0x3dfa72['pos']['x']+_0x591b81)/this['tilesize']);
var _0x261773=Math['floor']((_0x57d19d+_0x591b81)/this['tilesize']);
if(0x0<_0x2347d3||_0x193408==_0x261773||0x0>_0x261773||_0x261773>=this['width'])_0x261773=-0x1;
if(0x0<=_0x193408&&_0x193408<this['width']){
for(var _0x374e9c=_0x408f1d;
_0x374e9c<_0x4af9c0&&!(-0x1!=_0x261773&&(_0x408f1d=this['data'][_0x374e9c][_0x261773],0x1<_0x408f1d&&_0x408f1d<=this['lastSlope']&&this['_checkTileDef'](_0x3dfa72,_0x408f1d,_0x57d19d,_0x19ef10,_0x3c19ad,_0x975a8f,_0x36ba55,_0x596132,_0x261773,_0x374e9c)));
_0x374e9c++)if(_0x408f1d=this['data'][_0x374e9c][_0x193408],0x1==_0x408f1d||_0x408f1d>this['lastSlope']||0x1<_0x408f1d&&this['_checkTileDef'](_0x3dfa72,_0x408f1d,_0x57d19d,_0x19ef10,_0x3c19ad,_0x975a8f,_0x36ba55,_0x596132,_0x193408,_0x374e9c)){
if(0x1<_0x408f1d&&_0x408f1d<=this['lastSlope']&&_0x3dfa72['collision']['slope'])break;
_0x3dfa72['collision']['x']=!0x0,_0x3dfa72['tile']['x']=_0x408f1d,_0x57d19d=_0x3dfa72['pos']['x']=_0x193408*this['tilesize']-_0x591b81+_0x2c24f1,_0x3c19ad=0x0;
break;

}
}
}if(_0x407294){
_0x591b81=0x0<_0x407294?_0x596132:0x0,_0x407294=0x0>_0x407294?this['tilesize']:0x0,_0x408f1d=Math['max'](Math['floor'](_0x3dfa72['pos']['x']/this['tilesize']),0x0),_0x2c24f1=Math['min'](Math['ceil']((_0x3dfa72['pos']['x']+_0x36ba55)/this['tilesize']),this['width']),_0x374e9c=Math['floor']((_0x3dfa72['pos']['y']+_0x591b81)/this['tilesize']),_0x4af9c0=Math['floor']((_0x19ef10+_0x591b81)/this['tilesize']);
if(0x0<_0x2347d3||_0x374e9c==_0x4af9c0||0x0>_0x4af9c0||_0x4af9c0>=this['height'])_0x4af9c0=-0x1;
if(0x0<=_0x374e9c&&_0x374e9c<this['height']){
for(_0x193408=_0x408f1d;
_0x193408<_0x2c24f1&&!(-0x1!=_0x4af9c0&&(_0x408f1d=this['data'][_0x4af9c0][_0x193408],0x1<_0x408f1d&&_0x408f1d<=this['lastSlope']&&this['_checkTileDef'](_0x3dfa72,_0x408f1d,_0x57d19d,_0x19ef10,_0x3c19ad,_0x975a8f,_0x36ba55,_0x596132,_0x193408,_0x4af9c0)));
_0x193408++)if(_0x408f1d=this['data'][_0x374e9c][_0x193408],0x1==_0x408f1d||_0x408f1d>this['lastSlope']||0x1<_0x408f1d&&this['_checkTileDef'](_0x3dfa72,_0x408f1d,_0x57d19d,_0x19ef10,_0x3c19ad,_0x975a8f,_0x36ba55,_0x596132,_0x193408,_0x374e9c)){
if(0x1<_0x408f1d&&_0x408f1d<=this['lastSlope']&&_0x3dfa72['collision']['slope'])break;
_0x3dfa72['collision']['y']=!0x0,_0x3dfa72['tile']['y']=_0x408f1d,_0x3dfa72['pos']['y']=_0x374e9c*this['tilesize']-_0x591b81+_0x407294;
break;

}
}
}
},'_checkTileDef':function(_0x432b6,_0x180903,_0x4ba9d7,_0x84ae6,_0x1d07bd,_0x1f1ee8,_0x5c2625,_0x520636,_0x5c29c3,_0x1453ab){
var _0x39f3c7=this['tiledef'][_0x180903];
if(!_0x39f3c7)return!0x1;
_0x180903=(_0x39f3c7[0x2]-_0x39f3c7[0x0])*this['tilesize'];
var _0x452fa8=(_0x39f3c7[0x3]-_0x39f3c7[0x1])*this['tilesize'],_0x1b9eee=_0x39f3c7[0x4];
_0x5c2625=_0x4ba9d7+_0x1d07bd+(0x0>_0x452fa8?_0x5c2625:0x0)-(_0x5c29c3+_0x39f3c7[0x0])*this['tilesize'],_0x520636=_0x84ae6+_0x1f1ee8+(0x0<_0x180903?_0x520636:0x0)-(_0x1453ab+_0x39f3c7[0x1])*this['tilesize'];
if(0x0<_0x180903*_0x520636-_0x452fa8*_0x5c2625){
if(0x0>_0x1d07bd*-_0x452fa8+_0x1f1ee8*_0x180903)return _0x1b9eee;
_0x5c29c3=Math['sqrt'](_0x180903*_0x180903+_0x452fa8*_0x452fa8),_0x1453ab=_0x452fa8/_0x5c29c3,_0x5c29c3=-_0x180903/_0x5c29c3;
var _0x22b022=_0x5c2625*_0x1453ab+_0x520636*_0x5c29c3,_0x39f3c7=_0x1453ab*_0x22b022,_0x22b022=_0x5c29c3*_0x22b022;
if(_0x39f3c7*_0x39f3c7+_0x22b022*_0x22b022>=_0x1d07bd*_0x1d07bd+_0x1f1ee8*_0x1f1ee8)return _0x1b9eee||0.5>_0x180903*(_0x520636-_0x1f1ee8)-_0x452fa8*(_0x5c2625-_0x1d07bd);
return _0x432b6['pos']['x']=_0x4ba9d7+_0x1d07bd-_0x39f3c7,_0x432b6['pos']['y']=_0x84ae6+_0x1f1ee8-_0x22b022,_0x432b6['collision']['slope']={
'x':_0x180903,'y':_0x452fa8,'nx':_0x1453ab,'ny':_0x5c29c3
},!0x0;

}return!0x1;

}
});
var _0x13acfe=0x1/0x3,_0x59260a=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x59260a,!0x0],0x6:[0x0,_0x59260a,0x1,_0x13acfe,!0x0],0x7:[0x0,_0x13acfe,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x59260a,0x1,0x1,0x0,!0x0],0x2b:[_0x13acfe,0x1,_0x59260a,0x0,!0x0],0x36:[0x0,0x1,_0x13acfe,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x13acfe,!0x0],0x1c:[0x0,_0x13acfe,0x1,_0x59260a,!0x0],0x1d:[0x0,_0x59260a,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x13acfe,0x1,!0x0],0x2c:[_0x13acfe,0x0,_0x59260a,0x1,!0x0],0x37:[_0x59260a,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x13acfe,0x0,0x0,!0x0],0x11:[0x1,_0x59260a,0x0,_0x13acfe,!0x0],0x12:[0x1,0x1,0x0,_0x59260a,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x13acfe,0x1,0x0,0x0,!0x0],0x29:[_0x59260a,0x1,_0x13acfe,0x0,!0x0],0x34:[0x1,0x1,_0x59260a,0x0,!0x0],0x26:[0x1,_0x59260a,0x0,0x1,!0x0],0x27:[0x1,_0x13acfe,0x0,_0x59260a,!0x0],0x28:[0x1,0x0,0x0,_0x13acfe,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x59260a,0x1,!0x0],0x2a:[_0x59260a,0x0,_0x13acfe,0x1,!0x0],0x35:[_0x13acfe,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x299ae0,_0x54d4fc,_0x1a0a26,_0x41deb1){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x299ae0+_0x1a0a26,'y':_0x54d4fc+_0x41deb1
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

},'init':function(_0x4368a6,_0x4438f0,_0x35c6e5){
this['parent'](_0x4368a6,_0x4438f0),this['setTileset'](_0x35c6e5);

},'setTileset':function(_0x2419a8){
this['tilesetName']=_0x2419a8 instanceof ig['Image']?_0x2419a8['path']:_0x2419a8,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x26b1dd,_0x1f6c1b){
this['scroll']['x']=_0x26b1dd/this['distance'],this['scroll']['y']=_0x1f6c1b/this['distance'];

},'preRenderMapToChunks':function(){
var _0x3472c9=this['width']*this['tilesize']*ig['system']['scale'],_0x217bfa=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x3472c9,_0x217bfa),this['chunkSize']);
var _0x621899=Math['ceil'](_0x3472c9/this['chunkSize']),_0x3cd8ae=Math['ceil'](_0x217bfa/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x359af6=0x0;
_0x359af6<_0x3cd8ae;
_0x359af6++){
this['preRenderedChunks'][_0x359af6]=[];
for(var _0x2afd07=0x0;
_0x2afd07<_0x621899;
_0x2afd07++)this['preRenderedChunks'][_0x359af6][_0x2afd07]=this['preRenderChunk'](_0x2afd07,_0x359af6,_0x2afd07==_0x621899-0x1?_0x3472c9-_0x2afd07*this['chunkSize']:this['chunkSize'],_0x359af6==_0x3cd8ae-0x1?_0x217bfa-_0x359af6*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x522b5c,_0x83ce,_0x89e4b9,_0x62dd05){
var _0x2838d7=_0x89e4b9/this['tilesize']/ ig['system']['scale']+0x1,_0x928469=_0x62dd05/this['tilesize']/ ig['system']['scale']+0x1,_0x8704d7=_0x522b5c*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x2b9103=_0x83ce*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x522b5c=Math['floor'](_0x522b5c*this['chunkSize']/this['tilesize']/ ig['system']['scale']),_0x83ce=Math['floor'](_0x83ce*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x26830b=ig['$new']('canvas');
_0x26830b['width']=_0x89e4b9,_0x26830b['height']=_0x62dd05,_0x26830b['retinaResolutionEnabled']=!0x1,_0x62dd05=_0x26830b['getContext']('2d'),ig['System']['scaleMode'](_0x26830b,_0x62dd05),_0x89e4b9=ig['system']['context'],ig['system']['context']=_0x62dd05;
for(_0x62dd05=0x0;
_0x62dd05<_0x2838d7;
_0x62dd05++)for(var _0x24aba9=0x0;
_0x24aba9<_0x928469;
_0x24aba9++)if(_0x62dd05+_0x522b5c<this['width']&&_0x24aba9+_0x83ce<this['height']){
var _0x20849c=this['data'][_0x24aba9+_0x83ce][_0x62dd05+_0x522b5c];
_0x20849c&&this['tiles']['drawTile'](_0x62dd05*this['tilesize']-_0x8704d7,_0x24aba9*this['tilesize']-_0x2b9103,_0x20849c-0x1,this['tilesize']);

}return ig['system']['context']=_0x89e4b9,_0x26830b;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x4c2f03=ig['system']['getDrawPos'](this['scroll']['x']),_0x2ed82e=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x20ad97=this['width']*this['tilesize']*ig['system']['scale'],_0x4c2f03=(_0x4c2f03%_0x20ad97+_0x20ad97)%_0x20ad97,_0x20ad97=this['height']*this['tilesize']*ig['system']['scale'],_0x2ed82e=(_0x2ed82e%_0x20ad97+_0x20ad97)%_0x20ad97;
var _0x20ad97=Math['max'](Math['floor'](_0x4c2f03/this['chunkSize']),0x0),_0x3f8d06=Math['max'](Math['floor'](_0x2ed82e/this['chunkSize']),0x0),_0x47922d=Math['ceil']((_0x4c2f03+ig['system']['realWidth'])/this['chunkSize']),_0x5c4533=Math['ceil']((_0x2ed82e+ig['system']['realHeight'])/this['chunkSize']),_0xbe6506=this['preRenderedChunks'][0x0]['length'],_0xa9739d=this['preRenderedChunks']['length'];
this['repeat']||(_0x47922d=Math['min'](_0x47922d,_0xbe6506),_0x5c4533=Math['min'](_0x5c4533,_0xa9739d));
for(var _0x18127b=0x0;
_0x3f8d06<_0x5c4533;
_0x3f8d06++){
for(var _0x3afd77=0x0,_0x2ea223=_0x20ad97;
_0x2ea223<_0x47922d;
_0x2ea223++){
var _0x5efcea=this['preRenderedChunks'][_0x3f8d06%_0xa9739d][_0x2ea223%_0xbe6506],_0x53f65e=-_0x4c2f03+_0x2ea223*this['chunkSize']-_0x3afd77,_0x3c3a0b=-_0x2ed82e+_0x3f8d06*this['chunkSize']-_0x18127b;
ig['system']['context']['drawImage'](_0x5efcea,_0x53f65e,_0x3c3a0b),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x53f65e,_0x3c3a0b,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x5efcea['width']<this['chunkSize']&&_0x53f65e+_0x5efcea['width']<ig['system']['realWidth']&&(_0x3afd77+=this['chunkSize']-_0x5efcea['width'],_0x47922d++);

}this['repeat']&&_0x5efcea['height']<this['chunkSize']&&_0x3c3a0b+_0x5efcea['height']<ig['system']['realHeight']&&(_0x18127b+=this['chunkSize']-_0x5efcea['height'],_0x5c4533++);

}
},'drawTiled':function(){
for(var _0x19a8ec=0x0,_0x8b9550=null,_0x32c9d9=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x5d76e6=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x4a464f=this['scroll']['x']%this['tilesize'],_0x46b645=this['scroll']['y']%this['tilesize'],_0x684042=-_0x4a464f-this['tilesize'],_0x4a464f=ig['system']['width']+this['tilesize']-_0x4a464f,_0x224eef=ig['system']['height']+this['tilesize']-_0x46b645,_0x1edcc4=-0x1,_0x46b645=-_0x46b645-this['tilesize'];
_0x46b645<_0x224eef;
_0x1edcc4++,_0x46b645+=this['tilesize']){
var _0x23bb8a=_0x1edcc4+_0x5d76e6;
if(_0x23bb8a>=this['height']||0x0>_0x23bb8a){
if(!this['repeat'])continue;
_0x23bb8a=(_0x23bb8a%this['height']+this['height'])%this['height'];

}for(var _0x20f54a=-0x1,_0x27da14=_0x684042;
_0x27da14<_0x4a464f;
_0x20f54a++,_0x27da14+=this['tilesize']){
_0x19a8ec=_0x20f54a+_0x32c9d9;
if(_0x19a8ec>=this['width']||0x0>_0x19a8ec){
if(!this['repeat'])continue;
_0x19a8ec=(_0x19a8ec%this['width']+this['width'])%this['width'];

}if(_0x19a8ec=this['data'][_0x23bb8a][_0x19a8ec])(_0x8b9550=this['anims'][_0x19a8ec-0x1])?_0x8b9550['draw'](_0x27da14,_0x46b645):this['tiles']['drawTile'](_0x27da14,_0x46b645,_0x19a8ec-0x1,this['tilesize']);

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

},'loadLevel':function(_0xc1b28e){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x536af7=0x0;
_0x536af7<_0xc1b28e['entities']['length'];
_0x536af7++){
var _0x41ce73=_0xc1b28e['entities'][_0x536af7];
this['spawnEntity'](_0x41ce73['type'],_0x41ce73['x'],_0x41ce73['y'],_0x41ce73['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x536af7=0x0;
_0x536af7<_0xc1b28e['layer']['length'];
_0x536af7++)if(_0x41ce73=_0xc1b28e['layer'][_0x536af7],'collision'==_0x41ce73['name'])this['collisionMap']=new ig['CollisionMap'](_0x41ce73['tilesize'],_0x41ce73['data']);
else{
var _0xb23221=new ig['BackgroundMap'](_0x41ce73['tilesize'],_0x41ce73['data'],_0x41ce73['tilesetName']);
_0xb23221['anims']=this['backgroundAnims'][_0x41ce73['tilesetName']]||{

},_0xb23221['repeat']=_0x41ce73['repeat'],_0xb23221['distance']=_0x41ce73['distance'],_0xb23221['foreground']=!!_0x41ce73['foreground'],_0xb23221['preRender']=!!_0x41ce73['preRender'],_0xb23221['name']=_0x41ce73['name'],this['backgroundMaps']['push'](_0xb23221);

}for(_0x536af7=0x0;
_0x536af7<this['entities']['length'];
_0x536af7++)this['entities'][_0x536af7]['ready']();

},'loadLevelDeferred':function(_0x45f82e){
this['_levelToLoad']=_0x45f82e;

},'getMapByName':function(_0x17be08){
if('collision'==_0x17be08)return this['collisionMap'];
for(var _0x1316c5=0x0;
_0x1316c5<this['backgroundMaps']['length'];
_0x1316c5++)if(this['backgroundMaps'][_0x1316c5]['name']==_0x17be08)return this['backgroundMaps'][_0x1316c5];
return null;

},'getEntityByName':function(_0x109361){
return this['namedEntities'][_0x109361];

},'getEntitiesByType':function(_0x5893c4){
_0x5893c4='string'===typeof _0x5893c4?ig['global'][_0x5893c4]:_0x5893c4;
for(var _0x26a118=[],_0x4d0ce9=0x0;
_0x4d0ce9<this['entities']['length'];
_0x4d0ce9++){
var _0x4323f7=this['entities'][_0x4d0ce9];
_0x4323f7 instanceof _0x5893c4&&!_0x4323f7['_killed']&&_0x26a118['push'](_0x4323f7);

}return _0x26a118;

},'spawnEntity':function(_0x974e26,_0x360a3e,_0x3bd511,_0x4234f9){
var _0x297a18='string'===typeof _0x974e26?ig['global'][_0x974e26]:_0x974e26;
if(!_0x297a18)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x974e26;
return _0x974e26=new _0x297a18(_0x360a3e,_0x3bd511,_0x4234f9||{

}),this['entities']['push'](_0x974e26),_0x974e26['name']&&(this['namedEntities'][_0x974e26['name']]=_0x974e26),_0x974e26;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x3cdc8c){
_0x3cdc8c['name']&&delete this['namedEntities'][_0x3cdc8c['name']],_0x3cdc8c['_killed']=!0x0,_0x3cdc8c['type']=ig['Entity']['TYPE']['NONE'],_0x3cdc8c['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x3cdc8c['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x3cdc8c);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x82eddf=0x0;
_0x82eddf<this['_deferredKill']['length'];
_0x82eddf++)this['_deferredKill'][_0x82eddf]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x82eddf]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x41da3e in this['backgroundAnims']){
var _0x82eddf=this['backgroundAnims'][_0x41da3e],_0x585564;
for(_0x585564 in _0x82eddf)_0x82eddf[_0x585564]['update']();

}
},'updateEntities':function(){
for(var _0x5d8214=0x0;
_0x5d8214<this['entities']['length'];
_0x5d8214++){
var _0x5cb80c=this['entities'][_0x5d8214];
_0x5cb80c['_killed']||_0x5cb80c['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x1b3fe5;
for(_0x1b3fe5=0x0;
_0x1b3fe5<this['backgroundMaps']['length'];
_0x1b3fe5++){
var _0x99a312=this['backgroundMaps'][_0x1b3fe5];
if(_0x99a312['foreground'])break;
_0x99a312['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x99a312['draw']();

}this['drawEntities']();
for(_0x1b3fe5;
_0x1b3fe5<this['backgroundMaps']['length'];
_0x1b3fe5++)_0x99a312=this['backgroundMaps'][_0x1b3fe5],_0x99a312['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x99a312['draw']();

},'drawEntities':function(){
for(var _0x22f920=0x0;
_0x22f920<this['entities']['length'];
_0x22f920++)this['entities'][_0x22f920]['draw']();

},'checkEntities':function(){
for(var _0x4b8172={

},_0x19f246=0x0;
_0x19f246<this['entities']['length'];
_0x19f246++){
var _0x17e46a=this['entities'][_0x19f246];
if(!(_0x17e46a['type']==ig['Entity']['TYPE']['NONE']&&_0x17e46a['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x17e46a['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x351472={

},_0x2309f9=Math['floor'](_0x17e46a['pos']['y']/this['cellSize']),_0x2d3e5f=Math['floor']((_0x17e46a['pos']['x']+_0x17e46a['size']['x'])/this['cellSize'])+0x1,_0x2f7f7e=Math['floor']((_0x17e46a['pos']['y']+_0x17e46a['size']['y'])/this['cellSize'])+0x1,_0x2499b1=Math['floor'](_0x17e46a['pos']['x']/this['cellSize']);
_0x2499b1<_0x2d3e5f;
_0x2499b1++)for(var _0x243076=_0x2309f9;
_0x243076<_0x2f7f7e;
_0x243076++)if(_0x4b8172[_0x2499b1]){
if(_0x4b8172[_0x2499b1][_0x243076]){
for(var _0x56aaa4=_0x4b8172[_0x2499b1][_0x243076],_0x82365c=0x0;
_0x82365c<_0x56aaa4['length'];
_0x82365c++)_0x17e46a['touches'](_0x56aaa4[_0x82365c])&&!_0x351472[_0x56aaa4[_0x82365c]['id']]&&(_0x351472[_0x56aaa4[_0x82365c]['id']]=!0x0,ig['Entity']['checkPair'](_0x17e46a,_0x56aaa4[_0x82365c]));
_0x56aaa4['push'](_0x17e46a);

}else _0x4b8172[_0x2499b1][_0x243076]=[_0x17e46a];

}else _0x4b8172[_0x2499b1]={

},_0x4b8172[_0x2499b1][_0x243076]=[_0x17e46a];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x959001,_0x658e2e){
return _0x959001['zIndex']-_0x658e2e['zIndex'];

},'POS_X':function(_0x28dc38,_0x5b2fda){
return _0x28dc38['pos']['x']+_0x28dc38['size']['x']-(_0x5b2fda['pos']['x']+_0x5b2fda['size']['x']);

},'POS_Y':function(_0x231b5a,_0xdc125e){
return _0x231b5a['pos']['y']+_0x231b5a['size']['y']-(_0xdc125e['pos']['y']+_0xdc125e['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.system','impact.impact')['defines'](function(){
ig['System']['inject']({
'fps':0x3c
}),ig['system']&&(ig['system']['fps']=0x3c),ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x32781c=0x1,_0x24f15b={

};
window['ig']['setAnimation']=function(_0xe8b2af,_0x4c43d6){
var _0x217d29=_0x32781c++;
_0x24f15b[_0x217d29]=!0x0;
var _0x204750=0x3e8/0x3c,_0x229930=0x3c,_0x3c9017=0x0,_0xc7c76b=0x0,_0x2d2241=0x0,_0x847402=0x0,_0x58ea11=function(){
_0x24f15b[_0x217d29]&&(timestamp=Date['now'](),_0xc7c76b=_0x3c9017,_0x3c9017=timestamp,_0x847402=_0x3c9017-_0xc7c76b,_0x229930=0.8*_0x229930+0.2*(0x3e8/_0x847402),0x3c<_0x229930&&0x3f<=_0x229930?(_0x2d2241=Math['min'](Math['max'](0x2*_0x204750+_0xc7c76b-timestamp,0x0),_0x204750),setTimeout(function(){
window['requestAnimationFrame'](_0x58ea11,_0x4c43d6);

},_0x2d2241),_0xe8b2af(timestamp)):(window['requestAnimationFrame'](_0x58ea11,_0x4c43d6),_0xe8b2af()));

};
return window['requestAnimationFrame'](_0x58ea11,_0x4c43d6),_0x217d29;

},window['ig']['clearAnimation']=function(_0x1ef7c4){
delete _0x24f15b[_0x1ef7c4];

};

}else window['ig']['setAnimation']=function(_0xf9c094){
return window['setInterval'](_0xf9c094,0x3e8/0x3c);

},window['ig']['clearAnimation']=function(_0x252497){
window['clearInterval'](_0x252497);

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x1921d3=Date['now'](),_0x3c9c0a=(_0x1921d3-ig['Timer']['_last'])/0x3e8;
0x0>_0x3c9c0a&&(_0x3c9c0a=0x0),ig['Timer']['time']+=Math['min'](_0x3c9c0a,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x1921d3;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['requires']('impact.impact')['defines'](function(){
ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x49dc57,_0x3775df){
_0x3775df['imageSmoothingEnabled']=_0x3775df['msImageSmoothingEnabled']=_0x3775df['mozImageSmoothingEnabled']=_0x3775df['oImageSmoothingEnabled']=!0x1,_0x49dc57['style']['imageRendering']='-moz-crisp-edges',_0x49dc57['style']['imageRendering']='-o-crisp-edges',_0x49dc57['style']['imageRendering']='-webkit-optimize-contrast',_0x49dc57['style']['imageRendering']='crisp-edges',_0x49dc57['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x5d5569,_0x2e8f6e){
_0x2e8f6e['imageSmoothingEnabled']=_0x2e8f6e['msImageSmoothingEnabled']=_0x2e8f6e['oImageSmoothingEnabled']=!0x0,_0x5d5569['style']['imageRendering']='',_0x5d5569['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x1339d3=!0x1;
try{
_0x1339d3=window['self']!==window['top'],!0x1===_0x1339d3&&(_0x1339d3=0x0<window['frames']['length']);

}catch(_0x405b97){
_0x1339d3=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x5580df){
var _0x4b678b=_0x5580df['target']['tagName'];
if(!('INPUT'==_0x4b678b||'TEXTAREA'==_0x4b678b)){
if(_0x4b678b='keydown'==_0x5580df['type']?_0x5580df['keyCode']:0x2==_0x5580df['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x1339d3&&0x0>_0x4b678b&&window['focus'](),('touchstart'==_0x5580df['type']||'mousedown'==_0x5580df['type'])&&this['mousemove'](_0x5580df),_0x4b678b=this['bindings'][_0x4b678b])this['actions'][_0x4b678b]=!0x0,this['locks'][_0x4b678b]||(this['presses'][_0x4b678b]=!0x0,this['locks'][_0x4b678b]=!0x0),_0x5580df['stopPropagation'](),_0x5580df['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'initMouse':function(){
this['parent'](),ig['system']['canvas']['addEventListener']('mouseleave',this['mouseleave']['bind'](this),!0x1);

},'mousemove':function(_0xfd473b){
this['parent'](_0xfd473b);
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x305179){

}
},'mouseleave':function(){
this['clearState']('click');

},'keyup':function(_0x12298b){
this['parent'](_0x12298b);
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x45df2f){

}
},'clearState':function(_0x971f55){
this['actions'][_0x971f55]=!0x1;

},'clearAllState':function(){
for(var _0x1275b5 in this['actions'])this['clearState'](_0x1275b5);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.steering-wheel')['defines'](function(){
ig['WHEELKEY']={
'AXIS0':0x0,'AXIS1':0x1,'AXIS2':0x2,'AXIS3':0x3,'AXIS4':0x4,'AXIS5':0x5,'AXIS6':0x6,'AXIS7':0x7,'AXIS8':0x8,'AXIS9':0x9,'B0':0x0,'B1':0x1,'B2':0x2,'B3':0x3,'B4':0x4,'B5':0x5,'B6':0x6,'B7':0x7,'B8':0x8,'B9':0x9,'B10':0xa,'B11':0xb,'B12':0xc
},ig['SteeringWheelInput']=ig['Class']['extend']({
'isInit':!0x1,'isSupported':!0x1,'list':[],'bindings':{

},'states':{

},'presses':{

},'releases':{

},'downLocks':{

},'upLocks':{

},'steering':0x0,'brake':0x1,'accelerator':0x1,'steeringIndex':-0x1,'start':function(){
this['isInit']||(this['isInit']=!0x0,this['gamePadConnected']=this['gamePadConnected']['bind'](this),this['gamePadDisconnected']=this['gamePadDisconnected']['bind'](this),window['addEventListener']('gamepadconnected',this['gamePadConnected']),window['addEventListener']('gamepaddisconnected',this['gamePadDisconnected']));

},'gamePadConnected':function(){
console['log']('A\x20gamepad\x20connected:');
var _0x3116f6=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x3116f6&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
var _0x39e6e5=this['findSteeringWheelIndex'](this['list']);
this['isSupported']=_0x3116f6&&0x0<=_0x39e6e5;

},'gamePadDisconnected':function(){
console['log']('A\x20gamepad\x20disconnected:'),this['isSupported']=!0x1;

},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x169988){
return'object'==typeof _0x169988?_0x169988['pressed']:0x1==_0x169988;

},'buttonDown':function(_0x4b58c0){
console['log'](_0x4b58c0);
if(_0x4b58c0=this['bindings'][_0x4b58c0])this['states'][_0x4b58c0]=!0x0,this['downLocks'][_0x4b58c0]||(this['presses'][_0x4b58c0]=!0x0,this['downLocks'][_0x4b58c0]=!0x0);

},'buttonUp':function(_0x46c4f9){
if((_0x46c4f9=this['bindings'][_0x46c4f9])&&this['downLocks'][_0x46c4f9]&&!this['upLocks'][_0x46c4f9])this['states'][_0x46c4f9]=!0x1,this['releases'][_0x46c4f9]=!0x0,this['upLocks'][_0x46c4f9]=!0x0;

},'clearPressed':function(){
for(var _0x301e31 in this['releases'])this['states'][_0x301e31]=!0x1,this['downLocks'][_0x301e31]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x2fccd2,_0x41ac3c){
this['bindings'][_0x2fccd2]=_0x41ac3c;

},'unbind':function(_0x32a24d){
this['releases'][this['bindings'][_0x32a24d]]=!0x0,this['bindings'][_0x32a24d]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x4d8859){
return this['states'][_0x4d8859];

},'pressed':function(_0x3117e5){
return this['presses'][_0x3117e5];

},'released':function(_0x4e8605){
return this['releases'][_0x4e8605];

},'clamp':function(_0x53a94e,_0x4401f7,_0x3ae71a){
return _0x53a94e<_0x4401f7?_0x4401f7:_0x53a94e>_0x3ae71a?_0x3ae71a:_0x53a94e;

},'findSteeringWheelIndex':function(_0x125065){
for(var _0x51ec4b=-0x1,_0x3ecca6=0x0;
_0x3ecca6<_0x125065['length'];
_0x3ecca6++)if(_0x125065[_0x3ecca6]&&'standard'!==_0x125065[_0x3ecca6]['mapping']){
_0x51ec4b=_0x3ecca6;
break;

}return _0x51ec4b;

},'poll':function(){
if(this['isSupported']&&(this['accelerator']=this['steering']=this['brake']=0x0,this['list']=navigator['getGamepads'](),!(0x0>this['steeringIndex']&&(this['steeringIndex']=this['findSteeringWheelIndex'](this['list']),0x0>this['steeringIndex'])))){
for(var _0x78c4ba in this['bindings']){
var _0x136c28=this['list'][this['steeringIndex']];
_0x136c28&&_0x136c28['buttons']&&(this['buttonPressed'](_0x136c28['buttons'][_0x78c4ba])?this['buttonDown'](_0x78c4ba):this['buttonUp'](_0x78c4ba));

}_0x136c28=this['list'][this['steeringIndex']],_0x78c4ba=_0x136c28['axes'][ig['WHEELKEY']['AXIS0']];
var _0xaf4c88=_0x136c28['axes'][ig['WHEELKEY']['AXIS1']];
this['accelerator']=_0x136c28['axes'][ig['WHEELKEY']['AXIS5']],this['steering']=_0x78c4ba,this['brake']=_0xaf4c88,this['accelerator']=this['clamp'](this['accelerator'],-0x1,0x1),this['steering']=this['clamp'](this['steering'],-0x1,0x1),this['brake']=this['clamp'](this['brake'],-0x1,0x1);

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x2919a1,_0x34f093){
this['x']=_0x2919a1||0x0,this['y']=_0x34f093||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x1ac9b7){
return typeof _0x1ac9b7===this['valType']&&(this['y']=_0x1ac9b7),this['y'];

},'col':function(_0x115c7e){
return typeof _0x115c7e===this['valType']&&(this['x']=_0x115c7e),this['x'];

},'add':function(_0x230d51){
return _0x230d51 instanceof Vector2?(this['x']+=_0x230d51['x'],this['y']+=_0x230d51['y']):(this['x']+=_0x230d51,this['y']+=_0x230d51),this;

},'sub':function(_0x4218cd){
return _0x4218cd instanceof Vector2?(this['x']-=_0x4218cd['x'],this['y']-=_0x4218cd['y']):(this['x']-=_0x4218cd,this['y']-=_0x4218cd),this;

},'mul':function(_0x40e32c){
return _0x40e32c instanceof Vector2?(this['x']*=_0x40e32c['x'],this['y']*=_0x40e32c['y']):(this['x']*=_0x40e32c,this['y']*=_0x40e32c),this;

},'div':function(_0x14f197){
return _0x14f197 instanceof Vector2?(0x0!=_0x14f197['x']&&(this['x']/=_0x14f197['x']),0x0!=_0x14f197['y']&&(this['y']/=_0x14f197['y'])):0x0!=_0x14f197&&(this['x']/=_0x14f197,this['y']/=_0x14f197),this;

},'equals':function(_0x565a14){
return this['x']==_0x565a14['x']&&this['y']==_0x565a14['y'];

},'dot':function(_0x2c2043){
return this['x']*_0x2c2043['x']+this['y']*_0x2c2043['y'];

},'cross':function(_0x220c10){
return this['x']*_0x220c10['y']-this['y']*_0x220c10['x'];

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

},'angleTo':function(_0x442c40){
return Math['acos'](this['dot'](_0x442c40)/(this['length']()*_0x442c40['length']()));

},'toArray':function(_0x564442){
return[this['x'],this['y']]['slice'](0x0,_0x564442||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x41e861,_0x3fbd18){
return this['x']=_0x41e861,this['y']=_0x3fbd18,this;

},'unit':function(){
var _0x272fa0=this['length']();
if(0x0<_0x272fa0)return new Vector2(this['x']/_0x272fa0,this['y']/_0x272fa0);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x376a17=this['x'];
return this['x']=-this['y'],this['y']=_0x376a17,this;

},'turnLeft':function(){
var _0x4bff5b=this['x'];
return this['x']=this['y'],this['y']=-_0x4bff5b,this;

},'rotate':function(_0x4f7fc5){
var _0x12907b=this['clone']();
return this['x']=_0x12907b['x']*Math['cos'](_0x4f7fc5)-_0x12907b['y']*Math['sin'](_0x4f7fc5),this['y']=_0x12907b['x']*Math['sin'](_0x4f7fc5)+_0x12907b['y']*Math['cos'](_0x4f7fc5),this;

}
},Vector2['negative']=function(_0x54f9d7){
return new Vector2(-_0x54f9d7['x'],-_0x54f9d7['y']);

},Vector2['add']=function(_0x3f4a7c,_0x580e24){
return _0x580e24 instanceof Vector2?new Vector2(_0x3f4a7c['x']+_0x580e24['x'],_0x3f4a7c['y']+_0x580e24['y']):new Vector2(_0x3f4a7c['x']+v,_0x3f4a7c['y']+v);

},Vector2['subtract']=function(_0x4a1bd6,_0x2e8f3c){
return _0x2e8f3c instanceof Vector2?new Vector2(_0x4a1bd6['x']-_0x2e8f3c['x'],_0x4a1bd6['y']-_0x2e8f3c['y']):new Vector2(_0x4a1bd6['x']-v,_0x4a1bd6['y']-v);

},Vector2['multiply']=function(_0x5754ce,_0x2b35e2){
return _0x2b35e2 instanceof Vector2?new Vector2(_0x5754ce['x']*_0x2b35e2['x'],_0x5754ce['y']*_0x2b35e2['y']):new Vector2(_0x5754ce['x']*v,_0x5754ce['y']*v);

},Vector2['divide']=function(_0x35dc14,_0x5cebdb){
return _0x5cebdb instanceof Vector2?new Vector2(_0x35dc14['x']/_0x5cebdb['x'],_0x35dc14['y']/_0x5cebdb['y']):new Vector2(_0x35dc14['x']/v,_0x35dc14['y']/v);

},Vector2['equals']=function(_0x4ca218,_0x260bdf){
return _0x4ca218['x']==_0x260bdf['x']&&_0x4ca218['y']==_0x260bdf['y'];

},Vector2['dot']=function(_0x3816ad,_0x4222f1){
return _0x3816ad['x']*_0x4222f1['x']+_0x3816ad['y']*_0x4222f1['y'];

},Vector2['cross']=function(_0x34a5f6,_0x1a4f47){
return _0x34a5f6['x']*_0x1a4f47['y']-_0x34a5f6['y']*_0x1a4f47['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x1a60bf,_0x1eeb4e,_0x216e47,_0x333ae4){
this['r']=_0x1a60bf||0x0,this['g']=_0x1eeb4e||0x0,this['b']=_0x216e47||0x0,this['a']=_0x333ae4||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x306c6d=this['r']['toString'](0x10),_0x295093=this['g']['toString'](0x10),_0x1cfb8c=this['b']['toString'](0x10);
0x2>_0x306c6d['length'];
)_0x306c6d='0'+_0x306c6d;
for(;
0x2>_0x295093['length'];
)_0x295093='0'+_0x295093;
for(;
0x2>_0x1cfb8c['length'];
)_0x1cfb8c='0'+_0x1cfb8c;
return'#'+_0x306c6d+_0x295093+_0x1cfb8c;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'noir-pro-bold','source':'media/fonts/noir-pro-bold'
},{
'name':'mk-stencilsans-black','source':'media/fonts/mk-stencilsans-black'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x2e0015=document['createElement']('style');
_0x2e0015['type']='text/css';
for(var _0x51272a='',_0x4ca0ce=0x0;
_0x4ca0ce<this['fonts']['length'];
_0x4ca0ce++)var _0x11a86c=this['fonts'][_0x4ca0ce],_0x51272a=_0x51272a+('@font-face\x20{
font-family:\x20\x27'+_0x11a86c['name']+'\x27;
src:\x20url(\x27'+_0x11a86c['source']+'.eot\x27);
src:\x20url(\x27'+_0x11a86c['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x11a86c['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x11a86c['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x11a86c['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x11a86c['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x2e0015['appendChild'](document['createTextNode'](_0x51272a)),document['head']['appendChild'](_0x2e0015);

}
},'isValid':function(){
for(var _0x328f8c=0x0;
_0x328f8c<this['fonts']['length'];
_0x328f8c++)if(!this['_isValidName'](this['fonts'][_0x328f8c]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x49d4b4){
return-0x1==_0x49d4b4['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x23fe73,_0x3fbe90){
this['onload']=_0x23fe73,this['onerror']=_0x3fbe90;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x104d3a=[],_0x5f0956=0x0;
_0x5f0956<this['fontInfo']['fonts']['length'];
_0x5f0956++){
var _0x46257f=new FontFaceObserver(this['fontInfo']['fonts'][_0x5f0956]['name']);
_0x104d3a['push'](_0x46257f['load']());

}Promise['all'](_0x104d3a)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x5dab85,_0x21b2f6,_0x1c3004,_0x49942c){
if(this['JQUERYAVAILABLE'])_0x5dab85['on'](_0x21b2f6,_0x1c3004);
else _0x5dab85['addEventListener'](_0x21b2f6,_0x1c3004,_0x49942c);

},'create':function(_0x2f4eee){
return this['JQUERYAVAILABLE']?$('<'+_0x2f4eee+'>'):ig['$new'](_0x2f4eee);

},'getElementByClass':function(_0x4eb544){
return this['JQUERYAVAILABLE']?$('.'+_0x4eb544):document['getElementsByClassName'](_0x4eb544);

},'getElementById':function(_0x571a5e){
return this['JQUERYAVAILABLE']?0x0<$(_0x571a5e)['length']?$(_0x571a5e):null:ig['$'](_0x571a5e);

},'appendChild':function(_0x2d208d,_0x851047){
this['JQUERYAVAILABLE']?_0x2d208d['append'](_0x851047):_0x2d208d['appendChild'](_0x851047);

},'appendToBody':function(_0x953f4){
this['JQUERYAVAILABLE']?$('body')['append'](_0x953f4):document['body']['appendChild'](_0x953f4);

},'appendToHead':function(_0x23ab0c){
this['JQUERYAVAILABLE']?$('head')['append'](_0x23ab0c):document['head']['appendChild'](_0x23ab0c);

},'removeChild':function(_0x408b1c,_0x627db1){
this['JQUERYAVAILABLE']?_0x408b1c['remove'](_0x627db1):_0x408b1c['removeChild'](_0x627db1);

},'removeFromBody':function(_0x113b76){
this['JQUERYAVAILABLE']?$(_0x113b76)['remove']():document['body']['removeChild'](_0x113b76);

},'removeFromHead':function(_0x1fe7d3){
this['JQUERYAVAILABLE']?$(_0x1fe7d3)['remove']():document['head']['removeChild'](_0x1fe7d3);

},'text':function(_0x4c0571,_0x47c864){
this['JQUERYAVAILABLE']?_0x4c0571['text'](_0x47c864):_0x4c0571['innerText']=_0x47c864;

},'val':function(_0x37bbcb,_0x3dcbb1){
this['JQUERYAVAILABLE']?_0x37bbcb['val'](_0x3dcbb1):_0x37bbcb['value']=_0x3dcbb1;

},'getVal':function(_0x31df72){
return this['JQUERYAVAILABLE']?_0x31df72['val']():_0x31df72['value'];

},'getAttr':function(_0x391eba,_0x1ce25e){
return this['JQUERYAVAILABLE']?_0x391eba['attr'](_0x1ce25e):_0x391eba['getAttribute'](_0x1ce25e);

},'getText':function(_0x106235){
return this['JQUERYAVAILABLE']?_0x106235['text']():_0x106235['innerText'];

},'html':function(_0x383fe3,_0x3613df){
this['JQUERYAVAILABLE']?_0x383fe3['html'](_0x3613df):_0x383fe3['innerHTML']=_0x3613df;

},'resize':function(_0x9724e8,_0xf1d970,_0x24ae4e){
if(this['JQUERYAVAILABLE'])_0x9724e8['width'](_0xf1d970['toFixed'](0x2)),_0x9724e8['height'](_0x24ae4e['toFixed'](0x2));
else{
var _0x1e5996=_0x9724e8['style']['visibility'];
_0xf1d970='width:'+_0xf1d970['toFixed'](0x2)+'px;
\x20height:'+_0x24ae4e['toFixed'](0x2)+'px;
',this['attr'](_0x9724e8,'style',_0xf1d970),_0x9724e8['style']['visibility']=_0x1e5996;

}
},'resizeOffsetLeft':function(_0x3d7d90,_0x6b0153,_0x2a9744,_0x4e07f3){
if(this['JQUERYAVAILABLE'])_0x3d7d90['width'](_0x6b0153['toFixed'](0x2)),_0x3d7d90['height'](_0x2a9744['toFixed'](0x2)),_0x3d7d90['css']('left',_0x4e07f3);
else{
var _0x5d902d=_0x3d7d90['style']['visibility'];
_0x6b0153='width:'+_0x6b0153['toFixed'](0x2)+'px;
\x20height:'+_0x2a9744['toFixed'](0x2)+'px;
\x20left:\x20'+_0x4e07f3['toFixed'](0x2)+'px;
',this['attr'](_0x3d7d90,'style',_0x6b0153),_0x3d7d90['style']['visibility']=_0x5d902d;

}
},'resizeOffset':function(_0x43c305,_0x148995,_0x2f7c54,_0x44bfe4,_0xa8f92d){
if(this['JQUERYAVAILABLE'])_0x43c305['width'](_0x148995['toFixed'](0x2)),_0x43c305['height'](_0x2f7c54['toFixed'](0x2)),_0x43c305['css']('left',_0x44bfe4),_0x43c305['css']('top',_0xa8f92d);
else{
var _0x11e130=_0x43c305['style']['visibility'];
_0x148995='width:'+_0x148995['toFixed'](0x2)+'px;
\x20height:'+_0x2f7c54['toFixed'](0x2)+'px;
\x20left:\x20'+_0x44bfe4['toFixed'](0x2)+'px;
\x20top:\x20'+_0xa8f92d['toFixed'](0x2)+'px;
',this['attr'](_0x43c305,'style',_0x148995),_0x43c305['style']['visibility']=_0x11e130;

}
},'css':function(_0x1245fa,_0x53ace6){
if(this['JQUERYAVAILABLE'])_0x1245fa['css'](_0x53ace6);
else{
var _0x4d9ecf='',_0x4d595d;
for(_0x4d595d in _0x53ace6)_0x4d9ecf+=_0x4d595d+':'+_0x53ace6[_0x4d595d]+';
';
this['attr'](_0x1245fa,'style',_0x4d9ecf);

}
},'getOffsets':function(_0x2b4af9){
return this['JQUERYAVAILABLE']?(_0x2b4af9=_0x2b4af9['offset'](),{
'left':_0x2b4af9['left'],'top':_0x2b4af9['top']
}):{
'left':_0x2b4af9['offsetLeft'],'top':_0x2b4af9['offsetTop']
};

},'attr':function(_0x553a79,_0x123160,_0x3aa0fc){
if('undefined'===typeof _0x3aa0fc)return this['JQUERYAVAILABLE']?_0x553a79['attr'](_0x123160):_0x553a79['getAttribute'](_0x123160);
this['JQUERYAVAILABLE']?_0x553a79['attr'](_0x123160,_0x3aa0fc):_0x553a79['setAttribute'](_0x123160,_0x3aa0fc);

},'show':function(_0x304521){
_0x304521&&'undefined'!==typeof _0x304521&&(this['JQUERYAVAILABLE']?(_0x304521['show'](),_0x304521['css']('visibility','visible')):_0x304521&&(_0x304521['style']?_0x304521['style']['visibility']='visible':_0x304521[0x0]&&(_0x304521[0x0]['style']['visibility']='visible')));

},'hide':function(_0x4ab7c5){
_0x4ab7c5&&'undefined'!==typeof _0x4ab7c5&&(this['JQUERYAVAILABLE']?(_0x4ab7c5['hide'](),_0x4ab7c5['css']('visibility','hidden')):_0x4ab7c5&&(_0x4ab7c5['style']?_0x4ab7c5['style']['visibility']='hidden':_0x4ab7c5[0x0]&&(_0x4ab7c5[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x158dc3){
for(var _0xe282a6=window['location']['search']['substring'](0x1)['split']('&'),_0x15bfef=0x0;
_0x15bfef<_0xe282a6['length'];
_0x15bfef++){
var _0xff6587=_0xe282a6[_0x15bfef]['match'](/([^=]+?)=(.+)/);
if(_0xff6587&&decodeURIComponent(_0xff6587[0x1])==_0x158dc3)return decodeURIComponent(_0xff6587[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x597050=this['getQueryVariable']('device');
if(_0x597050)switch(_0x597050){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x5cc2a3=this['getQueryVariable']('force-rotate');
if(_0x5cc2a3)switch(_0x5cc2a3){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
},'setZIndex':function(_0x5bf3c3,_0x583b58){
this['JQUERYAVAILABLE']?_0x5bf3c3['css']('zIndex',_0x583b58):_0x5bf3c3&&(_0x5bf3c3['style']?_0x5bf3c3['style']['zIndex']=_0x583b58:_0x5bf3c3[0x0]&&(_0x5bf3c3[0x0]['style']['zIndex']=_0x583b58));

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x3d27f6){
this['debug']&&console['log']('play\x20sound\x20',_0x3d27f6);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x31655b){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x31655b?this['stayMuteFlag']=!0x0:_0x31655b&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x56e9ad){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x56e9ad?this['stayMuteFlag']=!0x1:_0x56e9ad&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x101133,_0x2dd00a){
this['parent'](_0x101133,_0x2dd00a);
for(var _0x4fd49e in _0x101133)this['soundList'][_0x4fd49e]=_0x4fd49e,ig['music']['add'](_0x101133[_0x4fd49e]['path']+'.*',_0x4fd49e);
_0x2dd00a&&_0x2dd00a['loop']&&(ig['music']['loop']=_0x2dd00a['loop']);

},'play':function(_0x16820a){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x16820a?ig['music']['play'](_0x16820a):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x1f70d8){
console['log']('impactmusic:',_0x1f70d8),ig['music']['volume']=0x0>_0x1f70d8?0x0:isNaN(_0x1f70d8)?0x1:0x1<_0x1f70d8?0x1:_0x1f70d8;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0xea8786){
this['parent'](_0xea8786),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x3dd15b){
this['parent'](_0x3dd15b),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x3bcd9f,_0x1bb9ae){
this['parent'](_0x3bcd9f,_0x1bb9ae);
for(var _0x506660 in _0x3bcd9f){
var _0x5794fb=new ig['Sound'](_0x3bcd9f[_0x506660]['path']+'.*');
this['soundList'][_0x506660]=_0x5794fb;

}
},'play':function(_0x2c7e2d){
this['stayMuteFlag']||('object'===typeof _0x2c7e2d?(console['log'](_0x2c7e2d+'\x20exists'),_0x2c7e2d['play']()):'string'===typeof _0x2c7e2d&&this['soundList'][_0x2c7e2d]['play']());

},'stop':function(_0x3519b6){
this['parent'](_0x3519b6),_0x3519b6['stop']();

},'volume':function(_0x225ce1){
ig['soundManager']['volume']=0x0>_0x225ce1?0x0:isNaN(_0x225ce1)?0x1:0x1<_0x225ce1?0x1:_0x225ce1;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x362677){
this['parent'](_0x362677),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x3f55cc){
this['parent'](_0x3f55cc),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0xb78e73,_0x41417c){
this['parent'](_0xb78e73,_0x41417c);
for(var _0xa6915e in _0xb78e73){
var _0x24cdaf=_0xb78e73[_0xa6915e]['path'],_0x24cdaf=new Howl({
'src':[_0x24cdaf+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x24cdaf+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0xa6915e]=_0x24cdaf;

}
},'play':function(_0xca1e4){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0xca1e4?_0xca1e4['play']():'string'===typeof _0xca1e4&&this['soundList'][_0xca1e4]['play']());

},'stop':function(_0x16553a){
this['parent'](_0x16553a),'object'===typeof _0x16553a?_0x16553a['stop']():'string'===typeof _0x16553a&&this['soundList'][_0x16553a]['stop']();

},'volume':function(_0x4e23b3){
for(var _0x2e9a89 in this['soundList']){
if(0x0>_0x4e23b3){
this['soundList'][_0x2e9a89]['volume'](0x0);
break;

}isNaN(_0x4e23b3)?this['soundList'][_0x2e9a89]['volume'](0x1):0x1<_0x4e23b3?this['soundList'][_0x2e9a89]['volume'](0x1):this['soundList'][_0x2e9a89]['volume'](_0x4e23b3);

}
},'getVolume':function(){
for(var _0x3d50bc in this['soundList'])return this['soundList'][_0x3d50bc]['volume']();

},'mute':function(_0x54948b){
this['parent'](_0x54948b),Howler['mute'](!0x0);

},'unmute':function(_0x4649e9){
this['parent'](_0x4649e9),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x5d2bb2,_0x405082){
this['parent'](_0x5d2bb2,_0x405082);
for(var _0x3b567a in _0x5d2bb2){
var _0x451969=_0x5d2bb2[_0x3b567a]['path'],_0x451969=new Howl({
'src':[_0x451969+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x451969+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x3b567a]=_0x451969;

}
},'play':function(_0x58fe76){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x58fe76)this['bgmPlaying']=!0x0,_0x58fe76['play']();
else{
if('string'===typeof _0x58fe76)this['bgmPlaying']=!0x0,this['soundList'][_0x58fe76]['play']();
else for(var _0x1e77b7 in this['soundList']){
this['soundList'][_0x1e77b7]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x5a8252){
this['parent'](_0x5a8252);
if(this['bgmPlaying']){
for(var _0x269f4e in this['soundList'])this['soundList'][_0x269f4e]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x1f7a10){
console['log']('howler',_0x1f7a10);
for(var _0x27ed98 in this['soundList']){
if(0x0>_0x1f7a10){
this['soundList'][_0x27ed98]['volume'](0x0);
break;

}isNaN(_0x1f7a10)?this['soundList'][_0x27ed98]['volume'](0x1):0x1<_0x1f7a10?this['soundList'][_0x27ed98]['volume'](0x1):this['soundList'][_0x27ed98]['volume'](_0x1f7a10);

}
},'getVolume':function(){
for(var _0x204aa9 in this['soundList'])return this['soundList'][_0x204aa9]['volume']();

},'mute':function(_0x5e8a7d){
this['parent'](_0x5e8a7d),Howler['mute'](!0x0);

},'unmute':function(_0x130776){
this['parent'](_0x130776),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x950e8a,_0x4ce8ce){
this['parent'](_0x950e8a,_0x4ce8ce);
for(var _0x19ee19 in _0x950e8a){
this['soundList'][_0x19ee19]=_0x19ee19;
var _0x5e8013=_0x950e8a[_0x19ee19]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x5e8013+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x5e8013+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x950e8a[_0x19ee19]['startMp3'],'end':_0x950e8a[_0x19ee19]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x5cc2cd){
console['log']('jukebox:',_0x5cc2cd),0x0>=_0x5cc2cd?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x5cc2cd)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x5cc2cd?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x5cc2cd);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x5d9962){
this['parent'](_0x5d9962),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x47fdce){
this['parent'](_0x47fdce),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x3ef353){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x15c3fd){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x1e2326){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x3ef353));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x3ef353,this['initWebAudio'](_0x3ef353));

},'initWebAudio':function(_0x5af600){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x3ac372='start',_0xe27222='stop',_0x3e4fff=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x3e4fff['start']&&(_0x3ac372='noteOn'),this['webaudio']['compatibility']['start']=_0x3ac372,'function'!==typeof _0x3e4fff['stop']&&(_0xe27222='noteOff'),this['webaudio']['compatibility']['stop']=_0xe27222;
for(var _0x1950b8 in _0x5af600){
this['soundList'][_0x1950b8]=_0x1950b8;
var _0xe27222=_0x5af600[_0x1950b8]['path'],_0x3ac372=_0xe27222+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x2fbebb=_0xe27222+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x2fbebb=_0x3ac372):(_0xe27222=navigator['userAgent']['toLowerCase'](),-0x1!=_0xe27222['indexOf']('safari')&&-0x1>=_0xe27222['indexOf']('chrome')&&(_0x2fbebb=_0x3ac372),_0xe27222['indexOf']('win64')&&(_0x2fbebb=_0x3ac372));
var _0x472713=new XMLHttpRequest();
_0x472713['open']('GET',_0x2fbebb,!0x0),_0x472713['responseType']='arraybuffer',_0x472713['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x472713['response'],function(_0x2a9ff8){
this['webaudio']['buffer']=_0x2a9ff8,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x2fbebb+'\x22.');

});

}['bind'](this),_0x472713['send']();
if(0x4==_0x472713['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x26c5af){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x5af600));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x1b45a1=function(){
var _0x406f2e=webaudio['context'],_0x39e977=_0x406f2e['createBuffer'](0x1,0x1,0x5622),_0x36d4ed=_0x406f2e['createBufferSource']();
_0x36d4ed['buffer']=_0x39e977,_0x36d4ed['connect'](_0x406f2e['destination']),'undefined'===typeof _0x36d4ed['start']?_0x36d4ed['noteOn'](0x0):_0x36d4ed['start'](0x0),setTimeout(function(){
(_0x36d4ed['playbackState']===_0x36d4ed['PLAYING_STATE']||_0x36d4ed['playbackState']===_0x36d4ed['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x1b45a1,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x1b45a1,!0x1);

}
},'initHTML5Audio':function(_0x520ec2){
if(this['useHTML5Audio']&&this['audio']){
var _0x81f99f=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x81f99f['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x81f99f['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x81f99f['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x81f99f['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x81f99f['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x81f99f['canPlayType']('audio/x-m4a;
')||_0x81f99f['canPlayType']('audio/m4a;
')||_0x81f99f['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x81f99f['canPlayType']('audio/x-mp4;
')||_0x81f99f['canPlayType']('audio/mp4;
')||_0x81f99f['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x81f99f['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x598b53 in _0x520ec2){
this['soundList'][_0x598b53]=_0x598b53;
var _0x40ad0b=_0x520ec2[_0x598b53]['path'],_0x81f99f=_0x40ad0b+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x40ad0b=_0x40ad0b+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x56c592=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x56c592=_0x81f99f:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x56c592=_0x40ad0b);
if(_0x56c592){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x56c592=_0x40ad0b):(_0x520ec2=navigator['userAgent']['toLowerCase'](),-0x1!=_0x520ec2['indexOf']('safari')&&-0x1>=_0x520ec2['indexOf']('chrome')&&(_0x56c592=_0x40ad0b)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x56c592,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x56c592,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x581cb3=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x581cb3,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x581cb3,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x4183e6,_0x95fe89){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x95fe89&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x55b207='start',_0x464561='stop',_0x20c88e=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x20c88e['start']&&(_0x55b207='noteOn'),this['webaudio']['compatibility']['start']=_0x55b207,'function'!==typeof _0x20c88e['stop']&&(_0x464561='noteOff'),this['webaudio']['compatibility']['stop']=_0x464561,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x15cbd3){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x4183e6||isNaN(_0x4183e6))_0x4183e6=0x0,this['pausedTime']&&(_0x4183e6=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x4183e6,this['webaudio']['buffer']['duration']-_0x4183e6),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x4183e6));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x4183e6);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x49eb8c=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x4183e6)&&(_0x4183e6=0x0,this['pausedTime']&&(_0x4183e6=this['pausedTime'])),_0x55b207=this['_duration']-_0x4183e6,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x1f9a7d=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x1f9a7d;

}this['play']();

}['bind'](this),0x3e8*_0x55b207+this['playDelay']),0x4===_0x49eb8c['readyState']||!_0x49eb8c['readyState']&&navigator['isCocoonJS'])_0x49eb8c['readyState']=0x4,_0x49eb8c['currentTime']=_0x4183e6,_0x49eb8c['muted']=this['muteFlag']||_0x49eb8c['muted'],_0x49eb8c['volume']=this['_volume'],setTimeout(function(){
_0x49eb8c['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x6c39c9=function(){
typeof('function'==this['play'])&&(this['play'](),_0x49eb8c['removeEventListener']('canplaythrough',_0x6c39c9,!0x1));

}['bind'](this);
_0x49eb8c['addEventListener']('canplaythrough',_0x6c39c9,!0x1);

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
var _0x38043e=this['audio'];
0x4==_0x38043e['readyState']&&(this['pausedTime']=_0x38043e['currentTime'],_0x38043e['currentTime']=0x0,_0x38043e['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x18a74f){
if(isNaN(_0x18a74f)||null==_0x18a74f)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x18a74f,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x1edc95){
this['parent'](_0x1edc95),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x28fe18){
this['parent'](_0x28fe18),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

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
},'button':{
'path':'media/audio/game/button'
},'buttonSwoosh':{
'path':'media/audio/game/button-swoosh'
},'screenSwoosh':{
'path':'media/audio/game/screen-swoosh'
},'popupSwing':{
'path':'media/audio/game/popup-swing'
},'levelSelectSwoosh':{
'path':'media/audio/game/level-select-swoosh'
},'carLoop':{
'path':'media/audio/game/car-loop'
},'carBump':{
'path':'media/audio/game/car-bump'
},'carBoost':{
'path':'media/audio/game/car-boost'
},'readySetGo':{
'path':'media/audio/game/ready-set-go'
},'rankUpdate':{
'path':'media/audio/game/rank-update'
},'postgame':{
'path':'media/audio/game/postgame'
},'rev1':{
'path':'media/audio/game/rev1'
},'rev2':{
'path':'media/audio/game/rev2'
},'rev3':{
'path':'media/audio/game/rev3'
},'rev4':{
'path':'media/audio/game/rev4'
},'finish':{
'path':'media/audio/game/finish'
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

},'muteSFX':function(_0x4c5f50){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x4c5f50);

},'muteBGM':function(_0x5fe8a8){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x5fe8a8);

},'unmuteSFX':function(_0x1a6c31){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x1a6c31);

},'unmuteBGM':function(_0xb4f191){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0xb4f191);

},'muteAll':function(_0x2d5778){
this['muteSFX'](_0x2d5778),this['muteBGM'](_0x2d5778);

},'unmuteAll':function(_0x16504d){
this['unlockWebAudio'](),this['unmuteSFX'](_0x16504d),this['unmuteBGM'](_0x16504d);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x254449;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x39f00d=this['bgmPlayer']['jukeboxPlayer'];
if(_0x39f00d){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x254449=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x2d7cc8=0.1;
ig['ua']['mobile']&&(_0x2d7cc8=0.115,ig['ua']['android']&&(_0x2d7cc8=0.45,_0x254449&&(_0x2d7cc8=0.3))),_0x39f00d['settings']['spritemap']['music']&&(_0x254449=_0x39f00d['settings']['spritemap']['music']['end']-_0x2d7cc8,_0x39f00d['getCurrentTime']()>=_0x254449&&(_0x254449=_0x39f00d['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x39f00d['play'](_0x254449,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x2d7cc8)):_0x39f00d['setCurrentTime'](_0x254449)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x254449=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x2d7cc8=0.1,ig['ua']['mobile']&&(_0x2d7cc8=0.115,ig['ua']['android']&&(_0x2d7cc8=0.45,_0x254449&&(_0x2d7cc8=0.3))),_0x39f00d=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x39f00d=0.05),ig['music']['currentTrack']&&(_0x254449=ig['music']['currentTrack']['duration']-_0x2d7cc8,ig['music']['currentTrack']['currentTime']>=_0x254449&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x39f00d,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x2d7cc8)):ig['music']['currentTrack']['currentTime']=_0x39f00d)));

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.visibility-handler')['requires']('plugins.audio.sound-handler')['defines'](function(){
ig['VisibilityHandler']=ig['Class']['extend']({
'version':'1.2.3','config':{
'muteOnBlur':!0x0,'pauseOnBlur':!0x0,'clearInputStateOnPause':!0x1,'clearInputStateOnResume':!0x0,'allowResumeWithoutFocus':{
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
},'browserPrefixes':['o','ms','moz','webkit'],'activeOverlays':[],'browserPrefix':null,'hiddenPropertyName':null,'visibilityEventName':null,'visibilityStateName':null,'isShowingOverlay':!0x1,'isFocused':!0x1,'isPaused':!0x1,'init':function(){
this['initVisibilityHandler'](),this['initFocusHandler'](),this['initPageTransitionHandler'](),ig['visibilityHandler']=this;

},'pauseHandler':function(){
!0x0===this['config']['clearInputStateOnPause']&&this['clearAllInputState'](),!0x0===this['config']['pauseOnBlur']&&('undefined'!==typeof wgl&&null!==wgl&&null!==wgl['system']&&'undefined'!==typeof wgl['system']&&'function'===typeof wgl['system']['stopRender']&&wgl['system']['stopRender'](),'undefined'!==typeof ig['game']&&null!==ig['game']&&'undefined'!==typeof ig['game']['pauseGame']&&ig['game']['pauseGame']()),!0x0===this['config']['muteOnBlur']&&'undefined'!==typeof ig['soundHandler']&&null!==ig['soundHandler']&&'function'===typeof ig['soundHandler']['forceMuteAll']&&ig['soundHandler']['forceMuteAll']();

},'resumeHandler':function(){
'undefined'!==typeof ig['game']&&null!==ig['game']&&('undefined'!==typeof ig['game']['resumeGame']&&ig['game']['resumeGame'](),'undefined'!==typeof wgl&&null!==wgl&&null!==wgl['system']&&'undefined'!==typeof wgl['system']&&'function'===typeof wgl['system']['startRender']&&wgl['system']['startRender']()),'undefined'!==typeof ig['soundHandler']&&null!==ig['soundHandler']&&'function'===typeof ig['soundHandler']['forceUnMuteAll']&&ig['soundHandler']['forceUnMuteAll'](),!0x0===this['config']['clearInputStateOnResume']&&this['clearAllInputState']();

},'initVisibilityHandler':function(){
this['browserPrefix']=this['getBrowserPrefix'](),this['hiddenPropertyName']=this['getHiddenPropertyName'](this['browserPrefix']),this['visibilityEventName']=this['getVisibilityEventName'](this['browserPrefix']),this['visibilityStateName']=this['getVisibilityStateName'](this['browserPrefix']),this['visibilityEventName']&&document['addEventListener'](this['visibilityEventName'],this['onChange']['bind'](this),!0x0);

},'initFocusHandler':function(){
window['addEventListener']('blur',this['onChange']['bind'](this),!0x0),document['addEventListener']('blur',this['onChange']['bind'](this),!0x0),document['addEventListener']('focusout',this['onChange']['bind'](this),!0x0),window['addEventListener']('focus',this['onChange']['bind'](this),!0x0),document['addEventListener']('focus',this['onChange']['bind'](this),!0x0),document['addEventListener']('focusin',this['onChange']['bind'](this),!0x0);

},'initPageTransitionHandler':function(){
window['addEventListener']('pagehide',this['onChange']['bind'](this),!0x0),window['addEventListener']('pageshow',this['onChange']['bind'](this),!0x0);

},'getBrowserPrefix':function(){
var _0x16c44e=null;
return this['browserPrefixes']['forEach'](function(_0x463858){
if(this['getHiddenPropertyName'](_0x463858)in document)return _0x16c44e=_0x463858;

}['bind'](this)),_0x16c44e;

},'getHiddenPropertyName':function(_0x2fee4c){
return _0x2fee4c?_0x2fee4c+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x88c257){
return(_0x88c257?_0x88c257:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x234f20){
return _0x234f20?_0x234f20+'VisibilityState':'visibilityState';

},'hasView':function(){
return!(document[this['hiddenPropertyName']]||'visible'!==document[this['visibilityStateName']]);

},'hasFocus':function(){
return document['hasFocus']()||this['isFocused'];

},'addActiveOverlay':function(_0x23ceff){
if(null===this['activeOverlays']||'undefined'===typeof this['activeOverlays'])this['activeOverlays']=[];
null===_0x23ceff||'undefined'===typeof _0x23ceff||!0x0!==this['activeOverlays']['includes'](_0x23ceff)&&this['activeOverlays']['push'](_0x23ceff);

},'removeActiveOverlay':function(_0x141e09){
if(null===this['activeOverlays']||'undefined'===typeof this['activeOverlays'])this['activeOverlays']=[];
0x0>=this['activeOverlays']['length']||null===_0x141e09||'undefined'===typeof _0x141e09||!0x0===this['activeOverlays']['includes'](_0x141e09)&&this['activeOverlays']['splice'](this['activeOverlays']['indexOf'](_0x141e09),0x1);

},'onOverlayShow':function(_0x3885e6){
null!==_0x3885e6&&'undefined'!==typeof _0x3885e6&&this['addActiveOverlay'](_0x3885e6),0x0<this['activeOverlays']['length']&&(this['systemPaused'](),this['isShowingOverlay']=!0x0);

},'onOverlayHide':function(_0x156505){
null!==_0x156505&&'undefined'!==typeof _0x156505&&this['removeActiveOverlay'](_0x156505),0x0>=this['activeOverlays']['length']&&(this['isShowingOverlay']=!0x1,this['systemResumed']());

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

},'clearAllInputState':function(){
'undefined'!==typeof ig['input']&&null!==ig['input']&&('function'===typeof ig['input']['clearAllState']&&ig['input']['clearAllState'](),'function'===typeof ig['input']['clearPressed']&&ig['input']['clearPressed'](),ig['input']['locks']={

});

},'isKaiOS':function(){
return/KAIOS/['test'](navigator['userAgent'])||!0x1;

},'focusOnResume':function(){
var _0x3cdead=!0x1,_0x3cdead=ig['ua']['mobile']?this['isKaiOS']()?this['config']['autoFocusOnResume']['mobile']['kaios']:this['config']['autoFocusOnResume']['mobile']['default']:this['config']['autoFocusOnResume']['desktop'];
this['focus'](_0x3cdead);

},'focusAfterResume':function(){
var _0x436336=!0x1,_0x436336=ig['ua']['mobile']?this['isKaiOS']()?this['config']['autoFocusAfterResume']['mobile']['kaios']:this['config']['autoFocusAfterResume']['mobile']['default']:this['config']['autoFocusAfterResume']['desktop'];
this['focus'](_0x436336);

},'focus':function(_0x57f079){
window['focus']&&_0x57f079&&(document['activeElement']&&'function'===typeof document['activeElement']['blur']&&document['activeElement']['blur'](),window['focus']());

},'handleDelayedEvent':function(_0x4a2443){
if(!this['hasView']()||'pause'===_0x4a2443['type']||'pageHide'===_0x4a2443['type']||'blur'===_0x4a2443['type']||'focusout'===_0x4a2443['type']){
if('blur'===_0x4a2443['type']||'focusout'===_0x4a2443['type']){
var _0x2ea329=_0x4a2443['path']||_0x4a2443['composedPath']&&_0x4a2443['composedPath']();
if(_0x2ea329&&0x2<_0x2ea329['length']||_0x4a2443['srcElement']&&('INPUT'===_0x4a2443['srcElement']['tagName']||'TEXTAREA'===_0x4a2443['srcElement']['tagName']))return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x4a2443);

}if('focus'===_0x4a2443['type']||'focusin'===_0x4a2443['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x4a2443);

},'startDelayedEventHandler':function(_0x5b8337){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x5b8aae){
this['handleDelayedEvent'](_0x5b8aae);

}['bind'](this,_0x5b8337),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x5b8337):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x1ccecb){
this['handleDelayedEvent'](_0x1ccecb);

}['bind'](this,_0x5b8337),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x5b8337):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x2f997d){
this['handleDelayedEvent'](_0x2f997d);

}['bind'](this,_0x5b8337),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x5b8337);

},'onChange':function(_0x2dc0c9){
this['startDelayedEventHandler'](_0x2dc0c9);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector','plugins.handlers.visibility-handler')['defines'](function(){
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
},'init':function(_0x3df72a){
this['domHandler']=_0x3df72a;
if('undefined'===typeof _0x3df72a)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x1aaa21=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x1aaa21['x'],this['mobile']['actualSize']['y']/_0x1aaa21['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x385d17=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x385d17=_0x385d17['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x1aaa21['x']*_0x385d17,this['mobile']['actualSize']['y']=_0x1aaa21['y']*_0x385d17,this['scaleRatioMultiplier']['x']=_0x385d17,this['scaleRatioMultiplier']['y']=_0x385d17;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x1aaa21=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x1aaa21['x'],this['desktop']['actualSize']['y']/_0x1aaa21['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x385d17=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x385d17=_0x385d17['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x1aaa21['x']*_0x385d17,this['desktop']['actualSize']['y']=_0x1aaa21['y']*_0x385d17,this['scaleRatioMultiplier']['x']=_0x385d17,this['scaleRatioMultiplier']['y']=_0x385d17);

},'resizeLayers':function(){
for(var _0x17ea08=0x0;
_0x17ea08<this['coreDivsToResize']['length'];
_0x17ea08++){
var _0x1a496c=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x17ea08]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x444287=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x3686c2=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x444287&&(_0x444287=0x0),0x0>_0x3686c2&&(_0x3686c2=0x0),ig['domHandler']['resizeOffset'](_0x1a496c,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x444287,_0x3686c2);
var _0x3d8380=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x1a496c,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x3d8380=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x444287=Math['min'](_0x3d8380['x'],_0x3d8380['y']),_0x3d8380=this['mobile']['actualResolution']['y']*_0x444287,_0x3dbda6=this['mobile']['actualResolution']['x']*_0x444287,_0x444287=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x3d8380/0x2),_0x3686c2=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x3dbda6/0x2);
0x0>_0x444287&&(_0x444287=0x0),0x0>_0x3686c2&&(_0x3686c2=0x0),ig['domHandler']['resizeOffset'](_0x1a496c,Math['floor'](_0x3d8380),Math['floor'](_0x3dbda6),_0x444287,_0x3686c2);

}
}
}else ig['domHandler']['resize'](_0x1a496c,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x1a496c,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x444287=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x3686c2=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x444287&&(_0x444287=0x0),0x0>_0x3686c2&&(_0x3686c2=0x0),ig['domHandler']['resizeOffset'](_0x1a496c,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x444287,_0x3686c2));

}for(var _0x47cd76 in this['adsToResize'])_0x17ea08=ig['domHandler']['getElementById']('#'+_0x47cd76),_0x1a496c=ig['domHandler']['getElementById']('#'+_0x47cd76+'-Box'),_0x3d8380=(window['innerWidth']-this['adsToResize'][_0x47cd76]['box-width'])/0x2+'px',_0x444287=(window['innerHeight']-this['adsToResize'][_0x47cd76]['box-height'])/0x2+'px',_0x17ea08&&ig['domHandler']['css'](_0x17ea08,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x1a496c&&ig['domHandler']['css'](_0x1a496c,{
'left':_0x3d8380,'top':_0x444287
});
_0x17ea08=ig['domHandler']['getElementById']('#canvas'),_0x1a496c=ig['domHandler']['getOffsets'](_0x17ea08),_0x17ea08=_0x1a496c['left'],_0x1a496c=_0x1a496c['top'],_0x3d8380=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x47cd76 in this['dynamicClickableEntityDivs']){
_0x444287=ig['domHandler']['getElementById']('#'+_0x47cd76);
if(ig['ua']['mobile']){
var _0x3dbda6=this['dynamicClickableEntityDivs'][_0x47cd76]['entity_pos_x'],_0x513d2=this['dynamicClickableEntityDivs'][_0x47cd76]['entity_pos_y'],_0x391fe0=this['dynamicClickableEntityDivs'][_0x47cd76]['width'],_0x3686c2=this['dynamicClickableEntityDivs'][_0x47cd76]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x3dbda6=Math['floor'](_0x17ea08+_0x3dbda6*this['scaleRatioMultiplier']['x'])+'px',_0x513d2=Math['floor'](_0x1a496c+_0x513d2*this['scaleRatioMultiplier']['y'])+'px',_0x391fe0=Math['floor'](_0x391fe0*this['scaleRatioMultiplier']['x'])+'px',_0x3686c2=Math['floor'](_0x3686c2*this['scaleRatioMultiplier']['y'])+'px'):(_0x3dbda6=Math['floor'](_0x3dbda6*this['sizeRatio']['x'])+'px',_0x513d2=Math['floor'](_0x513d2*this['sizeRatio']['y'])+'px',_0x391fe0=Math['floor'](_0x391fe0*this['sizeRatio']['x'])+'px',_0x3686c2=Math['floor'](_0x3686c2*this['sizeRatio']['y'])+'px');

}else _0x3dbda6=this['dynamicClickableEntityDivs'][_0x47cd76]['entity_pos_x'],_0x513d2=this['dynamicClickableEntityDivs'][_0x47cd76]['entity_pos_y'],_0x391fe0=this['dynamicClickableEntityDivs'][_0x47cd76]['width'],_0x3686c2=this['dynamicClickableEntityDivs'][_0x47cd76]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x3dbda6=Math['floor'](_0x3dbda6*this['sizeRatio']['x'])+'px',_0x513d2=Math['floor'](_0x513d2*this['sizeRatio']['y'])+'px',_0x391fe0=Math['floor'](_0x391fe0*this['sizeRatio']['x'])+'px',_0x3686c2=Math['floor'](_0x3686c2*this['sizeRatio']['y'])+'px'):(_0x3dbda6=Math['floor'](_0x17ea08+_0x3dbda6*this['scaleRatioMultiplier']['x'])+'px',_0x513d2=Math['floor'](_0x1a496c+_0x513d2*this['scaleRatioMultiplier']['y'])+'px',_0x391fe0=Math['floor'](_0x391fe0*this['scaleRatioMultiplier']['x'])+'px',_0x3686c2=Math['floor'](_0x3686c2*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x444287,{
'float':'left','position':'absolute','left':_0x3dbda6,'top':_0x513d2,'width':_0x391fe0,'height':_0x3686c2,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x47cd76]['font-size']&&ig['domHandler']['css'](_0x444287,{
'font-size':this['dynamicClickableEntityDivs'][_0x47cd76]['font-size']*_0x3d8380+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x46fa02=!0x1,_0x46fa02=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x299f49=this['domHandler']['getElementById']('#orientate'),_0x19b500=this['domHandler']['getElementById']('#game');
if(_0x46fa02){
if(ig['soundHandler']['muteAll'](),this['domHandler']['show'](_0x299f49),this['domHandler']['hide'](_0x19b500),console['log']('portrait'+window['innerWidth']+','+window['innerHeight']),null!==ig['visibilityHandler']&&'undefined'!==typeof ig['visibilityHandler']&&null!==ig['visibilityHandler']['onOverlayShow']&&'function'===typeof ig['visibilityHandler']['onOverlayShow']){
if(0x1<=_0x299f49['length'])ig['visibilityHandler']['onOverlayShow'](_0x299f49[0x0]);
else ig['visibilityHandler']['onOverlayShow']('orientate');

}
}else{
if(ig['soundHandler']['unmuteAll'](),this['domHandler']['show'](_0x19b500),this['domHandler']['hide'](_0x299f49),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']),null!==ig['visibilityHandler']&&'undefined'!==typeof ig['visibilityHandler']&&null!==ig['visibilityHandler']['onOverlayHide']&&'function'===typeof ig['visibilityHandler']['onOverlayHide']){
if(0x1<=_0x299f49['length'])ig['visibilityHandler']['onOverlayHide'](_0x299f49[0x0]);
else ig['visibilityHandler']['onOverlayHide']('orientate');

}
}
}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x319906 in this['adsToResize']){
var _0x476ca8=ig['domHandler']['getElementById']('#'+_0x319906),_0x1c4817=ig['domHandler']['getElementById']('#'+_0x319906+'-Box'),_0x343113=(window['innerWidth']-this['adsToResize'][_0x319906]['box-width'])/0x2+'px',_0x4d37df=(window['innerHeight']-this['adsToResize'][_0x319906]['box-height'])/0x2+'px';
_0x476ca8&&ig['domHandler']['css'](_0x476ca8,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x1c4817&&ig['domHandler']['css'](_0x1c4817,{
'left':_0x343113,'top':_0x4d37df
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x50bf65){
return _0x50bf65['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x11bb57){
return _0x11bb57['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x29fed0){
return _0x29fed0['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['ontouchmove']=function(_0x523b13){
window['scrollTo'](0x0,0x1),_0x523b13['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x561791=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x588522='ontouchstart'in document['documentElement'];
if(_0x561791&&_0x588522){
var _0x47abac=_0x561791=!0x1,_0x2b23f2=0x0,_0x256d10=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x561791=!0x0);

}catch(_0x5ed6dd){

}try{
if(_0x561791)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x15c339){

}_0x561791=document['head']||document['body'],_0x588522=document['createElement']('style'),_0x588522['type']='text/css',_0x588522['styleSheet']?_0x588522['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x588522['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x561791['appendChild'](_0x588522);
try{
addEventListener('test',null,{
get 'passive'(){
_0x47abac=!0x0;

}
});

}catch(_0x46e658){

}document['addEventListener']('touchstart',function(_0x1153ef){
0x1===_0x1153ef['touches']['length']&&(_0x2b23f2=_0x1153ef['touches'][0x0]['clientY'],_0x256d10=0x0===window['pageYOffset']);

},!!_0x47abac&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0xce0f78){
var _0x1d4410;
if(_0x1d4410=_0x256d10){
_0x256d10=!0x1,_0x1d4410=_0xce0f78['touches'][0x0]['clientY'];
var _0x33010c=_0x1d4410-_0x2b23f2;
_0x1d4410=(_0x2b23f2=_0x1d4410,0x0<_0x33010c);

}if(_0x1d4410)return _0xce0f78['preventDefault']();

},!!_0x47abac&&{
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
},'run':function(_0xfa59a4,_0xe4d3a1){
if(this['apiAvailable'][_0xfa59a4])this['apiAvailable'][_0xfa59a4](_0xe4d3a1);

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

},'isSet':function(_0x23ad06){
return null!==this['get'](_0x23ad06);

},'initUnset':function(_0x2aed83,_0x5d07ee){
null===this['get'](_0x2aed83)&&this['set'](_0x2aed83,_0x5d07ee);

},'get':function(_0x3fb261){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x3fb261));

}catch(_0x2a1f6d){
return window['localStorage']['getItem'](_0x3fb261);

}
},'getInt':function(_0x2d44a1){
return~~this['get'](_0x2d44a1);

},'getFloat':function(_0x5cb380){
return parseFloat(this['get'](_0x5cb380));

},'getBool':function(_0x450ac1){
return!!this['get'](_0x450ac1);

},'key':function(_0x49ec7f){
return this['isCapable']()?window['localStorage']['key'](_0x49ec7f):null;

},'set':function(_0x17070f,_0x3ae5c1){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x17070f,JSON['stringify'](_0x3ae5c1));

}catch(_0x20cfd3){
console['log'](_0x20cfd3);

}
},'setHighest':function(_0x55eec4,_0x5a5c22){
_0x5a5c22>this['getFloat'](_0x55eec4)&&this['set'](_0x55eec4,_0x5a5c22);

},'remove':function(_0xb119c){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0xb119c);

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
for(var _0x323c07 in this['bindings']){
this[_0x323c07]=_0x323c07;
for(var _0x2432c0=0x0;
_0x2432c0<this['bindings'][_0x323c07]['length'];
_0x2432c0++)ig['input']['bind'](this['bindings'][_0x323c07][_0x2432c0],_0x323c07);

}
},'getLast':function(){
return this['pos'];

},'getPos':function(){
var _0x4fd068=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']);
return this['pos']['set'](ig['input']['mouse']['x']*_0x4fd068/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']*_0x4fd068/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']),this['pos']['clone']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'jump':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'moveright':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'moveleft':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'shoot':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x1b7347 in this['bindings']){
this[_0x1b7347]=_0x1b7347;
for(var _0x1e71ce=0x0;
_0x1e71ce<this['bindings'][_0x1b7347]['length'];
_0x1e71ce++)ig['input']['bind'](this['bindings'][_0x1b7347][_0x1e71ce],_0x1b7347);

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
var _0x4aba36=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x4aba36&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x4aba36;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x3fc59a){
return'object'==typeof _0x3fc59a?_0x3fc59a['pressed']:0x1==_0x3fc59a;

},'buttonDown':function(_0x184a06){
if(_0x184a06=this['bindings'][_0x184a06])this['states'][_0x184a06]=!0x0,this['downLocks'][_0x184a06]||(this['presses'][_0x184a06]=!0x0,this['downLocks'][_0x184a06]=!0x0);

},'buttonUp':function(_0xcb3077){
if((_0xcb3077=this['bindings'][_0xcb3077])&&this['downLocks'][_0xcb3077]&&!this['upLocks'][_0xcb3077])this['states'][_0xcb3077]=!0x1,this['releases'][_0xcb3077]=!0x0,this['upLocks'][_0xcb3077]=!0x0;

},'clearPressed':function(){
for(var _0x203032 in this['releases'])this['states'][_0x203032]=!0x1,this['downLocks'][_0x203032]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x388901,_0x16c759){
this['bindings'][_0x388901]=_0x16c759;

},'unbind':function(_0x2fb4ab){
this['releases'][this['bindings'][_0x2fb4ab]]=!0x0,this['bindings'][_0x2fb4ab]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0xf659aa){
return this['states'][_0xf659aa];

},'pressed':function(_0x5f75ba){
return this['presses'][_0x5f75ba];

},'released':function(_0x4478fd){
return this['releases'][_0x4478fd];

},'clamp':function(_0x1daae3,_0x40f804,_0x15b848){
return _0x1daae3<_0x40f804?_0x40f804:_0x1daae3>_0x15b848?_0x15b848:_0x1daae3;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x37d3ba in this['bindings']){
for(var _0x2d2564=!0x1,_0x5914f4=0x0;
_0x5914f4<this['list']['length'];
_0x5914f4++){
var _0x1d552d=this['list'][_0x5914f4];
if(_0x1d552d&&_0x1d552d['buttons']&&this['buttonPressed'](_0x1d552d['buttons'][_0x37d3ba])){
_0x2d2564=!0x0;
break;

}
}_0x2d2564?this['buttonDown'](_0x37d3ba):this['buttonUp'](_0x37d3ba);

}for(_0x5914f4=0x0;
_0x5914f4<this['list']['length'];
_0x5914f4++)if((_0x1d552d=this['list'][_0x5914f4])&&_0x1d552d['axes']){
_0x37d3ba=_0x1d552d['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x2d2564=_0x1d552d['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x31cd1f=_0x1d552d['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x1d552d=_0x1d552d['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x37d3ba)?0x0:_0x37d3ba,this['leftStick']['y']+=isNaN(_0x2d2564)?0x0:_0x2d2564,this['rightStick']['x']+=isNaN(_0x31cd1f)?0x0:_0x31cd1f,this['rightStick']['y']+=isNaN(_0x1d552d)?0x0:_0x1d552d;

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
for(var _0x348100 in this['bindings'])for(var _0x2484f5=0x0;
_0x2484f5<this['bindings'][_0x348100]['length'];
_0x2484f5++)ig['gamepadInput']['bind'](this['bindings'][_0x348100][_0x2484f5],_0x348100);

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
for(var _0xb479c8=[],_0x5b0b85=0x0;
_0x5b0b85<ig['multitouchInput']['touches']['length'];
_0x5b0b85++){
var _0x3fe63f=ig['multitouchInput']['touches'][_0x5b0b85];
_0xb479c8['push']({
'x':_0x3fe63f['x'],'y':_0x3fe63f['y']
});

}return _0xb479c8;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x540beb){
if(ig['ua']['touchDevice']){
var _0x56fe2e=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0xbab039=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x56fe2e=ig['system']['scale']*(_0x56fe2e/ ig['system']['realWidth']),_0xbab039=ig['system']['scale']*(_0xbab039/ ig['system']['realHeight']);
if(_0x540beb['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x540beb['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x2a1184={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2a1184=ig['system']['canvas']['getBoundingClientRect']());
for(var _0xef0942=0x0;
_0xef0942<_0x540beb['touches']['length'];
_0xef0942++){
var _0x3e58df=_0x540beb['touches'][_0xef0942];
_0x3e58df&&this['touches']['push']({
'x':(_0x3e58df['clientX']-_0x2a1184['left'])/_0x56fe2e,'y':(_0x3e58df['clientY']-_0x2a1184['top'])/_0xbab039
});

}
}else this['windowMove'](_0x540beb);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x46c2ac){

}
},'touchdown':function(_0x2a73a8){
var _0x1a9c97=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x295f8a=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x1a9c97=ig['system']['scale']*(_0x1a9c97/ ig['system']['realWidth']),_0x295f8a=ig['system']['scale']*(_0x295f8a/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x2a73a8);
else{
if(ig['ua']['touchDevice']&&_0x2a73a8['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x2a73a8['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x389043={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x389043=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x3326a4=0x0;
_0x3326a4<_0x2a73a8['touches']['length'];
_0x3326a4++){
var _0x39ae9e=_0x2a73a8['touches'][_0x3326a4];
_0x39ae9e&&this['touches']['push']({
'x':(_0x39ae9e['clientX']-_0x389043['left'])/_0x1a9c97,'y':(_0x39ae9e['clientY']-_0x389043['top'])/_0x295f8a
});

}
}
}
},'touchup':function(_0x3970cc){
var _0x2b21f2=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x2b21f2=ig['system']['scale']*(_0x2b21f2/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x3970cc);
else{
this['lastEventUp']=_0x3970cc;
var _0x15f8d2={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x15f8d2=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x3970cc=(_0x3970cc['changedTouches'][0x0]['clientX']-_0x15f8d2['left'])/_0x2b21f2;
for(_0x2b21f2=0x0;
_0x2b21f2<this['touches']['length'];
_0x2b21f2++)this['touches'][_0x2b21f2]['x']>=_0x3970cc-0x28&&this['touches'][_0x2b21f2]['x']<=_0x3970cc+0x28&&this['touches']['splice'](_0x2b21f2,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x25a17d){

}
},'windowKeyDown':function(_0x158ceb){
var _0x4816b5=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x49c8af=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4816b5=ig['system']['scale']*(_0x4816b5/ ig['system']['realWidth']),_0x49c8af=ig['system']['scale']*(_0x49c8af/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x4f6968={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4f6968=ig['system']['canvas']['getBoundingClientRect']()),_0x158ceb=_0x158ceb['changedTouches']?_0x158ceb['changedTouches']:[_0x158ceb];
for(var _0x8cb8f3=0x0;
_0x8cb8f3<_0x158ceb['length'];
++_0x8cb8f3){
for(var _0x5bf1a5=_0x158ceb[_0x8cb8f3],_0x3e37c2='undefined'!=typeof _0x5bf1a5['identifier']?_0x5bf1a5['identifier']:'undefined'!=typeof _0x5bf1a5['pointerId']?_0x5bf1a5['pointerId']:0x1,_0x4968f4=(_0x5bf1a5['clientX']-_0x4f6968['left'])/_0x4816b5,_0x5bf1a5=(_0x5bf1a5['clientY']-_0x4f6968['top'])/_0x49c8af,_0x289395=0x0;
_0x289395<this['touches']['length'];
++_0x289395)this['touches'][_0x289395]['identifier']==_0x3e37c2&&this['touches']['splice'](_0x289395,0x1);
this['touches']['push']({
'x':_0x4968f4,'y':_0x5bf1a5,'identifier':_0x3e37c2
});

}for(_0x4816b5=0x0;
_0x4816b5<this['touches']['length'];
_0x4816b5++);

}
},'windowKeyUp':function(_0x54bbee){
_0x54bbee='undefined'!=typeof _0x54bbee['identifier']?_0x54bbee['identifier']:'undefined'!=typeof _0x54bbee['pointerId']?_0x54bbee['pointerId']:0x1;
for(var _0x10be9d=0x0;
_0x10be9d<this['touches']['length'];
++_0x10be9d)this['touches'][_0x10be9d]['identifier']==_0x54bbee&&this['touches']['splice'](_0x10be9d,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5e22bb){

}
},'windowMove':function(_0x370435){
var _0x7c1e3=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1988e6=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x7c1e3=ig['system']['scale']*(_0x7c1e3/ ig['system']['realWidth']),_0x1988e6=ig['system']['scale']*(_0x1988e6/ ig['system']['realHeight']),_0x3ef021={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3ef021=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x55ea9a='undefined'!=typeof _0x370435['identifier']?_0x370435['identifier']:'undefined'!=typeof _0x370435['pointerId']?_0x370435['pointerId']:0x1,_0x3bb42a=0x0;
_0x3bb42a<this['touches']['length'];
++_0x3bb42a)if(this['touches'][_0x3bb42a]['identifier']==_0x55ea9a){
var _0x463857=(_0x370435['clientY']-_0x3ef021['top'])/_0x1988e6;
this['touches'][_0x3bb42a]['x']=(_0x370435['clientX']-_0x3ef021['left'])/_0x7c1e3,this['touches'][_0x3bb42a]['y']=_0x463857;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3887ee){

}
},'clear':function(){
for(var _0xc79dab=0x0;
_0xc79dab<this['released']['length'];
++_0xc79dab)this['released'][_0xc79dab]&&(this['released']['splice'](_0xc79dab,0x1),_0xc79dab--);

},'pollMultitouch':function(_0x2f4387){
!this['multitouchCapable']&&0x1<_0x2f4387&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x1e0914,_0x1564ed){
for(var _0x2bf3d2=0x0;
_0x2bf3d2<_0x1564ed['length'];
_0x2bf3d2++)for(var _0x3cc9e1=0x0;
_0x3cc9e1<_0x1e0914['length'];
_0x3cc9e1++)_0x1e0914[_0x3cc9e1]['identifier']===_0x1564ed[_0x2bf3d2]['identifier']&&(_0x1e0914['splice'](_0x3cc9e1,0x1),_0x3cc9e1--);

},'updateSizeProperties':function(){
var _0x54bb75=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1d12d2=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x54bb75/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0x1d12d2/ ig['system']['realHeight']);

},'upgrade':function(_0x45cb84,_0x439e97,_0x167b50){
var _0x2beb4f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2beb4f=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x46f373=(_0x167b50['clientX']-_0x2beb4f['left'])/this['scaleX'],_0x2beb4f=(_0x167b50['clientY']-_0x2beb4f['top'])/this['scaleY'],_0x7ace23=0x0;
_0x7ace23<_0x45cb84['length'];
_0x7ace23++)if(void 0x0!==typeof _0x45cb84[_0x7ace23]['identifier']&&void 0x0!==typeof _0x167b50['identifier']&&_0x167b50['identifier']===_0x45cb84[_0x7ace23]['identifier']){
_0x45cb84['splice'](_0x7ace23,0x1),_0x439e97['push']({
'identifier':_0x167b50['identifier'],'x':_0x46f373,'y':_0x2beb4f
});
break;

}
},'updateArray':function(_0x50970b,_0x222471){
var _0x267405={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x267405=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x1fb7fd=(_0x222471['clientX']-_0x267405['left'])/this['scaleX'],_0x267405=(_0x222471['clientY']-_0x267405['top'])/this['scaleY'],_0x1d9fec=0x0;
_0x1d9fec<_0x50970b['length'];
_0x1d9fec++)if(void 0x0!==typeof _0x50970b[_0x1d9fec]['identifier']&&void 0x0!==typeof _0x222471['identifier']&&_0x222471['identifier']===_0x50970b[_0x1d9fec]['identifier']){
_0x50970b[_0x1d9fec]['x']=_0x1fb7fd,_0x50970b[_0x1d9fec]['y']=_0x267405;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x30a477,_0x4e3d32){
null===this['get'](_0x30a477)&&this['set'](_0x30a477,_0x4e3d32);

},'set':function(_0x488397,_0x19656a){
this['tempData'][_0x488397]=JSON['stringify'](_0x19656a);

},'setHighest':function(_0x1ff88c,_0x49d447){
_0x49d447>this['getFloat'](_0x1ff88c)&&this['set'](_0x1ff88c,_0x49d447);

},'get':function(_0x5bfb72){
return'undefined'==typeof this['tempData'][_0x5bfb72]?null:JSON['parse'](this['tempData'][_0x5bfb72]);

},'getInt':function(_0x485e4b){
return~~this['get'](_0x485e4b);

},'getFloat':function(_0x5acd02){
return parseFloat(this['get'](_0x5acd02));

},'getBool':function(_0x3d807b){
return!!this['get'](_0x3d807b);

},'isSet':function(_0x52c6f8){
return null!==this['get'](_0x52c6f8);

},'remove':function(_0x354c8c){
delete this['tempData'][_0x354c8c];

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

}catch(_0x573738){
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

},'press':function(_0x3851e2){
return ig['input']['pressed'](_0x3851e2)||this['gamepad']&&this['gamepad']['press'](_0x3851e2)?!0x0:!0x1;

},'held':function(_0x3e2ced){
return ig['input']['state'](_0x3e2ced)||this['gamepad']&&this['gamepad']['state'](_0x3e2ced)?!0x0:!0x1;

},'release':function(_0x43be90){
return ig['input']['released'](_0x43be90)||this['gamepad']&&this['gamepad']['released'](_0x43be90)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x4e7205,_0x552ef7,_0x213f3a,_0x1d8bd4,_0x3ffff4){
return _0x4e7205['x']>_0x552ef7+_0x1d8bd4||_0x4e7205['x']<_0x552ef7||_0x4e7205['y']>_0x213f3a+_0x3ffff4||_0x4e7205['y']<_0x213f3a?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x1c3c34){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x6cf96f){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x6cf96f):null;

},'storageGet':function(_0x1abe54){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x1abe54):null;

},'storageSet':function(_0x3ebe58,_0x39a509){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x3ebe58,_0x39a509):null;

},'assert':function(_0x52b863,_0x47c918,_0x546ef6){
if(_0x47c918!==_0x546ef6)throw'actualValue:'+_0x47c918+'\x20not\x20equal\x20to\x20testValue:'+_0x546ef6+'\x20at\x20'+_0x52b863;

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
var _0x158075=this['storage']['get'](this['storageName']);
if(null===_0x158075||'undefined'===typeof _0x158075)_0x158075=this['initData']();
for(var _0x1b91c5 in _0x158075)this['sessionData'][_0x1b91c5]=_0x158075[_0x1b91c5];
this['storage']['set'](this['storageName'],_0x158075);

},ig['Game']['prototype']['saveAll']=function(){
var _0x18eaf4=this['storage']['get'](this['storageName']),_0x23f977;
for(_0x23f977 in _0x18eaf4)_0x18eaf4[_0x23f977]=this['sessionData'][_0x23f977];
this['storage']['set'](this['storageName'],_0x18eaf4);

},ig['Game']['prototype']['load']=function(_0x5e3b1a){
return this['storage']['get'](this['storageName'])[_0x5e3b1a];

},ig['Game']['prototype']['save']=function(_0x1b42a5,_0x5b918a){
var _0xa13ac9=this['storage']['get'](this['storageName']);
_0xa13ac9[_0x1b42a5]=_0x5b918a,this['storage']['set'](this['storageName'],_0xa13ac9);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','titleLoading':new ig['Image']('media/graphics/splash/title-loading.png'),'loadingBar':new ig['Image']('media/graphics/splash/loading-bar.png'),'gradientColorStop1':'#2582BB','gradientColorStop2':'#00092A','init':function(_0x411e87,_0x1a189){
this['parent'](_0x411e87,_0x1a189),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent'](),this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame),this['draw']();

},'tapToStartDiv':function(_0x4076a0){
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
\x20font-family:\x20noir-pro-bold;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>',(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x39a14d){
console['log'](_0x39a14d);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x4076a0&&_0x4076a0();

});

}
},'animate':function(){
ig['Timer']['step']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['font']='27px\x20mk-stencilsans-black',ig['system']['context']['fillText']('mk-stencilsans-black',-0x64,-0x64),ig['system']['context']['font']='27px\x20noir-pro-bold',ig['system']['context']['fillText']('noir-pro-bold',-0x64,-0x64),ig['system']['context']['save']();
var _0x299823=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x299823['addColorStop'](0x0,this['gradientColorStop1']),_0x299823['addColorStop'](0x1,this['gradientColorStop2']),ig['system']['context']['fillStyle']=_0x299823,ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['titleLoading']['draw'](0.5*ig['system']['width']-0.5*this['titleLoading']['width'],0.4*ig['system']['height']-0.5*this['titleLoading']['height']),ig['system']['context']['globalAlpha']=0.2,this['loadingBar']['draw'](0.5*ig['system']['width']-0.5*this['loadingBar']['width'],0.7*ig['system']['height']-0.5*this['loadingBar']['height']),ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['rect'](0.5*ig['system']['width']-0.5*this['loadingBar']['width'],0.7*ig['system']['height']-0.5*this['loadingBar']['height'],this['loadingBar']['width']*this['_drawStatus'],this['loadingBar']['height']),ig['system']['context']['clip'](),this['loadingBar']['draw'](0.5*ig['system']['width']-0.5*this['loadingBar']['width'],0.7*ig['system']['height']-0.5*this['loadingBar']['height']),ig['system']['context']['restore'](),this['drawVersion']();

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x1f9890=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x1f9890['save'](),_0x1f9890['textBaseline']='bottom',_0x1f9890['textAlign']='left',_0x1f9890['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x1f9890['fillStyle']=fillStyle||'#ffffff',_0x1f9890['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x1f9890['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x404b14){
for(var _0x34fa68=0x0;
_0x34fa68<this['length'];
++_0x34fa68)if(this[_0x34fa68]===_0x404b14)return _0x34fa68;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x3a65d0=[],_0xbf5d93=0x0;
_0xbf5d93<this['tweens']['length'];
_0xbf5d93++)this['tweens'][_0xbf5d93]['update'](),this['tweens'][_0xbf5d93]['complete']||_0x3a65d0['push'](this['tweens'][_0xbf5d93]);
this['tweens']=_0x3a65d0;

}
},ig['Entity']['prototype']['tween']=function(_0x95baa9,_0x3759b7,_0x1ccda3){
return _0x95baa9=new ig['Tween'](this,_0x95baa9,_0x3759b7,_0x1ccda3),this['tweens']['push'](_0x95baa9),_0x95baa9;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x54f65c=0x0;
_0x54f65c<this['tweens']['length'];
_0x54f65c++)this['tweens'][_0x54f65c]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x5a5e70=0x0;
_0x5a5e70<this['tweens']['length'];
_0x5a5e70++)this['tweens'][_0x5a5e70]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x4c965e){
for(var _0x5bce17=0x0;
_0x5bce17<this['tweens']['length'];
_0x5bce17++)this['tweens'][_0x5bce17]['stop'](_0x4c965e);

},ig['Tween']=function(_0x3dee9c,_0x2c9e4e,_0x4ec2ee,_0x2e45b2){
var _0x3bb4fb={

},_0x1c973c={

},_0x1f6347={

},_0x1ed61e=0x0,_0x3d176e=!0x1,_0x3a44fb=!0x1,_0x162f43=!0x1;
this['duration']=_0x4ec2ee,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x2e45b2),this['loopNum']=this['loopCount'],this['chain']=function(_0x38fde9){
_0x162f43=_0x38fde9;

},this['initEnd']=function(_0xa1854e,_0x5654d9,_0x5bcc20){
if('object'!==typeof _0x5654d9[_0xa1854e])_0x5bcc20[_0xa1854e]=_0x5654d9[_0xa1854e];
else{
for(subprop in _0x5654d9[_0xa1854e])_0x5bcc20[_0xa1854e]||(_0x5bcc20[_0xa1854e]={

}),this['initEnd'](subprop,_0x5654d9[_0xa1854e],_0x5bcc20[_0xa1854e]);

}
},this['initStart']=function(_0x23e39e,_0x22428e,_0x3f65fe,_0x33bbbc){
if('object'!==typeof _0x3f65fe[_0x23e39e])'undefined'!==typeof _0x22428e[_0x23e39e]&&(_0x33bbbc[_0x23e39e]=_0x3f65fe[_0x23e39e]);
else{
for(subprop in _0x3f65fe[_0x23e39e])_0x33bbbc[_0x23e39e]||(_0x33bbbc[_0x23e39e]={

}),'undefined'!==typeof _0x22428e[_0x23e39e]&&this['initStart'](subprop,_0x22428e[_0x23e39e],_0x3f65fe[_0x23e39e],_0x33bbbc[_0x23e39e]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x1ed61e=0x0,-0x1==_0x3dee9c['tweens']['indexOf'](this)&&_0x3dee9c['tweens']['push'](this),_0x3a44fb=!0x0,_0x3d176e=new ig['Timer']();
for(var _0x31823b in _0x2c9e4e)this['initEnd'](_0x31823b,_0x2c9e4e,_0x1c973c);
for(_0x31823b in _0x1c973c)this['initStart'](_0x31823b,_0x1c973c,_0x3dee9c,_0x3bb4fb),this['initDelta'](_0x31823b,_0x1f6347,_0x3dee9c,_0x1c973c);

},this['initDelta']=function(_0x30caee,_0x5434ff,_0x592908,_0x217b4e){
if('object'!==typeof _0x217b4e[_0x30caee])_0x5434ff[_0x30caee]=_0x217b4e[_0x30caee]-_0x592908[_0x30caee];
else{
for(subprop in _0x217b4e[_0x30caee])_0x5434ff[_0x30caee]||(_0x5434ff[_0x30caee]={

}),this['initDelta'](subprop,_0x5434ff[_0x30caee],_0x592908[_0x30caee],_0x217b4e[_0x30caee]);

}
},this['propUpdate']=function(_0x41cbd8,_0x309b5e,_0x50baa5,_0x2ed032,_0x4f1fd6){
if('object'!==typeof _0x50baa5[_0x41cbd8])_0x309b5e[_0x41cbd8]='undefined'!=typeof _0x50baa5[_0x41cbd8]?_0x50baa5[_0x41cbd8]+_0x2ed032[_0x41cbd8]*_0x4f1fd6:_0x309b5e[_0x41cbd8];
else{
for(subprop in _0x50baa5[_0x41cbd8])this['propUpdate'](subprop,_0x309b5e[_0x41cbd8],_0x50baa5[_0x41cbd8],_0x2ed032[_0x41cbd8],_0x4f1fd6);

}
},this['propSet']=function(_0x489783,_0x57a29b,_0xcaf157){
if('object'!==typeof _0x57a29b[_0x489783])_0xcaf157[_0x489783]=_0x57a29b[_0x489783];
else{
for(subprop in _0x57a29b[_0x489783])_0xcaf157[_0x489783]||(_0xcaf157[_0x489783]={

}),this['propSet'](subprop,_0x57a29b[_0x489783],_0xcaf157[_0x489783]);

}
},this['update']=function(){
if(!_0x3a44fb)return!0x1;
if(this['delay']){
if(_0x3d176e['delta']()<this['delay'])return;
this['delay']=0x0,_0x3d176e['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x583809=(_0x3d176e['delta']()+_0x1ed61e)/this['duration'],_0x583809=0x1<_0x583809?0x1:_0x583809,_0x33b7ce=this['easing'](_0x583809);
for(property in _0x1f6347)this['propUpdate'](property,_0x3dee9c,_0x3bb4fb,_0x1f6347,_0x33b7ce);
if(0x1<=_0x583809){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x162f43&&_0x162f43['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x3bb4fb)this['propSet'](property,_0x3bb4fb,_0x3dee9c);
_0x1ed61e=0x0,_0x3d176e['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x583809={

},_0x33b7ce={

},ig['merge'](_0x583809,_0x1c973c),ig['merge'](_0x33b7ce,_0x3bb4fb),ig['merge'](_0x3bb4fb,_0x583809),ig['merge'](_0x1c973c,_0x33b7ce);
for(property in _0x1c973c)this['initDelta'](property,_0x1f6347,_0x3dee9c,_0x1c973c);
_0x1ed61e=0x0,_0x3d176e['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x3d176e&&_0x3d176e['delta']&&(_0x1ed61e+=_0x3d176e['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x3d176e&&_0x3d176e['reset']&&_0x3d176e['reset']();

},this['stop']=function(_0x287921){
_0x287921&&(this['loop']=this['complete']=this['paused']=!0x1,_0x1ed61e+=_0x4ec2ee,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x1d78a2){
return _0x1d78a2;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x12301c){
return _0x12301c*_0x12301c;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x39d158){
return-_0x39d158*(_0x39d158-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x2d4c69){
return 0x1>(_0x2d4c69*=0x2)?0.5*_0x2d4c69*_0x2d4c69:-0.5*(--_0x2d4c69*(_0x2d4c69-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x229cbe){
return _0x229cbe*_0x229cbe*_0x229cbe;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x58ea1a){
return--_0x58ea1a*_0x58ea1a*_0x58ea1a+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x5803a5){
return 0x1>(_0x5803a5*=0x2)?0.5*_0x5803a5*_0x5803a5*_0x5803a5:0.5*((_0x5803a5-=0x2)*_0x5803a5*_0x5803a5+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x2f8347){
return _0x2f8347*_0x2f8347*_0x2f8347*_0x2f8347;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x1a126b){
return-(--_0x1a126b*_0x1a126b*_0x1a126b*_0x1a126b-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x5a0b0d){
return 0x1>(_0x5a0b0d*=0x2)?0.5*_0x5a0b0d*_0x5a0b0d*_0x5a0b0d*_0x5a0b0d:-0.5*((_0x5a0b0d-=0x2)*_0x5a0b0d*_0x5a0b0d*_0x5a0b0d-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x198190){
return _0x198190*_0x198190*_0x198190*_0x198190*_0x198190;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x3e7aff){
return(_0x3e7aff-=0x1)*_0x3e7aff*_0x3e7aff*_0x3e7aff*_0x3e7aff+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x41bd4e){
return 0x1>(_0x41bd4e*=0x2)?0.5*_0x41bd4e*_0x41bd4e*_0x41bd4e*_0x41bd4e*_0x41bd4e:0.5*((_0x41bd4e-=0x2)*_0x41bd4e*_0x41bd4e*_0x41bd4e*_0x41bd4e+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x458826){
return-Math['cos'](_0x458826*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x51b92b){
return Math['sin'](_0x51b92b*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x5cb99d){
return-0.5*(Math['cos'](Math['PI']*_0x5cb99d)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0xfc5713){
return 0x0==_0xfc5713?0x0:Math['pow'](0x2,0xa*(_0xfc5713-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x220056){
return 0x1==_0x220056?0x1:-Math['pow'](0x2,-0xa*_0x220056)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x15d041){
return 0x0==_0x15d041?0x0:0x1==_0x15d041?0x1:0x1>(_0x15d041*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x15d041-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x15d041-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0xe12500){
return-(Math['sqrt'](0x1-_0xe12500*_0xe12500)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x4877df){
return Math['sqrt'](0x1- --_0x4877df*_0x4877df);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x58d547){
return 0x1>(_0x58d547/=0.5)?-0.5*(Math['sqrt'](0x1-_0x58d547*_0x58d547)-0x1):0.5*(Math['sqrt'](0x1-(_0x58d547-=0x2)*_0x58d547)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x36e4cb){
var _0x3838e4,_0x3bac5d=0.1,_0x544590=0.4;
if(0x0==_0x36e4cb)return 0x0;
if(0x1==_0x36e4cb)return 0x1;
return _0x544590||(_0x544590=0.3),!_0x3bac5d||0x1>_0x3bac5d?(_0x3bac5d=0x1,_0x3838e4=_0x544590/0x4):_0x3838e4=_0x544590/(0x2*Math['PI'])*Math['asin'](0x1/_0x3bac5d),-(_0x3bac5d*Math['pow'](0x2,0xa*(_0x36e4cb-=0x1))*Math['sin'](0x2*(_0x36e4cb-_0x3838e4)*Math['PI']/_0x544590));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x216f95){
var _0x1a5fb1,_0x4585c7=0.1,_0x1d5d9e=0.4;
if(0x0==_0x216f95)return 0x0;
if(0x1==_0x216f95)return 0x1;
return _0x1d5d9e||(_0x1d5d9e=0.3),!_0x4585c7||0x1>_0x4585c7?(_0x4585c7=0x1,_0x1a5fb1=_0x1d5d9e/0x4):_0x1a5fb1=_0x1d5d9e/(0x2*Math['PI'])*Math['asin'](0x1/_0x4585c7),_0x4585c7*Math['pow'](0x2,-0xa*_0x216f95)*Math['sin'](0x2*(_0x216f95-_0x1a5fb1)*Math['PI']/_0x1d5d9e)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x43d6ee){
var _0x2df1cc,_0x2b00fd=0.1,_0x1c8261=0.4;
if(0x0==_0x43d6ee)return 0x0;
if(0x1==_0x43d6ee)return 0x1;
return _0x1c8261||(_0x1c8261=0.3),!_0x2b00fd||0x1>_0x2b00fd?(_0x2b00fd=0x1,_0x2df1cc=_0x1c8261/0x4):_0x2df1cc=_0x1c8261/(0x2*Math['PI'])*Math['asin'](0x1/_0x2b00fd),0x1>(_0x43d6ee*=0x2)?-0.5*_0x2b00fd*Math['pow'](0x2,0xa*(_0x43d6ee-=0x1))*Math['sin'](0x2*(_0x43d6ee-_0x2df1cc)*Math['PI']/_0x1c8261):0.5*_0x2b00fd*Math['pow'](0x2,-0xa*(_0x43d6ee-=0x1))*Math['sin'](0x2*(_0x43d6ee-_0x2df1cc)*Math['PI']/_0x1c8261)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x41f7b4){
return _0x41f7b4*_0x41f7b4*(2.70158*_0x41f7b4-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x30538f){
return(_0x30538f-=0x1)*_0x30538f*(2.70158*_0x30538f+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x5b9ac0){
return 0x1>(_0x5b9ac0*=0x2)?0.5*_0x5b9ac0*_0x5b9ac0*(3.5949095*_0x5b9ac0-2.5949095):0.5*((_0x5b9ac0-=0x2)*_0x5b9ac0*(3.5949095*_0x5b9ac0+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x5c5b94){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x5c5b94);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x161f34){
return(_0x161f34/=0x1)<0x1/2.75?7.5625*_0x161f34*_0x161f34:_0x161f34<0x2/2.75?7.5625*(_0x161f34-=1.5/2.75)*_0x161f34+0.75:_0x161f34<2.5/2.75?7.5625*(_0x161f34-=2.25/2.75)*_0x161f34+0.9375:7.5625*(_0x161f34-=2.625/2.75)*_0x161f34+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x5deed5){
return 0.5>_0x5deed5?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x5deed5):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x5deed5-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x25e02a,_0x7838dd){
var _0x47bb9d=_0x25e02a['length']-0x1,_0x5864bd=_0x47bb9d*_0x7838dd,_0x187f77=Math['floor'](_0x5864bd),_0x5c6ff7=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x7838dd?_0x5c6ff7(_0x25e02a[0x0],_0x25e02a[0x1],_0x5864bd):0x1<_0x7838dd?_0x5c6ff7(_0x25e02a[_0x47bb9d],_0x25e02a[_0x47bb9d-0x1],_0x47bb9d-_0x5864bd):_0x5c6ff7(_0x25e02a[_0x187f77],_0x25e02a[_0x187f77+0x1>_0x47bb9d?_0x47bb9d:_0x187f77+0x1],_0x5864bd-_0x187f77);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0xe152ba){
this['standing']=!0x1,_0xe152ba['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0xe152ba['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0xe152ba['collision']['slope']){
var _0x26e055=_0xe152ba['collision']['slope'];
if(0x0<this['bounciness']){
var _0x26e3a5=this['vel']['x']*_0x26e055['nx']+this['vel']['y']*_0x26e055['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x26e055['nx']*_0x26e3a5)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x26e055['ny']*_0x26e3a5)*this['bounciness'];

}else _0x26e3a5=(this['vel']['x']*_0x26e055['x']+this['vel']['y']*_0x26e055['y'])/(_0x26e055['x']*_0x26e055['x']+_0x26e055['y']*_0x26e055['y']),this['vel']['x']=_0x26e055['x']*_0x26e3a5,this['vel']['y']=_0x26e055['y']*_0x26e3a5,_0x26e055=Math['atan2'](_0x26e055['x'],_0x26e055['y']),_0x26e055>this['slopeStanding']['min']&&_0x26e055<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0xe152ba['pos']['x'],this['pos']['y']=_0xe152ba['pos']['y'];

},'update':function(){
this['parent'](),null!==this['clickableLayer']&&'undefined'!==typeof this['clickableLayer']&&null!==this['clickableLayer']['update']&&'function'===typeof this['clickableLayer']['update']&&this['clickableLayer']['update'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x3532c1){
for(var _0x1fe4c5=0x0;
_0x1fe4c5<this['length'];
++_0x1fe4c5)if(this[_0x1fe4c5]===_0x3532c1)return _0x1fe4c5;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0xee74da){
this['_tweens']['push'](_0xee74da);

},'remove':function(_0x1ed44c){
_0x1ed44c=this['_tweens']['indexOf'](_0x1ed44c),-0x1!==_0x1ed44c&&this['_tweens']['splice'](_0x1ed44c,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x511a4b=0x0,_0x5a256f=null;
_0x511a4b<this['_tweens']['length'];
)_0x5a256f=this['_tweens'][_0x511a4b],_0x5a256f['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x5a256f),_0x5a256f['pause']()),_0x511a4b++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x53d441=0x0;
_0x53d441<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x53d441]['resume'](),_0x53d441++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x60ce7b,_0x1f09c4){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x2ca616=0x0;
for(_0x60ce7b=void 0x0!==_0x60ce7b?_0x60ce7b:ig['game']['tweens']['now']();
_0x2ca616<this['_tweens']['length'];
)this['_tweens'][_0x2ca616]['update'](_0x60ce7b)||_0x1f09c4?_0x2ca616++:this['_tweens']['splice'](_0x2ca616,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x5a005b){
this['_object']=_0x5a005b;

},'to':function(_0x2866d5,_0x23559c){
return this['_valuesEnd']=_0x2866d5,void 0x0!==_0x23559c&&(this['_duration']=_0x23559c),this;

},'start':function(_0x492b9b){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x492b9b?_0x492b9b:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x43a379 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x43a379]instanceof Array){
if(0x0===this['_valuesEnd'][_0x43a379]['length'])continue;
this['_valuesEnd'][_0x43a379]=[this['_object'][_0x43a379]]['concat'](this['_valuesEnd'][_0x43a379]);

}void 0x0!==this['_object'][_0x43a379]&&(this['_valuesStart'][_0x43a379]=this['_object'][_0x43a379],!0x1===this['_valuesStart'][_0x43a379]instanceof Array&&(this['_valuesStart'][_0x43a379]*=0x1),this['_valuesStartRepeat'][_0x43a379]=this['_valuesStart'][_0x43a379]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x472416=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x472416,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x15f978=0x0,_0x324ef1=this['_chainedTweens']['length'];
_0x15f978<_0x324ef1;
_0x15f978++)this['_chainedTweens'][_0x15f978]['stop']();

},'delay':function(_0x152028){
return this['_delayTime']=_0x152028,this;

},'repeat':function(_0x1bd08f){
return this['_repeat']=_0x1bd08f,this;

},'repeatDelay':function(_0x3ed1b9){
return this['_repeatDelayTime']=_0x3ed1b9,this;

},'yoyo':function(_0x9a5007){
return this['_yoyo']=_0x9a5007,this;

},'easing':function(_0x4a3343){
return this['_easingFunction']=_0x4a3343,this;

},'interpolation':function(_0x4e45bc){
return this['_interpolationFunction']=_0x4e45bc,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x58f32b){
return this['_onStartCallback']=_0x58f32b,this;

},'onUpdate':function(_0x5ebc26){
return this['_onUpdateCallback']=_0x5ebc26,this;

},'onComplete':function(_0x25bf0a){
return this['_onCompleteCallback']=_0x25bf0a,this;

},'onStop':function(_0x1a4163){
return this['_onStopCallback']=_0x1a4163,this;

},'onPause':function(_0x33607a){
return this['_onPauseCallback']=_0x33607a,this;

},'onResume':function(_0x59444c){
return this['_onResumeCallback']=_0x59444c,this;

},'update':function(_0x1b65fd){
var _0x3a85dd,_0x321f49,_0x46d87f;
if(_0x1b65fd<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x321f49=(_0x1b65fd-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x321f49=0x1<_0x321f49?0x1:_0x321f49,_0x46d87f=this['_easingFunction'](_0x321f49);
for(_0x3a85dd in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x3a85dd]){
var _0xc4d98=this['_valuesStart'][_0x3a85dd]||0x0,_0x4a0932=this['_valuesEnd'][_0x3a85dd];
_0x4a0932 instanceof Array?this['_object'][_0x3a85dd]=this['_interpolationFunction'](_0x4a0932,_0x46d87f):('string'===typeof _0x4a0932&&(_0x4a0932='+'===_0x4a0932['charAt'](0x0)||'-'===_0x4a0932['charAt'](0x0)?_0xc4d98+parseFloat(_0x4a0932):parseFloat(_0x4a0932)),'number'===typeof _0x4a0932&&(this['_object'][_0x3a85dd]=_0xc4d98+(_0x4a0932-_0xc4d98)*_0x46d87f));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x46d87f);
if(0x1===_0x321f49){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x3a85dd in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x3a85dd]&&(this['_valuesStartRepeat'][_0x3a85dd]=_valuesStartRepeat[_0x3a85dd]+parseFloat(_valuesEnd[_0x3a85dd])),this['_yoyo']&&(_0x321f49=this['_valuesStartRepeat'][_0x3a85dd],this['_valuesStartRepeat'][_0x3a85dd]=this['_valuesEnd'][_0x3a85dd],this['_valuesEnd'][_0x3a85dd]=_0x321f49),this['_valuesStart'][_0x3a85dd]=this['_valuesStartRepeat'][_0x3a85dd];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x1b65fd+this['_repeatDelayTime']:_0x1b65fd+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x1b65fd=0x0;
for(_0x3a85dd=this['_chainedTweens']['length'];
_0x1b65fd<_0x3a85dd;
_0x1b65fd++)this['_chainedTweens'][_0x1b65fd]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x3e0909=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x3c3840,_0x167139){
var _0xb49a81=_0x3c3840['length']-0x1,_0x275a37=_0xb49a81*_0x167139,_0x2a6b38=Math['floor'](_0x275a37),_0x1bc1e7=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x167139?_0x1bc1e7(_0x3c3840[0x0],_0x3c3840[0x1],_0x275a37):0x1<_0x167139?_0x1bc1e7(_0x3c3840[_0xb49a81],_0x3c3840[_0xb49a81-0x1],_0xb49a81-_0x275a37):_0x1bc1e7(_0x3c3840[_0x2a6b38],_0x3c3840[_0x2a6b38+0x1>_0xb49a81?_0xb49a81:_0x2a6b38+0x1],_0x275a37-_0x2a6b38);

},'Bezier':function(_0x57774c,_0x4ae5c4){
for(var _0xa67317=0x0,_0x1c3006=_0x57774c['length']-0x1,_0x494e9e=Math['pow'],_0x5de9ab=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x48dbce=0x0;
_0x48dbce<=_0x1c3006;
_0x48dbce++)_0xa67317+=_0x494e9e(0x1-_0x4ae5c4,_0x1c3006-_0x48dbce)*_0x494e9e(_0x4ae5c4,_0x48dbce)*_0x57774c[_0x48dbce]*_0x5de9ab(_0x1c3006,_0x48dbce);
return _0xa67317;

},'CatmullRom':function(_0x178699,_0xcc58d8){
var _0x489e0e=_0x178699['length']-0x1,_0x141bf0=_0x489e0e*_0xcc58d8,_0x22b188=Math['floor'](_0x141bf0),_0x10c81b=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x178699[0x0]===_0x178699[_0x489e0e]?(0x0>_0xcc58d8&&(_0x22b188=Math['floor'](_0x141bf0=_0x489e0e*(0x1+_0xcc58d8))),_0x10c81b(_0x178699[(_0x22b188-0x1+_0x489e0e)%_0x489e0e],_0x178699[_0x22b188],_0x178699[(_0x22b188+0x1)%_0x489e0e],_0x178699[(_0x22b188+0x2)%_0x489e0e],_0x141bf0-_0x22b188)):0x0>_0xcc58d8?_0x178699[0x0]-(_0x10c81b(_0x178699[0x0],_0x178699[0x0],_0x178699[0x1],_0x178699[0x1],-_0x141bf0)-_0x178699[0x0]):0x1<_0xcc58d8?_0x178699[_0x489e0e]-(_0x10c81b(_0x178699[_0x489e0e],_0x178699[_0x489e0e],_0x178699[_0x489e0e-0x1],_0x178699[_0x489e0e-0x1],_0x141bf0-_0x489e0e)-_0x178699[_0x489e0e]):_0x10c81b(_0x178699[_0x22b188?_0x22b188-0x1:0x0],_0x178699[_0x22b188],_0x178699[_0x489e0e<_0x22b188+0x1?_0x489e0e:_0x22b188+0x1],_0x178699[_0x489e0e<_0x22b188+0x2?_0x489e0e:_0x22b188+0x2],_0x141bf0-_0x22b188);

},'Utils':{
'Linear':function(_0x54a0ac,_0x42a583,_0x1adbad){
return(_0x42a583-_0x54a0ac)*_0x1adbad+_0x54a0ac;

},'Bernstein':function(_0x4b7680,_0x14494e){
var _0x15a9c8=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x15a9c8(_0x4b7680)/_0x15a9c8(_0x14494e)/_0x15a9c8(_0x4b7680-_0x14494e);

},'Factorial':function(_0x5014c6){
var _0x192c1d=0x1;
if(_0x3e0909[_0x5014c6])return _0x3e0909[_0x5014c6];
for(var _0x944903=_0x5014c6;
0x1<_0x944903;
_0x944903--)_0x192c1d*=_0x944903;
return _0x3e0909[_0x5014c6]=_0x192c1d;

},'CatmullRom':function(_0x3a2e36,_0x35305c,_0x42c891,_0x53ef4b,_0x2f5c72){
_0x3a2e36=0.5*(_0x42c891-_0x3a2e36),_0x53ef4b=0.5*(_0x53ef4b-_0x35305c);
var _0x5a3c4a=_0x2f5c72*_0x2f5c72;
return(0x2*_0x35305c-0x2*_0x42c891+_0x3a2e36+_0x53ef4b)*_0x2f5c72*_0x5a3c4a+(-0x3*_0x35305c+0x3*_0x42c891-0x2*_0x3a2e36-_0x53ef4b)*_0x5a3c4a+_0x3a2e36*_0x2f5c72+_0x35305c;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x153db4=getQueryVariable('webview');
if(_0x153db4)switch(_0x153db4){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x153db4=getQueryVariable('debug'))switch(_0x153db4){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x345e08,_0x1ef1b8){
this['game']=_0x345e08,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x1ef1b8);

},'loadLevel':function(_0x2e9b73){
for(var _0x764484 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x508f03=ig['domHandler']['getElementById']('#'+_0x764484);
ig['domHandler']['hide'](_0x508f03);

}return this['currentLevel']=_0x2e9b73,this['game']['loadLevel'](this['levels'][_0x2e9b73]),!0x0;

},'loadLevelWithoutEntities':function(_0x5f2679){
return this['currentLevel']=_0x5f2679,this['game']['loadLevelWithoutEntities'](this['levels'][_0x5f2679]),!0x0;

},'append':function(_0x2d2517){
return newLevels=[],'object'===typeof _0x2d2517?(_0x2d2517['constructor']===[]['constructor']?newLevels=_0x2d2517:newLevels[0x0]=_0x2d2517,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x8a1a0b){
var _0x449c86=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x8a1a0b&&(_0x449c86=i);
return 0x0<=_0x449c86?this['loadLevel'](_0x449c86):!0x1;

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

},'isSet':function(_0x56d1c3){
return null!==this['get'](_0x56d1c3);

},'initUnset':function(_0x499096,_0x537e28){
null===this['get'](_0x499096)&&this['set'](_0x499096,_0x537e28);

},'get':function(_0x5d6cb4){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x5d6cb4));

}catch(_0x556b65){
return window['localStorage']['getItem'](_0x5d6cb4);

}
},'getInt':function(_0x59b3dc){
return~~this['get'](_0x59b3dc);

},'getFloat':function(_0x502314){
return parseFloat(this['get'](_0x502314));

},'getBool':function(_0x34c677){
return!!this['get'](_0x34c677);

},'key':function(_0x59754a){
return this['isCapable']()?window['localStorage']['key'](_0x59754a):null;

},'set':function(_0x29baaa,_0x1f026d){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x29baaa,JSON['stringify'](_0x1f026d));

}catch(_0x38403a){
console['log'](_0x38403a);

}
},'setHighest':function(_0x162933,_0x3a834a){
_0x3a834a>this['getFloat'](_0x162933)&&this['set'](_0x162933,_0x3a834a);

},'remove':function(_0x515668){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x515668);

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
ig['Fullscreen']['isFullscreen']()?ig['Fullscreen']['exitFullscreen']():ig['Fullscreen']['requestFullscreen'](),ig['sizeHandler']['orientationDelayHandler']();
if(ig&&ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x147824){

}
},'requestFullscreen':function(){
var _0x411878=document['documentElement'];
_0x411878['requestFullscreen']?_0x411878['requestFullscreen']():_0x411878['webkitRequestFullscreen']?_0x411878['webkitRequestFullscreen']():_0x411878['mozRequestFullScreen']?_0x411878['mozRequestFullScreen']():_0x411878['msRequestFullscreen']?_0x411878['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x44f0e4){
var _0x51819d=ig['Fullscreen']['divs'],_0x3d2a60;
for(_0x3d2a60 in _0x51819d)_0x51819d=ig['domHandler']['getElementById']('#'+_0x3d2a60),ig['domHandler']['hide'](_0x51819d);
return this['parent'](_0x44f0e4);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x384517=ig['Fullscreen']['divs'],_0x326d24;
for(_0x326d24 in _0x384517){
var _0x519200=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x139b98=ig['domHandler']['getElementById']('#'+_0x326d24),_0x339b8a=_0x384517[_0x326d24]['entity_pos_x'],_0x585158=_0x384517[_0x326d24]['entity_pos_y'],_0x5b4ec1=_0x384517[_0x326d24]['width'],_0x3f0c6b=_0x384517[_0x326d24]['height'],_0x4ab7bc=ig['domHandler']['getElementById']('#canvas'),_0x2bfeeb=ig['domHandler']['getOffsets'](_0x4ab7bc);
ig['ua']['mobile']?(_0x4ab7bc=_0x2bfeeb['left'],_0x2bfeeb=_0x2bfeeb['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x339b8a=Math['floor'](_0x4ab7bc+_0x339b8a*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x585158=Math['floor'](_0x2bfeeb+_0x585158*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x5b4ec1=Math['floor'](_0x5b4ec1*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3f0c6b=Math['floor'](_0x3f0c6b*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x339b8a=Math['floor'](_0x339b8a*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x585158=Math['floor'](_0x585158*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x5b4ec1=Math['floor'](_0x5b4ec1*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3f0c6b=Math['floor'](_0x3f0c6b*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x4ab7bc=_0x2bfeeb['left'],_0x2bfeeb=_0x2bfeeb['top'],_0x339b8a=Math['floor'](_0x4ab7bc+_0x339b8a*_0x519200)+'px',_0x585158=Math['floor'](_0x2bfeeb+_0x585158*_0x519200)+'px',_0x5b4ec1=Math['floor'](_0x5b4ec1*_0x519200)+'px',_0x3f0c6b=Math['floor'](_0x3f0c6b*_0x519200)+'px'),ig['domHandler']['css'](_0x139b98,{
'float':'left','position':'absolute','left':_0x339b8a,'top':_0x585158,'width':_0x5b4ec1,'height':_0x3f0c6b,'z-index':0x3
}),_0x384517[_0x326d24]['font-size']&&ig['domHandler']['css'](_0x139b98,{
'font-size':_0x384517[_0x326d24]['font-size']*_0x519200+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0xb3d549,_0x2ae124,_0x1f3b68){
this['parent'](_0xb3d549,_0x2ae124,_0x1f3b68),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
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
var _0x294ba4=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x294ba4?(ig['domHandler']['show'](_0x294ba4),ig['domHandler']['attr'](_0x294ba4,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x5cc262,_0x524aea){
_0x5cc262=this['pos']['x'],_0x524aea=this['pos']['y'];
if(this['isReady']&&!(this['prevPos']['x']===_0x5cc262&&this['prevPos']['y']===_0x524aea)){
ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'];
var _0x22dbd8=ig['domHandler']['getElementById']('#'+this['identifier']);
this['updateCSS'](_0x22dbd8),this['prevPos']['x']=_0x5cc262,this['prevPos']['y']=_0x524aea;

}
},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x59a100=this['identifier'],_0x14247b=this['invisImagePath'],_0x5d1bd3=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x5d1bd3,'id',_0x59a100),ig['domHandler']['attr'](_0x5d1bd3,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x4ce89a=ig['domHandler']['create']('a'),_0x40a390=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x40a390,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x40a390,'src',_0x14247b),ig['domHandler']['addEvent'](_0x5d1bd3,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x4ce89a,_0x40a390),ig['domHandler']['appendChild'](_0x5d1bd3,_0x4ce89a),ig['domHandler']['appendToBody'](_0x5d1bd3),ig['Fullscreen']['divs'][_0x59a100]={

},ig['Fullscreen']['divs'][_0x59a100]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x59a100]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x59a100]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x59a100]['entity_pos_y']=this['pos']['y'],this['updateCSS'](_0x5d1bd3);

},'updateCSS':function(_0x55edab){
var _0xe06de9=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x1ac2fd=ig['domHandler']['getElementById']('#canvas'),_0x1ac2fd=ig['domHandler']['getOffsets'](_0x1ac2fd),_0x149116=_0x1ac2fd['left'],_0x4c8c8f=_0x1ac2fd['top'];
console['log'](_0x1ac2fd['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x1ac2fd=Math['floor'](_0x149116+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4c8c8f=Math['floor'](_0x4c8c8f+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x149116=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xe06de9=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x1ac2fd=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4c8c8f=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x149116=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xe06de9=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x1ac2fd=ig['domHandler']['getElementById']('#canvas'),_0x1ac2fd=ig['domHandler']['getOffsets'](_0x1ac2fd),_0x149116=_0x1ac2fd['left'],_0x4c8c8f=_0x1ac2fd['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x1ac2fd=Math['floor'](_0x149116+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4c8c8f=Math['floor'](_0x4c8c8f+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x149116=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xe06de9=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x1ac2fd=Math['floor'](_0x149116+this['pos']['x']*_0xe06de9)+'px',_0x4c8c8f=Math['floor'](_0x4c8c8f+this['pos']['y']*_0xe06de9)+'px',_0x149116=Math['floor'](this['size']['x']*_0xe06de9)+'px',_0xe06de9=Math['floor'](this['size']['y']*_0xe06de9)+'px');
ig['domHandler']['css'](_0x55edab,{
'float':'left','position':'absolute','left':_0x1ac2fd,'top':_0x4c8c8f,'width':_0x149116,'height':_0xe06de9,'z-index':0x3
});

}
});

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x3a332d,_0x572290,_0x23281f){
switch(_0x23281f){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x3a332d,_0x572290);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x3a332d,_0x572290);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x3a332d,_0x572290);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x3a332d,_0x572290);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x3a332d,_0x572290);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x3a332d,_0x572290);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x3a332d,_0x572290);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x3a332d,_0x572290);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x3a332d,_0x572290);
default:return this['toAnchorDefault'](_0x3a332d,_0x572290);

}
},'toAnchorDefault':function(_0x5f5da8,_0x386a80){
return{
'x':_0x5f5da8+(this['width']-this['originalWidth'])/0x2,'y':_0x386a80+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x4a055a,_0x1cc9fe){
return{
'x':_0x4a055a+this['halfWidth'],'y':_0x1cc9fe+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0xa89245,_0xd3f930){
return{
'x':_0xa89245,'y':_0xd3f930+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x5b0ee0,_0x1458a8){
return{
'x':_0x5b0ee0+this['halfWidth'],'y':_0x1458a8
};

},'toAnchorRightMiddle':function(_0x1082b9,_0xddc723){
return{
'x':_0x1082b9+this['width'],'y':_0xddc723+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x3f4d86,_0x3b70d7){
return{
'x':_0x3f4d86+this['halfWidth'],'y':_0x3b70d7+this['height']
};

},'toAnchorTopLeft':function(_0x285666,_0x1a06e2){
return{
'x':_0x285666,'y':_0x1a06e2
};

},'toAnchorBottomLeft':function(_0x99412f,_0x3fd98e){
return{
'x':_0x99412f,'y':_0x3fd98e+this['height']
};

},'toAnchorTopRight':function(_0x3cdd97,_0x179904){
return{
'x':_0x3cdd97+this['width'],'y':_0x179904
};

},'toAnchorBottomRight':function(_0x3360e0,_0x5b209b){
return{
'x':_0x3360e0+this['width'],'y':_0x5b209b+this['height']
};

},'fromPos':function(){

},'fromPosDefault':function(){

},'fromPosCenterMiddle':function(){

},'fromPosLeftMiddle':function(){

},'fromPosTopCenter':function(){

},'fromPosRightMiddle':function(){

},'fromPosBottomCenter':function(){

},'fromPosTopLeft':function(){

},'fromPosBottomLeft':function(){

},'fromPosTopRight':function(){

},'fromPosBottomRight':function(){

},'drawScaledImage':function(_0x1bccbd,_0x155204,_0x258b2f,_0x3baf56,_0x3bc355,_0x20fbfb,_0x26be60){
_0x20fbfb||(_0x20fbfb=0x0),_0x26be60||(_0x26be60=0x0);
var _0x399f85=ig['system']['context'];
_0x399f85['save'](),_0x399f85['translate'](_0x155204,_0x258b2f),(0x1!=_0x3baf56||0x1!=_0x3bc355)&&_0x399f85['scale'](_0x3baf56,_0x3bc355),_0x1bccbd['draw'](-_0x1bccbd['width']*_0x20fbfb,-_0x1bccbd['height']*_0x26be60),_0x399f85['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
console['log']('Responsive\x20Plugin\x201.4'),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0x26166d=window['innerWidth'],_0x2b6715=window['innerHeight'],_0xc904f=_0x26166d/_0x2b6715,_0x52d23a=this['originalResolution']['x']/this['originalResolution']['y'],_0x4edc76=0x0,_0x567744=0x0;
this['windowSize']=new Vector2(_0x26166d,_0x2b6715),_0xc904f<_0x52d23a?(_0x4edc76=this['originalResolution']['x'],_0x567744=_0x4edc76/_0xc904f,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x567744/this['originalResolution']['y']):(_0x567744=this['originalResolution']['y'],_0x4edc76=_0x567744*_0xc904f,ig['responsive']['scaleX']=_0x4edc76/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0x26166d/_0x4edc76,_0x2b6715/_0x567744),this['desktop']['actualResolution']=new Vector2(_0x4edc76,_0x567744),this['mobile']['actualResolution']=new Vector2(_0x4edc76,_0x567744),this['desktop']['actualSize']=new Vector2(_0x26166d,_0x2b6715),this['mobile']['actualSize']=new Vector2(_0x26166d,_0x2b6715),ig['responsive']['width']=_0x4edc76,ig['responsive']['height']=_0x567744,ig['responsive']['halfWidth']=_0x4edc76/0x2,ig['responsive']['halfHeight']=_0x567744/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x593813=0x0;
_0x593813<this['coreDivsToResize']['length'];
_0x593813++){
var _0x3794e9=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x593813]),_0x15e3d6=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x579bb2=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x15e3d6&&(_0x15e3d6=0x0),0x0>_0x579bb2&&(_0x579bb2=0x0),ig['domHandler']['resizeOffset'](_0x3794e9,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x15e3d6,_0x579bb2);

}for(var _0x4dad45 in this['adsToResize'])_0x593813=ig['domHandler']['getElementById']('#'+_0x4dad45),_0x3794e9=ig['domHandler']['getElementById']('#'+_0x4dad45+'-Box'),_0x15e3d6=(window['innerWidth']-this['adsToResize'][_0x4dad45]['box-width'])/0x2+'px',_0x579bb2=(window['innerHeight']-this['adsToResize'][_0x4dad45]['box-height'])/0x2+'px',_0x593813&&ig['domHandler']['css'](_0x593813,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x3794e9&&ig['domHandler']['css'](_0x3794e9,{
'left':_0x15e3d6,'top':_0x579bb2
});
_0x593813=ig['domHandler']['getElementById']('#canvas'),_0x3794e9=ig['domHandler']['getOffsets'](_0x593813),_0x593813=_0x3794e9['left'],_0x3794e9=_0x3794e9['top'],_0x15e3d6=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x4dad45 in this['dynamicClickableEntityDivs'])_0x579bb2=ig['domHandler']['getElementById']('#'+_0x4dad45),ig['domHandler']['css'](_0x579bb2,{
'float':'left','position':'absolute','left':Math['floor'](_0x593813+this['dynamicClickableEntityDivs'][_0x4dad45]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x3794e9+this['dynamicClickableEntityDivs'][_0x4dad45]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x4dad45]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x4dad45]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x4dad45]['font-size']&&ig['domHandler']['css'](_0x579bb2,{
'font-size':this['dynamicClickableEntityDivs'][_0x4dad45]['font-size']*_0x15e3d6+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'isResizing':!0x1,'reorient':function(){
this['isResizing']=!0x0,ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize'](),('undefined'!==typeof BABYLON||window['BABYLON'])&&this['resizeBabylon']();
if(ig['game']){
if(ig['game']['onResizeScreen'])ig['game']['onResizeScreen']();
ig['game']['update'](),ig['game']['draw'](),this['isResizing']=!0x1;

}
},'resizeBabylon':function(){
var _0x3bafb1=window['innerWidth'],_0x6a4779=window['innerHeight'],_0x3b3089=_0x3bafb1/_0x6a4779,_0x3d548f=ig['responsive']['originalWidth'],_0x1bdfa3=ig['responsive']['originalHeight'],_0x12192f=_0x3d548f/_0x1bdfa3,_0x181910=Math['max'](_0x3d548f,_0x1bdfa3);
ig['ua']['mobile']&&(_0x181910=0x280),minSize=Math['min'](_0x3d548f,_0x1bdfa3),_0x3b3089>_0x12192f?(_0x6a4779>_0x1bdfa3&&(_0x6a4779=_0x1bdfa3),_0x3bafb1=Math['floor'](window['innerWidth']/window['innerHeight']*_0x6a4779),_0x3bafb1>_0x181910&&(_0x3bafb1=_0x181910),_0x6a4779=Math['floor'](window['innerHeight']/window['innerWidth']*_0x3bafb1)):(_0x3bafb1>_0x3d548f&&(_0x3bafb1=_0x3d548f),_0x6a4779=Math['floor'](window['innerHeight']/window['innerWidth']*_0x3bafb1),_0x6a4779>_0x181910&&(_0x6a4779=_0x181910),_0x3bafb1=Math['floor'](window['innerWidth']/window['innerHeight']*_0x6a4779)),_0x3d548f=_0x3b3089=0x1,window['innerWidth']>_0x181910&&(_0x3b3089=window['innerWidth']/_0x181910),window['innerHeight']>_0x181910&&(_0x3d548f=window['innerHeight']/_0x181910),wgl['system']['engine']['setSize'](_0x3bafb1,_0x6a4779),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x3b3089,_0x3d548f)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0x181910&&(ig['gameScene']['zoomFactor']=_0x181910/minSize),ig['wglW']=_0x3bafb1,ig['wglH']=_0x6a4779,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0x16c499,_0x27055a,_0x4fa2ca){
this['parent'](_0x16c499,_0x27055a,_0x4fa2ca),!this['anchorType']&&!_0x4fa2ca['anchorType']&&(this['anchorType']='none'),this['anchoredPositionX']=_0x16c499,this['anchoredPositionY']=_0x27055a;

},'setAnchoredPosition':function(_0x32e257,_0x1b68dc,_0x48dd66){
_0x48dd66||(_0x48dd66='default'),this['anchorType']=_0x48dd66,this['anchoredPositionX']=_0x32e257,this['anchoredPositionY']=_0x1b68dc;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x3307d8=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x3307d8['x'],this['pos']['y']=_0x3307d8['y'];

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x2f3c36,_0x49cc24,_0x9f9814){
this['parent'](_0x2f3c36,_0x49cc24,_0x9f9814),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x2f3c36=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x49cc24=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x2f3c36['chain'](_0x49cc24),_0x2f3c36['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x2f3074){
for(k in dynamicClickableEntityDivs)if(k==_0x2f3074)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x16b6df,_0x3e194c,_0x55156e){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x16b6df)?(ig['game']['showOverlay']([_0x16b6df]),$('#'+_0x16b6df)['find']('[href]')['attr']('href',_0x3e194c)):this['createClickableOutboundLayer'](_0x16b6df,_0x3e194c,'media/graphics/misc/invisible.png',_0x55156e));

},'createClickableOutboundLayer':function(_0x45637c,_0x271394,_0x529f9a,_0x156ba4){
var _0x31e24d=ig['$new']('div');
_0x31e24d['id']=_0x45637c,document['body']['appendChild'](_0x31e24d),_0x31e24d=$('#'+_0x31e24d['id']),_0x31e24d['css']('float','left'),_0x31e24d['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x5cba2b=window['innerHeight']/mobileHeight,_0x2c7877=window['innerWidth']/mobileWidth;
_0x31e24d['css']('left',this['pos']['x']*_0x2c7877),_0x31e24d['css']('top',this['pos']['y']*_0x5cba2b),_0x31e24d['css']('width',this['size']['x']*_0x2c7877),_0x31e24d['css']('height',this['size']['y']*_0x5cba2b);

}else _0x5cba2b=w/0x2-destW/0x2,_0x2c7877=h/0x2-destH/0x2,console['log'](_0x5cba2b,_0x2c7877),_0x31e24d['css']('left',_0x5cba2b+this['pos']['x']*multiplier),_0x31e24d['css']('top',_0x2c7877+this['pos']['y']*multiplier),_0x31e24d['css']('width',this['size']['x']*multiplier),_0x31e24d['css']('height',this['size']['y']*multiplier);
_0x156ba4?_0x31e24d['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x271394+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x529f9a+'\x27></a>'):_0x31e24d['html']('<a\x20href=\x27'+_0x271394+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x529f9a+'\x27></a>'),dynamicClickableEntityDivs[_0x45637c]={

},dynamicClickableEntityDivs[_0x45637c]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x45637c]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x45637c]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x45637c]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x1db56d,_0x2c7105,_0x59e173){
this['parent'](_0x1db56d,_0x2c7105,_0x59e173),!ig['global']['wm']&&!isNaN(_0x59e173['zIndex'])&&(this['zIndex']=_0x59e173['zIndex']),_0x1db56d=Math['floor'](0x100*Math['random']()),_0x2c7105=Math['floor'](0x100*Math['random']()),_0x59e173=Math['floor'](0x100*Math['random']()),this['fillColor']='rgba('+_0x1db56d+','+_0x59e173+','+_0x2c7105+',1)';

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
'version':'1.0.0','pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x2cafbf){
this['pos']=new Vector2(_0x2cafbf['pos']['x'],_0x2cafbf['pos']['y']),this['size']=new Vector2(_0x2cafbf['size']['x'],_0x2cafbf['size']['y']);
var _0x267842='more-games',_0x1ba74a='https://example.invalid',_0x1032c3=!0x1;
_0x2cafbf['div_layer_name']&&(_0x267842=_0x2cafbf['div_layer_name']),_0x2cafbf['link']&&(_0x1ba74a=_0x2cafbf['link']),_0x2cafbf['newWindow']&&(_0x1032c3=_0x2cafbf['newWindow']),this['createClickableLayer'](_0x267842,_0x1ba74a,_0x1032c3);

},'createClickableLayer':function(_0x105f83,_0xe44ee3,_0xca9226){
this['identifier']=_0x105f83;
var _0x164343=ig['domHandler']['getElementById']('#'+_0x105f83);
_0x164343?(ig['domHandler']['show'](_0x164343),ig['domHandler']['attr'](_0x164343,'href',_0xe44ee3)):this['createClickableOutboundLayer'](_0x105f83,_0xe44ee3,this['invisImagePath'],_0xca9226);

},'update':function(_0x5c6ad7,_0x506964,_0x557b93,_0x19f861){
this['pos']['x']===_0x5c6ad7&&this['pos']['y']===_0x506964&&this['size']['x']===_0x557b93&&this['size']['y']===_0x19f861||(this['pos']['x']=_0x5c6ad7,this['pos']['y']=_0x506964,this['size']['x']=_0x557b93,this['size']['y']=_0x19f861,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],_0x5c6ad7=ig['domHandler']['getElementById']('#'+this['identifier']),this['updateCSS'](_0x5c6ad7));

},'createClickableOutboundLayer':function(_0x356d60,_0x178183,_0x24a576,_0x205042){
var _0x4a228b=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x4a228b,'id',_0x356d60);
var _0x5e87cf=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x4a228b,'mousedown',function(_0x193982){
_0x193982['preventDefault']();

}),_0x205042?(ig['domHandler']['attr'](_0x5e87cf,'href',_0x178183),ig['domHandler']['attr'](_0x5e87cf,'target','_blank')):ig['domHandler']['attr'](_0x5e87cf,'href',_0x178183),_0x178183=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x178183,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x178183,'src',_0x24a576),ig['domHandler']['addEvent'](_0x4a228b,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x5e87cf,_0x178183),ig['domHandler']['appendChild'](_0x4a228b,_0x5e87cf),ig['domHandler']['appendToBody'](_0x4a228b),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x356d60]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x356d60]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x356d60]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x356d60]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x356d60]['entity_pos_y']=this['pos']['y'],this['updateCSS'](_0x4a228b);

},'updateCSS':function(_0x2570ef){
var _0x145b35=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x3c1304=ig['domHandler']['getElementById']('#canvas'),_0x767123=ig['domHandler']['getOffsets'](_0x3c1304),_0x3c1304=_0x767123['left'],_0x767123=_0x767123['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x3c1304=Math['floor'](_0x3c1304+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x767123=Math['floor'](_0x767123+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x33d448=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x145b35=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x3c1304=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x767123=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x33d448=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x145b35=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x3c1304=ig['domHandler']['getElementById']('#canvas'),_0x767123=ig['domHandler']['getOffsets'](_0x3c1304),_0x3c1304=_0x767123['left'],_0x767123=_0x767123['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x3c1304=Math['floor'](_0x3c1304+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x767123=Math['floor'](_0x767123+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x33d448=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x145b35=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x3c1304=Math['floor'](_0x3c1304+this['pos']['x']*_0x145b35)+'px',_0x767123=Math['floor'](_0x767123+this['pos']['y']*_0x145b35)+'px',_0x33d448=Math['floor'](this['size']['x']*_0x145b35)+'px',_0x145b35=Math['floor'](this['size']['y']*_0x145b35)+'px');
ig['domHandler']['css'](_0x2570ef,{
'float':'left','position':'absolute','left':_0x3c1304,'top':_0x767123,'width':_0x33d448,'height':_0x145b35,'z-index':0x3
});

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x10909f,_0xa32e7f,_0x11efdd){
this['parent'](_0x10909f,_0xa32e7f,_0x11efdd);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x11efdd&&_0x11efdd['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x11efdd['div_layer_name']?_0x11efdd['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x5aa610=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x5aa610);

},'hide':function(){
var _0x44cc56=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x44cc56);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x422181,_0x455481,_0x3f5836){
this['parent'](_0x422181,_0x455481,_0x3f5836);
if(_0x3f5836)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x422181=_0x3f5836['div_layer_name'],console['log']('settings.centralize:',_0x3f5836['centralize']),_0x3f5836['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x422181='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x422181,'centralize':centralize
});

}catch(_0x95266){
console['log'](_0x95266);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-generic')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButtonGeneric=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'layer':0x0,'isClicked':!0x1,'enabled':!0x0,'withText':!0x1,'isNotControls':!0x0,'isOver':!0x1,'responsive':!0x1,'anchor':'top-left','scale':{
'x':0x1,'y':0x1
},'offsetX':0x0,'offsetY':0x0,'alpha':0x1,'ignorePause':!0x0,'init':function(_0x244151,_0x4b4e94,_0x5cf8ad){
this['offsetY']=this['offsetX']=0x0,this['parent'](_0x244151,_0x4b4e94,_0x5cf8ad),this['pos']=new Vector2(_0x244151,_0x4b4e94),this['initPos']=this['pos']['clone'](),this['callback']=_0x5cf8ad['callback'],this['idleImage']=_0x5cf8ad['idleImage'],this['clickImage']=_0x5cf8ad['clickImage'],this['overlay']=_0x5cf8ad['overlay'],this['currentImage']=_0x5cf8ad['idleImage'],this['size']['x']=this['currentImage']['width'],this['size']['y']=this['currentImage']['height'],this['imageSize']={
'x':this['size']['x'],'y':this['size']['y']
},this['tweenEnabled']=this['overlayEnabled']=!0x1,this['layer']=ig['game']['currentLayer'],this['zIndex']=null==_0x5cf8ad['zIndex']?ig['game']['currentLayer']+0x3:_0x5cf8ad['zIndex'],this['updateButtonScaling'](this['scale']['x'],this['scale']['y']);

},'updateButtonScaling':function(_0x26d3ff,_0x10e12c){
this['scaleX0']!=_0x26d3ff&&(this['scaleX0']=_0x26d3ff,this['scaleY0']=_0x10e12c||_0x26d3ff,this['scaleX1']=0.9*this['scaleX0'],this['scaleY1']=0.9*this['scaleY0'],this['scaleX2']=1.04*this['scaleX0'],this['scaleY2']=1.04*this['scaleY0'],this['scaleX3']=1.1*this['scaleX0'],this['scaleY3']=1.1*this['scaleY0'],this['scale']['x']=this['scaleX0'],this['scale']['y']=this['scaleY0'],this['size']['x']=this['currentImage']['width']*this['scaleX0'],this['size']['y']=this['currentImage']['height']*this['scaleY0']);

},'updateIdleImage':function(_0x845acb){
this['currentImage']=this['idleImage']=_0x845acb;

},'ready':function(){
this['parent'](),this['clickTime']=ig['system']['clock']['delta']();

},'clicked':function(){
var _0x341592=this['clickTime'];
this['clickTime']=ig['system']['clock']['delta'](),!(0.1>this['clickTime']-_0x341592)&&this['enabled']&&ig['game']['currentLayer']==this['layer']&&(this['isClicked']=!0x0,ig['soundHandler']['sfxPlayer']['play']('button'),null!=this['clickImage']&&(this['currentImage']=this['clickImage']),this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX1'],'y':this['scaleY1']
}
},0.025),this['tweenScale']['start']());

},'clicking':function(){

},'released':function(){
this['isClicked']&&this['enabled']&&(this['currentImage']=this['idleImage'],this['isClicked']=!0x1,this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX0'],'y':this['scaleY0']
}
},0.025,{
'onComplete':function(){
ig['domHandler']['getElementById']('#canvas')['css']('cursor','default'),this['buttonCallback']();

}['bind'](this)
}),this['tweenScale']['start']());

},'leave':function(){
this['enabled']&&(this['currentImage']=this['idleImage'],this['isOver']=this['isClicked']=!0x1,ig['domHandler']['getElementById']('#canvas')['css']('cursor','default'),this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX0'],'y':this['scaleY0']
}
},0.025),this['tweenScale']['start']());

},'over':function(){
ig['game']['currentLayer']==this['layer']&&this['enabled']&&(ig['domHandler']['getElementById']('#canvas')['css']('cursor','pointer'),this['isOver']=!0x0,this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX2'],'y':this['scaleY2']
}
},0.025),this['tweenScale']['start']());

},'update':function(){
if(!this['_killed']&&(this['parent'](),this['responsive']&&ig['sizeHandler']['isResizing'])){
var _0x5bc1f2=ig['responsive']['toAnchor'](this['initPos']['x'],this['initPos']['y'],this['anchor']);
this['pos']['x']=_0x5bc1f2['x'],this['pos']['y']=_0x5bc1f2['y'];

}
},'enableOverlay':function(){
this['overlayEnabled']=!0x0;

},'disableOverlay':function(){
this['overlayEnabled']=!0x1;

},'updateOverlay':function(_0x3ed7e8){
this['overlay']=_0x3ed7e8;

},'draw':function(){
var _0x1da512=ig['system']['context'];
_0x1da512['translate'](this['pos']['x']+this['offsetX']+this['size']['x']/0x2,this['pos']['y']+this['offsetY']+this['size']['y']/0x2),_0x1da512['scale'](this['scale']['x'],this['scale']['y']),_0x1da512['globalAlpha']=this['alpha'],this['currentImage']&&this['currentImage']['draw'](-this['imageSize']['x']/0x2,-this['imageSize']['y']/0x2),this['withText']&&this['drawText'](),_0x1da512['globalAlpha']=0x1,_0x1da512['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),this['parent']();

},'addText':function(_0xcf7895){
this['withText']=!0x0,this['updateTextFormat'](_0xcf7895);

},'updateTextFormat':function(_0x5ab593){
this['textFormat']={
'align':_0x5ab593['align']?_0x5ab593['align']:'center','verticalAlign':_0x5ab593['verticalAlign']?_0x5ab593['verticalAlign']:'middle','font':_0x5ab593['font']?_0x5ab593['font']:'36px\x20noir-pro-bold','fillStyle':_0x5ab593['fillStyle']?_0x5ab593['fillStyle']:'#FFFFFF','text':_0x5ab593['text']?_0x5ab593['text']:'DEFAULT','lineWidth':_0x5ab593['lineWidth']?_0x5ab593['lineWidth']:0x0,'strokeStyle':_0x5ab593['strokeStyle']?_0x5ab593['strokeStyle']:'#000000','strokeOffset':_0x5ab593['strokeOffset']?_0x5ab593['strokeOffset']:{
'x':0x0,'y':0x0
},'x':_0x5ab593['offset']?_0x5ab593['offset']['x']:0x0,'y':_0x5ab593['offset']?_0x5ab593['offset']['y']:0x0
};

},'drawText':function(){
ig['system']['context']['textAlign']=this['textFormat']['align'],ig['system']['context']['textBaseline']=this['textFormat']['verticalAlign'],ig['system']['context']['font']=this['textFormat']['font'],ig['system']['context']['fillStyle']=this['textFormat']['fillStyle'],ig['system']['context']['lineWidth']=this['textFormat']['lineWidth'],ig['system']['context']['strokeStyle']=this['textFormat']['strokeStyle'],ig['system']['context']['strokeText'](this['textFormat']['text'],this['textFormat']['x']+this['textFormat']['strokeOffset']['y']|0x0,this['textFormat']['y']+this['textFormat']['strokeOffset']['y']+0x5|0x0),ig['system']['context']['fillText'](this['textFormat']['text'],this['textFormat']['x']|0x0,this['textFormat']['y']+0x5|0x0);

},'updateText':function(_0x1c84c9){
null!=this['textFormat']&&(this['textFormat']['text']=_0x1c84c9);

},'buttonCallback':function(){
null!=this['callback']&&this['callback']();

},'enableTween':function(){
this['tweenEnabled']=!0x0,this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX3'],'y':this['scaleY3']
}
},0.3,{
'loop':ig['Tween']['Loop']['Reverse']
}),this['tweenScale']['start']();

},'disableTween':function(){
this['tweenEnabled']=!0x1,null!=this['tweenScale']&&(this['tweenScale']['stop'](),this['tweenScale']=null),this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX0'],'y':this['scaleY0']
}
},0.1),this['tweenScale']['start']();

},'enable':function(_0x1ce40e){
if(!this['enabled']||!_0x1ce40e)this['enabled']=_0x1ce40e,this['isOver']=!0x1;

},'setToUnclickable':function(){
this['type']=ig['Entity']['TYPE']['NONE'];

},'setToClickable':function(){
this['type']=ig['Entity']['TYPE']['A'];

},'kill':function(){
this['parent'](),this['killed']=!0x0,this['tweenScale']&&this['tweenScale']['stop'](),this['scaleY2']=this['scaleX2']=this['scaleY1']=this['scaleX1']=this['scaleY0']=this['scaleX0']=this['layer']=this['size']=this['currentImage']=this['clickImage']=this['idleImage']=this['callback']=this['offsetY']=this['offsetX']=this['tweenScale']=null;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button-generic','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButtonGeneric['extend']({
'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x53f42e,_0xc91c0,_0x29a547){
this['parent'](_0x53f42e,_0xc91c0,_0x29a547),this['pos']['x']-=0.5*this['size']['x'],this['pos']['y']-=0.5*this['size']['y'],ig['global']['wm']||(_0x29a547['div_layer_name']?(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),this['div_layer_name']=_0x29a547['div_layer_name']):this['div_layer_name']='more-games',_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'enable':function(_0x69e94d){
_0x69e94d?this['show']():this['hide']();
if(!this['enabled']||!_0x69e94d)this['enabled']=_0x69e94d,this['isOver']=!0x1;

},'show':function(){
var _0x1072a0=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x1072a0&&ig['domHandler']['show'](_0x1072a0);

},'hide':function(){
var _0x44eaf0=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x44eaf0&&ig['domHandler']['hide'](_0x44eaf0);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x3becc6){
this['objectArray']['push'](_0x3becc6);

},'clickObject':function(_0x1cf587){
this['isFirstPressed']&&'function'==typeof _0x1cf587['clicked']&&(_0x1cf587['clicked'](),this['addToClickedObjectList'](_0x1cf587)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x1cf587['clicking']&&_0x1cf587['clicking'](),this['isReleased']&&'function'==typeof _0x1cf587['released']&&(_0x1cf587['released'](),this['removeFromClickedObjectList'](_0x1cf587));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x348de2=null,_0x11cecf=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x11cecf&&(_0x11cecf=this['objectArray'][a]['zIndex'],_0x348de2=this['objectArray'][a]);
if(null!=_0x348de2)null!=this['hoveringItem']?this['hoveringItem']!=_0x348de2&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x348de2['over']&&_0x348de2['over']()):'function'==typeof _0x348de2['over']&&_0x348de2['over'](),this['hoveringItem']=_0x348de2,this['clickObject'](_0x348de2),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x348de2=0x0;
_0x348de2<this['clickedObjectList']['length'];
_0x348de2++)_0x11cecf=this['clickedObjectList'][_0x348de2],'function'==typeof _0x11cecf['releasedOutside']&&_0x11cecf['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x45bc26){
this['clickedObjectList']['push'](_0x45bc26);

},'removeFromClickedObjectList':function(_0x2dd343){
for(var _0x3482aa=[],_0x2f2f96=0x0;
_0x2f2f96<this['clickedObjectList']['length'];
_0x2f2f96++){
var _0x5d389b=this['clickedObjectList'][_0x2f2f96];
_0x5d389b!=_0x2dd343&&_0x3482aa['push'](_0x5d389b);

}this['clickedObjectList']=_0x3482aa;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x5eeaed,_0x428efd,_0x202836){
this['parent'](_0x5eeaed,_0x428efd,_0x202836);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x56a910,_0xbcd1b6,_0x568ee8){
this['parent'](_0x56a910,_0xbcd1b6,_0x568ee8),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x5c62ff){
for(k in dynamicClickableEntityDivs)if(k==_0x5c62ff)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x2d0659,_0x148f1c,_0x2639cc){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x2d0659)?(ig['game']['showOverlay']([_0x2d0659]),$('#'+_0x2d0659)['find']('[href]')['attr']('href',_0x148f1c)):this['createClickableOutboundLayer'](_0x2d0659,_0x148f1c,'media/graphics/misc/invisible.png',_0x2639cc));

},'createClickableOutboundLayer':function(_0x34a1c8,_0x157e4d,_0x227c83,_0x539c46){
var _0x19f21e=ig['$new']('div');
_0x19f21e['id']=_0x34a1c8,document['body']['appendChild'](_0x19f21e),$('#'+_0x19f21e['id'])['css']('float','left'),$('#'+_0x19f21e['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x19f21e['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x19f21e['id'])['css']('position','absolute');
var _0x276611=w/0x2-destW/0x2,_0x20d391=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x19f21e['id'])['css']('left',this['pos']['x']),$('#'+_0x19f21e['id'])['css']('top',this['pos']['y'])):($('#'+_0x19f21e['id'])['css']('left',_0x276611+this['pos']['x']*multiplier),$('#'+_0x19f21e['id'])['css']('top',_0x20d391+this['pos']['y']*multiplier)),_0x539c46?$('#'+_0x19f21e['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x157e4d+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x227c83+'\x27></a>'):$('#'+_0x19f21e['id'])['html']('<a\x20href=\x27'+_0x157e4d+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x227c83+'\x27></a>'),dynamicClickableEntityDivs[_0x34a1c8]={

},dynamicClickableEntityDivs[_0x34a1c8]['width']=$('#'+_0x19f21e['id'])['width'](),dynamicClickableEntityDivs[_0x34a1c8]['height']=$('#'+_0x19f21e['id'])['height'](),dynamicClickableEntityDivs[_0x34a1c8]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x34a1c8]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x5ae852=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x5ae852['length'];
i++)_0x5ae852[i]!=this&&(_0x5ae852[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0xccd009=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0xccd009['length'];
i++)_0xccd009[i]!=this&&(_0xccd009[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.transitions.grid')['defines'](function(){
Grid=ig['Class']['extend']({
'init':function(){
this['gridPos']={
'x':0x0,'y':0x0
},this['gridHSpeed']=-0x64,this['gridVSpeed']=0x14,this['gridWidth']=0x514,this['gridHeight']=0x320,this['prevAlpha']=0x1,this['gradientColorStop1']='#2582BB',this['gradientColorStop2']='#00092A';

},'update':function(){
this['gridPos']['x']+=ig['system']['tick']*this['gridHSpeed'],this['gridPos']['y']+=ig['system']['tick']*this['gridVSpeed'],this['gridPos']['x']<-this['gridWidth']&&(this['gridPos']['x']+=this['gridWidth']),this['gridPos']['y']>this['gridHeight']&&(this['gridPos']['y']-=this['gridHeight']);

},'draw':function(_0xc77216,_0x48eae4){
this['prevAlpha']=ig['system']['context']['globalAlpha'],ig['system']['context']['globalAlpha']=_0xc77216;
for(var _0x3c3f17=~~(ig['system']['width']/_0x48eae4['width'])+0x1,_0x356e2c=~~(ig['system']['height']/_0x48eae4['height'])+0x1,_0x3c3f17=_0x356e2c>_0x3c3f17?_0x356e2c:_0x3c3f17,_0x25f258=_0x356e2c=0x0,_0x4dd4e7=0x0;
_0x4dd4e7<_0x3c3f17;
_0x4dd4e7++)_0x48eae4['draw'](this['gridPos']['x']+_0x356e2c,this['gridPos']['y']+_0x25f258),_0x48eae4['draw'](this['gridPos']['x']+_0x356e2c+this['gridWidth'],this['gridPos']['y']+_0x25f258),_0x48eae4['draw'](this['gridPos']['x']+_0x356e2c,this['gridPos']['y']-this['gridHeight']+_0x25f258),_0x48eae4['draw'](this['gridPos']['x']+_0x356e2c+this['gridWidth'],this['gridPos']['y']-this['gridHeight']+_0x25f258),0x1<ig['responsive']['scaleY']?_0x25f258+=_0x48eae4['height']:_0x356e2c+=_0x48eae4['width'];
ig['system']['context']['globalAlpha']=this['prevAlpha'];

}
});

}),ig['baked']=!0x0,ig['module']('game.data.level-data')['defines'](function(){
LevelData=ig['Class']['extend']({
'road':{
'LENGTH':{
'NONE':0x0,'SHORT':0x19,'MEDIUM':0x32,'LONG':0x50
},'HILL':{
'NONE':0x0,'LOW':0xa,'MEDIUM':0x14,'HIGH':0x1e
},'CURVE':{
'NONE':0x0,'EASY':0x2,'MEDIUM':0x4,'HARD':0x6
}
},'speedUpSizeOffset':0.28,'levelData':[],'enabledTracks':[0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9,0xa],'track1':[[0x19,0x0,0x0],[0x19,-0x4,0xa],[0x32,0x4,0x0],[0x19,0x4,-0x14],[0x19,-0x4,0xa],[0x19,0x4,0xa],[0x19,-0x4,0x0],[0x19,-0x4,-0x14],[0x19,0x4,0xa],[0x19,0x0,0x0]],'track2':[[0x19,0x0,0x0],[0x32,-0x4,0x1e],[0x32,0x4,-0xa],[0x19,0x0,-0xa],[0x32,-0x2,0x14],[0x32,0x6,-0xa],[0x19,0x2,-0xa],[0x32,-0x4,0xa],[0x19,0x4,0xa],[0x32,-0x2,-0x14]],'track3':[[0x19,0x0,-0x1e],[0x32,0x2,0x1e],[0x32,-0x2,0x1e],[0x19,-0x2,-0x1e],[0x19,0x0,-0x1e],[0x19,0x2,0x1e],[0x32,-0x2,0x1e],[0x32,0x6,-0x1e],[0x19,0x6,-0x1e],[0x32,-0x6,0x1e],[0x32,-0x4,0x1e],[0x19,0x0,-0x1e],[0x32,0x2,0x1e]],'track4':[[0x19,0x0,-0x1e],[0x19,-0x2,0x1e],[0x32,0x4,-0x1e],[0x32,-0x2,0x1e],[0x32,0x2,-0x1e],[0x32,-0x6,0x1e],[0x32,0x6,-0x1e],[0x32,-0x6,0x1e],[0x32,-0x4,-0x1e],[0x32,0x6,0x1e],[0x19,-0x2,-0x1e]],'track5':[[0x19,0x2,0xa],[0x19,0x2,0x1e],[0x32,-0x4,0x1e],[0x32,0x4,-0x1e],[0x50,0x4,-0x1e],[0x32,-0x6,0x1e],[0x19,-0x6,0x1e],[0x32,0x6,0x1e],[0x19,0x4,0x1e],[0x32,-0x6,-0x1e],[0x32,0x4,-0x1e]],'track6':[[0x19,-0x2,0x14],[0x19,-0x6,0x0],[0x19,-0x6,-0x14],[0x32,0x6,-0x1e],[0x19,0x4,0x0],[0x19,-0x6,0xa],[0x32,0x6,0x1e],[0x19,-0x4,-0xa],[0x19,0x6,-0x1e],[0x19,-0x6,0x0],[0x32,0x6,-0x1e],[0x19,0x2,0x1e],[0x32,-0x6,-0xa],[0x19,0x6,0xa]],'track7':[[0x19,0x2,0xa],[0x19,0x4,0x14],[0x32,-0x4,0x0],[0x19,-0x4,-0xa],[0x19,-0x2,-0x1e],[0x19,0x6,0x1e],[0x32,0x4,-0x1e],[0x19,-0x4,0x0],[0x19,-0x6,0x0],[0x19,0x6,0x0],[0x32,0x6,-0x14],[0x19,-0x6,0x1e],[0x19,0x6,-0x1e],[0x19,0x6,0x1e],[0x50,-0x6,-0x1e]],'track8':[[0x19,-0x2,0x0],[0x19,-0x6,0x0],[0x19,-0x6,0x0],[0x32,0x6,0x0],[0x19,0x4,0x0],[0x19,-0x6,0x0],[0x32,0x6,0x0],[0x19,0x4,0x0],[0x50,-0x6,0x0],[0x19,0x4,0x0],[0x19,-0x6,0x0],[0x50,0x6,0x0],[0x19,-0x6,0x0],[0x19,0x6,0x0]],'track9':[[0x19,0x4,0x0],[0x32,-0x4,0x1e],[0x50,0x6,0x0],[0x50,-0x6,-0x1e],[0x32,0x6,0x14],[0x19,-0x4,0x14],[0x19,-0x6,0x14],[0x50,0x6,-0x1e],[0x19,-0x4,0x0],[0x19,-0x6,-0x1e],[0x19,0x6,-0x1e]],'track10':[[0x19,-0x6,0x14],[0x19,0x4,0x1e],[0x19,-0x2,0xa],[0x32,0x6,-0x1e],[0x19,-0x6,-0x1e],[0x19,-0x4,-0x14],[0x32,-0x6,0x0],[0x50,0x6,0xa],[0x19,-0x6,-0x14],[0x32,0x6,-0x1e],[0x32,-0x6,-0xa],[0x19,-0x6,0x0],[0x19,0x6,0x1e]],'trackDefault':[[0x19,0x0,0x0],[0x19,0x0,0x0],[0x19,0x0,0x0],[0x19,0x0,0x0]],'speedUpStartingSegmentSpawnPos':0x46,'speedUpSegmentSpawnDistance':0x5a,'init':function(){
this['segmentLength']=0xc8,this['roadRotation']=0x0,this['groundSlice']=0x10,this['groundSliceCount']=0x0,this['initLevels']();

},'initLevels':function(){
0x0==this['enabledTracks']['length']&&this['enabledTracks']['push'](0x1);
for(var _0xc7ca7b=0x0;
_0xc7ca7b<this['enabledTracks']['length'];
_0xc7ca7b++)this['initLevel'](this['enabledTracks'][_0xc7ca7b]);

},'getTotalEnabledTracks':function(){
return this['enabledTracks']['length'];

},'resetTempData':function(){
this['tempSegments']=[],this['groundSliceCount']=this['roadRotation']=0x0,this['tempEndLineDistance']=this['tempEndLineSegment']=null,this['tempTrackLength']=0x0;

},'initLevel':function(_0x90e5db){
var _0x1e71e5={

};
this['resetTempData'](),this['initRoad'](_0x90e5db),this['initSpeedUp'](_0x90e5db),_0x1e71e5['segments']=this['tempSegments'],_0x1e71e5['endLineSegment']=this['tempEndLineSegment'],_0x1e71e5['endLineDistance']=this['tempEndLineDistance'],_0x1e71e5['trackLength']=this['tempTrackLength'],this['levelData']['push'](_0x1e71e5);

},'initRoad':function(_0x4acee2){
_0x4acee2=this['track'+_0x4acee2],null==_0x4acee2&&(_0x4acee2=this['trackDefault']);
for(var _0xe52147,_0x305f8d=0x0;
_0x305f8d<_0x4acee2['length'];
_0x305f8d++)_0xe52147=_0x4acee2[_0x305f8d],this['addSegmentData'](_0xe52147[0x0],_0xe52147[0x1],_0xe52147[0x2]);
this['setEndLineSegment'](),this['addStraight'](this['road']['LENGTH']['LONG']),this['tempTrackLength']=this['tempSegments']['length']*this['segmentLength'];

},'initSpeedUp':function(_0x470f21){
for(var _0x9b6106=this['speedUpStartingSegmentSpawnPos'];
_0x9b6106<this['tempEndLineSegment']['index']-this['speedUpSegmentSpawnDistance'];
_0x9b6106+=this['speedUpSegmentSpawnDistance'])this['addSpeedUp'](_0x9b6106,-0.5+this['getFixedPRN'](_0x470f21,_0x9b6106));

},'addSegmentData':function(_0x440b30,_0xac8900,_0x47945e){
this['addRoad'](_0x440b30,_0x440b30,_0x440b30,_0xac8900,_0x47945e);

},'addStraight':function(_0x430945){
_0x430945=_0x430945||this['road']['LENGTH']['MEDIUM'],this['addRoad'](_0x430945,_0x430945,_0x430945,0x0);

},'addHillCurve':function(_0x3e2f94,_0x228c2a,_0x42aa79){
_0x3e2f94=_0x3e2f94||this['road']['LENGTH']['MEDIUM'],_0x228c2a=_0x228c2a||this['road']['CURVE']['MEDIUM'],this['addRoad'](_0x3e2f94,_0x3e2f94,_0x3e2f94,_0x228c2a,_0x42aa79||0x0);

},'addHill':function(_0x2af5ce,_0x3422ab){
_0x2af5ce=_0x2af5ce||this['road']['LENGTH']['MEDIUM'],_0x3422ab=_0x3422ab||this['road']['HILL']['MEDIUM'],this['addRoad'](_0x2af5ce,_0x2af5ce,_0x2af5ce,0x0,_0x3422ab);

},'addCurve':function(_0x148b2f,_0x58ede9){
_0x148b2f=_0x148b2f||this['road']['LENGTH']['MEDIUM'],_0x58ede9=_0x58ede9||this['road']['CURVE']['MEDIUM'],this['addRoad'](_0x148b2f,_0x148b2f,_0x148b2f,_0x58ede9);

},'addDownhillToEnd':function(_0xaa908f){
_0xaa908f=_0xaa908f||0xc8,this['addRoad'](_0xaa908f,_0xaa908f,_0xaa908f,-this['road']['CURVE']['EASY'],-this['lastY']()/this['segmentLength']);

},'addLowRollingHills':function(_0x16624e,_0x59f0de){
_0x16624e=_0x16624e||this['road']['LENGTH']['SHORT'],_0x59f0de=_0x59f0de||this['road']['HILL']['LOW'],this['addRoad'](_0x16624e,_0x16624e,_0x16624e,0x0,_0x59f0de/0x2),this['addRoad'](_0x16624e,_0x16624e,_0x16624e,0x0,-_0x59f0de),this['addRoad'](_0x16624e,_0x16624e,_0x16624e,0x0,_0x59f0de),this['addRoad'](_0x16624e,_0x16624e,_0x16624e,0x0,0x0),this['addRoad'](_0x16624e,_0x16624e,_0x16624e,0x0,_0x59f0de/0x2),this['addRoad'](_0x16624e,_0x16624e,_0x16624e,0x0,0x0);

},'addSCurves':function(){
this['addRoad'](this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],-this['road']['CURVE']['EASY']),this['addRoad'](this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['CURVE']['MEDIUM']),this['addRoad'](this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['CURVE']['EASY']),this['addRoad'](this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],-this['road']['CURVE']['EASY']),this['addRoad'](this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],-this['road']['CURVE']['MEDIUM']);

},'addRoad':function(_0x2c0d61,_0x3e562e,_0x16d70f,_0x488e69,_0x53ea8d){
var _0x4b37a5=this['lastY']();
_0x53ea8d=_0x4b37a5+this['toInt'](_0x53ea8d,0x0)*this['segmentLength'];
var _0x398927,_0x4c3202=_0x2c0d61+_0x3e562e+_0x16d70f;
for(_0x398927=0x0;
_0x398927<_0x2c0d61;
_0x398927++)this['addSegment'](this['easeIn'](0x0,_0x488e69,_0x398927/_0x2c0d61),this['easeInOut'](_0x4b37a5,_0x53ea8d,_0x398927/_0x4c3202));
for(_0x398927=0x0;
_0x398927<_0x3e562e;
_0x398927++)this['addSegment'](_0x488e69,this['easeInOut'](_0x4b37a5,_0x53ea8d,(_0x2c0d61+_0x398927)/_0x4c3202));
for(_0x398927=0x0;
_0x398927<_0x16d70f;
_0x398927++)this['addSegment'](this['easeInOut'](_0x488e69,0x0,_0x398927/_0x16d70f),this['easeInOut'](_0x4b37a5,_0x53ea8d,(_0x2c0d61+_0x3e562e+_0x398927)/_0x4c3202));

},'addSpeedUp':function(_0x1e62b0,_0x2e8e56){
if(this['tempSegments']['length']>_0x1e62b0+0x3){
for(var _0x4a7a13=0x0;
0x4>_0x4a7a13;
_0x4a7a13++)this['tempSegments'][_0x1e62b0+_0x4a7a13]['speedUpData']['enabled']=!0x0,this['tempSegments'][_0x1e62b0+_0x4a7a13]['speedUpData']['sliceCount']=0x3-_0x4a7a13,this['tempSegments'][_0x1e62b0+_0x4a7a13]['speedUpData']['offset']=_0x2e8e56,this['tempSegments'][_0x1e62b0+_0x4a7a13]['speedUpData']['minOffset']=_0x2e8e56-this['speedUpSizeOffset'],this['tempSegments'][_0x1e62b0+_0x4a7a13]['speedUpData']['maxOffset']=_0x2e8e56+this['speedUpSizeOffset'];

}
},'addSegment':function(_0x1b5fe8,_0x56c613){
var _0x3ef92=this['tempSegments']['length'];
this['roadRotation']+=0.24544562015*_0x1b5fe8,this['tempSegments']['push']({
'index':_0x3ef92,'p1':{
'world':{
'y':this['lastY'](),'z':_0x3ef92*this['segmentLength']
},'camera':{

},'screen':{

}
},'p2':{
'world':{
'y':_0x56c613,'z':(_0x3ef92+0x1)*this['segmentLength']
},'camera':{

},'screen':{

}
},'sprites':[],'cars':[],'smokes':[],'speedups':[],'curve':_0x1b5fe8,'segmentRotation':this['roadRotation'],'groundSliceCount':this['groundSliceCount'],'speedUpData':{
'enabled':!0x1,'sliceCount':0x0,'offset':0x0
}
}),this['groundSliceCount']--,0x0>this['groundSliceCount']&&(this['groundSliceCount']=this['groundSlice']-0x1);

},'setEndLineSegment':function(){
this['tempEndLineSegment']=this['tempSegments'][this['tempSegments']['length']-0x1],this['tempEndLineDistance']=this['tempEndLineSegment']['index']*this['segmentLength'];

},'lastY':function(){
return 0x0==this['tempSegments']['length']?0x0:this['tempSegments'][this['tempSegments']['length']-0x1]['p2']['world']['y'];

},'toInt':function(_0xded537,_0x59d384){
if(null!==_0xded537){
var _0xf9f6bb=parseInt(_0xded537,0xa);
if(!isNaN(_0xf9f6bb))return _0xf9f6bb;

}return this['toInt'](_0x59d384,0x0);

},'easeIn':function(_0x5dd200,_0x1fe62b,_0x373ead){
return _0x5dd200+(_0x1fe62b-_0x5dd200)*Math['pow'](_0x373ead,0x2);

},'easeOut':function(_0x5397ba,_0x3c2a5a,_0x4490ac){
return _0x5397ba+(_0x3c2a5a-_0x5397ba)*(0x1-Math['pow'](0x1-_0x4490ac,0x2));

},'easeInOut':function(_0x436be6,_0x7b5865,_0x1107e0){
return _0x436be6+(_0x7b5865-_0x436be6)*(-Math['cos'](_0x1107e0*Math['PI'])/0x2+0.5);

},'getFixedPRN':function(_0x2a99c0,_0x4d7a65){
var _0x37094b=0x64*_0x2a99c0+_0x4d7a65+0x6d2b79f5,_0x37094b=Math['imul'](_0x37094b^_0x37094b>>>0xf,_0x37094b|0x1),_0x37094b=_0x37094b^_0x37094b+Math['imul'](_0x37094b^_0x37094b>>>0x7,_0x37094b|0x3d);
return((_0x37094b^_0x37094b>>>0xe)>>>0x0)/0x100000000;

},'getLevelData':function(_0x4d9c99){
return _0x4d9c99<=this['levelData']['length']&&0x0<_0x4d9c99?(_0x4d9c99=this['levelData'][_0x4d9c99-0x1],this['resetSegments'](_0x4d9c99['segments']),_0x4d9c99):null;

},'resetSegments':function(_0x59646f){
for(var _0x183275=0x0;
_0x183275<_0x59646f['length'];
_0x183275++)_0x59646f[_0x183275]['sprites']=[],_0x59646f[_0x183275]['cars']=[],_0x59646f[_0x183275]['smokes']=[];

}
});

}),ig['baked']=!0x0,ig['module']('game.utilities.name-and-avatar')['defines'](function(){
NameAndAvatar=ig['Class']['extend']({
'BOT_NAMES':'Adam\x20amanda19\x20ashley91\x20Astroboy\x20Ava\x20Bender\x20Brian\x20bubbles\x20C-3PO\x20caroline\x20cody95\x20DaviD\x20DIANE\x20Dracoola\x20EDI\x20eric108\x20EVE\x20F3LIX\x20GLaDOS\x20HAL-9000\x20james07\x20jeanxo\x20Jessica\x20Johnny5\x20JoycE\x20julie404\x20KAT13\x20KEVIN\x20Kira\x20KITT\x20lisa\x20michael\x20nic0le\x20nich0las\x20REbEcCa\x20rose\x20RuSSeLL\x20scott\x20SHODAN\x20Siri\x20steven\x20Teddy\x20Tedomi\x20THOR\x20tinacook\x20WALL-E\x20Zorro\x20Abe\x20Abraham\x20Abigail\x20Alex\x20Alexander\x20Adelaide\x20Arch\x20Archie\x20Allie\x20Alice\x20Augustus\x20Barbara\x20Bart\x20Bartholomew\x20Becky\x20Cager\x20Bella\x20Isabella\x20Chan\x20Elizabeth\x20Con\x20Cornelius\x20Beth\x20Cuddy\x20Betty\x20Cyrus\x20Richard\x20Derrick\x20Barney\x20Sabrina\x20Robert\x20Carrie\x20Dyer\x20Cassie\x20Cassandra\x20Cindy\x20Cynthia\x20Luciana\x20Fanny\x20Nathaniel\x20Clara\x20Clarinda\x20Fate\x20Cleophas\x20Fred\x20Frederick\x20Connie\x20Constance\x20Eugene\x20Crece\x20Gus\x20August\x20Harold\x20Henry\x20Philadelphia\x20Hamilton\x20Damaris\x20Hank\x20Dolly\x20Dorothy\x20Harry\x20Theodosia\x20Edie\x20Isaac\x20Ellen\x20Eleanor\x20Jack\x20Jackson\x20John\x20Jacob\x20Marietta\x20Jeremy\x20Jerry\x20Gerald\x20Jude\x20Frankie\x20Frances\x20Flora\x20Hezekiah\x20Kit\x20Christopher\x20Larry\x20Lawrence\x20Virginia\x20Malcolm\x20Nate\x20Edwin\x20Edward\x20Harriet\x20Newton\x20Ollie\x20Oliver\x20Hermione\x20Patrick\x20Aquilla\x20Quill\x20Jenny\x20Jane\x20Janet\x20Rias\x20Zachariah\x20Judy\x20Sandy\x20Julie\x20Julia\x20Kate\x20Kathleen\x20Tad\x20Christina\x20Ming\x20Kitty\x20Azariah\x20Ismael\x20Virgil\x20Theo\x20William\x20Angeline\x20Wiley\x20Olive\x20Charlotte\x20Lollie\x20Amanda\x20Mary\x20Margaret\x20Martha\x20Amelia\x20Jemima\x20Mini\x20Anna\x20Agnes\x20Helen\x20Nancy\x20Joan\x20Phil\x20Rana\x20Ratna\x20Monica\x20Irene\x20Cecily\x20Susan\x20Susannah\x20Natalie\x20Zaha\x20Song\x20Dijk\x20Dipsi\x20Lala\x20Karim\x20Paul\x20Whyne\x20Riawan\x20Ridwan\x20Kamil'['split']('\x20'),'NO_AVAILABLE_NAME':'NO\x20AVAILABLE\x20NAME','init':function(){
this['resetAvailableNames']();

},'resetAvailableNames':function(){
this['availableNameIndex']=[];
for(var _0x485956=0x0;
_0x485956<this['BOT_NAMES']['length'];
_0x485956++)this['availableNameIndex']['push'](_0x485956);

},'getRandomName':function(){
return this['BOT_NAMES'][Math['floor'](Math['random']()*this['BOT_NAMES']['length'])];

},'getNonRepeatingRandomName':function(){
if(0x0<this['availableNameIndex']['length']){
randomIndex=Math['floor'](Math['random']()*this['availableNameIndex']['length']);
var _0x3fa5d6=this['BOT_NAMES'][this['availableNameIndex'][randomIndex]];
return this['availableNameIndex']['splice'](randomIndex,0x1),_0x3fa5d6;

}return this['NO_AVAILABLE_NAME'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x3e4cf8,_0x5301f7,_0x462b9e){
this['parent'](_0x3e4cf8,_0x5301f7,_0x462b9e),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0x2929ae,_0x46e02,_0x376c89,_0x3899bd,_0x5ebc75){
return _0x2929ae={
'x':_0x46e02,'y':_0x376c89,'width':_0x3899bd,'height':_0x5ebc75,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x2929ae
},this['objects']['push'](_0x2929ae),_0x2929ae;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x309c90=ig['system']['tick'];
_0x309c90>0x1/0x3c&&(_0x309c90=0x1/0x3c),this['updateLocalTween'](_0x309c90),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1614fd){

}
},'addLocalDelayedCall':function(_0x484c71,_0x6f9742){
this['addLocalTweenTo'](null,{

},_0x484c71,this['easeNone'],0x0,_0x6f9742);

},'addLocalTweenTo':function(_0x38c092,_0xe9005a,_0xfaea97,_0x1516dd,_0xdc4779,_0x2fae27){
'undefined'==typeof _0xdc4779&&(_0xdc4779=0x0),'undefined'==typeof _0x1516dd&&(_0x1516dd=this['easeNone']),'undefined'==typeof _0x2fae27&&(_0x2fae27=null),_0xfaea97={
'obj':_0x38c092,'endProperties':_0xe9005a,'duration':_0xfaea97,'easing':_0x1516dd,'delay':_0xdc4779,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x2fae27
};
for(var _0x4b05b9 in _0xe9005a)Object['hasOwnProperty']['call'](_0xe9005a,_0x4b05b9)&&(_0xfaea97['startProperties'][_0x4b05b9]=_0x38c092[_0x4b05b9],_0xfaea97['deltaProperties'][_0x4b05b9]=_0xe9005a[_0x4b05b9]-_0x38c092[_0x4b05b9]);
this['localTweens']['push'](_0xfaea97);

},'updateLocalTween':function(_0x518b76){
for(var _0x2cc37a=0x0;
_0x2cc37a<this['localTweens']['length'];
_0x2cc37a++){
var _0xac56d6=this['localTweens'][_0x2cc37a];
if(0x0<_0xac56d6['delay'])_0xac56d6['delay']-=_0x518b76;
else{
_0xac56d6['elapsed']+=_0x518b76;
for(var _0x171748 in _0xac56d6['deltaProperties'])if(Object['hasOwnProperty']['call'](_0xac56d6['deltaProperties'],_0x171748)){
var _0x3ac809=_0xac56d6['deltaProperties'][_0x171748],_0x54e927=_0xac56d6['startProperties'][_0x171748],_0x4b8763=_0xac56d6['easing'],_0xd7f0bb=_0xac56d6['elapsed']/_0xac56d6['duration'];
0x1<_0xd7f0bb&&(_0xd7f0bb=0x1),_0xd7f0bb=_0x4b8763(_0xd7f0bb),_0xac56d6['obj'][_0x171748]=_0x54e927+_0x3ac809*_0xd7f0bb;

}if(_0xac56d6['elapsed']>=_0xac56d6['duration']&&(this['localTweens']['splice'](_0x2cc37a,0x1),_0x2cc37a--,_0xac56d6['onComplete']))_0xac56d6['onComplete']();

}
}
},'quadOut':function(_0x5de2b9){
return-_0x5de2b9*(_0x5de2b9-0x2);

},'quartOut':function(_0x2a2347){
return-(--_0x2a2347*_0x2a2347*_0x2a2347*_0x2a2347-0x1);

},'backOut':function(_0x222c00){
return(_0x222c00-=0x1)*_0x222c00*(2.70158*_0x222c00+1.70158)+0x1;

},'easeNone':function(_0x48d6cd){
return _0x48d6cd;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x4e8fe1=ig['system']['context'];
_0x4e8fe1['fillStyle']='#ffffff',_0x4e8fe1['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x4e8fe1=0x0;
_0x4e8fe1<this['objects']['length'];
_0x4e8fe1++){
var _0x231ceb=this['objects'][_0x4e8fe1];
0x1<_0x231ceb['alpha']&&(_0x231ceb['alpha']=0x1);
if(0x0!=_0x231ceb['scaleX']&&0x0!=_0x231ceb['scaleY']&&0x0<_0x231ceb['alpha'])this[_0x231ceb['drawFunctionName']](_0x231ceb);

}
}
},'drawLogoShield':function(_0x4238c2){
this['logoCanvas']||(this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=0x2*Math['max'](ig['system']['width'],ig['system']['height']),this['logoCanvas']['height']=0x2*Math['max'](ig['system']['width'],ig['system']['height']));
var _0x108199=this['logoCanvas']['getContext']('2d'),_0x218bf7=_0x4238c2['width']*_0x4238c2['scaleX'],_0xfc73b3=_0x4238c2['height']*_0x4238c2['scaleY'],_0x5adaaa=0x0,_0x4813b6=0x0;
_0x108199['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x108199['save'](),_0x108199['fillStyle']='#e35026',_0x108199['beginPath'](),_0x108199['moveTo'](_0x5adaaa+0.06*_0x218bf7,_0x4813b6),_0x108199['lineTo'](_0x5adaaa+0.94*_0x218bf7,_0x4813b6),_0x108199['lineTo'](_0x5adaaa+0.86*_0x218bf7,_0x4813b6+0.89*_0xfc73b3),_0x108199['lineTo'](_0x5adaaa+0.5*_0x218bf7,_0x4813b6+_0xfc73b3),_0x108199['lineTo'](_0x5adaaa+0.14*_0x218bf7,_0x4813b6+0.89*_0xfc73b3),_0x108199['closePath'](),_0x108199['fill'](),_0x108199['fillStyle']='#ee652b',_0x108199['beginPath'](),_0x108199['moveTo'](_0x5adaaa+0.5*_0x218bf7,_0x4813b6+0.07*_0xfc73b3),_0x108199['lineTo'](_0x5adaaa+0.86*_0x218bf7,_0x4813b6+0.07*_0xfc73b3),_0x108199['lineTo'](_0x5adaaa+0.79*_0x218bf7,_0x4813b6+0.84*_0xfc73b3),_0x108199['lineTo'](_0x5adaaa+0.5*_0x218bf7,_0x4813b6+0.92*_0xfc73b3),_0x108199['closePath'](),_0x108199['fill'](),_0x108199['restore'](),_0x5adaaa=ig['system']['width']/0x2+_0x4238c2['x']-_0x218bf7/0x2,_0x4813b6=ig['system']['height']/0x2+_0x4238c2['y']-_0xfc73b3/0x2,_0x108199=ig['system']['context'],_0x108199['globalAlpha']=_0x4238c2['alpha'],_0x108199['drawImage'](this['logoCanvas'],0x0,0x0,_0x218bf7,_0xfc73b3,_0x5adaaa,_0x4813b6,_0x218bf7,_0xfc73b3),_0x108199['globalAlpha']=0x1;

},'drawLetterM':function(_0x5a7bd3){
var _0x345658=ig['system']['context'],_0x4ee169=_0x5a7bd3['width']*_0x5a7bd3['scaleX'],_0x48a957=_0x5a7bd3['height']*_0x5a7bd3['scaleY'],_0x4273dc=ig['system']['width']/0x2+_0x5a7bd3['x']-_0x4ee169/0x2,_0x5ece46=ig['system']['height']/0x2+_0x5a7bd3['y']-_0x48a957/0x2;
_0x345658['save'](),_0x345658['globalAlpha']=_0x5a7bd3['alpha'],_0x345658['fillStyle']='#ffffff',_0x345658['beginPath'](),_0x345658['moveTo'](_0x4273dc+0.25*_0x4ee169,_0x5ece46+0.2*_0x48a957),_0x345658['lineTo'](_0x4273dc+0.4*_0x4ee169,_0x5ece46+0.2*_0x48a957),_0x345658['lineTo'](_0x4273dc+0.5*_0x4ee169,_0x5ece46+0.37*_0x48a957),_0x345658['lineTo'](_0x4273dc+0.6*_0x4ee169,_0x5ece46+0.2*_0x48a957),_0x345658['lineTo'](_0x4273dc+0.75*_0x4ee169,_0x5ece46+0.2*_0x48a957),_0x345658['lineTo'](_0x4273dc+0.75*_0x4ee169,_0x5ece46+0.7*_0x48a957),_0x345658['lineTo'](_0x4273dc+0.6*_0x4ee169,_0x5ece46+0.7*_0x48a957),_0x345658['lineTo'](_0x4273dc+0.6*_0x4ee169,_0x5ece46+0.45*_0x48a957),_0x345658['lineTo'](_0x4273dc+0.5*_0x4ee169,_0x5ece46+0.63*_0x48a957),_0x345658['lineTo'](_0x4273dc+0.4*_0x4ee169,_0x5ece46+0.45*_0x48a957),_0x345658['lineTo'](_0x4273dc+0.4*_0x4ee169,_0x5ece46+0.7*_0x48a957),_0x345658['lineTo'](_0x4273dc+0.25*_0x4ee169,_0x5ece46+0.7*_0x48a957),_0x345658['closePath'](),_0x345658['fill'](),_0x345658['globalAlpha']=0x1,_0x345658['restore']();

},'drawText':function(_0x1eef3e){
if(ig['splashLogoFontLoaded']){
var _0x59f0bc=ig['system']['context'],_0x31e7a8=_0x1eef3e['height']*_0x1eef3e['scaleY'],_0x13b2b3=ig['system']['width']/0x2+_0x1eef3e['x'],_0x21f076=ig['system']['height']/0x2+_0x1eef3e['y'];
_0x59f0bc['save'](),_0x59f0bc['globalAlpha']=_0x1eef3e['alpha'],_0x1eef3e=Math['round'](0x73/0x98*_0x31e7a8);
var _0x3befa2=Math['round'](0x3e/0x98*_0x31e7a8);
_0x59f0bc['textAlign']='left',_0x59f0bc['fillStyle']='#316198',_0x59f0bc['font']=_0x1eef3e+'px\x20logofont',_0x59f0bc_0x59f0bc['font']=_0x3befa2+'px\x20logofont',_0x59f0bc['fillText']('HTML5\x20gaming\x20solutions',_0x13b2b3-0.02*_0x3befa2,_0x21f076+_0x31e7a8-0.1*_0x3befa2),_0x59f0bc['globalAlpha']=0x1,_0x59f0bc['restore']();

}
},'drawCover':function(_0x5f3159){
var _0x397a07=ig['system']['context'],_0x18cbef=ig['system']['width']/0x2+_0x5f3159['x'];
_0x397a07['save'](),_0x397a07['globalAlpha']=_0x5f3159['alpha'],_0x397a07['fillStyle']='#ffffff',_0x397a07['fillRect'](_0x18cbef-ig['system']['width'],0x0,ig['system']['width'],ig['system']['height']),_0x397a07['globalAlpha']=0x1,_0x397a07['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0x2059df=function(_0x432857,_0x109444){
document['addEventListener']?_0x432857['addEventListener']('scroll',_0x109444,!0x1):_0x432857['attachEvent']('scroll',_0x109444);

},_0x38df2e=function(_0x323e0e){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x323e0e)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x37a768=function(_0x5678a0,_0x17ffd9){
_0x5678a0['a']['style']['cssText']='max-width:none;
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
font:'+_0x17ffd9+';
';

},_0x49a223=function(_0x5b1ae7){
var _0x1d82bf=_0x5b1ae7['a']['offsetWidth'],_0x6b6688=_0x1d82bf+0x64;
return _0x5b1ae7['f']['style']['width']=_0x6b6688+'px',_0x5b1ae7['c']['scrollLeft']=_0x6b6688,_0x5b1ae7['b']['scrollLeft']=_0x5b1ae7['b']['scrollWidth']+0x64,_0x5b1ae7['g']!==_0x1d82bf?(_0x5b1ae7['g']=_0x1d82bf,!0x0):!0x1;

},_0x11079b=function(_0x1d33a5,_0x4108e0){
function _0x1518cf(){
var _0x20d76a=_0xb7b86a;
_0x49a223(_0x20d76a)&&_0x20d76a['a']['parentNode']&&_0x4108e0(_0x20d76a['g']);

}var _0xb7b86a=_0x1d33a5;
_0x2059df(_0x1d33a5['b'],_0x1518cf),_0x2059df(_0x1d33a5['c'],_0x1518cf),_0x49a223(_0x1d33a5);

},_0x56ba5e=function(_0x1bf8ab,_0x3b77a8){
var _0x253654=_0x3b77a8||{

};
this['family']=_0x1bf8ab,this['style']=_0x253654['style']||'normal',this['weight']=_0x253654['weight']||'normal',this['stretch']=_0x253654['stretch']||'normal';

},_0x3ff419=function(){
return null===_0x3593db&&(_0x3593db=!!document['fonts']),_0x3593db;

},_0x201c5c=function(){
if(null===_0xe56cae){
var _0x4f1d97=document['createElement']('div');
try{
_0x4f1d97['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x5699f4){

}_0xe56cae=''!==_0x4f1d97['style']['font'];

}return _0xe56cae;

},_0x132004=function(_0x42e9c8,_0x3dd8fd){
return[_0x42e9c8['style'],_0x42e9c8['weight'],_0x201c5c()?_0x42e9c8['stretch']:'','100px',_0x3dd8fd]['join']('\x20');

},_0x580e5b=null,_0x5362a3=null,_0xe56cae=null,_0x3593db=null;
_0x56ba5e['prototype']['load']=function(_0x5037b9,_0x225841){
var _0x19e577=this,_0x1727bd=_0x5037b9||'BESbswy',_0x2e09e8=0x0,_0x4b8969=_0x225841||0xbb8,_0x553a3e=new Date()['getTime']();
return new Promise(function(_0xefd546,_0x4669b2){
var _0x50191b;
if(_0x50191b=_0x3ff419())null===_0x5362a3&&(_0x3ff419()&&/Apple/['test'](window['navigator']['vendor'])?(_0x50191b=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x5362a3=!!_0x50191b&&0x25b>parseInt(_0x50191b[0x1],0xa)):_0x5362a3=!0x1),_0x50191b=!_0x5362a3;
if(_0x50191b){
_0x50191b=new Promise(function(_0x773597,_0x2ac744){
function _0x266762(){
new Date()['getTime']()-_0x553a3e>=_0x4b8969?_0x2ac744(Error(''+_0x4b8969+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x132004(_0x19e577,'\x22'+_0x19e577['family']+'\x22'),_0x1727bd)['then'](function(_0x1597d6){
0x1<=_0x1597d6['length']?_0x773597():setTimeout(_0x266762,0x19);

},_0x2ac744);

}_0x266762();

});
var _0x2190a8=new Promise(function(_0x119455,_0x34df7d){
_0x2e09e8=setTimeout(function(){
_0x34df7d(Error(''+_0x4b8969+'ms\x20timeout\x20exceeded'));

},_0x4b8969);

});
Promise['race']([_0x2190a8,_0x50191b])['then'](function(){
clearTimeout(_0x2e09e8),_0xefd546(_0x19e577);

},_0x4669b2);

}else{
var _0x1b1111=function(){
function _0x2aa299(){
var _0x2d3ba8;
if(_0x2d3ba8=-0x1!=_0x2bdbe3&&-0x1!=_0x328a5d||-0x1!=_0x2bdbe3&&-0x1!=_0x19e87a||-0x1!=_0x328a5d&&-0x1!=_0x19e87a)(_0x2d3ba8=_0x2bdbe3!=_0x328a5d&&_0x2bdbe3!=_0x19e87a&&_0x328a5d!=_0x19e87a)||(null===_0x580e5b&&(_0x2d3ba8=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x580e5b=!!_0x2d3ba8&&(0x218>parseInt(_0x2d3ba8[0x1],0xa)||0x218===parseInt(_0x2d3ba8[0x1],0xa)&&0xb>=parseInt(_0x2d3ba8[0x2],0xa))),_0x2d3ba8=_0x580e5b&&(_0x2bdbe3==_0x233f3e&&_0x328a5d==_0x233f3e&&_0x19e87a==_0x233f3e||_0x2bdbe3==_0x50ee75&&_0x328a5d==_0x50ee75&&_0x19e87a==_0x50ee75||_0x2bdbe3==_0x32001a&&_0x328a5d==_0x32001a&&_0x19e87a==_0x32001a)),_0x2d3ba8=!_0x2d3ba8;
_0x2d3ba8&&(_0x184606['parentNode']&&_0x184606['parentNode']['removeChild'](_0x184606),clearTimeout(_0x2e09e8),_0xefd546(_0x19e577));

}function _0x4281ed(){
if(new Date()['getTime']()-_0x553a3e>=_0x4b8969)_0x184606['parentNode']&&_0x184606['parentNode']['removeChild'](_0x184606),_0x4669b2(Error(''+_0x4b8969+'ms\x20timeout\x20exceeded'));
else{
var _0x6d68e6=document['hidden'];
if(!0x0===_0x6d68e6||void 0x0===_0x6d68e6)_0x2bdbe3=_0x1e6606['a']['offsetWidth'],_0x328a5d=_0x2de378['a']['offsetWidth'],_0x19e87a=_0x1e84fa['a']['offsetWidth'],_0x2aa299();
_0x2e09e8=setTimeout(_0x4281ed,0x32);

}
}var _0x1e6606=new _0x38df2e(_0x1727bd),_0x2de378=new _0x38df2e(_0x1727bd),_0x1e84fa=new _0x38df2e(_0x1727bd),_0x2bdbe3=-0x1,_0x328a5d=-0x1,_0x19e87a=-0x1,_0x233f3e=-0x1,_0x50ee75=-0x1,_0x32001a=-0x1,_0x184606=document['createElement']('div');
_0x184606['dir']='ltr',_0x37a768(_0x1e6606,_0x132004(_0x19e577,'sans-serif')),_0x37a768(_0x2de378,_0x132004(_0x19e577,'serif')),_0x37a768(_0x1e84fa,_0x132004(_0x19e577,'monospace')),_0x184606['appendChild'](_0x1e6606['a']),_0x184606['appendChild'](_0x2de378['a']),_0x184606['appendChild'](_0x1e84fa['a']),document['body']['appendChild'](_0x184606),_0x233f3e=_0x1e6606['a']['offsetWidth'],_0x50ee75=_0x2de378['a']['offsetWidth'],_0x32001a=_0x1e84fa['a']['offsetWidth'],_0x4281ed(),_0x11079b(_0x1e6606,function(_0x5caaf6){
_0x2bdbe3=_0x5caaf6,_0x2aa299();

}),_0x37a768(_0x1e6606,_0x132004(_0x19e577,'\x22'+_0x19e577['family']+'\x22,sans-serif')),_0x11079b(_0x2de378,function(_0x527b0b){
_0x328a5d=_0x527b0b,_0x2aa299();

}),_0x37a768(_0x2de378,_0x132004(_0x19e577,'\x22'+_0x19e577['family']+'\x22,serif')),_0x11079b(_0x1e84fa,function(_0x3dfa4c){
_0x19e87a=_0x3dfa4c,_0x2aa299();

}),_0x37a768(_0x1e84fa,_0x132004(_0x19e577,'\x22'+_0x19e577['family']+'\x22,monospace'));

};
document['body']?_0x1b1111():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x3aafe0(){
document['removeEventListener']('DOMContentLoaded',_0x3aafe0),_0x1b1111();

}):document['attachEvent']('onreadystatechange',function _0x1c4fe5(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x1c4fe5),_0x1b1111();

});

}
});

},'object'===typeof module?module['exports']=_0x56ba5e:(window['FontFaceObserver']=_0x56ba5e,window['FontFaceObserver']['prototype']['load']=_0x56ba5e['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x56ba5e=document['createElement']('style'),_0x56ba5e['type']='text/css',_0x56ba5e['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x56ba5e),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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

}),ig['baked']=!0x0,ig['module']('game.entities.popups.settings')['requires']('impact.entity','game.entities.buttons.button-generic')['defines'](function(){
EntitySettings=ig['Entity']['extend']({
'container':new ig['Image']('media/graphics/ui/common/popup.png'),'buttonResumeImage':new ig['Image']('media/graphics/ui/common/btn-resume.png'),'buttonTextImage':new ig['Image']('media/graphics/ui/common/btn-settings.png'),'init':function(_0x1597d0,_0x12dcae,_0x4985f7){
this['parent'](_0x1597d0,_0x12dcae,_0x4985f7),this['callback']=_0x4985f7['callback'],this['callbackOkay']=this['callbackOkay']['bind'](this),this['callbackBGM']=this['callbackBGM']['bind'](this),this['callbackSFX']=this['callbackSFX']['bind'](this),this['animateInCompleted']=this['animateInCompleted']['bind'](this),this['animateOutCompleted']=this['animateOutCompleted']['bind'](this),this['zIndex']=ig['game']['entitiesZIndex']['Popup']+0xa,this['size']={
'x':this['container']['width'],'y':this['container']['height']
},this['containerPos']={
'x':0.5*ig['system']['width']-0.5*this['size']['x'],'y':0.5*ig['system']['height']-0.5*this['size']['y']
},this['alpha']=0x0,this['killed']=!0x1,this['bgmText']=_STRINGS['Settings']['BGM'],this['sfxText']=_STRINGS['Settings']['SFX'],this['textFormat']={
'align':'center','font':'52px\x20noir-pro-bold','fillStyle':'#ffffff','text':_STRINGS['Settings']['Header'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.16*this['size']['y']
},this['gradient']=ig['system']['context']['createRadialGradient'](0.5*ig['system']['width'],0.5*ig['system']['height'],0.3*ig['system']['height'],0.5*ig['system']['width'],0.5*ig['system']['height'],ig['system']['height']),this['gradient']['addColorStop'](0x0,'rgba(0,\x200,\x200,\x200)'),this['gradient']['addColorStop'](0x1,'rgba(0,\x200,\x200,\x200.8)'),this['buttonOkay']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonResumeImage'],'clickImage':null,'callback':this['callbackOkay'],'zIndex':this['zIndex']+0x2
}),this['buttonOkay']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonOkay']['size']['x'],this['buttonOkay']['pos']['y']=this['containerPos']['y']+0.84*this['size']['y']-0.5*this['buttonOkay']['size']['y'],this['buttonBGM']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonTextImage'],'clickImage':null,'callback':this['callbackBGM'],'zIndex':this['zIndex']+0x3
}),this['buttonBGM']['addText']({
'text':this['bgmText']
}),this['buttonBGM']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonBGM']['size']['x'],this['buttonBGM']['pos']['y']=this['containerPos']['y']+0.33*this['size']['y']-0.5*this['buttonBGM']['size']['y'],this['buttonSFX']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonTextImage'],'clickImage':null,'callback':this['callbackSFX'],'zIndex':this['zIndex']+0x3
}),this['buttonSFX']['addText']({
'text':this['sfxText']
}),this['buttonSFX']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonBGM']['size']['x'],this['buttonSFX']['pos']['y']=this['containerPos']['y']+0.57*this['size']['y']-0.5*this['buttonBGM']['size']['y'],this['buttonOkay']['enable'](!0x1),this['buttonBGM']['enable'](!0x1),this['buttonSFX']['enable'](!0x1),this['updateBGMButtonText'](),this['updateSFXButtonText'](),ig['game']['sortEntitiesDeferred'](),this['animateIn']();

},'draw':function(){
this['killed']||(ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['fillStyle']=this['gradient'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['drawContainer'](ig['system']['context']),ig['system']['context']['globalAlpha']=0x1);

},'drawContainer':function(_0x53919c){
var _0x1985a9=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
_0x53919c['translate'](this['pos']['x']+this['containerPos']['x']+this['container']['width']/0x2,this['pos']['y']+this['containerPos']['y']+this['container']['height']/0x2),_0x53919c['scale'](_0x1985a9,_0x1985a9),this['container']['draw'](-this['container']['width']/0x2,-this['container']['height']/0x2),this['drawText'](_0x1985a9),_0x53919c['resetTransform']();

},'drawText':function(){
ig['system']['context']['textAlign']=this['textFormat']['align'],ig['system']['context']['textBaseline']='middle',ig['system']['context']['font']=this['textFormat']['font'],ig['system']['context']['fillStyle']=this['textFormat']['fillStyle'],ig['system']['context']['fillText'](this['textFormat']['text'],0x0,0.35*-this['container']['height']);

},'update':function(){
this['parent'](),this['containerPos']={
'x':0.5*ig['system']['width']-0.5*this['size']['x'],'y':0.5*ig['system']['height']-0.5*this['size']['y']
},this['textFormat']['x']=this['containerPos']['x']+0.5*this['size']['x'],this['textFormat']['y']=this['containerPos']['y']+0.16*this['size']['y'],this['killed']||(this['updateButton'](),this['buttonOkay']['offsetY']=this['pos']['y'],this['buttonBGM']['offsetY']=this['pos']['y'],this['buttonSFX']['offsetY']=this['pos']['y'],this['buttonOkay']['alpha']=this['alpha'],this['buttonBGM']['alpha']=this['alpha'],this['buttonSFX']['alpha']=this['alpha']);

},'updateButton':function(){
var _0xcfb656=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
this['buttonOkay']['updateButtonScaling'](_0xcfb656,_0xcfb656),this['buttonBGM']['updateButtonScaling'](_0xcfb656,_0xcfb656),this['buttonSFX']['updateButtonScaling'](_0xcfb656,_0xcfb656);
var _0x38bc32=ig['system']['height']/0x2;
this['buttonOkay']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonOkay']['size']['x'],this['buttonOkay']['pos']['y']=_0x38bc32+0x6e*_0xcfb656,this['buttonBGM']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonBGM']['size']['x'],this['buttonBGM']['pos']['y']=_0x38bc32-0x6e*_0xcfb656,this['buttonSFX']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonBGM']['size']['x'],this['buttonSFX']['pos']['y']=this['buttonBGM']['pos']['y']+0x64*_0xcfb656;

},'callbackOkay':function(){
this['disableButtons'](),this['animateOut']();

},'callbackBGM':function(){
this['updateBGM']();

},'callbackSFX':function(){
this['updateSFX']();

},'updateBGM':function(){
var _0x2dfbf3;
_0x2dfbf3=0x0!=ig['game']['load']('music')?0x0:0.8,ig['game']['save']('music',_0x2dfbf3),ig['soundHandler']['bgmPlayer']['volume'](_0x2dfbf3),this['updateBGMButtonText']();

},'updateSFX':function(){
var _0x3309ac;
_0x3309ac=0x0!=ig['game']['load']('sound')?0x0:0.8,ig['game']['save']('sound',_0x3309ac),ig['soundHandler']['sfxPlayer']['volume'](_0x3309ac),this['updateSFXButtonText']();

},'updateBGMButtonText':function(){
0x0!=ig['game']['load']('music')?this['buttonBGM']['updateText'](this['bgmText']['replace']('%i',_STRINGS['Settings']['On'])):this['buttonBGM']['updateText'](this['bgmText']['replace']('%i',_STRINGS['Settings']['Off']));

},'updateSFXButtonText':function(){
0x0!=ig['game']['load']('sound')?this['buttonSFX']['updateText'](this['sfxText']['replace']('%i',_STRINGS['Settings']['On'])):this['buttonSFX']['updateText'](this['sfxText']['replace']('%i',_STRINGS['Settings']['Off']));

},'animateIn':function(){
ig['soundHandler']['sfxPlayer']['play']('popupSwing'),this['pos']['y']=0x64,this['tween']({
'pos':{
'x':0x0,'y':0x0
},'alpha':0x1
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateInCompleted']
})['start']();

},'animateInCompleted':function(){
this['enableButtons']();

},'enableButtons':function(){
this['buttonOkay']['enable'](!0x0),this['buttonBGM']['enable'](!0x0),this['buttonSFX']['enable'](!0x0);

},'disableButtons':function(){
this['buttonOkay']['enable'](!0x1),this['buttonBGM']['enable'](!0x1),this['buttonSFX']['enable'](!0x1);

},'animateOut':function(){
ig['soundHandler']['sfxPlayer']['play']('popupSwing'),this['tween']({
'pos':{
'x':0x0,'y':0x64
},'alpha':0x0
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateOutCompleted']
})['start']();

},'animateOutCompleted':function(){
this['callback']();

},'kill':function(){
this['killed']=!0x0,this['buttonOkay']['kill'](),this['buttonOkay']=null,this['buttonBGM']['kill'](),this['buttonBGM']=null,this['buttonSFX']['kill'](),this['animateOutCompleted']=this['animateInCompleted']=this['callbackOkay']=this['callback']=this['containerPos']=this['buttonSFX']=null,this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.title-controller')['requires']('impact.entity','game.entities.buttons.button-generic','game.entities.buttons.button-more-games','game.entities.popups.settings')['defines'](function(){
EntityTitleController=ig['Entity']['extend']({
'titleLogo':new ig['Image']('media/graphics/ui/title/title-logo.png'),'titleBackground':new ig['Image']('media/graphics/ui/title/title-background.png'),'titleLoading':new ig['Image']('media/graphics/splash/title-loading.png'),'loadingBar':new ig['Image']('media/graphics/splash/loading-bar.png'),'buttonIdleImage':new ig['Image']('media/graphics/ui/common/button.png'),'init':function(_0x1fc322,_0x427814,_0x301478){
this['parent'](_0x1fc322,_0x427814,_0x301478),this['zIndex']=ig['game']['entitiesZIndex']['Controller'],this['continueAnimatIn1']=this['continueAnimatIn1']['bind'](this),this['continueAnimatIn2']=this['continueAnimatIn2']['bind'](this),this['callbackPlay']=this['callbackPlay']['bind'](this),this['callbackSettings']=this['callbackSettings']['bind'](this),this['continueAnimatOut1']=this['continueAnimatOut1']['bind'](this),this['callbackRemoveSettings']=this['callbackRemoveSettings']['bind'](this),this['titleLogoPos']={
'x':0.34*ig['system']['width'],'y':0.24*ig['system']['height']-0.5*this['titleLogo']['height']
},this['titleLogoAlpha']=0x0,this['loadingBarAlpha']=0x1,this['trackRotation']=-0xa,this['buttonPlay']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonIdleImage'],'clickImage':null,'callback':this['callbackPlay'],'zIndex':this['zIndex']+0x3
}),this['buttonPlay']['pos']['x']=0.34*ig['system']['width']-0.5*this['buttonPlay']['size']['x'],this['buttonPlay']['pos']['y']=0.5*ig['system']['height']-0.5*this['buttonPlay']['size']['y'],this['buttonPlay']['alpha']=0x0,this['buttonPlay']['offsetY']=0x64,this['buttonPlay']['addText']({
'text':_STRINGS['Title']['Play']
}),this['buttonPlay']['enable'](!0x1),this['buttonSettings']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonIdleImage'],'clickImage':null,'callback':this['callbackSettings'],'zIndex':this['zIndex']+0x3
}),this['buttonSettings']['pos']['x']=0.34*ig['system']['width']-0.5*this['buttonSettings']['size']['x'],this['buttonSettings']['pos']['y']=0.66*ig['system']['height']-0.5*this['buttonSettings']['size']['y'],this['buttonSettings']['alpha']=0x0,this['buttonSettings']['offsetY']=0x64,this['buttonSettings']['addText']({
'text':_STRINGS['Title']['Settings']
}),this['buttonSettings']['enable'](!0x1),this['buttonFullscreen']=this['buttonFullscreen']=ig['game']['spawnEntity'](ig['FullscreenButton'],0xa,0xa,{
'enterImage':new ig['Image']('media/graphics/ui/common/btn-expand.png'),'exitImage':new ig['Image']('media/graphics/ui/common/btn-shrink.png')
}),this['buttonFullscreen']['alpha']=0x0,this['titleLoadingPos']={
'x':0.5*ig['system']['width']-0.5*this['titleLoading']['width'],'y':0.4*ig['system']['height']-0.5*this['titleLoading']['height']
},this['loadingBarPos']={
'x':0.5*ig['system']['width']-0.5*this['loadingBar']['width'],'y':0.7*ig['system']['height']-0.5*this['loadingBar']['height']
},_SETTINGS['MoreGames']['Enabled']?(this['buttonMoreGames']=ig['game']['spawnEntity'](EntityButtonMoreGames,0.34*ig['system']['width'],0.82*ig['system']['height'],{
'idleImage':this['buttonIdleImage'],'clickImage':null,'zIndex':this['zIndex']+0x3
}),this['buttonMoreGames']['alpha']=0x0,this['buttonMoreGames']['addText']({
'text':_STRINGS['Title']['MoreGames']
}),this['buttonMoreGames']['enable'](!0x1)):(this['buttonPlay']['pos']['y']+=0x3c,this['buttonSettings']['pos']['y']+=0x3c),ig['game']['gameEnded']=!0x1;

},'ready':function(){
this['parent'](),ig['game']['firstLoad']&&!_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&!_SETTINGS['Branding']['Splash']['Enabled']?(ig['game']['firstLoad']=!0x1,this['animateIn']()):(this['titleLogoAlpha']=this['loadingBarAlpha']=0x0,this['alternateAnimateIn']());

},'update':function(){
this['parent'](),this['updateElements']();

},'isTweening':!0x0,'updateElements':function(){
this['titleLoadingPos']={
'x':0.5*ig['system']['width']-0.5*this['titleLoading']['width'],'y':0.4*ig['system']['height']-0.5*this['titleLoading']['height']
},this['loadingBarPos']={
'x':0.5*ig['system']['width']-0.5*this['loadingBar']['width'],'y':0.7*ig['system']['height']-0.5*this['loadingBar']['height']
},this['titleLogoPos']={
'x':0.34*ig['system']['width'],'y':0.24*ig['system']['height']-0.5*this['titleLogo']['height']
};
var _0x428abb=0.34*ig['system']['width']-0.5*this['buttonPlay']['size']['x'];
1.7<ig['responsive']['scaleY']&&(this['titleLogoPos']['x']=ig['system']['width']/0x2,_0x428abb=0.5*ig['system']['width']-0.5*this['buttonPlay']['size']['x']);
var _0x5f1cb0=0x4<ig['responsive']['scaleY']?0x4:ig['responsive']['scaleY'];
this['buttonPlay']['updateButtonScaling'](_0x5f1cb0,_0x5f1cb0),this['buttonSettings']['updateButtonScaling'](_0x5f1cb0,_0x5f1cb0),this['buttonPlay']['pos']['x']=_0x428abb,this['buttonPlay']['pos']['y']=0.5*ig['system']['height'],this['buttonSettings']['pos']['x']=_0x428abb,this['buttonSettings']['pos']['y']=this['buttonPlay']['pos']['y']+0x64*ig['responsive']['scaleY'];

},'draw':function(){
this['parent'](),this['drawBackground'](ig['system']['context']),ig['system']['context']['globalAlpha']=0x1-this['titleLogoAlpha'],0x0<this['loadingBarAlpha']&&(ig['system']['context']['globalAlpha']=this['loadingBarAlpha'],this['titleLoading']['draw'](this['titleLoadingPos']['x'],this['titleLoadingPos']['y']),this['loadingBar']['draw'](this['loadingBarPos']['x'],this['loadingBarPos']['y']),ig['system']['context']['globalAlpha']=0x1),ig['system']['context']['globalAlpha']=this['titleLogoAlpha'],this['drawTitle'](ig['system']['context']),ig['system']['context']['globalAlpha']=0x1;

},'drawTitle':function(_0x453b62){
var _0x471e34=1.7<ig['responsive']['scaleY']?0x1+ig['responsive']['scaleY']-1.7:0x1;
1.9<_0x471e34&&(_0x471e34=1.9),_0x453b62['translate'](this['titleLogoPos']['x'],this['titleLogoPos']['y']),_0x453b62['scale'](_0x471e34,_0x471e34),this['titleLogo']['draw'](-this['titleLogo']['width']/0x2,0x0),_0x453b62['resetTransform']();

},'drawBackground':function(_0x1aa903){
var _0x67ca54=ig['system']['height']/this['titleBackground']['height'],_0x22a938=this['titleBackground']['width']*_0x67ca54,_0x34322c=this['titleBackground']['height']*_0x67ca54,_0x5cb661=0.4*_0x22a938>ig['system']['width']?ig['system']['width']/0x2-0x3ca*_0x67ca54:ig['system']['width']-_0x22a938,_0x2b5132=0x0;
_0x22a938<ig['system']['width']?(_0x67ca54=ig['system']['width']/this['titleBackground']['width'],_0x22a938=this['titleBackground']['width']*_0x67ca54,_0x34322c=this['titleBackground']['height']*_0x67ca54,_0x5cb661=ig['system']['width']-_0x22a938,_0x2b5132=ig['system']['height']<_0x34322c/0x2?-_0x34322c/0x2:ig['system']['height']-_0x34322c):0.2*_0x22a938>ig['system']['width']&&(_0x5cb661=ig['system']['width']/0x2-0x3d4*_0x67ca54),_0x1aa903['drawImage'](this['titleBackground']['data'],_0x5cb661,_0x2b5132,_0x22a938,_0x34322c);

},'enableButtons':function(){
this['buttonPlay']['enable'](!0x0),this['buttonSettings']['enable'](!0x0),_SETTINGS['MoreGames']['Enabled']&&this['buttonMoreGames']['enable'](!0x0),this['isTweening']=!0x1;

},'disableButtons':function(){
this['buttonPlay']['enable'](!0x1),this['buttonSettings']['enable'](!0x1),_SETTINGS['MoreGames']['Enabled']&&this['buttonMoreGames']['enable'](!0x1);

},'animateIn':function(){
this['isTweening']=!0x0,this['animationTween']=this['tween']({
'loadingBarAlpha':0x0,'titleLogoAlpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['continueAnimatIn1']
}),this['animationTween']['start']();

},'alternateAnimateIn':function(){
this['isTweening']=!0x0,this['animationTween']=this['tween']({
'titleLogoAlpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['continueAnimatIn1']
}),this['animationTween']['start']();

},'continueAnimatIn1':function(){
this['buttonPlay']['pos']['y']+=0x64,this['buttonSettings']['pos']['y']+=0x64,this['animateButtonPlay'](),this['animateButtonFullScreen'](),this['tween']({

},0.1,{
'onComplete':this['animateButtonSettings']['bind'](this)
})['start'](),_SETTINGS['MoreGames']['Enabled']&&(this['buttonMoreGames']['pos']['y']+=0x64,this['tween']({

},0.2,{
'onComplete':this['animateButtonMoreGames']['bind'](this)
})['start']());

},'continueAnimatIn2':function(){
this['enableButtons']();

},'animateButtonFullScreen':function(){
this['buttonFullscreen']['tween']({
'alpha':0x1
},0.5,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut']
})['start']();

},'animateButtonPlay':function(){
this['animateButtonIn'](this['buttonPlay']);

},'animateButtonSettings':function(){
this['animateButtonIn'](this['buttonSettings'],_SETTINGS['MoreGames']['Enabled']?null:this['continueAnimatIn2']);

},'animateButtonMoreGames':function(){
this['animateButtonIn'](this['buttonMoreGames'],this['continueAnimatIn2']);

},'animateOut':function(){
ig['soundHandler']['sfxPlayer']['play']('screenSwoosh'),this['animationTween']=this['tween']({
'titleLogoAlpha':0x0
},0.6,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['continueAnimatOut1']
}),this['animationTween']['start'](),this['buttonFullscreen']['tween']({
'alpha':0x0
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut']
})['start'](),this['animateButtonOut'](this['buttonPlay']),this['animateButtonOut'](this['buttonSettings']),_SETTINGS['MoreGames']['Enabled']&&this['animateButtonOut'](this['buttonMoreGames']);

},'continueAnimatOut1':function(){
this['initNextLevel']();

},'animateButtonIn':function(_0x2e1521,_0x4e570e){
this['animateButton'](_0x2e1521,_0x4e570e,0x1,0x0);

},'animateButtonOut':function(_0x1d88c8,_0x55546c){
this['animateButton'](_0x1d88c8,_0x55546c,0x0,0x64);

},'animateButton':function(_0x5abad5,_0x15587a,_0x2a74a0,_0x541741){
ig['soundHandler']['sfxPlayer']['play']('buttonSwoosh'),_0x5abad5['tween']({
'alpha':_0x2a74a0,'offsetY':_0x541741
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':_0x15587a
})['start']();

},'initNextLevel':function(){
ig['game']['director']['nextLevel']();

},'callbackPlay':function(){
this['animateOut'](),this['disableButtons']();

},'callbackSettings':function(){
this['disableButtons'](),this['popupSettings']=ig['game']['spawnEntity'](EntitySettings,0x0,0x0,{
'callback':this['callbackRemoveSettings']
});

},'callbackRemoveSettings':function(){
this['popupSettings']['kill'](),this['popupSettings']=null,this['enableButtons']();

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.title')['requires']('impact.image','game.entities.controllers.title-controller','game.entities.pointer')['defines'](function(){
LevelTitle={
'entities':[{
'type':'EntityTitleController','x':0x29c,'y':0xe0
},{
'type':'EntityPointer','x':0x218,'y':0xc8
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.ui.map-select')['requires']('impact.entity')['defines'](function(){
EntityMapSelect=ig['Entity']['extend']({
'mapBG':new ig['Image']('media/graphics/ui/difficulty-select/mapbg.png'),'mapBGTop':new ig['Image']('media/graphics/ui/difficulty-select/mapbg-top.png'),'endLine':new ig['Image']('media/graphics/ui/game/end-line.png'),'startLine':new ig['Image']('media/graphics/ui/game/start-line.png'),'init':function(_0x561a81,_0x467029,_0x1505e2){
this['parent'](_0x561a81,_0x467029,_0x1505e2),this['endLinePattern']=ig['system']['context']['createPattern'](this['endLine']['data'],'repeat'),this['startLinePattern']=ig['system']['context']['createPattern'](this['startLine']['data'],'repeat'),this['roadTrackFillColor']='#ffffff',this['roadTrackOutlineColor']='#000000',this['gridGradientColorStop1']='#ffffff80',this['gridGradientColorStop2']='#0E132300',this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['size']={
'x':this['mapBG']['width'],'y':this['mapBG']['height']
},this['alpha']=0x1,this['updateScale'](0x1),this['gridSize']=0x1e,this['gridCount']=0xc,this['mapXMax']=0xa8,this['mapYMax']=0x130,this['gridLength']=this['gridSize']*this['gridCount'],this['prevImagePosY']=this['prevImagePosX']=this['mapImagePosY']=this['mapImagePosX']=this['gridPosY']=this['gridPosX']=0x0,this['animDistance']=0xfa,this['prevPos']={
'x':this['pos']['x'],'y':this['pos']['y']
},this['prevMapCount']=ig['game']['trackCount']-0x1,this['currentMapCount']=ig['game']['trackCount']-0x1,this['mapCount']=ig['game']['levelData']['getTotalEnabledTracks'](),this['currentMapAlpha']=0x1,this['determineHorVerImageCount'](),this['cvst']=document['createElement']('canvas'),this['cvst']['width']=this['canvasWidth'],this['cvst']['height']=this['canvasHeigt'],this['ctxt']=this['cvst']['getContext']('2d'),this['initRoadImages'](),this['updateGradientAndGridStartingPos']();

},'determineHorVerImageCount':function(){
this['maxCanvasVerImageCount']=this['maxCanvasHorImageCount']=this['mapCount'],this['canvasWidth']=ig['system']['width'],this['canvasHeigt']=ig['system']['height'];
for(var _0x1d2f53=0x1,_0x223cc3=0x0;
this['maxCanvasVerImageCount']*this['size']['y']>this['canvasHeigt'];
)this['canvasWidth']=ig['system']['width']+ig['system']['width']*Math['floor'](_0x1d2f53/0x2),this['canvasHeigt']=ig['system']['height']+ig['system']['height']*Math['floor'](_0x223cc3/0x2),this['maxCanvasHorImageCount']=Math['floor'](this['canvasWidth']/this['size']['x']),this['maxCanvasVerImageCount']=Math['ceil'](this['mapCount']/this['maxCanvasHorImageCount']),_0x1d2f53++,_0x223cc3++;

},'updateMapImage':function(){
this['currentMapCount']=ig['game']['trackCount']-0x1;

},'initRoadImages':function(){
for(var _0x570521=0x0;
_0x570521<this['mapCount'];
_0x570521++)this['initRoadImage'](_0x570521);

},'initRoadImage':function(_0x4a4e64){
this['mapPoints']=[{
'x':0x0,'y':0x0
}],this['maxY']=this['minY']=this['maxX']=this['minX']=0x0;
var _0x2efba2=ig['game']['levelData']['getLevelData'](_0x4a4e64+0x1);
this['roadSegments']=_0x2efba2['segments'],this['endLineSegment']=_0x2efba2['endLineSegment'];
for(_0x2efba2=0x1;
_0x2efba2<this['roadSegments']['length']&&this['roadSegments'][_0x2efba2]!=this['endLineSegment'];
_0x2efba2++){
var _0x54d5b4=this['roadSegments'][_0x2efba2]['segmentRotation']*(Math['PI']/0xb4);
this['mapPoints']['push']({
'x':this['mapPoints'][_0x2efba2-0x1]['x']+Math['sin'](_0x54d5b4),'y':this['mapPoints'][_0x2efba2-0x1]['y']-Math['cos'](_0x54d5b4)
}),this['updateXY'](this['mapPoints'][_0x2efba2]);

}this['horLength']=this['maxX']-this['minX'],this['verLength']=this['maxY']-this['minY'],this['sizeRatio']=this['mapXMax']/this['mapYMax'],this['mapRatio']=this['horLength']/this['verLength'],this['mapSizeMultiplier']=0x1,this['mapSizeMultiplier']=this['sizeRatio']>this['mapRatio']?this['mapYMax']/this['verLength']:this['mapXMax']/this['horLength'],_0x2efba2=_0x4a4e64%this['maxCanvasHorImageCount']*this['size']['x'],_0x4a4e64=Math['floor'](_0x4a4e64/this['maxCanvasHorImageCount'])*this['size']['y'],this['mapPos']={
'x':_0x2efba2+0.5*this['size']['x']-(this['minX']+0.5*this['horLength'])*this['mapSizeMultiplier'],'y':_0x4a4e64+0.5*this['size']['y']+0.5*this['verLength']*this['mapSizeMultiplier']
},this['ctxt']['save'](),this['ctxt']['translate'](_0x2efba2+0.5*this['size']['x'],_0x4a4e64+0.5*this['size']['y']),this['ctxt']['rotate'](0.39*Math['PI']),this['ctxt']['translate'](-(_0x2efba2+0.5*this['size']['x']),-(_0x4a4e64+0.5*this['size']['y'])),this['ctxt']['lineWidth']=0x12*this['mapSizeMultiplier'],this['ctxt']['beginPath'](),this['ctxt']['moveTo'](this['mapPoints'][0x0]['x']+this['mapPos']['x'],this['mapPoints'][0x0]['y']+this['mapPos']['y']);
for(_0x2efba2=0x1;
_0x2efba2<this['mapPoints']['length']-0x2;
_0x2efba2++)this['ctxt']['lineTo'](this['mapPoints'][_0x2efba2]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],this['mapPoints'][_0x2efba2]['y']*this['mapSizeMultiplier']+this['mapPos']['y']);
this['ctxt']['strokeStyle']=this['roadTrackOutlineColor'],this['ctxt']['stroke'](),this['ctxt']['closePath'](),this['ctxt']['lineWidth']=0xe*this['mapSizeMultiplier'],this['ctxt']['beginPath'](),this['ctxt']['moveTo'](this['mapPoints'][0x3]['x']+this['mapPos']['x'],this['mapPoints'][0x3]['y']+this['mapPos']['y']);
for(_0x2efba2=0x4;
_0x2efba2<this['mapPoints']['length']-0x5;
_0x2efba2++)this['ctxt']['lineTo'](this['mapPoints'][_0x2efba2]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],this['mapPoints'][_0x2efba2]['y']*this['mapSizeMultiplier']+this['mapPos']['y']);
this['ctxt']['strokeStyle']=this['roadTrackFillColor'],this['ctxt']['stroke'](),this['ctxt']['closePath'](),this['ctxt']['beginPath'](),this['ctxt']['moveTo'](this['mapPoints'][0x0]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],this['mapPoints'][0x0]['y']*this['mapSizeMultiplier']+this['mapPos']['y']),this['ctxt']['lineTo'](this['mapPoints'][0xa]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],this['mapPoints'][0xa]['y']*this['mapSizeMultiplier']+this['mapPos']['y']),this['ctxt']['strokeStyle']=this['startLinePattern'],this['ctxt']['lineWidth']=0xe*this['mapSizeMultiplier'],this['ctxt']['stroke'](),this['ctxt']['closePath'](),this['ctxt']['beginPath'](),this['ctxt']['moveTo'](this['mapPoints'][this['mapPoints']['length']-0x3]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],this['mapPoints'][this['mapPoints']['length']-0x3]['y']*this['mapSizeMultiplier']+this['mapPos']['y']),this['ctxt']['lineTo'](this['mapPoints'][this['mapPoints']['length']-0xd]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],this['mapPoints'][this['mapPoints']['length']-0xd]['y']*this['mapSizeMultiplier']+this['mapPos']['y']),this['ctxt']['strokeStyle']=this['endLinePattern'],this['ctxt']['lineWidth']=0xe*this['mapSizeMultiplier'],this['ctxt']['stroke'](),this['ctxt']['closePath'](),this['ctxt']['restore']();

},'updateScale':function(_0x235c66){
this['scale']=_0x235c66;

},'createGradient':function(){
this['grd']=ig['system']['context']['createRadialGradient'](0x0,0x0,0x0,0x0,0x0,this['size']['x']/0x2),this['grd']['addColorStop'](0x0,this['gridGradientColorStop1']),this['grd']['addColorStop'](0.8,this['gridGradientColorStop2']);

},'updateXY':function(_0xcd045){
this['minX']>_0xcd045['x']?this['minX']=_0xcd045['x']:this['maxX']<_0xcd045['x']&&(this['maxX']=_0xcd045['x']),this['minY']>_0xcd045['y']?this['minY']=_0xcd045['y']:this['maxY']<_0xcd045['y']&&(this['maxY']=_0xcd045['y']);

},'update':function(){
this['parent']();
if(this['prevPos']['x']!=this['pos']['x']||this['prevPos']['y']!=this['pos']['y'])this['prevPos']['x']=this['pos']['x'],this['prevPos']['y']=this['pos']['y'],this['updateGradientAndGridStartingPos']();
this['cx']=this['pos']['x']+this['size']['x']/0x2,this['cy']=this['pos']['y']+this['size']['y']/0x2;

},'moveLeft':function(){
this['prevMapCount']=this['currentMapCount'],this['currentMapCount']--,0x0>this['currentMapCount']&&(this['currentMapCount']=this['mapCount']-0x1),this['prevImagePosY']=this['prevImagePosX']=0x0,this['mapImagePosY']=this['mapImagePosX']=this['animDistance'],this['animationTween']=this['tween']({
'gridPosX':this['gridPosX']-this['animDistance'],'gridPosY':this['gridPosY']-this['animDistance'],'prevImagePosX':-this['animDistance'],'prevImagePosY':-this['animDistance'],'mapImagePosX':0x0,'mapImagePosY':0x0
},0.6,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
}),this['animationTween']['start'](),this['animateAlpha']();

},'moveRight':function(){
this['prevMapCount']=this['currentMapCount'],this['currentMapCount']++,this['currentMapCount']>=this['mapCount']&&(this['currentMapCount']=0x0),this['prevImagePosY']=this['prevImagePosX']=0x0,this['mapImagePosX']=-this['animDistance'],this['mapImagePosY']=-this['animDistance'],this['animationTween']=this['tween']({
'gridPosX':this['gridPosX']+this['animDistance'],'gridPosY':this['gridPosY']+this['animDistance'],'prevImagePosX':this['animDistance'],'prevImagePosY':this['animDistance'],'mapImagePosX':0x0,'mapImagePosY':0x0
},0.6,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
}),this['animationTween']['start'](),this['animateAlpha']();

},'animateAlpha':function(){
this['currentMapAlpha']=0x0,this['tween']({
'currentMapAlpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
})['start']();

},'draw':function(){
this['parent'](),ig['system']['context']['save'](),ig['system']['context']['globalAlpha']=this['alpha'];
var _0xd1d4ed=this['size']['x']/0x2,_0x5829b9=this['size']['y']/0x2;
ig['system']['context']['translate'](this['pos']['x']+_0xd1d4ed,this['pos']['y']+_0x5829b9),ig['system']['context']['scale'](this['scale'],this['scale']),this['mapBG']['draw'](-_0xd1d4ed,-_0x5829b9),ig['system']['context']['beginPath'](),ig['system']['context']['rect'](-_0xd1d4ed+0x5,-_0x5829b9+0x5,this['size']['x']-0xa,this['size']['y']-0xa),ig['system']['context']['clip'](),ig['system']['context']['closePath'](),this['drawGrid'](0x0,0x0),this['drawRoad'](-_0xd1d4ed,-_0x5829b9),ig['system']['context']['globalAlpha']=this['alpha'],this['mapBGTop']['draw'](-_0xd1d4ed,-_0x5829b9),ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['restore']();

},'drawRoad':function(_0x3fbfeb,_0x911daf){
ig['system']['context']['globalAlpha']=this['alpha']*this['currentMapAlpha'],ig['system']['context']['drawImage'](this['cvst'],this['currentMapCount']%this['maxCanvasHorImageCount']*this['size']['x'],Math['floor'](this['currentMapCount']/this['maxCanvasHorImageCount'])*this['size']['y'],this['size']['x'],this['size']['y'],_0x3fbfeb+this['mapImagePosX'],_0x911daf+this['mapImagePosY'],this['size']['x'],this['size']['y']),ig['system']['context']['globalAlpha']=this['alpha']*(0x1-this['currentMapAlpha']),ig['system']['context']['drawImage'](this['cvst'],this['prevMapCount']%this['maxCanvasHorImageCount']*this['size']['x'],Math['floor'](this['prevMapCount']/this['maxCanvasHorImageCount'])*this['size']['y'],this['size']['x'],this['size']['y'],_0x3fbfeb+this['prevImagePosX'],_0x911daf+this['prevImagePosY'],this['size']['x'],this['size']['y']);

},'updateGradientAndGridStartingPos':function(_0x5850ef,_0x3cc192){
this['createGradient'](_0x5850ef,_0x3cc192),this['gridHorStartingPos']={
'x':0.5*-this['gridLength'],'y':0.5*-this['gridLength']+this['gridSize']
},this['gridVerStartingPos']={
'x':0.5*-this['gridLength']+this['gridSize'],'y':0.5*-this['gridLength']
};

},'drawGrid':function(_0x1a3153,_0xf7ad7a){
ig['system']['context']['save'](),ig['system']['context']['lineWidth']=0x2,ig['system']['context']['strokeStyle']=this['grd'];
for(var _0x12c3e8=0x0;
_0x12c3e8<this['gridCount']-0x1;
_0x12c3e8++)ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['gridHorStartingPos']['x']+_0x1a3153+this['gridPosX']%this['gridSize'],this['gridHorStartingPos']['y']+_0xf7ad7a+_0x12c3e8*this['gridSize']+this['gridPosY']%this['gridSize']),ig['system']['context']['lineTo'](this['gridHorStartingPos']['x']+_0x1a3153+this['gridLength']+this['gridPosX']%this['gridSize'],this['gridHorStartingPos']['y']+_0xf7ad7a+_0x12c3e8*this['gridSize']+this['gridPosY']%this['gridSize']),ig['system']['context']['closePath'](),ig['system']['context']['stroke'](),ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['gridVerStartingPos']['x']+_0x1a3153+_0x12c3e8*this['gridSize']+this['gridPosX']%this['gridSize'],this['gridVerStartingPos']['y']+_0xf7ad7a+this['gridPosY']%this['gridSize']),ig['system']['context']['lineTo'](this['gridVerStartingPos']['x']+_0x1a3153+_0x12c3e8*this['gridSize']+this['gridPosX']%this['gridSize'],this['gridVerStartingPos']['y']+_0xf7ad7a+this['gridLength']+this['gridPosY']%this['gridSize']),ig['system']['context']['closePath'](),ig['system']['context']['stroke']();
ig['system']['context']['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.rank-name-container')['requires']('impact.entity')['defines'](function(){
EntityRankNameContainer=ig['Entity']['extend']({
'rankImages':[new ig['Image']('media/graphics/ui/common/rank-gold.png'),new ig['Image']('media/graphics/ui/common/rank-slver.png'),new ig['Image']('media/graphics/ui/common/rank-bronze.png')],'init':function(_0xd32b8b,_0x52d747,_0x30862d){
this['parent'](_0xd32b8b,_0x52d747,_0x30862d),this['alpha']=0x1,this['zIndex']=_0x30862d['zIndex'],this['containerFill']=_0x30862d['containerFill'],this['textFill']=_0x30862d['textFill'],this['leftText']=_0x30862d['leftText']?_0x30862d['leftText']:null,this['rightText']=_0x30862d['rightText']?_0x30862d['rightText']:null,this['centerText']=_0x30862d['centerText']?_0x30862d['centerText']:null,this['size']=_0x30862d['size'],this['offset']={
'x':0x0,'y':0x0
},this['updateScale'](0x1),this['rankImageEnabled']=!0x1,this['rankImage']=this['rankImages'][0x0],this['rankImagePos']={
'x':0x0,'y':0x0
},this['textFormatLeft']={
'align':'center','font':'26px\x20noir-pro-bold','fillStyle':this['textFill'],'text':this['leftText'],'x':0.1*this['size']['x'],'y':0x0
},this['textFormatRight']={
'align':'left','font':'26px\x20noir-pro-bold','fillStyle':this['textFill'],'text':this['rightText'],'x':0.71*this['size']['x'],'y':0x0
},this['textFormatCenter']={
'align':'center','font':'26px\x20noir-pro-bold','fillStyle':this['textFill'],'text':this['centerText'],'x':0.5*this['size']['x'],'y':0x0
};

},'updateScale':function(_0x41ce02){
this['scale']=_0x41ce02;

},'addRankImage':function(_0x4bff2d){
this['rankImageEnabled']=!0x0,this['rankImage']=this['rankImages'][_0x4bff2d],this['rankImagePos']['x']=0xc,this['rankImagePos']['y']=0.5*this['size']['y']-0.5*this['rankImage']['height'];

},'addMiddleRankImage':function(_0x4ef4da){
this['rankImageEnabled']=!0x0,this['rankImage']=this['rankImages'][_0x4ef4da],this['rankImagePos']['x']=0.5*this['size']['x']-0x34,this['rankImagePos']['y']=0.5*this['size']['y']-0.48*this['rankImage']['height'];

},'removeRankImage':function(){
this['rankImageEnabled']=!0x1;

},'updateTextFormatForLevelSelect':function(_0x48b0b4,_0x4e7543){
this['textFormatRight']['align']='center',this['textFormatRight']['x']=0.82*this['size']['x'],this['textFormatLeft']['x']=0.21*this['size']['x'],this['textFormatCenter']['text']=_0x48b0b4,this['textFormatRight']['text']=_0x4e7543;

},'draw':function(){
this['parent'](),ig['system']['context']['save'](),ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['fillStyle']=this['containerFill'];
var _0x19658f=this['size']['x']/0x2,_0x158d79=this['size']['y']/0x2;
ig['system']['context']['translate'](this['pos']['x']+_0x19658f+this['offset']['x'],this['pos']['y']+_0x158d79+this['offset']['y']),ig['system']['context']['scale'](this['scale'],this['scale']),ig['system']['context']['fillRect'](-_0x19658f,-_0x158d79,this['size']['x'],this['size']['y']),this['drawText'](this['textFormatLeft'],-_0x19658f,0x0),this['drawText'](this['textFormatCenter'],-_0x19658f,0x0),this['drawText'](this['textFormatRight'],-_0x19658f,0x0),this['rankImageEnabled']&&this['rankImage']['draw'](this['rankImagePos']['x']-_0x19658f,this['rankImagePos']['y']-_0x158d79),ig['system']['context']['restore']();

},'drawText':function(_0xe37d9c,_0x5a22b9,_0x3bedf3){
null!=_0xe37d9c['text']&&(ig['system']['context']['textAlign']=_0xe37d9c['align'],ig['system']['context']['textBaseline']='middle',ig['system']['context']['font']=_0xe37d9c['font'],ig['system']['context']['fillStyle']=_0xe37d9c['fillStyle'],ig['system']['context']['fillText'](_0xe37d9c['text'],_0xe37d9c['x']+(_0x5a22b9||0x0),_0xe37d9c['y']+(_0x3bedf3||0x0)));

},'kill':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.difficulty-select-controller')['requires']('impact.entity','game.entities.buttons.button-generic','game.entities.ui.map-select','game.entities.popups.rank-name-container')['defines'](function(){
EntityDifficultySelectController=ig['Entity']['extend']({
'titleBackground':new ig['Image']('media/graphics/ui/title/title-background.png'),'backgroundSide':new ig['Image']('media/graphics/ui/difficulty-select/bg-side.png'),'buttonIdleImage':new ig['Image']('media/graphics/ui/common/button.png'),'buttonLeftImage':new ig['Image']('media/graphics/ui/common/btn-left.png'),'buttonRightImage':new ig['Image']('media/graphics/ui/common/btn-right.png'),'buttonHomeImage':new ig['Image']('media/graphics/ui/common/btn-home.png'),'grid':new ig['Image']('media/graphics/ui/common/grid.png'),'init':function(_0x2856e5,_0x3f9d8d,_0x4c229f){
this['parent'](_0x2856e5,_0x3f9d8d,_0x4c229f),this['levelScoreData']=ig['game']['load']('levelScoreData'),this['continueAnimatIn1']=this['continueAnimatIn1']['bind'](this),this['callbackStart']=this['callbackStart']['bind'](this),this['callbackLeft']=this['callbackLeft']['bind'](this),this['callbackRight']=this['callbackRight']['bind'](this),this['callbackHome']=this['callbackHome']['bind'](this),this['animateChangeTrack2Out']=this['animateChangeTrack2Out']['bind'](this),this['animateChangeTrack2In']=this['animateChangeTrack2In']['bind'](this),this['animateChangeTrackCompleted']=this['animateChangeTrackCompleted']['bind'](this),this['callbackAlternateAnimOutCompleted']=this['callbackAlternateAnimOutCompleted']['bind'](this),this['continueAnimatOut1']=this['continueAnimatOut1']['bind'](this),this['continueAnimatOut2']=this['continueAnimatOut2']['bind'](this),this['continueAnimatOut3']=this['continueAnimatOut3']['bind'](this),this['zIndex']=ig['game']['entitiesZIndex']['Controller'],this['gridAlpha']=this['gradientAlpha']=this['alpha']=0x0,this['uiAnimatingPos']={
'x':0xf,'y':-0x32
},this['buttonStart']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonIdleImage'],'clickImage':null,'callback':this['callbackStart'],'zIndex':this['zIndex']+0x3
}),this['buttonStartPos']={
'x':0.7*ig['system']['width']-0.5*this['buttonStart']['size']['x'],'y':0.88*ig['system']['height']-0.5*this['buttonStart']['size']['y']
},this['buttonStart']['alpha']=0x0,this['buttonStart']['addText']({
'text':_STRINGS['DifficultySelect']['Start']
}),this['buttonStart']['enable'](!0x1),this['buttonStart']['pos']['x']=this['buttonStartPos']['x'],this['buttonStart']['pos']['y']=this['buttonStartPos']['y'],this['buttonLeft']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonLeftImage'],'clickImage':null,'callback':this['callbackLeft'],'zIndex':this['zIndex']+0x3
}),this['buttonLeftPos']={
'x':0.47*ig['system']['width']-0.5*this['buttonLeft']['size']['x'],'y':0.44*ig['system']['height']-0.5*this['buttonLeft']['size']['y']
},this['buttonLeft']['alpha']=0x0,this['buttonLeft']['enable'](!0x1),this['buttonLeft']['pos']['x']=this['buttonLeftPos']['x'],this['buttonLeft']['pos']['y']=this['buttonLeftPos']['y'],this['buttonRight']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonRightImage'],'clickImage':null,'callback':this['callbackRight'],'zIndex':this['zIndex']+0x3
}),this['buttonRightPos']={
'x':0.93*ig['system']['width']-0.5*this['buttonRight']['size']['x'],'y':0.44*ig['system']['height']-0.5*this['buttonRight']['size']['y']
},this['buttonRight']['alpha']=0x0,this['buttonRight']['enable'](!0x1),this['buttonRight']['pos']['x']=this['buttonRightPos']['x'],this['buttonRight']['pos']['y']=this['buttonRightPos']['y'],this['buttonHome']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonHomeImage'],'clickImage':null,'callback':this['callbackHome'],'zIndex':this['zIndex']+0x3
}),this['buttonHomePos']={
'x':0.95*ig['system']['width']-0.5*this['buttonHome']['size']['x'],'y':0.1*ig['system']['height']-0.5*this['buttonHome']['size']['y']
},this['buttonHome']['alpha']=0x0,this['buttonHome']['enable'](!0x1),this['buttonHome']['pos']['x']=this['buttonHomePos']['x'],this['buttonHome']['pos']['y']=this['buttonHomePos']['y'],this['map']=ig['game']['spawnEntity'](EntityMapSelect,0x0,0x0),this['mapPos']={
'x':0.7*ig['system']['width']-0.5*this['map']['size']['x'],'y':0.44*ig['system']['height']-0.5*this['map']['size']['y']
},this['map']['pos']['x']=this['mapPos']['x'],this['map']['pos']['y']=this['mapPos']['y'],this['map']['alpha']=0x0,this['trackCount']=ig['game']['trackCount'],this['maxTrackCount']=ig['game']['levelData']['getTotalEnabledTracks'](),this['textFormat']={
'align':'center','font':'52px\x20noir-pro-bold','fillStyle':'#ffffff','text':_STRINGS['DifficultySelect']['tracks'][this['trackCount']-0x1],'x':0x0,'y':0x0
},this['textFormatAnimationPos']={
'x':0x0,'y':0x0
},this['textFormatAnimationAlpha']=0x1,this['createGrd'](),this['bestScoreContainer']=ig['game']['spawnEntity'](EntityRankNameContainer,0x0,0x0,{
'size':{
'x':0x190,'y':0x20
},'containerFill':'#00000000','textFill':'#ffffff','centerText':'','leftText':_STRINGS['Results']['Best'],'rightText':'','zIndex':this['zIndex']+0x3
}),this['bestScoreContainerPos']={
'x':0.68*ig['system']['width']-0.5*this['bestScoreContainer']['size']['x'],'y':0.74*ig['system']['height']-0.5*this['bestScoreContainer']['size']['y']
},this['bestScoreContainer']['pos']['x']=this['bestScoreContainerPos']['x'],this['bestScoreContainer']['pos']['y']=this['bestScoreContainerPos']['y'],this['bestScoreContainer']['alpha']=0x0,this['updateBestScoreText'](),this['_screenW']=~~innerWidth,this['_screenH']=~~innerHeight;

},'createGrd':function(){
this['grd']=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']),this['grd']['addColorStop'](0x0,ig['game']['transitionGrid']['gradientColorStop1']),this['grd']['addColorStop'](0x1,ig['game']['transitionGrid']['gradientColorStop2']);

},'updateBestScoreText':function(){
var _0x40ae42='-\x20-',_0x5792a9='-\x20-\x20:\x20-\x20-\x20.\x20-\x20-',_0x18ef59=null;
null!=this['levelScoreData']&&(_0x18ef59=this['levelScoreData']['track'+this['trackCount']]),this['bestScoreContainer']['removeRankImage'](),null!=this['levelScoreData']&&null!=_0x18ef59&&(_0x40ae42=this['ordinal_suffix_of'](_0x18ef59['rank']),_0x5792a9=this['converToTimeString'](_0x18ef59['time']),0x3>=_0x18ef59['rank']&&this['bestScoreContainer']['addMiddleRankImage'](_0x18ef59['rank']-0x1)),this['bestScoreContainer']['updateTextFormatForLevelSelect'](_0x40ae42,_0x5792a9);

},'ordinal_suffix_of':function(_0x1fced3){
var _0x5ebc0f=_0x1fced3%0xa,_0x17fd8d=_0x1fced3%0x64;
return 0x1==_0x5ebc0f&&0xb!=_0x17fd8d?_0x1fced3+'st':0x2==_0x5ebc0f&&0xc!=_0x17fd8d?_0x1fced3+'nd':0x3==_0x5ebc0f&&0xd!=_0x17fd8d?_0x1fced3+'rd':_0x1fced3+'th';

},'converToTimeString':function(_0x5eea7f){
var _0x3959ae=Math['floor'](_0x5eea7f/0x3c);
0x0<_0x3959ae&&(_0x5eea7f=-(0x3c*_0x3959ae));
var _0x2556b6=Math['floor'](_0x5eea7f);
return 0x0<_0x2556b6&&(_0x5eea7f-=_0x2556b6),_0x5eea7f=Math['floor'](0x3e8*_0x5eea7f),this['pad_with_zeroes'](_0x3959ae,0x2)+':'+this['pad_with_zeroes'](_0x2556b6,0x2)+'.'+this['pad_with_zeroes'](_0x5eea7f,0x3);

},'pad_with_zeroes':function(_0x34e78c,_0x2c0587){
for(var _0x599f72=''+_0x34e78c;
_0x599f72['length']<_0x2c0587;
)_0x599f72='0'+_0x599f72;
return _0x599f72;

},'ready':function(){
this['parent'](),ig['game']['gameEnded']?(this['trackCount']<this['maxTrackCount']&&(this['trackCount']++,this['updateTrackText'](),this['map']['updateMapImage'](this['trackCount']),this['updateBestScoreText']()),this['postGameAnimateIn']()):this['animateIn']();

},'onResize':function(){
this['_screenW']=~~innerWidth,this['_screenH']=~~innerHeight,this['grd']=null,this['createGrd']();

},'update':function(){
this['parent']();
if(~~innerWidth!=this['_screenW']||~~innerHeight!=this['_screenH'])this['onResize']();
ig['game']['transitionGrid']['update'](),this['buttonStart']['alpha']=this['alpha'],this['buttonLeft']['alpha']=this['alpha'],this['buttonRight']['alpha']=this['alpha'],this['buttonHome']['alpha']=this['alpha'],this['bestScoreContainer']['alpha']=this['alpha']*this['textFormatAnimationAlpha'],this['map']['alpha']=this['alpha'],this['map']['pos']['x']=0.7*ig['system']['width']-0.5*this['map']['size']['x']-this['uiAnimatingPos']['x'],this['map']['pos']['y']=this['mapPos']['y']-this['uiAnimatingPos']['y'],this['updateElement']();

},'updateElement':function(){
var _0x5e0ec2=ig['responsive']['scaleX'],_0x46433f=ig['responsive']['scaleY'];
this['buttonHome']['pos']['x']=ig['system']['width']-0x14-this['buttonHome']['size']['x']-this['uiAnimatingPos']['x'],this['buttonHome']['pos']['y']=0x14-this['uiAnimatingPos']['y'],this['buttonStart']['pos']['x']=this['map']['cx']-this['buttonStart']['size']['x']/0x2-this['uiAnimatingPos']['x'],this['buttonStart']['pos']['y']=ig['system']['height']-0xa*_0x46433f-this['buttonStart']['size']['y']-this['uiAnimatingPos']['y'],this['buttonLeft']['pos']['x']=this['map']['pos']['x']-this['buttonLeft']['size']['x']-0x1e*_0x46433f-this['uiAnimatingPos']['x'],this['buttonLeft']['pos']['y']=this['map']['cy']-this['buttonLeft']['size']['y']/0x2-this['uiAnimatingPos']['y'],this['buttonRight']['pos']['x']=this['map']['pos']['x']+this['map']['size']['x']+0x1e*_0x46433f-this['uiAnimatingPos']['x'],this['buttonRight']['pos']['y']=this['map']['cy']-this['buttonRight']['size']['y']/0x2-this['uiAnimatingPos']['y'],1.057<_0x46433f&&(this['map']['pos']['x']=ig['system']['width']-0x50*_0x46433f-this['map']['size']['x']-this['uiAnimatingPos']['x'],this['map']['pos']['y']=0x64*_0x46433f-this['uiAnimatingPos']['y'],this['buttonLeft']['pos']['x']=this['map']['pos']['x']-this['uiAnimatingPos']['x'],this['buttonLeft']['pos']['y']=0.7*ig['system']['height']-this['uiAnimatingPos']['y'],this['buttonRight']['pos']['x']=this['map']['pos']['x']+this['map']['size']['x']-this['buttonRight']['size']['x']-this['uiAnimatingPos']['x'],this['buttonRight']['pos']['y']=0.7*ig['system']['height']-this['uiAnimatingPos']['y']),1.3<_0x46433f?(this['map']['updateScale'](2.6<_0x46433f?2.6:_0x46433f),this['map']['pos']['x']=ig['system']['width']/0x2-this['map']['size']['x']/0x2-this['uiAnimatingPos']['x'],this['map']['pos']['y']=ig['system']['height']/0x2-this['map']['size']['y']/0x2-0x14*_0x46433f-this['uiAnimatingPos']['y'],this['bestScoreContainer']['updateScale'](2.6<_0x46433f?2.6:_0x46433f),this['buttonLeft']['pos']['x']=this['buttonStart']['pos']['x']-this['buttonLeft']['size']['x']-0xa*_0x46433f-this['uiAnimatingPos']['x'],this['buttonLeft']['pos']['y']=this['buttonStart']['pos']['y']-this['uiAnimatingPos']['y'],this['buttonRight']['pos']['x']=this['buttonStart']['pos']['x']+this['buttonStart']['size']['x']+0xa*_0x46433f-this['uiAnimatingPos']['x'],this['buttonRight']['pos']['y']=this['buttonStart']['pos']['y']-this['uiAnimatingPos']['y'],2.51<_0x46433f&&(this['buttonLeft']['pos']['x']=this['buttonStart']['pos']['x']-this['uiAnimatingPos']['x'],this['buttonLeft']['pos']['y']=this['map']['cy']+this['map']['size']['y']*this['map']['scale']/0x2+0xa*_0x46433f-this['uiAnimatingPos']['y'],this['buttonRight']['pos']['x']=this['buttonStart']['pos']['x']+this['buttonStart']['size']['x']-this['buttonRight']['size']['x']-this['uiAnimatingPos']['x'],this['buttonRight']['pos']['y']=this['map']['cy']+this['map']['size']['y']*this['map']['scale']/0x2+0xa*_0x46433f-this['uiAnimatingPos']['y'])):(this['map']['updateScale'](0x1),this['bestScoreContainer']['updateScale'](0x1));
if(0x1<_0x5e0ec2){
var _0x2a69d7=1.67<_0x5e0ec2?1.67:_0x5e0ec2;
this['map']['updateScale'](_0x2a69d7),this['bestScoreContainer']['updateScale'](_0x2a69d7),this['buttonLeft']['pos']['x']=this['map']['cx']-this['map']['size']['x']*this['map']['scale']/0x2-0xa*_0x2a69d7-this['buttonLeft']['size']['x']-this['uiAnimatingPos']['x'],this['buttonLeft']['pos']['y']=this['map']['cy']-this['buttonLeft']['size']['y']/0x2-this['uiAnimatingPos']['y'],this['buttonRight']['pos']['x']=this['map']['cx']+this['map']['size']['x']*this['map']['scale']/0x2+0xa*_0x2a69d7-this['uiAnimatingPos']['x'],this['buttonRight']['pos']['y']=this['map']['cy']-this['buttonRight']['size']['y']/0x2-this['uiAnimatingPos']['y'],1.33<_0x2a69d7&&(this['map']['pos']['x']=0.56*ig['system']['width']-this['map']['size']['x']/0x2-this['uiAnimatingPos']['x'],this['map']['pos']['y']=0.56*ig['system']['height']-this['map']['size']['y']/0x2-0x14*_0x46433f-this['uiAnimatingPos']['y'],this['buttonStart']['pos']['x']=ig['system']['width']-0xa*_0x46433f-this['buttonStart']['size']['x']-this['uiAnimatingPos']['x'],this['buttonStart']['pos']['y']=ig['system']['height']-0xa*_0x46433f-this['buttonStart']['size']['y']-this['uiAnimatingPos']['y']);

}this['bestScoreContainer']['pos']['x']=this['map']['cx']-this['bestScoreContainer']['size']['x']/0x2-this['uiAnimatingPos']['x']-0.5*this['textFormatAnimationPos']['x'],this['bestScoreContainer']['pos']['y']=this['map']['cy']+this['map']['size']['y']*this['map']['scale']/0x2+0xa*_0x46433f-this['uiAnimatingPos']['y']-0.5*this['textFormatAnimationPos']['y'],2.51<_0x46433f&&(this['bestScoreContainer']['pos']['y']-=this['map']['size']['y']*this['map']['scale']+0x1a*_0x46433f);
var _0x594c80=4.1<_0x46433f?4.1:_0x46433f;
0x1<_0x5e0ec2&&(_0x594c80=3.8<_0x5e0ec2?3.8:_0x5e0ec2),this['buttonLeft']['updateButtonScaling'](_0x594c80,_0x594c80),this['buttonRight']['updateButtonScaling'](_0x594c80,_0x594c80),this['buttonStart']['updateButtonScaling'](_0x594c80,_0x594c80),this['buttonHome']['updateButtonScaling'](_0x594c80,_0x594c80),this['textFormat']['x']=this['map']['cx'],this['textFormat']['y']=2.17<_0x46433f?0x7e*_0x46433f:0x32*_0x46433f,0x1<_0x5e0ec2&&(this['textFormat']['y']=0x28*_0x2a69d7);

},'draw':function(){
this['parent'](),ig['game']['gameEnded']?this['alternateDraw']():this['normalDraw']();

},'normalDraw':function(){
this['drawBackground'](ig['system']['context']),ig['system']['context']['save'](),ig['system']['context']['globalAlpha']=this['gradientAlpha'],ig['system']['context']['fillStyle']=this['grd'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['game']['transitionGrid']['draw'](this['gridAlpha'],this['grid']),ig['system']['context']['globalAlpha']=this['alpha'],this['drawSideBackground'](ig['system']['context'],-this['uiAnimatingPos']['x'],0x0),this['drawText'](),ig['system']['context']['restore']();

},'alternateDraw':function(){
ig['system']['context']['save'](),ig['system']['context']['globalAlpha']=this['gradientAlpha'],ig['system']['context']['fillStyle']=this['grd'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['drawSideBackground'](ig['system']['context'],0x0,0x0),ig['game']['transitionGrid']['draw'](this['gridAlpha'],this['grid']),ig['system']['context']['globalAlpha']=this['alpha'],this['drawText'](),ig['system']['context']['restore']();

},'drawSideBackground':function(_0x22b88c,_0x348a70,_0xbcc7e8){
if(!(1.3<ig['responsive']['scaleY'])){
var _0x4a74f5=ig['system']['height']/this['backgroundSide']['height'];
_0x22b88c['drawImage'](this['backgroundSide']['data'],_0x348a70,_0xbcc7e8,this['backgroundSide']['width']*_0x4a74f5,this['backgroundSide']['height']*_0x4a74f5);

}
},'drawBackground':function(_0x16fc1b){
var _0x4d6fbc=ig['system']['height']/this['titleBackground']['height'],_0x3a08a0=this['titleBackground']['width']*_0x4d6fbc,_0x5b3128=this['titleBackground']['height']*_0x4d6fbc,_0x47e13a=0.4*_0x3a08a0>ig['system']['width']?ig['system']['width']/0x2-0x3ca*_0x4d6fbc:ig['system']['width']-_0x3a08a0,_0x3fb1de=0x0;
_0x3a08a0<ig['system']['width']?(_0x4d6fbc=ig['system']['width']/this['titleBackground']['width'],_0x3a08a0=this['titleBackground']['width']*_0x4d6fbc,_0x5b3128=this['titleBackground']['height']*_0x4d6fbc,_0x47e13a=ig['system']['width']-_0x3a08a0,_0x3fb1de=ig['system']['height']<_0x5b3128/0x2?-_0x5b3128/0x2:ig['system']['height']-_0x5b3128):0.2*_0x3a08a0>ig['system']['width']&&(_0x47e13a=ig['system']['width']/0x2-0x3d4*_0x4d6fbc),_0x16fc1b['drawImage'](this['titleBackground']['data'],_0x47e13a,_0x3fb1de,_0x3a08a0,_0x5b3128);

},'drawText':function(){
ig['system']['context']['save'](),0x1==this['alpha']&&(ig['system']['context']['globalAlpha']=this['textFormatAnimationAlpha']);
var _0x2317d8=3.27<ig['responsive']['scaleY']?3.27:ig['responsive']['scaleY'];
1.31>_0x2317d8&&(_0x2317d8=0x1),0x1<ig['responsive']['scaleX']&&(_0x2317d8=1.67<ig['responsive']['scaleX']?1.67:ig['responsive']['scaleX']),ig['system']['context']['translate'](this['textFormat']['x']-this['uiAnimatingPos']['x']-this['textFormatAnimationPos']['x'],this['textFormat']['y']-this['uiAnimatingPos']['y']-this['textFormatAnimationPos']['y']),ig['system']['context']['scale'](_0x2317d8,_0x2317d8),ig['system']['context']['textAlign']=this['textFormat']['align'],ig['system']['context']['textBaseline']='middle',ig['system']['context']['font']=this['textFormat']['font'],ig['system']['context']['fillStyle']=this['textFormat']['fillStyle'],ig['system']['context']['fillText'](this['textFormat']['text'],0x0,0x0),ig['system']['context']['restore']();

},'postGameAnimateIn':function(){
this['gradientAlpha']=0x1,this['animationTween']=this['tween']({
'uiAnimatingPos':{
'x':0x0,'y':0x0
},'alpha':0x1
},0x1,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['continueAnimatIn1']
}),this['animationTween']['start']();

},'animateIn':function(){
ig['soundHandler']['sfxPlayer']['play']('screenSwoosh'),this['animationTween']=this['tween']({
'alpha':0x1,'gradientAlpha':0x1,'uiAnimatingPos':{
'x':0x0,'y':0x0
}
},0x1,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['continueAnimatIn1']
}),this['animationTween']['start']();

},'continueAnimatIn1':function(){
this['enableButtons']();

},'enableButtons':function(){
this['buttonStart']['enable'](!0x0),this['buttonLeft']['enable'](!0x0),this['buttonRight']['enable'](!0x0),this['buttonHome']['enable'](!0x0);

},'disableButtons':function(){
this['buttonStart']['enable'](!0x1),this['buttonLeft']['enable'](!0x1),this['buttonRight']['enable'](!0x1),this['buttonHome']['enable'](!0x1);

},'callbackStart':function(){
ig['game']['gameEnded']=!0x1,ig['game']['trackCount']=this['trackCount'],this['disableButtons'](),this['animateOut']();

},'callbackLeft':function(){
ig['soundHandler']['sfxPlayer']['play']('levelSelectSwoosh'),this['disableButtons'](),this['trackCount']--,0x0>=this['trackCount']&&(this['trackCount']=this['maxTrackCount']),this['map']['moveLeft'](),this['animateChangeTrackIn']();

},'callbackRight':function(){
ig['soundHandler']['sfxPlayer']['play']('levelSelectSwoosh'),this['disableButtons'](),this['trackCount']++,this['trackCount']>this['maxTrackCount']&&(this['trackCount']=0x1),this['map']['moveRight'](),this['animateChangeTrackOut']();

},'callbackHome':function(){
ig['game']['trackCount']=this['trackCount'],this['disableButtons'](),this['alternateAnimOut']();

},'updateTrackText':function(){
this['textFormat']['text']=_STRINGS['DifficultySelect']['tracks'][this['trackCount']-0x1];

},'animateChangeTrackOut':function(){
this['animationTween']=this['tween']({
'textFormatAnimationAlpha':0x0,'textFormatAnimationPos':{
'x':-0xa,'y':-0x21
}
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['animateChangeTrack2Out']
}),this['animationTween']['start']();

},'animateChangeTrack2Out':function(){
this['updateTrackText'](),this['updateBestScoreText'](),this['textFormatAnimationPos']['x']=0xa,this['textFormatAnimationPos']['y']=0x21,this['animationTween']=this['tween']({
'textFormatAnimationAlpha':0x1,'textFormatAnimationPos':{
'x':0x0,'y':0x0
}
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['animateChangeTrackCompleted']
}),this['animationTween']['start']();

},'animateChangeTrackIn':function(){
this['animationTween']=this['tween']({
'textFormatAnimationAlpha':0x0,'textFormatAnimationPos':{
'x':0xa,'y':0x21
}
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['animateChangeTrack2In']
}),this['animationTween']['start']();

},'animateChangeTrack2In':function(){
this['updateTrackText'](),this['updateBestScoreText'](),this['textFormatAnimationPos']['x']=-0xa,this['textFormatAnimationPos']['y']=-0x21,this['animationTween']=this['tween']({
'textFormatAnimationAlpha':0x1,'textFormatAnimationPos':{
'x':0x0,'y':0x0
}
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['animateChangeTrackCompleted']
}),this['animationTween']['start']();

},'animateChangeTrackCompleted':function(){
this['enableButtons']();

},'animateOut':function(){
ig['soundHandler']['sfxPlayer']['play']('screenSwoosh'),this['animationTween']=this['tween']({
'alpha':0x0,'uiAnimatingPos':{
'x':0xf,'y':-0x32
}
},0.6,{
'onComplete':this['continueAnimatOut1']
}),this['animationTween']['start']();

},'continueAnimatOut1':function(){
this['animationTween']=this['tween']({
'gridAlpha':0x1
},0.6,{
'onComplete':this['continueAnimatOut2']
}),this['animationTween']['start']();

},'continueAnimatOut2':function(){
this['animationTween']=this['tween']({

},0.3,{
'onComplete':this['continueAnimatOut3']
}),this['animationTween']['start']();

},'continueAnimatOut3':function(){
ig['game']['director']['nextLevel']();

},'alternateAnimOut':function(){
ig['soundHandler']['sfxPlayer']['play']('screenSwoosh'),this['animationTween']=this['tween']({
'alpha':0x0,'gradientAlpha':0x0,'uiAnimatingPos':{
'x':0xf,'y':-0x32
}
},0x1,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['callbackAlternateAnimOutCompleted']
}),this['animationTween']['start']();

},'callbackAlternateAnimOutCompleted':function(){
ig['game']['director']['previousLevel']();

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.difficulty-select')['requires']('impact.image','game.entities.controllers.difficulty-select-controller','game.entities.pointer')['defines'](function(){
LevelDifficultySelect={
'entities':[{
'type':'EntityDifficultySelectController','x':0x29c,'y':0xe0
},{
'type':'EntityPointer','x':0x218,'y':0xc8
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.game.road')['requires']('impact.entity')['defines'](function(){
EntityRoad=ig['Entity']['extend']({
'groundImage':new ig['Image']('media/graphics/game/ground.png'),'startLineImage':new ig['Image']('media/graphics/game/start-line.png'),'treesImages':[new ig['Image']('media/graphics/game/tree1.png'),new ig['Image']('media/graphics/game/tree2.png'),new ig['Image']('media/graphics/game/tree3.png'),new ig['Image']('media/graphics/game/tree4.png')],'tiresAndConesImages':[new ig['Image']('media/graphics/game/envi-tire.png'),new ig['Image']('media/graphics/game/envi-cone.png')],'photographersImages':[new ig['Image']('media/graphics/game/envi-people1.png'),new ig['Image']('media/graphics/game/envi-people2.png'),new ig['Image']('media/graphics/game/envi-people3.png')],'flag':new ig['Image']('media/graphics/game/envi-flag1.png'),'finishBanner':new ig['Image']('media/graphics/game/finish-banner.png'),'gameBanner':new ig['Image']('media/graphics/game/game-banner.png'),'horizon':new ig['Image']('media/graphics/game/horizon.png'),'smoke':new ig['Image']('media/graphics/game/smoke.png'),'speedupMarker':new ig['Image']('media/graphics/game/speedup-marker.png'),'init':function(_0x48af59,_0x5386e2,_0x2959ee){
this['parent'](_0x48af59,_0x5386e2,_0x2959ee),this['callbackDrawPlayer']=_0x2959ee['callbackDrawPlayer'],this['callbackRoadCurveUpdate']=_0x2959ee['callbackRoadCurveUpdate'],this['callbackEndRace']=_0x2959ee['callbackEndRace'],this['ctx']=_0x2959ee['ctxt'],this['initProps'](),this['initRoad'](),this['initSprites']();

},'initProps':function(){
this['fps']=0x3c,this['step']=0x1/this['fps'],this['width']=0x500,this['halfWidth']=0.5*this['width'],this['height']=0x26c,this['halfHeight']=0.5*this['height'],this['segments']=[],this['roadWidth']=this['baseRoadWidth']=0x898,this['segmentLength']=ig['game']['levelData']['segmentLength'],this['fieldOfView']=0x78,this['cameraHeight']=0x5dc,this['cameraDepth']=0x1/Math['tan'](this['fieldOfView']/0x2*Math['PI']/0xb4),this['drawDistance']=0x64,this['playerZ']=this['cameraHeight']*this['cameraDepth'],this['fogDensity']=0x3,this['fogDistance']=0x14,this['noFogDistance']=this['drawDistance']-this['fogDistance'],this['position']=0x78,this['maxSpeed']=0.5*(this['segmentLength']/this['step']),this['centrifugal']=0.01,this['prodOfHalfWidthAndRoadWidth']=this['halfWidth']*this['roadWidth'],this['groundDrawHeight']=this['groundWidthMultiplier']=0x1,this['grassFill']='#2E4109',this['horizonFillDrawData']={
'x':0x0,'y':this['horizon']['height'],'width':this['horizon']['width'],'height':Math['abs'](this['horizon']['height']-ig['system']['height'])
},this['groundSlice']=ig['game']['levelData']['groundSlice'],this['groundSliceHeight']=this['groundImage']['height']/this['groundSlice'],this['backgroundXPos']=this['roadRotation']=0x0,this['laneOffset']=[-0.67,0x0,0.67],this['raceEnded']=!0x1;

},'initRoad':function(){
var _0x5e9c66=ig['game']['levelData']['getLevelData'](ig['game']['trackCount']);
this['segments']=_0x5e9c66['segments'],this['trackLength']=_0x5e9c66['trackLength'],this['endLineSegment']=_0x5e9c66['endLineSegment'],this['endLineDistance']=_0x5e9c66['endLineDistance'];

},'initSprites':function(){
this['addTrees'](),this['addConesAndTires'](),this['addPhotographers'](),this['addFlags'](),this['addFinishBanner'](),this['addGameBanners'](),this['addSpeedUps']();

},'addTrees':function(){
for(var _0x3687d9=0x0;
_0x3687d9+0x14<this['segments']['length'];
)this['addTree'](_0x3687d9,-2.2-0x4*Math['random']()),this['addTree'](_0x3687d9+0x2,2.2+0x4*Math['random']()),_0x3687d9+=0x4;

},'addTree':function(_0x4a7e1c,_0x5a7e07){
this['addSprite'](_0x4a7e1c,this['getRamdomTreeImage'](),_0x5a7e07,0x0,1.3);

},'getRamdomTreeImage':function(){
return this['treesImages'][Math['floor'](Math['random']()*this['treesImages']['length'])];

},'addConesAndTires':function(){
for(var _0x1d9847=0x0;
_0x1d9847+0x1e<this['segments']['length'];
){
var _0x18670d=Math['random']();
0.2>=_0x18670d?(this['addTireOrCone'](_0x1d9847+0x3,0x1,-1.3),this['addTireOrCone'](_0x1d9847+0x6,0x1,-1.3),this['addTireOrCone'](_0x1d9847+0x9,0x1,-1.3)):0.4>=_0x18670d?(this['addTireOrCone'](_0x1d9847+0x3,0x0,1.3),this['addTireOrCone'](_0x1d9847+0x9,0x0,1.3)):0.6>=_0x18670d?(this['addTireOrCone'](_0x1d9847+0x3,0x0,-1.3),this['addTireOrCone'](_0x1d9847+0x6,0x0,-1.3),this['addTireOrCone'](_0x1d9847+0x3,0x0,1.3),this['addTireOrCone'](_0x1d9847+0x9,0x0,1.3)):0.8>=_0x18670d?(this['addTireOrCone'](_0x1d9847,0x1,-1.3),this['addTireOrCone'](_0x1d9847+0x3,0x1,-1.3),this['addTireOrCone'](_0x1d9847+0x9,0x1,-1.3),this['addTireOrCone'](_0x1d9847+0xc,0x1,-1.3)):0x1>=_0x18670d&&(this['addTireOrCone'](_0x1d9847,0x0,1.3),this['addTireOrCone'](_0x1d9847+0x3,0x0,1.3),this['addTireOrCone'](_0x1d9847+0x6,0x0,1.3),this['addTireOrCone'](_0x1d9847+0x9,0x0,1.3),this['addTireOrCone'](_0x1d9847+0xc,0x0,1.3)),_0x1d9847+=0x1e;

}
},'addTireOrCone':function(_0x112843,_0x2a4672,_0x554949){
this['addSprite'](_0x112843,this['tiresAndConesImages'][_0x2a4672],_0x554949,0.1,0.7);

},'addPhotographers':function(){
for(var _0x4c9606=0x0;
_0x4c9606+0x1e<this['segments']['length'];
){
var _0xbdc32b=Math['random']();
0.2>=_0xbdc32b?(this['addPhotographer'](_0x4c9606+0xf,0x0,-1.3),this['addPhotographer'](_0x4c9606+0x12,0x1,-1.3)):0.4>=_0xbdc32b?(this['addPhotographer'](_0x4c9606+0x12,0x2,1.3),this['addPhotographer'](_0x4c9606+0x18,0x0,1.3),this['addPhotographer'](_0x4c9606+0x1b,0x1,1.3)):0.6>=_0xbdc32b?(this['addPhotographer'](_0x4c9606+0xf,0x1,-1.3),this['addPhotographer'](_0x4c9606+0x15,0x2,-1.3),this['addPhotographer'](_0x4c9606+0x12,0x0,1.3),this['addPhotographer'](_0x4c9606+0x18,0x2,1.3)):0.8>=_0xbdc32b?(this['addPhotographer'](_0x4c9606+0xf,0x0,-1.3),this['addPhotographer'](_0x4c9606+0x12,0x2,-1.3),this['addPhotographer'](_0x4c9606+0x18,0x1,-1.3),this['addPhotographer'](_0x4c9606+0x15,0x0,1.3)):0x1>=_0xbdc32b&&(this['addPhotographer'](_0x4c9606+0x12,0x0,-1.3),this['addPhotographer'](_0x4c9606+0xf,0x1,-1.3),this['addPhotographer'](_0x4c9606+0x12,0x2,-1.3)),_0x4c9606+=0x1e;

}
},'addPhotographer':function(_0x1070c3,_0x3c926a,_0x246d61){
this['addSprite'](_0x1070c3,this['photographersImages'][_0x3c926a],_0x246d61,0x0,0.8,0x0<_0x246d61?!0x0:!0x1);

},'addFlags':function(){
for(var _0x232d87=0x0;
_0x232d87+0x1e<this['segments']['length'];
){
var _0x5c8c61=Math['random']();
0.2>=_0x5c8c61?(this['addLeftFlag'](_0x232d87+0x2),this['addLeftFlag'](_0x232d87+0xe)):0.4>=_0x5c8c61?(this['addRightFlag'](_0x232d87+0x2),this['addRightFlag'](_0x232d87+0xf)):0.6>=_0x5c8c61?(this['addLeftFlag'](_0x232d87+0x5),this['addLeftFlag'](_0x232d87+0xb)):0.8>=_0x5c8c61?(this['addRightFlag'](_0x232d87+0x5),this['addRightFlag'](_0x232d87+0xb)):0x1>=_0x5c8c61&&(this['addRightFlag'](_0x232d87+0xb),this['addLeftFlag'](_0x232d87+0xb)),_0x232d87+=0x1e;

}
},'addLeftFlag':function(_0x388854){
this['addSprite'](_0x388854,this['flag'],-1.4,0x0,0.9);

},'addRightFlag':function(_0x594f37){
this['addSprite'](_0x594f37,this['flag'],1.4,0x0,0.9,!0x0);

},'addFinishBanner':function(){
this['addSprite'](this['endLineSegment']['index'],this['finishBanner'],0x0,0x0,0.9);

},'addGameBanners':function(){
for(var _0x52623c=0x3c;
_0x52623c+0x3c<this['segments']['length']-0x3c;
){
var _0x37c511=Math['random']();
if(_0x52623c<=this['endLineSegment']['index']&&_0x52623c+0x64>this['endLineSegment']['index'])break;
0.2>=_0x37c511?this['addGameBanner'](_0x52623c+0x2):0.4>=_0x37c511?this['addGameBanner'](_0x52623c+0xb):0.6>=_0x37c511?this['addGameBanner'](_0x52623c+0x14):0.8>=_0x37c511&&this['addGameBanner'](_0x52623c+0x1d),_0x52623c+=0x3c;

}
},'addGameBanner':function(_0x1bfc2d){
this['addSprite'](_0x1bfc2d,this['gameBanner'],0x0,0x0,0.9);

},'addSpeedUps':function(){
for(var _0xac1439=0x0;
_0xac1439+0xa<this['segments']['length'];
)Math['random'](),this['addSpeedUp'](_0xac1439),_0xac1439+=0xa;

},'addSpeedUp':function(_0x599c51){
this['segments'][_0x599c51]['speedups']['push']({
'image':this['speedupMarker'],'offsetX':0x0,'scale':0x1
});

},'addSprite':function(_0x36ff0d,_0x4f9165,_0x53f23b,_0x59715a,_0x28af32,_0x5c88e1){
this['segments'][_0x36ff0d]['sprites']['push']({
'image':_0x4f9165,'offsetX':_0x53f23b,'offsetY':_0x59715a,'scale':_0x28af32,'flip':_0x5c88e1
});

},'setCharacterProperties':function(_0x49b99b){
this['characterScale']=_0x49b99b,this['spriteScale']=this['characterScale']*this['prodOfHalfWidthAndRoadWidth'];

},'updatePos':function(){
this['pos']['x']=ig['system']['width']/0x2-this['width']/0x2,this['pos']['y']=0x0,this['systemHalfWidth']=0.5*ig['system']['width'];

},'renderRoad':function(_0x498b95){
var _0x4f2e2f=this['findSegment'](this['position']),_0x2ba191=this['percentRemaining'](this['position']),_0x5e2d67=this['findSegment'](this['position']+this['playerZ']),_0x4e627d=this['percentRemaining'](this['position']+this['playerZ']),_0x5e2d67=this['interpolate'](_0x5e2d67['p1']['world']['y'],_0x5e2d67['p2']['world']['y'],_0x4e627d),_0x4e627d=-(_0x4f2e2f['curve']*_0x2ba191),_0xbaa996=0x0,_0x266660=this['height']+0x64,_0x2c43cb=_0x498b95*this['roadWidth'],_0x451c5a=_0x5e2d67+this['cameraHeight'];
this['ctx']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),this['drawHorizon']();
for(_0x5e2d67=0x0;
_0x5e2d67<this['drawDistance'];
_0x5e2d67++)_0x2ba191=this['segments'][(_0x4f2e2f['index']+_0x5e2d67)%this['segments']['length']],_0x2ba191['looped']=_0x2ba191['index']<_0x4f2e2f['index'],_0x2ba191['fog']=this['exponentialFog'](_0x5e2d67/this['drawDistance']),_0x2ba191['clip']=_0x266660,this['project'](_0x2ba191['p1'],_0x2c43cb-_0xbaa996,_0x451c5a,this['position']-(_0x2ba191['looped']?this['trackLength']:0x0)),this['project'](_0x2ba191['p2'],_0x2c43cb-_0xbaa996-_0x4e627d,_0x451c5a,this['position']-(_0x2ba191['looped']?this['trackLength']:0x0)),_0xbaa996+=_0x4e627d,_0x4e627d+=_0x2ba191['curve'],_0x2ba191['p1']['camera']['z']<=this['cameraDepth']||_0x2ba191['p2']['screen']['y']>=_0x266660||(this['segment'](this['ctx'],_0x2ba191['p1']['screen']['x'],_0x2ba191['p1']['screen']['y'],_0x2ba191['p1']['screen']['w'],_0x2ba191['p2']['screen']['x'],_0x2ba191['p2']['screen']['y'],_0x2ba191['p2']['screen']['w'],_0x2ba191['fog'],_0x2ba191['groundSliceCount'],_0x2ba191['speedUpData'],_0x2ba191['index']-this['endLineSegment']['index']),_0x266660=_0x2ba191['p2']['screen']['y']);
for(_0x5e2d67=this['drawDistance']-0x1;
0x0<_0x5e2d67;
_0x5e2d67--){
_0x2ba191=this['segments'][(_0x4f2e2f['index']+_0x5e2d67)%this['segments']['length']],this['ctx']['globalAlpha']=_0x2ba191['fog'];
for(i=0x0;
i<_0x2ba191['sprites']['length'];
i++)_0x4e627d=_0x2ba191['sprites'][i],_0xbaa996=_0x2ba191['p1']['screen']['scale']*_0x4e627d['scale'],_0x266660=_0x2ba191['p1']['screen']['x']+_0x2ba191['p1']['screen']['scale']*_0x4e627d['offsetX']*this['prodOfHalfWidthAndRoadWidth'],_0x2c43cb=_0x2ba191['p1']['screen']['y'],this['drawSprite'](_0x4e627d['image'],_0xbaa996,_0x266660,_0x2c43cb,_0x2ba191['clip'],_0x4e627d['flip']);
for(i=0x0;
i<_0x2ba191['cars']['length'];
i++)car=_0x2ba191['cars'][i],_0xbaa996=this['interpolate'](_0x2ba191['p1']['screen']['scale'],_0x2ba191['p2']['screen']['scale'],car['percent']),_0x266660=this['interpolate'](_0x2ba191['p1']['screen']['x'],_0x2ba191['p2']['screen']['x'],car['percent'])+_0xbaa996*this['prodOfHalfWidthAndRoadWidth']*(car['offset']-0.08*(_0x498b95-car['offset'])),_0x2c43cb=this['interpolate'](_0x2ba191['p1']['screen']['y'],_0x2ba191['p2']['screen']['y'],car['percent']),this['drawCar'](car,this['ctx'],_0xbaa996,_0x266660,_0x2c43cb,_0x2ba191['clip'],_0x2ba191['fog']);
_0x2ba191==this['playerSegment']&&this['callbackDrawPlayer'](_0x2ba191);
for(i=0x0;
i<_0x2ba191['smokes']['length'];
i++)_0x4e627d=_0x2ba191['smokes'][i],_0xbaa996=_0x2ba191['p1']['screen']['scale']*_0x4e627d['scale'],_0x266660=_0x2ba191['p1']['screen']['x']+_0x2ba191['p1']['screen']['scale']*_0x4e627d['offsetX']*this['prodOfHalfWidthAndRoadWidth'],_0x2c43cb=_0x2ba191['p1']['screen']['y'],this['drawSmoke'](_0x4e627d['image'],_0xbaa996,_0x266660,_0x2c43cb,_0x2ba191['clip'],_0x4e627d['alpha']*_0x2ba191['fog']);
this['ctx']['globalAlpha']=0x1;

}
},'project':function(_0x31c547,_0x2d8c6c,_0x19b1c5,_0x2dfa4c){
_0x31c547['camera']['x']=(_0x31c547['world']['x']||0x0)-_0x2d8c6c,_0x31c547['camera']['y']=(_0x31c547['world']['y']||0x0)-_0x19b1c5,_0x31c547['camera']['z']=(_0x31c547['world']['z']||0x0)-_0x2dfa4c,_0x31c547['screen']['scale']=this['cameraDepth']/_0x31c547['camera']['z'],_0x31c547['screen']['x']=this['pos']['x']+Math['round'](this['halfWidth']+_0x31c547['screen']['scale']*_0x31c547['camera']['x']*this['halfWidth'])|0x0,_0x31c547['screen']['y']=this['pos']['y']+Math['round'](this['halfHeight']-_0x31c547['screen']['scale']*_0x31c547['camera']['y']*this['halfHeight'])|0x0,_0x31c547['screen']['w']=Math['round'](_0x31c547['screen']['scale']*this['prodOfHalfWidthAndRoadWidth'])|0x0;

},'segment':function(_0x5bbce2,_0xcf110b,_0x11e77c,_0x442723,_0x888d87,_0x16234c,_0x2187ac,_0x15cfc9,_0x3bd50e,_0x1dddc3,_0x432a8e){
_0x442723*=this['groundWidthMultiplier'],_0x2187ac*=this['groundWidthMultiplier'],_0x5bbce2['globalAlpha']=_0x15cfc9,_0x5bbce2['fillStyle']=this['grassFill'],_0x5bbce2['fillRect'](0x0,_0x16234c,this['width'],_0x11e77c-_0x16234c),this['ground'](_0x5bbce2,_0xcf110b-_0x442723,_0x11e77c,_0xcf110b+_0x442723,_0x888d87+_0x2187ac,_0x16234c,_0x888d87-_0x2187ac,_0x3bd50e,_0x1dddc3,_0x432a8e),_0x5bbce2['globalAlpha']=0x1;

},'ground':function(_0x2abe30,_0x31ee4c,_0x4e5a7b,_0x3ab249,_0x180330,_0x105ae8,_0x59d063,_0x368bcf,_0x546d15,_0x5ce901){
_0x105ae8=_0x4e5a7b-_0x105ae8,_0x59d063=_0x31ee4c-_0x59d063,_0x180330=_0x3ab249-_0x180330;
var _0x16b921=0x0;
_0x368bcf=_0x368bcf*this['groundSliceHeight']|0x0;
for(var _0x2b8c81,_0x1e7506,_0x5e791e,_0x51f524=0x1;
_0x51f524<=_0x105ae8;
_0x51f524++)_0x16b921=_0x51f524/_0x105ae8,_0x2b8c81=_0x31ee4c-_0x59d063*_0x16b921|0x0,_0x1e7506=_0x4e5a7b-_0x51f524|0x0,_0x5e791e=_0x3ab249-_0x180330*_0x16b921-_0x2b8c81|0x0,imageY=this['groundSliceHeight']*(0x1-_0x16b921),_0x1e7506>ig['system']['height']||(_0x2abe30['drawImage'](this['groundImage']['data'],0x0,_0x368bcf+imageY|0x0,this['groundImage']['width'],0x1,_0x2b8c81,_0x1e7506,_0x5e791e,this['groundDrawHeight']),0x0<=_0x5ce901&&0x2>=_0x5ce901&&_0x2abe30['drawImage'](this['startLineImage']['data'],0x0,(0x1-_0x5ce901)*this['groundSliceHeight']+imageY|0x0,this['startLineImage']['width'],0x1,_0x2b8c81,_0x1e7506,_0x5e791e*(this['startLineImage']['width']/this['groundImage']['width'])|0x0,this['groundDrawHeight']),_0x546d15['enabled']&&_0x2abe30['drawImage'](this['speedupMarker']['data'],0x0,_0x546d15['sliceCount']*this['groundSliceHeight']+imageY|0x0,this['speedupMarker']['width'],0x1,_0x2b8c81+0.5*_0x5e791e*(0x1+_0x546d15['offset']-this['speedupMarker']['width']/this['groundImage']['width'])|0x0,_0x1e7506,_0x5e791e*(this['speedupMarker']['width']/this['groundImage']['width'])|0x0,this['groundDrawHeight']));

},'drawSprite':function(_0x5eb659,_0x5b0ce7,_0x1f2eaa,_0x342a5b,_0x41a4a8,_0x7a6c1e){
_0x5b0ce7*=this['spriteScale'];
var _0x31b7a1=_0x5eb659['width']*_0x5b0ce7;
_0x5b0ce7*=_0x5eb659['height'],_0x342a5b-=_0x5b0ce7,_0x41a4a8=_0x41a4a8?Math['max'](0x0,_0x342a5b+_0x5b0ce7-_0x41a4a8):0x0;
var _0x1eff60=_0x5eb659['height']-_0x5eb659['height']*_0x41a4a8/_0x5b0ce7|0x0;
_0x41a4a8<_0x5b0ce7&&0x0<_0x1eff60&&(this['ctx']['setTransform'](_0x7a6c1e?-0x1:0x1,0x0,0x0,0x1,_0x1f2eaa|0x0,_0x342a5b|0x0),this['ctx']['drawImage'](_0x5eb659['data'],0x0,0x0,_0x5eb659['width'],_0x1eff60,-(0.5*_0x31b7a1)|0x0,0x0,_0x31b7a1|0x0,_0x5b0ce7-_0x41a4a8|0x0));

},'drawCar':function(_0x4e778e,_0x3fdda3,_0x1f8d02,_0x3a8095,_0x43fef3,_0x11291a){
_0x1f8d02*=this['spriteScale'];
var _0x33bd63=_0x4e778e['scaleSize']['x']*_0x1f8d02;
_0x1f8d02*=_0x4e778e['scaleSize']['y'],_0x43fef3-=_0x1f8d02,_0x11291a=_0x11291a?Math['max'](0x0,_0x43fef3+_0x1f8d02-_0x11291a):0x0;
var _0x1f369c=_0x4e778e['currentFrame']%_0x4e778e['spriteColumnCount']*_0x4e778e['frameSize']['x']|0x0,_0x32ee95=Math['floor'](_0x4e778e['currentFrame']/_0x4e778e['spriteColumnCount'])*_0x4e778e['frameSize']['y']|0x0,_0x3e0bb3=_0x4e778e['frameSize']['x'],_0x467c59=_0x4e778e['frameSize']['y']-_0x4e778e['frameSize']['y']*_0x11291a/_0x1f8d02|0x0;
if(_0x11291a<_0x1f8d02&&0x0<_0x467c59){
var _0x3d59a4=_0x4e778e['shake']*(_0x33bd63/_0x4e778e['frameSize']['x']);
this['ctx']['setTransform'](0x1,0x0,0x0,0x1,_0x3a8095+_0x3d59a4|0x0,_0x43fef3+_0x3d59a4|0x0),_0x3fdda3['drawImage'](_0x4e778e['currentSpriteFrame']['data'],_0x1f369c,_0x32ee95,_0x3e0bb3,_0x467c59,-(0.5*_0x33bd63)|0x0,0x0,_0x33bd63|0x0,_0x1f8d02-_0x11291a|0x0);

}
},'drawSmoke':function(_0x947692,_0x5dc39b,_0x4a4c04,_0x1b217e,_0x13776d,_0x52f76f){
_0x5dc39b*=this['spriteScale'];
var _0x27c321=_0x947692['width']*_0x5dc39b;
_0x5dc39b*=_0x947692['height'],_0x13776d=_0x13776d?Math['max'](0x0,_0x1b217e-_0x13776d):0x0;
var _0x293cb9=_0x947692['height']-_0x947692['height']*_0x13776d/_0x5dc39b;
_0x13776d<_0x5dc39b&&0x0<_0x293cb9&&(this['ctx']['setTransform'](0x1,0x0,0x0,0x1,_0x4a4c04|0x0,_0x1b217e-0.5*_0x5dc39b|0x0),this['ctx']['globalAlpha']=_0x52f76f,this['ctx']['drawImage'](_0x947692['data'],0x0,0x0,_0x947692['width'],_0x293cb9,0.5*-_0x27c321,0.5*-_0x5dc39b,_0x27c321,_0x5dc39b-_0x13776d));

},'drawHorizon':function(){
this['horizonFillDrawData']={
'x':0x0,'y':this['horizon']['height'],'width':this['horizon']['width']<ig['system']['width']?ig['system']['width']:this['horizon']['width'],'height':Math['abs'](this['horizon']['height']-ig['system']['height'])
},this['ctx']['fillStyle']=this['grassFill'],this['ctx']['fillRect'](this['horizonFillDrawData']['x'],this['horizonFillDrawData']['y'],this['horizonFillDrawData']['width'],this['horizonFillDrawData']['height']);
for(var _0x1b0530=this['backgroundXPos']%this['horizon']['width']|0x0,_0x94ab5b=Math['floor'](ig['system']['width']/this['horizon']['width'])+0x1,_0x50b0cf=0x0;
_0x50b0cf<_0x94ab5b;
_0x50b0cf++)this['ctx']['drawImage'](this['horizon']['data'],0x0,0x0,this['horizon']['width'],this['horizon']['height'],_0x1b0530+(_0x50b0cf*this['horizon']['width']-0x1),0x0,this['horizon']['width'],this['horizon']['height']);
this['ctx']['drawImage'](this['horizon']['data'],0x0,0x0,this['horizon']['width'],this['horizon']['height'],_0x1b0530+(0x0>_0x1b0530?this['horizon']['width']*_0x94ab5b:-this['horizon']['width']),0x0,this['horizon']['width'],this['horizon']['height']);

},'findSegment':function(_0x56bbdb){
return this['segments'][(_0x56bbdb/this['segmentLength']|0x0)%this['segments']['length']];

},'increase':function(_0x47e6cb,_0x125ef2,_0x333745){
for(_0x47e6cb+=_0x125ef2;
_0x47e6cb>=_0x333745;
)_0x47e6cb-=_0x333745;
for(;
0x0>_0x47e6cb;
)_0x47e6cb+=_0x333745;
return _0x47e6cb;

},'updateCharacter':function(_0x40237c){
this['position']=this['increase'](this['position'],ig['system']['tick']*_0x40237c['getSpeed'](),this['trackLength']),_0x40237c['z']=this['position']+this['playerZ'],_0x40237c['x']=0.5*ig['system']['width']+0.2*_0x40237c['roadPosX']*this['roadWidth'],_0x40237c['percent']=this['percentRemaining'](_0x40237c['z']);
var _0x417db7=this['findSegment'](_0x40237c['z']);
this['playerSegment']!=_0x417db7&&(this['playerSegment']=_0x417db7,this['backgroundXPos']=-(this['getRoadRotation']()/0x168)*this['horizon']['width'],_0x40237c['setFrontSegment'](this['getSegment'](this['playerSegment']['index']+0x2)),_0x40237c['setRearSegment'](this['getSegment'](this['playerSegment']['index']+0x1))),this['callbackRoadCurveUpdate'](this['playerSegment']['curve'],this['centrifugal']),this['checkEndLine'](_0x40237c);

},'checkEndLine':function(_0x4b7aa7){
!this['raceEnded']&&this['playerSegment']['index']>=this['endLineSegment']['index']&&(this['raceEnded']=!0x0,_0x4b7aa7['finish'](),this['callbackEndRace']());

},'getPlayerSegmentCount':function(){
return Math['floor']((this['position']+this['playerZ'])/this['segmentLength'])%this['segments']['length'];

},'getPlayerY':function(){
var _0xdf0469=this['findSegment'](this['position']+this['playerZ']),_0x3e258a=this['percentRemaining'](this['position']+this['playerZ']);
return this['interpolate'](_0xdf0469['p1']['world']['y'],_0xdf0469['p2']['world']['y'],_0x3e258a);

},'getRoadRotation':function(){
return this['playerSegment']['segmentRotation']%0x168;

},'increase':function(_0xf3c1da,_0x3800e5,_0x303e1b){
for(_0xf3c1da+=_0x3800e5;
_0xf3c1da>=_0x303e1b;
)_0xf3c1da-=_0x303e1b;
for(;
0x0>_0xf3c1da;
)_0xf3c1da+=_0x303e1b;
return _0xf3c1da;

},'enemyCarUpdate':function(_0x21a9de){
_0x21a9de['movementUpdate'](this['trackLength']),_0x21a9de['percent']=this['percentRemaining'](_0x21a9de['z']),_0x21a9de['x']=0.5*ig['system']['width']+0.2*_0x21a9de['offset']*this['roadWidth'];
var _0x4a8ec1=this['findSegment'](_0x21a9de['z']);
_0x21a9de['getSegment']()!=_0x4a8ec1&&(_0x21a9de['setFrontSegment'](this['getFrontSegment'](_0x4a8ec1)),_0x21a9de['setRearSegment'](this['getRearSegment'](_0x4a8ec1)),_0x21a9de['updateSegment'](_0x4a8ec1),!_0x21a9de['finished']&&_0x4a8ec1['index']>=this['endLineSegment']['index']&&_0x21a9de['finish']());

},'getSegments':function(){
return this['segments'];

},'getSegment':function(_0x458f96){
return this['segments'][_0x458f96];

},'getFrontSegment':function(_0xdd7a72){
return this['getSegment']((_0xdd7a72['index']+0x2)%this['segments']['length']);

},'getRearSegment':function(_0x8de2b0){
return this['getSegment']((_0x8de2b0['index']+0x1)%this['segments']['length']);

},'debugUpdateRoadWidth':function(_0x1281b7){
this['updateRoadWidth'](_0x1281b7);

},'updateRoadWidth':function(_0x4b261c){
this['roadWidth']=_0x4b261c,this['prodOfHalfWidthAndRoadWidth']=this['halfWidth']*this['roadWidth'];

},'debugUpdateCameraHeight':function(_0x3545ac){
this['cameraHeight']=_0x3545ac,this['playerZ']=this['cameraHeight']*this['cameraDepth'];

},'debugUpdateDrawDistance':function(_0xce5e50){
this['drawDistance']=_0xce5e50;

},'debugUpdateFieldofView':function(_0x3c78a5){
this['fieldOfView']=_0x3c78a5;

},'debugUpdateFogDensity':function(_0x515596){
this['fogDensity']=_0x515596;

},'rumbleWidth':function(_0x13e5ce,_0x5707b0){
return _0x13e5ce/Math['max'](0x4,1.5*_0x5707b0);

},'getRoadWidth':function(_0x37de96,_0x15676e){
return 0x2*_0x37de96/_0x15676e;

},'laneMarkerWidth':function(_0x439973,_0x33f03d){
return _0x439973/Math['max'](0x20,0x8*_0x33f03d);

},'sideMarkerWidth':function(_0x454d98,_0x216973){
return _0x454d98/Math['max'](0x20,0x8*_0x216973);

},'sideShadowWidth':function(_0x190b8c){
return 0.28*_0x190b8c;

},'exponentialFog':function(_0x1bb3f6){
return 0x1/Math['pow'](Math['E'],_0x1bb3f6*_0x1bb3f6*this['fogDensity']);

},'randomChoice':function(_0x29d1d3){
return _0x29d1d3[this['randomInt'](0x0,_0x29d1d3['length']-0x1)];

},'interpolate':function(_0x2c28ec,_0x507437,_0x133c10){
return _0x2c28ec+(_0x507437-_0x2c28ec)*_0x133c10;

},'percentRemaining':function(_0x5f296e){
return _0x5f296e%this['segmentLength']/this['segmentLength'];

},'randomInt':function(_0x9e9c8,_0x296fc9){
return Math['round'](this['interpolate'](_0x9e9c8,_0x296fc9,Math['random']()));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.character')['requires']('impact.entity')['defines'](function(){
EntityCharacter=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/game/blue.png'),'smoke':new ig['Image']('media/graphics/game/smoke.png'),'Direction':{
'STRAIGHT':0x0,'LEFT':0x1,'RIGHT':0x2
},'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['B'],'finished':!0x1,'finishTime':null,'CollisionSide':{
'FRONT':0x0,'BACK':0x1,'LEFT':0x2,'RIGHT':0x3
},'accelerating':!0x1,'player':!0x0,'name':_STRINGS['Results']['Player'],'currentRank':0x0,'carBoostSFXDuration':0x1,'init':function(_0x54af66,_0x53aea2,_0x19394d){
this['parent'](_0x54af66,_0x53aea2,_0x19394d),this['initProps'](_0x19394d),this['speedUpTimer']=new ig['Timer'](this['speedUpLimit']),this['carBoostSFXTimer']=new ig['Timer'](this['carBoostSFXDuration']);

},'initProps':function(_0x1cb3db){
this['ctx']=_0x1cb3db['ctxt'],this['zIndex']=ig['game']['entitiesZIndex']['Game'],this['callbackSpawnSmoke']=_0x1cb3db['callbackSpawnSmoke'],this['callbackShake']=_0x1cb3db['callbackShake'],this['callbackUpdateRankIndicator']=_0x1cb3db['callbackUpdateRankIndicator'],this['callbackCarFinished']=_0x1cb3db['callbackCarFinished'],this['collisionEnabled']=!0x1,this['frameSize']={
'x':0x129,'y':0xa0
},this['spriteColumnCount']=0x3,this['currentFrame']=0x5,this['baseLength']=0x118,this['baseWidth']=0x64,this['length']=this['baseLength'],this['width']=this['baseWidth'],this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['size']={
'x':this['width'],'y':this['length']
},this['currentDirection']=this['touchControlDirection']=this['Direction']['STRAIGHT'],this['speedUpEnabled']=!0x1,this['speedUpSpeedMultiplier']=1.2,this['speedUpLimit']=0x5,this['gameSpeedMultiplier']=0x1,this['rearSegment']=this['frontSegment']=null,this['gameWidth']=_0x1cb3db['gameWidth'],this['gameHalfWidth']=0.5*this['gameWidth'],this['gameHeight']=_0x1cb3db['gameHeight'],this['gameResolution']=_0x1cb3db['gameResolution'],this['gameRoadWidth']=_0x1cb3db['gameRoadWidth'],this['gameCameraDepth']=_0x1cb3db['gameCameraDepth'],this['gamePlayerZ']=_0x1cb3db['gamePlayerZ'],this['maxSpeed']=this['baseMaxSpeed']=_0x1cb3db['maxSpeed'],this['maxSlowSpeed']=0.6*this['maxSpeed'],this['speedUpAdditionalSpeed']=this['baseMaxSpeed']*this['speedUpSpeedMultiplier']-this['baseMaxSpeed'],this['accel']=this['baseAccel']=this['baseMaxSpeed']/0x7,this['decel']=0.2*this['baseMaxSpeed'],this['x']=this['z']=0x0,this['currentRank']=0x9,this['currentSpeed']=0x0,this['horizontalPercentMovementSpeed']=0x8,this['horizontalMovementPercent']=0x0,this['horLimit']=this['laneLimit']=0.8,this['slowSideLane']=0.96*this['laneLimit'],this['roadPosX']=0.35,this['scale']={
'x':0.5,'y':0.5
},this['characterScale']=0.3*(0x1/(this['frameSize']['x']*this['scale']['x'])),this['cameraScale']=this['gameCameraDepth']/this['gamePlayerZ'],this['drawScale']=this['gameHalfWidth']*this['characterScale']*this['gameRoadWidth'],this['destScale']=this['cameraScale']*this['scale']['x']*this['drawScale'],this['initialDestSize']={
'w':this['frameSize']['x']*this['destScale']|0x0,'h':this['frameSize']['y']*this['destScale']|0x0,'wHalf':0.5*this['frameSize']['x']*this['destScale']|0x0
},this['initialDestPos']={
'x':this['gameHalfWidth'],'y':this['gameHeight']-this['initialDestSize']['h']
},this['smokeDelay']=0.1,this['smokeTimer']=new ig['Timer'](this['smokeDelay']),this['shakeduration']=this['shake']=0x0,this['shakeSpeed']=0x78,this['collided']=this['onCollision']=!0x1,this['currentCollisionSide']=null,this['paused']=!0x1,ig['soundHandler']['sfxPlayer']['soundList']['carLoop']['_loop']=!0x0;

},'update':function(){
this['parent'](),this['paused']||(this['shakeduration']+=this['shakeSpeed']*ig['system']['tick'],this['shake']=Math['sin'](this['shakeduration']),this['accelerating']&&(this['horizontalMovementUpdate'](),this['speedUpUpdate'](),this['accelerationUpdate'](),0x0<this['smokeTimer']['delta']()&&(this['callbackSpawnSmoke'](this['getSmokeOffset']()),this['smokeTimer']['reset']())));

},'updateProp':function(_0x56047d){
this['gameWidth']=_0x56047d['width'],this['gameHalfWidth']=0.5*this['gameWidth'],this['gameHeight']=_0x56047d['height'],this['drawScale']=this['gameHalfWidth']*this['characterScale']*this['gameRoadWidth'],this['destScale']=this['cameraScale']*this['scale']['x']*this['drawScale'],this['initialDestSize']={
'w':this['frameSize']['x']*this['destScale']|0x0,'h':this['frameSize']['y']*this['destScale']|0x0,'wHalf':0.5*this['frameSize']['x']*this['destScale']|0x0
},this['initialDestPos']={
'x':this['gameHalfWidth'],'y':this['gameHeight']-this['initialDestSize']['h']
};

},'enableCollision':function(){
this['collisionEnabled']=!0x0;

},'touchAndKeyboardControlUpdate':function(){
if(this['currentDirection']!=this['Direction']['LEFT']&&(ig['input']['pressed']('left')||this['touchControlDirection']==this['Direction']['LEFT']))this['currentDirection']=this['Direction']['LEFT'];
else{
if(this['currentDirection']!=this['Direction']['RIGHT']&&(ig['input']['pressed']('right')||this['touchControlDirection']==this['Direction']['RIGHT']))this['currentDirection']=this['Direction']['RIGHT'];

}this['currentDirection']==this['Direction']['LEFT']&&!ig['input']['state']('left')&&this['touchControlDirection']!=this['Direction']['LEFT']?(this['horizontalMovementPercent']=-0.7,this['currentDirection']=this['Direction']['STRAIGHT']):this['currentDirection']==this['Direction']['RIGHT']&&!ig['input']['state']('right')&&this['touchControlDirection']!=this['Direction']['RIGHT']&&(this['horizontalMovementPercent']=0.7,this['currentDirection']=this['Direction']['STRAIGHT']),this['touchControlDirection']=this['Direction']['STRAIGHT'],this['currentDirection']==this['Direction']['STRAIGHT']&&0x0!=this['horizontalMovementPercent']?0x0<this['horizontalMovementPercent']?(this['horizontalMovementPercent']+=-this['horizontalPercentMovementSpeed']*ig['system']['tick'],0x0>this['horizontalMovementPercent']&&(this['horizontalMovementPercent']=0x0)):(this['horizontalMovementPercent']+=this['horizontalPercentMovementSpeed']*ig['system']['tick'],0x0<this['horizontalMovementPercent']&&(this['horizontalMovementPercent']=0x0)):this['currentDirection']==this['Direction']['LEFT']&&-0x1!=this['horizontalMovementPercent']?(this['horizontalMovementPercent']+=-this['horizontalPercentMovementSpeed']*ig['system']['tick'],-0x1>this['horizontalMovementPercent']&&(this['horizontalMovementPercent']=-0x1)):this['currentDirection']==this['Direction']['RIGHT']&&0x1!=this['horizontalMovementPercent']&&(this['horizontalMovementPercent']+=this['horizontalPercentMovementSpeed']*ig['system']['tick'],0x1<this['horizontalMovementPercent']&&(this['horizontalMovementPercent']=0x1));

},'steeringWheelUpdate':function(){
ig['steeringWheel']['poll'](),this['horizontalMovementPercent']=ig['steeringWheel']['steering'],ig['steeringWheel']['clearPressed']();

},'horizontalMovementUpdate':function(){
ig['steeringWheel']['isSupported']?this['steeringWheelUpdate']():this['touchAndKeyboardControlUpdate'](),this['roadPosX']+=1.4*this['horizontalMovementPercent']*(this['currentSpeed']/this['baseMaxSpeed'])*ig['system']['tick'],this['currentFrame']=0x0==this['horizontalMovementPercent']?0x5:0x0<this['horizontalMovementPercent']?0x5-Math['floor'](0x4*Math['abs'](this['horizontalMovementPercent'])):0x5+Math['floor'](0x4*Math['abs'](this['horizontalMovementPercent'])),this['collided']?(this['currentCollisionSide']==this['CollisionSide']['LEFT']&&this['roadPosX']<this['horLimit']?(this['roadPosX']=this['horLimit'],0x0>this['horizontalMovementPercent']&&(this['currentFrame']=0x7)):this['currentCollisionSide']==this['CollisionSide']['RIGHT']&&this['roadPosX']>this['horLimit']&&(this['roadPosX']=this['horLimit'],0x0<this['horizontalMovementPercent']&&(this['currentFrame']=0x3)),this['currentCollisionSide']=null):this['roadPosX']<-this['laneLimit']?(this['roadPosX']=-this['laneLimit'],0x0>this['horizontalMovementPercent']&&(this['currentFrame']=0x7)):this['roadPosX']>this['laneLimit']&&(this['roadPosX']=this['laneLimit'],0x0<this['horizontalMovementPercent']&&(this['currentFrame']=0x3));

},'speedUpUpdate':function(){
this['speedUpEnabled']&&0x0<=this['speedUpTimer']['delta']()&&(this['speedUpEnabled']=!0x1,this['accel']=this['baseAccel']),!this['speedUpEnabled']&&this['maxSpeed']!=this['baseMaxSpeed']&&(this['maxSpeed']-=0.01*this['baseMaxSpeed'],this['maxSpeed']<this['baseMaxSpeed']&&(this['maxSpeed']=this['baseMaxSpeed']));

},'accelerationUpdate':function(){
this['roadPosX']<this['slowSideLane']&&this['roadPosX']>-this['slowSideLane']&&this['currentCollisionSide']!=this['CollisionSide']['FRONT']?(this['currentSpeed']=this['acceleration'](this['currentSpeed'],this['accel'],ig['system']['tick']),this['currentSpeed']=this['limit'](this['currentSpeed'],0x0,this['maxSpeed'])):(this['currentSpeed']=this['decceleration'](this['currentSpeed'],this['decel'],ig['system']['tick']),this['currentSpeed']=this['limit'](this['currentSpeed'],this['maxSlowSpeed'],this['maxSpeed'])),this['collided']?(this['onCollision']=!0x0,this['collided']=!0x1):this['onCollision']=!0x1;

},'updateCollisionBox':function(_0x23890c){
this['length']=this['baseLength']*_0x23890c,this['width']=this['baseWidth']*_0x23890c,this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['size']={
'x':this['width'],'y':this['length']
};

},'startAcceleration':function(){
this['accelerating']=!0x0,ig['soundHandler']['sfxPlayer']['play']('carLoop');

},'pause':function(){
this['paused']=!0x0,this['speedUpTimer']['pause']();

},'resume':function(){
this['paused']=!0x1,this['speedUpTimer']['unpause']();

},'curveUpdate':function(_0x2d82cc,_0x1b1fcf){
this['roadPosX']-=0x1c*_0x2d82cc*_0x1b1fcf*(this['currentSpeed']/this['baseMaxSpeed'])*ig['system']['tick'];

},'updateHitbox':function(){
this['pos']['x']=this['x']-this['halfWidth'],this['pos']['y']=this['z'];

},'getSmokeOffset':function(){
return 0x5==this['currentFrame']?0x0:0x5>this['currentFrame']?0.06*-(0x1-this['currentFrame']/0x4):0.06*((this['currentFrame']-0x5)/0x4);

},'getSegment':function(){
return this['segment'];

},'getSpeed':function(){
return this['currentSpeed']*this['gameSpeedMultiplier'];

},'acceleration':function(_0x2fd05e,_0x453098,_0x1abe3e){
return _0x2fd05e+_0x453098*_0x1abe3e;

},'decceleration':function(_0x1264c7,_0x3a54f9,_0x2d1cbb){
return _0x1264c7-_0x3a54f9*_0x2d1cbb;

},'limit':function(_0x307f0e,_0x3392ba,_0x4c8b83){
return Math['max'](_0x3392ba,Math['min'](_0x307f0e,_0x4c8b83));

},'drawPlayer':function(){
this['drawSprite']();

},'drawSprite':function(){
this['ctx']['setTransform'](0x1,0x0,0x0,0x1,ig['system']['width']/0x2+this['shake']|0x0,this['initialDestPos']['y']+this['shake']|0x0),this['ctx']['drawImage'](this['image']['data'],this['currentFrame']%this['spriteColumnCount']*this['frameSize']['x']|0x0,Math['floor'](this['currentFrame']/this['spriteColumnCount'])*this['frameSize']['y']|0x0,this['frameSize']['x'],this['frameSize']['y'],-this['initialDestSize']['wHalf'],0x0,this['initialDestSize']['w'],this['initialDestSize']['h']);

},'moveLeft':function(){
this['touchControlDirection']=this['Direction']['LEFT'];

},'moveRight':function(){
this['touchControlDirection']=this['Direction']['RIGHT'];

},'moveStraight':function(){
this['touchControlDirection']=this['Direction']['STRAIGHT'];

},'check':function(_0x3295d4){
this['collisionEnabled']&&(this['collided']=!0x0,_0x3295d4['pos']['y']>this['pos']['y']+this['size']['y']-0x64?(this['slowDown'](_0x3295d4['currentSpeed']),this['currentCollisionSide']=this['CollisionSide']['FRONT']):_0x3295d4['pos']['y']+_0x3295d4['size']['y']-0xa<this['pos']['y']?this['currentCollisionSide']=this['CollisionSide']['BACK']:_0x3295d4['pos']['x']<this['pos']['x']?(this['horLimit']=_0x3295d4['offset']+0.21,this['currentCollisionSide']=this['CollisionSide']['LEFT']):(this['horLimit']=_0x3295d4['offset']-0.21,this['currentCollisionSide']=this['CollisionSide']['RIGHT']),!this['onCollision']&&this['currentCollisionSide']!=this['CollisionSide']['BACK']&&(ig['soundHandler']['sfxPlayer']['play']('carBump'),this['callbackShake']()));

},'slowDown':function(_0x212a81){
this['currentSpeed']=0.84*_0x212a81;

},'speedUp':function(){
0x0<this['carBoostSFXTimer']['delta']()&&(ig['soundHandler']['sfxPlayer']['play']('carBoost'),this['carBoostSFXTimer']['reset']()),this['speedUpEnabled']=!0x0,this['maxSpeed']=this['baseMaxSpeed']*this['speedUpSpeedMultiplier'],this['accel']=this['baseAccel']*this['speedUpSpeedMultiplier'],this['speedUpTimer']['reset']();

},'getSpeedUpMaxPercentage':function(){
return this['currentSpeed']<=this['baseMaxSpeed']?0x0:(this['currentSpeed']-this['baseMaxSpeed'])/this['speedUpAdditionalSpeed'];

},'setRank':function(_0xd2d5e0){
_0xd2d5e0!=this['currentRank']&&(this['currentRank']=_0xd2d5e0,this['callbackUpdateRankIndicator'](_0xd2d5e0));

},'stopCarLoopSFX':function(){
ig['soundHandler']['sfxPlayer']['stop']('carLoop');

},'resumeCarLoopSFX':function(){
ig['soundHandler']['sfxPlayer']['play']('carLoop');

},'setFrontSegment':function(_0x3dbbae){
this['frontSegment']=_0x3dbbae;

},'setRearSegment':function(_0x2795ed){
this['rearSegment']=_0x2795ed;

},'getCharacterRank':function(){
return this['currentRank']+0x1;

},'finish':function(){
this['finished']=!0x0,this['callbackCarFinished'](this);

},'setFinishTime':function(_0x4ba11e){
this['finishTime']=_0x4ba11e;

},'getFinishTime':function(){
return this['finishTime'];

},'getSegmentIndex':function(){
return this['segment']['index'];

},'updateGameRoadWidth':function(_0x85160e){
this['gameRoadWidth']=_0x85160e,this['drawScale']=this['gameHalfWidth']*this['characterScale']*this['gameRoadWidth'],this['destScale']=this['cameraScale']*this['scale']['x']*this['drawScale'],this['initialDestSize']['w']=this['frameSize']['x']*this['destScale']|0x0,this['initialDestSize']['h']=this['frameSize']['y']*this['destScale']|0x0,this['initialDestSize']['wHalf']=0.5*this['initialDestSize']['w']|0x0,this['initialDestPos']['x']=this['gameHalfWidth'],this['initialDestPos']['y']=this['gameHeight']-this['initialDestSize']['h'];

},'interpolate':function(_0x515185,_0x237a37,_0x319d02){
return _0x515185+(_0x237a37-_0x515185)*_0x319d02;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.lens-flare')['requires']('impact.entity')['defines'](function(){
EntityLensFlare=ig['Entity']['extend']({
'flareImage1':new ig['Image']('media/graphics/game/flare/flare1.png'),'flareImage2':new ig['Image']('media/graphics/game/flare/flare2.png'),'flareImage3':new ig['Image']('media/graphics/game/flare/flare3.png'),'flareImage4':new ig['Image']('media/graphics/game/flare/flare4.png'),'flareImage5':new ig['Image']('media/graphics/game/flare/flare5.png'),'flareImage6':new ig['Image']('media/graphics/game/flare/flare6.png'),'flareImage7':new ig['Image']('media/graphics/game/flare/flare7.png'),'init':function(_0x53ef96,_0x3cd169,_0x1a31ec){
this['parent'](_0x53ef96,_0x3cd169,_0x1a31ec),this['zIndex']=ig['game']['entitiesZIndex']['Game']+0xa,this['baseMainPoint']={
'x':0.5*ig['system']['width'],'y':0.15*ig['system']['height']
},this['mainPoint']={
'x':this['baseMainPoint']['x'],'y':this['baseMainPoint']['y']
},this['rotationOffset']=-0x1e+0x3c*Math['random'](),this['baseTargetPoint']={
'x':0.45*ig['system']['width'],'y':0.8*ig['system']['height']
},this['targetPoint']={
'x':this['baseTargetPoint']['x'],'y':this['baseTargetPoint']['y']
},this['mainPointHorLength']=0x32,this['targetHorLength']=this['mainPointVerLength']=0xa,this['midPoint']={
'x':0.5*ig['system']['width'],'y':0.5*ig['system']['height']
},this['flareRadius']=Math['sqrt'](Math['pow'](this['targetPoint']['x']-this['mainPoint']['x'],0x2)+Math['pow'](this['targetPoint']['y']-this['mainPoint']['y'],0x2)),this['newFlareAngle']=this['flareAngle']=Math['atan2'](this['targetPoint']['y']-this['mainPoint']['y'],this['targetPoint']['x']-this['mainPoint']['x']),this['flares']=[{
'image':this['flareImage1'],'alpha':0.5,'x':0xc8,'y':-0x8c,'p':0.2,'drawX':0x0,'drawY':0x0
},{
'image':this['flareImage2'],'alpha':0.5,'x':-0x32,'y':-0x8c,'p':0.4,'drawX':0x0,'drawY':0x0
},{
'image':this['flareImage3'],'alpha':0.5,'x':0x28,'y':0x28,'p':0.4,'drawX':0x0,'drawY':0x0
},{
'image':this['flareImage4'],'alpha':0.5,'x':0x28,'y':-0x140,'p':1.2,'drawX':0x0,'drawY':0x0
},{
'image':this['flareImage5'],'alpha':0.5,'x':-0x1e,'y':-0x208,'p':1.6,'drawX':0x0,'drawY':0x0
},{
'image':this['flareImage6'],'alpha':0.5,'x':-0x1e,'y':-0x2d0,'p':2.4,'drawX':0x0,'drawY':0x0
},{
'image':this['flareImage7'],'alpha':0.5,'x':0xa0,'y':-0x398,'p':2.4,'drawX':0x0,'drawY':0x0
}],this['cosAngle']=Math['cos'](this['flareAngle']),this['sinAngle']=Math['sin'](this['flareAngle']);

},'update':function(){
this['parent'](),this['newFlareAngle']=Math['atan2'](this['targetPoint']['y']-this['mainPoint']['y'],this['targetPoint']['x']-this['mainPoint']['x']),this['flareRadius']=Math['sqrt'](Math['pow'](this['targetPoint']['x']-this['mainPoint']['x'],0x2)+Math['pow'](this['targetPoint']['y']-this['mainPoint']['y'],0x2)),this['newFlareAngle']!=this['flareAngle']&&(this['flareAngle']=this['newFlareAngle'],this['cosAngle']=Math['cos'](this['flareAngle']),this['sinAngle']=Math['sin'](this['flareAngle'])),this['updateFlares']();

},'updateFlares':function(){
for(var _0x1afe37=0x0;
_0x1afe37<this['flares']['length'];
_0x1afe37++){
var _0x39b8bf=this['flares'][_0x1afe37];
_0x39b8bf['drawX']=this['mainPoint']['x']+this['cosAngle']*this['flareRadius']*_0x39b8bf['p']+_0x39b8bf['x'],_0x39b8bf['drawY']=this['mainPoint']['y']+this['sinAngle']*this['flareRadius']*_0x39b8bf['p']+_0x39b8bf['y'];

}
},'updatePos':function(_0x4d41ee,_0x287690,_0x38baad){
this['roadRotation']=(_0x38baad+this['rotationOffset'])*Math['PI']/0xb4,this['mainPoint']['x']=this['baseMainPoint']['x']-_0x4d41ee*this['mainPointHorLength']-0x2bc*Math['sin'](this['roadRotation']),this['mainPoint']['y']=this['baseMainPoint']['y']+_0x287690/0xbb8*this['mainPointVerLength']-0xc8*Math['sin'](this['roadRotation']),this['targetPoint']['x']=this['baseTargetPoint']['x'],this['targetPoint']['y']=this['baseTargetPoint']['y'];

},'draw':function(){
this['parent']();

},'parentDraw':function(_0x8c9fd3){
if(!(0x0>Math['cos'](this['roadRotation']))){
var _0x2647c1=0x0,_0x19c61c=Math['abs'](Math['sin'](this['roadRotation']));
0.2>_0x19c61c&&(_0x2647c1=(0.2-_0x19c61c)/0.2),0x0!=_0x2647c1&&(_0x8c9fd3['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),this['drawFlares'](_0x8c9fd3,_0x2647c1),_0x8c9fd3['globalAlpha']=0x1);

}
},'drawFlares':function(_0x33e810,_0x538a25){
for(var _0x3b3938=0x0;
_0x3b3938<this['flares']['length'];
_0x3b3938++){
var _0x3d153f=this['flares'][_0x3b3938];
_0x33e810['globalAlpha']=_0x538a25*_0x3d153f['alpha'],_0x33e810['drawImage'](_0x3d153f['image']['data'],_0x3d153f['drawX']-0.5*_0x3d153f['image']['width'],_0x3d153f['drawY']-0.5*_0x3d153f['image']['height']);

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.map')['requires']('impact.entity')['defines'](function(){
EntityMap=ig['Entity']['extend']({
'mapBG':new ig['Image']('media/graphics/ui/game/map-mini.png'),'mapBGTop':new ig['Image']('media/graphics/ui/game/map-mini-top.png'),'arrow':new ig['Image']('media/graphics/ui/game/arrow.png'),'endLine':new ig['Image']('media/graphics/ui/game/end-line.png'),'startLine':new ig['Image']('media/graphics/ui/game/start-line.png'),'anchor':'top-right','init':function(_0x359de5,_0x43fca0,_0x260397){
this['parent'](_0x359de5,_0x43fca0,_0x260397),this['pos']=new Vector2(_0x359de5,_0x43fca0),this['initPos']=this['pos']['clone'](),this['endLinePattern']=ig['system']['context']['createPattern'](this['endLine']['data'],'repeat'),this['startLinePattern']=ig['system']['context']['createPattern'](this['startLine']['data'],'repeat'),this['enemyCars']=_0x260397['enemyCars'],this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['size']={
'x':this['mapBG']['width'],'y':this['mapBG']['height']
},this['roadSegments']=_0x260397['roadSegments'],this['endSegment']=_0x260397['endSegment'],this['mapPoints']=[{
'x':0x0,'y':0xc8
},{
'x':0x0,'y':0x0
}],this['alpha']=0x1,this['updateScale'](0x1),this['prevPos']={
'x':this['pos']['x'],'y':this['pos']['y']
},this['gridSize']=0x1e,this['gridCount']=0xc,this['gridLength']=this['gridSize']*this['gridCount'],this['gridPosY']=this['gridPosX']=0x0,this['gridGradientColorStop1']='#ffffff40',this['gridGradientColorStop2']='#0E132300',this['trackFill']='#DBDBDB',this['enemyCarFill']='#A0A0A0',this['enemyCarOutline']='#404040',this['maxY']=this['minY']=this['maxX']=this['minX']=0x0;
for(_0x359de5=0x2;
_0x359de5<this['roadSegments']['length'];
_0x359de5++)_0x43fca0=this['roadSegments'][_0x359de5]['segmentRotation']*(Math['PI']/0xb4),this['mapPoints']['push']({
'x':this['mapPoints'][_0x359de5-0x1]['x']+Math['sin'](_0x43fca0),'y':this['mapPoints'][_0x359de5-0x1]['y']-Math['cos'](_0x43fca0),'rotation':_0x43fca0
}),this['updateXY'](this['mapPoints'][_0x359de5]);
this['horLength']=this['maxX']-this['minX'],this['verLength']=this['maxY']-this['minY'],this['sizeRatio']=this['size']['x']/this['size']['y'],this['mapRatio']=this['horLength']/this['verLength'],this['mapSizeMultiplier']=0x1,this['mapPos']={
'x':this['pos']['x']+0.5*this['size']['x']-(this['minX']+0.5*this['horLength'])*this['mapSizeMultiplier'],'y':this['pos']['y']+0.5*this['size']['y']+0.5*this['verLength']*this['mapSizeMultiplier']
},this['mapPos']={
'x':this['pos']['x']+0.5*this['size']['x'],'y':this['pos']['y']+0.5*this['size']['y']
},this['charRoadPosX']=this['pSegmentCount']=0x0,this['updateGradientAndGridStartingPos']();

},'updateXY':function(_0x22922e){
this['minX']>_0x22922e['x']?this['minX']=_0x22922e['x']:this['maxX']<_0x22922e['x']&&(this['maxX']=_0x22922e['x']),this['minY']>_0x22922e['y']?this['minY']=_0x22922e['y']:this['maxY']<_0x22922e['y']&&(this['maxY']=_0x22922e['y']);

},'updateScale':function(_0x1a3a52){
this['scale']=_0x1a3a52;

},'update':function(){
this['parent'](),ig['sizeHandler']['isResizing']&&this['responsivePos']();
if(this['prevPos']['x']!=this['pos']['x']||this['prevPos']['y']!=this['pos']['y'])this['prevPos']['x']=this['pos']['x'],this['prevPos']['y']=this['pos']['y'],this['updateGradientAndGridStartingPos']();

},'responsivePos':function(){
var _0x370384=1.8<ig['responsive']['scaleY']?1.8:ig['responsive']['scaleY'];
0x1<ig['responsive']['scaleX']&&(_0x370384=2.4<ig['responsive']['scaleX']?2.4:ig['responsive']['scaleX']),this['updateScale'](_0x370384);
var _0x31c5eb=this['size']['x']*_0x370384-this['size']['x'],_0x32bbdb=this['size']['y']*_0x370384-this['size']['y'];
this['pos']['x']=ig['system']['width']-0xa*_0x370384-this['size']['x'],this['pos']['y']=0xa*_0x370384,0x1<_0x370384&&(this['pos']['x']-=_0x31c5eb/0x2,this['pos']['y']+=_0x32bbdb/0x2);

},'updateGradientAndGridStartingPos':function(){
this['grd']=ig['system']['context']['createRadialGradient'](0x0,0x0,0x0,0x0,0x0,this['size']['x']/0x2),this['grd']['addColorStop'](0.4,this['gridGradientColorStop1']),this['grd']['addColorStop'](0.9,this['gridGradientColorStop2']),this['gridHorStartingPos']={
'x':0.5*-this['gridLength'],'y':0.5*-this['gridLength']+this['gridSize']
},this['gridVerStartingPos']={
'x':0.5*-this['gridLength']+this['gridSize'],'y':0.5*-this['gridLength']
},this['mapPos']={
'x':0x0,'y':0x0
};

},'drawGrid':function(_0xb6f197,_0x13dfb5){
ig['system']['context']['save'](),ig['system']['context']['lineWidth']=0x2,ig['system']['context']['strokeStyle']=this['grd'];
var _0x2ab21c=Math['sqrt'](Math['pow'](this['mapPoints'][this['pSegmentCount']]['x'],0x2)+Math['pow'](this['mapPoints'][this['pSegmentCount']]['y'],0x2)),_0x2b1cda=Math['atan'](this['mapPoints'][this['pSegmentCount']]['x']/this['mapPoints'][this['pSegmentCount']]['y']);
this['gridPosX']=-_0x2ab21c*Math['sin'](0.523599-_0x2b1cda),this['gridPosY']=_0x2ab21c*Math['cos'](0.523599-_0x2b1cda);
for(_0x2ab21c=0x0;
_0x2ab21c<this['gridCount']-0x1;
_0x2ab21c++)ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['gridHorStartingPos']['x']+_0xb6f197+this['gridPosX']%this['gridSize'],this['gridHorStartingPos']['y']+_0x13dfb5+_0x2ab21c*this['gridSize']+this['gridPosY']%this['gridSize']),ig['system']['context']['lineTo'](this['gridHorStartingPos']['x']+_0xb6f197+this['gridLength']+this['gridPosX']%this['gridSize'],this['gridHorStartingPos']['y']+_0x13dfb5+_0x2ab21c*this['gridSize']+this['gridPosY']%this['gridSize']),ig['system']['context']['stroke'](),ig['system']['context']['closePath'](),ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['gridVerStartingPos']['x']+_0xb6f197+_0x2ab21c*this['gridSize']+this['gridPosX']%this['gridSize'],this['gridVerStartingPos']['y']+_0x13dfb5+this['gridPosY']%this['gridSize']),ig['system']['context']['lineTo'](this['gridVerStartingPos']['x']+_0xb6f197+_0x2ab21c*this['gridSize']+this['gridPosX']%this['gridSize'],this['gridVerStartingPos']['y']+_0x13dfb5+this['gridLength']+this['gridPosY']%this['gridSize']),ig['system']['context']['stroke'](),ig['system']['context']['closePath']();
ig['system']['context']['restore']();

},'updateCarPos':function(_0x400a17,_0x4cf07c){
this['pSegmentCount']=_0x400a17,this['charRoadPosX']=_0x4cf07c;

},'draw':function(){
this['parent'](),ig['system']['context']['save'](),ig['system']['context']['globalAlpha']=this['alpha'];
var _0x10f9ce=this['size']['x']/0x2,_0x287b83=this['size']['y']/0x2;
ig['system']['context']['translate'](this['pos']['x']+_0x10f9ce,this['pos']['y']+_0x287b83),ig['system']['context']['scale'](this['scale'],this['scale']),this['mapBG']['draw'](-_0x10f9ce,-_0x287b83),this['drawGrid'](0x0,0x0),ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](-_0x10f9ce,-_0x287b83),ig['system']['context']['lineTo'](-_0x10f9ce+0x118,-_0x287b83),ig['system']['context']['lineTo'](-_0x10f9ce+0x118,-_0x287b83+0x118),ig['system']['context']['lineTo'](-_0x10f9ce+0x24,-_0x287b83+0x118),ig['system']['context']['lineTo'](-_0x10f9ce,-_0x287b83+0xf4),ig['system']['context']['clip'](),ig['system']['context']['translate'](this['mapPos']['x'],this['mapPos']['y']),ig['system']['context']['rotate'](0.523599),ig['system']['context']['translate'](-this['mapPos']['x'],-this['mapPos']['y']),ig['system']['context']['translate'](this['mapPos']['x']-this['mapPoints'][this['pSegmentCount']]['x'],this['mapPos']['y']-this['mapPoints'][this['pSegmentCount']]['y']),ig['system']['context']['strokeStyle']=this['trackFill'],ig['system']['context']['lineWidth']=0xe*this['mapSizeMultiplier'],ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['mapPoints'][0x0]['x'],this['mapPoints'][0x0]['y']);
for(_0x2092d0=0x1;
_0x2092d0<this['mapPoints']['length']-0x2;
_0x2092d0++)ig['system']['context']['lineTo'](this['mapPoints'][_0x2092d0]['x']*this['mapSizeMultiplier'],this['mapPoints'][_0x2092d0]['y']*this['mapSizeMultiplier']);
ig['system']['context']['stroke'](),ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['mapPoints'][0x1]['x'],this['mapPoints'][0x1]['y']),ig['system']['context']['lineTo'](this['mapPoints'][0x6]['x'],this['mapPoints'][0x6]['y']),ig['system']['context']['strokeStyle']=this['startLinePattern'],ig['system']['context']['lineWidth']=0xe*this['mapSizeMultiplier'],ig['system']['context']['stroke'](),ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['mapPoints'][this['endSegment']['index']]['x'],this['mapPoints'][this['endSegment']['index']]['y']),ig['system']['context']['lineTo'](this['mapPoints'][this['endSegment']['index']+0x8]['x'],this['mapPoints'][this['endSegment']['index']+0x8]['y']),ig['system']['context']['strokeStyle']=this['endLinePattern'],ig['system']['context']['lineWidth']=0xe*this['mapSizeMultiplier'],ig['system']['context']['stroke']();
for(var _0x2092d0=0x0;
_0x2092d0<this['enemyCars']['length'];
_0x2092d0++){
var _0x15b05e=this['enemyCars'][_0x2092d0],_0x2b651d=this['mapPoints'][_0x15b05e['getSegmentIndex']()];
ig['system']['context']['fillStyle']=this['enemyCarFill'],ig['system']['context']['strokeStyle']=this['enemyCarOutline'],ig['system']['context']['lineWidth']=0x1,ig['system']['context']['beginPath'](),ig['system']['context']['arc'](_0x2b651d['x']*this['mapSizeMultiplier']+0x3*Math['cos'](_0x2b651d['rotation'])*_0x15b05e['offset'],_0x2b651d['y']*this['mapSizeMultiplier']+0x3*Math['sin'](_0x2b651d['rotation'])*_0x15b05e['offset'],0x4*this['mapSizeMultiplier'],0x0,0x2*Math['PI']),ig['system']['context']['fill'](),ig['system']['context']['stroke']();

}ig['system']['context']['translate'](this['mapPoints'][this['pSegmentCount']]['x']*this['mapSizeMultiplier']+0x4*Math['cos'](this['mapPoints'][this['pSegmentCount']]['rotation'])*this['charRoadPosX'],this['mapPoints'][this['pSegmentCount']]['y']*this['mapSizeMultiplier']+0x4*Math['sin'](this['mapPoints'][this['pSegmentCount']]['rotation'])*this['charRoadPosX']),ig['system']['context']['rotate'](this['mapPoints'][this['pSegmentCount']]['rotation']),this['arrow']['draw'](0.5*-this['arrow']['width'],0.5*-this['arrow']['height']),ig['system']['context']['restore'](),ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['translate'](this['pos']['x']+_0x10f9ce,this['pos']['y']+_0x287b83),ig['system']['context']['scale'](this['scale'],this['scale']),this['mapBGTop']['draw'](-_0x10f9ce,-_0x287b83),ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['resetTransform']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.enemy')['requires']('impact.entity')['defines'](function(){
EntityEnemy=ig['Entity']['extend']({
'cars':[new ig['Image']('media/graphics/game/green.png'),new ig['Image']('media/graphics/game/red.png'),new ig['Image']('media/graphics/game/white.png'),new ig['Image']('media/graphics/game/yellow.png')],'Direction':{
'STRAIGHT':0x0,'LEFT':0x1,'RIGHT':0x2
},'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['B'],'accelerating':!0x1,'finished':!0x1,'finishTime':null,'CollisionSide':{
'FRONT':0x0,'BACK':0x1,'LEFT':0x2,'RIGHT':0x3
},'player':!0x1,'init':function(_0x53ec64,_0x5b0c97,_0x3ea2bd){
this['parent'](_0x53ec64,_0x5b0c97,_0x3ea2bd),this['initProps'](_0x3ea2bd),this['speedUpTimer']=new ig['Timer'](this['speedUpLimit']);

},'initProps':function(_0x37c6d3){
this['ctx']=_0x37c6d3['ctxt'],this['callbackCarFinished']=_0x37c6d3['callbackCarFinished'],this['callbackSpawnSmoke']=_0x37c6d3['callbackSpawnSmoke'],this['carCount']=_0x37c6d3['carCount'],this['name']=_0x37c6d3['name'],this['currentSpriteFrame']=this['cars'][this['carCount']%this['cars']['length']],this['zIndex']=ig['game']['entitiesZIndex']['Game'],this['size']={
'x':0x129,'y':0xa0
},this['frameSize']={
'x':0x129,'y':0xa0
},this['spriteColumnCount']=0x3,this['currentFrame']=0x0,this['frameCount']=0x2,this['rearSegment']=this['frontSegment']=this['currentSegment']=null,this['speedUpEnabled']=!0x1,this['speedUpSpeedMultiplier']=1.1,this['speedUpLimit']=0x3,this['gameSpeedMultiplier']=0x1,this['currentCollisionSide']=null,this['baseLength']=0x118,this['baseWidth']=0x64,this['length']=this['baseLength'],this['width']=this['baseWidth'],this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['playerX']=0x0,this['size']={
'x':this['width'],'y':this['length']
},this['currentDirection']=this['Direction']['STRAIGHT'],this['z']=_0x37c6d3['z'],this['smokeZDistance']=0xa,this['smokeZ']=this['z']+this['smokeZDistance'],this['offset']=_0x37c6d3['offset'],this['offsetLimit']=0.6,this['targetOffset']=this['offset'],this['percent']=0x0,this['scale']=0.5,this['scaleSize']={
'x':this['frameSize']['x']*this['scale'],'y':this['frameSize']['y']*this['scale']
},this['maxSpeed']=this['baseMaxSpeed']=_0x37c6d3['maxSpeed'],this['accel']=this['baseAccel']=this['baseMaxSpeed']/0x6,this['decel']=0.5*this['baseMaxSpeed'],this['currentSpeed']=0x0,this['horizontalPercentMovementSpeed']=0xa,this['horizontalMovementPercent']=0x0,this['smokeDelay']=0.1,this['smokeTimer']=new ig['Timer'](this['smokeDelay']),this['shakeduration']=this['shake']=this['roadPosX']=0x0,this['shakeSpeed']=0x78,this['paused']=this['collided']=this['slowedDown']=!0x1,this['loop']=0x0,this['laneChangeMinDelay']=0x1,this['laneChangeMaxDelay']=0x3,this['currentLaneChangeDelay']=0x0,this['horSpeed']=0.2,this['changingLane']=!0x1,this['updateLaneChangeDelay'](),this['changeLaneTimer']=new ig['Timer'](this['currentLaneChangeDelay']);

},'updateCollisionBox':function(_0xc57696){
this['length']=this['baseLength']*_0xc57696,this['width']=this['baseWidth']*_0xc57696,this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['size']={
'x':this['width'],'y':this['length']
};

},'startAcceleration':function(){
this['accelerating']=!0x0;

},'updateLaneChangeDelay':function(){
this['currentLaneChangeDelay']=this['laneChangeMinDelay']+Math['random']()*(this['laneChangeMaxDelay']-this['laneChangeMinDelay']);

},'pause':function(){
this['paused']=!0x0;

},'resume':function(){
this['paused']=!0x1;

},'smokeUpdate':function(){
0x0<this['smokeTimer']['delta']()&&(this['callbackSpawnSmoke'](this['z']-0x64,this['offset']+this['getSmokeOffset']()),this['smokeTimer']['reset']());

},'getSmokeOffset':function(){
return 0x0;

},'speedUpUpdate':function(){
this['speedUpEnabled']&&0x0<=this['speedUpTimer']['delta']()&&(this['speedUpEnabled']=!0x1,this['accel']=this['baseAccel']),!this['speedUpEnabled']&&this['maxSpeed']!=this['baseMaxSpeed']&&(this['maxSpeed']-=0.05*this['baseMaxSpeed'],this['maxSpeed']<this['baseMaxSpeed']&&(this['maxSpeed']=this['baseMaxSpeed']));

},'movementUpdate':function(){
this['speedUpUpdate'](),this['z']=this['increase'](this['z'],ig['system']['tick']*this['getSpeed']());

},'curveUpdate':function(_0xbaf260,_0x437063){
this['roadPosX']-=_0xbaf260*_0x437063*(this['currentSpeed']/this['baseMaxSpeed']);

},'updateHitbox':function(){
this['pos']['x']=this['x']-this['halfWidth'],this['pos']['y']=this['z'];

},'update':function(){
this['parent'](),this['paused']||(this['shakeduration']+=this['shakeSpeed']*ig['system']['tick'],this['shake']=Math['sin'](this['shakeduration']),this['accelerating']&&(this['changeLaneCheck'](),this['changeLaneUpdate'](),this['accelerationUpdate'](),this['smokeUpdate']()));

},'changeLaneCheck':function(){
!this['changingLane']&&0x0<=this['changeLaneTimer']['delta']()&&(this['changingLane']=!0x0,0.4>=Math['random']()?(this['targetOffset']=this['playerX'],this['targetOffset']<-this['offsetLimit']?this['targetOffset']=-this['offsetLimit']:this['targetOffset']>this['offsetLimit']&&(this['targetOffset']=this['offsetLimit'])):this['targetOffset']=-this['offsetLimit']+0x2*Math['random']()*this['offsetLimit']);

},'changeLaneUpdate':function(){
if(this['changingLane']&&this['offset']!=this['targetOffset']){
var _0x176706=this['currentSpeed']/this['baseMaxSpeed']*ig['system']['tick']*this['horSpeed'];
this['offset']<this['targetOffset']?(this['offset']+=_0x176706,this['offset']>this['targetOffset']&&(this['offset']=this['targetOffset'],this['resetChangeLaneHandler']())):(this['offset']-=_0x176706,this['offset']<this['targetOffset']&&(this['offset']=this['targetOffset'],this['resetChangeLaneHandler']()));

}
},'resetChangeLaneHandler':function(){
this['updateLaneChangeDelay'](),this['changeLaneTimer']['set'](this['currentLaneChangeDelay']),this['changingLane']=!0x1;

},'getCurrentSpeed':function(){

},'getSpeed':function(){
return this['currentSpeed']*this['gameSpeedMultiplier'];

},'accelerationUpdate':function(){
this['slowedDown']?this['slowedDown']=!0x1:this['currentSpeed']<this['maxSpeed']?(this['currentSpeed']=this['acceleration'](this['currentSpeed'],this['accel'],ig['system']['tick']),this['currentSpeed']=this['limit'](this['currentSpeed'],0x0,this['maxSpeed'])):this['currentSpeed']>this['maxSpeed']&&(this['currentSpeed']=this['acceleration'](this['currentSpeed'],0.5*-this['accel'],ig['system']['tick'])),this['collided']=!0x1;

},'slowDown':function(_0x531ecd){
this['currentSpeed']=0.9*_0x531ecd;

},'acceleration':function(_0x3823d0,_0xc3a82c,_0x214905){
return _0x3823d0+_0xc3a82c*_0x214905;

},'limit':function(_0x140b09,_0x190fcb,_0x52f2b4){
return Math['max'](_0x190fcb,Math['min'](_0x140b09,_0x52f2b4));

},'updateSpriteFrame':function(_0x4faaaf){
this['playerX']=_0x4faaaf,_0x4faaaf=(this['offset']-_0x4faaaf)/0.8,0x1<_0x4faaaf?_0x4faaaf=0x1:-0x1>_0x4faaaf&&(_0x4faaaf=-0x1),this['currentFrame']=0x0==_0x4faaaf?0x5:0x0>_0x4faaaf?0x5-Math['floor'](0x4*Math['abs'](_0x4faaaf)):0x5+Math['floor'](0x4*Math['abs'](_0x4faaaf)),this['offset']<this['targetOffset']?(this['currentFrame']-=0x1,0x0>this['currentFrame']&&(this['currentFrame']=0x0)):this['offset']>this['targetOffset']&&(this['currentFrame']+=0x1,0xa<this['currentFrame']&&(this['currentFrame']=0xa));

},'draw':function(){
this['parent']();

},'check':function(_0x4c7625){
this['collided']=!0x0,_0x4c7625['pos']['y']>this['pos']['y']+this['size']['y']-0x64?(this['slowDown'](_0x4c7625['currentSpeed']),this['currentCollisionSide']=this['CollisionSide']['FRONT']):_0x4c7625['pos']['y']+_0x4c7625['size']['y']-0xa<this['pos']['y']?this['currentCollisionSide']=this['CollisionSide']['BACK']:this['horizontalCollision']();

},'horizontalCollision':function(){
this['changingLane']&&(this['targetOffset']=this['offset'],this['resetChangeLaneHandler']());

},'increase':function(_0x4045b4,_0x4bb2ae){
return _0x4045b4+_0x4bb2ae;

},'speedUp':function(){
this['speedUpEnabled']=!0x0,this['maxSpeed']=this['baseMaxSpeed']*this['speedUpSpeedMultiplier'],this['accel']=this['baseAccel']*this['speedUpSpeedMultiplier'],this['speedUpTimer']['reset']();

},'getSegment':function(){
return this['currentSegment'];

},'setSegment':function(_0x358df7){
this['currentSegment']=_0x358df7,this['currentSegment']['cars']['push'](this);

},'updateSegment':function(_0x3d45c9){
this['currentSegment']['cars']['splice'](this['currentSegment']['cars']['indexOf'](this),0x1),this['currentSegment']=_0x3d45c9,this['currentSegment']['cars']['push'](this);

},'setFrontSegment':function(_0x7fb9cd){
this['frontSegment']=_0x7fb9cd;

},'setRearSegment':function(_0x58aaa7){
this['rearSegment']=_0x58aaa7;

},'getSegmentIndex':function(){
return this['currentSegment']['index'];

},'finish':function(){
this['finished']=!0x0,this['callbackCarFinished'](this);

},'setFinishTime':function(_0x3d245a){
this['finishTime']=_0x3d245a;

},'getFinishTime':function(){
return this['finishTime'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.smoke')['requires']('impact.entity')['defines'](function(){
EntitySmoke=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/game/smoke.png'),'init':function(_0x3c82db,_0xca8a38,_0x777e3){
this['parent'](_0x3c82db,_0xca8a38,_0x777e3),this['initProps'](_0x777e3);

},'initProps':function(_0x39b799){
this['ctx']=_0x39b799['ctxt'],this['zIndex']=ig['game']['entitiesZIndex']['Game'],this['size']={
'x':this['image']['width'],'y':this['image']['height']
},this['z']=_0x39b799['z'],this['offsetX']=_0x39b799['offset'],this['percent']=this['offsetY']=0x0,this['alpha']=this['scale']=0.5,this['duration']=0.2,this['smokeTimer']=new ig['Timer'](this['duration']),this['maxSpeed']=this['baseMaxSpeed']=_0x39b799['maxSpeed'],this['animating']=!0x0,this['paused']=!0x1;

},'reset':function(_0x1c5f02,_0x45700d){
this['z']=_0x1c5f02,this['offsetX']=_0x45700d,this['alpha']=0.5,this['animating']=!0x0,this['smokeTimer']['reset'](),this['paused']=!0x1;

},'movementUpdate':function(){
this['z']+=ig['system']['tick']*this['maxSpeed'];

},'curveUpdate':function(_0x45135f,_0x6a2a06){
this['roadPosX']-=_0x45135f*_0x6a2a06*(this['currentSpeed']/this['baseMaxSpeed']);

},'update':function(){
this['parent'](),this['animating']&&(0x0>this['smokeTimer']['delta']()?this['alpha']=0.5*(-this['smokeTimer']['delta']()/this['duration']):(this['alpha']=0x0,this['stop']()));

},'stop':function(){
this['animating']=!0x1,this['callbackReturnSmoke'](this);

},'getCurrentSpeed':function(){

},'getSpeed':function(){
return this['currentSpeed'];

},'accelerationUpdate':function(){
this['currentSpeed']<this['maxSpeed']?(this['currentSpeed']=this['acceleration'](this['currentSpeed'],this['accel'],ig['system']['tick']),this['currentSpeed']=this['limit'](this['currentSpeed'],0x0,this['maxSpeed'])):this['currentSpeed']>this['maxSpeed']&&(this['currentSpeed']=this['acceleration'](this['currentSpeed'],0.5*-this['accel'],ig['system']['tick']));

},'acceleration':function(_0x4b5e84,_0x5b2d77,_0x44238b){
return _0x4b5e84+_0x5b2d77*_0x44238b;

},'limit':function(_0x1030df,_0x1443da,_0xce9b4d){
return Math['max'](_0x1443da,Math['min'](_0x1030df,_0xce9b4d));

},'updateSpriteFrame':function(_0x19ba1c){
_0x19ba1c=(this['offset']-_0x19ba1c)/0.8,0x1<_0x19ba1c?_0x19ba1c=0x1:-0x1>_0x19ba1c&&(_0x19ba1c=-0x1),this['currentFrame']=0x0==_0x19ba1c?0x5:0x0>_0x19ba1c?0x5-Math['floor'](0x4*Math['abs'](_0x19ba1c)):0x5+Math['floor'](0x4*Math['abs'](_0x19ba1c));

},'draw':function(){
this['parent']();

},'pause':function(){
this['paused']=!0x0,this['smokeTimer']['pause']();

},'resume':function(){
this['paused']=!0x1,this['smokeTimer']['unpause']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.pause')['requires']('impact.entity','game.entities.popups.settings','game.entities.buttons.button-generic')['defines'](function(){
EntityPause=EntitySettings['extend']({
'buttonHomeImage':new ig['Image']('media/graphics/ui/common/btn-home.png'),'buttonRetryImage':new ig['Image']('media/graphics/ui/common/btn-retry.png'),'grid':new ig['Image']('media/graphics/ui/common/grid.png'),'PauseInputs':{
'RESUME':0x0,'RETRY':0x1,'HOME':0x2
},'init':function(_0x321237,_0x1b1404,_0x4b3f4d){
this['parent'](_0x321237,_0x1b1404,_0x4b3f4d),this['currentPauseInput']=null,this['callbackHome']=this['callbackHome']['bind'](this),this['callbackRetry']=this['callbackRetry']['bind'](this),this['buttonHome']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonHomeImage'],'clickImage':null,'callback':this['callbackHome'],'zIndex':this['zIndex']+0x2
}),this['buttonHome']['pos']['x']=this['containerPos']['x']+0.75*this['size']['x']-0.5*this['buttonHome']['size']['x'],this['buttonHome']['pos']['y']=this['containerPos']['y']+0.84*this['size']['y']-0.5*this['buttonHome']['size']['y'],this['buttonRetry']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonRetryImage'],'clickImage':null,'callback':this['callbackRetry'],'zIndex':this['zIndex']+0x2
}),this['buttonRetry']['pos']['x']=this['containerPos']['x']+0.25*this['size']['x']-0.5*this['buttonRetry']['size']['x'],this['buttonRetry']['pos']['y']=this['containerPos']['y']+0.84*this['size']['y']-0.5*this['buttonRetry']['size']['y'],this['buttonHome']['enable'](!0x1),this['buttonRetry']['enable'](!0x1),this['transition']=!0x1,this['transitionAlpha']=0x0,this['transitionGrd']=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']),this['transitionGrd']['addColorStop'](0x0,ig['game']['transitionGrid']['gradientColorStop1']),this['transitionGrd']['addColorStop'](0x1,ig['game']['transitionGrid']['gradientColorStop2']);

},'update':function(){
this['transition']&&ig['game']['transitionGrid']['update'](),this['parent'](),this['killed']||(this['buttonHome']['offsetY']=this['pos']['y'],this['buttonRetry']['offsetY']=this['pos']['y'],this['buttonHome']['alpha']=this['alpha'],this['buttonRetry']['alpha']=this['alpha']);

},'updateButton':function(){
if(!this['killed']){
this['parent']();
var _0x21278f=2.7<ig['responsive']['scaleY']?2.7:ig['responsive']['scaleY'];
this['buttonHome']['updateButtonScaling'](_0x21278f,_0x21278f),this['buttonRetry']['updateButtonScaling'](_0x21278f,_0x21278f);
var _0x2b6d1f=ig['system']['height']/0x2,_0x2cc5ba=ig['system']['width']/0x2;
this['buttonHome']['pos']['x']=_0x2cc5ba+0x78*_0x21278f-0.5*this['buttonHome']['size']['x'],this['buttonHome']['pos']['y']=_0x2b6d1f+0x6e*_0x21278f,this['buttonRetry']['pos']['x']=_0x2cc5ba-0x78*_0x21278f-0.5*this['buttonRetry']['size']['x'],this['buttonRetry']['pos']['y']=_0x2b6d1f+0x6e*_0x21278f;

}
},'draw':function(){
this['killed']||(ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['fillStyle']=this['gradient'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['transition']&&(ig['system']['context']['globalAlpha']=this['transitionAlpha'],ig['system']['context']['fillStyle']=this['transitionGrd'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['game']['transitionGrid']['draw'](this['transitionGrd'],this['grid']),ig['system']['context']['globalAlpha']=this['alpha']),this['drawContainer'](ig['system']['context']),ig['system']['context']['globalAlpha']=0x1);

},'enableButtons':function(){
this['parent'](),this['buttonHome']['enable'](!0x0),this['buttonRetry']['enable'](!0x0);

},'disableButtons':function(){
this['parent'](),this['buttonHome']['enable'](!0x1),this['buttonRetry']['enable'](!0x1);

},'callbackOkay':function(){
this['currentPauseInput']=this['PauseInputs']['RESUME'],this['parent']();

},'callbackHome':function(){
this['currentPauseInput']=this['PauseInputs']['HOME'],this['disableButtons'](),this['animateOut']();

},'callbackRetry':function(){
this['currentPauseInput']=this['PauseInputs']['RETRY'],this['disableButtons'](),this['animateTransition']();

},'animateOutCompleted':function(){
this['currentPauseInput']==this['PauseInputs']['RESUME']?this['callback']():this['currentPauseInput']==this['PauseInputs']['RETRY']?ig['game']['director']['reloadLevel']():ig['game']['director']['jumpTo'](LevelTitle);

},'animateTransition':function(){
this['transition']=!0x0,this['tween']({
'pos':{
'x':0x0,'y':0x64
},'alpha':0x0,'transitionAlpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
})['start'](),this['tween']({

},0.6,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateOutCompleted']
})['start']();

},'kill':function(){
this['buttonRetry']['kill'](),this['buttonRetry']=null,this['buttonHome']['kill'](),this['buttonHome']=null,this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.post-game')['requires']('impact.entity','game.entities.buttons.button-generic','game.entities.popups.rank-name-container')['defines'](function(){
EntityPostGame=ig['Entity']['extend']({
'backgroundSide':new ig['Image']('media/graphics/ui/difficulty-select/bg-side.png'),'buttonIdleImage':new ig['Image']('media/graphics/ui/common/button.png'),'PostGameInput':{
'HOME':0x0,'CONTINUE':0x1
},'init':function(_0x103f17,_0x429776,_0x5b0534){
this['parent'](_0x103f17,_0x429776,_0x5b0534),this['callbackPostgameAnimationCompleted']=_0x5b0534['callbackPostgameAnimationCompleted'],this['carRankings']=this['carRankings'],this['animateInCompleted']=this['animateInCompleted']['bind'](this),this['callbackHome']=this['callbackHome']['bind'](this),this['callbackContinue']=this['callbackContinue']['bind'](this),this['animateOutCompleted']=this['animateOutCompleted']['bind'](this),this['zIndex']=ig['game']['entitiesZIndex']['Popup']+0xa,this['alpha']=0x0,this['killed']=!0x1,this['raceResultContainerFill']='#0E1323',this['raceResultTextFill']='#ffffff',this['playerResultContainerFill']='#3E9AFF',this['enemyResultContainerFill']=this['playerResultTextFill']='#ffffff',this['enemyResultTextFill']='#0E1323',this['uiAnimatingPos']={
'x':0x1e,'y':-0x1e
},this['trackCount']=ig['game']['trackCount'],this['textFormat']={
'align':'center','font':'52px\x20noir-pro-bold','fillStyle':'#ffffff','text':_STRINGS['DifficultySelect']['tracks'][this['trackCount']-0x1],'x':0.7*ig['system']['width'],'y':0x46
},this['gradientAlpha']=0x0,this['onResize'](),this['buttonHome']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonIdleImage'],'clickImage':null,'callback':this['callbackHome'],'zIndex':this['zIndex']+0x3
}),this['buttonHomePos']={
'x':0.57*ig['system']['width']-0.5*this['buttonHome']['size']['x'],'y':0.875*ig['system']['height']-0.5*this['buttonHome']['size']['y']
},this['buttonHome']['alpha']=0x0,this['buttonHome']['addText']({
'text':_STRINGS['Results']['Home']
}),this['buttonHome']['enable'](!0x1),this['buttonHome']['pos']['x']=this['buttonHomePos']['x'],this['buttonHome']['pos']['y']=this['buttonHomePos']['y'],this['buttonContinue']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonIdleImage'],'clickImage':null,'callback':this['callbackContinue'],'zIndex':this['zIndex']+0x3
}),this['buttonContinuePos']={
'x':0.83*ig['system']['width']-0.5*this['buttonContinue']['size']['x'],'y':0.875*ig['system']['height']-0.5*this['buttonContinue']['size']['y']
},this['buttonContinue']['alpha']=0x0,this['buttonContinue']['addText']({
'text':_STRINGS['Results']['Continue']
}),this['buttonContinue']['enable'](!0x1),this['buttonContinue']['pos']['x']=this['buttonContinuePos']['x'],this['buttonContinue']['pos']['y']=this['buttonContinuePos']['y'],this['initRankContainers'](),this['currentInput']=null,ig['game']['sortEntitiesDeferred'](),this['animateIn']();

},'createGrd':function(){
this['grd']=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']),this['grd']['addColorStop'](0x0,ig['game']['transitionGrid']['gradientColorStop1']),this['grd']['addColorStop'](0x1,ig['game']['transitionGrid']['gradientColorStop2']);

},'callbackHome':function(){
this['currentInput']=this['PostGameInput']['HOME'],this['disableButtons'](),ig['game']['director']['jumpTo'](LevelTitle);

},'callbackContinue':function(){
this['currentInput']=this['PostGameInput']['CONTINUE'],this['disableButtons'](),this['animateOut']();

},'initRankContainers':function(){
this['rankingContainer']=ig['game']['spawnEntity'](EntityRankNameContainer,0x0,0x0,{
'size':{
'x':0x208,'y':0x20
},'containerFill':this['raceResultContainerFill'],'textFill':this['raceResultTextFill'],'centerText':_STRINGS['Results']['RaceResults'],'zIndex':this['zIndex']+0x3
}),this['rankingContainer']['pos']['x']=0.7*ig['system']['width']-0.5*this['rankingContainer']['size']['x'],this['rankingContainer']['pos']['y']=0.14*ig['system']['height'],this['rankingContainer']['alpha']=0x0,this['rankNameContainers']=[],this['player'];
for(var _0x556935=0x0;
_0x556935<this['carRankings']['length'];
_0x556935++){
var _0xd9f370=this['carRankings'][_0x556935];
_0xd9f370['player']&&(this['player']=_0xd9f370),_0xd9f370=ig['game']['spawnEntity'](EntityRankNameContainer,0x0,0x0,{
'size':{
'x':0x208,'y':0x20
},'containerFill':_0xd9f370['player']?this['playerResultContainerFill']:this['enemyResultContainerFill'],'textFill':_0xd9f370['player']?this['playerResultTextFill']:this['enemyResultTextFill'],'centerText':_0xd9f370['name'],'leftText':_0x556935+0x1,'rightText':this['converToTimeString'](_0xd9f370['finishTime']),'zIndex':this['zIndex']+0x3
}),_0xd9f370['pos']['x']=0.7*ig['system']['width']-0.5*this['rankingContainer']['size']['x'],_0xd9f370['pos']['y']=0.2*ig['system']['height']+(_0xd9f370['size']['y']+0x5)*_0x556935,_0xd9f370['alpha']=0x0,0x3>_0x556935&&_0xd9f370['addRankImage'](_0x556935),this['rankNameContainers']['push'](_0xd9f370);

}_0xd9f370=ig['game']['load']('levelScoreData'),null==_0xd9f370?(_0xd9f370={

},_0x556935={
'rank':this['player']['getCharacterRank'](),'time':this['player']['finishTime']
},_0xd9f370['track'+ig['game']['trackCount']]=_0x556935,ig['game']['save']('levelScoreData',_0xd9f370)):(_0x556935=_0xd9f370['track'+ig['game']['trackCount']],null==_0x556935?(_0x556935={
'rank':this['player']['getCharacterRank'](),'time':this['player']['finishTime']
},_0xd9f370['track'+ig['game']['trackCount']]=_0x556935,ig['game']['save']('levelScoreData',_0xd9f370)):_0x556935['rank']>this['player']['getCharacterRank']()?(_0x556935['rank']=this['player']['getCharacterRank'](),_0x556935['time']=this['player']['finishTime'],_0xd9f370['track'+ig['game']['trackCount']]=_0x556935,ig['game']['save']('levelScoreData',_0xd9f370)):_0x556935['rank']==this['player']['getCharacterRank']()&&_0x556935['time']>this['player']['finishTime']&&(_0x556935['time']=this['player']['finishTime'],_0xd9f370['track'+ig['game']['trackCount']]=_0x556935,ig['game']['save']('levelScoreData',_0xd9f370))),_0xd9f370=ig['game']['spawnEntity'](EntityRankNameContainer,0x0,0x0,{
'size':{
'x':0x208,'y':0x20
},'containerFill':'#00000000','textFill':'#ffffff','centerText':this['ordinal_suffix_of'](_0x556935['rank']),'leftText':_STRINGS['Results']['Best'],'rightText':this['converToTimeString'](_0x556935['time']),'zIndex':this['zIndex']+0x3
}),_0xd9f370['pos']['x']=0.7*ig['system']['width']-0.5*this['rankingContainer']['size']['x'],_0xd9f370['pos']['y']=0.2*ig['system']['height']+(_0xd9f370['size']['y']+0x5)*this['carRankings']['length']+0xa,_0xd9f370['alpha']=0x0,0x3>=_0x556935['rank']&&_0xd9f370['addMiddleRankImage'](_0x556935['rank']-0x1),this['rankNameContainers']['push'](_0xd9f370);

},'ordinal_suffix_of':function(_0x10bb32){
var _0x1e3b0c=_0x10bb32%0xa,_0x19f9c0=_0x10bb32%0x64;
return 0x1==_0x1e3b0c&&0xb!=_0x19f9c0?_0x10bb32+'st':0x2==_0x1e3b0c&&0xc!=_0x19f9c0?_0x10bb32+'nd':0x3==_0x1e3b0c&&0xd!=_0x19f9c0?_0x10bb32+'rd':_0x10bb32+'th';

},'converToTimeString':function(_0x2e1e5d){
var _0x3bf953=Math['floor'](_0x2e1e5d/0x3c);
0x0<_0x3bf953&&(_0x2e1e5d-=0x3c*_0x3bf953);
var _0x5b5035=Math['floor'](_0x2e1e5d);
return 0x0<_0x5b5035&&(_0x2e1e5d-=_0x5b5035),_0x2e1e5d=Math['floor'](0x3e8*_0x2e1e5d),this['pad_with_zeroes'](_0x3bf953,0x2)+':'+this['pad_with_zeroes'](_0x5b5035,0x2)+'.'+this['pad_with_zeroes'](_0x2e1e5d,0x3);

},'pad_with_zeroes':function(_0x22b280,_0x8be90){
for(var _0x1c886a=''+_0x22b280;
_0x1c886a['length']<_0x8be90;
)_0x1c886a='0'+_0x1c886a;
return _0x1c886a;

},'draw':function(){
ig['system']['context']['save'](),ig['system']['context']['globalAlpha']=this['gradientAlpha'],ig['system']['context']['fillStyle']=this['grd'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['globalAlpha']=this['alpha'],this['currentInput']!=this['PostGameInput']['CONTINUE']?this['drawSideBackground'](ig['system']['context'],-this['uiAnimatingPos']['x'],0x0):(ig['system']['context']['globalAlpha']=0x1,this['drawSideBackground'](ig['system']['context'],0x0,0x0),ig['system']['context']['globalAlpha']=this['alpha']),this['drawText'](),ig['system']['context']['restore']();

},'drawSideBackground':function(_0x4806af,_0x15a321,_0x351b2a){
if(!(1.3<ig['responsive']['scaleY'])){
var _0x471a94=ig['system']['height']/this['backgroundSide']['height'];
_0x4806af['drawImage'](this['backgroundSide']['data'],_0x15a321,_0x351b2a,this['backgroundSide']['width']*_0x471a94,this['backgroundSide']['height']*_0x471a94);

}
},'onResize':function(){
this['_screenW']=~~innerWidth,this['_screenH']=~~innerHeight,this['grd']=null,this['createGrd'](),this['ElementUpdateCount']=0x0;

},'update':function(){
this['parent']();
if(~~innerWidth!=this['_screenW']||~~innerHeight!=this['_screenH'])this['onResize']();
this['updateElements']();

},'ElementUpdateCount':0x0,'updateElements':function(){
if(!this['animating']){
if(0x3<this['ElementUpdateCount'])return;
this['ElementUpdateCount']++;

}var _0x563987=ig['responsive']['scaleY'];
this['buttonHome']['alpha']=this['alpha'],this['buttonContinue']['alpha']=this['alpha'],this['rankingContainer']['alpha']=this['alpha'];
var _0x19e05d=0x1;
this['rankingContainer']['pos']['x']=0.7*ig['system']['width']-this['rankingContainer']['size']['x']/0x2,this['textFormat']['x']=0.7*ig['system']['width'],this['textFormat']['y']=0x32*_0x563987,this['rankingContainer']['pos']['y']=0.14*ig['system']['height'],0x1<_0x563987&&(this['rankingContainer']['pos']['x']=0.76*ig['system']['width']-this['rankingContainer']['size']['x']/0x2,this['textFormat']['x']=0.76*ig['system']['width'],this['rankingContainer']['pos']['y']=0x50*_0x563987),1.3<_0x563987&&(this['rankingContainer']['pos']['x']=ig['system']['width']/0x2-this['rankingContainer']['size']['x']/0x2,this['rankingContainer']['pos']['y']=0x64*_0x563987,_0x19e05d=2.3<_0x563987?2.3:_0x563987,this['textFormat']['x']=ig['system']['width']/0x2,this['textFormat']['y']=0x3c*_0x563987),this['rankingContainer']['offset']['x']=-this['uiAnimatingPos']['x'],this['rankingContainer']['offset']['y']=-this['uiAnimatingPos']['y'],this['rankingContainer']['updateScale'](_0x19e05d);
for(var _0x5e0bf8=0x0,_0x5ae308=this['rankNameContainers'][0x0]['size']['y']*_0x19e05d,_0x55caf3=0xa*_0x19e05d;
_0x5e0bf8<this['rankNameContainers']['length'];
_0x5e0bf8++)this['rankNameContainers'][_0x5e0bf8]['alpha']=this['alpha'],this['rankNameContainers'][_0x5e0bf8]['offset']['x']=-this['uiAnimatingPos']['x']*(0x1+0.2*_0x5e0bf8),this['rankNameContainers'][_0x5e0bf8]['offset']['y']=-this['uiAnimatingPos']['y']*(0x1+0.2*_0x5e0bf8),this['rankNameContainers'][_0x5e0bf8]['pos']['x']=this['rankingContainer']['pos']['x'],this['rankNameContainers'][_0x5e0bf8]['pos']['y']=this['rankingContainer']['pos']['y']+this['rankingContainer']['size']['y']+0x1e*_0x19e05d+_0x5ae308*_0x5e0bf8+_0x55caf3*_0x5e0bf8,1.3<_0x563987?this['rankNameContainers'][_0x5e0bf8]['updateScale'](_0x19e05d):this['rankNameContainers'][_0x5e0bf8]['updateScale'](0x1);
_0x19e05d=2.07<_0x563987?2.07:_0x563987,_0x5e0bf8=this['rankingContainer']['pos']['x']+this['rankingContainer']['size']['x']/0x2,1.2<_0x563987&&1.3>_0x563987?(this['buttonHome']['pos']['x']=_0x5e0bf8-this['buttonHome']['size']['x']/0x2-this['uiAnimatingPos']['x'],this['buttonHome']['pos']['y']=0.86*ig['system']['height']-0x2*this['uiAnimatingPos']['y'],this['buttonContinue']['pos']['x']=_0x5e0bf8-this['buttonContinue']['size']['x']/0x2-this['uiAnimatingPos']['x'],this['buttonContinue']['pos']['y']=this['buttonHome']['pos']['y']-0xa*_0x19e05d-this['buttonHome']['size']['y']-0x2*this['uiAnimatingPos']['y']):(this['buttonContinue']['pos']['x']=_0x5e0bf8+0xa*_0x19e05d-this['uiAnimatingPos']['x'],this['buttonContinue']['pos']['y']=0.86*ig['system']['height']-0x2*this['uiAnimatingPos']['y'],this['buttonHome']['pos']['x']=_0x5e0bf8-0xa*_0x19e05d-this['buttonHome']['size']['x']-this['uiAnimatingPos']['x'],this['buttonHome']['pos']['y']=0.86*ig['system']['height']-0x2*this['uiAnimatingPos']['y'],0x1<_0x563987&&1.3>_0x563987&&(this['buttonContinue']['pos']['x']=ig['system']['width']-0xa*_0x19e05d-this['buttonContinue']['size']['x']-this['uiAnimatingPos']['x'],this['buttonHome']['pos']['x']=this['buttonContinue']['pos']['x']-0xa*_0x19e05d-this['buttonHome']['size']['x'])),2.66<_0x563987&&(_0x19e05d=0x4<_0x563987?0x4:_0x563987,this['buttonHome']['pos']['x']=_0x5e0bf8-this['buttonHome']['size']['x']/0x2-this['uiAnimatingPos']['x'],this['buttonContinue']['pos']['x']=_0x5e0bf8-this['buttonContinue']['size']['x']/0x2-this['uiAnimatingPos']['x'],this['buttonContinue']['pos']['y']=this['buttonHome']['pos']['y']-this['buttonHome']['size']['y']-0xa*_0x19e05d-0x2*this['uiAnimatingPos']['y']),this['buttonContinue']['updateButtonScaling'](_0x19e05d,_0x19e05d),this['buttonHome']['updateButtonScaling'](_0x19e05d,_0x19e05d);

},'drawText':function(){
ig['system']['context']['save']();
var _0x27f6c7=3.27<ig['responsive']['scaleY']?3.27:ig['responsive']['scaleY'];
1.31>_0x27f6c7&&(_0x27f6c7=0x1),ig['system']['context']['translate'](this['pos']['x']+this['textFormat']['x']-this['uiAnimatingPos']['x'],this['pos']['y']+this['textFormat']['y']-this['uiAnimatingPos']['y']),ig['system']['context']['scale'](_0x27f6c7,_0x27f6c7),ig['system']['context']['textAlign']=this['textFormat']['align'],ig['system']['context']['textBaseline']='middle',ig['system']['context']['font']=this['textFormat']['font'],ig['system']['context']['fillStyle']=this['textFormat']['fillStyle'],ig['system']['context']['fillText'](this['textFormat']['text'],0x0,0x0),ig['system']['context']['restore']();

},'animateIn':function(){
ig['soundHandler']['sfxPlayer']['play']('screenSwoosh'),ig['soundHandler']['sfxPlayer']['play']('postgame'),this['animating']=!0x0,this['animationTween']=this['tween']({
'alpha':0x1,'gradientAlpha':0x1,'uiAnimatingPos':{
'x':0x0,'y':0x0
}
},0x1,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['animateInCompleted']
}),this['animationTween']['start']();

},'animateInCompleted':function(){
this['animating']=!0x1,this['callbackPostgameAnimationCompleted'](),this['enableButtons']();

},'enableButtons':function(){
this['buttonHome']['enable'](!0x0),this['buttonContinue']['enable'](!0x0);

},'disableButtons':function(){
this['buttonHome']['enable'](!0x1),this['buttonContinue']['enable'](!0x1);

},'animateOut':function(){
ig['soundHandler']['sfxPlayer']['play']('screenSwoosh'),this['animating']=!0x0,this['tween']({
'alpha':0x0
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateOutCompleted']
})['start']();

},'animateOutCompleted':function(){
this['showLevelSelect']();

},'showLevelSelect':function(){
ig['game']['director']['jumpTo'](LevelDifficultySelect);

},'kill':function(){
this['killed']=!0x0,this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.speedup-lines')['requires']('impact.entity')['defines'](function(){
EntitySpeedupLines=ig['Entity']['extend']({
'init':function(_0x1d25f1,_0x4dd86a,_0x145a08){
this['parent'](_0x1d25f1,_0x4dd86a,_0x145a08),this['initProps']();

},'initProps':function(){
this['enabled']=!0x0,this['paused']=!0x1,this['alpha']=0x1,this['cw']=ig['system']['width'],this['ch']=ig['system']['height'],this['numberOfLines']=0x1e,this['minLife']=0x1f4,this['maxLife']=0x384,this['minSpeed']=0x2,this['maxSpeed']=0x4,this['minAlpha']=0.25,this['maxAlpha']=0x1,this['minSize']=0x14,this['maxSize']=0x28,this['minInRad']=0xc8,this['maxInRad']=0x190,this['fillColor']='rgb(255,\x20255,\x20255)',this['lines']=[];
for(var _0x5e1a7a=0x0;
_0x5e1a7a<this['numberOfLines'];
_0x5e1a7a++){
var _0x43e880=this['createLineObject']();
_0x43e880['xx']=Math['cos'](_0x43e880['angle']),_0x43e880['xy']=Math['sin'](_0x43e880['angle']),this['lines']['push'](_0x43e880);

}this['midPoint']={
'x':0.5*this['cw'],'y':0.5*this['ch']
};

},'update':function(){
this['parent'](),this['cw']=ig['system']['width'],this['ch']=ig['system']['height'],this['midPoint']={
'x':0.5*this['cw'],'y':0.5*this['ch']
};
for(var _0x1cd85a=0x0;
_0x1cd85a<this['lines']['length'];
_0x1cd85a++)this['updateLine'](this['lines'][_0x1cd85a]),0.1>this['lines'][_0x1cd85a]['alpha']&&this['resetLine'](this['lines'][_0x1cd85a]);

},'draw':function(){
this['parent']();
if(this['enabled']){
var _0x3beb22=ig['system']['context'];
_0x3beb22['fillStyle']=this['fillColor'];
for(var _0x490831=0x0;
_0x490831<this['lines']['length'];
_0x490831++)this['drawLine'](_0x3beb22,this['lines'][_0x490831]);
_0x3beb22['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),_0x3beb22['globalAlpha']=0x1;

}
},'updateLine':function(_0x3a30f7){
this['paused']||(_0x3a30f7['curLife']-=_0x3a30f7['speed'],_0x3a30f7['inRadius']+=0x4*_0x3a30f7['speed'],_0x3a30f7['alpha']*=_0x3a30f7['curLife']/_0x3a30f7['life'],_0x3a30f7['size']*=_0x3a30f7['curLife']/_0x3a30f7['life']);

},'drawLine':function(_0x377576,_0x138c53){
_0x377576['setTransform'](_0x138c53['xx'],_0x138c53['xy'],-_0x138c53['xy'],_0x138c53['xx'],this['midPoint']['x'],this['midPoint']['y']),_0x377576['scale'](ig['responsive']['scaleY'],ig['responsive']['scaleY']),_0x377576['beginPath'](),_0x377576['moveTo'](0x0,_0x138c53['inRadius']),_0x377576['lineTo'](_0x138c53['size'],_0x138c53['outRadius']),_0x377576['lineTo'](-_0x138c53['size'],_0x138c53['outRadius']),_0x377576['globalAlpha']=_0x138c53['alpha']*this['alpha'],_0x377576['fill']();

},'rand':function(_0x2fce65,_0x5ba0d8){
return _0x2fce65+Math['random']()*(_0x5ba0d8-_0x2fce65);

},'createLineObject':function(){
var _0x39159f=this['rand'](this['minLife'],this['maxLife']);
return{
'speed':this['rand'](this['minSpeed'],this['maxSpeed']),'life':_0x39159f,'curLife':_0x39159f,'alpha':this['rand'](this['minAlpha'],this['maxAlpha']),'angle':Math['PI']*this['rand'](0x0,0x2),'size':this['rand'](this['minSize'],this['maxSize']),'inRadius':this['rand'](this['minInRad'],this['maxInRad']),'outRadius':this['cw']
};

},'resetLine':function(_0x339758){
var _0x526a36=this['rand'](this['minLife'],this['maxLife']);
_0x339758['speed']=this['rand'](this['minSpeed'],this['maxSpeed']),_0x339758['life']=_0x526a36,_0x339758['curLife']=_0x526a36,_0x339758['alpha']=this['rand'](this['minAlpha'],this['maxAlpha']),_0x339758['angle']=Math['PI']*this['rand'](0x0,0x2),_0x339758['size']=this['rand'](this['minSize'],this['maxSize']),_0x339758['inRadius']=this['rand'](this['minInRad'],this['maxInRad']),_0x339758['outRadius']=this['cw'],_0x339758['xx']=Math['cos'](_0x339758['angle']),_0x339758['xy']=Math['sin'](_0x339758['angle']);

},'enable':function(){
this['enabled']=!0x0;

},'disable':function(){
this['enabled']=!0x1;

},'pause':function(){
this['paused']=!0x0;

},'resume':function(){
this['paused']=!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.rank-indicator')['requires']('impact.entity')['defines'](function(){
EntityRankIndicator=ig['Entity']['extend']({
'init':function(_0x36cef1,_0x492fac,_0x31a79b){
this['parent'](_0x36cef1,_0x492fac,_0x31a79b),this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['alpha']=this['scale']=0x1,this['pos']=new Vector2(_0x36cef1,_0x492fac),this['initPos']=this['pos']['clone'](),this['responsivePos'](),this['initProps'](_0x31a79b['initialCharRank']);

},'initProps':function(_0x3bd1b9){
this['textFormat']={
'align':'center','font':'80px\x20mk-stencilsans-black','fillStyle':'#0E1323','text':this['ordinal_suffix_of'](_0x3bd1b9+0x1),'x':0x0,'y':0x0,'lineWidth':0x3,'strokeStyle':'#ffffff','strokeOffset':{
'x':0x0,'y':0x0
}
};

},'update':function(){
this['parent'](),ig['sizeHandler']['isResizing']&&this['responsivePos']();

},'responsivePos':function(){
this['scale']=2.2<ig['responsive']['scaleY']?2.2:ig['responsive']['scaleY'];
var _0x51d016=this['initPos']['y']*this['scale'];
this['pos']['x']=ig['system']['width']/0x2,this['pos']['y']=_0x51d016,1.68<this['scale']&&(this['pos']['x']=0xb4*this['scale']),2.5<ig['responsive']['scaleY']&&(this['pos']['x']=0x50*this['scale'],this['pos']['y']=0xe6*this['scale']);

},'draw':function(){
this['parent'](),this['drawText'](this['textFormat']);

},'ordinal_suffix_of':function(_0x22c364){
var _0x174e3e=_0x22c364%0xa,_0x12065a=_0x22c364%0x64;
return 0x1==_0x174e3e&&0xb!=_0x12065a?_0x22c364+'st':0x2==_0x174e3e&&0xc!=_0x12065a?_0x22c364+'nd':0x3==_0x174e3e&&0xd!=_0x12065a?_0x22c364+'rd':_0x22c364+'th';

},'drawText':function(_0x1ebd3e){
ig['system']['context']['setTransform'](this['scale'],0x0,0x0,this['scale'],this['pos']['x']+this['offset']['x']+_0x1ebd3e['x']|0x0,this['pos']['y']+this['offset']['y']+_0x1ebd3e['y']|0x0),ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['textAlign']=_0x1ebd3e['align'],ig['system']['context']['textBaseline']='middle',ig['system']['context']['font']=_0x1ebd3e['font'],ig['system']['context']['fillStyle']=_0x1ebd3e['fillStyle'],ig['system']['context']['lineWidth']=_0x1ebd3e['lineWidth'],ig['system']['context']['strokeStyle']=_0x1ebd3e['strokeStyle'],ig['system']['context']['strokeText'](_0x1ebd3e['text'],_0x1ebd3e['x']+_0x1ebd3e['strokeOffset']['y']|0x0,_0x1ebd3e['y']+_0x1ebd3e['strokeOffset']['y']|0x0),ig['system']['context']['fillText'](_0x1ebd3e['text'],0x0,0x0),ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),ig['system']['context']['globalAlpha']=0x1;

},'updateRank':function(_0x41b90a){
this['textFormat']['text']=this['ordinal_suffix_of'](_0x41b90a+0x1),ig['soundHandler']['sfxPlayer']['play']('rankUpdate'),this['responsivePos'](),_0x41b90a=this['scale'],this['scale']=0.8*_0x41b90a,this['animationTween']=this['tween']({
'scale':_0x41b90a
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['continueAnimatIn1']
}),this['animationTween']['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.interactive-box')['requires']('impact.entity')['defines'](function(){
EntityInteractiveBox=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'layer':0x0,'enabled':!0x0,'scale':{
'x':0x1,'y':0x1
},'alpha':0x1,'init':function(_0x2ad4cf,_0x23f00a,_0x2ef46e){
this['parent'](_0x2ad4cf,_0x23f00a,_0x2ef46e),_0x2ef46e['callbackPressed']&&(this['callbackPressed']=_0x2ef46e['callbackPressed']),this['size']=_0x2ef46e['size'];

},'setIgnorePause':function(_0x179a5a){
this['ignorePause']=_0x179a5a;

},'ready':function(){
this['parent']();

},'clicked':function(){
this['callbackPressed']();

},'clicking':function(){
this['callbackPressed']();

},'released':function(){

},'leave':function(){

},'over':function(){

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'callback':function(){

},'disable':function(){
this['type']=ig['Entity']['TYPE']['NONE'];

},'enable':function(){
this['type']=ig['Entity']['TYPE']['A'];

},'kill':function(){
this['layer']=this['size']=this['callback']=null,this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.tutorial')['requires']('impact.entity')['defines'](function(){
EntityTutorial=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/ui/game/ctrl-asset.png'),'init':function(_0x47ead7,_0x4ffd19,_0x114a14){
this['parent'](_0x47ead7,_0x4ffd19,_0x114a14),this['callbackRemoveTutorial']=_0x114a14['callbackRemoveTutorial'],this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['scale']=0.5,this['alpha']=0x1,this['rotation']=0.02*-Math['PI'],this['size']={
'x':this['image']['width'],'y':this['image']['height']
},this['halfSize']={
'x':0.5*this['image']['width']|0x0,'y':0.5*this['image']['height']|0x0
};

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
if(!(ig['ua']['mobile']||0x0==this['alpha'])){
var _0x5e9e7a=Math['cos'](this['rotation'])*this['scale'],_0x1e2693=Math['sin'](this['rotation'])*this['scale'];
ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['setTransform'](_0x5e9e7a,_0x1e2693,-_0x1e2693,_0x5e9e7a,this['pos']['x']+this['halfSize']['x']|0x0,this['pos']['y']+this['halfSize']['y']|0x0),this['image']['draw'](-this['halfSize']['x'],-this['halfSize']['y']),ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),ig['system']['context']['globalAlpha']=0x1;

}
},'animate':function(){
this['tween']({
'alpha':0x1,'scale':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
})['start'](),this['tweenAnim']=this['tween']({
'rotation':0.02*Math['PI']
},0.2,{
'loop':0x2,'loopCount':0xc,'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateOut']['bind'](this)
}),this['tweenAnim']['start']();

},'animateOut':function(){
this['tweenAnim']=this['tween']({
'alpha':0x0,'scale':0.5
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['callbackRemoveTutorial']
}),this['tweenAnim']['start']();

},'pause':function(){
this['tweenAnim']&&this['tweenAnim']['pause']();

},'resume':function(){
this['tweenAnim']&&this['tweenAnim']['resume']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.ready-set-go-indicator')['requires']('impact.entity')['defines'](function(){
EntityReadySetGoIndicator=ig['Entity']['extend']({
'init':function(_0x1a0a56,_0x5d6bbd,_0x1d4dce){
this['parent'](_0x1a0a56,_0x5d6bbd,_0x1d4dce),this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['scale']=0.5,this['alpha']=0x0,this['pos']=new Vector2(0x0,0x0),this['initPos']=this['pos']['clone'](),this['responsivePos'](),this['callbackReadySetGoAnimationCompleted']=_0x1d4dce['callbackReadySetGoAnimationCompleted'],this['initProps']();

},'startCountdownAnimation':function(){
ig['soundHandler']['sfxPlayer']['play']('rev1'),this['animationTween']=this['tween']({
'scale':0x1,'alpha':0x1
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['continueCountdownAnimation1']['bind'](this)
}),this['animationTween']['start']();

},'continueCountdownAnimation1':function(){
this['animationTween']=this['tween']({
'scale':0.5,'alpha':0x0
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseIn'],'onComplete':this['continueCountdownAnimation2']['bind'](this),'delay':0.45
}),this['animationTween']['start']();

},'continueCountdownAnimation2':function(){
ig['soundHandler']['sfxPlayer']['play']('rev2'),this['textFormat']['text']=_STRINGS['Game']['Set'],this['animationTween']=this['tween']({
'scale':0x1,'alpha':0x1
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['continueCountdownAnimation3']['bind'](this)
}),this['animationTween']['start']();

},'continueCountdownAnimation3':function(){
ig['soundHandler']['sfxPlayer']['play']('rev4'),this['animationTween']=this['tween']({
'scale':0.5,'alpha':0x0
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseIn'],'onComplete':this['continueCountdownAnimation4']['bind'](this),'delay':0.45
}),this['animationTween']['start']();

},'continueCountdownAnimation4':function(){
this['textFormat']['text']=_STRINGS['Game']['Go'],ig['soundHandler']['sfxPlayer']['play']('rev3'),this['animationTween']=this['tween']({
'scale':0x1,'alpha':0x1
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['continueCountdownAnimation5']['bind'](this)
}),this['animationTween']['start']();

},'continueCountdownAnimation5':function(){
this['callbackReadySetGoAnimationCompleted'](),this['animationTween']=this['tween']({

},0.5,{
'onComplete':this['continueCountdownAnimation6']['bind'](this)
}),this['animationTween']['start']();

},'continueCountdownAnimation6':function(){
this['animationTween']=this['tween']({
'scale':0.5,'alpha':0x0
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseIn']
}),this['animationTween']['start']();

},'initProps':function(){
this['textFormat']={
'align':'center','font':'160px\x20mk-stencilsans-black','fillStyle':'#0E1323','text':_STRINGS['Game']['Ready'],'x':0x0,'y':0x3c,'lineWidth':0x3,'strokeStyle':'#ffffff','strokeOffset':{
'x':0x0,'y':0x0
}
};

},'update':function(){
this['parent'](),ig['sizeHandler']['isResizing']&&this['responsivePos']();

},'responsivePos':function(){
this['baseScale']=2.15<ig['responsive']['scaleY']?2.15:ig['responsive']['scaleY'],this['pos']['x']=ig['system']['width']/0x2,this['pos']['y']=0.6*ig['system']['height'],2.3<this['baseScale']&&(this['pos']['y']=0.74*ig['system']['height']);

},'draw':function(){
this['parent'](),0x0!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['setTransform'](this['scale']*this['baseScale'],0x0,0x0,this['scale']*this['baseScale'],this['pos']['x']+this['textFormat']['x']|0x0,this['pos']['y']+this['textFormat']['y']|0x0),this['drawText'](this['textFormat']),ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),ig['system']['context']['globalAlpha']=0x1);

},'drawText':function(_0x38f647){
ig['system']['context']['textAlign']=_0x38f647['align'],ig['system']['context']['font']=_0x38f647['font'],ig['system']['context']['fillStyle']=_0x38f647['fillStyle'],ig['system']['context']['lineWidth']=_0x38f647['lineWidth'],ig['system']['context']['strokeStyle']=_0x38f647['strokeStyle'],ig['system']['context']['strokeText'](_0x38f647['text'],_0x38f647['strokeOffset']['y']|0x0,_0x38f647['strokeOffset']['y']|0x0),ig['system']['context']['fillText'](_0x38f647['text'],0x0,0x0);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.finish-indicator')['requires']('impact.entity')['defines'](function(){
EntityFinishIndicator=ig['Entity']['extend']({
'init':function(_0x21e2a4,_0x2488e6,_0x2bacac){
this['parent'](_0x21e2a4,_0x2488e6,_0x2bacac),this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['scale']=0.5,this['alpha']=0x0,this['callbackFinishAnimationCompleted']=_0x2bacac['callbackFinishAnimationCompleted'],this['responsivePos'](),this['initProps']();

},'initProps':function(){
this['textFormat']={
'align':'center','font':'160px\x20mk-stencilsans-black','fillStyle':'#0E1323','text':_STRINGS['Game']['Finish'],'x':0x0,'y':0x3c,'lineWidth':0x3,'strokeStyle':'#ffffff','strokeOffset':{
'x':0x0,'y':0x0
}
};

},'startAnim':function(){
this['animationTween']=this['tween']({
'scale':0x1,'alpha':0x1
},0.3,{
'onComplete':this['anim2']['bind'](this)
}),this['animationTween']['start']();

},'anim2':function(){
this['animationTween']=this['tween']({

},0x3,{
'onComplete':this['callbackFinishAnimationCompleted']
}),this['animationTween']['start']();

},'update':function(){
this['parent'](),ig['sizeHandler']['isResizing']&&this['responsivePos']();

},'responsivePos':function(){
this['baseScale']=2.15<ig['responsive']['scaleY']?2.15:ig['responsive']['scaleY'],this['pos']['x']=ig['system']['width']/0x2,this['pos']['y']=0.6*ig['system']['height'],2.3<this['baseScale']&&(this['pos']['y']=0.74*ig['system']['height']);

},'draw':function(){
this['parent'](),0x0!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['setTransform'](this['scale']*this['baseScale'],0x0,0x0,this['scale']*this['baseScale'],this['pos']['x']+this['textFormat']['x']|0x0,this['pos']['y']+this['textFormat']['y']|0x0),this['drawText'](this['textFormat']),ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),ig['system']['context']['globalAlpha']=0x1);

},'drawText':function(_0xf49bc6){
ig['system']['context']['textAlign']=_0xf49bc6['align'],ig['system']['context']['font']=_0xf49bc6['font'],ig['system']['context']['fillStyle']=_0xf49bc6['fillStyle'],ig['system']['context']['lineWidth']=_0xf49bc6['lineWidth'],ig['system']['context']['strokeStyle']=_0xf49bc6['strokeStyle'],ig['system']['context']['strokeText'](_0xf49bc6['text'],_0xf49bc6['strokeOffset']['y']|0x0,_0xf49bc6['strokeOffset']['y']|0x0),ig['system']['context']['fillText'](_0xf49bc6['text'],0x0,0x0);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.game-controller')['requires']('impact.entity','game.entities.game.road','game.entities.game.character','game.entities.game.lens-flare','game.entities.game.map','game.entities.game.enemy','game.entities.game.smoke','game.entities.buttons.button-generic','game.entities.popups.pause','game.entities.popups.post-game','game.entities.game.speedup-lines','game.entities.game.rank-indicator','game.entities.buttons.interactive-box','game.entities.game.tutorial','game.entities.game.ready-set-go-indicator','game.entities.game.finish-indicator')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'buttonPauseImage':new ig['Image']('media/graphics/ui/common/btn-pause.png'),'grid':new ig['Image']('media/graphics/ui/common/grid.png'),'GameState':{
'PAUSE':0x0,'PLAYING':0x1,'RACEENDED':0x2
},'init':function(_0x385b94,_0x8db874,_0x1e15cc){
this['parent'](_0x385b94,_0x8db874,_0x1e15cc),ig['game']['nameAndAvatar']['resetAvailableNames'](),this['bindFunctions'](),this['initProps'](),this['initGameCanvas'](),this['initEntities'](),this['gameTimer']=new ig['Timer'](0x0);

},'initProps':function(){
ig['game']['gameEnded']=!0x1,this['zIndex']=ig['game']['entitiesZIndex']['Controller'],this['currentState']=this['GameState']['PLAYING'],this['rotation']=0x0,this['overlayAlpha']=0x1,this['shaking']=!0x1,this['shakeDuration']=0.6,this['shakeCount']=0xe,this['shakeIntensity']=this['currentShakeTweenVal']=0x0,this['minShakeIntensityLimit']=0x2,this['currentShakeIntensitylimit']=this['maxShakeIntensityLimit']=0x8,this['zoomAnimEnabled']=!0x1,this['additionalRoadWidth']=0x0,this['gameSpeedMultiplier']=0x1,this['fakeFinishTimeBase']=0x32,this['fakeFinishTimeRange']=0x28a,this['stretchLength']=0x28,this['canvasRotationPoint']={
'x':ig['system']['halfWidth'],'y':ig['responsive']['originalHeight']
},this['leftCanvasStretchData']={
'x':-this['canvasRotationPoint']['x']-this['stretchLength']+0x1,'y':-this['canvasRotationPoint']['y'],'width':this['stretchLength'],'height':ig['system']['height']
},this['rightCanvasStretchData']={
'x':ig['system']['width']-0x1-this['canvasRotationPoint']['x'],'y':-this['canvasRotationPoint']['y'],'width':ig['system']['width']+this['stretchLength'],'height':ig['system']['height'],'sx':ig['system']['width']-0x1
},this['topCanvasStretchData']={
'x':-this['canvasRotationPoint']['x'],'y':ig['system']['height']-0x1-this['canvasRotationPoint']['y'],'width':ig['system']['width'],'height':this['stretchLength'],'sy':ig['system']['height']-0x1
},this['bottomCanvasStretchData']={
'x':-this['canvasRotationPoint']['x'],'y':-this['stretchLength']+0x1-this['canvasRotationPoint']['y'],'width':ig['system']['width'],'height':this['stretchLength']
},this['grd']=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']),this['grd']['addColorStop'](0x0,ig['game']['transitionGrid']['gradientColorStop1']),this['grd']['addColorStop'](0x1,ig['game']['transitionGrid']['gradientColorStop2']);

},'bindFunctions':function(){
this['continueAnimatIn1']=this['continueAnimatIn1']['bind'](this),this['callbackSpawnSmoke']=this['callbackSpawnSmoke']['bind'](this),this['callbackSpawnCharacterSmoke']=this['callbackSpawnCharacterSmoke']['bind'](this),this['callbackReturnSmoke']=this['callbackReturnSmoke']['bind'](this),this['callbackDrawPlayer']=this['callbackDrawPlayer']['bind'](this),this['callbackPause']=this['callbackPause']['bind'](this),this['callbackRemovePause']=this['callbackRemovePause']['bind'](this),this['callbackEndRace']=this['callbackEndRace']['bind'](this),this['callbackPostgameAnimationCompleted']=this['callbackPostgameAnimationCompleted']['bind'](this),this['callbackShake']=this['callbackShake']['bind'](this),this['callbackShakeAnimationCompleted']=this['callbackShakeAnimationCompleted']['bind'](this),this['callbackUpdateRankIndicator']=this['callbackUpdateRankIndicator']['bind'](this),this['callbackReadySetGoAnimationCompleted']=this['callbackReadySetGoAnimationCompleted']['bind'](this),this['callbackFinishAnimationCompleted']=this['callbackFinishAnimationCompleted']['bind'](this),this['callbackCarFinished']=this['callbackCarFinished']['bind'](this);

},'initGameCanvas':function(){
this['cvst']=document['createElement']('canvas'),this['cvst']['width']=ig['system']['width'],this['cvst']['height']=ig['system']['height'],this['ctxt']=this['cvst']['getContext']('2d');

},'initEntities':function(){
this['road']=ig['game']['spawnEntity'](EntityRoad,0x0,0x0,{
'callbackRoadCurveUpdate':this['callbackRoadCurveUpdate']['bind'](this),'callbackDrawPlayer':this['callbackDrawPlayer'],'ctxt':this['ctxt'],'callbackEndRace':this['callbackEndRace']
}),this['initCars'](),this['road']['setCharacterProperties'](this['character']['characterScale']),this['buttonPause']=ig['game']['spawnEntity'](EntityButtonGeneric,0x14,0x14,{
'responsive':!0x0,'idleImage':this['buttonPauseImage'],'clickImage':null,'callback':this['callbackPause'],'zIndex':ig['game']['entitiesZIndex']['UI']
}),this['buttonPause']['alpha']=0x0,this['screenButton']=ig['game']['spawnEntity'](EntityInteractiveBox,0x0,0x0,{
'size':{
'x':ig['system']['width'],'y':ig['system']['height']
},'callbackPressed':this['callbackPressed']['bind'](this)
}),this['screenButton']['disable'](),this['map']=ig['game']['spawnEntity'](EntityMap,-0x12c,0x14,{
'roadSegments':this['road']['getSegments'](),'endSegment':this['road']['endLineSegment'],'enemyCars':this['enemyCars']
}),this['map']['alpha']=0x0,this['map']['responsivePos'](),this['lensFlare']=ig['game']['spawnEntity'](EntityLensFlare,0x0,0x0),this['speedUpLines']=ig['game']['spawnEntity'](EntitySpeedupLines,0x0,0x0,{
'zIndex':ig['game']['entitiesZIndex']['Game']+0xb
}),this['speedUpLines']['disable'](),this['rankIndicator']=ig['game']['spawnEntity'](EntityRankIndicator,0x0,0x3c,{
'initialCharRank':this['character']['currentRank']
}),this['rankIndicator']['alpha']=0x0,this['rankIndicator']['responsivePos'](),this['readySetGoIndicator']=ig['game']['spawnEntity'](EntityReadySetGoIndicator,0x0,0x0,{
'callbackReadySetGoAnimationCompleted':this['callbackReadySetGoAnimationCompleted']
}),this['readySetGoIndicator']['responsivePos'](),this['tutorial']=ig['game']['spawnEntity'](EntityTutorial,0x0,0x0,{
'callbackRemoveTutorial':this['callbackRemoveTutorial']['bind'](this)
}),this['tutorial']['pos']['x']=0.8*ig['system']['width']-0.5*this['tutorial']['size']['x'],this['tutorial']['pos']['y']=0.78*ig['system']['height']-0.5*this['tutorial']['size']['y'],this['tutorial']['alpha']=0x0,this['disableButtons']();

},'initCars':function(){
this['smokes']=[],this['freeSmokes']=[],this['cars']=[],this['character']=ig['game']['spawnEntity'](EntityCharacter,0x0,0x0,{
'gameWidth':this['road']['width'],'gameHeight':this['road']['height'],'gameResolution':this['road']['resolution'],'gameRoadWidth':this['road']['roadWidth'],'gameCameraDepth':this['road']['cameraDepth'],'gamePlayerZ':this['road']['playerZ'],'maxSpeed':this['road']['maxSpeed'],'ctxt':this['ctxt'],'callbackSpawnSmoke':this['callbackSpawnCharacterSmoke'],'callbackShake':this['callbackShake'],'callbackUpdateRankIndicator':this['callbackUpdateRankIndicator'],'callbackCarFinished':this['callbackCarFinished']
}),this['initEnemyCars'](),this['initCarRankings']();

},'initEnemyCars':function(){
this['numberOfEnemyCars']=0x9,this['enemyCars']=[];
for(var _0x6fcc7=[],_0x549281=0.8*this['road']['maxSpeed'],_0x596470=0.03*this['road']['maxSpeed'],_0x5efa6a=0x0;
_0x5efa6a<this['numberOfEnemyCars'];
_0x5efa6a++)_0x6fcc7['push'](_0x5efa6a+0x1);
for(_0x5efa6a=0x0;
_0x5efa6a<this['numberOfEnemyCars'];
_0x5efa6a++){
var _0x5c890c=Math['floor'](Math['random']()*_0x6fcc7['length']),_0x5c890c=_0x6fcc7['splice'](_0x5c890c,0x1)[0x0],_0x5c890c=ig['game']['spawnEntity'](EntityEnemy,0x0,0x0,{
'z':0x5dc+0x1f4*_0x5efa6a,'callbackSpawnSmoke':this['callbackSpawnSmoke'],'maxSpeed':_0x549281+_0x596470*_0x5efa6a,'offset':0x0==_0x5efa6a%0x2?-0.35:0.35,'carCount':_0x5c890c,'callbackCarFinished':this['callbackCarFinished'],'name':ig['game']['nameAndAvatar']['getNonRepeatingRandomName']()
});
_0x5c890c['setSegment'](this['road']['findSegment'](_0x5c890c['z'])),_0x5c890c['setFrontSegment'](this['road']['getFrontSegment'](_0x5c890c['getSegment']())),_0x5c890c['setRearSegment'](this['road']['getRearSegment'](_0x5c890c['getSegment']())),this['enemyCars']['push'](_0x5c890c);

}
},'initCarRankings':function(){
this['carRankings']=[];
for(var _0x453e6c=0x0;
_0x453e6c<this['enemyCars']['length'];
_0x453e6c++)this['carRankings']['push'](this['enemyCars'][_0x453e6c]);
this['carRankings']['push'](this['character']);

},'ready':function(){
this['parent'](),this['animateIn']();

},'onResize':function(){

},'startRace':function(){
this['enableButtons'](),this['character']['startAcceleration'](),this['character']['enableCollision'](),this['startEnemyCarsAcceleration'](),this['gameTimer']['reset']();

},'startEnemyCarsAcceleration':function(){
for(var _0x53c61e=0x0;
_0x53c61e<this['enemyCars']['length'];
_0x53c61e++)this['enemyCars'][_0x53c61e]['startAcceleration']();

},'pauseSmokes':function(){
for(var _0x13cc22=0x0;
_0x13cc22<this['smokes']['length'];
_0x13cc22++)this['smokes'][_0x13cc22]['pause']();

},'resumeSmokes':function(){
for(var _0x381fde=0x0;
_0x381fde<this['smokes']['length'];
_0x381fde++)this['smokes'][_0x381fde]['resume']();

},'pauseEnemyCars':function(){
for(var _0x44eae9=0x0;
_0x44eae9<this['enemyCars']['length'];
_0x44eae9++)this['enemyCars'][_0x44eae9]['pause']();

},'resumeEnemyCars':function(){
for(var _0x5900a8=0x0;
_0x5900a8<this['enemyCars']['length'];
_0x5900a8++)this['enemyCars'][_0x5900a8]['resume']();

},'checkCollision':function(){
this['character']['updateHitbox']();
for(var _0x1ab882=this['enemyCars']['length']-0x1;
0x0<=_0x1ab882;
_0x1ab882--)this['enemyCars'][_0x1ab882]['updateHitbox']();
if(!ig['game']['gameEnded']){
(this['checkSpeedUpCollision'](this['character']['frontSegment']['speedUpData'],this['character']['roadPosX'])||this['checkSpeedUpCollision'](this['character']['rearSegment']['speedUpData'],this['character']['roadPosX']))&&this['character']['speedUp']();
for(_0x1ab882=this['enemyCars']['length']-0x1;
0x0<=_0x1ab882;
_0x1ab882--){
var _0x29eca2=this['enemyCars'][_0x1ab882];
(this['checkSpeedUpCollision'](_0x29eca2['frontSegment']['speedUpData'],_0x29eca2['offset'])||this['checkSpeedUpCollision'](_0x29eca2['rearSegment']['speedUpData'],_0x29eca2['offset']))&&_0x29eca2['speedUp']();

}
}
},'checkSpeedUpCollision':function(_0x2adc8b,_0x12b55b){
return _0x2adc8b['enabled']&&_0x2adc8b['minOffset']<=_0x12b55b&&_0x2adc8b['maxOffset']>=_0x12b55b?!0x0:!0x1;

},'spawnSmoke':function(_0x3595b7,_0x2d337b){
var _0x44ef53;
0x0>_0x3595b7||(0x0==this['freeSmokes']['length']?_0x44ef53=ig['game']['spawnEntity'](EntitySmoke,0x0,0x0,{
'z':_0x3595b7,'offset':_0x2d337b,'callbackReturnSmoke':this['callbackReturnSmoke']
}):(_0x44ef53=this['freeSmokes']['pop'](),_0x44ef53['reset'](_0x3595b7,_0x2d337b)),this['road']['findSegment'](_0x44ef53['z'])['smokes']['push'](_0x44ef53),this['smokes']['push'](_0x44ef53));

},'animateZoom':function(){
this['zoomAnimEnabled']=!0x0,this['animationTween']=this['tween']({
'additionalRoadWidth':0x7d0,'gameSpeedMultiplier':0.2
},1.8,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['continueAnimateZoom1']['bind'](this)
}),this['animationTween']['start']();

},'continueAnimateZoom1':function(){
this['animationTween']=this['tween']({
'additionalRoadWidth':0x0,'gameSpeedMultiplier':0x1
},1.8,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseIn'],'onComplete':this['continueAnimateZoom2']['bind'](this)
}),this['animationTween']['start']();

},'continueAnimateZoom2':function(){
this['zoomAnimEnabled']=!0x1;

},'callbackSpawnSmoke':function(_0x34b739,_0x2515ba){
this['spawnSmoke'](_0x34b739,_0x2515ba);

},'callbackSpawnCharacterSmoke':function(_0x4ade05){
this['spawnSmoke'](this['road']['position']+0x320,this['character']['roadPosX']+_0x4ade05);

},'callbackReturnSmoke':function(_0x3a824f){
var _0x1eec5a=this['smokes']['indexOf'](_0x3a824f);
-0x1!=_0x1eec5a&&this['smokes']['splice'](_0x1eec5a,0x1);
var _0x5ef416=this['road']['findSegment'](_0x3a824f['z']),_0x1eec5a=_0x5ef416['smokes']['indexOf'](_0x3a824f);
-0x1!=_0x1eec5a&&_0x5ef416['smokes']['splice'](_0x1eec5a,0x1),this['freeSmokes']['push'](_0x3a824f);

},'update':function(){
this['parent'](),0x0!=this['overlayAlpha']&&ig['game']['transitionGrid']['update']();
if(this['zoomAnimEnabled']){
this['road']['updateRoadWidth'](this['road']['baseRoadWidth']+this['additionalRoadWidth']),this['character']['updateGameRoadWidth'](this['road']['roadWidth']),this['road']['setCharacterProperties'](this['character']['characterScale']),this['character']['updateCollisionBox'](this['road']['roadWidth']/this['road']['baseRoadWidth']),this['character']['gameSpeedMultiplier']=this['gameSpeedMultiplier'];
for(var _0x198dae=0x0;
_0x198dae<this['enemyCars']['length'];
_0x198dae++)this['enemyCars'][_0x198dae]['updateCollisionBox'](this['road']['roadWidth']/this['road']['baseRoadWidth']),this['enemyCars'][_0x198dae]['gameSpeedMultiplier']=this['gameSpeedMultiplier'];

}this['road']['updatePos'](),this['character']['updateProp'](this['road']),this['currentState']==this['GameState']['PLAYING']&&(this['shaking']&&(this['shakeIntensity']=this['currentShakeIntensitylimit']*Math['sin'](this['currentShakeTweenVal'])),this['carRankingUpdate'](),this['road']['updateCharacter'](this['character']),this['updateEnemyCars'](),this['map']['updateCarPos'](this['road']['getPlayerSegmentCount'](),this['character']['roadPosX']),this['lensFlare']['updatePos'](this['character']['roadPosX'],this['road']['getPlayerY'](),this['road']['getRoadRotation']()),this['checkCollision'](),this['speedupLinesUpdate']()),_0x198dae=0x4<ig['responsive']['scaleY']?0x4:ig['responsive']['scaleY'],this['buttonPause']['updateButtonScaling'](_0x198dae,_0x198dae);

},'carRankingUpdate':function(){
ig['game']['gameEnded']||(this['carRankings']['sort'](function(_0x259b1d,_0x17f0e8){
return _0x17f0e8['z']+this['road']['trackLength']-(_0x259b1d['z']+this['road']['trackLength']);

}['bind'](this)),this['character']['setRank'](this['carRankings']['indexOf'](this['character'])));

},'updateEnemyCars':function(){
for(var _0x27012c=this['enemyCars']['length']-0x1;
0x0<=_0x27012c;
_0x27012c--){
var _0x331cfe=this['enemyCars'][_0x27012c];
this['road']['enemyCarUpdate'](_0x331cfe),_0x331cfe['updateSpriteFrame'](this['character']['roadPosX']);

}
},'speedupLinesUpdate':function(){
var _0x3551d5=this['character']['getSpeedUpMaxPercentage']();
0x0==_0x3551d5&&this['speedUpLines']['enabled']?this['speedUpLines']['disable']():0x0<_0x3551d5&&(this['speedUpLines']['enabled']||this['speedUpLines']['enable'](),this['speedUpLines']['alpha']=_0x3551d5);

},'callbackDrawPlayer':function(_0x53fea1){
this['character']['drawPlayer'](_0x53fea1);

},'draw':function(){
this['parent'](),this['cvst']['width']=ig['system']['width'],this['cvst']['height']=ig['system']['height'],this['ctxt']['clearRect'](0x0,0x0,this['cvst']['width'],this['cvst']['height']),this['road']['renderRoad'](this['character']['roadPosX']),this['lensFlare']['parentDraw'](this['ctxt']),this['drawGameCanvas']();

},'drawGameCanvas':function(){
var _0x57d922=Math['cos'](this['rotation']),_0x29c289=Math['sin'](this['rotation']);
this['stretchLength']=0x32*(Math['floor'](ig['system']['width']/0x500)+0x1),this['canvasRotationPoint']['x']=ig['system']['width']/0x2,this['leftCanvasStretchData']={
'x':-this['canvasRotationPoint']['x']-this['stretchLength']+0x1,'y':-this['canvasRotationPoint']['y'],'width':this['stretchLength'],'height':ig['system']['height']
},this['rightCanvasStretchData']={
'x':ig['system']['width']-0x1-this['canvasRotationPoint']['x'],'y':-this['canvasRotationPoint']['y'],'width':ig['system']['width']+this['stretchLength'],'height':ig['system']['height'],'sx':ig['system']['width']-0x1
},this['bottomCanvasStretchData']={
'x':-this['canvasRotationPoint']['x'],'y':ig['system']['height']-0x1-this['canvasRotationPoint']['y'],'width':ig['system']['width'],'height':this['stretchLength'],'sy':ig['system']['height']-0x1
},this['topCanvasStretchData']={
'x':-this['canvasRotationPoint']['x'],'y':-this['stretchLength']+0x1-this['canvasRotationPoint']['y'],'width':ig['system']['width'],'height':this['stretchLength']
},ig['system']['context']['setTransform'](_0x57d922,_0x29c289,-_0x29c289,_0x57d922,ig['system']['width']/0x2+this['shakeIntensity'],ig['system']['height']+this['shakeIntensity']),ig['system']['context']['scale'](ig['responsive']['scaleY'],ig['responsive']['scaleY']),ig['system']['context']['drawImage'](this['cvst'],0x0,0x0,0x1,ig['system']['height'],this['leftCanvasStretchData']['x'],this['leftCanvasStretchData']['y'],this['leftCanvasStretchData']['width'],this['leftCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],this['rightCanvasStretchData']['sx'],0x0,0x1,ig['system']['height'],this['rightCanvasStretchData']['x'],this['rightCanvasStretchData']['y'],this['rightCanvasStretchData']['width'],this['rightCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],0x0,0x1,ig['system']['width'],0x1,this['topCanvasStretchData']['x'],this['topCanvasStretchData']['y'],this['topCanvasStretchData']['width'],this['topCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],0x0,this['bottomCanvasStretchData']['sy'],ig['system']['width'],0x1,this['bottomCanvasStretchData']['x'],this['bottomCanvasStretchData']['y'],this['bottomCanvasStretchData']['width'],this['bottomCanvasStretchData']['height']),this['shaking']&&(ig['system']['context']['drawImage'](this['cvst'],0x0,0x0,0x1,0x1,this['leftCanvasStretchData']['x'],this['topCanvasStretchData']['y'],this['leftCanvasStretchData']['width'],this['topCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],this['rightCanvasStretchData']['sx'],0x0,0x1,0x1,this['rightCanvasStretchData']['x'],this['topCanvasStretchData']['y'],this['rightCanvasStretchData']['width'],this['topCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],0x0,this['bottomCanvasStretchData']['sy'],0x1,0x1,this['leftCanvasStretchData']['x'],this['bottomCanvasStretchData']['y'],this['leftCanvasStretchData']['width'],this['bottomCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],this['rightCanvasStretchData']['sx'],this['bottomCanvasStretchData']['sy'],0x1,0x1,this['rightCanvasStretchData']['x'],this['bottomCanvasStretchData']['y'],this['rightCanvasStretchData']['width'],this['bottomCanvasStretchData']['height'])),ig['system']['context']['drawImage'](this['cvst'],-ig['system']['width']/0x2,-this['canvasRotationPoint']['y']),ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),0x0!=this['overlayAlpha']&&(ig['system']['context']['globalAlpha']=this['overlayAlpha'],ig['system']['context']['fillStyle']=this['grd'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['game']['transitionGrid']['draw'](this['overlayAlpha'],this['grid']),ig['system']['context']['globalAlpha']=0x1);

},'animateIn':function(){
this['animationTween']=this['tween']({
'overlayAlpha':0x0
},0x1,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['continueAnimatIn1']
}),this['animationTween']['start']();

},'enableButtons':function(){
this['buttonPause']['enable'](!0x0),this['screenButton']['enable']();

},'disableButtons':function(){
this['buttonPause']['enable'](!0x1),this['screenButton']['disable']();

},'continueAnimatIn1':function(){
ig['soundHandler']['sfxPlayer']['play']('readySetGo'),this['buttonPause']['tween']({
'alpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
})['start'](),this['map']['tween']({
'alpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
})['start'](),this['rankIndicator']['tween']({
'alpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
})['start'](),this['tutorial']['animate'](),this['readySetGoIndicator']['startCountdownAnimation']();

},'callbackDebugUpdateRoadWidth':function(_0x45d4a6){
this['road']['debugUpdateRoadWidth'](_0x45d4a6),this['character']['gameRoadWidth']=this['road']['roadWidth'],this['character']['updateCollisionBox'](this['road']['roadWidth']/this['road']['baseRoadWidth']);
for(_0x45d4a6=0x0;
_0x45d4a6<this['enemyCars']['length'];
_0x45d4a6++)this['enemyCars'][_0x45d4a6]['updateCollisionBox'](this['road']['roadWidth']/this['road']['baseRoadWidth']);

},'callbackDebugUpdateCameraHeight':function(_0x28bfb3){
this['road']['debugUpdateCameraHeight'](_0x28bfb3),this['character']['gamePlayerZ']=this['road']['playerZ'];

},'callbackDebugUpdateDrawDistance':function(_0x534313){
this['road']['debugUpdateDrawDistance'](_0x534313);

},'callbackDebugUpdateFieldOfView':function(_0x232fe5){
this['road']['debugUpdateFieldofView'](_0x232fe5);

},'callbackDebugUpdateFogDensity':function(_0x5da1c8){
this['road']['debugUpdateFogDensity'](_0x5da1c8);

},'callbackRoadCurveUpdate':function(_0x5eb3ff,_0x1f9097){
this['character']['curveUpdate'](_0x5eb3ff,_0x1f9097),this['rotation']=Math['PI']*(0.01*_0x5eb3ff+0.02*this['character']['horizontalMovementPercent']),0.06<this['rotation']?this['rotation']=0.06:-0.06>this['rotation']&&(this['rotation']=-0.06);

},'callbackEndRace':function(){
ig['game']['gameEnded']=!0x0,this['character']['stopCarLoopSFX'](),ig['soundHandler']['sfxPlayer']['play']('finish'),this['disableButtons'](),this['finishGameIndicator']=ig['game']['spawnEntity'](EntityFinishIndicator,0.5*ig['system']['width'],0.5*ig['system']['height'],{
'callbackFinishAnimationCompleted':this['callbackFinishAnimationCompleted']
}),this['finishGameIndicator']['startAnim'](),this['animateZoom']();

},'callbackFinishAnimationCompleted':function(){
this['updateCarsWithoutTime'](),this['popupPostGame']=ig['game']['spawnEntity'](EntityPostGame,0x0,0x0,{
'callbackPostgameAnimationCompleted':this['callbackPostgameAnimationCompleted'],'carRankings':this['carRankings']
});

},'updateCarsWithoutTime':function(){
for(var _0x32685f=this['carRankings'][0x0]['getFinishTime'](),_0x4efd9f,_0x43c3f5=0x1;
_0x43c3f5<this['carRankings']['length'];
_0x43c3f5++)_0x4efd9f=this['carRankings'][_0x43c3f5]['getFinishTime'](),null==_0x4efd9f&&(_0x4efd9f=_0x32685f+(this['fakeFinishTimeBase']+Math['random']()*this['fakeFinishTimeRange'])/0x3e8,this['carRankings'][_0x43c3f5]['setFinishTime'](_0x4efd9f)),_0x32685f=_0x4efd9f;

},'callbackPostgameAnimationCompleted':function(){
this['currentState']=this['GameState']['RACEENDED'];

},'callbackShake':function(){
this['shake']();

},'shake':function(){
this['shaking']||(this['shaking']=!0x0,this['currentShakeTweenVal']=0x0,this['currentShakeIntensitylimit']=this['maxShakeIntensityLimit'],this['shakeTween']=this['tween']({
'currentShakeTweenVal':this['shakeCount']*Math['PI'],'currentShakeIntensitylimit':this['minShakeIntensityLimit']
},this['shakeDuration'],{
'easing':ig['Tween']['Easing']['Cubic']['EaseOut'],'onComplete':this['callbackShakeAnimationCompleted']
}),this['shakeTween']['start']());

},'callbackShakeAnimationCompleted':function(){
this['shaking']=!0x1,this['shakeTween']=null;

},'callbackUpdateRankIndicator':function(_0x5eb951){
this['rankIndicator']['updateRank'](_0x5eb951);

},'callbackRemoveTutorial':function(){
this['tutorial']['kill'](),this['tutorial']=null;

},'callbackReadySetGoAnimationCompleted':function(){
this['startRace']();

},'callbackPressed':function(){
ig['game']['io']['getClickPos']()['x']<=0.5*ig['system']['width']?this['character']['moveLeft']():this['character']['moveRight']();

},'callbackPause':function(){
this['gameTimer']['pause'](),this['character']['stopCarLoopSFX'](),null!=this['shakeTween']&&this['shakeTween']['pause'](),this['disableButtons'](),this['character']['pause'](),this['pauseEnemyCars'](),this['pauseSmokes'](),this['speedUpLines']['pause'](),this['tutorial']&&this['tutorial']['pause'](),this['popupPause']=ig['game']['spawnEntity'](EntityPause,0x0,0x0,{
'callback':this['callbackRemovePause']
}),this['currentState']=this['GameState']['PAUSED'];

},'callbackRemovePause':function(){
this['gameTimer']['unpause'](),this['character']['resumeCarLoopSFX'](),null!=this['shakeTween']&&this['shakeTween']['resume'](),this['enableButtons'](),this['character']['resume'](),this['resumeEnemyCars'](),this['resumeSmokes'](),this['speedUpLines']['resume'](),this['tutorial']&&this['tutorial']['resume'](),this['popupPause']['kill'](),this['popupPause']=null,this['currentState']=this['GameState']['PLAYING'];

},'callbackCarFinished':function(_0x333bc7){
_0x333bc7['setFinishTime'](this['gameTimer']['delta']());

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.game')['requires']('impact.image','game.entities.controllers.game-controller','game.entities.pointer')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGameController','x':0x29c,'y':0xe0
},{
'type':'EntityPointer','x':0x218,'y':0xc8
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-fill-generic')['requires']('impact.entity')['defines'](function(){
EntityButtonFillGeneric=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'layer':0x0,'isClicked':!0x1,'enabled':!0x0,'withText':!0x1,'isNotControls':!0x0,'isOver':!0x1,'scale':{
'x':0x1,'y':0x1
},'alpha':0x1,'ignorePause':!0x0,'init':function(_0x414682,_0x5ca7f1,_0x31b4d9){
this['offsetY']=this['offsetX']=0x0,this['parent'](_0x414682,_0x5ca7f1,_0x31b4d9),this['callback']=_0x31b4d9['callback'],this['size']=_0x31b4d9['size'],this['fill']=_0x31b4d9['fill'],this['imageSize']={
'x':this['size']['x'],'y':this['size']['y']
},this['tweenEnabled']=this['overlayEnabled']=!0x1,this['layer']=ig['game']['currentLayer'],this['zIndex']=null==_0x31b4d9['zIndex']?ig['game']['currentLayer']+0x3:_0x31b4d9['zIndex'],this['scaleX0']=this['scale']['x'],this['scaleY0']=this['scale']['y'],this['scaleX1']=0.9*this['scaleX0'],this['scaleY1']=0.9*this['scaleY0'],this['scaleX2']=1.04*this['scaleX0'],this['scaleY2']=1.04*this['scaleY0'],this['scaleX3']=1.1*this['scaleX0'],this['scaleY3']=1.1*this['scaleY0'];

},'updateButtonScaling':function(_0x53e02a){
this['scaleY0']=this['scaleX0']=_0x53e02a,this['scaleX1']=0.9*this['scaleX0'],this['scaleY1']=0.9*this['scaleY0'],this['scaleX2']=1.04*this['scaleX0'],this['scaleY2']=1.04*this['scaleY0'],this['scaleX3']=1.1*this['scaleX0'],this['scaleY3']=1.1*this['scaleY0'];

},'ready':function(){
this['parent'](),this['clickTime']=ig['system']['clock']['delta']();

},'clicked':function(){
var _0x2dddd0=this['clickTime'];
this['clickTime']=ig['system']['clock']['delta'](),!(0.1>this['clickTime']-_0x2dddd0)&&this['enabled']&&ig['game']['currentLayer']==this['layer']&&(this['isClicked']=!0x0,ig['soundHandler']['sfxPlayer']['play']('button'),this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX1'],'y':this['scaleY1']
}
},0.025),this['tweenScale']['start']());

},'clicking':function(){

},'released':function(){
this['isClicked']&&this['enabled']&&(this['isClicked']=!0x1,this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX0'],'y':this['scaleY0']
}
},0.025,{
'onComplete':function(){
ig['domHandler']['getElementById']('#canvas')['css']('cursor','default'),this['buttonCallback']();

}['bind'](this)
}),this['tweenScale']['start']());

},'leave':function(){
this['enabled']&&(this['isOver']=this['isClicked']=!0x1,ig['domHandler']['getElementById']('#canvas')['css']('cursor','default'),this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX0'],'y':this['scaleY0']
}
},0.025),this['tweenScale']['start']());

},'over':function(){
ig['game']['currentLayer']==this['layer']&&this['enabled']&&(ig['domHandler']['getElementById']('#canvas')['css']('cursor','pointer'),this['isOver']=!0x0,this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX2'],'y':this['scaleY2']
}
},0.025),this['tweenScale']['start']());

},'update':function(){
this['_killed']||this['parent']();

},'enableOverlay':function(){
this['overlayEnabled']=!0x0;

},'disableOverlay':function(){
this['overlayEnabled']=!0x1;

},'draw':function(){
var _0x4ecfcd=ig['system']['context'];
_0x4ecfcd['setTransform'](this['scale']['x'],0x0,0x0,this['scale']['y'],this['pos']['x']+this['offsetX']+0.5*this['imageSize']['x']*(0x1-this['scale']['x'])|0x0,this['pos']['y']+this['offsetY']+0.5*this['imageSize']['y']*(0x1-this['scale']['y']))|0x0,_0x4ecfcd['globalAlpha']=this['alpha'],_0x4ecfcd['fillStyle']=this['fill'],_0x4ecfcd['fillRect'](0x0,0x0,this['size']['x'],this['size']['y']),this['withText']&&this['drawText'](),this['overlayEnabled']&&(_0x4ecfcd['fillStyle']='#404040',_0x4ecfcd['globalAlpha']=0.6*this['alpha'],_0x4ecfcd['fillRect'](0x0,0x0,this['size']['x'],this['size']['y'])),_0x4ecfcd['globalAlpha']=0x1,_0x4ecfcd['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0);

},'addText':function(_0x3ae748){
this['withText']=!0x0,this['updateTextFormat'](_0x3ae748);

},'updateTextFormat':function(_0x198f39){
this['textFormat']={
'align':_0x198f39['align']?_0x198f39['align']:'center','font':_0x198f39['font']?_0x198f39['font']:'18px\x20noir-pro-bold','fillStyle':_0x198f39['fillStyle']?_0x198f39['fillStyle']:'#FFFFFF','text':_0x198f39['text']?_0x198f39['text']:'DEFAULT','lineWidth':_0x198f39['lineWidth']?_0x198f39['lineWidth']:0x0,'strokeStyle':_0x198f39['strokeStyle']?_0x198f39['strokeStyle']:'#000000','strokeOffset':_0x198f39['strokeOffset']?_0x198f39['strokeOffset']:{
'x':0x0,'y':0x0
},'x':0.5*this['size']['x']+(_0x198f39['offset']?_0x198f39['offset']['x']:0x0),'y':0.5*this['size']['y']+0x2+(_0x198f39['offset']?_0x198f39['offset']['y']:0x0)
};

},'drawText':function(){
ig['system']['context']['textAlign']=this['textFormat']['align'],ig['system']['context']['font']=this['textFormat']['font'],ig['system']['context']['fillStyle']=this['textFormat']['fillStyle'],ig['system']['context']['lineWidth']=this['textFormat']['lineWidth'],ig['system']['context']['strokeStyle']=this['textFormat']['strokeStyle'],ig['system']['context']['strokeText'](this['textFormat']['text'],this['textFormat']['x']+this['textFormat']['strokeOffset']['y']|0x0,this['textFormat']['y']+this['textFormat']['strokeOffset']['y']+0x5|0x0),ig['system']['context']['fillText'](this['textFormat']['text'],this['textFormat']['x']|0x0,this['textFormat']['y']+0x5|0x0);

},'updateText':function(_0x41f311){
null!=this['textFormat']&&(this['textFormat']['text']=_0x41f311);

},'buttonCallback':function(){
null!=this['callback']&&this['callback'](this);

},'enableTween':function(){
this['tweenEnabled']=!0x0,this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX3'],'y':this['scaleY3']
}
},0.3,{
'loop':ig['Tween']['Loop']['Reverse']
}),this['tweenScale']['start']();

},'disableTween':function(){
this['tweenEnabled']=!0x1,null!=this['tweenScale']&&(this['tweenScale']['stop'](),this['tweenScale']=null),this['tweenScale']=this['tween']({
'scale':{
'x':this['scaleX0'],'y':this['scaleY0']
}
},0.1),this['tweenScale']['start']();

},'enable':function(_0x45c3d3){
if(!this['enabled']||!_0x45c3d3)this['enabled']=_0x45c3d3,this['isOver']=!0x1;

},'setToUnclickable':function(){
this['type']=ig['Entity']['TYPE']['NONE'];

},'setToClickable':function(){
this['type']=ig['Entity']['TYPE']['A'];

},'kill':function(){
this['parent'](),this['killed']=!0x0,this['tweenScale']&&this['tweenScale']['stop'](),this['scaleY2']=this['scaleX2']=this['scaleY1']=this['scaleX1']=this['scaleY0']=this['scaleX0']=this['layer']=this['size']=this['currentImage']=this['callback']=this['offsetY']=this['offsetX']=this['tweenScale']=null;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.track-creator-controller')['requires']('impact.entity','game.entities.buttons.button-generic','game.entities.buttons.button-more-games','game.entities.popups.settings','game.entities.buttons.button-fill-generic')['defines'](function(){
EntityTrackCreatorController=ig['Entity']['extend']({
'init':function(_0x27e3fc,_0x25cc94,_0x4b0546){
this['parent'](_0x27e3fc,_0x25cc94,_0x4b0546),ig['soundHandler']['bgmPlayer']['stop'](),this['zIndex']=ig['game']['entitiesZIndex']['Controller'],this['trackRotation']=0x46,this['callbackSegmentLengthUpdate']=this['callbackSegmentLengthUpdate']['bind'](this),this['callbackCurveDifficultyUpdate']=this['callbackCurveDifficultyUpdate']['bind'](this),this['callbackHillElevationUpdate']=this['callbackHillElevationUpdate']['bind'](this),this['callbackAddSegment']=this['callbackAddSegment']['bind'](this),this['callbackRemoveSegment']=this['callbackRemoveSegment']['bind'](this),this['callbackCurveDirectionUpdate']=this['callbackCurveDirectionUpdate']['bind'](this),this['callbackExport']=this['callbackExport']['bind'](this),this['callbackImport']=this['callbackImport']['bind'](this),this['size']={
'x':ig['system']['width'],'y':ig['system']['height']
},this['headerTextFormat']={
'align':'left','font':'72px\x20noir-pro-bold','fillStyle':'#ffffff','text':'Track\x20Creator','x':0x32,'y':0x50
},this['lengthTextFormat']={
'align':'left','font':'24px\x20noir-pro-bold','fillStyle':'#000000','text':'Segment\x20Length','x':0x334,'y':0x8c
},this['curveTextFormat']={
'align':'left','font':'24px\x20noir-pro-bold','fillStyle':'#000000','text':'Segment\x20Curve\x20Difficulty','x':0x334,'y':0xf0
},this['hillTextFormat']={
'align':'left','font':'24px\x20noir-pro-bold','fillStyle':'#000000','text':'Segment\x20Hill\x20Elevation\x20','x':0x334,'y':0x154
},this['trackContainerTextFormat']={
'align':'left','font':'18px\x20noir-pro-bold','fillStyle':'#000000','text':'Track','x':0x32,'y':0x71
},this['newSegmentContainerTextFormat']={
'align':'left','font':'18px\x20noir-pro-bold','fillStyle':'#000000','text':'New\x20Segment','x':0x258,'y':0x71
},this['hillContainerTextFormat']={
'align':'left','font':'18px\x20noir-pro-bold','fillStyle':'#000000','text':'Track\x20Hill\x20Elevation','x':0x32,'y':0x1ba
},this['hillElevationTextFormat']={
'align':'right','font':'18px\x20noir-pro-bold','fillStyle':'red','text':'Hill\x20End\x20Elevation:\x200','x':0x226,'y':0x1ba
},this['trackDataContainerTextFormat']={
'align':'left','font':'18px\x20noir-pro-bold','fillStyle':'#000000','text':'Track\x20Data\x20-\x20Update\x20\x27%\x27\x20to\x20a\x20new\x20or\x20existing\x20track\x20number\x20(Copy\x20the\x20data\x20to\x20the\x20level-data\x20class)','x':0x32,'y':0x20a
},this['backgroundFill']='#404040',this['trackRectContainerPos']={
'x':0x32,'y':0x78
},this['trackRectContainerSize']={
'width':0x1f4,'height':0x12c
},this['trackRectCointainerFill']='#A0A0A0',this['newSegmentContainerPos']={
'x':0x258,'y':0x78
},this['newSegmentContainerSize']={
'width':0xc8,'height':0xc8
},this['newSegmentCointainerFill']='#A0A0A0',this['hillRectContainerPos']={
'x':0x32,'y':0x1c2
},this['hillRectContainerSize']={
'width':0x1f4,'height':0x32
},this['hillRectCointainerFill']='#A0A0A0',this['buttonLengthShort']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x334,0x9c,{
'size':{
'x':0x8c,'y':0x28
},'fill':'#0094FF','callback':this['callbackSegmentLengthUpdate'],'val':ig['game']['levelData']['road']['LENGTH']['SHORT'],'zIndex':this['zIndex']+0x3
}),this['buttonLengthShort']['addText']({
'text':'SHORT'
}),this['buttonLengthMedium']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x3ca,0x9c,{
'size':{
'x':0x8c,'y':0x28
},'fill':'#0094FF','callback':this['callbackSegmentLengthUpdate'],'val':ig['game']['levelData']['road']['LENGTH']['MEDIUM'],'zIndex':this['zIndex']+0x3
}),this['buttonLengthMedium']['addText']({
'text':'MEDIUM'
}),this['buttonLengthLong']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x460,0x9c,{
'size':{
'x':0x8c,'y':0x28
},'fill':'#0094FF','callback':this['callbackSegmentLengthUpdate'],'val':ig['game']['levelData']['road']['LENGTH']['LONG'],'zIndex':this['zIndex']+0x3
}),this['buttonLengthLong']['addText']({
'text':'LONG'
}),this['trackLengthButtons']=[this['buttonLengthShort'],this['buttonLengthMedium'],this['buttonLengthLong']],this['activeTrackLengthButton']=this['buttonLengthShort'],this['buttonLengthMedium']['enableOverlay'](),this['buttonLengthLong']['enableOverlay'](),this['buttonCurveDifficultyLeft']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x334,0x100,{
'size':{
'x':0x3c,'y':0x14
},'fill':'#FFD800','callback':this['callbackCurveDirectionUpdate'],'val':-0x1,'zIndex':this['zIndex']+0x3
}),this['buttonCurveDifficultyLeft']['addText']({
'text':'LEFT','font':'14px\x20noir-pro-bold','offset':{
'x':0x0,'y':-0x2
}
}),this['buttonCurveDifficultyRight']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x334,0x118,{
'size':{
'x':0x3c,'y':0x14
},'fill':'#FFD800','callback':this['callbackCurveDirectionUpdate'],'val':0x1,'zIndex':this['zIndex']+0x3
}),this['buttonCurveDifficultyRight']['addText']({
'text':'RIGHT','font':'14px\x20noir-pro-bold','offset':{
'x':0x0,'y':-0x2
}
}),this['activeCurveDirectionButton']=this['buttonCurveDifficultyRight'],this['buttonCurveDifficultyLeft']['enableOverlay'](),this['buttonCurveDifficultyNone']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x37f,0x102,{
'size':{
'x':0x50,'y':0x28
},'fill':'#0094FF','callback':this['callbackCurveDifficultyUpdate'],'val':ig['game']['levelData']['road']['CURVE']['NONE'],'zIndex':this['zIndex']+0x3
}),this['buttonCurveDifficultyNone']['addText']({
'text':'NONE'
}),this['buttonCurveDifficultyEasy']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x3de,0x102,{
'size':{
'x':0x50,'y':0x28
},'fill':'#0094FF','callback':this['callbackCurveDifficultyUpdate'],'val':ig['game']['levelData']['road']['CURVE']['EASY'],'zIndex':this['zIndex']+0x3
}),this['buttonCurveDifficultyEasy']['addText']({
'text':'EASY'
}),this['buttonCurveDifficultyMedium']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x43d,0x102,{
'size':{
'x':0x50,'y':0x28
},'fill':'#0094FF','callback':this['callbackCurveDifficultyUpdate'],'val':ig['game']['levelData']['road']['CURVE']['MEDIUM'],'zIndex':this['zIndex']+0x3
}),this['buttonCurveDifficultyMedium']['addText']({
'text':'MEDIUM'
}),this['buttonCurveDifficultyHard']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x49c,0x102,{
'size':{
'x':0x50,'y':0x28
},'fill':'#0094FF','callback':this['callbackCurveDifficultyUpdate'],'val':ig['game']['levelData']['road']['CURVE']['HARD'],'zIndex':this['zIndex']+0x3
}),this['buttonCurveDifficultyHard']['addText']({
'text':'HARD'
}),this['curveDifficultyButtons']=[this['buttonCurveDifficultyNone'],this['buttonCurveDifficultyEasy'],this['buttonCurveDifficultyMedium'],this['buttonCurveDifficultyHard']],this['activeCurveDifficultyButton']=this['buttonCurveDifficultyNone'],this['buttonCurveDifficultyEasy']['enableOverlay'](),this['buttonCurveDifficultyMedium']['enableOverlay'](),this['buttonCurveDifficultyHard']['enableOverlay'](),this['buttonHillElev1']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x33e,0x164,{
'size':{
'x':0x28,'y':0x28
},'fill':'#0094FF','callback':this['callbackHillElevationUpdate'],'val':-ig['game']['levelData']['road']['HILL']['HIGH'],'zIndex':this['zIndex']+0x3
}),this['buttonHillElev1']['addText']({
'text':'-30'
}),this['buttonHillElev2']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x37a,0x164,{
'size':{
'x':0x28,'y':0x28
},'fill':'#0094FF','callback':this['callbackHillElevationUpdate'],'val':-ig['game']['levelData']['road']['HILL']['MEDIUM'],'zIndex':this['zIndex']+0x3
}),this['buttonHillElev2']['addText']({
'text':'-20'
}),this['buttonHillElev3']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x3b6,0x164,{
'size':{
'x':0x28,'y':0x28
},'fill':'#0094FF','callback':this['callbackHillElevationUpdate'],'val':-ig['game']['levelData']['road']['HILL']['LOW'],'zIndex':this['zIndex']+0x3
}),this['buttonHillElev3']['addText']({
'text':'-10'
}),this['buttonHillElev4']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x3fc,0x164,{
'size':{
'x':0x28,'y':0x28
},'fill':'#0094FF','callback':this['callbackHillElevationUpdate'],'val':ig['game']['levelData']['road']['HILL']['NONE'],'zIndex':this['zIndex']+0x3
}),this['buttonHillElev4']['addText']({
'text':'0'
}),this['buttonHillElev5']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x442,0x164,{
'size':{
'x':0x28,'y':0x28
},'fill':'#0094FF','callback':this['callbackHillElevationUpdate'],'val':ig['game']['levelData']['road']['HILL']['LOW'],'zIndex':this['zIndex']+0x3
}),this['buttonHillElev5']['addText']({
'text':'10'
}),this['buttonHillElev6']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x47e,0x164,{
'size':{
'x':0x28,'y':0x28
},'fill':'#0094FF','callback':this['callbackHillElevationUpdate'],'val':ig['game']['levelData']['road']['HILL']['MEDIUM'],'zIndex':this['zIndex']+0x3
}),this['buttonHillElev6']['addText']({
'text':'20'
}),this['buttonHillElev7']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x4ba,0x164,{
'size':{
'x':0x28,'y':0x28
},'fill':'#0094FF','callback':this['callbackHillElevationUpdate'],'val':ig['game']['levelData']['road']['HILL']['HIGH'],'zIndex':this['zIndex']+0x3
}),this['buttonHillElev7']['addText']({
'text':'30'
}),this['hillElevButtons']=[this['buttonHillElev1'],this['buttonHillElev2'],this['buttonHillElev3'],this['buttonHillElev4'],this['buttonHillElev5'],this['buttonHillElev6'],this['buttonHillElev7']],this['activeHillElevButton']=this['buttonHillElev4'],this['buttonHillElev1']['enableOverlay'](),this['buttonHillElev2']['enableOverlay'](),this['buttonHillElev3']['enableOverlay'](),this['buttonHillElev5']['enableOverlay'](),this['buttonHillElev6']['enableOverlay'](),this['buttonHillElev7']['enableOverlay'](),this['newSegmentColor']='#007F0E',this['buttonAddSegment']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x258,0x14a,{
'size':{
'x':0xc8,'y':0x28
},'fill':this['newSegmentColor'],'callback':this['callbackAddSegment'],'zIndex':this['zIndex']+0x3
}),this['buttonAddSegment']['addText']({
'text':'ADD\x20SEGMENT'
}),this['lastSegmentColor']='#FF6A00',this['buttonRemoveSegment']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x258,0x17c,{
'size':{
'x':0xc8,'y':0x28
},'fill':this['lastSegmentColor'],'callback':this['callbackRemoveSegment'],'zIndex':this['zIndex']+0x3
}),this['buttonRemoveSegment']['addText']({
'text':'REMOVE\x20LAST\x20SEG'
}),this['buttonExportTrackData']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x3c0,0x230,{
'size':{
'x':0xfa,'y':0x32
},'fill':'#004A7F','callback':this['callbackExport'],'zIndex':this['zIndex']+0x3
}),this['buttonExportTrackData']['addText']({
'text':'GENERATE\x20TRACK\x20DATA'
}),this['buttonImportTrackData']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x3c0,0x26c,{
'size':{
'x':0xfa,'y':0x32
},'fill':'#004A7F','callback':this['callbackImport'],'zIndex':this['zIndex']+0x3
}),this['buttonImportTrackData']['addText']({
'text':'IMPORT\x20TRACK\x20DATA'
}),this['segmentRotations']=[],this['segmentRotation']=0x0,this['segmentYs']=[],this['segmentY']=0x0,this['trackData']=[],this['trackSegmentRotations']=[],this['trackSegmentYs']=[],this['hillEndY']=0x0,this['hillZeroElevationLineColor']='Green',this['hillPoints']=[{
'x':this['hillRectContainerPos']['x'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
},{
'x':this['hillRectContainerPos']['x']+this['hillRectContainerSize']['width'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
}],this['initializeDiv'](),this['updateSegmentTrack']();

},'callbackExport':function(){
for(var _0x1cf7f5='track%\x20:\x20[',_0x564b18=0x0;
_0x564b18<this['trackData']['length'];
_0x564b18++){
var _0x2e4adc=this['trackData'][_0x564b18];
0x0!=_0x564b18&&(_0x1cf7f5+=','),_0x1cf7f5+='['+_0x2e4adc['length']+','+_0x2e4adc['curve']+','+_0x2e4adc['hill']+']';

}this['textarea']['value']=_0x1cf7f5+'],';

},'callbackImport':function(){
var _0x1d5bee=this['textarea']['value'],_0x17d762=_0x1d5bee['indexOf']('[['),_0x5c0925=_0x1d5bee['indexOf'](']]')+0x2,_0x1d5bee=_0x1d5bee['slice'](_0x17d762,_0x5c0925);
this['reset']();
if(''!=_0x1d5bee){
_0x1d5bee=JSON['parse'](_0x1d5bee);
for(_0x17d762=0x0;
_0x17d762<_0x1d5bee['length'];
_0x17d762++)this['addRoad'](_0x1d5bee[_0x17d762][0x0],_0x1d5bee[_0x17d762][0x0],_0x1d5bee[_0x17d762][0x0],_0x1d5bee[_0x17d762][0x1],_0x1d5bee[_0x17d762][0x2]),this['addSegmentData'](_0x1d5bee[_0x17d762][0x0],_0x1d5bee[_0x17d762][0x1],_0x1d5bee[_0x17d762][0x2]),this['updateMaintrack']();
this['updateSegmentTrack'](),this['updateMaintrack']();

}
},'initializeDiv':function(){
this['windowRatio']=window['innerWidth']/window['innerHeight'],this['divPos']={
'x':-0x24e,'y':0xaa
},this['div']=document['createElement']('div'),this['div']['style']['zIndex']='2000',this['div']['style']['position']='relative',this['div']['style']['left']=0.5*window['innerWidth']+this['divPos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x']+'px',this['div']['style']['top']=0.5*window['innerHeight']+this['divPos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y']+'px',this['textAreaSize']={
'width':0x320,'height':0x9a
},this['textarea']=document['createElement']('TEXTAREA');
var _0x53de18=document['createTextNode']('track\x20data...');
this['textarea']['style']['height']=this['textAreaSize']['height']*ig['sizeHandler']['scaleRatioMultiplier']['x']+'px',this['textarea']['style']['width']=this['textAreaSize']['width']*ig['sizeHandler']['scaleRatioMultiplier']['y']+'px',this['textarea']['appendChild'](_0x53de18),this['div']['appendChild'](this['textarea']),document['getElementById']('game')['appendChild'](this['div']);

},'ready':function(){
this['parent']();

},'draw':function(){
this['parent'](),ig['system']['context']['fillStyle']=this['backgroundFill'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']=this['trackRectCointainerFill'],ig['system']['context']['fillRect'](this['trackRectContainerPos']['x'],this['trackRectContainerPos']['y'],this['trackRectContainerSize']['width'],this['trackRectContainerSize']['height']),ig['system']['context']['fillStyle']=this['hillRectContainerFill'],ig['system']['context']['fillRect'](this['hillRectContainerPos']['x'],this['hillRectContainerPos']['y'],this['hillRectContainerSize']['width'],this['hillRectContainerSize']['height']),ig['system']['context']['fillStyle']=this['newSegmentCointainerFill'],ig['system']['context']['fillRect'](this['newSegmentContainerPos']['x'],this['newSegmentContainerPos']['y'],this['newSegmentContainerSize']['width'],this['newSegmentContainerSize']['height']),this['drawText'](this['headerTextFormat']),this['drawText'](this['lengthTextFormat']),this['drawText'](this['curveTextFormat']),this['drawText'](this['hillTextFormat']),this['drawText'](this['trackContainerTextFormat']),this['drawText'](this['newSegmentContainerTextFormat']),this['drawText'](this['hillContainerTextFormat']),this['drawText'](this['trackDataContainerTextFormat']),this['drawText'](this['hillElevationTextFormat']),this['drawMainTrack'](),this['drawSegmentTrack'](),this['drawHill']();

},'drawHill':function(){
if(!(0x0>=this['hillPoints']['length'])){
ig['system']['context']['save'](),ig['system']['context']['lineWidth']=0x4,ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['hillPoints'][0x0]['x'],this['hillPoints'][0x0]['y']);
for(var _0x3ad055=0x0;
_0x3ad055<this['hillPoints']['length'];
_0x3ad055++)ig['system']['context']['lineTo'](this['hillPoints'][_0x3ad055]['x'],this['hillPoints'][_0x3ad055]['y']);
ig['system']['context']['strokeStyle']='Blue',ig['system']['context']['stroke'](),ig['system']['context']['closePath'](),ig['system']['context']['lineWidth']=0x1,ig['system']['context']['strokeStyle']=this['hillZeroElevationLineColor'],ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['hillRectContainerPos']['x'],this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']),ig['system']['context']['lineTo'](this['hillRectContainerPos']['x']+this['hillRectContainerSize']['width'],this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']),ig['system']['context']['stroke'](),ig['system']['context']['closePath'](),ig['system']['context']['restore']();

}
},'drawMainTrack':function(){
ig['system']['context']['save']();
for(var _0xa9081b=0x0;
_0xa9081b<this['segments']['length']-0x1;
_0xa9081b++){
var _0x436a0a=this['segments'][_0xa9081b];
ig['system']['context']['lineWidth']=0x14*this['mapSizeMultiplier'],ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x436a0a[0x0]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x436a0a[0x0]['y']*this['mapSizeMultiplier']+this['mapPos']['y']);
for(j=0x1;
j<_0x436a0a['length'];
j++)ig['system']['context']['lineTo'](_0x436a0a[j]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x436a0a[j]['y']*this['mapSizeMultiplier']+this['mapPos']['y']);
ig['system']['context']['strokeStyle']='#000000',ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['stroke'](),ig['system']['context']['closePath']();

}for(_0xa9081b=0x0;
_0xa9081b<this['segments']['length'];
_0xa9081b++){
_0x436a0a=this['segments'][_0xa9081b],ig['system']['context']['lineWidth']=0x12*this['mapSizeMultiplier'],ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x436a0a[0x0]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x436a0a[0x0]['y']*this['mapSizeMultiplier']+this['mapPos']['y']);
for(j=0x0;
j<_0x436a0a['length'];
j++)ig['system']['context']['lineTo'](_0x436a0a[j]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x436a0a[j]['y']*this['mapSizeMultiplier']+this['mapPos']['y']);
_0xa9081b<this['segments']['length']-0x2?(ig['system']['context']['strokeStyle']='#ffffff',ig['system']['context']['globalAlpha']=0x1):_0xa9081b<this['segments']['length']-0x1?(ig['system']['context']['strokeStyle']=this['lastSegmentColor'],ig['system']['context']['globalAlpha']=0x1):(ig['system']['context']['strokeStyle']=this['newSegmentColor'],ig['system']['context']['globalAlpha']=0.3),ig['system']['context']['stroke'](),ig['system']['context']['closePath']();

}0x1<this['segments']['length']&&(_0x436a0a=this['segments'][0x0],ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x436a0a[0x0]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x436a0a[0x0]['y']*this['mapSizeMultiplier']+this['mapPos']['y']),ig['system']['context']['lineTo'](_0x436a0a[0x3]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x436a0a[0x3]['y']*this['mapSizeMultiplier']+this['mapPos']['y']),ig['system']['context']['strokeStyle']='#000000',ig['system']['context']['stroke'](),ig['system']['context']['closePath'](),_0x436a0a=this['segments'][this['segments']['length']-0x2],ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x436a0a[_0x436a0a['length']-0x1]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x436a0a[_0x436a0a['length']-0x1]['y']*this['mapSizeMultiplier']+this['mapPos']['y']),ig['system']['context']['lineTo'](_0x436a0a[_0x436a0a['length']-0x3]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x436a0a[_0x436a0a['length']-0x3]['y']*this['mapSizeMultiplier']+this['mapPos']['y']),ig['system']['context']['strokeStyle']='#000000',ig['system']['context']['stroke'](),ig['system']['context']['closePath']()),ig['system']['context']['restore']();

},'drawSegmentTrack':function(){
ig['system']['context']['save'](),ig['system']['context']['globalAlpha']=0.3,ig['system']['context']['lineWidth']=0x12*this['segmentMapSizeMultiplier'],ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['segmentPoints'][0x0]['x']+this['segmentMapPos']['x'],this['segmentPoints'][0x0]['y']+this['segmentMapPos']['y']);
for(i=0x1;
i<this['segmentPoints']['length']-0x2;
i++)ig['system']['context']['lineTo'](this['segmentPoints'][i]['x']*this['segmentMapSizeMultiplier']+this['segmentMapPos']['x'],this['segmentPoints'][i]['y']*this['segmentMapSizeMultiplier']+this['segmentMapPos']['y']);
ig['system']['context']['strokeStyle']=this['newSegmentColor'],ig['system']['context']['stroke'](),ig['system']['context']['closePath'](),ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['segmentPoints'][0x0]['x']+this['segmentMapPos']['x'],this['segmentPoints'][0x0]['y']+this['segmentMapPos']['y']),ig['system']['context']['lineTo'](this['segmentPoints'][0x3]['x']+this['segmentMapPos']['x'],this['segmentPoints'][0x3]['y']+this['segmentMapPos']['y']),ig['system']['context']['strokeStyle']='#000000',ig['system']['context']['stroke'](),ig['system']['context']['closePath'](),ig['system']['context']['restore']();

},'update':function(){
this['parent']();
var _0xcff5f5=window['innerWidth']/window['innerHeight'];
this['windowRatio']!=_0xcff5f5&&(this['div']['style']['left']=0.5*window['innerWidth']+this['divPos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x']+'px',this['div']['style']['top']=0.5*window['innerHeight']+this['divPos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y']+'px',this['textarea']['style']['height']=this['textAreaSize']['height']*ig['sizeHandler']['scaleRatioMultiplier']['x']+'px',this['textarea']['style']['width']=this['textAreaSize']['width']*ig['sizeHandler']['scaleRatioMultiplier']['y']+'px',this['windowRatio']=_0xcff5f5);

},'drawText':function(_0x1d9401){
ig['system']['context']['save'](),ig['system']['context']['translate'](_0x1d9401['x'],_0x1d9401['y']),ig['system']['context']['textAlign']=_0x1d9401['align'],ig['system']['context']['font']=_0x1d9401['font'],ig['system']['context']['fillStyle']=_0x1d9401['fillStyle'],ig['system']['context']['fillText'](_0x1d9401['text'],0x0,0x0),ig['system']['context']['restore']();

},'callbackSegmentLengthUpdate':function(_0x2b8d76){
if(_0x2b8d76!=this['activeTrackLengthButton']){
for(var _0x3c4169=0x0;
_0x3c4169<this['trackLengthButtons']['length'];
_0x3c4169++){
var _0x4161c9=this['trackLengthButtons'][_0x3c4169];
_0x4161c9==_0x2b8d76?(this['activeTrackLengthButton']=_0x4161c9,_0x4161c9['disableOverlay']()):_0x4161c9['enableOverlay']();

}this['updateSegmentTrack']();

}
},'callbackCurveDifficultyUpdate':function(_0x2efb6c){
if(_0x2efb6c!=this['activeCurveDifficultyButton']){
for(var _0x22560e=0x0;
_0x22560e<this['curveDifficultyButtons']['length'];
_0x22560e++){
var _0x26434f=this['curveDifficultyButtons'][_0x22560e];
_0x26434f==_0x2efb6c?(this['activeCurveDifficultyButton']=_0x26434f,_0x26434f['disableOverlay']()):_0x26434f['enableOverlay']();

}this['updateSegmentTrack']();

}
},'callbackHillElevationUpdate':function(_0x38fe36){
if(_0x38fe36!=this['activeHillElevButton']){
for(var _0x23bdbb=0x0;
_0x23bdbb<this['hillElevButtons']['length'];
_0x23bdbb++){
var _0x46a5cd=this['hillElevButtons'][_0x23bdbb];
_0x46a5cd==_0x38fe36?(this['activeHillElevButton']=_0x46a5cd,_0x46a5cd['disableOverlay']()):_0x46a5cd['enableOverlay']();

}this['updateSegmentTrack']();

}
},'callbackAddSegment':function(){
this['addSegmentData'](this['activeTrackLengthButton']['val'],this['activeCurveDifficultyButton']['val']*this['activeCurveDirectionButton']['val'],this['activeHillElevButton']['val']),this['updateMaintrack']();

},'addSegmentData':function(_0x22dca8,_0x2cca08,_0x55f364){
this['trackData']['push']({
'length':_0x22dca8,'curve':_0x2cca08,'hill':_0x55f364
}),_0x2cca08=[];
if(0x0==this['trackSegmentRotations']['length'])this['trackSegmentRotations']['push'](this['segmentRotations']);
else{
for(_0x22dca8=0x0;
_0x22dca8<this['segmentRotations']['length'];
_0x22dca8++)_0x55f364=this['trackSegmentRotations'][this['trackSegmentRotations']['length']-0x1],_0x2cca08['push'](_0x55f364[_0x55f364['length']-0x1]+this['segmentRotations'][_0x22dca8]);
this['trackSegmentRotations']['push'](_0x2cca08);

}_0x2cca08=[];
if(0x0==this['trackSegmentYs']['length'])this['trackSegmentYs']['push'](this['segmentYs']);
else{
for(_0x22dca8=0x0;
_0x22dca8<this['segmentYs']['length'];
_0x22dca8++)_0x55f364=this['trackSegmentYs'][this['trackSegmentYs']['length']-0x1],_0x2cca08['push'](_0x55f364[_0x55f364['length']-0x1]+this['segmentYs'][_0x22dca8]);
this['trackSegmentYs']['push'](_0x2cca08);

}
},'callbackRemoveSegment':function(){
this['trackSegmentRotations']['pop'](),this['segments']['pop'](),this['trackSegmentYs']['pop'](),this['trackData']['pop'](),this['updateMaintrack']();

},'reset':function(){
for(;
0x0<this['segments']['length'];
)this['trackSegmentRotations']['pop'](),this['segments']['pop'](),this['trackSegmentYs']['pop'](),this['trackData']['pop']();
this['updateMaintrack']();

},'updateXY':function(_0x1175b0){
this['minX']>_0x1175b0['x']?this['minX']=_0x1175b0['x']:this['maxX']<_0x1175b0['x']&&(this['maxX']=_0x1175b0['x']),this['minY']>_0x1175b0['y']?this['minY']=_0x1175b0['y']:this['maxY']<_0x1175b0['y']&&(this['maxY']=_0x1175b0['y']);

},'updateSegmentXY':function(_0x45cf13){
this['segmentMinX']>_0x45cf13['x']?this['segmentMinX']=_0x45cf13['x']:this['segmentMaxX']<_0x45cf13['x']&&(this['segmentMaxX']=_0x45cf13['x']),this['segmentMinY']>_0x45cf13['y']?this['segmentMinY']=_0x45cf13['y']:this['segmentMaxY']<_0x45cf13['y']&&(this['segmentMaxY']=_0x45cf13['y']);

},'updateSegmentTrack':function(){
this['addRoad'](this['activeTrackLengthButton']['val'],this['activeTrackLengthButton']['val'],this['activeTrackLengthButton']['val'],this['activeCurveDifficultyButton']['val']*this['activeCurveDirectionButton']['val'],this['activeHillElevButton']['val']),this['updateMaintrack']();

},'updateHillElavationIndicator':function(){
if(0x0<this['trackData']['length']){
for(var _0x2c2b47=this['hillEndY']=0x0;
_0x2c2b47<this['trackData']['length'];
_0x2c2b47++)this['hillEndY']+=this['trackData'][_0x2c2b47]['hill'];

}else this['hillEndY']=0x0;
this['hillElevationTextFormat']['text']='Hill\x20End\x20Elevation:\x20'+this['hillEndY'],this['hillZeroElevationLineColor']=0x0==this['hillEndY']?this['hillElevationTextFormat']['fillStyle']='Green':this['hillElevationTextFormat']['fillStyle']='Red';

},'addRoad':function(_0x4f10d6,_0x4b7dc3,_0x4c0851,_0x2d58f7,_0x290471){
this['segmentRotation']=0x0,this['segmentRotations']=[],this['segmentY']=0x0,this['segmentYs']=[0x0],_0x290471=0x0+this['toInt'](_0x290471,0x0)*ig['game']['levelData']['segmentLength'];
var _0x32d7f2,_0x2aca0e=_0x4f10d6+_0x4b7dc3+_0x4c0851;
for(_0x32d7f2=0x0;
_0x32d7f2<_0x4f10d6;
_0x32d7f2++)this['addSegment'](this['easeIn'](0x0,_0x2d58f7,_0x32d7f2/_0x4f10d6),this['easeInOut'](0x0,_0x290471,_0x32d7f2/_0x2aca0e));
for(_0x32d7f2=0x0;
_0x32d7f2<_0x4b7dc3;
_0x32d7f2++)this['addSegment'](_0x2d58f7,this['easeInOut'](0x0,_0x290471,(_0x4f10d6+_0x32d7f2)/_0x2aca0e));
for(_0x32d7f2=0x0;
_0x32d7f2<_0x4c0851;
_0x32d7f2++)this['addSegment'](this['easeInOut'](_0x2d58f7,0x0,_0x32d7f2/_0x4c0851),this['easeInOut'](0x0,_0x290471,(_0x4f10d6+_0x4b7dc3+_0x32d7f2)/_0x2aca0e));
this['segmentPoints']=[{
'x':0x0,'y':0x0
}],this['segmentMaxY']=this['segmentMinY']=this['segmentMaxX']=this['segmentMinX']=0x0,this['segmentMapXMax']=0.8*this['newSegmentContainerSize']['width'],this['segmentMapYMax']=0.8*this['newSegmentContainerSize']['height'];
for(_0x4f10d6=0x1;
_0x4f10d6<this['segmentRotations']['length'];
_0x4f10d6++)_0x4b7dc3=(this['segmentRotations'][_0x4f10d6]+this['trackRotation'])*(Math['PI']/0xb4),this['segmentPoints']['push']({
'x':this['segmentPoints'][_0x4f10d6-0x1]['x']+Math['sin'](_0x4b7dc3),'y':this['segmentPoints'][_0x4f10d6-0x1]['y']-Math['cos'](_0x4b7dc3)
}),this['updateSegmentXY'](this['segmentPoints'][_0x4f10d6]);
this['segmentHorLength']=this['segmentMaxX']-this['segmentMinX'],this['segmentVerLength']=this['segmentMaxY']-this['segmentMinY'],_0x4f10d6=this['segmentMapXMax']/this['segmentMapYMax'],_0x4b7dc3=this['segmentHorLength']/this['segmentVerLength'],this['segmentMapSizeMultiplier']=0x1,this['segmentMapSizeMultiplier']=_0x4f10d6<_0x4b7dc3?this['segmentMapYMax']/this['segmentHorLength']:this['segmentMapXMax']/this['segmentVerLength'],0x1<this['segmentMapSizeMultiplier']&&(this['segmentMapSizeMultiplier']=0x1),this['segmentMapPos']={
'x':this['newSegmentContainerPos']['x']+0.5*this['newSegmentContainerSize']['width']-(this['segmentMinX']+0.5*this['segmentHorLength'])*this['segmentMapSizeMultiplier'],'y':this['newSegmentContainerPos']['y']+0.5*this['newSegmentContainerSize']['height']-(this['segmentMinY']+0.5*this['segmentVerLength'])*this['segmentMapSizeMultiplier']
};

},'addSegment':function(_0x16ba48,_0x32fa78){
this['segmentRotation']+=0.24544562015*_0x16ba48,this['segmentRotations']['push'](this['segmentRotation']),this['segmentY']=_0x32fa78,this['segmentYs']['push'](this['segmentY']);

},'callbackCurveDirectionUpdate':function(_0x9aad02){
this['activeCurveDirectionButton']!=_0x9aad02&&(this['activeCurveDirectionButton']=_0x9aad02,this['activeCurveDirectionButton']['disableOverlay'](),this['buttonCurveDifficultyLeft']!=_0x9aad02?this['buttonCurveDifficultyLeft']['enableOverlay']():this['buttonCurveDifficultyRight']['enableOverlay'](),this['updateSegmentTrack']());

},'updateMaintrack':function(){
this['segments']=[],this['maxY']=this['minY']=this['maxX']=this['minX']=0x0,this['mapXMax']=0.65*this['trackRectContainerSize']['width'],this['mapYMax']=0.65*this['trackRectContainerSize']['height'];
for(var _0x383f32={
'x':0x0,'y':0x0
},_0x27e7f5=0x0,_0x382ef1=0x0;
_0x382ef1<this['trackSegmentRotations']['length'];
_0x382ef1++){
var _0x1143b7=[];
_0x1143b7['push'](_0x383f32);
for(var _0x39e881=0x1;
_0x39e881<this['trackSegmentRotations'][_0x382ef1]['length'];
_0x39e881++){
var _0x27e7f5=this['trackSegmentRotations'][_0x382ef1][_0x39e881],_0x3236ab=(_0x27e7f5+this['trackRotation'])*(Math['PI']/0xb4),_0x383f32={
'x':_0x383f32['x']+Math['sin'](_0x3236ab),'y':_0x383f32['y']-Math['cos'](_0x3236ab)
};
_0x1143b7['push'](_0x383f32),this['updateXY'](_0x383f32);

}this['segments']['push'](_0x1143b7);

}_0x1143b7=[],_0x1143b7['push'](_0x383f32);
for(_0x382ef1=0x0;
_0x382ef1<this['segmentRotations']['length'];
_0x382ef1++)_0x3236ab=(_0x27e7f5+this['segmentRotations'][_0x382ef1]+this['trackRotation'])*(Math['PI']/0xb4),_0x383f32={
'x':_0x383f32['x']+Math['sin'](_0x3236ab),'y':_0x383f32['y']-Math['cos'](_0x3236ab)
},_0x1143b7['push'](_0x383f32),this['updateXY'](_0x383f32);
this['segments']['push'](_0x1143b7),this['horLength']=this['maxX']-this['minX'],this['verLength']=this['maxY']-this['minY'],this['sizeRatio']=this['mapXMax']/this['mapYMax'],this['mapRatio']=this['horLength']/this['verLength'],this['mapSizeMultiplier']=0x1,this['mapSizeMultiplier']=this['sizeRatio']>this['mapRatio']?this['mapYMax']/this['verLength']:this['mapXMax']/this['horLength'],this['mapPos']={
'x':this['trackRectContainerPos']['x']+0.5*this['trackRectContainerSize']['width']-(this['minX']+0.5*this['horLength'])*this['mapSizeMultiplier'],'y':this['trackRectContainerPos']['y']+0.5*this['trackRectContainerSize']['height']-(this['minY']+0.5*this['verLength'])*this['mapSizeMultiplier']
},this['updateHillPoints']();
for(_0x382ef1=0x0;
_0x382ef1<this['segments']['length']-0x1;
_0x382ef1++);
this['updateHillElavationIndicator']();

},'updateHillPoints':function(){
console['log']('update\x20hill\x20points');
if(0x0==this['trackSegmentYs']['length'])this['hillPoints']=[{
'x':this['hillRectContainerPos']['x'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
},{
'x':this['hillRectContainerPos']['x']+this['hillRectContainerSize']['width'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
}];
else{
for(var _0x7c1fd1=0x0,_0x53ad40=0x0,_0x3a6962=0x0,_0x5aa9c9=0x0;
_0x5aa9c9<this['trackSegmentYs']['length'];
_0x5aa9c9++)for(var _0xf1b2ad=this['trackSegmentYs'][_0x5aa9c9],_0x275e34=0x0;
_0x275e34<_0xf1b2ad['length'];
_0x275e34++){
var _0x6ba59b=-_0xf1b2ad[_0x275e34];
_0x6ba59b>_0x53ad40&&(_0x53ad40=_0x6ba59b),_0x6ba59b<_0x7c1fd1&&(_0x7c1fd1=_0x6ba59b),_0x3a6962++;

}if(0x0==_0x53ad40-_0x7c1fd1)this['hillPoints']=[{
'x':this['hillRectContainerPos']['x'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
},{
'x':this['hillRectContainerPos']['x']+this['hillRectContainerSize']['width'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
}];
else{
var _0x4c1e59=this['hillRectContainerSize']['width']/(_0x3a6962-0x1),_0x7c1fd1=_0x53ad40>Math['abs'](_0x7c1fd1)?0.5*this['hillRectContainerSize']['height']/_0x53ad40:0.5*this['hillRectContainerSize']['height']/Math['abs'](_0x7c1fd1);
this['hillPoints']=[];
for(var _0x3a6962=0x0,_0x53ad40=this['hillRectContainerPos']['x'],_0x2bd73d=this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height'],_0x5aa9c9=0x0;
_0x5aa9c9<this['trackSegmentYs']['length'];
_0x5aa9c9++){
_0xf1b2ad=this['trackSegmentYs'][_0x5aa9c9];
for(_0x275e34=0x0;
_0x275e34<_0xf1b2ad['length'];
_0x275e34++)_0x6ba59b=-_0xf1b2ad[_0x275e34],this['hillPoints']['push']({
'x':_0x53ad40+_0x3a6962*_0x4c1e59,'y':_0x2bd73d+_0x7c1fd1*_0x6ba59b
}),_0x3a6962++;

}
}
}
},'toInt':function(_0x277171,_0x318601){
if(null!==_0x277171){
var _0x5eb1b7=parseInt(_0x277171,0xa);
if(!isNaN(_0x5eb1b7))return _0x5eb1b7;

}return this['toInt'](_0x318601,0x0);

},'easeIn':function(_0x17c2f2,_0x3b0947,_0x2e7d3e){
return _0x17c2f2+(_0x3b0947-_0x17c2f2)*Math['pow'](_0x2e7d3e,0x2);

},'easeOut':function(_0xb925a0,_0x4e77b5,_0x518284){
return _0xb925a0+(_0x4e77b5-_0xb925a0)*(0x1-Math['pow'](0x1-_0x518284,0x2));

},'easeInOut':function(_0x42d69b,_0x5d46b9,_0x5dfccf){
return _0x42d69b+(_0x5d46b9-_0x42d69b)*(-Math['cos'](_0x5dfccf*Math['PI'])/0x2+0.5);

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.track-creator')['requires']('impact.image','game.entities.controllers.track-creator-controller','game.entities.pointer')['defines'](function(){
TrackCreator={
'entities':[{
'type':'EntityTrackCreatorController','x':0x29c,'y':0xe0
},{
'type':'EntityPointer','x':0x218,'y':0xc8
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.patches.fps-limit-patch','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.io.steering-wheel','plugins.data.vector','plugins.data.color-rgb','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.transitions.grid','game.data.level-data','game.utilities.name-and-avatar','game.levels.opening','game.levels.title','game.levels.difficulty-select','game.levels.game','game.levels.track-creator')['defines'](function(){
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
'name':'MJS-Rally-Champion','version':'1.0.0','frameworkVersion':'1.0.17','sessionData':{

},'io':null,'paused':![],'tweens':null,'firstLoad':!![],'entitiesZIndex':{
'Controller':0x0,'Game':0x64,'UI':0x12c,'Popup':0x190,'Tutorial':0x1f4,'Debug':0x258
},'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),this['finalize'](),ig['input']['bind'](ig['KEY']['LEFT_ARROW'],'left'),ig['input']['bind'](ig['KEY']['RIGHT_ARROW'],'right'),ig['input']['bind'](ig['KEY']['A'],'left'),ig['input']['bind'](ig['KEY']['D'],'right'),this['transitionGrid']=new Grid(),this['gameEnded']=![],this['trackCount']=0x1,this['initGameData'](),this['nameAndAvatar']=new NameAndAvatar(),ig['system']['halfWidth']=ig['system']['width']*0.5|0x0,ig['system']['halfHeight']=ig['system']['height']*0.5|0x0,ig['steeringWheel']=new ig['SteeringWheelInput'](),ig['steeringWheel']['start']();

},'initGameData':function(){
this['levelData']=new LevelData();

},'initData':function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'levelScoreData':{

}
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x47d6a4=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x47d6a4,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x47d6a4);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x1f47b8){
console['log'](_0x1f47b8);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats'](),this['director']=new ig['Director'](this,[LevelOpening,LevelTitle,LevelDifficultySelect,LevelGame]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x218c52){
console['log'](_0x218c52),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

}else this['director']['loadLevel'](this['director']['currentLevel']);
(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled'])&&this['spawnEntity'](EntityPointerSelector,0x32,0x32),ig['soundHandler']['bgmPlayer']['volume'](ig['game']['load']('music')),ig['soundHandler']['sfxPlayer']['volume'](ig['game']['load']('sound'));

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

},'showOverlay':function(_0x3ef1a8){
for(i=0x0;
i<_0x3ef1a8['length'];
i++){
if($('#'+_0x3ef1a8[i]))$('#'+_0x3ef1a8[i])['show']();
if(document['getElementById'](_0x3ef1a8[i]))document['getElementById'](_0x3ef1a8[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x45e15e){
for(i=0x0;
i<_0x45e15e['length'];
i++){
if($('#'+_0x45e15e[i]))$('#'+_0x45e15e[i])['hide']();
if(document['getElementById'](_0x45e15e[i]))document['getElementById'](_0x45e15e[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['fpsCount'](),this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x47e183=0x0;
_0x47e183<this['entities']['length'];
_0x47e183++){
this['entities'][_0x47e183]['ignorePause']&&this['entities'][_0x47e183]['update']();

}
},'checkWhilePaused':function(){
var _0x57a651={

};
for(var _0x5908bf=0x0;
_0x5908bf<this['entities']['length'];
_0x5908bf++){
var _0x5672e3=this['entities'][_0x5908bf];
if(_0x5672e3['ignorePause']){
if(_0x5672e3['type']==ig['Entity']['TYPE']['NONE']&&_0x5672e3['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x5672e3['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x54351d={

},_0x51ca25=Math['floor'](_0x5672e3['pos']['x']/this['cellSize']),_0x5922af=Math['floor'](_0x5672e3['pos']['y']/this['cellSize']),_0x5d42ba=Math['floor']((_0x5672e3['pos']['x']+_0x5672e3['size']['x'])/this['cellSize'])+0x1,_0x4e3710=Math['floor']((_0x5672e3['pos']['y']+_0x5672e3['size']['y'])/this['cellSize'])+0x1;
for(var _0x356ab4=_0x51ca25;
_0x356ab4<_0x5d42ba;
_0x356ab4++){
for(var _0x5516d4=_0x5922af;
_0x5516d4<_0x4e3710;
_0x5516d4++){
if(!_0x57a651[_0x356ab4])_0x57a651[_0x356ab4]={

},_0x57a651[_0x356ab4][_0x5516d4]=[_0x5672e3];
else{
if(!_0x57a651[_0x356ab4][_0x5516d4])_0x57a651[_0x356ab4][_0x5516d4]=[_0x5672e3];
else{
var _0x542d4c=_0x57a651[_0x356ab4][_0x5516d4];
for(var _0x5a9b71=0x0;
_0x5a9b71<_0x542d4c['length'];
_0x5a9b71++){
_0x5672e3['touches'](_0x542d4c[_0x5a9b71])&&!_0x54351d[_0x542d4c[_0x5a9b71]['id']]&&(_0x54351d[_0x542d4c[_0x5a9b71]['id']]=!![],ig['Entity']['checkPair'](_0x5672e3,_0x542d4c[_0x5a9b71]));

}_0x542d4c['push'](_0x5672e3);

}
}
}
}
}
}
},'draw':function(){
this['parent'](),this['dctf']();

},'fpsDraw':function(){
ig['system']['context']['save'](),ig['system']['context']['textAlign']='right',ig['system']['context']['font']='20px\x20noir-pro-bold',ig['system']['context']['fillStyle']='#00ff00',ig['system']['context']['fillText'](ig['game']['fps'],ig['system']['width']-0x32,0x32),ig['system']['context']['restore']();

},'dctf':function(){
_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['__$']+_['$___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x423417,_0x1351b7,_0x603b0){
var _0x4cec82=_0x423417['canvas'];
_0x423417['clearRect'](0x0,0x0,_0x1351b7,_0x603b0),_0x4cec82['style']['display']='none',_0x4cec82['offsetHeight'],_0x4cec82['style']['display']='inherit';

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
},'debugCL':function(_0xbb5195){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0xbb5195)):(this['debug']['length']<0x32?this['debug']['push'](_0xbb5195):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0xbb5195)),this['debugLine']++),console['log'](_0xbb5195);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

}
}),ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x4524a8=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x4524a8,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x4524a8,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
