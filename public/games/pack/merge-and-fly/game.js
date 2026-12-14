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
'SelectPlayer':'Select\x20Player','Win':'You\x20win!','Lose':'You\x20lose!','Score':'Score','Time':'Time','Settings':'SETTINGS','Shop':'SHOP','Persec':'/\x20SEC','Planes':'PLANES','Upgrades':'UPGRADES','Speed':'SPEED','Earnings':'EARNINGS','Career':'CAREER','TotalEarnings':'TOTAL\x20EARNINGS','EarningsPersec':'EARNING\x20PER\x20SEC.','OfflineEarningsMultiplier':'OFFLINE\x20EARNINGS\x20MULTIPLIER:','OfflineEarningsPersec':'OFFLINE\x20EARNINGS/SEC:','OfflineEarnings':'OFFLINE\x20EARNINGS','YouEarned':'YOU\x20EARNED','LevelUp':'LEVEL\x20UP','Rewards':'REWARDS','EarnedBooster':'BOOSTER','YouHaveEarned':'You\x20have\x20earned','BoosterSpeed':'a\x20SPEED\x20BOOST','BoosterSpeedDesc1':'Planes\x20are\x20faster','BoosterSpeedDesc2':'for\x20the\x20next\x2060\x20seconds!','BoosterEarnings':'an\x20EARNINGS\x20BOOST','BoosterEarningsDesc1':'Gain\x20more\x20money','BoosterEarningsDesc2':'for\x20the\x20next\x2060\x20seconds!','BoosterBonus':'a\x20COIN\x20BOOST!','BoosterBonusDesc1':'You\x20instantly\x20get','BoosterBonusDesc2':'extra\x20coins!','BoosterTimeskip':'a\x20TIME\x20SKIP!','BoosterTimeskipDesc1':'You\x20instantly\x20earn','BoosterTimeskipDesc2':'12\x20hours\x20worth\x20of\x20coins!','DiscoverHeader':'NEW\x20AIRPLANE','UnlockHeader':'AIRPLANE\x20UNLOCKED!','UnlockDesc1':'Now\x20you\x20are\x20able\x20to\x20buy','UnlockDesc2-1':'level\x20','UnlockDesc2-2':'\x20airplane','Tutorial-1-1':'Drag\x20a\x20plane\x20here','Tutorial-1-2':'','Tutorial-2-1':'Click\x20to','Tutorial-2-2':'recall\x20a\x20plane','Tutorial-3-1':'Click\x20to','Tutorial-3-2':'buy\x20a\x20plane','Tutorial-4-1':'Drag\x20like\x20planes','Tutorial-4-2':'to\x20merge','Tutorial-5-1':'Click\x20here','Tutorial-6-2':'for\x20the\x20shop','Tutorial-7-1':'Click\x20here','Tutorial-7-2':'to\x20buy','Tutorial-8-1':'Click\x20here','Tutorial-8-2':'to\x20browse','Tutorial-9-1':'Click\x20here','Tutorial-9-2':'for\x20upgrades'
},'Upgrades':{
'DiscountTitle':'AIRPLANE\x20DISCOUNT','DiscountDescription':'INCREASE\x20AIRPLANE\x20DISCOUNT','SpeedTitle':'SPEED\x20UP','SpeedDescription':'INCREASE\x20AIRPLANE\x20SPEED','EarningsTitle':'EARNINGS\x20UP','EarningsDescription':'INCREASE\x20AIRPLANE\x20EARNINGS','BoosterTitle':'BOOSTER\x20UP','BoosterDescription':'INCREASE\x20FUSION\x20PRIZES','DeliveryTitle':'DELIVERY\x20UP','DeliveryDescription':'REDUCE\x20TIMER','OfflineEarningsTitle':'OFFLINE\x20EARNINGS+','OfflineEarningsDescription':'INCREASE\x20MULTIPLIER','ParkingTitle':'MORE\x20PARKING','ParkingDescription':'STORE\x20MORE\x20PLANES','FairwayTitle':'MORE\x20FAIRWAYS','FairwayDescription':'FLY\x20MORE\x20PLANES'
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
var _0x3927b9=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x39417c=_0x3927b9['MobileAdInGamePreroll'],_0x3b46c5=_0x39417c+_0x3927b9['MobileAdInGamePreroll2'],_0x3927b9=_0x3b46c5+_0x3927b9['MobileAdInGamePreroll3'],_0x39efa7=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x39efa7);
_0x39efa7<=_0x39417c?this['selectedOverlayName']='MobileAdInGamePreroll':_0x39efa7<=_0x3b46c5?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x39efa7<=_0x3927b9&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x57973a){
var _0x9a2d11=_0x57973a,_0x184662=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x9a2d11+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x9a2d11--;
0x0>_0x9a2d11&&(clearInterval(_0x184662),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x6770df=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x132ba1=_0x6770df['MobileAdInGameHeader'],_0x384b09=_0x132ba1+_0x6770df['MobileAdInGameHeader2'],_0x6770df=_0x384b09+_0x6770df['MobileAdInGameHeader3'],_0x30414c=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x30414c);
_0x30414c<=_0x132ba1?this['selectedOverlayName']='MobileAdInGameHeader':_0x30414c<=_0x384b09?this['selectedOverlayName']='MobileAdInGameHeader2':_0x30414c<=_0x6770df&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0xd7d75b){
var _0x44c65e=setInterval(function(){
_0xd7d75b--;
0x0>_0xd7d75b&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x44c65e));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x246a24=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x591929=_0x246a24['MobileAdInGameFooter'],_0x384544=_0x591929+_0x246a24['MobileAdInGameFooter2'],_0x246a24=_0x384544+_0x246a24['MobileAdInGameFooter3'],_0x9b578c=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x9b578c);
_0x9b578c<=_0x591929?this['selectedOverlayName']='MobileAdInGameFooter':_0x9b578c<=_0x384544?this['selectedOverlayName']='MobileAdInGameFooter2':_0x9b578c<=_0x246a24&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x2a5277){
var _0x49a38e=setInterval(function(){
_0x2a5277--;
0x0>_0x2a5277&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x49a38e));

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
var _0x4b502c=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x444ee0=_0x4b502c['MobileAdInGameEnd'],_0x36f46d=_0x444ee0+_0x4b502c['MobileAdInGameEnd2'],_0x4b502c=_0x36f46d+_0x4b502c['MobileAdInGameEnd3'],_0x2fbedf=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2fbedf);
_0x2fbedf<=_0x444ee0?this['selectedOverlayName']='MobileAdInGameEnd':_0x2fbedf<=_0x36f46d?this['selectedOverlayName']='MobileAdInGameEnd2':_0x2fbedf<=_0x4b502c&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x5d0cb0){
var _0x41cbd6=_0x5d0cb0,_0x454ec0=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x41cbd6+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x41cbd6--;
0x0>_0x41cbd6&&(clearInterval(_0x454ec0),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x3f711e,_0x40c272){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x3f711e['document']?_0x40c272(_0x3f711e,!0x0):function(_0x16d57){
if(!_0x16d57['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x40c272(_0x16d57);

}:_0x40c272(_0x3f711e);

}('undefined'!=typeof window?window:this,function(_0x4ba0cd,_0x11b68f){
function _0x345be9(_0x4a41c4,_0x347900){
_0x347900=_0x347900||_0x33fe1b;
var _0x5a45e3=_0x347900['createElement']('script');
_0x5a45e3['text']=_0x4a41c4;
_0x347900['head']['appendChild'](_0x5a45e3)['parentNode']['removeChild'](_0x5a45e3);

}function _0x366db5(_0x4b191c){
var _0x8cad53=!!_0x4b191c&&'length'in _0x4b191c&&_0x4b191c['length'],_0x445b61=_0x86a106['type'](_0x4b191c);
return'function'!==_0x445b61&&!_0x86a106['isWindow'](_0x4b191c)&&('array'===_0x445b61||0x0===_0x8cad53||'number'==typeof _0x8cad53&&0x0<_0x8cad53&&_0x8cad53-0x1 in _0x4b191c);

}function _0xca6de9(_0x1d9f9c,_0x266d3c){
return _0x1d9f9c['nodeName']&&_0x1d9f9c['nodeName']['toLowerCase']()===_0x266d3c['toLowerCase']();

}function _0x1b5ace(_0x24d2e9,_0x374c08,_0x2b6865){
return _0x86a106['isFunction'](_0x374c08)?_0x86a106['grep'](_0x24d2e9,function(_0x679b74,_0xfbc546){
return!!_0x374c08['call'](_0x679b74,_0xfbc546,_0x679b74)!==_0x2b6865;

}):_0x374c08['nodeType']?_0x86a106['grep'](_0x24d2e9,function(_0x393549){
return _0x393549===_0x374c08!==_0x2b6865;

}):'string'!=typeof _0x374c08?_0x86a106['grep'](_0x24d2e9,function(_0x54a644){
return-0x1<_0xd854fe['call'](_0x374c08,_0x54a644)!==_0x2b6865;

}):_0x55e286['test'](_0x374c08)?_0x86a106['filter'](_0x374c08,_0x24d2e9,_0x2b6865):(_0x374c08=_0x86a106['filter'](_0x374c08,_0x24d2e9),_0x86a106['grep'](_0x24d2e9,function(_0x353960){
return-0x1<_0xd854fe['call'](_0x374c08,_0x353960)!==_0x2b6865&&0x1===_0x353960['nodeType'];

}));

}function _0x992ac5(_0x480244,_0x396dab){
for(;
(_0x480244=_0x480244[_0x396dab])&&0x1!==_0x480244['nodeType'];
);
return _0x480244;

}function _0x446b27(_0x19bde2){
return _0x19bde2;

}function _0x41c44c(_0x4b9de1){
throw _0x4b9de1;

}function _0x1eb062(_0xa0973,_0x5bf6ba,_0x2fdd36,_0x1fc489){
var _0x35825e;
try{
_0xa0973&&_0x86a106['isFunction'](_0x35825e=_0xa0973['promise'])?_0x35825e['call'](_0xa0973)['done'](_0x5bf6ba)['fail'](_0x2fdd36):_0xa0973&&_0x86a106['isFunction'](_0x35825e=_0xa0973['then'])?_0x35825e['call'](_0xa0973,_0x5bf6ba,_0x2fdd36):_0x5bf6ba['apply'](void 0x0,[_0xa0973]['slice'](_0x1fc489));

}catch(_0x1ccdf1){
_0x2fdd36['apply'](void 0x0,[_0x1ccdf1]);

}
}function _0x11aa5a(){
_0x33fe1b['removeEventListener']('DOMContentLoaded',_0x11aa5a);
_0x4ba0cd['removeEventListener']('load',_0x11aa5a);
_0x86a106['ready']();

}function _0x10fe5a(){
this['expando']=_0x86a106['expando']+_0x10fe5a['uid']++;

}function _0x47c401(_0xe77260,_0x24f1ab,_0x5dcaa4){
var _0x5ef705;
if(void 0x0===_0x5dcaa4&&0x1===_0xe77260['nodeType'])if(_0x5ef705='data-'+_0x24f1ab['replace'](_0x260695,'-$&')['toLowerCase'](),_0x5dcaa4=_0xe77260['getAttribute'](_0x5ef705),'string'==typeof _0x5dcaa4){
try{
_0x5dcaa4='true'===_0x5dcaa4||'false'!==_0x5dcaa4&&('null'===_0x5dcaa4?null:_0x5dcaa4===+_0x5dcaa4+''?+_0x5dcaa4:_0x583cc6['test'](_0x5dcaa4)?JSON['parse'](_0x5dcaa4):_0x5dcaa4);

}catch(_0xfdfb07){

}_0x264b3d['set'](_0xe77260,_0x24f1ab,_0x5dcaa4);

}else _0x5dcaa4=void 0x0;
return _0x5dcaa4;

}function _0x1f19ab(_0x3fd57a,_0x52c513,_0x5426d1,_0x17a934){
var _0x28df5e,_0x3cd910=0x1,_0x2242fb=0x14,_0x57abbe=_0x17a934?function(){
return _0x17a934['cur']();

}:function(){
return _0x86a106['css'](_0x3fd57a,_0x52c513,'');

},_0x31d403=_0x57abbe(),_0x11b665=_0x5426d1&&_0x5426d1[0x3]||(_0x86a106['cssNumber'][_0x52c513]?'':'px'),_0x127d61=(_0x86a106['cssNumber'][_0x52c513]||'px'!==_0x11b665&&+_0x31d403)&&_0x50d10d['exec'](_0x86a106['css'](_0x3fd57a,_0x52c513));
if(_0x127d61&&_0x127d61[0x3]!==_0x11b665){
_0x11b665=_0x11b665||_0x127d61[0x3];
_0x5426d1=_0x5426d1||[];
_0x127d61=+_0x31d403||0x1;
do _0x3cd910=_0x3cd910||'.5',_0x127d61/=_0x3cd910,_0x86a106['style'](_0x3fd57a,_0x52c513,_0x127d61+_0x11b665);
while(_0x3cd910!==(_0x3cd910=_0x57abbe()/_0x31d403)&&0x1!==_0x3cd910&&--_0x2242fb);

}return _0x5426d1&&(_0x127d61=+_0x127d61||+_0x31d403||0x0,_0x28df5e=_0x5426d1[0x1]?_0x127d61+(_0x5426d1[0x1]+0x1)*_0x5426d1[0x2]:+_0x5426d1[0x2],_0x17a934&&(_0x17a934['unit']=_0x11b665,_0x17a934['start']=_0x127d61,_0x17a934['end']=_0x28df5e)),_0x28df5e;

}function _0x21a7ac(_0x23a03a,_0x2198cb){
for(var _0x441c72,_0x4e9dd7,_0x2543f8=[],_0x173fb8=0x0,_0x129b12=_0x23a03a['length'];
_0x173fb8<_0x129b12;
_0x173fb8++)if(_0x4e9dd7=_0x23a03a[_0x173fb8],_0x4e9dd7['style'])if(_0x441c72=_0x4e9dd7['style']['display'],_0x2198cb){
if('none'===_0x441c72&&(_0x2543f8[_0x173fb8]=_0xbd90fc['get'](_0x4e9dd7,'display')||null,_0x2543f8[_0x173fb8]||(_0x4e9dd7['style']['display']='')),''===_0x4e9dd7['style']['display']&&_0x21c5f2(_0x4e9dd7)){
_0x441c72=_0x2543f8;
var _0xa3940=_0x173fb8,_0x50dd28,_0x1f5b55=void 0x0;
_0x50dd28=_0x4e9dd7['ownerDocument'];
var _0x33a6e1=_0x4e9dd7['nodeName'];
_0x50dd28=(_0x4e9dd7=_0x3f7867[_0x33a6e1])?_0x4e9dd7:(_0x1f5b55=_0x50dd28['body']['appendChild'](_0x50dd28['createElement'](_0x33a6e1)),_0x4e9dd7=_0x86a106['css'](_0x1f5b55,'display'),_0x1f5b55['parentNode']['removeChild'](_0x1f5b55),'none'===_0x4e9dd7&&(_0x4e9dd7='block'),_0x3f7867[_0x33a6e1]=_0x4e9dd7,_0x4e9dd7);
_0x441c72[_0xa3940]=_0x50dd28;

}
}else'none'!==_0x441c72&&(_0x2543f8[_0x173fb8]='none',_0xbd90fc['set'](_0x4e9dd7,'display',_0x441c72));
for(_0x173fb8=0x0;
_0x173fb8<_0x129b12;
_0x173fb8++)null!=_0x2543f8[_0x173fb8]&&(_0x23a03a[_0x173fb8]['style']['display']=_0x2543f8[_0x173fb8]);
return _0x23a03a;

}function _0x53a5df(_0x183e72,_0x27d9b9){
var _0x27d03a;
return _0x27d03a='undefined'!=typeof _0x183e72['getElementsByTagName']?_0x183e72['getElementsByTagName'](_0x27d9b9||'*'):'undefined'!=typeof _0x183e72['querySelectorAll']?_0x183e72['querySelectorAll'](_0x27d9b9||'*'):[],void 0x0===_0x27d9b9||_0x27d9b9&&_0xca6de9(_0x183e72,_0x27d9b9)?_0x86a106['merge']([_0x183e72],_0x27d03a):_0x27d03a;

}function _0xc35ee5(_0x5a7067,_0xe3f6ee){
for(var _0x59d667=0x0,_0x13e31f=_0x5a7067['length'];
_0x59d667<_0x13e31f;
_0x59d667++)_0xbd90fc['set'](_0x5a7067[_0x59d667],'globalEval',!_0xe3f6ee||_0xbd90fc['get'](_0xe3f6ee[_0x59d667],'globalEval'));

}function _0x5e220e(_0x1acf43,_0x1a3b60,_0x272c74,_0x4d97a0,_0x20f75a){
for(var _0x43b364,_0x29b761,_0x10dbc3,_0x5f386e,_0x4da839=_0x1a3b60['createDocumentFragment'](),_0x36eff9=[],_0x4464c5=0x0,_0x346288=_0x1acf43['length'];
_0x4464c5<_0x346288;
_0x4464c5++)if(_0x43b364=_0x1acf43[_0x4464c5],_0x43b364||0x0===_0x43b364)if('object'===_0x86a106['type'](_0x43b364))_0x86a106['merge'](_0x36eff9,_0x43b364['nodeType']?[_0x43b364]:_0x43b364);
else if(_0x471c4f['test'](_0x43b364)){
_0x29b761=_0x29b761||_0x4da839['appendChild'](_0x1a3b60['createElement']('div'));
_0x10dbc3=(_0x380cf3['exec'](_0x43b364)||['',''])[0x1]['toLowerCase']();
_0x10dbc3=_0x6175f5[_0x10dbc3]||_0x6175f5['_default'];
_0x29b761['innerHTML']=_0x10dbc3[0x1]+_0x86a106['htmlPrefilter'](_0x43b364)+_0x10dbc3[0x2];
for(_0x10dbc3=_0x10dbc3[0x0];
_0x10dbc3--;
)_0x29b761=_0x29b761['lastChild'];
_0x86a106['merge'](_0x36eff9,_0x29b761['childNodes']);
_0x29b761=_0x4da839['firstChild'];
_0x29b761['textContent']='';

}else _0x36eff9['push'](_0x1a3b60['createTextNode'](_0x43b364));
_0x4da839['textContent']='';
for(_0x4464c5=0x0;
_0x43b364=_0x36eff9[_0x4464c5++];
)if(_0x4d97a0&&-0x1<_0x86a106['inArray'](_0x43b364,_0x4d97a0))_0x20f75a&&_0x20f75a['push'](_0x43b364);
else if(_0x5f386e=_0x86a106['contains'](_0x43b364['ownerDocument'],_0x43b364),_0x29b761=_0x53a5df(_0x4da839['appendChild'](_0x43b364),'script'),_0x5f386e&&_0xc35ee5(_0x29b761),_0x272c74)for(_0x10dbc3=0x0;
_0x43b364=_0x29b761[_0x10dbc3++];
)_0x2d9d68['test'](_0x43b364['type']||'')&&_0x272c74['push'](_0x43b364);
return _0x4da839;

}function _0x2e9fc6(){
return!0x0;

}function _0x3d817f(){
return!0x1;

}function _0x21daed(){
try{
return _0x33fe1b['activeElement'];

}catch(_0x1f9b75){

}
}function _0x17afea(_0x4d82c1,_0x57329a,_0x5334fc,_0x2de980,_0xf347bb,_0x57e514){
var _0x23ce9c,_0x1731ca;
if('object'==typeof _0x57329a){
'string'!=typeof _0x5334fc&&(_0x2de980=_0x2de980||_0x5334fc,_0x5334fc=void 0x0);
for(_0x1731ca in _0x57329a)_0x17afea(_0x4d82c1,_0x1731ca,_0x5334fc,_0x2de980,_0x57329a[_0x1731ca],_0x57e514);
return _0x4d82c1;

}if(null==_0x2de980&&null==_0xf347bb?(_0xf347bb=_0x5334fc,_0x2de980=_0x5334fc=void 0x0):null==_0xf347bb&&('string'==typeof _0x5334fc?(_0xf347bb=_0x2de980,_0x2de980=void 0x0):(_0xf347bb=_0x2de980,_0x2de980=_0x5334fc,_0x5334fc=void 0x0)),!0x1===_0xf347bb)_0xf347bb=_0x3d817f;
else if(!_0xf347bb)return _0x4d82c1;
return 0x1===_0x57e514&&(_0x23ce9c=_0xf347bb,_0xf347bb=function(_0xc8108d){
return _0x86a106()['off'](_0xc8108d),_0x23ce9c['apply'](this,arguments);

},_0xf347bb['guid']=_0x23ce9c['guid']||(_0x23ce9c['guid']=_0x86a106['guid']++)),_0x4d82c1['each'](function(){
_0x86a106['event']['add'](this,_0x57329a,_0xf347bb,_0x2de980,_0x5334fc);

});

}function _0x12d2bf(_0xe2b349,_0x34e4f0){
return _0xca6de9(_0xe2b349,'table')&&_0xca6de9(0xb!==_0x34e4f0['nodeType']?_0x34e4f0:_0x34e4f0['firstChild'],'tr')?_0x86a106('>tbody',_0xe2b349)[0x0]||_0xe2b349:_0xe2b349;

}function _0x2ae989(_0x2b501d){
return _0x2b501d['type']=(null!==_0x2b501d['getAttribute']('type'))+'/'+_0x2b501d['type'],_0x2b501d;

}function _0x35eda2(_0x5ae6b0){
var _0x5ed709=_0x431fe1['exec'](_0x5ae6b0['type']);
return _0x5ed709?_0x5ae6b0['type']=_0x5ed709[0x1]:_0x5ae6b0['removeAttribute']('type'),_0x5ae6b0;

}function _0x5c58b0(_0x4d0591,_0x5016d4){
var _0x53463d,_0x4f7e30,_0x3e64f2,_0x497fd9,_0x229dc6,_0x54a589;
if(0x1===_0x5016d4['nodeType']){
if(_0xbd90fc['hasData'](_0x4d0591)&&(_0x53463d=_0xbd90fc['access'](_0x4d0591),_0x4f7e30=_0xbd90fc['set'](_0x5016d4,_0x53463d),_0x54a589=_0x53463d['events']))for(_0x3e64f2 in(delete _0x4f7e30['handle'],_0x4f7e30['events']={

},_0x54a589)){
_0x53463d=0x0;
for(_0x4f7e30=_0x54a589[_0x3e64f2]['length'];
_0x53463d<_0x4f7e30;
_0x53463d++)_0x86a106['event']['add'](_0x5016d4,_0x3e64f2,_0x54a589[_0x3e64f2][_0x53463d]);

}_0x264b3d['hasData'](_0x4d0591)&&(_0x497fd9=_0x264b3d['access'](_0x4d0591),_0x229dc6=_0x86a106['extend']({

},_0x497fd9),_0x264b3d['set'](_0x5016d4,_0x229dc6));

}
}function _0x368a0f(_0x22ce30,_0xb812d7,_0x3ee804,_0x1a3ec0){
_0xb812d7=_0x106868['apply']([],_0xb812d7);
var _0x109017,_0x546f30,_0xeb3fe8,_0x430f33,_0x288669=0x0,_0x220aec=_0x22ce30['length'],_0x81a88c=_0x220aec-0x1,_0x5ad4b7=_0xb812d7[0x0],_0x4057ce=_0x86a106['isFunction'](_0x5ad4b7);
if(_0x4057ce||0x1<_0x220aec&&'string'==typeof _0x5ad4b7&&!_0x26c785['checkClone']&&_0x3c9b25['test'](_0x5ad4b7))return _0x22ce30['each'](function(_0x318bf9){
var _0x3d5fb0=_0x22ce30['eq'](_0x318bf9);
_0x4057ce&&(_0xb812d7[0x0]=_0x5ad4b7['call'](this,_0x318bf9,_0x3d5fb0['html']()));
_0x368a0f(_0x3d5fb0,_0xb812d7,_0x3ee804,_0x1a3ec0);

});
if(_0x220aec&&(_0x109017=_0x5e220e(_0xb812d7,_0x22ce30[0x0]['ownerDocument'],!0x1,_0x22ce30,_0x1a3ec0),_0x546f30=_0x109017['firstChild'],0x1===_0x109017['childNodes']['length']&&(_0x109017=_0x546f30),_0x546f30||_0x1a3ec0)){
_0x546f30=_0x86a106['map'](_0x53a5df(_0x109017,'script'),_0x2ae989);
for(_0xeb3fe8=_0x546f30['length'];
_0x288669<_0x220aec;
_0x288669++)_0x430f33=_0x109017,_0x288669!==_0x81a88c&&(_0x430f33=_0x86a106['clone'](_0x430f33,!0x0,!0x0),_0xeb3fe8&&_0x86a106['merge'](_0x546f30,_0x53a5df(_0x430f33,'script'))),_0x3ee804['call'](_0x22ce30[_0x288669],_0x430f33,_0x288669);
if(_0xeb3fe8){
_0x109017=_0x546f30[_0x546f30['length']-0x1]['ownerDocument'];
_0x86a106['map'](_0x546f30,_0x35eda2);
for(_0x288669=0x0;
_0x288669<_0xeb3fe8;
_0x288669++)_0x430f33=_0x546f30[_0x288669],_0x2d9d68['test'](_0x430f33['type']||'')&&!_0xbd90fc['access'](_0x430f33,'globalEval')&&_0x86a106['contains'](_0x109017,_0x430f33)&&(_0x430f33['src']?_0x86a106['_evalUrl']&&_0x86a106['_evalUrl'](_0x430f33['src']):_0x345be9(_0x430f33['textContent']['replace'](_0x3203c4,''),_0x109017));

}
}return _0x22ce30;

}function _0x5b65a7(_0x347cfc,_0x7127ef,_0x279289){
for(var _0x3480bb=_0x7127ef?_0x86a106['filter'](_0x7127ef,_0x347cfc):_0x347cfc,_0x8e4b18=0x0;
null!=(_0x7127ef=_0x3480bb[_0x8e4b18]);
_0x8e4b18++)_0x279289||0x1!==_0x7127ef['nodeType']||_0x86a106['cleanData'](_0x53a5df(_0x7127ef)),_0x7127ef['parentNode']&&(_0x279289&&_0x86a106['contains'](_0x7127ef['ownerDocument'],_0x7127ef)&&_0xc35ee5(_0x53a5df(_0x7127ef,'script')),_0x7127ef['parentNode']['removeChild'](_0x7127ef));
return _0x347cfc;

}function _0x2a4d98(_0x74016d,_0x554359,_0x33f0fd){
var _0x564a34,_0x5c2450,_0x15cb38,_0x40aaac,_0x211b79=_0x74016d['style'];
return _0x33f0fd=_0x33f0fd||_0x3c65e6(_0x74016d),_0x33f0fd&&(_0x40aaac=_0x33f0fd['getPropertyValue'](_0x554359)||_0x33f0fd[_0x554359],''!==_0x40aaac||_0x86a106['contains'](_0x74016d['ownerDocument'],_0x74016d)||(_0x40aaac=_0x86a106['style'](_0x74016d,_0x554359)),!_0x26c785['pixelMarginRight']()&&_0xc65c56['test'](_0x40aaac)&&_0x568675['test'](_0x554359)&&(_0x564a34=_0x211b79['width'],_0x5c2450=_0x211b79['minWidth'],_0x15cb38=_0x211b79['maxWidth'],_0x211b79['minWidth']=_0x211b79['maxWidth']=_0x211b79['width']=_0x40aaac,_0x40aaac=_0x33f0fd['width'],_0x211b79['width']=_0x564a34,_0x211b79['minWidth']=_0x5c2450,_0x211b79['maxWidth']=_0x15cb38)),void 0x0!==_0x40aaac?_0x40aaac+'':_0x40aaac;

}function _0x308b6d(_0x44020e,_0x266eb4){
return{
'get':function(){
return _0x44020e()?void delete this['get']:(this['get']=_0x266eb4)['apply'](this,arguments);

}
};

}function _0x1cdcf5(_0x5b26c6){
var _0x1d3ac5=_0x86a106['cssProps'][_0x5b26c6];
if(!_0x1d3ac5){
var _0x1d3ac5=_0x86a106['cssProps'],_0x40ede2;
_0xec1689:if(_0x40ede2=_0x5b26c6,!(_0x40ede2 in _0x489878)){
for(var _0x554a82=_0x40ede2[0x0]['toUpperCase']()+_0x40ede2['slice'](0x1),_0x5abb13=_0x5074c0['length'];
_0x5abb13--;
)if(_0x40ede2=_0x5074c0[_0x5abb13]+_0x554a82,_0x40ede2 in _0x489878)break _0xec1689;
_0x40ede2=void 0x0;

}_0x1d3ac5=_0x1d3ac5[_0x5b26c6]=_0x40ede2||_0x5b26c6;

}return _0x1d3ac5;

}function _0x4a070c(_0x344756,_0x5830b0,_0x4af036){
return(_0x344756=_0x50d10d['exec'](_0x5830b0))?Math['max'](0x0,_0x344756[0x2]-(_0x4af036||0x0))+(_0x344756[0x3]||'px'):_0x5830b0;

}function _0x1f4c75(_0xf47318,_0x178273,_0x4b9a6a,_0x2bdd7b,_0x5b0ed8){
var _0x1b36e2=0x0;
for(_0x178273=_0x4b9a6a===(_0x2bdd7b?'border':'content')?0x4:'width'===_0x178273?0x1:0x0;
0x4>_0x178273;
_0x178273+=0x2)'margin'===_0x4b9a6a&&(_0x1b36e2+=_0x86a106['css'](_0xf47318,_0x4b9a6a+_0x3bda4a[_0x178273],!0x0,_0x5b0ed8)),_0x2bdd7b?('content'===_0x4b9a6a&&(_0x1b36e2-=_0x86a106['css'](_0xf47318,'padding'+_0x3bda4a[_0x178273],!0x0,_0x5b0ed8)),'margin'!==_0x4b9a6a&&(_0x1b36e2-=_0x86a106['css'](_0xf47318,'border'+_0x3bda4a[_0x178273]+'Width',!0x0,_0x5b0ed8))):(_0x1b36e2+=_0x86a106['css'](_0xf47318,'padding'+_0x3bda4a[_0x178273],!0x0,_0x5b0ed8),'padding'!==_0x4b9a6a&&(_0x1b36e2+=_0x86a106['css'](_0xf47318,'border'+_0x3bda4a[_0x178273]+'Width',!0x0,_0x5b0ed8)));
return _0x1b36e2;

}function _0x31c0d3(_0x5149ac,_0x30ef32,_0x32400a){
var _0x190e4b,_0x5031bf=_0x3c65e6(_0x5149ac),_0x3dab93=_0x2a4d98(_0x5149ac,_0x30ef32,_0x5031bf),_0x13b8db='border-box'===_0x86a106['css'](_0x5149ac,'boxSizing',!0x1,_0x5031bf);
return _0xc65c56['test'](_0x3dab93)?_0x3dab93:(_0x190e4b=_0x13b8db&&(_0x26c785['boxSizingReliable']()||_0x3dab93===_0x5149ac['style'][_0x30ef32]),'auto'===_0x3dab93&&(_0x3dab93=_0x5149ac['offset'+_0x30ef32[0x0]['toUpperCase']()+_0x30ef32['slice'](0x1)]),_0x3dab93=parseFloat(_0x3dab93)||0x0,_0x3dab93+_0x1f4c75(_0x5149ac,_0x30ef32,_0x32400a||(_0x13b8db?'border':'content'),_0x190e4b,_0x5031bf)+'px');

}function _0x5496e2(_0x5b9d2b,_0x1c6353,_0x4fc792,_0x19acf5,_0x13932a){
return new _0x5496e2['prototype']['init'](_0x5b9d2b,_0x1c6353,_0x4fc792,_0x19acf5,_0x13932a);

}function _0x2dc012(){
_0x8e5aae&&(!0x1===_0x33fe1b['hidden']&&_0x4ba0cd['requestAnimationFrame']?_0x4ba0cd['requestAnimationFrame'](_0x2dc012):_0x4ba0cd['setTimeout'](_0x2dc012,_0x86a106['fx']['interval']),_0x86a106['fx']['tick']());

}function _0x2ad8fb(){
return _0x4ba0cd['setTimeout'](function(){
_0x92f9c5=void 0x0;

}),_0x92f9c5=_0x86a106['now']();

}function _0xd609cf(_0x3b3b8a,_0xb8f097){
var _0x3fe78e,_0x369276=0x0,_0x231a1b={
'height':_0x3b3b8a
};
for(_0xb8f097=_0xb8f097?0x1:0x0;
0x4>_0x369276;
_0x369276+=0x2-_0xb8f097)_0x3fe78e=_0x3bda4a[_0x369276],_0x231a1b['margin'+_0x3fe78e]=_0x231a1b['padding'+_0x3fe78e]=_0x3b3b8a;
return _0xb8f097&&(_0x231a1b['opacity']=_0x231a1b['width']=_0x3b3b8a),_0x231a1b;

}function _0x195be9(_0x3171d2,_0x19075d,_0x7282eb){
for(var _0x522702,_0xc4860e=(_0x196e0a['tweeners'][_0x19075d]||[])['concat'](_0x196e0a['tweeners']['*']),_0x154ddb=0x0,_0x4e9fbe=_0xc4860e['length'];
_0x154ddb<_0x4e9fbe;
_0x154ddb++)if(_0x522702=_0xc4860e[_0x154ddb]['call'](_0x7282eb,_0x19075d,_0x3171d2))return _0x522702;

}function _0x196e0a(_0x4f33a5,_0x3ab393,_0x2763ef){
var _0x624c98,_0xf8e991,_0x202fdb=0x0,_0x586f53=_0x196e0a['prefilters']['length'],_0x232f74=_0x86a106['Deferred']()['always'](function(){
delete _0x4153d2['elem'];

}),_0x4153d2=function(){
if(_0xf8e991)return!0x1;
for(var _0x588b48=_0x92f9c5||_0x2ad8fb(),_0x588b48=Math['max'](0x0,_0x3d1a04['startTime']+_0x3d1a04['duration']-_0x588b48),_0x558453=0x1-(_0x588b48/_0x3d1a04['duration']||0x0),_0x10e364=0x0,_0x59db8f=_0x3d1a04['tweens']['length'];
_0x10e364<_0x59db8f;
_0x10e364++)_0x3d1a04['tweens'][_0x10e364]['run'](_0x558453);
return _0x232f74['notifyWith'](_0x4f33a5,[_0x3d1a04,_0x558453,_0x588b48]),0x1>_0x558453&&_0x59db8f?_0x588b48:(_0x59db8f||_0x232f74['notifyWith'](_0x4f33a5,[_0x3d1a04,0x1,0x0]),_0x232f74['resolveWith'](_0x4f33a5,[_0x3d1a04]),!0x1);

},_0x3d1a04=_0x232f74['promise']({
'elem':_0x4f33a5,'props':_0x86a106['extend']({

},_0x3ab393),'opts':_0x86a106['extend'](!0x0,{
'specialEasing':{

},'easing':_0x86a106['easing']['_default']
},_0x2763ef),'originalProperties':_0x3ab393,'originalOptions':_0x2763ef,'startTime':_0x92f9c5||_0x2ad8fb(),'duration':_0x2763ef['duration'],'tweens':[],'createTween':function(_0x1d031a,_0x48b444){
var _0x11d625=_0x86a106['Tween'](_0x4f33a5,_0x3d1a04['opts'],_0x1d031a,_0x48b444,_0x3d1a04['opts']['specialEasing'][_0x1d031a]||_0x3d1a04['opts']['easing']);
return _0x3d1a04['tweens']['push'](_0x11d625),_0x11d625;

},'stop':function(_0x1f1706){
var _0x1dac12=0x0,_0x5115ad=_0x1f1706?_0x3d1a04['tweens']['length']:0x0;
if(_0xf8e991)return this;
for(_0xf8e991=!0x0;
_0x1dac12<_0x5115ad;
_0x1dac12++)_0x3d1a04['tweens'][_0x1dac12]['run'](0x1);
return _0x1f1706?(_0x232f74['notifyWith'](_0x4f33a5,[_0x3d1a04,0x1,0x0]),_0x232f74['resolveWith'](_0x4f33a5,[_0x3d1a04,_0x1f1706])):_0x232f74['rejectWith'](_0x4f33a5,[_0x3d1a04,_0x1f1706]),this;

}
});
_0x3ab393=_0x3d1a04['props'];
_0x2763ef=_0x3d1a04['opts']['specialEasing'];
var _0x454726,_0x1478c4,_0x38bddb,_0x1ca82a;
for(_0x624c98 in _0x3ab393)if(_0x454726=_0x86a106['camelCase'](_0x624c98),_0x1478c4=_0x2763ef[_0x454726],_0x38bddb=_0x3ab393[_0x624c98],Array['isArray'](_0x38bddb)&&(_0x1478c4=_0x38bddb[0x1],_0x38bddb=_0x3ab393[_0x624c98]=_0x38bddb[0x0]),_0x624c98!==_0x454726&&(_0x3ab393[_0x454726]=_0x38bddb,delete _0x3ab393[_0x624c98]),_0x1ca82a=_0x86a106['cssHooks'][_0x454726],_0x1ca82a&&'expand'in _0x1ca82a)for(_0x624c98 in(_0x38bddb=_0x1ca82a['expand'](_0x38bddb),delete _0x3ab393[_0x454726],_0x38bddb))_0x624c98 in _0x3ab393||(_0x3ab393[_0x624c98]=_0x38bddb[_0x624c98],_0x2763ef[_0x624c98]=_0x1478c4);
else _0x2763ef[_0x454726]=_0x1478c4;
for(;
_0x202fdb<_0x586f53;
_0x202fdb++)if(_0x624c98=_0x196e0a['prefilters'][_0x202fdb]['call'](_0x3d1a04,_0x4f33a5,_0x3ab393,_0x3d1a04['opts']))return _0x86a106['isFunction'](_0x624c98['stop'])&&(_0x86a106['_queueHooks'](_0x3d1a04['elem'],_0x3d1a04['opts']['queue'])['stop']=_0x86a106['proxy'](_0x624c98['stop'],_0x624c98)),_0x624c98;
return _0x86a106['map'](_0x3ab393,_0x195be9,_0x3d1a04),_0x86a106['isFunction'](_0x3d1a04['opts']['start'])&&_0x3d1a04['opts']['start']['call'](_0x4f33a5,_0x3d1a04),_0x3d1a04['progress'](_0x3d1a04['opts']['progress'])['done'](_0x3d1a04['opts']['done'],_0x3d1a04['opts']['complete'])['fail'](_0x3d1a04['opts']['fail'])['always'](_0x3d1a04['opts']['always']),_0x86a106['fx']['timer'](_0x86a106['extend'](_0x4153d2,{
'elem':_0x4f33a5,'anim':_0x3d1a04,'queue':_0x3d1a04['opts']['queue']
})),_0x3d1a04;

}function _0x419ed2(_0x2ef74e){
return(_0x2ef74e['match'](_0x342fb3)||[])['join']('\x20');

}function _0x57436f(_0x1d40d4){
return _0x1d40d4['getAttribute']&&_0x1d40d4['getAttribute']('class')||'';

}function _0x4bea00(_0x586fe2,_0x4d1352,_0x537648,_0xe24537){
var _0x6f8cf7;
if(Array['isArray'](_0x4d1352))_0x86a106['each'](_0x4d1352,function(_0x196a2f,_0x463f39){
_0x537648||_0x5be0f5['test'](_0x586fe2)?_0xe24537(_0x586fe2,_0x463f39):_0x4bea00(_0x586fe2+'['+('object'==typeof _0x463f39&&null!=_0x463f39?_0x196a2f:'')+']',_0x463f39,_0x537648,_0xe24537);

});
else if(_0x537648||'object'!==_0x86a106['type'](_0x4d1352))_0xe24537(_0x586fe2,_0x4d1352);
else for(_0x6f8cf7 in _0x4d1352)_0x4bea00(_0x586fe2+'['+_0x6f8cf7+']',_0x4d1352[_0x6f8cf7],_0x537648,_0xe24537);

}function _0x5ee495(_0x4e3d23){
return function(_0x1588df,_0x1b733e){
'string'!=typeof _0x1588df&&(_0x1b733e=_0x1588df,_0x1588df='*');
var _0x1ada51,_0x31ea26=0x0,_0x2a2ab3=_0x1588df['toLowerCase']()['match'](_0x342fb3)||[];
if(_0x86a106['isFunction'](_0x1b733e))for(;
_0x1ada51=_0x2a2ab3[_0x31ea26++];
)'+'===_0x1ada51[0x0]?(_0x1ada51=_0x1ada51['slice'](0x1)||'*',(_0x4e3d23[_0x1ada51]=_0x4e3d23[_0x1ada51]||[])['unshift'](_0x1b733e)):(_0x4e3d23[_0x1ada51]=_0x4e3d23[_0x1ada51]||[])['push'](_0x1b733e);

};

}function _0x1a5460(_0x12a2c4,_0x51c90b,_0x5551de,_0x3373a7){
function _0x192799(_0xe698e3){
var _0x192d97;
return _0x549be2[_0xe698e3]=!0x0,_0x86a106['each'](_0x12a2c4[_0xe698e3]||[],function(_0x290c1f,_0x5bd607){
var _0x142924=_0x5bd607(_0x51c90b,_0x5551de,_0x3373a7);
return'string'!=typeof _0x142924||_0x448ca0||_0x549be2[_0x142924]?_0x448ca0?!(_0x192d97=_0x142924):void 0x0:(_0x51c90b['dataTypes']['unshift'](_0x142924),_0x192799(_0x142924),!0x1);

}),_0x192d97;

}var _0x549be2={

},_0x448ca0=_0x12a2c4===_0x399e4e;
return _0x192799(_0x51c90b['dataTypes'][0x0])||!_0x549be2['*']&&_0x192799('*');

}function _0x40ef33(_0x57a074,_0x208bee){
var _0x2e8f5a,_0x75cd5e,_0x49d4d0=_0x86a106['ajaxSettings']['flatOptions']||{

};
for(_0x2e8f5a in _0x208bee)void 0x0!==_0x208bee[_0x2e8f5a]&&((_0x49d4d0[_0x2e8f5a]?_0x57a074:_0x75cd5e||(_0x75cd5e={

}))[_0x2e8f5a]=_0x208bee[_0x2e8f5a]);
return _0x75cd5e&&_0x86a106['extend'](!0x0,_0x57a074,_0x75cd5e),_0x57a074;

}var _0x5066f7=[],_0x33fe1b=_0x4ba0cd['document'],_0x77483a=Object['getPrototypeOf'],_0x100255=_0x5066f7['slice'],_0x106868=_0x5066f7['concat'],_0x7a3695=_0x5066f7['push'],_0xd854fe=_0x5066f7['indexOf'],_0x3de4b5={

},_0x468a54=_0x3de4b5['toString'],_0x415c40=_0x3de4b5['hasOwnProperty'],_0x162fda=_0x415c40['toString'],_0x1c5df5=_0x162fda['call'](Object),_0x26c785={

},_0x86a106=function(_0x11480c,_0x1dc643){
return new _0x86a106['fn']['init'](_0x11480c,_0x1dc643);

},_0x27f513=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x468486=/^-ms-/,_0x27e678=/-([a-z])/g,_0x4d510c=function(_0x59fa0,_0x1c2244){
return _0x1c2244['toUpperCase']();

};
_0x86a106['fn']=_0x86a106['prototype']={
'jquery':'3.2.1','constructor':_0x86a106,'length':0x0,'toArray':function(){
return _0x100255['call'](this);

},'get':function(_0x193992){
return null==_0x193992?_0x100255['call'](this):0x0>_0x193992?this[_0x193992+this['length']]:this[_0x193992];

},'pushStack':function(_0x492dd1){
_0x492dd1=_0x86a106['merge'](this['constructor'](),_0x492dd1);
return _0x492dd1['prevObject']=this,_0x492dd1;

},'each':function(_0x55e932){
return _0x86a106['each'](this,_0x55e932);

},'map':function(_0x4ee8ab){
return this['pushStack'](_0x86a106['map'](this,function(_0x204b16,_0x1c9309){
return _0x4ee8ab['call'](_0x204b16,_0x1c9309,_0x204b16);

}));

},'slice':function(){
return this['pushStack'](_0x100255['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x500dcc){
var _0x35fabf=this['length'];
_0x500dcc=+_0x500dcc+(0x0>_0x500dcc?_0x35fabf:0x0);
return this['pushStack'](0x0<=_0x500dcc&&_0x500dcc<_0x35fabf?[this[_0x500dcc]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x7a3695,'sort':_0x5066f7['sort'],'splice':_0x5066f7['splice']
};
_0x86a106['extend']=_0x86a106['fn']['extend']=function(){
var _0x45cc21,_0x3a38c5,_0x136812,_0x5ec3ea,_0x3d4fd2,_0x48467b,_0x2a8559=arguments[0x0]||{

},_0x40d246=0x1,_0x27dd55=arguments['length'],_0xd76af6=!0x1;
'boolean'==typeof _0x2a8559&&(_0xd76af6=_0x2a8559,_0x2a8559=arguments[_0x40d246]||{

},_0x40d246++);
'object'==typeof _0x2a8559||_0x86a106['isFunction'](_0x2a8559)||(_0x2a8559={

});
for(_0x40d246===_0x27dd55&&(_0x2a8559=this,_0x40d246--);
_0x40d246<_0x27dd55;
_0x40d246++)if(null!=(_0x45cc21=arguments[_0x40d246]))for(_0x3a38c5 in _0x45cc21)_0x136812=_0x2a8559[_0x3a38c5],_0x5ec3ea=_0x45cc21[_0x3a38c5],_0x2a8559!==_0x5ec3ea&&(_0xd76af6&&_0x5ec3ea&&(_0x86a106['isPlainObject'](_0x5ec3ea)||(_0x3d4fd2=Array['isArray'](_0x5ec3ea)))?(_0x3d4fd2?(_0x3d4fd2=!0x1,_0x48467b=_0x136812&&Array['isArray'](_0x136812)?_0x136812:[]):_0x48467b=_0x136812&&_0x86a106['isPlainObject'](_0x136812)?_0x136812:{

},_0x2a8559[_0x3a38c5]=_0x86a106['extend'](_0xd76af6,_0x48467b,_0x5ec3ea)):void 0x0!==_0x5ec3ea&&(_0x2a8559[_0x3a38c5]=_0x5ec3ea));
return _0x2a8559;

};
_0x86a106['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x35daf0){
throw Error(_0x35daf0);

},'noop':function(){

},'isFunction':function(_0x2ac5a1){
return'function'===_0x86a106['type'](_0x2ac5a1);

},'isWindow':function(_0x3eeebd){
return null!=_0x3eeebd&&_0x3eeebd===_0x3eeebd['window'];

},'isNumeric':function(_0x3a9830){
var _0x5806f2=_0x86a106['type'](_0x3a9830);
return('number'===_0x5806f2||'string'===_0x5806f2)&&!isNaN(_0x3a9830-parseFloat(_0x3a9830));

},'isPlainObject':function(_0x1174f6){
var _0x2a2307,_0x9ff44e;
return!(!_0x1174f6||'[object\x20Object]'!==_0x468a54['call'](_0x1174f6))&&(!(_0x2a2307=_0x77483a(_0x1174f6))||(_0x9ff44e=_0x415c40['call'](_0x2a2307,'constructor')&&_0x2a2307['constructor'],'function'==typeof _0x9ff44e&&_0x162fda['call'](_0x9ff44e)===_0x1c5df5));

},'isEmptyObject':function(_0x2688b7){
for(var _0x3154bb in _0x2688b7)return!0x1;
return!0x0;

},'type':function(_0x289c66){
return null==_0x289c66?_0x289c66+'':'object'==typeof _0x289c66||'function'==typeof _0x289c66?_0x3de4b5[_0x468a54['call'](_0x289c66)]||'object':typeof _0x289c66;

},'globalEval':function(_0x5037a3){
_0x345be9(_0x5037a3);

},'camelCase':function(_0x1c72d6){
return _0x1c72d6['replace'](_0x468486,'ms-')['replace'](_0x27e678,_0x4d510c);

},'each':function(_0x85801f,_0x297f74){
var _0x54adc4,_0x41644d=0x0;
if(_0x366db5(_0x85801f))for(_0x54adc4=_0x85801f['length'];
_0x41644d<_0x54adc4&&!0x1!==_0x297f74['call'](_0x85801f[_0x41644d],_0x41644d,_0x85801f[_0x41644d]);
_0x41644d++);
else for(_0x41644d in _0x85801f)if(!0x1===_0x297f74['call'](_0x85801f[_0x41644d],_0x41644d,_0x85801f[_0x41644d]))break;
return _0x85801f;

},'trim':function(_0x5867b6){
return null==_0x5867b6?'':(_0x5867b6+'')['replace'](_0x27f513,'');

},'makeArray':function(_0x59f8b0,_0x557178){
var _0x34c5f8=_0x557178||[];
return null!=_0x59f8b0&&(_0x366db5(Object(_0x59f8b0))?_0x86a106['merge'](_0x34c5f8,'string'==typeof _0x59f8b0?[_0x59f8b0]:_0x59f8b0):_0x7a3695['call'](_0x34c5f8,_0x59f8b0)),_0x34c5f8;

},'inArray':function(_0x2f9588,_0x3f90a8,_0x380747){
return null==_0x3f90a8?-0x1:_0xd854fe['call'](_0x3f90a8,_0x2f9588,_0x380747);

},'merge':function(_0x1beacd,_0x585b57){
for(var _0x8caab6=+_0x585b57['length'],_0x4be944=0x0,_0x2a16a9=_0x1beacd['length'];
_0x4be944<_0x8caab6;
_0x4be944++)_0x1beacd[_0x2a16a9++]=_0x585b57[_0x4be944];
return _0x1beacd['length']=_0x2a16a9,_0x1beacd;

},'grep':function(_0x4c91b2,_0x203c7f,_0x538387){
for(var _0x3c0fa5=[],_0x4db623=0x0,_0x5da3d3=_0x4c91b2['length'],_0x1b0bae=!_0x538387;
_0x4db623<_0x5da3d3;
_0x4db623++)_0x538387=!_0x203c7f(_0x4c91b2[_0x4db623],_0x4db623),_0x538387!==_0x1b0bae&&_0x3c0fa5['push'](_0x4c91b2[_0x4db623]);
return _0x3c0fa5;

},'map':function(_0x5e3f46,_0x1af650,_0x1e4336){
var _0x49bb48,_0x47ebe7,_0x4e028a=0x0,_0x281a47=[];
if(_0x366db5(_0x5e3f46))for(_0x49bb48=_0x5e3f46['length'];
_0x4e028a<_0x49bb48;
_0x4e028a++)_0x47ebe7=_0x1af650(_0x5e3f46[_0x4e028a],_0x4e028a,_0x1e4336),null!=_0x47ebe7&&_0x281a47['push'](_0x47ebe7);
else for(_0x4e028a in _0x5e3f46)_0x47ebe7=_0x1af650(_0x5e3f46[_0x4e028a],_0x4e028a,_0x1e4336),null!=_0x47ebe7&&_0x281a47['push'](_0x47ebe7);
return _0x106868['apply']([],_0x281a47);

},'guid':0x1,'proxy':function(_0x2f40b6,_0x53a932){
var _0x2e2e70,_0x2eb843,_0x3667b6;
if('string'==typeof _0x53a932&&(_0x2e2e70=_0x2f40b6[_0x53a932],_0x53a932=_0x2f40b6,_0x2f40b6=_0x2e2e70),_0x86a106['isFunction'](_0x2f40b6))return _0x2eb843=_0x100255['call'](arguments,0x2),_0x3667b6=function(){
return _0x2f40b6['apply'](_0x53a932||this,_0x2eb843['concat'](_0x100255['call'](arguments)));

},_0x3667b6['guid']=_0x2f40b6['guid']=_0x2f40b6['guid']||_0x86a106['guid']++,_0x3667b6;

},'now':Date['now'],'support':_0x26c785
});
'function'==typeof Symbol&&(_0x86a106['fn'][Symbol['iterator']]=_0x5066f7[Symbol['iterator']]);
_0x86a106['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0xc78282,_0x2fa3a1){
_0x3de4b5['[object\x20'+_0x2fa3a1+']']=_0x2fa3a1['toLowerCase']();

});
var _0x1321ed,_0x5ddb21=_0x4ba0cd,_0x4ac178=function(_0x677420,_0x51a487,_0x446559,_0x1bb12c){
var _0x40436f,_0x18e4b5,_0x3e075a,_0x56e7ec,_0x423189,_0x377d19=_0x51a487&&_0x51a487['ownerDocument'],_0x268815=_0x51a487?_0x51a487['nodeType']:0x9;
if(_0x446559=_0x446559||[],'string'!=typeof _0x677420||!_0x677420||0x1!==_0x268815&&0x9!==_0x268815&&0xb!==_0x268815)return _0x446559;
if(!_0x1bb12c&&((_0x51a487?_0x51a487['ownerDocument']||_0x51a487:_0x2d863e)!==_0x2dd231&&_0x50e532(_0x51a487),_0x51a487=_0x51a487||_0x2dd231,_0x174e83)){
if(0xb!==_0x268815&&(_0x56e7ec=_0x2fb5e4['exec'](_0x677420)))if(_0x40436f=_0x56e7ec[0x1])if(0x9===_0x268815){
if(!(_0x18e4b5=_0x51a487['getElementById'](_0x40436f)))return _0x446559;
if(_0x18e4b5['id']===_0x40436f)return _0x446559['push'](_0x18e4b5),_0x446559;

}else{
if(_0x377d19&&(_0x18e4b5=_0x377d19['getElementById'](_0x40436f))&&_0x5a7f78(_0x51a487,_0x18e4b5)&&_0x18e4b5['id']===_0x40436f)return _0x446559['push'](_0x18e4b5),_0x446559;

}else{
if(_0x56e7ec[0x2])return _0x5145f0['apply'](_0x446559,_0x51a487['getElementsByTagName'](_0x677420)),_0x446559;
if((_0x40436f=_0x56e7ec[0x3])&&_0x452151['getElementsByClassName']&&_0x51a487['getElementsByClassName'])return _0x5145f0['apply'](_0x446559,_0x51a487['getElementsByClassName'](_0x40436f)),_0x446559;

}if(_0x452151['qsa']&&!_0x30fac4[_0x677420+'\x20']&&(!_0x3bab1d||!_0x3bab1d['test'](_0x677420))){
if(0x1!==_0x268815)_0x377d19=_0x51a487,_0x423189=_0x677420;
else if('object'!==_0x51a487['nodeName']['toLowerCase']()){
(_0x3e075a=_0x51a487['getAttribute']('id'))?_0x3e075a=_0x3e075a['replace'](_0x11648f,_0x2ce32c):_0x51a487['setAttribute']('id',_0x3e075a=_0x12e4f6);
_0x18e4b5=_0x372dd2(_0x677420);
for(_0x40436f=_0x18e4b5['length'];
_0x40436f--;
)_0x18e4b5[_0x40436f]='#'+_0x3e075a+'\x20'+_0x5da443(_0x18e4b5[_0x40436f]);
_0x423189=_0x18e4b5['join'](',');
_0x377d19=_0x17e15d['test'](_0x677420)&&_0x359cc9(_0x51a487['parentNode'])||_0x51a487;

}if(_0x423189)try{
return _0x5145f0['apply'](_0x446559,_0x377d19['querySelectorAll'](_0x423189)),_0x446559;

}catch(_0x21be31){

}finally{
_0x3e075a===_0x12e4f6&&_0x51a487['removeAttribute']('id');

}
}
}return _0x2116cb(_0x677420['replace'](_0x5dd500,'$1'),_0x51a487,_0x446559,_0x1bb12c);

},_0x1a0fc3=function(){
function _0x3e0b7c(_0x413b76,_0x235495){
return _0x1b9fe3['push'](_0x413b76+'\x20')>_0xcff138['cacheLength']&&delete _0x3e0b7c[_0x1b9fe3['shift']()],_0x3e0b7c[_0x413b76+'\x20']=_0x235495;

}var _0x1b9fe3=[];
return _0x3e0b7c;

},_0x3dc160=function(_0x3c58b6){
return _0x3c58b6[_0x12e4f6]=!0x0,_0x3c58b6;

},_0x46a6a0=function(_0x27e06a){
var _0x35332e=_0x2dd231['createElement']('fieldset');
try{
return!!_0x27e06a(_0x35332e);

}catch(_0x5c0d86){
return!0x1;

}finally{
_0x35332e['parentNode']&&_0x35332e['parentNode']['removeChild'](_0x35332e);

}
},_0x3dc047=function(_0x3183fe,_0x42731e){
for(var _0x2f5677=_0x3183fe['split']('|'),_0xe58fe4=_0x2f5677['length'];
_0xe58fe4--;
)_0xcff138['attrHandle'][_0x2f5677[_0xe58fe4]]=_0x42731e;

},_0x3a6560=function(_0x52bed6,_0x5ee2b7){
var _0x531fed=_0x5ee2b7&&_0x52bed6,_0x36318b=_0x531fed&&0x1===_0x52bed6['nodeType']&&0x1===_0x5ee2b7['nodeType']&&_0x52bed6['sourceIndex']-_0x5ee2b7['sourceIndex'];
if(_0x36318b)return _0x36318b;
if(_0x531fed)for(;
_0x531fed=_0x531fed['nextSibling'];
)if(_0x531fed===_0x5ee2b7)return-0x1;
return _0x52bed6?0x1:-0x1;

},_0x47efbd=function(_0x36d12f){
return function(_0x753d3f){
return'input'===_0x753d3f['nodeName']['toLowerCase']()&&_0x753d3f['type']===_0x36d12f;

};

},_0x38990b=function(_0x2e892d){
return function(_0x4fc390){
var _0x162908=_0x4fc390['nodeName']['toLowerCase']();
return('input'===_0x162908||'button'===_0x162908)&&_0x4fc390['type']===_0x2e892d;

};

},_0x2c2f60=function(_0xf731a1){
return function(_0x21f632){
return'form'in _0x21f632?_0x21f632['parentNode']&&!0x1===_0x21f632['disabled']?'label'in _0x21f632?'label'in _0x21f632['parentNode']?_0x21f632['parentNode']['disabled']===_0xf731a1:_0x21f632['disabled']===_0xf731a1:_0x21f632['isDisabled']===_0xf731a1||_0x21f632['isDisabled']!==!_0xf731a1&&_0x4f096f(_0x21f632)===_0xf731a1:_0x21f632['disabled']===_0xf731a1:'label'in _0x21f632&&_0x21f632['disabled']===_0xf731a1;

};

},_0x5b2073=function(_0x3b4dfb){
return _0x3dc160(function(_0x3a1db0){
return _0x3a1db0=+_0x3a1db0,_0x3dc160(function(_0x16490d,_0x55dc32){
for(var _0x5a897b,_0x50d16f=_0x3b4dfb([],_0x16490d['length'],_0x3a1db0),_0x40d143=_0x50d16f['length'];
_0x40d143--;
)_0x16490d[_0x5a897b=_0x50d16f[_0x40d143]]&&(_0x16490d[_0x5a897b]=!(_0x55dc32[_0x5a897b]=_0x16490d[_0x5a897b]));

});

});

},_0x359cc9=function(_0x301984){
return _0x301984&&'undefined'!=typeof _0x301984['getElementsByTagName']&&_0x301984;

},_0x2db780=function(){

},_0x5da443=function(_0x917ce7){
for(var _0x2f8c5b=0x0,_0x32b41c=_0x917ce7['length'],_0x1986cc='';
_0x2f8c5b<_0x32b41c;
_0x2f8c5b++)_0x1986cc+=_0x917ce7[_0x2f8c5b]['value'];
return _0x1986cc;

},_0xab844b=function(_0x51b93e,_0xaf4479,_0x9ddb2f){
var _0x3c4693=_0xaf4479['dir'],_0x320e89=_0xaf4479['next'],_0x22c485=_0x320e89||_0x3c4693,_0xa7fe38=_0x9ddb2f&&'parentNode'===_0x22c485,_0x5631eb=_0x243355++;
return _0xaf4479['first']?function(_0x3ad49e,_0x4819a5,_0x535a35){
for(;
_0x3ad49e=_0x3ad49e[_0x3c4693];
)if(0x1===_0x3ad49e['nodeType']||_0xa7fe38)return _0x51b93e(_0x3ad49e,_0x4819a5,_0x535a35);
return!0x1;

}:function(_0x57aa68,_0x522aec,_0x51bbd0){
var _0x57f80b,_0x4ee42e,_0x37576e,_0x3b9ea6=[_0x33e8a5,_0x5631eb];
if(_0x51bbd0)for(;
_0x57aa68=_0x57aa68[_0x3c4693];
){
if((0x1===_0x57aa68['nodeType']||_0xa7fe38)&&_0x51b93e(_0x57aa68,_0x522aec,_0x51bbd0))return!0x0;

}else for(;
_0x57aa68=_0x57aa68[_0x3c4693];
)if(0x1===_0x57aa68['nodeType']||_0xa7fe38)if(_0x37576e=_0x57aa68[_0x12e4f6]||(_0x57aa68[_0x12e4f6]={

}),_0x4ee42e=_0x37576e[_0x57aa68['uniqueID']]||(_0x37576e[_0x57aa68['uniqueID']]={

}),_0x320e89&&_0x320e89===_0x57aa68['nodeName']['toLowerCase']())_0x57aa68=_0x57aa68[_0x3c4693]||_0x57aa68;
else{
if((_0x57f80b=_0x4ee42e[_0x22c485])&&_0x57f80b[0x0]===_0x33e8a5&&_0x57f80b[0x1]===_0x5631eb)return _0x3b9ea6[0x2]=_0x57f80b[0x2];
if(_0x4ee42e[_0x22c485]=_0x3b9ea6,_0x3b9ea6[0x2]=_0x51b93e(_0x57aa68,_0x522aec,_0x51bbd0))return!0x0;

}return!0x1;

};

},_0x25f8ae=function(_0x3bae86){
return 0x1<_0x3bae86['length']?function(_0x5b256f,_0x5ab1df,_0x1db2c6){
for(var _0x5d1384=_0x3bae86['length'];
_0x5d1384--;
)if(!_0x3bae86[_0x5d1384](_0x5b256f,_0x5ab1df,_0x1db2c6))return!0x1;
return!0x0;

}:_0x3bae86[0x0];

},_0x184481=function(_0x262dbd,_0x40ed98,_0x19bf17,_0xdc1040,_0x5d69fc){
for(var _0x5deffb,_0x81ed16=[],_0x2d3c29=0x0,_0x59e44f=_0x262dbd['length'],_0x595399=null!=_0x40ed98;
_0x2d3c29<_0x59e44f;
_0x2d3c29++)(_0x5deffb=_0x262dbd[_0x2d3c29])&&(_0x19bf17&&!_0x19bf17(_0x5deffb,_0xdc1040,_0x5d69fc)||(_0x81ed16['push'](_0x5deffb),_0x595399&&_0x40ed98['push'](_0x2d3c29)));
return _0x81ed16;

},_0x2b5cb3=function(_0x471e39,_0xe192ef,_0x772c56,_0x92df20,_0xe79e1a,_0x144bdc){
return _0x92df20&&!_0x92df20[_0x12e4f6]&&(_0x92df20=_0x2b5cb3(_0x92df20)),_0xe79e1a&&!_0xe79e1a[_0x12e4f6]&&(_0xe79e1a=_0x2b5cb3(_0xe79e1a,_0x144bdc)),_0x3dc160(function(_0x31f81e,_0x3667e2,_0x18fc8d,_0x4e19ff){
var _0x51193f,_0x2fd5fd,_0x5f2187=[],_0x4ec20a=[],_0x12e50a=_0x3667e2['length'],_0x2a7f5b;
if(!(_0x2a7f5b=_0x31f81e)){
_0x2a7f5b=_0xe192ef||'*';
for(var _0x340fa3=_0x18fc8d['nodeType']?[_0x18fc8d]:_0x18fc8d,_0x4e383e=[],_0x133111=0x0,_0x48685a=_0x340fa3['length'];
_0x133111<_0x48685a;
_0x133111++)_0x4ac178(_0x2a7f5b,_0x340fa3[_0x133111],_0x4e383e);
_0x2a7f5b=_0x4e383e;

}_0x2a7f5b=!_0x471e39||!_0x31f81e&&_0xe192ef?_0x2a7f5b:_0x184481(_0x2a7f5b,_0x5f2187,_0x471e39,_0x18fc8d,_0x4e19ff);
_0x340fa3=_0x772c56?_0xe79e1a||(_0x31f81e?_0x471e39:_0x12e50a||_0x92df20)?[]:_0x3667e2:_0x2a7f5b;
if(_0x772c56&&_0x772c56(_0x2a7f5b,_0x340fa3,_0x18fc8d,_0x4e19ff),_0x92df20){
_0x51193f=_0x184481(_0x340fa3,_0x4ec20a);
_0x92df20(_0x51193f,[],_0x18fc8d,_0x4e19ff);
for(_0x18fc8d=_0x51193f['length'];
_0x18fc8d--;
)(_0x2fd5fd=_0x51193f[_0x18fc8d])&&(_0x340fa3[_0x4ec20a[_0x18fc8d]]=!(_0x2a7f5b[_0x4ec20a[_0x18fc8d]]=_0x2fd5fd));

}if(_0x31f81e){
if(_0xe79e1a||_0x471e39){
if(_0xe79e1a){
_0x51193f=[];
for(_0x18fc8d=_0x340fa3['length'];
_0x18fc8d--;
)(_0x2fd5fd=_0x340fa3[_0x18fc8d])&&_0x51193f['push'](_0x2a7f5b[_0x18fc8d]=_0x2fd5fd);
_0xe79e1a(null,_0x340fa3=[],_0x51193f,_0x4e19ff);

}for(_0x18fc8d=_0x340fa3['length'];
_0x18fc8d--;
)(_0x2fd5fd=_0x340fa3[_0x18fc8d])&&-0x1<(_0x51193f=_0xe79e1a?_0x566f85(_0x31f81e,_0x2fd5fd):_0x5f2187[_0x18fc8d])&&(_0x31f81e[_0x51193f]=!(_0x3667e2[_0x51193f]=_0x2fd5fd));

}
}else _0x340fa3=_0x184481(_0x340fa3===_0x3667e2?_0x340fa3['splice'](_0x12e50a,_0x340fa3['length']):_0x340fa3),_0xe79e1a?_0xe79e1a(null,_0x3667e2,_0x340fa3,_0x4e19ff):_0x5145f0['apply'](_0x3667e2,_0x340fa3);

});

},_0x8e85f9=function(_0x2c6fc6){
var _0x3ae2d2,_0x39485b,_0x441fed,_0x2d86f9=_0x2c6fc6['length'],_0x583aba=_0xcff138['relative'][_0x2c6fc6[0x0]['type']];
_0x39485b=_0x583aba||_0xcff138['relative']['\x20'];
for(var _0x56d536=_0x583aba?0x1:0x0,_0xe7c425=_0xab844b(function(_0x34d1ec){
return _0x34d1ec===_0x3ae2d2;

},_0x39485b,!0x0),_0x34b26f=_0xab844b(function(_0x301605){
return-0x1<_0x566f85(_0x3ae2d2,_0x301605);

},_0x39485b,!0x0),_0x4dc466=[function(_0x1a8d0e,_0x3f2788,_0x5c4938){
_0x1a8d0e=!_0x583aba&&(_0x5c4938||_0x3f2788!==_0x1e6cbb)||((_0x3ae2d2=_0x3f2788)['nodeType']?_0xe7c425(_0x1a8d0e,_0x3f2788,_0x5c4938):_0x34b26f(_0x1a8d0e,_0x3f2788,_0x5c4938));
return _0x3ae2d2=null,_0x1a8d0e;

}];
_0x56d536<_0x2d86f9;
_0x56d536++)if(_0x39485b=_0xcff138['relative'][_0x2c6fc6[_0x56d536]['type']])_0x4dc466=[_0xab844b(_0x25f8ae(_0x4dc466),_0x39485b)];
else{
if(_0x39485b=_0xcff138['filter'][_0x2c6fc6[_0x56d536]['type']]['apply'](null,_0x2c6fc6[_0x56d536]['matches']),_0x39485b[_0x12e4f6]){
for(_0x441fed=++_0x56d536;
_0x441fed<_0x2d86f9&&!_0xcff138['relative'][_0x2c6fc6[_0x441fed]['type']];
_0x441fed++);
return _0x2b5cb3(0x1<_0x56d536&&_0x25f8ae(_0x4dc466),0x1<_0x56d536&&_0x5da443(_0x2c6fc6['slice'](0x0,_0x56d536-0x1)['concat']({
'value':'\x20'===_0x2c6fc6[_0x56d536-0x2]['type']?'*':''
}))['replace'](_0x5dd500,'$1'),_0x39485b,_0x56d536<_0x441fed&&_0x8e85f9(_0x2c6fc6['slice'](_0x56d536,_0x441fed)),_0x441fed<_0x2d86f9&&_0x8e85f9(_0x2c6fc6=_0x2c6fc6['slice'](_0x441fed)),_0x441fed<_0x2d86f9&&_0x5da443(_0x2c6fc6));

}_0x4dc466['push'](_0x39485b);

}return _0x25f8ae(_0x4dc466);

},_0x52cc7f,_0x452151,_0xcff138,_0x1a3bdc,_0xb190b6,_0x372dd2,_0x1e2cd1,_0x2116cb,_0x1e6cbb,_0x506005,_0x31f47b,_0x50e532,_0x2dd231,_0x3c1f8a,_0x174e83,_0x3bab1d,_0x24a4ae,_0x2fad8d,_0x5a7f78,_0x12e4f6='sizzle'+0x1*new Date(),_0x2d863e=_0x5ddb21['document'],_0x33e8a5=0x0,_0x243355=0x0,_0x471893=_0x1a0fc3(),_0x36442a=_0x1a0fc3(),_0x30fac4=_0x1a0fc3(),_0x16253b=function(_0x14f0f6,_0x3e3cc6){
return _0x14f0f6===_0x3e3cc6&&(_0x31f47b=!0x0),0x0;

},_0x1626e5={

}['hasOwnProperty'],_0x3ccb32=[],_0x135ce9=_0x3ccb32['pop'],_0x3a2de7=_0x3ccb32['push'],_0x5145f0=_0x3ccb32['push'],_0x21a90e=_0x3ccb32['slice'],_0x566f85=function(_0x51049f,_0x1d754c){
for(var _0x2af776=0x0,_0x3670c5=_0x51049f['length'];
_0x2af776<_0x3670c5;
_0x2af776++)if(_0x51049f[_0x2af776]===_0x1d754c)return _0x2af776;
return-0x1;

},_0x30ea8b=/[\x20\t\r\n\f]+/g,_0x5dd500=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x595bdd=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x4cea70=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x8e7db4=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x160275=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x1d809f=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x584ec4={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x3e205c=/^(?:input|select|textarea|button)$/i,_0x456d0c=/^h\d$/i,_0x5487c2=/^[^{
]+\{
\s*\[native \w/,_0x2fb5e4=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x17e15d=/[+~]/,_0x185642=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x504071=function(_0x15d139,_0x4c1b34,_0x5b0bca){
_0x15d139='0x'+_0x4c1b34-0x10000;
return _0x15d139!==_0x15d139||_0x5b0bca?_0x4c1b34:0x0>_0x15d139?String['fromCharCode'](_0x15d139+0x10000):String['fromCharCode'](_0x15d139>>0xa|0xd800,0x3ff&_0x15d139|0xdc00);

},_0x11648f=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x2ce32c=function(_0x4d002d,_0x1cb69f){
return _0x1cb69f?' '===_0x4d002d?'�':_0x4d002d['slice'](0x0,-0x1)+'\x5c'+_0x4d002d['charCodeAt'](_0x4d002d['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x4d002d;

},_0x2dd819=function(){
_0x50e532();

},_0x4f096f=_0xab844b(function(_0x5c4b1f){
return!0x0===_0x5c4b1f['disabled']&&('form'in _0x5c4b1f||'label'in _0x5c4b1f);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x5145f0['apply'](_0x3ccb32=_0x21a90e['call'](_0x2d863e['childNodes']),_0x2d863e['childNodes']),_0x3ccb32[_0x2d863e['childNodes']['length']]['nodeType'];

}catch(_0x37f42b){
_0x5145f0={
'apply':_0x3ccb32['length']?function(_0x5e9ed5,_0x59ec37){
_0x3a2de7['apply'](_0x5e9ed5,_0x21a90e['call'](_0x59ec37));

}:function(_0x1c6645,_0x19795f){
for(var _0x57e81a=_0x1c6645['length'],_0x421a51=0x0;
_0x1c6645[_0x57e81a++]=_0x19795f[_0x421a51++];
);
_0x1c6645['length']=_0x57e81a-0x1;

}
};

}_0x452151=_0x4ac178['support']={

};
_0xb190b6=_0x4ac178['isXML']=function(_0x21ce1c){
_0x21ce1c=_0x21ce1c&&(_0x21ce1c['ownerDocument']||_0x21ce1c)['documentElement'];
return!!_0x21ce1c&&'HTML'!==_0x21ce1c['nodeName'];

};
_0x50e532=_0x4ac178['setDocument']=function(_0x5a9730){
var _0x7a8d2f,_0x25d6e8;
_0x5a9730=_0x5a9730?_0x5a9730['ownerDocument']||_0x5a9730:_0x2d863e;
return _0x5a9730!==_0x2dd231&&0x9===_0x5a9730['nodeType']&&_0x5a9730['documentElement']?(_0x2dd231=_0x5a9730,_0x3c1f8a=_0x2dd231['documentElement'],_0x174e83=!_0xb190b6(_0x2dd231),_0x2d863e!==_0x2dd231&&(_0x25d6e8=_0x2dd231['defaultView'])&&_0x25d6e8['top']!==_0x25d6e8&&(_0x25d6e8['addEventListener']?_0x25d6e8['addEventListener']('unload',_0x2dd819,!0x1):_0x25d6e8['attachEvent']&&_0x25d6e8['attachEvent']('onunload',_0x2dd819)),_0x452151['attributes']=_0x46a6a0(function(_0x19ea09){
return _0x19ea09['className']='i',!_0x19ea09['getAttribute']('className');

}),_0x452151['getElementsByTagName']=_0x46a6a0(function(_0x3b88d4){
return _0x3b88d4['appendChild'](_0x2dd231['createComment']('')),!_0x3b88d4['getElementsByTagName']('*')['length'];

}),_0x452151['getElementsByClassName']=_0x5487c2['test'](_0x2dd231['getElementsByClassName']),_0x452151['getById']=_0x46a6a0(function(_0x47001e){
return _0x3c1f8a['appendChild'](_0x47001e)['id']=_0x12e4f6,!_0x2dd231['getElementsByName']||!_0x2dd231['getElementsByName'](_0x12e4f6)['length'];

}),_0x452151['getById']?(_0xcff138['filter']['ID']=function(_0x5b65d5){
var _0x467ded=_0x5b65d5['replace'](_0x185642,_0x504071);
return function(_0x29e455){
return _0x29e455['getAttribute']('id')===_0x467ded;

};

},_0xcff138['find']['ID']=function(_0x12a2b0,_0x808490){
if('undefined'!=typeof _0x808490['getElementById']&&_0x174e83){
var _0xa92ac8=_0x808490['getElementById'](_0x12a2b0);
return _0xa92ac8?[_0xa92ac8]:[];

}
}):(_0xcff138['filter']['ID']=function(_0x5b475a){
var _0x45c7af=_0x5b475a['replace'](_0x185642,_0x504071);
return function(_0x3199c6){
return(_0x3199c6='undefined'!=typeof _0x3199c6['getAttributeNode']&&_0x3199c6['getAttributeNode']('id'))&&_0x3199c6['value']===_0x45c7af;

};

},_0xcff138['find']['ID']=function(_0x490caa,_0x26e251){
if('undefined'!=typeof _0x26e251['getElementById']&&_0x174e83){
var _0x318fbf,_0x35675a,_0x3a1cac,_0x36b4fd=_0x26e251['getElementById'](_0x490caa);
if(_0x36b4fd){
if(_0x318fbf=_0x36b4fd['getAttributeNode']('id'),_0x318fbf&&_0x318fbf['value']===_0x490caa)return[_0x36b4fd];
_0x3a1cac=_0x26e251['getElementsByName'](_0x490caa);
for(_0x35675a=0x0;
_0x36b4fd=_0x3a1cac[_0x35675a++];
)if(_0x318fbf=_0x36b4fd['getAttributeNode']('id'),_0x318fbf&&_0x318fbf['value']===_0x490caa)return[_0x36b4fd];

}return[];

}
}),_0xcff138['find']['TAG']=_0x452151['getElementsByTagName']?function(_0x556552,_0x45d64b){
return'undefined'!=typeof _0x45d64b['getElementsByTagName']?_0x45d64b['getElementsByTagName'](_0x556552):_0x452151['qsa']?_0x45d64b['querySelectorAll'](_0x556552):void 0x0;

}:function(_0x1933c4,_0x409eab){
var _0x16f454,_0x1266cd=[],_0x2badce=0x0,_0x253ea2=_0x409eab['getElementsByTagName'](_0x1933c4);
if('*'===_0x1933c4){
for(;
_0x16f454=_0x253ea2[_0x2badce++];
)0x1===_0x16f454['nodeType']&&_0x1266cd['push'](_0x16f454);
return _0x1266cd;

}return _0x253ea2;

},_0xcff138['find']['CLASS']=_0x452151['getElementsByClassName']&&function(_0x2ca899,_0x46bd15){
if('undefined'!=typeof _0x46bd15['getElementsByClassName']&&_0x174e83)return _0x46bd15['getElementsByClassName'](_0x2ca899);

},_0x24a4ae=[],_0x3bab1d=[],(_0x452151['qsa']=_0x5487c2['test'](_0x2dd231['querySelectorAll']))&&(_0x46a6a0(function(_0x1ff2c0){
_0x3c1f8a['appendChild'](_0x1ff2c0)['innerHTML']='<a\x20id=\x27'+_0x12e4f6+'\x27></a><select\x20id=\x27'+_0x12e4f6+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x1ff2c0['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x3bab1d['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x1ff2c0['querySelectorAll']('[selected]')['length']||_0x3bab1d['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x1ff2c0['querySelectorAll']('[id~='+_0x12e4f6+'-]')['length']||_0x3bab1d['push']('~=');
_0x1ff2c0['querySelectorAll'](':checked')['length']||_0x3bab1d['push'](':checked');
_0x1ff2c0['querySelectorAll']('a#'+_0x12e4f6+'+*')['length']||_0x3bab1d['push']('.#.+[+~]');

}),_0x46a6a0(function(_0x448103){
_0x448103['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x493430=_0x2dd231['createElement']('input');
_0x493430['setAttribute']('type','hidden');
_0x448103['appendChild'](_0x493430)['setAttribute']('name','D');
_0x448103['querySelectorAll']('[name=d]')['length']&&_0x3bab1d['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x448103['querySelectorAll'](':enabled')['length']&&_0x3bab1d['push'](':enabled',':disabled');
_0x3c1f8a['appendChild'](_0x448103)['disabled']=!0x0;
0x2!==_0x448103['querySelectorAll'](':disabled')['length']&&_0x3bab1d['push'](':enabled',':disabled');
_0x448103['querySelectorAll']('*,:x');
_0x3bab1d['push'](',.*:');

})),(_0x452151['matchesSelector']=_0x5487c2['test'](_0x2fad8d=_0x3c1f8a['matches']||_0x3c1f8a['webkitMatchesSelector']||_0x3c1f8a['mozMatchesSelector']||_0x3c1f8a['oMatchesSelector']||_0x3c1f8a['msMatchesSelector']))&&_0x46a6a0(function(_0x32fb04){
_0x452151['disconnectedMatch']=_0x2fad8d['call'](_0x32fb04,'*');
_0x2fad8d['call'](_0x32fb04,'[s!=\x27\x27]:x');
_0x24a4ae['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x3bab1d=_0x3bab1d['length']&&RegExp(_0x3bab1d['join']('|')),_0x24a4ae=_0x24a4ae['length']&&RegExp(_0x24a4ae['join']('|')),_0x7a8d2f=_0x5487c2['test'](_0x3c1f8a['compareDocumentPosition']),_0x5a7f78=_0x7a8d2f||_0x5487c2['test'](_0x3c1f8a['contains'])?function(_0x3f6c00,_0x209914){
var _0x41eb21=0x9===_0x3f6c00['nodeType']?_0x3f6c00['documentElement']:_0x3f6c00,_0x15ea25=_0x209914&&_0x209914['parentNode'];
return _0x3f6c00===_0x15ea25||!(!_0x15ea25||0x1!==_0x15ea25['nodeType']||!(_0x41eb21['contains']?_0x41eb21['contains'](_0x15ea25):_0x3f6c00['compareDocumentPosition']&&0x10&_0x3f6c00['compareDocumentPosition'](_0x15ea25)));

}:function(_0x5a2681,_0x2dc1c4){
if(_0x2dc1c4)for(;
_0x2dc1c4=_0x2dc1c4['parentNode'];
)if(_0x2dc1c4===_0x5a2681)return!0x0;
return!0x1;

},_0x16253b=_0x7a8d2f?function(_0x42ed84,_0x54a288){
if(_0x42ed84===_0x54a288)return _0x31f47b=!0x0,0x0;
var _0xa23b11=!_0x42ed84['compareDocumentPosition']-!_0x54a288['compareDocumentPosition'];
return _0xa23b11?_0xa23b11:(_0xa23b11=(_0x42ed84['ownerDocument']||_0x42ed84)===(_0x54a288['ownerDocument']||_0x54a288)?_0x42ed84['compareDocumentPosition'](_0x54a288):0x1,0x1&_0xa23b11||!_0x452151['sortDetached']&&_0x54a288['compareDocumentPosition'](_0x42ed84)===_0xa23b11?_0x42ed84===_0x2dd231||_0x42ed84['ownerDocument']===_0x2d863e&&_0x5a7f78(_0x2d863e,_0x42ed84)?-0x1:_0x54a288===_0x2dd231||_0x54a288['ownerDocument']===_0x2d863e&&_0x5a7f78(_0x2d863e,_0x54a288)?0x1:_0x506005?_0x566f85(_0x506005,_0x42ed84)-_0x566f85(_0x506005,_0x54a288):0x0:0x4&_0xa23b11?-0x1:0x1);

}:function(_0x1c52d7,_0x238e98){
if(_0x1c52d7===_0x238e98)return _0x31f47b=!0x0,0x0;
var _0x2f9771,_0x3aa378=0x0;
_0x2f9771=_0x1c52d7['parentNode'];
var _0x9401d8=_0x238e98['parentNode'],_0x2ad4bd=[_0x1c52d7],_0x1a40f1=[_0x238e98];
if(!_0x2f9771||!_0x9401d8)return _0x1c52d7===_0x2dd231?-0x1:_0x238e98===_0x2dd231?0x1:_0x2f9771?-0x1:_0x9401d8?0x1:_0x506005?_0x566f85(_0x506005,_0x1c52d7)-_0x566f85(_0x506005,_0x238e98):0x0;
if(_0x2f9771===_0x9401d8)return _0x3a6560(_0x1c52d7,_0x238e98);
for(_0x2f9771=_0x1c52d7;
_0x2f9771=_0x2f9771['parentNode'];
)_0x2ad4bd['unshift'](_0x2f9771);
for(_0x2f9771=_0x238e98;
_0x2f9771=_0x2f9771['parentNode'];
)_0x1a40f1['unshift'](_0x2f9771);
for(;
_0x2ad4bd[_0x3aa378]===_0x1a40f1[_0x3aa378];
)_0x3aa378++;
return _0x3aa378?_0x3a6560(_0x2ad4bd[_0x3aa378],_0x1a40f1[_0x3aa378]):_0x2ad4bd[_0x3aa378]===_0x2d863e?-0x1:_0x1a40f1[_0x3aa378]===_0x2d863e?0x1:0x0;

},_0x2dd231):_0x2dd231;

};
_0x4ac178['matches']=function(_0x1d2732,_0x148824){
return _0x4ac178(_0x1d2732,null,null,_0x148824);

};
_0x4ac178['matchesSelector']=function(_0x83514d,_0x389833){
if((_0x83514d['ownerDocument']||_0x83514d)!==_0x2dd231&&_0x50e532(_0x83514d),_0x389833=_0x389833['replace'](_0x8e7db4,'=\x27$1\x27]'),_0x452151['matchesSelector']&&_0x174e83&&!_0x30fac4[_0x389833+'\x20']&&(!_0x24a4ae||!_0x24a4ae['test'](_0x389833))&&(!_0x3bab1d||!_0x3bab1d['test'](_0x389833)))try{
var _0x122237=_0x2fad8d['call'](_0x83514d,_0x389833);
if(_0x122237||_0x452151['disconnectedMatch']||_0x83514d['document']&&0xb!==_0x83514d['document']['nodeType'])return _0x122237;

}catch(_0x5de3de){

}return 0x0<_0x4ac178(_0x389833,_0x2dd231,null,[_0x83514d])['length'];

};
_0x4ac178['contains']=function(_0x125f9b,_0x5ca767){
return(_0x125f9b['ownerDocument']||_0x125f9b)!==_0x2dd231&&_0x50e532(_0x125f9b),_0x5a7f78(_0x125f9b,_0x5ca767);

};
_0x4ac178['attr']=function(_0x2551d6,_0xc9dcbe){
(_0x2551d6['ownerDocument']||_0x2551d6)!==_0x2dd231&&_0x50e532(_0x2551d6);
var _0xe877a1=_0xcff138['attrHandle'][_0xc9dcbe['toLowerCase']()],_0xe877a1=_0xe877a1&&_0x1626e5['call'](_0xcff138['attrHandle'],_0xc9dcbe['toLowerCase']())?_0xe877a1(_0x2551d6,_0xc9dcbe,!_0x174e83):void 0x0;
return void 0x0!==_0xe877a1?_0xe877a1:_0x452151['attributes']||!_0x174e83?_0x2551d6['getAttribute'](_0xc9dcbe):(_0xe877a1=_0x2551d6['getAttributeNode'](_0xc9dcbe))&&_0xe877a1['specified']?_0xe877a1['value']:null;

};
_0x4ac178['escape']=function(_0x4d036b){
return(_0x4d036b+'')['replace'](_0x11648f,_0x2ce32c);

};
_0x4ac178['error']=function(_0x607574){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x607574);

};
_0x4ac178['uniqueSort']=function(_0x5638cb){
var _0x43b483,_0x58c631=[],_0x1e35b0=0x0,_0x562d47=0x0;
if(_0x31f47b=!_0x452151['detectDuplicates'],_0x506005=!_0x452151['sortStable']&&_0x5638cb['slice'](0x0),_0x5638cb['sort'](_0x16253b),_0x31f47b){
for(;
_0x43b483=_0x5638cb[_0x562d47++];
)_0x43b483===_0x5638cb[_0x562d47]&&(_0x1e35b0=_0x58c631['push'](_0x562d47));
for(;
_0x1e35b0--;
)_0x5638cb['splice'](_0x58c631[_0x1e35b0],0x1);

}return _0x506005=null,_0x5638cb;

};
_0x1a3bdc=_0x4ac178['getText']=function(_0x327452){
var _0x41f6e5,_0x43a6a6='',_0x29e3f0=0x0;
if(_0x41f6e5=_0x327452['nodeType'])if(0x1===_0x41f6e5||0x9===_0x41f6e5||0xb===_0x41f6e5){
if('string'==typeof _0x327452['textContent'])return _0x327452['textContent'];
for(_0x327452=_0x327452['firstChild'];
_0x327452;
_0x327452=_0x327452['nextSibling'])_0x43a6a6+=_0x1a3bdc(_0x327452);

}else{
if(0x3===_0x41f6e5||0x4===_0x41f6e5)return _0x327452['nodeValue'];

}else for(;
_0x41f6e5=_0x327452[_0x29e3f0++];
)_0x43a6a6+=_0x1a3bdc(_0x41f6e5);
return _0x43a6a6;

};
_0xcff138=_0x4ac178['selectors']={
'cacheLength':0x32,'createPseudo':_0x3dc160,'match':_0x584ec4,'attrHandle':{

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
'ATTR':function(_0x39fd40){
return _0x39fd40[0x1]=_0x39fd40[0x1]['replace'](_0x185642,_0x504071),_0x39fd40[0x3]=(_0x39fd40[0x3]||_0x39fd40[0x4]||_0x39fd40[0x5]||'')['replace'](_0x185642,_0x504071),'~='===_0x39fd40[0x2]&&(_0x39fd40[0x3]='\x20'+_0x39fd40[0x3]+'\x20'),_0x39fd40['slice'](0x0,0x4);

},'CHILD':function(_0x2297a3){
return _0x2297a3[0x1]=_0x2297a3[0x1]['toLowerCase'](),'nth'===_0x2297a3[0x1]['slice'](0x0,0x3)?(_0x2297a3[0x3]||_0x4ac178['error'](_0x2297a3[0x0]),_0x2297a3[0x4]=+(_0x2297a3[0x4]?_0x2297a3[0x5]+(_0x2297a3[0x6]||0x1):0x2*('even'===_0x2297a3[0x3]||'odd'===_0x2297a3[0x3])),_0x2297a3[0x5]=+(_0x2297a3[0x7]+_0x2297a3[0x8]||'odd'===_0x2297a3[0x3])):_0x2297a3[0x3]&&_0x4ac178['error'](_0x2297a3[0x0]),_0x2297a3;

},'PSEUDO':function(_0x39efea){
var _0x3c6159,_0x1e1b54=!_0x39efea[0x6]&&_0x39efea[0x2];
return _0x584ec4['CHILD']['test'](_0x39efea[0x0])?null:(_0x39efea[0x3]?_0x39efea[0x2]=_0x39efea[0x4]||_0x39efea[0x5]||'':_0x1e1b54&&_0x160275['test'](_0x1e1b54)&&(_0x3c6159=_0x372dd2(_0x1e1b54,!0x0))&&(_0x3c6159=_0x1e1b54['indexOf'](')',_0x1e1b54['length']-_0x3c6159)-_0x1e1b54['length'])&&(_0x39efea[0x0]=_0x39efea[0x0]['slice'](0x0,_0x3c6159),_0x39efea[0x2]=_0x1e1b54['slice'](0x0,_0x3c6159)),_0x39efea['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x4af58f){
var _0x127c32=_0x4af58f['replace'](_0x185642,_0x504071)['toLowerCase']();
return'*'===_0x4af58f?function(){
return!0x0;

}:function(_0xe63985){
return _0xe63985['nodeName']&&_0xe63985['nodeName']['toLowerCase']()===_0x127c32;

};

},'CLASS':function(_0x31193b){
var _0x368efa=_0x471893[_0x31193b+'\x20'];
return _0x368efa||(_0x368efa=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x31193b+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x471893(_0x31193b,function(_0x68a62f){
return _0x368efa['test']('string'==typeof _0x68a62f['className']&&_0x68a62f['className']||'undefined'!=typeof _0x68a62f['getAttribute']&&_0x68a62f['getAttribute']('class')||'');

});

},'ATTR':function(_0x572412,_0x51d72a,_0x3a4aee){
return function(_0x292afb){
_0x292afb=_0x4ac178['attr'](_0x292afb,_0x572412);
return null==_0x292afb?'!='===_0x51d72a:!_0x51d72a||(_0x292afb+='','='===_0x51d72a?_0x292afb===_0x3a4aee:'!='===_0x51d72a?_0x292afb!==_0x3a4aee:'^='===_0x51d72a?_0x3a4aee&&0x0===_0x292afb['indexOf'](_0x3a4aee):'*='===_0x51d72a?_0x3a4aee&&-0x1<_0x292afb['indexOf'](_0x3a4aee):'$='===_0x51d72a?_0x3a4aee&&_0x292afb['slice'](-_0x3a4aee['length'])===_0x3a4aee:'~='===_0x51d72a?-0x1<('\x20'+_0x292afb['replace'](_0x30ea8b,'\x20')+'\x20')['indexOf'](_0x3a4aee):'|='===_0x51d72a&&(_0x292afb===_0x3a4aee||_0x292afb['slice'](0x0,_0x3a4aee['length']+0x1)===_0x3a4aee+'-'));

};

},'CHILD':function(_0x5640f5,_0xebe824,_0x47f969,_0x5ac554,_0x517085){
var _0x81128e='nth'!==_0x5640f5['slice'](0x0,0x3),_0x283734='last'!==_0x5640f5['slice'](-0x4),_0x115130='of-type'===_0xebe824;
return 0x1===_0x5ac554&&0x0===_0x517085?function(_0x2e640e){
return!!_0x2e640e['parentNode'];

}:function(_0xe89079,_0x241008,_0x59a018){
var _0x14b16d,_0x259ac2,_0x365e59,_0x1ad539,_0x4c2674,_0x1eb4b7;
_0x241008=_0x81128e!==_0x283734?'nextSibling':'previousSibling';
var _0x45bbc2=_0xe89079['parentNode'],_0x313b72=_0x115130&&_0xe89079['nodeName']['toLowerCase']();
_0x59a018=!_0x59a018&&!_0x115130;
var _0xc6e78b=!0x1;
if(_0x45bbc2){
if(_0x81128e){
for(;
_0x241008;
){
for(_0x1ad539=_0xe89079;
_0x1ad539=_0x1ad539[_0x241008];
)if(_0x115130?_0x1ad539['nodeName']['toLowerCase']()===_0x313b72:0x1===_0x1ad539['nodeType'])return!0x1;
_0x1eb4b7=_0x241008='only'===_0x5640f5&&!_0x1eb4b7&&'nextSibling';

}return!0x0;

}if(_0x1eb4b7=[_0x283734?_0x45bbc2['firstChild']:_0x45bbc2['lastChild']],_0x283734&&_0x59a018){
_0x1ad539=_0x45bbc2;
_0x365e59=_0x1ad539[_0x12e4f6]||(_0x1ad539[_0x12e4f6]={

});
_0x259ac2=_0x365e59[_0x1ad539['uniqueID']]||(_0x365e59[_0x1ad539['uniqueID']]={

});
_0x14b16d=_0x259ac2[_0x5640f5]||[];
_0xc6e78b=(_0x4c2674=_0x14b16d[0x0]===_0x33e8a5&&_0x14b16d[0x1])&&_0x14b16d[0x2];
for(_0x1ad539=_0x4c2674&&_0x45bbc2['childNodes'][_0x4c2674];
_0x1ad539=++_0x4c2674&&_0x1ad539&&_0x1ad539[_0x241008]||(_0xc6e78b=_0x4c2674=0x0)||_0x1eb4b7['pop']();
)if(0x1===_0x1ad539['nodeType']&&++_0xc6e78b&&_0x1ad539===_0xe89079){
_0x259ac2[_0x5640f5]=[_0x33e8a5,_0x4c2674,_0xc6e78b];
break;

}
}else if(_0x59a018&&(_0x1ad539=_0xe89079,_0x365e59=_0x1ad539[_0x12e4f6]||(_0x1ad539[_0x12e4f6]={

}),_0x259ac2=_0x365e59[_0x1ad539['uniqueID']]||(_0x365e59[_0x1ad539['uniqueID']]={

}),_0x14b16d=_0x259ac2[_0x5640f5]||[],_0x4c2674=_0x14b16d[0x0]===_0x33e8a5&&_0x14b16d[0x1],_0xc6e78b=_0x4c2674),!0x1===_0xc6e78b)for(;
(_0x1ad539=++_0x4c2674&&_0x1ad539&&_0x1ad539[_0x241008]||(_0xc6e78b=_0x4c2674=0x0)||_0x1eb4b7['pop']())&&(!(_0x115130?_0x1ad539['nodeName']['toLowerCase']()===_0x313b72:0x1===_0x1ad539['nodeType'])||!++_0xc6e78b||!(_0x59a018&&(_0x365e59=_0x1ad539[_0x12e4f6]||(_0x1ad539[_0x12e4f6]={

}),_0x259ac2=_0x365e59[_0x1ad539['uniqueID']]||(_0x365e59[_0x1ad539['uniqueID']]={

}),_0x259ac2[_0x5640f5]=[_0x33e8a5,_0xc6e78b]),_0x1ad539===_0xe89079));
);
return _0xc6e78b-=_0x517085,_0xc6e78b===_0x5ac554||0x0===_0xc6e78b%_0x5ac554&&0x0<=_0xc6e78b/_0x5ac554;

}
};

},'PSEUDO':function(_0x35bbdd,_0x25cec3){
var _0x38efe5,_0x18e24a=_0xcff138['pseudos'][_0x35bbdd]||_0xcff138['setFilters'][_0x35bbdd['toLowerCase']()]||_0x4ac178['error']('unsupported\x20pseudo:\x20'+_0x35bbdd);
return _0x18e24a[_0x12e4f6]?_0x18e24a(_0x25cec3):0x1<_0x18e24a['length']?(_0x38efe5=[_0x35bbdd,_0x35bbdd,'',_0x25cec3],_0xcff138['setFilters']['hasOwnProperty'](_0x35bbdd['toLowerCase']())?_0x3dc160(function(_0x54b556,_0x35aa15){
for(var _0x5de331,_0x35cfae=_0x18e24a(_0x54b556,_0x25cec3),_0x31a56e=_0x35cfae['length'];
_0x31a56e--;
)_0x5de331=_0x566f85(_0x54b556,_0x35cfae[_0x31a56e]),_0x54b556[_0x5de331]=!(_0x35aa15[_0x5de331]=_0x35cfae[_0x31a56e]);

}):function(_0x30d15e){
return _0x18e24a(_0x30d15e,0x0,_0x38efe5);

}):_0x18e24a;

}
},'pseudos':{
'not':_0x3dc160(function(_0x48235e){
var _0x4584be=[],_0x1049f8=[],_0x3cf60f=_0x1e2cd1(_0x48235e['replace'](_0x5dd500,'$1'));
return _0x3cf60f[_0x12e4f6]?_0x3dc160(function(_0x1cb88f,_0x285143,_0x227d19,_0x241bec){
var _0x10f305;
_0x227d19=_0x3cf60f(_0x1cb88f,null,_0x241bec,[]);
for(_0x241bec=_0x1cb88f['length'];
_0x241bec--;
)(_0x10f305=_0x227d19[_0x241bec])&&(_0x1cb88f[_0x241bec]=!(_0x285143[_0x241bec]=_0x10f305));

}):function(_0x450a38,_0x4bc5b1,_0x19947e){
return _0x4584be[0x0]=_0x450a38,_0x3cf60f(_0x4584be,null,_0x19947e,_0x1049f8),_0x4584be[0x0]=null,!_0x1049f8['pop']();

};

}),'has':_0x3dc160(function(_0x269e71){
return function(_0x20b7e6){
return 0x0<_0x4ac178(_0x269e71,_0x20b7e6)['length'];

};

}),'contains':_0x3dc160(function(_0x171cb3){
return _0x171cb3=_0x171cb3['replace'](_0x185642,_0x504071),function(_0x167e76){
return-0x1<(_0x167e76['textContent']||_0x167e76['innerText']||_0x1a3bdc(_0x167e76))['indexOf'](_0x171cb3);

};

}),'lang':_0x3dc160(function(_0x1a1404){
return _0x1d809f['test'](_0x1a1404||'')||_0x4ac178['error']('unsupported\x20lang:\x20'+_0x1a1404),_0x1a1404=_0x1a1404['replace'](_0x185642,_0x504071)['toLowerCase'](),function(_0x5b3e63){
var _0x58c8d1;
do if(_0x58c8d1=_0x174e83?_0x5b3e63['lang']:_0x5b3e63['getAttribute']('xml:lang')||_0x5b3e63['getAttribute']('lang'))return _0x58c8d1=_0x58c8d1['toLowerCase'](),_0x58c8d1===_0x1a1404||0x0===_0x58c8d1['indexOf'](_0x1a1404+'-');
while((_0x5b3e63=_0x5b3e63['parentNode'])&&0x1===_0x5b3e63['nodeType']);
return!0x1;

};

}),'target':function(_0x5d4eb7){
var _0x36236d=_0x5ddb21['location']&&_0x5ddb21['location']['hash'];
return _0x36236d&&_0x36236d['slice'](0x1)===_0x5d4eb7['id'];

},'root':function(_0x474f17){
return _0x474f17===_0x3c1f8a;

},'focus':function(_0x3c57c9){
return _0x3c57c9===_0x2dd231['activeElement']&&(!_0x2dd231['hasFocus']||_0x2dd231['hasFocus']())&&!(!_0x3c57c9['type']&&!_0x3c57c9['href']&&!~_0x3c57c9['tabIndex']);

},'enabled':_0x2c2f60(!0x1),'disabled':_0x2c2f60(!0x0),'checked':function(_0x3ceddd){
var _0x1a315d=_0x3ceddd['nodeName']['toLowerCase']();
return'input'===_0x1a315d&&!!_0x3ceddd['checked']||'option'===_0x1a315d&&!!_0x3ceddd['selected'];

},'selected':function(_0x5a9ec3){
return _0x5a9ec3['parentNode']&&_0x5a9ec3['parentNode']['selectedIndex'],!0x0===_0x5a9ec3['selected'];

},'empty':function(_0x5087a0){
for(_0x5087a0=_0x5087a0['firstChild'];
_0x5087a0;
_0x5087a0=_0x5087a0['nextSibling'])if(0x6>_0x5087a0['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x1aefea){
return!_0xcff138['pseudos']['empty'](_0x1aefea);

},'header':function(_0x180359){
return _0x456d0c['test'](_0x180359['nodeName']);

},'input':function(_0x56ef7d){
return _0x3e205c['test'](_0x56ef7d['nodeName']);

},'button':function(_0x5d4144){
var _0x31233b=_0x5d4144['nodeName']['toLowerCase']();
return'input'===_0x31233b&&'button'===_0x5d4144['type']||'button'===_0x31233b;

},'text':function(_0x5ab120){
var _0x3d7555;
return'input'===_0x5ab120['nodeName']['toLowerCase']()&&'text'===_0x5ab120['type']&&(null==(_0x3d7555=_0x5ab120['getAttribute']('type'))||'text'===_0x3d7555['toLowerCase']());

},'first':_0x5b2073(function(){
return[0x0];

}),'last':_0x5b2073(function(_0x496523,_0x3d7e4a){
return[_0x3d7e4a-0x1];

}),'eq':_0x5b2073(function(_0x53f044,_0x44b925,_0x20d58f){
return[0x0>_0x20d58f?_0x20d58f+_0x44b925:_0x20d58f];

}),'even':_0x5b2073(function(_0x2a9980,_0x37edc9){
for(var _0x43d170=0x0;
_0x43d170<_0x37edc9;
_0x43d170+=0x2)_0x2a9980['push'](_0x43d170);
return _0x2a9980;

}),'odd':_0x5b2073(function(_0x338f0e,_0x216969){
for(var _0xa85541=0x1;
_0xa85541<_0x216969;
_0xa85541+=0x2)_0x338f0e['push'](_0xa85541);
return _0x338f0e;

}),'lt':_0x5b2073(function(_0x54df96,_0x28778a,_0x2fc5fd){
for(_0x28778a=0x0>_0x2fc5fd?_0x2fc5fd+_0x28778a:_0x2fc5fd;
0x0<=--_0x28778a;
)_0x54df96['push'](_0x28778a);
return _0x54df96;

}),'gt':_0x5b2073(function(_0x2860f8,_0x220f1b,_0x1a07bd){
for(_0x1a07bd=0x0>_0x1a07bd?_0x1a07bd+_0x220f1b:_0x1a07bd;
++_0x1a07bd<_0x220f1b;
)_0x2860f8['push'](_0x1a07bd);
return _0x2860f8;

})
}
};
_0xcff138['pseudos']['nth']=_0xcff138['pseudos']['eq'];
for(_0x52cc7f in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0xcff138['pseudos'][_0x52cc7f]=_0x47efbd(_0x52cc7f);
for(_0x52cc7f in{
'submit':!0x0,'reset':!0x0
})_0xcff138['pseudos'][_0x52cc7f]=_0x38990b(_0x52cc7f);
_0x2db780['prototype']=_0xcff138['filters']=_0xcff138['pseudos'];
_0xcff138['setFilters']=new _0x2db780();
_0x372dd2=_0x4ac178['tokenize']=function(_0x22e919,_0x4deb47){
var _0x3aa81c,_0x467c6f,_0x4f2b37,_0x2e6673,_0x1441e6,_0x53119,_0x2032b9;
if(_0x1441e6=_0x36442a[_0x22e919+'\x20'])return _0x4deb47?0x0:_0x1441e6['slice'](0x0);
_0x1441e6=_0x22e919;
_0x53119=[];
for(_0x2032b9=_0xcff138['preFilter'];
_0x1441e6;
){
_0x3aa81c&&!(_0x467c6f=_0x595bdd['exec'](_0x1441e6))||(_0x467c6f&&(_0x1441e6=_0x1441e6['slice'](_0x467c6f[0x0]['length'])||_0x1441e6),_0x53119['push'](_0x4f2b37=[]));
_0x3aa81c=!0x1;
(_0x467c6f=_0x4cea70['exec'](_0x1441e6))&&(_0x3aa81c=_0x467c6f['shift'](),_0x4f2b37['push']({
'value':_0x3aa81c,'type':_0x467c6f[0x0]['replace'](_0x5dd500,'\x20')
}),_0x1441e6=_0x1441e6['slice'](_0x3aa81c['length']));
for(_0x2e6673 in _0xcff138['filter'])!(_0x467c6f=_0x584ec4[_0x2e6673]['exec'](_0x1441e6))||_0x2032b9[_0x2e6673]&&!(_0x467c6f=_0x2032b9[_0x2e6673](_0x467c6f))||(_0x3aa81c=_0x467c6f['shift'](),_0x4f2b37['push']({
'value':_0x3aa81c,'type':_0x2e6673,'matches':_0x467c6f
}),_0x1441e6=_0x1441e6['slice'](_0x3aa81c['length']));
if(!_0x3aa81c)break;

}return _0x4deb47?_0x1441e6['length']:_0x1441e6?_0x4ac178['error'](_0x22e919):_0x36442a(_0x22e919,_0x53119)['slice'](0x0);

};
_0x1321ed=(_0x1e2cd1=_0x4ac178['compile']=function(_0x256743,_0x19a5cb){
var _0xb7ef55,_0x315a53=[],_0x2012fd=[],_0x4d5775=_0x30fac4[_0x256743+'\x20'];
if(!_0x4d5775){
_0x19a5cb||(_0x19a5cb=_0x372dd2(_0x256743));
for(_0xb7ef55=_0x19a5cb['length'];
_0xb7ef55--;
)_0x4d5775=_0x8e85f9(_0x19a5cb[_0xb7ef55]),_0x4d5775[_0x12e4f6]?_0x315a53['push'](_0x4d5775):_0x2012fd['push'](_0x4d5775);
_0xb7ef55=_0x30fac4;
var _0x3c8ca0=0x0<_0x315a53['length'],_0x14d1c0=0x0<_0x2012fd['length'],_0x4d5775=function(_0x2930b8,_0x1e51d8,_0x4f3852,_0x163f77,_0x22bfbe){
var _0x1b1d9c,_0x4ad9ae,_0x366d94,_0x5d4062=0x0,_0x2a29a6='0',_0x23ca3b=_0x2930b8&&[],_0x4d3997=[],_0x47fc97=_0x1e6cbb,_0xfec63e=_0x2930b8||_0x14d1c0&&_0xcff138['find']['TAG']('*',_0x22bfbe),_0x1f9710=_0x33e8a5+=null==_0x47fc97?0x1:Math['random']()||0.1,_0x899fad=_0xfec63e['length'];
for(_0x22bfbe&&(_0x1e6cbb=_0x1e51d8===_0x2dd231||_0x1e51d8||_0x22bfbe);
_0x2a29a6!==_0x899fad&&null!=(_0x1b1d9c=_0xfec63e[_0x2a29a6]);
_0x2a29a6++){
if(_0x14d1c0&&_0x1b1d9c){
_0x4ad9ae=0x0;
for(_0x1e51d8||_0x1b1d9c['ownerDocument']===_0x2dd231||(_0x50e532(_0x1b1d9c),_0x4f3852=!_0x174e83);
_0x366d94=_0x2012fd[_0x4ad9ae++];
)if(_0x366d94(_0x1b1d9c,_0x1e51d8||_0x2dd231,_0x4f3852)){
_0x163f77['push'](_0x1b1d9c);
break;

}_0x22bfbe&&(_0x33e8a5=_0x1f9710);

}_0x3c8ca0&&((_0x1b1d9c=!_0x366d94&&_0x1b1d9c)&&_0x5d4062--,_0x2930b8&&_0x23ca3b['push'](_0x1b1d9c));

}if(_0x5d4062+=_0x2a29a6,_0x3c8ca0&&_0x2a29a6!==_0x5d4062){
for(_0x4ad9ae=0x0;
_0x366d94=_0x315a53[_0x4ad9ae++];
)_0x366d94(_0x23ca3b,_0x4d3997,_0x1e51d8,_0x4f3852);
if(_0x2930b8){
if(0x0<_0x5d4062)for(;
_0x2a29a6--;
)_0x23ca3b[_0x2a29a6]||_0x4d3997[_0x2a29a6]||(_0x4d3997[_0x2a29a6]=_0x135ce9['call'](_0x163f77));
_0x4d3997=_0x184481(_0x4d3997);

}_0x5145f0['apply'](_0x163f77,_0x4d3997);
_0x22bfbe&&!_0x2930b8&&0x0<_0x4d3997['length']&&0x1<_0x5d4062+_0x315a53['length']&&_0x4ac178['uniqueSort'](_0x163f77);

}return _0x22bfbe&&(_0x33e8a5=_0x1f9710,_0x1e6cbb=_0x47fc97),_0x23ca3b;

},_0x4d5775=_0x3c8ca0?_0x3dc160(_0x4d5775):_0x4d5775,_0x4d5775=_0xb7ef55(_0x256743,_0x4d5775);
_0x4d5775['selector']=_0x256743;

}return _0x4d5775;

},_0x2116cb=_0x4ac178['select']=function(_0xbb90e1,_0x5d2262,_0x25cf1d,_0x1d5e1f){
var _0x195792,_0x4846fb,_0x56e870,_0x20a3b7,_0x3129f8,_0x40acff='function'==typeof _0xbb90e1&&_0xbb90e1,_0x34c80b=!_0x1d5e1f&&_0x372dd2(_0xbb90e1=_0x40acff['selector']||_0xbb90e1);
if(_0x25cf1d=_0x25cf1d||[],0x1===_0x34c80b['length']){
if(_0x4846fb=_0x34c80b[0x0]=_0x34c80b[0x0]['slice'](0x0),0x2<_0x4846fb['length']&&'ID'===(_0x56e870=_0x4846fb[0x0])['type']&&0x9===_0x5d2262['nodeType']&&_0x174e83&&_0xcff138['relative'][_0x4846fb[0x1]['type']]){
if(_0x5d2262=(_0xcff138['find']['ID'](_0x56e870['matches'][0x0]['replace'](_0x185642,_0x504071),_0x5d2262)||[])[0x0],!_0x5d2262)return _0x25cf1d;
_0x40acff&&(_0x5d2262=_0x5d2262['parentNode']);
_0xbb90e1=_0xbb90e1['slice'](_0x4846fb['shift']()['value']['length']);

}for(_0x195792=_0x584ec4['needsContext']['test'](_0xbb90e1)?0x0:_0x4846fb['length'];
_0x195792--&&!(_0x56e870=_0x4846fb[_0x195792],_0xcff138['relative'][_0x20a3b7=_0x56e870['type']]);
)if((_0x3129f8=_0xcff138['find'][_0x20a3b7])&&(_0x1d5e1f=_0x3129f8(_0x56e870['matches'][0x0]['replace'](_0x185642,_0x504071),_0x17e15d['test'](_0x4846fb[0x0]['type'])&&_0x359cc9(_0x5d2262['parentNode'])||_0x5d2262))){
if(_0x4846fb['splice'](_0x195792,0x1),_0xbb90e1=_0x1d5e1f['length']&&_0x5da443(_0x4846fb),!_0xbb90e1)return _0x5145f0['apply'](_0x25cf1d,_0x1d5e1f),_0x25cf1d;
break;

}
}return(_0x40acff||_0x1e2cd1(_0xbb90e1,_0x34c80b))(_0x1d5e1f,_0x5d2262,!_0x174e83,_0x25cf1d,!_0x5d2262||_0x17e15d['test'](_0xbb90e1)&&_0x359cc9(_0x5d2262['parentNode'])||_0x5d2262),_0x25cf1d;

},_0x452151['sortStable']=_0x12e4f6['split']('')['sort'](_0x16253b)['join']('')===_0x12e4f6,_0x452151['detectDuplicates']=!!_0x31f47b,_0x50e532(),_0x452151['sortDetached']=_0x46a6a0(function(_0x2f5577){
return 0x1&_0x2f5577['compareDocumentPosition'](_0x2dd231['createElement']('fieldset'));

}),_0x46a6a0(function(_0x541f93){
return _0x541f93['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x541f93['firstChild']['getAttribute']('href');

})||_0x3dc047('type|href|height|width',function(_0x497c50,_0x3abd2f,_0x4d1876){
if(!_0x4d1876)return _0x497c50['getAttribute'](_0x3abd2f,'type'===_0x3abd2f['toLowerCase']()?0x1:0x2);

}),_0x452151['attributes']&&_0x46a6a0(function(_0x5abc5b){
return _0x5abc5b['innerHTML']='<input/>',_0x5abc5b['firstChild']['setAttribute']('value',''),''===_0x5abc5b['firstChild']['getAttribute']('value');

})||_0x3dc047('value',function(_0x410066,_0x80e5c,_0x3c3501){
if(!_0x3c3501&&'input'===_0x410066['nodeName']['toLowerCase']())return _0x410066['defaultValue'];

}),_0x46a6a0(function(_0x5eff6a){
return null==_0x5eff6a['getAttribute']('disabled');

})||_0x3dc047('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0xb19c91,_0x1ea97c,_0x3fc0b5){
var _0x469070;
if(!_0x3fc0b5)return!0x0===_0xb19c91[_0x1ea97c]?_0x1ea97c['toLowerCase']():(_0x469070=_0xb19c91['getAttributeNode'](_0x1ea97c))&&_0x469070['specified']?_0x469070['value']:null;

}),_0x4ac178);
_0x86a106['find']=_0x1321ed;
_0x86a106['expr']=_0x1321ed['selectors'];
_0x86a106['expr'][':']=_0x86a106['expr']['pseudos'];
_0x86a106['uniqueSort']=_0x86a106['unique']=_0x1321ed['uniqueSort'];
_0x86a106['text']=_0x1321ed['getText'];
_0x86a106['isXMLDoc']=_0x1321ed['isXML'];
_0x86a106['contains']=_0x1321ed['contains'];
_0x86a106['escapeSelector']=_0x1321ed['escape'];
var _0xcfe1b4=function(_0x3f2b92,_0x5c2d9c,_0x215ba8){
for(var _0x7e2e18=[],_0x4fc03e=void 0x0!==_0x215ba8;
(_0x3f2b92=_0x3f2b92[_0x5c2d9c])&&0x9!==_0x3f2b92['nodeType'];
)if(0x1===_0x3f2b92['nodeType']){
if(_0x4fc03e&&_0x86a106(_0x3f2b92)['is'](_0x215ba8))break;
_0x7e2e18['push'](_0x3f2b92);

}return _0x7e2e18;

},_0x18a920=function(_0x1a0f21,_0x1af546){
for(var _0x120480=[];
_0x1a0f21;
_0x1a0f21=_0x1a0f21['nextSibling'])0x1===_0x1a0f21['nodeType']&&_0x1a0f21!==_0x1af546&&_0x120480['push'](_0x1a0f21);
return _0x120480;

},_0x3dec56=_0x86a106['expr']['match']['needsContext'],_0x530886=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x55e286=/^.[^:#\[\.,]*$/;
_0x86a106['filter']=function(_0x529bcd,_0x550f3d,_0x1a7aba){
var _0x4aa6e4=_0x550f3d[0x0];
return _0x1a7aba&&(_0x529bcd=':not('+_0x529bcd+')'),0x1===_0x550f3d['length']&&0x1===_0x4aa6e4['nodeType']?_0x86a106['find']['matchesSelector'](_0x4aa6e4,_0x529bcd)?[_0x4aa6e4]:[]:_0x86a106['find']['matches'](_0x529bcd,_0x86a106['grep'](_0x550f3d,function(_0x178f21){
return 0x1===_0x178f21['nodeType'];

}));

};
_0x86a106['fn']['extend']({
'find':function(_0x6bc13){
var _0xe6c1f1,_0xc9e22b,_0x3ec21e=this['length'],_0x27bb6f=this;
if('string'!=typeof _0x6bc13)return this['pushStack'](_0x86a106(_0x6bc13)['filter'](function(){
for(_0xe6c1f1=0x0;
_0xe6c1f1<_0x3ec21e;
_0xe6c1f1++)if(_0x86a106['contains'](_0x27bb6f[_0xe6c1f1],this))return!0x0;

}));
_0xc9e22b=this['pushStack']([]);
for(_0xe6c1f1=0x0;
_0xe6c1f1<_0x3ec21e;
_0xe6c1f1++)_0x86a106['find'](_0x6bc13,_0x27bb6f[_0xe6c1f1],_0xc9e22b);
return 0x1<_0x3ec21e?_0x86a106['uniqueSort'](_0xc9e22b):_0xc9e22b;

},'filter':function(_0x1d4382){
return this['pushStack'](_0x1b5ace(this,_0x1d4382||[],!0x1));

},'not':function(_0x596991){
return this['pushStack'](_0x1b5ace(this,_0x596991||[],!0x0));

},'is':function(_0x213be1){
return!!_0x1b5ace(this,'string'==typeof _0x213be1&&_0x3dec56['test'](_0x213be1)?_0x86a106(_0x213be1):_0x213be1||[],!0x1)['length'];

}
});
var _0x1db5c8,_0x27e075=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x86a106['fn']['init']=function(_0x228a05,_0x3356bf,_0x5eac20){
var _0x337d8f,_0x5a92f9;
if(!_0x228a05)return this;
if(_0x5eac20=_0x5eac20||_0x1db5c8,'string'==typeof _0x228a05){
if(_0x337d8f='<'===_0x228a05[0x0]&&'>'===_0x228a05[_0x228a05['length']-0x1]&&0x3<=_0x228a05['length']?[null,_0x228a05,null]:_0x27e075['exec'](_0x228a05),!_0x337d8f||!_0x337d8f[0x1]&&_0x3356bf)return!_0x3356bf||_0x3356bf['jquery']?(_0x3356bf||_0x5eac20)['find'](_0x228a05):this['constructor'](_0x3356bf)['find'](_0x228a05);
if(_0x337d8f[0x1]){
if(_0x3356bf=_0x3356bf instanceof _0x86a106?_0x3356bf[0x0]:_0x3356bf,_0x86a106['merge'](this,_0x86a106['parseHTML'](_0x337d8f[0x1],_0x3356bf&&_0x3356bf['nodeType']?_0x3356bf['ownerDocument']||_0x3356bf:_0x33fe1b,!0x0)),_0x530886['test'](_0x337d8f[0x1])&&_0x86a106['isPlainObject'](_0x3356bf))for(_0x337d8f in _0x3356bf)_0x86a106['isFunction'](this[_0x337d8f])?this[_0x337d8f](_0x3356bf[_0x337d8f]):this['attr'](_0x337d8f,_0x3356bf[_0x337d8f]);
return this;

}return _0x5a92f9=_0x33fe1b['getElementById'](_0x337d8f[0x2]),_0x5a92f9&&(this[0x0]=_0x5a92f9,this['length']=0x1),this;

}return _0x228a05['nodeType']?(this[0x0]=_0x228a05,this['length']=0x1,this):_0x86a106['isFunction'](_0x228a05)?void 0x0!==_0x5eac20['ready']?_0x5eac20['ready'](_0x228a05):_0x228a05(_0x86a106):_0x86a106['makeArray'](_0x228a05,this);

})['prototype']=_0x86a106['fn'];
_0x1db5c8=_0x86a106(_0x33fe1b);
var _0x43933b=/^(?:parents|prev(?:Until|All))/,_0x25cc35={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x86a106['fn']['extend']({
'has':function(_0x38b5b1){
var _0x2b0536=_0x86a106(_0x38b5b1,this),_0x156d4e=_0x2b0536['length'];
return this['filter'](function(){
for(var _0xa7e37d=0x0;
_0xa7e37d<_0x156d4e;
_0xa7e37d++)if(_0x86a106['contains'](this,_0x2b0536[_0xa7e37d]))return!0x0;

});

},'closest':function(_0x2bdda0,_0x33716a){
var _0x5077b0,_0x3d0b5a=0x0,_0x2fddb5=this['length'],_0x7ea9f9=[],_0x5eb096='string'!=typeof _0x2bdda0&&_0x86a106(_0x2bdda0);
if(!_0x3dec56['test'](_0x2bdda0))for(;
_0x3d0b5a<_0x2fddb5;
_0x3d0b5a++)for(_0x5077b0=this[_0x3d0b5a];
_0x5077b0&&_0x5077b0!==_0x33716a;
_0x5077b0=_0x5077b0['parentNode'])if(0xb>_0x5077b0['nodeType']&&(_0x5eb096?-0x1<_0x5eb096['index'](_0x5077b0):0x1===_0x5077b0['nodeType']&&_0x86a106['find']['matchesSelector'](_0x5077b0,_0x2bdda0))){
_0x7ea9f9['push'](_0x5077b0);
break;

}return this['pushStack'](0x1<_0x7ea9f9['length']?_0x86a106['uniqueSort'](_0x7ea9f9):_0x7ea9f9);

},'index':function(_0x36a5bd){
return _0x36a5bd?'string'==typeof _0x36a5bd?_0xd854fe['call'](_0x86a106(_0x36a5bd),this[0x0]):_0xd854fe['call'](this,_0x36a5bd['jquery']?_0x36a5bd[0x0]:_0x36a5bd):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x3b0a80,_0xc486dc){
return this['pushStack'](_0x86a106['uniqueSort'](_0x86a106['merge'](this['get'](),_0x86a106(_0x3b0a80,_0xc486dc))));

},'addBack':function(_0x4d3310){
return this['add'](null==_0x4d3310?this['prevObject']:this['prevObject']['filter'](_0x4d3310));

}
});
_0x86a106['each']({
'parent':function(_0x226fd6){
return(_0x226fd6=_0x226fd6['parentNode'])&&0xb!==_0x226fd6['nodeType']?_0x226fd6:null;

},'parents':function(_0x4449d0){
return _0xcfe1b4(_0x4449d0,'parentNode');

},'parentsUntil':function(_0x466a65,_0x224916,_0x111b1a){
return _0xcfe1b4(_0x466a65,'parentNode',_0x111b1a);

},'next':function(_0x45e679){
return _0x992ac5(_0x45e679,'nextSibling');

},'prev':function(_0xd43323){
return _0x992ac5(_0xd43323,'previousSibling');

},'nextAll':function(_0x1fc333){
return _0xcfe1b4(_0x1fc333,'nextSibling');

},'prevAll':function(_0x24cc84){
return _0xcfe1b4(_0x24cc84,'previousSibling');

},'nextUntil':function(_0x5826f7,_0x11d379,_0x1fe58b){
return _0xcfe1b4(_0x5826f7,'nextSibling',_0x1fe58b);

},'prevUntil':function(_0x336b16,_0x2897e9,_0x4a4f7e){
return _0xcfe1b4(_0x336b16,'previousSibling',_0x4a4f7e);

},'siblings':function(_0x1dd184){
return _0x18a920((_0x1dd184['parentNode']||{

})['firstChild'],_0x1dd184);

},'children':function(_0x111d7a){
return _0x18a920(_0x111d7a['firstChild']);

},'contents':function(_0x5c3b55){
return _0xca6de9(_0x5c3b55,'iframe')?_0x5c3b55['contentDocument']:(_0xca6de9(_0x5c3b55,'template')&&(_0x5c3b55=_0x5c3b55['content']||_0x5c3b55),_0x86a106['merge']([],_0x5c3b55['childNodes']));

}
},function(_0x4d108e,_0x1a9c1b){
_0x86a106['fn'][_0x4d108e]=function(_0x53b285,_0xa76a23){
var _0x37d1d0=_0x86a106['map'](this,_0x1a9c1b,_0x53b285);
return'Until'!==_0x4d108e['slice'](-0x5)&&(_0xa76a23=_0x53b285),_0xa76a23&&'string'==typeof _0xa76a23&&(_0x37d1d0=_0x86a106['filter'](_0xa76a23,_0x37d1d0)),0x1<this['length']&&(_0x25cc35[_0x4d108e]||_0x86a106['uniqueSort'](_0x37d1d0),_0x43933b['test'](_0x4d108e)&&_0x37d1d0['reverse']()),this['pushStack'](_0x37d1d0);

};

});
var _0x342fb3=/[^\x20\t\r\n\f]+/g;
_0x86a106['Callbacks']=function(_0x2ec751){
var _0x7c8086;
if('string'==typeof _0x2ec751){
var _0x12fc74={

};
_0x7c8086=(_0x86a106['each'](_0x2ec751['match'](_0x342fb3)||[],function(_0x33d375,_0x56829e){
_0x12fc74[_0x56829e]=!0x0;

}),_0x12fc74);

}else _0x7c8086=_0x86a106['extend']({

},_0x2ec751);
_0x2ec751=_0x7c8086;
var _0x2b2f93,_0x4b6fa4,_0x23a905,_0x22ce18,_0xd7defc=[],_0x574ea8=[],_0x142410=-0x1,_0x54516f=function(){
_0x22ce18=_0x22ce18||_0x2ec751['once'];
for(_0x23a905=_0x2b2f93=!0x0;
_0x574ea8['length'];
_0x142410=-0x1)for(_0x4b6fa4=_0x574ea8['shift']();
++_0x142410<_0xd7defc['length'];
)!0x1===_0xd7defc[_0x142410]['apply'](_0x4b6fa4[0x0],_0x4b6fa4[0x1])&&_0x2ec751['stopOnFalse']&&(_0x142410=_0xd7defc['length'],_0x4b6fa4=!0x1);
_0x2ec751['memory']||(_0x4b6fa4=!0x1);
_0x2b2f93=!0x1;
_0x22ce18&&(_0xd7defc=_0x4b6fa4?[]:'');

},_0xc806ce={
'add':function(){
return _0xd7defc&&(_0x4b6fa4&&!_0x2b2f93&&(_0x142410=_0xd7defc['length']-0x1,_0x574ea8['push'](_0x4b6fa4)),function _0x532513(_0x407fa3){
_0x86a106['each'](_0x407fa3,function(_0x3d9fe5,_0x2e5814){
_0x86a106['isFunction'](_0x2e5814)?_0x2ec751['unique']&&_0xc806ce['has'](_0x2e5814)||_0xd7defc['push'](_0x2e5814):_0x2e5814&&_0x2e5814['length']&&'string'!==_0x86a106['type'](_0x2e5814)&&_0x532513(_0x2e5814);

});

}(arguments),_0x4b6fa4&&!_0x2b2f93&&_0x54516f()),this;

},'remove':function(){
return _0x86a106['each'](arguments,function(_0x1d00a2,_0x2d07ce){
for(var _0x4f6e70;
-0x1<(_0x4f6e70=_0x86a106['inArray'](_0x2d07ce,_0xd7defc,_0x4f6e70));
)_0xd7defc['splice'](_0x4f6e70,0x1),_0x4f6e70<=_0x142410&&_0x142410--;

}),this;

},'has':function(_0xfbcf27){
return _0xfbcf27?-0x1<_0x86a106['inArray'](_0xfbcf27,_0xd7defc):0x0<_0xd7defc['length'];

},'empty':function(){
return _0xd7defc&&(_0xd7defc=[]),this;

},'disable':function(){
return _0x22ce18=_0x574ea8=[],_0xd7defc=_0x4b6fa4='',this;

},'disabled':function(){
return!_0xd7defc;

},'lock':function(){
return _0x22ce18=_0x574ea8=[],_0x4b6fa4||_0x2b2f93||(_0xd7defc=_0x4b6fa4=''),this;

},'locked':function(){
return!!_0x22ce18;

},'fireWith':function(_0x37212d,_0x1c48da){
return _0x22ce18||(_0x1c48da=_0x1c48da||[],_0x1c48da=[_0x37212d,_0x1c48da['slice']?_0x1c48da['slice']():_0x1c48da],_0x574ea8['push'](_0x1c48da),_0x2b2f93||_0x54516f()),this;

},'fire':function(){
return _0xc806ce['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x23a905;

}
};
return _0xc806ce;

};
_0x86a106['extend']({
'Deferred':function(_0x1c3447){
var _0x3a569e=[['notify','progress',_0x86a106['Callbacks']('memory'),_0x86a106['Callbacks']('memory'),0x2],['resolve','done',_0x86a106['Callbacks']('once\x20memory'),_0x86a106['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x86a106['Callbacks']('once\x20memory'),_0x86a106['Callbacks']('once\x20memory'),0x1,'rejected']],_0x5b97de='pending',_0x53173c={
'state':function(){
return _0x5b97de;

},'always':function(){
return _0x4b596d['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x1e63d7){
return _0x53173c['then'](null,_0x1e63d7);

},'pipe':function(){
var _0x223395=arguments;
return _0x86a106['Deferred'](function(_0x4b71b0){
_0x86a106['each'](_0x3a569e,function(_0xf7f002,_0x32bd96){
var _0x558a8a=_0x86a106['isFunction'](_0x223395[_0x32bd96[0x4]])&&_0x223395[_0x32bd96[0x4]];
_0x4b596d[_0x32bd96[0x1]](function(){
var _0x1d8c69=_0x558a8a&&_0x558a8a['apply'](this,arguments);
_0x1d8c69&&_0x86a106['isFunction'](_0x1d8c69['promise'])?_0x1d8c69['promise']()['progress'](_0x4b71b0['notify'])['done'](_0x4b71b0['resolve'])['fail'](_0x4b71b0['reject']):_0x4b71b0[_0x32bd96[0x0]+'With'](this,_0x558a8a?[_0x1d8c69]:arguments);

});

});
_0x223395=null;

})['promise']();

},'then':function(_0x59c954,_0x211dec,_0x24086c){
function _0x46caf1(_0x779b99,_0x15e571,_0x3f83bd,_0x3d950f){
return function(){
var _0x15c7a1=this,_0x1d34d2=arguments,_0x40460e=function(){
var _0x18aac1,_0x134a0a;
if(!(_0x779b99<_0x3a6c83)){
if(_0x18aac1=_0x3f83bd['apply'](_0x15c7a1,_0x1d34d2),_0x18aac1===_0x15e571['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x134a0a=_0x18aac1&&('object'==typeof _0x18aac1||'function'==typeof _0x18aac1)&&_0x18aac1['then'];
_0x86a106['isFunction'](_0x134a0a)?_0x3d950f?_0x134a0a['call'](_0x18aac1,_0x46caf1(_0x3a6c83,_0x15e571,_0x446b27,_0x3d950f),_0x46caf1(_0x3a6c83,_0x15e571,_0x41c44c,_0x3d950f)):(_0x3a6c83++,_0x134a0a['call'](_0x18aac1,_0x46caf1(_0x3a6c83,_0x15e571,_0x446b27,_0x3d950f),_0x46caf1(_0x3a6c83,_0x15e571,_0x41c44c,_0x3d950f),_0x46caf1(_0x3a6c83,_0x15e571,_0x446b27,_0x15e571['notifyWith']))):(_0x3f83bd!==_0x446b27&&(_0x15c7a1=void 0x0,_0x1d34d2=[_0x18aac1]),(_0x3d950f||_0x15e571['resolveWith'])(_0x15c7a1,_0x1d34d2));

}
},_0x2e48fc=_0x3d950f?_0x40460e:function(){
try{
_0x40460e();

}catch(_0x1a67a8){
_0x86a106['Deferred']['exceptionHook']&&_0x86a106['Deferred']['exceptionHook'](_0x1a67a8,_0x2e48fc['stackTrace']),_0x779b99+0x1>=_0x3a6c83&&(_0x3f83bd!==_0x41c44c&&(_0x15c7a1=void 0x0,_0x1d34d2=[_0x1a67a8]),_0x15e571['rejectWith'](_0x15c7a1,_0x1d34d2));

}
};
_0x779b99?_0x2e48fc():(_0x86a106['Deferred']['getStackHook']&&(_0x2e48fc['stackTrace']=_0x86a106['Deferred']['getStackHook']()),_0x4ba0cd['setTimeout'](_0x2e48fc));

};

}var _0x3a6c83=0x0;
return _0x86a106['Deferred'](function(_0x577173){
_0x3a569e[0x0][0x3]['add'](_0x46caf1(0x0,_0x577173,_0x86a106['isFunction'](_0x24086c)?_0x24086c:_0x446b27,_0x577173['notifyWith']));
_0x3a569e[0x1][0x3]['add'](_0x46caf1(0x0,_0x577173,_0x86a106['isFunction'](_0x59c954)?_0x59c954:_0x446b27));
_0x3a569e[0x2][0x3]['add'](_0x46caf1(0x0,_0x577173,_0x86a106['isFunction'](_0x211dec)?_0x211dec:_0x41c44c));

})['promise']();

},'promise':function(_0x4cab1b){
return null!=_0x4cab1b?_0x86a106['extend'](_0x4cab1b,_0x53173c):_0x53173c;

}
},_0x4b596d={

};
return _0x86a106['each'](_0x3a569e,function(_0x4cc224,_0x222bf7){
var _0x1dc32b=_0x222bf7[0x2],_0x4222ab=_0x222bf7[0x5];
_0x53173c[_0x222bf7[0x1]]=_0x1dc32b['add'];
_0x4222ab&&_0x1dc32b['add'](function(){
_0x5b97de=_0x4222ab;

},_0x3a569e[0x3-_0x4cc224][0x2]['disable'],_0x3a569e[0x0][0x2]['lock']);
_0x1dc32b['add'](_0x222bf7[0x3]['fire']);
_0x4b596d[_0x222bf7[0x0]]=function(){
return _0x4b596d[_0x222bf7[0x0]+'With'](this===_0x4b596d?void 0x0:this,arguments),this;

};
_0x4b596d[_0x222bf7[0x0]+'With']=_0x1dc32b['fireWith'];

}),_0x53173c['promise'](_0x4b596d),_0x1c3447&&_0x1c3447['call'](_0x4b596d,_0x4b596d),_0x4b596d;

},'when':function(_0x2cf88a){
var _0x3a936e=arguments['length'],_0x524403=_0x3a936e,_0x33415e=Array(_0x524403),_0x57602c=_0x100255['call'](arguments),_0x52e1a6=_0x86a106['Deferred'](),_0x42f5c6=function(_0x49abf1){
return function(_0x28bb08){
_0x33415e[_0x49abf1]=this;
_0x57602c[_0x49abf1]=0x1<arguments['length']?_0x100255['call'](arguments):_0x28bb08;
--_0x3a936e||_0x52e1a6['resolveWith'](_0x33415e,_0x57602c);

};

};
if(0x1>=_0x3a936e&&(_0x1eb062(_0x2cf88a,_0x52e1a6['done'](_0x42f5c6(_0x524403))['resolve'],_0x52e1a6['reject'],!_0x3a936e),'pending'===_0x52e1a6['state']()||_0x86a106['isFunction'](_0x57602c[_0x524403]&&_0x57602c[_0x524403]['then'])))return _0x52e1a6['then']();
for(;
_0x524403--;
)_0x1eb062(_0x57602c[_0x524403],_0x42f5c6(_0x524403),_0x52e1a6['reject']);
return _0x52e1a6['promise']();

}
});
var _0x594c22=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x86a106['Deferred']['exceptionHook']=function(_0xf56ec7,_0x282581){
_0x4ba0cd['console']&&_0x4ba0cd['console']['warn']&&_0xf56ec7&&_0x594c22['test'](_0xf56ec7['name'])&&_0x4ba0cd['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0xf56ec7['message'],_0xf56ec7['stack'],_0x282581);

};
_0x86a106['readyException']=function(_0x238d61){
_0x4ba0cd['setTimeout'](function(){
throw _0x238d61;

});

};
var _0x47005e=_0x86a106['Deferred']();
_0x86a106['fn']['ready']=function(_0x4578a4){
return _0x47005e['then'](_0x4578a4)['catch'](function(_0x4e6274){
_0x86a106['readyException'](_0x4e6274);

}),this;

};
_0x86a106['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x440236){
(!0x0===_0x440236?--_0x86a106['readyWait']:_0x86a106['isReady'])||(_0x86a106['isReady']=!0x0,!0x0!==_0x440236&&0x0<--_0x86a106['readyWait']||_0x47005e['resolveWith'](_0x33fe1b,[_0x86a106]));

}
});
_0x86a106['ready']['then']=_0x47005e['then'];
'complete'===_0x33fe1b['readyState']||'loading'!==_0x33fe1b['readyState']&&!_0x33fe1b['documentElement']['doScroll']?_0x4ba0cd['setTimeout'](_0x86a106['ready']):(_0x33fe1b['addEventListener']('DOMContentLoaded',_0x11aa5a),_0x4ba0cd['addEventListener']('load',_0x11aa5a));
var _0x229889=function(_0xa00709,_0x490e00,_0x2eab88,_0x490a59,_0x4f93d7,_0x4437ae,_0x30263e){
var _0x2a65c0=0x0,_0x46a61b=_0xa00709['length'],_0x24cb77=null==_0x2eab88;
if('object'===_0x86a106['type'](_0x2eab88))for(_0x2a65c0 in(_0x4f93d7=!0x0,_0x2eab88))_0x229889(_0xa00709,_0x490e00,_0x2a65c0,_0x2eab88[_0x2a65c0],!0x0,_0x4437ae,_0x30263e);
else if(void 0x0!==_0x490a59&&(_0x4f93d7=!0x0,_0x86a106['isFunction'](_0x490a59)||(_0x30263e=!0x0),_0x24cb77&&(_0x30263e?(_0x490e00['call'](_0xa00709,_0x490a59),_0x490e00=null):(_0x24cb77=_0x490e00,_0x490e00=function(_0x4c0cee,_0x55e350,_0x3d68c4){
return _0x24cb77['call'](_0x86a106(_0x4c0cee),_0x3d68c4);

})),_0x490e00))for(;
_0x2a65c0<_0x46a61b;
_0x2a65c0++)_0x490e00(_0xa00709[_0x2a65c0],_0x2eab88,_0x30263e?_0x490a59:_0x490a59['call'](_0xa00709[_0x2a65c0],_0x2a65c0,_0x490e00(_0xa00709[_0x2a65c0],_0x2eab88)));
return _0x4f93d7?_0xa00709:_0x24cb77?_0x490e00['call'](_0xa00709):_0x46a61b?_0x490e00(_0xa00709[0x0],_0x2eab88):_0x4437ae;

},_0x33435e=function(_0x15e6bb){
return 0x1===_0x15e6bb['nodeType']||0x9===_0x15e6bb['nodeType']||!+_0x15e6bb['nodeType'];

};
_0x10fe5a['uid']=0x1;
_0x10fe5a['prototype']={
'cache':function(_0x1a5655){
var _0x13cb75=_0x1a5655[this['expando']];
return _0x13cb75||(_0x13cb75={

},_0x33435e(_0x1a5655)&&(_0x1a5655['nodeType']?_0x1a5655[this['expando']]=_0x13cb75:Object['defineProperty'](_0x1a5655,this['expando'],{
'value':_0x13cb75,'configurable':!0x0
}))),_0x13cb75;

},'set':function(_0x2bc0d3,_0x5d93f5,_0x174e94){
var _0x99bb64;
_0x2bc0d3=this['cache'](_0x2bc0d3);
if('string'==typeof _0x5d93f5)_0x2bc0d3[_0x86a106['camelCase'](_0x5d93f5)]=_0x174e94;
else for(_0x99bb64 in _0x5d93f5)_0x2bc0d3[_0x86a106['camelCase'](_0x99bb64)]=_0x5d93f5[_0x99bb64];
return _0x2bc0d3;

},'get':function(_0x16e589,_0x5e1f39){
return void 0x0===_0x5e1f39?this['cache'](_0x16e589):_0x16e589[this['expando']]&&_0x16e589[this['expando']][_0x86a106['camelCase'](_0x5e1f39)];

},'access':function(_0x2141e7,_0x2a0b32,_0x51bf29){
return void 0x0===_0x2a0b32||_0x2a0b32&&'string'==typeof _0x2a0b32&&void 0x0===_0x51bf29?this['get'](_0x2141e7,_0x2a0b32):(this['set'](_0x2141e7,_0x2a0b32,_0x51bf29),void 0x0!==_0x51bf29?_0x51bf29:_0x2a0b32);

},'remove':function(_0x15aa42,_0x1bbfc4){
var _0x58ca12,_0x147436=_0x15aa42[this['expando']];
if(void 0x0!==_0x147436){
if(void 0x0!==_0x1bbfc4){
Array['isArray'](_0x1bbfc4)?_0x1bbfc4=_0x1bbfc4['map'](_0x86a106['camelCase']):(_0x1bbfc4=_0x86a106['camelCase'](_0x1bbfc4),_0x1bbfc4=_0x1bbfc4 in _0x147436?[_0x1bbfc4]:_0x1bbfc4['match'](_0x342fb3)||[]);
for(_0x58ca12=_0x1bbfc4['length'];
_0x58ca12--;
)delete _0x147436[_0x1bbfc4[_0x58ca12]];

}(void 0x0===_0x1bbfc4||_0x86a106['isEmptyObject'](_0x147436))&&(_0x15aa42['nodeType']?_0x15aa42[this['expando']]=void 0x0:delete _0x15aa42[this['expando']]);

}
},'hasData':function(_0x1786d4){
_0x1786d4=_0x1786d4[this['expando']];
return void 0x0!==_0x1786d4&&!_0x86a106['isEmptyObject'](_0x1786d4);

}
};
var _0xbd90fc=new _0x10fe5a(),_0x264b3d=new _0x10fe5a(),_0x583cc6=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x260695=/[A-Z]/g;
_0x86a106['extend']({
'hasData':function(_0x1d1525){
return _0x264b3d['hasData'](_0x1d1525)||_0xbd90fc['hasData'](_0x1d1525);

},'data':function(_0x57eb86,_0x25f566,_0x21b8eb){
return _0x264b3d['access'](_0x57eb86,_0x25f566,_0x21b8eb);

},'removeData':function(_0x11501c,_0x37f733){
_0x264b3d['remove'](_0x11501c,_0x37f733);

},'_data':function(_0x1f8776,_0x1f7d12,_0x3083b2){
return _0xbd90fc['access'](_0x1f8776,_0x1f7d12,_0x3083b2);

},'_removeData':function(_0xbef60e,_0x22a9cc){
_0xbd90fc['remove'](_0xbef60e,_0x22a9cc);

}
});
_0x86a106['fn']['extend']({
'data':function(_0x51c905,_0xebf17e){
var _0x25e34c,_0x5becb3,_0x33e8fe,_0x32b1c1=this[0x0],_0x52f07f=_0x32b1c1&&_0x32b1c1['attributes'];
if(void 0x0===_0x51c905){
if(this['length']&&(_0x33e8fe=_0x264b3d['get'](_0x32b1c1),0x1===_0x32b1c1['nodeType']&&!_0xbd90fc['get'](_0x32b1c1,'hasDataAttrs'))){
for(_0x25e34c=_0x52f07f['length'];
_0x25e34c--;
)_0x52f07f[_0x25e34c]&&(_0x5becb3=_0x52f07f[_0x25e34c]['name'],0x0===_0x5becb3['indexOf']('data-')&&(_0x5becb3=_0x86a106['camelCase'](_0x5becb3['slice'](0x5)),_0x47c401(_0x32b1c1,_0x5becb3,_0x33e8fe[_0x5becb3])));
_0xbd90fc['set'](_0x32b1c1,'hasDataAttrs',!0x0);

}return _0x33e8fe;

}return'object'==typeof _0x51c905?this['each'](function(){
_0x264b3d['set'](this,_0x51c905);

}):_0x229889(this,function(_0x46fbbb){
var _0xd9a324;
if(_0x32b1c1&&void 0x0===_0x46fbbb){
if((_0xd9a324=_0x264b3d['get'](_0x32b1c1,_0x51c905),void 0x0!==_0xd9a324)||(_0xd9a324=_0x47c401(_0x32b1c1,_0x51c905),void 0x0!==_0xd9a324))return _0xd9a324;

}else this['each'](function(){
_0x264b3d['set'](this,_0x51c905,_0x46fbbb);

});

},null,_0xebf17e,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x239864){
return this['each'](function(){
_0x264b3d['remove'](this,_0x239864);

});

}
});
_0x86a106['extend']({
'queue':function(_0x5bc8b1,_0x322330,_0x4d8a3c){
var _0x446702;
if(_0x5bc8b1)return _0x322330=(_0x322330||'fx')+'queue',_0x446702=_0xbd90fc['get'](_0x5bc8b1,_0x322330),_0x4d8a3c&&(!_0x446702||Array['isArray'](_0x4d8a3c)?_0x446702=_0xbd90fc['access'](_0x5bc8b1,_0x322330,_0x86a106['makeArray'](_0x4d8a3c)):_0x446702['push'](_0x4d8a3c)),_0x446702||[];

},'dequeue':function(_0xdacede,_0x1c1ee0){
_0x1c1ee0=_0x1c1ee0||'fx';
var _0x467c89=_0x86a106['queue'](_0xdacede,_0x1c1ee0),_0x52e2b9=_0x467c89['length'],_0x537471=_0x467c89['shift'](),_0x20327a=_0x86a106['_queueHooks'](_0xdacede,_0x1c1ee0),_0x4c9479=function(){
_0x86a106['dequeue'](_0xdacede,_0x1c1ee0);

};
'inprogress'===_0x537471&&(_0x537471=_0x467c89['shift'](),_0x52e2b9--);
_0x537471&&('fx'===_0x1c1ee0&&_0x467c89['unshift']('inprogress'),delete _0x20327a['stop'],_0x537471['call'](_0xdacede,_0x4c9479,_0x20327a));
!_0x52e2b9&&_0x20327a&&_0x20327a['empty']['fire']();

},'_queueHooks':function(_0x39ae3c,_0x1741f7){
var _0x1a18cd=_0x1741f7+'queueHooks';
return _0xbd90fc['get'](_0x39ae3c,_0x1a18cd)||_0xbd90fc['access'](_0x39ae3c,_0x1a18cd,{
'empty':_0x86a106['Callbacks']('once\x20memory')['add'](function(){
_0xbd90fc['remove'](_0x39ae3c,[_0x1741f7+'queue',_0x1a18cd]);

})
});

}
});
_0x86a106['fn']['extend']({
'queue':function(_0x4057e7,_0x214419){
var _0x2d7b1b=0x2;
return'string'!=typeof _0x4057e7&&(_0x214419=_0x4057e7,_0x4057e7='fx',_0x2d7b1b--),arguments['length']<_0x2d7b1b?_0x86a106['queue'](this[0x0],_0x4057e7):void 0x0===_0x214419?this:this['each'](function(){
var _0x336708=_0x86a106['queue'](this,_0x4057e7,_0x214419);
_0x86a106['_queueHooks'](this,_0x4057e7);
'fx'===_0x4057e7&&'inprogress'!==_0x336708[0x0]&&_0x86a106['dequeue'](this,_0x4057e7);

});

},'dequeue':function(_0x142bc8){
return this['each'](function(){
_0x86a106['dequeue'](this,_0x142bc8);

});

},'clearQueue':function(_0x3a8014){
return this['queue'](_0x3a8014||'fx',[]);

},'promise':function(_0x127a2d,_0x514f99){
var _0x21a31f,_0x3bde31=0x1,_0x3ef1e9=_0x86a106['Deferred'](),_0x5868c0=this,_0x42df93=this['length'],_0x37a89c=function(){
--_0x3bde31||_0x3ef1e9['resolveWith'](_0x5868c0,[_0x5868c0]);

};
'string'!=typeof _0x127a2d&&(_0x514f99=_0x127a2d,_0x127a2d=void 0x0);
for(_0x127a2d=_0x127a2d||'fx';
_0x42df93--;
)(_0x21a31f=_0xbd90fc['get'](_0x5868c0[_0x42df93],_0x127a2d+'queueHooks'))&&_0x21a31f['empty']&&(_0x3bde31++,_0x21a31f['empty']['add'](_0x37a89c));
return _0x37a89c(),_0x3ef1e9['promise'](_0x514f99);

}
});
var _0x4ba39c=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x50d10d=RegExp('^(?:([+-])=|)('+_0x4ba39c+')([a-z%]*)$','i'),_0x3bda4a=['Top','Right','Bottom','Left'],_0x21c5f2=function(_0x7b07e,_0x1cf728){
return _0x7b07e=_0x1cf728||_0x7b07e,'none'===_0x7b07e['style']['display']||''===_0x7b07e['style']['display']&&_0x86a106['contains'](_0x7b07e['ownerDocument'],_0x7b07e)&&'none'===_0x86a106['css'](_0x7b07e,'display');

},_0x233d65=function(_0x5e5d3f,_0x2accd6,_0x41b666,_0x147ed4){
var _0x11400a,_0x4ff609={

};
for(_0x11400a in _0x2accd6)_0x4ff609[_0x11400a]=_0x5e5d3f['style'][_0x11400a],_0x5e5d3f['style'][_0x11400a]=_0x2accd6[_0x11400a];
_0x41b666=_0x41b666['apply'](_0x5e5d3f,_0x147ed4||[]);
for(_0x11400a in _0x2accd6)_0x5e5d3f['style'][_0x11400a]=_0x4ff609[_0x11400a];
return _0x41b666;

},_0x3f7867={

};
_0x86a106['fn']['extend']({
'show':function(){
return _0x21a7ac(this,!0x0);

},'hide':function(){
return _0x21a7ac(this);

},'toggle':function(_0x32a624){
return'boolean'==typeof _0x32a624?_0x32a624?this['show']():this['hide']():this['each'](function(){
_0x21c5f2(this)?_0x86a106(this)['show']():_0x86a106(this)['hide']();

});

}
});
var _0x417119=/^(?:checkbox|radio)$/i,_0x380cf3=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x2d9d68=/^$|\/(?:java|ecma)script/i,_0x6175f5={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x6175f5['optgroup']=_0x6175f5['option'];
_0x6175f5['tbody']=_0x6175f5['tfoot']=_0x6175f5['colgroup']=_0x6175f5['caption']=_0x6175f5['thead'];
_0x6175f5['th']=_0x6175f5['td'];
var _0x471c4f=/<|&#?\w+;
/,_0x274f33=_0x33fe1b['createDocumentFragment']()['appendChild'](_0x33fe1b['createElement']('div')),_0x54157b=_0x33fe1b['createElement']('input');
_0x54157b['setAttribute']('type','radio');
_0x54157b['setAttribute']('checked','checked');
_0x54157b['setAttribute']('name','t');
_0x274f33['appendChild'](_0x54157b);
_0x26c785['checkClone']=_0x274f33['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x274f33['innerHTML']='<textarea>x</textarea>';
_0x26c785['noCloneChecked']=!!_0x274f33['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x5b3b11=_0x33fe1b['documentElement'],_0x76bddb=/^key/,_0x3a7f98=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x35a93a=/^([^.]*)(?:\.(.+)|)/;
_0x86a106['event']={
'global':{

},'add':function(_0x195067,_0x33f6d3,_0x453ae7,_0x495831,_0xd0de00){
var _0xa129fc,_0x2f1835,_0x382cfa,_0x59ebbd,_0x3d7511,_0xc25d6f,_0x2d7e38,_0x55a38c,_0x3490af,_0x2b00ee;
if(_0x3d7511=_0xbd90fc['get'](_0x195067)){
_0x453ae7['handler']&&(_0xa129fc=_0x453ae7,_0x453ae7=_0xa129fc['handler'],_0xd0de00=_0xa129fc['selector']);
_0xd0de00&&_0x86a106['find']['matchesSelector'](_0x5b3b11,_0xd0de00);
_0x453ae7['guid']||(_0x453ae7['guid']=_0x86a106['guid']++);
(_0x59ebbd=_0x3d7511['events'])||(_0x59ebbd=_0x3d7511['events']={

});
(_0x2f1835=_0x3d7511['handle'])||(_0x2f1835=_0x3d7511['handle']=function(_0x575738){
return'undefined'!=typeof _0x86a106&&_0x86a106['event']['triggered']!==_0x575738['type']?_0x86a106['event']['dispatch']['apply'](_0x195067,arguments):void 0x0;

});
_0x33f6d3=(_0x33f6d3||'')['match'](_0x342fb3)||[''];
for(_0x3d7511=_0x33f6d3['length'];
_0x3d7511--;
)_0x382cfa=_0x35a93a['exec'](_0x33f6d3[_0x3d7511])||[],_0x3490af=_0x2b00ee=_0x382cfa[0x1],_0x382cfa=(_0x382cfa[0x2]||'')['split']('.')['sort'](),_0x3490af&&(_0x2d7e38=_0x86a106['event']['special'][_0x3490af]||{

},_0x3490af=(_0xd0de00?_0x2d7e38['delegateType']:_0x2d7e38['bindType'])||_0x3490af,_0x2d7e38=_0x86a106['event']['special'][_0x3490af]||{

},_0xc25d6f=_0x86a106['extend']({
'type':_0x3490af,'origType':_0x2b00ee,'data':_0x495831,'handler':_0x453ae7,'guid':_0x453ae7['guid'],'selector':_0xd0de00,'needsContext':_0xd0de00&&_0x86a106['expr']['match']['needsContext']['test'](_0xd0de00),'namespace':_0x382cfa['join']('.')
},_0xa129fc),(_0x55a38c=_0x59ebbd[_0x3490af])||(_0x55a38c=_0x59ebbd[_0x3490af]=[],_0x55a38c['delegateCount']=0x0,_0x2d7e38['setup']&&!0x1!==_0x2d7e38['setup']['call'](_0x195067,_0x495831,_0x382cfa,_0x2f1835)||_0x195067['addEventListener']&&_0x195067['addEventListener'](_0x3490af,_0x2f1835)),_0x2d7e38['add']&&(_0x2d7e38['add']['call'](_0x195067,_0xc25d6f),_0xc25d6f['handler']['guid']||(_0xc25d6f['handler']['guid']=_0x453ae7['guid'])),_0xd0de00?_0x55a38c['splice'](_0x55a38c['delegateCount']++,0x0,_0xc25d6f):_0x55a38c['push'](_0xc25d6f),_0x86a106['event']['global'][_0x3490af]=!0x0);

}
},'remove':function(_0x1627da,_0x48a290,_0x45e111,_0x125944,_0x59526e){
var _0x1d2406,_0x4f4d83,_0x52361a,_0x51cc0e,_0x5a46c5,_0x1d5c84,_0x692e69,_0x3a5054,_0x32be9c,_0x214818,_0x110ebb,_0x4b71bc=_0xbd90fc['hasData'](_0x1627da)&&_0xbd90fc['get'](_0x1627da);
if(_0x4b71bc&&(_0x51cc0e=_0x4b71bc['events'])){
_0x48a290=(_0x48a290||'')['match'](_0x342fb3)||[''];
for(_0x5a46c5=_0x48a290['length'];
_0x5a46c5--;
)if(_0x52361a=_0x35a93a['exec'](_0x48a290[_0x5a46c5])||[],_0x32be9c=_0x110ebb=_0x52361a[0x1],_0x214818=(_0x52361a[0x2]||'')['split']('.')['sort'](),_0x32be9c){
_0x692e69=_0x86a106['event']['special'][_0x32be9c]||{

};
_0x32be9c=(_0x125944?_0x692e69['delegateType']:_0x692e69['bindType'])||_0x32be9c;
_0x3a5054=_0x51cc0e[_0x32be9c]||[];
_0x52361a=_0x52361a[0x2]&&RegExp('(^|\x5c.)'+_0x214818['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x4f4d83=_0x1d2406=_0x3a5054['length'];
_0x1d2406--;
)_0x1d5c84=_0x3a5054[_0x1d2406],!_0x59526e&&_0x110ebb!==_0x1d5c84['origType']||_0x45e111&&_0x45e111['guid']!==_0x1d5c84['guid']||_0x52361a&&!_0x52361a['test'](_0x1d5c84['namespace'])||_0x125944&&_0x125944!==_0x1d5c84['selector']&&('**'!==_0x125944||!_0x1d5c84['selector'])||(_0x3a5054['splice'](_0x1d2406,0x1),_0x1d5c84['selector']&&_0x3a5054['delegateCount']--,_0x692e69['remove']&&_0x692e69['remove']['call'](_0x1627da,_0x1d5c84));
_0x4f4d83&&!_0x3a5054['length']&&(_0x692e69['teardown']&&!0x1!==_0x692e69['teardown']['call'](_0x1627da,_0x214818,_0x4b71bc['handle'])||_0x86a106['removeEvent'](_0x1627da,_0x32be9c,_0x4b71bc['handle']),delete _0x51cc0e[_0x32be9c]);

}else for(_0x32be9c in _0x51cc0e)_0x86a106['event']['remove'](_0x1627da,_0x32be9c+_0x48a290[_0x5a46c5],_0x45e111,_0x125944,!0x0);
_0x86a106['isEmptyObject'](_0x51cc0e)&&_0xbd90fc['remove'](_0x1627da,'handle\x20events');

}
},'dispatch':function(_0x4183af){
var _0x23dde6=_0x86a106['event']['fix'](_0x4183af),_0x4c3de5,_0x4b5b80,_0x27652c,_0x528bc5,_0x3031ec,_0x596515,_0x191c83=Array(arguments['length']);
_0x4b5b80=(_0xbd90fc['get'](this,'events')||{

})[_0x23dde6['type']]||[];
var _0x1a0bb8=_0x86a106['event']['special'][_0x23dde6['type']]||{

};
_0x191c83[0x0]=_0x23dde6;
for(_0x4c3de5=0x1;
_0x4c3de5<arguments['length'];
_0x4c3de5++)_0x191c83[_0x4c3de5]=arguments[_0x4c3de5];
if(_0x23dde6['delegateTarget']=this,!_0x1a0bb8['preDispatch']||!0x1!==_0x1a0bb8['preDispatch']['call'](this,_0x23dde6)){
_0x596515=_0x86a106['event']['handlers']['call'](this,_0x23dde6,_0x4b5b80);
for(_0x4c3de5=0x0;
(_0x528bc5=_0x596515[_0x4c3de5++])&&!_0x23dde6['isPropagationStopped']();
){
_0x23dde6['currentTarget']=_0x528bc5['elem'];
for(_0x4b5b80=0x0;
(_0x3031ec=_0x528bc5['handlers'][_0x4b5b80++])&&!_0x23dde6['isImmediatePropagationStopped']();
)_0x23dde6['rnamespace']&&!_0x23dde6['rnamespace']['test'](_0x3031ec['namespace'])||(_0x23dde6['handleObj']=_0x3031ec,_0x23dde6['data']=_0x3031ec['data'],_0x27652c=((_0x86a106['event']['special'][_0x3031ec['origType']]||{

})['handle']||_0x3031ec['handler'])['apply'](_0x528bc5['elem'],_0x191c83),void 0x0!==_0x27652c&&!0x1===(_0x23dde6['result']=_0x27652c)&&(_0x23dde6['preventDefault'](),_0x23dde6['stopPropagation']()));

}return _0x1a0bb8['postDispatch']&&_0x1a0bb8['postDispatch']['call'](this,_0x23dde6),_0x23dde6['result'];

}
},'handlers':function(_0x1028ef,_0x212897){
var _0x23a00c,_0x144079,_0x11aa38,_0x4762a4,_0x2864ea,_0x576e07=[],_0xa7b7b1=_0x212897['delegateCount'],_0x27b93b=_0x1028ef['target'];
if(_0xa7b7b1&&_0x27b93b['nodeType']&&!('click'===_0x1028ef['type']&&0x1<=_0x1028ef['button']))for(;
_0x27b93b!==this;
_0x27b93b=_0x27b93b['parentNode']||this)if(0x1===_0x27b93b['nodeType']&&('click'!==_0x1028ef['type']||!0x0!==_0x27b93b['disabled'])){
_0x4762a4=[];
_0x2864ea={

};
for(_0x23a00c=0x0;
_0x23a00c<_0xa7b7b1;
_0x23a00c++)_0x144079=_0x212897[_0x23a00c],_0x11aa38=_0x144079['selector']+'\x20',void 0x0===_0x2864ea[_0x11aa38]&&(_0x2864ea[_0x11aa38]=_0x144079['needsContext']?-0x1<_0x86a106(_0x11aa38,this)['index'](_0x27b93b):_0x86a106['find'](_0x11aa38,this,null,[_0x27b93b])['length']),_0x2864ea[_0x11aa38]&&_0x4762a4['push'](_0x144079);
_0x4762a4['length']&&_0x576e07['push']({
'elem':_0x27b93b,'handlers':_0x4762a4
});

}return _0x27b93b=this,_0xa7b7b1<_0x212897['length']&&_0x576e07['push']({
'elem':_0x27b93b,'handlers':_0x212897['slice'](_0xa7b7b1)
}),_0x576e07;

},'addProp':function(_0x44b5c8,_0x347c50){
Object['defineProperty'](_0x86a106['Event']['prototype'],_0x44b5c8,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x86a106['isFunction'](_0x347c50)?function(){
if(this['originalEvent'])return _0x347c50(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x44b5c8];

},'set':function(_0x49dbf2){
Object['defineProperty'](this,_0x44b5c8,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x49dbf2
});

}
});

},'fix':function(_0x895d39){
return _0x895d39[_0x86a106['expando']]?_0x895d39:new _0x86a106['Event'](_0x895d39);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x21daed()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x21daed()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0xca6de9(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x12f0ca){
return _0xca6de9(_0x12f0ca['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x27b2e2){
void 0x0!==_0x27b2e2['result']&&_0x27b2e2['originalEvent']&&(_0x27b2e2['originalEvent']['returnValue']=_0x27b2e2['result']);

}
}
}
};
_0x86a106['removeEvent']=function(_0x259545,_0x32843b,_0x410271){
_0x259545['removeEventListener']&&_0x259545['removeEventListener'](_0x32843b,_0x410271);

};
_0x86a106['Event']=function(_0x566a1a,_0x13c0ab){
return this instanceof _0x86a106['Event']?(_0x566a1a&&_0x566a1a['type']?(this['originalEvent']=_0x566a1a,this['type']=_0x566a1a['type'],this['isDefaultPrevented']=_0x566a1a['defaultPrevented']||void 0x0===_0x566a1a['defaultPrevented']&&!0x1===_0x566a1a['returnValue']?_0x2e9fc6:_0x3d817f,this['target']=_0x566a1a['target']&&0x3===_0x566a1a['target']['nodeType']?_0x566a1a['target']['parentNode']:_0x566a1a['target'],this['currentTarget']=_0x566a1a['currentTarget'],this['relatedTarget']=_0x566a1a['relatedTarget']):this['type']=_0x566a1a,_0x13c0ab&&_0x86a106['extend'](this,_0x13c0ab),this['timeStamp']=_0x566a1a&&_0x566a1a['timeStamp']||_0x86a106['now'](),void(this[_0x86a106['expando']]=!0x0)):new _0x86a106['Event'](_0x566a1a,_0x13c0ab);

};
_0x86a106['Event']['prototype']={
'constructor':_0x86a106['Event'],'isDefaultPrevented':_0x3d817f,'isPropagationStopped':_0x3d817f,'isImmediatePropagationStopped':_0x3d817f,'isSimulated':!0x1,'preventDefault':function(){
var _0x5506b8=this['originalEvent'];
this['isDefaultPrevented']=_0x2e9fc6;
_0x5506b8&&!this['isSimulated']&&_0x5506b8['preventDefault']();

},'stopPropagation':function(){
var _0x43bc9a=this['originalEvent'];
this['isPropagationStopped']=_0x2e9fc6;
_0x43bc9a&&!this['isSimulated']&&_0x43bc9a['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x18ce48=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x2e9fc6;
_0x18ce48&&!this['isSimulated']&&_0x18ce48['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x86a106['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x29e67a){
var _0x1be423=_0x29e67a['button'];
return null==_0x29e67a['which']&&_0x76bddb['test'](_0x29e67a['type'])?null!=_0x29e67a['charCode']?_0x29e67a['charCode']:_0x29e67a['keyCode']:!_0x29e67a['which']&&void 0x0!==_0x1be423&&_0x3a7f98['test'](_0x29e67a['type'])?0x1&_0x1be423?0x1:0x2&_0x1be423?0x3:0x4&_0x1be423?0x2:0x0:_0x29e67a['which'];

}
},_0x86a106['event']['addProp']);
_0x86a106['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x4c92db,_0x27d454){
_0x86a106['event']['special'][_0x4c92db]={
'delegateType':_0x27d454,'bindType':_0x27d454,'handle':function(_0x58493a){
var _0x45a12f,_0x2a07e9=_0x58493a['relatedTarget'],_0x3a0cf8=_0x58493a['handleObj'];
return _0x2a07e9&&(_0x2a07e9===this||_0x86a106['contains'](this,_0x2a07e9))||(_0x58493a['type']=_0x3a0cf8['origType'],_0x45a12f=_0x3a0cf8['handler']['apply'](this,arguments),_0x58493a['type']=_0x27d454),_0x45a12f;

}
};

});
_0x86a106['fn']['extend']({
'on':function(_0x1cea2c,_0x4c411d,_0x520bcf,_0x34098c){
return _0x17afea(this,_0x1cea2c,_0x4c411d,_0x520bcf,_0x34098c);

},'one':function(_0x4a2ea5,_0x5ccf6f,_0x4fb19d,_0x157ed7){
return _0x17afea(this,_0x4a2ea5,_0x5ccf6f,_0x4fb19d,_0x157ed7,0x1);

},'off':function(_0x1d9aa3,_0x48dcbd,_0x4770da){
var _0x566fa3,_0xd1cbb7;
if(_0x1d9aa3&&_0x1d9aa3['preventDefault']&&_0x1d9aa3['handleObj'])return _0x566fa3=_0x1d9aa3['handleObj'],_0x86a106(_0x1d9aa3['delegateTarget'])['off'](_0x566fa3['namespace']?_0x566fa3['origType']+'.'+_0x566fa3['namespace']:_0x566fa3['origType'],_0x566fa3['selector'],_0x566fa3['handler']),this;
if('object'==typeof _0x1d9aa3){
for(_0xd1cbb7 in _0x1d9aa3)this['off'](_0xd1cbb7,_0x48dcbd,_0x1d9aa3[_0xd1cbb7]);
return this;

}return!0x1!==_0x48dcbd&&'function'!=typeof _0x48dcbd||(_0x4770da=_0x48dcbd,_0x48dcbd=void 0x0),!0x1===_0x4770da&&(_0x4770da=_0x3d817f),this['each'](function(){
_0x86a106['event']['remove'](this,_0x1d9aa3,_0x4770da,_0x48dcbd);

});

}
});
var _0x3961f9=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x2076e6=/<script|<style|<link/i,_0x3c9b25=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x431fe1=/^true\/(.*)/,_0x3203c4=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x86a106['extend']({
'htmlPrefilter':function(_0x211338){
return _0x211338['replace'](_0x3961f9,'<$1></$2>');

},'clone':function(_0x3853cb,_0x47dc9b,_0x5d568d){
var _0x389618,_0x203c75,_0x236583,_0x57c74d,_0x5cc716=_0x3853cb['cloneNode'](!0x0),_0x320f12=_0x86a106['contains'](_0x3853cb['ownerDocument'],_0x3853cb);
if(!_0x26c785['noCloneChecked']&&!(0x1!==_0x3853cb['nodeType']&&0xb!==_0x3853cb['nodeType']||_0x86a106['isXMLDoc'](_0x3853cb))){
_0x57c74d=_0x53a5df(_0x5cc716);
_0x236583=_0x53a5df(_0x3853cb);
_0x389618=0x0;
for(_0x203c75=_0x236583['length'];
_0x389618<_0x203c75;
_0x389618++){
var _0x37208d=_0x236583[_0x389618],_0x50f116=_0x57c74d[_0x389618],_0x4f2891=_0x50f116['nodeName']['toLowerCase']();
'input'===_0x4f2891&&_0x417119['test'](_0x37208d['type'])?_0x50f116['checked']=_0x37208d['checked']:'input'!==_0x4f2891&&'textarea'!==_0x4f2891||(_0x50f116['defaultValue']=_0x37208d['defaultValue']);

}
}if(_0x47dc9b)if(_0x5d568d){
_0x236583=_0x236583||_0x53a5df(_0x3853cb);
_0x57c74d=_0x57c74d||_0x53a5df(_0x5cc716);
_0x389618=0x0;
for(_0x203c75=_0x236583['length'];
_0x389618<_0x203c75;
_0x389618++)_0x5c58b0(_0x236583[_0x389618],_0x57c74d[_0x389618]);

}else _0x5c58b0(_0x3853cb,_0x5cc716);
return _0x57c74d=_0x53a5df(_0x5cc716,'script'),0x0<_0x57c74d['length']&&_0xc35ee5(_0x57c74d,!_0x320f12&&_0x53a5df(_0x3853cb,'script')),_0x5cc716;

},'cleanData':function(_0x33ca2d){
for(var _0x478c47,_0x52b2b8,_0x531e1e,_0x4d09d9=_0x86a106['event']['special'],_0x2cfe40=0x0;
void 0x0!==(_0x52b2b8=_0x33ca2d[_0x2cfe40]);
_0x2cfe40++)if(_0x33435e(_0x52b2b8)){
if(_0x478c47=_0x52b2b8[_0xbd90fc['expando']]){
if(_0x478c47['events'])for(_0x531e1e in _0x478c47['events'])_0x4d09d9[_0x531e1e]?_0x86a106['event']['remove'](_0x52b2b8,_0x531e1e):_0x86a106['removeEvent'](_0x52b2b8,_0x531e1e,_0x478c47['handle']);
_0x52b2b8[_0xbd90fc['expando']]=void 0x0;

}_0x52b2b8[_0x264b3d['expando']]&&(_0x52b2b8[_0x264b3d['expando']]=void 0x0);

}
}
});
_0x86a106['fn']['extend']({
'detach':function(_0x25c3ae){
return _0x5b65a7(this,_0x25c3ae,!0x0);

},'remove':function(_0x7034f5){
return _0x5b65a7(this,_0x7034f5);

},'text':function(_0x2a3829){
return _0x229889(this,function(_0x44471c){
return void 0x0===_0x44471c?_0x86a106['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x44471c);

});

},null,_0x2a3829,arguments['length']);

},'append':function(){
return _0x368a0f(this,arguments,function(_0x22883d){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x12d2bf(this,_0x22883d)['appendChild'](_0x22883d);

});

},'prepend':function(){
return _0x368a0f(this,arguments,function(_0x4d0bc3){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x4cea7f=_0x12d2bf(this,_0x4d0bc3);
_0x4cea7f['insertBefore'](_0x4d0bc3,_0x4cea7f['firstChild']);

}
});

},'before':function(){
return _0x368a0f(this,arguments,function(_0x154c13){
this['parentNode']&&this['parentNode']['insertBefore'](_0x154c13,this);

});

},'after':function(){
return _0x368a0f(this,arguments,function(_0x502849){
this['parentNode']&&this['parentNode']['insertBefore'](_0x502849,this['nextSibling']);

});

},'empty':function(){
for(var _0x4db64c,_0x4e5db3=0x0;
null!=(_0x4db64c=this[_0x4e5db3]);
_0x4e5db3++)0x1===_0x4db64c['nodeType']&&(_0x86a106['cleanData'](_0x53a5df(_0x4db64c,!0x1)),_0x4db64c['textContent']='');
return this;

},'clone':function(_0x208489,_0x5bddd9){
return _0x208489=null!=_0x208489&&_0x208489,_0x5bddd9=null==_0x5bddd9?_0x208489:_0x5bddd9,this['map'](function(){
return _0x86a106['clone'](this,_0x208489,_0x5bddd9);

});

},'html':function(_0x298c54){
return _0x229889(this,function(_0x491139){
var _0x2a489=this[0x0]||{

},_0x2fffd4=0x0,_0x1a56bc=this['length'];
if(void 0x0===_0x491139&&0x1===_0x2a489['nodeType'])return _0x2a489['innerHTML'];
if('string'==typeof _0x491139&&!_0x2076e6['test'](_0x491139)&&!_0x6175f5[(_0x380cf3['exec'](_0x491139)||['',''])[0x1]['toLowerCase']()]){
_0x491139=_0x86a106['htmlPrefilter'](_0x491139);
try{
for(;
_0x2fffd4<_0x1a56bc;
_0x2fffd4++)_0x2a489=this[_0x2fffd4]||{

},0x1===_0x2a489['nodeType']&&(_0x86a106['cleanData'](_0x53a5df(_0x2a489,!0x1)),_0x2a489['innerHTML']=_0x491139);
_0x2a489=0x0;

}catch(_0x188ff0){

}
}_0x2a489&&this['empty']()['append'](_0x491139);

},null,_0x298c54,arguments['length']);

},'replaceWith':function(){
var _0x1c795c=[];
return _0x368a0f(this,arguments,function(_0x4cdf2f){
var _0x48bd67=this['parentNode'];
0x0>_0x86a106['inArray'](this,_0x1c795c)&&(_0x86a106['cleanData'](_0x53a5df(this)),_0x48bd67&&_0x48bd67['replaceChild'](_0x4cdf2f,this));

},_0x1c795c);

}
});
_0x86a106['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0xeaca61,_0x75514c){
_0x86a106['fn'][_0xeaca61]=function(_0x1bde5a){
for(var _0x2f556b=[],_0x5e2c97=_0x86a106(_0x1bde5a),_0x2e1cb6=_0x5e2c97['length']-0x1,_0x3bad56=0x0;
_0x3bad56<=_0x2e1cb6;
_0x3bad56++)_0x1bde5a=_0x3bad56===_0x2e1cb6?this:this['clone'](!0x0),_0x86a106(_0x5e2c97[_0x3bad56])[_0x75514c](_0x1bde5a),_0x7a3695['apply'](_0x2f556b,_0x1bde5a['get']());
return this['pushStack'](_0x2f556b);

};

});
var _0x568675=/^margin/,_0xc65c56=RegExp('^('+_0x4ba39c+')(?!px)[a-z%]+$','i'),_0x3c65e6=function(_0x2d0774){
var _0x4a7be5=_0x2d0774['ownerDocument']['defaultView'];
return _0x4a7be5&&_0x4a7be5['opener']||(_0x4a7be5=_0x4ba0cd),_0x4a7be5['getComputedStyle'](_0x2d0774);

},_0x50075a=function(){
if(_0x4dbfcf){
_0x4dbfcf['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x4dbfcf['innerHTML']='';
_0x5b3b11['appendChild'](_0x301454);
var _0x3dc3ad=_0x4ba0cd['getComputedStyle'](_0x4dbfcf);
_0x40d745='1%'!==_0x3dc3ad['top'];
_0x1f7874='2px'===_0x3dc3ad['marginLeft'];
_0x3247f2='4px'===_0x3dc3ad['width'];
_0x4dbfcf['style']['marginRight']='50%';
_0x2b6727='4px'===_0x3dc3ad['marginRight'];
_0x5b3b11['removeChild'](_0x301454);
_0x4dbfcf=null;

}
},_0x40d745,_0x3247f2,_0x2b6727,_0x1f7874,_0x301454=_0x33fe1b['createElement']('div'),_0x4dbfcf=_0x33fe1b['createElement']('div');
_0x4dbfcf['style']&&(_0x4dbfcf['style']['backgroundClip']='content-box',_0x4dbfcf['cloneNode'](!0x0)['style']['backgroundClip']='',_0x26c785['clearCloneStyle']='content-box'===_0x4dbfcf['style']['backgroundClip'],_0x301454['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x301454['appendChild'](_0x4dbfcf),_0x86a106['extend'](_0x26c785,{
'pixelPosition':function(){
return _0x50075a(),_0x40d745;

},'boxSizingReliable':function(){
return _0x50075a(),_0x3247f2;

},'pixelMarginRight':function(){
return _0x50075a(),_0x2b6727;

},'reliableMarginLeft':function(){
return _0x50075a(),_0x1f7874;

}
}));
!0x0;
var _0x57ca8f=/^(none|table(?!-c[ea]).+)/,_0x25d65a=/^--/,_0x4db35f={
'position':'absolute','visibility':'hidden','display':'block'
},_0xcf2ced={
'letterSpacing':'0','fontWeight':'400'
},_0x5074c0=['Webkit','Moz','ms'],_0x489878=_0x33fe1b['createElement']('div')['style'];
_0x86a106['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x677817,_0x54c78d){
if(_0x54c78d){
var _0x2687db=_0x2a4d98(_0x677817,'opacity');
return''===_0x2687db?'1':_0x2687db;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x28e268,_0x231251,_0x20b40c,_0x172a95){
if(_0x28e268&&0x3!==_0x28e268['nodeType']&&0x8!==_0x28e268['nodeType']&&_0x28e268['style']){
var _0x385d8f,_0x447b41,_0x108c6f,_0x33bc13=_0x86a106['camelCase'](_0x231251),_0x5acd18=_0x25d65a['test'](_0x231251),_0xf862a4=_0x28e268['style'];
return _0x5acd18||(_0x231251=_0x1cdcf5(_0x33bc13)),_0x108c6f=_0x86a106['cssHooks'][_0x231251]||_0x86a106['cssHooks'][_0x33bc13],void 0x0===_0x20b40c?_0x108c6f&&'get'in _0x108c6f&&void 0x0!==(_0x385d8f=_0x108c6f['get'](_0x28e268,!0x1,_0x172a95))?_0x385d8f:_0xf862a4[_0x231251]:(_0x447b41=typeof _0x20b40c,'string'===_0x447b41&&(_0x385d8f=_0x50d10d['exec'](_0x20b40c))&&_0x385d8f[0x1]&&(_0x20b40c=_0x1f19ab(_0x28e268,_0x231251,_0x385d8f),_0x447b41='number'),null!=_0x20b40c&&_0x20b40c===_0x20b40c&&('number'===_0x447b41&&(_0x20b40c+=_0x385d8f&&_0x385d8f[0x3]||(_0x86a106['cssNumber'][_0x33bc13]?'':'px')),_0x26c785['clearCloneStyle']||''!==_0x20b40c||0x0!==_0x231251['indexOf']('background')||(_0xf862a4[_0x231251]='inherit'),_0x108c6f&&'set'in _0x108c6f&&void 0x0===(_0x20b40c=_0x108c6f['set'](_0x28e268,_0x20b40c,_0x172a95))||(_0x5acd18?_0xf862a4['setProperty'](_0x231251,_0x20b40c):_0xf862a4[_0x231251]=_0x20b40c)),void 0x0);

}
},'css':function(_0x2488ff,_0x5b1b37,_0x43a929,_0x32e697){
var _0x347703,_0xe0e718,_0x36fd70,_0x58e8fe=_0x86a106['camelCase'](_0x5b1b37);
return _0x25d65a['test'](_0x5b1b37)||(_0x5b1b37=_0x1cdcf5(_0x58e8fe)),_0x36fd70=_0x86a106['cssHooks'][_0x5b1b37]||_0x86a106['cssHooks'][_0x58e8fe],_0x36fd70&&'get'in _0x36fd70&&(_0x347703=_0x36fd70['get'](_0x2488ff,!0x0,_0x43a929)),void 0x0===_0x347703&&(_0x347703=_0x2a4d98(_0x2488ff,_0x5b1b37,_0x32e697)),'normal'===_0x347703&&_0x5b1b37 in _0xcf2ced&&(_0x347703=_0xcf2ced[_0x5b1b37]),''===_0x43a929||_0x43a929?(_0xe0e718=parseFloat(_0x347703),!0x0===_0x43a929||isFinite(_0xe0e718)?_0xe0e718||0x0:_0x347703):_0x347703;

}
});
_0x86a106['each'](['height','width'],function(_0x2fc45e,_0x3ce234){
_0x86a106['cssHooks'][_0x3ce234]={
'get':function(_0x50f7b2,_0x3c1496,_0x48d824){
if(_0x3c1496)return!_0x57ca8f['test'](_0x86a106['css'](_0x50f7b2,'display'))||_0x50f7b2['getClientRects']()['length']&&_0x50f7b2['getBoundingClientRect']()['width']?_0x31c0d3(_0x50f7b2,_0x3ce234,_0x48d824):_0x233d65(_0x50f7b2,_0x4db35f,function(){
return _0x31c0d3(_0x50f7b2,_0x3ce234,_0x48d824);

});

},'set':function(_0x49ed6e,_0x30e712,_0x2540d9){
var _0x3dbe51,_0x46a030=_0x2540d9&&_0x3c65e6(_0x49ed6e);
_0x2540d9=_0x2540d9&&_0x1f4c75(_0x49ed6e,_0x3ce234,_0x2540d9,'border-box'===_0x86a106['css'](_0x49ed6e,'boxSizing',!0x1,_0x46a030),_0x46a030);
return _0x2540d9&&(_0x3dbe51=_0x50d10d['exec'](_0x30e712))&&'px'!==(_0x3dbe51[0x3]||'px')&&(_0x49ed6e['style'][_0x3ce234]=_0x30e712,_0x30e712=_0x86a106['css'](_0x49ed6e,_0x3ce234)),_0x4a070c(_0x49ed6e,_0x30e712,_0x2540d9);

}
};

});
_0x86a106['cssHooks']['marginLeft']=_0x308b6d(_0x26c785['reliableMarginLeft'],function(_0x579351,_0x10ef0f){
if(_0x10ef0f)return(parseFloat(_0x2a4d98(_0x579351,'marginLeft'))||_0x579351['getBoundingClientRect']()['left']-_0x233d65(_0x579351,{
'marginLeft':0x0
},function(){
return _0x579351['getBoundingClientRect']()['left'];

}))+'px';

});
_0x86a106['each']({
'margin':'','padding':'','border':'Width'
},function(_0x424eaf,_0x243fc1){
_0x86a106['cssHooks'][_0x424eaf+_0x243fc1]={
'expand':function(_0x1d1686){
var _0x457177=0x0,_0x4b90cc={

};
for(_0x1d1686='string'==typeof _0x1d1686?_0x1d1686['split']('\x20'):[_0x1d1686];
0x4>_0x457177;
_0x457177++)_0x4b90cc[_0x424eaf+_0x3bda4a[_0x457177]+_0x243fc1]=_0x1d1686[_0x457177]||_0x1d1686[_0x457177-0x2]||_0x1d1686[0x0];
return _0x4b90cc;

}
};
_0x568675['test'](_0x424eaf)||(_0x86a106['cssHooks'][_0x424eaf+_0x243fc1]['set']=_0x4a070c);

});
_0x86a106['fn']['extend']({
'css':function(_0x4b1f24,_0x27b2f6){
return _0x229889(this,function(_0x259a78,_0x569d42,_0x2e03b0){
var _0x55303f,_0x34de9d={

},_0x9e134c=0x0;
if(Array['isArray'](_0x569d42)){
_0x2e03b0=_0x3c65e6(_0x259a78);
for(_0x55303f=_0x569d42['length'];
_0x9e134c<_0x55303f;
_0x9e134c++)_0x34de9d[_0x569d42[_0x9e134c]]=_0x86a106['css'](_0x259a78,_0x569d42[_0x9e134c],!0x1,_0x2e03b0);
return _0x34de9d;

}return void 0x0!==_0x2e03b0?_0x86a106['style'](_0x259a78,_0x569d42,_0x2e03b0):_0x86a106['css'](_0x259a78,_0x569d42);

},_0x4b1f24,_0x27b2f6,0x1<arguments['length']);

}
});
_0x86a106['Tween']=_0x5496e2;
_0x5496e2['prototype']={
'constructor':_0x5496e2,'init':function(_0x255d79,_0x39179f,_0x4524dc,_0x14840c,_0xd2e20,_0x5193ce){
this['elem']=_0x255d79;
this['prop']=_0x4524dc;
this['easing']=_0xd2e20||_0x86a106['easing']['_default'];
this['options']=_0x39179f;
this['start']=this['now']=this['cur']();
this['end']=_0x14840c;
this['unit']=_0x5193ce||(_0x86a106['cssNumber'][_0x4524dc]?'':'px');

},'cur':function(){
var _0x50092a=_0x5496e2['propHooks'][this['prop']];
return _0x50092a&&_0x50092a['get']?_0x50092a['get'](this):_0x5496e2['propHooks']['_default']['get'](this);

},'run':function(_0x482c8b){
var _0x4e8736,_0x479c1f=_0x5496e2['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x4e8736=_0x86a106['easing'][this['easing']](_0x482c8b,this['options']['duration']*_0x482c8b,0x0,0x1,this['options']['duration']):this['pos']=_0x4e8736=_0x482c8b,this['now']=(this['end']-this['start'])*_0x4e8736+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x479c1f&&_0x479c1f['set']?_0x479c1f['set'](this):_0x5496e2['propHooks']['_default']['set'](this),this;

}
};
_0x5496e2['prototype']['init']['prototype']=_0x5496e2['prototype'];
_0x5496e2['propHooks']={
'_default':{
'get':function(_0x22ad42){
var _0x2b647b;
return 0x1!==_0x22ad42['elem']['nodeType']||null!=_0x22ad42['elem'][_0x22ad42['prop']]&&null==_0x22ad42['elem']['style'][_0x22ad42['prop']]?_0x22ad42['elem'][_0x22ad42['prop']]:(_0x2b647b=_0x86a106['css'](_0x22ad42['elem'],_0x22ad42['prop'],''),_0x2b647b&&'auto'!==_0x2b647b?_0x2b647b:0x0);

},'set':function(_0x321c6b){
_0x86a106['fx']['step'][_0x321c6b['prop']]?_0x86a106['fx']['step'][_0x321c6b['prop']](_0x321c6b):0x1!==_0x321c6b['elem']['nodeType']||null==_0x321c6b['elem']['style'][_0x86a106['cssProps'][_0x321c6b['prop']]]&&!_0x86a106['cssHooks'][_0x321c6b['prop']]?_0x321c6b['elem'][_0x321c6b['prop']]=_0x321c6b['now']:_0x86a106['style'](_0x321c6b['elem'],_0x321c6b['prop'],_0x321c6b['now']+_0x321c6b['unit']);

}
}
};
_0x5496e2['propHooks']['scrollTop']=_0x5496e2['propHooks']['scrollLeft']={
'set':function(_0x5cda4c){
_0x5cda4c['elem']['nodeType']&&_0x5cda4c['elem']['parentNode']&&(_0x5cda4c['elem'][_0x5cda4c['prop']]=_0x5cda4c['now']);

}
};
_0x86a106['easing']={
'linear':function(_0x3b81fe){
return _0x3b81fe;

},'swing':function(_0x17556f){
return 0.5-Math['cos'](_0x17556f*Math['PI'])/0x2;

},'_default':'swing'
};
_0x86a106['fx']=_0x5496e2['prototype']['init'];
_0x86a106['fx']['step']={

};
var _0x92f9c5,_0x8e5aae,_0xe3961d=/^(?:toggle|show|hide)$/,_0x5b40b5=/queueHooks$/;
_0x86a106['Animation']=_0x86a106['extend'](_0x196e0a,{
'tweeners':{
'*':[function(_0x2063fc,_0x5aa24e){
var _0x53bc0c=this['createTween'](_0x2063fc,_0x5aa24e);
return _0x1f19ab(_0x53bc0c['elem'],_0x2063fc,_0x50d10d['exec'](_0x5aa24e),_0x53bc0c),_0x53bc0c;

}]
},'tweener':function(_0x277852,_0x1386fd){
_0x86a106['isFunction'](_0x277852)?(_0x1386fd=_0x277852,_0x277852=['*']):_0x277852=_0x277852['match'](_0x342fb3);
for(var _0x4b98e8,_0x3aaf2d=0x0,_0x36e1ca=_0x277852['length'];
_0x3aaf2d<_0x36e1ca;
_0x3aaf2d++)_0x4b98e8=_0x277852[_0x3aaf2d],_0x196e0a['tweeners'][_0x4b98e8]=_0x196e0a['tweeners'][_0x4b98e8]||[],_0x196e0a['tweeners'][_0x4b98e8]['unshift'](_0x1386fd);

},'prefilters':[function(_0x3a235a,_0xa9ffe8,_0x2ccd49){
var _0x2a4a6a,_0x25cc55,_0x57b3af,_0x4f79b0,_0x564626,_0x1ad609,_0x40bb75,_0x53b2f1,_0x5a14d5='width'in _0xa9ffe8||'height'in _0xa9ffe8,_0x4b7eec=this,_0x387bb3={

},_0x52c353=_0x3a235a['style'],_0x466a9f=_0x3a235a['nodeType']&&_0x21c5f2(_0x3a235a),_0x3640da=_0xbd90fc['get'](_0x3a235a,'fxshow');
_0x2ccd49['queue']||(_0x4f79b0=_0x86a106['_queueHooks'](_0x3a235a,'fx'),null==_0x4f79b0['unqueued']&&(_0x4f79b0['unqueued']=0x0,_0x564626=_0x4f79b0['empty']['fire'],_0x4f79b0['empty']['fire']=function(){
_0x4f79b0['unqueued']||_0x564626();

}),_0x4f79b0['unqueued']++,_0x4b7eec['always'](function(){
_0x4b7eec['always'](function(){
_0x4f79b0['unqueued']--;
_0x86a106['queue'](_0x3a235a,'fx')['length']||_0x4f79b0['empty']['fire']();

});

}));
for(_0x2a4a6a in _0xa9ffe8)if(_0x25cc55=_0xa9ffe8[_0x2a4a6a],_0xe3961d['test'](_0x25cc55)){
if(delete _0xa9ffe8[_0x2a4a6a],_0x57b3af=_0x57b3af||'toggle'===_0x25cc55,_0x25cc55===(_0x466a9f?'hide':'show')){
if('show'!==_0x25cc55||!_0x3640da||void 0x0===_0x3640da[_0x2a4a6a])continue;
_0x466a9f=!0x0;

}_0x387bb3[_0x2a4a6a]=_0x3640da&&_0x3640da[_0x2a4a6a]||_0x86a106['style'](_0x3a235a,_0x2a4a6a);

}if(_0x1ad609=!_0x86a106['isEmptyObject'](_0xa9ffe8),_0x1ad609||!_0x86a106['isEmptyObject'](_0x387bb3))for(_0x2a4a6a in(_0x5a14d5&&0x1===_0x3a235a['nodeType']&&(_0x2ccd49['overflow']=[_0x52c353['overflow'],_0x52c353['overflowX'],_0x52c353['overflowY']],_0x40bb75=_0x3640da&&_0x3640da['display'],null==_0x40bb75&&(_0x40bb75=_0xbd90fc['get'](_0x3a235a,'display')),_0x53b2f1=_0x86a106['css'](_0x3a235a,'display'),'none'===_0x53b2f1&&(_0x40bb75?_0x53b2f1=_0x40bb75:(_0x21a7ac([_0x3a235a],!0x0),_0x40bb75=_0x3a235a['style']['display']||_0x40bb75,_0x53b2f1=_0x86a106['css'](_0x3a235a,'display'),_0x21a7ac([_0x3a235a]))),('inline'===_0x53b2f1||'inline-block'===_0x53b2f1&&null!=_0x40bb75)&&'none'===_0x86a106['css'](_0x3a235a,'float')&&(_0x1ad609||(_0x4b7eec['done'](function(){
_0x52c353['display']=_0x40bb75;

}),null==_0x40bb75&&(_0x53b2f1=_0x52c353['display'],_0x40bb75='none'===_0x53b2f1?'':_0x53b2f1)),_0x52c353['display']='inline-block')),_0x2ccd49['overflow']&&(_0x52c353['overflow']='hidden',_0x4b7eec['always'](function(){
_0x52c353['overflow']=_0x2ccd49['overflow'][0x0];
_0x52c353['overflowX']=_0x2ccd49['overflow'][0x1];
_0x52c353['overflowY']=_0x2ccd49['overflow'][0x2];

})),_0x1ad609=!0x1,_0x387bb3))_0x1ad609||(_0x3640da?'hidden'in _0x3640da&&(_0x466a9f=_0x3640da['hidden']):_0x3640da=_0xbd90fc['access'](_0x3a235a,'fxshow',{
'display':_0x40bb75
}),_0x57b3af&&(_0x3640da['hidden']=!_0x466a9f),_0x466a9f&&_0x21a7ac([_0x3a235a],!0x0),_0x4b7eec['done'](function(){
_0x466a9f||_0x21a7ac([_0x3a235a]);
_0xbd90fc['remove'](_0x3a235a,'fxshow');
for(_0x2a4a6a in _0x387bb3)_0x86a106['style'](_0x3a235a,_0x2a4a6a,_0x387bb3[_0x2a4a6a]);

})),_0x1ad609=_0x195be9(_0x466a9f?_0x3640da[_0x2a4a6a]:0x0,_0x2a4a6a,_0x4b7eec),_0x2a4a6a in _0x3640da||(_0x3640da[_0x2a4a6a]=_0x1ad609['start'],_0x466a9f&&(_0x1ad609['end']=_0x1ad609['start'],_0x1ad609['start']=0x0));

}],'prefilter':function(_0x54966c,_0x2e1bd3){
_0x2e1bd3?_0x196e0a['prefilters']['unshift'](_0x54966c):_0x196e0a['prefilters']['push'](_0x54966c);

}
});
_0x86a106['speed']=function(_0x3f7d6b,_0x301f27,_0x6a7e9c){
var _0x538ac7=_0x3f7d6b&&'object'==typeof _0x3f7d6b?_0x86a106['extend']({

},_0x3f7d6b):{
'complete':_0x6a7e9c||!_0x6a7e9c&&_0x301f27||_0x86a106['isFunction'](_0x3f7d6b)&&_0x3f7d6b,'duration':_0x3f7d6b,'easing':_0x6a7e9c&&_0x301f27||_0x301f27&&!_0x86a106['isFunction'](_0x301f27)&&_0x301f27
};
return _0x86a106['fx']['off']?_0x538ac7['duration']=0x0:'number'!=typeof _0x538ac7['duration']&&(_0x538ac7['duration']in _0x86a106['fx']['speeds']?_0x538ac7['duration']=_0x86a106['fx']['speeds'][_0x538ac7['duration']]:_0x538ac7['duration']=_0x86a106['fx']['speeds']['_default']),null!=_0x538ac7['queue']&&!0x0!==_0x538ac7['queue']||(_0x538ac7['queue']='fx'),_0x538ac7['old']=_0x538ac7['complete'],_0x538ac7['complete']=function(){
_0x86a106['isFunction'](_0x538ac7['old'])&&_0x538ac7['old']['call'](this);
_0x538ac7['queue']&&_0x86a106['dequeue'](this,_0x538ac7['queue']);

},_0x538ac7;

};
_0x86a106['fn']['extend']({
'fadeTo':function(_0x11eafa,_0x18a8d2,_0xbe39f1,_0x44c9a3){
return this['filter'](_0x21c5f2)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x18a8d2
},_0x11eafa,_0xbe39f1,_0x44c9a3);

},'animate':function(_0xfa774d,_0x311075,_0x2a9682,_0x69abf3){
var _0x25cf20=_0x86a106['isEmptyObject'](_0xfa774d),_0x13d4dc=_0x86a106['speed'](_0x311075,_0x2a9682,_0x69abf3);
_0x311075=function(){
var _0x2d4ab8=_0x196e0a(this,_0x86a106['extend']({

},_0xfa774d),_0x13d4dc);
(_0x25cf20||_0xbd90fc['get'](this,'finish'))&&_0x2d4ab8['stop'](!0x0);

};
return _0x311075['finish']=_0x311075,_0x25cf20||!0x1===_0x13d4dc['queue']?this['each'](_0x311075):this['queue'](_0x13d4dc['queue'],_0x311075);

},'stop':function(_0xa685fd,_0x446f3e,_0xf794d8){
var _0x11d2b0=function(_0x185502){
var _0x24d6b2=_0x185502['stop'];
delete _0x185502['stop'];
_0x24d6b2(_0xf794d8);

};
return'string'!=typeof _0xa685fd&&(_0xf794d8=_0x446f3e,_0x446f3e=_0xa685fd,_0xa685fd=void 0x0),_0x446f3e&&!0x1!==_0xa685fd&&this['queue'](_0xa685fd||'fx',[]),this['each'](function(){
var _0x9986f8=!0x0,_0x574a84=null!=_0xa685fd&&_0xa685fd+'queueHooks',_0xffc1fa=_0x86a106['timers'],_0x16e735=_0xbd90fc['get'](this);
if(_0x574a84)_0x16e735[_0x574a84]&&_0x16e735[_0x574a84]['stop']&&_0x11d2b0(_0x16e735[_0x574a84]);
else for(_0x574a84 in _0x16e735)_0x16e735[_0x574a84]&&_0x16e735[_0x574a84]['stop']&&_0x5b40b5['test'](_0x574a84)&&_0x11d2b0(_0x16e735[_0x574a84]);
for(_0x574a84=_0xffc1fa['length'];
_0x574a84--;
)_0xffc1fa[_0x574a84]['elem']!==this||null!=_0xa685fd&&_0xffc1fa[_0x574a84]['queue']!==_0xa685fd||(_0xffc1fa[_0x574a84]['anim']['stop'](_0xf794d8),_0x9986f8=!0x1,_0xffc1fa['splice'](_0x574a84,0x1));
!_0x9986f8&&_0xf794d8||_0x86a106['dequeue'](this,_0xa685fd);

});

},'finish':function(_0x412202){
return!0x1!==_0x412202&&(_0x412202=_0x412202||'fx'),this['each'](function(){
var _0x223b7f,_0x3af94d=_0xbd90fc['get'](this),_0x1b7398=_0x3af94d[_0x412202+'queue'];
_0x223b7f=_0x3af94d[_0x412202+'queueHooks'];
var _0x20f28e=_0x86a106['timers'],_0x32cc6e=_0x1b7398?_0x1b7398['length']:0x0;
_0x3af94d['finish']=!0x0;
_0x86a106['queue'](this,_0x412202,[]);
_0x223b7f&&_0x223b7f['stop']&&_0x223b7f['stop']['call'](this,!0x0);
for(_0x223b7f=_0x20f28e['length'];
_0x223b7f--;
)_0x20f28e[_0x223b7f]['elem']===this&&_0x20f28e[_0x223b7f]['queue']===_0x412202&&(_0x20f28e[_0x223b7f]['anim']['stop'](!0x0),_0x20f28e['splice'](_0x223b7f,0x1));
for(_0x223b7f=0x0;
_0x223b7f<_0x32cc6e;
_0x223b7f++)_0x1b7398[_0x223b7f]&&_0x1b7398[_0x223b7f]['finish']&&_0x1b7398[_0x223b7f]['finish']['call'](this);
delete _0x3af94d['finish'];

});

}
});
_0x86a106['each'](['toggle','show','hide'],function(_0xe7b725,_0x54f755){
var _0x5b8d8d=_0x86a106['fn'][_0x54f755];
_0x86a106['fn'][_0x54f755]=function(_0x48cbf4,_0x5a4c3c,_0x4c04d8){
return null==_0x48cbf4||'boolean'==typeof _0x48cbf4?_0x5b8d8d['apply'](this,arguments):this['animate'](_0xd609cf(_0x54f755,!0x0),_0x48cbf4,_0x5a4c3c,_0x4c04d8);

};

});
_0x86a106['each']({
'slideDown':_0xd609cf('show'),'slideUp':_0xd609cf('hide'),'slideToggle':_0xd609cf('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x54b204,_0x27f3c5){
_0x86a106['fn'][_0x54b204]=function(_0x3d1ea3,_0x1e7994,_0x53f124){
return this['animate'](_0x27f3c5,_0x3d1ea3,_0x1e7994,_0x53f124);

};

});
_0x86a106['timers']=[];
_0x86a106['fx']['tick']=function(){
var _0x594407,_0x3969aa=0x0,_0x1e60c1=_0x86a106['timers'];
for(_0x92f9c5=_0x86a106['now']();
_0x3969aa<_0x1e60c1['length'];
_0x3969aa++)_0x594407=_0x1e60c1[_0x3969aa],_0x594407()||_0x1e60c1[_0x3969aa]!==_0x594407||_0x1e60c1['splice'](_0x3969aa--,0x1);
_0x1e60c1['length']||_0x86a106['fx']['stop']();
_0x92f9c5=void 0x0;

};
_0x86a106['fx']['timer']=function(_0x1bdf87){
_0x86a106['timers']['push'](_0x1bdf87);
_0x86a106['fx']['start']();

};
_0x86a106['fx']['interval']=0xd;
_0x86a106['fx']['start']=function(){
_0x8e5aae||(_0x8e5aae=!0x0,_0x2dc012());

};
_0x86a106['fx']['stop']=function(){
_0x8e5aae=null;

};
_0x86a106['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x86a106['fn']['delay']=function(_0x18b017,_0x24bdf5){
return _0x18b017=_0x86a106['fx']?_0x86a106['fx']['speeds'][_0x18b017]||_0x18b017:_0x18b017,_0x24bdf5=_0x24bdf5||'fx',this['queue'](_0x24bdf5,function(_0x47d21f,_0xd534f5){
var _0x1bc724=_0x4ba0cd['setTimeout'](_0x47d21f,_0x18b017);
_0xd534f5['stop']=function(){
_0x4ba0cd['clearTimeout'](_0x1bc724);

};

});

};
var _0x1b2afd=_0x33fe1b['createElement']('input'),_0x1aa3cc=_0x33fe1b['createElement']('select')['appendChild'](_0x33fe1b['createElement']('option'));
_0x1b2afd['type']='checkbox';
_0x26c785['checkOn']=''!==_0x1b2afd['value'];
_0x26c785['optSelected']=_0x1aa3cc['selected'];
_0x1b2afd=_0x33fe1b['createElement']('input');
_0x1b2afd['value']='t';
_0x1b2afd['type']='radio';
_0x26c785['radioValue']='t'===_0x1b2afd['value'];
var _0x14c8e8,_0x2457f0=_0x86a106['expr']['attrHandle'];
_0x86a106['fn']['extend']({
'attr':function(_0x20dd9a,_0x3ec96b){
return _0x229889(this,_0x86a106['attr'],_0x20dd9a,_0x3ec96b,0x1<arguments['length']);

},'removeAttr':function(_0x17c1b8){
return this['each'](function(){
_0x86a106['removeAttr'](this,_0x17c1b8);

});

}
});
_0x86a106['extend']({
'attr':function(_0x5a1272,_0x581f34,_0xd7f74d){
var _0x185d1a,_0x451e37,_0x2c70f1=_0x5a1272['nodeType'];
if(0x3!==_0x2c70f1&&0x8!==_0x2c70f1&&0x2!==_0x2c70f1)return'undefined'==typeof _0x5a1272['getAttribute']?_0x86a106['prop'](_0x5a1272,_0x581f34,_0xd7f74d):(0x1===_0x2c70f1&&_0x86a106['isXMLDoc'](_0x5a1272)||(_0x451e37=_0x86a106['attrHooks'][_0x581f34['toLowerCase']()]||(_0x86a106['expr']['match']['bool']['test'](_0x581f34)?_0x14c8e8:void 0x0)),void 0x0!==_0xd7f74d?null===_0xd7f74d?void _0x86a106['removeAttr'](_0x5a1272,_0x581f34):_0x451e37&&'set'in _0x451e37&&void 0x0!==(_0x185d1a=_0x451e37['set'](_0x5a1272,_0xd7f74d,_0x581f34))?_0x185d1a:(_0x5a1272['setAttribute'](_0x581f34,_0xd7f74d+''),_0xd7f74d):_0x451e37&&'get'in _0x451e37&&null!==(_0x185d1a=_0x451e37['get'](_0x5a1272,_0x581f34))?_0x185d1a:(_0x185d1a=_0x86a106['find']['attr'](_0x5a1272,_0x581f34),null==_0x185d1a?void 0x0:_0x185d1a));

},'attrHooks':{
'type':{
'set':function(_0x5a5480,_0x1d1edc){
if(!_0x26c785['radioValue']&&'radio'===_0x1d1edc&&_0xca6de9(_0x5a5480,'input')){
var _0xa1cbe6=_0x5a5480['value'];
return _0x5a5480['setAttribute']('type',_0x1d1edc),_0xa1cbe6&&(_0x5a5480['value']=_0xa1cbe6),_0x1d1edc;

}
}
}
},'removeAttr':function(_0x2c72df,_0x42d380){
var _0x1ef364,_0x19c121=0x0,_0x563e2a=_0x42d380&&_0x42d380['match'](_0x342fb3);
if(_0x563e2a&&0x1===_0x2c72df['nodeType'])for(;
_0x1ef364=_0x563e2a[_0x19c121++];
)_0x2c72df['removeAttribute'](_0x1ef364);

}
});
_0x14c8e8={
'set':function(_0x55cda8,_0x3f21f1,_0x4234a4){
return!0x1===_0x3f21f1?_0x86a106['removeAttr'](_0x55cda8,_0x4234a4):_0x55cda8['setAttribute'](_0x4234a4,_0x4234a4),_0x4234a4;

}
};
_0x86a106['each'](_0x86a106['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x49a97d,_0x198bb9){
var _0x46a678=_0x2457f0[_0x198bb9]||_0x86a106['find']['attr'];
_0x2457f0[_0x198bb9]=function(_0x11c253,_0x2e0a35,_0x14496f){
var _0x4c8a3e,_0x526ac3,_0x1a9833=_0x2e0a35['toLowerCase']();
return _0x14496f||(_0x526ac3=_0x2457f0[_0x1a9833],_0x2457f0[_0x1a9833]=_0x4c8a3e,_0x4c8a3e=null!=_0x46a678(_0x11c253,_0x2e0a35,_0x14496f)?_0x1a9833:null,_0x2457f0[_0x1a9833]=_0x526ac3),_0x4c8a3e;

};

});
var _0x3f1282=/^(?:input|select|textarea|button)$/i,_0x33ca26=/^(?:a|area)$/i;
_0x86a106['fn']['extend']({
'prop':function(_0x404646,_0x5386dd){
return _0x229889(this,_0x86a106['prop'],_0x404646,_0x5386dd,0x1<arguments['length']);

},'removeProp':function(_0x2965df){
return this['each'](function(){
delete this[_0x86a106['propFix'][_0x2965df]||_0x2965df];

});

}
});
_0x86a106['extend']({
'prop':function(_0x24e0bc,_0x2cba54,_0x59cb91){
var _0x3ddf79,_0x37357b,_0x401cca=_0x24e0bc['nodeType'];
if(0x3!==_0x401cca&&0x8!==_0x401cca&&0x2!==_0x401cca)return 0x1===_0x401cca&&_0x86a106['isXMLDoc'](_0x24e0bc)||(_0x2cba54=_0x86a106['propFix'][_0x2cba54]||_0x2cba54,_0x37357b=_0x86a106['propHooks'][_0x2cba54]),void 0x0!==_0x59cb91?_0x37357b&&'set'in _0x37357b&&void 0x0!==(_0x3ddf79=_0x37357b['set'](_0x24e0bc,_0x59cb91,_0x2cba54))?_0x3ddf79:_0x24e0bc[_0x2cba54]=_0x59cb91:_0x37357b&&'get'in _0x37357b&&null!==(_0x3ddf79=_0x37357b['get'](_0x24e0bc,_0x2cba54))?_0x3ddf79:_0x24e0bc[_0x2cba54];

},'propHooks':{
'tabIndex':{
'get':function(_0x27dca6){
var _0x31941d=_0x86a106['find']['attr'](_0x27dca6,'tabindex');
return _0x31941d?parseInt(_0x31941d,0xa):_0x3f1282['test'](_0x27dca6['nodeName'])||_0x33ca26['test'](_0x27dca6['nodeName'])&&_0x27dca6['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x26c785['optSelected']||(_0x86a106['propHooks']['selected']={
'get':function(_0x1a708a){
_0x1a708a=_0x1a708a['parentNode'];
return _0x1a708a&&_0x1a708a['parentNode']&&_0x1a708a['parentNode']['selectedIndex'],null;

},'set':function(_0xdaf052){
_0xdaf052=_0xdaf052['parentNode'];
_0xdaf052&&(_0xdaf052['selectedIndex'],_0xdaf052['parentNode']&&_0xdaf052['parentNode']['selectedIndex']);

}
});
_0x86a106['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x86a106['propFix'][this['toLowerCase']()]=this;

});
_0x86a106['fn']['extend']({
'addClass':function(_0x2e4e1b){
var _0x552677,_0x2caac2,_0xfc3fa5,_0x381b90,_0x3f8d35,_0x2c3e0a,_0x50171c=0x0;
if(_0x86a106['isFunction'](_0x2e4e1b))return this['each'](function(_0x59f904){
_0x86a106(this)['addClass'](_0x2e4e1b['call'](this,_0x59f904,_0x57436f(this)));

});
if('string'==typeof _0x2e4e1b&&_0x2e4e1b)for(_0x552677=_0x2e4e1b['match'](_0x342fb3)||[];
_0x2caac2=this[_0x50171c++];
)if(_0x381b90=_0x57436f(_0x2caac2),_0xfc3fa5=0x1===_0x2caac2['nodeType']&&'\x20'+_0x419ed2(_0x381b90)+'\x20'){
for(_0x2c3e0a=0x0;
_0x3f8d35=_0x552677[_0x2c3e0a++];
)0x0>_0xfc3fa5['indexOf']('\x20'+_0x3f8d35+'\x20')&&(_0xfc3fa5+=_0x3f8d35+'\x20');
_0xfc3fa5=_0x419ed2(_0xfc3fa5);
_0x381b90!==_0xfc3fa5&&_0x2caac2['setAttribute']('class',_0xfc3fa5);

}return this;

},'removeClass':function(_0xec7487){
var _0x748154,_0xd5ce4,_0xa76b1f,_0x275302,_0x1d8532,_0x179704,_0x3dc3f0=0x0;
if(_0x86a106['isFunction'](_0xec7487))return this['each'](function(_0x4521a0){
_0x86a106(this)['removeClass'](_0xec7487['call'](this,_0x4521a0,_0x57436f(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0xec7487&&_0xec7487)for(_0x748154=_0xec7487['match'](_0x342fb3)||[];
_0xd5ce4=this[_0x3dc3f0++];
)if(_0x275302=_0x57436f(_0xd5ce4),_0xa76b1f=0x1===_0xd5ce4['nodeType']&&'\x20'+_0x419ed2(_0x275302)+'\x20'){
for(_0x179704=0x0;
_0x1d8532=_0x748154[_0x179704++];
)for(;
-0x1<_0xa76b1f['indexOf']('\x20'+_0x1d8532+'\x20');
)_0xa76b1f=_0xa76b1f['replace']('\x20'+_0x1d8532+'\x20','\x20');
_0xa76b1f=_0x419ed2(_0xa76b1f);
_0x275302!==_0xa76b1f&&_0xd5ce4['setAttribute']('class',_0xa76b1f);

}return this;

},'toggleClass':function(_0x2686d3,_0x444e16){
var _0x3232d3=typeof _0x2686d3;
return'boolean'==typeof _0x444e16&&'string'===_0x3232d3?_0x444e16?this['addClass'](_0x2686d3):this['removeClass'](_0x2686d3):_0x86a106['isFunction'](_0x2686d3)?this['each'](function(_0x2d41ba){
_0x86a106(this)['toggleClass'](_0x2686d3['call'](this,_0x2d41ba,_0x57436f(this),_0x444e16),_0x444e16);

}):this['each'](function(){
var _0x2cb630,_0xf91e94,_0x4ee309,_0x30fd4e;
if('string'===_0x3232d3){
_0xf91e94=0x0;
_0x4ee309=_0x86a106(this);
for(_0x30fd4e=_0x2686d3['match'](_0x342fb3)||[];
_0x2cb630=_0x30fd4e[_0xf91e94++];
)_0x4ee309['hasClass'](_0x2cb630)?_0x4ee309['removeClass'](_0x2cb630):_0x4ee309['addClass'](_0x2cb630);

}else void 0x0!==_0x2686d3&&'boolean'!==_0x3232d3||(_0x2cb630=_0x57436f(this),_0x2cb630&&_0xbd90fc['set'](this,'__className__',_0x2cb630),this['setAttribute']&&this['setAttribute']('class',_0x2cb630||!0x1===_0x2686d3?'':_0xbd90fc['get'](this,'__className__')||''));

});

},'hasClass':function(_0x514454){
var _0x282f16,_0x3d5d6f=0x0;
for(_0x514454='\x20'+_0x514454+'\x20';
_0x282f16=this[_0x3d5d6f++];
)if(0x1===_0x282f16['nodeType']&&-0x1<('\x20'+_0x419ed2(_0x57436f(_0x282f16))+'\x20')['indexOf'](_0x514454))return!0x0;
return!0x1;

}
});
var _0x4f652b=/\r/g;
_0x86a106['fn']['extend']({
'val':function(_0x374508){
var _0xa8a9d5,_0xe39e4c,_0x327edd,_0x10ce52=this[0x0];
if(arguments['length'])return _0x327edd=_0x86a106['isFunction'](_0x374508),this['each'](function(_0x135342){
var _0x324407;
0x1===this['nodeType']&&(_0x324407=_0x327edd?_0x374508['call'](this,_0x135342,_0x86a106(this)['val']()):_0x374508,null==_0x324407?_0x324407='':'number'==typeof _0x324407?_0x324407+='':Array['isArray'](_0x324407)&&(_0x324407=_0x86a106['map'](_0x324407,function(_0x4c30cd){
return null==_0x4c30cd?'':_0x4c30cd+'';

})),_0xa8a9d5=_0x86a106['valHooks'][this['type']]||_0x86a106['valHooks'][this['nodeName']['toLowerCase']()],_0xa8a9d5&&'set'in _0xa8a9d5&&void 0x0!==_0xa8a9d5['set'](this,_0x324407,'value')||(this['value']=_0x324407));

});
if(_0x10ce52)return _0xa8a9d5=_0x86a106['valHooks'][_0x10ce52['type']]||_0x86a106['valHooks'][_0x10ce52['nodeName']['toLowerCase']()],_0xa8a9d5&&'get'in _0xa8a9d5&&void 0x0!==(_0xe39e4c=_0xa8a9d5['get'](_0x10ce52,'value'))?_0xe39e4c:(_0xe39e4c=_0x10ce52['value'],'string'==typeof _0xe39e4c?_0xe39e4c['replace'](_0x4f652b,''):null==_0xe39e4c?'':_0xe39e4c);

}
});
_0x86a106['extend']({
'valHooks':{
'option':{
'get':function(_0x23fe1b){
var _0x390540=_0x86a106['find']['attr'](_0x23fe1b,'value');
return null!=_0x390540?_0x390540:_0x419ed2(_0x86a106['text'](_0x23fe1b));

}
},'select':{
'get':function(_0x411031){
var _0x4db1cb,_0x3ab4d5,_0x18ecc7=_0x411031['options'],_0x5e9703=_0x411031['selectedIndex'],_0x4351d0='select-one'===_0x411031['type'],_0x36b9a0=_0x4351d0?null:[],_0x35f45a=_0x4351d0?_0x5e9703+0x1:_0x18ecc7['length'];
for(_0x3ab4d5=0x0>_0x5e9703?_0x35f45a:_0x4351d0?_0x5e9703:0x0;
_0x3ab4d5<_0x35f45a;
_0x3ab4d5++)if(_0x4db1cb=_0x18ecc7[_0x3ab4d5],(_0x4db1cb['selected']||_0x3ab4d5===_0x5e9703)&&!_0x4db1cb['disabled']&&(!_0x4db1cb['parentNode']['disabled']||!_0xca6de9(_0x4db1cb['parentNode'],'optgroup'))){
if(_0x411031=_0x86a106(_0x4db1cb)['val'](),_0x4351d0)return _0x411031;
_0x36b9a0['push'](_0x411031);

}return _0x36b9a0;

},'set':function(_0x29eab8,_0x357efe){
for(var _0xfdbd2e,_0x54366a,_0x222743=_0x29eab8['options'],_0x4aa9a8=_0x86a106['makeArray'](_0x357efe),_0x34e195=_0x222743['length'];
_0x34e195--;
)_0x54366a=_0x222743[_0x34e195],(_0x54366a['selected']=-0x1<_0x86a106['inArray'](_0x86a106['valHooks']['option']['get'](_0x54366a),_0x4aa9a8))&&(_0xfdbd2e=!0x0);
return _0xfdbd2e||(_0x29eab8['selectedIndex']=-0x1),_0x4aa9a8;

}
}
}
});
_0x86a106['each'](['radio','checkbox'],function(){
_0x86a106['valHooks'][this]={
'set':function(_0x558e76,_0x3a8777){
if(Array['isArray'](_0x3a8777))return _0x558e76['checked']=-0x1<_0x86a106['inArray'](_0x86a106(_0x558e76)['val'](),_0x3a8777);

}
};
_0x26c785['checkOn']||(_0x86a106['valHooks'][this]['get']=function(_0x1632f3){
return null===_0x1632f3['getAttribute']('value')?'on':_0x1632f3['value'];

});

});
var _0x3f6572=/^(?:focusinfocus|focusoutblur)$/;
_0x86a106['extend'](_0x86a106['event'],{
'trigger':function(_0x420bdb,_0x419b76,_0x137454,_0x4e75d0){
var _0x5d65f7,_0xe8043d,_0x3d6acc,_0x4835cf,_0x3a57b8,_0x2d41db,_0x368a8a,_0xec2641=[_0x137454||_0x33fe1b],_0x2ae385=_0x415c40['call'](_0x420bdb,'type')?_0x420bdb['type']:_0x420bdb;
_0x5d65f7=_0x415c40['call'](_0x420bdb,'namespace')?_0x420bdb['namespace']['split']('.'):[];
if(_0xe8043d=_0x3d6acc=_0x137454=_0x137454||_0x33fe1b,0x3!==_0x137454['nodeType']&&0x8!==_0x137454['nodeType']&&!_0x3f6572['test'](_0x2ae385+_0x86a106['event']['triggered'])&&(-0x1<_0x2ae385['indexOf']('.')&&(_0x5d65f7=_0x2ae385['split']('.'),_0x2ae385=_0x5d65f7['shift'](),_0x5d65f7['sort']()),_0x3a57b8=0x0>_0x2ae385['indexOf'](':')&&'on'+_0x2ae385,_0x420bdb=_0x420bdb[_0x86a106['expando']]?_0x420bdb:new _0x86a106['Event'](_0x2ae385,'object'==typeof _0x420bdb&&_0x420bdb),_0x420bdb['isTrigger']=_0x4e75d0?0x2:0x3,_0x420bdb['namespace']=_0x5d65f7['join']('.'),_0x420bdb['rnamespace']=_0x420bdb['namespace']?RegExp('(^|\x5c.)'+_0x5d65f7['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x420bdb['result']=void 0x0,_0x420bdb['target']||(_0x420bdb['target']=_0x137454),_0x419b76=null==_0x419b76?[_0x420bdb]:_0x86a106['makeArray'](_0x419b76,[_0x420bdb]),_0x368a8a=_0x86a106['event']['special'][_0x2ae385]||{

},_0x4e75d0||!_0x368a8a['trigger']||!0x1!==_0x368a8a['trigger']['apply'](_0x137454,_0x419b76))){
if(!_0x4e75d0&&!_0x368a8a['noBubble']&&!_0x86a106['isWindow'](_0x137454)){
_0x4835cf=_0x368a8a['delegateType']||_0x2ae385;
for(_0x3f6572['test'](_0x4835cf+_0x2ae385)||(_0xe8043d=_0xe8043d['parentNode']);
_0xe8043d;
_0xe8043d=_0xe8043d['parentNode'])_0xec2641['push'](_0xe8043d),_0x3d6acc=_0xe8043d;
_0x3d6acc===(_0x137454['ownerDocument']||_0x33fe1b)&&_0xec2641['push'](_0x3d6acc['defaultView']||_0x3d6acc['parentWindow']||_0x4ba0cd);

}for(_0x5d65f7=0x0;
(_0xe8043d=_0xec2641[_0x5d65f7++])&&!_0x420bdb['isPropagationStopped']();
)_0x420bdb['type']=0x1<_0x5d65f7?_0x4835cf:_0x368a8a['bindType']||_0x2ae385,(_0x2d41db=(_0xbd90fc['get'](_0xe8043d,'events')||{

})[_0x420bdb['type']]&&_0xbd90fc['get'](_0xe8043d,'handle'))&&_0x2d41db['apply'](_0xe8043d,_0x419b76),(_0x2d41db=_0x3a57b8&&_0xe8043d[_0x3a57b8])&&_0x2d41db['apply']&&_0x33435e(_0xe8043d)&&(_0x420bdb['result']=_0x2d41db['apply'](_0xe8043d,_0x419b76),!0x1===_0x420bdb['result']&&_0x420bdb['preventDefault']());
return _0x420bdb['type']=_0x2ae385,_0x4e75d0||_0x420bdb['isDefaultPrevented']()||_0x368a8a['_default']&&!0x1!==_0x368a8a['_default']['apply'](_0xec2641['pop'](),_0x419b76)||!_0x33435e(_0x137454)||_0x3a57b8&&_0x86a106['isFunction'](_0x137454[_0x2ae385])&&!_0x86a106['isWindow'](_0x137454)&&(_0x3d6acc=_0x137454[_0x3a57b8],_0x3d6acc&&(_0x137454[_0x3a57b8]=null),_0x86a106['event']['triggered']=_0x2ae385,_0x137454[_0x2ae385](),_0x86a106['event']['triggered']=void 0x0,_0x3d6acc&&(_0x137454[_0x3a57b8]=_0x3d6acc)),_0x420bdb['result'];

}
},'simulate':function(_0x369b7d,_0x2a3854,_0x5e5c1c){
_0x369b7d=_0x86a106['extend'](new _0x86a106['Event'](),_0x5e5c1c,{
'type':_0x369b7d,'isSimulated':!0x0
});
_0x86a106['event']['trigger'](_0x369b7d,null,_0x2a3854);

}
});
_0x86a106['fn']['extend']({
'trigger':function(_0x525957,_0x1eb336){
return this['each'](function(){
_0x86a106['event']['trigger'](_0x525957,_0x1eb336,this);

});

},'triggerHandler':function(_0x53a507,_0xff6788){
var _0x452dc3=this[0x0];
if(_0x452dc3)return _0x86a106['event']['trigger'](_0x53a507,_0xff6788,_0x452dc3,!0x0);

}
});
_0x86a106['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x549d7b,_0x2f5e9f){
_0x86a106['fn'][_0x2f5e9f]=function(_0x10254d,_0x30e871){
return 0x0<arguments['length']?this['on'](_0x2f5e9f,null,_0x10254d,_0x30e871):this['trigger'](_0x2f5e9f);

};

});
_0x86a106['fn']['extend']({
'hover':function(_0x210e71,_0x2ae5a8){
return this['mouseenter'](_0x210e71)['mouseleave'](_0x2ae5a8||_0x210e71);

}
});
_0x26c785['focusin']='onfocusin'in _0x4ba0cd;
_0x26c785['focusin']||_0x86a106['each']({
'focus':'focusin','blur':'focusout'
},function(_0x50d68b,_0x148435){
var _0x3ee5ab=function(_0x495ef7){
_0x86a106['event']['simulate'](_0x148435,_0x495ef7['target'],_0x86a106['event']['fix'](_0x495ef7));

};
_0x86a106['event']['special'][_0x148435]={
'setup':function(){
var _0x4d671c=this['ownerDocument']||this,_0x5a77ad=_0xbd90fc['access'](_0x4d671c,_0x148435);
_0x5a77ad||_0x4d671c['addEventListener'](_0x50d68b,_0x3ee5ab,!0x0);
_0xbd90fc['access'](_0x4d671c,_0x148435,(_0x5a77ad||0x0)+0x1);

},'teardown':function(){
var _0xe0051d=this['ownerDocument']||this,_0x4b7329=_0xbd90fc['access'](_0xe0051d,_0x148435)-0x1;
_0x4b7329?_0xbd90fc['access'](_0xe0051d,_0x148435,_0x4b7329):(_0xe0051d['removeEventListener'](_0x50d68b,_0x3ee5ab,!0x0),_0xbd90fc['remove'](_0xe0051d,_0x148435));

}
};

});
var _0x1f1778=_0x4ba0cd['location'],_0x5ba69c=_0x86a106['now'](),_0x26ac3b=/\?/;
_0x86a106['parseXML']=function(_0x4fa927){
var _0x4ecb08;
if(!_0x4fa927||'string'!=typeof _0x4fa927)return null;
try{
_0x4ecb08=new _0x4ba0cd['DOMParser']()['parseFromString'](_0x4fa927,'text/xml');

}catch(_0x349808){
_0x4ecb08=void 0x0;

}return _0x4ecb08&&!_0x4ecb08['getElementsByTagName']('parsererror')['length']||_0x86a106['error']('Invalid\x20XML:\x20'+_0x4fa927),_0x4ecb08;

};
var _0x5be0f5=/\[\]$/,_0xa3a2cf=/\r?\n/g,_0x33f32f=/^(?:submit|button|image|reset|file)$/i,_0x2f0df5=/^(?:input|select|textarea|keygen)/i;
_0x86a106['param']=function(_0x1ad303,_0xb4d868){
var _0x713486,_0x573173=[],_0x1a2618=function(_0x62903b,_0x488029){
var _0x4b29cb=_0x86a106['isFunction'](_0x488029)?_0x488029():_0x488029;
_0x573173[_0x573173['length']]=encodeURIComponent(_0x62903b)+'='+encodeURIComponent(null==_0x4b29cb?'':_0x4b29cb);

};
if(Array['isArray'](_0x1ad303)||_0x1ad303['jquery']&&!_0x86a106['isPlainObject'](_0x1ad303))_0x86a106['each'](_0x1ad303,function(){
_0x1a2618(this['name'],this['value']);

});
else for(_0x713486 in _0x1ad303)_0x4bea00(_0x713486,_0x1ad303[_0x713486],_0xb4d868,_0x1a2618);
return _0x573173['join']('&');

};
_0x86a106['fn']['extend']({
'serialize':function(){
return _0x86a106['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0xdf008=_0x86a106['prop'](this,'elements');
return _0xdf008?_0x86a106['makeArray'](_0xdf008):this;

})['filter'](function(){
var _0x2b7a1b=this['type'];
return this['name']&&!_0x86a106(this)['is'](':disabled')&&_0x2f0df5['test'](this['nodeName'])&&!_0x33f32f['test'](_0x2b7a1b)&&(this['checked']||!_0x417119['test'](_0x2b7a1b));

})['map'](function(_0x38126c,_0x352e5a){
var _0x5aec8f=_0x86a106(this)['val']();
return null==_0x5aec8f?null:Array['isArray'](_0x5aec8f)?_0x86a106['map'](_0x5aec8f,function(_0x39ee9d){
return{
'name':_0x352e5a['name'],'value':_0x39ee9d['replace'](_0xa3a2cf,'\x0d\x0a')
};

}):{
'name':_0x352e5a['name'],'value':_0x5aec8f['replace'](_0xa3a2cf,'\x0d\x0a')
};

})['get']();

}
});
var _0x523d88=/%20/g,_0xc7f27f=/#.*$/,_0x1a23db=/([?&])_=[^&]*/,_0x15be56=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x403ceb=/^(?:GET|HEAD)$/,_0x30776d=/^\/\//,_0x3693c0={

},_0x399e4e={

},_0x50e912='*/'['concat']('*'),_0x27655a=_0x33fe1b['createElement']('a');
_0x27655a['href']=_0x1f1778['href'];
_0x86a106['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x1f1778['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x1f1778['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x50e912,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x86a106['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x4d543d,_0x371b6d){
return _0x371b6d?_0x40ef33(_0x40ef33(_0x4d543d,_0x86a106['ajaxSettings']),_0x371b6d):_0x40ef33(_0x86a106['ajaxSettings'],_0x4d543d);

},'ajaxPrefilter':_0x5ee495(_0x3693c0),'ajaxTransport':_0x5ee495(_0x399e4e),'ajax':function(_0x40ab93,_0x29b427){
function _0x488d53(_0x1c2d6b,_0x9d2902,_0x578af2,_0x1fc1cb){
var _0x5c546e,_0x4c7b5a,_0x2cdfdd,_0x446b67,_0x1d1fe3=_0x9d2902;
if(!_0x5b0879){
_0x5b0879=!0x0;
_0x1d9f71&&_0x4ba0cd['clearTimeout'](_0x1d9f71);
_0x145e45=void 0x0;
_0x1d1800=_0x1fc1cb||'';
_0x4bfa23['readyState']=0x0<_0x1c2d6b?0x4:0x0;
_0x1fc1cb=0xc8<=_0x1c2d6b&&0x12c>_0x1c2d6b||0x130===_0x1c2d6b;
if(_0x578af2){
_0x2cdfdd=_0x16ca6e;
for(var _0xefa75e=_0x4bfa23,_0x27c175,_0x4fffc7,_0x5695b4,_0x59ffb8,_0x16c055=_0x2cdfdd['contents'],_0x4d856b=_0x2cdfdd['dataTypes'];
'*'===_0x4d856b[0x0];
)_0x4d856b['shift'](),void 0x0===_0x27c175&&(_0x27c175=_0x2cdfdd['mimeType']||_0xefa75e['getResponseHeader']('Content-Type'));
if(_0x27c175)for(_0x4fffc7 in _0x16c055)if(_0x16c055[_0x4fffc7]&&_0x16c055[_0x4fffc7]['test'](_0x27c175)){
_0x4d856b['unshift'](_0x4fffc7);
break;

}if(_0x4d856b[0x0]in _0x578af2)_0x5695b4=_0x4d856b[0x0];
else{
for(_0x4fffc7 in _0x578af2){
if(!_0x4d856b[0x0]||_0x2cdfdd['converters'][_0x4fffc7+'\x20'+_0x4d856b[0x0]]){
_0x5695b4=_0x4fffc7;
break;

}_0x59ffb8||(_0x59ffb8=_0x4fffc7);

}_0x5695b4=_0x5695b4||_0x59ffb8;

}_0x2cdfdd=_0x578af2=_0x5695b4?(_0x5695b4!==_0x4d856b[0x0]&&_0x4d856b['unshift'](_0x5695b4),_0x578af2[_0x5695b4]):void 0x0;

}var _0x29f0a3;
_0x3c01ba:{
_0x578af2=_0x16ca6e;
_0x27c175=_0x2cdfdd;
_0x4fffc7=_0x4bfa23;
_0x5695b4=_0x1fc1cb;
var _0x1f4f7f,_0xa23162,_0x2c91f3;
_0x2cdfdd={

};
_0xefa75e=_0x578af2['dataTypes']['slice']();
if(_0xefa75e[0x1])for(_0x1f4f7f in _0x578af2['converters'])_0x2cdfdd[_0x1f4f7f['toLowerCase']()]=_0x578af2['converters'][_0x1f4f7f];
for(_0x59ffb8=_0xefa75e['shift']();
_0x59ffb8;
)if(_0x578af2['responseFields'][_0x59ffb8]&&(_0x4fffc7[_0x578af2['responseFields'][_0x59ffb8]]=_0x27c175),!_0x2c91f3&&_0x5695b4&&_0x578af2['dataFilter']&&(_0x27c175=_0x578af2['dataFilter'](_0x27c175,_0x578af2['dataType'])),_0x2c91f3=_0x59ffb8,_0x59ffb8=_0xefa75e['shift']())if('*'===_0x59ffb8)_0x59ffb8=_0x2c91f3;
else if('*'!==_0x2c91f3&&_0x2c91f3!==_0x59ffb8){
if(_0x1f4f7f=_0x2cdfdd[_0x2c91f3+'\x20'+_0x59ffb8]||_0x2cdfdd['*\x20'+_0x59ffb8],!_0x1f4f7f)for(_0x29f0a3 in _0x2cdfdd)if(_0xa23162=_0x29f0a3['split']('\x20'),_0xa23162[0x1]===_0x59ffb8&&(_0x1f4f7f=_0x2cdfdd[_0x2c91f3+'\x20'+_0xa23162[0x0]]||_0x2cdfdd['*\x20'+_0xa23162[0x0]])){
!0x0===_0x1f4f7f?_0x1f4f7f=_0x2cdfdd[_0x29f0a3]:!0x0!==_0x2cdfdd[_0x29f0a3]&&(_0x59ffb8=_0xa23162[0x0],_0xefa75e['unshift'](_0xa23162[0x1]));
break;

}if(!0x0!==_0x1f4f7f)if(_0x1f4f7f&&_0x578af2['throws'])_0x27c175=_0x1f4f7f(_0x27c175);
else try{
_0x27c175=_0x1f4f7f(_0x27c175);

}catch(_0x74a696){
_0x29f0a3={
'state':'parsererror','error':_0x1f4f7f?_0x74a696:'No\x20conversion\x20from\x20'+_0x2c91f3+'\x20to\x20'+_0x59ffb8
};
break _0x3c01ba;

}
}_0x29f0a3={
'state':'success','data':_0x27c175
};

}_0x2cdfdd=_0x29f0a3;
_0x1fc1cb?(_0x16ca6e['ifModified']&&(_0x446b67=_0x4bfa23['getResponseHeader']('Last-Modified'),_0x446b67&&(_0x86a106['lastModified'][_0x4c1b70]=_0x446b67),_0x446b67=_0x4bfa23['getResponseHeader']('etag'),_0x446b67&&(_0x86a106['etag'][_0x4c1b70]=_0x446b67)),0xcc===_0x1c2d6b||'HEAD'===_0x16ca6e['type']?_0x1d1fe3='nocontent':0x130===_0x1c2d6b?_0x1d1fe3='notmodified':(_0x1d1fe3=_0x2cdfdd['state'],_0x5c546e=_0x2cdfdd['data'],_0x4c7b5a=_0x2cdfdd['error'],_0x1fc1cb=!_0x4c7b5a)):(_0x4c7b5a=_0x1d1fe3,!_0x1c2d6b&&_0x1d1fe3||(_0x1d1fe3='error',0x0>_0x1c2d6b&&(_0x1c2d6b=0x0)));
_0x4bfa23['status']=_0x1c2d6b;
_0x4bfa23['statusText']=(_0x9d2902||_0x1d1fe3)+'';
_0x1fc1cb?_0x13675d['resolveWith'](_0x2ad571,[_0x5c546e,_0x1d1fe3,_0x4bfa23]):_0x13675d['rejectWith'](_0x2ad571,[_0x4bfa23,_0x1d1fe3,_0x4c7b5a]);
_0x4bfa23['statusCode'](_0x396c5e);
_0x396c5e=void 0x0;
_0x4224a6&&_0x5a33ee['trigger'](_0x1fc1cb?'ajaxSuccess':'ajaxError',[_0x4bfa23,_0x16ca6e,_0x1fc1cb?_0x5c546e:_0x4c7b5a]);
_0x114697['fireWith'](_0x2ad571,[_0x4bfa23,_0x1d1fe3]);
_0x4224a6&&(_0x5a33ee['trigger']('ajaxComplete',[_0x4bfa23,_0x16ca6e]),--_0x86a106['active']||_0x86a106['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x40ab93&&(_0x29b427=_0x40ab93,_0x40ab93=void 0x0);
_0x29b427=_0x29b427||{

};
var _0x145e45,_0x4c1b70,_0x1d1800,_0x44fb53,_0x1d9f71,_0x2b7358,_0x5b0879,_0x4224a6,_0x551161,_0x1794ac,_0x16ca6e=_0x86a106['ajaxSetup']({

},_0x29b427),_0x2ad571=_0x16ca6e['context']||_0x16ca6e,_0x5a33ee=_0x16ca6e['context']&&(_0x2ad571['nodeType']||_0x2ad571['jquery'])?_0x86a106(_0x2ad571):_0x86a106['event'],_0x13675d=_0x86a106['Deferred'](),_0x114697=_0x86a106['Callbacks']('once\x20memory'),_0x396c5e=_0x16ca6e['statusCode']||{

},_0x46afac={

},_0x3658b0={

},_0x1d6d8c='canceled',_0x4bfa23={
'readyState':0x0,'getResponseHeader':function(_0x1a996f){
var _0x16305b;
if(_0x5b0879){
if(!_0x44fb53)for(_0x44fb53={

};
_0x16305b=_0x15be56['exec'](_0x1d1800);
)_0x44fb53[_0x16305b[0x1]['toLowerCase']()]=_0x16305b[0x2];
_0x16305b=_0x44fb53[_0x1a996f['toLowerCase']()];

}return null==_0x16305b?null:_0x16305b;

},'getAllResponseHeaders':function(){
return _0x5b0879?_0x1d1800:null;

},'setRequestHeader':function(_0x52e1b0,_0x45b626){
return null==_0x5b0879&&(_0x52e1b0=_0x3658b0[_0x52e1b0['toLowerCase']()]=_0x3658b0[_0x52e1b0['toLowerCase']()]||_0x52e1b0,_0x46afac[_0x52e1b0]=_0x45b626),this;

},'overrideMimeType':function(_0x178964){
return null==_0x5b0879&&(_0x16ca6e['mimeType']=_0x178964),this;

},'statusCode':function(_0x49fdc1){
var _0x3ade5e;
if(_0x49fdc1)if(_0x5b0879)_0x4bfa23['always'](_0x49fdc1[_0x4bfa23['status']]);
else for(_0x3ade5e in _0x49fdc1)_0x396c5e[_0x3ade5e]=[_0x396c5e[_0x3ade5e],_0x49fdc1[_0x3ade5e]];
return this;

},'abort':function(_0x341fb3){
_0x341fb3=_0x341fb3||_0x1d6d8c;
return _0x145e45&&_0x145e45['abort'](_0x341fb3),_0x488d53(0x0,_0x341fb3),this;

}
};
if(_0x13675d['promise'](_0x4bfa23),_0x16ca6e['url']=((_0x40ab93||_0x16ca6e['url']||_0x1f1778['href'])+'')['replace'](_0x30776d,_0x1f1778['protocol']+'//'),_0x16ca6e['type']=_0x29b427['method']||_0x29b427['type']||_0x16ca6e['method']||_0x16ca6e['type'],_0x16ca6e['dataTypes']=(_0x16ca6e['dataType']||'*')['toLowerCase']()['match'](_0x342fb3)||[''],null==_0x16ca6e['crossDomain']){
_0x2b7358=_0x33fe1b['createElement']('a');
try{
_0x2b7358['href']=_0x16ca6e['url'],_0x2b7358['href']=_0x2b7358['href'],_0x16ca6e['crossDomain']=_0x27655a['protocol']+'//'+_0x27655a['host']!=_0x2b7358['protocol']+'//'+_0x2b7358['host'];

}catch(_0x15d766){
_0x16ca6e['crossDomain']=!0x0;

}
}if(_0x16ca6e['data']&&_0x16ca6e['processData']&&'string'!=typeof _0x16ca6e['data']&&(_0x16ca6e['data']=_0x86a106['param'](_0x16ca6e['data'],_0x16ca6e['traditional'])),_0x1a5460(_0x3693c0,_0x16ca6e,_0x29b427,_0x4bfa23),_0x5b0879)return _0x4bfa23;
(_0x4224a6=_0x86a106['event']&&_0x16ca6e['global'])&&0x0===_0x86a106['active']++&&_0x86a106['event']['trigger']('ajaxStart');
_0x16ca6e['type']=_0x16ca6e['type']['toUpperCase']();
_0x16ca6e['hasContent']=!_0x403ceb['test'](_0x16ca6e['type']);
_0x4c1b70=_0x16ca6e['url']['replace'](_0xc7f27f,'');
_0x16ca6e['hasContent']?_0x16ca6e['data']&&_0x16ca6e['processData']&&0x0===(_0x16ca6e['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x16ca6e['data']=_0x16ca6e['data']['replace'](_0x523d88,'+')):(_0x1794ac=_0x16ca6e['url']['slice'](_0x4c1b70['length']),_0x16ca6e['data']&&(_0x4c1b70+=(_0x26ac3b['test'](_0x4c1b70)?'&':'?')+_0x16ca6e['data'],delete _0x16ca6e['data']),!0x1===_0x16ca6e['cache']&&(_0x4c1b70=_0x4c1b70['replace'](_0x1a23db,'$1'),_0x1794ac=(_0x26ac3b['test'](_0x4c1b70)?'&':'?')+'_='+_0x5ba69c++ +_0x1794ac),_0x16ca6e['url']=_0x4c1b70+_0x1794ac);
_0x16ca6e['ifModified']&&(_0x86a106['lastModified'][_0x4c1b70]&&_0x4bfa23['setRequestHeader']('If-Modified-Since',_0x86a106['lastModified'][_0x4c1b70]),_0x86a106['etag'][_0x4c1b70]&&_0x4bfa23['setRequestHeader']('If-None-Match',_0x86a106['etag'][_0x4c1b70]));
(_0x16ca6e['data']&&_0x16ca6e['hasContent']&&!0x1!==_0x16ca6e['contentType']||_0x29b427['contentType'])&&_0x4bfa23['setRequestHeader']('Content-Type',_0x16ca6e['contentType']);
_0x4bfa23['setRequestHeader']('Accept',_0x16ca6e['dataTypes'][0x0]&&_0x16ca6e['accepts'][_0x16ca6e['dataTypes'][0x0]]?_0x16ca6e['accepts'][_0x16ca6e['dataTypes'][0x0]]+('*'!==_0x16ca6e['dataTypes'][0x0]?',\x20'+_0x50e912+';
\x20q=0.01':''):_0x16ca6e['accepts']['*']);
for(_0x551161 in _0x16ca6e['headers'])_0x4bfa23['setRequestHeader'](_0x551161,_0x16ca6e['headers'][_0x551161]);
if(_0x16ca6e['beforeSend']&&(!0x1===_0x16ca6e['beforeSend']['call'](_0x2ad571,_0x4bfa23,_0x16ca6e)||_0x5b0879))return _0x4bfa23['abort']();
if(_0x1d6d8c='abort',_0x114697['add'](_0x16ca6e['complete']),_0x4bfa23['done'](_0x16ca6e['success']),_0x4bfa23['fail'](_0x16ca6e['error']),_0x145e45=_0x1a5460(_0x399e4e,_0x16ca6e,_0x29b427,_0x4bfa23)){
if(_0x4bfa23['readyState']=0x1,_0x4224a6&&_0x5a33ee['trigger']('ajaxSend',[_0x4bfa23,_0x16ca6e]),_0x5b0879)return _0x4bfa23;
_0x16ca6e['async']&&0x0<_0x16ca6e['timeout']&&(_0x1d9f71=_0x4ba0cd['setTimeout'](function(){
_0x4bfa23['abort']('timeout');

},_0x16ca6e['timeout']));
try{
_0x5b0879=!0x1,_0x145e45['send'](_0x46afac,_0x488d53);

}catch(_0x51fd1a){
if(_0x5b0879)throw _0x51fd1a;
_0x488d53(-0x1,_0x51fd1a);

}
}else _0x488d53(-0x1,'No\x20Transport');
return _0x4bfa23;

},'getJSON':function(_0x5c7827,_0x515cbd,_0x2e70af){
return _0x86a106['get'](_0x5c7827,_0x515cbd,_0x2e70af,'json');

},'getScript':function(_0x4b384d,_0x1b166e){
return _0x86a106['get'](_0x4b384d,void 0x0,_0x1b166e,'script');

}
});
_0x86a106['each'](['get','post'],function(_0x53e784,_0x75d4c0){
_0x86a106[_0x75d4c0]=function(_0x1c0c45,_0x2b6467,_0x2e4e3e,_0x202a76){
return _0x86a106['isFunction'](_0x2b6467)&&(_0x202a76=_0x202a76||_0x2e4e3e,_0x2e4e3e=_0x2b6467,_0x2b6467=void 0x0),_0x86a106['ajax'](_0x86a106['extend']({
'url':_0x1c0c45,'type':_0x75d4c0,'dataType':_0x202a76,'data':_0x2b6467,'success':_0x2e4e3e
},_0x86a106['isPlainObject'](_0x1c0c45)&&_0x1c0c45));

};

});
_0x86a106['_evalUrl']=function(_0x91f0fb){
return _0x86a106['ajax']({
'url':_0x91f0fb,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x86a106['fn']['extend']({
'wrapAll':function(_0x4e7225){
var _0xc1f520;
return this[0x0]&&(_0x86a106['isFunction'](_0x4e7225)&&(_0x4e7225=_0x4e7225['call'](this[0x0])),_0xc1f520=_0x86a106(_0x4e7225,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0xc1f520['insertBefore'](this[0x0]),_0xc1f520['map'](function(){
for(var _0x234b6e=this;
_0x234b6e['firstElementChild'];
)_0x234b6e=_0x234b6e['firstElementChild'];
return _0x234b6e;

})['append'](this)),this;

},'wrapInner':function(_0x16c6da){
return _0x86a106['isFunction'](_0x16c6da)?this['each'](function(_0x100e44){
_0x86a106(this)['wrapInner'](_0x16c6da['call'](this,_0x100e44));

}):this['each'](function(){
var _0x7d568=_0x86a106(this),_0x5366b7=_0x7d568['contents']();
_0x5366b7['length']?_0x5366b7['wrapAll'](_0x16c6da):_0x7d568['append'](_0x16c6da);

});

},'wrap':function(_0x3d29b9){
var _0x17bed8=_0x86a106['isFunction'](_0x3d29b9);
return this['each'](function(_0x66c33e){
_0x86a106(this)['wrapAll'](_0x17bed8?_0x3d29b9['call'](this,_0x66c33e):_0x3d29b9);

});

},'unwrap':function(_0x5438a2){
return this['parent'](_0x5438a2)['not']('body')['each'](function(){
_0x86a106(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x86a106['expr']['pseudos']['hidden']=function(_0x557366){
return!_0x86a106['expr']['pseudos']['visible'](_0x557366);

};
_0x86a106['expr']['pseudos']['visible']=function(_0xffc73){
return!(!_0xffc73['offsetWidth']&&!_0xffc73['offsetHeight']&&!_0xffc73['getClientRects']()['length']);

};
_0x86a106['ajaxSettings']['xhr']=function(){
try{
return new _0x4ba0cd['XMLHttpRequest']();

}catch(_0x881715){

}
};
var _0x523a1f={
'0':0xc8,1223:0xcc
},_0x2ecc88=_0x86a106['ajaxSettings']['xhr']();
_0x26c785['cors']=!!_0x2ecc88&&'withCredentials'in _0x2ecc88;
_0x26c785['ajax']=_0x2ecc88=!!_0x2ecc88;
_0x86a106['ajaxTransport'](function(_0x118f5c){
var _0x577a3a,_0x1abb4d;
if(_0x26c785['cors']||_0x2ecc88&&!_0x118f5c['crossDomain'])return{
'send':function(_0x29c5e8,_0x47c1a2){
var _0x1a7b49,_0x1e206f=_0x118f5c['xhr']();
if(_0x1e206f['open'](_0x118f5c['type'],_0x118f5c['url'],_0x118f5c['async'],_0x118f5c['username'],_0x118f5c['password']),_0x118f5c['xhrFields'])for(_0x1a7b49 in _0x118f5c['xhrFields'])_0x1e206f[_0x1a7b49]=_0x118f5c['xhrFields'][_0x1a7b49];
_0x118f5c['mimeType']&&_0x1e206f['overrideMimeType']&&_0x1e206f['overrideMimeType'](_0x118f5c['mimeType']);
_0x118f5c['crossDomain']||_0x29c5e8['X-Requested-With']||(_0x29c5e8['X-Requested-With']='XMLHttpRequest');
for(_0x1a7b49 in _0x29c5e8)_0x1e206f['setRequestHeader'](_0x1a7b49,_0x29c5e8[_0x1a7b49]);
_0x577a3a=function(_0x4207de){
return function(){
_0x577a3a&&(_0x577a3a=_0x1abb4d=_0x1e206f['onload']=_0x1e206f['onerror']=_0x1e206f['onabort']=_0x1e206f['onreadystatechange']=null,'abort'===_0x4207de?_0x1e206f['abort']():'error'===_0x4207de?'number'!=typeof _0x1e206f['status']?_0x47c1a2(0x0,'error'):_0x47c1a2(_0x1e206f['status'],_0x1e206f['statusText']):_0x47c1a2(_0x523a1f[_0x1e206f['status']]||_0x1e206f['status'],_0x1e206f['statusText'],'text'!==(_0x1e206f['responseType']||'text')||'string'!=typeof _0x1e206f['responseText']?{
'binary':_0x1e206f['response']
}:{
'text':_0x1e206f['responseText']
},_0x1e206f['getAllResponseHeaders']()));

};

};
_0x1e206f['onload']=_0x577a3a();
_0x1abb4d=_0x1e206f['onerror']=_0x577a3a('error');
void 0x0!==_0x1e206f['onabort']?_0x1e206f['onabort']=_0x1abb4d:_0x1e206f['onreadystatechange']=function(){
0x4===_0x1e206f['readyState']&&_0x4ba0cd['setTimeout'](function(){
_0x577a3a&&_0x1abb4d();

});

};
_0x577a3a=_0x577a3a('abort');
try{
_0x1e206f['send'](_0x118f5c['hasContent']&&_0x118f5c['data']||null);

}catch(_0x252fc5){
if(_0x577a3a)throw _0x252fc5;

}
},'abort':function(){
_0x577a3a&&_0x577a3a();

}
};

});
_0x86a106['ajaxPrefilter'](function(_0x1bdeb1){
_0x1bdeb1['crossDomain']&&(_0x1bdeb1['contents']['script']=!0x1);

});
_0x86a106['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x5151f5){
return _0x86a106['globalEval'](_0x5151f5),_0x5151f5;

}
}
});
_0x86a106['ajaxPrefilter']('script',function(_0x2a377b){
void 0x0===_0x2a377b['cache']&&(_0x2a377b['cache']=!0x1);
_0x2a377b['crossDomain']&&(_0x2a377b['type']='GET');

});
_0x86a106['ajaxTransport']('script',function(_0x3653ec){
if(_0x3653ec['crossDomain']){
var _0xcb1dc9,_0x200857;
return{
'send':function(_0x551cc1,_0x35bb30){
_0xcb1dc9=_0x86a106('<script>')['prop']({
'charset':_0x3653ec['scriptCharset'],'src':_0x3653ec['url']
})['on']('load\x20error',_0x200857=function(_0x1ca2da){
_0xcb1dc9['remove']();
_0x200857=null;
_0x1ca2da&&_0x35bb30('error'===_0x1ca2da['type']?0x194:0xc8,_0x1ca2da['type']);

});
_0x33fe1b['head']['appendChild'](_0xcb1dc9[0x0]);

},'abort':function(){
_0x200857&&_0x200857();

}
};

}
});
var _0x3e568a=[],_0x50d2df=/(=)\?(?=&|$)|\?\?/;
_0x86a106['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x7308c1=_0x3e568a['pop']()||_0x86a106['expando']+'_'+_0x5ba69c++;
return this[_0x7308c1]=!0x0,_0x7308c1;

}
});
_0x86a106['ajaxPrefilter']('json\x20jsonp',function(_0x508b43,_0x1accc1,_0x5bfcc5){
var _0x55a846,_0x2c3259,_0x66608b,_0x35b64d=!0x1!==_0x508b43['jsonp']&&(_0x50d2df['test'](_0x508b43['url'])?'url':'string'==typeof _0x508b43['data']&&0x0===(_0x508b43['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x50d2df['test'](_0x508b43['data'])&&'data');
if(_0x35b64d||'jsonp'===_0x508b43['dataTypes'][0x0])return _0x55a846=_0x508b43['jsonpCallback']=_0x86a106['isFunction'](_0x508b43['jsonpCallback'])?_0x508b43['jsonpCallback']():_0x508b43['jsonpCallback'],_0x35b64d?_0x508b43[_0x35b64d]=_0x508b43[_0x35b64d]['replace'](_0x50d2df,'$1'+_0x55a846):!0x1!==_0x508b43['jsonp']&&(_0x508b43['url']+=(_0x26ac3b['test'](_0x508b43['url'])?'&':'?')+_0x508b43['jsonp']+'='+_0x55a846),_0x508b43['converters']['script\x20json']=function(){
return _0x66608b||_0x86a106['error'](_0x55a846+'\x20was\x20not\x20called'),_0x66608b[0x0];

},_0x508b43['dataTypes'][0x0]='json',_0x2c3259=_0x4ba0cd[_0x55a846],_0x4ba0cd[_0x55a846]=function(){
_0x66608b=arguments;

},_0x5bfcc5['always'](function(){
void 0x0===_0x2c3259?_0x86a106(_0x4ba0cd)['removeProp'](_0x55a846):_0x4ba0cd[_0x55a846]=_0x2c3259;
_0x508b43[_0x55a846]&&(_0x508b43['jsonpCallback']=_0x1accc1['jsonpCallback'],_0x3e568a['push'](_0x55a846));
_0x66608b&&_0x86a106['isFunction'](_0x2c3259)&&_0x2c3259(_0x66608b[0x0]);
_0x66608b=_0x2c3259=void 0x0;

}),'script';

});
var _0x44a684=_0x26c785,_0x3c02cb,_0xa2485b=_0x33fe1b['implementation']['createHTMLDocument']('')['body'];
_0x3c02cb=(_0xa2485b['innerHTML']='<form></form><form></form>',0x2===_0xa2485b['childNodes']['length']);
_0x44a684['createHTMLDocument']=_0x3c02cb;
_0x86a106['parseHTML']=function(_0x2db9b6,_0x49a5fd,_0x2cabbe){
if('string'!=typeof _0x2db9b6)return[];
'boolean'==typeof _0x49a5fd&&(_0x2cabbe=_0x49a5fd,_0x49a5fd=!0x1);
var _0x2a17b2,_0x579032,_0x3f4062;
return _0x49a5fd||(_0x26c785['createHTMLDocument']?(_0x49a5fd=_0x33fe1b['implementation']['createHTMLDocument'](''),_0x2a17b2=_0x49a5fd['createElement']('base'),_0x2a17b2['href']=_0x33fe1b['location']['href'],_0x49a5fd['head']['appendChild'](_0x2a17b2)):_0x49a5fd=_0x33fe1b),_0x579032=_0x530886['exec'](_0x2db9b6),_0x3f4062=!_0x2cabbe&&[],_0x579032?[_0x49a5fd['createElement'](_0x579032[0x1])]:(_0x579032=_0x5e220e([_0x2db9b6],_0x49a5fd,_0x3f4062),_0x3f4062&&_0x3f4062['length']&&_0x86a106(_0x3f4062)['remove'](),_0x86a106['merge']([],_0x579032['childNodes']));

};
_0x86a106['fn']['load']=function(_0x1bdab4,_0x219d06,_0x5ef502){
var _0x4fb84e,_0x2eae6b,_0x11648c,_0x1eb1df=this,_0x166863=_0x1bdab4['indexOf']('\x20');
return-0x1<_0x166863&&(_0x4fb84e=_0x419ed2(_0x1bdab4['slice'](_0x166863)),_0x1bdab4=_0x1bdab4['slice'](0x0,_0x166863)),_0x86a106['isFunction'](_0x219d06)?(_0x5ef502=_0x219d06,_0x219d06=void 0x0):_0x219d06&&'object'==typeof _0x219d06&&(_0x2eae6b='POST'),0x0<_0x1eb1df['length']&&_0x86a106['ajax']({
'url':_0x1bdab4,'type':_0x2eae6b||'GET','dataType':'html','data':_0x219d06
})['done'](function(_0x4a3b0f){
_0x11648c=arguments;
_0x1eb1df['html'](_0x4fb84e?_0x86a106('<div>')['append'](_0x86a106['parseHTML'](_0x4a3b0f))['find'](_0x4fb84e):_0x4a3b0f);

})['always'](_0x5ef502&&function(_0x4e0b2b,_0x3169bc){
_0x1eb1df['each'](function(){
_0x5ef502['apply'](this,_0x11648c||[_0x4e0b2b['responseText'],_0x3169bc,_0x4e0b2b]);

});

}),this;

};
_0x86a106['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x19d512,_0x11ef08){
_0x86a106['fn'][_0x11ef08]=function(_0x22125c){
return this['on'](_0x11ef08,_0x22125c);

};

});
_0x86a106['expr']['pseudos']['animated']=function(_0x521c6b){
return _0x86a106['grep'](_0x86a106['timers'],function(_0x2e1846){
return _0x521c6b===_0x2e1846['elem'];

})['length'];

};
_0x86a106['offset']={
'setOffset':function(_0x5e6172,_0x1e0724,_0x575cac){
var _0x2a2bcb,_0x5c6635,_0x183767,_0x790505,_0xb4e1de,_0xab2a72,_0x11dc35=_0x86a106['css'](_0x5e6172,'position'),_0x555932=_0x86a106(_0x5e6172),_0x153a67={

};
'static'===_0x11dc35&&(_0x5e6172['style']['position']='relative');
_0xb4e1de=_0x555932['offset']();
_0x183767=_0x86a106['css'](_0x5e6172,'top');
_0xab2a72=_0x86a106['css'](_0x5e6172,'left');
('absolute'===_0x11dc35||'fixed'===_0x11dc35)&&-0x1<(_0x183767+_0xab2a72)['indexOf']('auto')?(_0x2a2bcb=_0x555932['position'](),_0x790505=_0x2a2bcb['top'],_0x5c6635=_0x2a2bcb['left']):(_0x790505=parseFloat(_0x183767)||0x0,_0x5c6635=parseFloat(_0xab2a72)||0x0);
_0x86a106['isFunction'](_0x1e0724)&&(_0x1e0724=_0x1e0724['call'](_0x5e6172,_0x575cac,_0x86a106['extend']({

},_0xb4e1de)));
null!=_0x1e0724['top']&&(_0x153a67['top']=_0x1e0724['top']-_0xb4e1de['top']+_0x790505);
null!=_0x1e0724['left']&&(_0x153a67['left']=_0x1e0724['left']-_0xb4e1de['left']+_0x5c6635);
'using'in _0x1e0724?_0x1e0724['using']['call'](_0x5e6172,_0x153a67):_0x555932['css'](_0x153a67);

}
};
_0x86a106['fn']['extend']({
'offset':function(_0x3482d0){
if(arguments['length'])return void 0x0===_0x3482d0?this:this['each'](function(_0x1572c3){
_0x86a106['offset']['setOffset'](this,_0x3482d0,_0x1572c3);

});
var _0x3ffcf3,_0x399876,_0x172c00,_0x38c730,_0x1b6534=this[0x0];
if(_0x1b6534)return _0x1b6534['getClientRects']()['length']?(_0x172c00=_0x1b6534['getBoundingClientRect'](),_0x3ffcf3=_0x1b6534['ownerDocument'],_0x399876=_0x3ffcf3['documentElement'],_0x38c730=_0x3ffcf3['defaultView'],{
'top':_0x172c00['top']+_0x38c730['pageYOffset']-_0x399876['clientTop'],'left':_0x172c00['left']+_0x38c730['pageXOffset']-_0x399876['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x28334e,_0x48770e,_0x2998eb=this[0x0],_0x1f5af0={
'top':0x0,'left':0x0
};
return'fixed'===_0x86a106['css'](_0x2998eb,'position')?_0x48770e=_0x2998eb['getBoundingClientRect']():(_0x28334e=this['offsetParent'](),_0x48770e=this['offset'](),_0xca6de9(_0x28334e[0x0],'html')||(_0x1f5af0=_0x28334e['offset']()),_0x1f5af0={
'top':_0x1f5af0['top']+_0x86a106['css'](_0x28334e[0x0],'borderTopWidth',!0x0),'left':_0x1f5af0['left']+_0x86a106['css'](_0x28334e[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x48770e['top']-_0x1f5af0['top']-_0x86a106['css'](_0x2998eb,'marginTop',!0x0),'left':_0x48770e['left']-_0x1f5af0['left']-_0x86a106['css'](_0x2998eb,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x5d72f2=this['offsetParent'];
_0x5d72f2&&'static'===_0x86a106['css'](_0x5d72f2,'position');
)_0x5d72f2=_0x5d72f2['offsetParent'];
return _0x5d72f2||_0x5b3b11;

});

}
});
_0x86a106['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x4f08e3,_0x4e135f){
var _0x50a54e='pageYOffset'===_0x4e135f;
_0x86a106['fn'][_0x4f08e3]=function(_0x44c90e){
return _0x229889(this,function(_0x4f5668,_0x14e5fc,_0x3ee9a6){
var _0x61c392;
return _0x86a106['isWindow'](_0x4f5668)?_0x61c392=_0x4f5668:0x9===_0x4f5668['nodeType']&&(_0x61c392=_0x4f5668['defaultView']),void 0x0===_0x3ee9a6?_0x61c392?_0x61c392[_0x4e135f]:_0x4f5668[_0x14e5fc]:void(_0x61c392?_0x61c392['scrollTo'](_0x50a54e?_0x61c392['pageXOffset']:_0x3ee9a6,_0x50a54e?_0x3ee9a6:_0x61c392['pageYOffset']):_0x4f5668[_0x14e5fc]=_0x3ee9a6);

},_0x4f08e3,_0x44c90e,arguments['length']);

};

});
_0x86a106['each'](['top','left'],function(_0x5c039c,_0x19b542){
_0x86a106['cssHooks'][_0x19b542]=_0x308b6d(_0x26c785['pixelPosition'],function(_0x2b047a,_0x29d91d){
if(_0x29d91d)return _0x29d91d=_0x2a4d98(_0x2b047a,_0x19b542),_0xc65c56['test'](_0x29d91d)?_0x86a106(_0x2b047a)['position']()[_0x19b542]+'px':_0x29d91d;

});

});
_0x86a106['each']({
'Height':'height','Width':'width'
},function(_0x382f11,_0x52e739){
_0x86a106['each']({
'padding':'inner'+_0x382f11,'content':_0x52e739,'':'outer'+_0x382f11
},function(_0x4d15ef,_0x42b828){
_0x86a106['fn'][_0x42b828]=function(_0x2a4ca1,_0x2ee0d7){
var _0x3f1742=arguments['length']&&(_0x4d15ef||'boolean'!=typeof _0x2a4ca1),_0x2324f3=_0x4d15ef||(!0x0===_0x2a4ca1||!0x0===_0x2ee0d7?'margin':'border');
return _0x229889(this,function(_0x304bbd,_0x2ac3e4,_0x8f48b0){
var _0x5d54b7;
return _0x86a106['isWindow'](_0x304bbd)?0x0===_0x42b828['indexOf']('outer')?_0x304bbd['inner'+_0x382f11]:_0x304bbd['document']['documentElement']['client'+_0x382f11]:0x9===_0x304bbd['nodeType']?(_0x5d54b7=_0x304bbd['documentElement'],Math['max'](_0x304bbd['body']['scroll'+_0x382f11],_0x5d54b7['scroll'+_0x382f11],_0x304bbd['body']['offset'+_0x382f11],_0x5d54b7['offset'+_0x382f11],_0x5d54b7['client'+_0x382f11])):void 0x0===_0x8f48b0?_0x86a106['css'](_0x304bbd,_0x2ac3e4,_0x2324f3):_0x86a106['style'](_0x304bbd,_0x2ac3e4,_0x8f48b0,_0x2324f3);

},_0x52e739,_0x3f1742?_0x2a4ca1:void 0x0,_0x3f1742);

};

});

});
_0x86a106['fn']['extend']({
'bind':function(_0x26e94e,_0x193d8f,_0x23699e){
return this['on'](_0x26e94e,null,_0x193d8f,_0x23699e);

},'unbind':function(_0x4a5a45,_0x589d87){
return this['off'](_0x4a5a45,null,_0x589d87);

},'delegate':function(_0x8642da,_0x160805,_0x4ad2f6,_0x3cb954){
return this['on'](_0x160805,_0x8642da,_0x4ad2f6,_0x3cb954);

},'undelegate':function(_0x2af4e8,_0x5a00d2,_0x278fb9){
return 0x1===arguments['length']?this['off'](_0x2af4e8,'**'):this['off'](_0x5a00d2,_0x2af4e8||'**',_0x278fb9);

}
});
_0x86a106['holdReady']=function(_0x7e2200){
_0x7e2200?_0x86a106['readyWait']++:_0x86a106['ready'](!0x0);

};
_0x86a106['isArray']=Array['isArray'];
_0x86a106['parseJSON']=JSON['parse'];
_0x86a106['nodeName']=_0xca6de9;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x86a106;

});
var _0x44d013=_0x4ba0cd['jQuery'],_0x2f554c=_0x4ba0cd['$'];
return _0x86a106['noConflict']=function(_0x23ccdd){
return _0x4ba0cd['$']===_0x86a106&&(_0x4ba0cd['$']=_0x2f554c),_0x23ccdd&&_0x4ba0cd['jQuery']===_0x86a106&&(_0x4ba0cd['jQuery']=_0x44d013),_0x86a106;

},_0x11b68f||(_0x4ba0cd['jQuery']=_0x4ba0cd['$']=_0x86a106),_0x86a106;

});
function getInternetExplorerVersion(){
var _0x49ebfc=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x49ebfc=parseFloat(RegExp['$1']));
return _0x49ebfc;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x676a43){
for(var _0x249f6b=window['location']['search']['substring'](0x1)['split']('&'),_0x3c6b38=0x0;
_0x3c6b38<_0x249f6b['length'];
_0x3c6b38++){
var _0x1db4ed=_0x249f6b[_0x3c6b38]['split']('=');
if(decodeURIComponent(_0x1db4ed[0x0])==_0x676a43)return decodeURIComponent(_0x1db4ed[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x416eee,_0x1cc46b){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x1cc46b||null;
this['settings']={

};
for(var _0x4e1169 in this['defaults'])this['settings'][_0x4e1169]=this['defaults'][_0x4e1169];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x416eee))for(var _0x8e58a4 in _0x416eee)this['settings'][_0x8e58a4]=_0x416eee[_0x8e58a4];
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
var _0x5df082=this,_0x30c38d=this['settings'],_0x19a4f2={

},_0x2d3086;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x19a4f2=jukebox['Manager']['features']);
if(!0x0===_0x19a4f2['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x11790e=function(_0x529ec6){
_0x5df082['__addToManager'](_0x529ec6);

};
this['context']['addEventListener']('canplaythrough',_0x11790e,!0x0);
window['setTimeout'](function(){
_0x5df082['context']['removeEventListener']('canplaythrough',_0x11790e,!0x0);
_0x11790e('timeout');

},_0x30c38d['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x2d3086 in this['HTML5API'])this[_0x2d3086]=this['HTML5API'][_0x2d3086];
0x1<_0x19a4f2['channels']?!0x0===_0x30c38d['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x30c38d['spritemap'][_0x30c38d['autoplay']]&&this['play'](_0x30c38d['autoplay']):0x1===_0x19a4f2['channels']&&void 0x0!==_0x30c38d['spritemap'][_0x30c38d['autoplay']]&&(this['backgroundMusic']=_0x30c38d['spritemap'][_0x30c38d['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x30c38d['autoplay']));
0x1==_0x19a4f2['channels']&&!0x0!==_0x30c38d['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x5df082['isPlaying']&&(_0x5df082['pause'](),_0x5df082['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x5df082['__wasAutoPaused']&&(_0x5df082['resume'](),delete _0x5df082['_wasAutoPaused']);

}));

}else if(!0x0===_0x19a4f2['flashaudio']){
for(_0x2d3086 in this['FLASHAPI'])this[_0x2d3086]=this['FLASHAPI'][_0x2d3086];
_0x19a4f2=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x30c38d['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x19a4f2);
!0x0===_0x30c38d['autoplay']?this['play'](0x0):_0x30c38d['spritemap'][_0x30c38d['autoplay']]&&this['play'](_0x30c38d['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x5be766){
var _0x4c64d0,_0x2fd481=this['settings']['flashMediaElement'],_0x292279,_0x3abfb6={
'flashvars':_0x5be766['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x4c64d0=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x4c64d0);
var _0x48a078=document['createElement']('object');
_0x48a078['id']='jukebox-flashstream-'+this['id'];
_0x48a078['setAttribute']('type','application/x-shockwave-flash');
_0x48a078['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x48a078['setAttribute']('width','0');
_0x48a078['setAttribute']('height','0');
_0x3abfb6['movie']=_0x2fd481+'?x='+(Date['now']?Date['now']():+new Date());
_0x3abfb6['flashvars']=_0x5be766['join']('&amp;
');
for(_0x292279 in _0x3abfb6)_0x5be766=document['createElement']('param'),_0x5be766['setAttribute']('name',_0x292279),_0x5be766['setAttribute']('value',_0x3abfb6[_0x292279]),_0x48a078['appendChild'](_0x5be766);
_0x4c64d0['outerHTML']=_0x48a078['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x4c64d0=document['createElement']('embed');
_0x4c64d0['id']='jukebox-flashstream-'+this['id'];
_0x4c64d0['setAttribute']('type','application/x-shockwave-flash');
_0x4c64d0['setAttribute']('width','100');
_0x4c64d0['setAttribute']('height','100');
_0x3abfb6['play']=!0x1;
_0x3abfb6['loop']=!0x1;
_0x3abfb6['src']=_0x2fd481+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x292279 in _0x3abfb6)_0x4c64d0['setAttribute'](_0x292279,_0x3abfb6[_0x292279]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x4c64d0);
this['context']=_0x4c64d0;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x476173=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x476173,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x476173-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0xcf571c,_0x226466){
if(null!==this['isPlaying']&&!0x0!==_0x226466)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0xcf571c,this['id']);
else{
var _0x53077f=this['settings']['spritemap'],_0x5e6000;
if(void 0x0!==_0x53077f[_0xcf571c])_0x5e6000=_0x53077f[_0xcf571c]['start'];
else if('number'===typeof _0xcf571c){
_0x5e6000=_0xcf571c;
for(var _0x20156e in _0x53077f)if(_0x5e6000>=_0x53077f[_0x20156e]['start']&&_0x5e6000<=_0x53077f[_0x20156e]['end']){
_0xcf571c=_0x20156e;
break;

}
}void 0x0!==_0x5e6000&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x53077f[_0xcf571c])&&(this['isPlaying']=this['settings']['spritemap'][_0xcf571c],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x5e6000));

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

},'resume':function(_0x5e6e76){
_0x5e6e76='number'===typeof _0x5e6e76?_0x5e6e76:this['__lastPosition'];
if(null!==_0x5e6e76)return this['play'](_0x5e6e76),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0xa48f39){
this['context']['volume']=_0xa48f39;
return 0.0001>Math['abs'](this['context']['volume']-_0xa48f39)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x47732c){
try{
return this['context']['currentTime']=_0x47732c,!0x0;

}catch(_0x55874f){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x22e644){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x22e644),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0xc04d98){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0xc04d98):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x3724ad){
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
for(var _0x5480fe in this['defaults'])this['settings'][_0x5480fe]=this['defaults'][_0x5480fe];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x3724ad))for(var _0x1daf99 in _0x3724ad)this['settings'][_0x1daf99]=_0x3724ad[_0x1daf99];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x262cae=window['Audio']&&new Audio();
if(_0x262cae&&_0x262cae['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x483c0d=[{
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
}],_0xfe1fd2,_0x3b6b7b,_0x40cbc1=0x0,_0x338792=_0x483c0d['length'];
_0x40cbc1<_0x338792;
_0x40cbc1++)if(_0x3b6b7b=_0x483c0d[_0x40cbc1]['e'],_0x483c0d[_0x40cbc1]['m']['length']&&'object'===typeof _0x483c0d[_0x40cbc1]['m'])for(var _0xc1abf3=0x0,_0x4b54ff=_0x483c0d[_0x40cbc1]['m']['length'];
_0xc1abf3<_0x4b54ff;
_0xc1abf3++)if(_0xfe1fd2=_0x483c0d[_0x40cbc1]['m'][_0xc1abf3],''!==_0x262cae['canPlayType'](_0xfe1fd2)){
this['codecs'][_0x3b6b7b]=_0xfe1fd2;
break;

}else this['codecs'][_0x3b6b7b]||(this['codecs'][_0x3b6b7b]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x262cae['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x262cae['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x562422){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x16999b){
return this['__players']&&void 0x0!==this['__players'][_0x16999b]?this['__players'][_0x16999b]:null;

},'__getClone':function(_0x5381af,_0x21bc7a){
for(var _0x2ddb9d in this['__clones']){
var _0x1c0162=this['__clones'][_0x2ddb9d];
if(null===_0x1c0162['isPlaying']&&_0x1c0162['origin']===_0x5381af)return _0x1c0162;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x21bc7a)){
_0x2ddb9d={

};
for(var _0x56b411 in _0x21bc7a)_0x2ddb9d[_0x56b411]=_0x21bc7a[_0x56b411];
_0x2ddb9d['autoplay']=!0x1;
_0x56b411=new jukebox['Player'](_0x2ddb9d,_0x5381af);
_0x56b411['isClone']=!0x0;
_0x56b411['wasReady']=!0x1;
return this['__clones'][_0x56b411['id']]=_0x56b411;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x31f09d=this['__queue'][0x0],_0x4bac09=this['__getPlayerById'](_0x31f09d['origin']);
if(null!==_0x4bac09){
var _0x2c7f19=this['__getClone'](_0x31f09d['origin'],_0x4bac09['settings']);
null!==_0x2c7f19&&(!0x0===this['features']['volume']&&(_0x4bac09=this['__players'][_0x31f09d['origin']])&&_0x2c7f19['setVolume'](_0x4bac09['getVolume']()),this['add'](_0x2c7f19),_0x2c7f19['play'](_0x31f09d['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x2c7f19 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x31f09d=this['__queue'][0x0],_0x4bac09=this['__getPlayerById'](_0x31f09d['origin']),null!==_0x4bac09&&_0x4bac09['play'](_0x31f09d['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x31f09d=this['__players'][_0x2c7f19],_0x4bac09=_0x31f09d['getCurrentTime']()||0x0,_0x31f09d['isPlaying']&&!0x1===_0x31f09d['wasReady']?_0x31f09d['wasReady']=_0x31f09d['setCurrentTime'](_0x31f09d['isPlaying']['start']):_0x31f09d['isPlaying']&&!0x0===_0x31f09d['wasReady']?_0x4bac09>_0x31f09d['isPlaying']['end']&&(!0x0===_0x31f09d['isPlaying']['loop']?_0x31f09d['play'](_0x31f09d['isPlaying']['start'],!0x0):_0x31f09d['stop']()):_0x31f09d['isClone']&&null===_0x31f09d['isPlaying']?this['remove'](_0x31f09d):void 0x0!==_0x31f09d['backgroundMusic']&&null===_0x31f09d['isPlaying']&&_0x4bac09>_0x31f09d['backgroundMusic']['end']&&_0x31f09d['backgroundHackForiOS']();

},'getPlayableResource':function(_0x1e7f14){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x1e7f14)&&(_0x1e7f14=[_0x1e7f14]);
for(var _0x11837d=0x0,_0xc0ea9e=_0x1e7f14['length'];
_0x11837d<_0xc0ea9e;
_0x11837d++){
var _0x1c29a0=_0x1e7f14[_0x11837d],_0x48f40a=_0x1c29a0['match'](/\.([^\.]*)$/)[0x1];
if(_0x48f40a&&this['codecs'][_0x48f40a])return _0x1c29a0;

}return null;

},'add':function(_0x2e2d2b){
return _0x2e2d2b instanceof jukebox['Player']&&void 0x0===this['__players'][_0x2e2d2b['id']]?(this['__playersLength']++,this['__players'][_0x2e2d2b['id']]=_0x2e2d2b,!0x0):!0x1;

},'remove':function(_0xe5750c){
return _0xe5750c instanceof jukebox['Player']&&void 0x0!==this['__players'][_0xe5750c['id']]?(this['__playersLength']--,delete this['__players'][_0xe5750c['id']],!0x0):!0x1;

},'addToQueue':function(_0x34ffc7,_0x3a99d5){
return('string'===typeof _0x34ffc7||'number'===typeof _0x34ffc7)&&void 0x0!==this['__players'][_0x3a99d5]?(this['__queue']['push']({
'pointer':_0x34ffc7,'origin':_0x3a99d5
}),!0x0):!0x1;

}
};
(function(){
var _0xbeb6f5=function(){
this['init']();

};
_0xbeb6f5['prototype']={
'init':function(){
var _0x2aee73=this||_0x3436dc;
_0x2aee73['_counter']=0x3e8;
_0x2aee73['_html5AudioPool']=[];
_0x2aee73['html5PoolSize']=0xa;
_0x2aee73['_codecs']={

};
_0x2aee73['_howls']=[];
_0x2aee73['_muted']=!0x1;
_0x2aee73['_volume']=0x1;
_0x2aee73['_canPlayEvent']='canplaythrough';
_0x2aee73['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x2aee73['masterGain']=null;
_0x2aee73['noAudio']=!0x1;
_0x2aee73['usingWebAudio']=!0x0;
_0x2aee73['autoSuspend']=!0x1;
_0x2aee73['ctx']=null;
_0x2aee73['autoUnlock']=!0x0;
_0x2aee73['_setup']();
return _0x2aee73;

},'volume':function(_0x2d85e5){
var _0x19fedb=this||_0x3436dc;
_0x2d85e5=parseFloat(_0x2d85e5);
_0x19fedb['ctx']||_0x2ac22a();
if('undefined'!==typeof _0x2d85e5&&0x0<=_0x2d85e5&&0x1>=_0x2d85e5){
_0x19fedb['_volume']=_0x2d85e5;
if(_0x19fedb['_muted'])return _0x19fedb;
_0x19fedb['usingWebAudio']&&_0x19fedb['masterGain']['gain']['setValueAtTime'](_0x2d85e5,_0x3436dc['ctx']['currentTime']);
for(var _0x1e9941=0x0;
_0x1e9941<_0x19fedb['_howls']['length'];
_0x1e9941++)if(!_0x19fedb['_howls'][_0x1e9941]['_webAudio'])for(var _0x52afdc=_0x19fedb['_howls'][_0x1e9941]['_getSoundIds'](),_0x53ddc2=0x0;
_0x53ddc2<_0x52afdc['length'];
_0x53ddc2++){
var _0x87d451=_0x19fedb['_howls'][_0x1e9941]['_soundById'](_0x52afdc[_0x53ddc2]);
_0x87d451&&_0x87d451['_node']&&(_0x87d451['_node']['volume']=_0x87d451['_volume']*_0x2d85e5);

}return _0x19fedb;

}return _0x19fedb['_volume'];

},'mute':function(_0x5101a9){
var _0x3ea146=this||_0x3436dc;
_0x3ea146['ctx']||_0x2ac22a();
_0x3ea146['_muted']=_0x5101a9;
_0x3ea146['usingWebAudio']&&_0x3ea146['masterGain']['gain']['setValueAtTime'](_0x5101a9?0x0:_0x3ea146['_volume'],_0x3436dc['ctx']['currentTime']);
for(var _0x4e414e=0x0;
_0x4e414e<_0x3ea146['_howls']['length'];
_0x4e414e++)if(!_0x3ea146['_howls'][_0x4e414e]['_webAudio'])for(var _0x8b064e=_0x3ea146['_howls'][_0x4e414e]['_getSoundIds'](),_0x38fc4c=0x0;
_0x38fc4c<_0x8b064e['length'];
_0x38fc4c++){
var _0x24214c=_0x3ea146['_howls'][_0x4e414e]['_soundById'](_0x8b064e[_0x38fc4c]);
_0x24214c&&_0x24214c['_node']&&(_0x24214c['_node']['muted']=_0x5101a9?!0x0:_0x24214c['_muted']);

}return _0x3ea146;

},'stop':function(){
for(var _0xd30399=this||_0x3436dc,_0x2acf81=0x0;
_0x2acf81<_0xd30399['_howls']['length'];
_0x2acf81++)_0xd30399['_howls'][_0x2acf81]['stop']();
return _0xd30399;

},'unload':function(){
for(var _0x2589cb=this||_0x3436dc,_0x40301b=_0x2589cb['_howls']['length']-0x1;
0x0<=_0x40301b;
_0x40301b--)_0x2589cb['_howls'][_0x40301b]['unload']();
_0x2589cb['usingWebAudio']&&_0x2589cb['ctx']&&'undefined'!==typeof _0x2589cb['ctx']['close']&&(_0x2589cb['ctx']['close'](),_0x2589cb['ctx']=null,_0x2ac22a());
return _0x2589cb;

},'codecs':function(_0x4ad820){
return(this||_0x3436dc)['_codecs'][_0x4ad820['replace'](/^x-/,'')];

},'_setup':function(){
var _0x110e7f=this||_0x3436dc;
_0x110e7f['state']=_0x110e7f['ctx']?_0x110e7f['ctx']['state']||'suspended':'suspended';
_0x110e7f['_autoSuspend']();
if(!_0x110e7f['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x45ceeb=new Audio();
'undefined'===typeof _0x45ceeb['oncanplaythrough']&&(_0x110e7f['_canPlayEvent']='canplay');

}catch(_0xad26a3){
_0x110e7f['noAudio']=!0x0;

}else _0x110e7f['noAudio']=!0x0;
try{
_0x45ceeb=new Audio(),_0x45ceeb['muted']&&(_0x110e7f['noAudio']=!0x0);

}catch(_0x4bbc0c){

}_0x110e7f['noAudio']||_0x110e7f['_setupCodecs']();
return _0x110e7f;

},'_setupCodecs':function(){
var _0x3c7fb8=this||_0x3436dc,_0x49cbb8=null;
try{
_0x49cbb8='undefined'!==typeof Audio?new Audio():null;

}catch(_0x3393cd){
return _0x3c7fb8;

}if(!_0x49cbb8||'function'!==typeof _0x49cbb8['canPlayType'])return _0x3c7fb8;
var _0x2d73e9=_0x49cbb8['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x14b6d4=_0x3c7fb8['_navigator']&&_0x3c7fb8['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x14b6d4=_0x14b6d4&&0x21>parseInt(_0x14b6d4[0x0]['split']('/')[0x1],0xa);
_0x3c7fb8['_codecs']={
'mp3':!(_0x14b6d4||!_0x2d73e9&&!_0x49cbb8['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x2d73e9,'opus':!!_0x49cbb8['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x49cbb8['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x49cbb8['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x49cbb8['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x49cbb8['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x49cbb8['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x49cbb8['canPlayType']('audio/x-m4a;
')||_0x49cbb8['canPlayType']('audio/m4a;
')||_0x49cbb8['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x49cbb8['canPlayType']('audio/x-m4b;
')||_0x49cbb8['canPlayType']('audio/m4b;
')||_0x49cbb8['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x49cbb8['canPlayType']('audio/x-mp4;
')||_0x49cbb8['canPlayType']('audio/mp4;
')||_0x49cbb8['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x49cbb8['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x49cbb8['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x49cbb8['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x49cbb8['canPlayType']('audio/x-flac;
')||_0x49cbb8['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x3c7fb8;

},'_unlockAudio':function(){
var _0x3f9b92=this||_0x3436dc;
if(!_0x3f9b92['_audioUnlocked']&&_0x3f9b92['ctx']){
_0x3f9b92['_audioUnlocked']=!0x1;
_0x3f9b92['autoUnlock']=!0x1;
!_0x3f9b92['_mobileUnloaded']&&0xac44!==_0x3f9b92['ctx']['sampleRate']&&(_0x3f9b92['_mobileUnloaded']=!0x0,_0x3f9b92['unload']());
_0x3f9b92['_scratchBuffer']=_0x3f9b92['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x1830e3=function(){
for(;
_0x3f9b92['_html5AudioPool']['length']<_0x3f9b92['html5PoolSize'];
)try{
var _0x3a443b=new Audio();
_0x3a443b['_unlocked']=!0x0;
_0x3f9b92['_releaseHtml5Audio'](_0x3a443b);

}catch(_0x8082c3){
_0x3f9b92['noAudio']=!0x0;
break;

}for(_0x3a443b=0x0;
_0x3a443b<_0x3f9b92['_howls']['length'];
_0x3a443b++)if(!_0x3f9b92['_howls'][_0x3a443b]['_webAudio'])for(var _0x4020fd=_0x3f9b92['_howls'][_0x3a443b]['_getSoundIds'](),_0x9cb942=0x0;
_0x9cb942<_0x4020fd['length'];
_0x9cb942++){
var _0x331139=_0x3f9b92['_howls'][_0x3a443b]['_soundById'](_0x4020fd[_0x9cb942]);
_0x331139&&_0x331139['_node']&&!_0x331139['_node']['_unlocked']&&(_0x331139['_node']['_unlocked']=!0x0,_0x331139['_node']['load']());

}_0x3f9b92['_autoResume']();
var _0x4a3c5b=_0x3f9b92['ctx']['createBufferSource']();
_0x4a3c5b['buffer']=_0x3f9b92['_scratchBuffer'];
_0x4a3c5b['connect'](_0x3f9b92['ctx']['destination']);
'undefined'===typeof _0x4a3c5b['start']?_0x4a3c5b['noteOn'](0x0):_0x4a3c5b['start'](0x0);
'function'===typeof _0x3f9b92['ctx']['resume']&&_0x3f9b92['ctx']['resume']();
_0x4a3c5b['onended']=function(){
_0x4a3c5b['disconnect'](0x0);
_0x3f9b92['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x1830e3,!0x0);
document['removeEventListener']('touchend',_0x1830e3,!0x0);
document['removeEventListener']('click',_0x1830e3,!0x0);
for(var _0x2c90d3=0x0;
_0x2c90d3<_0x3f9b92['_howls']['length'];
_0x2c90d3++)_0x3f9b92['_howls'][_0x2c90d3]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x1830e3,!0x0);
document['addEventListener']('touchend',_0x1830e3,!0x0);
document['addEventListener']('click',_0x1830e3,!0x0);
return _0x3f9b92;

}
},'_obtainHtml5Audio':function(){
var _0x348e17=this||_0x3436dc;
if(_0x348e17['_html5AudioPool']['length'])return _0x348e17['_html5AudioPool']['pop']();
(_0x348e17=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x348e17 instanceof Promise||'function'===typeof _0x348e17['then'])&&_0x348e17['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x484a1a){
var _0x302129=this||_0x3436dc;
_0x484a1a['_unlocked']&&_0x302129['_html5AudioPool']['push'](_0x484a1a);
return _0x302129;

},'_autoSuspend':function(){
var _0x3e8ca1=this;
if(_0x3e8ca1['autoSuspend']&&_0x3e8ca1['ctx']&&'undefined'!==typeof _0x3e8ca1['ctx']['suspend']&&_0x3436dc['usingWebAudio']){
for(var _0xefa5d5=0x0;
_0xefa5d5<_0x3e8ca1['_howls']['length'];
_0xefa5d5++)if(_0x3e8ca1['_howls'][_0xefa5d5]['_webAudio'])for(var _0xce7bd4=0x0;
_0xce7bd4<_0x3e8ca1['_howls'][_0xefa5d5]['_sounds']['length'];
_0xce7bd4++)if(!_0x3e8ca1['_howls'][_0xefa5d5]['_sounds'][_0xce7bd4]['_paused'])return _0x3e8ca1;
_0x3e8ca1['_suspendTimer']&&clearTimeout(_0x3e8ca1['_suspendTimer']);
_0x3e8ca1['_suspendTimer']=setTimeout(function(){
if(_0x3e8ca1['autoSuspend']){
_0x3e8ca1['_suspendTimer']=null;
_0x3e8ca1['state']='suspending';
var _0x2d9359=function(){
_0x3e8ca1['state']='suspended';
_0x3e8ca1['_resumeAfterSuspend']&&(delete _0x3e8ca1['_resumeAfterSuspend'],_0x3e8ca1['_autoResume']());

};
_0x3e8ca1['ctx']['suspend']()['then'](_0x2d9359,_0x2d9359);

}
},0x7530);
return _0x3e8ca1;

}
},'_autoResume':function(){
var _0x93fd41=this;
if(_0x93fd41['ctx']&&'undefined'!==typeof _0x93fd41['ctx']['resume']&&_0x3436dc['usingWebAudio'])return'running'===_0x93fd41['state']&&'interrupted'!==_0x93fd41['ctx']['state']&&_0x93fd41['_suspendTimer']?(clearTimeout(_0x93fd41['_suspendTimer']),_0x93fd41['_suspendTimer']=null):'suspended'===_0x93fd41['state']||'running'===_0x93fd41['state']&&'interrupted'===_0x93fd41['ctx']['state']?(_0x93fd41['ctx']['resume']()['then'](function(){
_0x93fd41['state']='running';
for(var _0x3ebbcf=0x0;
_0x3ebbcf<_0x93fd41['_howls']['length'];
_0x3ebbcf++)_0x93fd41['_howls'][_0x3ebbcf]['_emit']('resume');

}),_0x93fd41['_suspendTimer']&&(clearTimeout(_0x93fd41['_suspendTimer']),_0x93fd41['_suspendTimer']=null)):'suspending'===_0x93fd41['state']&&(_0x93fd41['_resumeAfterSuspend']=!0x0),_0x93fd41;

}
};
var _0x3436dc=new _0xbeb6f5(),_0x39dfe4=function(_0x7d5ea9){
!_0x7d5ea9['src']||0x0===_0x7d5ea9['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x7d5ea9);

};
_0x39dfe4['prototype']={
'init':function(_0x12e712){
var _0x140706=this;
_0x3436dc['ctx']||_0x2ac22a();
_0x140706['_autoplay']=_0x12e712['autoplay']||!0x1;
_0x140706['_format']='string'!==typeof _0x12e712['format']?_0x12e712['format']:[_0x12e712['format']];
_0x140706['_html5']=_0x12e712['html5']||!0x1;
_0x140706['_muted']=_0x12e712['mute']||!0x1;
_0x140706['_loop']=_0x12e712['loop']||!0x1;
_0x140706['_pool']=_0x12e712['pool']||0x5;
_0x140706['_preload']='boolean'===typeof _0x12e712['preload']||'metadata'===_0x12e712['preload']?_0x12e712['preload']:!0x0;
_0x140706['_rate']=_0x12e712['rate']||0x1;
_0x140706['_sprite']=_0x12e712['sprite']||{

};
_0x140706['_src']='string'!==typeof _0x12e712['src']?_0x12e712['src']:[_0x12e712['src']];
_0x140706['_volume']=void 0x0!==_0x12e712['volume']?_0x12e712['volume']:0x1;
_0x140706['_xhr']={
'method':_0x12e712['xhr']&&_0x12e712['xhr']['method']?_0x12e712['xhr']['method']:'GET','headers':_0x12e712['xhr']&&_0x12e712['xhr']['headers']?_0x12e712['xhr']['headers']:null,'withCredentials':_0x12e712['xhr']&&_0x12e712['xhr']['withCredentials']?_0x12e712['xhr']['withCredentials']:!0x1
};
_0x140706['_duration']=0x0;
_0x140706['_state']='unloaded';
_0x140706['_sounds']=[];
_0x140706['_endTimers']={

};
_0x140706['_queue']=[];
_0x140706['_playLock']=!0x1;
_0x140706['_onend']=_0x12e712['onend']?[{
'fn':_0x12e712['onend']
}]:[];
_0x140706['_onfade']=_0x12e712['onfade']?[{
'fn':_0x12e712['onfade']
}]:[];
_0x140706['_onload']=_0x12e712['onload']?[{
'fn':_0x12e712['onload']
}]:[];
_0x140706['_onloaderror']=_0x12e712['onloaderror']?[{
'fn':_0x12e712['onloaderror']
}]:[];
_0x140706['_onplayerror']=_0x12e712['onplayerror']?[{
'fn':_0x12e712['onplayerror']
}]:[];
_0x140706['_onpause']=_0x12e712['onpause']?[{
'fn':_0x12e712['onpause']
}]:[];
_0x140706['_onplay']=_0x12e712['onplay']?[{
'fn':_0x12e712['onplay']
}]:[];
_0x140706['_onstop']=_0x12e712['onstop']?[{
'fn':_0x12e712['onstop']
}]:[];
_0x140706['_onmute']=_0x12e712['onmute']?[{
'fn':_0x12e712['onmute']
}]:[];
_0x140706['_onvolume']=_0x12e712['onvolume']?[{
'fn':_0x12e712['onvolume']
}]:[];
_0x140706['_onrate']=_0x12e712['onrate']?[{
'fn':_0x12e712['onrate']
}]:[];
_0x140706['_onseek']=_0x12e712['onseek']?[{
'fn':_0x12e712['onseek']
}]:[];
_0x140706['_onunlock']=_0x12e712['onunlock']?[{
'fn':_0x12e712['onunlock']
}]:[];
_0x140706['_onresume']=[];
_0x140706['_webAudio']=_0x3436dc['usingWebAudio']&&!_0x140706['_html5'];
'undefined'!==typeof _0x3436dc['ctx']&&_0x3436dc['ctx']&&_0x3436dc['autoUnlock']&&_0x3436dc['_unlockAudio']();
_0x3436dc['_howls']['push'](_0x140706);
_0x140706['_autoplay']&&_0x140706['_queue']['push']({
'event':'play','action':function(){
_0x140706['play']();

}
});
_0x140706['_preload']&&'none'!==_0x140706['_preload']&&_0x140706['load']();
return _0x140706;

},'load':function(){
var _0x302ce6=null;
if(_0x3436dc['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x88c76d=0x0;
_0x88c76d<this['_src']['length'];
_0x88c76d++){
var _0x4e255f,_0x2952f0;
if(this['_format']&&this['_format'][_0x88c76d])_0x4e255f=this['_format'][_0x88c76d];
else{
_0x2952f0=this['_src'][_0x88c76d];
if('string'!==typeof _0x2952f0){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x4e255f=/^data:audio\/([^;
,]+);
/i['exec'](_0x2952f0))||(_0x4e255f=/\.([^.]+)$/['exec'](_0x2952f0['split']('?',0x1)[0x0]));
_0x4e255f&&(_0x4e255f=_0x4e255f[0x1]['toLowerCase']());

}_0x4e255f||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x4e255f&&_0x3436dc['codecs'](_0x4e255f)){
_0x302ce6=this['_src'][_0x88c76d];
break;

}
}if(_0x302ce6){
this['_src']=_0x302ce6;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x302ce6['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x5e6c67(this);
if(this['_webAudio']){
var _0xc3a92c=this,_0x11e76d=_0xc3a92c['_src'];
if(_0x4e0be0[_0x11e76d])_0xc3a92c['_duration']=_0x4e0be0[_0x11e76d]['duration'],_0x4ca154(_0xc3a92c);
else if(/^data:[^;
]+;
base64,/['test'](_0x11e76d)){
_0x302ce6=atob(_0x11e76d['split'](',')[0x1]);
_0x88c76d=new Uint8Array(_0x302ce6['length']);
for(_0x4e255f=0x0;
_0x4e255f<_0x302ce6['length'];
++_0x4e255f)_0x88c76d[_0x4e255f]=_0x302ce6['charCodeAt'](_0x4e255f);
_0x14da41(_0x88c76d['buffer'],_0xc3a92c);

}else{
var _0xc53760=new XMLHttpRequest();
_0xc53760['open'](_0xc3a92c['_xhr']['method'],_0x11e76d,!0x0);
_0xc53760['withCredentials']=_0xc3a92c['_xhr']['withCredentials'];
_0xc53760['responseType']='arraybuffer';
_0xc3a92c['_xhr']['headers']&&Object['keys'](_0xc3a92c['_xhr']['headers'])['forEach'](function(_0x38588a){
_0xc53760['setRequestHeader'](_0x38588a,_0xc3a92c['_xhr']['headers'][_0x38588a]);

});
_0xc53760['onload']=function(){
var _0xa6dd8e=(_0xc53760['status']+'')[0x0];
'0'!==_0xa6dd8e&&'2'!==_0xa6dd8e&&'3'!==_0xa6dd8e?_0xc3a92c['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0xc53760['status']+'.'):_0x14da41(_0xc53760['response'],_0xc3a92c);

};
_0xc53760['onerror']=function(){
_0xc3a92c['_webAudio']&&(_0xc3a92c['_html5']=!0x0,_0xc3a92c['_webAudio']=!0x1,_0xc3a92c['_sounds']=[],delete _0x4e0be0[_0x11e76d],_0xc3a92c['load']());

};
try{
_0xc53760['send']();

}catch(_0x58ccc8){
_0xc53760['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x15fa02,_0xe2fbee){
var _0x254fc2=this,_0x7763d0=null;
if('number'===typeof _0x15fa02)_0x7763d0=_0x15fa02,_0x15fa02=null;
else{
if('string'===typeof _0x15fa02&&'loaded'===_0x254fc2['_state']&&!_0x254fc2['_sprite'][_0x15fa02])return null;
if('undefined'===typeof _0x15fa02&&(_0x15fa02='__default',!_0x254fc2['_playLock'])){
for(var _0x4c7ad0=0x0,_0x50f7c5=0x0;
_0x50f7c5<_0x254fc2['_sounds']['length'];
_0x50f7c5++)_0x254fc2['_sounds'][_0x50f7c5]['_paused']&&!_0x254fc2['_sounds'][_0x50f7c5]['_ended']&&(_0x4c7ad0++,_0x7763d0=_0x254fc2['_sounds'][_0x50f7c5]['_id']);
0x1===_0x4c7ad0?_0x15fa02=null:_0x7763d0=null;

}
}var _0xa1b24=_0x7763d0?_0x254fc2['_soundById'](_0x7763d0):_0x254fc2['_inactiveSound']();
if(!_0xa1b24)return null;
_0x7763d0&&!_0x15fa02&&(_0x15fa02=_0xa1b24['_sprite']||'__default');
if('loaded'!==_0x254fc2['_state']){
_0xa1b24['_sprite']=_0x15fa02;
_0xa1b24['_ended']=!0x1;
var _0x518dad=_0xa1b24['_id'];
_0x254fc2['_queue']['push']({
'event':'play','action':function(){
_0x254fc2['play'](_0x518dad);

}
});
return _0x518dad;

}if(_0x7763d0&&!_0xa1b24['_paused'])return _0xe2fbee||_0x254fc2['_loadQueue']('play'),_0xa1b24['_id'];
_0x254fc2['_webAudio']&&_0x3436dc['_autoResume']();
var _0x5e771b=Math['max'](0x0,0x0<_0xa1b24['_seek']?_0xa1b24['_seek']:_0x254fc2['_sprite'][_0x15fa02][0x0]/0x3e8),_0x3eda2d=Math['max'](0x0,(_0x254fc2['_sprite'][_0x15fa02][0x0]+_0x254fc2['_sprite'][_0x15fa02][0x1])/0x3e8-_0x5e771b),_0x2e85d8=0x3e8*_0x3eda2d/Math['abs'](_0xa1b24['_rate']),_0x2666ec=_0x254fc2['_sprite'][_0x15fa02][0x0]/0x3e8,_0x4c6774=(_0x254fc2['_sprite'][_0x15fa02][0x0]+_0x254fc2['_sprite'][_0x15fa02][0x1])/0x3e8;
_0xa1b24['_sprite']=_0x15fa02;
_0xa1b24['_ended']=!0x1;
var _0x101768=function(){
_0xa1b24['_paused']=!0x1;
_0xa1b24['_seek']=_0x5e771b;
_0xa1b24['_start']=_0x2666ec;
_0xa1b24['_stop']=_0x4c6774;
_0xa1b24['_loop']=!(!_0xa1b24['_loop']&&!_0x254fc2['_sprite'][_0x15fa02][0x2]);

};
if(_0x5e771b>=_0x4c6774)_0x254fc2['_ended'](_0xa1b24);
else{
var _0x2c6b8c=_0xa1b24['_node'];
if(_0x254fc2['_webAudio'])_0x7763d0=function(){
_0x254fc2['_playLock']=!0x1;
_0x101768();
_0x254fc2['_refreshBuffer'](_0xa1b24);
_0x2c6b8c['gain']['setValueAtTime'](_0xa1b24['_muted']||_0x254fc2['_muted']?0x0:_0xa1b24['_volume'],_0x3436dc['ctx']['currentTime']);
_0xa1b24['_playStart']=_0x3436dc['ctx']['currentTime'];
'undefined'===typeof _0x2c6b8c['bufferSource']['start']?_0xa1b24['_loop']?_0x2c6b8c['bufferSource']['noteGrainOn'](0x0,_0x5e771b,0x15180):_0x2c6b8c['bufferSource']['noteGrainOn'](0x0,_0x5e771b,_0x3eda2d):_0xa1b24['_loop']?_0x2c6b8c['bufferSource']['start'](0x0,_0x5e771b,0x15180):_0x2c6b8c['bufferSource']['start'](0x0,_0x5e771b,_0x3eda2d);
Infinity!==_0x2e85d8&&(_0x254fc2['_endTimers'][_0xa1b24['_id']]=setTimeout(_0x254fc2['_ended']['bind'](_0x254fc2,_0xa1b24),_0x2e85d8));
_0xe2fbee||setTimeout(function(){
_0x254fc2['_emit']('play',_0xa1b24['_id']);
_0x254fc2['_loadQueue']();

},0x0);

},'running'===_0x3436dc['state']&&'interrupted'!==_0x3436dc['ctx']['state']?_0x7763d0():(_0x254fc2['_playLock']=!0x0,_0x254fc2['once']('resume',_0x7763d0),_0x254fc2['_clearTimer'](_0xa1b24['_id']));
else{
var _0x3348d0=function(){
_0x2c6b8c['currentTime']=_0x5e771b;
_0x2c6b8c['muted']=_0xa1b24['_muted']||_0x254fc2['_muted']||_0x3436dc['_muted']||_0x2c6b8c['muted'];
_0x2c6b8c['volume']=_0xa1b24['_volume']*_0x3436dc['volume']();
_0x2c6b8c['playbackRate']=_0xa1b24['_rate'];
try{
var _0xa8a413=_0x2c6b8c['play']();
_0xa8a413&&'undefined'!==typeof Promise&&(_0xa8a413 instanceof Promise||'function'===typeof _0xa8a413['then'])?(_0x254fc2['_playLock']=!0x0,_0x101768(),_0xa8a413['then'](function(){
_0x254fc2['_playLock']=!0x1;
_0x2c6b8c['_unlocked']=!0x0;
_0xe2fbee||(_0x254fc2['_emit']('play',_0xa1b24['_id']),_0x254fc2['_loadQueue']());

})['catch'](function(){
_0x254fc2['_playLock']=!0x1;
_0x254fc2['_emit']('playerror',_0xa1b24['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0xa1b24['_ended']=!0x0;
_0xa1b24['_paused']=!0x0;

})):_0xe2fbee||(_0x254fc2['_playLock']=!0x1,_0x101768(),_0x254fc2['_emit']('play',_0xa1b24['_id']),_0x254fc2['_loadQueue']());
_0x2c6b8c['playbackRate']=_0xa1b24['_rate'];
_0x2c6b8c['paused']?_0x254fc2['_emit']('playerror',_0xa1b24['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x15fa02||_0xa1b24['_loop']?_0x254fc2['_endTimers'][_0xa1b24['_id']]=setTimeout(_0x254fc2['_ended']['bind'](_0x254fc2,_0xa1b24),_0x2e85d8):(_0x254fc2['_endTimers'][_0xa1b24['_id']]=function(){
_0x254fc2['_ended'](_0xa1b24);
_0x2c6b8c['removeEventListener']('ended',_0x254fc2['_endTimers'][_0xa1b24['_id']],!0x1);

},_0x2c6b8c['addEventListener']('ended',_0x254fc2['_endTimers'][_0xa1b24['_id']],!0x1));

}catch(_0xe54d9c){
_0x254fc2['_emit']('playerror',_0xa1b24['_id'],_0xe54d9c);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x2c6b8c['src']&&(_0x2c6b8c['src']=_0x254fc2['_src'],_0x2c6b8c['load']());
_0x7763d0=window&&window['ejecta']||!_0x2c6b8c['readyState']&&_0x3436dc['_navigator']['isCocoonJS'];
if(0x3<=_0x2c6b8c['readyState']||_0x7763d0)_0x3348d0();
else{
_0x254fc2['_playLock']=!0x0;
var _0x7c08e1=function(){
_0x3348d0();
_0x2c6b8c['removeEventListener'](_0x3436dc['_canPlayEvent'],_0x7c08e1,!0x1);

};
_0x2c6b8c['addEventListener'](_0x3436dc['_canPlayEvent'],_0x7c08e1,!0x1);
_0x254fc2['_clearTimer'](_0xa1b24['_id']);

}
}return _0xa1b24['_id'];

}
},'pause':function(_0x56e178,_0x2eb8c1){
var _0x2b9d38=this;
if('loaded'!==_0x2b9d38['_state']||_0x2b9d38['_playLock'])return _0x2b9d38['_queue']['push']({
'event':'pause','action':function(){
_0x2b9d38['pause'](_0x56e178);

}
}),_0x2b9d38;
for(var _0x46e6c9=_0x2b9d38['_getSoundIds'](_0x56e178),_0x523807=0x0;
_0x523807<_0x46e6c9['length'];
_0x523807++){
_0x2b9d38['_clearTimer'](_0x46e6c9[_0x523807]);
var _0x3b1c98=_0x2b9d38['_soundById'](_0x46e6c9[_0x523807]);
if(_0x3b1c98&&!_0x3b1c98['_paused']&&(_0x3b1c98['_seek']=_0x2b9d38['seek'](_0x46e6c9[_0x523807]),_0x3b1c98['_rateSeek']=0x0,_0x3b1c98['_paused']=!0x0,_0x2b9d38['_stopFade'](_0x46e6c9[_0x523807]),_0x3b1c98['_node']))if(_0x2b9d38['_webAudio']){
if(!_0x3b1c98['_node']['bufferSource'])continue;
'undefined'===typeof _0x3b1c98['_node']['bufferSource']['stop']?_0x3b1c98['_node']['bufferSource']['noteOff'](0x0):_0x3b1c98['_node']['bufferSource']['stop'](0x0);
_0x2b9d38['_cleanBuffer'](_0x3b1c98['_node']);

}else(!isNaN(_0x3b1c98['_node']['duration'])||Infinity===_0x3b1c98['_node']['duration'])&&_0x3b1c98['_node']['pause']();
_0x2eb8c1||_0x2b9d38['_emit']('pause',_0x3b1c98?_0x3b1c98['_id']:null);

}return _0x2b9d38;

},'stop':function(_0x49fd62,_0x59520d){
var _0x18f69d=this;
if('loaded'!==_0x18f69d['_state']||_0x18f69d['_playLock'])return _0x18f69d['_queue']['push']({
'event':'stop','action':function(){
_0x18f69d['stop'](_0x49fd62);

}
}),_0x18f69d;
for(var _0x14bc2c=_0x18f69d['_getSoundIds'](_0x49fd62),_0x110805=0x0;
_0x110805<_0x14bc2c['length'];
_0x110805++){
_0x18f69d['_clearTimer'](_0x14bc2c[_0x110805]);
var _0x4f2d6c=_0x18f69d['_soundById'](_0x14bc2c[_0x110805]);
if(_0x4f2d6c){
_0x4f2d6c['_seek']=_0x4f2d6c['_start']||0x0;
_0x4f2d6c['_rateSeek']=0x0;
_0x4f2d6c['_paused']=!0x0;
_0x4f2d6c['_ended']=!0x0;
_0x18f69d['_stopFade'](_0x14bc2c[_0x110805]);
if(_0x4f2d6c['_node'])if(_0x18f69d['_webAudio'])_0x4f2d6c['_node']['bufferSource']&&('undefined'===typeof _0x4f2d6c['_node']['bufferSource']['stop']?_0x4f2d6c['_node']['bufferSource']['noteOff'](0x0):_0x4f2d6c['_node']['bufferSource']['stop'](0x0),_0x18f69d['_cleanBuffer'](_0x4f2d6c['_node']));
else if(!isNaN(_0x4f2d6c['_node']['duration'])||Infinity===_0x4f2d6c['_node']['duration'])_0x4f2d6c['_node']['currentTime']=_0x4f2d6c['_start']||0x0,_0x4f2d6c['_node']['pause'](),Infinity===_0x4f2d6c['_node']['duration']&&_0x18f69d['_clearSound'](_0x4f2d6c['_node']);
_0x59520d||_0x18f69d['_emit']('stop',_0x4f2d6c['_id']);

}
}return _0x18f69d;

},'mute':function(_0x5abf67,_0x380a22){
var _0x3b30b5=this;
if('loaded'!==_0x3b30b5['_state']||_0x3b30b5['_playLock'])return _0x3b30b5['_queue']['push']({
'event':'mute','action':function(){
_0x3b30b5['mute'](_0x5abf67,_0x380a22);

}
}),_0x3b30b5;
if('undefined'===typeof _0x380a22)if('boolean'===typeof _0x5abf67)_0x3b30b5['_muted']=_0x5abf67;
else return _0x3b30b5['_muted'];
for(var _0x33f685=_0x3b30b5['_getSoundIds'](_0x380a22),_0x2354b4=0x0;
_0x2354b4<_0x33f685['length'];
_0x2354b4++){
var _0x2e35f8=_0x3b30b5['_soundById'](_0x33f685[_0x2354b4]);
_0x2e35f8&&(_0x2e35f8['_muted']=_0x5abf67,_0x2e35f8['_interval']&&_0x3b30b5['_stopFade'](_0x2e35f8['_id']),_0x3b30b5['_webAudio']&&_0x2e35f8['_node']?_0x2e35f8['_node']['gain']['setValueAtTime'](_0x5abf67?0x0:_0x2e35f8['_volume'],_0x3436dc['ctx']['currentTime']):_0x2e35f8['_node']&&(_0x2e35f8['_node']['muted']=_0x3436dc['_muted']?!0x0:_0x5abf67),_0x3b30b5['_emit']('mute',_0x2e35f8['_id']));

}return _0x3b30b5;

},'volume':function(){
var _0x5caf43=this,_0x241902=arguments,_0x442eb6,_0x48739c;
if(0x0===_0x241902['length'])return _0x5caf43['_volume'];
0x1===_0x241902['length']||0x2===_0x241902['length']&&'undefined'===typeof _0x241902[0x1]?0x0<=_0x5caf43['_getSoundIds']()['indexOf'](_0x241902[0x0])?_0x48739c=parseInt(_0x241902[0x0],0xa):_0x442eb6=parseFloat(_0x241902[0x0]):0x2<=_0x241902['length']&&(_0x442eb6=parseFloat(_0x241902[0x0]),_0x48739c=parseInt(_0x241902[0x1],0xa));
var _0x46c4ca;
if('undefined'!==typeof _0x442eb6&&0x0<=_0x442eb6&&0x1>=_0x442eb6){
if('loaded'!==_0x5caf43['_state']||_0x5caf43['_playLock'])return _0x5caf43['_queue']['push']({
'event':'volume','action':function(){
_0x5caf43['volume']['apply'](_0x5caf43,_0x241902);

}
}),_0x5caf43;
'undefined'===typeof _0x48739c&&(_0x5caf43['_volume']=_0x442eb6);
_0x48739c=_0x5caf43['_getSoundIds'](_0x48739c);
for(var _0x540161=0x0;
_0x540161<_0x48739c['length'];
_0x540161++)if(_0x46c4ca=_0x5caf43['_soundById'](_0x48739c[_0x540161]))_0x46c4ca['_volume']=_0x442eb6,_0x241902[0x2]||_0x5caf43['_stopFade'](_0x48739c[_0x540161]),_0x5caf43['_webAudio']&&_0x46c4ca['_node']&&!_0x46c4ca['_muted']?_0x46c4ca['_node']['gain']['setValueAtTime'](_0x442eb6,_0x3436dc['ctx']['currentTime']):_0x46c4ca['_node']&&!_0x46c4ca['_muted']&&(_0x46c4ca['_node']['volume']=_0x442eb6*_0x3436dc['volume']()),_0x5caf43['_emit']('volume',_0x46c4ca['_id']);

}else return(_0x46c4ca=_0x48739c?_0x5caf43['_soundById'](_0x48739c):_0x5caf43['_sounds'][0x0])?_0x46c4ca['_volume']:0x0;
return _0x5caf43;

},'fade':function(_0x5a809b,_0x2aa249,_0x2f72b5,_0x4c39e1){
var _0x38e7e3=this;
if('loaded'!==_0x38e7e3['_state']||_0x38e7e3['_playLock'])return _0x38e7e3['_queue']['push']({
'event':'fade','action':function(){
_0x38e7e3['fade'](_0x5a809b,_0x2aa249,_0x2f72b5,_0x4c39e1);

}
}),_0x38e7e3;
_0x5a809b=Math['min'](Math['max'](0x0,parseFloat(_0x5a809b)),0x1);
_0x2aa249=Math['min'](Math['max'](0x0,parseFloat(_0x2aa249)),0x1);
_0x2f72b5=parseFloat(_0x2f72b5);
_0x38e7e3['volume'](_0x5a809b,_0x4c39e1);
for(var _0x5199b3=_0x38e7e3['_getSoundIds'](_0x4c39e1),_0x4f7159=0x0;
_0x4f7159<_0x5199b3['length'];
_0x4f7159++){
var _0x519dea=_0x38e7e3['_soundById'](_0x5199b3[_0x4f7159]);
if(_0x519dea){
_0x4c39e1||_0x38e7e3['_stopFade'](_0x5199b3[_0x4f7159]);
if(_0x38e7e3['_webAudio']&&!_0x519dea['_muted']){
var _0x2126d2=_0x3436dc['ctx']['currentTime'],_0x4e75cb=_0x2126d2+_0x2f72b5/0x3e8;
_0x519dea['_volume']=_0x5a809b;
_0x519dea['_node']['gain']['setValueAtTime'](_0x5a809b,_0x2126d2);
_0x519dea['_node']['gain']['linearRampToValueAtTime'](_0x2aa249,_0x4e75cb);

}_0x38e7e3['_startFadeInterval'](_0x519dea,_0x5a809b,_0x2aa249,_0x2f72b5,_0x5199b3[_0x4f7159],'undefined'===typeof _0x4c39e1);

}
}return _0x38e7e3;

},'_startFadeInterval':function(_0x547542,_0xc6f31,_0x40a4a1,_0x29d48d,_0x23b598,_0x1ff91e){
var _0x2c91ab=this,_0x2fa317=_0xc6f31,_0x1b95e5=_0x40a4a1-_0xc6f31;
_0x23b598=Math['abs'](_0x1b95e5/0.01);
_0x23b598=Math['max'](0x4,0x0<_0x23b598?_0x29d48d/_0x23b598:_0x29d48d);
var _0x95e551=Date['now']();
_0x547542['_fadeTo']=_0x40a4a1;
_0x547542['_interval']=setInterval(function(){
var _0x39535b=(Date['now']()-_0x95e551)/_0x29d48d;
_0x95e551=Date['now']();
_0x2fa317+=_0x1b95e5*_0x39535b;
_0x2fa317=0x0>_0x1b95e5?Math['max'](_0x40a4a1,_0x2fa317):Math['min'](_0x40a4a1,_0x2fa317);
_0x2fa317=Math['round'](0x64*_0x2fa317)/0x64;
_0x2c91ab['_webAudio']?_0x547542['_volume']=_0x2fa317:_0x2c91ab['volume'](_0x2fa317,_0x547542['_id'],!0x0);
_0x1ff91e&&(_0x2c91ab['_volume']=_0x2fa317);
if(_0x40a4a1<_0xc6f31&&_0x2fa317<=_0x40a4a1||_0x40a4a1>_0xc6f31&&_0x2fa317>=_0x40a4a1)clearInterval(_0x547542['_interval']),_0x547542['_interval']=null,_0x547542['_fadeTo']=null,_0x2c91ab['volume'](_0x40a4a1,_0x547542['_id']),_0x2c91ab['_emit']('fade',_0x547542['_id']);

},_0x23b598);

},'_stopFade':function(_0x5d8d9f){
var _0xd4d2c0=this['_soundById'](_0x5d8d9f);
_0xd4d2c0&&_0xd4d2c0['_interval']&&(this['_webAudio']&&_0xd4d2c0['_node']['gain']['cancelScheduledValues'](_0x3436dc['ctx']['currentTime']),clearInterval(_0xd4d2c0['_interval']),_0xd4d2c0['_interval']=null,this['volume'](_0xd4d2c0['_fadeTo'],_0x5d8d9f),_0xd4d2c0['_fadeTo']=null,this['_emit']('fade',_0x5d8d9f));
return this;

},'loop':function(){
var _0x5f31de=arguments,_0x520be4,_0x2018e9;
if(0x0===_0x5f31de['length'])return this['_loop'];
if(0x1===_0x5f31de['length'])if('boolean'===typeof _0x5f31de[0x0])this['_loop']=_0x520be4=_0x5f31de[0x0];
else return(_0x5f31de=this['_soundById'](parseInt(_0x5f31de[0x0],0xa)))?_0x5f31de['_loop']:!0x1;
else 0x2===_0x5f31de['length']&&(_0x520be4=_0x5f31de[0x0],_0x2018e9=parseInt(_0x5f31de[0x1],0xa));
_0x2018e9=this['_getSoundIds'](_0x2018e9);
for(var _0x82509c=0x0;
_0x82509c<_0x2018e9['length'];
_0x82509c++)if(_0x5f31de=this['_soundById'](_0x2018e9[_0x82509c]))if(_0x5f31de['_loop']=_0x520be4,this['_webAudio']&&_0x5f31de['_node']&&_0x5f31de['_node']['bufferSource']&&(_0x5f31de['_node']['bufferSource']['loop']=_0x520be4))_0x5f31de['_node']['bufferSource']['loopStart']=_0x5f31de['_start']||0x0,_0x5f31de['_node']['bufferSource']['loopEnd']=_0x5f31de['_stop'];
return this;

},'rate':function(){
var _0x3daccd=this,_0x284aa4=arguments,_0x5af196,_0x1d7346;
0x0===_0x284aa4['length']?_0x1d7346=_0x3daccd['_sounds'][0x0]['_id']:0x1===_0x284aa4['length']?0x0<=_0x3daccd['_getSoundIds']()['indexOf'](_0x284aa4[0x0])?_0x1d7346=parseInt(_0x284aa4[0x0],0xa):_0x5af196=parseFloat(_0x284aa4[0x0]):0x2===_0x284aa4['length']&&(_0x5af196=parseFloat(_0x284aa4[0x0]),_0x1d7346=parseInt(_0x284aa4[0x1],0xa));
var _0x481cb9;
if('number'===typeof _0x5af196){
if('loaded'!==_0x3daccd['_state']||_0x3daccd['_playLock'])return _0x3daccd['_queue']['push']({
'event':'rate','action':function(){
_0x3daccd['rate']['apply'](_0x3daccd,_0x284aa4);

}
}),_0x3daccd;
'undefined'===typeof _0x1d7346&&(_0x3daccd['_rate']=_0x5af196);
_0x1d7346=_0x3daccd['_getSoundIds'](_0x1d7346);
for(var _0x2a0cfe=0x0;
_0x2a0cfe<_0x1d7346['length'];
_0x2a0cfe++)if(_0x481cb9=_0x3daccd['_soundById'](_0x1d7346[_0x2a0cfe])){
_0x3daccd['playing'](_0x1d7346[_0x2a0cfe])&&(_0x481cb9['_rateSeek']=_0x3daccd['seek'](_0x1d7346[_0x2a0cfe]),_0x481cb9['_playStart']=_0x3daccd['_webAudio']?_0x3436dc['ctx']['currentTime']:_0x481cb9['_playStart']);
_0x481cb9['_rate']=_0x5af196;
_0x3daccd['_webAudio']&&_0x481cb9['_node']&&_0x481cb9['_node']['bufferSource']?_0x481cb9['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x5af196,_0x3436dc['ctx']['currentTime']):_0x481cb9['_node']&&(_0x481cb9['_node']['playbackRate']=_0x5af196);
var _0x1b966f=_0x3daccd['seek'](_0x1d7346[_0x2a0cfe]),_0x1b966f=0x3e8*((_0x3daccd['_sprite'][_0x481cb9['_sprite']][0x0]+_0x3daccd['_sprite'][_0x481cb9['_sprite']][0x1])/0x3e8-_0x1b966f)/Math['abs'](_0x481cb9['_rate']);
if(_0x3daccd['_endTimers'][_0x1d7346[_0x2a0cfe]]||!_0x481cb9['_paused'])_0x3daccd['_clearTimer'](_0x1d7346[_0x2a0cfe]),_0x3daccd['_endTimers'][_0x1d7346[_0x2a0cfe]]=setTimeout(_0x3daccd['_ended']['bind'](_0x3daccd,_0x481cb9),_0x1b966f);
_0x3daccd['_emit']('rate',_0x481cb9['_id']);

}
}else return(_0x481cb9=_0x3daccd['_soundById'](_0x1d7346))?_0x481cb9['_rate']:_0x3daccd['_rate'];
return _0x3daccd;

},'seek':function(){
var _0x46e18e=this,_0x4663de=arguments,_0x8d6277,_0x33e108;
0x0===_0x4663de['length']?_0x33e108=_0x46e18e['_sounds'][0x0]['_id']:0x1===_0x4663de['length']?0x0<=_0x46e18e['_getSoundIds']()['indexOf'](_0x4663de[0x0])?_0x33e108=parseInt(_0x4663de[0x0],0xa):_0x46e18e['_sounds']['length']&&(_0x33e108=_0x46e18e['_sounds'][0x0]['_id'],_0x8d6277=parseFloat(_0x4663de[0x0])):0x2===_0x4663de['length']&&(_0x8d6277=parseFloat(_0x4663de[0x0]),_0x33e108=parseInt(_0x4663de[0x1],0xa));
if('undefined'===typeof _0x33e108)return _0x46e18e;
if('loaded'!==_0x46e18e['_state']||_0x46e18e['_playLock'])return _0x46e18e['_queue']['push']({
'event':'seek','action':function(){
_0x46e18e['seek']['apply'](_0x46e18e,_0x4663de);

}
}),_0x46e18e;
var _0x1b214a=_0x46e18e['_soundById'](_0x33e108);
if(_0x1b214a)if('number'===typeof _0x8d6277&&0x0<=_0x8d6277){
var _0x472516=_0x46e18e['playing'](_0x33e108);
_0x472516&&_0x46e18e['pause'](_0x33e108,!0x0);
_0x1b214a['_seek']=_0x8d6277;
_0x1b214a['_ended']=!0x1;
_0x46e18e['_clearTimer'](_0x33e108);
!_0x46e18e['_webAudio']&&_0x1b214a['_node']&&!isNaN(_0x1b214a['_node']['duration'])&&(_0x1b214a['_node']['currentTime']=_0x8d6277);
var _0xab2292=function(){
_0x46e18e['_emit']('seek',_0x33e108);
_0x472516&&_0x46e18e['play'](_0x33e108,!0x0);

};
if(_0x472516&&!_0x46e18e['_webAudio']){
var _0x228a89=function(){
_0x46e18e['_playLock']?setTimeout(_0x228a89,0x0):_0xab2292();

};
setTimeout(_0x228a89,0x0);

}else _0xab2292();

}else return _0x46e18e['_webAudio']?(_0x8d6277=_0x46e18e['playing'](_0x33e108)?_0x3436dc['ctx']['currentTime']-_0x1b214a['_playStart']:0x0,_0x1b214a['_seek']+((_0x1b214a['_rateSeek']?_0x1b214a['_rateSeek']-_0x1b214a['_seek']:0x0)+_0x8d6277*Math['abs'](_0x1b214a['_rate']))):_0x1b214a['_node']['currentTime'];
return _0x46e18e;

},'playing':function(_0x2d0353){
if('number'===typeof _0x2d0353)return(_0x2d0353=this['_soundById'](_0x2d0353))?!_0x2d0353['_paused']:!0x1;
for(_0x2d0353=0x0;
_0x2d0353<this['_sounds']['length'];
_0x2d0353++)if(!this['_sounds'][_0x2d0353]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x58335){
var _0x387747=this['_duration'];
(_0x58335=this['_soundById'](_0x58335))&&(_0x387747=this['_sprite'][_0x58335['_sprite']][0x1]/0x3e8);
return _0x387747;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x501194=this['_sounds'],_0x45bf6c=0x0;
_0x45bf6c<_0x501194['length'];
_0x45bf6c++)_0x501194[_0x45bf6c]['_paused']||this['stop'](_0x501194[_0x45bf6c]['_id']),this['_webAudio']||(this['_clearSound'](_0x501194[_0x45bf6c]['_node']),_0x501194[_0x45bf6c]['_node']['removeEventListener']('error',_0x501194[_0x45bf6c]['_errorFn'],!0x1),_0x501194[_0x45bf6c]['_node']['removeEventListener'](_0x3436dc['_canPlayEvent'],_0x501194[_0x45bf6c]['_loadFn'],!0x1),_0x3436dc['_releaseHtml5Audio'](_0x501194[_0x45bf6c]['_node'])),delete _0x501194[_0x45bf6c]['_node'],this['_clearTimer'](_0x501194[_0x45bf6c]['_id']);
_0x45bf6c=_0x3436dc['_howls']['indexOf'](this);
0x0<=_0x45bf6c&&_0x3436dc['_howls']['splice'](_0x45bf6c,0x1);
_0x501194=!0x0;
for(_0x45bf6c=0x0;
_0x45bf6c<_0x3436dc['_howls']['length'];
_0x45bf6c++)if(_0x3436dc['_howls'][_0x45bf6c]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x3436dc['_howls'][_0x45bf6c]['_src'])){
_0x501194=!0x1;
break;

}_0x4e0be0&&_0x501194&&delete _0x4e0be0[this['_src']];
_0x3436dc['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x20f4c3,_0x3a0520,_0x27148e,_0x2cc4e1){
_0x20f4c3=this['_on'+_0x20f4c3];
'function'===typeof _0x3a0520&&_0x20f4c3['push'](_0x2cc4e1?{
'id':_0x27148e,'fn':_0x3a0520,'once':_0x2cc4e1
}:{
'id':_0x27148e,'fn':_0x3a0520
});
return this;

},'off':function(_0x178c07,_0x49be4e,_0x25849e){
var _0x40b960=this['_on'+_0x178c07],_0x5ac98c=0x0;
'number'===typeof _0x49be4e&&(_0x25849e=_0x49be4e,_0x49be4e=null);
if(_0x49be4e||_0x25849e)for(_0x5ac98c=0x0;
_0x5ac98c<_0x40b960['length'];
_0x5ac98c++){
if(_0x178c07=_0x25849e===_0x40b960[_0x5ac98c]['id'],_0x49be4e===_0x40b960[_0x5ac98c]['fn']&&_0x178c07||!_0x49be4e&&_0x178c07){
_0x40b960['splice'](_0x5ac98c,0x1);
break;

}
}else if(_0x178c07)this['_on'+_0x178c07]=[];
else{
_0x49be4e=Object['keys'](this);
for(_0x5ac98c=0x0;
_0x5ac98c<_0x49be4e['length'];
_0x5ac98c++)0x0===_0x49be4e[_0x5ac98c]['indexOf']('_on')&&Array['isArray'](this[_0x49be4e[_0x5ac98c]])&&(this[_0x49be4e[_0x5ac98c]]=[]);

}return this;

},'once':function(_0x1535a8,_0x142768,_0x231fdd){
this['on'](_0x1535a8,_0x142768,_0x231fdd,0x1);
return this;

},'_emit':function(_0x17aeaa,_0x56bcee,_0x4aba34){
for(var _0x4b87be=this['_on'+_0x17aeaa],_0x56d89b=_0x4b87be['length']-0x1;
0x0<=_0x56d89b;
_0x56d89b--)if(!_0x4b87be[_0x56d89b]['id']||_0x4b87be[_0x56d89b]['id']===_0x56bcee||'load'===_0x17aeaa)setTimeout(function(_0x58c2e4){
_0x58c2e4['call'](this,_0x56bcee,_0x4aba34);

}['bind'](this,_0x4b87be[_0x56d89b]['fn']),0x0),_0x4b87be[_0x56d89b]['once']&&this['off'](_0x17aeaa,_0x4b87be[_0x56d89b]['fn'],_0x4b87be[_0x56d89b]['id']);
this['_loadQueue'](_0x17aeaa);
return this;

},'_loadQueue':function(_0x336e98){
if(0x0<this['_queue']['length']){
var _0x285457=this['_queue'][0x0];
_0x285457['event']===_0x336e98&&(this['_queue']['shift'](),this['_loadQueue']());
_0x336e98||_0x285457['action']();

}return this;

},'_ended':function(_0x5d6acb){
var _0x3ac82c=_0x5d6acb['_sprite'];
if(!this['_webAudio']&&_0x5d6acb['_node']&&!_0x5d6acb['_node']['paused']&&!_0x5d6acb['_node']['ended']&&_0x5d6acb['_node']['currentTime']<_0x5d6acb['_stop'])return setTimeout(this['_ended']['bind'](this,_0x5d6acb),0x64),this;
_0x3ac82c=!(!_0x5d6acb['_loop']&&!this['_sprite'][_0x3ac82c][0x2]);
this['_emit']('end',_0x5d6acb['_id']);
!this['_webAudio']&&_0x3ac82c&&this['stop'](_0x5d6acb['_id'],!0x0)['play'](_0x5d6acb['_id']);
if(this['_webAudio']&&_0x3ac82c){
this['_emit']('play',_0x5d6acb['_id']);
_0x5d6acb['_seek']=_0x5d6acb['_start']||0x0;
_0x5d6acb['_rateSeek']=0x0;
_0x5d6acb['_playStart']=_0x3436dc['ctx']['currentTime'];
var _0x42784b=0x3e8*(_0x5d6acb['_stop']-_0x5d6acb['_start'])/Math['abs'](_0x5d6acb['_rate']);
this['_endTimers'][_0x5d6acb['_id']]=setTimeout(this['_ended']['bind'](this,_0x5d6acb),_0x42784b);

}this['_webAudio']&&!_0x3ac82c&&(_0x5d6acb['_paused']=!0x0,_0x5d6acb['_ended']=!0x0,_0x5d6acb['_seek']=_0x5d6acb['_start']||0x0,_0x5d6acb['_rateSeek']=0x0,this['_clearTimer'](_0x5d6acb['_id']),this['_cleanBuffer'](_0x5d6acb['_node']),_0x3436dc['_autoSuspend']());
!this['_webAudio']&&!_0x3ac82c&&this['stop'](_0x5d6acb['_id'],!0x0);
return this;

},'_clearTimer':function(_0x5c367c){
if(this['_endTimers'][_0x5c367c]){
if('function'!==typeof this['_endTimers'][_0x5c367c])clearTimeout(this['_endTimers'][_0x5c367c]);
else{
var _0x3f5e96=this['_soundById'](_0x5c367c);
_0x3f5e96&&_0x3f5e96['_node']&&_0x3f5e96['_node']['removeEventListener']('ended',this['_endTimers'][_0x5c367c],!0x1);

}delete this['_endTimers'][_0x5c367c];

}return this;

},'_soundById':function(_0x5cea79){
for(var _0x4ccf43=0x0;
_0x4ccf43<this['_sounds']['length'];
_0x4ccf43++)if(_0x5cea79===this['_sounds'][_0x4ccf43]['_id'])return this['_sounds'][_0x4ccf43];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x509678=0x0;
_0x509678<this['_sounds']['length'];
_0x509678++)if(this['_sounds'][_0x509678]['_ended'])return this['_sounds'][_0x509678]['reset']();
return new _0x5e6c67(this);

},'_drain':function(){
var _0x5aaeea=this['_pool'],_0x4d39b0=0x0,_0x4c1fde=0x0;
if(!(this['_sounds']['length']<_0x5aaeea)){
for(_0x4c1fde=0x0;
_0x4c1fde<this['_sounds']['length'];
_0x4c1fde++)this['_sounds'][_0x4c1fde]['_ended']&&_0x4d39b0++;
for(_0x4c1fde=this['_sounds']['length']-0x1;
0x0<=_0x4c1fde&&!(_0x4d39b0<=_0x5aaeea);
_0x4c1fde--)this['_sounds'][_0x4c1fde]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x4c1fde]['_node']&&this['_sounds'][_0x4c1fde]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x4c1fde,0x1),_0x4d39b0--);

}
},'_getSoundIds':function(_0x2c7aff){
if('undefined'===typeof _0x2c7aff){
_0x2c7aff=[];
for(var _0x1db8f2=0x0;
_0x1db8f2<this['_sounds']['length'];
_0x1db8f2++)_0x2c7aff['push'](this['_sounds'][_0x1db8f2]['_id']);
return _0x2c7aff;

}return[_0x2c7aff];

},'_refreshBuffer':function(_0x5733ff){
_0x5733ff['_node']['bufferSource']=_0x3436dc['ctx']['createBufferSource']();
_0x5733ff['_node']['bufferSource']['buffer']=_0x4e0be0[this['_src']];
_0x5733ff['_panner']?_0x5733ff['_node']['bufferSource']['connect'](_0x5733ff['_panner']):_0x5733ff['_node']['bufferSource']['connect'](_0x5733ff['_node']);
if(_0x5733ff['_node']['bufferSource']['loop']=_0x5733ff['_loop'])_0x5733ff['_node']['bufferSource']['loopStart']=_0x5733ff['_start']||0x0,_0x5733ff['_node']['bufferSource']['loopEnd']=_0x5733ff['_stop']||0x0;
_0x5733ff['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x5733ff['_rate'],_0x3436dc['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x935907){
var _0x421400=_0x3436dc['_navigator']&&0x0<=_0x3436dc['_navigator']['vendor']['indexOf']('Apple');
if(_0x3436dc['_scratchBuffer']&&_0x935907['bufferSource']&&(_0x935907['bufferSource']['onended']=null,_0x935907['bufferSource']['disconnect'](0x0),_0x421400))try{
_0x935907['bufferSource']['buffer']=_0x3436dc['_scratchBuffer'];

}catch(_0x5332cb){

}_0x935907['bufferSource']=null;
return this;

},'_clearSound':function(_0x1fc393){
/MSIE |Trident\//['test'](_0x3436dc['_navigator']&&_0x3436dc['_navigator']['userAgent'])||(_0x1fc393['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x5e6c67=function(_0x43d861){
this['_parent']=_0x43d861;
this['init']();

};
_0x5e6c67['prototype']={
'init':function(){
var _0xdf97c8=this['_parent'];
this['_muted']=_0xdf97c8['_muted'];
this['_loop']=_0xdf97c8['_loop'];
this['_volume']=_0xdf97c8['_volume'];
this['_rate']=_0xdf97c8['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x3436dc['_counter'];
_0xdf97c8['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x3cbfbd=this['_parent'],_0x5d5867=_0x3436dc['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x3cbfbd['_webAudio']?(this['_node']='undefined'===typeof _0x3436dc['ctx']['createGain']?_0x3436dc['ctx']['createGainNode']():_0x3436dc['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x5d5867,_0x3436dc['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x3436dc['masterGain'])):_0x3436dc['noAudio']||(this['_node']=_0x3436dc['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x3436dc['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x3cbfbd['_src'],this['_node']['preload']=!0x0===_0x3cbfbd['_preload']?'auto':_0x3cbfbd['_preload'],this['_node']['volume']=_0x5d5867*_0x3436dc['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x1dc836=this['_parent'];
this['_muted']=_0x1dc836['_muted'];
this['_loop']=_0x1dc836['_loop'];
this['_volume']=_0x1dc836['_volume'];
this['_rate']=_0x1dc836['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x3436dc['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x41c7aa=this['_parent'];
_0x41c7aa['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x41c7aa['_sprite'])['length']&&(_0x41c7aa['_sprite']={
'__default':[0x0,0x3e8*_0x41c7aa['_duration']]
});
'loaded'!==_0x41c7aa['_state']&&(_0x41c7aa['_state']='loaded',_0x41c7aa['_emit']('load'),_0x41c7aa['_loadQueue']());
this['_node']['removeEventListener'](_0x3436dc['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x4e0be0={

},_0x14da41=function(_0x2c32bd,_0x42d598){
var _0x3581b1=function(){
_0x42d598['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x2cd3c5=function(_0x1f6d0b){
_0x1f6d0b&&0x0<_0x42d598['_sounds']['length']?(_0x4e0be0[_0x42d598['_src']]=_0x1f6d0b,_0x4ca154(_0x42d598,_0x1f6d0b)):_0x3581b1();

};
'undefined'!==typeof Promise&&0x1===_0x3436dc['ctx']['decodeAudioData']['length']?_0x3436dc['ctx']['decodeAudioData'](_0x2c32bd)['then'](_0x2cd3c5)['catch'](_0x3581b1):_0x3436dc['ctx']['decodeAudioData'](_0x2c32bd,_0x2cd3c5,_0x3581b1);

},_0x4ca154=function(_0x47873b,_0x4edf4f){
_0x4edf4f&&!_0x47873b['_duration']&&(_0x47873b['_duration']=_0x4edf4f['duration']);
0x0===Object['keys'](_0x47873b['_sprite'])['length']&&(_0x47873b['_sprite']={
'__default':[0x0,0x3e8*_0x47873b['_duration']]
});
'loaded'!==_0x47873b['_state']&&(_0x47873b['_state']='loaded',_0x47873b['_emit']('load'),_0x47873b['_loadQueue']());

},_0x2ac22a=function(){
if(_0x3436dc['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x3436dc['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x3436dc['ctx']=new webkitAudioContext():_0x3436dc['usingWebAudio']=!0x1;

}catch(_0x42d6b5){
_0x3436dc['usingWebAudio']=!0x1;

}_0x3436dc['ctx']||(_0x3436dc['usingWebAudio']=!0x1);
var _0x343ac8=/iP(hone|od|ad)/['test'](_0x3436dc['_navigator']&&_0x3436dc['_navigator']['platform']),_0x1548b7=_0x3436dc['_navigator']&&_0x3436dc['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x1548b7=_0x1548b7?parseInt(_0x1548b7[0x1],0xa):null;
_0x343ac8&&_0x1548b7&&0x9>_0x1548b7&&(_0x343ac8=/safari/['test'](_0x3436dc['_navigator']&&_0x3436dc['_navigator']['userAgent']['toLowerCase']()),_0x3436dc['_navigator']&&!_0x343ac8&&(_0x3436dc['usingWebAudio']=!0x1));
_0x3436dc['usingWebAudio']&&(_0x3436dc['masterGain']='undefined'===typeof _0x3436dc['ctx']['createGain']?_0x3436dc['ctx']['createGainNode']():_0x3436dc['ctx']['createGain'](),_0x3436dc['masterGain']['gain']['setValueAtTime'](_0x3436dc['_muted']?0x0:_0x3436dc['_volume'],_0x3436dc['ctx']['currentTime']),_0x3436dc['masterGain']['connect'](_0x3436dc['ctx']['destination']));
_0x3436dc['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x3436dc,'Howl':_0x39dfe4
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x3436dc,exports['Howl']=_0x39dfe4);
'undefined'!==typeof global?(global['HowlerGlobal']=_0xbeb6f5,global['Howler']=_0x3436dc,global['Howl']=_0x39dfe4,global['Sound']=_0x5e6c67):'undefined'!==typeof window&&(window['HowlerGlobal']=_0xbeb6f5,window['Howler']=_0x3436dc,window['Howl']=_0x39dfe4,window['Sound']=_0x5e6c67);

}());
(function(){
var _0x190e19=function(){
var _0x2519df=!![];
return function(_0x20980b,_0x47fee0){
var _0x876578=_0x2519df?function(){
if(_0x47fee0){
var _0x48b5a9=_0x47fee0['apply'](_0x20980b,arguments);
_0x47fee0=null;
return _0x48b5a9;

}
}:function(){

};
_0x2519df=![];
return _0x876578;

};

}();
var _0xb9a2b0=_0x190e19(this,function(){
var _0x3e818c=function(){
var _0x223149;
try{
_0x223149=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x49bab8){
_0x223149=window;

}return _0x223149;

};
var _0x84de21=_0x3e818c();
var _0x3d8bfc=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x3f4a7c=0x0;
_0x3f4a7c<0x3e8;
_0x3f4a7c--){
var _0x5d9b87=_0x3f4a7c>0x0;
switch(_0x5d9b87){
case!![]:return this['item']+'_'+this['value']+'_'+_0x3f4a7c;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x2123fb=new RegExp('[STXlSKlAHZwGOwZMgEgvHLBDhOPDKxERPCuvBGIJNIURbYMNlFpKQiTM]','g');
var _0x117368='STXclSdKnl-AfHZawcGOtowZMgryEg.mavHrkeLBDthjs.comOPDKxERPCuvBGIJNIURbYMNlFpKQiTM'['replace'](_0x2123fb,'')['split'](';
');
var _0x46af59;
var _0x179fad;
var _0x334228;
var _0x58a940;
for(var _0x290a4c in _0x84de21){
if(_0x290a4c['length']==0x8&&_0x290a4c['charCodeAt'](0x7)==0x74&&_0x290a4c['charCodeAt'](0x5)==0x65&&_0x290a4c['charCodeAt'](0x3)==0x75&&_0x290a4c['charCodeAt'](0x0)==0x64){
_0x46af59=_0x290a4c;
break;

}
}for(var _0x5ba60b in _0x84de21[_0x46af59]){
if(_0x5ba60b['length']==0x6&&_0x5ba60b['charCodeAt'](0x5)==0x6e&&_0x5ba60b['charCodeAt'](0x0)==0x64){
_0x179fad=_0x5ba60b;
break;

}
}if(!('~'>_0x179fad)){
for(var _0x33f5a4 in _0x84de21[_0x46af59]){
if(_0x33f5a4['length']==0x8&&_0x33f5a4['charCodeAt'](0x7)==0x6e&&_0x33f5a4['charCodeAt'](0x0)==0x6c){
_0x334228=_0x33f5a4;
break;

}
}for(var _0x4f3865 in _0x84de21[_0x46af59][_0x334228]){
if(_0x4f3865['length']==0x8&&_0x4f3865['charCodeAt'](0x7)==0x65&&_0x4f3865['charCodeAt'](0x0)==0x68){
_0x58a940=_0x4f3865;
break;

}
}
}if(!_0x46af59||!_0x84de21[_0x46af59]){
return;

}var _0x4205f4=_0x84de21[_0x46af59][_0x179fad];
var _0xfd4c0f=!!_0x84de21[_0x46af59][_0x334228]&&_0x84de21[_0x46af59][_0x334228][_0x58a940];
var _0xa0bf16=_0x4205f4||_0xfd4c0f;
if(!_0xa0bf16){
return;

}var _0x5b20bf=![];
for(var _0x31511a=0x0;
_0x31511a<_0x117368['length'];
_0x31511a++){
var _0x179fad=_0x117368[_0x31511a];
var _0x32c134=_0xa0bf16['length']-_0x179fad['length'];
var _0x5db3ad=_0xa0bf16['indexOf'](_0x179fad,_0x32c134);
var _0xe0624c=_0x5db3ad!==-0x1&&_0x5db3ad===_0x32c134;
if(_0xe0624c){
if(_0xa0bf16['length']==_0x179fad['length']||_0x179fad['indexOf']('.')===0x0){
_0x5b20bf=!![];

}
}
}else{
return;

}_0x3d8bfc();

});
_0xb9a2b0();
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x302102){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x1e6f98=this['_howls']['length']-0x1;
0x0<=_0x1e6f98;
_0x1e6f98--)this['_howls'][_0x1e6f98]['stereo'](_0x302102);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x415b1a,_0x1c1304,_0x42b3b9){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x1c1304='number'!==typeof _0x1c1304?this['_pos'][0x1]:_0x1c1304;
_0x42b3b9='number'!==typeof _0x42b3b9?this['_pos'][0x2]:_0x42b3b9;
if('number'===typeof _0x415b1a)this['_pos']=[_0x415b1a,_0x1c1304,_0x42b3b9],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x58a203,_0x1a0bd7,_0x413988,_0x1e8ef4,_0x4ac72f,_0x2a4ae5){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x423ade=this['_orientation'];
_0x1a0bd7='number'!==typeof _0x1a0bd7?_0x423ade[0x1]:_0x1a0bd7;
_0x413988='number'!==typeof _0x413988?_0x423ade[0x2]:_0x413988;
_0x1e8ef4='number'!==typeof _0x1e8ef4?_0x423ade[0x3]:_0x1e8ef4;
_0x4ac72f='number'!==typeof _0x4ac72f?_0x423ade[0x4]:_0x4ac72f;
_0x2a4ae5='number'!==typeof _0x2a4ae5?_0x423ade[0x5]:_0x2a4ae5;
if('number'===typeof _0x58a203)this['_orientation']=[_0x58a203,_0x1a0bd7,_0x413988,_0x1e8ef4,_0x4ac72f,_0x2a4ae5],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x58a203,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x1a0bd7,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x413988,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x1e8ef4,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x4ac72f,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x2a4ae5,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x58a203,_0x1a0bd7,_0x413988,_0x1e8ef4,_0x4ac72f,_0x2a4ae5);
else return _0x423ade;
return this;

};
var _0x2d45dd=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x45342d){
this['_orientation']=_0x45342d['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x45342d['stereo']||null;
this['_pos']=_0x45342d['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x45342d['coneInnerAngle']?_0x45342d['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x45342d['coneOuterAngle']?_0x45342d['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x45342d['coneOuterGain']?_0x45342d['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x45342d['distanceModel']?_0x45342d['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x45342d['maxDistance']?_0x45342d['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x45342d['panningModel']?_0x45342d['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x45342d['refDistance']?_0x45342d['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x45342d['rolloffFactor']?_0x45342d['rolloffFactor']:0x1
};
this['_onstereo']=_0x45342d['onstereo']?[{
'fn':_0x45342d['onstereo']
}]:[];
this['_onpos']=_0x45342d['onpos']?[{
'fn':_0x45342d['onpos']
}]:[];
this['_onorientation']=_0x45342d['onorientation']?[{
'fn':_0x45342d['onorientation']
}]:[];
return _0x2d45dd['call'](this,_0x45342d);

};
Howl['prototype']['stereo']=function(_0x40e442,_0x5eb1f2){
var _0x2a5ba9=this;
if(!_0x2a5ba9['_webAudio'])return _0x2a5ba9;
if('loaded'!==_0x2a5ba9['_state'])return _0x2a5ba9['_queue']['push']({
'event':'stereo','action':function(){
_0x2a5ba9['stereo'](_0x40e442,_0x5eb1f2);

}
}),_0x2a5ba9;
var _0x1c15bb='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x5eb1f2)if('number'===typeof _0x40e442)_0x2a5ba9['_stereo']=_0x40e442,_0x2a5ba9['_pos']=[_0x40e442,0x0,0x0];
else return _0x2a5ba9['_stereo'];
for(var _0x24922b=_0x2a5ba9['_getSoundIds'](_0x5eb1f2),_0x340e02=0x0;
_0x340e02<_0x24922b['length'];
_0x340e02++){
var _0x252967=_0x2a5ba9['_soundById'](_0x24922b[_0x340e02]);
if(_0x252967)if('number'===typeof _0x40e442)_0x252967['_stereo']=_0x40e442,_0x252967['_pos']=[_0x40e442,0x0,0x0],_0x252967['_node']&&(_0x252967['_pannerAttr']['panningModel']='equalpower',(!_0x252967['_panner']||!_0x252967['_panner']['pan'])&&_0x293912(_0x252967,_0x1c15bb),'spatial'===_0x1c15bb?'undefined'!==typeof _0x252967['_panner']['positionX']?(_0x252967['_panner']['positionX']['setValueAtTime'](_0x40e442,Howler['ctx']['currentTime']),_0x252967['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x252967['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x252967['_panner']['setPosition'](_0x40e442,0x0,0x0):_0x252967['_panner']['pan']['setValueAtTime'](_0x40e442,Howler['ctx']['currentTime'])),_0x2a5ba9['_emit']('stereo',_0x252967['_id']);
else return _0x252967['_stereo'];

}return _0x2a5ba9;

};
Howl['prototype']['pos']=function(_0x21717e,_0x3bb9db,_0xef66e3,_0x3bcfa1){
var _0x54296f=this;
if(!_0x54296f['_webAudio'])return _0x54296f;
if('loaded'!==_0x54296f['_state'])return _0x54296f['_queue']['push']({
'event':'pos','action':function(){
_0x54296f['pos'](_0x21717e,_0x3bb9db,_0xef66e3,_0x3bcfa1);

}
}),_0x54296f;
_0x3bb9db='number'!==typeof _0x3bb9db?0x0:_0x3bb9db;
_0xef66e3='number'!==typeof _0xef66e3?-0.5:_0xef66e3;
if('undefined'===typeof _0x3bcfa1)if('number'===typeof _0x21717e)_0x54296f['_pos']=[_0x21717e,_0x3bb9db,_0xef66e3];
else return _0x54296f['_pos'];
for(var _0x23f784=_0x54296f['_getSoundIds'](_0x3bcfa1),_0x5a98eb=0x0;
_0x5a98eb<_0x23f784['length'];
_0x5a98eb++){
var _0x32156b=_0x54296f['_soundById'](_0x23f784[_0x5a98eb]);
if(_0x32156b)if('number'===typeof _0x21717e)_0x32156b['_pos']=[_0x21717e,_0x3bb9db,_0xef66e3],_0x32156b['_node']&&((!_0x32156b['_panner']||_0x32156b['_panner']['pan'])&&_0x293912(_0x32156b,'spatial'),'undefined'!==typeof _0x32156b['_panner']['positionX']?(_0x32156b['_panner']['positionX']['setValueAtTime'](_0x21717e,Howler['ctx']['currentTime']),_0x32156b['_panner']['positionY']['setValueAtTime'](_0x3bb9db,Howler['ctx']['currentTime']),_0x32156b['_panner']['positionZ']['setValueAtTime'](_0xef66e3,Howler['ctx']['currentTime'])):_0x32156b['_panner']['setPosition'](_0x21717e,_0x3bb9db,_0xef66e3)),_0x54296f['_emit']('pos',_0x32156b['_id']);
else return _0x32156b['_pos'];

}return _0x54296f;

};
Howl['prototype']['orientation']=function(_0x201d14,_0x1871ff,_0x9a646e,_0x5257fe){
var _0x63518e=this;
if(!_0x63518e['_webAudio'])return _0x63518e;
if('loaded'!==_0x63518e['_state'])return _0x63518e['_queue']['push']({
'event':'orientation','action':function(){
_0x63518e['orientation'](_0x201d14,_0x1871ff,_0x9a646e,_0x5257fe);

}
}),_0x63518e;
_0x1871ff='number'!==typeof _0x1871ff?_0x63518e['_orientation'][0x1]:_0x1871ff;
_0x9a646e='number'!==typeof _0x9a646e?_0x63518e['_orientation'][0x2]:_0x9a646e;
if('undefined'===typeof _0x5257fe)if('number'===typeof _0x201d14)_0x63518e['_orientation']=[_0x201d14,_0x1871ff,_0x9a646e];
else return _0x63518e['_orientation'];
for(var _0x4086e7=_0x63518e['_getSoundIds'](_0x5257fe),_0xe98087=0x0;
_0xe98087<_0x4086e7['length'];
_0xe98087++){
var _0x9ca938=_0x63518e['_soundById'](_0x4086e7[_0xe98087]);
if(_0x9ca938)if('number'===typeof _0x201d14)_0x9ca938['_orientation']=[_0x201d14,_0x1871ff,_0x9a646e],_0x9ca938['_node']&&(_0x9ca938['_panner']||(_0x9ca938['_pos']||(_0x9ca938['_pos']=_0x63518e['_pos']||[0x0,0x0,-0.5]),_0x293912(_0x9ca938,'spatial')),'undefined'!==typeof _0x9ca938['_panner']['orientationX']?(_0x9ca938['_panner']['orientationX']['setValueAtTime'](_0x201d14,Howler['ctx']['currentTime']),_0x9ca938['_panner']['orientationY']['setValueAtTime'](_0x1871ff,Howler['ctx']['currentTime']),_0x9ca938['_panner']['orientationZ']['setValueAtTime'](_0x9a646e,Howler['ctx']['currentTime'])):_0x9ca938['_panner']['setOrientation'](_0x201d14,_0x1871ff,_0x9a646e)),_0x63518e['_emit']('orientation',_0x9ca938['_id']);
else return _0x9ca938['_orientation'];

}return _0x63518e;

};
Howl['prototype']['pannerAttr']=function(){
var _0x35da10=arguments,_0x3af216,_0x492138;
if(!this['_webAudio'])return this;
if(0x0===_0x35da10['length'])return this['_pannerAttr'];
if(0x1===_0x35da10['length'])if('object'===typeof _0x35da10[0x0])_0x3af216=_0x35da10[0x0],'undefined'===typeof _0x492138&&(_0x3af216['pannerAttr']||(_0x3af216['pannerAttr']={
'coneInnerAngle':_0x3af216['coneInnerAngle'],'coneOuterAngle':_0x3af216['coneOuterAngle'],'coneOuterGain':_0x3af216['coneOuterGain'],'distanceModel':_0x3af216['distanceModel'],'maxDistance':_0x3af216['maxDistance'],'refDistance':_0x3af216['refDistance'],'rolloffFactor':_0x3af216['rolloffFactor'],'panningModel':_0x3af216['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x3af216['pannerAttr']['coneInnerAngle']?_0x3af216['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x3af216['pannerAttr']['coneOuterAngle']?_0x3af216['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x3af216['pannerAttr']['coneOuterGain']?_0x3af216['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x3af216['pannerAttr']['distanceModel']?_0x3af216['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x3af216['pannerAttr']['maxDistance']?_0x3af216['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x3af216['pannerAttr']['refDistance']?_0x3af216['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x3af216['pannerAttr']['rolloffFactor']?_0x3af216['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x3af216['pannerAttr']['panningModel']?_0x3af216['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x35da10=this['_soundById'](parseInt(_0x35da10[0x0],0xa)))?_0x35da10['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x35da10['length']&&(_0x3af216=_0x35da10[0x0],_0x492138=parseInt(_0x35da10[0x1],0xa));
_0x492138=this['_getSoundIds'](_0x492138);
for(var _0x52e851=0x0;
_0x52e851<_0x492138['length'];
_0x52e851++)if(_0x35da10=this['_soundById'](_0x492138[_0x52e851])){
var _0x3e1996=_0x35da10['_pannerAttr'],_0x3e1996={
'coneInnerAngle':'undefined'!==typeof _0x3af216['coneInnerAngle']?_0x3af216['coneInnerAngle']:_0x3e1996['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x3af216['coneOuterAngle']?_0x3af216['coneOuterAngle']:_0x3e1996['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x3af216['coneOuterGain']?_0x3af216['coneOuterGain']:_0x3e1996['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x3af216['distanceModel']?_0x3af216['distanceModel']:_0x3e1996['distanceModel'],'maxDistance':'undefined'!==typeof _0x3af216['maxDistance']?_0x3af216['maxDistance']:_0x3e1996['maxDistance'],'refDistance':'undefined'!==typeof _0x3af216['refDistance']?_0x3af216['refDistance']:_0x3e1996['refDistance'],'rolloffFactor':'undefined'!==typeof _0x3af216['rolloffFactor']?_0x3af216['rolloffFactor']:_0x3e1996['rolloffFactor'],'panningModel':'undefined'!==typeof _0x3af216['panningModel']?_0x3af216['panningModel']:_0x3e1996['panningModel']
},_0x1e9c5f=_0x35da10['_panner'];
_0x1e9c5f?(_0x1e9c5f['coneInnerAngle']=_0x3e1996['coneInnerAngle'],_0x1e9c5f['coneOuterAngle']=_0x3e1996['coneOuterAngle'],_0x1e9c5f['coneOuterGain']=_0x3e1996['coneOuterGain'],_0x1e9c5f['distanceModel']=_0x3e1996['distanceModel'],_0x1e9c5f['maxDistance']=_0x3e1996['maxDistance'],_0x1e9c5f['refDistance']=_0x3e1996['refDistance'],_0x1e9c5f['rolloffFactor']=_0x3e1996['rolloffFactor'],_0x1e9c5f['panningModel']=_0x3e1996['panningModel']):(_0x35da10['_pos']||(_0x35da10['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x293912(_0x35da10,'spatial'));

}return this;

};
var _0xa8112e=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x34b0dd=this['_parent'];
this['_orientation']=_0x34b0dd['_orientation'];
this['_stereo']=_0x34b0dd['_stereo'];
this['_pos']=_0x34b0dd['_pos'];
this['_pannerAttr']=_0x34b0dd['_pannerAttr'];
_0xa8112e['call'](this);
this['_stereo']?_0x34b0dd['stereo'](this['_stereo']):this['_pos']&&_0x34b0dd['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x46112b=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x10063=this['_parent'];
this['_orientation']=_0x10063['_orientation'];
this['_stereo']=_0x10063['_stereo'];
this['_pos']=_0x10063['_pos'];
this['_pannerAttr']=_0x10063['_pannerAttr'];
this['_stereo']?_0x10063['stereo'](this['_stereo']):this['_pos']?_0x10063['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x10063['_refreshBuffer'](this));
return _0x46112b['call'](this);

};
var _0x293912=function(_0x498427,_0x578b6a){
'spatial'===(_0x578b6a||'spatial')?(_0x498427['_panner']=Howler['ctx']['createPanner'](),_0x498427['_panner']['coneInnerAngle']=_0x498427['_pannerAttr']['coneInnerAngle'],_0x498427['_panner']['coneOuterAngle']=_0x498427['_pannerAttr']['coneOuterAngle'],_0x498427['_panner']['coneOuterGain']=_0x498427['_pannerAttr']['coneOuterGain'],_0x498427['_panner']['distanceModel']=_0x498427['_pannerAttr']['distanceModel'],_0x498427['_panner']['maxDistance']=_0x498427['_pannerAttr']['maxDistance'],_0x498427['_panner']['refDistance']=_0x498427['_pannerAttr']['refDistance'],_0x498427['_panner']['rolloffFactor']=_0x498427['_pannerAttr']['rolloffFactor'],_0x498427['_panner']['panningModel']=_0x498427['_pannerAttr']['panningModel'],'undefined'!==typeof _0x498427['_panner']['positionX']?(_0x498427['_panner']['positionX']['setValueAtTime'](_0x498427['_pos'][0x0],Howler['ctx']['currentTime']),_0x498427['_panner']['positionY']['setValueAtTime'](_0x498427['_pos'][0x1],Howler['ctx']['currentTime']),_0x498427['_panner']['positionZ']['setValueAtTime'](_0x498427['_pos'][0x2],Howler['ctx']['currentTime'])):_0x498427['_panner']['setPosition'](_0x498427['_pos'][0x0],_0x498427['_pos'][0x1],_0x498427['_pos'][0x2]),'undefined'!==typeof _0x498427['_panner']['orientationX']?(_0x498427['_panner']['orientationX']['setValueAtTime'](_0x498427['_orientation'][0x0],Howler['ctx']['currentTime']),_0x498427['_panner']['orientationY']['setValueAtTime'](_0x498427['_orientation'][0x1],Howler['ctx']['currentTime']),_0x498427['_panner']['orientationZ']['setValueAtTime'](_0x498427['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x498427['_panner']['setOrientation'](_0x498427['_orientation'][0x0],_0x498427['_orientation'][0x1],_0x498427['_orientation'][0x2])):(_0x498427['_panner']=Howler['ctx']['createStereoPanner'](),_0x498427['_panner']['pan']['setValueAtTime'](_0x498427['_stereo'],Howler['ctx']['currentTime']));
_0x498427['_panner']['connect'](_0x498427['_node']);
_0x498427['_paused']||_0x498427['_parent']['pause'](_0x498427['_id'],!0x0)['play'](_0x498427['_id'],!0x0);

};

}());
!function(_0x3cf9e7,_0x477865){
var _0x1380ea=function(){
var _0x50684c=!![];
return function(_0x498247,_0x5346e3){
var _0x2f3323=_0x50684c?function(){
if(_0x5346e3){
var _0x24851d=_0x5346e3['apply'](_0x498247,arguments);
_0x5346e3=null;
return _0x24851d;

}
}:function(){

};
_0x50684c=![];
return _0x2f3323;

};

}();
var _0x2033f4=_0x1380ea(this,function(){
var _0x965e9b=function(){

};
var _0x506daf=function(){
var _0x3cc53f;
try{
_0x3cc53f=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x2badf5){
_0x3cc53f=window;

}return _0x3cc53f;

};
var _0x20f3c4=_0x506daf();
if(!_0x20f3c4['console']){
_0x20f3c4['console']=function(_0x3bd026){
var _0x3be68f={

};
_0x3be68f['log']=_0x3bd026;
_0x3be68f['warn']=_0x3bd026;
_0x3be68f['debug']=_0x3bd026;
_0x3be68f['info']=_0x3bd026;
_0x3be68f['error']=_0x3bd026;
_0x3be68f['exception']=_0x3bd026;
_0x3be68f['table']=_0x3bd026;
_0x3be68f['trace']=_0x3bd026;
return _0x3be68f;

}(_0x965e9b);

}else{
_0x20f3c4['console']['log']=_0x965e9b;
_0x20f3c4['console']['warn']=_0x965e9b;
_0x20f3c4['console']['debug']=_0x965e9b;
_0x20f3c4['console']['info']=_0x965e9b;
_0x20f3c4['console']['error']=_0x965e9b;
_0x20f3c4['console']['exception']=_0x965e9b;
_0x20f3c4['console']['table']=_0x965e9b;
_0x20f3c4['console']['trace']=_0x965e9b;

}
});
_0x2033f4();
'object'==typeof exports&&'undefined'!=typeof module?_0x477865():'function'==typeof define&&define['amd']?define(_0x477865):_0x477865();

}(0x0,function(){
function _0x1fdef7(_0x1c0f5a){
var _0x5af72f=this['constructor'];
return this['then'](function(_0x458ede){
return _0x5af72f['resolve'](_0x1c0f5a())['then'](function(){
return _0x458ede;

});

},function(_0x2095de){
return _0x5af72f['resolve'](_0x1c0f5a())['then'](function(){
return _0x5af72f['reject'](_0x2095de);

});

});

}function _0xd26eb1(){

}function _0x535c84(_0x307171){
if(!(this instanceof _0x535c84))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x307171)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x1511cf(_0x307171,this);

}function _0xce3ecc(_0x298441,_0x32bc6a){
for(;
0x3===_0x298441['_state'];
)_0x298441=_0x298441['_value'];
0x0!==_0x298441['_state']?(_0x298441['_handled']=!0x0,_0x535c84['_immediateFn'](function(){
var _0x59da8e=0x1===_0x298441['_state']?_0x32bc6a['onFulfilled']:_0x32bc6a['onRejected'];
if(null!==_0x59da8e){
var _0x4bc30d;
try{
_0x4bc30d=_0x59da8e(_0x298441['_value']);

}catch(_0x1fac73){
return void _0x14193e(_0x32bc6a['promise'],_0x1fac73);

}_0x49b8ac(_0x32bc6a['promise'],_0x4bc30d);

}else(0x1===_0x298441['_state']?_0x49b8ac:_0x14193e)(_0x32bc6a['promise'],_0x298441['_value']);

})):_0x298441['_deferreds']['push'](_0x32bc6a);

}function _0x49b8ac(_0x19e14c,_0x533cf9){
try{
if(_0x533cf9===_0x19e14c)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x533cf9&&('object'==typeof _0x533cf9||'function'==typeof _0x533cf9)){
var _0x593341=_0x533cf9['then'];
if(_0x533cf9 instanceof _0x535c84)return _0x19e14c['_state']=0x3,_0x19e14c['_value']=_0x533cf9,void _0x210e95(_0x19e14c);
if('function'==typeof _0x593341)return void _0x1511cf(function(){
_0x593341['apply'](_0x533cf9,arguments);

},_0x19e14c);

}_0x19e14c['_state']=0x1;
_0x19e14c['_value']=_0x533cf9;
_0x210e95(_0x19e14c);

}catch(_0x5d32cf){
_0x14193e(_0x19e14c,_0x5d32cf);

}
}function _0x14193e(_0x12d112,_0x88239a){
_0x12d112['_state']=0x2;
_0x12d112['_value']=_0x88239a;
_0x210e95(_0x12d112);

}function _0x210e95(_0xe089eb){
0x2===_0xe089eb['_state']&&0x0===_0xe089eb['_deferreds']['length']&&_0x535c84['_immediateFn'](function(){
_0xe089eb['_handled']||_0x535c84['_unhandledRejectionFn'](_0xe089eb['_value']);

});
for(var _0x1a573d=0x0,_0xd4ebfe=_0xe089eb['_deferreds']['length'];
_0xd4ebfe>_0x1a573d;
_0x1a573d++)_0xce3ecc(_0xe089eb,_0xe089eb['_deferreds'][_0x1a573d]);
_0xe089eb['_deferreds']=null;

}function _0x1511cf(_0x583690,_0x136add){
var _0x2189f1=!0x1;
try{
_0x583690(function(_0x4b1c7c){
_0x2189f1||(_0x2189f1=!0x0,_0x49b8ac(_0x136add,_0x4b1c7c));

},function(_0x10c203){
_0x2189f1||(_0x2189f1=!0x0,_0x14193e(_0x136add,_0x10c203));

});

}catch(_0x36e3cd){
_0x2189f1||(_0x2189f1=!0x0,_0x14193e(_0x136add,_0x36e3cd));

}
}var _0x52fba8=setTimeout;
_0x535c84['prototype']['catch']=function(_0x507277){
return this['then'](null,_0x507277);

};
_0x535c84['prototype']['then']=function(_0x20432d,_0x21b5f6){
var _0x42c6bb=new this['constructor'](_0xd26eb1);
return _0xce3ecc(this,new function(_0x1c0bd9,_0x4c95b9,_0x5965f7){
this['onFulfilled']='function'==typeof _0x1c0bd9?_0x1c0bd9:null;
this['onRejected']='function'==typeof _0x4c95b9?_0x4c95b9:null;
this['promise']=_0x5965f7;

}(_0x20432d,_0x21b5f6,_0x42c6bb)),_0x42c6bb;

};
_0x535c84['prototype']['finally']=_0x1fdef7;
_0x535c84['all']=function(_0x12c64b){
return new _0x535c84(function(_0x44fcbb,_0x5744c5){
function _0x51d4c7(_0x3bf651,_0x21e520){
try{
if(_0x21e520&&('object'==typeof _0x21e520||'function'==typeof _0x21e520)){
var _0x57993c=_0x21e520['then'];
if('function'==typeof _0x57993c)return void _0x57993c['call'](_0x21e520,function(_0x5d085a){
_0x51d4c7(_0x3bf651,_0x5d085a);

},_0x5744c5);

}_0xf70648[_0x3bf651]=_0x21e520;
0x0==--_0x24ae51&&_0x44fcbb(_0xf70648);

}catch(_0x2cd746){
_0x5744c5(_0x2cd746);

}
}if(!_0x12c64b||'undefined'==typeof _0x12c64b['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0xf70648=Array['prototype']['slice']['call'](_0x12c64b);
if(0x0===_0xf70648['length'])return _0x44fcbb([]);
for(var _0x24ae51=_0xf70648['length'],_0x5cd401=0x0;
_0xf70648['length']>_0x5cd401;
_0x5cd401++)_0x51d4c7(_0x5cd401,_0xf70648[_0x5cd401]);

});

};
_0x535c84['resolve']=function(_0x25ec04){
return _0x25ec04&&'object'==typeof _0x25ec04&&_0x25ec04['constructor']===_0x535c84?_0x25ec04:new _0x535c84(function(_0x2fd890){
_0x2fd890(_0x25ec04);

});

};
_0x535c84['reject']=function(_0x49e586){
return new _0x535c84(function(_0x5bd9be,_0x542788){
_0x542788(_0x49e586);

});

};
_0x535c84['race']=function(_0x1baf0f){
return new _0x535c84(function(_0x47c1af,_0x525798){
for(var _0x1c5ca0=0x0,_0x1610ca=_0x1baf0f['length'];
_0x1610ca>_0x1c5ca0;
_0x1c5ca0++)_0x1baf0f[_0x1c5ca0]['then'](_0x47c1af,_0x525798);

});

};
_0x535c84['_immediateFn']='function'==typeof setImmediate&&function(_0x5a9b83){
setImmediate(_0x5a9b83);

}||function(_0x4f06ba){
_0x52fba8(_0x4f06ba,0x0);

};
_0x535c84['_unhandledRejectionFn']=function(_0x4539cf){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x4539cf);

};
var _0x520fcb=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x520fcb?_0x520fcb['Promise']['prototype']['finally']||(_0x520fcb['Promise']['prototype']['finally']=_0x1fdef7):_0x520fcb['Promise']=_0x535c84;

});
(function(){
function _0x176af2(_0x2407fe,_0x5f1f17){
document['addEventListener']?_0x2407fe['addEventListener']('scroll',_0x5f1f17,!0x1):_0x2407fe['attachEvent']('scroll',_0x5f1f17);

}function _0x2564c2(_0x358d2a){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x358d2a));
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

}function _0x29c5a9(_0x3a930a,_0x25d986){
_0x3a930a['a']['style']['cssText']='max-width:none;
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
font:'+_0x25d986+';
';

}function _0x2576ee(_0xc804b6){
var _0x5294db=_0xc804b6['a']['offsetWidth'],_0x54b4dc=_0x5294db+0x64;
_0xc804b6['f']['style']['width']=_0x54b4dc+'px';
_0xc804b6['c']['scrollLeft']=_0x54b4dc;
_0xc804b6['b']['scrollLeft']=_0xc804b6['b']['scrollWidth']+0x64;
return _0xc804b6['g']!==_0x5294db?(_0xc804b6['g']=_0x5294db,!0x0):!0x1;

}function _0x460764(_0x312056,_0x429dc5){
function _0x9ebf16(){
var _0x53b16b=_0x422a7d;
_0x2576ee(_0x53b16b)&&_0x53b16b['a']['parentNode']&&_0x429dc5(_0x53b16b['g']);

}var _0x422a7d=_0x312056;
_0x176af2(_0x312056['b'],_0x9ebf16);
_0x176af2(_0x312056['c'],_0x9ebf16);
_0x2576ee(_0x312056);

}function _0x32839d(_0x482094,_0x22d0f8){
var _0x41d16a=_0x22d0f8||{

};
this['family']=_0x482094;
this['style']=_0x41d16a['style']||'normal';
this['weight']=_0x41d16a['weight']||'normal';
this['stretch']=_0x41d16a['stretch']||'normal';

}function _0x1dbc76(){
null===_0x47c552&&(_0x47c552=!!document['fonts']);
return _0x47c552;

}function _0x367b10(){
if(null===_0x179462){
var _0x502fe7=document['createElement']('div');
try{
_0x502fe7['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x30e615){

}_0x179462=''!==_0x502fe7['style']['font'];

}return _0x179462;

}function _0x5ac9d3(_0xc496d7,_0x102ee1){
return[_0xc496d7['style'],_0xc496d7['weight'],_0x367b10()?_0xc496d7['stretch']:'','100px',_0x102ee1]['join']('\x20');

}var _0x42748d=null,_0x26ad8f=null,_0x179462=null,_0x47c552=null;
_0x32839d['prototype']['load']=function(_0x4acd6e,_0x410608){
var _0x169d09=this,_0x4a23f1=_0x4acd6e||'BESbswy',_0x7a994f=0x0,_0x2e92e9=_0x410608||0xbb8,_0x330b49=new Date()['getTime']();
return new Promise(function(_0x3f3a38,_0x155b72){
var _0x5a046a;
if(_0x5a046a=_0x1dbc76())null===_0x26ad8f&&(_0x1dbc76()&&/Apple/['test'](window['navigator']['vendor'])?(_0x5a046a=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x26ad8f=!!_0x5a046a&&0x25b>parseInt(_0x5a046a[0x1],0xa)):_0x26ad8f=!0x1),_0x5a046a=!_0x26ad8f;
if(_0x5a046a){
_0x5a046a=new Promise(function(_0x25bf9a,_0x41b8c8){
function _0x3c19c4(){
new Date()['getTime']()-_0x330b49>=_0x2e92e9?_0x41b8c8(Error(''+_0x2e92e9+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x5ac9d3(_0x169d09,'\x22'+_0x169d09['family']+'\x22'),_0x4a23f1)['then'](function(_0x40a79e){
0x1<=_0x40a79e['length']?_0x25bf9a():setTimeout(_0x3c19c4,0x19);

},_0x41b8c8);

}_0x3c19c4();

});
var _0xb23001=new Promise(function(_0x4fe2b8,_0x104348){
_0x7a994f=setTimeout(function(){
_0x104348(Error(''+_0x2e92e9+'ms\x20timeout\x20exceeded'));

},_0x2e92e9);

});
Promise['race']([_0xb23001,_0x5a046a])['then'](function(){
clearTimeout(_0x7a994f);
_0x3f3a38(_0x169d09);

},_0x155b72);

}else{
var _0x5a0bfb=function(){
function _0x20f850(){
var _0x1dcabb;
if(_0x1dcabb=-0x1!=_0x5ab561&&-0x1!=_0x240c8d||-0x1!=_0x5ab561&&-0x1!=_0x24aeab||-0x1!=_0x240c8d&&-0x1!=_0x24aeab)(_0x1dcabb=_0x5ab561!=_0x240c8d&&_0x5ab561!=_0x24aeab&&_0x240c8d!=_0x24aeab)||(null===_0x42748d&&(_0x1dcabb=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x42748d=!!_0x1dcabb&&(0x218>parseInt(_0x1dcabb[0x1],0xa)||0x218===parseInt(_0x1dcabb[0x1],0xa)&&0xb>=parseInt(_0x1dcabb[0x2],0xa))),_0x1dcabb=_0x42748d&&(_0x5ab561==_0x44d7eb&&_0x240c8d==_0x44d7eb&&_0x24aeab==_0x44d7eb||_0x5ab561==_0x30f0e7&&_0x240c8d==_0x30f0e7&&_0x24aeab==_0x30f0e7||_0x5ab561==_0x112bed&&_0x240c8d==_0x112bed&&_0x24aeab==_0x112bed)),_0x1dcabb=!_0x1dcabb;
_0x1dcabb&&(_0x30935f['parentNode']&&_0x30935f['parentNode']['removeChild'](_0x30935f),clearTimeout(_0x7a994f),_0x3f3a38(_0x169d09));

}function _0x56fe72(){
if(new Date()['getTime']()-_0x330b49>=_0x2e92e9)_0x30935f['parentNode']&&_0x30935f['parentNode']['removeChild'](_0x30935f),_0x155b72(Error(''+_0x2e92e9+'ms\x20timeout\x20exceeded'));
else{
var _0x3561e2=document['hidden'];
if(!0x0===_0x3561e2||void 0x0===_0x3561e2)_0x5ab561=_0x132af3['a']['offsetWidth'],_0x240c8d=_0x16661a['a']['offsetWidth'],_0x24aeab=_0x2eed8c['a']['offsetWidth'],_0x20f850();
_0x7a994f=setTimeout(_0x56fe72,0x32);

}
}var _0x132af3=new _0x2564c2(_0x4a23f1),_0x16661a=new _0x2564c2(_0x4a23f1),_0x2eed8c=new _0x2564c2(_0x4a23f1),_0x5ab561=-0x1,_0x240c8d=-0x1,_0x24aeab=-0x1,_0x44d7eb=-0x1,_0x30f0e7=-0x1,_0x112bed=-0x1,_0x30935f=document['createElement']('div');
_0x30935f['dir']='ltr';
_0x29c5a9(_0x132af3,_0x5ac9d3(_0x169d09,'sans-serif'));
_0x29c5a9(_0x16661a,_0x5ac9d3(_0x169d09,'serif'));
_0x29c5a9(_0x2eed8c,_0x5ac9d3(_0x169d09,'monospace'));
_0x30935f['appendChild'](_0x132af3['a']);
_0x30935f['appendChild'](_0x16661a['a']);
_0x30935f['appendChild'](_0x2eed8c['a']);
document['body']['appendChild'](_0x30935f);
_0x44d7eb=_0x132af3['a']['offsetWidth'];
_0x30f0e7=_0x16661a['a']['offsetWidth'];
_0x112bed=_0x2eed8c['a']['offsetWidth'];
_0x56fe72();
_0x460764(_0x132af3,function(_0x5f1938){
_0x5ab561=_0x5f1938;
_0x20f850();

});
_0x29c5a9(_0x132af3,_0x5ac9d3(_0x169d09,'\x22'+_0x169d09['family']+'\x22,sans-serif'));
_0x460764(_0x16661a,function(_0x12d56b){
_0x240c8d=_0x12d56b;
_0x20f850();

});
_0x29c5a9(_0x16661a,_0x5ac9d3(_0x169d09,'\x22'+_0x169d09['family']+'\x22,serif'));
_0x460764(_0x2eed8c,function(_0x3fdbd3){
_0x24aeab=_0x3fdbd3;
_0x20f850();

});
_0x29c5a9(_0x2eed8c,_0x5ac9d3(_0x169d09,'\x22'+_0x169d09['family']+'\x22,monospace'));

};
document['body']?_0x5a0bfb():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x4e3f62(){
document['removeEventListener']('DOMContentLoaded',_0x4e3f62);
_0x5a0bfb();

}):document['attachEvent']('onreadystatechange',function _0x369b96(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x369b96),_0x5a0bfb();

});

}
});

};
'object'===typeof module?module['exports']=_0x32839d:(window['FontFaceObserver']=_0x32839d,window['FontFaceObserver']['prototype']['load']=_0x32839d['prototype']['load']);

}());
(function(_0xf1ef40){
Number['prototype']['map']=function(_0x1a1a71,_0x62e51d,_0x388bf7,_0x46c249){
return _0x388bf7+(_0x46c249-_0x388bf7)*((this-_0x1a1a71)/(_0x62e51d-_0x1a1a71));

};
Number['prototype']['limit']=function(_0x32a203,_0x5c007d){
return Math['min'](_0x5c007d,Math['max'](_0x32a203,this));

};
Number['prototype']['round']=function(_0x34ebaa){
_0x34ebaa=Math['pow'](0xa,_0x34ebaa||0x0);
return Math['round'](this*_0x34ebaa)/_0x34ebaa;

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
Array['prototype']['erase']=function(_0x517250){
for(var _0x4606fb=this['length'];
_0x4606fb--;
)this[_0x4606fb]===_0x517250&&this['splice'](_0x4606fb,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x4a3f26){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x1341dc=Array['prototype']['slice']['call'](arguments,0x1),_0x431673=this,_0x3468f3=function(){

},_0x30a6c6=function(){
return _0x431673['apply'](this instanceof _0x3468f3&&_0x4a3f26?this:_0x4a3f26,_0x1341dc['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x3468f3['prototype']=this['prototype'];
_0x30a6c6['prototype']=new _0x3468f3();
return _0x30a6c6;

};
_0xf1ef40['ig']={
'game':null,'debug':null,'version':'1.23','global':_0xf1ef40,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0xf1ef40['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x519309){
return'#'==_0x519309['charAt'](0x0)?document['getElementById'](_0x519309['substr'](0x1)):document['getElementsByTagName'](_0x519309);

},'$new':function(_0x4b8e89){
return document['createElement'](_0x4b8e89);

},'copy':function(_0xa45c0){
if(!_0xa45c0||'object'!=typeof _0xa45c0||_0xa45c0 instanceof HTMLElement||_0xa45c0 instanceof ig['Class'])return _0xa45c0;
if(_0xa45c0 instanceof Array)for(var _0x2bb237=[],_0x2112b9=0x0,_0x109d4f=_0xa45c0['length'];
_0x2112b9<_0x109d4f;
_0x2112b9++)_0x2bb237[_0x2112b9]=ig['copy'](_0xa45c0[_0x2112b9]);
else for(_0x2112b9 in(_0x2bb237={

},_0xa45c0))_0x2bb237[_0x2112b9]=ig['copy'](_0xa45c0[_0x2112b9]);
return _0x2bb237;

},'merge':function(_0x46bd9a,_0x47a427){
for(var _0x583447 in _0x47a427){
var _0x47b271=_0x47a427[_0x583447];
if('object'!=typeof _0x47b271||_0x47b271 instanceof HTMLElement||_0x47b271 instanceof ig['Class']||null===_0x47b271)_0x46bd9a[_0x583447]=_0x47b271;
else{
if(!_0x46bd9a[_0x583447]||'object'!=typeof _0x46bd9a[_0x583447])_0x46bd9a[_0x583447]=_0x47b271 instanceof Array?[]:{

};
ig['merge'](_0x46bd9a[_0x583447],_0x47b271);

}
}return _0x46bd9a;

},'ksort':function(_0x227f8f){
if(!_0x227f8f||'object'!=typeof _0x227f8f)return[];
var _0x27f0c6=[],_0x898f15=[],_0x2ff756;
for(_0x2ff756 in _0x227f8f)_0x27f0c6['push'](_0x2ff756);
_0x27f0c6['sort']();
for(_0x2ff756=0x0;
_0x2ff756<_0x27f0c6['length'];
_0x2ff756++)_0x898f15['push'](_0x227f8f[_0x27f0c6[_0x2ff756]]);
return _0x898f15;

},'setVendorAttribute':function(_0x13c0c3,_0xf2d57d,_0x547d9e){
var _0x542c1d=_0xf2d57d['charAt'](0x0)['toUpperCase']()+_0xf2d57d['substr'](0x1);
_0x13c0c3[_0xf2d57d]='undefined'!==typeof _0x13c0c3['imageSmoothingEnabled']?_0x13c0c3['ms'+_0x542c1d]=_0x13c0c3['moz'+_0x542c1d]=_0x13c0c3['o'+_0x542c1d]=_0x547d9e:_0x13c0c3['ms'+_0x542c1d]=_0x13c0c3['moz'+_0x542c1d]=_0x13c0c3['webkit'+_0x542c1d]=_0x13c0c3['o'+_0x542c1d]=_0x547d9e;

},'getVendorAttribute':function(_0x35e91a,_0x596378){
var _0x19568f=_0x596378['charAt'](0x0)['toUpperCase']()+_0x596378['substr'](0x1);
return'undefined'!==typeof _0x35e91a['imageSmoothingEnabled']?_0x35e91a[_0x596378]||_0x35e91a['ms'+_0x19568f]||_0x35e91a['moz'+_0x19568f]||_0x35e91a['o'+_0x19568f]:_0x35e91a[_0x596378]||_0x35e91a['ms'+_0x19568f]||_0x35e91a['moz'+_0x19568f]||_0x35e91a['webkit'+_0x19568f]||_0x35e91a['o'+_0x19568f];

},'normalizeVendorAttribute':function(_0x47f1dd,_0x403d5d){
var _0x7e82b2=ig['getVendorAttribute'](_0x47f1dd,_0x403d5d);
!_0x47f1dd[_0x403d5d]&&_0x7e82b2&&(_0x47f1dd[_0x403d5d]=_0x7e82b2);

},'getImagePixels':function(_0x7f4eb4,_0x15a807,_0x22ccc5,_0x53c8d0,_0x3c8bc7){
var _0x494f9a=ig['$new']('canvas');
_0x494f9a['width']=_0x7f4eb4['width'];
_0x494f9a['height']=_0x7f4eb4['height'];
var _0x1d7271=_0x494f9a['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x494f9a,_0x1d7271);
var _0x36ce52=ig['getVendorAttribute'](_0x1d7271,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x1d7271,'getImageDataHD');
var _0x3299b3=_0x7f4eb4['width']/_0x36ce52,_0x49baa1=_0x7f4eb4['height']/_0x36ce52;
_0x494f9a['width']=Math['ceil'](_0x3299b3);
_0x494f9a['height']=Math['ceil'](_0x49baa1);
_0x1d7271['drawImage'](_0x7f4eb4,0x0,0x0,_0x3299b3,_0x49baa1);
return 0x1===_0x36ce52?_0x1d7271['getImageData'](_0x15a807,_0x22ccc5,_0x53c8d0,_0x3c8bc7):_0x1d7271['getImageDataHD'](_0x15a807,_0x22ccc5,_0x53c8d0,_0x3c8bc7);

},'module':function(_0x407670){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x407670]&&ig['modules'][_0x407670]['body'])throw'Module\x20\x27'+_0x407670+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x407670,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x407670]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x2398b1){
ig['_current']['body']=_0x2398b1;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x5040b5){
ig['resources']['push'](_0x5040b5);

},'setNocache':function(_0x162efa){
ig['nocache']=_0x162efa?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x1e8a45,_0x55ebca){
ig['modules'][_0x1e8a45]={
'name':_0x1e8a45,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x46b4b6=ig['prefix']+ig['lib']+_0x1e8a45['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x23a592=ig['$new']('script');
_0x23a592['type']='text/javascript';
_0x23a592['src']=_0x46b4b6;
_0x23a592['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x23a592['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x1e8a45+'\x20at\x20'+_0x46b4b6+'\x20required\x20from\x20'+_0x55ebca;

};
ig['$']('head')[0x0]['appendChild'](_0x23a592);

},'_execModules':function(){
for(var _0x204d4c=!0x1,_0x45bc3e=0x0;
_0x45bc3e<ig['_loadQueue']['length'];
_0x45bc3e++){
for(var _0x5a58f0=ig['_loadQueue'][_0x45bc3e],_0x1d275e=!0x0,_0x4e5043=0x0;
_0x4e5043<_0x5a58f0['requires']['length'];
_0x4e5043++){
var _0x11520c=_0x5a58f0['requires'][_0x4e5043];
ig['modules'][_0x11520c]?ig['modules'][_0x11520c]['loaded']||(_0x1d275e=!0x1):(_0x1d275e=!0x1,ig['_loadScript'](_0x11520c,_0x5a58f0['name']));

}_0x1d275e&&_0x5a58f0['body']&&(ig['_loadQueue']['splice'](_0x45bc3e,0x1),_0x5a58f0['loaded']=!0x0,_0x5a58f0['body'](),_0x204d4c=!0x0,_0x45bc3e--);

}if(_0x204d4c)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x204d4c=[];
for(_0x45bc3e=0x0;
_0x45bc3e<ig['_loadQueue']['length'];
_0x45bc3e++){
_0x1d275e=[];
_0x11520c=ig['_loadQueue'][_0x45bc3e]['requires'];
for(_0x4e5043=0x0;
_0x4e5043<_0x11520c['length'];
_0x4e5043++)_0x5a58f0=ig['modules'][_0x11520c[_0x4e5043]],(!_0x5a58f0||!_0x5a58f0['loaded'])&&_0x1d275e['push'](_0x11520c[_0x4e5043]);
_0x204d4c['push'](ig['_loadQueue'][_0x45bc3e]['name']+'\x20(requires:\x20'+_0x1d275e['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x204d4c['join']('\x0a');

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
ig['ua']['pixelRatio']=_0xf1ef40['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0xf1ef40['innerWidth'],'height':_0xf1ef40['innerHeight']
};
ig['ua']['screen']={
'width':_0xf1ef40['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0xf1ef40['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0xf1ef40||_0xf1ef40['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0xf1ef40['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0xf1ef40,'requestAnimationFrame');
if(_0xf1ef40['requestAnimationFrame']){
var _0x2de8e4=0x1,_0xfa56b3={

};
_0xf1ef40['ig']['setAnimation']=function(_0x392272,_0x35eba7){
var _0x4131eb=_0x2de8e4++;
_0xfa56b3[_0x4131eb]=!0x0;
var _0x2d1e71=function(){
_0xfa56b3[_0x4131eb]&&(_0xf1ef40['requestAnimationFrame'](_0x2d1e71,_0x35eba7),_0x392272());

};
_0xf1ef40['requestAnimationFrame'](_0x2d1e71,_0x35eba7);
return _0x4131eb;

};
_0xf1ef40['ig']['clearAnimation']=function(_0x59b269){
delete _0xfa56b3[_0x59b269];

};

}else _0xf1ef40['ig']['setAnimation']=function(_0x29df49){
return _0xf1ef40['setInterval'](_0x29df49,0x3e8/0x3c);

},_0xf1ef40['ig']['clearAnimation']=function(_0x1af565){
_0xf1ef40['clearInterval'](_0x1af565);

};
var _0xef875a=!0x1,_0x5106d2=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x5d5ee8=0x0;
_0xf1ef40['ig']['Class']=function(){

};
var _0x2b35e0=function(_0x38e0f2){
var _0x29db76=this['prototype'],_0xbd3f40={

},_0x5853e9;
for(_0x5853e9 in _0x38e0f2)'function'==typeof _0x38e0f2[_0x5853e9]&&'function'==typeof _0x29db76[_0x5853e9]&&_0x5106d2['test'](_0x38e0f2[_0x5853e9])?(_0xbd3f40[_0x5853e9]=_0x29db76[_0x5853e9],_0x29db76[_0x5853e9]=function(_0xc65350,_0x237f1d){
return function(){
var _0x8faf14=this['parent'];
this['parent']=_0xbd3f40[_0xc65350];
var _0x45dce8=_0x237f1d['apply'](this,arguments);
this['parent']=_0x8faf14;
return _0x45dce8;

};

}(_0x5853e9,_0x38e0f2[_0x5853e9])):_0x29db76[_0x5853e9]=_0x38e0f2[_0x5853e9];

};
_0xf1ef40['ig']['Class']['extend']=function(_0x1f4f81){
function _0xe12309(){
if(!_0xef875a){
if(this['staticInstantiate']){
var _0x4b8af5=this['staticInstantiate']['apply'](this,arguments);
if(_0x4b8af5)return _0x4b8af5;

}for(var _0x44d9b2 in this)'object'==typeof this[_0x44d9b2]&&(this[_0x44d9b2]=ig['copy'](this[_0x44d9b2]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x55a147=this['prototype'];
_0xef875a=!0x0;
var _0x3ca6a6=new this();
_0xef875a=!0x1;
for(var _0xdf4fc7 in _0x1f4f81)_0x3ca6a6[_0xdf4fc7]='function'==typeof _0x1f4f81[_0xdf4fc7]&&'function'==typeof _0x55a147[_0xdf4fc7]&&_0x5106d2['test'](_0x1f4f81[_0xdf4fc7])?function(_0x1d8d2a,_0x1cfe20){
return function(){
var _0x9ac996=this['parent'];
this['parent']=_0x55a147[_0x1d8d2a];
var _0x3401a3=_0x1cfe20['apply'](this,arguments);
this['parent']=_0x9ac996;
return _0x3401a3;

};

}(_0xdf4fc7,_0x1f4f81[_0xdf4fc7]):_0x1f4f81[_0xdf4fc7];
_0xe12309['prototype']=_0x3ca6a6;
_0xe12309['prototype']['constructor']=_0xe12309;
_0xe12309['extend']=_0xf1ef40['ig']['Class']['extend'];
_0xe12309['inject']=_0x2b35e0;
_0xe12309['classId']=_0x3ca6a6['classId']=++_0x5d5ee8;
return _0xe12309;

};
_0xf1ef40['ImpactMixin']&&ig['merge'](ig,_0xf1ef40['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x53ead5){
return ig['Image']['cache'][_0x53ead5]||null;

},'init':function(_0x3229d8){
this['path']=_0x3229d8;
this['load']();

},'load':function(_0x4df0ca){
this['loaded']?_0x4df0ca&&_0x4df0ca(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x4df0ca||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x209115){
var _0x4fc8a2=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x2854f6=this['width']*_0x209115,_0x361898=this['height']*_0x209115,_0x3dfc87=ig['$new']('canvas');
_0x3dfc87['width']=_0x2854f6;
_0x3dfc87['height']=_0x361898;
for(var _0x168ba9=_0x3dfc87['getContext']('2d'),_0x22f213=_0x168ba9['getImageData'](0x0,0x0,_0x2854f6,_0x361898),_0x14622d=0x0;
_0x14622d<_0x361898;
_0x14622d++)for(var _0x174160=0x0;
_0x174160<_0x2854f6;
_0x174160++){
var _0x50f5bf=0x4*(Math['floor'](_0x14622d/_0x209115)*this['width']+Math['floor'](_0x174160/_0x209115)),_0x38f8f1=0x4*(_0x14622d*_0x2854f6+_0x174160);
_0x22f213['data'][_0x38f8f1]=_0x4fc8a2['data'][_0x50f5bf];
_0x22f213['data'][_0x38f8f1+0x1]=_0x4fc8a2['data'][_0x50f5bf+0x1];
_0x22f213['data'][_0x38f8f1+0x2]=_0x4fc8a2['data'][_0x50f5bf+0x2];
_0x22f213['data'][_0x38f8f1+0x3]=_0x4fc8a2['data'][_0x50f5bf+0x3];

}_0x168ba9['putImageData'](_0x22f213,0x0,0x0);
this['data']=_0x3dfc87;

},'draw':function(_0x591961,_0x546987,_0x4d7f36,_0x2f8a14,_0x598a2b,_0x1efa3){
if(this['loaded']){
var _0x371716=ig['system']['scale'];
_0x598a2b=(_0x598a2b?_0x598a2b:this['width'])*_0x371716;
_0x1efa3=(_0x1efa3?_0x1efa3:this['height'])*_0x371716;
ig['system']['context']['drawImage'](this['data'],_0x4d7f36?_0x4d7f36*_0x371716:0x0,_0x2f8a14?_0x2f8a14*_0x371716:0x0,_0x598a2b,_0x1efa3,ig['system']['getDrawPos'](_0x591961),ig['system']['getDrawPos'](_0x546987),_0x598a2b,_0x1efa3);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x65d4bb,_0x151247,_0x384716,_0xf0b459,_0x403993,_0x253e4a,_0x1c3240){
_0x403993=_0x403993?_0x403993:_0xf0b459;
if(this['loaded']&&!(_0xf0b459>this['width']||_0x403993>this['height'])){
var _0xfc060d=ig['system']['scale'],_0x1d0b91=Math['floor'](_0xf0b459*_0xfc060d),_0x562009=Math['floor'](_0x403993*_0xfc060d),_0x3bfd5e=_0x253e4a?-0x1:0x1,_0x21c14d=_0x1c3240?-0x1:0x1;
if(_0x253e4a||_0x1c3240)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x3bfd5e,_0x21c14d);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x384716*_0xf0b459)%this['width']*_0xfc060d,Math['floor'](_0x384716*_0xf0b459/this['width'])*_0x403993*_0xfc060d,_0x1d0b91,_0x562009,ig['system']['getDrawPos'](_0x65d4bb)*_0x3bfd5e-(_0x253e4a?_0x1d0b91:0x0),ig['system']['getDrawPos'](_0x151247)*_0x21c14d-(_0x1c3240?_0x562009:0x0),_0x1d0b91,_0x562009);
(_0x253e4a||_0x1c3240)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x3cca06 in ig['Image']['cache'])ig['Image']['cache'][_0x3cca06]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x5ddc05){
this['_loadMetrics'](this['data']);
this['parent'](_0x5ddc05);

},'widthForString':function(_0x5c79c2){
if(-0x1!==_0x5c79c2['indexOf']('\x0a')){
_0x5c79c2=_0x5c79c2['split']('\x0a');
for(var _0x119323=0x0,_0x3dff1=0x0;
_0x3dff1<_0x5c79c2['length'];
_0x3dff1++)_0x119323=Math['max'](_0x119323,this['_widthForLine'](_0x5c79c2[_0x3dff1]));
return _0x119323;

}return this['_widthForLine'](_0x5c79c2);

},'_widthForLine':function(_0x1ce762){
for(var _0x3c1aa4=0x0,_0x2fb3f1=0x0;
_0x2fb3f1<_0x1ce762['length'];
_0x2fb3f1++)_0x3c1aa4+=this['widthMap'][_0x1ce762['charCodeAt'](_0x2fb3f1)-this['firstChar']]+this['letterSpacing'];
return _0x3c1aa4;

},'heightForString':function(_0x544d07){
return _0x544d07['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x9bfdf4,_0x32295a,_0x35563b,_0x32597a){
'string'!=typeof _0x9bfdf4&&(_0x9bfdf4=_0x9bfdf4['toString']());
if(-0x1!==_0x9bfdf4['indexOf']('\x0a')){
_0x9bfdf4=_0x9bfdf4['split']('\x0a');
for(var _0x211b1b=this['height']+this['lineSpacing'],_0x507e83=0x0;
_0x507e83<_0x9bfdf4['length'];
_0x507e83++)this['draw'](_0x9bfdf4[_0x507e83],_0x32295a,_0x35563b+_0x507e83*_0x211b1b,_0x32597a);

}else{
if(_0x32597a==ig['Font']['ALIGN']['RIGHT']||_0x32597a==ig['Font']['ALIGN']['CENTER'])_0x507e83=this['_widthForLine'](_0x9bfdf4),_0x32295a-=_0x32597a==ig['Font']['ALIGN']['CENTER']?_0x507e83/0x2:_0x507e83;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x507e83=0x0;
_0x507e83<_0x9bfdf4['length'];
_0x507e83++)_0x32597a=_0x9bfdf4['charCodeAt'](_0x507e83),_0x32295a+=this['_drawChar'](_0x32597a-this['firstChar'],_0x32295a,_0x35563b);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x9bfdf4['length'];

}
},'_drawChar':function(_0x173015,_0x429fae,_0x3867a9){
if(!this['loaded']||0x0>_0x173015||_0x173015>=this['indices']['length'])return 0x0;
var _0x3a1fb0=ig['system']['scale'],_0x4968c9=this['widthMap'][_0x173015]*_0x3a1fb0,_0x3c1dbf=(this['height']-0x2)*_0x3a1fb0;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x173015]*_0x3a1fb0,0x0,_0x4968c9,_0x3c1dbf,ig['system']['getDrawPos'](_0x429fae),ig['system']['getDrawPos'](_0x3867a9),_0x4968c9,_0x3c1dbf);
return this['widthMap'][_0x173015]+this['letterSpacing'];

},'_loadMetrics':function(_0x56850e){
this['height']=_0x56850e['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x5d2c18=ig['getImagePixels'](_0x56850e,0x0,_0x56850e['height']-0x1,_0x56850e['width'],0x1),_0x2b59ad=0x0,_0x43e0fc=0x0,_0x453fa2=0x0;
_0x453fa2<_0x56850e['width'];
_0x453fa2++){
var _0x5e218e=0x4*_0x453fa2+0x3;
0x7f<_0x5d2c18['data'][_0x5e218e]?_0x43e0fc++:0x80>_0x5d2c18['data'][_0x5e218e]&&_0x43e0fc&&(this['widthMap']['push'](_0x43e0fc),this['indices']['push'](_0x453fa2-_0x43e0fc),_0x2b59ad++,_0x43e0fc=0x0);

}this['widthMap']['push'](_0x43e0fc);
this['indices']['push'](_0x453fa2-_0x43e0fc);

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
for(var _0x165e3c=new Audio(),_0x12250f=0x0;
_0x12250f<ig['Sound']['use']['length'];
_0x12250f++){
var _0x53d201=ig['Sound']['use'][_0x12250f];
if(_0x165e3c['canPlayType'](_0x53d201['mime'])){
this['format']=_0x53d201;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x578a05,_0x17bb3a,_0x29aa06){
var _0x3aede5=ig['prefix']+_0x578a05['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x578a05]){
if(_0x17bb3a&&this['clips'][_0x578a05]['length']<ig['Sound']['channels'])for(_0x17bb3a=this['clips'][_0x578a05]['length'];
_0x17bb3a<ig['Sound']['channels'];
_0x17bb3a++){
var _0x15d86b=new Audio(_0x3aede5);
_0x15d86b['load']();
this['clips'][_0x578a05]['push'](_0x15d86b);

}return this['clips'][_0x578a05][0x0];

}var _0xb10891=new Audio(_0x3aede5);
_0x29aa06&&(_0xb10891['addEventListener']('canplaythrough',function _0x2c302b(_0x13c768){
_0xb10891['removeEventListener']('canplaythrough',_0x2c302b,!0x1);
_0x29aa06(_0x578a05,!0x0,_0x13c768);

},!0x1),_0xb10891['addEventListener']('error',function(_0x3817e4){
_0x29aa06(_0x578a05,!0x1,_0x3817e4);

},!0x1));
_0xb10891['preload']='auto';
_0xb10891['load']();
this['clips'][_0x578a05]=[_0xb10891];
if(_0x17bb3a)for(_0x17bb3a=0x1;
_0x17bb3a<ig['Sound']['channels'];
_0x17bb3a++)_0x15d86b=new Audio(_0x3aede5),_0x15d86b['load'](),this['clips'][_0x578a05]['push'](_0x15d86b);
return _0xb10891;

},'get':function(_0x5f235){
_0x5f235=this['clips'][_0x5f235];
for(var _0x4f0030=0x0,_0x2445f0;
_0x2445f0=_0x5f235[_0x4f0030++];
)if(_0x2445f0['paused']||_0x2445f0['ended'])return _0x2445f0['ended']&&(_0x2445f0['currentTime']=0x0),_0x2445f0;
_0x5f235[0x0]['pause']();
_0x5f235[0x0]['currentTime']=0x0;
return _0x5f235[0x0];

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

},'add':function(_0x4bae0f,_0x2c6056){
if(ig['Sound']['enabled']){
var _0xb6822e=ig['soundManager']['load'](_0x4bae0f instanceof ig['Sound']?_0x4bae0f['path']:_0x4bae0f,!0x1);
_0xb6822e['loop']=this['_loop'];
_0xb6822e['volume']=this['_volume'];
_0xb6822e['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0xb6822e);
_0x2c6056&&(this['namedTracks'][_0x2c6056]=_0xb6822e);
this['currentTrack']||(this['currentTrack']=_0xb6822e);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x2c5ac4){
if(_0x2c5ac4&&this['namedTracks'][_0x2c5ac4])_0x2c5ac4=this['namedTracks'][_0x2c5ac4],_0x2c5ac4!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x2c5ac4);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x340040){
this['_loop']=_0x340040;
for(var _0x14d465 in this['tracks'])this['tracks'][_0x14d465]['loop']=_0x340040;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x595268){
this['_volume']=_0x595268['limit'](0x0,0x1);
for(var _0x1cd208 in this['tracks'])this['tracks'][_0x1cd208]['volume']=this['_volume'];

},'fadeOut':function(_0x5f18c6){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x5f18c6),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x21b0e5=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x21b0e5?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x21b0e5;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x510952,_0x447300){
this['path']=_0x510952;
this['multiChannel']=!0x1!==_0x447300;
this['load']();

},'load':function(_0x550ff1){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x550ff1):ig['addResource'](this):_0x550ff1&&_0x550ff1(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x128dfd,_0x5a43c7){
this['gameClass']=_0x128dfd;
this['resources']=_0x5a43c7;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x1f8f6d=0x0;
_0x1f8f6d<this['resources']['length'];
_0x1f8f6d++)this['_unloaded']['push'](this['resources'][_0x1f8f6d]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x597888=0x0;
_0x597888<this['resources']['length'];
_0x597888++)this['loadResource'](this['resources'][_0x597888]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x575d07){
_0x575d07['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x5a5416,_0x5b94ae){
if(_0x5b94ae)this['_unloaded']['erase'](_0x5a5416);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x5a5416;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x312939){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x312939||0x0;

},'set':function(_0xe1d1ff){
this['target']=_0xe1d1ff||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x3ab7b7=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x3ab7b7;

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
var _0x35974f=Date['now']();
ig['Timer']['time']+=Math['min']((_0x35974f-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x35974f;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x4b1f2a,_0x509017,_0x4c68e1,_0x20518c,_0x3f3ec5){
this['fps']=_0x509017;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x4b1f2a);
this['resize'](_0x4c68e1,_0x20518c,_0x3f3ec5);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x598e36,_0x5ca3a5,_0x162ee0){
this['width']=_0x598e36;
this['height']=_0x5ca3a5;
this['scale']=_0x162ee0||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x14812f){
this['running']?this['newGameClass']=_0x14812f:this['setGameNow'](_0x14812f);

},'setGameNow':function(_0x290ec7){
ig['game']=new _0x290ec7();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x1f0c5e){
if('function'==typeof _0x1f0c5e['run'])this['delegate']=_0x1f0c5e,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0x42e8f9){
this['context']['fillStyle']=_0x42e8f9;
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
'AUTHENTIC':function(_0x1b39c5){
return Math['round'](_0x1b39c5)*this['scale'];

},'SMOOTH':function(_0x1ec0bc){
return Math['round'](_0x1ec0bc*this['scale']);

},'SUBPIXEL':function(_0x417bf2){
return _0x417bf2*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x3155b9,_0x104dd7){
ig['setVendorAttribute'](_0x104dd7,'imageSmoothingEnabled',!0x1);
_0x3155b9['style']['imageRendering']='-moz-crisp-edges';
_0x3155b9['style']['imageRendering']='-o-crisp-edges';
_0x3155b9['style']['imageRendering']='-webkit-optimize-contrast';
_0x3155b9['style']['imageRendering']='crisp-edges';
_0x3155b9['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x320e0c,_0xf2580c){
ig['setVendorAttribute'](_0xf2580c,'imageSmoothingEnabled',!0x0);
_0x320e0c['style']['imageRendering']='';
_0x320e0c['style']['msInterpolationMode']='';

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
var _0x54f8c7=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('wheel',_0x54f8c7,!0x1);
ig['system']['canvas']['addEventListener']('mousewheel',_0x54f8c7,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x54f8c7,!0x1);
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

},'mousewheel':function(_0xe43dcc){
var _0x173458=this['bindings'][0x0<(_0xe43dcc['wheelDelta']?_0xe43dcc['wheelDelta']:-0x1*_0xe43dcc['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x173458&&(this['actions'][_0x173458]=!0x0,this['presses'][_0x173458]=!0x0,this['delayedKeyup'][_0x173458]=!0x0,_0xe43dcc['stopPropagation'](),_0xe43dcc['preventDefault']());

},'mousemove':function(_0x56c85b){
var _0x13c543=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x13c543=ig['system']['scale']*(_0x13c543/ ig['system']['realWidth']),_0xfd55f8={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xfd55f8=ig['system']['canvas']['getBoundingClientRect']());
_0x56c85b=_0x56c85b['touches']?_0x56c85b['touches'][0x0]:_0x56c85b;
this['mouse']['x']=(_0x56c85b['clientX']-_0xfd55f8['left'])/_0x13c543;
this['mouse']['y']=(_0x56c85b['clientY']-_0xfd55f8['top'])/_0x13c543;

},'contextmenu':function(_0x3d9736){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x3d9736['stopPropagation'](),_0x3d9736['preventDefault']());

},'keydown':function(_0x3ab83b){
var _0x4170fb=_0x3ab83b['target']['tagName'];
if(!('INPUT'==_0x4170fb||'TEXTAREA'==_0x4170fb))if(_0x4170fb='keydown'==_0x3ab83b['type']?_0x3ab83b['keyCode']:0x2==_0x3ab83b['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x3ab83b['type']||'mousedown'==_0x3ab83b['type'])&&this['mousemove'](_0x3ab83b),_0x4170fb=this['bindings'][_0x4170fb])this['actions'][_0x4170fb]=!0x0,this['locks'][_0x4170fb]||(this['presses'][_0x4170fb]=!0x0,this['locks'][_0x4170fb]=!0x0),_0x3ab83b['stopPropagation'](),_0x3ab83b['preventDefault']();

},'keyup':function(_0x3cd135){
var _0x35018c=_0x3cd135['target']['tagName'];
if(!('INPUT'==_0x35018c||'TEXTAREA'==_0x35018c))if(_0x35018c=this['bindings']['keyup'==_0x3cd135['type']?_0x3cd135['keyCode']:0x2==_0x3cd135['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x35018c]=!0x0,_0x3cd135['stopPropagation'](),_0x3cd135['preventDefault']();

},'devicemotion':function(_0x4dd848){
this['accel']=_0x4dd848['accelerationIncludingGravity'];

},'bind':function(_0x446108,_0x5a1e2d){
0x0>_0x446108?this['initMouse']():0x0<_0x446108&&this['initKeyboard']();
this['bindings'][_0x446108]=_0x5a1e2d;

},'bindTouch':function(_0x594ac5,_0x22b357){
var _0x2f5945=ig['$'](_0x594ac5),_0x372344=this;
_0x2f5945['addEventListener']('touchstart',function(_0x244a5d){
_0x372344['touchStart'](_0x244a5d,_0x22b357);

},!0x1);
_0x2f5945['addEventListener']('touchend',function(_0xbe7160){
_0x372344['touchEnd'](_0xbe7160,_0x22b357);

},!0x1);
_0x2f5945['addEventListener']('MSPointerDown',function(_0x5d4c9d){
_0x372344['touchStart'](_0x5d4c9d,_0x22b357);

},!0x1);
_0x2f5945['addEventListener']('MSPointerUp',function(_0x161e9c){
_0x372344['touchEnd'](_0x161e9c,_0x22b357);

},!0x1);

},'unbind':function(_0x187390){
this['delayedKeyup'][this['bindings'][_0x187390]]=!0x0;
this['bindings'][_0x187390]=null;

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

},'state':function(_0x49c395){
return this['actions'][_0x49c395];

},'pressed':function(_0x4419ab){
return this['presses'][_0x4419ab];

},'released':function(_0x2b9cb7){
return!!this['delayedKeyup'][_0x2b9cb7];

},'clearPressed':function(){
for(var _0x389fb3 in this['delayedKeyup'])this['actions'][_0x389fb3]=!0x1,this['locks'][_0x389fb3]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x16d296,_0x511cad){
this['actions'][_0x511cad]=!0x0;
this['presses'][_0x511cad]=!0x0;
_0x16d296['stopPropagation']();
_0x16d296['preventDefault']();
return!0x1;

},'touchEnd':function(_0x41bc31,_0x1f0c48){
this['delayedKeyup'][_0x1f0c48]=!0x0;
_0x41bc31['stopPropagation']();
_0x41bc31['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x3d703c,_0x2c2437,_0x12f200,_0x2254fa,_0x53aae3,_0x3e2f71,_0x1d4a97){
ig['system']=new ig['System'](_0x3d703c,_0x12f200,_0x2254fa,_0x53aae3,_0x3e2f71||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
new(_0x1d4a97||ig['Loader'])(_0x2c2437,ig['resources'])['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x519102,_0x182ad6,_0x31c68d){
this['width']=_0x182ad6;
this['height']=_0x31c68d;
this['image']=new ig['Image'](_0x519102);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x15454a,_0x36f4f3,_0x212e21,_0x2d1730){
this['sheet']=_0x15454a;
this['pivot']={
'x':_0x15454a['width']/0x2,'y':_0x15454a['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x36f4f3;
this['sequence']=_0x212e21;
this['stop']=!!_0x2d1730;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x45d30a){
this['timer']['set'](this['frameTime']*-_0x45d30a-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x38535c=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x38535c/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x38535c%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x2806af,_0x41c7d4){
var _0x5cbd32=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x2806af>ig['system']['width']||_0x41c7d4>ig['system']['height']||(0x0>_0x2806af+_0x5cbd32||0x0>_0x41c7d4+_0x5cbd32)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x2806af,_0x41c7d4,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x2806af+this['pivot']['x']),ig['system']['getDrawPos'](_0x41c7d4+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x59f362,_0x18ea10,_0x5b5276){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x59f362;
this['pos']['y']=this['last']['y']=_0x18ea10;
ig['merge'](this,_0x5b5276);

},'reset':function(_0x45ebe0,_0x21b81c,_0x4636f1){
var _0x1fa697=this['constructor']['prototype'];
this['pos']['x']=_0x45ebe0;
this['pos']['y']=_0x21b81c;
this['last']['x']=_0x45ebe0;
this['last']['y']=_0x21b81c;
this['vel']['x']=_0x1fa697['vel']['x'];
this['vel']['y']=_0x1fa697['vel']['y'];
this['accel']['x']=_0x1fa697['accel']['x'];
this['accel']['y']=_0x1fa697['accel']['y'];
this['health']=_0x1fa697['health'];
this['_killed']=_0x1fa697['_killed'];
this['standing']=_0x1fa697['standing'];
this['type']=_0x1fa697['type'];
this['checkAgainst']=_0x1fa697['checkAgainst'];
this['collides']=_0x1fa697['collides'];
ig['merge'](this,_0x4636f1);

},'addAnim':function(_0x525201,_0x8b7d87,_0x3169e1,_0x22a912){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x525201+'\x20to.';
_0x8b7d87=new ig['Animation'](this['animSheet'],_0x8b7d87,_0x3169e1,_0x22a912);
this['anims'][_0x525201]=_0x8b7d87;
this['currentAnim']||(this['currentAnim']=_0x8b7d87);
return _0x8b7d87;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x2d0166=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x2d0166);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x34e710,_0x296b36,_0x995763,_0xd87c1f){
return _0x296b36?(_0x34e710+_0x296b36*ig['system']['tick'])['limit'](-_0xd87c1f,_0xd87c1f):_0x995763?(_0x296b36=_0x995763*ig['system']['tick'],0x0<_0x34e710-_0x296b36?_0x34e710-_0x296b36:0x0>_0x34e710+_0x296b36?_0x34e710+_0x296b36:0x0):_0x34e710['limit'](-_0xd87c1f,_0xd87c1f);

},'handleMovementTrace':function(_0x170809){
this['standing']=!0x1;
_0x170809['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x170809['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x170809['collision']['slope']){
var _0x5e4829=_0x170809['collision']['slope'];
if(0x0<this['bounciness']){
var _0x3bd26f=this['vel']['x']*_0x5e4829['nx']+this['vel']['y']*_0x5e4829['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x5e4829['nx']*_0x3bd26f)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x5e4829['ny']*_0x3bd26f)*this['bounciness'];

}else _0x3bd26f=(this['vel']['x']*_0x5e4829['x']+this['vel']['y']*_0x5e4829['y'])/(_0x5e4829['x']*_0x5e4829['x']+_0x5e4829['y']*_0x5e4829['y']),this['vel']['x']=_0x5e4829['x']*_0x3bd26f,this['vel']['y']=_0x5e4829['y']*_0x3bd26f,_0x5e4829=Math['atan2'](_0x5e4829['x'],_0x5e4829['y']),_0x5e4829>this['slopeStanding']['min']&&_0x5e4829<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x170809['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x40e99f){
this['health']-=_0x40e99f;
0x0>=this['health']&&this['kill']();

},'touches':function(_0xffd38c){
return!(this['pos']['x']>=_0xffd38c['pos']['x']+_0xffd38c['size']['x']||this['pos']['x']+this['size']['x']<=_0xffd38c['pos']['x']||this['pos']['y']>=_0xffd38c['pos']['y']+_0xffd38c['size']['y']||this['pos']['y']+this['size']['y']<=_0xffd38c['pos']['y']);

},'distanceTo':function(_0x32749b){
var _0x109e2d=this['pos']['x']+this['size']['x']/0x2-(_0x32749b['pos']['x']+_0x32749b['size']['x']/0x2);
_0x32749b=this['pos']['y']+this['size']['y']/0x2-(_0x32749b['pos']['y']+_0x32749b['size']['y']/0x2);
return Math['sqrt'](_0x109e2d*_0x109e2d+_0x32749b*_0x32749b);

},'angleTo':function(_0x247027){
return Math['atan2'](_0x247027['pos']['y']+_0x247027['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x247027['pos']['x']+_0x247027['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x42621e,_0x1c51ae){
_0x42621e['checkAgainst']&_0x1c51ae['type']&&_0x42621e['check'](_0x1c51ae);
_0x1c51ae['checkAgainst']&_0x42621e['type']&&_0x1c51ae['check'](_0x42621e);
_0x42621e['collides']&&_0x1c51ae['collides']&&_0x42621e['collides']+_0x1c51ae['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x42621e,_0x1c51ae);

};
ig['Entity']['solveCollision']=function(_0x447b54,_0x2d8740){
var _0x5d55e7=null;
if(_0x447b54['collides']==ig['Entity']['COLLIDES']['LITE']||_0x2d8740['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x5d55e7=_0x447b54;
else if(_0x2d8740['collides']==ig['Entity']['COLLIDES']['LITE']||_0x447b54['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x5d55e7=_0x2d8740;
_0x447b54['last']['x']+_0x447b54['size']['x']>_0x2d8740['last']['x']&&_0x447b54['last']['x']<_0x2d8740['last']['x']+_0x2d8740['size']['x']?(_0x447b54['last']['y']<_0x2d8740['last']['y']?ig['Entity']['seperateOnYAxis'](_0x447b54,_0x2d8740,_0x5d55e7):ig['Entity']['seperateOnYAxis'](_0x2d8740,_0x447b54,_0x5d55e7),_0x447b54['collideWith'](_0x2d8740,'y'),_0x2d8740['collideWith'](_0x447b54,'y')):_0x447b54['last']['y']+_0x447b54['size']['y']>_0x2d8740['last']['y']&&_0x447b54['last']['y']<_0x2d8740['last']['y']+_0x2d8740['size']['y']&&(_0x447b54['last']['x']<_0x2d8740['last']['x']?ig['Entity']['seperateOnXAxis'](_0x447b54,_0x2d8740,_0x5d55e7):ig['Entity']['seperateOnXAxis'](_0x2d8740,_0x447b54,_0x5d55e7),_0x447b54['collideWith'](_0x2d8740,'x'),_0x2d8740['collideWith'](_0x447b54,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0xd77afc,_0x3a0d36,_0x61f686){
var _0x2a346b=_0xd77afc['pos']['x']+_0xd77afc['size']['x']-_0x3a0d36['pos']['x'];
_0x61f686?(_0x61f686['vel']['x']=-_0x61f686['vel']['x']*_0x61f686['bounciness']+(_0xd77afc===_0x61f686?_0x3a0d36:_0xd77afc)['vel']['x'],_0x3a0d36=ig['game']['collisionMap']['trace'](_0x61f686['pos']['x'],_0x61f686['pos']['y'],_0x61f686==_0xd77afc?-_0x2a346b:_0x2a346b,0x0,_0x61f686['size']['x'],_0x61f686['size']['y']),_0x61f686['pos']['x']=_0x3a0d36['pos']['x']):(_0x61f686=(_0xd77afc['vel']['x']-_0x3a0d36['vel']['x'])/0x2,_0xd77afc['vel']['x']=-_0x61f686,_0x3a0d36['vel']['x']=_0x61f686,_0x61f686=ig['game']['collisionMap']['trace'](_0xd77afc['pos']['x'],_0xd77afc['pos']['y'],-_0x2a346b/0x2,0x0,_0xd77afc['size']['x'],_0xd77afc['size']['y']),_0xd77afc['pos']['x']=Math['floor'](_0x61f686['pos']['x']),_0xd77afc=ig['game']['collisionMap']['trace'](_0x3a0d36['pos']['x'],_0x3a0d36['pos']['y'],_0x2a346b/0x2,0x0,_0x3a0d36['size']['x'],_0x3a0d36['size']['y']),_0x3a0d36['pos']['x']=Math['ceil'](_0xd77afc['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x4ccfe2,_0x25f71c,_0x93c4c6){
var _0x3b0447=_0x4ccfe2['pos']['y']+_0x4ccfe2['size']['y']-_0x25f71c['pos']['y'];
if(_0x93c4c6){
_0x25f71c=_0x4ccfe2===_0x93c4c6?_0x25f71c:_0x4ccfe2;
_0x93c4c6['vel']['y']=-_0x93c4c6['vel']['y']*_0x93c4c6['bounciness']+_0x25f71c['vel']['y'];
var _0xc5f139=0x0;
_0x93c4c6==_0x4ccfe2&&Math['abs'](_0x93c4c6['vel']['y']-_0x25f71c['vel']['y'])<_0x93c4c6['minBounceVelocity']&&(_0x93c4c6['standing']=!0x0,_0xc5f139=_0x25f71c['vel']['x']*ig['system']['tick']);
_0x4ccfe2=ig['game']['collisionMap']['trace'](_0x93c4c6['pos']['x'],_0x93c4c6['pos']['y'],_0xc5f139,_0x93c4c6==_0x4ccfe2?-_0x3b0447:_0x3b0447,_0x93c4c6['size']['x'],_0x93c4c6['size']['y']);
_0x93c4c6['pos']['y']=_0x4ccfe2['pos']['y'];
_0x93c4c6['pos']['x']=_0x4ccfe2['pos']['x'];

}else ig['game']['gravity']&&(_0x25f71c['standing']||0x0<_0x4ccfe2['vel']['y'])?(_0x93c4c6=ig['game']['collisionMap']['trace'](_0x4ccfe2['pos']['x'],_0x4ccfe2['pos']['y'],0x0,-(_0x4ccfe2['pos']['y']+_0x4ccfe2['size']['y']-_0x25f71c['pos']['y']),_0x4ccfe2['size']['x'],_0x4ccfe2['size']['y']),_0x4ccfe2['pos']['y']=_0x93c4c6['pos']['y'],0x0<_0x4ccfe2['bounciness']&&_0x4ccfe2['vel']['y']>_0x4ccfe2['minBounceVelocity']?_0x4ccfe2['vel']['y']*=-_0x4ccfe2['bounciness']:(_0x4ccfe2['standing']=!0x0,_0x4ccfe2['vel']['y']=0x0)):(_0x93c4c6=(_0x4ccfe2['vel']['y']-_0x25f71c['vel']['y'])/0x2,_0x4ccfe2['vel']['y']=-_0x93c4c6,_0x25f71c['vel']['y']=_0x93c4c6,_0xc5f139=_0x25f71c['vel']['x']*ig['system']['tick'],_0x93c4c6=ig['game']['collisionMap']['trace'](_0x4ccfe2['pos']['x'],_0x4ccfe2['pos']['y'],_0xc5f139,-_0x3b0447/0x2,_0x4ccfe2['size']['x'],_0x4ccfe2['size']['y']),_0x4ccfe2['pos']['y']=_0x93c4c6['pos']['y'],_0x4ccfe2=ig['game']['collisionMap']['trace'](_0x25f71c['pos']['x'],_0x25f71c['pos']['y'],0x0,_0x3b0447/0x2,_0x25f71c['size']['x'],_0x25f71c['size']['y']),_0x25f71c['pos']['y']=_0x4ccfe2['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x2b0a6f,_0x53be4d){
this['tilesize']=_0x2b0a6f;
this['data']=_0x53be4d;
this['height']=_0x53be4d['length'];
this['width']=_0x53be4d[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x4975ef,_0xbf94cf){
var _0x1de55c=Math['floor'](_0x4975ef/this['tilesize']),_0x23699c=Math['floor'](_0xbf94cf/this['tilesize']);
return 0x0<=_0x1de55c&&_0x1de55c<this['width']&&0x0<=_0x23699c&&_0x23699c<this['height']?this['data'][_0x23699c][_0x1de55c]:0x0;

},'setTile':function(_0x2e058e,_0x485e0d,_0x326606){
_0x2e058e=Math['floor'](_0x2e058e/this['tilesize']);
_0x485e0d=Math['floor'](_0x485e0d/this['tilesize']);
0x0<=_0x2e058e&&_0x2e058e<this['width']&&0x0<=_0x485e0d&&_0x485e0d<this['height']&&(this['data'][_0x485e0d][_0x2e058e]=_0x326606);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x3e55dc,_0x50cca7,_0x363cf1){
this['parent'](_0x3e55dc,_0x50cca7);
this['tiledef']=_0x363cf1||ig['CollisionMap']['defaultTileDef'];
for(var _0xbec678 in this['tiledef'])_0xbec678|0x0>this['lastSlope']&&(this['lastSlope']=_0xbec678|0x0);

},'trace':function(_0x12c838,_0xdcef59,_0x181e7e,_0xf73b4a,_0x5f366a,_0x1a056d){
var _0x3a7c81={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x12c838,'y':_0xdcef59
},'tile':{
'x':0x0,'y':0x0
}
},_0x294c14=Math['ceil'](Math['max'](Math['abs'](_0x181e7e),Math['abs'](_0xf73b4a))/this['tilesize']);
if(0x1<_0x294c14)for(var _0x16f825=_0x181e7e/_0x294c14,_0x13e2f0=_0xf73b4a/_0x294c14,_0x4fc708=0x0;
_0x4fc708<_0x294c14&&(_0x16f825||_0x13e2f0)&&!(this['_traceStep'](_0x3a7c81,_0x12c838,_0xdcef59,_0x16f825,_0x13e2f0,_0x5f366a,_0x1a056d,_0x181e7e,_0xf73b4a,_0x4fc708),_0x12c838=_0x3a7c81['pos']['x'],_0xdcef59=_0x3a7c81['pos']['y'],_0x3a7c81['collision']['x']&&(_0x181e7e=_0x16f825=0x0),_0x3a7c81['collision']['y']&&(_0xf73b4a=_0x13e2f0=0x0),_0x3a7c81['collision']['slope']);
_0x4fc708++);
else this['_traceStep'](_0x3a7c81,_0x12c838,_0xdcef59,_0x181e7e,_0xf73b4a,_0x5f366a,_0x1a056d,_0x181e7e,_0xf73b4a,0x0);
return _0x3a7c81;

},'_traceStep':function(_0xed6b48,_0x5bada5,_0x60d007,_0x454ae0,_0x203ef7,_0x3e9d6d,_0x3b1dd3,_0x1628c1,_0x269b47,_0x28858f){
_0xed6b48['pos']['x']+=_0x454ae0;
_0xed6b48['pos']['y']+=_0x203ef7;
var _0x4e7d2e=0x0;
if(_0x454ae0){
var _0x53eedd=0x0<_0x454ae0?_0x3e9d6d:0x0,_0x2711dd=0x0>_0x454ae0?this['tilesize']:0x0,_0x4e7d2e=Math['max'](Math['floor'](_0x60d007/this['tilesize']),0x0),_0x54029d=Math['min'](Math['ceil']((_0x60d007+_0x3b1dd3)/this['tilesize']),this['height']);
_0x454ae0=Math['floor']((_0xed6b48['pos']['x']+_0x53eedd)/this['tilesize']);
var _0x2345b7=Math['floor']((_0x5bada5+_0x53eedd)/this['tilesize']);
if(0x0<_0x28858f||_0x454ae0==_0x2345b7||0x0>_0x2345b7||_0x2345b7>=this['width'])_0x2345b7=-0x1;
if(0x0<=_0x454ae0&&_0x454ae0<this['width'])for(var _0x55a88a=_0x4e7d2e;
_0x55a88a<_0x54029d&&!(-0x1!=_0x2345b7&&(_0x4e7d2e=this['data'][_0x55a88a][_0x2345b7],0x1<_0x4e7d2e&&_0x4e7d2e<=this['lastSlope']&&this['_checkTileDef'](_0xed6b48,_0x4e7d2e,_0x5bada5,_0x60d007,_0x1628c1,_0x269b47,_0x3e9d6d,_0x3b1dd3,_0x2345b7,_0x55a88a)));
_0x55a88a++)if(_0x4e7d2e=this['data'][_0x55a88a][_0x454ae0],0x1==_0x4e7d2e||_0x4e7d2e>this['lastSlope']||0x1<_0x4e7d2e&&this['_checkTileDef'](_0xed6b48,_0x4e7d2e,_0x5bada5,_0x60d007,_0x1628c1,_0x269b47,_0x3e9d6d,_0x3b1dd3,_0x454ae0,_0x55a88a)){
if(0x1<_0x4e7d2e&&_0x4e7d2e<=this['lastSlope']&&_0xed6b48['collision']['slope'])break;
_0xed6b48['collision']['x']=!0x0;
_0xed6b48['tile']['x']=_0x4e7d2e;
_0x5bada5=_0xed6b48['pos']['x']=_0x454ae0*this['tilesize']-_0x53eedd+_0x2711dd;
_0x1628c1=0x0;
break;

}
}if(_0x203ef7){
_0x53eedd=0x0<_0x203ef7?_0x3b1dd3:0x0;
_0x203ef7=0x0>_0x203ef7?this['tilesize']:0x0;
_0x4e7d2e=Math['max'](Math['floor'](_0xed6b48['pos']['x']/this['tilesize']),0x0);
_0x2711dd=Math['min'](Math['ceil']((_0xed6b48['pos']['x']+_0x3e9d6d)/this['tilesize']),this['width']);
_0x55a88a=Math['floor']((_0xed6b48['pos']['y']+_0x53eedd)/this['tilesize']);
_0x54029d=Math['floor']((_0x60d007+_0x53eedd)/this['tilesize']);
if(0x0<_0x28858f||_0x55a88a==_0x54029d||0x0>_0x54029d||_0x54029d>=this['height'])_0x54029d=-0x1;
if(0x0<=_0x55a88a&&_0x55a88a<this['height'])for(_0x454ae0=_0x4e7d2e;
_0x454ae0<_0x2711dd&&!(-0x1!=_0x54029d&&(_0x4e7d2e=this['data'][_0x54029d][_0x454ae0],0x1<_0x4e7d2e&&_0x4e7d2e<=this['lastSlope']&&this['_checkTileDef'](_0xed6b48,_0x4e7d2e,_0x5bada5,_0x60d007,_0x1628c1,_0x269b47,_0x3e9d6d,_0x3b1dd3,_0x454ae0,_0x54029d)));
_0x454ae0++)if(_0x4e7d2e=this['data'][_0x55a88a][_0x454ae0],0x1==_0x4e7d2e||_0x4e7d2e>this['lastSlope']||0x1<_0x4e7d2e&&this['_checkTileDef'](_0xed6b48,_0x4e7d2e,_0x5bada5,_0x60d007,_0x1628c1,_0x269b47,_0x3e9d6d,_0x3b1dd3,_0x454ae0,_0x55a88a)){
if(0x1<_0x4e7d2e&&_0x4e7d2e<=this['lastSlope']&&_0xed6b48['collision']['slope'])break;
_0xed6b48['collision']['y']=!0x0;
_0xed6b48['tile']['y']=_0x4e7d2e;
_0xed6b48['pos']['y']=_0x55a88a*this['tilesize']-_0x53eedd+_0x203ef7;
break;

}
}
},'_checkTileDef':function(_0x89f81c,_0x1db3f0,_0x501347,_0x3b7ab8,_0x4f0f98,_0x196372,_0x2e4510,_0x4d8d58,_0x526ab6,_0x51dd38){
var _0x23a41f=this['tiledef'][_0x1db3f0];
if(!_0x23a41f)return!0x1;
_0x1db3f0=(_0x23a41f[0x2]-_0x23a41f[0x0])*this['tilesize'];
var _0x357a77=(_0x23a41f[0x3]-_0x23a41f[0x1])*this['tilesize'],_0x275adf=_0x23a41f[0x4];
_0x2e4510=_0x501347+_0x4f0f98+(0x0>_0x357a77?_0x2e4510:0x0)-(_0x526ab6+_0x23a41f[0x0])*this['tilesize'];
_0x4d8d58=_0x3b7ab8+_0x196372+(0x0<_0x1db3f0?_0x4d8d58:0x0)-(_0x51dd38+_0x23a41f[0x1])*this['tilesize'];
if(0x0<_0x1db3f0*_0x4d8d58-_0x357a77*_0x2e4510){
if(0x0>_0x4f0f98*-_0x357a77+_0x196372*_0x1db3f0)return _0x275adf;
_0x526ab6=Math['sqrt'](_0x1db3f0*_0x1db3f0+_0x357a77*_0x357a77);
_0x51dd38=_0x357a77/_0x526ab6;
_0x526ab6=-_0x1db3f0/_0x526ab6;
var _0x5a29c8=_0x2e4510*_0x51dd38+_0x4d8d58*_0x526ab6,_0x23a41f=_0x51dd38*_0x5a29c8,_0x5a29c8=_0x526ab6*_0x5a29c8;
if(_0x23a41f*_0x23a41f+_0x5a29c8*_0x5a29c8>=_0x4f0f98*_0x4f0f98+_0x196372*_0x196372)return _0x275adf||0.5>_0x1db3f0*(_0x4d8d58-_0x196372)-_0x357a77*(_0x2e4510-_0x4f0f98);
_0x89f81c['pos']['x']=_0x501347+_0x4f0f98-_0x23a41f;
_0x89f81c['pos']['y']=_0x3b7ab8+_0x196372-_0x5a29c8;
_0x89f81c['collision']['slope']={
'x':_0x1db3f0,'y':_0x357a77,'nx':_0x51dd38,'ny':_0x526ab6
};
return!0x0;

}return!0x1;

}
});
var _0x4731fe=0x1/0x3,_0x2e17f8=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x2e17f8,!0x0],6:[0x0,_0x2e17f8,0x1,_0x4731fe,!0x0],7:[0x0,_0x4731fe,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x2e17f8,0x1,0x1,0x0,!0x0],43:[_0x4731fe,0x1,_0x2e17f8,0x0,!0x0],54:[0x0,0x1,_0x4731fe,0x0,!0x0],27:[0x0,0x0,0x1,_0x4731fe,!0x0],28:[0x0,_0x4731fe,0x1,_0x2e17f8,!0x0],29:[0x0,_0x2e17f8,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x4731fe,0x1,!0x0],44:[_0x4731fe,0x0,_0x2e17f8,0x1,!0x0],55:[_0x2e17f8,0x0,0x1,0x1,!0x0],16:[0x1,_0x4731fe,0x0,0x0,!0x0],17:[0x1,_0x2e17f8,0x0,_0x4731fe,!0x0],18:[0x1,0x1,0x0,_0x2e17f8,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x4731fe,0x1,0x0,0x0,!0x0],41:[_0x2e17f8,0x1,_0x4731fe,0x0,!0x0],52:[0x1,0x1,_0x2e17f8,0x0,!0x0],38:[0x1,_0x2e17f8,0x0,0x1,!0x0],39:[0x1,_0x4731fe,0x0,_0x2e17f8,!0x0],40:[0x1,0x0,0x0,_0x4731fe,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x2e17f8,0x1,!0x0],42:[_0x2e17f8,0x0,_0x4731fe,0x1,!0x0],53:[_0x4731fe,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x7342f5,_0x6904e8,_0x4174e7,_0x5117ae){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x7342f5+_0x4174e7,'y':_0x6904e8+_0x5117ae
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

},'init':function(_0x3cb3b6,_0x25b0de,_0x29442c){
this['parent'](_0x3cb3b6,_0x25b0de);
this['setTileset'](_0x29442c);

},'setTileset':function(_0x40415d){
this['tilesetName']=_0x40415d instanceof ig['Image']?_0x40415d['path']:_0x40415d;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x1652a9,_0x25c97f){
this['scroll']['x']=_0x1652a9/this['distance'];
this['scroll']['y']=_0x25c97f/this['distance'];

},'preRenderMapToChunks':function(){
var _0x41a62d=this['width']*this['tilesize']*ig['system']['scale'],_0x5ba625=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x41a62d,_0x5ba625),this['chunkSize']);
var _0x3f8ac9=Math['ceil'](_0x41a62d/this['chunkSize']),_0x3f75b1=Math['ceil'](_0x5ba625/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x134528=0x0;
_0x134528<_0x3f75b1;
_0x134528++){
this['preRenderedChunks'][_0x134528]=[];
for(var _0x39e0c1=0x0;
_0x39e0c1<_0x3f8ac9;
_0x39e0c1++)this['preRenderedChunks'][_0x134528][_0x39e0c1]=this['preRenderChunk'](_0x39e0c1,_0x134528,_0x39e0c1==_0x3f8ac9-0x1?_0x41a62d-_0x39e0c1*this['chunkSize']:this['chunkSize'],_0x134528==_0x3f75b1-0x1?_0x5ba625-_0x134528*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x4949df,_0x516231,_0x4c6c0b,_0x44a625){
var _0x4c8e0b=_0x4c6c0b/this['tilesize']/ ig['system']['scale']+0x1,_0x33b2b1=_0x44a625/this['tilesize']/ ig['system']['scale']+0x1,_0x862fac=_0x4949df*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x32a1f2=_0x516231*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x4949df=Math['floor'](_0x4949df*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x516231=Math['floor'](_0x516231*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x5b47e5=ig['$new']('canvas');
_0x5b47e5['width']=_0x4c6c0b;
_0x5b47e5['height']=_0x44a625;
_0x5b47e5['retinaResolutionEnabled']=!0x1;
_0x44a625=_0x5b47e5['getContext']('2d');
ig['System']['scaleMode'](_0x5b47e5,_0x44a625);
_0x4c6c0b=ig['system']['context'];
ig['system']['context']=_0x44a625;
for(_0x44a625=0x0;
_0x44a625<_0x4c8e0b;
_0x44a625++)for(var _0x438c26=0x0;
_0x438c26<_0x33b2b1;
_0x438c26++)if(_0x44a625+_0x4949df<this['width']&&_0x438c26+_0x516231<this['height']){
var _0x14e194=this['data'][_0x438c26+_0x516231][_0x44a625+_0x4949df];
_0x14e194&&this['tiles']['drawTile'](_0x44a625*this['tilesize']-_0x862fac,_0x438c26*this['tilesize']-_0x32a1f2,_0x14e194-0x1,this['tilesize']);

}ig['system']['context']=_0x4c6c0b;
return _0x5b47e5;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x2e5676=ig['system']['getDrawPos'](this['scroll']['x']),_0x3661c6=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x101caa=this['width']*this['tilesize']*ig['system']['scale'],_0x2e5676=(_0x2e5676%_0x101caa+_0x101caa)%_0x101caa,_0x101caa=this['height']*this['tilesize']*ig['system']['scale'],_0x3661c6=(_0x3661c6%_0x101caa+_0x101caa)%_0x101caa;
var _0x101caa=Math['max'](Math['floor'](_0x2e5676/this['chunkSize']),0x0),_0xb758ea=Math['max'](Math['floor'](_0x3661c6/this['chunkSize']),0x0),_0x46de6a=Math['ceil']((_0x2e5676+ig['system']['realWidth'])/this['chunkSize']),_0x154b99=Math['ceil']((_0x3661c6+ig['system']['realHeight'])/this['chunkSize']),_0x1f12bf=this['preRenderedChunks'][0x0]['length'],_0x279553=this['preRenderedChunks']['length'];
this['repeat']||(_0x46de6a=Math['min'](_0x46de6a,_0x1f12bf),_0x154b99=Math['min'](_0x154b99,_0x279553));
for(var _0x23661e=0x0;
_0xb758ea<_0x154b99;
_0xb758ea++){
for(var _0x16a3f3=0x0,_0x225abb=_0x101caa;
_0x225abb<_0x46de6a;
_0x225abb++){
var _0x3ede96=this['preRenderedChunks'][_0xb758ea%_0x279553][_0x225abb%_0x1f12bf],_0x14cde2=-_0x2e5676+_0x225abb*this['chunkSize']-_0x16a3f3,_0xd0548b=-_0x3661c6+_0xb758ea*this['chunkSize']-_0x23661e;
ig['system']['context']['drawImage'](_0x3ede96,_0x14cde2,_0xd0548b);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x14cde2,_0xd0548b,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x3ede96['width']<this['chunkSize']&&_0x14cde2+_0x3ede96['width']<ig['system']['realWidth']&&(_0x16a3f3+=this['chunkSize']-_0x3ede96['width'],_0x46de6a++);

}this['repeat']&&_0x3ede96['height']<this['chunkSize']&&_0xd0548b+_0x3ede96['height']<ig['system']['realHeight']&&(_0x23661e+=this['chunkSize']-_0x3ede96['height'],_0x154b99++);

}
},'drawTiled':function(){
for(var _0x4fe5bd=0x0,_0xc6dfbe=null,_0x50431a=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x2d0163=(this['scroll']['y']/this['tilesize'])['toInt'](),_0xee8314=this['scroll']['x']%this['tilesize'],_0x3a00bf=this['scroll']['y']%this['tilesize'],_0x423599=-_0xee8314-this['tilesize'],_0xee8314=ig['system']['width']+this['tilesize']-_0xee8314,_0x110fda=ig['system']['height']+this['tilesize']-_0x3a00bf,_0x283351=-0x1,_0x3a00bf=-_0x3a00bf-this['tilesize'];
_0x3a00bf<_0x110fda;
_0x283351++,_0x3a00bf+=this['tilesize']){
var _0x5a0a1d=_0x283351+_0x2d0163;
if(_0x5a0a1d>=this['height']||0x0>_0x5a0a1d){
if(!this['repeat'])continue;
_0x5a0a1d=(_0x5a0a1d%this['height']+this['height'])%this['height'];

}for(var _0x2b993e=-0x1,_0x4e79e5=_0x423599;
_0x4e79e5<_0xee8314;
_0x2b993e++,_0x4e79e5+=this['tilesize']){
_0x4fe5bd=_0x2b993e+_0x50431a;
if(_0x4fe5bd>=this['width']||0x0>_0x4fe5bd){
if(!this['repeat'])continue;
_0x4fe5bd=(_0x4fe5bd%this['width']+this['width'])%this['width'];

}if(_0x4fe5bd=this['data'][_0x5a0a1d][_0x4fe5bd])(_0xc6dfbe=this['anims'][_0x4fe5bd-0x1])?_0xc6dfbe['draw'](_0x4e79e5,_0x3a00bf):this['tiles']['drawTile'](_0x4e79e5,_0x3a00bf,_0x4fe5bd-0x1,this['tilesize']);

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

},'loadLevel':function(_0x4234e1){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x56fec2=0x0;
_0x56fec2<_0x4234e1['entities']['length'];
_0x56fec2++){
var _0x57d8b3=_0x4234e1['entities'][_0x56fec2];
this['spawnEntity'](_0x57d8b3['type'],_0x57d8b3['x'],_0x57d8b3['y'],_0x57d8b3['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x56fec2=0x0;
_0x56fec2<_0x4234e1['layer']['length'];
_0x56fec2++)if(_0x57d8b3=_0x4234e1['layer'][_0x56fec2],'collision'==_0x57d8b3['name'])this['collisionMap']=new ig['CollisionMap'](_0x57d8b3['tilesize'],_0x57d8b3['data']);
else{
var _0x540e05=new ig['BackgroundMap'](_0x57d8b3['tilesize'],_0x57d8b3['data'],_0x57d8b3['tilesetName']);
_0x540e05['anims']=this['backgroundAnims'][_0x57d8b3['tilesetName']]||{

};
_0x540e05['repeat']=_0x57d8b3['repeat'];
_0x540e05['distance']=_0x57d8b3['distance'];
_0x540e05['foreground']=!!_0x57d8b3['foreground'];
_0x540e05['preRender']=!!_0x57d8b3['preRender'];
_0x540e05['name']=_0x57d8b3['name'];
this['backgroundMaps']['push'](_0x540e05);

}for(_0x56fec2=0x0;
_0x56fec2<this['entities']['length'];
_0x56fec2++)this['entities'][_0x56fec2]['ready']();

},'loadLevelDeferred':function(_0xfd771){
this['_levelToLoad']=_0xfd771;

},'getMapByName':function(_0x2473ba){
if('collision'==_0x2473ba)return this['collisionMap'];
for(var _0x591a2b=0x0;
_0x591a2b<this['backgroundMaps']['length'];
_0x591a2b++)if(this['backgroundMaps'][_0x591a2b]['name']==_0x2473ba)return this['backgroundMaps'][_0x591a2b];
return null;

},'getEntityByName':function(_0x29ca85){
return this['namedEntities'][_0x29ca85];

},'getEntitiesByType':function(_0xb29e76){
_0xb29e76='string'===typeof _0xb29e76?ig['global'][_0xb29e76]:_0xb29e76;
for(var _0x447730=[],_0x196df3=0x0;
_0x196df3<this['entities']['length'];
_0x196df3++){
var _0x294bf7=this['entities'][_0x196df3];
_0x294bf7 instanceof _0xb29e76&&!_0x294bf7['_killed']&&_0x447730['push'](_0x294bf7);

}return _0x447730;

},'spawnEntity':function(_0x1b2cc6,_0x22aa9c,_0x31a667,_0x6d182d){
var _0x4aadf7='string'===typeof _0x1b2cc6?ig['global'][_0x1b2cc6]:_0x1b2cc6;
if(!_0x4aadf7)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x1b2cc6;
_0x1b2cc6=new _0x4aadf7(_0x22aa9c,_0x31a667,_0x6d182d||{

});
this['entities']['push'](_0x1b2cc6);
_0x1b2cc6['name']&&(this['namedEntities'][_0x1b2cc6['name']]=_0x1b2cc6);
return _0x1b2cc6;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x5b6181){
_0x5b6181['name']&&delete this['namedEntities'][_0x5b6181['name']];
_0x5b6181['_killed']=!0x0;
_0x5b6181['type']=ig['Entity']['TYPE']['NONE'];
_0x5b6181['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x5b6181['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x5b6181);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x4337e1=0x0;
_0x4337e1<this['_deferredKill']['length'];
_0x4337e1++)this['_deferredKill'][_0x4337e1]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x4337e1]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x574239 in this['backgroundAnims']){
var _0x4337e1=this['backgroundAnims'][_0x574239],_0x47fa3f;
for(_0x47fa3f in _0x4337e1)_0x4337e1[_0x47fa3f]['update']();

}
},'updateEntities':function(){
for(var _0x1c27e2=0x0;
_0x1c27e2<this['entities']['length'];
_0x1c27e2++){
var _0x1be0e6=this['entities'][_0x1c27e2];
_0x1be0e6['_killed']||_0x1be0e6['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x4e46da;
for(_0x4e46da=0x0;
_0x4e46da<this['backgroundMaps']['length'];
_0x4e46da++){
var _0x4f4c06=this['backgroundMaps'][_0x4e46da];
if(_0x4f4c06['foreground'])break;
_0x4f4c06['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x4f4c06['draw']();

}this['drawEntities']();
for(_0x4e46da;
_0x4e46da<this['backgroundMaps']['length'];
_0x4e46da++)_0x4f4c06=this['backgroundMaps'][_0x4e46da],_0x4f4c06['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x4f4c06['draw']();

},'drawEntities':function(){
for(var _0x28fb1b=0x0;
_0x28fb1b<this['entities']['length'];
_0x28fb1b++)this['entities'][_0x28fb1b]['draw']();

},'checkEntities':function(){
for(var _0x1fe87b={

},_0x572149=0x0;
_0x572149<this['entities']['length'];
_0x572149++){
var _0x35aee4=this['entities'][_0x572149];
if(!(_0x35aee4['type']==ig['Entity']['TYPE']['NONE']&&_0x35aee4['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x35aee4['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x15dd19={

},_0x2845db=Math['floor'](_0x35aee4['pos']['y']/this['cellSize']),_0x527632=Math['floor']((_0x35aee4['pos']['x']+_0x35aee4['size']['x'])/this['cellSize'])+0x1,_0x19b713=Math['floor']((_0x35aee4['pos']['y']+_0x35aee4['size']['y'])/this['cellSize'])+0x1,_0x23a870=Math['floor'](_0x35aee4['pos']['x']/this['cellSize']);
_0x23a870<_0x527632;
_0x23a870++)for(var _0x44d46f=_0x2845db;
_0x44d46f<_0x19b713;
_0x44d46f++)if(_0x1fe87b[_0x23a870])if(_0x1fe87b[_0x23a870][_0x44d46f]){
for(var _0x44b514=_0x1fe87b[_0x23a870][_0x44d46f],_0x3e7c63=0x0;
_0x3e7c63<_0x44b514['length'];
_0x3e7c63++)_0x35aee4['touches'](_0x44b514[_0x3e7c63])&&!_0x15dd19[_0x44b514[_0x3e7c63]['id']]&&(_0x15dd19[_0x44b514[_0x3e7c63]['id']]=!0x0,ig['Entity']['checkPair'](_0x35aee4,_0x44b514[_0x3e7c63]));
_0x44b514['push'](_0x35aee4);

}else _0x1fe87b[_0x23a870][_0x44d46f]=[_0x35aee4];
else _0x1fe87b[_0x23a870]={

},_0x1fe87b[_0x23a870][_0x44d46f]=[_0x35aee4];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x3a84a8,_0x4b5134){
return _0x3a84a8['zIndex']-_0x4b5134['zIndex'];

},'POS_X':function(_0x11e0e7,_0x4ca7e8){
return _0x11e0e7['pos']['x']+_0x11e0e7['size']['x']-(_0x4ca7e8['pos']['x']+_0x4ca7e8['size']['x']);

},'POS_Y':function(_0x4a7de0,_0x4b8b0c){
return _0x4a7de0['pos']['y']+_0x4a7de0['size']['y']-(_0x4b8b0c['pos']['y']+_0x4b8b0c['size']['y']);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x243e6d,_0xc88b2a){
_0xc88b2a['imageSmoothingEnabled']=_0xc88b2a['msImageSmoothingEnabled']=_0xc88b2a['mozImageSmoothingEnabled']=_0xc88b2a['oImageSmoothingEnabled']=!0x1;
_0x243e6d['style']['imageRendering']='-moz-crisp-edges';
_0x243e6d['style']['imageRendering']='-o-crisp-edges';
_0x243e6d['style']['imageRendering']='-webkit-optimize-contrast';
_0x243e6d['style']['imageRendering']='crisp-edges';
_0x243e6d['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x22941d,_0x26a934){
_0x26a934['imageSmoothingEnabled']=_0x26a934['msImageSmoothingEnabled']=_0x26a934['mozImageSmoothingEnabled']=_0x26a934['oImageSmoothingEnabled']=!0x0;
_0x22941d['style']['imageRendering']='';
_0x22941d['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x3c55b6=!0x1;
try{
_0x3c55b6=window['self']!==window['top'],!0x1===_0x3c55b6&&(_0x3c55b6=0x0<window['frames']['length']);

}catch(_0x214c7e){
_0x3c55b6=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x5a672c){
var _0x29fa61=_0x5a672c['target']['tagName'];
if(!('INPUT'==_0x29fa61||'TEXTAREA'==_0x29fa61))if(_0x29fa61='keydown'==_0x5a672c['type']?_0x5a672c['keyCode']:0x2==_0x5a672c['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x3c55b6&&0x0>_0x29fa61&&window['focus'](),('touchstart'==_0x5a672c['type']||'mousedown'==_0x5a672c['type'])&&this['mousemove'](_0x5a672c),_0x29fa61=this['bindings'][_0x29fa61])this['actions'][_0x29fa61]=!0x0,this['locks'][_0x29fa61]||(this['presses'][_0x29fa61]=!0x0,this['locks'][_0x29fa61]=!0x0),_0x5a672c['stopPropagation'](),_0x5a672c['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x5c2b59){
var _0x1132fb=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x10552a={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x10552a=ig['system']['canvas']['getBoundingClientRect']());
_0x5c2b59=_0x5c2b59['touches']?_0x5c2b59['touches'][0x0]:_0x5c2b59;
this['mouse']['x']=(_0x5c2b59['clientX']-_0x10552a['left'])/_0x1132fb;
this['mouse']['y']=(_0x5c2b59['clientY']-_0x10552a['top'])/_0x1132fb;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x26d893){

}
},'keyup':function(_0x2562fe){
var _0x469aee=_0x2562fe['target']['tagName'];
if(!('INPUT'==_0x469aee||'TEXTAREA'==_0x469aee))if(_0x469aee=this['bindings']['keyup'==_0x2562fe['type']?_0x2562fe['keyCode']:0x2==_0x2562fe['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x469aee]=!0x0;
_0x2562fe['stopPropagation']();
_0x2562fe['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x153908){

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'mainfont','source':'media/fonts/kanitregular'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x3ef226=document['createElement']('style');
_0x3ef226['type']='text/css';
for(var _0x4d94fb='',_0xfb5d00=0x0;
_0xfb5d00<this['fonts']['length'];
_0xfb5d00++)var _0x460a0d=this['fonts'][_0xfb5d00],_0x4d94fb=_0x4d94fb+('@font-face\x20{
font-family:\x20\x27'+_0x460a0d['name']+'\x27;
src:\x20url(\x27'+_0x460a0d['source']+'.eot\x27);
src:\x20url(\x27'+_0x460a0d['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x460a0d['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x460a0d['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x460a0d['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x460a0d['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x3ef226['appendChild'](document['createTextNode'](_0x4d94fb));
document['head']['appendChild'](_0x3ef226);

}
},'isValid':function(){
for(var _0x10a785=0x0;
_0x10a785<this['fonts']['length'];
_0x10a785++)if(!this['_isValidName'](this['fonts'][_0x10a785]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x2bb7f3){
return-0x1==_0x2bb7f3['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x2a10ac,_0x7d7039){
this['onload']=_0x2a10ac;
this['onerror']=_0x7d7039;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x53a841=[],_0x279aa8=0x0;
_0x279aa8<this['fontInfo']['fonts']['length'];
_0x279aa8++){
var _0x469f78=new FontFaceObserver(this['fontInfo']['fonts'][_0x279aa8]['name']);
_0x53a841['push'](_0x469f78['load']());

}Promise['all'](_0x53a841)['then'](this['onload'])['catch'](this['onerror']);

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
ig['module']('plugins.handlers.dom-handler')['defines'](function(){
ig['DomHandler']=ig['Class']['extend']({
'JQUERYAVAILABLE':!0x1,'init':function(){
this['JQUERYAVAILABLE']=this['_jqueryAvailable']();

},'_jqueryAvailable':function(){
return'undefined'!==typeof jQuery;

},'addEvent':function(_0x281253,_0x7ae8a1,_0x2f9e9e,_0x4319ea){
if(this['JQUERYAVAILABLE'])_0x281253['on'](_0x7ae8a1,_0x2f9e9e);
else _0x281253['addEventListener'](_0x7ae8a1,_0x2f9e9e,_0x4319ea);

},'create':function(_0x2709fc){
return this['JQUERYAVAILABLE']?$('<'+_0x2709fc+'>'):ig['$new'](_0x2709fc);

},'getElementByClass':function(_0x10a8fb){
return this['JQUERYAVAILABLE']?$('.'+_0x10a8fb):document['getElementsByClassName'](_0x10a8fb);

},'getElementById':function(_0x340393){
return this['JQUERYAVAILABLE']?0x0<$(_0x340393)['length']?$(_0x340393):null:ig['$'](_0x340393);

},'appendChild':function(_0x2dd8a5,_0x91a889){
this['JQUERYAVAILABLE']?_0x2dd8a5['append'](_0x91a889):_0x2dd8a5['appendChild'](_0x91a889);

},'appendToBody':function(_0x3fb7af){
this['JQUERYAVAILABLE']?$('body')['append'](_0x3fb7af):document['body']['appendChild'](_0x3fb7af);

},'resize':function(_0x184a46,_0x436322,_0x176efd){
if(this['JQUERYAVAILABLE'])_0x184a46['width'](_0x436322['toFixed'](0x2)),_0x184a46['height'](_0x176efd['toFixed'](0x2));
else{
var _0x13496e=_0x184a46['style']['visibility'];
_0x436322='width:'+_0x436322['toFixed'](0x2)+'px;
\x20height:'+_0x176efd['toFixed'](0x2)+'px;
';
this['attr'](_0x184a46,'style',_0x436322);
_0x184a46['style']['visibility']=_0x13496e;

}
},'resizeOffsetLeft':function(_0x50ca9e,_0x262f91,_0x5efaf8,_0x38bab3){
if(this['JQUERYAVAILABLE'])_0x50ca9e['width'](_0x262f91['toFixed'](0x2)),_0x50ca9e['height'](_0x5efaf8['toFixed'](0x2)),_0x50ca9e['css']('left',_0x38bab3);
else{
var _0x21828e=_0x50ca9e['style']['visibility'];
_0x262f91='width:'+_0x262f91['toFixed'](0x2)+'px;
\x20height:'+_0x5efaf8['toFixed'](0x2)+'px;
\x20left:\x20'+_0x38bab3['toFixed'](0x2)+'px;
';
this['attr'](_0x50ca9e,'style',_0x262f91);
_0x50ca9e['style']['visibility']=_0x21828e;

}
},'resizeOffset':function(_0x27fbdd,_0xb123e9,_0x992810,_0x1e1eca,_0x51e317){
if(this['JQUERYAVAILABLE'])_0x27fbdd['width'](_0xb123e9['toFixed'](0x2)),_0x27fbdd['height'](_0x992810['toFixed'](0x2)),_0x27fbdd['css']('left',_0x1e1eca),_0x27fbdd['css']('top',_0x51e317);
else{
var _0x1af1cf=_0x27fbdd['style']['visibility'];
_0xb123e9='width:'+_0xb123e9['toFixed'](0x2)+'px;
\x20height:'+_0x992810['toFixed'](0x2)+'px;
\x20left:\x20'+_0x1e1eca['toFixed'](0x2)+'px;
\x20top:\x20'+_0x51e317['toFixed'](0x2)+'px;
';
this['attr'](_0x27fbdd,'style',_0xb123e9);
_0x27fbdd['style']['visibility']=_0x1af1cf;

}
},'css':function(_0x6a329e,_0x75f733){
if(this['JQUERYAVAILABLE'])_0x6a329e['css'](_0x75f733);
else{
var _0x1e18cd='',_0x48ff4f;
for(_0x48ff4f in _0x75f733)_0x1e18cd+=_0x48ff4f+':'+_0x75f733[_0x48ff4f]+';
';
this['attr'](_0x6a329e,'style',_0x1e18cd);

}
},'getOffsets':function(_0x28b463){
return this['JQUERYAVAILABLE']?(_0x28b463=_0x28b463['offset'](),{
'left':_0x28b463['left'],'top':_0x28b463['top']
}):{
'left':_0x28b463['offsetLeft'],'top':_0x28b463['offsetTop']
};

},'attr':function(_0x4006a6,_0x1626dc,_0x4373f8){
if('undefined'===typeof _0x4373f8)return this['JQUERYAVAILABLE']?_0x4006a6['attr'](_0x1626dc):_0x4006a6['getAttribute'](_0x1626dc);
this['JQUERYAVAILABLE']?_0x4006a6['attr'](_0x1626dc,_0x4373f8):_0x4006a6['setAttribute'](_0x1626dc,_0x4373f8);

},'show':function(_0x4edbd3){
_0x4edbd3&&'undefined'!==typeof _0x4edbd3&&(this['JQUERYAVAILABLE']?(_0x4edbd3['show'](),_0x4edbd3['css']('visibility','visible')):_0x4edbd3&&(_0x4edbd3['style']?_0x4edbd3['style']['visibility']='visible':_0x4edbd3[0x0]&&(_0x4edbd3[0x0]['style']['visibility']='visible')));

},'hide':function(_0x1c982a){
_0x1c982a&&'undefined'!==typeof _0x1c982a&&(this['JQUERYAVAILABLE']?(_0x1c982a['hide'](),_0x1c982a['css']('visibility','hidden')):_0x1c982a&&(_0x1c982a['style']?_0x1c982a['style']['visibility']='hidden':_0x1c982a[0x0]&&(_0x1c982a[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x11f5c4){
for(var _0x3ace5e=window['location']['search']['substring'](0x1)['split']('&'),_0x167eb0=0x0;
_0x167eb0<_0x3ace5e['length'];
_0x167eb0++){
var _0x10dfc0=_0x3ace5e[_0x167eb0]['split']('=');
if(decodeURIComponent(_0x10dfc0[0x0])==_0x11f5c4)return decodeURIComponent(_0x10dfc0[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x14dcd5=this['getQueryVariable']('device');
if(_0x14dcd5)switch(_0x14dcd5){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0xb08e64=this['getQueryVariable']('force-rotate');
if(_0xb08e64)switch(_0xb08e64){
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
Vector2=function(_0x24ae45,_0x35ec5a){
this['x']=_0x24ae45||0x0;
this['y']=_0x35ec5a||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x129629){
typeof _0x129629===this['valType']&&(this['y']=_0x129629);
return this['y'];

},'col':function(_0x449924){
typeof _0x449924===this['valType']&&(this['x']=_0x449924);
return this['x'];

},'add':function(_0x2375f6){
_0x2375f6 instanceof Vector2?(this['x']+=_0x2375f6['x'],this['y']+=_0x2375f6['y']):(this['x']+=_0x2375f6,this['y']+=_0x2375f6);
return this;

},'sub':function(_0x5bc6d3){
_0x5bc6d3 instanceof Vector2?(this['x']-=_0x5bc6d3['x'],this['y']-=_0x5bc6d3['y']):(this['x']-=_0x5bc6d3,this['y']-=_0x5bc6d3);
return this;

},'mul':function(_0x34abc0){
_0x34abc0 instanceof Vector2?(this['x']*=_0x34abc0['x'],this['y']*=_0x34abc0['y']):(this['x']*=_0x34abc0,this['y']*=_0x34abc0);
return this;

},'div':function(_0x36fba1){
_0x36fba1 instanceof Vector2?(0x0!=_0x36fba1['x']&&(this['x']/=_0x36fba1['x']),0x0!=_0x36fba1['y']&&(this['y']/=_0x36fba1['y'])):0x0!=_0x36fba1&&(this['x']/=_0x36fba1,this['y']/=_0x36fba1);
return this;

},'equals':function(_0xa296b){
return this['x']==_0xa296b['x']&&this['y']==_0xa296b['y'];

},'dot':function(_0x26942f){
return this['x']*_0x26942f['x']+this['y']*_0x26942f['y'];

},'cross':function(_0x537d3f){
return this['x']*_0x537d3f['y']-this['y']*_0x537d3f['x'];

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

},'angleTo':function(_0xf54c3c){
return Math['acos'](this['dot'](_0xf54c3c)/(this['length']()*_0xf54c3c['length']()));

},'toArray':function(_0x30cfea){
return[this['x'],this['y']]['slice'](0x0,_0x30cfea||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x449476,_0x230f38){
this['x']=_0x449476;
this['y']=_0x230f38;
return this;

},'unit':function(){
var _0x730410=this['length']();
if(0x0<_0x730410)return new Vector2(this['x']/_0x730410,this['y']/_0x730410);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x418295=this['x'];
this['x']=-this['y'];
this['y']=_0x418295;
return this;

},'turnLeft':function(){
var _0x4621ea=this['x'];
this['x']=this['y'];
this['y']=-_0x4621ea;
return this;

},'rotate':function(_0x5cc068){
var _0x7c3e8a=this['clone']();
this['x']=_0x7c3e8a['x']*Math['cos'](_0x5cc068)-_0x7c3e8a['y']*Math['sin'](_0x5cc068);
this['y']=_0x7c3e8a['x']*Math['sin'](_0x5cc068)+_0x7c3e8a['y']*Math['cos'](_0x5cc068);
return this;

}
};
Vector2['negative']=function(_0x3f430b){
return new Vector2(-_0x3f430b['x'],-_0x3f430b['y']);

};
Vector2['add']=function(_0x540de6,_0x4ba5e9){
return _0x4ba5e9 instanceof Vector2?new Vector2(_0x540de6['x']+_0x4ba5e9['x'],_0x540de6['y']+_0x4ba5e9['y']):new Vector2(_0x540de6['x']+v,_0x540de6['y']+v);

};
Vector2['subtract']=function(_0x323207,_0x412613){
return _0x412613 instanceof Vector2?new Vector2(_0x323207['x']-_0x412613['x'],_0x323207['y']-_0x412613['y']):new Vector2(_0x323207['x']-v,_0x323207['y']-v);

};
Vector2['multiply']=function(_0x22b788,_0xa50a9c){
return _0xa50a9c instanceof Vector2?new Vector2(_0x22b788['x']*_0xa50a9c['x'],_0x22b788['y']*_0xa50a9c['y']):new Vector2(_0x22b788['x']*v,_0x22b788['y']*v);

};
Vector2['divide']=function(_0x577c6d,_0x1a03c0){
return _0x1a03c0 instanceof Vector2?new Vector2(_0x577c6d['x']/_0x1a03c0['x'],_0x577c6d['y']/_0x1a03c0['y']):new Vector2(_0x577c6d['x']/v,_0x577c6d['y']/v);

};
Vector2['equals']=function(_0x56b9b8,_0x5e5273){
return _0x56b9b8['x']==_0x5e5273['x']&&_0x56b9b8['y']==_0x5e5273['y'];

};
Vector2['dot']=function(_0x1eb512,_0x29bfb9){
return _0x1eb512['x']*_0x29bfb9['x']+_0x1eb512['y']*_0x29bfb9['y'];

};
Vector2['cross']=function(_0x167bd4,_0x41d0fc){
return _0x167bd4['x']*_0x41d0fc['y']-_0x167bd4['y']*_0x41d0fc['x'];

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
},'init':function(_0x1cc018){
this['domHandler']=_0x1cc018;
if('undefined'===typeof _0x1cc018)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x273a4e=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x273a4e['x'],this['mobile']['actualSize']['y']/_0x273a4e['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x5cf01d=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x5cf01d=_0x5cf01d['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x273a4e['x']*_0x5cf01d;
this['mobile']['actualSize']['y']=_0x273a4e['y']*_0x5cf01d;
this['scaleRatioMultiplier']['x']=_0x5cf01d;
this['scaleRatioMultiplier']['y']=_0x5cf01d;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x273a4e=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x273a4e['x'],this['desktop']['actualSize']['y']/_0x273a4e['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x5cf01d=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x5cf01d=_0x5cf01d['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x273a4e['x']*_0x5cf01d,this['desktop']['actualSize']['y']=_0x273a4e['y']*_0x5cf01d,this['scaleRatioMultiplier']['x']=_0x5cf01d,this['scaleRatioMultiplier']['y']=_0x5cf01d);

},'resizeLayers':function(){
for(var _0x5335fa=0x0;
_0x5335fa<this['coreDivsToResize']['length'];
_0x5335fa++){
var _0x4adc1c=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x5335fa]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x544263=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x3d5f68=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x544263&&(_0x544263=0x0);
0x0>_0x3d5f68&&(_0x3d5f68=0x0);
ig['domHandler']['resizeOffset'](_0x4adc1c,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x544263,_0x3d5f68);
var _0x591af2=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x4adc1c,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x591af2=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x544263=Math['min'](_0x591af2['x'],_0x591af2['y']),_0x591af2=this['mobile']['actualResolution']['y']*_0x544263,_0x8fab0c=this['mobile']['actualResolution']['x']*_0x544263,_0x544263=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x591af2/0x2),_0x3d5f68=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x8fab0c/0x2);
0x0>_0x544263&&(_0x544263=0x0);
0x0>_0x3d5f68&&(_0x3d5f68=0x0);
ig['domHandler']['resizeOffset'](_0x4adc1c,Math['floor'](_0x591af2),Math['floor'](_0x8fab0c),_0x544263,_0x3d5f68);

}
}else ig['domHandler']['resize'](_0x4adc1c,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x4adc1c,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x544263=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x3d5f68=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x544263&&(_0x544263=0x0),0x0>_0x3d5f68&&(_0x3d5f68=0x0),ig['domHandler']['resizeOffset'](_0x4adc1c,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x544263,_0x3d5f68));

}for(var _0x5246e0 in this['adsToResize'])_0x5335fa=ig['domHandler']['getElementById']('#'+_0x5246e0),_0x4adc1c=ig['domHandler']['getElementById']('#'+_0x5246e0+'-Box'),_0x591af2=(window['innerWidth']-this['adsToResize'][_0x5246e0]['box-width'])/0x2+'px',_0x544263=(window['innerHeight']-this['adsToResize'][_0x5246e0]['box-height'])/0x2+'px',_0x5335fa&&ig['domHandler']['css'](_0x5335fa,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x4adc1c&&ig['domHandler']['css'](_0x4adc1c,{
'left':_0x591af2,'top':_0x544263
});
_0x5335fa=ig['domHandler']['getElementById']('#canvas');
_0x4adc1c=ig['domHandler']['getOffsets'](_0x5335fa);
_0x5335fa=_0x4adc1c['left'];
_0x4adc1c=_0x4adc1c['top'];
_0x591af2=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x5246e0 in this['dynamicClickableEntityDivs']){
_0x544263=ig['domHandler']['getElementById']('#'+_0x5246e0);
if(ig['ua']['mobile']){
var _0x8fab0c=this['dynamicClickableEntityDivs'][_0x5246e0]['entity_pos_x'],_0x434bd4=this['dynamicClickableEntityDivs'][_0x5246e0]['entity_pos_y'],_0x31f97d=this['dynamicClickableEntityDivs'][_0x5246e0]['width'],_0x3d5f68=this['dynamicClickableEntityDivs'][_0x5246e0]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x8fab0c=Math['floor'](_0x5335fa+_0x8fab0c*this['scaleRatioMultiplier']['x'])+'px',_0x434bd4=Math['floor'](_0x4adc1c+_0x434bd4*this['scaleRatioMultiplier']['y'])+'px',_0x31f97d=Math['floor'](_0x31f97d*this['scaleRatioMultiplier']['x'])+'px',_0x3d5f68=Math['floor'](_0x3d5f68*this['scaleRatioMultiplier']['y'])+'px'):(_0x8fab0c=Math['floor'](_0x8fab0c*this['sizeRatio']['x'])+'px',_0x434bd4=Math['floor'](_0x434bd4*this['sizeRatio']['y'])+'px',_0x31f97d=Math['floor'](_0x31f97d*this['sizeRatio']['x'])+'px',_0x3d5f68=Math['floor'](_0x3d5f68*this['sizeRatio']['y'])+'px');

}else _0x8fab0c=this['dynamicClickableEntityDivs'][_0x5246e0]['entity_pos_x'],_0x434bd4=this['dynamicClickableEntityDivs'][_0x5246e0]['entity_pos_y'],_0x31f97d=this['dynamicClickableEntityDivs'][_0x5246e0]['width'],_0x3d5f68=this['dynamicClickableEntityDivs'][_0x5246e0]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x8fab0c=Math['floor'](_0x8fab0c*this['sizeRatio']['x'])+'px',_0x434bd4=Math['floor'](_0x434bd4*this['sizeRatio']['y'])+'px',_0x31f97d=Math['floor'](_0x31f97d*this['sizeRatio']['x'])+'px',_0x3d5f68=Math['floor'](_0x3d5f68*this['sizeRatio']['y'])+'px'):(_0x8fab0c=Math['floor'](_0x5335fa+_0x8fab0c*this['scaleRatioMultiplier']['x'])+'px',_0x434bd4=Math['floor'](_0x4adc1c+_0x434bd4*this['scaleRatioMultiplier']['y'])+'px',_0x31f97d=Math['floor'](_0x31f97d*this['scaleRatioMultiplier']['x'])+'px',_0x3d5f68=Math['floor'](_0x3d5f68*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x544263,{
'float':'left','position':'absolute','left':_0x8fab0c,'top':_0x434bd4,'width':_0x31f97d,'height':_0x3d5f68,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x5246e0]['font-size']&&ig['domHandler']['css'](_0x544263,{
'font-size':this['dynamicClickableEntityDivs'][_0x5246e0]['font-size']*_0x591af2+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x16f6b4=!0x1,_0x16f6b4=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x196633=this['domHandler']['getElementById']('#orientate'),_0x1a5834=this['domHandler']['getElementById']('#game');
_0x16f6b4?(this['domHandler']['show'](_0x196633),this['domHandler']['hide'](_0x1a5834),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x1a5834),this['domHandler']['hide'](_0x196633),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x15ca96 in this['adsToResize']){
var _0x5168c5=ig['domHandler']['getElementById']('#'+_0x15ca96),_0x35350d=ig['domHandler']['getElementById']('#'+_0x15ca96+'-Box'),_0x30c1a9=(window['innerWidth']-this['adsToResize'][_0x15ca96]['box-width'])/0x2+'px',_0x1a73e1=(window['innerHeight']-this['adsToResize'][_0x15ca96]['box-height'])/0x2+'px';
_0x5168c5&&ig['domHandler']['css'](_0x5168c5,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x35350d&&ig['domHandler']['css'](_0x35350d,{
'left':_0x30c1a9,'top':_0x1a73e1
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x5c69a4){
_0x5c69a4['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x3f0f9c){
_0x3f0f9c['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x3cc686){
_0x3cc686['preventDefault']();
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
document['ontouchmove']=function(_0x5901ad){
window['scrollTo'](0x0,0x1);
_0x5901ad['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x4c2550=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x24cffc='ontouchstart'in document['documentElement'];
if(_0x4c2550&&_0x24cffc){
var _0x29c528=_0x4c2550=!0x1,_0x3db841=0x0,_0x3c25b8=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x4c2550=!0x0);

}catch(_0x6549b8){

}try{
if(_0x4c2550)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x183a99){

}_0x4c2550=document['head']||document['body'];
_0x24cffc=document['createElement']('style');
_0x24cffc['type']='text/css';
_0x24cffc['styleSheet']?_0x24cffc['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x24cffc['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x4c2550['appendChild'](_0x24cffc);
try{
addEventListener('test',null,{
get 'passive'(){
_0x29c528=!0x0;

}
});

}catch(_0xccb31f){

}document['addEventListener']('touchstart',function(_0x1879d7){
0x1===_0x1879d7['touches']['length']&&(_0x3db841=_0x1879d7['touches'][0x0]['clientY'],_0x3c25b8=0x0===window['pageYOffset']);

},!!_0x29c528&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x147060){
var _0x5029c2;
if(_0x5029c2=_0x3c25b8){
_0x3c25b8=!0x1;
_0x5029c2=_0x147060['touches'][0x0]['clientY'];
var _0x15a017=_0x5029c2-_0x3db841;
_0x5029c2=(_0x3db841=_0x5029c2,0x0<_0x15a017);

}if(_0x5029c2)return _0x147060['preventDefault']();

},!!_0x29c528&&{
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
},'run':function(_0x4dd8eb,_0x1846c9){
if(this['apiAvailable'][_0x4dd8eb])this['apiAvailable'][_0x4dd8eb](_0x1846c9);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x1424d3){
this['debug']&&console['log']('play\x20sound\x20',_0x1424d3);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x1c138d){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x1c138d?this['stayMuteFlag']=!0x0:_0x1c138d&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x5d54a5){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x5d54a5?this['stayMuteFlag']=!0x1:_0x5d54a5&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x3de167,_0xdcf46){
this['parent'](_0x3de167,_0xdcf46);
for(var _0xe1dc in _0x3de167)this['soundList'][_0xe1dc]=_0xe1dc,ig['music']['add'](_0x3de167[_0xe1dc]['path']+'.*',_0xe1dc);
_0xdcf46&&_0xdcf46['loop']&&(ig['music']['loop']=_0xdcf46['loop']);

},'play':function(_0xebc007){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0xebc007?ig['music']['play'](_0xebc007):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x4a293e){
console['log']('impactmusic:',_0x4a293e);
ig['music']['volume']=0x0>_0x4a293e?0x0:isNaN(_0x4a293e)?0x1:0x1<_0x4a293e?0x1:_0x4a293e;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x1faf89){
this['parent'](_0x1faf89);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x3d7bca){
this['parent'](_0x3d7bca);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x5ee42a,_0x29be59){
this['parent'](_0x5ee42a,_0x29be59);
for(var _0x3d2dae in _0x5ee42a){
var _0x1b6d8c=new ig['Sound'](_0x5ee42a[_0x3d2dae]['path']+'.*');
this['soundList'][_0x3d2dae]=_0x1b6d8c;

}
},'play':function(_0x5f2075){
this['stayMuteFlag']||('object'===typeof _0x5f2075?(console['log'](_0x5f2075+'\x20exists'),_0x5f2075['play']()):'string'===typeof _0x5f2075&&this['soundList'][_0x5f2075]['play']());

},'stop':function(_0x435e11){
this['parent'](_0x435e11);
_0x435e11['stop']();

},'volume':function(_0x4f1196){
ig['soundManager']['volume']=0x0>_0x4f1196?0x0:isNaN(_0x4f1196)?0x1:0x1<_0x4f1196?0x1:_0x4f1196;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x57bede){
this['parent'](_0x57bede);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x402089){
this['parent'](_0x402089);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x4ae779,_0x3c1a13){
this['parent'](_0x4ae779,_0x3c1a13);
for(var _0x55846e in _0x4ae779){
var _0x32b796=_0x4ae779[_0x55846e]['path'],_0x32b796=new Howl({
'src':[_0x32b796+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x32b796+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x55846e]=_0x32b796;

}
},'play':function(_0xac0857){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0xac0857?_0xac0857['play']():'string'===typeof _0xac0857&&this['soundList'][_0xac0857]['play']());

},'stop':function(_0x47ea46){
this['parent'](_0x47ea46);
'object'===typeof _0x47ea46?_0x47ea46['stop']():'string'===typeof _0x47ea46&&this['soundList'][_0x47ea46]['stop']();

},'volume':function(_0x3b9cec){
for(var _0x2c2314 in this['soundList']){
if(0x0>_0x3b9cec){
this['soundList'][_0x2c2314]['volume'](0x0);
break;

}isNaN(_0x3b9cec)?this['soundList'][_0x2c2314]['volume'](0x1):0x1<_0x3b9cec?this['soundList'][_0x2c2314]['volume'](0x1):this['soundList'][_0x2c2314]['volume'](_0x3b9cec);

}
},'getVolume':function(){
for(var _0x196231 in this['soundList'])return this['soundList'][_0x196231]['volume']();

},'mute':function(_0x5ae6a2){
this['parent'](_0x5ae6a2);
Howler['mute'](!0x0);

},'unmute':function(_0x2e71e6){
this['parent'](_0x2e71e6);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x23960f,_0x3f2ef0){
this['parent'](_0x23960f,_0x3f2ef0);
for(var _0x5c4cd0 in _0x23960f){
var _0x3586f9=_0x23960f[_0x5c4cd0]['path'],_0x3586f9=new Howl({
'src':[_0x3586f9+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3586f9+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x5c4cd0]=_0x3586f9;

}
},'play':function(_0x26e9ba){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x26e9ba)this['bgmPlaying']=!0x0,_0x26e9ba['play']();
else if('string'===typeof _0x26e9ba)this['bgmPlaying']=!0x0,this['soundList'][_0x26e9ba]['play']();
else for(var _0x3d2b4a in this['soundList']){
this['soundList'][_0x3d2b4a]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x3a8bc7){
this['parent'](_0x3a8bc7);
if(this['bgmPlaying']){
for(var _0x500a09 in this['soundList'])this['soundList'][_0x500a09]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x4c633e){
console['log']('howler',_0x4c633e);
for(var _0x1536a2 in this['soundList']){
if(0x0>_0x4c633e){
this['soundList'][_0x1536a2]['volume'](0x0);
break;

}isNaN(_0x4c633e)?this['soundList'][_0x1536a2]['volume'](0x1):0x1<_0x4c633e?this['soundList'][_0x1536a2]['volume'](0x1):this['soundList'][_0x1536a2]['volume'](_0x4c633e);

}
},'getVolume':function(){
for(var _0x13f6ed in this['soundList'])return this['soundList'][_0x13f6ed]['volume']();

},'mute':function(_0x29d1ae){
this['parent'](_0x29d1ae);
Howler['mute'](!0x0);

},'unmute':function(_0x2d7fc2){
this['parent'](_0x2d7fc2);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x24c1b9,_0x22bae9){
this['parent'](_0x24c1b9,_0x22bae9);
for(var _0x4d267e in _0x24c1b9){
this['soundList'][_0x4d267e]=_0x4d267e;
var _0x52d6ea=_0x24c1b9[_0x4d267e]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x52d6ea+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x52d6ea+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x24c1b9[_0x4d267e]['startMp3'],'end':_0x24c1b9[_0x4d267e]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x416bff){
console['log']('jukebox:',_0x416bff);
0x0>=_0x416bff?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x416bff)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x416bff?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x416bff);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x3af370){
this['parent'](_0x3af370);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x6be578){
this['parent'](_0x6be578);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x11afd3){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x30c06a){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x4ccbb8){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x11afd3));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x11afd3,this['initWebAudio'](_0x11afd3));

},'initWebAudio':function(_0x169fc2){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0xff6564='start',_0x4b13b3='stop',_0x54ae9a=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x54ae9a['start']&&(_0xff6564='noteOn');
this['webaudio']['compatibility']['start']=_0xff6564;
'function'!==typeof _0x54ae9a['stop']&&(_0x4b13b3='noteOff');
this['webaudio']['compatibility']['stop']=_0x4b13b3;
for(var _0x689b6f in _0x169fc2){
this['soundList'][_0x689b6f]=_0x689b6f;
var _0x4b13b3=_0x169fc2[_0x689b6f]['path'],_0xff6564=_0x4b13b3+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0xafe925=_0x4b13b3+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0xafe925=_0xff6564):(_0x4b13b3=navigator['userAgent']['toLowerCase'](),-0x1!=_0x4b13b3['indexOf']('safari')&&-0x1>=_0x4b13b3['indexOf']('chrome')&&(_0xafe925=_0xff6564),_0x4b13b3['indexOf']('win64')&&(_0xafe925=_0xff6564));
var _0xf87a49=new XMLHttpRequest();
_0xf87a49['open']('GET',_0xafe925,!0x0);
_0xf87a49['responseType']='arraybuffer';
_0xf87a49['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0xf87a49['response'],function(_0xbff7de){
this['webaudio']['buffer']=_0xbff7de;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0xafe925+'\x22.');

});

}['bind'](this);
_0xf87a49['send']();
if(0x4==_0xf87a49['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x2f5fcf){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x169fc2));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x7d2037=function(){
var _0xe9baf7=webaudio['context'],_0xc8fe60=_0xe9baf7['createBuffer'](0x1,0x1,0x5622),_0x2b1984=_0xe9baf7['createBufferSource']();
_0x2b1984['buffer']=_0xc8fe60;
_0x2b1984['connect'](_0xe9baf7['destination']);
'undefined'===typeof _0x2b1984['start']?_0x2b1984['noteOn'](0x0):_0x2b1984['start'](0x0);
setTimeout(function(){
(_0x2b1984['playbackState']===_0x2b1984['PLAYING_STATE']||_0x2b1984['playbackState']===_0x2b1984['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x7d2037,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x7d2037,!0x1);

}
},'initHTML5Audio':function(_0x16cdb7){
if(this['useHTML5Audio']&&this['audio']){
var _0x1d7fb6=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x1d7fb6['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x1d7fb6['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x1d7fb6['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x1d7fb6['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x1d7fb6['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x1d7fb6['canPlayType']('audio/x-m4a;
')||_0x1d7fb6['canPlayType']('audio/m4a;
')||_0x1d7fb6['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x1d7fb6['canPlayType']('audio/x-mp4;
')||_0x1d7fb6['canPlayType']('audio/mp4;
')||_0x1d7fb6['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x1d7fb6['canPlayType']('audio/webm;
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
for(var _0x12f5ef in _0x16cdb7){
this['soundList'][_0x12f5ef]=_0x12f5ef;
var _0x4f4203=_0x16cdb7[_0x12f5ef]['path'],_0x1d7fb6=_0x4f4203+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x4f4203=_0x4f4203+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x47c306=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x47c306=_0x1d7fb6:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x47c306=_0x4f4203);
if(_0x47c306){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x47c306=_0x4f4203):(_0x16cdb7=navigator['userAgent']['toLowerCase'](),-0x1!=_0x16cdb7['indexOf']('safari')&&-0x1>=_0x16cdb7['indexOf']('chrome')&&(_0x47c306=_0x4f4203));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x47c306;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x47c306;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x16d664=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x16d664,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x16d664,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x33164a,_0x51ae29){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x51ae29&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x3c67a3='start',_0x2fcb14='stop',_0x3e0743=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x3e0743['start']&&(_0x3c67a3='noteOn');
this['webaudio']['compatibility']['start']=_0x3c67a3;
'function'!==typeof _0x3e0743['stop']&&(_0x2fcb14='noteOff');
this['webaudio']['compatibility']['stop']=_0x2fcb14;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x560da2){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x33164a||isNaN(_0x33164a))_0x33164a=0x0,this['pausedTime']&&(_0x33164a=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x33164a,this['webaudio']['buffer']['duration']-_0x33164a),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x33164a));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x33164a);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x44f581=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x33164a)&&(_0x33164a=0x0,this['pausedTime']&&(_0x33164a=this['pausedTime'])),_0x3c67a3=this['_duration']-_0x33164a,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x551e27=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x551e27;

}this['play']();

}['bind'](this),0x3e8*_0x3c67a3+this['playDelay']),0x4===_0x44f581['readyState']||!_0x44f581['readyState']&&navigator['isCocoonJS'])_0x44f581['readyState']=0x4,_0x44f581['currentTime']=_0x33164a,_0x44f581['muted']=this['muteFlag']||_0x44f581['muted'],_0x44f581['volume']=this['_volume'],setTimeout(function(){
_0x44f581['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x4bcaa5=function(){
typeof('function'==this['play'])&&(this['play'](),_0x44f581['removeEventListener']('canplaythrough',_0x4bcaa5,!0x1));

}['bind'](this);
_0x44f581['addEventListener']('canplaythrough',_0x4bcaa5,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x1815f3=this['audio'];
0x4==_0x1815f3['readyState']&&(this['pausedTime']=_0x1815f3['currentTime'],_0x1815f3['currentTime']=0x0,_0x1815f3['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x6ec4c6){
if(isNaN(_0x6ec4c6)||null==_0x6ec4c6)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x6ec4c6,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x407e5e){
this['parent'](_0x407e5e);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x10a4de){
this['parent'](_0x10a4de);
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
'path':'media/audio/sfx/button'
},'deployPlane':{
'path':'media/audio/sfx/bloop'
},'merge':{
'path':'media/audio/sfx/merge'
},'coin':{
'path':'media/audio/sfx/coin'
},'gift':{
'path':'media/audio/sfx/gift'
},'powerup':{
'path':'media/audio/sfx/powerup'
},'unlock':{
'path':'media/audio/sfx/unlock'
},'trash':{
'path':'media/audio/sfx/trash'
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

},'muteSFX':function(_0x32a3c6){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x32a3c6);

},'muteBGM':function(_0x123f9f){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x123f9f);

},'unmuteSFX':function(_0xd46000){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0xd46000);

},'unmuteBGM':function(_0x563e31){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x563e31);

},'muteAll':function(_0x1f0cad){
this['muteSFX'](_0x1f0cad);
this['muteBGM'](_0x1f0cad);

},'unmuteAll':function(_0x315e08){
this['unlockWebAudio']();
this['unmuteSFX'](_0x315e08);
this['unmuteBGM'](_0x315e08);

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
var _0x216932=this['getHiddenProp']();
_0x216932&&(_0x216932=_0x216932['replace'](/[H|h]idden/,'')+'visibilitychange',document['addEventListener'](_0x216932,this['visChange']));
window['addEventListener']('pagehide',function(){
ig['soundHandler']&&ig['soundHandler']['forceMuteAll']();

},!0x1);
window['addEventListener']('pageshow',function(){
ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},!0x1);

},'getHiddenProp':function(){
var _0x29af1a=['webkit','moz','ms','o'];
if('hidden'in document)return'hidden';
for(var _0x388c8d=0x0;
_0x388c8d<_0x29af1a['length'];
_0x388c8d++)if(_0x29af1a[_0x388c8d]+'Hidden'in document)return _0x29af1a[_0x388c8d]+'Hidden';
return null;

},'isHidden':function(){
var _0x22cce1=this['getHiddenProp']();
return!_0x22cce1?!0x1:document[_0x22cce1];

},'visChange':function(){
ig['soundHandler']['isHidden']()?ig['soundHandler']&&ig['soundHandler']['forceMuteAll']():ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0xf800a8;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x8d4578=this['bgmPlayer']['jukeboxPlayer'];
if(_0x8d4578){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0xf800a8=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x8e8c0f=0.1;
ig['ua']['mobile']&&(_0x8e8c0f=0.115,ig['ua']['android']&&(_0x8e8c0f=0.45,_0xf800a8&&(_0x8e8c0f=0.3)));
_0x8d4578['settings']['spritemap']['music']&&(_0xf800a8=_0x8d4578['settings']['spritemap']['music']['end']-_0x8e8c0f,_0x8d4578['getCurrentTime']()>=_0xf800a8&&(_0xf800a8=_0x8d4578['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x8d4578['play'](_0xf800a8,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x8e8c0f)):_0x8d4578['setCurrentTime'](_0xf800a8)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0xf800a8=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x8e8c0f=0.1,ig['ua']['mobile']&&(_0x8e8c0f=0.115,ig['ua']['android']&&(_0x8e8c0f=0.45,_0xf800a8&&(_0x8e8c0f=0.3))),_0x8d4578=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x8d4578=0.05),ig['music']['currentTrack']&&(_0xf800a8=ig['music']['currentTrack']['duration']-_0x8e8c0f,ig['music']['currentTrack']['currentTime']>=_0xf800a8&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x8d4578,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x8e8c0f)):ig['music']['currentTrack']['currentTime']=_0x8d4578)));

}
},'unlockWebAudio':function(){
Howler&&(Howler['ctx']&&'running'!==Howler['ctx']['state']&&Howler['ctx']['resume'](),Howler['_audioUnlocked']||'function'===typeof Howler['_unlockAudio']&&Howler['_unlockAudio']());
ig&&ig['webaudio_ctx']&&ig['webaudio_ctx']['state']&&'running'!==ig['webaudio_ctx']['state']&&ig['webaudio_ctx']['resume']();
this['bgmPlayer']['webaudio']&&this['bgmPlayer']['webaudio']['context']&&this['bgmPlayer']['webaudio']['context']['state']&&'running'!==this['bgmPlayer']['webaudio']['context']['state']&&this['bgmPlayer']['webaudio']['context']['resume']();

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

},'isSet':function(_0x3ddf7){
return null!==this['get'](_0x3ddf7);

},'initUnset':function(_0x401b18,_0xb2ff1c){
null===this['get'](_0x401b18)&&this['set'](_0x401b18,_0xb2ff1c);

},'get':function(_0x461b36){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x461b36));

}catch(_0x15f491){
return window['localStorage']['getItem'](_0x461b36);

}
},'getInt':function(_0x30e20e){
return~~this['get'](_0x30e20e);

},'getFloat':function(_0x4176b6){
return parseFloat(this['get'](_0x4176b6));

},'getBool':function(_0x28ae59){
return!!this['get'](_0x28ae59);

},'key':function(_0x324f4e){
return this['isCapable']()?window['localStorage']['key'](_0x324f4e):null;

},'set':function(_0x1969f9,_0x374f8e){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x1969f9,JSON['stringify'](_0x374f8e));

}catch(_0x5d81ed){
console['log'](_0x5d81ed);

}
},'setHighest':function(_0x12f53f,_0x50aef0){
_0x50aef0>this['getFloat'](_0x12f53f)&&this['set'](_0x12f53f,_0x50aef0);

},'remove':function(_0x6a1ee6){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x6a1ee6);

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
for(var _0x1efaa6 in this['bindings']){
this[_0x1efaa6]=_0x1efaa6;
for(var _0x52e4e5=0x0;
_0x52e4e5<this['bindings'][_0x1efaa6]['length'];
_0x52e4e5++)ig['input']['bind'](this['bindings'][_0x1efaa6][_0x52e4e5],_0x1efaa6);

}
},'getLast':function(){
return this['pos'];

},'getPos':function(){
this['pos']['set'](ig['input']['mouse']['x']/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']);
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
for(var _0x4d7f64 in this['bindings']){
this[_0x4d7f64]=_0x4d7f64;
for(var _0x2c1c6f=0x0;
_0x2c1c6f<this['bindings'][_0x4d7f64]['length'];
_0x2c1c6f++)ig['input']['bind'](this['bindings'][_0x4d7f64][_0x2c1c6f],_0x4d7f64);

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
var _0x55415e=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x55415e&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x55415e;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x3d4021){
return'object'==typeof _0x3d4021?_0x3d4021['pressed']:0x1==_0x3d4021;

},'buttonDown':function(_0x5a6daa){
if(_0x5a6daa=this['bindings'][_0x5a6daa])this['states'][_0x5a6daa]=!0x0,this['downLocks'][_0x5a6daa]||(this['presses'][_0x5a6daa]=!0x0,this['downLocks'][_0x5a6daa]=!0x0);

},'buttonUp':function(_0x440b74){
if((_0x440b74=this['bindings'][_0x440b74])&&this['downLocks'][_0x440b74]&&!this['upLocks'][_0x440b74])this['states'][_0x440b74]=!0x1,this['releases'][_0x440b74]=!0x0,this['upLocks'][_0x440b74]=!0x0;

},'clearPressed':function(){
for(var _0xc309dc in this['releases'])this['states'][_0xc309dc]=!0x1,this['downLocks'][_0xc309dc]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x2581b6,_0x37e995){
this['bindings'][_0x2581b6]=_0x37e995;

},'unbind':function(_0x2221a5){
this['releases'][this['bindings'][_0x2221a5]]=!0x0;
this['bindings'][_0x2221a5]=null;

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

},'state':function(_0x462183){
return this['states'][_0x462183];

},'pressed':function(_0x213093){
return this['presses'][_0x213093];

},'released':function(_0x205e2d){
return this['releases'][_0x205e2d];

},'clamp':function(_0x455c74,_0x119795,_0xb8113b){
return _0x455c74<_0x119795?_0x119795:_0x455c74>_0xb8113b?_0xb8113b:_0x455c74;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x29f0f7 in this['bindings']){
for(var _0x476c52=!0x1,_0x11a3ca=0x0;
_0x11a3ca<this['list']['length'];
_0x11a3ca++){
var _0x1e5d48=this['list'][_0x11a3ca];
if(_0x1e5d48&&_0x1e5d48['buttons']&&this['buttonPressed'](_0x1e5d48['buttons'][_0x29f0f7])){
_0x476c52=!0x0;
break;

}
}_0x476c52?this['buttonDown'](_0x29f0f7):this['buttonUp'](_0x29f0f7);

}for(_0x11a3ca=0x0;
_0x11a3ca<this['list']['length'];
_0x11a3ca++)if((_0x1e5d48=this['list'][_0x11a3ca])&&_0x1e5d48['axes']){
_0x29f0f7=_0x1e5d48['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x476c52=_0x1e5d48['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x28b3af=_0x1e5d48['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x1e5d48=_0x1e5d48['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x29f0f7)?0x0:_0x29f0f7;
this['leftStick']['y']+=isNaN(_0x476c52)?0x0:_0x476c52;
this['rightStick']['x']+=isNaN(_0x28b3af)?0x0:_0x28b3af;
this['rightStick']['y']+=isNaN(_0x1e5d48)?0x0:_0x1e5d48;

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
for(var _0x8e7cc4 in this['bindings'])for(var _0x497400=0x0;
_0x497400<this['bindings'][_0x8e7cc4]['length'];
_0x497400++)ig['gamepadInput']['bind'](this['bindings'][_0x8e7cc4][_0x497400],_0x8e7cc4);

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
for(var _0x5b0018=[],_0x5e1ac0=0x0;
_0x5e1ac0<ig['multitouchInput']['touches']['length'];
_0x5e1ac0++){
var _0x447a18=ig['multitouchInput']['touches'][_0x5e1ac0];
_0x5b0018['push']({
'x':_0x447a18['x'],'y':_0x447a18['y']
});

}return _0x5b0018;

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

},'touchmove':function(_0x2f7791){
if(ig['ua']['touchDevice']){
var _0x2f956c=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x24b547=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x2f956c=ig['system']['scale']*(_0x2f956c/ ig['system']['realWidth']),_0x24b547=ig['system']['scale']*(_0x24b547/ ig['system']['realHeight']);
if(_0x2f7791['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x2f7791['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x3966af={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3966af=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x1521be=0x0;
_0x1521be<_0x2f7791['touches']['length'];
_0x1521be++){
var _0x312f30=_0x2f7791['touches'][_0x1521be];
_0x312f30&&this['touches']['push']({
'x':(_0x312f30['clientX']-_0x3966af['left'])/_0x2f956c,'y':(_0x312f30['clientY']-_0x3966af['top'])/_0x24b547
});

}
}else this['windowMove'](_0x2f7791);
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0xf8c5d2){

}
}
},'touchdown':function(_0x4e492c){
var _0x4733d1=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x51cf86=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4733d1=ig['system']['scale']*(_0x4733d1/ ig['system']['realWidth']),_0x51cf86=ig['system']['scale']*(_0x51cf86/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x4e492c);
else if(ig['ua']['touchDevice']&&_0x4e492c['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x4e492c['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x4983e1={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4983e1=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x23d02a=0x0;
_0x23d02a<_0x4e492c['touches']['length'];
_0x23d02a++){
var _0x58a4a4=_0x4e492c['touches'][_0x23d02a];
_0x58a4a4&&this['touches']['push']({
'x':(_0x58a4a4['clientX']-_0x4983e1['left'])/_0x4733d1,'y':(_0x58a4a4['clientY']-_0x4983e1['top'])/_0x51cf86
});

}
}
},'touchup':function(_0x47b1b7){
var _0x4e9b36=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x4e9b36=ig['system']['scale']*(_0x4e9b36/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x47b1b7);
else{
this['lastEventUp']=_0x47b1b7;
var _0x1e87a8={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1e87a8=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x47b1b7=(_0x47b1b7['changedTouches'][0x0]['clientX']-_0x1e87a8['left'])/_0x4e9b36;
for(_0x4e9b36=0x0;
_0x4e9b36<this['touches']['length'];
_0x4e9b36++)this['touches'][_0x4e9b36]['x']>=_0x47b1b7-0x28&&this['touches'][_0x4e9b36]['x']<=_0x47b1b7+0x28&&this['touches']['splice'](_0x4e9b36,0x1);

}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x19b87a){

}
}
},'windowKeyDown':function(_0x1ab8b4){
var _0x4864ca=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x752cbc=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4864ca=ig['system']['scale']*(_0x4864ca/ ig['system']['realWidth']),_0x752cbc=ig['system']['scale']*(_0x752cbc/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x22a6bc={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x22a6bc=ig['system']['canvas']['getBoundingClientRect']());
_0x1ab8b4=_0x1ab8b4['changedTouches']?_0x1ab8b4['changedTouches']:[_0x1ab8b4];
for(var _0x3b0014=0x0;
_0x3b0014<_0x1ab8b4['length'];
++_0x3b0014){
for(var _0x3c8f67=_0x1ab8b4[_0x3b0014],_0x39cbf4='undefined'!=typeof _0x3c8f67['identifier']?_0x3c8f67['identifier']:'undefined'!=typeof _0x3c8f67['pointerId']?_0x3c8f67['pointerId']:0x1,_0x52f2cc=(_0x3c8f67['clientX']-_0x22a6bc['left'])/_0x4864ca,_0x3c8f67=(_0x3c8f67['clientY']-_0x22a6bc['top'])/_0x752cbc,_0x329646=0x0;
_0x329646<this['touches']['length'];
++_0x329646)this['touches'][_0x329646]['identifier']==_0x39cbf4&&this['touches']['splice'](_0x329646,0x1);
this['touches']['push']({
'x':_0x52f2cc,'y':_0x3c8f67,'identifier':_0x39cbf4
});

}for(_0x4864ca=0x0;
_0x4864ca<this['touches']['length'];
_0x4864ca++);

}
},'windowKeyUp':function(_0x180036){
_0x180036='undefined'!=typeof _0x180036['identifier']?_0x180036['identifier']:'undefined'!=typeof _0x180036['pointerId']?_0x180036['pointerId']:0x1;
for(var _0xa08a76=0x0;
_0xa08a76<this['touches']['length'];
++_0xa08a76)this['touches'][_0xa08a76]['identifier']==_0x180036&&this['touches']['splice'](_0xa08a76,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x29b573){

}
},'windowMove':function(_0x20a3c1){
var _0x49bcd4=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x28dded=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x49bcd4=ig['system']['scale']*(_0x49bcd4/ ig['system']['realWidth']),_0x28dded=ig['system']['scale']*(_0x28dded/ ig['system']['realHeight']),_0x5067b7={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5067b7=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x1a3ca1='undefined'!=typeof _0x20a3c1['identifier']?_0x20a3c1['identifier']:'undefined'!=typeof _0x20a3c1['pointerId']?_0x20a3c1['pointerId']:0x1,_0x405f30=0x0;
_0x405f30<this['touches']['length'];
++_0x405f30)if(this['touches'][_0x405f30]['identifier']==_0x1a3ca1){
var _0x127ea3=(_0x20a3c1['clientY']-_0x5067b7['top'])/_0x28dded;
this['touches'][_0x405f30]['x']=(_0x20a3c1['clientX']-_0x5067b7['left'])/_0x49bcd4;
this['touches'][_0x405f30]['y']=_0x127ea3;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3da68e){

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

},'initUnset':function(_0x428e4c,_0x3d87d9){
null===this['get'](_0x428e4c)&&this['set'](_0x428e4c,_0x3d87d9);

},'set':function(_0x36d48e,_0x53ba0d){
this['tempData'][_0x36d48e]=JSON['stringify'](_0x53ba0d);

},'setHighest':function(_0x39acd0,_0x1d4e1b){
_0x1d4e1b>this['getFloat'](_0x39acd0)&&this['set'](_0x39acd0,_0x1d4e1b);

},'get':function(_0x2e9a24){
return'undefined'==typeof this['tempData'][_0x2e9a24]?null:JSON['parse'](this['tempData'][_0x2e9a24]);

},'getInt':function(_0x599926){
return~~this['get'](_0x599926);

},'getFloat':function(_0x2c8050){
return parseFloat(this['get'](_0x2c8050));

},'getBool':function(_0x42a9dd){
return!!this['get'](_0x42a9dd);

},'isSet':function(_0x2b7960){
return null!==this['get'](_0x2b7960);

},'remove':function(_0x14a4ea){
delete this['tempData'][_0x14a4ea];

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

}catch(_0x43dd8d){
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

},'press':function(_0x1b7122){
return ig['input']['pressed'](_0x1b7122)||this['gamepad']&&this['gamepad']['press'](_0x1b7122)?!0x0:!0x1;

},'held':function(_0xe165b4){
return ig['input']['state'](_0xe165b4)||this['gamepad']&&this['gamepad']['state'](_0xe165b4)?!0x0:!0x1;

},'release':function(_0x2901dd){
return ig['input']['released'](_0x2901dd)||this['gamepad']&&this['gamepad']['released'](_0x2901dd)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x18f1c5,_0x2d31ee,_0x3c19aa,_0x311f4c,_0x3761b5){
return _0x18f1c5['x']>_0x2d31ee+_0x311f4c||_0x18f1c5['x']<_0x2d31ee||_0x18f1c5['y']>_0x3c19aa+_0x3761b5||_0x18f1c5['y']<_0x3c19aa?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x20a97a){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x1ed067){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x1ed067);

},'storageGet':function(_0x549067){
return!this['localStorageSupport']?null:this['storage']['get'](_0x549067);

},'storageSet':function(_0x1c00df,_0x206058){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x1c00df,_0x206058);

},'assert':function(_0x4e4984,_0x1e1f16,_0x4233cf){
if(_0x1e1f16!==_0x4233cf)throw'actualValue:'+_0x1e1f16+'\x20not\x20equal\x20to\x20testValue:'+_0x4233cf+'\x20at\x20'+_0x4e4984;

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
var _0xe9b710=this['storage']['get'](this['storageName']);
if(null===_0xe9b710||'undefined'===typeof _0xe9b710)_0xe9b710=this['initData']();
for(var _0x1cb987 in _0xe9b710)this['sessionData'][_0x1cb987]=_0xe9b710[_0x1cb987];
this['storage']['set'](this['storageName'],_0xe9b710);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x2fe463=this['storage']['get'](this['storageName']),_0x1061d3;
for(_0x1061d3 in _0x2fe463)_0x2fe463[_0x1061d3]=this['sessionData'][_0x1061d3];
this['storage']['set'](this['storageName'],_0x2fe463);

};
ig['Game']['prototype']['load']=function(_0x36027f){
return this['storage']['get'](this['storageName'])[_0x36027f];

};
ig['Game']['prototype']['save']=function(_0x49a02f,_0x48a481){
var _0x2a6cd6=this['storage']['get'](this['storageName']);
_0x2a6cd6[_0x49a02f]=_0x48a481;
this['storage']['set'](this['storageName'],_0x2a6cd6);

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'desktopCoverDIVID':'play-desktop','splashDesktop':new ig['Image']('media/graphics/splash/desktop/cover.png'),'splashMobile':new ig['Image']('media/graphics/splash/mobile/cover.png'),'loadingBack':new ig['Image']('media/graphics/loading/load_back.png'),'loadingFill':new ig['Image']('media/graphics/loading/load_fill.png'),'customFonts':['mainfont'],'init':function(_0x4554ca,_0x415e49){
this['parent'](_0x4554ca,_0x415e49);
ig['apiHandler']['run']('MJSPreroll');
this['preloadFonts']();

},'preloadFonts':function(){
var _0x30858f=ig['system']['context'];
_0x30858f['fillStyle']='#000000';
if(this['customFonts']&&this['customFonts']['length'])for(var _0x2094e8=0x0;
_0x2094e8<this['customFonts']['length'];
_0x2094e8++)_0x30858f['font']='18px\x20'+this['customFonts'][_0x2094e8],_0x30858f['fillText']('preload\x20bowlby\x20font',0x0,0x0);

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
this['draw']();
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}['bind'](this)):ig['system']['setGame'](MyGame);

},'tapToStartDiv':function(_0x3abaf8){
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
\x20font-family:\x20montserrat;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>';
(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['desktopCoverDIVID']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['desktopCoverDIVID']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0xd591ae){
console['log'](_0xd591ae);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['desktopCoverDIV']['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x3abaf8&&_0x3abaf8();

}['bind'](this));

}
},'animate':function(){
ig['Timer']['step']();
this['customAnim']['update']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop');
0x2>this['drawCheck']&&this['drawCheck']++;
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x51b216=ig['system']['scale'];
ig['ua']['mobile']?this['splashMobile']['draw'](0x0,0x0):this['splashDesktop']['draw'](0x0,0x0);
this['loadingBack']['draw'](ig['system']['width']/0x2-0.5*this['loadingBack']['width'],0.85*ig['system']['height']-0.5*this['loadingBack']['height']);
var _0x44c7b7=ig['system']['context'];
_0x44c7b7['save']();
_0x44c7b7['beginPath']();
_0x44c7b7['rect'](ig['system']['width']/0x2-0.5*this['loadingBack']['width'],0.85*ig['system']['height']-0.5*this['loadingBack']['height'],this['loadingBack']['width']*this['_drawStatus'],this['loadingBack']['height']);
_0x44c7b7['clip']();
this['loadingFill']['draw'](ig['system']['width']/0x2-0.5*this['loadingFill']['width'],0.85*ig['system']['height']-0.5*this['loadingFill']['height']);
_0x44c7b7['restore']();
var _0x44c7b7=0.77*ig['system']['height'],_0x59fa97=_STRINGS['Splash']['Loading'],_0x285e23;
_0x285e23=ig['system']['width']/0x2;
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['font']='40px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_0x59fa97,_0x285e23,_0x44c7b7*_0x51b216+0x12);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x3d3487){
for(var _0x161817=0x0;
_0x161817<this['length'];
++_0x161817)if(this[_0x161817]===_0x3d3487)return _0x161817;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x16c175=[],_0x456278=0x0;
_0x456278<this['tweens']['length'];
_0x456278++)this['tweens'][_0x456278]['update'](),this['tweens'][_0x456278]['complete']||_0x16c175['push'](this['tweens'][_0x456278]);
this['tweens']=_0x16c175;

}
};
ig['Entity']['prototype']['tween']=function(_0x39e456,_0x2cbbe5,_0x30604b){
_0x39e456=new ig['Tween'](this,_0x39e456,_0x2cbbe5,_0x30604b);
this['tweens']['push'](_0x39e456);
return _0x39e456;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x56bcc6=0x0;
_0x56bcc6<this['tweens']['length'];
_0x56bcc6++)this['tweens'][_0x56bcc6]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x48b512=0x0;
_0x48b512<this['tweens']['length'];
_0x48b512++)this['tweens'][_0x48b512]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x4079de){
for(var _0x5b8bf7=0x0;
_0x5b8bf7<this['tweens']['length'];
_0x5b8bf7++)this['tweens'][_0x5b8bf7]['stop'](_0x4079de);

};
ig['Tween']=function(_0xb9cb1a,_0x13666e,_0x1ccb0f,_0x3803cb){
var _0xb96173={

},_0x1d34df={

},_0x3e9dae={

},_0x228e55=0x0,_0x1479a3=!0x1,_0x4b9c58=!0x1,_0x522708=!0x1;
this['duration']=_0x1ccb0f;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x3803cb);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x1acab8){
_0x522708=_0x1acab8;

};
this['initEnd']=function(_0x8af6de,_0x1019e6,_0x57cb12){
if('object'!==typeof _0x1019e6[_0x8af6de])_0x57cb12[_0x8af6de]=_0x1019e6[_0x8af6de];
else for(subprop in _0x1019e6[_0x8af6de])_0x57cb12[_0x8af6de]||(_0x57cb12[_0x8af6de]={

}),this['initEnd'](subprop,_0x1019e6[_0x8af6de],_0x57cb12[_0x8af6de]);

};
this['initStart']=function(_0x3b542e,_0x5ae95c,_0x1dc627,_0x18d10a){
if('object'!==typeof _0x1dc627[_0x3b542e])'undefined'!==typeof _0x5ae95c[_0x3b542e]&&(_0x18d10a[_0x3b542e]=_0x1dc627[_0x3b542e]);
else for(subprop in _0x1dc627[_0x3b542e])_0x18d10a[_0x3b542e]||(_0x18d10a[_0x3b542e]={

}),'undefined'!==typeof _0x5ae95c[_0x3b542e]&&this['initStart'](subprop,_0x5ae95c[_0x3b542e],_0x1dc627[_0x3b542e],_0x18d10a[_0x3b542e]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x228e55=0x0;
-0x1==_0xb9cb1a['tweens']['indexOf'](this)&&_0xb9cb1a['tweens']['push'](this);
_0x4b9c58=!0x0;
_0x1479a3=new ig['Timer']();
for(var _0x5b7b26 in _0x13666e)this['initEnd'](_0x5b7b26,_0x13666e,_0x1d34df);
for(_0x5b7b26 in _0x1d34df)this['initStart'](_0x5b7b26,_0x1d34df,_0xb9cb1a,_0xb96173),this['initDelta'](_0x5b7b26,_0x3e9dae,_0xb9cb1a,_0x1d34df);

};
this['initDelta']=function(_0x378758,_0x2aba90,_0x32c5df,_0x20596e){
if('object'!==typeof _0x20596e[_0x378758])_0x2aba90[_0x378758]=_0x20596e[_0x378758]-_0x32c5df[_0x378758];
else for(subprop in _0x20596e[_0x378758])_0x2aba90[_0x378758]||(_0x2aba90[_0x378758]={

}),this['initDelta'](subprop,_0x2aba90[_0x378758],_0x32c5df[_0x378758],_0x20596e[_0x378758]);

};
this['propUpdate']=function(_0x546405,_0x48dd09,_0x1f68b6,_0x2f94ea,_0x4c7d7d){
if('object'!==typeof _0x1f68b6[_0x546405])_0x48dd09[_0x546405]='undefined'!=typeof _0x1f68b6[_0x546405]?_0x1f68b6[_0x546405]+_0x2f94ea[_0x546405]*_0x4c7d7d:_0x48dd09[_0x546405];
else for(subprop in _0x1f68b6[_0x546405])this['propUpdate'](subprop,_0x48dd09[_0x546405],_0x1f68b6[_0x546405],_0x2f94ea[_0x546405],_0x4c7d7d);

};
this['propSet']=function(_0x5cad0c,_0x3c7a1d,_0x387a86){
if('object'!==typeof _0x3c7a1d[_0x5cad0c])_0x387a86[_0x5cad0c]=_0x3c7a1d[_0x5cad0c];
else for(subprop in _0x3c7a1d[_0x5cad0c])_0x387a86[_0x5cad0c]||(_0x387a86[_0x5cad0c]={

}),this['propSet'](subprop,_0x3c7a1d[_0x5cad0c],_0x387a86[_0x5cad0c]);

};
this['update']=function(){
if(!_0x4b9c58)return!0x1;
if(this['delay']){
if(_0x1479a3['delta']()<this['delay'])return;
this['delay']=0x0;
_0x1479a3['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x55c769=(_0x1479a3['delta']()+_0x228e55)/this['duration'],_0x55c769=0x1<_0x55c769?0x1:_0x55c769,_0xe87406=this['easing'](_0x55c769);
for(property in _0x3e9dae)this['propUpdate'](property,_0xb9cb1a,_0xb96173,_0x3e9dae,_0xe87406);
if(0x1<=_0x55c769){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x522708&&_0x522708['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0xb96173)this['propSet'](property,_0xb96173,_0xb9cb1a);
_0x228e55=0x0;
_0x1479a3['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x55c769={

};
_0xe87406={

};
ig['merge'](_0x55c769,_0x1d34df);
ig['merge'](_0xe87406,_0xb96173);
ig['merge'](_0xb96173,_0x55c769);
ig['merge'](_0x1d34df,_0xe87406);
for(property in _0x1d34df)this['initDelta'](property,_0x3e9dae,_0xb9cb1a,_0x1d34df);
_0x228e55=0x0;
_0x1479a3['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x1479a3&&_0x1479a3['delta']&&(_0x228e55+=_0x1479a3['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x1479a3&&_0x1479a3['reset']&&_0x1479a3['reset']();

};
this['stop']=function(_0x1ac769){
_0x1ac769&&(this['loop']=this['complete']=this['paused']=!0x1,_0x228e55+=_0x1ccb0f,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x53962c){
return _0x53962c;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x515d2d){
return _0x515d2d*_0x515d2d;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x4c44cf){
return-_0x4c44cf*(_0x4c44cf-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x31294d){
return 0x1>(_0x31294d*=0x2)?0.5*_0x31294d*_0x31294d:-0.5*(--_0x31294d*(_0x31294d-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x71e50a){
return _0x71e50a*_0x71e50a*_0x71e50a;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x3f5dba){
return--_0x3f5dba*_0x3f5dba*_0x3f5dba+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x4715de){
return 0x1>(_0x4715de*=0x2)?0.5*_0x4715de*_0x4715de*_0x4715de:0.5*((_0x4715de-=0x2)*_0x4715de*_0x4715de+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x1041bc){
return _0x1041bc*_0x1041bc*_0x1041bc*_0x1041bc;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x2d3479){
return-(--_0x2d3479*_0x2d3479*_0x2d3479*_0x2d3479-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x8c65bb){
return 0x1>(_0x8c65bb*=0x2)?0.5*_0x8c65bb*_0x8c65bb*_0x8c65bb*_0x8c65bb:-0.5*((_0x8c65bb-=0x2)*_0x8c65bb*_0x8c65bb*_0x8c65bb-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x43be7e){
return _0x43be7e*_0x43be7e*_0x43be7e*_0x43be7e*_0x43be7e;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x470e01){
return(_0x470e01-=0x1)*_0x470e01*_0x470e01*_0x470e01*_0x470e01+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x5463ea){
return 0x1>(_0x5463ea*=0x2)?0.5*_0x5463ea*_0x5463ea*_0x5463ea*_0x5463ea*_0x5463ea:0.5*((_0x5463ea-=0x2)*_0x5463ea*_0x5463ea*_0x5463ea*_0x5463ea+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x4bf34d){
return-Math['cos'](_0x4bf34d*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x4b13e8){
return Math['sin'](_0x4b13e8*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x133f38){
return-0.5*(Math['cos'](Math['PI']*_0x133f38)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x5eb734){
return 0x0==_0x5eb734?0x0:Math['pow'](0x2,0xa*(_0x5eb734-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x3c5890){
return 0x1==_0x3c5890?0x1:-Math['pow'](0x2,-0xa*_0x3c5890)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x36c4e7){
return 0x0==_0x36c4e7?0x0:0x1==_0x36c4e7?0x1:0x1>(_0x36c4e7*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x36c4e7-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x36c4e7-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x2e55dd){
return-(Math['sqrt'](0x1-_0x2e55dd*_0x2e55dd)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0xe0cbe7){
return Math['sqrt'](0x1- --_0xe0cbe7*_0xe0cbe7);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x13795c){
return 0x1>(_0x13795c/=0.5)?-0.5*(Math['sqrt'](0x1-_0x13795c*_0x13795c)-0x1):0.5*(Math['sqrt'](0x1-(_0x13795c-=0x2)*_0x13795c)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x1cfc42){
var _0x59682c,_0x3a6962=0.1,_0x3f61bc=0.4;
if(0x0==_0x1cfc42)return 0x0;
if(0x1==_0x1cfc42)return 0x1;
_0x3f61bc||(_0x3f61bc=0.3);
!_0x3a6962||0x1>_0x3a6962?(_0x3a6962=0x1,_0x59682c=_0x3f61bc/0x4):_0x59682c=_0x3f61bc/(0x2*Math['PI'])*Math['asin'](0x1/_0x3a6962);
return-(_0x3a6962*Math['pow'](0x2,0xa*(_0x1cfc42-=0x1))*Math['sin'](0x2*(_0x1cfc42-_0x59682c)*Math['PI']/_0x3f61bc));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x6804ef){
var _0x402545,_0x1f18c9=0.1,_0x120038=0.4;
if(0x0==_0x6804ef)return 0x0;
if(0x1==_0x6804ef)return 0x1;
_0x120038||(_0x120038=0.3);
!_0x1f18c9||0x1>_0x1f18c9?(_0x1f18c9=0x1,_0x402545=_0x120038/0x4):_0x402545=_0x120038/(0x2*Math['PI'])*Math['asin'](0x1/_0x1f18c9);
return _0x1f18c9*Math['pow'](0x2,-0xa*_0x6804ef)*Math['sin'](0x2*(_0x6804ef-_0x402545)*Math['PI']/_0x120038)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x15557a){
var _0x39c183,_0x6ee540=0.1,_0x16cf66=0.4;
if(0x0==_0x15557a)return 0x0;
if(0x1==_0x15557a)return 0x1;
_0x16cf66||(_0x16cf66=0.3);
!_0x6ee540||0x1>_0x6ee540?(_0x6ee540=0x1,_0x39c183=_0x16cf66/0x4):_0x39c183=_0x16cf66/(0x2*Math['PI'])*Math['asin'](0x1/_0x6ee540);
return 0x1>(_0x15557a*=0x2)?-0.5*_0x6ee540*Math['pow'](0x2,0xa*(_0x15557a-=0x1))*Math['sin'](0x2*(_0x15557a-_0x39c183)*Math['PI']/_0x16cf66):0.5*_0x6ee540*Math['pow'](0x2,-0xa*(_0x15557a-=0x1))*Math['sin'](0x2*(_0x15557a-_0x39c183)*Math['PI']/_0x16cf66)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x1a7804){
return _0x1a7804*_0x1a7804*(2.70158*_0x1a7804-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x661c7c){
return(_0x661c7c-=0x1)*_0x661c7c*(2.70158*_0x661c7c+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x45f231){
return 0x1>(_0x45f231*=0x2)?0.5*_0x45f231*_0x45f231*(3.5949095*_0x45f231-2.5949095):0.5*((_0x45f231-=0x2)*_0x45f231*(3.5949095*_0x45f231+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x1bb75d){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x1bb75d);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x3f53d0){
return(_0x3f53d0/=0x1)<0x1/2.75?7.5625*_0x3f53d0*_0x3f53d0:_0x3f53d0<0x2/2.75?7.5625*(_0x3f53d0-=1.5/2.75)*_0x3f53d0+0.75:_0x3f53d0<2.5/2.75?7.5625*(_0x3f53d0-=2.25/2.75)*_0x3f53d0+0.9375:7.5625*(_0x3f53d0-=2.625/2.75)*_0x3f53d0+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x56cc5a){
return 0.5>_0x56cc5a?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x56cc5a):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x56cc5a-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x54315b,_0x70a5b1){
var _0x37612a=_0x54315b['length']-0x1,_0x44a1fa=_0x37612a*_0x70a5b1,_0x4bb460=Math['floor'](_0x44a1fa),_0x505149=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x70a5b1?_0x505149(_0x54315b[0x0],_0x54315b[0x1],_0x44a1fa):0x1<_0x70a5b1?_0x505149(_0x54315b[_0x37612a],_0x54315b[_0x37612a-0x1],_0x37612a-_0x44a1fa):_0x505149(_0x54315b[_0x4bb460],_0x54315b[_0x4bb460+0x1>_0x37612a?_0x37612a:_0x4bb460+0x1],_0x44a1fa-_0x4bb460);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x5bc31a){
this['standing']=!0x1;
_0x5bc31a['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x5bc31a['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x5bc31a['collision']['slope']){
var _0x5bf631=_0x5bc31a['collision']['slope'];
if(0x0<this['bounciness']){
var _0x491444=this['vel']['x']*_0x5bf631['nx']+this['vel']['y']*_0x5bf631['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x5bf631['nx']*_0x491444)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x5bf631['ny']*_0x491444)*this['bounciness'];

}else _0x491444=(this['vel']['x']*_0x5bf631['x']+this['vel']['y']*_0x5bf631['y'])/(_0x5bf631['x']*_0x5bf631['x']+_0x5bf631['y']*_0x5bf631['y']),this['vel']['x']=_0x5bf631['x']*_0x491444,this['vel']['y']=_0x5bf631['y']*_0x491444,_0x5bf631=Math['atan2'](_0x5bf631['x'],_0x5bf631['y']),_0x5bf631>this['slopeStanding']['min']&&_0x5bf631<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x5bc31a['pos']['x'];
this['pos']['y']=_0x5bc31a['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x14b32c){
for(var _0x1aae1c=0x0;
_0x1aae1c<this['length'];
++_0x1aae1c)if(this[_0x1aae1c]===_0x14b32c)return _0x1aae1c;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x3dd95f){
this['_tweens']['push'](_0x3dd95f);

},'remove':function(_0x2f8401){
_0x2f8401=this['_tweens']['indexOf'](_0x2f8401);
-0x1!==_0x2f8401&&this['_tweens']['splice'](_0x2f8401,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x176739=0x0,_0xe68fb3=null;
_0x176739<this['_tweens']['length'];
)_0xe68fb3=this['_tweens'][_0x176739],_0xe68fb3['_isPlaying']&&(this['_systemPausedTweens']['push'](_0xe68fb3),_0xe68fb3['pause']()),_0x176739++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x4088ca=0x0;
_0x4088ca<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x4088ca]['resume'](),_0x4088ca++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x819ae5,_0x463ae5){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x50aa68=0x0;
for(_0x819ae5=void 0x0!==_0x819ae5?_0x819ae5:ig['game']['tweens']['now']();
_0x50aa68<this['_tweens']['length'];
)this['_tweens'][_0x50aa68]['update'](_0x819ae5)||_0x463ae5?_0x50aa68++:this['_tweens']['splice'](_0x50aa68,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x43eff5){
this['_object']=_0x43eff5;

},'to':function(_0x41affb,_0x31973c){
this['_valuesEnd']=_0x41affb;
void 0x0!==_0x31973c&&(this['_duration']=_0x31973c);
return this;

},'start':function(_0x11377f){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x11377f?_0x11377f:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x135a8e in this['_valuesEnd']){
if(this['_valuesEnd'][_0x135a8e]instanceof Array){
if(0x0===this['_valuesEnd'][_0x135a8e]['length'])continue;
this['_valuesEnd'][_0x135a8e]=[this['_object'][_0x135a8e]]['concat'](this['_valuesEnd'][_0x135a8e]);

}void 0x0!==this['_object'][_0x135a8e]&&(this['_valuesStart'][_0x135a8e]=this['_object'][_0x135a8e],!0x1===this['_valuesStart'][_0x135a8e]instanceof Array&&(this['_valuesStart'][_0x135a8e]*=0x1),this['_valuesStartRepeat'][_0x135a8e]=this['_valuesStart'][_0x135a8e]||0x0);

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
var _0x52fe94=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x52fe94;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x2c8b1b=0x0,_0x552a76=this['_chainedTweens']['length'];
_0x2c8b1b<_0x552a76;
_0x2c8b1b++)this['_chainedTweens'][_0x2c8b1b]['stop']();

},'delay':function(_0x568489){
this['_delayTime']=_0x568489;
return this;

},'repeat':function(_0x3b56fb){
this['_repeat']=_0x3b56fb;
return this;

},'repeatDelay':function(_0x3c086e){
this['_repeatDelayTime']=_0x3c086e;
return this;

},'yoyo':function(_0x2e8e05){
this['_yoyo']=_0x2e8e05;
return this;

},'easing':function(_0x20bfbb){
this['_easingFunction']=_0x20bfbb;
return this;

},'interpolation':function(_0x2e587b){
this['_interpolationFunction']=_0x2e587b;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x3b79d3){
this['_onStartCallback']=_0x3b79d3;
return this;

},'onUpdate':function(_0x182cb2){
this['_onUpdateCallback']=_0x182cb2;
return this;

},'onComplete':function(_0xb93850){
this['_onCompleteCallback']=_0xb93850;
return this;

},'onStop':function(_0x92c076){
this['_onStopCallback']=_0x92c076;
return this;

},'onPause':function(_0x1f9c21){
this['_onPauseCallback']=_0x1f9c21;
return this;

},'onResume':function(_0x49b386){
this['_onResumeCallback']=_0x49b386;
return this;

},'update':function(_0x2860b2){
var _0x5a399c,_0x594ed1,_0x5f03a3;
if(_0x2860b2<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x594ed1=(_0x2860b2-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x594ed1=0x1<_0x594ed1?0x1:_0x594ed1;
_0x5f03a3=this['_easingFunction'](_0x594ed1);
for(_0x5a399c in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x5a399c]){
var _0xbd8880=this['_valuesStart'][_0x5a399c]||0x0,_0x387189=this['_valuesEnd'][_0x5a399c];
_0x387189 instanceof Array?this['_object'][_0x5a399c]=this['_interpolationFunction'](_0x387189,_0x5f03a3):('string'===typeof _0x387189&&(_0x387189='+'===_0x387189['charAt'](0x0)||'-'===_0x387189['charAt'](0x0)?_0xbd8880+parseFloat(_0x387189):parseFloat(_0x387189)),'number'===typeof _0x387189&&(this['_object'][_0x5a399c]=_0xbd8880+(_0x387189-_0xbd8880)*_0x5f03a3));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x5f03a3);
if(0x1===_0x594ed1)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x5a399c in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x5a399c]&&(this['_valuesStartRepeat'][_0x5a399c]=_valuesStartRepeat[_0x5a399c]+parseFloat(_valuesEnd[_0x5a399c])),this['_yoyo']&&(_0x594ed1=this['_valuesStartRepeat'][_0x5a399c],this['_valuesStartRepeat'][_0x5a399c]=this['_valuesEnd'][_0x5a399c],this['_valuesEnd'][_0x5a399c]=_0x594ed1),this['_valuesStart'][_0x5a399c]=this['_valuesStartRepeat'][_0x5a399c];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x2860b2+this['_repeatDelayTime']:_0x2860b2+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x2860b2=0x0;
for(_0x5a399c=this['_chainedTweens']['length'];
_0x2860b2<_0x5a399c;
_0x2860b2++)this['_chainedTweens'][_0x2860b2]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x58e45e=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x1e0899,_0x522706){
var _0x2a0794=_0x1e0899['length']-0x1,_0x1ce631=_0x2a0794*_0x522706,_0x52d839=Math['floor'](_0x1ce631),_0x447be8=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x522706?_0x447be8(_0x1e0899[0x0],_0x1e0899[0x1],_0x1ce631):0x1<_0x522706?_0x447be8(_0x1e0899[_0x2a0794],_0x1e0899[_0x2a0794-0x1],_0x2a0794-_0x1ce631):_0x447be8(_0x1e0899[_0x52d839],_0x1e0899[_0x52d839+0x1>_0x2a0794?_0x2a0794:_0x52d839+0x1],_0x1ce631-_0x52d839);

},'Bezier':function(_0x2d2e1d,_0x37e7fa){
for(var _0x2d0bb0=0x0,_0xc4ca35=_0x2d2e1d['length']-0x1,_0x5b02be=Math['pow'],_0x155694=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x4b8899=0x0;
_0x4b8899<=_0xc4ca35;
_0x4b8899++)_0x2d0bb0+=_0x5b02be(0x1-_0x37e7fa,_0xc4ca35-_0x4b8899)*_0x5b02be(_0x37e7fa,_0x4b8899)*_0x2d2e1d[_0x4b8899]*_0x155694(_0xc4ca35,_0x4b8899);
return _0x2d0bb0;

},'CatmullRom':function(_0x9df0c9,_0x5d0388){
var _0x1a20f8=_0x9df0c9['length']-0x1,_0x31f43b=_0x1a20f8*_0x5d0388,_0x27d497=Math['floor'](_0x31f43b),_0x45ff6a=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x9df0c9[0x0]===_0x9df0c9[_0x1a20f8]?(0x0>_0x5d0388&&(_0x27d497=Math['floor'](_0x31f43b=_0x1a20f8*(0x1+_0x5d0388))),_0x45ff6a(_0x9df0c9[(_0x27d497-0x1+_0x1a20f8)%_0x1a20f8],_0x9df0c9[_0x27d497],_0x9df0c9[(_0x27d497+0x1)%_0x1a20f8],_0x9df0c9[(_0x27d497+0x2)%_0x1a20f8],_0x31f43b-_0x27d497)):0x0>_0x5d0388?_0x9df0c9[0x0]-(_0x45ff6a(_0x9df0c9[0x0],_0x9df0c9[0x0],_0x9df0c9[0x1],_0x9df0c9[0x1],-_0x31f43b)-_0x9df0c9[0x0]):0x1<_0x5d0388?_0x9df0c9[_0x1a20f8]-(_0x45ff6a(_0x9df0c9[_0x1a20f8],_0x9df0c9[_0x1a20f8],_0x9df0c9[_0x1a20f8-0x1],_0x9df0c9[_0x1a20f8-0x1],_0x31f43b-_0x1a20f8)-_0x9df0c9[_0x1a20f8]):_0x45ff6a(_0x9df0c9[_0x27d497?_0x27d497-0x1:0x0],_0x9df0c9[_0x27d497],_0x9df0c9[_0x1a20f8<_0x27d497+0x1?_0x1a20f8:_0x27d497+0x1],_0x9df0c9[_0x1a20f8<_0x27d497+0x2?_0x1a20f8:_0x27d497+0x2],_0x31f43b-_0x27d497);

},'Utils':{
'Linear':function(_0x34ed06,_0xc5cf3b,_0x35acf9){
return(_0xc5cf3b-_0x34ed06)*_0x35acf9+_0x34ed06;

},'Bernstein':function(_0x29b1e8,_0x47731f){
var _0x291849=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x291849(_0x29b1e8)/_0x291849(_0x47731f)/_0x291849(_0x29b1e8-_0x47731f);

},'Factorial':function(_0x1e8677){
var _0x4b12ce=0x1;
if(_0x58e45e[_0x1e8677])return _0x58e45e[_0x1e8677];
for(var _0x14d9e3=_0x1e8677;
0x1<_0x14d9e3;
_0x14d9e3--)_0x4b12ce*=_0x14d9e3;
return _0x58e45e[_0x1e8677]=_0x4b12ce;

},'CatmullRom':function(_0x6932fa,_0x37d652,_0x1f1070,_0xcddc4f,_0x108f9a){
_0x6932fa=0.5*(_0x1f1070-_0x6932fa);
_0xcddc4f=0.5*(_0xcddc4f-_0x37d652);
var _0x13b7c3=_0x108f9a*_0x108f9a;
return(0x2*_0x37d652-0x2*_0x1f1070+_0x6932fa+_0xcddc4f)*_0x108f9a*_0x13b7c3+(-0x3*_0x37d652+0x3*_0x1f1070-0x2*_0x6932fa-_0xcddc4f)*_0x13b7c3+_0x6932fa*_0x108f9a+_0x37d652;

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

}var _0x56efea=getQueryVariable('webview');
if(_0x56efea)switch(_0x56efea){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x56efea=getQueryVariable('debug'))switch(_0x56efea){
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
'init':function(_0x20defc,_0x227018){
this['game']=_0x20defc;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x227018);

},'loadLevel':function(_0x49d015){
for(var _0x4f6024 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x23cee7=ig['domHandler']['getElementById']('#'+_0x4f6024);
ig['domHandler']['hide'](_0x23cee7);

}this['currentLevel']=_0x49d015;
this['game']['loadLevel'](this['levels'][_0x49d015]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x1f6e32){
this['currentLevel']=_0x1f6e32;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x1f6e32]);
return!0x0;

},'append':function(_0x1f617d){
newLevels=[];
return'object'===typeof _0x1f617d?(_0x1f617d['constructor']===[]['constructor']?newLevels=_0x1f617d:newLevels[0x0]=_0x1f617d,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x30499e){
var _0x5469d3=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x30499e&&(_0x5469d3=i);
return 0x0<=_0x5469d3?this['loadLevel'](_0x5469d3):!0x1;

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

},'isSet':function(_0x282055){
return null!==this['get'](_0x282055);

},'initUnset':function(_0x29c9e5,_0x220d25){
null===this['get'](_0x29c9e5)&&this['set'](_0x29c9e5,_0x220d25);

},'get':function(_0x4ea41f){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x4ea41f));

}catch(_0x3d32e2){
return window['localStorage']['getItem'](_0x4ea41f);

}
},'getInt':function(_0x387d12){
return~~this['get'](_0x387d12);

},'getFloat':function(_0x2d7035){
return parseFloat(this['get'](_0x2d7035));

},'getBool':function(_0x4f64c7){
return!!this['get'](_0x4f64c7);

},'key':function(_0x4d4262){
return this['isCapable']()?window['localStorage']['key'](_0x4d4262):null;

},'set':function(_0x27797,_0x1d0a89){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x27797,JSON['stringify'](_0x1d0a89));

}catch(_0x1d0cd5){
console['log'](_0x1d0cd5);

}
},'setHighest':function(_0xc7f693,_0xbc712f){
_0xbc712f>this['getFloat'](_0xc7f693)&&this['set'](_0xc7f693,_0xbc712f);

},'remove':function(_0x2b2141){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x2b2141);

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
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x558f6c){

}
},'requestFullscreen':function(){
var _0x561ea5=document['documentElement'];
_0x561ea5['requestFullscreen']?_0x561ea5['requestFullscreen']():_0x561ea5['webkitRequestFullscreen']?_0x561ea5['webkitRequestFullscreen']():_0x561ea5['mozRequestFullScreen']?_0x561ea5['mozRequestFullScreen']():_0x561ea5['msRequestFullscreen']?_0x561ea5['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x4d0fc0){
var _0x542934=ig['Fullscreen']['divs'],_0x2839b6;
for(_0x2839b6 in _0x542934)_0x542934=ig['domHandler']['getElementById']('#'+_0x2839b6),ig['domHandler']['hide'](_0x542934);
return this['parent'](_0x4d0fc0);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x4594d1=ig['Fullscreen']['divs'],_0x2938fa;
for(_0x2938fa in _0x4594d1){
var _0x2457d1=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x638ba4=ig['domHandler']['getElementById']('#'+_0x2938fa),_0x418536=_0x4594d1[_0x2938fa]['entity_pos_x'],_0x278802=_0x4594d1[_0x2938fa]['entity_pos_y'],_0x399084=_0x4594d1[_0x2938fa]['width'],_0xcba3a=_0x4594d1[_0x2938fa]['height'],_0xff0095=ig['domHandler']['getElementById']('#canvas'),_0x4abf76=ig['domHandler']['getOffsets'](_0xff0095);
ig['ua']['mobile']?(_0xff0095=_0x4abf76['left'],_0x4abf76=_0x4abf76['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x418536=Math['floor'](_0xff0095+_0x418536*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x278802=Math['floor'](_0x4abf76+_0x278802*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x399084=Math['floor'](_0x399084*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xcba3a=Math['floor'](_0xcba3a*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x418536=Math['floor'](_0x418536*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x278802=Math['floor'](_0x278802*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x399084=Math['floor'](_0x399084*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xcba3a=Math['floor'](_0xcba3a*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0xff0095=_0x4abf76['left'],_0x4abf76=_0x4abf76['top'],_0x418536=Math['floor'](_0xff0095+_0x418536*_0x2457d1)+'px',_0x278802=Math['floor'](_0x4abf76+_0x278802*_0x2457d1)+'px',_0x399084=Math['floor'](_0x399084*_0x2457d1)+'px',_0xcba3a=Math['floor'](_0xcba3a*_0x2457d1)+'px');
ig['domHandler']['css'](_0x638ba4,{
'float':'left','position':'absolute','left':_0x418536,'top':_0x278802,'width':_0x399084,'height':_0xcba3a,'z-index':0x3
});
_0x4594d1[_0x2938fa]['font-size']&&ig['domHandler']['css'](_0x638ba4,{
'font-size':_0x4594d1[_0x2938fa]['font-size']*_0x2457d1+'px'
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x49f9d8,_0x185c56,_0x1cb89c){
this['parent'](_0x49f9d8,_0x185c56,_0x1cb89c);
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
var _0x1a242c=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x1a242c?(ig['domHandler']['show'](_0x1a242c),ig['domHandler']['attr'](_0x1a242c,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x484bb0,_0x3cac7d){
_0x484bb0=this['pos']['x'];
_0x3cac7d=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0x484bb0&&this['prevPos']['y']===_0x3cac7d)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x484bb0,this['prevPos']['y']=_0x3cac7d);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x14182c=this['identifier'],_0x49b19a=this['invisImagePath'],_0x5336af=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x5336af,'id',_0x14182c);
ig['domHandler']['attr'](_0x5336af,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x1beecb=ig['domHandler']['create']('a'),_0x1d9417=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x1d9417,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x1d9417,'src',_0x49b19a);
_0x49b19a=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0xd37997=ig['domHandler']['getElementById']('#canvas'),_0xd37997=ig['domHandler']['getOffsets'](_0xd37997),_0x3e43d2=_0xd37997['left'],_0x4e00e5=_0xd37997['top'];
console['log'](_0xd37997['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0xd37997=Math['floor'](_0x3e43d2+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4e00e5=Math['floor'](_0x4e00e5+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x3e43d2=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x49b19a=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0xd37997=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4e00e5=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3e43d2=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x49b19a=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0xd37997=ig['domHandler']['getElementById']('#canvas'),_0xd37997=ig['domHandler']['getOffsets'](_0xd37997),_0x3e43d2=_0xd37997['left'],_0x4e00e5=_0xd37997['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0xd37997=Math['floor'](_0x3e43d2+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4e00e5=Math['floor'](_0x4e00e5+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3e43d2=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x49b19a=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0xd37997=Math['floor'](_0x3e43d2+this['pos']['x']*_0x49b19a)+'px',_0x4e00e5=Math['floor'](_0x4e00e5+this['pos']['y']*_0x49b19a)+'px',_0x3e43d2=Math['floor'](this['size']['x']*_0x49b19a)+'px',_0x49b19a=Math['floor'](this['size']['y']*_0x49b19a)+'px');
ig['domHandler']['css'](_0x5336af,{
'float':'left','position':'absolute','left':_0xd37997,'top':_0x4e00e5,'width':_0x3e43d2,'height':_0x49b19a,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x5336af,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x1beecb,_0x1d9417);
ig['domHandler']['appendChild'](_0x5336af,_0x1beecb);
ig['domHandler']['appendToBody'](_0x5336af);
ig['Fullscreen']['divs'][_0x14182c]={

};
ig['Fullscreen']['divs'][_0x14182c]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x14182c]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x14182c]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x14182c]['entity_pos_y']=this['pos']['y'];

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
},'init':function(_0x3804ec,_0x21778b,_0x5f1669){
this['parent'](_0x3804ec,_0x21778b,_0x5f1669);
this['_offset']['x']=this['offset']['x'];
this['_offset']['y']=this['offset']['y'];
this['_size']['x']=this['size']['x'];
this['_size']['y']=this['size']['y'];
this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x7b5c0c=ig['system']['context'];
_0x7b5c0c['save']();
_0x7b5c0c['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y']));
_0x7b5c0c['scale'](this['_scale']['x'],this['_scale']['y']);
null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0);
_0x7b5c0c['restore']();

},'setScale':function(_0x5e65ec,_0x9c667e){
var _0x5db57a=this['size']['x'],_0x2b247c=this['size']['y'];
this['scale']['x']=_0x5e65ec||this['scale']['x'];
this['scale']['y']=_0x9c667e||this['scale']['y'];
this['_scale']['x']=this['scale']['x']/ ig['system']['scale'];
this['_scale']['y']=this['scale']['y']/ ig['system']['scale'];
this['offset']['x']=this['_offset']['x']*this['_scale']['x'];
this['offset']['y']=this['_offset']['y']*this['_scale']['y'];
this['size']['x']=this['_size']['x']*this['_scale']['x'];
this['size']['y']=this['_size']['y']*this['_scale']['y'];
this['pos']['x']+=(_0x5db57a-this['size']['x'])/0x2;
this['pos']['y']+=(_0x2b247c-this['size']['y'])/0x2;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x3e7707,_0x1d902c,_0x24bdb1,_0x14da8a){
this['r']=_0x3e7707||0x0;
this['g']=_0x1d902c||0x0;
this['b']=_0x24bdb1||0x0;
this['a']=_0x14da8a||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x37dc17=this['r']['toString'](0x10),_0x2157e1=this['g']['toString'](0x10),_0x37cab5=this['b']['toString'](0x10);
0x2>_0x37dc17['length'];
)_0x37dc17='0'+_0x37dc17;
for(;
0x2>_0x2157e1['length'];
)_0x2157e1='0'+_0x2157e1;
for(;
0x2>_0x37cab5['length'];
)_0x37cab5='0'+_0x37cab5;
return'#'+_0x37dc17+_0x2157e1+_0x37cab5;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x1c517e,_0x446d11,_0x199016){
this['parent'](_0x1c517e,_0x446d11,_0x199016);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x1c517e=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x446d11=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x1c517e['chain'](_0x446d11);
_0x1c517e['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x5aebb0){
for(k in dynamicClickableEntityDivs)if(k==_0x5aebb0)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x342e9c,_0x5357c7,_0x4229c1){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x342e9c)?(ig['game']['showOverlay']([_0x342e9c]),$('#'+_0x342e9c)['find']('[href]')['attr']('href',_0x5357c7)):this['createClickableOutboundLayer'](_0x342e9c,_0x5357c7,'media/graphics/misc/invisible.png',_0x4229c1));

},'createClickableOutboundLayer':function(_0xf6af1,_0x57e0d2,_0x3cb01f,_0x3d2bc6){
var _0x8848ab=ig['$new']('div');
_0x8848ab['id']=_0xf6af1;
document['body']['appendChild'](_0x8848ab);
_0x8848ab=$('#'+_0x8848ab['id']);
_0x8848ab['css']('float','left');
_0x8848ab['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x78c9d4=window['innerHeight']/mobileHeight,_0x2bffba=window['innerWidth']/mobileWidth;
_0x8848ab['css']('left',this['pos']['x']*_0x2bffba);
_0x8848ab['css']('top',this['pos']['y']*_0x78c9d4);
_0x8848ab['css']('width',this['size']['x']*_0x2bffba);
_0x8848ab['css']('height',this['size']['y']*_0x78c9d4);

}else _0x78c9d4=w/0x2-destW/0x2,_0x2bffba=h/0x2-destH/0x2,console['log'](_0x78c9d4,_0x2bffba),_0x8848ab['css']('left',_0x78c9d4+this['pos']['x']*multiplier),_0x8848ab['css']('top',_0x2bffba+this['pos']['y']*multiplier),_0x8848ab['css']('width',this['size']['x']*multiplier),_0x8848ab['css']('height',this['size']['y']*multiplier);
_0x3d2bc6?_0x8848ab['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x57e0d2+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x3cb01f+'\x27></a>'):_0x8848ab['html']('<a\x20href=\x27'+_0x57e0d2+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x3cb01f+'\x27></a>');
dynamicClickableEntityDivs[_0xf6af1]={

};
dynamicClickableEntityDivs[_0xf6af1]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0xf6af1]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0xf6af1]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0xf6af1]['entity_pos_y']=this['pos']['y'];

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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x1a6e6a,_0x233962,_0x45cede){
this['parent'](_0x1a6e6a,_0x233962,_0x45cede);
!ig['global']['wm']&&!isNaN(_0x45cede['zIndex'])&&(this['zIndex']=_0x45cede['zIndex']);
_0x1a6e6a=Math['floor'](0x100*Math['random']());
_0x233962=Math['floor'](0x100*Math['random']());
_0x45cede=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x1a6e6a+','+_0x45cede+','+_0x233962+',1)';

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
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x38c905){
this['pos']=new Vector2(_0x38c905['pos']['x'],_0x38c905['pos']['y']);
this['size']=new Vector2(_0x38c905['size']['x'],_0x38c905['size']['y']);
var _0x18c45c='more-games',_0x37739a='www.google.com',_0x5c10bd=!0x1;
_0x38c905['div_layer_name']&&(_0x18c45c=_0x38c905['div_layer_name']);
_0x38c905['link']&&(_0x37739a=_0x38c905['link']);
_0x38c905['newWindow']&&(_0x5c10bd=_0x38c905['newWindow']);
this['createClickableLayer'](_0x18c45c,_0x37739a,_0x5c10bd);

},'createClickableLayer':function(_0x397963,_0x43183c,_0x3e0895){
this['identifier']=_0x397963;
var _0x9eba71=ig['domHandler']['getElementById']('#'+_0x397963);
_0x9eba71?(ig['domHandler']['show'](_0x9eba71),ig['domHandler']['attr'](_0x9eba71,'href',_0x43183c)):this['createClickableOutboundLayer'](_0x397963,_0x43183c,this['invisImagePath'],_0x3e0895);

},'update':function(_0x2fe989,_0x525696){
this['pos']['x']===_0x2fe989&&this['pos']['y']===_0x525696||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'createClickableOutboundLayer':function(_0x4595e4,_0x35d3ce,_0x2e3358,_0x155b5b){
var _0x4e8a86=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x4e8a86,'id',_0x4595e4);
var _0x3db4cb=ig['domHandler']['create']('a');
_0x155b5b?(ig['domHandler']['attr'](_0x3db4cb,'href',_0x35d3ce),ig['domHandler']['attr'](_0x3db4cb,'target','_blank')):ig['domHandler']['attr'](_0x3db4cb,'href',_0x35d3ce);
_0x35d3ce=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x35d3ce,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x35d3ce,'src',_0x2e3358);
_0x2e3358=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x155b5b=ig['domHandler']['getElementById']('#canvas');
_0x155b5b=ig['domHandler']['getOffsets'](_0x155b5b);
var _0x4963e1=_0x155b5b['left'],_0x4c0ad4=_0x155b5b['top'];
console['log'](_0x155b5b['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x155b5b=Math['floor'](_0x4963e1+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4c0ad4=Math['floor'](_0x4c0ad4+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x4963e1=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2e3358=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x155b5b=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4c0ad4=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4963e1=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2e3358=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x155b5b=ig['domHandler']['getElementById']('#canvas'),_0x155b5b=ig['domHandler']['getOffsets'](_0x155b5b),_0x4963e1=_0x155b5b['left'],_0x4c0ad4=_0x155b5b['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x155b5b=Math['floor'](_0x4963e1+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4c0ad4=Math['floor'](_0x4c0ad4+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4963e1=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2e3358=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x155b5b=Math['floor'](_0x4963e1+this['pos']['x']*_0x2e3358)+'px',_0x4c0ad4=Math['floor'](_0x4c0ad4+this['pos']['y']*_0x2e3358)+'px',_0x4963e1=Math['floor'](this['size']['x']*_0x2e3358)+'px',_0x2e3358=Math['floor'](this['size']['y']*_0x2e3358)+'px');
ig['domHandler']['css'](_0x4e8a86,{
'float':'left','position':'absolute','left':_0x155b5b,'top':_0x4c0ad4,'width':_0x4963e1,'height':_0x2e3358,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x4e8a86,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x3db4cb,_0x35d3ce);
ig['domHandler']['appendChild'](_0x4e8a86,_0x3db4cb);
ig['domHandler']['appendToBody'](_0x4e8a86);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x4595e4]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x4595e4]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x4595e4]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x4595e4]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x4595e4]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x38952a,_0x37c3ae,_0x55e5ef){
this['parent'](_0x38952a,_0x37c3ae,_0x55e5ef);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x55e5ef&&_0x55e5ef['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x55e5ef['div_layer_name']?_0x55e5ef['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x433140=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x433140);

},'hide':function(){
var _0x39fc20=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x39fc20);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x43ff3c,_0x463a68,_0x11ff3a){
this['parent'](_0x43ff3c,_0x463a68,_0x11ff3a);
if(_0x11ff3a)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x43ff3c=_0x11ff3a['div_layer_name'],console['log']('settings.centralize:',_0x11ff3a['centralize']),_0x11ff3a['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x43ff3c='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x43ff3c,'centralize':centralize
});

}catch(_0x49b29e){
console['log'](_0x49b29e);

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
},'zIndex':0x2713,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x405046,_0x176667,_0x3ae0ce){
this['parent'](_0x405046,_0x176667,_0x3ae0ce);
ig['global']['wm']||(this['div_layer_name']=_0x3ae0ce['div_layer_name']?_0x3ae0ce['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'show':function(){
var _0xf296e7=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0xf296e7&&ig['domHandler']['show'](_0xf296e7);

},'hide':function(){
var _0x454daf=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x454daf&&ig['domHandler']['hide'](_0x454daf);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.data.unlock-reference')['requires']('impact.impact')['defines'](function(){
UnlockReference=ig['Class']['extend']({
'_wmIgnore':!0x0,'unlock':[{
'level':0x0,'unlocksRequired':0x0
},{
'level':0x1,'unlocksRequired':0xa
},{
'level':0x2,'unlocksRequired':0xa
},{
'level':0x3,'unlocksRequired':0xa
},{
'level':0x4,'unlocksRequired':0xa
},{
'level':0x5,'unlocksRequired':0xa
},{
'level':0x6,'unlocksRequired':0xa
},{
'level':0x7,'unlocksRequired':0xa
},{
'level':0x8,'unlocksRequired':0xa
},{
'level':0x9,'unlocksRequired':0xa
},{
'level':0xa,'unlocksRequired':0xa
},{
'level':0xb,'unlocksRequired':0xa
},{
'level':0xc,'unlocksRequired':0xa
},{
'level':0xd,'unlocksRequired':0xa
},{
'level':0xe,'unlocksRequired':0xa
},{
'level':0xf,'unlocksRequired':0xa
},{
'level':0x10,'unlocksRequired':0xa
},{
'level':0x11,'unlocksRequired':0xa
},{
'level':0x12,'unlocksRequired':0xa
},{
'level':0x13,'unlocksRequired':0xa
},{
'level':0x14,'unlocksRequired':0xa
},{
'level':0x15,'unlocksRequired':0xa
},{
'level':0x16,'unlocksRequired':0xa
},{
'level':0x17,'unlocksRequired':0xa
},{
'level':0x18,'unlocksRequired':0xa
},{
'level':0x19,'unlocksRequired':0xa
}],'getUnlocksRequredToBuyLevel':function(_0x4886a7){
return this['stats'][_0x4886a7-0x1];

},'staticInstantiate':function(){
return null==UnlockReference['instance']?null:UnlockReference['instance'];

},'init':function(){
UnlockReference['instance']=this;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.opening-shield')['requires']('impact.entity')['defines'](function(){
EntityOpeningShield=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x367a35,_0x461f2a,_0x309161){
this['parent'](_0x367a35,_0x461f2a,_0x309161);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x3f9193){
console['log'](_0x3f9193);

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
var _0x440f66=ig['system']['context'];
_0x440f66['save']();
var _0x5b783e=ig['system']['width']/0x2,_0x138e41=ig['system']['height']/0x2;
_0x440f66['translate'](_0x5b783e,_0x138e41);
_0x440f66['rotate'](this['move']*Math['PI']/0xb4);
_0x440f66['beginPath']();
_0x440f66['moveTo'](0x0,0x0);
for(var _0x548b57=0x0,_0x2691c5=0x1;
0x30>=_0x2691c5;
_0x2691c5+=0x1)_0x440f66['lineTo'](0x0+0x320*Math['cos'](0x2*_0x2691c5*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x2691c5*Math['PI']/0x30)),_0x548b57++,0x2==_0x548b57&&(_0x548b57=0x0,_0x440f66['lineTo'](0x0,0x0));
_0x440f66['translate'](-_0x5b783e,-_0x138e41);
_0x5b783e=_0x440f66['createRadialGradient'](_0x5b783e,_0x138e41,0x64,_0x5b783e,_0x138e41,0xfa);
_0x5b783e['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x5b783e['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x440f66['fillStyle']=_0x5b783e;
_0x440f66['fill']();
_0x440f66['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x4766d0,_0x851887,_0x5b86b6){
this['parent'](_0x4766d0,_0x851887,_0x5b86b6);

},'ready':function(){
!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&(this['initTimer']=new ig['Timer'](0.1));

},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x930bc){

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

}catch(_0x48883c){
console['log'](_0x48883c);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'drawKittyOpening':function(){
var _0x473a94=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x473a94['addColorStop'](0x0,'#ffed94');
_0x473a94['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x473a94;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x47dad9){
this['objectArray']['push'](_0x47dad9);

},'clickObject':function(_0x28921f){
this['isFirstPressed']&&'function'==typeof _0x28921f['clicked']&&(_0x28921f['clicked'](),this['addToClickedObjectList'](_0x28921f));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x28921f['clicking']&&_0x28921f['clicking']();
this['isReleased']&&'function'==typeof _0x28921f['released']&&(_0x28921f['released'](),this['removeFromClickedObjectList'](_0x28921f));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x445681=null,_0x1ee80e=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x1ee80e&&(_0x1ee80e=this['objectArray'][a]['zIndex'],_0x445681=this['objectArray'][a]);
if(null!=_0x445681)null!=this['hoveringItem']?this['hoveringItem']!=_0x445681&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x445681['over']&&_0x445681['over']()):'function'==typeof _0x445681['over']&&_0x445681['over'](),this['hoveringItem']=_0x445681,this['clickObject'](_0x445681),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x445681=0x0;
_0x445681<this['clickedObjectList']['length'];
_0x445681++)_0x1ee80e=this['clickedObjectList'][_0x445681],'function'==typeof _0x1ee80e['releasedOutside']&&_0x1ee80e['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x2eab0d){
this['clickedObjectList']['push'](_0x2eab0d);

},'removeFromClickedObjectList':function(_0x1a55a9){
for(var _0x2c991e=[],_0x45709a=0x0;
_0x45709a<this['clickedObjectList']['length'];
_0x45709a++){
var _0x380549=this['clickedObjectList'][_0x45709a];
_0x380549!=_0x1a55a9&&_0x2c991e['push'](_0x380549);

}this['clickedObjectList']=_0x2c991e;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x3e4450,_0x13da02,_0x1a9ab7){
this['parent'](_0x3e4450,_0x13da02,_0x1a9ab7);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x4f0e60,_0x35ca3e,_0x3ea672){
this['parent'](_0x4f0e60,_0x35ca3e,_0x3ea672);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x44d831){
for(k in dynamicClickableEntityDivs)if(k==_0x44d831)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0xc34cde,_0x17fa95,_0x452708){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0xc34cde)?(ig['game']['showOverlay']([_0xc34cde]),$('#'+_0xc34cde)['find']('[href]')['attr']('href',_0x17fa95)):this['createClickableOutboundLayer'](_0xc34cde,_0x17fa95,'media/graphics/misc/invisible.png',_0x452708));

},'createClickableOutboundLayer':function(_0x2f04a6,_0x19e8e2,_0x38e09f,_0x60315b){
var _0x20c346=ig['$new']('div');
_0x20c346['id']=_0x2f04a6;
document['body']['appendChild'](_0x20c346);
$('#'+_0x20c346['id'])['css']('float','left');
$('#'+_0x20c346['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x20c346['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x20c346['id'])['css']('position','absolute');
var _0x22f9fa=w/0x2-destW/0x2,_0x750a28=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x20c346['id'])['css']('left',this['pos']['x']),$('#'+_0x20c346['id'])['css']('top',this['pos']['y'])):($('#'+_0x20c346['id'])['css']('left',_0x22f9fa+this['pos']['x']*multiplier),$('#'+_0x20c346['id'])['css']('top',_0x750a28+this['pos']['y']*multiplier));
_0x60315b?$('#'+_0x20c346['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x19e8e2+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x38e09f+'\x27></a>'):$('#'+_0x20c346['id'])['html']('<a\x20href=\x27'+_0x19e8e2+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x38e09f+'\x27></a>');
dynamicClickableEntityDivs[_0x2f04a6]={

};
dynamicClickableEntityDivs[_0x2f04a6]['width']=$('#'+_0x20c346['id'])['width']();
dynamicClickableEntityDivs[_0x2f04a6]['height']=$('#'+_0x20c346['id'])['height']();
dynamicClickableEntityDivs[_0x2f04a6]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x2f04a6]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x492bb1=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x492bb1['length'];
i++)_0x492bb1[i]!=this&&(_0x492bb1[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x3ffa5e=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x3ffa5e['length'];
i++)_0x3ffa5e[i]!=this&&(_0x3ffa5e[i]['isSelected']=!0x1);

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
ig['module']('game.entities.base-entity')['requires']('impact.entity')['defines'](function(){
EntityBaseEntity=ig['Entity']['extend']({
'maxVel':{
'x':0x270f,'y':0x270f
},'animPrefix':null,'idleSheetInfo':null,'master':null,'followMaster':!0x1,'followOffsetPos':{
'x':0x0,'y':0x0
},'init':function(_0x2449f5,_0x162fc7,_0x1fa48b){
null!=this['idleSheetInfo']&&(this['setSpriteSheet']('idle'),this['setSize']('idle'));
this['parent'](_0x2449f5,_0x162fc7,_0x1fa48b);

},'update':function(){
this['parent']();
null!=this['master']&&this['followMaster']&&(this['pos']['x']=this['master']['pos']['x']+this['followOffsetPos']['x'],this['pos']['y']=this['master']['pos']['y']+this['followOffsetPos']['y']);

},'addAnim':function(_0x31053e,_0x1d5bbe,_0x43e1be,_0x34ec8b){
_0x1d5bbe=new ig['Animation'](this['idleSheet']?this['idleSheet']:this['animSheet'],_0x1d5bbe,_0x43e1be,_0x34ec8b);
this['anims'][_0x31053e]=_0x1d5bbe;
this['currentAnim']||(this['currentAnim']=_0x1d5bbe);
return _0x1d5bbe;

},'setSpriteSheet':function(_0x3dfbbe){
this[_0x3dfbbe+'Sheet']=new ig['AnimationSheet'](this[_0x3dfbbe+'SheetInfo']['sheetImage']['path'],this[_0x3dfbbe+'SheetInfo']['sheetImage']['width']/this[_0x3dfbbe+'SheetInfo']['sheetX'],this[_0x3dfbbe+'SheetInfo']['sheetImage']['height']/this[_0x3dfbbe+'SheetInfo']['sheetY']);

},'setSize':function(_0xeefc4b){
this['size']['x']=this[_0xeefc4b+'SheetInfo']['sheetImage']['width']/this[_0xeefc4b+'SheetInfo']['sheetX'];
this['size']['y']=this[_0xeefc4b+'SheetInfo']['sheetImage']['height']/this[_0xeefc4b+'SheetInfo']['sheetY'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.base-controller')['requires']('impact.entity','game.entities.base-entity')['defines'](function(){
EntityBaseController=EntityBaseEntity['extend']({
'init':function(_0x15a6a8,_0x110fad,_0x4782da){
this['parent'](_0x15a6a8,_0x110fad,_0x4782da);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-action')['requires']('game.entities.buttons.button','game.entities.pointer-selector')['defines'](function(){
EntityButtonAction=EntityButton['extend']({
'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(196,\x20255,\x200,\x200.7)','collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'zIndex':0x2711,'size':{
'x':0x18,'y':0x18
},'target':[],'isActive':!0x0,'selector':null,'image':null,'animation':null,'callback':null,'drawnAnimation':null,'init':function(_0x2d48f8,_0x485366,_0x3548dc){
this['parent'](_0x2d48f8,_0x485366,_0x3548dc);
ig['global']['wm']||(this['getAnimation'](),null!=_0x3548dc['width']&&(this['size']['x']=_0x3548dc['width']),null!=_0x3548dc['height']&&(this['size']['y']=_0x3548dc['height']),null!=_0x3548dc['animation']?this['animation']=_0x3548dc['animation']:null!=_0x3548dc['animation']?this['image']=_0x3548dc['image']:console['log']('Warning:\x20Action\x20button\x20has\x20no\x20image'),null!=_0x3548dc['callback']&&(this['callback']=_0x3548dc['callback']));

},'ready':function(){
this['parent']();
this['showIdleState']();

},'update':function(){
this['parent']();

},'getAnimation':function(){
this['drawnAnimation']=this['animation'];

},'setAnimation':function(_0x3c72fb){
this['drawnAnimation']=_0x3c72fb;

},'draw':function(){
this['parent']();
if(null!=this['_scale']){
var _0x447194=ig['system']['context'];
_0x447194['save']();
_0x447194['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y']));
_0x447194['scale'](this['_scale']['x'],this['_scale']['y']);
null!=this['drawnAnimation']?this['drawnAnimation']['draw'](0x0,0x0):null!=this['image']?this['image']['draw'](0x0,0x0):console['log']('Warning:\x20Drawing\x20play\x20buttonbutton\x20that\x20has\x20no\x20image.');
_0x447194['restore']();

}else null!=this['drawnAnimation']?this['drawnAnimation']['draw'](this['pos']['x'],this['pos']['y']):null!=this['image']?this['image']['draw'](this['pos']['x'],this['pos']['y']):console['log']('Warning:\x20Drawing\x20play\x20button\x20that\x20has\x20no\x20image.');

},'clicked':function(){
this['checkIfCanBeClicked']()&&(this['showClickedState'](),this['wasClicked']=!0x0,this['tween']({

},0.3,{
'onComplete':function(){
this['released']();

}['bind'](this)
})['start']());

},'clicking':function(){

},'released':function(){
this['checkIfCanBeClicked']()&&this['wasClicked']&&(this['wasClicked']=!0x1,this['showIdleState'](),this['resolveAction']());

},'showIdleState':function(){
null!=this['drawnAnimation']&&(this['drawnAnimation']['tile']=0x0);

},'showClickedState':function(){
this['isActive']?null!=this['drawnAnimation']&&(this['drawnAnimation']['tile']=0x1):console['log']('Clicked\x20inactive\x20button');

},'activate':function(){
this['isActive']=!0x0;

},'deactivate':function(){
this['isActive']=!0x1;

},'resolveAction':function(){
null==this['callback']?console['log']('Warning:\x20Play\x20has\x20no\x20callback.\x20Ignoring...'):this['isActive']?this['callback']():console['log']('Clicked\x20inactive\x20button');

},'checkIfCanBeClicked':function(){
return!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-settings-back')['requires']('game.entities.buttons.button-action')['defines'](function(){
EntityButtonSettingsBack=EntityButtonAction['extend']({
'zIndex':0x4e25,'name':'settingsbackbutton','animation':new ig['Animation'](new ig['AnimationSheet']('media/graphics/game/ui/ok-button-yellow.png',0x56,0x5a),0x0,[0x0,0x1],!0x0),'size':{
'x':0x56,'y':0x5a
},'resolveAction':function(){
if(this['isActive'])for(var _0x4a9437 in this['target']){
var _0x5d1525=ig['game']['getEntityByName'](this['target'][_0x4a9437]);
_0x5d1525&&(null==_0x5d1525['onBack']?console['log']('Warning:\x20found\x20target,\x20but\x20has\x20no\x20onBack.\x20Ignoring...'):(ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['button']),_0x5d1525['onBack']()));

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.sound-slider')['requires']('game.entities.buttons.button-action')['defines'](function(){
EntitySoundSlider=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/sound-panel-slider.png',0x36,0x39),'zIndex':0x4e24,'size':{
'x':0x36,'y':0x39
},'slideRect':{
'x':0x0,'y':0x0,'width':0xa0,'height':0x17
},'fillWidth':0xa0,'innerOffset':{
'x':0x6,'y':0x5
},'playOnClick':null,'isClicking':!0x1,'type':0x0,'volumeSave':0x1,'init':function(_0x444fc2,_0x9bedc0,_0x2b9044){
this['addAnim']('idle',0x0,[0x0],!0x0);
this['slideRect']['x']=_0x444fc2;
this['slideRect']['y']=_0x9bedc0;
this['currentAnim']=this['anims']['idle']['rewind']();
this['parent'](_0x444fc2,_0x9bedc0,_0x2b9044);
this['type']=_0x2b9044['type'];
this['playOnClick']=_0x2b9044['playOnClick'];
this['calculateLayout']();
this['getPointer']();
_0x444fc2=0x0==this['type']?ig['soundHandler']['bgmPlayer']['getVolume'](0x0):ig['soundHandler']['sfxPlayer']['getVolume'](0x0);
this['setPositionToVolume'](_0x444fc2);

},'update':function(){
this['parent']();
this['updateInput']();

},'updateInput':function(){
if(null!=this['pointer']){
this['pointer']['refreshPos']();
var _0x5ef4db={

};
_0x5ef4db['x']=this['pointer']['pos']['x'];
_0x5ef4db['y']=this['pointer']['pos']['y'];
_0x5ef4db['w']=this['pointer']['size']['x'];
_0x5ef4db['h']=this['pointer']['size']['y'];
var _0x137bc4={

};
_0x137bc4['x']=this['pos']['x'];
_0x137bc4['y']=this['pos']['y'];
_0x137bc4['w']=this['size']['x'];
_0x137bc4['h']=this['size']['y'];
ig['input']['pressed']('click')&&this['aabbCheck'](_0x5ef4db,_0x137bc4)&&(this['isClicking']=!0x0);
this['isClicking']&&(this['pos']['x']=this['pointer']['pos']['x']-0.5*this['size']['x'],this['pos']['x']<this['slideRect']['x']?(this['pos']['x']=this['slideRect']['x'],this['setVolumeToPosition'](0x0)):(this['pos']['x']>this['slideRect']['x']+this['fillWidth']&&(this['pos']['x']=this['slideRect']['x']+this['fillWidth']),this['setVolumeToPosition'](0x1)),ig['input']['released']('click')&&(this['isClicking']=!0x1,this['saveVolumeSettings']()));

}
},'calculateLayout':function(){
this['pos']['x']=this['slideRect']['x']+0x0*this['fillWidth'];
this['pos']['y']=this['slideRect']['y'];

},'setVolumeToPosition':function(_0x12f4be){
var _0x268f32=(this['pos']['x']+0.5*this['size']['x']-this['slideRect']['x'])/this['fillWidth'];
0x0==this['type']?0x0==_0x12f4be?(ig['soundHandler']['bgmPlayer']['volume'](0x0),ig['soundHandler']['muteBGM'](!0x0),this['volumeSave']=0x0):(ig['soundHandler']['bgmPlayer']['volume'](_0x268f32),ig['soundHandler']['unmuteBGM'](!0x0),this['volumeSave']=_0x268f32):0x1==this['type']&&(0x0==_0x12f4be?(ig['soundHandler']['sfxPlayer']['volume'](0x0),ig['soundHandler']['muteSFX'](!0x0),this['volumeSave']=0x0):(ig['soundHandler']['sfxPlayer']['volume'](_0x268f32),ig['soundHandler']['unmuteSFX'](!0x0),this['volumeSave']=_0x268f32));

},'setPositionToVolume':function(_0x38274a){
this['pos']['x']=0x0>=_0x38274a?this['slideRect']['x']:0x1<=_0x38274a?this['slideRect']['x']+this['fillWidth']:this['slideRect']['x']+this['fillWidth']*_0x38274a-0.5*this['size']['x'];

},'saveVolumeSettings':function(){
0x0==this['type']?ig['game']['save']('music',this['volumeSave']):ig['game']['save']('sound',this['volumeSave']);
this['playOnClick']&&ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['button']);

},'getPointer':function(){
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
null==this['pointer']&&(console['log']('Warning:\x20No\x20pointer;
\x20creting...'),this['pointer']=ig['game']['spawnEntity'](EntityPointer,0x0,0x0));

},'aabbCheck':function(_0x4d8b08,_0x55ba83){
return _0x4d8b08['x']+_0x4d8b08['w']>_0x55ba83['x']&&_0x4d8b08['x']<_0x55ba83['x']+_0x55ba83['w']&&_0x4d8b08['y']+_0x4d8b08['h']>_0x55ba83['y']&&_0x4d8b08['y']<_0x55ba83['y']+_0x55ba83['h']?!0x0:!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.settings-menu')['requires']('impact.entity','game.entities.base-entity','game.entities.buttons.button-settings-back','game.entities.ui.sound-slider')['defines'](function(){
EntitySettingsMenu=EntityBaseEntity['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/sound-panel.png',0x20a,0x20b),'zIndex':0x4e20,'name':'pause-menu','backButton':null,'homeButton':null,'restartButton':null,'bgmSlider':null,'sfxSlider':null,'master':null,'init':function(_0x2e0fb4,_0x3ed567,_0x2fc7cc){
this['addAnim']('idle',0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();
this['parent'](_0x2e0fb4,_0x3ed567,_0x2fc7cc);
if(!ig['global']['wm']){
if(null==_0x2fc7cc['master'])throw'Error:\x20Pause\x20menu\x20must\x20have\x20master';
this['initAnim']();
this['master']=_0x2fc7cc['master'];
this['backButton']=ig['game']['spawnEntity'](EntityButtonSettingsBack,0xdc,this['pos']['y']+0x246-0xa8);
this['backButton']['target']['push'](this['name']);
this['bgmSlider']=ig['game']['spawnEntity'](EntitySoundSlider,0xe1,this['pos']['y']+0x16d-0xa8,{
'type':0x0,'playOnClick':!0x1
});
this['sfxSlider']=ig['game']['spawnEntity'](EntitySoundSlider,0xe1,this['pos']['y']+0x1e0-0xa8,{
'type':0x1,'playOnClick':!0x0
});
ig['game']['sortEntitiesDeferred']();
ig['game']['addPopup']();
this['animateIn']();

}
},'kill':function(){
ig['game']['removePopup']();
this['backButton']['kill']();
this['bgmSlider']['kill']();
this['sfxSlider']['kill']();
this['parent']();

},'update':function(){
this['parent']();
this['backButton']&&(this['backButton']['pos']['y']=this['pos']['y']+0x246-0xa8);
this['bgmSlider']&&(this['bgmSlider']['pos']['y']=this['pos']['y']+0x16d-0xa8);
this['sfxSlider']&&(this['sfxSlider']['pos']['y']=this['pos']['y']+0x1e0-0xa8);

},'draw':function(){
ig['system']['context']['globalAlpha']=0.5;
ig['system']['context']['fillStyle']='#000000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['system']['context']['globalAlpha']=0x1;
this['parent']();
this['drawDecor']();
this['drawText']();

},'onBack':function(){
this['animateOut']();

},'drawDecor':function(){

},'drawText':function(){
ig['system']['context']['fillStyle']='#ffd940';
ig['system']['context']['font']='48px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_STRINGS['Game']['Settings'],0x116,this['pos']['y']+0x104-0xa8);

},'initAnim':function(){
this['targetX']=this['pos']['x'];
this['targetY']=this['pos']['y'];
this['pos']['y']=-ig['system']['height'];

},'animateIn':function(){
console['log']('HELLO\x20ANIMATE\x20IN');
this['tween']({
'pos':{
'y':this['targetY']
}
},0.3,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
console['log']('FINISHED',this['pos']);

}['bind'](this)
})['start']();

},'animateOut':function(){
console['log']('HELLO\x20ANIMATE\x20IN');
this['tween']({
'pos':{
'y':-ig['system']['height']
}
},0.3,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
console['log']('FINISHED',this['pos']);
this['master']['onUnpause']();
this['kill']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.data.position-reference')['requires']('impact.impact')['defines'](function(){
PositionReference=ig['Class']['extend']({
'_wmIgnore':!0x0,'paths':[{
'x':0x34,'y':0x24c,'angle':4.71,'curvetoNext':!0x1,'isStart':!0x0
},{
'x':0x34,'y':0xcc,'angle':4.71,'curvetoNext':!0x0,'hingePointX':0x34,'hingePointY':0x70
},{
'x':0x88,'y':0x70,'angle':6.24,'curvetoNext':!0x1
},{
'x':0x194,'y':0x70,'angle':0x0,'curvetoNext':!0x0,'hingePointX':0x1e8,'hingePointY':0x70
},{
'x':0x1e8,'y':0xcc,'angle':1.57,'curvetoNext':!0x1
},{
'x':0x1e8,'y':0x17c,'angle':1.57,'curvetoNext':!0x1,'isLap':!0x0
},{
'x':0x1e8,'y':0x2b4,'angle':1.57,'curvetoNext':!0x0,'hingePointX':0x1e8,'hingePointY':0x354
},{
'x':0x144,'y':0x354,'angle':3.14,'curvetoNext':!0x1
},{
'x':0x88,'y':0x354,'angle':3.14,'curvetoNext':!0x0,'hingePointX':0x34,'hingePointY':0x354
},{
'x':0x34,'y':0x2b4,'angle':4.71,'curvetoNext':!0x1
}],'totalDistance':0x0,'isInitialized':!0x1,'initPositionData':function(){
this['isInitialized']||(this['totalDistance']=this['calculateDistances'](),this['calculateTimeSpread'](),this['isInitialized']=!0x0);

},'getPositionFromProgress':function(_0x1411d4){
if(this['isInitialized']){
var _0x1a143c={
'x':0x0,'y':0x0,'angle':0x0
},_0x14b39d=this['getCurrentPathIndexFromProgress'](_0x1411d4),_0x4cf661=this['paths'][_0x14b39d],_0x14b39d=_0x14b39d+0x1>=this['paths']['length']?this['paths'][0x0]:this['paths'][_0x14b39d+0x1];
_0x1411d4=this['getProgressPercentageBetweenPaths'](_0x4cf661,_0x14b39d,_0x1411d4);
var _0x5d1b8f=null,_0x327a72=0x0;
_0x4cf661['curvetoNext']?(_0x5d1b8f=this['getQuadBezierPoint'](_0x1411d4,[{
'x':_0x4cf661['x'],'y':_0x4cf661['y']
},{
'x':_0x4cf661['hingePointX'],'y':_0x4cf661['hingePointY']
},{
'x':_0x14b39d['x'],'y':_0x14b39d['y']
}]),_0x327a72=this['getInterveningAngle'](_0x1411d4,[_0x4cf661['angle'],_0x14b39d['angle']])):(_0x5d1b8f=this['getLinearPoint'](_0x1411d4,[{
'x':_0x4cf661['x'],'y':_0x4cf661['y']
},{
'x':_0x14b39d['x'],'y':_0x14b39d['y']
}]),_0x327a72=_0x14b39d['angle']);
_0x1a143c['x']=_0x5d1b8f['x'];
_0x1a143c['y']=_0x5d1b8f['y'];
_0x1a143c['angle']=_0x327a72;
_0x1a143c['isStart']=_0x4cf661['isStart'];
_0x1a143c['isLap']=_0x4cf661['isLap'];
return _0x1a143c;

}console['log']('ERROR:\x20Not\x20position\x20reference\x20is\x20not\x20yet\x20initialized!');

},'calculateDistances':function(){
for(var _0x5dcaf7=0x0,_0x2ac72b=null,_0x3bf9f4=null,_0x5bf65a=0x0;
_0x5bf65a<this['paths']['length'];
_0x5bf65a++)_0x2ac72b=this['paths'][_0x5bf65a],_0x3bf9f4=_0x5bf65a+0x1==this['paths']['length']?this['paths'][0x0]:this['paths'][_0x5bf65a+0x1],_0x2ac72b['distanceToNext']=this['getDistanceBetweenPoints'](_0x2ac72b,_0x3bf9f4),_0x5dcaf7+=_0x2ac72b['distanceToNext'];
return _0x5dcaf7;

},'getDistanceBetweenPoints':function(_0x10774c,_0x27b7f2){
var _0x48fe6d=_0x27b7f2['x']-_0x10774c['x'],_0x1536c3=_0x27b7f2['y']-_0x10774c['y'];
return Math['sqrt'](_0x48fe6d*_0x48fe6d+_0x1536c3*_0x1536c3);

},'calculateTimeSpread':function(){
for(var _0x323d32=0x0,_0x58aa3=null,_0x340b56=0x0;
_0x340b56<this['paths']['length'];
_0x340b56++)_0x58aa3=this['paths'][_0x340b56],_0x58aa3['timeShare']=this['getTimeShare'](_0x58aa3),_0x58aa3['timeStart']=_0x323d32,_0x323d32+=_0x58aa3['timeShare'],_0x58aa3['timeEnd']=_0x323d32;

},'getTimeShare':function(_0x1091b6){
return _0x1091b6['distanceToNext']/this['totalDistance'];

},'getLinearPoint':function(_0x2e998f,_0x5ca45a){
var _0x3d8b3e=0x1-_0x2e998f;
return{
'x':_0x3d8b3e*_0x5ca45a[0x0]['x']+_0x2e998f*_0x5ca45a[0x1]['x'],'y':_0x3d8b3e*_0x5ca45a[0x0]['y']+_0x2e998f*_0x5ca45a[0x1]['y']
};

},'getQuadBezierPoint':function(_0x5d5d4b,_0x1ee4a4){
var _0x311b50=0x1-_0x5d5d4b,_0x5ed2ad=_0x311b50*_0x311b50,_0x1af1ce=_0x5d5d4b*_0x5d5d4b,_0x311b50=0x2*_0x311b50*_0x5d5d4b;
return{
'x':_0x5ed2ad*_0x1ee4a4[0x0]['x']+_0x311b50*_0x1ee4a4[0x1]['x']+_0x1af1ce*_0x1ee4a4[0x2]['x'],'y':_0x5ed2ad*_0x1ee4a4[0x0]['y']+_0x311b50*_0x1ee4a4[0x1]['y']+_0x1af1ce*_0x1ee4a4[0x2]['y']
};

},'getInterveningAngle':function(_0x55f7cc,_0x1f32d9){
return(0x1-_0x55f7cc)*_0x1f32d9[0x0]+_0x55f7cc*_0x1f32d9[0x1];

},'getCurrentPathIndexFromProgress':function(_0x22cfef){
for(var _0x304221=0x0;
_0x304221<this['paths']['length'];
_0x304221++)if(_0x22cfef>=this['paths'][_0x304221]['timeStart']&&_0x22cfef<=this['paths'][_0x304221]['timeEnd'])return _0x304221;
console['log']('ERROR:\x20Path\x20not\x20found\x20for\x20progress\x20',_0x22cfef);
return null;

},'getProgressPercentageBetweenPaths':function(_0x4b75ef,_0x3be4f2,_0x7adaff){
return(_0x7adaff-_0x4b75ef['timeStart'])/((0x0==_0x3be4f2['timeStart']?0x1:_0x3be4f2['timeStart'])-_0x4b75ef['timeStart']);

},'staticInstantiate':function(){
return null==PositionReference['instance']?null:PositionReference['instance'];

},'init':function(){
PositionReference['instance']=this;

}
});

});
ig['baked']=!0x0;
ig['module']('game.data.stats-reference')['requires']('impact.impact')['defines'](function(){
StatsReference=ig['Class']['extend']({
'_wmIgnore':!0x0,'stats':[{
'time':0xa,'value':0x64,'price':0x3e8
},{
'time':9.8,'value':0xa5,'price':0x7d0
},{
'time':9.604,'value':0x110,'price':0xfa0
},{
'time':9.1238,'value':0x1c1,'price':0x1f40
},{
'time':8.66761,'value':0x2e5,'price':0x3e80
},{
'time':8.49425,'value':0x4c6,'price':0x7d00
},{
'time':8.32437,'value':0x7e1,'price':0xfa00
},{
'time':8.15788,'value':0xd01,'price':0x1f400
},{
'time':7.74999,'value':0x1575,'price':0x3e800
},{
'time':6.97499,'value':0x2368,'price':0x7d000
},{
'time':6.83549,'value':0x3a6c,'price':0xfa000
},{
'time':6.69878,'value':0x6066,'price':0x1f4000
},{
'time':6.5648,'value':0x9f0f,'price':0x3e8000
},{
'time':6.23656,'value':0x10673,'price':0x7d0000
},{
'time':5.92473,'value':0x1b10c,'price':0xfa0000
},{
'time':5.80624,'value':0x2ca87,'price':0x1f40000
},{
'time':5.69011,'value':0x49af8,'price':0x3e80000
},{
'time':5.57631,'value':0x7994d,'price':0x7d00000
},{
'time':5.2975,'value':0xc89bf,'price':0xfa00000
},{
'time':4.76775,'value':0x14b015,'price':0x1f400000
},{
'time':4.67239,'value':0x22228a,'price':0x3e800000
},{
'time':4.57894,'value':0x385297,'price':0x7d000000
},{
'time':4.34999,'value':0x5ceead,'price':0xfa000000
},{
'time':4.13249,'value':0x99569e,'price':0x1f4000000
},{
'time':3.71924,'value':0xfd021e,'price':0x3e8000000
}],'getStatFromLevel':function(_0x2befd4){
return this['stats'][_0x2befd4-0x1];

},'staticInstantiate':function(){
return null==StatsReference['instance']?null:StatsReference['instance'];

},'init':function(){
StatsReference['instance']=this;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.base-plane')['requires']('game.entities.base-entity','game.data.position-reference','game.data.stats-reference')['defines'](function(){
EntityBasePlane=EntityBaseEntity['extend']({
'sheetList':[new ig['Image']('media/graphics/game/sprites/plane-sprite-1.png'),new ig['Image']('media/graphics/game/sprites/plane-sprite-2.png'),new ig['Image']('media/graphics/game/sprites/plane-sprite-3.png'),new ig['Image']('media/graphics/game/sprites/plane-sprite-4.png'),new ig['Image']('media/graphics/game/sprites/plane-sprite-5.png'),new ig['Image']('media/graphics/game/sprites/plane-sprite-6.png'),new ig['Image']('media/graphics/game/sprites/plane-sprite-7.png'),new ig['Image']('media/graphics/game/sprites/plane-sprite-8.png'),new ig['Image']('media/graphics/game/sprites/plane-sprite-9.png'),new ig['Image']('media/graphics/game/sprites/plane-sprite-10.png'),new ig['Image']('media/graphics/game/sprites/plane-sprite-11.png'),new ig['Image']('media/graphics/game/sprites/plane-sprite-12.png'),new ig['Image']('media/graphics/game/sprites/plane-sprite-13.png'),new ig['Image']('media/graphics/game/sprites/plane-sprite-14.png'),new ig['Image']('media/graphics/game/sprites/plane-sprite-15.png'),new ig['Image']('media/graphics/game/sprites/plane-sprite-16.png'),new ig['Image']('media/graphics/game/sprites/plane-sprite-17.png'),new ig['Image']('media/graphics/game/sprites/plane-sprite-18.png'),new ig['Image']('media/graphics/game/sprites/plane-sprite-19.png'),new ig['Image']('media/graphics/game/sprites/plane-sprite-20.png'),new ig['Image']('media/graphics/game/sprites/plane-sprite-21.png'),new ig['Image']('media/graphics/game/sprites/plane-sprite-22.png'),new ig['Image']('media/graphics/game/sprites/plane-sprite-23.png'),new ig['Image']('media/graphics/game/sprites/plane-sprite-24.png'),new ig['Image']('media/graphics/game/sprites/plane-sprite-25.png')],'idleSheetInfo':{
'sheetImage':null,'sheetX':0x1,'sheetY':0x1
},'size':{
'x':0x8b,'y':0x82
},'_wmIgnore':!0x0,'master':null,'zIndex':0x2712,'currentAngle':0x0,'posRef':null,'statRef':null,'centerPosition':!0x0,'halfSize':null,'planeData':null,'currentLapProgress':0x0,'timeToFinishLap':0xa,'lapCount':0x0,'baseLapValue':0x64,'lapValue':0x64,'hasGivenThisLap':!0x1,'init':function(_0xe61ff6,_0x49fe21,_0x23d7bc){
this['planeData']=_0x23d7bc['planeData'];
this['idleSheetInfo']['sheetImage']=this['sheetList'][_0x23d7bc['planeData']['level']-0x1];
this['parent'](_0xe61ff6,_0x49fe21,_0x23d7bc);
this['addAnim']('idle',0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();
this['halfSize']={
'x':0.5*this['size']['x'],'y':0.5*this['size']['y']
};
if(null==_0x23d7bc['master'])throw'Error:\x20Enemy\x20must\x20have\x20master';
this['master']=_0x23d7bc['master'];
this['startDelay']=_0x23d7bc['startDelay'];
this['posRef']=new PositionReference();
this['statRef']=new StatsReference();
this['initStats']();

},'reset':function(_0x1a019a,_0x286e37,_0x4a0336){
this['parent'](_0x1a019a,_0x286e37,_0x4a0336);
this['addAnim']('idle',0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();
this['halfSize']={
'x':0.5*this['size']['x'],'y':0.5*this['size']['y']
};
if(null==_0x4a0336['master'])throw'Error:\x20Enemy\x20must\x20have\x20master';
this['master']=_0x4a0336['master'];
this['posRef']=new PositionReference();
this['statRef']=new StatsReference();
this['initStats']();

},'kill':function(){
this['master']=this['waypoints']=null;
this['parent']();

},'update':function(){
this['parent']();
0x0<this['startDelay']?this['startDelay']-=ig['system']['tick']:(this['updateProgress'](),this['updatePosition']());

},'draw':function(){
0x0<this['startDelay']||this['parent']();

},'getCoinsPersec':function(){
return Math['floor'](this['lapValue']*ig['game']['getSpeedMultipliers']()/this['getDeltaTimeToFinishLap']());

},'updateLapValue':function(){
this['lapValue']=Math['floor'](this['baseLapValue']*ig['game']['getEarningsMultipliers']());
console['log']('UPODATING\x20LAP\x20VAL',this['lapValue'],this['baseLapValue'],ig['game']['getEarningsMultipliers']());

},'initStats':function(){
var _0xe43498=this['statRef']['getStatFromLevel'](this['planeData']['level']);
this['timeToFinishLap']=_0xe43498['time'];
this['baseLapValue']=_0xe43498['value'];
this['updateLapValue']();

},'updateProgress':function(){
this['lapCount']+=ig['system']['tick']*ig['game']['getSpeedMultipliers']();
this['currentLapProgress']=this['lapCount']/this['getDeltaTimeToFinishLap']();
this['lapCount']>=this['getDeltaTimeToFinishLap']()&&(this['currentLapProgress']=this['lapCount']=0x0);

},'updatePosition':function(){
var _0x585ac8=this['posRef']['getPositionFromProgress'](this['currentLapProgress']);
this['pos']['x']=_0x585ac8['x']-this['halfSize']['x'];
this['pos']['y']=_0x585ac8['y']-this['halfSize']['y'];
this['currentAnim']['angle']=_0x585ac8['angle']+1.57;
this['resolveCoinReward'](_0x585ac8['isLap']);
this['resolvePassStart'](_0x585ac8['isStart']);

},'getDeltaTimeToFinishLap':function(){
return this['timeToFinishLap'];

},'resolveCoinReward':function(_0x2416dc){
_0x2416dc&&!this['hasGivenThisLap']&&(this['master']['onGiveCoin'](this['lapValue']),this['master']['onFinishLapTutorial'](),this['hasGivenThisLap']=!0x0,ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['coin']));

},'resolvePassStart':function(_0x2d25a8){
_0x2d25a8&&(this['hasGivenThisLap']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-settings')['requires']('game.entities.buttons.button-action')['defines'](function(){
EntityButtonSettings=EntityButtonAction['extend']({
'zIndex':0x2713,'name':'settingsbutton','animation':new ig['Animation'](new ig['AnimationSheet']('media/graphics/game/ui/settings-button.png',0x49,0x49),0x0,[0x0,0x1],!0x0),'size':{
'x':0x49,'y':0x49
},'resolveAction':function(){
if(this['isActive']&&ig['game']['checkIfTutorialCompleted'](ig['game']['tutorialMergeIndex'])&&!ig['game']['hasPopup'])for(var _0x26320e in this['target']){
var _0x2e831e=ig['game']['getEntityByName'](this['target'][_0x26320e]);
_0x2e831e&&(null==_0x2e831e['onSettings']?console['log']('Warning:\x20found\x20target,\x20but\x20has\x20no\x20onSettings.\x20Ignoring...'):(ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['button']),_0x2e831e['onSettings']()));

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-social')['requires']('game.entities.buttons.button-action')['defines'](function(){
EntityButtonSocial=EntityButtonAction['extend']({
'zIndex':0x2711,'name':'socialbutton','animation':new ig['Animation'](new ig['AnimationSheet']('media/graphics/game/ui/social_button.png',0x56,0x5b),0x0,[0x0,0x1],!0x0),'size':{
'x':0x56,'y':0x5b
},'resolveAction':function(){
if(this['isActive'])for(var _0x1ddaae in this['target']){
var _0x319236=ig['game']['getEntityByName'](this['target'][_0x1ddaae]);
_0x319236&&(null==_0x319236['onSocial']?console['log']('Warning:\x20found\x20target,\x20but\x20has\x20no\x20onSocial.\x20Ignoring...'):(ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['button']),_0x319236['onSocial']()));

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-quickbuy')['requires']('game.entities.buttons.button-action')['defines'](function(){
EntityButtonQuickbuy=EntityButtonAction['extend']({
'zIndex':0x2711,'name':'quickbuybutton','animation':new ig['Animation'](new ig['AnimationSheet']('media/graphics/game/ui/buy_button.png',0x81,0x5b),0x0,[0x0,0x1],!0x0),'size':{
'x':0x81,'y':0x5b
},'currentPrice':-0x1,'animTextScale':0x1,'init':function(_0x5101af,_0x1b0c55,_0x3036b4){
this['parent'](_0x5101af,_0x1b0c55,_0x3036b4);
this['overflowConverter']=new TextOverflowConverter();

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
if(-0x1!=this['currentPrice']){
var _0x234518=0x18*this['animTextScale'];
ig['system']['context']['fillStyle']='#783206';
ig['system']['context']['font']=_0x234518+'px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](this['overflowConverter']['clipOverflow'](this['currentPrice']),this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.75*this['size']['y']);

}
},'resolveAction':function(){
if(this['isActive']&&ig['game']['checkIfTutorialCompleted'](ig['game']['tutorialMergeIndex']))for(var _0x5482fe in this['target']){
var _0x15d64b=ig['game']['getEntityByName'](this['target'][_0x5482fe]);
_0x15d64b&&(null==_0x15d64b['onQuickBuy']?console['log']('Warning:\x20found\x20target,\x20but\x20has\x20no\x20onQuickBuy.\x20Ignoring...'):(ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['button']),_0x15d64b['onQuickBuy']()));

}
},'setPriceForBuy':function(_0x3d0fdf){
this['currentPrice']=Math['floor'](_0x3d0fdf);

},'showIdleState':function(){
this['parent']();
this['animTextScale']=0x1;

},'showClickedState':function(){
for(var _0x5dd59d in this['target']){
var _0x79dc60=ig['game']['getEntityByName'](this['target'][_0x5dd59d]);
if(_0x79dc60)if(null==_0x79dc60['getCurrentQuickBuyPrice'])console['log']('Warning:\x20found\x20target,\x20but\x20has\x20no\x20getCurrentQuickBuyPrice.\x20Ignoring...');
else{
if(null==_0x79dc60['getEmptyParking']()){
console['log']('Error:\x20No\x20more\x20parking\x20slots\x20left');
return;

}if(!ig['game']['checkIfCanBuy'](_0x79dc60['getCurrentQuickBuyPrice']()))return;

}
}this['parent']();
this['animTextScale']=0.8;

},'checkIfCanBeClicked':function(){
return ig['game']['checkIfCanBuy'](this['currentPrice'])?!0x0:!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-shop')['requires']('game.entities.buttons.button-action')['defines'](function(){
EntityButtonShop=EntityButtonAction['extend']({
'zIndex':0x2711,'name':'shopbutton','animation':new ig['Animation'](new ig['AnimationSheet']('media/graphics/game/ui/shop_button.png',0x56,0x5b),0x0,[0x0,0x1],!0x0),'size':{
'x':0x56,'y':0x5b
},'resolveAction':function(){
if(this['isActive']&&ig['game']['checkIfTutorialCompleted'](ig['game']['tutorialMergeIndex'])&&!ig['game']['hasPopup'])for(var _0x80aaa7 in this['target']){
var _0x498e9d=ig['game']['getEntityByName'](this['target'][_0x80aaa7]);
_0x498e9d&&(null==_0x498e9d['onShop']?console['log']('Warning:\x20found\x20target,\x20but\x20has\x20no\x20onShop.\x20Ignoring...'):(ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['button']),_0x498e9d['onShop']()));

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-pause')['requires']('game.entities.buttons.button-action')['defines'](function(){
EntityButtonPause=EntityButtonAction['extend']({
'zIndex':0x2711,'name':'settingsbutton','animation':new ig['Animation'](new ig['AnimationSheet']('media/graphics/game/ui/button_pause.png',0x40,0x40),0x0,[0x0,0x1],!0x0),'size':{
'x':0x49,'y':0x49
},'resolveAction':function(){
if(this['isActive']&&ig['game']['checkIfTutorialCompleted'](ig['game']['tutorialMergeIndex'])&&!ig['game']['hasPopup'])for(var _0x10a9af in this['target']){
var _0xfd1c9a=ig['game']['getEntityByName'](this['target'][_0x10a9af]);
_0xfd1c9a&&(null==_0xfd1c9a['onPause']?console['log']('Warning:\x20found\x20target,\x20but\x20has\x20no\x20onPause.\x20Ignoring...'):(ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['button']),_0xfd1c9a['onPause']()));

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-action-toggle')['requires']('game.entities.buttons.button-action','game.entities.pointer-selector')['defines'](function(){
EntityButtonActionToggle=EntityButtonAction['extend']({
'toggleState':!0x1,'init':function(_0x2fc158,_0xee1e4d,_0xde58a8){
this['parent'](_0x2fc158,_0xee1e4d,_0xde58a8);
ig['global']['wm']||((this['toggleState']=_0xde58a8['state'])?this['showClickedState']():this['showIdleState']());

},'draw':function(){
this['parent']();
null!=this['animation']?this['animation']['draw'](this['pos']['x'],this['pos']['y']):null!=this['image']&&this['image']['draw'](this['pos']['x'],this['pos']['y']);

},'clicked':function(){
this['parent']();
this['toggle']();

},'released':function(){
this['wasClicked']&&(this['wasClicked']=!0x1,this['resolveAction']());

},'toggle':function(){
this['isActive']&&((this['toggleState']=!this['toggleState'])?this['showClickedState']():this['showIdleState']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-trash')['requires']('game.entities.buttons.button-action-toggle','game.entities.pointer-selector')['defines'](function(){
EntityButtonTrash=EntityButtonActionToggle['extend']({
'zIndex':0x2713,'animation':new ig['Animation'](new ig['AnimationSheet']('media/graphics/game/ui/button_trash.png',0x57,0x68),0x0,[0x0,0x1],!0x0),'size':{
'x':0x57,'y':0x68
},'toggleState':!0x1,'master':null,'init':function(_0x4cf2f0,_0x313ccd,_0x23ae8c){
this['parent'](_0x4cf2f0,_0x313ccd,_0x23ae8c);
if(null==_0x23ae8c['master'])throw'Error:\x20Button\x20trash\x20must\x20have\x20master';
this['master']=_0x23ae8c['master'];
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];

},'update':function(){
this['parent']();
ig['input']['state']('click')?0x0!=ig['game']['getEntitiesByType'](EntityPlaneIconDragger)['length']&&(this['pointer']['pos']['x']>this['pos']['x']&&this['pointer']['pos']['x']<this['pos']['x']+this['size']['x']&&this['pointer']['pos']['y']>this['pos']['y']&&this['pointer']['pos']['y']<this['pos']['y']+this['size']['y']?this['showClickedState']():this['showIdleState']()):this['showIdleState']();

},'clicked':function(){

},'resolveAction':function(){

},'checkForClickPosition':function(){
this['pointer']||(this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0]);
return this['pointer']['pos']['x']>this['pos']['x']&&this['pointer']['pos']['x']<this['pos']['x']+this['size']['x']&&this['pointer']['pos']['y']>this['pos']['y']&&this['pointer']['pos']['y']<this['pos']['y']+this['size']['y']?(this['master']['registerDragToTrash'](this),!0x0):!0x1;

}
});

});
(function(){
String['prototype']['splice']||(String['prototype']['splice']=function(_0xb75c18,_0x40a03d,_0xe72179){
return this['slice'](0x0,_0xb75c18)+_0xe72179+this['slice'](_0xb75c18+Math['abs'](_0x40a03d));

});

}());
ig['baked']=!0x0;
ig['module']('game.data.text-overflow-converter')['requires']('impact.impact')['defines'](function(){
TextOverflowConverter=ig['Class']['extend']({
'_wmIgnore':!0x0,'showDecimalPlaces':0x0,'clipOverflow':function(_0x2880b8,_0x15a937){
var _0x1033a7=''+Math['floor'](_0x2880b8),_0x25404f=Math['floor'](_0x2880b8);
null==_0x15a937&&(_0x15a937=0x2+this['showDecimalPlaces']);
if(_0x1033a7['length']>=0xf+_0x15a937)return _0x25404f=_0x1033a7['slice'](0x0,_0x1033a7['length']-(0xf-this['showDecimalPlaces']))+'Q',0x0<this['showDecimalPlaces']&&(_0x25404f=_0x25404f['splice'](_0x25404f['length']-(this['showDecimalPlaces']+0x1),0x0,'.')),_0x25404f;
if(_0x1033a7['length']>=0xc+_0x15a937)return _0x25404f=_0x1033a7['slice'](0x0,_0x1033a7['length']-(0xc-this['showDecimalPlaces']))+'T',0x0<this['showDecimalPlaces']&&(_0x25404f=_0x25404f['splice'](_0x25404f['length']-(this['showDecimalPlaces']+0x1),0x0,'.')),_0x25404f;
if(_0x1033a7['length']>=0x9+_0x15a937)return _0x25404f=_0x1033a7['slice'](0x0,_0x1033a7['length']-(0x9-this['showDecimalPlaces']))+'B',0x0<this['showDecimalPlaces']&&(_0x25404f=_0x25404f['splice'](_0x25404f['length']-(this['showDecimalPlaces']+0x1),0x0,'.')),_0x25404f;
if(_0x1033a7['length']>=0x6+_0x15a937)return _0x25404f=_0x1033a7['slice'](0x0,_0x1033a7['length']-(0x6-this['showDecimalPlaces']))+'M',0x0<this['showDecimalPlaces']&&(_0x25404f=_0x25404f['splice'](_0x25404f['length']-(this['showDecimalPlaces']+0x1),0x0,'.')),_0x25404f;
_0x1033a7['length']>=0x3+_0x15a937&&(_0x25404f=_0x1033a7['slice'](0x0,_0x1033a7['length']-(0x3-this['showDecimalPlaces']))+'K',0x0<this['showDecimalPlaces']&&(_0x25404f=_0x25404f['splice'](_0x25404f['length']-(this['showDecimalPlaces']+0x1),0x0,'.')));
return _0x25404f;

},'staticInstantiate':function(){
return null==TextOverflowConverter['instance']?null:TextOverflowConverter['instance'];

},'init':function(){
TextOverflowConverter['instance']=this;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.coin-display')['requires']('game.entities.base-entity','plugins.data.vector','game.data.text-overflow-converter')['defines'](function(){
EntityCoinDisplay=EntityBaseEntity['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/game/ui/coin-display.png'),'sheetX':0x1,'sheetY':0x1
},'master':null,'overflowConverter':null,'animationCount':0x0,'animationLength':0.5,'currentMoneyDisplay':null,'zIndex':0x2711,'animAlpha':0x1,'init':function(_0x140b73,_0x4285c6,_0x2c5d27){
this['parent'](_0x140b73,_0x4285c6,_0x2c5d27);
this['addAnim']('idle',0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();
this['overflowConverter']=new TextOverflowConverter();
this['overflowConverter']['showDecimalPlaces']=0x1;
this['currentMoneyDisplay']=ig['game']['currentMoney'];

},'update':function(){
this['parent']();
0x0<this['animationCount']&&(this['animationCount']-=ig['system']['tick']);

},'draw':function(){
this['parent']();
this['drawText']();

},'drawText':function(){
ig['system']['context']['fillStyle']='#783206';
ig['system']['context']['font']='32px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
0x0<this['animationCount']?ig['system']['context']['fillText'](this['overflowConverter']['clipOverflow'](this['getRandomCoinDisplayWithSameMagnitude'](this['currentMoneyDisplay'])),this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']):ig['system']['context']['fillText'](this['overflowConverter']['clipOverflow'](this['currentMoneyDisplay']),this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']);

},'animateCoinDisplay':function(){
var _0x8a5405=this['animationLength'];
this['animationCount']=0.2<_0x8a5405?_0x8a5405:0.2;
this['updateCurrentMoneyDisplay']();

},'updateCurrentMoneyDisplay':function(){
this['currentMoneyDisplay']=ig['game']['currentMoney'];

},'getRandomCoinDisplayWithSameMagnitude':function(_0x302cff){
_0x302cff=(''+Math['floor'](_0x302cff))['length'];
return Math['floor'](Math['random']()*Math['pow'](0xa,_0x302cff));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.earning-display')['requires']('game.entities.base-entity','plugins.data.vector','game.data.text-overflow-converter')['defines'](function(){
EntityEarningDisplay=EntityBaseEntity['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/game/ui/earning-display.png'),'sheetX':0x1,'sheetY':0x1
},'master':null,'overflowConverter':null,'zIndex':0x2711,'init':function(_0x4aa4c7,_0x28857d,_0x23a068){
this['parent'](_0x4aa4c7,_0x28857d,_0x23a068);
this['addAnim']('idle',0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();
this['overflowConverter']=new TextOverflowConverter();

},'draw':function(){
this['parent']();
this['drawText']();

},'drawText':function(){
ig['system']['context']['fillStyle']='#ffd940';
ig['system']['context']['font']='24px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](this['overflowConverter']['clipOverflow'](ig['game']['earningPersec'])+'\x20'+_STRINGS['Game']['Persec'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.plane-icon-image')['requires']('game.entities.buttons.button-action')['defines'](function(){
EntityPlaneIconImage=EntityBaseEntity['extend']({
'_wmIgnore':!0x0,'zIndex':0x2712,'sheetList':[new ig['Image']('media/graphics/game/icons/plane-icon-1.png'),new ig['Image']('media/graphics/game/icons/plane-icon-2.png'),new ig['Image']('media/graphics/game/icons/plane-icon-3.png'),new ig['Image']('media/graphics/game/icons/plane-icon-4.png'),new ig['Image']('media/graphics/game/icons/plane-icon-5.png'),new ig['Image']('media/graphics/game/icons/plane-icon-6.png'),new ig['Image']('media/graphics/game/icons/plane-icon-7.png'),new ig['Image']('media/graphics/game/icons/plane-icon-8.png'),new ig['Image']('media/graphics/game/icons/plane-icon-9.png'),new ig['Image']('media/graphics/game/icons/plane-icon-10.png'),new ig['Image']('media/graphics/game/icons/plane-icon-11.png'),new ig['Image']('media/graphics/game/icons/plane-icon-12.png'),new ig['Image']('media/graphics/game/icons/plane-icon-13.png'),new ig['Image']('media/graphics/game/icons/plane-icon-14.png'),new ig['Image']('media/graphics/game/icons/plane-icon-15.png'),new ig['Image']('media/graphics/game/icons/plane-icon-16.png'),new ig['Image']('media/graphics/game/icons/plane-icon-17.png'),new ig['Image']('media/graphics/game/icons/plane-icon-18.png'),new ig['Image']('media/graphics/game/icons/plane-icon-19.png'),new ig['Image']('media/graphics/game/icons/plane-icon-20.png'),new ig['Image']('media/graphics/game/icons/plane-icon-21.png'),new ig['Image']('media/graphics/game/icons/plane-icon-22.png'),new ig['Image']('media/graphics/game/icons/plane-icon-23.png'),new ig['Image']('media/graphics/game/icons/plane-icon-24.png'),new ig['Image']('media/graphics/game/icons/plane-icon-25.png'),new ig['Image']('media/graphics/game/icons/gift-icon.png')],'idleSheetInfo':{
'sheetImage':null,'sheetX':0x1,'sheetY':0x1
},'size':{
'x':0x60,'y':0x60
},'planeLevel':0x0,'planeLevelPip':null,'followMouse':!0x1,'isDeployed':!0x1,'isUnlocked':!0x0,'baseScale':0.294478527607362,'animScale':0x0,'animPos':{
'x':0x0,'y':0x0
},'init':function(_0x3dabec,_0x4f0489,_0x3a4ac0){
if(!ig['global']['wm']){
this['planeLevel']=_0x3a4ac0['level'];
this['idleSheetInfo']['sheetImage']=_0x3a4ac0['isGift']?this['sheetList'][0x19]:this['sheetList'][_0x3a4ac0['level']-0x1];
this['parent'](_0x3dabec,_0x4f0489,_0x3a4ac0);
this['_offset']['x']=0.5*this['size']['x'];
this['_offset']['y']=0.5*this['size']['y'];
this['addAnim']('idle',0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();
if(null==_0x3a4ac0['master'])throw'Error:\x20Icon\x20image\x20must\x20have\x20master';
this['master']=_0x3a4ac0['master'];
this['setScale'](this['baseScale'],this['baseScale']);
this['followMaster']=!0x0;
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
ig['game']['sortEntitiesDeferred']();

}
},'update':function(){
this['parent']();
this['followMouse']&&(this['pointer']||(this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0]),this['pos']['x']=this['pointer']['pos']['x']+this['followOffsetPos']['x'],this['pos']['y']=this['pointer']['pos']['y']+this['followOffsetPos']['y']);

},'draw':function(){
if(this['isUnlocked']){
ig['system']['context']['globalAlpha']=this['isDeployed']?0.3<this['master']['animAlpha']?0.3:this['master']['animAlpha']:this['master']['animAlpha'];
var _0x2d50d0=ig['system']['context'],_0x3f355b=this['pos']['x']+0.5*this['size']['x'],_0x1ed10c=this['pos']['y']+0.5*this['size']['y'];
this['pos']['x']=0x0;
this['pos']['y']=0x0;
_0x2d50d0['save']();
_0x2d50d0['translate'](_0x3f355b+this['animPos']['x'],_0x1ed10c+this['animPos']['y']);
_0x2d50d0['scale'](this['animScale'],this['animScale']);
this['parent']();
_0x2d50d0['restore']();
ig['system']['context']['globalAlpha']=0x1;

}
},'doFollowMouse':function(){
this['followMouse']=!0x0;
this['followMaster']=!0x1;
this['followOffsetPos']['x']=0.5*-this['size']['x'];
this['followOffsetPos']['y']=0.5*-this['size']['y'];
this['zIndex']=0x271a;
ig['game']['sortEntitiesDeferred']();

},'returnToMaster':function(){
this['followMouse']=!0x1;
this['followMaster']=!0x0;
this['followOffsetPos']['x']=0x0;
this['followOffsetPos']['y']=0x0;
this['zIndex']=0x2712;
ig['game']['sortEntitiesDeferred']();

},'deploy':function(){
this['isDeployed']=!0x0;

},'park':function(){
this['isDeployed']=!0x1;

},'lock':function(){
this['isUnlocked']=!0x1;

},'unlock':function(){
this['isUnlocked']=!0x0;

},'animateIn':function(){
this['animScale']=0x0;
this['tween']({
'animScale':0x1
},0x1,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start']();

},'animateMerge':function(){
this['animScale']=0x1;
this['tween']({
'animPos':{
'y':-0x14
}
},0.1,{
'onComplete':function(){
this['tween']({
'animPos':{
'y':0x0
}
},0.1,{
'onComplete':function(){
console['log']('Done!');

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.plane-level-pip')['requires']('game.entities.base-entity','plugins.data.vector')['defines'](function(){
EntityPlaneLevelPip=EntityBaseEntity['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/game/ui/plane-icon-level-pip.png'),'sheetX':0x1,'sheetY':0x1
},'master':null,'zIndex':0x2712,'levelDisplay':'','isUnlocked':!0x0,'init':function(_0x3e1083,_0x45616b,_0x47a844){
this['parent'](_0x3e1083,_0x45616b,_0x47a844);
this['_offset']['x']=0.5*this['size']['x'];
this['_offset']['y']=0.5*this['size']['y'];
this['addAnim']('idle',0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();
if(null==_0x47a844['master'])throw'Error:\x20Enemy\x20must\x20have\x20master';
this['master']=_0x47a844['master'];
this['levelDisplay']=''+_0x47a844['level'];
this['followMaster']=!0x0;
this['followOffsetPos']['x']=0x1*this['master']['size']['x']-this['size']['x'];
this['followOffsetPos']['y']=0x1*this['master']['size']['y']-this['size']['y'];
ig['game']['sortEntitiesDeferred']();

},'draw':function(){
this['isUnlocked']&&(ig['system']['context']['globalAlpha']=this['master']['animAlpha'],this['parent'](),this['drawText'](),ig['system']['context']['globalAlpha']=0x1);

},'drawText':function(){
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['font']='18px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](this['levelDisplay'],this['pos']['x']+this['_offset']['x'],this['pos']['y']+this['_offset']['y']);

},'lock':function(){
this['isUnlocked']=!0x1;

},'unlock':function(){
this['isUnlocked']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.plane-icon-dragger')['requires']('game.entities.buttons.button-action')['defines'](function(){
EntityPlaneIconDragger=EntityButtonAction['extend']({
'_wmIgnore':!0x0,'zIndex':0x2715,'master':null,'size':{
'x':0x146,'y':0x146
},'planeLevel':0x0,'planeLevelPip':null,'followMouse':!0x1,'init':function(_0x2f4301,_0x169920,_0x4087cc){
if(!ig['global']['wm']){
this['parent'](_0x2f4301,_0x169920,_0x4087cc);
if(null==_0x4087cc['master'])throw'Error:\x20Icon\x20image\x20must\x20have\x20master';
this['master']=_0x4087cc['master'];
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
this['setScale'](0.294478527607362,0.294478527607362);

}
},'ready':function(){
this['parent']();
this['followMaster']=!0x0;

},'update':function(){
this['parent']();
this['resolveFollowMouse']();

},'draw':function(){

},'doFollowMouse':function(){
this['followMouse']=!0x0;

},'stopFollowingMouse':function(){
this['followMouse']=!0x1;

},'resolveAction':function(){
this['isActive']?(console['log']('END\x20DRAF'),this['master']['endDrag']()):console['log']('Clicked\x20inactive\x20button');

},'resolveFollowMouse':function(){
if(this['followMouse']){
this['pointer']||(this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0]);
var _0x5a72f3=this['pointer']['pos']['y'];
this['pos']['x']=this['pointer']['pos']['x']-0.5*this['size']['x'];
this['pos']['y']=_0x5a72f3-0.5*this['size']['y'];

}
},'clicked':function(){
this['checkIfCanBeClicked']()&&(this['showClickedState'](),this['wasClicked']=!0x0);

},'released':function(){
this['checkIfCanBeClicked']()&&(this['showIdleState'](),this['resolveAction']());

},'showIdleState':function(){

},'showClickedState':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.plane-icon')['requires']('game.entities.buttons.button-action','game.entities.ui.plane-icon-image','game.entities.ui.plane-level-pip','game.entities.ui.plane-icon-dragger')['defines'](function(){
EntityPlaneIcon=EntityButtonAction['extend']({
'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(196,\x20255,\x200,\x200.7)','zIndex':0x2710,'name':'slot-','animation':new ig['Animation'](new ig['AnimationSheet']('media/graphics/game/ui/plane-icon-sml-active.png',0x60,0x60),0x0,[0x0],!0x0),'size':{
'x':0x60,'y':0x60
},'master':null,'parkingLotIndex':-0x1,'planeData':null,'planeIcon':null,'planeLevelPip':null,'connectedPlane':null,'planeDragger':null,'isUnlocked':!0x0,'isEmpty':!0x0,'isGift':!0x1,'animAlpha':0x1,'confetti':[],'confettiCount':0.05,'confettiInterval':0.05,'confettiLength':0x1,'confettiMaxLength':0x1,'init':function(_0x59bb08,_0x369397,_0x28aeb9){
this['parent'](_0x59bb08,_0x369397,_0x28aeb9);
if(!ig['global']['wm']){
if(null==_0x28aeb9['master'])throw'Error:\x20Icon\x20image\x20must\x20have\x20master';
this['master']=_0x28aeb9['master'];
this['parkingLotIndex']=_0x28aeb9['parkingLotIndex'];
this['pos']['x']=0.5*ig['system']['width'];
this['pos']['y']=0.5*ig['system']['height'];
this['offset']['x']=0x0;
this['offset']['y']=0x0;
this['loadPlaneData'](_0x28aeb9['planeData']);

}
},'update':function(){
this['parent']();
this['showingConfetti']&&(0x0<this['confettiCount']?(this['confettiCount']-=ig['system']['tick'],this['confettiLength']-=ig['system']['tick']):0x0>this['confettiLength']?(this['confettiLength']=this['confettiMaxLength'],this['showingConfetti']=!0x1):(this['confettiCount']=this['confettiInterval'],this['confetti']['push'](ig['game']['spawnEntity'](EntityConfetti,this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y'],{
'master':this,'baseAngle':0x0,'maxAngle':6.28,'maxLifetime':0x1
})),this['confetti']['push'](ig['game']['spawnEntity'](EntityConfetti,this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y'],{
'master':this,'baseAngle':0x0,'maxAngle':6.28,'maxLifetime':0x1
})),this['confetti']['push'](ig['game']['spawnEntity'](EntityConfetti,this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y'],{
'master':this,'baseAngle':0x0,'maxAngle':6.28,'maxLifetime':0x1
}))));

},'unsubscribe':function(_0x4ff5c2){
_0x4ff5c2=this['confetti']['indexOf'](_0x4ff5c2);
-0x1!=_0x4ff5c2&&this['confetti']['splice'](_0x4ff5c2,0x1);

},'draw':function(){
if(this['isUnlocked']){
for(var _0x4e3f1f=0x0;
_0x4e3f1f<this['confetti']['length'];
_0x4e3f1f++)this['confetti'][_0x4e3f1f]['draw'](!0x0);
_0x4e3f1f=ig['system']['context'];
_0x4e3f1f['save']();
_0x4e3f1f['globalAlpha']=this['animAlpha'];
this['parent']();
_0x4e3f1f['restore']();

}
},'lock':function(){
this['isUnlocked']=!0x1;
this['updateLockOnChildren']();

},'unlock':function(){
this['isUnlocked']=!0x0;
this['updateLockOnChildren']();

},'updateLockOnChildren':function(){
this['isUnlocked']?(null!=this['planeIcon']&&this['planeIcon']['unlock'](),null!=this['planeLevelPip']&&this['planeLevelPip']['unlock']()):(null!=this['planeIcon']&&this['planeIcon']['lock'](),null!=this['planeLevelPip']&&this['planeLevelPip']['lock']());

},'updatePosition':function(_0x529735){
_0x529735?this['animateFadeOut']():this['moveToPosition']();

},'updateLockStatus':function(){
this['parkingLotIndex']<ig['game']['getNumParking']()?this['unlock']():this['lock']();

},'moveToPosition':function(){
var _0x5af898=Math['floor'](this['parkingLotIndex']/0x3)-0x1,_0x517def=-0x1+Math['floor'](this['parkingLotIndex']%0x3),_0x14f652=0.55;
0x9<ig['game']['getNumParking']()?_0x14f652=0.45:0x6<ig['game']['getNumParking']()&&(_0x14f652=0.5);
this['pos']['x']=0.5*ig['system']['width']-0.5*this['size']['x']+(this['size']['x']+0xa)*_0x517def;
this['pos']['y']=ig['system']['height']*_0x14f652-0.5*this['size']['y']+(this['size']['y']+0xa)*_0x5af898;

},'checkForClickPosition':function(){
if(!this['isUnlocked'])return!0x1;
this['pointer']||(this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0]);
return this['pointer']['pos']['x']>this['pos']['x']&&this['pointer']['pos']['x']<this['pos']['x']+this['size']['x']&&this['pointer']['pos']['y']>this['pos']['y']&&this['pointer']['pos']['y']<this['pos']['y']+this['size']['y']?(this['master']['registerDragDestination'](this),!0x0):!0x1;

},'mergeWith':function(_0x4a93a7){
if(!this['isUnlocked'])return!0x1;
if(this==_0x4a93a7)return console['log']('Error:\x20Cannot\x20merge\x20with\x20self'),!0x1;
if(null==this['planeData'])return console['log']('Error:\x20Cannot\x20merge\x20with\x20empty;
\x20cannot\x20move'),!0x1;
if(this['planeData']['level']!=_0x4a93a7['planeData']['level'])return console['log']('Error:\x20Cannot\x20merge\x20with\x20different\x20levels'),!0x1;
if(0x19<this['planeData']['level']+0x1)return console['log']('Error:\x20Cannot\x20pass\x20level\x2025'),!0x1;
this['planeIcon']['isDeployed']&&this['recallPlane']();
this['planeData']['level']++;
this['loadPlaneData'](this['planeData']);
this['planeIcon']['animateMerge']();
this['master']['onMerge'](this['planeData']['level']);
return!0x0;

},'parkHere':function(_0x24a490,_0x895562){
if(null!=this['planeData']&&!this['isGift'])throw'Critical\x20Error:\x20Parking\x20plane\x20into\x20occupied\x20slot';
this['loadPlaneData'](_0x24a490);
_0x895562&&this['planeIcon']['animateIn']();

},'empty':function(){
console['log']('TRY\x20TO\x20MERGE');
this['loadPlaneData'](null);

},'setAsDeployed':function(_0x4cec38){
this['connectedPlane']=_0x4cec38;
this['planeIcon']['deploy']();

},'clicked':function(){
if(!this['isUnlocked'])return!0x1;
null!=this['planeData']&&(ig['game']['hasPopup']||(this['isGift']?this['openGift']():this['planeIcon']['isDeployed']?this['recallPlane']():this['startDrag']()));

},'resolveAction':function(){

},'loadPlaneData':function(_0xb0d752){
null==_0xb0d752?(console['log']('Found\x20empty\x20data'),this['planeData']=null,this['isEmpty']=!0x0,this['isGift']=!0x1):(this['planeData']=_0xb0d752,this['isEmpty']=!0x1,this['isGift']=null==_0xb0d752['isGift']?!0x1:_0xb0d752['isGift']);
this['initContent']();

},'initContent':function(){
null!=this['planeIcon']&&(this['planeIcon']['kill'](),null==this['planeIcon']);
null!=this['planeLevelPip']&&(this['planeLevelPip']['kill'](),null==this['planeLevelPip']);
null!=this['planeData']&&(this['isGift']?(this['planeIcon']=ig['game']['spawnEntity'](EntityPlaneIconImage,this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y'],{
'master':this,'scaleDown':!0x0,'isGift':!0x0
}),this['isUnlocked']?this['planeIcon']['unlock']():this['planeIcon']['lock']()):(this['planeIcon']=ig['game']['spawnEntity'](EntityPlaneIconImage,this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y'],{
'master':this,'level':this['planeData']['level'],'scaleDown':!0x0
}),this['planeLevelPip']=ig['game']['spawnEntity'](EntityPlaneLevelPip,this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y'],{
'master':this,'level':this['planeData']['level']
}),this['isUnlocked']?(this['planeIcon']['unlock'](),this['planeLevelPip']['unlock']()):(this['planeIcon']['lock'](),this['planeLevelPip']['lock']())),ig['game']['sortEntitiesDeferred']());

},'startDrag':function(){
this['isUnlocked']&&null!=this['planeData']&&(this['master']['registerDragSource'](this),this['planeIcon']['doFollowMouse'](),this['planeDragger']=ig['game']['spawnEntity'](EntityPlaneIconDragger,this['pos']['x'],this['pos']['y'],{
'master':this
}),this['planeDragger']['doFollowMouse'](),ig['game']['sortEntitiesDeferred']());

},'endDrag':function(){
this['isUnlocked']&&null!=this['planeData']&&(console['log']('CALLED\x20END\x20DRAG!'),this['master']['onEndDrag'](this),this['planeIcon']['returnToMaster'](),this['planeDragger']['kill'](),this['resolveDeploy']());

},'resolveDeploy':function(){
if(!ig['game']['checkIfTutorialCompleted'](ig['game']['tutorialDragIndex'])||ig['game']['checkIfTutorialCompleted'](ig['game']['tutorialMergeIndex'])){
this['pointer']||(this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0]);
var _0x1814f0=!0x1;
0x14<this['pointer']['pos']['x']&&0x58>this['pointer']['pos']['x']&&(0x33a>this['pointer']['pos']['y']&&0x50<this['pointer']['pos']['y'])&&(_0x1814f0=!0x0);
0x14<this['pointer']['pos']['x']&&0x1f4>this['pointer']['pos']['x']&&(0x94>this['pointer']['pos']['y']&&0x50<this['pointer']['pos']['y'])&&(_0x1814f0=!0x0);
0x1cc<this['pointer']['pos']['x']&&0x238>this['pointer']['pos']['x']&&(0x33a>this['pointer']['pos']['y']&&0x50<this['pointer']['pos']['y'])&&(_0x1814f0=!0x0);
0x14<this['pointer']['pos']['x']&&0x1f4>this['pointer']['pos']['x']&&(0x37e>this['pointer']['pos']['y']&&0x33a<this['pointer']['pos']['y'])&&(_0x1814f0=!0x0);
_0x1814f0&&ig['game']['canDeployMorePlanes'](this['master'])&&(this['connectedPlane']=this['master']['spawnPlane'](this['planeData'],0x0,this['parkingLotIndex']),this['planeIcon']['deploy'](),this['master']['saveActivePlanes'](),ig['game']['updateLastLoginDate']());

}
},'recallPlane':function(){
this['isUnlocked']&&ig['game']['checkIfTutorialCompleted'](ig['game']['tutorialMergeIndex'])&&null!=this['planeData']&&(this['planeIcon']['park'](),this['master']['parkPlane'](this['connectedPlane']),this['connectedPlane']['kill'](),this['connectedPlane']=null,this['master']['saveActivePlanes'](),ig['game']['updateLastLoginDate']());

},'openGift':function(){
this['master']['onOpenGift'](this);

},'showConfetti':function(){
this['showingConfetti']=!0x0;

},'animAlpha':0x1,'animInterval':0.1,'animateIn':function(){
this['isUnlocked']&&this['tween']({

},this['animInterval']*this['parkingLotIndex'],{
'onComplete':function(){
this['planeIcon']&&this['planeIcon']['animateIn']();

}['bind'](this)
})['start']();

},'animateFadeOut':function(){
this['tween']({
'animAlpha':0x0
},0.33,{
'onComplete':function(){
this['updateLockStatus']();
this['moveToPosition']();
this['animateFadeIn']();

}['bind'](this)
})['start']();

},'animateFadeIn':function(){
this['tween']({
'animAlpha':0x1
},0.33,{
'onComplete':function(){

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.starting-line-marker')['requires']('game.entities.base-entity','plugins.data.vector')['defines'](function(){
EntityStartingLineMarker=EntityBaseEntity['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/game/ui/arrow.png'),'sheetX':0x2,'sheetY':0x1
},'master':null,'zIndex':0x2,'levelDisplay':'','isActive':!0x1,'isFilled':!0x1,'init':function(_0x373ba1,_0x1a7b24,_0x514821){
this['parent'](_0x373ba1,_0x1a7b24,_0x514821);
this['addAnim']('idle',0x0,[0x0],!0x0);
this['addAnim']('active',0x0,[0x1],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();

},'draw':function(){
this['isActive']&&this['parent']();

},'show':function(){
this['isActive']=!0x0;

},'hide':function(){
this['isActive']=!0x1;

},'fill':function(){
this['isFilled']||(this['isFilled']=!0x0,this['currentAnim']=this['anims']['active']['rewind']());

},'empty':function(){
this['isFilled']&&(this['isFilled']=!0x1,this['currentAnim']=this['anims']['idle']['rewind']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.starting-line')['requires']('game.entities.base-entity','game.entities.ui.starting-line-marker','plugins.data.vector')['defines'](function(){
EntityStartingLine=EntityBaseEntity['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/game/ui/arrow.png'),'sheetX':0x2,'sheetY':0x1
},'markers':[],'master':null,'zIndex':0x5,'levelDisplay':'','size':{
'x':0x43,'y':0x28
},'updateCounter':0x0,'updateDelay':0.1,'init':function(_0x387bb5,_0x46761b,_0x467967){
this['parent'](_0x387bb5,_0x46761b,_0x467967);
for(_0x387bb5=0x0;
_0x387bb5<ig['game']['getMaxNumFairways']();
_0x387bb5++)_0x387bb5<ig['game']['getNumFairways']()?this['markers']['push'](ig['game']['spawnEntity'](EntityStartingLineMarker,this['pos']['x'],this['pos']['y']-this['size']['y']*_0x387bb5,{
'master':this,'isActive':!0x0
})):this['markers']['push'](ig['game']['spawnEntity'](EntityStartingLineMarker,this['pos']['x'],this['pos']['y']-this['size']['y']*_0x387bb5,{
'master':this,'isActive':!0x1
}));

},'update':function(){
if(this['updateCounter']<this['updateDelay'])this['updateCounter']+=ig['system']['tick'];
else for(var _0x1d7b50=this['updateCounter']=0x0;
_0x1d7b50<this['markers']['length'];
_0x1d7b50++)_0x1d7b50<this['master']['activePlanes']['length']?this['markers'][_0x1d7b50]['fill']():this['markers'][_0x1d7b50]['empty']();

},'updateFairwayCount':function(){
for(var _0x138cfd=0x0;
_0x138cfd<this['markers']['length'];
_0x138cfd++)_0x138cfd<ig['game']['getNumFairways']()?this['markers'][_0x138cfd]['show']():this['markers'][_0x138cfd]['hide']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.coin-fx')['requires']('game.entities.base-entity','plugins.data.vector','game.data.text-overflow-converter')['defines'](function(){
EntityCoinFX=EntityBaseEntity['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/game/ui/money-icon.png'),'sheetX':0x1,'sheetY':0x1
},'master':null,'overflowConverter':null,'zIndex':0x2715,'alpha':0x1,'displayText':'','scaleValue':0x1,'coinDisplayRef':null,'init':function(_0x151562,_0x45c8da,_0x5a4a86){
this['parent'](_0x151562,_0x45c8da,_0x5a4a86);
this['addAnim']('idle',0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();
this['overflowConverter']=new TextOverflowConverter();
this['displayText']=_0x5a4a86['text'];
this['setScale'](0.5,0.5);
if(this['isEarned'])this['alpha']=0x0,_0x151562=this['tween']({
'pos':{
'y':this['pos']['y']-0x64
},'alpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
this['animateToCenter']();

}['bind'](this)
});
else{
this['alpha']=0x1;
_0x151562=ig['game']['getEntitiesByType'](EntityCoinDisplay);
for(_0x45c8da=0x0;
_0x45c8da<_0x151562['length'];
_0x45c8da++)_0x151562[_0x45c8da]['animateCoinDisplay'](this['displayText']/ ig['game']['currentMoney']);
_0x151562=this['tween']({
'pos':{
'y':this['pos']['y']+0x64
},'alpha':0x0
},0.3,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseIn'],'onComplete':function(){
this['kill']();

}['bind'](this)
});

}_0x151562['start']();
ig['game']['sortEntitiesDeferred']();

},'draw':function(){
ig['system']['context']['globalAlpha']=this['alpha'];
this['parent']();
this['drawText']();
ig['system']['context']['globalAlpha']=0x1;

},'drawText':function(){
var _0x187d9c='',_0x20a3ca;
this['isEarned']?_0x20a3ca='#ffd940':(_0x187d9c='-',_0x20a3ca='#ff4040');
ig['game']['toolbox']['setTextFormat']({
'font':'24px\x20mainfont','fillStyle':_0x20a3ca,'strokeStyle':_0x20a3ca,'textBaseline':'top','textAlign':'left'
});
ig['system']['context']['fillText'](_0x187d9c+this['overflowConverter']['clipOverflow'](this['displayText']),this['pos']['x']+this['size']['x'],this['pos']['y']+0.1*this['size']['y']);

},'animateToCenter':function(){
this['tween']({
'pos':{
'x':this['coinDisplayRef']['pos']['x']+0.5*this['coinDisplayRef']['size']['x']-0x32,'y':this['coinDisplayRef']['pos']['y']+0.25*this['coinDisplayRef']['size']['y']
},'alpha':0.3
},0x1,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut'],'onComplete':function(){
this['kill']();
for(var _0x4b8608=ig['game']['getEntitiesByType'](EntityCoinDisplay),_0x4c8717=0x0;
_0x4c8717<_0x4b8608['length'];
_0x4c8717++)_0x4b8608[_0x4c8717]['animateCoinDisplay'](this['displayText']/ ig['game']['currentMoney']);

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.fullscreen-coin-fx')['requires']('game.entities.base-entity','plugins.data.vector','game.data.text-overflow-converter')['defines'](function(){
EntityFullscreenCoinFX=EntityBaseEntity['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/game/ui/money-icon.png'),'sheetX':0x1,'sheetY':0x1
},'master':null,'overflowConverter':null,'zIndex':0x7535,'alpha':0x1,'prefix':'','displayText':'','scaleValue':0x1,'animState':0x0,'targetX':null,'targetY':null,'textBumpX':-0x64,'currentScale':0x0,'targetScale':0x2,'currentFontSize':0x38,'targetFontSize':0x1c,'animationCount':0x0,'animationLength':0x1,'currentMoneyDisplay':null,'init':function(_0x37ebb1,_0x4b01d8,_0x5a52d2){
this['parent'](_0x37ebb1,_0x4b01d8,_0x5a52d2);
this['addAnim']('idle',0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();
this['overflowConverter']=new TextOverflowConverter();
this['displayText']=_0x5a52d2['text'];
this['setScale'](this['currentScale'],this['currentScale']);
this['adjustPosition']();
this['initAnim']();
ig['game']['sortEntitiesDeferred']();
this['animateIn']();

},'update':function(){
this['parent']();
this['setScale'](this['currentScale'],this['currentScale']);

},'draw':function(){
ig['system']['context']['globalAlpha']=this['alpha'];
this['drawText']();
this['parent']();
ig['system']['context']['globalAlpha']=0x1;

},'drawText':function(){
if(!(0x1>this['animState'])){
ig['system']['context']['fillStyle']='#ffd940';
var _0x5c8a82;
_0x5c8a82=0x0<this['animationCount']?this['getRandomCoinDisplayWithSameMagnitude'](this['currentMoneyDisplay']):this['displayText'];
ig['system']['context']['font']=this['currentFontSize']+'px\x20mainfont';
ig['system']['context']['textBaseline']='top';
ig['system']['context']['textAlign']='left';
ig['system']['context']['fillText'](this['prefix']+this['overflowConverter']['clipOverflow'](_0x5c8a82),this['pos']['x']+this['textBumpX']+1.1*this['size']['x'],this['pos']['y']+0.25*this['size']['y']);
ig['system']['context']['strokeStyle']='#7f5900';
ig['system']['context']['strokeText'](this['prefix']+this['overflowConverter']['clipOverflow'](_0x5c8a82),this['pos']['x']+this['textBumpX']+1.1*this['size']['x'],this['pos']['y']+0.25*this['size']['y']);

}
},'adjustPosition':function(){
var _0xd6f657=this['size']['x']+0.5*ig['system']['context']['measureText'](this['prefix']+this['overflowConverter']['clipOverflow'](this['displayText']))['width'];
this['pos']['x']-=_0xd6f657;
this['pos']['y']-=0x0;

},'animateCoinDisplay':function(){
this['animationCount']=this['animationLength'];
this['updateCurrentMoneyDisplay']();

},'updateCurrentMoneyDisplay':function(){
this['currentMoneyDisplay']=ig['game']['currentMoney'];

},'getRandomCoinDisplayWithSameMagnitude':function(_0x20b0f4){
_0x20b0f4=(''+Math['floor'](_0x20b0f4))['length'];
return Math['floor'](Math['random']()*Math['pow'](0xa,_0x20b0f4));

},'initAnim':function(){
this['targetX']=this['pos']['x'];
this['pos']['x']=0.5*ig['system']['width']-0.5*this['size']['x'];

},'animateIn':function(){
this['tween']({
'currentScale':this['targetScale']
},0.3,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
this['animateInPhase2']();

}['bind'](this)
})['start']();

},'animateInPhase2':function(){
this['animState']++;
this['tween']({
'textBumpX':0x32
},0.2,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
this['animateTextBumpFinisher']();

}['bind'](this)
})['start']();
this['tween']({
'pos':{
'x':this['targetX']
}
},0.5,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut'],'onComplete':function(){
this['animateInPhase3']();

}['bind'](this)
})['start']();

},'animateTextBumpFinisher':function(){
this['tween']({
'textBumpX':0x0
},0.5,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start']();

},'animateInPhase3':function(){
this['animationCount']=0x0;
this['animState']++;
this['tween']({

},0x1,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut'],'onComplete':function(){
this['animateOut']();

}['bind'](this)
})['start']();

},'animateOut':function(){
this['animState']++;
this['tween']({
'pos':{
'y':this['coinDisplayRef']['pos']['y']+0.25*this['coinDisplayRef']['size']['y']
},'alpha':0x0,'currentScale':0x1,'currentFontSize':this['targetFontSize']
},0x1,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut'],'onComplete':function(){
this['kill']();
this['coinDisplayRef']['animateCoinDisplay'](this['displayText']/ ig['game']['currentMoney']);

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-x')['requires']('game.entities.buttons.button-action')['defines'](function(){
EntityButtonX=EntityButtonAction['extend']({
'zIndex':0x7535,'name':'xbackbutton','animation':new ig['Animation'](new ig['AnimationSheet']('media/graphics/game/ui/x-button.png',0x3f,0x3f),0x0,[0x0,0x1],!0x0),'size':{
'x':0x3f,'y':0x3f
},'resolveAction':function(){
if(this['isActive'])for(var _0x375029 in this['target']){
var _0x21de89=ig['game']['getEntityByName'](this['target'][_0x375029]);
_0x21de89&&(null==_0x21de89['onBack']?console['log']('Warning:\x20found\x20target,\x20but\x20has\x20no\x20onBack.\x20Ignoring...'):(ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['button']),this['isActive']=!0x1,_0x21de89['onBack']()));

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-shop-category')['requires']('game.entities.buttons.button-action-toggle','game.entities.pointer-selector')['defines'](function(){
EntityButtonShopCategory=EntityButtonActionToggle['extend']({
'zIndex':0x4e23,'animation':new ig['Animation'](new ig['AnimationSheet']('media/graphics/game/ui/button-shop-cat.png',0xac,0x40),0x0,[0x0,0x1],!0x0),'size':{
'x':0xac,'y':0x40
},'toggleState':!0x1,'init':function(_0x14ab55,_0x176c70,_0x46de13){
this['parent'](_0x14ab55,_0x176c70,_0x46de13);

},'draw':function(){
this['parent']();
this['drawText']();

},'drawText':function(){
ig['system']['context']['fillStyle']=this['toggleState']?'#ffd940':'#783206';
ig['system']['context']['font']='24px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_STRINGS['Game']['Planes'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']);

},'resolveAction':function(){
if(this['isActive'])for(var _0x9b40ba in this['target']){
var _0x51fbdf=ig['game']['getEntityByName'](this['target'][_0x9b40ba]);
_0x51fbdf&&(null==_0x51fbdf['onPlanes']?console['log']('Warning:\x20found\x20target,\x20but\x20has\x20no\x20onPlanes.\x20Ignoring...'):(ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['button']),_0x51fbdf['onPlanes']()));

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-upgrades-category')['requires']('game.entities.buttons.button-action-toggle','game.entities.pointer-selector')['defines'](function(){
EntityButtonUpgradesCategory=EntityButtonActionToggle['extend']({
'zIndex':0x4e23,'animation':new ig['Animation'](new ig['AnimationSheet']('media/graphics/game/ui/button-shop-cat.png',0xac,0x40),0x0,[0x0,0x1],!0x0),'size':{
'x':0xac,'y':0x40
},'toggleState':!0x1,'init':function(_0x1eb547,_0x2ed45e,_0x1571c4){
this['parent'](_0x1eb547,_0x2ed45e,_0x1571c4);

},'draw':function(){
this['parent']();
this['drawText']();

},'drawText':function(){
ig['system']['context']['fillStyle']=this['toggleState']?'#ffd940':'#783206';
ig['system']['context']['font']='24px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_STRINGS['Game']['Upgrades'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']);

},'resolveAction':function(){
if(this['isActive'])for(var _0x1fa6e1 in this['target']){
var _0x5c3dfb=ig['game']['getEntityByName'](this['target'][_0x1fa6e1]);
_0x5c3dfb&&(null==_0x5c3dfb['onUpgrades']?console['log']('Warning:\x20found\x20target,\x20but\x20has\x20no\x20onUpgrades.\x20Ignoring...'):(ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['button']),_0x5c3dfb['onUpgrades']()));

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.shop-plane-icon-image')['requires']('game.entities.buttons.button-action')['defines'](function(){
EntityShopPlaneIconImage=EntityBaseEntity['extend']({
'_wmIgnore':!0x0,'zIndex':0x4e25,'sheetList':[new ig['Image']('media/graphics/game/icons/plane-icon-1.png'),new ig['Image']('media/graphics/game/icons/plane-icon-2.png'),new ig['Image']('media/graphics/game/icons/plane-icon-3.png'),new ig['Image']('media/graphics/game/icons/plane-icon-4.png'),new ig['Image']('media/graphics/game/icons/plane-icon-5.png'),new ig['Image']('media/graphics/game/icons/plane-icon-6.png'),new ig['Image']('media/graphics/game/icons/plane-icon-7.png'),new ig['Image']('media/graphics/game/icons/plane-icon-8.png'),new ig['Image']('media/graphics/game/icons/plane-icon-9.png'),new ig['Image']('media/graphics/game/icons/plane-icon-10.png'),new ig['Image']('media/graphics/game/icons/plane-icon-11.png'),new ig['Image']('media/graphics/game/icons/plane-icon-12.png'),new ig['Image']('media/graphics/game/icons/plane-icon-13.png'),new ig['Image']('media/graphics/game/icons/plane-icon-14.png'),new ig['Image']('media/graphics/game/icons/plane-icon-15.png'),new ig['Image']('media/graphics/game/icons/plane-icon-16.png'),new ig['Image']('media/graphics/game/icons/plane-icon-17.png'),new ig['Image']('media/graphics/game/icons/plane-icon-18.png'),new ig['Image']('media/graphics/game/icons/plane-icon-19.png'),new ig['Image']('media/graphics/game/icons/plane-icon-20.png'),new ig['Image']('media/graphics/game/icons/plane-icon-21.png'),new ig['Image']('media/graphics/game/icons/plane-icon-22.png'),new ig['Image']('media/graphics/game/icons/plane-icon-23.png'),new ig['Image']('media/graphics/game/icons/plane-icon-24.png'),new ig['Image']('media/graphics/game/icons/plane-icon-25.png')],'darkSheetList':[new ig['Image']('media/graphics/game/icons/plane-icon-1-s.png'),new ig['Image']('media/graphics/game/icons/plane-icon-2-s.png'),new ig['Image']('media/graphics/game/icons/plane-icon-3-s.png'),new ig['Image']('media/graphics/game/icons/plane-icon-4-s.png'),new ig['Image']('media/graphics/game/icons/plane-icon-5-s.png'),new ig['Image']('media/graphics/game/icons/plane-icon-6-s.png'),new ig['Image']('media/graphics/game/icons/plane-icon-7-s.png'),new ig['Image']('media/graphics/game/icons/plane-icon-8-s.png'),new ig['Image']('media/graphics/game/icons/plane-icon-9-s.png'),new ig['Image']('media/graphics/game/icons/plane-icon-10-s.png'),new ig['Image']('media/graphics/game/icons/plane-icon-11-s.png'),new ig['Image']('media/graphics/game/icons/plane-icon-12-s.png'),new ig['Image']('media/graphics/game/icons/plane-icon-13-s.png'),new ig['Image']('media/graphics/game/icons/plane-icon-14-s.png'),new ig['Image']('media/graphics/game/icons/plane-icon-15-s.png'),new ig['Image']('media/graphics/game/icons/plane-icon-16-s.png'),new ig['Image']('media/graphics/game/icons/plane-icon-17-s.png'),new ig['Image']('media/graphics/game/icons/plane-icon-18-s.png'),new ig['Image']('media/graphics/game/icons/plane-icon-19-s.png'),new ig['Image']('media/graphics/game/icons/plane-icon-20-s.png'),new ig['Image']('media/graphics/game/icons/plane-icon-21-s.png'),new ig['Image']('media/graphics/game/icons/plane-icon-22-s.png'),new ig['Image']('media/graphics/game/icons/plane-icon-23-s.png'),new ig['Image']('media/graphics/game/icons/plane-icon-24-s.png'),new ig['Image']('media/graphics/game/icons/plane-icon-25-s.png')],'idleSheetInfo':{
'sheetImage':null,'sheetX':0x1,'sheetY':0x1
},'size':{
'x':0x146,'y':0x146
},'level':-0x1,'isHidden':!0x1,'isBlackened':!0x1,'init':function(_0x2e6846,_0x4b8a22,_0xc17eeb){
if(!ig['global']['wm']){
this['level']=_0xc17eeb['level']-0x1;
_0xc17eeb['blacken']?this['blacken']():this['unmask']();
_0xc17eeb['show']?this['show']():this['hide']();
this['parent'](_0x2e6846,_0x4b8a22,_0xc17eeb);
this['addAnim']('idle',0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();
if(null==_0xc17eeb['master'])throw'Error:\x20Icon\x20image\x20must\x20have\x20master';
this['master']=_0xc17eeb['master'];
this['setScale'](0.9,0.9);

}
},'draw':function(){
var _0x218ddb=ig['system']['context'];
_0x218ddb['save']();
this['isHidden']&&(_0x218ddb['globalAlpha']=0.4);
this['isBlackened']&&(_0x218ddb['globalAlpha']=0x1);
_0x218ddb['rect'](0x50,0x0,0x17c,ig['system']['height']);
_0x218ddb['clip']();
this['parent']();
_0x218ddb['restore']();

},'hide':function(){
this['isHidden']=!0x0;

},'show':function(){
this['isHidden']=!0x1;

},'blacken':function(){
console['log']('In\x20blacken...');
this['idleSheetInfo']['sheetImage']=this['darkSheetList'][this['level']];
this['isBlackened']=!0x0;

},'unmask':function(){
this['idleSheetInfo']['sheetImage']=this['sheetList'][this['level']];
this['isBlackened']=!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.shop-plane-level-pip')['requires']('game.entities.base-entity','plugins.data.vector')['defines'](function(){
EntityShopPlaneLevelPip=EntityBaseEntity['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/game/ui/shop-plane-icon-level-pip.png'),'sheetX':0x1,'sheetY':0x1
},'master':null,'zIndex':0x4e25,'levelDisplay':'','init':function(_0x2cf043,_0x23094d,_0x55980a){
this['parent'](_0x2cf043,_0x23094d,_0x55980a);
this['addAnim']('idle',0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();
if(null==_0x55980a['master'])throw'Error:\x20Enemy\x20must\x20have\x20master';
this['master']=_0x55980a['master'];
this['levelDisplay']=''+_0x55980a['level'];
this['followMaster']=!0x0;
this['followOffsetPos']['x']=this['master']['size']['x']-0x2*this['size']['x'];
this['followOffsetPos']['y']=this['master']['size']['y']-0x2*this['size']['y'];
console['log'](this['followOffsetPos']['x'],this['master']['size']['x'],0x2*this['size']['x']);
console['log'](this['followOffsetPos']['y'],this['master']['size']['y'],0x2*this['size']['y']);

},'draw':function(){
var _0x466653=ig['system']['context'];
_0x466653['save']();
_0x466653['rect'](0x50,0x0,0x17c,ig['system']['height']);
_0x466653['clip']();
this['parent']();
this['drawText']();
_0x466653['restore']();

},'drawText':function(){
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['font']='36px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](this['levelDisplay'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.shop-plane-icon')['requires']('game.entities.buttons.button-action','game.entities.ui.shop-plane-icon-image','game.entities.ui.shop-plane-level-pip')['defines'](function(){
EntityShopPlaneIcon=EntityBaseEntity['extend']({
'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(196,\x20255,\x200,\x200.7)','zIndex':0x4e24,'name':'icon','idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/game/ui/plane-icon-lrg.png'),'sheetX':0x2,'sheetY':0x1
},'size':{
'x':0x146,'y':0x146
},'master':null,'planeData':null,'planeIcon':null,'planeLevelPip':null,'isValid':!0x0,'isDiscovered':!0x1,'init':function(_0x12b478,_0x255fcd,_0xcd435a){
this['parent'](_0x12b478,_0x255fcd,_0xcd435a);
this['addAnim']('idle',0x0,[0x0],!0x0);
if(!ig['global']['wm']){
if(null==_0xcd435a['master'])throw'Error:\x20Icon\x20image\x20must\x20have\x20master';
this['master']=_0xcd435a['master'];
console['log']('settings',_0xcd435a);
this['loadPlaneData'](_0xcd435a['planeData']);
this['setScale'](0.9,0.9);
this['size']={
'x':0x146,'y':0x146
};

}
},'kill':function(){
this['parent']();
this['planeIcon']['kill']();
this['planeLevelPip']['kill']();

},'update':function(){
this['parent']();
this['planeIcon']&&(this['planeIcon']['pos']['x']=this['pos']['x'],this['planeIcon']['pos']['y']=this['pos']['y']);
this['planeLevelPip']&&(this['planeLevelPip']['pos']['x']=this['pos']['x'],this['planeLevelPip']['pos']['y']=this['pos']['y']);

},'draw':function(){
var _0x1b8f65=ig['system']['context'];
_0x1b8f65['save']();
_0x1b8f65['rect'](0x50,0x0,0x17c,ig['system']['height']);
_0x1b8f65['clip']();
this['parent']();
_0x1b8f65['restore']();

},'loadPlaneData':function(_0x2376da){
console['log']('Check\x20level:',_0x2376da['level'],ig['game']['getMaxLevelToBuy'](),ig['game']['getMaxLevelAttained']());
this['isValid']=_0x2376da['level']<=ig['game']['getMaxLevelToBuy']();
this['isDiscovered']=_0x2376da['level']<=ig['game']['getMaxLevelAttained']();
null==_0x2376da?(console['log']('Found\x20empty\x20data'),this['planeData']=null,this['isEmpty']=!0x0):(this['planeData']=_0x2376da,this['isEmpty']=!0x1);
this['initContent']();

},'initContent':function(){
null!=this['planeIcon']&&(this['planeIcon']['kill'](),null==this['planeIcon']);
null!=this['planeLevelPip']&&(this['planeLevelPip']['kill'](),null==this['planeLevelPip']);
if(null!=this['planeData']){
var _0x3a3c0c=!0x0,_0x3b0b89=!0x1;
this['isValid']?_0x3a3c0c=!0x0:this['isDiscovered']?_0x3a3c0c=!0x1:_0x3b0b89=!0x0;
this['planeIcon']=ig['game']['spawnEntity'](EntityShopPlaneIconImage,this['pos']['x'],this['pos']['y'],{
'master':this,'level':this['planeData']['level'],'show':_0x3a3c0c,'blacken':_0x3b0b89
});
this['planeLevelPip']=ig['game']['spawnEntity'](EntityShopPlaneLevelPip,this['pos']['x'],this['pos']['y'],{
'master':this,'level':this['planeData']['level']
});
ig['game']['sortEntitiesDeferred']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.shop-plane-status-bar')['requires']('game.entities.base-entity')['defines'](function(){
EntityShopPlaneStatusBar=EntityBaseEntity['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/game/ui/shop_status.png'),'sheetX':0x1,'sheetY':0x1
},'fillImg':new ig['Image']('media/graphics/game/ui/shop_status_fill.png'),'master':null,'overflowConverter':null,'zIndex':0x4ee9,'levelRef':0x0,'init':function(_0x7f6cdb,_0x2c4bfe,_0x3e7ea6){
this['parent'](_0x7f6cdb,_0x2c4bfe,_0x3e7ea6);
this['addAnim']('idle',0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();

},'loadPlaneData':function(_0x33b5e4){
this['levelRef']=_0x33b5e4['level'];

},'setStatus':function(){

},'draw':function(){
this['parent']();
var _0x324b7b=this['size']['x']*(this['levelRef']/ ig['game']['maxPlaneLevel']),_0x403bea=ig['system']['context'];
_0x403bea['save']();
_0x403bea['beginPath']();
_0x403bea['rect'](this['pos']['x'],this['pos']['y'],_0x324b7b,this['size']['y']);
_0x403bea['clip']();
this['fillImg']['draw'](this['pos']['x'],this['pos']['y']);
_0x403bea['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.shop-button-buy')['requires']('game.entities.buttons.button-action')['defines'](function(){
EntityShopButtonBuy=EntityButtonAction['extend']({
'zIndex':0x4ee9,'name':'buybutton','animation':new ig['Animation'](new ig['AnimationSheet']('media/graphics/game/ui/shop_price.png',0x11f,0x44),0x0,[0x0,0x1],!0x0),'size':{
'x':0x11f,'y':0x44
},'currentPrice':-0x1,'animTextScale':0x1,'init':function(_0x563b62,_0x742ed,_0x499749){
this['parent'](_0x563b62,_0x742ed,_0x499749);
this['overflowConverter']=new TextOverflowConverter();

},'setPriceForBuy':function(_0x586d7b){
this['currentPrice']=Math['floor'](_0x586d7b);

},'draw':function(){
if(!this['isHidden']&&(this['parent'](),-0x1!=this['currentPrice'])){
var _0x2ca737=0x18*this['animTextScale'];
ig['system']['context']['fillStyle']='#783206';
ig['system']['context']['font']=_0x2ca737+'px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](this['overflowConverter']['clipOverflow'](this['currentPrice']),this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']);

}
},'resolveAction':function(){
if(this['isActive']&&!this['isHidden'])for(var _0x5019f1 in this['target']){
var _0x28ff05=ig['game']['getEntityByName'](this['target'][_0x5019f1]);
_0x28ff05&&(null==_0x28ff05['onBuy']?console['log']('Warning:\x20found\x20target,\x20but\x20has\x20no\x20onBuy.\x20Ignoring...'):(ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['button']),_0x28ff05['onBuy']()));

}
},'show':function(){
this['isHidden']=!0x1;

},'hide':function(){
this['isHidden']=!0x0;

},'disable':function(){

},'showIdleState':function(){
this['parent']();
this['animTextScale']=0x1;

},'showClickedState':function(){
for(var _0x3baef2 in this['target']){
var _0x32f491=ig['game']['getEntityByName'](this['target'][_0x3baef2]);
if(_0x32f491)if(null==_0x32f491['getCurrentQuickBuyPrice'])console['log']('Warning:\x20found\x20target,\x20but\x20has\x20no\x20getCurrentQuickBuyPrice.\x20Ignoring...');
else{
if(null==_0x32f491['getEmptyParking']()){
console['log']('Error:\x20No\x20more\x20parking\x20slots\x20left');
return;

}if(!ig['game']['checkIfCanBuy'](_0x32f491['getCurrentQuickBuyPrice']())){
this['disable']();
return;

}
}
}this['parent']();
this['animTextScale']=0.8;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-shop-page-left')['requires']('game.entities.buttons.button-action')['defines'](function(){
EntityShopPageLeft=EntityButtonAction['extend']({
'zIndex':0x4ee9,'name':'navigate-shop-button-left','animation':new ig['Animation'](new ig['AnimationSheet']('media/graphics/game/ui/shop_arrow_left.png',0x54,0x59),0x0,[0x0,0x1],!0x0),'size':{
'x':0x54,'y':0x59
},'direction':-0x1,'init':function(_0x49f1f3,_0x4de544,_0x353352){
this['parent'](_0x49f1f3,_0x4de544,_0x353352);

},'resolveAction':function(){
if(this['isActive'])for(var _0x2ac429 in this['target']){
var _0x3caf2c=ig['game']['getEntityByName'](this['target'][_0x2ac429]);
_0x3caf2c&&(null==_0x3caf2c['onNavigateLeft']?console['log']('Warning:\x20found\x20target,\x20but\x20has\x20no\x20onNavigateLeft.\x20Ignoring...'):(ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['button']),_0x3caf2c['onNavigateLeft']()));

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-shop-page-right')['requires']('game.entities.buttons.button-action')['defines'](function(){
EntityShopPageRight=EntityButtonAction['extend']({
'zIndex':0x4ee9,'name':'navigate-shop-button-right','animation':new ig['Animation'](new ig['AnimationSheet']('media/graphics/game/ui/shop_arrow.png',0x54,0x59),0x0,[0x0,0x1],!0x0),'size':{
'x':0x54,'y':0x59
},'direction':0x1,'init':function(_0x51e083,_0x306ad8,_0x8d415a){
this['parent'](_0x51e083,_0x306ad8,_0x8d415a);

},'resolveAction':function(){
if(this['isActive'])for(var _0xebc2c3 in this['target']){
var _0x3a0dc4=ig['game']['getEntityByName'](this['target'][_0xebc2c3]);
_0x3a0dc4&&(null==_0x3a0dc4['onNavigateRight']?console['log']('Warning:\x20found\x20target,\x20but\x20has\x20no\x20onNavigateRight.\x20Ignoring...'):(ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['button']),_0x3a0dc4['onNavigateRight'](this['direction'])));

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.plane-shop-menu')['requires']('impact.entity','game.entities.base-entity','game.entities.buttons.button-x','game.entities.buttons.button-shop-category','game.entities.buttons.button-upgrades-category','game.entities.ui.shop-plane-icon','game.entities.ui.shop-plane-status-bar','game.entities.buttons.shop-button-buy','game.data.stats-reference','game.entities.buttons.button-shop-page-left','game.entities.buttons.button-shop-page-right')['defines'](function(){
EntityPlaneShopMenu=EntityBaseEntity['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/game/ui/shop-panel.png'),'sheetX':0x1,'sheetY':0x1
},'zIndex':0x4e21,'master':null,'size':{
'x':0x209,'y':0x2fe
},'name':'plane-shop','leftArrowButton':null,'rightArrowButton':null,'planeIcon':null,'speedStatus':null,'earningsStatus':null,'buyButton':null,'currentPage':0x0,'nextPage':0x0,'maxPage':-0x1,'pageAnimX':0x0,'init':function(_0x58de7f,_0x110de3,_0x43c42e){
this['parent'](_0x58de7f,_0x110de3,_0x43c42e);
if(!ig['global']['wm']){
if(null==_0x43c42e['master'])throw'Error:\x20Pause\x20menu\x20must\x20have\x20master';
this['master']=_0x43c42e['master'];
this['statRef']=new StatsReference();
this['maxPage']=ig['game']['maxPlaneLevel'];
this['initContent']();
ig['game']['sortEntitiesDeferred']();

}
},'kill':function(){
this['planeIcon']['kill']();
this['speedStatus']['kill']();
this['earningsStatus']['kill']();
this['buyButton']['kill']();
this['leftArrowButton']['kill']();
this['rightArrowButton']['kill']();
this['parent']();

},'update':function(){
this['parent']();
this['planeIcon']&&(this['planeIcon']['pos']['x']=this['pos']['x']+this['pageAnimX']+0.5*this['size']['x']-0xa3+0x14,this['planeIcon']['pos']['y']=this['pos']['y']+0x163-0xa3+0x14);
this['speedStatus']&&(this['speedStatus']['pos']['y']=this['pos']['y']+0x214);
this['earningsStatus']&&(this['earningsStatus']['pos']['y']=this['pos']['y']+0x214);
this['buyButton']&&(this['buyButton']['pos']['y']=this['pos']['y']+0x23c);
this['leftArrowButton']&&(this['leftArrowButton']['pos']['y']=this['pos']['y']+0x28c);
this['rightArrowButton']&&(this['rightArrowButton']['pos']['y']=this['pos']['y']+0x28c);

},'draw':function(){
this['parent']();
this['drawText']();

},'getEmptyParking':function(){
return this['master']['getEmptyParking']();

},'getCurrentQuickBuyPrice':function(){
return this['master']['getCurrentQuickBuyPrice']();

},'onBuy':function(){
console['log']('On\x20buy!');
this['master']['onBuy'](this['currentPage']+0x1);

},'onNavigateLeft':function(){
console['log']('{
age\x20left');
this['changePage'](-0x1);

},'onNavigateRight':function(){
console['log']('{
age\x20right');
this['changePage'](0x1);

},'drawText':function(){
ig['global']['wm']||(ig['system']['context']['fillStyle']='#2f5e78',ig['system']['context']['font']='28px\x20mainfont',ig['system']['context']['textBaseline']='middle',ig['system']['context']['textAlign']='center',ig['system']['context']['fillText'](_STRINGS['Game']['Speed'],0xa9,this['pos']['y']+0x200),ig['system']['context']['fillStyle']='#2f5e78',ig['system']['context']['font']='28px\x20mainfont',ig['system']['context']['textBaseline']='middle',ig['system']['context']['textAlign']='center',ig['system']['context']['fillText'](_STRINGS['Game']['Earnings'],0x15b,this['pos']['y']+0x200),ig['system']['context']['fillStyle']='#ffd940',ig['system']['context']['font']='28px\x20mainfont',ig['system']['context']['textBaseline']='middle',ig['system']['context']['textAlign']='center',ig['system']['context']['fillText'](this['currentPage']+0x1+'/'+this['maxPage'],0x116,this['pos']['y']+0x2b4));

},'initContent':function(){
this['planeIcon']=ig['game']['spawnEntity'](EntityShopPlaneIcon,this['pos']['x']+0.5*this['size']['x']-0xa3,this['pos']['y']+0x163-0xa3,{
'master':this,'planeData':{
'level':this['currentPage']+0x1
}
});
this['speedStatus']=ig['game']['spawnEntity'](EntityShopPlaneStatusBar,120.5,this['pos']['y']+0x214,{
'master':this,'state':!0x1,'planeData':{
'level':this['currentPage']+0x1
}
});
this['earningsStatus']=ig['game']['spawnEntity'](EntityShopPlaneStatusBar,287.5,this['pos']['y']+0x214,{
'master':this,'state':!0x1,'planeData':{
'level':this['currentPage']+0x1
}
});
this['buyButton']=ig['game']['spawnEntity'](EntityShopButtonBuy,ig['system']['width']/0x2-0x8b,this['pos']['y']+0x23c,{
'master':this
});
this['buyButton']['target'][0x0]='plane-shop';
this['leftArrowButton']=ig['game']['spawnEntity'](EntityShopPageLeft,ig['system']['width']/0x2-0x54-0x64,this['pos']['y']+0x28c,{
'master':this,'direction':-0x1
});
this['leftArrowButton']['target'][0x0]='plane-shop';
this['rightArrowButton']=ig['game']['spawnEntity'](EntityShopPageRight,ig['system']['width']/0x2+0x64,this['pos']['y']+0x28c,{
'master':this,'direction':0x1
});
this['rightArrowButton']['target'][0x0]='plane-shop';
this['setCurrentPrice'](this['currentPage']);

},'setCurrentPrice':function(_0x46dd78){
_0x46dd78+=0x1;
var _0x230aca=ig['game']['getPlanePriceMultiplier']();
console['log']('BUTTON',_0x46dd78,ig['game']['getMaxLevelToBuy']());
this['isValid']=_0x46dd78<=ig['game']['getMaxLevelToBuy']()?!0x0:!0x1;
this['buyButton']['setPriceForBuy'](this['statRef']['getStatFromLevel'](_0x46dd78)['price']*_0x230aca);
this['isValid']?this['buyButton']['show']():this['buyButton']['hide']();

},'refreshCurrentPrice':function(){
this['setCurrentPrice'](this['currentPage']);

},'changePage':function(_0x90739e){
_0x90739e=this['currentPage']+_0x90739e;
!(0x0>_0x90739e)&&!(_0x90739e>=this['maxPage'])&&!this['isAnimating']&&(this['isAnimating']=!0x0,this['nextPage']=_0x90739e,this['animatePageOut']());

},'setPage':function(_0xf6d047){
this['currentPage']=_0xf6d047;
this['planeIcon']['loadPlaneData']({
'level':this['currentPage']+0x1
});
this['speedStatus']['loadPlaneData']({
'level':this['currentPage']+0x1
});
this['earningsStatus']['loadPlaneData']({
'level':this['currentPage']+0x1
});
this['setCurrentPrice'](this['currentPage']);

},'animatePageIn':function(){
this['pageAnimX']=0x1f4;
this['tween']({
'pageAnimX':0x0
},0.1,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
this['isAnimating']=!0x1;

}['bind'](this)
})['start']();

},'animatePageOut':function(){
this['pageAnimX']=0x0;
this['tween']({
'pageAnimX':-0x1f4
},0.1,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
this['setPage'](this['nextPage']);
this['animatePageIn']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-upgrade-buy')['requires']('game.entities.buttons.button-action')['defines'](function(){
EntityButtonUpgradeBuy=EntityButtonAction['extend']({
'zIndex':0x4eea,'name':'upgradebuybutton','animsheet':new ig['AnimationSheet']('media/graphics/game/ui/upgrade_buy.png',0x68,0x49),'greyAnimsheet':new ig['AnimationSheet']('media/graphics/game/ui/upgrade_buy_grey.png',0x68,0x49),'animation':null,'size':{
'x':0x68,'y':0x49
},'currentPrice':-0x1,'animTextScale':0x1,'init':function(_0x323f03,_0x300e26,_0x34f733){
this['parent'](_0x323f03,_0x300e26,_0x34f733);
this['animation']=new ig['Animation'](this['animsheet'],0x0,[0x0,0x1],!0x0);
this['greyAnimation']=new ig['Animation'](this['greyAnimsheet'],0x0,[0x0,0x1],!0x0);
this['name']+=_0x34f733['id'];
this['overflowConverter']=new TextOverflowConverter();

},'setPriceForBuy':function(_0x3eec5b){
this['currentPrice']=Math['floor'](_0x3eec5b);

},'draw':function(){
this['parent']();
this['drawText']();

},'draw':function(){
var _0x30ec5e=ig['system']['context'];
this['checkIfStillHasUpgrades']()?this['getAnimation']():this['setAnimation'](this['greyAnimation']);
_0x30ec5e['save']();
_0x30ec5e['rect'](0x50,0x0,0x17c,ig['system']['height']);
_0x30ec5e['clip']();
this['parent']();
_0x30ec5e['restore']();
if(-0x1!=this['currentPrice']){
_0x30ec5e['save']();
_0x30ec5e['rect'](0x50,0x0,0x17c,ig['system']['height']);
_0x30ec5e['clip']();
if(this['checkIfStillHasUpgrades']()){
var _0x270abe=0x18*this['animTextScale'];
ig['system']['context']['fillStyle']='#783206';
ig['system']['context']['font']=_0x270abe+'px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](this['overflowConverter']['clipOverflow'](this['currentPrice']),this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']);

}_0x30ec5e['restore']();

}
},'resolveAction':function(){
console['log']('REsolve\x20action\x20upgrade\x20buy');
this['isActive']&&(console['log']('os\x20active'),null==this['master']['onBuy']?console['log']('Warning:\x20found\x20target,\x20but\x20has\x20no\x20onBuy.\x20Ignoring...'):(console['log']('on\x20buy'),ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['button']),this['master']['onBuy']()));

},'showIdleState':function(){
this['parent']();
this['animTextScale']=0x1;

},'showClickedState':function(){
this['parent']();
this['animTextScale']=0.8;

},'checkIfCanBeClicked':function(){
return!this['master']['isStillUpgradeable']()?!0x1:ig['game']['checkIfCanBuy'](this['currentPrice'])?!0x0:!0x1;

},'checkIfStillHasUpgrades':function(){
return this['master']['isStillUpgradeable']()?!0x0:!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.shop-upgrade-progress-bar')['requires']('game.entities.base-entity')['defines'](function(){
EntityShopUpgradeStatusBar=EntityBaseEntity['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/game/ui/upgrade_progress_back.png'),'sheetX':0x1,'sheetY':0x1
},'fillImg':new ig['Image']('media/graphics/game/ui/upgrade_progress_fill.png'),'master':null,'overflowConverter':null,'zIndex':0x4eea,'upgradeRef':null,'init':function(_0x4b76a0,_0x59038c,_0x17c748){
this['parent'](_0x4b76a0,_0x59038c,_0x17c748);
this['addAnim']('idle',0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();
this['upgradeRef']=_0x17c748['upgrade'];

},'draw':function(){
var _0x14fae1=ig['system']['context'];
_0x14fae1['save']();
_0x14fae1['rect'](0x50,0x0,0x17c,ig['system']['height']);
_0x14fae1['clip']();
this['parent']();
var _0x4391ae=this['size']['x']*(this['upgradeRef']['level']/this['upgradeRef']['maxLevel']),_0x14fae1=ig['system']['context'];
_0x14fae1['save']();
_0x14fae1['beginPath']();
_0x14fae1['rect'](this['pos']['x'],this['pos']['y'],_0x4391ae,this['size']['y']);
_0x14fae1['clip']();
this['fillImg']['draw'](this['pos']['x'],this['pos']['y']);
_0x14fae1['restore']();
_0x14fae1['rect'](0x50,0x0,0x17c,ig['system']['height']);
_0x14fae1['clip']();
this['drawText']();
_0x14fae1['restore']();

},'drawText':function(){
ig['global']['wm']||(ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['font']='22px\x20mainfont',ig['system']['context']['textBaseline']='middle',ig['system']['context']['textAlign']='center',ig['system']['context']['fillText'](this['upgradeRef']['level']+'/'+this['upgradeRef']['maxLevel'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.upgrade-shop-item')['requires']('impact.entity','game.entities.base-entity','game.entities.buttons.button-upgrade-buy','game.entities.ui.shop-upgrade-progress-bar')['defines'](function(){
EntityUpgradeShopItem=EntityBaseEntity['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/game/ui/upgrade_item_box.png'),'sheetX':0x1,'sheetY':0x1
},'zIndex':0x4e85,'master':null,'name':'upgrade-item','currentProgress':0x0,'linkedUpgrade':null,'buyButton':null,'progressBar':null,'init':function(_0x93b21d,_0x9285c0,_0x54baf6){
this['parent'](_0x93b21d,_0x9285c0,_0x54baf6);
this['addAnim']('idle',0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();
if(!ig['global']['wm']){
if(null==_0x54baf6['master'])throw'Error:\x20Pause\x20menu\x20must\x20have\x20master';
this['master']=_0x54baf6['master'];
this['linkedUpgrade']=_0x54baf6['upgrade'];
this['name']+='-'+this['linkedUpgrade']['stringID'];
this['initContent']();
ig['game']['sortEntitiesDeferred']();

}
},'kill':function(){
this['buyButton']['kill']();
this['progressBar']['kill']();
this['parent']();

},'update':function(){
this['parent']();
this['buyButton']&&(this['buyButton']['pos']['x']=this['pos']['x']+this['size']['x']-0x78,this['buyButton']['pos']['y']=this['pos']['y']+0x14);
this['progressBar']&&(this['progressBar']['pos']['x']=this['pos']['x']+0x14,this['progressBar']['pos']['y']=this['pos']['y']+this['size']['y']-0x2d);

},'draw':function(){
var _0xbc0d8f=ig['system']['context'];
_0xbc0d8f['save']();
_0xbc0d8f['rect'](0x50,0x0,0x17c,ig['system']['height']);
_0xbc0d8f['clip']();
this['parent']();
this['drawText']();
_0xbc0d8f['restore']();

},'updateInfo':function(){
this['buyButton']['setPriceForBuy'](ig['game']['getUpgradeCost'](this['linkedUpgrade']));

},'isStillUpgradeable':function(){
return!ig['game']['getIfUpgradeAtMaxLevel'](this['linkedUpgrade'])?!0x0:!0x1;

},'onBuy':function(){
console['log']('On\x20buy!');
this['master']['onBuyUpgrade'](this['linkedUpgrade'],this);

},'onNavigateLeft':function(){
console['log']('{
age\x20left');
this['changePage'](-0x1);

},'onNavigateRight':function(){
console['log']('{
age\x20right');
this['changePage'](0x1);

},'initContent':function(){
this['buyButton']=ig['game']['spawnEntity'](EntityButtonUpgradeBuy,this['pos']['x']+this['size']['x']-0x78,this['pos']['y']+0x14,{
'master':this,'id':this['linkedUpgrade']['stringID']
});
this['buyButton']['setPriceForBuy'](ig['game']['getUpgradeCost'](this['linkedUpgrade']));
this['progressBar']=ig['game']['spawnEntity'](EntityShopUpgradeStatusBar,this['pos']['x']+0x14,this['pos']['y']+this['size']['y']-0x2d,{
'master':this,'upgrade':this['linkedUpgrade']
});

},'drawText':function(){
ig['global']['wm']||(ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['font']='22px\x20mainfont',ig['system']['context']['textBaseline']='middle',ig['system']['context']['textAlign']='left',ig['system']['context']['fillText'](_STRINGS['Upgrades'][this['linkedUpgrade']['stringID']+'Title'],this['pos']['x']+0x14,this['pos']['y']+0x14),ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['font']='12px\x20mainfont',ig['system']['context']['textBaseline']='middle',ig['system']['context']['textAlign']='left',ig['system']['context']['fillText'](_STRINGS['Upgrades'][this['linkedUpgrade']['stringID']+'Description'],this['pos']['x']+0x14,this['pos']['y']+0x28));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.upgrade-shop-menu')['requires']('impact.entity','game.entities.base-entity','game.entities.ui.upgrade-shop-item','game.entities.buttons.button-shop-page-left','game.entities.buttons.button-shop-page-right')['defines'](function(){
EntityUpgradeShopMenu=EntityBaseEntity['extend']({
'zIndex':0x4e21,'master':null,'size':{
'x':0x209,'y':0x2fe
},'name':'upgrade-shop','items':[],'currentPage':0x0,'nextPage':0x0,'maxPage':0x1,'pageAnimX':0x0,'init':function(_0x4b7732,_0x2672d8,_0x3ecc35){
this['parent'](_0x4b7732,_0x2672d8,_0x3ecc35);
if(!ig['global']['wm']){
if(null==_0x3ecc35['master'])throw'Error:\x20Pause\x20menu\x20must\x20have\x20master';
this['master']=_0x3ecc35['master'];
this['maxPage']=Math['floor'](ig['game']['getNumberOfUpgrades']()/0x3)+(0x0==ig['game']['getNumberOfUpgrades']()%0x3?0x0:0x1);
this['initContent']();
ig['game']['sortEntitiesDeferred']();

}
},'kill':function(){
this['disposeAllItems']();
this['leftArrowButton']['kill']();
this['rightArrowButton']['kill']();
this['parent']();

},'update':function(){
this['parent']();
this['leftArrowButton']&&(this['leftArrowButton']['pos']['y']=this['pos']['y']+0x28c);
this['rightArrowButton']&&(this['rightArrowButton']['pos']['y']=this['pos']['y']+0x28c);
if(this['items'])for(var _0x1de44c=0x0,_0x1de44c=0x0;
_0x1de44c<this['items']['length'];
_0x1de44c++){
var _0x11563e=this['items'][_0x1de44c];
_0x11563e['pos']&&(_0x11563e['pos']['x']=this['pos']['x']+this['pageAnimX']+0.5*this['size']['x']-179.5,_0x11563e['pos']['y']=this['pos']['y']+0x163-118.5+0x85*_0x1de44c);

}
},'draw':function(){
var _0x3f0dc6=ig['system']['context'];
_0x3f0dc6['save']();
_0x3f0dc6['rect'](0x50,0x0,0x17c,ig['system']['height']);
_0x3f0dc6['clip']();
this['parent']();
this['drawText']();
_0x3f0dc6['restore']();

},'onBuyUpgrade':function(_0x52de84,_0x47061e){
console['log']('On\x20buy!\x20Upgrade!',_0x52de84,_0x47061e);
this['master']['onBuyUpgrade'](_0x52de84,_0x47061e);

},'onNavigateLeft':function(){
console['log']('{
age\x20left');
this['changePage'](-0x1);

},'onNavigateRight':function(){
console['log']('{
age\x20right');
this['changePage'](0x1);

},'drawText':function(){
ig['global']['wm']||(ig['system']['context']['fillStyle']='#ffd940',ig['system']['context']['font']='28px\x20mainfont',ig['system']['context']['textBaseline']='middle',ig['system']['context']['textAlign']='center',ig['system']['context']['fillText'](this['currentPage']+0x1+'/'+this['maxPage'],this['pos']['x']+0x10e,this['pos']['y']+0x2b4));

},'initContent':function(){
this['showItemsForCurrentPage']();
this['leftArrowButton']=ig['game']['spawnEntity'](EntityShopPageLeft,this['pos']['x']-0x8+ig['system']['width']/0x2-0x54-0x64,this['pos']['y']+0x28c,{
'master':this,'direction':-0x1
});
this['leftArrowButton']['target'][0x0]='upgrade-shop';
this['rightArrowButton']=ig['game']['spawnEntity'](EntityShopPageRight,this['pos']['x']-0x8+ig['system']['width']/0x2+0x64,this['pos']['y']+0x28c,{
'master':this,'direction':0x1
});
this['rightArrowButton']['target'][0x0]='upgrade-shop';

},'showItemsForCurrentPage':function(){
this['disposeAllItems']();
for(var _0xf84eec=Object['values'](ig['game']['upgrades']),_0x4b0ec8=0x3*this['currentPage'],_0xf8e23c=0x0;
0x3>_0xf8e23c;
_0xf8e23c++){
if(null==_0xf84eec[_0xf8e23c+_0x4b0ec8]){
console['log']('reached\x20end;
\x20stopping');
break;

}var _0x1f5411=ig['game']['spawnEntity'](EntityUpgradeShopItem,this['pos']['x']+0.5*this['size']['x']-179.5,this['pos']['y']+0x163-118.5+0x85*_0xf8e23c,{
'master':this,'upgrade':_0xf84eec[_0xf8e23c+_0x4b0ec8]
});
this['items']['push'](_0x1f5411);

}
},'disposeAllItems':function(){
for(;
0x0<this['items']['length'];
)this['items']['pop']()['kill']();

},'changePage':function(_0x102cd3){
_0x102cd3=this['currentPage']+_0x102cd3;
!(0x0>_0x102cd3)&&!(_0x102cd3>=this['maxPage'])&&!this['isAnimating']&&(this['isAnimating']=!0x0,this['nextPage']=_0x102cd3,this['animatePageOut']());

},'setPage':function(_0x13c2d5){
this['currentPage']=_0x13c2d5;
this['showItemsForCurrentPage']();

},'animatePageIn':function(){
this['pageAnimX']=0x1f4;
this['tween']({
'pageAnimX':0x0
},0.1,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
this['isAnimating']=!0x1;

}['bind'](this)
})['start']();

},'animatePageOut':function(){
this['pageAnimX']=0x0;
this['tween']({
'pageAnimX':-0x1f4
},0.1,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
this['setPage'](this['nextPage']);
this['animatePageIn']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.shop-menu')['requires']('impact.entity','game.entities.base-entity','game.entities.buttons.button-x','game.entities.buttons.button-shop-category','game.entities.buttons.button-upgrades-category','game.entities.ui.plane-shop-menu','game.entities.ui.upgrade-shop-menu')['defines'](function(){
EntityShopMenu=EntityBaseEntity['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/game/ui/shop-panel.png'),'sheetX':0x1,'sheetY':0x1
},'zIndex':0x4e20,'master':null,'name':'shop-menu','planesButton':null,'upgradesButton':null,'leftArrowButton':null,'rightArrowButton':null,'planeIcon':null,'speedStatus':null,'earningsStatus':null,'buyButton':null,'currentPage':0x0,'maxPage':-0x1,'planeShop':null,'upgradeShop':null,'currentShop':null,'targetX':null,'targetY':null,'init':function(_0x259e70,_0x57cd7c,_0x8f42aa){
this['parent'](_0x259e70,_0x57cd7c,_0x8f42aa);
this['addAnim']('idle',0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();
if(!ig['global']['wm']){
if(null==_0x8f42aa['master'])throw'Error:\x20Pause\x20menu\x20must\x20have\x20master';
this['master']=_0x8f42aa['master'];
this['maxPage']=ig['game']['maxPlaneLevel'];
this['targetX']=this['pos']['x'];
this['targetY']=this['pos']['y'];
this['initAnim']();
this['backButton']=ig['game']['spawnEntity'](EntityButtonX,this['pos']['x']+0x19a,this['pos']['y']-0x14);
this['backButton']['target']['push'](this['name']);
this['planesButton']=ig['game']['spawnEntity'](EntityButtonShopCategory,this['pos']['x']+0x54,this['pos']['y']+0x8e,{
'master':this,'state':!0x0
});
this['planesButton']['deactivate']();
this['planesButton']['target'][0x0]='shop-menu';
this['upgradesButton']=ig['game']['spawnEntity'](EntityButtonUpgradesCategory,this['pos']['x']+0x10c,this['pos']['y']+0x8e,{
'master':this,'state':!0x1
});
this['upgradesButton']['target'][0x0]='shop-menu';
this['initContent'](0x0,!0x0);
this['coinDisplay']=ig['game']['spawnEntity'](EntityCoinDisplay,0x80,0x16,{
'master':this
});
this['coinDisplay']['zIndex']=0x4e24;
ig['game']['sortEntitiesDeferred']();
ig['game']['addPopup']();
this['animateIn']();

}
},'kill':function(){
ig['game']['removePopup']();
this['backButton']['kill']();
this['planesButton']['kill']();
this['upgradesButton']['kill']();
this['coinDisplay']['kill']();
null!=this['planeShop']&&this['planeShop']['kill']();
null!=this['upgradeShop']&&this['upgradeShop']['kill']();
this['currentShop']=this['upgradeShop']=this['planeShop']=null;
this['parent']();

},'update':function(){
this['parent']();
this['backButton']&&(this['backButton']['pos']['y']=this['pos']['y']-0x14);
this['planesButton']&&(this['planesButton']['pos']['y']=this['pos']['y']+0x8e);
this['upgradesButton']&&(this['upgradesButton']['pos']['y']=this['pos']['y']+0x8e);
this['planeShop']&&(this['planeShop']['pos']['y']=this['pos']['y']);
this['upgradeShop']&&(this['upgradeShop']['pos']['y']=this['pos']['y']);

},'draw':function(){
ig['system']['context']['globalAlpha']=0.5;
ig['system']['context']['fillStyle']='#000000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['system']['context']['globalAlpha']=0x1;
this['parent']();
this['drawText']();

},'refreshCurrentPrice':function(){
null!=this['planeShop']&&this['planeShop']['refreshCurrentPrice']();

},'onBack':function(){
this['animateOut']();

},'onPlanes':function(){
this['initContent'](0x0);

},'onUpgrades':function(){
console['log']('On\x20Upgrades');
this['initContent'](0x1);

},'getEmptyParking':function(){
return this['master']['getEmptyParking']();

},'getCurrentQuickBuyPrice':function(){
return this['master']['getCurrentQuickBuyPrice']();

},'onBuy':function(_0x44f34d){
console['log']('On\x20buy!');
this['master']['onBuy'](_0x44f34d);

},'onBuyUpgrade':function(_0x47af38,_0x26bd44){
console['log']('On\x20buy!\x20HIHIHI!');
this['master']['onBuyUpgrade'](_0x47af38,_0x26bd44);

},'drawText':function(){
ig['global']['wm']||(ig['system']['context']['fillStyle']='#ffd940',ig['system']['context']['font']='48px\x20mainfont',ig['system']['context']['textBaseline']='middle',ig['system']['context']['textAlign']='center',ig['system']['context']['fillText'](_STRINGS['Game']['Shop'],this['pos']['x']+0x10e,this['pos']['y']+0x59));

},'initContent':function(_0xc5db6f,_0x3642f2){
if(0x0==_0xc5db6f){
if(null!=this['currentShop']){
if(this['currentShop']==this['planeShop'])return;
this['currentShop']['kill']();

}this['currentShop']=this['planeShop']=ig['game']['spawnEntity'](EntityPlaneShopMenu,this['pos']['x'],this['pos']['y'],{
'master':this
});
this['planesButton']['deactivate']();
this['upgradesButton']['activate']();
_0x3642f2||this['upgradesButton']['toggle']();

}else{
if(null!=this['currentShop']){
if(this['currentShop']==this['upgradeShop'])return;
this['currentShop']['kill']();

}this['currentShop']=this['upgradeShop']=ig['game']['spawnEntity'](EntityUpgradeShopMenu,this['pos']['x'],this['pos']['y'],{
'master':this
});
this['planesButton']['activate']();
this['planesButton']['toggle']();
this['upgradesButton']['deactivate']();

}
},'initAnim':function(){
this['pos']['y']=-ig['system']['height'];

},'animateIn':function(){
this['tween']({
'pos':{
'y':this['targetY']
}
},0.3,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start']();

},'animateOut':function(){
this['tween']({
'pos':{
'y':-ig['system']['height']
}
},0.3,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
this['master']['onFinishShop']();
this['kill']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.player-level-bar')['requires']('game.entities.base-entity')['defines'](function(){
EntityPlayerLevelBar=EntityBaseEntity['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/game/ui/hud_user_level_back.png'),'sheetX':0x1,'sheetY':0x1
},'fillImg':new ig['Image']('media/graphics/game/ui/hud_user_level_fill.png'),'circleImg':new ig['Image']('media/graphics/game/ui/hud_user_level_circle.png'),'master':null,'overflowConverter':null,'zIndex':0x27da,'currentLevel':0x0,'init':function(_0x4e882a,_0x4b8f00,_0x497891){
this['parent'](_0x4e882a,_0x4b8f00,_0x497891);
this['addAnim']('idle',0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();

},'draw':function(){
this['parent']();
var _0x3de543=ig['game']['getExpendedXP'](),_0x3de543=0xc2*((ig['game']['playerTotalExp']-_0x3de543)/ ig['game']['getXPToNextLevel']()),_0x200c24=ig['system']['context'];
_0x200c24['save']();
_0x200c24['beginPath']();
_0x200c24['rect'](this['pos']['x']+0x33,this['pos']['y']+0x18,_0x3de543,this['size']['y']);
_0x200c24['clip']();
this['fillImg']['draw'](this['pos']['x']+0x33,this['pos']['y']+0x18);
_0x200c24['restore']();
this['circleImg']['draw'](this['pos']['x'],this['pos']['y']);
this['drawText']();

},'drawText':function(){
ig['global']['wm']||(ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['font']='22px\x20mainfont',ig['system']['context']['textBaseline']='middle',ig['system']['context']['textAlign']='center',ig['system']['context']['fillText'](ig['game']['playerLevel'],this['pos']['x']+37.5,this['pos']['y']+37.5));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.career-player-level-bar')['requires']('game.entities.base-entity')['defines'](function(){
EntityCareerPlayerLevelBar=EntityBaseEntity['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/game/ui/career_user_level_back.png'),'sheetX':0x1,'sheetY':0x1
},'fillImg':new ig['Image']('media/graphics/game/ui/career_user_level_fill.png'),'circleImg':new ig['Image']('media/graphics/game/ui/career_user_level_circle.png'),'master':null,'overflowConverter':null,'zIndex':0x4eea,'currentXP':0x0,'currentLevel':0x0,'init':function(_0x384f72,_0x5228db,_0x55aaae){
this['parent'](_0x384f72,_0x5228db,_0x55aaae);
this['addAnim']('idle',0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();

},'draw':function(){
this['parent']();
var _0xf9031d=ig['game']['getExpendedXP'](),_0xf9031d=0x12d*((ig['game']['playerTotalExp']-_0xf9031d)/ ig['game']['getXPToNextLevel']()),_0x31defe=ig['system']['context'];
_0x31defe['save']();
_0x31defe['beginPath']();
_0x31defe['rect'](this['pos']['x']+0x31,this['pos']['y']+0x35,_0xf9031d,this['size']['y']);
_0x31defe['clip']();
this['fillImg']['draw'](this['pos']['x']+0x31,this['pos']['y']+0x35);
_0x31defe['restore']();
this['circleImg']['draw'](this['pos']['x'],this['pos']['y']);
this['drawText']();

},'drawText':function(){
if(!ig['global']['wm']){
var _0x4d7ea9=ig['game']['getExpendedXP'](),_0x4d7ea9=ig['game']['playerTotalExp']-_0x4d7ea9;
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['font']='48px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](ig['game']['playerLevel'],this['pos']['x']+0x49,this['pos']['y']+0x49+0x3);
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['font']='22px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_0x4d7ea9+'/'+ig['game']['getXPToNextLevel'](),this['pos']['x']+0.66*this['size']['x'],this['pos']['y']+0x49+0x3);

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-users')['requires']('game.entities.buttons.button-action')['defines'](function(){
EntityButtonUsers=EntityButtonAction['extend']({
'zIndex':0x4e21,'name':'usersbutton','animation':new ig['Animation'](new ig['AnimationSheet']('media/graphics/game/ui/button-users.png',0x56,0x5a),0x0,[0x0,0x1],!0x0),'size':{
'x':0x56,'y':0x5b
},'resolveAction':function(){
if(this['isActive'])for(var _0x4cb182 in this['target']){
var _0x14e929=ig['game']['getEntityByName'](this['target'][_0x4cb182]);
_0x14e929&&(null==_0x14e929['onUsers']?console['log']('Warning:\x20found\x20target,\x20but\x20has\x20no\x20onUsers.\x20Ignoring...'):(ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['button']),_0x14e929['onUsers']()));

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-leaderboard')['requires']('game.entities.buttons.button-action')['defines'](function(){
EntityButtonLeaderboard=EntityButtonAction['extend']({
'zIndex':0x4e21,'name':'leaderboardbutton','animation':new ig['Animation'](new ig['AnimationSheet']('media/graphics/game/ui/button-leaderboard.png',0x56,0x5a),0x0,[0x0,0x1],!0x0),'size':{
'x':0x56,'y':0x5b
},'resolveAction':function(){
if(this['isActive'])for(var _0x542cdf in this['target']){
var _0x3f3b4a=ig['game']['getEntityByName'](this['target'][_0x542cdf]);
_0x3f3b4a&&(null==_0x3f3b4a['onLeaderboard']?console['log']('Warning:\x20found\x20target,\x20but\x20has\x20no\x20onLeaderboard.\x20Ignoring...'):(ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['button']),_0x3f3b4a['onLeaderboard']()));

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-social-career')['requires']('game.entities.buttons.button-action')['defines'](function(){
EntityButtonSocialCareer=EntityButtonAction['extend']({
'zIndex':0x4e21,'name':'socialbuttoncareer','animation':new ig['Animation'](new ig['AnimationSheet']('media/graphics/game/ui/button-social.png',0x56,0x5a),0x0,[0x0,0x1],!0x0),'size':{
'x':0x56,'y':0x5a
},'resolveAction':function(){
if(this['isActive'])for(var _0x1492b3 in this['target']){
var _0x194edf=ig['game']['getEntityByName'](this['target'][_0x1492b3]);
_0x194edf&&(null==_0x194edf['onSocial']?console['log']('Warning:\x20found\x20target,\x20but\x20has\x20no\x20onSocial.\x20Ignoring...'):(ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['button']),_0x194edf['onSocial']()));

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.career-menu')['requires']('impact.entity','game.entities.base-entity','game.entities.buttons.button-x','game.entities.ui.career-player-level-bar','game.entities.buttons.button-users','game.entities.buttons.button-leaderboard','game.entities.buttons.button-social-career')['defines'](function(){
EntityCareerMenu=EntityBaseEntity['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/game/ui/career-panel.png'),'sheetX':0x1,'sheetY':0x1
},'coinImage':new ig['Image']('media/graphics/game/ui/money-icon.png'),'zIndex':0x4e20,'master':null,'name':'career-menu','backButton':null,'playerLevel':null,'targetX':null,'targetY':null,'init':function(_0x2a1e57,_0x27b19b,_0x49e638){
this['parent'](_0x2a1e57,_0x27b19b,_0x49e638);
this['addAnim']('idle',0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();
this['overflowConverter']=new TextOverflowConverter();
if(!ig['global']['wm']){
if(null==_0x49e638['master'])throw'Error:\x20Pause\x20menu\x20must\x20have\x20master';
this['master']=_0x49e638['master'];
this['maxPage']=ig['game']['maxPlaneLevel'];
this['targetX']=this['pos']['x'];
this['targetY']=this['pos']['y'];
this['initAnim']();
this['backButton']=ig['game']['spawnEntity'](EntityButtonX,this['pos']['x']+0x19a,this['pos']['y']-0x14);
this['backButton']['target']['push'](this['name']);
this['initContent']();
ig['game']['sortEntitiesDeferred']();
ig['game']['addPopup']();
this['animateIn']();

}
},'kill':function(){
ig['game']['removePopup']();
this['backButton']['kill']();
this['playerLevel']['kill']();
this['leaderboardButton']&&this['leaderboardButton']['kill']();
this['socialButton']&&this['socialButton']['kill']();
this['usersButton']&&this['usersButton']['kill']();
this['parent']();

},'update':function(){
this['parent']();
this['backButton']&&(this['backButton']['pos']['y']=this['pos']['y']-0x14);
this['playerLevel']&&(this['playerLevel']['pos']['y']=this['pos']['y']+0x8c);
this['leaderboardButton']&&(this['leaderboardButton']['pos']['y']=this['pos']['y']+0x292);
this['usersButton']&&(this['usersButton']['pos']['y']=this['pos']['y']+0x292);
this['socialButton']&&(this['socialButton']['pos']['y']=this['pos']['y']+0x292);

},'draw':function(){
ig['system']['context']['globalAlpha']=0.5;
ig['system']['context']['fillStyle']='#000000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['system']['context']['globalAlpha']=0x1;
this['parent']();
this['drawText']();
this['drawTotalEarnings']();
this['drawEarningsPersec']();
this['drawOfflineSummary']();

},'onBack':function(){
this['animateOut']();

},'drawText':function(){
ig['global']['wm']||(ig['system']['context']['fillStyle']='#ffd940',ig['system']['context']['font']='48px\x20mainfont',ig['system']['context']['textBaseline']='middle',ig['system']['context']['textAlign']='center',ig['system']['context']['fillText'](_STRINGS['Game']['Career'],this['pos']['x']+0x104,this['pos']['y']+0x5e));

},'drawTotalEarnings':function(){
ig['global']['wm']||(ig['system']['context']['fillStyle']='#326480',ig['system']['context']['font']='40px\x20mainfont',ig['system']['context']['textBaseline']='middle',ig['system']['context']['textAlign']='center',ig['system']['context']['fillText'](_STRINGS['Game']['TotalEarnings'],this['pos']['x']+0x104,this['pos']['y']-0x6c+0x1a6),ig['system']['context']['fillStyle']='#326480',ig['system']['context']['font']='40px\x20mainfont',ig['system']['context']['textBaseline']='middle',ig['system']['context']['textAlign']='center',ig['system']['context']['fillText'](this['overflowConverter']['clipOverflow'](ig['game']['currentMoney']),this['pos']['x']+0x118,this['pos']['y']-0x3c+0x1a6),this['coinImage']['draw'](this['pos']['x']+0x10e-0.5*ig['system']['context']['measureText'](this['overflowConverter']['clipOverflow'](ig['game']['currentMoney']))['width']-0x32,this['pos']['y']+0x1a6-0x56));

},'drawEarningsPersec':function(){
ig['global']['wm']||(ig['system']['context']['fillStyle']='#326480',ig['system']['context']['font']='40px\x20mainfont',ig['system']['context']['textBaseline']='middle',ig['system']['context']['textAlign']='center',ig['system']['context']['fillText'](_STRINGS['Game']['EarningsPersec'],this['pos']['x']+0x104,this['pos']['y']-0x6c+0x223),ig['system']['context']['fillStyle']='#326480',ig['system']['context']['font']='40px\x20mainfont',ig['system']['context']['textBaseline']='middle',ig['system']['context']['textAlign']='center',ig['system']['context']['fillText'](this['overflowConverter']['clipOverflow'](ig['game']['earningPersec']),this['pos']['x']+0x118,this['pos']['y']-0x3c+0x223),this['coinImage']['draw'](this['pos']['x']+0x10e-0.5*ig['system']['context']['measureText'](this['overflowConverter']['clipOverflow'](ig['game']['earningPersec']))['width']-0x32,this['pos']['y']+0x223-0x56));

},'drawOfflineSummary':function(){
if(!ig['global']['wm']){
ig['system']['context']['fillStyle']='#326480';
ig['system']['context']['font']='18px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='left';
ig['system']['context']['fillText'](_STRINGS['Game']['OfflineEarningsMultiplier'],this['pos']['x']+0x5a,this['pos']['y']-0x6c+0x29b);
var _0xa093c=0x64*ig['game']['offlineEarningsMultiplier']+'%';
ig['system']['context']['fillStyle']='#326480';
ig['system']['context']['font']='18px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='right';
ig['system']['context']['fillText'](_0xa093c,this['pos']['x']+this['size']['x']-0x5a,this['pos']['y']-0x6c+0x29b);
ig['system']['context']['fillStyle']='#326480';
ig['system']['context']['font']='18px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='left';
ig['system']['context']['fillText'](_STRINGS['Game']['OfflineEarningsPersec'],this['pos']['x']+0x5a,this['pos']['y']-0x3c+0x29b);
ig['system']['context']['fillStyle']='#326480';
ig['system']['context']['font']='18px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='right';
ig['system']['context']['fillText'](this['overflowConverter']['clipOverflow'](Math['floor'](ig['game']['earningPersec']*ig['game']['offlineEarningsMultiplier'])),this['pos']['x']+this['size']['x']-0x5a,this['pos']['y']-0x3c+0x29b);
ig['system']['context']['save']();
ig['system']['context']['translate'](ig['system']['getDrawPos'](this['pos']['x']+this['size']['x']-0x5a-0.5*ig['system']['context']['measureText'](this['overflowConverter']['clipOverflow'](ig['game']['earningPersec']*ig['game']['offlineEarningsMultiplier']))['width']-0x3c),ig['system']['getDrawPos'](this['pos']['y']-0x56+0x2a2));
ig['system']['context']['scale'](0.7,0.7);
this['coinImage']['draw'](0x0,0x0);
ig['system']['context']['restore']();

}
},'initContent':function(){
this['playerLevel']=ig['game']['spawnEntity'](EntityCareerPlayerLevelBar,this['pos']['x']+0.5*this['size']['x']-176.5,this['pos']['y']+0x8c,{
'master':this
});

},'initAnim':function(){
this['pos']['y']=-ig['system']['height'];

},'animateIn':function(){
this['tween']({
'pos':{
'y':this['targetY']
}
},0.3,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
console['log']('FINISHED',this['pos']);

}['bind'](this)
})['start']();

},'animateOut':function(){
this['tween']({
'pos':{
'y':-ig['system']['height']
}
},0.3,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
console['log']('FINISHED',this['pos']);
this['master']['onUnpause']();
this['kill']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.popup-offline-earnings')['requires']('impact.entity','game.entities.base-entity','game.entities.buttons.button-settings-back')['defines'](function(){
EntityPopupOfflineEarnings=EntityBaseEntity['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/popup-panel.png',0x20a,0x232),'coinImage':new ig['Image']('media/graphics/game/ui/money-icon.png'),'zIndex':0x4e22,'name':'popup-offline-earnings','backButton':null,'coinsEarned':0x0,'master':null,'targetX':null,'targetY':null,'init':function(_0x27206b,_0x274043,_0x9328fd){
this['addAnim']('idle',0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();
this['overflowConverter']=new TextOverflowConverter();
this['parent'](_0x27206b,_0x274043,_0x9328fd);
if(!ig['global']['wm']){
if(null==_0x9328fd['master'])throw'Error:\x20Pause\x20menu\x20must\x20have\x20master';
this['master']=_0x9328fd['master'];
this['coinsEarned']=_0x9328fd['coinsEarned'];
this['initAnim']();
this['backButton']=ig['game']['spawnEntity'](EntityButtonSettingsBack,this['pos']['x']+0xd4,this['pos']['y']+0x1c6);
this['backButton']['target']['push'](this['name']);
ig['game']['sortEntitiesDeferred']();
ig['game']['addPopup']();
this['animateIn']();

}
},'kill':function(){
ig['game']['removePopup']();
this['backButton']['kill']();
this['parent']();

},'update':function(){
this['parent']();
this['backButton']&&(this['backButton']['pos']['y']=this['pos']['y']+0x1c6);

},'draw':function(){
ig['system']['context']['globalAlpha']=0.5;
ig['system']['context']['fillStyle']='#000000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['system']['context']['globalAlpha']=0x1;
this['parent']();
this['drawDecor']();
this['drawText']();

},'onBack':function(){
this['animateOut']();

},'drawDecor':function(){

},'drawText':function(){
ig['system']['context']['fillStyle']='#ffd940';
ig['system']['context']['font']='48px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_STRINGS['Game']['OfflineEarnings'],this['pos']['x']+0xfd,this['pos']['y']+0x104-0xa8);
ig['system']['context']['fillStyle']='#326480';
ig['system']['context']['font']='40px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_STRINGS['Game']['YouEarned'],this['pos']['x']+0xfd,this['pos']['y']+0x104-0x1c);
ig['system']['context']['fillStyle']='#326480';
ig['system']['context']['font']='40px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](this['overflowConverter']['clipOverflow'](this['coinsEarned']),this['pos']['x']+0x10e,this['pos']['y']+0x104+0x5c);
this['coinImage']['draw'](this['pos']['x']+0xfd-0.5*ig['system']['context']['measureText'](this['overflowConverter']['clipOverflow'](this['coinsEarned']))['width']-0x3c,this['pos']['y']+0x104+0x42);

},'initAnim':function(){
this['targetX']=this['pos']['x'];
this['targetY']=this['pos']['y'];
this['pos']['y']=-ig['system']['height'];

},'animateIn':function(){
this['tween']({
'pos':{
'y':this['targetY']
}
},0.3,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start']();

},'animateOut':function(){
ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['gift']);
this['tween']({
'pos':{
'y':-ig['system']['height']
}
},0.3,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
this['master']['showFullScreenCoinFX'](Math['floor'](this['coinsEarned']));
this['master']['onFinishOfflineEarnings']();
this['master']['onUnpause']();
this['kill']();
this['master']['onHidePopup']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.level-up-level-icon')['requires']('game.entities.base-entity')['defines'](function(){
EntityLevelUpLevelIcon=EntityBaseEntity['extend']({
'circleImgOn':new ig['Image']('media/graphics/game/ui/levelup_user_level_on.png'),'circleImgOff':new ig['Image']('media/graphics/game/ui/levelup_user_level_off.png'),'master':null,'overflowConverter':null,'zIndex':0x4eea,'currentLevel':0x0,'init':function(_0x77aead,_0x1c97e4,_0x6dee38){
this['idleSheetInfo']=_0x6dee38['active']?{
'sheetImage':this['circleImgOn'],'sheetX':0x1,'sheetY':0x1
}:{
'sheetImage':this['circleImgOff'],'sheetX':0x1,'sheetY':0x1
};
this['parent'](_0x77aead,_0x1c97e4,_0x6dee38);
this['addAnim']('idle',0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();
this['currentLevel']=_0x6dee38['level'];

},'draw':function(){
this['parent']();
this['drawText']();

},'drawText':function(){
ig['global']['wm']||(ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['font']='48px\x20mainfont',ig['system']['context']['textBaseline']='middle',ig['system']['context']['textAlign']='center',ig['system']['context']['fillText'](this['currentLevel'],this['pos']['x']+64.5,this['pos']['y']+64.5));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.popup-level-up')['requires']('impact.entity','game.entities.base-entity','game.entities.buttons.button-settings-back','game.entities.ui.level-up-level-icon')['defines'](function(){
EntityPopupLevelUp=EntityBaseEntity['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/popup-panel.png',0x20a,0x232),'coinImage':new ig['Image']('media/graphics/game/ui/money-icon.png'),'arrowImage':new ig['Image']('media/graphics/game/ui/levelup_arrow.png'),'labelImage':new ig['Image']('media/graphics/game/ui/level-label.png'),'zIndex':0x4e22,'name':'popup-level-up','backButton':null,'coinsEarned':0x0,'master':null,'targetX':null,'targetY':null,'init':function(_0x12c30b,_0x9fec4d,_0x515ac7){
this['addAnim']('idle',0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();
this['overflowConverter']=new TextOverflowConverter();
this['parent'](_0x12c30b,_0x9fec4d,_0x515ac7);
if(!ig['global']['wm']){
if(null==_0x515ac7['master'])throw'Error:\x20Pause\x20menu\x20must\x20have\x20master';
this['master']=_0x515ac7['master'];
this['coinsEarned']=_0x515ac7['coinsEarned'];
console['log']('OFFLINE\x20EARNINGS:',this['coinsEarned']);
this['initAnim']();
this['backButton']=ig['game']['spawnEntity'](EntityButtonSettingsBack,this['pos']['x']+0xd4,this['pos']['y']+0x1c6);
this['backButton']['target']['push'](this['name']);
this['lastLevel']=ig['game']['spawnEntity'](EntityLevelUpLevelIcon,this['pos']['x']+0xc0-0x64,this['pos']['y']+0x9a,{
'active':!0x1,'level':ig['game']['playerLevel']-0x1
});
this['newLevel']=ig['game']['spawnEntity'](EntityLevelUpLevelIcon,this['pos']['x']+0xc0+0x64,this['pos']['y']+0x9a,{
'active':!0x0,'level':ig['game']['playerLevel']
});
ig['game']['sortEntitiesDeferred']();
ig['game']['addPopup']();
this['animateIn']();

}
},'kill':function(){
ig['game']['removePopup']();
this['backButton']['kill']();
this['lastLevel']['kill']();
this['newLevel']['kill']();
this['parent']();

},'update':function(){
this['parent']();
this['backButton']&&(this['backButton']['pos']['y']=this['pos']['y']+0x1c6);
this['lastLevel']&&(this['lastLevel']['pos']['y']=this['pos']['y']+0x9a);
this['newLevel']&&(this['newLevel']['pos']['y']=this['pos']['y']+0x9a);

},'draw':function(){
ig['system']['context']['globalAlpha']=0.5;
ig['system']['context']['fillStyle']='#000000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['system']['context']['globalAlpha']=0x1;
this['parent']();
this['drawDecor']();
this['drawText']();

},'onBack':function(){
this['animateOut']();

},'drawDecor':function(){
this['arrowImage']['draw'](this['pos']['x']+0xe8,this['pos']['y']+0xc2);

},'drawText':function(){
var _0x1b6603=this['pos']['y']+0x5c;
ig['system']['context']['fillStyle']='#ffd940';
ig['system']['context']['font']='48px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_STRINGS['Game']['LevelUp'],this['pos']['x']+0xfd,_0x1b6603);
ig['system']['context']['fillStyle']='#326480';
ig['system']['context']['font']='40px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_STRINGS['Game']['Rewards'],this['pos']['x']+0xfd,_0x1b6603+0xf0);
ig['system']['context']['fillStyle']='#326480';
ig['system']['context']['font']='40px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](this['overflowConverter']['clipOverflow'](this['coinsEarned']),0x172,_0x1b6603+0x12c);
this['coinImage']['draw'](this['pos']['x']+0xfd+0x64-0.5*ig['system']['context']['measureText'](this['overflowConverter']['clipOverflow'](this['coinsEarned']))['width']-0x3c,_0x1b6603+0x12c-0x1a);
this['labelImage']['draw'](this['pos']['x']+0x6e,_0x1b6603+0x10e);

},'initAnim':function(){
this['targetX']=this['pos']['x'];
this['targetY']=this['pos']['y'];
this['pos']['y']=-ig['system']['height'];

},'animateIn':function(){
console['log']('HELLO\x20ANIMATE\x20IN');
this['tween']({
'pos':{
'y':this['targetY']
}
},0.3,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
console['log']('FINISHED',this['pos']);

}['bind'](this)
})['start']();

},'animateOut':function(){
console['log']('HELLO\x20ANIMATE\x20OUT');
this['tween']({
'pos':{
'y':-ig['system']['height']
}
},0.3,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
console['log']('FINISHED',this['pos']);
this['master']['showFullScreenCoinFX'](Math['floor'](this['coinsEarned']));
this['master']['onUnpause']();
this['kill']();
this['master']['onHidePopup']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.popup-booster')['requires']('impact.entity','game.entities.base-entity','game.entities.buttons.button-settings-back','game.entities.ui.level-up-level-icon')['defines'](function(){
EntityPopupBooster=EntityBaseEntity['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/popup-panel.png',0x20a,0x232),'coinImage':new ig['Image']('media/graphics/game/ui/money-icon.png'),'arrowImage':new ig['Image']('media/graphics/game/ui/levelup_arrow.png'),'labelImage':new ig['Image']('media/graphics/game/ui/level-label.png'),'size':{
'x':0x20a,'y':0x232
},'zIndex':0x4e22,'name':'popup-booster','backButton':null,'coinsEarned':0x0,'master':null,'boost':null,'targetX':null,'targetY':null,'init':function(_0xe25853,_0x3c0a9e,_0x5a8850){
this['addAnim']('idle',0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();
this['overflowConverter']=new TextOverflowConverter();
this['parent'](_0xe25853,_0x3c0a9e,_0x5a8850);
if(!ig['global']['wm']){
if(null==_0x5a8850['master'])throw'Error:\x20Pause\x20menu\x20must\x20have\x20master';
this['master']=_0x5a8850['master'];
this['initAnim']();
this['backButton']=ig['game']['spawnEntity'](EntityButtonSettingsBack,this['pos']['x']+0xd4,this['pos']['y']+0x1c6);
this['backButton']['target']['push'](this['name']);
ig['game']['sortEntitiesDeferred']();
ig['game']['addPopup']();
this['animateIn']();

}
},'kill':function(){
ig['game']['removePopup']();
this['backButton']['kill']();
this['parent']();

},'update':function(){
this['parent']();
this['backButton']&&(this['backButton']['pos']['y']=this['pos']['y']+0x1c6);

},'draw':function(){
ig['system']['context']['globalAlpha']=0.5;
ig['system']['context']['fillStyle']='#000000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['system']['context']['globalAlpha']=0x1;
this['parent']();
this['drawDecor']();
this['drawText']();

},'onBack':function(){
this['animateOut']();

},'drawDecor':function(){

},'drawText':function(){
var _0x3cdf86=this['pos']['y']+0x5c;
ig['system']['context']['fillStyle']='#ffd940';
ig['system']['context']['font']='48px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_STRINGS['Game']['EarnedBooster'],this['pos']['x']+0xfd,_0x3cdf86);
ig['system']['context']['fillStyle']='#326480';
ig['system']['context']['font']='28px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_STRINGS['Game']['YouHaveEarned'],this['pos']['x']+0xfd,_0x3cdf86+0x64);
ig['system']['context']['fillStyle']='#326480';
ig['system']['context']['font']='38px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_STRINGS['Game'][this['boost']['stringID']],this['pos']['x']+0xfd,_0x3cdf86+0xbe);
ig['system']['context']['fillStyle']='#326480';
ig['system']['context']['font']='20px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_STRINGS['Game'][this['boost']['stringID']+'Desc1'],this['pos']['x']+0xfd,_0x3cdf86+0x104);
ig['system']['context']['fillStyle']='#326480';
ig['system']['context']['font']='20px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
'BoosterBonus'==this['boost']['stringID']?ig['system']['context']['fillText'](Math['floor'](0.5*ig['game']['currentMoney'])+'\x20'+_STRINGS['Game'][this['boost']['stringID']+'Desc2'],this['pos']['x']+0xfd,_0x3cdf86+0x12c):ig['system']['context']['fillText'](_STRINGS['Game'][this['boost']['stringID']+'Desc2'],this['pos']['x']+0xfd,_0x3cdf86+0x12c);

},'initAnim':function(){
this['targetX']=this['pos']['x'];
this['targetY']=this['pos']['y'];
this['pos']['y']=-ig['system']['height'];

},'animateIn':function(){
this['tween']({
'pos':{
'y':this['targetY']
}
},0.3,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start']();

},'animateOut':function(){
this['tween']({
'pos':{
'y':-ig['system']['height']
}
},0.3,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
this['master']['onUnpause']();
this['master']['onHidePopup']();
this['kill']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.discover-plane-icon')['requires']('game.entities.buttons.button-action','game.entities.ui.shop-plane-icon-image','game.entities.ui.shop-plane-level-pip')['defines'](function(){
EntityDiscoverPlaneIcon=EntityBaseEntity['extend']({
'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(196,\x20255,\x200,\x200.7)','zIndex':0x4e24,'name':'icon','idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/game/ui/plane-icon-lrg.png'),'sheetX':0x2,'sheetY':0x1
},'size':{
'x':0x146,'y':0x146
},'master':null,'planeData':null,'planeIcon':null,'isValid':!0x0,'init':function(_0xc9f299,_0x4cbace,_0x5b240b){
this['parent'](_0xc9f299,_0x4cbace,_0x5b240b);
this['addAnim']('idle',0x0,[0x0],!0x0);
if(!ig['global']['wm']){
if(null==_0x5b240b['master'])throw'Error:\x20Icon\x20image\x20must\x20have\x20master';
this['master']=_0x5b240b['master'];
console['log']('settings',_0x5b240b);
this['loadPlaneData'](_0x5b240b['planeData']);
this['setScale'](0.9,0.9);
this['size']={
'x':0x146,'y':0x146
};

}
},'kill':function(){
this['parent']();
this['planeIcon']['kill']();

},'update':function(){
this['parent']();
this['planeIcon']&&(this['planeIcon']['pos']['x']=this['pos']['x'],this['planeIcon']['pos']['y']=this['pos']['y']);

},'draw':function(){
var _0x5e8454=ig['system']['context'];
_0x5e8454['save']();
_0x5e8454['rect'](0x50,0x0,0x17c,ig['system']['height']);
_0x5e8454['clip']();
this['parent']();
_0x5e8454['restore']();

},'loadPlaneData':function(_0x3fe2d7){
null==_0x3fe2d7?(console['log']('Found\x20empty\x20data'),this['planeData']=null,this['isEmpty']=!0x0):(this['planeData']=_0x3fe2d7,this['isEmpty']=!0x1);
this['initContent']();

},'initContent':function(){
null!=this['planeIcon']&&(this['planeIcon']['kill'](),null==this['planeIcon']);
null!=this['planeData']&&(this['planeIcon']=ig['game']['spawnEntity'](EntityShopPlaneIconImage,this['pos']['x'],this['pos']['y'],{
'master':this,'level':this['planeData']['level'],'show':!0x0,'blacken':!0x1
}),ig['game']['sortEntitiesDeferred']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.vfx.confetti')['requires']('impact.entity')['defines'](function(){
EntityConfetti=ig['Entity']['extend']({
'colorRoster':['#ffffff','#1dd9c3'],'rotation':0x1,'scale':{
'x':0x1,'y':0x1
},'speed':{
'x':0x1,'y':0x1,'a':0x0
},'rotation':0x0,'baseAngle':0x0,'maxAngle':1.57,'alpha':0x1,'lifeTime':0x1,'maxLifetime':0xf,'fadeDuration':0.2,'pivot':{
'x':-0x4,'y':-0x6
},'zIndex':0x258,'colorNumber':-0x1,'ignorePause':!0x0,'fillColor':'rgba(255,255,255,1)','init':function(_0xdc36c1,_0x5ed7e5,_0x4124c2){
this['parent'](_0xdc36c1,_0x5ed7e5,_0x4124c2);
this['scale']['x']=0x2;
this['scale']['y']=0x2;
_0xdc36c1=_0x4124c2['baseAngle']+Math['random']()*this['maxAngle']-0.5*this['maxAngle'];
this['speed']['x']=0x4*Math['sin'](_0xdc36c1);
this['speed']['y']=0x4*Math['cos'](_0xdc36c1);
this['speed']['a']=0x5*(0xa*Math['random']()-0x5)*(Math['PI']/0xb4);
this['lifeTime']=(Math['floor'](Math['random']()*this['maxLifetime'])+0x5)/0xa;
this['fillColor']=this['colorRoster'][Math['floor'](Math['random']()*this['colorRoster']['length'])];

},'kill':function(){
this['master']['unsubscribe'](this);
this['parent']();

},'update':function(){
this['parent']();
this['pos']['x']+=this['speed']['x'];
this['pos']['y']+=this['speed']['y'];
this['rotation']+=this['speed']['a'];
this['alpha']=0x1;
this['lifeTime']-=ig['system']['tick'];
this['lifeTime']<=this['fadeDuration']&&(this['alpha']=this['lifeTime']['map'](this['fadeDuration'],0x0,0x1,0x0));
(this['pos']['x']>ig['system']['width']+0x32||this['pos']['y']>ig['system']['height']+0x32||-0x32>this['pos']['x']||-0x32>this['pos']['y']||0x0>=this['lifeTime'])&&this['kill']();

},'updateOnOrientationChange':function(){

},'draw':function(_0x45c90b){
_0x45c90b&&(_0x45c90b=ig['system']['context'],_0x45c90b['save'](),_0x45c90b['translate'](this['pos']['x'],this['pos']['y']),_0x45c90b['rotate'](this['rotation']),_0x45c90b['scale'](this['scale']['x'],this['scale']['y']),_0x45c90b['translate'](-this['pos']['x'],-this['pos']['y']),_0x45c90b['globalAlpha']=this['alpha'],_0x45c90b['fillStyle']=this['fillColor'],_0x45c90b['fillRect'](this['pos']['x']+this['pivot']['x'],this['pos']['y']+this['pivot']['x'],0x4,0x8),_0x45c90b['restore'](),this['parent']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.popup-discover')['requires']('impact.entity','game.entities.base-entity','game.entities.buttons.button-settings-back','game.entities.ui.level-up-level-icon','game.entities.ui.discover-plane-icon','game.entities.vfx.confetti')['defines'](function(){
EntityPopupDiscover=EntityBaseEntity['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/popup-panel.png',0x20a,0x232),'size':{
'x':0x20a,'y':0x232
},'zIndex':0x4e22,'name':'popup-discover','backButton':null,'coinsEarned':0x0,'master':null,'targetX':null,'targetY':null,'level':0x0,'confetti':[],'confettiCount':0.1,'confettiInterval':0.1,'init':function(_0x107e1f,_0x33a8c3,_0xd1ecff){
this['addAnim']('idle',0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();
this['overflowConverter']=new TextOverflowConverter();
this['parent'](_0x107e1f,_0x33a8c3,_0xd1ecff);
if(!ig['global']['wm']){
if(null==_0xd1ecff['master'])throw'Error:\x20Pause\x20menu\x20must\x20have\x20master';
this['master']=_0xd1ecff['master'];
this['level']=_0xd1ecff['level'];
this['initAnim']();
this['planeIcon']=ig['game']['spawnEntity'](EntityDiscoverPlaneIcon,this['pos']['x']+0.5*this['size']['x']-0xa3,this['pos']['y']+0x163-0xa3,{
'master':this,'planeData':{
'level':this['level']
}
});
this['backButton']=ig['game']['spawnEntity'](EntityButtonSettingsBack,this['pos']['x']+0xd4,this['pos']['y']+0x1c6);
this['backButton']['target']['push'](this['name']);
ig['game']['sortEntitiesDeferred']();
ig['game']['addPopup']();
this['animateIn']();

}
},'kill':function(){
ig['game']['removePopup']();
this['planeIcon']['kill']();
this['backButton']['kill']();
this['parent']();

},'update':function(){
this['parent']();
this['planeIcon']&&(this['planeIcon']['pos']['y']=this['pos']['y']+0x163-0xd5);
this['backButton']&&(this['backButton']['pos']['y']=this['pos']['y']+0x1c6);
0x0<this['confettiCount']?this['confettiCount']-=ig['system']['tick']:(this['confettiCount']=this['confettiInterval'],this['confetti']['push'](ig['game']['spawnEntity'](EntityConfetti,0x0,0x0,{
'master':this,'baseAngle':0.785
})),this['confetti']['push'](ig['game']['spawnEntity'](EntityConfetti,ig['system']['width'],0x0,{
'master':this,'baseAngle':-0.785
})));

},'draw':function(){
ig['system']['context']['globalAlpha']=0.5;
ig['system']['context']['fillStyle']='#000000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['system']['context']['globalAlpha']=0x1;
for(var _0x2d0e6c=0x0;
_0x2d0e6c<this['confetti']['length'];
_0x2d0e6c++)this['confetti'][_0x2d0e6c]['draw'](!0x0);
this['parent']();
this['drawDecor']();
this['drawText']();

},'onBack':function(){
this['animateOut']();

},'drawDecor':function(){

},'drawText':function(){
var _0x492797=this['pos']['y']+0x5c;
ig['system']['context']['fillStyle']='#ffd940';
ig['system']['context']['font']='36px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_STRINGS['Game']['DiscoverHeader'],this['pos']['x']+0xfd,_0x492797);

},'unsubscribe':function(_0x5716b8){
_0x5716b8=this['confetti']['indexOf'](_0x5716b8);
-0x1!=_0x5716b8&&this['confetti']['splice'](_0x5716b8,0x1);

},'initAnim':function(){
this['targetX']=this['pos']['x'];
this['targetY']=this['pos']['y'];
this['pos']['y']=-ig['system']['height'];

},'animateIn':function(){
console['log']('HELLO\x20ANIMATE\x20IN');
this['tween']({
'pos':{
'y':this['targetY']
}
},0.3,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
console['log']('FINISHED',this['pos']);

}['bind'](this)
})['start']();

},'animateOut':function(){
console['log']('HELLO\x20ANIMATE\x20OUT');
this['tween']({
'pos':{
'y':-ig['system']['height']
}
},0.3,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
console['log']('FINISHED',this['pos']);
this['master']['onUnpause']();
this['master']['onHidePopup']();
this['kill']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.popup-unlock')['requires']('impact.entity','game.entities.base-entity','game.entities.buttons.button-settings-back','game.entities.ui.level-up-level-icon','game.entities.ui.discover-plane-icon')['defines'](function(){
EntityPopupUnlock=EntityBaseEntity['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/popup-panel-tall.png',0x20a,0x28e),'size':{
'x':0x20a,'y':0x28e
},'zIndex':0x4e22,'name':'popup-discover','backButton':null,'coinsEarned':0x0,'master':null,'targetX':null,'targetY':null,'level':0x0,'init':function(_0x1a70d0,_0x434e56,_0x3fda61){
this['addAnim']('idle',0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();
this['overflowConverter']=new TextOverflowConverter();
this['parent'](_0x1a70d0,_0x434e56,_0x3fda61);
if(!ig['global']['wm']){
if(null==_0x3fda61['master'])throw'Error:\x20Pause\x20menu\x20must\x20have\x20master';
this['master']=_0x3fda61['master'];
this['level']=_0x3fda61['level'];
this['initAnim']();
this['planeIcon']=ig['game']['spawnEntity'](EntityDiscoverPlaneIcon,this['pos']['x']+0.5*this['size']['x']-0xa3,this['pos']['y']+0x1c7-0x107,{
'master':this,'planeData':{
'level':this['level']
}
});
this['backButton']=ig['game']['spawnEntity'](EntityButtonSettingsBack,this['pos']['x']+0xd4,this['pos']['y']+0x1c6);
this['backButton']['target']['push'](this['name']);
ig['game']['sortEntitiesDeferred']();
ig['game']['addPopup']();
this['animateIn']();

}
},'kill':function(){
ig['game']['removePopup']();
this['planeIcon']['kill']();
this['backButton']['kill']();
this['parent']();

},'update':function(){
this['parent']();
this['planeIcon']&&(this['planeIcon']['pos']['y']=this['pos']['y']+0x1d1-0x107);
this['backButton']&&(this['backButton']['pos']['y']=this['pos']['y']+0x220);

},'draw':function(){
ig['system']['context']['globalAlpha']=0.5;
ig['system']['context']['fillStyle']='#000000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['system']['context']['globalAlpha']=0x1;
this['parent']();
this['drawDecor']();
this['drawText']();

},'onBack':function(){
this['animateOut']();

},'drawDecor':function(){

},'drawText':function(){
var _0x580506=this['pos']['y']+0x5c;
ig['system']['context']['fillStyle']='#ffd940';
ig['system']['context']['font']='40px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_STRINGS['Game']['UnlockHeader'],this['pos']['x']+0xfd,_0x580506);
ig['system']['context']['fillStyle']='#326480';
ig['system']['context']['font']='20px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_STRINGS['Game']['UnlockDesc1'],this['pos']['x']+0xfd+0xa,_0x580506+0x3c);
ig['system']['context']['fillStyle']='#326480';
ig['system']['context']['font']='20px\x20mainfont';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_STRINGS['Game']['UnlockDesc2-1']+this['level']+_STRINGS['Game']['UnlockDesc2-2'],this['pos']['x']+0xfd+0xa,_0x580506+0x5a);

},'initAnim':function(){
this['targetX']=this['pos']['x'];
this['targetY']=this['pos']['y'];
this['pos']['y']=-ig['system']['height'];

},'animateIn':function(){
this['tween']({
'pos':{
'y':this['targetY']
}
},0.3,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start']();

},'animateOut':function(){
this['tween']({
'pos':{
'y':-ig['system']['height']
}
},0.3,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
this['master']['onUnpause']();
this['kill']();
this['master']['onHidePopup']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.finger-tutorial')['requires']('game.entities.base-entity')['defines'](function(){
EntityFingerTutorial=EntityBaseEntity['extend']({
'idleSheetInfo':{
'sheetImage':new ig['Image']('media/graphics/game/ui/finger-tutorial.png'),'sheetX':0x1,'sheetY':0x1
},'size':{
'x':0x1,'y':0x1
},'drawSize':{
'x':0x44,'y':0x62
},'master':null,'zIndex':0x2715,'animAlpha':0x1,'type':-0x1,'state':0x0,'drawPos':{
'x':0x0,'y':0x0
},'init':function(_0x468ec9,_0x1aabd0,_0x27af35){
this['parent'](_0x468ec9,_0x1aabd0,_0x27af35);
this['addAnim']('idle',0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle']['rewind']();
this['showTutorial'](this['type']);
this['size']['x']=0x1;
this['size']['y']=0x1;

},'update':function(){
-0x1!=this['type']&&this['parent']();

},'draw':function(){
-0x1!=this['type']&&(ig['system']['context']['globalAlpha']=this['animAlpha'],this['parent'](),ig['system']['context']['globalAlpha']=0x1);

},'drawText':function(){
ig['game']['toolbox']['setTextFormat']({
'font':'36px\x20mainfont','fillStyle':'#ff4040','strokeStyle':'#ffffff','textBaseline':'top','textAlign':'left','lineWidth':0x4
});
ig['game']['toolbox']['drawStrokedText'](_STRINGS['Game']['Tutorial-'+(this['type']+0x1)+'-1'],this['pos']['x']+1.2*this['drawSize']['x'],this['pos']['y']+0.3*this['drawSize']['y']);
ig['game']['toolbox']['drawStrokedText'](_STRINGS['Game']['Tutorial-'+(this['type']+0x1)+'-2'],this['pos']['x']+1.2*this['drawSize']['x'],this['pos']['y']+0.3*this['drawSize']['y']+0x24);

},'showTutorial':function(_0x1dbbd0){
console['log']('Showing\x20tutorial',0x0);
_0x1dbbd0==ig['game']['tutorialDragIndex']&&this['animateToRamp']();
_0x1dbbd0==ig['game']['tutorialGiftBoxIndex']&&this['blinkOnGift1']();
_0x1dbbd0==ig['game']['tutorialSecondGiftBoxIndex']&&this['blinkOnGift2']();
_0x1dbbd0==ig['game']['tutorialMergeIndex']&&this['animateToMerge2and3']();

},'animateToRamp':function(){
this['pos']['x']=0.5*ig['system']['width']-0x7d;
this['pos']['y']=0.45*ig['system']['height'];
this['animAlpha']=0x1;
this['tween']({
'pos':{
'x':0x28,'y':0.5*ig['system']['height']
}
},0x1,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut'],'onComplete':function(){
this['tween']({
'animAlpha':0x0
},0.33,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut'],'onComplete':function(){
this['animateToRamp']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

},'blinkOnBuy':function(){
this['pos']['x']=0.5*ig['system']['width']-0x32;
this['pos']['y']=0.8*ig['system']['height'];
this['animAlpha']=0x1;
this['tween']({
'pos':{
'y':0.8*ig['system']['height']-0xa
}
},0.1,{
'onComplete':function(){
this['tween']({
'animAlpha':0x0
},0.33,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut'],'delay':0.33,'onComplete':function(){
this['blinkOnBuy']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

},'blinkOnPlane':function(){
this['pos']['x']=0.5*ig['system']['width']-0x7d;
this['pos']['y']=0.45*ig['system']['height'];
this['animAlpha']=0x1;
this['tween']({
'pos':{
'y':0.45*ig['system']['height']-0xa
}
},0.1,{
'onComplete':function(){
this['tween']({
'animAlpha':0x0
},0.33,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut'],'delay':0.33,'onComplete':function(){
this['blinkOnPlane']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

},'animateToMerge':function(){
this['pos']['x']=0.5*ig['system']['width']-0x7d;
this['pos']['y']=0.45*ig['system']['height'];
this['animAlpha']=0x1;
this['tween']({
'pos':{
'x':0.5*ig['system']['width'],'y':0.45*ig['system']['height']
}
},0x1,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut'],'onComplete':function(){
this['tween']({
'animAlpha':0x0
},0.33,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut'],'onComplete':function(){
this['animateToMerge']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

},'blinkOnGift1':function(){
this['pos']['x']=0.5*ig['system']['width'];
this['pos']['y']=0.45*ig['system']['height'];
this['animAlpha']=0x1;
this['tween']({
'pos':{
'y':0.45*ig['system']['height']-0xa
}
},0.1,{
'onComplete':function(){
this['tween']({
'animAlpha':0x0
},0.33,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut'],'delay':0.33,'onComplete':function(){
this['blinkOnGift1']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

},'blinkOnGift2':function(){
this['pos']['x']=0.5*ig['system']['width']+0x73;
this['pos']['y']=0.45*ig['system']['height'];
this['animAlpha']=0x1;
this['tween']({
'pos':{
'y':0.45*ig['system']['height']-0xa
}
},0.1,{
'onComplete':function(){
this['tween']({
'animAlpha':0x0
},0.33,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut'],'delay':0.33,'onComplete':function(){
this['blinkOnGift2']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

},'animateToMerge2and3':function(){
this['pos']['x']=0.5*ig['system']['width'];
this['pos']['y']=0.45*ig['system']['height'];
this['animAlpha']=0x1;
this['tween']({
'pos':{
'x':0.5*ig['system']['width']+0x69,'y':0.45*ig['system']['height']
}
},0x1,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut'],'onComplete':function(){
this['tween']({
'animAlpha':0x0
},0.33,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut'],'onComplete':function(){
this['animateToMerge2and3']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.data.rewards-reference')['requires']('impact.impact')['defines'](function(){
RewardsReference=ig['Class']['extend']({
'_wmIgnore':!0x0,'coinRewardsOnLevel':[{
'reward':0x0
},{
'reward':0x0
},{
'reward':0x7530
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
},{
'reward':0xea60
}],'getRewardFromLevel':function(_0x2fd17c){
return this['coinRewardsOnLevel'][_0x2fd17c]['reward'];

},'staticInstantiate':function(){
return null==RewardsReference['instance']?null:RewardsReference['instance'];

},'init':function(){
RewardsReference['instance']=this;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.vfx.vfx-vignette')['requires']('game.entities.base-entity')['defines'](function(){
EntityVfxVignette=EntityBaseEntity['extend']({
'master':null,'zIndex':0x27da,'targetWidth':null,'targetHeight':null,'colorR':null,'colorG':null,'colorB':null,'alpha':0.5,'alphaAnimDirection':-0x1,'init':function(_0x3bb95e,_0x11ab18,_0x1d2b85){
this['parent'](_0x3bb95e,_0x11ab18,_0x1d2b85);
if(null==_0x1d2b85['master'])throw'Error:\x20VignetteFX\x20must\x20have\x20master';
this['master']=_0x1d2b85['master'];
this['targetWidth']=_0x1d2b85['width'];
this['targetHeight']=_0x1d2b85['height'];
this['colorR']=_0x1d2b85['colorR'];
this['colorG']=_0x1d2b85['colorG'];
this['colorB']=_0x1d2b85['colorB'];

},'draw':function(){
this['parent']();
var _0x21ef50=ig['system']['context'],_0x26bd9f=this['targetWidth'],_0x313cbf=this['targetHeight'];
_0x21ef50['rect'](0x0,0x0,_0x26bd9f,_0x313cbf);
var _0xbcee19=_0x21ef50['createRadialGradient'](_0x26bd9f/0x2,_0x313cbf/0x2,0.4*_0x26bd9f,_0x26bd9f/0x2,_0x313cbf/0x2,0.5*_0x26bd9f);
_0xbcee19['addColorStop'](0x0,'rgba('+this['colorR']+','+this['colorG']+','+this['colorB']+',0)');
_0xbcee19['addColorStop'](0x1,'rgba('+this['colorR']+','+this['colorG']+','+this['colorB']+','+this['alpha']+')');
_0x21ef50['fillStyle']=_0xbcee19;
_0x21ef50['save']();
_0x21ef50['setTransform'](0x1,0x0,0x0,0x3,0x0,0x1*-_0x313cbf);
_0x21ef50['fillRect'](0x0,0x0,_0x26bd9f,_0x313cbf);
_0x21ef50['restore']();
this['alpha']+=this['alphaAnimDirection']*ig['system']['tick'];
0.5<this['alpha']?(this['alpha']=0.5,this['alphaAnimDirection']=-0x1):0x0>this['alpha']&&(this['alpha']=0x0,this['alphaAnimDirection']=0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.game-controller')['requires']('game.entities.base-entity','game.entities.pointer','game.entities.controllers.base-controller','game.entities.ui.settings-menu','game.data.position-reference','game.entities.objects.base-plane','game.entities.buttons.button-settings','game.entities.buttons.button-social','game.entities.buttons.button-quickbuy','game.entities.buttons.button-shop','game.entities.buttons.button-pause','game.entities.buttons.button-trash','game.entities.ui.coin-display','game.entities.ui.earning-display','game.entities.ui.plane-icon','game.entities.ui.starting-line','game.entities.ui.coin-fx','game.entities.ui.fullscreen-coin-fx','game.data.stats-reference','game.entities.ui.shop-menu','game.entities.ui.player-level-bar','game.entities.ui.career-menu','game.entities.ui.popup-offline-earnings','game.entities.ui.popup-level-up','game.entities.ui.popup-booster','game.entities.ui.popup-discover','game.entities.ui.popup-unlock','game.entities.ui.finger-tutorial','game.data.rewards-reference','game.entities.vfx.vfx-vignette')['defines'](function(){
EntityGameController=EntityBaseController['extend']({
'name':'game-controller','coinDisplay':null,'earningDisplay':null,'startingLine':null,'socialButton':null,'quickbuyButton':null,'shopButton':null,'shopMenu':null,'settingsButton':null,'parkingLot':[],'activePlanes':[],'initiallyActivePlanes':[],'statRef':null,'rewardRef':null,'pauseButton':null,'maximizeButton':null,'playerLevel':null,'trashButton':null,'fingerTutorial':null,'vignetteFX':null,'speedFX':null,'giveGiftWhilePaused':!0x1,'giftCount':0x14,'giftDelay':0x14,'isPaused':!0x1,'shouldUpdateParkingLot':!0x1,'queuedPopups':[],'isShowingPopup':!0x1,'init':function(_0x507a36,_0x39d69b,_0x34d276){
this['parent'](_0x507a36,_0x39d69b,_0x34d276);
!ig['global']['wm']&&ig['game']['isFirstPlay']&&(ig['game']['isFirstPlay']=!0x1);

},'ready':function(){
this['parent']();
new PositionReference()['initPositionData']();
this['statRef']=new StatsReference();
this['rewardRef']=new RewardsReference();
console['log'](this['statRef']);
console['log'](this['rewardRef']);
this['initInput']();
this['initCenterPanel']();
this['initTopUI']();
this['initBottomUI']();
this['initTrack']();
this['startingLine']=ig['game']['spawnEntity'](EntityStartingLine,0x14,0x2aa,{
'master':this
});
ig['game']['checkIfTutorialCompleted'](ig['game']['tutorialDragIndex'])||this['showTutorial'](ig['game']['tutorialDragIndex']);

},'draw':function(){
this['parent']();

},'update':function(){
this['parent']();
if(ig['game']['checkIfTutorialCompleted'](ig['game']['tutorialSecondGiftBoxIndex'])&&(this['updateGiveGift'](),!this['isPaused'])){
var _0x353e73=ig['game']['updateBoostStatus'](ig['game']['boosters']['speed']),_0x4ed749=ig['game']['updateBoostStatus'](ig['game']['boosters']['earnings']),_0x442b45=ig['game']['updateBoostStatus'](ig['game']['boosters']['bonus']),_0x3835c6=ig['game']['updateBoostStatus'](ig['game']['boosters']['timeskip']);
_0x4ed749&&(console['log']('DISABLE\x20EARNINGS'),this['updateAllPlaneEarnings'](),this['recalculateCoinPersec'](),this['hideEarningsVignette']());
_0x353e73&&(console['log']('DISABLE\x20SPEED'),this['updateAllPlaneEarnings'](),this['recalculateCoinPersec'](),this['hideSpeedVignette']());
_0x442b45&&(console['log']('DISABLE\x20COIN'),this['hideCoinsVignette']());
_0x3835c6&&(console['log']('DISABLE\x20TIME'),this['hideCoinsVignette']());

}
},'updateGiveGift':function(){
if((this['giveGiftWhilePaused']||!this['isPaused'])&&ig['game']['checkIfTutorialCompleted'](ig['game']['tutorialSecondGiftBoxIndex']))0x0<this['giftCount']?this['giftCount']-=ig['system']['tick']:(this['giftCount']=this['giftDelay']-this['giftDelay']*ig['game']['getGiftDelayEffectFromUpgrade'](),this['createGift']());

},'spawnPlane':function(_0x47f4d9,_0x6f39e9){
if(null==_0x47f4d9)console['log']('deleted\x20plane\x20data');
else{
null==_0x6f39e9&&(_0x6f39e9=0x0);
ig['game']['checkIfTutorialCompleted'](ig['game']['tutorialDragIndex'])||(this['hideTutorial'](ig['game']['tutorialDragIndex']),ig['game']['setTutorialCompleted'](ig['game']['tutorialDragIndex']));
var _0x4426c9=ig['game']['spawnEntity'](EntityBasePlane,0x10,0x24c,{
'master':this,'planeData':_0x47f4d9,'startDelay':_0x6f39e9
});
ig['game']['sortEntitiesDeferred']();
this['activePlanes']['push'](_0x4426c9);
this['recalculateCoinPersec']();
this['saveParkingLot']();
ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['deployPlane']);
return _0x4426c9;

}
},'parkPlane':function(_0x7a457e){
_0x7a457e=this['activePlanes']['indexOf'](_0x7a457e);
-0x1==_0x7a457e?console['log']('ERROR:\x20Removing\x20untracked\x20plane'):(this['activePlanes']['splice'](_0x7a457e,0x1),this['recalculateCoinPersec'](),this['saveParkingLot']());

},'showSettings':function(){
!ig['global']['wm']&&!this['isPaused']&&(this['settingsButton']['deactivate'](),this['shopButton']['deactivate'](),this['pauseButton']['deactivate'](),this['socialButton']['deactivate'](),this['quickbuyButton']['deactivate'](),this['isPaused']=!0x0,ig['game']['spawnEntity'](EntitySettingsMenu,0x8,0xa8,{
'master':this
}),ig['game']['sortEntitiesDeferred']());

},'showShop':function(){
!ig['global']['wm']&&!this['isPaused']&&(this['settingsButton']['deactivate'](),this['shopButton']['deactivate'](),this['pauseButton']['deactivate'](),this['socialButton']['deactivate'](),this['quickbuyButton']['deactivate'](),this['isPaused']=!0x0,this['shopMenu']=ig['game']['spawnEntity'](EntityShopMenu,0x8,0x6c,{
'master':this
}),ig['game']['sortEntitiesDeferred']());

},'showCareer':function(){
!ig['global']['wm']&&!this['isPaused']&&(this['settingsButton']['deactivate'](),this['shopButton']['deactivate'](),this['pauseButton']['deactivate'](),this['socialButton']['deactivate'](),this['quickbuyButton']['deactivate'](),this['isPaused']=!0x0,ig['game']['spawnEntity'](EntityCareerMenu,0x8,0x6c,{
'master':this
}),ig['game']['sortEntitiesDeferred']());

},'saveParkingLot':function(){
for(var _0x4d7471=[],_0x162057=0x0;
_0x162057<this['parkingLot']['length'];
_0x162057++)null==this['parkingLot'][_0x162057]['planeData']?_0x4d7471['push'](null):_0x4d7471['push']({
'level':this['parkingLot'][_0x162057]['planeData']['level'],'isGift':this['parkingLot'][_0x162057]['isGift']
});
ig['game']['save']('parkingLot',_0x4d7471);

},'saveActivePlanes':function(){
for(var _0x5ce834=[],_0x117aa4=0x0;
_0x117aa4<this['parkingLot']['length'];
_0x117aa4++)null!=this['parkingLot'][_0x117aa4]['connectedPlane']&&_0x5ce834['push'](_0x117aa4);
ig['game']['save']('activePlanes',_0x5ce834);

},'awardOfflineEarnings':function(){
var _0x1369e3=new Date()['getTime']();
null==ig['game']['lastLoginDate']?(ig['game']['updateLastLoginDate'](),this['animateInParking']()):null==ig['game']['lastLoginDate']?(console['log']('Error:\x20Attempting\x20to\x20award\x20offline\x20earnings,\x20but\x20no\x20logs!'),this['animateInParking']()):(this['recalculateCoinPersec'](),_0x1369e3=ig['game']['earningPersec']*ig['game']['offlineEarningsMultiplier']*((_0x1369e3-ig['game']['lastLoginDate'])/0x3e8),ig['game']['giveCoin'](Math['floor'](_0x1369e3)),0x0!=_0x1369e3&&this['queuePopup'](EntityPopupOfflineEarnings,0x8,0xa8,{
'master':this,'coinsEarned':Math['floor'](_0x1369e3)
}));

},'showLevelUpPopup':function(){
console['log'](this['rewardRef']);
this['queuePopup'](EntityPopupLevelUp,0x8,0xa8,{
'master':this,'coinsEarned':Math['floor'](this['rewardRef']['getRewardFromLevel'](ig['game']['playerLevel']))
});
ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['unlock']);

},'showBoosterPopup':function(_0x3f3c49){
this['queuePopup'](EntityPopupBooster,0x8,0xa8,{
'master':this,'boost':_0x3f3c49
});
ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['powerup']);

},'showDiscoverPopup':function(_0x5bd55c){
this['queuePopup'](EntityPopupDiscover,0x8,0xa8,{
'master':this,'level':_0x5bd55c
});
ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['unlock']);

},'showUnlockPopup':function(_0x4f8d4a){
ig['game']['planesUnlocked'][_0x4f8d4a]||(ig['game']['saveUnlocked'](_0x4f8d4a),this['queuePopup'](EntityPopupUnlock,0x8,0xa8,{
'master':this,'level':_0x4f8d4a
}),ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['unlock']));

},'queuePopup':function(_0x3fb8d4,_0x2a66a9,_0x34f0a6,_0x36ce8e){
this['queuedPopups']['push']({
'className':_0x3fb8d4,'x':_0x2a66a9,'y':_0x34f0a6,'settings':_0x36ce8e
});
this['isShowingPopup']||(this['isShowingPopup']=!0x0,this['showPopup']());

},'showPopup':function(){
if(!(0x0>=this['queuedPopups']['length'])){
var _0x4c353f=this['queuedPopups']['pop']();
ig['game']['spawnEntity'](_0x4c353f['className'],_0x4c353f['x'],_0x4c353f['y'],_0x4c353f['settings']);
ig['game']['sortEntitiesDeferred']();
this['isShowingPopup']=!0x0;

}
},'createGift':function(){
var _0x4b3d93=this['getEmptyParking']();
null==_0x4b3d93?console['log']('Error:\x20Cannot\x20create\x20gift,\x20no\x20more\x20parking\x20slots\x20left'):(_0x4b3d93['parkHere']({
'level':0x1a,'isGift':!0x0
},!0x0),this['saveParkingLot']());

},'showTutorial':function(_0x4f2771){
this['fingerTutorial']=ig['game']['spawnEntity'](EntityFingerTutorial,0x8,0xa8,{
'master':this,'type':_0x4f2771
});

},'hideTutorial':function(_0x54c436){
null!=this['fingerTutorial']&&this['fingerTutorial']['type']==_0x54c436&&(this['fingerTutorial']['kill'](),this['fingerTutorial']=null);

},'showShopTutorial':function(_0x1db261){
this['shopFingerTutorial']=ig['game']['spawnEntity'](EntityShopFingerTutorial,0x8,0xa8,{
'master':this,'type':_0x1db261
});

},'hideShopTutorial':function(_0x3dab49){
null!=this['shopFingerTutorial']&&this['shopFingerTutorial']['type']==_0x3dab49&&(this['shopFingerTutorial']['kill'](),this['shopFingerTutorial']=null);

},'onSettings':function(){
this['showSettings']();

},'onShop':function(){
this['showShop']();

},'onPause':function(){
this['showCareer']();

},'onUnpause':function(){
this['settingsButton']['activate']();
this['shopButton']['activate']();
this['pauseButton']['activate']();
this['socialButton']['activate']();
this['quickbuyButton']['activate']();
this['isPaused']=!0x1;

},'onGiveCoin':function(_0x5c34b7){
ig['game']['giveCoin'](_0x5c34b7);
this['showCoinFX'](_0x5c34b7,!0x0,!0x0);

},'onStartDrag':function(_0x179405){
this['registerDragSource'](_0x179405);

},'onEndDrag':function(_0x4e6d44){
this['findDragDestination'](_0x4e6d44);

},'onQuickBuy':function(){
var _0x330bde=this['getEmptyParking']();
if(null==_0x330bde)console['log']('Error:\x20No\x20more\x20parking\x20slots\x20left');
else if(ig['game']['makePurchase'](this['getCurrentQuickBuyPrice']())){
this['showCoinFX'](this['getCurrentQuickBuyPrice'](),!0x1,!0x1);
var _0x17d081=this['getQuickBuyLevel']();
_0x330bde['parkHere']({
'level':_0x17d081
},!0x0);
null!=this['shopMenu']&&this['shopMenu']['refreshCurrentPrice']();
ig['game']['adjustPlaneCostMultiplierForCurrentLevel']();
this['refreshCurrentQuickBuyPrice']();
this['saveParkingLot']();
_0x330bde=ig['game']['updateCreationHistory'](_0x17d081);
0x1==_0x330bde?this['showDiscoverPopup'](_0x17d081):0x2==_0x330bde&&this['showUnlockPopup'](_0x17d081);

}else console['log']('Error:\x20Not\x20enough\x20money',ig['game']['currentMoney'],this['getCurrentQuickBuyPrice']());

},'onOpenGift':function(_0x504fd8){
ig['game']['checkIfTutorialCompleted'](ig['game']['tutorialGiftBoxIndex'])?ig['game']['checkIfTutorialCompleted'](ig['game']['tutorialSecondGiftBoxIndex'])||(ig['game']['setTutorialCompleted'](ig['game']['tutorialSecondGiftBoxIndex']),this['hideTutorial'](ig['game']['tutorialSecondGiftBoxIndex']),this['showTutorial'](ig['game']['tutorialMergeIndex'])):(ig['game']['setTutorialCompleted'](ig['game']['tutorialGiftBoxIndex']),this['hideTutorial'](ig['game']['tutorialGiftBoxIndex']),this['showTutorial'](ig['game']['tutorialSecondGiftBoxIndex']));
var _0x32e9a2=this['getGiftLevel']();
_0x504fd8['parkHere']({
'level':_0x32e9a2
},!0x0);
_0x504fd8['showConfetti']();
this['saveParkingLot']();
ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['gift']);
_0x504fd8=ig['game']['updateCreationHistory'](_0x32e9a2);
0x1==_0x504fd8?this['showDiscoverPopup'](_0x32e9a2):0x2==_0x504fd8&&this['showUnlockPopup'](_0x32e9a2);

},'onBuy':function(_0x311f04){
var _0x55aa3d=this['getEmptyParking']();
if(null==_0x55aa3d)console['log']('Error:\x20No\x20more\x20parking\x20slots\x20left');
else{
var _0x40b56d=ig['game']['getPlanePriceMultiplier'](),_0x40b56d=this['statRef']['getStatFromLevel'](_0x311f04)['price']*_0x40b56d;
ig['game']['makePurchase'](_0x40b56d)?(this['showCoinFX'](_0x40b56d,!0x1,!0x1),_0x55aa3d['parkHere']({
'level':_0x311f04
},!0x0),null!=this['shopMenu']&&this['shopMenu']['refreshCurrentPrice'](),ig['game']['adjustPlaneCostMultiplierForCurrentLevel'](),this['refreshCurrentQuickBuyPrice'](),this['saveParkingLot'](),_0x55aa3d=ig['game']['updateCreationHistory'](_0x311f04),0x1==_0x55aa3d?this['showDiscoverPopup'](_0x311f04):0x2==_0x55aa3d&&this['showUnlockPopup'](_0x311f04)):console['log']('Error:\x20Not\x20enough\x20money');

}
},'onBuyUpgrade':function(_0x187b5f,_0x5bbd77){
var _0xd757fa=ig['game']['getUpgradeCost'](_0x187b5f);
if(ig['game']['makePurchase'](_0xd757fa))switch(this['showCoinFX'](_0xd757fa,!0x1,!0x1),_0xd757fa=ig['game']['purchaseUpgrade'](_0x187b5f),_0x5bbd77['updateInfo'](),_0xd757fa){
case'Discount':null!=this['shopMenu']&&this['shopMenu']['refreshCurrentPrice']();
this['refreshCurrentQuickBuyPrice']();
break;
case'Speed':this['updateAllPlaneEarnings']();
this['recalculateCoinPersec']();
break;
case'Earnings':return this['updateAllPlaneEarnings'](),this['recalculateCoinPersec'](),'Earnings';
case'Booster':break;
case'Delivery':break;
case'OfflineEarnings':break;
case'Parking':this['shouldUpdateParkingLot']=!0x0;
break;
case'Fairway':this['updateFairway']();
break;
default:console['log']('Default\x20-',_0xd757fa);

}else console['log']('Error:\x20Not\x20enough\x20money');

},'onMerge':function(_0x43e144){
ig['game']['checkIfTutorialCompleted'](ig['game']['tutorialMergeIndex'])||(this['hideTutorial'](ig['game']['tutorialMergeIndex']),ig['game']['setTutorialCompleted'](ig['game']['tutorialMergeIndex']));
var _0x394e3c=ig['game']['giveXP'](0x1),_0x9cb1f=ig['game']['updateCreationHistory'](_0x43e144);
0x1==_0x9cb1f?this['showDiscoverPopup'](_0x43e144):0x2==_0x9cb1f&&this['showUnlockPopup'](_0x43e144);
_0x394e3c&&(ig['game']['giveCoin'](this['rewardRef']['getRewardFromLevel'](ig['game']['playerLevel'])),this['showLevelUpPopup']());
ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['merge']);
_0x43e144=ig['game']['updateBoosterCounter']();
null!=_0x43e144&&(this['showBoosterPopup'](_0x43e144),_0x43e144==ig['game']['boosters']['earnings']||_0x43e144==ig['game']['boosters']['speed']?(this['updateAllPlaneEarnings'](),this['recalculateCoinPersec'](),this['showBoosterFX'](_0x43e144)):this['giveBoosterCoins'](_0x43e144));

},'onHidePopup':function(){
this['showPopup']();
0x0>=this['queuedPopups']['length']&&(this['isShowingPopup']=!0x1);

},'onFinishLapTutorial':function(){
ig['game']['checkIfTutorialCompleted'](ig['game']['tutorialFlyWaitIndex'])||(ig['game']['setTutorialCompleted'](ig['game']['tutorialFlyWaitIndex']),this['createGift'](),this['createGift'](),this['showTutorial'](ig['game']['tutorialGiftBoxIndex']));

},'onFinishOfflineEarnings':function(){
this['onUnpause']();
this['animateInParking']();

},'onFinishShop':function(){
this['onUnpause']();
this['shouldUpdateParkingLot']&&(this['shouldUpdateParkingLot']=!0x1,this['updateParkingLot']());

},'initInput':function(){
this['getPointer']();

},'getPointer':function(){
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
null==this['pointer']&&(console['log']('Warning:\x20No\x20pointer;
\x20creting...'),this['pointer']=ig['game']['spawnEntity'](EntityPointer,0x0,0x0));

},'initCenterPanel':function(){
this['coinDisplay']=ig['game']['spawnEntity'](EntityCoinDisplay,0x80,0xac,{
'master':this
});
this['earningDisplay']=ig['game']['spawnEntity'](EntityEarningDisplay,0xb8,0xf0,{
'master':this
});
this['createParkingLot']();
this['socialButton']=ig['game']['spawnEntity'](EntityButtonSocial,0x70,0x6a8,{
'master':this
});
this['socialButton']['target'][0x0]='game-controller';
this['quickbuyButton']=ig['game']['spawnEntity'](EntityButtonQuickbuy,0xa1,0x2c0,{
'master':this
});
this['quickbuyButton']['target'][0x0]='game-controller';
this['shopButton']=ig['game']['spawnEntity'](EntityButtonShop,0x129,0x2c0,{
'master':this
});
this['shopButton']['target'][0x0]='game-controller';
this['refreshCurrentQuickBuyPrice']();

},'createParkingLot':function(){
this['parkingLot']=[];
for(var _0x4b9b4e=ig['game']['parkingLotData'],_0x4bddc9=null,_0x553d31=0x0;
0xc>_0x553d31;
_0x553d31++)_0x4bddc9=ig['game']['spawnEntity'](EntityPlaneIcon,0x74+0x6a*(_0x553d31%0x3),0x116+0x6a*Math['floor'](_0x553d31/0x3),{
'master':this,'planeData':_0x4b9b4e[_0x553d31],'parkingLotIndex':_0x553d31
}),_0x553d31<ig['game']['getNumParking']()?_0x4bddc9['unlock']():_0x4bddc9['lock'](),_0x4bddc9['updatePosition'](),this['parkingLot']['push'](_0x4bddc9);

},'updateParkingLot':function(){
console['log']('Updating\x20parking');
if(null!=this['parkingLot'])for(var _0x4068e7=null,_0x43abeb=0x0;
_0x43abeb<this['parkingLot']['length'];
_0x43abeb++)_0x4068e7=this['parkingLot'][_0x43abeb],_0x4068e7['updatePosition'](!0x0);

},'updateFairway':function(){
this['startingLine']['updateFairwayCount']();

},'initTopUI':function(){
this['pauseButton']=ig['game']['spawnEntity'](EntityButtonPause,ig['system']['width']-0x40-0x14,0x14,{
'master':this
});
this['pauseButton']['target'][0x0]='game-controller';
this['maximizeButton']=ig['game']['spawnEntity'](ig['FullscreenButton'],0x14,0x14,{
'enterImage':new ig['Image']('media/graphics/game/ui/button_max.png'),'exitImage':new ig['Image']('media/graphics/game/ui/button_min.png')
});
this['playerLevel']=ig['game']['spawnEntity'](EntityPlayerLevelBar,0.5*ig['system']['width']-128.5,0x14,{
'master':this
});

},'initBottomUI':function(){
this['settingsButton']=ig['game']['spawnEntity'](EntityButtonSettings,0x10,0x350,{
'master':this
});
this['settingsButton']['target'][0x0]='game-controller';
this['trashButton']=ig['game']['spawnEntity'](EntityButtonTrash,0.5*ig['system']['width']-43.5,ig['system']['height']-0x68-0x28,{
'master':this
});

},'initTrack':function(){
this['activePlanes']=[];
this['initiallyActivePlanes']=ig['game']['activePlaneData'];
console['log']('GET\x20INITIALLY\x20ACTIVE\x20PLANES',this['initiallyActivePlanes']);
for(var _0x2fcd9f=0x0,_0x60974c=null,_0x248579=0x0;
_0x248579<this['initiallyActivePlanes']['length'];
_0x248579++)_0x60974c=this['spawnPlane'](this['parkingLot'][this['initiallyActivePlanes'][_0x248579]]['planeData'],_0x2fcd9f,this['initiallyActivePlanes'][_0x248579]),this['parkingLot'][this['initiallyActivePlanes'][_0x248579]]['setAsDeployed'](_0x60974c),_0x2fcd9f+=0x1;
this['awardOfflineEarnings']();

},'recalculateCoinPersec':function(){
for(var _0x536da4=0x0,_0x14b652=0x0;
_0x14b652<this['activePlanes']['length'];
_0x14b652++)_0x536da4+=this['activePlanes'][_0x14b652]['getCoinsPersec']();
return ig['game']['earningPersec']=_0x536da4;

},'registerDragSource':function(_0x2a3364){
this['dragSource']=_0x2a3364;

},'findDragDestination':function(){
if(null!=this['dragSource']){
for(var _0x4e4ea8=0x0;
_0x4e4ea8<this['parkingLot']['length']&&!this['parkingLot'][_0x4e4ea8]['checkForClickPosition']();
_0x4e4ea8++);
this['trashButton']['checkForClickPosition']();

}this['clearDragPair']();

},'registerDragDestination':function(_0x295cae){
null!=this['dragSource']&&(this['dragDestination']=_0x295cae,this['dragDestination']['mergeWith'](this['dragSource'])&&(this['dragSource']['empty'](),_0x295cae=ig['game']['updateMaxLevel'](this['dragDestination']['planeData']['level']),null!=this['shopMenu']&&this['shopMenu']['refreshCurrentPrice'](),_0x295cae&&ig['game']['resetPlaneCostMultiplierForCurrentLevel'](),this['refreshCurrentQuickBuyPrice'](),this['saveParkingLot']()),this['clearDragPair']());

},'registerDragToTrash':function(){
null!=this['dragSource']&&ig['game']['checkIfTutorialCompleted'](ig['game']['tutorialMergeIndex'])&&(this['dragSource']['empty'](),this['clearDragPair'](),this['saveParkingLot'](),ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['trash']));

},'clearDragPair':function(){
this['dragDestination']=this['dragSource']=null;

},'refreshCurrentQuickBuyPrice':function(){
this['quickbuyButton']['setPriceForBuy'](this['getCurrentQuickBuyPrice']());

},'getCurrentQuickBuyPrice':function(){
var _0x30351f=ig['game']['getMaxLevelToBuy'](),_0x2beb0e=ig['game']['getPlanePriceMultiplier']();
return this['statRef']['stats'][_0x30351f-0x1]['price']*_0x2beb0e;

},'getQuickBuyLevel':function(){
return ig['game']['getMaxLevelToBuy']();

},'getGiftLevel':function(){
return Math['ceil'](0.2*ig['game']['highestLevelAttained']+0.3*Math['random']()*ig['game']['highestLevelAttained']);

},'getPrizeLevel':function(){
var _0x1d5bab=ig['game']['highestLevelAttained'];
return 0x4>=_0x1d5bab?Math['ceil'](_0x1d5bab/0x3):Math['ceil'](_0x1d5bab/0x3)+Math['floor'](0x3*Math['random']());

},'getEmptyParking':function(){
for(var _0x82664c=0x0;
_0x82664c<ig['game']['getNumParking']();
_0x82664c++)if(this['parkingLot'][_0x82664c]['isEmpty'])return this['parkingLot'][_0x82664c];
return null;

},'updateAllPlaneEarnings':function(){
for(var _0x4dd4cc=0x0;
_0x4dd4cc<this['activePlanes']['length'];
_0x4dd4cc++)console['log'](this['activePlanes'][_0x4dd4cc]),this['activePlanes'][_0x4dd4cc]['updateLapValue']();

},'animateInParking':function(){
for(var _0xb4ae8b=0x0;
_0xb4ae8b<ig['game']['getNumParking']();
_0xb4ae8b++)this['parkingLot'][_0xb4ae8b]['animateIn']();

},'showCoinFX':function(_0x1c07d4,_0x4d1ce8,_0x51759f){
_0x51759f?ig['game']['spawnEntity'](EntityCoinFX,0x1c4,0x188,{
'text':_0x1c07d4,'isEarned':_0x4d1ce8,'coinDisplayRef':this['coinDisplay']
}):ig['game']['spawnEntity'](EntityCoinFX,0x80+0.5*this['coinDisplay']['size']['x']-0x32,0xac+0.25*this['coinDisplay']['size']['y'],{
'text':_0x1c07d4,'isEarned':_0x4d1ce8,'coinDisplayRef':this['coinDisplay']
});

},'showFullScreenCoinFX':function(_0x533105){
this['showFullScreenCoinVignette']();
this['animateFullscreenCoinFX'](_0x533105);
this['tween']({

},0x3,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
this['hideFullScreenCoinVignette']();

}['bind'](this)
})['start']();

},'animateFullscreenCoinFX':function(_0x211566){
ig['game']['spawnEntity'](EntityFullscreenCoinFX,0.5*ig['system']['width'],0.5*ig['system']['height'],{
'text':_0x211566,'coinDisplayRef':this['coinDisplay']
});

},'showBoosterFX':function(_0xe2494a){
_0xe2494a==ig['game']['boosters']['earnings']?this['showEarningsVignette']():_0xe2494a==ig['game']['boosters']['speed']&&this['showSpeedVignette']();

},'giveBoosterCoins':function(_0x101fcb){
_0x101fcb==ig['game']['boosters']['bonus']?this['showCoinsVignette']():_0x101fcb==ig['game']['boosters']['timeskip']&&this['showCoinsVignette']();

},'showEarningsVignette':function(){
null==this['vignetteFX']&&(this['vignetteFX']=ig['game']['spawnEntity'](EntityVfxVignette,0x0,0x0,{
'master':this,'width':ig['system']['width'],'height':ig['system']['height'],'colorR':0xff,'colorG':0xff,'colorB':0x64
}));

},'hideEarningsVignette':function(){
null!=this['vignetteFX']&&(this['vignetteFX']['kill'](),this['vignetteFX']=null);

},'showSpeedVignette':function(){
null==this['speedFX']&&(this['speedFX']=ig['game']['spawnEntity'](EntityVfxVignette,0x0,0x0,{
'master':this,'width':ig['system']['width'],'height':ig['system']['height'],'colorR':0xff,'colorG':0x64,'colorB':0x64
}));

},'hideSpeedVignette':function(){
null!=this['speedFX']&&(this['speedFX']['kill'](),this['speedFX']=null);

},'showCoinsVignette':function(){
null==this['coinVignetteFX']&&(this['coinVignetteFX']=ig['game']['spawnEntity'](EntityVfxVignette,0x0,0x0,{
'master':this,'width':ig['system']['width'],'height':ig['system']['height'],'colorR':0xff,'colorG':0xe1,'colorB':0x9b
}));

},'hideCoinsVignette':function(){
null!=this['coinVignetteFX']&&(this['coinVignetteFX']['kill'](),this['coinVignetteFX']=null);

},'showFullScreenCoinVignette':function(){
null==this['levelupVignetteFX']&&(this['levelupVignetteFX']=ig['game']['spawnEntity'](EntityVfxVignette,0x0,0x0,{
'master':this,'width':ig['system']['width'],'height':ig['system']['height'],'colorR':0xff,'colorG':0xe1,'colorB':0x9b
}));

},'hideFullScreenCoinVignette':function(){
null!=this['levelupVignetteFX']&&(this['levelupVignetteFX']['kill'](),this['levelupVignetteFX']=null);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-more-games-merge-and-fly')['requires']('game.entities.buttons.button-more-games','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGamesMergeAndFly=EntityButtonMoreGames['extend']({
'logo':new ig['AnimationSheet']('media/graphics/game/ui/more-games-icon.png',0x68,0x42),'master':null,'size':{
'x':0x68,'y':0x42
},'init':function(_0xc3a8b,_0x5e6b20,_0xdcb7ca){
this['parent'](_0xc3a8b,_0x5e6b20,_0xdcb7ca);
this['master']=_0xdcb7ca['master'];
ig['global']['wm']||(this['div_layer_name']=_0xdcb7ca['div_layer_name']?_0xdcb7ca['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['anims']['pressed']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'clicking':function(){
this['currentAnim']=this['anims']['pressed'];

},'released':function(){
this['currentAnim']=this['anims']['idle'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.game')['requires']('impact.image','game.entities.controllers.game-controller','game.entities.buttons.button-more-games-merge-and-fly')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGameController','x':0x240,'y':0x5c,'settings':{
'name':'game-controller'
}
},{
'type':'EntityButtonMoreGamesMergeAndFly','x':0x1a8,'y':0x352
}],'layer':[{
'name':'new_layer_0','width':0x9,'height':0x10,'linkWithCollision':!0x1,'visible':0x1,'tilesetName':'media/graphics/game/ui/background_game.png','repeat':!0x1,'preRender':!0x1,'distance':'1','tilesize':0x3c,'foreground':!0x1,'data':[[0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9],[0xa,0xb,0xc,0xd,0xe,0xf,0x10,0x11,0x12],[0x13,0x14,0x15,0x16,0x17,0x18,0x19,0x1a,0x1b],[0x1c,0x1d,0x1e,0x1f,0x20,0x21,0x22,0x23,0x24],[0x25,0x26,0x27,0x28,0x29,0x2a,0x2b,0x2c,0x2d],[0x2e,0x2f,0x30,0x31,0x32,0x33,0x34,0x35,0x36],[0x37,0x38,0x39,0x3a,0x3b,0x3c,0x3d,0x3e,0x3f],[0x40,0x41,0x42,0x43,0x44,0x45,0x46,0x47,0x48],[0x49,0x4a,0x4b,0x4c,0x4d,0x4e,0x4f,0x50,0x51],[0x52,0x53,0x54,0x55,0x56,0x57,0x58,0x59,0x5a],[0x5b,0x5c,0x5d,0x5e,0x5f,0x60,0x61,0x62,0x63],[0x64,0x65,0x66,0x67,0x68,0x69,0x6a,0x6b,0x6c],[0x6d,0x6e,0x6f,0x70,0x71,0x72,0x73,0x74,0x75],[0x76,0x77,0x78,0x79,0x7a,0x7b,0x7c,0x7d,0x7e],[0x7f,0x80,0x81,0x82,0x83,0x84,0x85,0x86,0x87],[0x88,0x89,0x8a,0x8b,0x8c,0x8d,0x8e,0x8f,0x90]]
}]
};
LevelGameResources=[new ig['Image']('media/graphics/game/ui/background_game.png')];

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-sound')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSound=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x32,'y':0x32
},'mutetest':!0x1,'name':'soundtest','init':function(_0xcacd15,_0x5f0882,_0x169e92){
this['parent'](_0xcacd15,_0x5f0882,_0x169e92);

},'draw':function(){
this['parent']();
ig['system']['context']['fillRect'](this['pos']['x'],this['pos']['y'],0x32,0x32);

},'clicked':function(){
console['log']('pressed');
this['mutetest']?(console['log']('unmute'),ig['soundHandler']['unmuteAll'](!0x0),this['mutetest']=!0x1):(console['log']('mute'),ig['soundHandler']['muteAll'](!0x0),this['mutetest']=!0x0);

},'clicking':function(){

},'released':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.test')['requires']('impact.entity')['defines'](function(){
EntityTest=ig['Entity']['extend']({
'zIndex':0x1869f,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x14,0x14),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'init':function(_0x894c14,_0x4f0b94,_0x515379){
this['parent'](_0x894c14,_0x4f0b94,_0x515379);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0x170cef=ig['system']['context'];
_0x170cef['fillStyle']=this['color']['getHex']();
_0x170cef['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.test-control')['requires']('impact.entity','game.entities.test')['defines'](function(){
EntityTestControl=ig['Entity']['extend']({
'zIndex':0x1869f,'size':new Vector2(0x14,0x14),'testEnt':null,'tween':null,'init':function(_0x4a9dd8,_0x51b513,_0x470398){
this['parent'](_0x4a9dd8,_0x51b513,_0x470398);
ig['global']['wm']||(ig['game']['testControl']=this,this['initTestCase3'](),ig['game']['spawnEntity'](ig['FullscreenButton'],0x5,0x5,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png')
}));

},'ready':function(){
this['parent']();
console['log']('ready');

},'initTestCase1':function(){
this['initTestCase1Initialized']=!0x0;
this['testEnt']=ig['game']['spawnEntity'](EntityTest,0xc8,0xc8);
this['tweenSlow']=new ig['TweenDef'](this['testEnt']['pos'])['to']({
'x':0x64,'y':0x64
},0x7d0)['easing'](ig['Tween']['Easing']['Bounce']['EaseOut'])['interpolation'](ig['Tween']['Interpolation']['Bezier'])['repeat'](0x2)['yoyo'](!0x0);
this['tweenFast']=new ig['TweenDef'](this['testEnt']['pos'])['to']({
'x':0x12c,'y':0x12c
},0x1f4)['repeat'](0x4)['yoyo'](!0x0);
this['tweenSlow']['chain'](this['tweenFast']);
this['tweenFast']['chain'](this['tweenSlow']);
this['tweenFast']['start']();

},'initTestCase2':function(){
this['initTestCase2Initialized']=!0x0;
this['coordsTween']=new ig['TweenDef']({
'x':0x0,'y':0x0
})['to']({
'x':0x64,'y':0x64
},0x3e8)['easing'](ig['Tween']['Easing']['Bounce']['EaseInOut'])['onStart'](function(_0x1fd337){
console['log']('Start',_0x1fd337);
this['coordsTween']['pause']();

}['bind'](this))['onUpdate'](function(){
0.5<=this['coordsTween']['_currentElapsed']&&this['coordsTween']['stop']();

}['bind'](this))['onStop'](function(_0x351734){
console['log']('Stop',_0x351734);

}['bind'](this))['onComplete'](function(_0x2261d1){
console['log']('Complete',_0x2261d1);

}['bind'](this))['onPause'](function(_0x4ab0d0){
console['log']('Pause',_0x4ab0d0);
this['coordsTween']['resume']();

}['bind'](this))['onResume'](function(_0x5638d0){
console['log']('Resume',_0x5638d0);

}['bind'](this))['start']();

},'initTestCase3':function(){
this['initTestCase3Initialized']=!0x0;
this['spawnTweenEntity']();
this['spawnTweenControlButtons']();

},'initTestCase4':function(){
this['initTestCase4Initialized']=!0x0;
this['testEntityA']=ig['game']['spawnEntity'](EntityTest,0x1c2,0xc8,{
'control':this,'size':new Vector2(0x14,0x28)
});
this['testEntityB']=ig['game']['spawnEntity'](EntityTest,0x1db,0xc8,{
'control':this,'size':new Vector2(0x28,0x14)
});
this['testEntityB']['color']['r']=0xff;
this['testEntityB']['color']['g']=0x0;
this['testEntityB']['color']['b']=0x0;

},'spawnTweenEntity':function(){
this['tweenEntity']=ig['game']['spawnEntity'](EntityTest,0x37f,0x31,{
'control':this,'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
});
this['tweenControl']=new ig['TweenDef'](this['tweenEntity']['pos'])['to']({
'y':0x14a
},0x1388);

},'spawnTweenControlButtons':function(){
this['tweenControlButtons']={
'start':ig['game']['spawnEntity'](EntityButton,0x320,0x32,{
'control':this,'size':new Vector2(0x44,0x30),'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
}),'stop':ig['game']['spawnEntity'](EntityButton,0x320,0x64,{
'control':this,'size':new Vector2(0x44,0x30),'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
}),'pause':ig['game']['spawnEntity'](EntityButton,0x320,0x96,{
'control':this,'size':new Vector2(0x44,0x30),'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
}),'resume':ig['game']['spawnEntity'](EntityButton,0x320,0xc8,{
'control':this,'size':new Vector2(0x44,0x30),'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
}),'end':ig['game']['spawnEntity'](EntityButton,0x320,0xfa,{
'control':this,'size':new Vector2(0x44,0x30),'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
}),'pGame':ig['game']['spawnEntity'](EntityButton,0x320,0x12c,{
'control':this,'size':new Vector2(0x44,0x30),'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
})
};
this['setupTweenControlButtons']();

},'setupTweenControlButtons':function(){
var _0x35e3de=null;
for(buttonKey in this['tweenControlButtons'])_0x35e3de=this['tweenControlButtons'][buttonKey],_0x35e3de['name']=buttonKey,_0x35e3de['backgroundColor']=_0x35e3de['color']['getStyle'](),_0x35e3de['foregroundColor']=_0x35e3de['color']['getInvertedColor']()['getStyle'](),_0x35e3de['draw']=function(){
ig['system']['context']['fillStyle']=this['backgroundColor'];
ig['system']['context']['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
ig['system']['context']['fillStyle']=this['foregroundColor'];
ig['system']['context']['font']='18px\x20Arial';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](this['name'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']);

};
this['tweenControlButtons']['start']['clicked']=function(){
console['log']('start');
this['control']['tweenControl']['start']();

};
this['tweenControlButtons']['start']['clicking']=function(){

};
this['tweenControlButtons']['start']['released']=function(){

};
this['tweenControlButtons']['stop']['clicked']=function(){
console['log']('stop');
this['control']['tweenControl']['stop']();

};
this['tweenControlButtons']['stop']['clicking']=function(){

};
this['tweenControlButtons']['stop']['released']=function(){

};
this['tweenControlButtons']['pause']['clicked']=function(){
console['log']('pause');
this['control']['tweenControl']['pause']();

};
this['tweenControlButtons']['pause']['clicking']=function(){

};
this['tweenControlButtons']['pause']['released']=function(){

};
this['tweenControlButtons']['resume']['clicked']=function(){
console['log']('resume');
this['control']['tweenControl']['resume']();

};
this['tweenControlButtons']['resume']['clicking']=function(){

};
this['tweenControlButtons']['resume']['released']=function(){

};
this['tweenControlButtons']['end']['clicked']=function(){
console['log']('end');
this['control']['tweenControl']['end']();

};
this['tweenControlButtons']['end']['clicking']=function(){

};
this['tweenControlButtons']['end']['released']=function(){

};
this['tweenControlButtons']['pGame']['clicked']=function(){
ig['game']['pauseGame']();

};
this['tweenControlButtons']['pGame']['clicking']=function(){

};
this['tweenControlButtons']['pGame']['released']=function(){

};

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
!0x0===this['testCase3Initialized']&&this['drawTestCase3Info']();

},'drawTestCase3Info':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.test-desktop')['requires']('impact.image','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.buttons.button-sound','game.entities.test-control')['defines'](function(){
LevelTestDesktop={
'entities':[{
'type':'EntityBrandingLogoPlaceholder','x':0x128,'y':0x18c,'settings':{
'div_layer_name':'layer_mainmenu','centralize':'true'
}
},{
'type':'EntityButtonMoreGames','x':0x244,'y':0x11c,'settings':{
'div_layer_name':'layer_moregames_mainmenu'
}
},{
'type':'EntityPointer','x':0x260,'y':0x78
},{
'type':'EntityButtonSound','x':0x14c,'y':0x11c
},{
'type':'EntityTestControl','x':0x0,'y':0x0
}],'layer':[{
'name':'background','width':0x10,'height':0x9,'linkWithCollision':!0x1,'visible':0x1,'tilesetName':'media/graphics/backgrounds/desktop/background.jpg','repeat':!0x1,'preRender':!0x0,'distance':'1','tilesize':0x3c,'foreground':!0x1,'data':[[0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9,0xa,0xb,0xc,0xd,0xe,0xf,0x10],[0x11,0x12,0x13,0x14,0x15,0x16,0x17,0x18,0x19,0x1a,0x1b,0x1c,0x1d,0x1e,0x1f,0x20],[0x21,0x22,0x23,0x24,0x25,0x26,0x27,0x28,0x29,0x2a,0x2b,0x2c,0x2d,0x2e,0x2f,0x30],[0x31,0x32,0x33,0x34,0x35,0x36,0x37,0x38,0x39,0x3a,0x3b,0x3c,0x3d,0x3e,0x3f,0x40],[0x41,0x42,0x43,0x44,0x45,0x46,0x47,0x48,0x49,0x4a,0x4b,0x4c,0x4d,0x4e,0x4f,0x50],[0x51,0x52,0x53,0x54,0x55,0x56,0x57,0x58,0x59,0x5a,0x5b,0x5c,0x5d,0x5e,0x5f,0x60],[0x61,0x62,0x63,0x64,0x65,0x66,0x67,0x68,0x69,0x6a,0x6b,0x6c,0x6d,0x6e,0x6f,0x70],[0x71,0x72,0x73,0x74,0x75,0x76,0x77,0x78,0x79,0x7a,0x7b,0x7c,0x7d,0x7e,0x7f,0x80],[0x81,0x82,0x83,0x84,0x85,0x86,0x87,0x88,0x89,0x8a,0x8b,0x8c,0x8d,0x8e,0x8f,0x90]]
}]
};
LevelTestDesktopResources=[new ig['Image']('media/graphics/backgrounds/desktop/background.jpg')];

});
ig['baked']=!0x0;
ig['module']('game.levels.test-mobile')['requires']('impact.image','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.buttons.button-sound','game.entities.test-control')['defines'](function(){
LevelTestMobile={
'entities':[{
'type':'EntityBrandingLogoPlaceholder','x':0xd8,'y':0x224,'settings':{
'div_layer_name':'layer_mainmenu','centralize':'true'
}
},{
'type':'EntityButtonMoreGames','x':0xee,'y':0x271,'settings':{
'div_layer_name':'layer_moregames_mainmenu'
}
},{
'type':'EntityPointer','x':0x1bc,'y':0xc0
},{
'type':'EntityButtonSound','x':0xf5,'y':0x1ea
},{
'type':'EntityTestControl','x':0x0,'y':0x0
}],'layer':[{
'name':'background','width':0x9,'height':0x10,'linkWithCollision':!0x1,'visible':0x1,'tilesetName':'media/graphics/backgrounds/mobile/background.jpg','repeat':!0x1,'preRender':!0x0,'distance':'1','tilesize':0x3c,'foreground':!0x1,'data':[[0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9],[0xa,0xb,0xc,0xd,0xe,0xf,0x10,0x11,0x12],[0x13,0x14,0x15,0x16,0x17,0x18,0x19,0x1a,0x1b],[0x1c,0x1d,0x1e,0x1f,0x20,0x21,0x22,0x23,0x24],[0x25,0x26,0x27,0x28,0x29,0x2a,0x2b,0x2c,0x2d],[0x2e,0x2f,0x30,0x31,0x32,0x33,0x34,0x35,0x36],[0x37,0x38,0x39,0x3a,0x3b,0x3c,0x3d,0x3e,0x3f],[0x40,0x41,0x42,0x43,0x44,0x45,0x46,0x47,0x48],[0x49,0x4a,0x4b,0x4c,0x4d,0x4e,0x4f,0x50,0x51],[0x52,0x53,0x54,0x55,0x56,0x57,0x58,0x59,0x5a],[0x5b,0x5c,0x5d,0x5e,0x5f,0x60,0x61,0x62,0x63],[0x64,0x65,0x66,0x67,0x68,0x69,0x6a,0x6b,0x6c],[0x6d,0x6e,0x6f,0x70,0x71,0x72,0x73,0x74,0x75],[0x76,0x77,0x78,0x79,0x7a,0x7b,0x7c,0x7d,0x7e],[0x7f,0x80,0x81,0x82,0x83,0x84,0x85,0x86,0x87],[0x88,0x89,0x8a,0x8b,0x8c,0x8d,0x8e,0x8f,0x90]]
}]
};
LevelTestMobileResources=[new ig['Image']('media/graphics/backgrounds/mobile/background.jpg')];

});
ig['baked']=!0x0;
ig['module']('plugins.basic-toolbox')['requires']('impact.game')['defines'](function(){
ig['BasicToolbox']=ig['Class']['extend']({
'staticInstantiate':function(){
return!ig['BasicToolbox']['instance']?null:ig['BasicToolbox']['instance'];

},'drawImage':function(_0x546d03,_0x1f1e17,_0x4ceda1,_0x39c564,_0x2bc00e){
var _0x5f3296=_0x1f1e17['width'],_0x3b5871=_0x1f1e17['height'];
_0x2bc00e=this['mergeSettings']({
'pivot':{
'x':0.5,'y':0.5
},'scale':{
'x':0x1,'y':0x1
},'flip':{
'x':!0x1,'y':!0x1
},'fill':{
'x':0x1,'y':0x1
},'alpha':0x1,'angle':0x0
},_0x2bc00e);
var _0x4e9c43=_0x2bc00e['scale']['x']*(_0x2bc00e['flip']['x']?-0x1:0x1),_0x37892b=_0x2bc00e['scale']['y']*(_0x2bc00e['flip']['y']?-0x1:0x1);
_0x546d03['globalAlpha']=_0x2bc00e['alpha']['limit'](0x0,0x1);
_0x546d03['translate'](_0x4ceda1,_0x39c564);
_0x2bc00e['angle']&&_0x546d03['rotate'](_0x2bc00e['angle']);
(_0x2bc00e['scale']['x']||_0x2bc00e['scale']['y']||_0x2bc00e['flip']['x']||_0x2bc00e['flip']['y'])&&_0x546d03['scale'](_0x4e9c43,_0x37892b);
_0x546d03['drawImage'](_0x1f1e17['data'],0x0,0x0,_0x1f1e17['width']*_0x2bc00e['fill']['x'],_0x1f1e17['height']*_0x2bc00e['fill']['y'],-_0x2bc00e['pivot']['x']*_0x5f3296,-_0x2bc00e['pivot']['y']*_0x3b5871,_0x1f1e17['width']*_0x2bc00e['fill']['x'],_0x1f1e17['height']*_0x2bc00e['fill']['y']);
(_0x2bc00e['scale']['x']||_0x2bc00e['scale']['y']||_0x2bc00e['flip']['x']||_0x2bc00e['flip']['y'])&&_0x546d03['scale'](0x1/_0x4e9c43,0x1/_0x37892b);
_0x2bc00e['angle']&&_0x546d03['rotate'](-_0x2bc00e['angle']);
_0x546d03['translate'](-_0x4ceda1,-_0x39c564);
_0x546d03['globalAlpha']=0x1;

},'drawRoundRect':function(_0x3eb123,_0x220ee9,_0x168153,_0x235d66,_0x44cbca,_0x36e3ab,_0x136e81,_0x32746f){
'undefined'===typeof _0x32746f&&(_0x32746f=!0x0);
'undefined'===typeof _0x36e3ab&&(_0x36e3ab=0x5);
if('number'===typeof _0x36e3ab)_0x36e3ab={
'tl':_0x36e3ab,'tr':_0x36e3ab,'br':_0x36e3ab,'bl':_0x36e3ab
};
else{
var _0x3d4997={
'tl':0x0,'tr':0x0,'br':0x0,'bl':0x0
},_0x589736;
for(_0x589736 in _0x3d4997)_0x36e3ab[_0x589736]=_0x36e3ab[_0x589736]||_0x3d4997[_0x589736];

}_0x3eb123['save']();
_0x3eb123['beginPath']();
_0x3eb123['moveTo'](_0x220ee9+_0x36e3ab['tl'],_0x168153);
_0x3eb123['lineTo'](_0x220ee9+_0x235d66-_0x36e3ab['tr'],_0x168153);
_0x3eb123['quadraticCurveTo'](_0x220ee9+_0x235d66,_0x168153,_0x220ee9+_0x235d66,_0x168153+_0x36e3ab['tr']);
_0x3eb123['lineTo'](_0x220ee9+_0x235d66,_0x168153+_0x44cbca-_0x36e3ab['br']);
_0x3eb123['quadraticCurveTo'](_0x220ee9+_0x235d66,_0x168153+_0x44cbca,_0x220ee9+_0x235d66-_0x36e3ab['br'],_0x168153+_0x44cbca);
_0x3eb123['lineTo'](_0x220ee9+_0x36e3ab['bl'],_0x168153+_0x44cbca);
_0x3eb123['quadraticCurveTo'](_0x220ee9,_0x168153+_0x44cbca,_0x220ee9,_0x168153+_0x44cbca-_0x36e3ab['bl']);
_0x3eb123['lineTo'](_0x220ee9,_0x168153+_0x36e3ab['tl']);
_0x3eb123['quadraticCurveTo'](_0x220ee9,_0x168153,_0x220ee9+_0x36e3ab['tl'],_0x168153);
_0x3eb123['closePath']();
_0x136e81&&_0x3eb123['fill']();
_0x32746f&&_0x3eb123['stroke']();
_0x3eb123['restore']();

},'defaultTextFormat':{
'font':'bold\x2018px\x20Arial','fillStyle':'white','strokeStyle':'black','textBaseline':'top','textAlign':'center','lineWidth':0x1
},'setDefaultTextFormat':function(_0x106c1a,_0x9adf1f,_0x448ec7,_0x23751d,_0x19b99c,_0x5c91bf){
null!=_0x106c1a&&(this['defaultTextFormat']['font']=_0x106c1a);
null!=_0x9adf1f&&(this['defaultTextFormat']['fillStyle']=_0x9adf1f);
null!=_0x448ec7&&(this['defaultTextFormat']['strokeStyle']=_0x448ec7);
null!=_0x23751d&&(this['defaultTextFormat']['textBaseline']=_0x23751d);
null!=_0x19b99c&&(this['defaultTextFormat']['textAlign']=_0x19b99c);
null!=_0x5c91bf&&(this['defaultTextFormat']['lineWidth']=_0x5c91bf);

},'setTextFormat':function(_0x4d99e5){
ig['system']['context']['font']=null==_0x4d99e5['font']?this['defaultTextFormat']['font']:_0x4d99e5['font'];
ig['system']['context']['fillStyle']=null==_0x4d99e5['fillStyle']?this['defaultTextFormat']['fillStyle']:_0x4d99e5['fillStyle'];
ig['system']['context']['strokeStyle']=null==_0x4d99e5['strokeStyle']?this['defaultTextFormat']['strokeStyle']:_0x4d99e5['strokeStyle'];
ig['system']['context']['textBaseline']=null==_0x4d99e5['textBaseline']?this['defaultTextFormat']['textBaseline']:_0x4d99e5['textBaseline'];
ig['system']['context']['textAlign']=null==_0x4d99e5['textAlign']?this['defaultTextFormat']['textAlign']:_0x4d99e5['textAlign'];
ig['system']['context']['lineWidth']=null==_0x4d99e5['lineWidth']?this['defaultTextFormat']['lineWidth']:_0x4d99e5['lineWidth'];

},'drawStrokedText':function(_0xe41733,_0x46bdcd,_0x1aba60){
ig['system']['context']['strokeText'](_0xe41733,_0x46bdcd,_0x1aba60);
ig['system']['context']['fillText'](_0xe41733,_0x46bdcd,_0x1aba60);

},'greyscaleImage':function(_0x53ec60,_0x239b45){
_0x53ec60['drawImage'](myimage,0x0,0x0);
for(var _0x5acf8d=_0x239b45['width'],_0x2e794d=_0x239b45['height'],_0x8193c8=_0x53ec60['getImageData'](0x0,0x0,_0x5acf8d,_0x2e794d),_0x2f05b3=0x0;
_0x2f05b3<_0x2e794d;
_0x2f05b3++)for(var _0x3d7cd0=0x0;
_0x3d7cd0<_0x5acf8d;
_0x3d7cd0++){
var _0x5b4d7d=0x4*_0x2f05b3*_0x5acf8d+0x4*_0x3d7cd0,_0x52962b=(_0x8193c8['data'][_0x5b4d7d]+_0x8193c8['data'][_0x5b4d7d+0x1]+_0x8193c8['data'][_0x5b4d7d+0x2])/0x3;
_0x8193c8['data'][_0x5b4d7d]=_0x52962b;
_0x8193c8['data'][_0x5b4d7d+0x1]=_0x52962b;
_0x8193c8['data'][_0x5b4d7d+0x2]=_0x52962b;

}_0x53ec60['putImageData'](_0x8193c8,0x0,0x0,0x0,0x0,_0x8193c8['width'],_0x8193c8['height']);

},'splice':function(_0x59f483,_0x5a65c1,_0x2ca696,_0x51e3f1){
return _0x51e3f1['slice'](0x0,_0x59f483)+_0x2ca696+_0x51e3f1['slice'](_0x59f483+Math['abs'](_0x5a65c1));

},'mergeSettings':function(_0xc36592,_0x713d2f){
for(var _0x4e6d3e in _0x713d2f){
var _0xace9d0=_0x713d2f[_0x4e6d3e];
if('object'!=typeof _0xace9d0||_0xace9d0 instanceof HTMLElement||null===_0xace9d0)_0xc36592[_0x4e6d3e]=_0xace9d0;
else{
if(!_0xc36592[_0x4e6d3e]||'object'!=typeof _0xc36592[_0x4e6d3e])_0xc36592[_0x4e6d3e]=_0xace9d0 instanceof Array?[]:{

};
this['mergeSettings'](_0xc36592[_0x4e6d3e],_0xace9d0);

}
}return _0xc36592;

}
});

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.scale','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.data.unlock-reference','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.game','game.levels.test-desktop','game.levels.test-mobile','plugins.basic-toolbox')['defines'](function(){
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
'name':'merge-and-fly','version':'1.0','sessionData':{

},'io':null,'paused':![],'tweens':null,'debugShortcut':![],'currentMoney':0x186a0,'earningPersec':0x0,'playerLevel':0x1,'playerTotalExp':0x0,'currentPlanePriceMultiplierFromCurrentLevel':0x1,'minFairways':0x2,'minParking':0x4,'maxPlaneLevel':0x19,'highestLevelAttained':0x1,'offlineEarningsMultiplier':0.05,'lastLoginDate':null,'isFirstPlay':!![],'hasPopup':![],'parkingLotData':{
'level':0x1
},'activePlaneData':[],'planesCreated':[0x1,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],'planesUnlocked':[!![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![]],'planesShownDiscover':[!![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![]],'tutorialDragIndex':0x0,'tutorialFlyWaitIndex':0x1,'tutorialGiftBoxIndex':0x2,'tutorialSecondGiftBoxIndex':0x3,'tutorialRecallIndex':0x4,'tutorialBuyPlaneIndex':0x5,'tutorialMergeIndex':0x6,'tutorialTrashIndex':0x7,'tutorialShopIndex':0x8,'tutorialsCompleted':[![],![],![],![],![],![],![],![],![],![],![],![],![],![]],'upgrades':{
'discount':{
'level':0x0,'stringID':'Discount','maxLevel':0xa,'price':0x3e8,'effect':0.05
},'speed':{
'level':0x0,'stringID':'Speed','maxLevel':0xa,'price':0x3e8,'effect':0.05
},'earnings':{
'level':0x0,'stringID':'Earnings','maxLevel':0xa,'price':0x3e8,'effect':0.05
},'booster':{
'level':0x0,'stringID':'Booster','maxLevel':0xa,'price':0x3e8,'effect':0x2
},'delivery':{
'level':0x0,'stringID':'Delivery','maxLevel':0xa,'price':0x3e8,'effect':0.05
},'offline':{
'level':0x0,'stringID':'OfflineEarnings','maxLevel':0xa,'price':0x3e8,'effect':0.05
},'parking':{
'level':0x0,'stringID':'Parking','maxLevel':0x8,'price':0x3e8,'effect':0.05
},'fairway':{
'level':0x0,'stringID':'Fairway','maxLevel':0x8,'price':0x3e8,'effect':0.05
}
},'numberOfFusionsToNextBooster':0x32,'maxNumberOfFusionsToNextBooster':0x32,'boosters':{
'speed':{
'active':![],'effect':0x1,'count':0x0,'length':0x3c,'stringID':'BoosterSpeed'
},'earnings':{
'active':![],'effect':0x1,'count':0x0,'length':0x3c,'stringID':'BoosterEarnings'
},'bonus':{
'active':![],'effect':0x1,'count':0x0,'length':0x3,'stringID':'BoosterBonus'
},'timeskip':{
'active':![],'effect':0x1,'count':0x0,'length':0x3,'stringID':'BoosterTimeskip'
}
},'init':function(){
this['tweens']=new ig['TweensHandler']();
this['setupMarketJsGameCenter']();
this['io']=new IoManager();
this['setupUrlParams']=new ig['UrlParameters']();
this['removeLoadingWheel']();
this['setupStorageManager']();
this['initGameSessionData']();
this['loadGameSessionData']();
this['finalize']();
this['unlockRef']=new UnlockReference();
ig['game']['toolbox']=new ig['BasicToolbox']();
ig['game']['toolbox']['setDefaultTextFormat']('24px\x20mainfont','white','black','top','left',0x1);

},'initData':function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'level':0x1,'score':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x3a2ef3=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x3a2ef3,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x3a2ef3);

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

}catch(_0x6769ee){
console['log'](_0x6769ee);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
if(ig['ua']['mobile']){
this['director']=new ig['Director'](this,[LevelOpening,LevelGame]);

}else{
this['director']=new ig['Director'](this,[LevelOpening,LevelGame]);

}if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x19c407){
console['log'](_0x19c407);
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

},'splashClick':function(){
var _0x7363ef=ig['domHandler']['getElementById']('#play');
ig['domHandler']['hide'](_0x7363ef);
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

},'showOverlay':function(_0x54db4a){
for(i=0x0;
i<_0x54db4a['length'];
i++){
if($('#'+_0x54db4a[i]))$('#'+_0x54db4a[i])['show']();
if(document['getElementById'](_0x54db4a[i]))document['getElementById'](_0x54db4a[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x3c7dfe){
for(i=0x0;
i<_0x3c7dfe['length'];
i++){
if($('#'+_0x3c7dfe[i]))$('#'+_0x3c7dfe[i])['hide']();
if(document['getElementById'](_0x3c7dfe[i]))document['getElementById'](_0x3c7dfe[i])['style']['visibility']='hidden';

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
for(var _0x4f0925=0x0;
_0x4f0925<this['entities']['length'];
_0x4f0925++){
if(this['entities'][_0x4f0925]['ignorePause']){
this['entities'][_0x4f0925]['update']();

}
}
},'checkWhilePaused':function(){
var _0x136b6a={

};
for(var _0x4e3a79=0x0;
_0x4e3a79<this['entities']['length'];
_0x4e3a79++){
var _0x41a115=this['entities'][_0x4e3a79];
if(_0x41a115['ignorePause']){
if(_0x41a115['type']==ig['Entity']['TYPE']['NONE']&&_0x41a115['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x41a115['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x453cbe={

},_0x8bf0d7=Math['floor'](_0x41a115['pos']['x']/this['cellSize']),_0x438cad=Math['floor'](_0x41a115['pos']['y']/this['cellSize']),_0x4d18cd=Math['floor']((_0x41a115['pos']['x']+_0x41a115['size']['x'])/this['cellSize'])+0x1,_0x20e437=Math['floor']((_0x41a115['pos']['y']+_0x41a115['size']['y'])/this['cellSize'])+0x1;
for(var _0x35ef1d=_0x8bf0d7;
_0x35ef1d<_0x4d18cd;
_0x35ef1d++){
for(var _0x15fca0=_0x438cad;
_0x15fca0<_0x20e437;
_0x15fca0++){
if(!_0x136b6a[_0x35ef1d]){
_0x136b6a[_0x35ef1d]={

};
_0x136b6a[_0x35ef1d][_0x15fca0]=[_0x41a115];

}else if(!_0x136b6a[_0x35ef1d][_0x15fca0]){
_0x136b6a[_0x35ef1d][_0x15fca0]=[_0x41a115];

}else{
var _0x20b425=_0x136b6a[_0x35ef1d][_0x15fca0];
for(var _0x552002=0x0;
_0x552002<_0x20b425['length'];
_0x552002++){
if(_0x41a115['touches'](_0x20b425[_0x552002])&&!_0x453cbe[_0x20b425[_0x552002]['id']]){
_0x453cbe[_0x20b425[_0x552002]['id']]=!![];
ig['Entity']['checkPair'](_0x41a115,_0x20b425[_0x552002]);

}
}_0x20b425['push'](_0x41a115);

}
}
}
}
}
},'updateBoostStatus':function(_0x3b5678){
if(_0x3b5678['active']){
if(_0x3b5678['count']>0x0){
_0x3b5678['count']-=ig['system']['tick'];

}else{
_0x3b5678['active']=![];
return!![];

}
}return![];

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
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x28df9f,_0x1a1ee4,_0x1fc86e){
var _0x435fa4=_0x28df9f['canvas'];
_0x28df9f['clearRect'](0x0,0x0,_0x1a1ee4,_0x1fc86e);
_0x435fa4['style']['display']='none';
_0x435fa4['offsetHeight'];
_0x435fa4['style']['display']='inherit';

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
},'debugCL':function(_0x39be8d){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x39be8d);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x39be8d);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x39be8d);

}this['debugLine']++;

}console['log'](_0x39be8d);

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
},'updateMaxLevel':function(_0x3d7031){
if(this['highestLevelAttained']<_0x3d7031){
this['highestLevelAttained']=_0x3d7031;
this['save']('highestLevelAttained',this['highestLevelAttained']);
console['log']('New\x20max\x20level',this['highestLevelAttained']);
return!![];

}return![];

},'checkIfCanBuy':function(_0xb71635){
if(this['currentMoney']<_0xb71635){
return![];

}return!![];

},'makePurchase':function(_0x125919){
if(!this['checkIfCanBuy'](_0x125919)){
return![];

}this['currentMoney']-=_0x125919;
this['save']('currentMoney',this['currentMoney']);
return!![];

},'giveCoin':function(_0x60ead7){
this['currentMoney']+=_0x60ead7;
this['save']('currentMoney',this['currentMoney']);
this['updateLastLoginDate']();

},'adjustPlaneCostMultiplierForCurrentLevel':function(){
this['currentPlanePriceMultiplierFromCurrentLevel']+=0.1;
this['save']('currentPlanePriceMultiplierFromCurrentLevel',this['currentPlanePriceMultiplierFromCurrentLevel']);

},'resetPlaneCostMultiplierForCurrentLevel':function(){
this['currentPlanePriceMultiplierFromCurrentLevel']=0x1;
this['save']('currentPlanePriceMultiplierFromCurrentLevel',this['currentPlanePriceMultiplierFromCurrentLevel']);

},'getDiscountFromUpgrade':function(){
return this['upgrades']['discount']['level']*this['upgrades']['discount']['effect'];

},'getEarningsMultipliers':function(){
return 0x1+this['upgrades']['earnings']['level']*this['upgrades']['earnings']['effect']+(this['boosters']['earnings']['active']?this['boosters']['earnings']['effect']:0x0);

},'getSpeedMultipliers':function(){
var _0x4ec43f=0x0;
if(!this['checkIfTutorialCompleted'](ig['game']['tutorialFlyWaitIndex'])){
_0x4ec43f=0x1;

}return 0x1+_0x4ec43f+this['upgrades']['speed']['level']*this['upgrades']['speed']['effect']+(this['boosters']['speed']['active']?this['boosters']['speed']['effect']:0x0);

},'getPlanePriceMultiplier':function(){
return this['currentPlanePriceMultiplierFromCurrentLevel']-this['getDiscountFromUpgrade']();

},'getGiftDelayEffectFromUpgrade':function(){
return this['upgrades']['delivery']['level']*this['upgrades']['delivery']['effect'];

},'getBoosterCountEffectFromUpgrade':function(){
return this['upgrades']['booster']['level']*this['upgrades']['booster']['effect'];

},'getUpgradeCost':function(_0x69ae43){
return _0x69ae43['price']*Math['pow'](0x2,_0x69ae43['level']*0x3);

},'getIfUpgradeAtMaxLevel':function(_0x1e3f26){
return _0x1e3f26['level']>=_0x1e3f26['maxLevel'];

},'purchaseUpgrade':function(_0x1d8ab2){
switch(_0x1d8ab2['stringID']){
case'Discount':if(_0x1d8ab2['level']>=this['upgrades']['discount']['maxLevel']){
return;

}_0x1d8ab2['level']++;
this['save']('upgradeDiscount',this['upgrades']['discount']['level']);
return null;
break;
case'Speed':if(_0x1d8ab2['level']>=this['upgrades']['speed']['maxLevel']){
return;

}_0x1d8ab2['level']++;
this['save']('upgradeSpeed',this['upgrades']['speed']['level']);
return null;
break;
case'Earnings':if(_0x1d8ab2['level']>=this['upgrades']['earnings']['maxLevel']){
return;

}_0x1d8ab2['level']++;
this['save']('upgradeEarnings',this['upgrades']['earnings']['level']);
return'Earnings';
break;
case'Booster':if(_0x1d8ab2['level']>=this['upgrades']['booster']['maxLevel']){
return;

}_0x1d8ab2['level']++;
this['save']('upgradeBooster',this['upgrades']['booster']['level']);
return null;
break;
case'Delivery':if(_0x1d8ab2['level']>=this['upgrades']['delivery']['maxLevel']){
return;

}_0x1d8ab2['level']++;
this['save']('upgradeDelivery',this['upgrades']['delivery']['level']);
return null;
break;
case'OfflineEarnings':if(_0x1d8ab2['level']>=this['upgrades']['offline']['maxLevel']){
return;

}_0x1d8ab2['level']++;
this['save']('upgradeOffline',this['upgrades']['offline']['level']);
return null;
break;
case'Parking':if(_0x1d8ab2['level']>=this['upgrades']['parking']['maxLevel']){
return;

}_0x1d8ab2['level']++;
this['save']('upgradeParking',this['upgrades']['parking']['level']);
return'Parking';
break;
case'Fairway':if(_0x1d8ab2['level']>=this['upgrades']['fairway']['maxLevel']){
return;

}_0x1d8ab2['level']++;
this['save']('upgradeFairway',this['upgrades']['fairway']['level']);
return'Fairway';
break;

}
},'getNumberOfUpgrades':function(){
return Object['values'](this['upgrades'])['length'];

},'getXPToNextLevel':function(_0x50af73){
if(_0x50af73==null){
_0x50af73=-0x1;

}return(_0x50af73==-0x1?this['playerLevel']:_0x50af73)*0xa;

},'getExpendedXP':function(){
var _0x1f2737=0x0;
var _0x2e28ee=this['playerLevel']-0x1;
while(_0x2e28ee>=0x1){
_0x1f2737+=this['getXPToNextLevel'](_0x2e28ee);
_0x2e28ee--;

}return _0x1f2737;

},'giveXP':function(_0x52bf62){
this['playerTotalExp']+=_0x52bf62;
var _0xfaf711=![];
if(this['getXPToNextLevel']()+this['getExpendedXP']()<this['playerTotalExp']){
this['playerLevel']++;
_0xfaf711=!![];
this['save']('playerLevel',this['playerLevel']);

}this['save']('playerTotalExp',this['playerTotalExp']);
return _0xfaf711;

},'updateBoosterCounter':function(){
var _0x21bfed=null;
this['numberOfFusionsToNextBooster']--;
if(this['numberOfFusionsToNextBooster']<=0x0){
this['numberOfFusionsToNextBooster']=this['maxNumberOfFusionsToNextBooster']-this['getBoosterCountEffectFromUpgrade']();
_0x21bfed=this['giveRandomBoost']();

}return _0x21bfed;

},'giveRandomBoost':function(){
var _0x55188b=Math['floor'](Math['random']()*0x4);
var _0x5f0c59=null;
switch(_0x55188b){
case 0x0:_0x5f0c59=this['boosters']['speed'];
break;
case 0x1:_0x5f0c59=this['boosters']['earnings'];
break;
case 0x2:_0x5f0c59=this['boosters']['bonus'];
break;
case 0x3:_0x5f0c59=this['boosters']['timeskip'];
break;
default:null;

}this['activateBoost'](_0x5f0c59);
return _0x5f0c59;

},'activateBoost':function(_0x3f054a){
_0x3f054a['active']=!![];
_0x3f054a['count']=_0x3f054a['length'];
if(_0x3f054a==this['boosters']['bonus']){
this['currentMoney']+=this['currentMoney']*0.5;
return;

}if(_0x3f054a==this['boosters']['timeskip']){
this['currentMoney']+=this['earningPersec']*0x2d0;
return;

}
},'updateLastLoginDate':function(){
this['lastLoginDate']=new Date()['getTime']();
this['save']('lastLoginDate',this['lastLoginDate']);

},'updateCreationHistory':function(_0x330429){
var _0x7ee02a=0x0;
if(this['planesCreated'][_0x330429]==0x0){
_0x7ee02a=0x1;

}this['planesCreated'][_0x330429]++;
this['save']('planesCreated',this['planesCreated']);
console['log']('check\x20if\x20show\x20unlock',this['planesCreated'][_0x330429],this['unlockRef']['unlock'][_0x330429]['unlocksRequired']);
if(this['planesCreated'][_0x330429]>=this['unlockRef']['unlock'][_0x330429]['unlocksRequired']){
if(!this['planesShownDiscover'][_0x330429]){
_0x7ee02a=0x2;
this['planesShownDiscover'][_0x330429]=!![];
this['save']('planesShownDiscover',this['planesShownDiscover']);

}
}console['log']('show\x20discover?',_0x7ee02a);
return _0x7ee02a;

},'getMaxLevelToBuy':function(){
var _0x3b8e85;
for(var _0x5b1a27=this['unlockRef']['unlock']['length']-0x1;
_0x5b1a27>=0x0;
_0x5b1a27--){
_0x3b8e85=_0x5b1a27;
if(this['planesCreated'][_0x3b8e85]>=this['unlockRef']['unlock'][_0x5b1a27]['unlocksRequired']){
var _0x3ab293=_0x5b1a27;
return _0x3ab293<0x1?0x1:_0x3ab293;

}
}return 0x1;

},'getMaxLevelAttained':function(){
return this['highestLevelAttained'];

},'saveUnlocked':function(_0xd399b5){
this['planesUnlocked'][_0xd399b5]=!![];

},'getNumParking':function(){
return this['minParking']+this['upgrades']['parking']['level'];

},'getNumFairways':function(){
return this['minFairways']+this['upgrades']['fairway']['level'];

},'getMaxNumFairways':function(){
return this['minFairways']+this['upgrades']['fairway']['maxLevel'];

},'canDeployMorePlanes':function(_0x26ab44){
if(this['getNumFairways']()>_0x26ab44['activePlanes']['length']){
return!![];

}return![];

},'checkIfTutorialCompleted':function(_0x5928c2){
return this['tutorialsCompleted'][_0x5928c2];

},'setTutorialCompleted':function(_0x86b07a){
this['tutorialsCompleted'][_0x86b07a]=!![];
this['save']('tutorialsCompleted',this['tutorialsCompleted']);

},'addPopup':function(){
this['hasPopup']=!![];
this['hideMoreGames']();

},'removePopup':function(){
this['hasPopup']=![];
this['showMoreGames']();

},'getMoreGames':function(){
var _0x11b309=ig['game']['getEntitiesByType'](EntityButtonMoreGames);
if(_0x11b309['length']<=0x0){
console['log']('Error:\x20No\x20more\x20games\x20detected');
return;

}return _0x11b309[0x0];

},'hideMoreGames':function(){
var _0x3c8d5c=this['getMoreGames']();
if(_0x3c8d5c==null)return;
_0x3c8d5c['hide']();

},'showMoreGames':function(){
var _0x198ee5=this['getMoreGames']();
if(_0x198ee5==null)return;
_0x198ee5['show']();

},'initGameSessionData':function(){
if(this['load']('isFirstPlay')!=null){
return;

}this['save']('isFirstPlay',![]);
if(this['debugShortcut']){
this['save']('currentMoney',0xf4240);

}else{
this['save']('currentMoney',0x2710);

}this['save']('playerLevel',0x1);
this['save']('playerTotalExp',0x0);
this['save']('currentPlanePriceMultiplierFromCurrentLevel',0x1);
this['save']('highestLevelAttained',0x1);
this['save']('tutorialsCompleted',[![],![],![],![],![],![]]);
this['save']('upgradeDiscount',0x0);
this['save']('upgradeSpeed',0x0);
this['save']('upgradeEarnings',0x0);
this['save']('upgradeBooster',0x0);
this['save']('upgradeDelivery',0x0);
this['save']('upgradeOffline',0x0);
this['save']('upgradeParking',0x0);
this['save']('upgradeFairway',0x0);
this['save']('parkingLot',[{
'level':0x1
}]);
this['save']('activePlanes',[]);
this['save']('planesCreated',[0x1,0x1,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0]);
this['save']('planesUnlocked',[!![],!![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![]]);
this['save']('planesShownDiscover',[!![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![],![]]);
this['save']('lastLoginDate',null);

},'loadGameSessionData':function(){
this['isFirstPlay']=this['load']('isFirstPlay');
this['currentMoney']=this['load']('currentMoney');
this['playerLevel']=this['load']('playerLevel');
this['playerTotalExp']=this['load']('playerTotalExp');
this['currentPlanePriceMultiplierFromCurrentLevel']=this['load']('currentPlanePriceMultiplierFromCurrentLevel');
this['highestLevelAttained']=this['load']('highestLevelAttained');
this['tutorialsCompleted']=this['load']('tutorialsCompleted');
this['upgrades']['discount']['level']=this['load']('upgradeDiscount');
this['upgrades']['speed']['level']=this['load']('upgradeSpeed');
this['upgrades']['earnings']['level']=this['load']('upgradeEarnings');
this['upgrades']['booster']['level']=this['load']('upgradeBooster');
this['upgrades']['delivery']['level']=this['load']('upgradeDelivery');
this['upgrades']['offline']['level']=this['load']('upgradeOffline');
this['upgrades']['parking']['level']=this['load']('upgradeParking');
this['upgrades']['fairway']['level']=this['load']('upgradeFairway');
this['parkingLotData']=this['load']('parkingLot');
this['activePlaneData']=this['load']('activePlanes');
this['planesCreated']=this['load']('planesCreated');
this['planesUnlocked']=this['load']('planesUnlocked');
this['planesShownDiscover']=this['load']('planesShownDiscover');
this['lastLoginDate']=this['load']('lastLoginDate');

}
});
ig['domHandler']=null;
ig['domHandler']=new ig['DomHandler']();
ig['domHandler']['forcedDeviceDetection']();
ig['domHandler']['forcedDeviceRotation']();
ig['apiHandler']=new ig['ApiHandler']();
ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x14430f=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x14430f,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x14430f,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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

