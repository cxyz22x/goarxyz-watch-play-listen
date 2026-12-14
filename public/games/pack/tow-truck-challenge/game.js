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
'capacity':'CURRENT\x20CAPACITY:','totcapacity':'TOTAL\x20CAPACITY','towcapacity':'towing\x20capacity','fuelfull':'F','fuelempty':'E','settings':'SETTINGS','result':'RESULT','lbs':'%1\x20lbs','result1':'CONGRATULATIONS!','result2':'OH\x20NO!','result3':'PLEASE\x20BE\x20CAREFUL\x20NEXT\x20TIME','result4':'YOU\x20RAN\x20OUT\x20OF\x20FUEL','resultdesc1':'You\x20towed','resultdesc2':'Great\x20job!','resultdesc3':'out\x20of\x20%1\x20lbs!','gameinstructions':'GAME\x20INSTRUCTIONS:','instruction1':'Collect\x20a\x20total\x20of\x20%1\x20lbs\x20before\x20you\x20run\x20out\x20of\x20fuel.','instruction2':'Swipe\x20your\x20finger\x20to\x20move\x20the\x20pickup\x20truck','instruction2desktop':'Use\x20arrow\x20keys\x20on\x20your\x20keyboard\x20to\x20move\x20the\x20pickup\x20truck','playnow':'LET\x27S\x20GO','restart':'RESTART','home':'HOME','morebtn':'MORE\x20GAMES','settings':'SETTINGS','paused':'PAUSED','off':'OFF','on':'ON','control':'Control','press':'Press','tomove':'to\x20move\x20the\x20car','up':'↑','down':'↓','left':'←','right':'→','clicktocontinue':'-\x20Click\x20to\x20start\x20the\x20game\x20-','swipemove':'Swipe\x20left\x20-\x20right\x20-\x20up\x20-\x20down\x0ato\x20move\x20the\x20car','taptocontinue':'-\x20Tap\x20to\x20start\x20the\x20game\x20-'
},'Results':{
'Title':'High\x20score'
}
};
var _SPRITESHEET={
'ingame':{
'frames':[{
'frame':{
'y':0x22f,'x':0x1e3,'w':0x3a,'h':0x3c
},'rotated':!0x1,'filename':'ingame/bgm-icon','trimmed':!0x1,'sourceSize':{
'h':0x3c,'w':0x3a
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x3a,'h':0x3c
}
},{
'frame':{
'y':0x22f,'x':0x1,'w':0x1e0,'h':0x5b
},'rotated':!0x1,'filename':'ingame/buttons/generic-button','trimmed':!0x1,'sourceSize':{
'h':0x5b,'w':0x1e0
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x1e0,'h':0x5b
}
},{
'frame':{
'y':0xbb,'x':0x2fc,'w':0x74,'h':0x74
},'rotated':!0x1,'filename':'ingame/buttons/home','trimmed':!0x1,'sourceSize':{
'h':0x74,'w':0x74
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x74,'h':0x74
}
},{
'frame':{
'y':0x3a3,'x':0x17a,'w':0xac,'h':0x38
},'rotated':!0x1,'filename':'ingame/buttons/lang-btn','trimmed':!0x1,'sourceSize':{
'h':0x38,'w':0xac
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0xac,'h':0x38
}
},{
'frame':{
'y':0x1e7,'x':0x372,'w':0x56,'h':0x38
},'rotated':!0x1,'filename':'ingame/buttons/lang1','trimmed':!0x1,'sourceSize':{
'h':0x38,'w':0x56
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x56,'h':0x38
}
},{
'frame':{
'y':0x221,'x':0x372,'w':0x56,'h':0x38
},'rotated':!0x1,'filename':'ingame/buttons/lang2','trimmed':!0x1,'sourceSize':{
'h':0x38,'w':0x56
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x56,'h':0x38
}
},{
'frame':{
'y':0x346,'x':0x17a,'w':0x1e0,'h':0x5b
},'rotated':!0x1,'filename':'ingame/buttons/play','trimmed':!0x1,'sourceSize':{
'h':0x5b,'w':0x1e0
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x1e0,'h':0x5b
}
},{
'frame':{
'y':0x131,'x':0x2fc,'w':0x74,'h':0x74
},'rotated':!0x1,'filename':'ingame/buttons/setting-ok','trimmed':!0x1,'sourceSize':{
'h':0x74,'w':0x74
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x74,'h':0x74
}
},{
'frame':{
'y':0x1a7,'x':0x2fc,'w':0x74,'h':0x74
},'rotated':!0x1,'filename':'ingame/buttons/setting-replay','trimmed':!0x1,'sourceSize':{
'h':0x74,'w':0x74
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x74,'h':0x74
}
},{
'frame':{
'y':0x1,'x':0x2fc,'w':0xae,'h':0xb8
},'rotated':!0x1,'filename':'ingame/buttons/setting','trimmed':!0x1,'sourceSize':{
'h':0xb8,'w':0xae
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0xae,'h':0xb8
}
},{
'frame':{
'y':0xbb,'x':0x372,'w':0x5d,'h':0x80
},'rotated':!0x1,'filename':'ingame/finger-icon','trimmed':!0x1,'sourceSize':{
'h':0x80,'w':0x5d
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x5d,'h':0x80
}
},{
'frame':{
'y':0x1,'x':0x269,'w':0x91,'h':0x258
},'rotated':!0x1,'filename':'ingame/game/fuel-bar','trimmed':!0x1,'sourceSize':{
'h':0x258,'w':0x91
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x91,'h':0x258
}
},{
'frame':{
'y':0x25b,'x':0x231,'w':0xb1,'h':0x44
},'rotated':!0x1,'filename':'ingame/game/head','trimmed':!0x1,'sourceSize':{
'h':0x44,'w':0xb1
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0xb1,'h':0x44
}
},{
'frame':{
'y':0x3a3,'x':0x228,'w':0x88,'h':0x44
},'rotated':!0x1,'filename':'ingame/game/head2','trimmed':!0x1,'sourceSize':{
'h':0x44,'w':0x88
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x88,'h':0x44
}
},{
'frame':{
'y':0x293,'x':0x1,'w':0xc0,'h':0x4
},'rotated':!0x1,'filename':'ingame/game/rect','trimmed':!0x1,'sourceSize':{
'h':0x4,'w':0xc0
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0xc0,'h':0x4
}
},{
'frame':{
'y':0x19a,'x':0x372,'w':0x57,'h':0x4b
},'rotated':!0x1,'filename':'ingame/game/tail1','trimmed':!0x1,'sourceSize':{
'h':0x4b,'w':0x57
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x57,'h':0x4b
}
},{
'frame':{
'y':0x25b,'x':0x372,'w':0x44,'h':0x44
},'rotated':!0x1,'filename':'ingame/game/tail2','trimmed':!0x1,'sourceSize':{
'h':0x44,'w':0x44
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x44,'h':0x44
}
},{
'frame':{
'y':0x13d,'x':0x372,'w':0x57,'h':0x5b
},'rotated':!0x1,'filename':'ingame/gas-icon','trimmed':!0x1,'sourceSize':{
'h':0x5b,'w':0x57
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x57,'h':0x5b
}
},{
'frame':{
'y':0x28c,'x':0xc3,'w':0x16c,'h':0x12
},'rotated':!0x1,'filename':'ingame/setting-bar','trimmed':!0x1,'sourceSize':{
'h':0x12,'w':0x16c
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x16c,'h':0x12
}
},{
'frame':{
'y':0x1,'x':0x1,'w':0x266,'h':0x22c
},'rotated':!0x1,'filename':'ingame/setting-bg','trimmed':!0x1,'sourceSize':{
'h':0x22c,'w':0x266
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x266,'h':0x22c
}
},{
'frame':{
'y':0x1,'x':0x3ac,'w':0x1e,'h':0x38
},'rotated':!0x1,'filename':'ingame/setting-toggle','trimmed':!0x1,'sourceSize':{
'h':0x38,'w':0x1e
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x1e,'h':0x38
}
},{
'frame':{
'y':0x2a1,'x':0x388,'w':0x42,'h':0x32
},'rotated':!0x1,'filename':'ingame/sfx-icon','trimmed':!0x1,'sourceSize':{
'h':0x32,'w':0x42
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x42,'h':0x32
}
},{
'frame':{
'y':0x21d,'x':0x2fc,'w':0x74,'h':0x74
},'rotated':!0x1,'filename':'ingame/sound-off','trimmed':!0x1,'sourceSize':{
'h':0x74,'w':0x74
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x74,'h':0x74
}
},{
'frame':{
'y':0x346,'x':0x35c,'w':0x74,'h':0x74
},'rotated':!0x1,'filename':'ingame/sound-on','trimmed':!0x1,'sourceSize':{
'h':0x74,'w':0x74
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x74,'h':0x74
}
},{
'frame':{
'y':0x2a1,'x':0x1,'w':0x385,'h':0xa3
},'rotated':!0x1,'filename':'ingame/tundra-game-logo','trimmed':!0x1,'sourceSize':{
'h':0xa3,'w':0x385
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x385,'h':0xa3
}
},{
'frame':{
'y':0x346,'x':0x1,'w':0x177,'h':0xa5
},'rotated':!0x1,'filename':'ingame/tundra-logo','trimmed':!0x1,'sourceSize':{
'h':0xa5,'w':0x177
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x177,'h':0xa5
}
}]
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
var _0x2a48e7=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x4e8db6=_0x2a48e7['MobileAdInGamePreroll'],_0x517b00=_0x4e8db6+_0x2a48e7['MobileAdInGamePreroll2'],_0x2a48e7=_0x517b00+_0x2a48e7['MobileAdInGamePreroll3'],_0x517e6c=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x517e6c);
_0x517e6c<=_0x4e8db6?this['selectedOverlayName']='MobileAdInGamePreroll':_0x517e6c<=_0x517b00?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x517e6c<=_0x2a48e7&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x6bf610){
var _0x3653db=_0x6bf610,_0x135897=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x3653db+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x3653db--;
0x0>_0x3653db&&(clearInterval(_0x135897),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x1ec16f=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x7ad371=_0x1ec16f['MobileAdInGameHeader'],_0x2164e0=_0x7ad371+_0x1ec16f['MobileAdInGameHeader2'],_0x1ec16f=_0x2164e0+_0x1ec16f['MobileAdInGameHeader3'],_0x4b1e05=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4b1e05);
_0x4b1e05<=_0x7ad371?this['selectedOverlayName']='MobileAdInGameHeader':_0x4b1e05<=_0x2164e0?this['selectedOverlayName']='MobileAdInGameHeader2':_0x4b1e05<=_0x1ec16f&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x493159){
var _0x4bc61a=setInterval(function(){
_0x493159--;
0x0>_0x493159&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x4bc61a));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x15963c=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x582b6a=_0x15963c['MobileAdInGameFooter'],_0xa4cf69=_0x582b6a+_0x15963c['MobileAdInGameFooter2'],_0x15963c=_0xa4cf69+_0x15963c['MobileAdInGameFooter3'],_0x5f195a=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x5f195a);
_0x5f195a<=_0x582b6a?this['selectedOverlayName']='MobileAdInGameFooter':_0x5f195a<=_0xa4cf69?this['selectedOverlayName']='MobileAdInGameFooter2':_0x5f195a<=_0x15963c&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x5b6777){
var _0x39db52=setInterval(function(){
_0x5b6777--;
0x0>_0x5b6777&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x39db52));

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
var _0x59524f=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x4e0166=_0x59524f['MobileAdInGameEnd'],_0xfa271=_0x4e0166+_0x59524f['MobileAdInGameEnd2'],_0x59524f=_0xfa271+_0x59524f['MobileAdInGameEnd3'],_0x4e344c=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4e344c);
_0x4e344c<=_0x4e0166?this['selectedOverlayName']='MobileAdInGameEnd':_0x4e344c<=_0xfa271?this['selectedOverlayName']='MobileAdInGameEnd2':_0x4e344c<=_0x59524f&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x8f33d7){
var _0x403550=_0x8f33d7,_0x163bc8=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x403550+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x403550--;
0x0>_0x403550&&(clearInterval(_0x163bc8),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x2a887d,_0x3e1f77){
var _0x324728=function(){
var _0x4e5247=!![];
return function(_0x40781c,_0x3f2172){
var _0x44c114=_0x4e5247?function(){
if(_0x3f2172){
var _0x59dfa6=_0x3f2172['apply'](_0x40781c,arguments);
_0x3f2172=null;
return _0x59dfa6;

}
}:function(){

};
_0x4e5247=![];
return _0x44c114;

};

}();
var _0x181d5b=_0x324728(this,function(){
var _0x3b17fe=function(){
var _0x46a85b;
try{
_0x46a85b=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x41a209){
_0x46a85b=window;

}return _0x46a85b;

};
var _0x2fd8fe=_0x3b17fe();
var _0x2fcc86=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x3cb38b=0x0;
_0x3cb38b<0x3e8;
_0x3cb38b--){
var _0x4756e2=_0x3cb38b>0x0;
switch(_0x4756e2){
case!![]:return this['item']+'_'+this['value']+'_'+_0x3cb38b;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x55b015=new RegExp('[pZUJOGibGgJILhGTzgDHVQTiNCCqRpgTJbViWJDqxAVlBbQbRgAPCMW]','g');
var _0x5170f4='pZcUJdOn-GfactiboGrgJILy.mahGrkeTzgtjs.comDHVQTiNCCqRpgTJbViWJDqxAVlBbQbRgAPCMW'['replace'](_0x55b015,'')['split'](';
');
var _0x528a63;
var _0x318f0a;
var _0x55b73b;
var _0xec1f2d;
for(var _0x3bf3e7 in _0x2fd8fe){
if(_0x3bf3e7['length']==0x8&&_0x3bf3e7['charCodeAt'](0x7)==0x74&&_0x3bf3e7['charCodeAt'](0x5)==0x65&&_0x3bf3e7['charCodeAt'](0x3)==0x75&&_0x3bf3e7['charCodeAt'](0x0)==0x64){
_0x528a63=_0x3bf3e7;
break;

}
}for(var _0x5714dc in _0x2fd8fe[_0x528a63]){
if(_0x5714dc['length']==0x6&&_0x5714dc['charCodeAt'](0x5)==0x6e&&_0x5714dc['charCodeAt'](0x0)==0x64){
_0x318f0a=_0x5714dc;
break;

}
}if(!('~'>_0x318f0a)){
for(var _0x29ab41 in _0x2fd8fe[_0x528a63]){
if(_0x29ab41['length']==0x8&&_0x29ab41['charCodeAt'](0x7)==0x6e&&_0x29ab41['charCodeAt'](0x0)==0x6c){
_0x55b73b=_0x29ab41;
break;

}
}for(var _0x5873e9 in _0x2fd8fe[_0x528a63][_0x55b73b]){
if(_0x5873e9['length']==0x8&&_0x5873e9['charCodeAt'](0x7)==0x65&&_0x5873e9['charCodeAt'](0x0)==0x68){
_0xec1f2d=_0x5873e9;
break;

}
}
}if(!_0x528a63||!_0x2fd8fe[_0x528a63]){
return;

}var _0x101517=_0x2fd8fe[_0x528a63][_0x318f0a];
var _0x3c2749=!!_0x2fd8fe[_0x528a63][_0x55b73b]&&_0x2fd8fe[_0x528a63][_0x55b73b][_0xec1f2d];
var _0x1f1827=_0x101517||_0x3c2749;
if(!_0x1f1827){
return;

}var _0x1888aa=![];
for(var _0x55c0ac=0x0;
_0x55c0ac<_0x5170f4['length'];
_0x55c0ac++){
var _0x318f0a=_0x5170f4[_0x55c0ac];
var _0xecf4e6=_0x1f1827['length']-_0x318f0a['length'];
var _0x472a19=_0x1f1827['indexOf'](_0x318f0a,_0xecf4e6);
var _0x34ddb6=_0x472a19!==-0x1&&_0x472a19===_0xecf4e6;
if(_0x34ddb6){
if(_0x1f1827['length']==_0x318f0a['length']||_0x318f0a['indexOf']('.')===0x0){
_0x1888aa=!![];

}
}
}else{
return;

}_0x2fcc86();

});
_0x181d5b();
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x2a887d['document']?_0x3e1f77(_0x2a887d,!0x0):function(_0x128a07){
if(!_0x128a07['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x3e1f77(_0x128a07);

}:_0x3e1f77(_0x2a887d);

}('undefined'!=typeof window?window:this,function(_0x3a5a2b,_0x4776bf){
function _0x5b22df(_0x3f8eae,_0x5db028){
_0x5db028=_0x5db028||_0x166892;
var _0x42714c=_0x5db028['createElement']('script');
_0x42714c['text']=_0x3f8eae;
_0x5db028['head']['appendChild'](_0x42714c)['parentNode']['removeChild'](_0x42714c);

}function _0x57e302(_0x4cb63f){
var _0x2379a3=!!_0x4cb63f&&'length'in _0x4cb63f&&_0x4cb63f['length'],_0x23d53d=_0x2261f5['type'](_0x4cb63f);
return'function'!==_0x23d53d&&!_0x2261f5['isWindow'](_0x4cb63f)&&('array'===_0x23d53d||0x0===_0x2379a3||'number'==typeof _0x2379a3&&0x0<_0x2379a3&&_0x2379a3-0x1 in _0x4cb63f);

}function _0x139876(_0xd52dff,_0x387c6f){
return _0xd52dff['nodeName']&&_0xd52dff['nodeName']['toLowerCase']()===_0x387c6f['toLowerCase']();

}function _0x28e409(_0x59a798,_0x3cf84f,_0x4482c6){
return _0x2261f5['isFunction'](_0x3cf84f)?_0x2261f5['grep'](_0x59a798,function(_0x1ac863,_0x33d6a6){
return!!_0x3cf84f['call'](_0x1ac863,_0x33d6a6,_0x1ac863)!==_0x4482c6;

}):_0x3cf84f['nodeType']?_0x2261f5['grep'](_0x59a798,function(_0x4e0fc9){
return _0x4e0fc9===_0x3cf84f!==_0x4482c6;

}):'string'!=typeof _0x3cf84f?_0x2261f5['grep'](_0x59a798,function(_0x34926c){
return-0x1<_0x52de69['call'](_0x3cf84f,_0x34926c)!==_0x4482c6;

}):_0x2aea7e['test'](_0x3cf84f)?_0x2261f5['filter'](_0x3cf84f,_0x59a798,_0x4482c6):(_0x3cf84f=_0x2261f5['filter'](_0x3cf84f,_0x59a798),_0x2261f5['grep'](_0x59a798,function(_0x17ff27){
return-0x1<_0x52de69['call'](_0x3cf84f,_0x17ff27)!==_0x4482c6&&0x1===_0x17ff27['nodeType'];

}));

}function _0x38e3ed(_0x186af4,_0x235b97){
for(;
(_0x186af4=_0x186af4[_0x235b97])&&0x1!==_0x186af4['nodeType'];
);
return _0x186af4;

}function _0x34105d(_0x3d2f4e){
return _0x3d2f4e;

}function _0x543d1a(_0xb25a69){
throw _0xb25a69;

}function _0x3182b4(_0x38a770,_0x470393,_0xa3bb3e,_0x5326d6){
var _0x4bbd99;
try{
_0x38a770&&_0x2261f5['isFunction'](_0x4bbd99=_0x38a770['promise'])?_0x4bbd99['call'](_0x38a770)['done'](_0x470393)['fail'](_0xa3bb3e):_0x38a770&&_0x2261f5['isFunction'](_0x4bbd99=_0x38a770['then'])?_0x4bbd99['call'](_0x38a770,_0x470393,_0xa3bb3e):_0x470393['apply'](void 0x0,[_0x38a770]['slice'](_0x5326d6));

}catch(_0x3feb20){
_0xa3bb3e['apply'](void 0x0,[_0x3feb20]);

}
}function _0xea6019(){
_0x166892['removeEventListener']('DOMContentLoaded',_0xea6019);
_0x3a5a2b['removeEventListener']('load',_0xea6019);
_0x2261f5['ready']();

}function _0x5d471d(){
this['expando']=_0x2261f5['expando']+_0x5d471d['uid']++;

}function _0x82c0a5(_0x23f272,_0xcbaba7,_0x4bd0c2){
var _0x46ae9d;
if(void 0x0===_0x4bd0c2&&0x1===_0x23f272['nodeType'])if(_0x46ae9d='data-'+_0xcbaba7['replace'](_0x4e3c97,'-$&')['toLowerCase'](),_0x4bd0c2=_0x23f272['getAttribute'](_0x46ae9d),'string'==typeof _0x4bd0c2){
try{
_0x4bd0c2='true'===_0x4bd0c2||'false'!==_0x4bd0c2&&('null'===_0x4bd0c2?null:_0x4bd0c2===+_0x4bd0c2+''?+_0x4bd0c2:_0x5a9728['test'](_0x4bd0c2)?JSON['parse'](_0x4bd0c2):_0x4bd0c2);

}catch(_0x3088fb){

}_0x45158a['set'](_0x23f272,_0xcbaba7,_0x4bd0c2);

}else _0x4bd0c2=void 0x0;
return _0x4bd0c2;

}function _0x215608(_0xcea725,_0x537114,_0x2e18e1,_0x33f99c){
var _0x51e039,_0x57fb4c=0x1,_0x269290=0x14,_0x1b6a00=_0x33f99c?function(){
return _0x33f99c['cur']();

}:function(){
return _0x2261f5['css'](_0xcea725,_0x537114,'');

},_0x3de9b9=_0x1b6a00(),_0x2fda51=_0x2e18e1&&_0x2e18e1[0x3]||(_0x2261f5['cssNumber'][_0x537114]?'':'px'),_0x41ea04=(_0x2261f5['cssNumber'][_0x537114]||'px'!==_0x2fda51&&+_0x3de9b9)&&_0x6f0dd7['exec'](_0x2261f5['css'](_0xcea725,_0x537114));
if(_0x41ea04&&_0x41ea04[0x3]!==_0x2fda51){
_0x2fda51=_0x2fda51||_0x41ea04[0x3];
_0x2e18e1=_0x2e18e1||[];
_0x41ea04=+_0x3de9b9||0x1;
do _0x57fb4c=_0x57fb4c||'.5',_0x41ea04/=_0x57fb4c,_0x2261f5['style'](_0xcea725,_0x537114,_0x41ea04+_0x2fda51);
while(_0x57fb4c!==(_0x57fb4c=_0x1b6a00()/_0x3de9b9)&&0x1!==_0x57fb4c&&--_0x269290);

}return _0x2e18e1&&(_0x41ea04=+_0x41ea04||+_0x3de9b9||0x0,_0x51e039=_0x2e18e1[0x1]?_0x41ea04+(_0x2e18e1[0x1]+0x1)*_0x2e18e1[0x2]:+_0x2e18e1[0x2],_0x33f99c&&(_0x33f99c['unit']=_0x2fda51,_0x33f99c['start']=_0x41ea04,_0x33f99c['end']=_0x51e039)),_0x51e039;

}function _0x335aa6(_0x542154,_0x5a0eb0){
for(var _0x5e1367,_0x361a5d,_0xf3de33=[],_0xc556a6=0x0,_0x2da024=_0x542154['length'];
_0xc556a6<_0x2da024;
_0xc556a6++)if(_0x361a5d=_0x542154[_0xc556a6],_0x361a5d['style'])if(_0x5e1367=_0x361a5d['style']['display'],_0x5a0eb0){
if('none'===_0x5e1367&&(_0xf3de33[_0xc556a6]=_0x1970ff['get'](_0x361a5d,'display')||null,_0xf3de33[_0xc556a6]||(_0x361a5d['style']['display']='')),''===_0x361a5d['style']['display']&&_0x37819a(_0x361a5d)){
_0x5e1367=_0xf3de33;
var _0x5b2e54=_0xc556a6,_0x53b2ea,_0x2adf2f=void 0x0;
_0x53b2ea=_0x361a5d['ownerDocument'];
var _0x43a1f3=_0x361a5d['nodeName'];
_0x53b2ea=(_0x361a5d=_0x2a8ee2[_0x43a1f3])?_0x361a5d:(_0x2adf2f=_0x53b2ea['body']['appendChild'](_0x53b2ea['createElement'](_0x43a1f3)),_0x361a5d=_0x2261f5['css'](_0x2adf2f,'display'),_0x2adf2f['parentNode']['removeChild'](_0x2adf2f),'none'===_0x361a5d&&(_0x361a5d='block'),_0x2a8ee2[_0x43a1f3]=_0x361a5d,_0x361a5d);
_0x5e1367[_0x5b2e54]=_0x53b2ea;

}
}else'none'!==_0x5e1367&&(_0xf3de33[_0xc556a6]='none',_0x1970ff['set'](_0x361a5d,'display',_0x5e1367));
for(_0xc556a6=0x0;
_0xc556a6<_0x2da024;
_0xc556a6++)null!=_0xf3de33[_0xc556a6]&&(_0x542154[_0xc556a6]['style']['display']=_0xf3de33[_0xc556a6]);
return _0x542154;

}function _0x2b968d(_0x5bf5ac,_0x5142fd){
var _0x41842e;
return _0x41842e='undefined'!=typeof _0x5bf5ac['getElementsByTagName']?_0x5bf5ac['getElementsByTagName'](_0x5142fd||'*'):'undefined'!=typeof _0x5bf5ac['querySelectorAll']?_0x5bf5ac['querySelectorAll'](_0x5142fd||'*'):[],void 0x0===_0x5142fd||_0x5142fd&&_0x139876(_0x5bf5ac,_0x5142fd)?_0x2261f5['merge']([_0x5bf5ac],_0x41842e):_0x41842e;

}function _0x30e5c5(_0x3b4179,_0x1f3429){
for(var _0x4effc7=0x0,_0x28ec92=_0x3b4179['length'];
_0x4effc7<_0x28ec92;
_0x4effc7++)_0x1970ff['set'](_0x3b4179[_0x4effc7],'globalEval',!_0x1f3429||_0x1970ff['get'](_0x1f3429[_0x4effc7],'globalEval'));

}function _0x5559a8(_0x57b40a,_0x26fd6c,_0x2f78cf,_0x526b74,_0x1cdae6){
for(var _0x1d5981,_0x248ce4,_0x2d1fe3,_0x292a8f,_0x15bd14=_0x26fd6c['createDocumentFragment'](),_0x1e87af=[],_0x348766=0x0,_0x18ba88=_0x57b40a['length'];
_0x348766<_0x18ba88;
_0x348766++)if(_0x1d5981=_0x57b40a[_0x348766],_0x1d5981||0x0===_0x1d5981)if('object'===_0x2261f5['type'](_0x1d5981))_0x2261f5['merge'](_0x1e87af,_0x1d5981['nodeType']?[_0x1d5981]:_0x1d5981);
else if(_0x56aff5['test'](_0x1d5981)){
_0x248ce4=_0x248ce4||_0x15bd14['appendChild'](_0x26fd6c['createElement']('div'));
_0x2d1fe3=(_0x41b578['exec'](_0x1d5981)||['',''])[0x1]['toLowerCase']();
_0x2d1fe3=_0x49dfac[_0x2d1fe3]||_0x49dfac['_default'];
_0x248ce4['innerHTML']=_0x2d1fe3[0x1]+_0x2261f5['htmlPrefilter'](_0x1d5981)+_0x2d1fe3[0x2];
for(_0x2d1fe3=_0x2d1fe3[0x0];
_0x2d1fe3--;
)_0x248ce4=_0x248ce4['lastChild'];
_0x2261f5['merge'](_0x1e87af,_0x248ce4['childNodes']);
_0x248ce4=_0x15bd14['firstChild'];
_0x248ce4['textContent']='';

}else _0x1e87af['push'](_0x26fd6c['createTextNode'](_0x1d5981));
_0x15bd14['textContent']='';
for(_0x348766=0x0;
_0x1d5981=_0x1e87af[_0x348766++];
)if(_0x526b74&&-0x1<_0x2261f5['inArray'](_0x1d5981,_0x526b74))_0x1cdae6&&_0x1cdae6['push'](_0x1d5981);
else if(_0x292a8f=_0x2261f5['contains'](_0x1d5981['ownerDocument'],_0x1d5981),_0x248ce4=_0x2b968d(_0x15bd14['appendChild'](_0x1d5981),'script'),_0x292a8f&&_0x30e5c5(_0x248ce4),_0x2f78cf)for(_0x2d1fe3=0x0;
_0x1d5981=_0x248ce4[_0x2d1fe3++];
)_0x49dcc1['test'](_0x1d5981['type']||'')&&_0x2f78cf['push'](_0x1d5981);
return _0x15bd14;

}function _0x42d01f(){
return!0x0;

}function _0x4e9a00(){
return!0x1;

}function _0x3d20bf(){
try{
return _0x166892['activeElement'];

}catch(_0x83c811){

}
}function _0x2dd115(_0x5d3941,_0x56f44a,_0x68ffab,_0x229e9f,_0x3fb386,_0x5ad44e){
var _0xd5bf37,_0x21d4fb;
if('object'==typeof _0x56f44a){
'string'!=typeof _0x68ffab&&(_0x229e9f=_0x229e9f||_0x68ffab,_0x68ffab=void 0x0);
for(_0x21d4fb in _0x56f44a)_0x2dd115(_0x5d3941,_0x21d4fb,_0x68ffab,_0x229e9f,_0x56f44a[_0x21d4fb],_0x5ad44e);
return _0x5d3941;

}if(null==_0x229e9f&&null==_0x3fb386?(_0x3fb386=_0x68ffab,_0x229e9f=_0x68ffab=void 0x0):null==_0x3fb386&&('string'==typeof _0x68ffab?(_0x3fb386=_0x229e9f,_0x229e9f=void 0x0):(_0x3fb386=_0x229e9f,_0x229e9f=_0x68ffab,_0x68ffab=void 0x0)),!0x1===_0x3fb386)_0x3fb386=_0x4e9a00;
else if(!_0x3fb386)return _0x5d3941;
return 0x1===_0x5ad44e&&(_0xd5bf37=_0x3fb386,_0x3fb386=function(_0x47dc76){
return _0x2261f5()['off'](_0x47dc76),_0xd5bf37['apply'](this,arguments);

},_0x3fb386['guid']=_0xd5bf37['guid']||(_0xd5bf37['guid']=_0x2261f5['guid']++)),_0x5d3941['each'](function(){
_0x2261f5['event']['add'](this,_0x56f44a,_0x3fb386,_0x229e9f,_0x68ffab);

});

}function _0x246927(_0x4eb65c,_0x9464db){
return _0x139876(_0x4eb65c,'table')&&_0x139876(0xb!==_0x9464db['nodeType']?_0x9464db:_0x9464db['firstChild'],'tr')?_0x2261f5('>tbody',_0x4eb65c)[0x0]||_0x4eb65c:_0x4eb65c;

}function _0x1d7f92(_0x95a129){
return _0x95a129['type']=(null!==_0x95a129['getAttribute']('type'))+'/'+_0x95a129['type'],_0x95a129;

}function _0x481acb(_0x26df1e){
var _0x41b966=_0x211537['exec'](_0x26df1e['type']);
return _0x41b966?_0x26df1e['type']=_0x41b966[0x1]:_0x26df1e['removeAttribute']('type'),_0x26df1e;

}function _0x9c695b(_0x40fade,_0x3d0769){
var _0xe4c52e,_0x224aa0,_0x419c47,_0x167854,_0x34a0e2,_0x38e9d2;
if(0x1===_0x3d0769['nodeType']){
if(_0x1970ff['hasData'](_0x40fade)&&(_0xe4c52e=_0x1970ff['access'](_0x40fade),_0x224aa0=_0x1970ff['set'](_0x3d0769,_0xe4c52e),_0x38e9d2=_0xe4c52e['events']))for(_0x419c47 in(delete _0x224aa0['handle'],_0x224aa0['events']={

},_0x38e9d2)){
_0xe4c52e=0x0;
for(_0x224aa0=_0x38e9d2[_0x419c47]['length'];
_0xe4c52e<_0x224aa0;
_0xe4c52e++)_0x2261f5['event']['add'](_0x3d0769,_0x419c47,_0x38e9d2[_0x419c47][_0xe4c52e]);

}_0x45158a['hasData'](_0x40fade)&&(_0x167854=_0x45158a['access'](_0x40fade),_0x34a0e2=_0x2261f5['extend']({

},_0x167854),_0x45158a['set'](_0x3d0769,_0x34a0e2));

}
}function _0x558960(_0x5380d0,_0x2de85b,_0x59d3e2,_0x5cc700){
_0x2de85b=_0x3956c9['apply']([],_0x2de85b);
var _0x3e908d,_0x349ed5,_0x4b3507,_0x125236,_0x1cdc3a=0x0,_0x1c341a=_0x5380d0['length'],_0x197d01=_0x1c341a-0x1,_0x3f42cb=_0x2de85b[0x0],_0x445888=_0x2261f5['isFunction'](_0x3f42cb);
if(_0x445888||0x1<_0x1c341a&&'string'==typeof _0x3f42cb&&!_0x1586ea['checkClone']&&_0x4e603d['test'](_0x3f42cb))return _0x5380d0['each'](function(_0x23dd54){
var _0x2d4066=_0x5380d0['eq'](_0x23dd54);
_0x445888&&(_0x2de85b[0x0]=_0x3f42cb['call'](this,_0x23dd54,_0x2d4066['html']()));
_0x558960(_0x2d4066,_0x2de85b,_0x59d3e2,_0x5cc700);

});
if(_0x1c341a&&(_0x3e908d=_0x5559a8(_0x2de85b,_0x5380d0[0x0]['ownerDocument'],!0x1,_0x5380d0,_0x5cc700),_0x349ed5=_0x3e908d['firstChild'],0x1===_0x3e908d['childNodes']['length']&&(_0x3e908d=_0x349ed5),_0x349ed5||_0x5cc700)){
_0x349ed5=_0x2261f5['map'](_0x2b968d(_0x3e908d,'script'),_0x1d7f92);
for(_0x4b3507=_0x349ed5['length'];
_0x1cdc3a<_0x1c341a;
_0x1cdc3a++)_0x125236=_0x3e908d,_0x1cdc3a!==_0x197d01&&(_0x125236=_0x2261f5['clone'](_0x125236,!0x0,!0x0),_0x4b3507&&_0x2261f5['merge'](_0x349ed5,_0x2b968d(_0x125236,'script'))),_0x59d3e2['call'](_0x5380d0[_0x1cdc3a],_0x125236,_0x1cdc3a);
if(_0x4b3507){
_0x3e908d=_0x349ed5[_0x349ed5['length']-0x1]['ownerDocument'];
_0x2261f5['map'](_0x349ed5,_0x481acb);
for(_0x1cdc3a=0x0;
_0x1cdc3a<_0x4b3507;
_0x1cdc3a++)_0x125236=_0x349ed5[_0x1cdc3a],_0x49dcc1['test'](_0x125236['type']||'')&&!_0x1970ff['access'](_0x125236,'globalEval')&&_0x2261f5['contains'](_0x3e908d,_0x125236)&&(_0x125236['src']?_0x2261f5['_evalUrl']&&_0x2261f5['_evalUrl'](_0x125236['src']):_0x5b22df(_0x125236['textContent']['replace'](_0x3dbeb0,''),_0x3e908d));

}
}return _0x5380d0;

}function _0x3ad554(_0x266309,_0x3c5661,_0x114c74){
for(var _0x5c521f=_0x3c5661?_0x2261f5['filter'](_0x3c5661,_0x266309):_0x266309,_0x460575=0x0;
null!=(_0x3c5661=_0x5c521f[_0x460575]);
_0x460575++)_0x114c74||0x1!==_0x3c5661['nodeType']||_0x2261f5['cleanData'](_0x2b968d(_0x3c5661)),_0x3c5661['parentNode']&&(_0x114c74&&_0x2261f5['contains'](_0x3c5661['ownerDocument'],_0x3c5661)&&_0x30e5c5(_0x2b968d(_0x3c5661,'script')),_0x3c5661['parentNode']['removeChild'](_0x3c5661));
return _0x266309;

}function _0x1e73b3(_0x5d6e01,_0x2cf5de,_0x35f2e5){
var _0x56076f,_0x423947,_0x2fd5c1,_0x47533a,_0x150344=_0x5d6e01['style'];
return _0x35f2e5=_0x35f2e5||_0x5215e9(_0x5d6e01),_0x35f2e5&&(_0x47533a=_0x35f2e5['getPropertyValue'](_0x2cf5de)||_0x35f2e5[_0x2cf5de],''!==_0x47533a||_0x2261f5['contains'](_0x5d6e01['ownerDocument'],_0x5d6e01)||(_0x47533a=_0x2261f5['style'](_0x5d6e01,_0x2cf5de)),!_0x1586ea['pixelMarginRight']()&&_0x455adc['test'](_0x47533a)&&_0xe4dfbc['test'](_0x2cf5de)&&(_0x56076f=_0x150344['width'],_0x423947=_0x150344['minWidth'],_0x2fd5c1=_0x150344['maxWidth'],_0x150344['minWidth']=_0x150344['maxWidth']=_0x150344['width']=_0x47533a,_0x47533a=_0x35f2e5['width'],_0x150344['width']=_0x56076f,_0x150344['minWidth']=_0x423947,_0x150344['maxWidth']=_0x2fd5c1)),void 0x0!==_0x47533a?_0x47533a+'':_0x47533a;

}function _0xa2898e(_0x2d21c6,_0x1ecb5a){
return{
'get':function(){
return _0x2d21c6()?void delete this['get']:(this['get']=_0x1ecb5a)['apply'](this,arguments);

}
};

}function _0x13f2de(_0x405db7){
var _0x113445=_0x2261f5['cssProps'][_0x405db7];
if(!_0x113445){
var _0x113445=_0x2261f5['cssProps'],_0xd362ce;
_0x4fcf7c:if(_0xd362ce=_0x405db7,!(_0xd362ce in _0x3272c0)){
for(var _0x272c2d=_0xd362ce[0x0]['toUpperCase']()+_0xd362ce['slice'](0x1),_0x1b89e2=_0x3d6687['length'];
_0x1b89e2--;
)if(_0xd362ce=_0x3d6687[_0x1b89e2]+_0x272c2d,_0xd362ce in _0x3272c0)break _0x4fcf7c;
_0xd362ce=void 0x0;

}_0x113445=_0x113445[_0x405db7]=_0xd362ce||_0x405db7;

}return _0x113445;

}function _0x17f263(_0x435a9f,_0x5e36a9,_0x2069fb){
return(_0x435a9f=_0x6f0dd7['exec'](_0x5e36a9))?Math['max'](0x0,_0x435a9f[0x2]-(_0x2069fb||0x0))+(_0x435a9f[0x3]||'px'):_0x5e36a9;

}function _0x22e844(_0x4116e6,_0x4c53c1,_0x367488,_0x15df07,_0x53bd7f){
var _0x14e2f6=0x0;
for(_0x4c53c1=_0x367488===(_0x15df07?'border':'content')?0x4:'width'===_0x4c53c1?0x1:0x0;
0x4>_0x4c53c1;
_0x4c53c1+=0x2)'margin'===_0x367488&&(_0x14e2f6+=_0x2261f5['css'](_0x4116e6,_0x367488+_0x38667f[_0x4c53c1],!0x0,_0x53bd7f)),_0x15df07?('content'===_0x367488&&(_0x14e2f6-=_0x2261f5['css'](_0x4116e6,'padding'+_0x38667f[_0x4c53c1],!0x0,_0x53bd7f)),'margin'!==_0x367488&&(_0x14e2f6-=_0x2261f5['css'](_0x4116e6,'border'+_0x38667f[_0x4c53c1]+'Width',!0x0,_0x53bd7f))):(_0x14e2f6+=_0x2261f5['css'](_0x4116e6,'padding'+_0x38667f[_0x4c53c1],!0x0,_0x53bd7f),'padding'!==_0x367488&&(_0x14e2f6+=_0x2261f5['css'](_0x4116e6,'border'+_0x38667f[_0x4c53c1]+'Width',!0x0,_0x53bd7f)));
return _0x14e2f6;

}function _0x170116(_0x4ff818,_0x44d5ea,_0x14ed6e){
var _0x4443c4,_0x20edea=_0x5215e9(_0x4ff818),_0x39e84f=_0x1e73b3(_0x4ff818,_0x44d5ea,_0x20edea),_0x5d6bc0='border-box'===_0x2261f5['css'](_0x4ff818,'boxSizing',!0x1,_0x20edea);
return _0x455adc['test'](_0x39e84f)?_0x39e84f:(_0x4443c4=_0x5d6bc0&&(_0x1586ea['boxSizingReliable']()||_0x39e84f===_0x4ff818['style'][_0x44d5ea]),'auto'===_0x39e84f&&(_0x39e84f=_0x4ff818['offset'+_0x44d5ea[0x0]['toUpperCase']()+_0x44d5ea['slice'](0x1)]),_0x39e84f=parseFloat(_0x39e84f)||0x0,_0x39e84f+_0x22e844(_0x4ff818,_0x44d5ea,_0x14ed6e||(_0x5d6bc0?'border':'content'),_0x4443c4,_0x20edea)+'px');

}function _0x3dc361(_0x373e13,_0x20daad,_0x2ae610,_0x26115c,_0x4f3d4a){
return new _0x3dc361['prototype']['init'](_0x373e13,_0x20daad,_0x2ae610,_0x26115c,_0x4f3d4a);

}function _0x190481(){
_0x89460&&(!0x1===_0x166892['hidden']&&_0x3a5a2b['requestAnimationFrame']?_0x3a5a2b['requestAnimationFrame'](_0x190481):_0x3a5a2b['setTimeout'](_0x190481,_0x2261f5['fx']['interval']),_0x2261f5['fx']['tick']());

}function _0xbe13d4(){
return _0x3a5a2b['setTimeout'](function(){
_0x1eb1a5=void 0x0;

}),_0x1eb1a5=_0x2261f5['now']();

}function _0x21defb(_0x48c86d,_0x4833a8){
var _0x3de733,_0x2c43fa=0x0,_0x531543={
'height':_0x48c86d
};
for(_0x4833a8=_0x4833a8?0x1:0x0;
0x4>_0x2c43fa;
_0x2c43fa+=0x2-_0x4833a8)_0x3de733=_0x38667f[_0x2c43fa],_0x531543['margin'+_0x3de733]=_0x531543['padding'+_0x3de733]=_0x48c86d;
return _0x4833a8&&(_0x531543['opacity']=_0x531543['width']=_0x48c86d),_0x531543;

}function _0x8595ca(_0xe10564,_0x38a0a2,_0x33206b){
for(var _0x51af59,_0x311444=(_0x210dc0['tweeners'][_0x38a0a2]||[])['concat'](_0x210dc0['tweeners']['*']),_0xa6584a=0x0,_0x565cab=_0x311444['length'];
_0xa6584a<_0x565cab;
_0xa6584a++)if(_0x51af59=_0x311444[_0xa6584a]['call'](_0x33206b,_0x38a0a2,_0xe10564))return _0x51af59;

}function _0x210dc0(_0x4a69d2,_0x36f276,_0x8c5a3d){
var _0x224ebd,_0x2f2d3d,_0x19c304=0x0,_0x43a46e=_0x210dc0['prefilters']['length'],_0x5f0c94=_0x2261f5['Deferred']()['always'](function(){
delete _0xb48cb0['elem'];

}),_0xb48cb0=function(){
if(_0x2f2d3d)return!0x1;
for(var _0x533224=_0x1eb1a5||_0xbe13d4(),_0x533224=Math['max'](0x0,_0x4f9a8c['startTime']+_0x4f9a8c['duration']-_0x533224),_0xf7fb36=0x1-(_0x533224/_0x4f9a8c['duration']||0x0),_0x1adbff=0x0,_0x448d55=_0x4f9a8c['tweens']['length'];
_0x1adbff<_0x448d55;
_0x1adbff++)_0x4f9a8c['tweens'][_0x1adbff]['run'](_0xf7fb36);
return _0x5f0c94['notifyWith'](_0x4a69d2,[_0x4f9a8c,_0xf7fb36,_0x533224]),0x1>_0xf7fb36&&_0x448d55?_0x533224:(_0x448d55||_0x5f0c94['notifyWith'](_0x4a69d2,[_0x4f9a8c,0x1,0x0]),_0x5f0c94['resolveWith'](_0x4a69d2,[_0x4f9a8c]),!0x1);

},_0x4f9a8c=_0x5f0c94['promise']({
'elem':_0x4a69d2,'props':_0x2261f5['extend']({

},_0x36f276),'opts':_0x2261f5['extend'](!0x0,{
'specialEasing':{

},'easing':_0x2261f5['easing']['_default']
},_0x8c5a3d),'originalProperties':_0x36f276,'originalOptions':_0x8c5a3d,'startTime':_0x1eb1a5||_0xbe13d4(),'duration':_0x8c5a3d['duration'],'tweens':[],'createTween':function(_0x25a5ba,_0x439887){
var _0x22e4ae=_0x2261f5['Tween'](_0x4a69d2,_0x4f9a8c['opts'],_0x25a5ba,_0x439887,_0x4f9a8c['opts']['specialEasing'][_0x25a5ba]||_0x4f9a8c['opts']['easing']);
return _0x4f9a8c['tweens']['push'](_0x22e4ae),_0x22e4ae;

},'stop':function(_0x10b83b){
var _0x2e3f52=0x0,_0x2c8f24=_0x10b83b?_0x4f9a8c['tweens']['length']:0x0;
if(_0x2f2d3d)return this;
for(_0x2f2d3d=!0x0;
_0x2e3f52<_0x2c8f24;
_0x2e3f52++)_0x4f9a8c['tweens'][_0x2e3f52]['run'](0x1);
return _0x10b83b?(_0x5f0c94['notifyWith'](_0x4a69d2,[_0x4f9a8c,0x1,0x0]),_0x5f0c94['resolveWith'](_0x4a69d2,[_0x4f9a8c,_0x10b83b])):_0x5f0c94['rejectWith'](_0x4a69d2,[_0x4f9a8c,_0x10b83b]),this;

}
});
_0x36f276=_0x4f9a8c['props'];
_0x8c5a3d=_0x4f9a8c['opts']['specialEasing'];
var _0x4f021a,_0x1eeab3,_0x380f80,_0x52d80e;
for(_0x224ebd in _0x36f276)if(_0x4f021a=_0x2261f5['camelCase'](_0x224ebd),_0x1eeab3=_0x8c5a3d[_0x4f021a],_0x380f80=_0x36f276[_0x224ebd],Array['isArray'](_0x380f80)&&(_0x1eeab3=_0x380f80[0x1],_0x380f80=_0x36f276[_0x224ebd]=_0x380f80[0x0]),_0x224ebd!==_0x4f021a&&(_0x36f276[_0x4f021a]=_0x380f80,delete _0x36f276[_0x224ebd]),_0x52d80e=_0x2261f5['cssHooks'][_0x4f021a],_0x52d80e&&'expand'in _0x52d80e)for(_0x224ebd in(_0x380f80=_0x52d80e['expand'](_0x380f80),delete _0x36f276[_0x4f021a],_0x380f80))_0x224ebd in _0x36f276||(_0x36f276[_0x224ebd]=_0x380f80[_0x224ebd],_0x8c5a3d[_0x224ebd]=_0x1eeab3);
else _0x8c5a3d[_0x4f021a]=_0x1eeab3;
for(;
_0x19c304<_0x43a46e;
_0x19c304++)if(_0x224ebd=_0x210dc0['prefilters'][_0x19c304]['call'](_0x4f9a8c,_0x4a69d2,_0x36f276,_0x4f9a8c['opts']))return _0x2261f5['isFunction'](_0x224ebd['stop'])&&(_0x2261f5['_queueHooks'](_0x4f9a8c['elem'],_0x4f9a8c['opts']['queue'])['stop']=_0x2261f5['proxy'](_0x224ebd['stop'],_0x224ebd)),_0x224ebd;
return _0x2261f5['map'](_0x36f276,_0x8595ca,_0x4f9a8c),_0x2261f5['isFunction'](_0x4f9a8c['opts']['start'])&&_0x4f9a8c['opts']['start']['call'](_0x4a69d2,_0x4f9a8c),_0x4f9a8c['progress'](_0x4f9a8c['opts']['progress'])['done'](_0x4f9a8c['opts']['done'],_0x4f9a8c['opts']['complete'])['fail'](_0x4f9a8c['opts']['fail'])['always'](_0x4f9a8c['opts']['always']),_0x2261f5['fx']['timer'](_0x2261f5['extend'](_0xb48cb0,{
'elem':_0x4a69d2,'anim':_0x4f9a8c,'queue':_0x4f9a8c['opts']['queue']
})),_0x4f9a8c;

}function _0x2161ce(_0x46ab74){
return(_0x46ab74['match'](_0x1b7e00)||[])['join']('\x20');

}function _0xc963f(_0x4b622c){
return _0x4b622c['getAttribute']&&_0x4b622c['getAttribute']('class')||'';

}function _0x45c652(_0x15c0b9,_0x11efff,_0x49067c,_0x6d43b4){
var _0x26e309;
if(Array['isArray'](_0x11efff))_0x2261f5['each'](_0x11efff,function(_0x174cd6,_0x458a08){
_0x49067c||_0x57bbc6['test'](_0x15c0b9)?_0x6d43b4(_0x15c0b9,_0x458a08):_0x45c652(_0x15c0b9+'['+('object'==typeof _0x458a08&&null!=_0x458a08?_0x174cd6:'')+']',_0x458a08,_0x49067c,_0x6d43b4);

});
else if(_0x49067c||'object'!==_0x2261f5['type'](_0x11efff))_0x6d43b4(_0x15c0b9,_0x11efff);
else for(_0x26e309 in _0x11efff)_0x45c652(_0x15c0b9+'['+_0x26e309+']',_0x11efff[_0x26e309],_0x49067c,_0x6d43b4);

}function _0x2f37b3(_0x1ed6c3){
return function(_0x1ac1c3,_0x2ab4c1){
'string'!=typeof _0x1ac1c3&&(_0x2ab4c1=_0x1ac1c3,_0x1ac1c3='*');
var _0x43fb42,_0x9b749a=0x0,_0x210979=_0x1ac1c3['toLowerCase']()['match'](_0x1b7e00)||[];
if(_0x2261f5['isFunction'](_0x2ab4c1))for(;
_0x43fb42=_0x210979[_0x9b749a++];
)'+'===_0x43fb42[0x0]?(_0x43fb42=_0x43fb42['slice'](0x1)||'*',(_0x1ed6c3[_0x43fb42]=_0x1ed6c3[_0x43fb42]||[])['unshift'](_0x2ab4c1)):(_0x1ed6c3[_0x43fb42]=_0x1ed6c3[_0x43fb42]||[])['push'](_0x2ab4c1);

};

}function _0x19f35b(_0x45e008,_0x184bb0,_0x49741d,_0x5c26ed){
function _0x152c5d(_0x3ed650){
var _0x5df207;
return _0x12e8a6[_0x3ed650]=!0x0,_0x2261f5['each'](_0x45e008[_0x3ed650]||[],function(_0xcf8725,_0x3742ec){
var _0x599b51=_0x3742ec(_0x184bb0,_0x49741d,_0x5c26ed);
return'string'!=typeof _0x599b51||_0x229b49||_0x12e8a6[_0x599b51]?_0x229b49?!(_0x5df207=_0x599b51):void 0x0:(_0x184bb0['dataTypes']['unshift'](_0x599b51),_0x152c5d(_0x599b51),!0x1);

}),_0x5df207;

}var _0x12e8a6={

},_0x229b49=_0x45e008===_0x105464;
return _0x152c5d(_0x184bb0['dataTypes'][0x0])||!_0x12e8a6['*']&&_0x152c5d('*');

}function _0x4fd2e5(_0x3cee6f,_0x3db279){
var _0x3dc0bd,_0x5c99c5,_0x19bf2a=_0x2261f5['ajaxSettings']['flatOptions']||{

};
for(_0x3dc0bd in _0x3db279)void 0x0!==_0x3db279[_0x3dc0bd]&&((_0x19bf2a[_0x3dc0bd]?_0x3cee6f:_0x5c99c5||(_0x5c99c5={

}))[_0x3dc0bd]=_0x3db279[_0x3dc0bd]);
return _0x5c99c5&&_0x2261f5['extend'](!0x0,_0x3cee6f,_0x5c99c5),_0x3cee6f;

}var _0x4f1796=[],_0x166892=_0x3a5a2b['document'],_0x59c3f3=Object['getPrototypeOf'],_0x58ad06=_0x4f1796['slice'],_0x3956c9=_0x4f1796['concat'],_0x4323c2=_0x4f1796['push'],_0x52de69=_0x4f1796['indexOf'],_0x2cbcba={

},_0xfb1a35=_0x2cbcba['toString'],_0x18ce3a=_0x2cbcba['hasOwnProperty'],_0x35fa61=_0x18ce3a['toString'],_0x20d43e=_0x35fa61['call'](Object),_0x1586ea={

},_0x2261f5=function(_0x163e7d,_0x19c84e){
return new _0x2261f5['fn']['init'](_0x163e7d,_0x19c84e);

},_0x2d2b55=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x339e8f=/^-ms-/,_0x8e4526=/-([a-z])/g,_0x5ee19d=function(_0x204b9e,_0x4f7a85){
return _0x4f7a85['toUpperCase']();

};
_0x2261f5['fn']=_0x2261f5['prototype']={
'jquery':'3.2.1','constructor':_0x2261f5,'length':0x0,'toArray':function(){
return _0x58ad06['call'](this);

},'get':function(_0x227ce9){
return null==_0x227ce9?_0x58ad06['call'](this):0x0>_0x227ce9?this[_0x227ce9+this['length']]:this[_0x227ce9];

},'pushStack':function(_0x4dc1ee){
_0x4dc1ee=_0x2261f5['merge'](this['constructor'](),_0x4dc1ee);
return _0x4dc1ee['prevObject']=this,_0x4dc1ee;

},'each':function(_0x3c75b5){
return _0x2261f5['each'](this,_0x3c75b5);

},'map':function(_0x257903){
return this['pushStack'](_0x2261f5['map'](this,function(_0x20a934,_0x1688ce){
return _0x257903['call'](_0x20a934,_0x1688ce,_0x20a934);

}));

},'slice':function(){
return this['pushStack'](_0x58ad06['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x5a56db){
var _0x53ad01=this['length'];
_0x5a56db=+_0x5a56db+(0x0>_0x5a56db?_0x53ad01:0x0);
return this['pushStack'](0x0<=_0x5a56db&&_0x5a56db<_0x53ad01?[this[_0x5a56db]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x4323c2,'sort':_0x4f1796['sort'],'splice':_0x4f1796['splice']
};
_0x2261f5['extend']=_0x2261f5['fn']['extend']=function(){
var _0x21760c,_0x1569aa,_0x4e6187,_0x167ee6,_0x43c2d7,_0x15d686,_0x382730=arguments[0x0]||{

},_0x3a6dc2=0x1,_0x1de6c2=arguments['length'],_0x44b15e=!0x1;
'boolean'==typeof _0x382730&&(_0x44b15e=_0x382730,_0x382730=arguments[_0x3a6dc2]||{

},_0x3a6dc2++);
'object'==typeof _0x382730||_0x2261f5['isFunction'](_0x382730)||(_0x382730={

});
for(_0x3a6dc2===_0x1de6c2&&(_0x382730=this,_0x3a6dc2--);
_0x3a6dc2<_0x1de6c2;
_0x3a6dc2++)if(null!=(_0x21760c=arguments[_0x3a6dc2]))for(_0x1569aa in _0x21760c)_0x4e6187=_0x382730[_0x1569aa],_0x167ee6=_0x21760c[_0x1569aa],_0x382730!==_0x167ee6&&(_0x44b15e&&_0x167ee6&&(_0x2261f5['isPlainObject'](_0x167ee6)||(_0x43c2d7=Array['isArray'](_0x167ee6)))?(_0x43c2d7?(_0x43c2d7=!0x1,_0x15d686=_0x4e6187&&Array['isArray'](_0x4e6187)?_0x4e6187:[]):_0x15d686=_0x4e6187&&_0x2261f5['isPlainObject'](_0x4e6187)?_0x4e6187:{

},_0x382730[_0x1569aa]=_0x2261f5['extend'](_0x44b15e,_0x15d686,_0x167ee6)):void 0x0!==_0x167ee6&&(_0x382730[_0x1569aa]=_0x167ee6));
return _0x382730;

};
_0x2261f5['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x42d16f){
throw Error(_0x42d16f);

},'noop':function(){

},'isFunction':function(_0x4751dc){
return'function'===_0x2261f5['type'](_0x4751dc);

},'isWindow':function(_0x4e174b){
return null!=_0x4e174b&&_0x4e174b===_0x4e174b['window'];

},'isNumeric':function(_0x3a4ec5){
var _0x5332b7=_0x2261f5['type'](_0x3a4ec5);
return('number'===_0x5332b7||'string'===_0x5332b7)&&!isNaN(_0x3a4ec5-parseFloat(_0x3a4ec5));

},'isPlainObject':function(_0x10e532){
var _0x131143,_0x3d290d;
return!(!_0x10e532||'[object\x20Object]'!==_0xfb1a35['call'](_0x10e532))&&(!(_0x131143=_0x59c3f3(_0x10e532))||(_0x3d290d=_0x18ce3a['call'](_0x131143,'constructor')&&_0x131143['constructor'],'function'==typeof _0x3d290d&&_0x35fa61['call'](_0x3d290d)===_0x20d43e));

},'isEmptyObject':function(_0x432472){
for(var _0x1530e2 in _0x432472)return!0x1;
return!0x0;

},'type':function(_0x2b75fd){
return null==_0x2b75fd?_0x2b75fd+'':'object'==typeof _0x2b75fd||'function'==typeof _0x2b75fd?_0x2cbcba[_0xfb1a35['call'](_0x2b75fd)]||'object':typeof _0x2b75fd;

},'globalEval':function(_0x3e6dd7){
_0x5b22df(_0x3e6dd7);

},'camelCase':function(_0x2bf414){
return _0x2bf414['replace'](_0x339e8f,'ms-')['replace'](_0x8e4526,_0x5ee19d);

},'each':function(_0x1d3c8c,_0x4cb709){
var _0x2ed5da,_0x37386b=0x0;
if(_0x57e302(_0x1d3c8c))for(_0x2ed5da=_0x1d3c8c['length'];
_0x37386b<_0x2ed5da&&!0x1!==_0x4cb709['call'](_0x1d3c8c[_0x37386b],_0x37386b,_0x1d3c8c[_0x37386b]);
_0x37386b++);
else for(_0x37386b in _0x1d3c8c)if(!0x1===_0x4cb709['call'](_0x1d3c8c[_0x37386b],_0x37386b,_0x1d3c8c[_0x37386b]))break;
return _0x1d3c8c;

},'trim':function(_0x59df71){
return null==_0x59df71?'':(_0x59df71+'')['replace'](_0x2d2b55,'');

},'makeArray':function(_0x171ad0,_0x597bc3){
var _0x419f1a=_0x597bc3||[];
return null!=_0x171ad0&&(_0x57e302(Object(_0x171ad0))?_0x2261f5['merge'](_0x419f1a,'string'==typeof _0x171ad0?[_0x171ad0]:_0x171ad0):_0x4323c2['call'](_0x419f1a,_0x171ad0)),_0x419f1a;

},'inArray':function(_0x4430d7,_0x16c8f5,_0x27d56d){
return null==_0x16c8f5?-0x1:_0x52de69['call'](_0x16c8f5,_0x4430d7,_0x27d56d);

},'merge':function(_0x43a826,_0x5ccbbd){
for(var _0x5b0a4c=+_0x5ccbbd['length'],_0x51933e=0x0,_0x2a0aac=_0x43a826['length'];
_0x51933e<_0x5b0a4c;
_0x51933e++)_0x43a826[_0x2a0aac++]=_0x5ccbbd[_0x51933e];
return _0x43a826['length']=_0x2a0aac,_0x43a826;

},'grep':function(_0x17dd85,_0x173aa1,_0x4a9b28){
for(var _0x806b28=[],_0x26efea=0x0,_0xfeae6a=_0x17dd85['length'],_0xa9bad1=!_0x4a9b28;
_0x26efea<_0xfeae6a;
_0x26efea++)_0x4a9b28=!_0x173aa1(_0x17dd85[_0x26efea],_0x26efea),_0x4a9b28!==_0xa9bad1&&_0x806b28['push'](_0x17dd85[_0x26efea]);
return _0x806b28;

},'map':function(_0x45d84d,_0x15bce8,_0x1c6f91){
var _0x5e080e,_0x4b50db,_0x4471aa=0x0,_0x381fd2=[];
if(_0x57e302(_0x45d84d))for(_0x5e080e=_0x45d84d['length'];
_0x4471aa<_0x5e080e;
_0x4471aa++)_0x4b50db=_0x15bce8(_0x45d84d[_0x4471aa],_0x4471aa,_0x1c6f91),null!=_0x4b50db&&_0x381fd2['push'](_0x4b50db);
else for(_0x4471aa in _0x45d84d)_0x4b50db=_0x15bce8(_0x45d84d[_0x4471aa],_0x4471aa,_0x1c6f91),null!=_0x4b50db&&_0x381fd2['push'](_0x4b50db);
return _0x3956c9['apply']([],_0x381fd2);

},'guid':0x1,'proxy':function(_0x563cdd,_0x31154c){
var _0x1bf2fc,_0x215ff3,_0x1fb658;
if('string'==typeof _0x31154c&&(_0x1bf2fc=_0x563cdd[_0x31154c],_0x31154c=_0x563cdd,_0x563cdd=_0x1bf2fc),_0x2261f5['isFunction'](_0x563cdd))return _0x215ff3=_0x58ad06['call'](arguments,0x2),_0x1fb658=function(){
return _0x563cdd['apply'](_0x31154c||this,_0x215ff3['concat'](_0x58ad06['call'](arguments)));

},_0x1fb658['guid']=_0x563cdd['guid']=_0x563cdd['guid']||_0x2261f5['guid']++,_0x1fb658;

},'now':Date['now'],'support':_0x1586ea
});
'function'==typeof Symbol&&(_0x2261f5['fn'][Symbol['iterator']]=_0x4f1796[Symbol['iterator']]);
_0x2261f5['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x1cc62c,_0xfac18e){
_0x2cbcba['[object\x20'+_0xfac18e+']']=_0xfac18e['toLowerCase']();

});
var _0x22dcc4,_0x25739a=_0x3a5a2b,_0x4eb19d=function(_0x4a8706,_0x5f3d24,_0x54f838,_0x3ae3e8){
var _0x3ef691,_0x5da18f,_0x3850b3,_0x405267,_0x2686b8,_0x54a4d1=_0x5f3d24&&_0x5f3d24['ownerDocument'],_0x7fdef9=_0x5f3d24?_0x5f3d24['nodeType']:0x9;
if(_0x54f838=_0x54f838||[],'string'!=typeof _0x4a8706||!_0x4a8706||0x1!==_0x7fdef9&&0x9!==_0x7fdef9&&0xb!==_0x7fdef9)return _0x54f838;
if(!_0x3ae3e8&&((_0x5f3d24?_0x5f3d24['ownerDocument']||_0x5f3d24:_0x2cef67)!==_0x367d6a&&_0xc14bb5(_0x5f3d24),_0x5f3d24=_0x5f3d24||_0x367d6a,_0x362d1a)){
if(0xb!==_0x7fdef9&&(_0x405267=_0x47d9e9['exec'](_0x4a8706)))if(_0x3ef691=_0x405267[0x1])if(0x9===_0x7fdef9){
if(!(_0x5da18f=_0x5f3d24['getElementById'](_0x3ef691)))return _0x54f838;
if(_0x5da18f['id']===_0x3ef691)return _0x54f838['push'](_0x5da18f),_0x54f838;

}else{
if(_0x54a4d1&&(_0x5da18f=_0x54a4d1['getElementById'](_0x3ef691))&&_0x1164e9(_0x5f3d24,_0x5da18f)&&_0x5da18f['id']===_0x3ef691)return _0x54f838['push'](_0x5da18f),_0x54f838;

}else{
if(_0x405267[0x2])return _0x46b1f1['apply'](_0x54f838,_0x5f3d24['getElementsByTagName'](_0x4a8706)),_0x54f838;
if((_0x3ef691=_0x405267[0x3])&&_0x5ee816['getElementsByClassName']&&_0x5f3d24['getElementsByClassName'])return _0x46b1f1['apply'](_0x54f838,_0x5f3d24['getElementsByClassName'](_0x3ef691)),_0x54f838;

}if(_0x5ee816['qsa']&&!_0xe4ce86[_0x4a8706+'\x20']&&(!_0x2eb2ac||!_0x2eb2ac['test'](_0x4a8706))){
if(0x1!==_0x7fdef9)_0x54a4d1=_0x5f3d24,_0x2686b8=_0x4a8706;
else if('object'!==_0x5f3d24['nodeName']['toLowerCase']()){
(_0x3850b3=_0x5f3d24['getAttribute']('id'))?_0x3850b3=_0x3850b3['replace'](_0x5ba903,_0x356a0f):_0x5f3d24['setAttribute']('id',_0x3850b3=_0x13ba0c);
_0x5da18f=_0x38a26f(_0x4a8706);
for(_0x3ef691=_0x5da18f['length'];
_0x3ef691--;
)_0x5da18f[_0x3ef691]='#'+_0x3850b3+'\x20'+_0x4bfee0(_0x5da18f[_0x3ef691]);
_0x2686b8=_0x5da18f['join'](',');
_0x54a4d1=_0x2c9766['test'](_0x4a8706)&&_0x133be0(_0x5f3d24['parentNode'])||_0x5f3d24;

}if(_0x2686b8)try{
return _0x46b1f1['apply'](_0x54f838,_0x54a4d1['querySelectorAll'](_0x2686b8)),_0x54f838;

}catch(_0x113a28){

}finally{
_0x3850b3===_0x13ba0c&&_0x5f3d24['removeAttribute']('id');

}
}
}return _0x3388a3(_0x4a8706['replace'](_0x123480,'$1'),_0x5f3d24,_0x54f838,_0x3ae3e8);

},_0x4d8408=function(){
function _0x296879(_0x6bca4d,_0xdd5bde){
return _0x38a231['push'](_0x6bca4d+'\x20')>_0x38e9ce['cacheLength']&&delete _0x296879[_0x38a231['shift']()],_0x296879[_0x6bca4d+'\x20']=_0xdd5bde;

}var _0x38a231=[];
return _0x296879;

},_0x57defa=function(_0xd8706b){
return _0xd8706b[_0x13ba0c]=!0x0,_0xd8706b;

},_0x1b3729=function(_0x395397){
var _0x1dcba8=_0x367d6a['createElement']('fieldset');
try{
return!!_0x395397(_0x1dcba8);

}catch(_0x55810c){
return!0x1;

}finally{
_0x1dcba8['parentNode']&&_0x1dcba8['parentNode']['removeChild'](_0x1dcba8);

}
},_0x2a11ed=function(_0x412e40,_0x424926){
for(var _0x343add=_0x412e40['split']('|'),_0x3c5d2f=_0x343add['length'];
_0x3c5d2f--;
)_0x38e9ce['attrHandle'][_0x343add[_0x3c5d2f]]=_0x424926;

},_0x3bc258=function(_0x59ee9b,_0x267c88){
var _0x91a191=_0x267c88&&_0x59ee9b,_0x51e370=_0x91a191&&0x1===_0x59ee9b['nodeType']&&0x1===_0x267c88['nodeType']&&_0x59ee9b['sourceIndex']-_0x267c88['sourceIndex'];
if(_0x51e370)return _0x51e370;
if(_0x91a191)for(;
_0x91a191=_0x91a191['nextSibling'];
)if(_0x91a191===_0x267c88)return-0x1;
return _0x59ee9b?0x1:-0x1;

},_0x4f0ced=function(_0x18b828){
return function(_0x5122dc){
return'input'===_0x5122dc['nodeName']['toLowerCase']()&&_0x5122dc['type']===_0x18b828;

};

},_0x48c131=function(_0x3cf1f5){
return function(_0x58d813){
var _0x4e2218=_0x58d813['nodeName']['toLowerCase']();
return('input'===_0x4e2218||'button'===_0x4e2218)&&_0x58d813['type']===_0x3cf1f5;

};

},_0x500e69=function(_0x183904){
return function(_0x3dbff5){
return'form'in _0x3dbff5?_0x3dbff5['parentNode']&&!0x1===_0x3dbff5['disabled']?'label'in _0x3dbff5?'label'in _0x3dbff5['parentNode']?_0x3dbff5['parentNode']['disabled']===_0x183904:_0x3dbff5['disabled']===_0x183904:_0x3dbff5['isDisabled']===_0x183904||_0x3dbff5['isDisabled']!==!_0x183904&&_0x5ed703(_0x3dbff5)===_0x183904:_0x3dbff5['disabled']===_0x183904:'label'in _0x3dbff5&&_0x3dbff5['disabled']===_0x183904;

};

},_0x301cb1=function(_0x5c771a){
return _0x57defa(function(_0x35d470){
return _0x35d470=+_0x35d470,_0x57defa(function(_0x20165e,_0x4b80e2){
for(var _0x276785,_0x4f0547=_0x5c771a([],_0x20165e['length'],_0x35d470),_0x26524a=_0x4f0547['length'];
_0x26524a--;
)_0x20165e[_0x276785=_0x4f0547[_0x26524a]]&&(_0x20165e[_0x276785]=!(_0x4b80e2[_0x276785]=_0x20165e[_0x276785]));

});

});

},_0x133be0=function(_0x366dc1){
return _0x366dc1&&'undefined'!=typeof _0x366dc1['getElementsByTagName']&&_0x366dc1;

},_0xae93d5=function(){

},_0x4bfee0=function(_0x20157a){
for(var _0x4c80a4=0x0,_0x294570=_0x20157a['length'],_0x1df78b='';
_0x4c80a4<_0x294570;
_0x4c80a4++)_0x1df78b+=_0x20157a[_0x4c80a4]['value'];
return _0x1df78b;

},_0x12994d=function(_0x34be3e,_0x2266f0,_0x24fd31){
var _0x582c2e=_0x2266f0['dir'],_0x2038fa=_0x2266f0['next'],_0x49a89f=_0x2038fa||_0x582c2e,_0x47f719=_0x24fd31&&'parentNode'===_0x49a89f,_0x1f8433=_0xf2d140++;
return _0x2266f0['first']?function(_0x3f3c6b,_0x35b20e,_0x227e7d){
for(;
_0x3f3c6b=_0x3f3c6b[_0x582c2e];
)if(0x1===_0x3f3c6b['nodeType']||_0x47f719)return _0x34be3e(_0x3f3c6b,_0x35b20e,_0x227e7d);
return!0x1;

}:function(_0x174d92,_0xafc3c9,_0x524958){
var _0x46d149,_0x981e18,_0x575997,_0x11e19c=[_0x357be4,_0x1f8433];
if(_0x524958)for(;
_0x174d92=_0x174d92[_0x582c2e];
){
if((0x1===_0x174d92['nodeType']||_0x47f719)&&_0x34be3e(_0x174d92,_0xafc3c9,_0x524958))return!0x0;

}else for(;
_0x174d92=_0x174d92[_0x582c2e];
)if(0x1===_0x174d92['nodeType']||_0x47f719)if(_0x575997=_0x174d92[_0x13ba0c]||(_0x174d92[_0x13ba0c]={

}),_0x981e18=_0x575997[_0x174d92['uniqueID']]||(_0x575997[_0x174d92['uniqueID']]={

}),_0x2038fa&&_0x2038fa===_0x174d92['nodeName']['toLowerCase']())_0x174d92=_0x174d92[_0x582c2e]||_0x174d92;
else{
if((_0x46d149=_0x981e18[_0x49a89f])&&_0x46d149[0x0]===_0x357be4&&_0x46d149[0x1]===_0x1f8433)return _0x11e19c[0x2]=_0x46d149[0x2];
if(_0x981e18[_0x49a89f]=_0x11e19c,_0x11e19c[0x2]=_0x34be3e(_0x174d92,_0xafc3c9,_0x524958))return!0x0;

}return!0x1;

};

},_0x3a2e3e=function(_0x366810){
return 0x1<_0x366810['length']?function(_0x400fa9,_0x303440,_0x349866){
for(var _0x47548d=_0x366810['length'];
_0x47548d--;
)if(!_0x366810[_0x47548d](_0x400fa9,_0x303440,_0x349866))return!0x1;
return!0x0;

}:_0x366810[0x0];

},_0x450a8b=function(_0x14d396,_0x2ecbde,_0x53f721,_0x380ca6,_0x1da279){
for(var _0x4466e3,_0x8e8810=[],_0x3c0b2a=0x0,_0x39e65f=_0x14d396['length'],_0x3ff215=null!=_0x2ecbde;
_0x3c0b2a<_0x39e65f;
_0x3c0b2a++)(_0x4466e3=_0x14d396[_0x3c0b2a])&&(_0x53f721&&!_0x53f721(_0x4466e3,_0x380ca6,_0x1da279)||(_0x8e8810['push'](_0x4466e3),_0x3ff215&&_0x2ecbde['push'](_0x3c0b2a)));
return _0x8e8810;

},_0x382712=function(_0x5f2593,_0x1401dd,_0xa5ac94,_0x11512f,_0x37fc4a,_0xaddd3b){
return _0x11512f&&!_0x11512f[_0x13ba0c]&&(_0x11512f=_0x382712(_0x11512f)),_0x37fc4a&&!_0x37fc4a[_0x13ba0c]&&(_0x37fc4a=_0x382712(_0x37fc4a,_0xaddd3b)),_0x57defa(function(_0x2b6662,_0x221d4b,_0x56db8c,_0x1574c6){
var _0x305b35,_0x51e43b,_0x36393f=[],_0x306982=[],_0x66ddc5=_0x221d4b['length'],_0x57d4a3;
if(!(_0x57d4a3=_0x2b6662)){
_0x57d4a3=_0x1401dd||'*';
for(var _0x440929=_0x56db8c['nodeType']?[_0x56db8c]:_0x56db8c,_0x33e529=[],_0x32de0d=0x0,_0xb1bf97=_0x440929['length'];
_0x32de0d<_0xb1bf97;
_0x32de0d++)_0x4eb19d(_0x57d4a3,_0x440929[_0x32de0d],_0x33e529);
_0x57d4a3=_0x33e529;

}_0x57d4a3=!_0x5f2593||!_0x2b6662&&_0x1401dd?_0x57d4a3:_0x450a8b(_0x57d4a3,_0x36393f,_0x5f2593,_0x56db8c,_0x1574c6);
_0x440929=_0xa5ac94?_0x37fc4a||(_0x2b6662?_0x5f2593:_0x66ddc5||_0x11512f)?[]:_0x221d4b:_0x57d4a3;
if(_0xa5ac94&&_0xa5ac94(_0x57d4a3,_0x440929,_0x56db8c,_0x1574c6),_0x11512f){
_0x305b35=_0x450a8b(_0x440929,_0x306982);
_0x11512f(_0x305b35,[],_0x56db8c,_0x1574c6);
for(_0x56db8c=_0x305b35['length'];
_0x56db8c--;
)(_0x51e43b=_0x305b35[_0x56db8c])&&(_0x440929[_0x306982[_0x56db8c]]=!(_0x57d4a3[_0x306982[_0x56db8c]]=_0x51e43b));

}if(_0x2b6662){
if(_0x37fc4a||_0x5f2593){
if(_0x37fc4a){
_0x305b35=[];
for(_0x56db8c=_0x440929['length'];
_0x56db8c--;
)(_0x51e43b=_0x440929[_0x56db8c])&&_0x305b35['push'](_0x57d4a3[_0x56db8c]=_0x51e43b);
_0x37fc4a(null,_0x440929=[],_0x305b35,_0x1574c6);

}for(_0x56db8c=_0x440929['length'];
_0x56db8c--;
)(_0x51e43b=_0x440929[_0x56db8c])&&-0x1<(_0x305b35=_0x37fc4a?_0x1738ad(_0x2b6662,_0x51e43b):_0x36393f[_0x56db8c])&&(_0x2b6662[_0x305b35]=!(_0x221d4b[_0x305b35]=_0x51e43b));

}
}else _0x440929=_0x450a8b(_0x440929===_0x221d4b?_0x440929['splice'](_0x66ddc5,_0x440929['length']):_0x440929),_0x37fc4a?_0x37fc4a(null,_0x221d4b,_0x440929,_0x1574c6):_0x46b1f1['apply'](_0x221d4b,_0x440929);

});

},_0x47ebf0=function(_0x4475ff){
var _0x424c52,_0x126fbe,_0x16f583,_0x1ca71d=_0x4475ff['length'],_0x2aabb2=_0x38e9ce['relative'][_0x4475ff[0x0]['type']];
_0x126fbe=_0x2aabb2||_0x38e9ce['relative']['\x20'];
for(var _0x2cfe3a=_0x2aabb2?0x1:0x0,_0x14e830=_0x12994d(function(_0x41b199){
return _0x41b199===_0x424c52;

},_0x126fbe,!0x0),_0x500b24=_0x12994d(function(_0x1d3c1c){
return-0x1<_0x1738ad(_0x424c52,_0x1d3c1c);

},_0x126fbe,!0x0),_0x2fd4c1=[function(_0x52a90d,_0x2b1a31,_0x584839){
_0x52a90d=!_0x2aabb2&&(_0x584839||_0x2b1a31!==_0x107b63)||((_0x424c52=_0x2b1a31)['nodeType']?_0x14e830(_0x52a90d,_0x2b1a31,_0x584839):_0x500b24(_0x52a90d,_0x2b1a31,_0x584839));
return _0x424c52=null,_0x52a90d;

}];
_0x2cfe3a<_0x1ca71d;
_0x2cfe3a++)if(_0x126fbe=_0x38e9ce['relative'][_0x4475ff[_0x2cfe3a]['type']])_0x2fd4c1=[_0x12994d(_0x3a2e3e(_0x2fd4c1),_0x126fbe)];
else{
if(_0x126fbe=_0x38e9ce['filter'][_0x4475ff[_0x2cfe3a]['type']]['apply'](null,_0x4475ff[_0x2cfe3a]['matches']),_0x126fbe[_0x13ba0c]){
for(_0x16f583=++_0x2cfe3a;
_0x16f583<_0x1ca71d&&!_0x38e9ce['relative'][_0x4475ff[_0x16f583]['type']];
_0x16f583++);
return _0x382712(0x1<_0x2cfe3a&&_0x3a2e3e(_0x2fd4c1),0x1<_0x2cfe3a&&_0x4bfee0(_0x4475ff['slice'](0x0,_0x2cfe3a-0x1)['concat']({
'value':'\x20'===_0x4475ff[_0x2cfe3a-0x2]['type']?'*':''
}))['replace'](_0x123480,'$1'),_0x126fbe,_0x2cfe3a<_0x16f583&&_0x47ebf0(_0x4475ff['slice'](_0x2cfe3a,_0x16f583)),_0x16f583<_0x1ca71d&&_0x47ebf0(_0x4475ff=_0x4475ff['slice'](_0x16f583)),_0x16f583<_0x1ca71d&&_0x4bfee0(_0x4475ff));

}_0x2fd4c1['push'](_0x126fbe);

}return _0x3a2e3e(_0x2fd4c1);

},_0x3b43de,_0x5ee816,_0x38e9ce,_0x79c142,_0x217f85,_0x38a26f,_0x20fd2f,_0x3388a3,_0x107b63,_0x24696c,_0x1806d7,_0xc14bb5,_0x367d6a,_0x26939,_0x362d1a,_0x2eb2ac,_0x3ca7fb,_0x4d1ac5,_0x1164e9,_0x13ba0c='sizzle'+0x1*new Date(),_0x2cef67=_0x25739a['document'],_0x357be4=0x0,_0xf2d140=0x0,_0x2ee5de=_0x4d8408(),_0x2b95eb=_0x4d8408(),_0xe4ce86=_0x4d8408(),_0x9ad27e=function(_0x43699b,_0x55bfc5){
return _0x43699b===_0x55bfc5&&(_0x1806d7=!0x0),0x0;

},_0x474dd2={

}['hasOwnProperty'],_0x23246d=[],_0x5cc877=_0x23246d['pop'],_0x537bae=_0x23246d['push'],_0x46b1f1=_0x23246d['push'],_0x2a1177=_0x23246d['slice'],_0x1738ad=function(_0x3e8c25,_0x352bb3){
for(var _0xe86b61=0x0,_0x12e3b1=_0x3e8c25['length'];
_0xe86b61<_0x12e3b1;
_0xe86b61++)if(_0x3e8c25[_0xe86b61]===_0x352bb3)return _0xe86b61;
return-0x1;

},_0x41bb67=/[\x20\t\r\n\f]+/g,_0x123480=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0xf547ca=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x43e460=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x5df8e4=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x1e78a1=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x330eba=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0xe9b310={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x2cfdea=/^(?:input|select|textarea|button)$/i,_0x1b8db6=/^h\d$/i,_0x42213f=/^[^{
]+\{
\s*\[native \w/,_0x47d9e9=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x2c9766=/[+~]/,_0x149d30=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x376e49=function(_0x44031e,_0x17aadc,_0x26db9e){
_0x44031e='0x'+_0x17aadc-0x10000;
return _0x44031e!==_0x44031e||_0x26db9e?_0x17aadc:0x0>_0x44031e?String['fromCharCode'](_0x44031e+0x10000):String['fromCharCode'](_0x44031e>>0xa|0xd800,0x3ff&_0x44031e|0xdc00);

},_0x5ba903=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x356a0f=function(_0xf8b889,_0x56d38a){
return _0x56d38a?' '===_0xf8b889?'�':_0xf8b889['slice'](0x0,-0x1)+'\x5c'+_0xf8b889['charCodeAt'](_0xf8b889['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0xf8b889;

},_0x48245d=function(){
_0xc14bb5();

},_0x5ed703=_0x12994d(function(_0x2f653a){
return!0x0===_0x2f653a['disabled']&&('form'in _0x2f653a||'label'in _0x2f653a);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x46b1f1['apply'](_0x23246d=_0x2a1177['call'](_0x2cef67['childNodes']),_0x2cef67['childNodes']),_0x23246d[_0x2cef67['childNodes']['length']]['nodeType'];

}catch(_0x220aec){
_0x46b1f1={
'apply':_0x23246d['length']?function(_0x24d7c3,_0x1bf255){
_0x537bae['apply'](_0x24d7c3,_0x2a1177['call'](_0x1bf255));

}:function(_0x4c1c52,_0x414e5c){
for(var _0xd49113=_0x4c1c52['length'],_0x5c2677=0x0;
_0x4c1c52[_0xd49113++]=_0x414e5c[_0x5c2677++];
);
_0x4c1c52['length']=_0xd49113-0x1;

}
};

}_0x5ee816=_0x4eb19d['support']={

};
_0x217f85=_0x4eb19d['isXML']=function(_0x506029){
_0x506029=_0x506029&&(_0x506029['ownerDocument']||_0x506029)['documentElement'];
return!!_0x506029&&'HTML'!==_0x506029['nodeName'];

};
_0xc14bb5=_0x4eb19d['setDocument']=function(_0x1a2f98){
var _0x52f7cc,_0x2bd9e5;
_0x1a2f98=_0x1a2f98?_0x1a2f98['ownerDocument']||_0x1a2f98:_0x2cef67;
return _0x1a2f98!==_0x367d6a&&0x9===_0x1a2f98['nodeType']&&_0x1a2f98['documentElement']?(_0x367d6a=_0x1a2f98,_0x26939=_0x367d6a['documentElement'],_0x362d1a=!_0x217f85(_0x367d6a),_0x2cef67!==_0x367d6a&&(_0x2bd9e5=_0x367d6a['defaultView'])&&_0x2bd9e5['top']!==_0x2bd9e5&&(_0x2bd9e5['addEventListener']?_0x2bd9e5['addEventListener']('unload',_0x48245d,!0x1):_0x2bd9e5['attachEvent']&&_0x2bd9e5['attachEvent']('onunload',_0x48245d)),_0x5ee816['attributes']=_0x1b3729(function(_0x28f0aa){
return _0x28f0aa['className']='i',!_0x28f0aa['getAttribute']('className');

}),_0x5ee816['getElementsByTagName']=_0x1b3729(function(_0x534bc1){
return _0x534bc1['appendChild'](_0x367d6a['createComment']('')),!_0x534bc1['getElementsByTagName']('*')['length'];

}),_0x5ee816['getElementsByClassName']=_0x42213f['test'](_0x367d6a['getElementsByClassName']),_0x5ee816['getById']=_0x1b3729(function(_0x5e4c86){
return _0x26939['appendChild'](_0x5e4c86)['id']=_0x13ba0c,!_0x367d6a['getElementsByName']||!_0x367d6a['getElementsByName'](_0x13ba0c)['length'];

}),_0x5ee816['getById']?(_0x38e9ce['filter']['ID']=function(_0x5945b7){
var _0x234268=_0x5945b7['replace'](_0x149d30,_0x376e49);
return function(_0xefc825){
return _0xefc825['getAttribute']('id')===_0x234268;

};

},_0x38e9ce['find']['ID']=function(_0x3736e4,_0x3bf9f8){
if('undefined'!=typeof _0x3bf9f8['getElementById']&&_0x362d1a){
var _0x4cbcf7=_0x3bf9f8['getElementById'](_0x3736e4);
return _0x4cbcf7?[_0x4cbcf7]:[];

}
}):(_0x38e9ce['filter']['ID']=function(_0x54adb7){
var _0x5a556d=_0x54adb7['replace'](_0x149d30,_0x376e49);
return function(_0x5f200f){
return(_0x5f200f='undefined'!=typeof _0x5f200f['getAttributeNode']&&_0x5f200f['getAttributeNode']('id'))&&_0x5f200f['value']===_0x5a556d;

};

},_0x38e9ce['find']['ID']=function(_0xe1826c,_0x11f2f7){
if('undefined'!=typeof _0x11f2f7['getElementById']&&_0x362d1a){
var _0x3ac78f,_0x395fb3,_0x580f80,_0x31505d=_0x11f2f7['getElementById'](_0xe1826c);
if(_0x31505d){
if(_0x3ac78f=_0x31505d['getAttributeNode']('id'),_0x3ac78f&&_0x3ac78f['value']===_0xe1826c)return[_0x31505d];
_0x580f80=_0x11f2f7['getElementsByName'](_0xe1826c);
for(_0x395fb3=0x0;
_0x31505d=_0x580f80[_0x395fb3++];
)if(_0x3ac78f=_0x31505d['getAttributeNode']('id'),_0x3ac78f&&_0x3ac78f['value']===_0xe1826c)return[_0x31505d];

}return[];

}
}),_0x38e9ce['find']['TAG']=_0x5ee816['getElementsByTagName']?function(_0x4530e0,_0xe1d3e6){
return'undefined'!=typeof _0xe1d3e6['getElementsByTagName']?_0xe1d3e6['getElementsByTagName'](_0x4530e0):_0x5ee816['qsa']?_0xe1d3e6['querySelectorAll'](_0x4530e0):void 0x0;

}:function(_0x13fec5,_0x42e387){
var _0x25472e,_0x12a9fc=[],_0x3c6baf=0x0,_0x49a4a8=_0x42e387['getElementsByTagName'](_0x13fec5);
if('*'===_0x13fec5){
for(;
_0x25472e=_0x49a4a8[_0x3c6baf++];
)0x1===_0x25472e['nodeType']&&_0x12a9fc['push'](_0x25472e);
return _0x12a9fc;

}return _0x49a4a8;

},_0x38e9ce['find']['CLASS']=_0x5ee816['getElementsByClassName']&&function(_0x2bf54e,_0x58ae6c){
if('undefined'!=typeof _0x58ae6c['getElementsByClassName']&&_0x362d1a)return _0x58ae6c['getElementsByClassName'](_0x2bf54e);

},_0x3ca7fb=[],_0x2eb2ac=[],(_0x5ee816['qsa']=_0x42213f['test'](_0x367d6a['querySelectorAll']))&&(_0x1b3729(function(_0x5c762a){
_0x26939['appendChild'](_0x5c762a)['innerHTML']='<a\x20id=\x27'+_0x13ba0c+'\x27></a><select\x20id=\x27'+_0x13ba0c+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x5c762a['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x2eb2ac['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x5c762a['querySelectorAll']('[selected]')['length']||_0x2eb2ac['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x5c762a['querySelectorAll']('[id~='+_0x13ba0c+'-]')['length']||_0x2eb2ac['push']('~=');
_0x5c762a['querySelectorAll'](':checked')['length']||_0x2eb2ac['push'](':checked');
_0x5c762a['querySelectorAll']('a#'+_0x13ba0c+'+*')['length']||_0x2eb2ac['push']('.#.+[+~]');

}),_0x1b3729(function(_0x43c32d){
_0x43c32d['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x2cfba1=_0x367d6a['createElement']('input');
_0x2cfba1['setAttribute']('type','hidden');
_0x43c32d['appendChild'](_0x2cfba1)['setAttribute']('name','D');
_0x43c32d['querySelectorAll']('[name=d]')['length']&&_0x2eb2ac['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x43c32d['querySelectorAll'](':enabled')['length']&&_0x2eb2ac['push'](':enabled',':disabled');
_0x26939['appendChild'](_0x43c32d)['disabled']=!0x0;
0x2!==_0x43c32d['querySelectorAll'](':disabled')['length']&&_0x2eb2ac['push'](':enabled',':disabled');
_0x43c32d['querySelectorAll']('*,:x');
_0x2eb2ac['push'](',.*:');

})),(_0x5ee816['matchesSelector']=_0x42213f['test'](_0x4d1ac5=_0x26939['matches']||_0x26939['webkitMatchesSelector']||_0x26939['mozMatchesSelector']||_0x26939['oMatchesSelector']||_0x26939['msMatchesSelector']))&&_0x1b3729(function(_0x4f41f3){
_0x5ee816['disconnectedMatch']=_0x4d1ac5['call'](_0x4f41f3,'*');
_0x4d1ac5['call'](_0x4f41f3,'[s!=\x27\x27]:x');
_0x3ca7fb['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x2eb2ac=_0x2eb2ac['length']&&RegExp(_0x2eb2ac['join']('|')),_0x3ca7fb=_0x3ca7fb['length']&&RegExp(_0x3ca7fb['join']('|')),_0x52f7cc=_0x42213f['test'](_0x26939['compareDocumentPosition']),_0x1164e9=_0x52f7cc||_0x42213f['test'](_0x26939['contains'])?function(_0x15701e,_0x451dbb){
var _0x5b34e9=0x9===_0x15701e['nodeType']?_0x15701e['documentElement']:_0x15701e,_0xa2e8f6=_0x451dbb&&_0x451dbb['parentNode'];
return _0x15701e===_0xa2e8f6||!(!_0xa2e8f6||0x1!==_0xa2e8f6['nodeType']||!(_0x5b34e9['contains']?_0x5b34e9['contains'](_0xa2e8f6):_0x15701e['compareDocumentPosition']&&0x10&_0x15701e['compareDocumentPosition'](_0xa2e8f6)));

}:function(_0x2cc6ab,_0x3df620){
if(_0x3df620)for(;
_0x3df620=_0x3df620['parentNode'];
)if(_0x3df620===_0x2cc6ab)return!0x0;
return!0x1;

},_0x9ad27e=_0x52f7cc?function(_0x266657,_0x1bb102){
if(_0x266657===_0x1bb102)return _0x1806d7=!0x0,0x0;
var _0xfcbc=!_0x266657['compareDocumentPosition']-!_0x1bb102['compareDocumentPosition'];
return _0xfcbc?_0xfcbc:(_0xfcbc=(_0x266657['ownerDocument']||_0x266657)===(_0x1bb102['ownerDocument']||_0x1bb102)?_0x266657['compareDocumentPosition'](_0x1bb102):0x1,0x1&_0xfcbc||!_0x5ee816['sortDetached']&&_0x1bb102['compareDocumentPosition'](_0x266657)===_0xfcbc?_0x266657===_0x367d6a||_0x266657['ownerDocument']===_0x2cef67&&_0x1164e9(_0x2cef67,_0x266657)?-0x1:_0x1bb102===_0x367d6a||_0x1bb102['ownerDocument']===_0x2cef67&&_0x1164e9(_0x2cef67,_0x1bb102)?0x1:_0x24696c?_0x1738ad(_0x24696c,_0x266657)-_0x1738ad(_0x24696c,_0x1bb102):0x0:0x4&_0xfcbc?-0x1:0x1);

}:function(_0x124c2a,_0x1b5f45){
if(_0x124c2a===_0x1b5f45)return _0x1806d7=!0x0,0x0;
var _0x5963dd,_0x258422=0x0;
_0x5963dd=_0x124c2a['parentNode'];
var _0x56f733=_0x1b5f45['parentNode'],_0x41a115=[_0x124c2a],_0x5359cd=[_0x1b5f45];
if(!_0x5963dd||!_0x56f733)return _0x124c2a===_0x367d6a?-0x1:_0x1b5f45===_0x367d6a?0x1:_0x5963dd?-0x1:_0x56f733?0x1:_0x24696c?_0x1738ad(_0x24696c,_0x124c2a)-_0x1738ad(_0x24696c,_0x1b5f45):0x0;
if(_0x5963dd===_0x56f733)return _0x3bc258(_0x124c2a,_0x1b5f45);
for(_0x5963dd=_0x124c2a;
_0x5963dd=_0x5963dd['parentNode'];
)_0x41a115['unshift'](_0x5963dd);
for(_0x5963dd=_0x1b5f45;
_0x5963dd=_0x5963dd['parentNode'];
)_0x5359cd['unshift'](_0x5963dd);
for(;
_0x41a115[_0x258422]===_0x5359cd[_0x258422];
)_0x258422++;
return _0x258422?_0x3bc258(_0x41a115[_0x258422],_0x5359cd[_0x258422]):_0x41a115[_0x258422]===_0x2cef67?-0x1:_0x5359cd[_0x258422]===_0x2cef67?0x1:0x0;

},_0x367d6a):_0x367d6a;

};
_0x4eb19d['matches']=function(_0x57dbce,_0x4038ec){
return _0x4eb19d(_0x57dbce,null,null,_0x4038ec);

};
_0x4eb19d['matchesSelector']=function(_0x5eee12,_0x81f3e8){
if((_0x5eee12['ownerDocument']||_0x5eee12)!==_0x367d6a&&_0xc14bb5(_0x5eee12),_0x81f3e8=_0x81f3e8['replace'](_0x5df8e4,'=\x27$1\x27]'),_0x5ee816['matchesSelector']&&_0x362d1a&&!_0xe4ce86[_0x81f3e8+'\x20']&&(!_0x3ca7fb||!_0x3ca7fb['test'](_0x81f3e8))&&(!_0x2eb2ac||!_0x2eb2ac['test'](_0x81f3e8)))try{
var _0x5c2ec7=_0x4d1ac5['call'](_0x5eee12,_0x81f3e8);
if(_0x5c2ec7||_0x5ee816['disconnectedMatch']||_0x5eee12['document']&&0xb!==_0x5eee12['document']['nodeType'])return _0x5c2ec7;

}catch(_0x31f2a3){

}return 0x0<_0x4eb19d(_0x81f3e8,_0x367d6a,null,[_0x5eee12])['length'];

};
_0x4eb19d['contains']=function(_0x2b676d,_0x552e83){
return(_0x2b676d['ownerDocument']||_0x2b676d)!==_0x367d6a&&_0xc14bb5(_0x2b676d),_0x1164e9(_0x2b676d,_0x552e83);

};
_0x4eb19d['attr']=function(_0x30c262,_0x10b28b){
(_0x30c262['ownerDocument']||_0x30c262)!==_0x367d6a&&_0xc14bb5(_0x30c262);
var _0xc51eb2=_0x38e9ce['attrHandle'][_0x10b28b['toLowerCase']()],_0xc51eb2=_0xc51eb2&&_0x474dd2['call'](_0x38e9ce['attrHandle'],_0x10b28b['toLowerCase']())?_0xc51eb2(_0x30c262,_0x10b28b,!_0x362d1a):void 0x0;
return void 0x0!==_0xc51eb2?_0xc51eb2:_0x5ee816['attributes']||!_0x362d1a?_0x30c262['getAttribute'](_0x10b28b):(_0xc51eb2=_0x30c262['getAttributeNode'](_0x10b28b))&&_0xc51eb2['specified']?_0xc51eb2['value']:null;

};
_0x4eb19d['escape']=function(_0x297670){
return(_0x297670+'')['replace'](_0x5ba903,_0x356a0f);

};
_0x4eb19d['error']=function(_0x4cd14f){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x4cd14f);

};
_0x4eb19d['uniqueSort']=function(_0x13b3f8){
var _0x4232fe,_0x58341c=[],_0x4c0b94=0x0,_0x400e82=0x0;
if(_0x1806d7=!_0x5ee816['detectDuplicates'],_0x24696c=!_0x5ee816['sortStable']&&_0x13b3f8['slice'](0x0),_0x13b3f8['sort'](_0x9ad27e),_0x1806d7){
for(;
_0x4232fe=_0x13b3f8[_0x400e82++];
)_0x4232fe===_0x13b3f8[_0x400e82]&&(_0x4c0b94=_0x58341c['push'](_0x400e82));
for(;
_0x4c0b94--;
)_0x13b3f8['splice'](_0x58341c[_0x4c0b94],0x1);

}return _0x24696c=null,_0x13b3f8;

};
_0x79c142=_0x4eb19d['getText']=function(_0x133038){
var _0x520cd3,_0x152409='',_0x239d24=0x0;
if(_0x520cd3=_0x133038['nodeType'])if(0x1===_0x520cd3||0x9===_0x520cd3||0xb===_0x520cd3){
if('string'==typeof _0x133038['textContent'])return _0x133038['textContent'];
for(_0x133038=_0x133038['firstChild'];
_0x133038;
_0x133038=_0x133038['nextSibling'])_0x152409+=_0x79c142(_0x133038);

}else{
if(0x3===_0x520cd3||0x4===_0x520cd3)return _0x133038['nodeValue'];

}else for(;
_0x520cd3=_0x133038[_0x239d24++];
)_0x152409+=_0x79c142(_0x520cd3);
return _0x152409;

};
_0x38e9ce=_0x4eb19d['selectors']={
'cacheLength':0x32,'createPseudo':_0x57defa,'match':_0xe9b310,'attrHandle':{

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
'ATTR':function(_0x3639bc){
return _0x3639bc[0x1]=_0x3639bc[0x1]['replace'](_0x149d30,_0x376e49),_0x3639bc[0x3]=(_0x3639bc[0x3]||_0x3639bc[0x4]||_0x3639bc[0x5]||'')['replace'](_0x149d30,_0x376e49),'~='===_0x3639bc[0x2]&&(_0x3639bc[0x3]='\x20'+_0x3639bc[0x3]+'\x20'),_0x3639bc['slice'](0x0,0x4);

},'CHILD':function(_0x57d2b2){
return _0x57d2b2[0x1]=_0x57d2b2[0x1]['toLowerCase'](),'nth'===_0x57d2b2[0x1]['slice'](0x0,0x3)?(_0x57d2b2[0x3]||_0x4eb19d['error'](_0x57d2b2[0x0]),_0x57d2b2[0x4]=+(_0x57d2b2[0x4]?_0x57d2b2[0x5]+(_0x57d2b2[0x6]||0x1):0x2*('even'===_0x57d2b2[0x3]||'odd'===_0x57d2b2[0x3])),_0x57d2b2[0x5]=+(_0x57d2b2[0x7]+_0x57d2b2[0x8]||'odd'===_0x57d2b2[0x3])):_0x57d2b2[0x3]&&_0x4eb19d['error'](_0x57d2b2[0x0]),_0x57d2b2;

},'PSEUDO':function(_0x406e4d){
var _0x10b11a,_0x937600=!_0x406e4d[0x6]&&_0x406e4d[0x2];
return _0xe9b310['CHILD']['test'](_0x406e4d[0x0])?null:(_0x406e4d[0x3]?_0x406e4d[0x2]=_0x406e4d[0x4]||_0x406e4d[0x5]||'':_0x937600&&_0x1e78a1['test'](_0x937600)&&(_0x10b11a=_0x38a26f(_0x937600,!0x0))&&(_0x10b11a=_0x937600['indexOf'](')',_0x937600['length']-_0x10b11a)-_0x937600['length'])&&(_0x406e4d[0x0]=_0x406e4d[0x0]['slice'](0x0,_0x10b11a),_0x406e4d[0x2]=_0x937600['slice'](0x0,_0x10b11a)),_0x406e4d['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x5c9e4e){
var _0x2aa458=_0x5c9e4e['replace'](_0x149d30,_0x376e49)['toLowerCase']();
return'*'===_0x5c9e4e?function(){
return!0x0;

}:function(_0x2cfe23){
return _0x2cfe23['nodeName']&&_0x2cfe23['nodeName']['toLowerCase']()===_0x2aa458;

};

},'CLASS':function(_0x3d5bae){
var _0x1b6af7=_0x2ee5de[_0x3d5bae+'\x20'];
return _0x1b6af7||(_0x1b6af7=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x3d5bae+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x2ee5de(_0x3d5bae,function(_0x5c0da0){
return _0x1b6af7['test']('string'==typeof _0x5c0da0['className']&&_0x5c0da0['className']||'undefined'!=typeof _0x5c0da0['getAttribute']&&_0x5c0da0['getAttribute']('class')||'');

});

},'ATTR':function(_0x21f60d,_0x95910e,_0x4004e1){
return function(_0x3f3fa2){
_0x3f3fa2=_0x4eb19d['attr'](_0x3f3fa2,_0x21f60d);
return null==_0x3f3fa2?'!='===_0x95910e:!_0x95910e||(_0x3f3fa2+='','='===_0x95910e?_0x3f3fa2===_0x4004e1:'!='===_0x95910e?_0x3f3fa2!==_0x4004e1:'^='===_0x95910e?_0x4004e1&&0x0===_0x3f3fa2['indexOf'](_0x4004e1):'*='===_0x95910e?_0x4004e1&&-0x1<_0x3f3fa2['indexOf'](_0x4004e1):'$='===_0x95910e?_0x4004e1&&_0x3f3fa2['slice'](-_0x4004e1['length'])===_0x4004e1:'~='===_0x95910e?-0x1<('\x20'+_0x3f3fa2['replace'](_0x41bb67,'\x20')+'\x20')['indexOf'](_0x4004e1):'|='===_0x95910e&&(_0x3f3fa2===_0x4004e1||_0x3f3fa2['slice'](0x0,_0x4004e1['length']+0x1)===_0x4004e1+'-'));

};

},'CHILD':function(_0x9643fc,_0x3fd969,_0x300a8b,_0x5cdf92,_0xa54511){
var _0x329101='nth'!==_0x9643fc['slice'](0x0,0x3),_0x424acf='last'!==_0x9643fc['slice'](-0x4),_0x372359='of-type'===_0x3fd969;
return 0x1===_0x5cdf92&&0x0===_0xa54511?function(_0x54b48d){
return!!_0x54b48d['parentNode'];

}:function(_0x20c148,_0x211dc4,_0x4718f){
var _0x2c91f9,_0xe58349,_0x4427f5,_0x171552,_0x194a3e,_0x274d61;
_0x211dc4=_0x329101!==_0x424acf?'nextSibling':'previousSibling';
var _0xab3365=_0x20c148['parentNode'],_0x4ddc5e=_0x372359&&_0x20c148['nodeName']['toLowerCase']();
_0x4718f=!_0x4718f&&!_0x372359;
var _0x567156=!0x1;
if(_0xab3365){
if(_0x329101){
for(;
_0x211dc4;
){
for(_0x171552=_0x20c148;
_0x171552=_0x171552[_0x211dc4];
)if(_0x372359?_0x171552['nodeName']['toLowerCase']()===_0x4ddc5e:0x1===_0x171552['nodeType'])return!0x1;
_0x274d61=_0x211dc4='only'===_0x9643fc&&!_0x274d61&&'nextSibling';

}return!0x0;

}if(_0x274d61=[_0x424acf?_0xab3365['firstChild']:_0xab3365['lastChild']],_0x424acf&&_0x4718f){
_0x171552=_0xab3365;
_0x4427f5=_0x171552[_0x13ba0c]||(_0x171552[_0x13ba0c]={

});
_0xe58349=_0x4427f5[_0x171552['uniqueID']]||(_0x4427f5[_0x171552['uniqueID']]={

});
_0x2c91f9=_0xe58349[_0x9643fc]||[];
_0x567156=(_0x194a3e=_0x2c91f9[0x0]===_0x357be4&&_0x2c91f9[0x1])&&_0x2c91f9[0x2];
for(_0x171552=_0x194a3e&&_0xab3365['childNodes'][_0x194a3e];
_0x171552=++_0x194a3e&&_0x171552&&_0x171552[_0x211dc4]||(_0x567156=_0x194a3e=0x0)||_0x274d61['pop']();
)if(0x1===_0x171552['nodeType']&&++_0x567156&&_0x171552===_0x20c148){
_0xe58349[_0x9643fc]=[_0x357be4,_0x194a3e,_0x567156];
break;

}
}else if(_0x4718f&&(_0x171552=_0x20c148,_0x4427f5=_0x171552[_0x13ba0c]||(_0x171552[_0x13ba0c]={

}),_0xe58349=_0x4427f5[_0x171552['uniqueID']]||(_0x4427f5[_0x171552['uniqueID']]={

}),_0x2c91f9=_0xe58349[_0x9643fc]||[],_0x194a3e=_0x2c91f9[0x0]===_0x357be4&&_0x2c91f9[0x1],_0x567156=_0x194a3e),!0x1===_0x567156)for(;
(_0x171552=++_0x194a3e&&_0x171552&&_0x171552[_0x211dc4]||(_0x567156=_0x194a3e=0x0)||_0x274d61['pop']())&&(!(_0x372359?_0x171552['nodeName']['toLowerCase']()===_0x4ddc5e:0x1===_0x171552['nodeType'])||!++_0x567156||!(_0x4718f&&(_0x4427f5=_0x171552[_0x13ba0c]||(_0x171552[_0x13ba0c]={

}),_0xe58349=_0x4427f5[_0x171552['uniqueID']]||(_0x4427f5[_0x171552['uniqueID']]={

}),_0xe58349[_0x9643fc]=[_0x357be4,_0x567156]),_0x171552===_0x20c148));
);
return _0x567156-=_0xa54511,_0x567156===_0x5cdf92||0x0===_0x567156%_0x5cdf92&&0x0<=_0x567156/_0x5cdf92;

}
};

},'PSEUDO':function(_0x55c188,_0x394f30){
var _0x5466e0,_0x2449d1=_0x38e9ce['pseudos'][_0x55c188]||_0x38e9ce['setFilters'][_0x55c188['toLowerCase']()]||_0x4eb19d['error']('unsupported\x20pseudo:\x20'+_0x55c188);
return _0x2449d1[_0x13ba0c]?_0x2449d1(_0x394f30):0x1<_0x2449d1['length']?(_0x5466e0=[_0x55c188,_0x55c188,'',_0x394f30],_0x38e9ce['setFilters']['hasOwnProperty'](_0x55c188['toLowerCase']())?_0x57defa(function(_0x32d05b,_0x362908){
for(var _0xeb0859,_0x576b94=_0x2449d1(_0x32d05b,_0x394f30),_0x26cfc9=_0x576b94['length'];
_0x26cfc9--;
)_0xeb0859=_0x1738ad(_0x32d05b,_0x576b94[_0x26cfc9]),_0x32d05b[_0xeb0859]=!(_0x362908[_0xeb0859]=_0x576b94[_0x26cfc9]);

}):function(_0x11fba6){
return _0x2449d1(_0x11fba6,0x0,_0x5466e0);

}):_0x2449d1;

}
},'pseudos':{
'not':_0x57defa(function(_0x35f0d8){
var _0x2c3477=[],_0x23317d=[],_0x3c1ebd=_0x20fd2f(_0x35f0d8['replace'](_0x123480,'$1'));
return _0x3c1ebd[_0x13ba0c]?_0x57defa(function(_0xbcbb3f,_0x14790a,_0x19be61,_0x958ed8){
var _0x1300ca;
_0x19be61=_0x3c1ebd(_0xbcbb3f,null,_0x958ed8,[]);
for(_0x958ed8=_0xbcbb3f['length'];
_0x958ed8--;
)(_0x1300ca=_0x19be61[_0x958ed8])&&(_0xbcbb3f[_0x958ed8]=!(_0x14790a[_0x958ed8]=_0x1300ca));

}):function(_0x9713ae,_0x4f3f6a,_0x3d2577){
return _0x2c3477[0x0]=_0x9713ae,_0x3c1ebd(_0x2c3477,null,_0x3d2577,_0x23317d),_0x2c3477[0x0]=null,!_0x23317d['pop']();

};

}),'has':_0x57defa(function(_0x51fd69){
return function(_0x2f3f9c){
return 0x0<_0x4eb19d(_0x51fd69,_0x2f3f9c)['length'];

};

}),'contains':_0x57defa(function(_0x32d77d){
return _0x32d77d=_0x32d77d['replace'](_0x149d30,_0x376e49),function(_0x56bb55){
return-0x1<(_0x56bb55['textContent']||_0x56bb55['innerText']||_0x79c142(_0x56bb55))['indexOf'](_0x32d77d);

};

}),'lang':_0x57defa(function(_0x575228){
return _0x330eba['test'](_0x575228||'')||_0x4eb19d['error']('unsupported\x20lang:\x20'+_0x575228),_0x575228=_0x575228['replace'](_0x149d30,_0x376e49)['toLowerCase'](),function(_0x3ff619){
var _0x212902;
do if(_0x212902=_0x362d1a?_0x3ff619['lang']:_0x3ff619['getAttribute']('xml:lang')||_0x3ff619['getAttribute']('lang'))return _0x212902=_0x212902['toLowerCase'](),_0x212902===_0x575228||0x0===_0x212902['indexOf'](_0x575228+'-');
while((_0x3ff619=_0x3ff619['parentNode'])&&0x1===_0x3ff619['nodeType']);
return!0x1;

};

}),'target':function(_0xe2d580){
var _0x75092=_0x25739a['location']&&_0x25739a['location']['hash'];
return _0x75092&&_0x75092['slice'](0x1)===_0xe2d580['id'];

},'root':function(_0x4072f5){
return _0x4072f5===_0x26939;

},'focus':function(_0x34fe23){
return _0x34fe23===_0x367d6a['activeElement']&&(!_0x367d6a['hasFocus']||_0x367d6a['hasFocus']())&&!(!_0x34fe23['type']&&!_0x34fe23['href']&&!~_0x34fe23['tabIndex']);

},'enabled':_0x500e69(!0x1),'disabled':_0x500e69(!0x0),'checked':function(_0x2c4961){
var _0x4d2df3=_0x2c4961['nodeName']['toLowerCase']();
return'input'===_0x4d2df3&&!!_0x2c4961['checked']||'option'===_0x4d2df3&&!!_0x2c4961['selected'];

},'selected':function(_0xb9a0c1){
return _0xb9a0c1['parentNode']&&_0xb9a0c1['parentNode']['selectedIndex'],!0x0===_0xb9a0c1['selected'];

},'empty':function(_0x27cb38){
for(_0x27cb38=_0x27cb38['firstChild'];
_0x27cb38;
_0x27cb38=_0x27cb38['nextSibling'])if(0x6>_0x27cb38['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x2f0abc){
return!_0x38e9ce['pseudos']['empty'](_0x2f0abc);

},'header':function(_0x158a2b){
return _0x1b8db6['test'](_0x158a2b['nodeName']);

},'input':function(_0x64335a){
return _0x2cfdea['test'](_0x64335a['nodeName']);

},'button':function(_0x5cd691){
var _0x424969=_0x5cd691['nodeName']['toLowerCase']();
return'input'===_0x424969&&'button'===_0x5cd691['type']||'button'===_0x424969;

},'text':function(_0x3a6a82){
var _0x411c92;
return'input'===_0x3a6a82['nodeName']['toLowerCase']()&&'text'===_0x3a6a82['type']&&(null==(_0x411c92=_0x3a6a82['getAttribute']('type'))||'text'===_0x411c92['toLowerCase']());

},'first':_0x301cb1(function(){
return[0x0];

}),'last':_0x301cb1(function(_0x439051,_0x50d9d9){
return[_0x50d9d9-0x1];

}),'eq':_0x301cb1(function(_0x4204c4,_0x27d3f9,_0x595a91){
return[0x0>_0x595a91?_0x595a91+_0x27d3f9:_0x595a91];

}),'even':_0x301cb1(function(_0x4bcfe8,_0x3bd7a9){
for(var _0x45e97c=0x0;
_0x45e97c<_0x3bd7a9;
_0x45e97c+=0x2)_0x4bcfe8['push'](_0x45e97c);
return _0x4bcfe8;

}),'odd':_0x301cb1(function(_0x3b7210,_0x17759d){
for(var _0x4097ac=0x1;
_0x4097ac<_0x17759d;
_0x4097ac+=0x2)_0x3b7210['push'](_0x4097ac);
return _0x3b7210;

}),'lt':_0x301cb1(function(_0x4f96d9,_0x10a208,_0x3d814){
for(_0x10a208=0x0>_0x3d814?_0x3d814+_0x10a208:_0x3d814;
0x0<=--_0x10a208;
)_0x4f96d9['push'](_0x10a208);
return _0x4f96d9;

}),'gt':_0x301cb1(function(_0x10a0e7,_0x100aea,_0x5d9b1a){
for(_0x5d9b1a=0x0>_0x5d9b1a?_0x5d9b1a+_0x100aea:_0x5d9b1a;
++_0x5d9b1a<_0x100aea;
)_0x10a0e7['push'](_0x5d9b1a);
return _0x10a0e7;

})
}
};
_0x38e9ce['pseudos']['nth']=_0x38e9ce['pseudos']['eq'];
for(_0x3b43de in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x38e9ce['pseudos'][_0x3b43de]=_0x4f0ced(_0x3b43de);
for(_0x3b43de in{
'submit':!0x0,'reset':!0x0
})_0x38e9ce['pseudos'][_0x3b43de]=_0x48c131(_0x3b43de);
_0xae93d5['prototype']=_0x38e9ce['filters']=_0x38e9ce['pseudos'];
_0x38e9ce['setFilters']=new _0xae93d5();
_0x38a26f=_0x4eb19d['tokenize']=function(_0x445c87,_0x4db147){
var _0x194817,_0x326f3b,_0x442240,_0x376b5b,_0x103101,_0x591464,_0x8bbbdd;
if(_0x103101=_0x2b95eb[_0x445c87+'\x20'])return _0x4db147?0x0:_0x103101['slice'](0x0);
_0x103101=_0x445c87;
_0x591464=[];
for(_0x8bbbdd=_0x38e9ce['preFilter'];
_0x103101;
){
_0x194817&&!(_0x326f3b=_0xf547ca['exec'](_0x103101))||(_0x326f3b&&(_0x103101=_0x103101['slice'](_0x326f3b[0x0]['length'])||_0x103101),_0x591464['push'](_0x442240=[]));
_0x194817=!0x1;
(_0x326f3b=_0x43e460['exec'](_0x103101))&&(_0x194817=_0x326f3b['shift'](),_0x442240['push']({
'value':_0x194817,'type':_0x326f3b[0x0]['replace'](_0x123480,'\x20')
}),_0x103101=_0x103101['slice'](_0x194817['length']));
for(_0x376b5b in _0x38e9ce['filter'])!(_0x326f3b=_0xe9b310[_0x376b5b]['exec'](_0x103101))||_0x8bbbdd[_0x376b5b]&&!(_0x326f3b=_0x8bbbdd[_0x376b5b](_0x326f3b))||(_0x194817=_0x326f3b['shift'](),_0x442240['push']({
'value':_0x194817,'type':_0x376b5b,'matches':_0x326f3b
}),_0x103101=_0x103101['slice'](_0x194817['length']));
if(!_0x194817)break;

}return _0x4db147?_0x103101['length']:_0x103101?_0x4eb19d['error'](_0x445c87):_0x2b95eb(_0x445c87,_0x591464)['slice'](0x0);

};
_0x22dcc4=(_0x20fd2f=_0x4eb19d['compile']=function(_0x2b0f1d,_0x31ecb6){
var _0x46af21,_0x1b3214=[],_0x5ac1c1=[],_0x308dad=_0xe4ce86[_0x2b0f1d+'\x20'];
if(!_0x308dad){
_0x31ecb6||(_0x31ecb6=_0x38a26f(_0x2b0f1d));
for(_0x46af21=_0x31ecb6['length'];
_0x46af21--;
)_0x308dad=_0x47ebf0(_0x31ecb6[_0x46af21]),_0x308dad[_0x13ba0c]?_0x1b3214['push'](_0x308dad):_0x5ac1c1['push'](_0x308dad);
_0x46af21=_0xe4ce86;
var _0x57baee=0x0<_0x1b3214['length'],_0x395f4e=0x0<_0x5ac1c1['length'],_0x308dad=function(_0x4073af,_0x16a9c9,_0x4cd2b7,_0x4cbf96,_0x5abb22){
var _0x2f7d21,_0xb1a416,_0x4ff3b3,_0x47b3d4=0x0,_0x282467='0',_0x1caecd=_0x4073af&&[],_0x3f9fbf=[],_0x203c5a=_0x107b63,_0x491009=_0x4073af||_0x395f4e&&_0x38e9ce['find']['TAG']('*',_0x5abb22),_0x10bef2=_0x357be4+=null==_0x203c5a?0x1:Math['random']()||0.1,_0x4180f6=_0x491009['length'];
for(_0x5abb22&&(_0x107b63=_0x16a9c9===_0x367d6a||_0x16a9c9||_0x5abb22);
_0x282467!==_0x4180f6&&null!=(_0x2f7d21=_0x491009[_0x282467]);
_0x282467++){
if(_0x395f4e&&_0x2f7d21){
_0xb1a416=0x0;
for(_0x16a9c9||_0x2f7d21['ownerDocument']===_0x367d6a||(_0xc14bb5(_0x2f7d21),_0x4cd2b7=!_0x362d1a);
_0x4ff3b3=_0x5ac1c1[_0xb1a416++];
)if(_0x4ff3b3(_0x2f7d21,_0x16a9c9||_0x367d6a,_0x4cd2b7)){
_0x4cbf96['push'](_0x2f7d21);
break;

}_0x5abb22&&(_0x357be4=_0x10bef2);

}_0x57baee&&((_0x2f7d21=!_0x4ff3b3&&_0x2f7d21)&&_0x47b3d4--,_0x4073af&&_0x1caecd['push'](_0x2f7d21));

}if(_0x47b3d4+=_0x282467,_0x57baee&&_0x282467!==_0x47b3d4){
for(_0xb1a416=0x0;
_0x4ff3b3=_0x1b3214[_0xb1a416++];
)_0x4ff3b3(_0x1caecd,_0x3f9fbf,_0x16a9c9,_0x4cd2b7);
if(_0x4073af){
if(0x0<_0x47b3d4)for(;
_0x282467--;
)_0x1caecd[_0x282467]||_0x3f9fbf[_0x282467]||(_0x3f9fbf[_0x282467]=_0x5cc877['call'](_0x4cbf96));
_0x3f9fbf=_0x450a8b(_0x3f9fbf);

}_0x46b1f1['apply'](_0x4cbf96,_0x3f9fbf);
_0x5abb22&&!_0x4073af&&0x0<_0x3f9fbf['length']&&0x1<_0x47b3d4+_0x1b3214['length']&&_0x4eb19d['uniqueSort'](_0x4cbf96);

}return _0x5abb22&&(_0x357be4=_0x10bef2,_0x107b63=_0x203c5a),_0x1caecd;

},_0x308dad=_0x57baee?_0x57defa(_0x308dad):_0x308dad,_0x308dad=_0x46af21(_0x2b0f1d,_0x308dad);
_0x308dad['selector']=_0x2b0f1d;

}return _0x308dad;

},_0x3388a3=_0x4eb19d['select']=function(_0x2f336f,_0x23cebb,_0x1bf66e,_0x59f2e8){
var _0x6d01ac,_0x3aaacd,_0x562464,_0x32df58,_0x551ef8,_0x270ec2='function'==typeof _0x2f336f&&_0x2f336f,_0x5aa5e9=!_0x59f2e8&&_0x38a26f(_0x2f336f=_0x270ec2['selector']||_0x2f336f);
if(_0x1bf66e=_0x1bf66e||[],0x1===_0x5aa5e9['length']){
if(_0x3aaacd=_0x5aa5e9[0x0]=_0x5aa5e9[0x0]['slice'](0x0),0x2<_0x3aaacd['length']&&'ID'===(_0x562464=_0x3aaacd[0x0])['type']&&0x9===_0x23cebb['nodeType']&&_0x362d1a&&_0x38e9ce['relative'][_0x3aaacd[0x1]['type']]){
if(_0x23cebb=(_0x38e9ce['find']['ID'](_0x562464['matches'][0x0]['replace'](_0x149d30,_0x376e49),_0x23cebb)||[])[0x0],!_0x23cebb)return _0x1bf66e;
_0x270ec2&&(_0x23cebb=_0x23cebb['parentNode']);
_0x2f336f=_0x2f336f['slice'](_0x3aaacd['shift']()['value']['length']);

}for(_0x6d01ac=_0xe9b310['needsContext']['test'](_0x2f336f)?0x0:_0x3aaacd['length'];
_0x6d01ac--&&!(_0x562464=_0x3aaacd[_0x6d01ac],_0x38e9ce['relative'][_0x32df58=_0x562464['type']]);
)if((_0x551ef8=_0x38e9ce['find'][_0x32df58])&&(_0x59f2e8=_0x551ef8(_0x562464['matches'][0x0]['replace'](_0x149d30,_0x376e49),_0x2c9766['test'](_0x3aaacd[0x0]['type'])&&_0x133be0(_0x23cebb['parentNode'])||_0x23cebb))){
if(_0x3aaacd['splice'](_0x6d01ac,0x1),_0x2f336f=_0x59f2e8['length']&&_0x4bfee0(_0x3aaacd),!_0x2f336f)return _0x46b1f1['apply'](_0x1bf66e,_0x59f2e8),_0x1bf66e;
break;

}
}return(_0x270ec2||_0x20fd2f(_0x2f336f,_0x5aa5e9))(_0x59f2e8,_0x23cebb,!_0x362d1a,_0x1bf66e,!_0x23cebb||_0x2c9766['test'](_0x2f336f)&&_0x133be0(_0x23cebb['parentNode'])||_0x23cebb),_0x1bf66e;

},_0x5ee816['sortStable']=_0x13ba0c['split']('')['sort'](_0x9ad27e)['join']('')===_0x13ba0c,_0x5ee816['detectDuplicates']=!!_0x1806d7,_0xc14bb5(),_0x5ee816['sortDetached']=_0x1b3729(function(_0x14741b){
return 0x1&_0x14741b['compareDocumentPosition'](_0x367d6a['createElement']('fieldset'));

}),_0x1b3729(function(_0x45fe0e){
return _0x45fe0e['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x45fe0e['firstChild']['getAttribute']('href');

})||_0x2a11ed('type|href|height|width',function(_0x1be214,_0x1760d2,_0x505dd7){
if(!_0x505dd7)return _0x1be214['getAttribute'](_0x1760d2,'type'===_0x1760d2['toLowerCase']()?0x1:0x2);

}),_0x5ee816['attributes']&&_0x1b3729(function(_0x53de70){
return _0x53de70['innerHTML']='<input/>',_0x53de70['firstChild']['setAttribute']('value',''),''===_0x53de70['firstChild']['getAttribute']('value');

})||_0x2a11ed('value',function(_0x2dfe1b,_0x304ed0,_0x430349){
if(!_0x430349&&'input'===_0x2dfe1b['nodeName']['toLowerCase']())return _0x2dfe1b['defaultValue'];

}),_0x1b3729(function(_0x65e534){
return null==_0x65e534['getAttribute']('disabled');

})||_0x2a11ed('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x1abc7c,_0x1d58cb,_0x6d84fb){
var _0x449895;
if(!_0x6d84fb)return!0x0===_0x1abc7c[_0x1d58cb]?_0x1d58cb['toLowerCase']():(_0x449895=_0x1abc7c['getAttributeNode'](_0x1d58cb))&&_0x449895['specified']?_0x449895['value']:null;

}),_0x4eb19d);
_0x2261f5['find']=_0x22dcc4;
_0x2261f5['expr']=_0x22dcc4['selectors'];
_0x2261f5['expr'][':']=_0x2261f5['expr']['pseudos'];
_0x2261f5['uniqueSort']=_0x2261f5['unique']=_0x22dcc4['uniqueSort'];
_0x2261f5['text']=_0x22dcc4['getText'];
_0x2261f5['isXMLDoc']=_0x22dcc4['isXML'];
_0x2261f5['contains']=_0x22dcc4['contains'];
_0x2261f5['escapeSelector']=_0x22dcc4['escape'];
var _0x42d540=function(_0x2a7abf,_0x4ded20,_0x231fa2){
for(var _0x190bed=[],_0x35e738=void 0x0!==_0x231fa2;
(_0x2a7abf=_0x2a7abf[_0x4ded20])&&0x9!==_0x2a7abf['nodeType'];
)if(0x1===_0x2a7abf['nodeType']){
if(_0x35e738&&_0x2261f5(_0x2a7abf)['is'](_0x231fa2))break;
_0x190bed['push'](_0x2a7abf);

}return _0x190bed;

},_0x173112=function(_0x91134,_0x3dff84){
for(var _0x3d5034=[];
_0x91134;
_0x91134=_0x91134['nextSibling'])0x1===_0x91134['nodeType']&&_0x91134!==_0x3dff84&&_0x3d5034['push'](_0x91134);
return _0x3d5034;

},_0x2dae36=_0x2261f5['expr']['match']['needsContext'],_0x2c276f=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x2aea7e=/^.[^:#\[\.,]*$/;
_0x2261f5['filter']=function(_0x503a6b,_0x36cf3c,_0x284393){
var _0x127929=_0x36cf3c[0x0];
return _0x284393&&(_0x503a6b=':not('+_0x503a6b+')'),0x1===_0x36cf3c['length']&&0x1===_0x127929['nodeType']?_0x2261f5['find']['matchesSelector'](_0x127929,_0x503a6b)?[_0x127929]:[]:_0x2261f5['find']['matches'](_0x503a6b,_0x2261f5['grep'](_0x36cf3c,function(_0x37474e){
return 0x1===_0x37474e['nodeType'];

}));

};
_0x2261f5['fn']['extend']({
'find':function(_0x13437a){
var _0x2f4592,_0x5653bf,_0x3b03bf=this['length'],_0x15588b=this;
if('string'!=typeof _0x13437a)return this['pushStack'](_0x2261f5(_0x13437a)['filter'](function(){
for(_0x2f4592=0x0;
_0x2f4592<_0x3b03bf;
_0x2f4592++)if(_0x2261f5['contains'](_0x15588b[_0x2f4592],this))return!0x0;

}));
_0x5653bf=this['pushStack']([]);
for(_0x2f4592=0x0;
_0x2f4592<_0x3b03bf;
_0x2f4592++)_0x2261f5['find'](_0x13437a,_0x15588b[_0x2f4592],_0x5653bf);
return 0x1<_0x3b03bf?_0x2261f5['uniqueSort'](_0x5653bf):_0x5653bf;

},'filter':function(_0x1fb001){
return this['pushStack'](_0x28e409(this,_0x1fb001||[],!0x1));

},'not':function(_0x59e7e4){
return this['pushStack'](_0x28e409(this,_0x59e7e4||[],!0x0));

},'is':function(_0x1bb139){
return!!_0x28e409(this,'string'==typeof _0x1bb139&&_0x2dae36['test'](_0x1bb139)?_0x2261f5(_0x1bb139):_0x1bb139||[],!0x1)['length'];

}
});
var _0x1c5e1f,_0x4329d0=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x2261f5['fn']['init']=function(_0x3e2df9,_0x3e36c6,_0x223f55){
var _0x10444c,_0x56e72a;
if(!_0x3e2df9)return this;
if(_0x223f55=_0x223f55||_0x1c5e1f,'string'==typeof _0x3e2df9){
if(_0x10444c='<'===_0x3e2df9[0x0]&&'>'===_0x3e2df9[_0x3e2df9['length']-0x1]&&0x3<=_0x3e2df9['length']?[null,_0x3e2df9,null]:_0x4329d0['exec'](_0x3e2df9),!_0x10444c||!_0x10444c[0x1]&&_0x3e36c6)return!_0x3e36c6||_0x3e36c6['jquery']?(_0x3e36c6||_0x223f55)['find'](_0x3e2df9):this['constructor'](_0x3e36c6)['find'](_0x3e2df9);
if(_0x10444c[0x1]){
if(_0x3e36c6=_0x3e36c6 instanceof _0x2261f5?_0x3e36c6[0x0]:_0x3e36c6,_0x2261f5['merge'](this,_0x2261f5['parseHTML'](_0x10444c[0x1],_0x3e36c6&&_0x3e36c6['nodeType']?_0x3e36c6['ownerDocument']||_0x3e36c6:_0x166892,!0x0)),_0x2c276f['test'](_0x10444c[0x1])&&_0x2261f5['isPlainObject'](_0x3e36c6))for(_0x10444c in _0x3e36c6)_0x2261f5['isFunction'](this[_0x10444c])?this[_0x10444c](_0x3e36c6[_0x10444c]):this['attr'](_0x10444c,_0x3e36c6[_0x10444c]);
return this;

}return _0x56e72a=_0x166892['getElementById'](_0x10444c[0x2]),_0x56e72a&&(this[0x0]=_0x56e72a,this['length']=0x1),this;

}return _0x3e2df9['nodeType']?(this[0x0]=_0x3e2df9,this['length']=0x1,this):_0x2261f5['isFunction'](_0x3e2df9)?void 0x0!==_0x223f55['ready']?_0x223f55['ready'](_0x3e2df9):_0x3e2df9(_0x2261f5):_0x2261f5['makeArray'](_0x3e2df9,this);

})['prototype']=_0x2261f5['fn'];
_0x1c5e1f=_0x2261f5(_0x166892);
var _0x55e72b=/^(?:parents|prev(?:Until|All))/,_0x568d8f={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x2261f5['fn']['extend']({
'has':function(_0x3ec0f8){
var _0x5c831d=_0x2261f5(_0x3ec0f8,this),_0x2d3d12=_0x5c831d['length'];
return this['filter'](function(){
for(var _0x5461bd=0x0;
_0x5461bd<_0x2d3d12;
_0x5461bd++)if(_0x2261f5['contains'](this,_0x5c831d[_0x5461bd]))return!0x0;

});

},'closest':function(_0x15fba0,_0x570701){
var _0x57421e,_0x41a9f8=0x0,_0x21148f=this['length'],_0x253e9d=[],_0xde7e26='string'!=typeof _0x15fba0&&_0x2261f5(_0x15fba0);
if(!_0x2dae36['test'](_0x15fba0))for(;
_0x41a9f8<_0x21148f;
_0x41a9f8++)for(_0x57421e=this[_0x41a9f8];
_0x57421e&&_0x57421e!==_0x570701;
_0x57421e=_0x57421e['parentNode'])if(0xb>_0x57421e['nodeType']&&(_0xde7e26?-0x1<_0xde7e26['index'](_0x57421e):0x1===_0x57421e['nodeType']&&_0x2261f5['find']['matchesSelector'](_0x57421e,_0x15fba0))){
_0x253e9d['push'](_0x57421e);
break;

}return this['pushStack'](0x1<_0x253e9d['length']?_0x2261f5['uniqueSort'](_0x253e9d):_0x253e9d);

},'index':function(_0x119599){
return _0x119599?'string'==typeof _0x119599?_0x52de69['call'](_0x2261f5(_0x119599),this[0x0]):_0x52de69['call'](this,_0x119599['jquery']?_0x119599[0x0]:_0x119599):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x25d757,_0x57d260){
return this['pushStack'](_0x2261f5['uniqueSort'](_0x2261f5['merge'](this['get'](),_0x2261f5(_0x25d757,_0x57d260))));

},'addBack':function(_0x2ad874){
return this['add'](null==_0x2ad874?this['prevObject']:this['prevObject']['filter'](_0x2ad874));

}
});
_0x2261f5['each']({
'parent':function(_0x74ebfa){
return(_0x74ebfa=_0x74ebfa['parentNode'])&&0xb!==_0x74ebfa['nodeType']?_0x74ebfa:null;

},'parents':function(_0x577274){
return _0x42d540(_0x577274,'parentNode');

},'parentsUntil':function(_0x4bae95,_0x546dd8,_0x3a36d6){
return _0x42d540(_0x4bae95,'parentNode',_0x3a36d6);

},'next':function(_0x2205a7){
return _0x38e3ed(_0x2205a7,'nextSibling');

},'prev':function(_0x4d115d){
return _0x38e3ed(_0x4d115d,'previousSibling');

},'nextAll':function(_0x1180e5){
return _0x42d540(_0x1180e5,'nextSibling');

},'prevAll':function(_0xb8f92c){
return _0x42d540(_0xb8f92c,'previousSibling');

},'nextUntil':function(_0x171b2a,_0x251c6d,_0x3efd38){
return _0x42d540(_0x171b2a,'nextSibling',_0x3efd38);

},'prevUntil':function(_0x4770c4,_0x4f2c27,_0x2add0e){
return _0x42d540(_0x4770c4,'previousSibling',_0x2add0e);

},'siblings':function(_0x5bf1ce){
return _0x173112((_0x5bf1ce['parentNode']||{

})['firstChild'],_0x5bf1ce);

},'children':function(_0x32f2c1){
return _0x173112(_0x32f2c1['firstChild']);

},'contents':function(_0x1ff88e){
return _0x139876(_0x1ff88e,'iframe')?_0x1ff88e['contentDocument']:(_0x139876(_0x1ff88e,'template')&&(_0x1ff88e=_0x1ff88e['content']||_0x1ff88e),_0x2261f5['merge']([],_0x1ff88e['childNodes']));

}
},function(_0x527798,_0x286bbc){
_0x2261f5['fn'][_0x527798]=function(_0x3df8b2,_0x311ad4){
var _0x332ea5=_0x2261f5['map'](this,_0x286bbc,_0x3df8b2);
return'Until'!==_0x527798['slice'](-0x5)&&(_0x311ad4=_0x3df8b2),_0x311ad4&&'string'==typeof _0x311ad4&&(_0x332ea5=_0x2261f5['filter'](_0x311ad4,_0x332ea5)),0x1<this['length']&&(_0x568d8f[_0x527798]||_0x2261f5['uniqueSort'](_0x332ea5),_0x55e72b['test'](_0x527798)&&_0x332ea5['reverse']()),this['pushStack'](_0x332ea5);

};

});
var _0x1b7e00=/[^\x20\t\r\n\f]+/g;
_0x2261f5['Callbacks']=function(_0x3d29bb){
var _0xeb2b23;
if('string'==typeof _0x3d29bb){
var _0x27ff65={

};
_0xeb2b23=(_0x2261f5['each'](_0x3d29bb['match'](_0x1b7e00)||[],function(_0x31c38e,_0x3107d6){
_0x27ff65[_0x3107d6]=!0x0;

}),_0x27ff65);

}else _0xeb2b23=_0x2261f5['extend']({

},_0x3d29bb);
_0x3d29bb=_0xeb2b23;
var _0x8ad53,_0x593a65,_0x510f32,_0x1737ad,_0x289f49=[],_0x527608=[],_0x214df3=-0x1,_0xfa46ad=function(){
_0x1737ad=_0x1737ad||_0x3d29bb['once'];
for(_0x510f32=_0x8ad53=!0x0;
_0x527608['length'];
_0x214df3=-0x1)for(_0x593a65=_0x527608['shift']();
++_0x214df3<_0x289f49['length'];
)!0x1===_0x289f49[_0x214df3]['apply'](_0x593a65[0x0],_0x593a65[0x1])&&_0x3d29bb['stopOnFalse']&&(_0x214df3=_0x289f49['length'],_0x593a65=!0x1);
_0x3d29bb['memory']||(_0x593a65=!0x1);
_0x8ad53=!0x1;
_0x1737ad&&(_0x289f49=_0x593a65?[]:'');

},_0x3ec92c={
'add':function(){
return _0x289f49&&(_0x593a65&&!_0x8ad53&&(_0x214df3=_0x289f49['length']-0x1,_0x527608['push'](_0x593a65)),function _0x5e9e7a(_0x41ee6e){
_0x2261f5['each'](_0x41ee6e,function(_0x2b05c1,_0x585fd9){
_0x2261f5['isFunction'](_0x585fd9)?_0x3d29bb['unique']&&_0x3ec92c['has'](_0x585fd9)||_0x289f49['push'](_0x585fd9):_0x585fd9&&_0x585fd9['length']&&'string'!==_0x2261f5['type'](_0x585fd9)&&_0x5e9e7a(_0x585fd9);

});

}(arguments),_0x593a65&&!_0x8ad53&&_0xfa46ad()),this;

},'remove':function(){
return _0x2261f5['each'](arguments,function(_0xecd61b,_0x124780){
for(var _0x10b01f;
-0x1<(_0x10b01f=_0x2261f5['inArray'](_0x124780,_0x289f49,_0x10b01f));
)_0x289f49['splice'](_0x10b01f,0x1),_0x10b01f<=_0x214df3&&_0x214df3--;

}),this;

},'has':function(_0x7e51f8){
return _0x7e51f8?-0x1<_0x2261f5['inArray'](_0x7e51f8,_0x289f49):0x0<_0x289f49['length'];

},'empty':function(){
return _0x289f49&&(_0x289f49=[]),this;

},'disable':function(){
return _0x1737ad=_0x527608=[],_0x289f49=_0x593a65='',this;

},'disabled':function(){
return!_0x289f49;

},'lock':function(){
return _0x1737ad=_0x527608=[],_0x593a65||_0x8ad53||(_0x289f49=_0x593a65=''),this;

},'locked':function(){
return!!_0x1737ad;

},'fireWith':function(_0x141f20,_0x33c60e){
return _0x1737ad||(_0x33c60e=_0x33c60e||[],_0x33c60e=[_0x141f20,_0x33c60e['slice']?_0x33c60e['slice']():_0x33c60e],_0x527608['push'](_0x33c60e),_0x8ad53||_0xfa46ad()),this;

},'fire':function(){
return _0x3ec92c['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x510f32;

}
};
return _0x3ec92c;

};
_0x2261f5['extend']({
'Deferred':function(_0xb1bfb5){
var _0x3afe4b=[['notify','progress',_0x2261f5['Callbacks']('memory'),_0x2261f5['Callbacks']('memory'),0x2],['resolve','done',_0x2261f5['Callbacks']('once\x20memory'),_0x2261f5['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x2261f5['Callbacks']('once\x20memory'),_0x2261f5['Callbacks']('once\x20memory'),0x1,'rejected']],_0x48fef6='pending',_0x1d2660={
'state':function(){
return _0x48fef6;

},'always':function(){
return _0x53a05['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x11e1e6){
return _0x1d2660['then'](null,_0x11e1e6);

},'pipe':function(){
var _0x18190e=arguments;
return _0x2261f5['Deferred'](function(_0x270d47){
_0x2261f5['each'](_0x3afe4b,function(_0xccd6e0,_0x4cf7dd){
var _0x2accde=_0x2261f5['isFunction'](_0x18190e[_0x4cf7dd[0x4]])&&_0x18190e[_0x4cf7dd[0x4]];
_0x53a05[_0x4cf7dd[0x1]](function(){
var _0x1fdc70=_0x2accde&&_0x2accde['apply'](this,arguments);
_0x1fdc70&&_0x2261f5['isFunction'](_0x1fdc70['promise'])?_0x1fdc70['promise']()['progress'](_0x270d47['notify'])['done'](_0x270d47['resolve'])['fail'](_0x270d47['reject']):_0x270d47[_0x4cf7dd[0x0]+'With'](this,_0x2accde?[_0x1fdc70]:arguments);

});

});
_0x18190e=null;

})['promise']();

},'then':function(_0x58d374,_0x269b33,_0x2dcb40){
function _0x356b1d(_0x84cd87,_0x3ff711,_0x531e76,_0x2fcbca){
return function(){
var _0x482cdd=this,_0xb17ef9=arguments,_0x40d5bf=function(){
var _0x35db3c,_0x59719d;
if(!(_0x84cd87<_0x116e5e)){
if(_0x35db3c=_0x531e76['apply'](_0x482cdd,_0xb17ef9),_0x35db3c===_0x3ff711['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x59719d=_0x35db3c&&('object'==typeof _0x35db3c||'function'==typeof _0x35db3c)&&_0x35db3c['then'];
_0x2261f5['isFunction'](_0x59719d)?_0x2fcbca?_0x59719d['call'](_0x35db3c,_0x356b1d(_0x116e5e,_0x3ff711,_0x34105d,_0x2fcbca),_0x356b1d(_0x116e5e,_0x3ff711,_0x543d1a,_0x2fcbca)):(_0x116e5e++,_0x59719d['call'](_0x35db3c,_0x356b1d(_0x116e5e,_0x3ff711,_0x34105d,_0x2fcbca),_0x356b1d(_0x116e5e,_0x3ff711,_0x543d1a,_0x2fcbca),_0x356b1d(_0x116e5e,_0x3ff711,_0x34105d,_0x3ff711['notifyWith']))):(_0x531e76!==_0x34105d&&(_0x482cdd=void 0x0,_0xb17ef9=[_0x35db3c]),(_0x2fcbca||_0x3ff711['resolveWith'])(_0x482cdd,_0xb17ef9));

}
},_0x2aaa69=_0x2fcbca?_0x40d5bf:function(){
try{
_0x40d5bf();

}catch(_0x55ead3){
_0x2261f5['Deferred']['exceptionHook']&&_0x2261f5['Deferred']['exceptionHook'](_0x55ead3,_0x2aaa69['stackTrace']),_0x84cd87+0x1>=_0x116e5e&&(_0x531e76!==_0x543d1a&&(_0x482cdd=void 0x0,_0xb17ef9=[_0x55ead3]),_0x3ff711['rejectWith'](_0x482cdd,_0xb17ef9));

}
};
_0x84cd87?_0x2aaa69():(_0x2261f5['Deferred']['getStackHook']&&(_0x2aaa69['stackTrace']=_0x2261f5['Deferred']['getStackHook']()),_0x3a5a2b['setTimeout'](_0x2aaa69));

};

}var _0x116e5e=0x0;
return _0x2261f5['Deferred'](function(_0x440aa5){
_0x3afe4b[0x0][0x3]['add'](_0x356b1d(0x0,_0x440aa5,_0x2261f5['isFunction'](_0x2dcb40)?_0x2dcb40:_0x34105d,_0x440aa5['notifyWith']));
_0x3afe4b[0x1][0x3]['add'](_0x356b1d(0x0,_0x440aa5,_0x2261f5['isFunction'](_0x58d374)?_0x58d374:_0x34105d));
_0x3afe4b[0x2][0x3]['add'](_0x356b1d(0x0,_0x440aa5,_0x2261f5['isFunction'](_0x269b33)?_0x269b33:_0x543d1a));

})['promise']();

},'promise':function(_0x4fab42){
return null!=_0x4fab42?_0x2261f5['extend'](_0x4fab42,_0x1d2660):_0x1d2660;

}
},_0x53a05={

};
return _0x2261f5['each'](_0x3afe4b,function(_0x2a55d3,_0x433970){
var _0x272b2d=_0x433970[0x2],_0x1330b0=_0x433970[0x5];
_0x1d2660[_0x433970[0x1]]=_0x272b2d['add'];
_0x1330b0&&_0x272b2d['add'](function(){
_0x48fef6=_0x1330b0;

},_0x3afe4b[0x3-_0x2a55d3][0x2]['disable'],_0x3afe4b[0x0][0x2]['lock']);
_0x272b2d['add'](_0x433970[0x3]['fire']);
_0x53a05[_0x433970[0x0]]=function(){
return _0x53a05[_0x433970[0x0]+'With'](this===_0x53a05?void 0x0:this,arguments),this;

};
_0x53a05[_0x433970[0x0]+'With']=_0x272b2d['fireWith'];

}),_0x1d2660['promise'](_0x53a05),_0xb1bfb5&&_0xb1bfb5['call'](_0x53a05,_0x53a05),_0x53a05;

},'when':function(_0xc4308){
var _0xa8bbe=arguments['length'],_0x5c4e99=_0xa8bbe,_0x143665=Array(_0x5c4e99),_0x49bcca=_0x58ad06['call'](arguments),_0x851380=_0x2261f5['Deferred'](),_0x105826=function(_0x1f42e0){
return function(_0x374a9d){
_0x143665[_0x1f42e0]=this;
_0x49bcca[_0x1f42e0]=0x1<arguments['length']?_0x58ad06['call'](arguments):_0x374a9d;
--_0xa8bbe||_0x851380['resolveWith'](_0x143665,_0x49bcca);

};

};
if(0x1>=_0xa8bbe&&(_0x3182b4(_0xc4308,_0x851380['done'](_0x105826(_0x5c4e99))['resolve'],_0x851380['reject'],!_0xa8bbe),'pending'===_0x851380['state']()||_0x2261f5['isFunction'](_0x49bcca[_0x5c4e99]&&_0x49bcca[_0x5c4e99]['then'])))return _0x851380['then']();
for(;
_0x5c4e99--;
)_0x3182b4(_0x49bcca[_0x5c4e99],_0x105826(_0x5c4e99),_0x851380['reject']);
return _0x851380['promise']();

}
});
var _0x5656a8=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x2261f5['Deferred']['exceptionHook']=function(_0x26f356,_0x111665){
_0x3a5a2b['console']&&_0x3a5a2b['console']['warn']&&_0x26f356&&_0x5656a8['test'](_0x26f356['name'])&&_0x3a5a2b['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x26f356['message'],_0x26f356['stack'],_0x111665);

};
_0x2261f5['readyException']=function(_0x2b7d33){
_0x3a5a2b['setTimeout'](function(){
throw _0x2b7d33;

});

};
var _0x3b4a84=_0x2261f5['Deferred']();
_0x2261f5['fn']['ready']=function(_0x18a6cb){
return _0x3b4a84['then'](_0x18a6cb)['catch'](function(_0x2acf85){
_0x2261f5['readyException'](_0x2acf85);

}),this;

};
_0x2261f5['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x220802){
(!0x0===_0x220802?--_0x2261f5['readyWait']:_0x2261f5['isReady'])||(_0x2261f5['isReady']=!0x0,!0x0!==_0x220802&&0x0<--_0x2261f5['readyWait']||_0x3b4a84['resolveWith'](_0x166892,[_0x2261f5]));

}
});
_0x2261f5['ready']['then']=_0x3b4a84['then'];
'complete'===_0x166892['readyState']||'loading'!==_0x166892['readyState']&&!_0x166892['documentElement']['doScroll']?_0x3a5a2b['setTimeout'](_0x2261f5['ready']):(_0x166892['addEventListener']('DOMContentLoaded',_0xea6019),_0x3a5a2b['addEventListener']('load',_0xea6019));
var _0x5dfdda=function(_0x3dea16,_0x428b68,_0x59d70e,_0x1bcda4,_0x482d51,_0x4d4328,_0x2b622d){
var _0x14421c=0x0,_0x501c8c=_0x3dea16['length'],_0x22f87d=null==_0x59d70e;
if('object'===_0x2261f5['type'](_0x59d70e))for(_0x14421c in(_0x482d51=!0x0,_0x59d70e))_0x5dfdda(_0x3dea16,_0x428b68,_0x14421c,_0x59d70e[_0x14421c],!0x0,_0x4d4328,_0x2b622d);
else if(void 0x0!==_0x1bcda4&&(_0x482d51=!0x0,_0x2261f5['isFunction'](_0x1bcda4)||(_0x2b622d=!0x0),_0x22f87d&&(_0x2b622d?(_0x428b68['call'](_0x3dea16,_0x1bcda4),_0x428b68=null):(_0x22f87d=_0x428b68,_0x428b68=function(_0x49ddaa,_0x148f6b,_0x1fa721){
return _0x22f87d['call'](_0x2261f5(_0x49ddaa),_0x1fa721);

})),_0x428b68))for(;
_0x14421c<_0x501c8c;
_0x14421c++)_0x428b68(_0x3dea16[_0x14421c],_0x59d70e,_0x2b622d?_0x1bcda4:_0x1bcda4['call'](_0x3dea16[_0x14421c],_0x14421c,_0x428b68(_0x3dea16[_0x14421c],_0x59d70e)));
return _0x482d51?_0x3dea16:_0x22f87d?_0x428b68['call'](_0x3dea16):_0x501c8c?_0x428b68(_0x3dea16[0x0],_0x59d70e):_0x4d4328;

},_0x1af695=function(_0x161563){
return 0x1===_0x161563['nodeType']||0x9===_0x161563['nodeType']||!+_0x161563['nodeType'];

};
_0x5d471d['uid']=0x1;
_0x5d471d['prototype']={
'cache':function(_0x5b94ea){
var _0x3b8ded=_0x5b94ea[this['expando']];
return _0x3b8ded||(_0x3b8ded={

},_0x1af695(_0x5b94ea)&&(_0x5b94ea['nodeType']?_0x5b94ea[this['expando']]=_0x3b8ded:Object['defineProperty'](_0x5b94ea,this['expando'],{
'value':_0x3b8ded,'configurable':!0x0
}))),_0x3b8ded;

},'set':function(_0x89a7f3,_0x40b042,_0x5f96b4){
var _0x5e2bc9;
_0x89a7f3=this['cache'](_0x89a7f3);
if('string'==typeof _0x40b042)_0x89a7f3[_0x2261f5['camelCase'](_0x40b042)]=_0x5f96b4;
else for(_0x5e2bc9 in _0x40b042)_0x89a7f3[_0x2261f5['camelCase'](_0x5e2bc9)]=_0x40b042[_0x5e2bc9];
return _0x89a7f3;

},'get':function(_0x47b8ff,_0x4089d6){
return void 0x0===_0x4089d6?this['cache'](_0x47b8ff):_0x47b8ff[this['expando']]&&_0x47b8ff[this['expando']][_0x2261f5['camelCase'](_0x4089d6)];

},'access':function(_0x42c240,_0x23adac,_0x3e1948){
return void 0x0===_0x23adac||_0x23adac&&'string'==typeof _0x23adac&&void 0x0===_0x3e1948?this['get'](_0x42c240,_0x23adac):(this['set'](_0x42c240,_0x23adac,_0x3e1948),void 0x0!==_0x3e1948?_0x3e1948:_0x23adac);

},'remove':function(_0x260fde,_0xc7ca60){
var _0x10d339,_0x4e496b=_0x260fde[this['expando']];
if(void 0x0!==_0x4e496b){
if(void 0x0!==_0xc7ca60){
Array['isArray'](_0xc7ca60)?_0xc7ca60=_0xc7ca60['map'](_0x2261f5['camelCase']):(_0xc7ca60=_0x2261f5['camelCase'](_0xc7ca60),_0xc7ca60=_0xc7ca60 in _0x4e496b?[_0xc7ca60]:_0xc7ca60['match'](_0x1b7e00)||[]);
for(_0x10d339=_0xc7ca60['length'];
_0x10d339--;
)delete _0x4e496b[_0xc7ca60[_0x10d339]];

}(void 0x0===_0xc7ca60||_0x2261f5['isEmptyObject'](_0x4e496b))&&(_0x260fde['nodeType']?_0x260fde[this['expando']]=void 0x0:delete _0x260fde[this['expando']]);

}
},'hasData':function(_0x804dc4){
_0x804dc4=_0x804dc4[this['expando']];
return void 0x0!==_0x804dc4&&!_0x2261f5['isEmptyObject'](_0x804dc4);

}
};
var _0x1970ff=new _0x5d471d(),_0x45158a=new _0x5d471d(),_0x5a9728=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x4e3c97=/[A-Z]/g;
_0x2261f5['extend']({
'hasData':function(_0x1c8fee){
return _0x45158a['hasData'](_0x1c8fee)||_0x1970ff['hasData'](_0x1c8fee);

},'data':function(_0x566d21,_0x1ae408,_0xe3227d){
return _0x45158a['access'](_0x566d21,_0x1ae408,_0xe3227d);

},'removeData':function(_0x224b5c,_0x4fabdc){
_0x45158a['remove'](_0x224b5c,_0x4fabdc);

},'_data':function(_0x209baa,_0x3a5edb,_0x208264){
return _0x1970ff['access'](_0x209baa,_0x3a5edb,_0x208264);

},'_removeData':function(_0x5873fa,_0x1bc81b){
_0x1970ff['remove'](_0x5873fa,_0x1bc81b);

}
});
_0x2261f5['fn']['extend']({
'data':function(_0x3b7627,_0x156d2a){
var _0x37f4f6,_0x5c0269,_0x474349,_0x489ef6=this[0x0],_0x95aca6=_0x489ef6&&_0x489ef6['attributes'];
if(void 0x0===_0x3b7627){
if(this['length']&&(_0x474349=_0x45158a['get'](_0x489ef6),0x1===_0x489ef6['nodeType']&&!_0x1970ff['get'](_0x489ef6,'hasDataAttrs'))){
for(_0x37f4f6=_0x95aca6['length'];
_0x37f4f6--;
)_0x95aca6[_0x37f4f6]&&(_0x5c0269=_0x95aca6[_0x37f4f6]['name'],0x0===_0x5c0269['indexOf']('data-')&&(_0x5c0269=_0x2261f5['camelCase'](_0x5c0269['slice'](0x5)),_0x82c0a5(_0x489ef6,_0x5c0269,_0x474349[_0x5c0269])));
_0x1970ff['set'](_0x489ef6,'hasDataAttrs',!0x0);

}return _0x474349;

}return'object'==typeof _0x3b7627?this['each'](function(){
_0x45158a['set'](this,_0x3b7627);

}):_0x5dfdda(this,function(_0x4ccf2b){
var _0x5e5fcf;
if(_0x489ef6&&void 0x0===_0x4ccf2b){
if((_0x5e5fcf=_0x45158a['get'](_0x489ef6,_0x3b7627),void 0x0!==_0x5e5fcf)||(_0x5e5fcf=_0x82c0a5(_0x489ef6,_0x3b7627),void 0x0!==_0x5e5fcf))return _0x5e5fcf;

}else this['each'](function(){
_0x45158a['set'](this,_0x3b7627,_0x4ccf2b);

});

},null,_0x156d2a,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x565953){
return this['each'](function(){
_0x45158a['remove'](this,_0x565953);

});

}
});
_0x2261f5['extend']({
'queue':function(_0x130a02,_0x41f548,_0x330c74){
var _0x35c684;
if(_0x130a02)return _0x41f548=(_0x41f548||'fx')+'queue',_0x35c684=_0x1970ff['get'](_0x130a02,_0x41f548),_0x330c74&&(!_0x35c684||Array['isArray'](_0x330c74)?_0x35c684=_0x1970ff['access'](_0x130a02,_0x41f548,_0x2261f5['makeArray'](_0x330c74)):_0x35c684['push'](_0x330c74)),_0x35c684||[];

},'dequeue':function(_0x102a46,_0x11328b){
_0x11328b=_0x11328b||'fx';
var _0x7d6fff=_0x2261f5['queue'](_0x102a46,_0x11328b),_0xe0a00c=_0x7d6fff['length'],_0xe13edc=_0x7d6fff['shift'](),_0x2809bd=_0x2261f5['_queueHooks'](_0x102a46,_0x11328b),_0x439e8e=function(){
_0x2261f5['dequeue'](_0x102a46,_0x11328b);

};
'inprogress'===_0xe13edc&&(_0xe13edc=_0x7d6fff['shift'](),_0xe0a00c--);
_0xe13edc&&('fx'===_0x11328b&&_0x7d6fff['unshift']('inprogress'),delete _0x2809bd['stop'],_0xe13edc['call'](_0x102a46,_0x439e8e,_0x2809bd));
!_0xe0a00c&&_0x2809bd&&_0x2809bd['empty']['fire']();

},'_queueHooks':function(_0x545e05,_0x3611ec){
var _0x3ff25d=_0x3611ec+'queueHooks';
return _0x1970ff['get'](_0x545e05,_0x3ff25d)||_0x1970ff['access'](_0x545e05,_0x3ff25d,{
'empty':_0x2261f5['Callbacks']('once\x20memory')['add'](function(){
_0x1970ff['remove'](_0x545e05,[_0x3611ec+'queue',_0x3ff25d]);

})
});

}
});
_0x2261f5['fn']['extend']({
'queue':function(_0x363146,_0x550685){
var _0x2490d5=0x2;
return'string'!=typeof _0x363146&&(_0x550685=_0x363146,_0x363146='fx',_0x2490d5--),arguments['length']<_0x2490d5?_0x2261f5['queue'](this[0x0],_0x363146):void 0x0===_0x550685?this:this['each'](function(){
var _0x5194c0=_0x2261f5['queue'](this,_0x363146,_0x550685);
_0x2261f5['_queueHooks'](this,_0x363146);
'fx'===_0x363146&&'inprogress'!==_0x5194c0[0x0]&&_0x2261f5['dequeue'](this,_0x363146);

});

},'dequeue':function(_0x1abc37){
return this['each'](function(){
_0x2261f5['dequeue'](this,_0x1abc37);

});

},'clearQueue':function(_0x3099b6){
return this['queue'](_0x3099b6||'fx',[]);

},'promise':function(_0x1da67b,_0x3a45aa){
var _0x162a7c,_0x1c8781=0x1,_0x168458=_0x2261f5['Deferred'](),_0x2ec587=this,_0xa50f3e=this['length'],_0x38c143=function(){
--_0x1c8781||_0x168458['resolveWith'](_0x2ec587,[_0x2ec587]);

};
'string'!=typeof _0x1da67b&&(_0x3a45aa=_0x1da67b,_0x1da67b=void 0x0);
for(_0x1da67b=_0x1da67b||'fx';
_0xa50f3e--;
)(_0x162a7c=_0x1970ff['get'](_0x2ec587[_0xa50f3e],_0x1da67b+'queueHooks'))&&_0x162a7c['empty']&&(_0x1c8781++,_0x162a7c['empty']['add'](_0x38c143));
return _0x38c143(),_0x168458['promise'](_0x3a45aa);

}
});
var _0x548918=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x6f0dd7=RegExp('^(?:([+-])=|)('+_0x548918+')([a-z%]*)$','i'),_0x38667f=['Top','Right','Bottom','Left'],_0x37819a=function(_0xe40f7f,_0x2219cb){
return _0xe40f7f=_0x2219cb||_0xe40f7f,'none'===_0xe40f7f['style']['display']||''===_0xe40f7f['style']['display']&&_0x2261f5['contains'](_0xe40f7f['ownerDocument'],_0xe40f7f)&&'none'===_0x2261f5['css'](_0xe40f7f,'display');

},_0x4e8bb1=function(_0x3d3c6d,_0x420a76,_0x1b817f,_0x839ab8){
var _0xa54059,_0x5de165={

};
for(_0xa54059 in _0x420a76)_0x5de165[_0xa54059]=_0x3d3c6d['style'][_0xa54059],_0x3d3c6d['style'][_0xa54059]=_0x420a76[_0xa54059];
_0x1b817f=_0x1b817f['apply'](_0x3d3c6d,_0x839ab8||[]);
for(_0xa54059 in _0x420a76)_0x3d3c6d['style'][_0xa54059]=_0x5de165[_0xa54059];
return _0x1b817f;

},_0x2a8ee2={

};
_0x2261f5['fn']['extend']({
'show':function(){
return _0x335aa6(this,!0x0);

},'hide':function(){
return _0x335aa6(this);

},'toggle':function(_0xda8b12){
return'boolean'==typeof _0xda8b12?_0xda8b12?this['show']():this['hide']():this['each'](function(){
_0x37819a(this)?_0x2261f5(this)['show']():_0x2261f5(this)['hide']();

});

}
});
var _0x9a2f0=/^(?:checkbox|radio)$/i,_0x41b578=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x49dcc1=/^$|\/(?:java|ecma)script/i,_0x49dfac={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x49dfac['optgroup']=_0x49dfac['option'];
_0x49dfac['tbody']=_0x49dfac['tfoot']=_0x49dfac['colgroup']=_0x49dfac['caption']=_0x49dfac['thead'];
_0x49dfac['th']=_0x49dfac['td'];
var _0x56aff5=/<|&#?\w+;
/,_0x7c36ad=_0x166892['createDocumentFragment']()['appendChild'](_0x166892['createElement']('div')),_0x5d92bb=_0x166892['createElement']('input');
_0x5d92bb['setAttribute']('type','radio');
_0x5d92bb['setAttribute']('checked','checked');
_0x5d92bb['setAttribute']('name','t');
_0x7c36ad['appendChild'](_0x5d92bb);
_0x1586ea['checkClone']=_0x7c36ad['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x7c36ad['innerHTML']='<textarea>x</textarea>';
_0x1586ea['noCloneChecked']=!!_0x7c36ad['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x351365=_0x166892['documentElement'],_0x163ddb=/^key/,_0x6320c2=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x45aee4=/^([^.]*)(?:\.(.+)|)/;
_0x2261f5['event']={
'global':{

},'add':function(_0xbc0e82,_0x5be277,_0x11e357,_0x5149ff,_0x310e2c){
var _0x2074cc,_0xaf2a99,_0xcc6bf9,_0x303cf5,_0x3bc242,_0x8485c2,_0x44b336,_0xccc1db,_0x21b1eb,_0x96946;
if(_0x3bc242=_0x1970ff['get'](_0xbc0e82)){
_0x11e357['handler']&&(_0x2074cc=_0x11e357,_0x11e357=_0x2074cc['handler'],_0x310e2c=_0x2074cc['selector']);
_0x310e2c&&_0x2261f5['find']['matchesSelector'](_0x351365,_0x310e2c);
_0x11e357['guid']||(_0x11e357['guid']=_0x2261f5['guid']++);
(_0x303cf5=_0x3bc242['events'])||(_0x303cf5=_0x3bc242['events']={

});
(_0xaf2a99=_0x3bc242['handle'])||(_0xaf2a99=_0x3bc242['handle']=function(_0x55d1b6){
return'undefined'!=typeof _0x2261f5&&_0x2261f5['event']['triggered']!==_0x55d1b6['type']?_0x2261f5['event']['dispatch']['apply'](_0xbc0e82,arguments):void 0x0;

});
_0x5be277=(_0x5be277||'')['match'](_0x1b7e00)||[''];
for(_0x3bc242=_0x5be277['length'];
_0x3bc242--;
)_0xcc6bf9=_0x45aee4['exec'](_0x5be277[_0x3bc242])||[],_0x21b1eb=_0x96946=_0xcc6bf9[0x1],_0xcc6bf9=(_0xcc6bf9[0x2]||'')['split']('.')['sort'](),_0x21b1eb&&(_0x44b336=_0x2261f5['event']['special'][_0x21b1eb]||{

},_0x21b1eb=(_0x310e2c?_0x44b336['delegateType']:_0x44b336['bindType'])||_0x21b1eb,_0x44b336=_0x2261f5['event']['special'][_0x21b1eb]||{

},_0x8485c2=_0x2261f5['extend']({
'type':_0x21b1eb,'origType':_0x96946,'data':_0x5149ff,'handler':_0x11e357,'guid':_0x11e357['guid'],'selector':_0x310e2c,'needsContext':_0x310e2c&&_0x2261f5['expr']['match']['needsContext']['test'](_0x310e2c),'namespace':_0xcc6bf9['join']('.')
},_0x2074cc),(_0xccc1db=_0x303cf5[_0x21b1eb])||(_0xccc1db=_0x303cf5[_0x21b1eb]=[],_0xccc1db['delegateCount']=0x0,_0x44b336['setup']&&!0x1!==_0x44b336['setup']['call'](_0xbc0e82,_0x5149ff,_0xcc6bf9,_0xaf2a99)||_0xbc0e82['addEventListener']&&_0xbc0e82['addEventListener'](_0x21b1eb,_0xaf2a99)),_0x44b336['add']&&(_0x44b336['add']['call'](_0xbc0e82,_0x8485c2),_0x8485c2['handler']['guid']||(_0x8485c2['handler']['guid']=_0x11e357['guid'])),_0x310e2c?_0xccc1db['splice'](_0xccc1db['delegateCount']++,0x0,_0x8485c2):_0xccc1db['push'](_0x8485c2),_0x2261f5['event']['global'][_0x21b1eb]=!0x0);

}
},'remove':function(_0x338151,_0x4008b6,_0x347fc2,_0x3b88a5,_0x45ea66){
var _0x5b03de,_0x4bb3cf,_0x5a0e32,_0x2d209f,_0xe5054f,_0x58f653,_0x38fcb0,_0x1c576e,_0x13b2b9,_0x281414,_0xf433cd,_0x2d8bde=_0x1970ff['hasData'](_0x338151)&&_0x1970ff['get'](_0x338151);
if(_0x2d8bde&&(_0x2d209f=_0x2d8bde['events'])){
_0x4008b6=(_0x4008b6||'')['match'](_0x1b7e00)||[''];
for(_0xe5054f=_0x4008b6['length'];
_0xe5054f--;
)if(_0x5a0e32=_0x45aee4['exec'](_0x4008b6[_0xe5054f])||[],_0x13b2b9=_0xf433cd=_0x5a0e32[0x1],_0x281414=(_0x5a0e32[0x2]||'')['split']('.')['sort'](),_0x13b2b9){
_0x38fcb0=_0x2261f5['event']['special'][_0x13b2b9]||{

};
_0x13b2b9=(_0x3b88a5?_0x38fcb0['delegateType']:_0x38fcb0['bindType'])||_0x13b2b9;
_0x1c576e=_0x2d209f[_0x13b2b9]||[];
_0x5a0e32=_0x5a0e32[0x2]&&RegExp('(^|\x5c.)'+_0x281414['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x4bb3cf=_0x5b03de=_0x1c576e['length'];
_0x5b03de--;
)_0x58f653=_0x1c576e[_0x5b03de],!_0x45ea66&&_0xf433cd!==_0x58f653['origType']||_0x347fc2&&_0x347fc2['guid']!==_0x58f653['guid']||_0x5a0e32&&!_0x5a0e32['test'](_0x58f653['namespace'])||_0x3b88a5&&_0x3b88a5!==_0x58f653['selector']&&('**'!==_0x3b88a5||!_0x58f653['selector'])||(_0x1c576e['splice'](_0x5b03de,0x1),_0x58f653['selector']&&_0x1c576e['delegateCount']--,_0x38fcb0['remove']&&_0x38fcb0['remove']['call'](_0x338151,_0x58f653));
_0x4bb3cf&&!_0x1c576e['length']&&(_0x38fcb0['teardown']&&!0x1!==_0x38fcb0['teardown']['call'](_0x338151,_0x281414,_0x2d8bde['handle'])||_0x2261f5['removeEvent'](_0x338151,_0x13b2b9,_0x2d8bde['handle']),delete _0x2d209f[_0x13b2b9]);

}else for(_0x13b2b9 in _0x2d209f)_0x2261f5['event']['remove'](_0x338151,_0x13b2b9+_0x4008b6[_0xe5054f],_0x347fc2,_0x3b88a5,!0x0);
_0x2261f5['isEmptyObject'](_0x2d209f)&&_0x1970ff['remove'](_0x338151,'handle\x20events');

}
},'dispatch':function(_0x2641a9){
var _0x34b8b7=_0x2261f5['event']['fix'](_0x2641a9),_0x4d2ab8,_0x58f8d0,_0x48dd5b,_0x560fd8,_0x12d5db,_0x2204e2,_0x45c555=Array(arguments['length']);
_0x58f8d0=(_0x1970ff['get'](this,'events')||{

})[_0x34b8b7['type']]||[];
var _0x5b1afb=_0x2261f5['event']['special'][_0x34b8b7['type']]||{

};
_0x45c555[0x0]=_0x34b8b7;
for(_0x4d2ab8=0x1;
_0x4d2ab8<arguments['length'];
_0x4d2ab8++)_0x45c555[_0x4d2ab8]=arguments[_0x4d2ab8];
if(_0x34b8b7['delegateTarget']=this,!_0x5b1afb['preDispatch']||!0x1!==_0x5b1afb['preDispatch']['call'](this,_0x34b8b7)){
_0x2204e2=_0x2261f5['event']['handlers']['call'](this,_0x34b8b7,_0x58f8d0);
for(_0x4d2ab8=0x0;
(_0x560fd8=_0x2204e2[_0x4d2ab8++])&&!_0x34b8b7['isPropagationStopped']();
){
_0x34b8b7['currentTarget']=_0x560fd8['elem'];
for(_0x58f8d0=0x0;
(_0x12d5db=_0x560fd8['handlers'][_0x58f8d0++])&&!_0x34b8b7['isImmediatePropagationStopped']();
)_0x34b8b7['rnamespace']&&!_0x34b8b7['rnamespace']['test'](_0x12d5db['namespace'])||(_0x34b8b7['handleObj']=_0x12d5db,_0x34b8b7['data']=_0x12d5db['data'],_0x48dd5b=((_0x2261f5['event']['special'][_0x12d5db['origType']]||{

})['handle']||_0x12d5db['handler'])['apply'](_0x560fd8['elem'],_0x45c555),void 0x0!==_0x48dd5b&&!0x1===(_0x34b8b7['result']=_0x48dd5b)&&(_0x34b8b7['preventDefault'](),_0x34b8b7['stopPropagation']()));

}return _0x5b1afb['postDispatch']&&_0x5b1afb['postDispatch']['call'](this,_0x34b8b7),_0x34b8b7['result'];

}
},'handlers':function(_0x24f1fb,_0x52117e){
var _0x3b5658,_0x3276f8,_0x5d42c1,_0x3caae1,_0x10f66b,_0xea02eb=[],_0x3b2596=_0x52117e['delegateCount'],_0x34fcc2=_0x24f1fb['target'];
if(_0x3b2596&&_0x34fcc2['nodeType']&&!('click'===_0x24f1fb['type']&&0x1<=_0x24f1fb['button']))for(;
_0x34fcc2!==this;
_0x34fcc2=_0x34fcc2['parentNode']||this)if(0x1===_0x34fcc2['nodeType']&&('click'!==_0x24f1fb['type']||!0x0!==_0x34fcc2['disabled'])){
_0x3caae1=[];
_0x10f66b={

};
for(_0x3b5658=0x0;
_0x3b5658<_0x3b2596;
_0x3b5658++)_0x3276f8=_0x52117e[_0x3b5658],_0x5d42c1=_0x3276f8['selector']+'\x20',void 0x0===_0x10f66b[_0x5d42c1]&&(_0x10f66b[_0x5d42c1]=_0x3276f8['needsContext']?-0x1<_0x2261f5(_0x5d42c1,this)['index'](_0x34fcc2):_0x2261f5['find'](_0x5d42c1,this,null,[_0x34fcc2])['length']),_0x10f66b[_0x5d42c1]&&_0x3caae1['push'](_0x3276f8);
_0x3caae1['length']&&_0xea02eb['push']({
'elem':_0x34fcc2,'handlers':_0x3caae1
});

}return _0x34fcc2=this,_0x3b2596<_0x52117e['length']&&_0xea02eb['push']({
'elem':_0x34fcc2,'handlers':_0x52117e['slice'](_0x3b2596)
}),_0xea02eb;

},'addProp':function(_0x5de4c3,_0xaeba41){
Object['defineProperty'](_0x2261f5['Event']['prototype'],_0x5de4c3,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x2261f5['isFunction'](_0xaeba41)?function(){
if(this['originalEvent'])return _0xaeba41(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x5de4c3];

},'set':function(_0x112754){
Object['defineProperty'](this,_0x5de4c3,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x112754
});

}
});

},'fix':function(_0x273e5c){
return _0x273e5c[_0x2261f5['expando']]?_0x273e5c:new _0x2261f5['Event'](_0x273e5c);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x3d20bf()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x3d20bf()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x139876(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x3f3edf){
return _0x139876(_0x3f3edf['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x274d39){
void 0x0!==_0x274d39['result']&&_0x274d39['originalEvent']&&(_0x274d39['originalEvent']['returnValue']=_0x274d39['result']);

}
}
}
};
_0x2261f5['removeEvent']=function(_0xb06647,_0x2770a2,_0x13027f){
_0xb06647['removeEventListener']&&_0xb06647['removeEventListener'](_0x2770a2,_0x13027f);

};
_0x2261f5['Event']=function(_0x46663d,_0x4c2ef4){
return this instanceof _0x2261f5['Event']?(_0x46663d&&_0x46663d['type']?(this['originalEvent']=_0x46663d,this['type']=_0x46663d['type'],this['isDefaultPrevented']=_0x46663d['defaultPrevented']||void 0x0===_0x46663d['defaultPrevented']&&!0x1===_0x46663d['returnValue']?_0x42d01f:_0x4e9a00,this['target']=_0x46663d['target']&&0x3===_0x46663d['target']['nodeType']?_0x46663d['target']['parentNode']:_0x46663d['target'],this['currentTarget']=_0x46663d['currentTarget'],this['relatedTarget']=_0x46663d['relatedTarget']):this['type']=_0x46663d,_0x4c2ef4&&_0x2261f5['extend'](this,_0x4c2ef4),this['timeStamp']=_0x46663d&&_0x46663d['timeStamp']||_0x2261f5['now'](),void(this[_0x2261f5['expando']]=!0x0)):new _0x2261f5['Event'](_0x46663d,_0x4c2ef4);

};
_0x2261f5['Event']['prototype']={
'constructor':_0x2261f5['Event'],'isDefaultPrevented':_0x4e9a00,'isPropagationStopped':_0x4e9a00,'isImmediatePropagationStopped':_0x4e9a00,'isSimulated':!0x1,'preventDefault':function(){
var _0x221ea9=this['originalEvent'];
this['isDefaultPrevented']=_0x42d01f;
_0x221ea9&&!this['isSimulated']&&_0x221ea9['preventDefault']();

},'stopPropagation':function(){
var _0x330c15=this['originalEvent'];
this['isPropagationStopped']=_0x42d01f;
_0x330c15&&!this['isSimulated']&&_0x330c15['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x415680=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x42d01f;
_0x415680&&!this['isSimulated']&&_0x415680['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x2261f5['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x2630a3){
var _0x228a70=_0x2630a3['button'];
return null==_0x2630a3['which']&&_0x163ddb['test'](_0x2630a3['type'])?null!=_0x2630a3['charCode']?_0x2630a3['charCode']:_0x2630a3['keyCode']:!_0x2630a3['which']&&void 0x0!==_0x228a70&&_0x6320c2['test'](_0x2630a3['type'])?0x1&_0x228a70?0x1:0x2&_0x228a70?0x3:0x4&_0x228a70?0x2:0x0:_0x2630a3['which'];

}
},_0x2261f5['event']['addProp']);
_0x2261f5['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x26405a,_0x3a9a2f){
_0x2261f5['event']['special'][_0x26405a]={
'delegateType':_0x3a9a2f,'bindType':_0x3a9a2f,'handle':function(_0x1221b5){
var _0x21e994,_0x3fd2c9=_0x1221b5['relatedTarget'],_0x4b336c=_0x1221b5['handleObj'];
return _0x3fd2c9&&(_0x3fd2c9===this||_0x2261f5['contains'](this,_0x3fd2c9))||(_0x1221b5['type']=_0x4b336c['origType'],_0x21e994=_0x4b336c['handler']['apply'](this,arguments),_0x1221b5['type']=_0x3a9a2f),_0x21e994;

}
};

});
_0x2261f5['fn']['extend']({
'on':function(_0x2e32a0,_0x24b571,_0x25c46b,_0x7d8989){
return _0x2dd115(this,_0x2e32a0,_0x24b571,_0x25c46b,_0x7d8989);

},'one':function(_0x8fad79,_0x4c2685,_0x393d91,_0x4cf113){
return _0x2dd115(this,_0x8fad79,_0x4c2685,_0x393d91,_0x4cf113,0x1);

},'off':function(_0x5ce171,_0x26d8a1,_0x112f92){
var _0x56909a,_0x36306c;
if(_0x5ce171&&_0x5ce171['preventDefault']&&_0x5ce171['handleObj'])return _0x56909a=_0x5ce171['handleObj'],_0x2261f5(_0x5ce171['delegateTarget'])['off'](_0x56909a['namespace']?_0x56909a['origType']+'.'+_0x56909a['namespace']:_0x56909a['origType'],_0x56909a['selector'],_0x56909a['handler']),this;
if('object'==typeof _0x5ce171){
for(_0x36306c in _0x5ce171)this['off'](_0x36306c,_0x26d8a1,_0x5ce171[_0x36306c]);
return this;

}return!0x1!==_0x26d8a1&&'function'!=typeof _0x26d8a1||(_0x112f92=_0x26d8a1,_0x26d8a1=void 0x0),!0x1===_0x112f92&&(_0x112f92=_0x4e9a00),this['each'](function(){
_0x2261f5['event']['remove'](this,_0x5ce171,_0x112f92,_0x26d8a1);

});

}
});
var _0x59e88a=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x336e09=/<script|<style|<link/i,_0x4e603d=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x211537=/^true\/(.*)/,_0x3dbeb0=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x2261f5['extend']({
'htmlPrefilter':function(_0x518dd5){
return _0x518dd5['replace'](_0x59e88a,'<$1></$2>');

},'clone':function(_0x184ffe,_0x137745,_0x58a141){
var _0x14fec4,_0x79fccc,_0x1d408e,_0x2eb7e8,_0x2cf1cd=_0x184ffe['cloneNode'](!0x0),_0x5809fb=_0x2261f5['contains'](_0x184ffe['ownerDocument'],_0x184ffe);
if(!_0x1586ea['noCloneChecked']&&!(0x1!==_0x184ffe['nodeType']&&0xb!==_0x184ffe['nodeType']||_0x2261f5['isXMLDoc'](_0x184ffe))){
_0x2eb7e8=_0x2b968d(_0x2cf1cd);
_0x1d408e=_0x2b968d(_0x184ffe);
_0x14fec4=0x0;
for(_0x79fccc=_0x1d408e['length'];
_0x14fec4<_0x79fccc;
_0x14fec4++){
var _0x3061bb=_0x1d408e[_0x14fec4],_0x46094c=_0x2eb7e8[_0x14fec4],_0x3343bb=_0x46094c['nodeName']['toLowerCase']();
'input'===_0x3343bb&&_0x9a2f0['test'](_0x3061bb['type'])?_0x46094c['checked']=_0x3061bb['checked']:'input'!==_0x3343bb&&'textarea'!==_0x3343bb||(_0x46094c['defaultValue']=_0x3061bb['defaultValue']);

}
}if(_0x137745)if(_0x58a141){
_0x1d408e=_0x1d408e||_0x2b968d(_0x184ffe);
_0x2eb7e8=_0x2eb7e8||_0x2b968d(_0x2cf1cd);
_0x14fec4=0x0;
for(_0x79fccc=_0x1d408e['length'];
_0x14fec4<_0x79fccc;
_0x14fec4++)_0x9c695b(_0x1d408e[_0x14fec4],_0x2eb7e8[_0x14fec4]);

}else _0x9c695b(_0x184ffe,_0x2cf1cd);
return _0x2eb7e8=_0x2b968d(_0x2cf1cd,'script'),0x0<_0x2eb7e8['length']&&_0x30e5c5(_0x2eb7e8,!_0x5809fb&&_0x2b968d(_0x184ffe,'script')),_0x2cf1cd;

},'cleanData':function(_0x155b9f){
for(var _0x24a3a7,_0x5f52b8,_0x1358d7,_0xd1d16a=_0x2261f5['event']['special'],_0x423972=0x0;
void 0x0!==(_0x5f52b8=_0x155b9f[_0x423972]);
_0x423972++)if(_0x1af695(_0x5f52b8)){
if(_0x24a3a7=_0x5f52b8[_0x1970ff['expando']]){
if(_0x24a3a7['events'])for(_0x1358d7 in _0x24a3a7['events'])_0xd1d16a[_0x1358d7]?_0x2261f5['event']['remove'](_0x5f52b8,_0x1358d7):_0x2261f5['removeEvent'](_0x5f52b8,_0x1358d7,_0x24a3a7['handle']);
_0x5f52b8[_0x1970ff['expando']]=void 0x0;

}_0x5f52b8[_0x45158a['expando']]&&(_0x5f52b8[_0x45158a['expando']]=void 0x0);

}
}
});
_0x2261f5['fn']['extend']({
'detach':function(_0x418919){
return _0x3ad554(this,_0x418919,!0x0);

},'remove':function(_0x16018b){
return _0x3ad554(this,_0x16018b);

},'text':function(_0x4c93e2){
return _0x5dfdda(this,function(_0xc9395f){
return void 0x0===_0xc9395f?_0x2261f5['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0xc9395f);

});

},null,_0x4c93e2,arguments['length']);

},'append':function(){
return _0x558960(this,arguments,function(_0x5c1c64){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x246927(this,_0x5c1c64)['appendChild'](_0x5c1c64);

});

},'prepend':function(){
return _0x558960(this,arguments,function(_0x19466f){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x2077aa=_0x246927(this,_0x19466f);
_0x2077aa['insertBefore'](_0x19466f,_0x2077aa['firstChild']);

}
});

},'before':function(){
return _0x558960(this,arguments,function(_0x6304e8){
this['parentNode']&&this['parentNode']['insertBefore'](_0x6304e8,this);

});

},'after':function(){
return _0x558960(this,arguments,function(_0x721ff2){
this['parentNode']&&this['parentNode']['insertBefore'](_0x721ff2,this['nextSibling']);

});

},'empty':function(){
for(var _0xf1a336,_0xb2c01f=0x0;
null!=(_0xf1a336=this[_0xb2c01f]);
_0xb2c01f++)0x1===_0xf1a336['nodeType']&&(_0x2261f5['cleanData'](_0x2b968d(_0xf1a336,!0x1)),_0xf1a336['textContent']='');
return this;

},'clone':function(_0x561f71,_0x4b5659){
return _0x561f71=null!=_0x561f71&&_0x561f71,_0x4b5659=null==_0x4b5659?_0x561f71:_0x4b5659,this['map'](function(){
return _0x2261f5['clone'](this,_0x561f71,_0x4b5659);

});

},'html':function(_0x3a95a5){
return _0x5dfdda(this,function(_0x5f3393){
var _0x505be3=this[0x0]||{

},_0x44494d=0x0,_0xe29d95=this['length'];
if(void 0x0===_0x5f3393&&0x1===_0x505be3['nodeType'])return _0x505be3['innerHTML'];
if('string'==typeof _0x5f3393&&!_0x336e09['test'](_0x5f3393)&&!_0x49dfac[(_0x41b578['exec'](_0x5f3393)||['',''])[0x1]['toLowerCase']()]){
_0x5f3393=_0x2261f5['htmlPrefilter'](_0x5f3393);
try{
for(;
_0x44494d<_0xe29d95;
_0x44494d++)_0x505be3=this[_0x44494d]||{

},0x1===_0x505be3['nodeType']&&(_0x2261f5['cleanData'](_0x2b968d(_0x505be3,!0x1)),_0x505be3['innerHTML']=_0x5f3393);
_0x505be3=0x0;

}catch(_0x943353){

}
}_0x505be3&&this['empty']()['append'](_0x5f3393);

},null,_0x3a95a5,arguments['length']);

},'replaceWith':function(){
var _0x460871=[];
return _0x558960(this,arguments,function(_0x134c5f){
var _0x4ea9e9=this['parentNode'];
0x0>_0x2261f5['inArray'](this,_0x460871)&&(_0x2261f5['cleanData'](_0x2b968d(this)),_0x4ea9e9&&_0x4ea9e9['replaceChild'](_0x134c5f,this));

},_0x460871);

}
});
_0x2261f5['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x2b8e3a,_0x2649cc){
_0x2261f5['fn'][_0x2b8e3a]=function(_0x4046bc){
for(var _0x378f53=[],_0x18dea8=_0x2261f5(_0x4046bc),_0x48f7df=_0x18dea8['length']-0x1,_0x4bf15d=0x0;
_0x4bf15d<=_0x48f7df;
_0x4bf15d++)_0x4046bc=_0x4bf15d===_0x48f7df?this:this['clone'](!0x0),_0x2261f5(_0x18dea8[_0x4bf15d])[_0x2649cc](_0x4046bc),_0x4323c2['apply'](_0x378f53,_0x4046bc['get']());
return this['pushStack'](_0x378f53);

};

});
var _0xe4dfbc=/^margin/,_0x455adc=RegExp('^('+_0x548918+')(?!px)[a-z%]+$','i'),_0x5215e9=function(_0x2b2330){
var _0xb35171=_0x2b2330['ownerDocument']['defaultView'];
return _0xb35171&&_0xb35171['opener']||(_0xb35171=_0x3a5a2b),_0xb35171['getComputedStyle'](_0x2b2330);

},_0xb4898e=function(){
if(_0x45ee48){
_0x45ee48['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x45ee48['innerHTML']='';
_0x351365['appendChild'](_0x149946);
var _0x1c9146=_0x3a5a2b['getComputedStyle'](_0x45ee48);
_0x51e4db='1%'!==_0x1c9146['top'];
_0x101bc3='2px'===_0x1c9146['marginLeft'];
_0x5ca10d='4px'===_0x1c9146['width'];
_0x45ee48['style']['marginRight']='50%';
_0x167304='4px'===_0x1c9146['marginRight'];
_0x351365['removeChild'](_0x149946);
_0x45ee48=null;

}
},_0x51e4db,_0x5ca10d,_0x167304,_0x101bc3,_0x149946=_0x166892['createElement']('div'),_0x45ee48=_0x166892['createElement']('div');
_0x45ee48['style']&&(_0x45ee48['style']['backgroundClip']='content-box',_0x45ee48['cloneNode'](!0x0)['style']['backgroundClip']='',_0x1586ea['clearCloneStyle']='content-box'===_0x45ee48['style']['backgroundClip'],_0x149946['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x149946['appendChild'](_0x45ee48),_0x2261f5['extend'](_0x1586ea,{
'pixelPosition':function(){
return _0xb4898e(),_0x51e4db;

},'boxSizingReliable':function(){
return _0xb4898e(),_0x5ca10d;

},'pixelMarginRight':function(){
return _0xb4898e(),_0x167304;

},'reliableMarginLeft':function(){
return _0xb4898e(),_0x101bc3;

}
}));
!0x0;
var _0x3d3f08=/^(none|table(?!-c[ea]).+)/,_0x3bf3c6=/^--/,_0x5a5b05={
'position':'absolute','visibility':'hidden','display':'block'
},_0x33d741={
'letterSpacing':'0','fontWeight':'400'
},_0x3d6687=['Webkit','Moz','ms'],_0x3272c0=_0x166892['createElement']('div')['style'];
_0x2261f5['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x412b2f,_0x1c2055){
if(_0x1c2055){
var _0x474b3f=_0x1e73b3(_0x412b2f,'opacity');
return''===_0x474b3f?'1':_0x474b3f;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x4d10f1,_0x325e1e,_0x526a1d,_0x20525f){
if(_0x4d10f1&&0x3!==_0x4d10f1['nodeType']&&0x8!==_0x4d10f1['nodeType']&&_0x4d10f1['style']){
var _0x26fce0,_0x2029ca,_0x1c90c3,_0x1d01d1=_0x2261f5['camelCase'](_0x325e1e),_0x1c78fd=_0x3bf3c6['test'](_0x325e1e),_0x3274da=_0x4d10f1['style'];
return _0x1c78fd||(_0x325e1e=_0x13f2de(_0x1d01d1)),_0x1c90c3=_0x2261f5['cssHooks'][_0x325e1e]||_0x2261f5['cssHooks'][_0x1d01d1],void 0x0===_0x526a1d?_0x1c90c3&&'get'in _0x1c90c3&&void 0x0!==(_0x26fce0=_0x1c90c3['get'](_0x4d10f1,!0x1,_0x20525f))?_0x26fce0:_0x3274da[_0x325e1e]:(_0x2029ca=typeof _0x526a1d,'string'===_0x2029ca&&(_0x26fce0=_0x6f0dd7['exec'](_0x526a1d))&&_0x26fce0[0x1]&&(_0x526a1d=_0x215608(_0x4d10f1,_0x325e1e,_0x26fce0),_0x2029ca='number'),null!=_0x526a1d&&_0x526a1d===_0x526a1d&&('number'===_0x2029ca&&(_0x526a1d+=_0x26fce0&&_0x26fce0[0x3]||(_0x2261f5['cssNumber'][_0x1d01d1]?'':'px')),_0x1586ea['clearCloneStyle']||''!==_0x526a1d||0x0!==_0x325e1e['indexOf']('background')||(_0x3274da[_0x325e1e]='inherit'),_0x1c90c3&&'set'in _0x1c90c3&&void 0x0===(_0x526a1d=_0x1c90c3['set'](_0x4d10f1,_0x526a1d,_0x20525f))||(_0x1c78fd?_0x3274da['setProperty'](_0x325e1e,_0x526a1d):_0x3274da[_0x325e1e]=_0x526a1d)),void 0x0);

}
},'css':function(_0x11187b,_0x51102a,_0x3f412f,_0x5507e9){
var _0x4e9f75,_0x534ba3,_0x114793,_0x46a7c6=_0x2261f5['camelCase'](_0x51102a);
return _0x3bf3c6['test'](_0x51102a)||(_0x51102a=_0x13f2de(_0x46a7c6)),_0x114793=_0x2261f5['cssHooks'][_0x51102a]||_0x2261f5['cssHooks'][_0x46a7c6],_0x114793&&'get'in _0x114793&&(_0x4e9f75=_0x114793['get'](_0x11187b,!0x0,_0x3f412f)),void 0x0===_0x4e9f75&&(_0x4e9f75=_0x1e73b3(_0x11187b,_0x51102a,_0x5507e9)),'normal'===_0x4e9f75&&_0x51102a in _0x33d741&&(_0x4e9f75=_0x33d741[_0x51102a]),''===_0x3f412f||_0x3f412f?(_0x534ba3=parseFloat(_0x4e9f75),!0x0===_0x3f412f||isFinite(_0x534ba3)?_0x534ba3||0x0:_0x4e9f75):_0x4e9f75;

}
});
_0x2261f5['each'](['height','width'],function(_0x388dc3,_0x1691e9){
_0x2261f5['cssHooks'][_0x1691e9]={
'get':function(_0x5c50d3,_0x4e4bd5,_0x154e2f){
if(_0x4e4bd5)return!_0x3d3f08['test'](_0x2261f5['css'](_0x5c50d3,'display'))||_0x5c50d3['getClientRects']()['length']&&_0x5c50d3['getBoundingClientRect']()['width']?_0x170116(_0x5c50d3,_0x1691e9,_0x154e2f):_0x4e8bb1(_0x5c50d3,_0x5a5b05,function(){
return _0x170116(_0x5c50d3,_0x1691e9,_0x154e2f);

});

},'set':function(_0x47ce50,_0x25877d,_0x4db1df){
var _0x1b3335,_0x2c073a=_0x4db1df&&_0x5215e9(_0x47ce50);
_0x4db1df=_0x4db1df&&_0x22e844(_0x47ce50,_0x1691e9,_0x4db1df,'border-box'===_0x2261f5['css'](_0x47ce50,'boxSizing',!0x1,_0x2c073a),_0x2c073a);
return _0x4db1df&&(_0x1b3335=_0x6f0dd7['exec'](_0x25877d))&&'px'!==(_0x1b3335[0x3]||'px')&&(_0x47ce50['style'][_0x1691e9]=_0x25877d,_0x25877d=_0x2261f5['css'](_0x47ce50,_0x1691e9)),_0x17f263(_0x47ce50,_0x25877d,_0x4db1df);

}
};

});
_0x2261f5['cssHooks']['marginLeft']=_0xa2898e(_0x1586ea['reliableMarginLeft'],function(_0x2285d2,_0x499d57){
if(_0x499d57)return(parseFloat(_0x1e73b3(_0x2285d2,'marginLeft'))||_0x2285d2['getBoundingClientRect']()['left']-_0x4e8bb1(_0x2285d2,{
'marginLeft':0x0
},function(){
return _0x2285d2['getBoundingClientRect']()['left'];

}))+'px';

});
_0x2261f5['each']({
'margin':'','padding':'','border':'Width'
},function(_0x4ef3a7,_0xdc5e07){
_0x2261f5['cssHooks'][_0x4ef3a7+_0xdc5e07]={
'expand':function(_0x53ada2){
var _0x34fbeb=0x0,_0x2f8856={

};
for(_0x53ada2='string'==typeof _0x53ada2?_0x53ada2['split']('\x20'):[_0x53ada2];
0x4>_0x34fbeb;
_0x34fbeb++)_0x2f8856[_0x4ef3a7+_0x38667f[_0x34fbeb]+_0xdc5e07]=_0x53ada2[_0x34fbeb]||_0x53ada2[_0x34fbeb-0x2]||_0x53ada2[0x0];
return _0x2f8856;

}
};
_0xe4dfbc['test'](_0x4ef3a7)||(_0x2261f5['cssHooks'][_0x4ef3a7+_0xdc5e07]['set']=_0x17f263);

});
_0x2261f5['fn']['extend']({
'css':function(_0x1a57cb,_0x22f053){
return _0x5dfdda(this,function(_0x48e5a8,_0x32f406,_0xc0b259){
var _0xbbef74,_0x4c26c2={

},_0x332c35=0x0;
if(Array['isArray'](_0x32f406)){
_0xc0b259=_0x5215e9(_0x48e5a8);
for(_0xbbef74=_0x32f406['length'];
_0x332c35<_0xbbef74;
_0x332c35++)_0x4c26c2[_0x32f406[_0x332c35]]=_0x2261f5['css'](_0x48e5a8,_0x32f406[_0x332c35],!0x1,_0xc0b259);
return _0x4c26c2;

}return void 0x0!==_0xc0b259?_0x2261f5['style'](_0x48e5a8,_0x32f406,_0xc0b259):_0x2261f5['css'](_0x48e5a8,_0x32f406);

},_0x1a57cb,_0x22f053,0x1<arguments['length']);

}
});
_0x2261f5['Tween']=_0x3dc361;
_0x3dc361['prototype']={
'constructor':_0x3dc361,'init':function(_0x3edeb6,_0x3e91b0,_0x155367,_0x148e92,_0xb18f11,_0x1c087c){
this['elem']=_0x3edeb6;
this['prop']=_0x155367;
this['easing']=_0xb18f11||_0x2261f5['easing']['_default'];
this['options']=_0x3e91b0;
this['start']=this['now']=this['cur']();
this['end']=_0x148e92;
this['unit']=_0x1c087c||(_0x2261f5['cssNumber'][_0x155367]?'':'px');

},'cur':function(){
var _0x10af80=_0x3dc361['propHooks'][this['prop']];
return _0x10af80&&_0x10af80['get']?_0x10af80['get'](this):_0x3dc361['propHooks']['_default']['get'](this);

},'run':function(_0xea81f){
var _0xe574ff,_0x542b8a=_0x3dc361['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0xe574ff=_0x2261f5['easing'][this['easing']](_0xea81f,this['options']['duration']*_0xea81f,0x0,0x1,this['options']['duration']):this['pos']=_0xe574ff=_0xea81f,this['now']=(this['end']-this['start'])*_0xe574ff+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x542b8a&&_0x542b8a['set']?_0x542b8a['set'](this):_0x3dc361['propHooks']['_default']['set'](this),this;

}
};
_0x3dc361['prototype']['init']['prototype']=_0x3dc361['prototype'];
_0x3dc361['propHooks']={
'_default':{
'get':function(_0x230796){
var _0x40e101;
return 0x1!==_0x230796['elem']['nodeType']||null!=_0x230796['elem'][_0x230796['prop']]&&null==_0x230796['elem']['style'][_0x230796['prop']]?_0x230796['elem'][_0x230796['prop']]:(_0x40e101=_0x2261f5['css'](_0x230796['elem'],_0x230796['prop'],''),_0x40e101&&'auto'!==_0x40e101?_0x40e101:0x0);

},'set':function(_0x5a2b7b){
_0x2261f5['fx']['step'][_0x5a2b7b['prop']]?_0x2261f5['fx']['step'][_0x5a2b7b['prop']](_0x5a2b7b):0x1!==_0x5a2b7b['elem']['nodeType']||null==_0x5a2b7b['elem']['style'][_0x2261f5['cssProps'][_0x5a2b7b['prop']]]&&!_0x2261f5['cssHooks'][_0x5a2b7b['prop']]?_0x5a2b7b['elem'][_0x5a2b7b['prop']]=_0x5a2b7b['now']:_0x2261f5['style'](_0x5a2b7b['elem'],_0x5a2b7b['prop'],_0x5a2b7b['now']+_0x5a2b7b['unit']);

}
}
};
_0x3dc361['propHooks']['scrollTop']=_0x3dc361['propHooks']['scrollLeft']={
'set':function(_0x32dc3b){
_0x32dc3b['elem']['nodeType']&&_0x32dc3b['elem']['parentNode']&&(_0x32dc3b['elem'][_0x32dc3b['prop']]=_0x32dc3b['now']);

}
};
_0x2261f5['easing']={
'linear':function(_0x181c07){
return _0x181c07;

},'swing':function(_0x38a38a){
return 0.5-Math['cos'](_0x38a38a*Math['PI'])/0x2;

},'_default':'swing'
};
_0x2261f5['fx']=_0x3dc361['prototype']['init'];
_0x2261f5['fx']['step']={

};
var _0x1eb1a5,_0x89460,_0x452d81=/^(?:toggle|show|hide)$/,_0x110c43=/queueHooks$/;
_0x2261f5['Animation']=_0x2261f5['extend'](_0x210dc0,{
'tweeners':{
'*':[function(_0x1301af,_0x3c7c63){
var _0x3988b0=this['createTween'](_0x1301af,_0x3c7c63);
return _0x215608(_0x3988b0['elem'],_0x1301af,_0x6f0dd7['exec'](_0x3c7c63),_0x3988b0),_0x3988b0;

}]
},'tweener':function(_0x280c97,_0x3028c0){
_0x2261f5['isFunction'](_0x280c97)?(_0x3028c0=_0x280c97,_0x280c97=['*']):_0x280c97=_0x280c97['match'](_0x1b7e00);
for(var _0xe5de5,_0x14031e=0x0,_0x29eaba=_0x280c97['length'];
_0x14031e<_0x29eaba;
_0x14031e++)_0xe5de5=_0x280c97[_0x14031e],_0x210dc0['tweeners'][_0xe5de5]=_0x210dc0['tweeners'][_0xe5de5]||[],_0x210dc0['tweeners'][_0xe5de5]['unshift'](_0x3028c0);

},'prefilters':[function(_0x1bfd69,_0xb863e5,_0x57d30c){
var _0x191657,_0x28f6e3,_0x2c35f0,_0x5f1168,_0x561424,_0x3b8e7e,_0x155db8,_0xa9a047,_0x2a3149='width'in _0xb863e5||'height'in _0xb863e5,_0x1658c5=this,_0x2387f0={

},_0x4801c4=_0x1bfd69['style'],_0x3f91cb=_0x1bfd69['nodeType']&&_0x37819a(_0x1bfd69),_0x2690e2=_0x1970ff['get'](_0x1bfd69,'fxshow');
_0x57d30c['queue']||(_0x5f1168=_0x2261f5['_queueHooks'](_0x1bfd69,'fx'),null==_0x5f1168['unqueued']&&(_0x5f1168['unqueued']=0x0,_0x561424=_0x5f1168['empty']['fire'],_0x5f1168['empty']['fire']=function(){
_0x5f1168['unqueued']||_0x561424();

}),_0x5f1168['unqueued']++,_0x1658c5['always'](function(){
_0x1658c5['always'](function(){
_0x5f1168['unqueued']--;
_0x2261f5['queue'](_0x1bfd69,'fx')['length']||_0x5f1168['empty']['fire']();

});

}));
for(_0x191657 in _0xb863e5)if(_0x28f6e3=_0xb863e5[_0x191657],_0x452d81['test'](_0x28f6e3)){
if(delete _0xb863e5[_0x191657],_0x2c35f0=_0x2c35f0||'toggle'===_0x28f6e3,_0x28f6e3===(_0x3f91cb?'hide':'show')){
if('show'!==_0x28f6e3||!_0x2690e2||void 0x0===_0x2690e2[_0x191657])continue;
_0x3f91cb=!0x0;

}_0x2387f0[_0x191657]=_0x2690e2&&_0x2690e2[_0x191657]||_0x2261f5['style'](_0x1bfd69,_0x191657);

}if(_0x3b8e7e=!_0x2261f5['isEmptyObject'](_0xb863e5),_0x3b8e7e||!_0x2261f5['isEmptyObject'](_0x2387f0))for(_0x191657 in(_0x2a3149&&0x1===_0x1bfd69['nodeType']&&(_0x57d30c['overflow']=[_0x4801c4['overflow'],_0x4801c4['overflowX'],_0x4801c4['overflowY']],_0x155db8=_0x2690e2&&_0x2690e2['display'],null==_0x155db8&&(_0x155db8=_0x1970ff['get'](_0x1bfd69,'display')),_0xa9a047=_0x2261f5['css'](_0x1bfd69,'display'),'none'===_0xa9a047&&(_0x155db8?_0xa9a047=_0x155db8:(_0x335aa6([_0x1bfd69],!0x0),_0x155db8=_0x1bfd69['style']['display']||_0x155db8,_0xa9a047=_0x2261f5['css'](_0x1bfd69,'display'),_0x335aa6([_0x1bfd69]))),('inline'===_0xa9a047||'inline-block'===_0xa9a047&&null!=_0x155db8)&&'none'===_0x2261f5['css'](_0x1bfd69,'float')&&(_0x3b8e7e||(_0x1658c5['done'](function(){
_0x4801c4['display']=_0x155db8;

}),null==_0x155db8&&(_0xa9a047=_0x4801c4['display'],_0x155db8='none'===_0xa9a047?'':_0xa9a047)),_0x4801c4['display']='inline-block')),_0x57d30c['overflow']&&(_0x4801c4['overflow']='hidden',_0x1658c5['always'](function(){
_0x4801c4['overflow']=_0x57d30c['overflow'][0x0];
_0x4801c4['overflowX']=_0x57d30c['overflow'][0x1];
_0x4801c4['overflowY']=_0x57d30c['overflow'][0x2];

})),_0x3b8e7e=!0x1,_0x2387f0))_0x3b8e7e||(_0x2690e2?'hidden'in _0x2690e2&&(_0x3f91cb=_0x2690e2['hidden']):_0x2690e2=_0x1970ff['access'](_0x1bfd69,'fxshow',{
'display':_0x155db8
}),_0x2c35f0&&(_0x2690e2['hidden']=!_0x3f91cb),_0x3f91cb&&_0x335aa6([_0x1bfd69],!0x0),_0x1658c5['done'](function(){
_0x3f91cb||_0x335aa6([_0x1bfd69]);
_0x1970ff['remove'](_0x1bfd69,'fxshow');
for(_0x191657 in _0x2387f0)_0x2261f5['style'](_0x1bfd69,_0x191657,_0x2387f0[_0x191657]);

})),_0x3b8e7e=_0x8595ca(_0x3f91cb?_0x2690e2[_0x191657]:0x0,_0x191657,_0x1658c5),_0x191657 in _0x2690e2||(_0x2690e2[_0x191657]=_0x3b8e7e['start'],_0x3f91cb&&(_0x3b8e7e['end']=_0x3b8e7e['start'],_0x3b8e7e['start']=0x0));

}],'prefilter':function(_0x3c4b7f,_0x43e6cd){
_0x43e6cd?_0x210dc0['prefilters']['unshift'](_0x3c4b7f):_0x210dc0['prefilters']['push'](_0x3c4b7f);

}
});
_0x2261f5['speed']=function(_0x4f090a,_0x4c9a19,_0x388521){
var _0x113ad1=_0x4f090a&&'object'==typeof _0x4f090a?_0x2261f5['extend']({

},_0x4f090a):{
'complete':_0x388521||!_0x388521&&_0x4c9a19||_0x2261f5['isFunction'](_0x4f090a)&&_0x4f090a,'duration':_0x4f090a,'easing':_0x388521&&_0x4c9a19||_0x4c9a19&&!_0x2261f5['isFunction'](_0x4c9a19)&&_0x4c9a19
};
return _0x2261f5['fx']['off']?_0x113ad1['duration']=0x0:'number'!=typeof _0x113ad1['duration']&&(_0x113ad1['duration']in _0x2261f5['fx']['speeds']?_0x113ad1['duration']=_0x2261f5['fx']['speeds'][_0x113ad1['duration']]:_0x113ad1['duration']=_0x2261f5['fx']['speeds']['_default']),null!=_0x113ad1['queue']&&!0x0!==_0x113ad1['queue']||(_0x113ad1['queue']='fx'),_0x113ad1['old']=_0x113ad1['complete'],_0x113ad1['complete']=function(){
_0x2261f5['isFunction'](_0x113ad1['old'])&&_0x113ad1['old']['call'](this);
_0x113ad1['queue']&&_0x2261f5['dequeue'](this,_0x113ad1['queue']);

},_0x113ad1;

};
_0x2261f5['fn']['extend']({
'fadeTo':function(_0x61898a,_0x5d0790,_0x8fed1c,_0xabc93f){
return this['filter'](_0x37819a)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x5d0790
},_0x61898a,_0x8fed1c,_0xabc93f);

},'animate':function(_0x276b66,_0x2301bc,_0x8bd572,_0x24a28f){
var _0x2a456b=_0x2261f5['isEmptyObject'](_0x276b66),_0x1cd788=_0x2261f5['speed'](_0x2301bc,_0x8bd572,_0x24a28f);
_0x2301bc=function(){
var _0x3bb7f2=_0x210dc0(this,_0x2261f5['extend']({

},_0x276b66),_0x1cd788);
(_0x2a456b||_0x1970ff['get'](this,'finish'))&&_0x3bb7f2['stop'](!0x0);

};
return _0x2301bc['finish']=_0x2301bc,_0x2a456b||!0x1===_0x1cd788['queue']?this['each'](_0x2301bc):this['queue'](_0x1cd788['queue'],_0x2301bc);

},'stop':function(_0x42308a,_0x505580,_0x3bc837){
var _0xa1b259=function(_0x5d4394){
var _0x26604b=_0x5d4394['stop'];
delete _0x5d4394['stop'];
_0x26604b(_0x3bc837);

};
return'string'!=typeof _0x42308a&&(_0x3bc837=_0x505580,_0x505580=_0x42308a,_0x42308a=void 0x0),_0x505580&&!0x1!==_0x42308a&&this['queue'](_0x42308a||'fx',[]),this['each'](function(){
var _0x44d85a=!0x0,_0x25c122=null!=_0x42308a&&_0x42308a+'queueHooks',_0x3fc036=_0x2261f5['timers'],_0x370134=_0x1970ff['get'](this);
if(_0x25c122)_0x370134[_0x25c122]&&_0x370134[_0x25c122]['stop']&&_0xa1b259(_0x370134[_0x25c122]);
else for(_0x25c122 in _0x370134)_0x370134[_0x25c122]&&_0x370134[_0x25c122]['stop']&&_0x110c43['test'](_0x25c122)&&_0xa1b259(_0x370134[_0x25c122]);
for(_0x25c122=_0x3fc036['length'];
_0x25c122--;
)_0x3fc036[_0x25c122]['elem']!==this||null!=_0x42308a&&_0x3fc036[_0x25c122]['queue']!==_0x42308a||(_0x3fc036[_0x25c122]['anim']['stop'](_0x3bc837),_0x44d85a=!0x1,_0x3fc036['splice'](_0x25c122,0x1));
!_0x44d85a&&_0x3bc837||_0x2261f5['dequeue'](this,_0x42308a);

});

},'finish':function(_0x53df66){
return!0x1!==_0x53df66&&(_0x53df66=_0x53df66||'fx'),this['each'](function(){
var _0x3e24ef,_0x4bad13=_0x1970ff['get'](this),_0x4346b5=_0x4bad13[_0x53df66+'queue'];
_0x3e24ef=_0x4bad13[_0x53df66+'queueHooks'];
var _0x208762=_0x2261f5['timers'],_0x594d93=_0x4346b5?_0x4346b5['length']:0x0;
_0x4bad13['finish']=!0x0;
_0x2261f5['queue'](this,_0x53df66,[]);
_0x3e24ef&&_0x3e24ef['stop']&&_0x3e24ef['stop']['call'](this,!0x0);
for(_0x3e24ef=_0x208762['length'];
_0x3e24ef--;
)_0x208762[_0x3e24ef]['elem']===this&&_0x208762[_0x3e24ef]['queue']===_0x53df66&&(_0x208762[_0x3e24ef]['anim']['stop'](!0x0),_0x208762['splice'](_0x3e24ef,0x1));
for(_0x3e24ef=0x0;
_0x3e24ef<_0x594d93;
_0x3e24ef++)_0x4346b5[_0x3e24ef]&&_0x4346b5[_0x3e24ef]['finish']&&_0x4346b5[_0x3e24ef]['finish']['call'](this);
delete _0x4bad13['finish'];

});

}
});
_0x2261f5['each'](['toggle','show','hide'],function(_0x2543ab,_0x45bfcf){
var _0x1a4386=_0x2261f5['fn'][_0x45bfcf];
_0x2261f5['fn'][_0x45bfcf]=function(_0x5b467f,_0x26db66,_0x3e90da){
return null==_0x5b467f||'boolean'==typeof _0x5b467f?_0x1a4386['apply'](this,arguments):this['animate'](_0x21defb(_0x45bfcf,!0x0),_0x5b467f,_0x26db66,_0x3e90da);

};

});
_0x2261f5['each']({
'slideDown':_0x21defb('show'),'slideUp':_0x21defb('hide'),'slideToggle':_0x21defb('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x554a1f,_0x5ee2fe){
_0x2261f5['fn'][_0x554a1f]=function(_0x2645c7,_0x2af93c,_0x159434){
return this['animate'](_0x5ee2fe,_0x2645c7,_0x2af93c,_0x159434);

};

});
_0x2261f5['timers']=[];
_0x2261f5['fx']['tick']=function(){
var _0xf1c105,_0x4e5a53=0x0,_0x12d509=_0x2261f5['timers'];
for(_0x1eb1a5=_0x2261f5['now']();
_0x4e5a53<_0x12d509['length'];
_0x4e5a53++)_0xf1c105=_0x12d509[_0x4e5a53],_0xf1c105()||_0x12d509[_0x4e5a53]!==_0xf1c105||_0x12d509['splice'](_0x4e5a53--,0x1);
_0x12d509['length']||_0x2261f5['fx']['stop']();
_0x1eb1a5=void 0x0;

};
_0x2261f5['fx']['timer']=function(_0x5086ea){
_0x2261f5['timers']['push'](_0x5086ea);
_0x2261f5['fx']['start']();

};
_0x2261f5['fx']['interval']=0xd;
_0x2261f5['fx']['start']=function(){
_0x89460||(_0x89460=!0x0,_0x190481());

};
_0x2261f5['fx']['stop']=function(){
_0x89460=null;

};
_0x2261f5['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x2261f5['fn']['delay']=function(_0x1956dd,_0x4ca4a7){
return _0x1956dd=_0x2261f5['fx']?_0x2261f5['fx']['speeds'][_0x1956dd]||_0x1956dd:_0x1956dd,_0x4ca4a7=_0x4ca4a7||'fx',this['queue'](_0x4ca4a7,function(_0x4eb13c,_0x4938cc){
var _0x3841bf=_0x3a5a2b['setTimeout'](_0x4eb13c,_0x1956dd);
_0x4938cc['stop']=function(){
_0x3a5a2b['clearTimeout'](_0x3841bf);

};

});

};
var _0x4b4a17=_0x166892['createElement']('input'),_0x15092a=_0x166892['createElement']('select')['appendChild'](_0x166892['createElement']('option'));
_0x4b4a17['type']='checkbox';
_0x1586ea['checkOn']=''!==_0x4b4a17['value'];
_0x1586ea['optSelected']=_0x15092a['selected'];
_0x4b4a17=_0x166892['createElement']('input');
_0x4b4a17['value']='t';
_0x4b4a17['type']='radio';
_0x1586ea['radioValue']='t'===_0x4b4a17['value'];
var _0x52a604,_0x4539da=_0x2261f5['expr']['attrHandle'];
_0x2261f5['fn']['extend']({
'attr':function(_0x47e9fc,_0x4eaa94){
return _0x5dfdda(this,_0x2261f5['attr'],_0x47e9fc,_0x4eaa94,0x1<arguments['length']);

},'removeAttr':function(_0x4a49ad){
return this['each'](function(){
_0x2261f5['removeAttr'](this,_0x4a49ad);

});

}
});
_0x2261f5['extend']({
'attr':function(_0x4f2a61,_0x4c2b0e,_0x2f2df1){
var _0x492a56,_0x34dd52,_0x242d0d=_0x4f2a61['nodeType'];
if(0x3!==_0x242d0d&&0x8!==_0x242d0d&&0x2!==_0x242d0d)return'undefined'==typeof _0x4f2a61['getAttribute']?_0x2261f5['prop'](_0x4f2a61,_0x4c2b0e,_0x2f2df1):(0x1===_0x242d0d&&_0x2261f5['isXMLDoc'](_0x4f2a61)||(_0x34dd52=_0x2261f5['attrHooks'][_0x4c2b0e['toLowerCase']()]||(_0x2261f5['expr']['match']['bool']['test'](_0x4c2b0e)?_0x52a604:void 0x0)),void 0x0!==_0x2f2df1?null===_0x2f2df1?void _0x2261f5['removeAttr'](_0x4f2a61,_0x4c2b0e):_0x34dd52&&'set'in _0x34dd52&&void 0x0!==(_0x492a56=_0x34dd52['set'](_0x4f2a61,_0x2f2df1,_0x4c2b0e))?_0x492a56:(_0x4f2a61['setAttribute'](_0x4c2b0e,_0x2f2df1+''),_0x2f2df1):_0x34dd52&&'get'in _0x34dd52&&null!==(_0x492a56=_0x34dd52['get'](_0x4f2a61,_0x4c2b0e))?_0x492a56:(_0x492a56=_0x2261f5['find']['attr'](_0x4f2a61,_0x4c2b0e),null==_0x492a56?void 0x0:_0x492a56));

},'attrHooks':{
'type':{
'set':function(_0x430cc5,_0x47d28b){
if(!_0x1586ea['radioValue']&&'radio'===_0x47d28b&&_0x139876(_0x430cc5,'input')){
var _0x4967ae=_0x430cc5['value'];
return _0x430cc5['setAttribute']('type',_0x47d28b),_0x4967ae&&(_0x430cc5['value']=_0x4967ae),_0x47d28b;

}
}
}
},'removeAttr':function(_0x481a83,_0x291592){
var _0xb44721,_0x304c14=0x0,_0x12a19e=_0x291592&&_0x291592['match'](_0x1b7e00);
if(_0x12a19e&&0x1===_0x481a83['nodeType'])for(;
_0xb44721=_0x12a19e[_0x304c14++];
)_0x481a83['removeAttribute'](_0xb44721);

}
});
_0x52a604={
'set':function(_0x52eaad,_0x453fc3,_0x4d3509){
return!0x1===_0x453fc3?_0x2261f5['removeAttr'](_0x52eaad,_0x4d3509):_0x52eaad['setAttribute'](_0x4d3509,_0x4d3509),_0x4d3509;

}
};
_0x2261f5['each'](_0x2261f5['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x4e2d83,_0xd92928){
var _0x506436=_0x4539da[_0xd92928]||_0x2261f5['find']['attr'];
_0x4539da[_0xd92928]=function(_0x1e6b61,_0x13f0de,_0x33e0b6){
var _0x3dbeb8,_0x693b00,_0x31742d=_0x13f0de['toLowerCase']();
return _0x33e0b6||(_0x693b00=_0x4539da[_0x31742d],_0x4539da[_0x31742d]=_0x3dbeb8,_0x3dbeb8=null!=_0x506436(_0x1e6b61,_0x13f0de,_0x33e0b6)?_0x31742d:null,_0x4539da[_0x31742d]=_0x693b00),_0x3dbeb8;

};

});
var _0x42fbd2=/^(?:input|select|textarea|button)$/i,_0x4ba291=/^(?:a|area)$/i;
_0x2261f5['fn']['extend']({
'prop':function(_0x242b64,_0x53f591){
return _0x5dfdda(this,_0x2261f5['prop'],_0x242b64,_0x53f591,0x1<arguments['length']);

},'removeProp':function(_0x54661a){
return this['each'](function(){
delete this[_0x2261f5['propFix'][_0x54661a]||_0x54661a];

});

}
});
_0x2261f5['extend']({
'prop':function(_0x33e102,_0x58f665,_0x3538fc){
var _0x25de52,_0x3b28c8,_0x37b68e=_0x33e102['nodeType'];
if(0x3!==_0x37b68e&&0x8!==_0x37b68e&&0x2!==_0x37b68e)return 0x1===_0x37b68e&&_0x2261f5['isXMLDoc'](_0x33e102)||(_0x58f665=_0x2261f5['propFix'][_0x58f665]||_0x58f665,_0x3b28c8=_0x2261f5['propHooks'][_0x58f665]),void 0x0!==_0x3538fc?_0x3b28c8&&'set'in _0x3b28c8&&void 0x0!==(_0x25de52=_0x3b28c8['set'](_0x33e102,_0x3538fc,_0x58f665))?_0x25de52:_0x33e102[_0x58f665]=_0x3538fc:_0x3b28c8&&'get'in _0x3b28c8&&null!==(_0x25de52=_0x3b28c8['get'](_0x33e102,_0x58f665))?_0x25de52:_0x33e102[_0x58f665];

},'propHooks':{
'tabIndex':{
'get':function(_0x5f3508){
var _0x46ccc7=_0x2261f5['find']['attr'](_0x5f3508,'tabindex');
return _0x46ccc7?parseInt(_0x46ccc7,0xa):_0x42fbd2['test'](_0x5f3508['nodeName'])||_0x4ba291['test'](_0x5f3508['nodeName'])&&_0x5f3508['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x1586ea['optSelected']||(_0x2261f5['propHooks']['selected']={
'get':function(_0x2c88e2){
_0x2c88e2=_0x2c88e2['parentNode'];
return _0x2c88e2&&_0x2c88e2['parentNode']&&_0x2c88e2['parentNode']['selectedIndex'],null;

},'set':function(_0x4112c1){
_0x4112c1=_0x4112c1['parentNode'];
_0x4112c1&&(_0x4112c1['selectedIndex'],_0x4112c1['parentNode']&&_0x4112c1['parentNode']['selectedIndex']);

}
});
_0x2261f5['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x2261f5['propFix'][this['toLowerCase']()]=this;

});
_0x2261f5['fn']['extend']({
'addClass':function(_0x182cd6){
var _0x136b37,_0xe6297e,_0x2a7358,_0x8a8c4a,_0x23ae80,_0x478790,_0x90f15b=0x0;
if(_0x2261f5['isFunction'](_0x182cd6))return this['each'](function(_0x24f3a8){
_0x2261f5(this)['addClass'](_0x182cd6['call'](this,_0x24f3a8,_0xc963f(this)));

});
if('string'==typeof _0x182cd6&&_0x182cd6)for(_0x136b37=_0x182cd6['match'](_0x1b7e00)||[];
_0xe6297e=this[_0x90f15b++];
)if(_0x8a8c4a=_0xc963f(_0xe6297e),_0x2a7358=0x1===_0xe6297e['nodeType']&&'\x20'+_0x2161ce(_0x8a8c4a)+'\x20'){
for(_0x478790=0x0;
_0x23ae80=_0x136b37[_0x478790++];
)0x0>_0x2a7358['indexOf']('\x20'+_0x23ae80+'\x20')&&(_0x2a7358+=_0x23ae80+'\x20');
_0x2a7358=_0x2161ce(_0x2a7358);
_0x8a8c4a!==_0x2a7358&&_0xe6297e['setAttribute']('class',_0x2a7358);

}return this;

},'removeClass':function(_0x4a893a){
var _0xd00e6e,_0x298410,_0x109fa9,_0x862fa,_0xe1df76,_0x1c1aea,_0x9d944=0x0;
if(_0x2261f5['isFunction'](_0x4a893a))return this['each'](function(_0x1a3158){
_0x2261f5(this)['removeClass'](_0x4a893a['call'](this,_0x1a3158,_0xc963f(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x4a893a&&_0x4a893a)for(_0xd00e6e=_0x4a893a['match'](_0x1b7e00)||[];
_0x298410=this[_0x9d944++];
)if(_0x862fa=_0xc963f(_0x298410),_0x109fa9=0x1===_0x298410['nodeType']&&'\x20'+_0x2161ce(_0x862fa)+'\x20'){
for(_0x1c1aea=0x0;
_0xe1df76=_0xd00e6e[_0x1c1aea++];
)for(;
-0x1<_0x109fa9['indexOf']('\x20'+_0xe1df76+'\x20');
)_0x109fa9=_0x109fa9['replace']('\x20'+_0xe1df76+'\x20','\x20');
_0x109fa9=_0x2161ce(_0x109fa9);
_0x862fa!==_0x109fa9&&_0x298410['setAttribute']('class',_0x109fa9);

}return this;

},'toggleClass':function(_0x4034a8,_0x582752){
var _0x4f1230=typeof _0x4034a8;
return'boolean'==typeof _0x582752&&'string'===_0x4f1230?_0x582752?this['addClass'](_0x4034a8):this['removeClass'](_0x4034a8):_0x2261f5['isFunction'](_0x4034a8)?this['each'](function(_0x29bda1){
_0x2261f5(this)['toggleClass'](_0x4034a8['call'](this,_0x29bda1,_0xc963f(this),_0x582752),_0x582752);

}):this['each'](function(){
var _0x5a44bf,_0x53ccc1,_0x1547f1,_0xe02da3;
if('string'===_0x4f1230){
_0x53ccc1=0x0;
_0x1547f1=_0x2261f5(this);
for(_0xe02da3=_0x4034a8['match'](_0x1b7e00)||[];
_0x5a44bf=_0xe02da3[_0x53ccc1++];
)_0x1547f1['hasClass'](_0x5a44bf)?_0x1547f1['removeClass'](_0x5a44bf):_0x1547f1['addClass'](_0x5a44bf);

}else void 0x0!==_0x4034a8&&'boolean'!==_0x4f1230||(_0x5a44bf=_0xc963f(this),_0x5a44bf&&_0x1970ff['set'](this,'__className__',_0x5a44bf),this['setAttribute']&&this['setAttribute']('class',_0x5a44bf||!0x1===_0x4034a8?'':_0x1970ff['get'](this,'__className__')||''));

});

},'hasClass':function(_0x21ee7f){
var _0x4eb446,_0x44e01d=0x0;
for(_0x21ee7f='\x20'+_0x21ee7f+'\x20';
_0x4eb446=this[_0x44e01d++];
)if(0x1===_0x4eb446['nodeType']&&-0x1<('\x20'+_0x2161ce(_0xc963f(_0x4eb446))+'\x20')['indexOf'](_0x21ee7f))return!0x0;
return!0x1;

}
});
var _0x5d5b7b=/\r/g;
_0x2261f5['fn']['extend']({
'val':function(_0x34d6f1){
var _0xa439a3,_0x29e89e,_0x2fc798,_0x410920=this[0x0];
if(arguments['length'])return _0x2fc798=_0x2261f5['isFunction'](_0x34d6f1),this['each'](function(_0x556304){
var _0xb4401d;
0x1===this['nodeType']&&(_0xb4401d=_0x2fc798?_0x34d6f1['call'](this,_0x556304,_0x2261f5(this)['val']()):_0x34d6f1,null==_0xb4401d?_0xb4401d='':'number'==typeof _0xb4401d?_0xb4401d+='':Array['isArray'](_0xb4401d)&&(_0xb4401d=_0x2261f5['map'](_0xb4401d,function(_0x1ed33d){
return null==_0x1ed33d?'':_0x1ed33d+'';

})),_0xa439a3=_0x2261f5['valHooks'][this['type']]||_0x2261f5['valHooks'][this['nodeName']['toLowerCase']()],_0xa439a3&&'set'in _0xa439a3&&void 0x0!==_0xa439a3['set'](this,_0xb4401d,'value')||(this['value']=_0xb4401d));

});
if(_0x410920)return _0xa439a3=_0x2261f5['valHooks'][_0x410920['type']]||_0x2261f5['valHooks'][_0x410920['nodeName']['toLowerCase']()],_0xa439a3&&'get'in _0xa439a3&&void 0x0!==(_0x29e89e=_0xa439a3['get'](_0x410920,'value'))?_0x29e89e:(_0x29e89e=_0x410920['value'],'string'==typeof _0x29e89e?_0x29e89e['replace'](_0x5d5b7b,''):null==_0x29e89e?'':_0x29e89e);

}
});
_0x2261f5['extend']({
'valHooks':{
'option':{
'get':function(_0x23310c){
var _0x4f7395=_0x2261f5['find']['attr'](_0x23310c,'value');
return null!=_0x4f7395?_0x4f7395:_0x2161ce(_0x2261f5['text'](_0x23310c));

}
},'select':{
'get':function(_0x28ab83){
var _0x5cfd50,_0x4b5ecc,_0x15aab7=_0x28ab83['options'],_0x4d3a01=_0x28ab83['selectedIndex'],_0x343849='select-one'===_0x28ab83['type'],_0xc5c2f1=_0x343849?null:[],_0x59798b=_0x343849?_0x4d3a01+0x1:_0x15aab7['length'];
for(_0x4b5ecc=0x0>_0x4d3a01?_0x59798b:_0x343849?_0x4d3a01:0x0;
_0x4b5ecc<_0x59798b;
_0x4b5ecc++)if(_0x5cfd50=_0x15aab7[_0x4b5ecc],(_0x5cfd50['selected']||_0x4b5ecc===_0x4d3a01)&&!_0x5cfd50['disabled']&&(!_0x5cfd50['parentNode']['disabled']||!_0x139876(_0x5cfd50['parentNode'],'optgroup'))){
if(_0x28ab83=_0x2261f5(_0x5cfd50)['val'](),_0x343849)return _0x28ab83;
_0xc5c2f1['push'](_0x28ab83);

}return _0xc5c2f1;

},'set':function(_0x3cce06,_0x3e0d6){
for(var _0x37468b,_0x155269,_0x21d8b0=_0x3cce06['options'],_0x58cee6=_0x2261f5['makeArray'](_0x3e0d6),_0x195ffd=_0x21d8b0['length'];
_0x195ffd--;
)_0x155269=_0x21d8b0[_0x195ffd],(_0x155269['selected']=-0x1<_0x2261f5['inArray'](_0x2261f5['valHooks']['option']['get'](_0x155269),_0x58cee6))&&(_0x37468b=!0x0);
return _0x37468b||(_0x3cce06['selectedIndex']=-0x1),_0x58cee6;

}
}
}
});
_0x2261f5['each'](['radio','checkbox'],function(){
_0x2261f5['valHooks'][this]={
'set':function(_0x11db01,_0x547815){
if(Array['isArray'](_0x547815))return _0x11db01['checked']=-0x1<_0x2261f5['inArray'](_0x2261f5(_0x11db01)['val'](),_0x547815);

}
};
_0x1586ea['checkOn']||(_0x2261f5['valHooks'][this]['get']=function(_0x21ac05){
return null===_0x21ac05['getAttribute']('value')?'on':_0x21ac05['value'];

});

});
var _0x544bda=/^(?:focusinfocus|focusoutblur)$/;
_0x2261f5['extend'](_0x2261f5['event'],{
'trigger':function(_0x502180,_0x19d743,_0x56ea9a,_0x57f50a){
var _0x272344,_0x10826b,_0xa0762e,_0x5ae4bf,_0x2f2a8d,_0x52e985,_0x43f0a3,_0x10372b=[_0x56ea9a||_0x166892],_0x11de0c=_0x18ce3a['call'](_0x502180,'type')?_0x502180['type']:_0x502180;
_0x272344=_0x18ce3a['call'](_0x502180,'namespace')?_0x502180['namespace']['split']('.'):[];
if(_0x10826b=_0xa0762e=_0x56ea9a=_0x56ea9a||_0x166892,0x3!==_0x56ea9a['nodeType']&&0x8!==_0x56ea9a['nodeType']&&!_0x544bda['test'](_0x11de0c+_0x2261f5['event']['triggered'])&&(-0x1<_0x11de0c['indexOf']('.')&&(_0x272344=_0x11de0c['split']('.'),_0x11de0c=_0x272344['shift'](),_0x272344['sort']()),_0x2f2a8d=0x0>_0x11de0c['indexOf'](':')&&'on'+_0x11de0c,_0x502180=_0x502180[_0x2261f5['expando']]?_0x502180:new _0x2261f5['Event'](_0x11de0c,'object'==typeof _0x502180&&_0x502180),_0x502180['isTrigger']=_0x57f50a?0x2:0x3,_0x502180['namespace']=_0x272344['join']('.'),_0x502180['rnamespace']=_0x502180['namespace']?RegExp('(^|\x5c.)'+_0x272344['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x502180['result']=void 0x0,_0x502180['target']||(_0x502180['target']=_0x56ea9a),_0x19d743=null==_0x19d743?[_0x502180]:_0x2261f5['makeArray'](_0x19d743,[_0x502180]),_0x43f0a3=_0x2261f5['event']['special'][_0x11de0c]||{

},_0x57f50a||!_0x43f0a3['trigger']||!0x1!==_0x43f0a3['trigger']['apply'](_0x56ea9a,_0x19d743))){
if(!_0x57f50a&&!_0x43f0a3['noBubble']&&!_0x2261f5['isWindow'](_0x56ea9a)){
_0x5ae4bf=_0x43f0a3['delegateType']||_0x11de0c;
for(_0x544bda['test'](_0x5ae4bf+_0x11de0c)||(_0x10826b=_0x10826b['parentNode']);
_0x10826b;
_0x10826b=_0x10826b['parentNode'])_0x10372b['push'](_0x10826b),_0xa0762e=_0x10826b;
_0xa0762e===(_0x56ea9a['ownerDocument']||_0x166892)&&_0x10372b['push'](_0xa0762e['defaultView']||_0xa0762e['parentWindow']||_0x3a5a2b);

}for(_0x272344=0x0;
(_0x10826b=_0x10372b[_0x272344++])&&!_0x502180['isPropagationStopped']();
)_0x502180['type']=0x1<_0x272344?_0x5ae4bf:_0x43f0a3['bindType']||_0x11de0c,(_0x52e985=(_0x1970ff['get'](_0x10826b,'events')||{

})[_0x502180['type']]&&_0x1970ff['get'](_0x10826b,'handle'))&&_0x52e985['apply'](_0x10826b,_0x19d743),(_0x52e985=_0x2f2a8d&&_0x10826b[_0x2f2a8d])&&_0x52e985['apply']&&_0x1af695(_0x10826b)&&(_0x502180['result']=_0x52e985['apply'](_0x10826b,_0x19d743),!0x1===_0x502180['result']&&_0x502180['preventDefault']());
return _0x502180['type']=_0x11de0c,_0x57f50a||_0x502180['isDefaultPrevented']()||_0x43f0a3['_default']&&!0x1!==_0x43f0a3['_default']['apply'](_0x10372b['pop'](),_0x19d743)||!_0x1af695(_0x56ea9a)||_0x2f2a8d&&_0x2261f5['isFunction'](_0x56ea9a[_0x11de0c])&&!_0x2261f5['isWindow'](_0x56ea9a)&&(_0xa0762e=_0x56ea9a[_0x2f2a8d],_0xa0762e&&(_0x56ea9a[_0x2f2a8d]=null),_0x2261f5['event']['triggered']=_0x11de0c,_0x56ea9a[_0x11de0c](),_0x2261f5['event']['triggered']=void 0x0,_0xa0762e&&(_0x56ea9a[_0x2f2a8d]=_0xa0762e)),_0x502180['result'];

}
},'simulate':function(_0x38d288,_0x5df0d2,_0x8ea4f7){
_0x38d288=_0x2261f5['extend'](new _0x2261f5['Event'](),_0x8ea4f7,{
'type':_0x38d288,'isSimulated':!0x0
});
_0x2261f5['event']['trigger'](_0x38d288,null,_0x5df0d2);

}
});
_0x2261f5['fn']['extend']({
'trigger':function(_0x53eb5e,_0x4cd974){
return this['each'](function(){
_0x2261f5['event']['trigger'](_0x53eb5e,_0x4cd974,this);

});

},'triggerHandler':function(_0x4c8819,_0x2030fb){
var _0x2c262f=this[0x0];
if(_0x2c262f)return _0x2261f5['event']['trigger'](_0x4c8819,_0x2030fb,_0x2c262f,!0x0);

}
});
_0x2261f5['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x11ce12,_0x2bf1db){
_0x2261f5['fn'][_0x2bf1db]=function(_0x308102,_0x463a06){
return 0x0<arguments['length']?this['on'](_0x2bf1db,null,_0x308102,_0x463a06):this['trigger'](_0x2bf1db);

};

});
_0x2261f5['fn']['extend']({
'hover':function(_0x3a5492,_0x953213){
return this['mouseenter'](_0x3a5492)['mouseleave'](_0x953213||_0x3a5492);

}
});
_0x1586ea['focusin']='onfocusin'in _0x3a5a2b;
_0x1586ea['focusin']||_0x2261f5['each']({
'focus':'focusin','blur':'focusout'
},function(_0x122e65,_0xec055d){
var _0x3ebcac=function(_0x3b9ed6){
_0x2261f5['event']['simulate'](_0xec055d,_0x3b9ed6['target'],_0x2261f5['event']['fix'](_0x3b9ed6));

};
_0x2261f5['event']['special'][_0xec055d]={
'setup':function(){
var _0x315686=this['ownerDocument']||this,_0x5628e4=_0x1970ff['access'](_0x315686,_0xec055d);
_0x5628e4||_0x315686['addEventListener'](_0x122e65,_0x3ebcac,!0x0);
_0x1970ff['access'](_0x315686,_0xec055d,(_0x5628e4||0x0)+0x1);

},'teardown':function(){
var _0x35314d=this['ownerDocument']||this,_0x276697=_0x1970ff['access'](_0x35314d,_0xec055d)-0x1;
_0x276697?_0x1970ff['access'](_0x35314d,_0xec055d,_0x276697):(_0x35314d['removeEventListener'](_0x122e65,_0x3ebcac,!0x0),_0x1970ff['remove'](_0x35314d,_0xec055d));

}
};

});
var _0x4f300b=_0x3a5a2b['location'],_0x5023ee=_0x2261f5['now'](),_0x39623a=/\?/;
_0x2261f5['parseXML']=function(_0x364951){
var _0x12743f;
if(!_0x364951||'string'!=typeof _0x364951)return null;
try{
_0x12743f=new _0x3a5a2b['DOMParser']()['parseFromString'](_0x364951,'text/xml');

}catch(_0x3a8bb7){
_0x12743f=void 0x0;

}return _0x12743f&&!_0x12743f['getElementsByTagName']('parsererror')['length']||_0x2261f5['error']('Invalid\x20XML:\x20'+_0x364951),_0x12743f;

};
var _0x57bbc6=/\[\]$/,_0x562c0b=/\r?\n/g,_0xb1c41d=/^(?:submit|button|image|reset|file)$/i,_0x3674e6=/^(?:input|select|textarea|keygen)/i;
_0x2261f5['param']=function(_0x317505,_0x53e0b5){
var _0x2d5c48,_0x3ac4aa=[],_0x419cbf=function(_0xe1d745,_0x5353e6){
var _0x53bd79=_0x2261f5['isFunction'](_0x5353e6)?_0x5353e6():_0x5353e6;
_0x3ac4aa[_0x3ac4aa['length']]=encodeURIComponent(_0xe1d745)+'='+encodeURIComponent(null==_0x53bd79?'':_0x53bd79);

};
if(Array['isArray'](_0x317505)||_0x317505['jquery']&&!_0x2261f5['isPlainObject'](_0x317505))_0x2261f5['each'](_0x317505,function(){
_0x419cbf(this['name'],this['value']);

});
else for(_0x2d5c48 in _0x317505)_0x45c652(_0x2d5c48,_0x317505[_0x2d5c48],_0x53e0b5,_0x419cbf);
return _0x3ac4aa['join']('&');

};
_0x2261f5['fn']['extend']({
'serialize':function(){
return _0x2261f5['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x146b99=_0x2261f5['prop'](this,'elements');
return _0x146b99?_0x2261f5['makeArray'](_0x146b99):this;

})['filter'](function(){
var _0x29c5f4=this['type'];
return this['name']&&!_0x2261f5(this)['is'](':disabled')&&_0x3674e6['test'](this['nodeName'])&&!_0xb1c41d['test'](_0x29c5f4)&&(this['checked']||!_0x9a2f0['test'](_0x29c5f4));

})['map'](function(_0x18ce06,_0x4a213e){
var _0x30f3e9=_0x2261f5(this)['val']();
return null==_0x30f3e9?null:Array['isArray'](_0x30f3e9)?_0x2261f5['map'](_0x30f3e9,function(_0x4752ba){
return{
'name':_0x4a213e['name'],'value':_0x4752ba['replace'](_0x562c0b,'\x0d\x0a')
};

}):{
'name':_0x4a213e['name'],'value':_0x30f3e9['replace'](_0x562c0b,'\x0d\x0a')
};

})['get']();

}
});
var _0x4d74b6=/%20/g,_0x10e2e0=/#.*$/,_0x1b676a=/([?&])_=[^&]*/,_0x5b5218=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x1783f5=/^(?:GET|HEAD)$/,_0x1fe602=/^\/\//,_0xefb700={

},_0x105464={

},_0x273411='*/'['concat']('*'),_0x502549=_0x166892['createElement']('a');
_0x502549['href']=_0x4f300b['href'];
_0x2261f5['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x4f300b['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x4f300b['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x273411,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x2261f5['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x1c0acd,_0x922ff4){
return _0x922ff4?_0x4fd2e5(_0x4fd2e5(_0x1c0acd,_0x2261f5['ajaxSettings']),_0x922ff4):_0x4fd2e5(_0x2261f5['ajaxSettings'],_0x1c0acd);

},'ajaxPrefilter':_0x2f37b3(_0xefb700),'ajaxTransport':_0x2f37b3(_0x105464),'ajax':function(_0x472e22,_0x141c78){
function _0xb86800(_0x5dbee9,_0x1894c4,_0x458d27,_0x5ee8cb){
var _0x267c6a,_0x22eb65,_0x361719,_0x5ca5a6,_0x1ea477=_0x1894c4;
if(!_0x2711f8){
_0x2711f8=!0x0;
_0x1c292f&&_0x3a5a2b['clearTimeout'](_0x1c292f);
_0x29b565=void 0x0;
_0x1385fe=_0x5ee8cb||'';
_0x558d53['readyState']=0x0<_0x5dbee9?0x4:0x0;
_0x5ee8cb=0xc8<=_0x5dbee9&&0x12c>_0x5dbee9||0x130===_0x5dbee9;
if(_0x458d27){
_0x361719=_0x557620;
for(var _0x3f84e1=_0x558d53,_0x968a91,_0x513d5f,_0x7975d6,_0x247a54,_0x269d4c=_0x361719['contents'],_0x4b4762=_0x361719['dataTypes'];
'*'===_0x4b4762[0x0];
)_0x4b4762['shift'](),void 0x0===_0x968a91&&(_0x968a91=_0x361719['mimeType']||_0x3f84e1['getResponseHeader']('Content-Type'));
if(_0x968a91)for(_0x513d5f in _0x269d4c)if(_0x269d4c[_0x513d5f]&&_0x269d4c[_0x513d5f]['test'](_0x968a91)){
_0x4b4762['unshift'](_0x513d5f);
break;

}if(_0x4b4762[0x0]in _0x458d27)_0x7975d6=_0x4b4762[0x0];
else{
for(_0x513d5f in _0x458d27){
if(!_0x4b4762[0x0]||_0x361719['converters'][_0x513d5f+'\x20'+_0x4b4762[0x0]]){
_0x7975d6=_0x513d5f;
break;

}_0x247a54||(_0x247a54=_0x513d5f);

}_0x7975d6=_0x7975d6||_0x247a54;

}_0x361719=_0x458d27=_0x7975d6?(_0x7975d6!==_0x4b4762[0x0]&&_0x4b4762['unshift'](_0x7975d6),_0x458d27[_0x7975d6]):void 0x0;

}var _0x32c697;
_0x2fc60f:{
_0x458d27=_0x557620;
_0x968a91=_0x361719;
_0x513d5f=_0x558d53;
_0x7975d6=_0x5ee8cb;
var _0x46f942,_0x1be29a,_0x56d2ee;
_0x361719={

};
_0x3f84e1=_0x458d27['dataTypes']['slice']();
if(_0x3f84e1[0x1])for(_0x46f942 in _0x458d27['converters'])_0x361719[_0x46f942['toLowerCase']()]=_0x458d27['converters'][_0x46f942];
for(_0x247a54=_0x3f84e1['shift']();
_0x247a54;
)if(_0x458d27['responseFields'][_0x247a54]&&(_0x513d5f[_0x458d27['responseFields'][_0x247a54]]=_0x968a91),!_0x56d2ee&&_0x7975d6&&_0x458d27['dataFilter']&&(_0x968a91=_0x458d27['dataFilter'](_0x968a91,_0x458d27['dataType'])),_0x56d2ee=_0x247a54,_0x247a54=_0x3f84e1['shift']())if('*'===_0x247a54)_0x247a54=_0x56d2ee;
else if('*'!==_0x56d2ee&&_0x56d2ee!==_0x247a54){
if(_0x46f942=_0x361719[_0x56d2ee+'\x20'+_0x247a54]||_0x361719['*\x20'+_0x247a54],!_0x46f942)for(_0x32c697 in _0x361719)if(_0x1be29a=_0x32c697['split']('\x20'),_0x1be29a[0x1]===_0x247a54&&(_0x46f942=_0x361719[_0x56d2ee+'\x20'+_0x1be29a[0x0]]||_0x361719['*\x20'+_0x1be29a[0x0]])){
!0x0===_0x46f942?_0x46f942=_0x361719[_0x32c697]:!0x0!==_0x361719[_0x32c697]&&(_0x247a54=_0x1be29a[0x0],_0x3f84e1['unshift'](_0x1be29a[0x1]));
break;

}if(!0x0!==_0x46f942)if(_0x46f942&&_0x458d27['throws'])_0x968a91=_0x46f942(_0x968a91);
else try{
_0x968a91=_0x46f942(_0x968a91);

}catch(_0x129acf){
_0x32c697={
'state':'parsererror','error':_0x46f942?_0x129acf:'No\x20conversion\x20from\x20'+_0x56d2ee+'\x20to\x20'+_0x247a54
};
break _0x2fc60f;

}
}_0x32c697={
'state':'success','data':_0x968a91
};

}_0x361719=_0x32c697;
_0x5ee8cb?(_0x557620['ifModified']&&(_0x5ca5a6=_0x558d53['getResponseHeader']('Last-Modified'),_0x5ca5a6&&(_0x2261f5['lastModified'][_0x1429ac]=_0x5ca5a6),_0x5ca5a6=_0x558d53['getResponseHeader']('etag'),_0x5ca5a6&&(_0x2261f5['etag'][_0x1429ac]=_0x5ca5a6)),0xcc===_0x5dbee9||'HEAD'===_0x557620['type']?_0x1ea477='nocontent':0x130===_0x5dbee9?_0x1ea477='notmodified':(_0x1ea477=_0x361719['state'],_0x267c6a=_0x361719['data'],_0x22eb65=_0x361719['error'],_0x5ee8cb=!_0x22eb65)):(_0x22eb65=_0x1ea477,!_0x5dbee9&&_0x1ea477||(_0x1ea477='error',0x0>_0x5dbee9&&(_0x5dbee9=0x0)));
_0x558d53['status']=_0x5dbee9;
_0x558d53['statusText']=(_0x1894c4||_0x1ea477)+'';
_0x5ee8cb?_0x40f349['resolveWith'](_0x3688a0,[_0x267c6a,_0x1ea477,_0x558d53]):_0x40f349['rejectWith'](_0x3688a0,[_0x558d53,_0x1ea477,_0x22eb65]);
_0x558d53['statusCode'](_0xa4a313);
_0xa4a313=void 0x0;
_0x4ffbba&&_0x12d8cf['trigger'](_0x5ee8cb?'ajaxSuccess':'ajaxError',[_0x558d53,_0x557620,_0x5ee8cb?_0x267c6a:_0x22eb65]);
_0x55f7e9['fireWith'](_0x3688a0,[_0x558d53,_0x1ea477]);
_0x4ffbba&&(_0x12d8cf['trigger']('ajaxComplete',[_0x558d53,_0x557620]),--_0x2261f5['active']||_0x2261f5['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x472e22&&(_0x141c78=_0x472e22,_0x472e22=void 0x0);
_0x141c78=_0x141c78||{

};
var _0x29b565,_0x1429ac,_0x1385fe,_0xc27eb5,_0x1c292f,_0x18634f,_0x2711f8,_0x4ffbba,_0x1fe54c,_0x1c60ca,_0x557620=_0x2261f5['ajaxSetup']({

},_0x141c78),_0x3688a0=_0x557620['context']||_0x557620,_0x12d8cf=_0x557620['context']&&(_0x3688a0['nodeType']||_0x3688a0['jquery'])?_0x2261f5(_0x3688a0):_0x2261f5['event'],_0x40f349=_0x2261f5['Deferred'](),_0x55f7e9=_0x2261f5['Callbacks']('once\x20memory'),_0xa4a313=_0x557620['statusCode']||{

},_0x2267e5={

},_0x48dab6={

},_0x20972a='canceled',_0x558d53={
'readyState':0x0,'getResponseHeader':function(_0x40606b){
var _0x3df57c;
if(_0x2711f8){
if(!_0xc27eb5)for(_0xc27eb5={

};
_0x3df57c=_0x5b5218['exec'](_0x1385fe);
)_0xc27eb5[_0x3df57c[0x1]['toLowerCase']()]=_0x3df57c[0x2];
_0x3df57c=_0xc27eb5[_0x40606b['toLowerCase']()];

}return null==_0x3df57c?null:_0x3df57c;

},'getAllResponseHeaders':function(){
return _0x2711f8?_0x1385fe:null;

},'setRequestHeader':function(_0x266ae1,_0x11b977){
return null==_0x2711f8&&(_0x266ae1=_0x48dab6[_0x266ae1['toLowerCase']()]=_0x48dab6[_0x266ae1['toLowerCase']()]||_0x266ae1,_0x2267e5[_0x266ae1]=_0x11b977),this;

},'overrideMimeType':function(_0x1422de){
return null==_0x2711f8&&(_0x557620['mimeType']=_0x1422de),this;

},'statusCode':function(_0x13bc0e){
var _0x1eb3e4;
if(_0x13bc0e)if(_0x2711f8)_0x558d53['always'](_0x13bc0e[_0x558d53['status']]);
else for(_0x1eb3e4 in _0x13bc0e)_0xa4a313[_0x1eb3e4]=[_0xa4a313[_0x1eb3e4],_0x13bc0e[_0x1eb3e4]];
return this;

},'abort':function(_0x44ae89){
_0x44ae89=_0x44ae89||_0x20972a;
return _0x29b565&&_0x29b565['abort'](_0x44ae89),_0xb86800(0x0,_0x44ae89),this;

}
};
if(_0x40f349['promise'](_0x558d53),_0x557620['url']=((_0x472e22||_0x557620['url']||_0x4f300b['href'])+'')['replace'](_0x1fe602,_0x4f300b['protocol']+'//'),_0x557620['type']=_0x141c78['method']||_0x141c78['type']||_0x557620['method']||_0x557620['type'],_0x557620['dataTypes']=(_0x557620['dataType']||'*')['toLowerCase']()['match'](_0x1b7e00)||[''],null==_0x557620['crossDomain']){
_0x18634f=_0x166892['createElement']('a');
try{
_0x18634f['href']=_0x557620['url'],_0x18634f['href']=_0x18634f['href'],_0x557620['crossDomain']=_0x502549['protocol']+'//'+_0x502549['host']!=_0x18634f['protocol']+'//'+_0x18634f['host'];

}catch(_0x486cb6){
_0x557620['crossDomain']=!0x0;

}
}if(_0x557620['data']&&_0x557620['processData']&&'string'!=typeof _0x557620['data']&&(_0x557620['data']=_0x2261f5['param'](_0x557620['data'],_0x557620['traditional'])),_0x19f35b(_0xefb700,_0x557620,_0x141c78,_0x558d53),_0x2711f8)return _0x558d53;
(_0x4ffbba=_0x2261f5['event']&&_0x557620['global'])&&0x0===_0x2261f5['active']++&&_0x2261f5['event']['trigger']('ajaxStart');
_0x557620['type']=_0x557620['type']['toUpperCase']();
_0x557620['hasContent']=!_0x1783f5['test'](_0x557620['type']);
_0x1429ac=_0x557620['url']['replace'](_0x10e2e0,'');
_0x557620['hasContent']?_0x557620['data']&&_0x557620['processData']&&0x0===(_0x557620['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x557620['data']=_0x557620['data']['replace'](_0x4d74b6,'+')):(_0x1c60ca=_0x557620['url']['slice'](_0x1429ac['length']),_0x557620['data']&&(_0x1429ac+=(_0x39623a['test'](_0x1429ac)?'&':'?')+_0x557620['data'],delete _0x557620['data']),!0x1===_0x557620['cache']&&(_0x1429ac=_0x1429ac['replace'](_0x1b676a,'$1'),_0x1c60ca=(_0x39623a['test'](_0x1429ac)?'&':'?')+'_='+_0x5023ee++ +_0x1c60ca),_0x557620['url']=_0x1429ac+_0x1c60ca);
_0x557620['ifModified']&&(_0x2261f5['lastModified'][_0x1429ac]&&_0x558d53['setRequestHeader']('If-Modified-Since',_0x2261f5['lastModified'][_0x1429ac]),_0x2261f5['etag'][_0x1429ac]&&_0x558d53['setRequestHeader']('If-None-Match',_0x2261f5['etag'][_0x1429ac]));
(_0x557620['data']&&_0x557620['hasContent']&&!0x1!==_0x557620['contentType']||_0x141c78['contentType'])&&_0x558d53['setRequestHeader']('Content-Type',_0x557620['contentType']);
_0x558d53['setRequestHeader']('Accept',_0x557620['dataTypes'][0x0]&&_0x557620['accepts'][_0x557620['dataTypes'][0x0]]?_0x557620['accepts'][_0x557620['dataTypes'][0x0]]+('*'!==_0x557620['dataTypes'][0x0]?',\x20'+_0x273411+';
\x20q=0.01':''):_0x557620['accepts']['*']);
for(_0x1fe54c in _0x557620['headers'])_0x558d53['setRequestHeader'](_0x1fe54c,_0x557620['headers'][_0x1fe54c]);
if(_0x557620['beforeSend']&&(!0x1===_0x557620['beforeSend']['call'](_0x3688a0,_0x558d53,_0x557620)||_0x2711f8))return _0x558d53['abort']();
if(_0x20972a='abort',_0x55f7e9['add'](_0x557620['complete']),_0x558d53['done'](_0x557620['success']),_0x558d53['fail'](_0x557620['error']),_0x29b565=_0x19f35b(_0x105464,_0x557620,_0x141c78,_0x558d53)){
if(_0x558d53['readyState']=0x1,_0x4ffbba&&_0x12d8cf['trigger']('ajaxSend',[_0x558d53,_0x557620]),_0x2711f8)return _0x558d53;
_0x557620['async']&&0x0<_0x557620['timeout']&&(_0x1c292f=_0x3a5a2b['setTimeout'](function(){
_0x558d53['abort']('timeout');

},_0x557620['timeout']));
try{
_0x2711f8=!0x1,_0x29b565['send'](_0x2267e5,_0xb86800);

}catch(_0x59949b){
if(_0x2711f8)throw _0x59949b;
_0xb86800(-0x1,_0x59949b);

}
}else _0xb86800(-0x1,'No\x20Transport');
return _0x558d53;

},'getJSON':function(_0x10e1a0,_0x234910,_0x559094){
return _0x2261f5['get'](_0x10e1a0,_0x234910,_0x559094,'json');

},'getScript':function(_0x560723,_0xfe78d7){
return _0x2261f5['get'](_0x560723,void 0x0,_0xfe78d7,'script');

}
});
_0x2261f5['each'](['get','post'],function(_0x5c1955,_0x499a47){
_0x2261f5[_0x499a47]=function(_0xc01071,_0x5a8a4a,_0xea31ba,_0x577b82){
return _0x2261f5['isFunction'](_0x5a8a4a)&&(_0x577b82=_0x577b82||_0xea31ba,_0xea31ba=_0x5a8a4a,_0x5a8a4a=void 0x0),_0x2261f5['ajax'](_0x2261f5['extend']({
'url':_0xc01071,'type':_0x499a47,'dataType':_0x577b82,'data':_0x5a8a4a,'success':_0xea31ba
},_0x2261f5['isPlainObject'](_0xc01071)&&_0xc01071));

};

});
_0x2261f5['_evalUrl']=function(_0x564702){
return _0x2261f5['ajax']({
'url':_0x564702,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x2261f5['fn']['extend']({
'wrapAll':function(_0x3fed3d){
var _0x4ccc29;
return this[0x0]&&(_0x2261f5['isFunction'](_0x3fed3d)&&(_0x3fed3d=_0x3fed3d['call'](this[0x0])),_0x4ccc29=_0x2261f5(_0x3fed3d,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x4ccc29['insertBefore'](this[0x0]),_0x4ccc29['map'](function(){
for(var _0x3fb211=this;
_0x3fb211['firstElementChild'];
)_0x3fb211=_0x3fb211['firstElementChild'];
return _0x3fb211;

})['append'](this)),this;

},'wrapInner':function(_0x1fea62){
return _0x2261f5['isFunction'](_0x1fea62)?this['each'](function(_0x1b6818){
_0x2261f5(this)['wrapInner'](_0x1fea62['call'](this,_0x1b6818));

}):this['each'](function(){
var _0x437da2=_0x2261f5(this),_0x30fcb1=_0x437da2['contents']();
_0x30fcb1['length']?_0x30fcb1['wrapAll'](_0x1fea62):_0x437da2['append'](_0x1fea62);

});

},'wrap':function(_0x45a9b4){
var _0x91f958=_0x2261f5['isFunction'](_0x45a9b4);
return this['each'](function(_0x346188){
_0x2261f5(this)['wrapAll'](_0x91f958?_0x45a9b4['call'](this,_0x346188):_0x45a9b4);

});

},'unwrap':function(_0x3271b3){
return this['parent'](_0x3271b3)['not']('body')['each'](function(){
_0x2261f5(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x2261f5['expr']['pseudos']['hidden']=function(_0x22edea){
return!_0x2261f5['expr']['pseudos']['visible'](_0x22edea);

};
_0x2261f5['expr']['pseudos']['visible']=function(_0x17fffd){
return!(!_0x17fffd['offsetWidth']&&!_0x17fffd['offsetHeight']&&!_0x17fffd['getClientRects']()['length']);

};
_0x2261f5['ajaxSettings']['xhr']=function(){
try{
return new _0x3a5a2b['XMLHttpRequest']();

}catch(_0x398410){

}
};
var _0x19ff94={
'0':0xc8,1223:0xcc
},_0x28b4d1=_0x2261f5['ajaxSettings']['xhr']();
_0x1586ea['cors']=!!_0x28b4d1&&'withCredentials'in _0x28b4d1;
_0x1586ea['ajax']=_0x28b4d1=!!_0x28b4d1;
_0x2261f5['ajaxTransport'](function(_0x379651){
var _0x590711,_0x3e2e49;
if(_0x1586ea['cors']||_0x28b4d1&&!_0x379651['crossDomain'])return{
'send':function(_0x38f552,_0x4aa999){
var _0x5c697d,_0x447729=_0x379651['xhr']();
if(_0x447729['open'](_0x379651['type'],_0x379651['url'],_0x379651['async'],_0x379651['username'],_0x379651['password']),_0x379651['xhrFields'])for(_0x5c697d in _0x379651['xhrFields'])_0x447729[_0x5c697d]=_0x379651['xhrFields'][_0x5c697d];
_0x379651['mimeType']&&_0x447729['overrideMimeType']&&_0x447729['overrideMimeType'](_0x379651['mimeType']);
_0x379651['crossDomain']||_0x38f552['X-Requested-With']||(_0x38f552['X-Requested-With']='XMLHttpRequest');
for(_0x5c697d in _0x38f552)_0x447729['setRequestHeader'](_0x5c697d,_0x38f552[_0x5c697d]);
_0x590711=function(_0x1f5f60){
return function(){
_0x590711&&(_0x590711=_0x3e2e49=_0x447729['onload']=_0x447729['onerror']=_0x447729['onabort']=_0x447729['onreadystatechange']=null,'abort'===_0x1f5f60?_0x447729['abort']():'error'===_0x1f5f60?'number'!=typeof _0x447729['status']?_0x4aa999(0x0,'error'):_0x4aa999(_0x447729['status'],_0x447729['statusText']):_0x4aa999(_0x19ff94[_0x447729['status']]||_0x447729['status'],_0x447729['statusText'],'text'!==(_0x447729['responseType']||'text')||'string'!=typeof _0x447729['responseText']?{
'binary':_0x447729['response']
}:{
'text':_0x447729['responseText']
},_0x447729['getAllResponseHeaders']()));

};

};
_0x447729['onload']=_0x590711();
_0x3e2e49=_0x447729['onerror']=_0x590711('error');
void 0x0!==_0x447729['onabort']?_0x447729['onabort']=_0x3e2e49:_0x447729['onreadystatechange']=function(){
0x4===_0x447729['readyState']&&_0x3a5a2b['setTimeout'](function(){
_0x590711&&_0x3e2e49();

});

};
_0x590711=_0x590711('abort');
try{
_0x447729['send'](_0x379651['hasContent']&&_0x379651['data']||null);

}catch(_0x4719f5){
if(_0x590711)throw _0x4719f5;

}
},'abort':function(){
_0x590711&&_0x590711();

}
};

});
_0x2261f5['ajaxPrefilter'](function(_0x5d03b1){
_0x5d03b1['crossDomain']&&(_0x5d03b1['contents']['script']=!0x1);

});
_0x2261f5['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x574a6c){
return _0x2261f5['globalEval'](_0x574a6c),_0x574a6c;

}
}
});
_0x2261f5['ajaxPrefilter']('script',function(_0x9613bb){
void 0x0===_0x9613bb['cache']&&(_0x9613bb['cache']=!0x1);
_0x9613bb['crossDomain']&&(_0x9613bb['type']='GET');

});
_0x2261f5['ajaxTransport']('script',function(_0x4924bd){
if(_0x4924bd['crossDomain']){
var _0x346aa5,_0x3ef8e3;
return{
'send':function(_0x303496,_0x27abc0){
_0x346aa5=_0x2261f5('<script>')['prop']({
'charset':_0x4924bd['scriptCharset'],'src':_0x4924bd['url']
})['on']('load\x20error',_0x3ef8e3=function(_0x38ca14){
_0x346aa5['remove']();
_0x3ef8e3=null;
_0x38ca14&&_0x27abc0('error'===_0x38ca14['type']?0x194:0xc8,_0x38ca14['type']);

});
_0x166892['head']['appendChild'](_0x346aa5[0x0]);

},'abort':function(){
_0x3ef8e3&&_0x3ef8e3();

}
};

}
});
var _0x54b08f=[],_0x21578e=/(=)\?(?=&|$)|\?\?/;
_0x2261f5['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x2ee489=_0x54b08f['pop']()||_0x2261f5['expando']+'_'+_0x5023ee++;
return this[_0x2ee489]=!0x0,_0x2ee489;

}
});
_0x2261f5['ajaxPrefilter']('json\x20jsonp',function(_0x2e6660,_0x557c31,_0x1bfa23){
var _0x1e8720,_0x5834ee,_0x2b5f50,_0x14a00a=!0x1!==_0x2e6660['jsonp']&&(_0x21578e['test'](_0x2e6660['url'])?'url':'string'==typeof _0x2e6660['data']&&0x0===(_0x2e6660['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x21578e['test'](_0x2e6660['data'])&&'data');
if(_0x14a00a||'jsonp'===_0x2e6660['dataTypes'][0x0])return _0x1e8720=_0x2e6660['jsonpCallback']=_0x2261f5['isFunction'](_0x2e6660['jsonpCallback'])?_0x2e6660['jsonpCallback']():_0x2e6660['jsonpCallback'],_0x14a00a?_0x2e6660[_0x14a00a]=_0x2e6660[_0x14a00a]['replace'](_0x21578e,'$1'+_0x1e8720):!0x1!==_0x2e6660['jsonp']&&(_0x2e6660['url']+=(_0x39623a['test'](_0x2e6660['url'])?'&':'?')+_0x2e6660['jsonp']+'='+_0x1e8720),_0x2e6660['converters']['script\x20json']=function(){
return _0x2b5f50||_0x2261f5['error'](_0x1e8720+'\x20was\x20not\x20called'),_0x2b5f50[0x0];

},_0x2e6660['dataTypes'][0x0]='json',_0x5834ee=_0x3a5a2b[_0x1e8720],_0x3a5a2b[_0x1e8720]=function(){
_0x2b5f50=arguments;

},_0x1bfa23['always'](function(){
void 0x0===_0x5834ee?_0x2261f5(_0x3a5a2b)['removeProp'](_0x1e8720):_0x3a5a2b[_0x1e8720]=_0x5834ee;
_0x2e6660[_0x1e8720]&&(_0x2e6660['jsonpCallback']=_0x557c31['jsonpCallback'],_0x54b08f['push'](_0x1e8720));
_0x2b5f50&&_0x2261f5['isFunction'](_0x5834ee)&&_0x5834ee(_0x2b5f50[0x0]);
_0x2b5f50=_0x5834ee=void 0x0;

}),'script';

});
var _0x79252a=_0x1586ea,_0xd37e32,_0x4565a0=_0x166892['implementation']['createHTMLDocument']('')['body'];
_0xd37e32=(_0x4565a0['innerHTML']='<form></form><form></form>',0x2===_0x4565a0['childNodes']['length']);
_0x79252a['createHTMLDocument']=_0xd37e32;
_0x2261f5['parseHTML']=function(_0x3653d8,_0x376858,_0x571425){
if('string'!=typeof _0x3653d8)return[];
'boolean'==typeof _0x376858&&(_0x571425=_0x376858,_0x376858=!0x1);
var _0x226324,_0x35318a,_0x145a16;
return _0x376858||(_0x1586ea['createHTMLDocument']?(_0x376858=_0x166892['implementation']['createHTMLDocument'](''),_0x226324=_0x376858['createElement']('base'),_0x226324['href']=_0x166892['location']['href'],_0x376858['head']['appendChild'](_0x226324)):_0x376858=_0x166892),_0x35318a=_0x2c276f['exec'](_0x3653d8),_0x145a16=!_0x571425&&[],_0x35318a?[_0x376858['createElement'](_0x35318a[0x1])]:(_0x35318a=_0x5559a8([_0x3653d8],_0x376858,_0x145a16),_0x145a16&&_0x145a16['length']&&_0x2261f5(_0x145a16)['remove'](),_0x2261f5['merge']([],_0x35318a['childNodes']));

};
_0x2261f5['fn']['load']=function(_0x5ca368,_0x41b950,_0x47a8e9){
var _0x326414,_0x22d601,_0x15d346,_0x104fa2=this,_0x11c2e0=_0x5ca368['indexOf']('\x20');
return-0x1<_0x11c2e0&&(_0x326414=_0x2161ce(_0x5ca368['slice'](_0x11c2e0)),_0x5ca368=_0x5ca368['slice'](0x0,_0x11c2e0)),_0x2261f5['isFunction'](_0x41b950)?(_0x47a8e9=_0x41b950,_0x41b950=void 0x0):_0x41b950&&'object'==typeof _0x41b950&&(_0x22d601='POST'),0x0<_0x104fa2['length']&&_0x2261f5['ajax']({
'url':_0x5ca368,'type':_0x22d601||'GET','dataType':'html','data':_0x41b950
})['done'](function(_0x2d63f3){
_0x15d346=arguments;
_0x104fa2['html'](_0x326414?_0x2261f5('<div>')['append'](_0x2261f5['parseHTML'](_0x2d63f3))['find'](_0x326414):_0x2d63f3);

})['always'](_0x47a8e9&&function(_0x2cc2ca,_0x1bbf77){
_0x104fa2['each'](function(){
_0x47a8e9['apply'](this,_0x15d346||[_0x2cc2ca['responseText'],_0x1bbf77,_0x2cc2ca]);

});

}),this;

};
_0x2261f5['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x2f5355,_0x79a0c5){
_0x2261f5['fn'][_0x79a0c5]=function(_0xe8c72a){
return this['on'](_0x79a0c5,_0xe8c72a);

};

});
_0x2261f5['expr']['pseudos']['animated']=function(_0x1c63c9){
return _0x2261f5['grep'](_0x2261f5['timers'],function(_0x35cf4a){
return _0x1c63c9===_0x35cf4a['elem'];

})['length'];

};
_0x2261f5['offset']={
'setOffset':function(_0x1d514c,_0x48838f,_0x5792f1){
var _0x274367,_0x54f9e7,_0x333b45,_0xd56d1e,_0x23a0f0,_0x5b703b,_0x44a22c=_0x2261f5['css'](_0x1d514c,'position'),_0x2616f1=_0x2261f5(_0x1d514c),_0x2425b9={

};
'static'===_0x44a22c&&(_0x1d514c['style']['position']='relative');
_0x23a0f0=_0x2616f1['offset']();
_0x333b45=_0x2261f5['css'](_0x1d514c,'top');
_0x5b703b=_0x2261f5['css'](_0x1d514c,'left');
('absolute'===_0x44a22c||'fixed'===_0x44a22c)&&-0x1<(_0x333b45+_0x5b703b)['indexOf']('auto')?(_0x274367=_0x2616f1['position'](),_0xd56d1e=_0x274367['top'],_0x54f9e7=_0x274367['left']):(_0xd56d1e=parseFloat(_0x333b45)||0x0,_0x54f9e7=parseFloat(_0x5b703b)||0x0);
_0x2261f5['isFunction'](_0x48838f)&&(_0x48838f=_0x48838f['call'](_0x1d514c,_0x5792f1,_0x2261f5['extend']({

},_0x23a0f0)));
null!=_0x48838f['top']&&(_0x2425b9['top']=_0x48838f['top']-_0x23a0f0['top']+_0xd56d1e);
null!=_0x48838f['left']&&(_0x2425b9['left']=_0x48838f['left']-_0x23a0f0['left']+_0x54f9e7);
'using'in _0x48838f?_0x48838f['using']['call'](_0x1d514c,_0x2425b9):_0x2616f1['css'](_0x2425b9);

}
};
_0x2261f5['fn']['extend']({
'offset':function(_0x47a89c){
if(arguments['length'])return void 0x0===_0x47a89c?this:this['each'](function(_0x4bc1f9){
_0x2261f5['offset']['setOffset'](this,_0x47a89c,_0x4bc1f9);

});
var _0x154188,_0x5a38c5,_0x421bb1,_0x37fcb9,_0x49c0d4=this[0x0];
if(_0x49c0d4)return _0x49c0d4['getClientRects']()['length']?(_0x421bb1=_0x49c0d4['getBoundingClientRect'](),_0x154188=_0x49c0d4['ownerDocument'],_0x5a38c5=_0x154188['documentElement'],_0x37fcb9=_0x154188['defaultView'],{
'top':_0x421bb1['top']+_0x37fcb9['pageYOffset']-_0x5a38c5['clientTop'],'left':_0x421bb1['left']+_0x37fcb9['pageXOffset']-_0x5a38c5['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x4c8a46,_0x4fb86d,_0x583ffa=this[0x0],_0x3efab6={
'top':0x0,'left':0x0
};
return'fixed'===_0x2261f5['css'](_0x583ffa,'position')?_0x4fb86d=_0x583ffa['getBoundingClientRect']():(_0x4c8a46=this['offsetParent'](),_0x4fb86d=this['offset'](),_0x139876(_0x4c8a46[0x0],'html')||(_0x3efab6=_0x4c8a46['offset']()),_0x3efab6={
'top':_0x3efab6['top']+_0x2261f5['css'](_0x4c8a46[0x0],'borderTopWidth',!0x0),'left':_0x3efab6['left']+_0x2261f5['css'](_0x4c8a46[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x4fb86d['top']-_0x3efab6['top']-_0x2261f5['css'](_0x583ffa,'marginTop',!0x0),'left':_0x4fb86d['left']-_0x3efab6['left']-_0x2261f5['css'](_0x583ffa,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x4294ce=this['offsetParent'];
_0x4294ce&&'static'===_0x2261f5['css'](_0x4294ce,'position');
)_0x4294ce=_0x4294ce['offsetParent'];
return _0x4294ce||_0x351365;

});

}
});
_0x2261f5['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x1b35ca,_0x300b22){
var _0x5636ff='pageYOffset'===_0x300b22;
_0x2261f5['fn'][_0x1b35ca]=function(_0x308644){
return _0x5dfdda(this,function(_0x359f3d,_0x243e8c,_0x34d6ef){
var _0x49828c;
return _0x2261f5['isWindow'](_0x359f3d)?_0x49828c=_0x359f3d:0x9===_0x359f3d['nodeType']&&(_0x49828c=_0x359f3d['defaultView']),void 0x0===_0x34d6ef?_0x49828c?_0x49828c[_0x300b22]:_0x359f3d[_0x243e8c]:void(_0x49828c?_0x49828c['scrollTo'](_0x5636ff?_0x49828c['pageXOffset']:_0x34d6ef,_0x5636ff?_0x34d6ef:_0x49828c['pageYOffset']):_0x359f3d[_0x243e8c]=_0x34d6ef);

},_0x1b35ca,_0x308644,arguments['length']);

};

});
_0x2261f5['each'](['top','left'],function(_0x5a8859,_0x3d63f3){
_0x2261f5['cssHooks'][_0x3d63f3]=_0xa2898e(_0x1586ea['pixelPosition'],function(_0x43d0da,_0x27244e){
if(_0x27244e)return _0x27244e=_0x1e73b3(_0x43d0da,_0x3d63f3),_0x455adc['test'](_0x27244e)?_0x2261f5(_0x43d0da)['position']()[_0x3d63f3]+'px':_0x27244e;

});

});
_0x2261f5['each']({
'Height':'height','Width':'width'
},function(_0x2e5967,_0x501c43){
_0x2261f5['each']({
'padding':'inner'+_0x2e5967,'content':_0x501c43,'':'outer'+_0x2e5967
},function(_0x5dd861,_0x45cc01){
_0x2261f5['fn'][_0x45cc01]=function(_0x554a7e,_0x477eff){
var _0x4afff3=arguments['length']&&(_0x5dd861||'boolean'!=typeof _0x554a7e),_0x107635=_0x5dd861||(!0x0===_0x554a7e||!0x0===_0x477eff?'margin':'border');
return _0x5dfdda(this,function(_0x50fe58,_0x43daea,_0x4165eb){
var _0xd08242;
return _0x2261f5['isWindow'](_0x50fe58)?0x0===_0x45cc01['indexOf']('outer')?_0x50fe58['inner'+_0x2e5967]:_0x50fe58['document']['documentElement']['client'+_0x2e5967]:0x9===_0x50fe58['nodeType']?(_0xd08242=_0x50fe58['documentElement'],Math['max'](_0x50fe58['body']['scroll'+_0x2e5967],_0xd08242['scroll'+_0x2e5967],_0x50fe58['body']['offset'+_0x2e5967],_0xd08242['offset'+_0x2e5967],_0xd08242['client'+_0x2e5967])):void 0x0===_0x4165eb?_0x2261f5['css'](_0x50fe58,_0x43daea,_0x107635):_0x2261f5['style'](_0x50fe58,_0x43daea,_0x4165eb,_0x107635);

},_0x501c43,_0x4afff3?_0x554a7e:void 0x0,_0x4afff3);

};

});

});
_0x2261f5['fn']['extend']({
'bind':function(_0x310e82,_0x40e3bf,_0x376c33){
return this['on'](_0x310e82,null,_0x40e3bf,_0x376c33);

},'unbind':function(_0x4ce80b,_0x1eb48f){
return this['off'](_0x4ce80b,null,_0x1eb48f);

},'delegate':function(_0x1aeadc,_0x548cbc,_0x4f7bbc,_0x12b837){
return this['on'](_0x548cbc,_0x1aeadc,_0x4f7bbc,_0x12b837);

},'undelegate':function(_0x18debd,_0x21cb5a,_0x249f6b){
return 0x1===arguments['length']?this['off'](_0x18debd,'**'):this['off'](_0x21cb5a,_0x18debd||'**',_0x249f6b);

}
});
_0x2261f5['holdReady']=function(_0x32b51d){
_0x32b51d?_0x2261f5['readyWait']++:_0x2261f5['ready'](!0x0);

};
_0x2261f5['isArray']=Array['isArray'];
_0x2261f5['parseJSON']=JSON['parse'];
_0x2261f5['nodeName']=_0x139876;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x2261f5;

});
var _0x158c09=_0x3a5a2b['jQuery'],_0x5ef2d8=_0x3a5a2b['$'];
return _0x2261f5['noConflict']=function(_0x233924){
return _0x3a5a2b['$']===_0x2261f5&&(_0x3a5a2b['$']=_0x5ef2d8),_0x233924&&_0x3a5a2b['jQuery']===_0x2261f5&&(_0x3a5a2b['jQuery']=_0x158c09),_0x2261f5;

},_0x4776bf||(_0x3a5a2b['jQuery']=_0x3a5a2b['$']=_0x2261f5),_0x2261f5;

});
function getInternetExplorerVersion(){
var _0x590fc8=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x590fc8=parseFloat(RegExp['$1']));
return _0x590fc8;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x12c5be){
for(var _0x43b4bb=window['location']['search']['substring'](0x1)['split']('&'),_0x4b7a73=0x0;
_0x4b7a73<_0x43b4bb['length'];
_0x4b7a73++){
var _0x2255c1=_0x43b4bb[_0x4b7a73]['match'](/([^=]+?)=(.+)/);
if(_0x2255c1&&decodeURIComponent(_0x2255c1[0x1])==_0x12c5be)return decodeURIComponent(_0x2255c1[0x2]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x407c5e,_0x1a79f1){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x1a79f1||null;
this['settings']={

};
for(var _0x45706e in this['defaults'])this['settings'][_0x45706e]=this['defaults'][_0x45706e];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x407c5e))for(var _0x320a2e in _0x407c5e)this['settings'][_0x320a2e]=_0x407c5e[_0x320a2e];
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
var _0x4454f8=this,_0x38a72c=this['settings'],_0x2bb7cb={

},_0x15f774;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x2bb7cb=jukebox['Manager']['features']);
if(!0x0===_0x2bb7cb['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x1ddcfd=function(_0xcc6cf6){
_0x4454f8['__addToManager'](_0xcc6cf6);

};
this['context']['addEventListener']('canplaythrough',_0x1ddcfd,!0x0);
window['setTimeout'](function(){
_0x4454f8['context']['removeEventListener']('canplaythrough',_0x1ddcfd,!0x0);
_0x1ddcfd('timeout');

},_0x38a72c['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x15f774 in this['HTML5API'])this[_0x15f774]=this['HTML5API'][_0x15f774];
0x1<_0x2bb7cb['channels']?!0x0===_0x38a72c['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x38a72c['spritemap'][_0x38a72c['autoplay']]&&this['play'](_0x38a72c['autoplay']):0x1===_0x2bb7cb['channels']&&void 0x0!==_0x38a72c['spritemap'][_0x38a72c['autoplay']]&&(this['backgroundMusic']=_0x38a72c['spritemap'][_0x38a72c['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x38a72c['autoplay']));
0x1==_0x2bb7cb['channels']&&!0x0!==_0x38a72c['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x4454f8['isPlaying']&&(_0x4454f8['pause'](),_0x4454f8['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x4454f8['__wasAutoPaused']&&(_0x4454f8['resume'](),delete _0x4454f8['_wasAutoPaused']);

}));

}else if(!0x0===_0x2bb7cb['flashaudio']){
for(_0x15f774 in this['FLASHAPI'])this[_0x15f774]=this['FLASHAPI'][_0x15f774];
_0x2bb7cb=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x38a72c['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x2bb7cb);
!0x0===_0x38a72c['autoplay']?this['play'](0x0):_0x38a72c['spritemap'][_0x38a72c['autoplay']]&&this['play'](_0x38a72c['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x52c5b9){
var _0xb9e75f,_0x533ab1=this['settings']['flashMediaElement'],_0x5d4610,_0x298be2={
'flashvars':_0x52c5b9['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0xb9e75f=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0xb9e75f);
var _0x1052c7=document['createElement']('object');
_0x1052c7['id']='jukebox-flashstream-'+this['id'];
_0x1052c7['setAttribute']('type','application/x-shockwave-flash');
_0x1052c7['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x1052c7['setAttribute']('width','0');
_0x1052c7['setAttribute']('height','0');
_0x298be2['movie']=_0x533ab1+'?x='+(Date['now']?Date['now']():+new Date());
_0x298be2['flashvars']=_0x52c5b9['join']('&amp;
');
for(_0x5d4610 in _0x298be2)_0x52c5b9=document['createElement']('param'),_0x52c5b9['setAttribute']('name',_0x5d4610),_0x52c5b9['setAttribute']('value',_0x298be2[_0x5d4610]),_0x1052c7['appendChild'](_0x52c5b9);
_0xb9e75f['outerHTML']=_0x1052c7['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0xb9e75f=document['createElement']('embed');
_0xb9e75f['id']='jukebox-flashstream-'+this['id'];
_0xb9e75f['setAttribute']('type','application/x-shockwave-flash');
_0xb9e75f['setAttribute']('width','100');
_0xb9e75f['setAttribute']('height','100');
_0x298be2['play']=!0x1;
_0x298be2['loop']=!0x1;
_0x298be2['src']=_0x533ab1+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x5d4610 in _0x298be2)_0xb9e75f['setAttribute'](_0x5d4610,_0x298be2[_0x5d4610]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0xb9e75f);
this['context']=_0xb9e75f;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x338eab=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x338eab,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x338eab-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x217568,_0x28ae58){
if(null!==this['isPlaying']&&!0x0!==_0x28ae58)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x217568,this['id']);
else{
var _0x30ea0d=this['settings']['spritemap'],_0x582cf7;
if(void 0x0!==_0x30ea0d[_0x217568])_0x582cf7=_0x30ea0d[_0x217568]['start'];
else if('number'===typeof _0x217568){
_0x582cf7=_0x217568;
for(var _0x1cf9dc in _0x30ea0d)if(_0x582cf7>=_0x30ea0d[_0x1cf9dc]['start']&&_0x582cf7<=_0x30ea0d[_0x1cf9dc]['end']){
_0x217568=_0x1cf9dc;
break;

}
}void 0x0!==_0x582cf7&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x30ea0d[_0x217568])&&(this['isPlaying']=this['settings']['spritemap'][_0x217568],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x582cf7));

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

},'resume':function(_0x554930){
_0x554930='number'===typeof _0x554930?_0x554930:this['__lastPosition'];
if(null!==_0x554930)return this['play'](_0x554930),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x1d9fe7){
this['context']['volume']=_0x1d9fe7;
return 0.0001>Math['abs'](this['context']['volume']-_0x1d9fe7)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x5c32c9){
try{
return this['context']['currentTime']=_0x5c32c9,!0x0;

}catch(_0x406900){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x5acb2a){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x5acb2a),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0xe324e1){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0xe324e1):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x292f4a){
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
for(var _0x3a4385 in this['defaults'])this['settings'][_0x3a4385]=this['defaults'][_0x3a4385];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x292f4a))for(var _0x98a30f in _0x292f4a)this['settings'][_0x98a30f]=_0x292f4a[_0x98a30f];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0xa327dc=window['Audio']&&new Audio();
if(_0xa327dc&&_0xa327dc['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x3ec7ef=[{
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
}],_0x332420,_0x24c6cb,_0x4e3b94=0x0,_0x35581b=_0x3ec7ef['length'];
_0x4e3b94<_0x35581b;
_0x4e3b94++)if(_0x24c6cb=_0x3ec7ef[_0x4e3b94]['e'],_0x3ec7ef[_0x4e3b94]['m']['length']&&'object'===typeof _0x3ec7ef[_0x4e3b94]['m'])for(var _0x37c7d8=0x0,_0x27a2dc=_0x3ec7ef[_0x4e3b94]['m']['length'];
_0x37c7d8<_0x27a2dc;
_0x37c7d8++)if(_0x332420=_0x3ec7ef[_0x4e3b94]['m'][_0x37c7d8],''!==_0xa327dc['canPlayType'](_0x332420)){
this['codecs'][_0x24c6cb]=_0x332420;
break;

}else this['codecs'][_0x24c6cb]||(this['codecs'][_0x24c6cb]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0xa327dc['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0xa327dc['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x194b8b){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x35828e){
return this['__players']&&void 0x0!==this['__players'][_0x35828e]?this['__players'][_0x35828e]:null;

},'__getClone':function(_0x5eb6e5,_0x202076){
for(var _0x54fe04 in this['__clones']){
var _0x2b6c9e=this['__clones'][_0x54fe04];
if(null===_0x2b6c9e['isPlaying']&&_0x2b6c9e['origin']===_0x5eb6e5)return _0x2b6c9e;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x202076)){
_0x54fe04={

};
for(var _0x9a2543 in _0x202076)_0x54fe04[_0x9a2543]=_0x202076[_0x9a2543];
_0x54fe04['autoplay']=!0x1;
_0x9a2543=new jukebox['Player'](_0x54fe04,_0x5eb6e5);
_0x9a2543['isClone']=!0x0;
_0x9a2543['wasReady']=!0x1;
return this['__clones'][_0x9a2543['id']]=_0x9a2543;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x558e19=this['__queue'][0x0],_0x216fe4=this['__getPlayerById'](_0x558e19['origin']);
if(null!==_0x216fe4){
var _0x1e0ad7=this['__getClone'](_0x558e19['origin'],_0x216fe4['settings']);
null!==_0x1e0ad7&&(!0x0===this['features']['volume']&&(_0x216fe4=this['__players'][_0x558e19['origin']])&&_0x1e0ad7['setVolume'](_0x216fe4['getVolume']()),this['add'](_0x1e0ad7),_0x1e0ad7['play'](_0x558e19['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x1e0ad7 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x558e19=this['__queue'][0x0],_0x216fe4=this['__getPlayerById'](_0x558e19['origin']),null!==_0x216fe4&&_0x216fe4['play'](_0x558e19['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x558e19=this['__players'][_0x1e0ad7],_0x216fe4=_0x558e19['getCurrentTime']()||0x0,_0x558e19['isPlaying']&&!0x1===_0x558e19['wasReady']?_0x558e19['wasReady']=_0x558e19['setCurrentTime'](_0x558e19['isPlaying']['start']):_0x558e19['isPlaying']&&!0x0===_0x558e19['wasReady']?_0x216fe4>_0x558e19['isPlaying']['end']&&(!0x0===_0x558e19['isPlaying']['loop']?_0x558e19['play'](_0x558e19['isPlaying']['start'],!0x0):_0x558e19['stop']()):_0x558e19['isClone']&&null===_0x558e19['isPlaying']?this['remove'](_0x558e19):void 0x0!==_0x558e19['backgroundMusic']&&null===_0x558e19['isPlaying']&&_0x216fe4>_0x558e19['backgroundMusic']['end']&&_0x558e19['backgroundHackForiOS']();

},'getPlayableResource':function(_0x3a4019){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x3a4019)&&(_0x3a4019=[_0x3a4019]);
for(var _0x20e435=0x0,_0x182d95=_0x3a4019['length'];
_0x20e435<_0x182d95;
_0x20e435++){
var _0x58b859=_0x3a4019[_0x20e435],_0x58d249=_0x58b859['match'](/\.([^\.]*)$/)[0x1];
if(_0x58d249&&this['codecs'][_0x58d249])return _0x58b859;

}return null;

},'add':function(_0x4c3f06){
return _0x4c3f06 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x4c3f06['id']]?(this['__playersLength']++,this['__players'][_0x4c3f06['id']]=_0x4c3f06,!0x0):!0x1;

},'remove':function(_0x1b5153){
return _0x1b5153 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x1b5153['id']]?(this['__playersLength']--,delete this['__players'][_0x1b5153['id']],!0x0):!0x1;

},'addToQueue':function(_0x32cefc,_0xb03e2f){
return('string'===typeof _0x32cefc||'number'===typeof _0x32cefc)&&void 0x0!==this['__players'][_0xb03e2f]?(this['__queue']['push']({
'pointer':_0x32cefc,'origin':_0xb03e2f
}),!0x0):!0x1;

}
};
(function(){
var _0x2ca7fc=function(){
this['init']();

};
_0x2ca7fc['prototype']={
'init':function(){
var _0x3e757d=this||_0x5f2f15;
_0x3e757d['_counter']=0x3e8;
_0x3e757d['_html5AudioPool']=[];
_0x3e757d['html5PoolSize']=0xa;
_0x3e757d['_codecs']={

};
_0x3e757d['_howls']=[];
_0x3e757d['_muted']=!0x1;
_0x3e757d['_volume']=0x1;
_0x3e757d['_canPlayEvent']='canplaythrough';
_0x3e757d['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x3e757d['masterGain']=null;
_0x3e757d['noAudio']=!0x1;
_0x3e757d['usingWebAudio']=!0x0;
_0x3e757d['autoSuspend']=!0x1;
_0x3e757d['ctx']=null;
_0x3e757d['autoUnlock']=!0x0;
_0x3e757d['_setup']();
return _0x3e757d;

},'volume':function(_0x1c6bdb){
var _0xebfa04=this||_0x5f2f15;
_0x1c6bdb=parseFloat(_0x1c6bdb);
_0xebfa04['ctx']||_0x1d1071();
if('undefined'!==typeof _0x1c6bdb&&0x0<=_0x1c6bdb&&0x1>=_0x1c6bdb){
_0xebfa04['_volume']=_0x1c6bdb;
if(_0xebfa04['_muted'])return _0xebfa04;
_0xebfa04['usingWebAudio']&&_0xebfa04['masterGain']['gain']['setValueAtTime'](_0x1c6bdb,_0x5f2f15['ctx']['currentTime']);
for(var _0x4e6b64=0x0;
_0x4e6b64<_0xebfa04['_howls']['length'];
_0x4e6b64++)if(!_0xebfa04['_howls'][_0x4e6b64]['_webAudio'])for(var _0x1a5b07=_0xebfa04['_howls'][_0x4e6b64]['_getSoundIds'](),_0x3dda12=0x0;
_0x3dda12<_0x1a5b07['length'];
_0x3dda12++){
var _0x30ae8d=_0xebfa04['_howls'][_0x4e6b64]['_soundById'](_0x1a5b07[_0x3dda12]);
_0x30ae8d&&_0x30ae8d['_node']&&(_0x30ae8d['_node']['volume']=_0x30ae8d['_volume']*_0x1c6bdb);

}return _0xebfa04;

}return _0xebfa04['_volume'];

},'mute':function(_0xafa138){
var _0x180b3a=this||_0x5f2f15;
_0x180b3a['ctx']||_0x1d1071();
_0x180b3a['_muted']=_0xafa138;
_0x180b3a['usingWebAudio']&&_0x180b3a['masterGain']['gain']['setValueAtTime'](_0xafa138?0x0:_0x180b3a['_volume'],_0x5f2f15['ctx']['currentTime']);
for(var _0x57c115=0x0;
_0x57c115<_0x180b3a['_howls']['length'];
_0x57c115++)if(!_0x180b3a['_howls'][_0x57c115]['_webAudio'])for(var _0x3966ee=_0x180b3a['_howls'][_0x57c115]['_getSoundIds'](),_0x3b7833=0x0;
_0x3b7833<_0x3966ee['length'];
_0x3b7833++){
var _0x538149=_0x180b3a['_howls'][_0x57c115]['_soundById'](_0x3966ee[_0x3b7833]);
_0x538149&&_0x538149['_node']&&(_0x538149['_node']['muted']=_0xafa138?!0x0:_0x538149['_muted']);

}return _0x180b3a;

},'stop':function(){
for(var _0x3c743f=this||_0x5f2f15,_0x4abd0c=0x0;
_0x4abd0c<_0x3c743f['_howls']['length'];
_0x4abd0c++)_0x3c743f['_howls'][_0x4abd0c]['stop']();
return _0x3c743f;

},'unload':function(){
for(var _0x3f29c6=this||_0x5f2f15,_0x5b4ec6=_0x3f29c6['_howls']['length']-0x1;
0x0<=_0x5b4ec6;
_0x5b4ec6--)_0x3f29c6['_howls'][_0x5b4ec6]['unload']();
_0x3f29c6['usingWebAudio']&&_0x3f29c6['ctx']&&'undefined'!==typeof _0x3f29c6['ctx']['close']&&(_0x3f29c6['ctx']['close'](),_0x3f29c6['ctx']=null,_0x1d1071());
return _0x3f29c6;

},'codecs':function(_0x580629){
return(this||_0x5f2f15)['_codecs'][_0x580629['replace'](/^x-/,'')];

},'_setup':function(){
var _0x416bda=this||_0x5f2f15;
_0x416bda['state']=_0x416bda['ctx']?_0x416bda['ctx']['state']||'suspended':'suspended';
_0x416bda['_autoSuspend']();
if(!_0x416bda['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x2b5026=new Audio();
'undefined'===typeof _0x2b5026['oncanplaythrough']&&(_0x416bda['_canPlayEvent']='canplay');

}catch(_0x175851){
_0x416bda['noAudio']=!0x0;

}else _0x416bda['noAudio']=!0x0;
try{
_0x2b5026=new Audio(),_0x2b5026['muted']&&(_0x416bda['noAudio']=!0x0);

}catch(_0xe908cb){

}_0x416bda['noAudio']||_0x416bda['_setupCodecs']();
return _0x416bda;

},'_setupCodecs':function(){
var _0x4315d9=this||_0x5f2f15,_0x10d205=null;
try{
_0x10d205='undefined'!==typeof Audio?new Audio():null;

}catch(_0x5b8678){
return _0x4315d9;

}if(!_0x10d205||'function'!==typeof _0x10d205['canPlayType'])return _0x4315d9;
var _0x4470ac=_0x10d205['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x15595d=_0x4315d9['_navigator']&&_0x4315d9['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x15595d=_0x15595d&&0x21>parseInt(_0x15595d[0x0]['split']('/')[0x1],0xa);
_0x4315d9['_codecs']={
'mp3':!(_0x15595d||!_0x4470ac&&!_0x10d205['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x4470ac,'opus':!!_0x10d205['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x10d205['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x10d205['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x10d205['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x10d205['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x10d205['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x10d205['canPlayType']('audio/x-m4a;
')||_0x10d205['canPlayType']('audio/m4a;
')||_0x10d205['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x10d205['canPlayType']('audio/x-m4b;
')||_0x10d205['canPlayType']('audio/m4b;
')||_0x10d205['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x10d205['canPlayType']('audio/x-mp4;
')||_0x10d205['canPlayType']('audio/mp4;
')||_0x10d205['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x10d205['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x10d205['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x10d205['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x10d205['canPlayType']('audio/x-flac;
')||_0x10d205['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x4315d9;

},'_unlockAudio':function(){
var _0x27e3c9=this||_0x5f2f15;
if(!_0x27e3c9['_audioUnlocked']&&_0x27e3c9['ctx']){
_0x27e3c9['_audioUnlocked']=!0x1;
_0x27e3c9['autoUnlock']=!0x1;
!_0x27e3c9['_mobileUnloaded']&&0xac44!==_0x27e3c9['ctx']['sampleRate']&&(_0x27e3c9['_mobileUnloaded']=!0x0,_0x27e3c9['unload']());
_0x27e3c9['_scratchBuffer']=_0x27e3c9['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x425609=function(){
for(;
_0x27e3c9['_html5AudioPool']['length']<_0x27e3c9['html5PoolSize'];
)try{
var _0x56fb44=new Audio();
_0x56fb44['_unlocked']=!0x0;
_0x27e3c9['_releaseHtml5Audio'](_0x56fb44);

}catch(_0x1b7890){
_0x27e3c9['noAudio']=!0x0;
break;

}for(_0x56fb44=0x0;
_0x56fb44<_0x27e3c9['_howls']['length'];
_0x56fb44++)if(!_0x27e3c9['_howls'][_0x56fb44]['_webAudio'])for(var _0x3b1b73=_0x27e3c9['_howls'][_0x56fb44]['_getSoundIds'](),_0x4f8b38=0x0;
_0x4f8b38<_0x3b1b73['length'];
_0x4f8b38++){
var _0x25a9a2=_0x27e3c9['_howls'][_0x56fb44]['_soundById'](_0x3b1b73[_0x4f8b38]);
_0x25a9a2&&_0x25a9a2['_node']&&!_0x25a9a2['_node']['_unlocked']&&(_0x25a9a2['_node']['_unlocked']=!0x0,_0x25a9a2['_node']['load']());

}_0x27e3c9['_autoResume']();
var _0x36f3c7=_0x27e3c9['ctx']['createBufferSource']();
_0x36f3c7['buffer']=_0x27e3c9['_scratchBuffer'];
_0x36f3c7['connect'](_0x27e3c9['ctx']['destination']);
'undefined'===typeof _0x36f3c7['start']?_0x36f3c7['noteOn'](0x0):_0x36f3c7['start'](0x0);
'function'===typeof _0x27e3c9['ctx']['resume']&&_0x27e3c9['ctx']['resume']();
_0x36f3c7['onended']=function(){
_0x36f3c7['disconnect'](0x0);
_0x27e3c9['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x425609,!0x0);
document['removeEventListener']('touchend',_0x425609,!0x0);
document['removeEventListener']('click',_0x425609,!0x0);
for(var _0x617182=0x0;
_0x617182<_0x27e3c9['_howls']['length'];
_0x617182++)_0x27e3c9['_howls'][_0x617182]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x425609,!0x0);
document['addEventListener']('touchend',_0x425609,!0x0);
document['addEventListener']('click',_0x425609,!0x0);
return _0x27e3c9;

}
},'_obtainHtml5Audio':function(){
var _0x1ca908=this||_0x5f2f15;
if(_0x1ca908['_html5AudioPool']['length'])return _0x1ca908['_html5AudioPool']['pop']();
(_0x1ca908=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x1ca908 instanceof Promise||'function'===typeof _0x1ca908['then'])&&_0x1ca908['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x29a9f5){
var _0x1d3274=this||_0x5f2f15;
_0x29a9f5['_unlocked']&&_0x1d3274['_html5AudioPool']['push'](_0x29a9f5);
return _0x1d3274;

},'_autoSuspend':function(){
var _0x51e419=this;
if(_0x51e419['autoSuspend']&&_0x51e419['ctx']&&'undefined'!==typeof _0x51e419['ctx']['suspend']&&_0x5f2f15['usingWebAudio']){
for(var _0x3f965f=0x0;
_0x3f965f<_0x51e419['_howls']['length'];
_0x3f965f++)if(_0x51e419['_howls'][_0x3f965f]['_webAudio'])for(var _0x3f2f7f=0x0;
_0x3f2f7f<_0x51e419['_howls'][_0x3f965f]['_sounds']['length'];
_0x3f2f7f++)if(!_0x51e419['_howls'][_0x3f965f]['_sounds'][_0x3f2f7f]['_paused'])return _0x51e419;
_0x51e419['_suspendTimer']&&clearTimeout(_0x51e419['_suspendTimer']);
_0x51e419['_suspendTimer']=setTimeout(function(){
if(_0x51e419['autoSuspend']){
_0x51e419['_suspendTimer']=null;
_0x51e419['state']='suspending';
var _0x27fae8=function(){
_0x51e419['state']='suspended';
_0x51e419['_resumeAfterSuspend']&&(delete _0x51e419['_resumeAfterSuspend'],_0x51e419['_autoResume']());

};
_0x51e419['ctx']['suspend']()['then'](_0x27fae8,_0x27fae8);

}
},0x7530);
return _0x51e419;

}
},'_autoResume':function(){
var _0x18b3a2=this;
if(_0x18b3a2['ctx']&&'undefined'!==typeof _0x18b3a2['ctx']['resume']&&_0x5f2f15['usingWebAudio'])return'running'===_0x18b3a2['state']&&'interrupted'!==_0x18b3a2['ctx']['state']&&_0x18b3a2['_suspendTimer']?(clearTimeout(_0x18b3a2['_suspendTimer']),_0x18b3a2['_suspendTimer']=null):'suspended'===_0x18b3a2['state']||'running'===_0x18b3a2['state']&&'interrupted'===_0x18b3a2['ctx']['state']?(_0x18b3a2['ctx']['resume']()['then'](function(){
_0x18b3a2['state']='running';
for(var _0x33a81b=0x0;
_0x33a81b<_0x18b3a2['_howls']['length'];
_0x33a81b++)_0x18b3a2['_howls'][_0x33a81b]['_emit']('resume');

}),_0x18b3a2['_suspendTimer']&&(clearTimeout(_0x18b3a2['_suspendTimer']),_0x18b3a2['_suspendTimer']=null)):'suspending'===_0x18b3a2['state']&&(_0x18b3a2['_resumeAfterSuspend']=!0x0),_0x18b3a2;

}
};
var _0x5f2f15=new _0x2ca7fc(),_0x1ab457=function(_0x410a3d){
!_0x410a3d['src']||0x0===_0x410a3d['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x410a3d);

};
_0x1ab457['prototype']={
'init':function(_0x1fc2f8){
var _0x55e9cb=this;
_0x5f2f15['ctx']||_0x1d1071();
_0x55e9cb['_autoplay']=_0x1fc2f8['autoplay']||!0x1;
_0x55e9cb['_format']='string'!==typeof _0x1fc2f8['format']?_0x1fc2f8['format']:[_0x1fc2f8['format']];
_0x55e9cb['_html5']=_0x1fc2f8['html5']||!0x1;
_0x55e9cb['_muted']=_0x1fc2f8['mute']||!0x1;
_0x55e9cb['_loop']=_0x1fc2f8['loop']||!0x1;
_0x55e9cb['_pool']=_0x1fc2f8['pool']||0x5;
_0x55e9cb['_preload']='boolean'===typeof _0x1fc2f8['preload']||'metadata'===_0x1fc2f8['preload']?_0x1fc2f8['preload']:!0x0;
_0x55e9cb['_rate']=_0x1fc2f8['rate']||0x1;
_0x55e9cb['_sprite']=_0x1fc2f8['sprite']||{

};
_0x55e9cb['_src']='string'!==typeof _0x1fc2f8['src']?_0x1fc2f8['src']:[_0x1fc2f8['src']];
_0x55e9cb['_volume']=void 0x0!==_0x1fc2f8['volume']?_0x1fc2f8['volume']:0x1;
_0x55e9cb['_xhr']={
'method':_0x1fc2f8['xhr']&&_0x1fc2f8['xhr']['method']?_0x1fc2f8['xhr']['method']:'GET','headers':_0x1fc2f8['xhr']&&_0x1fc2f8['xhr']['headers']?_0x1fc2f8['xhr']['headers']:null,'withCredentials':_0x1fc2f8['xhr']&&_0x1fc2f8['xhr']['withCredentials']?_0x1fc2f8['xhr']['withCredentials']:!0x1
};
_0x55e9cb['_duration']=0x0;
_0x55e9cb['_state']='unloaded';
_0x55e9cb['_sounds']=[];
_0x55e9cb['_endTimers']={

};
_0x55e9cb['_queue']=[];
_0x55e9cb['_playLock']=!0x1;
_0x55e9cb['_onend']=_0x1fc2f8['onend']?[{
'fn':_0x1fc2f8['onend']
}]:[];
_0x55e9cb['_onfade']=_0x1fc2f8['onfade']?[{
'fn':_0x1fc2f8['onfade']
}]:[];
_0x55e9cb['_onload']=_0x1fc2f8['onload']?[{
'fn':_0x1fc2f8['onload']
}]:[];
_0x55e9cb['_onloaderror']=_0x1fc2f8['onloaderror']?[{
'fn':_0x1fc2f8['onloaderror']
}]:[];
_0x55e9cb['_onplayerror']=_0x1fc2f8['onplayerror']?[{
'fn':_0x1fc2f8['onplayerror']
}]:[];
_0x55e9cb['_onpause']=_0x1fc2f8['onpause']?[{
'fn':_0x1fc2f8['onpause']
}]:[];
_0x55e9cb['_onplay']=_0x1fc2f8['onplay']?[{
'fn':_0x1fc2f8['onplay']
}]:[];
_0x55e9cb['_onstop']=_0x1fc2f8['onstop']?[{
'fn':_0x1fc2f8['onstop']
}]:[];
_0x55e9cb['_onmute']=_0x1fc2f8['onmute']?[{
'fn':_0x1fc2f8['onmute']
}]:[];
_0x55e9cb['_onvolume']=_0x1fc2f8['onvolume']?[{
'fn':_0x1fc2f8['onvolume']
}]:[];
_0x55e9cb['_onrate']=_0x1fc2f8['onrate']?[{
'fn':_0x1fc2f8['onrate']
}]:[];
_0x55e9cb['_onseek']=_0x1fc2f8['onseek']?[{
'fn':_0x1fc2f8['onseek']
}]:[];
_0x55e9cb['_onunlock']=_0x1fc2f8['onunlock']?[{
'fn':_0x1fc2f8['onunlock']
}]:[];
_0x55e9cb['_onresume']=[];
_0x55e9cb['_webAudio']=_0x5f2f15['usingWebAudio']&&!_0x55e9cb['_html5'];
'undefined'!==typeof _0x5f2f15['ctx']&&_0x5f2f15['ctx']&&_0x5f2f15['autoUnlock']&&_0x5f2f15['_unlockAudio']();
_0x5f2f15['_howls']['push'](_0x55e9cb);
_0x55e9cb['_autoplay']&&_0x55e9cb['_queue']['push']({
'event':'play','action':function(){
_0x55e9cb['play']();

}
});
_0x55e9cb['_preload']&&'none'!==_0x55e9cb['_preload']&&_0x55e9cb['load']();
return _0x55e9cb;

},'load':function(){
var _0x2a61d0=null;
if(_0x5f2f15['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x47650=0x0;
_0x47650<this['_src']['length'];
_0x47650++){
var _0x39090e,_0x1e28d9;
if(this['_format']&&this['_format'][_0x47650])_0x39090e=this['_format'][_0x47650];
else{
_0x1e28d9=this['_src'][_0x47650];
if('string'!==typeof _0x1e28d9){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x39090e=/^data:audio\/([^;
,]+);
/i['exec'](_0x1e28d9))||(_0x39090e=/\.([^.]+)$/['exec'](_0x1e28d9['split']('?',0x1)[0x0]));
_0x39090e&&(_0x39090e=_0x39090e[0x1]['toLowerCase']());

}_0x39090e||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x39090e&&_0x5f2f15['codecs'](_0x39090e)){
_0x2a61d0=this['_src'][_0x47650];
break;

}
}if(_0x2a61d0){
this['_src']=_0x2a61d0;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x2a61d0['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x5c1b14(this);
if(this['_webAudio']){
var _0x5943eb=this,_0x3e3248=_0x5943eb['_src'];
if(_0x15234c[_0x3e3248])_0x5943eb['_duration']=_0x15234c[_0x3e3248]['duration'],_0x3c6809(_0x5943eb);
else if(/^data:[^;
]+;
base64,/['test'](_0x3e3248)){
_0x2a61d0=atob(_0x3e3248['split'](',')[0x1]);
_0x47650=new Uint8Array(_0x2a61d0['length']);
for(_0x39090e=0x0;
_0x39090e<_0x2a61d0['length'];
++_0x39090e)_0x47650[_0x39090e]=_0x2a61d0['charCodeAt'](_0x39090e);
_0x3e4ca5(_0x47650['buffer'],_0x5943eb);

}else{
var _0x1d7581=new XMLHttpRequest();
_0x1d7581['open'](_0x5943eb['_xhr']['method'],_0x3e3248,!0x0);
_0x1d7581['withCredentials']=_0x5943eb['_xhr']['withCredentials'];
_0x1d7581['responseType']='arraybuffer';
_0x5943eb['_xhr']['headers']&&Object['keys'](_0x5943eb['_xhr']['headers'])['forEach'](function(_0x5a9630){
_0x1d7581['setRequestHeader'](_0x5a9630,_0x5943eb['_xhr']['headers'][_0x5a9630]);

});
_0x1d7581['onload']=function(){
var _0x63f643=(_0x1d7581['status']+'')[0x0];
'0'!==_0x63f643&&'2'!==_0x63f643&&'3'!==_0x63f643?_0x5943eb['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x1d7581['status']+'.'):_0x3e4ca5(_0x1d7581['response'],_0x5943eb);

};
_0x1d7581['onerror']=function(){
_0x5943eb['_webAudio']&&(_0x5943eb['_html5']=!0x0,_0x5943eb['_webAudio']=!0x1,_0x5943eb['_sounds']=[],delete _0x15234c[_0x3e3248],_0x5943eb['load']());

};
try{
_0x1d7581['send']();

}catch(_0x303587){
_0x1d7581['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x24d065,_0x2e8c40){
var _0x30572f=this,_0x6a6764=null;
if('number'===typeof _0x24d065)_0x6a6764=_0x24d065,_0x24d065=null;
else{
if('string'===typeof _0x24d065&&'loaded'===_0x30572f['_state']&&!_0x30572f['_sprite'][_0x24d065])return null;
if('undefined'===typeof _0x24d065&&(_0x24d065='__default',!_0x30572f['_playLock'])){
for(var _0x3a62be=0x0,_0x52aee3=0x0;
_0x52aee3<_0x30572f['_sounds']['length'];
_0x52aee3++)_0x30572f['_sounds'][_0x52aee3]['_paused']&&!_0x30572f['_sounds'][_0x52aee3]['_ended']&&(_0x3a62be++,_0x6a6764=_0x30572f['_sounds'][_0x52aee3]['_id']);
0x1===_0x3a62be?_0x24d065=null:_0x6a6764=null;

}
}var _0xe72b68=_0x6a6764?_0x30572f['_soundById'](_0x6a6764):_0x30572f['_inactiveSound']();
if(!_0xe72b68)return null;
_0x6a6764&&!_0x24d065&&(_0x24d065=_0xe72b68['_sprite']||'__default');
if('loaded'!==_0x30572f['_state']){
_0xe72b68['_sprite']=_0x24d065;
_0xe72b68['_ended']=!0x1;
var _0x9c0375=_0xe72b68['_id'];
_0x30572f['_queue']['push']({
'event':'play','action':function(){
_0x30572f['play'](_0x9c0375);

}
});
return _0x9c0375;

}if(_0x6a6764&&!_0xe72b68['_paused'])return _0x2e8c40||_0x30572f['_loadQueue']('play'),_0xe72b68['_id'];
_0x30572f['_webAudio']&&_0x5f2f15['_autoResume']();
var _0x17dec4=Math['max'](0x0,0x0<_0xe72b68['_seek']?_0xe72b68['_seek']:_0x30572f['_sprite'][_0x24d065][0x0]/0x3e8),_0x30c1a2=Math['max'](0x0,(_0x30572f['_sprite'][_0x24d065][0x0]+_0x30572f['_sprite'][_0x24d065][0x1])/0x3e8-_0x17dec4),_0x59fab6=0x3e8*_0x30c1a2/Math['abs'](_0xe72b68['_rate']),_0xeb7f5e=_0x30572f['_sprite'][_0x24d065][0x0]/0x3e8,_0x3d61fe=(_0x30572f['_sprite'][_0x24d065][0x0]+_0x30572f['_sprite'][_0x24d065][0x1])/0x3e8;
_0xe72b68['_sprite']=_0x24d065;
_0xe72b68['_ended']=!0x1;
var _0x22b69a=function(){
_0xe72b68['_paused']=!0x1;
_0xe72b68['_seek']=_0x17dec4;
_0xe72b68['_start']=_0xeb7f5e;
_0xe72b68['_stop']=_0x3d61fe;
_0xe72b68['_loop']=!(!_0xe72b68['_loop']&&!_0x30572f['_sprite'][_0x24d065][0x2]);

};
if(_0x17dec4>=_0x3d61fe)_0x30572f['_ended'](_0xe72b68);
else{
var _0x286182=_0xe72b68['_node'];
if(_0x30572f['_webAudio'])_0x6a6764=function(){
_0x30572f['_playLock']=!0x1;
_0x22b69a();
_0x30572f['_refreshBuffer'](_0xe72b68);
_0x286182['gain']['setValueAtTime'](_0xe72b68['_muted']||_0x30572f['_muted']?0x0:_0xe72b68['_volume'],_0x5f2f15['ctx']['currentTime']);
_0xe72b68['_playStart']=_0x5f2f15['ctx']['currentTime'];
'undefined'===typeof _0x286182['bufferSource']['start']?_0xe72b68['_loop']?_0x286182['bufferSource']['noteGrainOn'](0x0,_0x17dec4,0x15180):_0x286182['bufferSource']['noteGrainOn'](0x0,_0x17dec4,_0x30c1a2):_0xe72b68['_loop']?_0x286182['bufferSource']['start'](0x0,_0x17dec4,0x15180):_0x286182['bufferSource']['start'](0x0,_0x17dec4,_0x30c1a2);
Infinity!==_0x59fab6&&(_0x30572f['_endTimers'][_0xe72b68['_id']]=setTimeout(_0x30572f['_ended']['bind'](_0x30572f,_0xe72b68),_0x59fab6));
_0x2e8c40||setTimeout(function(){
_0x30572f['_emit']('play',_0xe72b68['_id']);
_0x30572f['_loadQueue']();

},0x0);

},'running'===_0x5f2f15['state']&&'interrupted'!==_0x5f2f15['ctx']['state']?_0x6a6764():(_0x30572f['_playLock']=!0x0,_0x30572f['once']('resume',_0x6a6764),_0x30572f['_clearTimer'](_0xe72b68['_id']));
else{
var _0x4e5a70=function(){
_0x286182['currentTime']=_0x17dec4;
_0x286182['muted']=_0xe72b68['_muted']||_0x30572f['_muted']||_0x5f2f15['_muted']||_0x286182['muted'];
_0x286182['volume']=_0xe72b68['_volume']*_0x5f2f15['volume']();
_0x286182['playbackRate']=_0xe72b68['_rate'];
try{
var _0x9b535b=_0x286182['play']();
_0x9b535b&&'undefined'!==typeof Promise&&(_0x9b535b instanceof Promise||'function'===typeof _0x9b535b['then'])?(_0x30572f['_playLock']=!0x0,_0x22b69a(),_0x9b535b['then'](function(){
_0x30572f['_playLock']=!0x1;
_0x286182['_unlocked']=!0x0;
_0x2e8c40||(_0x30572f['_emit']('play',_0xe72b68['_id']),_0x30572f['_loadQueue']());

})['catch'](function(){
_0x30572f['_playLock']=!0x1;
_0x30572f['_emit']('playerror',_0xe72b68['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0xe72b68['_ended']=!0x0;
_0xe72b68['_paused']=!0x0;

})):_0x2e8c40||(_0x30572f['_playLock']=!0x1,_0x22b69a(),_0x30572f['_emit']('play',_0xe72b68['_id']),_0x30572f['_loadQueue']());
_0x286182['playbackRate']=_0xe72b68['_rate'];
_0x286182['paused']?_0x30572f['_emit']('playerror',_0xe72b68['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x24d065||_0xe72b68['_loop']?_0x30572f['_endTimers'][_0xe72b68['_id']]=setTimeout(_0x30572f['_ended']['bind'](_0x30572f,_0xe72b68),_0x59fab6):(_0x30572f['_endTimers'][_0xe72b68['_id']]=function(){
_0x30572f['_ended'](_0xe72b68);
_0x286182['removeEventListener']('ended',_0x30572f['_endTimers'][_0xe72b68['_id']],!0x1);

},_0x286182['addEventListener']('ended',_0x30572f['_endTimers'][_0xe72b68['_id']],!0x1));

}catch(_0xd5c2d5){
_0x30572f['_emit']('playerror',_0xe72b68['_id'],_0xd5c2d5);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x286182['src']&&(_0x286182['src']=_0x30572f['_src'],_0x286182['load']());
_0x6a6764=window&&window['ejecta']||!_0x286182['readyState']&&_0x5f2f15['_navigator']['isCocoonJS'];
if(0x3<=_0x286182['readyState']||_0x6a6764)_0x4e5a70();
else{
_0x30572f['_playLock']=!0x0;
var _0x433706=function(){
_0x4e5a70();
_0x286182['removeEventListener'](_0x5f2f15['_canPlayEvent'],_0x433706,!0x1);

};
_0x286182['addEventListener'](_0x5f2f15['_canPlayEvent'],_0x433706,!0x1);
_0x30572f['_clearTimer'](_0xe72b68['_id']);

}
}return _0xe72b68['_id'];

}
},'pause':function(_0x53a690,_0x2d5f7b){
var _0x2370f8=this;
if('loaded'!==_0x2370f8['_state']||_0x2370f8['_playLock'])return _0x2370f8['_queue']['push']({
'event':'pause','action':function(){
_0x2370f8['pause'](_0x53a690);

}
}),_0x2370f8;
for(var _0x5b291f=_0x2370f8['_getSoundIds'](_0x53a690),_0x3fe39b=0x0;
_0x3fe39b<_0x5b291f['length'];
_0x3fe39b++){
_0x2370f8['_clearTimer'](_0x5b291f[_0x3fe39b]);
var _0x55b741=_0x2370f8['_soundById'](_0x5b291f[_0x3fe39b]);
if(_0x55b741&&!_0x55b741['_paused']&&(_0x55b741['_seek']=_0x2370f8['seek'](_0x5b291f[_0x3fe39b]),_0x55b741['_rateSeek']=0x0,_0x55b741['_paused']=!0x0,_0x2370f8['_stopFade'](_0x5b291f[_0x3fe39b]),_0x55b741['_node']))if(_0x2370f8['_webAudio']){
if(!_0x55b741['_node']['bufferSource'])continue;
'undefined'===typeof _0x55b741['_node']['bufferSource']['stop']?_0x55b741['_node']['bufferSource']['noteOff'](0x0):_0x55b741['_node']['bufferSource']['stop'](0x0);
_0x2370f8['_cleanBuffer'](_0x55b741['_node']);

}else(!isNaN(_0x55b741['_node']['duration'])||Infinity===_0x55b741['_node']['duration'])&&_0x55b741['_node']['pause']();
_0x2d5f7b||_0x2370f8['_emit']('pause',_0x55b741?_0x55b741['_id']:null);

}return _0x2370f8;

},'stop':function(_0x1c3a38,_0x291a50){
var _0x37fea0=this;
if('loaded'!==_0x37fea0['_state']||_0x37fea0['_playLock'])return _0x37fea0['_queue']['push']({
'event':'stop','action':function(){
_0x37fea0['stop'](_0x1c3a38);

}
}),_0x37fea0;
for(var _0x11745b=_0x37fea0['_getSoundIds'](_0x1c3a38),_0x33ffe2=0x0;
_0x33ffe2<_0x11745b['length'];
_0x33ffe2++){
_0x37fea0['_clearTimer'](_0x11745b[_0x33ffe2]);
var _0x4db5b5=_0x37fea0['_soundById'](_0x11745b[_0x33ffe2]);
if(_0x4db5b5){
_0x4db5b5['_seek']=_0x4db5b5['_start']||0x0;
_0x4db5b5['_rateSeek']=0x0;
_0x4db5b5['_paused']=!0x0;
_0x4db5b5['_ended']=!0x0;
_0x37fea0['_stopFade'](_0x11745b[_0x33ffe2]);
if(_0x4db5b5['_node'])if(_0x37fea0['_webAudio'])_0x4db5b5['_node']['bufferSource']&&('undefined'===typeof _0x4db5b5['_node']['bufferSource']['stop']?_0x4db5b5['_node']['bufferSource']['noteOff'](0x0):_0x4db5b5['_node']['bufferSource']['stop'](0x0),_0x37fea0['_cleanBuffer'](_0x4db5b5['_node']));
else if(!isNaN(_0x4db5b5['_node']['duration'])||Infinity===_0x4db5b5['_node']['duration'])_0x4db5b5['_node']['currentTime']=_0x4db5b5['_start']||0x0,_0x4db5b5['_node']['pause'](),Infinity===_0x4db5b5['_node']['duration']&&_0x37fea0['_clearSound'](_0x4db5b5['_node']);
_0x291a50||_0x37fea0['_emit']('stop',_0x4db5b5['_id']);

}
}return _0x37fea0;

},'mute':function(_0x4fa415,_0x30fa53){
var _0x5368cf=this;
if('loaded'!==_0x5368cf['_state']||_0x5368cf['_playLock'])return _0x5368cf['_queue']['push']({
'event':'mute','action':function(){
_0x5368cf['mute'](_0x4fa415,_0x30fa53);

}
}),_0x5368cf;
if('undefined'===typeof _0x30fa53)if('boolean'===typeof _0x4fa415)_0x5368cf['_muted']=_0x4fa415;
else return _0x5368cf['_muted'];
for(var _0x1825c8=_0x5368cf['_getSoundIds'](_0x30fa53),_0x50c981=0x0;
_0x50c981<_0x1825c8['length'];
_0x50c981++){
var _0x2db94f=_0x5368cf['_soundById'](_0x1825c8[_0x50c981]);
_0x2db94f&&(_0x2db94f['_muted']=_0x4fa415,_0x2db94f['_interval']&&_0x5368cf['_stopFade'](_0x2db94f['_id']),_0x5368cf['_webAudio']&&_0x2db94f['_node']?_0x2db94f['_node']['gain']['setValueAtTime'](_0x4fa415?0x0:_0x2db94f['_volume'],_0x5f2f15['ctx']['currentTime']):_0x2db94f['_node']&&(_0x2db94f['_node']['muted']=_0x5f2f15['_muted']?!0x0:_0x4fa415),_0x5368cf['_emit']('mute',_0x2db94f['_id']));

}return _0x5368cf;

},'volume':function(){
var _0x250026=this,_0x262954=arguments,_0x291f1c,_0x3f1988;
if(0x0===_0x262954['length'])return _0x250026['_volume'];
0x1===_0x262954['length']||0x2===_0x262954['length']&&'undefined'===typeof _0x262954[0x1]?0x0<=_0x250026['_getSoundIds']()['indexOf'](_0x262954[0x0])?_0x3f1988=parseInt(_0x262954[0x0],0xa):_0x291f1c=parseFloat(_0x262954[0x0]):0x2<=_0x262954['length']&&(_0x291f1c=parseFloat(_0x262954[0x0]),_0x3f1988=parseInt(_0x262954[0x1],0xa));
var _0x5f593d;
if('undefined'!==typeof _0x291f1c&&0x0<=_0x291f1c&&0x1>=_0x291f1c){
if('loaded'!==_0x250026['_state']||_0x250026['_playLock'])return _0x250026['_queue']['push']({
'event':'volume','action':function(){
_0x250026['volume']['apply'](_0x250026,_0x262954);

}
}),_0x250026;
'undefined'===typeof _0x3f1988&&(_0x250026['_volume']=_0x291f1c);
_0x3f1988=_0x250026['_getSoundIds'](_0x3f1988);
for(var _0x1f06e4=0x0;
_0x1f06e4<_0x3f1988['length'];
_0x1f06e4++)if(_0x5f593d=_0x250026['_soundById'](_0x3f1988[_0x1f06e4]))_0x5f593d['_volume']=_0x291f1c,_0x262954[0x2]||_0x250026['_stopFade'](_0x3f1988[_0x1f06e4]),_0x250026['_webAudio']&&_0x5f593d['_node']&&!_0x5f593d['_muted']?_0x5f593d['_node']['gain']['setValueAtTime'](_0x291f1c,_0x5f2f15['ctx']['currentTime']):_0x5f593d['_node']&&!_0x5f593d['_muted']&&(_0x5f593d['_node']['volume']=_0x291f1c*_0x5f2f15['volume']()),_0x250026['_emit']('volume',_0x5f593d['_id']);

}else return(_0x5f593d=_0x3f1988?_0x250026['_soundById'](_0x3f1988):_0x250026['_sounds'][0x0])?_0x5f593d['_volume']:0x0;
return _0x250026;

},'fade':function(_0x1254e5,_0x1e77e0,_0x133b92,_0x3fbb46){
var _0x420f8=this;
if('loaded'!==_0x420f8['_state']||_0x420f8['_playLock'])return _0x420f8['_queue']['push']({
'event':'fade','action':function(){
_0x420f8['fade'](_0x1254e5,_0x1e77e0,_0x133b92,_0x3fbb46);

}
}),_0x420f8;
_0x1254e5=Math['min'](Math['max'](0x0,parseFloat(_0x1254e5)),0x1);
_0x1e77e0=Math['min'](Math['max'](0x0,parseFloat(_0x1e77e0)),0x1);
_0x133b92=parseFloat(_0x133b92);
_0x420f8['volume'](_0x1254e5,_0x3fbb46);
for(var _0x52e508=_0x420f8['_getSoundIds'](_0x3fbb46),_0x47fd9e=0x0;
_0x47fd9e<_0x52e508['length'];
_0x47fd9e++){
var _0x53d93f=_0x420f8['_soundById'](_0x52e508[_0x47fd9e]);
if(_0x53d93f){
_0x3fbb46||_0x420f8['_stopFade'](_0x52e508[_0x47fd9e]);
if(_0x420f8['_webAudio']&&!_0x53d93f['_muted']){
var _0x34fc1a=_0x5f2f15['ctx']['currentTime'],_0x54b6cc=_0x34fc1a+_0x133b92/0x3e8;
_0x53d93f['_volume']=_0x1254e5;
_0x53d93f['_node']['gain']['setValueAtTime'](_0x1254e5,_0x34fc1a);
_0x53d93f['_node']['gain']['linearRampToValueAtTime'](_0x1e77e0,_0x54b6cc);

}_0x420f8['_startFadeInterval'](_0x53d93f,_0x1254e5,_0x1e77e0,_0x133b92,_0x52e508[_0x47fd9e],'undefined'===typeof _0x3fbb46);

}
}return _0x420f8;

},'_startFadeInterval':function(_0x59bf6f,_0x5e2e21,_0x46dacb,_0x3753de,_0x2c8502,_0x19c675){
var _0x2e91c4=this,_0x2b7574=_0x5e2e21,_0x58e8a0=_0x46dacb-_0x5e2e21;
_0x2c8502=Math['abs'](_0x58e8a0/0.01);
_0x2c8502=Math['max'](0x4,0x0<_0x2c8502?_0x3753de/_0x2c8502:_0x3753de);
var _0x41c465=Date['now']();
_0x59bf6f['_fadeTo']=_0x46dacb;
_0x59bf6f['_interval']=setInterval(function(){
var _0x427664=(Date['now']()-_0x41c465)/_0x3753de;
_0x41c465=Date['now']();
_0x2b7574+=_0x58e8a0*_0x427664;
_0x2b7574=0x0>_0x58e8a0?Math['max'](_0x46dacb,_0x2b7574):Math['min'](_0x46dacb,_0x2b7574);
_0x2b7574=Math['round'](0x64*_0x2b7574)/0x64;
_0x2e91c4['_webAudio']?_0x59bf6f['_volume']=_0x2b7574:_0x2e91c4['volume'](_0x2b7574,_0x59bf6f['_id'],!0x0);
_0x19c675&&(_0x2e91c4['_volume']=_0x2b7574);
if(_0x46dacb<_0x5e2e21&&_0x2b7574<=_0x46dacb||_0x46dacb>_0x5e2e21&&_0x2b7574>=_0x46dacb)clearInterval(_0x59bf6f['_interval']),_0x59bf6f['_interval']=null,_0x59bf6f['_fadeTo']=null,_0x2e91c4['volume'](_0x46dacb,_0x59bf6f['_id']),_0x2e91c4['_emit']('fade',_0x59bf6f['_id']);

},_0x2c8502);

},'_stopFade':function(_0x391d58){
var _0x352338=this['_soundById'](_0x391d58);
_0x352338&&_0x352338['_interval']&&(this['_webAudio']&&_0x352338['_node']['gain']['cancelScheduledValues'](_0x5f2f15['ctx']['currentTime']),clearInterval(_0x352338['_interval']),_0x352338['_interval']=null,this['volume'](_0x352338['_fadeTo'],_0x391d58),_0x352338['_fadeTo']=null,this['_emit']('fade',_0x391d58));
return this;

},'loop':function(){
var _0x55eb4c=arguments,_0x46909a,_0xe43926;
if(0x0===_0x55eb4c['length'])return this['_loop'];
if(0x1===_0x55eb4c['length'])if('boolean'===typeof _0x55eb4c[0x0])this['_loop']=_0x46909a=_0x55eb4c[0x0];
else return(_0x55eb4c=this['_soundById'](parseInt(_0x55eb4c[0x0],0xa)))?_0x55eb4c['_loop']:!0x1;
else 0x2===_0x55eb4c['length']&&(_0x46909a=_0x55eb4c[0x0],_0xe43926=parseInt(_0x55eb4c[0x1],0xa));
_0xe43926=this['_getSoundIds'](_0xe43926);
for(var _0x5d5fb7=0x0;
_0x5d5fb7<_0xe43926['length'];
_0x5d5fb7++)if(_0x55eb4c=this['_soundById'](_0xe43926[_0x5d5fb7]))if(_0x55eb4c['_loop']=_0x46909a,this['_webAudio']&&_0x55eb4c['_node']&&_0x55eb4c['_node']['bufferSource']&&(_0x55eb4c['_node']['bufferSource']['loop']=_0x46909a))_0x55eb4c['_node']['bufferSource']['loopStart']=_0x55eb4c['_start']||0x0,_0x55eb4c['_node']['bufferSource']['loopEnd']=_0x55eb4c['_stop'];
return this;

},'rate':function(){
var _0x4a5f7f=this,_0xf1fdb8=arguments,_0x1345ec,_0x15fa43;
0x0===_0xf1fdb8['length']?_0x15fa43=_0x4a5f7f['_sounds'][0x0]['_id']:0x1===_0xf1fdb8['length']?0x0<=_0x4a5f7f['_getSoundIds']()['indexOf'](_0xf1fdb8[0x0])?_0x15fa43=parseInt(_0xf1fdb8[0x0],0xa):_0x1345ec=parseFloat(_0xf1fdb8[0x0]):0x2===_0xf1fdb8['length']&&(_0x1345ec=parseFloat(_0xf1fdb8[0x0]),_0x15fa43=parseInt(_0xf1fdb8[0x1],0xa));
var _0xf1242b;
if('number'===typeof _0x1345ec){
if('loaded'!==_0x4a5f7f['_state']||_0x4a5f7f['_playLock'])return _0x4a5f7f['_queue']['push']({
'event':'rate','action':function(){
_0x4a5f7f['rate']['apply'](_0x4a5f7f,_0xf1fdb8);

}
}),_0x4a5f7f;
'undefined'===typeof _0x15fa43&&(_0x4a5f7f['_rate']=_0x1345ec);
_0x15fa43=_0x4a5f7f['_getSoundIds'](_0x15fa43);
for(var _0x3d8c89=0x0;
_0x3d8c89<_0x15fa43['length'];
_0x3d8c89++)if(_0xf1242b=_0x4a5f7f['_soundById'](_0x15fa43[_0x3d8c89])){
_0x4a5f7f['playing'](_0x15fa43[_0x3d8c89])&&(_0xf1242b['_rateSeek']=_0x4a5f7f['seek'](_0x15fa43[_0x3d8c89]),_0xf1242b['_playStart']=_0x4a5f7f['_webAudio']?_0x5f2f15['ctx']['currentTime']:_0xf1242b['_playStart']);
_0xf1242b['_rate']=_0x1345ec;
_0x4a5f7f['_webAudio']&&_0xf1242b['_node']&&_0xf1242b['_node']['bufferSource']?_0xf1242b['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x1345ec,_0x5f2f15['ctx']['currentTime']):_0xf1242b['_node']&&(_0xf1242b['_node']['playbackRate']=_0x1345ec);
var _0x43645c=_0x4a5f7f['seek'](_0x15fa43[_0x3d8c89]),_0x43645c=0x3e8*((_0x4a5f7f['_sprite'][_0xf1242b['_sprite']][0x0]+_0x4a5f7f['_sprite'][_0xf1242b['_sprite']][0x1])/0x3e8-_0x43645c)/Math['abs'](_0xf1242b['_rate']);
if(_0x4a5f7f['_endTimers'][_0x15fa43[_0x3d8c89]]||!_0xf1242b['_paused'])_0x4a5f7f['_clearTimer'](_0x15fa43[_0x3d8c89]),_0x4a5f7f['_endTimers'][_0x15fa43[_0x3d8c89]]=setTimeout(_0x4a5f7f['_ended']['bind'](_0x4a5f7f,_0xf1242b),_0x43645c);
_0x4a5f7f['_emit']('rate',_0xf1242b['_id']);

}
}else return(_0xf1242b=_0x4a5f7f['_soundById'](_0x15fa43))?_0xf1242b['_rate']:_0x4a5f7f['_rate'];
return _0x4a5f7f;

},'seek':function(){
var _0x5405a3=this,_0x483e88=arguments,_0x3b9d62,_0x9eb8e9;
0x0===_0x483e88['length']?_0x9eb8e9=_0x5405a3['_sounds'][0x0]['_id']:0x1===_0x483e88['length']?0x0<=_0x5405a3['_getSoundIds']()['indexOf'](_0x483e88[0x0])?_0x9eb8e9=parseInt(_0x483e88[0x0],0xa):_0x5405a3['_sounds']['length']&&(_0x9eb8e9=_0x5405a3['_sounds'][0x0]['_id'],_0x3b9d62=parseFloat(_0x483e88[0x0])):0x2===_0x483e88['length']&&(_0x3b9d62=parseFloat(_0x483e88[0x0]),_0x9eb8e9=parseInt(_0x483e88[0x1],0xa));
if('undefined'===typeof _0x9eb8e9)return _0x5405a3;
if('loaded'!==_0x5405a3['_state']||_0x5405a3['_playLock'])return _0x5405a3['_queue']['push']({
'event':'seek','action':function(){
_0x5405a3['seek']['apply'](_0x5405a3,_0x483e88);

}
}),_0x5405a3;
var _0x4899dc=_0x5405a3['_soundById'](_0x9eb8e9);
if(_0x4899dc)if('number'===typeof _0x3b9d62&&0x0<=_0x3b9d62){
var _0x486daa=_0x5405a3['playing'](_0x9eb8e9);
_0x486daa&&_0x5405a3['pause'](_0x9eb8e9,!0x0);
_0x4899dc['_seek']=_0x3b9d62;
_0x4899dc['_ended']=!0x1;
_0x5405a3['_clearTimer'](_0x9eb8e9);
!_0x5405a3['_webAudio']&&_0x4899dc['_node']&&!isNaN(_0x4899dc['_node']['duration'])&&(_0x4899dc['_node']['currentTime']=_0x3b9d62);
var _0x206ef8=function(){
_0x5405a3['_emit']('seek',_0x9eb8e9);
_0x486daa&&_0x5405a3['play'](_0x9eb8e9,!0x0);

};
if(_0x486daa&&!_0x5405a3['_webAudio']){
var _0x2846eb=function(){
_0x5405a3['_playLock']?setTimeout(_0x2846eb,0x0):_0x206ef8();

};
setTimeout(_0x2846eb,0x0);

}else _0x206ef8();

}else return _0x5405a3['_webAudio']?(_0x3b9d62=_0x5405a3['playing'](_0x9eb8e9)?_0x5f2f15['ctx']['currentTime']-_0x4899dc['_playStart']:0x0,_0x4899dc['_seek']+((_0x4899dc['_rateSeek']?_0x4899dc['_rateSeek']-_0x4899dc['_seek']:0x0)+_0x3b9d62*Math['abs'](_0x4899dc['_rate']))):_0x4899dc['_node']['currentTime'];
return _0x5405a3;

},'playing':function(_0xe8f914){
if('number'===typeof _0xe8f914)return(_0xe8f914=this['_soundById'](_0xe8f914))?!_0xe8f914['_paused']:!0x1;
for(_0xe8f914=0x0;
_0xe8f914<this['_sounds']['length'];
_0xe8f914++)if(!this['_sounds'][_0xe8f914]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x258c39){
var _0x5a5674=this['_duration'];
(_0x258c39=this['_soundById'](_0x258c39))&&(_0x5a5674=this['_sprite'][_0x258c39['_sprite']][0x1]/0x3e8);
return _0x5a5674;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x2595b4=this['_sounds'],_0x1324e0=0x0;
_0x1324e0<_0x2595b4['length'];
_0x1324e0++)_0x2595b4[_0x1324e0]['_paused']||this['stop'](_0x2595b4[_0x1324e0]['_id']),this['_webAudio']||(this['_clearSound'](_0x2595b4[_0x1324e0]['_node']),_0x2595b4[_0x1324e0]['_node']['removeEventListener']('error',_0x2595b4[_0x1324e0]['_errorFn'],!0x1),_0x2595b4[_0x1324e0]['_node']['removeEventListener'](_0x5f2f15['_canPlayEvent'],_0x2595b4[_0x1324e0]['_loadFn'],!0x1),_0x5f2f15['_releaseHtml5Audio'](_0x2595b4[_0x1324e0]['_node'])),delete _0x2595b4[_0x1324e0]['_node'],this['_clearTimer'](_0x2595b4[_0x1324e0]['_id']);
_0x1324e0=_0x5f2f15['_howls']['indexOf'](this);
0x0<=_0x1324e0&&_0x5f2f15['_howls']['splice'](_0x1324e0,0x1);
_0x2595b4=!0x0;
for(_0x1324e0=0x0;
_0x1324e0<_0x5f2f15['_howls']['length'];
_0x1324e0++)if(_0x5f2f15['_howls'][_0x1324e0]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x5f2f15['_howls'][_0x1324e0]['_src'])){
_0x2595b4=!0x1;
break;

}_0x15234c&&_0x2595b4&&delete _0x15234c[this['_src']];
_0x5f2f15['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x1b270b,_0x5aa332,_0x5d1ae5,_0x102472){
_0x1b270b=this['_on'+_0x1b270b];
'function'===typeof _0x5aa332&&_0x1b270b['push'](_0x102472?{
'id':_0x5d1ae5,'fn':_0x5aa332,'once':_0x102472
}:{
'id':_0x5d1ae5,'fn':_0x5aa332
});
return this;

},'off':function(_0x286924,_0x155b18,_0x12bcca){
var _0x3d2492=this['_on'+_0x286924],_0x212ab1=0x0;
'number'===typeof _0x155b18&&(_0x12bcca=_0x155b18,_0x155b18=null);
if(_0x155b18||_0x12bcca)for(_0x212ab1=0x0;
_0x212ab1<_0x3d2492['length'];
_0x212ab1++){
if(_0x286924=_0x12bcca===_0x3d2492[_0x212ab1]['id'],_0x155b18===_0x3d2492[_0x212ab1]['fn']&&_0x286924||!_0x155b18&&_0x286924){
_0x3d2492['splice'](_0x212ab1,0x1);
break;

}
}else if(_0x286924)this['_on'+_0x286924]=[];
else{
_0x155b18=Object['keys'](this);
for(_0x212ab1=0x0;
_0x212ab1<_0x155b18['length'];
_0x212ab1++)0x0===_0x155b18[_0x212ab1]['indexOf']('_on')&&Array['isArray'](this[_0x155b18[_0x212ab1]])&&(this[_0x155b18[_0x212ab1]]=[]);

}return this;

},'once':function(_0x31be8f,_0x2b4e39,_0x3ffffa){
this['on'](_0x31be8f,_0x2b4e39,_0x3ffffa,0x1);
return this;

},'_emit':function(_0x252294,_0x39475f,_0x3274fa){
for(var _0x5cf295=this['_on'+_0x252294],_0x2dbbb8=_0x5cf295['length']-0x1;
0x0<=_0x2dbbb8;
_0x2dbbb8--)if(!_0x5cf295[_0x2dbbb8]['id']||_0x5cf295[_0x2dbbb8]['id']===_0x39475f||'load'===_0x252294)setTimeout(function(_0x4c084a){
_0x4c084a['call'](this,_0x39475f,_0x3274fa);

}['bind'](this,_0x5cf295[_0x2dbbb8]['fn']),0x0),_0x5cf295[_0x2dbbb8]['once']&&this['off'](_0x252294,_0x5cf295[_0x2dbbb8]['fn'],_0x5cf295[_0x2dbbb8]['id']);
this['_loadQueue'](_0x252294);
return this;

},'_loadQueue':function(_0x3593b0){
if(0x0<this['_queue']['length']){
var _0x108cdb=this['_queue'][0x0];
_0x108cdb['event']===_0x3593b0&&(this['_queue']['shift'](),this['_loadQueue']());
_0x3593b0||_0x108cdb['action']();

}return this;

},'_ended':function(_0x9aec1f){
var _0x460af9=_0x9aec1f['_sprite'];
if(!this['_webAudio']&&_0x9aec1f['_node']&&!_0x9aec1f['_node']['paused']&&!_0x9aec1f['_node']['ended']&&_0x9aec1f['_node']['currentTime']<_0x9aec1f['_stop'])return setTimeout(this['_ended']['bind'](this,_0x9aec1f),0x64),this;
_0x460af9=!(!_0x9aec1f['_loop']&&!this['_sprite'][_0x460af9][0x2]);
this['_emit']('end',_0x9aec1f['_id']);
!this['_webAudio']&&_0x460af9&&this['stop'](_0x9aec1f['_id'],!0x0)['play'](_0x9aec1f['_id']);
if(this['_webAudio']&&_0x460af9){
this['_emit']('play',_0x9aec1f['_id']);
_0x9aec1f['_seek']=_0x9aec1f['_start']||0x0;
_0x9aec1f['_rateSeek']=0x0;
_0x9aec1f['_playStart']=_0x5f2f15['ctx']['currentTime'];
var _0x197232=0x3e8*(_0x9aec1f['_stop']-_0x9aec1f['_start'])/Math['abs'](_0x9aec1f['_rate']);
this['_endTimers'][_0x9aec1f['_id']]=setTimeout(this['_ended']['bind'](this,_0x9aec1f),_0x197232);

}this['_webAudio']&&!_0x460af9&&(_0x9aec1f['_paused']=!0x0,_0x9aec1f['_ended']=!0x0,_0x9aec1f['_seek']=_0x9aec1f['_start']||0x0,_0x9aec1f['_rateSeek']=0x0,this['_clearTimer'](_0x9aec1f['_id']),this['_cleanBuffer'](_0x9aec1f['_node']),_0x5f2f15['_autoSuspend']());
!this['_webAudio']&&!_0x460af9&&this['stop'](_0x9aec1f['_id'],!0x0);
return this;

},'_clearTimer':function(_0x525f61){
if(this['_endTimers'][_0x525f61]){
if('function'!==typeof this['_endTimers'][_0x525f61])clearTimeout(this['_endTimers'][_0x525f61]);
else{
var _0x6cb3af=this['_soundById'](_0x525f61);
_0x6cb3af&&_0x6cb3af['_node']&&_0x6cb3af['_node']['removeEventListener']('ended',this['_endTimers'][_0x525f61],!0x1);

}delete this['_endTimers'][_0x525f61];

}return this;

},'_soundById':function(_0x1da42e){
for(var _0x5e8742=0x0;
_0x5e8742<this['_sounds']['length'];
_0x5e8742++)if(_0x1da42e===this['_sounds'][_0x5e8742]['_id'])return this['_sounds'][_0x5e8742];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x2c09c8=0x0;
_0x2c09c8<this['_sounds']['length'];
_0x2c09c8++)if(this['_sounds'][_0x2c09c8]['_ended'])return this['_sounds'][_0x2c09c8]['reset']();
return new _0x5c1b14(this);

},'_drain':function(){
var _0x568139=this['_pool'],_0x1a7401=0x0,_0x4ec5c5=0x0;
if(!(this['_sounds']['length']<_0x568139)){
for(_0x4ec5c5=0x0;
_0x4ec5c5<this['_sounds']['length'];
_0x4ec5c5++)this['_sounds'][_0x4ec5c5]['_ended']&&_0x1a7401++;
for(_0x4ec5c5=this['_sounds']['length']-0x1;
0x0<=_0x4ec5c5&&!(_0x1a7401<=_0x568139);
_0x4ec5c5--)this['_sounds'][_0x4ec5c5]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x4ec5c5]['_node']&&this['_sounds'][_0x4ec5c5]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x4ec5c5,0x1),_0x1a7401--);

}
},'_getSoundIds':function(_0x537b9b){
if('undefined'===typeof _0x537b9b){
_0x537b9b=[];
for(var _0x4becfe=0x0;
_0x4becfe<this['_sounds']['length'];
_0x4becfe++)_0x537b9b['push'](this['_sounds'][_0x4becfe]['_id']);
return _0x537b9b;

}return[_0x537b9b];

},'_refreshBuffer':function(_0x12f1e7){
_0x12f1e7['_node']['bufferSource']=_0x5f2f15['ctx']['createBufferSource']();
_0x12f1e7['_node']['bufferSource']['buffer']=_0x15234c[this['_src']];
_0x12f1e7['_panner']?_0x12f1e7['_node']['bufferSource']['connect'](_0x12f1e7['_panner']):_0x12f1e7['_node']['bufferSource']['connect'](_0x12f1e7['_node']);
if(_0x12f1e7['_node']['bufferSource']['loop']=_0x12f1e7['_loop'])_0x12f1e7['_node']['bufferSource']['loopStart']=_0x12f1e7['_start']||0x0,_0x12f1e7['_node']['bufferSource']['loopEnd']=_0x12f1e7['_stop']||0x0;
_0x12f1e7['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x12f1e7['_rate'],_0x5f2f15['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x1ceca3){
var _0x4ae8f1=_0x5f2f15['_navigator']&&0x0<=_0x5f2f15['_navigator']['vendor']['indexOf']('Apple');
if(_0x5f2f15['_scratchBuffer']&&_0x1ceca3['bufferSource']&&(_0x1ceca3['bufferSource']['onended']=null,_0x1ceca3['bufferSource']['disconnect'](0x0),_0x4ae8f1))try{
_0x1ceca3['bufferSource']['buffer']=_0x5f2f15['_scratchBuffer'];

}catch(_0x568453){

}_0x1ceca3['bufferSource']=null;
return this;

},'_clearSound':function(_0x42d527){
/MSIE |Trident\//['test'](_0x5f2f15['_navigator']&&_0x5f2f15['_navigator']['userAgent'])||(_0x42d527['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x5c1b14=function(_0x52a6aa){
this['_parent']=_0x52a6aa;
this['init']();

};
_0x5c1b14['prototype']={
'init':function(){
var _0x3572f5=this['_parent'];
this['_muted']=_0x3572f5['_muted'];
this['_loop']=_0x3572f5['_loop'];
this['_volume']=_0x3572f5['_volume'];
this['_rate']=_0x3572f5['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x5f2f15['_counter'];
_0x3572f5['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x22d795=this['_parent'],_0x9d3edb=_0x5f2f15['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x22d795['_webAudio']?(this['_node']='undefined'===typeof _0x5f2f15['ctx']['createGain']?_0x5f2f15['ctx']['createGainNode']():_0x5f2f15['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x9d3edb,_0x5f2f15['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x5f2f15['masterGain'])):_0x5f2f15['noAudio']||(this['_node']=_0x5f2f15['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x5f2f15['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x22d795['_src'],this['_node']['preload']=!0x0===_0x22d795['_preload']?'auto':_0x22d795['_preload'],this['_node']['volume']=_0x9d3edb*_0x5f2f15['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x560522=this['_parent'];
this['_muted']=_0x560522['_muted'];
this['_loop']=_0x560522['_loop'];
this['_volume']=_0x560522['_volume'];
this['_rate']=_0x560522['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x5f2f15['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x337042=this['_parent'];
_0x337042['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x337042['_sprite'])['length']&&(_0x337042['_sprite']={
'__default':[0x0,0x3e8*_0x337042['_duration']]
});
'loaded'!==_0x337042['_state']&&(_0x337042['_state']='loaded',_0x337042['_emit']('load'),_0x337042['_loadQueue']());
this['_node']['removeEventListener'](_0x5f2f15['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x15234c={

},_0x3e4ca5=function(_0x3bed41,_0x3507ea){
var _0x5524ee=function(){
_0x3507ea['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x501650=function(_0x5eb9a4){
_0x5eb9a4&&0x0<_0x3507ea['_sounds']['length']?(_0x15234c[_0x3507ea['_src']]=_0x5eb9a4,_0x3c6809(_0x3507ea,_0x5eb9a4)):_0x5524ee();

};
'undefined'!==typeof Promise&&0x1===_0x5f2f15['ctx']['decodeAudioData']['length']?_0x5f2f15['ctx']['decodeAudioData'](_0x3bed41)['then'](_0x501650)['catch'](_0x5524ee):_0x5f2f15['ctx']['decodeAudioData'](_0x3bed41,_0x501650,_0x5524ee);

},_0x3c6809=function(_0x5cd2c4,_0x192d0b){
_0x192d0b&&!_0x5cd2c4['_duration']&&(_0x5cd2c4['_duration']=_0x192d0b['duration']);
0x0===Object['keys'](_0x5cd2c4['_sprite'])['length']&&(_0x5cd2c4['_sprite']={
'__default':[0x0,0x3e8*_0x5cd2c4['_duration']]
});
'loaded'!==_0x5cd2c4['_state']&&(_0x5cd2c4['_state']='loaded',_0x5cd2c4['_emit']('load'),_0x5cd2c4['_loadQueue']());

},_0x1d1071=function(){
if(_0x5f2f15['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x5f2f15['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x5f2f15['ctx']=new webkitAudioContext():_0x5f2f15['usingWebAudio']=!0x1;

}catch(_0x2ea99d){
_0x5f2f15['usingWebAudio']=!0x1;

}_0x5f2f15['ctx']||(_0x5f2f15['usingWebAudio']=!0x1);
var _0x31e8a5=/iP(hone|od|ad)/['test'](_0x5f2f15['_navigator']&&_0x5f2f15['_navigator']['platform']),_0x2e6595=_0x5f2f15['_navigator']&&_0x5f2f15['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x2e6595=_0x2e6595?parseInt(_0x2e6595[0x1],0xa):null;
_0x31e8a5&&_0x2e6595&&0x9>_0x2e6595&&(_0x31e8a5=/safari/['test'](_0x5f2f15['_navigator']&&_0x5f2f15['_navigator']['userAgent']['toLowerCase']()),_0x5f2f15['_navigator']&&!_0x31e8a5&&(_0x5f2f15['usingWebAudio']=!0x1));
_0x5f2f15['usingWebAudio']&&(_0x5f2f15['masterGain']='undefined'===typeof _0x5f2f15['ctx']['createGain']?_0x5f2f15['ctx']['createGainNode']():_0x5f2f15['ctx']['createGain'](),_0x5f2f15['masterGain']['gain']['setValueAtTime'](_0x5f2f15['_muted']?0x0:_0x5f2f15['_volume'],_0x5f2f15['ctx']['currentTime']),_0x5f2f15['masterGain']['connect'](_0x5f2f15['ctx']['destination']));
_0x5f2f15['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x5f2f15,'Howl':_0x1ab457
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x5f2f15,exports['Howl']=_0x1ab457);
'undefined'!==typeof global?(global['HowlerGlobal']=_0x2ca7fc,global['Howler']=_0x5f2f15,global['Howl']=_0x1ab457,global['Sound']=_0x5c1b14):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x2ca7fc,window['Howler']=_0x5f2f15,window['Howl']=_0x1ab457,window['Sound']=_0x5c1b14);

}());
(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x50009d){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x799661=this['_howls']['length']-0x1;
0x0<=_0x799661;
_0x799661--)this['_howls'][_0x799661]['stereo'](_0x50009d);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x452fd4,_0x54bf9b,_0x45846e){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x54bf9b='number'!==typeof _0x54bf9b?this['_pos'][0x1]:_0x54bf9b;
_0x45846e='number'!==typeof _0x45846e?this['_pos'][0x2]:_0x45846e;
if('number'===typeof _0x452fd4)this['_pos']=[_0x452fd4,_0x54bf9b,_0x45846e],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x544473,_0x247fa6,_0x595847,_0x182b4d,_0x10d686,_0x174cf7){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x59ed25=this['_orientation'];
_0x247fa6='number'!==typeof _0x247fa6?_0x59ed25[0x1]:_0x247fa6;
_0x595847='number'!==typeof _0x595847?_0x59ed25[0x2]:_0x595847;
_0x182b4d='number'!==typeof _0x182b4d?_0x59ed25[0x3]:_0x182b4d;
_0x10d686='number'!==typeof _0x10d686?_0x59ed25[0x4]:_0x10d686;
_0x174cf7='number'!==typeof _0x174cf7?_0x59ed25[0x5]:_0x174cf7;
if('number'===typeof _0x544473)this['_orientation']=[_0x544473,_0x247fa6,_0x595847,_0x182b4d,_0x10d686,_0x174cf7],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x544473,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x247fa6,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x595847,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x182b4d,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x10d686,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x174cf7,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x544473,_0x247fa6,_0x595847,_0x182b4d,_0x10d686,_0x174cf7);
else return _0x59ed25;
return this;

};
var _0x58df73=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x5a9622){
this['_orientation']=_0x5a9622['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x5a9622['stereo']||null;
this['_pos']=_0x5a9622['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x5a9622['coneInnerAngle']?_0x5a9622['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x5a9622['coneOuterAngle']?_0x5a9622['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x5a9622['coneOuterGain']?_0x5a9622['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x5a9622['distanceModel']?_0x5a9622['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x5a9622['maxDistance']?_0x5a9622['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x5a9622['panningModel']?_0x5a9622['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x5a9622['refDistance']?_0x5a9622['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x5a9622['rolloffFactor']?_0x5a9622['rolloffFactor']:0x1
};
this['_onstereo']=_0x5a9622['onstereo']?[{
'fn':_0x5a9622['onstereo']
}]:[];
this['_onpos']=_0x5a9622['onpos']?[{
'fn':_0x5a9622['onpos']
}]:[];
this['_onorientation']=_0x5a9622['onorientation']?[{
'fn':_0x5a9622['onorientation']
}]:[];
return _0x58df73['call'](this,_0x5a9622);

};
Howl['prototype']['stereo']=function(_0x2a6cec,_0x5d6982){
var _0x2f119e=this;
if(!_0x2f119e['_webAudio'])return _0x2f119e;
if('loaded'!==_0x2f119e['_state'])return _0x2f119e['_queue']['push']({
'event':'stereo','action':function(){
_0x2f119e['stereo'](_0x2a6cec,_0x5d6982);

}
}),_0x2f119e;
var _0x857372='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x5d6982)if('number'===typeof _0x2a6cec)_0x2f119e['_stereo']=_0x2a6cec,_0x2f119e['_pos']=[_0x2a6cec,0x0,0x0];
else return _0x2f119e['_stereo'];
for(var _0x5a1c1d=_0x2f119e['_getSoundIds'](_0x5d6982),_0x389fe1=0x0;
_0x389fe1<_0x5a1c1d['length'];
_0x389fe1++){
var _0xae503d=_0x2f119e['_soundById'](_0x5a1c1d[_0x389fe1]);
if(_0xae503d)if('number'===typeof _0x2a6cec)_0xae503d['_stereo']=_0x2a6cec,_0xae503d['_pos']=[_0x2a6cec,0x0,0x0],_0xae503d['_node']&&(_0xae503d['_pannerAttr']['panningModel']='equalpower',(!_0xae503d['_panner']||!_0xae503d['_panner']['pan'])&&_0x3f0a29(_0xae503d,_0x857372),'spatial'===_0x857372?'undefined'!==typeof _0xae503d['_panner']['positionX']?(_0xae503d['_panner']['positionX']['setValueAtTime'](_0x2a6cec,Howler['ctx']['currentTime']),_0xae503d['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0xae503d['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0xae503d['_panner']['setPosition'](_0x2a6cec,0x0,0x0):_0xae503d['_panner']['pan']['setValueAtTime'](_0x2a6cec,Howler['ctx']['currentTime'])),_0x2f119e['_emit']('stereo',_0xae503d['_id']);
else return _0xae503d['_stereo'];

}return _0x2f119e;

};
Howl['prototype']['pos']=function(_0x37034a,_0x1b7c9b,_0x4ce303,_0x47d0c4){
var _0x1a3423=this;
if(!_0x1a3423['_webAudio'])return _0x1a3423;
if('loaded'!==_0x1a3423['_state'])return _0x1a3423['_queue']['push']({
'event':'pos','action':function(){
_0x1a3423['pos'](_0x37034a,_0x1b7c9b,_0x4ce303,_0x47d0c4);

}
}),_0x1a3423;
_0x1b7c9b='number'!==typeof _0x1b7c9b?0x0:_0x1b7c9b;
_0x4ce303='number'!==typeof _0x4ce303?-0.5:_0x4ce303;
if('undefined'===typeof _0x47d0c4)if('number'===typeof _0x37034a)_0x1a3423['_pos']=[_0x37034a,_0x1b7c9b,_0x4ce303];
else return _0x1a3423['_pos'];
for(var _0x39ba7d=_0x1a3423['_getSoundIds'](_0x47d0c4),_0x20e7f2=0x0;
_0x20e7f2<_0x39ba7d['length'];
_0x20e7f2++){
var _0x3555ee=_0x1a3423['_soundById'](_0x39ba7d[_0x20e7f2]);
if(_0x3555ee)if('number'===typeof _0x37034a)_0x3555ee['_pos']=[_0x37034a,_0x1b7c9b,_0x4ce303],_0x3555ee['_node']&&((!_0x3555ee['_panner']||_0x3555ee['_panner']['pan'])&&_0x3f0a29(_0x3555ee,'spatial'),'undefined'!==typeof _0x3555ee['_panner']['positionX']?(_0x3555ee['_panner']['positionX']['setValueAtTime'](_0x37034a,Howler['ctx']['currentTime']),_0x3555ee['_panner']['positionY']['setValueAtTime'](_0x1b7c9b,Howler['ctx']['currentTime']),_0x3555ee['_panner']['positionZ']['setValueAtTime'](_0x4ce303,Howler['ctx']['currentTime'])):_0x3555ee['_panner']['setPosition'](_0x37034a,_0x1b7c9b,_0x4ce303)),_0x1a3423['_emit']('pos',_0x3555ee['_id']);
else return _0x3555ee['_pos'];

}return _0x1a3423;

};
Howl['prototype']['orientation']=function(_0xfc52d6,_0x58440f,_0x2a787a,_0x55c5e7){
var _0x7937a=this;
if(!_0x7937a['_webAudio'])return _0x7937a;
if('loaded'!==_0x7937a['_state'])return _0x7937a['_queue']['push']({
'event':'orientation','action':function(){
_0x7937a['orientation'](_0xfc52d6,_0x58440f,_0x2a787a,_0x55c5e7);

}
}),_0x7937a;
_0x58440f='number'!==typeof _0x58440f?_0x7937a['_orientation'][0x1]:_0x58440f;
_0x2a787a='number'!==typeof _0x2a787a?_0x7937a['_orientation'][0x2]:_0x2a787a;
if('undefined'===typeof _0x55c5e7)if('number'===typeof _0xfc52d6)_0x7937a['_orientation']=[_0xfc52d6,_0x58440f,_0x2a787a];
else return _0x7937a['_orientation'];
for(var _0x2e3857=_0x7937a['_getSoundIds'](_0x55c5e7),_0x10069a=0x0;
_0x10069a<_0x2e3857['length'];
_0x10069a++){
var _0x59caa2=_0x7937a['_soundById'](_0x2e3857[_0x10069a]);
if(_0x59caa2)if('number'===typeof _0xfc52d6)_0x59caa2['_orientation']=[_0xfc52d6,_0x58440f,_0x2a787a],_0x59caa2['_node']&&(_0x59caa2['_panner']||(_0x59caa2['_pos']||(_0x59caa2['_pos']=_0x7937a['_pos']||[0x0,0x0,-0.5]),_0x3f0a29(_0x59caa2,'spatial')),'undefined'!==typeof _0x59caa2['_panner']['orientationX']?(_0x59caa2['_panner']['orientationX']['setValueAtTime'](_0xfc52d6,Howler['ctx']['currentTime']),_0x59caa2['_panner']['orientationY']['setValueAtTime'](_0x58440f,Howler['ctx']['currentTime']),_0x59caa2['_panner']['orientationZ']['setValueAtTime'](_0x2a787a,Howler['ctx']['currentTime'])):_0x59caa2['_panner']['setOrientation'](_0xfc52d6,_0x58440f,_0x2a787a)),_0x7937a['_emit']('orientation',_0x59caa2['_id']);
else return _0x59caa2['_orientation'];

}return _0x7937a;

};
Howl['prototype']['pannerAttr']=function(){
var _0x281468=arguments,_0xbe96ee,_0x52f92e;
if(!this['_webAudio'])return this;
if(0x0===_0x281468['length'])return this['_pannerAttr'];
if(0x1===_0x281468['length'])if('object'===typeof _0x281468[0x0])_0xbe96ee=_0x281468[0x0],'undefined'===typeof _0x52f92e&&(_0xbe96ee['pannerAttr']||(_0xbe96ee['pannerAttr']={
'coneInnerAngle':_0xbe96ee['coneInnerAngle'],'coneOuterAngle':_0xbe96ee['coneOuterAngle'],'coneOuterGain':_0xbe96ee['coneOuterGain'],'distanceModel':_0xbe96ee['distanceModel'],'maxDistance':_0xbe96ee['maxDistance'],'refDistance':_0xbe96ee['refDistance'],'rolloffFactor':_0xbe96ee['rolloffFactor'],'panningModel':_0xbe96ee['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0xbe96ee['pannerAttr']['coneInnerAngle']?_0xbe96ee['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0xbe96ee['pannerAttr']['coneOuterAngle']?_0xbe96ee['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0xbe96ee['pannerAttr']['coneOuterGain']?_0xbe96ee['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0xbe96ee['pannerAttr']['distanceModel']?_0xbe96ee['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0xbe96ee['pannerAttr']['maxDistance']?_0xbe96ee['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0xbe96ee['pannerAttr']['refDistance']?_0xbe96ee['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0xbe96ee['pannerAttr']['rolloffFactor']?_0xbe96ee['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0xbe96ee['pannerAttr']['panningModel']?_0xbe96ee['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x281468=this['_soundById'](parseInt(_0x281468[0x0],0xa)))?_0x281468['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x281468['length']&&(_0xbe96ee=_0x281468[0x0],_0x52f92e=parseInt(_0x281468[0x1],0xa));
_0x52f92e=this['_getSoundIds'](_0x52f92e);
for(var _0x39fbbc=0x0;
_0x39fbbc<_0x52f92e['length'];
_0x39fbbc++)if(_0x281468=this['_soundById'](_0x52f92e[_0x39fbbc])){
var _0x63934c=_0x281468['_pannerAttr'],_0x63934c={
'coneInnerAngle':'undefined'!==typeof _0xbe96ee['coneInnerAngle']?_0xbe96ee['coneInnerAngle']:_0x63934c['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0xbe96ee['coneOuterAngle']?_0xbe96ee['coneOuterAngle']:_0x63934c['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0xbe96ee['coneOuterGain']?_0xbe96ee['coneOuterGain']:_0x63934c['coneOuterGain'],'distanceModel':'undefined'!==typeof _0xbe96ee['distanceModel']?_0xbe96ee['distanceModel']:_0x63934c['distanceModel'],'maxDistance':'undefined'!==typeof _0xbe96ee['maxDistance']?_0xbe96ee['maxDistance']:_0x63934c['maxDistance'],'refDistance':'undefined'!==typeof _0xbe96ee['refDistance']?_0xbe96ee['refDistance']:_0x63934c['refDistance'],'rolloffFactor':'undefined'!==typeof _0xbe96ee['rolloffFactor']?_0xbe96ee['rolloffFactor']:_0x63934c['rolloffFactor'],'panningModel':'undefined'!==typeof _0xbe96ee['panningModel']?_0xbe96ee['panningModel']:_0x63934c['panningModel']
},_0x2cfcc1=_0x281468['_panner'];
_0x2cfcc1?(_0x2cfcc1['coneInnerAngle']=_0x63934c['coneInnerAngle'],_0x2cfcc1['coneOuterAngle']=_0x63934c['coneOuterAngle'],_0x2cfcc1['coneOuterGain']=_0x63934c['coneOuterGain'],_0x2cfcc1['distanceModel']=_0x63934c['distanceModel'],_0x2cfcc1['maxDistance']=_0x63934c['maxDistance'],_0x2cfcc1['refDistance']=_0x63934c['refDistance'],_0x2cfcc1['rolloffFactor']=_0x63934c['rolloffFactor'],_0x2cfcc1['panningModel']=_0x63934c['panningModel']):(_0x281468['_pos']||(_0x281468['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x3f0a29(_0x281468,'spatial'));

}return this;

};
var _0x253ba1=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x2c9253=this['_parent'];
this['_orientation']=_0x2c9253['_orientation'];
this['_stereo']=_0x2c9253['_stereo'];
this['_pos']=_0x2c9253['_pos'];
this['_pannerAttr']=_0x2c9253['_pannerAttr'];
_0x253ba1['call'](this);
this['_stereo']?_0x2c9253['stereo'](this['_stereo']):this['_pos']&&_0x2c9253['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x710ba8=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x1c5571=this['_parent'];
this['_orientation']=_0x1c5571['_orientation'];
this['_stereo']=_0x1c5571['_stereo'];
this['_pos']=_0x1c5571['_pos'];
this['_pannerAttr']=_0x1c5571['_pannerAttr'];
this['_stereo']?_0x1c5571['stereo'](this['_stereo']):this['_pos']?_0x1c5571['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x1c5571['_refreshBuffer'](this));
return _0x710ba8['call'](this);

};
var _0x3f0a29=function(_0x10f56f,_0x12c44f){
'spatial'===(_0x12c44f||'spatial')?(_0x10f56f['_panner']=Howler['ctx']['createPanner'](),_0x10f56f['_panner']['coneInnerAngle']=_0x10f56f['_pannerAttr']['coneInnerAngle'],_0x10f56f['_panner']['coneOuterAngle']=_0x10f56f['_pannerAttr']['coneOuterAngle'],_0x10f56f['_panner']['coneOuterGain']=_0x10f56f['_pannerAttr']['coneOuterGain'],_0x10f56f['_panner']['distanceModel']=_0x10f56f['_pannerAttr']['distanceModel'],_0x10f56f['_panner']['maxDistance']=_0x10f56f['_pannerAttr']['maxDistance'],_0x10f56f['_panner']['refDistance']=_0x10f56f['_pannerAttr']['refDistance'],_0x10f56f['_panner']['rolloffFactor']=_0x10f56f['_pannerAttr']['rolloffFactor'],_0x10f56f['_panner']['panningModel']=_0x10f56f['_pannerAttr']['panningModel'],'undefined'!==typeof _0x10f56f['_panner']['positionX']?(_0x10f56f['_panner']['positionX']['setValueAtTime'](_0x10f56f['_pos'][0x0],Howler['ctx']['currentTime']),_0x10f56f['_panner']['positionY']['setValueAtTime'](_0x10f56f['_pos'][0x1],Howler['ctx']['currentTime']),_0x10f56f['_panner']['positionZ']['setValueAtTime'](_0x10f56f['_pos'][0x2],Howler['ctx']['currentTime'])):_0x10f56f['_panner']['setPosition'](_0x10f56f['_pos'][0x0],_0x10f56f['_pos'][0x1],_0x10f56f['_pos'][0x2]),'undefined'!==typeof _0x10f56f['_panner']['orientationX']?(_0x10f56f['_panner']['orientationX']['setValueAtTime'](_0x10f56f['_orientation'][0x0],Howler['ctx']['currentTime']),_0x10f56f['_panner']['orientationY']['setValueAtTime'](_0x10f56f['_orientation'][0x1],Howler['ctx']['currentTime']),_0x10f56f['_panner']['orientationZ']['setValueAtTime'](_0x10f56f['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x10f56f['_panner']['setOrientation'](_0x10f56f['_orientation'][0x0],_0x10f56f['_orientation'][0x1],_0x10f56f['_orientation'][0x2])):(_0x10f56f['_panner']=Howler['ctx']['createStereoPanner'](),_0x10f56f['_panner']['pan']['setValueAtTime'](_0x10f56f['_stereo'],Howler['ctx']['currentTime']));
_0x10f56f['_panner']['connect'](_0x10f56f['_node']);
_0x10f56f['_paused']||_0x10f56f['_parent']['pause'](_0x10f56f['_id'],!0x0)['play'](_0x10f56f['_id'],!0x0);

};

}());
!function(_0x3852cb,_0x313dad){
var _0x1c2ecc=function(){
var _0x3ac9c1=!![];
return function(_0x1a29e8,_0x578086){
var _0x214dad=_0x3ac9c1?function(){
if(_0x578086){
var _0x447774=_0x578086['apply'](_0x1a29e8,arguments);
_0x578086=null;
return _0x447774;

}
}:function(){

};
_0x3ac9c1=![];
return _0x214dad;

};

}();
var _0x5c03b2=_0x1c2ecc(this,function(){
var _0x362093=function(){

};
var _0x10962d=function(){
var _0x4f1715;
try{
_0x4f1715=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x47f23b){
_0x4f1715=window;

}return _0x4f1715;

};
var _0x34fbf1=_0x10962d();
if(!_0x34fbf1['console']){
_0x34fbf1['console']=function(_0x4670c3){
var _0x1f3d08={

};
_0x1f3d08['log']=_0x4670c3;
_0x1f3d08['warn']=_0x4670c3;
_0x1f3d08['debug']=_0x4670c3;
_0x1f3d08['info']=_0x4670c3;
_0x1f3d08['error']=_0x4670c3;
_0x1f3d08['exception']=_0x4670c3;
_0x1f3d08['table']=_0x4670c3;
_0x1f3d08['trace']=_0x4670c3;
return _0x1f3d08;

}(_0x362093);

}else{
_0x34fbf1['console']['log']=_0x362093;
_0x34fbf1['console']['warn']=_0x362093;
_0x34fbf1['console']['debug']=_0x362093;
_0x34fbf1['console']['info']=_0x362093;
_0x34fbf1['console']['error']=_0x362093;
_0x34fbf1['console']['exception']=_0x362093;
_0x34fbf1['console']['table']=_0x362093;
_0x34fbf1['console']['trace']=_0x362093;

}
});
_0x5c03b2();
'object'==typeof exports&&'undefined'!=typeof module?_0x313dad():'function'==typeof define&&define['amd']?define(_0x313dad):_0x313dad();

}(0x0,function(){
function _0x13d826(_0x49af66){
var _0xcf2230=this['constructor'];
return this['then'](function(_0x272b99){
return _0xcf2230['resolve'](_0x49af66())['then'](function(){
return _0x272b99;

});

},function(_0x1bc88e){
return _0xcf2230['resolve'](_0x49af66())['then'](function(){
return _0xcf2230['reject'](_0x1bc88e);

});

});

}function _0x311d99(){

}function _0x1d63f9(_0x519a55){
if(!(this instanceof _0x1d63f9))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x519a55)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x23d1e6(_0x519a55,this);

}function _0x307481(_0x378e1c,_0x55ea3e){
for(;
0x3===_0x378e1c['_state'];
)_0x378e1c=_0x378e1c['_value'];
0x0!==_0x378e1c['_state']?(_0x378e1c['_handled']=!0x0,_0x1d63f9['_immediateFn'](function(){
var _0x2e483c=0x1===_0x378e1c['_state']?_0x55ea3e['onFulfilled']:_0x55ea3e['onRejected'];
if(null!==_0x2e483c){
var _0x48c22c;
try{
_0x48c22c=_0x2e483c(_0x378e1c['_value']);

}catch(_0x9b0ce8){
return void _0x5258ae(_0x55ea3e['promise'],_0x9b0ce8);

}_0x3744d5(_0x55ea3e['promise'],_0x48c22c);

}else(0x1===_0x378e1c['_state']?_0x3744d5:_0x5258ae)(_0x55ea3e['promise'],_0x378e1c['_value']);

})):_0x378e1c['_deferreds']['push'](_0x55ea3e);

}function _0x3744d5(_0x4f3263,_0x47af8b){
try{
if(_0x47af8b===_0x4f3263)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x47af8b&&('object'==typeof _0x47af8b||'function'==typeof _0x47af8b)){
var _0x1c53da=_0x47af8b['then'];
if(_0x47af8b instanceof _0x1d63f9)return _0x4f3263['_state']=0x3,_0x4f3263['_value']=_0x47af8b,void _0x4047a2(_0x4f3263);
if('function'==typeof _0x1c53da)return void _0x23d1e6(function(){
_0x1c53da['apply'](_0x47af8b,arguments);

},_0x4f3263);

}_0x4f3263['_state']=0x1;
_0x4f3263['_value']=_0x47af8b;
_0x4047a2(_0x4f3263);

}catch(_0x227cc8){
_0x5258ae(_0x4f3263,_0x227cc8);

}
}function _0x5258ae(_0x17198c,_0xc5dee){
_0x17198c['_state']=0x2;
_0x17198c['_value']=_0xc5dee;
_0x4047a2(_0x17198c);

}function _0x4047a2(_0xa6d90d){
0x2===_0xa6d90d['_state']&&0x0===_0xa6d90d['_deferreds']['length']&&_0x1d63f9['_immediateFn'](function(){
_0xa6d90d['_handled']||_0x1d63f9['_unhandledRejectionFn'](_0xa6d90d['_value']);

});
for(var _0x7fad53=0x0,_0x32d953=_0xa6d90d['_deferreds']['length'];
_0x32d953>_0x7fad53;
_0x7fad53++)_0x307481(_0xa6d90d,_0xa6d90d['_deferreds'][_0x7fad53]);
_0xa6d90d['_deferreds']=null;

}function _0x23d1e6(_0xdfc5f9,_0x5c34c1){
var _0xa67ed1=!0x1;
try{
_0xdfc5f9(function(_0x2a8176){
_0xa67ed1||(_0xa67ed1=!0x0,_0x3744d5(_0x5c34c1,_0x2a8176));

},function(_0x4e21cc){
_0xa67ed1||(_0xa67ed1=!0x0,_0x5258ae(_0x5c34c1,_0x4e21cc));

});

}catch(_0x4ac887){
_0xa67ed1||(_0xa67ed1=!0x0,_0x5258ae(_0x5c34c1,_0x4ac887));

}
}var _0x2b19da=setTimeout;
_0x1d63f9['prototype']['catch']=function(_0x5e4f7c){
return this['then'](null,_0x5e4f7c);

};
_0x1d63f9['prototype']['then']=function(_0x1db5cf,_0x4ba290){
var _0x4ee8a2=new this['constructor'](_0x311d99);
return _0x307481(this,new function(_0x3055b8,_0x3d2739,_0x1157df){
this['onFulfilled']='function'==typeof _0x3055b8?_0x3055b8:null;
this['onRejected']='function'==typeof _0x3d2739?_0x3d2739:null;
this['promise']=_0x1157df;

}(_0x1db5cf,_0x4ba290,_0x4ee8a2)),_0x4ee8a2;

};
_0x1d63f9['prototype']['finally']=_0x13d826;
_0x1d63f9['all']=function(_0x4285b3){
return new _0x1d63f9(function(_0x1f1db0,_0x43050f){
function _0x4f1875(_0x4c051e,_0x2f1247){
try{
if(_0x2f1247&&('object'==typeof _0x2f1247||'function'==typeof _0x2f1247)){
var _0x355517=_0x2f1247['then'];
if('function'==typeof _0x355517)return void _0x355517['call'](_0x2f1247,function(_0x30b52b){
_0x4f1875(_0x4c051e,_0x30b52b);

},_0x43050f);

}_0x4670d3[_0x4c051e]=_0x2f1247;
0x0==--_0x3b05e&&_0x1f1db0(_0x4670d3);

}catch(_0x15ea74){
_0x43050f(_0x15ea74);

}
}if(!_0x4285b3||'undefined'==typeof _0x4285b3['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x4670d3=Array['prototype']['slice']['call'](_0x4285b3);
if(0x0===_0x4670d3['length'])return _0x1f1db0([]);
for(var _0x3b05e=_0x4670d3['length'],_0xd598ce=0x0;
_0x4670d3['length']>_0xd598ce;
_0xd598ce++)_0x4f1875(_0xd598ce,_0x4670d3[_0xd598ce]);

});

};
_0x1d63f9['resolve']=function(_0x4db5c7){
return _0x4db5c7&&'object'==typeof _0x4db5c7&&_0x4db5c7['constructor']===_0x1d63f9?_0x4db5c7:new _0x1d63f9(function(_0x24f02e){
_0x24f02e(_0x4db5c7);

});

};
_0x1d63f9['reject']=function(_0xe90e5a){
return new _0x1d63f9(function(_0x46fae5,_0x5de31a){
_0x5de31a(_0xe90e5a);

});

};
_0x1d63f9['race']=function(_0x1fe75b){
return new _0x1d63f9(function(_0xc3e3c2,_0x448ede){
for(var _0x4dc5d3=0x0,_0x589251=_0x1fe75b['length'];
_0x589251>_0x4dc5d3;
_0x4dc5d3++)_0x1fe75b[_0x4dc5d3]['then'](_0xc3e3c2,_0x448ede);

});

};
_0x1d63f9['_immediateFn']='function'==typeof setImmediate&&function(_0x20771f){
setImmediate(_0x20771f);

}||function(_0x599443){
_0x2b19da(_0x599443,0x0);

};
_0x1d63f9['_unhandledRejectionFn']=function(_0x15759f){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x15759f);

};
var _0x38c47b=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x38c47b?_0x38c47b['Promise']['prototype']['finally']||(_0x38c47b['Promise']['prototype']['finally']=_0x13d826):_0x38c47b['Promise']=_0x1d63f9;

});
(function(){
function _0x279a3a(_0xd519bf,_0xf2cdba){
document['addEventListener']?_0xd519bf['addEventListener']('scroll',_0xf2cdba,!0x1):_0xd519bf['attachEvent']('scroll',_0xf2cdba);

}function _0x411ef7(_0x175b81){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x175b81));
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

}function _0x5e0bcc(_0x4e9b78,_0x8e0bb3){
_0x4e9b78['a']['style']['cssText']='max-width:none;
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
font:'+_0x8e0bb3+';
';

}function _0x34b443(_0x5cb767){
var _0x15c4b3=_0x5cb767['a']['offsetWidth'],_0x2d6924=_0x15c4b3+0x64;
_0x5cb767['f']['style']['width']=_0x2d6924+'px';
_0x5cb767['c']['scrollLeft']=_0x2d6924;
_0x5cb767['b']['scrollLeft']=_0x5cb767['b']['scrollWidth']+0x64;
return _0x5cb767['g']!==_0x15c4b3?(_0x5cb767['g']=_0x15c4b3,!0x0):!0x1;

}function _0x2653f1(_0x21cf50,_0xb391f1){
function _0x3eed04(){
var _0x207dcb=_0x46fe60;
_0x34b443(_0x207dcb)&&_0x207dcb['a']['parentNode']&&_0xb391f1(_0x207dcb['g']);

}var _0x46fe60=_0x21cf50;
_0x279a3a(_0x21cf50['b'],_0x3eed04);
_0x279a3a(_0x21cf50['c'],_0x3eed04);
_0x34b443(_0x21cf50);

}function _0x5b60a6(_0x2ea891,_0x573e1c){
var _0x1300d1=_0x573e1c||{

};
this['family']=_0x2ea891;
this['style']=_0x1300d1['style']||'normal';
this['weight']=_0x1300d1['weight']||'normal';
this['stretch']=_0x1300d1['stretch']||'normal';

}function _0x5a2890(){
null===_0x20da3a&&(_0x20da3a=!!document['fonts']);
return _0x20da3a;

}function _0x3fbea2(){
if(null===_0x369144){
var _0x139332=document['createElement']('div');
try{
_0x139332['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x2eedd2){

}_0x369144=''!==_0x139332['style']['font'];

}return _0x369144;

}function _0x4576ee(_0x2ba009,_0x1ce4e6){
return[_0x2ba009['style'],_0x2ba009['weight'],_0x3fbea2()?_0x2ba009['stretch']:'','100px',_0x1ce4e6]['join']('\x20');

}var _0x599673=null,_0x2a0523=null,_0x369144=null,_0x20da3a=null;
_0x5b60a6['prototype']['load']=function(_0x323461,_0xd3287b){
var _0x52a7e6=this,_0x10fbe4=_0x323461||'BESbswy',_0x32255d=0x0,_0x42d8ca=_0xd3287b||0xbb8,_0x418451=new Date()['getTime']();
return new Promise(function(_0x3f714c,_0x45bf5b){
var _0x40f804;
if(_0x40f804=_0x5a2890())null===_0x2a0523&&(_0x5a2890()&&/Apple/['test'](window['navigator']['vendor'])?(_0x40f804=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x2a0523=!!_0x40f804&&0x25b>parseInt(_0x40f804[0x1],0xa)):_0x2a0523=!0x1),_0x40f804=!_0x2a0523;
if(_0x40f804){
_0x40f804=new Promise(function(_0x30818d,_0x523167){
function _0x24d258(){
new Date()['getTime']()-_0x418451>=_0x42d8ca?_0x523167(Error(''+_0x42d8ca+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x4576ee(_0x52a7e6,'\x22'+_0x52a7e6['family']+'\x22'),_0x10fbe4)['then'](function(_0x3eeb5d){
0x1<=_0x3eeb5d['length']?_0x30818d():setTimeout(_0x24d258,0x19);

},_0x523167);

}_0x24d258();

});
var _0x3c256d=new Promise(function(_0x53df62,_0xd532dd){
_0x32255d=setTimeout(function(){
_0xd532dd(Error(''+_0x42d8ca+'ms\x20timeout\x20exceeded'));

},_0x42d8ca);

});
Promise['race']([_0x3c256d,_0x40f804])['then'](function(){
clearTimeout(_0x32255d);
_0x3f714c(_0x52a7e6);

},_0x45bf5b);

}else{
var _0x50efcd=function(){
function _0x17fdfd(){
var _0x285408;
if(_0x285408=-0x1!=_0x2e78b4&&-0x1!=_0x7ef2ed||-0x1!=_0x2e78b4&&-0x1!=_0x5c02ad||-0x1!=_0x7ef2ed&&-0x1!=_0x5c02ad)(_0x285408=_0x2e78b4!=_0x7ef2ed&&_0x2e78b4!=_0x5c02ad&&_0x7ef2ed!=_0x5c02ad)||(null===_0x599673&&(_0x285408=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x599673=!!_0x285408&&(0x218>parseInt(_0x285408[0x1],0xa)||0x218===parseInt(_0x285408[0x1],0xa)&&0xb>=parseInt(_0x285408[0x2],0xa))),_0x285408=_0x599673&&(_0x2e78b4==_0x28a5f5&&_0x7ef2ed==_0x28a5f5&&_0x5c02ad==_0x28a5f5||_0x2e78b4==_0x3d2805&&_0x7ef2ed==_0x3d2805&&_0x5c02ad==_0x3d2805||_0x2e78b4==_0x71f10c&&_0x7ef2ed==_0x71f10c&&_0x5c02ad==_0x71f10c)),_0x285408=!_0x285408;
_0x285408&&(_0x334f4b['parentNode']&&_0x334f4b['parentNode']['removeChild'](_0x334f4b),clearTimeout(_0x32255d),_0x3f714c(_0x52a7e6));

}function _0xfa0c11(){
if(new Date()['getTime']()-_0x418451>=_0x42d8ca)_0x334f4b['parentNode']&&_0x334f4b['parentNode']['removeChild'](_0x334f4b),_0x45bf5b(Error(''+_0x42d8ca+'ms\x20timeout\x20exceeded'));
else{
var _0x59be4a=document['hidden'];
if(!0x0===_0x59be4a||void 0x0===_0x59be4a)_0x2e78b4=_0x2998db['a']['offsetWidth'],_0x7ef2ed=_0x5e2143['a']['offsetWidth'],_0x5c02ad=_0x1eb88b['a']['offsetWidth'],_0x17fdfd();
_0x32255d=setTimeout(_0xfa0c11,0x32);

}
}var _0x2998db=new _0x411ef7(_0x10fbe4),_0x5e2143=new _0x411ef7(_0x10fbe4),_0x1eb88b=new _0x411ef7(_0x10fbe4),_0x2e78b4=-0x1,_0x7ef2ed=-0x1,_0x5c02ad=-0x1,_0x28a5f5=-0x1,_0x3d2805=-0x1,_0x71f10c=-0x1,_0x334f4b=document['createElement']('div');
_0x334f4b['dir']='ltr';
_0x5e0bcc(_0x2998db,_0x4576ee(_0x52a7e6,'sans-serif'));
_0x5e0bcc(_0x5e2143,_0x4576ee(_0x52a7e6,'serif'));
_0x5e0bcc(_0x1eb88b,_0x4576ee(_0x52a7e6,'monospace'));
_0x334f4b['appendChild'](_0x2998db['a']);
_0x334f4b['appendChild'](_0x5e2143['a']);
_0x334f4b['appendChild'](_0x1eb88b['a']);
document['body']['appendChild'](_0x334f4b);
_0x28a5f5=_0x2998db['a']['offsetWidth'];
_0x3d2805=_0x5e2143['a']['offsetWidth'];
_0x71f10c=_0x1eb88b['a']['offsetWidth'];
_0xfa0c11();
_0x2653f1(_0x2998db,function(_0x3b3ca2){
_0x2e78b4=_0x3b3ca2;
_0x17fdfd();

});
_0x5e0bcc(_0x2998db,_0x4576ee(_0x52a7e6,'\x22'+_0x52a7e6['family']+'\x22,sans-serif'));
_0x2653f1(_0x5e2143,function(_0xc9f18e){
_0x7ef2ed=_0xc9f18e;
_0x17fdfd();

});
_0x5e0bcc(_0x5e2143,_0x4576ee(_0x52a7e6,'\x22'+_0x52a7e6['family']+'\x22,serif'));
_0x2653f1(_0x1eb88b,function(_0x285d4c){
_0x5c02ad=_0x285d4c;
_0x17fdfd();

});
_0x5e0bcc(_0x1eb88b,_0x4576ee(_0x52a7e6,'\x22'+_0x52a7e6['family']+'\x22,monospace'));

};
document['body']?_0x50efcd():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x169a32(){
document['removeEventListener']('DOMContentLoaded',_0x169a32);
_0x50efcd();

}):document['attachEvent']('onreadystatechange',function _0x54c7e3(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x54c7e3),_0x50efcd();

});

}
});

};
'object'===typeof module?module['exports']=_0x5b60a6:(window['FontFaceObserver']=_0x5b60a6,window['FontFaceObserver']['prototype']['load']=_0x5b60a6['prototype']['load']);

}());
(function(_0x4bb146){
Number['prototype']['map']=function(_0x48bfe6,_0x32833b,_0x478b5c,_0x5b7f30){
return _0x478b5c+(_0x5b7f30-_0x478b5c)*((this-_0x48bfe6)/(_0x32833b-_0x48bfe6));

};
Number['prototype']['limit']=function(_0x4c27cf,_0x2eade5){
return Math['min'](_0x2eade5,Math['max'](_0x4c27cf,this));

};
Number['prototype']['round']=function(_0x3a6499){
_0x3a6499=Math['pow'](0xa,_0x3a6499||0x0);
return Math['round'](this*_0x3a6499)/_0x3a6499;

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
Array['prototype']['erase']=function(_0x4c4f43){
for(var _0x18107a=this['length'];
_0x18107a--;
)this[_0x18107a]===_0x4c4f43&&this['splice'](_0x18107a,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x3c1542){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x541625=Array['prototype']['slice']['call'](arguments,0x1),_0x489a94=this,_0x5c768c=function(){

},_0x272c1c=function(){
return _0x489a94['apply'](this instanceof _0x5c768c&&_0x3c1542?this:_0x3c1542,_0x541625['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x5c768c['prototype']=this['prototype'];
_0x272c1c['prototype']=new _0x5c768c();
return _0x272c1c;

};
_0x4bb146['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x4bb146,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x4bb146['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x249095){
return'#'==_0x249095['charAt'](0x0)?document['getElementById'](_0x249095['substr'](0x1)):document['getElementsByTagName'](_0x249095);

},'$new':function(_0xc11c4a){
return document['createElement'](_0xc11c4a);

},'copy':function(_0x3adbdb){
if(!_0x3adbdb||'object'!=typeof _0x3adbdb||_0x3adbdb instanceof HTMLElement||_0x3adbdb instanceof ig['Class'])return _0x3adbdb;
if(_0x3adbdb instanceof Array)for(var _0x56cd71=[],_0x59bfcc=0x0,_0x5a2856=_0x3adbdb['length'];
_0x59bfcc<_0x5a2856;
_0x59bfcc++)_0x56cd71[_0x59bfcc]=ig['copy'](_0x3adbdb[_0x59bfcc]);
else for(_0x59bfcc in(_0x56cd71={

},_0x3adbdb))_0x56cd71[_0x59bfcc]=ig['copy'](_0x3adbdb[_0x59bfcc]);
return _0x56cd71;

},'merge':function(_0x18a1e1,_0x27cd7e){
for(var _0x43cd40 in _0x27cd7e){
var _0x5757d1=_0x27cd7e[_0x43cd40];
if('object'!=typeof _0x5757d1||_0x5757d1 instanceof HTMLElement||_0x5757d1 instanceof ig['Class']||null===_0x5757d1)_0x18a1e1[_0x43cd40]=_0x5757d1;
else{
if(!_0x18a1e1[_0x43cd40]||'object'!=typeof _0x18a1e1[_0x43cd40])_0x18a1e1[_0x43cd40]=_0x5757d1 instanceof Array?[]:{

};
ig['merge'](_0x18a1e1[_0x43cd40],_0x5757d1);

}
}return _0x18a1e1;

},'ksort':function(_0x1b3062){
if(!_0x1b3062||'object'!=typeof _0x1b3062)return[];
var _0x51e53e=[],_0x320c28=[],_0x32a9a8;
for(_0x32a9a8 in _0x1b3062)_0x51e53e['push'](_0x32a9a8);
_0x51e53e['sort']();
for(_0x32a9a8=0x0;
_0x32a9a8<_0x51e53e['length'];
_0x32a9a8++)_0x320c28['push'](_0x1b3062[_0x51e53e[_0x32a9a8]]);
return _0x320c28;

},'setVendorAttribute':function(_0x49b7f7,_0x5ab39e,_0x39e26a){
var _0x221f7a=_0x5ab39e['charAt'](0x0)['toUpperCase']()+_0x5ab39e['substr'](0x1);
_0x49b7f7[_0x5ab39e]='undefined'!==typeof _0x49b7f7['imageSmoothingEnabled']?_0x49b7f7['ms'+_0x221f7a]=_0x49b7f7['moz'+_0x221f7a]=_0x49b7f7['o'+_0x221f7a]=_0x39e26a:_0x49b7f7['ms'+_0x221f7a]=_0x49b7f7['moz'+_0x221f7a]=_0x49b7f7['webkit'+_0x221f7a]=_0x49b7f7['o'+_0x221f7a]=_0x39e26a;

},'getVendorAttribute':function(_0x2552cf,_0x3b5827){
var _0x301287=_0x3b5827['charAt'](0x0)['toUpperCase']()+_0x3b5827['substr'](0x1);
return'undefined'!==typeof _0x2552cf['imageSmoothingEnabled']?_0x2552cf[_0x3b5827]||_0x2552cf['ms'+_0x301287]||_0x2552cf['moz'+_0x301287]||_0x2552cf['o'+_0x301287]:_0x2552cf[_0x3b5827]||_0x2552cf['ms'+_0x301287]||_0x2552cf['moz'+_0x301287]||_0x2552cf['webkit'+_0x301287]||_0x2552cf['o'+_0x301287];

},'normalizeVendorAttribute':function(_0x4f3a5a,_0x4b6a0f){
var _0x5f5e06=ig['getVendorAttribute'](_0x4f3a5a,_0x4b6a0f);
!_0x4f3a5a[_0x4b6a0f]&&_0x5f5e06&&(_0x4f3a5a[_0x4b6a0f]=_0x5f5e06);

},'getImagePixels':function(_0x3f842b,_0xd09d0f,_0x33d9a2,_0x45b5e0,_0x70ab11){
var _0x22402c=ig['$new']('canvas');
_0x22402c['width']=_0x3f842b['width'];
_0x22402c['height']=_0x3f842b['height'];
var _0x19ba2c=_0x22402c['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x22402c,_0x19ba2c);
var _0x3835af=ig['getVendorAttribute'](_0x19ba2c,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x19ba2c,'getImageDataHD');
var _0x4cfb76=_0x3f842b['width']/_0x3835af,_0x2012c9=_0x3f842b['height']/_0x3835af;
_0x22402c['width']=Math['ceil'](_0x4cfb76);
_0x22402c['height']=Math['ceil'](_0x2012c9);
_0x19ba2c['drawImage'](_0x3f842b,0x0,0x0,_0x4cfb76,_0x2012c9);
return 0x1===_0x3835af?_0x19ba2c['getImageData'](_0xd09d0f,_0x33d9a2,_0x45b5e0,_0x70ab11):_0x19ba2c['getImageDataHD'](_0xd09d0f,_0x33d9a2,_0x45b5e0,_0x70ab11);

},'module':function(_0x37c86a){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x37c86a]&&ig['modules'][_0x37c86a]['body'])throw'Module\x20\x27'+_0x37c86a+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x37c86a,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x37c86a]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x57f93e){
ig['_current']['body']=_0x57f93e;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x16563d){
ig['resources']['push'](_0x16563d);

},'setNocache':function(_0xa8521e){
ig['nocache']=_0xa8521e?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x5a2973,_0x5661c0){
ig['modules'][_0x5a2973]={
'name':_0x5a2973,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x210916=ig['prefix']+ig['lib']+_0x5a2973['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x4f1ac4=ig['$new']('script');
_0x4f1ac4['type']='text/javascript';
_0x4f1ac4['src']=_0x210916;
_0x4f1ac4['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x4f1ac4['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x5a2973+'\x20at\x20'+_0x210916+'\x20required\x20from\x20'+_0x5661c0;

};
ig['$']('head')[0x0]['appendChild'](_0x4f1ac4);

},'_execModules':function(){
for(var _0x5cb706=!0x1,_0x5e80fb=0x0;
_0x5e80fb<ig['_loadQueue']['length'];
_0x5e80fb++){
for(var _0x223bc4=ig['_loadQueue'][_0x5e80fb],_0x2c0867=!0x0,_0x31666f=0x0;
_0x31666f<_0x223bc4['requires']['length'];
_0x31666f++){
var _0x5f5ae6=_0x223bc4['requires'][_0x31666f];
ig['modules'][_0x5f5ae6]?ig['modules'][_0x5f5ae6]['loaded']||(_0x2c0867=!0x1):(_0x2c0867=!0x1,ig['_loadScript'](_0x5f5ae6,_0x223bc4['name']));

}_0x2c0867&&_0x223bc4['body']&&(ig['_loadQueue']['splice'](_0x5e80fb,0x1),_0x223bc4['loaded']=!0x0,_0x223bc4['body'](),_0x5cb706=!0x0,_0x5e80fb--);

}if(_0x5cb706)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x5cb706=[];
for(_0x5e80fb=0x0;
_0x5e80fb<ig['_loadQueue']['length'];
_0x5e80fb++){
_0x2c0867=[];
_0x5f5ae6=ig['_loadQueue'][_0x5e80fb]['requires'];
for(_0x31666f=0x0;
_0x31666f<_0x5f5ae6['length'];
_0x31666f++)_0x223bc4=ig['modules'][_0x5f5ae6[_0x31666f]],(!_0x223bc4||!_0x223bc4['loaded'])&&_0x2c0867['push'](_0x5f5ae6[_0x31666f]);
_0x5cb706['push'](ig['_loadQueue'][_0x5e80fb]['name']+'\x20(requires:\x20'+_0x2c0867['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x5cb706['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x4bb146['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x4bb146['innerWidth'],'height':_0x4bb146['innerHeight']
};
ig['ua']['screen']={
'width':_0x4bb146['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x4bb146['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x4bb146||_0x4bb146['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x4bb146['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x4bb146,'requestAnimationFrame');
if(_0x4bb146['requestAnimationFrame']){
var _0x956d3a=0x1,_0x4d1861={

};
_0x4bb146['ig']['setAnimation']=function(_0x2dd39f){
var _0x30838b=_0x956d3a++;
_0x4d1861[_0x30838b]=!0x0;
var _0x17f3fe=function(){
_0x4d1861[_0x30838b]&&(_0x4bb146['requestAnimationFrame'](_0x17f3fe),_0x2dd39f());

};
_0x4bb146['requestAnimationFrame'](_0x17f3fe);
return _0x30838b;

};
_0x4bb146['ig']['clearAnimation']=function(_0x1a29c5){
delete _0x4d1861[_0x1a29c5];

};

}else _0x4bb146['ig']['setAnimation']=function(_0x1bbddc){
return _0x4bb146['setInterval'](_0x1bbddc,0x3e8/0x3c);

},_0x4bb146['ig']['clearAnimation']=function(_0x139e33){
_0x4bb146['clearInterval'](_0x139e33);

};
var _0x40b135=!0x1,_0x301e73=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x35dbfc=0x0;
_0x4bb146['ig']['Class']=function(){

};
var _0x2ff9e1=function(_0x2f4be4){
var _0x36aea3=this['prototype'],_0x24dd49={

},_0x14cbf3;
for(_0x14cbf3 in _0x2f4be4)'function'==typeof _0x2f4be4[_0x14cbf3]&&'function'==typeof _0x36aea3[_0x14cbf3]&&_0x301e73['test'](_0x2f4be4[_0x14cbf3])?(_0x24dd49[_0x14cbf3]=_0x36aea3[_0x14cbf3],_0x36aea3[_0x14cbf3]=function(_0x281375,_0x205321){
return function(){
var _0x1448c8=this['parent'];
this['parent']=_0x24dd49[_0x281375];
var _0x34c61a=_0x205321['apply'](this,arguments);
this['parent']=_0x1448c8;
return _0x34c61a;

};

}(_0x14cbf3,_0x2f4be4[_0x14cbf3])):_0x36aea3[_0x14cbf3]=_0x2f4be4[_0x14cbf3];

};
_0x4bb146['ig']['Class']['extend']=function(_0x10c3fa){
function _0x41191f(){
if(!_0x40b135){
if(this['staticInstantiate']){
var _0x578a7a=this['staticInstantiate']['apply'](this,arguments);
if(_0x578a7a)return _0x578a7a;

}for(var _0x477ee9 in this)'object'==typeof this[_0x477ee9]&&(this[_0x477ee9]=ig['copy'](this[_0x477ee9]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x563666=this['prototype'];
_0x40b135=!0x0;
var _0x5d82de=new this();
_0x40b135=!0x1;
for(var _0x460f89 in _0x10c3fa)_0x5d82de[_0x460f89]='function'==typeof _0x10c3fa[_0x460f89]&&'function'==typeof _0x563666[_0x460f89]&&_0x301e73['test'](_0x10c3fa[_0x460f89])?function(_0x233296,_0x3d3fda){
return function(){
var _0x26f9fa=this['parent'];
this['parent']=_0x563666[_0x233296];
var _0x3dcf7c=_0x3d3fda['apply'](this,arguments);
this['parent']=_0x26f9fa;
return _0x3dcf7c;

};

}(_0x460f89,_0x10c3fa[_0x460f89]):_0x10c3fa[_0x460f89];
_0x41191f['prototype']=_0x5d82de;
_0x41191f['prototype']['constructor']=_0x41191f;
_0x41191f['extend']=_0x4bb146['ig']['Class']['extend'];
_0x41191f['inject']=_0x2ff9e1;
_0x41191f['classId']=_0x5d82de['classId']=++_0x35dbfc;
return _0x41191f;

};
_0x4bb146['ImpactMixin']&&ig['merge'](ig,_0x4bb146['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x5e5e6d){
return ig['Image']['cache'][_0x5e5e6d]||null;

},'init':function(_0x3e01f4){
this['path']=_0x3e01f4;
this['load']();

},'load':function(_0x442773){
this['loaded']?_0x442773&&_0x442773(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x442773||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x5874a1){
var _0x818114=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x203521=this['width']*_0x5874a1,_0x34a171=this['height']*_0x5874a1,_0x1445c9=ig['$new']('canvas');
_0x1445c9['width']=_0x203521;
_0x1445c9['height']=_0x34a171;
for(var _0x2983f8=_0x1445c9['getContext']('2d'),_0x359284=_0x2983f8['getImageData'](0x0,0x0,_0x203521,_0x34a171),_0x3a364d=0x0;
_0x3a364d<_0x34a171;
_0x3a364d++)for(var _0x3c75c1=0x0;
_0x3c75c1<_0x203521;
_0x3c75c1++){
var _0x335c42=0x4*(Math['floor'](_0x3a364d/_0x5874a1)*this['width']+Math['floor'](_0x3c75c1/_0x5874a1)),_0x4280a5=0x4*(_0x3a364d*_0x203521+_0x3c75c1);
_0x359284['data'][_0x4280a5]=_0x818114['data'][_0x335c42];
_0x359284['data'][_0x4280a5+0x1]=_0x818114['data'][_0x335c42+0x1];
_0x359284['data'][_0x4280a5+0x2]=_0x818114['data'][_0x335c42+0x2];
_0x359284['data'][_0x4280a5+0x3]=_0x818114['data'][_0x335c42+0x3];

}_0x2983f8['putImageData'](_0x359284,0x0,0x0);
this['data']=_0x1445c9;

},'draw':function(_0x4a1a83,_0x1397d1,_0x101c12,_0x403de5,_0x41c946,_0x425614){
if(this['loaded']){
var _0xd531fc=ig['system']['scale'];
_0x41c946=(_0x41c946?_0x41c946:this['width'])*_0xd531fc;
_0x425614=(_0x425614?_0x425614:this['height'])*_0xd531fc;
ig['system']['context']['drawImage'](this['data'],_0x101c12?_0x101c12*_0xd531fc:0x0,_0x403de5?_0x403de5*_0xd531fc:0x0,_0x41c946,_0x425614,ig['system']['getDrawPos'](_0x4a1a83),ig['system']['getDrawPos'](_0x1397d1),_0x41c946,_0x425614);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x2f6b11,_0x33bd08,_0x98c9a8,_0x29a287,_0x1a5786,_0x468bf1,_0xabf1b0){
_0x1a5786=_0x1a5786?_0x1a5786:_0x29a287;
if(this['loaded']&&!(_0x29a287>this['width']||_0x1a5786>this['height'])){
var _0x2a650c=ig['system']['scale'],_0x384548=Math['floor'](_0x29a287*_0x2a650c),_0xfa36db=Math['floor'](_0x1a5786*_0x2a650c),_0xa7fe4c=_0x468bf1?-0x1:0x1,_0x4fcc1b=_0xabf1b0?-0x1:0x1;
if(_0x468bf1||_0xabf1b0)ig['system']['context']['save'](),ig['system']['context']['scale'](_0xa7fe4c,_0x4fcc1b);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x98c9a8*_0x29a287)%this['width']*_0x2a650c,Math['floor'](_0x98c9a8*_0x29a287/this['width'])*_0x1a5786*_0x2a650c,_0x384548,_0xfa36db,ig['system']['getDrawPos'](_0x2f6b11)*_0xa7fe4c-(_0x468bf1?_0x384548:0x0),ig['system']['getDrawPos'](_0x33bd08)*_0x4fcc1b-(_0xabf1b0?_0xfa36db:0x0),_0x384548,_0xfa36db);
(_0x468bf1||_0xabf1b0)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x1c4ec5 in ig['Image']['cache'])ig['Image']['cache'][_0x1c4ec5]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x2e0b53){
this['_loadMetrics'](this['data']);
this['parent'](_0x2e0b53);

},'widthForString':function(_0x8cc669){
if(-0x1!==_0x8cc669['indexOf']('\x0a')){
_0x8cc669=_0x8cc669['split']('\x0a');
for(var _0x3ceaff=0x0,_0x200868=0x0;
_0x200868<_0x8cc669['length'];
_0x200868++)_0x3ceaff=Math['max'](_0x3ceaff,this['_widthForLine'](_0x8cc669[_0x200868]));
return _0x3ceaff;

}return this['_widthForLine'](_0x8cc669);

},'_widthForLine':function(_0x111ae3){
for(var _0x41e0f9=0x0,_0x153a9e=0x0;
_0x153a9e<_0x111ae3['length'];
_0x153a9e++)_0x41e0f9+=this['widthMap'][_0x111ae3['charCodeAt'](_0x153a9e)-this['firstChar']]+this['letterSpacing'];
return _0x41e0f9;

},'heightForString':function(_0x229d33){
return _0x229d33['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x2022f9,_0x3c6e48,_0x43d195,_0x2c7dc3){
'string'!=typeof _0x2022f9&&(_0x2022f9=_0x2022f9['toString']());
if(-0x1!==_0x2022f9['indexOf']('\x0a')){
_0x2022f9=_0x2022f9['split']('\x0a');
for(var _0x7a03b7=this['height']+this['lineSpacing'],_0x3ba3b6=0x0;
_0x3ba3b6<_0x2022f9['length'];
_0x3ba3b6++)this['draw'](_0x2022f9[_0x3ba3b6],_0x3c6e48,_0x43d195+_0x3ba3b6*_0x7a03b7,_0x2c7dc3);

}else{
if(_0x2c7dc3==ig['Font']['ALIGN']['RIGHT']||_0x2c7dc3==ig['Font']['ALIGN']['CENTER'])_0x3ba3b6=this['_widthForLine'](_0x2022f9),_0x3c6e48-=_0x2c7dc3==ig['Font']['ALIGN']['CENTER']?_0x3ba3b6/0x2:_0x3ba3b6;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x3ba3b6=0x0;
_0x3ba3b6<_0x2022f9['length'];
_0x3ba3b6++)_0x2c7dc3=_0x2022f9['charCodeAt'](_0x3ba3b6),_0x3c6e48+=this['_drawChar'](_0x2c7dc3-this['firstChar'],_0x3c6e48,_0x43d195);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x2022f9['length'];

}
},'_drawChar':function(_0x370a62,_0x28ebce,_0x174626){
if(!this['loaded']||0x0>_0x370a62||_0x370a62>=this['indices']['length'])return 0x0;
var _0x2c03d9=ig['system']['scale'],_0x599f40=this['widthMap'][_0x370a62]*_0x2c03d9,_0xc67f11=(this['height']-0x2)*_0x2c03d9;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x370a62]*_0x2c03d9,0x0,_0x599f40,_0xc67f11,ig['system']['getDrawPos'](_0x28ebce),ig['system']['getDrawPos'](_0x174626),_0x599f40,_0xc67f11);
return this['widthMap'][_0x370a62]+this['letterSpacing'];

},'_loadMetrics':function(_0x27cbed){
this['height']=_0x27cbed['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x2fde09=ig['getImagePixels'](_0x27cbed,0x0,_0x27cbed['height']-0x1,_0x27cbed['width'],0x1),_0x2547ac=0x0,_0x97103a=0x0,_0x29cc9e=0x0;
_0x29cc9e<_0x27cbed['width'];
_0x29cc9e++){
var _0x2d7d67=0x4*_0x29cc9e+0x3;
0x7f<_0x2fde09['data'][_0x2d7d67]?_0x97103a++:0x80>_0x2fde09['data'][_0x2d7d67]&&_0x97103a&&(this['widthMap']['push'](_0x97103a),this['indices']['push'](_0x29cc9e-_0x97103a),_0x2547ac++,_0x97103a=0x0);

}this['widthMap']['push'](_0x97103a);
this['indices']['push'](_0x29cc9e-_0x97103a);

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
for(var _0x1fe0d8=new Audio(),_0x34becd=0x0;
_0x34becd<ig['Sound']['use']['length'];
_0x34becd++){
var _0x3c6292=ig['Sound']['use'][_0x34becd];
if(_0x1fe0d8['canPlayType'](_0x3c6292['mime'])){
this['format']=_0x3c6292;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x243eb2,_0x3ba19a,_0x11e8a4){
var _0x1630b6=ig['prefix']+_0x243eb2['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x243eb2]){
if(_0x3ba19a&&this['clips'][_0x243eb2]['length']<ig['Sound']['channels'])for(_0x3ba19a=this['clips'][_0x243eb2]['length'];
_0x3ba19a<ig['Sound']['channels'];
_0x3ba19a++){
var _0x4f8ccb=new Audio(_0x1630b6);
_0x4f8ccb['load']();
this['clips'][_0x243eb2]['push'](_0x4f8ccb);

}return this['clips'][_0x243eb2][0x0];

}var _0x23b648=new Audio(_0x1630b6);
_0x11e8a4&&(_0x23b648['addEventListener']('canplaythrough',function _0x236a4c(_0x1d2157){
_0x23b648['removeEventListener']('canplaythrough',_0x236a4c,!0x1);
_0x11e8a4(_0x243eb2,!0x0,_0x1d2157);

},!0x1),_0x23b648['addEventListener']('error',function(_0x37ea0b){
_0x11e8a4(_0x243eb2,!0x1,_0x37ea0b);

},!0x1));
_0x23b648['preload']='auto';
_0x23b648['load']();
this['clips'][_0x243eb2]=[_0x23b648];
if(_0x3ba19a)for(_0x3ba19a=0x1;
_0x3ba19a<ig['Sound']['channels'];
_0x3ba19a++)_0x4f8ccb=new Audio(_0x1630b6),_0x4f8ccb['load'](),this['clips'][_0x243eb2]['push'](_0x4f8ccb);
return _0x23b648;

},'get':function(_0x3058a5){
_0x3058a5=this['clips'][_0x3058a5];
for(var _0x52b3d7=0x0,_0x1a2193;
_0x1a2193=_0x3058a5[_0x52b3d7++];
)if(_0x1a2193['paused']||_0x1a2193['ended'])return _0x1a2193['ended']&&(_0x1a2193['currentTime']=0x0),_0x1a2193;
_0x3058a5[0x0]['pause']();
_0x3058a5[0x0]['currentTime']=0x0;
return _0x3058a5[0x0];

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

},'add':function(_0x119ebb,_0x49c4b6){
if(ig['Sound']['enabled']){
var _0x33db1b=ig['soundManager']['load'](_0x119ebb instanceof ig['Sound']?_0x119ebb['path']:_0x119ebb,!0x1);
_0x33db1b['loop']=this['_loop'];
_0x33db1b['volume']=this['_volume'];
_0x33db1b['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x33db1b);
_0x49c4b6&&(this['namedTracks'][_0x49c4b6]=_0x33db1b);
this['currentTrack']||(this['currentTrack']=_0x33db1b);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x55bca4){
if(_0x55bca4&&this['namedTracks'][_0x55bca4])_0x55bca4=this['namedTracks'][_0x55bca4],_0x55bca4!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x55bca4);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x3441d5){
this['_loop']=_0x3441d5;
for(var _0x141489 in this['tracks'])this['tracks'][_0x141489]['loop']=_0x3441d5;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x11e8cf){
this['_volume']=_0x11e8cf['limit'](0x0,0x1);
for(var _0x136046 in this['tracks'])this['tracks'][_0x136046]['volume']=this['_volume'];

},'fadeOut':function(_0x59d9f6){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x59d9f6),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0xd8a298=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0xd8a298?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0xd8a298;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x579eb1,_0x883e60){
this['path']=_0x579eb1;
this['multiChannel']=!0x1!==_0x883e60;
this['load']();

},'load':function(_0x22dd4d){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x22dd4d):ig['addResource'](this):_0x22dd4d&&_0x22dd4d(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x563b04,_0x3a695e){
this['gameClass']=_0x563b04;
this['resources']=_0x3a695e;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x1e4ee5=0x0;
_0x1e4ee5<this['resources']['length'];
_0x1e4ee5++)this['_unloaded']['push'](this['resources'][_0x1e4ee5]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x1a8ce7=0x0;
_0x1a8ce7<this['resources']['length'];
_0x1a8ce7++)this['loadResource'](this['resources'][_0x1a8ce7]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0xfc2add){
_0xfc2add['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x5dfabb,_0x4cf9b2){
if(_0x4cf9b2)this['_unloaded']['erase'](_0x5dfabb);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x5dfabb;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x44ee1c){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x44ee1c||0x0;

},'set':function(_0x239af7){
this['target']=_0x239af7||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x49bfc0=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x49bfc0;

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
var _0x4a50bd=Date['now']();
ig['Timer']['time']+=Math['min']((_0x4a50bd-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x4a50bd;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0xd40b24,_0x3fc1f8,_0x2efe52,_0x3010a7,_0x2e2920){
this['fps']=_0x3fc1f8;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0xd40b24);
this['resize'](_0x2efe52,_0x3010a7,_0x2e2920);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x2fc7bc,_0x222570,_0x17e28b){
this['width']=_0x2fc7bc;
this['height']=_0x222570;
this['scale']=_0x17e28b||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x4c7a44){
this['running']?this['newGameClass']=_0x4c7a44:this['setGameNow'](_0x4c7a44);

},'setGameNow':function(_0x5a4899){
ig['game']=new _0x5a4899();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x342d4f){
if('function'==typeof _0x342d4f['run'])this['delegate']=_0x342d4f,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this));
this['running']=!0x0;

},'clear':function(_0x41dece){
this['context']['fillStyle']=_0x41dece;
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
'AUTHENTIC':function(_0x365aac){
return Math['round'](_0x365aac)*this['scale'];

},'SMOOTH':function(_0x52b78e){
return Math['round'](_0x52b78e*this['scale']);

},'SUBPIXEL':function(_0x1a6f43){
return _0x1a6f43*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x32a1bc,_0x14cd03){
ig['setVendorAttribute'](_0x14cd03,'imageSmoothingEnabled',!0x1);
_0x32a1bc['style']['imageRendering']='-moz-crisp-edges';
_0x32a1bc['style']['imageRendering']='-o-crisp-edges';
_0x32a1bc['style']['imageRendering']='-webkit-optimize-contrast';
_0x32a1bc['style']['imageRendering']='crisp-edges';
_0x32a1bc['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x17c447,_0x498a68){
ig['setVendorAttribute'](_0x498a68,'imageSmoothingEnabled',!0x0);
_0x17c447['style']['imageRendering']='';
_0x17c447['style']['msInterpolationMode']='';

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
var _0x2a3aa0=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('wheel',_0x2a3aa0,!0x1);
ig['system']['canvas']['addEventListener']('mousewheel',_0x2a3aa0,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x2a3aa0,!0x1);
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

},'mousewheel':function(_0xac53fe){
var _0x2bfd75=this['bindings'][0x0<(_0xac53fe['wheelDelta']?_0xac53fe['wheelDelta']:-0x1*_0xac53fe['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x2bfd75&&(this['actions'][_0x2bfd75]=!0x0,this['presses'][_0x2bfd75]=!0x0,this['delayedKeyup'][_0x2bfd75]=!0x0,_0xac53fe['stopPropagation'](),_0xac53fe['preventDefault']());

},'mousemove':function(_0x439210){
var _0x32619e=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x32619e=ig['system']['scale']*(_0x32619e/ ig['system']['realWidth']),_0x137994={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x137994=ig['system']['canvas']['getBoundingClientRect']());
_0x439210=_0x439210['touches']?_0x439210['touches'][0x0]:_0x439210;
this['mouse']['x']=(_0x439210['clientX']-_0x137994['left'])/_0x32619e;
this['mouse']['y']=(_0x439210['clientY']-_0x137994['top'])/_0x32619e;

},'contextmenu':function(_0x85692){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x85692['stopPropagation'](),_0x85692['preventDefault']());

},'keydown':function(_0x4d7696){
var _0x117497=_0x4d7696['target']['tagName'];
if(!('INPUT'==_0x117497||'TEXTAREA'==_0x117497))if(_0x117497='keydown'==_0x4d7696['type']?_0x4d7696['keyCode']:0x2==_0x4d7696['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x4d7696['type']||'mousedown'==_0x4d7696['type'])&&this['mousemove'](_0x4d7696),_0x117497=this['bindings'][_0x117497])this['actions'][_0x117497]=!0x0,this['locks'][_0x117497]||(this['presses'][_0x117497]=!0x0,this['locks'][_0x117497]=!0x0),_0x4d7696['stopPropagation'](),_0x4d7696['preventDefault']();

},'keyup':function(_0x1e0216){
var _0x32e618=_0x1e0216['target']['tagName'];
if(!('INPUT'==_0x32e618||'TEXTAREA'==_0x32e618))if(_0x32e618=this['bindings']['keyup'==_0x1e0216['type']?_0x1e0216['keyCode']:0x2==_0x1e0216['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x32e618]=!0x0,_0x1e0216['stopPropagation'](),_0x1e0216['preventDefault']();

},'devicemotion':function(_0xd718dd){
this['accel']=_0xd718dd['accelerationIncludingGravity'];

},'bind':function(_0x207ba1,_0x14dd06){
0x0>_0x207ba1?this['initMouse']():0x0<_0x207ba1&&this['initKeyboard']();
this['bindings'][_0x207ba1]=_0x14dd06;

},'bindTouch':function(_0x2008ed,_0x465e6a){
var _0x5db2e9=ig['$'](_0x2008ed),_0xccd71f=this;
_0x5db2e9['addEventListener']('touchstart',function(_0x17d37e){
_0xccd71f['touchStart'](_0x17d37e,_0x465e6a);

},!0x1);
_0x5db2e9['addEventListener']('touchend',function(_0xf7dffa){
_0xccd71f['touchEnd'](_0xf7dffa,_0x465e6a);

},!0x1);
_0x5db2e9['addEventListener']('MSPointerDown',function(_0xf70ddb){
_0xccd71f['touchStart'](_0xf70ddb,_0x465e6a);

},!0x1);
_0x5db2e9['addEventListener']('MSPointerUp',function(_0x174924){
_0xccd71f['touchEnd'](_0x174924,_0x465e6a);

},!0x1);

},'unbind':function(_0x28dcb0){
this['delayedKeyup'][this['bindings'][_0x28dcb0]]=!0x0;
this['bindings'][_0x28dcb0]=null;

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

},'state':function(_0x50272e){
return this['actions'][_0x50272e];

},'pressed':function(_0xf56d6){
return this['presses'][_0xf56d6];

},'released':function(_0x29831e){
return!!this['delayedKeyup'][_0x29831e];

},'clearPressed':function(){
for(var _0x303a48 in this['delayedKeyup'])this['actions'][_0x303a48]=!0x1,this['locks'][_0x303a48]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0xe6fd9b,_0x58d937){
this['actions'][_0x58d937]=!0x0;
this['presses'][_0x58d937]=!0x0;
_0xe6fd9b['stopPropagation']();
_0xe6fd9b['preventDefault']();
return!0x1;

},'touchEnd':function(_0x2aa6e6,_0x3ac2b5){
this['delayedKeyup'][_0x3ac2b5]=!0x0;
_0x2aa6e6['stopPropagation']();
_0x2aa6e6['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x4ee8cd,_0x23b61b,_0x43a30c,_0xc54f30,_0x21742b,_0x16be5a,_0x312faa){
ig['system']=new ig['System'](_0x4ee8cd,_0x43a30c,_0xc54f30,_0x21742b,_0x16be5a||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
ig['loader']=new(_0x312faa||ig['Loader'])(_0x23b61b,ig['resources']);
ig['loader']['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x2c90c9,_0x5d6123,_0x3a4efc){
this['width']=_0x5d6123;
this['height']=_0x3a4efc;
this['image']=new ig['Image'](_0x2c90c9);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x4b4727,_0x2cc42a,_0xfac59,_0x3e6dac){
this['sheet']=_0x4b4727;
this['pivot']={
'x':_0x4b4727['width']/0x2,'y':_0x4b4727['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x2cc42a;
this['sequence']=_0xfac59;
this['stop']=!!_0x3e6dac;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x5bbf68){
this['timer']['set'](this['frameTime']*-_0x5bbf68-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x5904d3=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x5904d3/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x5904d3%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x4e0b76,_0x227ce2){
var _0x4c2362=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x4e0b76>ig['system']['width']||_0x227ce2>ig['system']['height']||(0x0>_0x4e0b76+_0x4c2362||0x0>_0x227ce2+_0x4c2362)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x4e0b76,_0x227ce2,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x4e0b76+this['pivot']['x']),ig['system']['getDrawPos'](_0x227ce2+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x343b33,_0x1b215f,_0x299302){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x343b33;
this['pos']['y']=this['last']['y']=_0x1b215f;
ig['merge'](this,_0x299302);

},'reset':function(_0x555fc8,_0x5aa8a8,_0x287146){
var _0x43bd1b=this['constructor']['prototype'];
this['pos']['x']=_0x555fc8;
this['pos']['y']=_0x5aa8a8;
this['last']['x']=_0x555fc8;
this['last']['y']=_0x5aa8a8;
this['vel']['x']=_0x43bd1b['vel']['x'];
this['vel']['y']=_0x43bd1b['vel']['y'];
this['accel']['x']=_0x43bd1b['accel']['x'];
this['accel']['y']=_0x43bd1b['accel']['y'];
this['health']=_0x43bd1b['health'];
this['_killed']=_0x43bd1b['_killed'];
this['standing']=_0x43bd1b['standing'];
this['type']=_0x43bd1b['type'];
this['checkAgainst']=_0x43bd1b['checkAgainst'];
this['collides']=_0x43bd1b['collides'];
ig['merge'](this,_0x287146);

},'addAnim':function(_0x37c21a,_0x4a7a33,_0x1d240f,_0x40ef32){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x37c21a+'\x20to.';
_0x4a7a33=new ig['Animation'](this['animSheet'],_0x4a7a33,_0x1d240f,_0x40ef32);
this['anims'][_0x37c21a]=_0x4a7a33;
this['currentAnim']||(this['currentAnim']=_0x4a7a33);
return _0x4a7a33;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x24de2a=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x24de2a);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0xe26f7e,_0x57e795,_0xcbce1,_0x57142d){
return _0x57e795?(_0xe26f7e+_0x57e795*ig['system']['tick'])['limit'](-_0x57142d,_0x57142d):_0xcbce1?(_0x57e795=_0xcbce1*ig['system']['tick'],0x0<_0xe26f7e-_0x57e795?_0xe26f7e-_0x57e795:0x0>_0xe26f7e+_0x57e795?_0xe26f7e+_0x57e795:0x0):_0xe26f7e['limit'](-_0x57142d,_0x57142d);

},'handleMovementTrace':function(_0x339d39){
this['standing']=!0x1;
_0x339d39['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x339d39['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x339d39['collision']['slope']){
var _0xa0d9b0=_0x339d39['collision']['slope'];
if(0x0<this['bounciness']){
var _0x4798d3=this['vel']['x']*_0xa0d9b0['nx']+this['vel']['y']*_0xa0d9b0['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0xa0d9b0['nx']*_0x4798d3)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0xa0d9b0['ny']*_0x4798d3)*this['bounciness'];

}else _0x4798d3=(this['vel']['x']*_0xa0d9b0['x']+this['vel']['y']*_0xa0d9b0['y'])/(_0xa0d9b0['x']*_0xa0d9b0['x']+_0xa0d9b0['y']*_0xa0d9b0['y']),this['vel']['x']=_0xa0d9b0['x']*_0x4798d3,this['vel']['y']=_0xa0d9b0['y']*_0x4798d3,_0xa0d9b0=Math['atan2'](_0xa0d9b0['x'],_0xa0d9b0['y']),_0xa0d9b0>this['slopeStanding']['min']&&_0xa0d9b0<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x339d39['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x324204){
this['health']-=_0x324204;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x34116c){
return!(this['pos']['x']>=_0x34116c['pos']['x']+_0x34116c['size']['x']||this['pos']['x']+this['size']['x']<=_0x34116c['pos']['x']||this['pos']['y']>=_0x34116c['pos']['y']+_0x34116c['size']['y']||this['pos']['y']+this['size']['y']<=_0x34116c['pos']['y']);

},'distanceTo':function(_0x201f55){
var _0x17fdb6=this['pos']['x']+this['size']['x']/0x2-(_0x201f55['pos']['x']+_0x201f55['size']['x']/0x2);
_0x201f55=this['pos']['y']+this['size']['y']/0x2-(_0x201f55['pos']['y']+_0x201f55['size']['y']/0x2);
return Math['sqrt'](_0x17fdb6*_0x17fdb6+_0x201f55*_0x201f55);

},'angleTo':function(_0x102019){
return Math['atan2'](_0x102019['pos']['y']+_0x102019['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x102019['pos']['x']+_0x102019['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x45ab6a,_0x2de9ca){
_0x45ab6a['checkAgainst']&_0x2de9ca['type']&&_0x45ab6a['check'](_0x2de9ca);
_0x2de9ca['checkAgainst']&_0x45ab6a['type']&&_0x2de9ca['check'](_0x45ab6a);
_0x45ab6a['collides']&&_0x2de9ca['collides']&&_0x45ab6a['collides']+_0x2de9ca['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x45ab6a,_0x2de9ca);

};
ig['Entity']['solveCollision']=function(_0x250419,_0x5d3030){
var _0x56640d=null;
if(_0x250419['collides']==ig['Entity']['COLLIDES']['LITE']||_0x5d3030['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x56640d=_0x250419;
else if(_0x5d3030['collides']==ig['Entity']['COLLIDES']['LITE']||_0x250419['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x56640d=_0x5d3030;
_0x250419['last']['x']+_0x250419['size']['x']>_0x5d3030['last']['x']&&_0x250419['last']['x']<_0x5d3030['last']['x']+_0x5d3030['size']['x']?(_0x250419['last']['y']<_0x5d3030['last']['y']?ig['Entity']['seperateOnYAxis'](_0x250419,_0x5d3030,_0x56640d):ig['Entity']['seperateOnYAxis'](_0x5d3030,_0x250419,_0x56640d),_0x250419['collideWith'](_0x5d3030,'y'),_0x5d3030['collideWith'](_0x250419,'y')):_0x250419['last']['y']+_0x250419['size']['y']>_0x5d3030['last']['y']&&_0x250419['last']['y']<_0x5d3030['last']['y']+_0x5d3030['size']['y']&&(_0x250419['last']['x']<_0x5d3030['last']['x']?ig['Entity']['seperateOnXAxis'](_0x250419,_0x5d3030,_0x56640d):ig['Entity']['seperateOnXAxis'](_0x5d3030,_0x250419,_0x56640d),_0x250419['collideWith'](_0x5d3030,'x'),_0x5d3030['collideWith'](_0x250419,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x108783,_0x42908d,_0xaa6a1){
var _0x360930=_0x108783['pos']['x']+_0x108783['size']['x']-_0x42908d['pos']['x'];
_0xaa6a1?(_0xaa6a1['vel']['x']=-_0xaa6a1['vel']['x']*_0xaa6a1['bounciness']+(_0x108783===_0xaa6a1?_0x42908d:_0x108783)['vel']['x'],_0x42908d=ig['game']['collisionMap']['trace'](_0xaa6a1['pos']['x'],_0xaa6a1['pos']['y'],_0xaa6a1==_0x108783?-_0x360930:_0x360930,0x0,_0xaa6a1['size']['x'],_0xaa6a1['size']['y']),_0xaa6a1['pos']['x']=_0x42908d['pos']['x']):(_0xaa6a1=(_0x108783['vel']['x']-_0x42908d['vel']['x'])/0x2,_0x108783['vel']['x']=-_0xaa6a1,_0x42908d['vel']['x']=_0xaa6a1,_0xaa6a1=ig['game']['collisionMap']['trace'](_0x108783['pos']['x'],_0x108783['pos']['y'],-_0x360930/0x2,0x0,_0x108783['size']['x'],_0x108783['size']['y']),_0x108783['pos']['x']=Math['floor'](_0xaa6a1['pos']['x']),_0x108783=ig['game']['collisionMap']['trace'](_0x42908d['pos']['x'],_0x42908d['pos']['y'],_0x360930/0x2,0x0,_0x42908d['size']['x'],_0x42908d['size']['y']),_0x42908d['pos']['x']=Math['ceil'](_0x108783['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x1a3116,_0x30d312,_0x6b8cd2){
var _0x243b93=_0x1a3116['pos']['y']+_0x1a3116['size']['y']-_0x30d312['pos']['y'];
if(_0x6b8cd2){
_0x30d312=_0x1a3116===_0x6b8cd2?_0x30d312:_0x1a3116;
_0x6b8cd2['vel']['y']=-_0x6b8cd2['vel']['y']*_0x6b8cd2['bounciness']+_0x30d312['vel']['y'];
var _0x27bbaa=0x0;
_0x6b8cd2==_0x1a3116&&Math['abs'](_0x6b8cd2['vel']['y']-_0x30d312['vel']['y'])<_0x6b8cd2['minBounceVelocity']&&(_0x6b8cd2['standing']=!0x0,_0x27bbaa=_0x30d312['vel']['x']*ig['system']['tick']);
_0x1a3116=ig['game']['collisionMap']['trace'](_0x6b8cd2['pos']['x'],_0x6b8cd2['pos']['y'],_0x27bbaa,_0x6b8cd2==_0x1a3116?-_0x243b93:_0x243b93,_0x6b8cd2['size']['x'],_0x6b8cd2['size']['y']);
_0x6b8cd2['pos']['y']=_0x1a3116['pos']['y'];
_0x6b8cd2['pos']['x']=_0x1a3116['pos']['x'];

}else ig['game']['gravity']&&(_0x30d312['standing']||0x0<_0x1a3116['vel']['y'])?(_0x6b8cd2=ig['game']['collisionMap']['trace'](_0x1a3116['pos']['x'],_0x1a3116['pos']['y'],0x0,-(_0x1a3116['pos']['y']+_0x1a3116['size']['y']-_0x30d312['pos']['y']),_0x1a3116['size']['x'],_0x1a3116['size']['y']),_0x1a3116['pos']['y']=_0x6b8cd2['pos']['y'],0x0<_0x1a3116['bounciness']&&_0x1a3116['vel']['y']>_0x1a3116['minBounceVelocity']?_0x1a3116['vel']['y']*=-_0x1a3116['bounciness']:(_0x1a3116['standing']=!0x0,_0x1a3116['vel']['y']=0x0)):(_0x6b8cd2=(_0x1a3116['vel']['y']-_0x30d312['vel']['y'])/0x2,_0x1a3116['vel']['y']=-_0x6b8cd2,_0x30d312['vel']['y']=_0x6b8cd2,_0x27bbaa=_0x30d312['vel']['x']*ig['system']['tick'],_0x6b8cd2=ig['game']['collisionMap']['trace'](_0x1a3116['pos']['x'],_0x1a3116['pos']['y'],_0x27bbaa,-_0x243b93/0x2,_0x1a3116['size']['x'],_0x1a3116['size']['y']),_0x1a3116['pos']['y']=_0x6b8cd2['pos']['y'],_0x1a3116=ig['game']['collisionMap']['trace'](_0x30d312['pos']['x'],_0x30d312['pos']['y'],0x0,_0x243b93/0x2,_0x30d312['size']['x'],_0x30d312['size']['y']),_0x30d312['pos']['y']=_0x1a3116['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x5746cf,_0x22761e){
this['tilesize']=_0x5746cf;
this['data']=_0x22761e;
this['height']=_0x22761e['length'];
this['width']=_0x22761e[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x1d889a,_0x45902a){
var _0x19155c=Math['floor'](_0x1d889a/this['tilesize']),_0x314c12=Math['floor'](_0x45902a/this['tilesize']);
return 0x0<=_0x19155c&&_0x19155c<this['width']&&0x0<=_0x314c12&&_0x314c12<this['height']?this['data'][_0x314c12][_0x19155c]:0x0;

},'setTile':function(_0x1f3884,_0x49590a,_0x234f09){
_0x1f3884=Math['floor'](_0x1f3884/this['tilesize']);
_0x49590a=Math['floor'](_0x49590a/this['tilesize']);
0x0<=_0x1f3884&&_0x1f3884<this['width']&&0x0<=_0x49590a&&_0x49590a<this['height']&&(this['data'][_0x49590a][_0x1f3884]=_0x234f09);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x38ea3e,_0x287ccb,_0x510fbb){
this['parent'](_0x38ea3e,_0x287ccb);
this['tiledef']=_0x510fbb||ig['CollisionMap']['defaultTileDef'];
for(var _0x57592c in this['tiledef'])_0x57592c|0x0>this['lastSlope']&&(this['lastSlope']=_0x57592c|0x0);

},'trace':function(_0x8072b4,_0x74f2fb,_0x5dc34d,_0x5cf780,_0x5952c3,_0x3bc46d){
var _0x19c95f={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x8072b4,'y':_0x74f2fb
},'tile':{
'x':0x0,'y':0x0
}
},_0x257237=Math['ceil'](Math['max'](Math['abs'](_0x5dc34d),Math['abs'](_0x5cf780))/this['tilesize']);
if(0x1<_0x257237)for(var _0x34ecf9=_0x5dc34d/_0x257237,_0x1a11e4=_0x5cf780/_0x257237,_0x3d9dfa=0x0;
_0x3d9dfa<_0x257237&&(_0x34ecf9||_0x1a11e4)&&!(this['_traceStep'](_0x19c95f,_0x8072b4,_0x74f2fb,_0x34ecf9,_0x1a11e4,_0x5952c3,_0x3bc46d,_0x5dc34d,_0x5cf780,_0x3d9dfa),_0x8072b4=_0x19c95f['pos']['x'],_0x74f2fb=_0x19c95f['pos']['y'],_0x19c95f['collision']['x']&&(_0x5dc34d=_0x34ecf9=0x0),_0x19c95f['collision']['y']&&(_0x5cf780=_0x1a11e4=0x0),_0x19c95f['collision']['slope']);
_0x3d9dfa++);
else this['_traceStep'](_0x19c95f,_0x8072b4,_0x74f2fb,_0x5dc34d,_0x5cf780,_0x5952c3,_0x3bc46d,_0x5dc34d,_0x5cf780,0x0);
return _0x19c95f;

},'_traceStep':function(_0x352e9d,_0x2c96d8,_0x21d0c1,_0x2488c9,_0x4a425b,_0x4ddb61,_0xb376d,_0x33739d,_0xa81521,_0x2e7b0f){
_0x352e9d['pos']['x']+=_0x2488c9;
_0x352e9d['pos']['y']+=_0x4a425b;
var _0x331900=0x0;
if(_0x2488c9){
var _0x191694=0x0<_0x2488c9?_0x4ddb61:0x0,_0x259ba0=0x0>_0x2488c9?this['tilesize']:0x0,_0x331900=Math['max'](Math['floor'](_0x21d0c1/this['tilesize']),0x0),_0x19ea66=Math['min'](Math['ceil']((_0x21d0c1+_0xb376d)/this['tilesize']),this['height']);
_0x2488c9=Math['floor']((_0x352e9d['pos']['x']+_0x191694)/this['tilesize']);
var _0x1c4868=Math['floor']((_0x2c96d8+_0x191694)/this['tilesize']);
if(0x0<_0x2e7b0f||_0x2488c9==_0x1c4868||0x0>_0x1c4868||_0x1c4868>=this['width'])_0x1c4868=-0x1;
if(0x0<=_0x2488c9&&_0x2488c9<this['width'])for(var _0x5c89d9=_0x331900;
_0x5c89d9<_0x19ea66&&!(-0x1!=_0x1c4868&&(_0x331900=this['data'][_0x5c89d9][_0x1c4868],0x1<_0x331900&&_0x331900<=this['lastSlope']&&this['_checkTileDef'](_0x352e9d,_0x331900,_0x2c96d8,_0x21d0c1,_0x33739d,_0xa81521,_0x4ddb61,_0xb376d,_0x1c4868,_0x5c89d9)));
_0x5c89d9++)if(_0x331900=this['data'][_0x5c89d9][_0x2488c9],0x1==_0x331900||_0x331900>this['lastSlope']||0x1<_0x331900&&this['_checkTileDef'](_0x352e9d,_0x331900,_0x2c96d8,_0x21d0c1,_0x33739d,_0xa81521,_0x4ddb61,_0xb376d,_0x2488c9,_0x5c89d9)){
if(0x1<_0x331900&&_0x331900<=this['lastSlope']&&_0x352e9d['collision']['slope'])break;
_0x352e9d['collision']['x']=!0x0;
_0x352e9d['tile']['x']=_0x331900;
_0x2c96d8=_0x352e9d['pos']['x']=_0x2488c9*this['tilesize']-_0x191694+_0x259ba0;
_0x33739d=0x0;
break;

}
}if(_0x4a425b){
_0x191694=0x0<_0x4a425b?_0xb376d:0x0;
_0x4a425b=0x0>_0x4a425b?this['tilesize']:0x0;
_0x331900=Math['max'](Math['floor'](_0x352e9d['pos']['x']/this['tilesize']),0x0);
_0x259ba0=Math['min'](Math['ceil']((_0x352e9d['pos']['x']+_0x4ddb61)/this['tilesize']),this['width']);
_0x5c89d9=Math['floor']((_0x352e9d['pos']['y']+_0x191694)/this['tilesize']);
_0x19ea66=Math['floor']((_0x21d0c1+_0x191694)/this['tilesize']);
if(0x0<_0x2e7b0f||_0x5c89d9==_0x19ea66||0x0>_0x19ea66||_0x19ea66>=this['height'])_0x19ea66=-0x1;
if(0x0<=_0x5c89d9&&_0x5c89d9<this['height'])for(_0x2488c9=_0x331900;
_0x2488c9<_0x259ba0&&!(-0x1!=_0x19ea66&&(_0x331900=this['data'][_0x19ea66][_0x2488c9],0x1<_0x331900&&_0x331900<=this['lastSlope']&&this['_checkTileDef'](_0x352e9d,_0x331900,_0x2c96d8,_0x21d0c1,_0x33739d,_0xa81521,_0x4ddb61,_0xb376d,_0x2488c9,_0x19ea66)));
_0x2488c9++)if(_0x331900=this['data'][_0x5c89d9][_0x2488c9],0x1==_0x331900||_0x331900>this['lastSlope']||0x1<_0x331900&&this['_checkTileDef'](_0x352e9d,_0x331900,_0x2c96d8,_0x21d0c1,_0x33739d,_0xa81521,_0x4ddb61,_0xb376d,_0x2488c9,_0x5c89d9)){
if(0x1<_0x331900&&_0x331900<=this['lastSlope']&&_0x352e9d['collision']['slope'])break;
_0x352e9d['collision']['y']=!0x0;
_0x352e9d['tile']['y']=_0x331900;
_0x352e9d['pos']['y']=_0x5c89d9*this['tilesize']-_0x191694+_0x4a425b;
break;

}
}
},'_checkTileDef':function(_0x342005,_0x3b0700,_0x576d20,_0x3bb011,_0x4b0f46,_0x3156dc,_0x3a9945,_0x333838,_0x5dbbbd,_0x1b2f2d){
var _0x294c4f=this['tiledef'][_0x3b0700];
if(!_0x294c4f)return!0x1;
_0x3b0700=(_0x294c4f[0x2]-_0x294c4f[0x0])*this['tilesize'];
var _0x336774=(_0x294c4f[0x3]-_0x294c4f[0x1])*this['tilesize'],_0x3d2230=_0x294c4f[0x4];
_0x3a9945=_0x576d20+_0x4b0f46+(0x0>_0x336774?_0x3a9945:0x0)-(_0x5dbbbd+_0x294c4f[0x0])*this['tilesize'];
_0x333838=_0x3bb011+_0x3156dc+(0x0<_0x3b0700?_0x333838:0x0)-(_0x1b2f2d+_0x294c4f[0x1])*this['tilesize'];
if(0x0<_0x3b0700*_0x333838-_0x336774*_0x3a9945){
if(0x0>_0x4b0f46*-_0x336774+_0x3156dc*_0x3b0700)return _0x3d2230;
_0x5dbbbd=Math['sqrt'](_0x3b0700*_0x3b0700+_0x336774*_0x336774);
_0x1b2f2d=_0x336774/_0x5dbbbd;
_0x5dbbbd=-_0x3b0700/_0x5dbbbd;
var _0x31a8bb=_0x3a9945*_0x1b2f2d+_0x333838*_0x5dbbbd,_0x294c4f=_0x1b2f2d*_0x31a8bb,_0x31a8bb=_0x5dbbbd*_0x31a8bb;
if(_0x294c4f*_0x294c4f+_0x31a8bb*_0x31a8bb>=_0x4b0f46*_0x4b0f46+_0x3156dc*_0x3156dc)return _0x3d2230||0.5>_0x3b0700*(_0x333838-_0x3156dc)-_0x336774*(_0x3a9945-_0x4b0f46);
_0x342005['pos']['x']=_0x576d20+_0x4b0f46-_0x294c4f;
_0x342005['pos']['y']=_0x3bb011+_0x3156dc-_0x31a8bb;
_0x342005['collision']['slope']={
'x':_0x3b0700,'y':_0x336774,'nx':_0x1b2f2d,'ny':_0x5dbbbd
};
return!0x0;

}return!0x1;

}
});
var _0xa422e3=0x1/0x3,_0x32c467=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x32c467,!0x0],6:[0x0,_0x32c467,0x1,_0xa422e3,!0x0],7:[0x0,_0xa422e3,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x32c467,0x1,0x1,0x0,!0x0],43:[_0xa422e3,0x1,_0x32c467,0x0,!0x0],54:[0x0,0x1,_0xa422e3,0x0,!0x0],27:[0x0,0x0,0x1,_0xa422e3,!0x0],28:[0x0,_0xa422e3,0x1,_0x32c467,!0x0],29:[0x0,_0x32c467,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0xa422e3,0x1,!0x0],44:[_0xa422e3,0x0,_0x32c467,0x1,!0x0],55:[_0x32c467,0x0,0x1,0x1,!0x0],16:[0x1,_0xa422e3,0x0,0x0,!0x0],17:[0x1,_0x32c467,0x0,_0xa422e3,!0x0],18:[0x1,0x1,0x0,_0x32c467,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0xa422e3,0x1,0x0,0x0,!0x0],41:[_0x32c467,0x1,_0xa422e3,0x0,!0x0],52:[0x1,0x1,_0x32c467,0x0,!0x0],38:[0x1,_0x32c467,0x0,0x1,!0x0],39:[0x1,_0xa422e3,0x0,_0x32c467,!0x0],40:[0x1,0x0,0x0,_0xa422e3,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x32c467,0x1,!0x0],42:[_0x32c467,0x0,_0xa422e3,0x1,!0x0],53:[_0xa422e3,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x531cef,_0xc1289,_0x4b4138,_0x5300fc){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x531cef+_0x4b4138,'y':_0xc1289+_0x5300fc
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

},'init':function(_0x466823,_0x1892d3,_0x660c9){
this['parent'](_0x466823,_0x1892d3);
this['setTileset'](_0x660c9);

},'setTileset':function(_0x187285){
this['tilesetName']=_0x187285 instanceof ig['Image']?_0x187285['path']:_0x187285;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0xa61268,_0xd4226f){
this['scroll']['x']=_0xa61268/this['distance'];
this['scroll']['y']=_0xd4226f/this['distance'];

},'preRenderMapToChunks':function(){
var _0x2b67f9=this['width']*this['tilesize']*ig['system']['scale'],_0x31d58a=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x2b67f9,_0x31d58a),this['chunkSize']);
var _0x407ae4=Math['ceil'](_0x2b67f9/this['chunkSize']),_0x577d23=Math['ceil'](_0x31d58a/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x42fe10=0x0;
_0x42fe10<_0x577d23;
_0x42fe10++){
this['preRenderedChunks'][_0x42fe10]=[];
for(var _0x176585=0x0;
_0x176585<_0x407ae4;
_0x176585++)this['preRenderedChunks'][_0x42fe10][_0x176585]=this['preRenderChunk'](_0x176585,_0x42fe10,_0x176585==_0x407ae4-0x1?_0x2b67f9-_0x176585*this['chunkSize']:this['chunkSize'],_0x42fe10==_0x577d23-0x1?_0x31d58a-_0x42fe10*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x521958,_0x53e1fd,_0x3edd2a,_0x31bff1){
var _0x26e65c=_0x3edd2a/this['tilesize']/ ig['system']['scale']+0x1,_0x3ba35b=_0x31bff1/this['tilesize']/ ig['system']['scale']+0x1,_0x18dd86=_0x521958*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x12b0e3=_0x53e1fd*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x521958=Math['floor'](_0x521958*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x53e1fd=Math['floor'](_0x53e1fd*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x39df36=ig['$new']('canvas');
_0x39df36['width']=_0x3edd2a;
_0x39df36['height']=_0x31bff1;
_0x39df36['retinaResolutionEnabled']=!0x1;
_0x31bff1=_0x39df36['getContext']('2d');
ig['System']['scaleMode'](_0x39df36,_0x31bff1);
_0x3edd2a=ig['system']['context'];
ig['system']['context']=_0x31bff1;
for(_0x31bff1=0x0;
_0x31bff1<_0x26e65c;
_0x31bff1++)for(var _0x41909b=0x0;
_0x41909b<_0x3ba35b;
_0x41909b++)if(_0x31bff1+_0x521958<this['width']&&_0x41909b+_0x53e1fd<this['height']){
var _0x44c9e1=this['data'][_0x41909b+_0x53e1fd][_0x31bff1+_0x521958];
_0x44c9e1&&this['tiles']['drawTile'](_0x31bff1*this['tilesize']-_0x18dd86,_0x41909b*this['tilesize']-_0x12b0e3,_0x44c9e1-0x1,this['tilesize']);

}ig['system']['context']=_0x3edd2a;
return _0x39df36;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x26560e=ig['system']['getDrawPos'](this['scroll']['x']),_0x120ac4=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x3cc0c0=this['width']*this['tilesize']*ig['system']['scale'],_0x26560e=(_0x26560e%_0x3cc0c0+_0x3cc0c0)%_0x3cc0c0,_0x3cc0c0=this['height']*this['tilesize']*ig['system']['scale'],_0x120ac4=(_0x120ac4%_0x3cc0c0+_0x3cc0c0)%_0x3cc0c0;
var _0x3cc0c0=Math['max'](Math['floor'](_0x26560e/this['chunkSize']),0x0),_0x5b99b7=Math['max'](Math['floor'](_0x120ac4/this['chunkSize']),0x0),_0x5987d7=Math['ceil']((_0x26560e+ig['system']['realWidth'])/this['chunkSize']),_0x2a36ba=Math['ceil']((_0x120ac4+ig['system']['realHeight'])/this['chunkSize']),_0x23fa15=this['preRenderedChunks'][0x0]['length'],_0x32b9f8=this['preRenderedChunks']['length'];
this['repeat']||(_0x5987d7=Math['min'](_0x5987d7,_0x23fa15),_0x2a36ba=Math['min'](_0x2a36ba,_0x32b9f8));
for(var _0x33cec6=0x0;
_0x5b99b7<_0x2a36ba;
_0x5b99b7++){
for(var _0x6348eb=0x0,_0x4f65c9=_0x3cc0c0;
_0x4f65c9<_0x5987d7;
_0x4f65c9++){
var _0x40dd70=this['preRenderedChunks'][_0x5b99b7%_0x32b9f8][_0x4f65c9%_0x23fa15],_0x39991b=-_0x26560e+_0x4f65c9*this['chunkSize']-_0x6348eb,_0x209b4a=-_0x120ac4+_0x5b99b7*this['chunkSize']-_0x33cec6;
ig['system']['context']['drawImage'](_0x40dd70,_0x39991b,_0x209b4a);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x39991b,_0x209b4a,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x40dd70['width']<this['chunkSize']&&_0x39991b+_0x40dd70['width']<ig['system']['realWidth']&&(_0x6348eb+=this['chunkSize']-_0x40dd70['width'],_0x5987d7++);

}this['repeat']&&_0x40dd70['height']<this['chunkSize']&&_0x209b4a+_0x40dd70['height']<ig['system']['realHeight']&&(_0x33cec6+=this['chunkSize']-_0x40dd70['height'],_0x2a36ba++);

}
},'drawTiled':function(){
for(var _0x431346=0x0,_0x539191=null,_0x286c65=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x124437=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x2d2fcb=this['scroll']['x']%this['tilesize'],_0x480cae=this['scroll']['y']%this['tilesize'],_0x4562f2=-_0x2d2fcb-this['tilesize'],_0x2d2fcb=ig['system']['width']+this['tilesize']-_0x2d2fcb,_0x3e0984=ig['system']['height']+this['tilesize']-_0x480cae,_0x2a4ec5=-0x1,_0x480cae=-_0x480cae-this['tilesize'];
_0x480cae<_0x3e0984;
_0x2a4ec5++,_0x480cae+=this['tilesize']){
var _0x36ac75=_0x2a4ec5+_0x124437;
if(_0x36ac75>=this['height']||0x0>_0x36ac75){
if(!this['repeat'])continue;
_0x36ac75=(_0x36ac75%this['height']+this['height'])%this['height'];

}for(var _0x4b1c9a=-0x1,_0x2d2ade=_0x4562f2;
_0x2d2ade<_0x2d2fcb;
_0x4b1c9a++,_0x2d2ade+=this['tilesize']){
_0x431346=_0x4b1c9a+_0x286c65;
if(_0x431346>=this['width']||0x0>_0x431346){
if(!this['repeat'])continue;
_0x431346=(_0x431346%this['width']+this['width'])%this['width'];

}if(_0x431346=this['data'][_0x36ac75][_0x431346])(_0x539191=this['anims'][_0x431346-0x1])?_0x539191['draw'](_0x2d2ade,_0x480cae):this['tiles']['drawTile'](_0x2d2ade,_0x480cae,_0x431346-0x1,this['tilesize']);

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

},'loadLevel':function(_0x4c40f2){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x32ae6a=0x0;
_0x32ae6a<_0x4c40f2['entities']['length'];
_0x32ae6a++){
var _0x2a78bc=_0x4c40f2['entities'][_0x32ae6a];
this['spawnEntity'](_0x2a78bc['type'],_0x2a78bc['x'],_0x2a78bc['y'],_0x2a78bc['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x32ae6a=0x0;
_0x32ae6a<_0x4c40f2['layer']['length'];
_0x32ae6a++)if(_0x2a78bc=_0x4c40f2['layer'][_0x32ae6a],'collision'==_0x2a78bc['name'])this['collisionMap']=new ig['CollisionMap'](_0x2a78bc['tilesize'],_0x2a78bc['data']);
else{
var _0x3b9604=new ig['BackgroundMap'](_0x2a78bc['tilesize'],_0x2a78bc['data'],_0x2a78bc['tilesetName']);
_0x3b9604['anims']=this['backgroundAnims'][_0x2a78bc['tilesetName']]||{

};
_0x3b9604['repeat']=_0x2a78bc['repeat'];
_0x3b9604['distance']=_0x2a78bc['distance'];
_0x3b9604['foreground']=!!_0x2a78bc['foreground'];
_0x3b9604['preRender']=!!_0x2a78bc['preRender'];
_0x3b9604['name']=_0x2a78bc['name'];
this['backgroundMaps']['push'](_0x3b9604);

}for(_0x32ae6a=0x0;
_0x32ae6a<this['entities']['length'];
_0x32ae6a++)this['entities'][_0x32ae6a]['ready']();

},'loadLevelDeferred':function(_0x522a74){
this['_levelToLoad']=_0x522a74;

},'getMapByName':function(_0x137744){
if('collision'==_0x137744)return this['collisionMap'];
for(var _0x466394=0x0;
_0x466394<this['backgroundMaps']['length'];
_0x466394++)if(this['backgroundMaps'][_0x466394]['name']==_0x137744)return this['backgroundMaps'][_0x466394];
return null;

},'getEntityByName':function(_0x4ce275){
return this['namedEntities'][_0x4ce275];

},'getEntitiesByType':function(_0x2f8fbe){
_0x2f8fbe='string'===typeof _0x2f8fbe?ig['global'][_0x2f8fbe]:_0x2f8fbe;
for(var _0x1a2147=[],_0x4b61bd=0x0;
_0x4b61bd<this['entities']['length'];
_0x4b61bd++){
var _0x448747=this['entities'][_0x4b61bd];
_0x448747 instanceof _0x2f8fbe&&!_0x448747['_killed']&&_0x1a2147['push'](_0x448747);

}return _0x1a2147;

},'spawnEntity':function(_0x14c4d2,_0x38698b,_0x39ad94,_0xfdb27e){
var _0x307de4='string'===typeof _0x14c4d2?ig['global'][_0x14c4d2]:_0x14c4d2;
if(!_0x307de4)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x14c4d2;
_0x14c4d2=new _0x307de4(_0x38698b,_0x39ad94,_0xfdb27e||{

});
this['entities']['push'](_0x14c4d2);
_0x14c4d2['name']&&(this['namedEntities'][_0x14c4d2['name']]=_0x14c4d2);
return _0x14c4d2;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x36fa8f){
_0x36fa8f['name']&&delete this['namedEntities'][_0x36fa8f['name']];
_0x36fa8f['_killed']=!0x0;
_0x36fa8f['type']=ig['Entity']['TYPE']['NONE'];
_0x36fa8f['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x36fa8f['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x36fa8f);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x1d8b1c=0x0;
_0x1d8b1c<this['_deferredKill']['length'];
_0x1d8b1c++)this['_deferredKill'][_0x1d8b1c]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x1d8b1c]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x1f6344 in this['backgroundAnims']){
var _0x1d8b1c=this['backgroundAnims'][_0x1f6344],_0x4eb1b2;
for(_0x4eb1b2 in _0x1d8b1c)_0x1d8b1c[_0x4eb1b2]['update']();

}
},'updateEntities':function(){
for(var _0x2122b9=0x0;
_0x2122b9<this['entities']['length'];
_0x2122b9++){
var _0x242f92=this['entities'][_0x2122b9];
_0x242f92['_killed']||_0x242f92['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x416a02;
for(_0x416a02=0x0;
_0x416a02<this['backgroundMaps']['length'];
_0x416a02++){
var _0x3d95db=this['backgroundMaps'][_0x416a02];
if(_0x3d95db['foreground'])break;
_0x3d95db['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x3d95db['draw']();

}this['drawEntities']();
for(_0x416a02;
_0x416a02<this['backgroundMaps']['length'];
_0x416a02++)_0x3d95db=this['backgroundMaps'][_0x416a02],_0x3d95db['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x3d95db['draw']();

},'drawEntities':function(){
for(var _0x1a89e3=0x0;
_0x1a89e3<this['entities']['length'];
_0x1a89e3++)this['entities'][_0x1a89e3]['draw']();

},'checkEntities':function(){
for(var _0x153f8c={

},_0x5ef9f8=0x0;
_0x5ef9f8<this['entities']['length'];
_0x5ef9f8++){
var _0x3f66be=this['entities'][_0x5ef9f8];
if(!(_0x3f66be['type']==ig['Entity']['TYPE']['NONE']&&_0x3f66be['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x3f66be['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x3dd353={

},_0x5be703=Math['floor'](_0x3f66be['pos']['y']/this['cellSize']),_0x150984=Math['floor']((_0x3f66be['pos']['x']+_0x3f66be['size']['x'])/this['cellSize'])+0x1,_0x1e8df1=Math['floor']((_0x3f66be['pos']['y']+_0x3f66be['size']['y'])/this['cellSize'])+0x1,_0xf65349=Math['floor'](_0x3f66be['pos']['x']/this['cellSize']);
_0xf65349<_0x150984;
_0xf65349++)for(var _0x12ddd0=_0x5be703;
_0x12ddd0<_0x1e8df1;
_0x12ddd0++)if(_0x153f8c[_0xf65349])if(_0x153f8c[_0xf65349][_0x12ddd0]){
for(var _0x52a3ed=_0x153f8c[_0xf65349][_0x12ddd0],_0x5cdb99=0x0;
_0x5cdb99<_0x52a3ed['length'];
_0x5cdb99++)_0x3f66be['touches'](_0x52a3ed[_0x5cdb99])&&!_0x3dd353[_0x52a3ed[_0x5cdb99]['id']]&&(_0x3dd353[_0x52a3ed[_0x5cdb99]['id']]=!0x0,ig['Entity']['checkPair'](_0x3f66be,_0x52a3ed[_0x5cdb99]));
_0x52a3ed['push'](_0x3f66be);

}else _0x153f8c[_0xf65349][_0x12ddd0]=[_0x3f66be];
else _0x153f8c[_0xf65349]={

},_0x153f8c[_0xf65349][_0x12ddd0]=[_0x3f66be];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x354582,_0x4d9529){
return _0x354582['zIndex']-_0x4d9529['zIndex'];

},'POS_X':function(_0x568a73,_0x5a84ce){
return _0x568a73['pos']['x']+_0x568a73['size']['x']-(_0x5a84ce['pos']['x']+_0x5a84ce['size']['x']);

},'POS_Y':function(_0x4e6b0f,_0x5367ed){
return _0x4e6b0f['pos']['y']+_0x4e6b0f['size']['y']-(_0x5367ed['pos']['y']+_0x5367ed['size']['y']);

}
};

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

},'isSet':function(_0x1740f3){
return null!==this['get'](_0x1740f3);

},'initUnset':function(_0x42fa49,_0x460142){
null===this['get'](_0x42fa49)&&this['set'](_0x42fa49,_0x460142);

},'get':function(_0x1b2d35){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x1b2d35));

}catch(_0x3584b7){
return window['localStorage']['getItem'](_0x1b2d35);

}
},'getInt':function(_0x1aeaf1){
return~~this['get'](_0x1aeaf1);

},'getFloat':function(_0x26086a){
return parseFloat(this['get'](_0x26086a));

},'getBool':function(_0x1c6a18){
return!!this['get'](_0x1c6a18);

},'key':function(_0x2b4370){
return this['isCapable']()?window['localStorage']['key'](_0x2b4370):null;

},'set':function(_0x1222e6,_0xf23d15){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x1222e6,JSON['stringify'](_0xf23d15));

}catch(_0x455eca){
console['log'](_0x455eca);

}
},'setHighest':function(_0x322db1,_0x4a2585){
_0x4a2585>this['getFloat'](_0x322db1)&&this['set'](_0x322db1,_0x4a2585);

},'remove':function(_0x2153fa){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x2153fa);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x2623a0,_0x165e47){
this['x']=_0x2623a0||0x0;
this['y']=_0x165e47||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x130d78){
typeof _0x130d78===this['valType']&&(this['y']=_0x130d78);
return this['y'];

},'col':function(_0x2e7a70){
typeof _0x2e7a70===this['valType']&&(this['x']=_0x2e7a70);
return this['x'];

},'add':function(_0x1d00cf){
_0x1d00cf instanceof Vector2?(this['x']+=_0x1d00cf['x'],this['y']+=_0x1d00cf['y']):(this['x']+=_0x1d00cf,this['y']+=_0x1d00cf);
return this;

},'sub':function(_0x242eb3){
_0x242eb3 instanceof Vector2?(this['x']-=_0x242eb3['x'],this['y']-=_0x242eb3['y']):(this['x']-=_0x242eb3,this['y']-=_0x242eb3);
return this;

},'mul':function(_0x4b6f3b){
_0x4b6f3b instanceof Vector2?(this['x']*=_0x4b6f3b['x'],this['y']*=_0x4b6f3b['y']):(this['x']*=_0x4b6f3b,this['y']*=_0x4b6f3b);
return this;

},'div':function(_0x2ba9b5){
_0x2ba9b5 instanceof Vector2?(0x0!=_0x2ba9b5['x']&&(this['x']/=_0x2ba9b5['x']),0x0!=_0x2ba9b5['y']&&(this['y']/=_0x2ba9b5['y'])):0x0!=_0x2ba9b5&&(this['x']/=_0x2ba9b5,this['y']/=_0x2ba9b5);
return this;

},'equals':function(_0x3486d8){
return this['x']==_0x3486d8['x']&&this['y']==_0x3486d8['y'];

},'dot':function(_0x33812c){
return this['x']*_0x33812c['x']+this['y']*_0x33812c['y'];

},'cross':function(_0x5cf6f7){
return this['x']*_0x5cf6f7['y']-this['y']*_0x5cf6f7['x'];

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

},'angleTo':function(_0x2c9bb7){
return Math['acos'](this['dot'](_0x2c9bb7)/(this['length']()*_0x2c9bb7['length']()));

},'toArray':function(_0x5d3e3d){
return[this['x'],this['y']]['slice'](0x0,_0x5d3e3d||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x35ead5,_0x45d82a){
this['x']=_0x35ead5;
this['y']=_0x45d82a;
return this;

},'unit':function(){
var _0x44f655=this['length']();
if(0x0<_0x44f655)return new Vector2(this['x']/_0x44f655,this['y']/_0x44f655);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x845793=this['x'];
this['x']=-this['y'];
this['y']=_0x845793;
return this;

},'turnLeft':function(){
var _0xe2d968=this['x'];
this['x']=this['y'];
this['y']=-_0xe2d968;
return this;

},'rotate':function(_0x44aa8d){
var _0x35b6c1=this['clone']();
this['x']=_0x35b6c1['x']*Math['cos'](_0x44aa8d)-_0x35b6c1['y']*Math['sin'](_0x44aa8d);
this['y']=_0x35b6c1['x']*Math['sin'](_0x44aa8d)+_0x35b6c1['y']*Math['cos'](_0x44aa8d);
return this;

}
};
Vector2['negative']=function(_0x329606){
return new Vector2(-_0x329606['x'],-_0x329606['y']);

};
Vector2['add']=function(_0x138738,_0x464026){
return _0x464026 instanceof Vector2?new Vector2(_0x138738['x']+_0x464026['x'],_0x138738['y']+_0x464026['y']):new Vector2(_0x138738['x']+v,_0x138738['y']+v);

};
Vector2['subtract']=function(_0x55a367,_0x36cb7c){
return _0x36cb7c instanceof Vector2?new Vector2(_0x55a367['x']-_0x36cb7c['x'],_0x55a367['y']-_0x36cb7c['y']):new Vector2(_0x55a367['x']-v,_0x55a367['y']-v);

};
Vector2['multiply']=function(_0x58ab1e,_0x2827e0){
return _0x2827e0 instanceof Vector2?new Vector2(_0x58ab1e['x']*_0x2827e0['x'],_0x58ab1e['y']*_0x2827e0['y']):new Vector2(_0x58ab1e['x']*v,_0x58ab1e['y']*v);

};
Vector2['divide']=function(_0x2727d4,_0x364f66){
return _0x364f66 instanceof Vector2?new Vector2(_0x2727d4['x']/_0x364f66['x'],_0x2727d4['y']/_0x364f66['y']):new Vector2(_0x2727d4['x']/v,_0x2727d4['y']/v);

};
Vector2['equals']=function(_0x455d33,_0xeaead8){
return _0x455d33['x']==_0xeaead8['x']&&_0x455d33['y']==_0xeaead8['y'];

};
Vector2['dot']=function(_0x29d76d,_0x139feb){
return _0x29d76d['x']*_0x139feb['x']+_0x29d76d['y']*_0x139feb['y'];

};
Vector2['cross']=function(_0xcf7560,_0x16b489){
return _0xcf7560['x']*_0x16b489['y']-_0xcf7560['y']*_0x16b489['x'];

};

});
ig['baked']=!0x0;
ig['module']('plugins.io.mouse')['requires']('plugins.data.vector')['defines'](function(){
Mouse=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'bindings':{
'click':[ig['KEY']['MOUSE1']]
},'init':function(){
ig['input']['initMouse']();
for(var _0x3ae288 in this['bindings']){
this[_0x3ae288]=_0x3ae288;
for(var _0x383589=0x0;
_0x383589<this['bindings'][_0x3ae288]['length'];
_0x383589++)ig['input']['bind'](this['bindings'][_0x3ae288][_0x383589],_0x3ae288);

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
for(var _0x39cc80 in this['bindings']){
this[_0x39cc80]=_0x39cc80;
for(var _0x1ed31c=0x0;
_0x1ed31c<this['bindings'][_0x39cc80]['length'];
_0x1ed31c++)ig['input']['bind'](this['bindings'][_0x39cc80][_0x1ed31c],_0x39cc80);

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
var _0x24be76=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x24be76&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x24be76;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x1104cb){
return'object'==typeof _0x1104cb?_0x1104cb['pressed']:0x1==_0x1104cb;

},'buttonDown':function(_0x66959a){
if(_0x66959a=this['bindings'][_0x66959a])this['states'][_0x66959a]=!0x0,this['downLocks'][_0x66959a]||(this['presses'][_0x66959a]=!0x0,this['downLocks'][_0x66959a]=!0x0);

},'buttonUp':function(_0x2988c4){
if((_0x2988c4=this['bindings'][_0x2988c4])&&this['downLocks'][_0x2988c4]&&!this['upLocks'][_0x2988c4])this['states'][_0x2988c4]=!0x1,this['releases'][_0x2988c4]=!0x0,this['upLocks'][_0x2988c4]=!0x0;

},'clearPressed':function(){
for(var _0x4dabbc in this['releases'])this['states'][_0x4dabbc]=!0x1,this['downLocks'][_0x4dabbc]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x359a37,_0x154512){
this['bindings'][_0x359a37]=_0x154512;

},'unbind':function(_0x56f6cd){
this['releases'][this['bindings'][_0x56f6cd]]=!0x0;
this['bindings'][_0x56f6cd]=null;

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

},'state':function(_0x1d145c){
return this['states'][_0x1d145c];

},'pressed':function(_0x2efb3d){
return this['presses'][_0x2efb3d];

},'released':function(_0x202fb7){
return this['releases'][_0x202fb7];

},'clamp':function(_0x344d88,_0x15cd45,_0x208fd8){
return _0x344d88<_0x15cd45?_0x15cd45:_0x344d88>_0x208fd8?_0x208fd8:_0x344d88;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x4b2414 in this['bindings']){
for(var _0x4c43ea=!0x1,_0x30800f=0x0;
_0x30800f<this['list']['length'];
_0x30800f++){
var _0x12bfb2=this['list'][_0x30800f];
if(_0x12bfb2&&_0x12bfb2['buttons']&&this['buttonPressed'](_0x12bfb2['buttons'][_0x4b2414])){
_0x4c43ea=!0x0;
break;

}
}_0x4c43ea?this['buttonDown'](_0x4b2414):this['buttonUp'](_0x4b2414);

}for(_0x30800f=0x0;
_0x30800f<this['list']['length'];
_0x30800f++)if((_0x12bfb2=this['list'][_0x30800f])&&_0x12bfb2['axes']){
_0x4b2414=_0x12bfb2['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x4c43ea=_0x12bfb2['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x2a8341=_0x12bfb2['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x12bfb2=_0x12bfb2['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x4b2414)?0x0:_0x4b2414;
this['leftStick']['y']+=isNaN(_0x4c43ea)?0x0:_0x4c43ea;
this['rightStick']['x']+=isNaN(_0x2a8341)?0x0:_0x2a8341;
this['rightStick']['y']+=isNaN(_0x12bfb2)?0x0:_0x12bfb2;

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
for(var _0xb214c4 in this['bindings'])for(var _0x4f049a=0x0;
_0x4f049a<this['bindings'][_0xb214c4]['length'];
_0x4f049a++)ig['gamepadInput']['bind'](this['bindings'][_0xb214c4][_0x4f049a],_0xb214c4);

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
for(var _0x2966ab=[],_0x441b84=0x0;
_0x441b84<ig['multitouchInput']['touches']['length'];
_0x441b84++){
var _0x3223f7=ig['multitouchInput']['touches'][_0x441b84];
_0x2966ab['push']({
'x':_0x3223f7['x'],'y':_0x3223f7['y']
});

}return _0x2966ab;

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

},'touchmove':function(_0x4f85a8){
if(ig['ua']['touchDevice']){
var _0x49a4b3=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x24d84d=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x49a4b3=ig['system']['scale']*(_0x49a4b3/ ig['system']['realWidth']),_0x24d84d=ig['system']['scale']*(_0x24d84d/ ig['system']['realHeight']);
if(_0x4f85a8['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x4f85a8['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x497788={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x497788=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x9b8e8=0x0;
_0x9b8e8<_0x4f85a8['touches']['length'];
_0x9b8e8++){
var _0x47bb22=_0x4f85a8['touches'][_0x9b8e8];
_0x47bb22&&this['touches']['push']({
'x':(_0x47bb22['clientX']-_0x497788['left'])/_0x49a4b3,'y':(_0x47bb22['clientY']-_0x497788['top'])/_0x24d84d
});

}
}else this['windowMove'](_0x4f85a8);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x222266){

}
},'touchdown':function(_0x265dda){
var _0x58b636=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0xac9f73=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x58b636=ig['system']['scale']*(_0x58b636/ ig['system']['realWidth']),_0xac9f73=ig['system']['scale']*(_0xac9f73/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x265dda);
else if(ig['ua']['touchDevice']&&_0x265dda['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x265dda['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x26e5a4={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x26e5a4=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x3b7955=0x0;
_0x3b7955<_0x265dda['touches']['length'];
_0x3b7955++){
var _0x86a6d9=_0x265dda['touches'][_0x3b7955];
_0x86a6d9&&this['touches']['push']({
'x':(_0x86a6d9['clientX']-_0x26e5a4['left'])/_0x58b636,'y':(_0x86a6d9['clientY']-_0x26e5a4['top'])/_0xac9f73
});

}
}
},'touchup':function(_0x131ff1){
var _0x267cb6=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x267cb6=ig['system']['scale']*(_0x267cb6/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x131ff1);
else{
this['lastEventUp']=_0x131ff1;
var _0x182f3d={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x182f3d=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x131ff1=(_0x131ff1['changedTouches'][0x0]['clientX']-_0x182f3d['left'])/_0x267cb6;
for(_0x267cb6=0x0;
_0x267cb6<this['touches']['length'];
_0x267cb6++)this['touches'][_0x267cb6]['x']>=_0x131ff1-0x28&&this['touches'][_0x267cb6]['x']<=_0x131ff1+0x28&&this['touches']['splice'](_0x267cb6,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x14cd88){

}
},'windowKeyDown':function(_0xd98a5f){
var _0x3b1939=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5994b1=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x3b1939=ig['system']['scale']*(_0x3b1939/ ig['system']['realWidth']),_0x5994b1=ig['system']['scale']*(_0x5994b1/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0xe0b59b={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xe0b59b=ig['system']['canvas']['getBoundingClientRect']());
_0xd98a5f=_0xd98a5f['changedTouches']?_0xd98a5f['changedTouches']:[_0xd98a5f];
for(var _0x5c1fcc=0x0;
_0x5c1fcc<_0xd98a5f['length'];
++_0x5c1fcc){
for(var _0x1cf0ba=_0xd98a5f[_0x5c1fcc],_0x3873cf='undefined'!=typeof _0x1cf0ba['identifier']?_0x1cf0ba['identifier']:'undefined'!=typeof _0x1cf0ba['pointerId']?_0x1cf0ba['pointerId']:0x1,_0x1a5c4e=(_0x1cf0ba['clientX']-_0xe0b59b['left'])/_0x3b1939,_0x1cf0ba=(_0x1cf0ba['clientY']-_0xe0b59b['top'])/_0x5994b1,_0x51768e=0x0;
_0x51768e<this['touches']['length'];
++_0x51768e)this['touches'][_0x51768e]['identifier']==_0x3873cf&&this['touches']['splice'](_0x51768e,0x1);
this['touches']['push']({
'x':_0x1a5c4e,'y':_0x1cf0ba,'identifier':_0x3873cf
});

}for(_0x3b1939=0x0;
_0x3b1939<this['touches']['length'];
_0x3b1939++);

}
},'windowKeyUp':function(_0xd25e26){
_0xd25e26='undefined'!=typeof _0xd25e26['identifier']?_0xd25e26['identifier']:'undefined'!=typeof _0xd25e26['pointerId']?_0xd25e26['pointerId']:0x1;
for(var _0x406c16=0x0;
_0x406c16<this['touches']['length'];
++_0x406c16)this['touches'][_0x406c16]['identifier']==_0xd25e26&&this['touches']['splice'](_0x406c16,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x31bcfb){

}
},'windowMove':function(_0xac2955){
var _0x597340=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x28ebf4=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x597340=ig['system']['scale']*(_0x597340/ ig['system']['realWidth']),_0x28ebf4=ig['system']['scale']*(_0x28ebf4/ ig['system']['realHeight']),_0x19d75f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x19d75f=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x32bcbe='undefined'!=typeof _0xac2955['identifier']?_0xac2955['identifier']:'undefined'!=typeof _0xac2955['pointerId']?_0xac2955['pointerId']:0x1,_0x1e0481=0x0;
_0x1e0481<this['touches']['length'];
++_0x1e0481)if(this['touches'][_0x1e0481]['identifier']==_0x32bcbe){
var _0x203257=(_0xac2955['clientY']-_0x19d75f['top'])/_0x28ebf4;
this['touches'][_0x1e0481]['x']=(_0xac2955['clientX']-_0x19d75f['left'])/_0x597340;
this['touches'][_0x1e0481]['y']=_0x203257;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x40f426){

}
},'clear':function(){
for(var _0x568d88=0x0;
_0x568d88<this['released']['length'];
++_0x568d88)this['released'][_0x568d88]&&(this['released']['splice'](_0x568d88,0x1),_0x568d88--);

},'pollMultitouch':function(_0x27275a){
!this['multitouchCapable']&&0x1<_0x27275a&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x28bef0,_0x30d1eb){
for(var _0x534632=0x0;
_0x534632<_0x30d1eb['length'];
_0x534632++)for(var _0x3600d1=0x0;
_0x3600d1<_0x28bef0['length'];
_0x3600d1++)_0x28bef0[_0x3600d1]['identifier']===_0x30d1eb[_0x534632]['identifier']&&(_0x28bef0['splice'](_0x3600d1,0x1),_0x3600d1--);

},'updateSizeProperties':function(){
var _0x43c2b4=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5786af=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x43c2b4/ ig['system']['realWidth']);
this['scaleY']=ig['system']['scale']*(_0x5786af/ ig['system']['realHeight']);

},'upgrade':function(_0x561eb3,_0x13bac8,_0x1f5058){
var _0x6b97e5={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x6b97e5=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x1d7cc4=(_0x1f5058['clientX']-_0x6b97e5['left'])/this['scaleX'],_0x6b97e5=(_0x1f5058['clientY']-_0x6b97e5['top'])/this['scaleY'],_0x5c1e5e=0x0;
_0x5c1e5e<_0x561eb3['length'];
_0x5c1e5e++)if(void 0x0!==typeof _0x561eb3[_0x5c1e5e]['identifier']&&void 0x0!==typeof _0x1f5058['identifier']&&_0x1f5058['identifier']===_0x561eb3[_0x5c1e5e]['identifier']){
_0x561eb3['splice'](_0x5c1e5e,0x1);
_0x13bac8['push']({
'identifier':_0x1f5058['identifier'],'x':_0x1d7cc4,'y':_0x6b97e5
});
break;

}
},'updateArray':function(_0x2f3b55,_0x8d42e9){
var _0x2ae4d5={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2ae4d5=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x1ea122=(_0x8d42e9['clientX']-_0x2ae4d5['left'])/this['scaleX'],_0x2ae4d5=(_0x8d42e9['clientY']-_0x2ae4d5['top'])/this['scaleY'],_0x57642a=0x0;
_0x57642a<_0x2f3b55['length'];
_0x57642a++)if(void 0x0!==typeof _0x2f3b55[_0x57642a]['identifier']&&void 0x0!==typeof _0x8d42e9['identifier']&&_0x8d42e9['identifier']===_0x2f3b55[_0x57642a]['identifier']){
_0x2f3b55[_0x57642a]['x']=_0x1ea122;
_0x2f3b55[_0x57642a]['y']=_0x2ae4d5;
break;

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

},'initUnset':function(_0x29e123,_0x4c8549){
null===this['get'](_0x29e123)&&this['set'](_0x29e123,_0x4c8549);

},'set':function(_0x1bbf91,_0x15acf6){
this['tempData'][_0x1bbf91]=JSON['stringify'](_0x15acf6);

},'setHighest':function(_0xe59893,_0x8d715){
_0x8d715>this['getFloat'](_0xe59893)&&this['set'](_0xe59893,_0x8d715);

},'get':function(_0x21aade){
return'undefined'==typeof this['tempData'][_0x21aade]?null:JSON['parse'](this['tempData'][_0x21aade]);

},'getInt':function(_0x17060f){
return~~this['get'](_0x17060f);

},'getFloat':function(_0x16c8a6){
return parseFloat(this['get'](_0x16c8a6));

},'getBool':function(_0x315318){
return!!this['get'](_0x315318);

},'isSet':function(_0x5e7b3e){
return null!==this['get'](_0x5e7b3e);

},'remove':function(_0x3849e6){
delete this['tempData'][_0x3849e6];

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

}catch(_0x18b105){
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

},'press':function(_0x116043){
return ig['input']['pressed'](_0x116043)||this['gamepad']&&this['gamepad']['press'](_0x116043)?!0x0:!0x1;

},'held':function(_0x4b8861){
return ig['input']['state'](_0x4b8861)||this['gamepad']&&this['gamepad']['state'](_0x4b8861)?!0x0:!0x1;

},'release':function(_0x5be069){
return ig['input']['released'](_0x5be069)||this['gamepad']&&this['gamepad']['released'](_0x5be069)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x597bfc,_0x57c597,_0xd85e1e,_0x308dc2,_0x2f930b){
return _0x597bfc['x']>_0x57c597+_0x308dc2||_0x597bfc['x']<_0x57c597||_0x597bfc['y']>_0xd85e1e+_0x2f930b||_0x597bfc['y']<_0xd85e1e?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x2700b7){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x54b7bb){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x54b7bb):null;

},'storageGet':function(_0x508eae){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x508eae):null;

},'storageSet':function(_0x1d6137,_0x719c0e){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x1d6137,_0x719c0e):null;

},'assert':function(_0x4408e4,_0x529795,_0x26082c){
if(_0x529795!==_0x26082c)throw'actualValue:'+_0x529795+'\x20not\x20equal\x20to\x20testValue:'+_0x26082c+'\x20at\x20'+_0x4408e4;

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
var _0x54aafa=this['storage']['get'](this['storageName']);
if(null===_0x54aafa||'undefined'===typeof _0x54aafa)_0x54aafa=this['initData']();
for(var _0x236592 in _0x54aafa)this['sessionData'][_0x236592]=_0x54aafa[_0x236592];
this['storage']['set'](this['storageName'],_0x54aafa);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x3be5aa=this['storage']['get'](this['storageName']),_0x2b2082;
for(_0x2b2082 in _0x3be5aa)_0x3be5aa[_0x2b2082]=this['sessionData'][_0x2b2082];
this['storage']['set'](this['storageName'],_0x3be5aa);

};
ig['Game']['prototype']['load']=function(_0x4919fb){
return this['storage']['get'](this['storageName'])[_0x4919fb];

};
ig['Game']['prototype']['save']=function(_0xd7f85a,_0x5dd061){
var _0x166d97=this['storage']['get'](this['storageName']);
_0x166d97[_0xd7f85a]=_0x5dd061;
this['storage']['set'](this['storageName'],_0x166d97);

};

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-storage')['requires']('impact.game','plugins.io.storage-manager')['defines'](function(){
ig['Game']['inject']({
'loadAll':function(){
var _0x1d785d=this['storage']['get'](this['storageName']);
if(null===_0x1d785d||'undefined'===typeof _0x1d785d)_0x1d785d=this['initData']();
else{
try{
var _0x40394b=LZString['decompressFromUTF16'](_0x1d785d),_0x40394b=JSON['parse'](atob(_0x40394b));

}catch(_0x52044c){
_0x40394b=this['initData']();

}_0x1d785d=_0x40394b;

}for(var _0x276d97 in _0x1d785d)this['sessionData'][_0x276d97]=_0x1d785d[_0x276d97];
this['saveAll']();

},'saveAll':function(){
var _0x23c0e0=btoa(JSON['stringify'](this['sessionData'])),_0x23c0e0=LZString['compressToUTF16'](_0x23c0e0);
this['storage']['set'](this['storageName'],_0x23c0e0);

},'load':function(_0x286659){
var _0xb02ef9=this['storage']['get'](this['storageName']);
try{
var _0x51bd29=LZString['decompressFromUTF16'](_0xb02ef9),_0x51bd29=JSON['parse'](atob(_0x51bd29));

}catch(_0x1e1c1b){
_0x51bd29=this['initData']();

}this['sessionData'][_0x286659]=_0x51bd29[_0x286659];
return this['sessionData'][_0x286659];

},'save':function(_0x4c533d,_0x213a95){
var _0x4bfef0=this['storage']['get'](this['storageName']);
try{
var _0x156b59=LZString['decompressFromUTF16'](_0x4bfef0),_0x156b59=JSON['parse'](atob(_0x156b59));

}catch(_0x46f2b3){
_0x156b59=this['initData']();

}_0x4bfef0=_0x156b59;
_0x4bfef0[_0x4c533d]=_0x213a95;
_0x4bfef0=btoa(JSON['stringify'](_0x4bfef0));
_0x4bfef0=LZString['compressToUTF16'](_0x4bfef0);
this['storage']['set'](this['storageName'],_0x4bfef0);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.random-generator')['defines'](function(){
ig['RandomGenerator']=ig['Class']['extend']({
'init':function(_0x5b90b1){
'undefined'===typeof _0x5b90b1&&(_0x5b90b1=[]);
this['c']=0x1;
this['s2']=this['s1']=this['s0']=0x0;
this['sow'](_0x5b90b1);

},'sow':function(_0x39a4ac){
this['s0']=this['hash']('\x20');
this['s1']=this['hash'](this['s0']);
this['s2']=this['hash'](this['s1']);
this['c']=0x1;
if(_0x39a4ac)for(var _0x3ffe57=0x0;
_0x3ffe57<_0x39a4ac['length']&&null!=_0x39a4ac[_0x3ffe57];
_0x3ffe57++){
var _0x4955ba=_0x39a4ac[_0x3ffe57];
this['s0']-=this['hash'](_0x4955ba);
this['s0']+=~~(0x0>this['s0']);
this['s1']-=this['hash'](_0x4955ba);
this['s1']+=~~(0x0>this['s1']);
this['s2']-=this['hash'](_0x4955ba);
this['s2']+=~~(0x0>this['s2']);

}
},'rnd':function(){
var _0x27e643=0x1fea77*this['s0']+2.3283064365386963e-10*this['c'];
this['c']=_0x27e643|0x0;
this['s0']=this['s1'];
this['s1']=this['s2'];
return this['s2']=_0x27e643-this['c'];

},'hash':function(_0x46bf85){
var _0x3f16a7,_0x3babe3,_0x2ba74e;
_0x2ba74e=0xefc8249d;
_0x46bf85=_0x46bf85['toString']();
for(_0x3babe3=0x0;
_0x3babe3<_0x46bf85['length'];
_0x3babe3++)_0x2ba74e+=_0x46bf85['charCodeAt'](_0x3babe3),_0x3f16a7=0.02519603282416938*_0x2ba74e,_0x2ba74e=_0x3f16a7>>>0x0,_0x3f16a7-=_0x2ba74e,_0x3f16a7*=_0x2ba74e,_0x2ba74e=_0x3f16a7>>>0x0,_0x3f16a7-=_0x2ba74e,_0x2ba74e+=0x100000000*_0x3f16a7;
return 2.3283064365386963e-10*(_0x2ba74e>>>0x0);

},'frac':function(){
return this['rnd']['apply'](this)+1.1102230246251565e-16*(0x200000*this['rnd']['apply'](this)|0x0);

},'realInRange':function(_0x1aaa7c,_0x5004f5){
return this['frac']()*(_0x5004f5-_0x1aaa7c)+_0x1aaa7c;

},'integerInRange':function(_0x1f2af8,_0x2e2bd5){
return Math['floor'](this['realInRange'](0x0,_0x2e2bd5-_0x1f2af8+0x1)+_0x1f2af8);

},'pick':function(_0x23b624){
var _0x4c11b7=this['integerInRange'](0x0,_0x23b624['length']-0x1);
return _0x23b624[_0x4c11b7];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.math-collection')['defines'](function(){
ig['MathCollection']=ig['Class']['extend']({
'DEG_TO_RAD':Math['PI']/0xb4,'RAD_TO_DEG':0xb4/Math['PI'],'degToRad':function(_0x156780){
return _0x156780*this['DEG_TO_RAD'];

},'radToDeg':function(_0xcdee03){
return _0xcdee03*this['RAD_TO_DEG'];

},'angleBetween':function(_0x19ee9a,_0x431897,_0x49fa7d,_0x47ddf2){
return Math['atan2'](_0x47ddf2-_0x431897,_0x49fa7d-_0x19ee9a);

},'angleBetweenPoints':function(_0x56b4b3,_0x7a8503){
return this['angleBetween'](_0x56b4b3['x'],_0x56b4b3['y'],_0x7a8503['x'],_0x7a8503['y']);

},'distance':function(_0x2a751f,_0xbb94ae,_0x2f6a77,_0x825954){
_0x2a751f-=_0x2f6a77;
_0xbb94ae-=_0x825954;
return Math['sqrt'](_0x2a751f*_0x2a751f+_0xbb94ae*_0xbb94ae);

},'rectContains':function(_0x1e93e4,_0x5824c3,_0x1ddcd7){
return 0x0>=_0x1e93e4['width']||0x0>=_0x1e93e4['height']?!0x1:_0x5824c3>=_0x1e93e4['x']&&_0x5824c3<_0x1e93e4['right']&&_0x1ddcd7>=_0x1e93e4['y']&&_0x1ddcd7<_0x1e93e4['bottom'];

},'rectIntersects':function(_0x4815f1,_0x5726c7){
return 0x0>=_0x4815f1['width']||0x0>=_0x4815f1['height']||0x0>=_0x5726c7['width']||0x0>=_0x5726c7['height']?!0x1:!(_0x4815f1['right']<_0x5726c7['x']||_0x4815f1['bottom']<_0x5726c7['y']||_0x4815f1['x']>_0x5726c7['right']||_0x4815f1['y']>_0x5726c7['bottom']);

},'polygonContains':function(_0x394b94,_0x59a7c0,_0x4f3d81){
for(var _0x223cc5=!0x1,_0x49c268=-0x1,_0x18877e=_0x394b94['points']['length']-0x1;
++_0x49c268<_0x394b94['points']['length'];
_0x18877e=_0x49c268){
var _0x32d860=_0x394b94['points'][_0x49c268]['x'],_0x2eca4d=_0x394b94['points'][_0x49c268]['y'],_0x4f32ff=_0x394b94['points'][_0x18877e]['x'],_0x18877e=_0x394b94['points'][_0x18877e]['y'];
if((_0x2eca4d<=_0x4f3d81&&_0x4f3d81<_0x18877e||_0x18877e<=_0x4f3d81&&_0x4f3d81<_0x2eca4d)&&_0x59a7c0<(_0x4f32ff-_0x32d860)*(_0x4f3d81-_0x2eca4d)/(_0x18877e-_0x2eca4d)+_0x32d860)_0x223cc5=!_0x223cc5;

}return _0x223cc5;

},'circleContains':function(_0x41f7d5,_0x1fec98,_0x118533){
return 0x0<_0x41f7d5['radius']&&_0x1fec98>=_0x41f7d5['left']&&_0x1fec98<=_0x41f7d5['right']&&_0x118533>=_0x41f7d5['top']&&_0x118533<=_0x41f7d5['bottom']?(_0x41f7d5['x']-_0x1fec98)*(_0x41f7d5['x']-_0x1fec98)+(_0x41f7d5['y']-_0x118533)*(_0x41f7d5['y']-_0x118533)<=_0x41f7d5['radius']*_0x41f7d5['radius']:!0x1;

},'catmullRom':function(_0x2a7f90,_0x14fbdf,_0x64e991,_0x49cf0a,_0xdf9c54){
_0x2a7f90=0.5*(_0x64e991-_0x2a7f90);
_0x49cf0a=0.5*(_0x49cf0a-_0x14fbdf);
var _0x396310=_0xdf9c54*_0xdf9c54;
return(0x2*_0x14fbdf-0x2*_0x64e991+_0x2a7f90+_0x49cf0a)*_0xdf9c54*_0x396310+(-0x3*_0x14fbdf+0x3*_0x64e991-0x2*_0x2a7f90-_0x49cf0a)*_0x396310+_0x2a7f90*_0xdf9c54+_0x14fbdf;

},'catmullRomInterpolation':function(_0xbeda2e,_0x5b8cbf){
var _0x4885e4=_0xbeda2e['length']-0x1,_0x40c177=_0x4885e4*_0x5b8cbf,_0x5e82da=Math['floor'](_0x40c177);
return _0xbeda2e[0x0]===_0xbeda2e[_0x4885e4]?(0x0>_0x5b8cbf&&(_0x5e82da=Math['floor'](_0x40c177=_0x4885e4*(0x1+_0x5b8cbf))),this['catmullRom'](_0xbeda2e[(_0x5e82da-0x1+_0x4885e4)%_0x4885e4],_0xbeda2e[_0x5e82da],_0xbeda2e[(_0x5e82da+0x1)%_0x4885e4],_0xbeda2e[(_0x5e82da+0x2)%_0x4885e4],_0x40c177-_0x5e82da)):0x0>_0x5b8cbf?_0xbeda2e[0x0]-(this['catmullRom'](_0xbeda2e[0x0],_0xbeda2e[0x0],_0xbeda2e[0x1],_0xbeda2e[0x1],-_0x40c177)-_0xbeda2e[0x0]):0x1<_0x5b8cbf?_0xbeda2e[_0x4885e4]-(this['catmullRom'](_0xbeda2e[_0x4885e4],_0xbeda2e[_0x4885e4],_0xbeda2e[_0x4885e4-0x1],_0xbeda2e[_0x4885e4-0x1],_0x40c177-_0x4885e4)-_0xbeda2e[_0x4885e4]):this['catmullRom'](_0xbeda2e[_0x5e82da?_0x5e82da-0x1:0x0],_0xbeda2e[_0x5e82da],_0xbeda2e[_0x4885e4<_0x5e82da+0x1?_0x4885e4:_0x5e82da+0x1],_0xbeda2e[_0x4885e4<_0x5e82da+0x2?_0x4885e4:_0x5e82da+0x2],_0x40c177-_0x5e82da);

},'factorial':function(_0x158542){
if(0x0===_0x158542)return 0x1;
for(var _0x21ce04=_0x158542;
--_0x158542;
)_0x21ce04*=_0x158542;
return _0x21ce04;

},'bernstein':function(_0x2f2ab8,_0x337857){
return this['factorial'](_0x2f2ab8)/this['factorial'](_0x337857)/this['factorial'](_0x2f2ab8-_0x337857);

},'bezierInterpolation':function(_0x191b6e,_0x57e64c){
for(var _0x5d8da4=0x0,_0x111e4a=_0x191b6e['length']-0x1,_0x5b30fa=0x0;
_0x5b30fa<=_0x111e4a;
_0x5b30fa++)_0x5d8da4+=Math['pow'](0x1-_0x57e64c,_0x111e4a-_0x5b30fa)*Math['pow'](_0x57e64c,_0x5b30fa)*_0x191b6e[_0x5b30fa]*this['bernstein'](_0x111e4a,_0x5b30fa);
return _0x5d8da4;

},'linear':function(_0x5a1ece,_0x2849dc,_0x43749f){
return(_0x2849dc-_0x5a1ece)*_0x43749f+_0x5a1ece;

},'linearInterpolation':function(_0xa58be0,_0x3c47f3){
var _0x1308e0=_0xa58be0['length']-0x1,_0x574c73=_0x1308e0*_0x3c47f3,_0x58c2f3=Math['floor'](_0x574c73);
return 0x0>_0x3c47f3?this['linear'](_0xa58be0[0x0],_0xa58be0[0x1],_0x574c73):0x1<_0x3c47f3?this['linear'](_0xa58be0[_0x1308e0],_0xa58be0[_0x1308e0-0x1],_0x1308e0-_0x574c73):this['linear'](_0xa58be0[_0x58c2f3],_0xa58be0[_0x58c2f3+0x1>_0x1308e0?_0x1308e0:_0x58c2f3+0x1],_0x574c73-_0x58c2f3);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-debug')['defines'](function(){
ig['CustomDebug']=ig['Class']['extend']({
'init':function(){

},'rect':function(_0x7731f2,_0x4a4a45,_0x2c1497,_0x10d2ba){
var _0x1cb1ed=ig['system']['context'];
_0x1cb1ed['save']();
_0x1cb1ed['globalAlpha']=_0x2c1497;
_0x10d2ba&&(_0x1cb1ed['strokeStyle']=_0x10d2ba['fill'],_0x1cb1ed['lineWidth']=_0x10d2ba['lineWidth'],_0x1cb1ed['strokeRect'](_0x7731f2['x'],_0x7731f2['y'],_0x7731f2['width'],_0x7731f2['height']));
_0x1cb1ed['fillStyle']=_0x4a4a45;
_0x1cb1ed['fillRect'](_0x7731f2['x'],_0x7731f2['y'],_0x7731f2['width'],_0x7731f2['height']);
_0x1cb1ed['restore']();

},'circle':function(_0x30442f,_0x2e9ea2,_0x4e470d,_0x4bd4f3){
var _0x2c6915=ig['system']['context'];
_0x2c6915['save']();
_0x2c6915['globalAlpha']=_0x4e470d;
_0x2c6915['beginPath']();
_0x2c6915['arc'](_0x30442f['x'],_0x30442f['y'],_0x30442f['radius'],0x0,0x2*Math['PI'],!0x1);
_0x4bd4f3&&(ctx['strokeStyle']=_0x4bd4f3['fill'],ctx['lineWidth']=_0x4bd4f3['lineWidth'],ctx['stroke']());
_0x2c6915['fillStyle']=_0x2e9ea2;
_0x2c6915['fill']();
_0x2c6915['restore']();

},'polygon':function(_0x3fb77e,_0x317bad,_0x5b634d,_0x1aa598){
if(_0x3fb77e['points']&&0x0!=_0x3fb77e['points']['length']){
var _0x64a737=ig['system']['context'];
_0x64a737['save']();
_0x64a737['globalAlpha']=_0x5b634d;
_0x64a737['beginPath']();
_0x5b634d=_0x3fb77e['points'][0x0];
_0x64a737['moveTo'](_0x5b634d['x'],_0x5b634d['y']);
_0x3fb77e=_0x3fb77e['points'];
for(var _0x50f64d=0x1;
_0x50f64d<_0x3fb77e['length'];
_0x50f64d++)_0x5b634d=_0x3fb77e[_0x50f64d],_0x64a737['lineTo'](_0x5b634d['x'],_0x5b634d['y']);
_0x64a737['closePath']();
_0x1aa598&&(_0x64a737['strokeStyle']=_0x1aa598['fill'],_0x64a737['lineWidth']=_0x1aa598['lineWidth'],_0x64a737['stroke']());
_0x64a737['fillStyle']=_0x317bad;
_0x64a737['fill']();
_0x64a737['restore']();

}
},'satPolygon':function(_0x8df10b,_0x489a09,_0x375dba,_0xe79e13){
var _0x48098b=ig['system']['context'];
_0x48098b['save']();
_0x48098b['globalAlpha']=_0x375dba;
_0x48098b['beginPath']();
_0x375dba=_0x8df10b['pointList'][0x0];
_0x48098b['moveTo'](_0x375dba['x'],_0x375dba['y']);
_0x8df10b=_0x8df10b['pointList'];
for(var _0x3cbed7=0x1;
_0x3cbed7<_0x8df10b['length'];
_0x3cbed7++)_0x375dba=_0x8df10b[_0x3cbed7],_0x48098b['lineTo'](_0x375dba['x'],_0x375dba['y']);
_0x48098b['closePath']();
_0xe79e13&&(_0x48098b['strokeStyle']=_0xe79e13['fill'],_0x48098b['lineWidth']=_0xe79e13['lineWidth'],_0x48098b['stroke']());
_0x48098b['fillStyle']=_0x489a09;
_0x48098b['fill']();
_0x48098b['restore']();

},'satCircle':function(_0x507f66,_0x46c017,_0x5a876f,_0x22cb66){
var _0x35c35d=ig['system']['context'];
_0x35c35d['save']();
_0x35c35d['globalAlpha']=_0x5a876f;
_0x35c35d['beginPath']();
_0x35c35d['arc'](_0x507f66['center']['x'],_0x507f66['center']['y'],_0x507f66['radius'],0x0,0x2*Math['PI'],!0x1);
_0x22cb66&&(ctx['strokeStyle']=_0x22cb66['fill'],ctx['lineWidth']=_0x22cb66['lineWidth'],ctx['stroke']());
_0x35c35d['fillStyle']=_0x46c017;
_0x35c35d['fill']();
_0x35c35d['restore']();

},'roundRect':function(_0x101567,_0x14fdc6,_0x11c77b,_0x223fc5){
var _0x531bf1=ig['system']['context'];
_0x531bf1['save']();
_0x531bf1['beginPath']();
_0x531bf1['moveTo'](_0x101567['x']+_0x101567['radius'],_0x101567['y']);
_0x531bf1['lineTo'](_0x101567['x']+_0x101567['width']-_0x101567['radius'],_0x101567['y']);
_0x531bf1['quadraticCurveTo'](_0x101567['x']+_0x101567['width'],_0x101567['y'],_0x101567['x']+_0x101567['width'],_0x101567['y']+_0x101567['radius']);
_0x531bf1['lineTo'](_0x101567['x']+_0x101567['width'],_0x101567['y']+_0x101567['height']-_0x101567['radius']);
_0x531bf1['quadraticCurveTo'](_0x101567['x']+_0x101567['width'],_0x101567['y']+_0x101567['height'],_0x101567['x']+_0x101567['width']-_0x101567['radius'],_0x101567['y']+_0x101567['height']);
_0x531bf1['lineTo'](_0x101567['x']+_0x101567['radius'],_0x101567['y']+_0x101567['height']);
_0x531bf1['quadraticCurveTo'](_0x101567['x'],_0x101567['y']+_0x101567['height'],_0x101567['x'],_0x101567['y']+_0x101567['height']-_0x101567['radius']);
_0x531bf1['lineTo'](_0x101567['x'],_0x101567['y']+_0x101567['radius']);
_0x531bf1['quadraticCurveTo'](_0x101567['x'],_0x101567['y'],_0x101567['x']+_0x101567['radius'],_0x101567['y']);
_0x531bf1['closePath']();
_0x531bf1['globalAlpha']=_0x11c77b;
_0x223fc5&&(_0x531bf1['strokeStyle']=_0x223fc5['fill'],_0x531bf1['lineWidth']=_0x223fc5['lineWidth'],_0x531bf1['stroke']());
_0x531bf1['fillStyle']=_0x14fdc6;
_0x531bf1['fill']();
_0x531bf1['restore']();

},'halfCircleRect':function(_0x17a370,_0x412e28,_0x258a45,_0x1eb98a){
var _0x48f9ea=ig['system']['context'];
_0x48f9ea['save']();
_0x48f9ea['beginPath']();
var _0x22f295=_0x17a370['x']+_0x17a370['radius']+_0x17a370['tipRad'],_0x38af33=_0x17a370['width']-0x2*_0x17a370['radius']-0x2*_0x17a370['tipRad'];
_0x48f9ea['moveTo'](_0x22f295,_0x17a370['y']);
_0x48f9ea['lineTo'](_0x22f295+_0x38af33,_0x17a370['y']);
var _0x567ac4=_0x17a370['x']+_0x17a370['width'],_0xf459bb=_0x17a370['y']+_0x17a370['height']/0x2,_0x23ec48=_0x22f295+_0x38af33+_0x17a370['tipRad'],_0x16d5b4=_0x17a370['y'],_0x248162=ig['game']['math']['angleBetween'](_0x23ec48,_0x16d5b4,_0x567ac4,_0xf459bb),_0x5031c3=_0x23ec48+Math['cos'](_0x248162)*_0x17a370['tipRad'],_0x248162=_0x16d5b4+Math['sin'](_0x248162)*_0x17a370['tipRad'];
_0x48f9ea['quadraticCurveTo'](_0x23ec48,_0x16d5b4,_0x5031c3,_0x248162);
_0x16d5b4=_0x17a370['y']+_0x17a370['height'];
_0x248162=ig['game']['math']['angleBetween'](_0x23ec48,_0x16d5b4,_0x567ac4,_0xf459bb);
_0x5031c3=_0x23ec48+Math['cos'](_0x248162)*_0x17a370['tipRad'];
_0x248162=_0x16d5b4+Math['sin'](_0x248162)*_0x17a370['tipRad'];
_0x48f9ea['quadraticCurveTo'](_0x567ac4,_0xf459bb,_0x5031c3,_0x248162);
_0x48f9ea['quadraticCurveTo'](_0x23ec48,_0x16d5b4,_0x22f295+_0x38af33,_0x17a370['y']+_0x17a370['height']);
_0x567ac4=_0x17a370['y']+_0x17a370['height'];
_0x48f9ea['lineTo'](_0x22f295,_0x567ac4);
_0x38af33=_0x22f295-_0x17a370['tipRad'];
_0x16d5b4=ig['game']['math']['angleBetween'](_0x38af33,_0x567ac4,_0x17a370['x'],_0xf459bb);
_0x23ec48=_0x38af33+Math['cos'](_0x16d5b4)*_0x17a370['tipRad'];
_0x16d5b4=_0x567ac4+Math['sin'](_0x16d5b4)*_0x17a370['tipRad'];
_0x48f9ea['quadraticCurveTo'](_0x38af33,_0x567ac4,_0x23ec48,_0x16d5b4);
_0x567ac4=_0x17a370['y'];
_0x16d5b4=ig['game']['math']['angleBetween'](_0x38af33,_0x567ac4,_0x17a370['x'],_0xf459bb);
_0x23ec48=_0x38af33+Math['cos'](_0x16d5b4)*_0x17a370['tipRad'];
_0x16d5b4=_0x567ac4+Math['sin'](_0x16d5b4)*_0x17a370['tipRad'];
_0x48f9ea['quadraticCurveTo'](_0x17a370['x'],_0xf459bb,_0x23ec48,_0x16d5b4);
_0x48f9ea['quadraticCurveTo'](_0x38af33,_0x567ac4,_0x22f295,_0x17a370['y']);
_0x48f9ea['globalAlpha']=_0x258a45;
_0x1eb98a&&(_0x48f9ea['strokeStyle']=_0x1eb98a['fill'],_0x48f9ea['lineWidth']=_0x1eb98a['lineWidth'],_0x48f9ea['stroke']());
_0x48f9ea['fillStyle']=_0x412e28;
_0x48f9ea['fill']();
_0x48f9ea['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.add-signal')['defines'](function(){
ig['AddSignal']=ig['Class']['extend']({
'init':function(_0x29ecad){
this['events']=[];
this['bindObject']=_0x29ecad;

},'add':function(_0x43fb9c,_0x45c5a1){
if('function'!==typeof _0x43fb9c)throw'Argument\x20not\x20a\x20function';
this['events']['push'](_0x43fb9c['bind'](_0x45c5a1));

},'dispatch':function(){
for(var _0x4c342f=0x0;
_0x4c342f<this['events']['length'];
_0x4c342f++)(0x0,this['events'][_0x4c342f])(this['bindObject']);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.time-event')['requires']('plugins.addon.add-signal')['defines'](function(){
ig['CustomTime']=ig['Class']['extend']({
'init':function(){
this['_desiredFps']=0x3c;
this['physicsElapsed']=0x1/0x3c;
this['physicsElapsedMS']=0x3e8*this['physicsElapsed'];

},'setTime':function(_0x23adc9){
this['_desiredFps']=_0x23adc9;
this['physicsElapsed']=0x1/_0x23adc9;
this['physicsElapsedMS']=0x3e8*this['physicsElapsed'];

},'update':function(){
var _0x5e4361=0x1/ ig['system']['tick'];
_0x5e4361!=this['_desiredFps']&&this['setTime'](_0x5e4361);

}
});
ig['TimeEvent']=ig['Class']['extend']({
'events':[],'add':function(_0x3be4ac,_0x3358fc,_0xeba1c7,_0x15a952){
_0x3be4ac={
'curTime':0x0,'duration':_0x3be4ac,'callFunction':_0x3358fc,'bindObject':null,'isLooping':_0x15a952?_0x15a952:!0x1,'timer':new ig['Timer'](),'loopCount':0x0,'isPaused':!0x1
};
_0x3be4ac['callFunction']=new ig['AddSignal'](_0x3be4ac);
_0x3be4ac['callFunction']['add'](_0x3358fc,_0xeba1c7);
_0x3be4ac['bindObject']=_0xeba1c7;
this['events']['push'](_0x3be4ac);
return _0x3be4ac;

},'pauseAll':function(){
for(var _0x2ae7a8=0x0;
_0x2ae7a8<this['events']['length'];
_0x2ae7a8++)this['events'][_0x2ae7a8]['isPaused']=!0x0;

},'resumeAll':function(){
for(var _0x1119ea=0x0;
_0x1119ea<this['events']['length'];
_0x1119ea++){
var _0x1b03eb=this['events'][_0x1119ea];
_0x1b03eb['timer']=new ig['Timer']();
_0x1b03eb['isPaused']=!0x1;

}
},'pause':function(_0x1d717f){
_0x1d717f['isPaused']=!0x0;

},'resume':function(_0x566642){
_0x566642['timer']=new ig['Timer']();
_0x566642['isPaused']=!0x1;

},'remove':function(_0x88be1e){
_0x88be1e=this['events']['indexOf'](_0x88be1e);
0x0>_0x88be1e||this['events']['splice'](_0x88be1e,0x1);

},'removeAll':function(){
this['events']=[];

},'updateEvent':function(_0x575816){
!_0x575816['isPaused']&&_0x575816['curTime']<_0x575816['duration']&&(_0x575816['curTime']+=0.001*ig['game']['customTime']['physicsElapsedMS'],_0x575816['curTime']>=_0x575816['duration']&&(_0x575816['callFunction']['dispatch'](),_0x575816['isLooping']?(_0x575816['curTime']=0x0,_0x575816['loopCount']++):this['remove'](_0x575816)));

},'update':function(){
for(var _0x1da49b=0x0;
_0x1da49b<this['events']['length'];
_0x1da49b++)this['updateEvent'](this['events'][_0x1da49b]);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.geometry')['defines'](function(){
ig['Geometry']=ig['Class']['extend']({
'rectangle':function(_0x558045,_0x546b66,_0x492a2d,_0x4ce202){
var _0x38a6e5={
'x':0x0,'y':0x0,'width':0x0,'height':0x0,'right':0x0,'bottom':0x0,'halfWidth':0x0,'halfHeight':0x0
};
_0x38a6e5['x']=_0x558045;
_0x38a6e5['y']=_0x546b66;
_0x38a6e5['width']=_0x492a2d;
_0x38a6e5['height']=_0x4ce202;
_0x38a6e5['right']=_0x558045+_0x492a2d;
_0x38a6e5['bottom']=_0x546b66+_0x4ce202;
_0x38a6e5['halfWidth']=0.5*_0x492a2d;
_0x38a6e5['halfHeight']=0.5*_0x4ce202;
_0x38a6e5['centerX']=_0x38a6e5['x']+_0x38a6e5['halfWidth'];
_0x38a6e5['centerY']=_0x38a6e5['y']+_0x38a6e5['halfHeight'];
return _0x38a6e5;

},'roundRect':function(_0x2178e2,_0x5efbb,_0x48b49c,_0x1d90aa,_0x4025be){
_0x2178e2=this['rectangle'](_0x2178e2,_0x5efbb,_0x48b49c,_0x1d90aa);
_0x2178e2['radius']=_0x4025be;
return _0x2178e2;

},'halfCircleRect':function(_0x45d4c9,_0x4b9f44,_0x574200,_0x4714a4,_0x592d77,_0x22bab2){
_0x45d4c9=this['rectangle'](_0x45d4c9,_0x4b9f44,_0x574200,_0x4714a4);
_0x45d4c9['radius']=_0x592d77;
_0x45d4c9['tipRad']=_0x22bab2;
return _0x45d4c9;

},'circle':function(_0x13969f,_0x888817,_0x130602){
var _0x32e079={
'x':0x0,'y':0x0,'diameter':0x0,'radius':0x0,'right':0x0,'left':0x0,'top':0x0,'bottom':0x0
};
_0x32e079['x']=_0x13969f;
_0x32e079['y']=_0x888817;
_0x32e079['diameter']=_0x130602;
_0x32e079['radius']=0.5*_0x130602;
_0x32e079['left']=_0x13969f-_0x32e079['radius'];
_0x32e079['right']=_0x13969f+_0x32e079['radius'];
_0x32e079['top']=_0x888817-_0x32e079['radius'];
_0x32e079['bottom']=_0x888817+_0x32e079['radius'];
return _0x32e079;

},'polygon':function(_0x180b52){
var _0x56d9e6={
'points':[],'closed':!0x0
};
_0x56d9e6['points']=_0x180b52;
return _0x56d9e6;

}
});
ig['Polygon']=ig['Class']['extend']({
'points':[],'closed':!0x0,'init':function(_0x378ba7){
this['points']=_0x378ba7;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.world')['defines'](function(){
ig['World']={

};
ig['World']['globalPos']=function(_0x2a4b1b){
var _0x198c6e=_0x2a4b1b['x'],_0x438588=_0x2a4b1b['y'];
return _0x2a4b1b['groupParent']?ig['World']['parentPos'](_0x2a4b1b['groupParent'],_0x198c6e,_0x438588):{
'x':_0x198c6e,'y':_0x438588
};

};
ig['World']['parentPos']=function(_0x2b3e9e,_0xdffdef,_0x55e79c){
_0xdffdef={
'x':_0xdffdef?_0xdffdef:0x0,'y':_0x55e79c?_0x55e79c:0x0
};
for(_0x55e79c=!0x1;
!_0x55e79c;
)_0xdffdef=ig['World']['countPos'](_0x2b3e9e,_0xdffdef),_0x2b3e9e['groupParent']?_0x2b3e9e=_0x2b3e9e['groupParent']:_0x55e79c=!0x0;
return _0xdffdef;

};
ig['World']['countPos']=function(_0x4927ef,_0x21cdc6){
_0x21cdc6['x']=_0x21cdc6['x']*_0x4927ef['scale']['x']+_0x4927ef['x'];
_0x21cdc6['y']=_0x21cdc6['y']*_0x4927ef['scale']['y']+_0x4927ef['y'];
return ig['World']['checkPointRotate'](_0x4927ef,_0x4927ef['_rotation'],_0x21cdc6);

};
ig['World']['checkPointRotate']=function(_0x198e84,_0x1e9d86,_0xd83d36){
var _0x435788=_0x198e84['x'];
_0x198e84=_0x198e84['y'];
var _0x205081=_0xd83d36['x'],_0x252976=_0xd83d36['y'];
_0xd83d36=ig['game']['math']['distance'](_0x435788,_0x198e84,_0x205081,_0x252976);
_0x205081=ig['game']['math']['angleBetween'](_0x435788,_0x198e84,_0x205081,_0x252976);
_0x252976={
'x':0x0,'y':0x0
};
_0x252976['x']=_0x435788+_0xd83d36*Math['cos'](_0x1e9d86+_0x205081);
_0x252976['y']=_0x198e84+_0xd83d36*Math['sin'](_0x1e9d86+_0x205081);
return _0x252976;

};
ig['World']['getBounds']=function(_0x2aaf34){
for(var _0x5a500a=_0x2aaf34[0x0],_0xcd2dd4=_0x5a500a['x'],_0x14c23f=_0x5a500a['x'],_0x149763=_0x5a500a['y'],_0x5a500a=_0x5a500a['y'],_0x15c8f2=0x0;
_0x15c8f2<_0x2aaf34['length'];
_0x15c8f2++){
var _0x16bf62=_0x2aaf34[_0x15c8f2];
_0x16bf62['x']<_0xcd2dd4&&(_0xcd2dd4=_0x16bf62['x']);
_0x16bf62['x']>_0x14c23f&&(_0x14c23f=_0x16bf62['x']);
_0x16bf62['y']<_0x149763&&(_0x149763=_0x16bf62['y']);
_0x16bf62['y']>_0x5a500a&&(_0x5a500a=_0x16bf62['y']);

}return ig['game']['geom']['rectangle'](_0xcd2dd4,_0x149763,_0x14c23f-_0xcd2dd4,_0x5a500a-_0x149763);

};

});
ig['baked']=!0x0;
ig['module']('plugins.addon.asset-reader')['requires']('impact.image')['defines'](function(){
ig['Asset']={

};
ig['Asset']['image']=function(_0x3a1f84,_0x439c21,_0x57a583){
imgCache[_0x3a1f84]?imgCache[_0x3a1f84]['path']['img']=_0x439c21:imgCache[_0x3a1f84]={
'path':{
'img':_0x439c21,'json':''
}
};
_0x3a1f84=new ig['Image'](_0x439c21);
_0x3a1f84['load'](_0x57a583);
ig['Image']['cache'][_0x439c21]=_0x3a1f84;

};
ig['Asset']['json']=function(_0x94d3a5,_0x51c3b1,_0x37c3ab){
_0x51c3b1=_SPRITESHEET[_0x94d3a5];
imgCache[_0x94d3a5]||(imgCache[_0x94d3a5]={
'path':{
'img':'','json':''
}
});
ig['Asset']['getJsonDataByKey'](_0x94d3a5)?console['log']('json\x20data\x20exists'):jsonCache[_0x94d3a5]=_0x51c3b1;
_0x37c3ab&&_0x37c3ab(_0x51c3b1,_0x94d3a5);

};
ig['Asset']['getJsonDataByKey']=function(_0x4ce17d){
var _0x5237f9=null;
(_0x4ce17d=jsonCache[_0x4ce17d])&&(_0x5237f9=_0x4ce17d);
return _0x5237f9;

};
ig['Asset']['getJsonDataByImageName']=function(_0xe0152e){
var _0x4e73fb=null,_0x25b599;
for(_0x25b599 in jsonCache){
var _0x5622c6=jsonCache[_0x25b599];
_0x5622c6['meta']['image']==_0xe0152e&&(_0x4e73fb=_0x5622c6);

}return _0x4e73fb;

};

});
ig['baked']=!0x0;
ig['module']('plugins.addon.call-asset')['defines'](function(){
ig['CallAsset']={

};
ig['CallAsset']['checkJson']=function(_0x50525a){
var _0x379219=[],_0x545308;
for(_0x545308 in jsonCache)for(var _0x14ba3b=jsonCache[_0x545308],_0x238b49=0x0;
_0x238b49<_0x14ba3b['frames']['length'];
_0x238b49++)if(_0x14ba3b['frames'][_0x238b49]['filename']==_0x50525a){
_0x379219['push'](_0x545308);
_0x379219['push'](_0x50525a);
break;

}return _0x379219;

};
ig['CallAsset']['searchSpriteData']=function(_0x4b6593,_0x5d7bcb){
var _0x4659b9=null;
if(!jsonCache[_0x4b6593])return null;
for(var _0x295e94=jsonCache[_0x4b6593]['frames'],_0x5a890e=0x0;
_0x5a890e<_0x295e94['length'];
_0x5a890e++){
var _0x16c0bb=_0x295e94[_0x5a890e];
if(_0x16c0bb['filename']==_0x5d7bcb){
_0x4659b9=_0x16c0bb;
break;

}
}return _0x4659b9;

};
ig['CallAsset']['addImage']=function(_0x3621db,_0x3e30e3,_0x29de27,_0x5e5791,_0x386d8e){
var _0xc83da2='';
if(0x1<_0x29de27['split']('.')['length'])_0xc83da2=_0x29de27;
else if(_0xc83da2=imgCache[_0x29de27])_0xc83da2=_0xc83da2['path']['img'];
else throw'Image\x20is\x20not\x20found\x20'+_0x29de27;
_0x5e5791=_0x5e5791?_0x5e5791:{

};
_0x386d8e=_0x386d8e?_0x386d8e:'ig.AddImage';
'string'==typeof _0x386d8e&&(_0x386d8e=stringToFunction(_0x386d8e));
return new _0x386d8e(_0x3621db,_0x3e30e3,_0xc83da2,_0x5e5791);

};
ig['CallAsset']['addFrameImage']=function(_0x3a0803,_0x3fe060,_0x4b9d74,_0x49a3d5,_0x5b5faf){
var _0x57bc41=ig['CallAsset']['checkJson'](_0x4b9d74);
if(0x2>_0x57bc41['length'])throw'not\x20a\x20frame\x20in\x20image',_0x4b9d74;
if(_0x3a0803=ig['CallAsset']['addImage'](_0x3a0803,_0x3fe060,_0x57bc41[0x0],_0x49a3d5,_0x5b5faf))_0x3a0803['frameName']=_0x4b9d74,_0x3a0803['setFrame'](),_0x3a0803['setProperty']();
return _0x3a0803;

};
ig['CallAsset']['addSprite']=function(_0xe8aa78,_0x505115,_0x2bf171,_0x123582,_0x299987){
var _0x36833c='';
if(0x1<_0x2bf171['split']('.')['length'])_0x36833c=_0x2bf171;
else if(_0x36833c=imgCache[_0x2bf171])_0x36833c=_0x36833c['path']['img'];
else throw'Image\x20is\x20not\x20found',_0x2bf171;
_0x123582=_0x123582?_0x123582:{

};
_0x299987=_0x299987?_0x299987:EntitySprite;
_0xe8aa78=ig['game']['spawnEntity'](_0x299987,_0xe8aa78,_0x505115,_0x123582);
_0xe8aa78['setProperties'](_0x36833c);
return _0xe8aa78;

};
ig['CallAsset']['addFrame']=function(_0x4ceda8,_0x4f1aa9,_0xe60aba,_0x54f4e0,_0x103b37){
var _0x1dd88a=ig['CallAsset']['checkJson'](_0xe60aba);
if(0x2>_0x1dd88a['length'])throw'not\x20a\x20frame\x20in\x20image';
if(_0x4ceda8=ig['CallAsset']['addSprite'](_0x4ceda8,_0x4f1aa9,_0x1dd88a[0x0],_0x54f4e0,_0x103b37))_0x4ceda8['frameName']=_0xe60aba,_0x4ceda8['setFrame'](),_0x4ceda8['setProperty']();
return _0x4ceda8;

};
ig['CallAsset']['addSpriter']=function(_0x4bc08f,_0x46e806,_0x446ffc,_0xecffac,_0x959cf5){
if(_0x446ffc=SpriterScml['cache'][imgCache[_0x446ffc]['path']['scml']])return _0xecffac=_0xecffac?_0xecffac:{

},_0x959cf5=_0x959cf5?_0x959cf5:EntitySpriterGroup,_0xecffac['scml']=_0x446ffc,ig['game']['addGroup'](_0x4bc08f,_0x46e806,_0xecffac,_0x959cf5);

};

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-image')['defines'](function(){
ig['CustomImage']=ig['Class']['extend']({
'x':0x0,'y':0x0,'children':[],'groupParent':null,'visible':!0x0,'canvasPos':{
'x':0x0,'y':0x0
},'setPosition':function(_0x1dcd64,_0x290194){
this['x']=_0x1dcd64;
this['y']=_0x290194;

},'pos':{
'x':0x0,'y':0x0,'setTo':function(_0x371867,_0x4c57cc){
this['x']=_0x371867;
this['y']=_0x4c57cc;

}
},'size':{
'x':0x0,'y':0x0
},'anchor':{
'x':0x0,'y':0x0,'setTo':function(_0x316625,_0x105cb5){
this['x']=_0x316625;
this['y']=0x0==_0x105cb5?_0x105cb5:_0x105cb5?_0x105cb5:this['x'];

}
},'scale':{
'x':0x1,'y':0x1,'setTo':function(_0x422c0e,_0x1f76ca){
this['x']=_0x422c0e;
this['y']=0x0==_0x1f76ca?_0x1f76ca:_0x1f76ca?_0x1f76ca:this['x'];

}
},'_scale':{
'x':0x1,'y':0x1,'setTo':function(_0x3fe056,_0x549f4f){
this['x']=_0x3fe056*ig['system']['scale'];
this['y']=0x0==_0x549f4f?_0x549f4f:_0x549f4f?_0x549f4f*ig['system']['scale']:this['x'];

}
},'lastScale':{
'x':0x0,'y':0x0,'setTo':function(_0x4c4bb,_0xb2d5bc){
this['x']=_0x4c4bb;
this['y']=0x0==_0xb2d5bc?0x0:_0xb2d5bc?_0xb2d5bc:this['x'];

}
},'inputEnabled':!0x1,'frameName':'','alpha':0x1,'currentPlay':'idle','angle':0x0,'_angle':0x0,'rotation':0x0,'_rotation':0x0,'exists':!0x0,'alive':!0x0,'_alive':!0x0,'data':null,'image':null,'loaded':!0x1,'width':0x0,'height':0x0,'init':function(_0x3f8ac8){
this['path']=_0x3f8ac8;
if(_0x3f8ac8=ig['Image']['cache'][_0x3f8ac8])this['image']=_0x3f8ac8,this['loaded']=!0x0;

},'ghostMode':function(){
this['_alive']=!0x1;
this['ghosting']();

},'ghosting':function(){
this['alive']=!0x1;
for(var _0x3d79b8=0x0;
_0x3d79b8<this['children']['length'];
_0x3d79b8++)this['children'][_0x3d79b8]['ghosting']();

},'revive':function(){
this['_alive']=this['alive']=!0x0;
for(var _0x13021e=0x0;
_0x13021e<this['children']['length'];
_0x13021e++){
var _0x4e53a8=this['children'][_0x13021e];
_0x4e53a8['_alive']&&_0x4e53a8['revive']();

}
},'sorting':function(){
for(var _0x24d264=[],_0x4ca881=0x0;
_0x4ca881<this['children']['length'];
_0x4ca881++){
var _0x39fd4a=this['children'][_0x4ca881];
_0x39fd4a&&_0x39fd4a['exists']&&_0x24d264['push'](_0x39fd4a);

}this['children']=[];
for(_0x4ca881=0x0;
_0x4ca881<_0x24d264['length'];
_0x4ca881++)this['children']['push'](_0x24d264[_0x4ca881]);

},'update':function(){
this['sorting']();

},'draw':function(_0x2693b2,_0x46e87b,_0x225b9a,_0x451697,_0xf9d377,_0x56fd33){
if(this['loaded']&&this['visible']){
_0x225b9a=_0x225b9a?_0x225b9a:0x0;
_0x451697=_0x451697?_0x451697:0x0;
_0xf9d377=_0xf9d377?_0xf9d377:this['width'];
_0x56fd33=_0x56fd33?_0x56fd33:this['height'];
var _0x482493=0x0,_0x2bdb5f=0x0,_0x2fb1a4=_0xf9d377,_0x47237f=_0x56fd33,_0x359c83=_0xf9d377,_0x5c2ceb=_0x56fd33;
if(this['curFrameData']){
this['curFrameData']['trimmed']&&(_0x482493=this['curFrameData']['spriteSourceSize']['x'],_0x2bdb5f=this['curFrameData']['spriteSourceSize']['y']);
var _0x359c83=this['curFrameData']['frame']['w'],_0x5c2ceb=this['curFrameData']['frame']['h'],_0x2fb1a4=_0x482493+_0x359c83,_0x1349c6=_0x2bdb5f+_0x5c2ceb,_0xb00534=0x0,_0x47237f=0x0;
_0xf9d377<_0x2fb1a4&&(_0xb00534=_0x2fb1a4-_0xf9d377);
_0x56fd33<_0x1349c6&&(_0x47237f=_0x1349c6-_0x56fd33);
_0x2fb1a4=_0x359c83-_0xb00534;
_0x47237f=_0x5c2ceb-_0x47237f;
if(0x0>=_0x2fb1a4||0x0>=_0x47237f)return;

}_0x2693b2+=_0x482493;
_0x46e87b+=_0x2bdb5f;
ig['system']['context']['save']();
this['image']['draw'](_0x2693b2,_0x46e87b,_0x225b9a,_0x451697,_0x2fb1a4,_0x47237f);
ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.raw-image')['requires']('plugins.addon.custom-image')['defines'](function(){
ig['RawImage']=ig['CustomImage']['extend']({
'name':'Raw\x20Image','sourceX':0x0,'sourceY':0x0,'spriteData':null,'isReady':!0x1,'frameName':'','_frameName':'','imgWidth':0x0,'imgHeight':0x0,'curFrameData':null,'drawSize':{
'x':0x0,'y':0x0
},'fullSize':{
'x':0x0,'y':0x0
},'init':function(_0x5ef930,_0xad52b3){
ig['merge'](this,_0xad52b3);
this['imgName']='';
for(var _0xa1e384 in imgCache)imgCache[_0xa1e384]['path']['img']==_0x5ef930&&(this['imgName']=_0xa1e384);
this['parent'](_0x5ef930);
this['checkProperties']();

},'checkProperties':function(){
var _0x30b5ac=ig['Image']['cache'][this['path']],_0x3d5937=this['imgName']['split']('.'),_0x3d5937=jsonCache[_0x3d5937[0x0]];
if(_0x30b5ac)this['width']=_0x30b5ac['width'],this['height']=_0x30b5ac['height'];
else throw'image\x20hasn\x27t\x20been\x20loaded',this['imgName'];
_0x3d5937&&(this['spriteData']=_0x3d5937);
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['fullSize']['x']=this['size']['x'];
this['fullSize']['y']=this['size']['y'];
this['drawSize']['x']=this['width'];
this['drawSize']['y']=this['height'];

},'setFrame':function(){
if(this['spriteData']){
if(0x0==this['frameName']['length'])this['curFrameData']=null,this['sourceY']=this['sourceX']=0x0,this['width']=this['image']['width'],this['height']=this['image']['height'],this['size']['x']=this['width'],this['size']['y']=this['height'],this['fullSize']['x']=this['size']['x'],this['fullSize']['y']=this['size']['y'],this['drawSize']['x']=this['size']['x'],this['drawSize']['y']=this['size']['y'];
else{
var _0x1b7186=ig['CallAsset']['searchSpriteData'](this['imgName'],this['frameName']);
if(_0x1b7186)this['sourceX']=_0x1b7186['frame']['x'],this['sourceY']=_0x1b7186['frame']['y'],this['width']=_0x1b7186['sourceSize']['w'],this['height']=_0x1b7186['sourceSize']['h'],this['size']['x']=_0x1b7186['sourceSize']['w'],this['size']['y']=_0x1b7186['sourceSize']['h'],this['fullSize']['x']=this['size']['x'],this['fullSize']['y']=this['size']['y'],this['drawSize']['x']=this['size']['x'],this['drawSize']['y']=this['size']['y'],this['curFrameData']=_0x1b7186;
else throw'wrong\x20frame\x20name',this['frameName'];

}this['_frameName']=this['frameName'];

}else this['frameName']=this['_frameName'];

},'update':function(){
this['parent']();
this['_frameName']!=this['frameName']&&this['setFrame']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.sprite-animation')['requires']('plugins.addon.raw-image')['defines'](function(){
ig['SpriteAnimationSheet']=ig['RawImage']['extend']({
'init':function(_0x23f628,_0x3f11ef,_0x520b1d,_0x3a8fe5){
this['parent'](_0x520b1d,_0x3a8fe5);
this['x']=_0x23f628;
this['y']=_0x3f11ef;

},'draw':function(_0x2bcffe,_0x5d5734){
0x1>this['size']['x']||0x1>this['size']['y']?(this['checkProperties'](),this['setFrame'](),this['spriteParent']['width']=this['width'],this['spriteParent']['height']=this['height'],this['spriteParent']['size']['x']=this['width'],this['spriteParent']['size']['y']=this['height']):0x1>this['drawSize']['x']||0x1>this['drawSize']['y']||(_0x2bcffe=!isNaN(_0x2bcffe)?_0x2bcffe:0x0,_0x5d5734=!isNaN(_0x5d5734)?_0x5d5734:0x0,this['parent'](_0x2bcffe,_0x5d5734,this['sourceX'],this['sourceY'],this['drawSize']['x'],this['drawSize']['y']));

}
});
ig['SpriteAnimation']=ig['Class']['extend']({
'timer':null,'sequence':[],'frame':0x0,'tile':0x0,'loopCount':0x0,'isPlaying':!0x1,'init':function(_0xb3838f,_0x512e32,_0x3c0e4b,_0x30873f,_0x4f2720){
this['spriteParent']=_0x4f2720;
this['sheet']=_0xb3838f;
this['pivot']={
'x':_0xb3838f['width']/0x2,'y':_0xb3838f['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x512e32;
this['sequence']=_0x3c0e4b;
this['stop']=!!_0x30873f;
this['tile']=this['sequence'][0x0];
this['onComplete']=new ig['AddSignal'](_0x4f2720);
this['onLoop']=new ig['AddSignal'](_0x4f2720);
this['onEnterFrame']=new ig['AddSignal'](_0x4f2720);
this['onStart']=new ig['AddSignal'](_0x4f2720);
this['isStarting']=this['isLooping']=this['isComplete']=!0x1;
this['prevFrame']=this['frame'];
this['isPaused']=!0x1;

},'setFrame':function(){
this['sheet']['frameName']=this['tile'];
this['sheet']['setFrame']();
this['sheet']['frameName']==this['tile']&&(this['spriteParent']['frameName']=this['tile'],this['spriteParent']['_frameName']=this['spriteParent']['frameName'],this['spriteParent']['width']=this['sheet']['width'],this['spriteParent']['height']=this['sheet']['height'],this['spriteParent']['setScale'](this['spriteParent']['scale']['x'],this['spriteParent']['scale']['y']));

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
this['setFrame']();
return this;

},'gotoFrame':function(_0x1e9da9){
this['timer']['set'](this['frameTime']*-_0x1e9da9-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'pause':function(){
this['isPaused']=!0x0;

},'resume':function(){
this['timer']=new ig['Timer']();
this['isPaused']=!0x1;

},'update':function(){
if(!this['isPaused']){
var _0xa667d5=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0xa667d5/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0xa667d5%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];
0x0==this['frame']&&0x0==this['loopCount']?this['isStarting']||(this['isStarting']=!0x0,this['onStart']['dispatch']()):this['isStarting']=!0x1;
0x0==this['frame']&&0x0<this['loopCount']?this['isLooping']||(this['isLooping']=!0x0,this['onLoop']['dispatch']()):this['isLooping']&&(this['isLooping']=!0x1);
this['prevFrame']!=this['frame']&&(this['prevFrame']=this['frame'],this['setFrame'](),this['onEnterFrame']['dispatch']());
this['stop']&&0x0<this['loopCount']?this['isComplete']||(this['isComplete']=!0x0,this['isPlaying']=!0x1,this['onComplete']['dispatch']()):this['isComplete']=!0x1;

}
}
});
ig['GenerateFrameNames']=function(_0x514d7e,_0x16ff54,_0x5937ca,_0x333435,_0xbadbc1){
void 0x0===_0x333435&&(_0x333435='');
var _0x412718=[],_0x495f4f='';
if(_0x16ff54<_0x5937ca)for(;
_0x16ff54<=_0x5937ca;
_0x16ff54++){
_0x495f4f='';
if('number'===typeof _0xbadbc1){
var _0x163061=_0x16ff54['toString']();
if(_0x163061['length']<_0xbadbc1)for(var _0x107ac2=_0xbadbc1-_0x163061['length'],_0x111421=0x0;
_0x111421<_0x107ac2;
_0x111421++)_0x495f4f+='0';
_0x495f4f+=_0x163061;

}else _0x495f4f=_0x16ff54['toString']();
_0x495f4f=_0x514d7e+_0x495f4f+_0x333435;
_0x412718['push'](_0x495f4f);

}else for(;
_0x16ff54>=_0x5937ca;
_0x16ff54--){
if('number'===typeof _0xbadbc1){
_0x163061=_0x16ff54['toString']();
if(_0x163061['length']<_0xbadbc1){
_0x107ac2=_0xbadbc1-_0x163061['length'];
for(_0x111421=0x0;
_0x111421<_0x107ac2;
_0x111421++)_0x495f4f+='0';

}_0x495f4f+=_0x163061;

}else _0x495f4f=_0x16ff54['toString']();
_0x495f4f=_0x514d7e+_0x495f4f+_0x333435;
_0x412718['push'](_0x495f4f);

}return _0x412718;

};

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.custom-entity')['requires']('impact.entity')['defines'](function(){
EntityPos=ig['Class']['extend']({
'x':0x0,'y':0x0,'init':function(_0x437344){
this['parentObj']=_0x437344;
this['x']=_0x437344['x'];
this['y']=_0x437344['y'];

},'setTo':function(_0x6fa0da,_0x25dd10){
this['x']=_0x6fa0da?_0x6fa0da:this['x'];
this['y']=_0x25dd10?_0x25dd10:this['y'];
this['parentObj']['x']=this['x'];
this['parentObj']['y']=this['y'];

}
});
EntityCustomEntity=ig['Entity']['extend']({
'name':'Entity','exists':!0x0,'alive':!0x0,'_alive':!0x0,'visible':!0x0,'_visible':!0x0,'zIndex':-0x1,'isResponsive':!0x0,'x':0x0,'y':0x0,'canvasPos':{
'x':0x0,'y':0x0
},'setPosition':function(_0x3cd7f9,_0x4b1e61){
this['x']=_0x3cd7f9?_0x3cd7f9:this['x'];
this['y']=_0x4b1e61?_0x4b1e61:this['x'];

},'children':[],'groupParent':null,'anchor':{
'x':0x0,'y':0x0,'setTo':function(_0x33ce0f,_0x259d1b){
this['x']=_0x33ce0f;
this['y']=0x0==_0x259d1b?0x0:_0x259d1b?_0x259d1b:this['x'];

}
},'scale':{
'x':0x1,'y':0x1,'setTo':function(_0x349fed,_0x3beeff){
this['x']=_0x349fed;
this['y']=0x0==_0x3beeff?0x0:_0x3beeff?_0x3beeff:this['x'];

}
},'_scale':{
'x':0x1,'y':0x1,'setTo':function(_0xba5a01,_0x7155ef){
this['x']=Math['abs'](_0xba5a01)*ig['system']['scale'];
this['y']=0x0==_0x7155ef?0x0:_0x7155ef?Math['abs'](_0x7155ef)*ig['system']['scale']:this['x'];

}
},'inputEnabled':!0x1,'frameName':'','alpha':0x1,'currentPlay':'idle','width':0x0,'height':0x0,'angle':0x0,'_angle':0x0,'rotation':0x0,'_rotation':0x0,'isClicked':!0x1,'lastScale':{
'x':0x0,'y':0x0,'setTo':function(_0x5bafd7,_0x3378d7){
this['x']=_0x5bafd7;
this['y']=0x0==_0x3378d7?0x0:_0x3378d7?_0x3378d7:this['x'];

}
},'gravityFactor':0x0,'forseenVisible':!0x1,'isCameraLock':!0x1,'init':function(_0x274cfb,_0x2912b7,_0x4d3107){
this['parent'](_0x274cfb,_0x2912b7,_0x4d3107);
this['position']=new EntityPos(this);

},'setProperty':function(){

},'setRotation':function(_0x2fbaab){
this['_rotation']=_0x2fbaab;
this['angle']=this['rotation']['toDeg']();

},'setAngle':function(_0x437479){
this['_angle']=_0x437479;
this['rotation']=this['angle']['toRad']();

},'getBounds':function(_0x41dde9,_0x288960,_0x5f40fd,_0x3a47c7){
for(var _0x5e507d=0x0;
_0x5e507d<this['children']['length'];
_0x5e507d++){
var _0x488bfc=this['children'][_0x5e507d];
_0x488bfc&&_0x488bfc['exists']&&_0x488bfc['getBounds']&&(_0x488bfc=_0x488bfc['getBounds'](),null==_0x41dde9?_0x41dde9=_0x488bfc['x']:_0x488bfc['x']<_0x41dde9&&(_0x41dde9=_0x488bfc['x']),null==_0x288960?_0x288960=_0x488bfc['right']:_0x488bfc['right']>_0x288960&&(_0x288960=_0x488bfc['right']),null==_0x5f40fd?_0x5f40fd=_0x488bfc['y']:_0x488bfc['y']<_0x5f40fd&&(_0x5f40fd=_0x488bfc['y']),null==_0x3a47c7?_0x3a47c7=_0x488bfc['bottom']:_0x488bfc['bottom']>_0x3a47c7&&(_0x3a47c7=_0x488bfc['bottom']));

}return ig['game']['geom']['rectangle'](_0x41dde9,_0x5f40fd,_0x288960-_0x41dde9,_0x3a47c7-_0x5f40fd);

},'toLocal':function(_0x1466ab,_0xeb5e65){
return new Vector2(_0x1466ab-this['pos']['x'],_0xeb5e65-this['pos']['y']);

},'toGlobal':function(_0x24031b,_0x22fdd9){
return ig['World']['parentPos'](this,_0x24031b,_0x22fdd9);

},'updateChildren':function(){
for(var _0x388b18=0x0;
_0x388b18<this['children']['length'];
_0x388b18++){
var _0x4f9df5=this['children'][_0x388b18];
_0x4f9df5&&_0x4f9df5['exists']&&_0x4f9df5['alive']&&_0x4f9df5['update']&&_0x4f9df5['update']();

}this['visible']!=this['_visible']&&(this['_visible']=this['visible']);

},'drawChildren':function(){
for(var _0x47ca68=0x0;
_0x47ca68<this['children']['length'];
_0x47ca68++){
var _0x4012b2=this['children'][_0x47ca68];
_0x4012b2&&_0x4012b2['exists']&&_0x4012b2['alive']&&_0x4012b2['draw']&&_0x4012b2['draw']();

}
},'ghostMode':function(){
this['_alive']=!0x1;
this['ghosting']();

},'ghosting':function(){
this['alive']=!0x1;
for(var _0x55498a=0x0;
_0x55498a<this['children']['length'];
_0x55498a++)this['children'][_0x55498a]['ghosting']();

},'revive':function(){
this['_alive']=this['alive']=!0x0;
for(var _0x49397b=0x0;
_0x49397b<this['children']['length'];
_0x49397b++){
var _0x59e9ad=this['children'][_0x49397b];
_0x59e9ad['_alive']&&_0x59e9ad['revive']();

}
},'sorting':function(){
for(var _0x895087=[],_0x4b73ac=0x0;
_0x4b73ac<this['children']['length'];
_0x4b73ac++){
var _0x518399=this['children'][_0x4b73ac];
_0x518399&&_0x518399['exists']&&_0x895087['push'](_0x518399);

}this['children']=[];
for(_0x4b73ac=0x0;
_0x4b73ac<_0x895087['length'];
_0x4b73ac++)this['children']['push'](_0x895087[_0x4b73ac]);

},'kill':function(){
this['exists']=!0x1;
for(var _0x94e655=0x0;
_0x94e655<this['children']['length'];
_0x94e655++)this['children'][_0x94e655]['kill']();
ig['game']['checkZIndexGroups']();
this['clearContext']();
this['parent']();

},'clearContext':function(){
var _0xbbdf77=ig['system']['context'];
_0xbbdf77['save']();
_0xbbdf77['clearRect'](this['pos']['x'],this['pos']['y'],this['width'],this['height']);
_0xbbdf77['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-animation')['requires']('impact.animation','plugins.addon.raw-image','plugins.addon.add-signal')['defines'](function(){
ig['CustomAnimSheet']=ig['AnimationSheet']['extend']({
'init':function(_0x2feb78,_0xd028ce,_0x28f6bc){
var _0x52d89a=ig['Image']['cache'][_0x2feb78];
_0x52d89a||(_0x52d89a=new ig['Image'](_0x2feb78));
this['image']=_0x52d89a;
this['width']=_0xd028ce;
this['height']=_0x28f6bc;

}
});
ig['CustomAnimation']=ig['Animation']['extend']({
'isPlaying':!0x1,'init':function(_0x3aee16,_0x3f0048,_0x28f2f3,_0x222eb8,_0x2f63ff){
this['parent'](_0x3aee16,_0x3f0048,_0x28f2f3,_0x222eb8);
this['onComplete']=new ig['AddSignal'](_0x2f63ff);
this['onLoop']=new ig['AddSignal'](_0x2f63ff);
this['onEnterFrame']=new ig['AddSignal'](_0x2f63ff);
this['onStart']=new ig['AddSignal'](_0x2f63ff);
this['isStarting']=this['isLooping']=this['isComplete']=!0x1;
this['prevFrame']=this['frame'];
this['isPaused']=!0x1;

},'update':function(){
this['isPaused']||(this['parent'](),0x0==this['frame']&&0x0==this['loopCount']?this['isStarting']||(this['isStarting']=!0x0,this['onStart']['dispatch']()):this['isStarting']=!0x1,0x0==this['frame']&&0x0<this['loopCount']?this['isLooping']||(this['isLooping']=!0x0,this['onLoop']['dispatch']()):this['isLooping']&&(this['isLooping']=!0x1),this['prevFrame']!=this['frame']&&(this['prevFrame']=this['frame'],this['onEnterFrame']['dispatch']()),this['stop']&&0x0<this['loopCount']?this['isComplete']||(this['isComplete']=!0x0,this['isPlaying']=!0x1,this['onComplete']['dispatch']()):this['isComplete']=!0x1);

},'draw':function(_0xf21308,_0x39bf50){
var _0x2fd85f=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0xf21308>ig['system']['width']||_0x39bf50>ig['system']['height']||0x0>_0xf21308+_0x2fd85f||0x0>_0x39bf50+_0x2fd85f||0x1>this['sheet']['width']||0x1>this['sheet']['height']||this['sheet']['image']['drawTile'](_0xf21308,_0x39bf50,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.sprite')['requires']('game.entities.addon.custom-entity','plugins.addon.raw-image','plugins.addon.custom-animation','plugins.addon.sprite-animation','plugins.addon.add-signal')['defines'](function(){
EntitySprite=EntityCustomEntity['extend']({
'name':'Sprite','type':ig['Entity']['TYPE']['A'],'setAnimSheet':{

},'setAnims':{

},'typeSprite':0x0,'init':function(_0x1ee7e8,_0x6f356a,_0x2ecbd8){
this['x']=_0x1ee7e8;
this['y']=_0x6f356a;
this['onClick']=new ig['AddSignal'](this);
this['onRelease']=new ig['AddSignal'](this);
this['parent'](_0x1ee7e8,_0x6f356a,_0x2ecbd8);

},'setProperties':function(_0x28c295){
this['_frameName']=this['frameName']='';
this['anims']={

};
this['currentAnim']=null;
this['imgName']='';
for(var _0x3b3437 in imgCache)imgCache[_0x3b3437]['path']['img']==_0x28c295&&(this['imgName']=_0x3b3437);
this['path']=_0x28c295;
this['animSheet']=ig['CallAsset']['addImage'](0x0,0x0,this['imgName'],{
'spriteParent':this
},'ig.SpriteAnimationSheet');
this['width']=this['animSheet']['width'];
this['height']=this['animSheet']['height'];
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['update']();

},'addAnim':function(_0x373f1a,_0x46ff10,_0x560f56,_0x3180d7){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x373f1a+'\x20to.';
_0x46ff10=new ig['SpriteAnimation'](this['animSheet'],_0x46ff10,_0x560f56,_0x3180d7,this);
return this['anims'][_0x373f1a]=_0x46ff10;

},'playAnim':function(_0x20b2e8){
var _0x3af2d5=this['anims'][_0x20b2e8];
_0x3af2d5&&!_0x3af2d5['isPlaying']&&(this['currentPlay']=_0x20b2e8,this['currentAnim']=_0x3af2d5,this['currentAnim']['isPlaying']=!0x0,this['currentAnim']['rewind']());

},'stopAnim':function(_0x196065){
if((_0x196065=this['anims'][_0x196065])&&_0x196065['isPlaying'])this['currentAnim']['isPlaying']=!0x1,this['currentPlay']='',this['currentAnim']=null,_0x196065['rewind']();

},'addChild':function(_0x16b99e){
_0x16b99e['groupParent']=this;
this['children']['push'](_0x16b99e);
ig['game']['checkZIndexGroups']();
_0x16b99e['setProperty']&&_0x16b99e['setProperty']();

},'removeChild':function(_0x3a1f90){
var _0x145313=this['children']['indexOf'](_0x3a1f90);
this['children']['splice'](_0x145313,0x1);
_0x3a1f90['zIndex']=-0x1;
_0x3a1f90['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'setScale':function(_0x7db682,_0x8e7faa){
this['scale']['setTo'](_0x7db682,_0x8e7faa);
this['lastScale']['setTo'](_0x7db682,_0x8e7faa);
this['_scale']['setTo'](Math['abs'](_0x7db682),Math['abs'](_0x8e7faa));

},'getBounds':function(){
var _0x498c20=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
return this['parent'](_0x498c20['x'],_0x498c20['right'],_0x498c20['y'],_0x498c20['bottom']);

},'setProperty':function(){
var _0x4c170c=this['width'],_0x5d87b9=this['height'],_0xfb61f6=-(_0x4c170c*this['anchor']['x']),_0x83a0a=-(_0x5d87b9*this['anchor']['y']),_0x118693=ig['game']['screen']['x'],_0x1be82f=ig['game']['screen']['y'];
this['isCameraLock']&&(_0x1be82f=_0x118693=0x0);
_0x5d87b9=ig['game']['geom']['rectangle'](_0xfb61f6,_0x83a0a,_0x4c170c,_0x5d87b9);
_0x4c170c=[];
_0x4c170c[0x0]={
'x':_0x5d87b9['x'],'y':_0x5d87b9['y']
};
_0x4c170c[0x1]={
'x':_0x5d87b9['right'],'y':_0x5d87b9['y']
};
_0x4c170c[0x2]={
'x':_0x5d87b9['right'],'y':_0x5d87b9['bottom']
};
_0x4c170c[0x3]={
'x':_0x5d87b9['x'],'y':_0x5d87b9['bottom']
};
for(_0x5d87b9=0x0;
_0x5d87b9<_0x4c170c['length'];
_0x5d87b9++)_0xfb61f6=ig['World']['parentPos'](this,_0x4c170c[_0x5d87b9]['x'],_0x4c170c[_0x5d87b9]['y']),_0x4c170c[_0x5d87b9]={
'x':_0xfb61f6['x'],'y':_0xfb61f6['y']
};
_0x4c170c=ig['World']['getBounds'](_0x4c170c);
this['pos']['x']=_0x4c170c['x']-_0x118693;
this['pos']['y']=_0x4c170c['y']-_0x1be82f;
ig['game']['useResponsive']&&this['isResponsive']&&(_0x118693=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x118693['x'],this['pos']['y']=_0x118693['y']);
this['size']['x']=_0x4c170c['width'];
this['size']['y']=_0x4c170c['height'];
_0x118693=this['lastScale']['y'];
_0x1be82f=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x1be82f!=_0x118693)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x3)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x3)),this['setScale'](this['scale']['x'],this['scale']['y']);
(this['position']['x']!=this['x']||this['position']['y']!=this['y'])&&this['position']['setTo'](this['x'],this['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);

},'update':function(){
this['exists']&&!(0x0>this['zIndex'])&&(this['_frameName']!=this['frameName']&&this['setFrame'](),this['updateVel'](),this['setProperty'](),this['sorting'](),this['currentAnim']&&this['currentAnim']['update'](),this['updateChildren'](),this['isClicked']&&(ig['input']['state']('click')||this['released']()));

},'setFrame':function(){
this['animSheet']['frameName']=this['frameName'];
this['animSheet']['setFrame']();
this['animSheet']['frameName']==this['frameName']&&(this['_frameName']=this['frameName'],this['width']=this['animSheet']['width'],this['height']=this['animSheet']['height']);

},'draw':function(){
if(this['exists']&&!(ig['game']['addOnReady']&&0x0>this['zIndex'])&&this['visible']){
var _0x18c58e=ig['game']['screen']['x'],_0x377760=ig['game']['screen']['y'];
this['isCameraLock']&&(_0x377760=_0x18c58e=0x0);
var _0x44905d=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x18c58e=_0x44905d['x']+this['x']-_0x18c58e,_0x377760=_0x44905d['y']+this['y']-_0x377760;
curState();
ig['game']['useResponsive']&&this['isResponsive']&&(_0x377760=ig['responsive']['toAnchor'](_0x18c58e,_0x377760,ig['game']['anchorType']),_0x18c58e=_0x377760['x'],_0x377760=_0x377760['y']);
var _0x2d0911=_0x44905d=0x1;
0x0>this['scale']['x']&&(_0x44905d=-0x1);
0x0>this['scale']['y']&&(_0x2d0911=-0x1);
var _0x3692ae=ig['system']['context'];
_0x3692ae['save']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']*=this['alpha']);
_0x3692ae['translate'](ig['system']['getDrawPos'](_0x18c58e),ig['system']['getDrawPos'](_0x377760));
_0x3692ae['rotate'](this['rotation']);
_0x3692ae['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x44905d||0x0>_0x2d0911)_0x3692ae['save'](),_0x3692ae['scale'](_0x44905d,_0x2d0911);
this['animSheet']['draw'](-(this['width']*this['anchor']['x']),-(this['height']*this['anchor']['y']));
_0x3692ae['translate'](ig['system']['getDrawPos'](-_0x18c58e),ig['system']['getDrawPos'](-_0x377760));
this['drawChildren']();
(0x0>_0x44905d||0x0>_0x2d0911)&&_0x3692ae['restore']();
_0x3692ae['restore']();

}
},'clicked':function(){
this['isClicked']||(this['isClicked']=!0x0,this['onClick']['dispatch'](this));

},'released':function(){
this['isClicked']&&(this['isClicked']=!0x1,this['onRelease']['dispatch'](this));

},'updateVel':function(){
this['last']['x']=this['x'];
this['last']['y']=this['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x1c0d59=ig['game']['collisionMap']['trace'](this['x'],this['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x1c0d59);

},'handleMovementTrace':function(_0x47df53){
this['standing']=!0x1;
_0x47df53['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x47df53['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x47df53['collision']['slope']){
var _0x1f11c=_0x47df53['collision']['slope'];
if(0x0<this['bounciness']){
var _0x25d2be=this['vel']['x']*_0x1f11c['nx']+this['vel']['y']*_0x1f11c['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x1f11c['nx']*_0x25d2be)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x1f11c['ny']*_0x25d2be)*this['bounciness'];

}else _0x25d2be=(this['vel']['x']*_0x1f11c['x']+this['vel']['y']*_0x1f11c['y'])/(_0x1f11c['x']*_0x1f11c['x']+_0x1f11c['y']*_0x1f11c['y']),this['vel']['x']=_0x1f11c['x']*_0x25d2be,this['vel']['y']=_0x1f11c['y']*_0x25d2be,_0x1f11c=Math['atan2'](_0x1f11c['x'],_0x1f11c['y']),_0x1f11c>this['slopeStanding']['min']&&_0x1f11c<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['x']=_0x47df53['pos']['x'];
this['y']=_0x47df53['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.group')['requires']('game.entities.addon.custom-entity')['defines'](function(){
EntityGroup=EntityCustomEntity['extend']({
'name':'Group','init':function(_0x4aa5f8,_0x5b2978,_0x580ae2){
this['x']=_0x4aa5f8?_0x4aa5f8:0x0;
this['y']=_0x5b2978?_0x5b2978:0x0;
this['parent'](_0x4aa5f8,_0x5b2978,_0x580ae2);

},'add':function(_0xcbd81a){
_0xcbd81a['groupParent']=this;
this['children']['push'](_0xcbd81a);
ig['game']['checkZIndexGroups']();
_0xcbd81a['setProperty']&&_0xcbd81a['setProperty']();
this['setLength']();

},'remove':function(_0x1cde52){
var _0x11cbda=this['children']['indexOf'](_0x1cde52);
this['children']['splice'](_0x11cbda,0x1);
_0x1cde52['zIndex']=-0x1;
_0x1cde52['groupParent']=null;
ig['game']['checkZIndexGroups']();
_0x1cde52['setProperty']&&_0x1cde52['setProperty']();
this['setLength']();

},'removeAll':function(){
for(var _0x30f24e=0x0;
_0x30f24e<this['children']['length'];
_0x30f24e++){
var _0x110aa5=this['children'][_0x30f24e];
_0x110aa5['zIndex']=-0x1;
_0x110aa5['groupParent']=null;

}this['children']=[];
ig['game']['checkZIndexGroups']();
this['setProperty']();
this['setLength']();

},'bringToTop':function(_0x52f66f){
var _0x4f97de=this['children']['indexOf'](_0x52f66f);
0x0>_0x4f97de||(this['children']['splice'](_0x4f97de,0x1),this['children']['push'](_0x52f66f),ig['game']['checkZIndexGroups']());

},'sendToBack':function(_0x2b5cb1){
var _0x11d50f=this['children']['indexOf'](_0x2b5cb1);
0x0>_0x11d50f||(this['children']['splice'](_0x11d50f,0x1),this['children']['splice'](0x0,0x0,_0x2b5cb1),ig['game']['checkZIndexGroups']());

},'getBounds':function(){
return this['parent'](this['pos']['x'],this['pos']['x'],this['pos']['y'],this['pos']['y']);

},'setProperty':function(){
var _0x23a77e=this['groupParent']?ig['World']['parentPos'](this['groupParent'],this['x'],this['y']):{
'x':this['x'],'y':this['y']
},_0x31469c=_0x23a77e['x'],_0x23a77e=_0x23a77e['y'],_0x5f2993=ig['game']['screen']['x'],_0x58bfc6=ig['game']['screen']['y'];
this['isCameraLock']&&(_0x58bfc6=_0x5f2993=0x0);
this['pos']['x']=_0x31469c-_0x5f2993;
this['pos']['y']=_0x23a77e-_0x58bfc6;
ig['game']['useResponsive']&&this['isResponsive']&&(_0x31469c=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x31469c['x'],this['pos']['y']=_0x31469c['y']);
_0x31469c=this['lastScale']['y'];
_0x23a77e=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x23a77e!=_0x31469c)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x2)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x2)),this['setScale'](this['scale']['x'],this['scale']['y']);
(this['position']['x']!=this['x']||this['position']['y']!=this['y'])&&this['position']['setTo'](this['x'],this['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);
this['anchor']['setTo'](0x0);

},'setScale':function(_0x3892b0,_0x5c1d88){
this['scale']['setTo'](_0x3892b0,_0x5c1d88);
this['lastScale']['setTo'](_0x3892b0,_0x5c1d88);
this['_scale']['setTo'](_0x3892b0,_0x5c1d88);

},'setLength':function(){
var _0x88063f=this['getBounds']();
this['width']=_0x88063f['width'];
this['height']=_0x88063f['height'];
this['size']['x']=this['width'];
this['size']['y']=this['height'];

},'sortByYAscending':function(){
for(var _0x43cf5a=[];
_0x43cf5a['length']<this['children']['length'];
){
for(var _0x1a6964=null,_0x5aea3d=0x0;
_0x5aea3d<this['children']['length'];
_0x5aea3d++){
var _0x4505db=this['children'][_0x5aea3d];
if(!(0x0<=_0x43cf5a['indexOf'](_0x4505db)))if(_0x1a6964){
var _0x48601c=_0x4505db['getBounds'](),_0x48601c=_0x48601c['y']+_0x48601c['height'],_0x216076=_0x1a6964['getBounds']();
_0x48601c<_0x216076['y']+_0x216076['height']&&(_0x1a6964=_0x4505db);

}else _0x1a6964=_0x4505db;

}_0x43cf5a['push'](_0x1a6964);

}this['children']=[];
for(_0x5aea3d=0x0;
_0x5aea3d<_0x43cf5a['length'];
_0x5aea3d++)_0x4505db=_0x43cf5a[_0x5aea3d],this['children']['push'](_0x4505db);
ig['game']['checkZIndexGroups']();
this['setLength']();

},'update':function(){
this['exists']&&!(ig['game']['addOnReady']&&0x0>this['zIndex'])&&(this['sorting'](),this['updateChildren'](),this['setLength'](),this['setProperty']());

},'draw':function(){
if(this['exists']&&!(ig['game']['addOnReady']&&0x0>this['zIndex'])&&this['visible']){
var _0xf07dd2=ig['game']['screen']['x'],_0x29a2a7=ig['game']['screen']['y'];
this['isCameraLock']&&(_0x29a2a7=_0xf07dd2=0x0);
var _0x923c82=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0xf07dd2=_0x923c82['x']+this['x']-_0xf07dd2,_0x29a2a7=_0x923c82['y']+this['y']-_0x29a2a7;
ig['game']['useResponsive']&&this['isResponsive']&&(_0x29a2a7=ig['responsive']['toAnchor'](_0xf07dd2,_0x29a2a7,ig['game']['anchorType']),_0xf07dd2=_0x29a2a7['x'],_0x29a2a7=_0x29a2a7['y']);
var _0x5bfb93=_0x923c82=0x1;
0x0>this['scale']['x']&&(_0x923c82=-0x1);
0x0>this['scale']['y']&&(_0x5bfb93=-0x1);
var _0x2a5598=ig['system']['context'];
_0x2a5598['save']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']*=this['alpha']);
_0x2a5598['translate'](ig['system']['getDrawPos'](_0xf07dd2),ig['system']['getDrawPos'](_0x29a2a7));
_0x2a5598['rotate'](this['rotation']);
_0x2a5598['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x923c82||0x0>_0x5bfb93)_0x2a5598['save'](),_0x2a5598['scale'](_0x923c82,_0x5bfb93);
_0x2a5598['translate'](ig['system']['getDrawPos'](-_0xf07dd2),ig['system']['getDrawPos'](-_0x29a2a7));
this['drawChildren']();
(0x0>_0x923c82||0x0>_0x5bfb93)&&_0x2a5598['restore']();
_0x2a5598['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.add-image')['requires']('plugins.addon.raw-image')['defines'](function(){
ig['ImagePosition']=ig['Class']['extend']({
'x':0x0,'y':0x0,'init':function(_0xec13f7){
this['parentObj']=_0xec13f7;
this['x']=_0xec13f7['x'];
this['y']=_0xec13f7['y'];

},'setTo':function(_0xe484f5,_0xe01131){
this['x']=_0xe484f5?_0xe484f5:this['x'];
this['y']=_0xe01131?_0xe01131:this['y'];
this['parentObj']['x']=this['x'];
this['parentObj']['y']=this['y'];

}
});
ig['AddImage']=ig['RawImage']['extend']({
'name':'Image','sourceX':0x0,'sourceY':0x0,'spriteData':null,'isReady':!0x1,'isResponsive':!0x0,'isCameraLock':!0x1,'init':function(_0x2cc66b,_0x4bb1ee,_0x53aaea,_0x276ed6){
this['parent'](_0x53aaea,_0x276ed6);
this['x']=_0x2cc66b;
this['y']=_0x4bb1ee;
this['position']=new ig['ImagePosition'](this);

},'addChild':function(_0x184d02){
_0x184d02['groupParent']=this;
this['children']['push'](_0x184d02);
ig['game']['checkZIndexGroups']();

},'removeChild':function(_0x23f442){
var _0x75208a=this['children']['indexOf'](_0x23f442);
this['children']['splice'](_0x75208a,0x1);
_0x23f442['zIndex']=-0x1;
_0x23f442['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'setProperty':function(){
var _0x3a9c44=this['width'],_0x2ed808=this['height'],_0x376b71=-(_0x3a9c44*this['anchor']['x']),_0x4ab39a=-(_0x2ed808*this['anchor']['y']),_0x216fcd=ig['game']['screen']['x'],_0x313ff4=ig['game']['screen']['y'];
this['isCameraLock']&&(_0x313ff4=_0x216fcd=0x0);
_0x2ed808=ig['game']['geom']['rectangle'](_0x376b71,_0x4ab39a,_0x3a9c44,_0x2ed808);
_0x3a9c44=[];
_0x3a9c44[0x0]={
'x':_0x2ed808['x'],'y':_0x2ed808['y']
};
_0x3a9c44[0x1]={
'x':_0x2ed808['right'],'y':_0x2ed808['y']
};
_0x3a9c44[0x2]={
'x':_0x2ed808['right'],'y':_0x2ed808['bottom']
};
_0x3a9c44[0x3]={
'x':_0x2ed808['x'],'y':_0x2ed808['bottom']
};
for(_0x2ed808=0x0;
_0x2ed808<_0x3a9c44['length'];
_0x2ed808++)_0x376b71=ig['World']['parentPos'](this,_0x3a9c44[_0x2ed808]['x'],_0x3a9c44[_0x2ed808]['y']),_0x3a9c44[_0x2ed808]={
'x':_0x376b71['x'],'y':_0x376b71['y']
};
_0x3a9c44=ig['World']['getBounds'](_0x3a9c44);
this['pos']['x']=_0x3a9c44['x']-_0x216fcd;
this['pos']['y']=_0x3a9c44['y']-_0x313ff4;
ig['game']['useResponsive']&&this['isResponsive']&&(_0x216fcd=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x216fcd['x'],this['pos']['y']=_0x216fcd['y']);
this['size']['x']=_0x3a9c44['width'];
this['size']['y']=_0x3a9c44['height'];
_0x216fcd=this['lastScale']['y'];
_0x313ff4=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x313ff4!=_0x216fcd)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x3)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x3)),this['setScale'](this['scale']['x'],this['scale']['y']);
(this['position']['x']!=this['x']||this['position']['y']!=this['y'])&&this['position']['setTo'](this['x'],this['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);

},'setAngle':function(_0x26dcb9){
this['_angle']=_0x26dcb9;
this['rotation']=this['angle']['toRad']();

},'setRotation':function(_0x5e45df){
this['_rotation']=_0x5e45df;
this['angle']=this['rotation']['toDeg']();

},'getBounds':function(){
return ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

},'updateChildren':function(){
for(var _0x18a9c2=0x0;
_0x18a9c2<this['children']['length'];
_0x18a9c2++){
var _0x46d951=this['children'][_0x18a9c2];
_0x46d951&&_0x46d951['exists']&&_0x46d951['alive']&&_0x46d951['update']&&_0x46d951['update']();

}
},'drawChildren':function(){
for(var _0x3a6e75=0x0;
_0x3a6e75<this['children']['length'];
_0x3a6e75++){
var _0x5889f7=this['children'][_0x3a6e75];
_0x5889f7&&_0x5889f7['exists']&&_0x5889f7['alive']&&_0x5889f7['draw']&&_0x5889f7['draw']();

}
},'kill':function(){
this['exists']=!0x1;
for(var _0x346366=0x0;
_0x346366<this['children']['length'];
_0x346366++)this['children'][_0x346366]['kill']();
ig['game']['checkZIndexGroups']();
_0x346366=ig['system']['context'];
_0x346366['save']();
_0x346366['clearRect'](this['pos']['x'],this['pos']['y'],this['width'],this['height']);
_0x346366['restore']();

},'setScale':function(_0x341eb4,_0x1bee9c){
this['scale']['setTo'](_0x341eb4,_0x1bee9c);
this['lastScale']['setTo'](_0x341eb4,_0x1bee9c);
this['_scale']['setTo'](Math['abs'](_0x341eb4),Math['abs'](_0x1bee9c));

},'update':function(){
this['parent']();
this['setProperty']();
this['updateChildren']();

},'draw':function(){
if(this['exists']&&this['visible']&&this['alive'])if(0x1>this['size']['x']||0x1>this['size']['y'])this['checkProperties'](),this['setFrame']();
else if(!(0x1>this['drawSize']['x']||0x1>this['drawSize']['y'])){
var _0x432284=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x1adfbe=_0x432284['x'],_0x432284=_0x432284['y'],_0x2a6071=ig['game']['screen']['x'],_0xc4a8a1=ig['game']['screen']['y'];
this['isCameraLock']&&(_0xc4a8a1=_0x2a6071=0x0);
_0x1adfbe=_0x1adfbe+this['x']-_0x2a6071;
_0x432284=_0x432284+this['y']-_0xc4a8a1;
ig['game']['useResponsive']&&this['isResponsive']&&(_0x432284=ig['responsive']['toAnchor'](_0x1adfbe,_0x432284,ig['game']['anchorType']),_0x1adfbe=_0x432284['x'],_0x432284=_0x432284['y']);
var _0xc4a8a1=this['sourceX'],_0x2a6071=this['sourceY'],_0x527054=this['drawSize']['x'],_0x1ca6b7=this['drawSize']['y'],_0x4b6cfc=0x1,_0x38c687=0x1;
0x0>this['scale']['x']&&(_0x4b6cfc=-0x1);
0x0>this['scale']['y']&&(_0x38c687=-0x1);
this['rotation']['toDeg']();
var _0x1f88e8=this['width']*this['anchor']['x'],_0x114a6c=this['height']*this['anchor']['y'],_0x23bf50=ig['system']['context'];
_0x23bf50['save']();
0x1!=this['alpha']&&(_0x23bf50['globalAlpha']*=this['alpha']);
_0x23bf50['translate'](ig['system']['getDrawPos'](_0x1adfbe),ig['system']['getDrawPos'](_0x432284));
_0x23bf50['rotate'](this['rotation']);
_0x23bf50['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x4b6cfc||0x0>_0x38c687)_0x23bf50['save'](),_0x23bf50['scale'](_0x4b6cfc,_0x38c687);
_0x23bf50['translate'](ig['system']['getDrawPos'](-_0x1adfbe),ig['system']['getDrawPos'](-_0x432284));
_0x23bf50['translate'](ig['system']['getDrawPos'](_0x1adfbe-_0x1f88e8),ig['system']['getDrawPos'](_0x432284-_0x114a6c));
this['parent'](0x0,0x0,_0xc4a8a1,_0x2a6071,_0x527054,_0x1ca6b7,!0x1,!0x1);
_0x23bf50['translate'](ig['system']['getDrawPos'](-_0x1adfbe+_0x1f88e8),ig['system']['getDrawPos'](-_0x432284+_0x114a6c));
this['drawChildren']();
(0x0>_0x4b6cfc||0x0>_0x38c687)&&_0x23bf50['restore']();
ig['system']['context']['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.custom-text')['requires']('game.entities.addon.custom-entity','plugins.addon.add-signal')['defines'](function(){
EntityCustomText=EntityCustomEntity['extend']({
'name':'Text','fontType':'','fontSize':0xc,'lineSpacing':0x0,'fill':'#ffffff','wordWrap':!0x1,'wordWrapWidth':0x0,'stroke':'black','strokeThickness':0x0,'lines':[],'fontWeight':'normal','miterLimit':0x2,'textAnchor':{
'x':0x0,'y':0x0
},'exists':!0x0,'seperator':'\x20','showText':'','align':'left','style':{
'enableShadow':!0x1,'shadowOffsetX':0x0,'shadowOffsetY':0x0,'shadowColor':'black','shadowBlur':0x0,'shadowStroke':!0x1,'shadowFill':!0x1
},'textReady':!0x1,'gradientData':{
'enabled':!0x1,'colors':[],'typeGradient':'none','gradientPos':{
'x':0x0,'y':0x0
},'gradient':null
},'init':function(_0x25123e,_0xb990df,_0x1c44e7){
this['x']=_0x25123e;
this['y']=_0xb990df;
this['parent'](_0x25123e,_0xb990df,_0x1c44e7);
this['showText']='';
this['onClick']=new ig['AddSignal'](this);
this['onRelease']=new ig['AddSignal'](this);

},'inputProperty':function(_0x3b84a3,_0x2e4a06,_0x4a9e51){
this['showText']=_0x3b84a3;
this['fontSize']=_0x2e4a06;
this['fontType']=_0x4a9e51;
this['updateText']();

},'setShadow':function(_0x4189b2,_0x4ed594,_0x203869,_0x3be583,_0x3ff335,_0x36a6bf){
void 0x0===_0x4189b2&&(_0x4189b2=0x0);
void 0x0===_0x4ed594&&(_0x4ed594=0x0);
void 0x0===_0x203869&&(_0x203869='rgba(0,\x200,\x200,\x201)');
void 0x0===_0x3be583&&(_0x3be583=0x0);
void 0x0===_0x3ff335&&(_0x3ff335=!0x0);
void 0x0===_0x36a6bf&&(_0x36a6bf=!0x0);
this['style']['shadowOffsetX']=_0x4189b2;
this['style']['shadowOffsetY']=_0x4ed594;
this['style']['shadowColor']=_0x203869;
this['style']['shadowBlur']=_0x3be583;
this['style']['shadowStroke']=_0x3ff335;
this['style']['shadowFill']=_0x36a6bf;
this['style']['enableShadow']=!0x0;
return this;

},'checkLines':function(){
var _0x4d0988='';
try{
var _0x764e21=this['showText'],_0x12f85f=_0x764e21['split']('\x0a');

}catch(_0x2fe4bf){
throw'text\x20not\x20detected';

}_0x764e21=this['showText'];
_0x12f85f=_0x764e21['split']('\x0a');
if(this['wordWrap']){
var _0x764e21=ig['system']['context'],_0x40d0d2=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x764e21['save']();
_0x764e21['font']=_0x40d0d2;
0x0<this['strokeThickness']&&(_0x764e21['strokeStyle']=this['stroke'],_0x764e21['lineWidth']=this['strokeThickness']);
for(_0x40d0d2=0x0;
_0x40d0d2<_0x12f85f['length'];
_0x40d0d2++){
for(var _0x98d542=_0x12f85f[_0x40d0d2]['split'](this['seperator']),_0xa9b03e=0x0,_0x389c81=0x0;
_0x389c81<_0x98d542['length'];
_0x389c81++){
var _0x4b1ba6=_0x98d542[_0x389c81],_0x1969d9='';
0x0<_0x389c81&&(_0x1969d9=this['seperator']);
var _0x1969d9=_0x1969d9+_0x4b1ba6,_0x2c79eb=_0x764e21['measureText'](_0x1969d9)['width'],_0xa9b03e=_0xa9b03e+_0x2c79eb;
_0xa9b03e>=this['wordWrapWidth']&&(_0x1969d9='\x0a'+_0x4b1ba6,_0xa9b03e=_0x764e21['measureText'](_0x4b1ba6)['width']);
_0x4d0988+=_0x1969d9;

}_0x40d0d2<_0x12f85f['length']-0x1&&(_0x4d0988+='\x0a');

}_0x764e21['restore']();
return _0x4d0988;

}return _0x764e21;

},'updateText':function(){
this['lines']=[];
for(var _0x5c1334=this['checkLines']()['split']('\x0a'),_0x1f20c8=0x0;
_0x1f20c8<_0x5c1334['length'];
_0x1f20c8++)this['lines']['push'](_0x5c1334[_0x1f20c8]);
this['textAnchor']['x']=0x0;
switch(this['align']){
case'right':this['textAnchor']['x']=0x1;
break;
case'center':this['textAnchor']['x']=0.5;
break;
case'left':this['textAnchor']['x']=0x0;

}this['getDimension']();

},'getDimension':function(){
var _0x3ef616=ig['system']['context'],_0x3e71d7=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x3ef616['save']();
_0x3ef616['font']=_0x3e71d7;
for(var _0x3e71d7=null,_0x4318e9=0x0,_0x3c69f4=0x0;
_0x3c69f4<this['lines']['length'];
_0x3c69f4++){
for(var _0x5c8830=this['lines'][_0x3c69f4],_0x58e96c=0x0,_0x42b48b=0x0;
_0x42b48b<_0x5c8830['length'];
_0x42b48b++)var _0x4c6991=_0x3ef616['measureText'](_0x5c8830[_0x42b48b])['width'],_0x58e96c=_0x58e96c+_0x4c6991;
_0x3e71d7?_0x58e96c>_0x3e71d7&&(_0x3e71d7=_0x58e96c):_0x3e71d7=_0x58e96c;
_0x4318e9+=this['fontSize']+this['lineSpacing'];

}this['width']=_0x3e71d7;
this['height']=_0x4318e9;
_0x3ef616['restore']();

},'setLength':function(){
var _0x4fc065=this['_scale']['x']*this['width'],_0x2da77c=this['_scale']['y']*this['height'],_0x4fc065=this['groupParent']?ig['World']['getGlobalDimension'](this['groupParent'],_0x4fc065,_0x2da77c):{
'width':_0x4fc065,'height':_0x2da77c
};
return{
'x':_0x4fc065['width'],'y':_0x4fc065['height']
};

},'setScale':function(_0x37fa2d,_0x370b98){
this['scale']['setTo'](_0x37fa2d,_0x370b98);
this['lastScale']['setTo'](_0x37fa2d,_0x370b98);
this['_scale']['setTo'](Math['abs'](_0x37fa2d),Math['abs'](_0x370b98));

},'setText':function(_0x5747a4){
this['showText']=_0x5747a4+'';

},'getBounds':function(){
var _0x26485c=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
return this['parent'](_0x26485c['x'],_0x26485c['right'],_0x26485c['y'],_0x26485c['bottom']);

},'setProperty':function(){
var _0x18f35c=this['width'],_0xa2f32a=this['height'],_0x10581b=-(_0x18f35c*this['anchor']['x']),_0x16b2c6=-(_0xa2f32a*this['anchor']['y']);
0x0>this['scale']['x']&&(_0x10581b=-((0x1-this['anchor']['x'])*_0x18f35c));
0x0>this['scale']['y']&&(_0x16b2c6=-((0x1-this['anchor']['y'])*_0xa2f32a));
_0xa2f32a=ig['game']['geom']['rectangle'](_0x10581b,_0x16b2c6,_0x18f35c,_0xa2f32a);
_0x18f35c=[];
_0x18f35c[0x0]={
'x':_0xa2f32a['x'],'y':_0xa2f32a['y']
};
_0x18f35c[0x1]={
'x':_0xa2f32a['right'],'y':_0xa2f32a['y']
};
_0x18f35c[0x2]={
'x':_0xa2f32a['right'],'y':_0xa2f32a['bottom']
};
_0x18f35c[0x3]={
'x':_0xa2f32a['x'],'y':_0xa2f32a['bottom']
};
for(_0xa2f32a=0x0;
_0xa2f32a<_0x18f35c['length'];
_0xa2f32a++)_0x10581b=ig['World']['parentPos'](this,_0x18f35c[_0xa2f32a]['x'],_0x18f35c[_0xa2f32a]['y']),_0x18f35c[_0xa2f32a]={
'x':_0x10581b['x'],'y':_0x10581b['y']
};
_0x18f35c=ig['World']['getBounds'](_0x18f35c);
_0xa2f32a=ig['game']['screen']['x'];
_0x10581b=ig['game']['screen']['y'];
this['isCameraLock']&&(_0x10581b=_0xa2f32a=0x0);
this['pos']['x']=_0x18f35c['x']-_0xa2f32a;
this['pos']['y']=_0x18f35c['y']-_0x10581b;
ig['game']['useResponsive']&&this['isResponsive']&&(_0xa2f32a=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0xa2f32a['x'],this['pos']['y']=_0xa2f32a['y']);
this['size']['x']=_0x18f35c['width'];
this['size']['y']=_0x18f35c['height'];
_0x18f35c=this['lastScale']['y'];
_0xa2f32a=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0xa2f32a!=_0x18f35c)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x2)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x2)),this['setScale'](this['scale']['x'],this['scale']['y']);
(this['position']['x']!=this['x']||this['position']['y']!=this['y'])&&this['position']['setTo'](this['x'],this['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);

},'addChild':function(_0x2867c8){
_0x2867c8['groupParent']=this;
this['children']['push'](_0x2867c8);
ig['game']['checkZIndexGroups']();

},'removeChild':function(_0x351387){
var _0x5e85fe=this['children']['indexOf'](_0x351387);
this['children']['splice'](_0x5e85fe,0x1);
_0x351387['zIndex']=-0x1;
_0x351387['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'checkPointer':function(){
if(this['inputEnabled']){
var _0x38303f=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']),_0x50da73=ig['game']['pointer']['pos'];
_0x50da73['x']>=_0x38303f['x']&&_0x50da73['x']<=_0x38303f['right']&&_0x50da73['y']>=_0x38303f['y']&&_0x50da73['y']<=_0x38303f['bottom']&&ig['game']['pointer']['check'](this);

}
},'update':function(){
this['exists']&&(!ig['game']||!(ig['game']['addOnReady']&&0x0>this['zIndex']))&&(this['sorting'](),this['updateText'](),this['setProperty'](),this['updateChildren'](),this['checkPointer'](),this['isClicked']&&(ig['input']['state']('click')||this['released']()));

},'setGradient':function(_0x485777,_0xd0f608,_0x3b6c0f){
0x2>_0x485777['length']||(this['gradientData']['enabled']=!0x0,this['gradientData']['colors']=_0x485777,this['gradientData']['typeGradient']=_0x3b6c0f?_0x3b6c0f:'none',this['gradientData']['gradientPos']=_0xd0f608);

},'draw':function(){
if(this['exists']&&(!ig['game']||!(ig['game']['addOnReady']&&0x0>this['zIndex']))&&this['visible']){
var _0x53f439=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x2c8e8f=ig['game']['screen']['x'],_0x2cd137=ig['game']['screen']['y'];
this['isCameraLock']&&(_0x2cd137=_0x2c8e8f=0x0);
var _0x386c42=_0x53f439['x']+this['x']-_0x2c8e8f,_0x1357d0=_0x53f439['y']+this['y']-_0x2cd137,_0x53f439=_0x386c42-(this['width']*this['anchor']['x']-this['width']*this['textAnchor']['x']),_0x2cd137=_0x1357d0-this['height']*this['anchor']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x2c8e8f=ig['responsive']['toAnchor'](_0x53f439,_0x2cd137,ig['game']['anchorType']),_0x53f439=_0x2c8e8f['x'],_0x2cd137=_0x2c8e8f['y'],_0x2c8e8f=ig['responsive']['toAnchor'](_0x386c42,_0x1357d0,ig['game']['anchorType']),_0x386c42=_0x2c8e8f['x'],_0x1357d0=_0x2c8e8f['y']);
var _0x209f7a=_0x2c8e8f=0x1;
0x0>this['scale']['x']&&(_0x2c8e8f=-0x1);
0x0>this['scale']['y']&&(_0x209f7a=-0x1);
var _0x424c2f=ig['system']['context'],_0x208f42=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x424c2f['save']();
0x1!=this['alpha']&&(_0x424c2f['globalAlpha']*=this['alpha']);
_0x424c2f['translate'](ig['system']['getDrawPos'](_0x386c42),ig['system']['getDrawPos'](_0x1357d0));
_0x424c2f['rotate'](this['rotation']);
_0x424c2f['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x2c8e8f||0x0>_0x209f7a)_0x424c2f['save'](),_0x424c2f['scale'](_0x2c8e8f,_0x209f7a);
_0x424c2f['translate'](ig['system']['getDrawPos'](-_0x386c42),ig['system']['getDrawPos'](-_0x1357d0));
if(this['gradientData']['enabled']){
for(var _0x386c42=this['gradientData']['gradientPos'],_0x1357d0=_0x424c2f['createLinearGradient'](this['pos']['x'],this['pos']['y'],this['pos']['x']+_0x386c42['x'],this['pos']['y']+_0x386c42['y']),_0x308108=0x1/(this['gradientData']['colors']['length']-0x1),_0x1d8bf3=0x0,_0x386c42=0x0;
_0x386c42<this['gradientData']['colors']['length'];
_0x386c42++){
var _0xdab58b=this['gradientData']['colors'][_0x386c42],_0x1d8bf3=_0x1d8bf3+_0x308108*_0x386c42;
0x1<_0x1d8bf3&&(_0x1d8bf3=0x1);
_0x1357d0['addColorStop'](_0x1d8bf3+'',_0xdab58b);

}_0x386c42=_0x1357d0;

}else _0x386c42=this['fill'];
_0x424c2f['fillStyle']=_0x386c42;
_0x424c2f['textBaseline']='alphabetic';
_0x424c2f['font']=_0x208f42;
_0x424c2f['textAlign']=this['align'];
_0x424c2f['miterLimit']=this['miterLimit'];
this['style']['enableShadow']&&(_0x424c2f['save'](),_0x424c2f['shadowOffsetX']=this['style']['shadowOffsetX'],_0x424c2f['shadowOffsetY']=this['style']['shadowOffsetY'],_0x424c2f['shadowColor']=this['style']['shadowColor'],_0x424c2f['shadowBlur']=this['style']['shadowBlur']);
for(_0x386c42=0x0;
_0x386c42<this['lines']['length'];
_0x386c42++)_0x208f42=this['lines'][_0x386c42],_0x1357d0=this['fontSize']+this['lineSpacing'],_0x1357d0=_0x2cd137+0.8*_0x1357d0+_0x386c42*_0x1357d0,0x0<this['strokeThickness']&&(_0x424c2f['strokeStyle']=this['stroke'],_0x424c2f['lineWidth']=this['strokeThickness'],_0x424c2f['strokeText'](_0x208f42,_0x53f439,_0x1357d0));
this['style']['enableShadow']&&0x0<this['strokeThickness']&&_0x424c2f['restore']();
for(_0x386c42=0x0;
_0x386c42<this['lines']['length'];
_0x386c42++)_0x208f42=this['lines'][_0x386c42],_0x1357d0=this['fontSize']+this['lineSpacing'],_0x1357d0=_0x2cd137+0.8*_0x1357d0+_0x386c42*_0x1357d0,_0x424c2f['fillText'](_0x208f42,_0x53f439,_0x1357d0);
this['style']['enableShadow']&&0x0>=this['strokeThickness']&&_0x424c2f['restore']();
this['drawChildren']();
(0x0>_0x2c8e8f||0x0>_0x209f7a)&&_0x424c2f['restore']();
_0x424c2f['restore']();

}
},'rotateChar':function(_0x5dd45b,_0x32f646,_0x60916c){
var _0x3f2133=ig['system']['context'];
_0x3f2133['save']();
_0x3f2133['translate'](ig['system']['getDrawPos'](_0x5dd45b['x']),ig['system']['getDrawPos'](_0x5dd45b['y']));
_0x3f2133['rotate'](_0x60916c);
_0x3f2133['translate'](ig['system']['getDrawPos'](-_0x5dd45b['x']),ig['system']['getDrawPos'](-_0x5dd45b['y']));
_0x3f2133['fillText'](_0x32f646,_0x5dd45b['x'],_0x5dd45b['y']);
_0x3f2133['restore']();

},'clicked':function(){
this['isClicked']||(this['isClicked']=!0x0,this['onClick']['dispatch'](this));

},'released':function(){
this['isClicked']&&(this['isClicked']=!0x1,this['onRelease']['dispatch'](this));

},'measureText':function(_0x1da8c0){
var _0x291ef1=ig['system']['context'];
_0x291ef1['save']();
_0x291ef1['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x1da8c0=_0x291ef1['measureText'](_0x1da8c0)['width'];
_0x291ef1['restore']();
return _0x1da8c0;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.manual-draw-entity')['requires']('game.entities.addon.custom-entity','plugins.addon.add-signal')['defines'](function(){
EntityManualDrawEntity=EntityCustomEntity['extend']({
'type':ig['Entity']['TYPE']['A'],'init':function(_0x5bfc0a,_0x31eacb,_0x4afd6a){
this['x']=_0x5bfc0a;
this['y']=_0x31eacb;
this['onClick']=new ig['AddSignal'](this);
this['onRelease']=new ig['AddSignal'](this);
this['parent'](_0x5bfc0a,_0x31eacb,_0x4afd6a);

},'setShape':function(_0x181c1f,_0xac139c){
this['width']=_0x181c1f;
this['height']=_0xac139c;
this['size']['x']=this['width'];
this['size']['y']=this['height'];

},'addChild':function(_0x285355){
_0x285355['groupParent']=this;
this['children']['push'](_0x285355);
ig['game']['checkZIndexGroups']();
_0x285355['setProperty']&&_0x285355['setProperty']();

},'removeChild':function(_0x487ded){
var _0x5f3e30=this['children']['indexOf'](_0x487ded);
this['children']['splice'](_0x5f3e30,0x1);
_0x487ded['zIndex']=-0x1;
_0x487ded['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'setScale':function(_0xf5b25a,_0x5896b3){
this['scale']['setTo'](_0xf5b25a,_0x5896b3);
this['lastScale']['setTo'](_0xf5b25a,_0x5896b3);
this['_scale']['setTo'](Math['abs'](_0xf5b25a),Math['abs'](_0x5896b3));

},'getBounds':function(){
var _0x2218f4=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
return this['parent'](_0x2218f4['x'],_0x2218f4['right'],_0x2218f4['y'],_0x2218f4['bottom']);

},'setProperty':function(){
var _0x46ee01=this['width'],_0x137920=this['height'],_0x137920=ig['game']['geom']['rectangle'](-(_0x46ee01*this['anchor']['x']),-(_0x137920*this['anchor']['y']),_0x46ee01,_0x137920),_0x46ee01=[];
_0x46ee01[0x0]={
'x':_0x137920['x'],'y':_0x137920['y']
};
_0x46ee01[0x1]={
'x':_0x137920['right'],'y':_0x137920['y']
};
_0x46ee01[0x2]={
'x':_0x137920['right'],'y':_0x137920['bottom']
};
_0x46ee01[0x3]={
'x':_0x137920['x'],'y':_0x137920['bottom']
};
for(_0x137920=0x0;
_0x137920<_0x46ee01['length'];
_0x137920++){
var _0x4e1b07=ig['World']['parentPos'](this,_0x46ee01[_0x137920]['x'],_0x46ee01[_0x137920]['y']);
_0x46ee01[_0x137920]={
'x':_0x4e1b07['x'],'y':_0x4e1b07['y']
};

}_0x46ee01=ig['World']['getBounds'](_0x46ee01);
this['pos']['x']=_0x46ee01['x'];
this['pos']['y']=_0x46ee01['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x137920=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x137920['x'],this['pos']['y']=_0x137920['y']);
this['size']['x']=_0x46ee01['width'];
this['size']['y']=_0x46ee01['height'];
_0x46ee01=this['lastScale']['y'];
_0x137920=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x137920!=_0x46ee01)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x3)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x3)),this['setScale'](this['scale']['x'],this['scale']['y']);
(this['position']['x']!=this['x']||this['position']['y']!=this['y'])&&this['position']['setTo'](this['x'],this['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);

},'update':function(){
this['exists']&&!(0x0>this['zIndex'])&&(this['setProperty'](),this['sorting'](),this['updateChildren'](),this['isClicked']&&(ig['input']['state']('click')||this['released']()));

},'draw':function(){
if(this['exists']&&!(ig['game']['addOnReady']&&0x0>this['zIndex'])&&this['visible']&&Math['floor'](this['size']['x'])&&Math['floor'](this['size']['y'])){
var _0x41f76a=ig['game']['screen']['x'],_0x3f4093=ig['game']['screen']['y'];
this['isCameraLock']&&(_0x3f4093=_0x41f76a=0x0);
var _0x429b71=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x41f76a=_0x429b71['x']+this['x']-_0x41f76a,_0x3f4093=_0x429b71['y']+this['y']-_0x3f4093;
ig['game']['useResponsive']&&this['isResponsive']&&(_0x3f4093=ig['responsive']['toAnchor'](_0x41f76a,_0x3f4093,ig['game']['anchorType']),_0x41f76a=_0x3f4093['x'],_0x3f4093=_0x3f4093['y']);
var _0x5cb4ce=_0x429b71=0x1;
0x0>this['scale']['x']&&(_0x429b71=-0x1);
0x0>this['scale']['y']&&(_0x5cb4ce=-0x1);
var _0x1325a5=ig['system']['context'];
_0x1325a5['save']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']*=this['alpha']);
_0x1325a5['translate'](ig['system']['getDrawPos'](_0x41f76a),ig['system']['getDrawPos'](_0x3f4093));
_0x1325a5['rotate'](this['rotation']);
_0x1325a5['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x429b71||0x0>_0x5cb4ce)_0x1325a5['save'](),_0x1325a5['scale'](_0x429b71,_0x5cb4ce);
var _0x5e332c=this['width']*this['anchor']['x'],_0x434bd1=this['height']*this['anchor']['y'];
_0x1325a5['save']();
_0x1325a5['translate'](-_0x5e332c,-_0x434bd1);
this['drawShape']();
_0x1325a5['restore']();
_0x1325a5['translate'](ig['system']['getDrawPos'](-_0x41f76a),ig['system']['getDrawPos'](-_0x3f4093));
this['drawChildren']();
(0x0>_0x429b71||0x0>_0x5cb4ce)&&_0x1325a5['restore']();
_0x1325a5['restore']();

}
},'drawShape':function(){

},'clicked':function(){
this['isClicked']||(this['isClicked']=!0x0,this['onClick']['dispatch'](this));

},'released':function(){
this['isClicked']&&(this['isClicked']=!0x1,this['onRelease']['dispatch'](this));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.advanced-custom-text')['requires']('game.entities.addon.custom-text')['defines'](function(){
EntityAdvancedCustomText=EntityCustomText['extend']({
'textDatas':[],'inputProperty':function(_0x29925d,_0x35242f,_0xdfb0fe){
if(Array['isArray'](_0x29925d)){
this['textDatas']=[];
for(var _0x3f7d6e='',_0x5c14a6=0x0;
_0x5c14a6<_0x29925d['length'];
_0x5c14a6++){
var _0x3b0a93=_0x29925d[_0x5c14a6],_0x3f7d6e=_0x3f7d6e+_0x3b0a93['text'];
this['textDatas']['push'](_0x3b0a93);

}_0x29925d=_0x3f7d6e;

}this['parent'](_0x29925d,_0x35242f,_0xdfb0fe);

},'checkLines':function(){
if(this['textDatas']){
try{
var _0x12e58f=this['showText'],_0x865fd3=_0x12e58f['split']('\x0a');

}catch(_0x20bb14){
throw'text\x20not\x20detected';

}var _0x12e58f=[],_0x35485c=ig['system']['context'],_0x865fd3=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x35485c['save']();
_0x35485c['font']=_0x865fd3;
0x0<this['strokeThickness']&&(_0x35485c['strokeStyle']=this['stroke'],_0x35485c['lineWidth']=this['strokeThickness']);
_0x12e58f['push']([]);
for(var _0x383ab3=0x0,_0x5bed49=0x0;
_0x5bed49<this['textDatas']['length'];
_0x5bed49++)for(var _0x2d1ff6=this['textDatas'][_0x5bed49],_0x865fd3=_0x2d1ff6['text']['split']('\x0a'),_0x3ffbc7=0x0;
_0x3ffbc7<_0x865fd3['length'];
_0x3ffbc7++){
var _0x51c4e7=_0x865fd3[_0x3ffbc7]['split']('\x20');
0x0<_0x3ffbc7&&(_0x383ab3=0x0,_0x12e58f['push']([]));
for(var _0xbbe6cc=_0x12e58f[_0x12e58f['length']-0x1],_0x476583=0x0;
_0x476583<_0x51c4e7['length'];
_0x476583++){
var _0x2f5094=_0x51c4e7[_0x476583];
if(0x0!=_0x2f5094['length']){
var _0x3674de='\x20';
_0x5bed49<this['textDatas']['length']-0x1?0x1<_0x865fd3['length']&&_0x3ffbc7<_0x865fd3['length']-0x1&&_0x476583==_0x51c4e7['length']-0x1&&(_0x3674de=''):_0x476583==_0x51c4e7['length']-0x1&&(_0x3674de='');
_0x2f5094+=_0x3674de;
this['wordWrap']&&(_0x3674de=_0x35485c['measureText'](_0x2f5094)['width'],_0x383ab3+=_0x3674de,_0x383ab3>=this['wordWrapWidth']&&(_0x12e58f['push']([]),_0xbbe6cc=_0x12e58f[_0x12e58f['length']-0x1],_0x383ab3=_0x3674de));
_0xbbe6cc['push']({
'text':_0x2f5094,'fill':_0x2d1ff6['fill']
});

}
}
}return _0x12e58f;

}return this['parent']();

},'updateText':function(){
if(this['textDatas']){
this['lines']=this['checkLines']();
this['textAnchor']['x']=0x0;
switch(this['align']){
case'right':this['textAnchor']['x']=0x1;
break;
case'center':this['textAnchor']['x']=0.5;
break;
case'left':this['textAnchor']['x']=0x0;

}this['getDimension']();

}else this['parent']();

},'getDimension':function(){
if(this['textDatas']){
var _0x4ce26f=ig['system']['context'],_0x44821f=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x4ce26f['save']();
_0x4ce26f['font']=_0x44821f;
for(var _0x44821f=null,_0x2db415=0x0,_0x4401a4=0x0;
_0x4401a4<this['lines']['length'];
_0x4401a4++){
for(var _0x1796d7=this['lines'][_0x4401a4],_0x36a96c=0x0,_0x2e0e0a=0x0;
_0x2e0e0a<_0x1796d7['length'];
_0x2e0e0a++)var _0x4accbf=_0x4ce26f['measureText'](_0x1796d7[_0x2e0e0a]['text'])['width'],_0x36a96c=_0x36a96c+_0x4accbf;
_0x44821f?_0x36a96c>_0x44821f&&(_0x44821f=_0x36a96c):_0x44821f=_0x36a96c;
_0x2db415+=this['fontSize']+this['lineSpacing'];

}this['width']=_0x44821f+this['strokeThickness'];
this['height']=_0x2db415+this['strokeThickness'];
_0x4ce26f['restore']();

}else this['parent']();

},'draw':function(){
if(this['textDatas']){
if(this['exists']&&(!ig['game']||!(ig['game']['addOnReady']&&0x0>this['zIndex']))&&this['visible']){
var _0x32fb5b=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x21452b=_0x32fb5b['x']+this['x'],_0x58f391=_0x32fb5b['y']+this['y'],_0x32fb5b=_0x21452b-(this['width']*this['anchor']['x']-this['width']*this['textAnchor']['x']),_0x5e92ee=_0x58f391-this['height']*this['anchor']['y'];
if(ig['game']['useResponsive']&&this['isResponsive'])var _0x163a6e=ig['responsive']['toAnchor'](_0x32fb5b,_0x5e92ee,ig['game']['anchorType']),_0x32fb5b=_0x163a6e['x'],_0x5e92ee=_0x163a6e['y'],_0x163a6e=ig['responsive']['toAnchor'](_0x21452b,_0x58f391,ig['game']['anchorType']),_0x21452b=_0x163a6e['x'],_0x58f391=_0x163a6e['y'];
var _0x5089cf=_0x163a6e=0x1;
0x0>this['scale']['x']&&(_0x163a6e=-0x1);
0x0>this['scale']['y']&&(_0x5089cf=-0x1);
var _0x10ec09=ig['system']['context'],_0x56959d=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x10ec09['save']();
0x1!=this['alpha']&&(_0x10ec09['globalAlpha']=this['alpha']);
_0x10ec09['translate'](ig['system']['getDrawPos'](_0x21452b),ig['system']['getDrawPos'](_0x58f391));
_0x10ec09['rotate'](this['rotation']);
_0x10ec09['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x163a6e||0x0>_0x5089cf)_0x10ec09['save'](),_0x10ec09['scale'](_0x163a6e,_0x5089cf);
_0x10ec09['translate'](ig['system']['getDrawPos'](-_0x21452b),ig['system']['getDrawPos'](-_0x58f391));
_0x10ec09['textBaseline']='alphabetic';
_0x10ec09['font']=_0x56959d;
_0x10ec09['textAlign']='left';
_0x10ec09['miterLimit']=this['miterLimit'];
this['style']['enableShadow']&&(_0x10ec09['save'](),_0x10ec09['shadowOffsetX']=this['style']['shadowOffsetX'],_0x10ec09['shadowOffsetY']=this['style']['shadowOffsetY'],_0x10ec09['shadowColor']=this['style']['shadowColor'],_0x10ec09['shadowBlur']=this['style']['shadowBlur']);
for(_0x21452b=0x0;
_0x21452b<this['lines']['length'];
_0x21452b++){
for(var _0x58f391=this['lines'][_0x21452b],_0x56959d=this['fontSize']+this['lineSpacing'],_0x56959d=_0x5e92ee-this['lineSpacing']+0.8*_0x56959d+_0x21452b*_0x56959d,_0x815cf6=0x0,_0x21a799=0x0;
_0x21a799<_0x58f391['length'];
_0x21a799++)var _0x377356=_0x58f391[_0x21a799],_0x3cbbaf=_0x377356['text'],_0x1fe353=_0x10ec09['measureText'](_0x3cbbaf)['width'],_0x815cf6=_0x815cf6+_0x1fe353;
for(var _0x127715=_0x32fb5b-_0x815cf6*this['textAnchor']['x'],_0x21a799=_0x815cf6=0x0;
_0x21a799<_0x58f391['length'];
_0x21a799++){
var _0x377356=_0x58f391[_0x21a799],_0x3cbbaf=_0x377356['text'],_0x5307cb=_0x127715+_0x815cf6,_0x1fe353=_0x10ec09['measureText'](_0x3cbbaf)['width'];
0x0<this['strokeThickness']&&(_0x10ec09['strokeStyle']=this['stroke'],_0x10ec09['lineWidth']=this['strokeThickness'],_0x10ec09['strokeText'](_0x3cbbaf,_0x5307cb,_0x56959d));
_0x815cf6+=_0x1fe353;

}
}this['style']['enableShadow']&&0x0<this['strokeThickness']&&_0x10ec09['restore']();
for(_0x21452b=0x0;
_0x21452b<this['lines']['length'];
_0x21452b++){
_0x58f391=this['lines'][_0x21452b];
_0x56959d=this['fontSize']+this['lineSpacing'];
_0x56959d=_0x5e92ee-this['lineSpacing']+0.8*_0x56959d+_0x21452b*_0x56959d;
for(_0x21a799=_0x815cf6=0x0;
_0x21a799<_0x58f391['length'];
_0x21a799++)_0x377356=_0x58f391[_0x21a799],_0x3cbbaf=_0x377356['text'],_0x1fe353=_0x10ec09['measureText'](_0x3cbbaf)['width'],_0x815cf6+=_0x1fe353;
_0x127715=_0x32fb5b-_0x815cf6*this['textAnchor']['x'];
for(_0x21a799=_0x815cf6=0x0;
_0x21a799<_0x58f391['length'];
_0x21a799++)_0x377356=_0x58f391[_0x21a799],_0x3cbbaf=_0x377356['text'],_0x5307cb=_0x127715+_0x815cf6,_0x1fe353=_0x10ec09['measureText'](_0x3cbbaf)['width'],_0x10ec09['fillStyle']=_0x377356['fill'],_0x10ec09['fillText'](_0x3cbbaf,_0x5307cb,_0x56959d),_0x815cf6+=_0x1fe353;

}this['style']['enableShadow']&&0x0>=this['strokeThickness']&&_0x10ec09['restore']();
this['drawChildren']();
(0x0>_0x163a6e||0x0>_0x5089cf)&&_0x10ec09['restore']();
0x1!=this['alpha']&&(_0x10ec09['globalAlpha']=0x1);
_0x10ec09['restore']();

}
}else this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.default-sprite')['requires']('game.entities.addon.sprite','plugins.addon.custom-animation')['defines'](function(){
EntityDefaultSprite=EntitySprite['extend']({
'setProperties':function(_0x4c5ac4){
this['anims']={

};
this['currentAnim']=null;
this['imgName']='';
for(var _0x490c03 in imgCache)imgCache[_0x490c03]['path']['img']==_0x4c5ac4&&(this['imgName']=_0x490c03);
this['path']=_0x4c5ac4;
this['animSheet']=new ig['CustomAnimSheet'](_0x4c5ac4,this['width'],this['height']);
this['size']['x']=this['width'];
this['size']['y']=this['height'];

},'setFrame':function(){

},'addAnim':function(_0x4eeaf6,_0x4e3246,_0x24c69b,_0x118c1e){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x4eeaf6+'\x20to.';
_0x4e3246=new ig['CustomAnimation'](this['animSheet'],_0x4e3246,_0x24c69b,_0x118c1e,this);
return this['anims'][_0x4eeaf6]=_0x4e3246;

},'draw':function(){
if(this['exists']&&!(ig['game']['addOnReady']&&0x0>this['zIndex'])&&this['visible']&&!(0x1>this['size']['x']||0x1>this['size']['y'])){
var _0x171b57=ig['game']['screen']['x'],_0x596c79=ig['game']['screen']['y'];
this['isCameraLock']&&(_0x596c79=_0x171b57=0x0);
var _0x8f6216=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x171b57=_0x8f6216['x']+this['x']-_0x171b57,_0x596c79=_0x8f6216['y']+this['y']-_0x596c79;
ig['game']['useResponsive']&&this['isResponsive']&&(_0x596c79=ig['responsive']['toAnchor'](_0x171b57,_0x596c79,ig['game']['anchorType']),_0x171b57=_0x596c79['x'],_0x596c79=_0x596c79['y']);
var _0x4d202a=_0x8f6216=0x1;
0x0>this['scale']['x']&&(_0x8f6216=-0x1);
0x0>this['scale']['y']&&(_0x4d202a=-0x1);
var _0xdf3a01=ig['system']['context'];
_0xdf3a01['save']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']*=this['alpha']);
_0xdf3a01['translate'](ig['system']['getDrawPos'](_0x171b57),ig['system']['getDrawPos'](_0x596c79));
_0xdf3a01['rotate'](this['rotation']);
_0xdf3a01['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x8f6216||0x0>_0x4d202a)_0xdf3a01['save'](),_0xdf3a01['scale'](_0x8f6216,_0x4d202a);
var _0x45ce6a=this['width'],_0x391006=this['height'],_0x40f531=_0x45ce6a*this['anchor']['x'],_0x17cdec=_0x391006*this['anchor']['y'];
this['currentAnim']?this['currentAnim']['draw'](-_0x40f531,-_0x17cdec):this['animSheet']&&this['animSheet']['image']['draw'](-_0x40f531,-_0x17cdec,0x0,0x0,_0x45ce6a,_0x391006);
_0xdf3a01['translate'](ig['system']['getDrawPos'](-_0x171b57),ig['system']['getDrawPos'](-_0x596c79));
this['drawChildren']();
(0x0>_0x8f6216||0x0>_0x4d202a)&&_0xdf3a01['restore']();
_0xdf3a01['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.click-btn')['requires']('game.entities.addon.sprite')['defines'](function(){
EntityClickBtn=EntitySprite['extend']({
'name':'click-btn','btnType':0x1,'clickableLayer':null,'setProperties':function(_0x2aa82f){
this['parent'](_0x2aa82f);
this['onStartClick']=new ig['AddSignal'](this);
this['onGoing']=!0x1;
this['inputEnabled']=!0x0;
this['anchor']['setTo'](0.5);

},'changePage':function(_0x1e7141){
ig['game']['changePage'](_0x1e7141);

},'moreGames':function(){
this['setProperty']();
this['div_layer_name']=this['name']='more-games';
_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']();

},'show':function(){
if(this['exists']&&'more-games'==this['name']){
var _0x36996f=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x36996f);

}
},'hide':function(){
if(this['exists']&&'more-games'==this['name']){
var _0x433135=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x433135);

}
},'tweenClick':function(){
csound['sfxPlay']('click');
var _0x27ec50=0.9*this['scale']['x'],_0x1bbed1=0.9*this['scale']['y'];
new ig['TweenDef'](this['scale'])['to']({
'x':_0x27ec50,'y':_0x1bbed1
},0x41)['easing'](ig['Tween']['Easing']['Bounce']['EaseInOut'])['repeat'](0x1)['yoyo'](!0x0)['onComplete'](function(){
this['onGoing']=!0x1;
this['inputEnabled']=!0x0;
this['onClick']['dispatch']();
this['released']();

}['bind'](this))['start']();

},'checkArea':function(){

},'clicked':function(){
if((!ig['game']['transition']||!ig['game']['transition']['isClosed'])&&!this['isClicked']&&!this['onGoing'])this['inputEnabled']=!0x1,this['onGoing']=this['isClicked']=!0x0,this['onStartClick']['dispatch'](),this['tweenClick']();

},'released':function(){
this['isClicked']&&!this['onGoing']&&(this['isClicked']=!0x1,this['onRelease']['dispatch']());

},'update':function(){
this['parent']();
this['clickableLayer']&&this['clickableLayer']['update'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.sound-btn')['requires']('game.entities.addon.manual-draw-entity')['defines'](function(){
EntitySoundBtn=EntityManualDrawEntity['extend']({
'btnState':'bgm','mode':'pause','init':function(_0x25d44f,_0x11a958,_0x512f70){
this['parent'](_0x25d44f,_0x11a958,_0x512f70);
this['anchor']['setTo'](0.5);
this['inputEnabled']=!0x0;
_0x25d44f=this['checkSoundOn']();
_0x11a958=_STRINGS['Game']['off'];
_0x25d44f&&(_0x11a958=_STRINGS['Game']['on']);
this['btnText']=ig['game']['addText'](0x0,0x0,_0x11a958,0x19,fonts['font3']);
this['btnText']['anchor']['setTo'](0.5);
this['btnText']['fill']=this['changeTextColor']();
this['addChild'](this['btnText']);
this['setSound']();

},'clicked':function(){
csound['sfxPlay']('click');
this['changeSoundMode']();
var _0x527bbe=this['changeTextColor'](),_0x400452=this['checkSoundOn'](),_0x56d55c=_STRINGS['Game']['off'];
_0x400452&&(_0x56d55c=_STRINGS['Game']['on']);
this['btnText']['setText'](_0x56d55c);
this['btnText']['fill']=_0x527bbe;

},'changeSoundMode':function(){
var _0x1fbc2b='bgmMute';
'sfx'==this['btnState']&&(_0x1fbc2b='sfxMute');
ig['game']['sessionData'][_0x1fbc2b]=!ig['game']['sessionData'][_0x1fbc2b];
ig['game']['save'](_0x1fbc2b,ig['game']['sessionData'][_0x1fbc2b]);
this['setSound']();

},'setSound':function(){
var _0x40aa0a='bgmMute';
'sfx'==this['btnState']&&(_0x40aa0a='sfxMute');
ig['game']['sessionData'][_0x40aa0a]?'bgm'==this['btnState']?ig['soundHandler']['bgmPlayer']['mute']():ig['soundHandler']['sfxPlayer']['mute']():'bgm'==this['btnState']?ig['soundHandler']['bgmPlayer']['unmute']():ig['soundHandler']['sfxPlayer']['unmute']();

},'checkSoundOn':function(){
var _0x3bbf7f=!0x1;
'bgm'==this['btnState']?ig['game']['sessionData']['bgmMute']||(_0x3bbf7f=!0x0):ig['game']['sessionData']['sfxMute']||(_0x3bbf7f=!0x0);
return _0x3bbf7f;

},'changeTextColor':function(){
var _0x2a64b4='#ed1b2f';
this['checkSoundOn']()||(_0x2a64b4='black');
return _0x2a64b4;

},'drawShape':function(){
var _0x2f4817='#878787',_0x1c8613='#878787';
this['checkSoundOn']()&&(_0x2f4817='transparent',_0x1c8613='white');
var _0x57d1e9=ig['game']['geom']['rectangle'](0x0,0x0,this['width'],this['height']);
ig['game']['geomDebug']['rect'](_0x57d1e9,_0x2f4817,ig['system']['context']['globalAlpha'],{
'fill':_0x1c8613,'lineWidth':0x3
});

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.options')['requires']('game.entities.addon.group','plugins.addon.add-signal','game.entities.objects.sound-btn')['defines'](function(){
EntityOptions=EntityGroup['extend']({
'name':'setting-group','init':function(_0x12e366,_0x38ae8f,_0x13d65d){
this['parent'](_0x12e366,_0x38ae8f,_0x13d65d);
this['isSfxClicked']=this['isBgmClicked']=this['onGoing']=this['isActive']=!0x1;
this['onResume']=new ig['AddSignal'](this);
this['startResume']=new ig['AddSignal'](this);
this['onPause']=new ig['AddSignal'](this);
this['onStartPause']=new ig['AddSignal'](this);
this['create']();

},'create':function(){
this['mode']='setting';
this['bg']=ig['CallAsset']['addFrameImage'](0x0,0x0,'ingame/setting-bg');
this['bg']['anchor']['setTo'](0.5);
this['bg']['y']+=0.5*this['bg']['size']['y'];
this['add'](this['bg']);
this['showTitle']=ig['game']['addText'](0x0,this['bg']['y']-0.35*this['bg']['size']['y'],_STRINGS['Game']['settings'],0x46,fonts['font3']);
this['showTitle']['anchor']['setTo'](0.5);
this['showTitle']['fill']='#ed1b2f';
this['add'](this['showTitle']);
this['gBgm']=ig['game']['addGroup'](0x0,this['bg']['y']-0.11*this['bg']['size']['y']);
this['add'](this['gBgm']);
this['bgmIcon']=ig['CallAsset']['addFrameImage'](0x0,0x0,'ingame/bgm-icon');
this['bgmIcon']['anchor']['setTo'](0x0,0.5);
this['gBgm']['add'](this['bgmIcon']);
this['bgmBtn']=ig['game']['spawnEntity'](EntitySoundBtn,this['bgmIcon']['x']+this['bgmIcon']['width']+0x28,this['bgmIcon']['y']);
this['bgmBtn']['setShape'](Math['floor'](0.4*this['bg']['size']['x']),Math['floor'](0.8*this['bgmIcon']['height']));
this['bgmBtn']['x']+=0.5*this['bgmBtn']['size']['x'];
this['gBgm']['add'](this['bgmBtn']);
this['gBgm']['x']-=(this['bgmBtn']['x']+0.5*this['bgmBtn']['size']['x'])/0x2;
this['gSfx']=ig['game']['addGroup'](this['gBgm']['x'],this['gBgm']['y']+this['bgmBtn']['size']['y']+0x28);
this['add'](this['gSfx']);
this['sfxIcon']=ig['CallAsset']['addFrameImage'](0x0,0x0,'ingame/sfx-icon');
this['sfxIcon']['anchor']['setTo'](0x0,0.5);
this['gSfx']['add'](this['sfxIcon']);
this['sfxBtn']=ig['game']['spawnEntity'](EntitySoundBtn,this['bgmBtn']['x'],this['bgmBtn']['y'],{
'btnState':'sfx'
});
this['sfxBtn']['setShape'](this['bgmBtn']['width'],this['bgmBtn']['height']);
this['gSfx']['add'](this['sfxBtn']);
this['okBtn']=ig['CallAsset']['addFrame'](0x0,this['bg']['y']+0.31*this['bg']['size']['y'],'ingame/buttons/setting-ok',{

},EntityClickBtn);
this['okBtn']['anchor']['setTo'](0.5);
this['okBtn']['onStartClick']['add'](function(){
curState()['curtainBg']['visible']=!0x0;

},this);
this['okBtn']['onClick']['add'](function(){
this['disappear']();

},this);
this['add'](this['okBtn']);
this['preparePopup']();

},'pauseFunction':function(){
this['mode']='pause';
this['showTitle']['setText'](_STRINGS['Game']['paused']);
this['homeBtn']=ig['CallAsset']['addFrame'](this['okBtn']['x'],this['okBtn']['y'],'ingame/buttons/home',{

},EntityClickBtn);
this['homeBtn']['onStartClick']['add'](ig['game']['disableBtns'],ig['game']);
this['homeBtn']['onClick']['add'](function(_0x5f1bc8){
_0x5f1bc8['changePage'](LevelTitle);

},this);
this['add'](this['homeBtn']);
this['okBtn']['x']=this['homeBtn']['x']-1.2*this['homeBtn']['size']['x'];
this['replayBtn']=ig['CallAsset']['addFrame'](this['homeBtn']['x']+1.2*this['homeBtn']['size']['x'],this['homeBtn']['y'],'ingame/buttons/setting-replay',{

},EntityClickBtn);
this['replayBtn']['onStartClick']['add'](function(){
curState()['curtainBg']['visible']=!0x0;

},this);
this['replayBtn']['onClick']['add'](function(){
ig['ua']['mobile']?ig['game']['changePage'](LevelMobileplay):ig['game']['changePage'](LevelDesktopplay);

},this);
this['add'](this['replayBtn']);

},'preparePopup':function(){
this['y']=1.1*-this['bg']['size']['y'];
this['alpha']=0x0;
this['ghostMode']();

},'moreBtnSetting':function(){
if(_SETTINGS['MoreGames']['Enabled']){
var _0x1e51f9=ig['game']['director']['levels']['indexOf'](LevelTitle);
ig['game']['director']['currentLevel']==_0x1e51f9&&(this['isActive']?curState()['moreBtn']['hide']():curState()['moreBtn']['show']());

}
},'appear':function(){
if(!this['onGoing']){
this['revive']();
this['onStartPause']['dispatch']();
this['isActive']=this['onGoing']=!0x0;
this['moreBtnSetting']();
var _0x32daf8=curState()['centerY']-0.5*this['bg']['size']['y'];
curState()['greyBg']['visible']=!0x0;
new ig['TweenDef'](curState()['greyBg'])['to']({
'alpha':0x1
},0x12c)['start']();
new ig['TweenDef'](this)['to']({
'alpha':0x1,'y':_0x32daf8
},0x12c)['onComplete'](function(){
this['onGoing']=!0x1;
this['onPause']['dispatch']();
curState()['curtainBg']['visible']=!0x1;

}['bind'](this))['start']();
'pause'==this['mode']&&(curState()['gamePaused']=!0x0);

}
},'disappear':function(){
if(!this['onGoing']){
this['onGoing']=!0x0;
this['isActive']=!0x1;
this['startResume']['dispatch']();
curState()['curtainBg']['visible']=!0x0;
new ig['TweenDef'](curState()['greyBg'])['to']({
'alpha':0x0
},0x12c)['start']();
var _0x3dc60a=1.1*-this['bg']['size']['y'];
new ig['TweenDef'](this)['to']({
'alpha':0x0,'y':_0x3dc60a
},0x12c)['onComplete'](function(){
this['onGoing']=!0x1;
this['ghostMode']();
curState()['greyBg']['visible']=!0x1;
curState()['curtainBg']['visible']=!0x1;
'pause'==this['mode']&&(curState()['gamePaused']=!0x1);
this['moreBtnSetting']();
this['onResume']['dispatch']();

}['bind'](this))['start']();

}
},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.game-data')['defines'](function(){
ig['GameData']={
'tailWeight':[0x64,0x1f4,0x7d0],'win':!0x1,'curFuel':0x0,'totalWeight':0x0,'fullWeight':0x2710,'openAllStage':function(){

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.addon.transition')['defines'](function(){
ig['Transition']=ig['Class']['extend']({
'name':'Transition','isClosed':!0x1,'isRunning':!0x1,'tweenTime':0x12c,'init':function(){

},'create':function(){
this['alpha']=0x1;
this['group']=[];
this['isClosed']=!0x0;

},'addSprite':function(_0x3199b9,_0x4077dd,_0x1c8e14,_0x2cb828,_0x4b8168){
_0x3199b9=new EntitySprite(_0x3199b9,_0x4077dd,_0x4b8168);
_0x3199b9['setProperties'](_0x1c8e14,_0x2cb828);
return _0x3199b9;

},'addZIndex':function(){
for(var _0x1a50be=0x0;
_0x1a50be<this['group']['length'];
_0x1a50be++){
var _0x1f0aa3=this['group'][_0x1a50be],_0x2bede9=ig['game']['entities'][ig['game']['entities']['length']-0x1]['zIndex'];
ig['game']['entities']['push'](_0x1f0aa3);
_0x1f0aa3['zIndex']=_0x2bede9+_0x1a50be+0x1;
ig['game']['sortEntitiesDeferred']();

}
},'update':function(){
for(var _0x1c0df9=0x0;
_0x1c0df9<this['group']['length'];
_0x1c0df9++)this['group'][_0x1c0df9]['update']();

},'draw':function(){
for(var _0x14544d=0x0;
_0x14544d<this['group']['length'];
_0x14544d++)this['group'][_0x14544d]['draw']();
_0x14544d=ig['game']['geom']['rectangle'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['game']['geomDebug']['rect'](_0x14544d,'black',this['alpha']);

},'close':function(_0x135ac0){
!this['isRunning']&&!this['isClosed']&&(curState()['curtainBg']&&(curState()['curtainBg']['visible']=!0x0),this['isRunning']=!0x0,this['stateIdx']=_0x135ac0,new ig['TweenDef'](this)['to']({
'alpha':0x1
},this['tweenTime'])['onComplete'](function(){
this['isRunning']=!0x1;
this['isClosed']=!0x0;
ig['game']['director']['loadLevel'](this['stateIdx']);

}['bind'](this))['start']());

},'open':function(){
!this['isRunning']&&this['isClosed']&&(this['isRunning']=!0x0,new ig['TweenDef'](this)['to']({
'alpha':0x0
},this['tweenTime'])['onComplete'](function(){
this['isClosed']=this['isRunning']=!0x1;
curState()['curtainBg']&&(curState()['curtainBg']['visible']=!0x1);

}['bind'](this))['start']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.state-addon')['requires']('impact.game','plugins.addon.custom-storage','plugins.addon.random-generator','plugins.addon.math-collection','plugins.addon.custom-debug','plugins.addon.time-event','plugins.addon.geometry','plugins.addon.world','plugins.addon.asset-reader','plugins.addon.call-asset','plugins.addon.sprite-animation','game.entities.addon.custom-entity','plugins.addon.custom-image','plugins.addon.raw-image','game.entities.addon.sprite','game.entities.addon.group','plugins.addon.add-image','game.entities.addon.custom-text','game.entities.addon.manual-draw-entity','game.entities.addon.advanced-custom-text','game.entities.addon.default-sprite','game.entities.objects.click-btn','game.entities.objects.options','plugins.addon.game-data','plugins.addon.transition')['defines'](function(){
ig['Game']['inject']({
'groups':[],'addOnReady':!0x1,'useResponsive':!0x1,'anchorType':'default','lastSystemSize':{
'x':0x0,'y':0x0
},'prepareGame':function(){
this['addOnReady']=!0x1;
this['gw']=ig['system']['width'];
this['gh']=ig['system']['height'];
this['useResponsive']&&(this['gw']=ig['responsive']['originalWidth'],this['gh']=ig['responsive']['originalHeight']);
this['lastSystemSize']['x']=ig['system']['width'];
this['lastSystemSize']['y']=ig['system']['height'];
this['centerX']=this['gw']/0x2;
this['centerY']=this['gh']/0x2;
this['rnd']=new ig['RandomGenerator']([(Date['now']()*Math['random']())['toString']()]);
this['math']=new ig['MathCollection']();
this['customTime']=new ig['CustomTime']();
this['transition']=new ig['Transition']();
this['transition']['create']();
this['geomDebug']=new ig['CustomDebug']();
this['geom']=new ig['Geometry']();

},'loadLevel':function(_0x25a282){
ig['game']['addOnReady']=!0x1;
this['parent'](_0x25a282);

},'disableBtns':function(){
for(var _0x225575=0x0;
_0x225575<ig['game']['entities']['length'];
_0x225575++)ig['game']['entities'][_0x225575]['inputEnabled']=!0x1;
_SETTINGS['MoreGames']['Enabled']&&curState()['moreBtn']&&curState()['moreBtn']['exists']&&curState()['moreBtn']['hide']();

},'updateGroups':function(){
for(var _0x5e5f4f=0x0;
_0x5e5f4f<this['groups']['length'];
_0x5e5f4f++)this['groups'][_0x5e5f4f]['update']();

},'drawGroups':function(){
for(var _0xa140d8=0x0;
_0xa140d8<this['groups']['length'];
_0xa140d8++)this['groups'][_0xa140d8]['draw']();

},'update':function(){
if(ig['game']['addOnReady']){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['customTime']&&this['customTime']['update']();
this['updateGroups']();
this['transition']&&this['transition']['update']();
this['checkEntities']();
for(var _0x7de5c8=0x0;
_0x7de5c8<this['_deferredKill']['length'];
_0x7de5c8++)this['_deferredKill'][_0x7de5c8]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x7de5c8]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x1161af in this['backgroundAnims']){
var _0x7de5c8=this['backgroundAnims'][_0x1161af],_0x263df9;
for(_0x263df9 in _0x7de5c8)_0x7de5c8[_0x263df9]['update']();

}
}else this['parent']();
if(this['useResponsive']&&(this['lastSystemSize']['x']!=ig['system']['width']||this['lastSystemSize']['y']!=ig['system']['height'])){
this['isPortrait']=ig['system']['width']<ig['system']['height'];
this['lastSystemSize']['x']=ig['system']['width'];
this['lastSystemSize']['y']=ig['system']['height'];
for(_0x263df9=0x0;
_0x263df9<this['entities']['length'];
_0x263df9++)_0x1161af=this['entities'][_0x263df9],'function'==typeof _0x1161af['updateOnOrientationChange']&&_0x1161af['updateOnOrientationChange']();

}
},'draw':function(){
if(ig['game']['addOnReady']){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x35680c;
for(_0x35680c=0x0;
_0x35680c<this['backgroundMaps']['length'];
_0x35680c++){
var _0x4c2eee=this['backgroundMaps'][_0x35680c];
if(_0x4c2eee['foreground'])break;
_0x4c2eee['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x4c2eee['draw']();

}this['drawGroups']();
this['transition']&&this['transition']['draw']();
for(_0x35680c;
_0x35680c<this['backgroundMaps']['length'];
_0x35680c++)_0x4c2eee=this['backgroundMaps'][_0x35680c],_0x4c2eee['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x4c2eee['draw']();

}else this['parent']();

},'parentPos':function(_0x804b92){
for(var _0x7dbab6={
'x':0x0,'y':0x0
},_0x195fd7=!0x1;
!_0x195fd7;
)_0x7dbab6=this['countPos'](_0x804b92,_0x7dbab6),_0x804b92['groupParent']?_0x804b92=_0x804b92['groupParent']:_0x195fd7=!0x0;
return _0x7dbab6;

},'countPos':function(_0xf6c6d2,_0x5e5422){
_0x5e5422['x']+=_0xf6c6d2['x'];
_0x5e5422['y']+=_0xf6c6d2['y'];
return _0x5e5422;

},'checkVisibility':function(_0x546a9d){
var _0x448a75=!0x0;
if(_0x546a9d['visible'])for(var _0x17f911=!0x1;
!_0x17f911;
)_0x546a9d['groupParent']?(_0x546a9d=_0x546a9d['groupParent'],_0x546a9d['visible']||_0x546a9d['forseenVisible']||(_0x448a75=!0x1)):_0x17f911=!0x0;
else _0x546a9d['forseenVisible']||(_0x448a75=!0x1);
return _0x448a75;

},'checkZIndexGroups':function(){
for(var _0xfa1c4=this['tempZIndex']=0x0;
_0xfa1c4<this['groups']['length'];
_0xfa1c4++){
var _0x5e9b30=this['groups'][_0xfa1c4];
_0x5e9b30['zIndex']=this['tempZIndex'];
this['tempZIndex']++;
_0x5e9b30['children']&&0x0<_0x5e9b30['children']['length']&&this['checkZIndexChildren'](_0x5e9b30);

}this['sortEntitiesDeferred']();

},'checkZIndexChildren':function(_0x4ad18b){
_0x4ad18b=_0x4ad18b['children'];
for(var _0x174b36=0x0;
_0x174b36<_0x4ad18b['length'];
_0x174b36++){
var _0x54d060=_0x4ad18b[_0x174b36];
_0x54d060['zIndex']=this['tempZIndex'];
this['tempZIndex']++;
_0x54d060['children']&&0x0<_0x54d060['children']['length']&&this['checkZIndexChildren'](_0x54d060);

}
},'generateFrameNames':function(_0x26b041,_0x299941,_0x2f2030){
_0x2f2030=_0x2f2030?_0x2f2030:[];
for(var _0x5a4114=[];
_0x26b041<=_0x299941;
_0x26b041++)0x0<=_0x2f2030['indexOf'](_0x26b041)||_0x5a4114['push'](_0x26b041);
return _0x5a4114;

},'addGroup':function(_0x42c176,_0x598a4a,_0x501e4d,_0x1c1268){
_0x1c1268=_0x1c1268?_0x1c1268:EntityGroup;
return ig['game']['spawnEntity'](_0x1c1268,_0x42c176,_0x598a4a,_0x501e4d);

},'addText':function(_0x189239,_0x1deeee,_0xd03231,_0x21eb00,_0x36cad5,_0x31098e,_0x2b6a2e){
_0x2b6a2e=_0x2b6a2e?_0x2b6a2e:EntityCustomText;
_0x189239=ig['game']['spawnEntity'](_0x2b6a2e,_0x189239,_0x1deeee,_0x31098e);
_0x189239['inputProperty'](_0xd03231,_0x21eb00,_0x36cad5);
return _0x189239;

},'changePage':function(_0x4ae05d){
ig['game']['disableBtns']();
var _0x1ad4da=isNaN(_0x4ae05d)?ig['game']['director']['levels']['indexOf'](_0x4ae05d):_0x4ae05d;
this['transition']?ig['game']['transition']['close'](_0x1ad4da):ig['game']['director']['jumpTo'](_0x4ae05d);

},'decideHHMMSS':function(_0x119558){
_0x119558=this['countSec'](_0x119558);
var _0x3c8916=parseInt(_0x119558/0xe10),_0x130869=_0x119558-0xe10*_0x3c8916;
_0x119558=parseInt(_0x130869/0x3c);
var _0x130869=parseInt(_0x130869-0x3c*_0x119558),_0x4687d4=_0x3c8916+'';
0xa>_0x3c8916&&(_0x4687d4='0'+_0x3c8916);
_0x3c8916=_0x119558+'';
0xa>_0x119558&&(_0x3c8916='0'+_0x119558);
_0x119558=_0x130869+'';
0xa>_0x130869&&(_0x119558='0'+_0x130869);
return{
'h':_0x4687d4,'m':_0x3c8916,'s':_0x119558
};

},'countMin':function(_0x43ecbb){
_0x43ecbb=this['countSec'](_0x43ecbb);
var _0x468c7b=parseInt(_0x43ecbb/0x3c);
_0x43ecbb=parseInt(_0x43ecbb-0x3c*_0x468c7b);
var _0x2963b7=_0x468c7b+'';
0xa>_0x468c7b&&(_0x2963b7='0'+_0x468c7b);
_0x468c7b=_0x43ecbb+'';
0xa>_0x43ecbb&&(_0x468c7b='0'+_0x43ecbb);
return _0x2963b7+':'+_0x468c7b;

},'countSec':function(_0x9e0f6c){
var _0x52529b=Math['floor'](_0x9e0f6c),_0x3701c2=_0x52529b;
0x0<_0x52529b?0x0<_0x9e0f6c%_0x52529b&&(_0x3701c2=_0x52529b+0x1):_0x3701c2=_0x9e0f6c>_0x52529b?_0x3701c2+0x1:0x0;
return _0x3701c2;

},'writeThousands':function(_0x1cc0e8){
var _0x46fcca=_0x1cc0e8+'';
if(0x3e8<=_0x1cc0e8){
_0x1cc0e8=0x0;
for(var _0x3cd337=_0x46fcca,_0x46fcca='',_0x1ed205=_0x3cd337['length']-0x1;
0x0<=_0x1ed205;
_0x1ed205--){
var _0x4c88d7=_0x3cd337[_0x1ed205];
0x0==_0x1cc0e8%0x3&&_0x1ed205<_0x3cd337['length']-0x1&&(_0x4c88d7+=',',_0x1cc0e8=0x0);
_0x46fcca=_0x4c88d7+_0x46fcca;
_0x1cc0e8++;

}
}return _0x46fcca;

},'upperCase':function(_0x6742a4){
return _0x6742a4[0x0]['toUpperCase']()+_0x6742a4['slice'](0x1);

}
});

});
var fontReady=!0x1,fonts={
'font1':'museo-sans-100','font2':'museo-sans-700','font3':'museo-sans-900'
},_t=function(_0x3e082e){
for(var _0x17000c=_0x3e082e,_0x1a14e1=0x1;
_0x1a14e1<arguments['length'];
_0x1a14e1++)for(var _0x6a41b7=!0x1;
!_0x6a41b7;
){
var _0x3a9c08=_0x17000c['replace']('%'+_0x1a14e1,arguments[_0x1a14e1]);
_0x3a9c08!=_0x17000c?_0x17000c=_0x3a9c08:_0x6a41b7=!0x0;

}return _0x17000c;

},curState=function(){
return ig['game']['controller'];

},csound={
'sfxPlay':function(_0x23999f){
try{
return ig['soundHandler']['sfxPlayer']['play'](_0x23999f);

}catch(_0x3d8712){

}
},'sfxStop':function(_0x4e5e2d){
return ig['soundHandler']['sfxPlayer']['soundList'][_0x4e5e2d]['stop']();

},'sfxIsPlaying':function(_0x20ecb4){
return ig['soundHandler']['sfxPlayer']['soundList'][_0x20ecb4]['playing']();

},'sfxVol':function(_0x8db01e,_0x51daac){
ig['soundHandler']['sfxPlayer']['soundList'][_0x8db01e]['volume'](_0x51daac);

}
},stringToFunction=function(_0x19ebf1){
_0x19ebf1=_0x19ebf1['split']('.');
for(var _0x2708a4=window||this,_0x53ea5a=0x0,_0x317c39=_0x19ebf1['length'];
_0x53ea5a<_0x317c39;
_0x53ea5a++)_0x2708a4=_0x2708a4[_0x19ebf1[_0x53ea5a]];
if('function'!==typeof _0x2708a4)throw Error('function\x20not\x20found');
return _0x2708a4;

},jsonCache={

},imgCache={

},imageCache={

},passSplash=!0x1,LZString=function(){
function _0x8ec7f3(_0x14e986,_0x2110a5){
if(!_0x1e7664[_0x14e986]){
_0x1e7664[_0x14e986]={

};
for(var _0x32959f=0x0;
_0x32959f<_0x14e986['length'];
_0x32959f++)_0x1e7664[_0x14e986][_0x14e986['charAt'](_0x32959f)]=_0x32959f;

}return _0x1e7664[_0x14e986][_0x2110a5];

}var _0x3b5737=String['fromCharCode'],_0x1e7664={

},_0x4b076f={
'compressToBase64':function(_0x375e78){
if(null==_0x375e78)return'';
_0x375e78=_0x4b076f['_compress'](_0x375e78,0x6,function(_0x45dfa6){
return'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/='['charAt'](_0x45dfa6);

});
switch(_0x375e78['length']%0x4){
default:case 0x0:return _0x375e78;
case 0x1:return _0x375e78+'===';
case 0x2:return _0x375e78+'==';
case 0x3:return _0x375e78+'=';

}
},'decompressFromBase64':function(_0x16f0ca){
return null==_0x16f0ca?'':''==_0x16f0ca?null:_0x4b076f['_decompress'](_0x16f0ca['length'],0x20,function(_0x555534){
return _0x8ec7f3('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=',_0x16f0ca['charAt'](_0x555534));

});

},'compressToUTF16':function(_0x10de52){
return null==_0x10de52?'':_0x4b076f['_compress'](_0x10de52,0xf,function(_0x36315f){
return _0x3b5737(_0x36315f+0x20);

})+'\x20';

},'decompressFromUTF16':function(_0xdeddf9){
return null==_0xdeddf9?'':''==_0xdeddf9?null:_0x4b076f['_decompress'](_0xdeddf9['length'],0x4000,function(_0x106cbb){
return _0xdeddf9['charCodeAt'](_0x106cbb)-0x20;

});

},'compressToUint8Array':function(_0x664706){
_0x664706=_0x4b076f['compress'](_0x664706);
for(var _0x55d12c=new Uint8Array(0x2*_0x664706['length']),_0x12144d=0x0,_0x21cf0e=_0x664706['length'];
_0x21cf0e>_0x12144d;
_0x12144d++){
var _0x47716c=_0x664706['charCodeAt'](_0x12144d);
_0x55d12c[0x2*_0x12144d]=_0x47716c>>>0x8;
_0x55d12c[0x2*_0x12144d+0x1]=_0x47716c%0x100;

}return _0x55d12c;

},'decompressFromUint8Array':function(_0x4d51de){
if(null===_0x4d51de||void 0x0===_0x4d51de)return _0x4b076f['decompress'](_0x4d51de);
for(var _0x7c8aea=Array(_0x4d51de['length']/0x2),_0xcacbd8=0x0,_0x6b6bb0=_0x7c8aea['length'];
_0x6b6bb0>_0xcacbd8;
_0xcacbd8++)_0x7c8aea[_0xcacbd8]=0x100*_0x4d51de[0x2*_0xcacbd8]+_0x4d51de[0x2*_0xcacbd8+0x1];
var _0x1d42f8=[];
return _0x7c8aea['forEach'](function(_0x317ce5){
_0x1d42f8['push'](_0x3b5737(_0x317ce5));

}),_0x4b076f['decompress'](_0x1d42f8['join'](''));

},'compressToEncodedURIComponent':function(_0x2ea64f){
return null==_0x2ea64f?'':_0x4b076f['_compress'](_0x2ea64f,0x6,function(_0x21dc3){
return'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$'['charAt'](_0x21dc3);

});

},'decompressFromEncodedURIComponent':function(_0x2dcbd9){
return null==_0x2dcbd9?'':''==_0x2dcbd9?null:(_0x2dcbd9=_0x2dcbd9['replace'](/ /g,'+'),_0x4b076f['_decompress'](_0x2dcbd9['length'],0x20,function(_0x41705){
return _0x8ec7f3('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$',_0x2dcbd9['charAt'](_0x41705));

}));

},'compress':function(_0x52c15f){
return _0x4b076f['_compress'](_0x52c15f,0x10,function(_0x474c9d){
return _0x3b5737(_0x474c9d);

});

},'_compress':function(_0x4aa18c,_0x17dd4a,_0x4cd0dc){
if(null==_0x4aa18c)return'';
var _0x49d86d,_0x4982ea,_0x3b1f08,_0x3ba187={

},_0x585af9={

},_0x509c99='',_0x26b6f8='',_0x16a59b='',_0x3c0807=0x2,_0x5a30e4=0x3,_0x4ee480=0x2,_0x337de5=[],_0x417a16=0x0,_0x2a0112=0x0;
for(_0x3b1f08=0x0;
_0x3b1f08<_0x4aa18c['length'];
_0x3b1f08+=0x1)if(_0x509c99=_0x4aa18c['charAt'](_0x3b1f08),Object['prototype']['hasOwnProperty']['call'](_0x3ba187,_0x509c99)||(_0x3ba187[_0x509c99]=_0x5a30e4++,_0x585af9[_0x509c99]=!0x0),_0x26b6f8=_0x16a59b+_0x509c99,Object['prototype']['hasOwnProperty']['call'](_0x3ba187,_0x26b6f8))_0x16a59b=_0x26b6f8;
else{
if(Object['prototype']['hasOwnProperty']['call'](_0x585af9,_0x16a59b)){
if(0x100>_0x16a59b['charCodeAt'](0x0)){
for(_0x49d86d=0x0;
_0x4ee480>_0x49d86d;
_0x49d86d++)_0x417a16<<=0x1,_0x2a0112==_0x17dd4a-0x1?(_0x2a0112=0x0,_0x337de5['push'](_0x4cd0dc(_0x417a16)),_0x417a16=0x0):_0x2a0112++;
_0x4982ea=_0x16a59b['charCodeAt'](0x0);
for(_0x49d86d=0x0;
0x8>_0x49d86d;
_0x49d86d++)_0x417a16=_0x417a16<<0x1|0x1&_0x4982ea,_0x2a0112==_0x17dd4a-0x1?(_0x2a0112=0x0,_0x337de5['push'](_0x4cd0dc(_0x417a16)),_0x417a16=0x0):_0x2a0112++,_0x4982ea>>=0x1;

}else{
_0x4982ea=0x1;
for(_0x49d86d=0x0;
_0x4ee480>_0x49d86d;
_0x49d86d++)_0x417a16=_0x417a16<<0x1|_0x4982ea,_0x2a0112==_0x17dd4a-0x1?(_0x2a0112=0x0,_0x337de5['push'](_0x4cd0dc(_0x417a16)),_0x417a16=0x0):_0x2a0112++,_0x4982ea=0x0;
_0x4982ea=_0x16a59b['charCodeAt'](0x0);
for(_0x49d86d=0x0;
0x10>_0x49d86d;
_0x49d86d++)_0x417a16=_0x417a16<<0x1|0x1&_0x4982ea,_0x2a0112==_0x17dd4a-0x1?(_0x2a0112=0x0,_0x337de5['push'](_0x4cd0dc(_0x417a16)),_0x417a16=0x0):_0x2a0112++,_0x4982ea>>=0x1;

}_0x3c0807--;
0x0==_0x3c0807&&(_0x3c0807=Math['pow'](0x2,_0x4ee480),_0x4ee480++);
delete _0x585af9[_0x16a59b];

}else{
_0x4982ea=_0x3ba187[_0x16a59b];
for(_0x49d86d=0x0;
_0x4ee480>_0x49d86d;
_0x49d86d++)_0x417a16=_0x417a16<<0x1|0x1&_0x4982ea,_0x2a0112==_0x17dd4a-0x1?(_0x2a0112=0x0,_0x337de5['push'](_0x4cd0dc(_0x417a16)),_0x417a16=0x0):_0x2a0112++,_0x4982ea>>=0x1;

}_0x3c0807--;
0x0==_0x3c0807&&(_0x3c0807=Math['pow'](0x2,_0x4ee480),_0x4ee480++);
_0x3ba187[_0x26b6f8]=_0x5a30e4++;
_0x16a59b=String(_0x509c99);

}if(''!==_0x16a59b){
if(Object['prototype']['hasOwnProperty']['call'](_0x585af9,_0x16a59b)){
if(0x100>_0x16a59b['charCodeAt'](0x0)){
for(_0x49d86d=0x0;
_0x4ee480>_0x49d86d;
_0x49d86d++)_0x417a16<<=0x1,_0x2a0112==_0x17dd4a-0x1?(_0x2a0112=0x0,_0x337de5['push'](_0x4cd0dc(_0x417a16)),_0x417a16=0x0):_0x2a0112++;
_0x4982ea=_0x16a59b['charCodeAt'](0x0);
for(_0x49d86d=0x0;
0x8>_0x49d86d;
_0x49d86d++)_0x417a16=_0x417a16<<0x1|0x1&_0x4982ea,_0x2a0112==_0x17dd4a-0x1?(_0x2a0112=0x0,_0x337de5['push'](_0x4cd0dc(_0x417a16)),_0x417a16=0x0):_0x2a0112++,_0x4982ea>>=0x1;

}else{
_0x4982ea=0x1;
for(_0x49d86d=0x0;
_0x4ee480>_0x49d86d;
_0x49d86d++)_0x417a16=_0x417a16<<0x1|_0x4982ea,_0x2a0112==_0x17dd4a-0x1?(_0x2a0112=0x0,_0x337de5['push'](_0x4cd0dc(_0x417a16)),_0x417a16=0x0):_0x2a0112++,_0x4982ea=0x0;
_0x4982ea=_0x16a59b['charCodeAt'](0x0);
for(_0x49d86d=0x0;
0x10>_0x49d86d;
_0x49d86d++)_0x417a16=_0x417a16<<0x1|0x1&_0x4982ea,_0x2a0112==_0x17dd4a-0x1?(_0x2a0112=0x0,_0x337de5['push'](_0x4cd0dc(_0x417a16)),_0x417a16=0x0):_0x2a0112++,_0x4982ea>>=0x1;

}_0x3c0807--;
0x0==_0x3c0807&&(_0x3c0807=Math['pow'](0x2,_0x4ee480),_0x4ee480++);
delete _0x585af9[_0x16a59b];

}else{
_0x4982ea=_0x3ba187[_0x16a59b];
for(_0x49d86d=0x0;
_0x4ee480>_0x49d86d;
_0x49d86d++)_0x417a16=_0x417a16<<0x1|0x1&_0x4982ea,_0x2a0112==_0x17dd4a-0x1?(_0x2a0112=0x0,_0x337de5['push'](_0x4cd0dc(_0x417a16)),_0x417a16=0x0):_0x2a0112++,_0x4982ea>>=0x1;

}_0x3c0807--;
0x0==_0x3c0807&&(Math['pow'](0x2,_0x4ee480),_0x4ee480++);

}_0x4982ea=0x2;
for(_0x49d86d=0x0;
_0x4ee480>_0x49d86d;
_0x49d86d++)_0x417a16=_0x417a16<<0x1|0x1&_0x4982ea,_0x2a0112==_0x17dd4a-0x1?(_0x2a0112=0x0,_0x337de5['push'](_0x4cd0dc(_0x417a16)),_0x417a16=0x0):_0x2a0112++,_0x4982ea>>=0x1;
for(;
){
if(_0x417a16<<=0x1,_0x2a0112==_0x17dd4a-0x1){
_0x337de5['push'](_0x4cd0dc(_0x417a16));
break;

}_0x2a0112++;

}return _0x337de5['join']('');

},'decompress':function(_0x136bbc){
return null==_0x136bbc?'':''==_0x136bbc?null:_0x4b076f['_decompress'](_0x136bbc['length'],0x8000,function(_0x42115b){
return _0x136bbc['charCodeAt'](_0x42115b);

});

},'_decompress':function(_0x842004,_0x305252,_0x2aacba){
var _0x49f965,_0x5b3cc0,_0x1cb992,_0x473d30,_0x24a9be,_0x90d925,_0x11e796=[],_0x1a8401=0x4,_0x59821f=0x4,_0x5215e0=0x3,_0x316c77=[],_0x490237=_0x2aacba(0x0),_0x32d27c=_0x305252,_0x36a92e=0x1;
for(_0x49f965=0x0;
0x3>_0x49f965;
_0x49f965+=0x1)_0x11e796[_0x49f965]=_0x49f965;
_0x5b3cc0=0x0;
_0x473d30=Math['pow'](0x2,0x2);
for(_0x24a9be=0x1;
_0x24a9be!=_0x473d30;
)_0x1cb992=_0x490237&_0x32d27c,_0x32d27c>>=0x1,0x0==_0x32d27c&&(_0x32d27c=_0x305252,_0x490237=_0x2aacba(_0x36a92e++)),_0x5b3cc0|=(0x0<_0x1cb992?0x1:0x0)*_0x24a9be,_0x24a9be<<=0x1;
switch(_0x5b3cc0){
case 0x0:_0x5b3cc0=0x0;
_0x473d30=Math['pow'](0x2,0x8);
for(_0x24a9be=0x1;
_0x24a9be!=_0x473d30;
)_0x1cb992=_0x490237&_0x32d27c,_0x32d27c>>=0x1,0x0==_0x32d27c&&(_0x32d27c=_0x305252,_0x490237=_0x2aacba(_0x36a92e++)),_0x5b3cc0|=(0x0<_0x1cb992?0x1:0x0)*_0x24a9be,_0x24a9be<<=0x1;
_0x90d925=_0x3b5737(_0x5b3cc0);
break;
case 0x1:_0x5b3cc0=0x0;
_0x473d30=Math['pow'](0x2,0x10);
for(_0x24a9be=0x1;
_0x24a9be!=_0x473d30;
)_0x1cb992=_0x490237&_0x32d27c,_0x32d27c>>=0x1,0x0==_0x32d27c&&(_0x32d27c=_0x305252,_0x490237=_0x2aacba(_0x36a92e++)),_0x5b3cc0|=(0x0<_0x1cb992?0x1:0x0)*_0x24a9be,_0x24a9be<<=0x1;
_0x90d925=_0x3b5737(_0x5b3cc0);
break;
case 0x2:return'';

}_0x49f965=_0x11e796[0x3]=_0x90d925;
for(_0x316c77['push'](_0x90d925);
){
if(_0x36a92e>_0x842004)return'';
_0x5b3cc0=0x0;
_0x473d30=Math['pow'](0x2,_0x5215e0);
for(_0x24a9be=0x1;
_0x24a9be!=_0x473d30;
)_0x1cb992=_0x490237&_0x32d27c,_0x32d27c>>=0x1,0x0==_0x32d27c&&(_0x32d27c=_0x305252,_0x490237=_0x2aacba(_0x36a92e++)),_0x5b3cc0|=(0x0<_0x1cb992?0x1:0x0)*_0x24a9be,_0x24a9be<<=0x1;
switch(_0x90d925=_0x5b3cc0){
case 0x0:_0x5b3cc0=0x0;
_0x473d30=Math['pow'](0x2,0x8);
for(_0x24a9be=0x1;
_0x24a9be!=_0x473d30;
)_0x1cb992=_0x490237&_0x32d27c,_0x32d27c>>=0x1,0x0==_0x32d27c&&(_0x32d27c=_0x305252,_0x490237=_0x2aacba(_0x36a92e++)),_0x5b3cc0|=(0x0<_0x1cb992?0x1:0x0)*_0x24a9be,_0x24a9be<<=0x1;
_0x11e796[_0x59821f++]=_0x3b5737(_0x5b3cc0);
_0x90d925=_0x59821f-0x1;
_0x1a8401--;
break;
case 0x1:_0x5b3cc0=0x0;
_0x473d30=Math['pow'](0x2,0x10);
for(_0x24a9be=0x1;
_0x24a9be!=_0x473d30;
)_0x1cb992=_0x490237&_0x32d27c,_0x32d27c>>=0x1,0x0==_0x32d27c&&(_0x32d27c=_0x305252,_0x490237=_0x2aacba(_0x36a92e++)),_0x5b3cc0|=(0x0<_0x1cb992?0x1:0x0)*_0x24a9be,_0x24a9be<<=0x1;
_0x11e796[_0x59821f++]=_0x3b5737(_0x5b3cc0);
_0x90d925=_0x59821f-0x1;
_0x1a8401--;
break;
case 0x2:return _0x316c77['join']('');

}if(0x0==_0x1a8401&&(_0x1a8401=Math['pow'](0x2,_0x5215e0),_0x5215e0++),_0x11e796[_0x90d925])_0x5b3cc0=_0x11e796[_0x90d925];
else{
if(_0x90d925!==_0x59821f)return null;
_0x5b3cc0=_0x49f965+_0x49f965['charAt'](0x0);

}_0x316c77['push'](_0x5b3cc0);
_0x11e796[_0x59821f++]=_0x49f965+_0x5b3cc0['charAt'](0x0);
_0x1a8401--;
_0x49f965=_0x5b3cc0;
0x0==_0x1a8401&&(_0x1a8401=Math['pow'](0x2,_0x5215e0),_0x5215e0++);

}
}
};
return _0x4b076f;

}();
'function'==typeof define&&define['amd']?define(function(){
return LZString;

}):'undefined'!=typeof module&&null!=module&&(module['exports']=LZString);
var FontDetect=function(){
function _0x3526c1(){
if(!_0x11d429){
_0x11d429=!0x0;
var _0x180012=document['body'],_0xf9588b=document['body']['firstChild'],_0x30fc34=document['createElement']('div');
_0x30fc34['id']='fontdetectHelper';
_0x419d95=document['createElement']('span');
_0x419d95['innerText']='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
_0x30fc34['appendChild'](_0x419d95);
_0x180012['insertBefore'](_0x30fc34,_0xf9588b);
_0x30fc34['style']['position']='absolute';
_0x30fc34['style']['visibility']='hidden';
_0x30fc34['style']['top']='-200px';
_0x30fc34['style']['left']='-100000px';
_0x30fc34['style']['width']='100000px';
_0x30fc34['style']['height']='200px';
_0x30fc34['style']['fontSize']='100px';

}
}var _0x11d429=!0x1,_0x113422=['serif','sans-serif','monospace','cursive','fantasy'],_0x419d95=null;
return{
'onFontLoaded':function(_0x48682f,_0x464349,_0x235210,_0x13e649){
if(_0x48682f){
var _0x39b817=_0x13e649&&_0x13e649['msInterval']?_0x13e649['msInterval']:0x64,_0x25db98=_0x13e649&&_0x13e649['msTimeout']?_0x13e649['msTimeout']:0x7d0;
if(_0x464349||_0x235210){
if(_0x11d429||_0x3526c1(),this['isFontLoaded'](_0x48682f))return void(_0x464349&&_0x464349(_0x48682f));
var _0x214441=this,_0x12ab50=new Date()['getTime'](),_0x2fbd7c=setInterval(function(){
if(_0x214441['isFontLoaded'](_0x48682f))return clearInterval(_0x2fbd7c),void _0x464349(_0x48682f);
new Date()['getTime']()-_0x12ab50>_0x25db98&&(clearInterval(_0x2fbd7c),_0x235210&&_0x235210(_0x48682f));

},_0x39b817);

}
}
},'isFontLoaded':function(_0xf399a5){
var _0x2d4f10=0x0,_0xe365d1=0x0;
_0x11d429||_0x3526c1();
for(var _0x4d259b=0x0;
_0x4d259b<_0x113422['length'];
++_0x4d259b){
if(_0x419d95['style']['fontFamily']='\x22'+_0xf399a5+'\x22,'+_0x113422[_0x4d259b],_0x2d4f10=_0x419d95['offsetWidth'],0x0<_0x4d259b&&_0x2d4f10!=_0xe365d1)return!0x1;
_0xe365d1=_0x2d4f10;

}return!0x0;

},'whichFont':function(_0x27085d){
_0x27085d=(_0x27085d instanceof Element?window['getComputedStyle'](_0x27085d)['getPropertyValue']('font-family'):window['jQuery']?$(_0x27085d)['css']('font-family'):'')['split'](',');
for(var _0x8daaac=_0x27085d['shift']();
_0x8daaac;
){
for(var _0x8daaac=_0x8daaac['replace'](/^\s*['"]?\s*([^'"]*)\s*['"]?\s*$/,'$1'),_0x58eda0=0x0;
_0x58eda0<_0x113422['length'];
_0x58eda0++)if(_0x8daaac==_0x113422[_0x58eda0])return _0x8daaac;
if(this['isFontLoaded'](_0x8daaac))return _0x8daaac;
_0x8daaac=_0x27085d['shift']();

}return null;

}
};

}();
ig['baked']=!0x0;
ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.impact')['defines'](function(){
ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x825bf4=0x1,_0x4eab57={

};
window['ig']['setAnimation']=function(_0x6cd1fc){
var _0x3b8303=_0x825bf4++;
_0x4eab57[_0x3b8303]=!0x0;
var _0x299f89=ig['system']['fps']||0x3c;
performance['now']();
var _0x486575=function(_0xbee9a1){
if(_0x4eab57[_0x3b8303]){
window['requestAnimationFrame'](_0x486575);
for(_0x6cd1fc();
performance['now']()-_0xbee9a1<0x3e8/_0x299f89;
);

}
};
window['requestAnimationFrame'](_0x486575);
return _0x3b8303;

};
window['ig']['clearAnimation']=function(_0x125700){
delete _0x4eab57[_0x125700];

};

}
});
ig['baked']=!0x0;
ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x12e453=Date['now'](),_0x28891e=(_0x12e453-ig['Timer']['_last'])/0x3e8;
0x0>_0x28891e&&(_0x28891e=0x0);
ig['Timer']['time']+=Math['min'](_0x28891e,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x12e453;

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
'CRISP':function(_0x231495,_0x59ff73){
_0x59ff73['imageSmoothingEnabled']=_0x59ff73['msImageSmoothingEnabled']=_0x59ff73['mozImageSmoothingEnabled']=_0x59ff73['oImageSmoothingEnabled']=!0x1;
_0x231495['style']['imageRendering']='-moz-crisp-edges';
_0x231495['style']['imageRendering']='-o-crisp-edges';
_0x231495['style']['imageRendering']='-webkit-optimize-contrast';
_0x231495['style']['imageRendering']='crisp-edges';
_0x231495['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x6a32f2,_0x4216e6){
_0x4216e6['imageSmoothingEnabled']=_0x4216e6['msImageSmoothingEnabled']=_0x4216e6['mozImageSmoothingEnabled']=_0x4216e6['oImageSmoothingEnabled']=!0x0;
_0x6a32f2['style']['imageRendering']='';
_0x6a32f2['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x23e171=!0x1;
try{
_0x23e171=window['self']!==window['top'],!0x1===_0x23e171&&(_0x23e171=0x0<window['frames']['length']);

}catch(_0x4c67d9){
_0x23e171=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x42ce16){
var _0x537804=_0x42ce16['target']['tagName'];
if(!('INPUT'==_0x537804||'TEXTAREA'==_0x537804))if(_0x537804='keydown'==_0x42ce16['type']?_0x42ce16['keyCode']:0x2==_0x42ce16['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x23e171&&0x0>_0x537804&&window['focus'](),('touchstart'==_0x42ce16['type']||'mousedown'==_0x42ce16['type'])&&this['mousemove'](_0x42ce16),_0x537804=this['bindings'][_0x537804])this['actions'][_0x537804]=!0x0,this['locks'][_0x537804]||(this['presses'][_0x537804]=!0x0,this['locks'][_0x537804]=!0x0),_0x42ce16['stopPropagation'](),_0x42ce16['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x2a5111){
var _0x2ab1af=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x25a629={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x25a629=ig['system']['canvas']['getBoundingClientRect']());
_0x2a5111=_0x2a5111['touches']?_0x2a5111['touches'][0x0]:_0x2a5111;
this['mouse']['x']=(_0x2a5111['clientX']-_0x25a629['left'])/_0x2ab1af;
this['mouse']['y']=(_0x2a5111['clientY']-_0x25a629['top'])/_0x2ab1af;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x307c6c){

}
},'keyup':function(_0x3dedef){
var _0x1af100=_0x3dedef['target']['tagName'];
if(!('INPUT'==_0x1af100||'TEXTAREA'==_0x1af100))if(_0x1af100=this['bindings']['keyup'==_0x3dedef['type']?_0x3dedef['keyCode']:0x2==_0x3dedef['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x1af100]=!0x0;
_0x3dedef['stopPropagation']();
_0x3dedef['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4178fa){

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x5650ac,_0x134881,_0x14e928,_0xcacfd8){
this['r']=_0x5650ac||0x0;
this['g']=_0x134881||0x0;
this['b']=_0x14e928||0x0;
this['a']=_0xcacfd8||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x424b9e=this['r']['toString'](0x10),_0x5cc7fa=this['g']['toString'](0x10),_0x57c574=this['b']['toString'](0x10);
0x2>_0x424b9e['length'];
)_0x424b9e='0'+_0x424b9e;
for(;
0x2>_0x5cc7fa['length'];
)_0x5cc7fa='0'+_0x5cc7fa;
for(;
0x2>_0x57c574['length'];
)_0x57c574='0'+_0x57c574;
return'#'+_0x424b9e+_0x5cc7fa+_0x57c574;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
var _0x532eb2=[{
'ext':'woff','format':'woff'
},{
'ext':'ttf','format':'truetype'
}];
this['fonts']=[];
for(var _0x2dc300 in fonts){
var _0x53860b={

};
_0x53860b['name']=fonts[_0x2dc300];
_0x53860b['source']='media/fonts/'+fonts[_0x2dc300];
this['fonts']['push'](_0x53860b);

}if(0x0<this['fonts']['length']){
_0x2dc300=document['createElement']('style');
_0x2dc300['type']='text/css';
for(var _0x53860b='',_0x3e2fad=0x0;
_0x3e2fad<this['fonts']['length'];
_0x3e2fad++){
for(var _0x20e4f3=this['fonts'][_0x3e2fad],_0x53860b=_0x53860b+('@font-face\x20{
font-family:\x20\x27'+_0x20e4f3['name']+'\x27;
src:'),_0xe41959=0x0;
_0xe41959<_0x532eb2['length'];
_0xe41959++){
var _0x104541=_0x532eb2[_0xe41959],_0x104541='url(\x27'+_0x20e4f3['source']+'.'+_0x104541['ext']+'\x27)\x20format(\x27'+_0x104541['format']+'\x27)';
_0xe41959<_0x532eb2['length']-0x1&&(_0x104541+=',');
_0x53860b+=_0x104541;

}_0x53860b+='
}';

}_0x2dc300['appendChild'](document['createTextNode'](_0x53860b));
document['head']['appendChild'](_0x2dc300);

}
},'isValid':function(){
for(var _0x12da8e=0x0;
_0x12da8e<this['fonts']['length'];
_0x12da8e++)if(!this['_isValidName'](this['fonts'][_0x12da8e]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x13ec14){
return-0x1==_0x13ec14['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x4c8a5a,_0x6d1206){
this['onload']=_0x4c8a5a;
this['onerror']=_0x6d1206;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x39913a=[],_0x35beb6=0x0;
_0x35beb6<this['fontInfo']['fonts']['length'];
_0x35beb6++){
var _0x5cddbc=new FontFaceObserver(this['fontInfo']['fonts'][_0x35beb6]['name']);
_0x39913a['push'](_0x5cddbc['load']());

}Promise['all'](_0x39913a)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x25c4dd,_0x40f3af,_0xb02d53,_0x1cadfe){
if(this['JQUERYAVAILABLE'])_0x25c4dd['on'](_0x40f3af,_0xb02d53);
else _0x25c4dd['addEventListener'](_0x40f3af,_0xb02d53,_0x1cadfe);

},'create':function(_0x505fd7){
return this['JQUERYAVAILABLE']?$('<'+_0x505fd7+'>'):ig['$new'](_0x505fd7);

},'getElementByClass':function(_0x4705c4){
return this['JQUERYAVAILABLE']?$('.'+_0x4705c4):document['getElementsByClassName'](_0x4705c4);

},'getElementById':function(_0x10ea99){
return this['JQUERYAVAILABLE']?0x0<$(_0x10ea99)['length']?$(_0x10ea99):null:ig['$'](_0x10ea99);

},'appendChild':function(_0x5ea15c,_0x561afd){
this['JQUERYAVAILABLE']?_0x5ea15c['append'](_0x561afd):_0x5ea15c['appendChild'](_0x561afd);

},'appendToBody':function(_0x9b6c15){
this['JQUERYAVAILABLE']?$('body')['append'](_0x9b6c15):document['body']['appendChild'](_0x9b6c15);

},'resize':function(_0x8890c5,_0x444a22,_0x751556){
if(this['JQUERYAVAILABLE'])_0x8890c5['width'](_0x444a22['toFixed'](0x2)),_0x8890c5['height'](_0x751556['toFixed'](0x2));
else{
var _0x1b22fb=_0x8890c5['style']['visibility'];
_0x444a22='width:'+_0x444a22['toFixed'](0x2)+'px;
\x20height:'+_0x751556['toFixed'](0x2)+'px;
';
this['attr'](_0x8890c5,'style',_0x444a22);
_0x8890c5['style']['visibility']=_0x1b22fb;

}
},'resizeOffsetLeft':function(_0xba1557,_0x40f7cb,_0x398881,_0x527574){
if(this['JQUERYAVAILABLE'])_0xba1557['width'](_0x40f7cb['toFixed'](0x2)),_0xba1557['height'](_0x398881['toFixed'](0x2)),_0xba1557['css']('left',_0x527574);
else{
var _0x4dba83=_0xba1557['style']['visibility'];
_0x40f7cb='width:'+_0x40f7cb['toFixed'](0x2)+'px;
\x20height:'+_0x398881['toFixed'](0x2)+'px;
\x20left:\x20'+_0x527574['toFixed'](0x2)+'px;
';
this['attr'](_0xba1557,'style',_0x40f7cb);
_0xba1557['style']['visibility']=_0x4dba83;

}
},'resizeOffset':function(_0x24cd34,_0x23ea42,_0x48f379,_0x445d98,_0x3883b1){
if(this['JQUERYAVAILABLE'])_0x24cd34['width'](_0x23ea42['toFixed'](0x2)),_0x24cd34['height'](_0x48f379['toFixed'](0x2)),_0x24cd34['css']('left',_0x445d98),_0x24cd34['css']('top',_0x3883b1);
else{
var _0x2eef94=_0x24cd34['style']['visibility'];
_0x23ea42='width:'+_0x23ea42['toFixed'](0x2)+'px;
\x20height:'+_0x48f379['toFixed'](0x2)+'px;
\x20left:\x20'+_0x445d98['toFixed'](0x2)+'px;
\x20top:\x20'+_0x3883b1['toFixed'](0x2)+'px;
';
this['attr'](_0x24cd34,'style',_0x23ea42);
_0x24cd34['style']['visibility']=_0x2eef94;

}
},'css':function(_0x3814db,_0x5d79ff){
if(this['JQUERYAVAILABLE'])_0x3814db['css'](_0x5d79ff);
else{
var _0x519daf='',_0x272154;
for(_0x272154 in _0x5d79ff)_0x519daf+=_0x272154+':'+_0x5d79ff[_0x272154]+';
';
this['attr'](_0x3814db,'style',_0x519daf);

}
},'getOffsets':function(_0x334e2e){
return this['JQUERYAVAILABLE']?(_0x334e2e=_0x334e2e['offset'](),{
'left':_0x334e2e['left'],'top':_0x334e2e['top']
}):{
'left':_0x334e2e['offsetLeft'],'top':_0x334e2e['offsetTop']
};

},'attr':function(_0x192403,_0x54d122,_0x562608){
if('undefined'===typeof _0x562608)return this['JQUERYAVAILABLE']?_0x192403['attr'](_0x54d122):_0x192403['getAttribute'](_0x54d122);
this['JQUERYAVAILABLE']?_0x192403['attr'](_0x54d122,_0x562608):_0x192403['setAttribute'](_0x54d122,_0x562608);

},'show':function(_0x19975c){
_0x19975c&&'undefined'!==typeof _0x19975c&&(this['JQUERYAVAILABLE']?(_0x19975c['show'](),_0x19975c['css']('visibility','visible')):_0x19975c&&(_0x19975c['style']?_0x19975c['style']['visibility']='visible':_0x19975c[0x0]&&(_0x19975c[0x0]['style']['visibility']='visible')));

},'hide':function(_0x5bf89e){
_0x5bf89e&&'undefined'!==typeof _0x5bf89e&&(this['JQUERYAVAILABLE']?(_0x5bf89e['hide'](),_0x5bf89e['css']('visibility','hidden')):_0x5bf89e&&(_0x5bf89e['style']?_0x5bf89e['style']['visibility']='hidden':_0x5bf89e[0x0]&&(_0x5bf89e[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x4b4109){
for(var _0x52625b=window['location']['search']['substring'](0x1)['split']('&'),_0x312e32=0x0;
_0x312e32<_0x52625b['length'];
_0x312e32++){
var _0x1b7aba=_0x52625b[_0x312e32]['match'](/([^=]+?)=(.+)/);
if(_0x1b7aba&&decodeURIComponent(_0x1b7aba[0x1])==_0x4b4109)return decodeURIComponent(_0x1b7aba[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x39bf33=this['getQueryVariable']('device');
if(_0x39bf33)switch(_0x39bf33){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x2d2190=this['getQueryVariable']('force-rotate');
if(_0x2d2190)switch(_0x2d2190){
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
ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x1,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x780,0x438)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x780,0x438)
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
},'init':function(_0x1ac985){
this['domHandler']=_0x1ac985;
if('undefined'===typeof _0x1ac985)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x32b1c0=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x32b1c0['x'],this['mobile']['actualSize']['y']/_0x32b1c0['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x4d95d0=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x4d95d0=_0x4d95d0['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x32b1c0['x']*_0x4d95d0;
this['mobile']['actualSize']['y']=_0x32b1c0['y']*_0x4d95d0;
this['scaleRatioMultiplier']['x']=_0x4d95d0;
this['scaleRatioMultiplier']['y']=_0x4d95d0;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x32b1c0=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x32b1c0['x'],this['desktop']['actualSize']['y']/_0x32b1c0['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x4d95d0=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x4d95d0=_0x4d95d0['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x32b1c0['x']*_0x4d95d0,this['desktop']['actualSize']['y']=_0x32b1c0['y']*_0x4d95d0,this['scaleRatioMultiplier']['x']=_0x4d95d0,this['scaleRatioMultiplier']['y']=_0x4d95d0);

},'resizeLayers':function(){
for(var _0x106be9=0x0;
_0x106be9<this['coreDivsToResize']['length'];
_0x106be9++){
var _0x5ce820=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x106be9]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x2e0097=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x3e0835=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x2e0097&&(_0x2e0097=0x0);
0x0>_0x3e0835&&(_0x3e0835=0x0);
ig['domHandler']['resizeOffset'](_0x5ce820,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x2e0097,_0x3e0835);
var _0x282554=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x5ce820,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x282554=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x2e0097=Math['min'](_0x282554['x'],_0x282554['y']),_0x282554=this['mobile']['actualResolution']['y']*_0x2e0097,_0x1a02c9=this['mobile']['actualResolution']['x']*_0x2e0097,_0x2e0097=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x282554/0x2),_0x3e0835=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x1a02c9/0x2);
0x0>_0x2e0097&&(_0x2e0097=0x0);
0x0>_0x3e0835&&(_0x3e0835=0x0);
ig['domHandler']['resizeOffset'](_0x5ce820,Math['floor'](_0x282554),Math['floor'](_0x1a02c9),_0x2e0097,_0x3e0835);

}
}else ig['domHandler']['resize'](_0x5ce820,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x5ce820,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x2e0097=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x3e0835=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x2e0097&&(_0x2e0097=0x0),0x0>_0x3e0835&&(_0x3e0835=0x0),ig['domHandler']['resizeOffset'](_0x5ce820,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x2e0097,_0x3e0835));

}for(var _0x64795f in this['adsToResize'])_0x106be9=ig['domHandler']['getElementById']('#'+_0x64795f),_0x5ce820=ig['domHandler']['getElementById']('#'+_0x64795f+'-Box'),_0x282554=(window['innerWidth']-this['adsToResize'][_0x64795f]['box-width'])/0x2+'px',_0x2e0097=(window['innerHeight']-this['adsToResize'][_0x64795f]['box-height'])/0x2+'px',_0x106be9&&ig['domHandler']['css'](_0x106be9,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x5ce820&&ig['domHandler']['css'](_0x5ce820,{
'left':_0x282554,'top':_0x2e0097
});
_0x106be9=ig['domHandler']['getElementById']('#canvas');
_0x5ce820=ig['domHandler']['getOffsets'](_0x106be9);
_0x106be9=_0x5ce820['left'];
_0x5ce820=_0x5ce820['top'];
_0x282554=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x64795f in this['dynamicClickableEntityDivs']){
_0x2e0097=ig['domHandler']['getElementById']('#'+_0x64795f);
if(ig['ua']['mobile']){
var _0x1a02c9=this['dynamicClickableEntityDivs'][_0x64795f]['entity_pos_x'],_0x70a0d9=this['dynamicClickableEntityDivs'][_0x64795f]['entity_pos_y'],_0x5cafb9=this['dynamicClickableEntityDivs'][_0x64795f]['width'],_0x3e0835=this['dynamicClickableEntityDivs'][_0x64795f]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x1a02c9=Math['floor'](_0x106be9+_0x1a02c9*this['scaleRatioMultiplier']['x'])+'px',_0x70a0d9=Math['floor'](_0x5ce820+_0x70a0d9*this['scaleRatioMultiplier']['y'])+'px',_0x5cafb9=Math['floor'](_0x5cafb9*this['scaleRatioMultiplier']['x'])+'px',_0x3e0835=Math['floor'](_0x3e0835*this['scaleRatioMultiplier']['y'])+'px'):(_0x1a02c9=Math['floor'](_0x1a02c9*this['sizeRatio']['x'])+'px',_0x70a0d9=Math['floor'](_0x70a0d9*this['sizeRatio']['y'])+'px',_0x5cafb9=Math['floor'](_0x5cafb9*this['sizeRatio']['x'])+'px',_0x3e0835=Math['floor'](_0x3e0835*this['sizeRatio']['y'])+'px');

}else _0x1a02c9=this['dynamicClickableEntityDivs'][_0x64795f]['entity_pos_x'],_0x70a0d9=this['dynamicClickableEntityDivs'][_0x64795f]['entity_pos_y'],_0x5cafb9=this['dynamicClickableEntityDivs'][_0x64795f]['width'],_0x3e0835=this['dynamicClickableEntityDivs'][_0x64795f]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x1a02c9=Math['floor'](_0x1a02c9*this['sizeRatio']['x'])+'px',_0x70a0d9=Math['floor'](_0x70a0d9*this['sizeRatio']['y'])+'px',_0x5cafb9=Math['floor'](_0x5cafb9*this['sizeRatio']['x'])+'px',_0x3e0835=Math['floor'](_0x3e0835*this['sizeRatio']['y'])+'px'):(_0x1a02c9=Math['floor'](_0x106be9+_0x1a02c9*this['scaleRatioMultiplier']['x'])+'px',_0x70a0d9=Math['floor'](_0x5ce820+_0x70a0d9*this['scaleRatioMultiplier']['y'])+'px',_0x5cafb9=Math['floor'](_0x5cafb9*this['scaleRatioMultiplier']['x'])+'px',_0x3e0835=Math['floor'](_0x3e0835*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x2e0097,{
'float':'left','position':'absolute','left':_0x1a02c9,'top':_0x70a0d9,'width':_0x5cafb9,'height':_0x3e0835,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x64795f]['font-size']&&ig['domHandler']['css'](_0x2e0097,{
'font-size':this['dynamicClickableEntityDivs'][_0x64795f]['font-size']*_0x282554+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x2a676a=!0x1,_0x2a676a=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x3aaa0c=this['domHandler']['getElementById']('#orientate'),_0x28e86f=this['domHandler']['getElementById']('#game');
_0x2a676a?(this['domHandler']['show'](_0x3aaa0c),this['domHandler']['hide'](_0x28e86f),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x28e86f),this['domHandler']['hide'](_0x3aaa0c),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x396e10 in this['adsToResize']){
var _0x3d09e=ig['domHandler']['getElementById']('#'+_0x396e10),_0x47392c=ig['domHandler']['getElementById']('#'+_0x396e10+'-Box'),_0x9b16aa=(window['innerWidth']-this['adsToResize'][_0x396e10]['box-width'])/0x2+'px',_0x40f4ec=(window['innerHeight']-this['adsToResize'][_0x396e10]['box-height'])/0x2+'px';
_0x3d09e&&ig['domHandler']['css'](_0x3d09e,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x47392c&&ig['domHandler']['css'](_0x47392c,{
'left':_0x9b16aa,'top':_0x40f4ec
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x3c1922){
_0x3c1922['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x4d7a6a){
_0x4d7a6a['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x25f372){
_0x25f372['preventDefault']();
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
document['ontouchmove']=function(_0x5f06ff){
window['scrollTo'](0x0,0x1);
_0x5f06ff['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x2ef2f1=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x44e38a='ontouchstart'in document['documentElement'];
if(_0x2ef2f1&&_0x44e38a){
var _0xab6e00=_0x2ef2f1=!0x1,_0x1ea5e2=0x0,_0xa36acc=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x2ef2f1=!0x0);

}catch(_0x45b92a){

}try{
if(_0x2ef2f1)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x378180){

}_0x2ef2f1=document['head']||document['body'];
_0x44e38a=document['createElement']('style');
_0x44e38a['type']='text/css';
_0x44e38a['styleSheet']?_0x44e38a['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x44e38a['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x2ef2f1['appendChild'](_0x44e38a);
try{
addEventListener('test',null,{
get 'passive'(){
_0xab6e00=!0x0;

}
});

}catch(_0x2dd4cb){

}document['addEventListener']('touchstart',function(_0x1aede9){
0x1===_0x1aede9['touches']['length']&&(_0x1ea5e2=_0x1aede9['touches'][0x0]['clientY'],_0xa36acc=0x0===window['pageYOffset']);

},!!_0xab6e00&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0xea4754){
var _0x369c53;
if(_0x369c53=_0xa36acc){
_0xa36acc=!0x1;
_0x369c53=_0xea4754['touches'][0x0]['clientY'];
var _0x180881=_0x369c53-_0x1ea5e2;
_0x369c53=(_0x1ea5e2=_0x369c53,0x0<_0x180881);

}if(_0x369c53)return _0xea4754['preventDefault']();

},!!_0xab6e00&&{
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
},'run':function(_0x24b184,_0xc961c){
if(this['apiAvailable'][_0x24b184])this['apiAvailable'][_0x24b184](_0xc961c);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x25a6eb){
this['debug']&&console['log']('play\x20sound\x20',_0x25a6eb);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x50fed5){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x50fed5?this['stayMuteFlag']=!0x0:_0x50fed5&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x2a61c2){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x2a61c2?this['stayMuteFlag']=!0x1:_0x2a61c2&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x4e0aac,_0x161121){
this['parent'](_0x4e0aac,_0x161121);
for(var _0x122a22 in _0x4e0aac)this['soundList'][_0x122a22]=_0x122a22,ig['music']['add'](_0x4e0aac[_0x122a22]['path']+'.*',_0x122a22);
_0x161121&&_0x161121['loop']&&(ig['music']['loop']=_0x161121['loop']);

},'play':function(_0x2af3ca){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x2af3ca?ig['music']['play'](_0x2af3ca):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x3b66fe){
console['log']('impactmusic:',_0x3b66fe);
ig['music']['volume']=0x0>_0x3b66fe?0x0:isNaN(_0x3b66fe)?0x1:0x1<_0x3b66fe?0x1:_0x3b66fe;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x572630){
this['parent'](_0x572630);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x50a295){
this['parent'](_0x50a295);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x59a68d,_0xe1084f){
this['parent'](_0x59a68d,_0xe1084f);
for(var _0x314cb3 in _0x59a68d){
var _0x89dd48=new ig['Sound'](_0x59a68d[_0x314cb3]['path']+'.*');
this['soundList'][_0x314cb3]=_0x89dd48;

}
},'play':function(_0x20487c){
this['stayMuteFlag']||('object'===typeof _0x20487c?(console['log'](_0x20487c+'\x20exists'),_0x20487c['play']()):'string'===typeof _0x20487c&&this['soundList'][_0x20487c]['play']());

},'stop':function(_0x4966d9){
this['parent'](_0x4966d9);
_0x4966d9['stop']();

},'volume':function(_0x26aeb0){
ig['soundManager']['volume']=0x0>_0x26aeb0?0x0:isNaN(_0x26aeb0)?0x1:0x1<_0x26aeb0?0x1:_0x26aeb0;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x19eb59){
this['parent'](_0x19eb59);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x489cd4){
this['parent'](_0x489cd4);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x2e9701,_0x57c932){
this['parent'](_0x2e9701,_0x57c932);
for(var _0xd178f6 in _0x2e9701){
var _0x4541b3=_0x2e9701[_0xd178f6]['path'],_0x4541b3=new Howl({
'src':[_0x4541b3+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x4541b3+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0xd178f6]=_0x4541b3;

}
},'play':function(_0x1a7907){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x1a7907?_0x1a7907['play']():'string'===typeof _0x1a7907&&this['soundList'][_0x1a7907]['play']());

},'stop':function(_0x556f2d){
this['parent'](_0x556f2d);
'object'===typeof _0x556f2d?_0x556f2d['stop']():'string'===typeof _0x556f2d&&this['soundList'][_0x556f2d]['stop']();

},'volume':function(_0x59e5a5){
for(var _0x429aa9 in this['soundList']){
if(0x0>_0x59e5a5){
this['soundList'][_0x429aa9]['volume'](0x0);
break;

}isNaN(_0x59e5a5)?this['soundList'][_0x429aa9]['volume'](0x1):0x1<_0x59e5a5?this['soundList'][_0x429aa9]['volume'](0x1):this['soundList'][_0x429aa9]['volume'](_0x59e5a5);

}
},'getVolume':function(){
for(var _0x4fb358 in this['soundList'])return this['soundList'][_0x4fb358]['volume']();

},'mute':function(_0xd61aed){
this['parent'](_0xd61aed);
Howler['mute'](!0x0);

},'unmute':function(_0x14b294){
this['parent'](_0x14b294);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x48d1b7,_0x3c0a5d){
this['parent'](_0x48d1b7,_0x3c0a5d);
for(var _0x4f1dd7 in _0x48d1b7){
var _0x1fc6bd=_0x48d1b7[_0x4f1dd7]['path'],_0x1fc6bd=new Howl({
'src':[_0x1fc6bd+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x1fc6bd+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x4f1dd7]=_0x1fc6bd;

}
},'play':function(_0x106b9a){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x106b9a)this['bgmPlaying']=!0x0,_0x106b9a['play']();
else if('string'===typeof _0x106b9a)this['bgmPlaying']=!0x0,this['soundList'][_0x106b9a]['play']();
else for(var _0x350c2a in this['soundList']){
this['soundList'][_0x350c2a]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x202e9d){
this['parent'](_0x202e9d);
if(this['bgmPlaying']){
for(var _0x113ad in this['soundList'])this['soundList'][_0x113ad]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x1eeb5a){
console['log']('howler',_0x1eeb5a);
for(var _0x261751 in this['soundList']){
if(0x0>_0x1eeb5a){
this['soundList'][_0x261751]['volume'](0x0);
break;

}isNaN(_0x1eeb5a)?this['soundList'][_0x261751]['volume'](0x1):0x1<_0x1eeb5a?this['soundList'][_0x261751]['volume'](0x1):this['soundList'][_0x261751]['volume'](_0x1eeb5a);

}
},'getVolume':function(){
for(var _0xab3a0b in this['soundList'])return this['soundList'][_0xab3a0b]['volume']();

},'mute':function(_0x1fef56){
this['parent'](_0x1fef56);
Howler['mute'](!0x0);

},'unmute':function(_0x3f80f6){
this['parent'](_0x3f80f6);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x1d4828,_0x3bd5af){
this['parent'](_0x1d4828,_0x3bd5af);
for(var _0x262e1a in _0x1d4828){
this['soundList'][_0x262e1a]=_0x262e1a;
var _0x32907f=_0x1d4828[_0x262e1a]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x32907f+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x32907f+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x1d4828[_0x262e1a]['startMp3'],'end':_0x1d4828[_0x262e1a]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x1bfd6c){
console['log']('jukebox:',_0x1bfd6c);
0x0>=_0x1bfd6c?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x1bfd6c)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x1bfd6c?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x1bfd6c);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x915298){
this['parent'](_0x915298);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x1cf323){
this['parent'](_0x1cf323);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x5e160e){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x996af2){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x29a949){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x5e160e));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x5e160e,this['initWebAudio'](_0x5e160e));

},'initWebAudio':function(_0x5ac48a){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x576185='start',_0x1cd78e='stop',_0x4b6271=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x4b6271['start']&&(_0x576185='noteOn');
this['webaudio']['compatibility']['start']=_0x576185;
'function'!==typeof _0x4b6271['stop']&&(_0x1cd78e='noteOff');
this['webaudio']['compatibility']['stop']=_0x1cd78e;
for(var _0x1b55d1 in _0x5ac48a){
this['soundList'][_0x1b55d1]=_0x1b55d1;
var _0x1cd78e=_0x5ac48a[_0x1b55d1]['path'],_0x576185=_0x1cd78e+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x2dd02a=_0x1cd78e+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x2dd02a=_0x576185):(_0x1cd78e=navigator['userAgent']['toLowerCase'](),-0x1!=_0x1cd78e['indexOf']('safari')&&-0x1>=_0x1cd78e['indexOf']('chrome')&&(_0x2dd02a=_0x576185),_0x1cd78e['indexOf']('win64')&&(_0x2dd02a=_0x576185));
var _0x510a02=new XMLHttpRequest();
_0x510a02['open']('GET',_0x2dd02a,!0x0);
_0x510a02['responseType']='arraybuffer';
_0x510a02['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x510a02['response'],function(_0x10d1e8){
this['webaudio']['buffer']=_0x10d1e8;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x2dd02a+'\x22.');

});

}['bind'](this);
_0x510a02['send']();
if(0x4==_0x510a02['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x10e32b){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x5ac48a));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x50aff2=function(){
var _0xc87dbb=webaudio['context'],_0x7d9d96=_0xc87dbb['createBuffer'](0x1,0x1,0x5622),_0xf90fec=_0xc87dbb['createBufferSource']();
_0xf90fec['buffer']=_0x7d9d96;
_0xf90fec['connect'](_0xc87dbb['destination']);
'undefined'===typeof _0xf90fec['start']?_0xf90fec['noteOn'](0x0):_0xf90fec['start'](0x0);
setTimeout(function(){
(_0xf90fec['playbackState']===_0xf90fec['PLAYING_STATE']||_0xf90fec['playbackState']===_0xf90fec['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x50aff2,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x50aff2,!0x1);

}
},'initHTML5Audio':function(_0x251a03){
if(this['useHTML5Audio']&&this['audio']){
var _0x2e9211=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x2e9211['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x2e9211['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x2e9211['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x2e9211['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x2e9211['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x2e9211['canPlayType']('audio/x-m4a;
')||_0x2e9211['canPlayType']('audio/m4a;
')||_0x2e9211['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x2e9211['canPlayType']('audio/x-mp4;
')||_0x2e9211['canPlayType']('audio/mp4;
')||_0x2e9211['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x2e9211['canPlayType']('audio/webm;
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
for(var _0x2f793f in _0x251a03){
this['soundList'][_0x2f793f]=_0x2f793f;
var _0x216576=_0x251a03[_0x2f793f]['path'],_0x2e9211=_0x216576+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x216576=_0x216576+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x19809d=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x19809d=_0x2e9211:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x19809d=_0x216576);
if(_0x19809d){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x19809d=_0x216576):(_0x251a03=navigator['userAgent']['toLowerCase'](),-0x1!=_0x251a03['indexOf']('safari')&&-0x1>=_0x251a03['indexOf']('chrome')&&(_0x19809d=_0x216576));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x19809d;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x19809d;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x293dc4=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x293dc4,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x293dc4,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x569521,_0x5b4dd0){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x5b4dd0&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x106062='start',_0x218488='stop',_0x4032ec=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x4032ec['start']&&(_0x106062='noteOn');
this['webaudio']['compatibility']['start']=_0x106062;
'function'!==typeof _0x4032ec['stop']&&(_0x218488='noteOff');
this['webaudio']['compatibility']['stop']=_0x218488;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0xb0ca6b){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x569521||isNaN(_0x569521))_0x569521=0x0,this['pausedTime']&&(_0x569521=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x569521,this['webaudio']['buffer']['duration']-_0x569521),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x569521));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x569521);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x2f3fdd=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x569521)&&(_0x569521=0x0,this['pausedTime']&&(_0x569521=this['pausedTime'])),_0x106062=this['_duration']-_0x569521,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x15903c=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x15903c;

}this['play']();

}['bind'](this),0x3e8*_0x106062+this['playDelay']),0x4===_0x2f3fdd['readyState']||!_0x2f3fdd['readyState']&&navigator['isCocoonJS'])_0x2f3fdd['readyState']=0x4,_0x2f3fdd['currentTime']=_0x569521,_0x2f3fdd['muted']=this['muteFlag']||_0x2f3fdd['muted'],_0x2f3fdd['volume']=this['_volume'],setTimeout(function(){
_0x2f3fdd['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x1c604a=function(){
typeof('function'==this['play'])&&(this['play'](),_0x2f3fdd['removeEventListener']('canplaythrough',_0x1c604a,!0x1));

}['bind'](this);
_0x2f3fdd['addEventListener']('canplaythrough',_0x1c604a,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x5c0dec=this['audio'];
0x4==_0x5c0dec['readyState']&&(this['pausedTime']=_0x5c0dec['currentTime'],_0x5c0dec['currentTime']=0x0,_0x5c0dec['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x14f4a7){
if(isNaN(_0x14f4a7)||null==_0x14f4a7)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x14f4a7,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x2a37df){
this['parent'](_0x2a37df);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x1cc199){
this['parent'](_0x1cc199);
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
},'loads':{
'path':'media/audio/sfx/loading'
},'hit':{
'path':'media/audio/sfx/hit'
},'end':{
'path':'media/audio/sfx/end'
},'click':{
'path':'media/audio/sfx/clickbtn'
},'beep':{
'path':'media/audio/sfx/beep'
},'carrun':{
'path':'media/audio/sfx/car-run'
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

},'muteSFX':function(_0x2aafee){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x2aafee);

},'muteBGM':function(_0x24dccd){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x24dccd);

},'unmuteSFX':function(_0x4180b9){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x4180b9);

},'unmuteBGM':function(_0x405fdd){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x405fdd);

},'muteAll':function(_0x1a8b59){
this['muteSFX'](_0x1a8b59);
this['muteBGM'](_0x1a8b59);

},'unmuteAll':function(_0x418846){
this['unlockWebAudio']();
this['unmuteSFX'](_0x418846);
this['unmuteBGM'](_0x418846);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x476c69;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0xd5dcb5=this['bgmPlayer']['jukeboxPlayer'];
if(_0xd5dcb5){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x476c69=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0xa6eb67=0.1;
ig['ua']['mobile']&&(_0xa6eb67=0.115,ig['ua']['android']&&(_0xa6eb67=0.45,_0x476c69&&(_0xa6eb67=0.3)));
_0xd5dcb5['settings']['spritemap']['music']&&(_0x476c69=_0xd5dcb5['settings']['spritemap']['music']['end']-_0xa6eb67,_0xd5dcb5['getCurrentTime']()>=_0x476c69&&(_0x476c69=_0xd5dcb5['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0xd5dcb5['play'](_0x476c69,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0xa6eb67)):_0xd5dcb5['setCurrentTime'](_0x476c69)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x476c69=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0xa6eb67=0.1,ig['ua']['mobile']&&(_0xa6eb67=0.115,ig['ua']['android']&&(_0xa6eb67=0.45,_0x476c69&&(_0xa6eb67=0.3))),_0xd5dcb5=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0xd5dcb5=0.05),ig['music']['currentTrack']&&(_0x476c69=ig['music']['currentTrack']['duration']-_0xa6eb67,ig['music']['currentTrack']['currentTime']>=_0x476c69&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0xd5dcb5,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0xa6eb67)):ig['music']['currentTrack']['currentTime']=_0xd5dcb5)));

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.visibility-handler')['requires']('plugins.audio.sound-handler')['defines'](function(){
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
var _0xd82cdc=null;
this['browserPrefixes']['forEach'](function(_0x4fc3d7){
if(this['getHiddenPropertyName'](_0x4fc3d7)in document)return _0xd82cdc=_0x4fc3d7;

}['bind'](this));
return _0xd82cdc;

},'getHiddenPropertyName':function(_0x35321a){
return _0x35321a?_0x35321a+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x4495af){
return(_0x4495af?_0x4495af:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x5d2207){
return _0x5d2207?_0x5d2207+'VisibilityState':'visibilityState';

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

},'focus':function(_0x351a8d){
window['focus']&&_0x351a8d&&window['focus']();

},'handleDelayedEvent':function(_0x10dcba){
if(!this['hasView']()||'pause'===_0x10dcba['type']||'pageHide'===_0x10dcba['type']||'blur'===_0x10dcba['type']||'focusout'===_0x10dcba['type']){
if('blur'===_0x10dcba['type']||'focusout'===_0x10dcba['type']){
if(_0x10dcba['srcElement']&&'text'===_0x10dcba['srcElement']['type'])return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x10dcba);

}if('focus'===_0x10dcba['type']||'focusin'===_0x10dcba['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x10dcba);

},'startDelayedEventHandler':function(_0x151c75){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x42bb5c){
this['handleDelayedEvent'](_0x42bb5c);

}['bind'](this,_0x151c75),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x151c75):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x1d1cd8){
this['handleDelayedEvent'](_0x1d1cd8);

}['bind'](this,_0x151c75),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x151c75):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x3e9aa9){
this['handleDelayedEvent'](_0x3e9aa9);

}['bind'](this,_0x151c75),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x151c75);

},'onChange':function(_0x2fcf02){
this['startDelayedEventHandler'](_0x2fcf02);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'isExists':!0x0,'tapToStartDivId':'tap-to-start','loadingBg':new ig['Image']('media/graphics/splash/loading-bg.png'),'loadingBar':new ig['Image']('media/graphics/splash/loading-bar.png'),'resources':[new ig['Image']('media/graphics/sprites/ingame.png'),new ig['Image']('media/graphics/sprites/logo-sheet.png')],'loadAssets':[{
'type':'json','name':'ingame'
}],'_unloadedAtlas':[],'init':function(_0x49d84a,_0x5ccda3){
for(var _0xc32a26=0x0;
_0xc32a26<this['loadAssets']['length'];
_0xc32a26++){
var _0x18c894=this['loadAssets'][_0xc32a26];
_0x18c894['loaded']=!0x1;
this['_unloadedAtlas']['push'](_0x18c894);

}this['parent'](_0x49d84a,_0x5ccda3);
ig['apiHandler']['run']('MJSPreroll');

},'load':function(){
ig['system']['clear']('#000');
if(!this['resources']['length']&&!this['loadAssets']['length'])this['end']();
else{
!this['resources']['length']&&this['loadAssets']['length']&&(this['readPackerPathMap'](),this['loadingAssets']());
for(var _0x4ddbf9=0x0;
_0x4ddbf9<this['resources']['length'];
_0x4ddbf9++)this['loadResource'](this['resources'][_0x4ddbf9]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}
},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
this['draw']();
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['loader']['isExists']=!0x1;
ig['system']['setGame'](MyGame);

}):(ig['loader']['isExists']=!0x1,ig['system']['setGame'](MyGame));

},'tapToStartDiv':function(_0x4faecb){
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
\x20font-family:\x20'+fonts['font3']+';
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>';
(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x5d0716){
console['log'](_0x5d0716);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x4faecb&&_0x4faecb();

});

}
},'_loadCallback':function(_0x2eb0d5,_0x7d5ba3){
if(_0x7d5ba3)ig['packer']?0x0==Object['keys'](ig['packer']['pathMap'])['length']&&this['storeImgPathFromResources'](_0x2eb0d5):this['storeImgPathFromResources'](_0x2eb0d5),this['_unloaded']['erase'](_0x2eb0d5);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x2eb0d5;
this['status']=0x1-(this['_unloaded']['length']+this['_unloadedAtlas']['length'])/(this['resources']['length']+this['loadAssets']['length']);
0x0==this['_unloaded']['length']&&(this['readPackerPathMap'](),this['loadAssets']['length']?this['loadingAssets']():setTimeout(this['end']['bind'](this),0xfa));

},'storeImgPathFromResources':function(_0x1343f6){
for(var _0x132d2d=_0x1343f6['split']('.'),_0x1d47e2='',_0x3b7831=0x0;
_0x3b7831<_0x132d2d['length']-0x1;
_0x3b7831++)_0x1d47e2+=_0x132d2d[_0x3b7831];
_0x1d47e2=_0x1d47e2['split']('/');
_0x1d47e2=_0x1d47e2[_0x1d47e2['length']-0x1];
imgCache[_0x1d47e2]?imgCache[_0x1d47e2]['path']['img']=_0x1343f6:(imgCache[_0x1d47e2]={
'path':{
'img':'','json':''
}
},_0x3b7831=_0x132d2d[_0x132d2d['length']-0x1],'png'==_0x3b7831||'PNG'==_0x3b7831||'jpg'==_0x3b7831||'JPG'==_0x3b7831?imgCache[_0x1d47e2]['path']['img']=_0x1343f6:imgCache[_0x1d47e2]['path'][_0x132d2d[_0x132d2d['length']-0x1]]=_0x1343f6);

},'readPackerPathMap':function(){
if(ig['packer']&&Object['keys'](ig['packer']['pathMap'])['length'])for(var _0x1b3e1e in ig['packer']['pathMap'])this['storeImgPathFromResources'](_0x1b3e1e);

},'loadingAssets':function(){
for(var _0xeb1cd6=0x0;
_0xeb1cd6<this['loadAssets']['length'];
_0xeb1cd6++){
var _0x15d886=this['loadAssets'][_0xeb1cd6],_0x5eaf4b=null;
'image'==_0x15d886['type']?_0x5eaf4b=this['imgLoaded']['bind'](this):'json'==_0x15d886['type']&&(_0x15d886['path']='',_0x5eaf4b=this['jsonLoaded']['bind'](this));
ig['Asset'][_0x15d886['type']](_0x15d886['name'],_0x15d886['path'],_0x5eaf4b);
console['log'](_0x15d886['type']);

}this['loadAssets']['length']||this['end']();

},'jsonLoaded':function(_0x192023,_0x5d850e){
if(_0x192023){
for(var _0x1bab16=0x0;
_0x1bab16<this['_unloadedAtlas']['length'];
_0x1bab16++)_0x192023=this['_unloadedAtlas'][_0x1bab16],_0x192023['name']==_0x5d850e&&(this['_unloadedAtlas'][_0x1bab16]['loaded']=!0x0);
console['log']('Json\x20Loaded');

}else throw'Failed\x20to\x20load\x20atlas:\x20'+_0x5d850e;
this['checkUnloadedAtlas']();

},'imgLoaded':function(_0xcd0f9f,_0x2093c8){
if(_0x2093c8)for(var _0x4b76e4=0x0;
_0x4b76e4<this['_unloadedAtlas']['length'];
_0x4b76e4++)this['_unloadedAtlas'][_0x4b76e4]['path']==_0xcd0f9f&&(this['_unloadedAtlas'][_0x4b76e4]['loaded']=!0x0);
else throw'Failed\x20to\x20load\x20image:\x20'+_0xcd0f9f;
this['checkUnloadedAtlas']();

},'checkUnloadedAtlas':function(){
for(var _0x2f2fee=0x0,_0x10eafe=0x0;
_0x10eafe<this['_unloadedAtlas']['length'];
_0x10eafe++)this['_unloadedAtlas'][_0x10eafe]['loaded']&&_0x2f2fee++;
this['status']=0x1-(this['_unloaded']['length']+(this['_unloadedAtlas']['length']-_0x2f2fee))/(this['resources']['length']+this['loadAssets']['length']);
_0x2f2fee==this['loadAssets']['length']&&setTimeout(this['end']['bind'](this),0xfa);

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop');
0x2>this['drawCheck']&&this['drawCheck']++;
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0xd86659=ig['system']['width'],_0x109cb8=ig['system']['height'],_0x1e4d5e=_0x109cb8/0x2,_0x4d9a11=ig['system']['context'];
_0x4d9a11['save']();
_0x4d9a11['fillStyle']='white';
_0x4d9a11['fillRect'](0x0,0x0,_0xd86659/0x2,_0x109cb8);
var _0x536a0d=0.25*_0xd86659,_0x109cb8=_0x1e4d5e-(0x32+this['loadingBg']['height'])/0x2+0x20;
_0x4d9a11['textAlign']='center';
_0x4d9a11['fillStyle']='#ed1b2f';
_0x4d9a11['font']='40px\x20'+fonts['font2'];
_0x4d9a11['fillText'](_STRINGS['Splash']['Loading'],_0x536a0d,_0x109cb8);
_0x536a0d-=this['loadingBg']['width']/0x2;
_0x109cb8=_0x109cb8+0x8+0xa;
this['loadingBg']['draw'](_0x536a0d,_0x109cb8);
this['loadingBar']['draw'](_0x536a0d+this['loadingBg']['width']/0x2-this['loadingBar']['width']/0x2,_0x109cb8+this['loadingBg']['height']/0x2-this['loadingBar']['height']/0x2,0x0,0x0,this['loadingBar']['width']*this['_drawStatus'],this['loadingBar']['height']);
imgCache['ingame']&&(_0x109cb8=ig['Image']['cache'][imgCache['ingame']['path']['img']],(_0x536a0d=ig['CallAsset']['searchSpriteData']('ingame','ingame/tundra-game-logo'))&&_0x109cb8['draw'](0.75*_0xd86659-_0x536a0d['frame']['w']/0x2,_0x1e4d5e-_0x536a0d['frame']['h']/0x2,_0x536a0d['frame']['x'],_0x536a0d['frame']['y'],_0x536a0d['frame']['w'],_0x536a0d['frame']['h']));
_0x4d9a11['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x3b3fcb){
for(var _0x72804e=0x0;
_0x72804e<this['length'];
++_0x72804e)if(this[_0x72804e]===_0x3b3fcb)return _0x72804e;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x494d48=[],_0x393875=0x0;
_0x393875<this['tweens']['length'];
_0x393875++)this['tweens'][_0x393875]['update'](),this['tweens'][_0x393875]['complete']||_0x494d48['push'](this['tweens'][_0x393875]);
this['tweens']=_0x494d48;

}
};
ig['Entity']['prototype']['tween']=function(_0x235dc5,_0x38567e,_0x2d6f61){
_0x235dc5=new ig['Tween'](this,_0x235dc5,_0x38567e,_0x2d6f61);
this['tweens']['push'](_0x235dc5);
return _0x235dc5;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x3d78dc=0x0;
_0x3d78dc<this['tweens']['length'];
_0x3d78dc++)this['tweens'][_0x3d78dc]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x25e389=0x0;
_0x25e389<this['tweens']['length'];
_0x25e389++)this['tweens'][_0x25e389]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x1013cb){
for(var _0x2673cb=0x0;
_0x2673cb<this['tweens']['length'];
_0x2673cb++)this['tweens'][_0x2673cb]['stop'](_0x1013cb);

};
ig['Tween']=function(_0x33cbb0,_0x79226d,_0x49d66a,_0x7afe28){
var _0x12640f={

},_0x14d932={

},_0x5b4395={

},_0x54e95f=0x0,_0x55abdf=!0x1,_0xf457a3=!0x1,_0x3ce86a=!0x1;
this['duration']=_0x49d66a;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x7afe28);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x47879d){
_0x3ce86a=_0x47879d;

};
this['initEnd']=function(_0x17459a,_0xb00aa,_0x952fb8){
if('object'!==typeof _0xb00aa[_0x17459a])_0x952fb8[_0x17459a]=_0xb00aa[_0x17459a];
else for(subprop in _0xb00aa[_0x17459a])_0x952fb8[_0x17459a]||(_0x952fb8[_0x17459a]={

}),this['initEnd'](subprop,_0xb00aa[_0x17459a],_0x952fb8[_0x17459a]);

};
this['initStart']=function(_0x4a0f9c,_0x452cab,_0x4ffbe7,_0x588fec){
if('object'!==typeof _0x4ffbe7[_0x4a0f9c])'undefined'!==typeof _0x452cab[_0x4a0f9c]&&(_0x588fec[_0x4a0f9c]=_0x4ffbe7[_0x4a0f9c]);
else for(subprop in _0x4ffbe7[_0x4a0f9c])_0x588fec[_0x4a0f9c]||(_0x588fec[_0x4a0f9c]={

}),'undefined'!==typeof _0x452cab[_0x4a0f9c]&&this['initStart'](subprop,_0x452cab[_0x4a0f9c],_0x4ffbe7[_0x4a0f9c],_0x588fec[_0x4a0f9c]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x54e95f=0x0;
-0x1==_0x33cbb0['tweens']['indexOf'](this)&&_0x33cbb0['tweens']['push'](this);
_0xf457a3=!0x0;
_0x55abdf=new ig['Timer']();
for(var _0x36a13e in _0x79226d)this['initEnd'](_0x36a13e,_0x79226d,_0x14d932);
for(_0x36a13e in _0x14d932)this['initStart'](_0x36a13e,_0x14d932,_0x33cbb0,_0x12640f),this['initDelta'](_0x36a13e,_0x5b4395,_0x33cbb0,_0x14d932);

};
this['initDelta']=function(_0x204791,_0x4377aa,_0x2e7ca9,_0x1fe414){
if('object'!==typeof _0x1fe414[_0x204791])_0x4377aa[_0x204791]=_0x1fe414[_0x204791]-_0x2e7ca9[_0x204791];
else for(subprop in _0x1fe414[_0x204791])_0x4377aa[_0x204791]||(_0x4377aa[_0x204791]={

}),this['initDelta'](subprop,_0x4377aa[_0x204791],_0x2e7ca9[_0x204791],_0x1fe414[_0x204791]);

};
this['propUpdate']=function(_0x176253,_0x1206d7,_0x19d112,_0x13ebd7,_0x3b916b){
if('object'!==typeof _0x19d112[_0x176253])_0x1206d7[_0x176253]='undefined'!=typeof _0x19d112[_0x176253]?_0x19d112[_0x176253]+_0x13ebd7[_0x176253]*_0x3b916b:_0x1206d7[_0x176253];
else for(subprop in _0x19d112[_0x176253])this['propUpdate'](subprop,_0x1206d7[_0x176253],_0x19d112[_0x176253],_0x13ebd7[_0x176253],_0x3b916b);

};
this['propSet']=function(_0x59d5f3,_0x3a0773,_0x297a71){
if('object'!==typeof _0x3a0773[_0x59d5f3])_0x297a71[_0x59d5f3]=_0x3a0773[_0x59d5f3];
else for(subprop in _0x3a0773[_0x59d5f3])_0x297a71[_0x59d5f3]||(_0x297a71[_0x59d5f3]={

}),this['propSet'](subprop,_0x3a0773[_0x59d5f3],_0x297a71[_0x59d5f3]);

};
this['update']=function(){
if(!_0xf457a3)return!0x1;
if(this['delay']){
if(_0x55abdf['delta']()<this['delay'])return;
this['delay']=0x0;
_0x55abdf['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x3c8733=(_0x55abdf['delta']()+_0x54e95f)/this['duration'],_0x3c8733=0x1<_0x3c8733?0x1:_0x3c8733,_0x4a6a89=this['easing'](_0x3c8733);
for(property in _0x5b4395)this['propUpdate'](property,_0x33cbb0,_0x12640f,_0x5b4395,_0x4a6a89);
if(0x1<=_0x3c8733){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x3ce86a&&_0x3ce86a['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x12640f)this['propSet'](property,_0x12640f,_0x33cbb0);
_0x54e95f=0x0;
_0x55abdf['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x3c8733={

};
_0x4a6a89={

};
ig['merge'](_0x3c8733,_0x14d932);
ig['merge'](_0x4a6a89,_0x12640f);
ig['merge'](_0x12640f,_0x3c8733);
ig['merge'](_0x14d932,_0x4a6a89);
for(property in _0x14d932)this['initDelta'](property,_0x5b4395,_0x33cbb0,_0x14d932);
_0x54e95f=0x0;
_0x55abdf['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x55abdf&&_0x55abdf['delta']&&(_0x54e95f+=_0x55abdf['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x55abdf&&_0x55abdf['reset']&&_0x55abdf['reset']();

};
this['stop']=function(_0x6a7dbb){
_0x6a7dbb&&(this['loop']=this['complete']=this['paused']=!0x1,_0x54e95f+=_0x49d66a,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x1c000a){
return _0x1c000a;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0xc40614){
return _0xc40614*_0xc40614;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x59e342){
return-_0x59e342*(_0x59e342-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x593eec){
return 0x1>(_0x593eec*=0x2)?0.5*_0x593eec*_0x593eec:-0.5*(--_0x593eec*(_0x593eec-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x1d5c29){
return _0x1d5c29*_0x1d5c29*_0x1d5c29;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x32b281){
return--_0x32b281*_0x32b281*_0x32b281+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x1a6e09){
return 0x1>(_0x1a6e09*=0x2)?0.5*_0x1a6e09*_0x1a6e09*_0x1a6e09:0.5*((_0x1a6e09-=0x2)*_0x1a6e09*_0x1a6e09+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x138103){
return _0x138103*_0x138103*_0x138103*_0x138103;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x1a0a9c){
return-(--_0x1a0a9c*_0x1a0a9c*_0x1a0a9c*_0x1a0a9c-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x218d41){
return 0x1>(_0x218d41*=0x2)?0.5*_0x218d41*_0x218d41*_0x218d41*_0x218d41:-0.5*((_0x218d41-=0x2)*_0x218d41*_0x218d41*_0x218d41-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x3ce931){
return _0x3ce931*_0x3ce931*_0x3ce931*_0x3ce931*_0x3ce931;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x5b9870){
return(_0x5b9870-=0x1)*_0x5b9870*_0x5b9870*_0x5b9870*_0x5b9870+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x378772){
return 0x1>(_0x378772*=0x2)?0.5*_0x378772*_0x378772*_0x378772*_0x378772*_0x378772:0.5*((_0x378772-=0x2)*_0x378772*_0x378772*_0x378772*_0x378772+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x1e0495){
return-Math['cos'](_0x1e0495*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x5ab1b1){
return Math['sin'](_0x5ab1b1*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x56c4b7){
return-0.5*(Math['cos'](Math['PI']*_0x56c4b7)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x16188a){
return 0x0==_0x16188a?0x0:Math['pow'](0x2,0xa*(_0x16188a-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x2e4ff7){
return 0x1==_0x2e4ff7?0x1:-Math['pow'](0x2,-0xa*_0x2e4ff7)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x41e933){
return 0x0==_0x41e933?0x0:0x1==_0x41e933?0x1:0x1>(_0x41e933*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x41e933-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x41e933-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x546a95){
return-(Math['sqrt'](0x1-_0x546a95*_0x546a95)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x206a8f){
return Math['sqrt'](0x1- --_0x206a8f*_0x206a8f);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x4c8d15){
return 0x1>(_0x4c8d15/=0.5)?-0.5*(Math['sqrt'](0x1-_0x4c8d15*_0x4c8d15)-0x1):0.5*(Math['sqrt'](0x1-(_0x4c8d15-=0x2)*_0x4c8d15)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x458e40){
var _0xb1871b,_0xcc41d4=0.1,_0xeac2c4=0.4;
if(0x0==_0x458e40)return 0x0;
if(0x1==_0x458e40)return 0x1;
_0xeac2c4||(_0xeac2c4=0.3);
!_0xcc41d4||0x1>_0xcc41d4?(_0xcc41d4=0x1,_0xb1871b=_0xeac2c4/0x4):_0xb1871b=_0xeac2c4/(0x2*Math['PI'])*Math['asin'](0x1/_0xcc41d4);
return-(_0xcc41d4*Math['pow'](0x2,0xa*(_0x458e40-=0x1))*Math['sin'](0x2*(_0x458e40-_0xb1871b)*Math['PI']/_0xeac2c4));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x1eb77a){
var _0x36eaed,_0x57f207=0.1,_0x2786b1=0.4;
if(0x0==_0x1eb77a)return 0x0;
if(0x1==_0x1eb77a)return 0x1;
_0x2786b1||(_0x2786b1=0.3);
!_0x57f207||0x1>_0x57f207?(_0x57f207=0x1,_0x36eaed=_0x2786b1/0x4):_0x36eaed=_0x2786b1/(0x2*Math['PI'])*Math['asin'](0x1/_0x57f207);
return _0x57f207*Math['pow'](0x2,-0xa*_0x1eb77a)*Math['sin'](0x2*(_0x1eb77a-_0x36eaed)*Math['PI']/_0x2786b1)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0xe0f1d2){
var _0x4b830e,_0xe565eb=0.1,_0xada966=0.4;
if(0x0==_0xe0f1d2)return 0x0;
if(0x1==_0xe0f1d2)return 0x1;
_0xada966||(_0xada966=0.3);
!_0xe565eb||0x1>_0xe565eb?(_0xe565eb=0x1,_0x4b830e=_0xada966/0x4):_0x4b830e=_0xada966/(0x2*Math['PI'])*Math['asin'](0x1/_0xe565eb);
return 0x1>(_0xe0f1d2*=0x2)?-0.5*_0xe565eb*Math['pow'](0x2,0xa*(_0xe0f1d2-=0x1))*Math['sin'](0x2*(_0xe0f1d2-_0x4b830e)*Math['PI']/_0xada966):0.5*_0xe565eb*Math['pow'](0x2,-0xa*(_0xe0f1d2-=0x1))*Math['sin'](0x2*(_0xe0f1d2-_0x4b830e)*Math['PI']/_0xada966)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x5c90b9){
return _0x5c90b9*_0x5c90b9*(2.70158*_0x5c90b9-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x4c1a55){
return(_0x4c1a55-=0x1)*_0x4c1a55*(2.70158*_0x4c1a55+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x49efc6){
return 0x1>(_0x49efc6*=0x2)?0.5*_0x49efc6*_0x49efc6*(3.5949095*_0x49efc6-2.5949095):0.5*((_0x49efc6-=0x2)*_0x49efc6*(3.5949095*_0x49efc6+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x49d808){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x49d808);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x34efb3){
return(_0x34efb3/=0x1)<0x1/2.75?7.5625*_0x34efb3*_0x34efb3:_0x34efb3<0x2/2.75?7.5625*(_0x34efb3-=1.5/2.75)*_0x34efb3+0.75:_0x34efb3<2.5/2.75?7.5625*(_0x34efb3-=2.25/2.75)*_0x34efb3+0.9375:7.5625*(_0x34efb3-=2.625/2.75)*_0x34efb3+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x27fe28){
return 0.5>_0x27fe28?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x27fe28):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x27fe28-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x41d91e,_0x485a5d){
var _0x1a57c9=_0x41d91e['length']-0x1,_0x3227f6=_0x1a57c9*_0x485a5d,_0x21b517=Math['floor'](_0x3227f6),_0x1a865d=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x485a5d?_0x1a865d(_0x41d91e[0x0],_0x41d91e[0x1],_0x3227f6):0x1<_0x485a5d?_0x1a865d(_0x41d91e[_0x1a57c9],_0x41d91e[_0x1a57c9-0x1],_0x1a57c9-_0x3227f6):_0x1a865d(_0x41d91e[_0x21b517],_0x41d91e[_0x21b517+0x1>_0x1a57c9?_0x1a57c9:_0x21b517+0x1],_0x3227f6-_0x21b517);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x5d1e96){
this['standing']=!0x1;
_0x5d1e96['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x5d1e96['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x5d1e96['collision']['slope']){
var _0x49dbff=_0x5d1e96['collision']['slope'];
if(0x0<this['bounciness']){
var _0x5a2e3d=this['vel']['x']*_0x49dbff['nx']+this['vel']['y']*_0x49dbff['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x49dbff['nx']*_0x5a2e3d)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x49dbff['ny']*_0x5a2e3d)*this['bounciness'];

}else _0x5a2e3d=(this['vel']['x']*_0x49dbff['x']+this['vel']['y']*_0x49dbff['y'])/(_0x49dbff['x']*_0x49dbff['x']+_0x49dbff['y']*_0x49dbff['y']),this['vel']['x']=_0x49dbff['x']*_0x5a2e3d,this['vel']['y']=_0x49dbff['y']*_0x5a2e3d,_0x49dbff=Math['atan2'](_0x49dbff['x'],_0x49dbff['y']),_0x49dbff>this['slopeStanding']['min']&&_0x49dbff<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x5d1e96['pos']['x'];
this['pos']['y']=_0x5d1e96['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x5f484d){
for(var _0x1470f0=0x0;
_0x1470f0<this['length'];
++_0x1470f0)if(this[_0x1470f0]===_0x5f484d)return _0x1470f0;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'_pausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x51ab1f){
this['_tweens']['push'](_0x51ab1f);

},'remove':function(_0x46d505){
_0x46d505=this['_tweens']['indexOf'](_0x46d505);
-0x1!==_0x46d505&&this['_tweens']['splice'](_0x46d505,0x1);

},'pauseAll':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x433c0c=0x0;
_0x433c0c<this['_tweens']['length'];
_0x433c0c++){
var _0x1dad1d=this['_tweens'][_0x433c0c];
_0x1dad1d['_isPlaying']&&0x0>this['_pausedTweens']['indexOf'](_0x1dad1d)&&(this['_pausedTweens']['push'](_0x1dad1d),_0x1dad1d['pause']());

}
},'resumeAll':function(){
if(0x0==this['_pausedTweens']['length'])return!0x1;
for(var _0x21fb6d=0x0;
_0x21fb6d<this['_pausedTweens']['length'];
_0x21fb6d++)this['_pausedTweens'][_0x21fb6d]['resume']();
this['_pausedTweens']=[];

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x107175=0x0,_0x32c447=null;
_0x107175<this['_tweens']['length'];
)_0x32c447=this['_tweens'][_0x107175],_0x32c447['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x32c447),_0x32c447['pause']()),_0x107175++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x29dd39=0x0;
_0x29dd39<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x29dd39]['resume'](),_0x29dd39++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x16bf5a,_0x2afaef){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x430466=0x0;
for(_0x16bf5a=void 0x0!==_0x16bf5a?_0x16bf5a:ig['game']['tweens']['now']();
_0x430466<this['_tweens']['length'];
)this['_tweens'][_0x430466]['update'](_0x16bf5a)||_0x2afaef?_0x430466++:this['_tweens']['splice'](_0x430466,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x178789){
this['_object']=_0x178789;

},'to':function(_0x76a8e0,_0x929913){
this['_valuesEnd']=_0x76a8e0;
void 0x0!==_0x929913&&(this['_duration']=_0x929913);
return this;

},'start':function(_0x17db8f){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x17db8f?_0x17db8f:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x115919 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x115919]instanceof Array){
if(0x0===this['_valuesEnd'][_0x115919]['length'])continue;
this['_valuesEnd'][_0x115919]=[this['_object'][_0x115919]]['concat'](this['_valuesEnd'][_0x115919]);

}void 0x0!==this['_object'][_0x115919]&&(this['_valuesStart'][_0x115919]=this['_object'][_0x115919],!0x1===this['_valuesStart'][_0x115919]instanceof Array&&(this['_valuesStart'][_0x115919]*=0x1),this['_valuesStartRepeat'][_0x115919]=this['_valuesStart'][_0x115919]||0x0);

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
var _0x4bc94a=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x4bc94a;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x32ff19=0x0,_0x5baf22=this['_chainedTweens']['length'];
_0x32ff19<_0x5baf22;
_0x32ff19++)this['_chainedTweens'][_0x32ff19]['stop']();

},'delay':function(_0x1eea3c){
this['_delayTime']=_0x1eea3c;
return this;

},'repeat':function(_0x5de612){
this['_repeat']=_0x5de612;
return this;

},'repeatDelay':function(_0x1e2470){
this['_repeatDelayTime']=_0x1e2470;
return this;

},'yoyo':function(_0x1fcafa){
this['_yoyo']=_0x1fcafa;
return this;

},'easing':function(_0x472674){
this['_easingFunction']=_0x472674;
return this;

},'interpolation':function(_0xe258b8){
this['_interpolationFunction']=_0xe258b8;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x3f4304){
this['_onStartCallback']=_0x3f4304;
return this;

},'onUpdate':function(_0x26ecd6){
this['_onUpdateCallback']=_0x26ecd6;
return this;

},'onComplete':function(_0x347053){
this['_onCompleteCallback']=_0x347053;
return this;

},'onStop':function(_0x196eee){
this['_onStopCallback']=_0x196eee;
return this;

},'onPause':function(_0x553d1e){
this['_onPauseCallback']=_0x553d1e;
return this;

},'onResume':function(_0x2c79ba){
this['_onResumeCallback']=_0x2c79ba;
return this;

},'update':function(_0x9bb06f){
var _0x4c562e,_0x2aea71,_0x1a1dae;
if(_0x9bb06f<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x2aea71=(_0x9bb06f-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x2aea71=0x1<_0x2aea71?0x1:_0x2aea71;
_0x1a1dae=this['_easingFunction'](_0x2aea71);
for(_0x4c562e in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x4c562e]){
var _0x22f4cc=this['_valuesStart'][_0x4c562e]||0x0,_0x224785=this['_valuesEnd'][_0x4c562e];
_0x224785 instanceof Array?this['_object'][_0x4c562e]=this['_interpolationFunction'](_0x224785,_0x1a1dae):('string'===typeof _0x224785&&(_0x224785='+'===_0x224785['charAt'](0x0)||'-'===_0x224785['charAt'](0x0)?_0x22f4cc+parseFloat(_0x224785):parseFloat(_0x224785)),'number'===typeof _0x224785&&(this['_object'][_0x4c562e]=_0x22f4cc+(_0x224785-_0x22f4cc)*_0x1a1dae));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x1a1dae);
if(0x1===_0x2aea71)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x4c562e in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x4c562e]&&(this['_valuesStartRepeat'][_0x4c562e]=_valuesStartRepeat[_0x4c562e]+parseFloat(_valuesEnd[_0x4c562e])),this['_yoyo']&&(_0x2aea71=this['_valuesStartRepeat'][_0x4c562e],this['_valuesStartRepeat'][_0x4c562e]=this['_valuesEnd'][_0x4c562e],this['_valuesEnd'][_0x4c562e]=_0x2aea71),this['_valuesStart'][_0x4c562e]=this['_valuesStartRepeat'][_0x4c562e];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x9bb06f+this['_repeatDelayTime']:_0x9bb06f+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x9bb06f=0x0;
for(_0x4c562e=this['_chainedTweens']['length'];
_0x9bb06f<_0x4c562e;
_0x9bb06f++)this['_chainedTweens'][_0x9bb06f]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x3ab798=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x5c24fe,_0x1becda){
var _0x5d736c=_0x5c24fe['length']-0x1,_0x103982=_0x5d736c*_0x1becda,_0x497c92=Math['floor'](_0x103982),_0xcc873=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x1becda?_0xcc873(_0x5c24fe[0x0],_0x5c24fe[0x1],_0x103982):0x1<_0x1becda?_0xcc873(_0x5c24fe[_0x5d736c],_0x5c24fe[_0x5d736c-0x1],_0x5d736c-_0x103982):_0xcc873(_0x5c24fe[_0x497c92],_0x5c24fe[_0x497c92+0x1>_0x5d736c?_0x5d736c:_0x497c92+0x1],_0x103982-_0x497c92);

},'Bezier':function(_0x324bf4,_0x55dd8e){
for(var _0x2cc5e2=0x0,_0x4a5c86=_0x324bf4['length']-0x1,_0x27b05b=Math['pow'],_0x5f50f9=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x26eb26=0x0;
_0x26eb26<=_0x4a5c86;
_0x26eb26++)_0x2cc5e2+=_0x27b05b(0x1-_0x55dd8e,_0x4a5c86-_0x26eb26)*_0x27b05b(_0x55dd8e,_0x26eb26)*_0x324bf4[_0x26eb26]*_0x5f50f9(_0x4a5c86,_0x26eb26);
return _0x2cc5e2;

},'CatmullRom':function(_0x24ff58,_0x113aad){
var _0x5b0060=_0x24ff58['length']-0x1,_0x135c74=_0x5b0060*_0x113aad,_0x51bafe=Math['floor'](_0x135c74),_0x16c0f6=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x24ff58[0x0]===_0x24ff58[_0x5b0060]?(0x0>_0x113aad&&(_0x51bafe=Math['floor'](_0x135c74=_0x5b0060*(0x1+_0x113aad))),_0x16c0f6(_0x24ff58[(_0x51bafe-0x1+_0x5b0060)%_0x5b0060],_0x24ff58[_0x51bafe],_0x24ff58[(_0x51bafe+0x1)%_0x5b0060],_0x24ff58[(_0x51bafe+0x2)%_0x5b0060],_0x135c74-_0x51bafe)):0x0>_0x113aad?_0x24ff58[0x0]-(_0x16c0f6(_0x24ff58[0x0],_0x24ff58[0x0],_0x24ff58[0x1],_0x24ff58[0x1],-_0x135c74)-_0x24ff58[0x0]):0x1<_0x113aad?_0x24ff58[_0x5b0060]-(_0x16c0f6(_0x24ff58[_0x5b0060],_0x24ff58[_0x5b0060],_0x24ff58[_0x5b0060-0x1],_0x24ff58[_0x5b0060-0x1],_0x135c74-_0x5b0060)-_0x24ff58[_0x5b0060]):_0x16c0f6(_0x24ff58[_0x51bafe?_0x51bafe-0x1:0x0],_0x24ff58[_0x51bafe],_0x24ff58[_0x5b0060<_0x51bafe+0x1?_0x5b0060:_0x51bafe+0x1],_0x24ff58[_0x5b0060<_0x51bafe+0x2?_0x5b0060:_0x51bafe+0x2],_0x135c74-_0x51bafe);

},'Utils':{
'Linear':function(_0x70ff33,_0x229623,_0x24b6dc){
return(_0x229623-_0x70ff33)*_0x24b6dc+_0x70ff33;

},'Bernstein':function(_0x14c713,_0x3f6841){
var _0x2c4991=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x2c4991(_0x14c713)/_0x2c4991(_0x3f6841)/_0x2c4991(_0x14c713-_0x3f6841);

},'Factorial':function(_0x140082){
var _0x6878ff=0x1;
if(_0x3ab798[_0x140082])return _0x3ab798[_0x140082];
for(var _0x4f8fc0=_0x140082;
0x1<_0x4f8fc0;
_0x4f8fc0--)_0x6878ff*=_0x4f8fc0;
return _0x3ab798[_0x140082]=_0x6878ff;

},'CatmullRom':function(_0x195c08,_0x390207,_0x15f9ce,_0x4ba946,_0x45ca72){
_0x195c08=0.5*(_0x15f9ce-_0x195c08);
_0x4ba946=0.5*(_0x4ba946-_0x390207);
var _0x47f77f=_0x45ca72*_0x45ca72;
return(0x2*_0x390207-0x2*_0x15f9ce+_0x195c08+_0x4ba946)*_0x45ca72*_0x47f77f+(-0x3*_0x390207+0x3*_0x15f9ce-0x2*_0x195c08-_0x4ba946)*_0x47f77f+_0x195c08*_0x45ca72+_0x390207;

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

}var _0x20ca04=getQueryVariable('webview');
if(_0x20ca04)switch(_0x20ca04){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x20ca04=getQueryVariable('debug'))switch(_0x20ca04){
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
'init':function(_0x3e385d,_0x5d5ae0){
this['game']=_0x3e385d;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x5d5ae0);

},'loadLevel':function(_0x1b56ac){
for(var _0x4e0e9e in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x202b22=ig['domHandler']['getElementById']('#'+_0x4e0e9e);
ig['domHandler']['hide'](_0x202b22);

}this['currentLevel']=_0x1b56ac;
this['game']['loadLevel'](this['levels'][_0x1b56ac]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x2aaeb1){
this['currentLevel']=_0x2aaeb1;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x2aaeb1]);
return!0x0;

},'append':function(_0x5570e1){
newLevels=[];
return'object'===typeof _0x5570e1?(_0x5570e1['constructor']===[]['constructor']?newLevels=_0x5570e1:newLevels[0x0]=_0x5570e1,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0xf99a24){
var _0x2be0b3=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0xf99a24&&(_0x2be0b3=i);
return 0x0<=_0x2be0b3?this['loadLevel'](_0x2be0b3):!0x1;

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

},'isSet':function(_0x2977ed){
return null!==this['get'](_0x2977ed);

},'initUnset':function(_0x579a8f,_0x285c50){
null===this['get'](_0x579a8f)&&this['set'](_0x579a8f,_0x285c50);

},'get':function(_0x1e84d8){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x1e84d8));

}catch(_0xaf8a85){
return window['localStorage']['getItem'](_0x1e84d8);

}
},'getInt':function(_0x34fefe){
return~~this['get'](_0x34fefe);

},'getFloat':function(_0x5c3963){
return parseFloat(this['get'](_0x5c3963));

},'getBool':function(_0x4e1c0e){
return!!this['get'](_0x4e1c0e);

},'key':function(_0xa56fc3){
return this['isCapable']()?window['localStorage']['key'](_0xa56fc3):null;

},'set':function(_0x2b117d,_0x5959f3){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x2b117d,JSON['stringify'](_0x5959f3));

}catch(_0x27ecbc){
console['log'](_0x27ecbc);

}
},'setHighest':function(_0x194989,_0xd1ba71){
_0xd1ba71>this['getFloat'](_0x194989)&&this['set'](_0x194989,_0xd1ba71);

},'remove':function(_0x5d92f9){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x5d92f9);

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

}catch(_0x302778){

}
},'requestFullscreen':function(){
var _0x3b23e6=document['documentElement'];
_0x3b23e6['requestFullscreen']?_0x3b23e6['requestFullscreen']():_0x3b23e6['webkitRequestFullscreen']?_0x3b23e6['webkitRequestFullscreen']():_0x3b23e6['mozRequestFullScreen']?_0x3b23e6['mozRequestFullScreen']():_0x3b23e6['msRequestFullscreen']?_0x3b23e6['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x2b4da7){
var _0x32f48a=ig['Fullscreen']['divs'],_0x3d76b2;
for(_0x3d76b2 in _0x32f48a)_0x32f48a=ig['domHandler']['getElementById']('#'+_0x3d76b2),ig['domHandler']['hide'](_0x32f48a);
return this['parent'](_0x2b4da7);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x1e88ad=ig['Fullscreen']['divs'],_0x143511;
for(_0x143511 in _0x1e88ad){
var _0xaf368b=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x2a0ed6=ig['domHandler']['getElementById']('#'+_0x143511),_0x4100cc=_0x1e88ad[_0x143511]['entity_pos_x'],_0x467069=_0x1e88ad[_0x143511]['entity_pos_y'],_0x369f61=_0x1e88ad[_0x143511]['width'],_0x303952=_0x1e88ad[_0x143511]['height'],_0x265b6f=ig['domHandler']['getElementById']('#canvas'),_0x2d1f04=ig['domHandler']['getOffsets'](_0x265b6f);
ig['ua']['mobile']?(_0x265b6f=_0x2d1f04['left'],_0x2d1f04=_0x2d1f04['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x4100cc=Math['floor'](_0x265b6f+_0x4100cc*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x467069=Math['floor'](_0x2d1f04+_0x467069*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x369f61=Math['floor'](_0x369f61*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x303952=Math['floor'](_0x303952*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x4100cc=Math['floor'](_0x4100cc*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x467069=Math['floor'](_0x467069*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x369f61=Math['floor'](_0x369f61*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x303952=Math['floor'](_0x303952*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x265b6f=_0x2d1f04['left'],_0x2d1f04=_0x2d1f04['top'],_0x4100cc=Math['floor'](_0x265b6f+_0x4100cc*_0xaf368b)+'px',_0x467069=Math['floor'](_0x2d1f04+_0x467069*_0xaf368b)+'px',_0x369f61=Math['floor'](_0x369f61*_0xaf368b)+'px',_0x303952=Math['floor'](_0x303952*_0xaf368b)+'px');
ig['domHandler']['css'](_0x2a0ed6,{
'float':'left','position':'absolute','left':_0x4100cc,'top':_0x467069,'width':_0x369f61,'height':_0x303952,'z-index':0x3
});
_0x1e88ad[_0x143511]['font-size']&&ig['domHandler']['css'](_0x2a0ed6,{
'font-size':_0x1e88ad[_0x143511]['font-size']*_0xaf368b+'px'
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x35a916,_0x2611f0,_0x52369c){
this['parent'](_0x35a916,_0x2611f0,_0x52369c);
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
var _0x206169=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x206169?(ig['domHandler']['show'](_0x206169),ig['domHandler']['attr'](_0x206169,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x47c206,_0x43a1f7){
_0x47c206=this['pos']['x'];
_0x43a1f7=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0x47c206&&this['prevPos']['y']===_0x43a1f7)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x47c206,this['prevPos']['y']=_0x43a1f7);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x97f11b=this['identifier'],_0x2efe0d=this['invisImagePath'],_0x5b46bd=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x5b46bd,'id',_0x97f11b);
ig['domHandler']['attr'](_0x5b46bd,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x38da04=ig['domHandler']['create']('a'),_0x122627=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x122627,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x122627,'src',_0x2efe0d);
_0x2efe0d=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x2c8487=ig['domHandler']['getElementById']('#canvas'),_0x2c8487=ig['domHandler']['getOffsets'](_0x2c8487),_0x340b11=_0x2c8487['left'],_0x357a86=_0x2c8487['top'];
console['log'](_0x2c8487['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x2c8487=Math['floor'](_0x340b11+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x357a86=Math['floor'](_0x357a86+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x340b11=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2efe0d=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x2c8487=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x357a86=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x340b11=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2efe0d=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x2c8487=ig['domHandler']['getElementById']('#canvas'),_0x2c8487=ig['domHandler']['getOffsets'](_0x2c8487),_0x340b11=_0x2c8487['left'],_0x357a86=_0x2c8487['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x2c8487=Math['floor'](_0x340b11+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x357a86=Math['floor'](_0x357a86+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x340b11=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2efe0d=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x2c8487=Math['floor'](_0x340b11+this['pos']['x']*_0x2efe0d)+'px',_0x357a86=Math['floor'](_0x357a86+this['pos']['y']*_0x2efe0d)+'px',_0x340b11=Math['floor'](this['size']['x']*_0x2efe0d)+'px',_0x2efe0d=Math['floor'](this['size']['y']*_0x2efe0d)+'px');
ig['domHandler']['css'](_0x5b46bd,{
'float':'left','position':'absolute','left':_0x2c8487,'top':_0x357a86,'width':_0x340b11,'height':_0x2efe0d,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x5b46bd,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x38da04,_0x122627);
ig['domHandler']['appendChild'](_0x5b46bd,_0x38da04);
ig['domHandler']['appendToBody'](_0x5b46bd);
ig['Fullscreen']['divs'][_0x97f11b]={

};
ig['Fullscreen']['divs'][_0x97f11b]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x97f11b]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x97f11b]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x97f11b]['entity_pos_y']=this['pos']['y'];

}
});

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
'autoUpdateScale':!0x1,'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x2698b5,_0x288c5d,_0x26f162){
this['parent'](_0x2698b5,_0x288c5d,_0x26f162);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x2698b5=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x288c5d=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x2698b5['chain'](_0x288c5d);
_0x2698b5['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x50a41a){
for(k in dynamicClickableEntityDivs)if(k==_0x50a41a)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x4ab594,_0x2a43d7,_0x4765ff){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x4ab594)?(ig['game']['showOverlay']([_0x4ab594]),$('#'+_0x4ab594)['find']('[href]')['attr']('href',_0x2a43d7)):this['createClickableOutboundLayer'](_0x4ab594,_0x2a43d7,'media/graphics/misc/invisible.png',_0x4765ff));

},'createClickableOutboundLayer':function(_0x2d0829,_0x81b311,_0x3d47f6,_0x234274){
var _0x9f93fa=ig['$new']('div');
_0x9f93fa['id']=_0x2d0829;
document['body']['appendChild'](_0x9f93fa);
_0x9f93fa=$('#'+_0x9f93fa['id']);
_0x9f93fa['css']('float','left');
_0x9f93fa['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x596564=window['innerHeight']/mobileHeight,_0x144aca=window['innerWidth']/mobileWidth;
_0x9f93fa['css']('left',this['pos']['x']*_0x144aca);
_0x9f93fa['css']('top',this['pos']['y']*_0x596564);
_0x9f93fa['css']('width',this['size']['x']*_0x144aca);
_0x9f93fa['css']('height',this['size']['y']*_0x596564);

}else _0x596564=w/0x2-destW/0x2,_0x144aca=h/0x2-destH/0x2,console['log'](_0x596564,_0x144aca),_0x9f93fa['css']('left',_0x596564+this['pos']['x']*multiplier),_0x9f93fa['css']('top',_0x144aca+this['pos']['y']*multiplier),_0x9f93fa['css']('width',this['size']['x']*multiplier),_0x9f93fa['css']('height',this['size']['y']*multiplier);
_0x234274?_0x9f93fa['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x81b311+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x3d47f6+'\x27></a>'):_0x9f93fa['html']('<a\x20href=\x27'+_0x81b311+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x3d47f6+'\x27></a>');
dynamicClickableEntityDivs[_0x2d0829]={

};
dynamicClickableEntityDivs[_0x2d0829]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x2d0829]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x2d0829]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x2d0829]['entity_pos_y']=this['pos']['y'];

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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x11d1d5,_0x4ad3e2,_0x714ad2){
this['parent'](_0x11d1d5,_0x4ad3e2,_0x714ad2);
!ig['global']['wm']&&!isNaN(_0x714ad2['zIndex'])&&(this['zIndex']=_0x714ad2['zIndex']);
_0x11d1d5=Math['floor'](0x100*Math['random']());
_0x4ad3e2=Math['floor'](0x100*Math['random']());
_0x714ad2=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x11d1d5+','+_0x714ad2+','+_0x4ad3e2+',1)';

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
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x430e19){
this['pos']=new Vector2(_0x430e19['pos']['x'],_0x430e19['pos']['y']);
this['size']=new Vector2(_0x430e19['size']['x'],_0x430e19['size']['y']);
var _0x47eb22='more-games',_0x1a92de='www.google.com',_0x1c23cf=!0x1;
_0x430e19['div_layer_name']&&(_0x47eb22=_0x430e19['div_layer_name']);
_0x430e19['link']&&(_0x1a92de=_0x430e19['link']);
_0x430e19['newWindow']&&(_0x1c23cf=_0x430e19['newWindow']);
this['createClickableLayer'](_0x47eb22,_0x1a92de,_0x1c23cf);

},'createClickableLayer':function(_0x49c9bd,_0x101170,_0x4ea6bf){
this['identifier']=_0x49c9bd;
var _0xac586c=ig['domHandler']['getElementById']('#'+_0x49c9bd);
_0xac586c?(ig['domHandler']['show'](_0xac586c),ig['domHandler']['attr'](_0xac586c,'href',_0x101170)):this['createClickableOutboundLayer'](_0x49c9bd,_0x101170,this['invisImagePath'],_0x4ea6bf);

},'update':function(_0x3c13db,_0x2a280e){
this['pos']['x']===_0x3c13db&&this['pos']['y']===_0x2a280e||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'createClickableOutboundLayer':function(_0x1d5c95,_0x476cc3,_0xf9f964,_0x437bd2){
var _0x3a1a09=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x3a1a09,'id',_0x1d5c95);
var _0x246c00=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x3a1a09,'mousedown',function(_0x27fa45){
_0x27fa45['preventDefault']();

});
_0x437bd2?(ig['domHandler']['attr'](_0x246c00,'href',_0x476cc3),ig['domHandler']['attr'](_0x246c00,'target','_blank')):ig['domHandler']['attr'](_0x246c00,'href',_0x476cc3);
_0x476cc3=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x476cc3,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x476cc3,'src',_0xf9f964);
_0xf9f964=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x437bd2=ig['domHandler']['getElementById']('#canvas');
_0x437bd2=ig['domHandler']['getOffsets'](_0x437bd2);
var _0x1b3b09=_0x437bd2['left'],_0x347eb1=_0x437bd2['top'];
console['log'](_0x437bd2['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x437bd2=Math['floor'](_0x1b3b09+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x347eb1=Math['floor'](_0x347eb1+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x1b3b09=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xf9f964=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x437bd2=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x347eb1=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1b3b09=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xf9f964=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x437bd2=ig['domHandler']['getElementById']('#canvas'),_0x437bd2=ig['domHandler']['getOffsets'](_0x437bd2),_0x1b3b09=_0x437bd2['left'],_0x347eb1=_0x437bd2['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x437bd2=Math['floor'](_0x1b3b09+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x347eb1=Math['floor'](_0x347eb1+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1b3b09=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xf9f964=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x437bd2=Math['floor'](_0x1b3b09+this['pos']['x']*_0xf9f964)+'px',_0x347eb1=Math['floor'](_0x347eb1+this['pos']['y']*_0xf9f964)+'px',_0x1b3b09=Math['floor'](this['size']['x']*_0xf9f964)+'px',_0xf9f964=Math['floor'](this['size']['y']*_0xf9f964)+'px');
ig['domHandler']['css'](_0x3a1a09,{
'float':'left','position':'absolute','left':_0x437bd2,'top':_0x347eb1,'width':_0x1b3b09,'height':_0xf9f964,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x3a1a09,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x246c00,_0x476cc3);
ig['domHandler']['appendChild'](_0x3a1a09,_0x246c00);
ig['domHandler']['appendToBody'](_0x3a1a09);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1d5c95]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1d5c95]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1d5c95]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1d5c95]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1d5c95]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0xac4f4b,_0x2a4a6f,_0x18c3eb){
this['parent'](_0xac4f4b,_0x2a4a6f,_0x18c3eb);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x18c3eb&&_0x18c3eb['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x18c3eb['div_layer_name']?_0x18c3eb['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x4623eb=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x4623eb);

},'hide':function(){
var _0x18115e=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x18115e);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0xb74dcd,_0x2a7d16,_0x2409fb){
this['parent'](_0xb74dcd,_0x2a7d16,_0x2409fb);
if(_0x2409fb)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0xb74dcd=_0x2409fb['div_layer_name'],console['log']('settings.centralize:',_0x2409fb['centralize']),_0x2409fb['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0xb74dcd='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0xb74dcd,'centralize':centralize
});

}catch(_0x55bde9){
console['log'](_0x55bde9);

}this['kill']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.opening-kitty')['requires']('impact.entity')['defines'](function(){
EntityOpeningKitty=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x174c2b,_0x3af7b7,_0x566266){
this['parent'](_0x174c2b,_0x3af7b7,_0x566266);

},'ready':function(){
!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&(this['initTimer']=new ig['Timer'](0.1));

},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4f35e1){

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

}catch(_0x5dd652){
console['log'](_0x5dd652);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'drawKittyOpening':function(){
var _0x2da5db=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x2da5db['addColorStop'](0x0,'#ffed94');
_0x2da5db['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x2da5db;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x52f415){
this['objectArray']['push'](_0x52f415);

},'clickObject':function(_0xa6af33){
this['isFirstPressed']&&'function'==typeof _0xa6af33['clicked']&&(_0xa6af33['clicked'](),this['addToClickedObjectList'](_0xa6af33));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0xa6af33['clicking']&&_0xa6af33['clicking']();
this['isReleased']&&'function'==typeof _0xa6af33['released']&&(_0xa6af33['released'](),this['removeFromClickedObjectList'](_0xa6af33));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x525ab0=null,_0xac3cdf=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0xac3cdf&&(_0xac3cdf=this['objectArray'][a]['zIndex'],_0x525ab0=this['objectArray'][a]);
if(null!=_0x525ab0)null!=this['hoveringItem']?this['hoveringItem']!=_0x525ab0&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x525ab0['over']&&_0x525ab0['over']()):'function'==typeof _0x525ab0['over']&&_0x525ab0['over'](),this['hoveringItem']=_0x525ab0,this['clickObject'](_0x525ab0),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x525ab0=0x0;
_0x525ab0<this['clickedObjectList']['length'];
_0x525ab0++)_0xac3cdf=this['clickedObjectList'][_0x525ab0],'function'==typeof _0xac3cdf['releasedOutside']&&_0xac3cdf['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x2428c7){
this['clickedObjectList']['push'](_0x2428c7);

},'removeFromClickedObjectList':function(_0x2a05b8){
for(var _0x3ecc68=[],_0x5a79c2=0x0;
_0x5a79c2<this['clickedObjectList']['length'];
_0x5a79c2++){
var _0x1abcff=this['clickedObjectList'][_0x5a79c2];
_0x1abcff!=_0x2a05b8&&_0x3ecc68['push'](_0x1abcff);

}this['clickedObjectList']=_0x3ecc68;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x450754,_0x3716bb,_0x23bf93){
this['parent'](_0x450754,_0x3716bb,_0x23bf93);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x3042fa,_0x4a9bc8,_0x712b82){
this['parent'](_0x3042fa,_0x4a9bc8,_0x712b82);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x4a4e16){
for(k in dynamicClickableEntityDivs)if(k==_0x4a4e16)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x3d55c5,_0x39fd3d,_0x399ab1){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x3d55c5)?(ig['game']['showOverlay']([_0x3d55c5]),$('#'+_0x3d55c5)['find']('[href]')['attr']('href',_0x39fd3d)):this['createClickableOutboundLayer'](_0x3d55c5,_0x39fd3d,'media/graphics/misc/invisible.png',_0x399ab1));

},'createClickableOutboundLayer':function(_0x338f92,_0x4a2b2a,_0x5caccd,_0x340392){
var _0x257eef=ig['$new']('div');
_0x257eef['id']=_0x338f92;
document['body']['appendChild'](_0x257eef);
$('#'+_0x257eef['id'])['css']('float','left');
$('#'+_0x257eef['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x257eef['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x257eef['id'])['css']('position','absolute');
var _0x5dbdf8=w/0x2-destW/0x2,_0x22c10a=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x257eef['id'])['css']('left',this['pos']['x']),$('#'+_0x257eef['id'])['css']('top',this['pos']['y'])):($('#'+_0x257eef['id'])['css']('left',_0x5dbdf8+this['pos']['x']*multiplier),$('#'+_0x257eef['id'])['css']('top',_0x22c10a+this['pos']['y']*multiplier));
_0x340392?$('#'+_0x257eef['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x4a2b2a+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x5caccd+'\x27></a>'):$('#'+_0x257eef['id'])['html']('<a\x20href=\x27'+_0x4a2b2a+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x5caccd+'\x27></a>');
dynamicClickableEntityDivs[_0x338f92]={

};
dynamicClickableEntityDivs[_0x338f92]['width']=$('#'+_0x257eef['id'])['width']();
dynamicClickableEntityDivs[_0x338f92]['height']=$('#'+_0x257eef['id'])['height']();
dynamicClickableEntityDivs[_0x338f92]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x338f92]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x279ba9=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x279ba9['length'];
i++)_0x279ba9[i]!=this&&(_0x279ba9[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x48b067=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x48b067['length'];
i++)_0x48b067[i]!=this&&(_0x48b067[i]['isSelected']=!0x1);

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
ig['module']('game.entities.addon.custom-pointer')['requires']('game.entities.pointer-selector')['defines'](function(){
EntityCustomPointer=EntityPointerSelector['extend']({
'name':'Pointer','alive':!0x0,'exists':!0x0,'visible':!0x0,'size':{
'x':0x1,'y':0x1
},'check':function(_0x176081){
_0x176081['exists']&&_0x176081['inputEnabled']&&ig['game']['checkVisibility'](_0x176081)&&!(0x1>_0x176081['size']['x']||0x1>_0x176081['size']['y'])&&_0x176081['alive']&&this['objectArray']['push'](_0x176081);

},'kill':function(){
this['parent']();
this['exists']=!0x1;

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.page-controller')['requires']('game.entities.addon.group','game.entities.addon.custom-pointer')['defines'](function(){
EntityPageController=EntityGroup['extend']({
'name':'Controller','localState':{

},'isReady':!0x1,'init':function(_0x4baebe,_0x1f8557,_0x4924e6){
this['parent'](_0x4baebe,_0x1f8557,_0x4924e6);
ig['global']['wm']||(ig['game']['tweens']['removeAll'](),this['centerX']=ig['game']['centerX'],this['centerY']=ig['game']['centerY'],this['gw']=ig['game']['gw'],this['gh']=ig['game']['gh'],this['timeEvent']=new ig['TimeEvent'](),ig['game']['addOnReady']=!0x0,ig['game']['groups']=[],this['gBG']=ig['game']['addGroup'](0x0,0x0),this['gCont']=ig['game']['addGroup'](0x0,0x0),this['gFront']=ig['game']['addGroup'](0x0,0x0),this['gPointer']=ig['game']['addGroup'](0x0,0x0),ig['game']['groups']['push'](this['gBG']),ig['game']['groups']['push'](this['gCont']),ig['game']['groups']['push'](this['gFront']),ig['game']['groups']['push'](this['gPointer']),ig['game']['checkZIndexGroups'](),this['gPointer']['add'](this),this['curtainBg']=ig['game']['spawnEntity'](EntityManualDrawEntity,this['centerX'],this['centerY']),this['curtainBg']['anchor']['setTo'](0.5),this['curtainBg']['setShape'](ig['system']['width'],ig['system']['height']),this['curtainBg']['drawShape']=function(){
var _0x5bb393=ig['game']['geom']['rectangle'](0x0,0x0,this['width'],this['height']);
ig['game']['geomDebug']['rect'](_0x5bb393,'black',this['alpha']*ig['system']['context']['globalAlpha']);

}['bind'](this['curtainBg']),this['curtainBg']['inputEnabled']=!0x0,this['curtainBg']['alpha']=0x0,this['gPointer']['add'](this['curtainBg']),ig['game']['controller']=this,ig['game']['pointer']=ig['game']['spawnEntity'](EntityCustomPointer,ig['system']['width']/0x2,ig['system']['height']/0x2),this['gPointer']['add'](ig['game']['pointer']),ig['game']['fps']&&(this['showFps']=ig['game']['addText'](this['gw']-0xa,0xa,'',0x1e,fonts['font1']),this['showFps']['anchor']['setTo'](0x1,0x0),this['showFps']['align']='right',this['showFps']['fill']='white',this['gPointer']['add'](this['showFps'])));

},'createFSBtn':function(){
this['fsBtn']=ig['game']['spawnEntity'](ig['FullscreenButton'],0xa,0xa,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png')
});

},'createSenteceTxt':function(_0x2536c7){
_0x2536c7=_0x2536c7['split']('\x20');
for(var _0x29faaf=[],_0xbee05b=0x0;
_0xbee05b<_0x2536c7['length'];
_0xbee05b++){
var _0x529abf=_0x2536c7[_0xbee05b],_0x529abf=[_0x529abf[0x0],_0x529abf['slice'](0x1)];
_0x29faaf['push'](_0x529abf);

}return _0x29faaf;

},'groupTxts':function(_0x33a42a,_0x2494bd,_0x5dc305){
for(var _0x50a55b=ig['game']['addGroup'](0x0,0x0),_0x6f3af3=[],_0x4cf6a2=0x0;
_0x4cf6a2<_0x33a42a['length'];
_0x4cf6a2++){
for(var _0x4d73f2=0x0;
_0x4d73f2<_0x33a42a[_0x4cf6a2]['length'];
_0x4d73f2++){
var _0xfc6805=_0x2494bd[_0x4d73f2],_0x33da07=ig['game']['addText'](0x0,0x0,_0x33a42a[_0x4cf6a2][_0x4d73f2],_0xfc6805,fonts['font1']);
_0x33da07['anchor']['setTo'](0x0,0x1);
_0x33da07['fill']=_0x5dc305;
_0x50a55b['add'](_0x33da07);
if(0x0<_0x6f3af3['length']){
var _0x16a7d7=_0x6f3af3[_0x6f3af3['length']-0x1];
_0x33da07['x']=_0x16a7d7['x']+_0x16a7d7['size']['x'];

}_0x6f3af3['push'](_0x33da07);

}0x1<_0x33a42a['length']&&(_0x33da07=ig['game']['addText'](0x0,0x0,'\x20',_0xfc6805,fonts['font1']),_0x33da07['anchor']['setTo'](0x0,0x1),_0x33da07['fill']=_0x5dc305,_0x50a55b['add'](_0x33da07),_0x16a7d7=_0x6f3af3[_0x6f3af3['length']-0x1],_0x33da07['x']=_0x16a7d7['x']+_0x16a7d7['size']['x'],_0x6f3af3['push'](_0x33da07));

}return _0x50a55b;

},'createGreyBg':function(){
this['greyBg']=ig['game']['spawnEntity'](EntityManualDrawEntity,this['centerX'],this['centerY']);
this['greyBg']['anchor']['setTo'](0.5);
this['greyBg']['setShape'](ig['system']['width'],ig['system']['height']);
this['greyBg']['drawShape']=function(){
var _0x2b4140=ig['game']['geom']['rectangle'](0x0,0x0,this['width'],this['height']);
ig['game']['geomDebug']['rect'](_0x2b4140,'black',0.8*ig['system']['context']['globalAlpha']);

}['bind'](this['greyBg']);
this['greyBg']['inputEnabled']=!0x0;
this['greyBg']['visible']=!0x1;
this['greyBg']['alpha']=0x0;
this['gFront']['add'](this['greyBg']);

},'updateOnOrientationChange':function(){
ig['game']['useResponsive']&&(this['greyBg']&&this['greyBg']['setShape'](ig['system']['width'],ig['system']['height']),this['curtainBg']&&this['curtainBg']['setShape'](ig['system']['width'],ig['system']['height']));

},'update':function(){
this['parent']();
ig['game']['fps']&&this['showFps']['setText'](ig['game']['fps']+'\x20FPS');
this['timeEvent']['update']();
this['isReady']||(this['isReady']=!0x0,ig['game']['transition']?ig['game']['transition']['open']():this['curtainBg']&&(this['curtainBg']['visible']=!0x1));
this['fsBtn']&&this['fsBtn']['update']();

},'draw':function(){
this['parent']();
this['fsBtn']&&this['fsBtn']['draw']();

},'kill':function(){
this['exists']=ig['game']['addOnReady']=!0x1;
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.title-ctrl')['requires']('game.entities.addon.page-controller')['defines'](function(){
EntityTitleCtrl=EntityPageController['extend']({
'init':function(_0x4e7e3e,_0x373479,_0x5d816c){
this['parent'](_0x4e7e3e,_0x373479,_0x5d816c);
ig['global']['wm']||this['create']();

},'create':function(){
this['gInGame']=ig['game']['addGroup']();
this['bg']=ig['game']['spawnEntity'](EntityManualDrawEntity,this['centerX'],this['centerY']);
this['bg']['anchor']['setTo'](0.5);
this['bg']['setShape'](this['gw'],this['gh']);
this['bg']['drawShape']=function(){
var _0x546eee=ig['system']['context'];
_0x546eee['save']();
_0x546eee['fillStyle']='black';
_0x546eee['fillRect'](0x0,0x0,this['width'],this['height']);
_0x546eee['fillStyle']='white';
_0x546eee['fillRect'](0x0,0x0,this['width']/0x2,this['height']);
_0x546eee['restore']();

}['bind'](this['bg']);
this['gBG']['add'](this['bg']);
this['createGreyBg']();
var _0x9183d6=imgCache['logo-sheet']['path']['img'],_0x363b99=ig['Image']['cache'][_0x9183d6];
this['carImg']=ig['game']['spawnEntity'](EntityDefaultSprite,0.25*this['gw'],this['centerY'],{
'width':_0x363b99['width']/0x2,'height':_0x363b99['height']/0x4
});
this['carImg']['anchor']['setTo'](0.5);
this['carImg']['setProperties'](_0x9183d6);
this['gInGame']['add'](this['carImg']);
_0x9183d6=ig['game']['generateFrameNames'](0x0,0x7);
this['carImg']['addAnim']('idle',0.2,_0x9183d6,!0x1);
this['carImg']['playAnim']('idle');
this['logo']=ig['CallAsset']['addFrameImage'](0.75*this['gw'],0.13*this['gh'],'ingame/tundra-logo');
this['logo']['anchor']['setTo'](0.5);
this['gInGame']['add'](this['logo']);
this['gInstruction']=ig['game']['addGroup'](0.58*this['gw'],0.28*this['gh']);
this['gInGame']['add'](this['gInstruction']);
this['ins1']=ig['game']['addText'](0x0,0x0,_STRINGS['Game']['gameinstructions'],0x33,fonts['font3']);
this['gInstruction']['add'](this['ins1']);
this['fuelIcon']=ig['CallAsset']['addFrameImage'](0x0,this['ins1']['fontSize'],'ingame/gas-icon');
this['fuelIcon']['y']+=this['fuelIcon']['size']['y']-0x14;
this['gInstruction']['add'](this['fuelIcon']);
_0x9183d6=_t(_STRINGS['Game']['instruction1'],ig['game']['writeThousands'](ig['GameData']['fullWeight']));
this['ins2']=ig['game']['addText'](this['fuelIcon']['x']+1.4*this['fuelIcon']['size']['x'],this['fuelIcon']['y'],_0x9183d6,0x1f,fonts['font2']);
this['ins2']['wordWrap']=!0x0;
this['ins2']['wordWrapWidth']=0.32*this['gw'];
this['ins2']['lineSpacing']=0x5;
this['gInstruction']['add'](this['ins2']);
_0x9183d6=_STRINGS['Game']['instruction2'];
ig['ua']['mobile']?this['fingerIcon']=ig['CallAsset']['addFrameImage'](this['fuelIcon']['x'],this['fuelIcon']['y']+0x2*this['fuelIcon']['size']['y'],'ingame/finger-icon'):(_0x9183d6=_STRINGS['Game']['instruction2desktop'],this['fingerIcon']=ig['game']['spawnEntity'](EntityManualDrawEntity,this['fuelIcon']['x'],this['fuelIcon']['y']+0x2*this['fuelIcon']['size']['y'],{
'radius':0xa
}),this['fingerIcon']['setShape'](0x5d,0x5d),this['fingerIcon']['drawShape']=function(){
var _0x5e1d36=ig['game']['geom']['roundRect'](0x0,0x0,this['width'],this['height'],this['radius']);
ig['game']['geomDebug']['roundRect'](_0x5e1d36,'#ed1b2f',ig['system']['context']['globalAlpha']);

}['bind'](this['fingerIcon']),this['fingerIcon']['text']=ig['game']['addText'](this['fingerIcon']['width']/0x2,this['fingerIcon']['height']/0x2-0x3,_STRINGS['Game']['up'],0.7*this['fingerIcon']['height'],fonts['font3']),this['fingerIcon']['text']['fill']='black',this['fingerIcon']['text']['fontWeight']='bold',this['fingerIcon']['text']['anchor']['setTo'](0.5),this['fingerIcon']['addChild'](this['fingerIcon']['text']));
this['gInstruction']['add'](this['fingerIcon']);
this['ins3']=ig['game']['addText'](this['ins2']['x'],this['fingerIcon']['y'],_0x9183d6,this['ins2']['fontSize'],fonts['font2']);
this['ins3']['wordWrap']=!0x0;
this['ins3']['wordWrapWidth']=0.3*this['gw'];
this['ins3']['lineSpacing']=this['ins2']['lineSpacing'];
this['gInstruction']['add'](this['ins3']);
this['playBtn']=ig['CallAsset']['addFrame'](0.75*this['gw'],0.78*this['gh'],'ingame/buttons/play',{

},EntityClickBtn);
this['playBtn']['onClick']['add'](function(){
ig['ua']['mobile']?ig['game']['changePage'](LevelMobileplay):ig['game']['changePage'](LevelDesktopplay);

},this);
this['gInGame']['add'](this['playBtn']);
_0x9183d6=ig['game']['addText'](-(0.47*this['playBtn']['size']['x']),0x2,_STRINGS['Game']['playnow'],0x41,fonts['font2']);
_0x9183d6['anchor']['setTo'](0x0,0.5);
this['playBtn']['addChild'](_0x9183d6);
this['gSetting']=ig['game']['addGroup'](this['centerX'],this['centerY'],{

},EntityOptions);
this['gFront']['add'](this['gSetting']);
this['settingBtn']=ig['CallAsset']['addFrame'](this['gw']-0xa,0xa,'ingame/buttons/setting',{

},EntityClickBtn);
this['settingBtn']['x']-=0.5*this['settingBtn']['size']['x'];
this['settingBtn']['y']+=0.5*this['settingBtn']['size']['y'];
this['settingBtn']['onStartClick']['add'](function(){
this['curtainBg']['visible']=!0x0;

},this);
this['settingBtn']['onClick']['add'](this['gSetting']['appear'],this['gSetting']);
this['gInGame']['add'](this['settingBtn']);
this['moreBtn']=ig['CallAsset']['addFrame'](this['playBtn']['x'],this['playBtn']['y']+1.3*this['playBtn']['size']['y'],'ingame/buttons/generic-button',{

},EntityClickBtn);
this['moreBtn']['moreGames']();
this['gInGame']['add'](this['moreBtn']);
this['moreBtn']['text']=ig['game']['addText'](0x0,0x3,_STRINGS['Game']['morebtn'],0x41,fonts['font2']);
this['moreBtn']['text']['anchor']['setTo'](0.5);
this['moreBtn']['addChild'](this['moreBtn']['text']);
_SETTINGS['MoreGames']['Enabled']||(this['logo']['y']=0.15*this['gh'],this['gInstruction']['y']=0.32*this['gh'],this['playBtn']['y']=0.85*this['gh']);
this['gCont']['add'](this['gInGame']);
this['createFSBtn']();

},'update':function(){
this['parent']();
this['ins2']['y']=this['fuelIcon']['y']+0.5*this['fuelIcon']['size']['y']-0.5*this['ins2']['size']['y']-0xa;
this['ins3']['y']=this['fingerIcon']['y']+0.5*this['fingerIcon']['size']['y']-0.5*this['ins3']['size']['y']-0xa;

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.title')['requires']('impact.image','game.entities.controllers.title-ctrl')['defines'](function(){
LevelTitle={
'entities':[{
'type':'EntityTitleCtrl','x':0x398,'y':0xb8
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.head')['requires']('game.entities.addon.sprite')['defines'](function(){
EntityHead=EntitySprite['extend']({
'init':function(_0x44c805,_0x59672f,_0x25cda0){
this['parent'](_0x44c805,_0x59672f,_0x25cda0);
this['canMove']=!0x0;
this['toAngle']=this['_toAngle']=-0xb4;
this['speed']=0x5;

},'setProperties':function(_0x544664){
this['parent'](_0x544664);
this['anchor']['setTo'](0.5);

},'checkPlayArea':function(){
var _0x1fc134=curState()['playArea']['getBounds'](),_0x537c00=this['headPoint']();
ig['game']['math']['rectContains'](_0x1fc134,_0x537c00['x'],_0x537c00['y'])||curState()['setGameOver']();

},'moving':function(){
var _0x31e58f=0x3c*this['speed']*ig['system']['tick'],_0x538c4c=ig['game']['math']['degToRad'](this['toAngle']),_0x1021bf=_0x31e58f*Math['cos'](_0x538c4c),_0x31e58f=_0x31e58f*Math['sin'](_0x538c4c);
this['x']+=_0x1021bf;
this['y']+=_0x31e58f;

},'turnAround':function(){
var _0x12dca0=this['toAngle']+0xb4;
0xb4<_0x12dca0?_0x12dca0-=0x168:-0xb4>=_0x12dca0&&(_0x12dca0+=0x168);
0x0>this['angle']&&0xb4<=_0x12dca0?_0x12dca0-=0x168:0x0<this['angle']&&0x0>_0x12dca0&&(_0x12dca0+=0x168);
curState()['changeEnable']=!0x1;
new ig['TweenDef'](this)['to']({
'angle':_0x12dca0
},0x64)['onComplete'](function(){
curState()['timeEvent']['add'](0.1,function(){
curState()['changeEnable']=!0x0;

},this);
0xb4<this['angle']?this['angle']-=0x168:-0xb4>=this['angle']&&(this['angle']+=0x168);

}['bind'](this))['start']();

},'checkFreeLoads':function(){
for(var _0xaebfbc=0x0;
_0xaebfbc<curState()['freeLoads']['length'];
_0xaebfbc++){
var _0x2dd667=curState()['freeLoads'][_0xaebfbc],_0x885a41=_0x2dd667['getBounds'](),_0xe2db78=this['getBounds'](),_0xf3e842=this['headPoint']();
ig['game']['math']['rectContains'](_0x885a41,_0xf3e842['x'],_0xf3e842['y']);
if(ig['game']['math']['rectIntersects'](_0x885a41,_0xe2db78)){
this['activateLoad'](_0x2dd667);
break;

}
}
},'activateLoad':function(_0x406aaa){
this['addingSpeed']();
0x2<=curState()['snakes']['length']&&csound['sfxPlay']('loads');
_0x406aaa['speed']=this['speed'];
var _0x43203a=curState()['snakes']['length']-0x1,_0x43203a=curState()['snakes'][_0x43203a],_0x3ec93e=_0x43203a['size']['x']*_0x43203a['anchor']['x']+_0x406aaa['size']['x']*_0x406aaa['anchor']['x']+0x3c*this['speed']*ig['system']['tick'],_0x132810=ig['game']['math']['degToRad'](_0x43203a['toAngle']+0xb4),_0x20f08c=_0x3ec93e*Math['cos'](_0x132810),_0x3ec93e=_0x3ec93e*Math['sin'](_0x132810);
_0x406aaa['toAngle']=_0x43203a['toAngle'];
_0x406aaa['x']=_0x43203a['x']+_0x20f08c;
_0x406aaa['y']=_0x43203a['y']+_0x3ec93e;
curState()['timeEvent']['add'](0.1,function(){
this['isLoaded']=!0x0;

},_0x406aaa);
_0x406aaa['angle']=_0x43203a['toAngle']+0xb4;
_0x406aaa['groupParent']['remove'](_0x406aaa);
this['groupParent']['add'](_0x406aaa);
curState()['snakes']['push'](_0x406aaa);
_0x43203a=curState()['freeLoads']['indexOf'](_0x406aaa);
curState()['freeLoads']['splice'](_0x43203a,0x1);
curState()['curLoad']+=_0x406aaa['weight'];
curState()['curLoad']>=curState()['fullLoad']&&(ig['GameData']['win']=!0x0,curState()['setGameOver']());

},'addingSpeed':function(){
for(var _0x11605d=0x0;
_0x11605d<curState()['snakes']['length'];
_0x11605d++)curState()['snakes'][_0x11605d]['speed']+=0.08;

},'changeHeadDirection':function(_0x413d15){
'left'==_0x413d15?0x0!=this['toAngle']&&(this['_toAngle']=-0xb4):'right'==_0x413d15?-0xb4!=this['toAngle']&&(this['_toAngle']=0x0):'up'==_0x413d15?0x5a!=this['toAngle']&&(this['_toAngle']=-0x5a):-0x5a!=this['toAngle']&&(this['_toAngle']=0x5a);

},'sendSignalDir':function(){
this['toAngle']=this['_toAngle'];
this['turnAround']();
var _0x2363a5=curState()['snakes'][0x1];
_0x2363a5&&(_0x2363a5['paths']['push']({
'x':this['x'],'y':this['y'],'toAngle':this['toAngle']
}),_0x2363a5['checkDirection']());

},'checkTailCollision':function(){
for(var _0x14e324=this['headPoint'](),_0x399ddc=0x1;
_0x399ddc<curState()['snakes']['length'];
_0x399ddc++){
var _0xb29f8=curState()['snakes'][_0x399ddc];
if(_0xb29f8['isLoaded']&&(_0xb29f8=_0xb29f8['getBounds'](),ig['game']['math']['rectContains'](_0xb29f8,_0x14e324['x'],_0x14e324['y']))){
curState()['setGameOver']();
break;

}
}
},'headPoint':function(){
this['getBounds']();
var _0x15c53d=new Vector2(0x0,0x0),_0x2584cd=ig['game']['math']['degToRad'](this['toAngle']),_0x30f264=0.5*this['size']['x'],_0x32feee=_0x30f264*Math['cos'](_0x2584cd),_0x2584cd=_0x30f264*Math['sin'](_0x2584cd);
_0x15c53d['x']=this['x']+_0x32feee;
_0x15c53d['y']=this['y']+_0x2584cd;
return _0x15c53d;

},'update':function(){
this['parent']();
curState()['gameStart']&&!curState()['gamePaused']&&!curState()['gameOver']&&(this['checkPlayArea'](),this['checkFreeLoads'](),this['moving'](),this['checkTailCollision'](),this['_toAngle']!=this['toAngle']&&this['sendSignalDir']());

},'draw':function(){
this['parent']();
this['getBounds']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.tail')['requires']('game.entities.addon.sprite')['defines'](function(){
EntityTail=EntitySprite['extend']({
'weight':0x0,'init':function(_0x122fb8,_0x23b9ec,_0x18b2dd){
this['parent'](_0x122fb8,_0x23b9ec,_0x18b2dd);
this['isLoaded']=!0x1;
this['toAngle']=-0xb4;
this['speed']=0x0;
this['paths']=[];
this['cdGone']=0x5;
this['weight']=ig['GameData']['tailWeight'][this['loadId']-0x1];

},'setProperties':function(_0x3e7d57){
this['parent'](_0x3e7d57);
this['anchor']['setTo'](0.5);
this['showWeight']=ig['game']['addText'](0x0,-0x5,this['weight']+'',0x19,fonts['font3']);
this['showWeight']['anchor']['setTo'](0.5);
this['showWeight']['align']='center';
this['addChild'](this['showWeight']);

},'moving':function(){
if(!(0x0>=this['speed'])){
if(0x0<this['paths']['length'])var _0x15aaa0=this['paths'][0x0],_0x484395=ig['game']['math']['angleBetween'](this['x'],this['y'],_0x15aaa0['x'],_0x15aaa0['y']);
else _0x484395=ig['game']['math']['degToRad'](this['toAngle']);
var _0x408657=0x3c*this['speed']*ig['system']['tick'],_0x15aaa0=_0x408657*Math['cos'](_0x484395),_0x484395=_0x408657*Math['sin'](_0x484395);
this['x']+=_0x15aaa0;
this['y']+=_0x484395;
this['checkDirection']();

}
},'turnAround':function(){
var _0x29d036=this['toAngle']+0xb4;
0xb4<_0x29d036?_0x29d036-=0x168:-0xb4>=_0x29d036&&(_0x29d036+=0x168);
0x0>this['angle']&&0xb4<=_0x29d036?_0x29d036-=0x168:0x0<this['angle']&&0x0>_0x29d036&&(_0x29d036+=0x168);
new ig['TweenDef'](this)['to']({
'angle':_0x29d036
},0x64)['onComplete'](function(){
0xb4<this['angle']?this['angle']-=0x168:-0xb4>=this['angle']&&(this['angle']+=0x168);
this['reposThis']();

}['bind'](this))['start']();

},'reposThis':function(){
var _0x371018=curState()['snakes']['indexOf'](this),_0x371018=curState()['snakes'][_0x371018-0x1];
if(_0x371018['toAngle']==this['toAngle']){
var _0x30f7c8=_0x371018['size']['x']*_0x371018['anchor']['x']+this['size']['x']*this['anchor']['x']-0x3c*this['speed']*ig['system']['tick'],_0xa2d4c7=ig['game']['math']['degToRad'](_0x371018['toAngle']+0xb4),_0x553ebb=_0x30f7c8*Math['cos'](_0xa2d4c7),_0x30f7c8=_0x30f7c8*Math['sin'](_0xa2d4c7);
this['x']=_0x371018['x']+_0x553ebb;
this['y']=_0x371018['y']+_0x30f7c8;

}
},'checkDirection':function(){
if(!(0x0>=this['speed'])&&0x0<this['paths']['length']){
var _0x451edd=this['paths'][0x0];
if(this['checkBorderX'](_0x451edd['x'])&&this['checkBorderY'](_0x451edd['y'])){
var _0x528f00=curState()['snakes']['indexOf'](this);
curState();
this['x']=_0x451edd['x'];
this['y']=_0x451edd['y'];
this['toAngle']=_0x451edd['toAngle'];
this['paths']['splice'](0x0,0x1);
this['turnAround']();
(_0x451edd=curState()['snakes'][_0x528f00+0x1])&&_0x451edd['paths']['push']({
'x':this['x'],'y':this['y'],'toAngle':this['toAngle']
});

}
}
},'checkBorderX':function(_0x47ae57){
var _0x380597=ig['game']['math']['degToRad'](this['toAngle']),_0x320fd2=!0x1;
0x0>0x3c*this['speed']*ig['system']['tick']*Math['cos'](_0x380597)?this['x']<=_0x47ae57&&(_0x320fd2=!0x0):this['x']>=_0x47ae57&&(_0x320fd2=!0x0);
return _0x320fd2;

},'checkBorderY':function(_0x25e0e8){
var _0x585de0=ig['game']['math']['degToRad'](this['toAngle']),_0x1e17ff=!0x1;
0x0>0x3c*this['speed']*ig['system']['tick']*Math['sin'](_0x585de0)?this['y']<=_0x25e0e8&&(_0x1e17ff=!0x0):this['y']>=_0x25e0e8&&(_0x1e17ff=!0x0);
return _0x1e17ff;

},'blinkTween':function(){
!this['isLoaded']&&this['exists']&&new ig['TweenDef'](this)['to']({
'alpha':0.5
},0x12c)['repeat'](0x1)['yoyo'](!0x0)['onComplete'](function(){
this['blinkTween']();

}['bind'](this))['start']();

},'update':function(){
this['exists']&&(this['parent'](),curState()['gameStart']&&!curState()['gamePaused']&&!curState()['gameOver']&&(this['moving'](),this['isLoaded']||curState()['curLoad']+this['weight']>curState()['fullLoad']&&this['changeWeight']()));

},'changeWeight':function(){
var _0x3dc6f8=curState()['checkLoadId']();
this['weight']=ig['GameData']['tailWeight'][_0x3dc6f8-0x1];
this['loadId']=_0x3dc6f8;
this['showWeight']['setText'](this['weight']);

},'disposeThis':function(){
var _0x57415d=curState()['freeLoads']['indexOf'](this);
curState()['freeLoads']['splice'](_0x57415d,0x1);
this['kill']();

},'draw':function(){
this['exists']&&this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.tutor-ctrl')['requires']('game.entities.addon.group')['defines'](function(){
EntityTutorCtrl=EntityGroup['extend']({
'clickEnabled':!0x1,'init':function(_0x474ee6,_0x16b718,_0x280f9b){
this['parent'](_0x474ee6,_0x16b718,_0x280f9b);
this['controlTxt']=ig['game']['addText'](0x0,0x0,_STRINGS['Game']['control'],0x50,fonts['font2']);
this['controlTxt']['anchor']['setTo'](0.5,0x0);
this['controlTxt']['fill']='#ed1b2f';
this['add'](this['controlTxt']);
ig['ua']['mobile']?this['createMobile']():this['createDesktop']();

},'createDesktop':function(){
this['boxUp']=this['createAlphabetBox'](0x0,this['controlTxt']['y']+this['controlTxt']['fontSize']+0x82,_STRINGS['Game']['up']);
this['boxUp']['y']+=0.5*this['boxUp']['size']['y'];
this['boxDown']=this['createAlphabetBox'](0x0,this['boxUp']['y']+this['boxUp']['size']['y']+0xa,_STRINGS['Game']['down']);
this['boxLeft']=this['createAlphabetBox'](this['boxDown']['x']-this['boxDown']['size']['x']-0xa,this['boxDown']['y'],_STRINGS['Game']['left']);
this['boxRight']=this['createAlphabetBox'](this['boxDown']['x']+this['boxDown']['size']['x']+0xa,this['boxDown']['y'],_STRINGS['Game']['right']);
this['pressTxt']=ig['game']['addText'](this['boxLeft']['x']-0.5*this['boxLeft']['size']['x']-0x32,this['boxLeft']['y']-0.5*this['boxLeft']['size']['y']-0x5,_STRINGS['Game']['press'],0x3c,fonts['font2']);
this['pressTxt']['anchor']['setTo'](0x1,0.5);
this['pressTxt']['align']='right';
this['add'](this['pressTxt']);
this['toMoveTxt']=ig['game']['addText'](this['boxRight']['x']+0.5*this['boxRight']['size']['x']+0x32,this['pressTxt']['y'],_STRINGS['Game']['tomove'],this['pressTxt']['fontSize'],this['pressTxt']['fontType']);
this['toMoveTxt']['anchor']['setTo'](0x0,0.5);
this['toMoveTxt']['wordWrap']=!0x0;
this['toMoveTxt']['wordWrapWidth']=2.5*this['boxLeft']['size']['x'];
this['add'](this['toMoveTxt']);
this['continueTxt']=ig['game']['addText'](0x0,this['boxDown']['y']+0.5*this['boxDown']['size']['y']+0x82+0xa,_STRINGS['Game']['clicktocontinue'],0x32,fonts['font2']);
this['continueTxt']['anchor']['setTo'](0.5,0x0);
this['add'](this['continueTxt']);
this['y']-=(this['continueTxt']['y']+this['continueTxt']['fontSize'])/0x2;

},'createAlphabetBox':function(_0x3221c6,_0xc09e8d,_0x4c5d9f){
_0x3221c6=ig['game']['spawnEntity'](EntityManualDrawEntity,_0x3221c6,_0xc09e8d);
_0x3221c6['anchor']['setTo'](0.5);
_0x3221c6['setShape'](0x74,0x74);
_0x3221c6['drawShape']=function(){
var _0x16b84b=ig['game']['geom']['roundRect'](0x0,0x0,this['width'],this['height'],0xf);
ig['game']['geomDebug']['roundRect'](_0x16b84b,'white',ig['system']['context']['globalAlpha']);

}['bind'](_0x3221c6);
this['add'](_0x3221c6);
_0x3221c6['arrowSign']=ig['game']['addText'](0x0,0x0,_0x4c5d9f,0x32,fonts['font3']);
_0x3221c6['arrowSign']['anchor']['setTo'](0.5);
_0x3221c6['arrowSign']['fill']='black';
_0x3221c6['arrowSign']['fontWeight']='bold';
_0x3221c6['addChild'](_0x3221c6['arrowSign']);
return _0x3221c6;

},'createMobile':function(){
this['gSwipe']=ig['game']['addGroup'](0x0,this['controlTxt']['y']+this['controlTxt']['fontSize']+0x64);
this['add'](this['gSwipe']);
this['verticalBox']=ig['game']['spawnEntity'](EntityManualDrawEntity,0x0,0x0);
this['verticalBox']['anchor']['setTo'](0.5);
this['verticalBox']['setShape']=function(){
this['height']=0xfa;
this['width']=0x32;
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['radius']=0x14;
this['tipRad']=0xa;

}['bind'](this['verticalBox']);
this['verticalBox']['setShape']();
this['verticalBox']['x']+=0.5*this['verticalBox']['size']['x'];
this['verticalBox']['y']+=0.5*this['verticalBox']['size']['y'];
this['verticalBox']['drawShape']=function(){
var _0x4f9fa2=ig['system']['context'];
_0x4f9fa2['save']();
_0x4f9fa2['rotate'](0x5a['toRad']());
var _0x47a1f6=ig['game']['geom']['halfCircleRect'](0x0,-this['width'],this['height'],this['width'],this['radius'],this['tipRad']);
ig['game']['geomDebug']['halfCircleRect'](_0x47a1f6,'transparent',ig['system']['context']['globalAlpha'],{
'fill':'white','lineWidth':0x5
});
_0x4f9fa2['restore']();

}['bind'](this['verticalBox']);
this['gSwipe']['add'](this['verticalBox']);
this['verticalHand']=ig['CallAsset']['addFrameImage'](0x0,-(0.3*this['verticalBox']['height']),'ingame/finger-icon');
this['verticalHand']['anchor']['setTo'](0.2);
this['verticalHand']['angle']=-0x14;
this['verticalBox']['addChild'](this['verticalHand']);
this['horizontalBox']=ig['game']['spawnEntity'](EntityManualDrawEntity,this['verticalBox']['x']+0.5*this['verticalBox']['size']['x']+0xc8,this['verticalBox']['y']);
this['horizontalBox']['anchor']['setTo'](0.5);
this['horizontalBox']['setShape']=function(){
this['width']=0xfa;
this['height']=0x32;
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['radius']=0x14;
this['tipRad']=0xa;

}['bind'](this['horizontalBox']);
this['horizontalBox']['setShape']();
this['horizontalBox']['x']+=0.5*this['horizontalBox']['size']['x'];
this['horizontalBox']['drawShape']=function(){
var _0x5e712f=ig['game']['geom']['halfCircleRect'](0x0,0x0,this['width'],this['height'],this['radius'],this['tipRad']);
ig['game']['geomDebug']['halfCircleRect'](_0x5e712f,'transparent',ig['system']['context']['globalAlpha'],{
'fill':'white','lineWidth':0x5
});

}['bind'](this['horizontalBox']);
this['gSwipe']['add'](this['horizontalBox']);
this['horizontalHand']=ig['CallAsset']['addFrameImage'](-(0.4*this['horizontalBox']['size']['x']),0x0,'ingame/finger-icon');
this['horizontalHand']['anchor']['setTo'](0x0);
this['horizontalHand']['angle']=-0x14;
this['horizontalBox']['addChild'](this['horizontalHand']);
this['gSwipe']['x']-=(this['horizontalBox']['x']+0.5*this['horizontalBox']['size']['x'])/0x2;
this['toMoveTxt']=ig['game']['addText'](0x0,this['gSwipe']['y']+this['verticalBox']['size']['y']+0x64,_STRINGS['Game']['swipemove'],0x2d,fonts['font2']);
this['toMoveTxt']['anchor']['setTo'](0.5,0x0);
this['toMoveTxt']['wordWrap']=!0x0;
this['toMoveTxt']['align']='center';
this['toMoveTxt']['wordWrapWidth']=1.4*(this['horizontalBox']['x']+0.5*this['horizontalBox']['size']['x']);
this['add'](this['toMoveTxt']);
this['toMoveTxt']['updateText']();
this['tapTxt']=ig['game']['addText'](0x0,this['toMoveTxt']['y']+this['toMoveTxt']['height']+0x64,_STRINGS['Game']['taptocontinue'],0x28,fonts['font2']);
this['tapTxt']['anchor']['setTo'](0.5,0x0);
this['add'](this['tapTxt']);
this['y']-=(this['tapTxt']['y']+this['tapTxt']['fontSize'])/0x2;
curState()['timeEvent']['add'](0.5,function(){
this['tweenVerticalHand']('down',0x32);
this['tweenHorizontalHand']('right',0x32);

},this);

},'tweenVerticalHand':function(_0x40dac9,_0x589d98){
var _0x46373e='up'==_0x40dac9?-(0.3*this['verticalBox']['size']['y']):0.4*this['verticalBox']['size']['y'];
_0x589d98=!isNaN(_0x589d98)?_0x589d98:0x0;
new ig['TweenDef'](this['verticalHand'])['to']({
'y':_0x46373e
},0x12c)['delay'](_0x589d98)['onComplete'](function(){
0x0<this['verticalHand']['y']?this['tweenVerticalHand']('up',0x3e8):this['tweenVerticalHand']('down',0x3e8);

}['bind'](this))['start']();

},'tweenHorizontalHand':function(_0x30476a,_0x37ea29){
var _0x521bcf='left'==_0x30476a?-(0.4*this['horizontalBox']['size']['x']):0.2*this['horizontalBox']['size']['x'];
_0x37ea29=!isNaN(_0x37ea29)?_0x37ea29:0x0;
new ig['TweenDef'](this['horizontalHand'])['to']({
'x':_0x521bcf
},0x12c)['delay'](_0x37ea29)['onComplete'](function(){
0x0<this['horizontalHand']['x']?this['tweenHorizontalHand']('left',0x3e8):this['tweenHorizontalHand']('right',0x3e8);

}['bind'](this))['start']();

},'update':function(){
this['parent']();
!this['clickEnabled']&&!ig['game']['transition']['isClosed']&&!ig['game']['transition']['isRunning']&&(this['clickEnabled']=!0x0);
ig['input']['pressed']('click')&&this['clickEnabled']&&(ig['game']['firstrun']=!0x1,curState()['startGame'](),this['kill']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.gameplay-ctrl')['requires']('game.entities.addon.page-controller','game.entities.objects.head','game.entities.objects.tail','game.entities.objects.tutor-ctrl')['defines'](function(){
EntityGameplayCtrl=EntityPageController['extend']({
'init':function(_0x266ff8,_0x50370c,_0x3bfb0f){
this['parent'](_0x266ff8,_0x50370c,_0x3bfb0f);
ig['global']['wm']||this['create']();

},'create':function(){
ig['GameData']['win']=!0x1;
ig['GameData']['curFuel']=0x0;
this['gameOver']=this['gamePaused']=this['gameStart']=!0x1;
this['changeEnable']=!0x0;
this['curFuel']=this['fullFuel']=0x3c;
this['curLoad']=0x0;
this['fullLoad']=ig['GameData']['fullWeight'];
this['snakes']=[];
this['freeLoads']=[];
this['cdLoad']=0x0;
this['fullCD']=0.5;
this['startCD']=this['activateCD']=!0x1;
this['curCDStart']=this['fullCDStart']=0x3;
this['gInGame']=ig['game']['addGroup'](0x0,0x0,{
'name':'gInGame'
});
this['bg']=ig['game']['spawnEntity'](EntityManualDrawEntity,this['centerX'],this['centerY']);
this['bg']['setShape'](this['gw'],this['gh']);
this['bg']['drawShape']=function(){
var _0x6b8890=ig['game']['geom']['rectangle'](0x0,0x0,this['width'],this['height']);
ig['game']['geomDebug']['rect'](_0x6b8890,'black',ig['system']['context']['globalAlpha']);

}['bind'](this['bg']);
this['bg']['anchor']['setTo'](0.5);
this['gBG']['add'](this['bg']);
this['tundraLogo']=ig['CallAsset']['addFrameImage'](0.5*this['gw'],0.11*this['gh'],'ingame/tundra-game-logo');
this['tundraLogo']['anchor']['setTo'](0.5);
this['gInGame']['add'](this['tundraLogo']);
this['createGreyBg']();
this['greyBg']['visible']=!0x0;
this['greyBg']['alpha']=0x1;
this['showCD']=ig['game']['addText'](this['centerX'],this['centerY']+0x1e,this['curCDStart']+'',0x1da,fonts['font3']);
this['showCD']['anchor']['setTo'](0.5);
this['showCD']['fontWeight']='bold';
this['showCD']['visible']=!0x1;
this['gFront']['add'](this['showCD']);
this['playArea']=ig['game']['spawnEntity'](EntityManualDrawEntity,0x0,this['gh'],{
'fill':'#e1e1e1'
});
this['playArea']['setShape'](0x5fa,0x329);
this['playArea']['drawShape']=function(){
var _0x8a328c=ig['game']['geom']['rectangle'](0x0,0x0,this['width'],this['height']);
ig['game']['geomDebug']['rect'](_0x8a328c,this['fill'],ig['system']['context']['globalAlpha']);

}['bind'](this['playArea']);
this['playArea']['anchor']['setTo'](0.5);
this['playArea']['x']+=0.53*this['playArea']['size']['x'];
this['playArea']['y']-=0.55*this['playArea']['size']['y'];
this['gInGame']['add'](this['playArea']);
this['gPause']=ig['game']['addGroup'](this['centerX'],this['centerY'],{

},EntityOptions);
this['gPause']['pauseFunction']();
this['gFront']['add'](this['gPause']);
this['pauseBtn']=ig['CallAsset']['addFrame'](0xa,0xa,'ingame/buttons/setting',{

},EntityClickBtn);
this['pauseBtn']['x']+=0.5*this['pauseBtn']['size']['x'];
this['pauseBtn']['y']+=0.5*this['pauseBtn']['size']['y'];
this['pauseBtn']['onStartClick']['add'](function(){
this['curtainBg']['visible']=!0x0;

},this);
this['pauseBtn']['onClick']['add'](this['gPause']['appear'],this['gPause']);
this['gInGame']['add'](this['pauseBtn']);
this['gLoads']=ig['game']['addGroup'](0x0,0x0,{
'name':'gLoads'
});
this['gInGame']['add'](this['gLoads']);
this['gSnakes']=ig['game']['addGroup']();
this['gInGame']['add'](this['gSnakes']);
this['fuelBar']=ig['CallAsset']['addFrameImage'](0.93*this['gw'],this['playArea']['y'],'ingame/game/fuel-bar');
this['fuelBar']['anchor']['setTo'](0.5,0x0);
this['fuelBar']['scale']['y']=-0x1;
this['fuelBar']['y']+=0.61*this['fuelBar']['size']['y'];
this['gInGame']['add'](this['fuelBar']);
this['fullIcon']=ig['game']['addText'](this['fuelBar']['x']-0.8*this['fuelBar']['size']['x'],this['fuelBar']['y']-this['fuelBar']['size']['y'],_STRINGS['Game']['fuelfull'],0x3e,fonts['font1']);
this['fullIcon']['anchor']['setTo'](0x1,0.5);
this['fullIcon']['fontWeight']='bold';
this['fullIcon']['y']+=0.25*this['fullIcon']['size']['y'];
this['gInGame']['add'](this['fullIcon']);
this['emptyIcon']=ig['game']['addText'](this['fullIcon']['x'],this['fuelBar']['y'],_STRINGS['Game']['fuelempty'],this['fullIcon']['fontSize'],fonts['font1']);
this['emptyIcon']['anchor']['setTo'](0x1,0.5);
this['emptyIcon']['fontWeight']='bold';
this['emptyIcon']['y']-=0.4*this['emptyIcon']['size']['y'];
this['gInGame']['add'](this['emptyIcon']);
this['capacityTxt']=ig['game']['addText'](this['playArea']['x']+0.61*this['playArea']['size']['x'],this['tundraLogo']['y']-0.43*this['tundraLogo']['size']['y'],_STRINGS['Game']['capacity'],0x1b,fonts['font3']);
this['capacityTxt']['anchor']['setTo'](0.5,0x0);
this['capacityTxt']['fontWeight']='bold';
this['gInGame']['add'](this['capacityTxt']);
ig['game']['writeThousands'](this['fullLoad']);
var _0x4ba21b=_t(_STRINGS['Game']['lbs'],this['curLoad']);
this['showCapacity']=ig['game']['addText'](this['capacityTxt']['x'],this['capacityTxt']['y']+0.5*this['capacityTxt']['fontSize']+0xa,_0x4ba21b,0x42,fonts['font3']);
this['showCapacity']['anchor']['setTo'](0.5,0x0);
this['showCapacity']['y']+=0.4*this['showCapacity']['fontSize'];
this['showCapacity']['fontWeight']='bold';
this['gInGame']['add'](this['showCapacity']);
this['separator']=ig['game']['spawnEntity'](EntityManualDrawEntity,this['showCapacity']['x'],this['playArea']['y']-0.55*this['playArea']['size']['y']);
this['separator']['setShape'](0xc0,0x4);
this['separator']['drawShape']=function(){
var _0x4cf353=ig['game']['geom']['rectangle'](0x0,0x0,this['width'],this['height']);
ig['game']['geomDebug']['rect'](_0x4cf353,'white',ig['system']['context']['globalAlpha']);

}['bind'](this['separator']);
this['separator']['anchor']['setTo'](0.5);
this['gInGame']['add'](this['separator']);
this['totCapacityTxt']=ig['game']['addText'](this['separator']['x'],this['playArea']['y']-0.5*this['playArea']['size']['y'],_STRINGS['Game']['totcapacity'],0x11,fonts['font3']);
this['totCapacityTxt']['anchor']['setTo'](0.5,0x0);
this['totCapacityTxt']['fontWeight']='bold';
this['gInGame']['add'](this['totCapacityTxt']);
_0x4ba21b=ig['game']['writeThousands'](this['fullLoad']);
_0x4ba21b=_t(_STRINGS['Game']['lbs'],_0x4ba21b);
this['showTotCapacity']=ig['game']['addText'](this['separator']['x'],this['totCapacityTxt']['y']+this['totCapacityTxt']['size']['y']+0x5,_0x4ba21b,0x27,fonts['font3']);
this['showTotCapacity']['anchor']['setTo'](0.5,0x0);
this['showTotCapacity']['y']+=0.3*this['showTotCapacity']['fontSize'];
this['showTotCapacity']['fontWeight']='bold';
this['gInGame']['add'](this['showTotCapacity']);
this['towCapacityTxt']=ig['game']['addText'](this['separator']['x'],this['showTotCapacity']['y']+this['showTotCapacity']['size']['y'],_STRINGS['Game']['towcapacity'],0x10,fonts['font3']);
this['towCapacityTxt']['anchor']['setTo'](0.5,0x0);
this['towCapacityTxt']['y']+=this['towCapacityTxt']['fontSize'];
this['gInGame']['add'](this['towCapacityTxt']);
this['gCont']['add'](this['gInGame']);
this['createHead'](this['playArea']['x']+0.35*this['playArea']['size']['x'],this['playArea']['y']);
this['showCD']['visible']=!0x0;

},'startTutor':function(){
this['gTutor']=ig['game']['addGroup'](this['centerX'],this['centerY'],{

},EntityTutorCtrl);
this['gFront']['add'](this['gTutor']);

},'startGame':function(){
csound['sfxPlay']('beep');
this['showCD']['visible']=!0x0;
this['timeEvent']['add'](0x1,function(){
this['startCD']=!0x0;

},this);

},'createHead':function(_0x47fbfb,_0x3d655c){
var _0x57cfc3=ig['CallAsset']['addFrame'](_0x47fbfb,_0x3d655c,'ingame/game/tail2',{

},EntityHead);
this['gSnakes']['add'](_0x57cfc3);
this['snakes']['push'](_0x57cfc3);
_0x47fbfb=_0x57cfc3['x']+_0x57cfc3['size']['x'];
this['generateFreeLoad'](_0x47fbfb,_0x57cfc3['y']);
var _0x6fe128=this['freeLoads'][0x0];
_0x57cfc3['activateLoad'](_0x6fe128);
this['curLoad']=0x0;
_0x6fe128['alpha']=0x0;
_0x57cfc3['alpha']=0x0;
this['snakeHead']=ig['CallAsset']['addFrame'](_0x57cfc3['x'],_0x57cfc3['y'],'ingame/game/head2');
this['snakeHead']['anchor']['setTo'](0.5);
this['gSnakes']['add'](this['snakeHead']);
this['reposHead']();

},'checkLoadArea':function(){
for(var _0x26a3e3=ig['CallAsset']['addFrame'](0x0,0x0,'ingame/game/tail1'),_0x2803d3=!0x1,_0x5ca6dc={
'x':0x0,'y':0x0
};
!_0x2803d3;
){
for(var _0x18b96f=this['playArea']['getBounds'](),_0x5cf43e=_0x18b96f['y']+0x64,_0x5ca195=_0x18b96f['bottom']-0x64,_0x18b96f=ig['game']['rnd']['realInRange'](_0x18b96f['x']+0x64,_0x18b96f['right']-0x64),_0x5cf43e=ig['game']['rnd']['realInRange'](_0x5cf43e,_0x5ca195),_0x5ca195=ig['game']['geom']['rectangle'](_0x18b96f-0.5*_0x26a3e3['width'],_0x5cf43e-0.5*_0x26a3e3['height'],_0x26a3e3['width'],_0x26a3e3['height']),_0xe72ca3=0x0,_0x2e67d7=0x0;
_0x2e67d7<this['freeLoads']['length'];
_0x2e67d7++){
var _0x2c60c5=this['freeLoads'][_0x2e67d7]['getBounds']();
ig['game']['math']['rectIntersects'](_0x5ca195,_0x2c60c5)&&_0xe72ca3++;

}_0x2e67d7=this['snakes'][0x0]['getBounds']();
ig['game']['math']['rectIntersects'](_0x5ca195,_0x2e67d7)&&_0xe72ca3++;
0x0>=_0xe72ca3&&(_0x2803d3=!0x0,_0x5ca6dc['x']=_0x18b96f,_0x5ca6dc['y']=_0x5cf43e);

}_0x26a3e3['kill']();
return _0x5ca6dc;

},'checkLoadId':function(_0x766be8){
for(;
!_0x766be8;
)_0x766be8=ig['game']['rnd']['realInRange'](0x0,0x64),_0x766be8=0x5a<_0x766be8?0x3:0x3c<_0x766be8?0x2:0x1,this['curLoad']+ig['GameData']['tailWeight'][_0x766be8-0x1]>this['fullLoad']&&(_0x766be8=null);
return _0x766be8;

},'generateFreeLoad':function(_0x33f5da,_0x50ba03,_0x54dc74){
if(!(0x3<=this['freeLoads']['length'])){
var _0x4b619c=this['checkLoadArea']();
_0x33f5da=_0x33f5da?_0x33f5da:_0x4b619c['x'];
_0x50ba03=_0x50ba03?_0x50ba03:_0x4b619c['y'];
_0x54dc74=this['checkLoadId'](_0x54dc74);
_0x33f5da=ig['CallAsset']['addFrame'](_0x33f5da,_0x50ba03,'ingame/game/tail2',{
'loadId':_0x54dc74
},EntityTail);
this['gLoads']['add'](_0x33f5da);
this['freeLoads']['push'](_0x33f5da);

}
},'setGameOver':function(){
this['gameOver']||(ig['GameData']['win']||0x0<this['curFuel']&&csound['sfxPlay']('hit'),ig['GameData']['totalWeight']=this['curLoad'],ig['GameData']['curFuel']=this['curFuel'],this['gameOver']=!0x0,ig['game']['changePage'](LevelResult));

},'reposHead':function(){
var _0x884268=this['snakes'][0x0],_0x135cc9=ig['game']['math']['degToRad'](_0x884268['angle']),_0x5e1f7c=0.5*_0x884268['size']['x'],_0x1f13ef=_0x5e1f7c*Math['cos'](_0x135cc9),_0x135cc9=_0x5e1f7c*Math['sin'](_0x135cc9);
this['snakeHead']['x']=_0x884268['x']+_0x1f13ef;
this['snakeHead']['y']=_0x884268['y']+_0x135cc9;
this['snakeHead']['angle']=_0x884268['angle'];

},'tweenShakeCar':function(){
for(var _0x344c01=[],_0x1478d9=[],_0x1ce2a0=this['snakeHead']['x'],_0x57f9a0=this['snakeHead']['y'],_0xcf9782=0x0;
0x4>_0xcf9782;
_0xcf9782++){
var _0x5815b3=ig['game']['rnd']['realInRange'](-0x5,0x5),_0x1ce2a0=_0x1ce2a0+_0x5815b3,_0x57f9a0=_0x57f9a0+_0x5815b3;
_0x344c01['push'](_0x1ce2a0);
_0x1478d9['push'](_0x57f9a0);

}_0x344c01['push'](this['snakeHead']['x']);
_0x1478d9['push'](this['snakeHead']['y']);
new ig['TweenDef'](this['snakeHead'])['to']({
'x':_0x344c01,'y':_0x1478d9
},0x64)['repeat'](_0x1478d9['length']-0x1)['start']();

},'update':function(){
this['parent']();
var _0x5c92a0=ig['game']['writeThousands'](this['curLoad']),_0x5c92a0=_t(_STRINGS['Game']['lbs'],_0x5c92a0);
this['showCapacity']['setText'](_0x5c92a0);
!ig['game']['transition']['isClosed']&&!this['activateCD']&&(this['activateCD']=!0x0,this['startGame']());
_0x5c92a0=ig['system']['tick'];
if(this['startCD']&&!this['gameStart']){
this['curCDStart']-=_0x5c92a0;
var _0x2af611=parseInt(this['curCDStart']);
0x1>this['curCDStart']&&0x0<this['curCDStart']?_0x2af611=0x0:0x3<this['curCDStart']?_0x2af611=0x3:0x0>=this['curCDStart']&&!this['gameStart']&&(_0x2af611='',this['greyBg']['visible']=!0x1,this['greyBg']['alpha']=0x0,this['gameStart']=!0x0,this['startCD']=!0x1);
_0x2af611!=this['showCD']['showText']&&(0x0!=_0x2af611?csound['sfxPlay']('beep'):csound['sfxIsPlaying']('carrun')||(this['tweenShakeCar'](),csound['sfxPlay']('carrun')));
this['showCD']['setText'](_0x2af611);

}this['gameStart']&&!this['gamePaused']&&!this['gameOver']&&(this['reposHead'](),0x0<this['curFuel']&&(this['curFuel']-=_0x5c92a0,0x0>=this['curFuel']&&(this['curFuel']=0x0,this['setGameOver']()),this['fuelBar']['drawSize']['y']=this['fuelBar']['height']*(this['curFuel']/this['fullFuel'])),this['cdLoad']<this['fullCD']&&(this['cdLoad']+=_0x5c92a0,this['cdLoad']>=this['fullCD']&&(this['generateFreeLoad'](),this['cdLoad']=0x0)));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.mobileplay-ctrl')['requires']('game.entities.controllers.gameplay-ctrl')['defines'](function(){
EntityMobileplayCtrl=EntityGameplayCtrl['extend']({
'init':function(_0x216d15,_0x4db22c,_0x2dea4e){
this['parent'](_0x216d15,_0x4db22c,_0x2dea4e);
this['isClicked']=!0x1;
this['endPos']=this['startPos']=null;
this['pointerDist']=0xa;
this['bg']['inputEnabled']=!0x0;
this['bg']['onClick']['add'](this['startClick'],this);
this['bg']['onRelease']['add'](this['endClick'],this);

},'startClick':function(){
!this['isClicked']&&this['changeEnable']&&(this['isClicked']=!0x0,this['startPos']=ig['game']['pointer']['pos']);

},'endClick':function(){
if(this['isClicked']&&(this['isClicked']=!0x1,this['endPos']=ig['game']['pointer']['pos'],ig['game']['math']['distance'](this['startPos']['x'],this['startPos']['y'],this['endPos']['x'],this['endPos']['y'])>=this['pointerDist'])){
var _0x4a871e=this['endPos']['x']-this['startPos']['x'],_0x121670=this['endPos']['y']-this['startPos']['y'];
Math['abs'](_0x4a871e)>Math['abs'](_0x121670)?0x0>_0x4a871e?this['snakes'][0x0]['changeHeadDirection']('left'):this['snakes'][0x0]['changeHeadDirection']('right'):0x0<_0x121670?this['snakes'][0x0]['changeHeadDirection']('down'):this['snakes'][0x0]['changeHeadDirection']('up');

}
},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.mobileplay')['requires']('impact.image','game.entities.controllers.mobileplay-ctrl')['defines'](function(){
LevelMobileplay={
'entities':[{
'type':'EntityMobileplayCtrl','x':0x310,'y':0x20
}],'layer':[]
};
LevelMobileplayResources=[];

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.desktopplay-ctrl')['requires']('game.entities.controllers.gameplay-ctrl')['defines'](function(){
EntityDesktopplayCtrl=EntityGameplayCtrl['extend']({
'init':function(_0x1323d8,_0x1658c0,_0x27a4f0){
this['parent'](_0x1323d8,_0x1658c0,_0x27a4f0);
ig['input']['bind'](ig['KEY']['A'],'left');
ig['input']['bind'](ig['KEY']['D'],'right');
ig['input']['bind'](ig['KEY']['W'],'up');
ig['input']['bind'](ig['KEY']['S'],'down');
ig['input']['bind'](ig['KEY']['LEFT_ARROW'],'leftA');
ig['input']['bind'](ig['KEY']['RIGHT_ARROW'],'rightA');
ig['input']['bind'](ig['KEY']['UP_ARROW'],'upA');
ig['input']['bind'](ig['KEY']['DOWN_ARROW'],'downA');

},'update':function(){
this['parent']();
this['gameStart']&&!this['gameOver']&&!this['gamePaused']&&this['changeEnable']&&((ig['input']['pressed']('left')||ig['input']['pressed']('leftA'))&&this['snakes'][0x0]['changeHeadDirection']('left'),(ig['input']['pressed']('right')||ig['input']['pressed']('rightA'))&&this['snakes'][0x0]['changeHeadDirection']('right'),(ig['input']['pressed']('up')||ig['input']['pressed']('upA'))&&this['snakes'][0x0]['changeHeadDirection']('up'),(ig['input']['pressed']('down')||ig['input']['pressed']('downA'))&&this['snakes'][0x0]['changeHeadDirection']('down'));

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.desktopplay')['requires']('impact.image','game.entities.controllers.desktopplay-ctrl')['defines'](function(){
LevelDesktopplay={
'entities':[{
'type':'EntityDesktopplayCtrl','x':0x330,'y':0x3c
}],'layer':[]
};
LevelDesktopplayResources=[];

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.result-ctrl')['requires']('game.entities.addon.page-controller')['defines'](function(){
EntityResultCtrl=EntityPageController['extend']({
'init':function(_0x5a1bc1,_0x1d2b21,_0x2e7f08){
this['parent'](_0x5a1bc1,_0x1d2b21,_0x2e7f08);
ig['global']['wm']||this['create']();

},'create':function(){
csound['sfxPlay']('end');
this['gInGame']=ig['game']['addGroup']();
this['bg']=ig['game']['spawnEntity'](EntityManualDrawEntity,this['centerX'],this['centerY']);
this['bg']['anchor']['setTo'](0.5);
this['bg']['setShape'](this['gw'],this['gh']);
this['bg']['drawShape']=function(){
var _0x19e7a2=ig['system']['context'];
_0x19e7a2['save']();
_0x19e7a2['fillStyle']='black';
_0x19e7a2['fillRect'](0x0,0x0,this['width'],this['height']);
_0x19e7a2['fillStyle']='white';
_0x19e7a2['fillRect'](0x0,0x0,this['width']/0x2,this['height']);
_0x19e7a2['restore']();

}['bind'](this['bg']);
this['gBG']['add'](this['bg']);
var _0x3ca401=imgCache['logo-sheet']['path']['img'],_0x48fc84=ig['Image']['cache'][_0x3ca401];
this['carImg']=ig['game']['spawnEntity'](EntityDefaultSprite,0.25*this['gw'],this['centerY'],{
'width':_0x48fc84['width']/0x2,'height':_0x48fc84['height']/0x4
});
this['carImg']['anchor']['setTo'](0.5);
this['carImg']['setProperties'](_0x3ca401);
this['gInGame']['add'](this['carImg']);
_0x3ca401=ig['game']['generateFrameNames'](0x0,0x7);
this['carImg']['addAnim']('idle',0.2,_0x3ca401,!0x1);
this['carImg']['playAnim']('idle');
this['logo']=ig['CallAsset']['addFrameImage'](0.75*this['gw'],0.17*this['gh'],'ingame/tundra-logo');
this['logo']['anchor']['setTo'](0.5);
this['gInGame']['add'](this['logo']);
_0x3ca401=_STRINGS['Game']['result1'];
ig['GameData']['win']||(_0x3ca401=_STRINGS['Game']['result2'],_0x3ca401=0x0<ig['GameData']['curFuel']?_0x3ca401+('\x0a'+_STRINGS['Game']['result3']):_0x3ca401+('\x0a'+_STRINGS['Game']['result4']));
this['showTitle']=ig['game']['addText'](0.75*this['gw'],0.34*this['gh'],_0x3ca401,0x33,fonts['font3']);
this['showTitle']['anchor']['setTo'](0.5);
this['showTitle']['align']='center';
this['showTitle']['lineSpacing']=0xa;
this['gInGame']['add'](this['showTitle']);
this['desc1']=ig['game']['addText'](this['showTitle']['x'],0.41*this['gh'],_STRINGS['Game']['resultdesc1'],0x3d,fonts['font3']);
this['desc1']['anchor']['setTo'](0.5,0x0);
this['desc1']['fontWeight']='bold';
this['gInGame']['add'](this['desc1']);
_0x3ca401=ig['game']['writeThousands'](ig['GameData']['totalWeight']);
_0x3ca401=_t(_STRINGS['Game']['lbs'],_0x3ca401);
this['showWeight']=ig['game']['addText'](this['showTitle']['x'],this['desc1']['y']+0.07*this['gh'],_0x3ca401,0x64,fonts['font3']);
this['showWeight']['anchor']['setTo'](0.5,0x0);
this['showWeight']['fontWeight']='bold';
this['gInGame']['add'](this['showWeight']);
_0x3ca401=_STRINGS['Game']['resultdesc2'];
ig['GameData']['win']||(_0x3ca401=_t(_STRINGS['Game']['resultdesc3'],ig['game']['writeThousands'](ig['GameData']['fullWeight'])));
this['desc2']=ig['game']['addText'](this['showTitle']['x'],this['desc1']['y']+0.175*this['gh'],_0x3ca401,0x17,fonts['font2']);
this['desc2']['anchor']['setTo'](0.5,0x0);
this['desc2']['fontWeight']='bold';
this['gInGame']['add'](this['desc2']);
_0x3ca401=ig['GameData']['win']?0x1e:0x23;
this['desc1']['y']+=_0x3ca401;
this['showWeight']['y']+=_0x3ca401;
this['desc2']['y']+=_0x3ca401;
this['replayBtn']=ig['CallAsset']['addFrame'](this['showTitle']['x'],0.77*this['gh'],'ingame/buttons/generic-button',{

},EntityClickBtn);
this['replayBtn']['onStartClick']['add'](function(){
this['curtainBg']['visible']=!0x0;

},this);
this['replayBtn']['onClick']['add'](function(){
ig['ua']['mobile']?ig['game']['changePage'](LevelMobileplay):ig['game']['changePage'](LevelDesktopplay);

},this);
this['gInGame']['add'](this['replayBtn']);
_0x3ca401=ig['game']['addText'](0x0,0x2,_STRINGS['Game']['restart'],0x45,fonts['font2']);
_0x3ca401['anchor']['setTo'](0.5);
this['replayBtn']['addChild'](_0x3ca401);
this['homeBtn']=ig['CallAsset']['addFrame'](this['replayBtn']['x'],this['replayBtn']['y']+1.2*this['replayBtn']['size']['y'],'ingame/buttons/generic-button',{

},EntityClickBtn);
this['homeBtn']['onStartClick']['add'](function(){
this['curtainBg']['visible']=!0x0;

},this);
this['homeBtn']['onClick']['add'](function(){
ig['game']['changePage'](LevelTitle);

},this);
this['gInGame']['add'](this['homeBtn']);
_0x3ca401=ig['game']['addText'](0x0,0x2,_STRINGS['Game']['home'],0x45,fonts['font2']);
_0x3ca401['anchor']['setTo'](0.5);
_0x3ca401['fontWeight']='bold';
this['homeBtn']['addChild'](_0x3ca401);
this['gCont']['add'](this['gInGame']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.result')['requires']('impact.image','game.entities.controllers.result-ctrl')['defines'](function(){
LevelResult={
'entities':[{
'type':'EntityResultCtrl','x':0x330,'y':0x38
}],'layer':[]
};
LevelResultResources=[];

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','plugins.addon.state-addon','plugins.patches.fps-limit-patch','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.data.vector','plugins.data.color-rgb','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.title','game.levels.mobileplay','game.levels.desktopplay','game.levels.result')['defines'](function(){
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
'name':'MJS-Tow-Truck-Challenge','version':'1.0.0','frameworkVersion':'1.0.17','sessionData':{

},'io':null,'paused':![],'tweens':null,'firstrun':!![],'init':function(){
this['tweens']=new ig['TweensHandler']();
this['prepareGame']();
this['setupMarketJsGameCenter']();
this['io']=new IoManager();
this['setupUrlParams']=new ig['UrlParameters']();
this['removeLoadingWheel']();
this['setupStorageManager']();
this['finalize']();

},'initData':function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'bgmMute':![],'sfxMute':![],'score':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x47e7ac=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x47e7ac,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x47e7ac);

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

}catch(_0x8e2a32){
console['log'](_0x8e2a32);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
if(ig['ua']['mobile']){
this['director']=new ig['Director'](this,[LevelOpening,LevelTitle,LevelMobileplay,LevelResult]);

}else{
this['director']=new ig['Director'](this,[LevelOpening,LevelTitle,LevelDesktopplay,LevelResult]);

}if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x6e80e6){
console['log'](_0x6e80e6);
console['log']('Loading\x20original\x20levels\x20...');
this['director']['loadLevel'](this['director']['currentLevel']);

}
}else{
this['director']['loadLevel'](this['director']['currentLevel']);

}if(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['spawnEntity'](EntityPointerSelector,0x32,0x32);

}ig['soundHandler']['bgmPlayer']['volume'](this['sessionData']['music']);
ig['soundHandler']['sfxPlayer']['volume'](this['sessionData']['sound']);
if(this['sessionData']['bgmMute']){
ig['soundHandler']['bgmPlayer']['mute']();

}if(this['sessionData']['sfxMute']){
ig['soundHandler']['sfxPlayer']['mute']();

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

},'showOverlay':function(_0x60f7d7){
for(i=0x0;
i<_0x60f7d7['length'];
i++){
if($('#'+_0x60f7d7[i]))$('#'+_0x60f7d7[i])['show']();
if(document['getElementById'](_0x60f7d7[i]))document['getElementById'](_0x60f7d7[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x238e9e){
for(i=0x0;
i<_0x238e9e['length'];
i++){
if($('#'+_0x238e9e[i]))$('#'+_0x238e9e[i])['hide']();
if(document['getElementById'](_0x238e9e[i]))document['getElementById'](_0x238e9e[i])['style']['visibility']='hidden';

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
for(var _0x30a039=0x0;
_0x30a039<this['entities']['length'];
_0x30a039++){
if(this['entities'][_0x30a039]['ignorePause']){
this['entities'][_0x30a039]['update']();

}
}
},'checkWhilePaused':function(){
var _0x104021={

};
for(var _0x448fea=0x0;
_0x448fea<this['entities']['length'];
_0x448fea++){
var _0x3c6934=this['entities'][_0x448fea];
if(_0x3c6934['ignorePause']){
if(_0x3c6934['type']==ig['Entity']['TYPE']['NONE']&&_0x3c6934['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x3c6934['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0xe161bf={

},_0x5878a3=Math['floor'](_0x3c6934['pos']['x']/this['cellSize']),_0x5e5f57=Math['floor'](_0x3c6934['pos']['y']/this['cellSize']),_0x562326=Math['floor']((_0x3c6934['pos']['x']+_0x3c6934['size']['x'])/this['cellSize'])+0x1,_0xfe3a47=Math['floor']((_0x3c6934['pos']['y']+_0x3c6934['size']['y'])/this['cellSize'])+0x1;
for(var _0x38c9b2=_0x5878a3;
_0x38c9b2<_0x562326;
_0x38c9b2++){
for(var _0x17e4b4=_0x5e5f57;
_0x17e4b4<_0xfe3a47;
_0x17e4b4++){
if(!_0x104021[_0x38c9b2]){
_0x104021[_0x38c9b2]={

};
_0x104021[_0x38c9b2][_0x17e4b4]=[_0x3c6934];

}else if(!_0x104021[_0x38c9b2][_0x17e4b4]){
_0x104021[_0x38c9b2][_0x17e4b4]=[_0x3c6934];

}else{
var _0x51a80b=_0x104021[_0x38c9b2][_0x17e4b4];
for(var _0x33866c=0x0;
_0x33866c<_0x51a80b['length'];
_0x33866c++){
if(_0x3c6934['touches'](_0x51a80b[_0x33866c])&&!_0xe161bf[_0x51a80b[_0x33866c]['id']]){
_0xe161bf[_0x51a80b[_0x33866c]['id']]=!![];
ig['Entity']['checkPair'](_0x3c6934,_0x51a80b[_0x33866c]);

}
}_0x51a80b['push'](_0x3c6934);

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
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x1a4533,_0x4d5813,_0x3ad33d){
var _0x5b403c=_0x1a4533['canvas'];
_0x1a4533['clearRect'](0x0,0x0,_0x4d5813,_0x3ad33d);
_0x5b403c['style']['display']='none';
_0x5b403c['offsetHeight'];
_0x5b403c['style']['display']='inherit';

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
},'debugCL':function(_0x35e68e){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x35e68e);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x35e68e);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x35e68e);

}this['debugLine']++;

}console['log'](_0x35e68e);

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
var _0x10c15c=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x10c15c,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x10c15c,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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

