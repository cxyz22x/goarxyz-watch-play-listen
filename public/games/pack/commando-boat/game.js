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
'SelectPlayer':'Select\x20Player','Win':'You\x20win!','Lose':'You\x20lose!','Score':'Score','Time':'Time','Shield':'SHIELD','Magnet':'COIN\x20MAGNET','Ammo':'AMMO','Next':'NEXT'
},'Results':{
'Title':'High\x20score'
},'Tutorial':{
'Obstacle':'Alert!\x20Incoming\x20obstacles.','MovementDesktop':'Use\x20left\x20or\x20right\x20arrow\x20keys\x20to\x20move\x20your\x20boat.','MovementMobile':'Tap/hold\x20left\x20or\x20right\x20to\x20move\x20your\x20boat.','ShootDesktop':'Hit\x20Spacebar\x20to\x20destroy\x20obstacles.','ShootMobile':'Shoot\x20to\x20destroy\x20obstacles.','CollectCoin':'Collect\x20coins\x20to\x20buy\x20upgrades.','PowerUp':'Collect\x20powerups\x20to\x20make\x20your\x20boat\x20stronger.','Ramp':'Use\x20the\x20ramp\x20for\x20an\x20extra\x20boost.','End':'This\x20concludes\x20the\x20tutorial.\x20Good\x20luck!'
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
var _0x5752b2=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x1ba87d=_0x5752b2['MobileAdInGamePreroll'],_0x7372a=_0x1ba87d+_0x5752b2['MobileAdInGamePreroll2'],_0x5752b2=_0x7372a+_0x5752b2['MobileAdInGamePreroll3'],_0xd5e54b=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0xd5e54b);
_0xd5e54b<=_0x1ba87d?this['selectedOverlayName']='MobileAdInGamePreroll':_0xd5e54b<=_0x7372a?this['selectedOverlayName']='MobileAdInGamePreroll2':_0xd5e54b<=_0x5752b2&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x4b8879){
var _0xa937e3=_0x4b8879,_0x3c4943=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0xa937e3+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0xa937e3--;
0x0>_0xa937e3&&(clearInterval(_0x3c4943),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x1beab8=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x1a773d=_0x1beab8['MobileAdInGameHeader'],_0x12b6e8=_0x1a773d+_0x1beab8['MobileAdInGameHeader2'],_0x1beab8=_0x12b6e8+_0x1beab8['MobileAdInGameHeader3'],_0x2bdefa=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2bdefa);
_0x2bdefa<=_0x1a773d?this['selectedOverlayName']='MobileAdInGameHeader':_0x2bdefa<=_0x12b6e8?this['selectedOverlayName']='MobileAdInGameHeader2':_0x2bdefa<=_0x1beab8&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x5e8e7c){
var _0x3d2f87=setInterval(function(){
_0x5e8e7c--;
0x0>_0x5e8e7c&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x3d2f87));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x124cd6=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x442f68=_0x124cd6['MobileAdInGameFooter'],_0x8b505e=_0x442f68+_0x124cd6['MobileAdInGameFooter2'],_0x124cd6=_0x8b505e+_0x124cd6['MobileAdInGameFooter3'],_0x5b2a27=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x5b2a27);
_0x5b2a27<=_0x442f68?this['selectedOverlayName']='MobileAdInGameFooter':_0x5b2a27<=_0x8b505e?this['selectedOverlayName']='MobileAdInGameFooter2':_0x5b2a27<=_0x124cd6&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x185a92){
var _0x39a3a4=setInterval(function(){
_0x185a92--;
0x0>_0x185a92&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x39a3a4));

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
var _0x1f8181=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x1e0c63=_0x1f8181['MobileAdInGameEnd'],_0x176230=_0x1e0c63+_0x1f8181['MobileAdInGameEnd2'],_0x1f8181=_0x176230+_0x1f8181['MobileAdInGameEnd3'],_0x5caa08=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x5caa08);
_0x5caa08<=_0x1e0c63?this['selectedOverlayName']='MobileAdInGameEnd':_0x5caa08<=_0x176230?this['selectedOverlayName']='MobileAdInGameEnd2':_0x5caa08<=_0x1f8181&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x1ab80a){
var _0x4c67cd=_0x1ab80a,_0x2778a1=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x4c67cd+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x4c67cd--;
0x0>_0x4c67cd&&(clearInterval(_0x2778a1),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x40faa1,_0x37fc99){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x40faa1['document']?_0x37fc99(_0x40faa1,!0x0):function(_0xdedd23){
if(!_0xdedd23['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x37fc99(_0xdedd23);

}:_0x37fc99(_0x40faa1);

}('undefined'!=typeof window?window:this,function(_0xce29d5,_0x5010ff){
function _0x395cdc(_0x58cf54,_0xa1119a){
_0xa1119a=_0xa1119a||_0x3dd10e;
var _0x8fabf=_0xa1119a['createElement']('script');
_0x8fabf['text']=_0x58cf54;
_0xa1119a['head']['appendChild'](_0x8fabf)['parentNode']['removeChild'](_0x8fabf);

}function _0xad019d(_0x5c454b){
var _0x7f15df=!!_0x5c454b&&'length'in _0x5c454b&&_0x5c454b['length'],_0x4bbcd2=_0x57de0a['type'](_0x5c454b);
return'function'!==_0x4bbcd2&&!_0x57de0a['isWindow'](_0x5c454b)&&('array'===_0x4bbcd2||0x0===_0x7f15df||'number'==typeof _0x7f15df&&0x0<_0x7f15df&&_0x7f15df-0x1 in _0x5c454b);

}function _0x50290e(_0x99e17d,_0x2dea5b){
return _0x99e17d['nodeName']&&_0x99e17d['nodeName']['toLowerCase']()===_0x2dea5b['toLowerCase']();

}function _0x17f3e4(_0x4e571a,_0x19c212,_0x5785ef){
return _0x57de0a['isFunction'](_0x19c212)?_0x57de0a['grep'](_0x4e571a,function(_0x9cfa95,_0x306d7f){
return!!_0x19c212['call'](_0x9cfa95,_0x306d7f,_0x9cfa95)!==_0x5785ef;

}):_0x19c212['nodeType']?_0x57de0a['grep'](_0x4e571a,function(_0x145143){
return _0x145143===_0x19c212!==_0x5785ef;

}):'string'!=typeof _0x19c212?_0x57de0a['grep'](_0x4e571a,function(_0x5c25fe){
return-0x1<_0x3843bc['call'](_0x19c212,_0x5c25fe)!==_0x5785ef;

}):_0x1504e0['test'](_0x19c212)?_0x57de0a['filter'](_0x19c212,_0x4e571a,_0x5785ef):(_0x19c212=_0x57de0a['filter'](_0x19c212,_0x4e571a),_0x57de0a['grep'](_0x4e571a,function(_0x55484d){
return-0x1<_0x3843bc['call'](_0x19c212,_0x55484d)!==_0x5785ef&&0x1===_0x55484d['nodeType'];

}));

}function _0x17fb47(_0x366e0b,_0x3b47c7){
for(;
(_0x366e0b=_0x366e0b[_0x3b47c7])&&0x1!==_0x366e0b['nodeType'];
);
return _0x366e0b;

}function _0x3c938d(_0x5f1197){
return _0x5f1197;

}function _0x37ba31(_0x27ad25){
throw _0x27ad25;

}function _0x5287e1(_0x1aac4c,_0x3823e8,_0xf8a18a,_0x83c53e){
var _0x2a630d;
try{
_0x1aac4c&&_0x57de0a['isFunction'](_0x2a630d=_0x1aac4c['promise'])?_0x2a630d['call'](_0x1aac4c)['done'](_0x3823e8)['fail'](_0xf8a18a):_0x1aac4c&&_0x57de0a['isFunction'](_0x2a630d=_0x1aac4c['then'])?_0x2a630d['call'](_0x1aac4c,_0x3823e8,_0xf8a18a):_0x3823e8['apply'](void 0x0,[_0x1aac4c]['slice'](_0x83c53e));

}catch(_0x224e69){
_0xf8a18a['apply'](void 0x0,[_0x224e69]);

}
}function _0x4c6107(){
_0x3dd10e['removeEventListener']('DOMContentLoaded',_0x4c6107);
_0xce29d5['removeEventListener']('load',_0x4c6107);
_0x57de0a['ready']();

}function _0x3c2bce(){
this['expando']=_0x57de0a['expando']+_0x3c2bce['uid']++;

}function _0x447fd8(_0x46f257,_0x25f486,_0x45c4e4){
var _0x89866d;
if(void 0x0===_0x45c4e4&&0x1===_0x46f257['nodeType'])if(_0x89866d='data-'+_0x25f486['replace'](_0x58ce2c,'-$&')['toLowerCase'](),_0x45c4e4=_0x46f257['getAttribute'](_0x89866d),'string'==typeof _0x45c4e4){
try{
_0x45c4e4='true'===_0x45c4e4||'false'!==_0x45c4e4&&('null'===_0x45c4e4?null:_0x45c4e4===+_0x45c4e4+''?+_0x45c4e4:_0x33cd63['test'](_0x45c4e4)?JSON['parse'](_0x45c4e4):_0x45c4e4);

}catch(_0xdebefd){

}_0x5020c5['set'](_0x46f257,_0x25f486,_0x45c4e4);

}else _0x45c4e4=void 0x0;
return _0x45c4e4;

}function _0x4f31f5(_0x39d20e,_0xac63f4,_0x405863,_0x28e65f){
var _0x15a1f2,_0x57ff1a=0x1,_0x585c2a=0x14,_0x537505=_0x28e65f?function(){
return _0x28e65f['cur']();

}:function(){
return _0x57de0a['css'](_0x39d20e,_0xac63f4,'');

},_0x3de9ee=_0x537505(),_0x4818a1=_0x405863&&_0x405863[0x3]||(_0x57de0a['cssNumber'][_0xac63f4]?'':'px'),_0x5469c9=(_0x57de0a['cssNumber'][_0xac63f4]||'px'!==_0x4818a1&&+_0x3de9ee)&&_0x4075cf['exec'](_0x57de0a['css'](_0x39d20e,_0xac63f4));
if(_0x5469c9&&_0x5469c9[0x3]!==_0x4818a1){
_0x4818a1=_0x4818a1||_0x5469c9[0x3];
_0x405863=_0x405863||[];
_0x5469c9=+_0x3de9ee||0x1;
do _0x57ff1a=_0x57ff1a||'.5',_0x5469c9/=_0x57ff1a,_0x57de0a['style'](_0x39d20e,_0xac63f4,_0x5469c9+_0x4818a1);
while(_0x57ff1a!==(_0x57ff1a=_0x537505()/_0x3de9ee)&&0x1!==_0x57ff1a&&--_0x585c2a);

}return _0x405863&&(_0x5469c9=+_0x5469c9||+_0x3de9ee||0x0,_0x15a1f2=_0x405863[0x1]?_0x5469c9+(_0x405863[0x1]+0x1)*_0x405863[0x2]:+_0x405863[0x2],_0x28e65f&&(_0x28e65f['unit']=_0x4818a1,_0x28e65f['start']=_0x5469c9,_0x28e65f['end']=_0x15a1f2)),_0x15a1f2;

}function _0xc28f93(_0x39b83f,_0xf182f3){
for(var _0x5dae42,_0x177aec,_0x2da317=[],_0x3dbec2=0x0,_0x1e47b1=_0x39b83f['length'];
_0x3dbec2<_0x1e47b1;
_0x3dbec2++)if(_0x177aec=_0x39b83f[_0x3dbec2],_0x177aec['style'])if(_0x5dae42=_0x177aec['style']['display'],_0xf182f3){
if('none'===_0x5dae42&&(_0x2da317[_0x3dbec2]=_0x154e50['get'](_0x177aec,'display')||null,_0x2da317[_0x3dbec2]||(_0x177aec['style']['display']='')),''===_0x177aec['style']['display']&&_0x1bc2d7(_0x177aec)){
_0x5dae42=_0x2da317;
var _0xc4a8f0=_0x3dbec2,_0x585110,_0x51bf8b=void 0x0;
_0x585110=_0x177aec['ownerDocument'];
var _0x5acb85=_0x177aec['nodeName'];
_0x585110=(_0x177aec=_0x5bf569[_0x5acb85])?_0x177aec:(_0x51bf8b=_0x585110['body']['appendChild'](_0x585110['createElement'](_0x5acb85)),_0x177aec=_0x57de0a['css'](_0x51bf8b,'display'),_0x51bf8b['parentNode']['removeChild'](_0x51bf8b),'none'===_0x177aec&&(_0x177aec='block'),_0x5bf569[_0x5acb85]=_0x177aec,_0x177aec);
_0x5dae42[_0xc4a8f0]=_0x585110;

}
}else'none'!==_0x5dae42&&(_0x2da317[_0x3dbec2]='none',_0x154e50['set'](_0x177aec,'display',_0x5dae42));
for(_0x3dbec2=0x0;
_0x3dbec2<_0x1e47b1;
_0x3dbec2++)null!=_0x2da317[_0x3dbec2]&&(_0x39b83f[_0x3dbec2]['style']['display']=_0x2da317[_0x3dbec2]);
return _0x39b83f;

}function _0x41ab02(_0x4ff5e4,_0x243db4){
var _0x57ac44;
return _0x57ac44='undefined'!=typeof _0x4ff5e4['getElementsByTagName']?_0x4ff5e4['getElementsByTagName'](_0x243db4||'*'):'undefined'!=typeof _0x4ff5e4['querySelectorAll']?_0x4ff5e4['querySelectorAll'](_0x243db4||'*'):[],void 0x0===_0x243db4||_0x243db4&&_0x50290e(_0x4ff5e4,_0x243db4)?_0x57de0a['merge']([_0x4ff5e4],_0x57ac44):_0x57ac44;

}function _0x516390(_0x177d0a,_0x53de60){
for(var _0x51142d=0x0,_0x5c3e34=_0x177d0a['length'];
_0x51142d<_0x5c3e34;
_0x51142d++)_0x154e50['set'](_0x177d0a[_0x51142d],'globalEval',!_0x53de60||_0x154e50['get'](_0x53de60[_0x51142d],'globalEval'));

}function _0x4066be(_0x5073d0,_0x1282cb,_0x2436f5,_0x3d5ad5,_0x265576){
for(var _0xb2c021,_0xcae5d,_0x5ee82f,_0x346271,_0x599810=_0x1282cb['createDocumentFragment'](),_0x1933c9=[],_0x3b10f3=0x0,_0x2e49ab=_0x5073d0['length'];
_0x3b10f3<_0x2e49ab;
_0x3b10f3++)if(_0xb2c021=_0x5073d0[_0x3b10f3],_0xb2c021||0x0===_0xb2c021)if('object'===_0x57de0a['type'](_0xb2c021))_0x57de0a['merge'](_0x1933c9,_0xb2c021['nodeType']?[_0xb2c021]:_0xb2c021);
else if(_0x35b45a['test'](_0xb2c021)){
_0xcae5d=_0xcae5d||_0x599810['appendChild'](_0x1282cb['createElement']('div'));
_0x5ee82f=(_0x918f44['exec'](_0xb2c021)||['',''])[0x1]['toLowerCase']();
_0x5ee82f=_0x758f47[_0x5ee82f]||_0x758f47['_default'];
_0xcae5d['innerHTML']=_0x5ee82f[0x1]+_0x57de0a['htmlPrefilter'](_0xb2c021)+_0x5ee82f[0x2];
for(_0x5ee82f=_0x5ee82f[0x0];
_0x5ee82f--;
)_0xcae5d=_0xcae5d['lastChild'];
_0x57de0a['merge'](_0x1933c9,_0xcae5d['childNodes']);
_0xcae5d=_0x599810['firstChild'];
_0xcae5d['textContent']='';

}else _0x1933c9['push'](_0x1282cb['createTextNode'](_0xb2c021));
_0x599810['textContent']='';
for(_0x3b10f3=0x0;
_0xb2c021=_0x1933c9[_0x3b10f3++];
)if(_0x3d5ad5&&-0x1<_0x57de0a['inArray'](_0xb2c021,_0x3d5ad5))_0x265576&&_0x265576['push'](_0xb2c021);
else if(_0x346271=_0x57de0a['contains'](_0xb2c021['ownerDocument'],_0xb2c021),_0xcae5d=_0x41ab02(_0x599810['appendChild'](_0xb2c021),'script'),_0x346271&&_0x516390(_0xcae5d),_0x2436f5)for(_0x5ee82f=0x0;
_0xb2c021=_0xcae5d[_0x5ee82f++];
)_0x4b98f5['test'](_0xb2c021['type']||'')&&_0x2436f5['push'](_0xb2c021);
return _0x599810;

}function _0x4e15e9(){
return!0x0;

}function _0x133550(){
return!0x1;

}function _0x565ca6(){
try{
return _0x3dd10e['activeElement'];

}catch(_0x417d8f){

}
}function _0x3c97aa(_0x453b1b,_0x12ecbc,_0x4f0dd4,_0x36d629,_0x857a66,_0x43381a){
var _0x15ad21,_0x4329f5;
if('object'==typeof _0x12ecbc){
'string'!=typeof _0x4f0dd4&&(_0x36d629=_0x36d629||_0x4f0dd4,_0x4f0dd4=void 0x0);
for(_0x4329f5 in _0x12ecbc)_0x3c97aa(_0x453b1b,_0x4329f5,_0x4f0dd4,_0x36d629,_0x12ecbc[_0x4329f5],_0x43381a);
return _0x453b1b;

}if(null==_0x36d629&&null==_0x857a66?(_0x857a66=_0x4f0dd4,_0x36d629=_0x4f0dd4=void 0x0):null==_0x857a66&&('string'==typeof _0x4f0dd4?(_0x857a66=_0x36d629,_0x36d629=void 0x0):(_0x857a66=_0x36d629,_0x36d629=_0x4f0dd4,_0x4f0dd4=void 0x0)),!0x1===_0x857a66)_0x857a66=_0x133550;
else if(!_0x857a66)return _0x453b1b;
return 0x1===_0x43381a&&(_0x15ad21=_0x857a66,_0x857a66=function(_0x72a738){
return _0x57de0a()['off'](_0x72a738),_0x15ad21['apply'](this,arguments);

},_0x857a66['guid']=_0x15ad21['guid']||(_0x15ad21['guid']=_0x57de0a['guid']++)),_0x453b1b['each'](function(){
_0x57de0a['event']['add'](this,_0x12ecbc,_0x857a66,_0x36d629,_0x4f0dd4);

});

}function _0x4afae8(_0x4f24ff,_0x3fbf6d){
return _0x50290e(_0x4f24ff,'table')&&_0x50290e(0xb!==_0x3fbf6d['nodeType']?_0x3fbf6d:_0x3fbf6d['firstChild'],'tr')?_0x57de0a('>tbody',_0x4f24ff)[0x0]||_0x4f24ff:_0x4f24ff;

}function _0x397b31(_0x4cb352){
return _0x4cb352['type']=(null!==_0x4cb352['getAttribute']('type'))+'/'+_0x4cb352['type'],_0x4cb352;

}function _0x48c861(_0x38e1c0){
var _0x2b8896=_0x1d7caa['exec'](_0x38e1c0['type']);
return _0x2b8896?_0x38e1c0['type']=_0x2b8896[0x1]:_0x38e1c0['removeAttribute']('type'),_0x38e1c0;

}function _0x4a6bc5(_0x353a6a,_0x109a6e){
var _0x43bd2c,_0x232779,_0x5584b9,_0x10581c,_0x4ff9a1,_0x26f98a;
if(0x1===_0x109a6e['nodeType']){
if(_0x154e50['hasData'](_0x353a6a)&&(_0x43bd2c=_0x154e50['access'](_0x353a6a),_0x232779=_0x154e50['set'](_0x109a6e,_0x43bd2c),_0x26f98a=_0x43bd2c['events']))for(_0x5584b9 in(delete _0x232779['handle'],_0x232779['events']={

},_0x26f98a)){
_0x43bd2c=0x0;
for(_0x232779=_0x26f98a[_0x5584b9]['length'];
_0x43bd2c<_0x232779;
_0x43bd2c++)_0x57de0a['event']['add'](_0x109a6e,_0x5584b9,_0x26f98a[_0x5584b9][_0x43bd2c]);

}_0x5020c5['hasData'](_0x353a6a)&&(_0x10581c=_0x5020c5['access'](_0x353a6a),_0x4ff9a1=_0x57de0a['extend']({

},_0x10581c),_0x5020c5['set'](_0x109a6e,_0x4ff9a1));

}
}function _0xf7354b(_0x301539,_0x302d54,_0x212ce7,_0x4d795b){
_0x302d54=_0x8d03da['apply']([],_0x302d54);
var _0x1a2312,_0x470ff5,_0x588083,_0x4c67a5,_0x36524f=0x0,_0x4ce296=_0x301539['length'],_0x40aabf=_0x4ce296-0x1,_0x1c6d49=_0x302d54[0x0],_0x4f5681=_0x57de0a['isFunction'](_0x1c6d49);
if(_0x4f5681||0x1<_0x4ce296&&'string'==typeof _0x1c6d49&&!_0x115066['checkClone']&&_0x17ff9b['test'](_0x1c6d49))return _0x301539['each'](function(_0x5801b3){
var _0xbbf85=_0x301539['eq'](_0x5801b3);
_0x4f5681&&(_0x302d54[0x0]=_0x1c6d49['call'](this,_0x5801b3,_0xbbf85['html']()));
_0xf7354b(_0xbbf85,_0x302d54,_0x212ce7,_0x4d795b);

});
if(_0x4ce296&&(_0x1a2312=_0x4066be(_0x302d54,_0x301539[0x0]['ownerDocument'],!0x1,_0x301539,_0x4d795b),_0x470ff5=_0x1a2312['firstChild'],0x1===_0x1a2312['childNodes']['length']&&(_0x1a2312=_0x470ff5),_0x470ff5||_0x4d795b)){
_0x470ff5=_0x57de0a['map'](_0x41ab02(_0x1a2312,'script'),_0x397b31);
for(_0x588083=_0x470ff5['length'];
_0x36524f<_0x4ce296;
_0x36524f++)_0x4c67a5=_0x1a2312,_0x36524f!==_0x40aabf&&(_0x4c67a5=_0x57de0a['clone'](_0x4c67a5,!0x0,!0x0),_0x588083&&_0x57de0a['merge'](_0x470ff5,_0x41ab02(_0x4c67a5,'script'))),_0x212ce7['call'](_0x301539[_0x36524f],_0x4c67a5,_0x36524f);
if(_0x588083){
_0x1a2312=_0x470ff5[_0x470ff5['length']-0x1]['ownerDocument'];
_0x57de0a['map'](_0x470ff5,_0x48c861);
for(_0x36524f=0x0;
_0x36524f<_0x588083;
_0x36524f++)_0x4c67a5=_0x470ff5[_0x36524f],_0x4b98f5['test'](_0x4c67a5['type']||'')&&!_0x154e50['access'](_0x4c67a5,'globalEval')&&_0x57de0a['contains'](_0x1a2312,_0x4c67a5)&&(_0x4c67a5['src']?_0x57de0a['_evalUrl']&&_0x57de0a['_evalUrl'](_0x4c67a5['src']):_0x395cdc(_0x4c67a5['textContent']['replace'](_0x1bd551,''),_0x1a2312));

}
}return _0x301539;

}function _0x5bddf7(_0x1483e0,_0x1aaa12,_0x2a58e7){
for(var _0x58b3c0=_0x1aaa12?_0x57de0a['filter'](_0x1aaa12,_0x1483e0):_0x1483e0,_0x54dfb1=0x0;
null!=(_0x1aaa12=_0x58b3c0[_0x54dfb1]);
_0x54dfb1++)_0x2a58e7||0x1!==_0x1aaa12['nodeType']||_0x57de0a['cleanData'](_0x41ab02(_0x1aaa12)),_0x1aaa12['parentNode']&&(_0x2a58e7&&_0x57de0a['contains'](_0x1aaa12['ownerDocument'],_0x1aaa12)&&_0x516390(_0x41ab02(_0x1aaa12,'script')),_0x1aaa12['parentNode']['removeChild'](_0x1aaa12));
return _0x1483e0;

}function _0x5333ee(_0xc6ec55,_0x4f611f,_0x3ea9f0){
var _0x141665,_0x307109,_0x4ae5b6,_0x2b660d,_0x42c5b7=_0xc6ec55['style'];
return _0x3ea9f0=_0x3ea9f0||_0xb076fc(_0xc6ec55),_0x3ea9f0&&(_0x2b660d=_0x3ea9f0['getPropertyValue'](_0x4f611f)||_0x3ea9f0[_0x4f611f],''!==_0x2b660d||_0x57de0a['contains'](_0xc6ec55['ownerDocument'],_0xc6ec55)||(_0x2b660d=_0x57de0a['style'](_0xc6ec55,_0x4f611f)),!_0x115066['pixelMarginRight']()&&_0x1bfdaf['test'](_0x2b660d)&&_0x39f6c4['test'](_0x4f611f)&&(_0x141665=_0x42c5b7['width'],_0x307109=_0x42c5b7['minWidth'],_0x4ae5b6=_0x42c5b7['maxWidth'],_0x42c5b7['minWidth']=_0x42c5b7['maxWidth']=_0x42c5b7['width']=_0x2b660d,_0x2b660d=_0x3ea9f0['width'],_0x42c5b7['width']=_0x141665,_0x42c5b7['minWidth']=_0x307109,_0x42c5b7['maxWidth']=_0x4ae5b6)),void 0x0!==_0x2b660d?_0x2b660d+'':_0x2b660d;

}function _0x4ae931(_0x4cccdc,_0x204c85){
return{
'get':function(){
return _0x4cccdc()?void delete this['get']:(this['get']=_0x204c85)['apply'](this,arguments);

}
};

}function _0x430045(_0x38af84){
var _0x986136=_0x57de0a['cssProps'][_0x38af84];
if(!_0x986136){
var _0x986136=_0x57de0a['cssProps'],_0xa4e09c;
_0x27df33:if(_0xa4e09c=_0x38af84,!(_0xa4e09c in _0x45cfbb)){
for(var _0x10a87e=_0xa4e09c[0x0]['toUpperCase']()+_0xa4e09c['slice'](0x1),_0x343a22=_0x159c6e['length'];
_0x343a22--;
)if(_0xa4e09c=_0x159c6e[_0x343a22]+_0x10a87e,_0xa4e09c in _0x45cfbb)break _0x27df33;
_0xa4e09c=void 0x0;

}_0x986136=_0x986136[_0x38af84]=_0xa4e09c||_0x38af84;

}return _0x986136;

}function _0x6d512b(_0x3c3f1b,_0x49ae36,_0x587fd4){
return(_0x3c3f1b=_0x4075cf['exec'](_0x49ae36))?Math['max'](0x0,_0x3c3f1b[0x2]-(_0x587fd4||0x0))+(_0x3c3f1b[0x3]||'px'):_0x49ae36;

}function _0x27e91a(_0x5c47a0,_0x44c401,_0x54b2bb,_0x3a1619,_0x5dc4e2){
var _0x1d8d48=0x0;
for(_0x44c401=_0x54b2bb===(_0x3a1619?'border':'content')?0x4:'width'===_0x44c401?0x1:0x0;
0x4>_0x44c401;
_0x44c401+=0x2)'margin'===_0x54b2bb&&(_0x1d8d48+=_0x57de0a['css'](_0x5c47a0,_0x54b2bb+_0x474deb[_0x44c401],!0x0,_0x5dc4e2)),_0x3a1619?('content'===_0x54b2bb&&(_0x1d8d48-=_0x57de0a['css'](_0x5c47a0,'padding'+_0x474deb[_0x44c401],!0x0,_0x5dc4e2)),'margin'!==_0x54b2bb&&(_0x1d8d48-=_0x57de0a['css'](_0x5c47a0,'border'+_0x474deb[_0x44c401]+'Width',!0x0,_0x5dc4e2))):(_0x1d8d48+=_0x57de0a['css'](_0x5c47a0,'padding'+_0x474deb[_0x44c401],!0x0,_0x5dc4e2),'padding'!==_0x54b2bb&&(_0x1d8d48+=_0x57de0a['css'](_0x5c47a0,'border'+_0x474deb[_0x44c401]+'Width',!0x0,_0x5dc4e2)));
return _0x1d8d48;

}function _0x3fcc0a(_0x274182,_0x16b00a,_0x37c037){
var _0x1d83c4,_0x42e00d=_0xb076fc(_0x274182),_0x33e8f2=_0x5333ee(_0x274182,_0x16b00a,_0x42e00d),_0x2c87a1='border-box'===_0x57de0a['css'](_0x274182,'boxSizing',!0x1,_0x42e00d);
return _0x1bfdaf['test'](_0x33e8f2)?_0x33e8f2:(_0x1d83c4=_0x2c87a1&&(_0x115066['boxSizingReliable']()||_0x33e8f2===_0x274182['style'][_0x16b00a]),'auto'===_0x33e8f2&&(_0x33e8f2=_0x274182['offset'+_0x16b00a[0x0]['toUpperCase']()+_0x16b00a['slice'](0x1)]),_0x33e8f2=parseFloat(_0x33e8f2)||0x0,_0x33e8f2+_0x27e91a(_0x274182,_0x16b00a,_0x37c037||(_0x2c87a1?'border':'content'),_0x1d83c4,_0x42e00d)+'px');

}function _0x419d12(_0x1ad2a7,_0x459c49,_0x4c2030,_0x7947b,_0x388de0){
return new _0x419d12['prototype']['init'](_0x1ad2a7,_0x459c49,_0x4c2030,_0x7947b,_0x388de0);

}function _0x593ae8(){
_0x7942c6&&(!0x1===_0x3dd10e['hidden']&&_0xce29d5['requestAnimationFrame']?_0xce29d5['requestAnimationFrame'](_0x593ae8):_0xce29d5['setTimeout'](_0x593ae8,_0x57de0a['fx']['interval']),_0x57de0a['fx']['tick']());

}function _0x551589(){
return _0xce29d5['setTimeout'](function(){
_0xfe359e=void 0x0;

}),_0xfe359e=_0x57de0a['now']();

}function _0x5167fb(_0x12c31a,_0x57d7ee){
var _0x576171,_0x4c3da7=0x0,_0x170766={
'height':_0x12c31a
};
for(_0x57d7ee=_0x57d7ee?0x1:0x0;
0x4>_0x4c3da7;
_0x4c3da7+=0x2-_0x57d7ee)_0x576171=_0x474deb[_0x4c3da7],_0x170766['margin'+_0x576171]=_0x170766['padding'+_0x576171]=_0x12c31a;
return _0x57d7ee&&(_0x170766['opacity']=_0x170766['width']=_0x12c31a),_0x170766;

}function _0x5d5987(_0x343436,_0x3c2602,_0xef6428){
for(var _0x53e445,_0x2bd776=(_0x2e9200['tweeners'][_0x3c2602]||[])['concat'](_0x2e9200['tweeners']['*']),_0x1685a3=0x0,_0x31ccb0=_0x2bd776['length'];
_0x1685a3<_0x31ccb0;
_0x1685a3++)if(_0x53e445=_0x2bd776[_0x1685a3]['call'](_0xef6428,_0x3c2602,_0x343436))return _0x53e445;

}function _0x2e9200(_0x218295,_0x1f7cb6,_0x58777c){
var _0x5f5fa3,_0xa0c577,_0x3ea906=0x0,_0x594ab2=_0x2e9200['prefilters']['length'],_0x57fe71=_0x57de0a['Deferred']()['always'](function(){
delete _0x4f95df['elem'];

}),_0x4f95df=function(){
if(_0xa0c577)return!0x1;
for(var _0x521d5d=_0xfe359e||_0x551589(),_0x521d5d=Math['max'](0x0,_0x4883a6['startTime']+_0x4883a6['duration']-_0x521d5d),_0x1bc49d=0x1-(_0x521d5d/_0x4883a6['duration']||0x0),_0x2513e3=0x0,_0x29348a=_0x4883a6['tweens']['length'];
_0x2513e3<_0x29348a;
_0x2513e3++)_0x4883a6['tweens'][_0x2513e3]['run'](_0x1bc49d);
return _0x57fe71['notifyWith'](_0x218295,[_0x4883a6,_0x1bc49d,_0x521d5d]),0x1>_0x1bc49d&&_0x29348a?_0x521d5d:(_0x29348a||_0x57fe71['notifyWith'](_0x218295,[_0x4883a6,0x1,0x0]),_0x57fe71['resolveWith'](_0x218295,[_0x4883a6]),!0x1);

},_0x4883a6=_0x57fe71['promise']({
'elem':_0x218295,'props':_0x57de0a['extend']({

},_0x1f7cb6),'opts':_0x57de0a['extend'](!0x0,{
'specialEasing':{

},'easing':_0x57de0a['easing']['_default']
},_0x58777c),'originalProperties':_0x1f7cb6,'originalOptions':_0x58777c,'startTime':_0xfe359e||_0x551589(),'duration':_0x58777c['duration'],'tweens':[],'createTween':function(_0x1fe1b6,_0x25abd0){
var _0x188936=_0x57de0a['Tween'](_0x218295,_0x4883a6['opts'],_0x1fe1b6,_0x25abd0,_0x4883a6['opts']['specialEasing'][_0x1fe1b6]||_0x4883a6['opts']['easing']);
return _0x4883a6['tweens']['push'](_0x188936),_0x188936;

},'stop':function(_0x16df22){
var _0x3a5ff4=0x0,_0x3077da=_0x16df22?_0x4883a6['tweens']['length']:0x0;
if(_0xa0c577)return this;
for(_0xa0c577=!0x0;
_0x3a5ff4<_0x3077da;
_0x3a5ff4++)_0x4883a6['tweens'][_0x3a5ff4]['run'](0x1);
return _0x16df22?(_0x57fe71['notifyWith'](_0x218295,[_0x4883a6,0x1,0x0]),_0x57fe71['resolveWith'](_0x218295,[_0x4883a6,_0x16df22])):_0x57fe71['rejectWith'](_0x218295,[_0x4883a6,_0x16df22]),this;

}
});
_0x1f7cb6=_0x4883a6['props'];
_0x58777c=_0x4883a6['opts']['specialEasing'];
var _0x43de01,_0x1a8f76,_0x29a237,_0x133ed1;
for(_0x5f5fa3 in _0x1f7cb6)if(_0x43de01=_0x57de0a['camelCase'](_0x5f5fa3),_0x1a8f76=_0x58777c[_0x43de01],_0x29a237=_0x1f7cb6[_0x5f5fa3],Array['isArray'](_0x29a237)&&(_0x1a8f76=_0x29a237[0x1],_0x29a237=_0x1f7cb6[_0x5f5fa3]=_0x29a237[0x0]),_0x5f5fa3!==_0x43de01&&(_0x1f7cb6[_0x43de01]=_0x29a237,delete _0x1f7cb6[_0x5f5fa3]),_0x133ed1=_0x57de0a['cssHooks'][_0x43de01],_0x133ed1&&'expand'in _0x133ed1)for(_0x5f5fa3 in(_0x29a237=_0x133ed1['expand'](_0x29a237),delete _0x1f7cb6[_0x43de01],_0x29a237))_0x5f5fa3 in _0x1f7cb6||(_0x1f7cb6[_0x5f5fa3]=_0x29a237[_0x5f5fa3],_0x58777c[_0x5f5fa3]=_0x1a8f76);
else _0x58777c[_0x43de01]=_0x1a8f76;
for(;
_0x3ea906<_0x594ab2;
_0x3ea906++)if(_0x5f5fa3=_0x2e9200['prefilters'][_0x3ea906]['call'](_0x4883a6,_0x218295,_0x1f7cb6,_0x4883a6['opts']))return _0x57de0a['isFunction'](_0x5f5fa3['stop'])&&(_0x57de0a['_queueHooks'](_0x4883a6['elem'],_0x4883a6['opts']['queue'])['stop']=_0x57de0a['proxy'](_0x5f5fa3['stop'],_0x5f5fa3)),_0x5f5fa3;
return _0x57de0a['map'](_0x1f7cb6,_0x5d5987,_0x4883a6),_0x57de0a['isFunction'](_0x4883a6['opts']['start'])&&_0x4883a6['opts']['start']['call'](_0x218295,_0x4883a6),_0x4883a6['progress'](_0x4883a6['opts']['progress'])['done'](_0x4883a6['opts']['done'],_0x4883a6['opts']['complete'])['fail'](_0x4883a6['opts']['fail'])['always'](_0x4883a6['opts']['always']),_0x57de0a['fx']['timer'](_0x57de0a['extend'](_0x4f95df,{
'elem':_0x218295,'anim':_0x4883a6,'queue':_0x4883a6['opts']['queue']
})),_0x4883a6;

}function _0x283e4a(_0x446d37){
return(_0x446d37['match'](_0xe3163f)||[])['join']('\x20');

}function _0x568172(_0x4ce35d){
return _0x4ce35d['getAttribute']&&_0x4ce35d['getAttribute']('class')||'';

}function _0x54251e(_0x2792e7,_0x104dc1,_0x4a492d,_0x7aa52d){
var _0x51c0a9;
if(Array['isArray'](_0x104dc1))_0x57de0a['each'](_0x104dc1,function(_0x284dab,_0x2823b3){
_0x4a492d||_0x33ff15['test'](_0x2792e7)?_0x7aa52d(_0x2792e7,_0x2823b3):_0x54251e(_0x2792e7+'['+('object'==typeof _0x2823b3&&null!=_0x2823b3?_0x284dab:'')+']',_0x2823b3,_0x4a492d,_0x7aa52d);

});
else if(_0x4a492d||'object'!==_0x57de0a['type'](_0x104dc1))_0x7aa52d(_0x2792e7,_0x104dc1);
else for(_0x51c0a9 in _0x104dc1)_0x54251e(_0x2792e7+'['+_0x51c0a9+']',_0x104dc1[_0x51c0a9],_0x4a492d,_0x7aa52d);

}function _0x5d26a1(_0x18c799){
return function(_0x4c4f4e,_0x56f909){
'string'!=typeof _0x4c4f4e&&(_0x56f909=_0x4c4f4e,_0x4c4f4e='*');
var _0x5d344f,_0x4df8da=0x0,_0x91cdc6=_0x4c4f4e['toLowerCase']()['match'](_0xe3163f)||[];
if(_0x57de0a['isFunction'](_0x56f909))for(;
_0x5d344f=_0x91cdc6[_0x4df8da++];
)'+'===_0x5d344f[0x0]?(_0x5d344f=_0x5d344f['slice'](0x1)||'*',(_0x18c799[_0x5d344f]=_0x18c799[_0x5d344f]||[])['unshift'](_0x56f909)):(_0x18c799[_0x5d344f]=_0x18c799[_0x5d344f]||[])['push'](_0x56f909);

};

}function _0x446ed1(_0x4f8d66,_0x33eba6,_0x3323d9,_0x55282c){
function _0x313d74(_0x4a49a7){
var _0x4aaaa6;
return _0xeacba5[_0x4a49a7]=!0x0,_0x57de0a['each'](_0x4f8d66[_0x4a49a7]||[],function(_0x465940,_0x473249){
var _0x299a8e=_0x473249(_0x33eba6,_0x3323d9,_0x55282c);
return'string'!=typeof _0x299a8e||_0xfbab2e||_0xeacba5[_0x299a8e]?_0xfbab2e?!(_0x4aaaa6=_0x299a8e):void 0x0:(_0x33eba6['dataTypes']['unshift'](_0x299a8e),_0x313d74(_0x299a8e),!0x1);

}),_0x4aaaa6;

}var _0xeacba5={

},_0xfbab2e=_0x4f8d66===_0x175883;
return _0x313d74(_0x33eba6['dataTypes'][0x0])||!_0xeacba5['*']&&_0x313d74('*');

}function _0x9ec875(_0x59a515,_0x4263a8){
var _0x2aa0d4,_0x539979,_0x2eb17e=_0x57de0a['ajaxSettings']['flatOptions']||{

};
for(_0x2aa0d4 in _0x4263a8)void 0x0!==_0x4263a8[_0x2aa0d4]&&((_0x2eb17e[_0x2aa0d4]?_0x59a515:_0x539979||(_0x539979={

}))[_0x2aa0d4]=_0x4263a8[_0x2aa0d4]);
return _0x539979&&_0x57de0a['extend'](!0x0,_0x59a515,_0x539979),_0x59a515;

}var _0x2247af=[],_0x3dd10e=_0xce29d5['document'],_0x3779b1=Object['getPrototypeOf'],_0x1fe0f3=_0x2247af['slice'],_0x8d03da=_0x2247af['concat'],_0x241135=_0x2247af['push'],_0x3843bc=_0x2247af['indexOf'],_0x138213={

},_0x8c59e3=_0x138213['toString'],_0x49ccd7=_0x138213['hasOwnProperty'],_0x24b9cb=_0x49ccd7['toString'],_0x56675a=_0x24b9cb['call'](Object),_0x115066={

},_0x57de0a=function(_0x30e874,_0x255d45){
return new _0x57de0a['fn']['init'](_0x30e874,_0x255d45);

},_0x3659f4=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x42f949=/^-ms-/,_0x44d629=/-([a-z])/g,_0xa0635=function(_0x359710,_0x43ca1b){
return _0x43ca1b['toUpperCase']();

};
_0x57de0a['fn']=_0x57de0a['prototype']={
'jquery':'3.2.1','constructor':_0x57de0a,'length':0x0,'toArray':function(){
return _0x1fe0f3['call'](this);

},'get':function(_0x494f22){
return null==_0x494f22?_0x1fe0f3['call'](this):0x0>_0x494f22?this[_0x494f22+this['length']]:this[_0x494f22];

},'pushStack':function(_0x55b65b){
_0x55b65b=_0x57de0a['merge'](this['constructor'](),_0x55b65b);
return _0x55b65b['prevObject']=this,_0x55b65b;

},'each':function(_0x384e58){
return _0x57de0a['each'](this,_0x384e58);

},'map':function(_0x40f587){
return this['pushStack'](_0x57de0a['map'](this,function(_0x195bc3,_0xc1f34b){
return _0x40f587['call'](_0x195bc3,_0xc1f34b,_0x195bc3);

}));

},'slice':function(){
return this['pushStack'](_0x1fe0f3['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x870133){
var _0x567166=this['length'];
_0x870133=+_0x870133+(0x0>_0x870133?_0x567166:0x0);
return this['pushStack'](0x0<=_0x870133&&_0x870133<_0x567166?[this[_0x870133]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x241135,'sort':_0x2247af['sort'],'splice':_0x2247af['splice']
};
_0x57de0a['extend']=_0x57de0a['fn']['extend']=function(){
var _0x78cb31,_0x1f0c0e,_0x57ac05,_0x3bdf48,_0x5183e2,_0x36c0bf,_0x2f77be=arguments[0x0]||{

},_0xe560fd=0x1,_0x440d35=arguments['length'],_0x51b18b=!0x1;
'boolean'==typeof _0x2f77be&&(_0x51b18b=_0x2f77be,_0x2f77be=arguments[_0xe560fd]||{

},_0xe560fd++);
'object'==typeof _0x2f77be||_0x57de0a['isFunction'](_0x2f77be)||(_0x2f77be={

});
for(_0xe560fd===_0x440d35&&(_0x2f77be=this,_0xe560fd--);
_0xe560fd<_0x440d35;
_0xe560fd++)if(null!=(_0x78cb31=arguments[_0xe560fd]))for(_0x1f0c0e in _0x78cb31)_0x57ac05=_0x2f77be[_0x1f0c0e],_0x3bdf48=_0x78cb31[_0x1f0c0e],_0x2f77be!==_0x3bdf48&&(_0x51b18b&&_0x3bdf48&&(_0x57de0a['isPlainObject'](_0x3bdf48)||(_0x5183e2=Array['isArray'](_0x3bdf48)))?(_0x5183e2?(_0x5183e2=!0x1,_0x36c0bf=_0x57ac05&&Array['isArray'](_0x57ac05)?_0x57ac05:[]):_0x36c0bf=_0x57ac05&&_0x57de0a['isPlainObject'](_0x57ac05)?_0x57ac05:{

},_0x2f77be[_0x1f0c0e]=_0x57de0a['extend'](_0x51b18b,_0x36c0bf,_0x3bdf48)):void 0x0!==_0x3bdf48&&(_0x2f77be[_0x1f0c0e]=_0x3bdf48));
return _0x2f77be;

};
_0x57de0a['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x26dc14){
throw Error(_0x26dc14);

},'noop':function(){

},'isFunction':function(_0x5790c1){
return'function'===_0x57de0a['type'](_0x5790c1);

},'isWindow':function(_0x267990){
return null!=_0x267990&&_0x267990===_0x267990['window'];

},'isNumeric':function(_0x5361cd){
var _0x4333b6=_0x57de0a['type'](_0x5361cd);
return('number'===_0x4333b6||'string'===_0x4333b6)&&!isNaN(_0x5361cd-parseFloat(_0x5361cd));

},'isPlainObject':function(_0x49f712){
var _0x441e87,_0x1a79ff;
return!(!_0x49f712||'[object\x20Object]'!==_0x8c59e3['call'](_0x49f712))&&(!(_0x441e87=_0x3779b1(_0x49f712))||(_0x1a79ff=_0x49ccd7['call'](_0x441e87,'constructor')&&_0x441e87['constructor'],'function'==typeof _0x1a79ff&&_0x24b9cb['call'](_0x1a79ff)===_0x56675a));

},'isEmptyObject':function(_0x4c8dd3){
for(var _0x286650 in _0x4c8dd3)return!0x1;
return!0x0;

},'type':function(_0x3e51f0){
return null==_0x3e51f0?_0x3e51f0+'':'object'==typeof _0x3e51f0||'function'==typeof _0x3e51f0?_0x138213[_0x8c59e3['call'](_0x3e51f0)]||'object':typeof _0x3e51f0;

},'globalEval':function(_0x54eb74){
_0x395cdc(_0x54eb74);

},'camelCase':function(_0x5b9b30){
return _0x5b9b30['replace'](_0x42f949,'ms-')['replace'](_0x44d629,_0xa0635);

},'each':function(_0x97c09a,_0x2d0afb){
var _0x21c126,_0x230516=0x0;
if(_0xad019d(_0x97c09a))for(_0x21c126=_0x97c09a['length'];
_0x230516<_0x21c126&&!0x1!==_0x2d0afb['call'](_0x97c09a[_0x230516],_0x230516,_0x97c09a[_0x230516]);
_0x230516++);
else for(_0x230516 in _0x97c09a)if(!0x1===_0x2d0afb['call'](_0x97c09a[_0x230516],_0x230516,_0x97c09a[_0x230516]))break;
return _0x97c09a;

},'trim':function(_0x1c19f7){
return null==_0x1c19f7?'':(_0x1c19f7+'')['replace'](_0x3659f4,'');

},'makeArray':function(_0xb12460,_0x5bc771){
var _0x2357ac=_0x5bc771||[];
return null!=_0xb12460&&(_0xad019d(Object(_0xb12460))?_0x57de0a['merge'](_0x2357ac,'string'==typeof _0xb12460?[_0xb12460]:_0xb12460):_0x241135['call'](_0x2357ac,_0xb12460)),_0x2357ac;

},'inArray':function(_0x29ce1b,_0x588a39,_0x85905b){
return null==_0x588a39?-0x1:_0x3843bc['call'](_0x588a39,_0x29ce1b,_0x85905b);

},'merge':function(_0xb2a6d5,_0x1d5dec){
for(var _0x16bff0=+_0x1d5dec['length'],_0x2c2fe2=0x0,_0x16d3f7=_0xb2a6d5['length'];
_0x2c2fe2<_0x16bff0;
_0x2c2fe2++)_0xb2a6d5[_0x16d3f7++]=_0x1d5dec[_0x2c2fe2];
return _0xb2a6d5['length']=_0x16d3f7,_0xb2a6d5;

},'grep':function(_0x49a989,_0x4850dd,_0x339968){
for(var _0xb2aae1=[],_0x280ecb=0x0,_0x5c5ead=_0x49a989['length'],_0xce34e1=!_0x339968;
_0x280ecb<_0x5c5ead;
_0x280ecb++)_0x339968=!_0x4850dd(_0x49a989[_0x280ecb],_0x280ecb),_0x339968!==_0xce34e1&&_0xb2aae1['push'](_0x49a989[_0x280ecb]);
return _0xb2aae1;

},'map':function(_0x1406ea,_0x2ba304,_0x2e67a2){
var _0x551184,_0x5bf91b,_0x258dde=0x0,_0x5e27d1=[];
if(_0xad019d(_0x1406ea))for(_0x551184=_0x1406ea['length'];
_0x258dde<_0x551184;
_0x258dde++)_0x5bf91b=_0x2ba304(_0x1406ea[_0x258dde],_0x258dde,_0x2e67a2),null!=_0x5bf91b&&_0x5e27d1['push'](_0x5bf91b);
else for(_0x258dde in _0x1406ea)_0x5bf91b=_0x2ba304(_0x1406ea[_0x258dde],_0x258dde,_0x2e67a2),null!=_0x5bf91b&&_0x5e27d1['push'](_0x5bf91b);
return _0x8d03da['apply']([],_0x5e27d1);

},'guid':0x1,'proxy':function(_0x4d74eb,_0x20514a){
var _0x156420,_0x5ef97c,_0x2231e6;
if('string'==typeof _0x20514a&&(_0x156420=_0x4d74eb[_0x20514a],_0x20514a=_0x4d74eb,_0x4d74eb=_0x156420),_0x57de0a['isFunction'](_0x4d74eb))return _0x5ef97c=_0x1fe0f3['call'](arguments,0x2),_0x2231e6=function(){
return _0x4d74eb['apply'](_0x20514a||this,_0x5ef97c['concat'](_0x1fe0f3['call'](arguments)));

},_0x2231e6['guid']=_0x4d74eb['guid']=_0x4d74eb['guid']||_0x57de0a['guid']++,_0x2231e6;

},'now':Date['now'],'support':_0x115066
});
'function'==typeof Symbol&&(_0x57de0a['fn'][Symbol['iterator']]=_0x2247af[Symbol['iterator']]);
_0x57de0a['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x58a160,_0x333e16){
_0x138213['[object\x20'+_0x333e16+']']=_0x333e16['toLowerCase']();

});
var _0x44c3a0,_0x59462d=_0xce29d5,_0x316797=function(_0x5a8471,_0x9b706,_0x2a151d,_0x56005c){
var _0x2807ba,_0x2a638d,_0x5e6bf1,_0x54d37a,_0xf74a5b,_0x13fb60=_0x9b706&&_0x9b706['ownerDocument'],_0x393e0a=_0x9b706?_0x9b706['nodeType']:0x9;
if(_0x2a151d=_0x2a151d||[],'string'!=typeof _0x5a8471||!_0x5a8471||0x1!==_0x393e0a&&0x9!==_0x393e0a&&0xb!==_0x393e0a)return _0x2a151d;
if(!_0x56005c&&((_0x9b706?_0x9b706['ownerDocument']||_0x9b706:_0x4b9593)!==_0x150c5e&&_0x1a7124(_0x9b706),_0x9b706=_0x9b706||_0x150c5e,_0x404336)){
if(0xb!==_0x393e0a&&(_0x54d37a=_0x552c14['exec'](_0x5a8471)))if(_0x2807ba=_0x54d37a[0x1])if(0x9===_0x393e0a){
if(!(_0x2a638d=_0x9b706['getElementById'](_0x2807ba)))return _0x2a151d;
if(_0x2a638d['id']===_0x2807ba)return _0x2a151d['push'](_0x2a638d),_0x2a151d;

}else{
if(_0x13fb60&&(_0x2a638d=_0x13fb60['getElementById'](_0x2807ba))&&_0x4cf27c(_0x9b706,_0x2a638d)&&_0x2a638d['id']===_0x2807ba)return _0x2a151d['push'](_0x2a638d),_0x2a151d;

}else{
if(_0x54d37a[0x2])return _0x1d172b['apply'](_0x2a151d,_0x9b706['getElementsByTagName'](_0x5a8471)),_0x2a151d;
if((_0x2807ba=_0x54d37a[0x3])&&_0x4deeeb['getElementsByClassName']&&_0x9b706['getElementsByClassName'])return _0x1d172b['apply'](_0x2a151d,_0x9b706['getElementsByClassName'](_0x2807ba)),_0x2a151d;

}if(_0x4deeeb['qsa']&&!_0x5b6d82[_0x5a8471+'\x20']&&(!_0x4f54a0||!_0x4f54a0['test'](_0x5a8471))){
if(0x1!==_0x393e0a)_0x13fb60=_0x9b706,_0xf74a5b=_0x5a8471;
else if('object'!==_0x9b706['nodeName']['toLowerCase']()){
(_0x5e6bf1=_0x9b706['getAttribute']('id'))?_0x5e6bf1=_0x5e6bf1['replace'](_0x467b0b,_0x3a62d7):_0x9b706['setAttribute']('id',_0x5e6bf1=_0x4e6290);
_0x2a638d=_0x507626(_0x5a8471);
for(_0x2807ba=_0x2a638d['length'];
_0x2807ba--;
)_0x2a638d[_0x2807ba]='#'+_0x5e6bf1+'\x20'+_0x16caf0(_0x2a638d[_0x2807ba]);
_0xf74a5b=_0x2a638d['join'](',');
_0x13fb60=_0x4945e0['test'](_0x5a8471)&&_0x416412(_0x9b706['parentNode'])||_0x9b706;

}if(_0xf74a5b)try{
return _0x1d172b['apply'](_0x2a151d,_0x13fb60['querySelectorAll'](_0xf74a5b)),_0x2a151d;

}catch(_0x1fcbbe){

}finally{
_0x5e6bf1===_0x4e6290&&_0x9b706['removeAttribute']('id');

}
}
}return _0xcd23b4(_0x5a8471['replace'](_0x1eab1a,'$1'),_0x9b706,_0x2a151d,_0x56005c);

},_0x16d6b7=function(){
function _0x267b10(_0x1f120c,_0x475696){
return _0x3de438['push'](_0x1f120c+'\x20')>_0xc7a134['cacheLength']&&delete _0x267b10[_0x3de438['shift']()],_0x267b10[_0x1f120c+'\x20']=_0x475696;

}var _0x3de438=[];
return _0x267b10;

},_0x514d7c=function(_0xbd2b71){
return _0xbd2b71[_0x4e6290]=!0x0,_0xbd2b71;

},_0x5a69e2=function(_0x4c821a){
var _0x33e1ca=_0x150c5e['createElement']('fieldset');
try{
return!!_0x4c821a(_0x33e1ca);

}catch(_0x315d5e){
return!0x1;

}finally{
_0x33e1ca['parentNode']&&_0x33e1ca['parentNode']['removeChild'](_0x33e1ca);

}
},_0x8be726=function(_0x457bb6,_0x3ca5f9){
for(var _0x1c6a23=_0x457bb6['split']('|'),_0x41ab9b=_0x1c6a23['length'];
_0x41ab9b--;
)_0xc7a134['attrHandle'][_0x1c6a23[_0x41ab9b]]=_0x3ca5f9;

},_0x4a144f=function(_0x55c85e,_0x36d97d){
var _0x3fbe4e=_0x36d97d&&_0x55c85e,_0x14101b=_0x3fbe4e&&0x1===_0x55c85e['nodeType']&&0x1===_0x36d97d['nodeType']&&_0x55c85e['sourceIndex']-_0x36d97d['sourceIndex'];
if(_0x14101b)return _0x14101b;
if(_0x3fbe4e)for(;
_0x3fbe4e=_0x3fbe4e['nextSibling'];
)if(_0x3fbe4e===_0x36d97d)return-0x1;
return _0x55c85e?0x1:-0x1;

},_0x5d8b24=function(_0x36391d){
return function(_0x54d1ba){
return'input'===_0x54d1ba['nodeName']['toLowerCase']()&&_0x54d1ba['type']===_0x36391d;

};

},_0x4a9c1b=function(_0x50913d){
return function(_0xc7e655){
var _0x1b6fdd=_0xc7e655['nodeName']['toLowerCase']();
return('input'===_0x1b6fdd||'button'===_0x1b6fdd)&&_0xc7e655['type']===_0x50913d;

};

},_0x28afd6=function(_0x1a08e7){
return function(_0xec8c97){
return'form'in _0xec8c97?_0xec8c97['parentNode']&&!0x1===_0xec8c97['disabled']?'label'in _0xec8c97?'label'in _0xec8c97['parentNode']?_0xec8c97['parentNode']['disabled']===_0x1a08e7:_0xec8c97['disabled']===_0x1a08e7:_0xec8c97['isDisabled']===_0x1a08e7||_0xec8c97['isDisabled']!==!_0x1a08e7&&_0x84b429(_0xec8c97)===_0x1a08e7:_0xec8c97['disabled']===_0x1a08e7:'label'in _0xec8c97&&_0xec8c97['disabled']===_0x1a08e7;

};

},_0x3e0586=function(_0x57a321){
return _0x514d7c(function(_0x11e4c7){
return _0x11e4c7=+_0x11e4c7,_0x514d7c(function(_0x516839,_0x159d57){
for(var _0x2a91b0,_0x20800a=_0x57a321([],_0x516839['length'],_0x11e4c7),_0x25537c=_0x20800a['length'];
_0x25537c--;
)_0x516839[_0x2a91b0=_0x20800a[_0x25537c]]&&(_0x516839[_0x2a91b0]=!(_0x159d57[_0x2a91b0]=_0x516839[_0x2a91b0]));

});

});

},_0x416412=function(_0x19d687){
return _0x19d687&&'undefined'!=typeof _0x19d687['getElementsByTagName']&&_0x19d687;

},_0x1d5897=function(){

},_0x16caf0=function(_0x57ab11){
for(var _0xc78026=0x0,_0x1dbf73=_0x57ab11['length'],_0x2a26fe='';
_0xc78026<_0x1dbf73;
_0xc78026++)_0x2a26fe+=_0x57ab11[_0xc78026]['value'];
return _0x2a26fe;

},_0x408139=function(_0x4edbde,_0x2ad140,_0x5e4b96){
var _0x4279f2=_0x2ad140['dir'],_0x47b924=_0x2ad140['next'],_0x1b075d=_0x47b924||_0x4279f2,_0x4acd29=_0x5e4b96&&'parentNode'===_0x1b075d,_0x292107=_0x1223d5++;
return _0x2ad140['first']?function(_0x1e422d,_0x38eb99,_0x7d9884){
for(;
_0x1e422d=_0x1e422d[_0x4279f2];
)if(0x1===_0x1e422d['nodeType']||_0x4acd29)return _0x4edbde(_0x1e422d,_0x38eb99,_0x7d9884);
return!0x1;

}:function(_0xe94d5c,_0x147c88,_0x256d21){
var _0x5debb4,_0x59a239,_0x13bf5a,_0xb74b97=[_0x7ef0bd,_0x292107];
if(_0x256d21)for(;
_0xe94d5c=_0xe94d5c[_0x4279f2];
){
if((0x1===_0xe94d5c['nodeType']||_0x4acd29)&&_0x4edbde(_0xe94d5c,_0x147c88,_0x256d21))return!0x0;

}else for(;
_0xe94d5c=_0xe94d5c[_0x4279f2];
)if(0x1===_0xe94d5c['nodeType']||_0x4acd29)if(_0x13bf5a=_0xe94d5c[_0x4e6290]||(_0xe94d5c[_0x4e6290]={

}),_0x59a239=_0x13bf5a[_0xe94d5c['uniqueID']]||(_0x13bf5a[_0xe94d5c['uniqueID']]={

}),_0x47b924&&_0x47b924===_0xe94d5c['nodeName']['toLowerCase']())_0xe94d5c=_0xe94d5c[_0x4279f2]||_0xe94d5c;
else{
if((_0x5debb4=_0x59a239[_0x1b075d])&&_0x5debb4[0x0]===_0x7ef0bd&&_0x5debb4[0x1]===_0x292107)return _0xb74b97[0x2]=_0x5debb4[0x2];
if(_0x59a239[_0x1b075d]=_0xb74b97,_0xb74b97[0x2]=_0x4edbde(_0xe94d5c,_0x147c88,_0x256d21))return!0x0;

}return!0x1;

};

},_0x5e0702=function(_0x386898){
return 0x1<_0x386898['length']?function(_0x24f0bc,_0x2f0c66,_0x593309){
for(var _0x9efe6e=_0x386898['length'];
_0x9efe6e--;
)if(!_0x386898[_0x9efe6e](_0x24f0bc,_0x2f0c66,_0x593309))return!0x1;
return!0x0;

}:_0x386898[0x0];

},_0x24fa89=function(_0x36aab1,_0x4d48e9,_0x1d7d91,_0x1c249a,_0x2b29a6){
for(var _0x59c841,_0x215cc8=[],_0x2a2593=0x0,_0x10ffb4=_0x36aab1['length'],_0x31023a=null!=_0x4d48e9;
_0x2a2593<_0x10ffb4;
_0x2a2593++)(_0x59c841=_0x36aab1[_0x2a2593])&&(_0x1d7d91&&!_0x1d7d91(_0x59c841,_0x1c249a,_0x2b29a6)||(_0x215cc8['push'](_0x59c841),_0x31023a&&_0x4d48e9['push'](_0x2a2593)));
return _0x215cc8;

},_0x2901a6=function(_0x8a42a3,_0x588509,_0x15865c,_0x2f4972,_0x39d057,_0x488f3a){
return _0x2f4972&&!_0x2f4972[_0x4e6290]&&(_0x2f4972=_0x2901a6(_0x2f4972)),_0x39d057&&!_0x39d057[_0x4e6290]&&(_0x39d057=_0x2901a6(_0x39d057,_0x488f3a)),_0x514d7c(function(_0x4cfbc8,_0x5a9a17,_0x53b98,_0xbbe263){
var _0x12b248,_0x56c871,_0x1da31d=[],_0xed4589=[],_0x33b651=_0x5a9a17['length'],_0x92d28e;
if(!(_0x92d28e=_0x4cfbc8)){
_0x92d28e=_0x588509||'*';
for(var _0x5e9113=_0x53b98['nodeType']?[_0x53b98]:_0x53b98,_0x57d1ce=[],_0x218423=0x0,_0x19e167=_0x5e9113['length'];
_0x218423<_0x19e167;
_0x218423++)_0x316797(_0x92d28e,_0x5e9113[_0x218423],_0x57d1ce);
_0x92d28e=_0x57d1ce;

}_0x92d28e=!_0x8a42a3||!_0x4cfbc8&&_0x588509?_0x92d28e:_0x24fa89(_0x92d28e,_0x1da31d,_0x8a42a3,_0x53b98,_0xbbe263);
_0x5e9113=_0x15865c?_0x39d057||(_0x4cfbc8?_0x8a42a3:_0x33b651||_0x2f4972)?[]:_0x5a9a17:_0x92d28e;
if(_0x15865c&&_0x15865c(_0x92d28e,_0x5e9113,_0x53b98,_0xbbe263),_0x2f4972){
_0x12b248=_0x24fa89(_0x5e9113,_0xed4589);
_0x2f4972(_0x12b248,[],_0x53b98,_0xbbe263);
for(_0x53b98=_0x12b248['length'];
_0x53b98--;
)(_0x56c871=_0x12b248[_0x53b98])&&(_0x5e9113[_0xed4589[_0x53b98]]=!(_0x92d28e[_0xed4589[_0x53b98]]=_0x56c871));

}if(_0x4cfbc8){
if(_0x39d057||_0x8a42a3){
if(_0x39d057){
_0x12b248=[];
for(_0x53b98=_0x5e9113['length'];
_0x53b98--;
)(_0x56c871=_0x5e9113[_0x53b98])&&_0x12b248['push'](_0x92d28e[_0x53b98]=_0x56c871);
_0x39d057(null,_0x5e9113=[],_0x12b248,_0xbbe263);

}for(_0x53b98=_0x5e9113['length'];
_0x53b98--;
)(_0x56c871=_0x5e9113[_0x53b98])&&-0x1<(_0x12b248=_0x39d057?_0x4aa791(_0x4cfbc8,_0x56c871):_0x1da31d[_0x53b98])&&(_0x4cfbc8[_0x12b248]=!(_0x5a9a17[_0x12b248]=_0x56c871));

}
}else _0x5e9113=_0x24fa89(_0x5e9113===_0x5a9a17?_0x5e9113['splice'](_0x33b651,_0x5e9113['length']):_0x5e9113),_0x39d057?_0x39d057(null,_0x5a9a17,_0x5e9113,_0xbbe263):_0x1d172b['apply'](_0x5a9a17,_0x5e9113);

});

},_0x797169=function(_0x19e0da){
var _0x149702,_0x49f4c3,_0x4d17b8,_0x11d552=_0x19e0da['length'],_0x3600e0=_0xc7a134['relative'][_0x19e0da[0x0]['type']];
_0x49f4c3=_0x3600e0||_0xc7a134['relative']['\x20'];
for(var _0x123d6d=_0x3600e0?0x1:0x0,_0x1773d2=_0x408139(function(_0x3dc696){
return _0x3dc696===_0x149702;

},_0x49f4c3,!0x0),_0x203ae4=_0x408139(function(_0x293166){
return-0x1<_0x4aa791(_0x149702,_0x293166);

},_0x49f4c3,!0x0),_0x51403e=[function(_0x1b0444,_0x460654,_0x1a0a29){
_0x1b0444=!_0x3600e0&&(_0x1a0a29||_0x460654!==_0x4a7c6f)||((_0x149702=_0x460654)['nodeType']?_0x1773d2(_0x1b0444,_0x460654,_0x1a0a29):_0x203ae4(_0x1b0444,_0x460654,_0x1a0a29));
return _0x149702=null,_0x1b0444;

}];
_0x123d6d<_0x11d552;
_0x123d6d++)if(_0x49f4c3=_0xc7a134['relative'][_0x19e0da[_0x123d6d]['type']])_0x51403e=[_0x408139(_0x5e0702(_0x51403e),_0x49f4c3)];
else{
if(_0x49f4c3=_0xc7a134['filter'][_0x19e0da[_0x123d6d]['type']]['apply'](null,_0x19e0da[_0x123d6d]['matches']),_0x49f4c3[_0x4e6290]){
for(_0x4d17b8=++_0x123d6d;
_0x4d17b8<_0x11d552&&!_0xc7a134['relative'][_0x19e0da[_0x4d17b8]['type']];
_0x4d17b8++);
return _0x2901a6(0x1<_0x123d6d&&_0x5e0702(_0x51403e),0x1<_0x123d6d&&_0x16caf0(_0x19e0da['slice'](0x0,_0x123d6d-0x1)['concat']({
'value':'\x20'===_0x19e0da[_0x123d6d-0x2]['type']?'*':''
}))['replace'](_0x1eab1a,'$1'),_0x49f4c3,_0x123d6d<_0x4d17b8&&_0x797169(_0x19e0da['slice'](_0x123d6d,_0x4d17b8)),_0x4d17b8<_0x11d552&&_0x797169(_0x19e0da=_0x19e0da['slice'](_0x4d17b8)),_0x4d17b8<_0x11d552&&_0x16caf0(_0x19e0da));

}_0x51403e['push'](_0x49f4c3);

}return _0x5e0702(_0x51403e);

},_0x2fc378,_0x4deeeb,_0xc7a134,_0x5b22e8,_0x55c26e,_0x507626,_0x858bcb,_0xcd23b4,_0x4a7c6f,_0xf00c6,_0x25b7ff,_0x1a7124,_0x150c5e,_0x168125,_0x404336,_0x4f54a0,_0x488ac5,_0x508951,_0x4cf27c,_0x4e6290='sizzle'+0x1*new Date(),_0x4b9593=_0x59462d['document'],_0x7ef0bd=0x0,_0x1223d5=0x0,_0x1c3907=_0x16d6b7(),_0x34c2e7=_0x16d6b7(),_0x5b6d82=_0x16d6b7(),_0x5695b3=function(_0x20b38d,_0x13be11){
return _0x20b38d===_0x13be11&&(_0x25b7ff=!0x0),0x0;

},_0x484045={

}['hasOwnProperty'],_0x5573cb=[],_0x1177e7=_0x5573cb['pop'],_0xd82df3=_0x5573cb['push'],_0x1d172b=_0x5573cb['push'],_0x378b3f=_0x5573cb['slice'],_0x4aa791=function(_0x1f00be,_0x54e4ca){
for(var _0x57bd87=0x0,_0x58a1d2=_0x1f00be['length'];
_0x57bd87<_0x58a1d2;
_0x57bd87++)if(_0x1f00be[_0x57bd87]===_0x54e4ca)return _0x57bd87;
return-0x1;

},_0xdf1657=/[\x20\t\r\n\f]+/g,_0x1eab1a=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x3d724a=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x1831ee=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x123202=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x176a3c=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x128577=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x6dd65b={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x2fb427=/^(?:input|select|textarea|button)$/i,_0x187554=/^h\d$/i,_0x515c74=/^[^{
]+\{
\s*\[native \w/,_0x552c14=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x4945e0=/[+~]/,_0x24800e=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0xc95a49=function(_0x28a246,_0x5532e9,_0x50afb8){
_0x28a246='0x'+_0x5532e9-0x10000;
return _0x28a246!==_0x28a246||_0x50afb8?_0x5532e9:0x0>_0x28a246?String['fromCharCode'](_0x28a246+0x10000):String['fromCharCode'](_0x28a246>>0xa|0xd800,0x3ff&_0x28a246|0xdc00);

},_0x467b0b=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x3a62d7=function(_0x20bb1a,_0x1ceb81){
return _0x1ceb81?' '===_0x20bb1a?'�':_0x20bb1a['slice'](0x0,-0x1)+'\x5c'+_0x20bb1a['charCodeAt'](_0x20bb1a['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x20bb1a;

},_0x30cab9=function(){
_0x1a7124();

},_0x84b429=_0x408139(function(_0x1447cd){
return!0x0===_0x1447cd['disabled']&&('form'in _0x1447cd||'label'in _0x1447cd);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x1d172b['apply'](_0x5573cb=_0x378b3f['call'](_0x4b9593['childNodes']),_0x4b9593['childNodes']),_0x5573cb[_0x4b9593['childNodes']['length']]['nodeType'];

}catch(_0x207900){
_0x1d172b={
'apply':_0x5573cb['length']?function(_0x151a8d,_0x45652b){
_0xd82df3['apply'](_0x151a8d,_0x378b3f['call'](_0x45652b));

}:function(_0x452e3f,_0xee4672){
for(var _0x5cdfe8=_0x452e3f['length'],_0x3948ea=0x0;
_0x452e3f[_0x5cdfe8++]=_0xee4672[_0x3948ea++];
);
_0x452e3f['length']=_0x5cdfe8-0x1;

}
};

}_0x4deeeb=_0x316797['support']={

};
_0x55c26e=_0x316797['isXML']=function(_0xe481ca){
_0xe481ca=_0xe481ca&&(_0xe481ca['ownerDocument']||_0xe481ca)['documentElement'];
return!!_0xe481ca&&'HTML'!==_0xe481ca['nodeName'];

};
_0x1a7124=_0x316797['setDocument']=function(_0x19489c){
var _0x142114,_0x183782;
_0x19489c=_0x19489c?_0x19489c['ownerDocument']||_0x19489c:_0x4b9593;
return _0x19489c!==_0x150c5e&&0x9===_0x19489c['nodeType']&&_0x19489c['documentElement']?(_0x150c5e=_0x19489c,_0x168125=_0x150c5e['documentElement'],_0x404336=!_0x55c26e(_0x150c5e),_0x4b9593!==_0x150c5e&&(_0x183782=_0x150c5e['defaultView'])&&_0x183782['top']!==_0x183782&&(_0x183782['addEventListener']?_0x183782['addEventListener']('unload',_0x30cab9,!0x1):_0x183782['attachEvent']&&_0x183782['attachEvent']('onunload',_0x30cab9)),_0x4deeeb['attributes']=_0x5a69e2(function(_0xecf8e2){
return _0xecf8e2['className']='i',!_0xecf8e2['getAttribute']('className');

}),_0x4deeeb['getElementsByTagName']=_0x5a69e2(function(_0x188228){
return _0x188228['appendChild'](_0x150c5e['createComment']('')),!_0x188228['getElementsByTagName']('*')['length'];

}),_0x4deeeb['getElementsByClassName']=_0x515c74['test'](_0x150c5e['getElementsByClassName']),_0x4deeeb['getById']=_0x5a69e2(function(_0x277dd5){
return _0x168125['appendChild'](_0x277dd5)['id']=_0x4e6290,!_0x150c5e['getElementsByName']||!_0x150c5e['getElementsByName'](_0x4e6290)['length'];

}),_0x4deeeb['getById']?(_0xc7a134['filter']['ID']=function(_0x1220b7){
var _0x21fef6=_0x1220b7['replace'](_0x24800e,_0xc95a49);
return function(_0x5f9d4){
return _0x5f9d4['getAttribute']('id')===_0x21fef6;

};

},_0xc7a134['find']['ID']=function(_0x3a27a2,_0x541f49){
if('undefined'!=typeof _0x541f49['getElementById']&&_0x404336){
var _0x325f37=_0x541f49['getElementById'](_0x3a27a2);
return _0x325f37?[_0x325f37]:[];

}
}):(_0xc7a134['filter']['ID']=function(_0x2919da){
var _0x563cdb=_0x2919da['replace'](_0x24800e,_0xc95a49);
return function(_0x3f343f){
return(_0x3f343f='undefined'!=typeof _0x3f343f['getAttributeNode']&&_0x3f343f['getAttributeNode']('id'))&&_0x3f343f['value']===_0x563cdb;

};

},_0xc7a134['find']['ID']=function(_0x2e444f,_0x52d681){
if('undefined'!=typeof _0x52d681['getElementById']&&_0x404336){
var _0x4f264d,_0x58ce28,_0x525353,_0x50206e=_0x52d681['getElementById'](_0x2e444f);
if(_0x50206e){
if(_0x4f264d=_0x50206e['getAttributeNode']('id'),_0x4f264d&&_0x4f264d['value']===_0x2e444f)return[_0x50206e];
_0x525353=_0x52d681['getElementsByName'](_0x2e444f);
for(_0x58ce28=0x0;
_0x50206e=_0x525353[_0x58ce28++];
)if(_0x4f264d=_0x50206e['getAttributeNode']('id'),_0x4f264d&&_0x4f264d['value']===_0x2e444f)return[_0x50206e];

}return[];

}
}),_0xc7a134['find']['TAG']=_0x4deeeb['getElementsByTagName']?function(_0x55642e,_0x6152d2){
return'undefined'!=typeof _0x6152d2['getElementsByTagName']?_0x6152d2['getElementsByTagName'](_0x55642e):_0x4deeeb['qsa']?_0x6152d2['querySelectorAll'](_0x55642e):void 0x0;

}:function(_0x4e369f,_0x409467){
var _0x521a4d,_0x1157ac=[],_0x1486ed=0x0,_0x296e04=_0x409467['getElementsByTagName'](_0x4e369f);
if('*'===_0x4e369f){
for(;
_0x521a4d=_0x296e04[_0x1486ed++];
)0x1===_0x521a4d['nodeType']&&_0x1157ac['push'](_0x521a4d);
return _0x1157ac;

}return _0x296e04;

},_0xc7a134['find']['CLASS']=_0x4deeeb['getElementsByClassName']&&function(_0x3b1e46,_0x267ddb){
if('undefined'!=typeof _0x267ddb['getElementsByClassName']&&_0x404336)return _0x267ddb['getElementsByClassName'](_0x3b1e46);

},_0x488ac5=[],_0x4f54a0=[],(_0x4deeeb['qsa']=_0x515c74['test'](_0x150c5e['querySelectorAll']))&&(_0x5a69e2(function(_0x320c5b){
_0x168125['appendChild'](_0x320c5b)['innerHTML']='<a\x20id=\x27'+_0x4e6290+'\x27></a><select\x20id=\x27'+_0x4e6290+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x320c5b['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x4f54a0['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x320c5b['querySelectorAll']('[selected]')['length']||_0x4f54a0['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x320c5b['querySelectorAll']('[id~='+_0x4e6290+'-]')['length']||_0x4f54a0['push']('~=');
_0x320c5b['querySelectorAll'](':checked')['length']||_0x4f54a0['push'](':checked');
_0x320c5b['querySelectorAll']('a#'+_0x4e6290+'+*')['length']||_0x4f54a0['push']('.#.+[+~]');

}),_0x5a69e2(function(_0x4b08a9){
_0x4b08a9['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x5a1fd8=_0x150c5e['createElement']('input');
_0x5a1fd8['setAttribute']('type','hidden');
_0x4b08a9['appendChild'](_0x5a1fd8)['setAttribute']('name','D');
_0x4b08a9['querySelectorAll']('[name=d]')['length']&&_0x4f54a0['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x4b08a9['querySelectorAll'](':enabled')['length']&&_0x4f54a0['push'](':enabled',':disabled');
_0x168125['appendChild'](_0x4b08a9)['disabled']=!0x0;
0x2!==_0x4b08a9['querySelectorAll'](':disabled')['length']&&_0x4f54a0['push'](':enabled',':disabled');
_0x4b08a9['querySelectorAll']('*,:x');
_0x4f54a0['push'](',.*:');

})),(_0x4deeeb['matchesSelector']=_0x515c74['test'](_0x508951=_0x168125['matches']||_0x168125['webkitMatchesSelector']||_0x168125['mozMatchesSelector']||_0x168125['oMatchesSelector']||_0x168125['msMatchesSelector']))&&_0x5a69e2(function(_0xeb696f){
_0x4deeeb['disconnectedMatch']=_0x508951['call'](_0xeb696f,'*');
_0x508951['call'](_0xeb696f,'[s!=\x27\x27]:x');
_0x488ac5['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x4f54a0=_0x4f54a0['length']&&RegExp(_0x4f54a0['join']('|')),_0x488ac5=_0x488ac5['length']&&RegExp(_0x488ac5['join']('|')),_0x142114=_0x515c74['test'](_0x168125['compareDocumentPosition']),_0x4cf27c=_0x142114||_0x515c74['test'](_0x168125['contains'])?function(_0x4b1d25,_0x5e3850){
var _0x11b997=0x9===_0x4b1d25['nodeType']?_0x4b1d25['documentElement']:_0x4b1d25,_0x5e9d1f=_0x5e3850&&_0x5e3850['parentNode'];
return _0x4b1d25===_0x5e9d1f||!(!_0x5e9d1f||0x1!==_0x5e9d1f['nodeType']||!(_0x11b997['contains']?_0x11b997['contains'](_0x5e9d1f):_0x4b1d25['compareDocumentPosition']&&0x10&_0x4b1d25['compareDocumentPosition'](_0x5e9d1f)));

}:function(_0x4c2f84,_0x57e081){
if(_0x57e081)for(;
_0x57e081=_0x57e081['parentNode'];
)if(_0x57e081===_0x4c2f84)return!0x0;
return!0x1;

},_0x5695b3=_0x142114?function(_0x30119e,_0x3c1ebc){
if(_0x30119e===_0x3c1ebc)return _0x25b7ff=!0x0,0x0;
var _0x245750=!_0x30119e['compareDocumentPosition']-!_0x3c1ebc['compareDocumentPosition'];
return _0x245750?_0x245750:(_0x245750=(_0x30119e['ownerDocument']||_0x30119e)===(_0x3c1ebc['ownerDocument']||_0x3c1ebc)?_0x30119e['compareDocumentPosition'](_0x3c1ebc):0x1,0x1&_0x245750||!_0x4deeeb['sortDetached']&&_0x3c1ebc['compareDocumentPosition'](_0x30119e)===_0x245750?_0x30119e===_0x150c5e||_0x30119e['ownerDocument']===_0x4b9593&&_0x4cf27c(_0x4b9593,_0x30119e)?-0x1:_0x3c1ebc===_0x150c5e||_0x3c1ebc['ownerDocument']===_0x4b9593&&_0x4cf27c(_0x4b9593,_0x3c1ebc)?0x1:_0xf00c6?_0x4aa791(_0xf00c6,_0x30119e)-_0x4aa791(_0xf00c6,_0x3c1ebc):0x0:0x4&_0x245750?-0x1:0x1);

}:function(_0x338b91,_0x4636e7){
if(_0x338b91===_0x4636e7)return _0x25b7ff=!0x0,0x0;
var _0x47896f,_0x133439=0x0;
_0x47896f=_0x338b91['parentNode'];
var _0x201f77=_0x4636e7['parentNode'],_0x3d5b3a=[_0x338b91],_0x896627=[_0x4636e7];
if(!_0x47896f||!_0x201f77)return _0x338b91===_0x150c5e?-0x1:_0x4636e7===_0x150c5e?0x1:_0x47896f?-0x1:_0x201f77?0x1:_0xf00c6?_0x4aa791(_0xf00c6,_0x338b91)-_0x4aa791(_0xf00c6,_0x4636e7):0x0;
if(_0x47896f===_0x201f77)return _0x4a144f(_0x338b91,_0x4636e7);
for(_0x47896f=_0x338b91;
_0x47896f=_0x47896f['parentNode'];
)_0x3d5b3a['unshift'](_0x47896f);
for(_0x47896f=_0x4636e7;
_0x47896f=_0x47896f['parentNode'];
)_0x896627['unshift'](_0x47896f);
for(;
_0x3d5b3a[_0x133439]===_0x896627[_0x133439];
)_0x133439++;
return _0x133439?_0x4a144f(_0x3d5b3a[_0x133439],_0x896627[_0x133439]):_0x3d5b3a[_0x133439]===_0x4b9593?-0x1:_0x896627[_0x133439]===_0x4b9593?0x1:0x0;

},_0x150c5e):_0x150c5e;

};
_0x316797['matches']=function(_0x2d21d5,_0x243460){
return _0x316797(_0x2d21d5,null,null,_0x243460);

};
_0x316797['matchesSelector']=function(_0x4d06c4,_0x2c1c63){
if((_0x4d06c4['ownerDocument']||_0x4d06c4)!==_0x150c5e&&_0x1a7124(_0x4d06c4),_0x2c1c63=_0x2c1c63['replace'](_0x123202,'=\x27$1\x27]'),_0x4deeeb['matchesSelector']&&_0x404336&&!_0x5b6d82[_0x2c1c63+'\x20']&&(!_0x488ac5||!_0x488ac5['test'](_0x2c1c63))&&(!_0x4f54a0||!_0x4f54a0['test'](_0x2c1c63)))try{
var _0x373677=_0x508951['call'](_0x4d06c4,_0x2c1c63);
if(_0x373677||_0x4deeeb['disconnectedMatch']||_0x4d06c4['document']&&0xb!==_0x4d06c4['document']['nodeType'])return _0x373677;

}catch(_0x4fe414){

}return 0x0<_0x316797(_0x2c1c63,_0x150c5e,null,[_0x4d06c4])['length'];

};
_0x316797['contains']=function(_0x5e2739,_0x4f96a2){
return(_0x5e2739['ownerDocument']||_0x5e2739)!==_0x150c5e&&_0x1a7124(_0x5e2739),_0x4cf27c(_0x5e2739,_0x4f96a2);

};
_0x316797['attr']=function(_0x228c32,_0x5b799e){
(_0x228c32['ownerDocument']||_0x228c32)!==_0x150c5e&&_0x1a7124(_0x228c32);
var _0x218941=_0xc7a134['attrHandle'][_0x5b799e['toLowerCase']()],_0x218941=_0x218941&&_0x484045['call'](_0xc7a134['attrHandle'],_0x5b799e['toLowerCase']())?_0x218941(_0x228c32,_0x5b799e,!_0x404336):void 0x0;
return void 0x0!==_0x218941?_0x218941:_0x4deeeb['attributes']||!_0x404336?_0x228c32['getAttribute'](_0x5b799e):(_0x218941=_0x228c32['getAttributeNode'](_0x5b799e))&&_0x218941['specified']?_0x218941['value']:null;

};
_0x316797['escape']=function(_0x1d7901){
return(_0x1d7901+'')['replace'](_0x467b0b,_0x3a62d7);

};
_0x316797['error']=function(_0x3b46dd){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x3b46dd);

};
_0x316797['uniqueSort']=function(_0x475f10){
var _0x55549b,_0x4a8af1=[],_0x5b4549=0x0,_0x277bc0=0x0;
if(_0x25b7ff=!_0x4deeeb['detectDuplicates'],_0xf00c6=!_0x4deeeb['sortStable']&&_0x475f10['slice'](0x0),_0x475f10['sort'](_0x5695b3),_0x25b7ff){
for(;
_0x55549b=_0x475f10[_0x277bc0++];
)_0x55549b===_0x475f10[_0x277bc0]&&(_0x5b4549=_0x4a8af1['push'](_0x277bc0));
for(;
_0x5b4549--;
)_0x475f10['splice'](_0x4a8af1[_0x5b4549],0x1);

}return _0xf00c6=null,_0x475f10;

};
_0x5b22e8=_0x316797['getText']=function(_0x3377ca){
var _0x3cc102,_0x353b23='',_0x39db1a=0x0;
if(_0x3cc102=_0x3377ca['nodeType'])if(0x1===_0x3cc102||0x9===_0x3cc102||0xb===_0x3cc102){
if('string'==typeof _0x3377ca['textContent'])return _0x3377ca['textContent'];
for(_0x3377ca=_0x3377ca['firstChild'];
_0x3377ca;
_0x3377ca=_0x3377ca['nextSibling'])_0x353b23+=_0x5b22e8(_0x3377ca);

}else{
if(0x3===_0x3cc102||0x4===_0x3cc102)return _0x3377ca['nodeValue'];

}else for(;
_0x3cc102=_0x3377ca[_0x39db1a++];
)_0x353b23+=_0x5b22e8(_0x3cc102);
return _0x353b23;

};
_0xc7a134=_0x316797['selectors']={
'cacheLength':0x32,'createPseudo':_0x514d7c,'match':_0x6dd65b,'attrHandle':{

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
'ATTR':function(_0x16a8c5){
return _0x16a8c5[0x1]=_0x16a8c5[0x1]['replace'](_0x24800e,_0xc95a49),_0x16a8c5[0x3]=(_0x16a8c5[0x3]||_0x16a8c5[0x4]||_0x16a8c5[0x5]||'')['replace'](_0x24800e,_0xc95a49),'~='===_0x16a8c5[0x2]&&(_0x16a8c5[0x3]='\x20'+_0x16a8c5[0x3]+'\x20'),_0x16a8c5['slice'](0x0,0x4);

},'CHILD':function(_0x17a115){
return _0x17a115[0x1]=_0x17a115[0x1]['toLowerCase'](),'nth'===_0x17a115[0x1]['slice'](0x0,0x3)?(_0x17a115[0x3]||_0x316797['error'](_0x17a115[0x0]),_0x17a115[0x4]=+(_0x17a115[0x4]?_0x17a115[0x5]+(_0x17a115[0x6]||0x1):0x2*('even'===_0x17a115[0x3]||'odd'===_0x17a115[0x3])),_0x17a115[0x5]=+(_0x17a115[0x7]+_0x17a115[0x8]||'odd'===_0x17a115[0x3])):_0x17a115[0x3]&&_0x316797['error'](_0x17a115[0x0]),_0x17a115;

},'PSEUDO':function(_0x2497b1){
var _0x4abdb0,_0x463a70=!_0x2497b1[0x6]&&_0x2497b1[0x2];
return _0x6dd65b['CHILD']['test'](_0x2497b1[0x0])?null:(_0x2497b1[0x3]?_0x2497b1[0x2]=_0x2497b1[0x4]||_0x2497b1[0x5]||'':_0x463a70&&_0x176a3c['test'](_0x463a70)&&(_0x4abdb0=_0x507626(_0x463a70,!0x0))&&(_0x4abdb0=_0x463a70['indexOf'](')',_0x463a70['length']-_0x4abdb0)-_0x463a70['length'])&&(_0x2497b1[0x0]=_0x2497b1[0x0]['slice'](0x0,_0x4abdb0),_0x2497b1[0x2]=_0x463a70['slice'](0x0,_0x4abdb0)),_0x2497b1['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0xd343f3){
var _0xe53eca=_0xd343f3['replace'](_0x24800e,_0xc95a49)['toLowerCase']();
return'*'===_0xd343f3?function(){
return!0x0;

}:function(_0x1453fc){
return _0x1453fc['nodeName']&&_0x1453fc['nodeName']['toLowerCase']()===_0xe53eca;

};

},'CLASS':function(_0x1372ca){
var _0x1a85e7=_0x1c3907[_0x1372ca+'\x20'];
return _0x1a85e7||(_0x1a85e7=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x1372ca+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x1c3907(_0x1372ca,function(_0x37f69e){
return _0x1a85e7['test']('string'==typeof _0x37f69e['className']&&_0x37f69e['className']||'undefined'!=typeof _0x37f69e['getAttribute']&&_0x37f69e['getAttribute']('class')||'');

});

},'ATTR':function(_0xb9383e,_0x4bdb39,_0x2c92b2){
return function(_0x2e9dd6){
_0x2e9dd6=_0x316797['attr'](_0x2e9dd6,_0xb9383e);
return null==_0x2e9dd6?'!='===_0x4bdb39:!_0x4bdb39||(_0x2e9dd6+='','='===_0x4bdb39?_0x2e9dd6===_0x2c92b2:'!='===_0x4bdb39?_0x2e9dd6!==_0x2c92b2:'^='===_0x4bdb39?_0x2c92b2&&0x0===_0x2e9dd6['indexOf'](_0x2c92b2):'*='===_0x4bdb39?_0x2c92b2&&-0x1<_0x2e9dd6['indexOf'](_0x2c92b2):'$='===_0x4bdb39?_0x2c92b2&&_0x2e9dd6['slice'](-_0x2c92b2['length'])===_0x2c92b2:'~='===_0x4bdb39?-0x1<('\x20'+_0x2e9dd6['replace'](_0xdf1657,'\x20')+'\x20')['indexOf'](_0x2c92b2):'|='===_0x4bdb39&&(_0x2e9dd6===_0x2c92b2||_0x2e9dd6['slice'](0x0,_0x2c92b2['length']+0x1)===_0x2c92b2+'-'));

};

},'CHILD':function(_0x3452e3,_0x4a1af6,_0x52e15a,_0x53bc89,_0x3adc8e){
var _0x5860e9='nth'!==_0x3452e3['slice'](0x0,0x3),_0x3df1b5='last'!==_0x3452e3['slice'](-0x4),_0x2147ab='of-type'===_0x4a1af6;
return 0x1===_0x53bc89&&0x0===_0x3adc8e?function(_0x10e9ea){
return!!_0x10e9ea['parentNode'];

}:function(_0x9417f5,_0x36f576,_0xa71f4f){
var _0x14176b,_0x3c945f,_0x5f467e,_0x57f82e,_0x1186c7,_0x20c33b;
_0x36f576=_0x5860e9!==_0x3df1b5?'nextSibling':'previousSibling';
var _0x2d64c6=_0x9417f5['parentNode'],_0x5bb183=_0x2147ab&&_0x9417f5['nodeName']['toLowerCase']();
_0xa71f4f=!_0xa71f4f&&!_0x2147ab;
var _0x30177f=!0x1;
if(_0x2d64c6){
if(_0x5860e9){
for(;
_0x36f576;
){
for(_0x57f82e=_0x9417f5;
_0x57f82e=_0x57f82e[_0x36f576];
)if(_0x2147ab?_0x57f82e['nodeName']['toLowerCase']()===_0x5bb183:0x1===_0x57f82e['nodeType'])return!0x1;
_0x20c33b=_0x36f576='only'===_0x3452e3&&!_0x20c33b&&'nextSibling';

}return!0x0;

}if(_0x20c33b=[_0x3df1b5?_0x2d64c6['firstChild']:_0x2d64c6['lastChild']],_0x3df1b5&&_0xa71f4f){
_0x57f82e=_0x2d64c6;
_0x5f467e=_0x57f82e[_0x4e6290]||(_0x57f82e[_0x4e6290]={

});
_0x3c945f=_0x5f467e[_0x57f82e['uniqueID']]||(_0x5f467e[_0x57f82e['uniqueID']]={

});
_0x14176b=_0x3c945f[_0x3452e3]||[];
_0x30177f=(_0x1186c7=_0x14176b[0x0]===_0x7ef0bd&&_0x14176b[0x1])&&_0x14176b[0x2];
for(_0x57f82e=_0x1186c7&&_0x2d64c6['childNodes'][_0x1186c7];
_0x57f82e=++_0x1186c7&&_0x57f82e&&_0x57f82e[_0x36f576]||(_0x30177f=_0x1186c7=0x0)||_0x20c33b['pop']();
)if(0x1===_0x57f82e['nodeType']&&++_0x30177f&&_0x57f82e===_0x9417f5){
_0x3c945f[_0x3452e3]=[_0x7ef0bd,_0x1186c7,_0x30177f];
break;

}
}else if(_0xa71f4f&&(_0x57f82e=_0x9417f5,_0x5f467e=_0x57f82e[_0x4e6290]||(_0x57f82e[_0x4e6290]={

}),_0x3c945f=_0x5f467e[_0x57f82e['uniqueID']]||(_0x5f467e[_0x57f82e['uniqueID']]={

}),_0x14176b=_0x3c945f[_0x3452e3]||[],_0x1186c7=_0x14176b[0x0]===_0x7ef0bd&&_0x14176b[0x1],_0x30177f=_0x1186c7),!0x1===_0x30177f)for(;
(_0x57f82e=++_0x1186c7&&_0x57f82e&&_0x57f82e[_0x36f576]||(_0x30177f=_0x1186c7=0x0)||_0x20c33b['pop']())&&(!(_0x2147ab?_0x57f82e['nodeName']['toLowerCase']()===_0x5bb183:0x1===_0x57f82e['nodeType'])||!++_0x30177f||!(_0xa71f4f&&(_0x5f467e=_0x57f82e[_0x4e6290]||(_0x57f82e[_0x4e6290]={

}),_0x3c945f=_0x5f467e[_0x57f82e['uniqueID']]||(_0x5f467e[_0x57f82e['uniqueID']]={

}),_0x3c945f[_0x3452e3]=[_0x7ef0bd,_0x30177f]),_0x57f82e===_0x9417f5));
);
return _0x30177f-=_0x3adc8e,_0x30177f===_0x53bc89||0x0===_0x30177f%_0x53bc89&&0x0<=_0x30177f/_0x53bc89;

}
};

},'PSEUDO':function(_0x4e25d7,_0xbc6541){
var _0x59d72d,_0x2936f2=_0xc7a134['pseudos'][_0x4e25d7]||_0xc7a134['setFilters'][_0x4e25d7['toLowerCase']()]||_0x316797['error']('unsupported\x20pseudo:\x20'+_0x4e25d7);
return _0x2936f2[_0x4e6290]?_0x2936f2(_0xbc6541):0x1<_0x2936f2['length']?(_0x59d72d=[_0x4e25d7,_0x4e25d7,'',_0xbc6541],_0xc7a134['setFilters']['hasOwnProperty'](_0x4e25d7['toLowerCase']())?_0x514d7c(function(_0x2c7252,_0x141b00){
for(var _0x5a382d,_0x13b297=_0x2936f2(_0x2c7252,_0xbc6541),_0x2a3d3d=_0x13b297['length'];
_0x2a3d3d--;
)_0x5a382d=_0x4aa791(_0x2c7252,_0x13b297[_0x2a3d3d]),_0x2c7252[_0x5a382d]=!(_0x141b00[_0x5a382d]=_0x13b297[_0x2a3d3d]);

}):function(_0x1a5f76){
return _0x2936f2(_0x1a5f76,0x0,_0x59d72d);

}):_0x2936f2;

}
},'pseudos':{
'not':_0x514d7c(function(_0x32ebb4){
var _0x2b52fc=[],_0x20a2af=[],_0x10b31a=_0x858bcb(_0x32ebb4['replace'](_0x1eab1a,'$1'));
return _0x10b31a[_0x4e6290]?_0x514d7c(function(_0x25fa98,_0x5d4210,_0x4c78a8,_0x31ec89){
var _0x1ba758;
_0x4c78a8=_0x10b31a(_0x25fa98,null,_0x31ec89,[]);
for(_0x31ec89=_0x25fa98['length'];
_0x31ec89--;
)(_0x1ba758=_0x4c78a8[_0x31ec89])&&(_0x25fa98[_0x31ec89]=!(_0x5d4210[_0x31ec89]=_0x1ba758));

}):function(_0xc71d94,_0x53b371,_0x525e2d){
return _0x2b52fc[0x0]=_0xc71d94,_0x10b31a(_0x2b52fc,null,_0x525e2d,_0x20a2af),_0x2b52fc[0x0]=null,!_0x20a2af['pop']();

};

}),'has':_0x514d7c(function(_0x267f86){
return function(_0xdbf734){
return 0x0<_0x316797(_0x267f86,_0xdbf734)['length'];

};

}),'contains':_0x514d7c(function(_0x5bd93c){
return _0x5bd93c=_0x5bd93c['replace'](_0x24800e,_0xc95a49),function(_0x2251f6){
return-0x1<(_0x2251f6['textContent']||_0x2251f6['innerText']||_0x5b22e8(_0x2251f6))['indexOf'](_0x5bd93c);

};

}),'lang':_0x514d7c(function(_0x1db5c4){
return _0x128577['test'](_0x1db5c4||'')||_0x316797['error']('unsupported\x20lang:\x20'+_0x1db5c4),_0x1db5c4=_0x1db5c4['replace'](_0x24800e,_0xc95a49)['toLowerCase'](),function(_0x65e72a){
var _0xca9913;
do if(_0xca9913=_0x404336?_0x65e72a['lang']:_0x65e72a['getAttribute']('xml:lang')||_0x65e72a['getAttribute']('lang'))return _0xca9913=_0xca9913['toLowerCase'](),_0xca9913===_0x1db5c4||0x0===_0xca9913['indexOf'](_0x1db5c4+'-');
while((_0x65e72a=_0x65e72a['parentNode'])&&0x1===_0x65e72a['nodeType']);
return!0x1;

};

}),'target':function(_0x570b8a){
var _0x1fbe15=_0x59462d['location']&&_0x59462d['location']['hash'];
return _0x1fbe15&&_0x1fbe15['slice'](0x1)===_0x570b8a['id'];

},'root':function(_0x5d1680){
return _0x5d1680===_0x168125;

},'focus':function(_0x592efc){
return _0x592efc===_0x150c5e['activeElement']&&(!_0x150c5e['hasFocus']||_0x150c5e['hasFocus']())&&!(!_0x592efc['type']&&!_0x592efc['href']&&!~_0x592efc['tabIndex']);

},'enabled':_0x28afd6(!0x1),'disabled':_0x28afd6(!0x0),'checked':function(_0x1735f3){
var _0x2355dd=_0x1735f3['nodeName']['toLowerCase']();
return'input'===_0x2355dd&&!!_0x1735f3['checked']||'option'===_0x2355dd&&!!_0x1735f3['selected'];

},'selected':function(_0x3b7bcb){
return _0x3b7bcb['parentNode']&&_0x3b7bcb['parentNode']['selectedIndex'],!0x0===_0x3b7bcb['selected'];

},'empty':function(_0x4423ac){
for(_0x4423ac=_0x4423ac['firstChild'];
_0x4423ac;
_0x4423ac=_0x4423ac['nextSibling'])if(0x6>_0x4423ac['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x1fe0b6){
return!_0xc7a134['pseudos']['empty'](_0x1fe0b6);

},'header':function(_0x54a6b2){
return _0x187554['test'](_0x54a6b2['nodeName']);

},'input':function(_0x1d66db){
return _0x2fb427['test'](_0x1d66db['nodeName']);

},'button':function(_0x4710f3){
var _0x498b09=_0x4710f3['nodeName']['toLowerCase']();
return'input'===_0x498b09&&'button'===_0x4710f3['type']||'button'===_0x498b09;

},'text':function(_0xb546c7){
var _0x2984ae;
return'input'===_0xb546c7['nodeName']['toLowerCase']()&&'text'===_0xb546c7['type']&&(null==(_0x2984ae=_0xb546c7['getAttribute']('type'))||'text'===_0x2984ae['toLowerCase']());

},'first':_0x3e0586(function(){
return[0x0];

}),'last':_0x3e0586(function(_0x3aab7e,_0x237048){
return[_0x237048-0x1];

}),'eq':_0x3e0586(function(_0xe6c819,_0x1b09ed,_0x4f37b9){
return[0x0>_0x4f37b9?_0x4f37b9+_0x1b09ed:_0x4f37b9];

}),'even':_0x3e0586(function(_0x1dc950,_0x32ed2a){
for(var _0x23db2c=0x0;
_0x23db2c<_0x32ed2a;
_0x23db2c+=0x2)_0x1dc950['push'](_0x23db2c);
return _0x1dc950;

}),'odd':_0x3e0586(function(_0x458689,_0xaa9485){
for(var _0xc17201=0x1;
_0xc17201<_0xaa9485;
_0xc17201+=0x2)_0x458689['push'](_0xc17201);
return _0x458689;

}),'lt':_0x3e0586(function(_0x3fdb98,_0xd66b3e,_0x99f432){
for(_0xd66b3e=0x0>_0x99f432?_0x99f432+_0xd66b3e:_0x99f432;
0x0<=--_0xd66b3e;
)_0x3fdb98['push'](_0xd66b3e);
return _0x3fdb98;

}),'gt':_0x3e0586(function(_0x5cbd5f,_0x357b6e,_0x2fd991){
for(_0x2fd991=0x0>_0x2fd991?_0x2fd991+_0x357b6e:_0x2fd991;
++_0x2fd991<_0x357b6e;
)_0x5cbd5f['push'](_0x2fd991);
return _0x5cbd5f;

})
}
};
_0xc7a134['pseudos']['nth']=_0xc7a134['pseudos']['eq'];
for(_0x2fc378 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0xc7a134['pseudos'][_0x2fc378]=_0x5d8b24(_0x2fc378);
for(_0x2fc378 in{
'submit':!0x0,'reset':!0x0
})_0xc7a134['pseudos'][_0x2fc378]=_0x4a9c1b(_0x2fc378);
_0x1d5897['prototype']=_0xc7a134['filters']=_0xc7a134['pseudos'];
_0xc7a134['setFilters']=new _0x1d5897();
_0x507626=_0x316797['tokenize']=function(_0x53a350,_0x381cdc){
var _0x16a7a6,_0x11ea30,_0x263451,_0xde0ee9,_0xa32c86,_0x18dfa7,_0x2f4cb3;
if(_0xa32c86=_0x34c2e7[_0x53a350+'\x20'])return _0x381cdc?0x0:_0xa32c86['slice'](0x0);
_0xa32c86=_0x53a350;
_0x18dfa7=[];
for(_0x2f4cb3=_0xc7a134['preFilter'];
_0xa32c86;
){
_0x16a7a6&&!(_0x11ea30=_0x3d724a['exec'](_0xa32c86))||(_0x11ea30&&(_0xa32c86=_0xa32c86['slice'](_0x11ea30[0x0]['length'])||_0xa32c86),_0x18dfa7['push'](_0x263451=[]));
_0x16a7a6=!0x1;
(_0x11ea30=_0x1831ee['exec'](_0xa32c86))&&(_0x16a7a6=_0x11ea30['shift'](),_0x263451['push']({
'value':_0x16a7a6,'type':_0x11ea30[0x0]['replace'](_0x1eab1a,'\x20')
}),_0xa32c86=_0xa32c86['slice'](_0x16a7a6['length']));
for(_0xde0ee9 in _0xc7a134['filter'])!(_0x11ea30=_0x6dd65b[_0xde0ee9]['exec'](_0xa32c86))||_0x2f4cb3[_0xde0ee9]&&!(_0x11ea30=_0x2f4cb3[_0xde0ee9](_0x11ea30))||(_0x16a7a6=_0x11ea30['shift'](),_0x263451['push']({
'value':_0x16a7a6,'type':_0xde0ee9,'matches':_0x11ea30
}),_0xa32c86=_0xa32c86['slice'](_0x16a7a6['length']));
if(!_0x16a7a6)break;

}return _0x381cdc?_0xa32c86['length']:_0xa32c86?_0x316797['error'](_0x53a350):_0x34c2e7(_0x53a350,_0x18dfa7)['slice'](0x0);

};
_0x44c3a0=(_0x858bcb=_0x316797['compile']=function(_0x349e9d,_0x584931){
var _0x4b053d,_0x235f6e=[],_0x5f44df=[],_0x3955fe=_0x5b6d82[_0x349e9d+'\x20'];
if(!_0x3955fe){
_0x584931||(_0x584931=_0x507626(_0x349e9d));
for(_0x4b053d=_0x584931['length'];
_0x4b053d--;
)_0x3955fe=_0x797169(_0x584931[_0x4b053d]),_0x3955fe[_0x4e6290]?_0x235f6e['push'](_0x3955fe):_0x5f44df['push'](_0x3955fe);
_0x4b053d=_0x5b6d82;
var _0x175c4d=0x0<_0x235f6e['length'],_0x558fad=0x0<_0x5f44df['length'],_0x3955fe=function(_0x443daf,_0x4a73b1,_0x1cfbcd,_0x1a7c3c,_0x23e49e){
var _0x13d20c,_0x3da187,_0x163800,_0x40dda8=0x0,_0x3dfe98='0',_0x22d0c2=_0x443daf&&[],_0x577d3a=[],_0x3cefba=_0x4a7c6f,_0x56b23c=_0x443daf||_0x558fad&&_0xc7a134['find']['TAG']('*',_0x23e49e),_0xfa2fd4=_0x7ef0bd+=null==_0x3cefba?0x1:Math['random']()||0.1,_0x55e595=_0x56b23c['length'];
for(_0x23e49e&&(_0x4a7c6f=_0x4a73b1===_0x150c5e||_0x4a73b1||_0x23e49e);
_0x3dfe98!==_0x55e595&&null!=(_0x13d20c=_0x56b23c[_0x3dfe98]);
_0x3dfe98++){
if(_0x558fad&&_0x13d20c){
_0x3da187=0x0;
for(_0x4a73b1||_0x13d20c['ownerDocument']===_0x150c5e||(_0x1a7124(_0x13d20c),_0x1cfbcd=!_0x404336);
_0x163800=_0x5f44df[_0x3da187++];
)if(_0x163800(_0x13d20c,_0x4a73b1||_0x150c5e,_0x1cfbcd)){
_0x1a7c3c['push'](_0x13d20c);
break;

}_0x23e49e&&(_0x7ef0bd=_0xfa2fd4);

}_0x175c4d&&((_0x13d20c=!_0x163800&&_0x13d20c)&&_0x40dda8--,_0x443daf&&_0x22d0c2['push'](_0x13d20c));

}if(_0x40dda8+=_0x3dfe98,_0x175c4d&&_0x3dfe98!==_0x40dda8){
for(_0x3da187=0x0;
_0x163800=_0x235f6e[_0x3da187++];
)_0x163800(_0x22d0c2,_0x577d3a,_0x4a73b1,_0x1cfbcd);
if(_0x443daf){
if(0x0<_0x40dda8)for(;
_0x3dfe98--;
)_0x22d0c2[_0x3dfe98]||_0x577d3a[_0x3dfe98]||(_0x577d3a[_0x3dfe98]=_0x1177e7['call'](_0x1a7c3c));
_0x577d3a=_0x24fa89(_0x577d3a);

}_0x1d172b['apply'](_0x1a7c3c,_0x577d3a);
_0x23e49e&&!_0x443daf&&0x0<_0x577d3a['length']&&0x1<_0x40dda8+_0x235f6e['length']&&_0x316797['uniqueSort'](_0x1a7c3c);

}return _0x23e49e&&(_0x7ef0bd=_0xfa2fd4,_0x4a7c6f=_0x3cefba),_0x22d0c2;

},_0x3955fe=_0x175c4d?_0x514d7c(_0x3955fe):_0x3955fe,_0x3955fe=_0x4b053d(_0x349e9d,_0x3955fe);
_0x3955fe['selector']=_0x349e9d;

}return _0x3955fe;

},_0xcd23b4=_0x316797['select']=function(_0x11ddeb,_0x31c1d7,_0x47e46d,_0x117080){
var _0x2b4769,_0x3bdb78,_0x51f4ec,_0x2c28c5,_0x326869,_0x371a1a='function'==typeof _0x11ddeb&&_0x11ddeb,_0xc431c9=!_0x117080&&_0x507626(_0x11ddeb=_0x371a1a['selector']||_0x11ddeb);
if(_0x47e46d=_0x47e46d||[],0x1===_0xc431c9['length']){
if(_0x3bdb78=_0xc431c9[0x0]=_0xc431c9[0x0]['slice'](0x0),0x2<_0x3bdb78['length']&&'ID'===(_0x51f4ec=_0x3bdb78[0x0])['type']&&0x9===_0x31c1d7['nodeType']&&_0x404336&&_0xc7a134['relative'][_0x3bdb78[0x1]['type']]){
if(_0x31c1d7=(_0xc7a134['find']['ID'](_0x51f4ec['matches'][0x0]['replace'](_0x24800e,_0xc95a49),_0x31c1d7)||[])[0x0],!_0x31c1d7)return _0x47e46d;
_0x371a1a&&(_0x31c1d7=_0x31c1d7['parentNode']);
_0x11ddeb=_0x11ddeb['slice'](_0x3bdb78['shift']()['value']['length']);

}for(_0x2b4769=_0x6dd65b['needsContext']['test'](_0x11ddeb)?0x0:_0x3bdb78['length'];
_0x2b4769--&&!(_0x51f4ec=_0x3bdb78[_0x2b4769],_0xc7a134['relative'][_0x2c28c5=_0x51f4ec['type']]);
)if((_0x326869=_0xc7a134['find'][_0x2c28c5])&&(_0x117080=_0x326869(_0x51f4ec['matches'][0x0]['replace'](_0x24800e,_0xc95a49),_0x4945e0['test'](_0x3bdb78[0x0]['type'])&&_0x416412(_0x31c1d7['parentNode'])||_0x31c1d7))){
if(_0x3bdb78['splice'](_0x2b4769,0x1),_0x11ddeb=_0x117080['length']&&_0x16caf0(_0x3bdb78),!_0x11ddeb)return _0x1d172b['apply'](_0x47e46d,_0x117080),_0x47e46d;
break;

}
}return(_0x371a1a||_0x858bcb(_0x11ddeb,_0xc431c9))(_0x117080,_0x31c1d7,!_0x404336,_0x47e46d,!_0x31c1d7||_0x4945e0['test'](_0x11ddeb)&&_0x416412(_0x31c1d7['parentNode'])||_0x31c1d7),_0x47e46d;

},_0x4deeeb['sortStable']=_0x4e6290['split']('')['sort'](_0x5695b3)['join']('')===_0x4e6290,_0x4deeeb['detectDuplicates']=!!_0x25b7ff,_0x1a7124(),_0x4deeeb['sortDetached']=_0x5a69e2(function(_0x1c35fe){
return 0x1&_0x1c35fe['compareDocumentPosition'](_0x150c5e['createElement']('fieldset'));

}),_0x5a69e2(function(_0x2c4934){
return _0x2c4934['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x2c4934['firstChild']['getAttribute']('href');

})||_0x8be726('type|href|height|width',function(_0x2cb54e,_0x4ca5b2,_0x73b331){
if(!_0x73b331)return _0x2cb54e['getAttribute'](_0x4ca5b2,'type'===_0x4ca5b2['toLowerCase']()?0x1:0x2);

}),_0x4deeeb['attributes']&&_0x5a69e2(function(_0x2e4abf){
return _0x2e4abf['innerHTML']='<input/>',_0x2e4abf['firstChild']['setAttribute']('value',''),''===_0x2e4abf['firstChild']['getAttribute']('value');

})||_0x8be726('value',function(_0xa213df,_0x27c5d6,_0x1fabe7){
if(!_0x1fabe7&&'input'===_0xa213df['nodeName']['toLowerCase']())return _0xa213df['defaultValue'];

}),_0x5a69e2(function(_0x173273){
return null==_0x173273['getAttribute']('disabled');

})||_0x8be726('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x361269,_0x52657a,_0x225ff0){
var _0x5ab5e9;
if(!_0x225ff0)return!0x0===_0x361269[_0x52657a]?_0x52657a['toLowerCase']():(_0x5ab5e9=_0x361269['getAttributeNode'](_0x52657a))&&_0x5ab5e9['specified']?_0x5ab5e9['value']:null;

}),_0x316797);
_0x57de0a['find']=_0x44c3a0;
_0x57de0a['expr']=_0x44c3a0['selectors'];
_0x57de0a['expr'][':']=_0x57de0a['expr']['pseudos'];
_0x57de0a['uniqueSort']=_0x57de0a['unique']=_0x44c3a0['uniqueSort'];
_0x57de0a['text']=_0x44c3a0['getText'];
_0x57de0a['isXMLDoc']=_0x44c3a0['isXML'];
_0x57de0a['contains']=_0x44c3a0['contains'];
_0x57de0a['escapeSelector']=_0x44c3a0['escape'];
var _0x4b1705=function(_0x45c245,_0x5382c7,_0xae01eb){
for(var _0x16bff1=[],_0x38d1a9=void 0x0!==_0xae01eb;
(_0x45c245=_0x45c245[_0x5382c7])&&0x9!==_0x45c245['nodeType'];
)if(0x1===_0x45c245['nodeType']){
if(_0x38d1a9&&_0x57de0a(_0x45c245)['is'](_0xae01eb))break;
_0x16bff1['push'](_0x45c245);

}return _0x16bff1;

},_0x10642b=function(_0x587d9f,_0x4f5b4f){
for(var _0x42e2ee=[];
_0x587d9f;
_0x587d9f=_0x587d9f['nextSibling'])0x1===_0x587d9f['nodeType']&&_0x587d9f!==_0x4f5b4f&&_0x42e2ee['push'](_0x587d9f);
return _0x42e2ee;

},_0xabc77b=_0x57de0a['expr']['match']['needsContext'],_0x3f4235=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x1504e0=/^.[^:#\[\.,]*$/;
_0x57de0a['filter']=function(_0x4a611c,_0x4a1e81,_0xead280){
var _0x263026=_0x4a1e81[0x0];
return _0xead280&&(_0x4a611c=':not('+_0x4a611c+')'),0x1===_0x4a1e81['length']&&0x1===_0x263026['nodeType']?_0x57de0a['find']['matchesSelector'](_0x263026,_0x4a611c)?[_0x263026]:[]:_0x57de0a['find']['matches'](_0x4a611c,_0x57de0a['grep'](_0x4a1e81,function(_0x181028){
return 0x1===_0x181028['nodeType'];

}));

};
_0x57de0a['fn']['extend']({
'find':function(_0x3490c2){
var _0x4983c8,_0x3a492f,_0x289b17=this['length'],_0xb546f7=this;
if('string'!=typeof _0x3490c2)return this['pushStack'](_0x57de0a(_0x3490c2)['filter'](function(){
for(_0x4983c8=0x0;
_0x4983c8<_0x289b17;
_0x4983c8++)if(_0x57de0a['contains'](_0xb546f7[_0x4983c8],this))return!0x0;

}));
_0x3a492f=this['pushStack']([]);
for(_0x4983c8=0x0;
_0x4983c8<_0x289b17;
_0x4983c8++)_0x57de0a['find'](_0x3490c2,_0xb546f7[_0x4983c8],_0x3a492f);
return 0x1<_0x289b17?_0x57de0a['uniqueSort'](_0x3a492f):_0x3a492f;

},'filter':function(_0x5482d7){
return this['pushStack'](_0x17f3e4(this,_0x5482d7||[],!0x1));

},'not':function(_0x7e93d7){
return this['pushStack'](_0x17f3e4(this,_0x7e93d7||[],!0x0));

},'is':function(_0x156147){
return!!_0x17f3e4(this,'string'==typeof _0x156147&&_0xabc77b['test'](_0x156147)?_0x57de0a(_0x156147):_0x156147||[],!0x1)['length'];

}
});
var _0x319c8e,_0x1f8634=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x57de0a['fn']['init']=function(_0x8980c8,_0x419efb,_0xcd0cdd){
var _0x289b4f,_0x291f0a;
if(!_0x8980c8)return this;
if(_0xcd0cdd=_0xcd0cdd||_0x319c8e,'string'==typeof _0x8980c8){
if(_0x289b4f='<'===_0x8980c8[0x0]&&'>'===_0x8980c8[_0x8980c8['length']-0x1]&&0x3<=_0x8980c8['length']?[null,_0x8980c8,null]:_0x1f8634['exec'](_0x8980c8),!_0x289b4f||!_0x289b4f[0x1]&&_0x419efb)return!_0x419efb||_0x419efb['jquery']?(_0x419efb||_0xcd0cdd)['find'](_0x8980c8):this['constructor'](_0x419efb)['find'](_0x8980c8);
if(_0x289b4f[0x1]){
if(_0x419efb=_0x419efb instanceof _0x57de0a?_0x419efb[0x0]:_0x419efb,_0x57de0a['merge'](this,_0x57de0a['parseHTML'](_0x289b4f[0x1],_0x419efb&&_0x419efb['nodeType']?_0x419efb['ownerDocument']||_0x419efb:_0x3dd10e,!0x0)),_0x3f4235['test'](_0x289b4f[0x1])&&_0x57de0a['isPlainObject'](_0x419efb))for(_0x289b4f in _0x419efb)_0x57de0a['isFunction'](this[_0x289b4f])?this[_0x289b4f](_0x419efb[_0x289b4f]):this['attr'](_0x289b4f,_0x419efb[_0x289b4f]);
return this;

}return _0x291f0a=_0x3dd10e['getElementById'](_0x289b4f[0x2]),_0x291f0a&&(this[0x0]=_0x291f0a,this['length']=0x1),this;

}return _0x8980c8['nodeType']?(this[0x0]=_0x8980c8,this['length']=0x1,this):_0x57de0a['isFunction'](_0x8980c8)?void 0x0!==_0xcd0cdd['ready']?_0xcd0cdd['ready'](_0x8980c8):_0x8980c8(_0x57de0a):_0x57de0a['makeArray'](_0x8980c8,this);

})['prototype']=_0x57de0a['fn'];
_0x319c8e=_0x57de0a(_0x3dd10e);
var _0x5e6697=/^(?:parents|prev(?:Until|All))/,_0x1ca6a8={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x57de0a['fn']['extend']({
'has':function(_0x2d7234){
var _0x4ca57c=_0x57de0a(_0x2d7234,this),_0x372ceb=_0x4ca57c['length'];
return this['filter'](function(){
for(var _0x42c21f=0x0;
_0x42c21f<_0x372ceb;
_0x42c21f++)if(_0x57de0a['contains'](this,_0x4ca57c[_0x42c21f]))return!0x0;

});

},'closest':function(_0x363c1c,_0x180f53){
var _0x559879,_0x3d20e0=0x0,_0xebd714=this['length'],_0x25aa7c=[],_0x58f258='string'!=typeof _0x363c1c&&_0x57de0a(_0x363c1c);
if(!_0xabc77b['test'](_0x363c1c))for(;
_0x3d20e0<_0xebd714;
_0x3d20e0++)for(_0x559879=this[_0x3d20e0];
_0x559879&&_0x559879!==_0x180f53;
_0x559879=_0x559879['parentNode'])if(0xb>_0x559879['nodeType']&&(_0x58f258?-0x1<_0x58f258['index'](_0x559879):0x1===_0x559879['nodeType']&&_0x57de0a['find']['matchesSelector'](_0x559879,_0x363c1c))){
_0x25aa7c['push'](_0x559879);
break;

}return this['pushStack'](0x1<_0x25aa7c['length']?_0x57de0a['uniqueSort'](_0x25aa7c):_0x25aa7c);

},'index':function(_0x353e1b){
return _0x353e1b?'string'==typeof _0x353e1b?_0x3843bc['call'](_0x57de0a(_0x353e1b),this[0x0]):_0x3843bc['call'](this,_0x353e1b['jquery']?_0x353e1b[0x0]:_0x353e1b):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x4fd7ee,_0x3fac25){
return this['pushStack'](_0x57de0a['uniqueSort'](_0x57de0a['merge'](this['get'](),_0x57de0a(_0x4fd7ee,_0x3fac25))));

},'addBack':function(_0x30554a){
return this['add'](null==_0x30554a?this['prevObject']:this['prevObject']['filter'](_0x30554a));

}
});
_0x57de0a['each']({
'parent':function(_0x450299){
return(_0x450299=_0x450299['parentNode'])&&0xb!==_0x450299['nodeType']?_0x450299:null;

},'parents':function(_0x50a8f2){
return _0x4b1705(_0x50a8f2,'parentNode');

},'parentsUntil':function(_0x10f6bc,_0x1597df,_0x33038d){
return _0x4b1705(_0x10f6bc,'parentNode',_0x33038d);

},'next':function(_0x5f40c0){
return _0x17fb47(_0x5f40c0,'nextSibling');

},'prev':function(_0x3295f6){
return _0x17fb47(_0x3295f6,'previousSibling');

},'nextAll':function(_0x3e2d01){
return _0x4b1705(_0x3e2d01,'nextSibling');

},'prevAll':function(_0x31ddc5){
return _0x4b1705(_0x31ddc5,'previousSibling');

},'nextUntil':function(_0x1d1e44,_0xf0b3c2,_0x90f311){
return _0x4b1705(_0x1d1e44,'nextSibling',_0x90f311);

},'prevUntil':function(_0x28fba3,_0x1de6bb,_0x31e4b4){
return _0x4b1705(_0x28fba3,'previousSibling',_0x31e4b4);

},'siblings':function(_0x297c62){
return _0x10642b((_0x297c62['parentNode']||{

})['firstChild'],_0x297c62);

},'children':function(_0x180b75){
return _0x10642b(_0x180b75['firstChild']);

},'contents':function(_0x45dfbd){
return _0x50290e(_0x45dfbd,'iframe')?_0x45dfbd['contentDocument']:(_0x50290e(_0x45dfbd,'template')&&(_0x45dfbd=_0x45dfbd['content']||_0x45dfbd),_0x57de0a['merge']([],_0x45dfbd['childNodes']));

}
},function(_0x241274,_0x1b762f){
_0x57de0a['fn'][_0x241274]=function(_0x400409,_0x61c3b9){
var _0x4a4eec=_0x57de0a['map'](this,_0x1b762f,_0x400409);
return'Until'!==_0x241274['slice'](-0x5)&&(_0x61c3b9=_0x400409),_0x61c3b9&&'string'==typeof _0x61c3b9&&(_0x4a4eec=_0x57de0a['filter'](_0x61c3b9,_0x4a4eec)),0x1<this['length']&&(_0x1ca6a8[_0x241274]||_0x57de0a['uniqueSort'](_0x4a4eec),_0x5e6697['test'](_0x241274)&&_0x4a4eec['reverse']()),this['pushStack'](_0x4a4eec);

};

});
var _0xe3163f=/[^\x20\t\r\n\f]+/g;
_0x57de0a['Callbacks']=function(_0x1c51b2){
var _0xaf5dc8;
if('string'==typeof _0x1c51b2){
var _0x47595f={

};
_0xaf5dc8=(_0x57de0a['each'](_0x1c51b2['match'](_0xe3163f)||[],function(_0x5a570e,_0x138874){
_0x47595f[_0x138874]=!0x0;

}),_0x47595f);

}else _0xaf5dc8=_0x57de0a['extend']({

},_0x1c51b2);
_0x1c51b2=_0xaf5dc8;
var _0x417e5b,_0x15e505,_0x17405e,_0x3f2ce0,_0x55f106=[],_0x136710=[],_0x1b2e8e=-0x1,_0x429b91=function(){
_0x3f2ce0=_0x3f2ce0||_0x1c51b2['once'];
for(_0x17405e=_0x417e5b=!0x0;
_0x136710['length'];
_0x1b2e8e=-0x1)for(_0x15e505=_0x136710['shift']();
++_0x1b2e8e<_0x55f106['length'];
)!0x1===_0x55f106[_0x1b2e8e]['apply'](_0x15e505[0x0],_0x15e505[0x1])&&_0x1c51b2['stopOnFalse']&&(_0x1b2e8e=_0x55f106['length'],_0x15e505=!0x1);
_0x1c51b2['memory']||(_0x15e505=!0x1);
_0x417e5b=!0x1;
_0x3f2ce0&&(_0x55f106=_0x15e505?[]:'');

},_0x1567b0={
'add':function(){
return _0x55f106&&(_0x15e505&&!_0x417e5b&&(_0x1b2e8e=_0x55f106['length']-0x1,_0x136710['push'](_0x15e505)),function _0x25d84f(_0x248820){
_0x57de0a['each'](_0x248820,function(_0x508a4f,_0x54c612){
_0x57de0a['isFunction'](_0x54c612)?_0x1c51b2['unique']&&_0x1567b0['has'](_0x54c612)||_0x55f106['push'](_0x54c612):_0x54c612&&_0x54c612['length']&&'string'!==_0x57de0a['type'](_0x54c612)&&_0x25d84f(_0x54c612);

});

}(arguments),_0x15e505&&!_0x417e5b&&_0x429b91()),this;

},'remove':function(){
return _0x57de0a['each'](arguments,function(_0x61eadc,_0x5efe0f){
for(var _0x208938;
-0x1<(_0x208938=_0x57de0a['inArray'](_0x5efe0f,_0x55f106,_0x208938));
)_0x55f106['splice'](_0x208938,0x1),_0x208938<=_0x1b2e8e&&_0x1b2e8e--;

}),this;

},'has':function(_0x260f70){
return _0x260f70?-0x1<_0x57de0a['inArray'](_0x260f70,_0x55f106):0x0<_0x55f106['length'];

},'empty':function(){
return _0x55f106&&(_0x55f106=[]),this;

},'disable':function(){
return _0x3f2ce0=_0x136710=[],_0x55f106=_0x15e505='',this;

},'disabled':function(){
return!_0x55f106;

},'lock':function(){
return _0x3f2ce0=_0x136710=[],_0x15e505||_0x417e5b||(_0x55f106=_0x15e505=''),this;

},'locked':function(){
return!!_0x3f2ce0;

},'fireWith':function(_0x12d04f,_0x36351e){
return _0x3f2ce0||(_0x36351e=_0x36351e||[],_0x36351e=[_0x12d04f,_0x36351e['slice']?_0x36351e['slice']():_0x36351e],_0x136710['push'](_0x36351e),_0x417e5b||_0x429b91()),this;

},'fire':function(){
return _0x1567b0['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x17405e;

}
};
return _0x1567b0;

};
_0x57de0a['extend']({
'Deferred':function(_0x384952){
var _0xd5ce4c=[['notify','progress',_0x57de0a['Callbacks']('memory'),_0x57de0a['Callbacks']('memory'),0x2],['resolve','done',_0x57de0a['Callbacks']('once\x20memory'),_0x57de0a['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x57de0a['Callbacks']('once\x20memory'),_0x57de0a['Callbacks']('once\x20memory'),0x1,'rejected']],_0x364b81='pending',_0x5d209b={
'state':function(){
return _0x364b81;

},'always':function(){
return _0x218509['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x26a3ea){
return _0x5d209b['then'](null,_0x26a3ea);

},'pipe':function(){
var _0x256f96=arguments;
return _0x57de0a['Deferred'](function(_0x3827c9){
_0x57de0a['each'](_0xd5ce4c,function(_0x2cf22c,_0x8a3ee9){
var _0x1ec935=_0x57de0a['isFunction'](_0x256f96[_0x8a3ee9[0x4]])&&_0x256f96[_0x8a3ee9[0x4]];
_0x218509[_0x8a3ee9[0x1]](function(){
var _0x378a9d=_0x1ec935&&_0x1ec935['apply'](this,arguments);
_0x378a9d&&_0x57de0a['isFunction'](_0x378a9d['promise'])?_0x378a9d['promise']()['progress'](_0x3827c9['notify'])['done'](_0x3827c9['resolve'])['fail'](_0x3827c9['reject']):_0x3827c9[_0x8a3ee9[0x0]+'With'](this,_0x1ec935?[_0x378a9d]:arguments);

});

});
_0x256f96=null;

})['promise']();

},'then':function(_0x5d4d1d,_0x25709d,_0x4d2aef){
function _0x2ee1b8(_0x25c152,_0x49701e,_0x11ba5d,_0x4dc350){
return function(){
var _0x497132=this,_0x520fa=arguments,_0x55360f=function(){
var _0x1ae674,_0x57a871;
if(!(_0x25c152<_0x2f924f)){
if(_0x1ae674=_0x11ba5d['apply'](_0x497132,_0x520fa),_0x1ae674===_0x49701e['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x57a871=_0x1ae674&&('object'==typeof _0x1ae674||'function'==typeof _0x1ae674)&&_0x1ae674['then'];
_0x57de0a['isFunction'](_0x57a871)?_0x4dc350?_0x57a871['call'](_0x1ae674,_0x2ee1b8(_0x2f924f,_0x49701e,_0x3c938d,_0x4dc350),_0x2ee1b8(_0x2f924f,_0x49701e,_0x37ba31,_0x4dc350)):(_0x2f924f++,_0x57a871['call'](_0x1ae674,_0x2ee1b8(_0x2f924f,_0x49701e,_0x3c938d,_0x4dc350),_0x2ee1b8(_0x2f924f,_0x49701e,_0x37ba31,_0x4dc350),_0x2ee1b8(_0x2f924f,_0x49701e,_0x3c938d,_0x49701e['notifyWith']))):(_0x11ba5d!==_0x3c938d&&(_0x497132=void 0x0,_0x520fa=[_0x1ae674]),(_0x4dc350||_0x49701e['resolveWith'])(_0x497132,_0x520fa));

}
},_0x264dcb=_0x4dc350?_0x55360f:function(){
try{
_0x55360f();

}catch(_0x509eb8){
_0x57de0a['Deferred']['exceptionHook']&&_0x57de0a['Deferred']['exceptionHook'](_0x509eb8,_0x264dcb['stackTrace']),_0x25c152+0x1>=_0x2f924f&&(_0x11ba5d!==_0x37ba31&&(_0x497132=void 0x0,_0x520fa=[_0x509eb8]),_0x49701e['rejectWith'](_0x497132,_0x520fa));

}
};
_0x25c152?_0x264dcb():(_0x57de0a['Deferred']['getStackHook']&&(_0x264dcb['stackTrace']=_0x57de0a['Deferred']['getStackHook']()),_0xce29d5['setTimeout'](_0x264dcb));

};

}var _0x2f924f=0x0;
return _0x57de0a['Deferred'](function(_0xa78aef){
_0xd5ce4c[0x0][0x3]['add'](_0x2ee1b8(0x0,_0xa78aef,_0x57de0a['isFunction'](_0x4d2aef)?_0x4d2aef:_0x3c938d,_0xa78aef['notifyWith']));
_0xd5ce4c[0x1][0x3]['add'](_0x2ee1b8(0x0,_0xa78aef,_0x57de0a['isFunction'](_0x5d4d1d)?_0x5d4d1d:_0x3c938d));
_0xd5ce4c[0x2][0x3]['add'](_0x2ee1b8(0x0,_0xa78aef,_0x57de0a['isFunction'](_0x25709d)?_0x25709d:_0x37ba31));

})['promise']();

},'promise':function(_0x193586){
return null!=_0x193586?_0x57de0a['extend'](_0x193586,_0x5d209b):_0x5d209b;

}
},_0x218509={

};
return _0x57de0a['each'](_0xd5ce4c,function(_0x1b50bf,_0x4cdc55){
var _0xa3de70=_0x4cdc55[0x2],_0x32587d=_0x4cdc55[0x5];
_0x5d209b[_0x4cdc55[0x1]]=_0xa3de70['add'];
_0x32587d&&_0xa3de70['add'](function(){
_0x364b81=_0x32587d;

},_0xd5ce4c[0x3-_0x1b50bf][0x2]['disable'],_0xd5ce4c[0x0][0x2]['lock']);
_0xa3de70['add'](_0x4cdc55[0x3]['fire']);
_0x218509[_0x4cdc55[0x0]]=function(){
return _0x218509[_0x4cdc55[0x0]+'With'](this===_0x218509?void 0x0:this,arguments),this;

};
_0x218509[_0x4cdc55[0x0]+'With']=_0xa3de70['fireWith'];

}),_0x5d209b['promise'](_0x218509),_0x384952&&_0x384952['call'](_0x218509,_0x218509),_0x218509;

},'when':function(_0x1de18b){
var _0x1913f5=arguments['length'],_0x2ad78a=_0x1913f5,_0x27c146=Array(_0x2ad78a),_0x1e25d1=_0x1fe0f3['call'](arguments),_0x175194=_0x57de0a['Deferred'](),_0x39e656=function(_0x54f113){
return function(_0x38bac8){
_0x27c146[_0x54f113]=this;
_0x1e25d1[_0x54f113]=0x1<arguments['length']?_0x1fe0f3['call'](arguments):_0x38bac8;
--_0x1913f5||_0x175194['resolveWith'](_0x27c146,_0x1e25d1);

};

};
if(0x1>=_0x1913f5&&(_0x5287e1(_0x1de18b,_0x175194['done'](_0x39e656(_0x2ad78a))['resolve'],_0x175194['reject'],!_0x1913f5),'pending'===_0x175194['state']()||_0x57de0a['isFunction'](_0x1e25d1[_0x2ad78a]&&_0x1e25d1[_0x2ad78a]['then'])))return _0x175194['then']();
for(;
_0x2ad78a--;
)_0x5287e1(_0x1e25d1[_0x2ad78a],_0x39e656(_0x2ad78a),_0x175194['reject']);
return _0x175194['promise']();

}
});
var _0x5c2831=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x57de0a['Deferred']['exceptionHook']=function(_0x59f4c7,_0x580f41){
_0xce29d5['console']&&_0xce29d5['console']['warn']&&_0x59f4c7&&_0x5c2831['test'](_0x59f4c7['name'])&&_0xce29d5['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x59f4c7['message'],_0x59f4c7['stack'],_0x580f41);

};
_0x57de0a['readyException']=function(_0x49aa0f){
_0xce29d5['setTimeout'](function(){
throw _0x49aa0f;

});

};
var _0x122144=_0x57de0a['Deferred']();
_0x57de0a['fn']['ready']=function(_0x4e3dcd){
return _0x122144['then'](_0x4e3dcd)['catch'](function(_0x371d1e){
_0x57de0a['readyException'](_0x371d1e);

}),this;

};
_0x57de0a['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x4bf12c){
(!0x0===_0x4bf12c?--_0x57de0a['readyWait']:_0x57de0a['isReady'])||(_0x57de0a['isReady']=!0x0,!0x0!==_0x4bf12c&&0x0<--_0x57de0a['readyWait']||_0x122144['resolveWith'](_0x3dd10e,[_0x57de0a]));

}
});
_0x57de0a['ready']['then']=_0x122144['then'];
'complete'===_0x3dd10e['readyState']||'loading'!==_0x3dd10e['readyState']&&!_0x3dd10e['documentElement']['doScroll']?_0xce29d5['setTimeout'](_0x57de0a['ready']):(_0x3dd10e['addEventListener']('DOMContentLoaded',_0x4c6107),_0xce29d5['addEventListener']('load',_0x4c6107));
var _0x17c1fa=function(_0x508de5,_0x35c968,_0x59716c,_0x36d8d0,_0x1e9574,_0x3a3bf1,_0x407623){
var _0x57b98e=0x0,_0x3e4fad=_0x508de5['length'],_0x50ffe4=null==_0x59716c;
if('object'===_0x57de0a['type'](_0x59716c))for(_0x57b98e in(_0x1e9574=!0x0,_0x59716c))_0x17c1fa(_0x508de5,_0x35c968,_0x57b98e,_0x59716c[_0x57b98e],!0x0,_0x3a3bf1,_0x407623);
else if(void 0x0!==_0x36d8d0&&(_0x1e9574=!0x0,_0x57de0a['isFunction'](_0x36d8d0)||(_0x407623=!0x0),_0x50ffe4&&(_0x407623?(_0x35c968['call'](_0x508de5,_0x36d8d0),_0x35c968=null):(_0x50ffe4=_0x35c968,_0x35c968=function(_0x525f78,_0x5b744e,_0xcffc60){
return _0x50ffe4['call'](_0x57de0a(_0x525f78),_0xcffc60);

})),_0x35c968))for(;
_0x57b98e<_0x3e4fad;
_0x57b98e++)_0x35c968(_0x508de5[_0x57b98e],_0x59716c,_0x407623?_0x36d8d0:_0x36d8d0['call'](_0x508de5[_0x57b98e],_0x57b98e,_0x35c968(_0x508de5[_0x57b98e],_0x59716c)));
return _0x1e9574?_0x508de5:_0x50ffe4?_0x35c968['call'](_0x508de5):_0x3e4fad?_0x35c968(_0x508de5[0x0],_0x59716c):_0x3a3bf1;

},_0x4b2c3b=function(_0x281bd6){
return 0x1===_0x281bd6['nodeType']||0x9===_0x281bd6['nodeType']||!+_0x281bd6['nodeType'];

};
_0x3c2bce['uid']=0x1;
_0x3c2bce['prototype']={
'cache':function(_0x2ad0c7){
var _0x3b7abc=_0x2ad0c7[this['expando']];
return _0x3b7abc||(_0x3b7abc={

},_0x4b2c3b(_0x2ad0c7)&&(_0x2ad0c7['nodeType']?_0x2ad0c7[this['expando']]=_0x3b7abc:Object['defineProperty'](_0x2ad0c7,this['expando'],{
'value':_0x3b7abc,'configurable':!0x0
}))),_0x3b7abc;

},'set':function(_0x4aea8d,_0x37dd9f,_0x44769e){
var _0x16a7ac;
_0x4aea8d=this['cache'](_0x4aea8d);
if('string'==typeof _0x37dd9f)_0x4aea8d[_0x57de0a['camelCase'](_0x37dd9f)]=_0x44769e;
else for(_0x16a7ac in _0x37dd9f)_0x4aea8d[_0x57de0a['camelCase'](_0x16a7ac)]=_0x37dd9f[_0x16a7ac];
return _0x4aea8d;

},'get':function(_0x45b5ab,_0x26c11f){
return void 0x0===_0x26c11f?this['cache'](_0x45b5ab):_0x45b5ab[this['expando']]&&_0x45b5ab[this['expando']][_0x57de0a['camelCase'](_0x26c11f)];

},'access':function(_0x5dd8ff,_0x4ab127,_0x487a24){
return void 0x0===_0x4ab127||_0x4ab127&&'string'==typeof _0x4ab127&&void 0x0===_0x487a24?this['get'](_0x5dd8ff,_0x4ab127):(this['set'](_0x5dd8ff,_0x4ab127,_0x487a24),void 0x0!==_0x487a24?_0x487a24:_0x4ab127);

},'remove':function(_0x3303a4,_0x14f9e5){
var _0x1ef9af,_0xc4bcdb=_0x3303a4[this['expando']];
if(void 0x0!==_0xc4bcdb){
if(void 0x0!==_0x14f9e5){
Array['isArray'](_0x14f9e5)?_0x14f9e5=_0x14f9e5['map'](_0x57de0a['camelCase']):(_0x14f9e5=_0x57de0a['camelCase'](_0x14f9e5),_0x14f9e5=_0x14f9e5 in _0xc4bcdb?[_0x14f9e5]:_0x14f9e5['match'](_0xe3163f)||[]);
for(_0x1ef9af=_0x14f9e5['length'];
_0x1ef9af--;
)delete _0xc4bcdb[_0x14f9e5[_0x1ef9af]];

}(void 0x0===_0x14f9e5||_0x57de0a['isEmptyObject'](_0xc4bcdb))&&(_0x3303a4['nodeType']?_0x3303a4[this['expando']]=void 0x0:delete _0x3303a4[this['expando']]);

}
},'hasData':function(_0x2ad40b){
_0x2ad40b=_0x2ad40b[this['expando']];
return void 0x0!==_0x2ad40b&&!_0x57de0a['isEmptyObject'](_0x2ad40b);

}
};
var _0x154e50=new _0x3c2bce(),_0x5020c5=new _0x3c2bce(),_0x33cd63=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x58ce2c=/[A-Z]/g;
_0x57de0a['extend']({
'hasData':function(_0x50187b){
return _0x5020c5['hasData'](_0x50187b)||_0x154e50['hasData'](_0x50187b);

},'data':function(_0x22063a,_0x3b2a2e,_0x587485){
return _0x5020c5['access'](_0x22063a,_0x3b2a2e,_0x587485);

},'removeData':function(_0x376c81,_0x280321){
_0x5020c5['remove'](_0x376c81,_0x280321);

},'_data':function(_0x435c27,_0x30eac4,_0x4eb739){
return _0x154e50['access'](_0x435c27,_0x30eac4,_0x4eb739);

},'_removeData':function(_0x207a2a,_0x3e8d9e){
_0x154e50['remove'](_0x207a2a,_0x3e8d9e);

}
});
_0x57de0a['fn']['extend']({
'data':function(_0x567de0,_0x177c28){
var _0x415b3b,_0x395e9e,_0x406a6b,_0x2ccde8=this[0x0],_0x19ea4f=_0x2ccde8&&_0x2ccde8['attributes'];
if(void 0x0===_0x567de0){
if(this['length']&&(_0x406a6b=_0x5020c5['get'](_0x2ccde8),0x1===_0x2ccde8['nodeType']&&!_0x154e50['get'](_0x2ccde8,'hasDataAttrs'))){
for(_0x415b3b=_0x19ea4f['length'];
_0x415b3b--;
)_0x19ea4f[_0x415b3b]&&(_0x395e9e=_0x19ea4f[_0x415b3b]['name'],0x0===_0x395e9e['indexOf']('data-')&&(_0x395e9e=_0x57de0a['camelCase'](_0x395e9e['slice'](0x5)),_0x447fd8(_0x2ccde8,_0x395e9e,_0x406a6b[_0x395e9e])));
_0x154e50['set'](_0x2ccde8,'hasDataAttrs',!0x0);

}return _0x406a6b;

}return'object'==typeof _0x567de0?this['each'](function(){
_0x5020c5['set'](this,_0x567de0);

}):_0x17c1fa(this,function(_0x136517){
var _0x590d4e;
if(_0x2ccde8&&void 0x0===_0x136517){
if((_0x590d4e=_0x5020c5['get'](_0x2ccde8,_0x567de0),void 0x0!==_0x590d4e)||(_0x590d4e=_0x447fd8(_0x2ccde8,_0x567de0),void 0x0!==_0x590d4e))return _0x590d4e;

}else this['each'](function(){
_0x5020c5['set'](this,_0x567de0,_0x136517);

});

},null,_0x177c28,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x8f143b){
return this['each'](function(){
_0x5020c5['remove'](this,_0x8f143b);

});

}
});
_0x57de0a['extend']({
'queue':function(_0x3d0b90,_0x287a8f,_0x48ac3b){
var _0x40d748;
if(_0x3d0b90)return _0x287a8f=(_0x287a8f||'fx')+'queue',_0x40d748=_0x154e50['get'](_0x3d0b90,_0x287a8f),_0x48ac3b&&(!_0x40d748||Array['isArray'](_0x48ac3b)?_0x40d748=_0x154e50['access'](_0x3d0b90,_0x287a8f,_0x57de0a['makeArray'](_0x48ac3b)):_0x40d748['push'](_0x48ac3b)),_0x40d748||[];

},'dequeue':function(_0x1ef1a5,_0x490a93){
_0x490a93=_0x490a93||'fx';
var _0x5a073e=_0x57de0a['queue'](_0x1ef1a5,_0x490a93),_0x1666f1=_0x5a073e['length'],_0x7f099b=_0x5a073e['shift'](),_0x7973ea=_0x57de0a['_queueHooks'](_0x1ef1a5,_0x490a93),_0x3cbd49=function(){
_0x57de0a['dequeue'](_0x1ef1a5,_0x490a93);

};
'inprogress'===_0x7f099b&&(_0x7f099b=_0x5a073e['shift'](),_0x1666f1--);
_0x7f099b&&('fx'===_0x490a93&&_0x5a073e['unshift']('inprogress'),delete _0x7973ea['stop'],_0x7f099b['call'](_0x1ef1a5,_0x3cbd49,_0x7973ea));
!_0x1666f1&&_0x7973ea&&_0x7973ea['empty']['fire']();

},'_queueHooks':function(_0xb994cb,_0x48f264){
var _0xb49922=_0x48f264+'queueHooks';
return _0x154e50['get'](_0xb994cb,_0xb49922)||_0x154e50['access'](_0xb994cb,_0xb49922,{
'empty':_0x57de0a['Callbacks']('once\x20memory')['add'](function(){
_0x154e50['remove'](_0xb994cb,[_0x48f264+'queue',_0xb49922]);

})
});

}
});
_0x57de0a['fn']['extend']({
'queue':function(_0x327017,_0xfdb64c){
var _0x56ae78=0x2;
return'string'!=typeof _0x327017&&(_0xfdb64c=_0x327017,_0x327017='fx',_0x56ae78--),arguments['length']<_0x56ae78?_0x57de0a['queue'](this[0x0],_0x327017):void 0x0===_0xfdb64c?this:this['each'](function(){
var _0x59dd8=_0x57de0a['queue'](this,_0x327017,_0xfdb64c);
_0x57de0a['_queueHooks'](this,_0x327017);
'fx'===_0x327017&&'inprogress'!==_0x59dd8[0x0]&&_0x57de0a['dequeue'](this,_0x327017);

});

},'dequeue':function(_0xce6ca7){
return this['each'](function(){
_0x57de0a['dequeue'](this,_0xce6ca7);

});

},'clearQueue':function(_0x37d03d){
return this['queue'](_0x37d03d||'fx',[]);

},'promise':function(_0x31fd2d,_0x2bf119){
var _0x16ca1f,_0x5ae22b=0x1,_0x1e98d2=_0x57de0a['Deferred'](),_0xe4a871=this,_0x2b7ddc=this['length'],_0x237a86=function(){
--_0x5ae22b||_0x1e98d2['resolveWith'](_0xe4a871,[_0xe4a871]);

};
'string'!=typeof _0x31fd2d&&(_0x2bf119=_0x31fd2d,_0x31fd2d=void 0x0);
for(_0x31fd2d=_0x31fd2d||'fx';
_0x2b7ddc--;
)(_0x16ca1f=_0x154e50['get'](_0xe4a871[_0x2b7ddc],_0x31fd2d+'queueHooks'))&&_0x16ca1f['empty']&&(_0x5ae22b++,_0x16ca1f['empty']['add'](_0x237a86));
return _0x237a86(),_0x1e98d2['promise'](_0x2bf119);

}
});
var _0x1ab9da=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x4075cf=RegExp('^(?:([+-])=|)('+_0x1ab9da+')([a-z%]*)$','i'),_0x474deb=['Top','Right','Bottom','Left'],_0x1bc2d7=function(_0x12763b,_0x3ce937){
return _0x12763b=_0x3ce937||_0x12763b,'none'===_0x12763b['style']['display']||''===_0x12763b['style']['display']&&_0x57de0a['contains'](_0x12763b['ownerDocument'],_0x12763b)&&'none'===_0x57de0a['css'](_0x12763b,'display');

},_0x252e35=function(_0x2f4d78,_0x15f411,_0xb2f771,_0x14c432){
var _0x314497,_0xbd6388={

};
for(_0x314497 in _0x15f411)_0xbd6388[_0x314497]=_0x2f4d78['style'][_0x314497],_0x2f4d78['style'][_0x314497]=_0x15f411[_0x314497];
_0xb2f771=_0xb2f771['apply'](_0x2f4d78,_0x14c432||[]);
for(_0x314497 in _0x15f411)_0x2f4d78['style'][_0x314497]=_0xbd6388[_0x314497];
return _0xb2f771;

},_0x5bf569={

};
_0x57de0a['fn']['extend']({
'show':function(){
return _0xc28f93(this,!0x0);

},'hide':function(){
return _0xc28f93(this);

},'toggle':function(_0x1dbdb7){
return'boolean'==typeof _0x1dbdb7?_0x1dbdb7?this['show']():this['hide']():this['each'](function(){
_0x1bc2d7(this)?_0x57de0a(this)['show']():_0x57de0a(this)['hide']();

});

}
});
var _0x5e816e=/^(?:checkbox|radio)$/i,_0x918f44=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x4b98f5=/^$|\/(?:java|ecma)script/i,_0x758f47={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x758f47['optgroup']=_0x758f47['option'];
_0x758f47['tbody']=_0x758f47['tfoot']=_0x758f47['colgroup']=_0x758f47['caption']=_0x758f47['thead'];
_0x758f47['th']=_0x758f47['td'];
var _0x35b45a=/<|&#?\w+;
/,_0x132d7c=_0x3dd10e['createDocumentFragment']()['appendChild'](_0x3dd10e['createElement']('div')),_0x1f51ae=_0x3dd10e['createElement']('input');
_0x1f51ae['setAttribute']('type','radio');
_0x1f51ae['setAttribute']('checked','checked');
_0x1f51ae['setAttribute']('name','t');
_0x132d7c['appendChild'](_0x1f51ae);
_0x115066['checkClone']=_0x132d7c['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x132d7c['innerHTML']='<textarea>x</textarea>';
_0x115066['noCloneChecked']=!!_0x132d7c['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x4a9fea=_0x3dd10e['documentElement'],_0x36847f=/^key/,_0x2c5339=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x21422a=/^([^.]*)(?:\.(.+)|)/;
_0x57de0a['event']={
'global':{

},'add':function(_0x3bc6be,_0x203fd0,_0x320e77,_0x121543,_0x55d594){
var _0x97ae2e,_0x504bdb,_0x186e0f,_0x34be5b,_0xb0aa52,_0x32e8e8,_0x3f88ab,_0x4f4810,_0x1664bc,_0x89a453;
if(_0xb0aa52=_0x154e50['get'](_0x3bc6be)){
_0x320e77['handler']&&(_0x97ae2e=_0x320e77,_0x320e77=_0x97ae2e['handler'],_0x55d594=_0x97ae2e['selector']);
_0x55d594&&_0x57de0a['find']['matchesSelector'](_0x4a9fea,_0x55d594);
_0x320e77['guid']||(_0x320e77['guid']=_0x57de0a['guid']++);
(_0x34be5b=_0xb0aa52['events'])||(_0x34be5b=_0xb0aa52['events']={

});
(_0x504bdb=_0xb0aa52['handle'])||(_0x504bdb=_0xb0aa52['handle']=function(_0x17177c){
return'undefined'!=typeof _0x57de0a&&_0x57de0a['event']['triggered']!==_0x17177c['type']?_0x57de0a['event']['dispatch']['apply'](_0x3bc6be,arguments):void 0x0;

});
_0x203fd0=(_0x203fd0||'')['match'](_0xe3163f)||[''];
for(_0xb0aa52=_0x203fd0['length'];
_0xb0aa52--;
)_0x186e0f=_0x21422a['exec'](_0x203fd0[_0xb0aa52])||[],_0x1664bc=_0x89a453=_0x186e0f[0x1],_0x186e0f=(_0x186e0f[0x2]||'')['split']('.')['sort'](),_0x1664bc&&(_0x3f88ab=_0x57de0a['event']['special'][_0x1664bc]||{

},_0x1664bc=(_0x55d594?_0x3f88ab['delegateType']:_0x3f88ab['bindType'])||_0x1664bc,_0x3f88ab=_0x57de0a['event']['special'][_0x1664bc]||{

},_0x32e8e8=_0x57de0a['extend']({
'type':_0x1664bc,'origType':_0x89a453,'data':_0x121543,'handler':_0x320e77,'guid':_0x320e77['guid'],'selector':_0x55d594,'needsContext':_0x55d594&&_0x57de0a['expr']['match']['needsContext']['test'](_0x55d594),'namespace':_0x186e0f['join']('.')
},_0x97ae2e),(_0x4f4810=_0x34be5b[_0x1664bc])||(_0x4f4810=_0x34be5b[_0x1664bc]=[],_0x4f4810['delegateCount']=0x0,_0x3f88ab['setup']&&!0x1!==_0x3f88ab['setup']['call'](_0x3bc6be,_0x121543,_0x186e0f,_0x504bdb)||_0x3bc6be['addEventListener']&&_0x3bc6be['addEventListener'](_0x1664bc,_0x504bdb)),_0x3f88ab['add']&&(_0x3f88ab['add']['call'](_0x3bc6be,_0x32e8e8),_0x32e8e8['handler']['guid']||(_0x32e8e8['handler']['guid']=_0x320e77['guid'])),_0x55d594?_0x4f4810['splice'](_0x4f4810['delegateCount']++,0x0,_0x32e8e8):_0x4f4810['push'](_0x32e8e8),_0x57de0a['event']['global'][_0x1664bc]=!0x0);

}
},'remove':function(_0x24e5a7,_0xcb74cb,_0x53d6f8,_0x4cb1e1,_0x2c5ca0){
var _0x432724,_0x610367,_0x1d2e2a,_0x202ba4,_0x50cecc,_0x297e41,_0x4c5471,_0x2a1af9,_0x6a8b43,_0x58a0c2,_0x218a84,_0x301bd9=_0x154e50['hasData'](_0x24e5a7)&&_0x154e50['get'](_0x24e5a7);
if(_0x301bd9&&(_0x202ba4=_0x301bd9['events'])){
_0xcb74cb=(_0xcb74cb||'')['match'](_0xe3163f)||[''];
for(_0x50cecc=_0xcb74cb['length'];
_0x50cecc--;
)if(_0x1d2e2a=_0x21422a['exec'](_0xcb74cb[_0x50cecc])||[],_0x6a8b43=_0x218a84=_0x1d2e2a[0x1],_0x58a0c2=(_0x1d2e2a[0x2]||'')['split']('.')['sort'](),_0x6a8b43){
_0x4c5471=_0x57de0a['event']['special'][_0x6a8b43]||{

};
_0x6a8b43=(_0x4cb1e1?_0x4c5471['delegateType']:_0x4c5471['bindType'])||_0x6a8b43;
_0x2a1af9=_0x202ba4[_0x6a8b43]||[];
_0x1d2e2a=_0x1d2e2a[0x2]&&RegExp('(^|\x5c.)'+_0x58a0c2['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x610367=_0x432724=_0x2a1af9['length'];
_0x432724--;
)_0x297e41=_0x2a1af9[_0x432724],!_0x2c5ca0&&_0x218a84!==_0x297e41['origType']||_0x53d6f8&&_0x53d6f8['guid']!==_0x297e41['guid']||_0x1d2e2a&&!_0x1d2e2a['test'](_0x297e41['namespace'])||_0x4cb1e1&&_0x4cb1e1!==_0x297e41['selector']&&('**'!==_0x4cb1e1||!_0x297e41['selector'])||(_0x2a1af9['splice'](_0x432724,0x1),_0x297e41['selector']&&_0x2a1af9['delegateCount']--,_0x4c5471['remove']&&_0x4c5471['remove']['call'](_0x24e5a7,_0x297e41));
_0x610367&&!_0x2a1af9['length']&&(_0x4c5471['teardown']&&!0x1!==_0x4c5471['teardown']['call'](_0x24e5a7,_0x58a0c2,_0x301bd9['handle'])||_0x57de0a['removeEvent'](_0x24e5a7,_0x6a8b43,_0x301bd9['handle']),delete _0x202ba4[_0x6a8b43]);

}else for(_0x6a8b43 in _0x202ba4)_0x57de0a['event']['remove'](_0x24e5a7,_0x6a8b43+_0xcb74cb[_0x50cecc],_0x53d6f8,_0x4cb1e1,!0x0);
_0x57de0a['isEmptyObject'](_0x202ba4)&&_0x154e50['remove'](_0x24e5a7,'handle\x20events');

}
},'dispatch':function(_0xed6ba0){
var _0x6fecce=_0x57de0a['event']['fix'](_0xed6ba0),_0x81b924,_0x98cb47,_0x39ce80,_0x1537a7,_0x512d6a,_0x57747f,_0x361a2c=Array(arguments['length']);
_0x98cb47=(_0x154e50['get'](this,'events')||{

})[_0x6fecce['type']]||[];
var _0x447640=_0x57de0a['event']['special'][_0x6fecce['type']]||{

};
_0x361a2c[0x0]=_0x6fecce;
for(_0x81b924=0x1;
_0x81b924<arguments['length'];
_0x81b924++)_0x361a2c[_0x81b924]=arguments[_0x81b924];
if(_0x6fecce['delegateTarget']=this,!_0x447640['preDispatch']||!0x1!==_0x447640['preDispatch']['call'](this,_0x6fecce)){
_0x57747f=_0x57de0a['event']['handlers']['call'](this,_0x6fecce,_0x98cb47);
for(_0x81b924=0x0;
(_0x1537a7=_0x57747f[_0x81b924++])&&!_0x6fecce['isPropagationStopped']();
){
_0x6fecce['currentTarget']=_0x1537a7['elem'];
for(_0x98cb47=0x0;
(_0x512d6a=_0x1537a7['handlers'][_0x98cb47++])&&!_0x6fecce['isImmediatePropagationStopped']();
)_0x6fecce['rnamespace']&&!_0x6fecce['rnamespace']['test'](_0x512d6a['namespace'])||(_0x6fecce['handleObj']=_0x512d6a,_0x6fecce['data']=_0x512d6a['data'],_0x39ce80=((_0x57de0a['event']['special'][_0x512d6a['origType']]||{

})['handle']||_0x512d6a['handler'])['apply'](_0x1537a7['elem'],_0x361a2c),void 0x0!==_0x39ce80&&!0x1===(_0x6fecce['result']=_0x39ce80)&&(_0x6fecce['preventDefault'](),_0x6fecce['stopPropagation']()));

}return _0x447640['postDispatch']&&_0x447640['postDispatch']['call'](this,_0x6fecce),_0x6fecce['result'];

}
},'handlers':function(_0x56517a,_0x213bc9){
var _0x8edeab,_0x42c9ab,_0x420d24,_0x24439a,_0x37e71b,_0x37fb23=[],_0x4da02c=_0x213bc9['delegateCount'],_0x31828c=_0x56517a['target'];
if(_0x4da02c&&_0x31828c['nodeType']&&!('click'===_0x56517a['type']&&0x1<=_0x56517a['button']))for(;
_0x31828c!==this;
_0x31828c=_0x31828c['parentNode']||this)if(0x1===_0x31828c['nodeType']&&('click'!==_0x56517a['type']||!0x0!==_0x31828c['disabled'])){
_0x24439a=[];
_0x37e71b={

};
for(_0x8edeab=0x0;
_0x8edeab<_0x4da02c;
_0x8edeab++)_0x42c9ab=_0x213bc9[_0x8edeab],_0x420d24=_0x42c9ab['selector']+'\x20',void 0x0===_0x37e71b[_0x420d24]&&(_0x37e71b[_0x420d24]=_0x42c9ab['needsContext']?-0x1<_0x57de0a(_0x420d24,this)['index'](_0x31828c):_0x57de0a['find'](_0x420d24,this,null,[_0x31828c])['length']),_0x37e71b[_0x420d24]&&_0x24439a['push'](_0x42c9ab);
_0x24439a['length']&&_0x37fb23['push']({
'elem':_0x31828c,'handlers':_0x24439a
});

}return _0x31828c=this,_0x4da02c<_0x213bc9['length']&&_0x37fb23['push']({
'elem':_0x31828c,'handlers':_0x213bc9['slice'](_0x4da02c)
}),_0x37fb23;

},'addProp':function(_0x38319b,_0x49713f){
Object['defineProperty'](_0x57de0a['Event']['prototype'],_0x38319b,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x57de0a['isFunction'](_0x49713f)?function(){
if(this['originalEvent'])return _0x49713f(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x38319b];

},'set':function(_0x187b70){
Object['defineProperty'](this,_0x38319b,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x187b70
});

}
});

},'fix':function(_0x36f589){
return _0x36f589[_0x57de0a['expando']]?_0x36f589:new _0x57de0a['Event'](_0x36f589);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x565ca6()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x565ca6()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x50290e(this,'input'))return this['click'](),!0x1;

},'_default':function(_0xe07a99){
return _0x50290e(_0xe07a99['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x2db197){
void 0x0!==_0x2db197['result']&&_0x2db197['originalEvent']&&(_0x2db197['originalEvent']['returnValue']=_0x2db197['result']);

}
}
}
};
_0x57de0a['removeEvent']=function(_0x25e4b1,_0x3ef7ad,_0x25d91e){
_0x25e4b1['removeEventListener']&&_0x25e4b1['removeEventListener'](_0x3ef7ad,_0x25d91e);

};
_0x57de0a['Event']=function(_0x3bdb00,_0x38c3fb){
return this instanceof _0x57de0a['Event']?(_0x3bdb00&&_0x3bdb00['type']?(this['originalEvent']=_0x3bdb00,this['type']=_0x3bdb00['type'],this['isDefaultPrevented']=_0x3bdb00['defaultPrevented']||void 0x0===_0x3bdb00['defaultPrevented']&&!0x1===_0x3bdb00['returnValue']?_0x4e15e9:_0x133550,this['target']=_0x3bdb00['target']&&0x3===_0x3bdb00['target']['nodeType']?_0x3bdb00['target']['parentNode']:_0x3bdb00['target'],this['currentTarget']=_0x3bdb00['currentTarget'],this['relatedTarget']=_0x3bdb00['relatedTarget']):this['type']=_0x3bdb00,_0x38c3fb&&_0x57de0a['extend'](this,_0x38c3fb),this['timeStamp']=_0x3bdb00&&_0x3bdb00['timeStamp']||_0x57de0a['now'](),void(this[_0x57de0a['expando']]=!0x0)):new _0x57de0a['Event'](_0x3bdb00,_0x38c3fb);

};
_0x57de0a['Event']['prototype']={
'constructor':_0x57de0a['Event'],'isDefaultPrevented':_0x133550,'isPropagationStopped':_0x133550,'isImmediatePropagationStopped':_0x133550,'isSimulated':!0x1,'preventDefault':function(){
var _0x2b6f22=this['originalEvent'];
this['isDefaultPrevented']=_0x4e15e9;
_0x2b6f22&&!this['isSimulated']&&_0x2b6f22['preventDefault']();

},'stopPropagation':function(){
var _0xafcc1f=this['originalEvent'];
this['isPropagationStopped']=_0x4e15e9;
_0xafcc1f&&!this['isSimulated']&&_0xafcc1f['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x58e2fd=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x4e15e9;
_0x58e2fd&&!this['isSimulated']&&_0x58e2fd['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x57de0a['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x2ae6de){
var _0x428237=_0x2ae6de['button'];
return null==_0x2ae6de['which']&&_0x36847f['test'](_0x2ae6de['type'])?null!=_0x2ae6de['charCode']?_0x2ae6de['charCode']:_0x2ae6de['keyCode']:!_0x2ae6de['which']&&void 0x0!==_0x428237&&_0x2c5339['test'](_0x2ae6de['type'])?0x1&_0x428237?0x1:0x2&_0x428237?0x3:0x4&_0x428237?0x2:0x0:_0x2ae6de['which'];

}
},_0x57de0a['event']['addProp']);
_0x57de0a['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x2a90ce,_0x3bdb6a){
_0x57de0a['event']['special'][_0x2a90ce]={
'delegateType':_0x3bdb6a,'bindType':_0x3bdb6a,'handle':function(_0x125148){
var _0x1c9112,_0x1a231c=_0x125148['relatedTarget'],_0xc9eb42=_0x125148['handleObj'];
return _0x1a231c&&(_0x1a231c===this||_0x57de0a['contains'](this,_0x1a231c))||(_0x125148['type']=_0xc9eb42['origType'],_0x1c9112=_0xc9eb42['handler']['apply'](this,arguments),_0x125148['type']=_0x3bdb6a),_0x1c9112;

}
};

});
_0x57de0a['fn']['extend']({
'on':function(_0x51aab7,_0x1f6b85,_0x3312be,_0x4587d4){
return _0x3c97aa(this,_0x51aab7,_0x1f6b85,_0x3312be,_0x4587d4);

},'one':function(_0x50f836,_0x38a753,_0x33f8fc,_0x1c2ccf){
return _0x3c97aa(this,_0x50f836,_0x38a753,_0x33f8fc,_0x1c2ccf,0x1);

},'off':function(_0x169b9c,_0x5ca4e4,_0x1854e6){
var _0x164ba0,_0xfa39dc;
if(_0x169b9c&&_0x169b9c['preventDefault']&&_0x169b9c['handleObj'])return _0x164ba0=_0x169b9c['handleObj'],_0x57de0a(_0x169b9c['delegateTarget'])['off'](_0x164ba0['namespace']?_0x164ba0['origType']+'.'+_0x164ba0['namespace']:_0x164ba0['origType'],_0x164ba0['selector'],_0x164ba0['handler']),this;
if('object'==typeof _0x169b9c){
for(_0xfa39dc in _0x169b9c)this['off'](_0xfa39dc,_0x5ca4e4,_0x169b9c[_0xfa39dc]);
return this;

}return!0x1!==_0x5ca4e4&&'function'!=typeof _0x5ca4e4||(_0x1854e6=_0x5ca4e4,_0x5ca4e4=void 0x0),!0x1===_0x1854e6&&(_0x1854e6=_0x133550),this['each'](function(){
_0x57de0a['event']['remove'](this,_0x169b9c,_0x1854e6,_0x5ca4e4);

});

}
});
var _0x873a88=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x201219=/<script|<style|<link/i,_0x17ff9b=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x1d7caa=/^true\/(.*)/,_0x1bd551=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x57de0a['extend']({
'htmlPrefilter':function(_0x22efbf){
return _0x22efbf['replace'](_0x873a88,'<$1></$2>');

},'clone':function(_0x541752,_0x4d222d,_0x31a65b){
var _0x1ff17b,_0x2a127d,_0x5bcea3,_0x49e298,_0x3b1f25=_0x541752['cloneNode'](!0x0),_0x50647c=_0x57de0a['contains'](_0x541752['ownerDocument'],_0x541752);
if(!_0x115066['noCloneChecked']&&!(0x1!==_0x541752['nodeType']&&0xb!==_0x541752['nodeType']||_0x57de0a['isXMLDoc'](_0x541752))){
_0x49e298=_0x41ab02(_0x3b1f25);
_0x5bcea3=_0x41ab02(_0x541752);
_0x1ff17b=0x0;
for(_0x2a127d=_0x5bcea3['length'];
_0x1ff17b<_0x2a127d;
_0x1ff17b++){
var _0x53ef69=_0x5bcea3[_0x1ff17b],_0x29f128=_0x49e298[_0x1ff17b],_0x531b5f=_0x29f128['nodeName']['toLowerCase']();
'input'===_0x531b5f&&_0x5e816e['test'](_0x53ef69['type'])?_0x29f128['checked']=_0x53ef69['checked']:'input'!==_0x531b5f&&'textarea'!==_0x531b5f||(_0x29f128['defaultValue']=_0x53ef69['defaultValue']);

}
}if(_0x4d222d)if(_0x31a65b){
_0x5bcea3=_0x5bcea3||_0x41ab02(_0x541752);
_0x49e298=_0x49e298||_0x41ab02(_0x3b1f25);
_0x1ff17b=0x0;
for(_0x2a127d=_0x5bcea3['length'];
_0x1ff17b<_0x2a127d;
_0x1ff17b++)_0x4a6bc5(_0x5bcea3[_0x1ff17b],_0x49e298[_0x1ff17b]);

}else _0x4a6bc5(_0x541752,_0x3b1f25);
return _0x49e298=_0x41ab02(_0x3b1f25,'script'),0x0<_0x49e298['length']&&_0x516390(_0x49e298,!_0x50647c&&_0x41ab02(_0x541752,'script')),_0x3b1f25;

},'cleanData':function(_0x753515){
for(var _0x370147,_0x51d641,_0x51bf8f,_0x17b64e=_0x57de0a['event']['special'],_0x351bda=0x0;
void 0x0!==(_0x51d641=_0x753515[_0x351bda]);
_0x351bda++)if(_0x4b2c3b(_0x51d641)){
if(_0x370147=_0x51d641[_0x154e50['expando']]){
if(_0x370147['events'])for(_0x51bf8f in _0x370147['events'])_0x17b64e[_0x51bf8f]?_0x57de0a['event']['remove'](_0x51d641,_0x51bf8f):_0x57de0a['removeEvent'](_0x51d641,_0x51bf8f,_0x370147['handle']);
_0x51d641[_0x154e50['expando']]=void 0x0;

}_0x51d641[_0x5020c5['expando']]&&(_0x51d641[_0x5020c5['expando']]=void 0x0);

}
}
});
_0x57de0a['fn']['extend']({
'detach':function(_0x4169cd){
return _0x5bddf7(this,_0x4169cd,!0x0);

},'remove':function(_0x15228f){
return _0x5bddf7(this,_0x15228f);

},'text':function(_0x476607){
return _0x17c1fa(this,function(_0x17daab){
return void 0x0===_0x17daab?_0x57de0a['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x17daab);

});

},null,_0x476607,arguments['length']);

},'append':function(){
return _0xf7354b(this,arguments,function(_0x34b1f3){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x4afae8(this,_0x34b1f3)['appendChild'](_0x34b1f3);

});

},'prepend':function(){
return _0xf7354b(this,arguments,function(_0x360ddf){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x267940=_0x4afae8(this,_0x360ddf);
_0x267940['insertBefore'](_0x360ddf,_0x267940['firstChild']);

}
});

},'before':function(){
return _0xf7354b(this,arguments,function(_0x5246f8){
this['parentNode']&&this['parentNode']['insertBefore'](_0x5246f8,this);

});

},'after':function(){
return _0xf7354b(this,arguments,function(_0x390ac4){
this['parentNode']&&this['parentNode']['insertBefore'](_0x390ac4,this['nextSibling']);

});

},'empty':function(){
for(var _0x542c8d,_0x34e3b0=0x0;
null!=(_0x542c8d=this[_0x34e3b0]);
_0x34e3b0++)0x1===_0x542c8d['nodeType']&&(_0x57de0a['cleanData'](_0x41ab02(_0x542c8d,!0x1)),_0x542c8d['textContent']='');
return this;

},'clone':function(_0x205316,_0x3d96bd){
return _0x205316=null!=_0x205316&&_0x205316,_0x3d96bd=null==_0x3d96bd?_0x205316:_0x3d96bd,this['map'](function(){
return _0x57de0a['clone'](this,_0x205316,_0x3d96bd);

});

},'html':function(_0x45c1d7){
return _0x17c1fa(this,function(_0x381f0d){
var _0x14465e=this[0x0]||{

},_0x17b386=0x0,_0x59d8e4=this['length'];
if(void 0x0===_0x381f0d&&0x1===_0x14465e['nodeType'])return _0x14465e['innerHTML'];
if('string'==typeof _0x381f0d&&!_0x201219['test'](_0x381f0d)&&!_0x758f47[(_0x918f44['exec'](_0x381f0d)||['',''])[0x1]['toLowerCase']()]){
_0x381f0d=_0x57de0a['htmlPrefilter'](_0x381f0d);
try{
for(;
_0x17b386<_0x59d8e4;
_0x17b386++)_0x14465e=this[_0x17b386]||{

},0x1===_0x14465e['nodeType']&&(_0x57de0a['cleanData'](_0x41ab02(_0x14465e,!0x1)),_0x14465e['innerHTML']=_0x381f0d);
_0x14465e=0x0;

}catch(_0xb7741){

}
}_0x14465e&&this['empty']()['append'](_0x381f0d);

},null,_0x45c1d7,arguments['length']);

},'replaceWith':function(){
var _0x290b2a=[];
return _0xf7354b(this,arguments,function(_0x5be87a){
var _0xa4cfb9=this['parentNode'];
0x0>_0x57de0a['inArray'](this,_0x290b2a)&&(_0x57de0a['cleanData'](_0x41ab02(this)),_0xa4cfb9&&_0xa4cfb9['replaceChild'](_0x5be87a,this));

},_0x290b2a);

}
});
_0x57de0a['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x1d282e,_0x36ff68){
_0x57de0a['fn'][_0x1d282e]=function(_0x5d5300){
for(var _0x3305e1=[],_0x2bc9a2=_0x57de0a(_0x5d5300),_0x3819db=_0x2bc9a2['length']-0x1,_0x153449=0x0;
_0x153449<=_0x3819db;
_0x153449++)_0x5d5300=_0x153449===_0x3819db?this:this['clone'](!0x0),_0x57de0a(_0x2bc9a2[_0x153449])[_0x36ff68](_0x5d5300),_0x241135['apply'](_0x3305e1,_0x5d5300['get']());
return this['pushStack'](_0x3305e1);

};

});
var _0x39f6c4=/^margin/,_0x1bfdaf=RegExp('^('+_0x1ab9da+')(?!px)[a-z%]+$','i'),_0xb076fc=function(_0x3f2373){
var _0xc7b0f3=_0x3f2373['ownerDocument']['defaultView'];
return _0xc7b0f3&&_0xc7b0f3['opener']||(_0xc7b0f3=_0xce29d5),_0xc7b0f3['getComputedStyle'](_0x3f2373);

},_0x334b58=function(){
if(_0x40e1af){
_0x40e1af['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x40e1af['innerHTML']='';
_0x4a9fea['appendChild'](_0x43b1bd);
var _0xfcf0c7=_0xce29d5['getComputedStyle'](_0x40e1af);
_0x2d429a='1%'!==_0xfcf0c7['top'];
_0x144692='2px'===_0xfcf0c7['marginLeft'];
_0x59a6f0='4px'===_0xfcf0c7['width'];
_0x40e1af['style']['marginRight']='50%';
_0x5fefad='4px'===_0xfcf0c7['marginRight'];
_0x4a9fea['removeChild'](_0x43b1bd);
_0x40e1af=null;

}
},_0x2d429a,_0x59a6f0,_0x5fefad,_0x144692,_0x43b1bd=_0x3dd10e['createElement']('div'),_0x40e1af=_0x3dd10e['createElement']('div');
_0x40e1af['style']&&(_0x40e1af['style']['backgroundClip']='content-box',_0x40e1af['cloneNode'](!0x0)['style']['backgroundClip']='',_0x115066['clearCloneStyle']='content-box'===_0x40e1af['style']['backgroundClip'],_0x43b1bd['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x43b1bd['appendChild'](_0x40e1af),_0x57de0a['extend'](_0x115066,{
'pixelPosition':function(){
return _0x334b58(),_0x2d429a;

},'boxSizingReliable':function(){
return _0x334b58(),_0x59a6f0;

},'pixelMarginRight':function(){
return _0x334b58(),_0x5fefad;

},'reliableMarginLeft':function(){
return _0x334b58(),_0x144692;

}
}));
!0x0;
var _0x3584c1=/^(none|table(?!-c[ea]).+)/,_0x5a23b8=/^--/,_0x109fb9={
'position':'absolute','visibility':'hidden','display':'block'
},_0xfdd6a1={
'letterSpacing':'0','fontWeight':'400'
},_0x159c6e=['Webkit','Moz','ms'],_0x45cfbb=_0x3dd10e['createElement']('div')['style'];
_0x57de0a['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x96eb4c,_0x2cb381){
if(_0x2cb381){
var _0x3d96f3=_0x5333ee(_0x96eb4c,'opacity');
return''===_0x3d96f3?'1':_0x3d96f3;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x2417a9,_0x2b4e37,_0x44f689,_0x11cc61){
if(_0x2417a9&&0x3!==_0x2417a9['nodeType']&&0x8!==_0x2417a9['nodeType']&&_0x2417a9['style']){
var _0x2d8cf1,_0x1129dd,_0x28049d,_0x2949e2=_0x57de0a['camelCase'](_0x2b4e37),_0x2dd14d=_0x5a23b8['test'](_0x2b4e37),_0x382111=_0x2417a9['style'];
return _0x2dd14d||(_0x2b4e37=_0x430045(_0x2949e2)),_0x28049d=_0x57de0a['cssHooks'][_0x2b4e37]||_0x57de0a['cssHooks'][_0x2949e2],void 0x0===_0x44f689?_0x28049d&&'get'in _0x28049d&&void 0x0!==(_0x2d8cf1=_0x28049d['get'](_0x2417a9,!0x1,_0x11cc61))?_0x2d8cf1:_0x382111[_0x2b4e37]:(_0x1129dd=typeof _0x44f689,'string'===_0x1129dd&&(_0x2d8cf1=_0x4075cf['exec'](_0x44f689))&&_0x2d8cf1[0x1]&&(_0x44f689=_0x4f31f5(_0x2417a9,_0x2b4e37,_0x2d8cf1),_0x1129dd='number'),null!=_0x44f689&&_0x44f689===_0x44f689&&('number'===_0x1129dd&&(_0x44f689+=_0x2d8cf1&&_0x2d8cf1[0x3]||(_0x57de0a['cssNumber'][_0x2949e2]?'':'px')),_0x115066['clearCloneStyle']||''!==_0x44f689||0x0!==_0x2b4e37['indexOf']('background')||(_0x382111[_0x2b4e37]='inherit'),_0x28049d&&'set'in _0x28049d&&void 0x0===(_0x44f689=_0x28049d['set'](_0x2417a9,_0x44f689,_0x11cc61))||(_0x2dd14d?_0x382111['setProperty'](_0x2b4e37,_0x44f689):_0x382111[_0x2b4e37]=_0x44f689)),void 0x0);

}
},'css':function(_0x4e23e3,_0xd7757,_0x28d826,_0x4dd965){
var _0x2e0abf,_0x3d031b,_0x2e0a76,_0xfc931c=_0x57de0a['camelCase'](_0xd7757);
return _0x5a23b8['test'](_0xd7757)||(_0xd7757=_0x430045(_0xfc931c)),_0x2e0a76=_0x57de0a['cssHooks'][_0xd7757]||_0x57de0a['cssHooks'][_0xfc931c],_0x2e0a76&&'get'in _0x2e0a76&&(_0x2e0abf=_0x2e0a76['get'](_0x4e23e3,!0x0,_0x28d826)),void 0x0===_0x2e0abf&&(_0x2e0abf=_0x5333ee(_0x4e23e3,_0xd7757,_0x4dd965)),'normal'===_0x2e0abf&&_0xd7757 in _0xfdd6a1&&(_0x2e0abf=_0xfdd6a1[_0xd7757]),''===_0x28d826||_0x28d826?(_0x3d031b=parseFloat(_0x2e0abf),!0x0===_0x28d826||isFinite(_0x3d031b)?_0x3d031b||0x0:_0x2e0abf):_0x2e0abf;

}
});
_0x57de0a['each'](['height','width'],function(_0x1883c2,_0x3f3818){
_0x57de0a['cssHooks'][_0x3f3818]={
'get':function(_0x47529c,_0x5e3cd9,_0x3597ba){
if(_0x5e3cd9)return!_0x3584c1['test'](_0x57de0a['css'](_0x47529c,'display'))||_0x47529c['getClientRects']()['length']&&_0x47529c['getBoundingClientRect']()['width']?_0x3fcc0a(_0x47529c,_0x3f3818,_0x3597ba):_0x252e35(_0x47529c,_0x109fb9,function(){
return _0x3fcc0a(_0x47529c,_0x3f3818,_0x3597ba);

});

},'set':function(_0x5c37c7,_0x54f6cd,_0x58b26d){
var _0x5a8579,_0x3ac4fc=_0x58b26d&&_0xb076fc(_0x5c37c7);
_0x58b26d=_0x58b26d&&_0x27e91a(_0x5c37c7,_0x3f3818,_0x58b26d,'border-box'===_0x57de0a['css'](_0x5c37c7,'boxSizing',!0x1,_0x3ac4fc),_0x3ac4fc);
return _0x58b26d&&(_0x5a8579=_0x4075cf['exec'](_0x54f6cd))&&'px'!==(_0x5a8579[0x3]||'px')&&(_0x5c37c7['style'][_0x3f3818]=_0x54f6cd,_0x54f6cd=_0x57de0a['css'](_0x5c37c7,_0x3f3818)),_0x6d512b(_0x5c37c7,_0x54f6cd,_0x58b26d);

}
};

});
_0x57de0a['cssHooks']['marginLeft']=_0x4ae931(_0x115066['reliableMarginLeft'],function(_0x2b0ee4,_0x259253){
if(_0x259253)return(parseFloat(_0x5333ee(_0x2b0ee4,'marginLeft'))||_0x2b0ee4['getBoundingClientRect']()['left']-_0x252e35(_0x2b0ee4,{
'marginLeft':0x0
},function(){
return _0x2b0ee4['getBoundingClientRect']()['left'];

}))+'px';

});
_0x57de0a['each']({
'margin':'','padding':'','border':'Width'
},function(_0x6528a4,_0x50f678){
_0x57de0a['cssHooks'][_0x6528a4+_0x50f678]={
'expand':function(_0x10064d){
var _0x11c47a=0x0,_0x561b9a={

};
for(_0x10064d='string'==typeof _0x10064d?_0x10064d['split']('\x20'):[_0x10064d];
0x4>_0x11c47a;
_0x11c47a++)_0x561b9a[_0x6528a4+_0x474deb[_0x11c47a]+_0x50f678]=_0x10064d[_0x11c47a]||_0x10064d[_0x11c47a-0x2]||_0x10064d[0x0];
return _0x561b9a;

}
};
_0x39f6c4['test'](_0x6528a4)||(_0x57de0a['cssHooks'][_0x6528a4+_0x50f678]['set']=_0x6d512b);

});
_0x57de0a['fn']['extend']({
'css':function(_0x47807b,_0x2e4d45){
return _0x17c1fa(this,function(_0x2997fe,_0x1f05b5,_0x1d46f9){
var _0x88901e,_0x3404cf={

},_0xba1a0c=0x0;
if(Array['isArray'](_0x1f05b5)){
_0x1d46f9=_0xb076fc(_0x2997fe);
for(_0x88901e=_0x1f05b5['length'];
_0xba1a0c<_0x88901e;
_0xba1a0c++)_0x3404cf[_0x1f05b5[_0xba1a0c]]=_0x57de0a['css'](_0x2997fe,_0x1f05b5[_0xba1a0c],!0x1,_0x1d46f9);
return _0x3404cf;

}return void 0x0!==_0x1d46f9?_0x57de0a['style'](_0x2997fe,_0x1f05b5,_0x1d46f9):_0x57de0a['css'](_0x2997fe,_0x1f05b5);

},_0x47807b,_0x2e4d45,0x1<arguments['length']);

}
});
_0x57de0a['Tween']=_0x419d12;
_0x419d12['prototype']={
'constructor':_0x419d12,'init':function(_0x55a1b2,_0x302759,_0x4fa658,_0x224075,_0x2d7997,_0x38cb59){
this['elem']=_0x55a1b2;
this['prop']=_0x4fa658;
this['easing']=_0x2d7997||_0x57de0a['easing']['_default'];
this['options']=_0x302759;
this['start']=this['now']=this['cur']();
this['end']=_0x224075;
this['unit']=_0x38cb59||(_0x57de0a['cssNumber'][_0x4fa658]?'':'px');

},'cur':function(){
var _0x35bdee=_0x419d12['propHooks'][this['prop']];
return _0x35bdee&&_0x35bdee['get']?_0x35bdee['get'](this):_0x419d12['propHooks']['_default']['get'](this);

},'run':function(_0x3f9ccb){
var _0x15365f,_0x4abffe=_0x419d12['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x15365f=_0x57de0a['easing'][this['easing']](_0x3f9ccb,this['options']['duration']*_0x3f9ccb,0x0,0x1,this['options']['duration']):this['pos']=_0x15365f=_0x3f9ccb,this['now']=(this['end']-this['start'])*_0x15365f+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x4abffe&&_0x4abffe['set']?_0x4abffe['set'](this):_0x419d12['propHooks']['_default']['set'](this),this;

}
};
_0x419d12['prototype']['init']['prototype']=_0x419d12['prototype'];
_0x419d12['propHooks']={
'_default':{
'get':function(_0x4fc6e1){
var _0x241696;
return 0x1!==_0x4fc6e1['elem']['nodeType']||null!=_0x4fc6e1['elem'][_0x4fc6e1['prop']]&&null==_0x4fc6e1['elem']['style'][_0x4fc6e1['prop']]?_0x4fc6e1['elem'][_0x4fc6e1['prop']]:(_0x241696=_0x57de0a['css'](_0x4fc6e1['elem'],_0x4fc6e1['prop'],''),_0x241696&&'auto'!==_0x241696?_0x241696:0x0);

},'set':function(_0x20125c){
_0x57de0a['fx']['step'][_0x20125c['prop']]?_0x57de0a['fx']['step'][_0x20125c['prop']](_0x20125c):0x1!==_0x20125c['elem']['nodeType']||null==_0x20125c['elem']['style'][_0x57de0a['cssProps'][_0x20125c['prop']]]&&!_0x57de0a['cssHooks'][_0x20125c['prop']]?_0x20125c['elem'][_0x20125c['prop']]=_0x20125c['now']:_0x57de0a['style'](_0x20125c['elem'],_0x20125c['prop'],_0x20125c['now']+_0x20125c['unit']);

}
}
};
_0x419d12['propHooks']['scrollTop']=_0x419d12['propHooks']['scrollLeft']={
'set':function(_0x17d40e){
_0x17d40e['elem']['nodeType']&&_0x17d40e['elem']['parentNode']&&(_0x17d40e['elem'][_0x17d40e['prop']]=_0x17d40e['now']);

}
};
_0x57de0a['easing']={
'linear':function(_0x2bfdcb){
return _0x2bfdcb;

},'swing':function(_0x39d5f1){
return 0.5-Math['cos'](_0x39d5f1*Math['PI'])/0x2;

},'_default':'swing'
};
_0x57de0a['fx']=_0x419d12['prototype']['init'];
_0x57de0a['fx']['step']={

};
var _0xfe359e,_0x7942c6,_0x587878=/^(?:toggle|show|hide)$/,_0x17df8c=/queueHooks$/;
_0x57de0a['Animation']=_0x57de0a['extend'](_0x2e9200,{
'tweeners':{
'*':[function(_0x1a01a0,_0x4da03d){
var _0x426270=this['createTween'](_0x1a01a0,_0x4da03d);
return _0x4f31f5(_0x426270['elem'],_0x1a01a0,_0x4075cf['exec'](_0x4da03d),_0x426270),_0x426270;

}]
},'tweener':function(_0x580488,_0x4e1c9a){
_0x57de0a['isFunction'](_0x580488)?(_0x4e1c9a=_0x580488,_0x580488=['*']):_0x580488=_0x580488['match'](_0xe3163f);
for(var _0x22e686,_0x25d4c4=0x0,_0x4e6f69=_0x580488['length'];
_0x25d4c4<_0x4e6f69;
_0x25d4c4++)_0x22e686=_0x580488[_0x25d4c4],_0x2e9200['tweeners'][_0x22e686]=_0x2e9200['tweeners'][_0x22e686]||[],_0x2e9200['tweeners'][_0x22e686]['unshift'](_0x4e1c9a);

},'prefilters':[function(_0x597ba9,_0x309a24,_0x567db8){
var _0x26d6d1,_0x5a3c80,_0x5bd6e6,_0x22907d,_0x228ac8,_0x2fb4d5,_0x2d9e7a,_0x565fb1,_0x289409='width'in _0x309a24||'height'in _0x309a24,_0x541081=this,_0x196d39={

},_0x197800=_0x597ba9['style'],_0x2353f1=_0x597ba9['nodeType']&&_0x1bc2d7(_0x597ba9),_0x384299=_0x154e50['get'](_0x597ba9,'fxshow');
_0x567db8['queue']||(_0x22907d=_0x57de0a['_queueHooks'](_0x597ba9,'fx'),null==_0x22907d['unqueued']&&(_0x22907d['unqueued']=0x0,_0x228ac8=_0x22907d['empty']['fire'],_0x22907d['empty']['fire']=function(){
_0x22907d['unqueued']||_0x228ac8();

}),_0x22907d['unqueued']++,_0x541081['always'](function(){
_0x541081['always'](function(){
_0x22907d['unqueued']--;
_0x57de0a['queue'](_0x597ba9,'fx')['length']||_0x22907d['empty']['fire']();

});

}));
for(_0x26d6d1 in _0x309a24)if(_0x5a3c80=_0x309a24[_0x26d6d1],_0x587878['test'](_0x5a3c80)){
if(delete _0x309a24[_0x26d6d1],_0x5bd6e6=_0x5bd6e6||'toggle'===_0x5a3c80,_0x5a3c80===(_0x2353f1?'hide':'show')){
if('show'!==_0x5a3c80||!_0x384299||void 0x0===_0x384299[_0x26d6d1])continue;
_0x2353f1=!0x0;

}_0x196d39[_0x26d6d1]=_0x384299&&_0x384299[_0x26d6d1]||_0x57de0a['style'](_0x597ba9,_0x26d6d1);

}if(_0x2fb4d5=!_0x57de0a['isEmptyObject'](_0x309a24),_0x2fb4d5||!_0x57de0a['isEmptyObject'](_0x196d39))for(_0x26d6d1 in(_0x289409&&0x1===_0x597ba9['nodeType']&&(_0x567db8['overflow']=[_0x197800['overflow'],_0x197800['overflowX'],_0x197800['overflowY']],_0x2d9e7a=_0x384299&&_0x384299['display'],null==_0x2d9e7a&&(_0x2d9e7a=_0x154e50['get'](_0x597ba9,'display')),_0x565fb1=_0x57de0a['css'](_0x597ba9,'display'),'none'===_0x565fb1&&(_0x2d9e7a?_0x565fb1=_0x2d9e7a:(_0xc28f93([_0x597ba9],!0x0),_0x2d9e7a=_0x597ba9['style']['display']||_0x2d9e7a,_0x565fb1=_0x57de0a['css'](_0x597ba9,'display'),_0xc28f93([_0x597ba9]))),('inline'===_0x565fb1||'inline-block'===_0x565fb1&&null!=_0x2d9e7a)&&'none'===_0x57de0a['css'](_0x597ba9,'float')&&(_0x2fb4d5||(_0x541081['done'](function(){
_0x197800['display']=_0x2d9e7a;

}),null==_0x2d9e7a&&(_0x565fb1=_0x197800['display'],_0x2d9e7a='none'===_0x565fb1?'':_0x565fb1)),_0x197800['display']='inline-block')),_0x567db8['overflow']&&(_0x197800['overflow']='hidden',_0x541081['always'](function(){
_0x197800['overflow']=_0x567db8['overflow'][0x0];
_0x197800['overflowX']=_0x567db8['overflow'][0x1];
_0x197800['overflowY']=_0x567db8['overflow'][0x2];

})),_0x2fb4d5=!0x1,_0x196d39))_0x2fb4d5||(_0x384299?'hidden'in _0x384299&&(_0x2353f1=_0x384299['hidden']):_0x384299=_0x154e50['access'](_0x597ba9,'fxshow',{
'display':_0x2d9e7a
}),_0x5bd6e6&&(_0x384299['hidden']=!_0x2353f1),_0x2353f1&&_0xc28f93([_0x597ba9],!0x0),_0x541081['done'](function(){
_0x2353f1||_0xc28f93([_0x597ba9]);
_0x154e50['remove'](_0x597ba9,'fxshow');
for(_0x26d6d1 in _0x196d39)_0x57de0a['style'](_0x597ba9,_0x26d6d1,_0x196d39[_0x26d6d1]);

})),_0x2fb4d5=_0x5d5987(_0x2353f1?_0x384299[_0x26d6d1]:0x0,_0x26d6d1,_0x541081),_0x26d6d1 in _0x384299||(_0x384299[_0x26d6d1]=_0x2fb4d5['start'],_0x2353f1&&(_0x2fb4d5['end']=_0x2fb4d5['start'],_0x2fb4d5['start']=0x0));

}],'prefilter':function(_0x3f6769,_0x3e6d72){
_0x3e6d72?_0x2e9200['prefilters']['unshift'](_0x3f6769):_0x2e9200['prefilters']['push'](_0x3f6769);

}
});
_0x57de0a['speed']=function(_0x3a9955,_0x7e5d58,_0x516c8c){
var _0x41770c=_0x3a9955&&'object'==typeof _0x3a9955?_0x57de0a['extend']({

},_0x3a9955):{
'complete':_0x516c8c||!_0x516c8c&&_0x7e5d58||_0x57de0a['isFunction'](_0x3a9955)&&_0x3a9955,'duration':_0x3a9955,'easing':_0x516c8c&&_0x7e5d58||_0x7e5d58&&!_0x57de0a['isFunction'](_0x7e5d58)&&_0x7e5d58
};
return _0x57de0a['fx']['off']?_0x41770c['duration']=0x0:'number'!=typeof _0x41770c['duration']&&(_0x41770c['duration']in _0x57de0a['fx']['speeds']?_0x41770c['duration']=_0x57de0a['fx']['speeds'][_0x41770c['duration']]:_0x41770c['duration']=_0x57de0a['fx']['speeds']['_default']),null!=_0x41770c['queue']&&!0x0!==_0x41770c['queue']||(_0x41770c['queue']='fx'),_0x41770c['old']=_0x41770c['complete'],_0x41770c['complete']=function(){
_0x57de0a['isFunction'](_0x41770c['old'])&&_0x41770c['old']['call'](this);
_0x41770c['queue']&&_0x57de0a['dequeue'](this,_0x41770c['queue']);

},_0x41770c;

};
_0x57de0a['fn']['extend']({
'fadeTo':function(_0xfd6f1e,_0x2f37d9,_0x268131,_0x1c89d9){
return this['filter'](_0x1bc2d7)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x2f37d9
},_0xfd6f1e,_0x268131,_0x1c89d9);

},'animate':function(_0x1928ea,_0x31b260,_0x2ee734,_0x4d079d){
var _0x3a0aa1=_0x57de0a['isEmptyObject'](_0x1928ea),_0x920d0d=_0x57de0a['speed'](_0x31b260,_0x2ee734,_0x4d079d);
_0x31b260=function(){
var _0x1dcc79=_0x2e9200(this,_0x57de0a['extend']({

},_0x1928ea),_0x920d0d);
(_0x3a0aa1||_0x154e50['get'](this,'finish'))&&_0x1dcc79['stop'](!0x0);

};
return _0x31b260['finish']=_0x31b260,_0x3a0aa1||!0x1===_0x920d0d['queue']?this['each'](_0x31b260):this['queue'](_0x920d0d['queue'],_0x31b260);

},'stop':function(_0x3e88f8,_0x3d73ff,_0x43e00e){
var _0x5b0783=function(_0x50e19d){
var _0x595afe=_0x50e19d['stop'];
delete _0x50e19d['stop'];
_0x595afe(_0x43e00e);

};
return'string'!=typeof _0x3e88f8&&(_0x43e00e=_0x3d73ff,_0x3d73ff=_0x3e88f8,_0x3e88f8=void 0x0),_0x3d73ff&&!0x1!==_0x3e88f8&&this['queue'](_0x3e88f8||'fx',[]),this['each'](function(){
var _0x29092f=!0x0,_0x5e3a5a=null!=_0x3e88f8&&_0x3e88f8+'queueHooks',_0xfd6d2=_0x57de0a['timers'],_0xafe623=_0x154e50['get'](this);
if(_0x5e3a5a)_0xafe623[_0x5e3a5a]&&_0xafe623[_0x5e3a5a]['stop']&&_0x5b0783(_0xafe623[_0x5e3a5a]);
else for(_0x5e3a5a in _0xafe623)_0xafe623[_0x5e3a5a]&&_0xafe623[_0x5e3a5a]['stop']&&_0x17df8c['test'](_0x5e3a5a)&&_0x5b0783(_0xafe623[_0x5e3a5a]);
for(_0x5e3a5a=_0xfd6d2['length'];
_0x5e3a5a--;
)_0xfd6d2[_0x5e3a5a]['elem']!==this||null!=_0x3e88f8&&_0xfd6d2[_0x5e3a5a]['queue']!==_0x3e88f8||(_0xfd6d2[_0x5e3a5a]['anim']['stop'](_0x43e00e),_0x29092f=!0x1,_0xfd6d2['splice'](_0x5e3a5a,0x1));
!_0x29092f&&_0x43e00e||_0x57de0a['dequeue'](this,_0x3e88f8);

});

},'finish':function(_0x1ba2af){
return!0x1!==_0x1ba2af&&(_0x1ba2af=_0x1ba2af||'fx'),this['each'](function(){
var _0x4fa3ce,_0xcd7381=_0x154e50['get'](this),_0x4d33a1=_0xcd7381[_0x1ba2af+'queue'];
_0x4fa3ce=_0xcd7381[_0x1ba2af+'queueHooks'];
var _0xf48192=_0x57de0a['timers'],_0x1916a5=_0x4d33a1?_0x4d33a1['length']:0x0;
_0xcd7381['finish']=!0x0;
_0x57de0a['queue'](this,_0x1ba2af,[]);
_0x4fa3ce&&_0x4fa3ce['stop']&&_0x4fa3ce['stop']['call'](this,!0x0);
for(_0x4fa3ce=_0xf48192['length'];
_0x4fa3ce--;
)_0xf48192[_0x4fa3ce]['elem']===this&&_0xf48192[_0x4fa3ce]['queue']===_0x1ba2af&&(_0xf48192[_0x4fa3ce]['anim']['stop'](!0x0),_0xf48192['splice'](_0x4fa3ce,0x1));
for(_0x4fa3ce=0x0;
_0x4fa3ce<_0x1916a5;
_0x4fa3ce++)_0x4d33a1[_0x4fa3ce]&&_0x4d33a1[_0x4fa3ce]['finish']&&_0x4d33a1[_0x4fa3ce]['finish']['call'](this);
delete _0xcd7381['finish'];

});

}
});
_0x57de0a['each'](['toggle','show','hide'],function(_0x210bf1,_0x35f8ae){
var _0x46069b=_0x57de0a['fn'][_0x35f8ae];
_0x57de0a['fn'][_0x35f8ae]=function(_0x2d6980,_0x58eb5b,_0x304dba){
return null==_0x2d6980||'boolean'==typeof _0x2d6980?_0x46069b['apply'](this,arguments):this['animate'](_0x5167fb(_0x35f8ae,!0x0),_0x2d6980,_0x58eb5b,_0x304dba);

};

});
_0x57de0a['each']({
'slideDown':_0x5167fb('show'),'slideUp':_0x5167fb('hide'),'slideToggle':_0x5167fb('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x116d49,_0x4ade59){
_0x57de0a['fn'][_0x116d49]=function(_0xbad7b4,_0x23b4fb,_0x5d0cf7){
return this['animate'](_0x4ade59,_0xbad7b4,_0x23b4fb,_0x5d0cf7);

};

});
_0x57de0a['timers']=[];
_0x57de0a['fx']['tick']=function(){
var _0x29bd2f,_0x2180ee=0x0,_0x1d6598=_0x57de0a['timers'];
for(_0xfe359e=_0x57de0a['now']();
_0x2180ee<_0x1d6598['length'];
_0x2180ee++)_0x29bd2f=_0x1d6598[_0x2180ee],_0x29bd2f()||_0x1d6598[_0x2180ee]!==_0x29bd2f||_0x1d6598['splice'](_0x2180ee--,0x1);
_0x1d6598['length']||_0x57de0a['fx']['stop']();
_0xfe359e=void 0x0;

};
_0x57de0a['fx']['timer']=function(_0x160ab6){
_0x57de0a['timers']['push'](_0x160ab6);
_0x57de0a['fx']['start']();

};
_0x57de0a['fx']['interval']=0xd;
_0x57de0a['fx']['start']=function(){
_0x7942c6||(_0x7942c6=!0x0,_0x593ae8());

};
_0x57de0a['fx']['stop']=function(){
_0x7942c6=null;

};
_0x57de0a['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x57de0a['fn']['delay']=function(_0x52e7f3,_0x502d0c){
return _0x52e7f3=_0x57de0a['fx']?_0x57de0a['fx']['speeds'][_0x52e7f3]||_0x52e7f3:_0x52e7f3,_0x502d0c=_0x502d0c||'fx',this['queue'](_0x502d0c,function(_0x34ec9f,_0x125ff7){
var _0x3ac64b=_0xce29d5['setTimeout'](_0x34ec9f,_0x52e7f3);
_0x125ff7['stop']=function(){
_0xce29d5['clearTimeout'](_0x3ac64b);

};

});

};
var _0x504282=_0x3dd10e['createElement']('input'),_0x4d45f4=_0x3dd10e['createElement']('select')['appendChild'](_0x3dd10e['createElement']('option'));
_0x504282['type']='checkbox';
_0x115066['checkOn']=''!==_0x504282['value'];
_0x115066['optSelected']=_0x4d45f4['selected'];
_0x504282=_0x3dd10e['createElement']('input');
_0x504282['value']='t';
_0x504282['type']='radio';
_0x115066['radioValue']='t'===_0x504282['value'];
var _0x4ee524,_0x13d985=_0x57de0a['expr']['attrHandle'];
_0x57de0a['fn']['extend']({
'attr':function(_0x3a24e4,_0x33a523){
return _0x17c1fa(this,_0x57de0a['attr'],_0x3a24e4,_0x33a523,0x1<arguments['length']);

},'removeAttr':function(_0x747dd3){
return this['each'](function(){
_0x57de0a['removeAttr'](this,_0x747dd3);

});

}
});
_0x57de0a['extend']({
'attr':function(_0x36d831,_0x2e9055,_0x263889){
var _0x24a039,_0x40ec52,_0x212ed5=_0x36d831['nodeType'];
if(0x3!==_0x212ed5&&0x8!==_0x212ed5&&0x2!==_0x212ed5)return'undefined'==typeof _0x36d831['getAttribute']?_0x57de0a['prop'](_0x36d831,_0x2e9055,_0x263889):(0x1===_0x212ed5&&_0x57de0a['isXMLDoc'](_0x36d831)||(_0x40ec52=_0x57de0a['attrHooks'][_0x2e9055['toLowerCase']()]||(_0x57de0a['expr']['match']['bool']['test'](_0x2e9055)?_0x4ee524:void 0x0)),void 0x0!==_0x263889?null===_0x263889?void _0x57de0a['removeAttr'](_0x36d831,_0x2e9055):_0x40ec52&&'set'in _0x40ec52&&void 0x0!==(_0x24a039=_0x40ec52['set'](_0x36d831,_0x263889,_0x2e9055))?_0x24a039:(_0x36d831['setAttribute'](_0x2e9055,_0x263889+''),_0x263889):_0x40ec52&&'get'in _0x40ec52&&null!==(_0x24a039=_0x40ec52['get'](_0x36d831,_0x2e9055))?_0x24a039:(_0x24a039=_0x57de0a['find']['attr'](_0x36d831,_0x2e9055),null==_0x24a039?void 0x0:_0x24a039));

},'attrHooks':{
'type':{
'set':function(_0x2ccf86,_0x113302){
if(!_0x115066['radioValue']&&'radio'===_0x113302&&_0x50290e(_0x2ccf86,'input')){
var _0x335967=_0x2ccf86['value'];
return _0x2ccf86['setAttribute']('type',_0x113302),_0x335967&&(_0x2ccf86['value']=_0x335967),_0x113302;

}
}
}
},'removeAttr':function(_0x472a40,_0x523ac5){
var _0x42420b,_0x3889d9=0x0,_0x4827d3=_0x523ac5&&_0x523ac5['match'](_0xe3163f);
if(_0x4827d3&&0x1===_0x472a40['nodeType'])for(;
_0x42420b=_0x4827d3[_0x3889d9++];
)_0x472a40['removeAttribute'](_0x42420b);

}
});
_0x4ee524={
'set':function(_0x236bcf,_0x58da3c,_0x2d5585){
return!0x1===_0x58da3c?_0x57de0a['removeAttr'](_0x236bcf,_0x2d5585):_0x236bcf['setAttribute'](_0x2d5585,_0x2d5585),_0x2d5585;

}
};
_0x57de0a['each'](_0x57de0a['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x1daafc,_0x2d8ebb){
var _0x18567b=_0x13d985[_0x2d8ebb]||_0x57de0a['find']['attr'];
_0x13d985[_0x2d8ebb]=function(_0x577e8b,_0x337c6f,_0x3dc461){
var _0x47ccc8,_0x32ed6d,_0x268347=_0x337c6f['toLowerCase']();
return _0x3dc461||(_0x32ed6d=_0x13d985[_0x268347],_0x13d985[_0x268347]=_0x47ccc8,_0x47ccc8=null!=_0x18567b(_0x577e8b,_0x337c6f,_0x3dc461)?_0x268347:null,_0x13d985[_0x268347]=_0x32ed6d),_0x47ccc8;

};

});
var _0x2098f8=/^(?:input|select|textarea|button)$/i,_0x2482b3=/^(?:a|area)$/i;
_0x57de0a['fn']['extend']({
'prop':function(_0x25f7ff,_0x37f0b0){
return _0x17c1fa(this,_0x57de0a['prop'],_0x25f7ff,_0x37f0b0,0x1<arguments['length']);

},'removeProp':function(_0x526ac3){
return this['each'](function(){
delete this[_0x57de0a['propFix'][_0x526ac3]||_0x526ac3];

});

}
});
_0x57de0a['extend']({
'prop':function(_0xd41071,_0x3fb443,_0x4f3fe9){
var _0x101b04,_0x254027,_0x57b2df=_0xd41071['nodeType'];
if(0x3!==_0x57b2df&&0x8!==_0x57b2df&&0x2!==_0x57b2df)return 0x1===_0x57b2df&&_0x57de0a['isXMLDoc'](_0xd41071)||(_0x3fb443=_0x57de0a['propFix'][_0x3fb443]||_0x3fb443,_0x254027=_0x57de0a['propHooks'][_0x3fb443]),void 0x0!==_0x4f3fe9?_0x254027&&'set'in _0x254027&&void 0x0!==(_0x101b04=_0x254027['set'](_0xd41071,_0x4f3fe9,_0x3fb443))?_0x101b04:_0xd41071[_0x3fb443]=_0x4f3fe9:_0x254027&&'get'in _0x254027&&null!==(_0x101b04=_0x254027['get'](_0xd41071,_0x3fb443))?_0x101b04:_0xd41071[_0x3fb443];

},'propHooks':{
'tabIndex':{
'get':function(_0x5dc415){
var _0x1918c4=_0x57de0a['find']['attr'](_0x5dc415,'tabindex');
return _0x1918c4?parseInt(_0x1918c4,0xa):_0x2098f8['test'](_0x5dc415['nodeName'])||_0x2482b3['test'](_0x5dc415['nodeName'])&&_0x5dc415['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x115066['optSelected']||(_0x57de0a['propHooks']['selected']={
'get':function(_0xcb0a0e){
_0xcb0a0e=_0xcb0a0e['parentNode'];
return _0xcb0a0e&&_0xcb0a0e['parentNode']&&_0xcb0a0e['parentNode']['selectedIndex'],null;

},'set':function(_0x1e6991){
_0x1e6991=_0x1e6991['parentNode'];
_0x1e6991&&(_0x1e6991['selectedIndex'],_0x1e6991['parentNode']&&_0x1e6991['parentNode']['selectedIndex']);

}
});
_0x57de0a['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x57de0a['propFix'][this['toLowerCase']()]=this;

});
_0x57de0a['fn']['extend']({
'addClass':function(_0x3860d3){
var _0x2b26e1,_0x1a80f6,_0x164203,_0x4a6ced,_0x2a16a3,_0x252e1e,_0xf3b739=0x0;
if(_0x57de0a['isFunction'](_0x3860d3))return this['each'](function(_0x183ceb){
_0x57de0a(this)['addClass'](_0x3860d3['call'](this,_0x183ceb,_0x568172(this)));

});
if('string'==typeof _0x3860d3&&_0x3860d3)for(_0x2b26e1=_0x3860d3['match'](_0xe3163f)||[];
_0x1a80f6=this[_0xf3b739++];
)if(_0x4a6ced=_0x568172(_0x1a80f6),_0x164203=0x1===_0x1a80f6['nodeType']&&'\x20'+_0x283e4a(_0x4a6ced)+'\x20'){
for(_0x252e1e=0x0;
_0x2a16a3=_0x2b26e1[_0x252e1e++];
)0x0>_0x164203['indexOf']('\x20'+_0x2a16a3+'\x20')&&(_0x164203+=_0x2a16a3+'\x20');
_0x164203=_0x283e4a(_0x164203);
_0x4a6ced!==_0x164203&&_0x1a80f6['setAttribute']('class',_0x164203);

}return this;

},'removeClass':function(_0xe8c210){
var _0x4f4ba5,_0x211b6d,_0xe2992a,_0x32648b,_0x4645c1,_0x35224c,_0x534c35=0x0;
if(_0x57de0a['isFunction'](_0xe8c210))return this['each'](function(_0x496b3a){
_0x57de0a(this)['removeClass'](_0xe8c210['call'](this,_0x496b3a,_0x568172(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0xe8c210&&_0xe8c210)for(_0x4f4ba5=_0xe8c210['match'](_0xe3163f)||[];
_0x211b6d=this[_0x534c35++];
)if(_0x32648b=_0x568172(_0x211b6d),_0xe2992a=0x1===_0x211b6d['nodeType']&&'\x20'+_0x283e4a(_0x32648b)+'\x20'){
for(_0x35224c=0x0;
_0x4645c1=_0x4f4ba5[_0x35224c++];
)for(;
-0x1<_0xe2992a['indexOf']('\x20'+_0x4645c1+'\x20');
)_0xe2992a=_0xe2992a['replace']('\x20'+_0x4645c1+'\x20','\x20');
_0xe2992a=_0x283e4a(_0xe2992a);
_0x32648b!==_0xe2992a&&_0x211b6d['setAttribute']('class',_0xe2992a);

}return this;

},'toggleClass':function(_0x1294e6,_0x242685){
var _0x69458f=typeof _0x1294e6;
return'boolean'==typeof _0x242685&&'string'===_0x69458f?_0x242685?this['addClass'](_0x1294e6):this['removeClass'](_0x1294e6):_0x57de0a['isFunction'](_0x1294e6)?this['each'](function(_0x2433c9){
_0x57de0a(this)['toggleClass'](_0x1294e6['call'](this,_0x2433c9,_0x568172(this),_0x242685),_0x242685);

}):this['each'](function(){
var _0x5085f6,_0x37e2ac,_0x486193,_0x31f98a;
if('string'===_0x69458f){
_0x37e2ac=0x0;
_0x486193=_0x57de0a(this);
for(_0x31f98a=_0x1294e6['match'](_0xe3163f)||[];
_0x5085f6=_0x31f98a[_0x37e2ac++];
)_0x486193['hasClass'](_0x5085f6)?_0x486193['removeClass'](_0x5085f6):_0x486193['addClass'](_0x5085f6);

}else void 0x0!==_0x1294e6&&'boolean'!==_0x69458f||(_0x5085f6=_0x568172(this),_0x5085f6&&_0x154e50['set'](this,'__className__',_0x5085f6),this['setAttribute']&&this['setAttribute']('class',_0x5085f6||!0x1===_0x1294e6?'':_0x154e50['get'](this,'__className__')||''));

});

},'hasClass':function(_0x12089e){
var _0x4bc49e,_0x2735d8=0x0;
for(_0x12089e='\x20'+_0x12089e+'\x20';
_0x4bc49e=this[_0x2735d8++];
)if(0x1===_0x4bc49e['nodeType']&&-0x1<('\x20'+_0x283e4a(_0x568172(_0x4bc49e))+'\x20')['indexOf'](_0x12089e))return!0x0;
return!0x1;

}
});
var _0x54e244=/\r/g;
_0x57de0a['fn']['extend']({
'val':function(_0x33333f){
var _0x4e6763,_0x4506ed,_0x57cce2,_0x32c737=this[0x0];
if(arguments['length'])return _0x57cce2=_0x57de0a['isFunction'](_0x33333f),this['each'](function(_0x27a342){
var _0x2fd41c;
0x1===this['nodeType']&&(_0x2fd41c=_0x57cce2?_0x33333f['call'](this,_0x27a342,_0x57de0a(this)['val']()):_0x33333f,null==_0x2fd41c?_0x2fd41c='':'number'==typeof _0x2fd41c?_0x2fd41c+='':Array['isArray'](_0x2fd41c)&&(_0x2fd41c=_0x57de0a['map'](_0x2fd41c,function(_0x301356){
return null==_0x301356?'':_0x301356+'';

})),_0x4e6763=_0x57de0a['valHooks'][this['type']]||_0x57de0a['valHooks'][this['nodeName']['toLowerCase']()],_0x4e6763&&'set'in _0x4e6763&&void 0x0!==_0x4e6763['set'](this,_0x2fd41c,'value')||(this['value']=_0x2fd41c));

});
if(_0x32c737)return _0x4e6763=_0x57de0a['valHooks'][_0x32c737['type']]||_0x57de0a['valHooks'][_0x32c737['nodeName']['toLowerCase']()],_0x4e6763&&'get'in _0x4e6763&&void 0x0!==(_0x4506ed=_0x4e6763['get'](_0x32c737,'value'))?_0x4506ed:(_0x4506ed=_0x32c737['value'],'string'==typeof _0x4506ed?_0x4506ed['replace'](_0x54e244,''):null==_0x4506ed?'':_0x4506ed);

}
});
_0x57de0a['extend']({
'valHooks':{
'option':{
'get':function(_0x247904){
var _0x38bccd=_0x57de0a['find']['attr'](_0x247904,'value');
return null!=_0x38bccd?_0x38bccd:_0x283e4a(_0x57de0a['text'](_0x247904));

}
},'select':{
'get':function(_0x49018d){
var _0x5d71a9,_0x27c6a0,_0x2e69c3=_0x49018d['options'],_0x409aed=_0x49018d['selectedIndex'],_0x5cde53='select-one'===_0x49018d['type'],_0x1b5283=_0x5cde53?null:[],_0x309001=_0x5cde53?_0x409aed+0x1:_0x2e69c3['length'];
for(_0x27c6a0=0x0>_0x409aed?_0x309001:_0x5cde53?_0x409aed:0x0;
_0x27c6a0<_0x309001;
_0x27c6a0++)if(_0x5d71a9=_0x2e69c3[_0x27c6a0],(_0x5d71a9['selected']||_0x27c6a0===_0x409aed)&&!_0x5d71a9['disabled']&&(!_0x5d71a9['parentNode']['disabled']||!_0x50290e(_0x5d71a9['parentNode'],'optgroup'))){
if(_0x49018d=_0x57de0a(_0x5d71a9)['val'](),_0x5cde53)return _0x49018d;
_0x1b5283['push'](_0x49018d);

}return _0x1b5283;

},'set':function(_0xca8d08,_0x52bd51){
for(var _0x213808,_0x1955b1,_0x3af665=_0xca8d08['options'],_0x1a11aa=_0x57de0a['makeArray'](_0x52bd51),_0x51e6f1=_0x3af665['length'];
_0x51e6f1--;
)_0x1955b1=_0x3af665[_0x51e6f1],(_0x1955b1['selected']=-0x1<_0x57de0a['inArray'](_0x57de0a['valHooks']['option']['get'](_0x1955b1),_0x1a11aa))&&(_0x213808=!0x0);
return _0x213808||(_0xca8d08['selectedIndex']=-0x1),_0x1a11aa;

}
}
}
});
_0x57de0a['each'](['radio','checkbox'],function(){
_0x57de0a['valHooks'][this]={
'set':function(_0x3e4b92,_0xbe4f97){
if(Array['isArray'](_0xbe4f97))return _0x3e4b92['checked']=-0x1<_0x57de0a['inArray'](_0x57de0a(_0x3e4b92)['val'](),_0xbe4f97);

}
};
_0x115066['checkOn']||(_0x57de0a['valHooks'][this]['get']=function(_0x23394e){
return null===_0x23394e['getAttribute']('value')?'on':_0x23394e['value'];

});

});
var _0x51a4e6=/^(?:focusinfocus|focusoutblur)$/;
_0x57de0a['extend'](_0x57de0a['event'],{
'trigger':function(_0x22244c,_0x5ec1c7,_0x5720ed,_0xb99238){
var _0x454669,_0x4199d2,_0x4c641b,_0x5e539f,_0x5d08d7,_0x421d73,_0x3935f9,_0x1fa1ef=[_0x5720ed||_0x3dd10e],_0x7a4229=_0x49ccd7['call'](_0x22244c,'type')?_0x22244c['type']:_0x22244c;
_0x454669=_0x49ccd7['call'](_0x22244c,'namespace')?_0x22244c['namespace']['split']('.'):[];
if(_0x4199d2=_0x4c641b=_0x5720ed=_0x5720ed||_0x3dd10e,0x3!==_0x5720ed['nodeType']&&0x8!==_0x5720ed['nodeType']&&!_0x51a4e6['test'](_0x7a4229+_0x57de0a['event']['triggered'])&&(-0x1<_0x7a4229['indexOf']('.')&&(_0x454669=_0x7a4229['split']('.'),_0x7a4229=_0x454669['shift'](),_0x454669['sort']()),_0x5d08d7=0x0>_0x7a4229['indexOf'](':')&&'on'+_0x7a4229,_0x22244c=_0x22244c[_0x57de0a['expando']]?_0x22244c:new _0x57de0a['Event'](_0x7a4229,'object'==typeof _0x22244c&&_0x22244c),_0x22244c['isTrigger']=_0xb99238?0x2:0x3,_0x22244c['namespace']=_0x454669['join']('.'),_0x22244c['rnamespace']=_0x22244c['namespace']?RegExp('(^|\x5c.)'+_0x454669['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x22244c['result']=void 0x0,_0x22244c['target']||(_0x22244c['target']=_0x5720ed),_0x5ec1c7=null==_0x5ec1c7?[_0x22244c]:_0x57de0a['makeArray'](_0x5ec1c7,[_0x22244c]),_0x3935f9=_0x57de0a['event']['special'][_0x7a4229]||{

},_0xb99238||!_0x3935f9['trigger']||!0x1!==_0x3935f9['trigger']['apply'](_0x5720ed,_0x5ec1c7))){
if(!_0xb99238&&!_0x3935f9['noBubble']&&!_0x57de0a['isWindow'](_0x5720ed)){
_0x5e539f=_0x3935f9['delegateType']||_0x7a4229;
for(_0x51a4e6['test'](_0x5e539f+_0x7a4229)||(_0x4199d2=_0x4199d2['parentNode']);
_0x4199d2;
_0x4199d2=_0x4199d2['parentNode'])_0x1fa1ef['push'](_0x4199d2),_0x4c641b=_0x4199d2;
_0x4c641b===(_0x5720ed['ownerDocument']||_0x3dd10e)&&_0x1fa1ef['push'](_0x4c641b['defaultView']||_0x4c641b['parentWindow']||_0xce29d5);

}for(_0x454669=0x0;
(_0x4199d2=_0x1fa1ef[_0x454669++])&&!_0x22244c['isPropagationStopped']();
)_0x22244c['type']=0x1<_0x454669?_0x5e539f:_0x3935f9['bindType']||_0x7a4229,(_0x421d73=(_0x154e50['get'](_0x4199d2,'events')||{

})[_0x22244c['type']]&&_0x154e50['get'](_0x4199d2,'handle'))&&_0x421d73['apply'](_0x4199d2,_0x5ec1c7),(_0x421d73=_0x5d08d7&&_0x4199d2[_0x5d08d7])&&_0x421d73['apply']&&_0x4b2c3b(_0x4199d2)&&(_0x22244c['result']=_0x421d73['apply'](_0x4199d2,_0x5ec1c7),!0x1===_0x22244c['result']&&_0x22244c['preventDefault']());
return _0x22244c['type']=_0x7a4229,_0xb99238||_0x22244c['isDefaultPrevented']()||_0x3935f9['_default']&&!0x1!==_0x3935f9['_default']['apply'](_0x1fa1ef['pop'](),_0x5ec1c7)||!_0x4b2c3b(_0x5720ed)||_0x5d08d7&&_0x57de0a['isFunction'](_0x5720ed[_0x7a4229])&&!_0x57de0a['isWindow'](_0x5720ed)&&(_0x4c641b=_0x5720ed[_0x5d08d7],_0x4c641b&&(_0x5720ed[_0x5d08d7]=null),_0x57de0a['event']['triggered']=_0x7a4229,_0x5720ed[_0x7a4229](),_0x57de0a['event']['triggered']=void 0x0,_0x4c641b&&(_0x5720ed[_0x5d08d7]=_0x4c641b)),_0x22244c['result'];

}
},'simulate':function(_0x2f075d,_0x2d7271,_0x4b1df7){
_0x2f075d=_0x57de0a['extend'](new _0x57de0a['Event'](),_0x4b1df7,{
'type':_0x2f075d,'isSimulated':!0x0
});
_0x57de0a['event']['trigger'](_0x2f075d,null,_0x2d7271);

}
});
_0x57de0a['fn']['extend']({
'trigger':function(_0x1cdd14,_0x16f98b){
return this['each'](function(){
_0x57de0a['event']['trigger'](_0x1cdd14,_0x16f98b,this);

});

},'triggerHandler':function(_0x251ae9,_0x36964a){
var _0x16fa74=this[0x0];
if(_0x16fa74)return _0x57de0a['event']['trigger'](_0x251ae9,_0x36964a,_0x16fa74,!0x0);

}
});
_0x57de0a['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x2ec4bc,_0x7d156d){
_0x57de0a['fn'][_0x7d156d]=function(_0x5deb6b,_0x4cf321){
return 0x0<arguments['length']?this['on'](_0x7d156d,null,_0x5deb6b,_0x4cf321):this['trigger'](_0x7d156d);

};

});
_0x57de0a['fn']['extend']({
'hover':function(_0x1cd9c2,_0x562025){
return this['mouseenter'](_0x1cd9c2)['mouseleave'](_0x562025||_0x1cd9c2);

}
});
_0x115066['focusin']='onfocusin'in _0xce29d5;
_0x115066['focusin']||_0x57de0a['each']({
'focus':'focusin','blur':'focusout'
},function(_0x463cf5,_0x57fda2){
var _0x466334=function(_0x17e1db){
_0x57de0a['event']['simulate'](_0x57fda2,_0x17e1db['target'],_0x57de0a['event']['fix'](_0x17e1db));

};
_0x57de0a['event']['special'][_0x57fda2]={
'setup':function(){
var _0xde7139=this['ownerDocument']||this,_0x42aa16=_0x154e50['access'](_0xde7139,_0x57fda2);
_0x42aa16||_0xde7139['addEventListener'](_0x463cf5,_0x466334,!0x0);
_0x154e50['access'](_0xde7139,_0x57fda2,(_0x42aa16||0x0)+0x1);

},'teardown':function(){
var _0x1336b8=this['ownerDocument']||this,_0x153197=_0x154e50['access'](_0x1336b8,_0x57fda2)-0x1;
_0x153197?_0x154e50['access'](_0x1336b8,_0x57fda2,_0x153197):(_0x1336b8['removeEventListener'](_0x463cf5,_0x466334,!0x0),_0x154e50['remove'](_0x1336b8,_0x57fda2));

}
};

});
var _0x551196=_0xce29d5['location'],_0x215bc1=_0x57de0a['now'](),_0x4c83b8=/\?/;
_0x57de0a['parseXML']=function(_0xdb0c25){
var _0x4c5baa;
if(!_0xdb0c25||'string'!=typeof _0xdb0c25)return null;
try{
_0x4c5baa=new _0xce29d5['DOMParser']()['parseFromString'](_0xdb0c25,'text/xml');

}catch(_0x98dd39){
_0x4c5baa=void 0x0;

}return _0x4c5baa&&!_0x4c5baa['getElementsByTagName']('parsererror')['length']||_0x57de0a['error']('Invalid\x20XML:\x20'+_0xdb0c25),_0x4c5baa;

};
var _0x33ff15=/\[\]$/,_0x266013=/\r?\n/g,_0xbc62a5=/^(?:submit|button|image|reset|file)$/i,_0x55682a=/^(?:input|select|textarea|keygen)/i;
_0x57de0a['param']=function(_0x22ed11,_0x2df7ab){
var _0x1fd057,_0x5e7d1f=[],_0x37d84d=function(_0x1c2489,_0x18462c){
var _0xd066e9=_0x57de0a['isFunction'](_0x18462c)?_0x18462c():_0x18462c;
_0x5e7d1f[_0x5e7d1f['length']]=encodeURIComponent(_0x1c2489)+'='+encodeURIComponent(null==_0xd066e9?'':_0xd066e9);

};
if(Array['isArray'](_0x22ed11)||_0x22ed11['jquery']&&!_0x57de0a['isPlainObject'](_0x22ed11))_0x57de0a['each'](_0x22ed11,function(){
_0x37d84d(this['name'],this['value']);

});
else for(_0x1fd057 in _0x22ed11)_0x54251e(_0x1fd057,_0x22ed11[_0x1fd057],_0x2df7ab,_0x37d84d);
return _0x5e7d1f['join']('&');

};
_0x57de0a['fn']['extend']({
'serialize':function(){
return _0x57de0a['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x400f17=_0x57de0a['prop'](this,'elements');
return _0x400f17?_0x57de0a['makeArray'](_0x400f17):this;

})['filter'](function(){
var _0x11170b=this['type'];
return this['name']&&!_0x57de0a(this)['is'](':disabled')&&_0x55682a['test'](this['nodeName'])&&!_0xbc62a5['test'](_0x11170b)&&(this['checked']||!_0x5e816e['test'](_0x11170b));

})['map'](function(_0x58eafd,_0x8e309a){
var _0x2ea17=_0x57de0a(this)['val']();
return null==_0x2ea17?null:Array['isArray'](_0x2ea17)?_0x57de0a['map'](_0x2ea17,function(_0x255925){
return{
'name':_0x8e309a['name'],'value':_0x255925['replace'](_0x266013,'\x0d\x0a')
};

}):{
'name':_0x8e309a['name'],'value':_0x2ea17['replace'](_0x266013,'\x0d\x0a')
};

})['get']();

}
});
var _0x29bccb=/%20/g,_0x5f41f3=/#.*$/,_0x4d46a2=/([?&])_=[^&]*/,_0x29c97b=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x1bb5cf=/^(?:GET|HEAD)$/,_0x2af98f=/^\/\//,_0x1dd558={

},_0x175883={

},_0x408f20='*/'['concat']('*'),_0xfb8c85=_0x3dd10e['createElement']('a');
_0xfb8c85['href']=_0x551196['href'];
_0x57de0a['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x551196['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x551196['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x408f20,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x57de0a['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x56263d,_0x46054a){
return _0x46054a?_0x9ec875(_0x9ec875(_0x56263d,_0x57de0a['ajaxSettings']),_0x46054a):_0x9ec875(_0x57de0a['ajaxSettings'],_0x56263d);

},'ajaxPrefilter':_0x5d26a1(_0x1dd558),'ajaxTransport':_0x5d26a1(_0x175883),'ajax':function(_0x25cefd,_0xe2b951){
function _0x2fae76(_0x20e6e2,_0x50a580,_0x15d2db,_0x5caee4){
var _0x23c1b2,_0x29f9ac,_0x3993e4,_0x3ec1f3,_0x145faa=_0x50a580;
if(!_0xe982de){
_0xe982de=!0x0;
_0x4ee5a6&&_0xce29d5['clearTimeout'](_0x4ee5a6);
_0x2b5be3=void 0x0;
_0x3dce5e=_0x5caee4||'';
_0x52ac4a['readyState']=0x0<_0x20e6e2?0x4:0x0;
_0x5caee4=0xc8<=_0x20e6e2&&0x12c>_0x20e6e2||0x130===_0x20e6e2;
if(_0x15d2db){
_0x3993e4=_0x3f119c;
for(var _0x3caa0a=_0x52ac4a,_0x352f15,_0x49ce72,_0x4e748b,_0x47fe6b,_0x4abcb3=_0x3993e4['contents'],_0x311adc=_0x3993e4['dataTypes'];
'*'===_0x311adc[0x0];
)_0x311adc['shift'](),void 0x0===_0x352f15&&(_0x352f15=_0x3993e4['mimeType']||_0x3caa0a['getResponseHeader']('Content-Type'));
if(_0x352f15)for(_0x49ce72 in _0x4abcb3)if(_0x4abcb3[_0x49ce72]&&_0x4abcb3[_0x49ce72]['test'](_0x352f15)){
_0x311adc['unshift'](_0x49ce72);
break;

}if(_0x311adc[0x0]in _0x15d2db)_0x4e748b=_0x311adc[0x0];
else{
for(_0x49ce72 in _0x15d2db){
if(!_0x311adc[0x0]||_0x3993e4['converters'][_0x49ce72+'\x20'+_0x311adc[0x0]]){
_0x4e748b=_0x49ce72;
break;

}_0x47fe6b||(_0x47fe6b=_0x49ce72);

}_0x4e748b=_0x4e748b||_0x47fe6b;

}_0x3993e4=_0x15d2db=_0x4e748b?(_0x4e748b!==_0x311adc[0x0]&&_0x311adc['unshift'](_0x4e748b),_0x15d2db[_0x4e748b]):void 0x0;

}var _0x213a41;
_0x224249:{
_0x15d2db=_0x3f119c;
_0x352f15=_0x3993e4;
_0x49ce72=_0x52ac4a;
_0x4e748b=_0x5caee4;
var _0x1f46e5,_0x37cbb9,_0x49bf0d;
_0x3993e4={

};
_0x3caa0a=_0x15d2db['dataTypes']['slice']();
if(_0x3caa0a[0x1])for(_0x1f46e5 in _0x15d2db['converters'])_0x3993e4[_0x1f46e5['toLowerCase']()]=_0x15d2db['converters'][_0x1f46e5];
for(_0x47fe6b=_0x3caa0a['shift']();
_0x47fe6b;
)if(_0x15d2db['responseFields'][_0x47fe6b]&&(_0x49ce72[_0x15d2db['responseFields'][_0x47fe6b]]=_0x352f15),!_0x49bf0d&&_0x4e748b&&_0x15d2db['dataFilter']&&(_0x352f15=_0x15d2db['dataFilter'](_0x352f15,_0x15d2db['dataType'])),_0x49bf0d=_0x47fe6b,_0x47fe6b=_0x3caa0a['shift']())if('*'===_0x47fe6b)_0x47fe6b=_0x49bf0d;
else if('*'!==_0x49bf0d&&_0x49bf0d!==_0x47fe6b){
if(_0x1f46e5=_0x3993e4[_0x49bf0d+'\x20'+_0x47fe6b]||_0x3993e4['*\x20'+_0x47fe6b],!_0x1f46e5)for(_0x213a41 in _0x3993e4)if(_0x37cbb9=_0x213a41['split']('\x20'),_0x37cbb9[0x1]===_0x47fe6b&&(_0x1f46e5=_0x3993e4[_0x49bf0d+'\x20'+_0x37cbb9[0x0]]||_0x3993e4['*\x20'+_0x37cbb9[0x0]])){
!0x0===_0x1f46e5?_0x1f46e5=_0x3993e4[_0x213a41]:!0x0!==_0x3993e4[_0x213a41]&&(_0x47fe6b=_0x37cbb9[0x0],_0x3caa0a['unshift'](_0x37cbb9[0x1]));
break;

}if(!0x0!==_0x1f46e5)if(_0x1f46e5&&_0x15d2db['throws'])_0x352f15=_0x1f46e5(_0x352f15);
else try{
_0x352f15=_0x1f46e5(_0x352f15);

}catch(_0x156f4f){
_0x213a41={
'state':'parsererror','error':_0x1f46e5?_0x156f4f:'No\x20conversion\x20from\x20'+_0x49bf0d+'\x20to\x20'+_0x47fe6b
};
break _0x224249;

}
}_0x213a41={
'state':'success','data':_0x352f15
};

}_0x3993e4=_0x213a41;
_0x5caee4?(_0x3f119c['ifModified']&&(_0x3ec1f3=_0x52ac4a['getResponseHeader']('Last-Modified'),_0x3ec1f3&&(_0x57de0a['lastModified'][_0x4004b7]=_0x3ec1f3),_0x3ec1f3=_0x52ac4a['getResponseHeader']('etag'),_0x3ec1f3&&(_0x57de0a['etag'][_0x4004b7]=_0x3ec1f3)),0xcc===_0x20e6e2||'HEAD'===_0x3f119c['type']?_0x145faa='nocontent':0x130===_0x20e6e2?_0x145faa='notmodified':(_0x145faa=_0x3993e4['state'],_0x23c1b2=_0x3993e4['data'],_0x29f9ac=_0x3993e4['error'],_0x5caee4=!_0x29f9ac)):(_0x29f9ac=_0x145faa,!_0x20e6e2&&_0x145faa||(_0x145faa='error',0x0>_0x20e6e2&&(_0x20e6e2=0x0)));
_0x52ac4a['status']=_0x20e6e2;
_0x52ac4a['statusText']=(_0x50a580||_0x145faa)+'';
_0x5caee4?_0x443794['resolveWith'](_0x163edd,[_0x23c1b2,_0x145faa,_0x52ac4a]):_0x443794['rejectWith'](_0x163edd,[_0x52ac4a,_0x145faa,_0x29f9ac]);
_0x52ac4a['statusCode'](_0x520799);
_0x520799=void 0x0;
_0x6b45ad&&_0x2f60f9['trigger'](_0x5caee4?'ajaxSuccess':'ajaxError',[_0x52ac4a,_0x3f119c,_0x5caee4?_0x23c1b2:_0x29f9ac]);
_0x9ef692['fireWith'](_0x163edd,[_0x52ac4a,_0x145faa]);
_0x6b45ad&&(_0x2f60f9['trigger']('ajaxComplete',[_0x52ac4a,_0x3f119c]),--_0x57de0a['active']||_0x57de0a['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x25cefd&&(_0xe2b951=_0x25cefd,_0x25cefd=void 0x0);
_0xe2b951=_0xe2b951||{

};
var _0x2b5be3,_0x4004b7,_0x3dce5e,_0x51909a,_0x4ee5a6,_0x3dc4b1,_0xe982de,_0x6b45ad,_0x4d3cc3,_0x50bebd,_0x3f119c=_0x57de0a['ajaxSetup']({

},_0xe2b951),_0x163edd=_0x3f119c['context']||_0x3f119c,_0x2f60f9=_0x3f119c['context']&&(_0x163edd['nodeType']||_0x163edd['jquery'])?_0x57de0a(_0x163edd):_0x57de0a['event'],_0x443794=_0x57de0a['Deferred'](),_0x9ef692=_0x57de0a['Callbacks']('once\x20memory'),_0x520799=_0x3f119c['statusCode']||{

},_0x542c6f={

},_0xeb599b={

},_0x23b10c='canceled',_0x52ac4a={
'readyState':0x0,'getResponseHeader':function(_0x4560fa){
var _0x18124b;
if(_0xe982de){
if(!_0x51909a)for(_0x51909a={

};
_0x18124b=_0x29c97b['exec'](_0x3dce5e);
)_0x51909a[_0x18124b[0x1]['toLowerCase']()]=_0x18124b[0x2];
_0x18124b=_0x51909a[_0x4560fa['toLowerCase']()];

}return null==_0x18124b?null:_0x18124b;

},'getAllResponseHeaders':function(){
return _0xe982de?_0x3dce5e:null;

},'setRequestHeader':function(_0x4bdd4d,_0x50e9b9){
return null==_0xe982de&&(_0x4bdd4d=_0xeb599b[_0x4bdd4d['toLowerCase']()]=_0xeb599b[_0x4bdd4d['toLowerCase']()]||_0x4bdd4d,_0x542c6f[_0x4bdd4d]=_0x50e9b9),this;

},'overrideMimeType':function(_0x503b81){
return null==_0xe982de&&(_0x3f119c['mimeType']=_0x503b81),this;

},'statusCode':function(_0x11ff91){
var _0x6869fe;
if(_0x11ff91)if(_0xe982de)_0x52ac4a['always'](_0x11ff91[_0x52ac4a['status']]);
else for(_0x6869fe in _0x11ff91)_0x520799[_0x6869fe]=[_0x520799[_0x6869fe],_0x11ff91[_0x6869fe]];
return this;

},'abort':function(_0x540c25){
_0x540c25=_0x540c25||_0x23b10c;
return _0x2b5be3&&_0x2b5be3['abort'](_0x540c25),_0x2fae76(0x0,_0x540c25),this;

}
};
if(_0x443794['promise'](_0x52ac4a),_0x3f119c['url']=((_0x25cefd||_0x3f119c['url']||_0x551196['href'])+'')['replace'](_0x2af98f,_0x551196['protocol']+'//'),_0x3f119c['type']=_0xe2b951['method']||_0xe2b951['type']||_0x3f119c['method']||_0x3f119c['type'],_0x3f119c['dataTypes']=(_0x3f119c['dataType']||'*')['toLowerCase']()['match'](_0xe3163f)||[''],null==_0x3f119c['crossDomain']){
_0x3dc4b1=_0x3dd10e['createElement']('a');
try{
_0x3dc4b1['href']=_0x3f119c['url'],_0x3dc4b1['href']=_0x3dc4b1['href'],_0x3f119c['crossDomain']=_0xfb8c85['protocol']+'//'+_0xfb8c85['host']!=_0x3dc4b1['protocol']+'//'+_0x3dc4b1['host'];

}catch(_0x2ad173){
_0x3f119c['crossDomain']=!0x0;

}
}if(_0x3f119c['data']&&_0x3f119c['processData']&&'string'!=typeof _0x3f119c['data']&&(_0x3f119c['data']=_0x57de0a['param'](_0x3f119c['data'],_0x3f119c['traditional'])),_0x446ed1(_0x1dd558,_0x3f119c,_0xe2b951,_0x52ac4a),_0xe982de)return _0x52ac4a;
(_0x6b45ad=_0x57de0a['event']&&_0x3f119c['global'])&&0x0===_0x57de0a['active']++&&_0x57de0a['event']['trigger']('ajaxStart');
_0x3f119c['type']=_0x3f119c['type']['toUpperCase']();
_0x3f119c['hasContent']=!_0x1bb5cf['test'](_0x3f119c['type']);
_0x4004b7=_0x3f119c['url']['replace'](_0x5f41f3,'');
_0x3f119c['hasContent']?_0x3f119c['data']&&_0x3f119c['processData']&&0x0===(_0x3f119c['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x3f119c['data']=_0x3f119c['data']['replace'](_0x29bccb,'+')):(_0x50bebd=_0x3f119c['url']['slice'](_0x4004b7['length']),_0x3f119c['data']&&(_0x4004b7+=(_0x4c83b8['test'](_0x4004b7)?'&':'?')+_0x3f119c['data'],delete _0x3f119c['data']),!0x1===_0x3f119c['cache']&&(_0x4004b7=_0x4004b7['replace'](_0x4d46a2,'$1'),_0x50bebd=(_0x4c83b8['test'](_0x4004b7)?'&':'?')+'_='+_0x215bc1++ +_0x50bebd),_0x3f119c['url']=_0x4004b7+_0x50bebd);
_0x3f119c['ifModified']&&(_0x57de0a['lastModified'][_0x4004b7]&&_0x52ac4a['setRequestHeader']('If-Modified-Since',_0x57de0a['lastModified'][_0x4004b7]),_0x57de0a['etag'][_0x4004b7]&&_0x52ac4a['setRequestHeader']('If-None-Match',_0x57de0a['etag'][_0x4004b7]));
(_0x3f119c['data']&&_0x3f119c['hasContent']&&!0x1!==_0x3f119c['contentType']||_0xe2b951['contentType'])&&_0x52ac4a['setRequestHeader']('Content-Type',_0x3f119c['contentType']);
_0x52ac4a['setRequestHeader']('Accept',_0x3f119c['dataTypes'][0x0]&&_0x3f119c['accepts'][_0x3f119c['dataTypes'][0x0]]?_0x3f119c['accepts'][_0x3f119c['dataTypes'][0x0]]+('*'!==_0x3f119c['dataTypes'][0x0]?',\x20'+_0x408f20+';
\x20q=0.01':''):_0x3f119c['accepts']['*']);
for(_0x4d3cc3 in _0x3f119c['headers'])_0x52ac4a['setRequestHeader'](_0x4d3cc3,_0x3f119c['headers'][_0x4d3cc3]);
if(_0x3f119c['beforeSend']&&(!0x1===_0x3f119c['beforeSend']['call'](_0x163edd,_0x52ac4a,_0x3f119c)||_0xe982de))return _0x52ac4a['abort']();
if(_0x23b10c='abort',_0x9ef692['add'](_0x3f119c['complete']),_0x52ac4a['done'](_0x3f119c['success']),_0x52ac4a['fail'](_0x3f119c['error']),_0x2b5be3=_0x446ed1(_0x175883,_0x3f119c,_0xe2b951,_0x52ac4a)){
if(_0x52ac4a['readyState']=0x1,_0x6b45ad&&_0x2f60f9['trigger']('ajaxSend',[_0x52ac4a,_0x3f119c]),_0xe982de)return _0x52ac4a;
_0x3f119c['async']&&0x0<_0x3f119c['timeout']&&(_0x4ee5a6=_0xce29d5['setTimeout'](function(){
_0x52ac4a['abort']('timeout');

},_0x3f119c['timeout']));
try{
_0xe982de=!0x1,_0x2b5be3['send'](_0x542c6f,_0x2fae76);

}catch(_0x2df7ef){
if(_0xe982de)throw _0x2df7ef;
_0x2fae76(-0x1,_0x2df7ef);

}
}else _0x2fae76(-0x1,'No\x20Transport');
return _0x52ac4a;

},'getJSON':function(_0x23c876,_0x35fa8c,_0x15476a){
return _0x57de0a['get'](_0x23c876,_0x35fa8c,_0x15476a,'json');

},'getScript':function(_0xf46682,_0x3f6a07){
return _0x57de0a['get'](_0xf46682,void 0x0,_0x3f6a07,'script');

}
});
_0x57de0a['each'](['get','post'],function(_0x4bd070,_0x56c2b3){
_0x57de0a[_0x56c2b3]=function(_0x1c6172,_0x2d0baa,_0x541ce7,_0x4f6a15){
return _0x57de0a['isFunction'](_0x2d0baa)&&(_0x4f6a15=_0x4f6a15||_0x541ce7,_0x541ce7=_0x2d0baa,_0x2d0baa=void 0x0),_0x57de0a['ajax'](_0x57de0a['extend']({
'url':_0x1c6172,'type':_0x56c2b3,'dataType':_0x4f6a15,'data':_0x2d0baa,'success':_0x541ce7
},_0x57de0a['isPlainObject'](_0x1c6172)&&_0x1c6172));

};

});
_0x57de0a['_evalUrl']=function(_0x12c9d7){
return _0x57de0a['ajax']({
'url':_0x12c9d7,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x57de0a['fn']['extend']({
'wrapAll':function(_0x27cf48){
var _0x57f61f;
return this[0x0]&&(_0x57de0a['isFunction'](_0x27cf48)&&(_0x27cf48=_0x27cf48['call'](this[0x0])),_0x57f61f=_0x57de0a(_0x27cf48,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x57f61f['insertBefore'](this[0x0]),_0x57f61f['map'](function(){
for(var _0x4db53e=this;
_0x4db53e['firstElementChild'];
)_0x4db53e=_0x4db53e['firstElementChild'];
return _0x4db53e;

})['append'](this)),this;

},'wrapInner':function(_0x217acc){
return _0x57de0a['isFunction'](_0x217acc)?this['each'](function(_0x300908){
_0x57de0a(this)['wrapInner'](_0x217acc['call'](this,_0x300908));

}):this['each'](function(){
var _0x558190=_0x57de0a(this),_0x404694=_0x558190['contents']();
_0x404694['length']?_0x404694['wrapAll'](_0x217acc):_0x558190['append'](_0x217acc);

});

},'wrap':function(_0x4c9ad7){
var _0x2724eb=_0x57de0a['isFunction'](_0x4c9ad7);
return this['each'](function(_0x429920){
_0x57de0a(this)['wrapAll'](_0x2724eb?_0x4c9ad7['call'](this,_0x429920):_0x4c9ad7);

});

},'unwrap':function(_0x14141f){
return this['parent'](_0x14141f)['not']('body')['each'](function(){
_0x57de0a(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x57de0a['expr']['pseudos']['hidden']=function(_0xa928e){
return!_0x57de0a['expr']['pseudos']['visible'](_0xa928e);

};
_0x57de0a['expr']['pseudos']['visible']=function(_0x53b833){
return!(!_0x53b833['offsetWidth']&&!_0x53b833['offsetHeight']&&!_0x53b833['getClientRects']()['length']);

};
_0x57de0a['ajaxSettings']['xhr']=function(){
try{
return new _0xce29d5['XMLHttpRequest']();

}catch(_0x14002a){

}
};
var _0x419062={
'0':0xc8,1223:0xcc
},_0x215868=_0x57de0a['ajaxSettings']['xhr']();
_0x115066['cors']=!!_0x215868&&'withCredentials'in _0x215868;
_0x115066['ajax']=_0x215868=!!_0x215868;
_0x57de0a['ajaxTransport'](function(_0x2276c4){
var _0xb31006,_0x29ef47;
if(_0x115066['cors']||_0x215868&&!_0x2276c4['crossDomain'])return{
'send':function(_0x5ed235,_0x242995){
var _0x12de95,_0x101c13=_0x2276c4['xhr']();
if(_0x101c13['open'](_0x2276c4['type'],_0x2276c4['url'],_0x2276c4['async'],_0x2276c4['username'],_0x2276c4['password']),_0x2276c4['xhrFields'])for(_0x12de95 in _0x2276c4['xhrFields'])_0x101c13[_0x12de95]=_0x2276c4['xhrFields'][_0x12de95];
_0x2276c4['mimeType']&&_0x101c13['overrideMimeType']&&_0x101c13['overrideMimeType'](_0x2276c4['mimeType']);
_0x2276c4['crossDomain']||_0x5ed235['X-Requested-With']||(_0x5ed235['X-Requested-With']='XMLHttpRequest');
for(_0x12de95 in _0x5ed235)_0x101c13['setRequestHeader'](_0x12de95,_0x5ed235[_0x12de95]);
_0xb31006=function(_0x1fb614){
return function(){
_0xb31006&&(_0xb31006=_0x29ef47=_0x101c13['onload']=_0x101c13['onerror']=_0x101c13['onabort']=_0x101c13['onreadystatechange']=null,'abort'===_0x1fb614?_0x101c13['abort']():'error'===_0x1fb614?'number'!=typeof _0x101c13['status']?_0x242995(0x0,'error'):_0x242995(_0x101c13['status'],_0x101c13['statusText']):_0x242995(_0x419062[_0x101c13['status']]||_0x101c13['status'],_0x101c13['statusText'],'text'!==(_0x101c13['responseType']||'text')||'string'!=typeof _0x101c13['responseText']?{
'binary':_0x101c13['response']
}:{
'text':_0x101c13['responseText']
},_0x101c13['getAllResponseHeaders']()));

};

};
_0x101c13['onload']=_0xb31006();
_0x29ef47=_0x101c13['onerror']=_0xb31006('error');
void 0x0!==_0x101c13['onabort']?_0x101c13['onabort']=_0x29ef47:_0x101c13['onreadystatechange']=function(){
0x4===_0x101c13['readyState']&&_0xce29d5['setTimeout'](function(){
_0xb31006&&_0x29ef47();

});

};
_0xb31006=_0xb31006('abort');
try{
_0x101c13['send'](_0x2276c4['hasContent']&&_0x2276c4['data']||null);

}catch(_0x3a75c6){
if(_0xb31006)throw _0x3a75c6;

}
},'abort':function(){
_0xb31006&&_0xb31006();

}
};

});
_0x57de0a['ajaxPrefilter'](function(_0x1ebe26){
_0x1ebe26['crossDomain']&&(_0x1ebe26['contents']['script']=!0x1);

});
_0x57de0a['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0xff3be0){
return _0x57de0a['globalEval'](_0xff3be0),_0xff3be0;

}
}
});
_0x57de0a['ajaxPrefilter']('script',function(_0x412b56){
void 0x0===_0x412b56['cache']&&(_0x412b56['cache']=!0x1);
_0x412b56['crossDomain']&&(_0x412b56['type']='GET');

});
_0x57de0a['ajaxTransport']('script',function(_0x483566){
if(_0x483566['crossDomain']){
var _0x312989,_0x3db787;
return{
'send':function(_0x2f434a,_0x21888b){
_0x312989=_0x57de0a('<script>')['prop']({
'charset':_0x483566['scriptCharset'],'src':_0x483566['url']
})['on']('load\x20error',_0x3db787=function(_0x970c88){
_0x312989['remove']();
_0x3db787=null;
_0x970c88&&_0x21888b('error'===_0x970c88['type']?0x194:0xc8,_0x970c88['type']);

});
_0x3dd10e['head']['appendChild'](_0x312989[0x0]);

},'abort':function(){
_0x3db787&&_0x3db787();

}
};

}
});
var _0x3bf1e9=[],_0x1cc53c=/(=)\?(?=&|$)|\?\?/;
_0x57de0a['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0xd4ad5=_0x3bf1e9['pop']()||_0x57de0a['expando']+'_'+_0x215bc1++;
return this[_0xd4ad5]=!0x0,_0xd4ad5;

}
});
_0x57de0a['ajaxPrefilter']('json\x20jsonp',function(_0x25826a,_0x46dc05,_0x35cb4b){
var _0x161036,_0x19d0af,_0x1da4dc,_0x7a29d3=!0x1!==_0x25826a['jsonp']&&(_0x1cc53c['test'](_0x25826a['url'])?'url':'string'==typeof _0x25826a['data']&&0x0===(_0x25826a['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x1cc53c['test'](_0x25826a['data'])&&'data');
if(_0x7a29d3||'jsonp'===_0x25826a['dataTypes'][0x0])return _0x161036=_0x25826a['jsonpCallback']=_0x57de0a['isFunction'](_0x25826a['jsonpCallback'])?_0x25826a['jsonpCallback']():_0x25826a['jsonpCallback'],_0x7a29d3?_0x25826a[_0x7a29d3]=_0x25826a[_0x7a29d3]['replace'](_0x1cc53c,'$1'+_0x161036):!0x1!==_0x25826a['jsonp']&&(_0x25826a['url']+=(_0x4c83b8['test'](_0x25826a['url'])?'&':'?')+_0x25826a['jsonp']+'='+_0x161036),_0x25826a['converters']['script\x20json']=function(){
return _0x1da4dc||_0x57de0a['error'](_0x161036+'\x20was\x20not\x20called'),_0x1da4dc[0x0];

},_0x25826a['dataTypes'][0x0]='json',_0x19d0af=_0xce29d5[_0x161036],_0xce29d5[_0x161036]=function(){
_0x1da4dc=arguments;

},_0x35cb4b['always'](function(){
void 0x0===_0x19d0af?_0x57de0a(_0xce29d5)['removeProp'](_0x161036):_0xce29d5[_0x161036]=_0x19d0af;
_0x25826a[_0x161036]&&(_0x25826a['jsonpCallback']=_0x46dc05['jsonpCallback'],_0x3bf1e9['push'](_0x161036));
_0x1da4dc&&_0x57de0a['isFunction'](_0x19d0af)&&_0x19d0af(_0x1da4dc[0x0]);
_0x1da4dc=_0x19d0af=void 0x0;

}),'script';

});
var _0x4172aa=_0x115066,_0x484df1,_0x8f7807=_0x3dd10e['implementation']['createHTMLDocument']('')['body'];
_0x484df1=(_0x8f7807['innerHTML']='<form></form><form></form>',0x2===_0x8f7807['childNodes']['length']);
_0x4172aa['createHTMLDocument']=_0x484df1;
_0x57de0a['parseHTML']=function(_0x1f7da0,_0x5ce314,_0x1931bb){
if('string'!=typeof _0x1f7da0)return[];
'boolean'==typeof _0x5ce314&&(_0x1931bb=_0x5ce314,_0x5ce314=!0x1);
var _0x533513,_0x1ebf36,_0x3ef378;
return _0x5ce314||(_0x115066['createHTMLDocument']?(_0x5ce314=_0x3dd10e['implementation']['createHTMLDocument'](''),_0x533513=_0x5ce314['createElement']('base'),_0x533513['href']=_0x3dd10e['location']['href'],_0x5ce314['head']['appendChild'](_0x533513)):_0x5ce314=_0x3dd10e),_0x1ebf36=_0x3f4235['exec'](_0x1f7da0),_0x3ef378=!_0x1931bb&&[],_0x1ebf36?[_0x5ce314['createElement'](_0x1ebf36[0x1])]:(_0x1ebf36=_0x4066be([_0x1f7da0],_0x5ce314,_0x3ef378),_0x3ef378&&_0x3ef378['length']&&_0x57de0a(_0x3ef378)['remove'](),_0x57de0a['merge']([],_0x1ebf36['childNodes']));

};
_0x57de0a['fn']['load']=function(_0x4dc06d,_0x116af8,_0x50015b){
var _0x45ab21,_0x6d9942,_0x3e37e2,_0x1caf60=this,_0x208ab0=_0x4dc06d['indexOf']('\x20');
return-0x1<_0x208ab0&&(_0x45ab21=_0x283e4a(_0x4dc06d['slice'](_0x208ab0)),_0x4dc06d=_0x4dc06d['slice'](0x0,_0x208ab0)),_0x57de0a['isFunction'](_0x116af8)?(_0x50015b=_0x116af8,_0x116af8=void 0x0):_0x116af8&&'object'==typeof _0x116af8&&(_0x6d9942='POST'),0x0<_0x1caf60['length']&&_0x57de0a['ajax']({
'url':_0x4dc06d,'type':_0x6d9942||'GET','dataType':'html','data':_0x116af8
})['done'](function(_0x379ce4){
_0x3e37e2=arguments;
_0x1caf60['html'](_0x45ab21?_0x57de0a('<div>')['append'](_0x57de0a['parseHTML'](_0x379ce4))['find'](_0x45ab21):_0x379ce4);

})['always'](_0x50015b&&function(_0x282a1c,_0x1ec62a){
_0x1caf60['each'](function(){
_0x50015b['apply'](this,_0x3e37e2||[_0x282a1c['responseText'],_0x1ec62a,_0x282a1c]);

});

}),this;

};
_0x57de0a['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x11bb0c,_0x12b6a9){
_0x57de0a['fn'][_0x12b6a9]=function(_0x56d31e){
return this['on'](_0x12b6a9,_0x56d31e);

};

});
_0x57de0a['expr']['pseudos']['animated']=function(_0x421550){
return _0x57de0a['grep'](_0x57de0a['timers'],function(_0x32bad6){
return _0x421550===_0x32bad6['elem'];

})['length'];

};
_0x57de0a['offset']={
'setOffset':function(_0xeb51a1,_0x1dc612,_0x4543db){
var _0x52449f,_0x3a1013,_0x3eb04d,_0x4d0d21,_0x482f04,_0x7fdce3,_0xda7ded=_0x57de0a['css'](_0xeb51a1,'position'),_0x223e33=_0x57de0a(_0xeb51a1),_0x438d3={

};
'static'===_0xda7ded&&(_0xeb51a1['style']['position']='relative');
_0x482f04=_0x223e33['offset']();
_0x3eb04d=_0x57de0a['css'](_0xeb51a1,'top');
_0x7fdce3=_0x57de0a['css'](_0xeb51a1,'left');
('absolute'===_0xda7ded||'fixed'===_0xda7ded)&&-0x1<(_0x3eb04d+_0x7fdce3)['indexOf']('auto')?(_0x52449f=_0x223e33['position'](),_0x4d0d21=_0x52449f['top'],_0x3a1013=_0x52449f['left']):(_0x4d0d21=parseFloat(_0x3eb04d)||0x0,_0x3a1013=parseFloat(_0x7fdce3)||0x0);
_0x57de0a['isFunction'](_0x1dc612)&&(_0x1dc612=_0x1dc612['call'](_0xeb51a1,_0x4543db,_0x57de0a['extend']({

},_0x482f04)));
null!=_0x1dc612['top']&&(_0x438d3['top']=_0x1dc612['top']-_0x482f04['top']+_0x4d0d21);
null!=_0x1dc612['left']&&(_0x438d3['left']=_0x1dc612['left']-_0x482f04['left']+_0x3a1013);
'using'in _0x1dc612?_0x1dc612['using']['call'](_0xeb51a1,_0x438d3):_0x223e33['css'](_0x438d3);

}
};
_0x57de0a['fn']['extend']({
'offset':function(_0x2cc648){
if(arguments['length'])return void 0x0===_0x2cc648?this:this['each'](function(_0x3930c4){
_0x57de0a['offset']['setOffset'](this,_0x2cc648,_0x3930c4);

});
var _0x57bd2b,_0x43b01e,_0x706b58,_0x782bb0,_0x36a0f0=this[0x0];
if(_0x36a0f0)return _0x36a0f0['getClientRects']()['length']?(_0x706b58=_0x36a0f0['getBoundingClientRect'](),_0x57bd2b=_0x36a0f0['ownerDocument'],_0x43b01e=_0x57bd2b['documentElement'],_0x782bb0=_0x57bd2b['defaultView'],{
'top':_0x706b58['top']+_0x782bb0['pageYOffset']-_0x43b01e['clientTop'],'left':_0x706b58['left']+_0x782bb0['pageXOffset']-_0x43b01e['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x16f899,_0x280cff,_0x56fb3c=this[0x0],_0x1ec0da={
'top':0x0,'left':0x0
};
return'fixed'===_0x57de0a['css'](_0x56fb3c,'position')?_0x280cff=_0x56fb3c['getBoundingClientRect']():(_0x16f899=this['offsetParent'](),_0x280cff=this['offset'](),_0x50290e(_0x16f899[0x0],'html')||(_0x1ec0da=_0x16f899['offset']()),_0x1ec0da={
'top':_0x1ec0da['top']+_0x57de0a['css'](_0x16f899[0x0],'borderTopWidth',!0x0),'left':_0x1ec0da['left']+_0x57de0a['css'](_0x16f899[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x280cff['top']-_0x1ec0da['top']-_0x57de0a['css'](_0x56fb3c,'marginTop',!0x0),'left':_0x280cff['left']-_0x1ec0da['left']-_0x57de0a['css'](_0x56fb3c,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x572f17=this['offsetParent'];
_0x572f17&&'static'===_0x57de0a['css'](_0x572f17,'position');
)_0x572f17=_0x572f17['offsetParent'];
return _0x572f17||_0x4a9fea;

});

}
});
_0x57de0a['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x208fb7,_0x593480){
var _0x462c0d='pageYOffset'===_0x593480;
_0x57de0a['fn'][_0x208fb7]=function(_0x6be924){
return _0x17c1fa(this,function(_0x2b4dc1,_0xba8a17,_0x3b5c40){
var _0x43ad15;
return _0x57de0a['isWindow'](_0x2b4dc1)?_0x43ad15=_0x2b4dc1:0x9===_0x2b4dc1['nodeType']&&(_0x43ad15=_0x2b4dc1['defaultView']),void 0x0===_0x3b5c40?_0x43ad15?_0x43ad15[_0x593480]:_0x2b4dc1[_0xba8a17]:void(_0x43ad15?_0x43ad15['scrollTo'](_0x462c0d?_0x43ad15['pageXOffset']:_0x3b5c40,_0x462c0d?_0x3b5c40:_0x43ad15['pageYOffset']):_0x2b4dc1[_0xba8a17]=_0x3b5c40);

},_0x208fb7,_0x6be924,arguments['length']);

};

});
_0x57de0a['each'](['top','left'],function(_0x1e2b8d,_0x3a325e){
_0x57de0a['cssHooks'][_0x3a325e]=_0x4ae931(_0x115066['pixelPosition'],function(_0x5da9cd,_0x216142){
if(_0x216142)return _0x216142=_0x5333ee(_0x5da9cd,_0x3a325e),_0x1bfdaf['test'](_0x216142)?_0x57de0a(_0x5da9cd)['position']()[_0x3a325e]+'px':_0x216142;

});

});
_0x57de0a['each']({
'Height':'height','Width':'width'
},function(_0xa214ce,_0xb72965){
_0x57de0a['each']({
'padding':'inner'+_0xa214ce,'content':_0xb72965,'':'outer'+_0xa214ce
},function(_0x37efae,_0x123607){
_0x57de0a['fn'][_0x123607]=function(_0x2c1fb7,_0xbd3c30){
var _0x2a2e1e=arguments['length']&&(_0x37efae||'boolean'!=typeof _0x2c1fb7),_0x4dd641=_0x37efae||(!0x0===_0x2c1fb7||!0x0===_0xbd3c30?'margin':'border');
return _0x17c1fa(this,function(_0xda4467,_0x4198d6,_0x43c88b){
var _0x2841f6;
return _0x57de0a['isWindow'](_0xda4467)?0x0===_0x123607['indexOf']('outer')?_0xda4467['inner'+_0xa214ce]:_0xda4467['document']['documentElement']['client'+_0xa214ce]:0x9===_0xda4467['nodeType']?(_0x2841f6=_0xda4467['documentElement'],Math['max'](_0xda4467['body']['scroll'+_0xa214ce],_0x2841f6['scroll'+_0xa214ce],_0xda4467['body']['offset'+_0xa214ce],_0x2841f6['offset'+_0xa214ce],_0x2841f6['client'+_0xa214ce])):void 0x0===_0x43c88b?_0x57de0a['css'](_0xda4467,_0x4198d6,_0x4dd641):_0x57de0a['style'](_0xda4467,_0x4198d6,_0x43c88b,_0x4dd641);

},_0xb72965,_0x2a2e1e?_0x2c1fb7:void 0x0,_0x2a2e1e);

};

});

});
_0x57de0a['fn']['extend']({
'bind':function(_0xb5b573,_0x16b348,_0x449dda){
return this['on'](_0xb5b573,null,_0x16b348,_0x449dda);

},'unbind':function(_0x24c4fd,_0x396bb6){
return this['off'](_0x24c4fd,null,_0x396bb6);

},'delegate':function(_0x349f4a,_0x52343e,_0x41dbc3,_0x24b5fe){
return this['on'](_0x52343e,_0x349f4a,_0x41dbc3,_0x24b5fe);

},'undelegate':function(_0x471d9e,_0x524eed,_0xe94a6d){
return 0x1===arguments['length']?this['off'](_0x471d9e,'**'):this['off'](_0x524eed,_0x471d9e||'**',_0xe94a6d);

}
});
_0x57de0a['holdReady']=function(_0xf97f52){
_0xf97f52?_0x57de0a['readyWait']++:_0x57de0a['ready'](!0x0);

};
_0x57de0a['isArray']=Array['isArray'];
_0x57de0a['parseJSON']=JSON['parse'];
_0x57de0a['nodeName']=_0x50290e;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x57de0a;

});
var _0x2c5b9c=_0xce29d5['jQuery'],_0x40934c=_0xce29d5['$'];
return _0x57de0a['noConflict']=function(_0x1b5f1e){
return _0xce29d5['$']===_0x57de0a&&(_0xce29d5['$']=_0x40934c),_0x1b5f1e&&_0xce29d5['jQuery']===_0x57de0a&&(_0xce29d5['jQuery']=_0x2c5b9c),_0x57de0a;

},_0x5010ff||(_0xce29d5['jQuery']=_0xce29d5['$']=_0x57de0a),_0x57de0a;

});
function getInternetExplorerVersion(){
var _0x3af6b9=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x3af6b9=parseFloat(RegExp['$1']));
return _0x3af6b9;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x2d27ee){
for(var _0x164680=window['location']['search']['substring'](0x1)['split']('&'),_0x5e6471=0x0;
_0x5e6471<_0x164680['length'];
_0x5e6471++){
var _0x32a87d=_0x164680[_0x5e6471]['split']('=');
if(decodeURIComponent(_0x32a87d[0x0])==_0x2d27ee)return decodeURIComponent(_0x32a87d[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x19f8e6,_0x1477e2){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x1477e2||null;
this['settings']={

};
for(var _0x468cb4 in this['defaults'])this['settings'][_0x468cb4]=this['defaults'][_0x468cb4];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x19f8e6))for(var _0x1fab33 in _0x19f8e6)this['settings'][_0x1fab33]=_0x19f8e6[_0x1fab33];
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
var _0x14c231=this,_0x46631f=this['settings'],_0x314166={

},_0x2d651f;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x314166=jukebox['Manager']['features']);
if(!0x0===_0x314166['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x5c235e=function(_0x1c190b){
_0x14c231['__addToManager'](_0x1c190b);

};
this['context']['addEventListener']('canplaythrough',_0x5c235e,!0x0);
window['setTimeout'](function(){
_0x14c231['context']['removeEventListener']('canplaythrough',_0x5c235e,!0x0);
_0x5c235e('timeout');

},_0x46631f['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x2d651f in this['HTML5API'])this[_0x2d651f]=this['HTML5API'][_0x2d651f];
0x1<_0x314166['channels']?!0x0===_0x46631f['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x46631f['spritemap'][_0x46631f['autoplay']]&&this['play'](_0x46631f['autoplay']):0x1===_0x314166['channels']&&void 0x0!==_0x46631f['spritemap'][_0x46631f['autoplay']]&&(this['backgroundMusic']=_0x46631f['spritemap'][_0x46631f['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x46631f['autoplay']));
0x1==_0x314166['channels']&&!0x0!==_0x46631f['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x14c231['isPlaying']&&(_0x14c231['pause'](),_0x14c231['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x14c231['__wasAutoPaused']&&(_0x14c231['resume'](),delete _0x14c231['_wasAutoPaused']);

}));

}else if(!0x0===_0x314166['flashaudio']){
for(_0x2d651f in this['FLASHAPI'])this[_0x2d651f]=this['FLASHAPI'][_0x2d651f];
_0x314166=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x46631f['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x314166);
!0x0===_0x46631f['autoplay']?this['play'](0x0):_0x46631f['spritemap'][_0x46631f['autoplay']]&&this['play'](_0x46631f['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x1c1bd9){
var _0x6e9dea,_0x55ffb7=this['settings']['flashMediaElement'],_0x4ba35c,_0x3fdcf3={
'flashvars':_0x1c1bd9['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x6e9dea=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x6e9dea);
var _0x54f40b=document['createElement']('object');
_0x54f40b['id']='jukebox-flashstream-'+this['id'];
_0x54f40b['setAttribute']('type','application/x-shockwave-flash');
_0x54f40b['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x54f40b['setAttribute']('width','0');
_0x54f40b['setAttribute']('height','0');
_0x3fdcf3['movie']=_0x55ffb7+'?x='+(Date['now']?Date['now']():+new Date());
_0x3fdcf3['flashvars']=_0x1c1bd9['join']('&amp;
');
for(_0x4ba35c in _0x3fdcf3)_0x1c1bd9=document['createElement']('param'),_0x1c1bd9['setAttribute']('name',_0x4ba35c),_0x1c1bd9['setAttribute']('value',_0x3fdcf3[_0x4ba35c]),_0x54f40b['appendChild'](_0x1c1bd9);
_0x6e9dea['outerHTML']=_0x54f40b['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x6e9dea=document['createElement']('embed');
_0x6e9dea['id']='jukebox-flashstream-'+this['id'];
_0x6e9dea['setAttribute']('type','application/x-shockwave-flash');
_0x6e9dea['setAttribute']('width','100');
_0x6e9dea['setAttribute']('height','100');
_0x3fdcf3['play']=!0x1;
_0x3fdcf3['loop']=!0x1;
_0x3fdcf3['src']=_0x55ffb7+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x4ba35c in _0x3fdcf3)_0x6e9dea['setAttribute'](_0x4ba35c,_0x3fdcf3[_0x4ba35c]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x6e9dea);
this['context']=_0x6e9dea;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0xd00a0b=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0xd00a0b,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0xd00a0b-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x52f946,_0x11ac7c){
if(null!==this['isPlaying']&&!0x0!==_0x11ac7c)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x52f946,this['id']);
else{
var _0x12c618=this['settings']['spritemap'],_0x2c0593;
if(void 0x0!==_0x12c618[_0x52f946])_0x2c0593=_0x12c618[_0x52f946]['start'];
else if('number'===typeof _0x52f946){
_0x2c0593=_0x52f946;
for(var _0x3c395c in _0x12c618)if(_0x2c0593>=_0x12c618[_0x3c395c]['start']&&_0x2c0593<=_0x12c618[_0x3c395c]['end']){
_0x52f946=_0x3c395c;
break;

}
}void 0x0!==_0x2c0593&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x12c618[_0x52f946])&&(this['isPlaying']=this['settings']['spritemap'][_0x52f946],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x2c0593));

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

},'resume':function(_0x9241f8){
_0x9241f8='number'===typeof _0x9241f8?_0x9241f8:this['__lastPosition'];
if(null!==_0x9241f8)return this['play'](_0x9241f8),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x17f401){
this['context']['volume']=_0x17f401;
return 0.0001>Math['abs'](this['context']['volume']-_0x17f401)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x117d1d){
try{
return this['context']['currentTime']=_0x117d1d,!0x0;

}catch(_0x19ab44){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0xf2ea57){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0xf2ea57),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x193ee1){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x193ee1):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x2be3f2){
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
for(var _0x1f0a43 in this['defaults'])this['settings'][_0x1f0a43]=this['defaults'][_0x1f0a43];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x2be3f2))for(var _0x20207e in _0x2be3f2)this['settings'][_0x20207e]=_0x2be3f2[_0x20207e];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x134067=window['Audio']&&new Audio();
if(_0x134067&&_0x134067['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x2a5a8d=[{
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
}],_0x3b690a,_0x18dd27,_0x587278=0x0,_0x2c206=_0x2a5a8d['length'];
_0x587278<_0x2c206;
_0x587278++)if(_0x18dd27=_0x2a5a8d[_0x587278]['e'],_0x2a5a8d[_0x587278]['m']['length']&&'object'===typeof _0x2a5a8d[_0x587278]['m'])for(var _0x242937=0x0,_0x4ce27e=_0x2a5a8d[_0x587278]['m']['length'];
_0x242937<_0x4ce27e;
_0x242937++)if(_0x3b690a=_0x2a5a8d[_0x587278]['m'][_0x242937],''!==_0x134067['canPlayType'](_0x3b690a)){
this['codecs'][_0x18dd27]=_0x3b690a;
break;

}else this['codecs'][_0x18dd27]||(this['codecs'][_0x18dd27]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x134067['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x134067['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x4fef7a){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x4e0d12){
return this['__players']&&void 0x0!==this['__players'][_0x4e0d12]?this['__players'][_0x4e0d12]:null;

},'__getClone':function(_0x181b02,_0x3d420a){
for(var _0x2e04d4 in this['__clones']){
var _0x138f84=this['__clones'][_0x2e04d4];
if(null===_0x138f84['isPlaying']&&_0x138f84['origin']===_0x181b02)return _0x138f84;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x3d420a)){
_0x2e04d4={

};
for(var _0x337d71 in _0x3d420a)_0x2e04d4[_0x337d71]=_0x3d420a[_0x337d71];
_0x2e04d4['autoplay']=!0x1;
_0x337d71=new jukebox['Player'](_0x2e04d4,_0x181b02);
_0x337d71['isClone']=!0x0;
_0x337d71['wasReady']=!0x1;
return this['__clones'][_0x337d71['id']]=_0x337d71;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x2eb8cc=this['__queue'][0x0],_0x4abe7e=this['__getPlayerById'](_0x2eb8cc['origin']);
if(null!==_0x4abe7e){
var _0x4e87f6=this['__getClone'](_0x2eb8cc['origin'],_0x4abe7e['settings']);
null!==_0x4e87f6&&(!0x0===this['features']['volume']&&(_0x4abe7e=this['__players'][_0x2eb8cc['origin']])&&_0x4e87f6['setVolume'](_0x4abe7e['getVolume']()),this['add'](_0x4e87f6),_0x4e87f6['play'](_0x2eb8cc['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x4e87f6 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x2eb8cc=this['__queue'][0x0],_0x4abe7e=this['__getPlayerById'](_0x2eb8cc['origin']),null!==_0x4abe7e&&_0x4abe7e['play'](_0x2eb8cc['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x2eb8cc=this['__players'][_0x4e87f6],_0x4abe7e=_0x2eb8cc['getCurrentTime']()||0x0,_0x2eb8cc['isPlaying']&&!0x1===_0x2eb8cc['wasReady']?_0x2eb8cc['wasReady']=_0x2eb8cc['setCurrentTime'](_0x2eb8cc['isPlaying']['start']):_0x2eb8cc['isPlaying']&&!0x0===_0x2eb8cc['wasReady']?_0x4abe7e>_0x2eb8cc['isPlaying']['end']&&(!0x0===_0x2eb8cc['isPlaying']['loop']?_0x2eb8cc['play'](_0x2eb8cc['isPlaying']['start'],!0x0):_0x2eb8cc['stop']()):_0x2eb8cc['isClone']&&null===_0x2eb8cc['isPlaying']?this['remove'](_0x2eb8cc):void 0x0!==_0x2eb8cc['backgroundMusic']&&null===_0x2eb8cc['isPlaying']&&_0x4abe7e>_0x2eb8cc['backgroundMusic']['end']&&_0x2eb8cc['backgroundHackForiOS']();

},'getPlayableResource':function(_0x260974){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x260974)&&(_0x260974=[_0x260974]);
for(var _0x46bd46=0x0,_0x3cda05=_0x260974['length'];
_0x46bd46<_0x3cda05;
_0x46bd46++){
var _0x53d066=_0x260974[_0x46bd46],_0x30120f=_0x53d066['match'](/\.([^\.]*)$/)[0x1];
if(_0x30120f&&this['codecs'][_0x30120f])return _0x53d066;

}return null;

},'add':function(_0xe2a486){
return _0xe2a486 instanceof jukebox['Player']&&void 0x0===this['__players'][_0xe2a486['id']]?(this['__playersLength']++,this['__players'][_0xe2a486['id']]=_0xe2a486,!0x0):!0x1;

},'remove':function(_0x1c6753){
return _0x1c6753 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x1c6753['id']]?(this['__playersLength']--,delete this['__players'][_0x1c6753['id']],!0x0):!0x1;

},'addToQueue':function(_0x4efdac,_0x455736){
return('string'===typeof _0x4efdac||'number'===typeof _0x4efdac)&&void 0x0!==this['__players'][_0x455736]?(this['__queue']['push']({
'pointer':_0x4efdac,'origin':_0x455736
}),!0x0):!0x1;

}
};
(function(){
var _0xf1b62e=function(){
this['init']();

};
_0xf1b62e['prototype']={
'init':function(){
var _0x423a41=this||_0xbae73c;
_0x423a41['_counter']=0x3e8;
_0x423a41['_html5AudioPool']=[];
_0x423a41['html5PoolSize']=0xa;
_0x423a41['_codecs']={

};
_0x423a41['_howls']=[];
_0x423a41['_muted']=!0x1;
_0x423a41['_volume']=0x1;
_0x423a41['_canPlayEvent']='canplaythrough';
_0x423a41['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x423a41['masterGain']=null;
_0x423a41['noAudio']=!0x1;
_0x423a41['usingWebAudio']=!0x0;
_0x423a41['autoSuspend']=!0x1;
_0x423a41['ctx']=null;
_0x423a41['autoUnlock']=!0x0;
_0x423a41['_setup']();
return _0x423a41;

},'volume':function(_0x269f7f){
var _0x411692=this||_0xbae73c;
_0x269f7f=parseFloat(_0x269f7f);
_0x411692['ctx']||_0x22f58d();
if('undefined'!==typeof _0x269f7f&&0x0<=_0x269f7f&&0x1>=_0x269f7f){
_0x411692['_volume']=_0x269f7f;
if(_0x411692['_muted'])return _0x411692;
_0x411692['usingWebAudio']&&_0x411692['masterGain']['gain']['setValueAtTime'](_0x269f7f,_0xbae73c['ctx']['currentTime']);
for(var _0x345e13=0x0;
_0x345e13<_0x411692['_howls']['length'];
_0x345e13++)if(!_0x411692['_howls'][_0x345e13]['_webAudio'])for(var _0x51ef9f=_0x411692['_howls'][_0x345e13]['_getSoundIds'](),_0x2344a4=0x0;
_0x2344a4<_0x51ef9f['length'];
_0x2344a4++){
var _0x292a8c=_0x411692['_howls'][_0x345e13]['_soundById'](_0x51ef9f[_0x2344a4]);
_0x292a8c&&_0x292a8c['_node']&&(_0x292a8c['_node']['volume']=_0x292a8c['_volume']*_0x269f7f);

}return _0x411692;

}return _0x411692['_volume'];

},'mute':function(_0x342e48){
var _0x4d2f11=this||_0xbae73c;
_0x4d2f11['ctx']||_0x22f58d();
_0x4d2f11['_muted']=_0x342e48;
_0x4d2f11['usingWebAudio']&&_0x4d2f11['masterGain']['gain']['setValueAtTime'](_0x342e48?0x0:_0x4d2f11['_volume'],_0xbae73c['ctx']['currentTime']);
for(var _0x477f19=0x0;
_0x477f19<_0x4d2f11['_howls']['length'];
_0x477f19++)if(!_0x4d2f11['_howls'][_0x477f19]['_webAudio'])for(var _0x540a83=_0x4d2f11['_howls'][_0x477f19]['_getSoundIds'](),_0x1da22c=0x0;
_0x1da22c<_0x540a83['length'];
_0x1da22c++){
var _0x35fb5c=_0x4d2f11['_howls'][_0x477f19]['_soundById'](_0x540a83[_0x1da22c]);
_0x35fb5c&&_0x35fb5c['_node']&&(_0x35fb5c['_node']['muted']=_0x342e48?!0x0:_0x35fb5c['_muted']);

}return _0x4d2f11;

},'stop':function(){
for(var _0x42ddf0=this||_0xbae73c,_0x5ccc65=0x0;
_0x5ccc65<_0x42ddf0['_howls']['length'];
_0x5ccc65++)_0x42ddf0['_howls'][_0x5ccc65]['stop']();
return _0x42ddf0;

},'unload':function(){
for(var _0x2743da=this||_0xbae73c,_0x96df23=_0x2743da['_howls']['length']-0x1;
0x0<=_0x96df23;
_0x96df23--)_0x2743da['_howls'][_0x96df23]['unload']();
_0x2743da['usingWebAudio']&&_0x2743da['ctx']&&'undefined'!==typeof _0x2743da['ctx']['close']&&(_0x2743da['ctx']['close'](),_0x2743da['ctx']=null,_0x22f58d());
return _0x2743da;

},'codecs':function(_0x2ac4a3){
return(this||_0xbae73c)['_codecs'][_0x2ac4a3['replace'](/^x-/,'')];

},'_setup':function(){
var _0x30ab68=this||_0xbae73c;
_0x30ab68['state']=_0x30ab68['ctx']?_0x30ab68['ctx']['state']||'suspended':'suspended';
_0x30ab68['_autoSuspend']();
if(!_0x30ab68['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x30967b=new Audio();
'undefined'===typeof _0x30967b['oncanplaythrough']&&(_0x30ab68['_canPlayEvent']='canplay');

}catch(_0x78449c){
_0x30ab68['noAudio']=!0x0;

}else _0x30ab68['noAudio']=!0x0;
try{
_0x30967b=new Audio(),_0x30967b['muted']&&(_0x30ab68['noAudio']=!0x0);

}catch(_0x220054){

}_0x30ab68['noAudio']||_0x30ab68['_setupCodecs']();
return _0x30ab68;

},'_setupCodecs':function(){
var _0x4b5771=this||_0xbae73c,_0x4f9a9e=null;
try{
_0x4f9a9e='undefined'!==typeof Audio?new Audio():null;

}catch(_0x25663e){
return _0x4b5771;

}if(!_0x4f9a9e||'function'!==typeof _0x4f9a9e['canPlayType'])return _0x4b5771;
var _0x3657ef=_0x4f9a9e['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x12c224=_0x4b5771['_navigator']&&_0x4b5771['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x12c224=_0x12c224&&0x21>parseInt(_0x12c224[0x0]['split']('/')[0x1],0xa);
_0x4b5771['_codecs']={
'mp3':!(_0x12c224||!_0x3657ef&&!_0x4f9a9e['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x3657ef,'opus':!!_0x4f9a9e['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x4f9a9e['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x4f9a9e['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x4f9a9e['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x4f9a9e['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x4f9a9e['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x4f9a9e['canPlayType']('audio/x-m4a;
')||_0x4f9a9e['canPlayType']('audio/m4a;
')||_0x4f9a9e['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x4f9a9e['canPlayType']('audio/x-m4b;
')||_0x4f9a9e['canPlayType']('audio/m4b;
')||_0x4f9a9e['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x4f9a9e['canPlayType']('audio/x-mp4;
')||_0x4f9a9e['canPlayType']('audio/mp4;
')||_0x4f9a9e['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x4f9a9e['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x4f9a9e['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x4f9a9e['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x4f9a9e['canPlayType']('audio/x-flac;
')||_0x4f9a9e['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x4b5771;

},'_unlockAudio':function(){
var _0x77ecbf=this||_0xbae73c;
if(!_0x77ecbf['_audioUnlocked']&&_0x77ecbf['ctx']){
_0x77ecbf['_audioUnlocked']=!0x1;
_0x77ecbf['autoUnlock']=!0x1;
!_0x77ecbf['_mobileUnloaded']&&0xac44!==_0x77ecbf['ctx']['sampleRate']&&(_0x77ecbf['_mobileUnloaded']=!0x0,_0x77ecbf['unload']());
_0x77ecbf['_scratchBuffer']=_0x77ecbf['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x320b33=function(){
for(;
_0x77ecbf['_html5AudioPool']['length']<_0x77ecbf['html5PoolSize'];
)try{
var _0x439ed9=new Audio();
_0x439ed9['_unlocked']=!0x0;
_0x77ecbf['_releaseHtml5Audio'](_0x439ed9);

}catch(_0x16196b){
_0x77ecbf['noAudio']=!0x0;
break;

}for(_0x439ed9=0x0;
_0x439ed9<_0x77ecbf['_howls']['length'];
_0x439ed9++)if(!_0x77ecbf['_howls'][_0x439ed9]['_webAudio'])for(var _0x1601e4=_0x77ecbf['_howls'][_0x439ed9]['_getSoundIds'](),_0x4378d4=0x0;
_0x4378d4<_0x1601e4['length'];
_0x4378d4++){
var _0x26d723=_0x77ecbf['_howls'][_0x439ed9]['_soundById'](_0x1601e4[_0x4378d4]);
_0x26d723&&_0x26d723['_node']&&!_0x26d723['_node']['_unlocked']&&(_0x26d723['_node']['_unlocked']=!0x0,_0x26d723['_node']['load']());

}_0x77ecbf['_autoResume']();
var _0x1fea3c=_0x77ecbf['ctx']['createBufferSource']();
_0x1fea3c['buffer']=_0x77ecbf['_scratchBuffer'];
_0x1fea3c['connect'](_0x77ecbf['ctx']['destination']);
'undefined'===typeof _0x1fea3c['start']?_0x1fea3c['noteOn'](0x0):_0x1fea3c['start'](0x0);
'function'===typeof _0x77ecbf['ctx']['resume']&&_0x77ecbf['ctx']['resume']();
_0x1fea3c['onended']=function(){
_0x1fea3c['disconnect'](0x0);
_0x77ecbf['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x320b33,!0x0);
document['removeEventListener']('touchend',_0x320b33,!0x0);
document['removeEventListener']('click',_0x320b33,!0x0);
for(var _0x1e991b=0x0;
_0x1e991b<_0x77ecbf['_howls']['length'];
_0x1e991b++)_0x77ecbf['_howls'][_0x1e991b]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x320b33,!0x0);
document['addEventListener']('touchend',_0x320b33,!0x0);
document['addEventListener']('click',_0x320b33,!0x0);
return _0x77ecbf;

}
},'_obtainHtml5Audio':function(){
var _0x19b314=this||_0xbae73c;
if(_0x19b314['_html5AudioPool']['length'])return _0x19b314['_html5AudioPool']['pop']();
(_0x19b314=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x19b314 instanceof Promise||'function'===typeof _0x19b314['then'])&&_0x19b314['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x5e6861){
var _0x1cfef4=this||_0xbae73c;
_0x5e6861['_unlocked']&&_0x1cfef4['_html5AudioPool']['push'](_0x5e6861);
return _0x1cfef4;

},'_autoSuspend':function(){
var _0x1f3780=this;
if(_0x1f3780['autoSuspend']&&_0x1f3780['ctx']&&'undefined'!==typeof _0x1f3780['ctx']['suspend']&&_0xbae73c['usingWebAudio']){
for(var _0x1f78a9=0x0;
_0x1f78a9<_0x1f3780['_howls']['length'];
_0x1f78a9++)if(_0x1f3780['_howls'][_0x1f78a9]['_webAudio'])for(var _0x5cce57=0x0;
_0x5cce57<_0x1f3780['_howls'][_0x1f78a9]['_sounds']['length'];
_0x5cce57++)if(!_0x1f3780['_howls'][_0x1f78a9]['_sounds'][_0x5cce57]['_paused'])return _0x1f3780;
_0x1f3780['_suspendTimer']&&clearTimeout(_0x1f3780['_suspendTimer']);
_0x1f3780['_suspendTimer']=setTimeout(function(){
if(_0x1f3780['autoSuspend']){
_0x1f3780['_suspendTimer']=null;
_0x1f3780['state']='suspending';
var _0x1b0480=function(){
_0x1f3780['state']='suspended';
_0x1f3780['_resumeAfterSuspend']&&(delete _0x1f3780['_resumeAfterSuspend'],_0x1f3780['_autoResume']());

};
_0x1f3780['ctx']['suspend']()['then'](_0x1b0480,_0x1b0480);

}
},0x7530);
return _0x1f3780;

}
},'_autoResume':function(){
var _0x2e9cc6=this;
if(_0x2e9cc6['ctx']&&'undefined'!==typeof _0x2e9cc6['ctx']['resume']&&_0xbae73c['usingWebAudio'])return'running'===_0x2e9cc6['state']&&'interrupted'!==_0x2e9cc6['ctx']['state']&&_0x2e9cc6['_suspendTimer']?(clearTimeout(_0x2e9cc6['_suspendTimer']),_0x2e9cc6['_suspendTimer']=null):'suspended'===_0x2e9cc6['state']||'running'===_0x2e9cc6['state']&&'interrupted'===_0x2e9cc6['ctx']['state']?(_0x2e9cc6['ctx']['resume']()['then'](function(){
_0x2e9cc6['state']='running';
for(var _0x49df4e=0x0;
_0x49df4e<_0x2e9cc6['_howls']['length'];
_0x49df4e++)_0x2e9cc6['_howls'][_0x49df4e]['_emit']('resume');

}),_0x2e9cc6['_suspendTimer']&&(clearTimeout(_0x2e9cc6['_suspendTimer']),_0x2e9cc6['_suspendTimer']=null)):'suspending'===_0x2e9cc6['state']&&(_0x2e9cc6['_resumeAfterSuspend']=!0x0),_0x2e9cc6;

}
};
var _0xbae73c=new _0xf1b62e(),_0x14708d=function(_0x5d9cdd){
!_0x5d9cdd['src']||0x0===_0x5d9cdd['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x5d9cdd);

};
_0x14708d['prototype']={
'init':function(_0x340531){
var _0x48e20b=this;
_0xbae73c['ctx']||_0x22f58d();
_0x48e20b['_autoplay']=_0x340531['autoplay']||!0x1;
_0x48e20b['_format']='string'!==typeof _0x340531['format']?_0x340531['format']:[_0x340531['format']];
_0x48e20b['_html5']=_0x340531['html5']||!0x1;
_0x48e20b['_muted']=_0x340531['mute']||!0x1;
_0x48e20b['_loop']=_0x340531['loop']||!0x1;
_0x48e20b['_pool']=_0x340531['pool']||0x5;
_0x48e20b['_preload']='boolean'===typeof _0x340531['preload']||'metadata'===_0x340531['preload']?_0x340531['preload']:!0x0;
_0x48e20b['_rate']=_0x340531['rate']||0x1;
_0x48e20b['_sprite']=_0x340531['sprite']||{

};
_0x48e20b['_src']='string'!==typeof _0x340531['src']?_0x340531['src']:[_0x340531['src']];
_0x48e20b['_volume']=void 0x0!==_0x340531['volume']?_0x340531['volume']:0x1;
_0x48e20b['_xhr']={
'method':_0x340531['xhr']&&_0x340531['xhr']['method']?_0x340531['xhr']['method']:'GET','headers':_0x340531['xhr']&&_0x340531['xhr']['headers']?_0x340531['xhr']['headers']:null,'withCredentials':_0x340531['xhr']&&_0x340531['xhr']['withCredentials']?_0x340531['xhr']['withCredentials']:!0x1
};
_0x48e20b['_duration']=0x0;
_0x48e20b['_state']='unloaded';
_0x48e20b['_sounds']=[];
_0x48e20b['_endTimers']={

};
_0x48e20b['_queue']=[];
_0x48e20b['_playLock']=!0x1;
_0x48e20b['_onend']=_0x340531['onend']?[{
'fn':_0x340531['onend']
}]:[];
_0x48e20b['_onfade']=_0x340531['onfade']?[{
'fn':_0x340531['onfade']
}]:[];
_0x48e20b['_onload']=_0x340531['onload']?[{
'fn':_0x340531['onload']
}]:[];
_0x48e20b['_onloaderror']=_0x340531['onloaderror']?[{
'fn':_0x340531['onloaderror']
}]:[];
_0x48e20b['_onplayerror']=_0x340531['onplayerror']?[{
'fn':_0x340531['onplayerror']
}]:[];
_0x48e20b['_onpause']=_0x340531['onpause']?[{
'fn':_0x340531['onpause']
}]:[];
_0x48e20b['_onplay']=_0x340531['onplay']?[{
'fn':_0x340531['onplay']
}]:[];
_0x48e20b['_onstop']=_0x340531['onstop']?[{
'fn':_0x340531['onstop']
}]:[];
_0x48e20b['_onmute']=_0x340531['onmute']?[{
'fn':_0x340531['onmute']
}]:[];
_0x48e20b['_onvolume']=_0x340531['onvolume']?[{
'fn':_0x340531['onvolume']
}]:[];
_0x48e20b['_onrate']=_0x340531['onrate']?[{
'fn':_0x340531['onrate']
}]:[];
_0x48e20b['_onseek']=_0x340531['onseek']?[{
'fn':_0x340531['onseek']
}]:[];
_0x48e20b['_onunlock']=_0x340531['onunlock']?[{
'fn':_0x340531['onunlock']
}]:[];
_0x48e20b['_onresume']=[];
_0x48e20b['_webAudio']=_0xbae73c['usingWebAudio']&&!_0x48e20b['_html5'];
'undefined'!==typeof _0xbae73c['ctx']&&_0xbae73c['ctx']&&_0xbae73c['autoUnlock']&&_0xbae73c['_unlockAudio']();
_0xbae73c['_howls']['push'](_0x48e20b);
_0x48e20b['_autoplay']&&_0x48e20b['_queue']['push']({
'event':'play','action':function(){
_0x48e20b['play']();

}
});
_0x48e20b['_preload']&&'none'!==_0x48e20b['_preload']&&_0x48e20b['load']();
return _0x48e20b;

},'load':function(){
var _0x57f44c=null;
if(_0xbae73c['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x2950f1=0x0;
_0x2950f1<this['_src']['length'];
_0x2950f1++){
var _0x397cb6,_0x3a6551;
if(this['_format']&&this['_format'][_0x2950f1])_0x397cb6=this['_format'][_0x2950f1];
else{
_0x3a6551=this['_src'][_0x2950f1];
if('string'!==typeof _0x3a6551){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x397cb6=/^data:audio\/([^;
,]+);
/i['exec'](_0x3a6551))||(_0x397cb6=/\.([^.]+)$/['exec'](_0x3a6551['split']('?',0x1)[0x0]));
_0x397cb6&&(_0x397cb6=_0x397cb6[0x1]['toLowerCase']());

}_0x397cb6||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x397cb6&&_0xbae73c['codecs'](_0x397cb6)){
_0x57f44c=this['_src'][_0x2950f1];
break;

}
}if(_0x57f44c){
this['_src']=_0x57f44c;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x57f44c['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x515aed(this);
if(this['_webAudio']){
var _0x5bd483=this,_0x56e094=_0x5bd483['_src'];
if(_0x1afa1e[_0x56e094])_0x5bd483['_duration']=_0x1afa1e[_0x56e094]['duration'],_0x4dafee(_0x5bd483);
else if(/^data:[^;
]+;
base64,/['test'](_0x56e094)){
_0x57f44c=atob(_0x56e094['split'](',')[0x1]);
_0x2950f1=new Uint8Array(_0x57f44c['length']);
for(_0x397cb6=0x0;
_0x397cb6<_0x57f44c['length'];
++_0x397cb6)_0x2950f1[_0x397cb6]=_0x57f44c['charCodeAt'](_0x397cb6);
_0x4a77c1(_0x2950f1['buffer'],_0x5bd483);

}else{
var _0xe1a19=new XMLHttpRequest();
_0xe1a19['open'](_0x5bd483['_xhr']['method'],_0x56e094,!0x0);
_0xe1a19['withCredentials']=_0x5bd483['_xhr']['withCredentials'];
_0xe1a19['responseType']='arraybuffer';
_0x5bd483['_xhr']['headers']&&Object['keys'](_0x5bd483['_xhr']['headers'])['forEach'](function(_0x431a30){
_0xe1a19['setRequestHeader'](_0x431a30,_0x5bd483['_xhr']['headers'][_0x431a30]);

});
_0xe1a19['onload']=function(){
var _0x462102=(_0xe1a19['status']+'')[0x0];
'0'!==_0x462102&&'2'!==_0x462102&&'3'!==_0x462102?_0x5bd483['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0xe1a19['status']+'.'):_0x4a77c1(_0xe1a19['response'],_0x5bd483);

};
_0xe1a19['onerror']=function(){
_0x5bd483['_webAudio']&&(_0x5bd483['_html5']=!0x0,_0x5bd483['_webAudio']=!0x1,_0x5bd483['_sounds']=[],delete _0x1afa1e[_0x56e094],_0x5bd483['load']());

};
try{
_0xe1a19['send']();

}catch(_0x15e366){
_0xe1a19['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x2d077c,_0x156e52){
var _0xe961c7=this,_0xac32e3=null;
if('number'===typeof _0x2d077c)_0xac32e3=_0x2d077c,_0x2d077c=null;
else{
if('string'===typeof _0x2d077c&&'loaded'===_0xe961c7['_state']&&!_0xe961c7['_sprite'][_0x2d077c])return null;
if('undefined'===typeof _0x2d077c&&(_0x2d077c='__default',!_0xe961c7['_playLock'])){
for(var _0x4c8f98=0x0,_0xe091be=0x0;
_0xe091be<_0xe961c7['_sounds']['length'];
_0xe091be++)_0xe961c7['_sounds'][_0xe091be]['_paused']&&!_0xe961c7['_sounds'][_0xe091be]['_ended']&&(_0x4c8f98++,_0xac32e3=_0xe961c7['_sounds'][_0xe091be]['_id']);
0x1===_0x4c8f98?_0x2d077c=null:_0xac32e3=null;

}
}var _0x29def0=_0xac32e3?_0xe961c7['_soundById'](_0xac32e3):_0xe961c7['_inactiveSound']();
if(!_0x29def0)return null;
_0xac32e3&&!_0x2d077c&&(_0x2d077c=_0x29def0['_sprite']||'__default');
if('loaded'!==_0xe961c7['_state']){
_0x29def0['_sprite']=_0x2d077c;
_0x29def0['_ended']=!0x1;
var _0x33a130=_0x29def0['_id'];
_0xe961c7['_queue']['push']({
'event':'play','action':function(){
_0xe961c7['play'](_0x33a130);

}
});
return _0x33a130;

}if(_0xac32e3&&!_0x29def0['_paused'])return _0x156e52||_0xe961c7['_loadQueue']('play'),_0x29def0['_id'];
_0xe961c7['_webAudio']&&_0xbae73c['_autoResume']();
var _0x5d2b19=Math['max'](0x0,0x0<_0x29def0['_seek']?_0x29def0['_seek']:_0xe961c7['_sprite'][_0x2d077c][0x0]/0x3e8),_0x2f1430=Math['max'](0x0,(_0xe961c7['_sprite'][_0x2d077c][0x0]+_0xe961c7['_sprite'][_0x2d077c][0x1])/0x3e8-_0x5d2b19),_0x496e12=0x3e8*_0x2f1430/Math['abs'](_0x29def0['_rate']),_0x26e30a=_0xe961c7['_sprite'][_0x2d077c][0x0]/0x3e8,_0x208f26=(_0xe961c7['_sprite'][_0x2d077c][0x0]+_0xe961c7['_sprite'][_0x2d077c][0x1])/0x3e8;
_0x29def0['_sprite']=_0x2d077c;
_0x29def0['_ended']=!0x1;
var _0x451495=function(){
_0x29def0['_paused']=!0x1;
_0x29def0['_seek']=_0x5d2b19;
_0x29def0['_start']=_0x26e30a;
_0x29def0['_stop']=_0x208f26;
_0x29def0['_loop']=!(!_0x29def0['_loop']&&!_0xe961c7['_sprite'][_0x2d077c][0x2]);

};
if(_0x5d2b19>=_0x208f26)_0xe961c7['_ended'](_0x29def0);
else{
var _0x4812b0=_0x29def0['_node'];
if(_0xe961c7['_webAudio'])_0xac32e3=function(){
_0xe961c7['_playLock']=!0x1;
_0x451495();
_0xe961c7['_refreshBuffer'](_0x29def0);
_0x4812b0['gain']['setValueAtTime'](_0x29def0['_muted']||_0xe961c7['_muted']?0x0:_0x29def0['_volume'],_0xbae73c['ctx']['currentTime']);
_0x29def0['_playStart']=_0xbae73c['ctx']['currentTime'];
'undefined'===typeof _0x4812b0['bufferSource']['start']?_0x29def0['_loop']?_0x4812b0['bufferSource']['noteGrainOn'](0x0,_0x5d2b19,0x15180):_0x4812b0['bufferSource']['noteGrainOn'](0x0,_0x5d2b19,_0x2f1430):_0x29def0['_loop']?_0x4812b0['bufferSource']['start'](0x0,_0x5d2b19,0x15180):_0x4812b0['bufferSource']['start'](0x0,_0x5d2b19,_0x2f1430);
Infinity!==_0x496e12&&(_0xe961c7['_endTimers'][_0x29def0['_id']]=setTimeout(_0xe961c7['_ended']['bind'](_0xe961c7,_0x29def0),_0x496e12));
_0x156e52||setTimeout(function(){
_0xe961c7['_emit']('play',_0x29def0['_id']);
_0xe961c7['_loadQueue']();

},0x0);

},'running'===_0xbae73c['state']&&'interrupted'!==_0xbae73c['ctx']['state']?_0xac32e3():(_0xe961c7['_playLock']=!0x0,_0xe961c7['once']('resume',_0xac32e3),_0xe961c7['_clearTimer'](_0x29def0['_id']));
else{
var _0x2ce3b5=function(){
_0x4812b0['currentTime']=_0x5d2b19;
_0x4812b0['muted']=_0x29def0['_muted']||_0xe961c7['_muted']||_0xbae73c['_muted']||_0x4812b0['muted'];
_0x4812b0['volume']=_0x29def0['_volume']*_0xbae73c['volume']();
_0x4812b0['playbackRate']=_0x29def0['_rate'];
try{
var _0x4cb608=_0x4812b0['play']();
_0x4cb608&&'undefined'!==typeof Promise&&(_0x4cb608 instanceof Promise||'function'===typeof _0x4cb608['then'])?(_0xe961c7['_playLock']=!0x0,_0x451495(),_0x4cb608['then'](function(){
_0xe961c7['_playLock']=!0x1;
_0x4812b0['_unlocked']=!0x0;
_0x156e52||(_0xe961c7['_emit']('play',_0x29def0['_id']),_0xe961c7['_loadQueue']());

})['catch'](function(){
_0xe961c7['_playLock']=!0x1;
_0xe961c7['_emit']('playerror',_0x29def0['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0x29def0['_ended']=!0x0;
_0x29def0['_paused']=!0x0;

})):_0x156e52||(_0xe961c7['_playLock']=!0x1,_0x451495(),_0xe961c7['_emit']('play',_0x29def0['_id']),_0xe961c7['_loadQueue']());
_0x4812b0['playbackRate']=_0x29def0['_rate'];
_0x4812b0['paused']?_0xe961c7['_emit']('playerror',_0x29def0['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x2d077c||_0x29def0['_loop']?_0xe961c7['_endTimers'][_0x29def0['_id']]=setTimeout(_0xe961c7['_ended']['bind'](_0xe961c7,_0x29def0),_0x496e12):(_0xe961c7['_endTimers'][_0x29def0['_id']]=function(){
_0xe961c7['_ended'](_0x29def0);
_0x4812b0['removeEventListener']('ended',_0xe961c7['_endTimers'][_0x29def0['_id']],!0x1);

},_0x4812b0['addEventListener']('ended',_0xe961c7['_endTimers'][_0x29def0['_id']],!0x1));

}catch(_0x154775){
_0xe961c7['_emit']('playerror',_0x29def0['_id'],_0x154775);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x4812b0['src']&&(_0x4812b0['src']=_0xe961c7['_src'],_0x4812b0['load']());
_0xac32e3=window&&window['ejecta']||!_0x4812b0['readyState']&&_0xbae73c['_navigator']['isCocoonJS'];
if(0x3<=_0x4812b0['readyState']||_0xac32e3)_0x2ce3b5();
else{
_0xe961c7['_playLock']=!0x0;
var _0x29673e=function(){
_0x2ce3b5();
_0x4812b0['removeEventListener'](_0xbae73c['_canPlayEvent'],_0x29673e,!0x1);

};
_0x4812b0['addEventListener'](_0xbae73c['_canPlayEvent'],_0x29673e,!0x1);
_0xe961c7['_clearTimer'](_0x29def0['_id']);

}
}return _0x29def0['_id'];

}
},'pause':function(_0x24a294,_0x1de691){
var _0x51c5c8=this;
if('loaded'!==_0x51c5c8['_state']||_0x51c5c8['_playLock'])return _0x51c5c8['_queue']['push']({
'event':'pause','action':function(){
_0x51c5c8['pause'](_0x24a294);

}
}),_0x51c5c8;
for(var _0x46dc25=_0x51c5c8['_getSoundIds'](_0x24a294),_0x4ceae1=0x0;
_0x4ceae1<_0x46dc25['length'];
_0x4ceae1++){
_0x51c5c8['_clearTimer'](_0x46dc25[_0x4ceae1]);
var _0x5ea2ea=_0x51c5c8['_soundById'](_0x46dc25[_0x4ceae1]);
if(_0x5ea2ea&&!_0x5ea2ea['_paused']&&(_0x5ea2ea['_seek']=_0x51c5c8['seek'](_0x46dc25[_0x4ceae1]),_0x5ea2ea['_rateSeek']=0x0,_0x5ea2ea['_paused']=!0x0,_0x51c5c8['_stopFade'](_0x46dc25[_0x4ceae1]),_0x5ea2ea['_node']))if(_0x51c5c8['_webAudio']){
if(!_0x5ea2ea['_node']['bufferSource'])continue;
'undefined'===typeof _0x5ea2ea['_node']['bufferSource']['stop']?_0x5ea2ea['_node']['bufferSource']['noteOff'](0x0):_0x5ea2ea['_node']['bufferSource']['stop'](0x0);
_0x51c5c8['_cleanBuffer'](_0x5ea2ea['_node']);

}else(!isNaN(_0x5ea2ea['_node']['duration'])||Infinity===_0x5ea2ea['_node']['duration'])&&_0x5ea2ea['_node']['pause']();
_0x1de691||_0x51c5c8['_emit']('pause',_0x5ea2ea?_0x5ea2ea['_id']:null);

}return _0x51c5c8;

},'stop':function(_0x2e9853,_0x404660){
var _0x33d422=this;
if('loaded'!==_0x33d422['_state']||_0x33d422['_playLock'])return _0x33d422['_queue']['push']({
'event':'stop','action':function(){
_0x33d422['stop'](_0x2e9853);

}
}),_0x33d422;
for(var _0x3a5702=_0x33d422['_getSoundIds'](_0x2e9853),_0x251468=0x0;
_0x251468<_0x3a5702['length'];
_0x251468++){
_0x33d422['_clearTimer'](_0x3a5702[_0x251468]);
var _0x2d638f=_0x33d422['_soundById'](_0x3a5702[_0x251468]);
if(_0x2d638f){
_0x2d638f['_seek']=_0x2d638f['_start']||0x0;
_0x2d638f['_rateSeek']=0x0;
_0x2d638f['_paused']=!0x0;
_0x2d638f['_ended']=!0x0;
_0x33d422['_stopFade'](_0x3a5702[_0x251468]);
if(_0x2d638f['_node'])if(_0x33d422['_webAudio'])_0x2d638f['_node']['bufferSource']&&('undefined'===typeof _0x2d638f['_node']['bufferSource']['stop']?_0x2d638f['_node']['bufferSource']['noteOff'](0x0):_0x2d638f['_node']['bufferSource']['stop'](0x0),_0x33d422['_cleanBuffer'](_0x2d638f['_node']));
else if(!isNaN(_0x2d638f['_node']['duration'])||Infinity===_0x2d638f['_node']['duration'])_0x2d638f['_node']['currentTime']=_0x2d638f['_start']||0x0,_0x2d638f['_node']['pause'](),Infinity===_0x2d638f['_node']['duration']&&_0x33d422['_clearSound'](_0x2d638f['_node']);
_0x404660||_0x33d422['_emit']('stop',_0x2d638f['_id']);

}
}return _0x33d422;

},'mute':function(_0x1d7611,_0xde2a17){
var _0x53e717=this;
if('loaded'!==_0x53e717['_state']||_0x53e717['_playLock'])return _0x53e717['_queue']['push']({
'event':'mute','action':function(){
_0x53e717['mute'](_0x1d7611,_0xde2a17);

}
}),_0x53e717;
if('undefined'===typeof _0xde2a17)if('boolean'===typeof _0x1d7611)_0x53e717['_muted']=_0x1d7611;
else return _0x53e717['_muted'];
for(var _0x55e992=_0x53e717['_getSoundIds'](_0xde2a17),_0x47cb90=0x0;
_0x47cb90<_0x55e992['length'];
_0x47cb90++){
var _0x598a9d=_0x53e717['_soundById'](_0x55e992[_0x47cb90]);
_0x598a9d&&(_0x598a9d['_muted']=_0x1d7611,_0x598a9d['_interval']&&_0x53e717['_stopFade'](_0x598a9d['_id']),_0x53e717['_webAudio']&&_0x598a9d['_node']?_0x598a9d['_node']['gain']['setValueAtTime'](_0x1d7611?0x0:_0x598a9d['_volume'],_0xbae73c['ctx']['currentTime']):_0x598a9d['_node']&&(_0x598a9d['_node']['muted']=_0xbae73c['_muted']?!0x0:_0x1d7611),_0x53e717['_emit']('mute',_0x598a9d['_id']));

}return _0x53e717;

},'volume':function(){
var _0x1495c3=this,_0x42e4d4=arguments,_0x8bb7,_0x146b7e;
if(0x0===_0x42e4d4['length'])return _0x1495c3['_volume'];
0x1===_0x42e4d4['length']||0x2===_0x42e4d4['length']&&'undefined'===typeof _0x42e4d4[0x1]?0x0<=_0x1495c3['_getSoundIds']()['indexOf'](_0x42e4d4[0x0])?_0x146b7e=parseInt(_0x42e4d4[0x0],0xa):_0x8bb7=parseFloat(_0x42e4d4[0x0]):0x2<=_0x42e4d4['length']&&(_0x8bb7=parseFloat(_0x42e4d4[0x0]),_0x146b7e=parseInt(_0x42e4d4[0x1],0xa));
var _0x1fc3e8;
if('undefined'!==typeof _0x8bb7&&0x0<=_0x8bb7&&0x1>=_0x8bb7){
if('loaded'!==_0x1495c3['_state']||_0x1495c3['_playLock'])return _0x1495c3['_queue']['push']({
'event':'volume','action':function(){
_0x1495c3['volume']['apply'](_0x1495c3,_0x42e4d4);

}
}),_0x1495c3;
'undefined'===typeof _0x146b7e&&(_0x1495c3['_volume']=_0x8bb7);
_0x146b7e=_0x1495c3['_getSoundIds'](_0x146b7e);
for(var _0x4316bb=0x0;
_0x4316bb<_0x146b7e['length'];
_0x4316bb++)if(_0x1fc3e8=_0x1495c3['_soundById'](_0x146b7e[_0x4316bb]))_0x1fc3e8['_volume']=_0x8bb7,_0x42e4d4[0x2]||_0x1495c3['_stopFade'](_0x146b7e[_0x4316bb]),_0x1495c3['_webAudio']&&_0x1fc3e8['_node']&&!_0x1fc3e8['_muted']?_0x1fc3e8['_node']['gain']['setValueAtTime'](_0x8bb7,_0xbae73c['ctx']['currentTime']):_0x1fc3e8['_node']&&!_0x1fc3e8['_muted']&&(_0x1fc3e8['_node']['volume']=_0x8bb7*_0xbae73c['volume']()),_0x1495c3['_emit']('volume',_0x1fc3e8['_id']);

}else return(_0x1fc3e8=_0x146b7e?_0x1495c3['_soundById'](_0x146b7e):_0x1495c3['_sounds'][0x0])?_0x1fc3e8['_volume']:0x0;
return _0x1495c3;

},'fade':function(_0x339bab,_0x176af8,_0x3e053a,_0x36b3e6){
var _0x304a2f=this;
if('loaded'!==_0x304a2f['_state']||_0x304a2f['_playLock'])return _0x304a2f['_queue']['push']({
'event':'fade','action':function(){
_0x304a2f['fade'](_0x339bab,_0x176af8,_0x3e053a,_0x36b3e6);

}
}),_0x304a2f;
_0x339bab=Math['min'](Math['max'](0x0,parseFloat(_0x339bab)),0x1);
_0x176af8=Math['min'](Math['max'](0x0,parseFloat(_0x176af8)),0x1);
_0x3e053a=parseFloat(_0x3e053a);
_0x304a2f['volume'](_0x339bab,_0x36b3e6);
for(var _0x3e978f=_0x304a2f['_getSoundIds'](_0x36b3e6),_0x1694f3=0x0;
_0x1694f3<_0x3e978f['length'];
_0x1694f3++){
var _0x410154=_0x304a2f['_soundById'](_0x3e978f[_0x1694f3]);
if(_0x410154){
_0x36b3e6||_0x304a2f['_stopFade'](_0x3e978f[_0x1694f3]);
if(_0x304a2f['_webAudio']&&!_0x410154['_muted']){
var _0x2b8b60=_0xbae73c['ctx']['currentTime'],_0x27ee95=_0x2b8b60+_0x3e053a/0x3e8;
_0x410154['_volume']=_0x339bab;
_0x410154['_node']['gain']['setValueAtTime'](_0x339bab,_0x2b8b60);
_0x410154['_node']['gain']['linearRampToValueAtTime'](_0x176af8,_0x27ee95);

}_0x304a2f['_startFadeInterval'](_0x410154,_0x339bab,_0x176af8,_0x3e053a,_0x3e978f[_0x1694f3],'undefined'===typeof _0x36b3e6);

}
}return _0x304a2f;

},'_startFadeInterval':function(_0x1c0049,_0x24c45c,_0x50ca9f,_0x118f8c,_0x1848e1,_0x115539){
var _0x59195c=this,_0x2c4589=_0x24c45c,_0x5ed8ff=_0x50ca9f-_0x24c45c;
_0x1848e1=Math['abs'](_0x5ed8ff/0.01);
_0x1848e1=Math['max'](0x4,0x0<_0x1848e1?_0x118f8c/_0x1848e1:_0x118f8c);
var _0x4aa1e8=Date['now']();
_0x1c0049['_fadeTo']=_0x50ca9f;
_0x1c0049['_interval']=setInterval(function(){
var _0x4c3e6e=(Date['now']()-_0x4aa1e8)/_0x118f8c;
_0x4aa1e8=Date['now']();
_0x2c4589+=_0x5ed8ff*_0x4c3e6e;
_0x2c4589=0x0>_0x5ed8ff?Math['max'](_0x50ca9f,_0x2c4589):Math['min'](_0x50ca9f,_0x2c4589);
_0x2c4589=Math['round'](0x64*_0x2c4589)/0x64;
_0x59195c['_webAudio']?_0x1c0049['_volume']=_0x2c4589:_0x59195c['volume'](_0x2c4589,_0x1c0049['_id'],!0x0);
_0x115539&&(_0x59195c['_volume']=_0x2c4589);
if(_0x50ca9f<_0x24c45c&&_0x2c4589<=_0x50ca9f||_0x50ca9f>_0x24c45c&&_0x2c4589>=_0x50ca9f)clearInterval(_0x1c0049['_interval']),_0x1c0049['_interval']=null,_0x1c0049['_fadeTo']=null,_0x59195c['volume'](_0x50ca9f,_0x1c0049['_id']),_0x59195c['_emit']('fade',_0x1c0049['_id']);

},_0x1848e1);

},'_stopFade':function(_0x58b525){
var _0x5cdcb3=this['_soundById'](_0x58b525);
_0x5cdcb3&&_0x5cdcb3['_interval']&&(this['_webAudio']&&_0x5cdcb3['_node']['gain']['cancelScheduledValues'](_0xbae73c['ctx']['currentTime']),clearInterval(_0x5cdcb3['_interval']),_0x5cdcb3['_interval']=null,this['volume'](_0x5cdcb3['_fadeTo'],_0x58b525),_0x5cdcb3['_fadeTo']=null,this['_emit']('fade',_0x58b525));
return this;

},'loop':function(){
var _0xc3f5b5=arguments,_0x5798cd,_0x299e4e;
if(0x0===_0xc3f5b5['length'])return this['_loop'];
if(0x1===_0xc3f5b5['length'])if('boolean'===typeof _0xc3f5b5[0x0])this['_loop']=_0x5798cd=_0xc3f5b5[0x0];
else return(_0xc3f5b5=this['_soundById'](parseInt(_0xc3f5b5[0x0],0xa)))?_0xc3f5b5['_loop']:!0x1;
else 0x2===_0xc3f5b5['length']&&(_0x5798cd=_0xc3f5b5[0x0],_0x299e4e=parseInt(_0xc3f5b5[0x1],0xa));
_0x299e4e=this['_getSoundIds'](_0x299e4e);
for(var _0x51d40e=0x0;
_0x51d40e<_0x299e4e['length'];
_0x51d40e++)if(_0xc3f5b5=this['_soundById'](_0x299e4e[_0x51d40e]))if(_0xc3f5b5['_loop']=_0x5798cd,this['_webAudio']&&_0xc3f5b5['_node']&&_0xc3f5b5['_node']['bufferSource']&&(_0xc3f5b5['_node']['bufferSource']['loop']=_0x5798cd))_0xc3f5b5['_node']['bufferSource']['loopStart']=_0xc3f5b5['_start']||0x0,_0xc3f5b5['_node']['bufferSource']['loopEnd']=_0xc3f5b5['_stop'];
return this;

},'rate':function(){
var _0xbe0a4e=this,_0x14b526=arguments,_0x33edb5,_0x5c3ad2;
0x0===_0x14b526['length']?_0x5c3ad2=_0xbe0a4e['_sounds'][0x0]['_id']:0x1===_0x14b526['length']?0x0<=_0xbe0a4e['_getSoundIds']()['indexOf'](_0x14b526[0x0])?_0x5c3ad2=parseInt(_0x14b526[0x0],0xa):_0x33edb5=parseFloat(_0x14b526[0x0]):0x2===_0x14b526['length']&&(_0x33edb5=parseFloat(_0x14b526[0x0]),_0x5c3ad2=parseInt(_0x14b526[0x1],0xa));
var _0x49325d;
if('number'===typeof _0x33edb5){
if('loaded'!==_0xbe0a4e['_state']||_0xbe0a4e['_playLock'])return _0xbe0a4e['_queue']['push']({
'event':'rate','action':function(){
_0xbe0a4e['rate']['apply'](_0xbe0a4e,_0x14b526);

}
}),_0xbe0a4e;
'undefined'===typeof _0x5c3ad2&&(_0xbe0a4e['_rate']=_0x33edb5);
_0x5c3ad2=_0xbe0a4e['_getSoundIds'](_0x5c3ad2);
for(var _0x4e9433=0x0;
_0x4e9433<_0x5c3ad2['length'];
_0x4e9433++)if(_0x49325d=_0xbe0a4e['_soundById'](_0x5c3ad2[_0x4e9433])){
_0xbe0a4e['playing'](_0x5c3ad2[_0x4e9433])&&(_0x49325d['_rateSeek']=_0xbe0a4e['seek'](_0x5c3ad2[_0x4e9433]),_0x49325d['_playStart']=_0xbe0a4e['_webAudio']?_0xbae73c['ctx']['currentTime']:_0x49325d['_playStart']);
_0x49325d['_rate']=_0x33edb5;
_0xbe0a4e['_webAudio']&&_0x49325d['_node']&&_0x49325d['_node']['bufferSource']?_0x49325d['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x33edb5,_0xbae73c['ctx']['currentTime']):_0x49325d['_node']&&(_0x49325d['_node']['playbackRate']=_0x33edb5);
var _0x486b3f=_0xbe0a4e['seek'](_0x5c3ad2[_0x4e9433]),_0x486b3f=0x3e8*((_0xbe0a4e['_sprite'][_0x49325d['_sprite']][0x0]+_0xbe0a4e['_sprite'][_0x49325d['_sprite']][0x1])/0x3e8-_0x486b3f)/Math['abs'](_0x49325d['_rate']);
if(_0xbe0a4e['_endTimers'][_0x5c3ad2[_0x4e9433]]||!_0x49325d['_paused'])_0xbe0a4e['_clearTimer'](_0x5c3ad2[_0x4e9433]),_0xbe0a4e['_endTimers'][_0x5c3ad2[_0x4e9433]]=setTimeout(_0xbe0a4e['_ended']['bind'](_0xbe0a4e,_0x49325d),_0x486b3f);
_0xbe0a4e['_emit']('rate',_0x49325d['_id']);

}
}else return(_0x49325d=_0xbe0a4e['_soundById'](_0x5c3ad2))?_0x49325d['_rate']:_0xbe0a4e['_rate'];
return _0xbe0a4e;

},'seek':function(){
var _0x495c39=this,_0x16b550=arguments,_0x190fa3,_0x443b89;
0x0===_0x16b550['length']?_0x443b89=_0x495c39['_sounds'][0x0]['_id']:0x1===_0x16b550['length']?0x0<=_0x495c39['_getSoundIds']()['indexOf'](_0x16b550[0x0])?_0x443b89=parseInt(_0x16b550[0x0],0xa):_0x495c39['_sounds']['length']&&(_0x443b89=_0x495c39['_sounds'][0x0]['_id'],_0x190fa3=parseFloat(_0x16b550[0x0])):0x2===_0x16b550['length']&&(_0x190fa3=parseFloat(_0x16b550[0x0]),_0x443b89=parseInt(_0x16b550[0x1],0xa));
if('undefined'===typeof _0x443b89)return _0x495c39;
if('loaded'!==_0x495c39['_state']||_0x495c39['_playLock'])return _0x495c39['_queue']['push']({
'event':'seek','action':function(){
_0x495c39['seek']['apply'](_0x495c39,_0x16b550);

}
}),_0x495c39;
var _0x39fc0f=_0x495c39['_soundById'](_0x443b89);
if(_0x39fc0f)if('number'===typeof _0x190fa3&&0x0<=_0x190fa3){
var _0x1bf6b2=_0x495c39['playing'](_0x443b89);
_0x1bf6b2&&_0x495c39['pause'](_0x443b89,!0x0);
_0x39fc0f['_seek']=_0x190fa3;
_0x39fc0f['_ended']=!0x1;
_0x495c39['_clearTimer'](_0x443b89);
!_0x495c39['_webAudio']&&_0x39fc0f['_node']&&!isNaN(_0x39fc0f['_node']['duration'])&&(_0x39fc0f['_node']['currentTime']=_0x190fa3);
var _0x5a907a=function(){
_0x495c39['_emit']('seek',_0x443b89);
_0x1bf6b2&&_0x495c39['play'](_0x443b89,!0x0);

};
if(_0x1bf6b2&&!_0x495c39['_webAudio']){
var _0x4ac156=function(){
_0x495c39['_playLock']?setTimeout(_0x4ac156,0x0):_0x5a907a();

};
setTimeout(_0x4ac156,0x0);

}else _0x5a907a();

}else return _0x495c39['_webAudio']?(_0x190fa3=_0x495c39['playing'](_0x443b89)?_0xbae73c['ctx']['currentTime']-_0x39fc0f['_playStart']:0x0,_0x39fc0f['_seek']+((_0x39fc0f['_rateSeek']?_0x39fc0f['_rateSeek']-_0x39fc0f['_seek']:0x0)+_0x190fa3*Math['abs'](_0x39fc0f['_rate']))):_0x39fc0f['_node']['currentTime'];
return _0x495c39;

},'playing':function(_0xba86fe){
if('number'===typeof _0xba86fe)return(_0xba86fe=this['_soundById'](_0xba86fe))?!_0xba86fe['_paused']:!0x1;
for(_0xba86fe=0x0;
_0xba86fe<this['_sounds']['length'];
_0xba86fe++)if(!this['_sounds'][_0xba86fe]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x1f6b88){
var _0x3b5d4d=this['_duration'];
(_0x1f6b88=this['_soundById'](_0x1f6b88))&&(_0x3b5d4d=this['_sprite'][_0x1f6b88['_sprite']][0x1]/0x3e8);
return _0x3b5d4d;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x3fd747=this['_sounds'],_0x1dfe5a=0x0;
_0x1dfe5a<_0x3fd747['length'];
_0x1dfe5a++)_0x3fd747[_0x1dfe5a]['_paused']||this['stop'](_0x3fd747[_0x1dfe5a]['_id']),this['_webAudio']||(this['_clearSound'](_0x3fd747[_0x1dfe5a]['_node']),_0x3fd747[_0x1dfe5a]['_node']['removeEventListener']('error',_0x3fd747[_0x1dfe5a]['_errorFn'],!0x1),_0x3fd747[_0x1dfe5a]['_node']['removeEventListener'](_0xbae73c['_canPlayEvent'],_0x3fd747[_0x1dfe5a]['_loadFn'],!0x1),_0xbae73c['_releaseHtml5Audio'](_0x3fd747[_0x1dfe5a]['_node'])),delete _0x3fd747[_0x1dfe5a]['_node'],this['_clearTimer'](_0x3fd747[_0x1dfe5a]['_id']);
_0x1dfe5a=_0xbae73c['_howls']['indexOf'](this);
0x0<=_0x1dfe5a&&_0xbae73c['_howls']['splice'](_0x1dfe5a,0x1);
_0x3fd747=!0x0;
for(_0x1dfe5a=0x0;
_0x1dfe5a<_0xbae73c['_howls']['length'];
_0x1dfe5a++)if(_0xbae73c['_howls'][_0x1dfe5a]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0xbae73c['_howls'][_0x1dfe5a]['_src'])){
_0x3fd747=!0x1;
break;

}_0x1afa1e&&_0x3fd747&&delete _0x1afa1e[this['_src']];
_0xbae73c['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x3b28f9,_0x12b875,_0x1d5efd,_0xba35a1){
_0x3b28f9=this['_on'+_0x3b28f9];
'function'===typeof _0x12b875&&_0x3b28f9['push'](_0xba35a1?{
'id':_0x1d5efd,'fn':_0x12b875,'once':_0xba35a1
}:{
'id':_0x1d5efd,'fn':_0x12b875
});
return this;

},'off':function(_0x1838c2,_0x7c02b9,_0xe9a336){
var _0x41205a=this['_on'+_0x1838c2],_0x2f0cf1=0x0;
'number'===typeof _0x7c02b9&&(_0xe9a336=_0x7c02b9,_0x7c02b9=null);
if(_0x7c02b9||_0xe9a336)for(_0x2f0cf1=0x0;
_0x2f0cf1<_0x41205a['length'];
_0x2f0cf1++){
if(_0x1838c2=_0xe9a336===_0x41205a[_0x2f0cf1]['id'],_0x7c02b9===_0x41205a[_0x2f0cf1]['fn']&&_0x1838c2||!_0x7c02b9&&_0x1838c2){
_0x41205a['splice'](_0x2f0cf1,0x1);
break;

}
}else if(_0x1838c2)this['_on'+_0x1838c2]=[];
else{
_0x7c02b9=Object['keys'](this);
for(_0x2f0cf1=0x0;
_0x2f0cf1<_0x7c02b9['length'];
_0x2f0cf1++)0x0===_0x7c02b9[_0x2f0cf1]['indexOf']('_on')&&Array['isArray'](this[_0x7c02b9[_0x2f0cf1]])&&(this[_0x7c02b9[_0x2f0cf1]]=[]);

}return this;

},'once':function(_0x51db2a,_0x163e75,_0x26157f){
this['on'](_0x51db2a,_0x163e75,_0x26157f,0x1);
return this;

},'_emit':function(_0x15751b,_0x219769,_0x1958d1){
for(var _0x214f91=this['_on'+_0x15751b],_0x17a4e9=_0x214f91['length']-0x1;
0x0<=_0x17a4e9;
_0x17a4e9--)if(!_0x214f91[_0x17a4e9]['id']||_0x214f91[_0x17a4e9]['id']===_0x219769||'load'===_0x15751b)setTimeout(function(_0x56abcc){
_0x56abcc['call'](this,_0x219769,_0x1958d1);

}['bind'](this,_0x214f91[_0x17a4e9]['fn']),0x0),_0x214f91[_0x17a4e9]['once']&&this['off'](_0x15751b,_0x214f91[_0x17a4e9]['fn'],_0x214f91[_0x17a4e9]['id']);
this['_loadQueue'](_0x15751b);
return this;

},'_loadQueue':function(_0x41dfcb){
if(0x0<this['_queue']['length']){
var _0x2c2b09=this['_queue'][0x0];
_0x2c2b09['event']===_0x41dfcb&&(this['_queue']['shift'](),this['_loadQueue']());
_0x41dfcb||_0x2c2b09['action']();

}return this;

},'_ended':function(_0x53a1c0){
var _0x268a7f=_0x53a1c0['_sprite'];
if(!this['_webAudio']&&_0x53a1c0['_node']&&!_0x53a1c0['_node']['paused']&&!_0x53a1c0['_node']['ended']&&_0x53a1c0['_node']['currentTime']<_0x53a1c0['_stop'])return setTimeout(this['_ended']['bind'](this,_0x53a1c0),0x64),this;
_0x268a7f=!(!_0x53a1c0['_loop']&&!this['_sprite'][_0x268a7f][0x2]);
this['_emit']('end',_0x53a1c0['_id']);
!this['_webAudio']&&_0x268a7f&&this['stop'](_0x53a1c0['_id'],!0x0)['play'](_0x53a1c0['_id']);
if(this['_webAudio']&&_0x268a7f){
this['_emit']('play',_0x53a1c0['_id']);
_0x53a1c0['_seek']=_0x53a1c0['_start']||0x0;
_0x53a1c0['_rateSeek']=0x0;
_0x53a1c0['_playStart']=_0xbae73c['ctx']['currentTime'];
var _0x4476d1=0x3e8*(_0x53a1c0['_stop']-_0x53a1c0['_start'])/Math['abs'](_0x53a1c0['_rate']);
this['_endTimers'][_0x53a1c0['_id']]=setTimeout(this['_ended']['bind'](this,_0x53a1c0),_0x4476d1);

}this['_webAudio']&&!_0x268a7f&&(_0x53a1c0['_paused']=!0x0,_0x53a1c0['_ended']=!0x0,_0x53a1c0['_seek']=_0x53a1c0['_start']||0x0,_0x53a1c0['_rateSeek']=0x0,this['_clearTimer'](_0x53a1c0['_id']),this['_cleanBuffer'](_0x53a1c0['_node']),_0xbae73c['_autoSuspend']());
!this['_webAudio']&&!_0x268a7f&&this['stop'](_0x53a1c0['_id'],!0x0);
return this;

},'_clearTimer':function(_0x2eb6b3){
if(this['_endTimers'][_0x2eb6b3]){
if('function'!==typeof this['_endTimers'][_0x2eb6b3])clearTimeout(this['_endTimers'][_0x2eb6b3]);
else{
var _0x2e7f17=this['_soundById'](_0x2eb6b3);
_0x2e7f17&&_0x2e7f17['_node']&&_0x2e7f17['_node']['removeEventListener']('ended',this['_endTimers'][_0x2eb6b3],!0x1);

}delete this['_endTimers'][_0x2eb6b3];

}return this;

},'_soundById':function(_0x249644){
for(var _0x5327fb=0x0;
_0x5327fb<this['_sounds']['length'];
_0x5327fb++)if(_0x249644===this['_sounds'][_0x5327fb]['_id'])return this['_sounds'][_0x5327fb];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x3dca32=0x0;
_0x3dca32<this['_sounds']['length'];
_0x3dca32++)if(this['_sounds'][_0x3dca32]['_ended'])return this['_sounds'][_0x3dca32]['reset']();
return new _0x515aed(this);

},'_drain':function(){
var _0x4dd3a5=this['_pool'],_0x223d64=0x0,_0x1f4374=0x0;
if(!(this['_sounds']['length']<_0x4dd3a5)){
for(_0x1f4374=0x0;
_0x1f4374<this['_sounds']['length'];
_0x1f4374++)this['_sounds'][_0x1f4374]['_ended']&&_0x223d64++;
for(_0x1f4374=this['_sounds']['length']-0x1;
0x0<=_0x1f4374&&!(_0x223d64<=_0x4dd3a5);
_0x1f4374--)this['_sounds'][_0x1f4374]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x1f4374]['_node']&&this['_sounds'][_0x1f4374]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x1f4374,0x1),_0x223d64--);

}
},'_getSoundIds':function(_0x30a915){
if('undefined'===typeof _0x30a915){
_0x30a915=[];
for(var _0x130f13=0x0;
_0x130f13<this['_sounds']['length'];
_0x130f13++)_0x30a915['push'](this['_sounds'][_0x130f13]['_id']);
return _0x30a915;

}return[_0x30a915];

},'_refreshBuffer':function(_0x705ec7){
_0x705ec7['_node']['bufferSource']=_0xbae73c['ctx']['createBufferSource']();
_0x705ec7['_node']['bufferSource']['buffer']=_0x1afa1e[this['_src']];
_0x705ec7['_panner']?_0x705ec7['_node']['bufferSource']['connect'](_0x705ec7['_panner']):_0x705ec7['_node']['bufferSource']['connect'](_0x705ec7['_node']);
if(_0x705ec7['_node']['bufferSource']['loop']=_0x705ec7['_loop'])_0x705ec7['_node']['bufferSource']['loopStart']=_0x705ec7['_start']||0x0,_0x705ec7['_node']['bufferSource']['loopEnd']=_0x705ec7['_stop']||0x0;
_0x705ec7['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x705ec7['_rate'],_0xbae73c['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x4c7f97){
var _0x1c3983=_0xbae73c['_navigator']&&0x0<=_0xbae73c['_navigator']['vendor']['indexOf']('Apple');
if(_0xbae73c['_scratchBuffer']&&_0x4c7f97['bufferSource']&&(_0x4c7f97['bufferSource']['onended']=null,_0x4c7f97['bufferSource']['disconnect'](0x0),_0x1c3983))try{
_0x4c7f97['bufferSource']['buffer']=_0xbae73c['_scratchBuffer'];

}catch(_0x2623a6){

}_0x4c7f97['bufferSource']=null;
return this;

},'_clearSound':function(_0xc2105d){
/MSIE |Trident\//['test'](_0xbae73c['_navigator']&&_0xbae73c['_navigator']['userAgent'])||(_0xc2105d['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x515aed=function(_0x41986c){
this['_parent']=_0x41986c;
this['init']();

};
_0x515aed['prototype']={
'init':function(){
var _0x45004b=this['_parent'];
this['_muted']=_0x45004b['_muted'];
this['_loop']=_0x45004b['_loop'];
this['_volume']=_0x45004b['_volume'];
this['_rate']=_0x45004b['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0xbae73c['_counter'];
_0x45004b['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x2a473a=this['_parent'],_0x5b1e7d=_0xbae73c['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x2a473a['_webAudio']?(this['_node']='undefined'===typeof _0xbae73c['ctx']['createGain']?_0xbae73c['ctx']['createGainNode']():_0xbae73c['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x5b1e7d,_0xbae73c['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0xbae73c['masterGain'])):_0xbae73c['noAudio']||(this['_node']=_0xbae73c['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0xbae73c['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x2a473a['_src'],this['_node']['preload']=!0x0===_0x2a473a['_preload']?'auto':_0x2a473a['_preload'],this['_node']['volume']=_0x5b1e7d*_0xbae73c['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0xdc4d1c=this['_parent'];
this['_muted']=_0xdc4d1c['_muted'];
this['_loop']=_0xdc4d1c['_loop'];
this['_volume']=_0xdc4d1c['_volume'];
this['_rate']=_0xdc4d1c['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0xbae73c['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x1ca958=this['_parent'];
_0x1ca958['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x1ca958['_sprite'])['length']&&(_0x1ca958['_sprite']={
'__default':[0x0,0x3e8*_0x1ca958['_duration']]
});
'loaded'!==_0x1ca958['_state']&&(_0x1ca958['_state']='loaded',_0x1ca958['_emit']('load'),_0x1ca958['_loadQueue']());
this['_node']['removeEventListener'](_0xbae73c['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x1afa1e={

},_0x4a77c1=function(_0x55bd13,_0xe36cd9){
var _0x7ea10a=function(){
_0xe36cd9['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x55197a=function(_0x1b342b){
_0x1b342b&&0x0<_0xe36cd9['_sounds']['length']?(_0x1afa1e[_0xe36cd9['_src']]=_0x1b342b,_0x4dafee(_0xe36cd9,_0x1b342b)):_0x7ea10a();

};
'undefined'!==typeof Promise&&0x1===_0xbae73c['ctx']['decodeAudioData']['length']?_0xbae73c['ctx']['decodeAudioData'](_0x55bd13)['then'](_0x55197a)['catch'](_0x7ea10a):_0xbae73c['ctx']['decodeAudioData'](_0x55bd13,_0x55197a,_0x7ea10a);

},_0x4dafee=function(_0x5705aa,_0x3bfbc6){
_0x3bfbc6&&!_0x5705aa['_duration']&&(_0x5705aa['_duration']=_0x3bfbc6['duration']);
0x0===Object['keys'](_0x5705aa['_sprite'])['length']&&(_0x5705aa['_sprite']={
'__default':[0x0,0x3e8*_0x5705aa['_duration']]
});
'loaded'!==_0x5705aa['_state']&&(_0x5705aa['_state']='loaded',_0x5705aa['_emit']('load'),_0x5705aa['_loadQueue']());

},_0x22f58d=function(){
if(_0xbae73c['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0xbae73c['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0xbae73c['ctx']=new webkitAudioContext():_0xbae73c['usingWebAudio']=!0x1;

}catch(_0x1f0b0d){
_0xbae73c['usingWebAudio']=!0x1;

}_0xbae73c['ctx']||(_0xbae73c['usingWebAudio']=!0x1);
var _0xae2185=/iP(hone|od|ad)/['test'](_0xbae73c['_navigator']&&_0xbae73c['_navigator']['platform']),_0x477144=_0xbae73c['_navigator']&&_0xbae73c['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x477144=_0x477144?parseInt(_0x477144[0x1],0xa):null;
_0xae2185&&_0x477144&&0x9>_0x477144&&(_0xae2185=/safari/['test'](_0xbae73c['_navigator']&&_0xbae73c['_navigator']['userAgent']['toLowerCase']()),_0xbae73c['_navigator']&&!_0xae2185&&(_0xbae73c['usingWebAudio']=!0x1));
_0xbae73c['usingWebAudio']&&(_0xbae73c['masterGain']='undefined'===typeof _0xbae73c['ctx']['createGain']?_0xbae73c['ctx']['createGainNode']():_0xbae73c['ctx']['createGain'](),_0xbae73c['masterGain']['gain']['setValueAtTime'](_0xbae73c['_muted']?0x0:_0xbae73c['_volume'],_0xbae73c['ctx']['currentTime']),_0xbae73c['masterGain']['connect'](_0xbae73c['ctx']['destination']));
_0xbae73c['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0xbae73c,'Howl':_0x14708d
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0xbae73c,exports['Howl']=_0x14708d);
'undefined'!==typeof global?(global['HowlerGlobal']=_0xf1b62e,global['Howler']=_0xbae73c,global['Howl']=_0x14708d,global['Sound']=_0x515aed):'undefined'!==typeof window&&(window['HowlerGlobal']=_0xf1b62e,window['Howler']=_0xbae73c,window['Howl']=_0x14708d,window['Sound']=_0x515aed);

}());
(function(){
var _0x4d7242=function(){
var _0x2468fb=!![];
return function(_0x5947a1,_0x54c050){
var _0x232bac=_0x2468fb?function(){
if(_0x54c050){
var _0xc2aa5a=_0x54c050['apply'](_0x5947a1,arguments);
_0x54c050=null;
return _0xc2aa5a;

}
}:function(){

};
_0x2468fb=![];
return _0x232bac;

};

}();
var _0x3bc4a8=_0x4d7242(this,function(){
var _0x291bd8=function(){

};
var _0x42b108=function(){
var _0x3cc629;
try{
_0x3cc629=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x17b6a3){
_0x3cc629=window;

}return _0x3cc629;

};
var _0x1e2559=_0x42b108();
if(!_0x1e2559['console']){
_0x1e2559['console']=function(_0x409192){
var _0x5d6b02={

};
_0x5d6b02['log']=_0x409192;
_0x5d6b02['warn']=_0x409192;
_0x5d6b02['debug']=_0x409192;
_0x5d6b02['info']=_0x409192;
_0x5d6b02['error']=_0x409192;
_0x5d6b02['exception']=_0x409192;
_0x5d6b02['table']=_0x409192;
_0x5d6b02['trace']=_0x409192;
return _0x5d6b02;

}(_0x291bd8);

}else{
_0x1e2559['console']['log']=_0x291bd8;
_0x1e2559['console']['warn']=_0x291bd8;
_0x1e2559['console']['debug']=_0x291bd8;
_0x1e2559['console']['info']=_0x291bd8;
_0x1e2559['console']['error']=_0x291bd8;
_0x1e2559['console']['exception']=_0x291bd8;
_0x1e2559['console']['table']=_0x291bd8;
_0x1e2559['console']['trace']=_0x291bd8;

}
});
_0x3bc4a8();
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x3d9a2){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x2bbdbd=this['_howls']['length']-0x1;
0x0<=_0x2bbdbd;
_0x2bbdbd--)this['_howls'][_0x2bbdbd]['stereo'](_0x3d9a2);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x30a6f7,_0x346917,_0x56fff1){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x346917='number'!==typeof _0x346917?this['_pos'][0x1]:_0x346917;
_0x56fff1='number'!==typeof _0x56fff1?this['_pos'][0x2]:_0x56fff1;
if('number'===typeof _0x30a6f7)this['_pos']=[_0x30a6f7,_0x346917,_0x56fff1],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x1b595c,_0x32614d,_0xe56747,_0x1b9c65,_0x349374,_0x7861b4){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x43ca8c=this['_orientation'];
_0x32614d='number'!==typeof _0x32614d?_0x43ca8c[0x1]:_0x32614d;
_0xe56747='number'!==typeof _0xe56747?_0x43ca8c[0x2]:_0xe56747;
_0x1b9c65='number'!==typeof _0x1b9c65?_0x43ca8c[0x3]:_0x1b9c65;
_0x349374='number'!==typeof _0x349374?_0x43ca8c[0x4]:_0x349374;
_0x7861b4='number'!==typeof _0x7861b4?_0x43ca8c[0x5]:_0x7861b4;
if('number'===typeof _0x1b595c)this['_orientation']=[_0x1b595c,_0x32614d,_0xe56747,_0x1b9c65,_0x349374,_0x7861b4],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x1b595c,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x32614d,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0xe56747,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x1b9c65,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x349374,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x7861b4,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x1b595c,_0x32614d,_0xe56747,_0x1b9c65,_0x349374,_0x7861b4);
else return _0x43ca8c;
return this;

};
var _0xee6603=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x1ff789){
this['_orientation']=_0x1ff789['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x1ff789['stereo']||null;
this['_pos']=_0x1ff789['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x1ff789['coneInnerAngle']?_0x1ff789['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x1ff789['coneOuterAngle']?_0x1ff789['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x1ff789['coneOuterGain']?_0x1ff789['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x1ff789['distanceModel']?_0x1ff789['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x1ff789['maxDistance']?_0x1ff789['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x1ff789['panningModel']?_0x1ff789['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x1ff789['refDistance']?_0x1ff789['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x1ff789['rolloffFactor']?_0x1ff789['rolloffFactor']:0x1
};
this['_onstereo']=_0x1ff789['onstereo']?[{
'fn':_0x1ff789['onstereo']
}]:[];
this['_onpos']=_0x1ff789['onpos']?[{
'fn':_0x1ff789['onpos']
}]:[];
this['_onorientation']=_0x1ff789['onorientation']?[{
'fn':_0x1ff789['onorientation']
}]:[];
return _0xee6603['call'](this,_0x1ff789);

};
Howl['prototype']['stereo']=function(_0x3b5dd7,_0x33711d){
var _0x5a1544=this;
if(!_0x5a1544['_webAudio'])return _0x5a1544;
if('loaded'!==_0x5a1544['_state'])return _0x5a1544['_queue']['push']({
'event':'stereo','action':function(){
_0x5a1544['stereo'](_0x3b5dd7,_0x33711d);

}
}),_0x5a1544;
var _0x31aef3='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x33711d)if('number'===typeof _0x3b5dd7)_0x5a1544['_stereo']=_0x3b5dd7,_0x5a1544['_pos']=[_0x3b5dd7,0x0,0x0];
else return _0x5a1544['_stereo'];
for(var _0x589573=_0x5a1544['_getSoundIds'](_0x33711d),_0x4ac561=0x0;
_0x4ac561<_0x589573['length'];
_0x4ac561++){
var _0x3a66fd=_0x5a1544['_soundById'](_0x589573[_0x4ac561]);
if(_0x3a66fd)if('number'===typeof _0x3b5dd7)_0x3a66fd['_stereo']=_0x3b5dd7,_0x3a66fd['_pos']=[_0x3b5dd7,0x0,0x0],_0x3a66fd['_node']&&(_0x3a66fd['_pannerAttr']['panningModel']='equalpower',(!_0x3a66fd['_panner']||!_0x3a66fd['_panner']['pan'])&&_0x2a3094(_0x3a66fd,_0x31aef3),'spatial'===_0x31aef3?'undefined'!==typeof _0x3a66fd['_panner']['positionX']?(_0x3a66fd['_panner']['positionX']['setValueAtTime'](_0x3b5dd7,Howler['ctx']['currentTime']),_0x3a66fd['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x3a66fd['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x3a66fd['_panner']['setPosition'](_0x3b5dd7,0x0,0x0):_0x3a66fd['_panner']['pan']['setValueAtTime'](_0x3b5dd7,Howler['ctx']['currentTime'])),_0x5a1544['_emit']('stereo',_0x3a66fd['_id']);
else return _0x3a66fd['_stereo'];

}return _0x5a1544;

};
Howl['prototype']['pos']=function(_0x2b352f,_0x37de3c,_0x43f104,_0x1cca1f){
var _0x993944=this;
if(!_0x993944['_webAudio'])return _0x993944;
if('loaded'!==_0x993944['_state'])return _0x993944['_queue']['push']({
'event':'pos','action':function(){
_0x993944['pos'](_0x2b352f,_0x37de3c,_0x43f104,_0x1cca1f);

}
}),_0x993944;
_0x37de3c='number'!==typeof _0x37de3c?0x0:_0x37de3c;
_0x43f104='number'!==typeof _0x43f104?-0.5:_0x43f104;
if('undefined'===typeof _0x1cca1f)if('number'===typeof _0x2b352f)_0x993944['_pos']=[_0x2b352f,_0x37de3c,_0x43f104];
else return _0x993944['_pos'];
for(var _0x30917c=_0x993944['_getSoundIds'](_0x1cca1f),_0x422763=0x0;
_0x422763<_0x30917c['length'];
_0x422763++){
var _0x50862d=_0x993944['_soundById'](_0x30917c[_0x422763]);
if(_0x50862d)if('number'===typeof _0x2b352f)_0x50862d['_pos']=[_0x2b352f,_0x37de3c,_0x43f104],_0x50862d['_node']&&((!_0x50862d['_panner']||_0x50862d['_panner']['pan'])&&_0x2a3094(_0x50862d,'spatial'),'undefined'!==typeof _0x50862d['_panner']['positionX']?(_0x50862d['_panner']['positionX']['setValueAtTime'](_0x2b352f,Howler['ctx']['currentTime']),_0x50862d['_panner']['positionY']['setValueAtTime'](_0x37de3c,Howler['ctx']['currentTime']),_0x50862d['_panner']['positionZ']['setValueAtTime'](_0x43f104,Howler['ctx']['currentTime'])):_0x50862d['_panner']['setPosition'](_0x2b352f,_0x37de3c,_0x43f104)),_0x993944['_emit']('pos',_0x50862d['_id']);
else return _0x50862d['_pos'];

}return _0x993944;

};
Howl['prototype']['orientation']=function(_0x16b5f5,_0x20cf32,_0x44cfc5,_0x486c76){
var _0x3bf019=this;
if(!_0x3bf019['_webAudio'])return _0x3bf019;
if('loaded'!==_0x3bf019['_state'])return _0x3bf019['_queue']['push']({
'event':'orientation','action':function(){
_0x3bf019['orientation'](_0x16b5f5,_0x20cf32,_0x44cfc5,_0x486c76);

}
}),_0x3bf019;
_0x20cf32='number'!==typeof _0x20cf32?_0x3bf019['_orientation'][0x1]:_0x20cf32;
_0x44cfc5='number'!==typeof _0x44cfc5?_0x3bf019['_orientation'][0x2]:_0x44cfc5;
if('undefined'===typeof _0x486c76)if('number'===typeof _0x16b5f5)_0x3bf019['_orientation']=[_0x16b5f5,_0x20cf32,_0x44cfc5];
else return _0x3bf019['_orientation'];
for(var _0xcfabcd=_0x3bf019['_getSoundIds'](_0x486c76),_0x2dee41=0x0;
_0x2dee41<_0xcfabcd['length'];
_0x2dee41++){
var _0x4c8a93=_0x3bf019['_soundById'](_0xcfabcd[_0x2dee41]);
if(_0x4c8a93)if('number'===typeof _0x16b5f5)_0x4c8a93['_orientation']=[_0x16b5f5,_0x20cf32,_0x44cfc5],_0x4c8a93['_node']&&(_0x4c8a93['_panner']||(_0x4c8a93['_pos']||(_0x4c8a93['_pos']=_0x3bf019['_pos']||[0x0,0x0,-0.5]),_0x2a3094(_0x4c8a93,'spatial')),'undefined'!==typeof _0x4c8a93['_panner']['orientationX']?(_0x4c8a93['_panner']['orientationX']['setValueAtTime'](_0x16b5f5,Howler['ctx']['currentTime']),_0x4c8a93['_panner']['orientationY']['setValueAtTime'](_0x20cf32,Howler['ctx']['currentTime']),_0x4c8a93['_panner']['orientationZ']['setValueAtTime'](_0x44cfc5,Howler['ctx']['currentTime'])):_0x4c8a93['_panner']['setOrientation'](_0x16b5f5,_0x20cf32,_0x44cfc5)),_0x3bf019['_emit']('orientation',_0x4c8a93['_id']);
else return _0x4c8a93['_orientation'];

}return _0x3bf019;

};
Howl['prototype']['pannerAttr']=function(){
var _0x591e56=arguments,_0x326839,_0x881b0b;
if(!this['_webAudio'])return this;
if(0x0===_0x591e56['length'])return this['_pannerAttr'];
if(0x1===_0x591e56['length'])if('object'===typeof _0x591e56[0x0])_0x326839=_0x591e56[0x0],'undefined'===typeof _0x881b0b&&(_0x326839['pannerAttr']||(_0x326839['pannerAttr']={
'coneInnerAngle':_0x326839['coneInnerAngle'],'coneOuterAngle':_0x326839['coneOuterAngle'],'coneOuterGain':_0x326839['coneOuterGain'],'distanceModel':_0x326839['distanceModel'],'maxDistance':_0x326839['maxDistance'],'refDistance':_0x326839['refDistance'],'rolloffFactor':_0x326839['rolloffFactor'],'panningModel':_0x326839['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x326839['pannerAttr']['coneInnerAngle']?_0x326839['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x326839['pannerAttr']['coneOuterAngle']?_0x326839['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x326839['pannerAttr']['coneOuterGain']?_0x326839['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x326839['pannerAttr']['distanceModel']?_0x326839['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x326839['pannerAttr']['maxDistance']?_0x326839['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x326839['pannerAttr']['refDistance']?_0x326839['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x326839['pannerAttr']['rolloffFactor']?_0x326839['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x326839['pannerAttr']['panningModel']?_0x326839['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x591e56=this['_soundById'](parseInt(_0x591e56[0x0],0xa)))?_0x591e56['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x591e56['length']&&(_0x326839=_0x591e56[0x0],_0x881b0b=parseInt(_0x591e56[0x1],0xa));
_0x881b0b=this['_getSoundIds'](_0x881b0b);
for(var _0x5494b7=0x0;
_0x5494b7<_0x881b0b['length'];
_0x5494b7++)if(_0x591e56=this['_soundById'](_0x881b0b[_0x5494b7])){
var _0x282998=_0x591e56['_pannerAttr'],_0x282998={
'coneInnerAngle':'undefined'!==typeof _0x326839['coneInnerAngle']?_0x326839['coneInnerAngle']:_0x282998['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x326839['coneOuterAngle']?_0x326839['coneOuterAngle']:_0x282998['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x326839['coneOuterGain']?_0x326839['coneOuterGain']:_0x282998['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x326839['distanceModel']?_0x326839['distanceModel']:_0x282998['distanceModel'],'maxDistance':'undefined'!==typeof _0x326839['maxDistance']?_0x326839['maxDistance']:_0x282998['maxDistance'],'refDistance':'undefined'!==typeof _0x326839['refDistance']?_0x326839['refDistance']:_0x282998['refDistance'],'rolloffFactor':'undefined'!==typeof _0x326839['rolloffFactor']?_0x326839['rolloffFactor']:_0x282998['rolloffFactor'],'panningModel':'undefined'!==typeof _0x326839['panningModel']?_0x326839['panningModel']:_0x282998['panningModel']
},_0x20e4b2=_0x591e56['_panner'];
_0x20e4b2?(_0x20e4b2['coneInnerAngle']=_0x282998['coneInnerAngle'],_0x20e4b2['coneOuterAngle']=_0x282998['coneOuterAngle'],_0x20e4b2['coneOuterGain']=_0x282998['coneOuterGain'],_0x20e4b2['distanceModel']=_0x282998['distanceModel'],_0x20e4b2['maxDistance']=_0x282998['maxDistance'],_0x20e4b2['refDistance']=_0x282998['refDistance'],_0x20e4b2['rolloffFactor']=_0x282998['rolloffFactor'],_0x20e4b2['panningModel']=_0x282998['panningModel']):(_0x591e56['_pos']||(_0x591e56['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x2a3094(_0x591e56,'spatial'));

}return this;

};
var _0x410d23=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x8264dd=this['_parent'];
this['_orientation']=_0x8264dd['_orientation'];
this['_stereo']=_0x8264dd['_stereo'];
this['_pos']=_0x8264dd['_pos'];
this['_pannerAttr']=_0x8264dd['_pannerAttr'];
_0x410d23['call'](this);
this['_stereo']?_0x8264dd['stereo'](this['_stereo']):this['_pos']&&_0x8264dd['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x131e80=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x3cc10a=this['_parent'];
this['_orientation']=_0x3cc10a['_orientation'];
this['_stereo']=_0x3cc10a['_stereo'];
this['_pos']=_0x3cc10a['_pos'];
this['_pannerAttr']=_0x3cc10a['_pannerAttr'];
this['_stereo']?_0x3cc10a['stereo'](this['_stereo']):this['_pos']?_0x3cc10a['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x3cc10a['_refreshBuffer'](this));
return _0x131e80['call'](this);

};
var _0x2a3094=function(_0x1579ac,_0x422418){
'spatial'===(_0x422418||'spatial')?(_0x1579ac['_panner']=Howler['ctx']['createPanner'](),_0x1579ac['_panner']['coneInnerAngle']=_0x1579ac['_pannerAttr']['coneInnerAngle'],_0x1579ac['_panner']['coneOuterAngle']=_0x1579ac['_pannerAttr']['coneOuterAngle'],_0x1579ac['_panner']['coneOuterGain']=_0x1579ac['_pannerAttr']['coneOuterGain'],_0x1579ac['_panner']['distanceModel']=_0x1579ac['_pannerAttr']['distanceModel'],_0x1579ac['_panner']['maxDistance']=_0x1579ac['_pannerAttr']['maxDistance'],_0x1579ac['_panner']['refDistance']=_0x1579ac['_pannerAttr']['refDistance'],_0x1579ac['_panner']['rolloffFactor']=_0x1579ac['_pannerAttr']['rolloffFactor'],_0x1579ac['_panner']['panningModel']=_0x1579ac['_pannerAttr']['panningModel'],'undefined'!==typeof _0x1579ac['_panner']['positionX']?(_0x1579ac['_panner']['positionX']['setValueAtTime'](_0x1579ac['_pos'][0x0],Howler['ctx']['currentTime']),_0x1579ac['_panner']['positionY']['setValueAtTime'](_0x1579ac['_pos'][0x1],Howler['ctx']['currentTime']),_0x1579ac['_panner']['positionZ']['setValueAtTime'](_0x1579ac['_pos'][0x2],Howler['ctx']['currentTime'])):_0x1579ac['_panner']['setPosition'](_0x1579ac['_pos'][0x0],_0x1579ac['_pos'][0x1],_0x1579ac['_pos'][0x2]),'undefined'!==typeof _0x1579ac['_panner']['orientationX']?(_0x1579ac['_panner']['orientationX']['setValueAtTime'](_0x1579ac['_orientation'][0x0],Howler['ctx']['currentTime']),_0x1579ac['_panner']['orientationY']['setValueAtTime'](_0x1579ac['_orientation'][0x1],Howler['ctx']['currentTime']),_0x1579ac['_panner']['orientationZ']['setValueAtTime'](_0x1579ac['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x1579ac['_panner']['setOrientation'](_0x1579ac['_orientation'][0x0],_0x1579ac['_orientation'][0x1],_0x1579ac['_orientation'][0x2])):(_0x1579ac['_panner']=Howler['ctx']['createStereoPanner'](),_0x1579ac['_panner']['pan']['setValueAtTime'](_0x1579ac['_stereo'],Howler['ctx']['currentTime']));
_0x1579ac['_panner']['connect'](_0x1579ac['_node']);
_0x1579ac['_paused']||_0x1579ac['_parent']['pause'](_0x1579ac['_id'],!0x0)['play'](_0x1579ac['_id'],!0x0);

};

}());
!function(_0xf02095,_0x361eb6){
'object'==typeof exports&&'undefined'!=typeof module?_0x361eb6():'function'==typeof define&&define['amd']?define(_0x361eb6):_0x361eb6();

}(0x0,function(){
function _0x491e68(_0xb26e9f){
var _0x9b15e7=this['constructor'];
return this['then'](function(_0x47d2b5){
return _0x9b15e7['resolve'](_0xb26e9f())['then'](function(){
return _0x47d2b5;

});

},function(_0xb871af){
return _0x9b15e7['resolve'](_0xb26e9f())['then'](function(){
return _0x9b15e7['reject'](_0xb871af);

});

});

}function _0x26631f(){

}function _0x139fe7(_0x93f8f){
if(!(this instanceof _0x139fe7))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x93f8f)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x743337(_0x93f8f,this);

}function _0x308119(_0x4c6538,_0x200785){
for(;
0x3===_0x4c6538['_state'];
)_0x4c6538=_0x4c6538['_value'];
0x0!==_0x4c6538['_state']?(_0x4c6538['_handled']=!0x0,_0x139fe7['_immediateFn'](function(){
var _0x31edcf=0x1===_0x4c6538['_state']?_0x200785['onFulfilled']:_0x200785['onRejected'];
if(null!==_0x31edcf){
var _0x3ac0bb;
try{
_0x3ac0bb=_0x31edcf(_0x4c6538['_value']);

}catch(_0x34f5e8){
return void _0x581e85(_0x200785['promise'],_0x34f5e8);

}_0x39d089(_0x200785['promise'],_0x3ac0bb);

}else(0x1===_0x4c6538['_state']?_0x39d089:_0x581e85)(_0x200785['promise'],_0x4c6538['_value']);

})):_0x4c6538['_deferreds']['push'](_0x200785);

}function _0x39d089(_0x26d6dd,_0xf450fc){
try{
if(_0xf450fc===_0x26d6dd)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0xf450fc&&('object'==typeof _0xf450fc||'function'==typeof _0xf450fc)){
var _0x4942e7=_0xf450fc['then'];
if(_0xf450fc instanceof _0x139fe7)return _0x26d6dd['_state']=0x3,_0x26d6dd['_value']=_0xf450fc,void _0x51348f(_0x26d6dd);
if('function'==typeof _0x4942e7)return void _0x743337(function(){
_0x4942e7['apply'](_0xf450fc,arguments);

},_0x26d6dd);

}_0x26d6dd['_state']=0x1;
_0x26d6dd['_value']=_0xf450fc;
_0x51348f(_0x26d6dd);

}catch(_0x3c74e0){
_0x581e85(_0x26d6dd,_0x3c74e0);

}
}function _0x581e85(_0x23963d,_0x293cb6){
_0x23963d['_state']=0x2;
_0x23963d['_value']=_0x293cb6;
_0x51348f(_0x23963d);

}function _0x51348f(_0x2a2f30){
0x2===_0x2a2f30['_state']&&0x0===_0x2a2f30['_deferreds']['length']&&_0x139fe7['_immediateFn'](function(){
_0x2a2f30['_handled']||_0x139fe7['_unhandledRejectionFn'](_0x2a2f30['_value']);

});
for(var _0x45dbe3=0x0,_0xf1bba5=_0x2a2f30['_deferreds']['length'];
_0xf1bba5>_0x45dbe3;
_0x45dbe3++)_0x308119(_0x2a2f30,_0x2a2f30['_deferreds'][_0x45dbe3]);
_0x2a2f30['_deferreds']=null;

}function _0x743337(_0x432ef9,_0x3eb908){
var _0x1a7f6e=!0x1;
try{
_0x432ef9(function(_0x36f163){
_0x1a7f6e||(_0x1a7f6e=!0x0,_0x39d089(_0x3eb908,_0x36f163));

},function(_0x1266ca){
_0x1a7f6e||(_0x1a7f6e=!0x0,_0x581e85(_0x3eb908,_0x1266ca));

});

}catch(_0x2a5128){
_0x1a7f6e||(_0x1a7f6e=!0x0,_0x581e85(_0x3eb908,_0x2a5128));

}
}var _0x5278c8=setTimeout;
_0x139fe7['prototype']['catch']=function(_0x41070b){
return this['then'](null,_0x41070b);

};
_0x139fe7['prototype']['then']=function(_0x41f61b,_0x405566){
var _0x3158d4=new this['constructor'](_0x26631f);
return _0x308119(this,new function(_0x426ff6,_0x4e870b,_0x1a4eee){
this['onFulfilled']='function'==typeof _0x426ff6?_0x426ff6:null;
this['onRejected']='function'==typeof _0x4e870b?_0x4e870b:null;
this['promise']=_0x1a4eee;

}(_0x41f61b,_0x405566,_0x3158d4)),_0x3158d4;

};
_0x139fe7['prototype']['finally']=_0x491e68;
_0x139fe7['all']=function(_0x435428){
return new _0x139fe7(function(_0x5883e7,_0x4b39ae){
function _0x2e2cd3(_0x21e16e,_0x3feb45){
try{
if(_0x3feb45&&('object'==typeof _0x3feb45||'function'==typeof _0x3feb45)){
var _0xe0cae1=_0x3feb45['then'];
if('function'==typeof _0xe0cae1)return void _0xe0cae1['call'](_0x3feb45,function(_0x4f7092){
_0x2e2cd3(_0x21e16e,_0x4f7092);

},_0x4b39ae);

}_0x89d80c[_0x21e16e]=_0x3feb45;
0x0==--_0x10f0a8&&_0x5883e7(_0x89d80c);

}catch(_0x2af0f8){
_0x4b39ae(_0x2af0f8);

}
}if(!_0x435428||'undefined'==typeof _0x435428['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x89d80c=Array['prototype']['slice']['call'](_0x435428);
if(0x0===_0x89d80c['length'])return _0x5883e7([]);
for(var _0x10f0a8=_0x89d80c['length'],_0xfcd718=0x0;
_0x89d80c['length']>_0xfcd718;
_0xfcd718++)_0x2e2cd3(_0xfcd718,_0x89d80c[_0xfcd718]);

});

};
_0x139fe7['resolve']=function(_0x4408c8){
return _0x4408c8&&'object'==typeof _0x4408c8&&_0x4408c8['constructor']===_0x139fe7?_0x4408c8:new _0x139fe7(function(_0x4f82fe){
_0x4f82fe(_0x4408c8);

});

};
_0x139fe7['reject']=function(_0xdf45ff){
return new _0x139fe7(function(_0x2759d0,_0x1193be){
_0x1193be(_0xdf45ff);

});

};
_0x139fe7['race']=function(_0x36aad7){
return new _0x139fe7(function(_0x5bdb97,_0x363feb){
for(var _0x912087=0x0,_0x53580d=_0x36aad7['length'];
_0x53580d>_0x912087;
_0x912087++)_0x36aad7[_0x912087]['then'](_0x5bdb97,_0x363feb);

});

};
_0x139fe7['_immediateFn']='function'==typeof setImmediate&&function(_0x490984){
setImmediate(_0x490984);

}||function(_0x3bd88a){
_0x5278c8(_0x3bd88a,0x0);

};
_0x139fe7['_unhandledRejectionFn']=function(_0x444c28){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x444c28);

};
var _0x2b6ad8=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x2b6ad8?_0x2b6ad8['Promise']['prototype']['finally']||(_0x2b6ad8['Promise']['prototype']['finally']=_0x491e68):_0x2b6ad8['Promise']=_0x139fe7;

});
(function(){
var _0x3a9bb0=function(){
var _0x1619b9=!![];
return function(_0x499247,_0x5eeadc){
var _0x28a939=_0x1619b9?function(){
if(_0x5eeadc){
var _0x295dae=_0x5eeadc['apply'](_0x499247,arguments);
_0x5eeadc=null;
return _0x295dae;

}
}:function(){

};
_0x1619b9=![];
return _0x28a939;

};

}();
var _0x4e3740=_0x3a9bb0(this,function(){
var _0x67ac40=function(){
var _0x5aeedd;
try{
_0x5aeedd=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x5a4faf){
_0x5aeedd=window;

}return _0x5aeedd;

};
var _0xb7421b=_0x67ac40();
var _0x17cc9e=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x163e0c=0x0;
_0x163e0c<0x3e8;
_0x163e0c--){
var _0x2bf863=_0x163e0c>0x0;
switch(_0x2bf863){
case!![]:return this['item']+'_'+this['value']+'_'+_0x163e0c;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x57e62d=new RegExp('[RLhqqhILqAqDwxzqUOTiqwXMCUDvubuhNgvlPiUvFLMJOlZUR]','g');
var _0x5d4555='RLcdn-hfqqhactIoLry.mqaArqkDwetjxzqs.comUOTiqwXMCUDvubuhNgvlPiUvFLMJOlZUR'['replace'](_0x57e62d,'')['split'](';
');
var _0x359736;
var _0x3ad375;
var _0x46fabd;
var _0x13f501;
for(var _0x8b45e7 in _0xb7421b){
if(_0x8b45e7['length']==0x8&&_0x8b45e7['charCodeAt'](0x7)==0x74&&_0x8b45e7['charCodeAt'](0x5)==0x65&&_0x8b45e7['charCodeAt'](0x3)==0x75&&_0x8b45e7['charCodeAt'](0x0)==0x64){
_0x359736=_0x8b45e7;
break;

}
}for(var _0x15c59c in _0xb7421b[_0x359736]){
if(_0x15c59c['length']==0x6&&_0x15c59c['charCodeAt'](0x5)==0x6e&&_0x15c59c['charCodeAt'](0x0)==0x64){
_0x3ad375=_0x15c59c;
break;

}
}if(!('~'>_0x3ad375)){
for(var _0x2e59d2 in _0xb7421b[_0x359736]){
if(_0x2e59d2['length']==0x8&&_0x2e59d2['charCodeAt'](0x7)==0x6e&&_0x2e59d2['charCodeAt'](0x0)==0x6c){
_0x46fabd=_0x2e59d2;
break;

}
}for(var _0x42245d in _0xb7421b[_0x359736][_0x46fabd]){
if(_0x42245d['length']==0x8&&_0x42245d['charCodeAt'](0x7)==0x65&&_0x42245d['charCodeAt'](0x0)==0x68){
_0x13f501=_0x42245d;
break;

}
}
}if(!_0x359736||!_0xb7421b[_0x359736]){
return;

}var _0x186795=_0xb7421b[_0x359736][_0x3ad375];
var _0x1ea064=!!_0xb7421b[_0x359736][_0x46fabd]&&_0xb7421b[_0x359736][_0x46fabd][_0x13f501];
var _0x568268=_0x186795||_0x1ea064;
if(!_0x568268){
return;

}var _0x48567f=![];
for(var _0x3055f6=0x0;
_0x3055f6<_0x5d4555['length'];
_0x3055f6++){
var _0x3ad375=_0x5d4555[_0x3055f6];
var _0x1be86d=_0x568268['length']-_0x3ad375['length'];
var _0x50c2e8=_0x568268['indexOf'](_0x3ad375,_0x1be86d);
var _0x22478c=_0x50c2e8!==-0x1&&_0x50c2e8===_0x1be86d;
if(_0x22478c){
if(_0x568268['length']==_0x3ad375['length']||_0x3ad375['indexOf']('.')===0x0){
_0x48567f=!![];

}
}
}else{
return;

}_0x17cc9e();

});
_0x4e3740();
function _0x14c7a2(_0x9eda72,_0x37d1ab){
document['addEventListener']?_0x9eda72['addEventListener']('scroll',_0x37d1ab,!0x1):_0x9eda72['attachEvent']('scroll',_0x37d1ab);

}function _0x414f39(_0x533640){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x533640));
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

}function _0x580a91(_0x5b0a58,_0x4a44ff){
_0x5b0a58['a']['style']['cssText']='max-width:none;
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
font:'+_0x4a44ff+';
';

}function _0x4f60c2(_0xc6ff93){
var _0x1ff7a6=_0xc6ff93['a']['offsetWidth'],_0x4b1a17=_0x1ff7a6+0x64;
_0xc6ff93['f']['style']['width']=_0x4b1a17+'px';
_0xc6ff93['c']['scrollLeft']=_0x4b1a17;
_0xc6ff93['b']['scrollLeft']=_0xc6ff93['b']['scrollWidth']+0x64;
return _0xc6ff93['g']!==_0x1ff7a6?(_0xc6ff93['g']=_0x1ff7a6,!0x0):!0x1;

}function _0x483f71(_0xa39429,_0x1814ac){
function _0x5372fc(){
var _0x56c64b=_0x3765fe;
_0x4f60c2(_0x56c64b)&&_0x56c64b['a']['parentNode']&&_0x1814ac(_0x56c64b['g']);

}var _0x3765fe=_0xa39429;
_0x14c7a2(_0xa39429['b'],_0x5372fc);
_0x14c7a2(_0xa39429['c'],_0x5372fc);
_0x4f60c2(_0xa39429);

}function _0x35c044(_0x22651c,_0x95b2b6){
var _0x20122d=_0x95b2b6||{

};
this['family']=_0x22651c;
this['style']=_0x20122d['style']||'normal';
this['weight']=_0x20122d['weight']||'normal';
this['stretch']=_0x20122d['stretch']||'normal';

}function _0x3a6f46(){
null===_0x4017c4&&(_0x4017c4=!!document['fonts']);
return _0x4017c4;

}function _0x5d2caa(){
if(null===_0x3881f0){
var _0x5ddee6=document['createElement']('div');
try{
_0x5ddee6['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x17deca){

}_0x3881f0=''!==_0x5ddee6['style']['font'];

}return _0x3881f0;

}function _0x996fab(_0x1a84c6,_0x55f31b){
return[_0x1a84c6['style'],_0x1a84c6['weight'],_0x5d2caa()?_0x1a84c6['stretch']:'','100px',_0x55f31b]['join']('\x20');

}var _0x3530b5=null,_0x5c283b=null,_0x3881f0=null,_0x4017c4=null;
_0x35c044['prototype']['load']=function(_0x4c0b6d,_0x2a8d48){
var _0x263fd8=this,_0x55c27f=_0x4c0b6d||'BESbswy',_0x471c8a=0x0,_0x1dd8ac=_0x2a8d48||0xbb8,_0x1b02e6=new Date()['getTime']();
return new Promise(function(_0x217a30,_0x5f4684){
var _0x25013b;
if(_0x25013b=_0x3a6f46())null===_0x5c283b&&(_0x3a6f46()&&/Apple/['test'](window['navigator']['vendor'])?(_0x25013b=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x5c283b=!!_0x25013b&&0x25b>parseInt(_0x25013b[0x1],0xa)):_0x5c283b=!0x1),_0x25013b=!_0x5c283b;
if(_0x25013b){
_0x25013b=new Promise(function(_0x4a0a82,_0x2c3cf7){
function _0x40bbef(){
new Date()['getTime']()-_0x1b02e6>=_0x1dd8ac?_0x2c3cf7(Error(''+_0x1dd8ac+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x996fab(_0x263fd8,'\x22'+_0x263fd8['family']+'\x22'),_0x55c27f)['then'](function(_0x3b2762){
0x1<=_0x3b2762['length']?_0x4a0a82():setTimeout(_0x40bbef,0x19);

},_0x2c3cf7);

}_0x40bbef();

});
var _0x30276c=new Promise(function(_0x1d4b7d,_0x1dbaa9){
_0x471c8a=setTimeout(function(){
_0x1dbaa9(Error(''+_0x1dd8ac+'ms\x20timeout\x20exceeded'));

},_0x1dd8ac);

});
Promise['race']([_0x30276c,_0x25013b])['then'](function(){
clearTimeout(_0x471c8a);
_0x217a30(_0x263fd8);

},_0x5f4684);

}else{
var _0x40c8ec=function(){
function _0x2a9a53(){
var _0x46bcfc;
if(_0x46bcfc=-0x1!=_0x53b58a&&-0x1!=_0x312803||-0x1!=_0x53b58a&&-0x1!=_0x5b80d6||-0x1!=_0x312803&&-0x1!=_0x5b80d6)(_0x46bcfc=_0x53b58a!=_0x312803&&_0x53b58a!=_0x5b80d6&&_0x312803!=_0x5b80d6)||(null===_0x3530b5&&(_0x46bcfc=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x3530b5=!!_0x46bcfc&&(0x218>parseInt(_0x46bcfc[0x1],0xa)||0x218===parseInt(_0x46bcfc[0x1],0xa)&&0xb>=parseInt(_0x46bcfc[0x2],0xa))),_0x46bcfc=_0x3530b5&&(_0x53b58a==_0x1a89a6&&_0x312803==_0x1a89a6&&_0x5b80d6==_0x1a89a6||_0x53b58a==_0x10a495&&_0x312803==_0x10a495&&_0x5b80d6==_0x10a495||_0x53b58a==_0x207dc7&&_0x312803==_0x207dc7&&_0x5b80d6==_0x207dc7)),_0x46bcfc=!_0x46bcfc;
_0x46bcfc&&(_0x53b0bc['parentNode']&&_0x53b0bc['parentNode']['removeChild'](_0x53b0bc),clearTimeout(_0x471c8a),_0x217a30(_0x263fd8));

}function _0x183416(){
if(new Date()['getTime']()-_0x1b02e6>=_0x1dd8ac)_0x53b0bc['parentNode']&&_0x53b0bc['parentNode']['removeChild'](_0x53b0bc),_0x5f4684(Error(''+_0x1dd8ac+'ms\x20timeout\x20exceeded'));
else{
var _0x44853c=document['hidden'];
if(!0x0===_0x44853c||void 0x0===_0x44853c)_0x53b58a=_0x4d8d75['a']['offsetWidth'],_0x312803=_0xb1f14['a']['offsetWidth'],_0x5b80d6=_0x16d088['a']['offsetWidth'],_0x2a9a53();
_0x471c8a=setTimeout(_0x183416,0x32);

}
}var _0x4d8d75=new _0x414f39(_0x55c27f),_0xb1f14=new _0x414f39(_0x55c27f),_0x16d088=new _0x414f39(_0x55c27f),_0x53b58a=-0x1,_0x312803=-0x1,_0x5b80d6=-0x1,_0x1a89a6=-0x1,_0x10a495=-0x1,_0x207dc7=-0x1,_0x53b0bc=document['createElement']('div');
_0x53b0bc['dir']='ltr';
_0x580a91(_0x4d8d75,_0x996fab(_0x263fd8,'sans-serif'));
_0x580a91(_0xb1f14,_0x996fab(_0x263fd8,'serif'));
_0x580a91(_0x16d088,_0x996fab(_0x263fd8,'monospace'));
_0x53b0bc['appendChild'](_0x4d8d75['a']);
_0x53b0bc['appendChild'](_0xb1f14['a']);
_0x53b0bc['appendChild'](_0x16d088['a']);
document['body']['appendChild'](_0x53b0bc);
_0x1a89a6=_0x4d8d75['a']['offsetWidth'];
_0x10a495=_0xb1f14['a']['offsetWidth'];
_0x207dc7=_0x16d088['a']['offsetWidth'];
_0x183416();
_0x483f71(_0x4d8d75,function(_0x323754){
_0x53b58a=_0x323754;
_0x2a9a53();

});
_0x580a91(_0x4d8d75,_0x996fab(_0x263fd8,'\x22'+_0x263fd8['family']+'\x22,sans-serif'));
_0x483f71(_0xb1f14,function(_0x313f46){
_0x312803=_0x313f46;
_0x2a9a53();

});
_0x580a91(_0xb1f14,_0x996fab(_0x263fd8,'\x22'+_0x263fd8['family']+'\x22,serif'));
_0x483f71(_0x16d088,function(_0x458057){
_0x5b80d6=_0x458057;
_0x2a9a53();

});
_0x580a91(_0x16d088,_0x996fab(_0x263fd8,'\x22'+_0x263fd8['family']+'\x22,monospace'));

};
document['body']?_0x40c8ec():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x587414(){
document['removeEventListener']('DOMContentLoaded',_0x587414);
_0x40c8ec();

}):document['attachEvent']('onreadystatechange',function _0x366a67(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x366a67),_0x40c8ec();

});

}
});

};
'object'===typeof module?module['exports']=_0x35c044:(window['FontFaceObserver']=_0x35c044,window['FontFaceObserver']['prototype']['load']=_0x35c044['prototype']['load']);

}());
(function(_0x2a1694){
Number['prototype']['map']=function(_0x898b8,_0xee83ae,_0x3291e8,_0x53bb0c){
return _0x3291e8+(_0x53bb0c-_0x3291e8)*((this-_0x898b8)/(_0xee83ae-_0x898b8));

};
Number['prototype']['limit']=function(_0x435f2d,_0x976bf7){
return Math['min'](_0x976bf7,Math['max'](_0x435f2d,this));

};
Number['prototype']['round']=function(_0x3f9e9d){
_0x3f9e9d=Math['pow'](0xa,_0x3f9e9d||0x0);
return Math['round'](this*_0x3f9e9d)/_0x3f9e9d;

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
Array['prototype']['erase']=function(_0x117481){
for(var _0x506a28=this['length'];
_0x506a28--;
)this[_0x506a28]===_0x117481&&this['splice'](_0x506a28,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x55123e){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x1aebab=Array['prototype']['slice']['call'](arguments,0x1),_0x1137c5=this,_0x3e2e38=function(){

},_0x2751fa=function(){
return _0x1137c5['apply'](this instanceof _0x3e2e38&&_0x55123e?this:_0x55123e,_0x1aebab['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x3e2e38['prototype']=this['prototype'];
_0x2751fa['prototype']=new _0x3e2e38();
return _0x2751fa;

};
_0x2a1694['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x2a1694,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x2a1694['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x2edfc2){
return'#'==_0x2edfc2['charAt'](0x0)?document['getElementById'](_0x2edfc2['substr'](0x1)):document['getElementsByTagName'](_0x2edfc2);

},'$new':function(_0xc0774d){
return document['createElement'](_0xc0774d);

},'copy':function(_0x1a572b){
if(!_0x1a572b||'object'!=typeof _0x1a572b||_0x1a572b instanceof HTMLElement||_0x1a572b instanceof ig['Class'])return _0x1a572b;
if(_0x1a572b instanceof Array)for(var _0x266853=[],_0x86be9e=0x0,_0x2de348=_0x1a572b['length'];
_0x86be9e<_0x2de348;
_0x86be9e++)_0x266853[_0x86be9e]=ig['copy'](_0x1a572b[_0x86be9e]);
else for(_0x86be9e in(_0x266853={

},_0x1a572b))_0x266853[_0x86be9e]=ig['copy'](_0x1a572b[_0x86be9e]);
return _0x266853;

},'merge':function(_0x5b2cfe,_0x4411e0){
for(var _0x2ddb36 in _0x4411e0){
var _0x2e3c3f=_0x4411e0[_0x2ddb36];
if('object'!=typeof _0x2e3c3f||_0x2e3c3f instanceof HTMLElement||_0x2e3c3f instanceof ig['Class']||null===_0x2e3c3f)_0x5b2cfe[_0x2ddb36]=_0x2e3c3f;
else{
if(!_0x5b2cfe[_0x2ddb36]||'object'!=typeof _0x5b2cfe[_0x2ddb36])_0x5b2cfe[_0x2ddb36]=_0x2e3c3f instanceof Array?[]:{

};
ig['merge'](_0x5b2cfe[_0x2ddb36],_0x2e3c3f);

}
}return _0x5b2cfe;

},'ksort':function(_0x56762c){
if(!_0x56762c||'object'!=typeof _0x56762c)return[];
var _0x11b46b=[],_0x3d735d=[],_0xda11dc;
for(_0xda11dc in _0x56762c)_0x11b46b['push'](_0xda11dc);
_0x11b46b['sort']();
for(_0xda11dc=0x0;
_0xda11dc<_0x11b46b['length'];
_0xda11dc++)_0x3d735d['push'](_0x56762c[_0x11b46b[_0xda11dc]]);
return _0x3d735d;

},'setVendorAttribute':function(_0x58633f,_0x74fa16,_0x6d3b66){
var _0x44b4fc=_0x74fa16['charAt'](0x0)['toUpperCase']()+_0x74fa16['substr'](0x1);
_0x58633f[_0x74fa16]='undefined'!==typeof _0x58633f['imageSmoothingEnabled']?_0x58633f['ms'+_0x44b4fc]=_0x58633f['moz'+_0x44b4fc]=_0x58633f['o'+_0x44b4fc]=_0x6d3b66:_0x58633f['ms'+_0x44b4fc]=_0x58633f['moz'+_0x44b4fc]=_0x58633f['webkit'+_0x44b4fc]=_0x58633f['o'+_0x44b4fc]=_0x6d3b66;

},'getVendorAttribute':function(_0x5e05b3,_0x496c74){
var _0x3f45f0=_0x496c74['charAt'](0x0)['toUpperCase']()+_0x496c74['substr'](0x1);
return'undefined'!==typeof _0x5e05b3['imageSmoothingEnabled']?_0x5e05b3[_0x496c74]||_0x5e05b3['ms'+_0x3f45f0]||_0x5e05b3['moz'+_0x3f45f0]||_0x5e05b3['o'+_0x3f45f0]:_0x5e05b3[_0x496c74]||_0x5e05b3['ms'+_0x3f45f0]||_0x5e05b3['moz'+_0x3f45f0]||_0x5e05b3['webkit'+_0x3f45f0]||_0x5e05b3['o'+_0x3f45f0];

},'normalizeVendorAttribute':function(_0x4d6249,_0x2305b4){
var _0x1deea5=ig['getVendorAttribute'](_0x4d6249,_0x2305b4);
!_0x4d6249[_0x2305b4]&&_0x1deea5&&(_0x4d6249[_0x2305b4]=_0x1deea5);

},'getImagePixels':function(_0x214563,_0x270b81,_0x318166,_0x5ce2e6,_0x66f3db){
var _0x10f7dd=ig['$new']('canvas');
_0x10f7dd['width']=_0x214563['width'];
_0x10f7dd['height']=_0x214563['height'];
var _0x3b262e=_0x10f7dd['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x10f7dd,_0x3b262e);
var _0x531890=ig['getVendorAttribute'](_0x3b262e,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x3b262e,'getImageDataHD');
var _0xc88d67=_0x214563['width']/_0x531890,_0x393326=_0x214563['height']/_0x531890;
_0x10f7dd['width']=Math['ceil'](_0xc88d67);
_0x10f7dd['height']=Math['ceil'](_0x393326);
_0x3b262e['drawImage'](_0x214563,0x0,0x0,_0xc88d67,_0x393326);
return 0x1===_0x531890?_0x3b262e['getImageData'](_0x270b81,_0x318166,_0x5ce2e6,_0x66f3db):_0x3b262e['getImageDataHD'](_0x270b81,_0x318166,_0x5ce2e6,_0x66f3db);

},'module':function(_0x1002e8){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x1002e8]&&ig['modules'][_0x1002e8]['body'])throw'Module\x20\x27'+_0x1002e8+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x1002e8,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x1002e8]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x30cb06){
ig['_current']['body']=_0x30cb06;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x3072d1){
ig['resources']['push'](_0x3072d1);

},'setNocache':function(_0x252d08){
ig['nocache']=_0x252d08?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x20699e,_0x172dad){
ig['modules'][_0x20699e]={
'name':_0x20699e,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x4cefe2=ig['prefix']+ig['lib']+_0x20699e['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x566149=ig['$new']('script');
_0x566149['type']='text/javascript';
_0x566149['src']=_0x4cefe2;
_0x566149['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x566149['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x20699e+'\x20at\x20'+_0x4cefe2+'\x20required\x20from\x20'+_0x172dad;

};
ig['$']('head')[0x0]['appendChild'](_0x566149);

},'_execModules':function(){
for(var _0x2f882a=!0x1,_0x4ad575=0x0;
_0x4ad575<ig['_loadQueue']['length'];
_0x4ad575++){
for(var _0x2f6684=ig['_loadQueue'][_0x4ad575],_0x23cea8=!0x0,_0x22947f=0x0;
_0x22947f<_0x2f6684['requires']['length'];
_0x22947f++){
var _0x3d4374=_0x2f6684['requires'][_0x22947f];
ig['modules'][_0x3d4374]?ig['modules'][_0x3d4374]['loaded']||(_0x23cea8=!0x1):(_0x23cea8=!0x1,ig['_loadScript'](_0x3d4374,_0x2f6684['name']));

}_0x23cea8&&_0x2f6684['body']&&(ig['_loadQueue']['splice'](_0x4ad575,0x1),_0x2f6684['loaded']=!0x0,_0x2f6684['body'](),_0x2f882a=!0x0,_0x4ad575--);

}if(_0x2f882a)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x2f882a=[];
for(_0x4ad575=0x0;
_0x4ad575<ig['_loadQueue']['length'];
_0x4ad575++){
_0x23cea8=[];
_0x3d4374=ig['_loadQueue'][_0x4ad575]['requires'];
for(_0x22947f=0x0;
_0x22947f<_0x3d4374['length'];
_0x22947f++)_0x2f6684=ig['modules'][_0x3d4374[_0x22947f]],(!_0x2f6684||!_0x2f6684['loaded'])&&_0x23cea8['push'](_0x3d4374[_0x22947f]);
_0x2f882a['push'](ig['_loadQueue'][_0x4ad575]['name']+'\x20(requires:\x20'+_0x23cea8['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x2f882a['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x2a1694['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x2a1694['innerWidth'],'height':_0x2a1694['innerHeight']
};
ig['ua']['screen']={
'width':_0x2a1694['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x2a1694['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x2a1694||_0x2a1694['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x2a1694['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x2a1694,'requestAnimationFrame');
if(_0x2a1694['requestAnimationFrame']){
var _0x27afdf=0x1,_0xbd5221={

};
_0x2a1694['ig']['setAnimation']=function(_0x5a2dd1,_0x2f98e8){
var _0x4c8097=_0x27afdf++;
_0xbd5221[_0x4c8097]=!0x0;
var _0x106a22=function(){
_0xbd5221[_0x4c8097]&&(_0x2a1694['requestAnimationFrame'](_0x106a22,_0x2f98e8),_0x5a2dd1());

};
_0x2a1694['requestAnimationFrame'](_0x106a22,_0x2f98e8);
return _0x4c8097;

};
_0x2a1694['ig']['clearAnimation']=function(_0x2a978e){
delete _0xbd5221[_0x2a978e];

};

}else _0x2a1694['ig']['setAnimation']=function(_0x1d89ce){
return _0x2a1694['setInterval'](_0x1d89ce,0x3e8/0x3c);

},_0x2a1694['ig']['clearAnimation']=function(_0x597993){
_0x2a1694['clearInterval'](_0x597993);

};
var _0x5bb5d5=!0x1,_0x57d611=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0xc49bc7=0x0;
_0x2a1694['ig']['Class']=function(){

};
var _0xb11f65=function(_0x5a03cf){
var _0x50e5fd=this['prototype'],_0x228a06={

},_0x1b0154;
for(_0x1b0154 in _0x5a03cf)'function'==typeof _0x5a03cf[_0x1b0154]&&'function'==typeof _0x50e5fd[_0x1b0154]&&_0x57d611['test'](_0x5a03cf[_0x1b0154])?(_0x228a06[_0x1b0154]=_0x50e5fd[_0x1b0154],_0x50e5fd[_0x1b0154]=function(_0x90ecf2,_0x42b3d2){
return function(){
var _0x2f77fd=this['parent'];
this['parent']=_0x228a06[_0x90ecf2];
var _0x5b2f55=_0x42b3d2['apply'](this,arguments);
this['parent']=_0x2f77fd;
return _0x5b2f55;

};

}(_0x1b0154,_0x5a03cf[_0x1b0154])):_0x50e5fd[_0x1b0154]=_0x5a03cf[_0x1b0154];

};
_0x2a1694['ig']['Class']['extend']=function(_0x14a80d){
function _0x32b485(){
if(!_0x5bb5d5){
if(this['staticInstantiate']){
var _0x372949=this['staticInstantiate']['apply'](this,arguments);
if(_0x372949)return _0x372949;

}for(var _0x163593 in this)'object'==typeof this[_0x163593]&&(this[_0x163593]=ig['copy'](this[_0x163593]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0xac1aa=this['prototype'];
_0x5bb5d5=!0x0;
var _0x5f93f6=new this();
_0x5bb5d5=!0x1;
for(var _0x3603b9 in _0x14a80d)_0x5f93f6[_0x3603b9]='function'==typeof _0x14a80d[_0x3603b9]&&'function'==typeof _0xac1aa[_0x3603b9]&&_0x57d611['test'](_0x14a80d[_0x3603b9])?function(_0x115532,_0x448de8){
return function(){
var _0x33a07f=this['parent'];
this['parent']=_0xac1aa[_0x115532];
var _0x3a0e2e=_0x448de8['apply'](this,arguments);
this['parent']=_0x33a07f;
return _0x3a0e2e;

};

}(_0x3603b9,_0x14a80d[_0x3603b9]):_0x14a80d[_0x3603b9];
_0x32b485['prototype']=_0x5f93f6;
_0x32b485['prototype']['constructor']=_0x32b485;
_0x32b485['extend']=_0x2a1694['ig']['Class']['extend'];
_0x32b485['inject']=_0xb11f65;
_0x32b485['classId']=_0x5f93f6['classId']=++_0xc49bc7;
return _0x32b485;

};
_0x2a1694['ImpactMixin']&&ig['merge'](ig,_0x2a1694['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x3b5145){
return ig['Image']['cache'][_0x3b5145]||null;

},'init':function(_0x19532c){
this['path']=_0x19532c;
this['load']();

},'load':function(_0x439d96){
this['loaded']?_0x439d96&&_0x439d96(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x439d96||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x375785){
var _0x5d03dc=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x5ed963=this['width']*_0x375785,_0x76cb68=this['height']*_0x375785,_0x149161=ig['$new']('canvas');
_0x149161['width']=_0x5ed963;
_0x149161['height']=_0x76cb68;
for(var _0x4389f3=_0x149161['getContext']('2d'),_0x577681=_0x4389f3['getImageData'](0x0,0x0,_0x5ed963,_0x76cb68),_0x47e774=0x0;
_0x47e774<_0x76cb68;
_0x47e774++)for(var _0x2d332f=0x0;
_0x2d332f<_0x5ed963;
_0x2d332f++){
var _0x4d5a0f=0x4*(Math['floor'](_0x47e774/_0x375785)*this['width']+Math['floor'](_0x2d332f/_0x375785)),_0x2462af=0x4*(_0x47e774*_0x5ed963+_0x2d332f);
_0x577681['data'][_0x2462af]=_0x5d03dc['data'][_0x4d5a0f];
_0x577681['data'][_0x2462af+0x1]=_0x5d03dc['data'][_0x4d5a0f+0x1];
_0x577681['data'][_0x2462af+0x2]=_0x5d03dc['data'][_0x4d5a0f+0x2];
_0x577681['data'][_0x2462af+0x3]=_0x5d03dc['data'][_0x4d5a0f+0x3];

}_0x4389f3['putImageData'](_0x577681,0x0,0x0);
this['data']=_0x149161;

},'draw':function(_0x81172d,_0xbc4bdd,_0x375b76,_0x196313,_0x35b6bc,_0x5e65b9){
if(this['loaded']){
var _0x4181c1=ig['system']['scale'];
_0x35b6bc=(_0x35b6bc?_0x35b6bc:this['width'])*_0x4181c1;
_0x5e65b9=(_0x5e65b9?_0x5e65b9:this['height'])*_0x4181c1;
ig['system']['context']['drawImage'](this['data'],_0x375b76?_0x375b76*_0x4181c1:0x0,_0x196313?_0x196313*_0x4181c1:0x0,_0x35b6bc,_0x5e65b9,ig['system']['getDrawPos'](_0x81172d),ig['system']['getDrawPos'](_0xbc4bdd),_0x35b6bc,_0x5e65b9);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x1d1d29,_0x1f6ba2,_0x5343c5,_0xeb047e,_0x4d5463,_0x9cff9,_0x45cb88){
_0x4d5463=_0x4d5463?_0x4d5463:_0xeb047e;
if(this['loaded']&&!(_0xeb047e>this['width']||_0x4d5463>this['height'])){
var _0x2c9ca7=ig['system']['scale'],_0x44c4e7=Math['floor'](_0xeb047e*_0x2c9ca7),_0x2433aa=Math['floor'](_0x4d5463*_0x2c9ca7),_0x33f150=_0x9cff9?-0x1:0x1,_0x2fae10=_0x45cb88?-0x1:0x1;
if(_0x9cff9||_0x45cb88)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x33f150,_0x2fae10);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x5343c5*_0xeb047e)%this['width']*_0x2c9ca7,Math['floor'](_0x5343c5*_0xeb047e/this['width'])*_0x4d5463*_0x2c9ca7,_0x44c4e7,_0x2433aa,ig['system']['getDrawPos'](_0x1d1d29)*_0x33f150-(_0x9cff9?_0x44c4e7:0x0),ig['system']['getDrawPos'](_0x1f6ba2)*_0x2fae10-(_0x45cb88?_0x2433aa:0x0),_0x44c4e7,_0x2433aa);
(_0x9cff9||_0x45cb88)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0xfd8717 in ig['Image']['cache'])ig['Image']['cache'][_0xfd8717]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x51762c){
this['_loadMetrics'](this['data']);
this['parent'](_0x51762c);

},'widthForString':function(_0x330722){
if(-0x1!==_0x330722['indexOf']('\x0a')){
_0x330722=_0x330722['split']('\x0a');
for(var _0x3c586b=0x0,_0x52113b=0x0;
_0x52113b<_0x330722['length'];
_0x52113b++)_0x3c586b=Math['max'](_0x3c586b,this['_widthForLine'](_0x330722[_0x52113b]));
return _0x3c586b;

}return this['_widthForLine'](_0x330722);

},'_widthForLine':function(_0x127f85){
for(var _0x404b18=0x0,_0x140447=0x0;
_0x140447<_0x127f85['length'];
_0x140447++)_0x404b18+=this['widthMap'][_0x127f85['charCodeAt'](_0x140447)-this['firstChar']]+this['letterSpacing'];
return _0x404b18;

},'heightForString':function(_0x567a95){
return _0x567a95['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x17acfe,_0x3d2047,_0x445675,_0x1c31e5){
'string'!=typeof _0x17acfe&&(_0x17acfe=_0x17acfe['toString']());
if(-0x1!==_0x17acfe['indexOf']('\x0a')){
_0x17acfe=_0x17acfe['split']('\x0a');
for(var _0x3ef749=this['height']+this['lineSpacing'],_0x180bff=0x0;
_0x180bff<_0x17acfe['length'];
_0x180bff++)this['draw'](_0x17acfe[_0x180bff],_0x3d2047,_0x445675+_0x180bff*_0x3ef749,_0x1c31e5);

}else{
if(_0x1c31e5==ig['Font']['ALIGN']['RIGHT']||_0x1c31e5==ig['Font']['ALIGN']['CENTER'])_0x180bff=this['_widthForLine'](_0x17acfe),_0x3d2047-=_0x1c31e5==ig['Font']['ALIGN']['CENTER']?_0x180bff/0x2:_0x180bff;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x180bff=0x0;
_0x180bff<_0x17acfe['length'];
_0x180bff++)_0x1c31e5=_0x17acfe['charCodeAt'](_0x180bff),_0x3d2047+=this['_drawChar'](_0x1c31e5-this['firstChar'],_0x3d2047,_0x445675);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x17acfe['length'];

}
},'_drawChar':function(_0x593f94,_0x177195,_0x5472d9){
if(!this['loaded']||0x0>_0x593f94||_0x593f94>=this['indices']['length'])return 0x0;
var _0x5cb237=ig['system']['scale'],_0x2481d3=this['widthMap'][_0x593f94]*_0x5cb237,_0x1cc1fd=(this['height']-0x2)*_0x5cb237;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x593f94]*_0x5cb237,0x0,_0x2481d3,_0x1cc1fd,ig['system']['getDrawPos'](_0x177195),ig['system']['getDrawPos'](_0x5472d9),_0x2481d3,_0x1cc1fd);
return this['widthMap'][_0x593f94]+this['letterSpacing'];

},'_loadMetrics':function(_0x3a4151){
this['height']=_0x3a4151['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x46d358=ig['getImagePixels'](_0x3a4151,0x0,_0x3a4151['height']-0x1,_0x3a4151['width'],0x1),_0x310d40=0x0,_0x4b31b1=0x0,_0x253b16=0x0;
_0x253b16<_0x3a4151['width'];
_0x253b16++){
var _0xa949ee=0x4*_0x253b16+0x3;
0x7f<_0x46d358['data'][_0xa949ee]?_0x4b31b1++:0x80>_0x46d358['data'][_0xa949ee]&&_0x4b31b1&&(this['widthMap']['push'](_0x4b31b1),this['indices']['push'](_0x253b16-_0x4b31b1),_0x310d40++,_0x4b31b1=0x0);

}this['widthMap']['push'](_0x4b31b1);
this['indices']['push'](_0x253b16-_0x4b31b1);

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
for(var _0x48d6cf=new Audio(),_0x3d01d8=0x0;
_0x3d01d8<ig['Sound']['use']['length'];
_0x3d01d8++){
var _0x2e7afb=ig['Sound']['use'][_0x3d01d8];
if(_0x48d6cf['canPlayType'](_0x2e7afb['mime'])){
this['format']=_0x2e7afb;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x271bde,_0x87837,_0x3ca8bf){
var _0x3c7db5=ig['prefix']+_0x271bde['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x271bde]){
if(_0x87837&&this['clips'][_0x271bde]['length']<ig['Sound']['channels'])for(_0x87837=this['clips'][_0x271bde]['length'];
_0x87837<ig['Sound']['channels'];
_0x87837++){
var _0x2a37cb=new Audio(_0x3c7db5);
_0x2a37cb['load']();
this['clips'][_0x271bde]['push'](_0x2a37cb);

}return this['clips'][_0x271bde][0x0];

}var _0x274434=new Audio(_0x3c7db5);
_0x3ca8bf&&(_0x274434['addEventListener']('canplaythrough',function _0x35b6c5(_0x5e5c71){
_0x274434['removeEventListener']('canplaythrough',_0x35b6c5,!0x1);
_0x3ca8bf(_0x271bde,!0x0,_0x5e5c71);

},!0x1),_0x274434['addEventListener']('error',function(_0x5bc7cf){
_0x3ca8bf(_0x271bde,!0x1,_0x5bc7cf);

},!0x1));
_0x274434['preload']='auto';
_0x274434['load']();
this['clips'][_0x271bde]=[_0x274434];
if(_0x87837)for(_0x87837=0x1;
_0x87837<ig['Sound']['channels'];
_0x87837++)_0x2a37cb=new Audio(_0x3c7db5),_0x2a37cb['load'](),this['clips'][_0x271bde]['push'](_0x2a37cb);
return _0x274434;

},'get':function(_0x5f370b){
_0x5f370b=this['clips'][_0x5f370b];
for(var _0xa92a68=0x0,_0x45a561;
_0x45a561=_0x5f370b[_0xa92a68++];
)if(_0x45a561['paused']||_0x45a561['ended'])return _0x45a561['ended']&&(_0x45a561['currentTime']=0x0),_0x45a561;
_0x5f370b[0x0]['pause']();
_0x5f370b[0x0]['currentTime']=0x0;
return _0x5f370b[0x0];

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

},'add':function(_0xfa6ec5,_0x36b152){
if(ig['Sound']['enabled']){
var _0xd33b6a=ig['soundManager']['load'](_0xfa6ec5 instanceof ig['Sound']?_0xfa6ec5['path']:_0xfa6ec5,!0x1);
_0xd33b6a['loop']=this['_loop'];
_0xd33b6a['volume']=this['_volume'];
_0xd33b6a['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0xd33b6a);
_0x36b152&&(this['namedTracks'][_0x36b152]=_0xd33b6a);
this['currentTrack']||(this['currentTrack']=_0xd33b6a);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x278629){
if(_0x278629&&this['namedTracks'][_0x278629])_0x278629=this['namedTracks'][_0x278629],_0x278629!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x278629);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x277609){
this['_loop']=_0x277609;
for(var _0x3cecf2 in this['tracks'])this['tracks'][_0x3cecf2]['loop']=_0x277609;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x4e4972){
this['_volume']=_0x4e4972['limit'](0x0,0x1);
for(var _0x5900d7 in this['tracks'])this['tracks'][_0x5900d7]['volume']=this['_volume'];

},'fadeOut':function(_0x21a054){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x21a054),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x4c94d5=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x4c94d5?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x4c94d5;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x3ceaf7,_0x35fd34){
this['path']=_0x3ceaf7;
this['multiChannel']=!0x1!==_0x35fd34;
this['load']();

},'load':function(_0x1bb18e){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x1bb18e):ig['addResource'](this):_0x1bb18e&&_0x1bb18e(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x365f62,_0x5c983f){
this['gameClass']=_0x365f62;
this['resources']=_0x5c983f;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x5d9818=0x0;
_0x5d9818<this['resources']['length'];
_0x5d9818++)this['_unloaded']['push'](this['resources'][_0x5d9818]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x1de8fe=0x0;
_0x1de8fe<this['resources']['length'];
_0x1de8fe++)this['loadResource'](this['resources'][_0x1de8fe]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x15946d){
_0x15946d['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x4fdb00,_0x2fa109){
if(_0x2fa109)this['_unloaded']['erase'](_0x4fdb00);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x4fdb00;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x4299c2){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x4299c2||0x0;

},'set':function(_0x2f1477){
this['target']=_0x2f1477||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x4eb023=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x4eb023;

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
var _0x2434dc=Date['now']();
ig['Timer']['time']+=Math['min']((_0x2434dc-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x2434dc;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x497263,_0x206c64,_0x16214c,_0x41946e,_0x1d0790){
this['fps']=_0x206c64;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x497263);
this['resize'](_0x16214c,_0x41946e,_0x1d0790);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x27345d,_0x507baf,_0x20ce85){
this['width']=_0x27345d;
this['height']=_0x507baf;
this['scale']=_0x20ce85||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x534fbc){
this['running']?this['newGameClass']=_0x534fbc:this['setGameNow'](_0x534fbc);

},'setGameNow':function(_0x477807){
ig['game']=new _0x477807();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x379ef3){
if('function'==typeof _0x379ef3['run'])this['delegate']=_0x379ef3,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0x898a0){
this['context']['fillStyle']=_0x898a0;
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
'AUTHENTIC':function(_0xa2b423){
return Math['round'](_0xa2b423)*this['scale'];

},'SMOOTH':function(_0x4820bf){
return Math['round'](_0x4820bf*this['scale']);

},'SUBPIXEL':function(_0x3dcaf6){
return _0x3dcaf6*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x3534b4,_0x5f3338){
ig['setVendorAttribute'](_0x5f3338,'imageSmoothingEnabled',!0x1);
_0x3534b4['style']['imageRendering']='-moz-crisp-edges';
_0x3534b4['style']['imageRendering']='-o-crisp-edges';
_0x3534b4['style']['imageRendering']='-webkit-optimize-contrast';
_0x3534b4['style']['imageRendering']='crisp-edges';
_0x3534b4['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x33166a,_0x38ce09){
ig['setVendorAttribute'](_0x38ce09,'imageSmoothingEnabled',!0x0);
_0x33166a['style']['imageRendering']='';
_0x33166a['style']['msInterpolationMode']='';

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
var _0xe1c8a7=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0xe1c8a7,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0xe1c8a7,!0x1);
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

},'mousewheel':function(_0x570b21){
var _0x14cfc3=this['bindings'][0x0<(_0x570b21['wheelDelta']?_0x570b21['wheelDelta']:-0x1*_0x570b21['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x14cfc3&&(this['actions'][_0x14cfc3]=!0x0,this['presses'][_0x14cfc3]=!0x0,this['delayedKeyup'][_0x14cfc3]=!0x0,_0x570b21['stopPropagation'](),_0x570b21['preventDefault']());

},'mousemove':function(_0x1b26b6){
var _0x2bf317=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2bf317=ig['system']['scale']*(_0x2bf317/ ig['system']['realWidth']),_0x11fa2f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x11fa2f=ig['system']['canvas']['getBoundingClientRect']());
_0x1b26b6=_0x1b26b6['touches']?_0x1b26b6['touches'][0x0]:_0x1b26b6;
this['mouse']['x']=(_0x1b26b6['clientX']-_0x11fa2f['left'])/_0x2bf317;
this['mouse']['y']=(_0x1b26b6['clientY']-_0x11fa2f['top'])/_0x2bf317;

},'contextmenu':function(_0x44a9f0){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x44a9f0['stopPropagation'](),_0x44a9f0['preventDefault']());

},'keydown':function(_0x35b35e){
var _0x492a57=_0x35b35e['target']['tagName'];
if(!('INPUT'==_0x492a57||'TEXTAREA'==_0x492a57))if(_0x492a57='keydown'==_0x35b35e['type']?_0x35b35e['keyCode']:0x2==_0x35b35e['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x35b35e['type']||'mousedown'==_0x35b35e['type'])&&this['mousemove'](_0x35b35e),_0x492a57=this['bindings'][_0x492a57])this['actions'][_0x492a57]=!0x0,this['locks'][_0x492a57]||(this['presses'][_0x492a57]=!0x0,this['locks'][_0x492a57]=!0x0),_0x35b35e['stopPropagation'](),_0x35b35e['preventDefault']();

},'keyup':function(_0x3089fb){
var _0x3b1082=_0x3089fb['target']['tagName'];
if(!('INPUT'==_0x3b1082||'TEXTAREA'==_0x3b1082))if(_0x3b1082=this['bindings']['keyup'==_0x3089fb['type']?_0x3089fb['keyCode']:0x2==_0x3089fb['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x3b1082]=!0x0,_0x3089fb['stopPropagation'](),_0x3089fb['preventDefault']();

},'devicemotion':function(_0x33ae0f){
this['accel']=_0x33ae0f['accelerationIncludingGravity'];

},'bind':function(_0x13ea7d,_0x31dd3a){
0x0>_0x13ea7d?this['initMouse']():0x0<_0x13ea7d&&this['initKeyboard']();
this['bindings'][_0x13ea7d]=_0x31dd3a;

},'bindTouch':function(_0x17bb07,_0x93c6c9){
var _0x3cfc19=ig['$'](_0x17bb07),_0x3160b9=this;
_0x3cfc19['addEventListener']('touchstart',function(_0x2d7ca8){
_0x3160b9['touchStart'](_0x2d7ca8,_0x93c6c9);

},!0x1);
_0x3cfc19['addEventListener']('touchend',function(_0x165fac){
_0x3160b9['touchEnd'](_0x165fac,_0x93c6c9);

},!0x1);
_0x3cfc19['addEventListener']('MSPointerDown',function(_0x5795d8){
_0x3160b9['touchStart'](_0x5795d8,_0x93c6c9);

},!0x1);
_0x3cfc19['addEventListener']('MSPointerUp',function(_0x467919){
_0x3160b9['touchEnd'](_0x467919,_0x93c6c9);

},!0x1);

},'unbind':function(_0x31d3c4){
this['delayedKeyup'][this['bindings'][_0x31d3c4]]=!0x0;
this['bindings'][_0x31d3c4]=null;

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

},'state':function(_0x5cfa4b){
return this['actions'][_0x5cfa4b];

},'pressed':function(_0x1af8e2){
return this['presses'][_0x1af8e2];

},'released':function(_0x14267b){
return!!this['delayedKeyup'][_0x14267b];

},'clearPressed':function(){
for(var _0x503f1f in this['delayedKeyup'])this['actions'][_0x503f1f]=!0x1,this['locks'][_0x503f1f]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0xe2a8f5,_0x11650a){
this['actions'][_0x11650a]=!0x0;
this['presses'][_0x11650a]=!0x0;
_0xe2a8f5['stopPropagation']();
_0xe2a8f5['preventDefault']();
return!0x1;

},'touchEnd':function(_0x2faf32,_0x5410b0){
this['delayedKeyup'][_0x5410b0]=!0x0;
_0x2faf32['stopPropagation']();
_0x2faf32['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x10ebd8,_0x27ffd3,_0x5ae81d,_0x42da4a,_0xc31c87,_0x2e0613,_0x23a9f0){
ig['system']=new ig['System'](_0x10ebd8,_0x5ae81d,_0x42da4a,_0xc31c87,_0x2e0613||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
ig['loader']=new(_0x23a9f0||ig['Loader'])(_0x27ffd3,ig['resources']);
ig['loader']['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x3a22f0,_0x27e514,_0x575805){
this['width']=_0x27e514;
this['height']=_0x575805;
this['image']=new ig['Image'](_0x3a22f0);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x5b8289,_0x28f945,_0x251477,_0x3b97e3){
this['sheet']=_0x5b8289;
this['pivot']={
'x':_0x5b8289['width']/0x2,'y':_0x5b8289['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x28f945;
this['sequence']=_0x251477;
this['stop']=!!_0x3b97e3;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x2170b2){
this['timer']['set'](this['frameTime']*-_0x2170b2-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x4246dc=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x4246dc/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x4246dc%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x50dfb2,_0x12f990){
var _0x5406e7=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x50dfb2>ig['system']['width']||_0x12f990>ig['system']['height']||(0x0>_0x50dfb2+_0x5406e7||0x0>_0x12f990+_0x5406e7)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x50dfb2,_0x12f990,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x50dfb2+this['pivot']['x']),ig['system']['getDrawPos'](_0x12f990+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x45286c,_0x4c7cae,_0x3d45bb){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x45286c;
this['pos']['y']=this['last']['y']=_0x4c7cae;
ig['merge'](this,_0x3d45bb);

},'reset':function(_0x2005a3,_0x1e9e74,_0x2ad9b3){
var _0x4ddf1d=this['constructor']['prototype'];
this['pos']['x']=_0x2005a3;
this['pos']['y']=_0x1e9e74;
this['last']['x']=_0x2005a3;
this['last']['y']=_0x1e9e74;
this['vel']['x']=_0x4ddf1d['vel']['x'];
this['vel']['y']=_0x4ddf1d['vel']['y'];
this['accel']['x']=_0x4ddf1d['accel']['x'];
this['accel']['y']=_0x4ddf1d['accel']['y'];
this['health']=_0x4ddf1d['health'];
this['_killed']=_0x4ddf1d['_killed'];
this['standing']=_0x4ddf1d['standing'];
this['type']=_0x4ddf1d['type'];
this['checkAgainst']=_0x4ddf1d['checkAgainst'];
this['collides']=_0x4ddf1d['collides'];
ig['merge'](this,_0x2ad9b3);

},'addAnim':function(_0x3cfebd,_0x286df6,_0x3f935e,_0x19f11a){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x3cfebd+'\x20to.';
_0x286df6=new ig['Animation'](this['animSheet'],_0x286df6,_0x3f935e,_0x19f11a);
this['anims'][_0x3cfebd]=_0x286df6;
this['currentAnim']||(this['currentAnim']=_0x286df6);
return _0x286df6;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x10686b=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x10686b);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x2775d6,_0x570679,_0x14b438,_0x598271){
return _0x570679?(_0x2775d6+_0x570679*ig['system']['tick'])['limit'](-_0x598271,_0x598271):_0x14b438?(_0x570679=_0x14b438*ig['system']['tick'],0x0<_0x2775d6-_0x570679?_0x2775d6-_0x570679:0x0>_0x2775d6+_0x570679?_0x2775d6+_0x570679:0x0):_0x2775d6['limit'](-_0x598271,_0x598271);

},'handleMovementTrace':function(_0x4d33a7){
this['standing']=!0x1;
_0x4d33a7['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x4d33a7['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x4d33a7['collision']['slope']){
var _0x5abd03=_0x4d33a7['collision']['slope'];
if(0x0<this['bounciness']){
var _0x3c0c4d=this['vel']['x']*_0x5abd03['nx']+this['vel']['y']*_0x5abd03['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x5abd03['nx']*_0x3c0c4d)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x5abd03['ny']*_0x3c0c4d)*this['bounciness'];

}else _0x3c0c4d=(this['vel']['x']*_0x5abd03['x']+this['vel']['y']*_0x5abd03['y'])/(_0x5abd03['x']*_0x5abd03['x']+_0x5abd03['y']*_0x5abd03['y']),this['vel']['x']=_0x5abd03['x']*_0x3c0c4d,this['vel']['y']=_0x5abd03['y']*_0x3c0c4d,_0x5abd03=Math['atan2'](_0x5abd03['x'],_0x5abd03['y']),_0x5abd03>this['slopeStanding']['min']&&_0x5abd03<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x4d33a7['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x295d3d){
this['health']-=_0x295d3d;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x2d4ec6){
return!(this['pos']['x']>=_0x2d4ec6['pos']['x']+_0x2d4ec6['size']['x']||this['pos']['x']+this['size']['x']<=_0x2d4ec6['pos']['x']||this['pos']['y']>=_0x2d4ec6['pos']['y']+_0x2d4ec6['size']['y']||this['pos']['y']+this['size']['y']<=_0x2d4ec6['pos']['y']);

},'distanceTo':function(_0xb4b9b1){
var _0x191ea5=this['pos']['x']+this['size']['x']/0x2-(_0xb4b9b1['pos']['x']+_0xb4b9b1['size']['x']/0x2);
_0xb4b9b1=this['pos']['y']+this['size']['y']/0x2-(_0xb4b9b1['pos']['y']+_0xb4b9b1['size']['y']/0x2);
return Math['sqrt'](_0x191ea5*_0x191ea5+_0xb4b9b1*_0xb4b9b1);

},'angleTo':function(_0x3501d5){
return Math['atan2'](_0x3501d5['pos']['y']+_0x3501d5['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x3501d5['pos']['x']+_0x3501d5['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x261b2,_0x29cf5e){
_0x261b2['checkAgainst']&_0x29cf5e['type']&&_0x261b2['check'](_0x29cf5e);
_0x29cf5e['checkAgainst']&_0x261b2['type']&&_0x29cf5e['check'](_0x261b2);
_0x261b2['collides']&&_0x29cf5e['collides']&&_0x261b2['collides']+_0x29cf5e['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x261b2,_0x29cf5e);

};
ig['Entity']['solveCollision']=function(_0x3c04c7,_0x14167e){
var _0x3d9a5d=null;
if(_0x3c04c7['collides']==ig['Entity']['COLLIDES']['LITE']||_0x14167e['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x3d9a5d=_0x3c04c7;
else if(_0x14167e['collides']==ig['Entity']['COLLIDES']['LITE']||_0x3c04c7['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x3d9a5d=_0x14167e;
_0x3c04c7['last']['x']+_0x3c04c7['size']['x']>_0x14167e['last']['x']&&_0x3c04c7['last']['x']<_0x14167e['last']['x']+_0x14167e['size']['x']?(_0x3c04c7['last']['y']<_0x14167e['last']['y']?ig['Entity']['seperateOnYAxis'](_0x3c04c7,_0x14167e,_0x3d9a5d):ig['Entity']['seperateOnYAxis'](_0x14167e,_0x3c04c7,_0x3d9a5d),_0x3c04c7['collideWith'](_0x14167e,'y'),_0x14167e['collideWith'](_0x3c04c7,'y')):_0x3c04c7['last']['y']+_0x3c04c7['size']['y']>_0x14167e['last']['y']&&_0x3c04c7['last']['y']<_0x14167e['last']['y']+_0x14167e['size']['y']&&(_0x3c04c7['last']['x']<_0x14167e['last']['x']?ig['Entity']['seperateOnXAxis'](_0x3c04c7,_0x14167e,_0x3d9a5d):ig['Entity']['seperateOnXAxis'](_0x14167e,_0x3c04c7,_0x3d9a5d),_0x3c04c7['collideWith'](_0x14167e,'x'),_0x14167e['collideWith'](_0x3c04c7,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x50f875,_0x224e56,_0x495606){
var _0x2c4a28=_0x50f875['pos']['x']+_0x50f875['size']['x']-_0x224e56['pos']['x'];
_0x495606?(_0x495606['vel']['x']=-_0x495606['vel']['x']*_0x495606['bounciness']+(_0x50f875===_0x495606?_0x224e56:_0x50f875)['vel']['x'],_0x224e56=ig['game']['collisionMap']['trace'](_0x495606['pos']['x'],_0x495606['pos']['y'],_0x495606==_0x50f875?-_0x2c4a28:_0x2c4a28,0x0,_0x495606['size']['x'],_0x495606['size']['y']),_0x495606['pos']['x']=_0x224e56['pos']['x']):(_0x495606=(_0x50f875['vel']['x']-_0x224e56['vel']['x'])/0x2,_0x50f875['vel']['x']=-_0x495606,_0x224e56['vel']['x']=_0x495606,_0x495606=ig['game']['collisionMap']['trace'](_0x50f875['pos']['x'],_0x50f875['pos']['y'],-_0x2c4a28/0x2,0x0,_0x50f875['size']['x'],_0x50f875['size']['y']),_0x50f875['pos']['x']=Math['floor'](_0x495606['pos']['x']),_0x50f875=ig['game']['collisionMap']['trace'](_0x224e56['pos']['x'],_0x224e56['pos']['y'],_0x2c4a28/0x2,0x0,_0x224e56['size']['x'],_0x224e56['size']['y']),_0x224e56['pos']['x']=Math['ceil'](_0x50f875['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x3bcf16,_0x5001ba,_0xdf6f0){
var _0x51e61d=_0x3bcf16['pos']['y']+_0x3bcf16['size']['y']-_0x5001ba['pos']['y'];
if(_0xdf6f0){
_0x5001ba=_0x3bcf16===_0xdf6f0?_0x5001ba:_0x3bcf16;
_0xdf6f0['vel']['y']=-_0xdf6f0['vel']['y']*_0xdf6f0['bounciness']+_0x5001ba['vel']['y'];
var _0xd9174e=0x0;
_0xdf6f0==_0x3bcf16&&Math['abs'](_0xdf6f0['vel']['y']-_0x5001ba['vel']['y'])<_0xdf6f0['minBounceVelocity']&&(_0xdf6f0['standing']=!0x0,_0xd9174e=_0x5001ba['vel']['x']*ig['system']['tick']);
_0x3bcf16=ig['game']['collisionMap']['trace'](_0xdf6f0['pos']['x'],_0xdf6f0['pos']['y'],_0xd9174e,_0xdf6f0==_0x3bcf16?-_0x51e61d:_0x51e61d,_0xdf6f0['size']['x'],_0xdf6f0['size']['y']);
_0xdf6f0['pos']['y']=_0x3bcf16['pos']['y'];
_0xdf6f0['pos']['x']=_0x3bcf16['pos']['x'];

}else ig['game']['gravity']&&(_0x5001ba['standing']||0x0<_0x3bcf16['vel']['y'])?(_0xdf6f0=ig['game']['collisionMap']['trace'](_0x3bcf16['pos']['x'],_0x3bcf16['pos']['y'],0x0,-(_0x3bcf16['pos']['y']+_0x3bcf16['size']['y']-_0x5001ba['pos']['y']),_0x3bcf16['size']['x'],_0x3bcf16['size']['y']),_0x3bcf16['pos']['y']=_0xdf6f0['pos']['y'],0x0<_0x3bcf16['bounciness']&&_0x3bcf16['vel']['y']>_0x3bcf16['minBounceVelocity']?_0x3bcf16['vel']['y']*=-_0x3bcf16['bounciness']:(_0x3bcf16['standing']=!0x0,_0x3bcf16['vel']['y']=0x0)):(_0xdf6f0=(_0x3bcf16['vel']['y']-_0x5001ba['vel']['y'])/0x2,_0x3bcf16['vel']['y']=-_0xdf6f0,_0x5001ba['vel']['y']=_0xdf6f0,_0xd9174e=_0x5001ba['vel']['x']*ig['system']['tick'],_0xdf6f0=ig['game']['collisionMap']['trace'](_0x3bcf16['pos']['x'],_0x3bcf16['pos']['y'],_0xd9174e,-_0x51e61d/0x2,_0x3bcf16['size']['x'],_0x3bcf16['size']['y']),_0x3bcf16['pos']['y']=_0xdf6f0['pos']['y'],_0x3bcf16=ig['game']['collisionMap']['trace'](_0x5001ba['pos']['x'],_0x5001ba['pos']['y'],0x0,_0x51e61d/0x2,_0x5001ba['size']['x'],_0x5001ba['size']['y']),_0x5001ba['pos']['y']=_0x3bcf16['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x4ad05a,_0x8dcd1e){
this['tilesize']=_0x4ad05a;
this['data']=_0x8dcd1e;
this['height']=_0x8dcd1e['length'];
this['width']=_0x8dcd1e[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x2ac2f6,_0x5e359b){
var _0x404751=Math['floor'](_0x2ac2f6/this['tilesize']),_0x44b6b4=Math['floor'](_0x5e359b/this['tilesize']);
return 0x0<=_0x404751&&_0x404751<this['width']&&0x0<=_0x44b6b4&&_0x44b6b4<this['height']?this['data'][_0x44b6b4][_0x404751]:0x0;

},'setTile':function(_0x5d1f20,_0x231e6b,_0x934c29){
_0x5d1f20=Math['floor'](_0x5d1f20/this['tilesize']);
_0x231e6b=Math['floor'](_0x231e6b/this['tilesize']);
0x0<=_0x5d1f20&&_0x5d1f20<this['width']&&0x0<=_0x231e6b&&_0x231e6b<this['height']&&(this['data'][_0x231e6b][_0x5d1f20]=_0x934c29);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0xd40aaf,_0x41f805,_0xf5d652){
this['parent'](_0xd40aaf,_0x41f805);
this['tiledef']=_0xf5d652||ig['CollisionMap']['defaultTileDef'];
for(var _0x904c84 in this['tiledef'])_0x904c84|0x0>this['lastSlope']&&(this['lastSlope']=_0x904c84|0x0);

},'trace':function(_0x7bb594,_0x3c7a7c,_0x477676,_0x2d04ef,_0x2c8ae2,_0x5bed74){
var _0x595426={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x7bb594,'y':_0x3c7a7c
},'tile':{
'x':0x0,'y':0x0
}
},_0x2b9ce3=Math['ceil'](Math['max'](Math['abs'](_0x477676),Math['abs'](_0x2d04ef))/this['tilesize']);
if(0x1<_0x2b9ce3)for(var _0x7b8c90=_0x477676/_0x2b9ce3,_0x46a699=_0x2d04ef/_0x2b9ce3,_0x5d3c2b=0x0;
_0x5d3c2b<_0x2b9ce3&&(_0x7b8c90||_0x46a699)&&!(this['_traceStep'](_0x595426,_0x7bb594,_0x3c7a7c,_0x7b8c90,_0x46a699,_0x2c8ae2,_0x5bed74,_0x477676,_0x2d04ef,_0x5d3c2b),_0x7bb594=_0x595426['pos']['x'],_0x3c7a7c=_0x595426['pos']['y'],_0x595426['collision']['x']&&(_0x477676=_0x7b8c90=0x0),_0x595426['collision']['y']&&(_0x2d04ef=_0x46a699=0x0),_0x595426['collision']['slope']);
_0x5d3c2b++);
else this['_traceStep'](_0x595426,_0x7bb594,_0x3c7a7c,_0x477676,_0x2d04ef,_0x2c8ae2,_0x5bed74,_0x477676,_0x2d04ef,0x0);
return _0x595426;

},'_traceStep':function(_0x57ffa7,_0x25ce67,_0x45f00e,_0x219b02,_0x448a75,_0xea261f,_0x1e5972,_0x94d82b,_0x3a04c3,_0x5af4f8){
_0x57ffa7['pos']['x']+=_0x219b02;
_0x57ffa7['pos']['y']+=_0x448a75;
var _0x4be3fd=0x0;
if(_0x219b02){
var _0x51efd2=0x0<_0x219b02?_0xea261f:0x0,_0x2bd9eb=0x0>_0x219b02?this['tilesize']:0x0,_0x4be3fd=Math['max'](Math['floor'](_0x45f00e/this['tilesize']),0x0),_0x227f5c=Math['min'](Math['ceil']((_0x45f00e+_0x1e5972)/this['tilesize']),this['height']);
_0x219b02=Math['floor']((_0x57ffa7['pos']['x']+_0x51efd2)/this['tilesize']);
var _0x1fde01=Math['floor']((_0x25ce67+_0x51efd2)/this['tilesize']);
if(0x0<_0x5af4f8||_0x219b02==_0x1fde01||0x0>_0x1fde01||_0x1fde01>=this['width'])_0x1fde01=-0x1;
if(0x0<=_0x219b02&&_0x219b02<this['width'])for(var _0xee773=_0x4be3fd;
_0xee773<_0x227f5c&&!(-0x1!=_0x1fde01&&(_0x4be3fd=this['data'][_0xee773][_0x1fde01],0x1<_0x4be3fd&&_0x4be3fd<=this['lastSlope']&&this['_checkTileDef'](_0x57ffa7,_0x4be3fd,_0x25ce67,_0x45f00e,_0x94d82b,_0x3a04c3,_0xea261f,_0x1e5972,_0x1fde01,_0xee773)));
_0xee773++)if(_0x4be3fd=this['data'][_0xee773][_0x219b02],0x1==_0x4be3fd||_0x4be3fd>this['lastSlope']||0x1<_0x4be3fd&&this['_checkTileDef'](_0x57ffa7,_0x4be3fd,_0x25ce67,_0x45f00e,_0x94d82b,_0x3a04c3,_0xea261f,_0x1e5972,_0x219b02,_0xee773)){
if(0x1<_0x4be3fd&&_0x4be3fd<=this['lastSlope']&&_0x57ffa7['collision']['slope'])break;
_0x57ffa7['collision']['x']=!0x0;
_0x57ffa7['tile']['x']=_0x4be3fd;
_0x25ce67=_0x57ffa7['pos']['x']=_0x219b02*this['tilesize']-_0x51efd2+_0x2bd9eb;
_0x94d82b=0x0;
break;

}
}if(_0x448a75){
_0x51efd2=0x0<_0x448a75?_0x1e5972:0x0;
_0x448a75=0x0>_0x448a75?this['tilesize']:0x0;
_0x4be3fd=Math['max'](Math['floor'](_0x57ffa7['pos']['x']/this['tilesize']),0x0);
_0x2bd9eb=Math['min'](Math['ceil']((_0x57ffa7['pos']['x']+_0xea261f)/this['tilesize']),this['width']);
_0xee773=Math['floor']((_0x57ffa7['pos']['y']+_0x51efd2)/this['tilesize']);
_0x227f5c=Math['floor']((_0x45f00e+_0x51efd2)/this['tilesize']);
if(0x0<_0x5af4f8||_0xee773==_0x227f5c||0x0>_0x227f5c||_0x227f5c>=this['height'])_0x227f5c=-0x1;
if(0x0<=_0xee773&&_0xee773<this['height'])for(_0x219b02=_0x4be3fd;
_0x219b02<_0x2bd9eb&&!(-0x1!=_0x227f5c&&(_0x4be3fd=this['data'][_0x227f5c][_0x219b02],0x1<_0x4be3fd&&_0x4be3fd<=this['lastSlope']&&this['_checkTileDef'](_0x57ffa7,_0x4be3fd,_0x25ce67,_0x45f00e,_0x94d82b,_0x3a04c3,_0xea261f,_0x1e5972,_0x219b02,_0x227f5c)));
_0x219b02++)if(_0x4be3fd=this['data'][_0xee773][_0x219b02],0x1==_0x4be3fd||_0x4be3fd>this['lastSlope']||0x1<_0x4be3fd&&this['_checkTileDef'](_0x57ffa7,_0x4be3fd,_0x25ce67,_0x45f00e,_0x94d82b,_0x3a04c3,_0xea261f,_0x1e5972,_0x219b02,_0xee773)){
if(0x1<_0x4be3fd&&_0x4be3fd<=this['lastSlope']&&_0x57ffa7['collision']['slope'])break;
_0x57ffa7['collision']['y']=!0x0;
_0x57ffa7['tile']['y']=_0x4be3fd;
_0x57ffa7['pos']['y']=_0xee773*this['tilesize']-_0x51efd2+_0x448a75;
break;

}
}
},'_checkTileDef':function(_0x5463e6,_0x35c6eb,_0x37768a,_0x4850de,_0x2368cb,_0x2b61fb,_0x560a0b,_0x3dba14,_0x4acea9,_0x26df02){
var _0x1e951b=this['tiledef'][_0x35c6eb];
if(!_0x1e951b)return!0x1;
_0x35c6eb=(_0x1e951b[0x2]-_0x1e951b[0x0])*this['tilesize'];
var _0x23e780=(_0x1e951b[0x3]-_0x1e951b[0x1])*this['tilesize'],_0x3ff57b=_0x1e951b[0x4];
_0x560a0b=_0x37768a+_0x2368cb+(0x0>_0x23e780?_0x560a0b:0x0)-(_0x4acea9+_0x1e951b[0x0])*this['tilesize'];
_0x3dba14=_0x4850de+_0x2b61fb+(0x0<_0x35c6eb?_0x3dba14:0x0)-(_0x26df02+_0x1e951b[0x1])*this['tilesize'];
if(0x0<_0x35c6eb*_0x3dba14-_0x23e780*_0x560a0b){
if(0x0>_0x2368cb*-_0x23e780+_0x2b61fb*_0x35c6eb)return _0x3ff57b;
_0x4acea9=Math['sqrt'](_0x35c6eb*_0x35c6eb+_0x23e780*_0x23e780);
_0x26df02=_0x23e780/_0x4acea9;
_0x4acea9=-_0x35c6eb/_0x4acea9;
var _0x4ff683=_0x560a0b*_0x26df02+_0x3dba14*_0x4acea9,_0x1e951b=_0x26df02*_0x4ff683,_0x4ff683=_0x4acea9*_0x4ff683;
if(_0x1e951b*_0x1e951b+_0x4ff683*_0x4ff683>=_0x2368cb*_0x2368cb+_0x2b61fb*_0x2b61fb)return _0x3ff57b||0.5>_0x35c6eb*(_0x3dba14-_0x2b61fb)-_0x23e780*(_0x560a0b-_0x2368cb);
_0x5463e6['pos']['x']=_0x37768a+_0x2368cb-_0x1e951b;
_0x5463e6['pos']['y']=_0x4850de+_0x2b61fb-_0x4ff683;
_0x5463e6['collision']['slope']={
'x':_0x35c6eb,'y':_0x23e780,'nx':_0x26df02,'ny':_0x4acea9
};
return!0x0;

}return!0x1;

}
});
var _0x4b2e05=0x1/0x3,_0x515c7b=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x515c7b,!0x0],6:[0x0,_0x515c7b,0x1,_0x4b2e05,!0x0],7:[0x0,_0x4b2e05,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x515c7b,0x1,0x1,0x0,!0x0],43:[_0x4b2e05,0x1,_0x515c7b,0x0,!0x0],54:[0x0,0x1,_0x4b2e05,0x0,!0x0],27:[0x0,0x0,0x1,_0x4b2e05,!0x0],28:[0x0,_0x4b2e05,0x1,_0x515c7b,!0x0],29:[0x0,_0x515c7b,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x4b2e05,0x1,!0x0],44:[_0x4b2e05,0x0,_0x515c7b,0x1,!0x0],55:[_0x515c7b,0x0,0x1,0x1,!0x0],16:[0x1,_0x4b2e05,0x0,0x0,!0x0],17:[0x1,_0x515c7b,0x0,_0x4b2e05,!0x0],18:[0x1,0x1,0x0,_0x515c7b,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x4b2e05,0x1,0x0,0x0,!0x0],41:[_0x515c7b,0x1,_0x4b2e05,0x0,!0x0],52:[0x1,0x1,_0x515c7b,0x0,!0x0],38:[0x1,_0x515c7b,0x0,0x1,!0x0],39:[0x1,_0x4b2e05,0x0,_0x515c7b,!0x0],40:[0x1,0x0,0x0,_0x4b2e05,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x515c7b,0x1,!0x0],42:[_0x515c7b,0x0,_0x4b2e05,0x1,!0x0],53:[_0x4b2e05,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x448782,_0xda029f,_0x147065,_0x307a76){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x448782+_0x147065,'y':_0xda029f+_0x307a76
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

},'init':function(_0xfcfa05,_0x207ebb,_0x1f8499){
this['parent'](_0xfcfa05,_0x207ebb);
this['setTileset'](_0x1f8499);

},'setTileset':function(_0x2dcb61){
this['tilesetName']=_0x2dcb61 instanceof ig['Image']?_0x2dcb61['path']:_0x2dcb61;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x25052f,_0x3d4abc){
this['scroll']['x']=_0x25052f/this['distance'];
this['scroll']['y']=_0x3d4abc/this['distance'];

},'preRenderMapToChunks':function(){
var _0x554a01=this['width']*this['tilesize']*ig['system']['scale'],_0x4eb087=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x554a01,_0x4eb087),this['chunkSize']);
var _0x11cca6=Math['ceil'](_0x554a01/this['chunkSize']),_0x549218=Math['ceil'](_0x4eb087/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x264ce6=0x0;
_0x264ce6<_0x549218;
_0x264ce6++){
this['preRenderedChunks'][_0x264ce6]=[];
for(var _0x2d23d5=0x0;
_0x2d23d5<_0x11cca6;
_0x2d23d5++)this['preRenderedChunks'][_0x264ce6][_0x2d23d5]=this['preRenderChunk'](_0x2d23d5,_0x264ce6,_0x2d23d5==_0x11cca6-0x1?_0x554a01-_0x2d23d5*this['chunkSize']:this['chunkSize'],_0x264ce6==_0x549218-0x1?_0x4eb087-_0x264ce6*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x3be195,_0x5d6696,_0x32a62,_0x117856){
var _0x39c14b=_0x32a62/this['tilesize']/ ig['system']['scale']+0x1,_0x293258=_0x117856/this['tilesize']/ ig['system']['scale']+0x1,_0x700f8c=_0x3be195*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x547174=_0x5d6696*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x3be195=Math['floor'](_0x3be195*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x5d6696=Math['floor'](_0x5d6696*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x48bd9c=ig['$new']('canvas');
_0x48bd9c['width']=_0x32a62;
_0x48bd9c['height']=_0x117856;
_0x48bd9c['retinaResolutionEnabled']=!0x1;
_0x117856=_0x48bd9c['getContext']('2d');
ig['System']['scaleMode'](_0x48bd9c,_0x117856);
_0x32a62=ig['system']['context'];
ig['system']['context']=_0x117856;
for(_0x117856=0x0;
_0x117856<_0x39c14b;
_0x117856++)for(var _0x539eef=0x0;
_0x539eef<_0x293258;
_0x539eef++)if(_0x117856+_0x3be195<this['width']&&_0x539eef+_0x5d6696<this['height']){
var _0x1f78e0=this['data'][_0x539eef+_0x5d6696][_0x117856+_0x3be195];
_0x1f78e0&&this['tiles']['drawTile'](_0x117856*this['tilesize']-_0x700f8c,_0x539eef*this['tilesize']-_0x547174,_0x1f78e0-0x1,this['tilesize']);

}ig['system']['context']=_0x32a62;
return _0x48bd9c;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x92a05e=ig['system']['getDrawPos'](this['scroll']['x']),_0x2d1b2b=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0xa2f5b6=this['width']*this['tilesize']*ig['system']['scale'],_0x92a05e=(_0x92a05e%_0xa2f5b6+_0xa2f5b6)%_0xa2f5b6,_0xa2f5b6=this['height']*this['tilesize']*ig['system']['scale'],_0x2d1b2b=(_0x2d1b2b%_0xa2f5b6+_0xa2f5b6)%_0xa2f5b6;
var _0xa2f5b6=Math['max'](Math['floor'](_0x92a05e/this['chunkSize']),0x0),_0x378768=Math['max'](Math['floor'](_0x2d1b2b/this['chunkSize']),0x0),_0x1cdf43=Math['ceil']((_0x92a05e+ig['system']['realWidth'])/this['chunkSize']),_0x305182=Math['ceil']((_0x2d1b2b+ig['system']['realHeight'])/this['chunkSize']),_0x4699e5=this['preRenderedChunks'][0x0]['length'],_0x159de6=this['preRenderedChunks']['length'];
this['repeat']||(_0x1cdf43=Math['min'](_0x1cdf43,_0x4699e5),_0x305182=Math['min'](_0x305182,_0x159de6));
for(var _0x4fa936=0x0;
_0x378768<_0x305182;
_0x378768++){
for(var _0x33dd52=0x0,_0x3093db=_0xa2f5b6;
_0x3093db<_0x1cdf43;
_0x3093db++){
var _0x1ff102=this['preRenderedChunks'][_0x378768%_0x159de6][_0x3093db%_0x4699e5],_0x47ff77=-_0x92a05e+_0x3093db*this['chunkSize']-_0x33dd52,_0x3c1c45=-_0x2d1b2b+_0x378768*this['chunkSize']-_0x4fa936;
ig['system']['context']['drawImage'](_0x1ff102,_0x47ff77,_0x3c1c45);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x47ff77,_0x3c1c45,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x1ff102['width']<this['chunkSize']&&_0x47ff77+_0x1ff102['width']<ig['system']['realWidth']&&(_0x33dd52+=this['chunkSize']-_0x1ff102['width'],_0x1cdf43++);

}this['repeat']&&_0x1ff102['height']<this['chunkSize']&&_0x3c1c45+_0x1ff102['height']<ig['system']['realHeight']&&(_0x4fa936+=this['chunkSize']-_0x1ff102['height'],_0x305182++);

}
},'drawTiled':function(){
for(var _0x35f7c4=0x0,_0x290b37=null,_0x497a6=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x2d29ff=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x210c46=this['scroll']['x']%this['tilesize'],_0x226a7c=this['scroll']['y']%this['tilesize'],_0x3c5660=-_0x210c46-this['tilesize'],_0x210c46=ig['system']['width']+this['tilesize']-_0x210c46,_0x5a2a9f=ig['system']['height']+this['tilesize']-_0x226a7c,_0x44c107=-0x1,_0x226a7c=-_0x226a7c-this['tilesize'];
_0x226a7c<_0x5a2a9f;
_0x44c107++,_0x226a7c+=this['tilesize']){
var _0x121d64=_0x44c107+_0x2d29ff;
if(_0x121d64>=this['height']||0x0>_0x121d64){
if(!this['repeat'])continue;
_0x121d64=(_0x121d64%this['height']+this['height'])%this['height'];

}for(var _0x1ae17f=-0x1,_0x5e47ce=_0x3c5660;
_0x5e47ce<_0x210c46;
_0x1ae17f++,_0x5e47ce+=this['tilesize']){
_0x35f7c4=_0x1ae17f+_0x497a6;
if(_0x35f7c4>=this['width']||0x0>_0x35f7c4){
if(!this['repeat'])continue;
_0x35f7c4=(_0x35f7c4%this['width']+this['width'])%this['width'];

}if(_0x35f7c4=this['data'][_0x121d64][_0x35f7c4])(_0x290b37=this['anims'][_0x35f7c4-0x1])?_0x290b37['draw'](_0x5e47ce,_0x226a7c):this['tiles']['drawTile'](_0x5e47ce,_0x226a7c,_0x35f7c4-0x1,this['tilesize']);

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

},'loadLevel':function(_0x581a08){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x4bccdd=0x0;
_0x4bccdd<_0x581a08['entities']['length'];
_0x4bccdd++){
var _0x47d8c6=_0x581a08['entities'][_0x4bccdd];
this['spawnEntity'](_0x47d8c6['type'],_0x47d8c6['x'],_0x47d8c6['y'],_0x47d8c6['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x4bccdd=0x0;
_0x4bccdd<_0x581a08['layer']['length'];
_0x4bccdd++)if(_0x47d8c6=_0x581a08['layer'][_0x4bccdd],'collision'==_0x47d8c6['name'])this['collisionMap']=new ig['CollisionMap'](_0x47d8c6['tilesize'],_0x47d8c6['data']);
else{
var _0xfce85d=new ig['BackgroundMap'](_0x47d8c6['tilesize'],_0x47d8c6['data'],_0x47d8c6['tilesetName']);
_0xfce85d['anims']=this['backgroundAnims'][_0x47d8c6['tilesetName']]||{

};
_0xfce85d['repeat']=_0x47d8c6['repeat'];
_0xfce85d['distance']=_0x47d8c6['distance'];
_0xfce85d['foreground']=!!_0x47d8c6['foreground'];
_0xfce85d['preRender']=!!_0x47d8c6['preRender'];
_0xfce85d['name']=_0x47d8c6['name'];
this['backgroundMaps']['push'](_0xfce85d);

}for(_0x4bccdd=0x0;
_0x4bccdd<this['entities']['length'];
_0x4bccdd++)this['entities'][_0x4bccdd]['ready']();

},'loadLevelDeferred':function(_0x51debe){
this['_levelToLoad']=_0x51debe;

},'getMapByName':function(_0x45f026){
if('collision'==_0x45f026)return this['collisionMap'];
for(var _0x3b39e5=0x0;
_0x3b39e5<this['backgroundMaps']['length'];
_0x3b39e5++)if(this['backgroundMaps'][_0x3b39e5]['name']==_0x45f026)return this['backgroundMaps'][_0x3b39e5];
return null;

},'getEntityByName':function(_0x241332){
return this['namedEntities'][_0x241332];

},'getEntitiesByType':function(_0x2631ed){
_0x2631ed='string'===typeof _0x2631ed?ig['global'][_0x2631ed]:_0x2631ed;
for(var _0x561a54=[],_0x395c52=0x0;
_0x395c52<this['entities']['length'];
_0x395c52++){
var _0x6f1333=this['entities'][_0x395c52];
_0x6f1333 instanceof _0x2631ed&&!_0x6f1333['_killed']&&_0x561a54['push'](_0x6f1333);

}return _0x561a54;

},'spawnEntity':function(_0x3a38e7,_0x4d5ed9,_0x3510c7,_0x149b56){
var _0x4f3056='string'===typeof _0x3a38e7?ig['global'][_0x3a38e7]:_0x3a38e7;
if(!_0x4f3056)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x3a38e7;
_0x3a38e7=new _0x4f3056(_0x4d5ed9,_0x3510c7,_0x149b56||{

});
this['entities']['push'](_0x3a38e7);
_0x3a38e7['name']&&(this['namedEntities'][_0x3a38e7['name']]=_0x3a38e7);
return _0x3a38e7;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x591c97){
_0x591c97['name']&&delete this['namedEntities'][_0x591c97['name']];
_0x591c97['_killed']=!0x0;
_0x591c97['type']=ig['Entity']['TYPE']['NONE'];
_0x591c97['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x591c97['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x591c97);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x41f311=0x0;
_0x41f311<this['_deferredKill']['length'];
_0x41f311++)this['_deferredKill'][_0x41f311]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x41f311]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x449cce in this['backgroundAnims']){
var _0x41f311=this['backgroundAnims'][_0x449cce],_0x5611fa;
for(_0x5611fa in _0x41f311)_0x41f311[_0x5611fa]['update']();

}
},'updateEntities':function(){
for(var _0x2bca6a=0x0;
_0x2bca6a<this['entities']['length'];
_0x2bca6a++){
var _0x7ed99d=this['entities'][_0x2bca6a];
_0x7ed99d['_killed']||_0x7ed99d['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x489df6;
for(_0x489df6=0x0;
_0x489df6<this['backgroundMaps']['length'];
_0x489df6++){
var _0x429689=this['backgroundMaps'][_0x489df6];
if(_0x429689['foreground'])break;
_0x429689['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x429689['draw']();

}this['drawEntities']();
for(_0x489df6;
_0x489df6<this['backgroundMaps']['length'];
_0x489df6++)_0x429689=this['backgroundMaps'][_0x489df6],_0x429689['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x429689['draw']();

},'drawEntities':function(){
for(var _0x3d93b9=0x0;
_0x3d93b9<this['entities']['length'];
_0x3d93b9++)this['entities'][_0x3d93b9]['draw']();

},'checkEntities':function(){
for(var _0x223368={

},_0x23922e=0x0;
_0x23922e<this['entities']['length'];
_0x23922e++){
var _0x465974=this['entities'][_0x23922e];
if(!(_0x465974['type']==ig['Entity']['TYPE']['NONE']&&_0x465974['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x465974['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x5bd862={

},_0x32f016=Math['floor'](_0x465974['pos']['y']/this['cellSize']),_0x5dc8cf=Math['floor']((_0x465974['pos']['x']+_0x465974['size']['x'])/this['cellSize'])+0x1,_0x5d0313=Math['floor']((_0x465974['pos']['y']+_0x465974['size']['y'])/this['cellSize'])+0x1,_0x11fd5b=Math['floor'](_0x465974['pos']['x']/this['cellSize']);
_0x11fd5b<_0x5dc8cf;
_0x11fd5b++)for(var _0x4b7865=_0x32f016;
_0x4b7865<_0x5d0313;
_0x4b7865++)if(_0x223368[_0x11fd5b])if(_0x223368[_0x11fd5b][_0x4b7865]){
for(var _0x53e6b0=_0x223368[_0x11fd5b][_0x4b7865],_0x114a3d=0x0;
_0x114a3d<_0x53e6b0['length'];
_0x114a3d++)_0x465974['touches'](_0x53e6b0[_0x114a3d])&&!_0x5bd862[_0x53e6b0[_0x114a3d]['id']]&&(_0x5bd862[_0x53e6b0[_0x114a3d]['id']]=!0x0,ig['Entity']['checkPair'](_0x465974,_0x53e6b0[_0x114a3d]));
_0x53e6b0['push'](_0x465974);

}else _0x223368[_0x11fd5b][_0x4b7865]=[_0x465974];
else _0x223368[_0x11fd5b]={

},_0x223368[_0x11fd5b][_0x4b7865]=[_0x465974];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x35902a,_0x194dc3){
return _0x35902a['zIndex']-_0x194dc3['zIndex'];

},'POS_X':function(_0x5c3c06,_0x70cd38){
return _0x5c3c06['pos']['x']+_0x5c3c06['size']['x']-(_0x70cd38['pos']['x']+_0x70cd38['size']['x']);

},'POS_Y':function(_0x5aeb96,_0x4c58fb){
return _0x5aeb96['pos']['y']+_0x5aeb96['size']['y']-(_0x4c58fb['pos']['y']+_0x4c58fb['size']['y']);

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
'CRISP':function(_0x3df43d,_0x162f5a){
_0x162f5a['imageSmoothingEnabled']=_0x162f5a['msImageSmoothingEnabled']=_0x162f5a['mozImageSmoothingEnabled']=_0x162f5a['oImageSmoothingEnabled']=!0x1;
_0x3df43d['style']['imageRendering']='-moz-crisp-edges';
_0x3df43d['style']['imageRendering']='-o-crisp-edges';
_0x3df43d['style']['imageRendering']='-webkit-optimize-contrast';
_0x3df43d['style']['imageRendering']='crisp-edges';
_0x3df43d['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x858867,_0x4b5937){
_0x4b5937['imageSmoothingEnabled']=_0x4b5937['msImageSmoothingEnabled']=_0x4b5937['mozImageSmoothingEnabled']=_0x4b5937['oImageSmoothingEnabled']=!0x0;
_0x858867['style']['imageRendering']='';
_0x858867['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x41a262=!0x1;
try{
_0x41a262=window['self']!==window['top'],!0x1===_0x41a262&&(_0x41a262=0x0<window['frames']['length']);

}catch(_0x2b20cf){
_0x41a262=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x41a921){
var _0x544f02=_0x41a921['target']['tagName'];
if(!('INPUT'==_0x544f02||'TEXTAREA'==_0x544f02))if(_0x544f02='keydown'==_0x41a921['type']?_0x41a921['keyCode']:0x2==_0x41a921['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x41a262&&0x0>_0x544f02&&window['focus'](),('touchstart'==_0x41a921['type']||'mousedown'==_0x41a921['type'])&&this['mousemove'](_0x41a921),_0x544f02=this['bindings'][_0x544f02])this['actions'][_0x544f02]=!0x0,this['locks'][_0x544f02]||(this['presses'][_0x544f02]=!0x0,this['locks'][_0x544f02]=!0x0),_0x41a921['stopPropagation'](),_0x41a921['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x1e61e0){
var _0x8a947e=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x15afe2={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x15afe2=ig['system']['canvas']['getBoundingClientRect']());
_0x1e61e0=_0x1e61e0['touches']?_0x1e61e0['touches'][0x0]:_0x1e61e0;
this['mouse']['x']=(_0x1e61e0['clientX']-_0x15afe2['left'])/_0x8a947e;
this['mouse']['y']=(_0x1e61e0['clientY']-_0x15afe2['top'])/_0x8a947e;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2157db){

}
},'keyup':function(_0x279425){
var _0x217e25=_0x279425['target']['tagName'];
if(!('INPUT'==_0x217e25||'TEXTAREA'==_0x217e25))if(_0x217e25=this['bindings']['keyup'==_0x279425['type']?_0x279425['keyCode']:0x2==_0x279425['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x217e25]=!0x0;
_0x279425['stopPropagation']();
_0x279425['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x381c1e){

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
'name':'gotham','source':'media/fonts/gotham'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x3fe883=document['createElement']('style');
_0x3fe883['type']='text/css';
for(var _0x27fbe0='',_0x15892c=0x0;
_0x15892c<this['fonts']['length'];
_0x15892c++)var _0x3f11b4=this['fonts'][_0x15892c],_0x27fbe0=_0x27fbe0+('@font-face\x20{
font-family:\x20\x27'+_0x3f11b4['name']+'\x27;
src:\x20url(\x27'+_0x3f11b4['source']+'.eot\x27);
src:\x20url(\x27'+_0x3f11b4['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x3f11b4['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x3f11b4['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x3f11b4['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x3f11b4['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x3fe883['appendChild'](document['createTextNode'](_0x27fbe0));
document['head']['appendChild'](_0x3fe883);

}
},'isValid':function(){
for(var _0xba7a2a=0x0;
_0xba7a2a<this['fonts']['length'];
_0xba7a2a++)if(!this['_isValidName'](this['fonts'][_0xba7a2a]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x2a91f8){
return-0x1==_0x2a91f8['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x3b5c7e,_0x3e8b67){
this['onload']=_0x3b5c7e;
this['onerror']=_0x3e8b67;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x3b1774=[],_0x15817a=0x0;
_0x15817a<this['fontInfo']['fonts']['length'];
_0x15817a++){
var _0x197e10=new FontFaceObserver(this['fontInfo']['fonts'][_0x15817a]['name']);
_0x3b1774['push'](_0x197e10['load']());

}Promise['all'](_0x3b1774)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x552d6e,_0x212488,_0x31fd1c,_0x55893a){
if(this['JQUERYAVAILABLE'])_0x552d6e['on'](_0x212488,_0x31fd1c);
else _0x552d6e['addEventListener'](_0x212488,_0x31fd1c,_0x55893a);

},'create':function(_0x190858){
return this['JQUERYAVAILABLE']?$('<'+_0x190858+'>'):ig['$new'](_0x190858);

},'getElementByClass':function(_0xe60674){
return this['JQUERYAVAILABLE']?$('.'+_0xe60674):document['getElementsByClassName'](_0xe60674);

},'getElementById':function(_0x3d4e0f){
return this['JQUERYAVAILABLE']?0x0<$(_0x3d4e0f)['length']?$(_0x3d4e0f):null:ig['$'](_0x3d4e0f);

},'appendChild':function(_0x33567f,_0xad129e){
this['JQUERYAVAILABLE']?_0x33567f['append'](_0xad129e):_0x33567f['appendChild'](_0xad129e);

},'appendToBody':function(_0x2f01ba){
this['JQUERYAVAILABLE']?$('body')['append'](_0x2f01ba):document['body']['appendChild'](_0x2f01ba);

},'resize':function(_0x23efe9,_0x579b04,_0x19cc37){
if(this['JQUERYAVAILABLE'])_0x23efe9['width'](_0x579b04['toFixed'](0x2)),_0x23efe9['height'](_0x19cc37['toFixed'](0x2));
else{
var _0x5e2c0c=_0x23efe9['style']['visibility'];
_0x579b04='width:'+_0x579b04['toFixed'](0x2)+'px;
\x20height:'+_0x19cc37['toFixed'](0x2)+'px;
';
this['attr'](_0x23efe9,'style',_0x579b04);
_0x23efe9['style']['visibility']=_0x5e2c0c;

}
},'resizeOffsetLeft':function(_0x198f3f,_0xaf6926,_0xa43c2b,_0x2df0a7){
if(this['JQUERYAVAILABLE'])_0x198f3f['width'](_0xaf6926['toFixed'](0x2)),_0x198f3f['height'](_0xa43c2b['toFixed'](0x2)),_0x198f3f['css']('left',_0x2df0a7);
else{
var _0x345737=_0x198f3f['style']['visibility'];
_0xaf6926='width:'+_0xaf6926['toFixed'](0x2)+'px;
\x20height:'+_0xa43c2b['toFixed'](0x2)+'px;
\x20left:\x20'+_0x2df0a7['toFixed'](0x2)+'px;
';
this['attr'](_0x198f3f,'style',_0xaf6926);
_0x198f3f['style']['visibility']=_0x345737;

}
},'resizeOffset':function(_0x32b264,_0x49cff6,_0x1185f6,_0x2ec454,_0x4fa0ae){
if(this['JQUERYAVAILABLE'])_0x32b264['width'](_0x49cff6['toFixed'](0x2)),_0x32b264['height'](_0x1185f6['toFixed'](0x2)),_0x32b264['css']('left',_0x2ec454),_0x32b264['css']('top',_0x4fa0ae);
else{
var _0x7ce615=_0x32b264['style']['visibility'];
_0x49cff6='width:'+_0x49cff6['toFixed'](0x2)+'px;
\x20height:'+_0x1185f6['toFixed'](0x2)+'px;
\x20left:\x20'+_0x2ec454['toFixed'](0x2)+'px;
\x20top:\x20'+_0x4fa0ae['toFixed'](0x2)+'px;
';
this['attr'](_0x32b264,'style',_0x49cff6);
_0x32b264['style']['visibility']=_0x7ce615;

}
},'css':function(_0x418b18,_0x3c8907){
if(this['JQUERYAVAILABLE'])_0x418b18['css'](_0x3c8907);
else{
var _0x44c5d7='',_0x53a8f6;
for(_0x53a8f6 in _0x3c8907)_0x44c5d7+=_0x53a8f6+':'+_0x3c8907[_0x53a8f6]+';
';
this['attr'](_0x418b18,'style',_0x44c5d7);

}
},'getOffsets':function(_0x55de20){
return this['JQUERYAVAILABLE']?(_0x55de20=_0x55de20['offset'](),{
'left':_0x55de20['left'],'top':_0x55de20['top']
}):{
'left':_0x55de20['offsetLeft'],'top':_0x55de20['offsetTop']
};

},'attr':function(_0x25dfd0,_0x410ebc,_0x14f901){
if('undefined'===typeof _0x14f901)return this['JQUERYAVAILABLE']?_0x25dfd0['attr'](_0x410ebc):_0x25dfd0['getAttribute'](_0x410ebc);
this['JQUERYAVAILABLE']?_0x25dfd0['attr'](_0x410ebc,_0x14f901):_0x25dfd0['setAttribute'](_0x410ebc,_0x14f901);

},'show':function(_0x31e831){
_0x31e831&&'undefined'!==typeof _0x31e831&&(this['JQUERYAVAILABLE']?(_0x31e831['show'](),_0x31e831['css']('visibility','visible')):_0x31e831&&(_0x31e831['style']?_0x31e831['style']['visibility']='visible':_0x31e831[0x0]&&(_0x31e831[0x0]['style']['visibility']='visible')));

},'hide':function(_0x339f61){
_0x339f61&&'undefined'!==typeof _0x339f61&&(this['JQUERYAVAILABLE']?(_0x339f61['hide'](),_0x339f61['css']('visibility','hidden')):_0x339f61&&(_0x339f61['style']?_0x339f61['style']['visibility']='hidden':_0x339f61[0x0]&&(_0x339f61[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0xd2b2f0){
for(var _0x267e14=window['location']['search']['substring'](0x1)['split']('&'),_0x3e2763=0x0;
_0x3e2763<_0x267e14['length'];
_0x3e2763++){
var _0x254ad7=_0x267e14[_0x3e2763]['split']('=');
if(decodeURIComponent(_0x254ad7[0x0])==_0xd2b2f0)return decodeURIComponent(_0x254ad7[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x515b0f=this['getQueryVariable']('device');
if(_0x515b0f)switch(_0x515b0f){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x124f2e=this['getQueryVariable']('force-rotate');
if(_0x124f2e)switch(_0x124f2e){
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
Vector2=function(_0x4e5434,_0xe9ac6b){
this['x']=_0x4e5434||0x0;
this['y']=_0xe9ac6b||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x17bedf){
typeof _0x17bedf===this['valType']&&(this['y']=_0x17bedf);
return this['y'];

},'col':function(_0x10922c){
typeof _0x10922c===this['valType']&&(this['x']=_0x10922c);
return this['x'];

},'add':function(_0x4466cd){
_0x4466cd instanceof Vector2?(this['x']+=_0x4466cd['x'],this['y']+=_0x4466cd['y']):(this['x']+=_0x4466cd,this['y']+=_0x4466cd);
return this;

},'sub':function(_0x73617a){
_0x73617a instanceof Vector2?(this['x']-=_0x73617a['x'],this['y']-=_0x73617a['y']):(this['x']-=_0x73617a,this['y']-=_0x73617a);
return this;

},'mul':function(_0x1ec5d7){
_0x1ec5d7 instanceof Vector2?(this['x']*=_0x1ec5d7['x'],this['y']*=_0x1ec5d7['y']):(this['x']*=_0x1ec5d7,this['y']*=_0x1ec5d7);
return this;

},'div':function(_0x393784){
_0x393784 instanceof Vector2?(0x0!=_0x393784['x']&&(this['x']/=_0x393784['x']),0x0!=_0x393784['y']&&(this['y']/=_0x393784['y'])):0x0!=_0x393784&&(this['x']/=_0x393784,this['y']/=_0x393784);
return this;

},'equals':function(_0x27cb77){
return this['x']==_0x27cb77['x']&&this['y']==_0x27cb77['y'];

},'dot':function(_0x58b6a8){
return this['x']*_0x58b6a8['x']+this['y']*_0x58b6a8['y'];

},'cross':function(_0xbac6b0){
return this['x']*_0xbac6b0['y']-this['y']*_0xbac6b0['x'];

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

},'angleTo':function(_0x440908){
return Math['acos'](this['dot'](_0x440908)/(this['length']()*_0x440908['length']()));

},'toArray':function(_0x383a6e){
return[this['x'],this['y']]['slice'](0x0,_0x383a6e||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x5cc42a,_0x4f33f6){
this['x']=_0x5cc42a;
this['y']=_0x4f33f6;
return this;

},'unit':function(){
var _0x22c426=this['length']();
if(0x0<_0x22c426)return new Vector2(this['x']/_0x22c426,this['y']/_0x22c426);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x2559e2=this['x'];
this['x']=-this['y'];
this['y']=_0x2559e2;
return this;

},'turnLeft':function(){
var _0x56e319=this['x'];
this['x']=this['y'];
this['y']=-_0x56e319;
return this;

},'rotate':function(_0xe52ad4){
var _0x363c97=this['clone']();
this['x']=_0x363c97['x']*Math['cos'](_0xe52ad4)-_0x363c97['y']*Math['sin'](_0xe52ad4);
this['y']=_0x363c97['x']*Math['sin'](_0xe52ad4)+_0x363c97['y']*Math['cos'](_0xe52ad4);
return this;

}
};
Vector2['negative']=function(_0x73887d){
return new Vector2(-_0x73887d['x'],-_0x73887d['y']);

};
Vector2['add']=function(_0x554de3,_0x301482){
return _0x301482 instanceof Vector2?new Vector2(_0x554de3['x']+_0x301482['x'],_0x554de3['y']+_0x301482['y']):new Vector2(_0x554de3['x']+v,_0x554de3['y']+v);

};
Vector2['subtract']=function(_0x17e6a3,_0x24e5d0){
return _0x24e5d0 instanceof Vector2?new Vector2(_0x17e6a3['x']-_0x24e5d0['x'],_0x17e6a3['y']-_0x24e5d0['y']):new Vector2(_0x17e6a3['x']-v,_0x17e6a3['y']-v);

};
Vector2['multiply']=function(_0x5f2afd,_0x3f68cb){
return _0x3f68cb instanceof Vector2?new Vector2(_0x5f2afd['x']*_0x3f68cb['x'],_0x5f2afd['y']*_0x3f68cb['y']):new Vector2(_0x5f2afd['x']*v,_0x5f2afd['y']*v);

};
Vector2['divide']=function(_0x3ebd0e,_0x1c4fdc){
return _0x1c4fdc instanceof Vector2?new Vector2(_0x3ebd0e['x']/_0x1c4fdc['x'],_0x3ebd0e['y']/_0x1c4fdc['y']):new Vector2(_0x3ebd0e['x']/v,_0x3ebd0e['y']/v);

};
Vector2['equals']=function(_0x244e5d,_0x3d4cce){
return _0x244e5d['x']==_0x3d4cce['x']&&_0x244e5d['y']==_0x3d4cce['y'];

};
Vector2['dot']=function(_0xf20fe,_0x13e16c){
return _0xf20fe['x']*_0x13e16c['x']+_0xf20fe['y']*_0x13e16c['y'];

};
Vector2['cross']=function(_0x24de01,_0x3bf7be){
return _0x24de01['x']*_0x3bf7be['y']-_0x24de01['y']*_0x3bf7be['x'];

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
},'init':function(_0x39a6c3){
this['domHandler']=_0x39a6c3;
if('undefined'===typeof _0x39a6c3)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x54813c=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x54813c['x'],this['mobile']['actualSize']['y']/_0x54813c['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x111d5b=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x111d5b=_0x111d5b['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x54813c['x']*_0x111d5b;
this['mobile']['actualSize']['y']=_0x54813c['y']*_0x111d5b;
this['scaleRatioMultiplier']['x']=_0x111d5b;
this['scaleRatioMultiplier']['y']=_0x111d5b;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x54813c=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x54813c['x'],this['desktop']['actualSize']['y']/_0x54813c['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x111d5b=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x111d5b=_0x111d5b['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x54813c['x']*_0x111d5b,this['desktop']['actualSize']['y']=_0x54813c['y']*_0x111d5b,this['scaleRatioMultiplier']['x']=_0x111d5b,this['scaleRatioMultiplier']['y']=_0x111d5b);

},'resizeLayers':function(){
for(var _0x40d80a=0x0;
_0x40d80a<this['coreDivsToResize']['length'];
_0x40d80a++){
var _0x2792b7=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x40d80a]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x2ec9b9=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x4adc05=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x2ec9b9&&(_0x2ec9b9=0x0);
0x0>_0x4adc05&&(_0x4adc05=0x0);
ig['domHandler']['resizeOffset'](_0x2792b7,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x2ec9b9,_0x4adc05);
var _0x281334=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x2792b7,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x281334=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x2ec9b9=Math['min'](_0x281334['x'],_0x281334['y']),_0x281334=this['mobile']['actualResolution']['y']*_0x2ec9b9,_0x855420=this['mobile']['actualResolution']['x']*_0x2ec9b9,_0x2ec9b9=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x281334/0x2),_0x4adc05=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x855420/0x2);
0x0>_0x2ec9b9&&(_0x2ec9b9=0x0);
0x0>_0x4adc05&&(_0x4adc05=0x0);
ig['domHandler']['resizeOffset'](_0x2792b7,Math['floor'](_0x281334),Math['floor'](_0x855420),_0x2ec9b9,_0x4adc05);

}
}else ig['domHandler']['resize'](_0x2792b7,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x2792b7,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x2ec9b9=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x4adc05=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x2ec9b9&&(_0x2ec9b9=0x0),0x0>_0x4adc05&&(_0x4adc05=0x0),ig['domHandler']['resizeOffset'](_0x2792b7,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x2ec9b9,_0x4adc05));

}for(var _0x5d1b83 in this['adsToResize'])_0x40d80a=ig['domHandler']['getElementById']('#'+_0x5d1b83),_0x2792b7=ig['domHandler']['getElementById']('#'+_0x5d1b83+'-Box'),_0x281334=(window['innerWidth']-this['adsToResize'][_0x5d1b83]['box-width'])/0x2+'px',_0x2ec9b9=(window['innerHeight']-this['adsToResize'][_0x5d1b83]['box-height'])/0x2+'px',_0x40d80a&&ig['domHandler']['css'](_0x40d80a,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x2792b7&&ig['domHandler']['css'](_0x2792b7,{
'left':_0x281334,'top':_0x2ec9b9
});
_0x40d80a=ig['domHandler']['getElementById']('#canvas');
_0x2792b7=ig['domHandler']['getOffsets'](_0x40d80a);
_0x40d80a=_0x2792b7['left'];
_0x2792b7=_0x2792b7['top'];
_0x281334=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x5d1b83 in this['dynamicClickableEntityDivs']){
_0x2ec9b9=ig['domHandler']['getElementById']('#'+_0x5d1b83);
if(ig['ua']['mobile']){
var _0x855420=this['dynamicClickableEntityDivs'][_0x5d1b83]['entity_pos_x'],_0x5b8b17=this['dynamicClickableEntityDivs'][_0x5d1b83]['entity_pos_y'],_0x56e3a2=this['dynamicClickableEntityDivs'][_0x5d1b83]['width'],_0x4adc05=this['dynamicClickableEntityDivs'][_0x5d1b83]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x855420=Math['floor'](_0x40d80a+_0x855420*this['scaleRatioMultiplier']['x'])+'px',_0x5b8b17=Math['floor'](_0x2792b7+_0x5b8b17*this['scaleRatioMultiplier']['y'])+'px',_0x56e3a2=Math['floor'](_0x56e3a2*this['scaleRatioMultiplier']['x'])+'px',_0x4adc05=Math['floor'](_0x4adc05*this['scaleRatioMultiplier']['y'])+'px'):(_0x855420=Math['floor'](_0x855420*this['sizeRatio']['x'])+'px',_0x5b8b17=Math['floor'](_0x5b8b17*this['sizeRatio']['y'])+'px',_0x56e3a2=Math['floor'](_0x56e3a2*this['sizeRatio']['x'])+'px',_0x4adc05=Math['floor'](_0x4adc05*this['sizeRatio']['y'])+'px');

}else _0x855420=this['dynamicClickableEntityDivs'][_0x5d1b83]['entity_pos_x'],_0x5b8b17=this['dynamicClickableEntityDivs'][_0x5d1b83]['entity_pos_y'],_0x56e3a2=this['dynamicClickableEntityDivs'][_0x5d1b83]['width'],_0x4adc05=this['dynamicClickableEntityDivs'][_0x5d1b83]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x855420=Math['floor'](_0x855420*this['sizeRatio']['x'])+'px',_0x5b8b17=Math['floor'](_0x5b8b17*this['sizeRatio']['y'])+'px',_0x56e3a2=Math['floor'](_0x56e3a2*this['sizeRatio']['x'])+'px',_0x4adc05=Math['floor'](_0x4adc05*this['sizeRatio']['y'])+'px'):(_0x855420=Math['floor'](_0x40d80a+_0x855420*this['scaleRatioMultiplier']['x'])+'px',_0x5b8b17=Math['floor'](_0x2792b7+_0x5b8b17*this['scaleRatioMultiplier']['y'])+'px',_0x56e3a2=Math['floor'](_0x56e3a2*this['scaleRatioMultiplier']['x'])+'px',_0x4adc05=Math['floor'](_0x4adc05*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x2ec9b9,{
'float':'left','position':'absolute','left':_0x855420,'top':_0x5b8b17,'width':_0x56e3a2,'height':_0x4adc05,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x5d1b83]['font-size']&&ig['domHandler']['css'](_0x2ec9b9,{
'font-size':this['dynamicClickableEntityDivs'][_0x5d1b83]['font-size']*_0x281334+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x53f162=!0x1,_0x53f162=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x125ccf=this['domHandler']['getElementById']('#orientate'),_0x3de6c1=this['domHandler']['getElementById']('#game');
_0x53f162?(this['domHandler']['show'](_0x125ccf),this['domHandler']['hide'](_0x3de6c1),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x3de6c1),this['domHandler']['hide'](_0x125ccf),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x529f93 in this['adsToResize']){
var _0x2c7621=ig['domHandler']['getElementById']('#'+_0x529f93),_0x19ecd0=ig['domHandler']['getElementById']('#'+_0x529f93+'-Box'),_0xfcea21=(window['innerWidth']-this['adsToResize'][_0x529f93]['box-width'])/0x2+'px',_0x3b79a6=(window['innerHeight']-this['adsToResize'][_0x529f93]['box-height'])/0x2+'px';
_0x2c7621&&ig['domHandler']['css'](_0x2c7621,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x19ecd0&&ig['domHandler']['css'](_0x19ecd0,{
'left':_0xfcea21,'top':_0x3b79a6
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x5e079c){
_0x5e079c['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x76f18d){
_0x76f18d['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x18f690){
_0x18f690['preventDefault']();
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
document['ontouchmove']=function(_0x574460){
window['scrollTo'](0x0,0x1);
_0x574460['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x1bdb23=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x1cba18='ontouchstart'in document['documentElement'];
if(_0x1bdb23&&_0x1cba18){
var _0x2afc9f=_0x1bdb23=!0x1,_0xa49b=0x0,_0x3788cf=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x1bdb23=!0x0);

}catch(_0x2881b2){

}try{
if(_0x1bdb23)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x58e57b){

}_0x1bdb23=document['head']||document['body'];
_0x1cba18=document['createElement']('style');
_0x1cba18['type']='text/css';
_0x1cba18['styleSheet']?_0x1cba18['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x1cba18['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x1bdb23['appendChild'](_0x1cba18);
try{
addEventListener('test',null,{
get 'passive'(){
_0x2afc9f=!0x0;

}
});

}catch(_0x1cf020){

}document['addEventListener']('touchstart',function(_0x1be2fa){
0x1===_0x1be2fa['touches']['length']&&(_0xa49b=_0x1be2fa['touches'][0x0]['clientY'],_0x3788cf=0x0===window['pageYOffset']);

},!!_0x2afc9f&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x2543b2){
var _0x364cba;
if(_0x364cba=_0x3788cf){
_0x3788cf=!0x1;
_0x364cba=_0x2543b2['touches'][0x0]['clientY'];
var _0xcfa891=_0x364cba-_0xa49b;
_0x364cba=(_0xa49b=_0x364cba,0x0<_0xcfa891);

}if(_0x364cba)return _0x2543b2['preventDefault']();

},!!_0x2afc9f&&{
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
},'run':function(_0x3e5c02,_0x214a50){
if(this['apiAvailable'][_0x3e5c02])this['apiAvailable'][_0x3e5c02](_0x214a50);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x642bef){
this['debug']&&console['log']('play\x20sound\x20',_0x642bef);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0xbcecd7){
this['debug']&&console['log']('mute');
'undefined'===typeof _0xbcecd7?this['stayMuteFlag']=!0x0:_0xbcecd7&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x539e03){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x539e03?this['stayMuteFlag']=!0x1:_0x539e03&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x3453e3,_0x4dc3c4){
this['parent'](_0x3453e3,_0x4dc3c4);
for(var _0x21b8b3 in _0x3453e3)this['soundList'][_0x21b8b3]=_0x21b8b3,ig['music']['add'](_0x3453e3[_0x21b8b3]['path']+'.*',_0x21b8b3);
_0x4dc3c4&&_0x4dc3c4['loop']&&(ig['music']['loop']=_0x4dc3c4['loop']);

},'play':function(_0x353e95){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x353e95?ig['music']['play'](_0x353e95):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x218cd1){
console['log']('impactmusic:',_0x218cd1);
ig['music']['volume']=0x0>_0x218cd1?0x0:isNaN(_0x218cd1)?0x1:0x1<_0x218cd1?0x1:_0x218cd1;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x3bd69b){
this['parent'](_0x3bd69b);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x395479){
this['parent'](_0x395479);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x4941fb,_0x74ec56){
this['parent'](_0x4941fb,_0x74ec56);
for(var _0x29a38b in _0x4941fb){
var _0x251c92=new ig['Sound'](_0x4941fb[_0x29a38b]['path']+'.*');
this['soundList'][_0x29a38b]=_0x251c92;

}
},'play':function(_0xb7f39a){
this['stayMuteFlag']||('object'===typeof _0xb7f39a?(console['log'](_0xb7f39a+'\x20exists'),_0xb7f39a['play']()):'string'===typeof _0xb7f39a&&this['soundList'][_0xb7f39a]['play']());

},'stop':function(_0x55a89e){
this['parent'](_0x55a89e);
_0x55a89e['stop']();

},'volume':function(_0x3cbd6c){
ig['soundManager']['volume']=0x0>_0x3cbd6c?0x0:isNaN(_0x3cbd6c)?0x1:0x1<_0x3cbd6c?0x1:_0x3cbd6c;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x40be99){
this['parent'](_0x40be99);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x3bff00){
this['parent'](_0x3bff00);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x3a8627,_0x5992d6){
this['parent'](_0x3a8627,_0x5992d6);
for(var _0x1311f3 in _0x3a8627){
var _0x2994ab=_0x3a8627[_0x1311f3]['path'],_0x2994ab=new Howl({
'src':[_0x2994ab+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x2994ab+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x1311f3]=_0x2994ab;

}
},'play':function(_0x324acb){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x324acb?_0x324acb['play']():'string'===typeof _0x324acb&&this['soundList'][_0x324acb]['play']());

},'stop':function(_0x308e4a){
this['parent'](_0x308e4a);
'object'===typeof _0x308e4a?_0x308e4a['stop']():'string'===typeof _0x308e4a&&this['soundList'][_0x308e4a]['stop']();

},'volume':function(_0x531183){
for(var _0x2f35af in this['soundList']){
if(0x0>_0x531183){
this['soundList'][_0x2f35af]['volume'](0x0);
break;

}isNaN(_0x531183)?this['soundList'][_0x2f35af]['volume'](0x1):0x1<_0x531183?this['soundList'][_0x2f35af]['volume'](0x1):this['soundList'][_0x2f35af]['volume'](_0x531183);

}
},'getVolume':function(){
for(var _0x390bd3 in this['soundList'])return this['soundList'][_0x390bd3]['volume']();

},'mute':function(_0xdd0851){
this['parent'](_0xdd0851);
Howler['mute'](!0x0);

},'unmute':function(_0x2e869b){
this['parent'](_0x2e869b);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x3d784e,_0x4ccb4e){
this['parent'](_0x3d784e,_0x4ccb4e);
for(var _0x2c030e in _0x3d784e){
var _0x3a44ea=_0x3d784e[_0x2c030e]['path'],_0x3a44ea=new Howl({
'src':[_0x3a44ea+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3a44ea+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x2c030e]=_0x3a44ea;

}
},'play':function(_0x3b01b1){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x3b01b1)this['bgmPlaying']=!0x0,_0x3b01b1['play']();
else if('string'===typeof _0x3b01b1)this['bgmPlaying']=!0x0,this['soundList'][_0x3b01b1]['play']();
else for(var _0x19a694 in this['soundList']){
this['soundList'][_0x19a694]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x3c68d1){
this['parent'](_0x3c68d1);
if(this['bgmPlaying']){
for(var _0x1318f3 in this['soundList'])this['soundList'][_0x1318f3]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x1e3cd8){
console['log']('howler',_0x1e3cd8);
for(var _0x1b5954 in this['soundList']){
if(0x0>_0x1e3cd8){
this['soundList'][_0x1b5954]['volume'](0x0);
break;

}isNaN(_0x1e3cd8)?this['soundList'][_0x1b5954]['volume'](0x1):0x1<_0x1e3cd8?this['soundList'][_0x1b5954]['volume'](0x1):this['soundList'][_0x1b5954]['volume'](_0x1e3cd8);

}
},'getVolume':function(){
for(var _0xcc2e03 in this['soundList'])return this['soundList'][_0xcc2e03]['volume']();

},'mute':function(_0x341483){
this['parent'](_0x341483);
Howler['mute'](!0x0);

},'unmute':function(_0x580245){
this['parent'](_0x580245);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x1071ef,_0x5c80f0){
this['parent'](_0x1071ef,_0x5c80f0);
for(var _0x13ce26 in _0x1071ef){
this['soundList'][_0x13ce26]=_0x13ce26;
var _0x5d2599=_0x1071ef[_0x13ce26]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x5d2599+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x5d2599+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x1071ef[_0x13ce26]['startMp3'],'end':_0x1071ef[_0x13ce26]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x350638){
console['log']('jukebox:',_0x350638);
0x0>=_0x350638?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x350638)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x350638?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x350638);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x4403a7){
this['parent'](_0x4403a7);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x2c330f){
this['parent'](_0x2c330f);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x231ff5){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x5a4e38){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x36dee8){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x231ff5));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x231ff5,this['initWebAudio'](_0x231ff5));

},'initWebAudio':function(_0x4ec5b6){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x401860='start',_0x51b148='stop',_0x4fb232=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x4fb232['start']&&(_0x401860='noteOn');
this['webaudio']['compatibility']['start']=_0x401860;
'function'!==typeof _0x4fb232['stop']&&(_0x51b148='noteOff');
this['webaudio']['compatibility']['stop']=_0x51b148;
for(var _0x43df6c in _0x4ec5b6){
this['soundList'][_0x43df6c]=_0x43df6c;
var _0x51b148=_0x4ec5b6[_0x43df6c]['path'],_0x401860=_0x51b148+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0xe080bf=_0x51b148+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0xe080bf=_0x401860):(_0x51b148=navigator['userAgent']['toLowerCase'](),-0x1!=_0x51b148['indexOf']('safari')&&-0x1>=_0x51b148['indexOf']('chrome')&&(_0xe080bf=_0x401860),_0x51b148['indexOf']('win64')&&(_0xe080bf=_0x401860));
var _0x3cab7f=new XMLHttpRequest();
_0x3cab7f['open']('GET',_0xe080bf,!0x0);
_0x3cab7f['responseType']='arraybuffer';
_0x3cab7f['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x3cab7f['response'],function(_0x13e7f1){
this['webaudio']['buffer']=_0x13e7f1;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0xe080bf+'\x22.');

});

}['bind'](this);
_0x3cab7f['send']();
if(0x4==_0x3cab7f['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x3ef828){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x4ec5b6));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x47799c=function(){
var _0x4a876c=webaudio['context'],_0x2f4138=_0x4a876c['createBuffer'](0x1,0x1,0x5622),_0x4eb5e8=_0x4a876c['createBufferSource']();
_0x4eb5e8['buffer']=_0x2f4138;
_0x4eb5e8['connect'](_0x4a876c['destination']);
'undefined'===typeof _0x4eb5e8['start']?_0x4eb5e8['noteOn'](0x0):_0x4eb5e8['start'](0x0);
setTimeout(function(){
(_0x4eb5e8['playbackState']===_0x4eb5e8['PLAYING_STATE']||_0x4eb5e8['playbackState']===_0x4eb5e8['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x47799c,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x47799c,!0x1);

}
},'initHTML5Audio':function(_0x40259d){
if(this['useHTML5Audio']&&this['audio']){
var _0x2de0a4=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x2de0a4['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x2de0a4['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x2de0a4['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x2de0a4['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x2de0a4['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x2de0a4['canPlayType']('audio/x-m4a;
')||_0x2de0a4['canPlayType']('audio/m4a;
')||_0x2de0a4['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x2de0a4['canPlayType']('audio/x-mp4;
')||_0x2de0a4['canPlayType']('audio/mp4;
')||_0x2de0a4['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x2de0a4['canPlayType']('audio/webm;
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
for(var _0x4ac5d4 in _0x40259d){
this['soundList'][_0x4ac5d4]=_0x4ac5d4;
var _0x24f4cc=_0x40259d[_0x4ac5d4]['path'],_0x2de0a4=_0x24f4cc+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x24f4cc=_0x24f4cc+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x5bc8e3=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x5bc8e3=_0x2de0a4:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x5bc8e3=_0x24f4cc);
if(_0x5bc8e3){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x5bc8e3=_0x24f4cc):(_0x40259d=navigator['userAgent']['toLowerCase'](),-0x1!=_0x40259d['indexOf']('safari')&&-0x1>=_0x40259d['indexOf']('chrome')&&(_0x5bc8e3=_0x24f4cc));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x5bc8e3;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x5bc8e3;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x29d975=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x29d975,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x29d975,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x50a67c,_0x564d97){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x564d97&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x429ee6='start',_0x25cbd2='stop',_0x5d38dd=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x5d38dd['start']&&(_0x429ee6='noteOn');
this['webaudio']['compatibility']['start']=_0x429ee6;
'function'!==typeof _0x5d38dd['stop']&&(_0x25cbd2='noteOff');
this['webaudio']['compatibility']['stop']=_0x25cbd2;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x181b7e){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x50a67c||isNaN(_0x50a67c))_0x50a67c=0x0,this['pausedTime']&&(_0x50a67c=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x50a67c,this['webaudio']['buffer']['duration']-_0x50a67c),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x50a67c));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x50a67c);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x3bac70=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x50a67c)&&(_0x50a67c=0x0,this['pausedTime']&&(_0x50a67c=this['pausedTime'])),_0x429ee6=this['_duration']-_0x50a67c,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x5e539a=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x5e539a;

}this['play']();

}['bind'](this),0x3e8*_0x429ee6+this['playDelay']),0x4===_0x3bac70['readyState']||!_0x3bac70['readyState']&&navigator['isCocoonJS'])_0x3bac70['readyState']=0x4,_0x3bac70['currentTime']=_0x50a67c,_0x3bac70['muted']=this['muteFlag']||_0x3bac70['muted'],_0x3bac70['volume']=this['_volume'],setTimeout(function(){
_0x3bac70['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x1ed573=function(){
typeof('function'==this['play'])&&(this['play'](),_0x3bac70['removeEventListener']('canplaythrough',_0x1ed573,!0x1));

}['bind'](this);
_0x3bac70['addEventListener']('canplaythrough',_0x1ed573,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x2a8c72=this['audio'];
0x4==_0x2a8c72['readyState']&&(this['pausedTime']=_0x2a8c72['currentTime'],_0x2a8c72['currentTime']=0x0,_0x2a8c72['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x5e3bce){
if(isNaN(_0x5e3bce)||null==_0x5e3bce)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x5e3bce,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x204db0){
this['parent'](_0x204db0);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x5ad4fa){
this['parent'](_0x5ad4fa);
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
},'enemyhit':{
'path':'media/audio/enemyhit'
},'explosion':{
'path':'media/audio/explosion'
},'powerup':{
'path':'media/audio/powerup'
},'ramp':{
'path':'media/audio/ramp'
},'shoot':{
'path':'media/audio/shoot'
},'speedup':{
'path':'media/audio/speedup'
},'coin':{
'path':'media/audio/coin'
},'click':{
'path':'media/audio/click'
},'boatsfx':{
'path':'media/audio/boatsfx'
},'boatLouderSfx':{
'path':'media/audio/boatsfxlouder'
}
},'bgm':{
'background':{
'path':'media/audio/bgm','startOgg':0x0,'endOgg':21.463,'startMp3':0x0,'endMp3':21.463
}
},'engine':{
'background':{
'path':'media/audio/boatsfxlouder','startOgg':0x0,'endOgg':21.463,'startMp3':0x0,'endMp3':21.463
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-handler')['requires']('plugins.audio.impact-music-player','plugins.audio.impact-sound-player','plugins.audio.howler-player','plugins.audio.howler-music-player','plugins.audio.jukebox-player','plugins.audio.webaudio-music-player','plugins.audio.sound-info')['defines'](function(){
ig['SoundHandler']=ig['Class']['extend']({
'bgmPlayer':null,'enginePlayer':null,'sfxPlayer':null,'focusBlurMute':!0x1,'soundInfo':new SoundInfo(),'init':function(){
console['log']('Initiating\x20sound\x20handler');
ig['ua']['mobile']?(this['sfxPlayer']=new HowlerPlayer(this['soundInfo']['sfx']),this['bgmPlayer']=new WebaudioMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}),this['bgmPlayer']['isSupported']||(this['bgmPlayer']=new JukeboxPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
})),this['enginePlayer']=new WebaudioMusicPlayer(this['soundInfo']['engine'],{
'loop':!0x0
}),this['enginePlayer']['isSupported']||(this['enginePlayer']=new JukeboxPlayer(this['soundInfo']['engine'],{
'loop':!0x0
}))):(this['sfxPlayer']=new HowlerPlayer(this['soundInfo']['sfx']),this['bgmPlayer']=new WebaudioMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}),this['bgmPlayer']['isSupported']||(this['bgmPlayer']=new ImpactMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
})),this['enginePlayer']=new WebaudioMusicPlayer(this['soundInfo']['engine'],{
'loop':!0x0
}),this['enginePlayer']['isSupported']||(this['enginePlayer']=new ImpactMusicPlayer(this['soundInfo']['engine'],{
'loop':!0x0
})));

},'unlockWebAudio':function(){
Howler&&(Howler['ctx']&&'running'!==Howler['ctx']['state']&&Howler['ctx']['resume'](),Howler['_audioUnlocked']||'function'===typeof Howler['_unlockAudio']&&Howler['_unlockAudio']());
ig&&ig['webaudio_ctx']&&ig['webaudio_ctx']['state']&&'running'!==ig['webaudio_ctx']['state']&&ig['webaudio_ctx']['resume']();
this['bgmPlayer']['webaudio']&&this['bgmPlayer']['webaudio']['context']&&this['bgmPlayer']['webaudio']['context']['state']&&'running'!==this['bgmPlayer']['webaudio']['context']['state']&&this['bgmPlayer']['webaudio']['context']['resume']();
this['enginePlayer']['webaudio']&&this['enginePlayer']['webaudio']['context']&&this['enginePlayer']['webaudio']['context']['state']&&'running'!==this['enginePlayer']['webaudio']['context']['state']&&this['enginePlayer']['webaudio']['context']['resume']();

},'checkBGM':function(){
return this['bgmPlayer']['stayMuteFlag'];

},'checkSFX':function(){
return this['sfxPlayer']['stayMuteFlag'];

},'muteSFX':function(_0x58f68a){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x58f68a);
this['enginePlayer']&&this['enginePlayer']['mute'](_0x58f68a);

},'muteBGM':function(_0x2d0e4f){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x2d0e4f);

},'unmuteSFX':function(_0x26690e){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x26690e);
this['enginePlayer']&&this['enginePlayer']['unmute'](_0x26690e);

},'unmuteBGM':function(_0x2bd4a2){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x2bd4a2);

},'muteAll':function(_0x4cac08){
this['muteSFX'](_0x4cac08);
this['muteBGM'](_0x4cac08);

},'unmuteAll':function(_0x5d8f64){
this['unlockWebAudio']();
this['unmuteSFX'](_0x5d8f64);
this['unmuteBGM'](_0x5d8f64);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x6976cb;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x469e6b=this['bgmPlayer']['jukeboxPlayer'];
if(_0x469e6b){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x6976cb=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x4e387d=0.1;
ig['ua']['mobile']&&(_0x4e387d=0.115,ig['ua']['android']&&(_0x4e387d=0.45,_0x6976cb&&(_0x4e387d=0.3)));
_0x469e6b['settings']['spritemap']['music']&&(_0x6976cb=_0x469e6b['settings']['spritemap']['music']['end']-_0x4e387d,_0x469e6b['getCurrentTime']()>=_0x6976cb&&(_0x6976cb=_0x469e6b['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x469e6b['play'](_0x6976cb,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x4e387d)):_0x469e6b['setCurrentTime'](_0x6976cb)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x6976cb=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x4e387d=0.1,ig['ua']['mobile']&&(_0x4e387d=0.115,ig['ua']['android']&&(_0x4e387d=0.45,_0x6976cb&&(_0x4e387d=0.3))),_0x469e6b=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x469e6b=0.05),ig['music']['currentTrack']&&(_0x6976cb=ig['music']['currentTrack']['duration']-_0x4e387d,ig['music']['currentTrack']['currentTime']>=_0x6976cb&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x469e6b,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x4e387d)):ig['music']['currentTrack']['currentTime']=_0x469e6b)));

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
var _0x5a35df=null;
this['browserPrefixes']['forEach'](function(_0x38ab92){
if(this['getHiddenPropertyName'](_0x38ab92)in document)return _0x5a35df=_0x38ab92;

}['bind'](this));
return _0x5a35df;

},'getHiddenPropertyName':function(_0x3747b8){
return _0x3747b8?_0x3747b8+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x51980f){
return(_0x51980f?_0x51980f:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x1f79ef){
return _0x1f79ef?_0x1f79ef+'VisibilityState':'visibilityState';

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

},'focus':function(_0x1f5740){
window['focus']&&_0x1f5740&&window['focus']();

},'handleDelayedEvent':function(_0x33d285){
if(!this['hasView']()||'pause'===_0x33d285['type']||'pageHide'===_0x33d285['type']||'blur'===_0x33d285['type']||'focusout'===_0x33d285['type']){
if('blur'===_0x33d285['type']||'focusout'===_0x33d285['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x33d285);

}if('focus'===_0x33d285['type']||'focusin'===_0x33d285['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x33d285);

},'startDelayedEventHandler':function(_0x3878dc){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0xe8229d){
this['handleDelayedEvent'](_0xe8229d);

}['bind'](this,_0x3878dc),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x3878dc):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x5d3084){
this['handleDelayedEvent'](_0x5d3084);

}['bind'](this,_0x3878dc),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x3878dc):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x2e7cbb){
this['handleDelayedEvent'](_0x2e7cbb);

}['bind'](this,_0x3878dc),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x3878dc);

},'onChange':function(_0x184af8){
this['startDelayedEventHandler'](_0x184af8);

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

},'isSet':function(_0x24c9e6){
return null!==this['get'](_0x24c9e6);

},'initUnset':function(_0x5c1c67,_0x52e0c7){
null===this['get'](_0x5c1c67)&&this['set'](_0x5c1c67,_0x52e0c7);

},'get':function(_0x5ab8b0){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x5ab8b0));

}catch(_0x52425f){
return window['localStorage']['getItem'](_0x5ab8b0);

}
},'getInt':function(_0x460beb){
return~~this['get'](_0x460beb);

},'getFloat':function(_0x4aedfe){
return parseFloat(this['get'](_0x4aedfe));

},'getBool':function(_0x3732a5){
return!!this['get'](_0x3732a5);

},'key':function(_0xb8ee39){
return this['isCapable']()?window['localStorage']['key'](_0xb8ee39):null;

},'set':function(_0x361dde,_0x19f5aa){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x361dde,JSON['stringify'](_0x19f5aa));

}catch(_0x1e80c5){
console['log'](_0x1e80c5);

}
},'setHighest':function(_0x9d2ad6,_0x1957cc){
_0x1957cc>this['getFloat'](_0x9d2ad6)&&this['set'](_0x9d2ad6,_0x1957cc);

},'remove':function(_0x1d3e07){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x1d3e07);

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
for(var _0xb4d880 in this['bindings']){
this[_0xb4d880]=_0xb4d880;
for(var _0x5e6617=0x0;
_0x5e6617<this['bindings'][_0xb4d880]['length'];
_0x5e6617++)ig['input']['bind'](this['bindings'][_0xb4d880][_0x5e6617],_0xb4d880);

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
'jump':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'moveright':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'moveleft':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'shoot':[ig['KEY']['SPACE']]
},'init':function(){
for(var _0x47dcb6 in this['bindings']){
this[_0x47dcb6]=_0x47dcb6;
for(var _0x480514=0x0;
_0x480514<this['bindings'][_0x47dcb6]['length'];
_0x480514++)ig['input']['bind'](this['bindings'][_0x47dcb6][_0x480514],_0x47dcb6);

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
var _0xcce527=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0xcce527&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0xcce527;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x4e4474){
return'object'==typeof _0x4e4474?_0x4e4474['pressed']:0x1==_0x4e4474;

},'buttonDown':function(_0x2e2298){
if(_0x2e2298=this['bindings'][_0x2e2298])this['states'][_0x2e2298]=!0x0,this['downLocks'][_0x2e2298]||(this['presses'][_0x2e2298]=!0x0,this['downLocks'][_0x2e2298]=!0x0);

},'buttonUp':function(_0x4330d3){
if((_0x4330d3=this['bindings'][_0x4330d3])&&this['downLocks'][_0x4330d3]&&!this['upLocks'][_0x4330d3])this['states'][_0x4330d3]=!0x1,this['releases'][_0x4330d3]=!0x0,this['upLocks'][_0x4330d3]=!0x0;

},'clearPressed':function(){
for(var _0x59fe8c in this['releases'])this['states'][_0x59fe8c]=!0x1,this['downLocks'][_0x59fe8c]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x1fd7b9,_0xbc9239){
this['bindings'][_0x1fd7b9]=_0xbc9239;

},'unbind':function(_0x1235ab){
this['releases'][this['bindings'][_0x1235ab]]=!0x0;
this['bindings'][_0x1235ab]=null;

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

},'state':function(_0x583cf1){
return this['states'][_0x583cf1];

},'pressed':function(_0x379ba7){
return this['presses'][_0x379ba7];

},'released':function(_0x4b691c){
return this['releases'][_0x4b691c];

},'clamp':function(_0xcefa23,_0x219cbf,_0x4d0a89){
return _0xcefa23<_0x219cbf?_0x219cbf:_0xcefa23>_0x4d0a89?_0x4d0a89:_0xcefa23;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x1f8626 in this['bindings']){
for(var _0x281223=!0x1,_0x37eb4c=0x0;
_0x37eb4c<this['list']['length'];
_0x37eb4c++){
var _0x49fcdd=this['list'][_0x37eb4c];
if(_0x49fcdd&&_0x49fcdd['buttons']&&this['buttonPressed'](_0x49fcdd['buttons'][_0x1f8626])){
_0x281223=!0x0;
break;

}
}_0x281223?this['buttonDown'](_0x1f8626):this['buttonUp'](_0x1f8626);

}for(_0x37eb4c=0x0;
_0x37eb4c<this['list']['length'];
_0x37eb4c++)if((_0x49fcdd=this['list'][_0x37eb4c])&&_0x49fcdd['axes']){
_0x1f8626=_0x49fcdd['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x281223=_0x49fcdd['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x28fb8d=_0x49fcdd['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x49fcdd=_0x49fcdd['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x1f8626)?0x0:_0x1f8626;
this['leftStick']['y']+=isNaN(_0x281223)?0x0:_0x281223;
this['rightStick']['x']+=isNaN(_0x28fb8d)?0x0:_0x28fb8d;
this['rightStick']['y']+=isNaN(_0x49fcdd)?0x0:_0x49fcdd;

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
for(var _0x5ba37f in this['bindings'])for(var _0x591747=0x0;
_0x591747<this['bindings'][_0x5ba37f]['length'];
_0x591747++)ig['gamepadInput']['bind'](this['bindings'][_0x5ba37f][_0x591747],_0x5ba37f);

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
for(var _0x2bc1bc=[],_0x3572c0=0x0;
_0x3572c0<ig['multitouchInput']['touches']['length'];
_0x3572c0++){
var _0x15f285=ig['multitouchInput']['touches'][_0x3572c0];
_0x2bc1bc['push']({
'x':_0x15f285['x'],'y':_0x15f285['y']
});

}return _0x2bc1bc;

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

},'touchmove':function(_0x5e7f4b){
if(ig['ua']['touchDevice']){
var _0x3e3219=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x30be7f=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x3e3219=ig['system']['scale']*(_0x3e3219/ ig['system']['realWidth']),_0x30be7f=ig['system']['scale']*(_0x30be7f/ ig['system']['realHeight']);
if(_0x5e7f4b['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x5e7f4b['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0xf5dfbe={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xf5dfbe=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x3afe59=0x0;
_0x3afe59<_0x5e7f4b['touches']['length'];
_0x3afe59++){
var _0x521432=_0x5e7f4b['touches'][_0x3afe59];
_0x521432&&this['touches']['push']({
'x':(_0x521432['clientX']-_0xf5dfbe['left'])/_0x3e3219,'y':(_0x521432['clientY']-_0xf5dfbe['top'])/_0x30be7f
});

}
}else this['windowMove'](_0x5e7f4b);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1f598a){

}
},'touchdown':function(_0x3e15b8){
var _0x380e20=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2fda91=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x380e20=ig['system']['scale']*(_0x380e20/ ig['system']['realWidth']),_0x2fda91=ig['system']['scale']*(_0x2fda91/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x3e15b8);
else if(ig['ua']['touchDevice']&&_0x3e15b8['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x3e15b8['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x260bf4={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x260bf4=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x3e6bc7=0x0;
_0x3e6bc7<_0x3e15b8['touches']['length'];
_0x3e6bc7++){
var _0x50a5b1=_0x3e15b8['touches'][_0x3e6bc7];
_0x50a5b1&&this['touches']['push']({
'x':(_0x50a5b1['clientX']-_0x260bf4['left'])/_0x380e20,'y':(_0x50a5b1['clientY']-_0x260bf4['top'])/_0x2fda91
});

}
}
},'touchup':function(_0x56d984){
var _0x46e716=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x46e716=ig['system']['scale']*(_0x46e716/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x56d984);
else{
this['lastEventUp']=_0x56d984;
var _0x226196={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x226196=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x56d984=(_0x56d984['changedTouches'][0x0]['clientX']-_0x226196['left'])/_0x46e716;
for(_0x46e716=0x0;
_0x46e716<this['touches']['length'];
_0x46e716++)this['touches'][_0x46e716]['x']>=_0x56d984-0x28&&this['touches'][_0x46e716]['x']<=_0x56d984+0x28&&this['touches']['splice'](_0x46e716,0x1);

}
}ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5d8861){

}
},'windowKeyDown':function(_0x3d85ce){
var _0x2db645=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x55f26b=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x2db645=ig['system']['scale']*(_0x2db645/ ig['system']['realWidth']),_0x55f26b=ig['system']['scale']*(_0x55f26b/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x34fc9d={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x34fc9d=ig['system']['canvas']['getBoundingClientRect']());
_0x3d85ce=_0x3d85ce['changedTouches']?_0x3d85ce['changedTouches']:[_0x3d85ce];
for(var _0xe9be89=0x0;
_0xe9be89<_0x3d85ce['length'];
++_0xe9be89){
for(var _0x42a900=_0x3d85ce[_0xe9be89],_0x404fd6='undefined'!=typeof _0x42a900['identifier']?_0x42a900['identifier']:'undefined'!=typeof _0x42a900['pointerId']?_0x42a900['pointerId']:0x1,_0x483c59=(_0x42a900['clientX']-_0x34fc9d['left'])/_0x2db645,_0x42a900=(_0x42a900['clientY']-_0x34fc9d['top'])/_0x55f26b,_0x2a10b6=0x0;
_0x2a10b6<this['touches']['length'];
++_0x2a10b6)this['touches'][_0x2a10b6]['identifier']==_0x404fd6&&this['touches']['splice'](_0x2a10b6,0x1);
this['touches']['push']({
'x':_0x483c59,'y':_0x42a900,'identifier':_0x404fd6
});

}for(_0x2db645=0x0;
_0x2db645<this['touches']['length'];
_0x2db645++);

}
},'windowKeyUp':function(_0x544eec){
_0x544eec='undefined'!=typeof _0x544eec['identifier']?_0x544eec['identifier']:'undefined'!=typeof _0x544eec['pointerId']?_0x544eec['pointerId']:0x1;
for(var _0x4f124e=0x0;
_0x4f124e<this['touches']['length'];
++_0x4f124e)this['touches'][_0x4f124e]['identifier']==_0x544eec&&this['touches']['splice'](_0x4f124e,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3475ef){

}
},'windowMove':function(_0x7482df){
var _0x11fe31=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3b3a86=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x11fe31=ig['system']['scale']*(_0x11fe31/ ig['system']['realWidth']),_0x3b3a86=ig['system']['scale']*(_0x3b3a86/ ig['system']['realHeight']),_0x189541={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x189541=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x56ce10='undefined'!=typeof _0x7482df['identifier']?_0x7482df['identifier']:'undefined'!=typeof _0x7482df['pointerId']?_0x7482df['pointerId']:0x1,_0x2fde55=0x0;
_0x2fde55<this['touches']['length'];
++_0x2fde55)if(this['touches'][_0x2fde55]['identifier']==_0x56ce10){
var _0x37bf94=(_0x7482df['clientY']-_0x189541['top'])/_0x3b3a86;
this['touches'][_0x2fde55]['x']=(_0x7482df['clientX']-_0x189541['left'])/_0x11fe31;
this['touches'][_0x2fde55]['y']=_0x37bf94;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1d1bc4){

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

},'initUnset':function(_0x2ac72d,_0x37e8ad){
null===this['get'](_0x2ac72d)&&this['set'](_0x2ac72d,_0x37e8ad);

},'set':function(_0x57051b,_0x5ce8ec){
this['tempData'][_0x57051b]=JSON['stringify'](_0x5ce8ec);

},'setHighest':function(_0x395130,_0x81c2a0){
_0x81c2a0>this['getFloat'](_0x395130)&&this['set'](_0x395130,_0x81c2a0);

},'get':function(_0x232131){
return'undefined'==typeof this['tempData'][_0x232131]?null:JSON['parse'](this['tempData'][_0x232131]);

},'getInt':function(_0x1f6360){
return~~this['get'](_0x1f6360);

},'getFloat':function(_0xdc30cb){
return parseFloat(this['get'](_0xdc30cb));

},'getBool':function(_0x2ad92f){
return!!this['get'](_0x2ad92f);

},'isSet':function(_0x7743ed){
return null!==this['get'](_0x7743ed);

},'remove':function(_0x57403a){
delete this['tempData'][_0x57403a];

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

}catch(_0x11099e){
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

},'press':function(_0x31aeee){
return ig['input']['pressed'](_0x31aeee)||this['gamepad']&&this['gamepad']['press'](_0x31aeee)?!0x0:!0x1;

},'held':function(_0x3c2377){
return ig['input']['state'](_0x3c2377)||this['gamepad']&&this['gamepad']['state'](_0x3c2377)?!0x0:!0x1;

},'release':function(_0x1c39fc){
return ig['input']['released'](_0x1c39fc)||this['gamepad']&&this['gamepad']['released'](_0x1c39fc)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x25f247,_0x2291ca,_0xb83d82,_0x359e7f,_0x4ebd81){
return _0x25f247['x']>_0x2291ca+_0x359e7f||_0x25f247['x']<_0x2291ca||_0x25f247['y']>_0xb83d82+_0x4ebd81||_0x25f247['y']<_0xb83d82?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x2ab969){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x4abc65){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x4abc65):null;

},'storageGet':function(_0x449230){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x449230):null;

},'storageSet':function(_0x27e4b2,_0x163b9a){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x27e4b2,_0x163b9a):null;

},'assert':function(_0x2e2953,_0x27b63a,_0x2891fd){
if(_0x27b63a!==_0x2891fd)throw'actualValue:'+_0x27b63a+'\x20not\x20equal\x20to\x20testValue:'+_0x2891fd+'\x20at\x20'+_0x2e2953;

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
var _0x59873a=this['storage']['get'](this['storageName']);
if(null===_0x59873a||'undefined'===typeof _0x59873a)_0x59873a=this['initData']();
for(var _0x598434 in _0x59873a)this['sessionData'][_0x598434]=_0x59873a[_0x598434];
this['storage']['set'](this['storageName'],_0x59873a);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x439cc0=this['storage']['get'](this['storageName']),_0x200fe3;
for(_0x200fe3 in _0x439cc0)_0x439cc0[_0x200fe3]=this['sessionData'][_0x200fe3];
this['storage']['set'](this['storageName'],_0x439cc0);

};
ig['Game']['prototype']['load']=function(_0x5a29f7){
return this['storage']['get'](this['storageName'])[_0x5a29f7];

};
ig['Game']['prototype']['save']=function(_0x19d87c,_0x1dac90){
var _0x3a403d=this['storage']['get'](this['storageName']);
_0x3a403d[_0x19d87c]=_0x1dac90;
this['storage']['set'](this['storageName'],_0x3a403d);

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','splashBg':new ig['Image']('media/graphics/sprites/gameplay/vertical_bg.png'),'splashBgFlip':new ig['Image']('media/graphics/sprites/gameplay/vertical_bg-flip.png'),'titleImage':new ig['Image']('media/graphics/sprites/menu/game_title.png'),'barFrame':new ig['Image']('media/graphics/sprites/loading/loading_frame.png'),'barFill':new ig['Image']('media/graphics/sprites/loading/loading_bar.png'),'init':function(_0xc86bb5,_0x505b36){
this['parent'](_0xc86bb5,_0x505b36);
ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame);
this['draw']();

},'tapToStartDiv':function(_0x164d83){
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

}catch(_0x432c81){
console['log'](_0x432c81);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x164d83&&_0x164d83();

});

}
},'setupCustomAnimation':function(){
this['animHeight']=this['customAnim']['height'];
this['animWidth']=this['customAnim']['width'];
this['customAnim']=new ig['Animation'](this['customAnim'],0.025,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7]);

},'animate':function(){
ig['Timer']['step']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop');
0x2>this['drawCheck']&&this['drawCheck']++;
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x1eee1d=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
if(!(0x0>=this['splashBg']['width'])){
this['splashBg']['draw'](_0x1eee1d['x']-this['splashBg']['width']/0x2,_0x1eee1d['y']-this['splashBg']['height']/0x2);
console['log']('System\x20:\x20'+ig['responsive']['width']+',\x20bg\x20:\x20'+this['splashBg']['width']);
ig['responsive']['width']>this['splashBg']['width']&&(this['splashBgFlip']['draw'](_0x1eee1d['x']-this['splashBg']['width']/0x2-this['splashBg']['width']+0x1,_0x1eee1d['y']-this['splashBg']['height']/0x2),this['splashBg']['draw'](_0x1eee1d['x']+this['splashBg']['width']/0x2,_0x1eee1d['y']-this['splashBg']['height']/0x2));
ig['responsive']['height']>this['splashBg']['height']&&(this['splashBg']['draw'](_0x1eee1d['x']-this['splashBg']['width']/0x2,_0x1eee1d['y']-this['splashBg']['height']/0x2-this['splashBg']['height']+0x2),this['splashBg']['draw'](_0x1eee1d['x']-this['splashBg']['width']/0x2,_0x1eee1d['y']+this['splashBg']['height']/0x2-0x2));
this['titleImage']['draw'](_0x1eee1d['x']-this['titleImage']['width']/0x2,_0x1eee1d['y']-this['titleImage']['height']/0x2-0xc8);
this['barFrame']['draw'](_0x1eee1d['x']-this['barFrame']['width']/0x2,_0x1eee1d['y']+0xc8);
var _0x2bda0c=this['barFrame']['width']*this['_drawStatus'];
0x0<_0x2bda0c&&this['barFill']['draw'](_0x1eee1d['x']-this['barFill']['width']/0x2,_0x1eee1d['y']+0xc8+(this['barFrame']['height']-this['barFill']['height'])/0x2,0x0,0x0,_0x2bda0c,this['barFill']['height']);

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x522039){
for(var _0x41601f=0x0;
_0x41601f<this['length'];
++_0x41601f)if(this[_0x41601f]===_0x522039)return _0x41601f;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x48afea=[],_0x147381=0x0;
_0x147381<this['tweens']['length'];
_0x147381++)this['tweens'][_0x147381]['update'](),this['tweens'][_0x147381]['complete']||_0x48afea['push'](this['tweens'][_0x147381]);
this['tweens']=_0x48afea;

}
};
ig['Entity']['prototype']['tween']=function(_0x227193,_0x52db4d,_0x14449a){
_0x227193=new ig['Tween'](this,_0x227193,_0x52db4d,_0x14449a);
this['tweens']['push'](_0x227193);
return _0x227193;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0xc5cfa9=0x0;
_0xc5cfa9<this['tweens']['length'];
_0xc5cfa9++)this['tweens'][_0xc5cfa9]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x5127f4=0x0;
_0x5127f4<this['tweens']['length'];
_0x5127f4++)this['tweens'][_0x5127f4]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x274393){
for(var _0x75ea98=0x0;
_0x75ea98<this['tweens']['length'];
_0x75ea98++)this['tweens'][_0x75ea98]['stop'](_0x274393);

};
ig['Tween']=function(_0xdd8c3f,_0x4211d7,_0xcfae36,_0x4e95b0){
var _0x4d82e8={

},_0x466c25={

},_0x3d924d={

},_0x23350d=0x0,_0x5e6656=!0x1,_0x176b2c=!0x1,_0x50395a=!0x1;
this['duration']=_0xcfae36;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=this['onUpdate']=this['onStart']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x4e95b0);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x6b3b40){
_0x50395a=_0x6b3b40;

};
this['initEnd']=function(_0x348026,_0x36bb80,_0x1cad84){
if('object'!==typeof _0x36bb80[_0x348026])_0x1cad84[_0x348026]=_0x36bb80[_0x348026];
else for(subprop in _0x36bb80[_0x348026])_0x1cad84[_0x348026]||(_0x1cad84[_0x348026]={

}),this['initEnd'](subprop,_0x36bb80[_0x348026],_0x1cad84[_0x348026]);

};
this['initStart']=function(_0x1395e1,_0x572c87,_0x1babdb,_0x2369e5){
if('object'!==typeof _0x1babdb[_0x1395e1])'undefined'!==typeof _0x572c87[_0x1395e1]&&(_0x2369e5[_0x1395e1]=_0x1babdb[_0x1395e1]);
else for(subprop in _0x1babdb[_0x1395e1])_0x2369e5[_0x1395e1]||(_0x2369e5[_0x1395e1]={

}),'undefined'!==typeof _0x572c87[_0x1395e1]&&this['initStart'](subprop,_0x572c87[_0x1395e1],_0x1babdb[_0x1395e1],_0x2369e5[_0x1395e1]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x23350d=0x0;
-0x1==_0xdd8c3f['tweens']['indexOf'](this)&&_0xdd8c3f['tweens']['push'](this);
_0x176b2c=!0x0;
_0x5e6656=new ig['Timer']();
for(var _0x50f978 in _0x4211d7)this['initEnd'](_0x50f978,_0x4211d7,_0x466c25);
for(_0x50f978 in _0x466c25)this['initStart'](_0x50f978,_0x466c25,_0xdd8c3f,_0x4d82e8),this['initDelta'](_0x50f978,_0x3d924d,_0xdd8c3f,_0x466c25);
if(this['onStart'])this['onStart']();

};
this['initDelta']=function(_0x4f492b,_0x17968b,_0xcd4f6b,_0xa0f8ef){
if('object'!==typeof _0xa0f8ef[_0x4f492b])_0x17968b[_0x4f492b]=_0xa0f8ef[_0x4f492b]-_0xcd4f6b[_0x4f492b];
else for(subprop in _0xa0f8ef[_0x4f492b])_0x17968b[_0x4f492b]||(_0x17968b[_0x4f492b]={

}),this['initDelta'](subprop,_0x17968b[_0x4f492b],_0xcd4f6b[_0x4f492b],_0xa0f8ef[_0x4f492b]);

};
this['propUpdate']=function(_0x47994a,_0x4b6259,_0x45197a,_0x4ab7a1,_0x15be21){
if('object'!==typeof _0x45197a[_0x47994a])_0x4b6259[_0x47994a]='undefined'!=typeof _0x45197a[_0x47994a]?_0x45197a[_0x47994a]+_0x4ab7a1[_0x47994a]*_0x15be21:_0x4b6259[_0x47994a];
else for(subprop in _0x45197a[_0x47994a])this['propUpdate'](subprop,_0x4b6259[_0x47994a],_0x45197a[_0x47994a],_0x4ab7a1[_0x47994a],_0x15be21);

};
this['propSet']=function(_0x5933d1,_0x23334a,_0x21005c){
if('object'!==typeof _0x23334a[_0x5933d1])_0x21005c[_0x5933d1]=_0x23334a[_0x5933d1];
else for(subprop in _0x23334a[_0x5933d1])_0x21005c[_0x5933d1]||(_0x21005c[_0x5933d1]={

}),this['propSet'](subprop,_0x23334a[_0x5933d1],_0x21005c[_0x5933d1]);

};
this['update']=function(){
if(!_0x176b2c)return!0x1;
if(this['delay']){
if(_0x5e6656['delta']()<this['delay'])return;
this['delay']=0x0;
_0x5e6656['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x26dc3e=(_0x5e6656['delta']()+_0x23350d)/this['duration'],_0x26dc3e=0x1<_0x26dc3e?0x1:_0x26dc3e,_0x45bfa0=this['easing'](_0x26dc3e);
for(property in _0x3d924d)this['propUpdate'](property,_0xdd8c3f,_0x4d82e8,_0x3d924d,_0x45bfa0);
if(this['onUpdate'])this['onUpdate']();
if(0x1<=_0x26dc3e){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x50395a&&_0x50395a['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x4d82e8)this['propSet'](property,_0x4d82e8,_0xdd8c3f);
_0x23350d=0x0;
_0x5e6656['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x26dc3e={

};
_0x45bfa0={

};
ig['merge'](_0x26dc3e,_0x466c25);
ig['merge'](_0x45bfa0,_0x4d82e8);
ig['merge'](_0x4d82e8,_0x26dc3e);
ig['merge'](_0x466c25,_0x45bfa0);
for(property in _0x466c25)this['initDelta'](property,_0x3d924d,_0xdd8c3f,_0x466c25);
_0x23350d=0x0;
_0x5e6656['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x5e6656&&_0x5e6656['delta']&&(_0x23350d+=_0x5e6656['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x5e6656&&_0x5e6656['reset']&&_0x5e6656['reset']();

};
this['stop']=function(_0x155de9){
_0x155de9&&(this['loop']=this['complete']=this['paused']=!0x1,_0x23350d+=_0xcfae36,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x5532fb){
return _0x5532fb;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x11f728){
return _0x11f728*_0x11f728;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x942f9d){
return-_0x942f9d*(_0x942f9d-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x487c0b){
return 0x1>(_0x487c0b*=0x2)?0.5*_0x487c0b*_0x487c0b:-0.5*(--_0x487c0b*(_0x487c0b-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x4ae48b){
return _0x4ae48b*_0x4ae48b*_0x4ae48b;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x2c20ce){
return--_0x2c20ce*_0x2c20ce*_0x2c20ce+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x49707c){
return 0x1>(_0x49707c*=0x2)?0.5*_0x49707c*_0x49707c*_0x49707c:0.5*((_0x49707c-=0x2)*_0x49707c*_0x49707c+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x2cbf41){
return _0x2cbf41*_0x2cbf41*_0x2cbf41*_0x2cbf41;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x3787e1){
return-(--_0x3787e1*_0x3787e1*_0x3787e1*_0x3787e1-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x110474){
return 0x1>(_0x110474*=0x2)?0.5*_0x110474*_0x110474*_0x110474*_0x110474:-0.5*((_0x110474-=0x2)*_0x110474*_0x110474*_0x110474-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0xdeae36){
return _0xdeae36*_0xdeae36*_0xdeae36*_0xdeae36*_0xdeae36;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x309616){
return(_0x309616-=0x1)*_0x309616*_0x309616*_0x309616*_0x309616+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x173ac7){
return 0x1>(_0x173ac7*=0x2)?0.5*_0x173ac7*_0x173ac7*_0x173ac7*_0x173ac7*_0x173ac7:0.5*((_0x173ac7-=0x2)*_0x173ac7*_0x173ac7*_0x173ac7*_0x173ac7+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x5d1f3e){
return-Math['cos'](_0x5d1f3e*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x541d4b){
return Math['sin'](_0x541d4b*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x4f0b2d){
return-0.5*(Math['cos'](Math['PI']*_0x4f0b2d)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x2ee095){
return 0x0==_0x2ee095?0x0:Math['pow'](0x2,0xa*(_0x2ee095-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0xb7b615){
return 0x1==_0xb7b615?0x1:-Math['pow'](0x2,-0xa*_0xb7b615)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x570ca0){
return 0x0==_0x570ca0?0x0:0x1==_0x570ca0?0x1:0x1>(_0x570ca0*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x570ca0-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x570ca0-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x1806c9){
return-(Math['sqrt'](0x1-_0x1806c9*_0x1806c9)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x7118a2){
return Math['sqrt'](0x1- --_0x7118a2*_0x7118a2);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x5b14d9){
return 0x1>(_0x5b14d9/=0.5)?-0.5*(Math['sqrt'](0x1-_0x5b14d9*_0x5b14d9)-0x1):0.5*(Math['sqrt'](0x1-(_0x5b14d9-=0x2)*_0x5b14d9)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x28c554){
var _0x3cb81c,_0x1ad995=0.1,_0x2afb64=0.4;
if(0x0==_0x28c554)return 0x0;
if(0x1==_0x28c554)return 0x1;
_0x2afb64||(_0x2afb64=0.3);
!_0x1ad995||0x1>_0x1ad995?(_0x1ad995=0x1,_0x3cb81c=_0x2afb64/0x4):_0x3cb81c=_0x2afb64/(0x2*Math['PI'])*Math['asin'](0x1/_0x1ad995);
return-(_0x1ad995*Math['pow'](0x2,0xa*(_0x28c554-=0x1))*Math['sin'](0x2*(_0x28c554-_0x3cb81c)*Math['PI']/_0x2afb64));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x322c41){
var _0x2279d1,_0x5c6978=0.1,_0x391b50=0.4;
if(0x0==_0x322c41)return 0x0;
if(0x1==_0x322c41)return 0x1;
_0x391b50||(_0x391b50=0.3);
!_0x5c6978||0x1>_0x5c6978?(_0x5c6978=0x1,_0x2279d1=_0x391b50/0x4):_0x2279d1=_0x391b50/(0x2*Math['PI'])*Math['asin'](0x1/_0x5c6978);
return _0x5c6978*Math['pow'](0x2,-0xa*_0x322c41)*Math['sin'](0x2*(_0x322c41-_0x2279d1)*Math['PI']/_0x391b50)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x38d9e4){
var _0x593fb2,_0x28c025=0.1,_0x1b54c9=0.4;
if(0x0==_0x38d9e4)return 0x0;
if(0x1==_0x38d9e4)return 0x1;
_0x1b54c9||(_0x1b54c9=0.3);
!_0x28c025||0x1>_0x28c025?(_0x28c025=0x1,_0x593fb2=_0x1b54c9/0x4):_0x593fb2=_0x1b54c9/(0x2*Math['PI'])*Math['asin'](0x1/_0x28c025);
return 0x1>(_0x38d9e4*=0x2)?-0.5*_0x28c025*Math['pow'](0x2,0xa*(_0x38d9e4-=0x1))*Math['sin'](0x2*(_0x38d9e4-_0x593fb2)*Math['PI']/_0x1b54c9):0.5*_0x28c025*Math['pow'](0x2,-0xa*(_0x38d9e4-=0x1))*Math['sin'](0x2*(_0x38d9e4-_0x593fb2)*Math['PI']/_0x1b54c9)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x2b69f6){
return _0x2b69f6*_0x2b69f6*(2.70158*_0x2b69f6-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x2c627c){
return(_0x2c627c-=0x1)*_0x2c627c*(2.70158*_0x2c627c+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x48b078){
return 0x1>(_0x48b078*=0x2)?0.5*_0x48b078*_0x48b078*(3.5949095*_0x48b078-2.5949095):0.5*((_0x48b078-=0x2)*_0x48b078*(3.5949095*_0x48b078+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x4e019f){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x4e019f);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x4da5bb){
return(_0x4da5bb/=0x1)<0x1/2.75?7.5625*_0x4da5bb*_0x4da5bb:_0x4da5bb<0x2/2.75?7.5625*(_0x4da5bb-=1.5/2.75)*_0x4da5bb+0.75:_0x4da5bb<2.5/2.75?7.5625*(_0x4da5bb-=2.25/2.75)*_0x4da5bb+0.9375:7.5625*(_0x4da5bb-=2.625/2.75)*_0x4da5bb+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x12615b){
return 0.5>_0x12615b?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x12615b):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x12615b-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x2dec34,_0x532d3f){
var _0x4514da=_0x2dec34['length']-0x1,_0x2c6033=_0x4514da*_0x532d3f,_0x7baa81=Math['floor'](_0x2c6033),_0x429db8=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x532d3f?_0x429db8(_0x2dec34[0x0],_0x2dec34[0x1],_0x2c6033):0x1<_0x532d3f?_0x429db8(_0x2dec34[_0x4514da],_0x2dec34[_0x4514da-0x1],_0x4514da-_0x2c6033):_0x429db8(_0x2dec34[_0x7baa81],_0x2dec34[_0x7baa81+0x1>_0x4514da?_0x4514da:_0x7baa81+0x1],_0x2c6033-_0x7baa81);

}
};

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
},'init':function(_0x13422a,_0x5ba249,_0x531adf){
this['parent'](_0x13422a,_0x5ba249,_0x531adf);
this['_offset']['x']=this['offset']['x'];
this['_offset']['y']=this['offset']['y'];
this['_size']['x']=this['size']['x'];
this['_size']['y']=this['size']['y'];
this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x2afa1c=ig['system']['context'];
_0x2afa1c['save']();
this['centeredScale']?(_0x2afa1c['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x'])+this['_size']['x']/0x2,ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])+this['_size']['y']/0x2),_0x2afa1c['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](-this['_size']['x']/0x2,-this['_size']['y']/0x2)):(_0x2afa1c['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])),_0x2afa1c['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0));
_0x2afa1c['restore']();

},'setScale':function(_0x19ef8f,_0x31cf28){
var _0x251c81=this['size']['x'],_0x3a0f6f=this['size']['y'];
this['scale']['x']=_0x19ef8f||this['scale']['x'];
this['scale']['y']=_0x31cf28||this['scale']['y'];
this['_scale']['x']=this['scale']['x']/ ig['system']['scale'];
this['_scale']['y']=this['scale']['y']/ ig['system']['scale'];
this['offset']['x']=this['_offset']['x']*this['_scale']['x'];
this['offset']['y']=this['_offset']['y']*this['_scale']['y'];
this['size']['x']=this['_size']['x']*this['_scale']['x'];
this['size']['y']=this['_size']['y']*this['_scale']['y'];
this['pos']['x']+=(_0x251c81-this['size']['x'])/0x2;
this['pos']['y']+=(_0x3a0f6f-this['size']['y'])/0x2;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x4fb451){
this['standing']=!0x1;
_0x4fb451['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x4fb451['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x4fb451['collision']['slope']){
var _0x5b0482=_0x4fb451['collision']['slope'];
if(0x0<this['bounciness']){
var _0x5abd65=this['vel']['x']*_0x5b0482['nx']+this['vel']['y']*_0x5b0482['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x5b0482['nx']*_0x5abd65)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x5b0482['ny']*_0x5abd65)*this['bounciness'];

}else _0x5abd65=(this['vel']['x']*_0x5b0482['x']+this['vel']['y']*_0x5b0482['y'])/(_0x5b0482['x']*_0x5b0482['x']+_0x5b0482['y']*_0x5b0482['y']),this['vel']['x']=_0x5b0482['x']*_0x5abd65,this['vel']['y']=_0x5b0482['y']*_0x5abd65,_0x5b0482=Math['atan2'](_0x5b0482['x'],_0x5b0482['y']),_0x5b0482>this['slopeStanding']['min']&&_0x5b0482<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x4fb451['pos']['x'];
this['pos']['y']=_0x4fb451['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0xb3554b){
for(var _0x30176a=0x0;
_0x30176a<this['length'];
++_0x30176a)if(this[_0x30176a]===_0xb3554b)return _0x30176a;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x180403){
this['_tweens']['push'](_0x180403);

},'remove':function(_0x29ade7){
_0x29ade7=this['_tweens']['indexOf'](_0x29ade7);
-0x1!==_0x29ade7&&this['_tweens']['splice'](_0x29ade7,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x5ea752=0x0,_0x588b46=null;
_0x5ea752<this['_tweens']['length'];
)_0x588b46=this['_tweens'][_0x5ea752],_0x588b46['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x588b46),_0x588b46['pause']()),_0x5ea752++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x352599=0x0;
_0x352599<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x352599]['resume'](),_0x352599++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x216915,_0x5d6c65){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x3c7872=0x0;
for(_0x216915=void 0x0!==_0x216915?_0x216915:ig['game']['tweens']['now']();
_0x3c7872<this['_tweens']['length'];
)this['_tweens'][_0x3c7872]['update'](_0x216915)||_0x5d6c65?_0x3c7872++:this['_tweens']['splice'](_0x3c7872,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x2c46ee){
this['_object']=_0x2c46ee;

},'to':function(_0x532796,_0x258dd6){
this['_valuesEnd']=_0x532796;
void 0x0!==_0x258dd6&&(this['_duration']=_0x258dd6);
return this;

},'start':function(_0x7ec29){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x7ec29?_0x7ec29:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x3b971d in this['_valuesEnd']){
if(this['_valuesEnd'][_0x3b971d]instanceof Array){
if(0x0===this['_valuesEnd'][_0x3b971d]['length'])continue;
this['_valuesEnd'][_0x3b971d]=[this['_object'][_0x3b971d]]['concat'](this['_valuesEnd'][_0x3b971d]);

}void 0x0!==this['_object'][_0x3b971d]&&(this['_valuesStart'][_0x3b971d]=this['_object'][_0x3b971d],!0x1===this['_valuesStart'][_0x3b971d]instanceof Array&&(this['_valuesStart'][_0x3b971d]*=0x1),this['_valuesStartRepeat'][_0x3b971d]=this['_valuesStart'][_0x3b971d]||0x0);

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
var _0x51812f=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x51812f;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x34df82=0x0,_0x11c1ae=this['_chainedTweens']['length'];
_0x34df82<_0x11c1ae;
_0x34df82++)this['_chainedTweens'][_0x34df82]['stop']();

},'delay':function(_0x3b0361){
this['_delayTime']=_0x3b0361;
return this;

},'repeat':function(_0x33c77f){
this['_repeat']=_0x33c77f;
return this;

},'repeatDelay':function(_0x3bdf30){
this['_repeatDelayTime']=_0x3bdf30;
return this;

},'yoyo':function(_0x5c09cc){
this['_yoyo']=_0x5c09cc;
return this;

},'easing':function(_0x55c40e){
this['_easingFunction']=_0x55c40e;
return this;

},'interpolation':function(_0x487ff7){
this['_interpolationFunction']=_0x487ff7;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x27f212){
this['_onStartCallback']=_0x27f212;
return this;

},'onUpdate':function(_0xb2e468){
this['_onUpdateCallback']=_0xb2e468;
return this;

},'onComplete':function(_0x3a7184){
this['_onCompleteCallback']=_0x3a7184;
return this;

},'onStop':function(_0x112af5){
this['_onStopCallback']=_0x112af5;
return this;

},'onPause':function(_0x12f2a5){
this['_onPauseCallback']=_0x12f2a5;
return this;

},'onResume':function(_0x43ddd8){
this['_onResumeCallback']=_0x43ddd8;
return this;

},'update':function(_0xcc2dc3){
var _0x41e6a5,_0xbbdf1d,_0x453f58;
if(_0xcc2dc3<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0xbbdf1d=(_0xcc2dc3-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0xbbdf1d=0x1<_0xbbdf1d?0x1:_0xbbdf1d;
_0x453f58=this['_easingFunction'](_0xbbdf1d);
for(_0x41e6a5 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x41e6a5]){
var _0x21f6f9=this['_valuesStart'][_0x41e6a5]||0x0,_0x46a772=this['_valuesEnd'][_0x41e6a5];
_0x46a772 instanceof Array?this['_object'][_0x41e6a5]=this['_interpolationFunction'](_0x46a772,_0x453f58):('string'===typeof _0x46a772&&(_0x46a772='+'===_0x46a772['charAt'](0x0)||'-'===_0x46a772['charAt'](0x0)?_0x21f6f9+parseFloat(_0x46a772):parseFloat(_0x46a772)),'number'===typeof _0x46a772&&(this['_object'][_0x41e6a5]=_0x21f6f9+(_0x46a772-_0x21f6f9)*_0x453f58));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x453f58);
if(0x1===_0xbbdf1d)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x41e6a5 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x41e6a5]&&(this['_valuesStartRepeat'][_0x41e6a5]=_valuesStartRepeat[_0x41e6a5]+parseFloat(_valuesEnd[_0x41e6a5])),this['_yoyo']&&(_0xbbdf1d=this['_valuesStartRepeat'][_0x41e6a5],this['_valuesStartRepeat'][_0x41e6a5]=this['_valuesEnd'][_0x41e6a5],this['_valuesEnd'][_0x41e6a5]=_0xbbdf1d),this['_valuesStart'][_0x41e6a5]=this['_valuesStartRepeat'][_0x41e6a5];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0xcc2dc3+this['_repeatDelayTime']:_0xcc2dc3+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0xcc2dc3=0x0;
for(_0x41e6a5=this['_chainedTweens']['length'];
_0xcc2dc3<_0x41e6a5;
_0xcc2dc3++)this['_chainedTweens'][_0xcc2dc3]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x54568f=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x455b32,_0x535dba){
var _0xb5444=_0x455b32['length']-0x1,_0x194df6=_0xb5444*_0x535dba,_0x54afd7=Math['floor'](_0x194df6),_0x3af31d=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x535dba?_0x3af31d(_0x455b32[0x0],_0x455b32[0x1],_0x194df6):0x1<_0x535dba?_0x3af31d(_0x455b32[_0xb5444],_0x455b32[_0xb5444-0x1],_0xb5444-_0x194df6):_0x3af31d(_0x455b32[_0x54afd7],_0x455b32[_0x54afd7+0x1>_0xb5444?_0xb5444:_0x54afd7+0x1],_0x194df6-_0x54afd7);

},'Bezier':function(_0x1a7589,_0x31565b){
for(var _0x55e5dc=0x0,_0x5b1f76=_0x1a7589['length']-0x1,_0x4cfb7f=Math['pow'],_0xec315b=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x12c359=0x0;
_0x12c359<=_0x5b1f76;
_0x12c359++)_0x55e5dc+=_0x4cfb7f(0x1-_0x31565b,_0x5b1f76-_0x12c359)*_0x4cfb7f(_0x31565b,_0x12c359)*_0x1a7589[_0x12c359]*_0xec315b(_0x5b1f76,_0x12c359);
return _0x55e5dc;

},'CatmullRom':function(_0xdbb33a,_0x3f3379){
var _0x345d8a=_0xdbb33a['length']-0x1,_0x45e2b6=_0x345d8a*_0x3f3379,_0x29a239=Math['floor'](_0x45e2b6),_0x12ed17=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0xdbb33a[0x0]===_0xdbb33a[_0x345d8a]?(0x0>_0x3f3379&&(_0x29a239=Math['floor'](_0x45e2b6=_0x345d8a*(0x1+_0x3f3379))),_0x12ed17(_0xdbb33a[(_0x29a239-0x1+_0x345d8a)%_0x345d8a],_0xdbb33a[_0x29a239],_0xdbb33a[(_0x29a239+0x1)%_0x345d8a],_0xdbb33a[(_0x29a239+0x2)%_0x345d8a],_0x45e2b6-_0x29a239)):0x0>_0x3f3379?_0xdbb33a[0x0]-(_0x12ed17(_0xdbb33a[0x0],_0xdbb33a[0x0],_0xdbb33a[0x1],_0xdbb33a[0x1],-_0x45e2b6)-_0xdbb33a[0x0]):0x1<_0x3f3379?_0xdbb33a[_0x345d8a]-(_0x12ed17(_0xdbb33a[_0x345d8a],_0xdbb33a[_0x345d8a],_0xdbb33a[_0x345d8a-0x1],_0xdbb33a[_0x345d8a-0x1],_0x45e2b6-_0x345d8a)-_0xdbb33a[_0x345d8a]):_0x12ed17(_0xdbb33a[_0x29a239?_0x29a239-0x1:0x0],_0xdbb33a[_0x29a239],_0xdbb33a[_0x345d8a<_0x29a239+0x1?_0x345d8a:_0x29a239+0x1],_0xdbb33a[_0x345d8a<_0x29a239+0x2?_0x345d8a:_0x29a239+0x2],_0x45e2b6-_0x29a239);

},'Utils':{
'Linear':function(_0x30dae4,_0x1d4898,_0x3d3a8e){
return(_0x1d4898-_0x30dae4)*_0x3d3a8e+_0x30dae4;

},'Bernstein':function(_0x3cf4eb,_0x38636d){
var _0x3ce025=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x3ce025(_0x3cf4eb)/_0x3ce025(_0x38636d)/_0x3ce025(_0x3cf4eb-_0x38636d);

},'Factorial':function(_0x11d88a){
var _0x5e08cb=0x1;
if(_0x54568f[_0x11d88a])return _0x54568f[_0x11d88a];
for(var _0x1fb9f7=_0x11d88a;
0x1<_0x1fb9f7;
_0x1fb9f7--)_0x5e08cb*=_0x1fb9f7;
return _0x54568f[_0x11d88a]=_0x5e08cb;

},'CatmullRom':function(_0x235b54,_0x4e50c3,_0x50a49e,_0x1dbfc8,_0x1a5e84){
_0x235b54=0.5*(_0x50a49e-_0x235b54);
_0x1dbfc8=0.5*(_0x1dbfc8-_0x4e50c3);
var _0x446ba6=_0x1a5e84*_0x1a5e84;
return(0x2*_0x4e50c3-0x2*_0x50a49e+_0x235b54+_0x1dbfc8)*_0x1a5e84*_0x446ba6+(-0x3*_0x4e50c3+0x3*_0x50a49e-0x2*_0x235b54-_0x1dbfc8)*_0x446ba6+_0x235b54*_0x1a5e84+_0x4e50c3;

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

}var _0x2585ef=getQueryVariable('webview');
if(_0x2585ef)switch(_0x2585ef){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x2585ef=getQueryVariable('debug'))switch(_0x2585ef){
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
'init':function(_0x52941d,_0x218c76){
this['game']=_0x52941d;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x218c76);

},'loadLevel':function(_0x47044a){
for(var _0x5602b7 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x135697=ig['domHandler']['getElementById']('#'+_0x5602b7);
ig['domHandler']['hide'](_0x135697);

}this['currentLevel']=_0x47044a;
this['game']['loadLevel'](this['levels'][_0x47044a]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x4a4bf6){
this['currentLevel']=_0x4a4bf6;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x4a4bf6]);
return!0x0;

},'append':function(_0x5d729f){
newLevels=[];
return'object'===typeof _0x5d729f?(_0x5d729f['constructor']===[]['constructor']?newLevels=_0x5d729f:newLevels[0x0]=_0x5d729f,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x56e000){
var _0x3d597b=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x56e000&&(_0x3d597b=i);
return 0x0<=_0x3d597b?this['loadLevel'](_0x3d597b):!0x1;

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

},'isSet':function(_0x3f0c40){
return null!==this['get'](_0x3f0c40);

},'initUnset':function(_0x383e9a,_0x37e968){
null===this['get'](_0x383e9a)&&this['set'](_0x383e9a,_0x37e968);

},'get':function(_0x24b089){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x24b089));

}catch(_0x590d15){
return window['localStorage']['getItem'](_0x24b089);

}
},'getInt':function(_0x281994){
return~~this['get'](_0x281994);

},'getFloat':function(_0x29bad9){
return parseFloat(this['get'](_0x29bad9));

},'getBool':function(_0x23f3a3){
return!!this['get'](_0x23f3a3);

},'key':function(_0x47057b){
return this['isCapable']()?window['localStorage']['key'](_0x47057b):null;

},'set':function(_0x415b9d,_0x587121){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x415b9d,JSON['stringify'](_0x587121));

}catch(_0x22900d){
console['log'](_0x22900d);

}
},'setHighest':function(_0x1e4019,_0x435791){
_0x435791>this['getFloat'](_0x1e4019)&&this['set'](_0x1e4019,_0x435791);

},'remove':function(_0x125f79){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x125f79);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.fullscreen')['requires']('impact.entity','plugins.handlers.size-handler','plugins.director')['defines'](function(){
ig['Fullscreen']={
'enableFullscreenButton':!0x0,'_isEnabled':'notChecked','interactable':!0x0,'isEnabled':function(){
'notChecked'==this['_isEnabled']&&(this['_isEnabled']=document['fullscreenEnabled']||document['mozFullScreenEnabled']||document['webkitFullscreenEnabled']||document['msFullscreenEnabled']?!0x0:!0x1);
return this['_isEnabled'];

},'isFullscreen':function(){
return ig['Fullscreen']['isEnabled']()&&(document['fullscreenElement']||document['mozFullScreenElement']||document['webkitFullscreenElement']||document['msFullscreenElement'])?!0x0:!0x1;

},'toggleFullscreen':function(){
if(this['interactable']){
ig['Fullscreen']['isFullscreen']()?ig['Fullscreen']['exitFullscreen']():ig['Fullscreen']['requestFullscreen']();
ig['sizeHandler']['orientationDelayHandler']();
if(ig&&ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4c9682){

}
}
},'requestFullscreen':function(){
var _0x4e8092=document['documentElement'];
_0x4e8092['requestFullscreen']?_0x4e8092['requestFullscreen']():_0x4e8092['webkitRequestFullscreen']?_0x4e8092['webkitRequestFullscreen']():_0x4e8092['mozRequestFullScreen']?_0x4e8092['mozRequestFullScreen']():_0x4e8092['msRequestFullscreen']?_0x4e8092['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x5a7744){
var _0x2a73d6=ig['Fullscreen']['divs'],_0x8af1d3;
for(_0x8af1d3 in _0x2a73d6)_0x2a73d6=ig['domHandler']['getElementById']('#'+_0x8af1d3),ig['domHandler']['hide'](_0x2a73d6);
return this['parent'](_0x5a7744);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x6359f8=ig['Fullscreen']['divs'],_0x3ee7de;
for(_0x3ee7de in _0x6359f8){
var _0xf61a5=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x50172e=ig['domHandler']['getElementById']('#'+_0x3ee7de),_0x8876cf=_0x6359f8[_0x3ee7de]['entity_pos_x'],_0x455084=_0x6359f8[_0x3ee7de]['entity_pos_y'],_0x773801=_0x6359f8[_0x3ee7de]['width'],_0x4af633=_0x6359f8[_0x3ee7de]['height'],_0xed5728=ig['domHandler']['getElementById']('#canvas'),_0x22d606=ig['domHandler']['getOffsets'](_0xed5728);
ig['ua']['mobile']?(_0xed5728=_0x22d606['left'],_0x22d606=_0x22d606['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x8876cf=Math['floor'](_0xed5728+_0x8876cf*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x455084=Math['floor'](_0x22d606+_0x455084*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x773801=Math['floor'](_0x773801*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4af633=Math['floor'](_0x4af633*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x8876cf=Math['floor'](_0x8876cf*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x455084=Math['floor'](_0x455084*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x773801=Math['floor'](_0x773801*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4af633=Math['floor'](_0x4af633*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0xed5728=_0x22d606['left'],_0x22d606=_0x22d606['top'],_0x8876cf=Math['floor'](_0xed5728+_0x8876cf*_0xf61a5)+'px',_0x455084=Math['floor'](_0x22d606+_0x455084*_0xf61a5)+'px',_0x773801=Math['floor'](_0x773801*_0xf61a5)+'px',_0x4af633=Math['floor'](_0x4af633*_0xf61a5)+'px');
ig['domHandler']['css'](_0x50172e,{
'float':'left','position':'absolute','left':_0x8876cf,'top':_0x455084,'width':_0x773801,'height':_0x4af633,'z-index':0x3
});
_0x6359f8[_0x3ee7de]['font-size']&&ig['domHandler']['css'](_0x50172e,{
'font-size':_0x6359f8[_0x3ee7de]['font-size']*_0xf61a5+'px'
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'isEnabled':!0x0,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0xd9a85,_0x1eba7c,_0x1777c0){
this['parent'](_0xd9a85,_0x1eba7c,_0x1777c0);
ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'kill':function(){
this['parent']();

},'changeInteractable':function(_0x56ce7d){
(ig['Fullscreen']['interactable']=_0x56ce7d)?this['show']():this['hide']();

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
var _0x4e1a3e=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x4e1a3e?(ig['domHandler']['show'](_0x4e1a3e),ig['domHandler']['attr'](_0x4e1a3e,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'hide':function(){
var _0x4bb428=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x4bb428&&ig['domHandler']['hide'](_0x4bb428);

},'show':function(){
var _0x167d5e=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x167d5e&&ig['domHandler']['show'](_0x167d5e);

},'update':function(_0x451043,_0x35d7e4){
_0x451043=this['pos']['x'];
_0x35d7e4=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0x451043&&this['prevPos']['y']===_0x35d7e4)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x451043,this['prevPos']['y']=_0x35d7e4);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x36ae89=this['identifier'],_0x59b97f=this['invisImagePath'],_0x3a026c=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x3a026c,'id',_0x36ae89);
ig['domHandler']['attr'](_0x3a026c,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x41202e=ig['domHandler']['create']('a'),_0x239fd8=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x239fd8,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x239fd8,'src',_0x59b97f);
_0x59b97f=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x112f56=ig['domHandler']['getElementById']('#canvas'),_0x112f56=ig['domHandler']['getOffsets'](_0x112f56),_0x9f5393=_0x112f56['left'],_0x55de2a=_0x112f56['top'];
console['log'](_0x112f56['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x112f56=Math['floor'](_0x9f5393+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x55de2a=Math['floor'](_0x55de2a+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x9f5393=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x59b97f=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x112f56=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x55de2a=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x9f5393=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x59b97f=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x112f56=ig['domHandler']['getElementById']('#canvas'),_0x112f56=ig['domHandler']['getOffsets'](_0x112f56),_0x9f5393=_0x112f56['left'],_0x55de2a=_0x112f56['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x112f56=Math['floor'](_0x9f5393+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x55de2a=Math['floor'](_0x55de2a+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x9f5393=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x59b97f=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x112f56=Math['floor'](_0x9f5393+this['pos']['x']*_0x59b97f)+'px',_0x55de2a=Math['floor'](_0x55de2a+this['pos']['y']*_0x59b97f)+'px',_0x9f5393=Math['floor'](this['size']['x']*_0x59b97f)+'px',_0x59b97f=Math['floor'](this['size']['y']*_0x59b97f)+'px');
ig['domHandler']['css'](_0x3a026c,{
'float':'left','position':'absolute','left':_0x112f56,'top':_0x55de2a,'width':_0x9f5393,'height':_0x59b97f,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x3a026c,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x41202e,_0x239fd8);
ig['domHandler']['appendChild'](_0x3a026c,_0x41202e);
ig['domHandler']['appendToBody'](_0x3a026c);
ig['Fullscreen']['divs'][_0x36ae89]={

};
ig['Fullscreen']['divs'][_0x36ae89]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x36ae89]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x36ae89]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x36ae89]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x10be0b,_0x221f3a,_0x2891c5){
switch(_0x2891c5){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x10be0b,_0x221f3a);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x10be0b,_0x221f3a);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x10be0b,_0x221f3a);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x10be0b,_0x221f3a);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x10be0b,_0x221f3a);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x10be0b,_0x221f3a);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x10be0b,_0x221f3a);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x10be0b,_0x221f3a);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x10be0b,_0x221f3a);
default:return this['toAnchorDefault'](_0x10be0b,_0x221f3a);

}
},'toAnchorDefault':function(_0x4117f9,_0x26982e){
return{
'x':_0x4117f9+(this['width']-this['originalWidth'])/0x2,'y':_0x26982e+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x43b124,_0x1c8a48){
return{
'x':_0x43b124+this['halfWidth'],'y':_0x1c8a48+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x4a07ce,_0x22c1a8){
return{
'x':_0x4a07ce,'y':_0x22c1a8+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x37d40e,_0x135bd8){
return{
'x':_0x37d40e+this['halfWidth'],'y':_0x135bd8
};

},'toAnchorRightMiddle':function(_0x104e70,_0x1d43aa){
return{
'x':_0x104e70+this['width'],'y':_0x1d43aa+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x274de1,_0x419a45){
return{
'x':_0x274de1+this['halfWidth'],'y':_0x419a45+this['height']
};

},'toAnchorTopLeft':function(_0x5e10ac,_0xc04d99){
return{
'x':_0x5e10ac,'y':_0xc04d99
};

},'toAnchorBottomLeft':function(_0x12a1c2,_0x2fc3be){
return{
'x':_0x12a1c2,'y':_0x2fc3be+this['height']
};

},'toAnchorTopRight':function(_0x1d7c40,_0x30600f){
return{
'x':_0x1d7c40+this['width'],'y':_0x30600f
};

},'toAnchorBottomRight':function(_0x4a2a9a,_0x2d19a1){
return{
'x':_0x4a2a9a+this['width'],'y':_0x2d19a1+this['height']
};

},'drawScaledImage':function(_0x34603c,_0x50167f,_0x49e85c,_0xdc63a5,_0x4bb95a,_0x32c594,_0x30137d){
_0x32c594||(_0x32c594=0x0);
_0x30137d||(_0x30137d=0x0);
var _0x374745=ig['system']['context'];
_0x374745['save']();
_0x374745['translate'](_0x50167f,_0x49e85c);
(0x1!=_0xdc63a5||0x1!=_0x4bb95a)&&_0x374745['scale'](_0xdc63a5,_0x4bb95a);
_0x34603c['draw'](-_0x34603c['width']*_0x32c594,-_0x34603c['height']*_0x30137d);
_0x374745['restore']();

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
var _0x4103f5=window['innerWidth'],_0x42f059=window['innerHeight'],_0x37300c=_0x4103f5/_0x42f059,_0x154d45=this['originalResolution']['x']/this['originalResolution']['y'],_0x58e8fc=0x0,_0x470e19=0x0;
this['windowSize']=new Vector2(_0x4103f5,_0x42f059);
_0x37300c<_0x154d45?(_0x58e8fc=this['originalResolution']['x'],_0x470e19=_0x58e8fc/_0x37300c,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x470e19/this['originalResolution']['y']):(_0x470e19=this['originalResolution']['y'],_0x58e8fc=_0x470e19*_0x37300c,ig['responsive']['scaleX']=_0x58e8fc/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1);
this['scaleRatioMultiplier']=new Vector2(_0x4103f5/_0x58e8fc,_0x42f059/_0x470e19);
this['desktop']['actualResolution']=new Vector2(_0x58e8fc,_0x470e19);
this['mobile']['actualResolution']=new Vector2(_0x58e8fc,_0x470e19);
this['desktop']['actualSize']=new Vector2(_0x4103f5,_0x42f059);
this['mobile']['actualSize']=new Vector2(_0x4103f5,_0x42f059);
ig['responsive']['width']=_0x58e8fc;
ig['responsive']['height']=_0x470e19;
ig['responsive']['halfWidth']=_0x58e8fc/0x2;
ig['responsive']['halfHeight']=_0x470e19/0x2;
ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x9e97aa=0x0;
_0x9e97aa<this['coreDivsToResize']['length'];
_0x9e97aa++){
var _0xee37cd=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x9e97aa]),_0x15e58e=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x161467=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x15e58e&&(_0x15e58e=0x0);
0x0>_0x161467&&(_0x161467=0x0);
ig['domHandler']['resizeOffset'](_0xee37cd,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x15e58e,_0x161467);

}for(var _0x339580 in this['adsToResize'])_0x9e97aa=ig['domHandler']['getElementById']('#'+_0x339580),_0xee37cd=ig['domHandler']['getElementById']('#'+_0x339580+'-Box'),_0x15e58e=(window['innerWidth']-this['adsToResize'][_0x339580]['box-width'])/0x2+'px',_0x161467=(window['innerHeight']-this['adsToResize'][_0x339580]['box-height'])/0x2+'px',_0x9e97aa&&ig['domHandler']['css'](_0x9e97aa,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0xee37cd&&ig['domHandler']['css'](_0xee37cd,{
'left':_0x15e58e,'top':_0x161467
});
_0x9e97aa=ig['domHandler']['getElementById']('#canvas');
_0xee37cd=ig['domHandler']['getOffsets'](_0x9e97aa);
_0x9e97aa=_0xee37cd['left'];
_0xee37cd=_0xee37cd['top'];
_0x15e58e=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x339580 in this['dynamicClickableEntityDivs'])_0x161467=ig['domHandler']['getElementById']('#'+_0x339580),ig['domHandler']['css'](_0x161467,{
'float':'left','position':'absolute','left':Math['floor'](_0x9e97aa+this['dynamicClickableEntityDivs'][_0x339580]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0xee37cd+this['dynamicClickableEntityDivs'][_0x339580]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x339580]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x339580]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x339580]['font-size']&&ig['domHandler']['css'](_0x161467,{
'font-size':this['dynamicClickableEntityDivs'][_0x339580]['font-size']*_0x15e58e+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();
0x1==ig['loader']['status']&&(console['log']('redraw\x20loader'),ig['loader']['draw']());
ig['game']&&(ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x26ae89=window['innerWidth'],_0x1b0657=window['innerHeight'],_0x258b31=_0x26ae89/_0x1b0657,_0x2151e0=ig['responsive']['originalWidth'],_0x5e19a5=ig['responsive']['originalHeight'],_0x460884=_0x2151e0/_0x5e19a5,_0x43e10a=Math['max'](_0x2151e0,_0x5e19a5);
ig['ua']['mobile']&&(_0x43e10a=0x280);
minSize=Math['min'](_0x2151e0,_0x5e19a5);
_0x258b31>_0x460884?(_0x1b0657>_0x5e19a5&&(_0x1b0657=_0x5e19a5),_0x26ae89=Math['floor'](window['innerWidth']/window['innerHeight']*_0x1b0657),_0x26ae89>_0x43e10a&&(_0x26ae89=_0x43e10a),_0x1b0657=Math['floor'](window['innerHeight']/window['innerWidth']*_0x26ae89)):(_0x26ae89>_0x2151e0&&(_0x26ae89=_0x2151e0),_0x1b0657=Math['floor'](window['innerHeight']/window['innerWidth']*_0x26ae89),_0x1b0657>_0x43e10a&&(_0x1b0657=_0x43e10a),_0x26ae89=Math['floor'](window['innerWidth']/window['innerHeight']*_0x1b0657));
_0x2151e0=_0x258b31=0x1;
window['innerWidth']>_0x43e10a&&(_0x258b31=window['innerWidth']/_0x43e10a);
window['innerHeight']>_0x43e10a&&(_0x2151e0=window['innerHeight']/_0x43e10a);
wgl['system']['engine']['setSize'](_0x26ae89,_0x1b0657);
wgl['system']['engine']['resize']();
wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x258b31,_0x2151e0));
ig['gameScene']['zoomFactor']=0x1;
ig['ua']['mobile']&&minSize<_0x43e10a&&(ig['gameScene']['zoomFactor']=_0x43e10a/minSize);
ig['wglW']=_0x26ae89;
ig['wglH']=_0x1b0657;
ig['wglInnerW']=window['innerWidth'];
ig['wglInnerH']=window['innerHeight'];
console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
});
ig['Entity']['inject']({
'init':function(_0x48291d,_0x590bd6,_0x300d4f){
this['parent'](_0x48291d,_0x590bd6,_0x300d4f);
this['anchorType']='none';
this['anchoredPositionX']=_0x48291d;
this['anchoredPositionY']=_0x590bd6;

},'setAnchoredPosition':function(_0x4db545,_0x1419a3,_0x562f24){
_0x562f24||(_0x562f24='default');
this['anchorType']=_0x562f24;
this['anchoredPositionX']=_0x4db545;
this['anchoredPositionY']=_0x1419a3;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x153e82=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x153e82['x'];
this['pos']['y']=_0x153e82['y'];

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.textwrapper')['defines'](function(){
ig['Textwrapper']=ig['Class']['extend']({
'textFontSize':0xe,'textFont':'Impact,\x20Charcoal,\x20sans-serif','textLineHeight':0x14,'init':function(_0x4e87e5,_0x57dd9b){
_0x4e87e5&&(this['textSize']=_0x4e87e5,this['textLineHeight']=1.5*_0x4e87e5);
_0x57dd9b&&(this['textFont']=_0x57dd9b);

},'wrapText':function(_0x47d81f,_0x58ba1e){
if(!_0x47d81f||''==_0x47d81f||0x0>=_0x58ba1e)return[];
var _0x11af76=ig['system']['context'];
_0x11af76['font']=this['textSize']+'px\x20'+this['textFont'];
var _0x54273f=_0x47d81f['split']('\x20'),_0x2dc363='',_0x54f1b0=[];
if(0x1==_0x54273f['length'])for(var _0x1d6c52=0x0;
_0x1d6c52<_0x47d81f['length'];
_0x1d6c52++){
var _0x4eb011=_0x2dc363+_0x47d81f[_0x1d6c52],_0x3c6ca8=_0x11af76['measureText'](_0x4eb011),_0x3c6ca8=_0x3c6ca8['width'];
_0x3c6ca8>_0x58ba1e&&0x0<_0x1d6c52?(_0x54f1b0['push'](_0x2dc363),_0x2dc363=_0x47d81f[_0x1d6c52]):_0x2dc363=_0x4eb011;

}else for(_0x1d6c52=0x0;
_0x1d6c52<_0x54273f['length'];
_0x1d6c52++)_0x4eb011=_0x2dc363+_0x54273f[_0x1d6c52]+'\x20',_0x3c6ca8=_0x11af76['measureText'](_0x4eb011),_0x3c6ca8=_0x3c6ca8['width'],_0x3c6ca8>_0x58ba1e&&0x0<_0x1d6c52?(_0x54f1b0['push'](_0x2dc363),_0x2dc363=_0x54273f[_0x1d6c52]+'\x20'):_0x2dc363=_0x4eb011;
_0x54f1b0['push'](_0x2dc363);
return _0x54f1b0;

},'drawTextList':function(_0x3129fc,_0x37be0d,_0x2d43b6){
if(_0x3129fc&&_0x3129fc['length']&&!(0x0>=_0x3129fc['length']))for(var _0x249da6=ig['system']['context'],_0x5bc5e6=0x0,_0x357721=0x0;
_0x357721<_0x3129fc['length'];
_0x357721++)_0x249da6['fillText'](_0x3129fc[_0x357721],_0x37be0d,_0x2d43b6+_0x5bc5e6),_0x5bc5e6+=this['textLineHeight'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x5ea42b,_0x4d68e3,_0x140156,_0x440bb3){
this['r']=_0x5ea42b||0x0;
this['g']=_0x4d68e3||0x0;
this['b']=_0x140156||0x0;
this['a']=_0x440bb3||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x57bb60=this['r']['toString'](0x10),_0x34f07f=this['g']['toString'](0x10),_0x2a00b1=this['b']['toString'](0x10);
0x2>_0x57bb60['length'];
)_0x57bb60='0'+_0x57bb60;
for(;
0x2>_0x34f07f['length'];
)_0x34f07f='0'+_0x34f07f;
for(;
0x2>_0x2a00b1['length'];
)_0x2a00b1='0'+_0x2a00b1;
return'#'+_0x57bb60+_0x34f07f+_0x2a00b1;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x637572,_0x5c6a80,_0x3a1f52){
this['parent'](_0x637572,_0x5c6a80,_0x3a1f52);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x637572=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x5c6a80=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x637572['chain'](_0x5c6a80);
_0x637572['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x41bb6e){
for(k in dynamicClickableEntityDivs)if(k==_0x41bb6e)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x1a84f2,_0x2f1bef,_0x1a405d){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x1a84f2)?(ig['game']['showOverlay']([_0x1a84f2]),$('#'+_0x1a84f2)['find']('[href]')['attr']('href',_0x2f1bef)):this['createClickableOutboundLayer'](_0x1a84f2,_0x2f1bef,'media/graphics/misc/invisible.png',_0x1a405d));

},'createClickableOutboundLayer':function(_0x1c5776,_0x5762df,_0x4c251d,_0x1d32de){
var _0x3039aa=ig['$new']('div');
_0x3039aa['id']=_0x1c5776;
document['body']['appendChild'](_0x3039aa);
_0x3039aa=$('#'+_0x3039aa['id']);
_0x3039aa['css']('float','left');
_0x3039aa['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x2c3a5e=window['innerHeight']/mobileHeight,_0x142de2=window['innerWidth']/mobileWidth;
_0x3039aa['css']('left',this['pos']['x']*_0x142de2);
_0x3039aa['css']('top',this['pos']['y']*_0x2c3a5e);
_0x3039aa['css']('width',this['size']['x']*_0x142de2);
_0x3039aa['css']('height',this['size']['y']*_0x2c3a5e);

}else _0x2c3a5e=w/0x2-destW/0x2,_0x142de2=h/0x2-destH/0x2,console['log'](_0x2c3a5e,_0x142de2),_0x3039aa['css']('left',_0x2c3a5e+this['pos']['x']*multiplier),_0x3039aa['css']('top',_0x142de2+this['pos']['y']*multiplier),_0x3039aa['css']('width',this['size']['x']*multiplier),_0x3039aa['css']('height',this['size']['y']*multiplier);
_0x1d32de?_0x3039aa['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x5762df+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x4c251d+'\x27></a>'):_0x3039aa['html']('<a\x20href=\x27'+_0x5762df+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x4c251d+'\x27></a>');
dynamicClickableEntityDivs[_0x1c5776]={

};
dynamicClickableEntityDivs[_0x1c5776]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x1c5776]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x1c5776]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x1c5776]['entity_pos_y']=this['pos']['y'];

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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x5be62d,_0x220d3a,_0x16593b){
this['parent'](_0x5be62d,_0x220d3a,_0x16593b);
!ig['global']['wm']&&!isNaN(_0x16593b['zIndex'])&&(this['zIndex']=_0x16593b['zIndex']);
_0x5be62d=Math['floor'](0x100*Math['random']());
_0x220d3a=Math['floor'](0x100*Math['random']());
_0x16593b=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x5be62d+','+_0x16593b+','+_0x220d3a+',1)';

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
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0xe1b7d0){
this['pos']=new Vector2(_0xe1b7d0['pos']['x'],_0xe1b7d0['pos']['y']);
this['size']=new Vector2(_0xe1b7d0['size']['x'],_0xe1b7d0['size']['y']);
var _0x238d36='more-games',_0x20e7a5='www.google.com',_0xf44b23=!0x1;
_0xe1b7d0['div_layer_name']&&(_0x238d36=_0xe1b7d0['div_layer_name']);
_0xe1b7d0['link']&&(_0x20e7a5=_0xe1b7d0['link']);
_0xe1b7d0['newWindow']&&(_0xf44b23=_0xe1b7d0['newWindow']);
this['createClickableLayer'](_0x238d36,_0x20e7a5,_0xf44b23);

},'createClickableLayer':function(_0x2dce58,_0x1d5ec9,_0x23dbc4){
this['identifier']=_0x2dce58;
var _0x396e56=ig['domHandler']['getElementById']('#'+_0x2dce58);
_0x396e56?(ig['domHandler']['show'](_0x396e56),ig['domHandler']['attr'](_0x396e56,'href',_0x1d5ec9)):this['createClickableOutboundLayer'](_0x2dce58,_0x1d5ec9,this['invisImagePath'],_0x23dbc4);

},'update':function(_0x512a2a,_0x2aea49){
this['pos']['x']==_0x512a2a&&this['pos']['y']==_0x2aea49||(this['pos']['x']=_0x512a2a,this['pos']['y']=_0x2aea49,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'createClickableOutboundLayer':function(_0x7fc2bb,_0x5529ef,_0x310c7f,_0x4a35ab){
var _0x2fbba3=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x2fbba3,'id',_0x7fc2bb);
var _0x3a70d1=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x2fbba3,'mousedown',function(_0x2307e8){
_0x2307e8['preventDefault']();

});
_0x4a35ab?(ig['domHandler']['attr'](_0x3a70d1,'href',_0x5529ef),ig['domHandler']['attr'](_0x3a70d1,'target','_blank')):ig['domHandler']['attr'](_0x3a70d1,'href',_0x5529ef);
_0x5529ef=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x5529ef,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x5529ef,'src',_0x310c7f);
_0x310c7f=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x4a35ab=ig['domHandler']['getElementById']('#canvas');
_0x4a35ab=ig['domHandler']['getOffsets'](_0x4a35ab);
var _0xb77758=_0x4a35ab['left'],_0x12f22f=_0x4a35ab['top'];
console['log'](_0x4a35ab['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x4a35ab=Math['floor'](_0xb77758+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x12f22f=Math['floor'](_0x12f22f+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0xb77758=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x310c7f=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x4a35ab=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x12f22f=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0xb77758=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x310c7f=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x4a35ab=ig['domHandler']['getElementById']('#canvas'),_0x4a35ab=ig['domHandler']['getOffsets'](_0x4a35ab),_0xb77758=_0x4a35ab['left'],_0x12f22f=_0x4a35ab['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x4a35ab=Math['floor'](_0xb77758+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x12f22f=Math['floor'](_0x12f22f+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0xb77758=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x310c7f=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x4a35ab=Math['floor'](_0xb77758+this['pos']['x']*_0x310c7f)+'px',_0x12f22f=Math['floor'](_0x12f22f+this['pos']['y']*_0x310c7f)+'px',_0xb77758=Math['floor'](this['size']['x']*_0x310c7f)+'px',_0x310c7f=Math['floor'](this['size']['y']*_0x310c7f)+'px');
ig['domHandler']['css'](_0x2fbba3,{
'float':'left','position':'absolute','left':_0x4a35ab,'top':_0x12f22f,'width':_0xb77758,'height':_0x310c7f,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x2fbba3,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x3a70d1,_0x5529ef);
ig['domHandler']['appendChild'](_0x2fbba3,_0x3a70d1);
ig['domHandler']['appendToBody'](_0x2fbba3);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x7fc2bb]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x7fc2bb]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x7fc2bb]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x7fc2bb]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x7fc2bb]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x421c49,_0x5e94db,_0x383ae2){
this['parent'](_0x421c49,_0x5e94db,_0x383ae2);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x383ae2&&_0x383ae2['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x383ae2['div_layer_name']?_0x383ae2['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x4fba08=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x4fba08);

},'hide':function(){
var _0x5e35e5=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x5e35e5);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x22a815,_0x5f1260,_0x357f60){
this['parent'](_0x22a815,_0x5f1260,_0x357f60);
if(_0x357f60)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x22a815=_0x357f60['div_layer_name'],console['log']('settings.centralize:',_0x357f60['centralize']),_0x357f60['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x22a815='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x22a815,'centralize':centralize
});

}catch(_0x1d217a){
console['log'](_0x1d217a);

}this['kill']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/menu/moregames_btn.png',0x64,0x64),'size':{
'x':0x64,'y':0x64
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x15c772,_0x21f1ce,_0x482e37){
ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
this['parent'](_0x15c772,_0x21f1ce,_0x482e37);
this['setAnchoredPosition'](_0x15c772-this['size']['x']/0x2,_0x21f1ce-this['size']['y']/0x2,'center-middle');
ig['global']['wm']||(this['div_layer_name']=_0x482e37['div_layer_name']?_0x482e37['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent']();
this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0x4ef2a2=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x4ef2a2&&ig['domHandler']['show'](_0x4ef2a2);

},'hide':function(){
var _0x2c5d31=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x2c5d31&&ig['domHandler']['hide'](_0x2c5d31);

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
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x3baeab,_0x3af0fd,_0x3acc54){
this['parent'](_0x3baeab,_0x3af0fd,_0x3acc54);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x19f3e5){
console['log'](_0x19f3e5);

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
var _0x3c7fd9=ig['system']['context'];
_0x3c7fd9['save']();
var _0x1cbabb=ig['system']['width']/0x2,_0x4a7ccd=ig['system']['height']/0x2;
_0x3c7fd9['translate'](_0x1cbabb,_0x4a7ccd);
_0x3c7fd9['rotate'](this['move']*Math['PI']/0xb4);
_0x3c7fd9['beginPath']();
_0x3c7fd9['moveTo'](0x0,0x0);
for(var _0x5de7a7=0x0,_0x526d5a=0x1;
0x30>=_0x526d5a;
_0x526d5a+=0x1)_0x3c7fd9['lineTo'](0x0+0x320*Math['cos'](0x2*_0x526d5a*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x526d5a*Math['PI']/0x30)),_0x5de7a7++,0x2==_0x5de7a7&&(_0x5de7a7=0x0,_0x3c7fd9['lineTo'](0x0,0x0));
_0x3c7fd9['translate'](-_0x1cbabb,-_0x4a7ccd);
_0x1cbabb=_0x3c7fd9['createRadialGradient'](_0x1cbabb,_0x4a7ccd,0x64,_0x1cbabb,_0x4a7ccd,0xfa);
_0x1cbabb['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x1cbabb['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x3c7fd9['fillStyle']=_0x1cbabb;
_0x3c7fd9['fill']();
_0x3c7fd9['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x5293f4,_0x3135b3,_0x163c90){
this['parent'](_0x5293f4,_0x3135b3,_0x163c90);

},'ready':function(){
!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&(this['initTimer']=new ig['Timer'](0.1));

},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x414de5){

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

}catch(_0x49b620){
console['log'](_0x49b620);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'drawKittyOpening':function(){
var _0x454d26=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x454d26['addColorStop'](0x0,'#ffed94');
_0x454d26['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x454d26;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0xa390de){
this['objectArray']['push'](_0xa390de);

},'clickObject':function(_0x6769cd){
this['isFirstPressed']&&'function'==typeof _0x6769cd['clicked']&&(_0x6769cd['clicked'](),this['addToClickedObjectList'](_0x6769cd));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x6769cd['clicking']&&_0x6769cd['clicking']();
this['isReleased']&&'function'==typeof _0x6769cd['released']&&(_0x6769cd['released'](),this['removeFromClickedObjectList'](_0x6769cd));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x40d9c2=null,_0x5a3b06=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x5a3b06&&(_0x5a3b06=this['objectArray'][a]['zIndex'],_0x40d9c2=this['objectArray'][a]);
if(null!=_0x40d9c2)null!=this['hoveringItem']?this['hoveringItem']!=_0x40d9c2&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x40d9c2['over']&&_0x40d9c2['over']()):'function'==typeof _0x40d9c2['over']&&_0x40d9c2['over'](),this['hoveringItem']=_0x40d9c2,this['clickObject'](_0x40d9c2),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x40d9c2=0x0;
_0x40d9c2<this['clickedObjectList']['length'];
_0x40d9c2++)_0x5a3b06=this['clickedObjectList'][_0x40d9c2],'function'==typeof _0x5a3b06['releasedOutside']&&_0x5a3b06['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x49ac1c){
this['clickedObjectList']['push'](_0x49ac1c);

},'removeFromClickedObjectList':function(_0x182214){
for(var _0x4f316f=[],_0x57e71e=0x0;
_0x57e71e<this['clickedObjectList']['length'];
_0x57e71e++){
var _0x108aa8=this['clickedObjectList'][_0x57e71e];
_0x108aa8!=_0x182214&&_0x4f316f['push'](_0x108aa8);

}this['clickedObjectList']=_0x4f316f;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x2e15c3,_0x3960dd,_0xf0cad8){
this['parent'](_0x2e15c3,_0x3960dd,_0xf0cad8);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x44a7eb,_0x41aa8c,_0x560b34){
this['parent'](_0x44a7eb,_0x41aa8c,_0x560b34);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x1cc98d){
for(k in dynamicClickableEntityDivs)if(k==_0x1cc98d)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x25a1e1,_0x369d2f,_0x52ca8c){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x25a1e1)?(ig['game']['showOverlay']([_0x25a1e1]),$('#'+_0x25a1e1)['find']('[href]')['attr']('href',_0x369d2f)):this['createClickableOutboundLayer'](_0x25a1e1,_0x369d2f,'media/graphics/misc/invisible.png',_0x52ca8c));

},'createClickableOutboundLayer':function(_0x1e3739,_0x2e1bf1,_0x1ab9e8,_0x5f17f2){
var _0xcbc38d=ig['$new']('div');
_0xcbc38d['id']=_0x1e3739;
document['body']['appendChild'](_0xcbc38d);
$('#'+_0xcbc38d['id'])['css']('float','left');
$('#'+_0xcbc38d['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0xcbc38d['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0xcbc38d['id'])['css']('position','absolute');
var _0x21dfb7=w/0x2-destW/0x2,_0x540b8e=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0xcbc38d['id'])['css']('left',this['pos']['x']),$('#'+_0xcbc38d['id'])['css']('top',this['pos']['y'])):($('#'+_0xcbc38d['id'])['css']('left',_0x21dfb7+this['pos']['x']*multiplier),$('#'+_0xcbc38d['id'])['css']('top',_0x540b8e+this['pos']['y']*multiplier));
_0x5f17f2?$('#'+_0xcbc38d['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x2e1bf1+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1ab9e8+'\x27></a>'):$('#'+_0xcbc38d['id'])['html']('<a\x20href=\x27'+_0x2e1bf1+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1ab9e8+'\x27></a>');
dynamicClickableEntityDivs[_0x1e3739]={

};
dynamicClickableEntityDivs[_0x1e3739]['width']=$('#'+_0xcbc38d['id'])['width']();
dynamicClickableEntityDivs[_0x1e3739]['height']=$('#'+_0xcbc38d['id'])['height']();
dynamicClickableEntityDivs[_0x1e3739]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x1e3739]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x3be952=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x3be952['length'];
i++)_0x3be952[i]!=this&&(_0x3be952[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x372772=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x372772['length'];
i++)_0x372772[i]!=this&&(_0x372772[i]['isSelected']=!0x1);

},'update':function(){
this['parent']();
this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.database.gamedata')['defines'](function(){
ig['gameData']={
'MovementLimit':0xfa,'ScoreMultiplier':0.05,'PowerUpSpeedDuration':0xf,'PowerUpShieldDuration':0xf,'MagnetDuration':0xa,'RampDuration':0x2,'StartSpeed':0.7,'DistanceTier':[0x3,0xa],'Boats':[{
'BoatId':'boat00','Speed':0.6,'Ammo':0x3,'Shield':!0x1,'ShieldDuration':0x0,'Price':0x0
},{
'BoatId':'boat01','Speed':0x1,'Ammo':0x3,'Shield':!0x1,'ShieldDuration':0x0,'Price':0x64
},{
'BoatId':'boat02','Speed':0.6,'Ammo':0x3,'Shield':!0x0,'ShieldDuration':0x5,'Price':0x1f4
},{
'BoatId':'boat03','Speed':0.8,'Ammo':0x6,'Shield':!0x1,'ShieldDuration':0x0,'Price':0x5dc
},{
'BoatId':'boat04','Speed':0x1,'Ammo':0x9,'Shield':!0x0,'ShieldDuration':0x5,'Price':0xfa0
}]
};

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
ig['module']('game.entities.buttons.button-play')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonPlay=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/menu/play_btn.png',0x7e,0x7e),'onClickCallback':null,'size':{
'x':0x7e,'y':0x7e
},'initPosY':null,'init':function(_0x5b0220,_0x18fefc,_0x3b5758){
this['parent'](_0x5b0220,_0x18fefc,_0x3b5758);
this['addAnim']('idle',0x1,[0x0]);
null!=_0x3b5758['onClicked']&&(this['onClickCallback']=_0x3b5758['onClicked']);

},'clicked':function(){
this['isEnabled']&&(null==this['initPosY']&&(this['initPosY']=this['anchoredPositionY']),this['tween']({
'anchoredPositionY':this['initPosY']+0x5
},0.2,{

})['start']());

},'clicking':function(){

},'leave':function(){
this['anchoredPositionY']!=this['initPosY']&&this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start']();

},'released':function(){
if(this['isEnabled']&&(this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start'](),null!=this['onClickCallback']))this['onClickCallback']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-setting')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSetting=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/menu/setting_btn.png',0x64,0x64),'onClickCallback':null,'size':{
'x':0x64,'y':0x64
},'initPosY':null,'init':function(_0x451c16,_0x410856,_0x3bcb1e){
this['parent'](_0x451c16,_0x410856,_0x3bcb1e);
this['addAnim']('idle',0x1,[0x0]);
null!=_0x3bcb1e['onClicked']&&(this['onClickCallback']=_0x3bcb1e['onClicked']);

},'clicked':function(){
this['isEnabled']&&(null==this['initPosY']&&(this['initPosY']=this['anchoredPositionY']),this['tween']({
'anchoredPositionY':this['initPosY']+0x5
},0.2,{

})['start']());

},'leave':function(){
this['anchoredPositionY']!=this['initPosY']&&this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start']();

},'clicking':function(){

},'released':function(){
if(this['isEnabled']&&(this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start'](),null!=this['onClickCallback']))this['onClickCallback']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-shop')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonShop=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/menu/shop_btn.png',0x64,0x64),'onClickCallback':null,'isEnabled':!0x0,'size':{
'x':0x64,'y':0x64
},'initPosX':null,'initPosY':null,'init':function(_0x800458,_0x4804f0,_0x4d4f82){
this['parent'](_0x800458,_0x4804f0,_0x4d4f82);
this['addAnim']('idle',0x1,[0x0]);
null!=_0x4d4f82['onClicked']&&(this['onClickCallback']=_0x4d4f82['onClicked']);

},'update':function(){
null!=this['controller']&&(null==this['initPosX']&&(this['initPosX']=this['anchoredPositionX']),this['anchoredPositionX']=this['initPosX']+this['controller']['xPos']);
this['parent']();

},'clicked':function(){
this['isEnabled']&&(null==this['initPosY']&&(this['initPosY']=this['anchoredPositionY']),this['tween']({
'anchoredPositionY':this['initPosY']+0x5
},0.2,{

})['start']());

},'clicking':function(){

},'leave':function(){
this['anchoredPositionY']!=this['initPosY']&&this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start']();

},'released':function(){
if(this['isEnabled']&&(this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start'](),null!=this['onClickCallback']))this['onClickCallback']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-help')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonHelp=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/menu/help_btn.png',0x2d,0x2d),'onClickCallback':null,'isEnabled':!0x0,'size':{
'x':0x2d,'y':0x2d
},'initPosX':null,'initPosY':null,'init':function(_0x4a306a,_0x287659,_0x1a0f39){
this['parent'](_0x4a306a,_0x287659,_0x1a0f39);
this['addAnim']('idle',0x1,[0x0]);
null!=_0x1a0f39['onClicked']&&(this['onClickCallback']=_0x1a0f39['onClicked']);

},'update':function(){
null!=this['controller']&&(null==this['initPosX']&&(this['initPosX']=this['anchoredPositionX']),this['anchoredPositionX']=this['initPosX']+this['controller']['xPos']);
this['parent']();

},'clicked':function(){
this['isEnabled']&&(null==this['initPosY']&&(this['initPosY']=this['anchoredPositionY']),this['tween']({
'anchoredPositionY':this['initPosY']+0x5
},0.2,{

})['start']());

},'leave':function(){
this['anchoredPositionY']!=this['initPosY']&&this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start']();

},'clicking':function(){

},'released':function(){
if(this['isEnabled']&&(this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start'](),null!=this['onClickCallback']))this['onClickCallback']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.popup-controller')['requires']('impact.entity')['defines'](function(){
EntityPopupController=ig['Entity']['extend']({
'childArr':[],'spawnEntity':function(_0x4feb34,_0x20b4ee,_0x14e14f,_0xacf00e){
_0x4feb34=ig['game']['spawnEntity'](_0x4feb34,this['pos']['x']+_0x20b4ee,this['pos']['y']+_0x14e14f,_0xacf00e);
_0x4feb34['childX']=_0x20b4ee;
_0x4feb34['childY']=_0x14e14f;
this['childArr']['push'](_0x4feb34);
return _0x4feb34;

},'kill':function(){
console['log']('Child\x20in\x20popup\x20'+this['childArr']['length']);
for(var _0x45cd19=this['childArr']['length']-0x1;
0x0<=_0x45cd19;
_0x45cd19--)this['childArr']['pop']()['kill']();
this['childArr']=null;
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-home')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonHome=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/settings/home_btn.png',0x64,0x64),'isEnabled':!0x0,'onClickCallback':null,'initPosX':null,'size':{
'x':0x64,'y':0x64
},'initPosY':null,'init':function(_0x4cd091,_0x4102e9,_0xf1825c){
this['parent'](_0x4cd091,_0x4102e9,_0xf1825c);
this['initPosX']=_0x4cd091-this['size']['x']/0x2;
this['setAnchoredPosition'](_0x4cd091-this['size']['x']/0x2+this['xPos'],_0x4102e9,this['anchor']);
this['addAnim']('idle',0x1,[0x0]);
null!=_0xf1825c['onClicked']&&(this['onClickCallback']=_0xf1825c['onClicked']);

},'update':function(){
this['parent']();
null!=this['controller']&&(this['anchoredPositionX']=this['initPosX']+this['controller']['xPos']);

},'clicked':function(){
console['log']('Clicked\x20home\x20button');
this['isEnabled']&&(null==this['initPosY']&&(this['initPosY']=this['anchoredPositionY']),this['tween']({
'anchoredPositionY':this['initPosY']+0x5
},0.2,{

})['start']());

},'clicking':function(){

},'leave':function(){
this['anchoredPositionY']!=this['initPosY']&&this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start']();

},'released':function(){
if(this['isEnabled']&&(this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start'](),null!=this['onClickCallback']))this['onClickCallback']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-resume')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonResume=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/settings/resume_btn.png',0x64,0x64),'isEnabled':!0x0,'onClickCallback':null,'size':{
'x':0x64,'y':0x64
},'initPosX':null,'initPosY':null,'init':function(_0x5de9d8,_0xa2e4ef,_0x5f0f8a){
this['parent'](_0x5de9d8,_0xa2e4ef,_0x5f0f8a);
this['addAnim']('idle',0x1,[0x0]);
null!=_0x5f0f8a['onClicked']&&(this['onClickCallback']=_0x5f0f8a['onClicked']);

},'update':function(){
null!=this['controller']&&(null==this['initPosX']&&(this['initPosX']=this['anchoredPositionX']),this['anchoredPositionX']=this['initPosX']+this['controller']['xPos']);
this['parent']();

},'clicked':function(){
this['isEnabled']&&(null==this['initPosY']&&(this['initPosY']=this['anchoredPositionY']),this['tween']({
'anchoredPositionY':this['initPosY']+0x5
},0.2,{

})['start']());

},'clicking':function(){

},'leave':function(){
this['anchoredPositionY']!=this['initPosY']&&this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start']();

},'released':function(){
if(this['isEnabled']&&(this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start'](),null!=this['onClickCallback']))this['onClickCallback']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-toggle')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonToggle=EntityButton['extend']({
'onImage':new ig['Image']('media/graphics/sprites/settings/on_toggle.png'),'offImage':new ig['Image']('media/graphics/sprites/settings/off_toggle.png'),'isEnabled':!0x0,'onClickCallback':null,'state':null,'size':{
'x':0xd2,'y':0x4b
},'initPosX':null,'initPosY':null,'init':function(_0x2b5004,_0xf3d226,_0x39d5c5){
this['parent'](_0x2b5004,_0xf3d226,_0x39d5c5);
null!=_0x39d5c5['stete']&&(this['state']=_0x39d5c5['state']);
null!=_0x39d5c5['onClicked']&&(this['onClickCallback']=_0x39d5c5['onClicked']);

},'update':function(){
null!=this['controller']&&(null==this['initPosX']&&(this['initPosX']=this['anchoredPositionX']),this['anchoredPositionX']=this['initPosX']+this['controller']['xPos']);
this['parent']();

},'changeState':function(_0x36fb1a){
this['state']=_0x36fb1a;
console['log']('Change\x20state\x20button\x20:\x20'+this['state']);

},'leave':function(){
this['anchoredPositionY']!=this['initPosY']&&this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start']();

},'clicked':function(){
this['isEnabled']&&(null==this['initPosY']&&(this['initPosY']=this['anchoredPositionY']),this['tween']({
'anchoredPositionY':this['initPosY']+0x5
},0.2,{

})['start']());

},'clicking':function(){

},'released':function(){
if(this['isEnabled']&&(this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start'](),this['changeState'](!this['state']),null!=this['onClickCallback']))this['onClickCallback'](this['state']);

},'draw':function(){
this['state']?this['onImage']['draw'](this['pos']['x'],this['pos']['y']):this['offImage']['draw'](this['pos']['x'],this['pos']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.setting-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.buttons.button-home','game.entities.buttons.button-resume','game.entities.buttons.button-toggle')['defines'](function(){
EntitySettingController=EntityPopupController['extend']({
'blackPanel':new ig['Image']('media/graphics/sprites/shadow.png'),'panelImage':new ig['Image']('media/graphics/sprites/settings/setting_paused_bg.png'),'settingTextImg':new ig['Image']('media/graphics/sprites/settings/setting_text.png'),'pausedTextImg':new ig['Image']('media/graphics/sprites/settings/paused_text.png'),'musicIconImg':new ig['Image']('media/graphics/sprites/settings/music_icon.png'),'soundIconImg':new ig['Image']('media/graphics/sprites/settings/sound_icon.png'),'controller':null,'onCloseCallback':null,'zIndex':0x32,'xPos':0x0,'init':function(_0x32b727,_0x58e5b2,_0x1d03cc){
this['xPos']=-ig['responsive']['width'];
this['parent'](_0x32b727,_0x58e5b2,_0x1d03cc);
null!=_0x1d03cc['controller']&&(this['controller']=_0x1d03cc['controller']);
null!=_0x1d03cc['onClosed']&&(this['onCloseCallback']=_0x1d03cc['onClosed']);
_0x32b727=ig['game']['getMusicVolume']();
_0x58e5b2=ig['game']['getSoundVolume']();
console['log']('Get\x20bgm\x20:\x20'+_0x32b727+',\x20sfx\x20:\x20'+_0x58e5b2);
this['musicToggle']=this['spawnEntity'](EntityButtonToggle,0x0,0x0,{
'state':_0x32b727,'onClicked':function(_0x36c4d7){
this['changeBGMVolume'](_0x36c4d7);

}['bind'](this),'controller':this
});
this['soundToggle']=this['spawnEntity'](EntityButtonToggle,0x0,0x0,{
'state':_0x58e5b2,'onClicked':function(_0x498785){
this['changeSFXVolume'](_0x498785);

}['bind'](this),'controller':this
});
this['musicToggle']['setAnchoredPosition'](-this['musicToggle']['size']['x']/0x2+0x32,this['anchoredPositionY']-0x4b,'center-middle');
this['soundToggle']['setAnchoredPosition'](-this['soundToggle']['size']['x']/0x2+0x32,this['anchoredPositionY']+0x19,'center-middle');
'menu'==this['controller']?this['homeBtn']=this['spawnEntity'](EntityButtonHome,0x0,this['anchoredPositionY']+0x73,{
'onClicked':function(){
this['onClickedhome']();

}['bind'](this),'controller':this,'anchor':'center-middle','xPos':this['xPos']
}):(this['homeBtn']=this['spawnEntity'](EntityButtonHome,-0x4b,this['anchoredPositionY']+0x73,{
'onClicked':function(){
this['onClickedhome']();

}['bind'](this),'controller':this,'anchor':'center-middle','xPos':this['xPos']
}),this['resumeBtn']=this['spawnEntity'](EntityButtonResume,0x0,0x0,{
'onClicked':function(){
this['onCickedResume']();

}['bind'](this),'controller':this
}),this['resumeBtn']['setAnchoredPosition'](-this['resumeBtn']['size']['x']/0x2+0x4b,this['anchoredPositionY']+0x73,'center-middle'));
ig['game']['sortEntitiesDeferred']();
this['tween']({
'xPos':0x0
},0.3,{
'easing':ig['Tween']['Easing']['Exponential']['EaseInOut']
})['start']();

},'draw':function(){
this['parent']();
var _0x3be20c=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
ig['responsive']['drawScaledImage'](this['blackPanel'],_0x3be20c['x'],_0x3be20c['y'],ig['system']['width']/this['size']['x'],ig['system']['height']/this['size']['y'],0.5,0.5);
this['panelImage']['draw'](this['xPos']+_0x3be20c['x']-this['panelImage']['width']/0x2,_0x3be20c['y']-this['panelImage']['height']/0x2);
'menu'==this['controller']?this['settingTextImg']['draw'](this['xPos']+_0x3be20c['x']-this['settingTextImg']['width']/0x2,_0x3be20c['y']-this['settingTextImg']['height']/0x2-0xaf):this['pausedTextImg']['draw'](this['xPos']+_0x3be20c['x']-this['pausedTextImg']['width']/0x2,_0x3be20c['y']-this['pausedTextImg']['height']/0x2-0xaf);
this['musicIconImg']['draw'](this['xPos']+_0x3be20c['x']-this['musicIconImg']['width']/0x2-0x7d,_0x3be20c['y']-0x4b);
this['soundIconImg']['draw'](this['xPos']+_0x3be20c['x']-this['soundIconImg']['width']/0x2-0x7d,_0x3be20c['y']+0x19);

},'onClickedhome':function(){
this['kill']();
if('menu'==this['controller']){
if(null!=this['onCloseCallback'])this['onCloseCallback']();

}else ig['game']['loadLevelDeferred'](ig['global']['LevelTitle']);
ig['soundHandler']['sfxPlayer']['play']('click');

},'onCickedResume':function(){
this['kill']();
if(null!=this['onCloseCallback'])this['onCloseCallback']();
ig['soundHandler']['sfxPlayer']['play']('click');

},'changeBGMVolume':function(_0x21643a){
console['log']('Change\x20bg\x20state\x20:\x20'+_0x21643a);
ig['game']['setMusicVolume'](_0x21643a);
ig['soundHandler']['sfxPlayer']['play']('click');

},'changeSFXVolume':function(_0x4ccad0){
ig['game']['setSoundVolume'](_0x4ccad0);
ig['soundHandler']['sfxPlayer']['play']('click');

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-back')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonBack=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/gameover/back_btn.png',0x64,0x64),'isEnabled':!0x0,'onClickCallback':null,'initPosY':null,'size':{
'x':0x64,'y':0x64
},'init':function(_0x1348c5,_0x32d6d4,_0xdfcfa5){
this['parent'](_0x1348c5,_0x32d6d4,_0xdfcfa5);
this['addAnim']('idle',0x1,[0x0]);
null!=_0xdfcfa5['onClicked']&&(this['onClickCallback']=_0xdfcfa5['onClicked']);

},'clicked':function(){
this['isEnabled']&&(null==this['initPosY']&&(this['initPosY']=this['anchoredPositionY']),this['tween']({
'anchoredPositionY':this['initPosY']+0x5
},0.2,{

})['start']());

},'leave':function(){
this['anchoredPositionY']!=this['initPosY']&&this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start']();

},'clicking':function(){

},'released':function(){
if(this['isEnabled']&&(this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start'](),null!=this['onClickCallback']))this['onClickCallback']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-arrow')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonArrow=EntityButton['extend']({
'imgLeft':new ig['Image']('media/graphics/sprites/shop/left_btn.png'),'imgRight':new ig['Image']('media/graphics/sprites/shop/right_btn.png'),'onClickCallback':null,'direction':null,'isEnabled':!0x0,'size':{
'x':0x32,'y':0x32
},'initPosX':null,'initPosY':null,'init':function(_0x1ead4c,_0x2eabc4,_0x4625ed){
this['parent'](_0x1ead4c,_0x2eabc4,_0x4625ed);
null!=_0x4625ed['direction']&&(this['direction']=this['direction']);
null!=_0x4625ed['onClicked']&&(this['onClickCallback']=_0x4625ed['onClicked']);

},'clicked':function(){
this['isEnabled']&&(null==this['initPosY']&&(this['initPosY']=this['anchoredPositionY']),this['tween']({
'anchoredPositionY':this['initPosY']+0x5
},0.2,{

})['start']());

},'update':function(){
null!=this['controller']&&(null==this['initPosX']&&(this['initPosX']=this['anchoredPositionX']),this['anchoredPositionX']=this['initPosX']+this['controller']['xPos']);
this['parent']();

},'leave':function(){
this['anchoredPositionY']!=this['initPosY']&&this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start']();

},'clicking':function(){

},'released':function(){
if(this['isEnabled']&&(this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start'](),null!=this['onClickCallback']))this['onClickCallback']();

},'draw':function(){
this['parent']();
'left'==this['direction']?this['imgLeft']['draw'](this['pos']['x'],this['pos']['y']):this['imgRight']['draw'](this['pos']['x'],this['pos']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gameplay.boat-shop-item')['requires']('impact.entity')['defines'](function(){
EntityBoatShopItem=ig['Entity']['extend']({
'size':{
'x':0xeb,'y':0xdc
},'boatImage':[new ig['Image']('media/graphics/sprites/shop/boat_icon_1.png'),new ig['Image']('media/graphics/sprites/shop/boat_icon_2.png'),new ig['Image']('media/graphics/sprites/shop/boat_icon_3.png'),new ig['Image']('media/graphics/sprites/shop/boat_icon_4.png'),new ig['Image']('media/graphics/sprites/shop/boat_icon_5.png')],'boatName':[new ig['Image']('media/graphics/sprites/shop/boat_name_1.png'),new ig['Image']('media/graphics/sprites/shop/boat_name_2.png'),new ig['Image']('media/graphics/sprites/shop/boat_name_3.png'),new ig['Image']('media/graphics/sprites/shop/boat_name_4.png'),new ig['Image']('media/graphics/sprites/shop/boat_name_5.png')],'boatIndex':0x0,'type':ig['Entity']['TYPE']['NONE'],'initPosX':null,'init':function(_0x4ce019,_0x3a0f51,_0x5dddd5){
this['parent'](_0x4ce019,_0x3a0f51,_0x5dddd5);
console['log']('Create\x20boat\x20item');

},'changeIndex':function(_0x5b9e5a){
this['boatIndex']=_0x5b9e5a;

},'update':function(){
null!=this['controller']&&(null==this['initPosX']&&(this['initPosX']=this['anchoredPositionX']),this['anchoredPositionX']=this['initPosX']+this['controller']['xPos']);
this['parent']();

},'draw':function(){
this['parent']();
this['boatImage'][this['boatIndex']]['draw'](this['pos']['x'],this['pos']['y']);
var _0x1dc5cd=this['boatName'][this['boatIndex']];
_0x1dc5cd['draw'](this['pos']['x']+(this['size']['x']-_0x1dc5cd['width'])/0x2,this['pos']['y']+this['size']['y']+0xa);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-buy')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonBuy=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/shop/buy_btn.png',0xd2,0x4b),'coinImage':new ig['Image']('media/graphics/sprites/gameplay/ui/coin_collected.png'),'isEnabled':!0x0,'onClickCallback':null,'price':0x0,'size':{
'x':0xd2,'y':0x4c
},'initPosY':null,'init':function(_0x367aeb,_0x3bbf19,_0x44b3dd){
this['parent'](_0x367aeb,_0x3bbf19,_0x44b3dd);
this['addAnim']('idle',0x1,[0x0]);
null!=_0x44b3dd['onClicked']&&(this['onClickCallback']=_0x44b3dd['onClicked']);

},'clicked':function(){
this['isEnabled']&&(null==this['initPosY']&&(this['initPosY']=this['anchoredPositionY']),this['tween']({
'anchoredPositionY':this['initPosY']+0x5
},0.2,{

})['start']());

},'clicking':function(){

},'leave':function(){
this['anchoredPositionY']!=this['initPosY']&&this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start']();

},'released':function(){
if(this['isEnabled']&&(this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start'](),null!=this['onClickCallback']))this['onClickCallback']();

},'updatePrice':function(_0x3b5a83){
this['price']=_0x3b5a83;

},'draw':function(){
this['parent']();
var _0x8f50db=ig['system']['context'];
this['coinImage']['draw'](this['pos']['x']+0x19,this['pos']['y']+(this['size']['y']-this['coinImage']['height'])/0x2);
_0x8f50db['font']='30px\x20gotham';
_0x8f50db['fillStyle']='#fff';
_0x8f50db['textAlign']='center';
_0x8f50db['textBaseline']='middle';
_0x8f50db['strokeStyle']='#000000';
_0x8f50db['lineWidth']=1.5;
_0x8f50db['fillText'](this['price'],this['pos']['x']+this['size']['x']/0x2+0x14,this['pos']['y']+this['size']['y']/0x2);
_0x8f50db['strokeText'](this['price'],this['pos']['x']+this['size']/0x2+0x14,this['pos']['y']+this['size']['y']/0x2);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-equip')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonEquip=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/shop/equip_btn.png',0xd2,0x4c),'isEnabled':!0x0,'onClickCallback':null,'size':{
'x':0xd2,'y':0x4c
},'initposY':null,'init':function(_0x47355b,_0x22aea5,_0x31bb22){
this['parent'](_0x47355b,_0x22aea5,_0x31bb22);
this['addAnim']('idle',0x1,[0x0]);
null!=_0x31bb22['onClicked']&&(this['onClickCallback']=_0x31bb22['onClicked']);

},'clicked':function(){
this['isEnabled']&&(null==this['initposY']&&(this['initPos']=this['anchoredPositionY']),this['tween']({
'anchoredPositionY':this['initposY']+0x5
},0.2,{

})['start']());

},'clicking':function(){

},'leave':function(){
this['anchoredPositionY']!=this['initPosY']&&this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start']();

},'released':function(){
if(this['isEnabled']&&(this['tween']({
'anchoredPositionY':this['initposY']
},0.2,{

})['start'](),null!=this['onClickCallback']))this['onClickCallback']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-equipped')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonEquipped=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/shop/equipped_btn.png',0xd2,0x4c),'isEnabled':!0x0,'onClickCallback':null,'size':{
'x':0xd2,'y':0x4c
},'initPosX':null,'init':function(_0x32ffb3,_0x5c6f1f,_0x3210c3){
this['parent'](_0x32ffb3,_0x5c6f1f,_0x3210c3);
this['addAnim']('idle',0x1,[0x0]);
null!=_0x3210c3['onClicked']&&(this['onClickCallback']=_0x3210c3['onClicked']);

},'clicked':function(){
this['isEnabled']&&(this['initPos']=this['anchoredPositionY'],this['tween']({
'anchoredPositionY':this['anchoredPositionY']+0x5
},0.2,{

})['start']());

},'update':function(){
null!=this['controller']&&(null==this['initPosX']&&(this['initPosX']=this['anchoredPositionX']),this['anchoredPositionX']=this['initPosX']+this['controller']['xPos']);
this['parent']();

},'leave':function(){
this['anchoredPositionY']!=this['initPosY']&&this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start']();

},'clicking':function(){

},'released':function(){
if(this['isEnabled']&&(this['tween']({
'anchoredPositionY':this['initPos']
},0.2,{

})['start'](),null!=this['onClickCallback']))this['onClickCallback']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.shop-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.buttons.button-home','game.entities.buttons.button-back','game.entities.buttons.button-arrow','game.entities.gameplay.boat-shop-item','game.entities.buttons.button-buy','game.entities.buttons.button-equip','game.entities.buttons.button-equipped')['defines'](function(){
EntityShopController=EntityPopupController['extend']({
'blackPanel':new ig['Image']('media/graphics/sprites/shadow.png'),'panelImage':new ig['Image']('media/graphics/sprites/shop/shop_bg.png'),'shopTextImg':new ig['Image']('media/graphics/sprites/shop/shop_text.png'),'speedImg':new ig['Image']('media/graphics/sprites/shop/speed_icon.png'),'ammoImg':new ig['Image']('media/graphics/sprites/shop/ammo_icon.png'),'shieldImg':new ig['Image']('media/graphics/sprites/shop/shield_icon.png'),'speedFrame':new ig['Image']('media/graphics/sprites/shop/speed_frame.png'),'speedBar':new ig['Image']('media/graphics/sprites/shop/speed_bar.png'),'coinImg':new ig['Image']('media/graphics/sprites/gameplay/ui/coin_collected.png'),'onCloseCallback':null,'zIndex':0x32,'currentIndex':0x0,'boatData':null,'maxBoat':0x5,'leftBtn':null,'rightBtn':null,'activeBtn':null,'activeBtnId':null,'shield':'','xPos':0x0,'init':function(_0x29e188,_0x49e3bb,_0x3c6ac6){
this['xPos']=-ig['responsive']['width'];
this['parent'](_0x29e188,_0x49e3bb,_0x3c6ac6);
null!=_0x3c6ac6['onClosed']&&(this['onCloseCallback']=_0x3c6ac6['onClosed']);
'home'==this['loc']?this['homeBtn']=this['spawnEntity'](EntityButtonHome,0x46,0x14,{
'onClicked':function(){
this['onCloseShop']();

}['bind'](this),'anchor':'top-left','xPos':0x0
}):(this['backBtn']=this['spawnEntity'](EntityButtonBack,-0x64,-0x64,{
'onClicked':function(){
this['onCloseShop']();

}['bind'](this)
}),this['backBtn']['setAnchoredPosition'](0x14,0x14,'top-left'));
this['currentIndex']=ig['game']['sessionData']['currentBoat'];
this['boatItem']=this['spawnEntity'](EntityBoatShopItem,0x0,0x0,{
'zIndex':this['zIndex']+0x1,'controller':this
});
this['boatItem']['setAnchoredPosition'](-this['boatItem']['size']['x']/0x2,-this['boatItem']['size']['y']+0xa,'middle-center');
this['boatItem']['changeIndex'](this['currentIndex']);
this['updateBoatData']();
this['checkArrowButtons']();
ig['game']['sortEntitiesDeferred']();
this['tween']({
'xPos':0x0
},0.3,{
'easing':ig['Tween']['Easing']['Exponential']['EaseInOut']
})['start']();

},'updateBoatData':function(){
this['boatData']=ig['gameData']['Boats'][this['currentIndex']];
this['boatData']['Shield']&&(this['shield']=this['boatData']['ShieldDuration']+'\x20seconds');
this['updateBoatButton']();

},'updateBoatButton':function(){
this['currentIndex']==ig['game']['sessionData']['currentBoat']?'equipped'!=this['activeBtnId']&&(null!=this['activeBtn']&&this['activeBtn']['kill'](),this['activeBtnId']='equipped',this['activeBtn']=this['spawnEntity'](EntityButtonEquipped,0x0,0x0,{
'zIndex':this['zIndex']+0x1,'isEnabled':!0x1,'controller':this
}),this['activeBtn']['setAnchoredPosition'](-this['activeBtn']['size']['x']/0x2,0xbe,'middle-center')):ig['game']['sessionData']['ownedBoats']['includes'](this['currentIndex'])?'equip'!=this['activeBtnId']&&(null!=this['activeBtn']&&this['activeBtn']['kill'](),this['activeBtnId']='equip',this['activeBtn']=this['spawnEntity'](EntityButtonEquip,0x0,0x0,{
'zIndex':this['zIndex']+0x1,'onClicked':function(){
this['onEquipClicked']();

}['bind'](this)
}),this['activeBtn']['setAnchoredPosition'](-this['activeBtn']['size']['x']/0x2,0xbe,'middle-center')):'buy'!=this['activeBtnId']?(null!=this['activeBtn']&&this['activeBtn']['kill'](),this['activeBtnId']='buy',this['activeBtn']=this['spawnEntity'](EntityButtonBuy,0x0,0x0,{
'zIndex':this['zIndex']+0x1,'price':this['boatData']['Price'],'onClicked':function(){
this['onBuyClicked']();

}['bind'](this)
}),this['activeBtn']['setAnchoredPosition'](-this['activeBtn']['size']['x']/0x2,0xbe,'middle-center')):this['activeBtn']['updatePrice'](this['boatData']['Price']);

},'onBuyClicked':function(){
!(ig['game']['sessionData']['playerMoney']<this['boatData']['Price'])&&!ig['game']['sessionData']['ownedBoats']['includes'](this['currentIndex'])&&(ig['game']['sessionData']['ownedBoats']['push'](this['currentIndex']),ig['game']['sessionData']['playerMoney']-=this['boatData']['Price'],ig['game']['saveAll'](),this['onEquipClicked'](),ig['soundHandler']['sfxPlayer']['play']('click'));

},'onEquipClicked':function(){
ig['game']['sessionData']['currentBoat']=this['currentIndex'];
ig['game']['saveAll']();
this['updateBoatButton']();

},'draw':function(){
this['parent']();
var _0x2f1504=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x16cc92=ig['responsive']['toAnchor'](0x0,0x0,'top-right'),_0x45cfe6=ig['system']['width']/this['size']['x'],_0x545438=ig['system']['height']/this['size']['y'];
'home'==this['loc']&&ig['responsive']['drawScaledImage'](this['blackPanel'],_0x2f1504['x'],_0x2f1504['y'],_0x45cfe6,_0x545438,0.5,0.5);
this['panelImage']['draw'](this['xPos']+_0x2f1504['x']-this['panelImage']['width']/0x2,_0x2f1504['y']-this['panelImage']['height']/0x2);
this['coinImg']['draw'](_0x16cc92['x']-this['coinImg']['width']/0x2-0x32,_0x16cc92['y']+0x14);
this['shopTextImg']['draw'](this['xPos']+_0x2f1504['x']-this['shopTextImg']['width']/0x2,_0x2f1504['y']-this['shopTextImg']['height']/0x2-0xfa);
this['speedImg']['draw'](this['xPos']+_0x2f1504['x']-0x4b,_0x2f1504['y']+0x3c);
this['ammoImg']['draw'](this['xPos']+_0x2f1504['x']-0x4b,_0x2f1504['y']+0x64);
this['boatData']['Shield']&&this['shieldImg']['draw'](this['xPos']+_0x2f1504['x']-0x4b,_0x2f1504['y']+0x8c);
this['speedFrame']['draw'](this['xPos']+_0x2f1504['x'],_0x2f1504['y']+0x3c+(this['speedImg']['height']-this['speedFrame']['height'])/0x2);
_0x45cfe6=this['speedFrame']['width']*this['boatData']['Speed'];
0x0<_0x45cfe6&&this['speedBar']['draw'](this['xPos']+_0x2f1504['x'],_0x2f1504['y']+0x3c+(this['speedImg']['height']-this['speedFrame']['height'])/0x2,0x0,0x0,_0x45cfe6,this['speedBar']['height']);
_0x45cfe6=ig['system']['context'];
_0x45cfe6['font']='25px\x20gotham';
_0x45cfe6['fillStyle']='#fff';
_0x45cfe6['textAlign']='left';
_0x45cfe6['textBaseline']='middle';
_0x45cfe6['strokeStyle']='#000000';
_0x45cfe6['lineWidth']=0x1;
_0x45cfe6['fillText'](this['boatData']['Ammo'],this['xPos']+_0x2f1504['x']+0x14,_0x2f1504['y']+this['ammoImg']['height']/0x2+0x64);
_0x45cfe6['strokeText'](this['boatData']['Ammo'],this['xPos']+_0x2f1504['x']+0x14,_0x2f1504['y']+this['ammoImg']['height']/0x2+0x64);
this['boatData']['Shield']&&(_0x45cfe6['fillText'](this['shield'],this['xPos']+_0x2f1504['x']+0x14,_0x2f1504['y']+this['shieldImg']['height']/0x2+0x8c),_0x45cfe6['strokeText'](this['shield'],this['xPos']+_0x2f1504['x']+0x14,_0x2f1504['y']+this['shieldImg']['height']/0x2+0x8c));
_0x45cfe6['font']='40px\x20gotham';
_0x45cfe6['textAlign']='right';
_0x45cfe6['fillText'](ig['game']['sessionData']['playerMoney'],_0x16cc92['x']-0x4b,_0x16cc92['y']+this['coinImg']['height']/0x2+0x14);

},'checkArrowButtons':function(){
console['log']('Current\x20index\x20:\x20'+this['currentIndex']+',\x20left\x20button\x20:\x20'+this['leftBtn']);
0x0>=this['currentIndex']?null!=this['leftBtn']&&(this['leftBtn']['kill'](),this['leftBtn']=null):null==this['leftBtn']&&(this['leftBtn']=this['spawnEntity'](EntityButtonArrow,-0x96,-0x32,{
'direction':'left','onClicked':function(){
this['onClickedLeft']();

}['bind'](this),'controller':this
}),this['leftBtn']['setAnchoredPosition'](-this['leftBtn']['size']['x']/0x2-0x96,-0x32,'center-middle'));
this['currentIndex']>=this['maxBoat']-0x1?null!=this['rightBtn']&&(this['rightBtn']['kill'](),this['rightBtn']=null):null==this['rightBtn']&&(this['rightBtn']=this['spawnEntity'](EntityButtonArrow,0x96,-0x32,{
'direction':'right','onClicked':function(){
this['onClickedRight']();

}['bind'](this),'controller':this
}),this['rightBtn']['setAnchoredPosition'](-this['rightBtn']['size']['x']/0x2+0x96,-0x32,'center-middle'));

},'onClickedLeft':function(){
this['currentIndex']--;
this['boatItem']['changeIndex'](this['currentIndex']);
this['updateBoatData']();
this['checkArrowButtons']();

},'onClickedRight':function(){
this['currentIndex']++;
this['boatItem']['changeIndex'](this['currentIndex']);
this['updateBoatData']();
this['checkArrowButtons']();

},'onCloseShop':function(){
this['kill']();
if(null!=this['onCloseCallback'])this['onCloseCallback']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.title-controller')['requires']('impact.entity','game.entities.buttons.button-play','game.entities.buttons.button-setting','game.entities.buttons.button-shop','game.entities.buttons.button-help','game.entities.buttons.button-more-games','game.entities.controllers.setting-controller','game.entities.controllers.shop-controller')['defines'](function(){
EntityTitleController=ig['Entity']['extend']({
'bgImage':new ig['Image']('media/graphics/sprites/gameplay/vertical_bg.png'),'bgImageFlip':new ig['Image']('media/graphics/sprites/gameplay/vertical_bg-flip.png'),'titleImage':new ig['Image']('media/graphics/sprites/menu/game_title.png'),'zIndex':0x0,'init':function(_0x1f791f,_0x3fb61b,_0x21ccdd){
this['parent'](_0x1f791f,_0x3fb61b,_0x21ccdd);
this['setAnchoredPosition'](0x0,0x0,'center-middle');
this['fullscreenBtn']=ig['game']['spawnEntity'](ig['FullscreenButton'],0xf,0xf,{
'enterImage':new ig['Image']('media/graphics/sprites/menu/enter_fullscreen_btn.png'),'exitImage':new ig['Image']('media/graphics/sprites/menu/exit_fullscreen_btn.png')
});
this['fullscreenBtn']['setAnchoredPosition'](0xf,0xf,'top-left');
this['playBtn']=ig['game']['spawnEntity'](EntityButtonPlay,0x0,0x0,{
'onClicked':function(){
this['onClickPlay']();

}['bind'](this)
});
this['playBtn']['setAnchoredPosition'](-this['playBtn']['size']['x']/0x2,-this['playBtn']['size']['y']/0x2+0x32,'center-middle');
this['helpBtn']=ig['game']['spawnEntity'](EntityButtonHelp,0x0,0x0,{
'onClicked':function(){
this['onClickHelp']();

}['bind'](this)
});
this['helpBtn']['setAnchoredPosition'](-this['helpBtn']['size']['x']-0xf,0xf,'top-right');
_SETTINGS['MoreGames']['Enabled']?(this['settingBtn']=ig['game']['spawnEntity'](EntityButtonSetting,0x0,0x0,{
'onClicked':function(){
this['onClickSetting']();

}['bind'](this)
}),this['settingBtn']['setAnchoredPosition'](-this['settingBtn']['size']['x']/0x2,-this['settingBtn']['size']['y']/0x2+0xc8,'center-middle'),this['shopBtn']=ig['game']['spawnEntity'](EntityButtonShop,0x0,0x0,{
'onClicked':function(){
this['onClickShop']();

}['bind'](this)
}),this['shopBtn']['setAnchoredPosition'](-this['shopBtn']['size']['x']/0x2-0x64,-this['shopBtn']['size']['y']/0x2+0xc8,'center-middle'),this['moreGameBtn']=ig['game']['spawnEntity'](EntityButtonMoreGames,0x64,0xc8,{
'zIndex':this['zIndex']+0x1
})):(this['settingBtn']=ig['game']['spawnEntity'](EntityButtonSetting,0x0,0x0,{
'onClicked':function(){
this['onClickSetting']();

}['bind'](this)
}),this['settingBtn']['setAnchoredPosition'](-this['settingBtn']['size']['x']/0x2+0x41,-this['settingBtn']['size']['y']/0x2+0xc8,'center-middle'),this['shopBtn']=ig['game']['spawnEntity'](EntityButtonShop,0x0,0x0,{
'onClicked':function(){
this['onClickShop']();

}['bind'](this)
}),this['shopBtn']['setAnchoredPosition'](-this['shopBtn']['size']['x']/0x2-0x41,-this['shopBtn']['size']['y']/0x2+0xc8,'center-middle'));
this['playBtn']['zIndex']=this['zIndex']+0x1;
this['fullscreenBtn']['zIndex']=this['zIndex']+0x1;
this['settingBtn']['zIndex']=this['zIndex']+0x1;
this['shopBtn']['zIndex']=this['zIndex']+0x1;
this['helpBtn']['zIndex']=this['zIndex']+0x1;
this['enabledButtons'](!0x0);

},'draw':function(){
this['parent']();
var _0x4bd019=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
ig['system']['width']>this['bgImage']['width']&&(this['bgImageFlip']['draw'](_0x4bd019['x']-this['bgImage']['width']/0x2-this['bgImage']['width']+0x1,_0x4bd019['y']-this['bgImage']['height']/0x2),this['bgImageFlip']['draw'](_0x4bd019['x']+this['bgImage']['width']/0x2-0x1,_0x4bd019['y']-this['bgImage']['height']/0x2));
ig['system']['height']>this['bgImage']['height']&&(this['bgImage']['draw'](_0x4bd019['x']-this['bgImage']['width']/0x2,_0x4bd019['y']-this['bgImage']['height']/0x2-this['bgImage']['height']+0x2),this['bgImage']['draw'](_0x4bd019['x']-this['bgImage']['width']/0x2,_0x4bd019['y']+this['bgImage']['height']/0x2-0x2));
this['bgImage']['draw'](_0x4bd019['x']-this['bgImage']['width']/0x2,_0x4bd019['y']-this['bgImage']['height']/0x2);
this['titleImage']['draw'](_0x4bd019['x']-this['titleImage']['width']/0x2,_0x4bd019['y']-this['titleImage']['height']/0x2-0xc8);

},'onClickSetting':function(){
this['enabledButtons'](!0x1);
this['settingPanel']=ig['game']['spawnEntity'](EntitySettingController,0x0,0x0,{
'controller':'menu','onClosed':function(){
this['onClosePopup']();

}['bind'](this)
});
this['settingPanel']['setAnchoredPosition'](0x0,0x0,'center-middle');
ig['soundHandler']['sfxPlayer']['play']('click');

},'onClickPlay':function(){
ig['game']['tutorialMode']=!0x1;
ig['game']['loadLevelDeferred'](ig['global']['LevelGameplay']);
ig['soundHandler']['sfxPlayer']['play']('click');
this['enabledButtons'](!0x1);

},'onClickShop':function(){
this['enabledButtons'](!0x1);
this['shopPanel']=ig['game']['spawnEntity'](EntityShopController,0x0,0x0,{
'controller':'menu','onClosed':function(){
this['onClosePopup']();

}['bind'](this),'loc':'home'
});
this['shopPanel']['setAnchoredPosition'](0x0,0x0,'center-middle');
ig['soundHandler']['sfxPlayer']['play']('click');

},'onClickHelp':function(){
ig['game']['tutorialMode']=!0x0;
ig['game']['loadLevelDeferred'](ig['global']['LevelGameplay']);
ig['soundHandler']['sfxPlayer']['play']('click');
this['enabledButtons'](!0x1);

},'onClosePopup':function(){
this['enabledButtons'](!0x0);

},'enabledButtons':function(_0x37d21e){
console['log']('Enable\x20buttons\x20:\x20'+_0x37d21e);
this['playBtn']['isEnabled']=_0x37d21e;
this['settingBtn']['isEnabled']=_0x37d21e;
this['shopBtn']['isEnabled']=_0x37d21e;
this['fullscreenBtn']['changeInteractable'](_0x37d21e);
(this['helpBtn']['isEnabled']=_0x37d21e)?this['moreGameBtn']['show']():this['moreGameBtn']['hide']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.title')['requires']('impact.image','game.entities.controllers.title-controller')['defines'](function(){
LevelTitle={
'entities':[{
'type':'EntityTitleController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('plugins.kvn-utility')['requires']('impact.entity')['defines'](function(){
ig['KvnUtility']={
'getRandomInteger':function(_0x26763e,_0xbbf49a){
return Math['floor'](Math['random']()*(_0xbbf49a-_0x26763e))+_0x26763e;

},'getRandomNegative':function(_0x273cc7){
return _0x273cc7*(0x1==Math['floor'](0x2*Math['random']())?0x1:-0x1);

},'lerp':function(_0x2fbc9b,_0x36688a,_0x3b52d1){
return(0x1-_0x3b52d1)*_0x2fbc9b+_0x3b52d1*_0x36688a;

},'drawStrokedText':function(_0x3e87b0,_0x484b15,_0x1888a1,_0x4825f8,_0x5afa32,_0x170870){
null==_0x5afa32&&(_0x5afa32='black');
null==_0x170870&&(_0x170870=0x4);
_0x3e87b0['save']();
_0x3e87b0['strokeStyle']=_0x5afa32;
_0x3e87b0['lineWidth']=_0x170870;
_0x3e87b0['lineJoin']='round';
_0x3e87b0['miterLimit']=0x2;
_0x3e87b0['strokeText'](_0x484b15,_0x1888a1,_0x4825f8);
_0x3e87b0['fillText'](_0x484b15,_0x1888a1,_0x4825f8);
_0x3e87b0['restore']();

},'drawShadowedText':function(_0x5d9dba,_0x3e0f15,_0x3fe81a,_0xdc01af,_0x3118e6,_0x1af92b,_0x4899af,_0x45602f){
null==_0x3118e6&&(_0x3118e6='#000000');
null==_0x1af92b&&(_0x1af92b=0x3);
null==_0x4899af&&(_0x4899af=0x4);
null==_0x45602f&&(_0x45602f=0x4);
_0x5d9dba['save']();
_0x5d9dba['shadowBlur']=_0x1af92b;
_0x5d9dba['shadowColor']=_0x3118e6;
_0x5d9dba['shadowOffsetX']=_0x4899af;
_0x5d9dba['shadowOffsetY']=_0x45602f;
_0x5d9dba['fillText'](_0x3e0f15,_0x3fe81a,_0xdc01af);
_0x5d9dba['restore']();

},'drawGlowingText':function(_0xb1cbcf,_0x1690dc,_0x5ed871,_0x332680,_0x363656,_0x267cf8){
null==_0x267cf8&&(_0x267cf8=0xa);
_0xb1cbcf['save']();
_0xb1cbcf['shadowBlur']=_0x267cf8;
_0xb1cbcf['shadowColor']=_0x363656;
_0xb1cbcf['strokeText'](_0x1690dc,_0x5ed871,_0x332680);
for(_0x363656=0x0;
0x3>_0x363656;
_0x363656++)_0xb1cbcf['fillText'](_0x1690dc,_0x5ed871,_0x332680);
_0xb1cbcf['restore']();

},'drawBlurredText':function(_0x247a20,_0x19f413,_0x1228ef,_0x62821d,_0x2b4060){
null==_0x2b4060&&(_0x2b4060=0x5);
_0x247a20['save']();
var _0xe7bb79=_0x247a20['measureText'](_0x19f413)['width']+0x2*_0x2b4060;
_0x247a20['shadowColor']=_0x247a20['fillStyle'];
_0x247a20['shadowOffsetX']=_0xe7bb79+_0x1228ef+_0x247a20['canvas']['width'];
_0x247a20['shadowOffsetY']=0x0;
_0x247a20['shadowBlur']=_0x2b4060;
_0x247a20['fillText'](_0x19f413,-_0xe7bb79+-_0x247a20['canvas']['width'],_0x62821d);
_0x247a20['restore']();

},'drawReflectedText':function(_0x45e484,_0x526e5e,_0xbf5c3c,_0x1f342a,_0x358ebd,_0x2b36e7){
null==_0x358ebd&&(_0x358ebd=0.2);
null==_0x2b36e7&&(_0x2b36e7=0.1);
_0x45e484['save']();
_0x45e484['fillText'](_0x526e5e,_0xbf5c3c,_0x1f342a);
_0x45e484['scale'](0x1,-_0x358ebd);
_0x45e484['globalAlpha']=_0x2b36e7;
_0x45e484['shadowColor']=_0x45e484['fillStyle'];
_0x45e484['shadowBlur']=0xf;
_0x45e484['fillText'](_0x526e5e,_0xbf5c3c,-(_0x1f342a*(0x1/_0x358ebd)));
_0x45e484['restore']();

}
};

});
ig['baked']=!0x0;
ig['module']('game.entities.gameplay.game-background')['requires']('impact.entity','plugins.kvn-utility')['defines'](function(){
EntityGameBackground=ig['Entity']['extend']({
'bgImage':new ig['Image']('media/graphics/sprites/gameplay/vertical_bg.png'),'bgImageFlip':new ig['Image']('media/graphics/sprites/gameplay/vertical_bg-flip.png'),'movementSpeed':0x1,'stopPosPortrait':[-0x870,-0x5a0,-0x2d0,0x0,0x2d0],'stopPosLandscape':[-0x5a0,-0x2d0,0x0],'stopPosBefore':0x0,'currentTargetStop':0x1,'index':0x0,'gravityFactor':0x0,'portrait':!0x1,'addition':0x0,'init':function(_0x6e044c,_0x5b5f6c,_0x351461){
this['parent'](_0x6e044c,_0x5b5f6c,_0x351461);
this['timer']=new ig['Timer']();
this['stopPos']=this['stopPosPortrait'];

},'update':function(){
if(!this['controller']['isPaused']){
this['parent']();
this['addition']+=ig['system']['tick']*this['movementSpeed']*ig['game']['sessionData']['globalSpeed'];
var _0x5b7f51=ig['KvnUtility']['lerp'](this['stopPos'][this['stopPosBefore']],this['stopPos'][this['currentTargetStop']],this['addition']);
this['pos']['y']=_0x5b7f51;
0x1<this['addition']&&(this['addition']=0x0);

}
},'lerp':function(_0x5199f4,_0x569f81,_0x2d773d){
return(0x1-_0x2d773d)*_0x5199f4+_0x2d773d*_0x569f81;

},'draw':function(){
this['parent']();
var _0x13457e=ig['responsive']['toAnchor'](0x0,0x0,'center-bottom');
ig['system']['width']>this['bgImage']['width']&&(this['bgImageFlip']['draw'](_0x13457e['x']-this['bgImage']['width']/0x2-this['bgImage']['width']+0x1,_0x13457e['y']+this['pos']['y']),this['bgImageFlip']['draw'](_0x13457e['x']+this['bgImage']['width']/0x2-0x1,_0x13457e['y']+this['pos']['y']));
this['bgImage']['draw'](_0x13457e['x']-this['bgImage']['width']/0x2,_0x13457e['y']+this['pos']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gameplay.vfx-bullet-hit')['requires']('impact.entity')['defines'](function(){
EntityVFXBulletHit=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/gameplay/vfx/bullet_hit.png',0x32,0x4b),'type':ig['Entity']['TYPE']['NONE'],'size':{
'x':0x32,'y':0x4b
},'movementSpeed':0x1,'init':function(_0x270a3a,_0x5d99f5,_0x292b4d){
this['parent'](ig['responsive']['width']/0x2+_0x270a3a-this['size']['x']/0x2,ig['responsive']['height']+_0x5d99f5-this['size']['y']/0x2,_0x292b4d);
this['setAnchoredPosition'](_0x270a3a-this['size']['x']/0x2,_0x5d99f5-this['size']['y']/0x2,'center-bottom');
this['idle']=new ig['Animation'](this['animSheet'],0x1,[0x0]);
this['currentAnim']=this['hit']=new ig['Animation'](this['animSheet'],0.1,[0x0,0x1,0x2,0x3,0x4,0x5]);
this['timer']=new ig['Timer']();

},'update':function(){
var _0x3efa13=this['timer']['tick']();
this['controller']['isPaused']||(this['parent'](),this['anchoredPositionY']+=0x2d0*_0x3efa13*this['movementSpeed']*ig['game']['sessionData']['globalSpeed'],0x5==this['currentAnim']['frame']&&this['kill'](),this['pos']['y']>=ig['system']['height']+0x64&&this['kill']());

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gameplay.ammo-item')['requires']('impact.entity','game.entities.gameplay.vfx-bullet-hit')['defines'](function(){
EntityAmmoItem=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/gameplay/vfx/bullet_projectile.png',32.5,0x2d),'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['NONE'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'size':{
'x':32.5,'y':0x2d
},'onCollide':null,'acceleration':0x0,'accelerationMax':0.05,'movementSpeed':0x1,'init':function(_0x583005,_0x3763fe,_0x27bb40){
this['parent'](_0x583005,_0x3763fe,_0x27bb40);
this['setAnchoredPosition'](_0x583005-this['size']['x']/0x2,_0x3763fe-this['size']['y']/0x2,'bottom-center');
this['addAnim']('idle',0x1,[0x0,0x1]);
this['name']='ammo';
null!=_0x27bb40['onCollide']&&(this['onCollide']=_0x27bb40['onCollide']);
this['timer']=new ig['Timer']();

},'update':function(){
var _0x2cc31b=this['timer']['tick']();
this['acceleration']<this['accelerationMax']&&(this['acceleration']+=0.0005);
this['controller']['isPaused']||(this['parent'](),this['anchoredPositionY']-=0x2d0*(_0x2cc31b*this['movementSpeed']*ig['game']['sessionData']['globalSpeed']+this['acceleration']),this['pos']['y']<=-this['size']['y']&&this['kill']());

},'draw':function(){
this['parent']();

},'bulletHit':function(){
vfx=ig['game']['spawnEntity'](EntityVFXBulletHit,0x0,0x0,{
'zIndex':this['zIndex'],'controller':this['controller'],'movementSpeed':this['movementSpeed']
});
this['kill']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gameplay.vfx-bullet-spawn')['requires']('impact.entity')['defines'](function(){
EntityVFXBulletSpawn=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/gameplay/vfx/bullet_spawn.png',0x32,0x33),'type':ig['Entity']['TYPE']['NONE'],'size':{
'x':0x32,'y':0x33
},'addition':0x0,'init':function(_0x266e3b,_0x5558e0,_0x272189){
this['parent'](ig['responsive']['width']/0x2+_0x266e3b-this['size']['x']/0x2,ig['responsive']['height']+_0x5558e0-this['size']['y']/0x2,_0x272189);
this['setAnchoredPosition'](_0x266e3b-this['size']['x']/0x2,_0x5558e0-this['size']['y']/0x2,'center-bottom');
this['idle']=new ig['Animation'](this['animSheet'],0x1,[0x0]);
this['currentAnim']=this['hit']=new ig['Animation'](this['animSheet'],0.2,[0x0,0x1,0x2,0x3,0x4]);

},'update':function(){
this['controller']['isPaused']||(this['parent'](),this['anchoredPositionX']=this['controller']['anchoredPositionX']+(this['controller']['size']['x']-this['size']['x'])/0x2+this['addition'],0x4==this['currentAnim']['frame']&&this['kill']());

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gameplay.vfx-bubble-shield')['requires']('impact.entity')['defines'](function(){
EntityVFXBubbleShield=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/gameplay/vfx/buble_shield.png',0xdc,0xdc),'type':ig['Entity']['TYPE']['NONE'],'size':{
'x':0xdc,'y':0xdc
},'movementSpeed':0x1,'scaling':{
'x':0x1,'y':0x1
},'scale':{
'x':0x1,'y':0x1
},'centeredScale':!0x0,'alpha':0x1,'animating':!0x1,'init':function(_0x4e8fd5,_0x1f4d56,_0x59eacf){
this['parent'](ig['responsive']['width']/0x2+_0x4e8fd5-this['size']['x']/0x2,ig['responsive']['height']+_0x1f4d56-this['size']['y']/0x2,_0x59eacf);
this['setAnchoredPosition'](_0x4e8fd5-this['size']['x']/0x2,_0x1f4d56-this['size']['y']/0x2,'center-bottom');
this['currentAnim']=this['idle']=new ig['Animation'](this['animSheet'],0x1,[0x0]);

},'removeShield':function(){
this['tween']({
'scaling':{
'x':0.1,'y':0.1
}
},0.5,{
'onComplete':function(){
this['kill']();
this['animating']=!0x1;

}['bind'](this),'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'popShield':function(){
this['tween']({
'scaling':{
'x':1.5,'y':1.5
}
},0.3,{
'onComplete':function(){
this['tween']({
'alpha':0x0
},0.3,{
'onUpdate':function(){
this['currentAnim']['alpha']=this['alpha'];

}['bind'](this),'onComplete':function(){
this['kill']();

}['bind'](this),'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

}['bind'](this),'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'update':function(){
this['parent']();
this['setScale'](this['scaling']['x']*this['controller']['scale']['x'],this['scaling']['y']*this['controller']['scale']['y']);
this['anchoredPositionX']=this['controller']['anchoredPositionX']+(this['controller']['size']['x']/this['controller']['scale']['x']-this['size']['x']/this['scale']['x'])/0x2;
this['anchoredPositionY']=this['controller']['anchoredPositionY']+(this['controller']['size']['y']/this['controller']['scale']['y']-this['size']['y']/this['scale']['y'])/0x2;

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gameplay.vfx-glowing-magnet')['requires']('impact.entity')['defines'](function(){
EntityVFXGlowingMagnet=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/gameplay/vfx/glowingmagnet_anim.png',0xd9,0xd9),'type':ig['Entity']['TYPE']['NONE'],'size':{
'x':0xd9,'y':0xd9
},'movementSpeed':0x1,'scaling':{
'x':0x1,'y':0x1
},'init':function(_0x1d8eb7,_0xcede54,_0x5d6544){
this['parent'](ig['responsive']['width']/0x2+_0x1d8eb7-this['size']['x']/0x2,ig['responsive']['height']+_0xcede54-this['size']['y']/0x2,_0x5d6544);
this['setAnchoredPosition'](_0x1d8eb7-this['size']['x']/0x2,_0xcede54-this['size']['y']/0x2,'center-bottom');
this['currentAnim']=this['idle']=new ig['Animation'](this['animSheet'],0.2,[0x0,0x1,0x2,0x3,0x4,0x5]);

},'update':function(){
this['parent']();
this['setScale'](this['scaling']['x']*this['controller']['scale']['x'],this['scaling']['y']*this['controller']['scale']['y']);
this['anchoredPositionX']=this['controller']['anchoredPositionX']+(this['controller']['size']['x']/this['controller']['scale']['x']-this['size']['x'])/0x2;
this['anchoredPositionY']=this['controller']['anchoredPositionY']+(this['controller']['size']['y']/this['controller']['scale']['y']-this['size']['y'])/0x2;

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gameplay.vfx-explosion')['requires']('impact.entity')['defines'](function(){
EntityVFXExplosion=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/gameplay/vfx/explode_anim.png',0x1b5,0x1b5),'type':ig['Entity']['TYPE']['NONE'],'size':{
'x':0x1b5,'y':0x1b5
},'movementSpeed':0x1,'isPlayer':!0x1,'init':function(_0x4924c4,_0x2c4b71,_0x13752b){
this['parent'](ig['responsive']['width']/0x2+_0x4924c4-this['size']['x']/0x2,ig['responsive']['height']+_0x2c4b71-this['size']['y']/0x2,_0x13752b);
this['setAnchoredPosition'](_0x4924c4-this['size']['x']/0x2,_0x2c4b71-this['size']['y']/0x2,'center-bottom');
this['currentAnim']=this['hit']=new ig['Animation'](this['animSheet'],0.05,[0x0,0x1,0x2,0x3,0x4,0x5,0x2,0x3,0x4,0x5,0x6]);

},'update':function(){
this['parent']();
if(!this['controller']['isPaused']){
var _0x5a44c3=ig['system']['tick']*this['movementSpeed']*ig['game']['sessionData']['globalSpeed'];
'player'!=this['controller']['name']&&(this['anchoredPositionY']+=0x2d0*_0x5a44c3);
0xa==this['currentAnim']['frame']&&this['kill']();

}
},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gameplay.vfx-splash')['requires']('impact.entity')['defines'](function(){
EntityVFXSplash=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/gameplay/vfx/splash_anim.png',0xc8,0xc8),'type':ig['Entity']['TYPE']['NONE'],'size':{
'x':0xc8,'y':0xc8
},'movementSpeed':0x1,'centeredScale':!0x0,'scale':{
'x':0x1,'y':0x1
},'init':function(_0x421bba,_0x4fbfa3,_0x1cf1e2){
this['parent'](_0x421bba,_0x4fbfa3,_0x1cf1e2);
this['setAnchoredPosition'](_0x421bba-this['size']['x']/0x2,_0x4fbfa3-this['size']['y']/0x2,'center-bottom');
this['currentAnim']=this['idle']=new ig['Animation'](this['animSheet'],0.1,[0x0,0x1,0x2,0x3,0x4,0x5,0x6]);

},'update':function(){
this['parent']();
this['anchoredPositionX']=this['controller']['anchoredPositionX']+(this['controller']['size']['x']/this['controller']['scale']['x']-this['size']['x']/this['scale']['x'])/0x2;
'player'!=this['controller']['name']&&(this['anchoredPositionY']=this['controller']['anchoredPositionY']+(this['controller']['size']['y']/this['controller']['scale']['y']-this['size']['y']/this['scale']['y'])/0x2);

},'hide':function(){
this['tween']({
'scale':{
'x':0.01,'y':0.1
}
},0.1,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](this),'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'show':function(){
this['tween']({
'scale':{
'x':0x1,'y':0x1
}
},0.1,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](this),'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'showAnimated':function(){
this['tween']({
'scale':{
'x':1.5,'y':1.5
}
},0.2,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](this),'onComplete':function(){
this['tween']({
'scale':{
'x':0x1,'y':0x1
}
},0.2,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](this),'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

}['bind'](this),'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gameplay.vfx-textspeed')['requires']('impact.entity')['defines'](function(){
EntityVFXTextSpeed=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/gameplay/neutral/speedup_text.png',0x11e,0x37),'type':ig['Entity']['TYPE']['NONE'],'size':{
'x':0x11e,'y':0x37
},'movementSpeed':0x1,'scale':{
'x':0x1,'y':0x1
},'centeredScale':!0x0,'init':function(_0x441a75,_0x86d5f7,_0x314018){
this['parent'](_0x441a75,_0x86d5f7,_0x314018);
this['setAnchoredPosition'](_0x441a75-this['size']['x']/0x2,_0x86d5f7,'center-bottom');
this['currentAnim']=this['idle']=new ig['Animation'](this['animSheet'],0x1,[0x0]);
this['tween']({
'scale':{
'x':1.3,'y':1.3
}
},0x1,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](this),'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();
this['tween']({
'anchoredPositionY':this['anchoredPositionY']-0x7d
},0x1,{
'onComplete':function(){
this['tween']({
'anchoredPositionY':this['anchoredPositionY']
},0.2,{
'onComplete':function(){
this['kill']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gameplay.player-boat')['requires']('impact.entity','game.entities.gameplay.ammo-item','game.entities.gameplay.vfx-bullet-spawn','game.entities.gameplay.vfx-bubble-shield','game.entities.gameplay.vfx-glowing-magnet','game.entities.gameplay.vfx-explosion','game.entities.gameplay.vfx-splash','game.entities.gameplay.vfx-textspeed')['defines'](function(){
EntityPlayerBoat=ig['Entity']['extend']({
'size':{
'x':0x32,'y':0x82
},'xMovement':0x5,'holdLeft':!0x1,'holdRight':!0x1,'movementLimit':0xfa,'angleTween':0.3,'offset':{
'x':0x1e,'y':0x1e
},'scale':{
'x':0x1,'y':0x1
},'rampOn':!0x1,'powerOn':!0x1,'centeredScale':!0x0,'ammoCount':0x0,'canShoot':!0x0,'moveState':'idle','prevState':null,'boatImage':[new ig['AnimationSheet']('media/graphics/sprites/gameplay/boats/boat1.png',0x6a,0xaa),new ig['AnimationSheet']('media/graphics/sprites/gameplay/boats/boat2.png',0x6a,0xaa),new ig['AnimationSheet']('media/graphics/sprites/gameplay/boats/boat3.png',0x6a,0xaa),new ig['AnimationSheet']('media/graphics/sprites/gameplay/boats/boat4.png',0x6a,0xaa),new ig['AnimationSheet']('media/graphics/sprites/gameplay/boats/boat5.png',0x6a,0xaa)],'currentActiveBoat':0x0,'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['NONE'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'name':'player','shieldOn':!0x1,'shieldTimer':0x0,'splashVFX':null,'pointer':null,'init':function(_0x58a390,_0x55a2e9,_0x6a82a6){
_0x58a390-=this['size']['x']/0x2;
_0x55a2e9-=this['size']['y']/0x2;
this['parent'](_0x58a390,_0x55a2e9,_0x6a82a6);
this['setAnchoredPosition'](_0x58a390,_0x55a2e9,'center-bottom');
this['currentAnim']=this['idle']=new ig['Animation'](this['boatImage'][this['currentActiveBoat']],0x1,[0x0]);
this['splashVFX']=ig['game']['spawnEntity'](EntityVFXSplash,this['anchoredPositionX']-this['size']['x']/0x2,this['anchoredPositionY']+this['size']['y']/0x2,{
'zIndex':this['zIndex']-0x1,'controller':this
});
this['activateStartingShield']();
this['tweenFloating']();
this['xMovement']*=ig['gameData']['Boats'][ig['game']['sessionData']['currentBoat']]['Speed'];

},'updatePosition':function(){
if(this['prevState']!=this['moveState']){
switch(this['moveState']){
case'idle':this['tween']({
'currentAnim':{
'angle':0x0
}
},0.05)['start']();
break;
case'left':this['tween']({
'currentAnim':{
'angle':-this['angleTween']
}
},0.05)['start']();
break;
case'right':this['tween']({
'currentAnim':{
'angle':this['angleTween']
}
},0.05)['start']();

}this['prevState']=this['moveState'];

}'left'==this['moveState']&&this['anchoredPositionX']>-this['movementLimit']&&(this['anchoredPositionX']-=this['xMovement']);
'right'==this['moveState']&&this['anchoredPositionX']+this['size']['x']<this['movementLimit']&&(this['anchoredPositionX']+=this['xMovement']);

},'tweenFloating':function(){
this['floating']=this['tween']({
'anchoredPositionY':this['anchoredPositionY']-0xf
},0.25,{
'onComplete':function(){
this['floating']=this['tween']({
'anchoredPositionY':this['anchoredPositionY']+0xf
},0.15,{
'onComplete':function(){
this['tweenFloating']();

}['bind'](this),'easing':ig['Tween']['Easing']['Quadratic']['EaseIn']
});
this['floating']['start']();

}['bind'](this),'easing':ig['Tween']['Easing']['Quadratic']['EaseIn']
});
this['floating']['start']();

},'onPauseGame':function(){
this['floating']['pause']();
this['splashVFX']['hide']();

},'onResumeGame':function(){
this['floating']['resume']();
this['splashVFX']['show']();

},'update':function(){
this['parent']();
if(this['controller']['isPaused'])this['moveState']='idle';
else if(!((ig['game']['tutorialMode']||!ig['game']['sessionData']['firstTutorial'])&&0x1>this['controller']['tutorialController']['currentState'])){
ig['input']['pressed']('left')&&(this['moveState']='left');
ig['input']['released']('left')&&'left'==this['moveState']&&(this['moveState']='idle');
ig['input']['pressed']('right')&&(this['moveState']='right');
ig['input']['released']('right')&&'right'==this['moveState']&&(this['moveState']='idle');
if(ig['input']['pressed']('click')&&ig['ua']['mobile']&&!ig['game']['buttonPressed']&&!this['controller']['uiController']['checkButtonPosition']()){
var _0x160849=ig['game']['io']['mouse']['getPos'](),_0x25cede=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
this['moveState']=_0x160849['x']<_0x25cede['x']?'left':'right';

}ig['input']['released']('click')&&ig['ua']['mobile']&&!ig['game']['buttonPressed']&&!this['controller']['uiController']['checkButtonPosition']()&&(this['moveState']='idle');
ig['input']['released']('shoot')&&this['shootAmmo']();
this['updatePosition']();
this['shieldOn']&&(this['shieldTimer']-=ig['system']['tick'],0x0>=this['shieldTimer']&&(console['log']('Should\x20have\x20removed\x20shield'),this['shieldOn']=!0x1,this['shieldItem']['removeShield'](),this['shieldItem']=null));

}
},'shootAmmo':function(){
if(!((ig['game']['tutorialMode']||!ig['game']['sessionData']['firstTutorial'])&&0x3>this['controller']['tutorialController']['currentState'])&&this['canShoot'])this['controller']['onShootAmmo']();

},'draw':function(){
var _0xf98e95=ig['system']['context'],_0x45c072=0x1e*this['scale']['x']*this['scale']['x']*this['scale']['x'],_0x5bee7e=0x1e*this['scale']['x']*this['scale']['x'];
_0xf98e95['globalAlpha']=0.2;
_0xf98e95['beginPath']();
_0xf98e95['ellipse'](this['pos']['x']+this['size']['x']/this['scale']['x']/0x2,this['pos']['y']+this['size']['y']/0x2,_0x5bee7e,_0x45c072,0x0,0x0,0x2*Math['PI']);
_0xf98e95['fillStyle']='ffffff';
_0xf98e95['fill']();
_0xf98e95['globalAlpha']=0x1;
this['parent']();

},'createAmmo':function(_0x39beef){
this['canShoot']=!0x1;
this['tween']({
'test':0x0
},0x0,{
'onComplete':function(){
vfx=ig['game']['spawnEntity'](EntityVFXBulletSpawn,this['anchoredPositionX']+this['size']['x']/0x2-0x1e,this['anchoredPositionY']+this['size']['y']/0x2,{
'zIndex':this['zIndex'],'controller':this,'addition':-0x1e
});
ammo=ig['game']['spawnEntity'](EntityAmmoItem,this['anchoredPositionX']+this['size']['x']/0x2-0x1e,this['anchoredPositionY']+this['size']['y']/0x2,{
'zIndex':this['zIndex'],'controller':this['controller']
});
vfx=ig['game']['spawnEntity'](EntityVFXBulletSpawn,this['anchoredPositionX']+this['size']['x']/0x2+0x1e,this['anchoredPositionY']+this['size']['y']/0x2,{
'zIndex':this['zIndex'],'controller':this,'addition':0x1e
});
ammo=ig['game']['spawnEntity'](EntityAmmoItem,this['anchoredPositionX']+this['size']['x']/0x2+0x1e,this['anchoredPositionY']+this['size']['y']/0x2,{
'zIndex':this['zIndex'],'controller':this['controller']
});
this['ammoCount']++;
0x3>this['ammoCount']?this['createAmmo'](0.15):this['canShoot']=!0x0;
ig['game']['sortEntitiesDeferred']();

}['bind'](this),'delay':_0x39beef
})['start']();

},'onHitObstacle':function(){
if(!ig['game']['tutorialMode']&&ig['game']['sessionData']['firstTutorial']&&!this['controller']['rampOn'])if(this['shieldOn'])this['shieldOn']=!0x1,this['shieldItem']['popShield'](),this['shieldItem']=null;
else this['controller']['onHitObstacle']();

},'activateShieldPower':function(){
this['shieldOn']=!0x0;
null==this['shieldItem']&&(this['shieldItem']=ig['game']['spawnEntity'](EntityVFXBubbleShield,this['anchoredPositionX']+this['size']['x']/this['scale']['x']/0x2,this['anchoredPositionY']+this['size']['y']/this['scale']['y']/0x2,{
'zIndex':this['zIndex']+0x1,'controller':this
}));
this['shieldTimer']=ig['gameData']['PowerUpShieldDuration'];

},'activateStartingShield':function(){
ig['gameData']['Boats'][ig['game']['sessionData']['currentBoat']]['Shield']&&(this['shieldOn']=!0x0,null==this['shieldItem']&&(this['shieldItem']=ig['game']['spawnEntity'](EntityVFXBubbleShield,this['anchoredPositionX']+this['size']['x']*this['scale']['x']/0x2,this['anchoredPositionY']+this['size']['y']*this['scale']['y']/0x2,{
'zIndex':this['zIndex']+0x1,'controller':this
})),this['shieldTimer']=ig['gameData']['Boats'][this['currentActiveBoat']]['ShieldDuration']);

},'activateRamp':function(){
ig['soundHandler']['enginePlayer']['volume'](0x1);
this['tween']({
'anchoredPositionY':this['anchoredPositionY']-0x32
},0.3,{

})['start']();
ig['game']['sessionData']['globalSpeed']*=1.5;
this['floating']['pause']();
this['zIndex']+=0x3;
null!=this['shieldItem']&&(this['shieldItem']['zIndex']+=0x3);
null!=this['vfxMagnet']&&(this['vfxMagnet']['zIndex']+=0x3);
ig['game']['sortEntitiesDeferred']();
this['tween']({
'scale':{
'x':1.5,'y':1.5
}
},0x1,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](this),'delay':0x0,'easing':ig['Tween']['Easing']['Quartic']['EaseInOut']
})['start']();
null!=this['splashVFX']&&this['splashVFX']['hide']();

},'deactivateRamp':function(_0x58d5a8){
this['tween']({
'anchoredPositionY':this['anchoredPositionY']+0x32
},0.3,{

})['start']();
this['tween']({
'scale':{
'x':0x1,'y':0x1
}
},_0x58d5a8,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](this),'onComplete':function(){
ig['soundHandler']['enginePlayer']['volume'](0.5);
this['zIndex']-=0x3;
null!=this['shieldItem']&&(this['shieldItem']['zIndex']-=0x3);
null!=this['vfxMagnet']&&(this['vfxMagnet']['zIndex']-=0x3);
ig['game']['sessionData']['globalSpeed']/=1.5;
this['splashVFX']['showAnimated']();
this['controller']['rampOn']=!0x1;
this['floating']['resume']();
ig['game']['sortEntitiesDeferred']();
(ig['game']['tutorialMode']||!ig['game']['sessionData']['firstTutorial'])&&this['controller']['tutorialController']['showTutorial'](0x6);

}['bind'](this),'delay':0x0
})['start']();

},'showMagnet':function(){
null==this['vfxMagnet']&&(this['vfxMagnet']=ig['game']['spawnEntity'](EntityVFXGlowingMagnet,this['anchoredPositionX']+this['size']['x']/0x2,this['anchoredPositionY']+this['size']['y']/0x2,{
'zIndex':this['zIndex']+0x1,'controller':this
}));

},'destroyMagnet':function(){
null!=this['vfxMagnet']&&(this['vfxMagnet']['kill'](),this['vfxMagnet']=null);

},'boatDestroyed':function(){
this['kill']();
this['splashVFX']['hide']();
vfx=ig['game']['spawnEntity'](EntityVFXExplosion,this['anchoredPositionX']+this['size']['x']/0x2,this['anchoredPositionY']+this['size']['y']/0x2,{
'zIndex':this['zIndex']+0x1,'controller':this,'isPlayer':!0x0
});
ig['soundHandler']['sfxPlayer']['play']('explosion');

},'onSpeedUp':function(){
vfx=ig['game']['spawnEntity'](EntityVFXTextSpeed,0x0,this['anchoredPositionY'],{
'zIndex':this['zIndex']+0x1,'controller':this
});

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-shoot')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonShoot=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/gameplay/ui/shoot_btn.png',0x64,0x64),'isEnabled':!0x0,'onClickCallback':null,'blink':!0x1,'blinkDelay':0.2,'alpha':0x1,'size':{
'x':0x64,'y':0x64
},'initPosY':null,'init':function(_0x18d2a2,_0x1e215d,_0x4db3bf){
this['parent'](_0x18d2a2,_0x1e215d,_0x4db3bf);
this['addAnim']('idle',0x1,[0x0]);
null!=_0x4db3bf['onClicked']&&(this['onClickCallback']=_0x4db3bf['onClicked']);

},'update':function(){
this['parent']();
ig['game']['gameController']['tutorialController']['inTutorial']&&0x3==ig['game']['gameController']['tutorialController']['currentState']?this['blink']=!0x0:(this['blink']=!0x1,this['alpha']=0x1);
this['blink']&&(dt=ig['system']['tick'],this['delay']-=dt,this['blinkDelay']-=dt,0x0>=this['blinkDelay']&&(this['blinkDelay']=0.2,this['alpha']=0x1==this['alpha']?0.5:0x1));
this['currentAnim']['alpha']=this['alpha'];

},'over':function(){
ig['game']['buttonPressed']||(ig['game']['buttonPressed']=!0x0);

},'leave':function(){
ig['game']['buttonPressed']&&(ig['game']['buttonPressed']=!0x1);
this['anchoredPositionY']!=this['initPosY']&&this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start']();

},'clicked':function(){
this['isEnabled']&&(null==this['initPosY']&&(this['initPosY']=this['anchoredPositionY']),this['tween']({
'anchoredPositionY':this['initPosY']+0x5
},0.2,{

})['start'](),ig['game']['buttonPressed']=!0x0,ig['soundHandler']['sfxPlayer']['play']('click'));

},'clicking':function(){

},'released':function(){
if(this['isEnabled']){
this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start']();
if(null!=this['onClickCallback'])this['onClickCallback']();
ig['game']['buttonPressed']=!0x1;

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-pause')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonPause=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/gameplay/ui/pause_btn.png',0x2e,0x2e),'onClickCallback':null,'isEnabled':!0x0,'size':{
'x':0x2e,'y':0x2e
},'initPosY':null,'init':function(_0x168543,_0x31d872,_0x231e38){
this['parent'](_0x168543,_0x31d872,_0x231e38);
this['addAnim']('idle',0x1,[0x0]);
null!=_0x231e38['onClicked']&&(this['onClickCallback']=_0x231e38['onClicked']);

},'over':function(){
ig['game']['buttonPressed']||(ig['game']['buttonPressed']=!0x0);

},'leave':function(){
ig['game']['buttonPressed']&&(ig['game']['buttonPressed']=!0x1);

},'clicked':function(){
!ig['game']['gameController']['tutorialController']['inTutorial']&&this['isEnabled']&&(null==this['initPosY']&&(this['initPosY']=this['anchoredPositionY']),this['tween']({
'anchoredPositionY':this['initPosY']+0x5
},0.2,{

})['start'](),ig['game']['buttonPressed']=!0x0,ig['soundHandler']['sfxPlayer']['play']('click'));

},'clicking':function(){

},'leave':function(){
this['anchoredPositionY']!=this['initPosY']&&this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start']();

},'released':function(){
if(!ig['game']['gameController']['tutorialController']['inTutorial']&&this['isEnabled']&&(this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start'](),ig['game']['buttonPressed']=!0x1,null!=this['onClickCallback']))this['onClickCallback']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.game-ui-controller')['requires']('impact.entity','game.entities.buttons.button-shoot','game.entities.buttons.button-pause','game.entities.controllers.setting-controller')['defines'](function(){
EntityGameUIController=EntityPopupController['extend']({
'zIndex':0x32,'coinImg':new ig['Image']('media/graphics/sprites/gameplay/ui/coin_collected.png'),'scoreImg':new ig['Image']('media/graphics/sprites/gameplay/ui/score.png'),'ammoImg':new ig['Image']('media/graphics/sprites/gameplay/ui/ammo.png'),'score':0x0,'ammo':0x0,'onShoot':null,'init':function(_0x2d01ae,_0x1c8caa,_0x1bdf34){
this['parent'](_0x2d01ae,_0x1c8caa,_0x1bdf34);
null!=_0x1bdf34['onShoot']&&(this['onShoot']=_0x1bdf34['onShoot']);
this['money']=ig['game']['sessionData']['playerMoney'];
ig['ua']['mobile']&&(this['shootBtn']=this['spawnEntity'](EntityButtonShoot,0x0,0x0,{
'zIndex':this['zIndex'],'onClicked':function(){
this['onClickedShoot']();

}['bind'](this)
}),this['shootBtn']['setAnchoredPosition'](-this['shootBtn']['size']['x']/0x2-0x64,-this['shootBtn']['size']['y']-0x32,'bottom-right'));
this['pauseBtn']=this['spawnEntity'](EntityButtonPause,0x0,0x0,{
'zIndex':this['zIndex'],'onClicked':function(){
this['showSettings']();

}['bind'](this)
});
this['pauseBtn']['setAnchoredPosition'](-this['pauseBtn']['size']['x']/0x2-0x32,0x50,'top-right');
this['enabledButtons'](!0x0);

},'checkButtonPosition':function(){
ig['game']['getEntitiesByType'](EntityPointer);
var _0x198bbb=ig['game']['io']['mouse']['getPos']();
return _0x198bbb['x']>this['shootBtn']['pos']['x']&&_0x198bbb['x']<this['shootBtn']['pos']['x']+this['shootBtn']['size']['x']&&_0x198bbb['y']>this['shootBtn']['pos']['y']&&_0x198bbb['y']<this['shootBtn']['pos']['y']+this['shootBtn']['size']['y']?(console['log']('Hit\x20shoot\x20button'),!0x0):_0x198bbb['x']>this['pauseBtn']['pos']['x']&&_0x198bbb['x']<this['pauseBtn']['pos']['x']+this['pauseBtn']['size']['x']&&_0x198bbb['y']>this['pauseBtn']['pos']['y']&&_0x198bbb['y']<this['pauseBtn']['pos']['y']+this['pauseBtn']['size']['y']?(console['log']('Hit\x20pause\x20button'),!0x0):!0x1;

},'draw':function(){
this['parent']();
var _0x1f3235=ig['responsive']['toAnchor'](0x0,0x0,'top-right'),_0x2a1a02=ig['responsive']['toAnchor'](0x0,0x0,'top-left');
this['coinImg']['draw'](_0x1f3235['x']-this['coinImg']['width']/0x2-0x32,_0x1f3235['y']+0x14);
this['scoreImg']['draw'](_0x2a1a02['x']+0x32,_0x2a1a02['y']+0x14);
this['ammoImg']['draw'](_0x2a1a02['x']+0x32,_0x2a1a02['y']+0x50);
var _0x219f87=ig['system']['context'];
_0x219f87['font']='40px\x20gotham';
_0x219f87['fillStyle']='#fff';
_0x219f87['textAlign']='right';
_0x219f87['textBaseline']='middle';
_0x219f87['fillText'](this['money'],_0x1f3235['x']-0x64,_0x1f3235['y']+this['coinImg']['height']/0x2+0x14);
_0x219f87['textAlign']='left';
_0x219f87['fillText'](this['score'],_0x2a1a02['x']+0x7d,_0x2a1a02['y']+this['scoreImg']['height']/0x2+0x14);
_0x219f87['fillText'](this['ammo'],_0x2a1a02['x']+0x7d,_0x2a1a02['y']+this['ammoImg']['height']/0x2+0x50);

},'updateCoin':function(_0x587c42){
this['money']=_0x587c42;

},'updateScore':function(_0x26992c){
this['score']=Math['floor'](_0x26992c);

},'updateAmmo':function(_0x5113f5){
this['ammo']=_0x5113f5;

},'onClickedShoot':function(){
this['controller']['tutorialController']['inTutorial']&&0x3==this['controller']['tutorialController']['currentState']&&(this['controller']['tutorialController']['checkState'](),this['controller']['player']['shootAmmo']());
if(null!=this['onShoot'])this['onShoot']();

},'showSettings':function(){
console['log']('Show\x20saettings');
this['enabledButtons'](!0x1);
this['controller']['onPauseGame']();
this['settingPanel']=ig['game']['spawnEntity'](EntitySettingController,0x0,0x0,{
'controller':'gameplay','onClosed':function(){
this['hideSettings']();

}['bind'](this)
});
this['settingPanel']['setAnchoredPosition'](0x0,0x0,'center-middle');

},'hideSettings':function(){
this['controller']['onResumeGame']();
this['enabledButtons'](!0x0);

},'enabledButtons':function(_0x1d8e83){
this['pauseBtn']['isEnabled']=_0x1d8e83;
null!=this['shootBtn']&&(this['shootBtn']['isEnabled']=_0x1d8e83);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gameplay.vfx-smoke')['requires']('impact.entity')['defines'](function(){
EntityVFXSmoke=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/gameplay/vfx/smoke_anim.png',0x1b4,0x1b5),'type':ig['Entity']['TYPE']['NONE'],'size':{
'x':0x1b4,'y':0x1b5
},'movementSpeed':0x1,'init':function(_0x1fd6a8,_0x106ee,_0x370749){
this['parent'](ig['responsive']['width']/0x2+_0x1fd6a8-this['size']['x']/0x2,ig['responsive']['height']+_0x106ee-this['size']['y']/0x2,_0x370749);
this['setAnchoredPosition'](_0x1fd6a8-this['size']['x']/0x2,_0x106ee-this['size']['y']/0x2,'center-bottom');
this['currentAnim']=this['idle']=new ig['Animation'](this['animSheet'],0.1,[0x0,0x1,0x2,0x3,0x4,0x5]);

},'update':function(){
this['parent']();
this['anchoredPositionX']=this['controller']['anchoredPositionX']+(this['controller']['size']['x']-this['size']['x'])/0x2;
this['anchoredPositionY']+=0x2d0*ig['system']['tick']*this['movementSpeed']*ig['game']['sessionData']['globalSpeed'];
0x5==this['currentAnim']['frame']&&this['kill']();

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gameplay.obstacle-item')['requires']('impact.entity','game.entities.gameplay.vfx-bullet-hit','game.entities.gameplay.vfx-explosion','game.entities.gameplay.vfx-smoke')['defines'](function(){
EntityObstacleItem=ig['Entity']['extend']({
'animSheet':[new ig['AnimationSheet']('media/graphics/sprites/gameplay/obstacles/obstacle1.png',0x51,0x118),new ig['AnimationSheet']('media/graphics/sprites/gameplay/obstacles/obstacle2.png',0x64,0x51),new ig['AnimationSheet']('media/graphics/sprites/gameplay/obstacles/obstacle3.png',0x60,0x64),new ig['AnimationSheet']('media/graphics/sprites/gameplay/obstacles/obstacle4.png',0x5a,0xa1),new ig['AnimationSheet']('media/graphics/sprites/gameplay/obstacles/obstacle5.png',0x5a,0xa1),new ig['AnimationSheet']('media/graphics/sprites/gameplay/obstacles/obstacle6.png',0x5a,0xa1),new ig['AnimationSheet']('media/graphics/sprites/gameplay/obstacles/obstacle7.png',0x532,0x1cc)],'index':0x0,'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'size':{
'x':0x0,'y':0x0
},'onCollide':null,'active':!0x0,'rotation':0x0,'onKilled':null,'name':'obstacle','blink':!0x1,'blinkDelay':0.2,'opacity':0x0,'movementSpeed':0x1,'tutorialType':null,'init':function(_0x149d16,_0x44d792,_0xa35cc3){
this['parent'](_0x149d16,_0x44d792,_0xa35cc3);
null!=_0xa35cc3['onCollide']&&(this['onCollide']=_0xa35cc3['onCollide']);
this['timer']=new ig['Timer']();
null!=_0xa35cc3['index']&&(this['index']=_0xa35cc3['index']);
null!=_0xa35cc3['onKilled']&&(this['onKilled']=_0xa35cc3['onKilled']);
_0xa35cc3=new Vector2(this['animSheet'][this['index']]['image']['width'],this['animSheet'][this['index']]['image']['height']);
this['size']=new Vector2(0.7*_0xa35cc3['x'],0.7*_0xa35cc3['y']);
this['offset']=0x6==this['index']?new Vector2((_0xa35cc3['x']-this['size']['x'])/0x2,(_0xa35cc3['y']-this['size']['y'])/0x4+0x50):new Vector2((_0xa35cc3['x']-this['size']['x'])/0x2,(_0xa35cc3['y']-this['size']['y'])/0x4);
this['setAnchoredPosition'](_0x149d16-this['size']['x']/0x2,_0x44d792-this['size']['y']/0x2,'center-bottom');
this['currentAnim']=this['idle']=new ig['Animation'](this['animSheet'][this['index']],0x1,[0x0]);
this['currentAnim']['angle']=this['rotation'];

},'update':function(){
this['parent']();
this['controller']['isPaused']||(null!=this['tutorialType']&&Math['sqrt']((this['pos']['x']-this['controller']['player']['pos']['x'])*(this['pos']['x']-this['controller']['player']['pos']['x'])+(this['pos']['y']-this['controller']['player']['pos']['y'])*(this['pos']['y']-this['controller']['player']['pos']['y']))<=this['controller']['tutorialController']['tutorialDistance']&&(this['controller']['tutorialController']['showTutorial'](this['tutorialType']),this['tutorialType']=null),this['anchoredPositionY']+=0x2d0*ig['system']['tick']*this['movementSpeed']*ig['game']['sessionData']['globalSpeed'],-0x4b0<this['anchoredPositionY']&&0x0==this['opacity']&&this['tween']({
'opacity':0x1
},0.2,{

})['start'](),this['pos']['y']>=ig['responsive']['height']+0x64&&this['kill'](),ig['game']['gameController']['tutorialController']['inTutorial']&&0x0==ig['game']['gameController']['tutorialController']['currentState']?this['blink']=!0x0:(this['blink']=!0x1,this['alpha']=0x1),this['blink']&&(dt=ig['system']['tick'],this['delay']-=dt,this['blinkDelay']-=dt,0x0>=this['blinkDelay']&&(this['blinkDelay']=0.2,this['alpha']=0x1==this['alpha']?0.5:0x1)),this['currentAnim']['alpha']=this['opacity']);

},'draw':function(){
this['parent']();
ig['system']['context']['globalAlpha']=this['alpha'];
0x6==this['index']&&ig['responsive']['width']>this['animSheet'][0x6]['image']['width']&&(this['animSheet'][0x6]['image']['draw'](this['pos']['x']-this['animSheet'][0x6]['image']['width'],this['pos']['y']-this['offset']['y']),this['animSheet'][0x6]['image']['draw'](this['pos']['x']+this['animSheet'][0x6]['image']['width']-0x2*this['offset']['x'],this['pos']['y']-this['offset']['y']));
ig['system']['context']['globalAlpha']=0x1;

},'kill':function(){
this['parent']();
if(null!=this['onKilled'])this['onKilled']();

},'check':function(_0xcbdd79){
if(this['active'])if('player'==_0xcbdd79['name'])if(0x6==this['index']){
if(_0xcbdd79['pos']['x']+_0xcbdd79['offset']['x']>this['pos']['x']+0xfa&&_0xcbdd79['pos']['x']+_0xcbdd79['offset']['x']<this['pos']['x']+0x118||_0xcbdd79['pos']['x']+_0xcbdd79['offset']['x']>this['pos']['x']+0x28a&&_0xcbdd79['pos']['x']+_0xcbdd79['offset']['x']<this['pos']['x']+0x2a8)_0xcbdd79['onHitObstacle'](),this['active']=!0x1;

}else _0xcbdd79['onHitObstacle'](),this['active']=!0x1;
else'ammo'==_0xcbdd79['name']&&0x6!=this['index']&&(console['log']('Hit\x20ammo'),vfx=ig['game']['spawnEntity'](EntityVFXSmoke,this['anchoredPositionX']+this['size']['x']/0x2,this['anchoredPositionY']+this['size']['y']/0x2,{
'zIndex':this['zIndex'],'controller':this
}),_0xcbdd79['bulletHit'](),this['kill'](),ig['soundHandler']['sfxPlayer']['play']('enemyhit'));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gameplay.powerup-item')['requires']('impact.entity')['defines'](function(){
EntityPowerupItem=ig['Entity']['extend']({
'images':[new ig['Image']('media/graphics/sprites/gameplay/collectibles/pwrup_ammo.png'),new ig['Image']('media/graphics/sprites/gameplay/collectibles/pwrup_magnet.png'),new ig['Image']('media/graphics/sprites/gameplay/collectibles/pwrup_shield.png')],'index':0x0,'type':ig['Entity']['TYPE']['NONE'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'size':{
'x':0x0,'y':0x0
},'switchTime':0.1,'switchCount':0x0,'onCollide':null,'onKilled':null,'movementSpeed':0x1,'xMovement':0xc8,'moveLeft':!0x0,'blink':!0x1,'blinkDelay':0.2,'opacity':0x0,'tutorialType':null,'init':function(_0x538194,_0x4b2685,_0x2b124a){
this['parent'](_0x538194,_0x4b2685,_0x2b124a);
null!=_0x2b124a['onCollide']&&(this['onCollide']=_0x2b124a['onCollide']);
null!=_0x2b124a['onKilled']&&(this['onKilled']=_0x2b124a['onKilled']);
this['index']=Math['floor'](Math['random']()*this['images']['length']);
this['index']=0x1;
this['size']=new Vector2(0.5*this['images'][this['index']]['width'],0.5*this['images'][this['index']]['height']);
this['offset']=new Vector2(this['size']['x']/0x2,this['size']['y']/0x2);
Math['random']();
this['setAnchoredPosition'](_0x538194+this['size']['x']/0x2,_0x4b2685+this['size']['y']/0x2,'center-bottom');

},'update':function(){
this['parent']();
var _0x1f45a7=ig['system']['tick'];
if(!this['controller']['isPaused']){
null!=this['tutorialType']&&Math['sqrt']((this['pos']['x']-this['controller']['player']['pos']['x'])*(this['pos']['x']-this['controller']['player']['pos']['x'])+(this['pos']['y']-this['controller']['player']['pos']['y'])*(this['pos']['y']-this['controller']['player']['pos']['y']))<=this['controller']['tutorialController']['tutorialDistance']&&(this['controller']['tutorialController']['showTutorial'](this['tutorialType']),this['tutorialType']=null);
this['switchCount']+=_0x1f45a7;
this['switchCount']>=this['switchTime']&&(this['switchCount']=0x0,this['index']>=this['images']['length']&&(this['index']=0x0));
var _0x3a8361=0x2d0*_0x1f45a7*this['movementSpeed']*ig['game']['sessionData']['globalSpeed'],_0x3e1f33=0x0;
this['moveLeft']?(_0x3e1f33=-(_0x1f45a7*this['xMovement']),this['anchoredPositionX']<=-ig['gameData']['MovementLimit']&&(this['moveLeft']=!0x1)):(_0x3e1f33=_0x1f45a7*this['xMovement'],this['anchoredPositionX']>=ig['gameData']['MovementLimit']-this['size']['x']&&(this['moveLeft']=!0x0));
this['anchoredPositionX']+=_0x3e1f33;
this['anchoredPositionY']+=_0x3a8361;
-0x4b0<this['anchoredPositionY']&&0x0==this['opacity']&&this['tween']({
'opacity':0x1
},0.2,{

})['start']();
this['pos']['y']>=ig['system']['height']+0x64&&this['kill']();

}
},'draw':function(){
if(this['blink']=ig['game']['gameController']['tutorialController']['inTutorial']&&0x4==ig['game']['gameController']['tutorialController']['currentState']?!0x0:!0x1)dt=ig['system']['tick'],this['delay']-=dt,this['blinkDelay']-=dt,0x0>=this['blinkDelay']&&(this['blinkDelay']=0.2,this['opacity']=0x1==this['opacity']?0.5:0x1);
var _0x2d201d=ig['system']['context'];
_0x2d201d['globalAlpha']=0.2*this['opacity'];
_0x2d201d['beginPath']();
_0x2d201d['arc'](this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+0x1e+this['size']['y']/0x2,0x1e,0x0,0x2*Math['PI'],!0x1);
_0x2d201d['fillStyle']='ffffff';
_0x2d201d['fill']();
_0x2d201d['globalAlpha']=0x1;
ig['system']['context']['globalAlpha']=this['opacity'];
this['parent']();
this['images'][this['index']]['draw'](this['pos']['x']-this['offset']['x'],this['pos']['y']-this['offset']['y']);
ig['system']['context']['globalAlpha']=0x1;

},'check':function(_0x290163){
if('player'==_0x290163['name']){
if(null!=this['onCollide'])this['onCollide'](this['index']);
this['kill']();

}
},'kill':function(){
this['parent']();
console['log']('Powerup\x20killed');
if(null!=this['onKilled'])this['onKilled']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gameplay.vfx-sparkle')['requires']('impact.entity')['defines'](function(){
EntityVFXSparkle=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/gameplay/vfx/sparkle_anim.png',0xda,0xda),'type':ig['Entity']['TYPE']['NONE'],'size':{
'x':0xda,'y':0xda
},'movementSpeed':0x1,'init':function(_0x336c63,_0x2107db,_0x19fb66){
this['parent'](ig['responsive']['width']/0x2+_0x336c63-this['size']['x']/0x2,ig['responsive']['height']+_0x2107db-this['size']['y']/0x2,_0x19fb66);
this['setAnchoredPosition'](_0x336c63-this['size']['x']/0x2,_0x2107db-this['size']['y']/0x2,'center-bottom');
this['currentAnim']=this['idle']=new ig['Animation'](this['animSheet'],0.1,[0x0,0x1,0x2,0x3,0x4]);

},'update':function(){
this['parent']();
0x4==this['currentAnim']['frame']&&this['kill']();

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gameplay.coin-item')['requires']('impact.entity','game.entities.gameplay.vfx-sparkle')['defines'](function(){
EntityCoinItem=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/sprites/gameplay/collectibles/coin.png'),'type':ig['Entity']['TYPE']['NONE'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'size':{
'x':0x37,'y':0x3c
},'onCollide':null,'onKilled':null,'magnetOn':!0x1,'name':'coin','blink':!0x1,'blinkDelay':0.2,'opacity':0x0,'movementSpeed':0x1,'tutorialType':null,'init':function(_0x48cdcc,_0x5c0df7,_0xca1abb){
this['parent'](_0x48cdcc,_0x5c0df7,_0xca1abb);
null!=_0xca1abb['onCollide']&&(this['onCollide']=_0xca1abb['onCollide']);
null!=_0xca1abb['onKilled']&&(this['onKilled']=_0xca1abb['onKilled']);
this['setAnchoredPosition'](_0x48cdcc-this['size']['x']/0x2,_0x5c0df7-this['size']['y']/0x2,'center-bottom');
this['size']=new Vector2(this['image']['width'],this['image']['height']);

},'update':function(){
this['parent']();
var _0xdfbe83=ig['system']['tick'];
if(!this['controller']['controller']['isPaused']){
if(null!=this['tutorialType']){
var _0x34ae02=Math['sqrt']((this['pos']['x']-this['controller']['target']['pos']['x'])*(this['pos']['x']-this['controller']['target']['pos']['x'])+(this['pos']['y']-this['controller']['target']['pos']['y'])*(this['pos']['y']-this['controller']['target']['pos']['y']));
_0x34ae02<=this['controller']['controller']['tutorialController']['tutorialDistance']&&(this['controller']['controller']['tutorialController']['showTutorial'](this['tutorialType']),this['tutorialType']=null);

}-0x4b0<this['anchoredPositionY']&&0x0==this['opacity']&&this['tween']({
'opacity':0x1
},0.2,{

})['start']();
this['moving']||(this['anchoredPositionY']+=0x2d0*_0xdfbe83*this['movementSpeed']*ig['game']['sessionData']['globalSpeed']);
this['controller']['magnetOn']&&!this['moving']&&(_0x34ae02=Math['sqrt']((this['pos']['x']-this['controller']['target']['pos']['x'])*(this['pos']['x']-this['controller']['target']['pos']['x'])+(this['pos']['y']-this['controller']['target']['pos']['y'])*(this['pos']['y']-this['controller']['target']['pos']['y'])),_0x34ae02<this['controller']['magnetDistance']&&(this['moving']=!0x0,this['tween']({
'anchoredPositionX':this['controller']['target']['anchoredPositionX'],'anchoredPositionY':this['controller']['target']['anchoredPositionY']
},0.3,{
'delay':0x0,'easing':ig['Tween']['Easing']['Exponential']['EaseInOut'],'onComplete':function(){
if(null!=this['onCollide'])this['onCollide']();
this['kill']();
vfx=ig['game']['spawnEntity'](EntityVFXSparkle,this['anchoredPositionX']+this['size']['x']/0x2,this['anchoredPositionY']+this['size']['y']/0x2,{
'zIndex':this['zIndex'],'controller':this
});

}['bind'](this)
})['start']()));
this['pos']['y']>=ig['system']['height']+0x64&&this['kill']();

}
},'draw':function(){
if(this['blink']=ig['game']['gameController']['tutorialController']['inTutorial']&&0x2==ig['game']['gameController']['tutorialController']['currentState']?!0x0:!0x1)dt=ig['system']['tick'],this['delay']-=dt,this['blinkDelay']-=dt,0x0>=this['blinkDelay']&&(this['blinkDelay']=0.2,this['opacity']=0x1==this['opacity']?0.5:0x1);
var _0x2f75ec=ig['system']['context'];
_0x2f75ec['globalAlpha']=0.2*this['opacity'];
_0x2f75ec['beginPath']();
_0x2f75ec['arc'](this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+0x14+this['size']['y']/0x2,0x14,0x0,0x2*Math['PI'],!0x1);
_0x2f75ec['fillStyle']='ffffff';
_0x2f75ec['fill']();
_0x2f75ec['globalAlpha']=0x1;
ig['system']['context']['globalAlpha']=this['opacity'];
this['parent']();
this['image']['draw'](this['pos']['x'],this['pos']['y']);
ig['system']['context']['globalAlpha']=0x1;

},'check':function(_0x1c3779){
if('player'==_0x1c3779['name']){
if(null!=this['onCollide'])this['onCollide']();
this['kill']();
ig['soundHandler']['sfxPlayer']['play']('coin');
vfx=ig['game']['spawnEntity'](EntityVFXSparkle,this['anchoredPositionX']+this['size']['x']/0x2,this['anchoredPositionY']+this['size']['y']/0x2,{
'zIndex':this['zIndex']
});

}
},'kill':function(){
this['parent']();
if(null!=this['onKilled'])this['onKilled']();

},'magnetActive':function(_0x461c46,_0xb31bb6){
this['magnetOn']=!0x0;
this['tween']({
'anchoredPositionX':_0x461c46,'anchoredPositionY':_0xb31bb6
},0.5,{
'delay':0x0,'easing':ig['Tween']['Easing']['Exponential']['EaseInOut'],'onComplete':function(){
if(null!=this['onCollide'])this['onCollide']();
this['kill']();
vfx=ig['game']['spawnEntity'](EntityVFXSparkle,this['anchoredPositionX']+this['size']['x']/0x2,this['anchoredPositionY']+this['size']['y']/0x2,{
'zIndex':this['zIndex'],'controller':this
});

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gameplay.coins-container')['requires']('impact.entity','game.entities.gameplay.coin-item')['defines'](function(){
EntityCoinsContainer=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['NONE'],'size':{
'x':0x0,'y':0x0
},'maxType':0x3,'coinCallback':null,'coins':[],'coinSize':{
'x':0x37,'y':0x3c
},'magnetOn':!0x1,'target':null,'magnetTimer':0x0,'magnetDistance':0x190,'init':function(_0x4e6fb8,_0x384433,_0x1900ba){
this['parent'](_0x4e6fb8,_0x384433,_0x1900ba);
null!=_0x1900ba['coinCallback']&&(this['coinCallback']=_0x1900ba['coinCallback']);
this['spawnPoint']=-0x4b0;

},'update':function(){
this['parent']();
this['magnetOn']&&(this['magnetTimer']-=ig['system']['tick'],0x0>=this['magnetTimer']&&(this['magnetOn']=!0x1,this['target']['destroyMagnet']()));

},'spawnType1':function(_0x5dee7c,_0x220dc4){
amount=0x5;
startYPos=this['spawnPoint']+_0x5dee7c;
startXPos=0x0+_0x220dc4;
coinGap=-0x41;
for(i=0x0;
i<amount;
i++)coin=ig['game']['spawnEntity'](EntityCoinItem,startXPos,startYPos+i*coinGap,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['coinCallback']();

}['bind'](this),'onKilled':function(_0x38fbaf){
this['removeCoin'](_0x38fbaf);

}['bind'](this)
}),this['coins']['push'](coin);

},'spawnType2':function(_0x220d9c){
yGap=-0x41;
xGap=0x41;
startYPos=this['spawnPoint']+_0x220d9c;
startXPos=0x0-xGap/0x2;
for(i=0x0;
0x2>i;
i++)for(j=0x0;
0x3>j;
j++)coin=ig['game']['spawnEntity'](EntityCoinItem,startXPos+i*xGap,startYPos+j*yGap,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['coinCallback']();

}['bind'](this),'onKilled':function(_0x2bac7b){
this['removeCoin'](_0x2bac7b);

}['bind'](this)
}),this['coins']['push'](coin);

},'spawnType3':function(_0x597db1,_0x51298c){
yGap=-0x1e;
xGap=0x41;
startYPos=this['spawnPoint']+_0x597db1;
startXPos=0x2*-xGap;
_0x51298c&&(startXPos=-startXPos);
for(i=0x0;
0x5>i;
i++)coin=_0x51298c?ig['game']['spawnEntity'](EntityCoinItem,startXPos-i*xGap,startYPos+i*yGap,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['coinCallback']();

}['bind'](this),'onKilled':function(_0x6e06e5){
this['removeCoin'](_0x6e06e5);

}['bind'](this)
}):ig['game']['spawnEntity'](EntityCoinItem,startXPos+i*xGap,startYPos+i*yGap,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['coinCallback']();

}['bind'](this),'onKilled':function(_0x3ce509){
this['removeCoin'](_0x3ce509);

}['bind'](this)
}),this['coins']['push'](coin);

},'spawnType4':function(_0x44518a){
yGap=-0x41;
startYPos=this['spawnPoint']+_0x44518a;
startXPos=-0x82;
for(i=0x0;
0x3>i;
i++)coin=ig['game']['spawnEntity'](EntityCoinItem,startXPos,startYPos+i*yGap,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['coinCallback']();

}['bind'](this),'onKilled':function(_0x16bb95){
this['removeCoin'](_0x16bb95);

}['bind'](this)
}),this['coins']['push'](coin);
startXPos=0x82;
for(i=0x0;
0x3>i;
i++)coin=ig['game']['spawnEntity'](EntityCoinItem,startXPos,startYPos+i*yGap,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['coinCallback']();

}['bind'](this),'onKilled':function(_0x4eedce){
this['removeCoin'](_0x4eedce);

}['bind'](this)
}),this['coins']['push'](coin);

},'spawnType5':function(_0xb081d0){
yGap=-0x41;
xGap=0x41;
startYPos=this['spawnPoint']+_0xb081d0;
startXPos=-0xc8+0.5*xGap;
for(i=0x0;
0x2>i;
i++)for(j=0x0;
0x2>j;
j++)coin=ig['game']['spawnEntity'](EntityCoinItem,startXPos+i*xGap,startYPos+j*yGap,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['coinCallback']();

}['bind'](this),'onKilled':function(_0x2620b4){
this['removeCoin'](_0x2620b4);

}['bind'](this)
}),this['coins']['push'](coin);
startXPos=0xc8-1.5*xGap;
for(i=0x0;
0x2>i;
i++)for(j=0x0;
0x2>j;
j++)coin=ig['game']['spawnEntity'](EntityCoinItem,startXPos+i*xGap,startYPos+j*yGap,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['coinCallback']();

}['bind'](this),'onKilled':function(_0x4fa4a7){
this['removeCoin'](_0x4fa4a7);

}['bind'](this)
}),this['coins']['push'](coin);

},'spawnType6':function(_0x249109){
xGap=0x41;
startYPos=this['spawnPoint']+_0x249109;
startXPos=-0x1*xGap;
for(i=0x0;
0x3>i;
i++)coin=ig['game']['spawnEntity'](EntityCoinItem,startXPos+i*xGap,startYPos,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['coinCallback']();

}['bind'](this),'onKilled':function(_0x7d1aa6){
this['removeCoin'](_0x7d1aa6);

}['bind'](this)
}),this['coins']['push'](coin);

},'spawnType7':function(_0x3b5ce5){
xGap=0x41;
startYPos=this['spawnPoint']+_0x3b5ce5;
startXPos=-0x2*xGap;
for(i=0x0;
0x5>i;
i++)coin=ig['game']['spawnEntity'](EntityCoinItem,startXPos+i*xGap,startYPos,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['coinCallback']();

}['bind'](this),'onKilled':function(_0x284bcf){
this['removeCoin'](_0x284bcf);

}['bind'](this)
}),this['coins']['push'](coin);

},'spawnTypeTutorial':function(_0x371422){
amount=0x1;
startYPos=this['spawnPoint']+_0x371422;
coin=ig['game']['spawnEntity'](EntityCoinItem,0x0,startYPos,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['coinCallback']();

}['bind'](this),'onKilled':function(_0x1a23e1){
this['removeCoin'](_0x1a23e1);

}['bind'](this),'tutorialType':0x2
});
this['coins']['push'](coin);

},'removeCoin':function(_0x377b86){
this['coins']['splice'](this['coins']['indexOf'](_0x377b86),0x1);

},'activateMagnet':function(){
this['magnetOn']=!0x0;
this['magnetTimer']=ig['gameData']['MagnetDuration'];
console['log']('Activate\x20magnet');

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.gameover-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.buttons.button-home','game.entities.buttons.button-resume','game.entities.buttons.button-shop','game.entities.controllers.shop-controller')['defines'](function(){
EntityGameoverController=EntityPopupController['extend']({
'blackPanel':new ig['Image']('media/graphics/sprites/shadow.png'),'panelImage':new ig['Image']('media/graphics/sprites/gameover/gameover_bg.png'),'gameoverTextImg':new ig['Image']('media/graphics/sprites/gameover/gameover_text.png'),'newRecordTextImg':new ig['Image']('media/graphics/sprites/gameover/newrecord_text.png'),'coinTextImg':new ig['Image']('media/graphics/sprites/gameover/coins_text.png'),'distanceTextImg':new ig['Image']('media/graphics/sprites/gameover/distance_text.png'),'bestTextImg':new ig['Image']('media/graphics/sprites/gameover/best_text.png'),'bestImg':new ig['Image']('media/graphics/sprites/gameover/best-image.png'),'onCloseCallback':null,'highScore':!0x1,'zIndex':0x32,'xPos':0x0,'init':function(_0x40b794,_0x514726,_0x797de0){
this['xPos']=-ig['responsive']['width'];
this['parent'](_0x40b794,_0x514726,_0x797de0);
null!=_0x797de0['onClosed']&&(this['onCloseCallback']=_0x797de0['onClosed']);
this['homeBtn']=this['spawnEntity'](EntityButtonHome,-0x64,this['anchoredPositionY']+0x78,{
'zIndex':this['zIndex']+0x1,'onClicked':function(){
this['onClickedhome']();

}['bind'](this),'controller':this,'anchor':'center-middle','xPos':this['xPos']
});
this['resumeBtn']=this['spawnEntity'](EntityButtonResume,-0x64,-0x64,{
'zIndex':this['zIndex']+0x1,'onClicked':function(){
this['onClickedResume']();

}['bind'](this),'controller':this
});
this['resumeBtn']['setAnchoredPosition'](-this['resumeBtn']['size']['x']/0x2,this['anchoredPositionY']+0x78,'center-middle');
this['shopBtn']=this['spawnEntity'](EntityButtonShop,-0x64,-0x64,{
'zIndex':this['zIndex']+0x1,'onClicked':function(){
this['onClickedShop']();

}['bind'](this),'controller':this
});
this['shopBtn']['setAnchoredPosition'](-this['shopBtn']['size']['x']/0x2+0x64,this['anchoredPositionY']+0x78,'center-middle');
ig['game']['sortEntitiesDeferred']();
this['tween']({
'xPos':0x0
},0.3,{
'easing':ig['Tween']['Easing']['Exponential']['EaseInOut']
})['start']();

},'draw':function(){
this['parent']();
var _0x3e61b5=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
ig['responsive']['drawScaledImage'](this['blackPanel'],_0x3e61b5['x'],_0x3e61b5['y'],ig['system']['width']/this['size']['x'],ig['system']['height']/this['size']['y'],0.5,0.5);
this['panelImage']['draw'](this['xPos']+_0x3e61b5['x']-this['panelImage']['width']/0x2,_0x3e61b5['y']-this['panelImage']['height']/0x2);
this['gameoverTextImg']['draw'](this['xPos']+_0x3e61b5['x']-this['gameoverTextImg']['width']/0x2,_0x3e61b5['y']-this['gameoverTextImg']['height']/0x2-0xc8);
this['coinTextImg']['draw'](this['xPos']+_0x3e61b5['x']-this['panelImage']['width']/0x2+0x32,_0x3e61b5['y']-this['coinTextImg']['height']/0x2-0x6e);
this['distanceTextImg']['draw'](this['xPos']+_0x3e61b5['x']-this['panelImage']['width']/0x2+0x32,_0x3e61b5['y']-this['distanceTextImg']['height']/0x2-0x32);
this['bestImg']['draw'](this['xPos']+_0x3e61b5['x']-this['panelImage']['width']/0x2+0x32,_0x3e61b5['y']-this['bestImg']['height']/0x2+0xa);
this['bestTextImg']['draw'](this['xPos']+_0x3e61b5['x']-this['panelImage']['width']/0x2+0x73,_0x3e61b5['y']-this['bestTextImg']['height']/0x2+0xa);
this['highScore']&&this['newRecordTextImg']['draw'](this['xPos']+_0x3e61b5['x']-this['newRecordTextImg']['width']/0x2,_0x3e61b5['y']-this['gameoverTextImg']['height']/0x2+0x55);
var _0x4f6e16=ig['system']['context'];
_0x4f6e16['font']='35px\x20gotham';
_0x4f6e16['fillStyle']='#fff';
_0x4f6e16['textAlign']='left';
_0x4f6e16['textBaseline']='middle';
_0x4f6e16['strokeStyle']='#000000';
_0x4f6e16['lineWidth']=1.5;
_0x4f6e16['fillText'](this['coin'],this['xPos']+_0x3e61b5['x']+0x64,_0x3e61b5['y']-0x6e);
_0x4f6e16['strokeText'](this['coin'],this['xPos']+_0x3e61b5['x']+0x64,_0x3e61b5['y']-0x6e);
_0x4f6e16['fillText'](Math['floor'](this['distance']),this['xPos']+_0x3e61b5['x']+0x64,_0x3e61b5['y']-0x32);
_0x4f6e16['strokeText'](Math['floor'](this['distance']),this['xPos']+_0x3e61b5['x']+0x64,_0x3e61b5['y']-0x32);
_0x4f6e16['fillText'](Math['floor'](ig['game']['sessionData']['highScore']),this['xPos']+_0x3e61b5['x']+0x64,_0x3e61b5['y']+0xa);
_0x4f6e16['strokeText'](Math['floor'](ig['game']['sessionData']['highScore']),this['xPos']+_0x3e61b5['x']+0x64,_0x3e61b5['y']+0xa);

},'onClickedhome':function(){
ig['game']['loadLevelDeferred'](ig['global']['LevelTitle']);
ig['soundHandler']['sfxPlayer']['play']('click');

},'onClickedResume':function(){
ig['game']['loadLevelDeferred'](ig['global']['LevelGameplay']);
ig['soundHandler']['sfxPlayer']['play']('click');

},'onClickedShop':function(){
this['shopPanel']=ig['game']['spawnEntity'](EntityShopController,0x0,0x0,{
'zIndex':this['zIndex']+0x5,'controller':'gameplay','onClosed':function(){
this['onCloseShop']();

}['bind'](this),'loc':'gameplay'
});
this['shopPanel']['setAnchoredPosition'](0x0,0x0,'center-middle');
this['enableButtons'](!0x1);
ig['soundHandler']['sfxPlayer']['play']('click');

},'enableButtons':function(_0x27bfdc){
this['homeBtn']['isEnabled']=_0x27bfdc;
this['resumeBtn']['isEnabled']=_0x27bfdc;
this['shopBtn']['isEnabled']=_0x27bfdc;

},'onCloseShop':function(){
this['enableButtons'](!0x0);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gameplay.speedup-item')['requires']('impact.entity')['defines'](function(){
EntitySpeedupItem=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/sprites/gameplay/neutral/speedup_line.png'),'type':ig['Entity']['TYPE']['NONE'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'size':{
'x':0x20e,'y':0x82
},'onCollide':null,'active':!0x0,'onKilled':null,'movementSpeed':0x1,'opacity':0x0,'init':function(_0x1795ad,_0x453b3a,_0x584115){
this['parent'](_0x1795ad,_0x453b3a,_0x584115);
null!=_0x584115['onCollide']&&(this['onCollide']=_0x584115['onCollide']);
null!=_0x584115['onKilled']&&(this['onKilled']=_0x584115['onKilled']);
Math['random']();
this['setAnchoredPosition'](_0x1795ad-this['size']['x']/0x2,_0x453b3a-this['size']['y']/0x2,'center-bottom');

},'update':function(){
this['parent']();
this['controller']['isPaused']||(this['anchoredPositionY']+=0x2d0*ig['system']['tick']*this['movementSpeed']*ig['game']['sessionData']['globalSpeed'],-0x4b0<this['anchoredPositionY']&&0x0==this['opacity']&&this['tween']({
'opacity':0x1
},0.2,{

})['start'](),this['pos']['y']>=ig['system']['height']+0x64&&this['kill']());

},'draw':function(){
this['parent']();
var _0x55d255=ig['system']['context'];
_0x55d255['globalAlpha']=this['opacity'];
this['image']['draw'](this['pos']['x'],this['pos']['y']);
_0x55d255['globalAlpha']=0x1;

},'check':function(_0x1a41ad){
if('player'==_0x1a41ad['name']&&this['active']){
if(null!=this['onCollide'])this['onCollide']();
this['active']=!0x1;

}
},'kill':function(){
this['parent']();
if(null!=this['onKilled'])this['onKilled']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gameplay.ramp-item')['requires']('impact.entity')['defines'](function(){
EntityRampItem=ig['Entity']['extend']({
'ramp':new ig['AnimationSheet']('media/graphics/sprites/gameplay/neutral/ramp.png',0xb9,0x97),'type':ig['Entity']['TYPE']['NONE'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'size':{
'x':0x5a,'y':0x82
},'onCollide':null,'active':!0x0,'movementSpeed':0x1,'blink':!0x1,'blinkDelay':0.2,'opacity':0x0,'tutorialType':null,'init':function(_0x1e1fff,_0x40cb5a,_0x321e27){
this['parent'](_0x1e1fff,_0x40cb5a,_0x321e27);
null!=_0x321e27['onCollide']&&(this['onCollide']=_0x321e27['onCollide']);
null!=_0x321e27['onKilled']&&(this['onKilled']=_0x321e27['onKilled']);
this['currentAnim']=this['idle']=new ig['Animation'](this['ramp'],0x1,[0x0]);
this['offset']['x']=(this['idle']['sheet']['width']-this['size']['x'])/0x2;
this['offset']['y']=(this['idle']['sheet']['height']-this['size']['y'])/0x2;
this['setAnchoredPosition'](_0x1e1fff-this['size']['x']/0x2,_0x40cb5a-this['size']['y']/0x2,'center-bottom');

},'update':function(){
this['parent']();
this['controller']['isPaused']||(null!=this['tutorialType']&&Math['sqrt']((this['pos']['x']-this['controller']['player']['pos']['x'])*(this['pos']['x']-this['controller']['player']['pos']['x'])+(this['pos']['y']-this['controller']['player']['pos']['y'])*(this['pos']['y']-this['controller']['player']['pos']['y']))<=this['controller']['tutorialController']['tutorialDistance']&&(this['controller']['tutorialController']['showTutorial'](this['tutorialType']),this['tutorialType']=null),this['anchoredPositionY']+=0x2d0*ig['system']['tick']*this['movementSpeed']*ig['game']['sessionData']['globalSpeed'],-0x4b0<this['anchoredPositionY']&&0x0==this['opacity']&&this['tween']({
'opacity':0x1
},0.2,{

})['start'](),this['pos']['y']>=ig['system']['height']+0x64&&(this['kill'](),console['log']('Killed\x20ramp\x20object')));

},'draw':function(){
if(this['blink']=ig['game']['gameController']['tutorialController']['inTutorial']&&0x5==ig['game']['gameController']['tutorialController']['currentState']?!0x0:!0x1)dt=ig['system']['tick'],this['delay']-=dt,this['blinkDelay']-=dt,0x0>=this['blinkDelay']&&(this['blinkDelay']=0.2,this['opacity']=0x1==this['opacity']?0.5:0x1);
this['currentAnim']['alpha']=this['opacity'];
this['parent']();

},'check':function(_0x964092){
if('player'==_0x964092['name']&&this['active']){
if(null!=this['onCollide'])this['onCollide']();
this['active']=!0x1;

}
},'kill':function(){
this['parent']();
if(null!=this['onKilled'])this['onKilled']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gameplay.enemy-boat')['requires']('impact.entity','game.entities.gameplay.vfx-splash','game.entities.gameplay.vfx-explosion','game.entities.gameplay.vfx-splash')['defines'](function(){
EntityEnemyBoat=ig['Entity']['extend']({
'size':{
'x':0x0,'y':0x0
},'boatImage':[new ig['AnimationSheet']('media/graphics/sprites/gameplay/obstacles/obstacle4.png',0x5a,0xa1),new ig['AnimationSheet']('media/graphics/sprites/gameplay/obstacles/obstacle5.png',0x5a,0xa1)],'type':ig['Entity']['TYPE']['NONE'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'movementSpeed':0.5,'tutorialType':null,'scale':{
'x':0x1,'y':0x1
},'opacity':0x0,'init':function(_0x1450a8,_0x1abea5,_0x519bda){
this['parent'](_0x1450a8,_0x1abea5,_0x519bda);
this['index']=Math['floor'](Math['random']()*this['boatImage']['length']);
this['currentAnim']=this['idle']=new ig['Animation'](this['boatImage'][this['index']],0x1,[0x0]);
_0x519bda=new Vector2(this['boatImage'][this['index']]['image']['width'],this['boatImage'][this['index']]['image']['height']);
this['size']=new Vector2(0.7*_0x519bda['x'],0.7*_0x519bda['y']);
this['offset']=new Vector2((_0x519bda['x']-this['size']['x'])/0x2,(_0x519bda['y']-this['size']['y'])/0x4);
this['setAnchoredPosition'](_0x1450a8-this['size']['x']/0x2,_0x1abea5-this['size']['y']/0x2,'center-bottom');
this['splashVFX']=ig['game']['spawnEntity'](EntityVFXSplash,this['anchoredPositionX']-this['size']['x']/0x2,this['anchoredPositionY']+this['size']['y']/0x2,{
'zIndex':this['zIndex']-0x1,'controller':this
});

},'update':function(){
this['parent']();
this['controller']['isPaused']||(this['anchoredPositionY']+=0x2d0*ig['system']['tick']*this['movementSpeed']*ig['game']['sessionData']['globalSpeed'],null!=this['tutorialType']&&Math['sqrt']((this['pos']['x']-this['controller']['player']['pos']['x'])*(this['pos']['x']-this['controller']['player']['pos']['x'])+(this['pos']['y']-this['controller']['player']['pos']['y'])*(this['pos']['y']-this['controller']['player']['pos']['y']))<=this['controller']['tutorialController']['tutorialDistance']&&(this['controller']['tutorialController']['showTutorial'](this['tutorialType']),this['tutorialType']=null),-0x4b0<this['anchoredPositionY']&&0x0==this['opacity']&&this['tween']({
'opacity':0x1
},0.2,{

})['start'](),this['pos']['y']>=ig['system']['height']+0x64&&this['kill'](),this['currentAnim']['alpha']=this['opacity']);

},'kill':function(){
this['parent']();
this['splashVFX']['kill']();

},'check':function(_0x3b687f){
0x0>this['pos']['y']||this['pos']['y']>ig['system']['height']||('player'==_0x3b687f['name']?(_0x3b687f['onHitObstacle'](),this['active']=!0x1,console['log']('Collide\x20with\x20player')):'ammo'==_0x3b687f['name']?(console['log']('Hit\x20ammo'),vfx=ig['game']['spawnEntity'](EntityVFXSmoke,this['anchoredPositionX']+this['size']['x']/0x2,this['anchoredPositionY']+this['size']['y']/0x2,{
'zIndex':this['zIndex'],'controller':this
}),_0x3b687f['bulletHit'](),this['kill'](),ig['soundHandler']['sfxPlayer']['play']('enemyhit')):'obstacle'==_0x3b687f['name']&&!ig['game']['tutorialMode']&&ig['game']['sessionData']['firstTutorial']&&(this['kill'](),ig['soundHandler']['sfxPlayer']['play']('enemyhit'),vfx=ig['game']['spawnEntity'](EntityVFXExplosion,this['anchoredPositionX']+this['size']['x']/0x2,this['anchoredPositionY']+this['size']['y']/0x2,{
'zIndex':this['zIndex']+0x1,'controller':this
})));

},'tweenFloating':function(){
this['floating']=this['tween']({
'anchoredPositionY':this['anchoredPositionY']-0xf
},0.25,{
'onUpdate':function(){
this['anchoredPositionY']+=0x2d0*ig['system']['tick']*this['movementSpeed']*ig['game']['sessionData']['globalSpeed'];

}['bind'](this),'onComplete':function(){
this['floating']=this['tween']({
'anchoredPositionY':this['anchoredPositionY']+0xf
},0.15,{
'onComplete':function(){
this['tweenFloating']();

}['bind'](this),'easing':ig['Tween']['Easing']['Quadratic']['EaseIn']
});
this['floating']['start']();

}['bind'](this),'easing':ig['Tween']['Easing']['Quadratic']['EaseIn']
});
this['floating']['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gameplay.vfx-powerup')['requires']('impact.entity')['defines'](function(){
EntityVFXPowerUp=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['NONE'],'movementSpeed':0x1,'scale':{
'x':0x1,'y':0x1
},'centeredScale':!0x0,'init':function(_0x48e7d1,_0x39105e,_0x5e211a){
this['parent'](_0x48e7d1,_0x39105e,_0x5e211a);
this['setAnchoredPosition'](_0x48e7d1,_0x39105e,'center-bottom');
this['tween']({
'anchoredPositionY':this['anchoredPositionY']-0x7d
},0x1,{
'onComplete':function(){
this['tween']({
'anchoredPositionY':this['anchoredPositionY']
},0.2,{
'onComplete':function(){
this['kill']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

},'draw':function(){
this['parent']();
var _0x2873eb=ig['system']['context'];
_0x2873eb['font']='40px\x20gotham';
_0x2873eb['fillStyle']='#fff';
_0x2873eb['textAlign']='center';
_0x2873eb['textBaseline']='middle';
_0x2873eb['lineWidth']=0x4;
_0x2873eb['strokeStyle']='#000';
0x0==this['type']?(_0x2873eb['strokeText'](_STRINGS['Game']['Ammo'],this['pos']['x'],this['pos']['y']),_0x2873eb['fillText'](_STRINGS['Game']['Ammo'],this['pos']['x'],this['pos']['y'])):0x1==this['type']?(_0x2873eb['strokeText'](_STRINGS['Game']['Magnet'],this['pos']['x'],this['pos']['y']),_0x2873eb['fillText'](_STRINGS['Game']['Magnet'],this['pos']['x'],this['pos']['y'])):(_0x2873eb['strokeText'](_STRINGS['Game']['Shield'],this['pos']['x'],this['pos']['y']),_0x2873eb['fillText'](_STRINGS['Game']['Shield'],this['pos']['x'],this['pos']['y']));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-next')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonNext=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/shop/buy_btn.png',0xd2,0x4b),'isEnabled':!0x0,'onClickCallback':null,'size':{
'x':0xd2,'y':0x4c
},'initPosY':null,'init':function(_0x360b31,_0x300757,_0xbd8ff2){
this['parent'](_0x360b31,_0x300757,_0xbd8ff2);
this['setAnchoredPosition'](_0x360b31-this['size']['x']/0x2,_0x300757-this['size']['y']/0x2,'center-top');
this['addAnim']('idle',0x1,[0x0]);
null!=_0xbd8ff2['onClicked']&&(this['onClickCallback']=_0xbd8ff2['onClicked']);

},'clicked':function(){
this['isEnabled']&&(null==this['initPosY']&&(this['initPosY']=this['anchoredPositionY']),this['tween']({
'anchoredPositionY':this['initPosY']+0x5
},0.2,{

})['start'](),ig['soundHandler']['sfxPlayer']['play']('click'));

},'clicking':function(){

},'leave':function(){
this['anchoredPositionY']!=this['initPosY']&&this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start']();

},'released':function(){
if(this['isEnabled']&&(this['tween']({
'anchoredPositionY':this['initPosY']
},0.2,{

})['start'](),null!=this['onClickCallback']))this['onClickCallback']();

},'updatePrice':function(_0x1c4047){
this['price']=_0x1c4047;

},'draw':function(){
this['parent']();
var _0x1c0f36=ig['system']['context'];
_0x1c0f36['font']='30px\x20gotham';
_0x1c0f36['fillStyle']='#fff';
_0x1c0f36['textAlign']='center';
_0x1c0f36['textBaseline']='middle';
_0x1c0f36['strokeStyle']='#000000';
_0x1c0f36['lineWidth']=1.5;
_0x1c0f36['fillText'](_STRINGS['Game']['Next'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2);
_0x1c0f36['strokeText'](_STRINGS['Game']['Next'],this['pos']['x']+this['size']/0x2,this['pos']['y']+this['size']['y']/0x2);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.tutorial-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.buttons.button-next')['defines'](function(){
EntityTutorialController=EntityPopupController['extend']({
'blackPanel':new ig['Image']('media/graphics/sprites/shadow.png'),'leftArrow':new ig['Image']('media/graphics/sprites/menu/left-arrow.png'),'rightArrow':new ig['Image']('media/graphics/sprites/menu/right-arrow.png'),'space':new ig['Image']('media/graphics/sprites/menu/space.png'),'zIndex':0x96,'inTutorial':!0x1,'currentState':null,'tutorialText':null,'blinkDelay':0.2,'delay':0.5,'tutorialDistance':0x12c,'init':function(_0x1228bc,_0x54b732,_0x9a2766){
this['parent'](_0x1228bc,_0x54b732,_0x9a2766);
this['textwrapper']=new ig['Textwrapper'](0x1e,'gotham');

},'draw':function(){
this['parent']();
if(this['inTutorial']){
dt=ig['system']['tick'];
this['delay']-=dt;
this['blinkDelay']-=dt;
0x0>=this['blinkDelay']&&(this['blinkDelay']=0.2,this['alpha']=0x1==this['alpha']?0.5:0x1);
var _0x563cd4=ig['responsive']['toAnchor'](0x0,0x0,'center-top'),_0x595e7a=ig['system']['context'],_0x41d9da=_0x563cd4['x']-0xfa,_0x2d60f3=_0x563cd4['y']+0x32,_0x34e0c4=0x2d;
_0x595e7a['lineJoin']='round';
_0x595e7a['lineWidth']=_0x34e0c4;
_0x595e7a['fillStyle']='#5fd8ef';
_0x595e7a['strokeStyle']='#000';
_0x595e7a['strokeRect'](_0x41d9da+_0x34e0c4/0x2,_0x2d60f3+_0x34e0c4/0x2,0x1f4-_0x34e0c4,0xc8-_0x34e0c4);
_0x595e7a['strokeStyle']='#5fd8ef';
_0x34e0c4=0x32;
_0x595e7a['strokeRect'](_0x41d9da+_0x34e0c4/0x2,_0x2d60f3+_0x34e0c4/0x2,0x1f4-_0x34e0c4,0xc8-_0x34e0c4);
_0x595e7a['fillRect'](_0x41d9da+_0x34e0c4/0x2,_0x2d60f3+_0x34e0c4/0x2,0x1f4-_0x34e0c4,0xc8-_0x34e0c4);
_0x595e7a['fillStyle']='#fff';
_0x595e7a['textAlign']='center';
_0x595e7a=0x5a;
switch(this['currentState']){
case 0x0:_0x595e7a=0x78;
break;
case 0x1:ig['ua']['mobile']?_0x595e7a=0x78:(this['leftArrow']['draw'](_0x563cd4['x']-this['leftArrow']['width']/0x2-0x32,_0x563cd4['y']+0xa5),this['rightArrow']['draw'](_0x563cd4['x']-this['rightArrow']['width']/0x2+0x32,_0x563cd4['y']+0xa5));
break;
case 0x3:ig['ua']['mobile']?_0x595e7a=0x96:this['space']['draw'](_0x563cd4['x']-this['space']['width']/0x2,_0x563cd4['y']+0xa5);

}_0x41d9da=this['textwrapper']['wrapText'](this['tutorialText'],0x1c2);
this['textwrapper']['drawTextList'](_0x41d9da,_0x563cd4['x'],_0x563cd4['y']+_0x595e7a);

}
},'showTutorial':function(_0x33674f){
this['currentState']=_0x33674f;
var _0x38a18b=!0x1;
switch(_0x33674f){
case 0x0:this['tutorialText']=_STRINGS['Tutorial']['Obstacle'];
_0x38a18b=!0x0;
break;
case 0x1:this['tutorialText']=ig['ua']['mobile']?_STRINGS['Tutorial']['MovementMobile']:_STRINGS['Tutorial']['MovementDesktop'];
break;
case 0x2:this['tutorialText']=_STRINGS['Tutorial']['CollectCoin'];
_0x38a18b=!0x0;
break;
case 0x3:this['tutorialText']=ig['ua']['mobile']?_STRINGS['Tutorial']['ShootMobile']:_STRINGS['Tutorial']['ShootDesktop'];
break;
case 0x4:this['tutorialText']=_STRINGS['Tutorial']['PowerUp'];
_0x38a18b=!0x0;
break;
case 0x5:this['tutorialText']=_STRINGS['Tutorial']['Ramp'];
_0x38a18b=!0x0;
break;
case 0x6:this['tutorialText']=_STRINGS['Tutorial']['End'],_0x38a18b=!0x0;

}this['delay']=0.5;
this['inTutorial']=!0x0;
this['controller']['isPaused']=!0x0;
ig['responsive']['toAnchor'](0x0,0x0,'center-top');
_0x38a18b&&(this['nextButton']=ig['game']['spawnEntity'](EntityButtonNext,0x0,0xc8,{
'zIndex':this['zIndex']+0x1,'controller':this,'onClicked':function(){
this['onNextPressed']();

}['bind'](this)
}));

},'update':function(){
if(this['inTutorial']&&!(0x0<this['delay'])){
ig['input']['pressed']('left')&&0x1==this['currentState']&&(this['checkState'](),this['controller']['player']['moveState']='left');
ig['input']['pressed']('right')&&0x1==this['currentState']&&(this['checkState'](),this['controller']['player']['moveState']='right');
if(ig['input']['pressed']('click')&&ig['ua']['mobile']&&0x1==this['currentState']&&(this['checkState'](),!ig['game']['buttonPressed']&&!this['controller']['uiController']['checkButtonPosition']())){
var _0x5133d0=ig['game']['io']['mouse']['getPos'](),_0x380f3e=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
this['controller']['player']['moveState']=_0x5133d0['x']<_0x380f3e['x']?'left':'right';

}ig['input']['released']('shoot')&&0x3==this['currentState']&&(this['checkState'](),this['controller']['player']['shootAmmo']());

}
},'onNextPressed':function(){
this['checkState']();

},'checkState':function(){
this['inTutorial']=!0x1;
this['controller']['isPaused']=!0x1;
null!=this['nextButton']&&(this['nextButton']['kill'](),null==this['nextButton']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gameplay.fog-cover')['requires']('impact.entity')['defines'](function(){
EntityFogCover=ig['Entity']['extend']({
'bgImage':new ig['Image']('media/graphics/sprites/gameplay/fog.png'),'zIndex':0x14,'gravityFactor':0x0,'init':function(_0x3abde4,_0x55c57f,_0x1d9701){
this['parent'](_0x3abde4,_0x55c57f,_0x1d9701);
console['log']('Width\x20:\x20'+ig['responsive']['width']+',\x20heigt\x20:\x20'+ig['responsive']['height']);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
if(0x3c0<ig['responsive']['height']){
var _0x28238c=ig['responsive']['toAnchor'](0x0,0x0,'center-bottom');
num=Math['floor']((ig['responsive']['height']-0x3c0)/(this['bgImage']['height']/0x2))+0x1;
for(i=0x0;
i<num;
i++)this['bgImage']['draw'](_0x28238c['x']-this['bgImage']['width']/0x2,_0x28238c['y']-0x384-i*this['bgImage']['height']/0x2-this['bgImage']['height']),ig['responsive']['width']>this['bgImage']['width']&&(this['bgImage']['draw'](_0x28238c['x']-1.5*this['bgImage']['width'],_0x28238c['y']-0x384-i*this['bgImage']['height']/0x2-this['bgImage']['height']),this['bgImage']['draw'](_0x28238c['x']+1.5*this['bgImage']['width'],_0x28238c['y']-0x384-i*this['bgImage']['height']/0x2-this['bgImage']['height']));

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.gameplay-controller')['requires']('impact.entity','game.entities.gameplay.game-background','game.entities.gameplay.player-boat','game.entities.controllers.game-ui-controller','game.entities.gameplay.obstacle-item','game.entities.gameplay.powerup-item','game.entities.gameplay.coins-container','game.entities.controllers.gameover-controller','game.entities.gameplay.speedup-item','game.entities.gameplay.ramp-item','game.entities.gameplay.enemy-boat','game.entities.gameplay.vfx-powerup','game.entities.controllers.tutorial-controller','game.entities.gameplay.fog-cover')['defines'](function(){
EntityGameplayController=ig['Entity']['extend']({
'movementSpeed':0x0,'zIndex':0xa,'minSpawnDuration':0x1,'maxSpawnDuration':0x2,'nextDuration':0x0,'playerCoin':0x0,'playerScore':0x0,'playerAmmo':0x0,'scoreMultiplier':0.05,'isPaused':!0x1,'gameOverPanel':null,'speedUpTimer':0x0,'speedUpOn':!0x1,'rampOn':!0x1,'rampTimer':0x0,'stageCount':0x0,'tierCount':0x0,'tutorialTime':0x17,'init':function(_0x855cef,_0x5b4893,_0x14c179){
ig['game']['gameController']=this;
this['parent'](_0x855cef,_0x5b4893,_0x14c179);
this['spawnPoint']=-0x4b0;
this['playerCoin']=ig['game']['sessionData']['playerMoney'];
this['bg0']=ig['game']['spawnEntity'](EntityGameBackground,0x0,0x0,{
'zIndex':this['zIndex']-0x5,'stopPosBefore':0x0,'currentTargetStop':0x1,'controller':this,'index':0x0,'portrait':!0x0
});
this['bg1']=ig['game']['spawnEntity'](EntityGameBackground,0x0,0x0,{
'zIndex':this['zIndex']-0x5,'stopPosBefore':0x1,'currentTargetStop':0x2,'controller':this,'index':0x1,'portrait':!0x0
});
this['bg2']=ig['game']['spawnEntity'](EntityGameBackground,0x0,0x0,{
'zIndex':this['zIndex']-0x5,'stopPosBefore':0x2,'currentTargetStop':0x3,'controller':this,'index':0x2,'portrait':!0x0
});
this['bg3']=ig['game']['spawnEntity'](EntityGameBackground,0x0,0x0,{
'zIndex':this['zIndex']-0x5,'stopPosBefore':0x3,'currentTargetStop':0x4,'controller':this,'index':0x3,'portrait':!0x0
});
this['player']=ig['game']['spawnEntity'](EntityPlayerBoat,0x0,-0x64,{
'zIndex':this['zIndex']+0x1,'currentActiveBoat':ig['game']['sessionData']['currentBoat'],'controller':this
});
this['playerAmmo']=ig['gameData']['Boats'][ig['game']['sessionData']['currentBoat']]['Ammo'];
ig['game']['sessionData']['globalSpeed']=ig['gameData']['StartSpeed'];
this['uiController']=ig['game']['spawnEntity'](EntityGameUIController,0x0,0x0,{
'controller':this,'onShoot':function(){
this['onShootAmmo']();

}['bind'](this)
});
this['uiController']['updateAmmo'](this['playerAmmo']);
this['coinContainer']=ig['game']['spawnEntity'](EntityCoinsContainer,0x0,0x0,{
'controller':this,'zIndex':this['zIndex']+0x2,'coinCallback':function(){
this['onHitCoin']();

}['bind'](this),'target':this['player']
});
this['tutorialController']=ig['game']['spawnEntity'](EntityTutorialController,0x0,0x0,{
'controller':this
});
this['timer']=new ig['Timer']();
this['countDuration']();
ig['game']['tutorialMode']||!ig['game']['sessionData']['firstTutorial']?this['spawnTutorialLevel']():this['spawnObjects']();
ig['soundHandler']['enginePlayer']['play'](ig['soundHandler']['enginePlayer']['soundList']['background']);
ig['soundHandler']['enginePlayer']['volume'](0.5);

},'spawnObjects':function(){
random=this['tierCount']>=ig['gameData']['DistanceTier'][0x1]?Math['floor'](0x2*Math['random']())+0x7:this['tierCount']>=ig['gameData']['DistanceTier'][0x0]?Math['floor'](0x3*Math['random']())+0x4:Math['floor'](0x4*Math['random']());
console['log']('Random\x20spawner\x20=\x20'+random);
switch(random){
case 0x0:this['spawnObjectsType0']();
break;
case 0x1:this['spawnObjectsType1']();
break;
case 0x2:this['spawnObjectsType2']();
break;
case 0x3:this['spawnObjectsType3']();
break;
case 0x4:this['spawnObjectsType4']();
break;
case 0x5:this['spawnObjectsType5']();
break;
case 0x6:this['spawnObjectsType6']();
break;
case 0x7:this['spawnObjectsType7']();
break;
case 0x8:this['spawnObjectsType8']();

}ig['game']['sortEntitiesDeferred']();
this['stageCount']++;
0x2<=this['stageCount']&&(speedUp=ig['game']['spawnEntity'](EntitySpeedupItem,0x0,this['spawnPoint']+0x12c,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onSpeedup']();

}['bind'](this)
}),this['stageCount']=0x0);

},'update':function(){
this['parent']();
if(!this['isPaused']&&(this['playerScore']+=this['scoreMultiplier'],this['uiController']['updateScore'](this['playerScore']),this['speedUpOn']&&(this['speedUpTimer']-=ig['system']['tick'],0x0>=this['speedUpTimer']&&(this['speedUpOn']=!0x1)),this['rampOn']&&0x0<this['rampTimer']&&(this['rampTimer']-=ig['system']['tick'],0x0>=this['rampTimer']&&this['player']['deactivateRamp'](0x1)),ig['game']['tutorialMode']||!ig['game']['sessionData']['firstTutorial']))this['tutorialTime']-=ig['system']['tick'],0x0>=this['tutorialTime']&&(this['spawnObjects'](),ig['game']['tutorialMode']=!0x1,ig['game']['sessionData']['firstTutorial']=!0x0,ig['game']['saveAll'](),ig['game']['sessionData']['globalSpeed']=ig['gameData']['StartSpeed'],console['log']('Finish\x20tutorial'));

},'spawnObjectsType0':function(){
this['coinContainer']['spawnType5'](0x0);
this['coinContainer']['spawnType2'](-0x1f4);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,-0xc8,this['spawnPoint']-0x3e8,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x3,'rotation':0x2d
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0xc8,this['spawnPoint']-0x3e8,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x3,'rotation':-0x2d
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x0,this['spawnPoint']-0x578,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x2
});
this['coinContainer']['spawnType4'](-0x514);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x0,this['spawnPoint']-0x6d6,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x0
});
this['coinContainer']['spawnType3'](-0x834,!0x1);
enemy=ig['game']['spawnEntity'](EntityEnemyBoat,0x96,this['spawnPoint']-0x834,{
'zIndex':this['zIndex']+0x1,'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x5
});
enemy=ig['game']['spawnEntity'](EntityEnemyBoat,-0x96,this['spawnPoint']-0x834,{
'zIndex':this['zIndex']+0x1,'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x5
});
this['coinContainer']['spawnType6'](-0xadc);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x0,this['spawnPoint']-0xbb8,{
'zIndex':this['zIndex']+0x3,'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x6
});
this['coinContainer']['spawnType1'](-0xc80,0x0);
powerup=ig['game']['spawnEntity'](EntityPowerupItem,0x0,this['spawnPoint']-0xe42,{
'zIndex':this['zIndex']+0x2,'controller':this,'onCollide':function(_0x388f79){
this['onHitPowerup'](_0x388f79);

}['bind'](this),'onKilled':function(){
console['log']('Killed\x20callbacks');
this['spawnObjects']();

}['bind'](this)
});

},'spawnObjectsType1':function(){
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x0,this['spawnPoint'],{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x2
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x0,this['spawnPoint']-0x190,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x2
});
this['coinContainer']['spawnType4'](-0x12c);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x0,this['spawnPoint']-0x320,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x2
});
this['coinContainer']['spawnType4'](-0x2bc);
this['coinContainer']['spawnType1'](-0x3e8,0x0);
enemy=ig['game']['spawnEntity'](EntityEnemyBoat,0x0,this['spawnPoint']-0x640,{
'zIndex':this['zIndex']+0x1,'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x5
});
this['coinContainer']['spawnType6'](-0x79e);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x0,this['spawnPoint']-0x898,{
'zIndex':this['zIndex']+0x3,'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x6
});
this['coinContainer']['spawnType1'](-0x960,0x0);
enemy=ig['game']['spawnEntity'](EntityEnemyBoat,0xb4,this['spawnPoint']-0x898,{
'zIndex':this['zIndex']+0x1,'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x5
});
enemy=ig['game']['spawnEntity'](EntityEnemyBoat,-0xb4,this['spawnPoint']-0x960,{
'zIndex':this['zIndex']+0x1,'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x5
});
enemy=ig['game']['spawnEntity'](EntityEnemyBoat,0xb4,this['spawnPoint']-0xa28,{
'zIndex':this['zIndex']+0x1,'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x5
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x0,this['spawnPoint']-0xc1c,{
'zIndex':this['zIndex']+0x3,'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x6,'onKilled':function(){
this['spawnObjects']();

}['bind'](this)
});

},'spawnObjectsType2':function(){
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,-0xc8,this['spawnPoint'],{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x3,'rotation':0x2d
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0xc8,this['spawnPoint'],{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x3,'rotation':-0x2d
});
this['coinContainer']['spawnType6'](0x32);
powerup=ig['game']['spawnEntity'](EntityPowerupItem,0x0,this['spawnPoint']-0x190,{
'zIndex':this['zIndex']+0x2,'controller':this,'onCollide':function(_0x3a0e30){
this['onHitPowerup'](_0x3a0e30);

}['bind'](this)
});
ramp=ig['game']['spawnEntity'](EntityRampItem,-0x82,this['spawnPoint']-0x2bc,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitRamp']();

}['bind'](this)
});
ramp=ig['game']['spawnEntity'](EntityRampItem,0x82,this['spawnPoint']-0x2bc,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitRamp']();

}['bind'](this)
});
this['coinContainer']['spawnType4'](-0x320);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,-0x82,this['spawnPoint']-0x3e8,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x2
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x82,this['spawnPoint']-0x3e8,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x2
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x0,this['spawnPoint']-0x514,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
this['coinContainer']['spawnType7'](-0x5dc);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x0,this['spawnPoint']-0x6a4,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1,'onKilled':function(){
this['spawnObjects']();

}['bind'](this)
});

},'spawnObjectsType3':function(){
this['coinContainer']['spawnType6'](0x0);
this['coinContainer']['spawnType6'](-0xc8);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x0,this['spawnPoint']-0x258,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x0
});
this['coinContainer']['spawnType6'](-0x352);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x0,this['spawnPoint']-0x3e8,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
this['coinContainer']['spawnType1'](-0x514,0x0);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,-0x82,this['spawnPoint']-0x5dc,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x82,this['spawnPoint']-0x5dc,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,-0xc8,this['spawnPoint']-0x708,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x3,'rotation':0x2d
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0xc8,this['spawnPoint']-0x708,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x3,'rotation':-0x2d,'onKilled':function(){
this['spawnObjects']();

}['bind'](this)
});
this['coinContainer']['spawnType6'](-0x76c);

},'spawnObjectsType4':function(){
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x0,this['spawnPoint'],{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
this['coinContainer']['spawnType4'](0x0);
this['coinContainer']['spawnType7'](-0xfa);
this['coinContainer']['spawnType7'](-0x15e);
this['coinContainer']['spawnType4'](-0x1c2);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x0,this['spawnPoint']-0x258,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,-0x82,this['spawnPoint']-0x3e8,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x82,this['spawnPoint']-0x3e8,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
this['coinContainer']['spawnType2'](-0x4b0);
this['coinContainer']['spawnType2'](-0x578);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,-0x82,this['spawnPoint']-0x708,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
this['coinContainer']['spawnType1'](-0x6a4,0x0);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x82,this['spawnPoint']-0x76c,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
ramp=ig['game']['spawnEntity'](EntityRampItem,0x0,this['spawnPoint']-0x898,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitRamp']();

}['bind'](this),'onKilled':function(){
this['spawnObjects']();
console['log']('Spawn\x20object\x20after\x20killing\x20ramp');

}['bind'](this)
});

},'spawnObjectsType5':function(){
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,-0x4b,this['spawnPoint'],{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x0
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x0,this['spawnPoint'],{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x0
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x4b,this['spawnPoint'],{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x0
});
this['coinContainer']['spawnType4'](0x64);
ramp=ig['game']['spawnEntity'](EntityRampItem,0x0,this['spawnPoint']-0x1f4,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitRamp']();

}['bind'](this)
});
powerup=ig['game']['spawnEntity'](EntityPowerupItem,0x0,this['spawnPoint']-0x2a8,{
'zIndex':this['zIndex']+0x2,'controller':this,'onCollide':function(_0x39d747){
this['onHitPowerup'](_0x39d747);

}['bind'](this)
});
this['coinContainer']['spawnType4'](-0x3e8);
this['coinContainer']['spawnType1'](-0x5dc,0x0);
enemy=ig['game']['spawnEntity'](EntityEnemyBoat,0xc8,this['spawnPoint']-0x5dc,{
'zIndex':this['zIndex']+0x1,'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x5
});
this['coinContainer']['spawnType1'](-0x834,0x0);
enemy=ig['game']['spawnEntity'](EntityEnemyBoat,-0xc8,this['spawnPoint']-0x834,{
'zIndex':this['zIndex']+0x1,'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x5
});
this['coinContainer']['spawnType6'](-0xa28);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,-0x4b,this['spawnPoint']-0xaf0,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x0
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x0,this['spawnPoint']-0xaf0,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x0
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x4b,this['spawnPoint']-0xaf0,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x0,'onKilled':function(){
this['spawnObjects']();

}['bind'](this)
});
this['coinContainer']['spawnType4'](-0xa8c);

},'spawnObjectsType6':function(){
this['coinContainer']['spawnType7'](0x0);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x0,this['spawnPoint']-0xc8,{
'zIndex':this['zIndex']+0x3,'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x6
});
this['coinContainer']['spawnType3'](-0x2bc,!0x1);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x82,this['spawnPoint']-0x2bc,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,-0x82,this['spawnPoint']-0x320,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
this['coinContainer']['spawnType3'](-0x4b0,!0x0);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,-0x82,this['spawnPoint']-0x4b0,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
this['coinContainer']['spawnType3'](-0x5dc,!0x1);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x82,this['spawnPoint']-0x5dc,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
this['coinContainer']['spawnType7'](-0x7d0);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,-0x64,this['spawnPoint']-0x898,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x64,this['spawnPoint']-0x960,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1,'onKilled':function(){
this['spawnObjects']();

}['bind'](this)
});

},'spawnObjectsType7':function(){
this['coinContainer']['spawnType3'](0x0,!0x1);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x82,this['spawnPoint'],{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
this['coinContainer']['spawnType3'](-0xc8,!0x0);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,-0x82,this['spawnPoint']-0xc8,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
this['coinContainer']['spawnType3'](-0x190,!0x1);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x82,this['spawnPoint']-0x190,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
ramp=ig['game']['spawnEntity'](EntityRampItem,-0x82,this['spawnPoint']-0x2bc,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitRamp']();

}['bind'](this)
});
ramp=ig['game']['spawnEntity'](EntityRampItem,0x82,this['spawnPoint']-0x2bc,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitRamp']();

}['bind'](this)
});
this['coinContainer']['spawnType1'](-0x384,0x82);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,-0x82,this['spawnPoint']-0x384,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
this['coinContainer']['spawnType1'](-0x3e8,-0x82);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x64,this['spawnPoint']-0x514,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x3,'rotation':-0x2d
});
enemy=ig['game']['spawnEntity'](EntityEnemyBoat,-0xb4,this['spawnPoint']-0x3e8,{
'zIndex':this['zIndex']+0x1,'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x5
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,-0x82,this['spawnPoint']-0x6a4,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x3,'rotation':0x2d,'onKilled':function(){
this['spawnObjects']();

}['bind'](this)
});

},'spawnObjectsType8':function(){
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,-0x78,this['spawnPoint'],{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x0
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,-0x78,this['spawnPoint']-0xfa,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x0
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,-0x78,this['spawnPoint']-0x1f4,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x0
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,-0x78,this['spawnPoint']-0x2ee,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x0
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,-0x78,this['spawnPoint']-0x3e8,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x0
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,-0x78,this['spawnPoint']-0x4e2,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x0
});
this['coinContainer']['spawnType1'](0x0,0x0);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x78,this['spawnPoint'],{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x78,this['spawnPoint']-0x96,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x0,this['spawnPoint']-0x1c2,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x78,this['spawnPoint']-0x2bc,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x78,this['spawnPoint']-0x352,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x0,this['spawnPoint']-0x47e,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
this['coinContainer']['spawnType1'](-0x226,0x0);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x78,this['spawnPoint']-0x5dc,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x0
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x78,this['spawnPoint']-0x6d6,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x0
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x78,this['spawnPoint']-0x7d0,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x0
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x78,this['spawnPoint']-0x8ca,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x0
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x78,this['spawnPoint']-0x9c4,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x0
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x78,this['spawnPoint']-0xabe,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x0
});
this['coinContainer']['spawnType1'](-0x5dc,0x0);
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,-0x78,this['spawnPoint']-0x5dc,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,-0x78,this['spawnPoint']-0x672,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x0,this['spawnPoint']-0x79e,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,-0x78,this['spawnPoint']-0x898,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,-0x78,this['spawnPoint']-0x92e,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x0,this['spawnPoint']-0xa5a,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x1,'onKilled':function(){
this['spawnObjects']();

}['bind'](this)
});
this['coinContainer']['spawnType1'](-0x802,0x0);

},'spawnTutorialLevel':function(){
ig['game']['sessionData']['globalSpeed']=0.6*ig['gameData']['StartSpeed'];
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,-0x96,this['spawnPoint'],{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x2,'tutorialType':0x0
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x0,this['spawnPoint']-0x320,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x2,'tutorialType':0x1
});
this['coinContainer']['spawnTypeTutorial'](-0x5dc,0x0);
enemy=ig['game']['spawnEntity'](EntityEnemyBoat,0x0,this['spawnPoint']-0x3e8,{
'zIndex':this['zIndex']+0x1,'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x5,'tutorialType':0x3
});
obstacle=ig['game']['spawnEntity'](EntityObstacleItem,0x0,this['spawnPoint']-0x898,{
'zIndex':this['zIndex']+0x2,'controller':this,'onCollide':function(){
this['onHitObstacle']();

}['bind'](this),'index':0x6
});
powerup=ig['game']['spawnEntity'](EntityPowerupItem,0x0,this['spawnPoint']-0xe74,{
'zIndex':this['zIndex']+0x2,'controller':this,'onCollide':function(_0x4f3c3d){
this['onHitPowerup'](_0x4f3c3d);

}['bind'](this),'tutorialType':0x4
});
ramp=ig['game']['spawnEntity'](EntityRampItem,0x0,this['spawnPoint']-0x1194,{
'zIndex':this['zIndex'],'controller':this,'onCollide':function(){
this['onHitRamp']();

}['bind'](this),'tutorialType':0x5
});

},'countDuration':function(){
var _0x39aae6=Math['random']()*(this['maxSpawnDuration']-this['minSpawnDuration'])+this['minSpawnDuration'];
this['nextDuration']=this['timer']['delta']()+_0x39aae6;

},'onHitObstacle':function(){
if(!this['isPaused']&&!this['rampOn']){
this['player']['boatDestroyed']();
var _0x1f9890=this['playerCoin']-ig['game']['sessionData']['playerMoney'];
this['addPlayerMoney']();
var _0x1e80b0=this['checkHighScore']();
this['isPaused']=!0x0;
this['uiController']['enabledButtons'](!0x1);
ig['soundHandler']['enginePlayer']['stop']();
this['tween']({
'gameover':!0x0
},0x1,{
'onComplete':function(){
null==this['gameOverPanel']&&(this['gameOverPanel']=ig['game']['spawnEntity'](EntityGameoverController,0x0,0x0,{
'distance':this['playerScore'],'highScore':_0x1e80b0,'coin':_0x1f9890,'controller':'gameplay','onClosed':function(){
this['onRestartGame']();

}['bind'](this)
}),this['gameOverPanel']['setAnchoredPosition'](0x0,0x0,'center-middle'),this['uiController']['kill']());

}['bind'](this)
})['start']();

}
},'addPlayerMoney':function(){
ig['game']['sessionData']['playerMoney']=this['playerCoin'];
ig['game']['saveAll']();

},'checkHighScore':function(){
console['log']('Player\x20:\x20'+this['playerScore']+',\x20high\x20:\x20'+ig['game']['sessionData']['highScore']);
return this['playerScore']>ig['game']['sessionData']['highScore']?(ig['game']['sessionData']['highScore']=this['playerScore'],ig['game']['saveAll'](),!0x0):!0x1;

},'onHitPowerup':function(_0x3f8ee9){
switch(_0x3f8ee9){
case 0x0:this['playerAmmo']+=0x3;
this['uiController']['updateAmmo'](this['playerAmmo']);
break;
case 0x1:this['coinContainer']['activateMagnet']();
this['player']['showMagnet']();
break;
case 0x2:this['player']['activateShieldPower']();

}this['powerupvfx']=ig['game']['spawnEntity'](EntityVFXPowerUp,0x0,this['player']['anchoredPositionY'],{
'type':_0x3f8ee9,'zIndex':this['player']['zIndex']+0x2
});
ig['soundHandler']['sfxPlayer']['play']('powerup');

},'onSpeedup':function(){
this['speedUpOn']=!0x0;
this['speedUpTimer']=ig['gameData']['PowerUpSpeedDuration'];
this['originalSpeed']=ig['game']['sessionData']['globalSpeed'];
this['player']['onSpeedUp']();
ig['game']['sessionData']['globalSpeed']=0.15+this['originalSpeed'];
1.5<ig['game']['sessionData']['globalSpeed']&&(ig['game']['sessionData']['globalSpeed']=1.5);
ig['soundHandler']['sfxPlayer']['play']('speedup');
this['tierCount']++;

},'onHitRamp':function(){
this['rampOn']||(this['rampOn']=!0x0,this['rampTimer']=ig['gameData']['RampDuration'],this['player']['activateRamp'](this['rampTimer']/0x2),ig['soundHandler']['sfxPlayer']['play']('ramp'));

},'onHitCoin':function(){
this['playerCoin']++;
this['uiController']['updateCoin'](this['playerCoin']);

},'onShootAmmo':function(){
!this['isPaused']&&0x1<=this['playerAmmo']&&(!ig['game']['tutorialMode']&&ig['game']['sessionData']['firstTutorial']&&this['playerAmmo']--,this['player']['ammoCount']=0x0,this['player']['createAmmo'](0x0),this['uiController']['updateAmmo'](this['playerAmmo']),ig['soundHandler']['sfxPlayer']['play']('shoot'),this['tween']({
'test':!0x1
},0.3,{
'onComplete':function(){
ig['soundHandler']['sfxPlayer']['play']('shoot');

}['bind'](this)
})['start']());

},'onRestartGame':function(){
ig['game']['loadLevelDeferred'](ig['global']['LevelGameplay']);

},'onPauseGame':function(){
this['isPaused']=!0x0;
this['player']['onPauseGame']();
ig['soundHandler']['enginePlayer']['stop']();

},'onResumeGame':function(){
this['isPaused']=!0x1;
this['player']['onResumeGame']();
ig['soundHandler']['enginePlayer']['play'](ig['soundHandler']['enginePlayer']['soundList']['background']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.gameplay')['requires']('impact.image','game.entities.controllers.gameplay-controller')['defines'](function(){
LevelGameplay={
'entities':[{
'type':'EntityGameplayController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.scale','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.textwrapper','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.entities.database.gamedata','game.levels.opening','game.levels.title','game.levels.gameplay')['defines'](function(){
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
'name':'Commando-Boat','version':'1.0.0','frameworkVersion':'1.0.13','sessionData':{

},'io':null,'paused':![],'tweens':null,'buttonPressed':![],'tutorialMode':![],'init':function(){
this['tweens']=new ig['TweensHandler']();
this['setupMarketJsGameCenter']();
this['io']=new IoManager();
this['setupUrlParams']=new ig['UrlParameters']();
this['removeLoadingWheel']();
this['setupStorageManager']();
this['finalize']();
ig['input']['bind'](ig['KEY']['RIGHT_ARROW'],'right');
ig['input']['bind'](ig['KEY']['LEFT_ARROW'],'left');
ig['input']['bind'](ig['KEY']['A'],'left');
ig['input']['bind'](ig['KEY']['D'],'right');
ig['input']['bind'](ig['KEY']['MOUSE1'],'click');
ig['input']['bind'](ig['KEY']['SPACE'],'shoot');
var _0x2581b9=this['getMusicVolume']();
var _0x5c6f37=this['getSoundVolume']();
this['setMusicVolume'](_0x2581b9);
this['setSoundVolume'](_0x5c6f37);

},'initData':function(){
return this['sessionData']={
'sound':!![],'music':!![],'currentBoat':0x0,'globalSpeed':0x1,'highScore':0x0,'playerMoney':0x0,'ownedBoats':[0x0],'firstTutorial':![]
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x29e750=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x29e750,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x29e750);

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

}catch(_0x2571f4){
console['log'](_0x2571f4);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
if(ig['ua']['mobile']){
this['director']=new ig['Director'](this,[LevelOpening,LevelTitle,LevelGameplay]);

}else{
this['director']=new ig['Director'](this,[LevelOpening,LevelTitle,LevelGameplay]);

}if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x1ce059){
console['log'](_0x1ce059);
console['log']('Loading\x20original\x20levels\x20...');
this['director']['loadLevel'](this['director']['currentLevel']);

}
}else{
this['director']['loadLevel'](this['director']['currentLevel']);

}if(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['spawnEntity'](EntityPointerSelector,0x32,0x32);

}ig['soundHandler']['bgmPlayer']['stop']();
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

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

},'showOverlay':function(_0x5d0463){
for(i=0x0;
i<_0x5d0463['length'];
i++){
if($('#'+_0x5d0463[i]))$('#'+_0x5d0463[i])['show']();
if(document['getElementById'](_0x5d0463[i]))document['getElementById'](_0x5d0463[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x37a76e){
for(i=0x0;
i<_0x37a76e['length'];
i++){
if($('#'+_0x37a76e[i]))$('#'+_0x37a76e[i])['hide']();
if(document['getElementById'](_0x37a76e[i]))document['getElementById'](_0x37a76e[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'setSoundVolume':function(_0x483cc7){
if(_0x483cc7)ig['soundHandler']['unmuteSFX'](!![]);
else ig['soundHandler']['muteSFX'](!![]);
ig['game']['sessionData']['sound']=_0x483cc7;
ig['game']['saveAll']();

},'getSoundVolume':function(){
var _0xf5ff64=ig['game']['sessionData']['sound'];
if(_0xf5ff64==null)_0xf5ff64=!![];
return _0xf5ff64;

},'setMusicVolume':function(_0x58eed2){
if(_0x58eed2)ig['soundHandler']['unmuteBGM'](!![]);
else ig['soundHandler']['muteBGM'](!![]);
ig['game']['sessionData']['music']=_0x58eed2;
console['log']('Save\x20music\x20:\x20'+ig['game']['sessionData']['music']);
ig['game']['saveAll']();

},'getMusicVolume':function(){
var _0x4d0dcc=ig['game']['sessionData']['music'];
if(_0x4d0dcc==null)_0x4d0dcc=!![];
return _0x4d0dcc;

},'update':function(){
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
for(var _0x553f32=0x0;
_0x553f32<this['entities']['length'];
_0x553f32++){
if(this['entities'][_0x553f32]['ignorePause']){
this['entities'][_0x553f32]['update']();

}
}
},'checkWhilePaused':function(){
var _0x4a906d={

};
for(var _0x18303e=0x0;
_0x18303e<this['entities']['length'];
_0x18303e++){
var _0x3db386=this['entities'][_0x18303e];
if(_0x3db386['ignorePause']){
if(_0x3db386['type']==ig['Entity']['TYPE']['NONE']&&_0x3db386['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x3db386['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x80f879={

},_0x1a969c=Math['floor'](_0x3db386['pos']['x']/this['cellSize']),_0x18759f=Math['floor'](_0x3db386['pos']['y']/this['cellSize']),_0x16133c=Math['floor']((_0x3db386['pos']['x']+_0x3db386['size']['x'])/this['cellSize'])+0x1,_0x1c8c9f=Math['floor']((_0x3db386['pos']['y']+_0x3db386['size']['y'])/this['cellSize'])+0x1;
for(var _0x129af1=_0x1a969c;
_0x129af1<_0x16133c;
_0x129af1++){
for(var _0x427a2e=_0x18759f;
_0x427a2e<_0x1c8c9f;
_0x427a2e++){
if(!_0x4a906d[_0x129af1]){
_0x4a906d[_0x129af1]={

};
_0x4a906d[_0x129af1][_0x427a2e]=[_0x3db386];

}else if(!_0x4a906d[_0x129af1][_0x427a2e]){
_0x4a906d[_0x129af1][_0x427a2e]=[_0x3db386];

}else{
var _0xb12e46=_0x4a906d[_0x129af1][_0x427a2e];
for(var _0x384dd7=0x0;
_0x384dd7<_0xb12e46['length'];
_0x384dd7++){
if(_0x3db386['touches'](_0xb12e46[_0x384dd7])&&!_0x80f879[_0xb12e46[_0x384dd7]['id']]){
_0x80f879[_0xb12e46[_0x384dd7]['id']]=!![];
ig['Entity']['checkPair'](_0x3db386,_0xb12e46[_0x384dd7]);

}
}_0xb12e46['push'](_0x3db386);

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
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x32bdfe,_0x6fe650,_0x1c0e05){
var _0x2eff9f=_0x32bdfe['canvas'];
_0x32bdfe['clearRect'](0x0,0x0,_0x6fe650,_0x1c0e05);
_0x2eff9f['style']['display']='none';
_0x2eff9f['offsetHeight'];
_0x2eff9f['style']['display']='inherit';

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
},'debugCL':function(_0x482ed6){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x482ed6);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x482ed6);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x482ed6);

}this['debugLine']++;

}console['log'](_0x482ed6);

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
var _0x69ff0f=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x69ff0f,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x69ff0f,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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

