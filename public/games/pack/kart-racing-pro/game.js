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
},'Game':{
'Ready':'READY!','Set':'SET!','Go':'GO!','Meters':'%im','LowFuel':'LOW\x20FUEL','FuelEmpty':'FUEL\x20EMPTY'
},'Results':{
'GameOver':'GAME\x20OVER','Score':'SCORE','Best':'BEST'
},'RewardedVideo':{
'MoreFuel':'MORE\x20FUEL?','Yes':'YES','No':'NO','Successful':'Reward\x20successful!','NotAvailable':'Reward\x20is\x20not\x20available,\x20please\x20try\x20again\x20later'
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
'Enabled':!0x1
},'Versioning':{
'Version':'1.0.0','Build':'4','DisplayLog':!0x0,'DrawVersion':!0x0,'FontSize':'16px','FontFamily':'Arial','FillStyle':'#000000'
},'RewardedVideo':{
'Enabled':!0x0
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
var _0x3bf61=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x1860c8=_0x3bf61['MobileAdInGamePreroll'],_0x30726d=_0x1860c8+_0x3bf61['MobileAdInGamePreroll2'],_0x3bf61=_0x30726d+_0x3bf61['MobileAdInGamePreroll3'],_0x37145a=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x37145a),_0x37145a<=_0x1860c8?this['selectedOverlayName']='MobileAdInGamePreroll':_0x37145a<=_0x30726d?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x37145a<=_0x3bf61&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x17b930){
var _0x47a8ff=_0x17b930,_0x2e2d2b=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x47a8ff+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x47a8ff--,0x0>_0x47a8ff&&(clearInterval(_0x2e2d2b),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x20870f=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x4b88ba=_0x20870f['MobileAdInGameHeader'],_0x4b5f6c=_0x4b88ba+_0x20870f['MobileAdInGameHeader2'],_0x20870f=_0x4b5f6c+_0x20870f['MobileAdInGameHeader3'],_0x4a5901=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4a5901),_0x4a5901<=_0x4b88ba?this['selectedOverlayName']='MobileAdInGameHeader':_0x4a5901<=_0x4b5f6c?this['selectedOverlayName']='MobileAdInGameHeader2':_0x4a5901<=_0x20870f&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x16df17){
var _0x4cd284=setInterval(function(){
_0x16df17--,0x0>_0x16df17&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x4cd284));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x3f7b75=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x27f652=_0x3f7b75['MobileAdInGameFooter'],_0x226a65=_0x27f652+_0x3f7b75['MobileAdInGameFooter2'],_0x3f7b75=_0x226a65+_0x3f7b75['MobileAdInGameFooter3'],_0x5b0666=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x5b0666),_0x5b0666<=_0x27f652?this['selectedOverlayName']='MobileAdInGameFooter':_0x5b0666<=_0x226a65?this['selectedOverlayName']='MobileAdInGameFooter2':_0x5b0666<=_0x3f7b75&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x156b93){
var _0x4803c1=setInterval(function(){
_0x156b93--,0x0>_0x156b93&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x4803c1));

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
var _0x66f061=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x247452=_0x66f061['MobileAdInGameEnd'],_0xbec4ae=_0x247452+_0x66f061['MobileAdInGameEnd2'],_0x66f061=_0xbec4ae+_0x66f061['MobileAdInGameEnd3'],_0x241d1e=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x241d1e),_0x241d1e<=_0x247452?this['selectedOverlayName']='MobileAdInGameEnd':_0x241d1e<=_0xbec4ae?this['selectedOverlayName']='MobileAdInGameEnd2':_0x241d1e<=_0x66f061&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x41bb99){
var _0x341b0c=_0x41bb99,_0x34bd9a=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x341b0c+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x341b0c--,0x0>_0x341b0c&&(clearInterval(_0x34bd9a),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x301bb6,_0x5be47e){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x301bb6['document']?_0x5be47e(_0x301bb6,!0x0):function(_0x46f57e){
if(!_0x46f57e['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x5be47e(_0x46f57e);

}:_0x5be47e(_0x301bb6);

}('undefined'!=typeof window?window:this,function(_0x84dc0d,_0x582668){
function _0x1099d9(_0x2e409a,_0x9061a0){
_0x9061a0=_0x9061a0||_0x5db6e3;
var _0x5d92c1=_0x9061a0['createElement']('script');
_0x5d92c1['text']=_0x2e409a,_0x9061a0['head']['appendChild'](_0x5d92c1)['parentNode']['removeChild'](_0x5d92c1);

}function _0x2040e5(_0x2bd040){
var _0x452e40=!!_0x2bd040&&'length'in _0x2bd040&&_0x2bd040['length'],_0x1e4146=_0x1e4b6b['type'](_0x2bd040);
return'function'!==_0x1e4146&&!_0x1e4b6b['isWindow'](_0x2bd040)&&('array'===_0x1e4146||0x0===_0x452e40||'number'==typeof _0x452e40&&0x0<_0x452e40&&_0x452e40-0x1 in _0x2bd040);

}function _0x5ef0da(_0x283104,_0xc40091){
return _0x283104['nodeName']&&_0x283104['nodeName']['toLowerCase']()===_0xc40091['toLowerCase']();

}function _0x33b14b(_0x4f8fc2,_0x2f1442,_0xd43e3e){
return _0x1e4b6b['isFunction'](_0x2f1442)?_0x1e4b6b['grep'](_0x4f8fc2,function(_0x26412c,_0x236ed3){
return!!_0x2f1442['call'](_0x26412c,_0x236ed3,_0x26412c)!==_0xd43e3e;

}):_0x2f1442['nodeType']?_0x1e4b6b['grep'](_0x4f8fc2,function(_0x3c1aba){
return _0x3c1aba===_0x2f1442!==_0xd43e3e;

}):'string'!=typeof _0x2f1442?_0x1e4b6b['grep'](_0x4f8fc2,function(_0x28436d){
return-0x1<_0x474246['call'](_0x2f1442,_0x28436d)!==_0xd43e3e;

}):_0x326f60['test'](_0x2f1442)?_0x1e4b6b['filter'](_0x2f1442,_0x4f8fc2,_0xd43e3e):(_0x2f1442=_0x1e4b6b['filter'](_0x2f1442,_0x4f8fc2),_0x1e4b6b['grep'](_0x4f8fc2,function(_0x2fb018){
return-0x1<_0x474246['call'](_0x2f1442,_0x2fb018)!==_0xd43e3e&&0x1===_0x2fb018['nodeType'];

}));

}function _0x1245bb(_0x3567ee,_0x50eb61){
for(;
(_0x3567ee=_0x3567ee[_0x50eb61])&&0x1!==_0x3567ee['nodeType'];
);
return _0x3567ee;

}function _0x13fccf(_0x100fcd){
return _0x100fcd;

}function _0x2e65eb(_0x41b975){
throw _0x41b975;

}function _0x30ffee(_0x1403b1,_0x1f8421,_0x54e0bc,_0x5ab5fa){
var _0x37a18b;
try{
_0x1403b1&&_0x1e4b6b['isFunction'](_0x37a18b=_0x1403b1['promise'])?_0x37a18b['call'](_0x1403b1)['done'](_0x1f8421)['fail'](_0x54e0bc):_0x1403b1&&_0x1e4b6b['isFunction'](_0x37a18b=_0x1403b1['then'])?_0x37a18b['call'](_0x1403b1,_0x1f8421,_0x54e0bc):_0x1f8421['apply'](void 0x0,[_0x1403b1]['slice'](_0x5ab5fa));

}catch(_0xa30141){
_0x54e0bc['apply'](void 0x0,[_0xa30141]);

}
}function _0x40c33c(){
_0x5db6e3['removeEventListener']('DOMContentLoaded',_0x40c33c),_0x84dc0d['removeEventListener']('load',_0x40c33c),_0x1e4b6b['ready']();

}function _0x33f7e1(){
this['expando']=_0x1e4b6b['expando']+_0x33f7e1['uid']++;

}function _0x56f42c(_0x18c33e,_0x30f08a,_0x5e0def){
var _0x2ec824;
if(void 0x0===_0x5e0def&&0x1===_0x18c33e['nodeType']){
if(_0x2ec824='data-'+_0x30f08a['replace'](_0x2f523e,'-$&')['toLowerCase'](),_0x5e0def=_0x18c33e['getAttribute'](_0x2ec824),'string'==typeof _0x5e0def){
try{
_0x5e0def='true'===_0x5e0def||'false'!==_0x5e0def&&('null'===_0x5e0def?null:_0x5e0def===+_0x5e0def+''?+_0x5e0def:_0x569ed1['test'](_0x5e0def)?JSON['parse'](_0x5e0def):_0x5e0def);

}catch(_0x5a5449){

}_0x263dd8['set'](_0x18c33e,_0x30f08a,_0x5e0def);

}else _0x5e0def=void 0x0;

}return _0x5e0def;

}function _0x2995b8(_0x10168f,_0x3b286d,_0x1435a4,_0x12806a){
var _0x5e16ab,_0x1cc245=0x1,_0x193daa=0x14,_0x15946f=_0x12806a?function(){
return _0x12806a['cur']();

}:function(){
return _0x1e4b6b['css'](_0x10168f,_0x3b286d,'');

},_0x4431a2=_0x15946f(),_0x2d482b=_0x1435a4&&_0x1435a4[0x3]||(_0x1e4b6b['cssNumber'][_0x3b286d]?'':'px'),_0x34a852=(_0x1e4b6b['cssNumber'][_0x3b286d]||'px'!==_0x2d482b&&+_0x4431a2)&&_0x24a859['exec'](_0x1e4b6b['css'](_0x10168f,_0x3b286d));
if(_0x34a852&&_0x34a852[0x3]!==_0x2d482b){
_0x2d482b=_0x2d482b||_0x34a852[0x3],_0x1435a4=_0x1435a4||[],_0x34a852=+_0x4431a2||0x1;
do _0x1cc245=_0x1cc245||'.5',_0x34a852/=_0x1cc245,_0x1e4b6b['style'](_0x10168f,_0x3b286d,_0x34a852+_0x2d482b);
while(_0x1cc245!==(_0x1cc245=_0x15946f()/_0x4431a2)&&0x1!==_0x1cc245&&--_0x193daa);

}return _0x1435a4&&(_0x34a852=+_0x34a852||+_0x4431a2||0x0,_0x5e16ab=_0x1435a4[0x1]?_0x34a852+(_0x1435a4[0x1]+0x1)*_0x1435a4[0x2]:+_0x1435a4[0x2],_0x12806a&&(_0x12806a['unit']=_0x2d482b,_0x12806a['start']=_0x34a852,_0x12806a['end']=_0x5e16ab)),_0x5e16ab;

}function _0x34f0ea(_0xa552c6,_0x43d67b){
for(var _0x5a6411,_0xe8fdb2,_0x1c5f6a=[],_0x25f326=0x0,_0x3e3bc7=_0xa552c6['length'];
_0x25f326<_0x3e3bc7;
_0x25f326++)if(_0xe8fdb2=_0xa552c6[_0x25f326],_0xe8fdb2['style']){
if(_0x5a6411=_0xe8fdb2['style']['display'],_0x43d67b){
if('none'===_0x5a6411&&(_0x1c5f6a[_0x25f326]=_0x3db7e7['get'](_0xe8fdb2,'display')||null,_0x1c5f6a[_0x25f326]||(_0xe8fdb2['style']['display']='')),''===_0xe8fdb2['style']['display']&&_0x2b4d13(_0xe8fdb2)){
_0x5a6411=_0x1c5f6a;
var _0x49f752=_0x25f326,_0x1dfb51,_0x30331f=void 0x0;
_0x1dfb51=_0xe8fdb2['ownerDocument'];
var _0x56d0a9=_0xe8fdb2['nodeName'];
_0x1dfb51=(_0xe8fdb2=_0x145b9a[_0x56d0a9])?_0xe8fdb2:(_0x30331f=_0x1dfb51['body']['appendChild'](_0x1dfb51['createElement'](_0x56d0a9)),_0xe8fdb2=_0x1e4b6b['css'](_0x30331f,'display'),_0x30331f['parentNode']['removeChild'](_0x30331f),'none'===_0xe8fdb2&&(_0xe8fdb2='block'),_0x145b9a[_0x56d0a9]=_0xe8fdb2,_0xe8fdb2),_0x5a6411[_0x49f752]=_0x1dfb51;

}
}else'none'!==_0x5a6411&&(_0x1c5f6a[_0x25f326]='none',_0x3db7e7['set'](_0xe8fdb2,'display',_0x5a6411));

}for(_0x25f326=0x0;
_0x25f326<_0x3e3bc7;
_0x25f326++)null!=_0x1c5f6a[_0x25f326]&&(_0xa552c6[_0x25f326]['style']['display']=_0x1c5f6a[_0x25f326]);
return _0xa552c6;

}function _0x597d92(_0x3df6ca,_0x2b5097){
var _0x265872;
return _0x265872='undefined'!=typeof _0x3df6ca['getElementsByTagName']?_0x3df6ca['getElementsByTagName'](_0x2b5097||'*'):'undefined'!=typeof _0x3df6ca['querySelectorAll']?_0x3df6ca['querySelectorAll'](_0x2b5097||'*'):[],void 0x0===_0x2b5097||_0x2b5097&&_0x5ef0da(_0x3df6ca,_0x2b5097)?_0x1e4b6b['merge']([_0x3df6ca],_0x265872):_0x265872;

}function _0x32a0da(_0x1b1178,_0x37bcba){
for(var _0x457c2e=0x0,_0xdfbc0b=_0x1b1178['length'];
_0x457c2e<_0xdfbc0b;
_0x457c2e++)_0x3db7e7['set'](_0x1b1178[_0x457c2e],'globalEval',!_0x37bcba||_0x3db7e7['get'](_0x37bcba[_0x457c2e],'globalEval'));

}function _0x5334a5(_0x4a5cab,_0x29cea5,_0x10c719,_0x1f99a4,_0x494d42){
for(var _0x1ad846,_0x186db3,_0x377126,_0x4118f2,_0x13cc4a=_0x29cea5['createDocumentFragment'](),_0x43896f=[],_0xa1bbbc=0x0,_0x203e51=_0x4a5cab['length'];
_0xa1bbbc<_0x203e51;
_0xa1bbbc++)if(_0x1ad846=_0x4a5cab[_0xa1bbbc],_0x1ad846||0x0===_0x1ad846){
if('object'===_0x1e4b6b['type'](_0x1ad846))_0x1e4b6b['merge'](_0x43896f,_0x1ad846['nodeType']?[_0x1ad846]:_0x1ad846);
else{
if(_0x23bc3f['test'](_0x1ad846)){
_0x186db3=_0x186db3||_0x13cc4a['appendChild'](_0x29cea5['createElement']('div')),_0x377126=(_0x455b79['exec'](_0x1ad846)||['',''])[0x1]['toLowerCase'](),_0x377126=_0x42c5a4[_0x377126]||_0x42c5a4['_default'],_0x186db3['innerHTML']=_0x377126[0x1]+_0x1e4b6b['htmlPrefilter'](_0x1ad846)+_0x377126[0x2];
for(_0x377126=_0x377126[0x0];
_0x377126--;
)_0x186db3=_0x186db3['lastChild'];
_0x1e4b6b['merge'](_0x43896f,_0x186db3['childNodes']),_0x186db3=_0x13cc4a['firstChild'],_0x186db3['textContent']='';

}else _0x43896f['push'](_0x29cea5['createTextNode'](_0x1ad846));

}
}_0x13cc4a['textContent']='';
for(_0xa1bbbc=0x0;
_0x1ad846=_0x43896f[_0xa1bbbc++];
)if(_0x1f99a4&&-0x1<_0x1e4b6b['inArray'](_0x1ad846,_0x1f99a4))_0x494d42&&_0x494d42['push'](_0x1ad846);
else{
if(_0x4118f2=_0x1e4b6b['contains'](_0x1ad846['ownerDocument'],_0x1ad846),_0x186db3=_0x597d92(_0x13cc4a['appendChild'](_0x1ad846),'script'),_0x4118f2&&_0x32a0da(_0x186db3),_0x10c719){
for(_0x377126=0x0;
_0x1ad846=_0x186db3[_0x377126++];
)_0x35bc3d['test'](_0x1ad846['type']||'')&&_0x10c719['push'](_0x1ad846);

}
}return _0x13cc4a;

}function _0x546d12(){
return!0x0;

}function _0x480e4c(){
return!0x1;

}function _0x4abea5(){
try{
return _0x5db6e3['activeElement'];

}catch(_0x489589){

}
}function _0x43974a(_0x21d747,_0x442874,_0x103d04,_0x3468dd,_0x102b2a,_0x1435d4){
var _0x5dd183,_0x9f9c46;
if('object'==typeof _0x442874){
'string'!=typeof _0x103d04&&(_0x3468dd=_0x3468dd||_0x103d04,_0x103d04=void 0x0);
for(_0x9f9c46 in _0x442874)_0x43974a(_0x21d747,_0x9f9c46,_0x103d04,_0x3468dd,_0x442874[_0x9f9c46],_0x1435d4);
return _0x21d747;

}if(null==_0x3468dd&&null==_0x102b2a?(_0x102b2a=_0x103d04,_0x3468dd=_0x103d04=void 0x0):null==_0x102b2a&&('string'==typeof _0x103d04?(_0x102b2a=_0x3468dd,_0x3468dd=void 0x0):(_0x102b2a=_0x3468dd,_0x3468dd=_0x103d04,_0x103d04=void 0x0)),!0x1===_0x102b2a)_0x102b2a=_0x480e4c;
else{
if(!_0x102b2a)return _0x21d747;

}return 0x1===_0x1435d4&&(_0x5dd183=_0x102b2a,_0x102b2a=function(_0x58cd3b){
return _0x1e4b6b()['off'](_0x58cd3b),_0x5dd183['apply'](this,arguments);

},_0x102b2a['guid']=_0x5dd183['guid']||(_0x5dd183['guid']=_0x1e4b6b['guid']++)),_0x21d747['each'](function(){
_0x1e4b6b['event']['add'](this,_0x442874,_0x102b2a,_0x3468dd,_0x103d04);

});

}function _0x5ceee0(_0x2bc74b,_0xbfe188){
return _0x5ef0da(_0x2bc74b,'table')&&_0x5ef0da(0xb!==_0xbfe188['nodeType']?_0xbfe188:_0xbfe188['firstChild'],'tr')?_0x1e4b6b('>tbody',_0x2bc74b)[0x0]||_0x2bc74b:_0x2bc74b;

}function _0x10d74d(_0x2384ee){
return _0x2384ee['type']=(null!==_0x2384ee['getAttribute']('type'))+'/'+_0x2384ee['type'],_0x2384ee;

}function _0x160767(_0x23638a){
var _0x36caca=_0x8277d0['exec'](_0x23638a['type']);
return _0x36caca?_0x23638a['type']=_0x36caca[0x1]:_0x23638a['removeAttribute']('type'),_0x23638a;

}function _0x47702c(_0x4d875d,_0x346be1){
var _0x11ac58,_0xe6fbd2,_0x5a5ec1,_0x4b4b44,_0x1d260f,_0x17e306;
if(0x1===_0x346be1['nodeType']){
if(_0x3db7e7['hasData'](_0x4d875d)&&(_0x11ac58=_0x3db7e7['access'](_0x4d875d),_0xe6fbd2=_0x3db7e7['set'](_0x346be1,_0x11ac58),_0x17e306=_0x11ac58['events']))for(_0x5a5ec1 in(delete _0xe6fbd2['handle'],_0xe6fbd2['events']={

},_0x17e306)){
_0x11ac58=0x0;
for(_0xe6fbd2=_0x17e306[_0x5a5ec1]['length'];
_0x11ac58<_0xe6fbd2;
_0x11ac58++)_0x1e4b6b['event']['add'](_0x346be1,_0x5a5ec1,_0x17e306[_0x5a5ec1][_0x11ac58]);

}_0x263dd8['hasData'](_0x4d875d)&&(_0x4b4b44=_0x263dd8['access'](_0x4d875d),_0x1d260f=_0x1e4b6b['extend']({

},_0x4b4b44),_0x263dd8['set'](_0x346be1,_0x1d260f));

}
}function _0x5ddf9f(_0x298c60,_0x50d4aa,_0x45feca,_0x23f202){
_0x50d4aa=_0x272def['apply']([],_0x50d4aa);
var _0x3bb61d,_0x127f2f,_0x518c67,_0x1fe3ce,_0x320487=0x0,_0x3fc080=_0x298c60['length'],_0x210581=_0x3fc080-0x1,_0x1364c1=_0x50d4aa[0x0],_0x59af9b=_0x1e4b6b['isFunction'](_0x1364c1);
if(_0x59af9b||0x1<_0x3fc080&&'string'==typeof _0x1364c1&&!_0x27e5d7['checkClone']&&_0x4fdeb2['test'](_0x1364c1))return _0x298c60['each'](function(_0x20c289){
var _0x2351cf=_0x298c60['eq'](_0x20c289);
_0x59af9b&&(_0x50d4aa[0x0]=_0x1364c1['call'](this,_0x20c289,_0x2351cf['html']())),_0x5ddf9f(_0x2351cf,_0x50d4aa,_0x45feca,_0x23f202);

});
if(_0x3fc080&&(_0x3bb61d=_0x5334a5(_0x50d4aa,_0x298c60[0x0]['ownerDocument'],!0x1,_0x298c60,_0x23f202),_0x127f2f=_0x3bb61d['firstChild'],0x1===_0x3bb61d['childNodes']['length']&&(_0x3bb61d=_0x127f2f),_0x127f2f||_0x23f202)){
_0x127f2f=_0x1e4b6b['map'](_0x597d92(_0x3bb61d,'script'),_0x10d74d);
for(_0x518c67=_0x127f2f['length'];
_0x320487<_0x3fc080;
_0x320487++)_0x1fe3ce=_0x3bb61d,_0x320487!==_0x210581&&(_0x1fe3ce=_0x1e4b6b['clone'](_0x1fe3ce,!0x0,!0x0),_0x518c67&&_0x1e4b6b['merge'](_0x127f2f,_0x597d92(_0x1fe3ce,'script'))),_0x45feca['call'](_0x298c60[_0x320487],_0x1fe3ce,_0x320487);
if(_0x518c67){
_0x3bb61d=_0x127f2f[_0x127f2f['length']-0x1]['ownerDocument'],_0x1e4b6b['map'](_0x127f2f,_0x160767);
for(_0x320487=0x0;
_0x320487<_0x518c67;
_0x320487++)_0x1fe3ce=_0x127f2f[_0x320487],_0x35bc3d['test'](_0x1fe3ce['type']||'')&&!_0x3db7e7['access'](_0x1fe3ce,'globalEval')&&_0x1e4b6b['contains'](_0x3bb61d,_0x1fe3ce)&&(_0x1fe3ce['src']?_0x1e4b6b['_evalUrl']&&_0x1e4b6b['_evalUrl'](_0x1fe3ce['src']):_0x1099d9(_0x1fe3ce['textContent']['replace'](_0x47e74e,''),_0x3bb61d));

}
}return _0x298c60;

}function _0x1c75c8(_0x52cd61,_0x2d6e0a,_0x47b02e){
for(var _0x304ea3=_0x2d6e0a?_0x1e4b6b['filter'](_0x2d6e0a,_0x52cd61):_0x52cd61,_0x2049b2=0x0;
null!=(_0x2d6e0a=_0x304ea3[_0x2049b2]);
_0x2049b2++)_0x47b02e||0x1!==_0x2d6e0a['nodeType']||_0x1e4b6b['cleanData'](_0x597d92(_0x2d6e0a)),_0x2d6e0a['parentNode']&&(_0x47b02e&&_0x1e4b6b['contains'](_0x2d6e0a['ownerDocument'],_0x2d6e0a)&&_0x32a0da(_0x597d92(_0x2d6e0a,'script')),_0x2d6e0a['parentNode']['removeChild'](_0x2d6e0a));
return _0x52cd61;

}function _0x46923c(_0x373d60,_0x9ff5a5,_0x4211dc){
var _0x307a9a,_0x8ae434,_0x23c2b7,_0x2aa58b,_0x414b22=_0x373d60['style'];
return _0x4211dc=_0x4211dc||_0x166dcb(_0x373d60),_0x4211dc&&(_0x2aa58b=_0x4211dc['getPropertyValue'](_0x9ff5a5)||_0x4211dc[_0x9ff5a5],''!==_0x2aa58b||_0x1e4b6b['contains'](_0x373d60['ownerDocument'],_0x373d60)||(_0x2aa58b=_0x1e4b6b['style'](_0x373d60,_0x9ff5a5)),!_0x27e5d7['pixelMarginRight']()&&_0x5028e8['test'](_0x2aa58b)&&_0x39583b['test'](_0x9ff5a5)&&(_0x307a9a=_0x414b22['width'],_0x8ae434=_0x414b22['minWidth'],_0x23c2b7=_0x414b22['maxWidth'],_0x414b22['minWidth']=_0x414b22['maxWidth']=_0x414b22['width']=_0x2aa58b,_0x2aa58b=_0x4211dc['width'],_0x414b22['width']=_0x307a9a,_0x414b22['minWidth']=_0x8ae434,_0x414b22['maxWidth']=_0x23c2b7)),void 0x0!==_0x2aa58b?_0x2aa58b+'':_0x2aa58b;

}function _0x1203cd(_0x17ceef,_0x58cf4a){
return{
'get':function(){
return _0x17ceef()?void delete this['get']:(this['get']=_0x58cf4a)['apply'](this,arguments);

}
};

}function _0x29cd40(_0x7ae049){
var _0x27450c=_0x1e4b6b['cssProps'][_0x7ae049];
if(!_0x27450c){
var _0x27450c=_0x1e4b6b['cssProps'],_0x514f70;
_0x30ff73:if(_0x514f70=_0x7ae049,!(_0x514f70 in _0x2e014f)){
for(var _0x3612dd=_0x514f70[0x0]['toUpperCase']()+_0x514f70['slice'](0x1),_0x5daca2=_0x50d58d['length'];
_0x5daca2--;
)if(_0x514f70=_0x50d58d[_0x5daca2]+_0x3612dd,_0x514f70 in _0x2e014f)break _0x30ff73;
_0x514f70=void 0x0;

}_0x27450c=_0x27450c[_0x7ae049]=_0x514f70||_0x7ae049;

}return _0x27450c;

}function _0x3df967(_0x4c0dea,_0x4b7608,_0x5118e8){
return(_0x4c0dea=_0x24a859['exec'](_0x4b7608))?Math['max'](0x0,_0x4c0dea[0x2]-(_0x5118e8||0x0))+(_0x4c0dea[0x3]||'px'):_0x4b7608;

}function _0x20883d(_0x7d889b,_0x6126cb,_0x55cd65,_0x495b9a,_0x517612){
var _0x192c19=0x0;
for(_0x6126cb=_0x55cd65===(_0x495b9a?'border':'content')?0x4:'width'===_0x6126cb?0x1:0x0;
0x4>_0x6126cb;
_0x6126cb+=0x2)'margin'===_0x55cd65&&(_0x192c19+=_0x1e4b6b['css'](_0x7d889b,_0x55cd65+_0x1dbaf7[_0x6126cb],!0x0,_0x517612)),_0x495b9a?('content'===_0x55cd65&&(_0x192c19-=_0x1e4b6b['css'](_0x7d889b,'padding'+_0x1dbaf7[_0x6126cb],!0x0,_0x517612)),'margin'!==_0x55cd65&&(_0x192c19-=_0x1e4b6b['css'](_0x7d889b,'border'+_0x1dbaf7[_0x6126cb]+'Width',!0x0,_0x517612))):(_0x192c19+=_0x1e4b6b['css'](_0x7d889b,'padding'+_0x1dbaf7[_0x6126cb],!0x0,_0x517612),'padding'!==_0x55cd65&&(_0x192c19+=_0x1e4b6b['css'](_0x7d889b,'border'+_0x1dbaf7[_0x6126cb]+'Width',!0x0,_0x517612)));
return _0x192c19;

}function _0x491d72(_0x1f75dd,_0x2256ba,_0x1eae80){
var _0x2cd3fa,_0x5a7a50=_0x166dcb(_0x1f75dd),_0x19fb3a=_0x46923c(_0x1f75dd,_0x2256ba,_0x5a7a50),_0x52411f='border-box'===_0x1e4b6b['css'](_0x1f75dd,'boxSizing',!0x1,_0x5a7a50);
return _0x5028e8['test'](_0x19fb3a)?_0x19fb3a:(_0x2cd3fa=_0x52411f&&(_0x27e5d7['boxSizingReliable']()||_0x19fb3a===_0x1f75dd['style'][_0x2256ba]),'auto'===_0x19fb3a&&(_0x19fb3a=_0x1f75dd['offset'+_0x2256ba[0x0]['toUpperCase']()+_0x2256ba['slice'](0x1)]),_0x19fb3a=parseFloat(_0x19fb3a)||0x0,_0x19fb3a+_0x20883d(_0x1f75dd,_0x2256ba,_0x1eae80||(_0x52411f?'border':'content'),_0x2cd3fa,_0x5a7a50)+'px');

}function _0x194b56(_0x44d550,_0x499943,_0x240db1,_0x52fc38,_0x4a6c62){
return new _0x194b56['prototype']['init'](_0x44d550,_0x499943,_0x240db1,_0x52fc38,_0x4a6c62);

}function _0x563601(){
_0x30afe2&&(!0x1===_0x5db6e3['hidden']&&_0x84dc0d['requestAnimationFrame']?_0x84dc0d['requestAnimationFrame'](_0x563601):_0x84dc0d['setTimeout'](_0x563601,_0x1e4b6b['fx']['interval']),_0x1e4b6b['fx']['tick']());

}function _0x6ebb1d(){
return _0x84dc0d['setTimeout'](function(){
_0x36db42=void 0x0;

}),_0x36db42=_0x1e4b6b['now']();

}function _0x441b0e(_0x51f550,_0x25485e){
var _0x52f3c7,_0x332aba=0x0,_0x2867a7={
'height':_0x51f550
};
for(_0x25485e=_0x25485e?0x1:0x0;
0x4>_0x332aba;
_0x332aba+=0x2-_0x25485e)_0x52f3c7=_0x1dbaf7[_0x332aba],_0x2867a7['margin'+_0x52f3c7]=_0x2867a7['padding'+_0x52f3c7]=_0x51f550;
return _0x25485e&&(_0x2867a7['opacity']=_0x2867a7['width']=_0x51f550),_0x2867a7;

}function _0x72c2e7(_0x8ae7e7,_0x5a3202,_0x2bf826){
for(var _0x32e2d0,_0x42967b=(_0x176b9f['tweeners'][_0x5a3202]||[])['concat'](_0x176b9f['tweeners']['*']),_0x4e1fed=0x0,_0x23c3e1=_0x42967b['length'];
_0x4e1fed<_0x23c3e1;
_0x4e1fed++)if(_0x32e2d0=_0x42967b[_0x4e1fed]['call'](_0x2bf826,_0x5a3202,_0x8ae7e7))return _0x32e2d0;

}function _0x176b9f(_0x469489,_0x58dc00,_0x455ecc){
var _0x5c8bcc,_0x26b86e,_0x7f0f63=0x0,_0x48ea8e=_0x176b9f['prefilters']['length'],_0x5ae58f=_0x1e4b6b['Deferred']()['always'](function(){
delete _0x103207['elem'];

}),_0x103207=function(){
if(_0x26b86e)return!0x1;
for(var _0x273a17=_0x36db42||_0x6ebb1d(),_0x273a17=Math['max'](0x0,_0x2d9d60['startTime']+_0x2d9d60['duration']-_0x273a17),_0x3d7a3b=0x1-(_0x273a17/_0x2d9d60['duration']||0x0),_0x4a62a5=0x0,_0xf511e2=_0x2d9d60['tweens']['length'];
_0x4a62a5<_0xf511e2;
_0x4a62a5++)_0x2d9d60['tweens'][_0x4a62a5]['run'](_0x3d7a3b);
return _0x5ae58f['notifyWith'](_0x469489,[_0x2d9d60,_0x3d7a3b,_0x273a17]),0x1>_0x3d7a3b&&_0xf511e2?_0x273a17:(_0xf511e2||_0x5ae58f['notifyWith'](_0x469489,[_0x2d9d60,0x1,0x0]),_0x5ae58f['resolveWith'](_0x469489,[_0x2d9d60]),!0x1);

},_0x2d9d60=_0x5ae58f['promise']({
'elem':_0x469489,'props':_0x1e4b6b['extend']({

},_0x58dc00),'opts':_0x1e4b6b['extend'](!0x0,{
'specialEasing':{

},'easing':_0x1e4b6b['easing']['_default']
},_0x455ecc),'originalProperties':_0x58dc00,'originalOptions':_0x455ecc,'startTime':_0x36db42||_0x6ebb1d(),'duration':_0x455ecc['duration'],'tweens':[],'createTween':function(_0x447ec6,_0x1a319c){
var _0x545147=_0x1e4b6b['Tween'](_0x469489,_0x2d9d60['opts'],_0x447ec6,_0x1a319c,_0x2d9d60['opts']['specialEasing'][_0x447ec6]||_0x2d9d60['opts']['easing']);
return _0x2d9d60['tweens']['push'](_0x545147),_0x545147;

},'stop':function(_0x3dc996){
var _0x4bfd1d=0x0,_0x35deeb=_0x3dc996?_0x2d9d60['tweens']['length']:0x0;
if(_0x26b86e)return this;
for(_0x26b86e=!0x0;
_0x4bfd1d<_0x35deeb;
_0x4bfd1d++)_0x2d9d60['tweens'][_0x4bfd1d]['run'](0x1);
return _0x3dc996?(_0x5ae58f['notifyWith'](_0x469489,[_0x2d9d60,0x1,0x0]),_0x5ae58f['resolveWith'](_0x469489,[_0x2d9d60,_0x3dc996])):_0x5ae58f['rejectWith'](_0x469489,[_0x2d9d60,_0x3dc996]),this;

}
});
_0x58dc00=_0x2d9d60['props'],_0x455ecc=_0x2d9d60['opts']['specialEasing'];
var _0x3e7e75,_0x4879d0,_0x580953,_0x3e05f8;
for(_0x5c8bcc in _0x58dc00)if(_0x3e7e75=_0x1e4b6b['camelCase'](_0x5c8bcc),_0x4879d0=_0x455ecc[_0x3e7e75],_0x580953=_0x58dc00[_0x5c8bcc],Array['isArray'](_0x580953)&&(_0x4879d0=_0x580953[0x1],_0x580953=_0x58dc00[_0x5c8bcc]=_0x580953[0x0]),_0x5c8bcc!==_0x3e7e75&&(_0x58dc00[_0x3e7e75]=_0x580953,delete _0x58dc00[_0x5c8bcc]),_0x3e05f8=_0x1e4b6b['cssHooks'][_0x3e7e75],_0x3e05f8&&'expand'in _0x3e05f8){
for(_0x5c8bcc in(_0x580953=_0x3e05f8['expand'](_0x580953),delete _0x58dc00[_0x3e7e75],_0x580953))_0x5c8bcc in _0x58dc00||(_0x58dc00[_0x5c8bcc]=_0x580953[_0x5c8bcc],_0x455ecc[_0x5c8bcc]=_0x4879d0);

}else _0x455ecc[_0x3e7e75]=_0x4879d0;
for(;
_0x7f0f63<_0x48ea8e;
_0x7f0f63++)if(_0x5c8bcc=_0x176b9f['prefilters'][_0x7f0f63]['call'](_0x2d9d60,_0x469489,_0x58dc00,_0x2d9d60['opts']))return _0x1e4b6b['isFunction'](_0x5c8bcc['stop'])&&(_0x1e4b6b['_queueHooks'](_0x2d9d60['elem'],_0x2d9d60['opts']['queue'])['stop']=_0x1e4b6b['proxy'](_0x5c8bcc['stop'],_0x5c8bcc)),_0x5c8bcc;
return _0x1e4b6b['map'](_0x58dc00,_0x72c2e7,_0x2d9d60),_0x1e4b6b['isFunction'](_0x2d9d60['opts']['start'])&&_0x2d9d60['opts']['start']['call'](_0x469489,_0x2d9d60),_0x2d9d60['progress'](_0x2d9d60['opts']['progress'])['done'](_0x2d9d60['opts']['done'],_0x2d9d60['opts']['complete'])['fail'](_0x2d9d60['opts']['fail'])['always'](_0x2d9d60['opts']['always']),_0x1e4b6b['fx']['timer'](_0x1e4b6b['extend'](_0x103207,{
'elem':_0x469489,'anim':_0x2d9d60,'queue':_0x2d9d60['opts']['queue']
})),_0x2d9d60;

}function _0x2e8662(_0xfa1458){
return(_0xfa1458['match'](_0xb6e2c1)||[])['join']('\x20');

}function _0x5c7e3b(_0x569ade){
return _0x569ade['getAttribute']&&_0x569ade['getAttribute']('class')||'';

}function _0x27c5d8(_0x6eaa94,_0x3422ab,_0x7deaa8,_0x3cb57f){
var _0x599262;
if(Array['isArray'](_0x3422ab))_0x1e4b6b['each'](_0x3422ab,function(_0x27a3fd,_0x35abc1){
_0x7deaa8||_0x82636d['test'](_0x6eaa94)?_0x3cb57f(_0x6eaa94,_0x35abc1):_0x27c5d8(_0x6eaa94+'['+('object'==typeof _0x35abc1&&null!=_0x35abc1?_0x27a3fd:'')+']',_0x35abc1,_0x7deaa8,_0x3cb57f);

});
else{
if(_0x7deaa8||'object'!==_0x1e4b6b['type'](_0x3422ab))_0x3cb57f(_0x6eaa94,_0x3422ab);
else{
for(_0x599262 in _0x3422ab)_0x27c5d8(_0x6eaa94+'['+_0x599262+']',_0x3422ab[_0x599262],_0x7deaa8,_0x3cb57f);

}
}
}function _0x3da35f(_0x369a11){
return function(_0x329d7a,_0xbce7a6){
'string'!=typeof _0x329d7a&&(_0xbce7a6=_0x329d7a,_0x329d7a='*');
var _0x37de96,_0x2917e8=0x0,_0x264e37=_0x329d7a['toLowerCase']()['match'](_0xb6e2c1)||[];
if(_0x1e4b6b['isFunction'](_0xbce7a6)){
for(;
_0x37de96=_0x264e37[_0x2917e8++];
)'+'===_0x37de96[0x0]?(_0x37de96=_0x37de96['slice'](0x1)||'*',(_0x369a11[_0x37de96]=_0x369a11[_0x37de96]||[])['unshift'](_0xbce7a6)):(_0x369a11[_0x37de96]=_0x369a11[_0x37de96]||[])['push'](_0xbce7a6);

}
};

}function _0x51ed69(_0x1d3e8d,_0x5e9f50,_0x81f596,_0x467d3e){
function _0x3e613d(_0x48e740){
var _0x2fe004;
return _0x3efcb8[_0x48e740]=!0x0,_0x1e4b6b['each'](_0x1d3e8d[_0x48e740]||[],function(_0x54737d,_0x56b1d3){
var _0x4c824b=_0x56b1d3(_0x5e9f50,_0x81f596,_0x467d3e);
return'string'!=typeof _0x4c824b||_0x2c40df||_0x3efcb8[_0x4c824b]?_0x2c40df?!(_0x2fe004=_0x4c824b):void 0x0:(_0x5e9f50['dataTypes']['unshift'](_0x4c824b),_0x3e613d(_0x4c824b),!0x1);

}),_0x2fe004;

}var _0x3efcb8={

},_0x2c40df=_0x1d3e8d===_0x10ddfc;
return _0x3e613d(_0x5e9f50['dataTypes'][0x0])||!_0x3efcb8['*']&&_0x3e613d('*');

}function _0x23f123(_0x5d9156,_0x523306){
var _0x4765dc,_0x3d5543,_0x2ab583=_0x1e4b6b['ajaxSettings']['flatOptions']||{

};
for(_0x4765dc in _0x523306)void 0x0!==_0x523306[_0x4765dc]&&((_0x2ab583[_0x4765dc]?_0x5d9156:_0x3d5543||(_0x3d5543={

}))[_0x4765dc]=_0x523306[_0x4765dc]);
return _0x3d5543&&_0x1e4b6b['extend'](!0x0,_0x5d9156,_0x3d5543),_0x5d9156;

}var _0x1c4716=[],_0x5db6e3=_0x84dc0d['document'],_0x33ac16=Object['getPrototypeOf'],_0x233a38=_0x1c4716['slice'],_0x272def=_0x1c4716['concat'],_0x47f136=_0x1c4716['push'],_0x474246=_0x1c4716['indexOf'],_0x1f69d3={

},_0x2d1114=_0x1f69d3['toString'],_0x528785=_0x1f69d3['hasOwnProperty'],_0x9adb25=_0x528785['toString'],_0x4d829b=_0x9adb25['call'](Object),_0x27e5d7={

},_0x1e4b6b=function(_0x35e053,_0x34a3c8){
return new _0x1e4b6b['fn']['init'](_0x35e053,_0x34a3c8);

},_0x1b1074=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x127601=/^-ms-/,_0x502a8f=/-([a-z])/g,_0x3f56e8=function(_0xb2083,_0x375524){
return _0x375524['toUpperCase']();

};
_0x1e4b6b['fn']=_0x1e4b6b['prototype']={
'jquery':'3.2.1','constructor':_0x1e4b6b,'length':0x0,'toArray':function(){
return _0x233a38['call'](this);

},'get':function(_0x69f530){
return null==_0x69f530?_0x233a38['call'](this):0x0>_0x69f530?this[_0x69f530+this['length']]:this[_0x69f530];

},'pushStack':function(_0x349e28){
return _0x349e28=_0x1e4b6b['merge'](this['constructor'](),_0x349e28),(_0x349e28['prevObject']=this,_0x349e28);

},'each':function(_0x43cc48){
return _0x1e4b6b['each'](this,_0x43cc48);

},'map':function(_0x184236){
return this['pushStack'](_0x1e4b6b['map'](this,function(_0x222420,_0x236b88){
return _0x184236['call'](_0x222420,_0x236b88,_0x222420);

}));

},'slice':function(){
return this['pushStack'](_0x233a38['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x410ed6){
var _0xf04f65=this['length'];
return _0x410ed6=+_0x410ed6+(0x0>_0x410ed6?_0xf04f65:0x0),this['pushStack'](0x0<=_0x410ed6&&_0x410ed6<_0xf04f65?[this[_0x410ed6]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x47f136,'sort':_0x1c4716['sort'],'splice':_0x1c4716['splice']
},_0x1e4b6b['extend']=_0x1e4b6b['fn']['extend']=function(){
var _0x43f181,_0x2c6637,_0x4f3056,_0x266fbd,_0x3039d4,_0x593d77,_0x2c9226=arguments[0x0]||{

},_0x1d2813=0x1,_0x3dbc88=arguments['length'],_0x436ee1=!0x1;
'boolean'==typeof _0x2c9226&&(_0x436ee1=_0x2c9226,_0x2c9226=arguments[_0x1d2813]||{

},_0x1d2813++),'object'==typeof _0x2c9226||_0x1e4b6b['isFunction'](_0x2c9226)||(_0x2c9226={

});
for(_0x1d2813===_0x3dbc88&&(_0x2c9226=this,_0x1d2813--);
_0x1d2813<_0x3dbc88;
_0x1d2813++)if(null!=(_0x43f181=arguments[_0x1d2813])){
for(_0x2c6637 in _0x43f181)_0x4f3056=_0x2c9226[_0x2c6637],_0x266fbd=_0x43f181[_0x2c6637],_0x2c9226!==_0x266fbd&&(_0x436ee1&&_0x266fbd&&(_0x1e4b6b['isPlainObject'](_0x266fbd)||(_0x3039d4=Array['isArray'](_0x266fbd)))?(_0x3039d4?(_0x3039d4=!0x1,_0x593d77=_0x4f3056&&Array['isArray'](_0x4f3056)?_0x4f3056:[]):_0x593d77=_0x4f3056&&_0x1e4b6b['isPlainObject'](_0x4f3056)?_0x4f3056:{

},_0x2c9226[_0x2c6637]=_0x1e4b6b['extend'](_0x436ee1,_0x593d77,_0x266fbd)):void 0x0!==_0x266fbd&&(_0x2c9226[_0x2c6637]=_0x266fbd));

}return _0x2c9226;

},_0x1e4b6b['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x1ec8ed){
throw Error(_0x1ec8ed);

},'noop':function(){

},'isFunction':function(_0x29650d){
return'function'===_0x1e4b6b['type'](_0x29650d);

},'isWindow':function(_0x35774f){
return null!=_0x35774f&&_0x35774f===_0x35774f['window'];

},'isNumeric':function(_0x37d42c){
var _0x168f82=_0x1e4b6b['type'](_0x37d42c);
return('number'===_0x168f82||'string'===_0x168f82)&&!isNaN(_0x37d42c-parseFloat(_0x37d42c));

},'isPlainObject':function(_0x308274){
var _0x1fae25,_0xe95708;
return!(!_0x308274||'[object\x20Object]'!==_0x2d1114['call'](_0x308274))&&(!(_0x1fae25=_0x33ac16(_0x308274))||(_0xe95708=_0x528785['call'](_0x1fae25,'constructor')&&_0x1fae25['constructor'],'function'==typeof _0xe95708&&_0x9adb25['call'](_0xe95708)===_0x4d829b));

},'isEmptyObject':function(_0x58e14e){
for(var _0x5fa1b6 in _0x58e14e)return!0x1;
return!0x0;

},'type':function(_0x4df7ff){
return null==_0x4df7ff?_0x4df7ff+'':'object'==typeof _0x4df7ff||'function'==typeof _0x4df7ff?_0x1f69d3[_0x2d1114['call'](_0x4df7ff)]||'object':typeof _0x4df7ff;

},'globalEval':function(_0x4beb0d){
_0x1099d9(_0x4beb0d);

},'camelCase':function(_0x588e7e){
return _0x588e7e['replace'](_0x127601,'ms-')['replace'](_0x502a8f,_0x3f56e8);

},'each':function(_0x1f2547,_0x504f8f){
var _0x1dc64b,_0x5f0002=0x0;
if(_0x2040e5(_0x1f2547)){
for(_0x1dc64b=_0x1f2547['length'];
_0x5f0002<_0x1dc64b&&!0x1!==_0x504f8f['call'](_0x1f2547[_0x5f0002],_0x5f0002,_0x1f2547[_0x5f0002]);
_0x5f0002++);

}else{
for(_0x5f0002 in _0x1f2547)if(!0x1===_0x504f8f['call'](_0x1f2547[_0x5f0002],_0x5f0002,_0x1f2547[_0x5f0002]))break;

}return _0x1f2547;

},'trim':function(_0x377625){
return null==_0x377625?'':(_0x377625+'')['replace'](_0x1b1074,'');

},'makeArray':function(_0x3c4d1d,_0x100d93){
var _0x3d676f=_0x100d93||[];
return null!=_0x3c4d1d&&(_0x2040e5(Object(_0x3c4d1d))?_0x1e4b6b['merge'](_0x3d676f,'string'==typeof _0x3c4d1d?[_0x3c4d1d]:_0x3c4d1d):_0x47f136['call'](_0x3d676f,_0x3c4d1d)),_0x3d676f;

},'inArray':function(_0x2c1ab7,_0x80b3af,_0xde6cdb){
return null==_0x80b3af?-0x1:_0x474246['call'](_0x80b3af,_0x2c1ab7,_0xde6cdb);

},'merge':function(_0x24317a,_0x3525b7){
for(var _0x356263=+_0x3525b7['length'],_0x4efaee=0x0,_0x3ee1ad=_0x24317a['length'];
_0x4efaee<_0x356263;
_0x4efaee++)_0x24317a[_0x3ee1ad++]=_0x3525b7[_0x4efaee];
return _0x24317a['length']=_0x3ee1ad,_0x24317a;

},'grep':function(_0x431ead,_0xa442f7,_0x44c07d){
for(var _0xd8af1=[],_0x542f7e=0x0,_0x2be319=_0x431ead['length'],_0x538573=!_0x44c07d;
_0x542f7e<_0x2be319;
_0x542f7e++)_0x44c07d=!_0xa442f7(_0x431ead[_0x542f7e],_0x542f7e),_0x44c07d!==_0x538573&&_0xd8af1['push'](_0x431ead[_0x542f7e]);
return _0xd8af1;

},'map':function(_0x33b918,_0x255655,_0x2e3846){
var _0x455e3f,_0x540fe8,_0x96969=0x0,_0x5cc4d6=[];
if(_0x2040e5(_0x33b918)){
for(_0x455e3f=_0x33b918['length'];
_0x96969<_0x455e3f;
_0x96969++)_0x540fe8=_0x255655(_0x33b918[_0x96969],_0x96969,_0x2e3846),null!=_0x540fe8&&_0x5cc4d6['push'](_0x540fe8);

}else{
for(_0x96969 in _0x33b918)_0x540fe8=_0x255655(_0x33b918[_0x96969],_0x96969,_0x2e3846),null!=_0x540fe8&&_0x5cc4d6['push'](_0x540fe8);

}return _0x272def['apply']([],_0x5cc4d6);

},'guid':0x1,'proxy':function(_0x1d8e0d,_0x416c99){
var _0x4882e7,_0x28fc24,_0x2fcd90;
if('string'==typeof _0x416c99&&(_0x4882e7=_0x1d8e0d[_0x416c99],_0x416c99=_0x1d8e0d,_0x1d8e0d=_0x4882e7),_0x1e4b6b['isFunction'](_0x1d8e0d))return _0x28fc24=_0x233a38['call'](arguments,0x2),_0x2fcd90=function(){
return _0x1d8e0d['apply'](_0x416c99||this,_0x28fc24['concat'](_0x233a38['call'](arguments)));

},_0x2fcd90['guid']=_0x1d8e0d['guid']=_0x1d8e0d['guid']||_0x1e4b6b['guid']++,_0x2fcd90;

},'now':Date['now'],'support':_0x27e5d7
}),'function'==typeof Symbol&&(_0x1e4b6b['fn'][Symbol['iterator']]=_0x1c4716[Symbol['iterator']]),_0x1e4b6b['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x16f72f,_0x2dcceb){
_0x1f69d3['[object\x20'+_0x2dcceb+']']=_0x2dcceb['toLowerCase']();

});
var _0x1d396d,_0x524036=_0x84dc0d,_0x531f04=function(_0x5c30de,_0x1396a8,_0x4bc692,_0x213f35){
var _0x5b494a,_0x5a34f6,_0x21f207,_0x5e68c1,_0x2f7884,_0x41fe83=_0x1396a8&&_0x1396a8['ownerDocument'],_0x3fc175=_0x1396a8?_0x1396a8['nodeType']:0x9;
if(_0x4bc692=_0x4bc692||[],'string'!=typeof _0x5c30de||!_0x5c30de||0x1!==_0x3fc175&&0x9!==_0x3fc175&&0xb!==_0x3fc175)return _0x4bc692;
if(!_0x213f35&&((_0x1396a8?_0x1396a8['ownerDocument']||_0x1396a8:_0x5ce0bc)!==_0x280572&&_0x4c5933(_0x1396a8),_0x1396a8=_0x1396a8||_0x280572,_0x370ffc)){
if(0xb!==_0x3fc175&&(_0x5e68c1=_0x5dad3e['exec'](_0x5c30de))){
if(_0x5b494a=_0x5e68c1[0x1]){
if(0x9===_0x3fc175){
if(!(_0x5a34f6=_0x1396a8['getElementById'](_0x5b494a)))return _0x4bc692;
if(_0x5a34f6['id']===_0x5b494a)return _0x4bc692['push'](_0x5a34f6),_0x4bc692;

}else{
if(_0x41fe83&&(_0x5a34f6=_0x41fe83['getElementById'](_0x5b494a))&&_0x3166ba(_0x1396a8,_0x5a34f6)&&_0x5a34f6['id']===_0x5b494a)return _0x4bc692['push'](_0x5a34f6),_0x4bc692;

}
}else{
if(_0x5e68c1[0x2])return _0x7f211f['apply'](_0x4bc692,_0x1396a8['getElementsByTagName'](_0x5c30de)),_0x4bc692;
if((_0x5b494a=_0x5e68c1[0x3])&&_0x21ff66['getElementsByClassName']&&_0x1396a8['getElementsByClassName'])return _0x7f211f['apply'](_0x4bc692,_0x1396a8['getElementsByClassName'](_0x5b494a)),_0x4bc692;

}
}if(_0x21ff66['qsa']&&!_0x34bc57[_0x5c30de+'\x20']&&(!_0x25b0f8||!_0x25b0f8['test'](_0x5c30de))){
if(0x1!==_0x3fc175)_0x41fe83=_0x1396a8,_0x2f7884=_0x5c30de;
else{
if('object'!==_0x1396a8['nodeName']['toLowerCase']()){
(_0x21f207=_0x1396a8['getAttribute']('id'))?_0x21f207=_0x21f207['replace'](_0x23e584,_0x52b878):_0x1396a8['setAttribute']('id',_0x21f207=_0x5076f9),_0x5a34f6=_0x219d0d(_0x5c30de);
for(_0x5b494a=_0x5a34f6['length'];
_0x5b494a--;
)_0x5a34f6[_0x5b494a]='#'+_0x21f207+'\x20'+_0x391ee1(_0x5a34f6[_0x5b494a]);
_0x2f7884=_0x5a34f6['join'](','),_0x41fe83=_0x20feb8['test'](_0x5c30de)&&_0x2ee87e(_0x1396a8['parentNode'])||_0x1396a8;

}
}if(_0x2f7884)try{
return _0x7f211f['apply'](_0x4bc692,_0x41fe83['querySelectorAll'](_0x2f7884)),_0x4bc692;

}catch(_0x211c3f){

}finally{
_0x21f207===_0x5076f9&&_0x1396a8['removeAttribute']('id');

}
}
}return _0x5766f1(_0x5c30de['replace'](_0x24be72,'$1'),_0x1396a8,_0x4bc692,_0x213f35);

},_0x3f4cb5=function(){
function _0x53765e(_0x380e56,_0x462383){
return _0x1fe0c1['push'](_0x380e56+'\x20')>_0x297754['cacheLength']&&delete _0x53765e[_0x1fe0c1['shift']()],_0x53765e[_0x380e56+'\x20']=_0x462383;

}var _0x1fe0c1=[];
return _0x53765e;

},_0x4804be=function(_0x35a168){
return _0x35a168[_0x5076f9]=!0x0,_0x35a168;

},_0x587a36=function(_0xa7679e){
var _0x23970c=_0x280572['createElement']('fieldset');
try{
return!!_0xa7679e(_0x23970c);

}catch(_0x3e6d31){
return!0x1;

}finally{
_0x23970c['parentNode']&&_0x23970c['parentNode']['removeChild'](_0x23970c);

}
},_0x28cf49=function(_0x310705,_0x23e853){
for(var _0x420c9d=_0x310705['split']('|'),_0x3375e6=_0x420c9d['length'];
_0x3375e6--;
)_0x297754['attrHandle'][_0x420c9d[_0x3375e6]]=_0x23e853;

},_0x526a9b=function(_0x46a09e,_0x2cc8c2){
var _0x7721b0=_0x2cc8c2&&_0x46a09e,_0x3fbc24=_0x7721b0&&0x1===_0x46a09e['nodeType']&&0x1===_0x2cc8c2['nodeType']&&_0x46a09e['sourceIndex']-_0x2cc8c2['sourceIndex'];
if(_0x3fbc24)return _0x3fbc24;
if(_0x7721b0){
for(;
_0x7721b0=_0x7721b0['nextSibling'];
)if(_0x7721b0===_0x2cc8c2)return-0x1;

}return _0x46a09e?0x1:-0x1;

},_0x28a918=function(_0x4d7a66){
return function(_0x8a8f46){
return'input'===_0x8a8f46['nodeName']['toLowerCase']()&&_0x8a8f46['type']===_0x4d7a66;

};

},_0xdc0189=function(_0xd66d5){
return function(_0x54007b){
var _0x485629=_0x54007b['nodeName']['toLowerCase']();
return('input'===_0x485629||'button'===_0x485629)&&_0x54007b['type']===_0xd66d5;

};

},_0xf9a6e3=function(_0x5bb501){
return function(_0x113a17){
return'form'in _0x113a17?_0x113a17['parentNode']&&!0x1===_0x113a17['disabled']?'label'in _0x113a17?'label'in _0x113a17['parentNode']?_0x113a17['parentNode']['disabled']===_0x5bb501:_0x113a17['disabled']===_0x5bb501:_0x113a17['isDisabled']===_0x5bb501||_0x113a17['isDisabled']!==!_0x5bb501&&_0x198680(_0x113a17)===_0x5bb501:_0x113a17['disabled']===_0x5bb501:'label'in _0x113a17&&_0x113a17['disabled']===_0x5bb501;

};

},_0x101149=function(_0x538bce){
return _0x4804be(function(_0x193445){
return _0x193445=+_0x193445,_0x4804be(function(_0x26408f,_0x3b82e4){
for(var _0x3a9fdf,_0x3b1ef6=_0x538bce([],_0x26408f['length'],_0x193445),_0x3dee56=_0x3b1ef6['length'];
_0x3dee56--;
)_0x26408f[_0x3a9fdf=_0x3b1ef6[_0x3dee56]]&&(_0x26408f[_0x3a9fdf]=!(_0x3b82e4[_0x3a9fdf]=_0x26408f[_0x3a9fdf]));

});

});

},_0x2ee87e=function(_0x4a6b45){
return _0x4a6b45&&'undefined'!=typeof _0x4a6b45['getElementsByTagName']&&_0x4a6b45;

},_0x5c161c=function(){

},_0x391ee1=function(_0xf6dbad){
for(var _0x3283bf=0x0,_0x2876d5=_0xf6dbad['length'],_0x1c137d='';
_0x3283bf<_0x2876d5;
_0x3283bf++)_0x1c137d+=_0xf6dbad[_0x3283bf]['value'];
return _0x1c137d;

},_0x4c88bf=function(_0x3e8900,_0xcd6f0f,_0x2ba3f3){
var _0x52a596=_0xcd6f0f['dir'],_0x5f29ed=_0xcd6f0f['next'],_0x5a2ff5=_0x5f29ed||_0x52a596,_0x21203c=_0x2ba3f3&&'parentNode'===_0x5a2ff5,_0x27fa80=_0x52efa2++;
return _0xcd6f0f['first']?function(_0x369d7c,_0x334b9a,_0x265d81){
for(;
_0x369d7c=_0x369d7c[_0x52a596];
)if(0x1===_0x369d7c['nodeType']||_0x21203c)return _0x3e8900(_0x369d7c,_0x334b9a,_0x265d81);
return!0x1;

}:function(_0x288167,_0x2a4456,_0x2c14d3){
var _0x4a8a16,_0x37c0c7,_0x297eaa,_0x4d6fad=[_0x348fd1,_0x27fa80];
if(_0x2c14d3)for(;
_0x288167=_0x288167[_0x52a596];
){
if((0x1===_0x288167['nodeType']||_0x21203c)&&_0x3e8900(_0x288167,_0x2a4456,_0x2c14d3))return!0x0;

}else{
for(;
_0x288167=_0x288167[_0x52a596];
)if(0x1===_0x288167['nodeType']||_0x21203c){
if(_0x297eaa=_0x288167[_0x5076f9]||(_0x288167[_0x5076f9]={

}),_0x37c0c7=_0x297eaa[_0x288167['uniqueID']]||(_0x297eaa[_0x288167['uniqueID']]={

}),_0x5f29ed&&_0x5f29ed===_0x288167['nodeName']['toLowerCase']())_0x288167=_0x288167[_0x52a596]||_0x288167;
else{
if((_0x4a8a16=_0x37c0c7[_0x5a2ff5])&&_0x4a8a16[0x0]===_0x348fd1&&_0x4a8a16[0x1]===_0x27fa80)return _0x4d6fad[0x2]=_0x4a8a16[0x2];
if(_0x37c0c7[_0x5a2ff5]=_0x4d6fad,_0x4d6fad[0x2]=_0x3e8900(_0x288167,_0x2a4456,_0x2c14d3))return!0x0;

}
}
}return!0x1;

};

},_0x54f572=function(_0x2183af){
return 0x1<_0x2183af['length']?function(_0x15ddec,_0x20913d,_0x4de88a){
for(var _0x41b33e=_0x2183af['length'];
_0x41b33e--;
)if(!_0x2183af[_0x41b33e](_0x15ddec,_0x20913d,_0x4de88a))return!0x1;
return!0x0;

}:_0x2183af[0x0];

},_0x4eddeb=function(_0x37b97d,_0x297be5,_0x4a6a41,_0x31c91f,_0x256031){
for(var _0x20b20b,_0x5d06ce=[],_0x42b6a7=0x0,_0x5861b6=_0x37b97d['length'],_0x22a491=null!=_0x297be5;
_0x42b6a7<_0x5861b6;
_0x42b6a7++)(_0x20b20b=_0x37b97d[_0x42b6a7])&&(_0x4a6a41&&!_0x4a6a41(_0x20b20b,_0x31c91f,_0x256031)||(_0x5d06ce['push'](_0x20b20b),_0x22a491&&_0x297be5['push'](_0x42b6a7)));
return _0x5d06ce;

},_0x49628e=function(_0x537c0b,_0x4b9d5a,_0x4f00b3,_0x434347,_0x1cb927,_0x25ec1f){
return _0x434347&&!_0x434347[_0x5076f9]&&(_0x434347=_0x49628e(_0x434347)),_0x1cb927&&!_0x1cb927[_0x5076f9]&&(_0x1cb927=_0x49628e(_0x1cb927,_0x25ec1f)),_0x4804be(function(_0x2d6200,_0xe92c2f,_0x31bf51,_0x5b71da){
var _0x23371b,_0x4b9d37,_0x368c21=[],_0x285be9=[],_0x32b116=_0xe92c2f['length'],_0x17d3d2;
if(!(_0x17d3d2=_0x2d6200)){
_0x17d3d2=_0x4b9d5a||'*';
for(var _0x32b113=_0x31bf51['nodeType']?[_0x31bf51]:_0x31bf51,_0x284d64=[],_0x3ad61c=0x0,_0x3f6b35=_0x32b113['length'];
_0x3ad61c<_0x3f6b35;
_0x3ad61c++)_0x531f04(_0x17d3d2,_0x32b113[_0x3ad61c],_0x284d64);
_0x17d3d2=_0x284d64;

}_0x17d3d2=!_0x537c0b||!_0x2d6200&&_0x4b9d5a?_0x17d3d2:_0x4eddeb(_0x17d3d2,_0x368c21,_0x537c0b,_0x31bf51,_0x5b71da),_0x32b113=_0x4f00b3?_0x1cb927||(_0x2d6200?_0x537c0b:_0x32b116||_0x434347)?[]:_0xe92c2f:_0x17d3d2;
if(_0x4f00b3&&_0x4f00b3(_0x17d3d2,_0x32b113,_0x31bf51,_0x5b71da),_0x434347){
_0x23371b=_0x4eddeb(_0x32b113,_0x285be9),_0x434347(_0x23371b,[],_0x31bf51,_0x5b71da);
for(_0x31bf51=_0x23371b['length'];
_0x31bf51--;
)(_0x4b9d37=_0x23371b[_0x31bf51])&&(_0x32b113[_0x285be9[_0x31bf51]]=!(_0x17d3d2[_0x285be9[_0x31bf51]]=_0x4b9d37));

}if(_0x2d6200){
if(_0x1cb927||_0x537c0b){
if(_0x1cb927){
_0x23371b=[];
for(_0x31bf51=_0x32b113['length'];
_0x31bf51--;
)(_0x4b9d37=_0x32b113[_0x31bf51])&&_0x23371b['push'](_0x17d3d2[_0x31bf51]=_0x4b9d37);
_0x1cb927(null,_0x32b113=[],_0x23371b,_0x5b71da);

}for(_0x31bf51=_0x32b113['length'];
_0x31bf51--;
)(_0x4b9d37=_0x32b113[_0x31bf51])&&-0x1<(_0x23371b=_0x1cb927?_0x5debc1(_0x2d6200,_0x4b9d37):_0x368c21[_0x31bf51])&&(_0x2d6200[_0x23371b]=!(_0xe92c2f[_0x23371b]=_0x4b9d37));

}
}else _0x32b113=_0x4eddeb(_0x32b113===_0xe92c2f?_0x32b113['splice'](_0x32b116,_0x32b113['length']):_0x32b113),_0x1cb927?_0x1cb927(null,_0xe92c2f,_0x32b113,_0x5b71da):_0x7f211f['apply'](_0xe92c2f,_0x32b113);

});

},_0x303fe0=function(_0x13d71b){
var _0x447279,_0x1c1872,_0x367ea9,_0x59a75f=_0x13d71b['length'],_0x19c815=_0x297754['relative'][_0x13d71b[0x0]['type']];
_0x1c1872=_0x19c815||_0x297754['relative']['\x20'];
for(var _0x379005=_0x19c815?0x1:0x0,_0x1e931d=_0x4c88bf(function(_0x5b7f44){
return _0x5b7f44===_0x447279;

},_0x1c1872,!0x0),_0x22c27d=_0x4c88bf(function(_0x5303ab){
return-0x1<_0x5debc1(_0x447279,_0x5303ab);

},_0x1c1872,!0x0),_0x326156=[function(_0x649038,_0x1fbd0a,_0x87049c){
return _0x649038=!_0x19c815&&(_0x87049c||_0x1fbd0a!==_0x2822ea)||((_0x447279=_0x1fbd0a)['nodeType']?_0x1e931d(_0x649038,_0x1fbd0a,_0x87049c):_0x22c27d(_0x649038,_0x1fbd0a,_0x87049c)),(_0x447279=null,_0x649038);

}];
_0x379005<_0x59a75f;
_0x379005++)if(_0x1c1872=_0x297754['relative'][_0x13d71b[_0x379005]['type']])_0x326156=[_0x4c88bf(_0x54f572(_0x326156),_0x1c1872)];
else{
if(_0x1c1872=_0x297754['filter'][_0x13d71b[_0x379005]['type']]['apply'](null,_0x13d71b[_0x379005]['matches']),_0x1c1872[_0x5076f9]){
for(_0x367ea9=++_0x379005;
_0x367ea9<_0x59a75f&&!_0x297754['relative'][_0x13d71b[_0x367ea9]['type']];
_0x367ea9++);
return _0x49628e(0x1<_0x379005&&_0x54f572(_0x326156),0x1<_0x379005&&_0x391ee1(_0x13d71b['slice'](0x0,_0x379005-0x1)['concat']({
'value':'\x20'===_0x13d71b[_0x379005-0x2]['type']?'*':''
}))['replace'](_0x24be72,'$1'),_0x1c1872,_0x379005<_0x367ea9&&_0x303fe0(_0x13d71b['slice'](_0x379005,_0x367ea9)),_0x367ea9<_0x59a75f&&_0x303fe0(_0x13d71b=_0x13d71b['slice'](_0x367ea9)),_0x367ea9<_0x59a75f&&_0x391ee1(_0x13d71b));

}_0x326156['push'](_0x1c1872);

}return _0x54f572(_0x326156);

},_0x2b5228,_0x21ff66,_0x297754,_0x4ccef0,_0x32585f,_0x219d0d,_0x402d41,_0x5766f1,_0x2822ea,_0x2dea01,_0x23eefb,_0x4c5933,_0x280572,_0x4f323e,_0x370ffc,_0x25b0f8,_0x188f88,_0x4f3d78,_0x3166ba,_0x5076f9='sizzle'+0x1*new Date(),_0x5ce0bc=_0x524036['document'],_0x348fd1=0x0,_0x52efa2=0x0,_0x2fa476=_0x3f4cb5(),_0x5d67c9=_0x3f4cb5(),_0x34bc57=_0x3f4cb5(),_0x1760c1=function(_0x2e63b2,_0x1277b4){
return _0x2e63b2===_0x1277b4&&(_0x23eefb=!0x0),0x0;

},_0x2d70b9={

}['hasOwnProperty'],_0x78854b=[],_0x1547be=_0x78854b['pop'],_0x7319c0=_0x78854b['push'],_0x7f211f=_0x78854b['push'],_0x5178be=_0x78854b['slice'],_0x5debc1=function(_0x510f3b,_0x23359d){
for(var _0x1e0590=0x0,_0x1ffb76=_0x510f3b['length'];
_0x1e0590<_0x1ffb76;
_0x1e0590++)if(_0x510f3b[_0x1e0590]===_0x23359d)return _0x1e0590;
return-0x1;

},_0x345725=/[\x20\t\r\n\f]+/g,_0x24be72=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x1be464=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0xe1ffd6=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x402011=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x4df530=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x1f081f=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x599b49={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x208f3=/^(?:input|select|textarea|button)$/i,_0x57899f=/^h\d$/i,_0x3cc976=/^[^{
]+\{
\s*\[native \w/,_0x5dad3e=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x20feb8=/[+~]/,_0x41e660=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x4b0531=function(_0xabe38,_0x325292,_0x50b10a){
return _0xabe38='0x'+_0x325292-0x10000,_0xabe38!==_0xabe38||_0x50b10a?_0x325292:0x0>_0xabe38?String['fromCharCode'](_0xabe38+0x10000):String['fromCharCode'](_0xabe38>>0xa|0xd800,0x3ff&_0xabe38|0xdc00);

},_0x23e584=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x52b878=function(_0x589f01,_0x4ab6ac){
return _0x4ab6ac?'\x00'===_0x589f01?'�':_0x589f01['slice'](0x0,-0x1)+'\x5c'+_0x589f01['charCodeAt'](_0x589f01['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x589f01;

},_0x384f22=function(){
_0x4c5933();

},_0x198680=_0x4c88bf(function(_0x1ef90a){
return!0x0===_0x1ef90a['disabled']&&('form'in _0x1ef90a||'label'in _0x1ef90a);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x7f211f['apply'](_0x78854b=_0x5178be['call'](_0x5ce0bc['childNodes']),_0x5ce0bc['childNodes']),_0x78854b[_0x5ce0bc['childNodes']['length']]['nodeType'];

}catch(_0x101a8c){
_0x7f211f={
'apply':_0x78854b['length']?function(_0x371aa9,_0x475376){
_0x7319c0['apply'](_0x371aa9,_0x5178be['call'](_0x475376));

}:function(_0x4f9878,_0x5815c8){
for(var _0x14642e=_0x4f9878['length'],_0x45e746=0x0;
_0x4f9878[_0x14642e++]=_0x5815c8[_0x45e746++];
);
_0x4f9878['length']=_0x14642e-0x1;

}
};

}_0x21ff66=_0x531f04['support']={

},_0x32585f=_0x531f04['isXML']=function(_0x58678e){
return _0x58678e=_0x58678e&&(_0x58678e['ownerDocument']||_0x58678e)['documentElement'],!!_0x58678e&&'HTML'!==_0x58678e['nodeName'];

},_0x4c5933=_0x531f04['setDocument']=function(_0x1a1eb6){
var _0x214476,_0x61afe5;
return _0x1a1eb6=_0x1a1eb6?_0x1a1eb6['ownerDocument']||_0x1a1eb6:_0x5ce0bc,_0x1a1eb6!==_0x280572&&0x9===_0x1a1eb6['nodeType']&&_0x1a1eb6['documentElement']?(_0x280572=_0x1a1eb6,_0x4f323e=_0x280572['documentElement'],_0x370ffc=!_0x32585f(_0x280572),_0x5ce0bc!==_0x280572&&(_0x61afe5=_0x280572['defaultView'])&&_0x61afe5['top']!==_0x61afe5&&(_0x61afe5['addEventListener']?_0x61afe5['addEventListener']('unload',_0x384f22,!0x1):_0x61afe5['attachEvent']&&_0x61afe5['attachEvent']('onunload',_0x384f22)),_0x21ff66['attributes']=_0x587a36(function(_0x2bf667){
return _0x2bf667['className']='i',!_0x2bf667['getAttribute']('className');

}),_0x21ff66['getElementsByTagName']=_0x587a36(function(_0x1385ff){
return _0x1385ff['appendChild'](_0x280572['createComment']('')),!_0x1385ff['getElementsByTagName']('*')['length'];

}),_0x21ff66['getElementsByClassName']=_0x3cc976['test'](_0x280572['getElementsByClassName']),_0x21ff66['getById']=_0x587a36(function(_0x569f85){
return _0x4f323e['appendChild'](_0x569f85)['id']=_0x5076f9,!_0x280572['getElementsByName']||!_0x280572['getElementsByName'](_0x5076f9)['length'];

}),_0x21ff66['getById']?(_0x297754['filter']['ID']=function(_0x20d1a8){
var _0x2a8332=_0x20d1a8['replace'](_0x41e660,_0x4b0531);
return function(_0x312f92){
return _0x312f92['getAttribute']('id')===_0x2a8332;

};

},_0x297754['find']['ID']=function(_0x5cf093,_0x1fd89f){
if('undefined'!=typeof _0x1fd89f['getElementById']&&_0x370ffc){
var _0x1af0e9=_0x1fd89f['getElementById'](_0x5cf093);
return _0x1af0e9?[_0x1af0e9]:[];

}
}):(_0x297754['filter']['ID']=function(_0x535e25){
var _0x43c426=_0x535e25['replace'](_0x41e660,_0x4b0531);
return function(_0x42672a){
return(_0x42672a='undefined'!=typeof _0x42672a['getAttributeNode']&&_0x42672a['getAttributeNode']('id'))&&_0x42672a['value']===_0x43c426;

};

},_0x297754['find']['ID']=function(_0x236e02,_0x8c5c41){
if('undefined'!=typeof _0x8c5c41['getElementById']&&_0x370ffc){
var _0x41fe5f,_0x5b8a6f,_0x1ca111,_0x18dfac=_0x8c5c41['getElementById'](_0x236e02);
if(_0x18dfac){
if(_0x41fe5f=_0x18dfac['getAttributeNode']('id'),_0x41fe5f&&_0x41fe5f['value']===_0x236e02)return[_0x18dfac];
_0x1ca111=_0x8c5c41['getElementsByName'](_0x236e02);
for(_0x5b8a6f=0x0;
_0x18dfac=_0x1ca111[_0x5b8a6f++];
)if(_0x41fe5f=_0x18dfac['getAttributeNode']('id'),_0x41fe5f&&_0x41fe5f['value']===_0x236e02)return[_0x18dfac];

}return[];

}
}),_0x297754['find']['TAG']=_0x21ff66['getElementsByTagName']?function(_0x571bfc,_0x133445){
return'undefined'!=typeof _0x133445['getElementsByTagName']?_0x133445['getElementsByTagName'](_0x571bfc):_0x21ff66['qsa']?_0x133445['querySelectorAll'](_0x571bfc):void 0x0;

}:function(_0x58f454,_0xb0b41c){
var _0x35935d,_0x3fc3ac=[],_0x25347e=0x0,_0x235da7=_0xb0b41c['getElementsByTagName'](_0x58f454);
if('*'===_0x58f454){
for(;
_0x35935d=_0x235da7[_0x25347e++];
)0x1===_0x35935d['nodeType']&&_0x3fc3ac['push'](_0x35935d);
return _0x3fc3ac;

}return _0x235da7;

},_0x297754['find']['CLASS']=_0x21ff66['getElementsByClassName']&&function(_0x6f988c,_0xad46fc){
if('undefined'!=typeof _0xad46fc['getElementsByClassName']&&_0x370ffc)return _0xad46fc['getElementsByClassName'](_0x6f988c);

},_0x188f88=[],_0x25b0f8=[],(_0x21ff66['qsa']=_0x3cc976['test'](_0x280572['querySelectorAll']))&&(_0x587a36(function(_0x408cd5){
_0x4f323e['appendChild'](_0x408cd5)['innerHTML']='<a\x20id=\x27'+_0x5076f9+'\x27></a><select\x20id=\x27'+_0x5076f9+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x408cd5['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x25b0f8['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x408cd5['querySelectorAll']('[selected]')['length']||_0x25b0f8['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x408cd5['querySelectorAll']('[id~='+_0x5076f9+'-]')['length']||_0x25b0f8['push']('~='),_0x408cd5['querySelectorAll'](':checked')['length']||_0x25b0f8['push'](':checked'),_0x408cd5['querySelectorAll']('a#'+_0x5076f9+'+*')['length']||_0x25b0f8['push']('.#.+[+~]');

}),_0x587a36(function(_0x2c73e6){
_0x2c73e6['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x5aec34=_0x280572['createElement']('input');
_0x5aec34['setAttribute']('type','hidden'),_0x2c73e6['appendChild'](_0x5aec34)['setAttribute']('name','D'),_0x2c73e6['querySelectorAll']('[name=d]')['length']&&_0x25b0f8['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x2c73e6['querySelectorAll'](':enabled')['length']&&_0x25b0f8['push'](':enabled',':disabled'),_0x4f323e['appendChild'](_0x2c73e6)['disabled']=!0x0,0x2!==_0x2c73e6['querySelectorAll'](':disabled')['length']&&_0x25b0f8['push'](':enabled',':disabled'),_0x2c73e6['querySelectorAll']('*,:x'),_0x25b0f8['push'](',.*:');

})),(_0x21ff66['matchesSelector']=_0x3cc976['test'](_0x4f3d78=_0x4f323e['matches']||_0x4f323e['webkitMatchesSelector']||_0x4f323e['mozMatchesSelector']||_0x4f323e['oMatchesSelector']||_0x4f323e['msMatchesSelector']))&&_0x587a36(function(_0x277d4a){
_0x21ff66['disconnectedMatch']=_0x4f3d78['call'](_0x277d4a,'*'),_0x4f3d78['call'](_0x277d4a,'[s!=\x27\x27]:x'),_0x188f88['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x25b0f8=_0x25b0f8['length']&&RegExp(_0x25b0f8['join']('|')),_0x188f88=_0x188f88['length']&&RegExp(_0x188f88['join']('|')),_0x214476=_0x3cc976['test'](_0x4f323e['compareDocumentPosition']),_0x3166ba=_0x214476||_0x3cc976['test'](_0x4f323e['contains'])?function(_0xd1710d,_0x8e227){
var _0x3cc3b1=0x9===_0xd1710d['nodeType']?_0xd1710d['documentElement']:_0xd1710d,_0x5861ca=_0x8e227&&_0x8e227['parentNode'];
return _0xd1710d===_0x5861ca||!(!_0x5861ca||0x1!==_0x5861ca['nodeType']||!(_0x3cc3b1['contains']?_0x3cc3b1['contains'](_0x5861ca):_0xd1710d['compareDocumentPosition']&&0x10&_0xd1710d['compareDocumentPosition'](_0x5861ca)));

}:function(_0x47eaef,_0x1f2dd2){
if(_0x1f2dd2){
for(;
_0x1f2dd2=_0x1f2dd2['parentNode'];
)if(_0x1f2dd2===_0x47eaef)return!0x0;

}return!0x1;

},_0x1760c1=_0x214476?function(_0x5a38bb,_0x1e27d4){
if(_0x5a38bb===_0x1e27d4)return _0x23eefb=!0x0,0x0;
var _0x1c1a04=!_0x5a38bb['compareDocumentPosition']-!_0x1e27d4['compareDocumentPosition'];
return _0x1c1a04?_0x1c1a04:(_0x1c1a04=(_0x5a38bb['ownerDocument']||_0x5a38bb)===(_0x1e27d4['ownerDocument']||_0x1e27d4)?_0x5a38bb['compareDocumentPosition'](_0x1e27d4):0x1,0x1&_0x1c1a04||!_0x21ff66['sortDetached']&&_0x1e27d4['compareDocumentPosition'](_0x5a38bb)===_0x1c1a04?_0x5a38bb===_0x280572||_0x5a38bb['ownerDocument']===_0x5ce0bc&&_0x3166ba(_0x5ce0bc,_0x5a38bb)?-0x1:_0x1e27d4===_0x280572||_0x1e27d4['ownerDocument']===_0x5ce0bc&&_0x3166ba(_0x5ce0bc,_0x1e27d4)?0x1:_0x2dea01?_0x5debc1(_0x2dea01,_0x5a38bb)-_0x5debc1(_0x2dea01,_0x1e27d4):0x0:0x4&_0x1c1a04?-0x1:0x1);

}:function(_0x355508,_0xfc2e5b){
if(_0x355508===_0xfc2e5b)return _0x23eefb=!0x0,0x0;
var _0x3d1be1,_0x5e642a=0x0;
_0x3d1be1=_0x355508['parentNode'];
var _0x5997eb=_0xfc2e5b['parentNode'],_0x10977b=[_0x355508],_0x2d3457=[_0xfc2e5b];
if(!_0x3d1be1||!_0x5997eb)return _0x355508===_0x280572?-0x1:_0xfc2e5b===_0x280572?0x1:_0x3d1be1?-0x1:_0x5997eb?0x1:_0x2dea01?_0x5debc1(_0x2dea01,_0x355508)-_0x5debc1(_0x2dea01,_0xfc2e5b):0x0;
if(_0x3d1be1===_0x5997eb)return _0x526a9b(_0x355508,_0xfc2e5b);
for(_0x3d1be1=_0x355508;
_0x3d1be1=_0x3d1be1['parentNode'];
)_0x10977b['unshift'](_0x3d1be1);
for(_0x3d1be1=_0xfc2e5b;
_0x3d1be1=_0x3d1be1['parentNode'];
)_0x2d3457['unshift'](_0x3d1be1);
for(;
_0x10977b[_0x5e642a]===_0x2d3457[_0x5e642a];
)_0x5e642a++;
return _0x5e642a?_0x526a9b(_0x10977b[_0x5e642a],_0x2d3457[_0x5e642a]):_0x10977b[_0x5e642a]===_0x5ce0bc?-0x1:_0x2d3457[_0x5e642a]===_0x5ce0bc?0x1:0x0;

},_0x280572):_0x280572;

},_0x531f04['matches']=function(_0x5f45bd,_0x22b9aa){
return _0x531f04(_0x5f45bd,null,null,_0x22b9aa);

},_0x531f04['matchesSelector']=function(_0x1005ef,_0x3bb375){
if((_0x1005ef['ownerDocument']||_0x1005ef)!==_0x280572&&_0x4c5933(_0x1005ef),_0x3bb375=_0x3bb375['replace'](_0x402011,'=\x27$1\x27]'),_0x21ff66['matchesSelector']&&_0x370ffc&&!_0x34bc57[_0x3bb375+'\x20']&&(!_0x188f88||!_0x188f88['test'](_0x3bb375))&&(!_0x25b0f8||!_0x25b0f8['test'](_0x3bb375)))try{
var _0x4f4d39=_0x4f3d78['call'](_0x1005ef,_0x3bb375);
if(_0x4f4d39||_0x21ff66['disconnectedMatch']||_0x1005ef['document']&&0xb!==_0x1005ef['document']['nodeType'])return _0x4f4d39;

}catch(_0x18ac29){

}return 0x0<_0x531f04(_0x3bb375,_0x280572,null,[_0x1005ef])['length'];

},_0x531f04['contains']=function(_0x2b2cb5,_0x4ed9da){
return(_0x2b2cb5['ownerDocument']||_0x2b2cb5)!==_0x280572&&_0x4c5933(_0x2b2cb5),_0x3166ba(_0x2b2cb5,_0x4ed9da);

},_0x531f04['attr']=function(_0x53a567,_0x5b1baa){
(_0x53a567['ownerDocument']||_0x53a567)!==_0x280572&&_0x4c5933(_0x53a567);
var _0x980fec=_0x297754['attrHandle'][_0x5b1baa['toLowerCase']()],_0x980fec=_0x980fec&&_0x2d70b9['call'](_0x297754['attrHandle'],_0x5b1baa['toLowerCase']())?_0x980fec(_0x53a567,_0x5b1baa,!_0x370ffc):void 0x0;
return void 0x0!==_0x980fec?_0x980fec:_0x21ff66['attributes']||!_0x370ffc?_0x53a567['getAttribute'](_0x5b1baa):(_0x980fec=_0x53a567['getAttributeNode'](_0x5b1baa))&&_0x980fec['specified']?_0x980fec['value']:null;

},_0x531f04['escape']=function(_0x365e8a){
return(_0x365e8a+'')['replace'](_0x23e584,_0x52b878);

},_0x531f04['error']=function(_0x4f77a2){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x4f77a2);

},_0x531f04['uniqueSort']=function(_0x303bbd){
var _0x6ccca3,_0xa36f5f=[],_0x4426c0=0x0,_0x1b53f2=0x0;
if(_0x23eefb=!_0x21ff66['detectDuplicates'],_0x2dea01=!_0x21ff66['sortStable']&&_0x303bbd['slice'](0x0),_0x303bbd['sort'](_0x1760c1),_0x23eefb){
for(;
_0x6ccca3=_0x303bbd[_0x1b53f2++];
)_0x6ccca3===_0x303bbd[_0x1b53f2]&&(_0x4426c0=_0xa36f5f['push'](_0x1b53f2));
for(;
_0x4426c0--;
)_0x303bbd['splice'](_0xa36f5f[_0x4426c0],0x1);

}return _0x2dea01=null,_0x303bbd;

},_0x4ccef0=_0x531f04['getText']=function(_0x4b3be0){
var _0x8cfefc,_0x1f47fb='',_0x3fd965=0x0;
if(_0x8cfefc=_0x4b3be0['nodeType']){
if(0x1===_0x8cfefc||0x9===_0x8cfefc||0xb===_0x8cfefc){
if('string'==typeof _0x4b3be0['textContent'])return _0x4b3be0['textContent'];
for(_0x4b3be0=_0x4b3be0['firstChild'];
_0x4b3be0;
_0x4b3be0=_0x4b3be0['nextSibling'])_0x1f47fb+=_0x4ccef0(_0x4b3be0);

}else{
if(0x3===_0x8cfefc||0x4===_0x8cfefc)return _0x4b3be0['nodeValue'];

}
}else{
for(;
_0x8cfefc=_0x4b3be0[_0x3fd965++];
)_0x1f47fb+=_0x4ccef0(_0x8cfefc);

}return _0x1f47fb;

},_0x297754=_0x531f04['selectors']={
'cacheLength':0x32,'createPseudo':_0x4804be,'match':_0x599b49,'attrHandle':{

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
'ATTR':function(_0x39306b){
return _0x39306b[0x1]=_0x39306b[0x1]['replace'](_0x41e660,_0x4b0531),_0x39306b[0x3]=(_0x39306b[0x3]||_0x39306b[0x4]||_0x39306b[0x5]||'')['replace'](_0x41e660,_0x4b0531),'~='===_0x39306b[0x2]&&(_0x39306b[0x3]='\x20'+_0x39306b[0x3]+'\x20'),_0x39306b['slice'](0x0,0x4);

},'CHILD':function(_0x2c8681){
return _0x2c8681[0x1]=_0x2c8681[0x1]['toLowerCase'](),'nth'===_0x2c8681[0x1]['slice'](0x0,0x3)?(_0x2c8681[0x3]||_0x531f04['error'](_0x2c8681[0x0]),_0x2c8681[0x4]=+(_0x2c8681[0x4]?_0x2c8681[0x5]+(_0x2c8681[0x6]||0x1):0x2*('even'===_0x2c8681[0x3]||'odd'===_0x2c8681[0x3])),_0x2c8681[0x5]=+(_0x2c8681[0x7]+_0x2c8681[0x8]||'odd'===_0x2c8681[0x3])):_0x2c8681[0x3]&&_0x531f04['error'](_0x2c8681[0x0]),_0x2c8681;

},'PSEUDO':function(_0x1132a1){
var _0x2810a6,_0x5f0344=!_0x1132a1[0x6]&&_0x1132a1[0x2];
return _0x599b49['CHILD']['test'](_0x1132a1[0x0])?null:(_0x1132a1[0x3]?_0x1132a1[0x2]=_0x1132a1[0x4]||_0x1132a1[0x5]||'':_0x5f0344&&_0x4df530['test'](_0x5f0344)&&(_0x2810a6=_0x219d0d(_0x5f0344,!0x0))&&(_0x2810a6=_0x5f0344['indexOf'](')',_0x5f0344['length']-_0x2810a6)-_0x5f0344['length'])&&(_0x1132a1[0x0]=_0x1132a1[0x0]['slice'](0x0,_0x2810a6),_0x1132a1[0x2]=_0x5f0344['slice'](0x0,_0x2810a6)),_0x1132a1['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x39b548){
var _0x5bfc72=_0x39b548['replace'](_0x41e660,_0x4b0531)['toLowerCase']();
return'*'===_0x39b548?function(){
return!0x0;

}:function(_0x3a101e){
return _0x3a101e['nodeName']&&_0x3a101e['nodeName']['toLowerCase']()===_0x5bfc72;

};

},'CLASS':function(_0xeda830){
var _0x24f7a9=_0x2fa476[_0xeda830+'\x20'];
return _0x24f7a9||(_0x24f7a9=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0xeda830+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x2fa476(_0xeda830,function(_0x33de3d){
return _0x24f7a9['test']('string'==typeof _0x33de3d['className']&&_0x33de3d['className']||'undefined'!=typeof _0x33de3d['getAttribute']&&_0x33de3d['getAttribute']('class')||'');

});

},'ATTR':function(_0x40af03,_0x47433b,_0x3cffff){
return function(_0x342711){
return _0x342711=_0x531f04['attr'](_0x342711,_0x40af03),null==_0x342711?'!='===_0x47433b:!_0x47433b||(_0x342711+='','='===_0x47433b?_0x342711===_0x3cffff:'!='===_0x47433b?_0x342711!==_0x3cffff:'^='===_0x47433b?_0x3cffff&&0x0===_0x342711['indexOf'](_0x3cffff):'*='===_0x47433b?_0x3cffff&&-0x1<_0x342711['indexOf'](_0x3cffff):'$='===_0x47433b?_0x3cffff&&_0x342711['slice'](-_0x3cffff['length'])===_0x3cffff:'~='===_0x47433b?-0x1<('\x20'+_0x342711['replace'](_0x345725,'\x20')+'\x20')['indexOf'](_0x3cffff):'|='===_0x47433b&&(_0x342711===_0x3cffff||_0x342711['slice'](0x0,_0x3cffff['length']+0x1)===_0x3cffff+'-'));

};

},'CHILD':function(_0x3c6131,_0x5b1b5e,_0x3c94f9,_0x4bfbf0,_0x3e65ea){
var _0x4bb9e2='nth'!==_0x3c6131['slice'](0x0,0x3),_0x34cb3f='last'!==_0x3c6131['slice'](-0x4),_0x19ce83='of-type'===_0x5b1b5e;
return 0x1===_0x4bfbf0&&0x0===_0x3e65ea?function(_0x2028c7){
return!!_0x2028c7['parentNode'];

}:function(_0x426b2a,_0x5c651f,_0x3e5903){
var _0x13ee14,_0x11ec63,_0x4ca11c,_0x5983d8,_0x48c483,_0x4f99b5;
_0x5c651f=_0x4bb9e2!==_0x34cb3f?'nextSibling':'previousSibling';
var _0x19e1de=_0x426b2a['parentNode'],_0x10ea14=_0x19ce83&&_0x426b2a['nodeName']['toLowerCase']();
_0x3e5903=!_0x3e5903&&!_0x19ce83;
var _0x528118=!0x1;
if(_0x19e1de){
if(_0x4bb9e2){
for(;
_0x5c651f;
){
for(_0x5983d8=_0x426b2a;
_0x5983d8=_0x5983d8[_0x5c651f];
)if(_0x19ce83?_0x5983d8['nodeName']['toLowerCase']()===_0x10ea14:0x1===_0x5983d8['nodeType'])return!0x1;
_0x4f99b5=_0x5c651f='only'===_0x3c6131&&!_0x4f99b5&&'nextSibling';

}return!0x0;

}if(_0x4f99b5=[_0x34cb3f?_0x19e1de['firstChild']:_0x19e1de['lastChild']],_0x34cb3f&&_0x3e5903){
_0x5983d8=_0x19e1de,_0x4ca11c=_0x5983d8[_0x5076f9]||(_0x5983d8[_0x5076f9]={

}),_0x11ec63=_0x4ca11c[_0x5983d8['uniqueID']]||(_0x4ca11c[_0x5983d8['uniqueID']]={

}),_0x13ee14=_0x11ec63[_0x3c6131]||[],_0x528118=(_0x48c483=_0x13ee14[0x0]===_0x348fd1&&_0x13ee14[0x1])&&_0x13ee14[0x2];
for(_0x5983d8=_0x48c483&&_0x19e1de['childNodes'][_0x48c483];
_0x5983d8=++_0x48c483&&_0x5983d8&&_0x5983d8[_0x5c651f]||(_0x528118=_0x48c483=0x0)||_0x4f99b5['pop']();
)if(0x1===_0x5983d8['nodeType']&&++_0x528118&&_0x5983d8===_0x426b2a){
_0x11ec63[_0x3c6131]=[_0x348fd1,_0x48c483,_0x528118];
break;

}
}else{
if(_0x3e5903&&(_0x5983d8=_0x426b2a,_0x4ca11c=_0x5983d8[_0x5076f9]||(_0x5983d8[_0x5076f9]={

}),_0x11ec63=_0x4ca11c[_0x5983d8['uniqueID']]||(_0x4ca11c[_0x5983d8['uniqueID']]={

}),_0x13ee14=_0x11ec63[_0x3c6131]||[],_0x48c483=_0x13ee14[0x0]===_0x348fd1&&_0x13ee14[0x1],_0x528118=_0x48c483),!0x1===_0x528118){
for(;
(_0x5983d8=++_0x48c483&&_0x5983d8&&_0x5983d8[_0x5c651f]||(_0x528118=_0x48c483=0x0)||_0x4f99b5['pop']())&&(!(_0x19ce83?_0x5983d8['nodeName']['toLowerCase']()===_0x10ea14:0x1===_0x5983d8['nodeType'])||!++_0x528118||!(_0x3e5903&&(_0x4ca11c=_0x5983d8[_0x5076f9]||(_0x5983d8[_0x5076f9]={

}),_0x11ec63=_0x4ca11c[_0x5983d8['uniqueID']]||(_0x4ca11c[_0x5983d8['uniqueID']]={

}),_0x11ec63[_0x3c6131]=[_0x348fd1,_0x528118]),_0x5983d8===_0x426b2a));
);

}
}return _0x528118-=_0x3e65ea,_0x528118===_0x4bfbf0||0x0===_0x528118%_0x4bfbf0&&0x0<=_0x528118/_0x4bfbf0;

}
};

},'PSEUDO':function(_0x4664d7,_0x35c468){
var _0xfdd409,_0xa04701=_0x297754['pseudos'][_0x4664d7]||_0x297754['setFilters'][_0x4664d7['toLowerCase']()]||_0x531f04['error']('unsupported\x20pseudo:\x20'+_0x4664d7);
return _0xa04701[_0x5076f9]?_0xa04701(_0x35c468):0x1<_0xa04701['length']?(_0xfdd409=[_0x4664d7,_0x4664d7,'',_0x35c468],_0x297754['setFilters']['hasOwnProperty'](_0x4664d7['toLowerCase']())?_0x4804be(function(_0x49b8e9,_0x378d8d){
for(var _0x26702b,_0x257838=_0xa04701(_0x49b8e9,_0x35c468),_0x2e4e68=_0x257838['length'];
_0x2e4e68--;
)_0x26702b=_0x5debc1(_0x49b8e9,_0x257838[_0x2e4e68]),_0x49b8e9[_0x26702b]=!(_0x378d8d[_0x26702b]=_0x257838[_0x2e4e68]);

}):function(_0x427bf9){
return _0xa04701(_0x427bf9,0x0,_0xfdd409);

}):_0xa04701;

}
},'pseudos':{
'not':_0x4804be(function(_0x482552){
var _0x2de729=[],_0x5be963=[],_0x577d24=_0x402d41(_0x482552['replace'](_0x24be72,'$1'));
return _0x577d24[_0x5076f9]?_0x4804be(function(_0x5d3af5,_0x203d1b,_0x323f2f,_0x2bb209){
var _0x4448cf;
_0x323f2f=_0x577d24(_0x5d3af5,null,_0x2bb209,[]);
for(_0x2bb209=_0x5d3af5['length'];
_0x2bb209--;
)(_0x4448cf=_0x323f2f[_0x2bb209])&&(_0x5d3af5[_0x2bb209]=!(_0x203d1b[_0x2bb209]=_0x4448cf));

}):function(_0x1bd12f,_0x5b7846,_0x161053){
return _0x2de729[0x0]=_0x1bd12f,_0x577d24(_0x2de729,null,_0x161053,_0x5be963),_0x2de729[0x0]=null,!_0x5be963['pop']();

};

}),'has':_0x4804be(function(_0x1fa6e1){
return function(_0x47add2){
return 0x0<_0x531f04(_0x1fa6e1,_0x47add2)['length'];

};

}),'contains':_0x4804be(function(_0x5836c){
return _0x5836c=_0x5836c['replace'](_0x41e660,_0x4b0531),function(_0x36b4df){
return-0x1<(_0x36b4df['textContent']||_0x36b4df['innerText']||_0x4ccef0(_0x36b4df))['indexOf'](_0x5836c);

};

}),'lang':_0x4804be(function(_0x45a4c6){
return _0x1f081f['test'](_0x45a4c6||'')||_0x531f04['error']('unsupported\x20lang:\x20'+_0x45a4c6),_0x45a4c6=_0x45a4c6['replace'](_0x41e660,_0x4b0531)['toLowerCase'](),function(_0x402bef){
var _0x5f5d8d;
do if(_0x5f5d8d=_0x370ffc?_0x402bef['lang']:_0x402bef['getAttribute']('xml:lang')||_0x402bef['getAttribute']('lang'))return _0x5f5d8d=_0x5f5d8d['toLowerCase'](),_0x5f5d8d===_0x45a4c6||0x0===_0x5f5d8d['indexOf'](_0x45a4c6+'-');
while((_0x402bef=_0x402bef['parentNode'])&&0x1===_0x402bef['nodeType']);
return!0x1;

};

}),'target':function(_0x4cab8b){
var _0x375ea=_0x524036['location']&&_0x524036['location']['hash'];
return _0x375ea&&_0x375ea['slice'](0x1)===_0x4cab8b['id'];

},'root':function(_0x2e7b80){
return _0x2e7b80===_0x4f323e;

},'focus':function(_0x1aa2bf){
return _0x1aa2bf===_0x280572['activeElement']&&(!_0x280572['hasFocus']||_0x280572['hasFocus']())&&!(!_0x1aa2bf['type']&&!_0x1aa2bf['href']&&!~_0x1aa2bf['tabIndex']);

},'enabled':_0xf9a6e3(!0x1),'disabled':_0xf9a6e3(!0x0),'checked':function(_0x15b447){
var _0x53db38=_0x15b447['nodeName']['toLowerCase']();
return'input'===_0x53db38&&!!_0x15b447['checked']||'option'===_0x53db38&&!!_0x15b447['selected'];

},'selected':function(_0x1509cc){
return _0x1509cc['parentNode']&&_0x1509cc['parentNode']['selectedIndex'],!0x0===_0x1509cc['selected'];

},'empty':function(_0x3d0819){
for(_0x3d0819=_0x3d0819['firstChild'];
_0x3d0819;
_0x3d0819=_0x3d0819['nextSibling'])if(0x6>_0x3d0819['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x1790c5){
return!_0x297754['pseudos']['empty'](_0x1790c5);

},'header':function(_0x134562){
return _0x57899f['test'](_0x134562['nodeName']);

},'input':function(_0x290a30){
return _0x208f3['test'](_0x290a30['nodeName']);

},'button':function(_0x6a8d0){
var _0x423818=_0x6a8d0['nodeName']['toLowerCase']();
return'input'===_0x423818&&'button'===_0x6a8d0['type']||'button'===_0x423818;

},'text':function(_0x41a885){
var _0x1eba6f;
return'input'===_0x41a885['nodeName']['toLowerCase']()&&'text'===_0x41a885['type']&&(null==(_0x1eba6f=_0x41a885['getAttribute']('type'))||'text'===_0x1eba6f['toLowerCase']());

},'first':_0x101149(function(){
return[0x0];

}),'last':_0x101149(function(_0xeff6d9,_0x8d8cd7){
return[_0x8d8cd7-0x1];

}),'eq':_0x101149(function(_0xcc5020,_0x37764f,_0x514c72){
return[0x0>_0x514c72?_0x514c72+_0x37764f:_0x514c72];

}),'even':_0x101149(function(_0x1a0d45,_0x4d9c46){
for(var _0x73783b=0x0;
_0x73783b<_0x4d9c46;
_0x73783b+=0x2)_0x1a0d45['push'](_0x73783b);
return _0x1a0d45;

}),'odd':_0x101149(function(_0x5d002c,_0x46d4a5){
for(var _0x5c6f0d=0x1;
_0x5c6f0d<_0x46d4a5;
_0x5c6f0d+=0x2)_0x5d002c['push'](_0x5c6f0d);
return _0x5d002c;

}),'lt':_0x101149(function(_0x3d41e2,_0x5c1fd2,_0x44c8fe){
for(_0x5c1fd2=0x0>_0x44c8fe?_0x44c8fe+_0x5c1fd2:_0x44c8fe;
0x0<=--_0x5c1fd2;
)_0x3d41e2['push'](_0x5c1fd2);
return _0x3d41e2;

}),'gt':_0x101149(function(_0x2e69df,_0x5c5d68,_0x318870){
for(_0x318870=0x0>_0x318870?_0x318870+_0x5c5d68:_0x318870;
++_0x318870<_0x5c5d68;
)_0x2e69df['push'](_0x318870);
return _0x2e69df;

})
}
},_0x297754['pseudos']['nth']=_0x297754['pseudos']['eq'];
for(_0x2b5228 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x297754['pseudos'][_0x2b5228]=_0x28a918(_0x2b5228);
for(_0x2b5228 in{
'submit':!0x0,'reset':!0x0
})_0x297754['pseudos'][_0x2b5228]=_0xdc0189(_0x2b5228);
_0x5c161c['prototype']=_0x297754['filters']=_0x297754['pseudos'],_0x297754['setFilters']=new _0x5c161c(),_0x219d0d=_0x531f04['tokenize']=function(_0xd446a8,_0x596589){
var _0x27762c,_0x4fb60e,_0x95918a,_0xf8c336,_0x1778a6,_0x2a5e70,_0x4f5c95;
if(_0x1778a6=_0x5d67c9[_0xd446a8+'\x20'])return _0x596589?0x0:_0x1778a6['slice'](0x0);
_0x1778a6=_0xd446a8,_0x2a5e70=[];
for(_0x4f5c95=_0x297754['preFilter'];
_0x1778a6;
){
_0x27762c&&!(_0x4fb60e=_0x1be464['exec'](_0x1778a6))||(_0x4fb60e&&(_0x1778a6=_0x1778a6['slice'](_0x4fb60e[0x0]['length'])||_0x1778a6),_0x2a5e70['push'](_0x95918a=[])),_0x27762c=!0x1,(_0x4fb60e=_0xe1ffd6['exec'](_0x1778a6))&&(_0x27762c=_0x4fb60e['shift'](),_0x95918a['push']({
'value':_0x27762c,'type':_0x4fb60e[0x0]['replace'](_0x24be72,'\x20')
}),_0x1778a6=_0x1778a6['slice'](_0x27762c['length']));
for(_0xf8c336 in _0x297754['filter'])!(_0x4fb60e=_0x599b49[_0xf8c336]['exec'](_0x1778a6))||_0x4f5c95[_0xf8c336]&&!(_0x4fb60e=_0x4f5c95[_0xf8c336](_0x4fb60e))||(_0x27762c=_0x4fb60e['shift'](),_0x95918a['push']({
'value':_0x27762c,'type':_0xf8c336,'matches':_0x4fb60e
}),_0x1778a6=_0x1778a6['slice'](_0x27762c['length']));
if(!_0x27762c)break;

}return _0x596589?_0x1778a6['length']:_0x1778a6?_0x531f04['error'](_0xd446a8):_0x5d67c9(_0xd446a8,_0x2a5e70)['slice'](0x0);

},_0x1d396d=(_0x402d41=_0x531f04['compile']=function(_0x3b4e3c,_0x53be97){
var _0x303cc4,_0x1fe9d7=[],_0x2b407e=[],_0xda9969=_0x34bc57[_0x3b4e3c+'\x20'];
if(!_0xda9969){
_0x53be97||(_0x53be97=_0x219d0d(_0x3b4e3c));
for(_0x303cc4=_0x53be97['length'];
_0x303cc4--;
)_0xda9969=_0x303fe0(_0x53be97[_0x303cc4]),_0xda9969[_0x5076f9]?_0x1fe9d7['push'](_0xda9969):_0x2b407e['push'](_0xda9969);
_0x303cc4=_0x34bc57;
var _0x4a1cff=0x0<_0x1fe9d7['length'],_0x1376e5=0x0<_0x2b407e['length'],_0xda9969=function(_0x5a7c31,_0x2a7008,_0x4219cb,_0x5cdca5,_0x5a26e2){
var _0x138c0f,_0x2709cd,_0x163442,_0x4510f0=0x0,_0x2505b7='0',_0xa9b586=_0x5a7c31&&[],_0x24807b=[],_0x18fa1c=_0x2822ea,_0x156549=_0x5a7c31||_0x1376e5&&_0x297754['find']['TAG']('*',_0x5a26e2),_0x4b0e99=_0x348fd1+=null==_0x18fa1c?0x1:Math['random']()||0.1,_0x1f5f57=_0x156549['length'];
for(_0x5a26e2&&(_0x2822ea=_0x2a7008===_0x280572||_0x2a7008||_0x5a26e2);
_0x2505b7!==_0x1f5f57&&null!=(_0x138c0f=_0x156549[_0x2505b7]);
_0x2505b7++){
if(_0x1376e5&&_0x138c0f){
_0x2709cd=0x0;
for(_0x2a7008||_0x138c0f['ownerDocument']===_0x280572||(_0x4c5933(_0x138c0f),_0x4219cb=!_0x370ffc);
_0x163442=_0x2b407e[_0x2709cd++];
)if(_0x163442(_0x138c0f,_0x2a7008||_0x280572,_0x4219cb)){
_0x5cdca5['push'](_0x138c0f);
break;

}_0x5a26e2&&(_0x348fd1=_0x4b0e99);

}_0x4a1cff&&((_0x138c0f=!_0x163442&&_0x138c0f)&&_0x4510f0--,_0x5a7c31&&_0xa9b586['push'](_0x138c0f));

}if(_0x4510f0+=_0x2505b7,_0x4a1cff&&_0x2505b7!==_0x4510f0){
for(_0x2709cd=0x0;
_0x163442=_0x1fe9d7[_0x2709cd++];
)_0x163442(_0xa9b586,_0x24807b,_0x2a7008,_0x4219cb);
if(_0x5a7c31){
if(0x0<_0x4510f0){
for(;
_0x2505b7--;
)_0xa9b586[_0x2505b7]||_0x24807b[_0x2505b7]||(_0x24807b[_0x2505b7]=_0x1547be['call'](_0x5cdca5));

}_0x24807b=_0x4eddeb(_0x24807b);

}_0x7f211f['apply'](_0x5cdca5,_0x24807b),_0x5a26e2&&!_0x5a7c31&&0x0<_0x24807b['length']&&0x1<_0x4510f0+_0x1fe9d7['length']&&_0x531f04['uniqueSort'](_0x5cdca5);

}return _0x5a26e2&&(_0x348fd1=_0x4b0e99,_0x2822ea=_0x18fa1c),_0xa9b586;

},_0xda9969=_0x4a1cff?_0x4804be(_0xda9969):_0xda9969,_0xda9969=_0x303cc4(_0x3b4e3c,_0xda9969);
_0xda9969['selector']=_0x3b4e3c;

}return _0xda9969;

},_0x5766f1=_0x531f04['select']=function(_0x4cd481,_0x1b0352,_0x3c71a1,_0x501241){
var _0xbff1ba,_0x4c9b73,_0x329659,_0x495a1e,_0x29978a,_0x53142a='function'==typeof _0x4cd481&&_0x4cd481,_0x2bde2b=!_0x501241&&_0x219d0d(_0x4cd481=_0x53142a['selector']||_0x4cd481);
if(_0x3c71a1=_0x3c71a1||[],0x1===_0x2bde2b['length']){
if(_0x4c9b73=_0x2bde2b[0x0]=_0x2bde2b[0x0]['slice'](0x0),0x2<_0x4c9b73['length']&&'ID'===(_0x329659=_0x4c9b73[0x0])['type']&&0x9===_0x1b0352['nodeType']&&_0x370ffc&&_0x297754['relative'][_0x4c9b73[0x1]['type']]){
if(_0x1b0352=(_0x297754['find']['ID'](_0x329659['matches'][0x0]['replace'](_0x41e660,_0x4b0531),_0x1b0352)||[])[0x0],!_0x1b0352)return _0x3c71a1;
_0x53142a&&(_0x1b0352=_0x1b0352['parentNode']),_0x4cd481=_0x4cd481['slice'](_0x4c9b73['shift']()['value']['length']);

}for(_0xbff1ba=_0x599b49['needsContext']['test'](_0x4cd481)?0x0:_0x4c9b73['length'];
_0xbff1ba--&&!(_0x329659=_0x4c9b73[_0xbff1ba],_0x297754['relative'][_0x495a1e=_0x329659['type']]);
)if((_0x29978a=_0x297754['find'][_0x495a1e])&&(_0x501241=_0x29978a(_0x329659['matches'][0x0]['replace'](_0x41e660,_0x4b0531),_0x20feb8['test'](_0x4c9b73[0x0]['type'])&&_0x2ee87e(_0x1b0352['parentNode'])||_0x1b0352))){
if(_0x4c9b73['splice'](_0xbff1ba,0x1),_0x4cd481=_0x501241['length']&&_0x391ee1(_0x4c9b73),!_0x4cd481)return _0x7f211f['apply'](_0x3c71a1,_0x501241),_0x3c71a1;
break;

}
}return(_0x53142a||_0x402d41(_0x4cd481,_0x2bde2b))(_0x501241,_0x1b0352,!_0x370ffc,_0x3c71a1,!_0x1b0352||_0x20feb8['test'](_0x4cd481)&&_0x2ee87e(_0x1b0352['parentNode'])||_0x1b0352),_0x3c71a1;

},_0x21ff66['sortStable']=_0x5076f9['split']('')['sort'](_0x1760c1)['join']('')===_0x5076f9,_0x21ff66['detectDuplicates']=!!_0x23eefb,_0x4c5933(),_0x21ff66['sortDetached']=_0x587a36(function(_0x2c9b23){
return 0x1&_0x2c9b23['compareDocumentPosition'](_0x280572['createElement']('fieldset'));

}),_0x587a36(function(_0x603283){
return _0x603283['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x603283['firstChild']['getAttribute']('href');

})||_0x28cf49('type|href|height|width',function(_0x281814,_0x645750,_0x11fc41){
if(!_0x11fc41)return _0x281814['getAttribute'](_0x645750,'type'===_0x645750['toLowerCase']()?0x1:0x2);

}),_0x21ff66['attributes']&&_0x587a36(function(_0x4d7a73){
return _0x4d7a73['innerHTML']='<input/>',_0x4d7a73['firstChild']['setAttribute']('value',''),''===_0x4d7a73['firstChild']['getAttribute']('value');

})||_0x28cf49('value',function(_0x44e931,_0x19809f,_0x1a9d93){
if(!_0x1a9d93&&'input'===_0x44e931['nodeName']['toLowerCase']())return _0x44e931['defaultValue'];

}),_0x587a36(function(_0x58cf0f){
return null==_0x58cf0f['getAttribute']('disabled');

})||_0x28cf49('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x3fc893,_0x3152bf,_0x2c3b49){
var _0x49a2be;
if(!_0x2c3b49)return!0x0===_0x3fc893[_0x3152bf]?_0x3152bf['toLowerCase']():(_0x49a2be=_0x3fc893['getAttributeNode'](_0x3152bf))&&_0x49a2be['specified']?_0x49a2be['value']:null;

}),_0x531f04),_0x1e4b6b['find']=_0x1d396d,_0x1e4b6b['expr']=_0x1d396d['selectors'],_0x1e4b6b['expr'][':']=_0x1e4b6b['expr']['pseudos'],_0x1e4b6b['uniqueSort']=_0x1e4b6b['unique']=_0x1d396d['uniqueSort'],_0x1e4b6b['text']=_0x1d396d['getText'],_0x1e4b6b['isXMLDoc']=_0x1d396d['isXML'],_0x1e4b6b['contains']=_0x1d396d['contains'],_0x1e4b6b['escapeSelector']=_0x1d396d['escape'];
var _0x59f2b0=function(_0x1b5224,_0x2a7ec5,_0x3792f1){
for(var _0xb13151=[],_0x37fff2=void 0x0!==_0x3792f1;
(_0x1b5224=_0x1b5224[_0x2a7ec5])&&0x9!==_0x1b5224['nodeType'];
)if(0x1===_0x1b5224['nodeType']){
if(_0x37fff2&&_0x1e4b6b(_0x1b5224)['is'](_0x3792f1))break;
_0xb13151['push'](_0x1b5224);

}return _0xb13151;

},_0x1cf09a=function(_0x1565d4,_0x38707e){
for(var _0x2d1a22=[];
_0x1565d4;
_0x1565d4=_0x1565d4['nextSibling'])0x1===_0x1565d4['nodeType']&&_0x1565d4!==_0x38707e&&_0x2d1a22['push'](_0x1565d4);
return _0x2d1a22;

},_0x3ba265=_0x1e4b6b['expr']['match']['needsContext'],_0xd39f5f=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x326f60=/^.[^:#\[\.,]*$/;
_0x1e4b6b['filter']=function(_0x332579,_0x2868b1,_0x3074b0){
var _0x1ab1a0=_0x2868b1[0x0];
return _0x3074b0&&(_0x332579=':not('+_0x332579+')'),0x1===_0x2868b1['length']&&0x1===_0x1ab1a0['nodeType']?_0x1e4b6b['find']['matchesSelector'](_0x1ab1a0,_0x332579)?[_0x1ab1a0]:[]:_0x1e4b6b['find']['matches'](_0x332579,_0x1e4b6b['grep'](_0x2868b1,function(_0x5e5077){
return 0x1===_0x5e5077['nodeType'];

}));

},_0x1e4b6b['fn']['extend']({
'find':function(_0x289160){
var _0x122daa,_0x5033ae,_0x599b56=this['length'],_0x22787b=this;
if('string'!=typeof _0x289160)return this['pushStack'](_0x1e4b6b(_0x289160)['filter'](function(){
for(_0x122daa=0x0;
_0x122daa<_0x599b56;
_0x122daa++)if(_0x1e4b6b['contains'](_0x22787b[_0x122daa],this))return!0x0;

}));
_0x5033ae=this['pushStack']([]);
for(_0x122daa=0x0;
_0x122daa<_0x599b56;
_0x122daa++)_0x1e4b6b['find'](_0x289160,_0x22787b[_0x122daa],_0x5033ae);
return 0x1<_0x599b56?_0x1e4b6b['uniqueSort'](_0x5033ae):_0x5033ae;

},'filter':function(_0x5c3dde){
return this['pushStack'](_0x33b14b(this,_0x5c3dde||[],!0x1));

},'not':function(_0x20e59f){
return this['pushStack'](_0x33b14b(this,_0x20e59f||[],!0x0));

},'is':function(_0x3d285a){
return!!_0x33b14b(this,'string'==typeof _0x3d285a&&_0x3ba265['test'](_0x3d285a)?_0x1e4b6b(_0x3d285a):_0x3d285a||[],!0x1)['length'];

}
});
var _0x5e3704,_0x58293a=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x1e4b6b['fn']['init']=function(_0x49219d,_0x1605bd,_0x196b04){
var _0x1d0dab,_0x1bd5dd;
if(!_0x49219d)return this;
if(_0x196b04=_0x196b04||_0x5e3704,'string'==typeof _0x49219d){
if(_0x1d0dab='<'===_0x49219d[0x0]&&'>'===_0x49219d[_0x49219d['length']-0x1]&&0x3<=_0x49219d['length']?[null,_0x49219d,null]:_0x58293a['exec'](_0x49219d),!_0x1d0dab||!_0x1d0dab[0x1]&&_0x1605bd)return!_0x1605bd||_0x1605bd['jquery']?(_0x1605bd||_0x196b04)['find'](_0x49219d):this['constructor'](_0x1605bd)['find'](_0x49219d);
if(_0x1d0dab[0x1]){
if(_0x1605bd=_0x1605bd instanceof _0x1e4b6b?_0x1605bd[0x0]:_0x1605bd,_0x1e4b6b['merge'](this,_0x1e4b6b['parseHTML'](_0x1d0dab[0x1],_0x1605bd&&_0x1605bd['nodeType']?_0x1605bd['ownerDocument']||_0x1605bd:_0x5db6e3,!0x0)),_0xd39f5f['test'](_0x1d0dab[0x1])&&_0x1e4b6b['isPlainObject'](_0x1605bd)){
for(_0x1d0dab in _0x1605bd)_0x1e4b6b['isFunction'](this[_0x1d0dab])?this[_0x1d0dab](_0x1605bd[_0x1d0dab]):this['attr'](_0x1d0dab,_0x1605bd[_0x1d0dab]);

}return this;

}return _0x1bd5dd=_0x5db6e3['getElementById'](_0x1d0dab[0x2]),_0x1bd5dd&&(this[0x0]=_0x1bd5dd,this['length']=0x1),this;

}return _0x49219d['nodeType']?(this[0x0]=_0x49219d,this['length']=0x1,this):_0x1e4b6b['isFunction'](_0x49219d)?void 0x0!==_0x196b04['ready']?_0x196b04['ready'](_0x49219d):_0x49219d(_0x1e4b6b):_0x1e4b6b['makeArray'](_0x49219d,this);

})['prototype']=_0x1e4b6b['fn'],_0x5e3704=_0x1e4b6b(_0x5db6e3);
var _0x5af3eb=/^(?:parents|prev(?:Until|All))/,_0x3cf297={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x1e4b6b['fn']['extend']({
'has':function(_0x21efe2){
var _0x5619d2=_0x1e4b6b(_0x21efe2,this),_0x135e3d=_0x5619d2['length'];
return this['filter'](function(){
for(var _0x518e20=0x0;
_0x518e20<_0x135e3d;
_0x518e20++)if(_0x1e4b6b['contains'](this,_0x5619d2[_0x518e20]))return!0x0;

});

},'closest':function(_0x342efd,_0x4b9ea5){
var _0x4a81a6,_0x5e7cd6=0x0,_0x3ffcf8=this['length'],_0x4c6b3f=[],_0x50172a='string'!=typeof _0x342efd&&_0x1e4b6b(_0x342efd);
if(!_0x3ba265['test'](_0x342efd)){
for(;
_0x5e7cd6<_0x3ffcf8;
_0x5e7cd6++)for(_0x4a81a6=this[_0x5e7cd6];
_0x4a81a6&&_0x4a81a6!==_0x4b9ea5;
_0x4a81a6=_0x4a81a6['parentNode'])if(0xb>_0x4a81a6['nodeType']&&(_0x50172a?-0x1<_0x50172a['index'](_0x4a81a6):0x1===_0x4a81a6['nodeType']&&_0x1e4b6b['find']['matchesSelector'](_0x4a81a6,_0x342efd))){
_0x4c6b3f['push'](_0x4a81a6);
break;

}
}return this['pushStack'](0x1<_0x4c6b3f['length']?_0x1e4b6b['uniqueSort'](_0x4c6b3f):_0x4c6b3f);

},'index':function(_0xb4b95e){
return _0xb4b95e?'string'==typeof _0xb4b95e?_0x474246['call'](_0x1e4b6b(_0xb4b95e),this[0x0]):_0x474246['call'](this,_0xb4b95e['jquery']?_0xb4b95e[0x0]:_0xb4b95e):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x132d13,_0x21936c){
return this['pushStack'](_0x1e4b6b['uniqueSort'](_0x1e4b6b['merge'](this['get'](),_0x1e4b6b(_0x132d13,_0x21936c))));

},'addBack':function(_0x199f4c){
return this['add'](null==_0x199f4c?this['prevObject']:this['prevObject']['filter'](_0x199f4c));

}
}),_0x1e4b6b['each']({
'parent':function(_0x17a4bf){
return(_0x17a4bf=_0x17a4bf['parentNode'])&&0xb!==_0x17a4bf['nodeType']?_0x17a4bf:null;

},'parents':function(_0x40a0ac){
return _0x59f2b0(_0x40a0ac,'parentNode');

},'parentsUntil':function(_0x576ef7,_0x42ca9a,_0x778c33){
return _0x59f2b0(_0x576ef7,'parentNode',_0x778c33);

},'next':function(_0x3a3e72){
return _0x1245bb(_0x3a3e72,'nextSibling');

},'prev':function(_0xe92795){
return _0x1245bb(_0xe92795,'previousSibling');

},'nextAll':function(_0x6aa7e0){
return _0x59f2b0(_0x6aa7e0,'nextSibling');

},'prevAll':function(_0x5da860){
return _0x59f2b0(_0x5da860,'previousSibling');

},'nextUntil':function(_0x1b05db,_0x358014,_0x4c5cb2){
return _0x59f2b0(_0x1b05db,'nextSibling',_0x4c5cb2);

},'prevUntil':function(_0x34ba4c,_0x3c60ee,_0x38bff2){
return _0x59f2b0(_0x34ba4c,'previousSibling',_0x38bff2);

},'siblings':function(_0x30f59d){
return _0x1cf09a((_0x30f59d['parentNode']||{

})['firstChild'],_0x30f59d);

},'children':function(_0xdf514f){
return _0x1cf09a(_0xdf514f['firstChild']);

},'contents':function(_0x416b9c){
return _0x5ef0da(_0x416b9c,'iframe')?_0x416b9c['contentDocument']:(_0x5ef0da(_0x416b9c,'template')&&(_0x416b9c=_0x416b9c['content']||_0x416b9c),_0x1e4b6b['merge']([],_0x416b9c['childNodes']));

}
},function(_0x5c76cc,_0x36dfbb){
_0x1e4b6b['fn'][_0x5c76cc]=function(_0x1bc74c,_0x3281e2){
var _0xe41dce=_0x1e4b6b['map'](this,_0x36dfbb,_0x1bc74c);
return'Until'!==_0x5c76cc['slice'](-0x5)&&(_0x3281e2=_0x1bc74c),_0x3281e2&&'string'==typeof _0x3281e2&&(_0xe41dce=_0x1e4b6b['filter'](_0x3281e2,_0xe41dce)),0x1<this['length']&&(_0x3cf297[_0x5c76cc]||_0x1e4b6b['uniqueSort'](_0xe41dce),_0x5af3eb['test'](_0x5c76cc)&&_0xe41dce['reverse']()),this['pushStack'](_0xe41dce);

};

});
var _0xb6e2c1=/[^\x20\t\r\n\f]+/g;
_0x1e4b6b['Callbacks']=function(_0xc1f6a6){
var _0x264703;
if('string'==typeof _0xc1f6a6){
var _0x1c1e06={

};
_0x264703=(_0x1e4b6b['each'](_0xc1f6a6['match'](_0xb6e2c1)||[],function(_0x273bf6,_0x4cd3af){
_0x1c1e06[_0x4cd3af]=!0x0;

}),_0x1c1e06);

}else _0x264703=_0x1e4b6b['extend']({

},_0xc1f6a6);
_0xc1f6a6=_0x264703;
var _0x3bd685,_0x66883d,_0x7050e,_0x54ddb4,_0x1f0fa6=[],_0x2084b9=[],_0x370444=-0x1,_0x3f958b=function(){
_0x54ddb4=_0x54ddb4||_0xc1f6a6['once'];
for(_0x7050e=_0x3bd685=!0x0;
_0x2084b9['length'];
_0x370444=-0x1)for(_0x66883d=_0x2084b9['shift']();
++_0x370444<_0x1f0fa6['length'];
)!0x1===_0x1f0fa6[_0x370444]['apply'](_0x66883d[0x0],_0x66883d[0x1])&&_0xc1f6a6['stopOnFalse']&&(_0x370444=_0x1f0fa6['length'],_0x66883d=!0x1);
_0xc1f6a6['memory']||(_0x66883d=!0x1),_0x3bd685=!0x1,_0x54ddb4&&(_0x1f0fa6=_0x66883d?[]:'');

},_0x282052={
'add':function(){
return _0x1f0fa6&&(_0x66883d&&!_0x3bd685&&(_0x370444=_0x1f0fa6['length']-0x1,_0x2084b9['push'](_0x66883d)),function _0x5946b6(_0x3cc47a){
_0x1e4b6b['each'](_0x3cc47a,function(_0xb2247c,_0x2895de){
_0x1e4b6b['isFunction'](_0x2895de)?_0xc1f6a6['unique']&&_0x282052['has'](_0x2895de)||_0x1f0fa6['push'](_0x2895de):_0x2895de&&_0x2895de['length']&&'string'!==_0x1e4b6b['type'](_0x2895de)&&_0x5946b6(_0x2895de);

});

}(arguments),_0x66883d&&!_0x3bd685&&_0x3f958b()),this;

},'remove':function(){
return _0x1e4b6b['each'](arguments,function(_0x5c4a0c,_0x256dee){
for(var _0x50fb32;
-0x1<(_0x50fb32=_0x1e4b6b['inArray'](_0x256dee,_0x1f0fa6,_0x50fb32));
)_0x1f0fa6['splice'](_0x50fb32,0x1),_0x50fb32<=_0x370444&&_0x370444--;

}),this;

},'has':function(_0x27e886){
return _0x27e886?-0x1<_0x1e4b6b['inArray'](_0x27e886,_0x1f0fa6):0x0<_0x1f0fa6['length'];

},'empty':function(){
return _0x1f0fa6&&(_0x1f0fa6=[]),this;

},'disable':function(){
return _0x54ddb4=_0x2084b9=[],_0x1f0fa6=_0x66883d='',this;

},'disabled':function(){
return!_0x1f0fa6;

},'lock':function(){
return _0x54ddb4=_0x2084b9=[],_0x66883d||_0x3bd685||(_0x1f0fa6=_0x66883d=''),this;

},'locked':function(){
return!!_0x54ddb4;

},'fireWith':function(_0x218208,_0x509768){
return _0x54ddb4||(_0x509768=_0x509768||[],_0x509768=[_0x218208,_0x509768['slice']?_0x509768['slice']():_0x509768],_0x2084b9['push'](_0x509768),_0x3bd685||_0x3f958b()),this;

},'fire':function(){
return _0x282052['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x7050e;

}
};
return _0x282052;

},_0x1e4b6b['extend']({
'Deferred':function(_0x159607){
var _0x479b06=[['notify','progress',_0x1e4b6b['Callbacks']('memory'),_0x1e4b6b['Callbacks']('memory'),0x2],['resolve','done',_0x1e4b6b['Callbacks']('once\x20memory'),_0x1e4b6b['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x1e4b6b['Callbacks']('once\x20memory'),_0x1e4b6b['Callbacks']('once\x20memory'),0x1,'rejected']],_0x74accd='pending',_0xf23c0f={
'state':function(){
return _0x74accd;

},'always':function(){
return _0x1666e9['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x41abd5){
return _0xf23c0f['then'](null,_0x41abd5);

},'pipe':function(){
var _0x420988=arguments;
return _0x1e4b6b['Deferred'](function(_0x5eea94){
_0x1e4b6b['each'](_0x479b06,function(_0x286567,_0x105c46){
var _0x54bb93=_0x1e4b6b['isFunction'](_0x420988[_0x105c46[0x4]])&&_0x420988[_0x105c46[0x4]];
_0x1666e9[_0x105c46[0x1]](function(){
var _0x4f9d27=_0x54bb93&&_0x54bb93['apply'](this,arguments);
_0x4f9d27&&_0x1e4b6b['isFunction'](_0x4f9d27['promise'])?_0x4f9d27['promise']()['progress'](_0x5eea94['notify'])['done'](_0x5eea94['resolve'])['fail'](_0x5eea94['reject']):_0x5eea94[_0x105c46[0x0]+'With'](this,_0x54bb93?[_0x4f9d27]:arguments);

});

}),_0x420988=null;

})['promise']();

},'then':function(_0x31c4d9,_0x346647,_0x3a058c){
function _0x454d6a(_0x4c6926,_0xdfb649,_0x4063f9,_0x3fc84d){
return function(){
var _0x2ff5f6=this,_0x4413dc=arguments,_0x3b930d=function(){
var _0x4aa015,_0x4f60b1;
if(!(_0x4c6926<_0x3fb217)){
if(_0x4aa015=_0x4063f9['apply'](_0x2ff5f6,_0x4413dc),_0x4aa015===_0xdfb649['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x4f60b1=_0x4aa015&&('object'==typeof _0x4aa015||'function'==typeof _0x4aa015)&&_0x4aa015['then'],_0x1e4b6b['isFunction'](_0x4f60b1)?_0x3fc84d?_0x4f60b1['call'](_0x4aa015,_0x454d6a(_0x3fb217,_0xdfb649,_0x13fccf,_0x3fc84d),_0x454d6a(_0x3fb217,_0xdfb649,_0x2e65eb,_0x3fc84d)):(_0x3fb217++,_0x4f60b1['call'](_0x4aa015,_0x454d6a(_0x3fb217,_0xdfb649,_0x13fccf,_0x3fc84d),_0x454d6a(_0x3fb217,_0xdfb649,_0x2e65eb,_0x3fc84d),_0x454d6a(_0x3fb217,_0xdfb649,_0x13fccf,_0xdfb649['notifyWith']))):(_0x4063f9!==_0x13fccf&&(_0x2ff5f6=void 0x0,_0x4413dc=[_0x4aa015]),(_0x3fc84d||_0xdfb649['resolveWith'])(_0x2ff5f6,_0x4413dc));

}
},_0x3857be=_0x3fc84d?_0x3b930d:function(){
try{
_0x3b930d();

}catch(_0x3d9450){
_0x1e4b6b['Deferred']['exceptionHook']&&_0x1e4b6b['Deferred']['exceptionHook'](_0x3d9450,_0x3857be['stackTrace']),_0x4c6926+0x1>=_0x3fb217&&(_0x4063f9!==_0x2e65eb&&(_0x2ff5f6=void 0x0,_0x4413dc=[_0x3d9450]),_0xdfb649['rejectWith'](_0x2ff5f6,_0x4413dc));

}
};
_0x4c6926?_0x3857be():(_0x1e4b6b['Deferred']['getStackHook']&&(_0x3857be['stackTrace']=_0x1e4b6b['Deferred']['getStackHook']()),_0x84dc0d['setTimeout'](_0x3857be));

};

}var _0x3fb217=0x0;
return _0x1e4b6b['Deferred'](function(_0x1f7c7c){
_0x479b06[0x0][0x3]['add'](_0x454d6a(0x0,_0x1f7c7c,_0x1e4b6b['isFunction'](_0x3a058c)?_0x3a058c:_0x13fccf,_0x1f7c7c['notifyWith'])),_0x479b06[0x1][0x3]['add'](_0x454d6a(0x0,_0x1f7c7c,_0x1e4b6b['isFunction'](_0x31c4d9)?_0x31c4d9:_0x13fccf)),_0x479b06[0x2][0x3]['add'](_0x454d6a(0x0,_0x1f7c7c,_0x1e4b6b['isFunction'](_0x346647)?_0x346647:_0x2e65eb));

})['promise']();

},'promise':function(_0x14688){
return null!=_0x14688?_0x1e4b6b['extend'](_0x14688,_0xf23c0f):_0xf23c0f;

}
},_0x1666e9={

};
return _0x1e4b6b['each'](_0x479b06,function(_0x335948,_0x9abe16){
var _0x5a3022=_0x9abe16[0x2],_0x223c31=_0x9abe16[0x5];
_0xf23c0f[_0x9abe16[0x1]]=_0x5a3022['add'],_0x223c31&&_0x5a3022['add'](function(){
_0x74accd=_0x223c31;

},_0x479b06[0x3-_0x335948][0x2]['disable'],_0x479b06[0x0][0x2]['lock']),_0x5a3022['add'](_0x9abe16[0x3]['fire']),_0x1666e9[_0x9abe16[0x0]]=function(){
return _0x1666e9[_0x9abe16[0x0]+'With'](this===_0x1666e9?void 0x0:this,arguments),this;

},_0x1666e9[_0x9abe16[0x0]+'With']=_0x5a3022['fireWith'];

}),_0xf23c0f['promise'](_0x1666e9),_0x159607&&_0x159607['call'](_0x1666e9,_0x1666e9),_0x1666e9;

},'when':function(_0x48c2b9){
var _0x3e5f0b=arguments['length'],_0x18b11b=_0x3e5f0b,_0x71e1b7=Array(_0x18b11b),_0x3e0fe0=_0x233a38['call'](arguments),_0x581f9f=_0x1e4b6b['Deferred'](),_0x3d1ae0=function(_0x5f4a3a){
return function(_0x4a52fb){
_0x71e1b7[_0x5f4a3a]=this,_0x3e0fe0[_0x5f4a3a]=0x1<arguments['length']?_0x233a38['call'](arguments):_0x4a52fb,--_0x3e5f0b||_0x581f9f['resolveWith'](_0x71e1b7,_0x3e0fe0);

};

};
if(0x1>=_0x3e5f0b&&(_0x30ffee(_0x48c2b9,_0x581f9f['done'](_0x3d1ae0(_0x18b11b))['resolve'],_0x581f9f['reject'],!_0x3e5f0b),'pending'===_0x581f9f['state']()||_0x1e4b6b['isFunction'](_0x3e0fe0[_0x18b11b]&&_0x3e0fe0[_0x18b11b]['then'])))return _0x581f9f['then']();
for(;
_0x18b11b--;
)_0x30ffee(_0x3e0fe0[_0x18b11b],_0x3d1ae0(_0x18b11b),_0x581f9f['reject']);
return _0x581f9f['promise']();

}
});
var _0x4a1881=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x1e4b6b['Deferred']['exceptionHook']=function(_0x2ba950,_0x11cc53){
_0x84dc0d['console']&&_0x84dc0d['console']['warn']&&_0x2ba950&&_0x4a1881['test'](_0x2ba950['name'])&&_0x84dc0d['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x2ba950['message'],_0x2ba950['stack'],_0x11cc53);

},_0x1e4b6b['readyException']=function(_0x1c20a2){
_0x84dc0d['setTimeout'](function(){
throw _0x1c20a2;

});

};
var _0x4bf9ff=_0x1e4b6b['Deferred']();
_0x1e4b6b['fn']['ready']=function(_0x5343ee){
return _0x4bf9ff['then'](_0x5343ee)['catch'](function(_0x49550d){
_0x1e4b6b['readyException'](_0x49550d);

}),this;

},_0x1e4b6b['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x5c0c3b){
(!0x0===_0x5c0c3b?--_0x1e4b6b['readyWait']:_0x1e4b6b['isReady'])||(_0x1e4b6b['isReady']=!0x0,!0x0!==_0x5c0c3b&&0x0<--_0x1e4b6b['readyWait']||_0x4bf9ff['resolveWith'](_0x5db6e3,[_0x1e4b6b]));

}
}),_0x1e4b6b['ready']['then']=_0x4bf9ff['then'],'complete'===_0x5db6e3['readyState']||'loading'!==_0x5db6e3['readyState']&&!_0x5db6e3['documentElement']['doScroll']?_0x84dc0d['setTimeout'](_0x1e4b6b['ready']):(_0x5db6e3['addEventListener']('DOMContentLoaded',_0x40c33c),_0x84dc0d['addEventListener']('load',_0x40c33c));
var _0x4746a3=function(_0x468363,_0x19c52a,_0x329d9a,_0xa4d220,_0x289ff6,_0x35f102,_0x3008fe){
var _0x5f041d=0x0,_0x1869fa=_0x468363['length'],_0x4f1199=null==_0x329d9a;
if('object'===_0x1e4b6b['type'](_0x329d9a)){
for(_0x5f041d in(_0x289ff6=!0x0,_0x329d9a))_0x4746a3(_0x468363,_0x19c52a,_0x5f041d,_0x329d9a[_0x5f041d],!0x0,_0x35f102,_0x3008fe);

}else{
if(void 0x0!==_0xa4d220&&(_0x289ff6=!0x0,_0x1e4b6b['isFunction'](_0xa4d220)||(_0x3008fe=!0x0),_0x4f1199&&(_0x3008fe?(_0x19c52a['call'](_0x468363,_0xa4d220),_0x19c52a=null):(_0x4f1199=_0x19c52a,_0x19c52a=function(_0x124846,_0x14d248,_0x2d5c12){
return _0x4f1199['call'](_0x1e4b6b(_0x124846),_0x2d5c12);

})),_0x19c52a)){
for(;
_0x5f041d<_0x1869fa;
_0x5f041d++)_0x19c52a(_0x468363[_0x5f041d],_0x329d9a,_0x3008fe?_0xa4d220:_0xa4d220['call'](_0x468363[_0x5f041d],_0x5f041d,_0x19c52a(_0x468363[_0x5f041d],_0x329d9a)));

}
}return _0x289ff6?_0x468363:_0x4f1199?_0x19c52a['call'](_0x468363):_0x1869fa?_0x19c52a(_0x468363[0x0],_0x329d9a):_0x35f102;

},_0x47b7d3=function(_0x4b5d66){
return 0x1===_0x4b5d66['nodeType']||0x9===_0x4b5d66['nodeType']||!+_0x4b5d66['nodeType'];

};
_0x33f7e1['uid']=0x1,_0x33f7e1['prototype']={
'cache':function(_0x5e96a4){
var _0xe6fb2e=_0x5e96a4[this['expando']];
return _0xe6fb2e||(_0xe6fb2e={

},_0x47b7d3(_0x5e96a4)&&(_0x5e96a4['nodeType']?_0x5e96a4[this['expando']]=_0xe6fb2e:Object['defineProperty'](_0x5e96a4,this['expando'],{
'value':_0xe6fb2e,'configurable':!0x0
}))),_0xe6fb2e;

},'set':function(_0x410785,_0x14b25b,_0x766b08){
var _0x5e3730;
_0x410785=this['cache'](_0x410785);
if('string'==typeof _0x14b25b)_0x410785[_0x1e4b6b['camelCase'](_0x14b25b)]=_0x766b08;
else{
for(_0x5e3730 in _0x14b25b)_0x410785[_0x1e4b6b['camelCase'](_0x5e3730)]=_0x14b25b[_0x5e3730];

}return _0x410785;

},'get':function(_0x5e350d,_0x42e1d1){
return void 0x0===_0x42e1d1?this['cache'](_0x5e350d):_0x5e350d[this['expando']]&&_0x5e350d[this['expando']][_0x1e4b6b['camelCase'](_0x42e1d1)];

},'access':function(_0x21ce48,_0x20e931,_0x2d1a40){
return void 0x0===_0x20e931||_0x20e931&&'string'==typeof _0x20e931&&void 0x0===_0x2d1a40?this['get'](_0x21ce48,_0x20e931):(this['set'](_0x21ce48,_0x20e931,_0x2d1a40),void 0x0!==_0x2d1a40?_0x2d1a40:_0x20e931);

},'remove':function(_0x229483,_0xe3964a){
var _0x46e230,_0x44d487=_0x229483[this['expando']];
if(void 0x0!==_0x44d487){
if(void 0x0!==_0xe3964a){
Array['isArray'](_0xe3964a)?_0xe3964a=_0xe3964a['map'](_0x1e4b6b['camelCase']):(_0xe3964a=_0x1e4b6b['camelCase'](_0xe3964a),_0xe3964a=_0xe3964a in _0x44d487?[_0xe3964a]:_0xe3964a['match'](_0xb6e2c1)||[]);
for(_0x46e230=_0xe3964a['length'];
_0x46e230--;
)delete _0x44d487[_0xe3964a[_0x46e230]];

}(void 0x0===_0xe3964a||_0x1e4b6b['isEmptyObject'](_0x44d487))&&(_0x229483['nodeType']?_0x229483[this['expando']]=void 0x0:delete _0x229483[this['expando']]);

}
},'hasData':function(_0x3dc8fa){
return _0x3dc8fa=_0x3dc8fa[this['expando']],void 0x0!==_0x3dc8fa&&!_0x1e4b6b['isEmptyObject'](_0x3dc8fa);

}
};
var _0x3db7e7=new _0x33f7e1(),_0x263dd8=new _0x33f7e1(),_0x569ed1=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x2f523e=/[A-Z]/g;
_0x1e4b6b['extend']({
'hasData':function(_0x44b6a0){
return _0x263dd8['hasData'](_0x44b6a0)||_0x3db7e7['hasData'](_0x44b6a0);

},'data':function(_0x429543,_0x146911,_0x1e40f7){
return _0x263dd8['access'](_0x429543,_0x146911,_0x1e40f7);

},'removeData':function(_0x1cff4a,_0x5b8da6){
_0x263dd8['remove'](_0x1cff4a,_0x5b8da6);

},'_data':function(_0x5d4f1b,_0x297c35,_0x2f04d8){
return _0x3db7e7['access'](_0x5d4f1b,_0x297c35,_0x2f04d8);

},'_removeData':function(_0x328b97,_0x2e4151){
_0x3db7e7['remove'](_0x328b97,_0x2e4151);

}
}),_0x1e4b6b['fn']['extend']({
'data':function(_0x412674,_0x30220c){
var _0x5abcb7,_0x257e2d,_0x260b68,_0x512ca0=this[0x0],_0x38e9b4=_0x512ca0&&_0x512ca0['attributes'];
if(void 0x0===_0x412674){
if(this['length']&&(_0x260b68=_0x263dd8['get'](_0x512ca0),0x1===_0x512ca0['nodeType']&&!_0x3db7e7['get'](_0x512ca0,'hasDataAttrs'))){
for(_0x5abcb7=_0x38e9b4['length'];
_0x5abcb7--;
)_0x38e9b4[_0x5abcb7]&&(_0x257e2d=_0x38e9b4[_0x5abcb7]['name'],0x0===_0x257e2d['indexOf']('data-')&&(_0x257e2d=_0x1e4b6b['camelCase'](_0x257e2d['slice'](0x5)),_0x56f42c(_0x512ca0,_0x257e2d,_0x260b68[_0x257e2d])));
_0x3db7e7['set'](_0x512ca0,'hasDataAttrs',!0x0);

}return _0x260b68;

}return'object'==typeof _0x412674?this['each'](function(){
_0x263dd8['set'](this,_0x412674);

}):_0x4746a3(this,function(_0x18b6bc){
var _0x3b06a0;
if(_0x512ca0&&void 0x0===_0x18b6bc){
if((_0x3b06a0=_0x263dd8['get'](_0x512ca0,_0x412674),void 0x0!==_0x3b06a0)||(_0x3b06a0=_0x56f42c(_0x512ca0,_0x412674),void 0x0!==_0x3b06a0))return _0x3b06a0;

}else this['each'](function(){
_0x263dd8['set'](this,_0x412674,_0x18b6bc);

});

},null,_0x30220c,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x523fd4){
return this['each'](function(){
_0x263dd8['remove'](this,_0x523fd4);

});

}
}),_0x1e4b6b['extend']({
'queue':function(_0xba0cb4,_0xaf3f29,_0x5d395a){
var _0x3a8750;
if(_0xba0cb4)return _0xaf3f29=(_0xaf3f29||'fx')+'queue',_0x3a8750=_0x3db7e7['get'](_0xba0cb4,_0xaf3f29),_0x5d395a&&(!_0x3a8750||Array['isArray'](_0x5d395a)?_0x3a8750=_0x3db7e7['access'](_0xba0cb4,_0xaf3f29,_0x1e4b6b['makeArray'](_0x5d395a)):_0x3a8750['push'](_0x5d395a)),_0x3a8750||[];

},'dequeue':function(_0x10a69c,_0x1ebb89){
_0x1ebb89=_0x1ebb89||'fx';
var _0x2396f4=_0x1e4b6b['queue'](_0x10a69c,_0x1ebb89),_0x3a35a5=_0x2396f4['length'],_0x13b06d=_0x2396f4['shift'](),_0x3f0113=_0x1e4b6b['_queueHooks'](_0x10a69c,_0x1ebb89),_0x2e9a0f=function(){
_0x1e4b6b['dequeue'](_0x10a69c,_0x1ebb89);

};
'inprogress'===_0x13b06d&&(_0x13b06d=_0x2396f4['shift'](),_0x3a35a5--),_0x13b06d&&('fx'===_0x1ebb89&&_0x2396f4['unshift']('inprogress'),delete _0x3f0113['stop'],_0x13b06d['call'](_0x10a69c,_0x2e9a0f,_0x3f0113)),!_0x3a35a5&&_0x3f0113&&_0x3f0113['empty']['fire']();

},'_queueHooks':function(_0x40169e,_0x3bac14){
var _0xd4be3f=_0x3bac14+'queueHooks';
return _0x3db7e7['get'](_0x40169e,_0xd4be3f)||_0x3db7e7['access'](_0x40169e,_0xd4be3f,{
'empty':_0x1e4b6b['Callbacks']('once\x20memory')['add'](function(){
_0x3db7e7['remove'](_0x40169e,[_0x3bac14+'queue',_0xd4be3f]);

})
});

}
}),_0x1e4b6b['fn']['extend']({
'queue':function(_0x17c85e,_0x1df23e){
var _0x6f3fe7=0x2;
return'string'!=typeof _0x17c85e&&(_0x1df23e=_0x17c85e,_0x17c85e='fx',_0x6f3fe7--),arguments['length']<_0x6f3fe7?_0x1e4b6b['queue'](this[0x0],_0x17c85e):void 0x0===_0x1df23e?this:this['each'](function(){
var _0xb80c23=_0x1e4b6b['queue'](this,_0x17c85e,_0x1df23e);
_0x1e4b6b['_queueHooks'](this,_0x17c85e),'fx'===_0x17c85e&&'inprogress'!==_0xb80c23[0x0]&&_0x1e4b6b['dequeue'](this,_0x17c85e);

});

},'dequeue':function(_0x2a11e1){
return this['each'](function(){
_0x1e4b6b['dequeue'](this,_0x2a11e1);

});

},'clearQueue':function(_0x35653f){
return this['queue'](_0x35653f||'fx',[]);

},'promise':function(_0x1422be,_0x13226c){
var _0xdcfcd9,_0x10bbd1=0x1,_0x22806f=_0x1e4b6b['Deferred'](),_0x98690b=this,_0x229656=this['length'],_0x44102f=function(){
--_0x10bbd1||_0x22806f['resolveWith'](_0x98690b,[_0x98690b]);

};
'string'!=typeof _0x1422be&&(_0x13226c=_0x1422be,_0x1422be=void 0x0);
for(_0x1422be=_0x1422be||'fx';
_0x229656--;
)(_0xdcfcd9=_0x3db7e7['get'](_0x98690b[_0x229656],_0x1422be+'queueHooks'))&&_0xdcfcd9['empty']&&(_0x10bbd1++,_0xdcfcd9['empty']['add'](_0x44102f));
return _0x44102f(),_0x22806f['promise'](_0x13226c);

}
});
var _0x157549=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x24a859=RegExp('^(?:([+-])=|)('+_0x157549+')([a-z%]*)$','i'),_0x1dbaf7=['Top','Right','Bottom','Left'],_0x2b4d13=function(_0x40a860,_0x335d94){
return _0x40a860=_0x335d94||_0x40a860,'none'===_0x40a860['style']['display']||''===_0x40a860['style']['display']&&_0x1e4b6b['contains'](_0x40a860['ownerDocument'],_0x40a860)&&'none'===_0x1e4b6b['css'](_0x40a860,'display');

},_0x2bd2fe=function(_0x29064e,_0xeee4a3,_0x5d26c,_0x2c31ef){
var _0x5cf24e,_0x589e0b={

};
for(_0x5cf24e in _0xeee4a3)_0x589e0b[_0x5cf24e]=_0x29064e['style'][_0x5cf24e],_0x29064e['style'][_0x5cf24e]=_0xeee4a3[_0x5cf24e];
_0x5d26c=_0x5d26c['apply'](_0x29064e,_0x2c31ef||[]);
for(_0x5cf24e in _0xeee4a3)_0x29064e['style'][_0x5cf24e]=_0x589e0b[_0x5cf24e];
return _0x5d26c;

},_0x145b9a={

};
_0x1e4b6b['fn']['extend']({
'show':function(){
return _0x34f0ea(this,!0x0);

},'hide':function(){
return _0x34f0ea(this);

},'toggle':function(_0x8aec7){
return'boolean'==typeof _0x8aec7?_0x8aec7?this['show']():this['hide']():this['each'](function(){
_0x2b4d13(this)?_0x1e4b6b(this)['show']():_0x1e4b6b(this)['hide']();

});

}
});
var _0x117b02=/^(?:checkbox|radio)$/i,_0x455b79=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x35bc3d=/^$|\/(?:java|ecma)script/i,_0x42c5a4={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x42c5a4['optgroup']=_0x42c5a4['option'],_0x42c5a4['tbody']=_0x42c5a4['tfoot']=_0x42c5a4['colgroup']=_0x42c5a4['caption']=_0x42c5a4['thead'],_0x42c5a4['th']=_0x42c5a4['td'];
var _0x23bc3f=/<|&#?\w+;
/,_0x51354a=_0x5db6e3['createDocumentFragment']()['appendChild'](_0x5db6e3['createElement']('div')),_0x1f00c9=_0x5db6e3['createElement']('input');
_0x1f00c9['setAttribute']('type','radio'),_0x1f00c9['setAttribute']('checked','checked'),_0x1f00c9['setAttribute']('name','t'),_0x51354a['appendChild'](_0x1f00c9),_0x27e5d7['checkClone']=_0x51354a['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x51354a['innerHTML']='<textarea>x</textarea>',_0x27e5d7['noCloneChecked']=!!_0x51354a['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x361624=_0x5db6e3['documentElement'],_0x2369cd=/^key/,_0x499d68=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x32b201=/^([^.]*)(?:\.(.+)|)/;
_0x1e4b6b['event']={
'global':{

},'add':function(_0x2f730b,_0x27b3c3,_0x7d2031,_0x46f9be,_0x7c2132){
var _0x1434bf,_0x49543f,_0x33a797,_0x57b009,_0x101883,_0x1c0252,_0x4fb869,_0xcaff5d,_0x37a3f0,_0x21a341;
if(_0x101883=_0x3db7e7['get'](_0x2f730b)){
_0x7d2031['handler']&&(_0x1434bf=_0x7d2031,_0x7d2031=_0x1434bf['handler'],_0x7c2132=_0x1434bf['selector']),_0x7c2132&&_0x1e4b6b['find']['matchesSelector'](_0x361624,_0x7c2132),_0x7d2031['guid']||(_0x7d2031['guid']=_0x1e4b6b['guid']++),(_0x57b009=_0x101883['events'])||(_0x57b009=_0x101883['events']={

}),(_0x49543f=_0x101883['handle'])||(_0x49543f=_0x101883['handle']=function(_0x49970a){
return'undefined'!=typeof _0x1e4b6b&&_0x1e4b6b['event']['triggered']!==_0x49970a['type']?_0x1e4b6b['event']['dispatch']['apply'](_0x2f730b,arguments):void 0x0;

}),_0x27b3c3=(_0x27b3c3||'')['match'](_0xb6e2c1)||[''];
for(_0x101883=_0x27b3c3['length'];
_0x101883--;
)_0x33a797=_0x32b201['exec'](_0x27b3c3[_0x101883])||[],_0x37a3f0=_0x21a341=_0x33a797[0x1],_0x33a797=(_0x33a797[0x2]||'')['split']('.')['sort'](),_0x37a3f0&&(_0x4fb869=_0x1e4b6b['event']['special'][_0x37a3f0]||{

},_0x37a3f0=(_0x7c2132?_0x4fb869['delegateType']:_0x4fb869['bindType'])||_0x37a3f0,_0x4fb869=_0x1e4b6b['event']['special'][_0x37a3f0]||{

},_0x1c0252=_0x1e4b6b['extend']({
'type':_0x37a3f0,'origType':_0x21a341,'data':_0x46f9be,'handler':_0x7d2031,'guid':_0x7d2031['guid'],'selector':_0x7c2132,'needsContext':_0x7c2132&&_0x1e4b6b['expr']['match']['needsContext']['test'](_0x7c2132),'namespace':_0x33a797['join']('.')
},_0x1434bf),(_0xcaff5d=_0x57b009[_0x37a3f0])||(_0xcaff5d=_0x57b009[_0x37a3f0]=[],_0xcaff5d['delegateCount']=0x0,_0x4fb869['setup']&&!0x1!==_0x4fb869['setup']['call'](_0x2f730b,_0x46f9be,_0x33a797,_0x49543f)||_0x2f730b['addEventListener']&&_0x2f730b['addEventListener'](_0x37a3f0,_0x49543f)),_0x4fb869['add']&&(_0x4fb869['add']['call'](_0x2f730b,_0x1c0252),_0x1c0252['handler']['guid']||(_0x1c0252['handler']['guid']=_0x7d2031['guid'])),_0x7c2132?_0xcaff5d['splice'](_0xcaff5d['delegateCount']++,0x0,_0x1c0252):_0xcaff5d['push'](_0x1c0252),_0x1e4b6b['event']['global'][_0x37a3f0]=!0x0);

}
},'remove':function(_0x4ccdd1,_0x1b9298,_0x87b757,_0xd3f685,_0x11dd1e){
var _0xabe77c,_0x43a72c,_0x228422,_0x2d203e,_0x49f0c7,_0x8552cb,_0x3b6591,_0x6e882,_0x5c6413,_0x92def5,_0x368769,_0x8c03d8=_0x3db7e7['hasData'](_0x4ccdd1)&&_0x3db7e7['get'](_0x4ccdd1);
if(_0x8c03d8&&(_0x2d203e=_0x8c03d8['events'])){
_0x1b9298=(_0x1b9298||'')['match'](_0xb6e2c1)||[''];
for(_0x49f0c7=_0x1b9298['length'];
_0x49f0c7--;
)if(_0x228422=_0x32b201['exec'](_0x1b9298[_0x49f0c7])||[],_0x5c6413=_0x368769=_0x228422[0x1],_0x92def5=(_0x228422[0x2]||'')['split']('.')['sort'](),_0x5c6413){
_0x3b6591=_0x1e4b6b['event']['special'][_0x5c6413]||{

},_0x5c6413=(_0xd3f685?_0x3b6591['delegateType']:_0x3b6591['bindType'])||_0x5c6413,_0x6e882=_0x2d203e[_0x5c6413]||[],_0x228422=_0x228422[0x2]&&RegExp('(^|\x5c.)'+_0x92def5['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x43a72c=_0xabe77c=_0x6e882['length'];
_0xabe77c--;
)_0x8552cb=_0x6e882[_0xabe77c],!_0x11dd1e&&_0x368769!==_0x8552cb['origType']||_0x87b757&&_0x87b757['guid']!==_0x8552cb['guid']||_0x228422&&!_0x228422['test'](_0x8552cb['namespace'])||_0xd3f685&&_0xd3f685!==_0x8552cb['selector']&&('**'!==_0xd3f685||!_0x8552cb['selector'])||(_0x6e882['splice'](_0xabe77c,0x1),_0x8552cb['selector']&&_0x6e882['delegateCount']--,_0x3b6591['remove']&&_0x3b6591['remove']['call'](_0x4ccdd1,_0x8552cb));
_0x43a72c&&!_0x6e882['length']&&(_0x3b6591['teardown']&&!0x1!==_0x3b6591['teardown']['call'](_0x4ccdd1,_0x92def5,_0x8c03d8['handle'])||_0x1e4b6b['removeEvent'](_0x4ccdd1,_0x5c6413,_0x8c03d8['handle']),delete _0x2d203e[_0x5c6413]);

}else{
for(_0x5c6413 in _0x2d203e)_0x1e4b6b['event']['remove'](_0x4ccdd1,_0x5c6413+_0x1b9298[_0x49f0c7],_0x87b757,_0xd3f685,!0x0);

}_0x1e4b6b['isEmptyObject'](_0x2d203e)&&_0x3db7e7['remove'](_0x4ccdd1,'handle\x20events');

}
},'dispatch':function(_0x266cd9){
var _0x46f5b0=_0x1e4b6b['event']['fix'](_0x266cd9),_0x6199f0,_0x558f01,_0x33536f,_0x4b9bce,_0x145ff2,_0x334886,_0x223a5b=Array(arguments['length']);
_0x558f01=(_0x3db7e7['get'](this,'events')||{

})[_0x46f5b0['type']]||[];
var _0x2adc64=_0x1e4b6b['event']['special'][_0x46f5b0['type']]||{

};
_0x223a5b[0x0]=_0x46f5b0;
for(_0x6199f0=0x1;
_0x6199f0<arguments['length'];
_0x6199f0++)_0x223a5b[_0x6199f0]=arguments[_0x6199f0];
if(_0x46f5b0['delegateTarget']=this,!_0x2adc64['preDispatch']||!0x1!==_0x2adc64['preDispatch']['call'](this,_0x46f5b0)){
_0x334886=_0x1e4b6b['event']['handlers']['call'](this,_0x46f5b0,_0x558f01);
for(_0x6199f0=0x0;
(_0x4b9bce=_0x334886[_0x6199f0++])&&!_0x46f5b0['isPropagationStopped']();
){
_0x46f5b0['currentTarget']=_0x4b9bce['elem'];
for(_0x558f01=0x0;
(_0x145ff2=_0x4b9bce['handlers'][_0x558f01++])&&!_0x46f5b0['isImmediatePropagationStopped']();
)_0x46f5b0['rnamespace']&&!_0x46f5b0['rnamespace']['test'](_0x145ff2['namespace'])||(_0x46f5b0['handleObj']=_0x145ff2,_0x46f5b0['data']=_0x145ff2['data'],_0x33536f=((_0x1e4b6b['event']['special'][_0x145ff2['origType']]||{

})['handle']||_0x145ff2['handler'])['apply'](_0x4b9bce['elem'],_0x223a5b),void 0x0!==_0x33536f&&!0x1===(_0x46f5b0['result']=_0x33536f)&&(_0x46f5b0['preventDefault'](),_0x46f5b0['stopPropagation']()));

}return _0x2adc64['postDispatch']&&_0x2adc64['postDispatch']['call'](this,_0x46f5b0),_0x46f5b0['result'];

}
},'handlers':function(_0x152c26,_0x38c1ea){
var _0x3e3904,_0x38e92e,_0x14ecaa,_0x219bd7,_0x1cbf67,_0x30b995=[],_0x2f61f5=_0x38c1ea['delegateCount'],_0x326d1f=_0x152c26['target'];
if(_0x2f61f5&&_0x326d1f['nodeType']&&!('click'===_0x152c26['type']&&0x1<=_0x152c26['button'])){
for(;
_0x326d1f!==this;
_0x326d1f=_0x326d1f['parentNode']||this)if(0x1===_0x326d1f['nodeType']&&('click'!==_0x152c26['type']||!0x0!==_0x326d1f['disabled'])){
_0x219bd7=[],_0x1cbf67={

};
for(_0x3e3904=0x0;
_0x3e3904<_0x2f61f5;
_0x3e3904++)_0x38e92e=_0x38c1ea[_0x3e3904],_0x14ecaa=_0x38e92e['selector']+'\x20',void 0x0===_0x1cbf67[_0x14ecaa]&&(_0x1cbf67[_0x14ecaa]=_0x38e92e['needsContext']?-0x1<_0x1e4b6b(_0x14ecaa,this)['index'](_0x326d1f):_0x1e4b6b['find'](_0x14ecaa,this,null,[_0x326d1f])['length']),_0x1cbf67[_0x14ecaa]&&_0x219bd7['push'](_0x38e92e);
_0x219bd7['length']&&_0x30b995['push']({
'elem':_0x326d1f,'handlers':_0x219bd7
});

}
}return _0x326d1f=this,_0x2f61f5<_0x38c1ea['length']&&_0x30b995['push']({
'elem':_0x326d1f,'handlers':_0x38c1ea['slice'](_0x2f61f5)
}),_0x30b995;

},'addProp':function(_0x167970,_0x288fa2){
Object['defineProperty'](_0x1e4b6b['Event']['prototype'],_0x167970,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x1e4b6b['isFunction'](_0x288fa2)?function(){
if(this['originalEvent'])return _0x288fa2(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x167970];

},'set':function(_0x4b58cc){
Object['defineProperty'](this,_0x167970,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x4b58cc
});

}
});

},'fix':function(_0x1f01c3){
return _0x1f01c3[_0x1e4b6b['expando']]?_0x1f01c3:new _0x1e4b6b['Event'](_0x1f01c3);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x4abea5()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x4abea5()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x5ef0da(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x691b93){
return _0x5ef0da(_0x691b93['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x1c8c13){
void 0x0!==_0x1c8c13['result']&&_0x1c8c13['originalEvent']&&(_0x1c8c13['originalEvent']['returnValue']=_0x1c8c13['result']);

}
}
}
},_0x1e4b6b['removeEvent']=function(_0x43c845,_0x12eaa3,_0x3014f2){
_0x43c845['removeEventListener']&&_0x43c845['removeEventListener'](_0x12eaa3,_0x3014f2);

},_0x1e4b6b['Event']=function(_0x172413,_0x1c5122){
return this instanceof _0x1e4b6b['Event']?(_0x172413&&_0x172413['type']?(this['originalEvent']=_0x172413,this['type']=_0x172413['type'],this['isDefaultPrevented']=_0x172413['defaultPrevented']||void 0x0===_0x172413['defaultPrevented']&&!0x1===_0x172413['returnValue']?_0x546d12:_0x480e4c,this['target']=_0x172413['target']&&0x3===_0x172413['target']['nodeType']?_0x172413['target']['parentNode']:_0x172413['target'],this['currentTarget']=_0x172413['currentTarget'],this['relatedTarget']=_0x172413['relatedTarget']):this['type']=_0x172413,_0x1c5122&&_0x1e4b6b['extend'](this,_0x1c5122),this['timeStamp']=_0x172413&&_0x172413['timeStamp']||_0x1e4b6b['now'](),void(this[_0x1e4b6b['expando']]=!0x0)):new _0x1e4b6b['Event'](_0x172413,_0x1c5122);

},_0x1e4b6b['Event']['prototype']={
'constructor':_0x1e4b6b['Event'],'isDefaultPrevented':_0x480e4c,'isPropagationStopped':_0x480e4c,'isImmediatePropagationStopped':_0x480e4c,'isSimulated':!0x1,'preventDefault':function(){
var _0x4e7fbb=this['originalEvent'];
this['isDefaultPrevented']=_0x546d12,_0x4e7fbb&&!this['isSimulated']&&_0x4e7fbb['preventDefault']();

},'stopPropagation':function(){
var _0x89519=this['originalEvent'];
this['isPropagationStopped']=_0x546d12,_0x89519&&!this['isSimulated']&&_0x89519['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0xe980f3=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x546d12,_0xe980f3&&!this['isSimulated']&&_0xe980f3['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x1e4b6b['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x549bd1){
var _0x4c038d=_0x549bd1['button'];
return null==_0x549bd1['which']&&_0x2369cd['test'](_0x549bd1['type'])?null!=_0x549bd1['charCode']?_0x549bd1['charCode']:_0x549bd1['keyCode']:!_0x549bd1['which']&&void 0x0!==_0x4c038d&&_0x499d68['test'](_0x549bd1['type'])?0x1&_0x4c038d?0x1:0x2&_0x4c038d?0x3:0x4&_0x4c038d?0x2:0x0:_0x549bd1['which'];

}
},_0x1e4b6b['event']['addProp']),_0x1e4b6b['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x18dce1,_0x594056){
_0x1e4b6b['event']['special'][_0x18dce1]={
'delegateType':_0x594056,'bindType':_0x594056,'handle':function(_0x23841a){
var _0x2b319f,_0xed2a6b=_0x23841a['relatedTarget'],_0x4c0d1f=_0x23841a['handleObj'];
return _0xed2a6b&&(_0xed2a6b===this||_0x1e4b6b['contains'](this,_0xed2a6b))||(_0x23841a['type']=_0x4c0d1f['origType'],_0x2b319f=_0x4c0d1f['handler']['apply'](this,arguments),_0x23841a['type']=_0x594056),_0x2b319f;

}
};

}),_0x1e4b6b['fn']['extend']({
'on':function(_0x44ebea,_0x57f262,_0x844fcb,_0x512feb){
return _0x43974a(this,_0x44ebea,_0x57f262,_0x844fcb,_0x512feb);

},'one':function(_0x4c38d3,_0x47cfeb,_0x518608,_0x3cbb62){
return _0x43974a(this,_0x4c38d3,_0x47cfeb,_0x518608,_0x3cbb62,0x1);

},'off':function(_0x49dc7a,_0x22230f,_0x41d545){
var _0x510d9d,_0x1f713b;
if(_0x49dc7a&&_0x49dc7a['preventDefault']&&_0x49dc7a['handleObj'])return _0x510d9d=_0x49dc7a['handleObj'],_0x1e4b6b(_0x49dc7a['delegateTarget'])['off'](_0x510d9d['namespace']?_0x510d9d['origType']+'.'+_0x510d9d['namespace']:_0x510d9d['origType'],_0x510d9d['selector'],_0x510d9d['handler']),this;
if('object'==typeof _0x49dc7a){
for(_0x1f713b in _0x49dc7a)this['off'](_0x1f713b,_0x22230f,_0x49dc7a[_0x1f713b]);
return this;

}return!0x1!==_0x22230f&&'function'!=typeof _0x22230f||(_0x41d545=_0x22230f,_0x22230f=void 0x0),!0x1===_0x41d545&&(_0x41d545=_0x480e4c),this['each'](function(){
_0x1e4b6b['event']['remove'](this,_0x49dc7a,_0x41d545,_0x22230f);

});

}
});
var _0x386026=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x40b381=/<script|<style|<link/i,_0x4fdeb2=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x8277d0=/^true\/(.*)/,_0x47e74e=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x1e4b6b['extend']({
'htmlPrefilter':function(_0x1348fd){
return _0x1348fd['replace'](_0x386026,'<$1></$2>');

},'clone':function(_0x50fd05,_0x5b875c,_0x246fb9){
var _0x3c9136,_0x481940,_0x33a850,_0x1978c0,_0x52a712=_0x50fd05['cloneNode'](!0x0),_0x528521=_0x1e4b6b['contains'](_0x50fd05['ownerDocument'],_0x50fd05);
if(!_0x27e5d7['noCloneChecked']&&!(0x1!==_0x50fd05['nodeType']&&0xb!==_0x50fd05['nodeType']||_0x1e4b6b['isXMLDoc'](_0x50fd05))){
_0x1978c0=_0x597d92(_0x52a712),_0x33a850=_0x597d92(_0x50fd05),_0x3c9136=0x0;
for(_0x481940=_0x33a850['length'];
_0x3c9136<_0x481940;
_0x3c9136++){
var _0x527255=_0x33a850[_0x3c9136],_0x29ae02=_0x1978c0[_0x3c9136],_0x4b1eda=_0x29ae02['nodeName']['toLowerCase']();
'input'===_0x4b1eda&&_0x117b02['test'](_0x527255['type'])?_0x29ae02['checked']=_0x527255['checked']:'input'!==_0x4b1eda&&'textarea'!==_0x4b1eda||(_0x29ae02['defaultValue']=_0x527255['defaultValue']);

}
}if(_0x5b875c){
if(_0x246fb9){
_0x33a850=_0x33a850||_0x597d92(_0x50fd05),_0x1978c0=_0x1978c0||_0x597d92(_0x52a712),_0x3c9136=0x0;
for(_0x481940=_0x33a850['length'];
_0x3c9136<_0x481940;
_0x3c9136++)_0x47702c(_0x33a850[_0x3c9136],_0x1978c0[_0x3c9136]);

}else _0x47702c(_0x50fd05,_0x52a712);

}return _0x1978c0=_0x597d92(_0x52a712,'script'),0x0<_0x1978c0['length']&&_0x32a0da(_0x1978c0,!_0x528521&&_0x597d92(_0x50fd05,'script')),_0x52a712;

},'cleanData':function(_0x196de6){
for(var _0x23b0e0,_0x2330ea,_0x2ac09a,_0x51a1fd=_0x1e4b6b['event']['special'],_0x23d3d9=0x0;
void 0x0!==(_0x2330ea=_0x196de6[_0x23d3d9]);
_0x23d3d9++)if(_0x47b7d3(_0x2330ea)){
if(_0x23b0e0=_0x2330ea[_0x3db7e7['expando']]){
if(_0x23b0e0['events']){
for(_0x2ac09a in _0x23b0e0['events'])_0x51a1fd[_0x2ac09a]?_0x1e4b6b['event']['remove'](_0x2330ea,_0x2ac09a):_0x1e4b6b['removeEvent'](_0x2330ea,_0x2ac09a,_0x23b0e0['handle']);

}_0x2330ea[_0x3db7e7['expando']]=void 0x0;

}_0x2330ea[_0x263dd8['expando']]&&(_0x2330ea[_0x263dd8['expando']]=void 0x0);

}
}
}),_0x1e4b6b['fn']['extend']({
'detach':function(_0x2335e8){
return _0x1c75c8(this,_0x2335e8,!0x0);

},'remove':function(_0x55fcd1){
return _0x1c75c8(this,_0x55fcd1);

},'text':function(_0x25b38a){
return _0x4746a3(this,function(_0x43439f){
return void 0x0===_0x43439f?_0x1e4b6b['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x43439f);

});

},null,_0x25b38a,arguments['length']);

},'append':function(){
return _0x5ddf9f(this,arguments,function(_0x1e6bc3){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x5ceee0(this,_0x1e6bc3)['appendChild'](_0x1e6bc3);

});

},'prepend':function(){
return _0x5ddf9f(this,arguments,function(_0x5041df){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x3635c3=_0x5ceee0(this,_0x5041df);
_0x3635c3['insertBefore'](_0x5041df,_0x3635c3['firstChild']);

}
});

},'before':function(){
return _0x5ddf9f(this,arguments,function(_0x5e69ce){
this['parentNode']&&this['parentNode']['insertBefore'](_0x5e69ce,this);

});

},'after':function(){
return _0x5ddf9f(this,arguments,function(_0x2cb49b){
this['parentNode']&&this['parentNode']['insertBefore'](_0x2cb49b,this['nextSibling']);

});

},'empty':function(){
for(var _0x38864a,_0x369ee5=0x0;
null!=(_0x38864a=this[_0x369ee5]);
_0x369ee5++)0x1===_0x38864a['nodeType']&&(_0x1e4b6b['cleanData'](_0x597d92(_0x38864a,!0x1)),_0x38864a['textContent']='');
return this;

},'clone':function(_0x9adf1c,_0x2c33c6){
return _0x9adf1c=null!=_0x9adf1c&&_0x9adf1c,_0x2c33c6=null==_0x2c33c6?_0x9adf1c:_0x2c33c6,this['map'](function(){
return _0x1e4b6b['clone'](this,_0x9adf1c,_0x2c33c6);

});

},'html':function(_0x555edf){
return _0x4746a3(this,function(_0x4c4a21){
var _0x2f5745=this[0x0]||{

},_0x1dc027=0x0,_0x43f82e=this['length'];
if(void 0x0===_0x4c4a21&&0x1===_0x2f5745['nodeType'])return _0x2f5745['innerHTML'];
if('string'==typeof _0x4c4a21&&!_0x40b381['test'](_0x4c4a21)&&!_0x42c5a4[(_0x455b79['exec'](_0x4c4a21)||['',''])[0x1]['toLowerCase']()]){
_0x4c4a21=_0x1e4b6b['htmlPrefilter'](_0x4c4a21);
try{
for(;
_0x1dc027<_0x43f82e;
_0x1dc027++)_0x2f5745=this[_0x1dc027]||{

},0x1===_0x2f5745['nodeType']&&(_0x1e4b6b['cleanData'](_0x597d92(_0x2f5745,!0x1)),_0x2f5745['innerHTML']=_0x4c4a21);
_0x2f5745=0x0;

}catch(_0x1edec6){

}
}_0x2f5745&&this['empty']()['append'](_0x4c4a21);

},null,_0x555edf,arguments['length']);

},'replaceWith':function(){
var _0x5e2c49=[];
return _0x5ddf9f(this,arguments,function(_0x34c6dc){
var _0x56fc9c=this['parentNode'];
0x0>_0x1e4b6b['inArray'](this,_0x5e2c49)&&(_0x1e4b6b['cleanData'](_0x597d92(this)),_0x56fc9c&&_0x56fc9c['replaceChild'](_0x34c6dc,this));

},_0x5e2c49);

}
}),_0x1e4b6b['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x5eb91e,_0x54d00a){
_0x1e4b6b['fn'][_0x5eb91e]=function(_0x4cdc25){
for(var _0x9d47e1=[],_0x421bdd=_0x1e4b6b(_0x4cdc25),_0x5e82eb=_0x421bdd['length']-0x1,_0x56e473=0x0;
_0x56e473<=_0x5e82eb;
_0x56e473++)_0x4cdc25=_0x56e473===_0x5e82eb?this:this['clone'](!0x0),_0x1e4b6b(_0x421bdd[_0x56e473])[_0x54d00a](_0x4cdc25),_0x47f136['apply'](_0x9d47e1,_0x4cdc25['get']());
return this['pushStack'](_0x9d47e1);

};

});
var _0x39583b=/^margin/,_0x5028e8=RegExp('^('+_0x157549+')(?!px)[a-z%]+$','i'),_0x166dcb=function(_0x24ae6a){
var _0x2139d6=_0x24ae6a['ownerDocument']['defaultView'];
return _0x2139d6&&_0x2139d6['opener']||(_0x2139d6=_0x84dc0d),_0x2139d6['getComputedStyle'](_0x24ae6a);

},_0xafff4f=function(){
if(_0x559df1){
_0x559df1['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x559df1['innerHTML']='',_0x361624['appendChild'](_0x1e1d6b);
var _0x4d15e7=_0x84dc0d['getComputedStyle'](_0x559df1);
_0x1224a4='1%'!==_0x4d15e7['top'],_0x3b3b1a='2px'===_0x4d15e7['marginLeft'],_0x40bda8='4px'===_0x4d15e7['width'],_0x559df1['style']['marginRight']='50%',_0x5a0a4e='4px'===_0x4d15e7['marginRight'],_0x361624['removeChild'](_0x1e1d6b),_0x559df1=null;

}
},_0x1224a4,_0x40bda8,_0x5a0a4e,_0x3b3b1a,_0x1e1d6b=_0x5db6e3['createElement']('div'),_0x559df1=_0x5db6e3['createElement']('div');
_0x559df1['style']&&(_0x559df1['style']['backgroundClip']='content-box',_0x559df1['cloneNode'](!0x0)['style']['backgroundClip']='',_0x27e5d7['clearCloneStyle']='content-box'===_0x559df1['style']['backgroundClip'],_0x1e1d6b['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x1e1d6b['appendChild'](_0x559df1),_0x1e4b6b['extend'](_0x27e5d7,{
'pixelPosition':function(){
return _0xafff4f(),_0x1224a4;

},'boxSizingReliable':function(){
return _0xafff4f(),_0x40bda8;

},'pixelMarginRight':function(){
return _0xafff4f(),_0x5a0a4e;

},'reliableMarginLeft':function(){
return _0xafff4f(),_0x3b3b1a;

}
})),!0x0;
var _0x466036=/^(none|table(?!-c[ea]).+)/,_0x1a1fed=/^--/,_0x38947a={
'position':'absolute','visibility':'hidden','display':'block'
},_0x2c6bf9={
'letterSpacing':'0','fontWeight':'400'
},_0x50d58d=['Webkit','Moz','ms'],_0x2e014f=_0x5db6e3['createElement']('div')['style'];
_0x1e4b6b['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x494b3b,_0x4daae9){
if(_0x4daae9){
var _0x36364a=_0x46923c(_0x494b3b,'opacity');
return''===_0x36364a?'1':_0x36364a;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x557689,_0x2addf6,_0x3b3b41,_0x38eeb0){
if(_0x557689&&0x3!==_0x557689['nodeType']&&0x8!==_0x557689['nodeType']&&_0x557689['style']){
var _0x73edeb,_0x4083c5,_0x36d87e,_0xa55c74=_0x1e4b6b['camelCase'](_0x2addf6),_0x35281e=_0x1a1fed['test'](_0x2addf6),_0x548e02=_0x557689['style'];
return _0x35281e||(_0x2addf6=_0x29cd40(_0xa55c74)),_0x36d87e=_0x1e4b6b['cssHooks'][_0x2addf6]||_0x1e4b6b['cssHooks'][_0xa55c74],void 0x0===_0x3b3b41?_0x36d87e&&'get'in _0x36d87e&&void 0x0!==(_0x73edeb=_0x36d87e['get'](_0x557689,!0x1,_0x38eeb0))?_0x73edeb:_0x548e02[_0x2addf6]:(_0x4083c5=typeof _0x3b3b41,'string'===_0x4083c5&&(_0x73edeb=_0x24a859['exec'](_0x3b3b41))&&_0x73edeb[0x1]&&(_0x3b3b41=_0x2995b8(_0x557689,_0x2addf6,_0x73edeb),_0x4083c5='number'),null!=_0x3b3b41&&_0x3b3b41===_0x3b3b41&&('number'===_0x4083c5&&(_0x3b3b41+=_0x73edeb&&_0x73edeb[0x3]||(_0x1e4b6b['cssNumber'][_0xa55c74]?'':'px')),_0x27e5d7['clearCloneStyle']||''!==_0x3b3b41||0x0!==_0x2addf6['indexOf']('background')||(_0x548e02[_0x2addf6]='inherit'),_0x36d87e&&'set'in _0x36d87e&&void 0x0===(_0x3b3b41=_0x36d87e['set'](_0x557689,_0x3b3b41,_0x38eeb0))||(_0x35281e?_0x548e02['setProperty'](_0x2addf6,_0x3b3b41):_0x548e02[_0x2addf6]=_0x3b3b41)),void 0x0);

}
},'css':function(_0x46c7c5,_0x134623,_0x38ef9f,_0x345792){
var _0x570e5b,_0x3ee79b,_0x45cc6d,_0x3c6e75=_0x1e4b6b['camelCase'](_0x134623);
return _0x1a1fed['test'](_0x134623)||(_0x134623=_0x29cd40(_0x3c6e75)),_0x45cc6d=_0x1e4b6b['cssHooks'][_0x134623]||_0x1e4b6b['cssHooks'][_0x3c6e75],_0x45cc6d&&'get'in _0x45cc6d&&(_0x570e5b=_0x45cc6d['get'](_0x46c7c5,!0x0,_0x38ef9f)),void 0x0===_0x570e5b&&(_0x570e5b=_0x46923c(_0x46c7c5,_0x134623,_0x345792)),'normal'===_0x570e5b&&_0x134623 in _0x2c6bf9&&(_0x570e5b=_0x2c6bf9[_0x134623]),''===_0x38ef9f||_0x38ef9f?(_0x3ee79b=parseFloat(_0x570e5b),!0x0===_0x38ef9f||isFinite(_0x3ee79b)?_0x3ee79b||0x0:_0x570e5b):_0x570e5b;

}
}),_0x1e4b6b['each'](['height','width'],function(_0x41eac6,_0x7de949){
_0x1e4b6b['cssHooks'][_0x7de949]={
'get':function(_0x5e155b,_0xd9c646,_0x509d2e){
if(_0xd9c646)return!_0x466036['test'](_0x1e4b6b['css'](_0x5e155b,'display'))||_0x5e155b['getClientRects']()['length']&&_0x5e155b['getBoundingClientRect']()['width']?_0x491d72(_0x5e155b,_0x7de949,_0x509d2e):_0x2bd2fe(_0x5e155b,_0x38947a,function(){
return _0x491d72(_0x5e155b,_0x7de949,_0x509d2e);

});

},'set':function(_0xe9c98f,_0x261290,_0x304a60){
var _0x3ee586,_0x272710=_0x304a60&&_0x166dcb(_0xe9c98f);
return _0x304a60=_0x304a60&&_0x20883d(_0xe9c98f,_0x7de949,_0x304a60,'border-box'===_0x1e4b6b['css'](_0xe9c98f,'boxSizing',!0x1,_0x272710),_0x272710),(_0x304a60&&(_0x3ee586=_0x24a859['exec'](_0x261290))&&'px'!==(_0x3ee586[0x3]||'px')&&(_0xe9c98f['style'][_0x7de949]=_0x261290,_0x261290=_0x1e4b6b['css'](_0xe9c98f,_0x7de949)),_0x3df967(_0xe9c98f,_0x261290,_0x304a60));

}
};

}),_0x1e4b6b['cssHooks']['marginLeft']=_0x1203cd(_0x27e5d7['reliableMarginLeft'],function(_0x3a8179,_0x320417){
if(_0x320417)return(parseFloat(_0x46923c(_0x3a8179,'marginLeft'))||_0x3a8179['getBoundingClientRect']()['left']-_0x2bd2fe(_0x3a8179,{
'marginLeft':0x0
},function(){
return _0x3a8179['getBoundingClientRect']()['left'];

}))+'px';

}),_0x1e4b6b['each']({
'margin':'','padding':'','border':'Width'
},function(_0x321340,_0x3573ce){
_0x1e4b6b['cssHooks'][_0x321340+_0x3573ce]={
'expand':function(_0x48bdeb){
var _0x17360e=0x0,_0x5352ae={

};
for(_0x48bdeb='string'==typeof _0x48bdeb?_0x48bdeb['split']('\x20'):[_0x48bdeb];
0x4>_0x17360e;
_0x17360e++)_0x5352ae[_0x321340+_0x1dbaf7[_0x17360e]+_0x3573ce]=_0x48bdeb[_0x17360e]||_0x48bdeb[_0x17360e-0x2]||_0x48bdeb[0x0];
return _0x5352ae;

}
},_0x39583b['test'](_0x321340)||(_0x1e4b6b['cssHooks'][_0x321340+_0x3573ce]['set']=_0x3df967);

}),_0x1e4b6b['fn']['extend']({
'css':function(_0x2ba24a,_0x1a4000){
return _0x4746a3(this,function(_0x104325,_0x335b79,_0x513f83){
var _0x1df122,_0x5101ba={

},_0x1d3f8f=0x0;
if(Array['isArray'](_0x335b79)){
_0x513f83=_0x166dcb(_0x104325);
for(_0x1df122=_0x335b79['length'];
_0x1d3f8f<_0x1df122;
_0x1d3f8f++)_0x5101ba[_0x335b79[_0x1d3f8f]]=_0x1e4b6b['css'](_0x104325,_0x335b79[_0x1d3f8f],!0x1,_0x513f83);
return _0x5101ba;

}return void 0x0!==_0x513f83?_0x1e4b6b['style'](_0x104325,_0x335b79,_0x513f83):_0x1e4b6b['css'](_0x104325,_0x335b79);

},_0x2ba24a,_0x1a4000,0x1<arguments['length']);

}
}),_0x1e4b6b['Tween']=_0x194b56,_0x194b56['prototype']={
'constructor':_0x194b56,'init':function(_0x719840,_0x4f9693,_0x36e76b,_0x458a76,_0x67f6f7,_0xa56b7f){
this['elem']=_0x719840,this['prop']=_0x36e76b,this['easing']=_0x67f6f7||_0x1e4b6b['easing']['_default'],this['options']=_0x4f9693,this['start']=this['now']=this['cur'](),this['end']=_0x458a76,this['unit']=_0xa56b7f||(_0x1e4b6b['cssNumber'][_0x36e76b]?'':'px');

},'cur':function(){
var _0x9317f9=_0x194b56['propHooks'][this['prop']];
return _0x9317f9&&_0x9317f9['get']?_0x9317f9['get'](this):_0x194b56['propHooks']['_default']['get'](this);

},'run':function(_0x519d14){
var _0x36cf8d,_0x3a1332=_0x194b56['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x36cf8d=_0x1e4b6b['easing'][this['easing']](_0x519d14,this['options']['duration']*_0x519d14,0x0,0x1,this['options']['duration']):this['pos']=_0x36cf8d=_0x519d14,this['now']=(this['end']-this['start'])*_0x36cf8d+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x3a1332&&_0x3a1332['set']?_0x3a1332['set'](this):_0x194b56['propHooks']['_default']['set'](this),this;

}
},_0x194b56['prototype']['init']['prototype']=_0x194b56['prototype'],_0x194b56['propHooks']={
'_default':{
'get':function(_0x5bc7d2){
var _0x40f6be;
return 0x1!==_0x5bc7d2['elem']['nodeType']||null!=_0x5bc7d2['elem'][_0x5bc7d2['prop']]&&null==_0x5bc7d2['elem']['style'][_0x5bc7d2['prop']]?_0x5bc7d2['elem'][_0x5bc7d2['prop']]:(_0x40f6be=_0x1e4b6b['css'](_0x5bc7d2['elem'],_0x5bc7d2['prop'],''),_0x40f6be&&'auto'!==_0x40f6be?_0x40f6be:0x0);

},'set':function(_0x365a9b){
_0x1e4b6b['fx']['step'][_0x365a9b['prop']]?_0x1e4b6b['fx']['step'][_0x365a9b['prop']](_0x365a9b):0x1!==_0x365a9b['elem']['nodeType']||null==_0x365a9b['elem']['style'][_0x1e4b6b['cssProps'][_0x365a9b['prop']]]&&!_0x1e4b6b['cssHooks'][_0x365a9b['prop']]?_0x365a9b['elem'][_0x365a9b['prop']]=_0x365a9b['now']:_0x1e4b6b['style'](_0x365a9b['elem'],_0x365a9b['prop'],_0x365a9b['now']+_0x365a9b['unit']);

}
}
},_0x194b56['propHooks']['scrollTop']=_0x194b56['propHooks']['scrollLeft']={
'set':function(_0xf223d0){
_0xf223d0['elem']['nodeType']&&_0xf223d0['elem']['parentNode']&&(_0xf223d0['elem'][_0xf223d0['prop']]=_0xf223d0['now']);

}
},_0x1e4b6b['easing']={
'linear':function(_0x5cff2d){
return _0x5cff2d;

},'swing':function(_0x4f36cd){
return 0.5-Math['cos'](_0x4f36cd*Math['PI'])/0x2;

},'_default':'swing'
},_0x1e4b6b['fx']=_0x194b56['prototype']['init'],_0x1e4b6b['fx']['step']={

};
var _0x36db42,_0x30afe2,_0x10bcf4=/^(?:toggle|show|hide)$/,_0x597216=/queueHooks$/;
_0x1e4b6b['Animation']=_0x1e4b6b['extend'](_0x176b9f,{
'tweeners':{
'*':[function(_0x519243,_0x20be56){
var _0x5e91ad=this['createTween'](_0x519243,_0x20be56);
return _0x2995b8(_0x5e91ad['elem'],_0x519243,_0x24a859['exec'](_0x20be56),_0x5e91ad),_0x5e91ad;

}]
},'tweener':function(_0x41888e,_0x4ddcfd){
_0x1e4b6b['isFunction'](_0x41888e)?(_0x4ddcfd=_0x41888e,_0x41888e=['*']):_0x41888e=_0x41888e['match'](_0xb6e2c1);
for(var _0x1303a7,_0x15afb3=0x0,_0x23d226=_0x41888e['length'];
_0x15afb3<_0x23d226;
_0x15afb3++)_0x1303a7=_0x41888e[_0x15afb3],_0x176b9f['tweeners'][_0x1303a7]=_0x176b9f['tweeners'][_0x1303a7]||[],_0x176b9f['tweeners'][_0x1303a7]['unshift'](_0x4ddcfd);

},'prefilters':[function(_0x5cfde0,_0x5a8ef8,_0x408bcc){
var _0x49e2ae,_0x1e2b54,_0x37e755,_0x2b0ffe,_0x15f41c,_0x3e6ab3,_0x12b741,_0x386f9d,_0x4f7dcb='width'in _0x5a8ef8||'height'in _0x5a8ef8,_0x14c722=this,_0x10210d={

},_0x2afe63=_0x5cfde0['style'],_0xa1c7b1=_0x5cfde0['nodeType']&&_0x2b4d13(_0x5cfde0),_0x121c5b=_0x3db7e7['get'](_0x5cfde0,'fxshow');
_0x408bcc['queue']||(_0x2b0ffe=_0x1e4b6b['_queueHooks'](_0x5cfde0,'fx'),null==_0x2b0ffe['unqueued']&&(_0x2b0ffe['unqueued']=0x0,_0x15f41c=_0x2b0ffe['empty']['fire'],_0x2b0ffe['empty']['fire']=function(){
_0x2b0ffe['unqueued']||_0x15f41c();

}),_0x2b0ffe['unqueued']++,_0x14c722['always'](function(){
_0x14c722['always'](function(){
_0x2b0ffe['unqueued']--,_0x1e4b6b['queue'](_0x5cfde0,'fx')['length']||_0x2b0ffe['empty']['fire']();

});

}));
for(_0x49e2ae in _0x5a8ef8)if(_0x1e2b54=_0x5a8ef8[_0x49e2ae],_0x10bcf4['test'](_0x1e2b54)){
if(delete _0x5a8ef8[_0x49e2ae],_0x37e755=_0x37e755||'toggle'===_0x1e2b54,_0x1e2b54===(_0xa1c7b1?'hide':'show')){
if('show'!==_0x1e2b54||!_0x121c5b||void 0x0===_0x121c5b[_0x49e2ae])continue;
_0xa1c7b1=!0x0;

}_0x10210d[_0x49e2ae]=_0x121c5b&&_0x121c5b[_0x49e2ae]||_0x1e4b6b['style'](_0x5cfde0,_0x49e2ae);

}if(_0x3e6ab3=!_0x1e4b6b['isEmptyObject'](_0x5a8ef8),_0x3e6ab3||!_0x1e4b6b['isEmptyObject'](_0x10210d)){
for(_0x49e2ae in(_0x4f7dcb&&0x1===_0x5cfde0['nodeType']&&(_0x408bcc['overflow']=[_0x2afe63['overflow'],_0x2afe63['overflowX'],_0x2afe63['overflowY']],_0x12b741=_0x121c5b&&_0x121c5b['display'],null==_0x12b741&&(_0x12b741=_0x3db7e7['get'](_0x5cfde0,'display')),_0x386f9d=_0x1e4b6b['css'](_0x5cfde0,'display'),'none'===_0x386f9d&&(_0x12b741?_0x386f9d=_0x12b741:(_0x34f0ea([_0x5cfde0],!0x0),_0x12b741=_0x5cfde0['style']['display']||_0x12b741,_0x386f9d=_0x1e4b6b['css'](_0x5cfde0,'display'),_0x34f0ea([_0x5cfde0]))),('inline'===_0x386f9d||'inline-block'===_0x386f9d&&null!=_0x12b741)&&'none'===_0x1e4b6b['css'](_0x5cfde0,'float')&&(_0x3e6ab3||(_0x14c722['done'](function(){
_0x2afe63['display']=_0x12b741;

}),null==_0x12b741&&(_0x386f9d=_0x2afe63['display'],_0x12b741='none'===_0x386f9d?'':_0x386f9d)),_0x2afe63['display']='inline-block')),_0x408bcc['overflow']&&(_0x2afe63['overflow']='hidden',_0x14c722['always'](function(){
_0x2afe63['overflow']=_0x408bcc['overflow'][0x0],_0x2afe63['overflowX']=_0x408bcc['overflow'][0x1],_0x2afe63['overflowY']=_0x408bcc['overflow'][0x2];

})),_0x3e6ab3=!0x1,_0x10210d))_0x3e6ab3||(_0x121c5b?'hidden'in _0x121c5b&&(_0xa1c7b1=_0x121c5b['hidden']):_0x121c5b=_0x3db7e7['access'](_0x5cfde0,'fxshow',{
'display':_0x12b741
}),_0x37e755&&(_0x121c5b['hidden']=!_0xa1c7b1),_0xa1c7b1&&_0x34f0ea([_0x5cfde0],!0x0),_0x14c722['done'](function(){
_0xa1c7b1||_0x34f0ea([_0x5cfde0]),_0x3db7e7['remove'](_0x5cfde0,'fxshow');
for(_0x49e2ae in _0x10210d)_0x1e4b6b['style'](_0x5cfde0,_0x49e2ae,_0x10210d[_0x49e2ae]);

})),_0x3e6ab3=_0x72c2e7(_0xa1c7b1?_0x121c5b[_0x49e2ae]:0x0,_0x49e2ae,_0x14c722),_0x49e2ae in _0x121c5b||(_0x121c5b[_0x49e2ae]=_0x3e6ab3['start'],_0xa1c7b1&&(_0x3e6ab3['end']=_0x3e6ab3['start'],_0x3e6ab3['start']=0x0));

}
}],'prefilter':function(_0x173727,_0x12cbe1){
_0x12cbe1?_0x176b9f['prefilters']['unshift'](_0x173727):_0x176b9f['prefilters']['push'](_0x173727);

}
}),_0x1e4b6b['speed']=function(_0x447347,_0x2274a9,_0x59f211){
var _0x3b5a7c=_0x447347&&'object'==typeof _0x447347?_0x1e4b6b['extend']({

},_0x447347):{
'complete':_0x59f211||!_0x59f211&&_0x2274a9||_0x1e4b6b['isFunction'](_0x447347)&&_0x447347,'duration':_0x447347,'easing':_0x59f211&&_0x2274a9||_0x2274a9&&!_0x1e4b6b['isFunction'](_0x2274a9)&&_0x2274a9
};
return _0x1e4b6b['fx']['off']?_0x3b5a7c['duration']=0x0:'number'!=typeof _0x3b5a7c['duration']&&(_0x3b5a7c['duration']in _0x1e4b6b['fx']['speeds']?_0x3b5a7c['duration']=_0x1e4b6b['fx']['speeds'][_0x3b5a7c['duration']]:_0x3b5a7c['duration']=_0x1e4b6b['fx']['speeds']['_default']),null!=_0x3b5a7c['queue']&&!0x0!==_0x3b5a7c['queue']||(_0x3b5a7c['queue']='fx'),_0x3b5a7c['old']=_0x3b5a7c['complete'],_0x3b5a7c['complete']=function(){
_0x1e4b6b['isFunction'](_0x3b5a7c['old'])&&_0x3b5a7c['old']['call'](this),_0x3b5a7c['queue']&&_0x1e4b6b['dequeue'](this,_0x3b5a7c['queue']);

},_0x3b5a7c;

},_0x1e4b6b['fn']['extend']({
'fadeTo':function(_0x15a6dd,_0x494dfa,_0x3b91bd,_0x633b11){
return this['filter'](_0x2b4d13)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x494dfa
},_0x15a6dd,_0x3b91bd,_0x633b11);

},'animate':function(_0x31c18d,_0x15ea44,_0x19f82d,_0x1bfbdc){
var _0x1f9518=_0x1e4b6b['isEmptyObject'](_0x31c18d),_0x1800c2=_0x1e4b6b['speed'](_0x15ea44,_0x19f82d,_0x1bfbdc);
return _0x15ea44=function(){
var _0x4b9eb=_0x176b9f(this,_0x1e4b6b['extend']({

},_0x31c18d),_0x1800c2);
(_0x1f9518||_0x3db7e7['get'](this,'finish'))&&_0x4b9eb['stop'](!0x0);

},(_0x15ea44['finish']=_0x15ea44,_0x1f9518||!0x1===_0x1800c2['queue']?this['each'](_0x15ea44):this['queue'](_0x1800c2['queue'],_0x15ea44));

},'stop':function(_0x4af34c,_0x3e6860,_0x380ca1){
var _0x5ac17f=function(_0x54598d){
var _0x42cf98=_0x54598d['stop'];
delete _0x54598d['stop'],_0x42cf98(_0x380ca1);

};
return'string'!=typeof _0x4af34c&&(_0x380ca1=_0x3e6860,_0x3e6860=_0x4af34c,_0x4af34c=void 0x0),_0x3e6860&&!0x1!==_0x4af34c&&this['queue'](_0x4af34c||'fx',[]),this['each'](function(){
var _0x24ac8e=!0x0,_0x5189a7=null!=_0x4af34c&&_0x4af34c+'queueHooks',_0x20e4b4=_0x1e4b6b['timers'],_0x43e2c6=_0x3db7e7['get'](this);
if(_0x5189a7)_0x43e2c6[_0x5189a7]&&_0x43e2c6[_0x5189a7]['stop']&&_0x5ac17f(_0x43e2c6[_0x5189a7]);
else{
for(_0x5189a7 in _0x43e2c6)_0x43e2c6[_0x5189a7]&&_0x43e2c6[_0x5189a7]['stop']&&_0x597216['test'](_0x5189a7)&&_0x5ac17f(_0x43e2c6[_0x5189a7]);

}for(_0x5189a7=_0x20e4b4['length'];
_0x5189a7--;
)_0x20e4b4[_0x5189a7]['elem']!==this||null!=_0x4af34c&&_0x20e4b4[_0x5189a7]['queue']!==_0x4af34c||(_0x20e4b4[_0x5189a7]['anim']['stop'](_0x380ca1),_0x24ac8e=!0x1,_0x20e4b4['splice'](_0x5189a7,0x1));
!_0x24ac8e&&_0x380ca1||_0x1e4b6b['dequeue'](this,_0x4af34c);

});

},'finish':function(_0xba8e95){
return!0x1!==_0xba8e95&&(_0xba8e95=_0xba8e95||'fx'),this['each'](function(){
var _0x5dd34b,_0x3ac868=_0x3db7e7['get'](this),_0x48fb6a=_0x3ac868[_0xba8e95+'queue'];
_0x5dd34b=_0x3ac868[_0xba8e95+'queueHooks'];
var _0xe3f0a2=_0x1e4b6b['timers'],_0x17edb6=_0x48fb6a?_0x48fb6a['length']:0x0;
_0x3ac868['finish']=!0x0,_0x1e4b6b['queue'](this,_0xba8e95,[]),_0x5dd34b&&_0x5dd34b['stop']&&_0x5dd34b['stop']['call'](this,!0x0);
for(_0x5dd34b=_0xe3f0a2['length'];
_0x5dd34b--;
)_0xe3f0a2[_0x5dd34b]['elem']===this&&_0xe3f0a2[_0x5dd34b]['queue']===_0xba8e95&&(_0xe3f0a2[_0x5dd34b]['anim']['stop'](!0x0),_0xe3f0a2['splice'](_0x5dd34b,0x1));
for(_0x5dd34b=0x0;
_0x5dd34b<_0x17edb6;
_0x5dd34b++)_0x48fb6a[_0x5dd34b]&&_0x48fb6a[_0x5dd34b]['finish']&&_0x48fb6a[_0x5dd34b]['finish']['call'](this);
delete _0x3ac868['finish'];

});

}
}),_0x1e4b6b['each'](['toggle','show','hide'],function(_0x3bbe56,_0x5feec){
var _0x5282c6=_0x1e4b6b['fn'][_0x5feec];
_0x1e4b6b['fn'][_0x5feec]=function(_0x271c19,_0x422ca5,_0x564543){
return null==_0x271c19||'boolean'==typeof _0x271c19?_0x5282c6['apply'](this,arguments):this['animate'](_0x441b0e(_0x5feec,!0x0),_0x271c19,_0x422ca5,_0x564543);

};

}),_0x1e4b6b['each']({
'slideDown':_0x441b0e('show'),'slideUp':_0x441b0e('hide'),'slideToggle':_0x441b0e('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x45780b,_0x24b1f1){
_0x1e4b6b['fn'][_0x45780b]=function(_0xa62f68,_0x4b5494,_0x4731ff){
return this['animate'](_0x24b1f1,_0xa62f68,_0x4b5494,_0x4731ff);

};

}),_0x1e4b6b['timers']=[],_0x1e4b6b['fx']['tick']=function(){
var _0x2c8578,_0x374dc0=0x0,_0x371b85=_0x1e4b6b['timers'];
for(_0x36db42=_0x1e4b6b['now']();
_0x374dc0<_0x371b85['length'];
_0x374dc0++)_0x2c8578=_0x371b85[_0x374dc0],_0x2c8578()||_0x371b85[_0x374dc0]!==_0x2c8578||_0x371b85['splice'](_0x374dc0--,0x1);
_0x371b85['length']||_0x1e4b6b['fx']['stop'](),_0x36db42=void 0x0;

},_0x1e4b6b['fx']['timer']=function(_0x3b4cb3){
_0x1e4b6b['timers']['push'](_0x3b4cb3),_0x1e4b6b['fx']['start']();

},_0x1e4b6b['fx']['interval']=0xd,_0x1e4b6b['fx']['start']=function(){
_0x30afe2||(_0x30afe2=!0x0,_0x563601());

},_0x1e4b6b['fx']['stop']=function(){
_0x30afe2=null;

},_0x1e4b6b['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x1e4b6b['fn']['delay']=function(_0x1f7874,_0x4308e0){
return _0x1f7874=_0x1e4b6b['fx']?_0x1e4b6b['fx']['speeds'][_0x1f7874]||_0x1f7874:_0x1f7874,_0x4308e0=_0x4308e0||'fx',this['queue'](_0x4308e0,function(_0x3669d4,_0x15d81e){
var _0x3258d4=_0x84dc0d['setTimeout'](_0x3669d4,_0x1f7874);
_0x15d81e['stop']=function(){
_0x84dc0d['clearTimeout'](_0x3258d4);

};

});

};
var _0x543b2f=_0x5db6e3['createElement']('input'),_0x26c2db=_0x5db6e3['createElement']('select')['appendChild'](_0x5db6e3['createElement']('option'));
_0x543b2f['type']='checkbox',_0x27e5d7['checkOn']=''!==_0x543b2f['value'],_0x27e5d7['optSelected']=_0x26c2db['selected'],_0x543b2f=_0x5db6e3['createElement']('input'),_0x543b2f['value']='t',_0x543b2f['type']='radio',_0x27e5d7['radioValue']='t'===_0x543b2f['value'];
var _0x175171,_0xed3e5b=_0x1e4b6b['expr']['attrHandle'];
_0x1e4b6b['fn']['extend']({
'attr':function(_0x5cfa0f,_0x3aad41){
return _0x4746a3(this,_0x1e4b6b['attr'],_0x5cfa0f,_0x3aad41,0x1<arguments['length']);

},'removeAttr':function(_0x3afe40){
return this['each'](function(){
_0x1e4b6b['removeAttr'](this,_0x3afe40);

});

}
}),_0x1e4b6b['extend']({
'attr':function(_0x5c5721,_0x492890,_0x36e142){
var _0x2cd158,_0x3418b3,_0x461a4a=_0x5c5721['nodeType'];
if(0x3!==_0x461a4a&&0x8!==_0x461a4a&&0x2!==_0x461a4a)return'undefined'==typeof _0x5c5721['getAttribute']?_0x1e4b6b['prop'](_0x5c5721,_0x492890,_0x36e142):(0x1===_0x461a4a&&_0x1e4b6b['isXMLDoc'](_0x5c5721)||(_0x3418b3=_0x1e4b6b['attrHooks'][_0x492890['toLowerCase']()]||(_0x1e4b6b['expr']['match']['bool']['test'](_0x492890)?_0x175171:void 0x0)),void 0x0!==_0x36e142?null===_0x36e142?void _0x1e4b6b['removeAttr'](_0x5c5721,_0x492890):_0x3418b3&&'set'in _0x3418b3&&void 0x0!==(_0x2cd158=_0x3418b3['set'](_0x5c5721,_0x36e142,_0x492890))?_0x2cd158:(_0x5c5721['setAttribute'](_0x492890,_0x36e142+''),_0x36e142):_0x3418b3&&'get'in _0x3418b3&&null!==(_0x2cd158=_0x3418b3['get'](_0x5c5721,_0x492890))?_0x2cd158:(_0x2cd158=_0x1e4b6b['find']['attr'](_0x5c5721,_0x492890),null==_0x2cd158?void 0x0:_0x2cd158));

},'attrHooks':{
'type':{
'set':function(_0xae0cb5,_0x4a5000){
if(!_0x27e5d7['radioValue']&&'radio'===_0x4a5000&&_0x5ef0da(_0xae0cb5,'input')){
var _0x31aab0=_0xae0cb5['value'];
return _0xae0cb5['setAttribute']('type',_0x4a5000),_0x31aab0&&(_0xae0cb5['value']=_0x31aab0),_0x4a5000;

}
}
}
},'removeAttr':function(_0x598a3e,_0x28eb12){
var _0x20083c,_0x57ea74=0x0,_0x3a67dd=_0x28eb12&&_0x28eb12['match'](_0xb6e2c1);
if(_0x3a67dd&&0x1===_0x598a3e['nodeType']){
for(;
_0x20083c=_0x3a67dd[_0x57ea74++];
)_0x598a3e['removeAttribute'](_0x20083c);

}
}
}),_0x175171={
'set':function(_0x5998e6,_0x5a4b52,_0x5f1056){
return!0x1===_0x5a4b52?_0x1e4b6b['removeAttr'](_0x5998e6,_0x5f1056):_0x5998e6['setAttribute'](_0x5f1056,_0x5f1056),_0x5f1056;

}
},_0x1e4b6b['each'](_0x1e4b6b['expr']['match']['bool']['source']['match'](/\w+/g),function(_0xcad11d,_0x1b4413){
var _0x32722c=_0xed3e5b[_0x1b4413]||_0x1e4b6b['find']['attr'];
_0xed3e5b[_0x1b4413]=function(_0x203b0f,_0x22cacc,_0x807003){
var _0x1a712b,_0x38426b,_0x101d5e=_0x22cacc['toLowerCase']();
return _0x807003||(_0x38426b=_0xed3e5b[_0x101d5e],_0xed3e5b[_0x101d5e]=_0x1a712b,_0x1a712b=null!=_0x32722c(_0x203b0f,_0x22cacc,_0x807003)?_0x101d5e:null,_0xed3e5b[_0x101d5e]=_0x38426b),_0x1a712b;

};

});
var _0x3bc746=/^(?:input|select|textarea|button)$/i,_0x4e4f5f=/^(?:a|area)$/i;
_0x1e4b6b['fn']['extend']({
'prop':function(_0x1b8c8a,_0x7ce514){
return _0x4746a3(this,_0x1e4b6b['prop'],_0x1b8c8a,_0x7ce514,0x1<arguments['length']);

},'removeProp':function(_0x1f85f6){
return this['each'](function(){
delete this[_0x1e4b6b['propFix'][_0x1f85f6]||_0x1f85f6];

});

}
}),_0x1e4b6b['extend']({
'prop':function(_0x14cd65,_0x33c313,_0x11c842){
var _0x3edd72,_0x54c0c8,_0x4f263b=_0x14cd65['nodeType'];
if(0x3!==_0x4f263b&&0x8!==_0x4f263b&&0x2!==_0x4f263b)return 0x1===_0x4f263b&&_0x1e4b6b['isXMLDoc'](_0x14cd65)||(_0x33c313=_0x1e4b6b['propFix'][_0x33c313]||_0x33c313,_0x54c0c8=_0x1e4b6b['propHooks'][_0x33c313]),void 0x0!==_0x11c842?_0x54c0c8&&'set'in _0x54c0c8&&void 0x0!==(_0x3edd72=_0x54c0c8['set'](_0x14cd65,_0x11c842,_0x33c313))?_0x3edd72:_0x14cd65[_0x33c313]=_0x11c842:_0x54c0c8&&'get'in _0x54c0c8&&null!==(_0x3edd72=_0x54c0c8['get'](_0x14cd65,_0x33c313))?_0x3edd72:_0x14cd65[_0x33c313];

},'propHooks':{
'tabIndex':{
'get':function(_0x4e2774){
var _0x30d901=_0x1e4b6b['find']['attr'](_0x4e2774,'tabindex');
return _0x30d901?parseInt(_0x30d901,0xa):_0x3bc746['test'](_0x4e2774['nodeName'])||_0x4e4f5f['test'](_0x4e2774['nodeName'])&&_0x4e2774['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x27e5d7['optSelected']||(_0x1e4b6b['propHooks']['selected']={
'get':function(_0x50eaa6){
return _0x50eaa6=_0x50eaa6['parentNode'],(_0x50eaa6&&_0x50eaa6['parentNode']&&_0x50eaa6['parentNode']['selectedIndex'],null);

},'set':function(_0x1735ec){
_0x1735ec=_0x1735ec['parentNode'],_0x1735ec&&(_0x1735ec['selectedIndex'],_0x1735ec['parentNode']&&_0x1735ec['parentNode']['selectedIndex']);

}
}),_0x1e4b6b['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x1e4b6b['propFix'][this['toLowerCase']()]=this;

}),_0x1e4b6b['fn']['extend']({
'addClass':function(_0x415ad1){
var _0xa0c779,_0x1602f5,_0x239e1b,_0x11348e,_0x53704a,_0x2179da,_0x3193cc=0x0;
if(_0x1e4b6b['isFunction'](_0x415ad1))return this['each'](function(_0x377a90){
_0x1e4b6b(this)['addClass'](_0x415ad1['call'](this,_0x377a90,_0x5c7e3b(this)));

});
if('string'==typeof _0x415ad1&&_0x415ad1){
for(_0xa0c779=_0x415ad1['match'](_0xb6e2c1)||[];
_0x1602f5=this[_0x3193cc++];
)if(_0x11348e=_0x5c7e3b(_0x1602f5),_0x239e1b=0x1===_0x1602f5['nodeType']&&'\x20'+_0x2e8662(_0x11348e)+'\x20'){
for(_0x2179da=0x0;
_0x53704a=_0xa0c779[_0x2179da++];
)0x0>_0x239e1b['indexOf']('\x20'+_0x53704a+'\x20')&&(_0x239e1b+=_0x53704a+'\x20');
_0x239e1b=_0x2e8662(_0x239e1b),_0x11348e!==_0x239e1b&&_0x1602f5['setAttribute']('class',_0x239e1b);

}
}return this;

},'removeClass':function(_0xaf9d96){
var _0x195341,_0x21e6b2,_0x3a2391,_0x4b3820,_0x586328,_0x174f2f,_0x300f96=0x0;
if(_0x1e4b6b['isFunction'](_0xaf9d96))return this['each'](function(_0x9035e3){
_0x1e4b6b(this)['removeClass'](_0xaf9d96['call'](this,_0x9035e3,_0x5c7e3b(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0xaf9d96&&_0xaf9d96){
for(_0x195341=_0xaf9d96['match'](_0xb6e2c1)||[];
_0x21e6b2=this[_0x300f96++];
)if(_0x4b3820=_0x5c7e3b(_0x21e6b2),_0x3a2391=0x1===_0x21e6b2['nodeType']&&'\x20'+_0x2e8662(_0x4b3820)+'\x20'){
for(_0x174f2f=0x0;
_0x586328=_0x195341[_0x174f2f++];
)for(;
-0x1<_0x3a2391['indexOf']('\x20'+_0x586328+'\x20');
)_0x3a2391=_0x3a2391['replace']('\x20'+_0x586328+'\x20','\x20');
_0x3a2391=_0x2e8662(_0x3a2391),_0x4b3820!==_0x3a2391&&_0x21e6b2['setAttribute']('class',_0x3a2391);

}
}return this;

},'toggleClass':function(_0x6077d1,_0x16e2cb){
var _0x474400=typeof _0x6077d1;
return'boolean'==typeof _0x16e2cb&&'string'===_0x474400?_0x16e2cb?this['addClass'](_0x6077d1):this['removeClass'](_0x6077d1):_0x1e4b6b['isFunction'](_0x6077d1)?this['each'](function(_0x41aed7){
_0x1e4b6b(this)['toggleClass'](_0x6077d1['call'](this,_0x41aed7,_0x5c7e3b(this),_0x16e2cb),_0x16e2cb);

}):this['each'](function(){
var _0x4c05b5,_0x2081f2,_0x42dae4,_0x327648;
if('string'===_0x474400){
_0x2081f2=0x0,_0x42dae4=_0x1e4b6b(this);
for(_0x327648=_0x6077d1['match'](_0xb6e2c1)||[];
_0x4c05b5=_0x327648[_0x2081f2++];
)_0x42dae4['hasClass'](_0x4c05b5)?_0x42dae4['removeClass'](_0x4c05b5):_0x42dae4['addClass'](_0x4c05b5);

}else void 0x0!==_0x6077d1&&'boolean'!==_0x474400||(_0x4c05b5=_0x5c7e3b(this),_0x4c05b5&&_0x3db7e7['set'](this,'__className__',_0x4c05b5),this['setAttribute']&&this['setAttribute']('class',_0x4c05b5||!0x1===_0x6077d1?'':_0x3db7e7['get'](this,'__className__')||''));

});

},'hasClass':function(_0x48de73){
var _0x3ea543,_0x2d60bd=0x0;
for(_0x48de73='\x20'+_0x48de73+'\x20';
_0x3ea543=this[_0x2d60bd++];
)if(0x1===_0x3ea543['nodeType']&&-0x1<('\x20'+_0x2e8662(_0x5c7e3b(_0x3ea543))+'\x20')['indexOf'](_0x48de73))return!0x0;
return!0x1;

}
});
var _0x14943a=/\r/g;
_0x1e4b6b['fn']['extend']({
'val':function(_0x509965){
var _0x12835,_0x2c53ec,_0xccdc88,_0x209cec=this[0x0];
if(arguments['length'])return _0xccdc88=_0x1e4b6b['isFunction'](_0x509965),this['each'](function(_0x55011d){
var _0x46efe9;
0x1===this['nodeType']&&(_0x46efe9=_0xccdc88?_0x509965['call'](this,_0x55011d,_0x1e4b6b(this)['val']()):_0x509965,null==_0x46efe9?_0x46efe9='':'number'==typeof _0x46efe9?_0x46efe9+='':Array['isArray'](_0x46efe9)&&(_0x46efe9=_0x1e4b6b['map'](_0x46efe9,function(_0x823bb6){
return null==_0x823bb6?'':_0x823bb6+'';

})),_0x12835=_0x1e4b6b['valHooks'][this['type']]||_0x1e4b6b['valHooks'][this['nodeName']['toLowerCase']()],_0x12835&&'set'in _0x12835&&void 0x0!==_0x12835['set'](this,_0x46efe9,'value')||(this['value']=_0x46efe9));

});
if(_0x209cec)return _0x12835=_0x1e4b6b['valHooks'][_0x209cec['type']]||_0x1e4b6b['valHooks'][_0x209cec['nodeName']['toLowerCase']()],_0x12835&&'get'in _0x12835&&void 0x0!==(_0x2c53ec=_0x12835['get'](_0x209cec,'value'))?_0x2c53ec:(_0x2c53ec=_0x209cec['value'],'string'==typeof _0x2c53ec?_0x2c53ec['replace'](_0x14943a,''):null==_0x2c53ec?'':_0x2c53ec);

}
}),_0x1e4b6b['extend']({
'valHooks':{
'option':{
'get':function(_0x30c5c5){
var _0x449b47=_0x1e4b6b['find']['attr'](_0x30c5c5,'value');
return null!=_0x449b47?_0x449b47:_0x2e8662(_0x1e4b6b['text'](_0x30c5c5));

}
},'select':{
'get':function(_0x2bafdc){
var _0x186677,_0x3255e6,_0x52f142=_0x2bafdc['options'],_0x35a968=_0x2bafdc['selectedIndex'],_0xc459be='select-one'===_0x2bafdc['type'],_0x575548=_0xc459be?null:[],_0x4257e7=_0xc459be?_0x35a968+0x1:_0x52f142['length'];
for(_0x3255e6=0x0>_0x35a968?_0x4257e7:_0xc459be?_0x35a968:0x0;
_0x3255e6<_0x4257e7;
_0x3255e6++)if(_0x186677=_0x52f142[_0x3255e6],(_0x186677['selected']||_0x3255e6===_0x35a968)&&!_0x186677['disabled']&&(!_0x186677['parentNode']['disabled']||!_0x5ef0da(_0x186677['parentNode'],'optgroup'))){
if(_0x2bafdc=_0x1e4b6b(_0x186677)['val'](),_0xc459be)return _0x2bafdc;
_0x575548['push'](_0x2bafdc);

}return _0x575548;

},'set':function(_0x2912f5,_0x51a081){
for(var _0x33f999,_0x1d7f54,_0x414d21=_0x2912f5['options'],_0x25b39c=_0x1e4b6b['makeArray'](_0x51a081),_0x2943cc=_0x414d21['length'];
_0x2943cc--;
)_0x1d7f54=_0x414d21[_0x2943cc],(_0x1d7f54['selected']=-0x1<_0x1e4b6b['inArray'](_0x1e4b6b['valHooks']['option']['get'](_0x1d7f54),_0x25b39c))&&(_0x33f999=!0x0);
return _0x33f999||(_0x2912f5['selectedIndex']=-0x1),_0x25b39c;

}
}
}
}),_0x1e4b6b['each'](['radio','checkbox'],function(){
_0x1e4b6b['valHooks'][this]={
'set':function(_0x3b36b3,_0x5e8a69){
if(Array['isArray'](_0x5e8a69))return _0x3b36b3['checked']=-0x1<_0x1e4b6b['inArray'](_0x1e4b6b(_0x3b36b3)['val'](),_0x5e8a69);

}
},_0x27e5d7['checkOn']||(_0x1e4b6b['valHooks'][this]['get']=function(_0x176580){
return null===_0x176580['getAttribute']('value')?'on':_0x176580['value'];

});

});
var _0x1efbb7=/^(?:focusinfocus|focusoutblur)$/;
_0x1e4b6b['extend'](_0x1e4b6b['event'],{
'trigger':function(_0x3d1dc2,_0x5c83ac,_0x387267,_0x436a64){
var _0x473776,_0x1ee7dc,_0x522b1c,_0x52ea5f,_0x22791c,_0x1261a0,_0x487cff,_0x3092e1=[_0x387267||_0x5db6e3],_0x587a00=_0x528785['call'](_0x3d1dc2,'type')?_0x3d1dc2['type']:_0x3d1dc2;
_0x473776=_0x528785['call'](_0x3d1dc2,'namespace')?_0x3d1dc2['namespace']['split']('.'):[];
if(_0x1ee7dc=_0x522b1c=_0x387267=_0x387267||_0x5db6e3,0x3!==_0x387267['nodeType']&&0x8!==_0x387267['nodeType']&&!_0x1efbb7['test'](_0x587a00+_0x1e4b6b['event']['triggered'])&&(-0x1<_0x587a00['indexOf']('.')&&(_0x473776=_0x587a00['split']('.'),_0x587a00=_0x473776['shift'](),_0x473776['sort']()),_0x22791c=0x0>_0x587a00['indexOf'](':')&&'on'+_0x587a00,_0x3d1dc2=_0x3d1dc2[_0x1e4b6b['expando']]?_0x3d1dc2:new _0x1e4b6b['Event'](_0x587a00,'object'==typeof _0x3d1dc2&&_0x3d1dc2),_0x3d1dc2['isTrigger']=_0x436a64?0x2:0x3,_0x3d1dc2['namespace']=_0x473776['join']('.'),_0x3d1dc2['rnamespace']=_0x3d1dc2['namespace']?RegExp('(^|\x5c.)'+_0x473776['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x3d1dc2['result']=void 0x0,_0x3d1dc2['target']||(_0x3d1dc2['target']=_0x387267),_0x5c83ac=null==_0x5c83ac?[_0x3d1dc2]:_0x1e4b6b['makeArray'](_0x5c83ac,[_0x3d1dc2]),_0x487cff=_0x1e4b6b['event']['special'][_0x587a00]||{

},_0x436a64||!_0x487cff['trigger']||!0x1!==_0x487cff['trigger']['apply'](_0x387267,_0x5c83ac))){
if(!_0x436a64&&!_0x487cff['noBubble']&&!_0x1e4b6b['isWindow'](_0x387267)){
_0x52ea5f=_0x487cff['delegateType']||_0x587a00;
for(_0x1efbb7['test'](_0x52ea5f+_0x587a00)||(_0x1ee7dc=_0x1ee7dc['parentNode']);
_0x1ee7dc;
_0x1ee7dc=_0x1ee7dc['parentNode'])_0x3092e1['push'](_0x1ee7dc),_0x522b1c=_0x1ee7dc;
_0x522b1c===(_0x387267['ownerDocument']||_0x5db6e3)&&_0x3092e1['push'](_0x522b1c['defaultView']||_0x522b1c['parentWindow']||_0x84dc0d);

}for(_0x473776=0x0;
(_0x1ee7dc=_0x3092e1[_0x473776++])&&!_0x3d1dc2['isPropagationStopped']();
)_0x3d1dc2['type']=0x1<_0x473776?_0x52ea5f:_0x487cff['bindType']||_0x587a00,(_0x1261a0=(_0x3db7e7['get'](_0x1ee7dc,'events')||{

})[_0x3d1dc2['type']]&&_0x3db7e7['get'](_0x1ee7dc,'handle'))&&_0x1261a0['apply'](_0x1ee7dc,_0x5c83ac),(_0x1261a0=_0x22791c&&_0x1ee7dc[_0x22791c])&&_0x1261a0['apply']&&_0x47b7d3(_0x1ee7dc)&&(_0x3d1dc2['result']=_0x1261a0['apply'](_0x1ee7dc,_0x5c83ac),!0x1===_0x3d1dc2['result']&&_0x3d1dc2['preventDefault']());
return _0x3d1dc2['type']=_0x587a00,_0x436a64||_0x3d1dc2['isDefaultPrevented']()||_0x487cff['_default']&&!0x1!==_0x487cff['_default']['apply'](_0x3092e1['pop'](),_0x5c83ac)||!_0x47b7d3(_0x387267)||_0x22791c&&_0x1e4b6b['isFunction'](_0x387267[_0x587a00])&&!_0x1e4b6b['isWindow'](_0x387267)&&(_0x522b1c=_0x387267[_0x22791c],_0x522b1c&&(_0x387267[_0x22791c]=null),_0x1e4b6b['event']['triggered']=_0x587a00,_0x387267[_0x587a00](),_0x1e4b6b['event']['triggered']=void 0x0,_0x522b1c&&(_0x387267[_0x22791c]=_0x522b1c)),_0x3d1dc2['result'];

}
},'simulate':function(_0xd1e149,_0x55f96d,_0x57c656){
_0xd1e149=_0x1e4b6b['extend'](new _0x1e4b6b['Event'](),_0x57c656,{
'type':_0xd1e149,'isSimulated':!0x0
}),_0x1e4b6b['event']['trigger'](_0xd1e149,null,_0x55f96d);

}
}),_0x1e4b6b['fn']['extend']({
'trigger':function(_0x3936cf,_0x3f81a6){
return this['each'](function(){
_0x1e4b6b['event']['trigger'](_0x3936cf,_0x3f81a6,this);

});

},'triggerHandler':function(_0x13a316,_0x4f0104){
var _0x1bdf77=this[0x0];
if(_0x1bdf77)return _0x1e4b6b['event']['trigger'](_0x13a316,_0x4f0104,_0x1bdf77,!0x0);

}
}),_0x1e4b6b['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x101ad3,_0x1d8d1c){
_0x1e4b6b['fn'][_0x1d8d1c]=function(_0x344937,_0x2193c1){
return 0x0<arguments['length']?this['on'](_0x1d8d1c,null,_0x344937,_0x2193c1):this['trigger'](_0x1d8d1c);

};

}),_0x1e4b6b['fn']['extend']({
'hover':function(_0x54df77,_0x312080){
return this['mouseenter'](_0x54df77)['mouseleave'](_0x312080||_0x54df77);

}
}),_0x27e5d7['focusin']='onfocusin'in _0x84dc0d,_0x27e5d7['focusin']||_0x1e4b6b['each']({
'focus':'focusin','blur':'focusout'
},function(_0x229e75,_0x19fabc){
var _0x5046aa=function(_0x20d23c){
_0x1e4b6b['event']['simulate'](_0x19fabc,_0x20d23c['target'],_0x1e4b6b['event']['fix'](_0x20d23c));

};
_0x1e4b6b['event']['special'][_0x19fabc]={
'setup':function(){
var _0x4144af=this['ownerDocument']||this,_0x4390a7=_0x3db7e7['access'](_0x4144af,_0x19fabc);
_0x4390a7||_0x4144af['addEventListener'](_0x229e75,_0x5046aa,!0x0),_0x3db7e7['access'](_0x4144af,_0x19fabc,(_0x4390a7||0x0)+0x1);

},'teardown':function(){
var _0x4fe39b=this['ownerDocument']||this,_0x3dc41a=_0x3db7e7['access'](_0x4fe39b,_0x19fabc)-0x1;
_0x3dc41a?_0x3db7e7['access'](_0x4fe39b,_0x19fabc,_0x3dc41a):(_0x4fe39b['removeEventListener'](_0x229e75,_0x5046aa,!0x0),_0x3db7e7['remove'](_0x4fe39b,_0x19fabc));

}
};

});
var _0x2b2017=_0x84dc0d['location'],_0x36da63=_0x1e4b6b['now'](),_0x21b906=/\?/;
_0x1e4b6b['parseXML']=function(_0xe2d946){
var _0x3aa452;
if(!_0xe2d946||'string'!=typeof _0xe2d946)return null;
try{
_0x3aa452=new _0x84dc0d['DOMParser']()['parseFromString'](_0xe2d946,'text/xml');

}catch(_0x56abda){
_0x3aa452=void 0x0;

}return _0x3aa452&&!_0x3aa452['getElementsByTagName']('parsererror')['length']||_0x1e4b6b['error']('Invalid\x20XML:\x20'+_0xe2d946),_0x3aa452;

};
var _0x82636d=/\[\]$/,_0xd45d93=/\r?\n/g,_0x105de1=/^(?:submit|button|image|reset|file)$/i,_0x5d3d44=/^(?:input|select|textarea|keygen)/i;
_0x1e4b6b['param']=function(_0x35181c,_0xf7de01){
var _0x19ce85,_0x46a7b7=[],_0x5615ac=function(_0x3a7485,_0x3a4d3d){
var _0x51b626=_0x1e4b6b['isFunction'](_0x3a4d3d)?_0x3a4d3d():_0x3a4d3d;
_0x46a7b7[_0x46a7b7['length']]=encodeURIComponent(_0x3a7485)+'='+encodeURIComponent(null==_0x51b626?'':_0x51b626);

};
if(Array['isArray'](_0x35181c)||_0x35181c['jquery']&&!_0x1e4b6b['isPlainObject'](_0x35181c))_0x1e4b6b['each'](_0x35181c,function(){
_0x5615ac(this['name'],this['value']);

});
else{
for(_0x19ce85 in _0x35181c)_0x27c5d8(_0x19ce85,_0x35181c[_0x19ce85],_0xf7de01,_0x5615ac);

}return _0x46a7b7['join']('&');

},_0x1e4b6b['fn']['extend']({
'serialize':function(){
return _0x1e4b6b['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x523ec8=_0x1e4b6b['prop'](this,'elements');
return _0x523ec8?_0x1e4b6b['makeArray'](_0x523ec8):this;

})['filter'](function(){
var _0x34bb3f=this['type'];
return this['name']&&!_0x1e4b6b(this)['is'](':disabled')&&_0x5d3d44['test'](this['nodeName'])&&!_0x105de1['test'](_0x34bb3f)&&(this['checked']||!_0x117b02['test'](_0x34bb3f));

})['map'](function(_0x469c94,_0x5f01f7){
var _0x25857b=_0x1e4b6b(this)['val']();
return null==_0x25857b?null:Array['isArray'](_0x25857b)?_0x1e4b6b['map'](_0x25857b,function(_0x73d8c6){
return{
'name':_0x5f01f7['name'],'value':_0x73d8c6['replace'](_0xd45d93,'\x0d\x0a')
};

}):{
'name':_0x5f01f7['name'],'value':_0x25857b['replace'](_0xd45d93,'\x0d\x0a')
};

})['get']();

}
});
var _0x5da863=/%20/g,_0x5d73e8=/#.*$/,_0x3437ff=/([?&])_=[^&]*/,_0x4c7b90=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0xec7902=/^(?:GET|HEAD)$/,_0x4d7321=/^\/\//,_0x459549={

},_0x10ddfc={

},_0x2dfae5='*/'['concat']('*'),_0xe68e21=_0x5db6e3['createElement']('a');
_0xe68e21['href']=_0x2b2017['href'],_0x1e4b6b['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x2b2017['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x2b2017['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x2dfae5,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x1e4b6b['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x2deafc,_0x59f80f){
return _0x59f80f?_0x23f123(_0x23f123(_0x2deafc,_0x1e4b6b['ajaxSettings']),_0x59f80f):_0x23f123(_0x1e4b6b['ajaxSettings'],_0x2deafc);

},'ajaxPrefilter':_0x3da35f(_0x459549),'ajaxTransport':_0x3da35f(_0x10ddfc),'ajax':function(_0x4d9288,_0x50a215){
function _0x31c622(_0x588319,_0x3b3867,_0x1878cd,_0x488380){
var _0x58c3a9,_0x124e16,_0x5707b0,_0x371fea,_0xf8dae9=_0x3b3867;
if(!_0x5b57a8){
_0x5b57a8=!0x0,_0x17793b&&_0x84dc0d['clearTimeout'](_0x17793b),_0x1fa6b1=void 0x0,_0x39bd6e=_0x488380||'',_0x5a3f25['readyState']=0x0<_0x588319?0x4:0x0,_0x488380=0xc8<=_0x588319&&0x12c>_0x588319||0x130===_0x588319;
if(_0x1878cd){
_0x5707b0=_0x23ba77;
for(var _0x313371=_0x5a3f25,_0x3e63a8,_0x334db0,_0x537d8f,_0x120f7a,_0x3b8190=_0x5707b0['contents'],_0x1f50ba=_0x5707b0['dataTypes'];
'*'===_0x1f50ba[0x0];
)_0x1f50ba['shift'](),void 0x0===_0x3e63a8&&(_0x3e63a8=_0x5707b0['mimeType']||_0x313371['getResponseHeader']('Content-Type'));
if(_0x3e63a8){
for(_0x334db0 in _0x3b8190)if(_0x3b8190[_0x334db0]&&_0x3b8190[_0x334db0]['test'](_0x3e63a8)){
_0x1f50ba['unshift'](_0x334db0);
break;

}
}if(_0x1f50ba[0x0]in _0x1878cd)_0x537d8f=_0x1f50ba[0x0];
else{
for(_0x334db0 in _0x1878cd){
if(!_0x1f50ba[0x0]||_0x5707b0['converters'][_0x334db0+'\x20'+_0x1f50ba[0x0]]){
_0x537d8f=_0x334db0;
break;

}_0x120f7a||(_0x120f7a=_0x334db0);

}_0x537d8f=_0x537d8f||_0x120f7a;

}_0x5707b0=_0x1878cd=_0x537d8f?(_0x537d8f!==_0x1f50ba[0x0]&&_0x1f50ba['unshift'](_0x537d8f),_0x1878cd[_0x537d8f]):void 0x0;

}var _0x5adbe5;
_0x2a545d:{
_0x1878cd=_0x23ba77,_0x3e63a8=_0x5707b0,_0x334db0=_0x5a3f25,_0x537d8f=_0x488380;
var _0x106e62,_0x15dbfb,_0x105e21;
_0x5707b0={

},_0x313371=_0x1878cd['dataTypes']['slice']();
if(_0x313371[0x1]){
for(_0x106e62 in _0x1878cd['converters'])_0x5707b0[_0x106e62['toLowerCase']()]=_0x1878cd['converters'][_0x106e62];

}for(_0x120f7a=_0x313371['shift']();
_0x120f7a;
)if(_0x1878cd['responseFields'][_0x120f7a]&&(_0x334db0[_0x1878cd['responseFields'][_0x120f7a]]=_0x3e63a8),!_0x105e21&&_0x537d8f&&_0x1878cd['dataFilter']&&(_0x3e63a8=_0x1878cd['dataFilter'](_0x3e63a8,_0x1878cd['dataType'])),_0x105e21=_0x120f7a,_0x120f7a=_0x313371['shift']()){
if('*'===_0x120f7a)_0x120f7a=_0x105e21;
else{
if('*'!==_0x105e21&&_0x105e21!==_0x120f7a){
if(_0x106e62=_0x5707b0[_0x105e21+'\x20'+_0x120f7a]||_0x5707b0['*\x20'+_0x120f7a],!_0x106e62){
for(_0x5adbe5 in _0x5707b0)if(_0x15dbfb=_0x5adbe5['split']('\x20'),_0x15dbfb[0x1]===_0x120f7a&&(_0x106e62=_0x5707b0[_0x105e21+'\x20'+_0x15dbfb[0x0]]||_0x5707b0['*\x20'+_0x15dbfb[0x0]])){
!0x0===_0x106e62?_0x106e62=_0x5707b0[_0x5adbe5]:!0x0!==_0x5707b0[_0x5adbe5]&&(_0x120f7a=_0x15dbfb[0x0],_0x313371['unshift'](_0x15dbfb[0x1]));
break;

}
}if(!0x0!==_0x106e62){
if(_0x106e62&&_0x1878cd['throws'])_0x3e63a8=_0x106e62(_0x3e63a8);
else try{
_0x3e63a8=_0x106e62(_0x3e63a8);

}catch(_0x5aec69){
_0x5adbe5={
'state':'parsererror','error':_0x106e62?_0x5aec69:'No\x20conversion\x20from\x20'+_0x105e21+'\x20to\x20'+_0x120f7a
};
break _0x2a545d;

}
}
}
}
}_0x5adbe5={
'state':'success','data':_0x3e63a8
};

}_0x5707b0=_0x5adbe5,_0x488380?(_0x23ba77['ifModified']&&(_0x371fea=_0x5a3f25['getResponseHeader']('Last-Modified'),_0x371fea&&(_0x1e4b6b['lastModified'][_0x4785f6]=_0x371fea),_0x371fea=_0x5a3f25['getResponseHeader']('etag'),_0x371fea&&(_0x1e4b6b['etag'][_0x4785f6]=_0x371fea)),0xcc===_0x588319||'HEAD'===_0x23ba77['type']?_0xf8dae9='nocontent':0x130===_0x588319?_0xf8dae9='notmodified':(_0xf8dae9=_0x5707b0['state'],_0x58c3a9=_0x5707b0['data'],_0x124e16=_0x5707b0['error'],_0x488380=!_0x124e16)):(_0x124e16=_0xf8dae9,!_0x588319&&_0xf8dae9||(_0xf8dae9='error',0x0>_0x588319&&(_0x588319=0x0))),_0x5a3f25['status']=_0x588319,_0x5a3f25['statusText']=(_0x3b3867||_0xf8dae9)+'',_0x488380?_0x3c093f['resolveWith'](_0x11e34d,[_0x58c3a9,_0xf8dae9,_0x5a3f25]):_0x3c093f['rejectWith'](_0x11e34d,[_0x5a3f25,_0xf8dae9,_0x124e16]),_0x5a3f25['statusCode'](_0x1f854b),_0x1f854b=void 0x0,_0x52f128&&_0x48afd5['trigger'](_0x488380?'ajaxSuccess':'ajaxError',[_0x5a3f25,_0x23ba77,_0x488380?_0x58c3a9:_0x124e16]),_0x3b5af3['fireWith'](_0x11e34d,[_0x5a3f25,_0xf8dae9]),_0x52f128&&(_0x48afd5['trigger']('ajaxComplete',[_0x5a3f25,_0x23ba77]),--_0x1e4b6b['active']||_0x1e4b6b['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x4d9288&&(_0x50a215=_0x4d9288,_0x4d9288=void 0x0),_0x50a215=_0x50a215||{

};
var _0x1fa6b1,_0x4785f6,_0x39bd6e,_0x2c8d60,_0x17793b,_0x2a4c01,_0x5b57a8,_0x52f128,_0x356322,_0x44aae2,_0x23ba77=_0x1e4b6b['ajaxSetup']({

},_0x50a215),_0x11e34d=_0x23ba77['context']||_0x23ba77,_0x48afd5=_0x23ba77['context']&&(_0x11e34d['nodeType']||_0x11e34d['jquery'])?_0x1e4b6b(_0x11e34d):_0x1e4b6b['event'],_0x3c093f=_0x1e4b6b['Deferred'](),_0x3b5af3=_0x1e4b6b['Callbacks']('once\x20memory'),_0x1f854b=_0x23ba77['statusCode']||{

},_0x4ed12a={

},_0x5747ef={

},_0x4bed98='canceled',_0x5a3f25={
'readyState':0x0,'getResponseHeader':function(_0x224a7c){
var _0x470f8e;
if(_0x5b57a8){
if(!_0x2c8d60){
for(_0x2c8d60={

};
_0x470f8e=_0x4c7b90['exec'](_0x39bd6e);
)_0x2c8d60[_0x470f8e[0x1]['toLowerCase']()]=_0x470f8e[0x2];

}_0x470f8e=_0x2c8d60[_0x224a7c['toLowerCase']()];

}return null==_0x470f8e?null:_0x470f8e;

},'getAllResponseHeaders':function(){
return _0x5b57a8?_0x39bd6e:null;

},'setRequestHeader':function(_0x16c4cc,_0x2b371d){
return null==_0x5b57a8&&(_0x16c4cc=_0x5747ef[_0x16c4cc['toLowerCase']()]=_0x5747ef[_0x16c4cc['toLowerCase']()]||_0x16c4cc,_0x4ed12a[_0x16c4cc]=_0x2b371d),this;

},'overrideMimeType':function(_0x35004d){
return null==_0x5b57a8&&(_0x23ba77['mimeType']=_0x35004d),this;

},'statusCode':function(_0xa475d2){
var _0x38b965;
if(_0xa475d2){
if(_0x5b57a8)_0x5a3f25['always'](_0xa475d2[_0x5a3f25['status']]);
else{
for(_0x38b965 in _0xa475d2)_0x1f854b[_0x38b965]=[_0x1f854b[_0x38b965],_0xa475d2[_0x38b965]];

}
}return this;

},'abort':function(_0x24fb77){
return _0x24fb77=_0x24fb77||_0x4bed98,(_0x1fa6b1&&_0x1fa6b1['abort'](_0x24fb77),_0x31c622(0x0,_0x24fb77),this);

}
};
if(_0x3c093f['promise'](_0x5a3f25),_0x23ba77['url']=((_0x4d9288||_0x23ba77['url']||_0x2b2017['href'])+'')['replace'](_0x4d7321,_0x2b2017['protocol']+'//'),_0x23ba77['type']=_0x50a215['method']||_0x50a215['type']||_0x23ba77['method']||_0x23ba77['type'],_0x23ba77['dataTypes']=(_0x23ba77['dataType']||'*')['toLowerCase']()['match'](_0xb6e2c1)||[''],null==_0x23ba77['crossDomain']){
_0x2a4c01=_0x5db6e3['createElement']('a');
try{
_0x2a4c01['href']=_0x23ba77['url'],_0x2a4c01['href']=_0x2a4c01['href'],_0x23ba77['crossDomain']=_0xe68e21['protocol']+'//'+_0xe68e21['host']!=_0x2a4c01['protocol']+'//'+_0x2a4c01['host'];

}catch(_0x1febec){
_0x23ba77['crossDomain']=!0x0;

}
}if(_0x23ba77['data']&&_0x23ba77['processData']&&'string'!=typeof _0x23ba77['data']&&(_0x23ba77['data']=_0x1e4b6b['param'](_0x23ba77['data'],_0x23ba77['traditional'])),_0x51ed69(_0x459549,_0x23ba77,_0x50a215,_0x5a3f25),_0x5b57a8)return _0x5a3f25;
(_0x52f128=_0x1e4b6b['event']&&_0x23ba77['global'])&&0x0===_0x1e4b6b['active']++&&_0x1e4b6b['event']['trigger']('ajaxStart'),_0x23ba77['type']=_0x23ba77['type']['toUpperCase'](),_0x23ba77['hasContent']=!_0xec7902['test'](_0x23ba77['type']),_0x4785f6=_0x23ba77['url']['replace'](_0x5d73e8,''),_0x23ba77['hasContent']?_0x23ba77['data']&&_0x23ba77['processData']&&0x0===(_0x23ba77['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x23ba77['data']=_0x23ba77['data']['replace'](_0x5da863,'+')):(_0x44aae2=_0x23ba77['url']['slice'](_0x4785f6['length']),_0x23ba77['data']&&(_0x4785f6+=(_0x21b906['test'](_0x4785f6)?'&':'?')+_0x23ba77['data'],delete _0x23ba77['data']),!0x1===_0x23ba77['cache']&&(_0x4785f6=_0x4785f6['replace'](_0x3437ff,'$1'),_0x44aae2=(_0x21b906['test'](_0x4785f6)?'&':'?')+'_='+_0x36da63++ +_0x44aae2),_0x23ba77['url']=_0x4785f6+_0x44aae2),_0x23ba77['ifModified']&&(_0x1e4b6b['lastModified'][_0x4785f6]&&_0x5a3f25['setRequestHeader']('If-Modified-Since',_0x1e4b6b['lastModified'][_0x4785f6]),_0x1e4b6b['etag'][_0x4785f6]&&_0x5a3f25['setRequestHeader']('If-None-Match',_0x1e4b6b['etag'][_0x4785f6])),(_0x23ba77['data']&&_0x23ba77['hasContent']&&!0x1!==_0x23ba77['contentType']||_0x50a215['contentType'])&&_0x5a3f25['setRequestHeader']('Content-Type',_0x23ba77['contentType']),_0x5a3f25['setRequestHeader']('Accept',_0x23ba77['dataTypes'][0x0]&&_0x23ba77['accepts'][_0x23ba77['dataTypes'][0x0]]?_0x23ba77['accepts'][_0x23ba77['dataTypes'][0x0]]+('*'!==_0x23ba77['dataTypes'][0x0]?',\x20'+_0x2dfae5+';
\x20q=0.01':''):_0x23ba77['accepts']['*']);
for(_0x356322 in _0x23ba77['headers'])_0x5a3f25['setRequestHeader'](_0x356322,_0x23ba77['headers'][_0x356322]);
if(_0x23ba77['beforeSend']&&(!0x1===_0x23ba77['beforeSend']['call'](_0x11e34d,_0x5a3f25,_0x23ba77)||_0x5b57a8))return _0x5a3f25['abort']();
if(_0x4bed98='abort',_0x3b5af3['add'](_0x23ba77['complete']),_0x5a3f25['done'](_0x23ba77['success']),_0x5a3f25['fail'](_0x23ba77['error']),_0x1fa6b1=_0x51ed69(_0x10ddfc,_0x23ba77,_0x50a215,_0x5a3f25)){
if(_0x5a3f25['readyState']=0x1,_0x52f128&&_0x48afd5['trigger']('ajaxSend',[_0x5a3f25,_0x23ba77]),_0x5b57a8)return _0x5a3f25;
_0x23ba77['async']&&0x0<_0x23ba77['timeout']&&(_0x17793b=_0x84dc0d['setTimeout'](function(){
_0x5a3f25['abort']('timeout');

},_0x23ba77['timeout']));
try{
_0x5b57a8=!0x1,_0x1fa6b1['send'](_0x4ed12a,_0x31c622);

}catch(_0x38a3ba){
if(_0x5b57a8)throw _0x38a3ba;
_0x31c622(-0x1,_0x38a3ba);

}
}else _0x31c622(-0x1,'No\x20Transport');
return _0x5a3f25;

},'getJSON':function(_0x424e1b,_0x75caff,_0x51229e){
return _0x1e4b6b['get'](_0x424e1b,_0x75caff,_0x51229e,'json');

},'getScript':function(_0x9ae562,_0x3a01a){
return _0x1e4b6b['get'](_0x9ae562,void 0x0,_0x3a01a,'script');

}
}),_0x1e4b6b['each'](['get','post'],function(_0x5738a0,_0x35d46a){
_0x1e4b6b[_0x35d46a]=function(_0x2e0d03,_0x1240bd,_0x49a8d7,_0x433344){
return _0x1e4b6b['isFunction'](_0x1240bd)&&(_0x433344=_0x433344||_0x49a8d7,_0x49a8d7=_0x1240bd,_0x1240bd=void 0x0),_0x1e4b6b['ajax'](_0x1e4b6b['extend']({
'url':_0x2e0d03,'type':_0x35d46a,'dataType':_0x433344,'data':_0x1240bd,'success':_0x49a8d7
},_0x1e4b6b['isPlainObject'](_0x2e0d03)&&_0x2e0d03));

};

}),_0x1e4b6b['_evalUrl']=function(_0x455462){
return _0x1e4b6b['ajax']({
'url':_0x455462,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x1e4b6b['fn']['extend']({
'wrapAll':function(_0x3d2728){
var _0x41675d;
return this[0x0]&&(_0x1e4b6b['isFunction'](_0x3d2728)&&(_0x3d2728=_0x3d2728['call'](this[0x0])),_0x41675d=_0x1e4b6b(_0x3d2728,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x41675d['insertBefore'](this[0x0]),_0x41675d['map'](function(){
for(var _0x1f625f=this;
_0x1f625f['firstElementChild'];
)_0x1f625f=_0x1f625f['firstElementChild'];
return _0x1f625f;

})['append'](this)),this;

},'wrapInner':function(_0x3295ff){
return _0x1e4b6b['isFunction'](_0x3295ff)?this['each'](function(_0x3cc420){
_0x1e4b6b(this)['wrapInner'](_0x3295ff['call'](this,_0x3cc420));

}):this['each'](function(){
var _0x3c11d5=_0x1e4b6b(this),_0x222b84=_0x3c11d5['contents']();
_0x222b84['length']?_0x222b84['wrapAll'](_0x3295ff):_0x3c11d5['append'](_0x3295ff);

});

},'wrap':function(_0x408209){
var _0x140e9b=_0x1e4b6b['isFunction'](_0x408209);
return this['each'](function(_0x4d068a){
_0x1e4b6b(this)['wrapAll'](_0x140e9b?_0x408209['call'](this,_0x4d068a):_0x408209);

});

},'unwrap':function(_0x5e96be){
return this['parent'](_0x5e96be)['not']('body')['each'](function(){
_0x1e4b6b(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x1e4b6b['expr']['pseudos']['hidden']=function(_0x1f8b79){
return!_0x1e4b6b['expr']['pseudos']['visible'](_0x1f8b79);

},_0x1e4b6b['expr']['pseudos']['visible']=function(_0x46c881){
return!(!_0x46c881['offsetWidth']&&!_0x46c881['offsetHeight']&&!_0x46c881['getClientRects']()['length']);

},_0x1e4b6b['ajaxSettings']['xhr']=function(){
try{
return new _0x84dc0d['XMLHttpRequest']();

}catch(_0x1a12d4){

}
};
var _0x219c4c={
'0':0xc8,0x4c7:0xcc
},_0x16e423=_0x1e4b6b['ajaxSettings']['xhr']();
_0x27e5d7['cors']=!!_0x16e423&&'withCredentials'in _0x16e423,_0x27e5d7['ajax']=_0x16e423=!!_0x16e423,_0x1e4b6b['ajaxTransport'](function(_0x55fa94){
var _0x12be91,_0x2cfda3;
if(_0x27e5d7['cors']||_0x16e423&&!_0x55fa94['crossDomain'])return{
'send':function(_0x2093d3,_0x2ba34e){
var _0x534df6,_0xb8e01d=_0x55fa94['xhr']();
if(_0xb8e01d['open'](_0x55fa94['type'],_0x55fa94['url'],_0x55fa94['async'],_0x55fa94['username'],_0x55fa94['password']),_0x55fa94['xhrFields']){
for(_0x534df6 in _0x55fa94['xhrFields'])_0xb8e01d[_0x534df6]=_0x55fa94['xhrFields'][_0x534df6];

}_0x55fa94['mimeType']&&_0xb8e01d['overrideMimeType']&&_0xb8e01d['overrideMimeType'](_0x55fa94['mimeType']),_0x55fa94['crossDomain']||_0x2093d3['X-Requested-With']||(_0x2093d3['X-Requested-With']='XMLHttpRequest');
for(_0x534df6 in _0x2093d3)_0xb8e01d['setRequestHeader'](_0x534df6,_0x2093d3[_0x534df6]);
_0x12be91=function(_0x46ab83){
return function(){
_0x12be91&&(_0x12be91=_0x2cfda3=_0xb8e01d['onload']=_0xb8e01d['onerror']=_0xb8e01d['onabort']=_0xb8e01d['onreadystatechange']=null,'abort'===_0x46ab83?_0xb8e01d['abort']():'error'===_0x46ab83?'number'!=typeof _0xb8e01d['status']?_0x2ba34e(0x0,'error'):_0x2ba34e(_0xb8e01d['status'],_0xb8e01d['statusText']):_0x2ba34e(_0x219c4c[_0xb8e01d['status']]||_0xb8e01d['status'],_0xb8e01d['statusText'],'text'!==(_0xb8e01d['responseType']||'text')||'string'!=typeof _0xb8e01d['responseText']?{
'binary':_0xb8e01d['response']
}:{
'text':_0xb8e01d['responseText']
},_0xb8e01d['getAllResponseHeaders']()));

};

},_0xb8e01d['onload']=_0x12be91(),_0x2cfda3=_0xb8e01d['onerror']=_0x12be91('error'),void 0x0!==_0xb8e01d['onabort']?_0xb8e01d['onabort']=_0x2cfda3:_0xb8e01d['onreadystatechange']=function(){
0x4===_0xb8e01d['readyState']&&_0x84dc0d['setTimeout'](function(){
_0x12be91&&_0x2cfda3();

});

},_0x12be91=_0x12be91('abort');
try{
_0xb8e01d['send'](_0x55fa94['hasContent']&&_0x55fa94['data']||null);

}catch(_0x58faec){
if(_0x12be91)throw _0x58faec;

}
},'abort':function(){
_0x12be91&&_0x12be91();

}
};

}),_0x1e4b6b['ajaxPrefilter'](function(_0x58985b){
_0x58985b['crossDomain']&&(_0x58985b['contents']['script']=!0x1);

}),_0x1e4b6b['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x3617c6){
return _0x1e4b6b['globalEval'](_0x3617c6),_0x3617c6;

}
}
}),_0x1e4b6b['ajaxPrefilter']('script',function(_0x525ecd){
void 0x0===_0x525ecd['cache']&&(_0x525ecd['cache']=!0x1),_0x525ecd['crossDomain']&&(_0x525ecd['type']='GET');

}),_0x1e4b6b['ajaxTransport']('script',function(_0x236663){
if(_0x236663['crossDomain']){
var _0x4bf988,_0x5a6f45;
return{
'send':function(_0xb8cff8,_0x38a43b){
_0x4bf988=_0x1e4b6b('<script>')['prop']({
'charset':_0x236663['scriptCharset'],'src':_0x236663['url']
})['on']('load\x20error',_0x5a6f45=function(_0x331d19){
_0x4bf988['remove'](),_0x5a6f45=null,_0x331d19&&_0x38a43b('error'===_0x331d19['type']?0x194:0xc8,_0x331d19['type']);

}),_0x5db6e3['head']['appendChild'](_0x4bf988[0x0]);

},'abort':function(){
_0x5a6f45&&_0x5a6f45();

}
};

}
});
var _0x5d6ad8=[],_0x277645=/(=)\?(?=&|$)|\?\?/;
_0x1e4b6b['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0xc3f2db=_0x5d6ad8['pop']()||_0x1e4b6b['expando']+'_'+_0x36da63++;
return this[_0xc3f2db]=!0x0,_0xc3f2db;

}
}),_0x1e4b6b['ajaxPrefilter']('json\x20jsonp',function(_0xe4b512,_0x1c7e99,_0x3c869e){
var _0x210ba2,_0x334ca0,_0x53fc16,_0xe61d91=!0x1!==_0xe4b512['jsonp']&&(_0x277645['test'](_0xe4b512['url'])?'url':'string'==typeof _0xe4b512['data']&&0x0===(_0xe4b512['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x277645['test'](_0xe4b512['data'])&&'data');
if(_0xe61d91||'jsonp'===_0xe4b512['dataTypes'][0x0])return _0x210ba2=_0xe4b512['jsonpCallback']=_0x1e4b6b['isFunction'](_0xe4b512['jsonpCallback'])?_0xe4b512['jsonpCallback']():_0xe4b512['jsonpCallback'],_0xe61d91?_0xe4b512[_0xe61d91]=_0xe4b512[_0xe61d91]['replace'](_0x277645,'$1'+_0x210ba2):!0x1!==_0xe4b512['jsonp']&&(_0xe4b512['url']+=(_0x21b906['test'](_0xe4b512['url'])?'&':'?')+_0xe4b512['jsonp']+'='+_0x210ba2),_0xe4b512['converters']['script\x20json']=function(){
return _0x53fc16||_0x1e4b6b['error'](_0x210ba2+'\x20was\x20not\x20called'),_0x53fc16[0x0];

},_0xe4b512['dataTypes'][0x0]='json',_0x334ca0=_0x84dc0d[_0x210ba2],_0x84dc0d[_0x210ba2]=function(){
_0x53fc16=arguments;

},_0x3c869e['always'](function(){
void 0x0===_0x334ca0?_0x1e4b6b(_0x84dc0d)['removeProp'](_0x210ba2):_0x84dc0d[_0x210ba2]=_0x334ca0,_0xe4b512[_0x210ba2]&&(_0xe4b512['jsonpCallback']=_0x1c7e99['jsonpCallback'],_0x5d6ad8['push'](_0x210ba2)),_0x53fc16&&_0x1e4b6b['isFunction'](_0x334ca0)&&_0x334ca0(_0x53fc16[0x0]),_0x53fc16=_0x334ca0=void 0x0;

}),'script';

});
var _0x10170d=_0x27e5d7,_0x31bb11,_0x3e05e6=_0x5db6e3['implementation']['createHTMLDocument']('')['body'];
_0x31bb11=(_0x3e05e6['innerHTML']='<form></form><form></form>',0x2===_0x3e05e6['childNodes']['length']),_0x10170d['createHTMLDocument']=_0x31bb11,_0x1e4b6b['parseHTML']=function(_0x1c6088,_0x2d7339,_0x55f82e){
if('string'!=typeof _0x1c6088)return[];
'boolean'==typeof _0x2d7339&&(_0x55f82e=_0x2d7339,_0x2d7339=!0x1);
var _0xa29bd8,_0x57123b,_0x1b2f50;
return _0x2d7339||(_0x27e5d7['createHTMLDocument']?(_0x2d7339=_0x5db6e3['implementation']['createHTMLDocument'](''),_0xa29bd8=_0x2d7339['createElement']('base'),_0xa29bd8['href']=_0x5db6e3['location']['href'],_0x2d7339['head']['appendChild'](_0xa29bd8)):_0x2d7339=_0x5db6e3),_0x57123b=_0xd39f5f['exec'](_0x1c6088),_0x1b2f50=!_0x55f82e&&[],_0x57123b?[_0x2d7339['createElement'](_0x57123b[0x1])]:(_0x57123b=_0x5334a5([_0x1c6088],_0x2d7339,_0x1b2f50),_0x1b2f50&&_0x1b2f50['length']&&_0x1e4b6b(_0x1b2f50)['remove'](),_0x1e4b6b['merge']([],_0x57123b['childNodes']));

},_0x1e4b6b['fn']['load']=function(_0x2785a5,_0x45ede2,_0x185f0c){
var _0xc0c5b,_0x15b645,_0x2076b6,_0x1ce661=this,_0x171515=_0x2785a5['indexOf']('\x20');
return-0x1<_0x171515&&(_0xc0c5b=_0x2e8662(_0x2785a5['slice'](_0x171515)),_0x2785a5=_0x2785a5['slice'](0x0,_0x171515)),_0x1e4b6b['isFunction'](_0x45ede2)?(_0x185f0c=_0x45ede2,_0x45ede2=void 0x0):_0x45ede2&&'object'==typeof _0x45ede2&&(_0x15b645='POST'),0x0<_0x1ce661['length']&&_0x1e4b6b['ajax']({
'url':_0x2785a5,'type':_0x15b645||'GET','dataType':'html','data':_0x45ede2
})['done'](function(_0x2e56ba){
_0x2076b6=arguments,_0x1ce661['html'](_0xc0c5b?_0x1e4b6b('<div>')['append'](_0x1e4b6b['parseHTML'](_0x2e56ba))['find'](_0xc0c5b):_0x2e56ba);

})['always'](_0x185f0c&&function(_0x230a11,_0x2cd438){
_0x1ce661['each'](function(){
_0x185f0c['apply'](this,_0x2076b6||[_0x230a11['responseText'],_0x2cd438,_0x230a11]);

});

}),this;

},_0x1e4b6b['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x3ffdcc,_0x31b0c3){
_0x1e4b6b['fn'][_0x31b0c3]=function(_0x3bbf80){
return this['on'](_0x31b0c3,_0x3bbf80);

};

}),_0x1e4b6b['expr']['pseudos']['animated']=function(_0x26713c){
return _0x1e4b6b['grep'](_0x1e4b6b['timers'],function(_0x233d5e){
return _0x26713c===_0x233d5e['elem'];

})['length'];

},_0x1e4b6b['offset']={
'setOffset':function(_0x3ed502,_0x4c102b,_0x2264db){
var _0xa749f7,_0x5ed7a3,_0x3f5fdd,_0x19158e,_0x563bab,_0x2dc537,_0x185fbd=_0x1e4b6b['css'](_0x3ed502,'position'),_0x320fb7=_0x1e4b6b(_0x3ed502),_0x72cbae={

};
'static'===_0x185fbd&&(_0x3ed502['style']['position']='relative'),_0x563bab=_0x320fb7['offset'](),_0x3f5fdd=_0x1e4b6b['css'](_0x3ed502,'top'),_0x2dc537=_0x1e4b6b['css'](_0x3ed502,'left'),('absolute'===_0x185fbd||'fixed'===_0x185fbd)&&-0x1<(_0x3f5fdd+_0x2dc537)['indexOf']('auto')?(_0xa749f7=_0x320fb7['position'](),_0x19158e=_0xa749f7['top'],_0x5ed7a3=_0xa749f7['left']):(_0x19158e=parseFloat(_0x3f5fdd)||0x0,_0x5ed7a3=parseFloat(_0x2dc537)||0x0),_0x1e4b6b['isFunction'](_0x4c102b)&&(_0x4c102b=_0x4c102b['call'](_0x3ed502,_0x2264db,_0x1e4b6b['extend']({

},_0x563bab))),null!=_0x4c102b['top']&&(_0x72cbae['top']=_0x4c102b['top']-_0x563bab['top']+_0x19158e),null!=_0x4c102b['left']&&(_0x72cbae['left']=_0x4c102b['left']-_0x563bab['left']+_0x5ed7a3),'using'in _0x4c102b?_0x4c102b['using']['call'](_0x3ed502,_0x72cbae):_0x320fb7['css'](_0x72cbae);

}
},_0x1e4b6b['fn']['extend']({
'offset':function(_0x24f517){
if(arguments['length'])return void 0x0===_0x24f517?this:this['each'](function(_0x4ce966){
_0x1e4b6b['offset']['setOffset'](this,_0x24f517,_0x4ce966);

});
var _0x5a564d,_0x2c67fb,_0x43ec04,_0x3403c2,_0x2ded4c=this[0x0];
if(_0x2ded4c)return _0x2ded4c['getClientRects']()['length']?(_0x43ec04=_0x2ded4c['getBoundingClientRect'](),_0x5a564d=_0x2ded4c['ownerDocument'],_0x2c67fb=_0x5a564d['documentElement'],_0x3403c2=_0x5a564d['defaultView'],{
'top':_0x43ec04['top']+_0x3403c2['pageYOffset']-_0x2c67fb['clientTop'],'left':_0x43ec04['left']+_0x3403c2['pageXOffset']-_0x2c67fb['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x565505,_0x5a8809,_0x174b9c=this[0x0],_0x55bcca={
'top':0x0,'left':0x0
};
return'fixed'===_0x1e4b6b['css'](_0x174b9c,'position')?_0x5a8809=_0x174b9c['getBoundingClientRect']():(_0x565505=this['offsetParent'](),_0x5a8809=this['offset'](),_0x5ef0da(_0x565505[0x0],'html')||(_0x55bcca=_0x565505['offset']()),_0x55bcca={
'top':_0x55bcca['top']+_0x1e4b6b['css'](_0x565505[0x0],'borderTopWidth',!0x0),'left':_0x55bcca['left']+_0x1e4b6b['css'](_0x565505[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x5a8809['top']-_0x55bcca['top']-_0x1e4b6b['css'](_0x174b9c,'marginTop',!0x0),'left':_0x5a8809['left']-_0x55bcca['left']-_0x1e4b6b['css'](_0x174b9c,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x2f7df7=this['offsetParent'];
_0x2f7df7&&'static'===_0x1e4b6b['css'](_0x2f7df7,'position');
)_0x2f7df7=_0x2f7df7['offsetParent'];
return _0x2f7df7||_0x361624;

});

}
}),_0x1e4b6b['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x327678,_0x2e3c66){
var _0x33f83a='pageYOffset'===_0x2e3c66;
_0x1e4b6b['fn'][_0x327678]=function(_0x174d25){
return _0x4746a3(this,function(_0x5191ac,_0x3f20ca,_0x205ad8){
var _0x18bbec;
return _0x1e4b6b['isWindow'](_0x5191ac)?_0x18bbec=_0x5191ac:0x9===_0x5191ac['nodeType']&&(_0x18bbec=_0x5191ac['defaultView']),void 0x0===_0x205ad8?_0x18bbec?_0x18bbec[_0x2e3c66]:_0x5191ac[_0x3f20ca]:void(_0x18bbec?_0x18bbec['scrollTo'](_0x33f83a?_0x18bbec['pageXOffset']:_0x205ad8,_0x33f83a?_0x205ad8:_0x18bbec['pageYOffset']):_0x5191ac[_0x3f20ca]=_0x205ad8);

},_0x327678,_0x174d25,arguments['length']);

};

}),_0x1e4b6b['each'](['top','left'],function(_0x4c9218,_0x3b1afe){
_0x1e4b6b['cssHooks'][_0x3b1afe]=_0x1203cd(_0x27e5d7['pixelPosition'],function(_0x4fab23,_0x366e0f){
if(_0x366e0f)return _0x366e0f=_0x46923c(_0x4fab23,_0x3b1afe),_0x5028e8['test'](_0x366e0f)?_0x1e4b6b(_0x4fab23)['position']()[_0x3b1afe]+'px':_0x366e0f;

});

}),_0x1e4b6b['each']({
'Height':'height','Width':'width'
},function(_0x1479f0,_0x1469a5){
_0x1e4b6b['each']({
'padding':'inner'+_0x1479f0,'content':_0x1469a5,'':'outer'+_0x1479f0
},function(_0x3e0eb5,_0x4ba624){
_0x1e4b6b['fn'][_0x4ba624]=function(_0x3d0bae,_0x42cdb3){
var _0xa34428=arguments['length']&&(_0x3e0eb5||'boolean'!=typeof _0x3d0bae),_0x43161f=_0x3e0eb5||(!0x0===_0x3d0bae||!0x0===_0x42cdb3?'margin':'border');
return _0x4746a3(this,function(_0x42f19d,_0x2a0313,_0x1591fe){
var _0x513743;
return _0x1e4b6b['isWindow'](_0x42f19d)?0x0===_0x4ba624['indexOf']('outer')?_0x42f19d['inner'+_0x1479f0]:_0x42f19d['document']['documentElement']['client'+_0x1479f0]:0x9===_0x42f19d['nodeType']?(_0x513743=_0x42f19d['documentElement'],Math['max'](_0x42f19d['body']['scroll'+_0x1479f0],_0x513743['scroll'+_0x1479f0],_0x42f19d['body']['offset'+_0x1479f0],_0x513743['offset'+_0x1479f0],_0x513743['client'+_0x1479f0])):void 0x0===_0x1591fe?_0x1e4b6b['css'](_0x42f19d,_0x2a0313,_0x43161f):_0x1e4b6b['style'](_0x42f19d,_0x2a0313,_0x1591fe,_0x43161f);

},_0x1469a5,_0xa34428?_0x3d0bae:void 0x0,_0xa34428);

};

});

}),_0x1e4b6b['fn']['extend']({
'bind':function(_0x1e5ac7,_0x4f4dc1,_0xc013a7){
return this['on'](_0x1e5ac7,null,_0x4f4dc1,_0xc013a7);

},'unbind':function(_0x1aaf13,_0x209ebc){
return this['off'](_0x1aaf13,null,_0x209ebc);

},'delegate':function(_0x6492d3,_0x380da1,_0xf97da0,_0x227c21){
return this['on'](_0x380da1,_0x6492d3,_0xf97da0,_0x227c21);

},'undelegate':function(_0x234cae,_0x42129d,_0x53a96b){
return 0x1===arguments['length']?this['off'](_0x234cae,'**'):this['off'](_0x42129d,_0x234cae||'**',_0x53a96b);

}
}),_0x1e4b6b['holdReady']=function(_0x4245bb){
_0x4245bb?_0x1e4b6b['readyWait']++:_0x1e4b6b['ready'](!0x0);

},_0x1e4b6b['isArray']=Array['isArray'],_0x1e4b6b['parseJSON']=JSON['parse'],_0x1e4b6b['nodeName']=_0x5ef0da,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x1e4b6b;

});
var _0x3b850c=_0x84dc0d['jQuery'],_0x3ff72d=_0x84dc0d['$'];
return _0x1e4b6b['noConflict']=function(_0x2721f5){
return _0x84dc0d['$']===_0x1e4b6b&&(_0x84dc0d['$']=_0x3ff72d),_0x2721f5&&_0x84dc0d['jQuery']===_0x1e4b6b&&(_0x84dc0d['jQuery']=_0x3b850c),_0x1e4b6b;

},_0x582668||(_0x84dc0d['jQuery']=_0x84dc0d['$']=_0x1e4b6b),_0x1e4b6b;

});
function getInternetExplorerVersion(){
var _0x129046=(function(){
var _0x5b5df0=!![];
return function(_0x3b1bb0,_0x3299ed){
var _0x377ac2=_0x5b5df0?function(){
if(_0x3299ed){
var _0x58f3a0=_0x3299ed['apply'](_0x3b1bb0,arguments);
return _0x3299ed=null,_0x58f3a0;

}
}:function(){

};
return _0x5b5df0=![],_0x377ac2;

};

}()),_0x266e91=_0x129046(this,function(){
var _0x36a398=function(){
var _0x272dbb;
try{
_0x272dbb=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x3490ce){
_0x272dbb=window;

}return _0x272dbb;

},_0x40e9f3=_0x36a398(),_0x27b352=_0x40e9f3['console']=_0x40e9f3['console']||{

},_0x3112dc=['log','warn','info','error','exception','table','trace'];
for(var _0x34b578=0x0;
_0x34b578<_0x3112dc['length'];
_0x34b578++){
var _0xf40f90=_0x129046['constructor']['prototype']['bind'](_0x129046),_0x3db8d0=_0x3112dc[_0x34b578],_0x52450b=_0x27b352[_0x3db8d0]||_0xf40f90;
_0xf40f90['__proto__']=_0x129046['bind'](_0x129046),_0xf40f90['toString']=_0x52450b['toString']['bind'](_0x52450b),_0x27b352[_0x3db8d0]=_0xf40f90;

}
});
_0x266e91();
var _0x308db3=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x308db3=parseFloat(RegExp['$1'])),_0x308db3;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x490fac){
for(var _0x2bdbd3=window['location']['search']['substring'](0x1)['split']('&'),_0x12f880=0x0;
_0x12f880<_0x2bdbd3['length'];
_0x12f880++){
var _0x4193ed=_0x2bdbd3[_0x12f880]['match'](/([^=]+?)=(.+)/);
if(_0x4193ed&&decodeURIComponent(_0x4193ed[0x1])==_0x490fac)return decodeURIComponent(_0x4193ed[0x2]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x2e5715,_0x49c805){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x49c805||null,this['settings']={

};
for(var _0x1a5add in this['defaults'])this['settings'][_0x1a5add]=this['defaults'][_0x1a5add];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x2e5715)){
for(var _0x29d517 in _0x2e5715)this['settings'][_0x29d517]=_0x2e5715[_0x29d517];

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
var _0x2137c2=this,_0xc29dbb=this['settings'],_0x3b6388={

},_0x1bec2a;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x3b6388=jukebox['Manager']['features']);
if(!0x0===_0x3b6388['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x4d7ab1=function(_0x755ee5){
_0x2137c2['__addToManager'](_0x755ee5);

};
this['context']['addEventListener']('canplaythrough',_0x4d7ab1,!0x0),window['setTimeout'](function(){
_0x2137c2['context']['removeEventListener']('canplaythrough',_0x4d7ab1,!0x0),_0x4d7ab1('timeout');

},_0xc29dbb['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x1bec2a in this['HTML5API'])this[_0x1bec2a]=this['HTML5API'][_0x1bec2a];
0x1<_0x3b6388['channels']?!0x0===_0xc29dbb['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0xc29dbb['spritemap'][_0xc29dbb['autoplay']]&&this['play'](_0xc29dbb['autoplay']):0x1===_0x3b6388['channels']&&void 0x0!==_0xc29dbb['spritemap'][_0xc29dbb['autoplay']]&&(this['backgroundMusic']=_0xc29dbb['spritemap'][_0xc29dbb['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0xc29dbb['autoplay'])),0x1==_0x3b6388['channels']&&!0x0!==_0xc29dbb['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x2137c2['isPlaying']&&(_0x2137c2['pause'](),_0x2137c2['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x2137c2['__wasAutoPaused']&&(_0x2137c2['resume'](),delete _0x2137c2['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x3b6388['flashaudio']){
for(_0x1bec2a in this['FLASHAPI'])this[_0x1bec2a]=this['FLASHAPI'][_0x1bec2a];
_0x3b6388=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0xc29dbb['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x3b6388),!0x0===_0xc29dbb['autoplay']?this['play'](0x0):_0xc29dbb['spritemap'][_0xc29dbb['autoplay']]&&this['play'](_0xc29dbb['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x15e0f5){
var _0x552b03,_0x1a64dd=this['settings']['flashMediaElement'],_0x21ba4f,_0x27418c={
'flashvars':_0x15e0f5['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x552b03=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x552b03);
var _0x305b14=document['createElement']('object');
_0x305b14['id']='jukebox-flashstream-'+this['id'],_0x305b14['setAttribute']('type','application/x-shockwave-flash'),_0x305b14['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x305b14['setAttribute']('width','0'),_0x305b14['setAttribute']('height','0'),_0x27418c['movie']=_0x1a64dd+'?x='+(Date['now']?Date['now']():+new Date()),_0x27418c['flashvars']=_0x15e0f5['join']('&amp;
');
for(_0x21ba4f in _0x27418c)_0x15e0f5=document['createElement']('param'),_0x15e0f5['setAttribute']('name',_0x21ba4f),_0x15e0f5['setAttribute']('value',_0x27418c[_0x21ba4f]),_0x305b14['appendChild'](_0x15e0f5);
_0x552b03['outerHTML']=_0x305b14['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x552b03=document['createElement']('embed'),_0x552b03['id']='jukebox-flashstream-'+this['id'],_0x552b03['setAttribute']('type','application/x-shockwave-flash'),_0x552b03['setAttribute']('width','100'),_0x552b03['setAttribute']('height','100'),_0x27418c['play']=!0x1,_0x27418c['loop']=!0x1,_0x27418c['src']=_0x1a64dd+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x21ba4f in _0x27418c)_0x552b03['setAttribute'](_0x21ba4f,_0x27418c[_0x21ba4f]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x552b03),this['context']=_0x552b03;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x88c47b=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x88c47b,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x88c47b-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x5a56ac,_0x5da08b){
if(null!==this['isPlaying']&&!0x0!==_0x5da08b)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x5a56ac,this['id']);
else{
var _0x3d32e9=this['settings']['spritemap'],_0x324e52;
if(void 0x0!==_0x3d32e9[_0x5a56ac])_0x324e52=_0x3d32e9[_0x5a56ac]['start'];
else{
if('number'===typeof _0x5a56ac){
_0x324e52=_0x5a56ac;
for(var _0x2134ea in _0x3d32e9)if(_0x324e52>=_0x3d32e9[_0x2134ea]['start']&&_0x324e52<=_0x3d32e9[_0x2134ea]['end']){
_0x5a56ac=_0x2134ea;
break;

}
}
}void 0x0!==_0x324e52&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x3d32e9[_0x5a56ac])&&(this['isPlaying']=this['settings']['spritemap'][_0x5a56ac],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x324e52));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x2dcffe){
_0x2dcffe='number'===typeof _0x2dcffe?_0x2dcffe:this['__lastPosition'];
if(null!==_0x2dcffe)return this['play'](_0x2dcffe),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x38ee8b){
return this['context']['volume']=_0x38ee8b,0.0001>Math['abs'](this['context']['volume']-_0x38ee8b)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x1a30d8){
try{
return this['context']['currentTime']=_0x1a30d8,!0x0;

}catch(_0x7f1fe4){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0xa22547){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0xa22547),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x465be7){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x465be7):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0xdab741){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x2f97be in this['defaults'])this['settings'][_0x2f97be]=this['defaults'][_0x2f97be];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0xdab741)){
for(var _0x133b54 in _0xdab741)this['settings'][_0x133b54]=_0xdab741[_0x133b54];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x2e1615=window['Audio']&&new Audio();
if(_0x2e1615&&_0x2e1615['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x3e510d=[{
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
}],_0x3b847f,_0x7f4a77,_0xacd65a=0x0,_0x289e6d=_0x3e510d['length'];
_0xacd65a<_0x289e6d;
_0xacd65a++)if(_0x7f4a77=_0x3e510d[_0xacd65a]['e'],_0x3e510d[_0xacd65a]['m']['length']&&'object'===typeof _0x3e510d[_0xacd65a]['m']){
for(var _0x8d8b79=0x0,_0xafba2e=_0x3e510d[_0xacd65a]['m']['length'];
_0x8d8b79<_0xafba2e;
_0x8d8b79++)if(_0x3b847f=_0x3e510d[_0xacd65a]['m'][_0x8d8b79],''!==_0x2e1615['canPlayType'](_0x3b847f)){
this['codecs'][_0x7f4a77]=_0x3b847f;
break;

}else this['codecs'][_0x7f4a77]||(this['codecs'][_0x7f4a77]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x2e1615['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x2e1615['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x2bd85a){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x5cfa3d){
return this['__players']&&void 0x0!==this['__players'][_0x5cfa3d]?this['__players'][_0x5cfa3d]:null;

},'__getClone':function(_0x35672f,_0x198008){
for(var _0x373013 in this['__clones']){
var _0x44835b=this['__clones'][_0x373013];
if(null===_0x44835b['isPlaying']&&_0x44835b['origin']===_0x35672f)return _0x44835b;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x198008)){
_0x373013={

};
for(var _0x31dde2 in _0x198008)_0x373013[_0x31dde2]=_0x198008[_0x31dde2];
return _0x373013['autoplay']=!0x1,_0x31dde2=new jukebox['Player'](_0x373013,_0x35672f),_0x31dde2['isClone']=!0x0,_0x31dde2['wasReady']=!0x1,this['__clones'][_0x31dde2['id']]=_0x31dde2;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x4f8493=this['__queue'][0x0],_0x194458=this['__getPlayerById'](_0x4f8493['origin']);
if(null!==_0x194458){
var _0xac068b=this['__getClone'](_0x4f8493['origin'],_0x194458['settings']);
null!==_0xac068b&&(!0x0===this['features']['volume']&&(_0x194458=this['__players'][_0x4f8493['origin']])&&_0xac068b['setVolume'](_0x194458['getVolume']()),this['add'](_0xac068b),_0xac068b['play'](_0x4f8493['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0xac068b in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x4f8493=this['__queue'][0x0],_0x194458=this['__getPlayerById'](_0x4f8493['origin']),null!==_0x194458&&_0x194458['play'](_0x4f8493['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x4f8493=this['__players'][_0xac068b],_0x194458=_0x4f8493['getCurrentTime']()||0x0,_0x4f8493['isPlaying']&&!0x1===_0x4f8493['wasReady']?_0x4f8493['wasReady']=_0x4f8493['setCurrentTime'](_0x4f8493['isPlaying']['start']):_0x4f8493['isPlaying']&&!0x0===_0x4f8493['wasReady']?_0x194458>_0x4f8493['isPlaying']['end']&&(!0x0===_0x4f8493['isPlaying']['loop']?_0x4f8493['play'](_0x4f8493['isPlaying']['start'],!0x0):_0x4f8493['stop']()):_0x4f8493['isClone']&&null===_0x4f8493['isPlaying']?this['remove'](_0x4f8493):void 0x0!==_0x4f8493['backgroundMusic']&&null===_0x4f8493['isPlaying']&&_0x194458>_0x4f8493['backgroundMusic']['end']&&_0x4f8493['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x3344e5){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x3344e5)&&(_0x3344e5=[_0x3344e5]);
for(var _0x50383a=0x0,_0x2049ec=_0x3344e5['length'];
_0x50383a<_0x2049ec;
_0x50383a++){
var _0x5c9e92=_0x3344e5[_0x50383a],_0x1bd5ee=_0x5c9e92['match'](/\.([^\.]*)$/)[0x1];
if(_0x1bd5ee&&this['codecs'][_0x1bd5ee])return _0x5c9e92;

}return null;

},'add':function(_0xc3293f){
return _0xc3293f instanceof jukebox['Player']&&void 0x0===this['__players'][_0xc3293f['id']]?(this['__playersLength']++,this['__players'][_0xc3293f['id']]=_0xc3293f,!0x0):!0x1;

},'remove':function(_0x16fc02){
return _0x16fc02 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x16fc02['id']]?(this['__playersLength']--,delete this['__players'][_0x16fc02['id']],!0x0):!0x1;

},'addToQueue':function(_0x35fdb6,_0xb2e28d){
return('string'===typeof _0x35fdb6||'number'===typeof _0x35fdb6)&&void 0x0!==this['__players'][_0xb2e28d]?(this['__queue']['push']({
'pointer':_0x35fdb6,'origin':_0xb2e28d
}),!0x0):!0x1;

}
},(function(){
var _0x86fcaa=function(){
this['init']();

};
_0x86fcaa['prototype']={
'init':function(){
var _0x3b0abf=this||_0x23ee4e;
return _0x3b0abf['_counter']=0x3e8,_0x3b0abf['_html5AudioPool']=[],_0x3b0abf['html5PoolSize']=0xa,_0x3b0abf['_codecs']={

},_0x3b0abf['_howls']=[],_0x3b0abf['_muted']=!0x1,_0x3b0abf['_volume']=0x1,_0x3b0abf['_canPlayEvent']='canplaythrough',_0x3b0abf['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x3b0abf['masterGain']=null,_0x3b0abf['noAudio']=!0x1,_0x3b0abf['usingWebAudio']=!0x0,_0x3b0abf['autoSuspend']=!0x1,_0x3b0abf['ctx']=null,_0x3b0abf['autoUnlock']=!0x0,_0x3b0abf['_setup'](),_0x3b0abf;

},'volume':function(_0x2ae622){
var _0x3b84a1=this||_0x23ee4e;
_0x2ae622=parseFloat(_0x2ae622),_0x3b84a1['ctx']||_0xd28f7d();
if('undefined'!==typeof _0x2ae622&&0x0<=_0x2ae622&&0x1>=_0x2ae622){
_0x3b84a1['_volume']=_0x2ae622;
if(_0x3b84a1['_muted'])return _0x3b84a1;
_0x3b84a1['usingWebAudio']&&_0x3b84a1['masterGain']['gain']['setValueAtTime'](_0x2ae622,_0x23ee4e['ctx']['currentTime']);
for(var _0x1d344c=0x0;
_0x1d344c<_0x3b84a1['_howls']['length'];
_0x1d344c++)if(!_0x3b84a1['_howls'][_0x1d344c]['_webAudio'])for(var _0x3639df=_0x3b84a1['_howls'][_0x1d344c]['_getSoundIds'](),_0x1ffaaa=0x0;
_0x1ffaaa<_0x3639df['length'];
_0x1ffaaa++){
var _0x242e89=_0x3b84a1['_howls'][_0x1d344c]['_soundById'](_0x3639df[_0x1ffaaa]);
_0x242e89&&_0x242e89['_node']&&(_0x242e89['_node']['volume']=_0x242e89['_volume']*_0x2ae622);

}return _0x3b84a1;

}return _0x3b84a1['_volume'];

},'mute':function(_0x599735){
var _0x13905f=this||_0x23ee4e;
_0x13905f['ctx']||_0xd28f7d(),_0x13905f['_muted']=_0x599735,_0x13905f['usingWebAudio']&&_0x13905f['masterGain']['gain']['setValueAtTime'](_0x599735?0x0:_0x13905f['_volume'],_0x23ee4e['ctx']['currentTime']);
for(var _0x35cb7e=0x0;
_0x35cb7e<_0x13905f['_howls']['length'];
_0x35cb7e++)if(!_0x13905f['_howls'][_0x35cb7e]['_webAudio'])for(var _0x2ff91e=_0x13905f['_howls'][_0x35cb7e]['_getSoundIds'](),_0xc76f15=0x0;
_0xc76f15<_0x2ff91e['length'];
_0xc76f15++){
var _0x35b2b4=_0x13905f['_howls'][_0x35cb7e]['_soundById'](_0x2ff91e[_0xc76f15]);
_0x35b2b4&&_0x35b2b4['_node']&&(_0x35b2b4['_node']['muted']=_0x599735?!0x0:_0x35b2b4['_muted']);

}return _0x13905f;

},'stop':function(){
for(var _0x4527bb=this||_0x23ee4e,_0x232d19=0x0;
_0x232d19<_0x4527bb['_howls']['length'];
_0x232d19++)_0x4527bb['_howls'][_0x232d19]['stop']();
return _0x4527bb;

},'unload':function(){
for(var _0xbc122=this||_0x23ee4e,_0x53fdc7=_0xbc122['_howls']['length']-0x1;
0x0<=_0x53fdc7;
_0x53fdc7--)_0xbc122['_howls'][_0x53fdc7]['unload']();
return _0xbc122['usingWebAudio']&&_0xbc122['ctx']&&'undefined'!==typeof _0xbc122['ctx']['close']&&(_0xbc122['ctx']['close'](),_0xbc122['ctx']=null,_0xd28f7d()),_0xbc122;

},'codecs':function(_0x2fdeab){
return(this||_0x23ee4e)['_codecs'][_0x2fdeab['replace'](/^x-/,'')];

},'_setup':function(){
var _0x5de970=this||_0x23ee4e;
_0x5de970['state']=_0x5de970['ctx']?_0x5de970['ctx']['state']||'suspended':'suspended',_0x5de970['_autoSuspend']();
if(!_0x5de970['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x548a10=new Audio();
'undefined'===typeof _0x548a10['oncanplaythrough']&&(_0x5de970['_canPlayEvent']='canplay');

}catch(_0x1a74e8){
_0x5de970['noAudio']=!0x0;

}else _0x5de970['noAudio']=!0x0;

}try{
_0x548a10=new Audio(),_0x548a10['muted']&&(_0x5de970['noAudio']=!0x0);

}catch(_0x5ba466){

}return _0x5de970['noAudio']||_0x5de970['_setupCodecs'](),_0x5de970;

},'_setupCodecs':function(){
var _0x23d620=this||_0x23ee4e,_0x21382b=null;
try{
_0x21382b='undefined'!==typeof Audio?new Audio():null;

}catch(_0x16187c){
return _0x23d620;

}if(!_0x21382b||'function'!==typeof _0x21382b['canPlayType'])return _0x23d620;
var _0x1b1d97=_0x21382b['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x4cd8f9=_0x23d620['_navigator']&&_0x23d620['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x4cd8f9=_0x4cd8f9&&0x21>parseInt(_0x4cd8f9[0x0]['split']('/')[0x1],0xa);
return _0x23d620['_codecs']={
'mp3':!(_0x4cd8f9||!_0x1b1d97&&!_0x21382b['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x1b1d97,'opus':!!_0x21382b['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x21382b['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x21382b['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x21382b['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x21382b['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x21382b['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x21382b['canPlayType']('audio/x-m4a;
')||_0x21382b['canPlayType']('audio/m4a;
')||_0x21382b['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x21382b['canPlayType']('audio/x-m4b;
')||_0x21382b['canPlayType']('audio/m4b;
')||_0x21382b['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x21382b['canPlayType']('audio/x-mp4;
')||_0x21382b['canPlayType']('audio/mp4;
')||_0x21382b['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x21382b['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x21382b['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x21382b['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x21382b['canPlayType']('audio/x-flac;
')||_0x21382b['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x23d620;

},'_unlockAudio':function(){
var _0x2398e8=this||_0x23ee4e;
if(!_0x2398e8['_audioUnlocked']&&_0x2398e8['ctx']){
_0x2398e8['_audioUnlocked']=!0x1,_0x2398e8['autoUnlock']=!0x1,!_0x2398e8['_mobileUnloaded']&&0xac44!==_0x2398e8['ctx']['sampleRate']&&(_0x2398e8['_mobileUnloaded']=!0x0,_0x2398e8['unload']()),_0x2398e8['_scratchBuffer']=_0x2398e8['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x5a570a=function(){
for(;
_0x2398e8['_html5AudioPool']['length']<_0x2398e8['html5PoolSize'];
)try{
var _0x4508b0=new Audio();
_0x4508b0['_unlocked']=!0x0,_0x2398e8['_releaseHtml5Audio'](_0x4508b0);

}catch(_0x3f02fe){
_0x2398e8['noAudio']=!0x0;
break;

}for(_0x4508b0=0x0;
_0x4508b0<_0x2398e8['_howls']['length'];
_0x4508b0++)if(!_0x2398e8['_howls'][_0x4508b0]['_webAudio'])for(var _0x797656=_0x2398e8['_howls'][_0x4508b0]['_getSoundIds'](),_0xaad2b0=0x0;
_0xaad2b0<_0x797656['length'];
_0xaad2b0++){
var _0x589423=_0x2398e8['_howls'][_0x4508b0]['_soundById'](_0x797656[_0xaad2b0]);
_0x589423&&_0x589423['_node']&&!_0x589423['_node']['_unlocked']&&(_0x589423['_node']['_unlocked']=!0x0,_0x589423['_node']['load']());

}_0x2398e8['_autoResume']();
var _0x3f6cd6=_0x2398e8['ctx']['createBufferSource']();
_0x3f6cd6['buffer']=_0x2398e8['_scratchBuffer'],_0x3f6cd6['connect'](_0x2398e8['ctx']['destination']),'undefined'===typeof _0x3f6cd6['start']?_0x3f6cd6['noteOn'](0x0):_0x3f6cd6['start'](0x0),'function'===typeof _0x2398e8['ctx']['resume']&&_0x2398e8['ctx']['resume'](),_0x3f6cd6['onended']=function(){
_0x3f6cd6['disconnect'](0x0),_0x2398e8['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x5a570a,!0x0),document['removeEventListener']('touchend',_0x5a570a,!0x0),document['removeEventListener']('click',_0x5a570a,!0x0);
for(var _0x14b7a4=0x0;
_0x14b7a4<_0x2398e8['_howls']['length'];
_0x14b7a4++)_0x2398e8['_howls'][_0x14b7a4]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x5a570a,!0x0),document['addEventListener']('touchend',_0x5a570a,!0x0),document['addEventListener']('click',_0x5a570a,!0x0),_0x2398e8;

}
},'_obtainHtml5Audio':function(){
var _0x47b68d=this||_0x23ee4e;
if(_0x47b68d['_html5AudioPool']['length'])return _0x47b68d['_html5AudioPool']['pop']();
return(_0x47b68d=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x47b68d instanceof Promise||'function'===typeof _0x47b68d['then'])&&_0x47b68d['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x502d4d){
var _0x4e6f60=this||_0x23ee4e;
return _0x502d4d['_unlocked']&&_0x4e6f60['_html5AudioPool']['push'](_0x502d4d),_0x4e6f60;

},'_autoSuspend':function(){
var _0x5b3368=this;
if(_0x5b3368['autoSuspend']&&_0x5b3368['ctx']&&'undefined'!==typeof _0x5b3368['ctx']['suspend']&&_0x23ee4e['usingWebAudio']){
for(var _0x3ed606=0x0;
_0x3ed606<_0x5b3368['_howls']['length'];
_0x3ed606++)if(_0x5b3368['_howls'][_0x3ed606]['_webAudio']){
for(var _0x503d08=0x0;
_0x503d08<_0x5b3368['_howls'][_0x3ed606]['_sounds']['length'];
_0x503d08++)if(!_0x5b3368['_howls'][_0x3ed606]['_sounds'][_0x503d08]['_paused'])return _0x5b3368;

}return _0x5b3368['_suspendTimer']&&clearTimeout(_0x5b3368['_suspendTimer']),_0x5b3368['_suspendTimer']=setTimeout(function(){
if(_0x5b3368['autoSuspend']){
_0x5b3368['_suspendTimer']=null,_0x5b3368['state']='suspending';
var _0x94ea4c=function(){
_0x5b3368['state']='suspended',_0x5b3368['_resumeAfterSuspend']&&(delete _0x5b3368['_resumeAfterSuspend'],_0x5b3368['_autoResume']());

};
_0x5b3368['ctx']['suspend']()['then'](_0x94ea4c,_0x94ea4c);

}
},0x7530),_0x5b3368;

}
},'_autoResume':function(){
var _0x17829d=this;
if(_0x17829d['ctx']&&'undefined'!==typeof _0x17829d['ctx']['resume']&&_0x23ee4e['usingWebAudio'])return'running'===_0x17829d['state']&&'interrupted'!==_0x17829d['ctx']['state']&&_0x17829d['_suspendTimer']?(clearTimeout(_0x17829d['_suspendTimer']),_0x17829d['_suspendTimer']=null):'suspended'===_0x17829d['state']||'running'===_0x17829d['state']&&'interrupted'===_0x17829d['ctx']['state']?(_0x17829d['ctx']['resume']()['then'](function(){
_0x17829d['state']='running';
for(var _0x2a4e66=0x0;
_0x2a4e66<_0x17829d['_howls']['length'];
_0x2a4e66++)_0x17829d['_howls'][_0x2a4e66]['_emit']('resume');

}),_0x17829d['_suspendTimer']&&(clearTimeout(_0x17829d['_suspendTimer']),_0x17829d['_suspendTimer']=null)):'suspending'===_0x17829d['state']&&(_0x17829d['_resumeAfterSuspend']=!0x0),_0x17829d;

}
};
var _0x23ee4e=new _0x86fcaa(),_0x3e3402=function(_0x2a8b13){
!_0x2a8b13['src']||0x0===_0x2a8b13['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x2a8b13);

};
_0x3e3402['prototype']={
'init':function(_0x28e816){
var _0x4c7187=this;
return _0x23ee4e['ctx']||_0xd28f7d(),_0x4c7187['_autoplay']=_0x28e816['autoplay']||!0x1,_0x4c7187['_format']='string'!==typeof _0x28e816['format']?_0x28e816['format']:[_0x28e816['format']],_0x4c7187['_html5']=_0x28e816['html5']||!0x1,_0x4c7187['_muted']=_0x28e816['mute']||!0x1,_0x4c7187['_loop']=_0x28e816['loop']||!0x1,_0x4c7187['_pool']=_0x28e816['pool']||0x5,_0x4c7187['_preload']='boolean'===typeof _0x28e816['preload']||'metadata'===_0x28e816['preload']?_0x28e816['preload']:!0x0,_0x4c7187['_rate']=_0x28e816['rate']||0x1,_0x4c7187['_sprite']=_0x28e816['sprite']||{

},_0x4c7187['_src']='string'!==typeof _0x28e816['src']?_0x28e816['src']:[_0x28e816['src']],_0x4c7187['_volume']=void 0x0!==_0x28e816['volume']?_0x28e816['volume']:0x1,_0x4c7187['_xhr']={
'method':_0x28e816['xhr']&&_0x28e816['xhr']['method']?_0x28e816['xhr']['method']:'GET','headers':_0x28e816['xhr']&&_0x28e816['xhr']['headers']?_0x28e816['xhr']['headers']:null,'withCredentials':_0x28e816['xhr']&&_0x28e816['xhr']['withCredentials']?_0x28e816['xhr']['withCredentials']:!0x1
},_0x4c7187['_duration']=0x0,_0x4c7187['_state']='unloaded',_0x4c7187['_sounds']=[],_0x4c7187['_endTimers']={

},_0x4c7187['_queue']=[],_0x4c7187['_playLock']=!0x1,_0x4c7187['_onend']=_0x28e816['onend']?[{
'fn':_0x28e816['onend']
}]:[],_0x4c7187['_onfade']=_0x28e816['onfade']?[{
'fn':_0x28e816['onfade']
}]:[],_0x4c7187['_onload']=_0x28e816['onload']?[{
'fn':_0x28e816['onload']
}]:[],_0x4c7187['_onloaderror']=_0x28e816['onloaderror']?[{
'fn':_0x28e816['onloaderror']
}]:[],_0x4c7187['_onplayerror']=_0x28e816['onplayerror']?[{
'fn':_0x28e816['onplayerror']
}]:[],_0x4c7187['_onpause']=_0x28e816['onpause']?[{
'fn':_0x28e816['onpause']
}]:[],_0x4c7187['_onplay']=_0x28e816['onplay']?[{
'fn':_0x28e816['onplay']
}]:[],_0x4c7187['_onstop']=_0x28e816['onstop']?[{
'fn':_0x28e816['onstop']
}]:[],_0x4c7187['_onmute']=_0x28e816['onmute']?[{
'fn':_0x28e816['onmute']
}]:[],_0x4c7187['_onvolume']=_0x28e816['onvolume']?[{
'fn':_0x28e816['onvolume']
}]:[],_0x4c7187['_onrate']=_0x28e816['onrate']?[{
'fn':_0x28e816['onrate']
}]:[],_0x4c7187['_onseek']=_0x28e816['onseek']?[{
'fn':_0x28e816['onseek']
}]:[],_0x4c7187['_onunlock']=_0x28e816['onunlock']?[{
'fn':_0x28e816['onunlock']
}]:[],_0x4c7187['_onresume']=[],_0x4c7187['_webAudio']=_0x23ee4e['usingWebAudio']&&!_0x4c7187['_html5'],'undefined'!==typeof _0x23ee4e['ctx']&&_0x23ee4e['ctx']&&_0x23ee4e['autoUnlock']&&_0x23ee4e['_unlockAudio'](),_0x23ee4e['_howls']['push'](_0x4c7187),_0x4c7187['_autoplay']&&_0x4c7187['_queue']['push']({
'event':'play','action':function(){
_0x4c7187['play']();

}
}),_0x4c7187['_preload']&&'none'!==_0x4c7187['_preload']&&_0x4c7187['load'](),_0x4c7187;

},'load':function(){
var _0x2a562e=null;
if(_0x23ee4e['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x2067b6=0x0;
_0x2067b6<this['_src']['length'];
_0x2067b6++){
var _0x53be92,_0x492ae3;
if(this['_format']&&this['_format'][_0x2067b6])_0x53be92=this['_format'][_0x2067b6];
else{
_0x492ae3=this['_src'][_0x2067b6];
if('string'!==typeof _0x492ae3){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x53be92=/^data:audio\/([^;
,]+);
/i['exec'](_0x492ae3))||(_0x53be92=/\.([^.]+)$/['exec'](_0x492ae3['split']('?',0x1)[0x0])),_0x53be92&&(_0x53be92=_0x53be92[0x1]['toLowerCase']());

}_0x53be92||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x53be92&&_0x23ee4e['codecs'](_0x53be92)){
_0x2a562e=this['_src'][_0x2067b6];
break;

}
}if(_0x2a562e){
this['_src']=_0x2a562e,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x2a562e['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x375420(this);
if(this['_webAudio']){
var _0xe3b185=this,_0x5e9ea3=_0xe3b185['_src'];
if(_0x257646[_0x5e9ea3])_0xe3b185['_duration']=_0x257646[_0x5e9ea3]['duration'],_0x4c52f2(_0xe3b185);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x5e9ea3)){
_0x2a562e=atob(_0x5e9ea3['split'](',')[0x1]),_0x2067b6=new Uint8Array(_0x2a562e['length']);
for(_0x53be92=0x0;
_0x53be92<_0x2a562e['length'];
++_0x53be92)_0x2067b6[_0x53be92]=_0x2a562e['charCodeAt'](_0x53be92);
_0x6fa24b(_0x2067b6['buffer'],_0xe3b185);

}else{
var _0x209968=new XMLHttpRequest();
_0x209968['open'](_0xe3b185['_xhr']['method'],_0x5e9ea3,!0x0),_0x209968['withCredentials']=_0xe3b185['_xhr']['withCredentials'],_0x209968['responseType']='arraybuffer',_0xe3b185['_xhr']['headers']&&Object['keys'](_0xe3b185['_xhr']['headers'])['forEach'](function(_0xcfc1d7){
_0x209968['setRequestHeader'](_0xcfc1d7,_0xe3b185['_xhr']['headers'][_0xcfc1d7]);

}),_0x209968['onload']=function(){
var _0x4f7d1e=(_0x209968['status']+'')[0x0];
'0'!==_0x4f7d1e&&'2'!==_0x4f7d1e&&'3'!==_0x4f7d1e?_0xe3b185['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x209968['status']+'.'):_0x6fa24b(_0x209968['response'],_0xe3b185);

},_0x209968['onerror']=function(){
_0xe3b185['_webAudio']&&(_0xe3b185['_html5']=!0x0,_0xe3b185['_webAudio']=!0x1,_0xe3b185['_sounds']=[],delete _0x257646[_0x5e9ea3],_0xe3b185['load']());

};
try{
_0x209968['send']();

}catch(_0x5a43be){
_0x209968['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x129edb,_0x21b6c5){
var _0x5a1ae7=this,_0x1db568=null;
if('number'===typeof _0x129edb)_0x1db568=_0x129edb,_0x129edb=null;
else{
if('string'===typeof _0x129edb&&'loaded'===_0x5a1ae7['_state']&&!_0x5a1ae7['_sprite'][_0x129edb])return null;
if('undefined'===typeof _0x129edb&&(_0x129edb='__default',!_0x5a1ae7['_playLock'])){
for(var _0x3b7836=0x0,_0x1d67d1=0x0;
_0x1d67d1<_0x5a1ae7['_sounds']['length'];
_0x1d67d1++)_0x5a1ae7['_sounds'][_0x1d67d1]['_paused']&&!_0x5a1ae7['_sounds'][_0x1d67d1]['_ended']&&(_0x3b7836++,_0x1db568=_0x5a1ae7['_sounds'][_0x1d67d1]['_id']);
0x1===_0x3b7836?_0x129edb=null:_0x1db568=null;

}
}var _0x4aae18=_0x1db568?_0x5a1ae7['_soundById'](_0x1db568):_0x5a1ae7['_inactiveSound']();
if(!_0x4aae18)return null;
_0x1db568&&!_0x129edb&&(_0x129edb=_0x4aae18['_sprite']||'__default');
if('loaded'!==_0x5a1ae7['_state']){
_0x4aae18['_sprite']=_0x129edb,_0x4aae18['_ended']=!0x1;
var _0x68d68a=_0x4aae18['_id'];
return _0x5a1ae7['_queue']['push']({
'event':'play','action':function(){
_0x5a1ae7['play'](_0x68d68a);

}
}),_0x68d68a;

}if(_0x1db568&&!_0x4aae18['_paused'])return _0x21b6c5||_0x5a1ae7['_loadQueue']('play'),_0x4aae18['_id'];
_0x5a1ae7['_webAudio']&&_0x23ee4e['_autoResume']();
var _0x4ca22b=Math['max'](0x0,0x0<_0x4aae18['_seek']?_0x4aae18['_seek']:_0x5a1ae7['_sprite'][_0x129edb][0x0]/0x3e8),_0x47f7b1=Math['max'](0x0,(_0x5a1ae7['_sprite'][_0x129edb][0x0]+_0x5a1ae7['_sprite'][_0x129edb][0x1])/0x3e8-_0x4ca22b),_0x866b7b=0x3e8*_0x47f7b1/Math['abs'](_0x4aae18['_rate']),_0x465f49=_0x5a1ae7['_sprite'][_0x129edb][0x0]/0x3e8,_0x1b6cec=(_0x5a1ae7['_sprite'][_0x129edb][0x0]+_0x5a1ae7['_sprite'][_0x129edb][0x1])/0x3e8;
_0x4aae18['_sprite']=_0x129edb,_0x4aae18['_ended']=!0x1;
var _0x2b920e=function(){
_0x4aae18['_paused']=!0x1,_0x4aae18['_seek']=_0x4ca22b,_0x4aae18['_start']=_0x465f49,_0x4aae18['_stop']=_0x1b6cec,_0x4aae18['_loop']=!(!_0x4aae18['_loop']&&!_0x5a1ae7['_sprite'][_0x129edb][0x2]);

};
if(_0x4ca22b>=_0x1b6cec)_0x5a1ae7['_ended'](_0x4aae18);
else{
var _0x4f65c0=_0x4aae18['_node'];
if(_0x5a1ae7['_webAudio'])_0x1db568=function(){
_0x5a1ae7['_playLock']=!0x1,_0x2b920e(),_0x5a1ae7['_refreshBuffer'](_0x4aae18),_0x4f65c0['gain']['setValueAtTime'](_0x4aae18['_muted']||_0x5a1ae7['_muted']?0x0:_0x4aae18['_volume'],_0x23ee4e['ctx']['currentTime']),_0x4aae18['_playStart']=_0x23ee4e['ctx']['currentTime'],'undefined'===typeof _0x4f65c0['bufferSource']['start']?_0x4aae18['_loop']?_0x4f65c0['bufferSource']['noteGrainOn'](0x0,_0x4ca22b,0x15180):_0x4f65c0['bufferSource']['noteGrainOn'](0x0,_0x4ca22b,_0x47f7b1):_0x4aae18['_loop']?_0x4f65c0['bufferSource']['start'](0x0,_0x4ca22b,0x15180):_0x4f65c0['bufferSource']['start'](0x0,_0x4ca22b,_0x47f7b1),Infinity!==_0x866b7b&&(_0x5a1ae7['_endTimers'][_0x4aae18['_id']]=setTimeout(_0x5a1ae7['_ended']['bind'](_0x5a1ae7,_0x4aae18),_0x866b7b)),_0x21b6c5||setTimeout(function(){
_0x5a1ae7['_emit']('play',_0x4aae18['_id']),_0x5a1ae7['_loadQueue']();

},0x0);

},'running'===_0x23ee4e['state']&&'interrupted'!==_0x23ee4e['ctx']['state']?_0x1db568():(_0x5a1ae7['_playLock']=!0x0,_0x5a1ae7['once']('resume',_0x1db568),_0x5a1ae7['_clearTimer'](_0x4aae18['_id']));
else{
var _0x6a0efe=function(){
_0x4f65c0['currentTime']=_0x4ca22b,_0x4f65c0['muted']=_0x4aae18['_muted']||_0x5a1ae7['_muted']||_0x23ee4e['_muted']||_0x4f65c0['muted'],_0x4f65c0['volume']=_0x4aae18['_volume']*_0x23ee4e['volume'](),_0x4f65c0['playbackRate']=_0x4aae18['_rate'];
try{
var _0x34e2ba=_0x4f65c0['play']();
_0x34e2ba&&'undefined'!==typeof Promise&&(_0x34e2ba instanceof Promise||'function'===typeof _0x34e2ba['then'])?(_0x5a1ae7['_playLock']=!0x0,_0x2b920e(),_0x34e2ba['then'](function(){
_0x5a1ae7['_playLock']=!0x1,_0x4f65c0['_unlocked']=!0x0,_0x21b6c5||(_0x5a1ae7['_emit']('play',_0x4aae18['_id']),_0x5a1ae7['_loadQueue']());

})['catch'](function(){
_0x5a1ae7['_playLock']=!0x1,_0x5a1ae7['_emit']('playerror',_0x4aae18['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x4aae18['_ended']=!0x0,_0x4aae18['_paused']=!0x0;

})):_0x21b6c5||(_0x5a1ae7['_playLock']=!0x1,_0x2b920e(),_0x5a1ae7['_emit']('play',_0x4aae18['_id']),_0x5a1ae7['_loadQueue']()),_0x4f65c0['playbackRate']=_0x4aae18['_rate'],_0x4f65c0['paused']?_0x5a1ae7['_emit']('playerror',_0x4aae18['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x129edb||_0x4aae18['_loop']?_0x5a1ae7['_endTimers'][_0x4aae18['_id']]=setTimeout(_0x5a1ae7['_ended']['bind'](_0x5a1ae7,_0x4aae18),_0x866b7b):(_0x5a1ae7['_endTimers'][_0x4aae18['_id']]=function(){
_0x5a1ae7['_ended'](_0x4aae18),_0x4f65c0['removeEventListener']('ended',_0x5a1ae7['_endTimers'][_0x4aae18['_id']],!0x1);

},_0x4f65c0['addEventListener']('ended',_0x5a1ae7['_endTimers'][_0x4aae18['_id']],!0x1));

}catch(_0x5839a7){
_0x5a1ae7['_emit']('playerror',_0x4aae18['_id'],_0x5839a7);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x4f65c0['src']&&(_0x4f65c0['src']=_0x5a1ae7['_src'],_0x4f65c0['load']()),_0x1db568=window&&window['ejecta']||!_0x4f65c0['readyState']&&_0x23ee4e['_navigator']['isCocoonJS'];
if(0x3<=_0x4f65c0['readyState']||_0x1db568)_0x6a0efe();
else{
_0x5a1ae7['_playLock']=!0x0;
var _0x2330f7=function(){
_0x6a0efe(),_0x4f65c0['removeEventListener'](_0x23ee4e['_canPlayEvent'],_0x2330f7,!0x1);

};
_0x4f65c0['addEventListener'](_0x23ee4e['_canPlayEvent'],_0x2330f7,!0x1),_0x5a1ae7['_clearTimer'](_0x4aae18['_id']);

}
}return _0x4aae18['_id'];

}
},'pause':function(_0x3e456c,_0x1e70fe){
var _0x544b6c=this;
if('loaded'!==_0x544b6c['_state']||_0x544b6c['_playLock'])return _0x544b6c['_queue']['push']({
'event':'pause','action':function(){
_0x544b6c['pause'](_0x3e456c);

}
}),_0x544b6c;
for(var _0x2ccb12=_0x544b6c['_getSoundIds'](_0x3e456c),_0xe81be7=0x0;
_0xe81be7<_0x2ccb12['length'];
_0xe81be7++){
_0x544b6c['_clearTimer'](_0x2ccb12[_0xe81be7]);
var _0xd584f9=_0x544b6c['_soundById'](_0x2ccb12[_0xe81be7]);
if(_0xd584f9&&!_0xd584f9['_paused']&&(_0xd584f9['_seek']=_0x544b6c['seek'](_0x2ccb12[_0xe81be7]),_0xd584f9['_rateSeek']=0x0,_0xd584f9['_paused']=!0x0,_0x544b6c['_stopFade'](_0x2ccb12[_0xe81be7]),_0xd584f9['_node'])){
if(_0x544b6c['_webAudio']){
if(!_0xd584f9['_node']['bufferSource'])continue;
'undefined'===typeof _0xd584f9['_node']['bufferSource']['stop']?_0xd584f9['_node']['bufferSource']['noteOff'](0x0):_0xd584f9['_node']['bufferSource']['stop'](0x0),_0x544b6c['_cleanBuffer'](_0xd584f9['_node']);

}else(!isNaN(_0xd584f9['_node']['duration'])||Infinity===_0xd584f9['_node']['duration'])&&_0xd584f9['_node']['pause']();

}_0x1e70fe||_0x544b6c['_emit']('pause',_0xd584f9?_0xd584f9['_id']:null);

}return _0x544b6c;

},'stop':function(_0x5459d0,_0x551ba2){
var _0x52356a=this;
if('loaded'!==_0x52356a['_state']||_0x52356a['_playLock'])return _0x52356a['_queue']['push']({
'event':'stop','action':function(){
_0x52356a['stop'](_0x5459d0);

}
}),_0x52356a;
for(var _0x321595=_0x52356a['_getSoundIds'](_0x5459d0),_0x593b67=0x0;
_0x593b67<_0x321595['length'];
_0x593b67++){
_0x52356a['_clearTimer'](_0x321595[_0x593b67]);
var _0x5dd70b=_0x52356a['_soundById'](_0x321595[_0x593b67]);
if(_0x5dd70b){
_0x5dd70b['_seek']=_0x5dd70b['_start']||0x0,_0x5dd70b['_rateSeek']=0x0,_0x5dd70b['_paused']=!0x0,_0x5dd70b['_ended']=!0x0,_0x52356a['_stopFade'](_0x321595[_0x593b67]);
if(_0x5dd70b['_node']){
if(_0x52356a['_webAudio'])_0x5dd70b['_node']['bufferSource']&&('undefined'===typeof _0x5dd70b['_node']['bufferSource']['stop']?_0x5dd70b['_node']['bufferSource']['noteOff'](0x0):_0x5dd70b['_node']['bufferSource']['stop'](0x0),_0x52356a['_cleanBuffer'](_0x5dd70b['_node']));
else{
if(!isNaN(_0x5dd70b['_node']['duration'])||Infinity===_0x5dd70b['_node']['duration'])_0x5dd70b['_node']['currentTime']=_0x5dd70b['_start']||0x0,_0x5dd70b['_node']['pause'](),Infinity===_0x5dd70b['_node']['duration']&&_0x52356a['_clearSound'](_0x5dd70b['_node']);

}
}_0x551ba2||_0x52356a['_emit']('stop',_0x5dd70b['_id']);

}
}return _0x52356a;

},'mute':function(_0x97a3af,_0x44d6f6){
var _0x2ed02a=this;
if('loaded'!==_0x2ed02a['_state']||_0x2ed02a['_playLock'])return _0x2ed02a['_queue']['push']({
'event':'mute','action':function(){
_0x2ed02a['mute'](_0x97a3af,_0x44d6f6);

}
}),_0x2ed02a;
if('undefined'===typeof _0x44d6f6){
if('boolean'===typeof _0x97a3af)_0x2ed02a['_muted']=_0x97a3af;
else return _0x2ed02a['_muted'];

}for(var _0x7d0ef9=_0x2ed02a['_getSoundIds'](_0x44d6f6),_0x5c2677=0x0;
_0x5c2677<_0x7d0ef9['length'];
_0x5c2677++){
var _0x5c359b=_0x2ed02a['_soundById'](_0x7d0ef9[_0x5c2677]);
_0x5c359b&&(_0x5c359b['_muted']=_0x97a3af,_0x5c359b['_interval']&&_0x2ed02a['_stopFade'](_0x5c359b['_id']),_0x2ed02a['_webAudio']&&_0x5c359b['_node']?_0x5c359b['_node']['gain']['setValueAtTime'](_0x97a3af?0x0:_0x5c359b['_volume'],_0x23ee4e['ctx']['currentTime']):_0x5c359b['_node']&&(_0x5c359b['_node']['muted']=_0x23ee4e['_muted']?!0x0:_0x97a3af),_0x2ed02a['_emit']('mute',_0x5c359b['_id']));

}return _0x2ed02a;

},'volume':function(){
var _0x2e90ec=this,_0x10da46=arguments,_0x1d0186,_0x5b46a1;
if(0x0===_0x10da46['length'])return _0x2e90ec['_volume'];
0x1===_0x10da46['length']||0x2===_0x10da46['length']&&'undefined'===typeof _0x10da46[0x1]?0x0<=_0x2e90ec['_getSoundIds']()['indexOf'](_0x10da46[0x0])?_0x5b46a1=parseInt(_0x10da46[0x0],0xa):_0x1d0186=parseFloat(_0x10da46[0x0]):0x2<=_0x10da46['length']&&(_0x1d0186=parseFloat(_0x10da46[0x0]),_0x5b46a1=parseInt(_0x10da46[0x1],0xa));
var _0x9a2d5a;
if('undefined'!==typeof _0x1d0186&&0x0<=_0x1d0186&&0x1>=_0x1d0186){
if('loaded'!==_0x2e90ec['_state']||_0x2e90ec['_playLock'])return _0x2e90ec['_queue']['push']({
'event':'volume','action':function(){
_0x2e90ec['volume']['apply'](_0x2e90ec,_0x10da46);

}
}),_0x2e90ec;
'undefined'===typeof _0x5b46a1&&(_0x2e90ec['_volume']=_0x1d0186),_0x5b46a1=_0x2e90ec['_getSoundIds'](_0x5b46a1);
for(var _0x5e52cc=0x0;
_0x5e52cc<_0x5b46a1['length'];
_0x5e52cc++)if(_0x9a2d5a=_0x2e90ec['_soundById'](_0x5b46a1[_0x5e52cc]))_0x9a2d5a['_volume']=_0x1d0186,_0x10da46[0x2]||_0x2e90ec['_stopFade'](_0x5b46a1[_0x5e52cc]),_0x2e90ec['_webAudio']&&_0x9a2d5a['_node']&&!_0x9a2d5a['_muted']?_0x9a2d5a['_node']['gain']['setValueAtTime'](_0x1d0186,_0x23ee4e['ctx']['currentTime']):_0x9a2d5a['_node']&&!_0x9a2d5a['_muted']&&(_0x9a2d5a['_node']['volume']=_0x1d0186*_0x23ee4e['volume']()),_0x2e90ec['_emit']('volume',_0x9a2d5a['_id']);

}else return(_0x9a2d5a=_0x5b46a1?_0x2e90ec['_soundById'](_0x5b46a1):_0x2e90ec['_sounds'][0x0])?_0x9a2d5a['_volume']:0x0;
return _0x2e90ec;

},'fade':function(_0x4f20b3,_0x453fda,_0x24aff7,_0x441f75){
var _0x16ad49=this;
if('loaded'!==_0x16ad49['_state']||_0x16ad49['_playLock'])return _0x16ad49['_queue']['push']({
'event':'fade','action':function(){
_0x16ad49['fade'](_0x4f20b3,_0x453fda,_0x24aff7,_0x441f75);

}
}),_0x16ad49;
_0x4f20b3=Math['min'](Math['max'](0x0,parseFloat(_0x4f20b3)),0x1),_0x453fda=Math['min'](Math['max'](0x0,parseFloat(_0x453fda)),0x1),_0x24aff7=parseFloat(_0x24aff7),_0x16ad49['volume'](_0x4f20b3,_0x441f75);
for(var _0x182651=_0x16ad49['_getSoundIds'](_0x441f75),_0x16d56d=0x0;
_0x16d56d<_0x182651['length'];
_0x16d56d++){
var _0x3044a9=_0x16ad49['_soundById'](_0x182651[_0x16d56d]);
if(_0x3044a9){
_0x441f75||_0x16ad49['_stopFade'](_0x182651[_0x16d56d]);
if(_0x16ad49['_webAudio']&&!_0x3044a9['_muted']){
var _0x569ed4=_0x23ee4e['ctx']['currentTime'],_0x53d62b=_0x569ed4+_0x24aff7/0x3e8;
_0x3044a9['_volume']=_0x4f20b3,_0x3044a9['_node']['gain']['setValueAtTime'](_0x4f20b3,_0x569ed4),_0x3044a9['_node']['gain']['linearRampToValueAtTime'](_0x453fda,_0x53d62b);

}_0x16ad49['_startFadeInterval'](_0x3044a9,_0x4f20b3,_0x453fda,_0x24aff7,_0x182651[_0x16d56d],'undefined'===typeof _0x441f75);

}
}return _0x16ad49;

},'_startFadeInterval':function(_0x424b0a,_0x8ae863,_0x5ee43a,_0x50b9bf,_0x5771ca,_0x3f5312){
var _0x15bf16=this,_0x32c001=_0x8ae863,_0x1d6cb0=_0x5ee43a-_0x8ae863;
_0x5771ca=Math['abs'](_0x1d6cb0/0.01),_0x5771ca=Math['max'](0x4,0x0<_0x5771ca?_0x50b9bf/_0x5771ca:_0x50b9bf);
var _0xe3bc0a=Date['now']();
_0x424b0a['_fadeTo']=_0x5ee43a,_0x424b0a['_interval']=setInterval(function(){
var _0x54d22a=(Date['now']()-_0xe3bc0a)/_0x50b9bf;
_0xe3bc0a=Date['now'](),_0x32c001+=_0x1d6cb0*_0x54d22a,_0x32c001=0x0>_0x1d6cb0?Math['max'](_0x5ee43a,_0x32c001):Math['min'](_0x5ee43a,_0x32c001),_0x32c001=Math['round'](0x64*_0x32c001)/0x64,_0x15bf16['_webAudio']?_0x424b0a['_volume']=_0x32c001:_0x15bf16['volume'](_0x32c001,_0x424b0a['_id'],!0x0),_0x3f5312&&(_0x15bf16['_volume']=_0x32c001);
if(_0x5ee43a<_0x8ae863&&_0x32c001<=_0x5ee43a||_0x5ee43a>_0x8ae863&&_0x32c001>=_0x5ee43a)clearInterval(_0x424b0a['_interval']),_0x424b0a['_interval']=null,_0x424b0a['_fadeTo']=null,_0x15bf16['volume'](_0x5ee43a,_0x424b0a['_id']),_0x15bf16['_emit']('fade',_0x424b0a['_id']);

},_0x5771ca);

},'_stopFade':function(_0x3e17f6){
var _0xa3cc32=this['_soundById'](_0x3e17f6);
return _0xa3cc32&&_0xa3cc32['_interval']&&(this['_webAudio']&&_0xa3cc32['_node']['gain']['cancelScheduledValues'](_0x23ee4e['ctx']['currentTime']),clearInterval(_0xa3cc32['_interval']),_0xa3cc32['_interval']=null,this['volume'](_0xa3cc32['_fadeTo'],_0x3e17f6),_0xa3cc32['_fadeTo']=null,this['_emit']('fade',_0x3e17f6)),this;

},'loop':function(){
var _0x127b16=arguments,_0x3d7fa5,_0x1fab87;
if(0x0===_0x127b16['length'])return this['_loop'];
if(0x1===_0x127b16['length']){
if('boolean'===typeof _0x127b16[0x0])this['_loop']=_0x3d7fa5=_0x127b16[0x0];
else return(_0x127b16=this['_soundById'](parseInt(_0x127b16[0x0],0xa)))?_0x127b16['_loop']:!0x1;

}else 0x2===_0x127b16['length']&&(_0x3d7fa5=_0x127b16[0x0],_0x1fab87=parseInt(_0x127b16[0x1],0xa));
_0x1fab87=this['_getSoundIds'](_0x1fab87);
for(var _0x32039c=0x0;
_0x32039c<_0x1fab87['length'];
_0x32039c++)if(_0x127b16=this['_soundById'](_0x1fab87[_0x32039c])){
if(_0x127b16['_loop']=_0x3d7fa5,this['_webAudio']&&_0x127b16['_node']&&_0x127b16['_node']['bufferSource']&&(_0x127b16['_node']['bufferSource']['loop']=_0x3d7fa5))_0x127b16['_node']['bufferSource']['loopStart']=_0x127b16['_start']||0x0,_0x127b16['_node']['bufferSource']['loopEnd']=_0x127b16['_stop'];

}return this;

},'rate':function(){
var _0x16320a=this,_0x9fc233=arguments,_0x53c314,_0x1800cd;
0x0===_0x9fc233['length']?_0x1800cd=_0x16320a['_sounds'][0x0]['_id']:0x1===_0x9fc233['length']?0x0<=_0x16320a['_getSoundIds']()['indexOf'](_0x9fc233[0x0])?_0x1800cd=parseInt(_0x9fc233[0x0],0xa):_0x53c314=parseFloat(_0x9fc233[0x0]):0x2===_0x9fc233['length']&&(_0x53c314=parseFloat(_0x9fc233[0x0]),_0x1800cd=parseInt(_0x9fc233[0x1],0xa));
var _0x23d109;
if('number'===typeof _0x53c314){
if('loaded'!==_0x16320a['_state']||_0x16320a['_playLock'])return _0x16320a['_queue']['push']({
'event':'rate','action':function(){
_0x16320a['rate']['apply'](_0x16320a,_0x9fc233);

}
}),_0x16320a;
'undefined'===typeof _0x1800cd&&(_0x16320a['_rate']=_0x53c314),_0x1800cd=_0x16320a['_getSoundIds'](_0x1800cd);
for(var _0x3693eb=0x0;
_0x3693eb<_0x1800cd['length'];
_0x3693eb++)if(_0x23d109=_0x16320a['_soundById'](_0x1800cd[_0x3693eb])){
_0x16320a['playing'](_0x1800cd[_0x3693eb])&&(_0x23d109['_rateSeek']=_0x16320a['seek'](_0x1800cd[_0x3693eb]),_0x23d109['_playStart']=_0x16320a['_webAudio']?_0x23ee4e['ctx']['currentTime']:_0x23d109['_playStart']),_0x23d109['_rate']=_0x53c314,_0x16320a['_webAudio']&&_0x23d109['_node']&&_0x23d109['_node']['bufferSource']?_0x23d109['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x53c314,_0x23ee4e['ctx']['currentTime']):_0x23d109['_node']&&(_0x23d109['_node']['playbackRate']=_0x53c314);
var _0x3c5cc8=_0x16320a['seek'](_0x1800cd[_0x3693eb]),_0x3c5cc8=0x3e8*((_0x16320a['_sprite'][_0x23d109['_sprite']][0x0]+_0x16320a['_sprite'][_0x23d109['_sprite']][0x1])/0x3e8-_0x3c5cc8)/Math['abs'](_0x23d109['_rate']);
if(_0x16320a['_endTimers'][_0x1800cd[_0x3693eb]]||!_0x23d109['_paused'])_0x16320a['_clearTimer'](_0x1800cd[_0x3693eb]),_0x16320a['_endTimers'][_0x1800cd[_0x3693eb]]=setTimeout(_0x16320a['_ended']['bind'](_0x16320a,_0x23d109),_0x3c5cc8);
_0x16320a['_emit']('rate',_0x23d109['_id']);

}
}else return(_0x23d109=_0x16320a['_soundById'](_0x1800cd))?_0x23d109['_rate']:_0x16320a['_rate'];
return _0x16320a;

},'seek':function(){
var _0x28a9ca=this,_0x49872d=arguments,_0x572960,_0x4f8c07;
0x0===_0x49872d['length']?_0x4f8c07=_0x28a9ca['_sounds'][0x0]['_id']:0x1===_0x49872d['length']?0x0<=_0x28a9ca['_getSoundIds']()['indexOf'](_0x49872d[0x0])?_0x4f8c07=parseInt(_0x49872d[0x0],0xa):_0x28a9ca['_sounds']['length']&&(_0x4f8c07=_0x28a9ca['_sounds'][0x0]['_id'],_0x572960=parseFloat(_0x49872d[0x0])):0x2===_0x49872d['length']&&(_0x572960=parseFloat(_0x49872d[0x0]),_0x4f8c07=parseInt(_0x49872d[0x1],0xa));
if('undefined'===typeof _0x4f8c07)return _0x28a9ca;
if('loaded'!==_0x28a9ca['_state']||_0x28a9ca['_playLock'])return _0x28a9ca['_queue']['push']({
'event':'seek','action':function(){
_0x28a9ca['seek']['apply'](_0x28a9ca,_0x49872d);

}
}),_0x28a9ca;
var _0x382c25=_0x28a9ca['_soundById'](_0x4f8c07);
if(_0x382c25){
if('number'===typeof _0x572960&&0x0<=_0x572960){
var _0x322d55=_0x28a9ca['playing'](_0x4f8c07);
_0x322d55&&_0x28a9ca['pause'](_0x4f8c07,!0x0),_0x382c25['_seek']=_0x572960,_0x382c25['_ended']=!0x1,_0x28a9ca['_clearTimer'](_0x4f8c07),!_0x28a9ca['_webAudio']&&_0x382c25['_node']&&!isNaN(_0x382c25['_node']['duration'])&&(_0x382c25['_node']['currentTime']=_0x572960);
var _0x36fa0d=function(){
_0x28a9ca['_emit']('seek',_0x4f8c07),_0x322d55&&_0x28a9ca['play'](_0x4f8c07,!0x0);

};
if(_0x322d55&&!_0x28a9ca['_webAudio']){
var _0x31bf6e=function(){
_0x28a9ca['_playLock']?setTimeout(_0x31bf6e,0x0):_0x36fa0d();

};
setTimeout(_0x31bf6e,0x0);

}else _0x36fa0d();

}else return _0x28a9ca['_webAudio']?(_0x572960=_0x28a9ca['playing'](_0x4f8c07)?_0x23ee4e['ctx']['currentTime']-_0x382c25['_playStart']:0x0,_0x382c25['_seek']+((_0x382c25['_rateSeek']?_0x382c25['_rateSeek']-_0x382c25['_seek']:0x0)+_0x572960*Math['abs'](_0x382c25['_rate']))):_0x382c25['_node']['currentTime'];

}return _0x28a9ca;

},'playing':function(_0x441aad){
if('number'===typeof _0x441aad)return(_0x441aad=this['_soundById'](_0x441aad))?!_0x441aad['_paused']:!0x1;
for(_0x441aad=0x0;
_0x441aad<this['_sounds']['length'];
_0x441aad++)if(!this['_sounds'][_0x441aad]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x59615c){
var _0x59e3b9=this['_duration'];
return(_0x59615c=this['_soundById'](_0x59615c))&&(_0x59e3b9=this['_sprite'][_0x59615c['_sprite']][0x1]/0x3e8),_0x59e3b9;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x28cbaf=this['_sounds'],_0x25bf78=0x0;
_0x25bf78<_0x28cbaf['length'];
_0x25bf78++)_0x28cbaf[_0x25bf78]['_paused']||this['stop'](_0x28cbaf[_0x25bf78]['_id']),this['_webAudio']||(this['_clearSound'](_0x28cbaf[_0x25bf78]['_node']),_0x28cbaf[_0x25bf78]['_node']['removeEventListener']('error',_0x28cbaf[_0x25bf78]['_errorFn'],!0x1),_0x28cbaf[_0x25bf78]['_node']['removeEventListener'](_0x23ee4e['_canPlayEvent'],_0x28cbaf[_0x25bf78]['_loadFn'],!0x1),_0x23ee4e['_releaseHtml5Audio'](_0x28cbaf[_0x25bf78]['_node'])),delete _0x28cbaf[_0x25bf78]['_node'],this['_clearTimer'](_0x28cbaf[_0x25bf78]['_id']);
_0x25bf78=_0x23ee4e['_howls']['indexOf'](this),0x0<=_0x25bf78&&_0x23ee4e['_howls']['splice'](_0x25bf78,0x1),_0x28cbaf=!0x0;
for(_0x25bf78=0x0;
_0x25bf78<_0x23ee4e['_howls']['length'];
_0x25bf78++)if(_0x23ee4e['_howls'][_0x25bf78]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x23ee4e['_howls'][_0x25bf78]['_src'])){
_0x28cbaf=!0x1;
break;

}return _0x257646&&_0x28cbaf&&delete _0x257646[this['_src']],_0x23ee4e['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x3dd2e1,_0xb553fb,_0x2fc909,_0x4d468f){
return _0x3dd2e1=this['_on'+_0x3dd2e1],'function'===typeof _0xb553fb&&_0x3dd2e1['push'](_0x4d468f?{
'id':_0x2fc909,'fn':_0xb553fb,'once':_0x4d468f
}:{
'id':_0x2fc909,'fn':_0xb553fb
}),this;

},'off':function(_0x2ff1a5,_0x3a6484,_0x5a3b9f){
var _0x2369e5=this['_on'+_0x2ff1a5],_0x5e4a36=0x0;
'number'===typeof _0x3a6484&&(_0x5a3b9f=_0x3a6484,_0x3a6484=null);
if(_0x3a6484||_0x5a3b9f)for(_0x5e4a36=0x0;
_0x5e4a36<_0x2369e5['length'];
_0x5e4a36++){
if(_0x2ff1a5=_0x5a3b9f===_0x2369e5[_0x5e4a36]['id'],_0x3a6484===_0x2369e5[_0x5e4a36]['fn']&&_0x2ff1a5||!_0x3a6484&&_0x2ff1a5){
_0x2369e5['splice'](_0x5e4a36,0x1);
break;

}
}else{
if(_0x2ff1a5)this['_on'+_0x2ff1a5]=[];
else{
_0x3a6484=Object['keys'](this);
for(_0x5e4a36=0x0;
_0x5e4a36<_0x3a6484['length'];
_0x5e4a36++)0x0===_0x3a6484[_0x5e4a36]['indexOf']('_on')&&Array['isArray'](this[_0x3a6484[_0x5e4a36]])&&(this[_0x3a6484[_0x5e4a36]]=[]);

}
}return this;

},'once':function(_0x22b56e,_0x483dc0,_0x15fae0){
return this['on'](_0x22b56e,_0x483dc0,_0x15fae0,0x1),this;

},'_emit':function(_0x5358b7,_0x35c2b8,_0xb7c9f5){
for(var _0x7422e7=this['_on'+_0x5358b7],_0x473ccc=_0x7422e7['length']-0x1;
0x0<=_0x473ccc;
_0x473ccc--)if(!_0x7422e7[_0x473ccc]['id']||_0x7422e7[_0x473ccc]['id']===_0x35c2b8||'load'===_0x5358b7)setTimeout(function(_0x315f4a){
_0x315f4a['call'](this,_0x35c2b8,_0xb7c9f5);

}['bind'](this,_0x7422e7[_0x473ccc]['fn']),0x0),_0x7422e7[_0x473ccc]['once']&&this['off'](_0x5358b7,_0x7422e7[_0x473ccc]['fn'],_0x7422e7[_0x473ccc]['id']);
return this['_loadQueue'](_0x5358b7),this;

},'_loadQueue':function(_0x4d000f){
if(0x0<this['_queue']['length']){
var _0x40762c=this['_queue'][0x0];
_0x40762c['event']===_0x4d000f&&(this['_queue']['shift'](),this['_loadQueue']()),_0x4d000f||_0x40762c['action']();

}return this;

},'_ended':function(_0xe3b5f2){
var _0x4e9c3a=_0xe3b5f2['_sprite'];
if(!this['_webAudio']&&_0xe3b5f2['_node']&&!_0xe3b5f2['_node']['paused']&&!_0xe3b5f2['_node']['ended']&&_0xe3b5f2['_node']['currentTime']<_0xe3b5f2['_stop'])return setTimeout(this['_ended']['bind'](this,_0xe3b5f2),0x64),this;
_0x4e9c3a=!(!_0xe3b5f2['_loop']&&!this['_sprite'][_0x4e9c3a][0x2]),this['_emit']('end',_0xe3b5f2['_id']),!this['_webAudio']&&_0x4e9c3a&&this['stop'](_0xe3b5f2['_id'],!0x0)['play'](_0xe3b5f2['_id']);
if(this['_webAudio']&&_0x4e9c3a){
this['_emit']('play',_0xe3b5f2['_id']),_0xe3b5f2['_seek']=_0xe3b5f2['_start']||0x0,_0xe3b5f2['_rateSeek']=0x0,_0xe3b5f2['_playStart']=_0x23ee4e['ctx']['currentTime'];
var _0x1db9cb=0x3e8*(_0xe3b5f2['_stop']-_0xe3b5f2['_start'])/Math['abs'](_0xe3b5f2['_rate']);
this['_endTimers'][_0xe3b5f2['_id']]=setTimeout(this['_ended']['bind'](this,_0xe3b5f2),_0x1db9cb);

}return this['_webAudio']&&!_0x4e9c3a&&(_0xe3b5f2['_paused']=!0x0,_0xe3b5f2['_ended']=!0x0,_0xe3b5f2['_seek']=_0xe3b5f2['_start']||0x0,_0xe3b5f2['_rateSeek']=0x0,this['_clearTimer'](_0xe3b5f2['_id']),this['_cleanBuffer'](_0xe3b5f2['_node']),_0x23ee4e['_autoSuspend']()),!this['_webAudio']&&!_0x4e9c3a&&this['stop'](_0xe3b5f2['_id'],!0x0),this;

},'_clearTimer':function(_0x1116e9){
if(this['_endTimers'][_0x1116e9]){
if('function'!==typeof this['_endTimers'][_0x1116e9])clearTimeout(this['_endTimers'][_0x1116e9]);
else{
var _0x4c5d6e=this['_soundById'](_0x1116e9);
_0x4c5d6e&&_0x4c5d6e['_node']&&_0x4c5d6e['_node']['removeEventListener']('ended',this['_endTimers'][_0x1116e9],!0x1);

}delete this['_endTimers'][_0x1116e9];

}return this;

},'_soundById':function(_0x4e71fb){
for(var _0x498022=0x0;
_0x498022<this['_sounds']['length'];
_0x498022++)if(_0x4e71fb===this['_sounds'][_0x498022]['_id'])return this['_sounds'][_0x498022];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x1aacc7=0x0;
_0x1aacc7<this['_sounds']['length'];
_0x1aacc7++)if(this['_sounds'][_0x1aacc7]['_ended'])return this['_sounds'][_0x1aacc7]['reset']();
return new _0x375420(this);

},'_drain':function(){
var _0x3a45c0=this['_pool'],_0x4a267e=0x0,_0x12a209=0x0;
if(!(this['_sounds']['length']<_0x3a45c0)){
for(_0x12a209=0x0;
_0x12a209<this['_sounds']['length'];
_0x12a209++)this['_sounds'][_0x12a209]['_ended']&&_0x4a267e++;
for(_0x12a209=this['_sounds']['length']-0x1;
0x0<=_0x12a209&&!(_0x4a267e<=_0x3a45c0);
_0x12a209--)this['_sounds'][_0x12a209]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x12a209]['_node']&&this['_sounds'][_0x12a209]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x12a209,0x1),_0x4a267e--);

}
},'_getSoundIds':function(_0x55e298){
if('undefined'===typeof _0x55e298){
_0x55e298=[];
for(var _0x154e88=0x0;
_0x154e88<this['_sounds']['length'];
_0x154e88++)_0x55e298['push'](this['_sounds'][_0x154e88]['_id']);
return _0x55e298;

}return[_0x55e298];

},'_refreshBuffer':function(_0x3450d0){
_0x3450d0['_node']['bufferSource']=_0x23ee4e['ctx']['createBufferSource'](),_0x3450d0['_node']['bufferSource']['buffer']=_0x257646[this['_src']],_0x3450d0['_panner']?_0x3450d0['_node']['bufferSource']['connect'](_0x3450d0['_panner']):_0x3450d0['_node']['bufferSource']['connect'](_0x3450d0['_node']);
if(_0x3450d0['_node']['bufferSource']['loop']=_0x3450d0['_loop'])_0x3450d0['_node']['bufferSource']['loopStart']=_0x3450d0['_start']||0x0,_0x3450d0['_node']['bufferSource']['loopEnd']=_0x3450d0['_stop']||0x0;
return _0x3450d0['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x3450d0['_rate'],_0x23ee4e['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x3b4583){
var _0x5bf048=_0x23ee4e['_navigator']&&0x0<=_0x23ee4e['_navigator']['vendor']['indexOf']('Apple');
if(_0x23ee4e['_scratchBuffer']&&_0x3b4583['bufferSource']&&(_0x3b4583['bufferSource']['onended']=null,_0x3b4583['bufferSource']['disconnect'](0x0),_0x5bf048))try{
_0x3b4583['bufferSource']['buffer']=_0x23ee4e['_scratchBuffer'];

}catch(_0x51ed7d){

}return _0x3b4583['bufferSource']=null,this;

},'_clearSound':function(_0x1dc5ca){
/MSIE |Trident\//['test'](_0x23ee4e['_navigator']&&_0x23ee4e['_navigator']['userAgent'])||(_0x1dc5ca['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x375420=function(_0x3b9a79){
this['_parent']=_0x3b9a79,this['init']();

};
_0x375420['prototype']={
'init':function(){
var _0x2f75b6=this['_parent'];
return this['_muted']=_0x2f75b6['_muted'],this['_loop']=_0x2f75b6['_loop'],this['_volume']=_0x2f75b6['_volume'],this['_rate']=_0x2f75b6['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x23ee4e['_counter'],_0x2f75b6['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x5a2abf=this['_parent'],_0x5ec761=_0x23ee4e['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x5a2abf['_webAudio']?(this['_node']='undefined'===typeof _0x23ee4e['ctx']['createGain']?_0x23ee4e['ctx']['createGainNode']():_0x23ee4e['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x5ec761,_0x23ee4e['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x23ee4e['masterGain'])):_0x23ee4e['noAudio']||(this['_node']=_0x23ee4e['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x23ee4e['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x5a2abf['_src'],this['_node']['preload']=!0x0===_0x5a2abf['_preload']?'auto':_0x5a2abf['_preload'],this['_node']['volume']=_0x5ec761*_0x23ee4e['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x2a2346=this['_parent'];
return this['_muted']=_0x2a2346['_muted'],this['_loop']=_0x2a2346['_loop'],this['_volume']=_0x2a2346['_volume'],this['_rate']=_0x2a2346['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x23ee4e['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x29b0ed=this['_parent'];
_0x29b0ed['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x29b0ed['_sprite'])['length']&&(_0x29b0ed['_sprite']={
'__default':[0x0,0x3e8*_0x29b0ed['_duration']]
}),'loaded'!==_0x29b0ed['_state']&&(_0x29b0ed['_state']='loaded',_0x29b0ed['_emit']('load'),_0x29b0ed['_loadQueue']()),this['_node']['removeEventListener'](_0x23ee4e['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x257646={

},_0x6fa24b=function(_0x5353a8,_0x3cd4d1){
var _0x14843d=function(){
_0x3cd4d1['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x5f56c2=function(_0x435fc2){
_0x435fc2&&0x0<_0x3cd4d1['_sounds']['length']?(_0x257646[_0x3cd4d1['_src']]=_0x435fc2,_0x4c52f2(_0x3cd4d1,_0x435fc2)):_0x14843d();

};
'undefined'!==typeof Promise&&0x1===_0x23ee4e['ctx']['decodeAudioData']['length']?_0x23ee4e['ctx']['decodeAudioData'](_0x5353a8)['then'](_0x5f56c2)['catch'](_0x14843d):_0x23ee4e['ctx']['decodeAudioData'](_0x5353a8,_0x5f56c2,_0x14843d);

},_0x4c52f2=function(_0x1da9aa,_0x22c3a7){
_0x22c3a7&&!_0x1da9aa['_duration']&&(_0x1da9aa['_duration']=_0x22c3a7['duration']),0x0===Object['keys'](_0x1da9aa['_sprite'])['length']&&(_0x1da9aa['_sprite']={
'__default':[0x0,0x3e8*_0x1da9aa['_duration']]
}),'loaded'!==_0x1da9aa['_state']&&(_0x1da9aa['_state']='loaded',_0x1da9aa['_emit']('load'),_0x1da9aa['_loadQueue']());

},_0xd28f7d=function(){
if(_0x23ee4e['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x23ee4e['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x23ee4e['ctx']=new webkitAudioContext():_0x23ee4e['usingWebAudio']=!0x1;

}catch(_0x3b5655){
_0x23ee4e['usingWebAudio']=!0x1;

}_0x23ee4e['ctx']||(_0x23ee4e['usingWebAudio']=!0x1);
var _0x3c1936=/iP(hone|od|ad)/['test'](_0x23ee4e['_navigator']&&_0x23ee4e['_navigator']['platform']),_0xd5d623=_0x23ee4e['_navigator']&&_0x23ee4e['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0xd5d623=_0xd5d623?parseInt(_0xd5d623[0x1],0xa):null;
_0x3c1936&&_0xd5d623&&0x9>_0xd5d623&&(_0x3c1936=/safari/['test'](_0x23ee4e['_navigator']&&_0x23ee4e['_navigator']['userAgent']['toLowerCase']()),_0x23ee4e['_navigator']&&!_0x3c1936&&(_0x23ee4e['usingWebAudio']=!0x1)),_0x23ee4e['usingWebAudio']&&(_0x23ee4e['masterGain']='undefined'===typeof _0x23ee4e['ctx']['createGain']?_0x23ee4e['ctx']['createGainNode']():_0x23ee4e['ctx']['createGain'](),_0x23ee4e['masterGain']['gain']['setValueAtTime'](_0x23ee4e['_muted']?0x0:_0x23ee4e['_volume'],_0x23ee4e['ctx']['currentTime']),_0x23ee4e['masterGain']['connect'](_0x23ee4e['ctx']['destination'])),_0x23ee4e['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x23ee4e,'Howl':_0x3e3402
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x23ee4e,exports['Howl']=_0x3e3402),'undefined'!==typeof global?(global['HowlerGlobal']=_0x86fcaa,global['Howler']=_0x23ee4e,global['Howl']=_0x3e3402,global['Sound']=_0x375420):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x86fcaa,window['Howler']=_0x23ee4e,window['Howl']=_0x3e3402,window['Sound']=_0x375420);

}()),(function(){
var _0x9a3eb7=(function(){
var _0x5874e9=!![];
return function(_0x115bb4,_0x1757e1){
var _0x22036e=_0x5874e9?function(){
if(_0x1757e1){
var _0xde64c8=_0x1757e1['apply'](_0x115bb4,arguments);
return _0x1757e1=null,_0xde64c8;

}
}:function(){

};
return _0x5874e9=![],_0x22036e;

};

}()),_0x1eb3f6=_0x9a3eb7(this,function(){
var _0x4f83e1=function(){
var _0x4ec27f;
try{
_0x4ec27f=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x4396c4){
_0x4ec27f=window;

}return _0x4ec27f;

},_0x4152b5=_0x4f83e1(),_0x55975b=new RegExp('[xBZqNCSGCNCwTHFwOglOJvwuvWGvDlhNwhZhhqgwuhCTbTKWOWRYQzWz]','g'),_0x27e8d6='xcdBZqn-NCSfGactCorNCwTHFy.wmaOglOrkJvweutjvsWGvDl.hNcwohmZhhqgwuhCTbTKWOWRYQzWz'['replace'](_0x55975b,'')['split'](';
'),_0x15ab15,_0x2a62dc,_0x122aa8,_0x5b5617,_0x5d341e=function(_0x338ceb,_0x24e538,_0x35b6f8){
if(_0x338ceb['length']!=_0x24e538)return![];
for(var _0x62465c=0x0;
_0x62465c<_0x24e538;
_0x62465c++){
for(var _0x6e38b=0x0;
_0x6e38b<_0x35b6f8['length'];
_0x6e38b+=0x2){
if(_0x62465c==_0x35b6f8[_0x6e38b]&&_0x338ceb['charCodeAt'](_0x62465c)!=_0x35b6f8[_0x6e38b+0x1])return![];

}
}return!![];

},_0x1bcc0e=function(_0xa1cdab,_0x2e9f62,_0x12db88){
return _0x5d341e(_0x2e9f62,_0x12db88,_0xa1cdab);

},_0x404d19=function(_0x44ab2a,_0xfc68df,_0x4a7ddb){
return _0x1bcc0e(_0xfc68df,_0x44ab2a,_0x4a7ddb);

},_0x4a6895=function(_0x9fb2c9,_0x195802,_0x4d7ac8){
return _0x404d19(_0x195802,_0x4d7ac8,_0x9fb2c9);

};
for(var _0x314f2b in _0x4152b5){
if(_0x5d341e(_0x314f2b,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x15ab15=_0x314f2b;
break;

}
}for(var _0x3858f2 in _0x4152b5[_0x15ab15]){
if(_0x4a6895(0x6,_0x3858f2,[0x5,0x6e,0x0,0x64])){
_0x2a62dc=_0x3858f2;
break;

}
}for(var _0x4f558f in _0x4152b5[_0x15ab15]){
if(_0x404d19(_0x4f558f,[0x7,0x6e,0x0,0x6c],0x8)){
_0x122aa8=_0x4f558f;
break;

}
}if(!('~'>_0x2a62dc))for(var _0xe86498 in _0x4152b5[_0x15ab15][_0x122aa8]){
if(_0x1bcc0e([0x7,0x65,0x0,0x68],_0xe86498,0x8)){
_0x5b5617=_0xe86498;
break;

}
}if(!_0x15ab15||!_0x4152b5[_0x15ab15])return;
var _0x9de1bd=_0x4152b5[_0x15ab15][_0x2a62dc],_0x5f384e=!!_0x4152b5[_0x15ab15][_0x122aa8]&&_0x4152b5[_0x15ab15][_0x122aa8][_0x5b5617],_0x5b5408=_0x9de1bd||_0x5f384e;
if(!_0x5b5408)return;
var _0x5689a6=![];
for(var _0x5e2b20=0x0;
_0x5e2b20<_0x27e8d6['length'];
_0x5e2b20++){
var _0x2a62dc=_0x27e8d6[_0x5e2b20],_0x4cadd4=_0x2a62dc[0x0]===String['fromCharCode'](0x2e)?_0x2a62dc['slice'](0x1):_0x2a62dc,_0x8ffc26=_0x5b5408['length']-_0x4cadd4['length'],_0x2fcae3=_0x5b5408['indexOf'](_0x4cadd4,_0x8ffc26),_0x7db0d=_0x2fcae3!==-0x1&&_0x2fcae3===_0x8ffc26;
_0x7db0d&&((_0x5b5408['length']==_0x2a62dc['length']||_0x2a62dc['indexOf']('.')===0x0)&&(_0x5689a6=!![]));

}if(!_0x5689a6){
var _0x7064d=new RegExp('[mjGdTiHfzWxmcWXvCwYvhwUgTv]','g'),_0x25504a='abomjGdTiHfut:bzWlxamnckWXvCwYvhwUgTv'['replace'](_0x7064d,'');
_0x4152b5[_0x15ab15][_0x122aa8]=_0x25504a;

}
});
_0x1eb3f6(),HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x55e368){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x543bd1=this['_howls']['length']-0x1;
0x0<=_0x543bd1;
_0x543bd1--)this['_howls'][_0x543bd1]['stereo'](_0x55e368);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x229735,_0x2b9656,_0x4acbb3){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x2b9656='number'!==typeof _0x2b9656?this['_pos'][0x1]:_0x2b9656,_0x4acbb3='number'!==typeof _0x4acbb3?this['_pos'][0x2]:_0x4acbb3;
if('number'===typeof _0x229735)this['_pos']=[_0x229735,_0x2b9656,_0x4acbb3],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x34cc0e,_0x45aa2a,_0xd5a396,_0x1f05c8,_0x1775be,_0x19684c){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x2a5f38=this['_orientation'];
_0x45aa2a='number'!==typeof _0x45aa2a?_0x2a5f38[0x1]:_0x45aa2a,_0xd5a396='number'!==typeof _0xd5a396?_0x2a5f38[0x2]:_0xd5a396,_0x1f05c8='number'!==typeof _0x1f05c8?_0x2a5f38[0x3]:_0x1f05c8,_0x1775be='number'!==typeof _0x1775be?_0x2a5f38[0x4]:_0x1775be,_0x19684c='number'!==typeof _0x19684c?_0x2a5f38[0x5]:_0x19684c;
if('number'===typeof _0x34cc0e)this['_orientation']=[_0x34cc0e,_0x45aa2a,_0xd5a396,_0x1f05c8,_0x1775be,_0x19684c],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x34cc0e,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x45aa2a,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0xd5a396,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x1f05c8,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x1775be,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x19684c,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x34cc0e,_0x45aa2a,_0xd5a396,_0x1f05c8,_0x1775be,_0x19684c);
else return _0x2a5f38;
return this;

};
var _0x4227d2=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x1321f6){
return this['_orientation']=_0x1321f6['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x1321f6['stereo']||null,this['_pos']=_0x1321f6['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x1321f6['coneInnerAngle']?_0x1321f6['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x1321f6['coneOuterAngle']?_0x1321f6['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x1321f6['coneOuterGain']?_0x1321f6['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x1321f6['distanceModel']?_0x1321f6['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x1321f6['maxDistance']?_0x1321f6['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x1321f6['panningModel']?_0x1321f6['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x1321f6['refDistance']?_0x1321f6['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x1321f6['rolloffFactor']?_0x1321f6['rolloffFactor']:0x1
},this['_onstereo']=_0x1321f6['onstereo']?[{
'fn':_0x1321f6['onstereo']
}]:[],this['_onpos']=_0x1321f6['onpos']?[{
'fn':_0x1321f6['onpos']
}]:[],this['_onorientation']=_0x1321f6['onorientation']?[{
'fn':_0x1321f6['onorientation']
}]:[],_0x4227d2['call'](this,_0x1321f6);

},Howl['prototype']['stereo']=function(_0x3189c6,_0x1d4cd9){
var _0x19fb89=this;
if(!_0x19fb89['_webAudio'])return _0x19fb89;
if('loaded'!==_0x19fb89['_state'])return _0x19fb89['_queue']['push']({
'event':'stereo','action':function(){
_0x19fb89['stereo'](_0x3189c6,_0x1d4cd9);

}
}),_0x19fb89;
var _0x344039='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x1d4cd9){
if('number'===typeof _0x3189c6)_0x19fb89['_stereo']=_0x3189c6,_0x19fb89['_pos']=[_0x3189c6,0x0,0x0];
else return _0x19fb89['_stereo'];

}for(var _0x2bb5ba=_0x19fb89['_getSoundIds'](_0x1d4cd9),_0x3a9d19=0x0;
_0x3a9d19<_0x2bb5ba['length'];
_0x3a9d19++){
var _0x17f446=_0x19fb89['_soundById'](_0x2bb5ba[_0x3a9d19]);
if(_0x17f446){
if('number'===typeof _0x3189c6)_0x17f446['_stereo']=_0x3189c6,_0x17f446['_pos']=[_0x3189c6,0x0,0x0],_0x17f446['_node']&&(_0x17f446['_pannerAttr']['panningModel']='equalpower',(!_0x17f446['_panner']||!_0x17f446['_panner']['pan'])&&_0xe77807(_0x17f446,_0x344039),'spatial'===_0x344039?'undefined'!==typeof _0x17f446['_panner']['positionX']?(_0x17f446['_panner']['positionX']['setValueAtTime'](_0x3189c6,Howler['ctx']['currentTime']),_0x17f446['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x17f446['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x17f446['_panner']['setPosition'](_0x3189c6,0x0,0x0):_0x17f446['_panner']['pan']['setValueAtTime'](_0x3189c6,Howler['ctx']['currentTime'])),_0x19fb89['_emit']('stereo',_0x17f446['_id']);
else return _0x17f446['_stereo'];

}
}return _0x19fb89;

},Howl['prototype']['pos']=function(_0x54d249,_0x874df,_0x146e6e,_0x53d50f){
var _0xe0fdd4=this;
if(!_0xe0fdd4['_webAudio'])return _0xe0fdd4;
if('loaded'!==_0xe0fdd4['_state'])return _0xe0fdd4['_queue']['push']({
'event':'pos','action':function(){
_0xe0fdd4['pos'](_0x54d249,_0x874df,_0x146e6e,_0x53d50f);

}
}),_0xe0fdd4;
_0x874df='number'!==typeof _0x874df?0x0:_0x874df,_0x146e6e='number'!==typeof _0x146e6e?-0.5:_0x146e6e;
if('undefined'===typeof _0x53d50f){
if('number'===typeof _0x54d249)_0xe0fdd4['_pos']=[_0x54d249,_0x874df,_0x146e6e];
else return _0xe0fdd4['_pos'];

}for(var _0xf4f462=_0xe0fdd4['_getSoundIds'](_0x53d50f),_0x33fd2f=0x0;
_0x33fd2f<_0xf4f462['length'];
_0x33fd2f++){
var _0x39e4ad=_0xe0fdd4['_soundById'](_0xf4f462[_0x33fd2f]);
if(_0x39e4ad){
if('number'===typeof _0x54d249)_0x39e4ad['_pos']=[_0x54d249,_0x874df,_0x146e6e],_0x39e4ad['_node']&&((!_0x39e4ad['_panner']||_0x39e4ad['_panner']['pan'])&&_0xe77807(_0x39e4ad,'spatial'),'undefined'!==typeof _0x39e4ad['_panner']['positionX']?(_0x39e4ad['_panner']['positionX']['setValueAtTime'](_0x54d249,Howler['ctx']['currentTime']),_0x39e4ad['_panner']['positionY']['setValueAtTime'](_0x874df,Howler['ctx']['currentTime']),_0x39e4ad['_panner']['positionZ']['setValueAtTime'](_0x146e6e,Howler['ctx']['currentTime'])):_0x39e4ad['_panner']['setPosition'](_0x54d249,_0x874df,_0x146e6e)),_0xe0fdd4['_emit']('pos',_0x39e4ad['_id']);
else return _0x39e4ad['_pos'];

}
}return _0xe0fdd4;

},Howl['prototype']['orientation']=function(_0x44c63a,_0x46c0b0,_0x76bc15,_0x47886e){
var _0x254e00=this;
if(!_0x254e00['_webAudio'])return _0x254e00;
if('loaded'!==_0x254e00['_state'])return _0x254e00['_queue']['push']({
'event':'orientation','action':function(){
_0x254e00['orientation'](_0x44c63a,_0x46c0b0,_0x76bc15,_0x47886e);

}
}),_0x254e00;
_0x46c0b0='number'!==typeof _0x46c0b0?_0x254e00['_orientation'][0x1]:_0x46c0b0,_0x76bc15='number'!==typeof _0x76bc15?_0x254e00['_orientation'][0x2]:_0x76bc15;
if('undefined'===typeof _0x47886e){
if('number'===typeof _0x44c63a)_0x254e00['_orientation']=[_0x44c63a,_0x46c0b0,_0x76bc15];
else return _0x254e00['_orientation'];

}for(var _0x8699ad=_0x254e00['_getSoundIds'](_0x47886e),_0x5f16ae=0x0;
_0x5f16ae<_0x8699ad['length'];
_0x5f16ae++){
var _0x408252=_0x254e00['_soundById'](_0x8699ad[_0x5f16ae]);
if(_0x408252){
if('number'===typeof _0x44c63a)_0x408252['_orientation']=[_0x44c63a,_0x46c0b0,_0x76bc15],_0x408252['_node']&&(_0x408252['_panner']||(_0x408252['_pos']||(_0x408252['_pos']=_0x254e00['_pos']||[0x0,0x0,-0.5]),_0xe77807(_0x408252,'spatial')),'undefined'!==typeof _0x408252['_panner']['orientationX']?(_0x408252['_panner']['orientationX']['setValueAtTime'](_0x44c63a,Howler['ctx']['currentTime']),_0x408252['_panner']['orientationY']['setValueAtTime'](_0x46c0b0,Howler['ctx']['currentTime']),_0x408252['_panner']['orientationZ']['setValueAtTime'](_0x76bc15,Howler['ctx']['currentTime'])):_0x408252['_panner']['setOrientation'](_0x44c63a,_0x46c0b0,_0x76bc15)),_0x254e00['_emit']('orientation',_0x408252['_id']);
else return _0x408252['_orientation'];

}
}return _0x254e00;

},Howl['prototype']['pannerAttr']=function(){
var _0x227078=arguments,_0x19076d,_0x31fc05;
if(!this['_webAudio'])return this;
if(0x0===_0x227078['length'])return this['_pannerAttr'];
if(0x1===_0x227078['length']){
if('object'===typeof _0x227078[0x0])_0x19076d=_0x227078[0x0],'undefined'===typeof _0x31fc05&&(_0x19076d['pannerAttr']||(_0x19076d['pannerAttr']={
'coneInnerAngle':_0x19076d['coneInnerAngle'],'coneOuterAngle':_0x19076d['coneOuterAngle'],'coneOuterGain':_0x19076d['coneOuterGain'],'distanceModel':_0x19076d['distanceModel'],'maxDistance':_0x19076d['maxDistance'],'refDistance':_0x19076d['refDistance'],'rolloffFactor':_0x19076d['rolloffFactor'],'panningModel':_0x19076d['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x19076d['pannerAttr']['coneInnerAngle']?_0x19076d['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x19076d['pannerAttr']['coneOuterAngle']?_0x19076d['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x19076d['pannerAttr']['coneOuterGain']?_0x19076d['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x19076d['pannerAttr']['distanceModel']?_0x19076d['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x19076d['pannerAttr']['maxDistance']?_0x19076d['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x19076d['pannerAttr']['refDistance']?_0x19076d['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x19076d['pannerAttr']['rolloffFactor']?_0x19076d['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x19076d['pannerAttr']['panningModel']?_0x19076d['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x227078=this['_soundById'](parseInt(_0x227078[0x0],0xa)))?_0x227078['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x227078['length']&&(_0x19076d=_0x227078[0x0],_0x31fc05=parseInt(_0x227078[0x1],0xa));
_0x31fc05=this['_getSoundIds'](_0x31fc05);
for(var _0x13cb19=0x0;
_0x13cb19<_0x31fc05['length'];
_0x13cb19++)if(_0x227078=this['_soundById'](_0x31fc05[_0x13cb19])){
var _0x206dfc=_0x227078['_pannerAttr'],_0x206dfc={
'coneInnerAngle':'undefined'!==typeof _0x19076d['coneInnerAngle']?_0x19076d['coneInnerAngle']:_0x206dfc['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x19076d['coneOuterAngle']?_0x19076d['coneOuterAngle']:_0x206dfc['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x19076d['coneOuterGain']?_0x19076d['coneOuterGain']:_0x206dfc['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x19076d['distanceModel']?_0x19076d['distanceModel']:_0x206dfc['distanceModel'],'maxDistance':'undefined'!==typeof _0x19076d['maxDistance']?_0x19076d['maxDistance']:_0x206dfc['maxDistance'],'refDistance':'undefined'!==typeof _0x19076d['refDistance']?_0x19076d['refDistance']:_0x206dfc['refDistance'],'rolloffFactor':'undefined'!==typeof _0x19076d['rolloffFactor']?_0x19076d['rolloffFactor']:_0x206dfc['rolloffFactor'],'panningModel':'undefined'!==typeof _0x19076d['panningModel']?_0x19076d['panningModel']:_0x206dfc['panningModel']
},_0x14e5f7=_0x227078['_panner'];
_0x14e5f7?(_0x14e5f7['coneInnerAngle']=_0x206dfc['coneInnerAngle'],_0x14e5f7['coneOuterAngle']=_0x206dfc['coneOuterAngle'],_0x14e5f7['coneOuterGain']=_0x206dfc['coneOuterGain'],_0x14e5f7['distanceModel']=_0x206dfc['distanceModel'],_0x14e5f7['maxDistance']=_0x206dfc['maxDistance'],_0x14e5f7['refDistance']=_0x206dfc['refDistance'],_0x14e5f7['rolloffFactor']=_0x206dfc['rolloffFactor'],_0x14e5f7['panningModel']=_0x206dfc['panningModel']):(_0x227078['_pos']||(_0x227078['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0xe77807(_0x227078,'spatial'));

}return this;

};
var _0x465548=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x54c59e=this['_parent'];
this['_orientation']=_0x54c59e['_orientation'],this['_stereo']=_0x54c59e['_stereo'],this['_pos']=_0x54c59e['_pos'],this['_pannerAttr']=_0x54c59e['_pannerAttr'],_0x465548['call'](this),this['_stereo']?_0x54c59e['stereo'](this['_stereo']):this['_pos']&&_0x54c59e['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x4b3279=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x107b53=this['_parent'];
return this['_orientation']=_0x107b53['_orientation'],this['_stereo']=_0x107b53['_stereo'],this['_pos']=_0x107b53['_pos'],this['_pannerAttr']=_0x107b53['_pannerAttr'],this['_stereo']?_0x107b53['stereo'](this['_stereo']):this['_pos']?_0x107b53['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x107b53['_refreshBuffer'](this)),_0x4b3279['call'](this);

};
var _0xe77807=function(_0x12b860,_0x5bffad){
'spatial'===(_0x5bffad||'spatial')?(_0x12b860['_panner']=Howler['ctx']['createPanner'](),_0x12b860['_panner']['coneInnerAngle']=_0x12b860['_pannerAttr']['coneInnerAngle'],_0x12b860['_panner']['coneOuterAngle']=_0x12b860['_pannerAttr']['coneOuterAngle'],_0x12b860['_panner']['coneOuterGain']=_0x12b860['_pannerAttr']['coneOuterGain'],_0x12b860['_panner']['distanceModel']=_0x12b860['_pannerAttr']['distanceModel'],_0x12b860['_panner']['maxDistance']=_0x12b860['_pannerAttr']['maxDistance'],_0x12b860['_panner']['refDistance']=_0x12b860['_pannerAttr']['refDistance'],_0x12b860['_panner']['rolloffFactor']=_0x12b860['_pannerAttr']['rolloffFactor'],_0x12b860['_panner']['panningModel']=_0x12b860['_pannerAttr']['panningModel'],'undefined'!==typeof _0x12b860['_panner']['positionX']?(_0x12b860['_panner']['positionX']['setValueAtTime'](_0x12b860['_pos'][0x0],Howler['ctx']['currentTime']),_0x12b860['_panner']['positionY']['setValueAtTime'](_0x12b860['_pos'][0x1],Howler['ctx']['currentTime']),_0x12b860['_panner']['positionZ']['setValueAtTime'](_0x12b860['_pos'][0x2],Howler['ctx']['currentTime'])):_0x12b860['_panner']['setPosition'](_0x12b860['_pos'][0x0],_0x12b860['_pos'][0x1],_0x12b860['_pos'][0x2]),'undefined'!==typeof _0x12b860['_panner']['orientationX']?(_0x12b860['_panner']['orientationX']['setValueAtTime'](_0x12b860['_orientation'][0x0],Howler['ctx']['currentTime']),_0x12b860['_panner']['orientationY']['setValueAtTime'](_0x12b860['_orientation'][0x1],Howler['ctx']['currentTime']),_0x12b860['_panner']['orientationZ']['setValueAtTime'](_0x12b860['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x12b860['_panner']['setOrientation'](_0x12b860['_orientation'][0x0],_0x12b860['_orientation'][0x1],_0x12b860['_orientation'][0x2])):(_0x12b860['_panner']=Howler['ctx']['createStereoPanner'](),_0x12b860['_panner']['pan']['setValueAtTime'](_0x12b860['_stereo'],Howler['ctx']['currentTime'])),_0x12b860['_panner']['connect'](_0x12b860['_node']),_0x12b860['_paused']||_0x12b860['_parent']['pause'](_0x12b860['_id'],!0x0)['play'](_0x12b860['_id'],!0x0);

};

}()),!function(_0x238483,_0x3120f2){
'object'==typeof exports&&'undefined'!=typeof module?_0x3120f2():'function'==typeof define&&define['amd']?define(_0x3120f2):_0x3120f2();

}(0x0,function(){
function _0x9c19f8(_0xd95a16){
var _0x25a8c7=this['constructor'];
return this['then'](function(_0x373268){
return _0x25a8c7['resolve'](_0xd95a16())['then'](function(){
return _0x373268;

});

},function(_0x1b3883){
return _0x25a8c7['resolve'](_0xd95a16())['then'](function(){
return _0x25a8c7['reject'](_0x1b3883);

});

});

}function _0x5d5e21(){

}function _0x1f1287(_0x1c26a6){
if(!(this instanceof _0x1f1287))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x1c26a6)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0xa41f74(_0x1c26a6,this);

}function _0x48b5b3(_0x363473,_0x17c62f){
for(;
0x3===_0x363473['_state'];
)_0x363473=_0x363473['_value'];
0x0!==_0x363473['_state']?(_0x363473['_handled']=!0x0,_0x1f1287['_immediateFn'](function(){
var _0x105ff6=0x1===_0x363473['_state']?_0x17c62f['onFulfilled']:_0x17c62f['onRejected'];
if(null!==_0x105ff6){
var _0x2d57c2;
try{
_0x2d57c2=_0x105ff6(_0x363473['_value']);

}catch(_0x35d87f){
return void _0x2070c5(_0x17c62f['promise'],_0x35d87f);

}_0x29c838(_0x17c62f['promise'],_0x2d57c2);

}else(0x1===_0x363473['_state']?_0x29c838:_0x2070c5)(_0x17c62f['promise'],_0x363473['_value']);

})):_0x363473['_deferreds']['push'](_0x17c62f);

}function _0x29c838(_0x48db29,_0x121756){
try{
if(_0x121756===_0x48db29)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x121756&&('object'==typeof _0x121756||'function'==typeof _0x121756)){
var _0x382f00=_0x121756['then'];
if(_0x121756 instanceof _0x1f1287)return _0x48db29['_state']=0x3,_0x48db29['_value']=_0x121756,void _0x51ae96(_0x48db29);
if('function'==typeof _0x382f00)return void _0xa41f74(function(){
_0x382f00['apply'](_0x121756,arguments);

},_0x48db29);

}_0x48db29['_state']=0x1,_0x48db29['_value']=_0x121756,_0x51ae96(_0x48db29);

}catch(_0x2c0b6c){
_0x2070c5(_0x48db29,_0x2c0b6c);

}
}function _0x2070c5(_0x50d857,_0xd0633e){
_0x50d857['_state']=0x2,_0x50d857['_value']=_0xd0633e,_0x51ae96(_0x50d857);

}function _0x51ae96(_0x46f339){
0x2===_0x46f339['_state']&&0x0===_0x46f339['_deferreds']['length']&&_0x1f1287['_immediateFn'](function(){
_0x46f339['_handled']||_0x1f1287['_unhandledRejectionFn'](_0x46f339['_value']);

});
for(var _0x3312c3=0x0,_0x4cc90c=_0x46f339['_deferreds']['length'];
_0x4cc90c>_0x3312c3;
_0x3312c3++)_0x48b5b3(_0x46f339,_0x46f339['_deferreds'][_0x3312c3]);
_0x46f339['_deferreds']=null;

}function _0xa41f74(_0x307847,_0x17eb9d){
var _0x240a0c=!0x1;
try{
_0x307847(function(_0x1e9800){
_0x240a0c||(_0x240a0c=!0x0,_0x29c838(_0x17eb9d,_0x1e9800));

},function(_0x52354d){
_0x240a0c||(_0x240a0c=!0x0,_0x2070c5(_0x17eb9d,_0x52354d));

});

}catch(_0x4394d4){
_0x240a0c||(_0x240a0c=!0x0,_0x2070c5(_0x17eb9d,_0x4394d4));

}
}var _0x3870b0=setTimeout;
_0x1f1287['prototype']['catch']=function(_0x362984){
return this['then'](null,_0x362984);

},_0x1f1287['prototype']['then']=function(_0x2ca7c7,_0x147591){
var _0x3c7c61=new this['constructor'](_0x5d5e21);
return _0x48b5b3(this,new function(_0x53102b,_0x7cea80,_0x3c388d){
this['onFulfilled']='function'==typeof _0x53102b?_0x53102b:null,this['onRejected']='function'==typeof _0x7cea80?_0x7cea80:null,this['promise']=_0x3c388d;

}(_0x2ca7c7,_0x147591,_0x3c7c61)),_0x3c7c61;

},_0x1f1287['prototype']['finally']=_0x9c19f8,_0x1f1287['all']=function(_0x4480da){
return new _0x1f1287(function(_0x6fdd19,_0x4dc433){
function _0x2bd1be(_0x1eea8f,_0x1e6a66){
try{
if(_0x1e6a66&&('object'==typeof _0x1e6a66||'function'==typeof _0x1e6a66)){
var _0x197cc3=_0x1e6a66['then'];
if('function'==typeof _0x197cc3)return void _0x197cc3['call'](_0x1e6a66,function(_0x1d5450){
_0x2bd1be(_0x1eea8f,_0x1d5450);

},_0x4dc433);

}_0x12d1c5[_0x1eea8f]=_0x1e6a66,0x0==--_0x10b11d&&_0x6fdd19(_0x12d1c5);

}catch(_0x465dd0){
_0x4dc433(_0x465dd0);

}
}if(!_0x4480da||'undefined'==typeof _0x4480da['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x12d1c5=Array['prototype']['slice']['call'](_0x4480da);
if(0x0===_0x12d1c5['length'])return _0x6fdd19([]);
for(var _0x10b11d=_0x12d1c5['length'],_0x1a0880=0x0;
_0x12d1c5['length']>_0x1a0880;
_0x1a0880++)_0x2bd1be(_0x1a0880,_0x12d1c5[_0x1a0880]);

});

},_0x1f1287['resolve']=function(_0x40ab89){
return _0x40ab89&&'object'==typeof _0x40ab89&&_0x40ab89['constructor']===_0x1f1287?_0x40ab89:new _0x1f1287(function(_0x2ec8e5){
_0x2ec8e5(_0x40ab89);

});

},_0x1f1287['reject']=function(_0x3c3b76){
return new _0x1f1287(function(_0x1e4707,_0x4104ba){
_0x4104ba(_0x3c3b76);

});

},_0x1f1287['race']=function(_0x34afb9){
return new _0x1f1287(function(_0x208fb6,_0x446d99){
for(var _0x2267c1=0x0,_0x59072b=_0x34afb9['length'];
_0x59072b>_0x2267c1;
_0x2267c1++)_0x34afb9[_0x2267c1]['then'](_0x208fb6,_0x446d99);

});

},_0x1f1287['_immediateFn']='function'==typeof setImmediate&&function(_0x12df75){
setImmediate(_0x12df75);

}||function(_0x52c4c8){
_0x3870b0(_0x52c4c8,0x0);

},_0x1f1287['_unhandledRejectionFn']=function(_0x4d778e){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x4d778e);

};
var _0x56bebf=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x56bebf?_0x56bebf['Promise']['prototype']['finally']||(_0x56bebf['Promise']['prototype']['finally']=_0x9c19f8):_0x56bebf['Promise']=_0x1f1287;

}),(function(){
function _0x39db5a(_0x5c465b,_0x417578){
document['addEventListener']?_0x5c465b['addEventListener']('scroll',_0x417578,!0x1):_0x5c465b['attachEvent']('scroll',_0x417578);

}function _0x394a12(_0xa5272d){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0xa5272d)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x14c351(_0x39007b,_0x2f09d7){
_0x39007b['a']['style']['cssText']='max-width:none;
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
font:'+_0x2f09d7+';
';

}function _0x1c756b(_0x430fc4){
var _0x46a44d=_0x430fc4['a']['offsetWidth'],_0x302083=_0x46a44d+0x64;
return _0x430fc4['f']['style']['width']=_0x302083+'px',_0x430fc4['c']['scrollLeft']=_0x302083,_0x430fc4['b']['scrollLeft']=_0x430fc4['b']['scrollWidth']+0x64,_0x430fc4['g']!==_0x46a44d?(_0x430fc4['g']=_0x46a44d,!0x0):!0x1;

}function _0xe7842f(_0x26565a,_0x12893e){
function _0x2f899e(){
var _0x22cd7f=_0x3ac7c7;
_0x1c756b(_0x22cd7f)&&_0x22cd7f['a']['parentNode']&&_0x12893e(_0x22cd7f['g']);

}var _0x3ac7c7=_0x26565a;
_0x39db5a(_0x26565a['b'],_0x2f899e),_0x39db5a(_0x26565a['c'],_0x2f899e),_0x1c756b(_0x26565a);

}function _0x4af53a(_0xb369fc,_0x1f6860){
var _0x35ca00=_0x1f6860||{

};
this['family']=_0xb369fc,this['style']=_0x35ca00['style']||'normal',this['weight']=_0x35ca00['weight']||'normal',this['stretch']=_0x35ca00['stretch']||'normal';

}function _0x2c9046(){
return null===_0x2fc12c&&(_0x2fc12c=!!document['fonts']),_0x2fc12c;

}function _0x5e3b78(){
if(null===_0x103839){
var _0x3c362e=document['createElement']('div');
try{
_0x3c362e['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0xb90a02){

}_0x103839=''!==_0x3c362e['style']['font'];

}return _0x103839;

}function _0x152b61(_0x421046,_0x20436b){
return[_0x421046['style'],_0x421046['weight'],_0x5e3b78()?_0x421046['stretch']:'','100px',_0x20436b]['join']('\x20');

}var _0xf7746e=null,_0x1ea45f=null,_0x103839=null,_0x2fc12c=null;
_0x4af53a['prototype']['load']=function(_0x14074a,_0x12768b){
var _0x1980c2=this,_0x202a9d=_0x14074a||'BESbswy',_0x2ce825=0x0,_0x31dd10=_0x12768b||0xbb8,_0x1f7f67=new Date()['getTime']();
return new Promise(function(_0x4e7d0a,_0x565b1a){
var _0x1eaaad;
if(_0x1eaaad=_0x2c9046())null===_0x1ea45f&&(_0x2c9046()&&/Apple/['test'](window['navigator']['vendor'])?(_0x1eaaad=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x1ea45f=!!_0x1eaaad&&0x25b>parseInt(_0x1eaaad[0x1],0xa)):_0x1ea45f=!0x1),_0x1eaaad=!_0x1ea45f;
if(_0x1eaaad){
_0x1eaaad=new Promise(function(_0x491cde,_0x285364){
function _0x5eb0e3(){
new Date()['getTime']()-_0x1f7f67>=_0x31dd10?_0x285364(Error(''+_0x31dd10+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x152b61(_0x1980c2,'\x22'+_0x1980c2['family']+'\x22'),_0x202a9d)['then'](function(_0x45a0f9){
0x1<=_0x45a0f9['length']?_0x491cde():setTimeout(_0x5eb0e3,0x19);

},_0x285364);

}_0x5eb0e3();

});
var _0x306403=new Promise(function(_0x45225f,_0x157dc0){
_0x2ce825=setTimeout(function(){
_0x157dc0(Error(''+_0x31dd10+'ms\x20timeout\x20exceeded'));

},_0x31dd10);

});
Promise['race']([_0x306403,_0x1eaaad])['then'](function(){
clearTimeout(_0x2ce825),_0x4e7d0a(_0x1980c2);

},_0x565b1a);

}else{
var _0x2d0026=function(){
function _0x345b21(){
var _0x5a4e43;
if(_0x5a4e43=-0x1!=_0x49b960&&-0x1!=_0x4f8a20||-0x1!=_0x49b960&&-0x1!=_0x40cf21||-0x1!=_0x4f8a20&&-0x1!=_0x40cf21)(_0x5a4e43=_0x49b960!=_0x4f8a20&&_0x49b960!=_0x40cf21&&_0x4f8a20!=_0x40cf21)||(null===_0xf7746e&&(_0x5a4e43=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0xf7746e=!!_0x5a4e43&&(0x218>parseInt(_0x5a4e43[0x1],0xa)||0x218===parseInt(_0x5a4e43[0x1],0xa)&&0xb>=parseInt(_0x5a4e43[0x2],0xa))),_0x5a4e43=_0xf7746e&&(_0x49b960==_0x2ce0f2&&_0x4f8a20==_0x2ce0f2&&_0x40cf21==_0x2ce0f2||_0x49b960==_0x4e670a&&_0x4f8a20==_0x4e670a&&_0x40cf21==_0x4e670a||_0x49b960==_0x11241d&&_0x4f8a20==_0x11241d&&_0x40cf21==_0x11241d)),_0x5a4e43=!_0x5a4e43;
_0x5a4e43&&(_0x527cb5['parentNode']&&_0x527cb5['parentNode']['removeChild'](_0x527cb5),clearTimeout(_0x2ce825),_0x4e7d0a(_0x1980c2));

}function _0x5d668b(){
if(new Date()['getTime']()-_0x1f7f67>=_0x31dd10)_0x527cb5['parentNode']&&_0x527cb5['parentNode']['removeChild'](_0x527cb5),_0x565b1a(Error(''+_0x31dd10+'ms\x20timeout\x20exceeded'));
else{
var _0x267c6e=document['hidden'];
if(!0x0===_0x267c6e||void 0x0===_0x267c6e)_0x49b960=_0x6c9690['a']['offsetWidth'],_0x4f8a20=_0x25f3da['a']['offsetWidth'],_0x40cf21=_0x4407be['a']['offsetWidth'],_0x345b21();
_0x2ce825=setTimeout(_0x5d668b,0x32);

}
}var _0x6c9690=new _0x394a12(_0x202a9d),_0x25f3da=new _0x394a12(_0x202a9d),_0x4407be=new _0x394a12(_0x202a9d),_0x49b960=-0x1,_0x4f8a20=-0x1,_0x40cf21=-0x1,_0x2ce0f2=-0x1,_0x4e670a=-0x1,_0x11241d=-0x1,_0x527cb5=document['createElement']('div');
_0x527cb5['dir']='ltr',_0x14c351(_0x6c9690,_0x152b61(_0x1980c2,'sans-serif')),_0x14c351(_0x25f3da,_0x152b61(_0x1980c2,'serif')),_0x14c351(_0x4407be,_0x152b61(_0x1980c2,'monospace')),_0x527cb5['appendChild'](_0x6c9690['a']),_0x527cb5['appendChild'](_0x25f3da['a']),_0x527cb5['appendChild'](_0x4407be['a']),document['body']['appendChild'](_0x527cb5),_0x2ce0f2=_0x6c9690['a']['offsetWidth'],_0x4e670a=_0x25f3da['a']['offsetWidth'],_0x11241d=_0x4407be['a']['offsetWidth'],_0x5d668b(),_0xe7842f(_0x6c9690,function(_0x7bdd75){
_0x49b960=_0x7bdd75,_0x345b21();

}),_0x14c351(_0x6c9690,_0x152b61(_0x1980c2,'\x22'+_0x1980c2['family']+'\x22,sans-serif')),_0xe7842f(_0x25f3da,function(_0x1a2618){
_0x4f8a20=_0x1a2618,_0x345b21();

}),_0x14c351(_0x25f3da,_0x152b61(_0x1980c2,'\x22'+_0x1980c2['family']+'\x22,serif')),_0xe7842f(_0x4407be,function(_0x3c57ed){
_0x40cf21=_0x3c57ed,_0x345b21();

}),_0x14c351(_0x4407be,_0x152b61(_0x1980c2,'\x22'+_0x1980c2['family']+'\x22,monospace'));

};
document['body']?_0x2d0026():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x42f3b3(){
document['removeEventListener']('DOMContentLoaded',_0x42f3b3),_0x2d0026();

}):document['attachEvent']('onreadystatechange',function _0x13c86a(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x13c86a),_0x2d0026();

});

}
});

},'object'===typeof module?module['exports']=_0x4af53a:(window['FontFaceObserver']=_0x4af53a,window['FontFaceObserver']['prototype']['load']=_0x4af53a['prototype']['load']);

}()),function(_0x17f624){
Number['prototype']['map']=function(_0x5906be,_0x49987d,_0x3b539a,_0x212e86){
return _0x3b539a+(_0x212e86-_0x3b539a)*((this-_0x5906be)/(_0x49987d-_0x5906be));

},Number['prototype']['limit']=function(_0x48772f,_0x257354){
return Math['min'](_0x257354,Math['max'](_0x48772f,this));

},Number['prototype']['round']=function(_0x1473d9){
return _0x1473d9=Math['pow'](0xa,_0x1473d9||0x0),Math['round'](this*_0x1473d9)/_0x1473d9;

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

},Array['prototype']['erase']=function(_0x59c284){
for(var _0x362387=this['length'];
_0x362387--;
)this[_0x362387]===_0x59c284&&this['splice'](_0x362387,0x1);
return this;

},Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

},Function['prototype']['bind']=Function['prototype']['bind']||function(_0xa0ab50){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x4410d3=Array['prototype']['slice']['call'](arguments,0x1),_0x424a12=this,_0x1317c3=function(){

},_0x54544b=function(){
return _0x424a12['apply'](this instanceof _0x1317c3&&_0xa0ab50?this:_0xa0ab50,_0x4410d3['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x1317c3['prototype']=this['prototype'],_0x54544b['prototype']=new _0x1317c3(),_0x54544b;

},_0x17f624['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x17f624,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x17f624['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x4d5553){
return'#'==_0x4d5553['charAt'](0x0)?document['getElementById'](_0x4d5553['substr'](0x1)):document['getElementsByTagName'](_0x4d5553);

},'$new':function(_0x218d38){
return document['createElement'](_0x218d38);

},'copy':function(_0x28dc11){
if(!_0x28dc11||'object'!=typeof _0x28dc11||_0x28dc11 instanceof HTMLElement||_0x28dc11 instanceof ig['Class'])return _0x28dc11;
if(_0x28dc11 instanceof Array){
for(var _0x4bb0a9=[],_0x2cfa12=0x0,_0x5e2e34=_0x28dc11['length'];
_0x2cfa12<_0x5e2e34;
_0x2cfa12++)_0x4bb0a9[_0x2cfa12]=ig['copy'](_0x28dc11[_0x2cfa12]);

}else{
for(_0x2cfa12 in(_0x4bb0a9={

},_0x28dc11))_0x4bb0a9[_0x2cfa12]=ig['copy'](_0x28dc11[_0x2cfa12]);

}return _0x4bb0a9;

},'merge':function(_0x347942,_0x2f051a){
for(var _0x4c271a in _0x2f051a){
var _0x5a2e61=_0x2f051a[_0x4c271a];
if('object'!=typeof _0x5a2e61||_0x5a2e61 instanceof HTMLElement||_0x5a2e61 instanceof ig['Class']||null===_0x5a2e61)_0x347942[_0x4c271a]=_0x5a2e61;
else{
if(!_0x347942[_0x4c271a]||'object'!=typeof _0x347942[_0x4c271a])_0x347942[_0x4c271a]=_0x5a2e61 instanceof Array?[]:{

};
ig['merge'](_0x347942[_0x4c271a],_0x5a2e61);

}
}return _0x347942;

},'ksort':function(_0x48d1e1){
if(!_0x48d1e1||'object'!=typeof _0x48d1e1)return[];
var _0x1e9dcf=[],_0x3142c2=[],_0x695b28;
for(_0x695b28 in _0x48d1e1)_0x1e9dcf['push'](_0x695b28);
_0x1e9dcf['sort']();
for(_0x695b28=0x0;
_0x695b28<_0x1e9dcf['length'];
_0x695b28++)_0x3142c2['push'](_0x48d1e1[_0x1e9dcf[_0x695b28]]);
return _0x3142c2;

},'setVendorAttribute':function(_0x1541a1,_0x103608,_0x17b04f){
var _0x31c1ad=_0x103608['charAt'](0x0)['toUpperCase']()+_0x103608['substr'](0x1);
_0x1541a1[_0x103608]='undefined'!==typeof _0x1541a1['imageSmoothingEnabled']?_0x1541a1['ms'+_0x31c1ad]=_0x1541a1['moz'+_0x31c1ad]=_0x1541a1['o'+_0x31c1ad]=_0x17b04f:_0x1541a1['ms'+_0x31c1ad]=_0x1541a1['moz'+_0x31c1ad]=_0x1541a1['webkit'+_0x31c1ad]=_0x1541a1['o'+_0x31c1ad]=_0x17b04f;

},'getVendorAttribute':function(_0x46f681,_0x5cb8f3){
var _0x2f4dd0=_0x5cb8f3['charAt'](0x0)['toUpperCase']()+_0x5cb8f3['substr'](0x1);
return'undefined'!==typeof _0x46f681['imageSmoothingEnabled']?_0x46f681[_0x5cb8f3]||_0x46f681['ms'+_0x2f4dd0]||_0x46f681['moz'+_0x2f4dd0]||_0x46f681['o'+_0x2f4dd0]:_0x46f681[_0x5cb8f3]||_0x46f681['ms'+_0x2f4dd0]||_0x46f681['moz'+_0x2f4dd0]||_0x46f681['webkit'+_0x2f4dd0]||_0x46f681['o'+_0x2f4dd0];

},'normalizeVendorAttribute':function(_0x48a917,_0x1910cc){
var _0x45395e=ig['getVendorAttribute'](_0x48a917,_0x1910cc);
!_0x48a917[_0x1910cc]&&_0x45395e&&(_0x48a917[_0x1910cc]=_0x45395e);

},'getImagePixels':function(_0x354986,_0x47d20c,_0x386585,_0x605148,_0x18946b){
var _0x53a33d=ig['$new']('canvas');
_0x53a33d['width']=_0x354986['width'],_0x53a33d['height']=_0x354986['height'];
var _0x425ab9=_0x53a33d['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x53a33d,_0x425ab9);
var _0x178e55=ig['getVendorAttribute'](_0x425ab9,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x425ab9,'getImageDataHD');
var _0x5e940d=_0x354986['width']/_0x178e55,_0x5c5b44=_0x354986['height']/_0x178e55;
return _0x53a33d['width']=Math['ceil'](_0x5e940d),_0x53a33d['height']=Math['ceil'](_0x5c5b44),_0x425ab9['drawImage'](_0x354986,0x0,0x0,_0x5e940d,_0x5c5b44),0x1===_0x178e55?_0x425ab9['getImageData'](_0x47d20c,_0x386585,_0x605148,_0x18946b):_0x425ab9['getImageDataHD'](_0x47d20c,_0x386585,_0x605148,_0x18946b);

},'module':function(_0x41dd0e){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x41dd0e]&&ig['modules'][_0x41dd0e]['body'])throw'Module\x20\x27'+_0x41dd0e+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x41dd0e,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x41dd0e]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x388d86){
ig['_current']['body']=_0x388d86,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x42020b){
ig['resources']['push'](_0x42020b);

},'setNocache':function(_0x1cafed){
ig['nocache']=_0x1cafed?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x133b34,_0x3e72b4){
ig['modules'][_0x133b34]={
'name':_0x133b34,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x73516a=ig['prefix']+ig['lib']+_0x133b34['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x2e6c74=ig['$new']('script');
_0x2e6c74['type']='text/javascript',_0x2e6c74['src']=_0x73516a,_0x2e6c74['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x2e6c74['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x133b34+'\x20at\x20'+_0x73516a+'\x20required\x20from\x20'+_0x3e72b4;

},ig['$']('head')[0x0]['appendChild'](_0x2e6c74);

},'_execModules':function(){
for(var _0x533da5=!0x1,_0x30d380=0x0;
_0x30d380<ig['_loadQueue']['length'];
_0x30d380++){
for(var _0x35da40=ig['_loadQueue'][_0x30d380],_0x2982b7=!0x0,_0x2838a9=0x0;
_0x2838a9<_0x35da40['requires']['length'];
_0x2838a9++){
var _0x32c089=_0x35da40['requires'][_0x2838a9];
ig['modules'][_0x32c089]?ig['modules'][_0x32c089]['loaded']||(_0x2982b7=!0x1):(_0x2982b7=!0x1,ig['_loadScript'](_0x32c089,_0x35da40['name']));

}_0x2982b7&&_0x35da40['body']&&(ig['_loadQueue']['splice'](_0x30d380,0x1),_0x35da40['loaded']=!0x0,_0x35da40['body'](),_0x533da5=!0x0,_0x30d380--);

}if(_0x533da5)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x533da5=[];
for(_0x30d380=0x0;
_0x30d380<ig['_loadQueue']['length'];
_0x30d380++){
_0x2982b7=[],_0x32c089=ig['_loadQueue'][_0x30d380]['requires'];
for(_0x2838a9=0x0;
_0x2838a9<_0x32c089['length'];
_0x2838a9++)_0x35da40=ig['modules'][_0x32c089[_0x2838a9]],(!_0x35da40||!_0x35da40['loaded'])&&_0x2982b7['push'](_0x32c089[_0x2838a9]);
_0x533da5['push'](ig['_loadQueue'][_0x30d380]['name']+'\x20(requires:\x20'+_0x2982b7['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x533da5['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x17f624['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x17f624['innerWidth'],'height':_0x17f624['innerHeight']
},ig['ua']['screen']={
'width':_0x17f624['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x17f624['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x17f624||_0x17f624['navigator']['msMaxTouchPoints'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x17f624['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x17f624,'requestAnimationFrame');
if(_0x17f624['requestAnimationFrame']){
var _0xaf32e3=0x1,_0x39b168={

};
_0x17f624['ig']['setAnimation']=function(_0x4c7494){
var _0x3dc758=_0xaf32e3++;
_0x39b168[_0x3dc758]=!0x0;
var _0x335066=function(){
_0x39b168[_0x3dc758]&&(_0x17f624['requestAnimationFrame'](_0x335066),_0x4c7494());

};
return _0x17f624['requestAnimationFrame'](_0x335066),_0x3dc758;

},_0x17f624['ig']['clearAnimation']=function(_0x7fe77){
delete _0x39b168[_0x7fe77];

};

}else _0x17f624['ig']['setAnimation']=function(_0x56c306){
return _0x17f624['setInterval'](_0x56c306,0x3e8/0x3c);

},_0x17f624['ig']['clearAnimation']=function(_0xa78907){
_0x17f624['clearInterval'](_0xa78907);

};
var _0x4575c1=!0x1,_0x1315e2=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x164c0d=0x0;
_0x17f624['ig']['Class']=function(){

};
var _0x48bb78=function(_0x122a20){
var _0x722f66=this['prototype'],_0x192ac8={

},_0x334e8b;
for(_0x334e8b in _0x122a20)'function'==typeof _0x122a20[_0x334e8b]&&'function'==typeof _0x722f66[_0x334e8b]&&_0x1315e2['test'](_0x122a20[_0x334e8b])?(_0x192ac8[_0x334e8b]=_0x722f66[_0x334e8b],_0x722f66[_0x334e8b]=function(_0x10074c,_0x303b3d){
return function(){
var _0x69d3f5=this['parent'];
this['parent']=_0x192ac8[_0x10074c];
var _0xc9d3d1=_0x303b3d['apply'](this,arguments);
return this['parent']=_0x69d3f5,_0xc9d3d1;

};

}(_0x334e8b,_0x122a20[_0x334e8b])):_0x722f66[_0x334e8b]=_0x122a20[_0x334e8b];

};
_0x17f624['ig']['Class']['extend']=function(_0x33f43d){
function _0x515f19(){
if(!_0x4575c1){
if(this['staticInstantiate']){
var _0x31f2a9=this['staticInstantiate']['apply'](this,arguments);
if(_0x31f2a9)return _0x31f2a9;

}for(var _0x346978 in this)'object'==typeof this[_0x346978]&&(this[_0x346978]=ig['copy'](this[_0x346978]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x987419=this['prototype'];
_0x4575c1=!0x0;
var _0xfc8dd5=new this();
_0x4575c1=!0x1;
for(var _0x5ef195 in _0x33f43d)_0xfc8dd5[_0x5ef195]='function'==typeof _0x33f43d[_0x5ef195]&&'function'==typeof _0x987419[_0x5ef195]&&_0x1315e2['test'](_0x33f43d[_0x5ef195])?function(_0x4e19d0,_0x5da462){
return function(){
var _0x4713b2=this['parent'];
this['parent']=_0x987419[_0x4e19d0];
var _0x58ae6c=_0x5da462['apply'](this,arguments);
return this['parent']=_0x4713b2,_0x58ae6c;

};

}(_0x5ef195,_0x33f43d[_0x5ef195]):_0x33f43d[_0x5ef195];
return _0x515f19['prototype']=_0xfc8dd5,_0x515f19['prototype']['constructor']=_0x515f19,_0x515f19['extend']=_0x17f624['ig']['Class']['extend'],_0x515f19['inject']=_0x48bb78,_0x515f19['classId']=_0xfc8dd5['classId']=++_0x164c0d,_0x515f19;

},_0x17f624['ImpactMixin']&&ig['merge'](ig,_0x17f624['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x49a219){
return ig['Image']['cache'][_0x49a219]||null;

},'init':function(_0xe79646){
this['path']=_0xe79646,this['load']();

},'load':function(_0x42b7b1){
this['loaded']?_0x42b7b1&&_0x42b7b1(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x42b7b1||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x2c68a7){
var _0xac9e25=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0xf89658=this['width']*_0x2c68a7,_0x258bf4=this['height']*_0x2c68a7,_0x180169=ig['$new']('canvas');
_0x180169['width']=_0xf89658,_0x180169['height']=_0x258bf4;
for(var _0x36da11=_0x180169['getContext']('2d'),_0x4c143d=_0x36da11['getImageData'](0x0,0x0,_0xf89658,_0x258bf4),_0x430f2e=0x0;
_0x430f2e<_0x258bf4;
_0x430f2e++)for(var _0x35424d=0x0;
_0x35424d<_0xf89658;
_0x35424d++){
var _0x19b4c=0x4*(Math['floor'](_0x430f2e/_0x2c68a7)*this['width']+Math['floor'](_0x35424d/_0x2c68a7)),_0x1135dd=0x4*(_0x430f2e*_0xf89658+_0x35424d);
_0x4c143d['data'][_0x1135dd]=_0xac9e25['data'][_0x19b4c],_0x4c143d['data'][_0x1135dd+0x1]=_0xac9e25['data'][_0x19b4c+0x1],_0x4c143d['data'][_0x1135dd+0x2]=_0xac9e25['data'][_0x19b4c+0x2],_0x4c143d['data'][_0x1135dd+0x3]=_0xac9e25['data'][_0x19b4c+0x3];

}_0x36da11['putImageData'](_0x4c143d,0x0,0x0),this['data']=_0x180169;

},'draw':function(_0x5aac6e,_0x4784bf,_0xa917b3,_0x38ee6d,_0x157898,_0x45329e){
if(this['loaded']){
var _0x1cb2a5=ig['system']['scale'];
_0x157898=(_0x157898?_0x157898:this['width'])*_0x1cb2a5,_0x45329e=(_0x45329e?_0x45329e:this['height'])*_0x1cb2a5,ig['system']['context']['drawImage'](this['data'],_0xa917b3?_0xa917b3*_0x1cb2a5:0x0,_0x38ee6d?_0x38ee6d*_0x1cb2a5:0x0,_0x157898,_0x45329e,ig['system']['getDrawPos'](_0x5aac6e),ig['system']['getDrawPos'](_0x4784bf),_0x157898,_0x45329e),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x4ab5df,_0x594831,_0x3d9d76,_0x57de45,_0x5bf05f,_0x1f6c15,_0x3c6af9){
_0x5bf05f=_0x5bf05f?_0x5bf05f:_0x57de45;
if(this['loaded']&&!(_0x57de45>this['width']||_0x5bf05f>this['height'])){
var _0xd4e79e=ig['system']['scale'],_0x2087e7=Math['floor'](_0x57de45*_0xd4e79e),_0x16f1d6=Math['floor'](_0x5bf05f*_0xd4e79e),_0x574cad=_0x1f6c15?-0x1:0x1,_0x45997e=_0x3c6af9?-0x1:0x1;
if(_0x1f6c15||_0x3c6af9)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x574cad,_0x45997e);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x3d9d76*_0x57de45)%this['width']*_0xd4e79e,Math['floor'](_0x3d9d76*_0x57de45/this['width'])*_0x5bf05f*_0xd4e79e,_0x2087e7,_0x16f1d6,ig['system']['getDrawPos'](_0x4ab5df)*_0x574cad-(_0x1f6c15?_0x2087e7:0x0),ig['system']['getDrawPos'](_0x594831)*_0x45997e-(_0x3c6af9?_0x16f1d6:0x0),_0x2087e7,_0x16f1d6),(_0x1f6c15||_0x3c6af9)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x4e25ec in ig['Image']['cache'])ig['Image']['cache'][_0x4e25ec]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x3eecc7){
this['_loadMetrics'](this['data']),this['parent'](_0x3eecc7);

},'widthForString':function(_0x34dd54){
if(-0x1!==_0x34dd54['indexOf']('\x0a')){
_0x34dd54=_0x34dd54['split']('\x0a');
for(var _0x11f0c6=0x0,_0x114dcd=0x0;
_0x114dcd<_0x34dd54['length'];
_0x114dcd++)_0x11f0c6=Math['max'](_0x11f0c6,this['_widthForLine'](_0x34dd54[_0x114dcd]));
return _0x11f0c6;

}return this['_widthForLine'](_0x34dd54);

},'_widthForLine':function(_0x2c9752){
for(var _0x481777=0x0,_0x34defc=0x0;
_0x34defc<_0x2c9752['length'];
_0x34defc++)_0x481777+=this['widthMap'][_0x2c9752['charCodeAt'](_0x34defc)-this['firstChar']]+this['letterSpacing'];
return _0x481777;

},'heightForString':function(_0x5766d4){
return _0x5766d4['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x5434b0,_0x321ee3,_0xe240f5,_0x3091e4){
'string'!=typeof _0x5434b0&&(_0x5434b0=_0x5434b0['toString']());
if(-0x1!==_0x5434b0['indexOf']('\x0a')){
_0x5434b0=_0x5434b0['split']('\x0a');
for(var _0x3a120d=this['height']+this['lineSpacing'],_0x39327d=0x0;
_0x39327d<_0x5434b0['length'];
_0x39327d++)this['draw'](_0x5434b0[_0x39327d],_0x321ee3,_0xe240f5+_0x39327d*_0x3a120d,_0x3091e4);

}else{
if(_0x3091e4==ig['Font']['ALIGN']['RIGHT']||_0x3091e4==ig['Font']['ALIGN']['CENTER'])_0x39327d=this['_widthForLine'](_0x5434b0),_0x321ee3-=_0x3091e4==ig['Font']['ALIGN']['CENTER']?_0x39327d/0x2:_0x39327d;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x39327d=0x0;
_0x39327d<_0x5434b0['length'];
_0x39327d++)_0x3091e4=_0x5434b0['charCodeAt'](_0x39327d),_0x321ee3+=this['_drawChar'](_0x3091e4-this['firstChar'],_0x321ee3,_0xe240f5);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x5434b0['length'];

}
},'_drawChar':function(_0x4e8813,_0x384836,_0x12519d){
if(!this['loaded']||0x0>_0x4e8813||_0x4e8813>=this['indices']['length'])return 0x0;
var _0x4beeae=ig['system']['scale'],_0x13f0af=this['widthMap'][_0x4e8813]*_0x4beeae,_0x194b13=(this['height']-0x2)*_0x4beeae;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x4e8813]*_0x4beeae,0x0,_0x13f0af,_0x194b13,ig['system']['getDrawPos'](_0x384836),ig['system']['getDrawPos'](_0x12519d),_0x13f0af,_0x194b13),this['widthMap'][_0x4e8813]+this['letterSpacing'];

},'_loadMetrics':function(_0x5e0d50){
this['height']=_0x5e0d50['height']-0x1,this['widthMap']=[],this['indices']=[];
for(var _0x4ac407=ig['getImagePixels'](_0x5e0d50,0x0,_0x5e0d50['height']-0x1,_0x5e0d50['width'],0x1),_0x264c55=0x0,_0x9fbb7=0x0,_0x41dc1d=0x0;
_0x41dc1d<_0x5e0d50['width'];
_0x41dc1d++){
var _0x249e89=0x4*_0x41dc1d+0x3;
0x7f<_0x4ac407['data'][_0x249e89]?_0x9fbb7++:0x80>_0x4ac407['data'][_0x249e89]&&_0x9fbb7&&(this['widthMap']['push'](_0x9fbb7),this['indices']['push'](_0x41dc1d-_0x9fbb7),_0x264c55++,_0x9fbb7=0x0);

}this['widthMap']['push'](_0x9fbb7),this['indices']['push'](_0x41dc1d-_0x9fbb7);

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
for(var _0x585a34=new Audio(),_0xea9dd2=0x0;
_0xea9dd2<ig['Sound']['use']['length'];
_0xea9dd2++){
var _0x3d17d3=ig['Sound']['use'][_0xea9dd2];
if(_0x585a34['canPlayType'](_0x3d17d3['mime'])){
this['format']=_0x3d17d3;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x51e89e,_0x46f64a,_0x1f7e0a){
var _0x501eeb=ig['prefix']+_0x51e89e['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x51e89e]){
if(_0x46f64a&&this['clips'][_0x51e89e]['length']<ig['Sound']['channels'])for(_0x46f64a=this['clips'][_0x51e89e]['length'];
_0x46f64a<ig['Sound']['channels'];
_0x46f64a++){
var _0x45fb28=new Audio(_0x501eeb);
_0x45fb28['load'](),this['clips'][_0x51e89e]['push'](_0x45fb28);

}return this['clips'][_0x51e89e][0x0];

}var _0xd539e2=new Audio(_0x501eeb);
_0x1f7e0a&&(_0xd539e2['addEventListener']('canplaythrough',function _0x26336b(_0x2bfeea){
_0xd539e2['removeEventListener']('canplaythrough',_0x26336b,!0x1),_0x1f7e0a(_0x51e89e,!0x0,_0x2bfeea);

},!0x1),_0xd539e2['addEventListener']('error',function(_0x5d1817){
_0x1f7e0a(_0x51e89e,!0x1,_0x5d1817);

},!0x1)),_0xd539e2['preload']='auto',_0xd539e2['load'](),this['clips'][_0x51e89e]=[_0xd539e2];
if(_0x46f64a){
for(_0x46f64a=0x1;
_0x46f64a<ig['Sound']['channels'];
_0x46f64a++)_0x45fb28=new Audio(_0x501eeb),_0x45fb28['load'](),this['clips'][_0x51e89e]['push'](_0x45fb28);

}return _0xd539e2;

},'get':function(_0x4305af){
_0x4305af=this['clips'][_0x4305af];
for(var _0x4c3a66=0x0,_0x1cef79;
_0x1cef79=_0x4305af[_0x4c3a66++];
)if(_0x1cef79['paused']||_0x1cef79['ended'])return _0x1cef79['ended']&&(_0x1cef79['currentTime']=0x0),_0x1cef79;
return _0x4305af[0x0]['pause'](),_0x4305af[0x0]['currentTime']=0x0,_0x4305af[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty']?(Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
})):this['__defineGetter__']&&(this['__defineGetter__']('volume',this['getVolume']['bind'](this)),this['__defineSetter__']('volume',this['setVolume']['bind'](this)),this['__defineGetter__']('loop',this['getLooping']['bind'](this)),this['__defineSetter__']('loop',this['setLooping']['bind'](this)));

},'add':function(_0x199614,_0x122ff){
if(ig['Sound']['enabled']){
var _0x1e04ff=ig['soundManager']['load'](_0x199614 instanceof ig['Sound']?_0x199614['path']:_0x199614,!0x1);
_0x1e04ff['loop']=this['_loop'],_0x1e04ff['volume']=this['_volume'],_0x1e04ff['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x1e04ff),_0x122ff&&(this['namedTracks'][_0x122ff]=_0x1e04ff),this['currentTrack']||(this['currentTrack']=_0x1e04ff);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x425438){
if(_0x425438&&this['namedTracks'][_0x425438])_0x425438=this['namedTracks'][_0x425438],_0x425438!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x425438);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x154404){
this['_loop']=_0x154404;
for(var _0x42b486 in this['tracks'])this['tracks'][_0x42b486]['loop']=_0x154404;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x24eca2){
this['_volume']=_0x24eca2['limit'](0x0,0x1);
for(var _0xb918f9 in this['tracks'])this['tracks'][_0xb918f9]['volume']=this['_volume'];

},'fadeOut':function(_0xb039aa){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0xb039aa),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x52bcb0=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x52bcb0?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x52bcb0;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x2ff1aa,_0x10622d){
this['path']=_0x2ff1aa,this['multiChannel']=!0x1!==_0x10622d,this['load']();

},'load':function(_0x13ab33){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x13ab33):ig['addResource'](this):_0x13ab33&&_0x13ab33(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x4497b3,_0xb77afc){
this['gameClass']=_0x4497b3,this['resources']=_0xb77afc,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x202538=0x0;
_0x202538<this['resources']['length'];
_0x202538++)this['_unloaded']['push'](this['resources'][_0x202538]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x2f8ce7=0x0;
_0x2f8ce7<this['resources']['length'];
_0x2f8ce7++)this['loadResource'](this['resources'][_0x2f8ce7]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x1f7cca){
_0x1f7cca['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x295c67,_0x281ecd){
if(_0x281ecd)this['_unloaded']['erase'](_0x295c67);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x295c67;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0xe53fdd){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0xe53fdd||0x0;

},'set':function(_0x3c2693){
this['target']=_0x3c2693||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x1ce24d=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x1ce24d;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x5aa774=Date['now']();
ig['Timer']['time']+=Math['min']((_0x5aa774-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x5aa774;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x2716a1,_0x254f6a,_0x58a8b6,_0x19cb68,_0x40ebd3){
this['fps']=_0x254f6a,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x2716a1),this['resize'](_0x58a8b6,_0x19cb68,_0x40ebd3),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0xadd628,_0x5c53ef,_0x77040e){
this['width']=_0xadd628,this['height']=_0x5c53ef,this['scale']=_0x77040e||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x46330b){
this['running']?this['newGameClass']=_0x46330b:this['setGameNow'](_0x46330b);

},'setGameNow':function(_0x351779){
ig['game']=new _0x351779(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x8fd4d4){
if('function'==typeof _0x8fd4d4['run'])this['delegate']=_0x8fd4d4,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x41adf8){
this['context']['fillStyle']=_0x41adf8,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x43d07a){
return Math['round'](_0x43d07a)*this['scale'];

},'SMOOTH':function(_0x5774){
return Math['round'](_0x5774*this['scale']);

},'SUBPIXEL':function(_0x258232){
return _0x258232*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x3aa355,_0x1482c3){
ig['setVendorAttribute'](_0x1482c3,'imageSmoothingEnabled',!0x1),_0x3aa355['style']['imageRendering']='-moz-crisp-edges',_0x3aa355['style']['imageRendering']='-o-crisp-edges',_0x3aa355['style']['imageRendering']='-webkit-optimize-contrast',_0x3aa355['style']['imageRendering']='crisp-edges',_0x3aa355['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x214813,_0x4ac187){
ig['setVendorAttribute'](_0x4ac187,'imageSmoothingEnabled',!0x0),_0x214813['style']['imageRendering']='',_0x214813['style']['msInterpolationMode']='';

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
if(!this['isUsingMouse']){
this['isUsingMouse']=!0x0;
var _0x55b5fb=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('wheel',_0x55b5fb,!0x1),ig['system']['canvas']['addEventListener']('mousewheel',_0x55b5fb,!0x1),ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x55b5fb,!0x1),ig['system']['canvas']['addEventListener']('contextmenu',this['contextmenu']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mouseup',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousemove',this['mousemove']['bind'](this),!0x1),ig['ua']['touchDevice']&&(ig['system']['canvas']['addEventListener']('touchstart',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerDown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['style']['msTouchAction']='none');

}
},'initKeyboard':function(){
this['isUsingKeyboard']||(this['isUsingKeyboard']=!0x0,window['addEventListener']('keydown',this['keydown']['bind'](this),!0x1),window['addEventListener']('keyup',this['keyup']['bind'](this),!0x1));

},'initAccelerometer':function(){
this['isUsingAccelerometer']||window['addEventListener']('devicemotion',this['devicemotion']['bind'](this),!0x1);

},'mousewheel':function(_0x268b4b){
var _0x2f3ffe=this['bindings'][0x0<(_0x268b4b['wheelDelta']?_0x268b4b['wheelDelta']:-0x1*_0x268b4b['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x2f3ffe&&(this['actions'][_0x2f3ffe]=!0x0,this['presses'][_0x2f3ffe]=!0x0,this['delayedKeyup'][_0x2f3ffe]=!0x0,_0x268b4b['stopPropagation'](),_0x268b4b['preventDefault']());

},'mousemove':function(_0x38eda6){
var _0x3d3471=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3d3471=ig['system']['scale']*(_0x3d3471/ ig['system']['realWidth']),_0x5641e2={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5641e2=ig['system']['canvas']['getBoundingClientRect']()),_0x38eda6=_0x38eda6['touches']?_0x38eda6['touches'][0x0]:_0x38eda6,this['mouse']['x']=(_0x38eda6['clientX']-_0x5641e2['left'])/_0x3d3471,this['mouse']['y']=(_0x38eda6['clientY']-_0x5641e2['top'])/_0x3d3471;

},'contextmenu':function(_0x117057){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x117057['stopPropagation'](),_0x117057['preventDefault']());

},'keydown':function(_0x49315c){
var _0x31d834=_0x49315c['target']['tagName'];
if(!('INPUT'==_0x31d834||'TEXTAREA'==_0x31d834)){
if(_0x31d834='keydown'==_0x49315c['type']?_0x49315c['keyCode']:0x2==_0x49315c['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x49315c['type']||'mousedown'==_0x49315c['type'])&&this['mousemove'](_0x49315c),_0x31d834=this['bindings'][_0x31d834])this['actions'][_0x31d834]=!0x0,this['locks'][_0x31d834]||(this['presses'][_0x31d834]=!0x0,this['locks'][_0x31d834]=!0x0),_0x49315c['stopPropagation'](),_0x49315c['preventDefault']();

}
},'keyup':function(_0x38c59f){
var _0x17ea09=_0x38c59f['target']['tagName'];
if(!('INPUT'==_0x17ea09||'TEXTAREA'==_0x17ea09)){
if(_0x17ea09=this['bindings']['keyup'==_0x38c59f['type']?_0x38c59f['keyCode']:0x2==_0x38c59f['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x17ea09]=!0x0,_0x38c59f['stopPropagation'](),_0x38c59f['preventDefault']();

}
},'devicemotion':function(_0x94cf1c){
this['accel']=_0x94cf1c['accelerationIncludingGravity'];

},'bind':function(_0x59f968,_0x20a094){
0x0>_0x59f968?this['initMouse']():0x0<_0x59f968&&this['initKeyboard'](),this['bindings'][_0x59f968]=_0x20a094;

},'bindTouch':function(_0x1b4492,_0x28bb6d){
var _0x3a0b1a=ig['$'](_0x1b4492),_0x30c255=this;
_0x3a0b1a['addEventListener']('touchstart',function(_0x453a7d){
_0x30c255['touchStart'](_0x453a7d,_0x28bb6d);

},!0x1),_0x3a0b1a['addEventListener']('touchend',function(_0x23b048){
_0x30c255['touchEnd'](_0x23b048,_0x28bb6d);

},!0x1),_0x3a0b1a['addEventListener']('MSPointerDown',function(_0x3d2088){
_0x30c255['touchStart'](_0x3d2088,_0x28bb6d);

},!0x1),_0x3a0b1a['addEventListener']('MSPointerUp',function(_0x516d19){
_0x30c255['touchEnd'](_0x516d19,_0x28bb6d);

},!0x1);

},'unbind':function(_0x41482f){
this['delayedKeyup'][this['bindings'][_0x41482f]]=!0x0,this['bindings'][_0x41482f]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x2af2e8){
return this['actions'][_0x2af2e8];

},'pressed':function(_0x120c47){
return this['presses'][_0x120c47];

},'released':function(_0x4b3362){
return!!this['delayedKeyup'][_0x4b3362];

},'clearPressed':function(){
for(var _0x3dad5a in this['delayedKeyup'])this['actions'][_0x3dad5a]=!0x1,this['locks'][_0x3dad5a]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x40b49d,_0x28061b){
return this['actions'][_0x28061b]=!0x0,this['presses'][_0x28061b]=!0x0,_0x40b49d['stopPropagation'](),_0x40b49d['preventDefault'](),!0x1;

},'touchEnd':function(_0x58aa94,_0x2262e1){
return this['delayedKeyup'][_0x2262e1]=!0x0,_0x58aa94['stopPropagation'](),_0x58aa94['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x5adcf6,_0x25b0d6,_0x19e2f6,_0x37cf27,_0x1ff9a8,_0x1d9aef,_0x559c7b){
ig['system']=new ig['System'](_0x5adcf6,_0x19e2f6,_0x37cf27,_0x1ff9a8,_0x1d9aef||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x559c7b||ig['Loader'])(_0x25b0d6,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x115d7a,_0x41bda7,_0x4b3cb0){
this['width']=_0x41bda7,this['height']=_0x4b3cb0,this['image']=new ig['Image'](_0x115d7a);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x18e67c,_0x4ce77a,_0x1dbca0,_0x18f918){
this['sheet']=_0x18e67c,this['pivot']={
'x':_0x18e67c['width']/0x2,'y':_0x18e67c['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x4ce77a,this['sequence']=_0x1dbca0,this['stop']=!!_0x18f918,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0xd91707){
this['timer']['set'](this['frameTime']*-_0xd91707-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x290508=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x290508/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x290508%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x35956c,_0x22cdb2){
var _0x2a3333=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x35956c>ig['system']['width']||_0x22cdb2>ig['system']['height']||(0x0>_0x35956c+_0x2a3333||0x0>_0x22cdb2+_0x2a3333)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x35956c,_0x22cdb2,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x35956c+this['pivot']['x']),ig['system']['getDrawPos'](_0x22cdb2+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x4d2c3f,_0x25c53f,_0x2f24f3){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x4d2c3f,this['pos']['y']=this['last']['y']=_0x25c53f,ig['merge'](this,_0x2f24f3);

},'reset':function(_0x30a4b6,_0x42ce54,_0x550adb){
var _0x31bf2e=this['constructor']['prototype'];
this['pos']['x']=_0x30a4b6,this['pos']['y']=_0x42ce54,this['last']['x']=_0x30a4b6,this['last']['y']=_0x42ce54,this['vel']['x']=_0x31bf2e['vel']['x'],this['vel']['y']=_0x31bf2e['vel']['y'],this['accel']['x']=_0x31bf2e['accel']['x'],this['accel']['y']=_0x31bf2e['accel']['y'],this['health']=_0x31bf2e['health'],this['_killed']=_0x31bf2e['_killed'],this['standing']=_0x31bf2e['standing'],this['type']=_0x31bf2e['type'],this['checkAgainst']=_0x31bf2e['checkAgainst'],this['collides']=_0x31bf2e['collides'],ig['merge'](this,_0x550adb);

},'addAnim':function(_0x151568,_0x56d96f,_0x494074,_0x50caea){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x151568+'\x20to.';
return _0x56d96f=new ig['Animation'](this['animSheet'],_0x56d96f,_0x494074,_0x50caea),this['anims'][_0x151568]=_0x56d96f,this['currentAnim']||(this['currentAnim']=_0x56d96f),_0x56d96f;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x4b67c7=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x4b67c7),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x580690,_0x2239cf,_0x7128fb,_0x5d8118){
return _0x2239cf?(_0x580690+_0x2239cf*ig['system']['tick'])['limit'](-_0x5d8118,_0x5d8118):_0x7128fb?(_0x2239cf=_0x7128fb*ig['system']['tick'],0x0<_0x580690-_0x2239cf?_0x580690-_0x2239cf:0x0>_0x580690+_0x2239cf?_0x580690+_0x2239cf:0x0):_0x580690['limit'](-_0x5d8118,_0x5d8118);

},'handleMovementTrace':function(_0x4b9276){
this['standing']=!0x1,_0x4b9276['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x4b9276['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x4b9276['collision']['slope']){
var _0x349f05=_0x4b9276['collision']['slope'];
if(0x0<this['bounciness']){
var _0x2dd65f=this['vel']['x']*_0x349f05['nx']+this['vel']['y']*_0x349f05['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x349f05['nx']*_0x2dd65f)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x349f05['ny']*_0x2dd65f)*this['bounciness'];

}else _0x2dd65f=(this['vel']['x']*_0x349f05['x']+this['vel']['y']*_0x349f05['y'])/(_0x349f05['x']*_0x349f05['x']+_0x349f05['y']*_0x349f05['y']),this['vel']['x']=_0x349f05['x']*_0x2dd65f,this['vel']['y']=_0x349f05['y']*_0x2dd65f,_0x349f05=Math['atan2'](_0x349f05['x'],_0x349f05['y']),_0x349f05>this['slopeStanding']['min']&&_0x349f05<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x4b9276['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x1c8635){
this['health']-=_0x1c8635,0x0>=this['health']&&this['kill']();

},'touches':function(_0x17a10f){
return!(this['pos']['x']>=_0x17a10f['pos']['x']+_0x17a10f['size']['x']||this['pos']['x']+this['size']['x']<=_0x17a10f['pos']['x']||this['pos']['y']>=_0x17a10f['pos']['y']+_0x17a10f['size']['y']||this['pos']['y']+this['size']['y']<=_0x17a10f['pos']['y']);

},'distanceTo':function(_0x3d360a){
var _0x174bd0=this['pos']['x']+this['size']['x']/0x2-(_0x3d360a['pos']['x']+_0x3d360a['size']['x']/0x2);
return _0x3d360a=this['pos']['y']+this['size']['y']/0x2-(_0x3d360a['pos']['y']+_0x3d360a['size']['y']/0x2),Math['sqrt'](_0x174bd0*_0x174bd0+_0x3d360a*_0x3d360a);

},'angleTo':function(_0x4d3438){
return Math['atan2'](_0x4d3438['pos']['y']+_0x4d3438['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x4d3438['pos']['x']+_0x4d3438['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x1d2cfd,_0x552fd0){
_0x1d2cfd['checkAgainst']&_0x552fd0['type']&&_0x1d2cfd['check'](_0x552fd0),_0x552fd0['checkAgainst']&_0x1d2cfd['type']&&_0x552fd0['check'](_0x1d2cfd),_0x1d2cfd['collides']&&_0x552fd0['collides']&&_0x1d2cfd['collides']+_0x552fd0['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x1d2cfd,_0x552fd0);

},ig['Entity']['solveCollision']=function(_0x442498,_0x5b8984){
var _0x541d6=null;
if(_0x442498['collides']==ig['Entity']['COLLIDES']['LITE']||_0x5b8984['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x541d6=_0x442498;
else{
if(_0x5b8984['collides']==ig['Entity']['COLLIDES']['LITE']||_0x442498['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x541d6=_0x5b8984;

}_0x442498['last']['x']+_0x442498['size']['x']>_0x5b8984['last']['x']&&_0x442498['last']['x']<_0x5b8984['last']['x']+_0x5b8984['size']['x']?(_0x442498['last']['y']<_0x5b8984['last']['y']?ig['Entity']['seperateOnYAxis'](_0x442498,_0x5b8984,_0x541d6):ig['Entity']['seperateOnYAxis'](_0x5b8984,_0x442498,_0x541d6),_0x442498['collideWith'](_0x5b8984,'y'),_0x5b8984['collideWith'](_0x442498,'y')):_0x442498['last']['y']+_0x442498['size']['y']>_0x5b8984['last']['y']&&_0x442498['last']['y']<_0x5b8984['last']['y']+_0x5b8984['size']['y']&&(_0x442498['last']['x']<_0x5b8984['last']['x']?ig['Entity']['seperateOnXAxis'](_0x442498,_0x5b8984,_0x541d6):ig['Entity']['seperateOnXAxis'](_0x5b8984,_0x442498,_0x541d6),_0x442498['collideWith'](_0x5b8984,'x'),_0x5b8984['collideWith'](_0x442498,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x402ea5,_0x3193c8,_0x2795eb){
var _0x33f9f6=_0x402ea5['pos']['x']+_0x402ea5['size']['x']-_0x3193c8['pos']['x'];
_0x2795eb?(_0x2795eb['vel']['x']=-_0x2795eb['vel']['x']*_0x2795eb['bounciness']+(_0x402ea5===_0x2795eb?_0x3193c8:_0x402ea5)['vel']['x'],_0x3193c8=ig['game']['collisionMap']['trace'](_0x2795eb['pos']['x'],_0x2795eb['pos']['y'],_0x2795eb==_0x402ea5?-_0x33f9f6:_0x33f9f6,0x0,_0x2795eb['size']['x'],_0x2795eb['size']['y']),_0x2795eb['pos']['x']=_0x3193c8['pos']['x']):(_0x2795eb=(_0x402ea5['vel']['x']-_0x3193c8['vel']['x'])/0x2,_0x402ea5['vel']['x']=-_0x2795eb,_0x3193c8['vel']['x']=_0x2795eb,_0x2795eb=ig['game']['collisionMap']['trace'](_0x402ea5['pos']['x'],_0x402ea5['pos']['y'],-_0x33f9f6/0x2,0x0,_0x402ea5['size']['x'],_0x402ea5['size']['y']),_0x402ea5['pos']['x']=Math['floor'](_0x2795eb['pos']['x']),_0x402ea5=ig['game']['collisionMap']['trace'](_0x3193c8['pos']['x'],_0x3193c8['pos']['y'],_0x33f9f6/0x2,0x0,_0x3193c8['size']['x'],_0x3193c8['size']['y']),_0x3193c8['pos']['x']=Math['ceil'](_0x402ea5['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x4db3ad,_0x3f642e,_0x28d27f){
var _0x387f30=_0x4db3ad['pos']['y']+_0x4db3ad['size']['y']-_0x3f642e['pos']['y'];
if(_0x28d27f){
_0x3f642e=_0x4db3ad===_0x28d27f?_0x3f642e:_0x4db3ad,_0x28d27f['vel']['y']=-_0x28d27f['vel']['y']*_0x28d27f['bounciness']+_0x3f642e['vel']['y'];
var _0x2b27e3=0x0;
_0x28d27f==_0x4db3ad&&Math['abs'](_0x28d27f['vel']['y']-_0x3f642e['vel']['y'])<_0x28d27f['minBounceVelocity']&&(_0x28d27f['standing']=!0x0,_0x2b27e3=_0x3f642e['vel']['x']*ig['system']['tick']),_0x4db3ad=ig['game']['collisionMap']['trace'](_0x28d27f['pos']['x'],_0x28d27f['pos']['y'],_0x2b27e3,_0x28d27f==_0x4db3ad?-_0x387f30:_0x387f30,_0x28d27f['size']['x'],_0x28d27f['size']['y']),_0x28d27f['pos']['y']=_0x4db3ad['pos']['y'],_0x28d27f['pos']['x']=_0x4db3ad['pos']['x'];

}else ig['game']['gravity']&&(_0x3f642e['standing']||0x0<_0x4db3ad['vel']['y'])?(_0x28d27f=ig['game']['collisionMap']['trace'](_0x4db3ad['pos']['x'],_0x4db3ad['pos']['y'],0x0,-(_0x4db3ad['pos']['y']+_0x4db3ad['size']['y']-_0x3f642e['pos']['y']),_0x4db3ad['size']['x'],_0x4db3ad['size']['y']),_0x4db3ad['pos']['y']=_0x28d27f['pos']['y'],0x0<_0x4db3ad['bounciness']&&_0x4db3ad['vel']['y']>_0x4db3ad['minBounceVelocity']?_0x4db3ad['vel']['y']*=-_0x4db3ad['bounciness']:(_0x4db3ad['standing']=!0x0,_0x4db3ad['vel']['y']=0x0)):(_0x28d27f=(_0x4db3ad['vel']['y']-_0x3f642e['vel']['y'])/0x2,_0x4db3ad['vel']['y']=-_0x28d27f,_0x3f642e['vel']['y']=_0x28d27f,_0x2b27e3=_0x3f642e['vel']['x']*ig['system']['tick'],_0x28d27f=ig['game']['collisionMap']['trace'](_0x4db3ad['pos']['x'],_0x4db3ad['pos']['y'],_0x2b27e3,-_0x387f30/0x2,_0x4db3ad['size']['x'],_0x4db3ad['size']['y']),_0x4db3ad['pos']['y']=_0x28d27f['pos']['y'],_0x4db3ad=ig['game']['collisionMap']['trace'](_0x3f642e['pos']['x'],_0x3f642e['pos']['y'],0x0,_0x387f30/0x2,_0x3f642e['size']['x'],_0x3f642e['size']['y']),_0x3f642e['pos']['y']=_0x4db3ad['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x44c3b3,_0x3bdb7c){
this['tilesize']=_0x44c3b3,this['data']=_0x3bdb7c,this['height']=_0x3bdb7c['length'],this['width']=_0x3bdb7c[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x416db4,_0x5234e4){
var _0x5c8d02=Math['floor'](_0x416db4/this['tilesize']),_0x5ac3c1=Math['floor'](_0x5234e4/this['tilesize']);
return 0x0<=_0x5c8d02&&_0x5c8d02<this['width']&&0x0<=_0x5ac3c1&&_0x5ac3c1<this['height']?this['data'][_0x5ac3c1][_0x5c8d02]:0x0;

},'setTile':function(_0x3c55d5,_0x5471f2,_0x58fd80){
_0x3c55d5=Math['floor'](_0x3c55d5/this['tilesize']),_0x5471f2=Math['floor'](_0x5471f2/this['tilesize']),0x0<=_0x3c55d5&&_0x3c55d5<this['width']&&0x0<=_0x5471f2&&_0x5471f2<this['height']&&(this['data'][_0x5471f2][_0x3c55d5]=_0x58fd80);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0xe4b411,_0x196cce,_0x273d9c){
this['parent'](_0xe4b411,_0x196cce),this['tiledef']=_0x273d9c||ig['CollisionMap']['defaultTileDef'];
for(var _0x269b17 in this['tiledef'])_0x269b17|0x0>this['lastSlope']&&(this['lastSlope']=_0x269b17|0x0);

},'trace':function(_0x4a485d,_0x30939a,_0x3c9946,_0x30d1be,_0x422d70,_0x30b617){
var _0x108275={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x4a485d,'y':_0x30939a
},'tile':{
'x':0x0,'y':0x0
}
},_0x3c2a5f=Math['ceil'](Math['max'](Math['abs'](_0x3c9946),Math['abs'](_0x30d1be))/this['tilesize']);
if(0x1<_0x3c2a5f){
for(var _0x213e4b=_0x3c9946/_0x3c2a5f,_0x5350e7=_0x30d1be/_0x3c2a5f,_0x51799a=0x0;
_0x51799a<_0x3c2a5f&&(_0x213e4b||_0x5350e7)&&!(this['_traceStep'](_0x108275,_0x4a485d,_0x30939a,_0x213e4b,_0x5350e7,_0x422d70,_0x30b617,_0x3c9946,_0x30d1be,_0x51799a),_0x4a485d=_0x108275['pos']['x'],_0x30939a=_0x108275['pos']['y'],_0x108275['collision']['x']&&(_0x3c9946=_0x213e4b=0x0),_0x108275['collision']['y']&&(_0x30d1be=_0x5350e7=0x0),_0x108275['collision']['slope']);
_0x51799a++);

}else this['_traceStep'](_0x108275,_0x4a485d,_0x30939a,_0x3c9946,_0x30d1be,_0x422d70,_0x30b617,_0x3c9946,_0x30d1be,0x0);
return _0x108275;

},'_traceStep':function(_0xd187e,_0x237bc0,_0x143373,_0x5f4f35,_0x9577e4,_0x31afc9,_0xdcedf6,_0x16f904,_0x2884cc,_0x3a642a){
_0xd187e['pos']['x']+=_0x5f4f35,_0xd187e['pos']['y']+=_0x9577e4;
var _0x483e7b=0x0;
if(_0x5f4f35){
var _0x1081fc=0x0<_0x5f4f35?_0x31afc9:0x0,_0x11a6aa=0x0>_0x5f4f35?this['tilesize']:0x0,_0x483e7b=Math['max'](Math['floor'](_0x143373/this['tilesize']),0x0),_0xf5512f=Math['min'](Math['ceil']((_0x143373+_0xdcedf6)/this['tilesize']),this['height']);
_0x5f4f35=Math['floor']((_0xd187e['pos']['x']+_0x1081fc)/this['tilesize']);
var _0x1deecb=Math['floor']((_0x237bc0+_0x1081fc)/this['tilesize']);
if(0x0<_0x3a642a||_0x5f4f35==_0x1deecb||0x0>_0x1deecb||_0x1deecb>=this['width'])_0x1deecb=-0x1;
if(0x0<=_0x5f4f35&&_0x5f4f35<this['width']){
for(var _0x45cd72=_0x483e7b;
_0x45cd72<_0xf5512f&&!(-0x1!=_0x1deecb&&(_0x483e7b=this['data'][_0x45cd72][_0x1deecb],0x1<_0x483e7b&&_0x483e7b<=this['lastSlope']&&this['_checkTileDef'](_0xd187e,_0x483e7b,_0x237bc0,_0x143373,_0x16f904,_0x2884cc,_0x31afc9,_0xdcedf6,_0x1deecb,_0x45cd72)));
_0x45cd72++)if(_0x483e7b=this['data'][_0x45cd72][_0x5f4f35],0x1==_0x483e7b||_0x483e7b>this['lastSlope']||0x1<_0x483e7b&&this['_checkTileDef'](_0xd187e,_0x483e7b,_0x237bc0,_0x143373,_0x16f904,_0x2884cc,_0x31afc9,_0xdcedf6,_0x5f4f35,_0x45cd72)){
if(0x1<_0x483e7b&&_0x483e7b<=this['lastSlope']&&_0xd187e['collision']['slope'])break;
_0xd187e['collision']['x']=!0x0,_0xd187e['tile']['x']=_0x483e7b,_0x237bc0=_0xd187e['pos']['x']=_0x5f4f35*this['tilesize']-_0x1081fc+_0x11a6aa,_0x16f904=0x0;
break;

}
}
}if(_0x9577e4){
_0x1081fc=0x0<_0x9577e4?_0xdcedf6:0x0,_0x9577e4=0x0>_0x9577e4?this['tilesize']:0x0,_0x483e7b=Math['max'](Math['floor'](_0xd187e['pos']['x']/this['tilesize']),0x0),_0x11a6aa=Math['min'](Math['ceil']((_0xd187e['pos']['x']+_0x31afc9)/this['tilesize']),this['width']),_0x45cd72=Math['floor']((_0xd187e['pos']['y']+_0x1081fc)/this['tilesize']),_0xf5512f=Math['floor']((_0x143373+_0x1081fc)/this['tilesize']);
if(0x0<_0x3a642a||_0x45cd72==_0xf5512f||0x0>_0xf5512f||_0xf5512f>=this['height'])_0xf5512f=-0x1;
if(0x0<=_0x45cd72&&_0x45cd72<this['height']){
for(_0x5f4f35=_0x483e7b;
_0x5f4f35<_0x11a6aa&&!(-0x1!=_0xf5512f&&(_0x483e7b=this['data'][_0xf5512f][_0x5f4f35],0x1<_0x483e7b&&_0x483e7b<=this['lastSlope']&&this['_checkTileDef'](_0xd187e,_0x483e7b,_0x237bc0,_0x143373,_0x16f904,_0x2884cc,_0x31afc9,_0xdcedf6,_0x5f4f35,_0xf5512f)));
_0x5f4f35++)if(_0x483e7b=this['data'][_0x45cd72][_0x5f4f35],0x1==_0x483e7b||_0x483e7b>this['lastSlope']||0x1<_0x483e7b&&this['_checkTileDef'](_0xd187e,_0x483e7b,_0x237bc0,_0x143373,_0x16f904,_0x2884cc,_0x31afc9,_0xdcedf6,_0x5f4f35,_0x45cd72)){
if(0x1<_0x483e7b&&_0x483e7b<=this['lastSlope']&&_0xd187e['collision']['slope'])break;
_0xd187e['collision']['y']=!0x0,_0xd187e['tile']['y']=_0x483e7b,_0xd187e['pos']['y']=_0x45cd72*this['tilesize']-_0x1081fc+_0x9577e4;
break;

}
}
}
},'_checkTileDef':function(_0x338d2b,_0x35e23c,_0x49624f,_0x18308c,_0x19d935,_0x4362c7,_0x135989,_0x44ba0d,_0x3a2c30,_0x5e6374){
var _0x3eec1f=this['tiledef'][_0x35e23c];
if(!_0x3eec1f)return!0x1;
_0x35e23c=(_0x3eec1f[0x2]-_0x3eec1f[0x0])*this['tilesize'];
var _0x479216=(_0x3eec1f[0x3]-_0x3eec1f[0x1])*this['tilesize'],_0x5cde3e=_0x3eec1f[0x4];
_0x135989=_0x49624f+_0x19d935+(0x0>_0x479216?_0x135989:0x0)-(_0x3a2c30+_0x3eec1f[0x0])*this['tilesize'],_0x44ba0d=_0x18308c+_0x4362c7+(0x0<_0x35e23c?_0x44ba0d:0x0)-(_0x5e6374+_0x3eec1f[0x1])*this['tilesize'];
if(0x0<_0x35e23c*_0x44ba0d-_0x479216*_0x135989){
if(0x0>_0x19d935*-_0x479216+_0x4362c7*_0x35e23c)return _0x5cde3e;
_0x3a2c30=Math['sqrt'](_0x35e23c*_0x35e23c+_0x479216*_0x479216),_0x5e6374=_0x479216/_0x3a2c30,_0x3a2c30=-_0x35e23c/_0x3a2c30;
var _0x3a42c9=_0x135989*_0x5e6374+_0x44ba0d*_0x3a2c30,_0x3eec1f=_0x5e6374*_0x3a42c9,_0x3a42c9=_0x3a2c30*_0x3a42c9;
if(_0x3eec1f*_0x3eec1f+_0x3a42c9*_0x3a42c9>=_0x19d935*_0x19d935+_0x4362c7*_0x4362c7)return _0x5cde3e||0.5>_0x35e23c*(_0x44ba0d-_0x4362c7)-_0x479216*(_0x135989-_0x19d935);
return _0x338d2b['pos']['x']=_0x49624f+_0x19d935-_0x3eec1f,_0x338d2b['pos']['y']=_0x18308c+_0x4362c7-_0x3a42c9,_0x338d2b['collision']['slope']={
'x':_0x35e23c,'y':_0x479216,'nx':_0x5e6374,'ny':_0x3a2c30
},!0x0;

}return!0x1;

}
});
var _0x52d388=0x1/0x3,_0x5173df=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x5173df,!0x0],0x6:[0x0,_0x5173df,0x1,_0x52d388,!0x0],0x7:[0x0,_0x52d388,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x5173df,0x1,0x1,0x0,!0x0],0x2b:[_0x52d388,0x1,_0x5173df,0x0,!0x0],0x36:[0x0,0x1,_0x52d388,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x52d388,!0x0],0x1c:[0x0,_0x52d388,0x1,_0x5173df,!0x0],0x1d:[0x0,_0x5173df,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x52d388,0x1,!0x0],0x2c:[_0x52d388,0x0,_0x5173df,0x1,!0x0],0x37:[_0x5173df,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x52d388,0x0,0x0,!0x0],0x11:[0x1,_0x5173df,0x0,_0x52d388,!0x0],0x12:[0x1,0x1,0x0,_0x5173df,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x52d388,0x1,0x0,0x0,!0x0],0x29:[_0x5173df,0x1,_0x52d388,0x0,!0x0],0x34:[0x1,0x1,_0x5173df,0x0,!0x0],0x26:[0x1,_0x5173df,0x0,0x1,!0x0],0x27:[0x1,_0x52d388,0x0,_0x5173df,!0x0],0x28:[0x1,0x0,0x0,_0x52d388,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x5173df,0x1,!0x0],0x2a:[_0x5173df,0x0,_0x52d388,0x1,!0x0],0x35:[_0x52d388,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x428faa,_0x3f0dd4,_0x3f25dc,_0xf542ca){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x428faa+_0x3f25dc,'y':_0x3f0dd4+_0xf542ca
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

},'init':function(_0x5710e0,_0x51c3dc,_0x1d45fa){
this['parent'](_0x5710e0,_0x51c3dc),this['setTileset'](_0x1d45fa);

},'setTileset':function(_0x183547){
this['tilesetName']=_0x183547 instanceof ig['Image']?_0x183547['path']:_0x183547,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0xbec318,_0x37c095){
this['scroll']['x']=_0xbec318/this['distance'],this['scroll']['y']=_0x37c095/this['distance'];

},'preRenderMapToChunks':function(){
var _0x540c5b=this['width']*this['tilesize']*ig['system']['scale'],_0x3b6b75=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x540c5b,_0x3b6b75),this['chunkSize']);
var _0x3c772a=Math['ceil'](_0x540c5b/this['chunkSize']),_0x373d09=Math['ceil'](_0x3b6b75/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x7d906=0x0;
_0x7d906<_0x373d09;
_0x7d906++){
this['preRenderedChunks'][_0x7d906]=[];
for(var _0x23c341=0x0;
_0x23c341<_0x3c772a;
_0x23c341++)this['preRenderedChunks'][_0x7d906][_0x23c341]=this['preRenderChunk'](_0x23c341,_0x7d906,_0x23c341==_0x3c772a-0x1?_0x540c5b-_0x23c341*this['chunkSize']:this['chunkSize'],_0x7d906==_0x373d09-0x1?_0x3b6b75-_0x7d906*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x1b5abb,_0x2af08c,_0x83a7f4,_0x1344f8){
var _0x20e73d=_0x83a7f4/this['tilesize']/ ig['system']['scale']+0x1,_0x2152bc=_0x1344f8/this['tilesize']/ ig['system']['scale']+0x1,_0x313c37=_0x1b5abb*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x3de67f=_0x2af08c*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x1b5abb=Math['floor'](_0x1b5abb*this['chunkSize']/this['tilesize']/ ig['system']['scale']),_0x2af08c=Math['floor'](_0x2af08c*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x4d02ae=ig['$new']('canvas');
_0x4d02ae['width']=_0x83a7f4,_0x4d02ae['height']=_0x1344f8,_0x4d02ae['retinaResolutionEnabled']=!0x1,_0x1344f8=_0x4d02ae['getContext']('2d'),ig['System']['scaleMode'](_0x4d02ae,_0x1344f8),_0x83a7f4=ig['system']['context'],ig['system']['context']=_0x1344f8;
for(_0x1344f8=0x0;
_0x1344f8<_0x20e73d;
_0x1344f8++)for(var _0x4bd78f=0x0;
_0x4bd78f<_0x2152bc;
_0x4bd78f++)if(_0x1344f8+_0x1b5abb<this['width']&&_0x4bd78f+_0x2af08c<this['height']){
var _0x467fef=this['data'][_0x4bd78f+_0x2af08c][_0x1344f8+_0x1b5abb];
_0x467fef&&this['tiles']['drawTile'](_0x1344f8*this['tilesize']-_0x313c37,_0x4bd78f*this['tilesize']-_0x3de67f,_0x467fef-0x1,this['tilesize']);

}return ig['system']['context']=_0x83a7f4,_0x4d02ae;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x5723cb=ig['system']['getDrawPos'](this['scroll']['x']),_0x47a712=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0xe0e996=this['width']*this['tilesize']*ig['system']['scale'],_0x5723cb=(_0x5723cb%_0xe0e996+_0xe0e996)%_0xe0e996,_0xe0e996=this['height']*this['tilesize']*ig['system']['scale'],_0x47a712=(_0x47a712%_0xe0e996+_0xe0e996)%_0xe0e996;
var _0xe0e996=Math['max'](Math['floor'](_0x5723cb/this['chunkSize']),0x0),_0x255b1c=Math['max'](Math['floor'](_0x47a712/this['chunkSize']),0x0),_0x152b85=Math['ceil']((_0x5723cb+ig['system']['realWidth'])/this['chunkSize']),_0x40b4e0=Math['ceil']((_0x47a712+ig['system']['realHeight'])/this['chunkSize']),_0x49b6cd=this['preRenderedChunks'][0x0]['length'],_0x1eabe5=this['preRenderedChunks']['length'];
this['repeat']||(_0x152b85=Math['min'](_0x152b85,_0x49b6cd),_0x40b4e0=Math['min'](_0x40b4e0,_0x1eabe5));
for(var _0x567fce=0x0;
_0x255b1c<_0x40b4e0;
_0x255b1c++){
for(var _0x12fa25=0x0,_0x5e1e9d=_0xe0e996;
_0x5e1e9d<_0x152b85;
_0x5e1e9d++){
var _0x32efc7=this['preRenderedChunks'][_0x255b1c%_0x1eabe5][_0x5e1e9d%_0x49b6cd],_0x5b94bd=-_0x5723cb+_0x5e1e9d*this['chunkSize']-_0x12fa25,_0x3ef261=-_0x47a712+_0x255b1c*this['chunkSize']-_0x567fce;
ig['system']['context']['drawImage'](_0x32efc7,_0x5b94bd,_0x3ef261),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x5b94bd,_0x3ef261,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x32efc7['width']<this['chunkSize']&&_0x5b94bd+_0x32efc7['width']<ig['system']['realWidth']&&(_0x12fa25+=this['chunkSize']-_0x32efc7['width'],_0x152b85++);

}this['repeat']&&_0x32efc7['height']<this['chunkSize']&&_0x3ef261+_0x32efc7['height']<ig['system']['realHeight']&&(_0x567fce+=this['chunkSize']-_0x32efc7['height'],_0x40b4e0++);

}
},'drawTiled':function(){
for(var _0x7d4d39=0x0,_0x55cab4=null,_0x4e3aad=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x56521a=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x5e05c2=this['scroll']['x']%this['tilesize'],_0x4bec67=this['scroll']['y']%this['tilesize'],_0x22e11c=-_0x5e05c2-this['tilesize'],_0x5e05c2=ig['system']['width']+this['tilesize']-_0x5e05c2,_0x3dc342=ig['system']['height']+this['tilesize']-_0x4bec67,_0xd946ce=-0x1,_0x4bec67=-_0x4bec67-this['tilesize'];
_0x4bec67<_0x3dc342;
_0xd946ce++,_0x4bec67+=this['tilesize']){
var _0x5cf3f5=_0xd946ce+_0x56521a;
if(_0x5cf3f5>=this['height']||0x0>_0x5cf3f5){
if(!this['repeat'])continue;
_0x5cf3f5=(_0x5cf3f5%this['height']+this['height'])%this['height'];

}for(var _0x44da74=-0x1,_0x39b2ad=_0x22e11c;
_0x39b2ad<_0x5e05c2;
_0x44da74++,_0x39b2ad+=this['tilesize']){
_0x7d4d39=_0x44da74+_0x4e3aad;
if(_0x7d4d39>=this['width']||0x0>_0x7d4d39){
if(!this['repeat'])continue;
_0x7d4d39=(_0x7d4d39%this['width']+this['width'])%this['width'];

}if(_0x7d4d39=this['data'][_0x5cf3f5][_0x7d4d39])(_0x55cab4=this['anims'][_0x7d4d39-0x1])?_0x55cab4['draw'](_0x39b2ad,_0x4bec67):this['tiles']['drawTile'](_0x39b2ad,_0x4bec67,_0x7d4d39-0x1,this['tilesize']);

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

},'loadLevel':function(_0x541bc4){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x49d7e7=0x0;
_0x49d7e7<_0x541bc4['entities']['length'];
_0x49d7e7++){
var _0x284467=_0x541bc4['entities'][_0x49d7e7];
this['spawnEntity'](_0x284467['type'],_0x284467['x'],_0x284467['y'],_0x284467['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x49d7e7=0x0;
_0x49d7e7<_0x541bc4['layer']['length'];
_0x49d7e7++)if(_0x284467=_0x541bc4['layer'][_0x49d7e7],'collision'==_0x284467['name'])this['collisionMap']=new ig['CollisionMap'](_0x284467['tilesize'],_0x284467['data']);
else{
var _0x3b833e=new ig['BackgroundMap'](_0x284467['tilesize'],_0x284467['data'],_0x284467['tilesetName']);
_0x3b833e['anims']=this['backgroundAnims'][_0x284467['tilesetName']]||{

},_0x3b833e['repeat']=_0x284467['repeat'],_0x3b833e['distance']=_0x284467['distance'],_0x3b833e['foreground']=!!_0x284467['foreground'],_0x3b833e['preRender']=!!_0x284467['preRender'],_0x3b833e['name']=_0x284467['name'],this['backgroundMaps']['push'](_0x3b833e);

}for(_0x49d7e7=0x0;
_0x49d7e7<this['entities']['length'];
_0x49d7e7++)this['entities'][_0x49d7e7]['ready']();

},'loadLevelDeferred':function(_0x1caa0f){
this['_levelToLoad']=_0x1caa0f;

},'getMapByName':function(_0x1db775){
if('collision'==_0x1db775)return this['collisionMap'];
for(var _0x29dfd5=0x0;
_0x29dfd5<this['backgroundMaps']['length'];
_0x29dfd5++)if(this['backgroundMaps'][_0x29dfd5]['name']==_0x1db775)return this['backgroundMaps'][_0x29dfd5];
return null;

},'getEntityByName':function(_0x23c663){
return this['namedEntities'][_0x23c663];

},'getEntitiesByType':function(_0x3df61f){
_0x3df61f='string'===typeof _0x3df61f?ig['global'][_0x3df61f]:_0x3df61f;
for(var _0x1f21db=[],_0x4ddb8a=0x0;
_0x4ddb8a<this['entities']['length'];
_0x4ddb8a++){
var _0x3cb191=this['entities'][_0x4ddb8a];
_0x3cb191 instanceof _0x3df61f&&!_0x3cb191['_killed']&&_0x1f21db['push'](_0x3cb191);

}return _0x1f21db;

},'spawnEntity':function(_0x31bb46,_0x6e6473,_0x3094e5,_0x15810d){
var _0x945397='string'===typeof _0x31bb46?ig['global'][_0x31bb46]:_0x31bb46;
if(!_0x945397)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x31bb46;
return _0x31bb46=new _0x945397(_0x6e6473,_0x3094e5,_0x15810d||{

}),this['entities']['push'](_0x31bb46),_0x31bb46['name']&&(this['namedEntities'][_0x31bb46['name']]=_0x31bb46),_0x31bb46;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x2e53bd){
_0x2e53bd['name']&&delete this['namedEntities'][_0x2e53bd['name']],_0x2e53bd['_killed']=!0x0,_0x2e53bd['type']=ig['Entity']['TYPE']['NONE'],_0x2e53bd['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x2e53bd['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x2e53bd);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x43d244=0x0;
_0x43d244<this['_deferredKill']['length'];
_0x43d244++)this['_deferredKill'][_0x43d244]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x43d244]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x59dd96 in this['backgroundAnims']){
var _0x43d244=this['backgroundAnims'][_0x59dd96],_0x176cf2;
for(_0x176cf2 in _0x43d244)_0x43d244[_0x176cf2]['update']();

}
},'updateEntities':function(){
for(var _0x55387d=0x0;
_0x55387d<this['entities']['length'];
_0x55387d++){
var _0x144531=this['entities'][_0x55387d];
_0x144531['_killed']||_0x144531['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x24b9b9;
for(_0x24b9b9=0x0;
_0x24b9b9<this['backgroundMaps']['length'];
_0x24b9b9++){
var _0x28eb65=this['backgroundMaps'][_0x24b9b9];
if(_0x28eb65['foreground'])break;
_0x28eb65['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x28eb65['draw']();

}this['drawEntities']();
for(_0x24b9b9;
_0x24b9b9<this['backgroundMaps']['length'];
_0x24b9b9++)_0x28eb65=this['backgroundMaps'][_0x24b9b9],_0x28eb65['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x28eb65['draw']();

},'drawEntities':function(){
for(var _0x47d5ed=0x0;
_0x47d5ed<this['entities']['length'];
_0x47d5ed++)this['entities'][_0x47d5ed]['draw']();

},'checkEntities':function(){
for(var _0x213c2f={

},_0x5c63c2=0x0;
_0x5c63c2<this['entities']['length'];
_0x5c63c2++){
var _0x27e741=this['entities'][_0x5c63c2];
if(!(_0x27e741['type']==ig['Entity']['TYPE']['NONE']&&_0x27e741['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x27e741['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x29b303={

},_0x3ed734=Math['floor'](_0x27e741['pos']['y']/this['cellSize']),_0x2abfb9=Math['floor']((_0x27e741['pos']['x']+_0x27e741['size']['x'])/this['cellSize'])+0x1,_0x1109d2=Math['floor']((_0x27e741['pos']['y']+_0x27e741['size']['y'])/this['cellSize'])+0x1,_0x397362=Math['floor'](_0x27e741['pos']['x']/this['cellSize']);
_0x397362<_0x2abfb9;
_0x397362++)for(var _0x26b75e=_0x3ed734;
_0x26b75e<_0x1109d2;
_0x26b75e++)if(_0x213c2f[_0x397362]){
if(_0x213c2f[_0x397362][_0x26b75e]){
for(var _0x26064d=_0x213c2f[_0x397362][_0x26b75e],_0x1fbba7=0x0;
_0x1fbba7<_0x26064d['length'];
_0x1fbba7++)_0x27e741['touches'](_0x26064d[_0x1fbba7])&&!_0x29b303[_0x26064d[_0x1fbba7]['id']]&&(_0x29b303[_0x26064d[_0x1fbba7]['id']]=!0x0,ig['Entity']['checkPair'](_0x27e741,_0x26064d[_0x1fbba7]));
_0x26064d['push'](_0x27e741);

}else _0x213c2f[_0x397362][_0x26b75e]=[_0x27e741];

}else _0x213c2f[_0x397362]={

},_0x213c2f[_0x397362][_0x26b75e]=[_0x27e741];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0xb478d7,_0x177d1f){
return _0xb478d7['zIndex']-_0x177d1f['zIndex'];

},'POS_X':function(_0x3b3e30,_0x5bc09e){
return _0x3b3e30['pos']['x']+_0x3b3e30['size']['x']-(_0x5bc09e['pos']['x']+_0x5bc09e['size']['x']);

},'POS_Y':function(_0x4c8dff,_0x18ac08){
return _0x4c8dff['pos']['y']+_0x4c8dff['size']['y']-(_0x18ac08['pos']['y']+_0x18ac08['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.impact')['defines'](function(){
ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x8cb9cf=0x1,_0x31875c={

};
window['ig']['setAnimation']=function(_0x162606){
var _0x404707=_0x8cb9cf++;
_0x31875c[_0x404707]=!0x0;
var _0x4ff4bc=ig['system']['fps']||0x3c;
performance['now']();
var _0x3e218b=function(_0x3a569b){
if(_0x31875c[_0x404707]){
window['requestAnimationFrame'](_0x3e218b);
for(_0x162606();
performance['now']()-_0x3a569b<0x3e8/_0x4ff4bc;
);

}
};
return window['requestAnimationFrame'](_0x3e218b),_0x404707;

},window['ig']['clearAnimation']=function(_0x1dc4a4){
delete _0x31875c[_0x1dc4a4];

};

}
}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x2ac582=Date['now'](),_0x5be688=(_0x2ac582-ig['Timer']['_last'])/0x3e8;
0x0>_0x5be688&&(_0x5be688=0x0),ig['Timer']['time']+=Math['min'](_0x5be688,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x2ac582;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['defines'](function(){
ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['mobile'];

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x4f6c28,_0x399c13){
_0x399c13['imageSmoothingEnabled']=_0x399c13['msImageSmoothingEnabled']=_0x399c13['mozImageSmoothingEnabled']=_0x399c13['oImageSmoothingEnabled']=!0x1,_0x4f6c28['style']['imageRendering']='-moz-crisp-edges',_0x4f6c28['style']['imageRendering']='-o-crisp-edges',_0x4f6c28['style']['imageRendering']='-webkit-optimize-contrast',_0x4f6c28['style']['imageRendering']='crisp-edges',_0x4f6c28['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x80db9,_0x4b9347){
_0x4b9347['imageSmoothingEnabled']=_0x4b9347['msImageSmoothingEnabled']=_0x4b9347['mozImageSmoothingEnabled']=_0x4b9347['oImageSmoothingEnabled']=!0x0,_0x80db9['style']['imageRendering']='',_0x80db9['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x188226=!0x1;
try{
_0x188226=window['self']!==window['top'],!0x1===_0x188226&&(_0x188226=0x0<window['frames']['length']);

}catch(_0x40de2e){
_0x188226=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x49070e){
var _0x4f7391=_0x49070e['target']['tagName'];
if(!('INPUT'==_0x4f7391||'TEXTAREA'==_0x4f7391)){
if(_0x4f7391='keydown'==_0x49070e['type']?_0x49070e['keyCode']:0x2==_0x49070e['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x188226&&0x0>_0x4f7391&&window['focus'](),('touchstart'==_0x49070e['type']||'mousedown'==_0x49070e['type'])&&this['mousemove'](_0x49070e),_0x4f7391=this['bindings'][_0x4f7391])this['actions'][_0x4f7391]=!0x0,this['locks'][_0x4f7391]||(this['presses'][_0x4f7391]=!0x0,this['locks'][_0x4f7391]=!0x0),_0x49070e['stopPropagation'](),_0x49070e['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x2f1b3a){
var _0x26043d=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x6d9b3={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x6d9b3=ig['system']['canvas']['getBoundingClientRect']()),_0x2f1b3a=_0x2f1b3a['touches']?_0x2f1b3a['touches'][0x0]:_0x2f1b3a,this['mouse']['x']=(_0x2f1b3a['clientX']-_0x6d9b3['left'])/_0x26043d,this['mouse']['y']=(_0x2f1b3a['clientY']-_0x6d9b3['top'])/_0x26043d;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x58b133){

}
},'keyup':function(_0x9a5797){
var _0x4e7769=_0x9a5797['target']['tagName'];
if(!('INPUT'==_0x4e7769||'TEXTAREA'==_0x4e7769)){
if(_0x4e7769=this['bindings']['keyup'==_0x9a5797['type']?_0x9a5797['keyCode']:0x2==_0x9a5797['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x4e7769]=!0x0,_0x9a5797['stopPropagation'](),_0x9a5797['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0xe75586){

}
}
}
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
var _0x6e0253=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x6e0253&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
var _0x2a3b06=this['findSteeringWheelIndex'](this['list']);
this['isSupported']=_0x6e0253&&0x0<=_0x2a3b06;

},'gamePadDisconnected':function(){
console['log']('A\x20gamepad\x20disconnected:'),this['isSupported']=!0x1;

},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x2b50d4){
return'object'==typeof _0x2b50d4?_0x2b50d4['pressed']:0x1==_0x2b50d4;

},'buttonDown':function(_0x40dc69){
console['log'](_0x40dc69);
if(_0x40dc69=this['bindings'][_0x40dc69])this['states'][_0x40dc69]=!0x0,this['downLocks'][_0x40dc69]||(this['presses'][_0x40dc69]=!0x0,this['downLocks'][_0x40dc69]=!0x0);

},'buttonUp':function(_0x3aa3a8){
if((_0x3aa3a8=this['bindings'][_0x3aa3a8])&&this['downLocks'][_0x3aa3a8]&&!this['upLocks'][_0x3aa3a8])this['states'][_0x3aa3a8]=!0x1,this['releases'][_0x3aa3a8]=!0x0,this['upLocks'][_0x3aa3a8]=!0x0;

},'clearPressed':function(){
for(var _0x539f47 in this['releases'])this['states'][_0x539f47]=!0x1,this['downLocks'][_0x539f47]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x1ce4c3,_0x139a6c){
this['bindings'][_0x1ce4c3]=_0x139a6c;

},'unbind':function(_0x192bbd){
this['releases'][this['bindings'][_0x192bbd]]=!0x0,this['bindings'][_0x192bbd]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x3060e9){
return this['states'][_0x3060e9];

},'pressed':function(_0xf06b78){
return this['presses'][_0xf06b78];

},'released':function(_0x3a74a9){
return this['releases'][_0x3a74a9];

},'clamp':function(_0x459389,_0x14df78,_0x3c421a){
return _0x459389<_0x14df78?_0x14df78:_0x459389>_0x3c421a?_0x3c421a:_0x459389;

},'findSteeringWheelIndex':function(_0x269cc0){
for(var _0x5efe7e=-0x1,_0x33315b=0x0;
_0x33315b<_0x269cc0['length'];
_0x33315b++)if(_0x269cc0[_0x33315b]&&'standard'!==_0x269cc0[_0x33315b]['mapping']){
_0x5efe7e=_0x33315b;
break;

}return _0x5efe7e;

},'poll':function(){
if(this['isSupported']&&(this['accelerator']=this['steering']=this['brake']=0x0,this['list']=navigator['getGamepads'](),!(0x0>this['steeringIndex']&&(this['steeringIndex']=this['findSteeringWheelIndex'](this['list']),0x0>this['steeringIndex'])))){
for(var _0x38201f in this['bindings']){
var _0x148c2b=this['list'][this['steeringIndex']];
_0x148c2b&&_0x148c2b['buttons']&&(this['buttonPressed'](_0x148c2b['buttons'][_0x38201f])?this['buttonDown'](_0x38201f):this['buttonUp'](_0x38201f));

}_0x148c2b=this['list'][this['steeringIndex']],_0x38201f=_0x148c2b['axes'][ig['WHEELKEY']['AXIS0']];
var _0x26d36d=_0x148c2b['axes'][ig['WHEELKEY']['AXIS1']];
this['accelerator']=_0x148c2b['axes'][ig['WHEELKEY']['AXIS5']],this['steering']=_0x38201f,this['brake']=_0x26d36d,this['accelerator']=this['clamp'](this['accelerator'],-0x1,0x1),this['steering']=this['clamp'](this['steering'],-0x1,0x1),this['brake']=this['clamp'](this['brake'],-0x1,0x1);

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x222857,_0x41326f){
this['x']=_0x222857||0x0,this['y']=_0x41326f||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x2c0eeb){
return typeof _0x2c0eeb===this['valType']&&(this['y']=_0x2c0eeb),this['y'];

},'col':function(_0x18620f){
return typeof _0x18620f===this['valType']&&(this['x']=_0x18620f),this['x'];

},'add':function(_0x43ea73){
return _0x43ea73 instanceof Vector2?(this['x']+=_0x43ea73['x'],this['y']+=_0x43ea73['y']):(this['x']+=_0x43ea73,this['y']+=_0x43ea73),this;

},'sub':function(_0x2eaccd){
return _0x2eaccd instanceof Vector2?(this['x']-=_0x2eaccd['x'],this['y']-=_0x2eaccd['y']):(this['x']-=_0x2eaccd,this['y']-=_0x2eaccd),this;

},'mul':function(_0x9c032a){
return _0x9c032a instanceof Vector2?(this['x']*=_0x9c032a['x'],this['y']*=_0x9c032a['y']):(this['x']*=_0x9c032a,this['y']*=_0x9c032a),this;

},'div':function(_0x1792e6){
return _0x1792e6 instanceof Vector2?(0x0!=_0x1792e6['x']&&(this['x']/=_0x1792e6['x']),0x0!=_0x1792e6['y']&&(this['y']/=_0x1792e6['y'])):0x0!=_0x1792e6&&(this['x']/=_0x1792e6,this['y']/=_0x1792e6),this;

},'equals':function(_0x1adc99){
return this['x']==_0x1adc99['x']&&this['y']==_0x1adc99['y'];

},'dot':function(_0x3ed086){
return this['x']*_0x3ed086['x']+this['y']*_0x3ed086['y'];

},'cross':function(_0x5eff99){
return this['x']*_0x5eff99['y']-this['y']*_0x5eff99['x'];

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

},'angleTo':function(_0x7cae94){
return Math['acos'](this['dot'](_0x7cae94)/(this['length']()*_0x7cae94['length']()));

},'toArray':function(_0x2b5abb){
return[this['x'],this['y']]['slice'](0x0,_0x2b5abb||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x415207,_0x179317){
return this['x']=_0x415207,this['y']=_0x179317,this;

},'unit':function(){
var _0x30e1a0=this['length']();
if(0x0<_0x30e1a0)return new Vector2(this['x']/_0x30e1a0,this['y']/_0x30e1a0);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x865ac6=this['x'];
return this['x']=-this['y'],this['y']=_0x865ac6,this;

},'turnLeft':function(){
var _0x24f063=this['x'];
return this['x']=this['y'],this['y']=-_0x24f063,this;

},'rotate':function(_0xb8899e){
var _0x2de566=this['clone']();
return this['x']=_0x2de566['x']*Math['cos'](_0xb8899e)-_0x2de566['y']*Math['sin'](_0xb8899e),this['y']=_0x2de566['x']*Math['sin'](_0xb8899e)+_0x2de566['y']*Math['cos'](_0xb8899e),this;

}
},Vector2['negative']=function(_0x21c3f5){
return new Vector2(-_0x21c3f5['x'],-_0x21c3f5['y']);

},Vector2['add']=function(_0x382c36,_0x198236){
return _0x198236 instanceof Vector2?new Vector2(_0x382c36['x']+_0x198236['x'],_0x382c36['y']+_0x198236['y']):new Vector2(_0x382c36['x']+v,_0x382c36['y']+v);

},Vector2['subtract']=function(_0x17047b,_0x43b47d){
return _0x43b47d instanceof Vector2?new Vector2(_0x17047b['x']-_0x43b47d['x'],_0x17047b['y']-_0x43b47d['y']):new Vector2(_0x17047b['x']-v,_0x17047b['y']-v);

},Vector2['multiply']=function(_0x47705b,_0x114dbe){
return _0x114dbe instanceof Vector2?new Vector2(_0x47705b['x']*_0x114dbe['x'],_0x47705b['y']*_0x114dbe['y']):new Vector2(_0x47705b['x']*v,_0x47705b['y']*v);

},Vector2['divide']=function(_0x59ce2e,_0x2cd41b){
return _0x2cd41b instanceof Vector2?new Vector2(_0x59ce2e['x']/_0x2cd41b['x'],_0x59ce2e['y']/_0x2cd41b['y']):new Vector2(_0x59ce2e['x']/v,_0x59ce2e['y']/v);

},Vector2['equals']=function(_0x47cea9,_0x288c21){
return _0x47cea9['x']==_0x288c21['x']&&_0x47cea9['y']==_0x288c21['y'];

},Vector2['dot']=function(_0x42872a,_0x1b3741){
return _0x42872a['x']*_0x1b3741['x']+_0x42872a['y']*_0x1b3741['y'];

},Vector2['cross']=function(_0x3b636f,_0x425e17){
return _0x3b636f['x']*_0x425e17['y']-_0x3b636f['y']*_0x425e17['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x525d05,_0x258c72,_0x412d35,_0x74a4fd){
this['r']=_0x525d05||0x0,this['g']=_0x258c72||0x0,this['b']=_0x412d35||0x0,this['a']=_0x74a4fd||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x3d2a7d=this['r']['toString'](0x10),_0x2e7343=this['g']['toString'](0x10),_0x4b6ac6=this['b']['toString'](0x10);
0x2>_0x3d2a7d['length'];
)_0x3d2a7d='0'+_0x3d2a7d;
for(;
0x2>_0x2e7343['length'];
)_0x2e7343='0'+_0x2e7343;
for(;
0x2>_0x4b6ac6['length'];
)_0x4b6ac6='0'+_0x4b6ac6;
return'#'+_0x3d2a7d+_0x2e7343+_0x4b6ac6;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'infinite-justice','source':'media/fonts/infinite-justice'
},{
'name':'archivo-black','source':'media/fonts/archivo-black'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x236439=document['createElement']('style');
_0x236439['type']='text/css';
for(var _0x31352d='',_0x59eaf0=0x0;
_0x59eaf0<this['fonts']['length'];
_0x59eaf0++)var _0x361d8c=this['fonts'][_0x59eaf0],_0x31352d=_0x31352d+('@font-face\x20{
font-family:\x20\x27'+_0x361d8c['name']+'\x27;
src:\x20url(\x27'+_0x361d8c['source']+'.eot\x27);
src:\x20url(\x27'+_0x361d8c['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x361d8c['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x361d8c['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x361d8c['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x361d8c['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x236439['appendChild'](document['createTextNode'](_0x31352d)),document['head']['appendChild'](_0x236439);

}
},'isValid':function(){
for(var _0x2b16dd=0x0;
_0x2b16dd<this['fonts']['length'];
_0x2b16dd++)if(!this['_isValidName'](this['fonts'][_0x2b16dd]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x21d795){
return-0x1==_0x21d795['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x45966b,_0x130529){
this['onload']=_0x45966b,this['onerror']=_0x130529;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x37d9bf=[],_0x1928db=0x0;
_0x1928db<this['fontInfo']['fonts']['length'];
_0x1928db++){
var _0x1776e2=new FontFaceObserver(this['fontInfo']['fonts'][_0x1928db]['name']);
_0x37d9bf['push'](_0x1776e2['load']());

}Promise['all'](_0x37d9bf)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x3aeab3,_0xf1431b,_0x1e8ac0,_0x5a6e3f){
if(this['JQUERYAVAILABLE'])_0x3aeab3['on'](_0xf1431b,_0x1e8ac0);
else _0x3aeab3['addEventListener'](_0xf1431b,_0x1e8ac0,_0x5a6e3f);

},'create':function(_0x5aa632){
return this['JQUERYAVAILABLE']?$('<'+_0x5aa632+'>'):ig['$new'](_0x5aa632);

},'getElementByClass':function(_0x146caf){
return this['JQUERYAVAILABLE']?$('.'+_0x146caf):document['getElementsByClassName'](_0x146caf);

},'getElementById':function(_0x5b1aec){
return this['JQUERYAVAILABLE']?0x0<$(_0x5b1aec)['length']?$(_0x5b1aec):null:ig['$'](_0x5b1aec);

},'appendChild':function(_0x2780b5,_0x4a50b1){
this['JQUERYAVAILABLE']?_0x2780b5['append'](_0x4a50b1):_0x2780b5['appendChild'](_0x4a50b1);

},'appendToBody':function(_0x2c26b2){
this['JQUERYAVAILABLE']?$('body')['append'](_0x2c26b2):document['body']['appendChild'](_0x2c26b2);

},'resize':function(_0x36799e,_0x18eab8,_0x4ee1d1){
if(this['JQUERYAVAILABLE'])_0x36799e['width'](_0x18eab8['toFixed'](0x2)),_0x36799e['height'](_0x4ee1d1['toFixed'](0x2));
else{
var _0x190475=_0x36799e['style']['visibility'];
_0x18eab8='width:'+_0x18eab8['toFixed'](0x2)+'px;
\x20height:'+_0x4ee1d1['toFixed'](0x2)+'px;
',this['attr'](_0x36799e,'style',_0x18eab8),_0x36799e['style']['visibility']=_0x190475;

}
},'resizeOffsetLeft':function(_0x5a1efd,_0x4ae2ec,_0x298dea,_0x53d4d5){
if(this['JQUERYAVAILABLE'])_0x5a1efd['width'](_0x4ae2ec['toFixed'](0x2)),_0x5a1efd['height'](_0x298dea['toFixed'](0x2)),_0x5a1efd['css']('left',_0x53d4d5);
else{
var _0x8295f6=_0x5a1efd['style']['visibility'];
_0x4ae2ec='width:'+_0x4ae2ec['toFixed'](0x2)+'px;
\x20height:'+_0x298dea['toFixed'](0x2)+'px;
\x20left:\x20'+_0x53d4d5['toFixed'](0x2)+'px;
',this['attr'](_0x5a1efd,'style',_0x4ae2ec),_0x5a1efd['style']['visibility']=_0x8295f6;

}
},'resizeOffset':function(_0x3e65ae,_0x24e766,_0x2ae2d7,_0x5162d4,_0x27ab78){
if(this['JQUERYAVAILABLE'])_0x3e65ae['width'](_0x24e766['toFixed'](0x2)),_0x3e65ae['height'](_0x2ae2d7['toFixed'](0x2)),_0x3e65ae['css']('left',_0x5162d4),_0x3e65ae['css']('top',_0x27ab78);
else{
var _0x4940ba=_0x3e65ae['style']['visibility'];
_0x24e766='width:'+_0x24e766['toFixed'](0x2)+'px;
\x20height:'+_0x2ae2d7['toFixed'](0x2)+'px;
\x20left:\x20'+_0x5162d4['toFixed'](0x2)+'px;
\x20top:\x20'+_0x27ab78['toFixed'](0x2)+'px;
',this['attr'](_0x3e65ae,'style',_0x24e766),_0x3e65ae['style']['visibility']=_0x4940ba;

}
},'css':function(_0x1135b9,_0x580b36){
if(this['JQUERYAVAILABLE'])_0x1135b9['css'](_0x580b36);
else{
var _0xd4e6c5='',_0x76ec37;
for(_0x76ec37 in _0x580b36)_0xd4e6c5+=_0x76ec37+':'+_0x580b36[_0x76ec37]+';
';
this['attr'](_0x1135b9,'style',_0xd4e6c5);

}
},'getOffsets':function(_0x58a117){
return this['JQUERYAVAILABLE']?(_0x58a117=_0x58a117['offset'](),{
'left':_0x58a117['left'],'top':_0x58a117['top']
}):{
'left':_0x58a117['offsetLeft'],'top':_0x58a117['offsetTop']
};

},'attr':function(_0x16cb51,_0x550f04,_0x4a38b1){
if('undefined'===typeof _0x4a38b1)return this['JQUERYAVAILABLE']?_0x16cb51['attr'](_0x550f04):_0x16cb51['getAttribute'](_0x550f04);
this['JQUERYAVAILABLE']?_0x16cb51['attr'](_0x550f04,_0x4a38b1):_0x16cb51['setAttribute'](_0x550f04,_0x4a38b1);

},'show':function(_0x24ad3b){
_0x24ad3b&&'undefined'!==typeof _0x24ad3b&&(this['JQUERYAVAILABLE']?(_0x24ad3b['show'](),_0x24ad3b['css']('visibility','visible')):_0x24ad3b&&(_0x24ad3b['style']?_0x24ad3b['style']['visibility']='visible':_0x24ad3b[0x0]&&(_0x24ad3b[0x0]['style']['visibility']='visible')));

},'hide':function(_0x5d8f54){
_0x5d8f54&&'undefined'!==typeof _0x5d8f54&&(this['JQUERYAVAILABLE']?(_0x5d8f54['hide'](),_0x5d8f54['css']('visibility','hidden')):_0x5d8f54&&(_0x5d8f54['style']?_0x5d8f54['style']['visibility']='hidden':_0x5d8f54[0x0]&&(_0x5d8f54[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x38a625){
for(var _0x1f379e=window['location']['search']['substring'](0x1)['split']('&'),_0x3eac81=0x0;
_0x3eac81<_0x1f379e['length'];
_0x3eac81++){
var _0x416fd8=_0x1f379e[_0x3eac81]['match'](/([^=]+?)=(.+)/);
if(_0x416fd8&&decodeURIComponent(_0x416fd8[0x1])==_0x38a625)return decodeURIComponent(_0x416fd8[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x11df79=this['getQueryVariable']('device');
if(_0x11df79)switch(_0x11df79){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0xd6fa0=this['getQueryVariable']('force-rotate');
if(_0xd6fa0)switch(_0xd6fa0){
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
},'init':function(_0x3fcf21){
this['domHandler']=_0x3fcf21;
if('undefined'===typeof _0x3fcf21)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x32d844=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x32d844['x'],this['mobile']['actualSize']['y']/_0x32d844['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x318ea4=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x318ea4=_0x318ea4['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x32d844['x']*_0x318ea4,this['mobile']['actualSize']['y']=_0x32d844['y']*_0x318ea4,this['scaleRatioMultiplier']['x']=_0x318ea4,this['scaleRatioMultiplier']['y']=_0x318ea4;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x32d844=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x32d844['x'],this['desktop']['actualSize']['y']/_0x32d844['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x318ea4=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x318ea4=_0x318ea4['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x32d844['x']*_0x318ea4,this['desktop']['actualSize']['y']=_0x32d844['y']*_0x318ea4,this['scaleRatioMultiplier']['x']=_0x318ea4,this['scaleRatioMultiplier']['y']=_0x318ea4);

},'resizeLayers':function(){
for(var _0x415612=0x0;
_0x415612<this['coreDivsToResize']['length'];
_0x415612++){
var _0x489a77=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x415612]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x29c83a=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x2c51a8=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x29c83a&&(_0x29c83a=0x0),0x0>_0x2c51a8&&(_0x2c51a8=0x0),ig['domHandler']['resizeOffset'](_0x489a77,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x29c83a,_0x2c51a8);
var _0xe2a3da=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x489a77,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0xe2a3da=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x29c83a=Math['min'](_0xe2a3da['x'],_0xe2a3da['y']),_0xe2a3da=this['mobile']['actualResolution']['y']*_0x29c83a,_0x290bd5=this['mobile']['actualResolution']['x']*_0x29c83a,_0x29c83a=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0xe2a3da/0x2),_0x2c51a8=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x290bd5/0x2);
0x0>_0x29c83a&&(_0x29c83a=0x0),0x0>_0x2c51a8&&(_0x2c51a8=0x0),ig['domHandler']['resizeOffset'](_0x489a77,Math['floor'](_0xe2a3da),Math['floor'](_0x290bd5),_0x29c83a,_0x2c51a8);

}
}
}else ig['domHandler']['resize'](_0x489a77,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x489a77,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x29c83a=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x2c51a8=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x29c83a&&(_0x29c83a=0x0),0x0>_0x2c51a8&&(_0x2c51a8=0x0),ig['domHandler']['resizeOffset'](_0x489a77,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x29c83a,_0x2c51a8));

}for(var _0x5d26c6 in this['adsToResize'])_0x415612=ig['domHandler']['getElementById']('#'+_0x5d26c6),_0x489a77=ig['domHandler']['getElementById']('#'+_0x5d26c6+'-Box'),_0xe2a3da=(window['innerWidth']-this['adsToResize'][_0x5d26c6]['box-width'])/0x2+'px',_0x29c83a=(window['innerHeight']-this['adsToResize'][_0x5d26c6]['box-height'])/0x2+'px',_0x415612&&ig['domHandler']['css'](_0x415612,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x489a77&&ig['domHandler']['css'](_0x489a77,{
'left':_0xe2a3da,'top':_0x29c83a
});
_0x415612=ig['domHandler']['getElementById']('#canvas'),_0x489a77=ig['domHandler']['getOffsets'](_0x415612),_0x415612=_0x489a77['left'],_0x489a77=_0x489a77['top'],_0xe2a3da=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x5d26c6 in this['dynamicClickableEntityDivs']){
_0x29c83a=ig['domHandler']['getElementById']('#'+_0x5d26c6);
if(ig['ua']['mobile']){
var _0x290bd5=this['dynamicClickableEntityDivs'][_0x5d26c6]['entity_pos_x'],_0x11e333=this['dynamicClickableEntityDivs'][_0x5d26c6]['entity_pos_y'],_0x4a4fbc=this['dynamicClickableEntityDivs'][_0x5d26c6]['width'],_0x2c51a8=this['dynamicClickableEntityDivs'][_0x5d26c6]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x290bd5=Math['floor'](_0x415612+_0x290bd5*this['scaleRatioMultiplier']['x'])+'px',_0x11e333=Math['floor'](_0x489a77+_0x11e333*this['scaleRatioMultiplier']['y'])+'px',_0x4a4fbc=Math['floor'](_0x4a4fbc*this['scaleRatioMultiplier']['x'])+'px',_0x2c51a8=Math['floor'](_0x2c51a8*this['scaleRatioMultiplier']['y'])+'px'):(_0x290bd5=Math['floor'](_0x290bd5*this['sizeRatio']['x'])+'px',_0x11e333=Math['floor'](_0x11e333*this['sizeRatio']['y'])+'px',_0x4a4fbc=Math['floor'](_0x4a4fbc*this['sizeRatio']['x'])+'px',_0x2c51a8=Math['floor'](_0x2c51a8*this['sizeRatio']['y'])+'px');

}else _0x290bd5=this['dynamicClickableEntityDivs'][_0x5d26c6]['entity_pos_x'],_0x11e333=this['dynamicClickableEntityDivs'][_0x5d26c6]['entity_pos_y'],_0x4a4fbc=this['dynamicClickableEntityDivs'][_0x5d26c6]['width'],_0x2c51a8=this['dynamicClickableEntityDivs'][_0x5d26c6]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x290bd5=Math['floor'](_0x290bd5*this['sizeRatio']['x'])+'px',_0x11e333=Math['floor'](_0x11e333*this['sizeRatio']['y'])+'px',_0x4a4fbc=Math['floor'](_0x4a4fbc*this['sizeRatio']['x'])+'px',_0x2c51a8=Math['floor'](_0x2c51a8*this['sizeRatio']['y'])+'px'):(_0x290bd5=Math['floor'](_0x415612+_0x290bd5*this['scaleRatioMultiplier']['x'])+'px',_0x11e333=Math['floor'](_0x489a77+_0x11e333*this['scaleRatioMultiplier']['y'])+'px',_0x4a4fbc=Math['floor'](_0x4a4fbc*this['scaleRatioMultiplier']['x'])+'px',_0x2c51a8=Math['floor'](_0x2c51a8*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x29c83a,{
'float':'left','position':'absolute','left':_0x290bd5,'top':_0x11e333,'width':_0x4a4fbc,'height':_0x2c51a8,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x5d26c6]['font-size']&&ig['domHandler']['css'](_0x29c83a,{
'font-size':this['dynamicClickableEntityDivs'][_0x5d26c6]['font-size']*_0xe2a3da+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x5ae761=!0x1,_0x5ae761=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x38c4ae=this['domHandler']['getElementById']('#orientate'),_0x6e7d47=this['domHandler']['getElementById']('#game');
_0x5ae761?(this['domHandler']['show'](_0x38c4ae),this['domHandler']['hide'](_0x6e7d47),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x6e7d47),this['domHandler']['hide'](_0x38c4ae),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x35608b in this['adsToResize']){
var _0x48a67d=ig['domHandler']['getElementById']('#'+_0x35608b),_0x5e16e3=ig['domHandler']['getElementById']('#'+_0x35608b+'-Box'),_0x9e1e1e=(window['innerWidth']-this['adsToResize'][_0x35608b]['box-width'])/0x2+'px',_0x2e03b3=(window['innerHeight']-this['adsToResize'][_0x35608b]['box-height'])/0x2+'px';
_0x48a67d&&ig['domHandler']['css'](_0x48a67d,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x5e16e3&&ig['domHandler']['css'](_0x5e16e3,{
'left':_0x9e1e1e,'top':_0x2e03b3
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x4dd41d){
return _0x4dd41d['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x161bc7){
return _0x161bc7['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0xe9aafd){
return _0xe9aafd['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['ontouchmove']=function(_0x11a084){
window['scrollTo'](0x0,0x1),_0x11a084['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x5b8761=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x2f597a='ontouchstart'in document['documentElement'];
if(_0x5b8761&&_0x2f597a){
var _0x25711d=_0x5b8761=!0x1,_0x11f66c=0x0,_0x5a94b3=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x5b8761=!0x0);

}catch(_0x20070b){

}try{
if(_0x5b8761)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x3458ef){

}_0x5b8761=document['head']||document['body'],_0x2f597a=document['createElement']('style'),_0x2f597a['type']='text/css',_0x2f597a['styleSheet']?_0x2f597a['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x2f597a['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x5b8761['appendChild'](_0x2f597a);
try{
addEventListener('test',null,{
get 'passive'(){
_0x25711d=!0x0;

}
});

}catch(_0x133fc2){

}document['addEventListener']('touchstart',function(_0x19e738){
0x1===_0x19e738['touches']['length']&&(_0x11f66c=_0x19e738['touches'][0x0]['clientY'],_0x5a94b3=0x0===window['pageYOffset']);

},!!_0x25711d&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x4909e3){
var _0xeb70ac;
if(_0xeb70ac=_0x5a94b3){
_0x5a94b3=!0x1,_0xeb70ac=_0x4909e3['touches'][0x0]['clientY'];
var _0x4b4110=_0xeb70ac-_0x11f66c;
_0xeb70ac=(_0x11f66c=_0xeb70ac,0x0<_0x4b4110);

}if(_0xeb70ac)return _0x4909e3['preventDefault']();

},!!_0x25711d&&{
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
},'run':function(_0x3dd74d,_0x3e7e7c){
if(this['apiAvailable'][_0x3dd74d])this['apiAvailable'][_0x3dd74d](_0x3e7e7c);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x1ccbcb){
this['debug']&&console['log']('play\x20sound\x20',_0x1ccbcb);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x2e82d9){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x2e82d9?this['stayMuteFlag']=!0x0:_0x2e82d9&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x599772){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x599772?this['stayMuteFlag']=!0x1:_0x599772&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x70e838,_0x282b08){
this['parent'](_0x70e838,_0x282b08);
for(var _0x174aca in _0x70e838)this['soundList'][_0x174aca]=_0x174aca,ig['music']['add'](_0x70e838[_0x174aca]['path']+'.*',_0x174aca);
_0x282b08&&_0x282b08['loop']&&(ig['music']['loop']=_0x282b08['loop']);

},'play':function(_0x5a0458){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x5a0458?ig['music']['play'](_0x5a0458):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x43169b){
console['log']('impactmusic:',_0x43169b),ig['music']['volume']=0x0>_0x43169b?0x0:isNaN(_0x43169b)?0x1:0x1<_0x43169b?0x1:_0x43169b;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x3ada6a){
this['parent'](_0x3ada6a),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x55aeda){
this['parent'](_0x55aeda),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x3f10a8,_0x12b4c9){
this['parent'](_0x3f10a8,_0x12b4c9);
for(var _0xd5a94f in _0x3f10a8){
var _0x464f29=new ig['Sound'](_0x3f10a8[_0xd5a94f]['path']+'.*');
this['soundList'][_0xd5a94f]=_0x464f29;

}
},'play':function(_0x3cacb3){
this['stayMuteFlag']||('object'===typeof _0x3cacb3?(console['log'](_0x3cacb3+'\x20exists'),_0x3cacb3['play']()):'string'===typeof _0x3cacb3&&this['soundList'][_0x3cacb3]['play']());

},'stop':function(_0x4ad64e){
this['parent'](_0x4ad64e),_0x4ad64e['stop']();

},'volume':function(_0x44fa09){
ig['soundManager']['volume']=0x0>_0x44fa09?0x0:isNaN(_0x44fa09)?0x1:0x1<_0x44fa09?0x1:_0x44fa09;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x528c8b){
this['parent'](_0x528c8b),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x3641a3){
this['parent'](_0x3641a3),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x47507b,_0x1a6dca){
this['parent'](_0x47507b,_0x1a6dca);
for(var _0x5a2f8f in _0x47507b){
var _0x5fc139=_0x47507b[_0x5a2f8f]['path'],_0x5fc139=new Howl({
'src':[_0x5fc139+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x5fc139+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x5a2f8f]=_0x5fc139;

}
},'play':function(_0x270194){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x270194?_0x270194['play']():'string'===typeof _0x270194&&this['soundList'][_0x270194]['play']());

},'stop':function(_0x5ca2be){
this['parent'](_0x5ca2be),'object'===typeof _0x5ca2be?_0x5ca2be['stop']():'string'===typeof _0x5ca2be&&this['soundList'][_0x5ca2be]['stop']();

},'volume':function(_0x2a0f27){
for(var _0x453f4f in this['soundList']){
if(0x0>_0x2a0f27){
this['soundList'][_0x453f4f]['volume'](0x0);
break;

}isNaN(_0x2a0f27)?this['soundList'][_0x453f4f]['volume'](0x1):0x1<_0x2a0f27?this['soundList'][_0x453f4f]['volume'](0x1):this['soundList'][_0x453f4f]['volume'](_0x2a0f27);

}
},'getVolume':function(){
for(var _0x4bceb7 in this['soundList'])return this['soundList'][_0x4bceb7]['volume']();

},'mute':function(_0x5a37eb){
this['parent'](_0x5a37eb),Howler['mute'](!0x0);

},'unmute':function(_0x8785ec){
this['parent'](_0x8785ec),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0xd440b1,_0x38a7e6){
this['parent'](_0xd440b1,_0x38a7e6);
for(var _0x52f838 in _0xd440b1){
var _0x355e27=_0xd440b1[_0x52f838]['path'],_0x355e27=new Howl({
'src':[_0x355e27+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x355e27+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x52f838]=_0x355e27;

}
},'play':function(_0x161aea){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x161aea)this['bgmPlaying']=!0x0,_0x161aea['play']();
else{
if('string'===typeof _0x161aea)this['bgmPlaying']=!0x0,this['soundList'][_0x161aea]['play']();
else for(var _0x16d44a in this['soundList']){
this['soundList'][_0x16d44a]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x35b16b){
this['parent'](_0x35b16b);
if(this['bgmPlaying']){
for(var _0x576ff8 in this['soundList'])this['soundList'][_0x576ff8]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x1575e8){
console['log']('howler',_0x1575e8);
for(var _0x2e4781 in this['soundList']){
if(0x0>_0x1575e8){
this['soundList'][_0x2e4781]['volume'](0x0);
break;

}isNaN(_0x1575e8)?this['soundList'][_0x2e4781]['volume'](0x1):0x1<_0x1575e8?this['soundList'][_0x2e4781]['volume'](0x1):this['soundList'][_0x2e4781]['volume'](_0x1575e8);

}
},'getVolume':function(){
for(var _0x5608ab in this['soundList'])return this['soundList'][_0x5608ab]['volume']();

},'mute':function(_0x251ee2){
this['parent'](_0x251ee2),Howler['mute'](!0x0);

},'unmute':function(_0x3a165c){
this['parent'](_0x3a165c),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x221149,_0x44f042){
this['parent'](_0x221149,_0x44f042);
for(var _0x27ad9f in _0x221149){
this['soundList'][_0x27ad9f]=_0x27ad9f;
var _0x2ce5d4=_0x221149[_0x27ad9f]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x2ce5d4+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x2ce5d4+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x221149[_0x27ad9f]['startMp3'],'end':_0x221149[_0x27ad9f]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x292459){
console['log']('jukebox:',_0x292459),0x0>=_0x292459?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x292459)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x292459?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x292459);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x654327){
this['parent'](_0x654327),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x96c651){
this['parent'](_0x96c651),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x556987){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x3ddc87){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x2631a7){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x556987));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x556987,this['initWebAudio'](_0x556987));

},'initWebAudio':function(_0x4b4e9b){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x3553d3='start',_0xe59782='stop',_0x3a16c3=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x3a16c3['start']&&(_0x3553d3='noteOn'),this['webaudio']['compatibility']['start']=_0x3553d3,'function'!==typeof _0x3a16c3['stop']&&(_0xe59782='noteOff'),this['webaudio']['compatibility']['stop']=_0xe59782;
for(var _0xbaebad in _0x4b4e9b){
this['soundList'][_0xbaebad]=_0xbaebad;
var _0xe59782=_0x4b4e9b[_0xbaebad]['path'],_0x3553d3=_0xe59782+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x4a24b7=_0xe59782+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x4a24b7=_0x3553d3):(_0xe59782=navigator['userAgent']['toLowerCase'](),-0x1!=_0xe59782['indexOf']('safari')&&-0x1>=_0xe59782['indexOf']('chrome')&&(_0x4a24b7=_0x3553d3),_0xe59782['indexOf']('win64')&&(_0x4a24b7=_0x3553d3));
var _0x40c382=new XMLHttpRequest();
_0x40c382['open']('GET',_0x4a24b7,!0x0),_0x40c382['responseType']='arraybuffer',_0x40c382['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x40c382['response'],function(_0x1f4c94){
this['webaudio']['buffer']=_0x1f4c94,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x4a24b7+'\x22.');

});

}['bind'](this),_0x40c382['send']();
if(0x4==_0x40c382['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x39b60f){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x4b4e9b));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x4582c1=function(){
var _0x307f88=webaudio['context'],_0x2a5cce=_0x307f88['createBuffer'](0x1,0x1,0x5622),_0x596b68=_0x307f88['createBufferSource']();
_0x596b68['buffer']=_0x2a5cce,_0x596b68['connect'](_0x307f88['destination']),'undefined'===typeof _0x596b68['start']?_0x596b68['noteOn'](0x0):_0x596b68['start'](0x0),setTimeout(function(){
(_0x596b68['playbackState']===_0x596b68['PLAYING_STATE']||_0x596b68['playbackState']===_0x596b68['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x4582c1,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x4582c1,!0x1);

}
},'initHTML5Audio':function(_0x2b9a09){
if(this['useHTML5Audio']&&this['audio']){
var _0x169583=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x169583['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x169583['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x169583['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x169583['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x169583['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x169583['canPlayType']('audio/x-m4a;
')||_0x169583['canPlayType']('audio/m4a;
')||_0x169583['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x169583['canPlayType']('audio/x-mp4;
')||_0x169583['canPlayType']('audio/mp4;
')||_0x169583['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x169583['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x461976 in _0x2b9a09){
this['soundList'][_0x461976]=_0x461976;
var _0x14b360=_0x2b9a09[_0x461976]['path'],_0x169583=_0x14b360+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x14b360=_0x14b360+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x55d35a=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x55d35a=_0x169583:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x55d35a=_0x14b360);
if(_0x55d35a){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x55d35a=_0x14b360):(_0x2b9a09=navigator['userAgent']['toLowerCase'](),-0x1!=_0x2b9a09['indexOf']('safari')&&-0x1>=_0x2b9a09['indexOf']('chrome')&&(_0x55d35a=_0x14b360)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x55d35a,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x55d35a,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x1ce78c=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x1ce78c,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x1ce78c,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0xc8aa40,_0x3ddcee){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x3ddcee&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x2c1d76='start',_0x133d57='stop',_0x70035e=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x70035e['start']&&(_0x2c1d76='noteOn'),this['webaudio']['compatibility']['start']=_0x2c1d76,'function'!==typeof _0x70035e['stop']&&(_0x133d57='noteOff'),this['webaudio']['compatibility']['stop']=_0x133d57,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0xc7b7a3){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0xc8aa40||isNaN(_0xc8aa40))_0xc8aa40=0x0,this['pausedTime']&&(_0xc8aa40=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0xc8aa40,this['webaudio']['buffer']['duration']-_0xc8aa40),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0xc8aa40));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0xc8aa40);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x5782c1=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0xc8aa40)&&(_0xc8aa40=0x0,this['pausedTime']&&(_0xc8aa40=this['pausedTime'])),_0x2c1d76=this['_duration']-_0xc8aa40,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x4ec64d=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x4ec64d;

}this['play']();

}['bind'](this),0x3e8*_0x2c1d76+this['playDelay']),0x4===_0x5782c1['readyState']||!_0x5782c1['readyState']&&navigator['isCocoonJS'])_0x5782c1['readyState']=0x4,_0x5782c1['currentTime']=_0xc8aa40,_0x5782c1['muted']=this['muteFlag']||_0x5782c1['muted'],_0x5782c1['volume']=this['_volume'],setTimeout(function(){
_0x5782c1['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x7b0945=function(){
typeof('function'==this['play'])&&(this['play'](),_0x5782c1['removeEventListener']('canplaythrough',_0x7b0945,!0x1));

}['bind'](this);
_0x5782c1['addEventListener']('canplaythrough',_0x7b0945,!0x1);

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
var _0x41c1f7=this['audio'];
0x4==_0x41c1f7['readyState']&&(this['pausedTime']=_0x41c1f7['currentTime'],_0x41c1f7['currentTime']=0x0,_0x41c1f7['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x3e76a5){
if(isNaN(_0x3e76a5)||null==_0x3e76a5)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x3e76a5,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x1cfa6c){
this['parent'](_0x1cfa6c),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x1391b9){
this['parent'](_0x1391b9),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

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
},'carLoop':{
'path':'media/audio/game/car-loop'
},'carBump':{
'path':'media/audio/game/car-bump'
},'carBoost':{
'path':'media/audio/game/car-boost'
},'readySetGo':{
'path':'media/audio/game/ready-set-go'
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
},'fuel':{
'path':'media/audio/game/fuel'
},'postgame':{
'path':'media/audio/game/postgame'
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

},'muteSFX':function(_0x29c478){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x29c478);

},'muteBGM':function(_0x541a7d){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x541a7d);

},'unmuteSFX':function(_0x3b21ad){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x3b21ad);

},'unmuteBGM':function(_0x34620d){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x34620d);

},'muteAll':function(_0x566bb0){
this['muteSFX'](_0x566bb0),this['muteBGM'](_0x566bb0);

},'unmuteAll':function(_0xf156ca){
this['unlockWebAudio'](),this['unmuteSFX'](_0xf156ca),this['unmuteBGM'](_0xf156ca);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x2eed74;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x5707f3=this['bgmPlayer']['jukeboxPlayer'];
if(_0x5707f3){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x2eed74=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x41ac7d=0.1;
ig['ua']['mobile']&&(_0x41ac7d=0.115,ig['ua']['android']&&(_0x41ac7d=0.45,_0x2eed74&&(_0x41ac7d=0.3))),_0x5707f3['settings']['spritemap']['music']&&(_0x2eed74=_0x5707f3['settings']['spritemap']['music']['end']-_0x41ac7d,_0x5707f3['getCurrentTime']()>=_0x2eed74&&(_0x2eed74=_0x5707f3['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x5707f3['play'](_0x2eed74,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x41ac7d)):_0x5707f3['setCurrentTime'](_0x2eed74)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x2eed74=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x41ac7d=0.1,ig['ua']['mobile']&&(_0x41ac7d=0.115,ig['ua']['android']&&(_0x41ac7d=0.45,_0x2eed74&&(_0x41ac7d=0.3))),_0x5707f3=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x5707f3=0.05),ig['music']['currentTrack']&&(_0x2eed74=ig['music']['currentTrack']['duration']-_0x41ac7d,ig['music']['currentTrack']['currentTime']>=_0x2eed74&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x5707f3,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x41ac7d)):ig['music']['currentTrack']['currentTime']=_0x5707f3)));

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.visibility-handler')['requires']('plugins.audio.sound-handler')['defines'](function(){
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
var _0x18ca41=null;
return this['browserPrefixes']['forEach'](function(_0x4446ef){
if(this['getHiddenPropertyName'](_0x4446ef)in document)return _0x18ca41=_0x4446ef;

}['bind'](this)),_0x18ca41;

},'getHiddenPropertyName':function(_0x43ecc6){
return _0x43ecc6?_0x43ecc6+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x508a01){
return(_0x508a01?_0x508a01:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x4b2a75){
return _0x4b2a75?_0x4b2a75+'VisibilityState':'visibilityState';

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

},'focus':function(_0x134312){
window['focus']&&_0x134312&&window['focus']();

},'handleDelayedEvent':function(_0x45ca3b){
if(!this['hasView']()||'pause'===_0x45ca3b['type']||'pageHide'===_0x45ca3b['type']||'blur'===_0x45ca3b['type']||'focusout'===_0x45ca3b['type']){
if('blur'===_0x45ca3b['type']||'focusout'===_0x45ca3b['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x45ca3b);

}if('focus'===_0x45ca3b['type']||'focusin'===_0x45ca3b['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x45ca3b);

},'startDelayedEventHandler':function(_0x4ecf24){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x5dfecc){
this['handleDelayedEvent'](_0x5dfecc);

}['bind'](this,_0x4ecf24),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x4ecf24):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x3f1dfd){
this['handleDelayedEvent'](_0x3f1dfd);

}['bind'](this,_0x4ecf24),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x4ecf24):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x56890f){
this['handleDelayedEvent'](_0x56890f);

}['bind'](this,_0x4ecf24),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x4ecf24);

},'onChange':function(_0x2270e0){
this['startDelayedEventHandler'](_0x2270e0);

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

},'isSet':function(_0x12bd00){
return null!==this['get'](_0x12bd00);

},'initUnset':function(_0x2ae28c,_0x2d1353){
null===this['get'](_0x2ae28c)&&this['set'](_0x2ae28c,_0x2d1353);

},'get':function(_0x413004){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x413004));

}catch(_0x37ba37){
return window['localStorage']['getItem'](_0x413004);

}
},'getInt':function(_0x30b8ae){
return~~this['get'](_0x30b8ae);

},'getFloat':function(_0x22cfe1){
return parseFloat(this['get'](_0x22cfe1));

},'getBool':function(_0x353148){
return!!this['get'](_0x353148);

},'key':function(_0x3c5be9){
return this['isCapable']()?window['localStorage']['key'](_0x3c5be9):null;

},'set':function(_0x5af1ef,_0x2109f2){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x5af1ef,JSON['stringify'](_0x2109f2));

}catch(_0x3259c3){
console['log'](_0x3259c3);

}
},'setHighest':function(_0x80cc4,_0x392f61){
_0x392f61>this['getFloat'](_0x80cc4)&&this['set'](_0x80cc4,_0x392f61);

},'remove':function(_0x150200){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x150200);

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
for(var _0xd4af71 in this['bindings']){
this[_0xd4af71]=_0xd4af71;
for(var _0x19ea1d=0x0;
_0x19ea1d<this['bindings'][_0xd4af71]['length'];
_0x19ea1d++)ig['input']['bind'](this['bindings'][_0xd4af71][_0x19ea1d],_0xd4af71);

}
},'getLast':function(){
return this['pos'];

},'getPos':function(){
return this['pos']['set'](ig['input']['mouse']['x']/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']),this['pos']['clone']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'jump':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'moveright':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'moveleft':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'shoot':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x5c3552 in this['bindings']){
this[_0x5c3552]=_0x5c3552;
for(var _0x203f96=0x0;
_0x203f96<this['bindings'][_0x5c3552]['length'];
_0x203f96++)ig['input']['bind'](this['bindings'][_0x5c3552][_0x203f96],_0x5c3552);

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
var _0x34032d=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x34032d&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x34032d;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x165909){
return'object'==typeof _0x165909?_0x165909['pressed']:0x1==_0x165909;

},'buttonDown':function(_0x2afca5){
if(_0x2afca5=this['bindings'][_0x2afca5])this['states'][_0x2afca5]=!0x0,this['downLocks'][_0x2afca5]||(this['presses'][_0x2afca5]=!0x0,this['downLocks'][_0x2afca5]=!0x0);

},'buttonUp':function(_0x68f369){
if((_0x68f369=this['bindings'][_0x68f369])&&this['downLocks'][_0x68f369]&&!this['upLocks'][_0x68f369])this['states'][_0x68f369]=!0x1,this['releases'][_0x68f369]=!0x0,this['upLocks'][_0x68f369]=!0x0;

},'clearPressed':function(){
for(var _0x480aa0 in this['releases'])this['states'][_0x480aa0]=!0x1,this['downLocks'][_0x480aa0]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x59398a,_0x1b94d7){
this['bindings'][_0x59398a]=_0x1b94d7;

},'unbind':function(_0x557300){
this['releases'][this['bindings'][_0x557300]]=!0x0,this['bindings'][_0x557300]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x3f0157){
return this['states'][_0x3f0157];

},'pressed':function(_0x4b8b32){
return this['presses'][_0x4b8b32];

},'released':function(_0x4ed12d){
return this['releases'][_0x4ed12d];

},'clamp':function(_0x1c43f4,_0x446f66,_0x4f8193){
return _0x1c43f4<_0x446f66?_0x446f66:_0x1c43f4>_0x4f8193?_0x4f8193:_0x1c43f4;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x4eeb0c in this['bindings']){
for(var _0x175ad5=!0x1,_0x50d9ac=0x0;
_0x50d9ac<this['list']['length'];
_0x50d9ac++){
var _0x42232e=this['list'][_0x50d9ac];
if(_0x42232e&&_0x42232e['buttons']&&this['buttonPressed'](_0x42232e['buttons'][_0x4eeb0c])){
_0x175ad5=!0x0;
break;

}
}_0x175ad5?this['buttonDown'](_0x4eeb0c):this['buttonUp'](_0x4eeb0c);

}for(_0x50d9ac=0x0;
_0x50d9ac<this['list']['length'];
_0x50d9ac++)if((_0x42232e=this['list'][_0x50d9ac])&&_0x42232e['axes']){
_0x4eeb0c=_0x42232e['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x175ad5=_0x42232e['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x4cd204=_0x42232e['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x42232e=_0x42232e['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x4eeb0c)?0x0:_0x4eeb0c,this['leftStick']['y']+=isNaN(_0x175ad5)?0x0:_0x175ad5,this['rightStick']['x']+=isNaN(_0x4cd204)?0x0:_0x4cd204,this['rightStick']['y']+=isNaN(_0x42232e)?0x0:_0x42232e;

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
for(var _0x3a6670 in this['bindings'])for(var _0x440cd6=0x0;
_0x440cd6<this['bindings'][_0x3a6670]['length'];
_0x440cd6++)ig['gamepadInput']['bind'](this['bindings'][_0x3a6670][_0x440cd6],_0x3a6670);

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
for(var _0x303a76=[],_0x17c9e5=0x0;
_0x17c9e5<ig['multitouchInput']['touches']['length'];
_0x17c9e5++){
var _0x54ddab=ig['multitouchInput']['touches'][_0x17c9e5];
_0x303a76['push']({
'x':_0x54ddab['x'],'y':_0x54ddab['y']
});

}return _0x303a76;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x17d987){
if(ig['ua']['touchDevice']){
var _0x28be23=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2b571=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x28be23=ig['system']['scale']*(_0x28be23/ ig['system']['realWidth']),_0x2b571=ig['system']['scale']*(_0x2b571/ ig['system']['realHeight']);
if(_0x17d987['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x17d987['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0xc9f24a={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xc9f24a=ig['system']['canvas']['getBoundingClientRect']());
for(var _0xe29744=0x0;
_0xe29744<_0x17d987['touches']['length'];
_0xe29744++){
var _0x496a1a=_0x17d987['touches'][_0xe29744];
_0x496a1a&&this['touches']['push']({
'x':(_0x496a1a['clientX']-_0xc9f24a['left'])/_0x28be23,'y':(_0x496a1a['clientY']-_0xc9f24a['top'])/_0x2b571
});

}
}else this['windowMove'](_0x17d987);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x356f12){

}
},'touchdown':function(_0x2c27e0){
var _0x25fbd2=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x9a605d=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x25fbd2=ig['system']['scale']*(_0x25fbd2/ ig['system']['realWidth']),_0x9a605d=ig['system']['scale']*(_0x9a605d/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x2c27e0);
else{
if(ig['ua']['touchDevice']&&_0x2c27e0['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x2c27e0['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x53de88={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x53de88=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x135671=0x0;
_0x135671<_0x2c27e0['touches']['length'];
_0x135671++){
var _0x549337=_0x2c27e0['touches'][_0x135671];
_0x549337&&this['touches']['push']({
'x':(_0x549337['clientX']-_0x53de88['left'])/_0x25fbd2,'y':(_0x549337['clientY']-_0x53de88['top'])/_0x9a605d
});

}
}
}
},'touchup':function(_0x1a3e2f){
var _0x3820f1=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x3820f1=ig['system']['scale']*(_0x3820f1/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x1a3e2f);
else{
this['lastEventUp']=_0x1a3e2f;
var _0x45ec62={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x45ec62=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x1a3e2f=(_0x1a3e2f['changedTouches'][0x0]['clientX']-_0x45ec62['left'])/_0x3820f1;
for(_0x3820f1=0x0;
_0x3820f1<this['touches']['length'];
_0x3820f1++)this['touches'][_0x3820f1]['x']>=_0x1a3e2f-0x28&&this['touches'][_0x3820f1]['x']<=_0x1a3e2f+0x28&&this['touches']['splice'](_0x3820f1,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5deb65){

}
},'windowKeyDown':function(_0x3aef8b){
var _0x39c600=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5cee5a=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x39c600=ig['system']['scale']*(_0x39c600/ ig['system']['realWidth']),_0x5cee5a=ig['system']['scale']*(_0x5cee5a/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x40f037={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x40f037=ig['system']['canvas']['getBoundingClientRect']()),_0x3aef8b=_0x3aef8b['changedTouches']?_0x3aef8b['changedTouches']:[_0x3aef8b];
for(var _0x25ff95=0x0;
_0x25ff95<_0x3aef8b['length'];
++_0x25ff95){
for(var _0x3ebcfd=_0x3aef8b[_0x25ff95],_0x42bbb5='undefined'!=typeof _0x3ebcfd['identifier']?_0x3ebcfd['identifier']:'undefined'!=typeof _0x3ebcfd['pointerId']?_0x3ebcfd['pointerId']:0x1,_0x248f7e=(_0x3ebcfd['clientX']-_0x40f037['left'])/_0x39c600,_0x3ebcfd=(_0x3ebcfd['clientY']-_0x40f037['top'])/_0x5cee5a,_0x1f13d1=0x0;
_0x1f13d1<this['touches']['length'];
++_0x1f13d1)this['touches'][_0x1f13d1]['identifier']==_0x42bbb5&&this['touches']['splice'](_0x1f13d1,0x1);
this['touches']['push']({
'x':_0x248f7e,'y':_0x3ebcfd,'identifier':_0x42bbb5
});

}for(_0x39c600=0x0;
_0x39c600<this['touches']['length'];
_0x39c600++);

}
},'windowKeyUp':function(_0xf15835){
_0xf15835='undefined'!=typeof _0xf15835['identifier']?_0xf15835['identifier']:'undefined'!=typeof _0xf15835['pointerId']?_0xf15835['pointerId']:0x1;
for(var _0x2ff96e=0x0;
_0x2ff96e<this['touches']['length'];
++_0x2ff96e)this['touches'][_0x2ff96e]['identifier']==_0xf15835&&this['touches']['splice'](_0x2ff96e,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1c61cf){

}
},'windowMove':function(_0x537a27){
var _0x13e281=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x345714=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x13e281=ig['system']['scale']*(_0x13e281/ ig['system']['realWidth']),_0x345714=ig['system']['scale']*(_0x345714/ ig['system']['realHeight']),_0x51fcd6={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x51fcd6=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x50265f='undefined'!=typeof _0x537a27['identifier']?_0x537a27['identifier']:'undefined'!=typeof _0x537a27['pointerId']?_0x537a27['pointerId']:0x1,_0x48d5c8=0x0;
_0x48d5c8<this['touches']['length'];
++_0x48d5c8)if(this['touches'][_0x48d5c8]['identifier']==_0x50265f){
var _0x25464b=(_0x537a27['clientY']-_0x51fcd6['top'])/_0x345714;
this['touches'][_0x48d5c8]['x']=(_0x537a27['clientX']-_0x51fcd6['left'])/_0x13e281,this['touches'][_0x48d5c8]['y']=_0x25464b;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5365d3){

}
},'clear':function(){
for(var _0x3ea262=0x0;
_0x3ea262<this['released']['length'];
++_0x3ea262)this['released'][_0x3ea262]&&(this['released']['splice'](_0x3ea262,0x1),_0x3ea262--);

},'pollMultitouch':function(_0x567a31){
!this['multitouchCapable']&&0x1<_0x567a31&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x134fb5,_0x131a6f){
for(var _0x47aa32=0x0;
_0x47aa32<_0x131a6f['length'];
_0x47aa32++)for(var _0x2bd17b=0x0;
_0x2bd17b<_0x134fb5['length'];
_0x2bd17b++)_0x134fb5[_0x2bd17b]['identifier']===_0x131a6f[_0x47aa32]['identifier']&&(_0x134fb5['splice'](_0x2bd17b,0x1),_0x2bd17b--);

},'updateSizeProperties':function(){
var _0x194bdd=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x4ba5ab=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x194bdd/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0x4ba5ab/ ig['system']['realHeight']);

},'upgrade':function(_0x4fad1b,_0x21c3b9,_0x5a56e2){
var _0x3baf33={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3baf33=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x4197e1=(_0x5a56e2['clientX']-_0x3baf33['left'])/this['scaleX'],_0x3baf33=(_0x5a56e2['clientY']-_0x3baf33['top'])/this['scaleY'],_0x5cf583=0x0;
_0x5cf583<_0x4fad1b['length'];
_0x5cf583++)if(void 0x0!==typeof _0x4fad1b[_0x5cf583]['identifier']&&void 0x0!==typeof _0x5a56e2['identifier']&&_0x5a56e2['identifier']===_0x4fad1b[_0x5cf583]['identifier']){
_0x4fad1b['splice'](_0x5cf583,0x1),_0x21c3b9['push']({
'identifier':_0x5a56e2['identifier'],'x':_0x4197e1,'y':_0x3baf33
});
break;

}
},'updateArray':function(_0x4b94c7,_0x4ac5a8){
var _0x3e1651={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3e1651=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x1fab36=(_0x4ac5a8['clientX']-_0x3e1651['left'])/this['scaleX'],_0x3e1651=(_0x4ac5a8['clientY']-_0x3e1651['top'])/this['scaleY'],_0x34467a=0x0;
_0x34467a<_0x4b94c7['length'];
_0x34467a++)if(void 0x0!==typeof _0x4b94c7[_0x34467a]['identifier']&&void 0x0!==typeof _0x4ac5a8['identifier']&&_0x4ac5a8['identifier']===_0x4b94c7[_0x34467a]['identifier']){
_0x4b94c7[_0x34467a]['x']=_0x1fab36,_0x4b94c7[_0x34467a]['y']=_0x3e1651;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x612559,_0xec6f55){
null===this['get'](_0x612559)&&this['set'](_0x612559,_0xec6f55);

},'set':function(_0x126094,_0x179c04){
this['tempData'][_0x126094]=JSON['stringify'](_0x179c04);

},'setHighest':function(_0x424730,_0x4f8971){
_0x4f8971>this['getFloat'](_0x424730)&&this['set'](_0x424730,_0x4f8971);

},'get':function(_0x48be8c){
return'undefined'==typeof this['tempData'][_0x48be8c]?null:JSON['parse'](this['tempData'][_0x48be8c]);

},'getInt':function(_0x3b70ab){
return~~this['get'](_0x3b70ab);

},'getFloat':function(_0x205a1e){
return parseFloat(this['get'](_0x205a1e));

},'getBool':function(_0x13fc82){
return!!this['get'](_0x13fc82);

},'isSet':function(_0x46e579){
return null!==this['get'](_0x46e579);

},'remove':function(_0x4327bd){
delete this['tempData'][_0x4327bd];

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

}catch(_0x298c38){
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

},'press':function(_0x24c6a3){
return ig['input']['pressed'](_0x24c6a3)||this['gamepad']&&this['gamepad']['press'](_0x24c6a3)?!0x0:!0x1;

},'held':function(_0x52370b){
return ig['input']['state'](_0x52370b)||this['gamepad']&&this['gamepad']['state'](_0x52370b)?!0x0:!0x1;

},'release':function(_0xccc3e5){
return ig['input']['released'](_0xccc3e5)||this['gamepad']&&this['gamepad']['released'](_0xccc3e5)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0xd9d01e,_0x5ca8af,_0x8551e7,_0x1ca538,_0x3bf3e9){
return _0xd9d01e['x']>_0x5ca8af+_0x1ca538||_0xd9d01e['x']<_0x5ca8af||_0xd9d01e['y']>_0x8551e7+_0x3bf3e9||_0xd9d01e['y']<_0x8551e7?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x3b49d4){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0xaf4ccd){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0xaf4ccd):null;

},'storageGet':function(_0x46934b){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x46934b):null;

},'storageSet':function(_0x3be358,_0x162ff4){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x3be358,_0x162ff4):null;

},'assert':function(_0x339692,_0x15b93b,_0x5841b4){
if(_0x15b93b!==_0x5841b4)throw'actualValue:'+_0x15b93b+'\x20not\x20equal\x20to\x20testValue:'+_0x5841b4+'\x20at\x20'+_0x339692;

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
var _0x570b5c=this['storage']['get'](this['storageName']);
if(null===_0x570b5c||'undefined'===typeof _0x570b5c)_0x570b5c=this['initData']();
for(var _0x10eb3d in _0x570b5c)this['sessionData'][_0x10eb3d]=_0x570b5c[_0x10eb3d];
this['storage']['set'](this['storageName'],_0x570b5c);

},ig['Game']['prototype']['saveAll']=function(){
var _0x17759c=this['storage']['get'](this['storageName']),_0x3a506e;
for(_0x3a506e in _0x17759c)_0x17759c[_0x3a506e]=this['sessionData'][_0x3a506e];
this['storage']['set'](this['storageName'],_0x17759c);

},ig['Game']['prototype']['load']=function(_0x5e8c4c){
return this['storage']['get'](this['storageName'])[_0x5e8c4c];

},ig['Game']['prototype']['save']=function(_0x503cd2,_0x19b7b3){
var _0x279ae3=this['storage']['get'](this['storageName']);
_0x279ae3[_0x503cd2]=_0x19b7b3,this['storage']['set'](this['storageName'],_0x279ae3);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','titleLoading':new ig['Image']('media/graphics/splash/title-loading.png'),'loadingBar':new ig['Image']('media/graphics/splash/loading-bar.png'),'loadingFill':new ig['Image']('media/graphics/splash/loading-fill.png'),'gradientColorStop1':'#38AEF8','gradientColorStop2':'#8EDDFE','init':function(_0x2fdeb9,_0x3b6ea8){
this['parent'](_0x2fdeb9,_0x3b6ea8),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent'](),this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame),this['draw']();

},'tapToStartDiv':function(_0x41447f){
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
\x20font-family:\x20archivo-black;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>',(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x52f409){
console['log'](_0x52f409);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x41447f&&_0x41447f();

});

}
},'animate':function(){
ig['Timer']['step']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['font']='27px\x20archivo-black',ig['system']['context']['fillText']('archivo-black',-0x64,-0x64),ig['system']['context']['font']='27px\x20infinite-justice',ig['system']['context']['fillText']('infinite-justice',-0x64,-0x64),ig['system']['context']['save']();
var _0x1a0dcc=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x1a0dcc['addColorStop'](0x0,this['gradientColorStop1']),_0x1a0dcc['addColorStop'](0x1,this['gradientColorStop2']),ig['system']['context']['fillStyle']=_0x1a0dcc,ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['titleLoading']['draw'](0.5*ig['system']['width']-0.5*this['titleLoading']['width'],0.4*ig['system']['height']-0.5*this['titleLoading']['height']),this['loadingBar']['draw'](0.5*ig['system']['width']-0.5*this['loadingBar']['width'],0.7*ig['system']['height']-0.5*this['loadingBar']['height']),ig['system']['context']['drawImage'](this['loadingFill']['data'],0.5*ig['system']['width']-0.5*this['loadingBar']['width'],0.7*ig['system']['height']-0.5*this['loadingBar']['height'],this['loadingBar']['width']*this['_drawStatus'],this['loadingBar']['height']),ig['system']['context']['restore'](),this['drawVersion']();

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x5742d2=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x5742d2['save'](),_0x5742d2['textBaseline']='bottom',_0x5742d2['textAlign']='left',_0x5742d2['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x5742d2['fillStyle']=fillStyle||'#ffffff',_0x5742d2['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x5742d2['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x43b79d){
for(var _0x4a0bf2=0x0;
_0x4a0bf2<this['length'];
++_0x4a0bf2)if(this[_0x4a0bf2]===_0x43b79d)return _0x4a0bf2;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x911069=[],_0x38ec00=0x0;
_0x38ec00<this['tweens']['length'];
_0x38ec00++)this['tweens'][_0x38ec00]['update'](),this['tweens'][_0x38ec00]['complete']||_0x911069['push'](this['tweens'][_0x38ec00]);
this['tweens']=_0x911069;

}
},ig['Entity']['prototype']['tween']=function(_0xdc2754,_0x596d6c,_0x68fd94){
return _0xdc2754=new ig['Tween'](this,_0xdc2754,_0x596d6c,_0x68fd94),this['tweens']['push'](_0xdc2754),_0xdc2754;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x48bce2=0x0;
_0x48bce2<this['tweens']['length'];
_0x48bce2++)this['tweens'][_0x48bce2]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x547ad9=0x0;
_0x547ad9<this['tweens']['length'];
_0x547ad9++)this['tweens'][_0x547ad9]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x524c6c){
for(var _0xfe9daa=0x0;
_0xfe9daa<this['tweens']['length'];
_0xfe9daa++)this['tweens'][_0xfe9daa]['stop'](_0x524c6c);

},ig['Tween']=function(_0x9564c5,_0x38052a,_0x36eb61,_0x621405){
var _0x296b2d={

},_0x7f5c7d={

},_0x3c60e6={

},_0x193bb8=0x0,_0x5bc1e9=!0x1,_0x44cbdc=!0x1,_0x397c20=!0x1;
this['duration']=_0x36eb61,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x621405),this['loopNum']=this['loopCount'],this['chain']=function(_0x4c9555){
_0x397c20=_0x4c9555;

},this['initEnd']=function(_0x57c28e,_0x4d4662,_0x284a94){
if('object'!==typeof _0x4d4662[_0x57c28e])_0x284a94[_0x57c28e]=_0x4d4662[_0x57c28e];
else{
for(subprop in _0x4d4662[_0x57c28e])_0x284a94[_0x57c28e]||(_0x284a94[_0x57c28e]={

}),this['initEnd'](subprop,_0x4d4662[_0x57c28e],_0x284a94[_0x57c28e]);

}
},this['initStart']=function(_0xa91c3e,_0x275895,_0x256eb9,_0x3378e4){
if('object'!==typeof _0x256eb9[_0xa91c3e])'undefined'!==typeof _0x275895[_0xa91c3e]&&(_0x3378e4[_0xa91c3e]=_0x256eb9[_0xa91c3e]);
else{
for(subprop in _0x256eb9[_0xa91c3e])_0x3378e4[_0xa91c3e]||(_0x3378e4[_0xa91c3e]={

}),'undefined'!==typeof _0x275895[_0xa91c3e]&&this['initStart'](subprop,_0x275895[_0xa91c3e],_0x256eb9[_0xa91c3e],_0x3378e4[_0xa91c3e]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x193bb8=0x0,-0x1==_0x9564c5['tweens']['indexOf'](this)&&_0x9564c5['tweens']['push'](this),_0x44cbdc=!0x0,_0x5bc1e9=new ig['Timer']();
for(var _0x4bb759 in _0x38052a)this['initEnd'](_0x4bb759,_0x38052a,_0x7f5c7d);
for(_0x4bb759 in _0x7f5c7d)this['initStart'](_0x4bb759,_0x7f5c7d,_0x9564c5,_0x296b2d),this['initDelta'](_0x4bb759,_0x3c60e6,_0x9564c5,_0x7f5c7d);

},this['initDelta']=function(_0x17c118,_0x38f4b6,_0x3881a0,_0x2307c4){
if('object'!==typeof _0x2307c4[_0x17c118])_0x38f4b6[_0x17c118]=_0x2307c4[_0x17c118]-_0x3881a0[_0x17c118];
else{
for(subprop in _0x2307c4[_0x17c118])_0x38f4b6[_0x17c118]||(_0x38f4b6[_0x17c118]={

}),this['initDelta'](subprop,_0x38f4b6[_0x17c118],_0x3881a0[_0x17c118],_0x2307c4[_0x17c118]);

}
},this['propUpdate']=function(_0x14e0cf,_0x83d3f8,_0x354585,_0x57637d,_0x444c4b){
if('object'!==typeof _0x354585[_0x14e0cf])_0x83d3f8[_0x14e0cf]='undefined'!=typeof _0x354585[_0x14e0cf]?_0x354585[_0x14e0cf]+_0x57637d[_0x14e0cf]*_0x444c4b:_0x83d3f8[_0x14e0cf];
else{
for(subprop in _0x354585[_0x14e0cf])this['propUpdate'](subprop,_0x83d3f8[_0x14e0cf],_0x354585[_0x14e0cf],_0x57637d[_0x14e0cf],_0x444c4b);

}
},this['propSet']=function(_0x5d11f8,_0x27e796,_0x4f1d05){
if('object'!==typeof _0x27e796[_0x5d11f8])_0x4f1d05[_0x5d11f8]=_0x27e796[_0x5d11f8];
else{
for(subprop in _0x27e796[_0x5d11f8])_0x4f1d05[_0x5d11f8]||(_0x4f1d05[_0x5d11f8]={

}),this['propSet'](subprop,_0x27e796[_0x5d11f8],_0x4f1d05[_0x5d11f8]);

}
},this['update']=function(){
if(!_0x44cbdc)return!0x1;
if(this['delay']){
if(_0x5bc1e9['delta']()<this['delay'])return;
this['delay']=0x0,_0x5bc1e9['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x5c02a7=(_0x5bc1e9['delta']()+_0x193bb8)/this['duration'],_0x5c02a7=0x1<_0x5c02a7?0x1:_0x5c02a7,_0x9efad1=this['easing'](_0x5c02a7);
for(property in _0x3c60e6)this['propUpdate'](property,_0x9564c5,_0x296b2d,_0x3c60e6,_0x9efad1);
if(0x1<=_0x5c02a7){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x397c20&&_0x397c20['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x296b2d)this['propSet'](property,_0x296b2d,_0x9564c5);
_0x193bb8=0x0,_0x5bc1e9['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x5c02a7={

},_0x9efad1={

},ig['merge'](_0x5c02a7,_0x7f5c7d),ig['merge'](_0x9efad1,_0x296b2d),ig['merge'](_0x296b2d,_0x5c02a7),ig['merge'](_0x7f5c7d,_0x9efad1);
for(property in _0x7f5c7d)this['initDelta'](property,_0x3c60e6,_0x9564c5,_0x7f5c7d);
_0x193bb8=0x0,_0x5bc1e9['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x5bc1e9&&_0x5bc1e9['delta']&&(_0x193bb8+=_0x5bc1e9['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x5bc1e9&&_0x5bc1e9['reset']&&_0x5bc1e9['reset']();

},this['stop']=function(_0x49f884){
_0x49f884&&(this['loop']=this['complete']=this['paused']=!0x1,_0x193bb8+=_0x36eb61,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x27d386){
return _0x27d386;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x50fd52){
return _0x50fd52*_0x50fd52;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x41d017){
return-_0x41d017*(_0x41d017-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x234fcb){
return 0x1>(_0x234fcb*=0x2)?0.5*_0x234fcb*_0x234fcb:-0.5*(--_0x234fcb*(_0x234fcb-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x310e5f){
return _0x310e5f*_0x310e5f*_0x310e5f;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x1aeef2){
return--_0x1aeef2*_0x1aeef2*_0x1aeef2+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x1b3460){
return 0x1>(_0x1b3460*=0x2)?0.5*_0x1b3460*_0x1b3460*_0x1b3460:0.5*((_0x1b3460-=0x2)*_0x1b3460*_0x1b3460+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0xb8d6f8){
return _0xb8d6f8*_0xb8d6f8*_0xb8d6f8*_0xb8d6f8;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x52ac33){
return-(--_0x52ac33*_0x52ac33*_0x52ac33*_0x52ac33-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0xccb987){
return 0x1>(_0xccb987*=0x2)?0.5*_0xccb987*_0xccb987*_0xccb987*_0xccb987:-0.5*((_0xccb987-=0x2)*_0xccb987*_0xccb987*_0xccb987-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x2731bd){
return _0x2731bd*_0x2731bd*_0x2731bd*_0x2731bd*_0x2731bd;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x282866){
return(_0x282866-=0x1)*_0x282866*_0x282866*_0x282866*_0x282866+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x5cce98){
return 0x1>(_0x5cce98*=0x2)?0.5*_0x5cce98*_0x5cce98*_0x5cce98*_0x5cce98*_0x5cce98:0.5*((_0x5cce98-=0x2)*_0x5cce98*_0x5cce98*_0x5cce98*_0x5cce98+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x3aa8a2){
return-Math['cos'](_0x3aa8a2*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x5bc51b){
return Math['sin'](_0x5bc51b*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x5aebf0){
return-0.5*(Math['cos'](Math['PI']*_0x5aebf0)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x3ad72b){
return 0x0==_0x3ad72b?0x0:Math['pow'](0x2,0xa*(_0x3ad72b-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x450b64){
return 0x1==_0x450b64?0x1:-Math['pow'](0x2,-0xa*_0x450b64)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x54d029){
return 0x0==_0x54d029?0x0:0x1==_0x54d029?0x1:0x1>(_0x54d029*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x54d029-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x54d029-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x16f04e){
return-(Math['sqrt'](0x1-_0x16f04e*_0x16f04e)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x347d36){
return Math['sqrt'](0x1- --_0x347d36*_0x347d36);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x469b3b){
return 0x1>(_0x469b3b/=0.5)?-0.5*(Math['sqrt'](0x1-_0x469b3b*_0x469b3b)-0x1):0.5*(Math['sqrt'](0x1-(_0x469b3b-=0x2)*_0x469b3b)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x231aa4){
var _0x1dd067,_0x3f158f=0.1,_0x1ad1cf=0.4;
if(0x0==_0x231aa4)return 0x0;
if(0x1==_0x231aa4)return 0x1;
return _0x1ad1cf||(_0x1ad1cf=0.3),!_0x3f158f||0x1>_0x3f158f?(_0x3f158f=0x1,_0x1dd067=_0x1ad1cf/0x4):_0x1dd067=_0x1ad1cf/(0x2*Math['PI'])*Math['asin'](0x1/_0x3f158f),-(_0x3f158f*Math['pow'](0x2,0xa*(_0x231aa4-=0x1))*Math['sin'](0x2*(_0x231aa4-_0x1dd067)*Math['PI']/_0x1ad1cf));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x1cf993){
var _0x588685,_0x40299b=0.1,_0x2dd20e=0.4;
if(0x0==_0x1cf993)return 0x0;
if(0x1==_0x1cf993)return 0x1;
return _0x2dd20e||(_0x2dd20e=0.3),!_0x40299b||0x1>_0x40299b?(_0x40299b=0x1,_0x588685=_0x2dd20e/0x4):_0x588685=_0x2dd20e/(0x2*Math['PI'])*Math['asin'](0x1/_0x40299b),_0x40299b*Math['pow'](0x2,-0xa*_0x1cf993)*Math['sin'](0x2*(_0x1cf993-_0x588685)*Math['PI']/_0x2dd20e)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x285e59){
var _0xc677f7,_0x33b95d=0.1,_0x310648=0.4;
if(0x0==_0x285e59)return 0x0;
if(0x1==_0x285e59)return 0x1;
return _0x310648||(_0x310648=0.3),!_0x33b95d||0x1>_0x33b95d?(_0x33b95d=0x1,_0xc677f7=_0x310648/0x4):_0xc677f7=_0x310648/(0x2*Math['PI'])*Math['asin'](0x1/_0x33b95d),0x1>(_0x285e59*=0x2)?-0.5*_0x33b95d*Math['pow'](0x2,0xa*(_0x285e59-=0x1))*Math['sin'](0x2*(_0x285e59-_0xc677f7)*Math['PI']/_0x310648):0.5*_0x33b95d*Math['pow'](0x2,-0xa*(_0x285e59-=0x1))*Math['sin'](0x2*(_0x285e59-_0xc677f7)*Math['PI']/_0x310648)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x10ee63){
return _0x10ee63*_0x10ee63*(2.70158*_0x10ee63-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x5d5a64){
return(_0x5d5a64-=0x1)*_0x5d5a64*(2.70158*_0x5d5a64+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x7bedfe){
return 0x1>(_0x7bedfe*=0x2)?0.5*_0x7bedfe*_0x7bedfe*(3.5949095*_0x7bedfe-2.5949095):0.5*((_0x7bedfe-=0x2)*_0x7bedfe*(3.5949095*_0x7bedfe+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x2e2b75){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x2e2b75);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x3b3d25){
return(_0x3b3d25/=0x1)<0x1/2.75?7.5625*_0x3b3d25*_0x3b3d25:_0x3b3d25<0x2/2.75?7.5625*(_0x3b3d25-=1.5/2.75)*_0x3b3d25+0.75:_0x3b3d25<2.5/2.75?7.5625*(_0x3b3d25-=2.25/2.75)*_0x3b3d25+0.9375:7.5625*(_0x3b3d25-=2.625/2.75)*_0x3b3d25+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x2c7039){
return 0.5>_0x2c7039?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x2c7039):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x2c7039-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x5040f4,_0x1e1912){
var _0x2c4733=_0x5040f4['length']-0x1,_0x5e7349=_0x2c4733*_0x1e1912,_0x223a02=Math['floor'](_0x5e7349),_0x42d966=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x1e1912?_0x42d966(_0x5040f4[0x0],_0x5040f4[0x1],_0x5e7349):0x1<_0x1e1912?_0x42d966(_0x5040f4[_0x2c4733],_0x5040f4[_0x2c4733-0x1],_0x2c4733-_0x5e7349):_0x42d966(_0x5040f4[_0x223a02],_0x5040f4[_0x223a02+0x1>_0x2c4733?_0x2c4733:_0x223a02+0x1],_0x5e7349-_0x223a02);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x1be5a9){
this['standing']=!0x1,_0x1be5a9['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x1be5a9['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x1be5a9['collision']['slope']){
var _0x2686f3=_0x1be5a9['collision']['slope'];
if(0x0<this['bounciness']){
var _0x1acff4=this['vel']['x']*_0x2686f3['nx']+this['vel']['y']*_0x2686f3['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x2686f3['nx']*_0x1acff4)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x2686f3['ny']*_0x1acff4)*this['bounciness'];

}else _0x1acff4=(this['vel']['x']*_0x2686f3['x']+this['vel']['y']*_0x2686f3['y'])/(_0x2686f3['x']*_0x2686f3['x']+_0x2686f3['y']*_0x2686f3['y']),this['vel']['x']=_0x2686f3['x']*_0x1acff4,this['vel']['y']=_0x2686f3['y']*_0x1acff4,_0x2686f3=Math['atan2'](_0x2686f3['x'],_0x2686f3['y']),_0x2686f3>this['slopeStanding']['min']&&_0x2686f3<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x1be5a9['pos']['x'],this['pos']['y']=_0x1be5a9['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x400def){
for(var _0x375d49=0x0;
_0x375d49<this['length'];
++_0x375d49)if(this[_0x375d49]===_0x400def)return _0x375d49;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x2ab5c5){
this['_tweens']['push'](_0x2ab5c5);

},'remove':function(_0x40df05){
_0x40df05=this['_tweens']['indexOf'](_0x40df05),-0x1!==_0x40df05&&this['_tweens']['splice'](_0x40df05,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x51d3fc=0x0,_0x2e4376=null;
_0x51d3fc<this['_tweens']['length'];
)_0x2e4376=this['_tweens'][_0x51d3fc],_0x2e4376['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x2e4376),_0x2e4376['pause']()),_0x51d3fc++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x512733=0x0;
_0x512733<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x512733]['resume'](),_0x512733++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x326ac7,_0x422332){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x29fa55=0x0;
for(_0x326ac7=void 0x0!==_0x326ac7?_0x326ac7:ig['game']['tweens']['now']();
_0x29fa55<this['_tweens']['length'];
)this['_tweens'][_0x29fa55]['update'](_0x326ac7)||_0x422332?_0x29fa55++:this['_tweens']['splice'](_0x29fa55,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x472f0b){
this['_object']=_0x472f0b;

},'to':function(_0x4fb9d0,_0x5628a5){
return this['_valuesEnd']=_0x4fb9d0,void 0x0!==_0x5628a5&&(this['_duration']=_0x5628a5),this;

},'start':function(_0x1a3110){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x1a3110?_0x1a3110:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x2bd5b9 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x2bd5b9]instanceof Array){
if(0x0===this['_valuesEnd'][_0x2bd5b9]['length'])continue;
this['_valuesEnd'][_0x2bd5b9]=[this['_object'][_0x2bd5b9]]['concat'](this['_valuesEnd'][_0x2bd5b9]);

}void 0x0!==this['_object'][_0x2bd5b9]&&(this['_valuesStart'][_0x2bd5b9]=this['_object'][_0x2bd5b9],!0x1===this['_valuesStart'][_0x2bd5b9]instanceof Array&&(this['_valuesStart'][_0x2bd5b9]*=0x1),this['_valuesStartRepeat'][_0x2bd5b9]=this['_valuesStart'][_0x2bd5b9]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x5e6e9b=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x5e6e9b,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0xab6fb4=0x0,_0x5e0fce=this['_chainedTweens']['length'];
_0xab6fb4<_0x5e0fce;
_0xab6fb4++)this['_chainedTweens'][_0xab6fb4]['stop']();

},'delay':function(_0x5551ab){
return this['_delayTime']=_0x5551ab,this;

},'repeat':function(_0x55abf1){
return this['_repeat']=_0x55abf1,this;

},'repeatDelay':function(_0x2473d5){
return this['_repeatDelayTime']=_0x2473d5,this;

},'yoyo':function(_0x1aa719){
return this['_yoyo']=_0x1aa719,this;

},'easing':function(_0xb4f621){
return this['_easingFunction']=_0xb4f621,this;

},'interpolation':function(_0x10cd34){
return this['_interpolationFunction']=_0x10cd34,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x323016){
return this['_onStartCallback']=_0x323016,this;

},'onUpdate':function(_0x4f85ff){
return this['_onUpdateCallback']=_0x4f85ff,this;

},'onComplete':function(_0x175dbf){
return this['_onCompleteCallback']=_0x175dbf,this;

},'onStop':function(_0x251d4a){
return this['_onStopCallback']=_0x251d4a,this;

},'onPause':function(_0x5eef6b){
return this['_onPauseCallback']=_0x5eef6b,this;

},'onResume':function(_0x397749){
return this['_onResumeCallback']=_0x397749,this;

},'update':function(_0x1c22d5){
var _0x37cbbe,_0x9f6445,_0x36866d;
if(_0x1c22d5<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x9f6445=(_0x1c22d5-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x9f6445=0x1<_0x9f6445?0x1:_0x9f6445,_0x36866d=this['_easingFunction'](_0x9f6445);
for(_0x37cbbe in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x37cbbe]){
var _0x208c08=this['_valuesStart'][_0x37cbbe]||0x0,_0x3cf354=this['_valuesEnd'][_0x37cbbe];
_0x3cf354 instanceof Array?this['_object'][_0x37cbbe]=this['_interpolationFunction'](_0x3cf354,_0x36866d):('string'===typeof _0x3cf354&&(_0x3cf354='+'===_0x3cf354['charAt'](0x0)||'-'===_0x3cf354['charAt'](0x0)?_0x208c08+parseFloat(_0x3cf354):parseFloat(_0x3cf354)),'number'===typeof _0x3cf354&&(this['_object'][_0x37cbbe]=_0x208c08+(_0x3cf354-_0x208c08)*_0x36866d));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x36866d);
if(0x1===_0x9f6445){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x37cbbe in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x37cbbe]&&(this['_valuesStartRepeat'][_0x37cbbe]=_valuesStartRepeat[_0x37cbbe]+parseFloat(_valuesEnd[_0x37cbbe])),this['_yoyo']&&(_0x9f6445=this['_valuesStartRepeat'][_0x37cbbe],this['_valuesStartRepeat'][_0x37cbbe]=this['_valuesEnd'][_0x37cbbe],this['_valuesEnd'][_0x37cbbe]=_0x9f6445),this['_valuesStart'][_0x37cbbe]=this['_valuesStartRepeat'][_0x37cbbe];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x1c22d5+this['_repeatDelayTime']:_0x1c22d5+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x1c22d5=0x0;
for(_0x37cbbe=this['_chainedTweens']['length'];
_0x1c22d5<_0x37cbbe;
_0x1c22d5++)this['_chainedTweens'][_0x1c22d5]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x2549f1=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x36178d,_0x313e90){
var _0x460d90=_0x36178d['length']-0x1,_0x13ea03=_0x460d90*_0x313e90,_0x3475df=Math['floor'](_0x13ea03),_0x12d7ce=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x313e90?_0x12d7ce(_0x36178d[0x0],_0x36178d[0x1],_0x13ea03):0x1<_0x313e90?_0x12d7ce(_0x36178d[_0x460d90],_0x36178d[_0x460d90-0x1],_0x460d90-_0x13ea03):_0x12d7ce(_0x36178d[_0x3475df],_0x36178d[_0x3475df+0x1>_0x460d90?_0x460d90:_0x3475df+0x1],_0x13ea03-_0x3475df);

},'Bezier':function(_0x4eed88,_0x12c79b){
for(var _0x4ad404=0x0,_0x59f224=_0x4eed88['length']-0x1,_0x4f3aba=Math['pow'],_0x34fefc=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x3dfa47=0x0;
_0x3dfa47<=_0x59f224;
_0x3dfa47++)_0x4ad404+=_0x4f3aba(0x1-_0x12c79b,_0x59f224-_0x3dfa47)*_0x4f3aba(_0x12c79b,_0x3dfa47)*_0x4eed88[_0x3dfa47]*_0x34fefc(_0x59f224,_0x3dfa47);
return _0x4ad404;

},'CatmullRom':function(_0x86dd67,_0x2e8d44){
var _0x3a99aa=_0x86dd67['length']-0x1,_0x33fc1e=_0x3a99aa*_0x2e8d44,_0x301eff=Math['floor'](_0x33fc1e),_0x1129f1=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x86dd67[0x0]===_0x86dd67[_0x3a99aa]?(0x0>_0x2e8d44&&(_0x301eff=Math['floor'](_0x33fc1e=_0x3a99aa*(0x1+_0x2e8d44))),_0x1129f1(_0x86dd67[(_0x301eff-0x1+_0x3a99aa)%_0x3a99aa],_0x86dd67[_0x301eff],_0x86dd67[(_0x301eff+0x1)%_0x3a99aa],_0x86dd67[(_0x301eff+0x2)%_0x3a99aa],_0x33fc1e-_0x301eff)):0x0>_0x2e8d44?_0x86dd67[0x0]-(_0x1129f1(_0x86dd67[0x0],_0x86dd67[0x0],_0x86dd67[0x1],_0x86dd67[0x1],-_0x33fc1e)-_0x86dd67[0x0]):0x1<_0x2e8d44?_0x86dd67[_0x3a99aa]-(_0x1129f1(_0x86dd67[_0x3a99aa],_0x86dd67[_0x3a99aa],_0x86dd67[_0x3a99aa-0x1],_0x86dd67[_0x3a99aa-0x1],_0x33fc1e-_0x3a99aa)-_0x86dd67[_0x3a99aa]):_0x1129f1(_0x86dd67[_0x301eff?_0x301eff-0x1:0x0],_0x86dd67[_0x301eff],_0x86dd67[_0x3a99aa<_0x301eff+0x1?_0x3a99aa:_0x301eff+0x1],_0x86dd67[_0x3a99aa<_0x301eff+0x2?_0x3a99aa:_0x301eff+0x2],_0x33fc1e-_0x301eff);

},'Utils':{
'Linear':function(_0xe8d18f,_0x48b10b,_0x16a083){
return(_0x48b10b-_0xe8d18f)*_0x16a083+_0xe8d18f;

},'Bernstein':function(_0x5478ce,_0x1a8a4a){
var _0x33e957=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x33e957(_0x5478ce)/_0x33e957(_0x1a8a4a)/_0x33e957(_0x5478ce-_0x1a8a4a);

},'Factorial':function(_0x4b0a53){
var _0x5b5434=0x1;
if(_0x2549f1[_0x4b0a53])return _0x2549f1[_0x4b0a53];
for(var _0x17387d=_0x4b0a53;
0x1<_0x17387d;
_0x17387d--)_0x5b5434*=_0x17387d;
return _0x2549f1[_0x4b0a53]=_0x5b5434;

},'CatmullRom':function(_0x19d7f3,_0x40c7f7,_0x2f02fa,_0x22a55b,_0x547e6f){
_0x19d7f3=0.5*(_0x2f02fa-_0x19d7f3),_0x22a55b=0.5*(_0x22a55b-_0x40c7f7);
var _0x12626c=_0x547e6f*_0x547e6f;
return(0x2*_0x40c7f7-0x2*_0x2f02fa+_0x19d7f3+_0x22a55b)*_0x547e6f*_0x12626c+(-0x3*_0x40c7f7+0x3*_0x2f02fa-0x2*_0x19d7f3-_0x22a55b)*_0x12626c+_0x19d7f3*_0x547e6f+_0x40c7f7;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x2104e7=getQueryVariable('webview');
if(_0x2104e7)switch(_0x2104e7){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x2104e7=getQueryVariable('debug'))switch(_0x2104e7){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x217efc,_0x293294){
this['game']=_0x217efc,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x293294);

},'loadLevel':function(_0x517818){
for(var _0x141bd3 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x30d528=ig['domHandler']['getElementById']('#'+_0x141bd3);
ig['domHandler']['hide'](_0x30d528);

}return this['currentLevel']=_0x517818,this['game']['loadLevel'](this['levels'][_0x517818]),!0x0;

},'loadLevelWithoutEntities':function(_0x45e090){
return this['currentLevel']=_0x45e090,this['game']['loadLevelWithoutEntities'](this['levels'][_0x45e090]),!0x0;

},'append':function(_0x1884fb){
return newLevels=[],'object'===typeof _0x1884fb?(_0x1884fb['constructor']===[]['constructor']?newLevels=_0x1884fb:newLevels[0x0]=_0x1884fb,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x2fddcd){
var _0x28ac99=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x2fddcd&&(_0x28ac99=i);
return 0x0<=_0x28ac99?this['loadLevel'](_0x28ac99):!0x1;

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

},'isSet':function(_0x1b99e6){
return null!==this['get'](_0x1b99e6);

},'initUnset':function(_0x124883,_0x5acd5b){
null===this['get'](_0x124883)&&this['set'](_0x124883,_0x5acd5b);

},'get':function(_0x5379bf){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x5379bf));

}catch(_0x48f051){
return window['localStorage']['getItem'](_0x5379bf);

}
},'getInt':function(_0x2c8293){
return~~this['get'](_0x2c8293);

},'getFloat':function(_0x582cde){
return parseFloat(this['get'](_0x582cde));

},'getBool':function(_0x15e22f){
return!!this['get'](_0x15e22f);

},'key':function(_0x343b14){
return this['isCapable']()?window['localStorage']['key'](_0x343b14):null;

},'set':function(_0x4aba40,_0x14d854){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x4aba40,JSON['stringify'](_0x14d854));

}catch(_0x2b327c){
console['log'](_0x2b327c);

}
},'setHighest':function(_0x1e4863,_0x16d4a1){
_0x16d4a1>this['getFloat'](_0x1e4863)&&this['set'](_0x1e4863,_0x16d4a1);

},'remove':function(_0x280592){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x280592);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.fullscreen')['requires']('impact.entity','plugins.handlers.size-handler','plugins.director')['defines'](function(){
ig['Fullscreen']={
'enableFullscreenButton':!0x0,'_isEnabled':'notChecked','isEnabled':function(){
return'notChecked'==this['_isEnabled']&&(console['log']('Fullscreen\x20plugin\x20v1.1'),this['_isEnabled']=document['fullscreenEnabled']||document['mozFullScreenEnabled']||document['webkitFullscreenEnabled']||document['msFullscreenEnabled']?!0x0:!0x1),this['_isEnabled'];

},'isFullscreen':function(){
return ig['Fullscreen']['isEnabled']()&&(document['fullscreenElement']||document['mozFullScreenElement']||document['webkitFullscreenElement']||document['msFullscreenElement'])?!0x0:!0x1;

},'toggleFullscreen':function(){
ig['Fullscreen']['isFullscreen']()?ig['Fullscreen']['exitFullscreen']():ig['Fullscreen']['requestFullscreen'](),ig['sizeHandler']['orientationDelayHandler']();

},'requestFullscreen':function(){
var _0xd3734e=document['documentElement'];
_0xd3734e['requestFullscreen']?_0xd3734e['requestFullscreen']():_0xd3734e['webkitRequestFullscreen']?_0xd3734e['webkitRequestFullscreen']():_0xd3734e['mozRequestFullScreen']?_0xd3734e['mozRequestFullScreen']():_0xd3734e['msRequestFullscreen']?_0xd3734e['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x650948){
var _0x5e1681=ig['Fullscreen']['divs'],_0x120e66;
for(_0x120e66 in _0x5e1681)_0x5e1681=ig['domHandler']['getElementById']('#'+_0x120e66),ig['domHandler']['hide'](_0x5e1681);
return this['parent'](_0x650948);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x276528=ig['Fullscreen']['divs'],_0x543304;
for(_0x543304 in _0x276528){
var _0x111dd5=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x5e375b=ig['domHandler']['getElementById']('#'+_0x543304),_0x401b99=_0x276528[_0x543304]['entity_pos_x'],_0x42dd87=_0x276528[_0x543304]['entity_pos_y'],_0x3c5b58=_0x276528[_0x543304]['width'],_0xb182f3=_0x276528[_0x543304]['height'],_0x54c88f=ig['domHandler']['getElementById']('#canvas'),_0x39f3e3=ig['domHandler']['getOffsets'](_0x54c88f);
ig['ua']['mobile']?(_0x54c88f=_0x39f3e3['left'],_0x39f3e3=_0x39f3e3['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x401b99=Math['floor'](_0x54c88f+_0x401b99*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x42dd87=Math['floor'](_0x39f3e3+_0x42dd87*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x3c5b58=Math['floor'](_0x3c5b58*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xb182f3=Math['floor'](_0xb182f3*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x401b99=Math['floor'](_0x401b99*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x42dd87=Math['floor'](_0x42dd87*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3c5b58=Math['floor'](_0x3c5b58*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xb182f3=Math['floor'](_0xb182f3*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x54c88f=_0x39f3e3['left'],_0x39f3e3=_0x39f3e3['top'],_0x401b99=Math['floor'](_0x54c88f+_0x401b99*_0x111dd5)+'px',_0x42dd87=Math['floor'](_0x39f3e3+_0x42dd87*_0x111dd5)+'px',_0x3c5b58=Math['floor'](_0x3c5b58*_0x111dd5)+'px',_0xb182f3=Math['floor'](_0xb182f3*_0x111dd5)+'px'),ig['domHandler']['css'](_0x5e375b,{
'float':'left','position':'absolute','left':_0x401b99,'top':_0x42dd87,'width':_0x3c5b58,'height':_0xb182f3,'z-index':0x3
}),_0x276528[_0x543304]['font-size']&&ig['domHandler']['css'](_0x5e375b,{
'font-size':_0x276528[_0x543304]['font-size']*_0x111dd5+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'isShown':!0x0,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'alpha':0x1,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x16c4be,_0x5b97f5,_0x58a100){
this['parent'](_0x16c4be,_0x5b97f5,_0x58a100),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'kill':function(){
this['parent']();
var _0x2184bf=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x2184bf&&ig['domHandler']['hide'](_0x2184bf);

},'show':function(){
this['isShown']=!0x0;
var _0x500c7e=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x500c7e&&ig['domHandler']['show'](_0x500c7e);

},'hide':function(){
this['isShown']=!0x1;
var _0x5053b1=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x5053b1&&ig['domHandler']['hide'](_0x5053b1);

},'initSize':function(){
this['size']['x']=this['enterImage']['width'],this['size']['y']=this['enterImage']['height'],this['createClickableLayer'](),this['isReady']=!0x0;

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0x1efdae=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x1efdae?(ig['domHandler']['show'](_0x1efdae),ig['domHandler']['attr'](_0x1efdae,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x17a88a,_0x26beab){
this['parent'](),_0x17a88a=this['pos']['x'],_0x26beab=this['pos']['y'],this['isReady']&&!(this['prevPos']['x']===_0x17a88a&&this['prevPos']['y']===_0x26beab)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x17a88a,this['prevPos']['y']=_0x26beab);

},'draw':function(){
this['isReady']&&this['isShown']&&(ig['system']['context']['globalAlpha']=this['alpha'],ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']),ig['system']['context']['globalAlpha']=0x1);

},'createClickableOutboundLayer':function(){
var _0x2e5292=this['identifier'],_0x3592c5=this['invisImagePath'],_0x22db65=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x22db65,'id',_0x2e5292),ig['domHandler']['attr'](_0x22db65,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x43ac18=ig['domHandler']['create']('a'),_0x3aa9d2=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x3aa9d2,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x3aa9d2,'src',_0x3592c5),_0x3592c5=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x81d430=ig['domHandler']['getElementById']('#canvas'),_0x81d430=ig['domHandler']['getOffsets'](_0x81d430),_0x13a7e8=_0x81d430['left'],_0x4be9ce=_0x81d430['top'];
console['log'](_0x81d430['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x81d430=Math['floor'](_0x13a7e8+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4be9ce=Math['floor'](_0x4be9ce+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x13a7e8=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3592c5=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x81d430=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4be9ce=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x13a7e8=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3592c5=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x81d430=ig['domHandler']['getElementById']('#canvas'),_0x81d430=ig['domHandler']['getOffsets'](_0x81d430),_0x13a7e8=_0x81d430['left'],_0x4be9ce=_0x81d430['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x81d430=Math['floor'](_0x13a7e8+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4be9ce=Math['floor'](_0x4be9ce+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x13a7e8=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3592c5=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x81d430=Math['floor'](_0x13a7e8+this['pos']['x']*_0x3592c5)+'px',_0x4be9ce=Math['floor'](_0x4be9ce+this['pos']['y']*_0x3592c5)+'px',_0x13a7e8=Math['floor'](this['size']['x']*_0x3592c5)+'px',_0x3592c5=Math['floor'](this['size']['y']*_0x3592c5)+'px');
ig['domHandler']['css'](_0x22db65,{
'float':'left','position':'absolute','left':_0x81d430,'top':_0x4be9ce,'width':_0x13a7e8,'height':_0x3592c5,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x22db65,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x43ac18,_0x3aa9d2),ig['domHandler']['appendChild'](_0x22db65,_0x43ac18),ig['domHandler']['appendToBody'](_0x22db65),ig['Fullscreen']['divs'][_0x2e5292]={

},ig['Fullscreen']['divs'][_0x2e5292]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x2e5292]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x2e5292]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x2e5292]['entity_pos_y']=this['pos']['y'];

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x512a2b,_0x397e4e,_0x41e26d){
this['parent'](_0x512a2b,_0x397e4e,_0x41e26d),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x512a2b=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x397e4e=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x512a2b['chain'](_0x397e4e),_0x512a2b['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x44c472){
for(k in dynamicClickableEntityDivs)if(k==_0x44c472)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x1e5d9e,_0x1fe616,_0x30a56f){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x1e5d9e)?(ig['game']['showOverlay']([_0x1e5d9e]),$('#'+_0x1e5d9e)['find']('[href]')['attr']('href',_0x1fe616)):this['createClickableOutboundLayer'](_0x1e5d9e,_0x1fe616,'media/graphics/misc/invisible.png',_0x30a56f));

},'createClickableOutboundLayer':function(_0x7cd037,_0xcccf67,_0x184860,_0x54b4ae){
var _0x311bd4=ig['$new']('div');
_0x311bd4['id']=_0x7cd037,document['body']['appendChild'](_0x311bd4),_0x311bd4=$('#'+_0x311bd4['id']),_0x311bd4['css']('float','left'),_0x311bd4['css']('position','absolute');
if(ig['ua']['mobile']){
var _0xfe9aa6=window['innerHeight']/mobileHeight,_0xb22127=window['innerWidth']/mobileWidth;
_0x311bd4['css']('left',this['pos']['x']*_0xb22127),_0x311bd4['css']('top',this['pos']['y']*_0xfe9aa6),_0x311bd4['css']('width',this['size']['x']*_0xb22127),_0x311bd4['css']('height',this['size']['y']*_0xfe9aa6);

}else _0xfe9aa6=w/0x2-destW/0x2,_0xb22127=h/0x2-destH/0x2,console['log'](_0xfe9aa6,_0xb22127),_0x311bd4['css']('left',_0xfe9aa6+this['pos']['x']*multiplier),_0x311bd4['css']('top',_0xb22127+this['pos']['y']*multiplier),_0x311bd4['css']('width',this['size']['x']*multiplier),_0x311bd4['css']('height',this['size']['y']*multiplier);
_0x54b4ae?_0x311bd4['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0xcccf67+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x184860+'\x27></a>'):_0x311bd4['html']('<a\x20href=\x27'+_0xcccf67+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x184860+'\x27></a>'),dynamicClickableEntityDivs[_0x7cd037]={

},dynamicClickableEntityDivs[_0x7cd037]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x7cd037]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x7cd037]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x7cd037]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0xdf5c79,_0x249f65,_0x580b1a){
this['parent'](_0xdf5c79,_0x249f65,_0x580b1a),!ig['global']['wm']&&!isNaN(_0x580b1a['zIndex'])&&(this['zIndex']=_0x580b1a['zIndex']),_0xdf5c79=Math['floor'](0x100*Math['random']()),_0x249f65=Math['floor'](0x100*Math['random']()),_0x580b1a=Math['floor'](0x100*Math['random']()),this['fillColor']='rgba('+_0xdf5c79+','+_0x580b1a+','+_0x249f65+',1)';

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
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x7a8e51){
this['pos']=new Vector2(_0x7a8e51['pos']['x'],_0x7a8e51['pos']['y']),this['size']=new Vector2(_0x7a8e51['size']['x'],_0x7a8e51['size']['y']);
var _0x53013c='more-games',_0x1ee3f3='www.google.com',_0x1ca26=!0x1;
_0x7a8e51['div_layer_name']&&(_0x53013c=_0x7a8e51['div_layer_name']),_0x7a8e51['link']&&(_0x1ee3f3=_0x7a8e51['link']),_0x7a8e51['newWindow']&&(_0x1ca26=_0x7a8e51['newWindow']),this['createClickableLayer'](_0x53013c,_0x1ee3f3,_0x1ca26);

},'createClickableLayer':function(_0x140033,_0x378fc5,_0x472ef9){
this['identifier']=_0x140033;
var _0x5df8d2=ig['domHandler']['getElementById']('#'+_0x140033);
_0x5df8d2?(ig['domHandler']['show'](_0x5df8d2),ig['domHandler']['attr'](_0x5df8d2,'href',_0x378fc5)):this['createClickableOutboundLayer'](_0x140033,_0x378fc5,this['invisImagePath'],_0x472ef9);

},'update':function(_0x3f7ada,_0x51393e){
this['pos']['x']===_0x3f7ada&&this['pos']['y']===_0x51393e||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'createClickableOutboundLayer':function(_0x30663e,_0x220c8e,_0x3c6972,_0x14f3e0){
var _0x33d9aa=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x33d9aa,'id',_0x30663e);
var _0x109edb=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x33d9aa,'mousedown',function(_0xa0a806){
_0xa0a806['preventDefault']();

}),_0x14f3e0?(ig['domHandler']['attr'](_0x109edb,'href',_0x220c8e),ig['domHandler']['attr'](_0x109edb,'target','_blank')):ig['domHandler']['attr'](_0x109edb,'href',_0x220c8e),_0x220c8e=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x220c8e,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x220c8e,'src',_0x3c6972),_0x3c6972=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x14f3e0=ig['domHandler']['getElementById']('#canvas'),_0x14f3e0=ig['domHandler']['getOffsets'](_0x14f3e0);
var _0x5585d5=_0x14f3e0['left'],_0x272e12=_0x14f3e0['top'];
console['log'](_0x14f3e0['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x14f3e0=Math['floor'](_0x5585d5+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x272e12=Math['floor'](_0x272e12+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x5585d5=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3c6972=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x14f3e0=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x272e12=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x5585d5=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3c6972=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x14f3e0=ig['domHandler']['getElementById']('#canvas'),_0x14f3e0=ig['domHandler']['getOffsets'](_0x14f3e0),_0x5585d5=_0x14f3e0['left'],_0x272e12=_0x14f3e0['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x14f3e0=Math['floor'](_0x5585d5+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x272e12=Math['floor'](_0x272e12+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x5585d5=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3c6972=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x14f3e0=Math['floor'](_0x5585d5+this['pos']['x']*_0x3c6972)+'px',_0x272e12=Math['floor'](_0x272e12+this['pos']['y']*_0x3c6972)+'px',_0x5585d5=Math['floor'](this['size']['x']*_0x3c6972)+'px',_0x3c6972=Math['floor'](this['size']['y']*_0x3c6972)+'px');
ig['domHandler']['css'](_0x33d9aa,{
'float':'left','position':'absolute','left':_0x14f3e0,'top':_0x272e12,'width':_0x5585d5,'height':_0x3c6972,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x33d9aa,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x109edb,_0x220c8e),ig['domHandler']['appendChild'](_0x33d9aa,_0x109edb),ig['domHandler']['appendToBody'](_0x33d9aa),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x30663e]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x30663e]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x30663e]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x30663e]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x30663e]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x2994f2,_0x1cc9f8,_0x55ab3a){
this['parent'](_0x2994f2,_0x1cc9f8,_0x55ab3a);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x55ab3a&&_0x55ab3a['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x55ab3a['div_layer_name']?_0x55ab3a['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x593e68=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x593e68);

},'hide':function(){
var _0x20508e=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x20508e);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x52ee64,_0x513d46,_0x107f7d){
this['parent'](_0x52ee64,_0x513d46,_0x107f7d);
if(_0x107f7d)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x52ee64=_0x107f7d['div_layer_name'],console['log']('settings.centralize:',_0x107f7d['centralize']),_0x107f7d['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x52ee64='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x52ee64,'centralize':centralize
});

}catch(_0x4e27de){
console['log'](_0x4e27de);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-generic')['requires']('impact.entity')['defines'](function(){
EntityButtonGeneric=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'layer':0x0,'isClicked':!0x1,'enabled':!0x0,'withText':!0x1,'isNotControls':!0x0,'isOver':!0x1,'scale':{
'x':0x1,'y':0x1
},'alpha':0x1,'ignorePause':!0x0,'icon':null,'iconPos':{
'x':0x0,'y':0x0
},'init':function(_0x546003,_0x1241b0,_0x5ea472){
this['offsetY']=this['offsetX']=0x0,this['parent'](_0x546003,_0x1241b0,_0x5ea472),this['callback']=_0x5ea472['callback'],this['idleImage']=_0x5ea472['idleImage'],this['clickImage']=_0x5ea472['clickImage'],this['overlay']=_0x5ea472['overlay'],this['currentImage']=_0x5ea472['idleImage'],this['size']['x']=this['currentImage']['width'],this['size']['y']=this['currentImage']['height'],this['imageSize']={
'x':this['size']['x'],'y':this['size']['y']
},this['tweenEnabled']=this['overlayEnabled']=!0x1,this['layer']=ig['game']['currentLayer'],this['zIndex']=null==_0x5ea472['zIndex']?ig['game']['currentLayer']+0x3:_0x5ea472['zIndex'],this['scaleX0']=this['scale']['x'],this['scaleY0']=this['scale']['y'],this['scaleX1']=0.9*this['scaleX0'],this['scaleY1']=0.9*this['scaleY0'],this['scaleX2']=1.04*this['scaleX0'],this['scaleY2']=1.04*this['scaleY0'],this['scaleX3']=1.1*this['scaleX0'],this['scaleY3']=1.1*this['scaleY0'];

},'updateButtonScaling':function(_0x45b9b4){
this['scaleY0']=this['scaleX0']=_0x45b9b4,this['scaleX1']=0.9*this['scaleX0'],this['scaleY1']=0.9*this['scaleY0'],this['scaleX2']=1.04*this['scaleX0'],this['scaleY2']=1.04*this['scaleY0'],this['scaleX3']=1.1*this['scaleX0'],this['scaleY3']=1.1*this['scaleY0'];

},'updateIdleImage':function(_0x1634c0){
this['currentImage']=this['idleImage']=_0x1634c0;

},'ready':function(){
this['parent'](),this['clickTime']=ig['system']['clock']['delta']();

},'clicked':function(){
var _0x5322ac=this['clickTime'];
this['clickTime']=ig['system']['clock']['delta'](),!(0.1>this['clickTime']-_0x5322ac)&&this['enabled']&&ig['game']['currentLayer']==this['layer']&&(this['isClicked']=!0x0,ig['soundHandler']['sfxPlayer']['play']('button'),null!=this['clickImage']&&(this['currentImage']=this['clickImage']),this['tweenScale']=this['tween']({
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
this['_killed']||this['parent']();

},'enableOverlay':function(){
this['overlayEnabled']=!0x0;

},'disableOverlay':function(){
this['overlayEnabled']=!0x1;

},'updateOverlay':function(_0x1a4f7a){
this['overlay']=_0x1a4f7a;

},'draw':function(){
var _0x7387b2=ig['system']['context'];
_0x7387b2['setTransform'](this['scale']['x'],0x0,0x0,this['scale']['y'],this['pos']['x']+this['offsetX']+0.5*this['imageSize']['x']*(0x1-this['scale']['x'])|0x0,this['pos']['y']+this['offsetY']+0.5*this['imageSize']['y']*(0x1-this['scale']['y']))|0x0,_0x7387b2['globalAlpha']=this['alpha'],this['currentImage']&&this['currentImage']['draw'](0x0,0x0),this['withText']&&this['drawText'](),this['icon']&&this['icon']['draw'](this['iconPos']['x'],this['iconPos']['y']),this['overlayEnabled']&&this['overlay']['draw'](0x0,0x0),_0x7387b2['globalAlpha']=0x1,_0x7387b2['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0);

},'addText':function(_0x5458e0){
this['withText']=!0x0,this['updateTextFormat'](_0x5458e0);

},'updateTextFormat':function(_0x31689c){
this['textFormat']={
'align':_0x31689c['align']?_0x31689c['align']:'center','font':_0x31689c['font']?_0x31689c['font']:'34px\x20archivo-black','fillStyle':_0x31689c['fillStyle']?_0x31689c['fillStyle']:'#011B3B','text':_0x31689c['text']?_0x31689c['text']:'DEFAULT','lineWidth':_0x31689c['lineWidth']?_0x31689c['lineWidth']:0x2,'strokeStyle':_0x31689c['strokeStyle']?_0x31689c['strokeStyle']:'#F3FD2E','strokeOffset':_0x31689c['strokeOffset']?_0x31689c['strokeOffset']:{
'x':0x0,'y':0x0
},'x':0.5*this['currentImage']['width']+(_0x31689c['offset']?_0x31689c['offset']['x']:0x0),'y':0.5*this['currentImage']['height']+0x5+(_0x31689c['offset']?_0x31689c['offset']['y']:0x0)
};

},'drawText':function(){
ig['system']['context']['textAlign']=this['textFormat']['align'],ig['system']['context']['font']=this['textFormat']['font'],ig['system']['context']['fillStyle']=this['textFormat']['fillStyle'],ig['system']['context']['lineWidth']=this['textFormat']['lineWidth'],ig['system']['context']['strokeStyle']=this['textFormat']['strokeStyle'],ig['system']['context']['strokeText'](this['textFormat']['text'],this['textFormat']['x']+this['textFormat']['strokeOffset']['y']|0x0,this['textFormat']['y']+this['textFormat']['strokeOffset']['y']+0x5|0x0),ig['system']['context']['fillText'](this['textFormat']['text'],this['textFormat']['x']|0x0,this['textFormat']['y']+0x5|0x0);

},'updateText':function(_0x44d3d7){
null!=this['textFormat']&&(this['textFormat']['text']=_0x44d3d7);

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

},'enable':function(_0x70a110){
if(!this['enabled']||!_0x70a110)this['enabled']=_0x70a110,this['isOver']=!0x1;

},'setToUnclickable':function(){
this['type']=ig['Entity']['TYPE']['NONE'];

},'setToClickable':function(){
this['type']=ig['Entity']['TYPE']['A'];

},'kill':function(){
this['parent'](),this['killed']=!0x0,this['tweenScale']&&this['tweenScale']['stop'](),this['scaleY2']=this['scaleX2']=this['scaleY1']=this['scaleX1']=this['scaleY0']=this['scaleX0']=this['layer']=this['size']=this['currentImage']=this['clickImage']=this['idleImage']=this['callback']=this['offsetY']=this['offsetX']=this['tweenScale']=null;

},'addIcon':function(_0x4adbc1,_0x16064b,_0xd7c914){
this['icon']=_0x4adbc1,this['iconPos']['x']=_0x16064b,this['iconPos']['y']=_0xd7c914;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button-generic','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButtonGeneric['extend']({
'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x3573ec,_0xe88534,_0xb2fcc1){
this['parent'](_0x3573ec,_0xe88534,_0xb2fcc1),this['pos']['x']-=0.5*this['size']['x'],this['pos']['y']-=0.5*this['size']['y'],ig['global']['wm']||(_0xb2fcc1['div_layer_name']?(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),this['div_layer_name']=_0xb2fcc1['div_layer_name']):this['div_layer_name']='more-games',_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'enable':function(_0x40885b){
_0x40885b?this['show']():this['hide']();
if(!this['enabled']||!_0x40885b)this['enabled']=_0x40885b,this['isOver']=!0x1;

},'show':function(){
var _0x5bf0bb=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x5bf0bb&&ig['domHandler']['show'](_0x5bf0bb);

},'hide':function(){
var _0x3a7e59=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x3a7e59&&ig['domHandler']['hide'](_0x3a7e59);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x308cb6){
this['objectArray']['push'](_0x308cb6);

},'clickObject':function(_0x310aeb){
this['isFirstPressed']&&'function'==typeof _0x310aeb['clicked']&&(_0x310aeb['clicked'](),this['addToClickedObjectList'](_0x310aeb)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x310aeb['clicking']&&_0x310aeb['clicking'](),this['isReleased']&&'function'==typeof _0x310aeb['released']&&(_0x310aeb['released'](),this['removeFromClickedObjectList'](_0x310aeb));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x5d6fa7=null,_0x3dcb89=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x3dcb89&&(_0x3dcb89=this['objectArray'][a]['zIndex'],_0x5d6fa7=this['objectArray'][a]);
if(null!=_0x5d6fa7)null!=this['hoveringItem']?this['hoveringItem']!=_0x5d6fa7&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x5d6fa7['over']&&_0x5d6fa7['over']()):'function'==typeof _0x5d6fa7['over']&&_0x5d6fa7['over'](),this['hoveringItem']=_0x5d6fa7,this['clickObject'](_0x5d6fa7),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x5d6fa7=0x0;
_0x5d6fa7<this['clickedObjectList']['length'];
_0x5d6fa7++)_0x3dcb89=this['clickedObjectList'][_0x5d6fa7],'function'==typeof _0x3dcb89['releasedOutside']&&_0x3dcb89['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x262f1a){
this['clickedObjectList']['push'](_0x262f1a);

},'removeFromClickedObjectList':function(_0x47f5b9){
for(var _0x12f159=[],_0x39a179=0x0;
_0x39a179<this['clickedObjectList']['length'];
_0x39a179++){
var _0x175c41=this['clickedObjectList'][_0x39a179];
_0x175c41!=_0x47f5b9&&_0x12f159['push'](_0x175c41);

}this['clickedObjectList']=_0x12f159;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x5eb292,_0x82093f,_0xd3eea4){
this['parent'](_0x5eb292,_0x82093f,_0xd3eea4);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x59cf34,_0x4bfe6e,_0x2a25d5){
this['parent'](_0x59cf34,_0x4bfe6e,_0x2a25d5),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x5c6bf8){
for(k in dynamicClickableEntityDivs)if(k==_0x5c6bf8)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x25b1e4,_0x24bfcd,_0x3cac77){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x25b1e4)?(ig['game']['showOverlay']([_0x25b1e4]),$('#'+_0x25b1e4)['find']('[href]')['attr']('href',_0x24bfcd)):this['createClickableOutboundLayer'](_0x25b1e4,_0x24bfcd,'media/graphics/misc/invisible.png',_0x3cac77));

},'createClickableOutboundLayer':function(_0x1c1a52,_0x392e6e,_0xafded8,_0x7d2678){
var _0x5854af=ig['$new']('div');
_0x5854af['id']=_0x1c1a52,document['body']['appendChild'](_0x5854af),$('#'+_0x5854af['id'])['css']('float','left'),$('#'+_0x5854af['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x5854af['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x5854af['id'])['css']('position','absolute');
var _0x20e39c=w/0x2-destW/0x2,_0xbf4501=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x5854af['id'])['css']('left',this['pos']['x']),$('#'+_0x5854af['id'])['css']('top',this['pos']['y'])):($('#'+_0x5854af['id'])['css']('left',_0x20e39c+this['pos']['x']*multiplier),$('#'+_0x5854af['id'])['css']('top',_0xbf4501+this['pos']['y']*multiplier)),_0x7d2678?$('#'+_0x5854af['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x392e6e+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xafded8+'\x27></a>'):$('#'+_0x5854af['id'])['html']('<a\x20href=\x27'+_0x392e6e+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xafded8+'\x27></a>'),dynamicClickableEntityDivs[_0x1c1a52]={

},dynamicClickableEntityDivs[_0x1c1a52]['width']=$('#'+_0x5854af['id'])['width'](),dynamicClickableEntityDivs[_0x1c1a52]['height']=$('#'+_0x5854af['id'])['height'](),dynamicClickableEntityDivs[_0x1c1a52]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x1c1a52]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x57a197=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x57a197['length'];
i++)_0x57a197[i]!=this&&(_0x57a197[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x430284=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x430284['length'];
i++)_0x430284[i]!=this&&(_0x430284[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.transitions.grid')['defines'](function(){
Grid=ig['Class']['extend']({
'init':function(){
this['gridPos']={
'x':0x0,'y':0x0
},this['gridHSpeed']=-0x64,this['gridVSpeed']=0x14,this['gridWidth']=0x514,this['gridHeight']=0x320,this['prevAlpha']=0x1,this['gradientColorStop1']='#38AEF8',this['gradientColorStop2']='#8EDDFE';

},'update':function(){
this['gridPos']['x']+=ig['system']['tick']*this['gridHSpeed'],this['gridPos']['y']+=ig['system']['tick']*this['gridVSpeed'],this['gridPos']['x']<-this['gridWidth']&&(this['gridPos']['x']+=this['gridWidth']),this['gridPos']['y']>this['gridHeight']&&(this['gridPos']['y']-=this['gridHeight']);

},'draw':function(_0x544d8b,_0x4cd66a){
this['prevAlpha']=ig['system']['context']['globalAlpha'],ig['system']['context']['globalAlpha']=_0x544d8b,_0x4cd66a['draw'](this['gridPos']['x'],this['gridPos']['y']),_0x4cd66a['draw'](this['gridPos']['x']+this['gridWidth'],this['gridPos']['y']),_0x4cd66a['draw'](this['gridPos']['x'],this['gridPos']['y']-this['gridHeight']),_0x4cd66a['draw'](this['gridPos']['x']+this['gridWidth'],this['gridPos']['y']-this['gridHeight']),ig['system']['context']['globalAlpha']=this['prevAlpha'];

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
},'speedUpSizeOffset':0.28,'levelData':[],'enabledTracks':[0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9,0xa],'track1':[[0xa,0x0,0x0],[0x19,0x0,0x0],[0x19,-0x4,0xa],[0x32,0x4,0x0],[0x19,0x4,-0x14],[0x19,-0x4,0xa],[0x19,0x4,0xa],[0x19,-0x4,0x0],[0x19,-0x4,-0x14],[0x19,0x4,0xa],[0x19,0x0,0x0]],'track2':[[0xa,0x0,0x0],[0x19,0x0,0x0],[0x32,-0x4,0x1e],[0x32,0x4,-0xa],[0x19,0x0,-0xa],[0x32,-0x2,0x14],[0x32,0x6,-0xa],[0x19,0x2,-0xa],[0x32,-0x4,0xa],[0x19,0x4,0xa],[0x32,-0x2,-0x1e]],'track3':[[0xa,0x0,0x0],[0x19,0x0,-0x1e],[0x32,0x2,0x1e],[0x32,-0x2,0x1e],[0x19,-0x2,-0x1e],[0x19,0x0,-0x1e],[0x19,0x2,0x1e],[0x32,-0x2,0x1e],[0x32,0x6,-0x1e],[0x19,0x6,-0x1e],[0x32,-0x6,0x1e],[0x32,-0x4,0x14],[0x19,0x0,-0x1e],[0x32,0x2,0xa]],'track4':[[0xa,0x0,0x0],[0x19,0x0,-0x1e],[0x19,0x2,0x1e],[0x32,0x4,-0x1e],[0x32,-0x2,0x1e],[0x32,0x2,-0x1e],[0x32,-0x6,0x1e],[0x32,0x6,-0x1e],[0x32,-0x6,0x1e],[0x32,-0x4,0x0],[0x32,0x6,0x1e],[0x19,-0x2,-0x1e]],'track5':[[0xa,0x0,0x0],[0x19,0x2,0xa],[0x19,0x2,0x1e],[0x32,-0x4,0x1e],[0x32,0x4,-0x1e],[0x50,0x4,-0x1e],[0x32,-0x6,0x1e],[0x19,-0x6,0x1e],[0x32,0x6,-0x1e],[0x19,-0x4,0x14],[0x32,-0x6,-0x1e],[0x32,0x2,-0x1e]],'track6':[[0xa,0x0,0x0],[0x19,-0x2,0x14],[0x19,-0x6,0x0],[0x19,-0x6,-0x14],[0x32,0x6,-0x14],[0x19,0x4,0x0],[0x19,-0x6,0xa],[0x32,0x6,0x1e],[0x19,-0x4,-0xa],[0x19,0x6,-0x14],[0x19,-0x6,0x0],[0x32,-0x6,-0x14],[0x19,0x2,0x1e],[0x32,0x6,-0xa],[0x19,-0x6,0xa]],'track7':[[0xa,0x0,0x0],[0x19,0x2,0xa],[0x19,0x4,0x14],[0x32,-0x4,0x0],[0x19,-0x4,-0xa],[0x19,-0x2,-0x1e],[0x19,0x6,0x1e],[0x32,0x4,-0x1e],[0x19,-0x4,0x0],[0x19,-0x6,0x0],[0x19,0x6,0x0],[0x32,0x6,-0x14],[0x19,-0x6,0x1e],[0x19,-0x6,-0x14],[0x19,0x6,0x1e],[0x32,-0x4,-0xa]],'track8':[[0xa,0x0,0x0],[0x19,-0x2,0x14],[0x19,-0x6,-0x1e],[0x19,-0x6,0xa],[0x32,0x6,-0x14],[0x19,0x4,0x1e],[0x19,-0x6,-0xa],[0x32,0x6,0x1e],[0x19,0x4,-0x1e],[0x50,-0x6,0x14],[0x19,0x4,-0x14],[0x19,-0x6,0xa],[0x50,0x6,-0xa],[0x19,-0x6,0x14],[0x19,-0x6,-0x14]],'track9':[[0xa,0x0,0x0],[0x19,0x4,0x0],[0x32,-0x4,0x1e],[0x50,0x6,0x0],[0x50,-0x6,-0x14],[0x32,0x6,0x14],[0x19,-0x4,0x14],[0x19,-0x6,0x14],[0x50,0x6,-0x1e],[0x19,-0x4,0x0],[0x19,-0x6,-0x14],[0x19,-0x6,-0x14],[0x19,0x2,0x14],[0x32,-0x2,-0x14]],'track10':[[0xa,0x0,0x0],[0x19,-0x6,0x14],[0x19,0x4,0x1e],[0x19,-0x2,0xa],[0x32,0x6,-0x1e],[0x19,-0x6,-0x1e],[0x19,-0x4,-0x14],[0x32,-0x6,0x0],[0x50,0x6,0xa],[0x19,-0x6,-0x14],[0x32,0x6,0xa],[0x32,-0x6,-0xa],[0x19,-0x6,0x0],[0x19,0x6,0x14],[0x19,0x4,0xa]],'trackDefault':[[0x19,0x0,0x0],[0x19,0x0,0x0],[0x19,0x0,0x0],[0x19,0x0,0x0]],'speedUpStartingSegmentSpawnPos':0x78,'speedUpSegmentSpawnDistance':0x6e,'fuelStartingSegmentPos':0xb4,'fuelSegmentSpawnDistance':0xb4,'init':function(){
this['segmentLength']=0xc8,this['roadRotation']=0x0,this['groundSlice']=0x10,this['groundSliceCount']=0x0,this['initLevels']();

},'initLevels':function(){
0x0==this['enabledTracks']['length']&&this['enabledTracks']['push'](0x1);
for(var _0x3af90c=0x0;
_0x3af90c<this['enabledTracks']['length'];
_0x3af90c++)this['initLevel'](this['enabledTracks'][_0x3af90c]);

},'getTotalEnabledTracks':function(){
return this['enabledTracks']['length'];

},'resetTempData':function(){
this['tempSegments']=[],this['groundSliceCount']=this['roadRotation']=0x0,this['tempEndLineDistance']=this['tempEndLineSegment']=null,this['tempTrackLength']=0x0;

},'initLevel':function(_0x3aa7e0){
var _0x3a0725={

};
this['resetTempData'](),this['initRoad'](_0x3aa7e0),_0x3a0725['segments']=this['tempSegments'],_0x3a0725['endLineSegment']=this['tempEndLineSegment'],_0x3a0725['endLineDistance']=this['tempEndLineDistance'],_0x3a0725['trackLength']=this['tempTrackLength'],this['levelData']['push'](_0x3a0725);

},'initRoad':function(_0x30e60b){
_0x30e60b=this['track'+_0x30e60b],null==_0x30e60b&&(_0x30e60b=this['trackDefault']);
for(var _0x3f281d,_0x44012c=0x0;
_0x44012c<_0x30e60b['length'];
_0x44012c++)_0x3f281d=_0x30e60b[_0x44012c],this['addSegmentData'](_0x3f281d[0x0],_0x3f281d[0x1],_0x3f281d[0x2]);
this['setEndLineSegment'](),this['tempTrackLength']=this['tempSegments']['length']*this['segmentLength'];

},'initSpeedUp':function(){
for(var _0x2620ea=this['speedUpStartingSegmentSpawnPos'];
_0x2620ea<this['tempEndLineSegment']['index'];
_0x2620ea+=this['speedUpSegmentSpawnDistance'])this['addSpeedUp'](_0x2620ea,-0.5+Math['random'](0x64));

},'addSegmentData':function(_0x52ebb7,_0x428154,_0x320203){
this['addRoad'](_0x52ebb7,_0x52ebb7,_0x52ebb7,_0x428154,_0x320203);

},'addStraight':function(_0x3f5eb6){
_0x3f5eb6=_0x3f5eb6||this['road']['LENGTH']['MEDIUM'],this['addRoad'](_0x3f5eb6,_0x3f5eb6,_0x3f5eb6,0x0);

},'addHillCurve':function(_0xaa0ed9,_0x2af93e,_0x5a4623){
_0xaa0ed9=_0xaa0ed9||this['road']['LENGTH']['MEDIUM'],_0x2af93e=_0x2af93e||this['road']['CURVE']['MEDIUM'],this['addRoad'](_0xaa0ed9,_0xaa0ed9,_0xaa0ed9,_0x2af93e,_0x5a4623||0x0);

},'addHill':function(_0x3d465d,_0x485750){
_0x3d465d=_0x3d465d||this['road']['LENGTH']['MEDIUM'],_0x485750=_0x485750||this['road']['HILL']['MEDIUM'],this['addRoad'](_0x3d465d,_0x3d465d,_0x3d465d,0x0,_0x485750);

},'addCurve':function(_0x596fde,_0x1232b4){
_0x596fde=_0x596fde||this['road']['LENGTH']['MEDIUM'],_0x1232b4=_0x1232b4||this['road']['CURVE']['MEDIUM'],this['addRoad'](_0x596fde,_0x596fde,_0x596fde,_0x1232b4);

},'addDownhillToEnd':function(_0x35b82d){
_0x35b82d=_0x35b82d||0xc8,this['addRoad'](_0x35b82d,_0x35b82d,_0x35b82d,-this['road']['CURVE']['EASY'],-this['lastY']()/this['segmentLength']);

},'addLowRollingHills':function(_0x1de6d2,_0x2bd291){
_0x1de6d2=_0x1de6d2||this['road']['LENGTH']['SHORT'],_0x2bd291=_0x2bd291||this['road']['HILL']['LOW'],this['addRoad'](_0x1de6d2,_0x1de6d2,_0x1de6d2,0x0,_0x2bd291/0x2),this['addRoad'](_0x1de6d2,_0x1de6d2,_0x1de6d2,0x0,-_0x2bd291),this['addRoad'](_0x1de6d2,_0x1de6d2,_0x1de6d2,0x0,_0x2bd291),this['addRoad'](_0x1de6d2,_0x1de6d2,_0x1de6d2,0x0,0x0),this['addRoad'](_0x1de6d2,_0x1de6d2,_0x1de6d2,0x0,_0x2bd291/0x2),this['addRoad'](_0x1de6d2,_0x1de6d2,_0x1de6d2,0x0,0x0);

},'addSCurves':function(){
this['addRoad'](this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],-this['road']['CURVE']['EASY']),this['addRoad'](this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['CURVE']['MEDIUM']),this['addRoad'](this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['CURVE']['EASY']),this['addRoad'](this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],-this['road']['CURVE']['EASY']),this['addRoad'](this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],this['road']['LENGTH']['MEDIUM'],-this['road']['CURVE']['MEDIUM']);

},'addRoad':function(_0xca08e3,_0x171bee,_0x255b3d,_0x82f301,_0x26ae63){
var _0x2cf007=this['lastY']();
_0x26ae63=_0x2cf007+this['toInt'](_0x26ae63,0x0)*this['segmentLength'];
var _0x5f08de,_0x4549d8=_0xca08e3+_0x171bee+_0x255b3d;
for(_0x5f08de=0x0;
_0x5f08de<_0xca08e3;
_0x5f08de++)this['addSegment'](this['easeIn'](0x0,_0x82f301,_0x5f08de/_0xca08e3),this['easeInOut'](_0x2cf007,_0x26ae63,_0x5f08de/_0x4549d8));
for(_0x5f08de=0x0;
_0x5f08de<_0x171bee;
_0x5f08de++)this['addSegment'](_0x82f301,this['easeInOut'](_0x2cf007,_0x26ae63,(_0xca08e3+_0x5f08de)/_0x4549d8));
for(_0x5f08de=0x0;
_0x5f08de<_0x255b3d;
_0x5f08de++)this['addSegment'](this['easeInOut'](_0x82f301,0x0,_0x5f08de/_0x255b3d),this['easeInOut'](_0x2cf007,_0x26ae63,(_0xca08e3+_0x171bee+_0x5f08de)/_0x4549d8));

},'addSpeedUp':function(_0x4a4b5e,_0x5c0d85){
_0x4a4b5e-=0x5;
if(this['tempSegments']['length']>_0x4a4b5e+0x3){
for(var _0x5c4b6e=0x0;
0x5>_0x5c4b6e;
_0x5c4b6e++)this['tempSegments'][_0x4a4b5e+_0x5c4b6e]['speedUpData']['enabled']=!0x0,this['tempSegments'][_0x4a4b5e+_0x5c4b6e]['speedUpData']['sliceCount']=0x4-_0x5c4b6e,this['tempSegments'][_0x4a4b5e+_0x5c4b6e]['speedUpData']['offset']=_0x5c0d85,this['tempSegments'][_0x4a4b5e+_0x5c4b6e]['speedUpData']['minOffset']=_0x5c0d85-this['speedUpSizeOffset'],this['tempSegments'][_0x4a4b5e+_0x5c4b6e]['speedUpData']['maxOffset']=_0x5c0d85+this['speedUpSizeOffset'];

}
},'addSpeedUp2':function(_0x398007,_0x3db4cc,_0x5af11b){
_0x398007-=0x5;
for(var _0x432564=0x0;
0x5>_0x432564;
_0x432564++)_0x5af11b[_0x398007+_0x432564]['speedUpData']['enabled']=!0x0,_0x5af11b[_0x398007+_0x432564]['speedUpData']['sliceCount']=0x4-_0x432564,_0x5af11b[_0x398007+_0x432564]['speedUpData']['offset']=_0x3db4cc,_0x5af11b[_0x398007+_0x432564]['speedUpData']['minOffset']=_0x3db4cc-this['speedUpSizeOffset'],_0x5af11b[_0x398007+_0x432564]['speedUpData']['maxOffset']=_0x3db4cc+this['speedUpSizeOffset'];

},'addSegment':function(_0x49a4ea,_0x5ac20f){
var _0x579094=this['tempSegments']['length'];
this['roadRotation']+=0.24544562015*_0x49a4ea,this['tempSegments']['push']({
'index':_0x579094,'p1':{
'world':{
'y':this['lastY'](),'z':_0x579094*this['segmentLength']
},'camera':{

},'screen':{

}
},'p2':{
'world':{
'y':_0x5ac20f,'z':(_0x579094+0x1)*this['segmentLength']
},'camera':{

},'screen':{

}
},'sprites':[],'cars':[],'smokes':[],'speedups':[],'fuels':[],'curve':_0x49a4ea,'segmentRotation':this['roadRotation'],'groundSliceCount':this['groundSliceCount'],'speedUpData':{
'enabled':!0x1,'sliceCount':0x0,'offset':0x0
}
}),this['groundSliceCount']--,0x0>this['groundSliceCount']&&(this['groundSliceCount']=this['groundSlice']-0x1);

},'setEndLineSegment':function(){
this['tempEndLineSegment']=this['tempSegments'][this['tempSegments']['length']-0x1],this['tempEndLineDistance']=this['tempEndLineSegment']['index']*this['segmentLength'];

},'lastY':function(){
return 0x0==this['tempSegments']['length']?0x0:this['tempSegments'][this['tempSegments']['length']-0x1]['p2']['world']['y'];

},'toInt':function(_0x599916,_0xb9f7b2){
if(null!==_0x599916){
var _0x1574ff=parseInt(_0x599916,0xa);
if(!isNaN(_0x1574ff))return _0x1574ff;

}return this['toInt'](_0xb9f7b2,0x0);

},'easeIn':function(_0x44d7b2,_0x45e360,_0x1b4167){
return _0x44d7b2+(_0x45e360-_0x44d7b2)*Math['pow'](_0x1b4167,0x2);

},'easeOut':function(_0x742c47,_0x369a93,_0x1d19c5){
return _0x742c47+(_0x369a93-_0x742c47)*(0x1-Math['pow'](0x1-_0x1d19c5,0x2));

},'easeInOut':function(_0x284bd9,_0x1b7b6c,_0x5e6a4a){
return _0x284bd9+(_0x1b7b6c-_0x284bd9)*(-Math['cos'](_0x5e6a4a*Math['PI'])/0x2+0.5);

},'getFixedPRN':function(_0x2185d9,_0x5062d7){
var _0x5b391b=0x64*_0x2185d9+_0x5062d7+0x6d2b79f5,_0x5b391b=Math['imul'](_0x5b391b^_0x5b391b>>>0xf,_0x5b391b|0x1),_0x5b391b=_0x5b391b^_0x5b391b+Math['imul'](_0x5b391b^_0x5b391b>>>0x7,_0x5b391b|0x3d);
return((_0x5b391b^_0x5b391b>>>0xe)>>>0x0)/0x100000000;

},'getLevelData':function(_0x346f2a){
if(_0x346f2a<=this['levelData']['length']&&0x0<_0x346f2a){
_0x346f2a=this['levelData'][_0x346f2a-0x1];
for(var _0x4f3f69={
'segments':[],'endLineSegment':null,'endLineDistance':null,'trackLength':0x0
},_0x301be4=0x0;
_0x301be4<_0x346f2a['segments']['length'];
_0x301be4++)_0x4f3f69['segments']['push']({
'index':_0x301be4,'p1':{
'world':{
'y':_0x346f2a['segments'][_0x301be4]['p1']['world']['y'],'z':_0x346f2a['segments'][_0x301be4]['p1']['world']['z']
},'camera':{

},'screen':{

}
},'p2':{
'world':{
'y':_0x346f2a['segments'][_0x301be4]['p2']['world']['y'],'z':_0x346f2a['segments'][_0x301be4]['p2']['world']['z']
},'camera':{

},'screen':{

}
},'sprites':[],'cars':[],'smokes':[],'speedups':[],'fuels':[],'curve':_0x346f2a['segments'][_0x301be4]['curve'],'segmentRotation':_0x346f2a['segments'][_0x301be4]['segmentRotation'],'groundSliceCount':_0x346f2a['segments'][_0x301be4]['sliceCount'],'speedUpData':{
'enabled':!0x1,'sliceCount':0x0,'offset':0x0
}
});
return _0x4f3f69['endLineSegment']=_0x4f3f69['segments'][_0x4f3f69['segments']['length']-0x1],_0x4f3f69['endLineDistance']=_0x346f2a['endLineDistance'],_0x4f3f69['trackLength']=_0x346f2a['trackLength'],_0x4f3f69;

}return null;

},'resetSegments':function(_0x401ca0){
for(var _0xb32d31=0x0;
_0xb32d31<_0x401ca0['length'];
_0xb32d31++)_0x401ca0[_0xb32d31]['sprites']=[],_0x401ca0[_0xb32d31]['cars']=[],_0x401ca0[_0xb32d31]['smokes']=[],_0x401ca0[_0xb32d31]['speedups']=[],_0x401ca0[_0xb32d31]['fuels']=[];

},'copyLevel':function(_0x38268b,_0x227d77){
var _0x34cb89={
'segments':[],'endLineSegment':null,'endLineDistance':null,'trackLength':0x0
},_0x409844=_0x227d77['groundSliceCount'];
_0x409844--,0x0>_0x409844&&(_0x409844=this['groundSlice']-0x1);
for(var _0x45a1ca=0x0;
_0x45a1ca<_0x38268b['segments']['length'];
_0x45a1ca++)_0x34cb89['segments']['push']({
'index':_0x227d77['index']+0x1+_0x45a1ca,'p1':{
'world':{
'y':_0x227d77['p2']['world']['y']+_0x38268b['segments'][_0x45a1ca]['p1']['world']['y'],'z':_0x227d77['p2']['world']['z']+_0x45a1ca*this['segmentLength']
},'camera':{

},'screen':{

}
},'p2':{
'world':{
'y':_0x227d77['p2']['world']['y']+_0x38268b['segments'][_0x45a1ca]['p2']['world']['y'],'z':_0x227d77['p2']['world']['z']+(_0x45a1ca+0x1)*this['segmentLength']
},'camera':{

},'screen':{

}
},'sprites':[],'cars':[],'smokes':[],'speedups':[],'fuels':[],'curve':_0x38268b['segments'][_0x45a1ca]['curve']+_0x227d77['curve'],'segmentRotation':_0x38268b['segments'][_0x45a1ca]['segmentRotation']+_0x227d77['segmentRotation'],'groundSliceCount':_0x409844,'speedUpData':{
'enabled':!0x1,'sliceCount':0x0,'offset':0x0
}
});
return _0x34cb89['endLineSegment']=_0x34cb89['segments'][_0x34cb89['segments']['length']-0x1],_0x34cb89['endLineDistance']=_0x38268b['endLineDistance'],_0x34cb89['trackLength']=_0x38268b['trackLength'],_0x34cb89;

},'getNextLevel':function(_0x10a64b,_0x15c348){
return this['copyLevel'](this['levelData'][_0x10a64b-0x1],_0x15c348);

},'initSpeedUpPlatform':function(_0x5bad7f,_0x1738b2){
for(var _0x29c727=_0x1738b2;
_0x29c727<_0x5bad7f['length'];
_0x29c727++)_0x29c727<this['speedUpStartingSegmentSpawnPos']||0x0==(_0x29c727-this['speedUpStartingSegmentSpawnPos'])%this['speedUpSegmentSpawnDistance']&&this['addSpeedUp2'](_0x29c727,-0.5+Math['random'](),_0x5bad7f);

},'getFuelSpawnPoints':function(_0x34f765,_0x157d03){
for(var _0x1f34ed=[],_0x2b1a1d=_0x157d03;
_0x2b1a1d<_0x34f765['length'];
_0x2b1a1d++)0x0==(_0x2b1a1d-this['fuelStartingSegmentPos'])%this['fuelSegmentSpawnDistance']&&0x0<=_0x2b1a1d-this['fuelStartingSegmentPos']&&_0x1f34ed['push'](_0x2b1a1d);
return _0x1f34ed;

}
});

}),ig['baked']=!0x0,ig['module']('game.utilities.name-and-avatar')['defines'](function(){
NameAndAvatar=ig['Class']['extend']({
'BOT_NAMES':'Adam\x20amanda19\x20ashley91\x20Astroboy\x20Ava\x20Bender\x20Brian\x20bubbles\x20C-3PO\x20caroline\x20cody95\x20DaviD\x20DIANE\x20Dracoola\x20EDI\x20eric108\x20EVE\x20F3LIX\x20GLaDOS\x20HAL-9000\x20james07\x20jeanxo\x20Jessica\x20Johnny5\x20JoycE\x20julie404\x20KAT13\x20KEVIN\x20Kira\x20KITT\x20lisa\x20michael\x20nic0le\x20nich0las\x20REbEcCa\x20rose\x20RuSSeLL\x20scott\x20SHODAN\x20Siri\x20steven\x20Teddy\x20Tedomi\x20THOR\x20tinacook\x20WALL-E\x20Zorro\x20Abe\x20Abraham\x20Abigail\x20Alex\x20Alexander\x20Adelaide\x20Arch\x20Archie\x20Allie\x20Alice\x20Augustus\x20Barbara\x20Bart\x20Bartholomew\x20Becky\x20Cager\x20Bella\x20Isabella\x20Chan\x20Elizabeth\x20Con\x20Cornelius\x20Beth\x20Cuddy\x20Betty\x20Cyrus\x20Richard\x20Derrick\x20Barney\x20Sabrina\x20Robert\x20Carrie\x20Dyer\x20Cassie\x20Cassandra\x20Cindy\x20Cynthia\x20Luciana\x20Fanny\x20Nathaniel\x20Clara\x20Clarinda\x20Fate\x20Cleophas\x20Fred\x20Frederick\x20Connie\x20Constance\x20Eugene\x20Crece\x20Gus\x20August\x20Harold\x20Henry\x20Philadelphia\x20Hamilton\x20Damaris\x20Hank\x20Dolly\x20Dorothy\x20Harry\x20Theodosia\x20Edie\x20Isaac\x20Ellen\x20Eleanor\x20Jack\x20Jackson\x20John\x20Jacob\x20Marietta\x20Jeremy\x20Jerry\x20Gerald\x20Jude\x20Frankie\x20Frances\x20Flora\x20Hezekiah\x20Kit\x20Christopher\x20Larry\x20Lawrence\x20Virginia\x20Malcolm\x20Nate\x20Edwin\x20Edward\x20Harriet\x20Newton\x20Ollie\x20Oliver\x20Hermione\x20Patrick\x20Aquilla\x20Quill\x20Jenny\x20Jane\x20Janet\x20Rias\x20Zachariah\x20Judy\x20Sandy\x20Julie\x20Julia\x20Kate\x20Kathleen\x20Tad\x20Christina\x20Ming\x20Kitty\x20Azariah\x20Ismael\x20Virgil\x20Theo\x20William\x20Angeline\x20Wiley\x20Olive\x20Charlotte\x20Lollie\x20Amanda\x20Mary\x20Margaret\x20Martha\x20Amelia\x20Jemima\x20Mini\x20Anna\x20Agnes\x20Helen\x20Nancy\x20Joan\x20Phil\x20Rana\x20Ratna\x20Monica\x20Irene\x20Cecily\x20Susan\x20Susannah\x20Natalie\x20Zaha\x20Song\x20Dijk\x20Dipsi\x20Lala\x20Karim\x20Paul\x20Whyne\x20Riawan\x20Ridwan\x20Kamil'['split']('\x20'),'NO_AVAILABLE_NAME':'NO\x20AVAILABLE\x20NAME','init':function(){
this['resetAvailableNames']();

},'resetAvailableNames':function(){
this['availableNameIndex']=[];
for(var _0x58f794=0x0;
_0x58f794<this['BOT_NAMES']['length'];
_0x58f794++)this['availableNameIndex']['push'](_0x58f794);

},'getRandomName':function(){
return this['BOT_NAMES'][Math['floor'](Math['random']()*this['BOT_NAMES']['length'])];

},'getNonRepeatingRandomName':function(){
if(0x0<this['availableNameIndex']['length']){
randomIndex=Math['floor'](Math['random']()*this['availableNameIndex']['length']);
var _0x5c9eaf=this['BOT_NAMES'][this['availableNameIndex'][randomIndex]];
return this['availableNameIndex']['splice'](randomIndex,0x1),_0x5c9eaf;

}return this['NO_AVAILABLE_NAME'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x5d7b0c,_0x48f840,_0x690cc2){
this['parent'](_0x5d7b0c,_0x48f840,_0x690cc2),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0x5f20e6,_0x2ba703,_0x32fce8,_0x134f42,_0x525157){
return _0x5f20e6={
'x':_0x2ba703,'y':_0x32fce8,'width':_0x134f42,'height':_0x525157,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x5f20e6
},this['objects']['push'](_0x5f20e6),_0x5f20e6;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x19740f=ig['system']['tick'];
_0x19740f>0x1/0x3c&&(_0x19740f=0x1/0x3c),this['updateLocalTween'](_0x19740f),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x24c4c3){

}
},'addLocalDelayedCall':function(_0x3afd0d,_0x160761){
this['addLocalTweenTo'](null,{

},_0x3afd0d,this['easeNone'],0x0,_0x160761);

},'addLocalTweenTo':function(_0x286718,_0x3a6f14,_0x49e464,_0x215508,_0x183de,_0x4fbb34){
'undefined'==typeof _0x183de&&(_0x183de=0x0),'undefined'==typeof _0x215508&&(_0x215508=this['easeNone']),'undefined'==typeof _0x4fbb34&&(_0x4fbb34=null),_0x49e464={
'obj':_0x286718,'endProperties':_0x3a6f14,'duration':_0x49e464,'easing':_0x215508,'delay':_0x183de,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x4fbb34
};
for(var _0x337b9a in _0x3a6f14)Object['hasOwnProperty']['call'](_0x3a6f14,_0x337b9a)&&(_0x49e464['startProperties'][_0x337b9a]=_0x286718[_0x337b9a],_0x49e464['deltaProperties'][_0x337b9a]=_0x3a6f14[_0x337b9a]-_0x286718[_0x337b9a]);
this['localTweens']['push'](_0x49e464);

},'updateLocalTween':function(_0x93ae0e){
for(var _0x494672=0x0;
_0x494672<this['localTweens']['length'];
_0x494672++){
var _0x542bf7=this['localTweens'][_0x494672];
if(0x0<_0x542bf7['delay'])_0x542bf7['delay']-=_0x93ae0e;
else{
_0x542bf7['elapsed']+=_0x93ae0e;
for(var _0x3ff4c3 in _0x542bf7['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x542bf7['deltaProperties'],_0x3ff4c3)){
var _0x39fd0a=_0x542bf7['deltaProperties'][_0x3ff4c3],_0x58cbc8=_0x542bf7['startProperties'][_0x3ff4c3],_0x39f3fe=_0x542bf7['easing'],_0x3481c8=_0x542bf7['elapsed']/_0x542bf7['duration'];
0x1<_0x3481c8&&(_0x3481c8=0x1),_0x3481c8=_0x39f3fe(_0x3481c8),_0x542bf7['obj'][_0x3ff4c3]=_0x58cbc8+_0x39fd0a*_0x3481c8;

}if(_0x542bf7['elapsed']>=_0x542bf7['duration']&&(this['localTweens']['splice'](_0x494672,0x1),_0x494672--,_0x542bf7['onComplete']))_0x542bf7['onComplete']();

}
}
},'quadOut':function(_0x239c09){
return-_0x239c09*(_0x239c09-0x2);

},'quartOut':function(_0xc00218){
return-(--_0xc00218*_0xc00218*_0xc00218*_0xc00218-0x1);

},'backOut':function(_0x5aee58){
return(_0x5aee58-=0x1)*_0x5aee58*(2.70158*_0x5aee58+1.70158)+0x1;

},'easeNone':function(_0x2fdbb8){
return _0x2fdbb8;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x2f0736=ig['system']['context'];
_0x2f0736['fillStyle']='#ffffff',_0x2f0736['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x2f0736=0x0;
_0x2f0736<this['objects']['length'];
_0x2f0736++){
var _0x474a15=this['objects'][_0x2f0736];
0x1<_0x474a15['alpha']&&(_0x474a15['alpha']=0x1);
if(0x0!=_0x474a15['scaleX']&&0x0!=_0x474a15['scaleY']&&0x0<_0x474a15['alpha'])this[_0x474a15['drawFunctionName']](_0x474a15);

}
}
},'drawLogoShield':function(_0x509fde){
this['logoCanvas']||(this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=0x2*Math['max'](ig['system']['width'],ig['system']['height']),this['logoCanvas']['height']=0x2*Math['max'](ig['system']['width'],ig['system']['height']));
var _0x3803f4=this['logoCanvas']['getContext']('2d'),_0x3d9ed1=_0x509fde['width']*_0x509fde['scaleX'],_0x516cb9=_0x509fde['height']*_0x509fde['scaleY'],_0x689d10=0x0,_0xaf47dc=0x0;
_0x3803f4['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x3803f4['save'](),_0x3803f4['fillStyle']='#e35026',_0x3803f4['beginPath'](),_0x3803f4['moveTo'](_0x689d10+0.06*_0x3d9ed1,_0xaf47dc),_0x3803f4['lineTo'](_0x689d10+0.94*_0x3d9ed1,_0xaf47dc),_0x3803f4['lineTo'](_0x689d10+0.86*_0x3d9ed1,_0xaf47dc+0.89*_0x516cb9),_0x3803f4['lineTo'](_0x689d10+0.5*_0x3d9ed1,_0xaf47dc+_0x516cb9),_0x3803f4['lineTo'](_0x689d10+0.14*_0x3d9ed1,_0xaf47dc+0.89*_0x516cb9),_0x3803f4['closePath'](),_0x3803f4['fill'](),_0x3803f4['fillStyle']='#ee652b',_0x3803f4['beginPath'](),_0x3803f4['moveTo'](_0x689d10+0.5*_0x3d9ed1,_0xaf47dc+0.07*_0x516cb9),_0x3803f4['lineTo'](_0x689d10+0.86*_0x3d9ed1,_0xaf47dc+0.07*_0x516cb9),_0x3803f4['lineTo'](_0x689d10+0.79*_0x3d9ed1,_0xaf47dc+0.84*_0x516cb9),_0x3803f4['lineTo'](_0x689d10+0.5*_0x3d9ed1,_0xaf47dc+0.92*_0x516cb9),_0x3803f4['closePath'](),_0x3803f4['fill'](),_0x3803f4['restore'](),_0x689d10=ig['system']['width']/0x2+_0x509fde['x']-_0x3d9ed1/0x2,_0xaf47dc=ig['system']['height']/0x2+_0x509fde['y']-_0x516cb9/0x2,_0x3803f4=ig['system']['context'],_0x3803f4['globalAlpha']=_0x509fde['alpha'],_0x3803f4['drawImage'](this['logoCanvas'],0x0,0x0,_0x3d9ed1,_0x516cb9,_0x689d10,_0xaf47dc,_0x3d9ed1,_0x516cb9),_0x3803f4['globalAlpha']=0x1;

},'drawLetterM':function(_0x2d1ff4){
var _0x26d1c4=ig['system']['context'],_0x4730e2=_0x2d1ff4['width']*_0x2d1ff4['scaleX'],_0xeda027=_0x2d1ff4['height']*_0x2d1ff4['scaleY'],_0xaf7c2b=ig['system']['width']/0x2+_0x2d1ff4['x']-_0x4730e2/0x2,_0x362563=ig['system']['height']/0x2+_0x2d1ff4['y']-_0xeda027/0x2;
_0x26d1c4['save'](),_0x26d1c4['globalAlpha']=_0x2d1ff4['alpha'],_0x26d1c4['fillStyle']='#ffffff',_0x26d1c4['beginPath'](),_0x26d1c4['moveTo'](_0xaf7c2b+0.25*_0x4730e2,_0x362563+0.2*_0xeda027),_0x26d1c4['lineTo'](_0xaf7c2b+0.4*_0x4730e2,_0x362563+0.2*_0xeda027),_0x26d1c4['lineTo'](_0xaf7c2b+0.5*_0x4730e2,_0x362563+0.37*_0xeda027),_0x26d1c4['lineTo'](_0xaf7c2b+0.6*_0x4730e2,_0x362563+0.2*_0xeda027),_0x26d1c4['lineTo'](_0xaf7c2b+0.75*_0x4730e2,_0x362563+0.2*_0xeda027),_0x26d1c4['lineTo'](_0xaf7c2b+0.75*_0x4730e2,_0x362563+0.7*_0xeda027),_0x26d1c4['lineTo'](_0xaf7c2b+0.6*_0x4730e2,_0x362563+0.7*_0xeda027),_0x26d1c4['lineTo'](_0xaf7c2b+0.6*_0x4730e2,_0x362563+0.45*_0xeda027),_0x26d1c4['lineTo'](_0xaf7c2b+0.5*_0x4730e2,_0x362563+0.63*_0xeda027),_0x26d1c4['lineTo'](_0xaf7c2b+0.4*_0x4730e2,_0x362563+0.45*_0xeda027),_0x26d1c4['lineTo'](_0xaf7c2b+0.4*_0x4730e2,_0x362563+0.7*_0xeda027),_0x26d1c4['lineTo'](_0xaf7c2b+0.25*_0x4730e2,_0x362563+0.7*_0xeda027),_0x26d1c4['closePath'](),_0x26d1c4['fill'](),_0x26d1c4['globalAlpha']=0x1,_0x26d1c4['restore']();

},'drawText':function(_0x33a76d){
if(ig['splashLogoFontLoaded']){
var _0x9df967=ig['system']['context'],_0x59b215=_0x33a76d['height']*_0x33a76d['scaleY'],_0x3172f0=ig['system']['width']/0x2+_0x33a76d['x'],_0xc9af02=ig['system']['height']/0x2+_0x33a76d['y'];
_0x9df967['save'](),_0x9df967['globalAlpha']=_0x33a76d['alpha'],_0x33a76d=Math['round'](0x73/0x98*_0x59b215);
var _0x170be1=Math['round'](0x3e/0x98*_0x59b215);
_0x9df967['textAlign']='left',_0x9df967['fillStyle']='#316198',_0x9df967['font']=_0x33a76d+'px\x20logofont',_0x9df967_0x9df967['font']=_0x170be1+'px\x20logofont',_0x9df967['fillText']('HTML5\x20gaming\x20solutions',_0x3172f0-0.02*_0x170be1,_0xc9af02+_0x59b215-0.1*_0x170be1),_0x9df967['globalAlpha']=0x1,_0x9df967['restore']();

}
},'drawCover':function(_0x269525){
var _0x5568c6=ig['system']['context'],_0x34dbfd=ig['system']['width']/0x2+_0x269525['x'];
_0x5568c6['save'](),_0x5568c6['globalAlpha']=_0x269525['alpha'],_0x5568c6['fillStyle']='#ffffff',_0x5568c6['fillRect'](_0x34dbfd-ig['system']['width'],0x0,ig['system']['width'],ig['system']['height']),_0x5568c6['globalAlpha']=0x1,_0x5568c6['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0x15f6b1=function(_0x382cf2,_0x355137){
document['addEventListener']?_0x382cf2['addEventListener']('scroll',_0x355137,!0x1):_0x382cf2['attachEvent']('scroll',_0x355137);

},_0x3bc4a1=function(_0x1a83e7){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x1a83e7)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x2bed4a=function(_0x19a132,_0x366ca9){
_0x19a132['a']['style']['cssText']='max-width:none;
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
font:'+_0x366ca9+';
';

},_0x507093=function(_0x41dc32){
var _0x5d522b=_0x41dc32['a']['offsetWidth'],_0x41c81c=_0x5d522b+0x64;
return _0x41dc32['f']['style']['width']=_0x41c81c+'px',_0x41dc32['c']['scrollLeft']=_0x41c81c,_0x41dc32['b']['scrollLeft']=_0x41dc32['b']['scrollWidth']+0x64,_0x41dc32['g']!==_0x5d522b?(_0x41dc32['g']=_0x5d522b,!0x0):!0x1;

},_0x4f9b7c=function(_0x22ac8d,_0x29db23){
function _0x231e3d(){
var _0x1c77fa=_0x4fa8a8;
_0x507093(_0x1c77fa)&&_0x1c77fa['a']['parentNode']&&_0x29db23(_0x1c77fa['g']);

}var _0x4fa8a8=_0x22ac8d;
_0x15f6b1(_0x22ac8d['b'],_0x231e3d),_0x15f6b1(_0x22ac8d['c'],_0x231e3d),_0x507093(_0x22ac8d);

},_0x395810=function(_0x5e7990,_0x10d475){
var _0x358d46=_0x10d475||{

};
this['family']=_0x5e7990,this['style']=_0x358d46['style']||'normal',this['weight']=_0x358d46['weight']||'normal',this['stretch']=_0x358d46['stretch']||'normal';

},_0x3683a4=function(){
return null===_0x10fe32&&(_0x10fe32=!!document['fonts']),_0x10fe32;

},_0x1f5817=function(){
if(null===_0x2e7790){
var _0x45a444=document['createElement']('div');
try{
_0x45a444['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x41af03){

}_0x2e7790=''!==_0x45a444['style']['font'];

}return _0x2e7790;

},_0x42e0cb=function(_0x27aee0,_0x5a7548){
return[_0x27aee0['style'],_0x27aee0['weight'],_0x1f5817()?_0x27aee0['stretch']:'','100px',_0x5a7548]['join']('\x20');

},_0x4c683d=null,_0x478b00=null,_0x2e7790=null,_0x10fe32=null;
_0x395810['prototype']['load']=function(_0x3600d8,_0x1a2c00){
var _0x347fad=this,_0x140f3b=_0x3600d8||'BESbswy',_0x5ed9d1=0x0,_0x1278f6=_0x1a2c00||0xbb8,_0x41c657=new Date()['getTime']();
return new Promise(function(_0x462985,_0x1e8d57){
var _0x2604a4;
if(_0x2604a4=_0x3683a4())null===_0x478b00&&(_0x3683a4()&&/Apple/['test'](window['navigator']['vendor'])?(_0x2604a4=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x478b00=!!_0x2604a4&&0x25b>parseInt(_0x2604a4[0x1],0xa)):_0x478b00=!0x1),_0x2604a4=!_0x478b00;
if(_0x2604a4){
_0x2604a4=new Promise(function(_0x1ceef4,_0x11f1e7){
function _0x4c76c8(){
new Date()['getTime']()-_0x41c657>=_0x1278f6?_0x11f1e7(Error(''+_0x1278f6+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x42e0cb(_0x347fad,'\x22'+_0x347fad['family']+'\x22'),_0x140f3b)['then'](function(_0x520c72){
0x1<=_0x520c72['length']?_0x1ceef4():setTimeout(_0x4c76c8,0x19);

},_0x11f1e7);

}_0x4c76c8();

});
var _0x3cbf5b=new Promise(function(_0x1dbed0,_0x59ce9a){
_0x5ed9d1=setTimeout(function(){
_0x59ce9a(Error(''+_0x1278f6+'ms\x20timeout\x20exceeded'));

},_0x1278f6);

});
Promise['race']([_0x3cbf5b,_0x2604a4])['then'](function(){
clearTimeout(_0x5ed9d1),_0x462985(_0x347fad);

},_0x1e8d57);

}else{
var _0x55686c=function(){
function _0x4aecd1(){
var _0x21de93;
if(_0x21de93=-0x1!=_0x470ca4&&-0x1!=_0x559de1||-0x1!=_0x470ca4&&-0x1!=_0x2b62bf||-0x1!=_0x559de1&&-0x1!=_0x2b62bf)(_0x21de93=_0x470ca4!=_0x559de1&&_0x470ca4!=_0x2b62bf&&_0x559de1!=_0x2b62bf)||(null===_0x4c683d&&(_0x21de93=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x4c683d=!!_0x21de93&&(0x218>parseInt(_0x21de93[0x1],0xa)||0x218===parseInt(_0x21de93[0x1],0xa)&&0xb>=parseInt(_0x21de93[0x2],0xa))),_0x21de93=_0x4c683d&&(_0x470ca4==_0x28fb88&&_0x559de1==_0x28fb88&&_0x2b62bf==_0x28fb88||_0x470ca4==_0xa77824&&_0x559de1==_0xa77824&&_0x2b62bf==_0xa77824||_0x470ca4==_0x42ce10&&_0x559de1==_0x42ce10&&_0x2b62bf==_0x42ce10)),_0x21de93=!_0x21de93;
_0x21de93&&(_0x549071['parentNode']&&_0x549071['parentNode']['removeChild'](_0x549071),clearTimeout(_0x5ed9d1),_0x462985(_0x347fad));

}function _0x51ebba(){
if(new Date()['getTime']()-_0x41c657>=_0x1278f6)_0x549071['parentNode']&&_0x549071['parentNode']['removeChild'](_0x549071),_0x1e8d57(Error(''+_0x1278f6+'ms\x20timeout\x20exceeded'));
else{
var _0x1d2b5a=document['hidden'];
if(!0x0===_0x1d2b5a||void 0x0===_0x1d2b5a)_0x470ca4=_0x48f8d3['a']['offsetWidth'],_0x559de1=_0x303025['a']['offsetWidth'],_0x2b62bf=_0x3e213d['a']['offsetWidth'],_0x4aecd1();
_0x5ed9d1=setTimeout(_0x51ebba,0x32);

}
}var _0x48f8d3=new _0x3bc4a1(_0x140f3b),_0x303025=new _0x3bc4a1(_0x140f3b),_0x3e213d=new _0x3bc4a1(_0x140f3b),_0x470ca4=-0x1,_0x559de1=-0x1,_0x2b62bf=-0x1,_0x28fb88=-0x1,_0xa77824=-0x1,_0x42ce10=-0x1,_0x549071=document['createElement']('div');
_0x549071['dir']='ltr',_0x2bed4a(_0x48f8d3,_0x42e0cb(_0x347fad,'sans-serif')),_0x2bed4a(_0x303025,_0x42e0cb(_0x347fad,'serif')),_0x2bed4a(_0x3e213d,_0x42e0cb(_0x347fad,'monospace')),_0x549071['appendChild'](_0x48f8d3['a']),_0x549071['appendChild'](_0x303025['a']),_0x549071['appendChild'](_0x3e213d['a']),document['body']['appendChild'](_0x549071),_0x28fb88=_0x48f8d3['a']['offsetWidth'],_0xa77824=_0x303025['a']['offsetWidth'],_0x42ce10=_0x3e213d['a']['offsetWidth'],_0x51ebba(),_0x4f9b7c(_0x48f8d3,function(_0x2f4d87){
_0x470ca4=_0x2f4d87,_0x4aecd1();

}),_0x2bed4a(_0x48f8d3,_0x42e0cb(_0x347fad,'\x22'+_0x347fad['family']+'\x22,sans-serif')),_0x4f9b7c(_0x303025,function(_0x11627f){
_0x559de1=_0x11627f,_0x4aecd1();

}),_0x2bed4a(_0x303025,_0x42e0cb(_0x347fad,'\x22'+_0x347fad['family']+'\x22,serif')),_0x4f9b7c(_0x3e213d,function(_0x52ae30){
_0x2b62bf=_0x52ae30,_0x4aecd1();

}),_0x2bed4a(_0x3e213d,_0x42e0cb(_0x347fad,'\x22'+_0x347fad['family']+'\x22,monospace'));

};
document['body']?_0x55686c():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x21f794(){
document['removeEventListener']('DOMContentLoaded',_0x21f794),_0x55686c();

}):document['attachEvent']('onreadystatechange',function _0x59a13f(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x59a13f),_0x55686c();

});

}
});

},'object'===typeof module?module['exports']=_0x395810:(window['FontFaceObserver']=_0x395810,window['FontFaceObserver']['prototype']['load']=_0x395810['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x395810=document['createElement']('style'),_0x395810['type']='text/css',_0x395810['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x395810),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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
'container':new ig['Image']('media/graphics/ui/common/popup.png'),'buttonResumeImage':new ig['Image']('media/graphics/ui/common/btn-resume.png'),'buttonTextImage':new ig['Image']('media/graphics/ui/common/btn-settings.png'),'buttonTextOverlayImage':new ig['Image']('media/graphics/ui/common/btn-settings-overlay.png'),'init':function(_0x49dede,_0x2d0220,_0x2b2767){
this['parent'](_0x49dede,_0x2d0220,_0x2b2767),this['callback']=_0x2b2767['callback'],this['callbackOkay']=this['callbackOkay']['bind'](this),this['callbackBGM']=this['callbackBGM']['bind'](this),this['callbackSFX']=this['callbackSFX']['bind'](this),this['animateInCompleted']=this['animateInCompleted']['bind'](this),this['animateOutCompleted']=this['animateOutCompleted']['bind'](this),this['zIndex']=ig['game']['entitiesZIndex']['Popup']+0xa,this['size']={
'x':this['container']['width'],'y':this['container']['height']
},this['containerPos']={
'x':0.5*ig['system']['width']-0.5*this['size']['x'],'y':0.5*ig['system']['height']-0.5*this['size']['y']
},this['alpha']=0x0,this['killed']=!0x1,this['bgmText']=_STRINGS['Settings']['BGM'],this['sfxText']=_STRINGS['Settings']['SFX'],this['textFormat']={
'align':'center','font':'52px\x20archivo-black','fillStyle':'#011B3B','text':_STRINGS['Settings']['Header'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.2*this['size']['y']
},this['gradient']=ig['system']['context']['createRadialGradient'](0.5*ig['system']['width'],0.5*ig['system']['height'],0.3*ig['system']['height'],0.5*ig['system']['width'],0.5*ig['system']['height'],ig['system']['height']),this['gradient']['addColorStop'](0x0,'rgba(0,\x200,\x200,\x200)'),this['gradient']['addColorStop'](0x1,'rgba(0,\x200,\x200,\x200.8)'),this['buttonOkay']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonResumeImage'],'clickImage':null,'callback':this['callbackOkay'],'zIndex':this['zIndex']+0x2
}),this['buttonOkay']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonOkay']['size']['x'],this['buttonOkay']['pos']['y']=this['containerPos']['y']+0.84*this['size']['y']-0.5*this['buttonOkay']['size']['y'],this['buttonBGM']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonTextImage'],'overlay':this['buttonTextOverlayImage'],'clickImage':null,'callback':this['callbackBGM'],'zIndex':this['zIndex']+0x3
}),this['buttonBGM']['addText']({
'text':this['bgmText']
}),this['buttonBGM']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonBGM']['size']['x'],this['buttonBGM']['pos']['y']=this['containerPos']['y']+0.36*this['size']['y']-0.5*this['buttonBGM']['size']['y'],this['buttonSFX']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonTextImage'],'overlay':this['buttonTextOverlayImage'],'clickImage':null,'callback':this['callbackSFX'],'zIndex':this['zIndex']+0x3
}),this['buttonSFX']['addText']({
'text':this['sfxText']
}),this['buttonSFX']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonBGM']['size']['x'],this['buttonSFX']['pos']['y']=this['containerPos']['y']+0.6*this['size']['y']-0.5*this['buttonBGM']['size']['y'],this['buttonOkay']['enable'](!0x1),this['buttonBGM']['enable'](!0x1),this['buttonSFX']['enable'](!0x1),this['updateBGMButtonText'](),this['updateSFXButtonText'](),ig['game']['sortEntitiesDeferred'](),this['animateIn']();

},'draw':function(){
this['killed']||(ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['fillStyle']=this['gradient'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['container']['draw'](this['pos']['x']+this['containerPos']['x'],this['pos']['y']+this['containerPos']['y']),this['drawText'](),ig['system']['context']['globalAlpha']=0x1);

},'update':function(){
this['parent'](),this['killed']||(this['buttonOkay']['offsetY']=this['pos']['y'],this['buttonBGM']['offsetY']=this['pos']['y'],this['buttonSFX']['offsetY']=this['pos']['y'],this['buttonOkay']['alpha']=this['alpha'],this['buttonBGM']['alpha']=this['alpha'],this['buttonSFX']['alpha']=this['alpha']);

},'drawText':function(){
ig['system']['context']['save'](),ig['system']['context']['translate'](this['pos']['x']+this['textFormat']['x'],this['pos']['y']+this['textFormat']['y']),ig['system']['context']['textAlign']=this['textFormat']['align'],ig['system']['context']['font']=this['textFormat']['font'],ig['system']['context']['fillStyle']=this['textFormat']['fillStyle'],ig['system']['context']['fillText'](this['textFormat']['text'],0x0,0x0),ig['system']['context']['restore']();

},'callbackOkay':function(){
this['disableButtons'](),this['animateOut']();

},'callbackBGM':function(){
this['updateBGM']();

},'callbackSFX':function(){
this['updateSFX']();

},'updateBGM':function(){
var _0xbddb40;
_0xbddb40=0x0!=ig['game']['load']('music')?0x0:0.8,ig['game']['save']('music',_0xbddb40),ig['soundHandler']['bgmPlayer']['volume'](_0xbddb40),this['updateBGMButtonText']();

},'updateSFX':function(){
var _0x2bbb24;
_0x2bbb24=0x0!=ig['game']['load']('sound')?0x0:0.8,ig['game']['save']('sound',_0x2bbb24),ig['soundHandler']['sfxPlayer']['volume'](_0x2bbb24),this['updateSFXButtonText']();

},'updateBGMButtonText':function(){
0x0!=ig['game']['load']('music')?(this['buttonBGM']['updateText'](this['bgmText']['replace']('%i',_STRINGS['Settings']['On'])),this['buttonBGM']['disableOverlay']()):(this['buttonBGM']['updateText'](this['bgmText']['replace']('%i',_STRINGS['Settings']['Off'])),this['buttonBGM']['enableOverlay']());

},'updateSFXButtonText':function(){
0x0!=ig['game']['load']('sound')?(this['buttonSFX']['updateText'](this['sfxText']['replace']('%i',_STRINGS['Settings']['On'])),this['buttonSFX']['disableOverlay']()):(this['buttonSFX']['updateText'](this['sfxText']['replace']('%i',_STRINGS['Settings']['Off'])),this['buttonSFX']['enableOverlay']());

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
this['killed']=!0x0,this['buttonOkay']['kill'](),this['buttonOkay']=null,this['buttonBGM']['kill'](),this['buttonBGM']=null,this['buttonSFX']['kill'](),this['animateOutCompleted']=this['animateInCompleted']=this['callbackOkay']=this['callback']=this['textFormat']=this['containerPos']=this['size']=this['buttonSFX']=null,this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.title-controller')['requires']('impact.entity','game.entities.buttons.button-generic','game.entities.buttons.button-more-games','game.entities.popups.settings')['defines'](function(){
EntityTitleController=ig['Entity']['extend']({
'titleLogo':new ig['Image']('media/graphics/ui/title/title-logo.png'),'titleBackground':new ig['Image']('media/graphics/ui/title/title-background.png'),'titleLoading':new ig['Image']('media/graphics/splash/title-loading.png'),'loadingBar':new ig['Image']('media/graphics/splash/loading-bar.png'),'buttonIdleImage':new ig['Image']('media/graphics/ui/common/button.png'),'buttonExpand':new ig['Image']('media/graphics/ui/common/btn-expand.png'),'buttonShrink':new ig['Image']('media/graphics/ui/common/btn-expand.png'),'grid':new ig['Image']('media/graphics/ui/common/grid.png'),'init':function(_0x198e1b,_0x3354be,_0xc8422b){
this['parent'](_0x198e1b,_0x3354be,_0xc8422b),this['zIndex']=ig['game']['entitiesZIndex']['Controller'],this['continueAnimatIn1']=this['continueAnimatIn1']['bind'](this),this['continueAnimatIn2']=this['continueAnimatIn2']['bind'](this),this['callbackPlay']=this['callbackPlay']['bind'](this),this['callbackSettings']=this['callbackSettings']['bind'](this),this['continueAnimatOut1']=this['continueAnimatOut1']['bind'](this),this['continueAnimatOut2']=this['continueAnimatOut2']['bind'](this),this['continueAnimatOut3']=this['continueAnimatOut3']['bind'](this),this['callbackRemoveSettings']=this['callbackRemoveSettings']['bind'](this),this['titleLogoPos']={
'x':0.34*ig['system']['width']-0.5*this['titleLogo']['width'],'y':0.24*ig['system']['height']-0.5*this['titleLogo']['height']
},this['titleLogoAlpha']=0x0,this['loadingBarAlpha']=0x1,this['trackRotation']=-0xa,this['gridAlpha']=0x0,this['buttonPlay']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonIdleImage'],'clickImage':null,'callback':this['callbackPlay'],'zIndex':this['zIndex']+0x3
}),this['buttonPlay']['pos']['x']=0.34*ig['system']['width']-0.5*this['buttonPlay']['size']['x'],this['buttonPlay']['pos']['y']=0.5*ig['system']['height']-0.5*this['buttonPlay']['size']['y'],this['buttonPlay']['alpha']=0x0,this['buttonPlay']['addText']({
'text':_STRINGS['Title']['Play']
}),this['buttonPlay']['enable'](!0x1),this['buttonSettings']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonIdleImage'],'clickImage':null,'callback':this['callbackSettings'],'zIndex':this['zIndex']+0x3
}),this['buttonSettings']['pos']['x']=0.34*ig['system']['width']-0.5*this['buttonSettings']['size']['x'],this['buttonSettings']['pos']['y']=0.66*ig['system']['height']-0.5*this['buttonSettings']['size']['y'],this['buttonSettings']['alpha']=0x0,this['buttonSettings']['addText']({
'text':_STRINGS['Title']['Settings']
}),this['buttonSettings']['enable'](!0x1),this['grd']=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']),this['grd']['addColorStop'](0x0,ig['game']['transitionGrid']['gradientColorStop1']),this['grd']['addColorStop'](0x1,ig['game']['transitionGrid']['gradientColorStop2']),this['buttonFullscreen']=this['buttonFullscreen']=ig['game']['spawnEntity'](ig['FullscreenButton'],ig['system']['width']-0xa-this['buttonExpand']['width'],0xa,{
'enterImage':this['buttonExpand'],'exitImage':this['buttonShrink']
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
this['parent'](),ig['game']['transitionGrid']['update']();

},'draw':function(){
this['parent'](),this['titleBackground']['draw'](0x0,0x0),ig['system']['context']['globalAlpha']=0x1-this['titleLogoAlpha'],0x0<this['loadingBarAlpha']&&(ig['system']['context']['globalAlpha']=this['loadingBarAlpha'],this['titleLoading']['draw'](this['titleLoadingPos']['x'],this['titleLoadingPos']['y']),this['loadingBar']['draw'](this['loadingBarPos']['x'],this['loadingBarPos']['y']),ig['system']['context']['globalAlpha']=0x1),ig['system']['context']['globalAlpha']=this['titleLogoAlpha'],this['titleLogo']['draw'](this['titleLogoPos']['x'],this['titleLogoPos']['y']),ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['globalAlpha']=this['gridAlpha'],ig['system']['context']['fillStyle']=this['grd'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['game']['transitionGrid']['draw'](this['gridAlpha'],this['grid']);

},'enableButtons':function(){
this['buttonPlay']['enable'](!0x0),this['buttonSettings']['enable'](!0x0),_SETTINGS['MoreGames']['Enabled']&&this['buttonMoreGames']['enable'](!0x0);

},'disableButtons':function(){
this['buttonPlay']['enable'](!0x1),this['buttonSettings']['enable'](!0x1),_SETTINGS['MoreGames']['Enabled']&&this['buttonMoreGames']['enable'](!0x1);

},'animateIn':function(){
this['animationTween']=this['tween']({
'loadingBarAlpha':0x0,'titleLogoAlpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['continueAnimatIn1']
}),this['animationTween']['start']();

},'alternateAnimateIn':function(){
this['animationTween']=this['tween']({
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
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut']
}),this['animationTween']['start'](),this['buttonFullscreen']['tween']({
'alpha':0x0
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut']
})['start'](),this['animateButtonOut'](this['buttonPlay']),this['animateButtonOut'](this['buttonSettings']),_SETTINGS['MoreGames']['Enabled']&&this['animateButtonOut'](this['buttonMoreGames']),this['continueAnimatOut1']();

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

},'animateButtonIn':function(_0x3d9747,_0x672457){
this['animateButton'](_0x3d9747,_0x672457,0x1,-0x64);

},'animateButtonOut':function(_0x5b5755,_0x37a6df){
this['animateButton'](_0x5b5755,_0x37a6df,0x0,0x1e);

},'animateButton':function(_0x3f9275,_0x5de3c5,_0x2f863a,_0x15918e){
ig['soundHandler']['sfxPlayer']['play']('buttonSwoosh'),_0x3f9275['tween']({
'alpha':_0x2f863a,'pos':{
'x':_0x3f9275['pos']['x'],'y':_0x3f9275['pos']['y']+_0x15918e
}
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':_0x5de3c5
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

}),ig['baked']=!0x0,ig['module']('game.entities.game.road')['requires']('impact.entity')['defines'](function(){
EntityRoad=ig['Entity']['extend']({
'groundImage':new ig['Image']('media/graphics/game/ground.png'),'startLineImage':new ig['Image']('media/graphics/game/start-line.png'),'treesImages':[new ig['Image']('media/graphics/game/tree1.png'),new ig['Image']('media/graphics/game/tree2.png'),new ig['Image']('media/graphics/game/tree3.png'),new ig['Image']('media/graphics/game/tree4.png')],'mushImages':[new ig['Image']('media/graphics/game/mush1.png'),new ig['Image']('media/graphics/game/mush2.png'),new ig['Image']('media/graphics/game/mush3.png')],'tiresAndConesImages':[new ig['Image']('media/graphics/game/envi-tire.png'),new ig['Image']('media/graphics/game/envi-cone.png')],'photographersImages':[new ig['Image']('media/graphics/game/envi-people1.png'),new ig['Image']('media/graphics/game/envi-people2.png'),new ig['Image']('media/graphics/game/envi-people3.png')],'flag':new ig['Image']('media/graphics/game/envi-flag1.png'),'finishBanner':new ig['Image']('media/graphics/game/finish-banner.png'),'gameBanner':new ig['Image']('media/graphics/game/game-banner.png'),'horizon':new ig['Image']('media/graphics/game/horizon.png'),'smoke':new ig['Image']('media/graphics/game/smoke.png'),'speedupMarker':new ig['Image']('media/graphics/game/speedup-marker.png'),'init':function(_0x3b9847,_0x3a5671,_0x43964e){
this['parent'](_0x3b9847,_0x3a5671,_0x43964e),this['callbackDrawPlayer']=_0x43964e['callbackDrawPlayer'],this['callbackRoadCurveUpdate']=_0x43964e['callbackRoadCurveUpdate'],this['callbackAddedNextTrack']=_0x43964e['callbackAddedNextTrack'],this['callbackSpawnFuels']=_0x43964e['callbackSpawnFuels'],this['ctx']=_0x43964e['ctxt'],this['initProps'](),this['initRoad'](),this['initSprites'](),this['connectNextTrack'](this['endLineSegment']);

},'initProps':function(){
this['fps']=0x3c,this['step']=0x1/this['fps'],this['width']=0x500,this['halfWidth']=0.5*this['width'],this['height']=0x26c,this['halfHeight']=0.5*this['height'],this['segments']=[],this['roadWidth']=this['baseRoadWidth']=0x898,this['segmentLength']=ig['game']['levelData']['segmentLength'],this['fieldOfView']=0x78,this['cameraHeight']=0x5dc,this['cameraDepth']=0x1/Math['tan'](this['fieldOfView']/0x2*Math['PI']/0xb4),this['drawDistance']=0x78,this['playerZ']=this['cameraHeight']*this['cameraDepth'],this['fogDensity']=2.5,this['fogDistance']=0xf,this['noFogDistance']=this['drawDistance']-this['fogDistance'],this['maxSpeed']=0.5*(this['segmentLength']/this['step']),this['centrifugal']=0.01,this['prodOfHalfWidthAndRoadWidth']=this['halfWidth']*this['roadWidth'],this['maxy']=this['height']+0x64,this['systemHalfWidth']=0.5*ig['system']['width'],this['groundDrawHeight']=0x1,this['grassFill']='#A8F035',this['horizonFillDrawData']={
'x':0x0,'y':this['horizon']['height'],'width':this['horizon']['width'],'height':Math['abs'](this['horizon']['height']-ig['system']['height'])
},this['groundSlice']=ig['game']['levelData']['groundSlice'],this['groundSliceHeight']=this['groundImage']['height']/this['groundSlice'],this['backgroundXPos']=this['roadRotation']=0x0,this['laneOffset']=[-0.67,0x0,0.67],this['raceEnded']=!0x1,this['trackEnds']=[],this['trackSegmentsLength']=[0x0],this['initializedSpriteSegmentLength']=0x0,this['tracks']=[]['concat'](ig['game']['levelData']['enabledTracks']);

},'updateTrackCount':function(){
0x0==this['tracks']['length']&&this['tracks']['concat'](ig['game']['levelData']['enabledTracks']);
var _0xe73d2a=Math['floor'](Math['random']()*this['tracks']['length']);
ig['game']['trackCount']=this['tracks'][_0xe73d2a],this['tracks']['splice'](_0xe73d2a,0x1);

},'initRoad':function(){
this['updateTrackCount']();
var _0x26ce35=ig['game']['levelData']['getLevelData'](ig['game']['trackCount']);
this['segments']=_0x26ce35['segments'],ig['game']['levelData']['initSpeedUpPlatform'](this['segments'],0x0),this['trackLength']=_0x26ce35['trackLength'],this['callbackSpawnFuels'](ig['game']['levelData']['getFuelSpawnPoints'](this['segments'],0x0),this),this['endLineSegment']=_0x26ce35['endLineSegment'],this['trackEnds']['push'](this['trackLength']),this['trackSegmentsLength']['push'](this['segments']['length']),this['position']=this['initialPosition']=0x9c4;

},'getDistanceTravelledInMeters':function(){
return Math['floor']((this['position']-this['initialPosition'])/0x12c);

},'connectNextTrack':function(_0x3a1f61){
this['updateTrackCount']();
var _0x34024b=ig['game']['levelData']['getNextLevel'](ig['game']['trackCount'],_0x3a1f61);
this['initializedSpriteSegmentLength']=this['segments']['length'],this['segments']=this['segments']['concat'](_0x34024b['segments']),ig['game']['levelData']['initSpeedUpPlatform'](this['segments'],_0x3a1f61['index']),this['trackLength']+=_0x34024b['trackLength'],this['callbackSpawnFuels'](ig['game']['levelData']['getFuelSpawnPoints'](this['segments'],_0x3a1f61['index']),this),this['trackEnds']['push'](this['trackLength']),this['trackSegmentsLength']['push'](this['segments']['length']),this['endLineSegment']=_0x34024b['endLineSegment'],this['initSprites']();

},'initSprites':function(){
this['addTrees'](),this['addConesAndTires'](),this['addPhotographers'](),this['addMushrooms'](),this['addFlags'](),this['addGameBanners']();

},'addTrees':function(){
for(var _0x231427=this['initializedSpriteSegmentLength'];
_0x231427<this['segments']['length']-0x3;
)this['addTree'](_0x231427,-2.2-0x4*Math['random']()),this['addTree'](_0x231427+0x2,2.2+0x4*Math['random']()),_0x231427+=0x4;

},'addMushrooms':function(){
for(var _0x317d1c=this['initializedSpriteSegmentLength'];
_0x317d1c<this['segments']['length']-0x11;
){
var _0xfcb34b=Math['random']();
0.125>=_0xfcb34b?(this['addMushroom'](_0x317d1c+0x5,-0x2-0.2*Math['random']()),this['addMushroom'](_0x317d1c+0x8,-0x2-0.2*Math['random']())):0.25>=_0xfcb34b?(this['addMushroom'](_0x317d1c+0x5,0x2+0.2*Math['random']()),this['addMushroom'](_0x317d1c+0x8,0x2+0.2*Math['random']())):0.375>=_0xfcb34b?(this['addMushroom'](_0x317d1c+0xa,-0x2-0.2*Math['random']()),this['addMushroom'](_0x317d1c+0xd,-0x2-0.2*Math['random']()),this['addMushroom'](_0x317d1c+0x10,-0x2-0.2*Math['random']())):0.5>=_0xfcb34b?(this['addMushroom'](_0x317d1c+0xa,0x2+0.2*Math['random']()),this['addMushroom'](_0x317d1c+0xd,0x2+0.2*Math['random']()),this['addMushroom'](_0x317d1c+0x10,0x2+0.2*Math['random']())):0.625>=_0xfcb34b?(this['addMushroom'](_0x317d1c+0x8,-0x2-0.2*Math['random']()),this['addMushroom'](_0x317d1c+0xc,-0x2-0.2*Math['random']())):0.75>=_0xfcb34b?(this['addMushroom'](_0x317d1c+0x8,0x2+0.2*Math['random']()),this['addMushroom'](_0x317d1c+0xc,0x2+0.2*Math['random']())):0.875>=_0xfcb34b?(this['addMushroom'](_0x317d1c+0x2,0x2+0.2*Math['random']()),this['addMushroom'](_0x317d1c+0x5,0x2+0.2*Math['random']()),this['addMushroom'](_0x317d1c+0x8,0x2+0.2*Math['random']())):0x1>=_0xfcb34b&&(this['addMushroom'](_0x317d1c+0x2,-0x2-0.2*Math['random']()),this['addMushroom'](_0x317d1c+0x5,-0x2-0.2*Math['random']()),this['addMushroom'](_0x317d1c+0x8,-0x2-0.2*Math['random']())),_0x317d1c+=0x14;

}
},'addMushroom':function(_0x2e9b69,_0x369911){
this['addSprite'](_0x2e9b69,this['getRamdomMushroom'](),_0x369911,0x0,1.3);

},'getRamdomMushroom':function(){
return this['mushImages'][Math['floor'](Math['random']()*this['mushImages']['length'])];

},'addTree':function(_0x2f9c9d,_0x3df1f5){
this['addSprite'](_0x2f9c9d,this['getRamdomTreeImage'](),_0x3df1f5,0x0,1.3);

},'getRamdomTreeImage':function(){
return this['treesImages'][Math['floor'](Math['random']()*this['treesImages']['length'])];

},'addConesAndTires':function(){
for(var _0x233d43=this['initializedSpriteSegmentLength']+0xa;
_0x233d43<this['segments']['length']-0xd;
){
var _0x2b6187=Math['random']();
0.2>=_0x2b6187?(this['addTireOrCone'](_0x233d43+0x3,0x1,-1.3),this['addTireOrCone'](_0x233d43+0x6,0x1,-1.3),this['addTireOrCone'](_0x233d43+0x9,0x1,-1.3)):0.4>=_0x2b6187?(this['addTireOrCone'](_0x233d43+0x3,0x0,1.3),this['addTireOrCone'](_0x233d43+0x9,0x0,1.3)):0.6>=_0x2b6187?(this['addTireOrCone'](_0x233d43+0x3,0x0,-1.3),this['addTireOrCone'](_0x233d43+0x6,0x0,-1.3),this['addTireOrCone'](_0x233d43+0x3,0x0,1.3),this['addTireOrCone'](_0x233d43+0x9,0x0,1.3)):0.8>=_0x2b6187?(this['addTireOrCone'](_0x233d43,0x1,-1.3),this['addTireOrCone'](_0x233d43+0x3,0x1,-1.3),this['addTireOrCone'](_0x233d43+0x9,0x1,-1.3),this['addTireOrCone'](_0x233d43+0xc,0x1,-1.3)):0x1>=_0x2b6187&&(this['addTireOrCone'](_0x233d43,0x0,1.3),this['addTireOrCone'](_0x233d43+0x3,0x0,1.3),this['addTireOrCone'](_0x233d43+0x6,0x0,1.3),this['addTireOrCone'](_0x233d43+0x9,0x0,1.3),this['addTireOrCone'](_0x233d43+0xc,0x0,1.3)),_0x233d43+=0x1e;

}
},'addTireOrCone':function(_0x1034e5,_0x235fd3,_0x268f8a){
this['addSprite'](_0x1034e5,this['tiresAndConesImages'][_0x235fd3],_0x268f8a,0.1,0.7);

},'addPhotographers':function(){
for(var _0x2b01bc=this['initializedSpriteSegmentLength']+0xa;
_0x2b01bc<this['segments']['length']-0x19;
){
var _0x1ebdec=Math['random']();
0.2>=_0x1ebdec?(this['addPhotographer'](_0x2b01bc+0xf,0x0,-1.3),this['addPhotographer'](_0x2b01bc+0x12,0x1,-1.3)):0.4>=_0x1ebdec?(this['addPhotographer'](_0x2b01bc+0x12,0x2,1.3),this['addPhotographer'](_0x2b01bc+0x18,0x0,1.3),this['addPhotographer'](_0x2b01bc+0x1b,0x1,1.3)):0.6>=_0x1ebdec?(this['addPhotographer'](_0x2b01bc+0xf,0x1,-1.3),this['addPhotographer'](_0x2b01bc+0x15,0x2,-1.3),this['addPhotographer'](_0x2b01bc+0x12,0x0,1.3),this['addPhotographer'](_0x2b01bc+0x18,0x2,1.3)):0.8>=_0x1ebdec?(this['addPhotographer'](_0x2b01bc+0xf,0x0,-1.3),this['addPhotographer'](_0x2b01bc+0x12,0x2,-1.3),this['addPhotographer'](_0x2b01bc+0x18,0x1,-1.3),this['addPhotographer'](_0x2b01bc+0x15,0x0,1.3)):0x1>=_0x1ebdec&&(this['addPhotographer'](_0x2b01bc+0x12,0x0,-1.3),this['addPhotographer'](_0x2b01bc+0xf,0x1,-1.3),this['addPhotographer'](_0x2b01bc+0x12,0x2,-1.3)),_0x2b01bc+=0x1e;

}
},'addPhotographer':function(_0x83dfe3,_0x1b1bb0,_0x26b84c){
this['addSprite'](_0x83dfe3,this['photographersImages'][_0x1b1bb0],_0x26b84c,0x0,0.8,0x0<_0x26b84c?!0x0:!0x1);

},'addFlags':function(){
for(var _0xd92124=this['initializedSpriteSegmentLength']+0xa;
_0xd92124<this['segments']['length']-0x10;
){
var _0x320ed0=Math['random']();
0.2>=_0x320ed0?(this['addLeftFlag'](_0xd92124+0x2),this['addLeftFlag'](_0xd92124+0xe)):0.4>=_0x320ed0?(this['addRightFlag'](_0xd92124+0x2),this['addRightFlag'](_0xd92124+0xf)):0.6>=_0x320ed0?(this['addLeftFlag'](_0xd92124+0x5),this['addLeftFlag'](_0xd92124+0xb)):0.8>=_0x320ed0?(this['addRightFlag'](_0xd92124+0x5),this['addRightFlag'](_0xd92124+0xb)):0x1>=_0x320ed0&&(this['addRightFlag'](_0xd92124+0xb),this['addLeftFlag'](_0xd92124+0xb)),_0xd92124+=0x1e;

}
},'addLeftFlag':function(_0x12a65b){
this['addSprite'](_0x12a65b,this['flag'],-1.4,0x0,0.9);

},'addRightFlag':function(_0x11b63b){
this['addSprite'](_0x11b63b,this['flag'],1.4,0x0,0.9,!0x0);

},'addFinishBanner':function(){
this['addSprite'](this['endLineSegment']['index'],this['finishBanner'],0x0,0x0,0.9);

},'addGameBanners':function(){
for(var _0x4df123=this['initializedSpriteSegmentLength']+0x3c;
_0x4df123<this['segments']['length']-0x1e;
){
var _0x1e7c9a=Math['random']();
if(_0x4df123<=this['endLineSegment']['index']&&_0x4df123+0x64>this['endLineSegment']['index'])break;
0.2>=_0x1e7c9a?this['addGameBanner'](_0x4df123+0x2):0.4>=_0x1e7c9a?this['addGameBanner'](_0x4df123+0xb):0.6>=_0x1e7c9a?this['addGameBanner'](_0x4df123+0x14):0.8>=_0x1e7c9a&&this['addGameBanner'](_0x4df123+0x1d),_0x4df123+=0x3c;

}
},'addGameBanner':function(_0x15b729){
0.7>Math['random']()?this['addSprite'](_0x15b729,this['gameBanner'],0x0,0x0,0.9):this['addSprite'](_0x15b729,this['finishBanner'],0x0,0x0,0.9);

},'addSpeedUps':function(){
for(var _0x508e12=this['initializedSpriteSegmentLength'];
_0x508e12<this['segments']['length'];
)Math['random'](),this['addSpeedUp'](_0x508e12),_0x508e12+=0xa;

},'addSpeedUp':function(_0x281051){
this['segments'][_0x281051]['speedups']['push']({
'image':this['speedupMarker'],'offsetX':0x0,'scale':0x1
});

},'addSprite':function(_0x57dec9,_0x44fbd6,_0x24b5bc,_0x2b98f8,_0x377d51,_0x517919){
this['segments'][_0x57dec9]['sprites']['push']({
'image':_0x44fbd6,'offsetX':_0x24b5bc,'offsetY':_0x2b98f8,'scale':_0x377d51,'flip':_0x517919
});

},'setCharacterProperties':function(_0x58db1f){
this['characterScale']=_0x58db1f,this['spriteScale']=this['characterScale']*this['prodOfHalfWidthAndRoadWidth'];

},'renderRoad':function(_0x4edda4){
var _0x13a717=this['findSegment'](this['position']),_0x5a1461=this['percentRemaining'](this['position']);
this['playerY']=this['interpolate'](this['playerSegment']['p1']['world']['y'],this['playerSegment']['p2']['world']['y'],this['playerPercent']);
var _0x525482=-(_0x13a717['curve']*_0x5a1461),_0x2cf081=0x0,_0x35a19b=this['maxy'];
this['initialCameraX']=_0x4edda4*this['roadWidth'],this['initialCameraY']=this['playerY']+this['cameraHeight'];
var _0xc2c644,_0x4d6c8f;
this['ctx']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),this['drawHorizon']();
for(_0x5a1461=0x0;
_0x5a1461<this['drawDistance'];
_0x5a1461++)_0xc2c644=this['segments'][(_0x13a717['index']+_0x5a1461)%this['segments']['length']],_0xc2c644['looped']=_0xc2c644['index']<_0x13a717['index'],_0xc2c644['fog']=this['exponentialFog'](_0x5a1461/this['drawDistance']),_0xc2c644['clip']=_0x35a19b+0x1,this['project'](_0xc2c644['p1'],this['initialCameraX']-_0x2cf081,this['initialCameraY'],this['position']-(_0xc2c644['looped']?this['trackLength']:0x0)),this['project'](_0xc2c644['p2'],this['initialCameraX']-_0x2cf081-_0x525482,this['initialCameraY'],this['position']-(_0xc2c644['looped']?this['trackLength']:0x0)),_0x2cf081+=_0x525482,_0x525482+=_0xc2c644['curve'],_0xc2c644['p1']['camera']['z']<=this['cameraDepth']||_0xc2c644['p2']['screen']['y']>=_0x35a19b||(this['segment'](this['ctx'],_0xc2c644['p1']['screen']['x'],_0xc2c644['p1']['screen']['y'],_0xc2c644['p1']['screen']['w'],_0xc2c644['p2']['screen']['x'],_0xc2c644['p2']['screen']['y'],_0xc2c644['p2']['screen']['w'],_0xc2c644['fog'],_0xc2c644['groundSliceCount'],_0xc2c644['speedUpData'],this['endLineSegment']['index']-_0xc2c644['index']),_0x35a19b=_0xc2c644['p2']['screen']['y']);
for(_0x5a1461=this['drawDistance']-0x1;
0x0<_0x5a1461;
_0x5a1461--){
_0xc2c644=this['segments'][(_0x13a717['index']+_0x5a1461)%this['segments']['length']];
for(i=0x0;
i<_0xc2c644['fuels']['length'];
i++)fuel=_0xc2c644['fuels'][i],this['project2'](fuel['p'],this['interpolate'](_0xc2c644['p1']['camera']['x'],_0xc2c644['p2']['camera']['x'],fuel['percent']),this['interpolate'](_0xc2c644['p1']['camera']['y'],_0xc2c644['p2']['camera']['y'],fuel['percent']),this['interpolate'](_0xc2c644['p1']['camera']['z'],_0xc2c644['p2']['camera']['z'],fuel['percent'])),_0x2cf081=fuel['p']['scale'],_0x35a19b=fuel['p']['screenX']+_0x2cf081*this['prodOfHalfWidthAndRoadWidth']*(fuel['offset']-0.08*(_0x4edda4-fuel['offset'])),_0x4d6c8f=fuel['p']['screenY'],this['drawFuelShadow'](_0x2cf081,_0x35a19b,_0x4d6c8f,_0xc2c644['clip']);

}for(_0x5a1461=this['drawDistance']-0x1;
0x0<_0x5a1461;
_0x5a1461--){
_0xc2c644=this['segments'][(_0x13a717['index']+_0x5a1461)%this['segments']['length']],this['ctx']['globalAlpha']=_0xc2c644['fog'];
for(i=0x0;
i<_0xc2c644['sprites']['length'];
i++)_0x525482=_0xc2c644['sprites'][i],_0x2cf081=_0xc2c644['p1']['screen']['scale']*_0x525482['scale'],_0x35a19b=_0xc2c644['p1']['screen']['x']+_0xc2c644['p1']['screen']['scale']*_0x525482['offsetX']*this['prodOfHalfWidthAndRoadWidth'],_0x4d6c8f=_0xc2c644['p1']['screen']['y'],this['drawSprite'](_0x525482['image'],_0x2cf081,_0x35a19b,_0x4d6c8f,_0xc2c644['clip'],_0x525482['flip']);
for(i=0x0;
i<_0xc2c644['fuels']['length'];
i++)fuel=_0xc2c644['fuels'][i],this['project2'](fuel['p'],this['interpolate'](_0xc2c644['p1']['camera']['x'],_0xc2c644['p2']['camera']['x'],fuel['percent']),this['interpolate'](_0xc2c644['p1']['camera']['y'],_0xc2c644['p2']['camera']['y'],fuel['percent']),this['interpolate'](_0xc2c644['p1']['camera']['z'],_0xc2c644['p2']['camera']['z'],fuel['percent'])),_0x2cf081=fuel['p']['scale'],_0x35a19b=fuel['p']['screenX']+_0x2cf081*this['prodOfHalfWidthAndRoadWidth']*(fuel['offset']-0.08*(_0x4edda4-fuel['offset'])),_0x4d6c8f=fuel['p']['screenY']-0x186a0*_0x2cf081,this['drawFuel'](fuel,this['ctx'],_0x2cf081,_0x35a19b,_0x4d6c8f,_0xc2c644['clip'],_0xc2c644['fog']);
for(i=0x0;
i<_0xc2c644['cars']['length'];
i++)car=_0xc2c644['cars'][i],this['project2'](car['p'],this['interpolate'](_0xc2c644['p1']['camera']['x'],_0xc2c644['p2']['camera']['x'],car['percent']),this['interpolate'](_0xc2c644['p1']['camera']['y'],_0xc2c644['p2']['camera']['y'],car['percent']),this['interpolate'](_0xc2c644['p1']['camera']['z'],_0xc2c644['p2']['camera']['z'],car['percent'])),_0x2cf081=car['p']['scale'],_0x35a19b=car['p']['screenX']+_0x2cf081*this['prodOfHalfWidthAndRoadWidth']*(car['offset']-0.08*(_0x4edda4-car['offset'])),_0x4d6c8f=car['p']['screenY'],this['drawCar'](car,this['ctx'],_0x2cf081,_0x35a19b,_0x4d6c8f,_0xc2c644['clip'],_0xc2c644['fog']);
_0xc2c644==this['playerSegment']&&this['callbackDrawPlayer'](_0xc2c644);
for(i=0x0;
i<_0xc2c644['smokes']['length'];
i++)_0x525482=_0xc2c644['smokes'][i],_0x2cf081=_0xc2c644['p1']['screen']['scale']*_0x525482['scale'],_0x35a19b=_0xc2c644['p1']['screen']['x']+_0xc2c644['p1']['screen']['scale']*_0x525482['offsetX']*this['prodOfHalfWidthAndRoadWidth'],_0x4d6c8f=_0xc2c644['p1']['screen']['y']+_0x525482['offsetY']*_0xc2c644['p1']['screen']['scale'],this['drawSmoke'](_0x525482['image'],_0x2cf081,_0x35a19b,_0x4d6c8f,_0xc2c644['clip'],_0x525482['alpha']*_0xc2c644['fog']);
this['ctx']['globalAlpha']=0x1;

}
},'project':function(_0x501fcd,_0x339afe,_0x51be8a,_0x1f502d){
_0x501fcd['camera']['x']=(_0x501fcd['world']['x']||0x0)-_0x339afe,_0x501fcd['camera']['y']=(_0x501fcd['world']['y']||0x0)-_0x51be8a,_0x501fcd['camera']['z']=(_0x501fcd['world']['z']||0x0)-_0x1f502d,_0x501fcd['screen']['scale']=this['cameraDepth']/_0x501fcd['camera']['z'],_0x501fcd['screen']['x']=Math['round'](this['halfWidth']+_0x501fcd['screen']['scale']*_0x501fcd['camera']['x']*this['halfWidth'])|0x0,_0x501fcd['screen']['y']=Math['round'](this['halfHeight']-_0x501fcd['screen']['scale']*_0x501fcd['camera']['y']*this['halfHeight'])|0x0,_0x501fcd['screen']['w']=Math['round'](_0x501fcd['screen']['scale']*this['prodOfHalfWidthAndRoadWidth'])|0x0;

},'project2':function(_0x372b15,_0xb5e468,_0x5e6d28,_0x282bf7){
_0x372b15['scale']=this['cameraDepth']/_0x282bf7,_0x372b15['screenX']=Math['round'](this['halfWidth']+_0x372b15['scale']*_0xb5e468*this['halfWidth'])|0x0,_0x372b15['screenY']=Math['round'](this['halfHeight']-_0x372b15['scale']*_0x5e6d28*this['halfHeight'])|0x0;

},'segment':function(_0x5605e0,_0xb2569e,_0x4efa65,_0x324358,_0x266164,_0x13dd8d,_0x234c28,_0x45a4f9,_0x51fc35,_0x19966f,_0x3963d7){
_0x5605e0['globalAlpha']=_0x45a4f9,_0x5605e0['fillStyle']=this['grassFill'],_0x5605e0['fillRect'](0x0,_0x13dd8d,this['width'],_0x4efa65-_0x13dd8d),this['ground'](_0x5605e0,_0xb2569e-_0x324358,_0x4efa65,_0xb2569e+_0x324358,_0x266164+_0x234c28,_0x13dd8d,_0x266164-_0x234c28,_0x51fc35,_0x19966f,_0x3963d7),_0x5605e0['globalAlpha']=0x1;

},'ground':function(_0x457092,_0x31cfac,_0x40bfbf,_0x26c2d4,_0x313dc2,_0x3d6d53,_0x3bd8b5,_0x43f9f0,_0x216443,_0x5e010c){
_0x3d6d53=_0x40bfbf-_0x3d6d53,_0x3bd8b5=_0x31cfac-_0x3bd8b5,_0x313dc2=_0x26c2d4-_0x313dc2;
var _0x4633e5=0x0;
_0x43f9f0=_0x43f9f0*this['groundSliceHeight']|0x0;
for(var _0x25d4e8,_0x4233c6,_0x4e7114,_0x588914=0x1;
_0x588914<=_0x3d6d53;
_0x588914++)_0x4633e5=_0x588914/_0x3d6d53,_0x25d4e8=_0x31cfac-_0x3bd8b5*_0x4633e5|0x0,_0x4233c6=_0x40bfbf-_0x588914|0x0,_0x4e7114=_0x26c2d4-_0x313dc2*_0x4633e5-_0x25d4e8|0x0,imageY=this['groundSliceHeight']*(0x1-_0x4633e5),_0x4233c6>ig['system']['height']||(_0x457092['drawImage'](this['groundImage']['data'],0x0,_0x43f9f0+imageY|0x0,this['groundImage']['width'],0x1,_0x25d4e8,_0x4233c6,_0x4e7114,this['groundDrawHeight']),0x0<=_0x5e010c&&0x1>=_0x5e010c&&_0x457092['drawImage'](this['startLineImage']['data'],0x0,_0x5e010c*this['groundSliceHeight']+imageY|0x0,this['startLineImage']['width'],0x1,_0x25d4e8,_0x4233c6,_0x4e7114*(this['startLineImage']['width']/this['groundImage']['width'])|0x0,this['groundDrawHeight']),_0x216443['enabled']&&_0x457092['drawImage'](this['speedupMarker']['data'],0x0,_0x216443['sliceCount']*this['groundSliceHeight']+imageY|0x0,this['speedupMarker']['width'],0x1,_0x25d4e8+0.5*_0x4e7114*(0x1+_0x216443['offset']-this['speedupMarker']['width']/this['groundImage']['width'])|0x0,_0x4233c6,_0x4e7114*(this['speedupMarker']['width']/this['groundImage']['width'])|0x0,this['groundDrawHeight']));

},'drawSprite':function(_0xa425da,_0x282f6b,_0x42f5c1,_0x3d8aed,_0x3bac8d,_0x4a2eba){
_0x282f6b*=this['spriteScale'];
var _0x25fec6=_0xa425da['width']*_0x282f6b;
_0x282f6b*=_0xa425da['height'],_0x3d8aed-=_0x282f6b,_0x3bac8d=_0x3bac8d?Math['max'](0x0,_0x3d8aed+_0x282f6b-_0x3bac8d):0x0;
var _0x6c85de=_0xa425da['height']-_0xa425da['height']*_0x3bac8d/_0x282f6b|0x0;
_0x3bac8d<_0x282f6b&&0x0<_0x6c85de&&(this['ctx']['setTransform'](_0x4a2eba?-0x1:0x1,0x0,0x0,0x1,_0x42f5c1|0x0,_0x3d8aed|0x0),this['ctx']['drawImage'](_0xa425da['data'],0x0,0x0,_0xa425da['width'],_0x6c85de,-(0.5*_0x25fec6)|0x0,0x0,_0x25fec6|0x0,_0x282f6b-_0x3bac8d|0x0));

},'drawFuelShadow':function(_0x5ca879,_0x27f900,_0x4c46cc,_0x1f0c0a){
var _0x4282d2=0x13880*_0x5ca879;
_0x5ca879*=0x9c40,_0x1f0c0a>=_0x4c46cc&&(this['ctx']['fillStyle']='#00000022',this['ctx']['beginPath'](),this['ctx']['ellipse'](_0x27f900,_0x4c46cc,_0x4282d2,_0x5ca879,0x0,0x0,0x2*Math['PI']),this['ctx']['fill'](),this['ctx']['restore']());

},'drawCar':function(_0x2b26c4,_0x39ee86,_0x5f5ac6,_0x5f3d61,_0x254670,_0x39647a){
_0x5f5ac6*=this['spriteScale'];
var _0x5e6eee=_0x2b26c4['scaleSize']['x']*_0x5f5ac6;
_0x5f5ac6*=_0x2b26c4['scaleSize']['y'],_0x254670-=0.94*_0x5f5ac6,_0x39647a=_0x39647a?Math['max'](0x0,_0x254670+_0x5f5ac6-_0x39647a):0x0;
var _0x313f21=_0x2b26c4['currentFrame']%_0x2b26c4['spriteColumnCount']*_0x2b26c4['frameSize']['x']|0x0,_0xb2ee8a=Math['floor'](_0x2b26c4['currentFrame']/_0x2b26c4['spriteColumnCount'])*_0x2b26c4['frameSize']['y']|0x0,_0x27faa8=_0x2b26c4['frameSize']['x'],_0x2ca4f3=_0x2b26c4['frameSize']['y']-_0x2b26c4['frameSize']['y']*_0x39647a/_0x5f5ac6|0x0;
if(_0x39647a<_0x5f5ac6&&0x0<_0x2ca4f3){
var _0x1c7dc1=_0x2b26c4['shake']*(_0x5e6eee/_0x2b26c4['frameSize']['x']);
this['ctx']['setTransform'](0x1,0x0,0x0,0x1,_0x5f3d61+_0x1c7dc1|0x0,_0x254670+_0x1c7dc1|0x0),_0x39ee86['drawImage'](_0x2b26c4['currentSpriteFrame']['data'],_0x313f21,_0xb2ee8a,_0x27faa8,_0x2ca4f3,-(0.5*_0x5e6eee)|0x0,0x0,_0x5e6eee|0x0,_0x5f5ac6-_0x39647a|0x0);

}
},'drawFuel':function(_0x525d36,_0x36c339,_0x14ebe0,_0x59947a,_0x3d50f4,_0x33ec99){
_0x14ebe0*=this['spriteScale'];
var _0x1753a6=_0x525d36['scaleSize']['x']*_0x14ebe0;
_0x14ebe0*=_0x525d36['scaleSize']['y'],_0x3d50f4-=_0x14ebe0,_0x33ec99=_0x33ec99?Math['max'](0x0,_0x3d50f4+_0x14ebe0-_0x33ec99):0x0;
var _0x32f0ef=_0x525d36['currentFrame']%_0x525d36['spriteColumnCount']*_0x525d36['frameSize']['x']|0x0,_0x17be22=Math['floor'](_0x525d36['currentFrame']/_0x525d36['spriteColumnCount'])*_0x525d36['frameSize']['y']|0x0,_0x38cd37=_0x525d36['frameSize']['x'],_0x394010=_0x525d36['frameSize']['y']-_0x525d36['frameSize']['y']*_0x33ec99/_0x14ebe0|0x0;
_0x33ec99<_0x14ebe0&&0x0<_0x394010&&(this['ctx']['setTransform'](0x1,0x0,0x0,0x1,_0x59947a|0x0,_0x3d50f4|0x0),_0x36c339['drawImage'](_0x525d36['currentSpriteFrame']['data'],_0x32f0ef,_0x17be22,_0x38cd37,_0x394010,-(0.5*_0x1753a6)|0x0,0x0,_0x1753a6|0x0,_0x14ebe0-_0x33ec99|0x0));

},'drawSmoke':function(_0x25f758,_0xd94bff,_0x547c1f,_0x4563c0,_0x1c91ec,_0x284649){
_0xd94bff*=this['spriteScale'];
var _0x5de855=_0x25f758['width']*_0xd94bff;
_0xd94bff*=_0x25f758['height'],_0x1c91ec=_0x1c91ec?Math['max'](0x0,_0x4563c0-_0x1c91ec):0x0;
var _0x59f50a=_0x25f758['height']-_0x25f758['height']*_0x1c91ec/_0xd94bff;
_0x1c91ec<_0xd94bff&&0x0<_0x59f50a&&(this['ctx']['setTransform'](0x1,0x0,0x0,0x1,_0x547c1f|0x0,_0x4563c0-0.5*_0xd94bff|0x0),this['ctx']['globalAlpha']=_0x284649,this['ctx']['drawImage'](_0x25f758['data'],0x0,0x0,_0x25f758['width'],_0x59f50a,0.5*-_0x5de855,0.5*-_0xd94bff,_0x5de855,_0xd94bff-_0x1c91ec));

},'drawHorizon':function(){
this['ctx']['fillStyle']=this['grassFill'],this['ctx']['fillRect'](this['horizonFillDrawData']['x'],this['horizonFillDrawData']['y'],this['horizonFillDrawData']['width'],this['horizonFillDrawData']['height']);
var _0x3093f9=this['backgroundXPos']%this['horizon']['width']|0x0;
this['ctx']['drawImage'](this['horizon']['data'],0x0,0x0,this['horizon']['width'],this['horizon']['height'],_0x3093f9,0x0,this['horizon']['width'],this['horizon']['height']),this['ctx']['drawImage'](this['horizon']['data'],0x0,0x0,this['horizon']['width'],this['horizon']['height'],_0x3093f9+(0x0>_0x3093f9?this['horizon']['width']:-this['horizon']['width']),0x0,this['horizon']['width'],this['horizon']['height']);

},'findSegment':function(_0x112517){
return this['segments'][(_0x112517/this['segmentLength']|0x0)%this['segments']['length']];

},'increase':function(_0xfbc93d,_0xe3a502,_0x10d9f0){
for(_0xfbc93d+=_0xe3a502;
_0xfbc93d>=_0x10d9f0;
)_0xfbc93d-=_0x10d9f0;
for(;
0x0>_0xfbc93d;
)_0xfbc93d+=_0x10d9f0;
return _0xfbc93d;

},'updateCharacter':function(_0x3b0b30){
var _0x366fb1=ig['system']['tick']*_0x3b0b30['getSpeed']();
this['position']=this['increase2'](this['position'],_0x366fb1),_0x3b0b30['z']=this['position']+this['playerZ'],_0x3b0b30['x']=this['systemHalfWidth']+0.2*_0x3b0b30['roadPosX']*this['roadWidth'],_0x3b0b30['percent']=this['percentRemaining'](_0x3b0b30['z']),this['playerPercent']=_0x3b0b30['percent'],_0x366fb1=this['findSegment'](_0x3b0b30['z']),this['playerSegment']!=_0x366fb1&&(this['playerSegment']=_0x366fb1,this['backgroundXPos']=-(this['getRoadRotation']()/0x168)*this['horizon']['width'],_0x3b0b30['setFrontSegment'](this['getFrontSegment'](this['playerSegment'])),_0x3b0b30['setRearSegment'](this['getRearSegment'](this['playerSegment']))),this['callbackRoadCurveUpdate'](this['playerSegment']['curve'],this['centrifugal']);

},'updateTrack':function(){
if(this['position']>=this['trackEnds'][0x0]){
this['trackEnds']['splice'](0x0,0x1),this['connectNextTrack'](this['endLineSegment']);
var _0x165021=this['trackSegmentsLength'][0x0];
this['trackSegmentsLength']['splice'](0x0,0x1),this['callbackAddedNextTrack'](_0x165021);

}
},'checkEndLine':function(_0x3a251b){
!this['raceEnded']&&this['playerSegment']['index']>=this['endLineSegment']['index']&&(this['raceEnded']=!0x0,_0x3a251b['finish']());

},'getPlayerSegmentCount':function(){
return Math['floor']((this['position']+this['playerZ'])/this['segmentLength'])%this['segments']['length'];

},'getPlayerY':function(){
return this['interpolate'](this['playerSegment']['p1']['world']['y'],this['playerSegment']['p2']['world']['y'],this['playerPercent']);

},'getRoadRotation':function(){
return this['playerSegment']['segmentRotation']%0x168;

},'increase':function(_0x38d1e8,_0x81fa46,_0x5319cc){
for(_0x38d1e8+=_0x81fa46;
_0x38d1e8>=_0x5319cc;
)_0x38d1e8-=_0x5319cc;
for(;
0x0>_0x38d1e8;
)_0x38d1e8+=_0x5319cc;
return _0x38d1e8;

},'increase2':function(_0x513ec6,_0x249718){
return _0x513ec6+_0x249718;

},'enemyCarUpdate':function(_0x347882){
_0x347882['movementUpdate'](this['trackLength']),_0x347882['percent']=this['percentRemaining'](_0x347882['z']),_0x347882['x']=this['systemHalfWidth']+0.2*_0x347882['offset']*this['roadWidth'];
var _0x15d859=this['findSegment'](_0x347882['z']);
_0x347882['getSegment']()!=_0x15d859&&(_0x347882['setFrontSegment'](this['getFrontSegment'](_0x15d859)),_0x347882['setRearSegment'](this['getRearSegment'](_0x15d859)),_0x347882['updateSegment'](_0x15d859));

},'getSegments':function(){
return this['segments'];

},'getSegment':function(_0x1aa5c6){
return this['segments'][_0x1aa5c6];

},'getFrontSegment':function(_0x2ca876){
return this['getSegment']((_0x2ca876['index']+0x2)%this['segments']['length']);

},'getRearSegment':function(_0x1cba42){
return this['getSegment']((_0x1cba42['index']+0x1)%this['segments']['length']);

},'getTrackLength':function(){
return this['trackLength'];

},'getForemostTrackEnd':function(){
return this['trackEnds'][0x0];

},'debugUpdateRoadWidth':function(_0x221afe){
this['updateRoadWidth'](_0x221afe);

},'updateRoadWidth':function(_0x461a32){
this['roadWidth']=_0x461a32,this['prodOfHalfWidthAndRoadWidth']=this['halfWidth']*this['roadWidth'];

},'debugUpdateCameraHeight':function(_0x42735a){
this['cameraHeight']=_0x42735a,this['playerZ']=this['cameraHeight']*this['cameraDepth'];

},'debugUpdateDrawDistance':function(_0x26261e){
this['drawDistance']=_0x26261e;

},'debugUpdateFieldofView':function(_0x4deaae){
this['fieldOfView']=_0x4deaae;

},'debugUpdateFogDensity':function(_0x58d69b){
this['fogDensity']=_0x58d69b;

},'rumbleWidth':function(_0x356d9f,_0x7685ab){
return _0x356d9f/Math['max'](0x4,1.5*_0x7685ab);

},'getRoadWidth':function(_0xd256c3,_0x58c5af){
return 0x2*_0xd256c3/_0x58c5af;

},'laneMarkerWidth':function(_0x2b69b2,_0x3f1a71){
return _0x2b69b2/Math['max'](0x20,0x8*_0x3f1a71);

},'sideMarkerWidth':function(_0x2f938b,_0x5a59aa){
return _0x2f938b/Math['max'](0x20,0x8*_0x5a59aa);

},'sideShadowWidth':function(_0x41c6e5){
return 0.28*_0x41c6e5;

},'exponentialFog':function(_0x49df14){
return 0x1/Math['pow'](Math['E'],_0x49df14*_0x49df14*this['fogDensity']);

},'randomChoice':function(_0x1d13c2){
return _0x1d13c2[this['randomInt'](0x0,_0x1d13c2['length']-0x1)];

},'interpolate':function(_0x4d7fb8,_0xfb5e16,_0x3f6617){
return _0x4d7fb8+(_0xfb5e16-_0x4d7fb8)*_0x3f6617;

},'percentRemaining':function(_0x22b05e){
return _0x22b05e%this['segmentLength']/this['segmentLength'];

},'randomInt':function(_0x29ab94,_0x37578d){
return Math['round'](this['interpolate'](_0x29ab94,_0x37578d,Math['random']()));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.character')['requires']('impact.entity')['defines'](function(){
EntityCharacter=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/game/red.png'),'smoke':new ig['Image']('media/graphics/game/smoke.png'),'fuelIcon':new ig['Image']('media/graphics/game/fuel.png'),'Direction':{
'STRAIGHT':0x0,'LEFT':0x1,'RIGHT':0x2
},'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['B'],'finished':!0x1,'finishTime':null,'CollisionSide':{
'FRONT':0x0,'BACK':0x1,'LEFT':0x2,'RIGHT':0x3
},'accelerating':!0x1,'player':!0x0,'name':_STRINGS['Results']['Player'],'currentRank':0x0,'carBoostSFXDuration':0x1,'init':function(_0x3b726d,_0x247ae3,_0x308df7){
this['parent'](_0x3b726d,_0x247ae3,_0x308df7),this['initProps'](_0x308df7),this['speedUpTimer']=new ig['Timer'](this['speedUpLimit']),this['carBoostSFXTimer']=new ig['Timer'](this['carBoostSFXDuration']);

},'initProps':function(_0x4d72ba){
this['ctx']=_0x4d72ba['ctxt'],this['zIndex']=ig['game']['entitiesZIndex']['Game'],this['callbackSpawnSmoke']=_0x4d72ba['callbackSpawnSmoke'],this['callbackShake']=_0x4d72ba['callbackShake'],this['collisionEnabled']=!0x1,this['fuelFrameWidth']=0x104,this['fuelFrameHeight']=0xf4,this['numberOfFuelFrames']=0xc,this['animFuelFrame']=this['currentFuelFrame']=0x0,this['fuelAnimeSpeed']=0x14,this['fuelColumnCount']=0x6,this['fuelIconAnimating']=!0x1,this['fuelAnimationVerticalSpeed']=0xc8,this['fuelAnimationAlphaOutSpeed']=0x2,this['fuelAnimationY']=this['fuelAnimationAlpha']=0x0,this['fuel']=this['maxFuel']=0x64,this['fuelConsumptionSpeed']=0x2,this['collectibleFuelVal']=0xa,this['rvFuelVal']=0x46,this['frameSize']={
'x':0x198,'y':0x150
},this['spriteColumnCount']=0x3,this['currentFrame']=0x5,this['currentLap']=0x1,this['baseLength']=0x118,this['baseWidth']=0x64,this['length']=this['baseLength'],this['width']=this['baseWidth'],this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['size']={
'x':this['width'],'y':this['length']
},this['currentDirection']=this['touchControlDirection']=this['Direction']['STRAIGHT'],this['speedUpEnabled']=!0x1,this['speedUpSpeedMultiplier']=1.2,this['speedUpLimit']=0x5,this['gameSpeedMultiplier']=0x1,this['rearSegment']=this['frontSegment']=null,this['gameWidth']=_0x4d72ba['gameWidth'],this['gameHalfWidth']=0.5*this['gameWidth'],this['gameHeight']=_0x4d72ba['gameHeight'],this['gameResolution']=_0x4d72ba['gameResolution'],this['gameRoadWidth']=_0x4d72ba['gameRoadWidth'],this['gameCameraDepth']=_0x4d72ba['gameCameraDepth'],this['gamePlayerZ']=_0x4d72ba['gamePlayerZ'],this['maxSpeed']=this['baseMaxSpeed']=_0x4d72ba['maxSpeed'],this['maxSlowSpeed']=0.6*this['maxSpeed'],this['speedUpAdditionalSpeed']=this['baseMaxSpeed']*this['speedUpSpeedMultiplier']-this['baseMaxSpeed'],this['accel']=this['baseAccel']=this['baseMaxSpeed']/0x7,this['decel']=0.2*this['baseMaxSpeed'],this['x']=this['z']=0x0,this['noFuelDecel']=0.6*this['baseMaxSpeed'],this['currentRank']=0x9,this['currentSpeed']=0x0,this['horizontalPercentMovementSpeed']=0x8,this['horizontalMovementPercent']=0x0,this['horLimit']=this['laneLimit']=0.8,this['slowSideLane']=0.96*this['laneLimit'],this['roadPosX']=0.35,this['scale']={
'x':0.4,'y':0.4
},this['characterScale']=0.3*(0x1/(this['frameSize']['x']*this['scale']['x'])),this['cameraScale']=this['gameCameraDepth']/this['gamePlayerZ'],this['drawScale']=this['gameHalfWidth']*this['characterScale']*this['gameRoadWidth'],this['destScale']=this['cameraScale']*this['scale']['x']*this['drawScale'],this['initialDestSize']={
'w':this['frameSize']['x']*this['destScale']|0x0,'h':this['frameSize']['y']*this['destScale']|0x0,'wHalf':0.5*this['frameSize']['x']*this['destScale']|0x0
},this['initialDestPos']={
'x':this['gameHalfWidth'],'y':this['gameHeight']-this['initialDestSize']['h']
},this['smokeDelay']=0.1,this['smokeTimer']=new ig['Timer'](this['smokeDelay']),this['shakeduration']=this['shake']=0x0,this['shakeSpeed']=0x78,this['collided']=this['onCollision']=!0x1,this['currentCollisionSide']=null,this['paused']=!0x1,ig['soundHandler']['sfxPlayer']['soundList']['carLoop']['_loop']=!0x0;

},'update':function(){
this['parent'](),this['paused']||(this['fuelAnimationUpdate'](),this['shakeduration']+=this['shakeSpeed']*ig['system']['tick'],this['shake']=Math['sin'](this['shakeduration']),this['accelerating']&&(this['fuelUpdate'](),this['horizontalMovementUpdate'](),this['speedUpUpdate'](),this['accelerationUpdate'](),0x0<this['smokeTimer']['delta']()&&(this['callbackSpawnSmoke'](this['getSmokeOffset']()),this['smokeTimer']['reset']())));

},'fuelUpdate':function(){
0x0<this['fuel']&&(this['fuel']-=this['fuelConsumptionSpeed']*this['gameSpeedMultiplier']*ig['system']['tick'],0x0>=this['fuel']&&(this['fuel']=0x0),this['callbackFuelPercentUpdate'](this['fuel']/this['maxFuel']));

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
ig['steeringWheel']['isSupported']?this['steeringWheelUpdate']():this['touchAndKeyboardControlUpdate'](),this['roadPosX']+=1.4*this['horizontalMovementPercent']*(this['currentSpeed']/this['baseMaxSpeed'])*this['gameSpeedMultiplier']*ig['system']['tick'],this['currentFrame']=0x0==this['horizontalMovementPercent']?0x5:0x0<this['horizontalMovementPercent']?0x5-Math['floor'](0x4*Math['abs'](this['horizontalMovementPercent'])):0x5+Math['floor'](0x4*Math['abs'](this['horizontalMovementPercent'])),this['collided']?(this['currentCollisionSide']==this['CollisionSide']['LEFT']&&this['roadPosX']<this['horLimit']?(this['roadPosX']=this['horLimit'],0x0>this['horizontalMovementPercent']&&(this['currentFrame']=0x7)):this['currentCollisionSide']==this['CollisionSide']['RIGHT']&&this['roadPosX']>this['horLimit']&&(this['roadPosX']=this['horLimit'],0x0<this['horizontalMovementPercent']&&(this['currentFrame']=0x3)),this['currentCollisionSide']=null):this['roadPosX']<-this['laneLimit']?(this['roadPosX']=-this['laneLimit'],0x0>this['horizontalMovementPercent']&&(this['currentFrame']=0x7)):this['roadPosX']>this['laneLimit']&&(this['roadPosX']=this['laneLimit'],0x0<this['horizontalMovementPercent']&&(this['currentFrame']=0x3));

},'speedUpUpdate':function(){
this['speedUpEnabled']&&0x0<=this['speedUpTimer']['delta']()&&(this['speedUpEnabled']=!0x1,this['accel']=this['baseAccel']),!this['speedUpEnabled']&&this['maxSpeed']!=this['baseMaxSpeed']&&(this['maxSpeed']-=0.01*this['baseMaxSpeed'],this['maxSpeed']<this['baseMaxSpeed']&&(this['maxSpeed']=this['baseMaxSpeed']));

},'accelerationUpdate':function(){
0x0>=this['fuel']?(this['currentSpeed']=this['decceleration'](this['currentSpeed'],this['noFuelDecel'],ig['system']['tick']),this['currentSpeed']=this['limit'](this['currentSpeed'],0x0,this['maxSpeed'])):this['roadPosX']<this['slowSideLane']&&this['roadPosX']>-this['slowSideLane']&&this['currentCollisionSide']!=this['CollisionSide']['FRONT']?(this['currentSpeed']=this['acceleration'](this['currentSpeed'],this['accel'],ig['system']['tick']),this['currentSpeed']=this['limit'](this['currentSpeed'],0x0,this['maxSpeed'])):this['currentSpeed']>this['maxSlowSpeed']?(this['currentSpeed']=this['decceleration'](this['currentSpeed'],this['decel'],ig['system']['tick']),this['currentSpeed']=this['limit'](this['currentSpeed'],this['maxSlowSpeed'],this['maxSpeed'])):this['currentSpeed']<this['maxSlowSpeed']&&(this['currentSpeed']=this['acceleration'](this['currentSpeed'],0.7*this['accel'],ig['system']['tick']),this['currentSpeed']=this['limit'](this['currentSpeed'],0x0,this['maxSlowSpeed'])),this['collided']?(this['onCollision']=!0x0,this['collided']=!0x1):this['onCollision']=!0x1;

},'updateCollisionBox':function(_0x135243){
this['length']=this['baseLength']*_0x135243,this['width']=this['baseWidth']*_0x135243,this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['size']={
'x':this['width'],'y':this['length']
};

},'startAcceleration':function(){
this['accelerating']=!0x0,ig['soundHandler']['sfxPlayer']['play']('carLoop');

},'pause':function(){
this['paused']=!0x0,this['speedUpTimer']['pause']();

},'resume':function(){
this['paused']=!0x1,this['speedUpTimer']['unpause']();

},'curveUpdate':function(_0x1ad3b8,_0x34fac3){
this['roadPosX']-=0x18*(_0x1ad3b8*_0x34fac3*(this['currentSpeed']/this['baseMaxSpeed'])*ig['system']['tick'])*this['gameSpeedMultiplier'];

},'updateHitbox':function(_0x35f159){
this['pos']['x']=this['x']-this['halfWidth'],this['pos']['y']=this['z']%_0x35f159;

},'getSmokeOffset':function(){
return 0x5==this['currentFrame']?0x0:0x5>this['currentFrame']?0.06*-(0x1-this['currentFrame']/0x4):0.06*((this['currentFrame']-0x5)/0x4);

},'getSegment':function(){
return this['segment'];

},'getSpeed':function(){
return this['currentSpeed']*this['gameSpeedMultiplier'];

},'acceleration':function(_0x35a05d,_0x3c6637,_0x49ef04){
return _0x35a05d+_0x3c6637*_0x49ef04;

},'decceleration':function(_0x4bb6c,_0x43d3b6,_0x56ae0c){
return _0x4bb6c-_0x43d3b6*_0x56ae0c;

},'limit':function(_0xeefc2d,_0x555bda,_0x52c0a1){
return Math['max'](_0x555bda,Math['min'](_0xeefc2d,_0x52c0a1));

},'drawPlayer':function(){
this['drawSprite']();

},'drawSprite':function(){
this['ctx']['setTransform'](0x1,0x0,0x0,0x1,this['initialDestPos']['x']+this['shake']|0x0,this['initialDestPos']['y']+this['shake']|0x0),this['ctx']['drawImage'](this['image']['data'],this['currentFrame']%this['spriteColumnCount']*this['frameSize']['x']|0x0,Math['floor'](this['currentFrame']/this['spriteColumnCount'])*this['frameSize']['y']|0x0,this['frameSize']['x'],this['frameSize']['y'],-this['initialDestSize']['wHalf'],0x0,this['initialDestSize']['w'],this['initialDestSize']['h']),this['drawFuelIcon']();

},'drawFuelIcon':function(){
this['fuelIconAnimating']&&(this['ctx']['globalAlpha']=this['fuelAnimationAlpha'],this['ctx']['drawImage'](this['fuelIcon']['data'],this['currentFuelFrame']%this['fuelColumnCount']*this['fuelFrameWidth'],Math['floor'](this['currentFuelFrame']/this['fuelColumnCount'])*this['fuelFrameHeight'],this['fuelFrameWidth'],this['fuelFrameHeight'],0.25*-this['fuelFrameWidth'],this['fuelAnimationY'],0.5*this['fuelFrameWidth'],0.5*this['fuelFrameHeight']),this['ctx']['globalAlpha']=0x1);

},'moveLeft':function(){
this['touchControlDirection']=this['Direction']['LEFT'];

},'moveRight':function(){
this['touchControlDirection']=this['Direction']['RIGHT'];

},'moveStraight':function(){
this['touchControlDirection']=this['Direction']['STRAIGHT'];

},'check':function(_0x4ce152){
this['collisionEnabled']&&(_0x4ce152 instanceof EntityFuel?_0x4ce152['isCollected']()||_0x4ce152['collect']():(this['collided']=!0x0,_0x4ce152['pos']['y']>this['pos']['y']+this['size']['y']-0x64?(this['slowDown'](_0x4ce152['currentSpeed']),this['currentCollisionSide']=this['CollisionSide']['FRONT']):_0x4ce152['pos']['y']+_0x4ce152['size']['y']-0xa<this['pos']['y']?this['currentCollisionSide']=this['CollisionSide']['BACK']:_0x4ce152['pos']['x']<this['pos']['x']?(this['horLimit']=_0x4ce152['offset']+0.21,this['currentCollisionSide']=this['CollisionSide']['LEFT']):(this['horLimit']=_0x4ce152['offset']-0.21,this['currentCollisionSide']=this['CollisionSide']['RIGHT']),!this['onCollision']&&this['currentCollisionSide']!=this['CollisionSide']['BACK']&&(ig['soundHandler']['sfxPlayer']['play']('carBump'),this['callbackShake']())));

},'slowDown':function(_0x49435f){
this['currentSpeed']=0.84*_0x49435f;

},'speedUp':function(){
0x0<this['carBoostSFXTimer']['delta']()&&(ig['soundHandler']['sfxPlayer']['play']('carBoost'),this['carBoostSFXTimer']['reset']()),this['speedUpEnabled']=!0x0,this['maxSpeed']=this['baseMaxSpeed']*this['speedUpSpeedMultiplier'],this['accel']=this['baseAccel']*this['speedUpSpeedMultiplier'],this['speedUpTimer']['reset']();

},'getSpeedUpMaxPercentage':function(){
return this['currentSpeed']<=this['baseMaxSpeed']?0x0:(this['currentSpeed']-this['baseMaxSpeed'])/this['speedUpAdditionalSpeed'];

},'setRank':function(_0x2d5f8b){
_0x2d5f8b!=this['currentRank']&&(this['currentRank']=_0x2d5f8b);

},'stopCarLoopSFX':function(){
ig['soundHandler']['sfxPlayer']['stop']('carLoop');

},'resumeCarLoopSFX':function(){
ig['soundHandler']['sfxPlayer']['play']('carLoop');

},'setFrontSegment':function(_0x52cd85){
this['frontSegment']=_0x52cd85;

},'setRearSegment':function(_0x200c41){
this['rearSegment']=_0x200c41;

},'getCharacterRank':function(){
return this['currentRank']+0x1;

},'finish':function(){
this['finished']=!0x0;

},'setFinishTime':function(_0x18c3f6){
this['finishTime']=_0x18c3f6;

},'getFinishTime':function(){
return this['finishTime'];

},'getSegmentIndex':function(){
return this['segment']['index'];

},'addFuel':function(){
this['fuel']+=this['collectibleFuelVal'],this['fuel']>this['maxFuel']&&(this['fuel']=this['maxFuel']),this['animateFuelIcon']();

},'addRVFuel':function(){
this['fuel']+=this['rvFuelVal'],this['fuel']>this['maxFuel']&&(this['fuel']=this['maxFuel']),this['animateFuelIcon']();

},'noFuel':function(){
return 0x0==this['fuel'];

},'isMoving':function(){
return 0x0<this['currentSpeed'];

},'animateFuelIcon':function(){
this['fuelIconAnimating']=!0x0,this['fuelAnimationAlpha']=0x1,this['fuelAnimationY']=0x0;

},'fuelAnimationUpdate':function(){
this['fuelIconAnimating']&&(this['animFuelFrame']+=this['fuelAnimeSpeed']*ig['system']['tick'],this['animFuelFrame']>=this['numberOfFuelFrames']&&(this['animFuelFrame']-=this['numberOfFuelFrames']),this['currentFuelFrame']=Math['floor'](this['animFuelFrame']),this['fuelAnimationY']-=this['fuelAnimationVerticalSpeed']*ig['system']['tick'],this['fuelAnimationAlpha']-=this['fuelAnimationAlphaOutSpeed']*ig['system']['tick'],0x0>=this['fuelAnimationAlpha']&&(this['fuelAnimationAlpha']=0x0,this['fuelIconAnimating']=!0x1));

},'updateGameRoadWidth':function(_0x2c6e34){
this['gameRoadWidth']=_0x2c6e34,this['drawScale']=this['gameHalfWidth']*this['characterScale']*this['gameRoadWidth'],this['destScale']=this['cameraScale']*this['scale']['x']*this['drawScale'],this['initialDestSize']['w']=this['frameSize']['x']*this['destScale']|0x0,this['initialDestSize']['h']=this['frameSize']['y']*this['destScale']|0x0,this['initialDestSize']['wHalf']=0.5*this['initialDestSize']['w']|0x0,this['initialDestPos']['x']=this['gameHalfWidth'],this['initialDestPos']['y']=this['gameHeight']-this['initialDestSize']['h'];

},'interpolate':function(_0x3584d2,_0x475f6c,_0x4ec2f1){
return _0x3584d2+(_0x475f6c-_0x3584d2)*_0x4ec2f1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.lens-flare')['requires']('impact.entity')['defines'](function(){
EntityLensFlare=ig['Entity']['extend']({
'flareImage1':new ig['Image']('media/graphics/game/flare/flare1.png'),'flareImage2':new ig['Image']('media/graphics/game/flare/flare2.png'),'flareImage3':new ig['Image']('media/graphics/game/flare/flare3.png'),'flareImage4':new ig['Image']('media/graphics/game/flare/flare4.png'),'flareImage5':new ig['Image']('media/graphics/game/flare/flare5.png'),'flareImage6':new ig['Image']('media/graphics/game/flare/flare6.png'),'flareImage7':new ig['Image']('media/graphics/game/flare/flare7.png'),'init':function(_0x57203b,_0x76b288,_0x1c49b7){
this['parent'](_0x57203b,_0x76b288,_0x1c49b7),this['zIndex']=ig['game']['entitiesZIndex']['Game']+0xa,this['baseMainPoint']={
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
for(var _0x5d931e=0x0;
_0x5d931e<this['flares']['length'];
_0x5d931e++){
var _0x933041=this['flares'][_0x5d931e];
_0x933041['drawX']=this['mainPoint']['x']+this['cosAngle']*this['flareRadius']*_0x933041['p']+_0x933041['x'],_0x933041['drawY']=this['mainPoint']['y']+this['sinAngle']*this['flareRadius']*_0x933041['p']+_0x933041['y'];

}
},'updatePos':function(_0x266135,_0x21a3ac,_0x401f0b){
this['roadRotation']=(_0x401f0b+this['rotationOffset'])*Math['PI']/0xb4,this['mainPoint']['x']=this['baseMainPoint']['x']-_0x266135*this['mainPointHorLength']-0x2bc*Math['sin'](this['roadRotation']),this['mainPoint']['y']=this['baseMainPoint']['y']+_0x21a3ac/0xbb8*this['mainPointVerLength']-0xc8*Math['sin'](this['roadRotation']),this['targetPoint']['x']=this['baseTargetPoint']['x'],this['targetPoint']['y']=this['baseTargetPoint']['y'];

},'draw':function(){
this['parent']();

},'parentDraw':function(_0x3376e0){
if(!(0x0>Math['cos'](this['roadRotation']))){
var _0x159d90=0x0,_0x3a0029=Math['abs'](Math['sin'](this['roadRotation']));
0.2>_0x3a0029&&(_0x159d90=(0.2-_0x3a0029)/0.2),0x0!=_0x159d90&&(_0x3376e0['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),this['drawFlares'](_0x3376e0,_0x159d90),_0x3376e0['globalAlpha']=0x1);

}
},'drawFlares':function(_0x43ce82,_0x942c05){
for(var _0x5aba2a=0x0;
_0x5aba2a<this['flares']['length'];
_0x5aba2a++){
var _0x22c28a=this['flares'][_0x5aba2a];
_0x43ce82['globalAlpha']=_0x942c05*_0x22c28a['alpha'],_0x43ce82['drawImage'](_0x22c28a['image']['data'],_0x22c28a['drawX']-0.5*_0x22c28a['image']['width'],_0x22c28a['drawY']-0.5*_0x22c28a['image']['height']);

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.map')['requires']('impact.entity')['defines'](function(){
EntityMap=ig['Entity']['extend']({
'mapBG':new ig['Image']('media/graphics/ui/game/map-mini.png'),'mapBGTop':new ig['Image']('media/graphics/ui/game/map-mini-top.png'),'arrow':new ig['Image']('media/graphics/ui/game/arrow.png'),'init':function(_0x5c0c99,_0x2c1daa,_0x2c0093){
this['parent'](_0x5c0c99,_0x2c1daa,_0x2c0093),this['enemyCars']=_0x2c0093['enemyCars'],this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['size']={
'x':this['mapBG']['width'],'y':this['mapBG']['height']
},this['roadSegments']=_0x2c0093['roadSegments'],this['endSegment']=_0x2c0093['endSegment'],this['mapPoints']=[{
'x':0x0,'y':0x12c
},{
'x':0x0,'y':0x0
}],this['alpha']=0x1,this['prevPos']={
'x':this['pos']['x'],'y':this['pos']['y']
},this['gridSize']=0x2d,this['gridCount']=0xc,this['gridLength']=this['gridSize']*this['gridCount'],this['gridPosY']=this['gridPosX']=0x0,this['gridGradientColorStop1']='#ffffff40',this['gridGradientColorStop2']='#0E132300',this['trackFill']='#DBDBDB',this['enemyCarFill']='#A0A0A0',this['enemyCarOutline']='#404040',this['maxY']=this['minY']=this['maxX']=this['minX']=0x0;
for(_0x5c0c99=0x2;
_0x5c0c99<this['roadSegments']['length'];
_0x5c0c99++)_0x2c1daa=this['roadSegments'][_0x5c0c99]['segmentRotation']*(Math['PI']/0xb4),this['mapPoints']['push']({
'x':this['mapPoints'][_0x5c0c99-0x1]['x']+Math['sin'](_0x2c1daa),'y':this['mapPoints'][_0x5c0c99-0x1]['y']-Math['cos'](_0x2c1daa),'rotation':_0x2c1daa
}),this['updateXY'](this['mapPoints'][_0x5c0c99]);
this['horLength']=this['maxX']-this['minX'],this['verLength']=this['maxY']-this['minY'],this['sizeRatio']=this['size']['x']/this['size']['y'],this['mapRatio']=this['horLength']/this['verLength'],this['mapSizeMultiplier']=0x1,this['mapPos']={
'x':this['pos']['x']+0.5*this['size']['x']-(this['minX']+0.5*this['horLength'])*this['mapSizeMultiplier'],'y':this['pos']['y']+0.5*this['size']['y']+0.5*this['verLength']*this['mapSizeMultiplier']
},this['mapPos']={
'x':this['pos']['x']+0.5*this['size']['x'],'y':this['pos']['y']+0.5*this['size']['y']
},this['mapSegmentClip']=this['charRoadPosX']=this['pSegmentCount']=0x0,this['updateGradientAndGridStartingPos']();

},'trackUpdate':function(_0x5a6134,_0x27f7c6){
this['roadSegments']=_0x5a6134,this['mapSegmentClip']=_0x27f7c6,this['mapPoints']=[{
'x':0x0,'y':0x12c
},{
'x':0x0,'y':0x0
}];
for(var _0x1974fc=0x2;
_0x1974fc<this['roadSegments']['length'];
_0x1974fc++){
var _0x134979=this['roadSegments'][_0x1974fc]['segmentRotation']*(Math['PI']/0xb4);
this['mapPoints']['push']({
'x':this['mapPoints'][_0x1974fc-0x1]['x']+Math['sin'](_0x134979),'y':this['mapPoints'][_0x1974fc-0x1]['y']-Math['cos'](_0x134979),'rotation':_0x134979
}),this['updateXY'](this['mapPoints'][_0x1974fc]);

}
},'updateXY':function(_0x759e66){
this['minX']>_0x759e66['x']?this['minX']=_0x759e66['x']:this['maxX']<_0x759e66['x']&&(this['maxX']=_0x759e66['x']),this['minY']>_0x759e66['y']?this['minY']=_0x759e66['y']:this['maxY']<_0x759e66['y']&&(this['maxY']=_0x759e66['y']);

},'update':function(){
this['parent']();
if(this['prevPos']['x']!=this['pos']['x']||this['prevPos']['y']!=this['pos']['y'])this['prevPos']['x']=this['pos']['x'],this['prevPos']['y']=this['pos']['y'],this['updateGradientAndGridStartingPos']();

},'updateGradientAndGridStartingPos':function(){
this['grd']=ig['system']['context']['createRadialGradient'](this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y'],0x0,this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y'],0.5*this['size']['x']),this['grd']['addColorStop'](0.4,this['gridGradientColorStop1']),this['grd']['addColorStop'](0.9,this['gridGradientColorStop2']),this['gridHorStartingPos']={
'x':this['pos']['x']+0.5*this['size']['x']-0.5*this['gridLength'],'y':this['pos']['y']+0.5*this['size']['y']-0.5*this['gridLength']+this['gridSize']
},this['gridVerStartingPos']={
'x':this['pos']['x']+0.5*this['size']['x']-0.5*this['gridLength']+this['gridSize'],'y':this['pos']['y']+0.5*this['size']['y']-0.5*this['gridLength']
};

},'drawGrid':function(){
ig['system']['context']['save'](),ig['system']['context']['lineWidth']=0x2,ig['system']['context']['strokeStyle']=this['grd'];
var _0x332d0c=Math['sqrt'](Math['pow'](this['mapPoints'][this['pSegmentCount']]['x'],0x2)+Math['pow'](this['mapPoints'][this['pSegmentCount']]['y'],0x2)),_0xe2118c=Math['atan'](this['mapPoints'][this['pSegmentCount']]['x']/this['mapPoints'][this['pSegmentCount']]['y']);
this['gridPosX']=-_0x332d0c*Math['sin'](0.523599-_0xe2118c),this['gridPosY']=_0x332d0c*Math['cos'](0.523599-_0xe2118c),0x0<this['mapPoints'][this['pSegmentCount']]['y']&&(this['gridPosY']=-this['gridPosY'],this['gridPosX']=-this['gridPosX']);
for(_0x332d0c=0x0;
_0x332d0c<this['gridCount']-0x1;
_0x332d0c++)ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['gridHorStartingPos']['x']+this['gridPosX']%this['gridSize'],this['gridHorStartingPos']['y']+_0x332d0c*this['gridSize']+this['gridPosY']%this['gridSize']),ig['system']['context']['lineTo'](this['gridHorStartingPos']['x']+this['gridLength']+this['gridPosX']%this['gridSize'],this['gridHorStartingPos']['y']+_0x332d0c*this['gridSize']+this['gridPosY']%this['gridSize']),ig['system']['context']['stroke'](),ig['system']['context']['closePath'](),ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['gridVerStartingPos']['x']+_0x332d0c*this['gridSize']+this['gridPosX']%this['gridSize'],this['gridVerStartingPos']['y']+this['gridPosY']%this['gridSize']),ig['system']['context']['lineTo'](this['gridVerStartingPos']['x']+_0x332d0c*this['gridSize']+this['gridPosX']%this['gridSize'],this['gridVerStartingPos']['y']+this['gridLength']+this['gridPosY']%this['gridSize']),ig['system']['context']['stroke'](),ig['system']['context']['closePath']();
ig['system']['context']['restore']();

},'updateCarPos':function(_0x595eba,_0x23fb1b){
this['pSegmentCount']=_0x595eba,this['charRoadPosX']=_0x23fb1b;

},'draw':function(){
this['parent'](),ig['system']['context']['save'](),ig['system']['context']['globalAlpha']=this['alpha'],this['mapBG']['draw'](this['pos']['x'],this['pos']['y']),this['drawGrid'](),ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['pos']['x'],this['pos']['y']),ig['system']['context']['lineTo'](this['pos']['x']+0x118,this['pos']['y']),ig['system']['context']['lineTo'](this['pos']['x']+0x118,this['pos']['y']+0x118),ig['system']['context']['lineTo'](this['pos']['x']+0x24,this['pos']['y']+0x118),ig['system']['context']['lineTo'](this['pos']['x'],this['pos']['y']+0xf4),ig['system']['context']['clip'](),ig['system']['context']['translate'](this['mapPos']['x'],this['mapPos']['y']),ig['system']['context']['rotate'](0.523599),ig['system']['context']['translate'](-this['mapPos']['x'],-this['mapPos']['y']),ig['system']['context']['translate'](this['mapPos']['x']-this['mapPoints'][this['pSegmentCount']]['x'],this['mapPos']['y']-this['mapPoints'][this['pSegmentCount']]['y']),ig['system']['context']['strokeStyle']=this['trackFill'],ig['system']['context']['lineWidth']=0x16*this['mapSizeMultiplier'],ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['mapPoints'][this['mapSegmentClip']]['x'],this['mapPoints'][this['mapSegmentClip']]['y']);
for(_0xab5f2a=this['mapSegmentClip']+0x1;
_0xab5f2a<this['mapPoints']['length']-0x2;
_0xab5f2a++)ig['system']['context']['lineTo'](this['mapPoints'][_0xab5f2a]['x']*this['mapSizeMultiplier'],this['mapPoints'][_0xab5f2a]['y']*this['mapSizeMultiplier']);
ig['system']['context']['stroke']();
for(var _0xab5f2a=0x0;
_0xab5f2a<this['enemyCars']['length'];
_0xab5f2a++){
var _0x2f2ffb=this['enemyCars'][_0xab5f2a],_0x5dcf09=_0x2f2ffb['getSegmentIndex']();
_0x5dcf09<this['mapSegmentClip']||(_0x5dcf09=this['mapPoints'][_0x5dcf09],ig['system']['context']['globalAlpha']=this['alpha']*_0x2f2ffb['alpha'],ig['system']['context']['fillStyle']=this['enemyCarFill'],ig['system']['context']['strokeStyle']=this['enemyCarOutline'],ig['system']['context']['lineWidth']=0x2,ig['system']['context']['beginPath'](),ig['system']['context']['arc'](_0x5dcf09['x']*this['mapSizeMultiplier']+0xc*Math['cos'](_0x5dcf09['rotation'])*_0x2f2ffb['offset'],_0x5dcf09['y']*this['mapSizeMultiplier']+0xc*Math['sin'](_0x5dcf09['rotation'])*_0x2f2ffb['offset'],0x7*this['mapSizeMultiplier'],0x0,0x2*Math['PI']),ig['system']['context']['fill'](),ig['system']['context']['stroke']());

}ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['translate'](this['mapPoints'][this['pSegmentCount']]['x']*this['mapSizeMultiplier']+0xc*Math['cos'](this['mapPoints'][this['pSegmentCount']]['rotation'])*this['charRoadPosX'],this['mapPoints'][this['pSegmentCount']]['y']*this['mapSizeMultiplier']+0xc*Math['sin'](this['mapPoints'][this['pSegmentCount']]['rotation'])*this['charRoadPosX']),ig['system']['context']['rotate'](this['mapPoints'][this['pSegmentCount']]['rotation']),this['arrow']['draw'](0.5*-this['arrow']['width'],0.5*-this['arrow']['height']),ig['system']['context']['restore'](),ig['system']['context']['globalAlpha']=this['alpha'],this['mapBGTop']['draw'](this['pos']['x'],this['pos']['y']),ig['system']['context']['globalAlpha']=0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.enemy')['requires']('impact.entity')['defines'](function(){
EntityEnemy=ig['Entity']['extend']({
'cars':[new ig['Image']('media/graphics/game/green.png'),new ig['Image']('media/graphics/game/blue.png'),new ig['Image']('media/graphics/game/white.png'),new ig['Image']('media/graphics/game/yellow.png')],'Direction':{
'STRAIGHT':0x0,'LEFT':0x1,'RIGHT':0x2
},'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['B'],'accelerating':!0x1,'finished':!0x1,'finishTime':null,'p':{

},'CollisionSide':{
'FRONT':0x0,'BACK':0x1,'LEFT':0x2,'RIGHT':0x3
},'player':!0x1,'init':function(_0x39507b,_0x3f406b,_0x4b8527){
this['parent'](_0x39507b,_0x3f406b,_0x4b8527),this['initProps'](_0x4b8527),this['speedUpTimer']=new ig['Timer'](this['speedUpLimit']);

},'initProps':function(_0x3f1956){
this['ctx']=_0x3f1956['ctxt'],this['callbackSpawnSmoke']=_0x3f1956['callbackSpawnSmoke'],this['carCount']=_0x3f1956['carCount'],this['repositionCarToTheFront']=_0x3f1956['repositionCarToTheFront'],this['continueAlphaAnimation']=this['continueAlphaAnimation']['bind'](this),this['alphaAnimationCompleted']=this['alphaAnimationCompleted']['bind'](this),this['name']=_0x3f1956['name'],this['animatingAlpha']=!0x1,this['currentLap']=this['alpha']=0x1,this['totalLaps']=_0x3f1956['totalLaps'],this['currentSpriteFrame']=this['cars'][this['carCount']%this['cars']['length']],this['zIndex']=ig['game']['entitiesZIndex']['Game'],this['size']={
'x':0x198,'y':0x150
},this['frameSize']={
'x':0x198,'y':0x150
},this['spriteColumnCount']=0x3,this['currentFrame']=0x0,this['frameCount']=0x2,this['rearSegment']=this['frontSegment']=this['currentSegment']=null,this['speedUpEnabled']=!0x1,this['speedUpSpeedMultiplier']=1.1,this['speedUpLimit']=0x3,this['gameSpeedMultiplier']=0x1,this['currentCollisionSide']=null,this['baseLength']=0x118,this['baseWidth']=0x64,this['length']=this['baseLength'],this['width']=this['baseWidth'],this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['playerX']=0x0,this['size']={
'x':this['width'],'y':this['length']
},this['currentDirection']=this['Direction']['STRAIGHT'],this['z']=_0x3f1956['z'],this['smokeZDistance']=0xa,this['smokeZ']=this['z']+this['smokeZDistance'],this['offset']=_0x3f1956['offset'],this['offsetLimit']=0.6,this['targetOffset']=this['offset'],this['percent']=0x0,this['scale']=0.4,this['scaleSize']={
'x':this['frameSize']['x']*this['scale'],'y':this['frameSize']['y']*this['scale']
},this['maxSpeed']=this['baseMaxSpeed']=_0x3f1956['maxSpeed'],this['accel']=this['baseAccel']=this['baseMaxSpeed']/0x6,this['decel']=0.5*this['baseMaxSpeed'],this['currentSpeed']=0x0,this['horizontalPercentMovementSpeed']=0xa,this['horizontalMovementPercent']=0x0,this['smokeDelay']=0.1,this['smokeTimer']=new ig['Timer'](this['smokeDelay']),this['shakeduration']=this['shake']=this['roadPosX']=0x0,this['shakeSpeed']=0x78,this['paused']=this['collided']=this['slowedDown']=!0x1,this['loop']=0x0,this['laneChangeMinDelay']=0x1,this['laneChangeMaxDelay']=0x3,this['currentLaneChangeDelay']=0x0,this['horSpeed']=0.2,this['changingLane']=!0x1,this['updateLaneChangeDelay'](),this['changeLaneTimer']=new ig['Timer'](this['currentLaneChangeDelay']);

},'updateCollisionBox':function(_0x151771){
this['length']=this['baseLength']*_0x151771,this['width']=this['baseWidth']*_0x151771,this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['size']={
'x':this['width'],'y':this['length']
};

},'startAcceleration':function(){
this['accelerating']=!0x0;

},'updateLaneChangeDelay':function(){
this['currentLaneChangeDelay']=this['laneChangeMinDelay']+Math['random']()*(this['laneChangeMaxDelay']-this['laneChangeMinDelay']);

},'pause':function(){
this['animationTween']&&this['animationTween']['pause'](),this['paused']=!0x0;

},'resume':function(){
this['animationTween']&&this['animationTween']['resume'](),this['paused']=!0x1;

},'smokeUpdate':function(){
0x0<this['smokeTimer']['delta']()&&(this['callbackSpawnSmoke'](this['z']-0x64,this['offset']+this['getSmokeOffset']()),this['smokeTimer']['reset']());

},'getSmokeOffset':function(){
return 0x0;

},'speedUpUpdate':function(){
this['speedUpEnabled']&&0x0<=this['speedUpTimer']['delta']()&&(this['speedUpEnabled']=!0x1,this['accel']=this['baseAccel']),!this['speedUpEnabled']&&this['maxSpeed']!=this['baseMaxSpeed']&&(this['maxSpeed']-=0.05*this['baseMaxSpeed'],this['maxSpeed']<this['baseMaxSpeed']&&(this['maxSpeed']=this['baseMaxSpeed']));

},'movementUpdate':function(){
this['speedUpUpdate'](),this['z']=this['increase'](this['z'],ig['system']['tick']*this['getSpeed']());

},'curveUpdate':function(_0x41d37c,_0x5adb88){
this['roadPosX']-=_0x41d37c*_0x5adb88*(this['currentSpeed']/this['baseMaxSpeed']);

},'updateHitbox':function(_0x28762d){
this['pos']['x']=this['x']-this['halfWidth'],this['pos']['y']=this['z']%_0x28762d,!this['finished']&&Math['floor'](this['z']/_0x28762d)>this['currentLap']&&(this['currentLap']=Math['floor'](this['z']/_0x28762d),this['currentLap']>this['totalLaps']&&this['finish']());

},'update':function(){
this['parent'](),this['paused']||(this['shakeduration']+=this['shakeSpeed']*ig['system']['tick'],this['shake']=Math['sin'](this['shakeduration']),this['accelerating']&&(this['changeLaneCheck'](),this['changeLaneUpdate'](),this['accelerationUpdate'](),this['smokeUpdate']()));

},'changeLaneCheck':function(){
!this['changingLane']&&0x0<=this['changeLaneTimer']['delta']()&&(this['changingLane']=!0x0,0.4>=Math['random']()?(this['targetOffset']=this['playerX'],this['targetOffset']<-this['offsetLimit']?this['targetOffset']=-this['offsetLimit']:this['targetOffset']>this['offsetLimit']&&(this['targetOffset']=this['offsetLimit'])):this['targetOffset']=-this['offsetLimit']+0x2*Math['random']()*this['offsetLimit']);

},'changeLaneUpdate':function(){
if(this['changingLane']&&this['offset']!=this['targetOffset']){
var _0x3038cc=this['currentSpeed']/this['baseMaxSpeed']*ig['system']['tick']*this['horSpeed']*this['gameSpeedMultiplier'];
this['offset']<this['targetOffset']?(this['offset']+=_0x3038cc,this['offset']>this['targetOffset']&&(this['offset']=this['targetOffset'],this['resetChangeLaneHandler']())):(this['offset']-=_0x3038cc,this['offset']<this['targetOffset']&&(this['offset']=this['targetOffset'],this['resetChangeLaneHandler']()));

}
},'resetChangeLaneHandler':function(){
this['updateLaneChangeDelay'](),this['changeLaneTimer']['set'](this['currentLaneChangeDelay']),this['changingLane']=!0x1;

},'getCurrentSpeed':function(){

},'getSpeed':function(){
return this['currentSpeed']*this['gameSpeedMultiplier'];

},'accelerationUpdate':function(){
this['slowedDown']?this['slowedDown']=!0x1:this['currentSpeed']<this['maxSpeed']?(this['currentSpeed']=this['acceleration'](this['currentSpeed'],this['accel'],ig['system']['tick']),this['currentSpeed']=this['limit'](this['currentSpeed'],0x0,this['maxSpeed'])):this['currentSpeed']>this['maxSpeed']&&(this['currentSpeed']=this['acceleration'](this['currentSpeed'],0.5*-this['accel'],ig['system']['tick'])),this['collided']=!0x1;

},'slowDown':function(_0x5a3052){
this['currentSpeed']=0.9*_0x5a3052;

},'acceleration':function(_0x13a4d2,_0x5c8573,_0x52c759){
return _0x13a4d2+_0x5c8573*_0x52c759;

},'limit':function(_0x51bd32,_0x4d4068,_0x2b0832){
return Math['max'](_0x4d4068,Math['min'](_0x51bd32,_0x2b0832));

},'updateSpriteFrame':function(_0x521e1d){
this['playerX']=_0x521e1d,_0x521e1d=(this['offset']-_0x521e1d)/0.8,0x1<_0x521e1d?_0x521e1d=0x1:-0x1>_0x521e1d&&(_0x521e1d=-0x1),this['currentFrame']=0x0==_0x521e1d?0x5:0x0>_0x521e1d?0x5-Math['floor'](0x4*Math['abs'](_0x521e1d)):0x5+Math['floor'](0x4*Math['abs'](_0x521e1d)),this['offset']<this['targetOffset']?(this['currentFrame']-=0x1,0x0>this['currentFrame']&&(this['currentFrame']=0x0)):this['offset']>this['targetOffset']&&(this['currentFrame']+=0x1,0xa<this['currentFrame']&&(this['currentFrame']=0xa));

},'draw':function(){
this['parent']();

},'check':function(_0x21aa52){
_0x21aa52 instanceof EntityFuel||(this['collided']=!0x0,_0x21aa52['pos']['y']>this['pos']['y']+this['size']['y']-0x64?(this['slowDown'](_0x21aa52['currentSpeed']),this['currentCollisionSide']=this['CollisionSide']['FRONT']):_0x21aa52['pos']['y']+_0x21aa52['size']['y']-0xa<this['pos']['y']?this['currentCollisionSide']=this['CollisionSide']['BACK']:this['horizontalCollision']());

},'horizontalCollision':function(){
this['changingLane']&&(this['targetOffset']=this['offset'],this['resetChangeLaneHandler']());

},'increase':function(_0x28efe8,_0x531831){
return _0x28efe8+_0x531831;

},'speedUp':function(){
this['speedUpEnabled']=!0x0,this['maxSpeed']=this['baseMaxSpeed']*this['speedUpSpeedMultiplier'],this['accel']=this['baseAccel']*this['speedUpSpeedMultiplier'],this['speedUpTimer']['reset']();

},'getSegment':function(){
return this['currentSegment'];

},'setSegment':function(_0x12aad4){
this['currentSegment']=_0x12aad4,this['currentSegment']['cars']['push'](this);

},'updateSegment':function(_0x583502){
this['currentSegment']['cars']['splice'](this['currentSegment']['cars']['indexOf'](this),0x1),this['currentSegment']=_0x583502,this['currentSegment']['cars']['push'](this);

},'setFrontSegment':function(_0x155dc6){
this['frontSegment']=_0x155dc6;

},'setRearSegment':function(_0x48694d){
this['rearSegment']=_0x48694d;

},'getSegmentIndex':function(){
return this['currentSegment']['index'];

},'finish':function(){
this['finished']=!0x0;

},'setFinishTime':function(_0x501203){
this['finishTime']=_0x501203;

},'getFinishTime':function(){
return this['finishTime'];

},'startAlphaAnimation':function(){
this['animatingAlpha']=!0x0,this['animationTween']&&this['animationTween']['stop'](),this['animationTween']=this['tween']({
'alpha':0x0
},0.6,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['continueAlphaAnimation']
}),this['animationTween']['start']();

},'continueAlphaAnimation':function(){
this['repositionCarToTheFront'](this),this['animationTween']=this['tween']({
'alpha':0x1
},0.6,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut'],'onComplete':this['alphaAnimationCompleted']
}),this['animationTween']['start']();

},'alphaAnimationCompleted':function(){
this['animationTween']&&this['animationTween']['stop'](),this['animationTween']=null,this['animatingAlpha']=!0x1;

},'isAnimating':function(){
return this['animatingAlpha'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.smoke')['requires']('impact.entity')['defines'](function(){
EntitySmoke=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/game/smoke.png'),'init':function(_0x41444b,_0x59800f,_0x49eb6d){
this['parent'](_0x41444b,_0x59800f,_0x49eb6d),this['initProps'](_0x49eb6d);

},'initProps':function(_0x428810){
this['ctx']=_0x428810['ctxt'],this['zIndex']=ig['game']['entitiesZIndex']['Game'],this['size']={
'x':this['image']['width'],'y':this['image']['height']
},this['z']=_0x428810['z'],this['offsetX']=_0x428810['offset'],this['offsetY']=-0x1fbd0,this['percent']=0x0,this['alpha']=this['scale']=0.5,this['duration']=0.2,this['smokeTimer']=new ig['Timer'](this['duration']),this['maxSpeed']=this['baseMaxSpeed']=_0x428810['maxSpeed'],this['animating']=!0x0,this['paused']=!0x1;

},'reset':function(_0x378831,_0x46a081){
this['z']=_0x378831,this['offsetX']=_0x46a081,this['alpha']=0.5,this['animating']=!0x0,this['smokeTimer']['reset'](),this['paused']=!0x1;

},'movementUpdate':function(){
this['z']+=ig['system']['tick']*this['maxSpeed'];

},'curveUpdate':function(_0x2a2f67,_0x1ad385){
this['roadPosX']-=_0x2a2f67*_0x1ad385*(this['currentSpeed']/this['baseMaxSpeed']);

},'update':function(){
this['parent'](),this['animating']&&(0x0>this['smokeTimer']['delta']()?this['alpha']=0.5*(-this['smokeTimer']['delta']()/this['duration']):(this['alpha']=0x0,this['stop']()));

},'stop':function(){
this['animating']=!0x1,this['callbackReturnSmoke'](this);

},'getCurrentSpeed':function(){

},'getSpeed':function(){
return this['currentSpeed'];

},'accelerationUpdate':function(){
this['currentSpeed']<this['maxSpeed']?(this['currentSpeed']=this['acceleration'](this['currentSpeed'],this['accel'],ig['system']['tick']),this['currentSpeed']=this['limit'](this['currentSpeed'],0x0,this['maxSpeed'])):this['currentSpeed']>this['maxSpeed']&&(this['currentSpeed']=this['acceleration'](this['currentSpeed'],0.5*-this['accel'],ig['system']['tick']));

},'acceleration':function(_0xe4d06f,_0x5312dd,_0x46d931){
return _0xe4d06f+_0x5312dd*_0x46d931;

},'limit':function(_0x1e0d8b,_0x1cd001,_0x524315){
return Math['max'](_0x1cd001,Math['min'](_0x1e0d8b,_0x524315));

},'updateSpriteFrame':function(_0x5ef958){
_0x5ef958=(this['offset']-_0x5ef958)/0.8,0x1<_0x5ef958?_0x5ef958=0x1:-0x1>_0x5ef958&&(_0x5ef958=-0x1),this['currentFrame']=0x0==_0x5ef958?0x5:0x0>_0x5ef958?0x5-Math['floor'](0x4*Math['abs'](_0x5ef958)):0x5+Math['floor'](0x4*Math['abs'](_0x5ef958));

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
},'init':function(_0x29dd7b,_0x4a6f29,_0x46f834){
this['parent'](_0x29dd7b,_0x4a6f29,_0x46f834),this['currentPauseInput']=null,this['callbackHome']=this['callbackHome']['bind'](this),this['callbackRetry']=this['callbackRetry']['bind'](this),this['buttonHome']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonHomeImage'],'clickImage':null,'callback':this['callbackHome'],'zIndex':this['zIndex']+0x2
}),this['buttonHome']['pos']['x']=this['containerPos']['x']+0.75*this['size']['x']-0.5*this['buttonHome']['size']['x'],this['buttonHome']['pos']['y']=this['containerPos']['y']+0.84*this['size']['y']-0.5*this['buttonHome']['size']['y'],this['buttonRetry']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonRetryImage'],'clickImage':null,'callback':this['callbackRetry'],'zIndex':this['zIndex']+0x2
}),this['buttonRetry']['pos']['x']=this['containerPos']['x']+0.25*this['size']['x']-0.5*this['buttonRetry']['size']['x'],this['buttonRetry']['pos']['y']=this['containerPos']['y']+0.84*this['size']['y']-0.5*this['buttonRetry']['size']['y'],this['buttonHome']['enable'](!0x1),this['buttonRetry']['enable'](!0x1),this['transition']=!0x1,this['transitionAlpha']=0x0,this['transitionGrd']=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']),this['transitionGrd']['addColorStop'](0x0,ig['game']['transitionGrid']['gradientColorStop1']),this['transitionGrd']['addColorStop'](0x1,ig['game']['transitionGrid']['gradientColorStop2']);

},'update':function(){
this['transition']&&ig['game']['transitionGrid']['update'](),this['killed']||(this['buttonHome']['offsetY']=this['pos']['y'],this['buttonRetry']['offsetY']=this['pos']['y'],this['buttonHome']['alpha']=this['alpha'],this['buttonRetry']['alpha']=this['alpha']),this['parent']();

},'draw':function(){
this['killed']||(ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['fillStyle']=this['gradient'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['transition']&&(ig['system']['context']['globalAlpha']=this['transitionAlpha'],ig['system']['context']['fillStyle']=this['transitionGrd'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['game']['transitionGrid']['draw'](this['transitionGrd'],this['grid']),ig['system']['context']['globalAlpha']=this['alpha']),this['container']['draw'](this['pos']['x']+this['containerPos']['x'],this['pos']['y']+this['containerPos']['y']),this['drawText'](),ig['system']['context']['globalAlpha']=0x1);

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

}),ig['baked']=!0x0,ig['module']('game.entities.game.speedup-lines')['requires']('impact.entity')['defines'](function(){
EntitySpeedupLines=ig['Entity']['extend']({
'init':function(_0x1c255b,_0x528a23,_0x1a272c){
this['parent'](_0x1c255b,_0x528a23,_0x1a272c),this['initProps']();

},'initProps':function(){
this['enabled']=!0x0,this['paused']=!0x1,this['alpha']=0x1,this['cw']=ig['system']['width'],this['ch']=ig['system']['height'],this['numberOfLines']=0x1e,this['minLife']=0x1f4,this['maxLife']=0x384,this['minSpeed']=0x2,this['maxSpeed']=0x4,this['minAlpha']=0.25,this['maxAlpha']=0x1,this['minSize']=0x14,this['maxSize']=0x28,this['minInRad']=0xc8,this['maxInRad']=0x190,this['fillColor']='rgb(255,\x20255,\x20255)',this['lines']=[];
for(var _0x93bd8f=0x0;
_0x93bd8f<this['numberOfLines'];
_0x93bd8f++){
var _0x36102b=this['createLineObject']();
_0x36102b['xx']=Math['cos'](_0x36102b['angle']),_0x36102b['xy']=Math['sin'](_0x36102b['angle']),this['lines']['push'](_0x36102b);

}this['midPoint']={
'x':0.5*this['cw'],'y':0.5*this['ch']
};

},'update':function(){
this['parent']();
for(var _0x3d4dc9=0x0;
_0x3d4dc9<this['lines']['length'];
_0x3d4dc9++)this['updateLine'](this['lines'][_0x3d4dc9]),0.1>this['lines'][_0x3d4dc9]['alpha']&&this['resetLine'](this['lines'][_0x3d4dc9]);

},'draw':function(){
this['parent']();
if(this['enabled']){
var _0x47250a=ig['system']['context'];
_0x47250a['fillStyle']=this['fillColor'];
for(var _0x2cdbcb=0x0;
_0x2cdbcb<this['lines']['length'];
_0x2cdbcb++)this['drawLine'](_0x47250a,this['lines'][_0x2cdbcb]);
_0x47250a['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),_0x47250a['globalAlpha']=0x1;

}
},'updateLine':function(_0x4e987e){
this['paused']||(_0x4e987e['curLife']-=_0x4e987e['speed'],_0x4e987e['inRadius']+=0x4*_0x4e987e['speed'],_0x4e987e['alpha']*=_0x4e987e['curLife']/_0x4e987e['life'],_0x4e987e['size']*=_0x4e987e['curLife']/_0x4e987e['life']);

},'drawLine':function(_0x75ce14,_0x4ab22c){
_0x75ce14['setTransform'](_0x4ab22c['xx'],_0x4ab22c['xy'],-_0x4ab22c['xy'],_0x4ab22c['xx'],this['midPoint']['x'],this['midPoint']['y']),_0x75ce14['beginPath'](),_0x75ce14['moveTo'](0x0,_0x4ab22c['inRadius']),_0x75ce14['lineTo'](_0x4ab22c['size'],_0x4ab22c['outRadius']),_0x75ce14['lineTo'](-_0x4ab22c['size'],_0x4ab22c['outRadius']),_0x75ce14['globalAlpha']=_0x4ab22c['alpha']*this['alpha'],_0x75ce14['fill']();

},'rand':function(_0x5e2755,_0xb9974e){
return _0x5e2755+Math['random']()*(_0xb9974e-_0x5e2755);

},'createLineObject':function(){
var _0x4c7c79=this['rand'](this['minLife'],this['maxLife']);
return{
'speed':this['rand'](this['minSpeed'],this['maxSpeed']),'life':_0x4c7c79,'curLife':_0x4c7c79,'alpha':this['rand'](this['minAlpha'],this['maxAlpha']),'angle':Math['PI']*this['rand'](0x0,0x2),'size':this['rand'](this['minSize'],this['maxSize']),'inRadius':this['rand'](this['minInRad'],this['maxInRad']),'outRadius':this['cw']
};

},'resetLine':function(_0x42a016){
var _0x137661=this['rand'](this['minLife'],this['maxLife']);
_0x42a016['speed']=this['rand'](this['minSpeed'],this['maxSpeed']),_0x42a016['life']=_0x137661,_0x42a016['curLife']=_0x137661,_0x42a016['alpha']=this['rand'](this['minAlpha'],this['maxAlpha']),_0x42a016['angle']=Math['PI']*this['rand'](0x0,0x2),_0x42a016['size']=this['rand'](this['minSize'],this['maxSize']),_0x42a016['inRadius']=this['rand'](this['minInRad'],this['maxInRad']),_0x42a016['outRadius']=this['cw'],_0x42a016['xx']=Math['cos'](_0x42a016['angle']),_0x42a016['xy']=Math['sin'](_0x42a016['angle']);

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

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.interactive-box')['requires']('impact.entity')['defines'](function(){
EntityInteractiveBox=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'layer':0x0,'enabled':!0x0,'scale':{
'x':0x1,'y':0x1
},'alpha':0x1,'init':function(_0x3b22b0,_0x5802fa,_0x53ee7f){
this['parent'](_0x3b22b0,_0x5802fa,_0x53ee7f),_0x53ee7f['callbackPressed']&&(this['callbackPressed']=_0x53ee7f['callbackPressed']),this['size']=_0x53ee7f['size'];

},'setIgnorePause':function(_0x3d8347){
this['ignorePause']=_0x3d8347;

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
'image':new ig['Image']('media/graphics/ui/game/ctrl-asset.png'),'init':function(_0x3eb352,_0x5a3107,_0x4897e5){
this['parent'](_0x3eb352,_0x5a3107,_0x4897e5),this['callbackRemoveTutorial']=_0x4897e5['callbackRemoveTutorial'],this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['scale']=0.5,this['alpha']=0x1,this['rotation']=0.02*-Math['PI'],this['size']={
'x':this['image']['width'],'y':this['image']['height']
},this['halfSize']={
'x':0.5*this['image']['width']|0x0,'y':0.5*this['image']['height']|0x0
};

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
if(!(ig['ua']['mobile']||0x0==this['alpha'])){
var _0x196ec5=Math['cos'](this['rotation'])*this['scale'],_0x2294f9=Math['sin'](this['rotation'])*this['scale'];
ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['setTransform'](_0x196ec5,_0x2294f9,-_0x2294f9,_0x196ec5,this['pos']['x']+this['halfSize']['x']|0x0,this['pos']['y']+this['halfSize']['y']|0x0),this['image']['draw'](-this['halfSize']['x'],-this['halfSize']['y']),ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),ig['system']['context']['globalAlpha']=0x1;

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
'init':function(_0x337094,_0x215287,_0x2eab34){
this['parent'](_0x337094,_0x215287,_0x2eab34),this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['scale']=0.5,this['alpha']=0x0,this['callbackReadySetGoAnimationCompleted']=_0x2eab34['callbackReadySetGoAnimationCompleted'],this['initProps']();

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
ig['soundHandler']['sfxPlayer']['play']('rev2'),this['textFormatShadow']['text']=_STRINGS['Game']['Set'],this['textFormat']['text']=_STRINGS['Game']['Set'],this['animationTween']=this['tween']({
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
this['textFormat']['text']=_STRINGS['Game']['Go'],this['textFormatShadow']['text']=_STRINGS['Game']['Go'],ig['soundHandler']['sfxPlayer']['play']('rev3'),this['animationTween']=this['tween']({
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
this['textFormatShadow']={
'align':'center','font':'140px\x20infinite-justice','fillStyle':'#ffffff','text':_STRINGS['Game']['Ready'],'x':0x0,'y':0x3c,'lineWidth':0x14,'strokeStyle':'#011B3B','strokeOffset':{
'x':0x0,'y':0x0
}
},this['textFormat']={
'align':'center','font':'140px\x20infinite-justice','fillStyle':'#053AEC','text':_STRINGS['Game']['Ready'],'x':0x0,'y':0x3c,'lineWidth':0x10,'strokeStyle':'#ffffff','strokeOffset':{
'x':0x0,'y':0x0
}
};

},'update':function(){
this['parent']();

},'draw':function(){
this['parent'](),0x0!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['setTransform'](this['scale'],0x0,0x0,this['scale'],this['pos']['x']+this['textFormat']['x']|0x0,this['pos']['y']+this['textFormat']['y']|0x0),this['drawText'](this['textFormatShadow']),this['drawText'](this['textFormat']),ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),ig['system']['context']['globalAlpha']=0x1);

},'drawText':function(_0x5ebae8){
ig['system']['context']['textAlign']=_0x5ebae8['align'],ig['system']['context']['font']=_0x5ebae8['font'],ig['system']['context']['fillStyle']=_0x5ebae8['fillStyle'],ig['system']['context']['lineWidth']=_0x5ebae8['lineWidth'],ig['system']['context']['strokeStyle']=_0x5ebae8['strokeStyle'],ig['system']['context']['strokeText'](_0x5ebae8['text'],_0x5ebae8['strokeOffset']['y']|0x0,_0x5ebae8['strokeOffset']['y']|0x0),ig['system']['context']['fillText'](_0x5ebae8['text'],0x0,0x0);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.fuel-indicator')['requires']('impact.entity')['defines'](function(){
EntityFuelIndicator=ig['Entity']['extend']({
'fuelBar':new ig['Image']('media/graphics/ui/game/fuel-bar.png'),'fuelFill':new ig['Image']('media/graphics/ui/game/fuel-fill.png'),'init':function(_0x1eaee8,_0x1b5c93,_0x55b386){
this['parent'](_0x1eaee8,_0x1b5c93,_0x55b386),this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['alpha']=this['scale']=0x1,this['size']['x']=this['fuelBar']['width'],this['size']['y']=this['fuelBar']['height'],this['animPercent']=this['percent']=0x1,this['animSpeed']=0.3;

},'update':function(){
this['parent'](),this['percent']<this['animPercent']?(this['animPercent']-=this['animSpeed']*ig['system']['tick'],this['percent']>this['animPercent']&&(this['animPercent']=this['percent'])):this['percent']>this['animPercent']&&(this['animPercent']+=this['animSpeed']*ig['system']['tick'],this['percent']<this['animPercent']&&(this['animPercent']=this['percent']));

},'draw':function(){
this['parent'](),ig['system']['context']['save'](),ig['system']['context']['globalAlpha']=this['alpha'],this['fuelBar']['draw'](this['pos']['x'],this['pos']['y']),ig['system']['context']['rect'](this['pos']['x']+0x49,this['pos']['y']+0x17,0x114*this['animPercent'],0x1f),ig['system']['context']['clip'](),this['fuelFill']['draw'](this['pos']['x'],this['pos']['y']),ig['system']['context']['restore']();

},'updatePercent':function(_0x2b8b3b){
this['percent']=_0x2b8b3b;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.game-over')['requires']('impact.entity','game.entities.buttons.button-generic')['defines'](function(){
EntityGameOver=ig['Entity']['extend']({
'container':new ig['Image']('media/graphics/ui/common/popup.png'),'buttonResumeImage':new ig['Image']('media/graphics/ui/common/btn-retry.png'),'buttonHomeImage':new ig['Image']('media/graphics/ui/common/btn-home.png'),'grid':new ig['Image']('media/graphics/ui/common/grid.png'),'GameOverInputs':{
'RETRY':0x0,'HOME':0x1
},'init':function(_0x433cf7,_0x43573d,_0x5555dc){
this['parent'](_0x433cf7,_0x43573d,_0x5555dc),this['score']=_0x5555dc['score'],this['callbackRetry']=this['callbackRetry']['bind'](this),this['callbackHome']=this['callbackHome']['bind'](this),this['animateInCompleted']=this['animateInCompleted']['bind'](this),this['animateOutCompleted']=this['animateOutCompleted']['bind'](this),this['highScore']=ig['game']['load']('highScore');
if(null==this['highScore']||this['highScore']<this['score'])this['highScore']=this['score'],ig['game']['save']('highScore',this['highScore']);
this['currentGameOverInput']=null,this['zIndex']=ig['game']['entitiesZIndex']['Popup']+0xa,this['size']={
'x':this['container']['width'],'y':this['container']['height']
},this['containerPos']={
'x':0.5*ig['system']['width']-0.5*this['size']['x'],'y':0.5*ig['system']['height']-0.5*this['size']['y']
},this['alpha']=0x0,this['transition']=this['killed']=!0x1,this['transitionAlpha']=0x0,this['transitionGrd']=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']),this['transitionGrd']['addColorStop'](0x0,ig['game']['transitionGrid']['gradientColorStop1']),this['transitionGrd']['addColorStop'](0x1,ig['game']['transitionGrid']['gradientColorStop2']),this['textFormat']={
'align':'center','font':'56px\x20archivo-black','fillStyle':'#011B3B','text':_STRINGS['Results']['GameOver'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.2*this['size']['y']
},this['scoreTextFormat']={
'align':'center','font':'34px\x20archivo-black','fillStyle':'#ffffff','text':_STRINGS['Results']['Score'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.34*this['size']['y']
},this['scoreValTextFormat']={
'align':'center','font':'58px\x20archivo-black','fillStyle':'#011B3B','text':this['score'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.47*this['size']['y']
},this['bestTextFormat']={
'align':'center','font':'34px\x20archivo-black','fillStyle':'#ffffff','text':_STRINGS['Results']['Best'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.58*this['size']['y']
},this['bestValTextFormat']={
'align':'center','font':'44px\x20archivo-black','fillStyle':'#011B3B','text':this['highScore'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.68*this['size']['y']
},this['gradient']=ig['system']['context']['createRadialGradient'](0.5*ig['system']['width'],0.5*ig['system']['height'],0.3*ig['system']['height'],0.5*ig['system']['width'],0.5*ig['system']['height'],ig['system']['height']),this['gradient']['addColorStop'](0x0,'rgba(0,\x200,\x200,\x200)'),this['gradient']['addColorStop'](0x1,'rgba(0,\x200,\x200,\x200.8)'),this['buttonRetry']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonResumeImage'],'clickImage':null,'callback':this['callbackRetry'],'zIndex':this['zIndex']+0x2
}),this['buttonRetry']['pos']['x']=this['containerPos']['x']+0.3*this['size']['x']-0.5*this['buttonRetry']['size']['x'],this['buttonRetry']['pos']['y']=this['containerPos']['y']+0.84*this['size']['y']-0.5*this['buttonRetry']['size']['y'],this['buttonHome']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonHomeImage'],'clickImage':null,'callback':this['callbackHome'],'zIndex':this['zIndex']+0x2
}),this['buttonHome']['pos']['x']=this['containerPos']['x']+0.7*this['size']['x']-0.5*this['buttonHome']['size']['x'],this['buttonHome']['pos']['y']=this['containerPos']['y']+0.84*this['size']['y']-0.5*this['buttonHome']['size']['y'],this['buttonRetry']['enable'](!0x1),this['buttonHome']['enable'](!0x1),ig['game']['sortEntitiesDeferred'](),this['animateIn']();

},'draw':function(){
this['killed']||(ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['fillStyle']=this['gradient'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['container']['draw'](this['pos']['x']+this['containerPos']['x'],this['pos']['y']+this['containerPos']['y']),this['drawText'](this['textFormat']),this['drawText'](this['scoreTextFormat']),this['drawText'](this['bestTextFormat']),this['drawText'](this['scoreValTextFormat']),this['drawText'](this['bestValTextFormat']),this['transition']&&(ig['system']['context']['globalAlpha']=this['transitionAlpha'],ig['system']['context']['fillStyle']=this['transitionGrd'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['game']['transitionGrid']['draw'](this['transitionGrd'],this['grid']),ig['system']['context']['globalAlpha']=this['alpha']),ig['system']['context']['globalAlpha']=0x1);

},'update':function(){
this['parent'](),this['killed']||(this['transition']&&ig['game']['transitionGrid']['update'](),this['buttonRetry']['offsetY']=this['pos']['y'],this['buttonRetry']['alpha']=this['alpha'],this['buttonHome']['offsetY']=this['pos']['y'],this['buttonHome']['alpha']=this['alpha']);

},'drawText':function(_0x23a589){
ig['system']['context']['save'](),ig['system']['context']['translate'](this['pos']['x']+_0x23a589['x'],this['pos']['y']+_0x23a589['y']),ig['system']['context']['textAlign']=_0x23a589['align'],ig['system']['context']['font']=_0x23a589['font'],ig['system']['context']['fillStyle']=_0x23a589['fillStyle'],ig['system']['context']['fillText'](_0x23a589['text'],0x0,0x0),ig['system']['context']['restore']();

},'callbackOkay':function(){
this['disableButtons'](),this['animateOut']();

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
this['buttonRetry']['enable'](!0x0),this['buttonHome']['enable'](!0x0);

},'disableButtons':function(){
this['buttonRetry']['enable'](!0x1),this['buttonHome']['enable'](!0x1);

},'animateOut':function(){
ig['soundHandler']['sfxPlayer']['play']('popupSwing'),this['tween']({
'pos':{
'x':0x0,'y':0x64
},'alpha':0x0
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateOutCompleted']
})['start']();

},'animateOutCompleted':function(){
this['currentGameOverInput']==this['GameOverInputs']['RETRY']?ig['game']['director']['reloadLevel']():ig['game']['director']['jumpTo'](LevelTitle);

},'kill':function(){
this['killed']=!0x0,this['buttonRetry']['kill'](),this['buttonRetry']=null,this['buttonHome']['kill'](),this['animateOutCompleted']=this['animateInCompleted']=this['callbackOkay']=this['callback']=this['textFormat']=this['containerPos']=this['size']=this['buttonHome']=null,this['parent']();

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

},'callbackRetry':function(){
this['currentGameOverInput']=this['GameOverInputs']['RETRY'],this['disableButtons'](),this['animateTransition']();

},'callbackHome':function(){
this['currentGameOverInput']=this['GameOverInputs']['HOME'],this['disableButtons'](),this['animateOut']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.fuel')['requires']('impact.entity')['defines'](function(){
EntityFuel=ig['Entity']['extend']({
'fuelImage':new ig['Image']('media/graphics/game/fuel.png'),'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['B'],'p':{

},'init':function(_0x2c05ce,_0x28351c,_0x155dfd){
this['parent'](_0x2c05ce,_0x28351c,_0x155dfd),this['initProps'](_0x155dfd),this['speedUpTimer']=new ig['Timer'](this['speedUpLimit']);

},'initProps':function(_0x24d098){
this['ctx']=_0x24d098['ctxt'],this['collected']=!0x1,this['currentSpriteFrame']=this['fuelImage'],this['zIndex']=ig['game']['entitiesZIndex']['Game'],this['size']={
'x':0x104,'y':0xf4
},this['frameSize']={
'x':0x104,'y':0xf4
},this['spriteColumnCount']=0x6,this['animFrame']=this['currentFrame']=0x0,this['animSpeed']=0xa,this['maxFrame']=0xc,this['currentSegment']=null,this['baseLength']=0x64,this['baseWidth']=0x1e,this['length']=this['baseLength'],this['width']=this['baseWidth'],this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['size']={
'x':this['width'],'y':this['length']
},this['z']=_0x24d098['z'],this['percent']=0.5,this['scale']=0.4,this['scaleSize']={
'x':this['frameSize']['x']*this['scale'],'y':this['frameSize']['y']*this['scale']
},this['paused']=!0x1;

},'updateCollisionBox':function(_0xaf8408){
this['length']=this['baseLength']*_0xaf8408,this['width']=this['baseWidth']*_0xaf8408,this['halfLength']=0.5*this['length'],this['halfWidth']=0.5*this['width'],this['size']={
'x':this['width'],'y':this['length']
};

},'pause':function(){
this['paused']=!0x0;

},'resume':function(){
this['paused']=!0x1;

},'updateHitbox':function(_0x2d62bb){
this['pos']['x']=this['x']-this['halfWidth'],this['pos']['y']=this['z']%_0x2d62bb;

},'update':function(){
this['parent'](),!this['collected']&&!this['paused']&&(this['animFrame']+=this['animSpeed']*ig['system']['tick'],this['animFrame']>=this['maxFrame']&&(this['animFrame']-=this['maxFrame']),this['currentFrame']=Math['floor'](this['animFrame']));

},'getSegment':function(){
return this['currentSegment'];

},'setSegment':function(_0x19167c){
this['currentSegment']=_0x19167c,this['currentSegment']['fuels']['push'](this);

},'updateSegment':function(_0x16dc3f){
this['currentSegment']['cars']['splice'](this['currentSegment']['cars']['indexOf'](this),0x1),this['currentSegment']=_0x16dc3f,this['currentSegment']['cars']['push'](this);

},'getSegmentIndex':function(){
return this['currentSegment']['index'];

},'collect':function(){
this['collected']=!0x0,ig['soundHandler']['sfxPlayer']['play']('fuel'),this['currentSegment']['fuels']['splice'](this['currentSegment']['fuels']['indexOf'](this),0x1),this['callbackFuelCollected'](this);

},'isCollected':function(){
return this['collected'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.distance-indicator')['requires']('impact.entity')['defines'](function(){
EntityDistanceIndicator=ig['Entity']['extend']({
'init':function(_0x44ebf6,_0xcc275c,_0x304600){
this['parent'](_0x44ebf6,_0xcc275c,_0x304600),this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['alpha']=this['scale']=0x1,this['currentDistance']=0x0,this['initProps'](_0x304600['initialCharRank']);

},'initProps':function(){
this['textFormat']={
'align':'center','font':'36px\x20archivo-black','fillStyle':'#0E1323','text':_STRINGS['Game']['Meters']['replace']('%i',this['currentDistance']),'x':0x0,'y':0x0,'lineWidth':0x3,'strokeStyle':'#ffffff','strokeOffset':{
'x':0x0,'y':0x0
}
};

},'update':function(){
this['parent']();

},'draw':function(){
this['parent'](),this['drawText'](this['textFormat']);

},'drawText':function(_0x4cb14b){
ig['system']['context']['setTransform'](this['scale'],0x0,0x0,this['scale'],this['pos']['x']+this['offset']['x']+_0x4cb14b['x']|0x0,this['pos']['y']+this['offset']['y']+_0x4cb14b['y']|0x0),ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['textAlign']=_0x4cb14b['align'],ig['system']['context']['font']=_0x4cb14b['font'],ig['system']['context']['fillStyle']=_0x4cb14b['fillStyle'],ig['system']['context']['lineWidth']=_0x4cb14b['lineWidth'],ig['system']['context']['strokeStyle']=_0x4cb14b['strokeStyle'],ig['system']['context']['strokeText'](_0x4cb14b['text'],_0x4cb14b['x']+_0x4cb14b['strokeOffset']['y']|0x0,_0x4cb14b['y']+_0x4cb14b['strokeOffset']['y']|0x0),ig['system']['context']['fillText'](_0x4cb14b['text'],0x0,0x0),ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),ig['system']['context']['globalAlpha']=0x1;

},'updateDistance':function(_0x5d8239){
_0x5d8239!=this['currentDistance']&&(this['currentDistance']=_0x5d8239,this['textFormat']['text']=_STRINGS['Game']['Meters']['replace']('%i',this['currentDistance']),0x0==this['currentDistance']%0x64&&(this['scale']=1.2,this['animationTween']=this['tween']({
'scale':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut']
}),this['animationTween']['start']()));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.rv-prompt')['requires']('impact.entity','game.entities.buttons.button-generic')['defines'](function(){
EntityRVPrompt=ig['Entity']['extend']({
'container':new ig['Image']('media/graphics/ui/common/popup-mini.png'),'buttonImage':new ig['Image']('media/graphics/ui/common/btn-settings.png'),'grid':new ig['Image']('media/graphics/ui/common/grid.png'),'rvIcon':new ig['Image']('media/graphics/ui/common/rv-icon.png'),'GameOverInputs':{
'YES':0x0,'NO':0x1
},'init':function(_0x302527,_0x1e7b44,_0x5bffae){
this['parent'](_0x302527,_0x1e7b44,_0x5bffae),this['callbackRVPrompt']=_0x5bffae['callbackRVPrompt'],this['callbackYes']=this['callbackYes']['bind'](this),this['callbackNo']=this['callbackNo']['bind'](this),this['animateInCompleted']=this['animateInCompleted']['bind'](this),this['animateOutCompleted']=this['animateOutCompleted']['bind'](this),this['currentGameOverInput']=null,this['zIndex']=ig['game']['entitiesZIndex']['Popup']+0xa,this['size']={
'x':this['container']['width'],'y':this['container']['height']
},this['containerPos']={
'x':0.5*ig['system']['width']-0.5*this['size']['x'],'y':0.5*ig['system']['height']-0.5*this['size']['y']
},this['alpha']=0x0,this['transition']=this['killed']=!0x1,this['transitionAlpha']=0x0,this['transitionGrd']=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']),this['transitionGrd']['addColorStop'](0x0,ig['game']['transitionGrid']['gradientColorStop1']),this['transitionGrd']['addColorStop'](0x1,ig['game']['transitionGrid']['gradientColorStop2']),this['textFormat']={
'align':'center','font':'56px\x20archivo-black','fillStyle':'#011B3B','text':_STRINGS['RewardedVideo']['MoreFuel'],'x':this['containerPos']['x']+0.5*this['size']['x'],'y':this['containerPos']['y']+0.26*this['size']['y']
},this['gradient']=ig['system']['context']['createRadialGradient'](0.5*ig['system']['width'],0.5*ig['system']['height'],0.3*ig['system']['height'],0.5*ig['system']['width'],0.5*ig['system']['height'],ig['system']['height']),this['gradient']['addColorStop'](0x0,'rgba(0,\x200,\x200,\x200)'),this['gradient']['addColorStop'](0x1,'rgba(0,\x200,\x200,\x200.8)'),this['buttonYes']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonImage'],'clickImage':null,'callback':this['callbackYes'],'zIndex':this['zIndex']+0x2
}),this['buttonYes']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonYes']['size']['x'],this['buttonYes']['pos']['y']=this['containerPos']['y']+0.46*this['size']['y']-0.5*this['buttonYes']['size']['y'],this['buttonYes']['addText']({
'text':_STRINGS['RewardedVideo']['Yes']
}),this['buttonYes']['addIcon'](this['rvIcon'],-0x14,0xc),this['buttonNo']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonImage'],'clickImage':null,'callback':this['callbackNo'],'zIndex':this['zIndex']+0x2
}),this['buttonNo']['pos']['x']=this['containerPos']['x']+0.5*this['size']['x']-0.5*this['buttonNo']['size']['x'],this['buttonNo']['pos']['y']=this['containerPos']['y']+0.76*this['size']['y']-0.5*this['buttonNo']['size']['y'],this['buttonNo']['addText']({
'text':_STRINGS['RewardedVideo']['No']
}),this['buttonYes']['enable'](!0x1),this['buttonNo']['enable'](!0x1),ig['game']['sortEntitiesDeferred'](),this['animateIn']();

},'draw':function(){
this['killed']||(ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['fillStyle']=this['gradient'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['container']['draw'](this['pos']['x']+this['containerPos']['x'],this['pos']['y']+this['containerPos']['y']),this['drawText'](this['textFormat']),this['transition']&&(ig['system']['context']['globalAlpha']=this['transitionAlpha'],ig['system']['context']['fillStyle']=this['transitionGrd'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['game']['transitionGrid']['draw'](this['transitionGrd'],this['grid']),ig['system']['context']['globalAlpha']=this['alpha']),ig['system']['context']['globalAlpha']=0x1);

},'update':function(){
this['parent'](),this['killed']||(this['transition']&&ig['game']['transitionGrid']['update'](),this['buttonYes']['offsetY']=this['pos']['y'],this['buttonYes']['alpha']=this['alpha'],this['buttonNo']['offsetY']=this['pos']['y'],this['buttonNo']['alpha']=this['alpha']);

},'drawText':function(_0x3cc5a8){
ig['system']['context']['save'](),ig['system']['context']['translate'](this['pos']['x']+_0x3cc5a8['x'],this['pos']['y']+_0x3cc5a8['y']),ig['system']['context']['textAlign']=_0x3cc5a8['align'],ig['system']['context']['font']=_0x3cc5a8['font'],ig['system']['context']['fillStyle']=_0x3cc5a8['fillStyle'],ig['system']['context']['fillText'](_0x3cc5a8['text'],0x0,0x0),ig['system']['context']['restore']();

},'callbackOkay':function(){
this['disableButtons'](),this['animateOut']();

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
this['buttonYes']['enable'](!0x0),this['buttonNo']['enable'](!0x0);

},'disableButtons':function(){
this['buttonYes']['enable'](!0x1),this['buttonNo']['enable'](!0x1);

},'animateOut':function(){
ig['soundHandler']['sfxPlayer']['play']('popupSwing'),this['tween']({
'pos':{
'x':0x0,'y':0x64
},'alpha':0x0
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateOutCompleted']
})['start']();

},'animateOutCompleted':function(){
this['callbackRVPrompt'](this['currentGameOverInput']==this['GameOverInputs']['YES']);

},'kill':function(){
this['killed']=!0x0,this['buttonYes']['kill'](),this['buttonYes']=null,this['buttonNo']['kill'](),this['animateOutCompleted']=this['animateInCompleted']=this['callbackOkay']=this['callback']=this['textFormat']=this['containerPos']=this['size']=this['buttonNo']=null,this['parent']();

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

},'callbackYes':function(){
this['currentGameOverInput']=this['GameOverInputs']['YES'],this['disableButtons'](),this['animateOut']();

},'callbackNo':function(){
this['currentGameOverInput']=this['GameOverInputs']['NO'],this['disableButtons'](),this['animateOut']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.rv-message')['requires']('impact.entity','game.entities.buttons.button-generic')['defines'](function(){
EntityRVMessage=ig['Entity']['extend']({
'init':function(_0x583700,_0x2b504c,_0x5c0f32){
this['parent'](_0x583700,_0x2b504c,_0x5c0f32),this['zIndex']=ig['game']['entitiesZIndex']['RVMessage'],this['callbackRVMessage']=_0x5c0f32['callbackRVMessage'],this['animateInCompleted']=this['animateInCompleted']['bind'](this),this['animateOutCompleted']=this['animateOutCompleted']['bind'](this),this['successful']=_0x5c0f32['successful'],this['animateOutDelay']=0x2,this['textFormat']={
'align':'center','font':'36px\x20archivo-black','fillStyle':'#053AEC','text':this['successful']?_STRINGS['RewardedVideo']['Successful']:_STRINGS['RewardedVideo']['NotAvailable'],'x':0.5*ig['system']['width'],'y':0.5*ig['system']['height'],'lineWidth':0x3,'strokeStyle':'#ffffff','strokeOffset':{
'x':0x0,'y':0x0
}
},this['alpha']=0x0,ig['game']['sortEntitiesDeferred'](),this['animateIn']();

},'draw':function(){
this['killed']||(ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['fillStyle']='rgba(0,\x200,\x200,\x200.2)',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['drawText'](this['textFormat']),ig['system']['context']['globalAlpha']=0x1);

},'update':function(){
this['parent']();

},'drawText':function(_0x555284){
ig['system']['context']['save'](),ig['system']['context']['translate'](this['pos']['x']+_0x555284['x'],this['pos']['y']+_0x555284['y']),ig['system']['context']['textAlign']=_0x555284['align'],ig['system']['context']['font']=_0x555284['font'],ig['system']['context']['fillStyle']=_0x555284['fillStyle'],ig['system']['context']['lineWidth']=_0x555284['lineWidth'],ig['system']['context']['strokeStyle']=_0x555284['strokeStyle'],ig['system']['context']['strokeText'](_0x555284['text'],_0x555284['strokeOffset']['y']|0x0,_0x555284['strokeOffset']['y']|0x0),ig['system']['context']['fillText'](_0x555284['text'],0x0,0x0),ig['system']['context']['restore']();

},'callbackOkay':function(){
this['disableButtons'](),this['animateOut']();

},'animateIn':function(){
this['tween']({
'alpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateInCompleted']
})['start']();

},'animateInCompleted':function(){
this['animateOut']();

},'animateOut':function(){
this['tween']({
'alpha':0x0
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onComplete':this['animateOutCompleted'],'delay':this['animateOutDelay']
})['start']();

},'animateOutCompleted':function(){
this['callbackRVMessage'](this['successful']);

},'kill':function(){
this['killed']=!0x0,this['animateOutCompleted']=this['animateInCompleted']=this['callbackOkay']=this['callback']=this['textFormat']=this['size']=null,this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.game.low-fuel-indicator')['requires']('impact.entity')['defines'](function(){
EntityLowFuelIndicator=ig['Entity']['extend']({
'init':function(_0x2b733e,_0x53e36a,_0x553b73){
this['parent'](_0x2b733e,_0x53e36a,_0x553b73),this['zIndex']=ig['game']['entitiesZIndex']['UI'],this['scale']=0x1,this['alpha']=0x0,this['startBlinkAnim']=this['startBlinkAnim']['bind'](this),this['continueBlinkAnim1']=this['continueBlinkAnim1']['bind'](this),this['continueBlinkAnim2']=this['continueBlinkAnim2']['bind'](this),this['textFormat']={
'align':'center','font':'22px\x20archivo-black','fillStyle':'#ffffff','text':_STRINGS['Game']['LowFuel'],'x':0x0,'y':0x0,'lineWidth':0x3,'strokeStyle':'#0E1323','strokeOffset':{
'x':0x0,'y':0x0
}
},this['blinkAnimationEnabled']=!0x1;

},'update':function(){
this['parent']();

},'draw':function(){
this['parent'](),this['drawText'](this['textFormat']);

},'drawText':function(_0x295166){
ig['system']['context']['setTransform'](this['scale'],0x0,0x0,this['scale'],this['pos']['x']+this['offset']['x']+_0x295166['x']|0x0,this['pos']['y']+this['offset']['y']+_0x295166['y']|0x0),ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['textAlign']=_0x295166['align'],ig['system']['context']['font']=_0x295166['font'],ig['system']['context']['fillStyle']=_0x295166['fillStyle'],ig['system']['context']['lineWidth']=_0x295166['lineWidth'],ig['system']['context']['strokeStyle']=_0x295166['strokeStyle'],ig['system']['context']['strokeText'](_0x295166['text'],_0x295166['x']+_0x295166['strokeOffset']['y']|0x0,_0x295166['y']+_0x295166['strokeOffset']['y']|0x0),ig['system']['context']['fillText'](_0x295166['text'],0x0,0x0),ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),ig['system']['context']['globalAlpha']=0x1;

},'isAnimating':function(){
return this['blinkAnimationEnabled'];

},'startBlinkAnim':function(){
this['blinkAnimationEnabled']=!0x0,this['textFormat']['text']=_STRINGS['Game']['LowFuel'],this['alpha']=0x0,this['continueBlinkAnim1']();

},'continueBlinkAnim1':function(){
this['alphaTweenAnim']=this['tween']({
'alpha':0x1
},0.3,{
'onComplete':this['continueBlinkAnim2']
}),this['alphaTweenAnim']['start']();

},'continueBlinkAnim2':function(){
this['alphaTweenAnim']=this['tween']({
'alpha':0x0
},0.3,{
'onComplete':this['continueBlinkAnim1'],'delay':0.6
}),this['alphaTweenAnim']['start']();

},'stopBlinkAnim':function(){
this['blinkAnimationEnabled']=!0x1,this['alphaTweenAnim']&&this['alphaTweenAnim']['stop'](),0x0!=this['alpha']&&(this['alphaTweenAnim']=this['tween']({
'alpha':0x0
},0.3,{

}),this['alphaTweenAnim']['start']());

},'showEmptyFuel':function(){
this['blinkAnimationEnabled']=!0x1,this['alphaTweenAnim']&&this['alphaTweenAnim']['stop'](),this['alphaTweenAnim']=null,this['textFormat']['text']=_STRINGS['Game']['FuelEmpty'],this['alpha']=0x1;

},'pause':function(){
this['alphaTweenAnim']&&this['alphaTweenAnim']['pause']();

},'resume':function(){
this['alphaTweenAnim']&&this['alphaTweenAnim']['resume']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.game-controller')['requires']('impact.entity','game.entities.game.road','game.entities.game.character','game.entities.game.lens-flare','game.entities.game.map','game.entities.game.enemy','game.entities.game.smoke','game.entities.buttons.button-generic','game.entities.popups.pause','game.entities.game.speedup-lines','game.entities.buttons.interactive-box','game.entities.game.tutorial','game.entities.game.ready-set-go-indicator','game.entities.game.fuel-indicator','game.entities.popups.game-over','game.entities.game.fuel','game.entities.game.distance-indicator','game.entities.popups.rv-prompt','game.entities.popups.rv-message','game.entities.game.low-fuel-indicator')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'buttonPauseImage':new ig['Image']('media/graphics/ui/common/btn-pause.png'),'grid':new ig['Image']('media/graphics/ui/common/grid.png'),'GameState':{
'PAUSE':0x0,'PLAYING':0x1,'RACEENDED':0x2
},'init':function(_0xeb2415,_0x2ffc60,_0xd699ec){
this['parent'](_0xeb2415,_0x2ffc60,_0xd699ec),ig['game']['gameController']=this,this['bindFunctions'](),this['initProps'](),this['initGameCanvas'](),this['initEntities'](),this['gameTimer']=new ig['Timer'](0x0);

},'initProps':function(){
ig['game']['gameEnded']=!0x1,ig['game']['rewardPrompted']=!0x1,this['zIndex']=ig['game']['entitiesZIndex']['Controller'],this['currentState']=this['GameState']['PLAYING'],this['numberOfLaps']=0x1,this['rotation']=0x0,this['overlayAlpha']=0x1,this['shaking']=!0x1,this['shakeDuration']=0.6,this['shakeCount']=0xe,this['shakeIntensity']=this['currentShakeTweenVal']=0x0,this['minShakeIntensityLimit']=0x2,this['currentShakeIntensitylimit']=this['maxShakeIntensityLimit']=0x8,this['zoomAnimEnabled']=!0x1,this['additionalRoadWidth']=0x0,this['gameSpeedMultiplier']=0x1,this['fakeFinishTimeBase']=0x32,this['fakeFinishTimeRange']=0x28a,this['stretchLength']=0x32,this['canvasRotationPoint']={
'x':ig['system']['halfWidth'],'y':0x2bc
},this['enemyCarStartingZ']=0x1770,this['enemyCarZIncrement']=0x1388,this['enemyCarDistanceAllowanceToRespawn']=0x61a8,this['fuels']=[],this['leftCanvasStretchData']={
'x':-this['canvasRotationPoint']['x']-this['stretchLength']+0x1,'y':-this['canvasRotationPoint']['y'],'width':this['stretchLength'],'height':ig['system']['height']
},this['rightCanvasStretchData']={
'x':ig['system']['width']-0x1-this['canvasRotationPoint']['x'],'y':-this['canvasRotationPoint']['y'],'width':ig['system']['width']+this['stretchLength'],'height':ig['system']['height'],'sx':ig['system']['width']-0x1
},this['bottomCanvasStretchData']={
'x':-this['canvasRotationPoint']['x'],'y':ig['system']['height']-0x1-this['canvasRotationPoint']['y'],'width':ig['system']['width'],'height':this['stretchLength'],'sy':ig['system']['height']-0x1
},this['topCanvasStretchData']={
'x':-this['canvasRotationPoint']['x'],'y':-this['stretchLength']+0x1-this['canvasRotationPoint']['y'],'width':ig['system']['width'],'height':this['stretchLength']
},this['grd']=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']),this['grd']['addColorStop'](0x0,ig['game']['transitionGrid']['gradientColorStop1']),this['grd']['addColorStop'](0x1,ig['game']['transitionGrid']['gradientColorStop2']);

},'bindFunctions':function(){
this['continueAnimatIn1']=this['continueAnimatIn1']['bind'](this),this['callbackSpawnSmoke']=this['callbackSpawnSmoke']['bind'](this),this['callbackSpawnCharacterSmoke']=this['callbackSpawnCharacterSmoke']['bind'](this),this['callbackReturnSmoke']=this['callbackReturnSmoke']['bind'](this),this['callbackDrawPlayer']=this['callbackDrawPlayer']['bind'](this),this['callbackPause']=this['callbackPause']['bind'](this),this['callbackRemovePause']=this['callbackRemovePause']['bind'](this),this['callbackShake']=this['callbackShake']['bind'](this),this['callbackShakeAnimationCompleted']=this['callbackShakeAnimationCompleted']['bind'](this),this['callbackReadySetGoAnimationCompleted']=this['callbackReadySetGoAnimationCompleted']['bind'](this),this['callbackFuelPercentUpdate']=this['callbackFuelPercentUpdate']['bind'](this),this['callbackFuelCollected']=this['callbackFuelCollected']['bind'](this),this['callbackAddedNextTrack']=this['callbackAddedNextTrack']['bind'](this),this['callbackSpawnFuels']=this['callbackSpawnFuels']['bind'](this),this['repositionCarToTheFront']=this['repositionCarToTheFront']['bind'](this),this['callbackRVPrompt']=this['callbackRVPrompt']['bind'](this),this['callbackRVMessage']=this['callbackRVMessage']['bind'](this);

},'initGameCanvas':function(){
this['cvst']=document['createElement']('canvas'),this['cvst']['width']=ig['system']['width'],this['cvst']['height']=ig['system']['height'],this['ctxt']=this['cvst']['getContext']('2d');

},'initEntities':function(){
this['road']=ig['game']['spawnEntity'](EntityRoad,0x0,0x0,{
'callbackRoadCurveUpdate':this['callbackRoadCurveUpdate']['bind'](this),'callbackDrawPlayer':this['callbackDrawPlayer'],'ctxt':this['ctxt'],'callbackAddedNextTrack':this['callbackAddedNextTrack'],'callbackSpawnFuels':this['callbackSpawnFuels']
}),this['initCars'](),this['road']['setCharacterProperties'](this['character']['characterScale']),this['road']['updateCharacter'](this['character']),this['buttonPause']=ig['game']['spawnEntity'](EntityButtonGeneric,0x0,0x0,{
'idleImage':this['buttonPauseImage'],'clickImage':null,'callback':this['callbackPause'],'zIndex':this['zIndex']+0x3
}),this['buttonPausePos']={
'x':0x14,'y':0x14
},this['buttonPause']['pos']['x']=this['buttonPausePos']['x'],this['buttonPause']['pos']['y']=this['buttonPausePos']['y'],this['buttonPause']['alpha']=0x0,this['screenButton']=ig['game']['spawnEntity'](EntityInteractiveBox,0x0,0x0,{
'size':{
'x':ig['system']['width'],'y':ig['system']['height']
},'callbackPressed':this['callbackPressed']['bind'](this)
}),this['screenButton']['disable'](),this['map']=ig['game']['spawnEntity'](EntityMap,ig['system']['width']-0x12c,0x14,{
'roadSegments':this['road']['getSegments'](),'endSegment':this['road']['endLineSegment'],'enemyCars':this['enemyCars']
}),this['map']['alpha']=0x0,this['lensFlare']=ig['game']['spawnEntity'](EntityLensFlare,0x0,0x0),this['speedUpLines']=ig['game']['spawnEntity'](EntitySpeedupLines,0x0,0x0,{
'zIndex':ig['game']['entitiesZIndex']['Game']+0xb
}),this['speedUpLines']['disable'](),this['fuelIndicator']=ig['game']['spawnEntity'](EntityFuelIndicator,0x0,0x0),this['fuelIndicator']['pos']['x']=0.476*ig['system']['width']-0.5*this['fuelIndicator']['size']['x'],this['fuelIndicator']['pos']['y']=0x16,this['fuelIndicator']['alpha']=0x0,this['distanceIndicator']=ig['game']['spawnEntity'](EntityDistanceIndicator,0x0,0x0),this['distanceIndicator']['pos']['x']=0.5*ig['system']['width'],this['distanceIndicator']['pos']['y']=0x7a,this['distanceIndicator']['alpha']=0x0,this['readySetGoIndicator']=ig['game']['spawnEntity'](EntityReadySetGoIndicator,0x0,0x0,{
'callbackReadySetGoAnimationCompleted':this['callbackReadySetGoAnimationCompleted']
}),this['readySetGoIndicator']['pos']['x']=0.5*ig['system']['width'],this['readySetGoIndicator']['pos']['y']=0.5*ig['system']['height'],this['tutorial']=ig['game']['spawnEntity'](EntityTutorial,0x0,0x0,{
'callbackRemoveTutorial':this['callbackRemoveTutorial']['bind'](this)
}),this['tutorial']['pos']['x']=0.8*ig['system']['width']-0.5*this['tutorial']['size']['x'],this['tutorial']['pos']['y']=0.78*ig['system']['height']-0.5*this['tutorial']['size']['y'],this['tutorial']['alpha']=0x0,this['lowFuelIndicator']=ig['game']['spawnEntity'](EntityLowFuelIndicator,0x0,0x0),this['lowFuelIndicator']['pos']['x']=0.5*ig['system']['width'],this['lowFuelIndicator']['pos']['y']=0.095*ig['system']['height'],this['disableButtons']();

},'initCars':function(){
this['smokes']=[],this['freeSmokes']=[],this['cars']=[],this['character']=ig['game']['spawnEntity'](EntityCharacter,0x0,0x0,{
'gameWidth':this['road']['width'],'gameHeight':this['road']['height'],'gameResolution':this['road']['resolution'],'gameRoadWidth':this['road']['roadWidth'],'gameCameraDepth':this['road']['cameraDepth'],'gamePlayerZ':this['road']['playerZ'],'maxSpeed':this['road']['maxSpeed'],'ctxt':this['ctxt'],'callbackSpawnSmoke':this['callbackSpawnCharacterSmoke'],'callbackShake':this['callbackShake'],'callbackFuelPercentUpdate':this['callbackFuelPercentUpdate']
}),this['initEnemyCars'](),this['initCarRankings']();

},'initEnemyCars':function(){
this['numberOfEnemyCars']=0xe,this['currentCarNumber']=this['numberOfEnemyCars']+0x1,this['enemyCars']=[];
for(var _0x3b35cb=[],_0x2d2ea1=this['enemyCarStartingZ'],_0x1ab648=this['enemyCarZIncrement'],_0x1523ed=0.95*this['road']['maxSpeed'],_0x477da0=0x0;
_0x477da0<this['numberOfEnemyCars'];
_0x477da0++)_0x3b35cb['push'](_0x477da0+0x1);
for(_0x477da0=0x0;
_0x477da0<this['numberOfEnemyCars'];
_0x477da0++){
var _0x4b40eb=Math['floor'](Math['random']()*_0x3b35cb['length']),_0x4b40eb=_0x3b35cb['splice'](_0x4b40eb,0x1)[0x0],_0x4b40eb=ig['game']['spawnEntity'](EntityEnemy,0x0,0x0,{
'z':_0x2d2ea1+_0x477da0*_0x1ab648,'callbackSpawnSmoke':this['callbackSpawnSmoke'],'maxSpeed':_0x1523ed+0x0*_0x477da0,'offset':0x0==_0x477da0%0x2?-0.35:0.35,'carCount':_0x4b40eb,'repositionCarToTheFront':this['repositionCarToTheFront'],'name':'\x20','totalLaps':0x0
});
_0x4b40eb['setSegment'](this['road']['findSegment'](_0x4b40eb['z'])),_0x4b40eb['setFrontSegment'](this['road']['getFrontSegment'](_0x4b40eb['getSegment']())),_0x4b40eb['setRearSegment'](this['road']['getRearSegment'](_0x4b40eb['getSegment']())),this['enemyCars']['push'](_0x4b40eb);

}
},'spawnFuel':function(_0x2f431f,_0x5278e2){
var _0x2217cc=ig['game']['spawnEntity'](EntityFuel,0x0,0x0,{
'z':_0x2f431f*_0x5278e2['segmentLength'],'offset':-0.5+Math['random'](),'callbackFuelCollected':this['callbackFuelCollected']
});
_0x2217cc['setSegment'](_0x5278e2['findSegment'](_0x2217cc['z'])),_0x2217cc['x']=0.5*ig['system']['width']+0.2*_0x2217cc['offset']*_0x5278e2['roadWidth'],_0x2217cc['updateHitbox'](_0x5278e2['trackLength']),this['fuels']['push'](_0x2217cc);

},'initCarRankings':function(){
this['carRankings']=[];
for(var _0x3888b7=0x0;
_0x3888b7<this['enemyCars']['length'];
_0x3888b7++)this['carRankings']['push'](this['enemyCars'][_0x3888b7]);
this['carRankings']['push'](this['character']);

},'ready':function(){
this['parent'](),this['animateIn']();

},'startRace':function(){
this['enableButtons'](),this['character']['startAcceleration'](),this['character']['enableCollision'](),this['startEnemyCarsAcceleration'](),this['gameTimer']['reset']();

},'startEnemyCarsAcceleration':function(){
for(var _0x51fd42=0x0;
_0x51fd42<this['enemyCars']['length'];
_0x51fd42++)this['enemyCars'][_0x51fd42]['startAcceleration']();

},'pauseSmokes':function(){
for(var _0x46a39a=0x0;
_0x46a39a<this['smokes']['length'];
_0x46a39a++)this['smokes'][_0x46a39a]['pause']();

},'resumeSmokes':function(){
for(var _0x5e9e5f=0x0;
_0x5e9e5f<this['smokes']['length'];
_0x5e9e5f++)this['smokes'][_0x5e9e5f]['resume']();

},'pauseEnemyCars':function(){
for(var _0x446203=0x0;
_0x446203<this['enemyCars']['length'];
_0x446203++)this['enemyCars'][_0x446203]['pause']();

},'resumeEnemyCars':function(){
for(var _0x45ce0f=0x0;
_0x45ce0f<this['enemyCars']['length'];
_0x45ce0f++)this['enemyCars'][_0x45ce0f]['resume']();

},'pauseFuels':function(){
for(var _0x1080d4=0x0;
_0x1080d4<this['fuels']['length'];
_0x1080d4++)this['fuels'][_0x1080d4]['pause']();

},'resumeFuels':function(){
for(var _0x4ae50a=0x0;
_0x4ae50a<this['fuels']['length'];
_0x4ae50a++)this['fuels'][_0x4ae50a]['resume']();

},'checkCollision':function(){
this['character']['updateHitbox'](this['road']['trackLength']);
for(var _0x503c74=this['enemyCars']['length']-0x1;
0x0<=_0x503c74;
_0x503c74--)this['enemyCars'][_0x503c74]['updateHitbox'](this['road']['trackLength']);
if(!ig['game']['gameEnded']){
(this['checkSpeedUpCollision'](this['character']['frontSegment']['speedUpData'],this['character']['roadPosX'])||this['checkSpeedUpCollision'](this['character']['rearSegment']['speedUpData'],this['character']['roadPosX']))&&this['character']['speedUp']();
for(_0x503c74=this['enemyCars']['length']-0x1;
0x0<=_0x503c74;
_0x503c74--){
var _0x2f5b70=this['enemyCars'][_0x503c74];
(this['checkSpeedUpCollision'](_0x2f5b70['frontSegment']['speedUpData'],_0x2f5b70['offset'])||this['checkSpeedUpCollision'](_0x2f5b70['rearSegment']['speedUpData'],_0x2f5b70['offset']))&&_0x2f5b70['speedUp']();

}
}
},'checkSpeedUpCollision':function(_0x524942,_0x25355d){
return _0x524942['enabled']&&_0x524942['minOffset']<=_0x25355d&&_0x524942['maxOffset']>=_0x25355d?!0x0:!0x1;

},'spawnSmoke':function(_0x3b6d3e,_0x4330c1){
var _0x55e459;
0x0>_0x3b6d3e||(0x0==this['freeSmokes']['length']?_0x55e459=ig['game']['spawnEntity'](EntitySmoke,0x0,0x0,{
'z':_0x3b6d3e,'offset':_0x4330c1,'callbackReturnSmoke':this['callbackReturnSmoke']
}):(_0x55e459=this['freeSmokes']['pop'](),_0x55e459['reset'](_0x3b6d3e,_0x4330c1)),this['road']['findSegment'](_0x55e459['z'])['smokes']['push'](_0x55e459),this['smokes']['push'](_0x55e459));

},'animateZoom':function(){
this['zoomAnimEnabled']=!0x0,this['animationTween']=this['tween']({
'additionalRoadWidth':0x3e8,'gameSpeedMultiplier':0.2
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

},'callbackSpawnSmoke':function(_0x352076,_0x551382){
this['spawnSmoke'](_0x352076,_0x551382+0.05),this['spawnSmoke'](_0x352076,_0x551382-0.05);

},'callbackSpawnCharacterSmoke':function(_0x52714d){
this['spawnSmoke'](this['road']['position']+0x320,this['character']['roadPosX']+_0x52714d+0.05),this['spawnSmoke'](this['road']['position']+0x320,this['character']['roadPosX']+_0x52714d-0.05);

},'callbackReturnSmoke':function(_0x1b6257){
var _0x146b60=this['smokes']['indexOf'](_0x1b6257);
-0x1!=_0x146b60&&this['smokes']['splice'](_0x146b60,0x1);
var _0x121cfe=this['road']['findSegment'](_0x1b6257['z']),_0x146b60=_0x121cfe['smokes']['indexOf'](_0x1b6257);
-0x1!=_0x146b60&&_0x121cfe['smokes']['splice'](_0x146b60,0x1),this['freeSmokes']['push'](_0x1b6257);

},'update':function(){
this['parent'](),0x0!=this['overlayAlpha']&&ig['game']['transitionGrid']['update'](),this['currentState']==this['GameState']['PLAYING']&&(this['shaking']&&(this['shakeIntensity']=this['currentShakeIntensitylimit']*Math['sin'](this['currentShakeTweenVal'])),this['carRankingUpdate'](),this['road']['updateCharacter'](this['character']),this['road']['updateTrack'](),this['updateDistance'](),this['updateEnemyCars'](),this['map']['updateCarPos'](this['road']['getPlayerSegmentCount'](),this['character']['roadPosX']),this['lensFlare']['updatePos'](this['character']['roadPosX'],this['road']['getPlayerY'](),this['road']['getRoadRotation']()),this['checkCollision'](),this['speedupLinesUpdate'](),this['charFuelCheck']());

},'charFuelCheck':function(){
this['character']['noFuel']()&&!this['character']['isMoving']()&&this['endRace'](!0x0);

},'updateDistance':function(){
this['distanceIndicator']['updateDistance'](this['road']['getDistanceTravelledInMeters']());

},'carRankingUpdate':function(){
ig['game']['gameEnded']||(this['carRankings']['sort'](function(_0x47e24d,_0x4d07d7){
return _0x4d07d7['z']+this['road']['trackLength']-(_0x47e24d['z']+this['road']['trackLength']);

}['bind'](this)),this['character']['setRank'](this['carRankings']['indexOf'](this['character'])));

},'updateEnemyCars':function(){
for(var _0x132332=this['enemyCars']['length']-0x1;
0x0<=_0x132332;
_0x132332--){
var _0x56d32d=this['enemyCars'][_0x132332];
this['road']['enemyCarUpdate'](_0x56d32d),_0x56d32d['updateSpriteFrame'](this['character']['roadPosX']),!_0x56d32d['isAnimating']()&&_0x56d32d['z']<this['character']['z']-this['enemyCarDistanceAllowanceToRespawn']&&_0x56d32d['startAlphaAnimation']();

}
},'repositionCarToTheFront':function(_0x29a0b3){
_0x29a0b3['z']=this['carRankings'][0x0]['z']+this['enemyCarZIncrement'];

},'speedupLinesUpdate':function(){
var _0x1b3314=this['character']['getSpeedUpMaxPercentage']();
0x0==_0x1b3314&&this['speedUpLines']['enabled']?this['speedUpLines']['disable']():0x0<_0x1b3314&&(this['speedUpLines']['enabled']||this['speedUpLines']['enable'](),this['speedUpLines']['alpha']=_0x1b3314);

},'callbackDrawPlayer':function(_0x327655){
this['character']['drawPlayer'](_0x327655);

},'draw':function(){
this['parent'](),this['ctxt']['clearRect'](0x0,0x0,this['cvst']['width'],this['cvst']['height']),this['road']['renderRoad'](this['character']['roadPosX']),this['lensFlare']['parentDraw'](this['ctxt']),this['drawGameCanvas']();

},'drawGameCanvas':function(){
var _0x25afad=Math['cos'](this['rotation']),_0xd37387=Math['sin'](this['rotation']);
ig['system']['context']['setTransform'](_0x25afad,_0xd37387,-_0xd37387,_0x25afad,this['canvasRotationPoint']['x']+this['shakeIntensity'],this['canvasRotationPoint']['y']+this['shakeIntensity']),ig['system']['context']['drawImage'](this['cvst'],0x0,0x0,0x1,ig['system']['height'],this['leftCanvasStretchData']['x'],this['leftCanvasStretchData']['y'],this['leftCanvasStretchData']['width'],this['leftCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],this['rightCanvasStretchData']['sx'],0x0,0x1,ig['system']['height'],this['rightCanvasStretchData']['x'],this['rightCanvasStretchData']['y'],this['rightCanvasStretchData']['width'],this['rightCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],0x0,0x1,ig['system']['width'],0x1,this['topCanvasStretchData']['x'],this['topCanvasStretchData']['y'],this['topCanvasStretchData']['width'],this['topCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],0x0,this['bottomCanvasStretchData']['sy'],ig['system']['width'],0x1,this['bottomCanvasStretchData']['x'],this['bottomCanvasStretchData']['y'],this['bottomCanvasStretchData']['width'],this['bottomCanvasStretchData']['height']),this['shaking']&&(ig['system']['context']['drawImage'](this['cvst'],0x0,0x0,0x1,0x1,this['leftCanvasStretchData']['x'],this['topCanvasStretchData']['y'],this['leftCanvasStretchData']['width'],this['topCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],this['rightCanvasStretchData']['sx'],0x0,0x1,0x1,this['rightCanvasStretchData']['x'],this['topCanvasStretchData']['y'],this['rightCanvasStretchData']['width'],this['topCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],0x0,this['bottomCanvasStretchData']['sy'],0x1,0x1,this['leftCanvasStretchData']['x'],this['bottomCanvasStretchData']['y'],this['leftCanvasStretchData']['width'],this['bottomCanvasStretchData']['height']),ig['system']['context']['drawImage'](this['cvst'],this['rightCanvasStretchData']['sx'],this['bottomCanvasStretchData']['sy'],0x1,0x1,this['rightCanvasStretchData']['x'],this['bottomCanvasStretchData']['y'],this['rightCanvasStretchData']['width'],this['bottomCanvasStretchData']['height'])),ig['system']['context']['drawImage'](this['cvst'],-this['canvasRotationPoint']['x'],-this['canvasRotationPoint']['y']),ig['system']['context']['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0),0x0!=this['overlayAlpha']&&(ig['system']['context']['globalAlpha']=this['overlayAlpha'],ig['system']['context']['fillStyle']=this['grd'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['game']['transitionGrid']['draw'](this['overlayAlpha'],this['grid']),ig['system']['context']['globalAlpha']=0x1);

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
})['start'](),this['fuelIndicator']['tween']({
'alpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
})['start'](),this['distanceIndicator']['tween']({
'alpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
})['start'](),this['tutorial']['animate'](),this['readySetGoIndicator']['startCountdownAnimation']();

},'callbackDebugUpdateRoadWidth':function(_0x4e6c7c){
this['road']['debugUpdateRoadWidth'](_0x4e6c7c),this['character']['gameRoadWidth']=this['road']['roadWidth'],this['character']['updateCollisionBox'](this['road']['roadWidth']/this['road']['baseRoadWidth']);
for(_0x4e6c7c=0x0;
_0x4e6c7c<this['enemyCars']['length'];
_0x4e6c7c++)this['enemyCars'][_0x4e6c7c]['updateCollisionBox'](this['road']['roadWidth']/this['road']['baseRoadWidth']);

},'callbackDebugUpdateCameraHeight':function(_0x4d5058){
this['road']['debugUpdateCameraHeight'](_0x4d5058),this['character']['gamePlayerZ']=this['road']['playerZ'];

},'callbackDebugUpdateDrawDistance':function(_0x866dd5){
this['road']['debugUpdateDrawDistance'](_0x866dd5);

},'callbackDebugUpdateFieldOfView':function(_0x26ff5b){
this['road']['debugUpdateFieldofView'](_0x26ff5b);

},'callbackDebugUpdateFogDensity':function(_0x594620){
this['road']['debugUpdateFogDensity'](_0x594620);

},'callbackRoadCurveUpdate':function(_0x3d8037,_0x4a7e0e){
this['character']['curveUpdate'](_0x3d8037,_0x4a7e0e),this['rotation']=Math['PI']*(0.01*_0x3d8037+0.02*this['character']['horizontalMovementPercent']),0.06<this['rotation']?this['rotation']=0.06:-0.06>this['rotation']&&(this['rotation']=-0.06);

},'endRace':function(_0x267285){
ig['game']['gameEnded']||(this['currentState']=this['GameState']['RACEENDED'],ig['game']['gameEnded']=!0x0,this['character']['stopCarLoopSFX'](),this['disableButtons'](),this['pause'](),_0x267285?this['spawnGameOverScreen']():_SETTINGS['RewardedVideo']['Enabled']&&!ig['game']['rewardPrompted']&&this['spawnRVPrompt']());

},'callbackRVPrompt':function(_0x9e1af7){
this['popupRVPrompt']['kill'](),this['popupRVPrompt']=null,_0x9e1af7?ig['game']['showRewardedVideo']():(ig['game']['gameEnded']=!0x1,this['resume']());

},'callbackRVMessage':function(_0x292301){
this['popupRVMessage']['kill'](),this['popupRVMessage']=null,_0x292301?this['grantRVReward']():this['spawnGameOverScreen']();

},'grantRVReward':function(){
this['character']['addRVFuel'](),ig['soundHandler']['sfxPlayer']['play']('fuel'),this['lowFuelIndicator']['stopBlinkAnim'](),ig['game']['gameEnded']=!0x1,this['resume']();

},'showRVSuccessfulMessage':function(){
this['popupRVMessage']=ig['game']['spawnEntity'](EntityRVMessage,0x0,0x0,{
'successful':!0x0,'callbackRVMessage':this['callbackRVMessage']
});

},'showRVNotAvailableMessage':function(){
this['popupRVMessage']=ig['game']['spawnEntity'](EntityRVMessage,0x0,0x0,{
'successful':!0x1,'callbackRVMessage':this['callbackRVMessage']
});

},'spawnRVPrompt':function(){
ig['soundHandler']['sfxPlayer']['play']('postgame'),ig['game']['rewardPrompted']=!0x0,this['popupRVPrompt']=ig['game']['spawnEntity'](EntityRVPrompt,0x0,0x0,{
'callbackRVPrompt':this['callbackRVPrompt']
});

},'spawnGameOverScreen':function(){
ig['soundHandler']['sfxPlayer']['play']('finish'),this['popupGameOver']=ig['game']['spawnEntity'](EntityGameOver,0x0,0x0,{
'score':this['road']['getDistanceTravelledInMeters']()
});

},'updateCarsWithoutTime':function(){
for(var _0x4deea2=this['carRankings'][0x0]['getFinishTime'](),_0x26b65e,_0xe2cd1b=(this['numberOfLaps']+0x1)*this['road']['trackLength'],_0x441785=0x1;
_0x441785<this['carRankings']['length'];
_0x441785++)_0x26b65e=this['carRankings'][_0x441785]['getFinishTime'](),null==_0x26b65e?(_0x26b65e=_0x4deea2+(_0xe2cd1b-this['carRankings'][_0x441785]['z'])/0x5dc,this['carRankings'][_0x441785]['setFinishTime'](_0x26b65e)):_0x4deea2=_0x26b65e;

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

},'callbackRemoveTutorial':function(){
this['tutorial']['kill'](),this['tutorial']=null;

},'callbackReadySetGoAnimationCompleted':function(){
this['startRace']();

},'callbackPressed':function(){
ig['game']['io']['getClickPos']()['x']<=0.5*ig['system']['width']?this['character']['moveLeft']():this['character']['moveRight']();

},'pause':function(){
this['gameTimer']['pause'](),this['character']['stopCarLoopSFX'](),null!=this['shakeTween']&&this['shakeTween']['pause'](),this['disableButtons'](),this['character']['pause'](),this['pauseEnemyCars'](),this['pauseFuels'](),this['pauseSmokes'](),this['speedUpLines']['pause'](),this['lowFuelIndicator']['pause'](),this['tutorial']&&this['tutorial']['pause']();

},'callbackPause':function(){
this['pause'](),this['popupPause']=ig['game']['spawnEntity'](EntityPause,0x0,0x0,{
'callback':this['callbackRemovePause']
}),this['currentState']=this['GameState']['PAUSED'];

},'callbackRemovePause':function(){
this['resume'](),this['popupPause']['kill'](),this['popupPause']=null;

},'resume':function(){
this['gameTimer']['unpause'](),this['character']['resumeCarLoopSFX'](),null!=this['shakeTween']&&this['shakeTween']['resume'](),this['enableButtons'](),this['character']['resume'](),this['resumeEnemyCars'](),this['resumeFuels'](),this['resumeSmokes'](),this['speedUpLines']['resume'](),this['lowFuelIndicator']['resume'](),this['tutorial']&&this['tutorial']['resume'](),this['currentState']=this['GameState']['PLAYING'];

},'callbackFuelPercentUpdate':function(_0xb14521){
0.1>=_0xb14521?this['lowFuelIndicator']['isAnimating']()||this['lowFuelIndicator']['startBlinkAnim']():this['lowFuelIndicator']['isAnimating']()&&this['lowFuelIndicator']['stopBlinkAnim'](),this['fuelIndicator']['updatePercent'](_0xb14521),0x0==_0xb14521&&(this['lowFuelIndicator']['showEmptyFuel'](),_SETTINGS['RewardedVideo']['Enabled']&&!ig['game']['rewardPrompted']&&this['endRace'](!0x1));

},'callbackFuelCollected':function(_0x450a2b){
this['character']['addFuel'](),this['fuels']['splice'](this['fuels']['indexOf'](_0x450a2b),0x1),_0x450a2b['kill']();

},'callbackAddedNextTrack':function(_0x862b83){
this['map']['trackUpdate'](this['road']['getSegments'](),_0x862b83);

},'callbackSpawnFuels':function(_0x48763f,_0x5c1f93){
for(var _0x275796=0x0;
_0x275796<_0x48763f['length'];
_0x275796++)this['spawnFuel'](_0x48763f[_0x275796],_0x5c1f93);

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
},'alpha':0x1,'ignorePause':!0x0,'init':function(_0x3535bc,_0x3f15b2,_0x293655){
this['offsetY']=this['offsetX']=0x0,this['parent'](_0x3535bc,_0x3f15b2,_0x293655),this['callback']=_0x293655['callback'],this['size']=_0x293655['size'],this['fill']=_0x293655['fill'],this['imageSize']={
'x':this['size']['x'],'y':this['size']['y']
},this['tweenEnabled']=this['overlayEnabled']=!0x1,this['layer']=ig['game']['currentLayer'],this['zIndex']=null==_0x293655['zIndex']?ig['game']['currentLayer']+0x3:_0x293655['zIndex'],this['scaleX0']=this['scale']['x'],this['scaleY0']=this['scale']['y'],this['scaleX1']=0.9*this['scaleX0'],this['scaleY1']=0.9*this['scaleY0'],this['scaleX2']=1.04*this['scaleX0'],this['scaleY2']=1.04*this['scaleY0'],this['scaleX3']=1.1*this['scaleX0'],this['scaleY3']=1.1*this['scaleY0'];

},'updateButtonScaling':function(_0x57c478){
this['scaleY0']=this['scaleX0']=_0x57c478,this['scaleX1']=0.9*this['scaleX0'],this['scaleY1']=0.9*this['scaleY0'],this['scaleX2']=1.04*this['scaleX0'],this['scaleY2']=1.04*this['scaleY0'],this['scaleX3']=1.1*this['scaleX0'],this['scaleY3']=1.1*this['scaleY0'];

},'ready':function(){
this['parent'](),this['clickTime']=ig['system']['clock']['delta']();

},'clicked':function(){
var _0x17cb2e=this['clickTime'];
this['clickTime']=ig['system']['clock']['delta'](),!(0.1>this['clickTime']-_0x17cb2e)&&this['enabled']&&ig['game']['currentLayer']==this['layer']&&(this['isClicked']=!0x0,ig['soundHandler']['sfxPlayer']['play']('button'),this['tweenScale']=this['tween']({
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
var _0x3d460f=ig['system']['context'];
_0x3d460f['setTransform'](this['scale']['x'],0x0,0x0,this['scale']['y'],this['pos']['x']+this['offsetX']+0.5*this['imageSize']['x']*(0x1-this['scale']['x'])|0x0,this['pos']['y']+this['offsetY']+0.5*this['imageSize']['y']*(0x1-this['scale']['y']))|0x0,_0x3d460f['globalAlpha']=this['alpha'],_0x3d460f['fillStyle']=this['fill'],_0x3d460f['fillRect'](0x0,0x0,this['size']['x'],this['size']['y']),this['withText']&&this['drawText'](),this['overlayEnabled']&&(_0x3d460f['fillStyle']='#404040',_0x3d460f['globalAlpha']=0.6*this['alpha'],_0x3d460f['fillRect'](0x0,0x0,this['size']['x'],this['size']['y'])),_0x3d460f['globalAlpha']=0x1,_0x3d460f['setTransform'](0x1,0x0,0x0,0x1,0x0,0x0);

},'addText':function(_0x4d48fc){
this['withText']=!0x0,this['updateTextFormat'](_0x4d48fc);

},'updateTextFormat':function(_0x20a327){
this['textFormat']={
'align':_0x20a327['align']?_0x20a327['align']:'center','font':_0x20a327['font']?_0x20a327['font']:'18px\x20archivo-black','fillStyle':_0x20a327['fillStyle']?_0x20a327['fillStyle']:'#FFFFFF','text':_0x20a327['text']?_0x20a327['text']:'DEFAULT','lineWidth':_0x20a327['lineWidth']?_0x20a327['lineWidth']:0x0,'strokeStyle':_0x20a327['strokeStyle']?_0x20a327['strokeStyle']:'#000000','strokeOffset':_0x20a327['strokeOffset']?_0x20a327['strokeOffset']:{
'x':0x0,'y':0x0
},'x':0.5*this['size']['x']+(_0x20a327['offset']?_0x20a327['offset']['x']:0x0),'y':0.5*this['size']['y']+0x2+(_0x20a327['offset']?_0x20a327['offset']['y']:0x0)
};

},'drawText':function(){
ig['system']['context']['textAlign']=this['textFormat']['align'],ig['system']['context']['font']=this['textFormat']['font'],ig['system']['context']['fillStyle']=this['textFormat']['fillStyle'],ig['system']['context']['lineWidth']=this['textFormat']['lineWidth'],ig['system']['context']['strokeStyle']=this['textFormat']['strokeStyle'],ig['system']['context']['strokeText'](this['textFormat']['text'],this['textFormat']['x']+this['textFormat']['strokeOffset']['y']|0x0,this['textFormat']['y']+this['textFormat']['strokeOffset']['y']+0x5|0x0),ig['system']['context']['fillText'](this['textFormat']['text'],this['textFormat']['x']|0x0,this['textFormat']['y']+0x5|0x0);

},'updateText':function(_0x5ec9c3){
null!=this['textFormat']&&(this['textFormat']['text']=_0x5ec9c3);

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

},'enable':function(_0x1669e9){
if(!this['enabled']||!_0x1669e9)this['enabled']=_0x1669e9,this['isOver']=!0x1;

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
'init':function(_0x52c78c,_0x5ddabe,_0x11cf1d){
this['parent'](_0x52c78c,_0x5ddabe,_0x11cf1d),this['zIndex']=ig['game']['entitiesZIndex']['Controller'],this['trackRotation']=0x46,this['callbackSegmentLengthUpdate']=this['callbackSegmentLengthUpdate']['bind'](this),this['callbackCurveDifficultyUpdate']=this['callbackCurveDifficultyUpdate']['bind'](this),this['callbackHillElevationUpdate']=this['callbackHillElevationUpdate']['bind'](this),this['callbackAddSegment']=this['callbackAddSegment']['bind'](this),this['callbackRemoveSegment']=this['callbackRemoveSegment']['bind'](this),this['callbackCurveDirectionUpdate']=this['callbackCurveDirectionUpdate']['bind'](this),this['callbackExport']=this['callbackExport']['bind'](this),this['callbackImport']=this['callbackImport']['bind'](this),this['size']={
'x':ig['system']['width'],'y':ig['system']['height']
},this['headerTextFormat']={
'align':'left','font':'72px\x20archivo-black','fillStyle':'#ffffff','text':'Track\x20Creator','x':0x32,'y':0x50
},this['lengthTextFormat']={
'align':'left','font':'24px\x20archivo-black','fillStyle':'#000000','text':'Segment\x20Length','x':0x334,'y':0x8c
},this['curveTextFormat']={
'align':'left','font':'24px\x20archivo-black','fillStyle':'#000000','text':'Segment\x20Curve\x20Difficulty','x':0x334,'y':0xf0
},this['hillTextFormat']={
'align':'left','font':'24px\x20archivo-black','fillStyle':'#000000','text':'Segment\x20Hill\x20Elevation\x20','x':0x334,'y':0x154
},this['trackContainerTextFormat']={
'align':'left','font':'18px\x20archivo-black','fillStyle':'#000000','text':'Track','x':0x32,'y':0x71
},this['newSegmentContainerTextFormat']={
'align':'left','font':'18px\x20archivo-black','fillStyle':'#000000','text':'New\x20Segment','x':0x258,'y':0x71
},this['hillContainerTextFormat']={
'align':'left','font':'18px\x20archivo-black','fillStyle':'#000000','text':'Track\x20Hill\x20Elevation','x':0x32,'y':0x1ba
},this['trackDataContainerTextFormat']={
'align':'left','font':'18px\x20archivo-black','fillStyle':'#000000','text':'Track\x20Data\x20-\x20Update\x20\x27%\x27\x20to\x20a\x20new\x20or\x20existing\x20track\x20number\x20(Copy\x20the\x20data\x20to\x20the\x20level-data\x20class)','x':0x32,'y':0x20a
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
'text':'LEFT','font':'14px\x20archivo-black','offset':{
'x':0x0,'y':-0x2
}
}),this['buttonCurveDifficultyRight']=ig['game']['spawnEntity'](EntityButtonFillGeneric,0x334,0x118,{
'size':{
'x':0x3c,'y':0x14
},'fill':'#FFD800','callback':this['callbackCurveDirectionUpdate'],'val':0x1,'zIndex':this['zIndex']+0x3
}),this['buttonCurveDifficultyRight']['addText']({
'text':'RIGHT','font':'14px\x20archivo-black','offset':{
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
}),this['segmentRotations']=[],this['segmentRotation']=0x0,this['segmentYs']=[],this['segmentY']=0x0,this['trackData']=[],this['trackSegmentRotations']=[],this['trackSegmentYs']=[],this['hillPoints']=[{
'x':this['hillRectContainerPos']['x'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
},{
'x':this['hillRectContainerPos']['x']+this['hillRectContainerSize']['width'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
}],this['initializeDiv'](),this['updateSegmentTrack']();

},'callbackExport':function(){
for(var _0x1c936b='track%\x20:\x20[',_0x1308e8=0x0;
_0x1308e8<this['trackData']['length'];
_0x1308e8++){
var _0x5baec7=this['trackData'][_0x1308e8];
0x0!=_0x1308e8&&(_0x1c936b+=','),_0x1c936b+='['+_0x5baec7['length']+','+_0x5baec7['curve']+','+_0x5baec7['hill']+']';

}this['textarea']['value']=_0x1c936b+'],';

},'callbackImport':function(){
var _0x35b216=this['textarea']['value'],_0x45c057=_0x35b216['indexOf']('[['),_0x9eb7b5=_0x35b216['indexOf'](']]')+0x2,_0x35b216=_0x35b216['slice'](_0x45c057,_0x9eb7b5);
this['reset']();
if(''!=_0x35b216){
_0x35b216=JSON['parse'](_0x35b216);
for(_0x45c057=0x0;
_0x45c057<_0x35b216['length'];
_0x45c057++)this['addRoad'](_0x35b216[_0x45c057][0x0],_0x35b216[_0x45c057][0x0],_0x35b216[_0x45c057][0x0],_0x35b216[_0x45c057][0x1],_0x35b216[_0x45c057][0x2]),this['addSegmentData'](_0x35b216[_0x45c057][0x0],_0x35b216[_0x45c057][0x1],_0x35b216[_0x45c057][0x2]),this['updateMaintrack']();
this['updateSegmentTrack'](),this['updateMaintrack']();

}
},'initializeDiv':function(){
this['windowRatio']=window['innerWidth']/window['innerHeight'],this['divPos']={
'x':-0x24e,'y':0xaa
},this['div']=document['createElement']('div'),this['div']['style']['zIndex']='2000',this['div']['style']['position']='relative',this['div']['style']['left']=0.5*window['innerWidth']+this['divPos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x']+'px',this['div']['style']['top']=0.5*window['innerHeight']+this['divPos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y']+'px',this['textAreaSize']={
'width':0x320,'height':0x9a
},this['textarea']=document['createElement']('TEXTAREA');
var _0x4543a1=document['createTextNode']('track\x20data...');
this['textarea']['style']['height']=this['textAreaSize']['height']*ig['sizeHandler']['scaleRatioMultiplier']['x']+'px',this['textarea']['style']['width']=this['textAreaSize']['width']*ig['sizeHandler']['scaleRatioMultiplier']['y']+'px',this['textarea']['appendChild'](_0x4543a1),this['div']['appendChild'](this['textarea']),document['getElementById']('game')['appendChild'](this['div']);

},'ready':function(){
this['parent']();

},'draw':function(){
this['parent'](),ig['system']['context']['fillStyle']=this['backgroundFill'],ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']=this['trackRectCointainerFill'],ig['system']['context']['fillRect'](this['trackRectContainerPos']['x'],this['trackRectContainerPos']['y'],this['trackRectContainerSize']['width'],this['trackRectContainerSize']['height']),ig['system']['context']['fillStyle']=this['hillRectContainerFill'],ig['system']['context']['fillRect'](this['hillRectContainerPos']['x'],this['hillRectContainerPos']['y'],this['hillRectContainerSize']['width'],this['hillRectContainerSize']['height']),ig['system']['context']['fillStyle']=this['newSegmentCointainerFill'],ig['system']['context']['fillRect'](this['newSegmentContainerPos']['x'],this['newSegmentContainerPos']['y'],this['newSegmentContainerSize']['width'],this['newSegmentContainerSize']['height']),this['drawText'](this['headerTextFormat']),this['drawText'](this['lengthTextFormat']),this['drawText'](this['curveTextFormat']),this['drawText'](this['hillTextFormat']),this['drawText'](this['trackContainerTextFormat']),this['drawText'](this['newSegmentContainerTextFormat']),this['drawText'](this['hillContainerTextFormat']),this['drawText'](this['trackDataContainerTextFormat']),this['drawMainTrack'](),this['drawSegmentTrack'](),this['drawHill']();

},'drawHill':function(){
if(!(0x0>=this['hillPoints']['length'])){
ig['system']['context']['save'](),ig['system']['context']['lineWidth']=0x4,ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['hillPoints'][0x0]['x'],this['hillPoints'][0x0]['y']);
for(var _0x6266e0=0x0;
_0x6266e0<this['hillPoints']['length'];
_0x6266e0++)ig['system']['context']['lineTo'](this['hillPoints'][_0x6266e0]['x'],this['hillPoints'][_0x6266e0]['y']);
ig['system']['context']['strokeStyle']='#B200FF',ig['system']['context']['stroke'](),ig['system']['context']['closePath'](),ig['system']['context']['restore']();

}
},'drawMainTrack':function(){
ig['system']['context']['save']();
for(var _0x39699b=0x0;
_0x39699b<this['segments']['length']-0x1;
_0x39699b++){
var _0x34e39e=this['segments'][_0x39699b];
ig['system']['context']['lineWidth']=0x14*this['mapSizeMultiplier'],ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x34e39e[0x0]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x34e39e[0x0]['y']*this['mapSizeMultiplier']+this['mapPos']['y']);
for(j=0x1;
j<_0x34e39e['length'];
j++)ig['system']['context']['lineTo'](_0x34e39e[j]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x34e39e[j]['y']*this['mapSizeMultiplier']+this['mapPos']['y']);
ig['system']['context']['strokeStyle']='#000000',ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['stroke'](),ig['system']['context']['closePath']();

}for(_0x39699b=0x0;
_0x39699b<this['segments']['length'];
_0x39699b++){
_0x34e39e=this['segments'][_0x39699b],ig['system']['context']['lineWidth']=0x12*this['mapSizeMultiplier'],ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x34e39e[0x0]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x34e39e[0x0]['y']*this['mapSizeMultiplier']+this['mapPos']['y']);
for(j=0x0;
j<_0x34e39e['length'];
j++)ig['system']['context']['lineTo'](_0x34e39e[j]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x34e39e[j]['y']*this['mapSizeMultiplier']+this['mapPos']['y']);
_0x39699b<this['segments']['length']-0x2?(ig['system']['context']['strokeStyle']='#ffffff',ig['system']['context']['globalAlpha']=0x1):_0x39699b<this['segments']['length']-0x1?(ig['system']['context']['strokeStyle']=this['lastSegmentColor'],ig['system']['context']['globalAlpha']=0x1):(ig['system']['context']['strokeStyle']=this['newSegmentColor'],ig['system']['context']['globalAlpha']=0.3),ig['system']['context']['stroke'](),ig['system']['context']['closePath']();

}0x1<this['segments']['length']&&(_0x34e39e=this['segments'][0x0],ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x34e39e[0x0]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x34e39e[0x0]['y']*this['mapSizeMultiplier']+this['mapPos']['y']),ig['system']['context']['lineTo'](_0x34e39e[0x3]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x34e39e[0x3]['y']*this['mapSizeMultiplier']+this['mapPos']['y']),ig['system']['context']['strokeStyle']='#000000',ig['system']['context']['stroke'](),ig['system']['context']['closePath'](),_0x34e39e=this['segments'][this['segments']['length']-0x2],ig['system']['context']['globalAlpha']=0x1,ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x34e39e[_0x34e39e['length']-0x1]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x34e39e[_0x34e39e['length']-0x1]['y']*this['mapSizeMultiplier']+this['mapPos']['y']),ig['system']['context']['lineTo'](_0x34e39e[_0x34e39e['length']-0x3]['x']*this['mapSizeMultiplier']+this['mapPos']['x'],_0x34e39e[_0x34e39e['length']-0x3]['y']*this['mapSizeMultiplier']+this['mapPos']['y']),ig['system']['context']['strokeStyle']='#000000',ig['system']['context']['stroke'](),ig['system']['context']['closePath']()),ig['system']['context']['restore']();

},'drawSegmentTrack':function(){
ig['system']['context']['save'](),ig['system']['context']['globalAlpha']=0.3,ig['system']['context']['lineWidth']=0x12*this['segmentMapSizeMultiplier'],ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['segmentPoints'][0x0]['x']+this['segmentMapPos']['x'],this['segmentPoints'][0x0]['y']+this['segmentMapPos']['y']);
for(i=0x1;
i<this['segmentPoints']['length']-0x2;
i++)ig['system']['context']['lineTo'](this['segmentPoints'][i]['x']*this['segmentMapSizeMultiplier']+this['segmentMapPos']['x'],this['segmentPoints'][i]['y']*this['segmentMapSizeMultiplier']+this['segmentMapPos']['y']);
ig['system']['context']['strokeStyle']=this['newSegmentColor'],ig['system']['context']['stroke'](),ig['system']['context']['closePath'](),ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['segmentPoints'][0x0]['x']+this['segmentMapPos']['x'],this['segmentPoints'][0x0]['y']+this['segmentMapPos']['y']),ig['system']['context']['lineTo'](this['segmentPoints'][0x3]['x']+this['segmentMapPos']['x'],this['segmentPoints'][0x3]['y']+this['segmentMapPos']['y']),ig['system']['context']['strokeStyle']='#000000',ig['system']['context']['stroke'](),ig['system']['context']['closePath'](),ig['system']['context']['restore']();

},'update':function(){
this['parent']();
var _0x2ef31c=window['innerWidth']/window['innerHeight'];
this['windowRatio']!=_0x2ef31c&&(this['div']['style']['left']=0.5*window['innerWidth']+this['divPos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x']+'px',this['div']['style']['top']=0.5*window['innerHeight']+this['divPos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y']+'px',this['textarea']['style']['height']=this['textAreaSize']['height']*ig['sizeHandler']['scaleRatioMultiplier']['x']+'px',this['textarea']['style']['width']=this['textAreaSize']['width']*ig['sizeHandler']['scaleRatioMultiplier']['y']+'px',this['windowRatio']=_0x2ef31c);

},'drawText':function(_0x33c9ed){
ig['system']['context']['save'](),ig['system']['context']['translate'](_0x33c9ed['x'],_0x33c9ed['y']),ig['system']['context']['textAlign']=_0x33c9ed['align'],ig['system']['context']['font']=_0x33c9ed['font'],ig['system']['context']['fillStyle']=_0x33c9ed['fillStyle'],ig['system']['context']['fillText'](_0x33c9ed['text'],0x0,0x0),ig['system']['context']['restore']();

},'callbackSegmentLengthUpdate':function(_0x5f4972){
if(_0x5f4972!=this['activeTrackLengthButton']){
for(var _0x454f25=0x0;
_0x454f25<this['trackLengthButtons']['length'];
_0x454f25++){
var _0x5aa5e8=this['trackLengthButtons'][_0x454f25];
_0x5aa5e8==_0x5f4972?(this['activeTrackLengthButton']=_0x5aa5e8,_0x5aa5e8['disableOverlay']()):_0x5aa5e8['enableOverlay']();

}this['updateSegmentTrack']();

}
},'callbackCurveDifficultyUpdate':function(_0x4cd06f){
if(_0x4cd06f!=this['activeCurveDifficultyButton']){
for(var _0x5f5b71=0x0;
_0x5f5b71<this['curveDifficultyButtons']['length'];
_0x5f5b71++){
var _0x157aad=this['curveDifficultyButtons'][_0x5f5b71];
_0x157aad==_0x4cd06f?(this['activeCurveDifficultyButton']=_0x157aad,_0x157aad['disableOverlay']()):_0x157aad['enableOverlay']();

}this['updateSegmentTrack']();

}
},'callbackHillElevationUpdate':function(_0x15ab2e){
if(_0x15ab2e!=this['activeHillElevButton']){
for(var _0x2261ec=0x0;
_0x2261ec<this['hillElevButtons']['length'];
_0x2261ec++){
var _0x241a9f=this['hillElevButtons'][_0x2261ec];
_0x241a9f==_0x15ab2e?(this['activeHillElevButton']=_0x241a9f,_0x241a9f['disableOverlay']()):_0x241a9f['enableOverlay']();

}this['updateSegmentTrack']();

}
},'callbackAddSegment':function(){
this['addSegmentData'](this['activeTrackLengthButton']['val'],this['activeCurveDifficultyButton']['val']*this['activeCurveDirectionButton']['val'],this['activeHillElevButton']['val']),this['updateMaintrack']();

},'addSegmentData':function(_0x20c8aa,_0x2d5101,_0x4739b1){
this['trackData']['push']({
'length':_0x20c8aa,'curve':_0x2d5101,'hill':_0x4739b1
}),_0x2d5101=[];
if(0x0==this['trackSegmentRotations']['length'])this['trackSegmentRotations']['push'](this['segmentRotations']);
else{
for(_0x20c8aa=0x0;
_0x20c8aa<this['segmentRotations']['length'];
_0x20c8aa++)_0x4739b1=this['trackSegmentRotations'][this['trackSegmentRotations']['length']-0x1],_0x2d5101['push'](_0x4739b1[_0x4739b1['length']-0x1]+this['segmentRotations'][_0x20c8aa]);
this['trackSegmentRotations']['push'](_0x2d5101);

}_0x2d5101=[];
if(0x0==this['trackSegmentYs']['length'])this['trackSegmentYs']['push'](this['segmentYs']);
else{
for(_0x20c8aa=0x0;
_0x20c8aa<this['segmentYs']['length'];
_0x20c8aa++)_0x4739b1=this['trackSegmentYs'][this['trackSegmentYs']['length']-0x1],_0x2d5101['push'](_0x4739b1[_0x4739b1['length']-0x1]+this['segmentYs'][_0x20c8aa]);
this['trackSegmentYs']['push'](_0x2d5101);

}
},'callbackRemoveSegment':function(){
this['trackSegmentRotations']['pop'](),this['segments']['pop'](),this['trackSegmentYs']['pop'](),this['trackData']['pop'](),this['updateMaintrack']();

},'reset':function(){
for(;
0x0<this['segments']['length'];
)this['trackSegmentRotations']['pop'](),this['segments']['pop'](),this['trackSegmentYs']['pop'](),this['trackData']['pop']();
this['updateMaintrack']();

},'updateXY':function(_0x3d5f1b){
this['minX']>_0x3d5f1b['x']?this['minX']=_0x3d5f1b['x']:this['maxX']<_0x3d5f1b['x']&&(this['maxX']=_0x3d5f1b['x']),this['minY']>_0x3d5f1b['y']?this['minY']=_0x3d5f1b['y']:this['maxY']<_0x3d5f1b['y']&&(this['maxY']=_0x3d5f1b['y']);

},'updateSegmentXY':function(_0x1cb0d3){
this['segmentMinX']>_0x1cb0d3['x']?this['segmentMinX']=_0x1cb0d3['x']:this['segmentMaxX']<_0x1cb0d3['x']&&(this['segmentMaxX']=_0x1cb0d3['x']),this['segmentMinY']>_0x1cb0d3['y']?this['segmentMinY']=_0x1cb0d3['y']:this['segmentMaxY']<_0x1cb0d3['y']&&(this['segmentMaxY']=_0x1cb0d3['y']);

},'updateSegmentTrack':function(){
this['addRoad'](this['activeTrackLengthButton']['val'],this['activeTrackLengthButton']['val'],this['activeTrackLengthButton']['val'],this['activeCurveDifficultyButton']['val']*this['activeCurveDirectionButton']['val'],this['activeHillElevButton']['val']),this['updateMaintrack']();

},'addRoad':function(_0xd4c54b,_0x11757c,_0x183895,_0x1ed23e,_0x26f402){
this['segmentRotation']=0x0,this['segmentRotations']=[],this['segmentY']=0x0,this['segmentYs']=[0x0],_0x26f402=0x0+this['toInt'](_0x26f402,0x0)*ig['game']['levelData']['segmentLength'];
var _0x40267e,_0x3d42d6=_0xd4c54b+_0x11757c+_0x183895;
for(_0x40267e=0x0;
_0x40267e<_0xd4c54b;
_0x40267e++)this['addSegment'](this['easeIn'](0x0,_0x1ed23e,_0x40267e/_0xd4c54b),this['easeInOut'](0x0,_0x26f402,_0x40267e/_0x3d42d6));
for(_0x40267e=0x0;
_0x40267e<_0x11757c;
_0x40267e++)this['addSegment'](_0x1ed23e,this['easeInOut'](0x0,_0x26f402,(_0xd4c54b+_0x40267e)/_0x3d42d6));
for(_0x40267e=0x0;
_0x40267e<_0x183895;
_0x40267e++)this['addSegment'](this['easeInOut'](_0x1ed23e,0x0,_0x40267e/_0x183895),this['easeInOut'](0x0,_0x26f402,(_0xd4c54b+_0x11757c+_0x40267e)/_0x3d42d6));
this['segmentPoints']=[{
'x':0x0,'y':0x0
}],this['segmentMaxY']=this['segmentMinY']=this['segmentMaxX']=this['segmentMinX']=0x0,this['segmentMapXMax']=0.8*this['newSegmentContainerSize']['width'],this['segmentMapYMax']=0.8*this['newSegmentContainerSize']['height'];
for(_0xd4c54b=0x1;
_0xd4c54b<this['segmentRotations']['length'];
_0xd4c54b++)_0x11757c=(this['segmentRotations'][_0xd4c54b]+this['trackRotation'])*(Math['PI']/0xb4),this['segmentPoints']['push']({
'x':this['segmentPoints'][_0xd4c54b-0x1]['x']+Math['sin'](_0x11757c),'y':this['segmentPoints'][_0xd4c54b-0x1]['y']-Math['cos'](_0x11757c)
}),this['updateSegmentXY'](this['segmentPoints'][_0xd4c54b]);
this['segmentHorLength']=this['segmentMaxX']-this['segmentMinX'],this['segmentVerLength']=this['segmentMaxY']-this['segmentMinY'],_0xd4c54b=this['segmentMapXMax']/this['segmentMapYMax'],_0x11757c=this['segmentHorLength']/this['segmentVerLength'],this['segmentMapSizeMultiplier']=0x1,this['segmentMapSizeMultiplier']=_0xd4c54b<_0x11757c?this['segmentMapYMax']/this['segmentHorLength']:this['segmentMapXMax']/this['segmentVerLength'],0x1<this['segmentMapSizeMultiplier']&&(this['segmentMapSizeMultiplier']=0x1),this['segmentMapPos']={
'x':this['newSegmentContainerPos']['x']+0.5*this['newSegmentContainerSize']['width']-(this['segmentMinX']+0.5*this['segmentHorLength'])*this['segmentMapSizeMultiplier'],'y':this['newSegmentContainerPos']['y']+0.5*this['newSegmentContainerSize']['height']-(this['segmentMinY']+0.5*this['segmentVerLength'])*this['segmentMapSizeMultiplier']
};

},'addSegment':function(_0x28fab1,_0x28748a){
this['segmentRotation']+=0.24544562015*_0x28fab1,this['segmentRotations']['push'](this['segmentRotation']),this['segmentY']=_0x28748a,this['segmentYs']['push'](this['segmentY']);

},'callbackCurveDirectionUpdate':function(_0x14061b){
this['activeCurveDirectionButton']!=_0x14061b&&(this['activeCurveDirectionButton']=_0x14061b,this['activeCurveDirectionButton']['disableOverlay'](),this['buttonCurveDifficultyLeft']!=_0x14061b?this['buttonCurveDifficultyLeft']['enableOverlay']():this['buttonCurveDifficultyRight']['enableOverlay'](),this['updateSegmentTrack']());

},'updateMaintrack':function(){
this['segments']=[],this['maxY']=this['minY']=this['maxX']=this['minX']=0x0,this['mapXMax']=0.65*this['trackRectContainerSize']['width'],this['mapYMax']=0.65*this['trackRectContainerSize']['height'];
for(var _0x284639={
'x':0x0,'y':0x0
},_0x58bcd9=0x0,_0x3363da=0x0;
_0x3363da<this['trackSegmentRotations']['length'];
_0x3363da++){
var _0xc8df29=[];
_0xc8df29['push'](_0x284639);
for(var _0x18f2c5=0x1;
_0x18f2c5<this['trackSegmentRotations'][_0x3363da]['length'];
_0x18f2c5++){
var _0x58bcd9=this['trackSegmentRotations'][_0x3363da][_0x18f2c5],_0x5ebfeb=(_0x58bcd9+this['trackRotation'])*(Math['PI']/0xb4),_0x284639={
'x':_0x284639['x']+Math['sin'](_0x5ebfeb),'y':_0x284639['y']-Math['cos'](_0x5ebfeb)
};
_0xc8df29['push'](_0x284639),this['updateXY'](_0x284639);

}this['segments']['push'](_0xc8df29);

}_0xc8df29=[],_0xc8df29['push'](_0x284639);
for(_0x3363da=0x0;
_0x3363da<this['segmentRotations']['length'];
_0x3363da++)_0x5ebfeb=(_0x58bcd9+this['segmentRotations'][_0x3363da]+this['trackRotation'])*(Math['PI']/0xb4),_0x284639={
'x':_0x284639['x']+Math['sin'](_0x5ebfeb),'y':_0x284639['y']-Math['cos'](_0x5ebfeb)
},_0xc8df29['push'](_0x284639),this['updateXY'](_0x284639);
this['segments']['push'](_0xc8df29),this['horLength']=this['maxX']-this['minX'],this['verLength']=this['maxY']-this['minY'],this['sizeRatio']=this['mapXMax']/this['mapYMax'],this['mapRatio']=this['horLength']/this['verLength'],this['mapSizeMultiplier']=0x1,this['mapSizeMultiplier']=this['sizeRatio']>this['mapRatio']?this['mapYMax']/this['verLength']:this['mapXMax']/this['horLength'],this['mapPos']={
'x':this['trackRectContainerPos']['x']+0.5*this['trackRectContainerSize']['width']-(this['minX']+0.5*this['horLength'])*this['mapSizeMultiplier'],'y':this['trackRectContainerPos']['y']+0.5*this['trackRectContainerSize']['height']-(this['minY']+0.5*this['verLength'])*this['mapSizeMultiplier']
},this['updateHillPoints']();

},'updateHillPoints':function(){
if(0x0==this['trackSegmentYs']['length'])this['hillPoints']=[{
'x':this['hillRectContainerPos']['x'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
},{
'x':this['hillRectContainerPos']['x']+this['hillRectContainerSize']['width'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
}];
else{
for(var _0x11ef8a=0x0,_0xb7df36=0x0,_0x1d44e5=0x0,_0x437e15=0x0;
_0x437e15<this['trackSegmentYs']['length'];
_0x437e15++)for(var _0x3490da=this['trackSegmentYs'][_0x437e15],_0x3dfba7=0x0;
_0x3dfba7<_0x3490da['length'];
_0x3dfba7++){
var _0x4cbc7c=-_0x3490da[_0x3dfba7];
_0x4cbc7c>_0xb7df36&&(_0xb7df36=_0x4cbc7c),_0x4cbc7c<_0x11ef8a&&(_0x11ef8a=_0x4cbc7c),_0x1d44e5++;

}if(0x0==_0xb7df36-_0x11ef8a)this['hillPoints']=[{
'x':this['hillRectContainerPos']['x'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
},{
'x':this['hillRectContainerPos']['x']+this['hillRectContainerSize']['width'],'y':this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height']
}];
else{
var _0x5bdb18=this['hillRectContainerSize']['width']/_0x1d44e5,_0x11ef8a=_0xb7df36>Math['abs'](_0x11ef8a)?0.5*this['hillRectContainerSize']['height']/_0xb7df36:0.5*this['hillRectContainerSize']['height']/Math['abs'](_0x11ef8a);
this['hillPoints']=[];
for(var _0x1d44e5=0x0,_0xb7df36=this['hillRectContainerPos']['x'],_0x2e2b83=this['hillRectContainerPos']['y']+0.5*this['hillRectContainerSize']['height'],_0x437e15=0x0;
_0x437e15<this['trackSegmentYs']['length'];
_0x437e15++){
_0x3490da=this['trackSegmentYs'][_0x437e15];
for(_0x3dfba7=0x0;
_0x3dfba7<_0x3490da['length'];
_0x3dfba7++)_0x4cbc7c=-_0x3490da[_0x3dfba7],this['hillPoints']['push']({
'x':_0xb7df36+_0x1d44e5*_0x5bdb18,'y':_0x2e2b83+_0x11ef8a*_0x4cbc7c
}),_0x1d44e5++;

}
}
}
},'toInt':function(_0x11838c,_0x26e0fb){
if(null!==_0x11838c){
var _0x1af762=parseInt(_0x11838c,0xa);
if(!isNaN(_0x1af762))return _0x1af762;

}return this['toInt'](_0x26e0fb,0x0);

},'easeIn':function(_0x377ee0,_0x529b24,_0x2679f1){
return _0x377ee0+(_0x529b24-_0x377ee0)*Math['pow'](_0x2679f1,0x2);

},'easeOut':function(_0x2e086b,_0x5d2e42,_0x10391e){
return _0x2e086b+(_0x5d2e42-_0x2e086b)*(0x1-Math['pow'](0x1-_0x10391e,0x2));

},'easeInOut':function(_0x55315f,_0x211941,_0x2be59b){
return _0x55315f+(_0x211941-_0x55315f)*(-Math['cos'](_0x2be59b*Math['PI'])/0x2+0.5);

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

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.patches.fps-limit-patch','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.io.steering-wheel','plugins.data.vector','plugins.data.color-rgb','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.transitions.grid','game.data.level-data','game.utilities.name-and-avatar','game.levels.opening','game.levels.title','game.levels.game','game.levels.track-creator')['defines'](function(){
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
'name':'MJS-Kart-Racing-Pro','version':'1.0.0','frameworkVersion':'1.0.17','sessionData':{

},'io':null,'paused':![],'tweens':null,'entitiesZIndex':{
'Controller':0x0,'Game':0x64,'UI':0x12c,'Popup':0x190,'Tutorial':0x1f4,'RVMessage':0x226,'Debug':0x258
},'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),this['finalize'](),ig['input']['bind'](ig['KEY']['LEFT_ARROW'],'left'),ig['input']['bind'](ig['KEY']['RIGHT_ARROW'],'right'),ig['input']['bind'](ig['KEY']['A'],'left'),ig['input']['bind'](ig['KEY']['D'],'right'),this['transitionGrid']=new Grid(),this['firstLoad']=!![],this['gameEnded']=![],this['trackCount']=0x1,this['initGameData'](),ig['system']['halfWidth']=ig['system']['width']*0.5|0x0,ig['system']['halfHeight']=ig['system']['height']*0.5|0x0,ig['steeringWheel']=new ig['SteeringWheelInput'](),ig['steeringWheel']['start']();

},'initGameData':function(){
this['levelData']=new LevelData();

},'initData':function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'highScore':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x4d50c1=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x4d50c1,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x4d50c1);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x2fc23c){
console['log'](_0x2fc23c);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats'](),this['director']=new ig['Director'](this,[LevelOpening,LevelTitle,LevelGame]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x3dd35f){
console['log'](_0x3dd35f),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

}else this['director']['loadLevel'](this['director']['currentLevel']);
(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled'])&&this['spawnEntity'](EntityPointerSelector,0x32,0x32),ig['soundHandler']['bgmPlayer']['volume'](ig['game']['load']('music')),ig['soundHandler']['sfxPlayer']['volume'](ig['game']['load']('sound'));

},'showRewardedVideo':function(){
this['rewardedVideoResult'](!![]);

},'rewardedVideoResult':function(_0x8086de){
_0x8086de?ig['game']['gameController']['showRVSuccessfulMessage']():ig['game']['gameController']['showRVNotAvailableMessage']();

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

},'showOverlay':function(_0x5ae675){
for(i=0x0;
i<_0x5ae675['length'];
i++){
if($('#'+_0x5ae675[i]))$('#'+_0x5ae675[i])['show']();
if(document['getElementById'](_0x5ae675[i]))document['getElementById'](_0x5ae675[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x162fbc){
for(i=0x0;
i<_0x162fbc['length'];
i++){
if($('#'+_0x162fbc[i]))$('#'+_0x162fbc[i])['hide']();
if(document['getElementById'](_0x162fbc[i]))document['getElementById'](_0x162fbc[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['fpsCount'](),this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x584553=0x0;
_0x584553<this['entities']['length'];
_0x584553++){
this['entities'][_0x584553]['ignorePause']&&this['entities'][_0x584553]['update']();

}
},'checkWhilePaused':function(){
var _0x11cab3={

};
for(var _0x41e745=0x0;
_0x41e745<this['entities']['length'];
_0x41e745++){
var _0xf31813=this['entities'][_0x41e745];
if(_0xf31813['ignorePause']){
if(_0xf31813['type']==ig['Entity']['TYPE']['NONE']&&_0xf31813['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0xf31813['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0xb898ec={

},_0x492884=Math['floor'](_0xf31813['pos']['x']/this['cellSize']),_0xe73a74=Math['floor'](_0xf31813['pos']['y']/this['cellSize']),_0x58ea28=Math['floor']((_0xf31813['pos']['x']+_0xf31813['size']['x'])/this['cellSize'])+0x1,_0x41a5d8=Math['floor']((_0xf31813['pos']['y']+_0xf31813['size']['y'])/this['cellSize'])+0x1;
for(var _0x2fc957=_0x492884;
_0x2fc957<_0x58ea28;
_0x2fc957++){
for(var _0x2f707d=_0xe73a74;
_0x2f707d<_0x41a5d8;
_0x2f707d++){
if(!_0x11cab3[_0x2fc957])_0x11cab3[_0x2fc957]={

},_0x11cab3[_0x2fc957][_0x2f707d]=[_0xf31813];
else{
if(!_0x11cab3[_0x2fc957][_0x2f707d])_0x11cab3[_0x2fc957][_0x2f707d]=[_0xf31813];
else{
var _0x440991=_0x11cab3[_0x2fc957][_0x2f707d];
for(var _0x663db7=0x0;
_0x663db7<_0x440991['length'];
_0x663db7++){
_0xf31813['touches'](_0x440991[_0x663db7])&&!_0xb898ec[_0x440991[_0x663db7]['id']]&&(_0xb898ec[_0x440991[_0x663db7]['id']]=!![],ig['Entity']['checkPair'](_0xf31813,_0x440991[_0x663db7]));

}_0x440991['push'](_0xf31813);

}
}
}
}
}
}
},'draw':function(){
this['parent'](),this['dctf']();

},'fpsDraw':function(){
ig['system']['context']['save'](),ig['system']['context']['textAlign']='right',ig['system']['context']['font']='20px\x20archivo-black',ig['system']['context']['fillStyle']='#00ff00',ig['system']['context']['fillText'](ig['game']['fps'],ig['system']['width']-0x32,0x32),ig['system']['context']['restore']();

},'dctf':function(){
_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['$__']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x5f5db7,_0x27e9d0,_0x10ee66){
var _0x358c12=_0x5f5db7['canvas'];
_0x5f5db7['clearRect'](0x0,0x0,_0x27e9d0,_0x10ee66),_0x358c12['style']['display']='none',_0x358c12['offsetHeight'],_0x358c12['style']['display']='inherit';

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
},'debugCL':function(_0x5aa3b9){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x5aa3b9)):(this['debug']['length']<0x32?this['debug']['push'](_0x5aa3b9):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x5aa3b9)),this['debugLine']++),console['log'](_0x5aa3b9);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

}
}),ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x21ff2c=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x21ff2c,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x21ff2c,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
